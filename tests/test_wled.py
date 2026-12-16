import pytest
import time

from halidayshow import output, wled


class FakeSock:
    def __init__(self):
        self.sent = []

    def sendto(self, payload, addr):
        self.sent.append((payload, addr))


def test_ddp_splits_a_frame_and_pushes_on_the_last_packet():
    rgb = bytes(range(256)) * 6  # 512 LEDs: one full packet and a bit
    packets = wled.ddp_packets(rgb[:1536], 3)
    assert len(packets) == 2
    first, last = packets
    assert first[:4] == bytes([0x40, 3, 0x0B, 0x01])
    assert int.from_bytes(first[4:8], "big") == 0 and int.from_bytes(first[8:10], "big") == 1440
    assert last[0] == 0x41  # push: show the frame now
    assert int.from_bytes(last[4:8], "big") == 1440 and int.from_bytes(last[8:10], "big") == 96
    assert first[10:] + last[10:] == rgb[:1536]


def test_one_wled_segment_over_the_whole_strip_is_no_split():
    assert wled.parts_from_segments([{"id": 0, "start": 0, "stop": 60}], 60) == []
    # Off the end of the strip, empty or overlapping segments are dropped.
    parts = wled.parts_from_segments([{"id": 0, "start": 0, "stop": 30}, {"id": 1, "start": 20, "stop": 40},
                                      {"id": 2, "start": 50, "stop": 50}, {"id": 3, "start": 40, "stop": 99}], 60)
    assert [(p["id"], p["from"], p["to"]) for p in parts] == [("w0", 1, 30), ("w3", 41, 60)]


def test_wled_light_streams_frames_over_ddp():
    sock = FakeSock()
    out = output.Output.__new__(output.Output)
    out.sock, out.devices, out._task = sock, {}, None
    dev = out.claim("10.0.0.9", 2, protocol="ddp", reverse=True, brightness=50)
    assert isinstance(dev, output.WledDevice)
    assert sock.sent == []  # nothing to switch on: WLED takes frames as they come
    dev.update(b"\xff\x00\x00\x00\xff\x00")
    now = time.monotonic()
    dev.tick(now)
    (payload, addr), = sock.sent
    assert addr == ("10.0.0.9", wled.DDP_PORT)
    assert payload[10:] == b"\x00\x7f\x00\x7f\x00\x00"  # reversed and at half brightness
    dev.tick(now + 0.1)
    assert len(sock.sent) == 1  # unchanged frame
    dev.tick(now + output.WLED_RESEND_S + 0.1)
    assert len(sock.sent) == 2  # repeated so WLED doesn't fall back to its own effect
    out.release("10.0.0.9")
    assert len(sock.sent) == 2


def test_ddp_target_takes_a_custom_port():
    assert wled.ddp_target("10.0.0.5") == ("10.0.0.5", wled.DDP_PORT)
    assert wled.ddp_target("10.0.0.5:4049") == ("10.0.0.5", 4049)


def test_ddp_frames_go_to_a_controller_s_custom_port():
    # A controller running several DDP instances on different ports: its ip names the one to use.
    sock = FakeSock()
    out = output.Output.__new__(output.Output)
    out.sock, out.devices, out._task = sock, {}, None
    dev = out.claim("10.0.0.9:4049", 2, protocol="ddp")
    dev.update(b"\xff\x00\x00\x00\xff\x00")
    dev.tick(time.monotonic())
    (payload, addr), = sock.sent
    assert addr == ("10.0.0.9", 4049)
    out.release("10.0.0.9:4049")


def test_ddp_frames_can_start_part_way_along_a_controller():
    first, = wled.ddp_packets(b"\x01\x02\x03", 1, start=300)
    assert int.from_bytes(first[4:8], "big") == 300


def test_two_lights_on_one_controller_are_claimed_separately():
    sock = FakeSock()
    out = output.Output.__new__(output.Output)
    out.sock, out.devices, out._task = sock, {}, None
    a = {"kind": "ddp", "ip": "10.0.0.5", "first": 1}
    b = {"kind": "ddp", "ip": "10.0.0.5", "first": 101}
    assert output.address(a) == "10.0.0.5" and output.address(b) == "10.0.0.5#101"
    assert output.address({"kind": "govee", "ip": "10.0.0.5", "first": 101}) == "10.0.0.5"
    da = out.claim(output.address(a), 100, protocol="ddp")
    db = out.claim(output.address(b), 50, protocol="ddp")
    assert da is not db and db.ip == "10.0.0.5"
    now = time.monotonic()
    da.update(b"\xff\x00\x00" * 100)
    db.update(b"\x00\x00\xff" * 50)
    da.tick(now)
    db.tick(now)
    offsets = sorted((int.from_bytes(p[4:8], "big"), addr) for p, addr in sock.sent)
    assert offsets == [(0, ("10.0.0.5", wled.DDP_PORT)), (300, ("10.0.0.5", wled.DDP_PORT))]


async def test_scan_finds_lights_that_answer_for_the_wled_service(aiohttp_server, monkeypatch):
    import asyncio

    from aiohttp import web

    async def info(request):
        return web.json_response({"info": {"name": "Eaves", "leds": {"count": 120}}, "state": {"seg": []}})

    app = web.Application()
    app.router.add_get("/json", info)
    fake = await aiohttp_server(app, host="127.0.0.1")
    monkeypatch.setattr(wled, "HTTP_PORT", fake.port)

    asked = []

    class Responder(asyncio.DatagramProtocol):
        def connection_made(self, transport):
            self.transport = transport

        def datagram_received(self, data, addr):
            asked.append(data)
            # A response (QR set) naming the service, then something unrelated that must be ignored.
            self.transport.sendto(b"\x00\x00\x84\x00" + bytes(8) + b"\x05_wled\x04_tcp\x05local\x00", addr)
            self.transport.sendto(b"\x00\x00\x84\x00" + bytes(8) + b"\x04_hap\x04_tcp\x05local\x00", addr)

    loop = asyncio.get_running_loop()
    transport, _ = await loop.create_datagram_endpoint(Responder, local_addr=("127.0.0.1", 0))
    port = transport.get_extra_info("sockname")[1]
    found = await wled.scan(timeout=0.2, to=("127.0.0.1", port))
    transport.close()
    assert asked and asked[0] == wled.mdns_query()
    assert b"\x05_wled\x04_tcp\x05local\x00\x00\x0c\x80\x01" in asked[0]  # PTR, answer straight back
    assert found == [{"ip": "127.0.0.1", "name": "Eaves", "leds": 120, "version": "", "parts": []}]


def test_wled_s_own_effect_as_the_state_to_send():
    s = wled.own_effect_state({"fx": 300, "speed": 99.6, "intensity": -5, "palette": 4, "color": "#FF8000",
                               "color2": "nope", "brightness": 50})
    assert s == {"on": True, "live": False, "seg": {"fx": 255, "fxdef": True, "sx": 100, "ix": 0, "pal": 4,
                                                      "col": [[255, 128, 0], [0, 0, 0], [0, 176, 0]], "bri": 128},
                 "udpn": {"nn": True}}  # not passed on to synced WLEDs, so each keeps its own look
    assert wled.own_effect_state({})["seg"] == {"fx": 0, "fxdef": True, "sx": 128, "ix": 128, "pal": 0,
                                                "col": [[255, 0, 0], [255, 255, 255], [0, 176, 0]]}  # as the editor shows


def test_a_wled_segment_light_s_own_effect_goes_to_its_segment():
    seg = wled.own_effect_state({"fx": 3}, 2)["seg"]
    assert seg["id"] == 2 and seg["fx"] == 3
    assert "id" not in wled.own_effect_state({"fx": 3})["seg"]  # a whole WLED: its selected segments


def test_own_effect_on_every_segment_of_a_split_wled():
    # A light split into parts read from WLED gets the look on each of those segments.
    split = {"kind": "wled", "parts": [{"id": "w0", "from": 1, "to": 50}, {"id": "w2", "from": 51, "to": 100}]}
    assert wled.own_segments(split) == [0, 2]
    segs = wled.own_effect_state({"fx": 3}, wled.own_segments(split))["seg"]
    assert [s["id"] for s in segs] == [0, 2] and all(s["fx"] == 3 for s in segs)
    # A segment light keeps its own segment; hand-made parts and unsplit lights leave it to WLED.
    assert wled.own_segments({"segment": 1, "parts": [{"id": "w0"}]}) == 1
    assert wled.own_segments({"parts": [{"id": "p1"}, {"id": "p2"}]}) is None
    assert wled.own_segments({}) is None


async def test_reading_a_wled_s_effects_and_sending_it_one(aiohttp_server, monkeypatch):
    from aiohttp import web

    posted = []

    async def info(request):
        return web.json_response({"info": {"name": "Eaves", "leds": {"count": 120}}, "state": {"seg": []},
                                  "effects": ["Solid", "Blink", "RSVD", "Fireworks"], "palettes": ["Default", "* Random Cycle"]})

    async def state(request):
        posted.append(await request.json())
        return web.json_response({"success": True})

    app = web.Application()
    app.router.add_get("/json", info)
    app.router.add_post("/json/state", state)
    fake = await aiohttp_server(app, host="127.0.0.1")
    monkeypatch.setattr(wled, "HTTP_PORT", fake.port)
    found = await wled.fetch("127.0.0.1")
    assert found["effects"] == ["Solid", "Blink", "", "Fireworks"]  # by number, a reserved one blank
    assert found["palettes"] == ["Default", "* Random Cycle"]
    await wled.set_state("127.0.0.1", wled.own_effect_state({"fx": 3}))
    assert posted[0]["seg"]["fx"] == 3 and posted[0]["live"] is False
    monkeypatch.setattr(wled, "HTTP_PORT", 1)  # nothing listening
    with pytest.raises(wled.WledError):
        await wled.set_state("127.0.0.1", {}, timeout=1)


async def test_a_wled_is_asked_one_thing_at_a_time(aiohttp_server, monkeypatch):
    # Lights sharing a WLED (a light per segment) ask it things together; its small web server drops
    # requests that overlap, so they queue.
    import asyncio

    from aiohttp import web

    open_now, most = 0, 0

    async def busy(request):
        nonlocal open_now, most
        open_now += 1
        most = max(most, open_now)
        await asyncio.sleep(0.05)
        open_now -= 1
        if request.method == "POST":
            return web.json_response({"success": True})
        return web.json_response({"info": {"name": "Gledopto", "leds": {"count": 270}}, "state": {"seg": []}})

    app = web.Application()
    app.router.add_get("/json", busy)
    app.router.add_post("/json/state", busy)
    fake = await aiohttp_server(app, host="127.0.0.1")
    monkeypatch.setattr(wled, "HTTP_PORT", fake.port)
    await asyncio.gather(wled.fetch("127.0.0.1"), wled.fetch("127.0.0.1"),
                         wled.set_state("127.0.0.1", {"on": True}))
    assert most == 1


async def test_wifi_sleep_is_read_and_switched_off_with_a_restart(aiohttp_server, monkeypatch):
    from aiohttp import web

    cfg = {"wifi": {"sleep": True, "phy": False}}
    posted = []

    async def get_cfg(request):
        return web.json_response(cfg)

    async def post_cfg(request):
        body = await request.json()
        posted.append(("cfg", body))
        cfg["wifi"].update(body["wifi"])
        return web.json_response({"success": True})

    async def state(request):
        posted.append(("state", await request.json()))
        return web.json_response({"success": True})

    app = web.Application()
    app.router.add_get("/json/cfg", get_cfg)
    app.router.add_post("/json/cfg", post_cfg)
    app.router.add_post("/json/state", state)
    fake = await aiohttp_server(app, host="127.0.0.1")
    monkeypatch.setattr(wled, "HTTP_PORT", fake.port)
    assert await wled.wifi_sleep("127.0.0.1") is True
    await wled.stop_wifi_sleep("127.0.0.1")
    assert posted == [("cfg", {"wifi": {"sleep": False}}), ("state", {"rb": True})]
    assert await wled.wifi_sleep("127.0.0.1") is False
    monkeypatch.setattr(wled, "HTTP_PORT", 1)  # nothing listening: can't tell
    assert await wled.wifi_sleep("127.0.0.1", timeout=1) is None
