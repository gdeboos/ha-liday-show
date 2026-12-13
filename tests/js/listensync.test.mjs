import assert from "node:assert/strict";
import test from "node:test";
import * as sync from "../../haliday_show/app/halidayshow/static/public/listensync.js";

// A server whose song is at `pos0` seconds when the phone's clock reads 0, answering after `out` ms
// and arriving back after a further `back` ms.
const sample = (sentMs, out, back, pos0 = 10) => ({ sent: sentMs, recv: sentMs + out + back, position: pos0 + (sentMs + out) / 1000 });

test("an even round trip gives the exact position", () => {
  const s = sample(1000, 40, 40);
  assert.ok(Math.abs(sync.anchorOf(s) - 10) < 1e-9);
  assert.ok(Math.abs(sync.target([s], 5000) - 15) < 1e-9);
});

test("the quickest round trip wins over slow, lopsided ones", () => {
  let samples = [];
  samples = sync.addSample(samples, sample(0, 300, 20)); // slow out, quick back: 0.14 s out
  samples = sync.addSample(samples, sample(1000, 15, 15));
  samples = sync.addSample(samples, sample(2000, 20, 250));
  assert.equal(samples.length, 3);
  assert.ok(Math.abs(sync.target(samples, 3000) - 13) < 0.001);
});

test("a jump on the server starts the samples afresh", () => {
  let samples = [sample(0, 20, 20), sample(1000, 20, 20)];
  samples = sync.addSample(samples, sample(2000, 20, 20, 40)); // a new song: 30 s further on
  assert.equal(samples.length, 1);
  assert.ok(Math.abs(sync.target(samples, 3000) - 43) < 1e-9);
});

test("old samples are dropped and at most KEEP kept", () => {
  let samples = [];
  for (let i = 0; i < 20; i++) samples = sync.addSample(samples, sample(i * 1000, 20, 20));
  assert.equal(samples.length, sync.KEEP);
  samples = sync.addSample(samples, sample(60000, 20, 20));
  assert.equal(samples.length, 1);
});

test("nonsense samples are ignored", () => {
  const samples = [sample(0, 20, 20)];
  assert.equal(sync.addSample(samples, { sent: 5, recv: 2, position: 1 }), samples);
  assert.equal(sync.addSample(samples, { sent: 5, recv: 9, position: NaN }), samples);
  assert.equal(sync.target([], 100), null);
});

test("steering: jump when far out, nudge the speed when near, leave it when close", () => {
  assert.deepEqual(sync.steer(0.5), { seek: true, rate: 1 });
  assert.deepEqual(sync.steer(-0.31), { seek: true, rate: 1 });
  assert.deepEqual(sync.steer(NaN), { seek: true, rate: 1 });
  assert.deepEqual(sync.steer(0.01), { seek: false, rate: 1 });
  const ahead = sync.steer(0.1);
  assert.ok(ahead.rate < 1 && ahead.rate >= 1 - sync.MAX_NUDGE);
  const behind = sync.steer(-0.1);
  assert.ok(behind.rate > 1 && behind.rate <= 1 + sync.MAX_NUDGE);
  assert.equal(sync.steer(0.29).rate, 1 - sync.MAX_NUDGE);
});

test("speed nudging closes a gap", () => {
  // Simulate the phone 0.2 s behind, steering every quarter second.
  let err = -0.2;
  for (let i = 0; i < 40; i++) err += (sync.steer(err).rate - 1) * 0.25;
  assert.ok(Math.abs(err) < sync.CLOSE_S + 0.005, String(err));
});

test("a jump's lead is learned from where it landed", () => {
  let lead = 0;
  lead = sync.learnLead(lead, -0.2); // landed 0.2 s behind
  assert.ok(lead > 0.1);
  assert.equal(sync.learnLead(0.1, 1), 0); // never negative
  assert.equal(sync.learnLead(0.5, -1), 0.6); // never huge
  assert.equal(sync.learnLead(0.2, NaN), 0.2);
});

test("median", () => {
  assert.equal(sync.median([3, 1, 2]), 2);
  assert.equal(sync.median([4, 1, 2, 3]), 2.5);
  assert.ok(Number.isNaN(sync.median([NaN])));
});

test("music ahead / behind steps by 0.05 s within a second each way", () => {
  assert.equal(sync.clampNudge(0.15), 0.15);
  assert.equal(sync.clampNudge(0.1 + 0.05), 0.15); // no floating-point crumbs
  assert.equal(sync.clampNudge(0.07), 0.05);
  assert.equal(sync.clampNudge(3), 1);
  assert.equal(sync.clampNudge(-3), -1);
  assert.equal(sync.clampNudge("nonsense"), 0);
  assert.equal(sync.clampNudge(null), 0);
});

test("a phone that can't take speed changes is steered by jumps alone", () => {
  assert.deepEqual(sync.steer(0.1, false), { seek: false, rate: 1 });
  assert.deepEqual(sync.steer(-0.29, false), { seek: false, rate: 1 });
  assert.deepEqual(sync.steer(0.31, false), { seek: true, rate: 1 });
  assert.deepEqual(sync.steer(NaN, false), { seek: true, rate: 1 });
  // A phone that holds its pace stays put: no jump while it's within SEEK_S.
  let err = 0.05, jumps = 0;
  for (let i = 0; i < 400; i++) {
    err += 0.0002; // a slightly fast phone clock
    const move = sync.steer(err, false);
    if (move.seek) { jumps++; err = 0; }
  }
  assert.equal(jumps, 0);
});

test("iPhones and iPads are spotted, whatever the browser", () => {
  const iphoneSafari = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
  const iphoneChrome = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0 Mobile/15E148 Safari/604.1";
  const ipadDesktopMode = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";
  const android = "Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
  assert.equal(sync.isAppleMobile({ userAgent: iphoneSafari }), true);
  assert.equal(sync.isAppleMobile({ userAgent: iphoneChrome }), true);
  assert.equal(sync.isAppleMobile({ userAgent: ipadDesktopMode, platform: "MacIntel", maxTouchPoints: 5 }), true);
  assert.equal(sync.isAppleMobile({ userAgent: ipadDesktopMode, platform: "MacIntel", maxTouchPoints: 0 }), false);
  assert.equal(sync.isAppleMobile({ userAgent: android }), false);
  assert.equal(sync.isAppleMobile(undefined), false);
});

test("a speed change that sends the song back or holds it still is caught", () => {
  // Readings from an iPhone: after a change to 1.04 the song went back a quarter of a second,
  // and after others it stood still while playing.
  assert.equal(sync.nudgeTrouble({ pos: 20.795, at: 26205 }, { pos: 20.547, at: 26457 }), true);
  assert.equal(sync.nudgeTrouble({ pos: 4.758, at: 9573 }, { pos: 4.758, at: 9826 }), true);
  // A phone that plays on at the new speed is fine.
  assert.equal(sync.nudgeTrouble({ pos: 25.919, at: 25953 }, { pos: 26.17, at: 26205 }), false);
  assert.equal(sync.nudgeTrouble({ pos: 10, at: 0 }, { pos: 10.24, at: 250 }), false);
  // Too soon to tell, or nonsense: not trouble.
  assert.equal(sync.nudgeTrouble({ pos: 10, at: 0 }, { pos: 10, at: 100 }), false);
  assert.equal(sync.nudgeTrouble({ pos: NaN, at: 0 }, { pos: 10, at: 300 }), false);
});
