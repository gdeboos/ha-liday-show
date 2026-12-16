// Editor app: shows, songs, devices, transport and the clip inspector.

import { buildContext, checkClips, checkPalettes, checkPresets, effectsForAI, placeClips } from "./aiclips.js";
import { analyseInWorker, toMono } from "./analysis.js";
import { fromSong, fromStarts, lineWords, parseLyrics, placeLines, savedLines, savedLyrics, songLyrics } from "./lyrics.js";
import { VOICE_FPS, keepLevels, levelCurve, levelsFit, partsToMeasure, vocalsPlaces, voiceBand, voiceFits, voiceShapes } from "./musiclevel.js";
import { refreshShowPalette, setShowPalette, showPalette } from "./showpalette.js";
import { coverPalette, songColourRequest, songPaletteName, songPaletteNow } from "./coverpalette.js";
import { paletteButton, pickPalette } from "./palettepicker.js";
import { aiRequest, describeSections, describeWithAI, devicePrompts, fromDevice, keepYours, sectionFacts, withFacts } from "./sectionnotes.js";
import { FEELS, FEEL_KEYS, STYLES, applyGenerated, applyGeneratedPart, clearPart, generateShow, partOf, splitLong, suggestLooks } from "./autogen.js";
import { clipFit, reachNote, worst } from "./compat.js";
import {
  EFFECTS, EFFECT_GROUPS, GLITTER_COLOUR, MIXES, TRANSITIONS, CURVE_SHAPES, clipPiece, unusedColour, setMusicLevels, useMusicLevels, withMusicLevels, MADE_UP, FPS, GROUP, HOUSE, PRESETS, applyHouse, composeLight, isGroupTrack, planGroups, defaultParams, dim, showLevel, matchesPreset, presetParams,
  renderTrack, gridFor, showDuration, phoneColourAt, phoneScreen, phoneView, drawPhoneView, laneUsesHouse, newClip, setVoiceLevels, withVoiceLevels, STEMS,
} from "./effects.js";
import { bakeOff } from "./bakeoff.js";
import { PHONES, PHONE_FPS, PHONE_GRID, PHONE_LANE, hasPhonesLane, mainColour, phonesJoin, singerOf } from "./phones.js";
import { lightLevel, lightsInShow, setLightLevel, setWholeLevel, wholeLevel } from "./showbright.js";
import { SceneEditor } from "./sceneeditor.js";
import { beforeGpuTurn, gpuBusy, gpuTurn, makeParts, prepared, progressWindow, savePart, splitVocals, splitting, stemNames, lineUpLyrics } from "./splitvocals.js";
import { FITS, mashFit, rankFits } from "./mashfit.js";
import { lookChoices, reactForm, reactOf } from "./reactui.js";
import { canBasic, toBasic, wledSegmentPart } from "./housescenes.js";
import { wledEffectChoices, wledPaletteChoices } from "./wledchoices.js";
import { wledPaletteColours } from "./wled-effects/index.js";
import { controllerId, ipOk, nextFirstLed, nextUniverse, overlapping } from "./controllers.js";
import { partsFrame } from "./devicetest.js";
import { asShown, isSlow } from "./lightspeed.js";
import { LAB_TEMPLATES, flagSweep, modeSweep, startSweep, sweepWindow, windowSweep } from "./labtemplates.js";
import { House, SHAPE_POINTS, defaultDrops, defaultPanel, defaultTree, partRgb } from "./house.js";
import { startLivePreview, stopLivePreview } from "./livepreview.js";
import { addRectPart, gatherPart, isBitPart, isRectPart, joinParts, lanesOf, partAt, partGrid, partSize, pickPart, rectText, scatterPart, spreadParts,
  wholeSegments } from "./parts.js";
import { BUILT_IN_SHAPES, MAX_SHAPE_LEDS, MOUTHS, MOUTH_LABELS, SHAPE_RUNS, bitShape, faceRoles, builtInShape, ledAt, newBit, parseXmodel, shapeLeds, shapeOf, shapeTestFrame } from "./shapes.js";
import { MAX_MATRIX, ON_A_MATRIX, RUNS, clipForLane, gridOf, laneTakes, matrixTestFrame, runsDownTree, fromWire, toWire } from "./matrix.js";
import { awayIds, inSeason, newSeason, seasonNames } from "./seasons.js";
import { decodeGif } from "./gif.js";
import { forgetPicture, getPicture, keepPhoneCopy, keepPicture, makePhoneCopy, phoneKey, pictureList, shrinkPicture, toBase64 } from "./pictures.js";
import { CHARACTERS, FACE_ASPECT, RECIPE_PARTS, blinkAt, builtInName, cleanRecipe, faceColour, faceList, facesUsed, forgetFace,
  getFace, isBuiltIn, keepFace, recipeColour, recipeOf } from "./faces.js";
import { placeOnSample } from "./samplehouse.js";
import { DEMO_EXTRAS, DEMO_LIGHTS, DEMO_PARTS, DEMO_SHOW, DEMO_SONG, DEMO_SONG_NAME, demoPartUrl, canStartDemo, hasDemo, isDemoId, withoutDemo } from "./demo.js";
import { Layout } from "./layout.js";
import { groupShares, groupSegments, memberChoices, membersText, nameProblem as groupNameProblem, newGroupId, rangeTakes, tidyMembers }
  from "./lightgroups.js";
import { HA_KINDS, findEntities, haKind, kindCounts } from "./hapicker.js";
import { countLabel, countText, isHa, isPixels, showBulbs, sizeText, unitWord } from "./lightwords.js";
import { helpPageChanged, initHelp } from "./helpui.js";
import { STATUS, modelSummary, newLight, statusOf } from "./models.js";
import { MusicEditor, arrange, mapHits, mapLyrics, mapVoice, partsChip } from "./music.js";
import { ROLES, cleanRoles, guessRoles, rolesFor } from "./roles.js";
import { SOUNDS, feelFor, soundsIn } from "./sounds.js";
import { createVolume } from "./volume.js";
import { PRESET_PALETTES, applyPalette, paletteKeys, seasonalPalette, usedColourKeys } from "./palettes.js";
import { DAYS, DEFAULT_SCHEDULE, MONTHS, entriesFor, scheduleLine, whenNext } from "./schedule.js";
import { SchedulePage } from "./schedulepage.js";
import { readability } from "../public/colours.js";
import { addressText, emptyPlaylists, itemText, nearbyText, queueText, visitorLink, tonightRows,
  DATED_KEYS, newDatedLook, lookFor, datedLookText, todayLookText } from "./publicsettings.js";
import { fetchSong, plainError, songLoadMessage } from "./songload.js";
import { StatusLine } from "./statusline.js";
import { freeName, startChoices } from "./newshow.js";
import { copyName, inSeasonFilter, length as fmtLength, showRows, showThumb, songName, tileBackground } from "./showlist.js";
import {
  buildTracks, lengthNote, makeShare, matchCount, matrixNote, myLights, partPlan, readShare, shareFileName, shareLevels, shareSeason, suggest, suggestSong, withFaceIds, withPictureIds,
} from "./sharing.js";
import {
  BLOCKS as PLAYLIST_BLOCKS, BLOCK_EFFECTS as PLAYLIST_BLOCK_EFFECTS, MAX_BLOCK_S as PLAYLIST_MAX_BLOCK_S, MAX_ITEMS as PLAYLIST_MAX_ITEMS,
  MAX_SHOWS as PLAYLIST_MAX, bakeKey, blockLabel as playlistBlockLabel, blockShow, dropIndex, fits as fitsPlaylist, inserted,
  copyPlaylist, itemsOf, loopLength, moved, newBlock, playable as playlistPlayable, playlistRows, strip as playlistStrip,
  summary as playlistSummary,
} from "./playlisteditor.js";
import { addLayoutSwitches } from "./liblayout.js";
import { familyCount, filterFamilies, kidsSummary, songFamilies, songKey, partsText, songRows, splitUsers } from "./songlist.js";
import { addToMore, moreMenu, withMore } from "./rowmenu.js";
import { askChoice, askText, askYes } from "./ask.js";
import { movePart } from "./partorder.js";
import { glyphIcon, watchButtons } from "./glyphs.js";
import { KIND_WORDS, nowOn } from "./nowbar.js";
import { FILTERS as FX_FILTERS, matches } from "./effecttags.js";
import { browse, folderButton, pathNav } from "./folderbrowse.js";
import {
  addFolder, childrenOf, countIn, deleteFolder, flatTree, folderOf, fromSongFolders, moveFolder, moveItems, moveProblem,
  nameProblem, pathText, pathTo, renameFolder, toSongFolders, within,
  pickerView,
} from "./folders.js";
import { LIBRARY_KINDS, renameItem } from "./libfolders.js";
import { addedMessage, detectChoices, isAudioName, nameFromFile, nameTaken, savedName } from "./addsong.js";
import { Timeline, fmtTime } from "./timeline.js";
import { convertProblem, showUses, stretchParts, toWled } from "./convert.js";
import { isSegmentLight, onlySegmentsAt, refreshedSegment, segmentFields, segmentLights, segmentsOf, wledClash } from "./wledsegments.js";
import { PART, packed, putWithProgress, sendBaked, sendParts, uploadSong } from "./upload.js";
import { bakeNote, lightsBakeKey } from "./bakekey.js";
import { piecesIn, placeStretch, rowsBy } from "./stretch.js";
import { finalGroups, headline, lastText, nextOffset, tally, timingText } from "./preshow.js";
import { healthLines, showProblems } from "./showhealth.js";
import { browserText, issueUrl, reportText } from "./report.js";
import { watchSliders } from "./slidervalue.js";
import { elsewhere, isPlan, liveWarning, onlyElsewhere, pickedProfile, withProfile } from "./profiles.js";
import { BRAND, FPS as VIDEO_FPS, LINK, SHAPES, TAIL_S, barParts, fileName, ivfFrame, ivfHeader, titleAlpha, videoLayout } from "./video.js";

// Symbols on buttons are drawn as line icons rather than emoji (glyphs.js).
watchButtons();

const $ = (id) => document.getElementById(id);

// Profiles (profiles.js): the one this browser looks at. On a plan, the lights, house, groups and roles
// asked for are the plan's; nothing is baked or played (only the live profile is).
const profile = { view: null, id: null, hidden: new Set() };
const onPlan = () => isPlan(profile.view, profile.id);

// Relative URLs keep working behind Home Assistant ingress.
async function api(path, { method = "GET", json, body, headers = {}, signal, keepalive = false } = {}) {
  if (onPlan()) {
    path = withProfile(path, profile.id);
    // A show or scene saved on a plan keeps the live profile's frames, so it still plays tonight.
    if (method === "PUT" && /^api\/(shows|house-scenes)\/[^/?]+$/.test(path)) path += "?keep_bake=1";
  }
  if (json !== undefined) {
    body = JSON.stringify(json);
    headers["Content-Type"] = "application/json";
  }
  // keepalive: still sent if the page closes meanwhile (the Music editor's draft, as you leave).
  const res = await fetch(path, { method, body, headers, signal, keepalive });
  if (!res.ok) {
    const err = new Error((await res.text()) || `${res.status} ${res.statusText}`);
    err.status = res.status;
    throw err;
  }
  return res.headers.get("Content-Type")?.includes("json") ? res.json() : res.text();
}

const prefs = {
  get(key, fallback) {
    try { const v = localStorage.getItem(`halidayshow.${key}`); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`halidayshow.${key}`, JSON.stringify(value)); } catch { /* private mode */ }
  },
};


// Report a problem (report.js): a GitHub issue filled in with what a bug report needs, or the same to
// copy for a forum. `error` is the message it was reported from, if any.
async function openReport(error = "") {
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  let info = {};
  // The server takes names and addresses out of the message too.
  try { info = await api(`api/report${error ? `?${new URLSearchParams({ error })}` : ""}`); } catch { error = ""; }
  error = info.error ?? error;
  const what = el("textarea", { rows: 3, placeholder: "What you did, and what happened" });
  const expected = el("textarea", { rows: 2, placeholder: "Optional" });
  const preview = el("pre", { className: "report-preview" });
  const args = () => ({ what: what.value, expected: expected.value, info, error,
    browser: browserText(navigator.userAgent), screen: `${innerWidth} × ${innerHeight}` });
  const draw = () => { preview.textContent = reportText(args()).body; };
  what.addEventListener("input", draw);
  expected.addEventListener("input", draw);
  draw();
  const copy = el("button", { type: "button", textContent: "Copy" });
  copy.addEventListener("click", async () => {
    const { title, body } = reportText(args());
    try { await navigator.clipboard.writeText(`${title}\n\n${body}`); status("Report copied: paste it where you're asking for help", "saved"); }
    catch { status("Couldn't copy it: select the text under What's sent and copy that", "hint"); }
  });
  const open = el("button", { type: "button", className: "primary", textContent: "Open on GitHub" });
  open.addEventListener("click", () => {
    if (!what.value.trim()) { status("Say what went wrong first", "hint"); what.focus(); return; }
    window.open(issueUrl(args()), "_blank", "noopener");
  });
  const close = el("button", { type: "button", className: "ghost", textContent: "Close" });
  const dlg = el("dialog", { className: "effect-dialog form-dialog report-dialog" },
    el("div", { className: "effect-dialog-head" }, el("h3", { textContent: "Report a problem" })),
    el("div", { className: "form-dialog-body" },
      el("p", { className: "hint", textContent: "This opens a new issue on GitHub (you'll need a free account), where it's easy to follow up. No GitHub? Copy it and paste it where you're asking for help." }),
      el("label", { className: "field" }, "What went wrong?", what),
      el("label", { className: "field" }, "What did you expect?", expected),
      el("details", {}, el("summary", { textContent: "What's sent with it" }),
        el("p", { className: "hint", textContent: "Your version, kinds of lights, browser and the app's recent warnings. Names, addresses, song names and your codes and PINs are taken out of those. What you type goes as you type it. You see it all on GitHub before sending." }),
        preview)),
    el("div", { className: "form-dialog-foot" }, el("span", { className: "spacer" }), close, copy, open));
  close.addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  what.focus();
}

// A message in the top bar. Pass error = true for a failure (it stays until pressed), "saved" when
// something has just been saved (it lights up, then settles to the time), or "hint".
let statusLine;
// Thrown for something to put right rather than a failure ("… is already on the list"), so it
// shows as a hint where it's caught.
class Nudge extends Error {}
const errorKind = (e) => (e instanceof Nudge ? "hint" : true);
// "hint" is a nudge such as "Choose a song first", which fades. `topic` names what a failure was
// about, so a later save of it, or status("", "info", topic), takes the failure away.
function status(msg, error = false, topic = null) {
  statusLine ||= new StatusLine($("status"), { onReport: (m) => openReport(m) });
  const kind = error === true ? "error" : error || "info";
  statusLine.show(msg, kind, topic);
  noteInDialog(msg, kind);
}

// An open window covers the status bar, so problems and tips show inside it too, above its buttons.
function noteInDialog(msg, kind) {
  // The window on top is the one you're in (a modal window keeps focus inside itself).
  const dlg = document.activeElement?.closest?.("dialog[open]") || [...document.querySelectorAll("dialog[open]")].pop();
  if (!dlg) return;
  let note = dlg.querySelector(".dialog-note");
  if (kind !== "error" && kind !== "hint") { if (note) note.hidden = true; return; }
  if (!note) {
    note = document.createElement("p");
    note.className = "dialog-note";
    note.setAttribute("role", "alert");
    const foot = dlg.querySelector(".form-dialog-foot, .insp-actions");
    if (foot) foot.before(note); else (dlg.querySelector("form") || dlg).append(note);
    dlg.addEventListener("close", () => note.remove(), { once: true });
    // Once you change something in the window, the message has done its job.
    dlg.addEventListener("input", () => { note.hidden = true; });
  }
  note.hidden = false;
  note.className = `dialog-note ${kind}`;
  note.textContent = msg;
}

// bars and sections come from Detect: bar start times, and [{start, end, label, energy}].
const blankShow = (name = "Untitled show") => ({
  name, audio: null, fps: FPS, duration: 60, beats: [], bars: [], sections: [], tracks: [],
});
const audioUrl = (a) => `api/audio/file?source=${encodeURIComponent(a.source)}&path=${encodeURIComponent(a.path)}`;

const app = {
  show: blankShow(),
  showId: null,
  dirty: false,
  edits: 0, // counts changes, so a save only marks the show clean if nothing changed meanwhile
  bakedKey: null,
  serverBakeNote: null, // what the server's bake of the open show was made for (bakeNote), when known
  deviceList: [],
  devices: {},
  groups: [], // light groups (lightgroups.js), each with a lane in every show
  pps: prefs.get("pps", 60),
  // Folded on the timeline in this browser: "@groups" (the group lanes) and split lights' ids (their parts).
  folded: new Set(prefs.get("timelineFolded", [])),
  foldChanged: () => prefs.set("timelineFolded", [...app.folded]),
  time: 0,
  playing: false,
  // {track, clip}; clip is null when a whole light is selected, and range is set
  // ({tracks, start, end}) when a stretch of time is selected on one or more lights.
  selected: null,
  clipboard: null, // {clips, track, whole}, or {stretch: {rows: [{track, pieces}], start, end}}
  region: null, // {start, end}: the part of the show Play plays (and loops), while designing
  loop: prefs.get("loop", false),
  paletteEffect: "solid",
  palettes: [], // the user's own colour palettes; presets are in palettes.js
  myPresets: [], // the user's own effect presets, {name, effect, params}; built-in ones are in effects.js
  colourPalette: prefs.get("colourPalette", PRESET_PALETTES[0].name),
  lastColourKey: null, // colour field a palette swatch fills
  snap: prefs.get("snap", true),
  peaks: null,
  audioDuration: 0,
  history: [],
  historyIndex: -1,
  clockStart: 0,
  syncTimer: null,
  speakers: [], // added on the Speakers tab; the only ones the editor offers
  speakerCandidates: [], // all of Home Assistant's media players
  haAvailable: null,
  defaultSpeaker: null, // where automations play a show that has no speaker of its own
  models: {}, // Govee SKU -> {name, status?, protocol?, segments?, bulbs?, reach?, note?} (models.js)
  remote: false, // playing on a Home Assistant speaker; the add-on keeps time

  duration() {
    return Math.max(this.audioDuration || this.show.duration || 0, showDuration({ tracks: this.show.tracks }));
  },

  seek(t) {
    if (this.playing && this.remote) {
      status("Stop the speaker to move the playhead");
      return;
    }
    this.time = Math.min(Math.max(t, 0), this.duration());
    if (hasAudio()) audio.currentTime = this.time;
    else this.clockStart = performance.now() - this.time * 1000;
    if (this.playing) syncLights();
  },

  setRegion(r) {
    this.region = r && r.end - r.start >= 0.05 ? { start: Math.max(0, r.start), end: r.end } : null;
    renderRegion();
    timeline.draw();
  },

  select(sel) {
    this.selected = sel;
    renderInspector();
    timeline.draw();
  },

  // live changes redraw only; committed ones also go on the undo history.
  changed({ live = false } = {}) {
    this.dirty = true;
    this.edits++;
    timeline.layout();
    if (!live) {
      commit();
      renderInspector();
      renderSongSummary();
      scheduleAutoSave();
      if (app.sceneId) renderSceneBanner();
    }
  },
};

const audio = $("audio");
const volume = createVolume();
volume.bind($("volume"), (g) => { audio.volume = g; });
const timeline = new Timeline(app);
const music = new MusicEditor({ api, status, volume, songs: () => app.songs || [], songsChanged: () => refreshAudio(),
  opened: (ref) => prefs.set("lastSong", songKey(ref)), aiSectionNotes: (...a) => aiSectionNotes(...a), songFacts: (ref) => songFacts(ref), hasAI: () => !!aiVia || deviceNotes.ready(),
  draftsChanged: () => draftsChanged(), songColours: (ref) => offerSongColours(ref), songLyrics: (ref, opts) => openSongLyrics(ref, opts), lyricsChanged: () => madeFrom.clear(), partsLater: (ref) => prepareParts([ref], { first: true }),
  pickSong: (o) => pickSong(o) });
const hasAudio = () => !!app.show.audio && audio.src !== "";

// The show's lyrics word by word (its copy of its song's, lyrics.js), for the timeline's lyrics row.
let wordsMemo = null;
app.lyricWords = () => {
  const show = app.show, l = show?.lyrics;
  if (!l || (l.song && l.song !== show.audio?.path)) return [];
  if (wordsMemo?.l === l && wordsMemo.v === show.voice) return wordsMemo.words;
  const words = (savedLines(l) || []).flatMap((line, i) => lineWords(line, show.voice || null).map((w) => ({ ...w, i })));
  wordsMemo = { l, v: show.voice, words };
  return words;
};

// Light roles (roles.js) ------------------------------------------------------------------------
// Every light, and each part of a split one, that a role can be given to.
function roleLanes() {
  return app.deviceList.flatMap((d) => [
    { id: d.id, name: d.name, segments: d.segments, ...(d.matrix ? { matrix: d.matrix } : {}), ...(isSlow(d) ? { slow: true } : {}) },
    ...(d.parts || []).map((p) => ({ id: partId(d, p), name: `${d.name} · ${p.name}`, segments: partSize(p), part: true,
      ...(isSlow(d) ? { slow: true } : {}) })),
  ]);
}

// Your house's roles, as picked (the rest are guesses), from the server once.
let houseRoles = null;
async function loadHouseRoles() {
  // Not kept if it couldn't be asked: saving a role then would wipe the others.
  if (!houseRoles) houseRoles = await api("api/light-roles").catch(() => null);
  return houseRoles || {};
}

// A select of the roles, the first option standing for what it falls back to ("Guess: Melody").
function roleSelect(label, fallback, value, onChange) {
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", label);
  sel.append(new Option(fallback, ""), ...Object.entries(ROLES).map(([k, name]) => new Option(name, k)));
  sel.value = value || "";
  sel.addEventListener("change", () => onChange(sel.value || null));
  return sel;
}

// Setup → Devices → Light roles.
async function renderLightRoles() {
  const lanes = roleLanes(), house = await loadHouseRoles(), guess = guessRoles(lanes);
  const unknown = !houseRoles; // couldn't be asked: no changes, which would wipe the rest
  $("roles-none").hidden = lanes.length > 0;
  $("roles-table").hidden = !lanes.length;
  $("roles-rows").replaceChildren(...lanes.map((l) => {
    const tr = document.createElement("tr");
    const name = document.createElement("td");
    name.textContent = l.name;
    if (l.part) name.className = "role-part";
    const pick = document.createElement("td");
    pick.append(roleSelect(`What ${l.name} reacts to`, `Guess: ${ROLES[guess[l.id]]}`, house[l.id], async (role) => {
      const next = { ...house };
      if (role) next[l.id] = role; else delete next[l.id];
      try {
        await api("api/light-roles", { method: "PUT", json: cleanRoles(next, lanes.map((x) => x.id)) });
        houseRoles = next;
        status(`${l.name} now reacts to ${role ? ROLES[role].toLowerCase() : `${ROLES[guess[l.id]].toLowerCase()} (the guess)`}`, "saved");
      } catch (e) { status(`Couldn't save the role: ${e.message}`, true); }
      renderLightRoles();
    }));
    pick.querySelector("select").disabled = unknown;
    tr.append(name, pick);
    return tr;
  }));
}

// Show settings → Light roles: this show's own role for any light, else the house's.
async function renderShowRoles() {
  const lanes = roleLanes(), house = rolesFor(lanes, await loadHouseRoles());
  const used = new Set(app.show.tracks.map((t) => t.device));
  const box = $("show-roles");
  box.replaceChildren(...lanes.filter((l) => used.has(l.id)).flatMap((l) => {
    const name = Object.assign(document.createElement("span"), { textContent: l.name });
    const sel = roleSelect(`What ${l.name} reacts to in this show`, `House: ${ROLES[house[l.id]]}`, app.show.roles?.[l.id], (role) => {
      const next = { ...(app.show.roles || {}) };
      if (role) next[l.id] = role; else delete next[l.id];
      if (Object.keys(next).length) app.show.roles = next; else delete app.show.roles;
      app.changed();
    });
    return [name, sel];
  }));
  if (!box.children.length) box.append(Object.assign(document.createElement("span"), { className: "hint", textContent: "This show has no lights yet." }));
}

// Show settings → Visitors' phones (phones.js): whether they join this show, and its Phones lane.
function renderShowPhones() {
  $("show-phones").checked = app.show.phones !== false;
  $("show-phones-hint").textContent = phonesOn ? ""
    : "Phones only join once Let visitors' phones join the show is on, under Public page → Listening.";
  $("show-phones-lane").textContent = hasPhonesLane(app.show) ? "Remove the Phones lane" : "Add a Phones lane";
}

// Show settings → Brightness ------------------------------------------------
// Dragging a slider redraws the preview straight away; letting go saves it as one change (Undo).
function wireLevel(input, out, set) {
  const apply = (live) => {
    set(input.value);
    out.value = `${input.value}%`;
    app.changed({ live });
    if (live) timeline.draw();
  };
  input.addEventListener("input", () => apply(true));
  input.addEventListener("change", () => apply(false));
}

function renderShowBrightness() {
  const whole = wholeLevel(app.show);
  $("show-brightness").value = whole;
  $("show-brightness-out").value = `${whole}%`;
  const box = $("show-light-brightness");
  box.replaceChildren();
  const ids = lightsInShow(app.show, app.devices).filter((id) => app.lights[id]);
  $("show-light-brightness-head").hidden = !ids.length;
  for (const id of ids) {
    const level = lightLevel(app.show, id), key = `show-bright-${box.children.length / 3}`;
    const label = document.createElement("label");
    label.htmlFor = key;
    label.textContent = app.lights[id].name;
    const input = document.createElement("input");
    Object.assign(input, { id: key, type: "range", min: 1, max: 100, step: 1, value: level });
    const out = document.createElement("output");
    out.htmlFor = key;
    out.value = `${level}%`;
    wireLevel(input, out, (v) => setLightLevel(app.show, id, v));
    box.append(label, input, out);
  }
}

// history -----------------------------------------------------------------
function commit() {
  app.history.splice(app.historyIndex + 1);
  app.history.push(JSON.stringify(app.show));
  if (app.history.length > 100) app.history.shift();
  app.historyIndex = app.history.length - 1;
}

function restore(step) {
  const i = app.historyIndex + step;
  if (i < 0 || i >= app.history.length) return;
  app.historyIndex = i;
  app.show = keepLevels(app.show, JSON.parse(app.history[i]));
  setMusicLevels(app.show.audio ? app.show.loudness : null);
  setVoiceLevels(app.show.audio ? singerOf(app.show) : null);
  app.dirty = true;
  app.edits++;
  app.selected = null;
  $("show-name").value = app.show.name; // undo can take back a rename
  if ($("show-dialog").open) { renderShowBrightness(); fillSeasonPicker($("show-season"), app.show.season); }
  renderInspector();
  timeline.layout();
  scheduleAutoSave();
}

// devices -------------------------------------------------------------------
async function loadDevices() {
  const [list, groups, seasons] = await Promise.all([api("api/devices"), api("api/light-groups").catch(() => []),
    api("api/seasons").catch(() => [])]);
  app.deviceList = list;
  app.groups = groups;
  app.seasons = seasons;
  house.away = awayIds(list, seasons);
  indexDevices();
  if (showListCache.length) renderShowLists(showListCache); // the season names and buttons
}

// Profiles (profiles.js) ------------------------------------------------------------------------------
const liveName = () => profile.view?.profiles.find((p) => p.live)?.name || "the live profile";

async function loadProfiles() {
  profile.view = await api("api/profiles").catch(() => null);
  profile.id = pickedProfile(profile.view, prefs.get("profile", null));
  profile.hidden = elsewhere(profile.view, profile.id);
  app.offProfile = (device) => onlyElsewhere(device, profile.hidden, GROUP);
  house.photoQuery = onPlan() ? `&profile=${encodeURIComponent(profile.id)}` : "";
  renderProfiles();
}

// The picker in the top bar (with more than one profile), the banner on a plan, and Setup → Devices → Profiles.
function renderProfiles() {
  const v = profile.view;
  const list = v?.profiles || [];
  const pick = $("profile-pick");
  $("profile-pick-wrap").hidden = list.length < 2;
  pick.replaceChildren(...list.map((p) => new Option(p.live ? `${p.name} (live)` : p.name, p.id)));
  pick.value = profile.id || "";
  $("profile-banner").hidden = !onPlan();
  document.body.classList.toggle("on-plan", onPlan());
  if (onPlan()) {
    const here = list.find((p) => p.id === profile.id);
    $("profile-banner-text").innerHTML = "";
    $("profile-banner-text").append("You're looking at ", Object.assign(document.createElement("b"), { textContent: here.name }),
      ", which isn't live. Shows and scenes you play here play only in the preview, not on your lights.");
    $("profile-banner-back").textContent = `Back to ${liveName()}`;
  }
  const box = $("profile-rows");
  if (!box) return;
  box.replaceChildren(...list.map((p) => {
    const row = document.createElement("div");
    row.className = `season-row profile-row${p.id === profile.id ? " current" : ""}`;
    const name = Object.assign(document.createElement("span"), { className: "season-name", textContent: p.name });
    const bits = [`${p.lights.length} light${p.lights.length === 1 ? "" : "s"}`];
    if (p.live) bits.unshift("Live: plays on your lights");
    if (p.id === profile.id) bits.push("you're looking at it");
    const note = Object.assign(document.createElement("span"), { className: "hint", textContent: bits.join(" · ") });
    const acts = document.createElement("span");
    acts.className = "group";
    if (p.id !== profile.id) acts.append(button("Open", () => switchProfile(p.id), "ghost small"));
    acts.append(button("Rename…", () => renameProfile(p), "ghost small"));
    if (!p.live) {
      acts.append(button("Make this the live one…", () => makeProfileLive(p), "small"));
      acts.append(button("Delete…", () => deleteProfile(p), "ghost small danger"));
    }
    row.append(name, note, acts);
    return row;
  }));
}

// Switching profile reloads the page, so every list, the house and the lanes follow it. Coming back to
// the live profile makes ready the shows and scenes changed on a plan.
async function switchProfile(id) {
  if (id === profile.id) return;
  try { if (app.dirty) await autoSave(); } catch { /* the page asks before leaving */ }
  if (onPlan() && id === profile.view?.live) prefs.set("profile.rebake", true);
  prefs.set("profile", id);
  location.reload();
}

const profileNameTaken = (n, but = null) => (profile.view?.profiles || [])
  .some((p) => p.id !== but && p.name.toLowerCase() === n.trim().toLowerCase()) ? "There's already a profile with that name" : "";

async function newProfile() {
  const here = profile.view?.profiles.find((p) => p.id === profile.id);
  const name = await askText(`New profile: a copy of ${here?.name || "this one"}`, {
    value: profile.view?.profiles.length === 1 ? "Next year" : "", max: 40, check: (n) => profileNameTaken(n) });
  if (!name) return;
  try {
    const out = await api("api/profiles", { method: "POST", json: { name, from: profile.id } });
    status(`${name} made: it has the same lights and house as ${here?.name || "the one you were on"}`, "saved", "lights");
    await switchProfile(out.id);
  } catch (e) { status(`Couldn't make the profile: ${e.message}`, true, "lights"); }
}

async function renameProfile(p) {
  const name = await askText("Rename the profile", { value: p.name, max: 40, check: (n) => profileNameTaken(n, p.id) });
  if (!name || name === p.name) return;
  try {
    profile.view = await api(`api/profiles/${encodeURIComponent(p.id)}`, { method: "PUT", json: { name } });
    renderProfiles();
  } catch (e) { status(`Couldn't rename the profile: ${e.message}`, true, "lights"); }
}

async function deleteProfile(p) {
  const own = p.lights.filter((id) => !profile.view.profiles.some((o) => o !== p && o.lights.includes(id))).length;
  if (!(await askYes(`Delete ${p.name}? Its house photo, tracing, groups and roles go${own ? `, and so ${own === 1 ? "does the light" : `do the ${own} lights`} only in it` : ""}. Your shows keep their effects.`,
    { yes: "Delete", danger: true }))) return;
  try {
    profile.view = await api(`api/profiles/${encodeURIComponent(p.id)}`, { method: "DELETE" });
    if (p.id === profile.id) { prefs.set("profile", null); location.reload(); return; }
    profile.hidden = elsewhere(profile.view, profile.id);
    renderProfiles();
    timeline.layout();
    status(`${p.name} deleted`, "saved", "lights");
  } catch (e) { status(`Couldn't delete the profile: ${e.message}`, true, "lights"); }
}

async function makeProfileLive(p) {
  if (!(await askYes(liveWarning(profile.view, p.id), { yes: "Make it live" }))) return;
  try {
    try { if (app.dirty) await autoSave(); } catch { /* saved again once it's live */ }
    await api(`api/profiles/${encodeURIComponent(p.id)}/live`, { method: "POST" });
    prefs.set("profile", p.id);
    prefs.set("profile.rebake", true);
    location.reload();
  } catch (e) { status(`Couldn't make ${p.name} live: ${e.message}`, true, "lights"); }
}

// Back on the live profile after changes on a plan (or after making a plan live): every show whose frames
// aren't the ones it would make now is saved again, in the background, as Check all shows → Fix does.
async function bakeOutOfDate() {
  // With more than one profile, a light changed on a plan (in any browser) changes the live frames too.
  if (onPlan() || (!prefs.get("profile.rebake", false) && (profile.view?.profiles.length || 0) < 2)) return;
  let list;
  try { list = await api("api/shows"); } catch { return; }
  await picturesReady;
  let done = 0;
  for (const s of list) {
    if ((s.id === app.showId && app.dirty) || !s.baked) continue; // unbaked ones are keepShowsReady's
    try {
      const show = s.id === app.showId ? app.show : await api(`api/shows/${encodeURIComponent(s.id)}`);
      const pos = housePositionsFor(show);
      const saved = (await api(`api/shows/${encodeURIComponent(s.id)}/baked/key`).catch(() => null))?.key;
      if (saved && saved === bakeNoteFor(pos, show)) continue;
      if (!done) status("Saving your shows again for your live lights…", "info", "profile");
      await uploadBake(s.id, await bakeOff(show, app.devices, FPS, pos, app.groups), undefined, bakeNoteFor(pos, show));
      if (s.id === app.showId) app.bakedKey = showBakeKey(pos);
      done++;
    } catch { /* Check all shows finds it */ }
  }
  prefs.set("profile.rebake", false);
  if (done) {
    await refreshShows();
    status(`${done} show${done === 1 ? "" : "s"} saved again for your live lights`, "saved", "profile");
  }
}

// Seasons (seasons.js): which props are packed away just now. A part goes with its light.
const isAway = (d) => !!d && awayIds(app.deviceList, app.seasons).has(d.parent || d.light?.id || d.id);

async function saveSeasons(next, what = "Seasons saved") {
  try {
    app.seasons = await api("api/seasons", { method: "PUT", json: next });
    status(what, "saved", "lights");
  } catch (e) { status(`Couldn't save your seasons: ${e.message}`, true, "lights"); }
  house.away = awayIds(app.deviceList, app.seasons);
  indexDevices(); // lanes follow: a deleted season's shows list every light again, and notes change
  renderDevices();
  if (showListCache) renderShowLists(showListCache);
}

// Setup → Devices → Seasons: a line each, with its lights and its Out / Packed away switch.
function renderSeasons() {
  const box = $("season-rows");
  if (!box) return;
  const seasons = app.seasons || [];
  box.replaceChildren(...seasons.map((s) => {
    const row = document.createElement("div");
    row.className = `season-row${s.out ? "" : " away"}`;
    const lights = app.deviceList.filter((d) => (d.seasons || []).includes(s.id));
    const name = Object.assign(document.createElement("span"), { className: "season-name", textContent: s.name });
    const count = Object.assign(document.createElement("span"), { className: "hint",
      textContent: lights.length ? lights.map((d) => d.name).join(", ") : "No lights yet: tick this season in a light's window" });
    const sw = Object.assign(document.createElement("input"), { type: "checkbox", checked: s.out });
    sw.setAttribute("aria-label", `${s.name} props are out`);
    const swLabel = Object.assign(document.createElement("label"), { className: "row" });
    const state = document.createElement("span");
    state.textContent = s.out ? "Out" : "Packed away";
    swLabel.append(sw, " ", state);
    swLabel.title = "Off when the props are packed away: nothing is sent to them, and shows play on everything else";
    sw.addEventListener("change", () => saveSeasons(seasons.map((x) => (x.id === s.id ? { ...x, out: sw.checked } : x)),
      sw.checked ? `${s.name} props are out` : `${s.name} props are packed away`));
    const rename = button("Rename…", async () => {
      const v = await askText("Rename the season", { value: s.name, max: 40,
        check: (n) => (seasons.some((x) => x !== s && x.name.toLowerCase() === n.trim().toLowerCase()) ? "There's already a season with that name" : "") });
      if (v && v !== s.name) saveSeasons(seasons.map((x) => (x.id === s.id ? { ...x, name: v } : x)));
    }, "ghost small");
    const del = button("Delete…", async () => {
      if (!(await askYes(`Delete the ${s.name} season? Its lights become all-year lights.`, { yes: "Delete", danger: true }))) return;
      // Its lights let go of it, so a new season with the same name starts with none.
      let untagged = false;
      for (const d of app.deviceList) {
        if (!(d.seasons || []).includes(s.id)) continue;
        d.seasons = d.seasons.filter((t) => t !== s.id);
        if (!d.seasons.length) delete d.seasons;
        untagged = true;
      }
      if (untagged) await saveDevices();
      saveSeasons(seasons.filter((x) => x.id !== s.id), `${s.name} deleted`);
    }, "ghost small danger");
    row.append(name, swLabel, count, Object.assign(document.createElement("span"), { className: "spacer" }), rename, del);
    return row;
  }));
  if (!seasons.length) box.replaceChildren(Object.assign(document.createElement("p"), { className: "hint", textContent: "No seasons. Press + New season to add one." }));
}

// Show settings and New show: Any season, or one of the seasons.
function fillSeasonPicker(sel, value) {
  sel.replaceChildren(new Option("Any season: every light", ""));
  for (const s of app.seasons || []) sel.add(new Option(s.name, s.id, false, s.id === value));
  if (!(app.seasons || []).some((s) => s.id === value)) sel.value = "";
}

// Edit light window: the seasons this light is put up for.
function seasonControls(d) {
  const box = document.createElement("div");
  box.className = "season-ticks";
  for (const s of app.seasons || []) {
    const tick = Object.assign(document.createElement("input"), { type: "checkbox", checked: (d.seasons || []).includes(s.id) });
    tick.addEventListener("change", () => {
      const next = (app.seasons || []).map((x) => x.id).filter((id) => (id === s.id ? tick.checked : (d.seasons || []).includes(id)));
      if (next.length) d.seasons = next; else delete d.seasons;
      saveDevices().then(() => { house.away = awayIds(app.deviceList, app.seasons); });
    });
    const l = Object.assign(document.createElement("label"), { className: "row" });
    l.append(tick, ` ${s.name}`);
    box.append(l);
  }
  if (!(app.seasons || []).length) box.append(Object.assign(document.createElement("span"), { className: "hint", textContent: "No seasons yet" }));
  return box;
}

// A light split into parts plays as one pseudo-light per part, keyed "light#part", and its own
// track plays across all the parts joined together (see composeLight). Segments outside every part
// stay off. app.devices holds what each track plays on; app.lights holds the physical lights.
const partId = (d, p) => `${d.id}#${p.id}`;
function partDevice(d, p) {
  const segments = partSize(p);
  // A matrix's part is a little matrix of its own, in plain rows, so grid effects fill it.
  const grid = partGrid(p) && { matrix: { ...partGrid(p), start: "top left", order: "rows", zigzag: false } };
  // A shaped prop's bit is a little shape of its own, laid out as it sits in the prop.
  const bit = isBitPart(p) && { shape: bitShape(d.shape, p), bits: undefined };
  return { ...d, id: partId(d, p), name: `${d.name} · ${p.name}`, partName: p.name, parent: d.id, part: p, ...bit,
    partIndex: lanesOf(d).indexOf(p), from: p.from, to: p.to, segments, parts: undefined, ...grid,
    bulbs: d.bulbs ? Math.max(1, Math.round(d.bulbs * segments / d.segments)) : null };
}
// What a split light's own track plays on: a strip's parts end to end, as one strip, or a matrix whole.
function allPartsDevice(d) {
  const segments = wholeSegments(d);
  return { ...d, segments, light: d, bulbs: d.bulbs ? Math.max(1, Math.round(d.bulbs * segments / d.segments)) : null };
}
// The device a track plays on, or null for a missing light or a split light played as parts only.
const playingDev = (tr) => {
  const d = app.devices[tr.device];
  return d && d.light?.whole !== false ? d : null;
};

function indexDevices() {
  app.devices = {};
  app.lights = {};
  for (const d of app.deviceList) {
    app.lights[d.id] = d;
    app.devices[d.id] = lanesOf(d).length ? allPartsDevice(d) : d;
    for (const p of lanesOf(d)) app.devices[partId(d, p)] = partDevice(d, p);
  }
  app.devices[PHONES] = PHONE_LANE;
  ensureTracks();
  renderDevices();
  layoutPreview();
  timeline.layout();
}

// The Phones lane (phones.js) plays on visitors' phones' screens, a small upright matrix. It's in
// app.devices (PHONE_LANE) so the timeline and the effect chooser treat it as one; it's never a real light.

// Every show has the House lane at the top, then a track per light.
function ensureTracks() {
  if (!app.show.tracks.some((t) => t.device === HOUSE)) {
    app.show.tracks.unshift({ device: HOUSE, clips: [] });
    app.selected = null; // track numbers have moved
  }
  const tracks = app.show.tracks, before = tracks.map((t) => t.device).join();
  const has = (id) => tracks.some((t) => t.device === id);
  // A show set to a season lists the all-year lights and that season's props (seasons.js).
  const listed = (d) => inSeason(d, app.show.season, app.seasons);
  for (const d of app.deviceList) {
    if (!listed(d)) continue;
    const lanes = lanesOf(d);
    if (!lanes.length) {
      // Back where its parts were, if it had any.
      const at = tracks.findIndex((t) => t.device.startsWith(`${d.id}#`));
      if (!has(d.id)) tracks.splice(at < 0 ? tracks.length : at, 0, { device: d.id, clips: [] });
      continue;
    }
    const own = tracks.findIndex((t) => t.device === d.id);
    if (d.whole === false) {
      // Parts only: the light's own track goes, unless it still has effects on it.
      if (own >= 0 && !tracks[own].clips.length) tracks.splice(own, 1);
    } else if (own < 0) {
      const first = tracks.findIndex((t) => t.device.startsWith(`${d.id}#`));
      tracks.splice(first < 0 ? tracks.length : first, 0, { device: d.id, clips: [] });
    }
    // Part tracks go just under the whole light's track, in order.
    let at = tracks.findIndex((t) => t.device === d.id || app.devices[t.device]?.parent === d.id);
    if (at < 0) at = tracks.length;
    else if (tracks[at].device === d.id) at++;
    for (const p of lanes) {
      const id = partId(d, p);
      const i = tracks.findIndex((t) => t.device === id);
      if (i >= 0) { at = Math.max(at, i + 1); continue; }
      tracks.splice(at, 0, { device: id, clips: [] });
      at++;
    }
  }
  // A lane per light group, under the House lane.
  for (const g of app.groups) if (!has(GROUP + g.id)) tracks.splice(1, 0, { device: GROUP + g.id, clips: [] });
  // Empty tracks for parts and groups that no longer exist.
  // Empty tracks for lights outside the show's season go too; one with effects stays, so nothing is lost.
  const lightOf = (t) => app.lights[t.device] || app.lights[app.devices[t.device]?.parent];
  app.show.tracks = tracks.filter((t) => ((isGroupTrack(t.device) ? groupById(t.device) : !t.device.includes("#") || app.devices[t.device])
    && (!lightOf(t) || listed(lightOf(t)))) || t.clips.length);
  // Tracks follow the Devices tab's order: the House lane, then each light with its parts. Tracks for
  // missing lights stay at the end.
  const order = new Map(app.deviceList.map((d, i) => [d.id, i]));
  const rank = (t) => {
    if (t.device === HOUSE) return -1;
    if (t.device === PHONES) return 1e12; // last, under the lights
    if (isGroupTrack(t.device)) {
      const g = app.groups.indexOf(groupById(t.device));
      return g < 0 ? Infinity : -1 + (g + 1) / (app.groups.length + 1);
    }
    const dev = app.devices[t.device];
    if (!dev) return Infinity;
    if (!dev.parent) return order.get(dev.id) * 1000;
    const light = app.lights[dev.parent];
    return order.get(light.id) * 1000 + 1 + lanesOf(light).findIndex((p) => partId(light, p) === t.device);
  };
  app.show.tracks.sort((a, b) => rank(a) - rank(b) || 0);
  if (app.show.tracks.map((t) => t.device).join() !== before) app.selected = null; // track numbers have moved
}

async function saveDevices() {
  // Parts have to fit the light, so a light made shorter trims them.
  for (const d of app.deviceList) {
    if (d.matrix) {
      // On a matrix, parts that no longer fit the grid are dropped (and you're told).
      const kept = (d.parts || []).filter((p) => isRectPart(p) && p.x + p.w <= d.matrix.w && p.y + p.h <= d.matrix.h);
      const lost = (d.parts || []).filter((p) => !kept.includes(p));
      if (lost.length) status(`${lost.map((p) => p.name).join(", ")} no longer ${lost.length === 1 ? "fits" : "fit"} ${d.name}'s grid, so ${lost.length === 1 ? "it was" : "they were"} removed. Their clips stay in your shows`, "hint");
      d.parts = kept;
    } else d.parts = (d.parts || []).filter((p) => !isRectPart(p) && p.from <= d.segments).map((p) => ({ ...p, to: Math.min(p.to, d.segments) }));
  }
  try {
    app.deviceList = await api("api/devices", { method: "PUT", json: app.deviceList });
    indexDevices();
    keepBlocksReady();
    sceneEd.keepReady();
    status("Lights saved", "saved", "lights");
  } catch (e) {
    app.saveError = e.message;
    status(`Couldn't save your lights: ${e.message}`, true, "lights");
    return false;
  }
  for (const d of app.deviceList) retestLight(d);
  return true;
}

// Tests running on the Devices tab, by light id. A light that changes while its test is still on
// gets the test again, so new segment counts, parts or Reverse show on the light straight away.
const deviceTests = {}; // id -> {what: "rainbow" | "parts" | a part's id, until, sent}

// A still test frame: a matrix's wiring check, or a light's parts in their colours.
const testFrame = (d, what) => (what === "shape" ? shapeTestFrame(d.segments)
  : what === "matrix" ? toWire(matrixTestFrame(gridOf(d)), d.matrix)
  : gridOf(d) ? toWire(partsFrame(d, what === "parts" ? undefined : what), d.matrix) // a matrix's parts, in its wiring order
  : partsFrame(d, what === "parts" ? undefined : what));

async function testLight(d, what = "rainbow") {
  if (isAway(d)) { status(`${d.name} is packed away. Switch its season to Out under Seasons first`, "hint"); return false; }
  const seconds = what === "rainbow" ? 20 : 60;
  const json = { ...d, seconds };
  if (what !== "rainbow") json.rgb = toHex(testFrame(d, what));
  const sent = JSON.stringify({ ...json, seconds: 0 });
  try {
    await api("api/devices/test", { method: "POST", json });
    deviceTests[d.id] = { what, until: Date.now() + seconds * 1000, sent };
    return true;
  } catch (e) {
    delete deviceTests[d.id];
    status(`Test failed: ${e.message}`, true);
    return false;
  }
}

function retestLight(d) {
  const t = deviceTests[d.id];
  if (!t) return;
  const gone = t.what === "shape" ? !shapeOf(d) : t.what === "matrix" ? !gridOf(d) : !["rainbow", "parts"].includes(t.what) && !(d.parts || []).some((p) => p.id === t.what);
  if (t.until < Date.now() || !linked(d) || (d.protocol === "whole" && t.what !== "rainbow") || gone) {
    delete deviceTests[d.id];
    return;
  }
  const json = { ...d, seconds: 0 };
  if (t.what !== "rainbow") json.rgb = toHex(testFrame(d, t.what));
  if (JSON.stringify(json) !== t.sent) testLight(d, t.what);
}

async function stopTest(d) {
  delete deviceTests[d.id];
  try { await api("api/devices/test", { method: "POST", json: { ...d, stop: true } }); } catch { /* it lets go by itself */ }
}

// A light blinking white (the pre-show check) or a white bar going along it (Check segments).
async function patternLight(d, pattern, seconds = 60) {
  if (isAway(d)) { status(`${d.name} is packed away. Switch its season to Out under Seasons first`, "hint"); return false; }
  delete deviceTests[d.id];
  try {
    await api("api/devices/test", { method: "POST", json: { ...d, seconds, pattern } });
    return true;
  } catch (e) {
    status(`Couldn't light ${d.name}: ${e.message}`, true);
    return false;
  }
}

async function checkSegments(d) {
  if (await patternLight(d, "chase", 60)) {
    status(`A white bar is going along ${d.name} for a minute, from its first ${unitWord(d, 1)} to its last. `
      + "Watch for a stretch it skips, or a bar that starts at the wrong end", "info");
  }
}

// Show health (showhealth.js): what in saved shows won't play as you'd expect, without opening them.
// The fits are the timeline's own (fitFor), worked out a few at a time so the page stays smooth.
function fitLater(clip, dev, opts) {
  return new Promise((resolve) => {
    const now = fitFor(clip, dev, opts, resolve);
    if (now) resolve(now);
  });
}

function trackPlaysOn(t) {
  if (t.device === HOUSE) return { kind: "house" };
  if (onlyElsewhere(t.device, profile.hidden, GROUP)) return { kind: "elsewhere" }; // another profile's light
  if (isGroupTrack(t.device)) return { kind: "group" };
  const dev = app.devices[t.device];
  return dev ? { kind: "light", name: dev.name, dev } : { kind: "missing" };
}

async function checkShowHealth(ids, list = null) {
  if (!list) { try { list = await api("api/shows"); } catch { list = []; } }
  await picturesReady; // their ids are part of each bake note
  const pos = housePositionsAll();
  // As fitContext does for the House lane: every light, with where it's traced on the photo.
  const houseOpts = () => ({ house: { lights: houseLights().map((d) => ({ name: d.name, placed: !!pos[d.id],
    positions: pos[d.id] || null, device: { protocol: d.protocol, segments: d.segments } })) } });
  const one = async (id) => {
    const row = list.find((s) => s.id === id);
    let show;
    try { show = id === app.showId && app.dirty ? app.show : await api(`api/shows/${encodeURIComponent(id)}`); } catch { return null; }
    // The open show with changes not saved yet gets its frames when it's saved, so it isn't out of date.
    const open = id === app.showId && app.dirty;
    let current = true;
    // On a plan, frames are the live profile's, so they're only checked there.
    if (row?.baked && !open && !onPlan()) {
      const saved = (await api(`api/shows/${encodeURIComponent(id)}/baked/key`).catch(() => null))?.key;
      current = !saved || saved === bakeNoteFor(housePositionsFor(show), show);
    }
    const problems = await showProblems(show, {
      track: trackPlaysOn, ready: open || !!row?.baked, current,
      fit: (c, t) => {
        const on = trackPlaysOn(t);
        return on.kind === "house" ? fitLater(c, null, houseOpts()) : fitLater(c, on.dev, {});
      },
    });
    return { id, name: show.name || row?.name || id, problems };
  };
  // A few at a time: each needs the show and its bake note from the server.
  const out = new Array(ids.length).fill(null);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, ids.length) }, async () => {
    while (next < ids.length) { const k = next++; out[k] = await one(ids[k]); }
  }));
  return out.filter(Boolean);
}

// Saves a show's frames again with the lights, groups and tracing as they are now (Fix).
async function resaveShow(id) {
  if (onPlan()) throw new Error(`switch to ${liveName()} first: only the live profile's frames are saved`);
  const show = id === app.showId ? app.show : await api(`api/shows/${encodeURIComponent(id)}`);
  await picturesReady;
  const pos = housePositionsFor(show);
  await uploadBake(id, await bakeOff(show, app.devices, FPS, pos, app.groups), undefined, bakeNoteFor(pos, show));
  if (id === app.showId) app.bakedKey = showBakeKey(pos);
  await refreshShows();
}

// Open and Fix beside a show's problem. `leave()` closes the window it's in before opening the show.
function healthButtons(x, li, leave) {
  const acts = document.createElement("span");
  acts.className = "ps-acts";
  const open = button("Open", async () => { leave(); await openFromList(x.show); }, "ghost small");
  open.setAttribute("aria-label", `Open ${x.name}`);
  acts.append(open);
  if (x.resave) {
    const fix = button("Fix", async () => {
      const done = busyButton(fix, "Saving…");
      try {
        await resaveShow(x.show);
        li.replaceWith(preshowLine({ level: "ok", text: `${x.name}: saved again as things are now.` }));
      } catch (e) {
        status(`Couldn't save ${x.name} again: ${e.message}`, true);
      } finally { done(); }
    }, "ghost small");
    fix.setAttribute("aria-label", `Save ${x.name} again`);
    acts.append(fix);
  }
  li.append(acts);
}

// A WLED with Wi-Fi sleep on (preshow.py): Fix ticks Disable WiFi sleep on it and restarts it.
function sleepButton(x, li) {
  const acts = document.createElement("span");
  acts.className = "ps-acts";
  const fix = button("Fix", async () => {
    const done = busyButton(fix, "Changing…");
    try {
      await api("api/preshow/wled-sleep", { method: "POST", json: { ip: x.wled_sleep } });
      li.replaceWith(preshowLine({ level: "ok", text: `${x.light}: Wi-Fi sleep switched off. It's restarting, so give it about 10 seconds.` }));
    } catch (e) {
      status(`Couldn't change ${x.light}: ${e.message}`, true);
    } finally { done(); }
  }, "ghost small");
  fix.setAttribute("aria-label", `Turn Wi-Fi sleep off on ${x.light}`);
  acts.append(fix);
  li.append(acts);
}

// Library → Shows → Check all shows.
async function openShowHealth() {
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const dlg = el("dialog", { className: "effect-dialog form-dialog preshow-dialog" });
  const body = el("div", { className: "form-dialog-body" }, el("p", { textContent: "Checking every show…" }));
  const close = el("button", { type: "button", className: "primary", textContent: "Done" });
  // Not a form: Open and Fix would submit it and close the window.
  dlg.append(el("div", { className: "effect-dialog-head" }, el("h3", { textContent: "Check all shows" })), body,
    el("div", { className: "form-dialog-foot" }, el("span", { className: "spacer" }), close));
  close.addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  let list = [];
  try { list = await api("api/shows"); } catch (e) { body.replaceChildren(el("p", { className: "hint warn", textContent: `Couldn't list your shows: ${e.message}` })); return; }
  const results = await checkShowHealth(list.map((s) => s.id), list);
  if (!dlg.open) return;
  const ul = el("ul", { className: "ps-lines" });
  for (const x of healthLines(results)) {
    const li = preshowLine(x);
    if (x.show) healthButtons(x, li, () => dlg.close());
    ul.append(li);
  }
  body.replaceChildren(el("p", { className: "hint", textContent: "Nothing is changed unless you press Fix. Clips that won't work stay in your shows, and play as they always did." }), ul);
}

// Pre-show check (Setup → Devices): the server's checks (preshow.py), then each light blinks in turn for
// you to say whether you see it, then the results, the last of which Setup shows.
const preshow = { groups: [], look: [], seen: [], lit: null, asking: null, run: 0, pub: null, timing: [], steps: [] };
// "Step 2 of 4: light 1 of 3": the steps are Checking, Looking (with lights to look at), Timing (with
// phones listening on the visitors' page) and Results.
const psStep = (name, what = name.toLowerCase()) => `Step ${preshow.steps.indexOf(name) + 1} of ${preshow.steps.length}: ${what}`;

async function loadPreshowLast() {
  $("preshow-last").textContent = lastText(await api("api/preshow/last").catch(() => null));
}

function preshowLetGo() {
  if (preshow.lit) stopTest(preshow.lit);
  preshow.lit = preshow.asking = null;
}

const PS_MARK = { ok: "✓", info: "i", warn: "!", fail: "✕" };
const PS_WORD = { ok: "Good", info: "Note", warn: "Look at this", fail: "Problem" };

function preshowLine(x) {
  const li = document.createElement("li");
  li.className = `ps-line ps-${x.level}`;
  const mark = Object.assign(document.createElement("span"), { className: "ps-mark", textContent: PS_MARK[x.level] });
  mark.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.append(Object.assign(document.createElement("span"), { className: "sr-only", textContent: `${PS_WORD[x.level]}: ` }), x.text);
  if (x.fix) text.append(Object.assign(document.createElement("span"), { className: "ps-fix", textContent: x.fix }));
  li.append(mark, text);
  return li;
}

function preshowList(groups) {
  const box = document.createElement("div");
  box.className = "ps-groups";
  for (const g of groups) {
    const h = Object.assign(document.createElement("h4"), { textContent: g.title });
    const ul = document.createElement("ul");
    ul.className = "ps-lines";
    if (g.summary) ul.append(preshowLine({ ...g.summary, fix: g.items.length ? "" : g.summary.fix }));
    ul.append(...g.items.map((x) => {
      const li = preshowLine(x);
      if (x.show) healthButtons(x, li, () => $("preshow-dialog").close());
      if (x.wled_sleep) sleepButton(x, li);
      return li;
    }));
    if (g.summary && g.items.length) ul.classList.add("ps-under");
    box.append(h, ul);
  }
  return box;
}

function preshowShow({ step = "", body = [], foot = [] }) {
  $("preshow-step").textContent = step;
  $("preshow-body").replaceChildren(...body);
  $("preshow-foot").replaceChildren(Object.assign(document.createElement("span"), { className: "spacer" }), ...foot);
  $("preshow-foot").querySelector(".primary")?.focus();
}

const psClose = () => button("Close", () => $("preshow-dialog").close(), "ghost");

async function openPreshow() {
  const run = ++preshow.run;
  preshowLetGo();
  if (!$("preshow-dialog").open) $("preshow-dialog").showModal();
  preshowShow({ step: "Checking…", foot: [psClose()],
    body: [Object.assign(document.createElement("p"), { textContent: "Asking your lights whether they're there, and checking how tonight's shows start, the shows themselves and the sound. This takes a few seconds…" })] });
  let got, pub;
  try {
    [got, pub] = await Promise.all([api("api/preshow/run", { method: "POST" }), api("api/public").catch(() => null)]);
  } catch (e) {
    if (run !== preshow.run) return;
    preshowShow({ step: "", foot: [psClose(), button("Try again", openPreshow, "primary")],
      body: [Object.assign(document.createElement("p"), { className: "hint warn", textContent: `The check couldn't run: ${e.message}` })] });
    return;
  }
  if (run !== preshow.run) return;
  const health = healthLines(await checkShowHealth(got.shows || []));
  if (run !== preshow.run) return;
  const groups = [...got.groups];
  groups.splice(groups.findIndex((g) => g.key === "sound"), 0, { key: "shows", title: "Shows that could play tonight", items: health });
  Object.assign(preshow, { groups, look: got.look.map((id) => app.lights[id]).filter(Boolean), seen: [],
    pub, timing: [] });
  const n = preshow.look.length, timing = !!(pub?.on && pub?.listen);
  preshow.steps = ["Checking", ...(n ? ["Looking"] : []), ...(timing ? ["Timing"] : []), "Results"];
  const next = n ? button(`Next: look at your lights →`, () => preshowLook(0, run), "primary")
    : timing ? button("Next: timing with your phone →", () => preshowTiming(run), "primary")
      : button("Finish", () => preshowFinish(run), "primary");
  const note = Object.assign(document.createElement("p"), { className: "hint",
    textContent: n ? `Next, ${n === 1 ? "your light blinks" : `each of your ${n} lights blinks in turn`} for you to say whether you see it. That stops anything playing.`
      : "There are no lights to look at." });
  preshowShow({ step: psStep("Checking", "checked"), body: [preshowList(preshow.groups), note], foot: [psClose(), next] });
}

async function preshowLook(i, run) {
  if (run !== preshow.run) return;
  preshowLetGo();
  if (i >= preshow.look.length) { preshowTiming(run); return; }
  const d = preshow.look[i], still = isHa(d);
  const answer = (a) => { preshow.seen[i] = { name: d.name, answer: a }; };
  const step = psStep("Looking", `light ${i + 1} of ${preshow.look.length}`);
  const ask = () => {
    const q = Object.assign(document.createElement("p"), { className: "ps-question",
      textContent: still ? `Is ${d.name} lit white?` : `Is ${d.name} blinking white?` });
    const hint = Object.assign(document.createElement("p"), { className: "hint",
      textContent: still ? "A Home Assistant light holds still white rather than blinking." : "The whole light goes white, then off, about once a second." });
    const answers = document.createElement("div");
    answers.className = "ps-answers";
    answers.append(button("Yes", () => { answer("yes"); preshowLook(i + 1, run); }, "primary"),
      button("No", () => { answer("no"); wrong(); }), button("Skip", () => { answer("skip"); preshowLook(i + 1, run); }, "ghost"));
    preshowShow({ step, body: [q, hint, answers], foot: [psClose()] });
    answers.querySelector(".primary").focus();
    preshow.asking = d;
  };
  const wrong = () => {
    preshow.asking = null; // Check segments may be running on it now
    const q = Object.assign(document.createElement("p"), { className: "ps-question", textContent: `${d.name} isn't right` });
    const tips = Object.assign(document.createElement("p"), { className: "hint",
      textContent: "Not lit at all? Check it's plugged in and switched on. Only part of it lit, or the wrong part? "
        + "Press Check segments: a white bar goes from its first bulb to its last, so you can see where it stops." });
    const acts = document.createElement("div");
    acts.className = "ps-answers";
    acts.append(button("Check segments", () => checkSegments(d)), button("Blink it again", () => { delete preshow.seen[i]; patternLight(d, "blink"); ask(); }, "ghost"),
      button(i + 1 < preshow.look.length ? "Next light →" : preshow.steps.includes("Timing") ? "Next: timing →" : "See the results →",
        () => preshowLook(i + 1, run), "primary"));
    preshowShow({ step, body: [q, tips, acts], foot: [psClose()] });
  };
  preshow.lit = d;
  await patternLight(d, "blink");
  if (run === preshow.run) ask();
  // A test lasts a minute at most, so it blinks again while the question is still up.
  const again = setInterval(() => {
    if (run !== preshow.run || preshow.lit !== d || !$("preshow-dialog").open) { clearInterval(again); return; }
    if (preshow.asking === d) patternLight(d, "blink");
  }, 55000);
}

// Timing with a phone: every light flashes once a second while phones listening on the visitors' page
// beep (timingtest.py). Each answer moves every phone's music a step, until the beep lands on the flash.
async function preshowTiming(run) {
  if (run !== preshow.run) return;
  preshowLetGo();
  if (!preshow.steps.includes("Timing")) { preshowFinish(run); return; }
  const step = psStep("Timing", "timing with your phone");
  const pub = preshow.pub;
  let offset = pub.listen_offset || 0, startedAt = 0;
  const done = (line) => {
    preshow.timing = [line];
    if (startedAt) api("api/preshow/timing", { method: "POST", json: { stop: true } }).catch(() => {});
    preshow.timingOn = false;
    preshowFinish(run);
  };
  const p = (text, className = "") => Object.assign(document.createElement("p"), { className, textContent: text });
  const start = async () => {
    try {
      await api("api/preshow/timing", { method: "POST" });
      startedAt = Date.now();
      preshow.timingOn = true;
      return true;
    } catch (e) {
      status(`Couldn't start the timing test: ${e.message}`, true);
      return false;
    }
  };
  const save = async (v) => {
    try {
      const view = await api("api/public", { method: "PUT", json: { listen_offset: v } });
      offset = view.listen_offset;
      if (publicView) publicView.listen_offset = offset;
      drawPublicListen(view);
    } catch (e) { status(`Couldn't change the phones' timing: ${e.message}`, true); }
  };
  const asking = (note = "") => {
    if (run !== preshow.run) return;
    const answers = document.createElement("div");
    answers.className = "ps-answers";
    const heard = (which) => async () => {
      await save(nextOffset(offset, which));
      // It runs for half a minute: start it again when it's nearly over, so there's more to listen to.
      if (Date.now() - startedAt > 22000) await start();
      asking(`${which === "beep" ? "Phones now play a little later." : "Phones now play a little earlier."} Listen to a few more, then answer again.`);
    };
    answers.append(
      button("Yes, in time", () => done({ level: "ok", text: "Your phone's beeps landed with the lights' flashes.", ...(offset ? { fix: timingText(offset) } : {}) }), "primary"),
      button("Beep comes first", heard("beep")), button("Flash comes first", heard("flash")),
      button("Play it again", async () => { if (await start()) asking(); }, "ghost"),
      button("Can't hear it", () => done({ level: "warn", text: "The timing wasn't checked: your phone didn't play the beeps.",
        fix: "Check Listen is on and your phone's sound is up, then run the check again." }), "ghost"));
    preshowShow({ step, foot: [psClose()], body: [p("Does the beep land with the flash?", "ps-question"),
      p(note || "Press Listen on your phone now if you haven't. Your lights flash white once a second and your phone beeps, for half a minute.", "hint"),
      p(timingText(offset), "hint"), answers] });
    answers.querySelector(".primary").focus();
  };
  const go = button("Start the timing test", async () => { if (await start()) asking(); }, "primary");
  const link = visitorLink(pub, location.hostname);
  preshowShow({ step, foot: [psClose(), button("Skip this step", () => done({ level: "info", text: "The timing with phones wasn't checked." }), "ghost"), go],
    body: [p("Last, check phones listening keep time with your lights. Stand where you can see them."),
      p(`1. On your phone, open the visitors' page${link ? ` (${link})` : ""}.`),
      p("2. Press Start the timing test: your lights flash white once a second, for half a minute."),
      p("3. On your phone, press Listen. It shows once the test is playing, and your phone beeps."),
      p("4. Say whether the beep lands on the flash. Each answer moves every phone's music a little, until it does. "
        + "Starting the test stops anything playing.", "hint")] });
}

async function preshowFinish(run) {
  if (run !== preshow.run) return;
  preshowLetGo();
  const groups = finalGroups(preshow.groups, preshow.seen.filter(Boolean), preshow.timing);
  const sum = tally(groups);
  const head = Object.assign(document.createElement("p"), { className: `ps-headline ps-${sum.level}`, textContent: headline(sum) });
  preshowShow({ step: psStep("Results"), body: [head, preshowList(groups)],
    foot: [button("Run again", openPreshow, "ghost"), button("Done", () => $("preshow-dialog").close(), "primary")] });
  try {
    await api("api/preshow/last", { method: "PUT", json: sum });
    loadPreshowLast();
  } catch { /* the result is still on screen */ }
}

function renderDevices() {
  renderLab();
  renderGroups();
  renderLightRoles();
  const rows = $("device-rows");
  rows.replaceChildren();
  if (!app.deviceList.length) {
    rows.innerHTML = `<tr><td colspan="7" class="hint">No lights yet. Press <b>+ Add a light</b> to add one, or
      <button class="ghost small" data-demo>Try the demo</button> to see it working with lights on a sample house.</td></tr>`;
    rows.querySelector("[data-demo]").addEventListener("click", tryDemo);
  }
  renderDemo();
  for (const d of app.deviceList) {
    d.brightness ??= 100; // saved before per-light brightness existed
    const tr = document.createElement("tr");
    tr.className = "device-line";
    tr.title = `Edit ${d.name}`;
    const cell = (...kids) => { const td = document.createElement("td"); td.append(...kids); tr.append(td); return td; };
    cell(orderControls(d));
    const nameCell = cell(Object.assign(document.createElement("b"), { textContent: d.name }));
    const inSeasons = seasonNames(d, app.seasons);
    if (inSeasons) {
      nameCell.append(Object.assign(document.createElement("span"), { className: `season-tag${isAway(d) ? " away" : ""}`,
        textContent: isAway(d) ? `${inSeasons} · packed away` : inSeasons }));
    }
    cell(Object.assign(document.createElement("span"), { className: d.ip || isHa(d) ? "" : "hint",
      textContent: isHa(d) ? (d.entity || "Not picked yet") : d.ip || "Planned" }));
    const model = document.createElement("span");
    if (isWled(d)) model.append((d.first || 1) > 1 ? `WLED · from LED ${d.first}` : "WLED");
    else if (d.kind === "twinkly") model.append("Twinkly");
    else if (isHa(d)) model.append(d.protocol === "ha_switch" ? "HA switch" : "HA light");
    else if (d.kind === "ddp") model.append("DDP");
    else if (d.kind === "e131") model.append("E1.31");
    else model.append(d.sku || "–", modelBadge(d.sku));
    const clash = ["ddp", "e131", "wled"].includes(d.kind) && overlapping(app.deviceList, d);
    if (clash) model.append(Object.assign(document.createElement("div"), { className: "hint warn", textContent: `Shares LEDs with ${clash.name}` }));
    cell(model);
    const preview = cell(segmentPreview(d));
    preview.className = "device-preview";
    const test = button("Test", async () => {
      if (await testLight(d)) status(`Testing ${d.name} for 20 seconds`);
    }, "ghost");
    test.disabled = !linked(d);
    if (!linked(d)) test.title = plannedTip(d);
    const edit = button("Edit", () => openLightEditor(d), "ghost device-edit");
    cell(test, " ", edit).className = "device-actions";
    tr.addEventListener("click", (e) => {
      if (!e.target.closest("button, input, select, .order")) openLightEditor(d);
    });
    rows.append(tr);
    dropTarget(tr, d);
  }
  if ($("light-dialog").open) renderLightEditor();
  renderSeasons();
}

// A thin bar of the light's segments, each part in its colour, plus a short summary under it.
function segmentPreview(d) {
  const box = document.createElement("span");
  box.className = "seg-preview";
  const map = document.createElement("span");
  map.className = "parts-map mini";
  const parts = d.parts || [];
  const colourOf = (k) => `rgb(${partRgb(k).join()})`;
  // Long lights are drawn in at most 120 cells, so the bar stays readable.
  const n = Math.max(1, d.segments || 1), cells = Math.min(n, 120);
  for (let c = 0; c < cells; c++) {
    const s = Math.floor((c + 0.5) * n / cells) + 1;
    const span = document.createElement("span");
    const k = partAt(d, s - 1);
    span.style.background = k >= 0 ? colourOf(k) : parts.length ? "" : "var(--accent)";
    map.append(span);
  }
  const what = countText(d);
  const text = Object.assign(document.createElement("span"), { className: "hint",
    textContent: parts.length ? `${what} · ${parts.length} part${parts.length === 1 ? "" : "s"}` : what });
  box.title = parts.length ? parts.map((p) => `${p.name}: ${isRectPart(p) ? rectText(p) : `${p.from}–${p.to}`}`).join("\n") : "";
  box.append(map, text);
  return box;
}

// A WLED light or pixel controller laid out as a grid: its size, and how its wiring runs from the
// first LED. Changing the size changes its LED count.
const MATRIX_KINDS = ["wled", "ddp", "e131"];
const MATRIX_STARTS = ["top left", "top right", "bottom left", "bottom right"];

function matrixControls(d) {
  const box = document.createElement("div");
  box.className = "matrix-fields";
  const on = Object.assign(document.createElement("input"), { type: "checkbox", checked: !!gridOf(d) });
  const onLabel = Object.assign(document.createElement("label"), { className: "row" });
  onLabel.append(on, " Laid out as a grid");
  box.append(onLabel);
  const resize = (w, h) => {
    d.segments = w * h;
    d.bulbs = d.segments;
  };
  on.addEventListener("change", async () => {
    if (!on.checked) {
      // Its rectangle parts go too (saveDevices), so check first.
      if (d.parts?.length && !(await askYes(`Turn off ${d.name}'s grid? Its ${d.parts.length === 1 ? "part goes" : `${d.parts.length} parts go`} too, `
        + "though their clips stay in your shows.", { yes: "Turn off" }))) { on.checked = true; return; }
      delete d.matrix;
      if (SHAPE_POINTS[house.styles[d.id]?.style]) house.setStyle(d.id, null); // back to a line through its points
      saveDevices();
      return;
    }
    if (d.parts?.length) {
      status(`Remove ${d.name}'s parts first: a matrix's parts are rectangles of its grid, made once it's a matrix`, "hint");
      on.checked = false;
      return;
    }
    // The nearest to square that keeps its LEDs, so a 256-LED panel starts as 16 × 16.
    let h = Math.floor(Math.sqrt(d.segments));
    while (d.segments % h) h--;
    d.matrix = plainMatrix({ w: d.segments / h, h });
    d.reverse = false;
    resize(d.matrix.w, d.matrix.h);
    saveDevices();
  });
  const m = gridOf(d) && d.matrix;
  if (!m) return box;
  const size = (key) => {
    const el = Object.assign(document.createElement("input"), { type: "number", min: 1, max: MAX_MATRIX, value: m[key],
      className: "seg-num", title: key === "w" ? "LEDs across" : "LEDs down" });
    el.addEventListener("change", () => {
      const v = Math.round(Number(el.value)), next = { ...m, [key]: v };
      if (!(v >= 1) || next.w * next.h > MAX_MATRIX) {
        status(`A matrix has up to ${MAX_MATRIX} LEDs, width times height`, "hint");
        el.value = m[key];
        return;
      }
      d.matrix = next;
      resize(next.w, next.h);
      saveDevices();
    });
    return el;
  };
  const pick = (key, options, labels, title) => {
    const el = document.createElement("select");
    options.forEach((o, k) => el.add(new Option(labels[k], o, false, o === m[key])));
    el.title = title;
    el.addEventListener("change", () => { d.matrix = { ...m, [key]: el.value }; saveDevices(); });
    return el;
  };
  const row = (...kids) => { const r = document.createElement("div"); r.className = "row"; r.append(...kids); return r; };
  const zig = Object.assign(document.createElement("input"), { type: "checkbox", checked: m.zigzag,
    title: "Each row (or column) runs back the other way, as most panels are wired" });
  zig.addEventListener("change", () => { d.matrix = { ...m, zigzag: zig.checked }; saveDevices(); });
  const zigLabel = Object.assign(document.createElement("label"), { className: "row" });
  zigLabel.append(zig, " Zig-zag");
  box.append(row(size("w"), " across × ", size("h"), " down"),
    row("Starts at ", pick("start", MATRIX_STARTS, ["Top left", "Top right", "Bottom left", "Bottom right"],
      "Which corner the first LED is in")),
    row("Wired in ", pick("order", ["rows", "columns"], ["Rows", "Columns"], "Whether the wiring runs across or up and down"), " ", zigLabel));
  const buttons = row();
  if (isWled(d) && d.ip) {
    const read = button("Read from WLED", () => readWledMatrix(d), "ghost small");
    read.title = "Use the size set up in WLED's 2D Configuration";
    buttons.append(read);
  }
  const test = button("Test wiring", async () => {
    if (await testLight(d, "matrix")) status(`${d.name}: the top left should be white, the top row red and the left column green`);
  }, "ghost small");
  test.title = linked(d) ? "Light the top row and left column, to check the wiring settings" : plannedTip(d);
  test.disabled = !linked(d);
  buttons.append(test);
  box.append(buttons);
  return box;
}

// Asks for a file and hands it to `then` (nothing if none was picked).
function pickFile(accept, then) {
  const el = Object.assign(document.createElement("input"), { type: "file", accept, hidden: true });
  el.addEventListener("change", () => { const f = el.files?.[0]; el.remove(); if (f) then(f); });
  document.body.append(el);
  el.click();
}

// A WLED light or pixel controller made into a shaped prop (shapes.js): a built-in shape from a few
// numbers, or an xLights model's pixel map. Its LED count follows the shape.
function shapeControls(d) {
  const box = document.createElement("div");
  box.className = "matrix-fields shape-fields";
  const shape = shapeOf(d);
  const sel = document.createElement("select");
  sel.title = "The shape its LEDs sit in";
  sel.add(new Option("None: a line of lights", ""));
  for (const [k, def] of Object.entries(BUILT_IN_SHAPES)) sel.add(new Option(def.label, k));
  sel.add(new Option("xLights model (.xmodel)…", "xmodel"));
  sel.value = shape?.source || "";
  const row = (...kids) => { const r = document.createElement("div"); r.className = "row"; r.append(...kids); return r; };
  // An import brings its own bits and face; a change of numbers keeps the bits' LEDs that still fit.
  const apply = (next, bits = null, face = null) => {
    if (bits === null) {
      const n = shapeLeds(next);
      bits = (d.bits || []).map((b) => ({ ...b, leds: b.leds.filter((i) => i < n) })).filter((b) => b.leds.length);
      face = d.face || null;
    }
    const n = shapeLeds(next);
    if (!(n >= 1) || n > MAX_SHAPE_LEDS) { status(`A shaped prop has up to ${MAX_SHAPE_LEDS} LEDs`, "hint"); return; }
    d.shape = next;
    d.segments = d.bulbs = n;
    d.reverse = false;
    if (bits.length) d.bits = bits; else delete d.bits;
    if (face) {
      const ids = new Set((d.bits || []).map((b) => b.id));
      face = { mouth: Object.fromEntries(Object.entries(face.mouth || {}).filter(([, id]) => ids.has(id))), eyes: (face.eyes || []).filter((id) => ids.has(id)) };
    }
    if (face && (Object.keys(face.mouth).length || face.eyes.length)) d.face = face; else delete d.face;
    saveDevices();
  };
  const importModel = () => pickFile(".xmodel,.xml", async (file) => {
    try {
      const m = parseXmodel(await file.text());
      apply(m.shape, m.bits, m.face);
      status(`${d.name} is now ${m.name ? `“${m.name}”` : "the imported model"}: ${m.leds} LEDs${m.bits.length ? `, ${m.bits.length} bits` : ""}. Press Test wiring to check it.`);
    } catch (e) { status(e.message, "hint"); sel.value = shapeOf(d)?.source || ""; }
  });
  sel.addEventListener("change", async () => {
    if (!sel.value) {
      delete d.shape; delete d.bits; delete d.face;
      if (house.styles[d.id]?.style === "shape") house.setStyle(d.id, null);
      saveDevices();
      return;
    }
    if (d.parts?.length) {
      status(`Remove ${d.name}'s parts first: a shaped prop's bits come from its shape`, "hint");
      sel.value = shapeOf(d)?.source || "";
      return;
    }
    if (sel.value === "xmodel") { importModel(); return; }
    apply(builtInShape(sel.value, shape?.source === sel.value ? shape.params : {}));
  });
  box.append(row(sel));
  if (!shape) return box;
  const def = BUILT_IN_SHAPES[shape.source];
  if (def) {
    const nums = row();
    for (const q of def.params) {
      const el = Object.assign(document.createElement("input"), { type: "number", min: q.min, max: q.max,
        value: shape.params?.[q.key] ?? q.default, className: "seg-num", title: q.label });
      el.addEventListener("change", () => apply(builtInShape(shape.source, { ...shape.params, [q.key]: el.value })));
      nums.append(q.label, " ", el, " ");
    }
    box.append(nums);
  } else {
    box.append(row(`${d.segments} LEDs from an xLights model `, button("Import another…", importModel, "ghost small")));
  }
  // The shape itself, LED 1 white and the rest through the rainbow in wiring order (as Test wiring).
  // While a bit is being picked, its LEDs are white and the rest dim: press an LED to add or take it out.
  const pic = document.createElement("canvas");
  pic.className = "shape-pic";
  const picking = bitPick.light === d.id ? bitPick.bit : null;
  pic.title = picking ? `Press LEDs to add them to ${picking.name} or take them out` : "LED 1 is white; the colours follow the wire from there";
  if (picking) pic.classList.add("picking");
  const paint = () => {
    if (!picking) { drawShape(pic, shapeTestFrame(d.segments), shape); return; }
    const frame = new Uint8Array(d.segments * 3).fill(60), on = new Set(picking.leds);
    for (const i of on) frame.set([255, 255, 255], i * 3);
    drawShape(pic, frame, shape);
  };
  requestAnimationFrame(paint);
  pic.addEventListener("click", (e) => {
    if (!picking) return;
    const r = pic.getBoundingClientRect(), cell = Math.min(r.width / shape.w, r.height / shape.h);
    const u = (e.clientX - r.left - (r.width - cell * shape.w) / 2) / (cell * shape.w);
    const v = (e.clientY - r.top - (r.height - cell * shape.h) / 2) / (cell * shape.h);
    const led = ledAt(shape, u, v);
    if (led < 0) return;
    const leds = new Set(picking.leds);
    if (leds.has(led)) leds.delete(led); else leds.add(led);
    picking.leds = [...leds].sort((a, b) => a - b);
    // A bit with no LEDs isn't kept; a new one is added to the light with its first LED.
    const bits = d.bits || [], had = bits.some((b) => b.id === picking.id);
    d.bits = !picking.leds.length ? bits.filter((b) => b.id !== picking.id)
      : had ? bits.map((b) => (b.id === picking.id ? picking : b)) : [...bits, picking];
    if (!d.bits.length) delete d.bits;
    paint();
    saveDevices();
  });
  box.append(pic);
  box.append(bitsEditor(d));
  const test = button("Test wiring", async () => {
    if (await testLight(d, "shape")) status(`${d.name}: LED 1 should be white, then the colours run red, yellow, green, blue as in the picture`);
  }, "ghost small");
  test.title = linked(d) ? "Light it as in the picture, to check where the wire starts and which way it runs" : plannedTip(d);
  test.disabled = !linked(d);
  box.append(row(test));
  return box;
}

// The bit being picked on a shaped prop's picture: {light, bit}, kept while the window is redrawn.
const bitPick = { light: null, bit: null };

// A shaped prop's bits: each gets a lane under the prop in shows. Imported with its xLights model, or
// made here by pressing LEDs on the picture.
function bitsEditor(d) {
  const box = document.createElement("div");
  box.className = "bits-list";
  box.append(Object.assign(document.createElement("div"), { className: "hint",
    textContent: "Bits get a lane of their own in shows, such as a star's points or a spinner's arms. They can share LEDs." }));
  const pickOff = () => { bitPick.light = bitPick.bit = null; };
  for (const b of d.bits || []) {
    const row = document.createElement("div");
    row.className = "row";
    const name = Object.assign(document.createElement("input"), { value: b.name, size: 14, title: "The bit's name, shown on its lane" });
    name.addEventListener("change", () => { b.name = name.value.trim().slice(0, 64) || b.name; saveDevices(); });
    const picking = bitPick.light === d.id && bitPick.bit?.id === b.id;
    const pick = button(picking ? "Done picking" : "Pick LEDs", () => {
      if (picking) pickOff(); else Object.assign(bitPick, { light: d.id, bit: { ...b, leds: [...b.leds] } });
      renderLightEditor();
    }, picking ? "small" : "ghost small");
    const remove = button("✕", () => {
      if (bitPick.bit?.id === b.id) pickOff();
      d.bits = d.bits.filter((x) => x !== b);
      if (!d.bits.length) delete d.bits;
      if (d.face) {
        d.face = { mouth: Object.fromEntries(Object.entries(d.face.mouth || {}).filter(([, id]) => id !== b.id)), eyes: (d.face.eyes || []).filter((id) => id !== b.id) };
        if (!Object.keys(d.face.mouth).length && !d.face.eyes.length) delete d.face;
      }
      saveDevices();
    }, "ghost small");
    remove.title = "Remove this bit (its clips stay in your shows)";
    row.append(name, Object.assign(document.createElement("span"), { className: "hint", textContent: `${b.leds.length} LED${b.leds.length === 1 ? "" : "s"}` }), pick, remove);
    box.append(row);
  }
  if (d.bits?.length) box.append(faceEditor(d));
  const unsaved = bitPick.light === d.id && bitPick.bit && !(d.bits || []).some((b) => b.id === bitPick.bit.id);
  if (unsaved) box.append(Object.assign(document.createElement("div"), { className: "hint",
    textContent: `${bitPick.bit.name}: press LEDs on the picture to add them.` }));
  if ((d.bits || []).length < 64) {
    box.append(button("+ New bit", () => {
      Object.assign(bitPick, { light: d.id, bit: newBit(d.bits || []) });
      renderLightEditor();
    }, "ghost small"));
  }
  return box;
}

// A shaped prop's singing face: which bit is each mouth shape, and which are its eyes. The rest of its
// LEDs are its outline. Played by the Prop's singing face effect.
function faceEditor(d) {
  const box = document.createElement("details");
  box.className = "face-map";
  box.open = !!d.face;
  box.append(Object.assign(document.createElement("summary"), { textContent: "Singing face" }));
  box.append(Object.assign(document.createElement("div"), { className: "hint",
    textContent: "For a face prop: pick the bit for each mouth shape it has, and its eyes. Then use Prop's singing face on its lane." }));
  const face = { mouth: { ...(d.face?.mouth || {}) }, eyes: [...(d.face?.eyes || [])] };
  const save = () => {
    const any = Object.keys(face.mouth).length || face.eyes.length;
    if (any) d.face = face; else delete d.face;
    saveDevices();
  };
  const grid = document.createElement("div");
  grid.className = "face-rows";
  for (const k of MOUTHS) {
    const sel = document.createElement("select");
    sel.add(new Option("None", ""));
    for (const b of d.bits) sel.add(new Option(b.name, b.id, false, face.mouth[k] === b.id));
    sel.addEventListener("change", () => { if (sel.value) face.mouth[k] = sel.value; else delete face.mouth[k]; save(); });
    const l = Object.assign(document.createElement("label"), { className: "row" });
    l.append(`Mouth ${MOUTH_LABELS[k]} `, sel);
    grid.append(l);
  }
  const eyes = document.createElement("div");
  eyes.className = "row";
  eyes.append("Eyes: ");
  for (const b of d.bits) {
    const tick = Object.assign(document.createElement("input"), { type: "checkbox", checked: face.eyes.includes(b.id) });
    tick.addEventListener("change", () => { face.eyes = d.bits.map((x) => x.id).filter((id) => (id === b.id ? tick.checked : face.eyes.includes(id))); save(); });
    const l = Object.assign(document.createElement("label"), { className: "row" });
    l.append(tick, ` ${b.name}`);
    eyes.append(l);
  }
  grid.append(eyes);
  box.append(grid);
  return box;
}

async function readWledMatrix(d) {
  try {
    const w = await wledInfo(d.ip);
    if (!w.matrix) {
      status(`${d.name} isn't set up as 2D in WLED. Set it up under Config → 2D Configuration in WLED, or type its size here.`, "hint");
      return;
    }
    d.matrix = plainMatrix(w.matrix);
    d.segments = d.bulbs = w.matrix.w * w.matrix.h;
    saveDevices();
    status(`${d.name} is a ${w.matrix.w} × ${w.matrix.h} matrix. WLED sorts out its wiring, so it's plain rows from the top left here.`);
  } catch (e) { status(`Couldn't read ${d.name} from WLED: ${e.message}`, true); }
}

// The settings and parts for one light, built fresh each time the list changes.
function lightFields(d) {
    const input = (type, key, attrs = {}) => {
      const el = document.createElement("input");
      el.type = type;
      Object.assign(el, attrs);
      if (type === "checkbox") el.checked = d[key]; else el.value = d[key];
      el.addEventListener("change", () => {
        d[key] = type === "checkbox" ? el.checked : type === "number" ? Number(el.value) : el.value;
        saveDevices();
      });
      return el;
    };
    const out = [];
    const cell = (child, label, hint) => out.push({ child, label, hint });
    cell(input("text", "name", { size: 20 }), "Name");
    const ip = document.createElement("input");
    Object.assign(ip, { value: d.ip, placeholder: "Not linked yet", size: 13,
      title: d.kind === "ddp" ? "The controller's IP address, with its DDP port after a colon if that isn't 4048, like 192.168.1.50:4049. Leave blank for a planned light."
                              : "The light's IP address. Leave blank for a planned light." });
    ip.addEventListener("change", () => {
      const v = ip.value.trim();
      if (v && !ipOk(v, d.kind)) { status("That isn't an IP address", "hint"); ip.value = d.ip; return; }
      // A WLED light may be one segment of a WLED driving several strings: ask which.
      if (isWled(d) && v && v !== d.ip) { linkWled(d, v).then((ok) => { if (!ok) ip.value = d.ip; }); return; }
      d.ip = v;
      saveDevices();
    });
    if (isHa(d)) {
      const pick = document.createElement("select");
      pick.title = "The Home Assistant light or switch this is";
      fillHaPicker(pick, d.entity);
      pick.addEventListener("change", () => {
        d.entity = pick.value;
        d.protocol = pick.value.startsWith("switch.") ? "ha_switch" : "ha_light";
        saveDevices();
      });
      cell(pick, "Light or switch");
    } else cell(ip, "IP address", "Leave blank for a planned light.");
    const wled = isPixels(d) || isHa(d);
    const model = document.createElement("span");
    if (isWled(d) && (isSegmentLight(d) || (d.first || 1) > 1)) {
      const first = input("number", "first", { min: 1, max: 100000, className: "seg-num",
        title: "The LED on the WLED where this light starts. Lights sharing a WLED each start at their own LED." });
      first.value = d.first || 1;
      model.append(isSegmentLight(d) ? "WLED segment · first LED " : "WLED · first LED ", first);
    } else if (isWled(d)) model.append("WLED");
    else if (d.kind === "twinkly") model.append("Twinkly (experimental)");
    else if (isHa(d)) model.append(d.protocol === "ha_switch" ? "Home Assistant switch" : "Home Assistant light");
    else if (d.kind === "ddp") {
      const first = input("number", "first", { min: 1, max: 100000, className: "seg-num",
        title: "The LED on the controller where this light starts. Lights sharing a controller each start at their own LED." });
      first.value = d.first || 1;
      model.append("Pixel controller · first LED ", first);
    } else if (d.kind === "e131") {
      const universe = input("number", "universe", { min: 1, max: 63999, className: "seg-num",
        title: "The universe this light starts in, as set on the controller" });
      universe.value = d.universe || 1;
      const channel = input("number", "channel", { min: 1, max: 510, className: "seg-num",
        title: "The channel in that universe where this light starts. Each LED takes 3 channels; universes hold 510." });
      channel.value = d.channel || 1;
      model.append("E1.31 · universe ", universe, " channel ", channel);
    } else model.append(d.sku || "–", modelBadge(d.sku));
    if (["ddp", "e131", "wled"].includes(d.kind)) {
      const clash = overlapping(app.deviceList, d);
      if (clash) {
        const warn = document.createElement("div");
        warn.className = "hint warn";
        warn.textContent = `Shares LEDs with ${clash.name}`;
        model.append(warn);
      }
    }
    cell(model, "Model");
    const segs = document.createElement("span");
    const find = button("Find", () => findSegments(d), "ghost");
    find.disabled = !d.ip || LONG_PROTOCOLS.includes(d.protocol);
    find.title = d.ip ? "Work out the segment count with a few yes or no questions" : "Link this light first";
    const count = input("number", "segments", { min: 1, max: LONG_PROTOCOLS.includes(d.protocol) ? 1000 : 255 });
    if (isPixels(d)) {
      count.title = "How many LEDs the light has";
      // Bulbs follows the LEDs, unless it was set to something else.
      const was = d.segments;
      count.addEventListener("change", () => { if (d.bulbs == null || d.bulbs === was) { d.bulbs = d.segments; saveDevices(); } });
    }
    segs.append(count);
    if (!wled) segs.append(" ", find);
    const grid = gridOf(d), shaped = !!shapeOf(d);
    if (grid) Object.assign(count, { disabled: true, title: "Width times height, set under Matrix" });
    if (shaped) Object.assign(count, { disabled: true, title: "Set by its shape" });
    if (!isHa(d)) cell(segs, countLabel(d), grid ? "Width times height." : shaped ? "Set by its shape." : isPixels(d) ? "How many LEDs it has." : "Press <b>Find</b> to work it out with a few yes or no questions, or use <b>Test</b>.");
    if (MATRIX_KINDS.includes(d.kind) && !isSegmentLight(d) && !grid) cell(shapeControls(d), "Shape", !shaped
      ? "For a star, wreath, spinner or other prop whose LEDs sit in a shape. Pick a shape, or import its xLights model."
      : "Press <b>Test wiring</b>: LED 1 lights white and the colours follow the wire, as in the picture.");
    if (MATRIX_KINDS.includes(d.kind) && !isSegmentLight(d) && !shaped) cell(matrixControls(d), "Matrix", !grid
      ? "Turn on for a panel or a mega-tree laid out as a grid."
      : isWled(d) ? "Leave it as plain rows from the top left if WLED is set up as 2D: WLED sorts out the wiring. Press <b>Test wiring</b> to check."
      : "Which corner the first LED is in, and which way the wiring runs. Press <b>Test wiring</b> to check.");
    const bulbs = document.createElement("input");
    Object.assign(bulbs, { type: "number", min: 1, max: 2000, value: d.bulbs ?? "", placeholder: `${d.segments * 4}?`,
      title: "How many bulbs the light has, so the House view draws each one. Blank guesses 4 per segment." });
    bulbs.addEventListener("change", () => {
      const v = Math.round(Number(bulbs.value));
      d.bulbs = v >= 1 ? Math.min(v, 2000) : null;
      saveDevices();
    });
    if (showBulbs(d)) cell(bulbs, "Bulbs", isPixels(d) || isHa(d) ? "So the House view draws each one." : "So the House view draws each one. Blank guesses 4 per segment.");
    cell(input("number", "brightness", { min: 1, max: 100, title: "Caps this light in every show. 100 is full brightness." }),
      "Brightness %", "Caps this light in every show.");
    cell(seasonControls(d), "Seasons", isAway(d) ? "Packed away just now: nothing is sent to it. Switch its season to <b>Out</b> under <b>Seasons</b> below the list."
      : "Tick the seasons it's put up for. None ticked: all year.");
    if (!isHa(d) && !grid && !shaped) cell(input("checkbox", "reverse"), "Reverse", "Turn on if Test's white dot runs the wrong way.");
    if (d.kind === "twinkly") cell(input("checkbox", "flip_second"), "Second string reversed",
      "For a set of two strings: turn on if <b>Test</b>'s white dot runs the right way along one string but backwards along the other.");
    if (d.kind === "twinkly") cell(input("checkbox", "swap_strings"), "Strings swapped",
      "For a set of two strings: turn on if <b>Test</b>'s white dot starts on the string you want it to finish on.");
    if (!wled) cell(input("checkbox", "gradient"), "Blend", "Ask the light to blend between segments.");
    if (wled) {
      const how = document.createElement("span");
      how.className = "hint";
      how.textContent = isHa(d) ? "Home Assistant" : d.kind === "e131" ? "E1.31" : d.kind === "twinkly" ? "Twinkly" : "DDP";
      how.title = d.kind === "twinkly" ? "Twinkly's own realtime mode. It isn't official, so this is experimental."
        : isHa(d) ? "Changes go through Home Assistant, so they're slow: a few a second for a light, one a second for a switch"
        : isWled(d) ? "Colours go to the strip over DDP, which WLED listens for with no setup"
        : d.kind === "e131" ? "Colours go straight to the controller's IP over E1.31 (sACN)"
        : "Colours go to the controller over DDP. Turn DDP on in the controller's settings if it has a switch for it.";
      cell(how, "Sent by");
    } else {
      const proto = document.createElement("select");
      for (const [v, label] of Object.entries(PROTOCOLS)) proto.add(new Option(label, v, false, v === (d.protocol || "standard")));
      proto.title = "How colours are sent. If Test only turns the light on, try Whole light (one colour).";
      proto.addEventListener("change", () => { d.protocol = proto.value; saveDevices(); });
      cell(proto, "Protocol", "How colours are sent. If <b>Test</b> only turns the light on, try <b>Whole light (one colour)</b>.");
    }
    return out;
}

// The Edit light window. Saving swaps in fresh light objects, so it follows the light by id.
const lightEdit = { id: null };

function openLightEditor(d) {
  bitPick.light = bitPick.bit = null;
  lightEdit.id = d.id;
  renderLightEditor();
  $("light-dialog").showModal();
}

function renderLightEditor() {
  const d = app.lights[lightEdit.id];
  const dlg = $("light-dialog");
  if (!d) { dlg.close(); return; }
  $("light-title").textContent = d.name;
  const body = $("light-body"), scroll = body.scrollTop;
  const grid = document.createElement("div");
  grid.className = "light-fields";
  for (const f of lightFields(d)) {
    const row = document.createElement("div");
    row.className = "light-field";
    const label = Object.assign(document.createElement("span"), { className: "light-label", textContent: f.label });
    const val = document.createElement("div");
    val.className = "light-value";
    val.append(f.child);
    if (f.hint) val.append(Object.assign(document.createElement("span"), { className: "hint", innerHTML: f.hint }));
    row.append(label, val);
    grid.append(row);
  }
  body.replaceChildren(grid);
  if (!isHa(d) && !shapeOf(d)) {
    const parts = partsPanel(d);
    parts.classList.add("light-parts");
    body.append(parts);
  }
  if ((d.kind || "govee") === "govee") {
    const box = document.createElement("div");
    box.className = "light-convert";
    box.append(Object.assign(document.createElement("p"), { className: "hint",
      textContent: "Running this light from a WLED controller now? Convert it, and it keeps its shows, parts and place on the house photo." }),
    button("Convert to WLED…", () => openConvert(d)));
    body.append(box);
  }
  body.scrollTop = scroll;
  const test = $("light-test");
  test.disabled = !linked(d);
  test.title = linked(d) ? "" : plannedTip(d);
  const chase = $("light-chase");
  chase.disabled = !linked(d);
  chase.hidden = isHa(d); // one colour at a time: no segments to check
}

// Moves light `d` to position `to` in the list. Every show's tracks follow the list's order.
function moveDevice(d, to) {
  const list = app.deviceList.filter((x) => x !== d);
  to = Math.max(0, Math.min(to, list.length));
  list.splice(to, 0, d);
  if (list.every((x, i) => x === app.deviceList[i])) return;
  app.deviceList = list;
  saveDevices();
}

// A drag handle and up and down buttons. Rows take a drop above or below.
const deviceDrag = { from: null };
function orderControls(d) {
  const box = document.createElement("span");
  box.className = "order";
  const grip = document.createElement("span");
  grip.className = "grip";
  grip.textContent = "⠿";
  grip.title = "Drag to reorder";
  grip.draggable = true;
  grip.addEventListener("dragstart", (e) => {
    deviceDrag.from = d;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", d.id);
    e.dataTransfer.setDragImage(grip.closest("tr"), 10, 10);
  });
  grip.addEventListener("dragend", () => { deviceDrag.from = null; dropMarks(); });
  const i = app.deviceList.indexOf(d);
  const up = button("↑", () => moveDevice(d, i - 1), "ghost small");
  const down = button("↓", () => moveDevice(d, i + 1), "ghost small");
  up.title = "Move up"; down.title = "Move down";
  up.disabled = i === 0;
  down.disabled = i === app.deviceList.length - 1;
  const arrows = document.createElement("span");
  arrows.className = "arrows";
  arrows.append(up, down);
  box.append(grip, arrows);
  return box;
}

const dropMarks = (keep) => {
  for (const r of document.querySelectorAll("#device-rows .drop-above, #device-rows .drop-below")) {
    if (r !== keep) r.classList.remove("drop-above", "drop-below");
  }
};

// Drops onto the device row `tr`: above the light if in its top half, else below.
function dropTarget(tr, d) {
  const rowsOf = () => [tr, null];
  const where = (e) => {
    const [top, bottom] = rowsOf();
    const a = top.getBoundingClientRect().top, b = (bottom || top).getBoundingClientRect().bottom;
    return e.clientY < (a + b) / 2 ? "above" : "below";
  };
  for (const el of rowsOf().filter(Boolean)) {
    el.addEventListener("dragover", (e) => {
      if (!deviceDrag.from) return;
      e.preventDefault();
      const above = where(e) === "above";
      dropMarks(tr);
      tr.classList.toggle("drop-above", above);
      tr.classList.toggle("drop-below", !above);
    });
    el.addEventListener("drop", (e) => {
      const from = deviceDrag.from;
      if (!from) return;
      e.preventDefault();
      dropMarks();
      const list = app.deviceList.filter((x) => x !== from);
      moveDevice(from, list.indexOf(d) + (where(e) === "above" ? 0 : 1));
    });
  }
}

// Runs of segments (1-based, inclusive) that no part covers.
function unusedRuns(d) {
  const used = new Uint8Array(d.segments + 2);
  for (const p of d.parts || []) for (let s = p.from; s <= p.to; s++) used[s] = 1;
  const runs = [];
  for (let s = 1; s <= d.segments; s++) {
    if (used[s]) continue;
    const from = s;
    while (s < d.segments && !used[s + 1]) s++;
    runs.push([from, s]);
  }
  return runs;
}

const runText = (runs) => runs.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(", ");

// Parts split a light into pieces that each get their own track, like a roof line that runs
// round a corner. Segments outside every part stay off in shows.
function partsPanel(d) {
  if (gridOf(d)) return matrixPartsPanel(d);
  const tr = document.createElement("section");
  const td = tr;
  const parts = d.parts || [];
  const one = unitWord(d, 1), many = unitWord(d);
  const add = () => {
    // The first gap after the last part, so parts go on round the light in order.
    const runs = unusedRuns(d), end = Math.max(0, ...parts.map((p) => p.to));
    const run = runs.find(([a]) => a > end) || runs[0];
    if (!run) { status(`Every ${one} is already in a part`, "hint"); return; }
    let n = 1;
    while (parts.some((p) => p.id === `p${n}` || p.name === `Part ${n}`)) n++;
    d.parts = [...parts, { id: `p${n}`, name: `Part ${n}`, from: run[0], to: run[1] }].sort((a, b) => a.from - b.from);
    saveDevices();
  };
  const fromWled = isWled(d) && d.ip ? button(isSegmentLight(d) ? "Update from WLED" : "Use WLED segments", () => useWledSegments(d), "ghost small") : null;
  if (fromWled) fromWled.title = isSegmentLight(d) ? "Read this light's WLED segment again, if you've moved or resized it in WLED"
    : "Make a part from each segment you've set up in WLED, with its name and LEDs";
  const oneSeg = isWled(d) && d.ip && !isSegmentLight(d) && !gridOf(d) ? button("Just one segment…", () => linkWled(d, d.ip), "ghost small") : null;
  if (oneSeg) oneSeg.title = "This light is one string on a WLED driving several: pick its segment. Its shows stay with it.";
  if (!parts.length) {
    const b = button("Split into parts…", add, "ghost small");
    b.title = `Give stretches of this light their own tracks, and leave ${many} you can't see off`;
    td.append(b);
    if (fromWled) td.append(" ", fromWled);
    if (oneSeg) td.append(" ", oneSeg);
    return tr;
  }
  // One part per line, with a map of the light's segments: each part in its colour, unused ones grey.
  const panel = document.createElement("div");
  panel.className = "parts-panel";
  const label = document.createElement("div");
  label.className = "section-label";
  label.textContent = "Parts";
  const map = document.createElement("div");
  map.className = "parts-map";
  map.title = `Where each part sits on the light. Grey ${many} are unused and stay off.`;
  const list = document.createElement("div");
  list.className = "parts-list";
  panel.append(label, map, list);
  td.append(panel);
  const colourOf = (k) => `rgb(${partRgb(k).join()})`;
  for (let s = 1; s <= d.segments; s++) {
    const cell = document.createElement("span");
    const k = parts.findIndex((p) => p.from <= s && s <= p.to);
    if (k >= 0) cell.style.background = colourOf(k);
    map.append(cell);
  }
  parts.forEach((p, k) => {
    const chip = document.createElement("div");
    chip.className = "part-chip";
    const swatch = document.createElement("span");
    swatch.className = "part-swatch";
    swatch.style.background = colourOf(k);
    const name = document.createElement("input");
    Object.assign(name, { value: p.name, size: 10, maxLength: 40, title: "The part's name on the timeline" });
    name.addEventListener("change", () => { p.name = name.value.trim() || p.name; saveDevices(); });
    const num = (key) => {
      const el = document.createElement("input");
      Object.assign(el, { type: "number", min: 1, max: d.segments, value: p[key], className: "seg-num",
        title: key === "from" ? `First ${one}, counted from the start of the light` : `Last ${one}` });
      el.addEventListener("change", () => {
        const v = Math.round(Number(el.value));
        const next = { ...p, [key]: v };
        const clash = parts.find((o) => o !== p && o.from <= next.to && next.from <= o.to);
        if (!(v >= 1 && v <= d.segments) || next.from > next.to) {
          status(`${countLabel(d)} run from 1 to ${d.segments}, and a part's first comes before its last`, "hint");
        } else if (clash) {
          status(`That overlaps ${clash.name}`, "hint");
        } else {
          p[key] = v;
          d.parts.sort((a, b) => a.from - b.from);
          saveDevices();
          return;
        }
        el.value = p[key];
      });
      return el;
    };
    const del = button("✕", () => {
      d.parts = parts.filter((o) => o !== p);
      saveDevices();
    }, "ghost small");
    del.title = `Remove ${p.name}. Its clips stay in your shows.`;
    const test = button("Test", async () => {
      if (await testLight(d, p.id)) status(`${p.name} is lit for a minute, white at its first ${one}. Change its numbers to move it.`);
    }, "ghost small");
    test.title = "Light just this part on the real light, so you can see where it starts and ends";
    test.disabled = !linked(d) || d.protocol === "whole";
    const count = document.createElement("span");
    count.className = "hint";
    count.textContent = countText(d, p.to - p.from + 1);
    // Moving a part keeps its effects in your shows: they follow it to its new place on the light.
    const move = (dir) => {
      const b = button(dir < 0 ? "↑" : "↓", () => {
        d.parts = movePart(d.parts, p.id, dir);
        saveDevices();
        status(`${p.name} moved ${dir < 0 ? "nearer the plug" : "further from the plug"}. If it's traced on the house photo, retrace it under Setup → House`, "info");
      }, "ghost small");
      const label = dir < 0 ? `Move ${p.name} nearer the plug` : `Move ${p.name} further from the plug`;
      b.title = `${label}, swapping places with the part next to it`;
      b.setAttribute("aria-label", label);
      b.disabled = dir < 0 ? k === 0 : k === parts.length - 1;
      return b;
    };
    chip.append(swatch, name, ` ${many} `, num("from"), "–", num("to"), count, move(-1), move(1), test, del);
    list.append(chip);
  });
  const more = button("+ Add part", add, "ghost small");
  more.disabled = !unusedRuns(d).length;
  const asOne = document.createElement("label");
  asOne.className = "part-whole";
  asOne.title = "Give the light its own track too, playing across all its parts as one strip. Turn off if you only use the parts.";
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = d.whole !== false;
  box.addEventListener("change", () => { d.whole = box.checked; saveDevices(); });
  asOne.append(box, " Also play as one");
  const unused = unusedRuns(d);
  const note = document.createElement("span");
  note.className = "hint";
  note.textContent = unused.length ? `Unused, off in shows: ${runText(unused)}` : `Every ${one} is in a part`;
  const foot = document.createElement("div");
  foot.className = "parts-foot";
  const testAll = button("Test parts", async () => {
    if (await testLight(d, "parts")) status(`${d.name}'s parts are lit in their colours for a minute, each white at its first ${one}`);
  }, "ghost small");
  testAll.title = `Light every part in its colour on the real light, with unused ${many} off`;
  testAll.disabled = !linked(d) || d.protocol === "whole";
  const stop = button("Stop", () => stopTest(d), "ghost small");
  stop.title = "Let the light go back to what it was doing";
  stop.disabled = !linked(d);
  foot.append(more, testAll, stop);
  if (fromWled) foot.append(fromWled);
  if (oneSeg) foot.append(oneSeg);
  foot.append(asOne, note);
  panel.append(foot);
  return tr;
}

// A matrix's parts: rectangles you drag out on a picture of its grid, each with its own lane. LEDs
// outside every part follow the light's own lane (or stay off without Also play as one).
function matrixPartsPanel(d) {
  const tr = document.createElement("section");
  const parts = d.parts || [], grid = gridOf(d);
  const colourOf = (k) => `rgb(${partRgb(k).join()})`;
  const panel = document.createElement("div");
  panel.className = "parts-panel";
  const label = document.createElement("div");
  label.className = "section-label";
  label.textContent = "Parts";
  const canvas = document.createElement("canvas");
  canvas.className = "matrix-parts";
  canvas.setAttribute("aria-label", `${d.name}'s grid: drag across it to make a part`);
  const cell = Math.max(4, Math.min(22, Math.floor(360 / Math.max(grid.w, grid.h * 0.6))));
  canvas.width = grid.w * cell;
  canvas.height = grid.h * cell;
  canvas.style.width = `${grid.w * cell}px`;
  let drag = null;
  const draw = () => {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#1b1f27";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < grid.h; y++) {
      for (let x = 0; x < grid.w; x++) {
        const k = partAt(d, y * grid.w + x);
        ctx.fillStyle = k >= 0 ? colourOf(k) : "#3a404c";
        ctx.fillRect(x * cell + 0.5, y * cell + 0.5, cell - 1, cell - 1);
      }
    }
    if (drag) {
      const x0 = Math.min(drag.a.x, drag.b.x), y0 = Math.min(drag.a.y, drag.b.y);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.strokeRect(x0 * cell + 1, y0 * cell + 1, (Math.abs(drag.a.x - drag.b.x) + 1) * cell - 2, (Math.abs(drag.a.y - drag.b.y) + 1) * cell - 2);
    }
  };
  const spot = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: Math.min(grid.w - 1, Math.max(0, Math.floor((e.clientX - r.left) / (r.width / grid.w)))),
      y: Math.min(grid.h - 1, Math.max(0, Math.floor((e.clientY - r.top) / (r.height / grid.h)))) };
  };
  canvas.addEventListener("pointerdown", (e) => { drag = { a: spot(e), b: spot(e) }; canvas.setPointerCapture(e.pointerId); draw(); });
  canvas.addEventListener("pointermove", (e) => { if (drag) { drag.b = spot(e); draw(); } });
  canvas.addEventListener("pointerup", () => {
    if (!drag) return;
    const { part, clash } = addRectPart(parts, drag.a, drag.b);
    drag = null;
    if (clash) { status(`That overlaps ${clash.name}. Parts can't share LEDs`, "hint"); draw(); return; }
    d.parts = [...parts, part];
    saveDevices();
    status(`${part.name} added: ${rectText(part)}. Give it a name below`, "info");
  });
  draw();
  const hint1 = hint(parts.length ? "Drag across the grid to add another part." : "Drag across the grid to make a part: a rectangle "
    + "with its own lane in your shows, such as a star in one corner or each window of a panel.");
  panel.append(label, canvas, hint1);
  const list = document.createElement("div");
  list.className = "parts-list";
  parts.forEach((p, k) => {
    const chip = document.createElement("div");
    chip.className = "part-chip";
    const swatch = document.createElement("span");
    swatch.className = "part-swatch";
    swatch.style.background = colourOf(k);
    const name = document.createElement("input");
    Object.assign(name, { value: p.name, size: 10, maxLength: 40, title: "The part's name on the timeline" });
    name.addEventListener("change", () => { p.name = name.value.trim() || p.name; saveDevices(); });
    const where = document.createElement("span");
    where.className = "hint";
    where.textContent = `${rectText(p)} · ${countText(d, partSize(p))}`;
    const test = button("Test", async () => {
      if (await testLight(d, p.id)) status(`${p.name} is lit for a minute, white at its top left.`);
    }, "ghost small");
    test.title = "Light just this part on the real light, so you can see where it is";
    test.disabled = !linked(d);
    const del = button("✕", () => { d.parts = parts.filter((o) => o !== p); saveDevices(); }, "ghost small");
    del.title = `Remove ${p.name}. Its clips stay in your shows.`;
    chip.append(swatch, name, where, test, del);
    list.append(chip);
  });
  if (parts.length) panel.append(list);
  const foot = document.createElement("div");
  foot.className = "parts-foot";
  if (parts.length) {
    const asOne = document.createElement("label");
    asOne.className = "part-whole";
    asOne.title = "Give the matrix its own lane too, playing across the whole grid; LEDs outside every part follow it. Turn off if you only use the parts.";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = d.whole !== false;
    box.addEventListener("change", () => { d.whole = box.checked; saveDevices(); });
    asOne.append(box, " Also play as one");
    const testAll = button("Test parts", async () => {
      if (await testLight(d, "parts")) status(`${d.name}'s parts are lit in their colours for a minute, each white at its top left`);
    }, "ghost small");
    testAll.title = "Light every part in its colour on the real light, with the rest off";
    testAll.disabled = !linked(d);
    const stop = button("Stop", () => stopTest(d), "ghost small");
    stop.disabled = !linked(d);
    const note = hint(d.whole !== false ? "LEDs outside every part follow the matrix's own lane." : "LEDs outside every part stay off in shows.");
    foot.append(testAll, stop, asOne, note);
    panel.append(foot);
  }
  tr.append(panel);
  return tr;
}

// WLED's own effects and palettes, read from the light itself once a session: {effects, palettes}.
const wledLists = new Map();
function wledList(dev) {
  if (!dev?.ip) return null;
  if (!wledLists.has(dev.ip)) {
    wledLists.set(dev.ip, api("api/wled/info", { method: "POST", json: { ip: dev.ip } })
      .then((r) => ({ effects: r.effects || [], palettes: r.palettes || [] }))
      .catch((e) => { wledLists.delete(dev.ip); throw e; }));
  }
  return wledLists.get(dev.ip);
}

// Picks one of a WLED's own effects (kind "wledfx") or palettes ("wledpal") for a clip or a scene light's
// settings `p`: a button showing the current one that opens the WLED effect or palette window. Kept by
// number with its name beside it (for the editor to show without asking the WLED).
function wledPicker(kind, dev, p, onChange) {
  const fx = kind === "wledfx", key = fx ? "fx" : "palette", nameKey = fx ? "fxName" : "palName";
  const what = fx ? "effect" : "palette";
  let known = "";
  const name = () => p[nameKey] || known || `${fx ? "Effect" : "Palette"} ${p[key] ?? 0}`;
  const label = Object.assign(document.createElement("span"), { className: "picker-name" });
  const b = document.createElement("button");
  b.type = "button";
  b.className = `picker-button wled-${key}-button`;
  b.setAttribute("aria-haspopup", "dialog");
  // A palette shows its colours on the button too.
  const swatch = fx ? null : Object.assign(document.createElement("canvas"), { className: "picker-swatch" });
  const show = () => {
    label.textContent = name();
    b.setAttribute("aria-label", `The WLED's own ${what}: ${name()}. Change…`);
    if (swatch) requestAnimationFrame(() => swatch.isConnected && drawStrip(swatch, wledPaletteColours(p, p.palette ?? 0, 24), 24));
  };
  if (swatch) b.append(swatch);
  b.append(label, Object.assign(document.createElement("span"), { className: "picker-change", textContent: "Change…", ariaHidden: "true" }));
  show();
  if (!wledList(dev)) {
    b.disabled = true;
    b.title = `Give this light its IP address under Setup → Devices to pick from its own ${what}s`;
    return b;
  }
  b.title = `Pick one of this WLED's own ${what}s, with a preview of each`;
  // Not picked here yet (just switched to WLED's own effect): its name, from the WLED.
  if (!p[nameKey]) wledList(dev).then((l) => { known = (fx ? l.effects : l.palettes)[p[key] ?? 0] || ""; show(); }).catch(() => {});
  b.addEventListener("click", () => (fx ? chooseWledEffect : chooseWledPalette)({ dev, params: p, onPick: () => { show(); onChange(); } }));
  return b;
}

// The WLED palette window: every palette the WLED has, each as a strip of its colours for this light's
// effect and colours. Picking one sets p.palette and p.palName.
function chooseWledPalette({ dev, params: p, title = `WLED palette for ${dev?.name || "this light"}`, onPick }) {
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog wled-fx-dialog";
  const head = document.createElement("div");
  head.className = "effect-dialog-head";
  const h = document.createElement("h3");
  h.textContent = title;
  const close = button("✕", () => dlg.close(), "ghost");
  close.title = "Close (Esc)";
  const filters = document.createElement("div");
  filters.className = "fx-filters";
  const find = Object.assign(document.createElement("input"), { type: "search", placeholder: "Find a WLED palette", autocomplete: "off" });
  find.setAttribute("aria-label", "Find a WLED palette");
  filters.append(find, Object.assign(document.createElement("span"), { className: "hint",
    textContent: "The colours this light's effect draws with. Those starting with * are made from your colours." }));
  head.append(h, close, filters);
  const body = document.createElement("div");
  body.className = "effect-dialog-body";
  body.append(Object.assign(document.createElement("p"), { className: "hint", textContent: "Reading this WLED's palettes…" }));
  dlg.append(head, body);
  let names = [];
  const render = () => {
    const list = wledPaletteChoices(names, find.value);
    body.replaceChildren();
    if (!list.length) {
      const none = Object.assign(document.createElement("p"), { className: "hint fx-none", textContent: "No WLED palettes are called that. " });
      none.append(button("Show them all", () => { find.value = ""; render(); }, "link-button"));
      body.append(none);
      return;
    }
    const box = document.createElement("section");
    box.className = "fx-kind";
    const row = document.createElement("div");
    row.className = "effect-picker";
    const strips = [];
    for (const { id, name } of list) {
      const b = button("", () => {
        p.palette = id;
        p.palName = name.slice(0, 40);
        dlg.close();
        onPick(id, name);
      }, id === (p.palette ?? 0) ? "active" : "");
      const strip = document.createElement("canvas");
      strip.className = "fx-strip";
      b.append(strip, Object.assign(document.createElement("span"), { textContent: name }));
      strips.push([strip, id]);
      row.append(b);
    }
    box.append(row);
    body.append(box);
    requestAnimationFrame(() => { for (const [c, id] of strips) drawStrip(c, wledPaletteColours(p, id, 48), 48); });
  };
  find.addEventListener("input", () => render());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  const unread = (text) => body.replaceChildren(Object.assign(document.createElement("p"), { className: "hint error", textContent: text }));
  const list = wledList(dev);
  if (!list) unread("Give this light its IP address under Setup → Devices to pick from its own palettes.");
  else {
    list.then(({ palettes }) => {
      if (!dlg.open) return;
      names = palettes;
      render();
      body.querySelector(".active")?.scrollIntoView({ block: "nearest" });
      find.focus();
    }, () => unread("Couldn't reach this WLED to read its palettes. Is it on?"));
  }
  return dlg;
}

// The WLED effect window: every effect the WLED has, read from it, each previewing as the WLED draws
// it in this light's palette, colours, speed and intensity. Picking one sets p.fx and p.fxName.
function chooseWledEffect({ dev, params: p, title = `WLED effect for ${dev?.name || "this light"}`, onPick }) {
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog wled-fx-dialog";
  const head = document.createElement("div");
  head.className = "effect-dialog-head";
  const h = document.createElement("h3");
  h.textContent = title;
  const close = button("✕", () => dlg.close(), "ghost");
  close.title = "Close (Esc)";
  const filters = document.createElement("div");
  filters.className = "fx-filters";
  const find = Object.assign(document.createElement("input"), { type: "search", placeholder: "Find a WLED effect", autocomplete: "off" });
  find.setAttribute("aria-label", "Find a WLED effect");
  filters.append(find, Object.assign(document.createElement("span"), { className: "hint",
    textContent: "Plays on the WLED itself. Previews use this light's palette, colours, speed and intensity." }));
  head.append(h, close, filters);
  const body = document.createElement("div");
  body.className = "effect-dialog-body";
  body.append(Object.assign(document.createElement("p"), { className: "hint", textContent: "Reading this WLED's effects…" }));
  dlg.append(head, body);
  let names = [];
  // p may be a clip (Advanced scenes): only its settings, not its place.
  const { start: _s, end: _e, effect: _f, ...look } = p;
  const tile = ({ id, name }) => {
    const b = button("", () => {
      p.fx = id;
      p.fxName = name.slice(0, 40);
      dlg.close();
      onPick(id, name);
    }, id === (p.fx ?? 0) ? "active" : "");
    const strip = document.createElement("canvas");
    strip.className = `fx-strip${gridOf(dev) ? " grid" : ""}`;
    b.append(strip, Object.assign(document.createElement("span"), { textContent: name }));
    // A long loop, so effects that build up (Fire, Aurora) have time to.
    pickerPreview.items.push({ canvas: strip, clip: { ...look, effect: "wled", start: 0, end: 30, fx: id }, dev });
    return b;
  };
  const render = () => {
    pickerPreview.items = [];
    pickerPreview.owner = dlg;
    pickerPreview.started = performance.now();
    const { drawn, rough } = wledEffectChoices(names, find.value);
    body.replaceChildren();
    for (const [heading, list, note] of [["Shown as the WLED draws them", drawn, ""],
      ["Rough preview only", rough, "2D and sound-reactive effects: the preview can only hint at these"]]) {
      if (!list.length) continue;
      const box = document.createElement("section");
      box.className = "fx-kind";
      const sub = document.createElement("div");
      sub.className = "effect-dialog-kind";
      sub.append(heading, Object.assign(document.createElement("span"), { className: "fx-count", textContent: String(list.length) }));
      box.append(sub);
      if (note) box.append(Object.assign(document.createElement("p"), { className: "hint", textContent: note }));
      const row = document.createElement("div");
      row.className = "effect-picker";
      row.append(...list.map(tile));
      box.append(row);
      body.append(box);
    }
    if (!body.children.length) {
      const none = Object.assign(document.createElement("p"), { className: "hint fx-none", textContent: "No WLED effects are called that. " });
      none.append(button("Show them all", () => { find.value = ""; render(); }, "link-button"));
      body.append(none);
    }
  };
  find.addEventListener("input", () => render());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  // Only if no other window has taken the previews over since (one can open as this one closes).
  dlg.addEventListener("close", () => { if (pickerPreview.owner === dlg) pickerPreview.items = []; dlg.remove(); });
  document.body.append(dlg);
  dlg.showModal();
  const unread = (text) => body.replaceChildren(Object.assign(document.createElement("p"), { className: "hint error", textContent: text }));
  const list = wledList(dev);
  if (!list) unread("Give this light its IP address under Setup → Devices to pick from its own effects.");
  else {
    list.then(({ effects }) => {
      if (!dlg.open) return;
      names = effects;
      render();
      body.querySelector(".active")?.scrollIntoView({ block: "nearest" });
      find.focus();
    }, () => unread("Couldn't reach this WLED to read its effects. Is it on?"));
  }
  return dlg;
}

// Find segments: light one segment at a time and halve the range on each answer. A light with
// fewer segments than the frame has nowhere to show the white one, so "anything lit?" can be
// answered with the light still on its reel.
const finder = { device: null, lo: 1, hi: 128, max: 128, guess: 0, steps: 0, busy: false };

async function probe(segment, d = finder.device) {
  return api("api/devices/probe", { method: "POST", json: { ...d, segment } });
}

// Shown in a window so the questions are in front of you, wherever the light's row is on the page.
function finderView(state, text) {
  const asking = state === "asking";
  $("finder-question").textContent = text;
  $("finder-question").className = state === "error" ? "hint error" : "";
  $("finder-yes").hidden = $("finder-no").hidden = !asking;
  $("finder-yes").disabled = $("finder-no").disabled = state === "busy";
  if (state === "busy") $("finder-yes").hidden = $("finder-no").hidden = false;
  $("finder-cancel").hidden = state === "done" || state === "error";
  $("finder-done").hidden = !(state === "done" || state === "error");
  $("finder-note").hidden = !(asking || state === "busy");
}

async function findSegments(d) {
  if (finder.device) await stopFinder();
  Object.assign(finder, { device: d, lo: 1, hi: 128, steps: 0, busy: false });
  $("finder-title").textContent = `Find segments on ${d.name}`;
  $("finder-progress").textContent = "";
  $("finder-bar").hidden = true;
  finderView("busy", `Connecting to ${d.name}…`);
  if (!$("finder").open) $("finder").showModal();
  try {
    const { max } = await probe(1);
    finder.hi = finder.max = max;
  } catch (e) {
    finder.device = null;
    finderView("error", `Couldn't reach ${d.name}: ${e.message}. Check it's switched on, then try again.`);
    return;
  }
  // Segment 1 always exists, so the first real question is the middle of the range.
  await askFinder();
}

async function askFinder() {
  if (finder.lo >= finder.hi) return finishFinder();
  finder.guess = Math.ceil((finder.lo + finder.hi) / 2);
  finder.steps++;
  const left = Math.ceil(Math.log2(finder.hi - finder.lo + 1));
  $("finder-progress").textContent = `Question ${finder.steps} of about ${finder.steps + left - 1}`;
  $("finder-bar").hidden = false;
  $("finder-bar").firstElementChild.style.width = `${Math.round(100 * (finder.steps - 1) / (finder.steps + left - 1))}%`;
  finderView("busy", "Lighting one segment…");
  try {
    await probe(finder.guess);
    finderView("asking", "One segment is lit white and everything else is off. Can you see any light on it?");
  } catch (e) {
    await stopFinder(false);
    finderView("error", `Find stopped: ${e.message}`);
  }
}

async function answerFinder(lit) {
  if (!finder.device || finder.busy) return;
  finder.busy = true;
  if (lit) finder.lo = finder.guess; else finder.hi = finder.guess - 1;
  await askFinder();
  finder.busy = false;
}

async function finishFinder() {
  const d = finder.device;
  const stretched = finder.lo === finder.max;
  await stopFinder(false);
  d.segments = finder.lo;
  await saveDevices();
  renderDevices();
  $("finder-progress").textContent = "";
  $("finder-bar").firstElementChild.style.width = "100%";
  finderView("done", stretched
    ? `${d.name} lit every segment asked for, so it may stretch the colours itself. Segments is set to ${finder.lo}: press Test to check.`
    : `${d.name} has ${finder.lo} segments. Segments is set to ${finder.lo}.`);
}

async function stopFinder(close = true) {
  if (close && $("finder").open) $("finder").close();
  if (!finder.device) return;
  const d = finder.device;
  finder.device = null;
  try { await probe(0, d); } catch { /* the light falls back to its own scene within a minute anyway */ }
}

$("light-dialog").addEventListener("click", async (e) => {
  const what = e.target.closest("[data-light]")?.dataset.light;
  const d = app.lights[lightEdit.id];
  if (what === "close" || !d) $("light-dialog").close();
  else if (what === "test") { if (await testLight(d)) status(`Testing ${d.name} for 20 seconds`); }
  else if (what === "chase") checkSegments(d);
  else if (what === "remove") {
    const others = (profile.view?.profiles || []).filter((p) => p.id !== profile.id && p.lights.includes(d.id));
    const here = profile.view?.profiles.find((p) => p.id === profile.id);
    const ask = others.length && here ? `Take ${d.name} out of ${here.name}? It stays in ${others.map((p) => p.name).join(" and ")}, and its clips stay in your shows.`
      : `Remove ${d.name}? Its clips stay in your shows.`;
    if (!(await askYes(ask, { yes: "Remove", danger: true }))) return;
    $("light-dialog").close();
    app.deviceList = app.deviceList.filter((x) => x.id !== d.id);
    saveDevices();
  }
});
// Convert to WLED (convert.js): the light keeps its id, so shows, parts and the house photo follow it.
const converting = { id: null };

function openConvert(d) {
  converting.id = d.id;
  $("convert-title").textContent = `Convert ${d.name} to WLED`;
  $("convert-ip").value = "";
  $("convert-leds").value = d.bulbs || d.segments;
  $("convert-leds").disabled = false;
  $("convert-found").replaceChildren();
  $("convert-dialog").showModal();
  $("convert-ip").focus();
}

async function scanForConvert() {
  const box = $("convert-found");
  box.textContent = "Scanning…";
  try {
    const { found } = await api("api/wled/scan", { method: "POST" });
    // A WLED already split into a light per segment may still have a segment free.
    const free = found.filter((f) => !app.deviceList.some((d) => d.ip === f.ip && d.id !== converting.id)
      || onlySegmentsAt(app.deviceList, f.ip, converting.id));
    if (!free.length) {
      box.innerHTML = `<p class="hint">No WLED lights answered that aren't on your list already. Type its IP
        address instead (it's on the WLED app's <b>Info</b> page).</p>`;
      return;
    }
    box.replaceChildren(...free.map((f) => {
      const row = document.createElement("div");
      row.className = "scan-row";
      row.append(`${f.name} at ${f.ip}, ${f.leds} LEDs`, button("Use", () => { $("convert-ip").value = f.ip; $("convert-leds").disabled = true; }));
      return row;
    }));
  } catch (e) { box.textContent = ""; status(`Scan failed: ${e.message}`, true); }
}

async function convertLight() {
  const d = app.lights[converting.id];
  if (!d) { $("convert-dialog").close(); return; }
  const ip = $("convert-ip").value.trim();
  // On a WLED split into a light per segment, this light can be one of its other segments.
  const shared = ip && onlySegmentsAt(app.deviceList, ip, d.id);
  const problem = shared ? "" : convertProblem(d, ip, app.deviceList);
  if (problem) { status(problem, "hint"); return; }
  let w;
  if (!ip) { // planned: no controller to ask yet, so the LEDs come from the form
    const leds = Math.round(Number($("convert-leds").value));
    if (!(leds >= 1 && leds <= 1000)) { status("Set how many LEDs it will have, 1 to 1000", "hint"); return; }
    w = { leds, all: leds };
  } else {
    try { w = await wledInfo(ip); } catch (e) {
      status(`Couldn't reach a WLED light at ${ip}: ${e.message}. Not plugged in yet? Clear the IP to convert it as a planned light.`, true, "lights");
      return;
    }
  }
  // A WLED with several segments: the whole WLED, or the segment this light is (its strings sharing
  // the controller).
  let seg = null;
  const segs = segmentsOf(w.parts);
  if (ip && !w.matrix && segs.length > 1) {
    const free = segs.filter((x) => !wledClash(d, ip, app.deviceList, x.segment));
    if (shared && !free.length) { status(`Every WLED segment on ${ip} is already a light`, "hint"); return; }
    const pick = await askChoice(`${w.name} has ${segs.length} segments in WLED. Is ${d.name} the whole WLED, or one of its segments?`,
      [...(shared ? [] : [{ value: "whole", label: "The whole WLED" }]),
        ...free.map((x) => ({ value: String(x.segment), label: x.name, title: `LEDs ${x.from}–${x.to}`, primary: x === free[0] }))],
      { title: `Convert ${d.name}` });
    if (!pick) return;
    if (pick !== "whole") seg = segs.find((x) => String(x.segment) === pick);
  } else if (shared) {
    status(`${ip} is already used by lights on its WLED segments, and has no segment left for ${d.name}`, "hint");
    return;
  }
  const leds = seg ? seg.to - seg.from + 1 : w.leds;
  const next = { ...toWled(d, ip, leds), ...(seg ? segmentFields(seg) : {}) };
  if (!seg) { delete next.first; delete next.segment; }
  const name = d.name, before = app.deviceList;
  app.deviceList = app.deviceList.map((x) => (x.id === d.id ? next : x));
  await saveDevices();
  if (app.lights[d.id]?.kind !== "wled") { // not saved (saveDevices said why): put the Govee light back
    app.deviceList = before;
    indexDevices();
    return;
  }
  $("convert-dialog").close();
  $("light-dialog").close();
  status(`${name} is now a WLED light with ${leds} LEDs. Updating your shows…`);
  const { done, failed, open } = await rebakeShowsFor(d.id);
  const ledsText = seg ? `${leds} LEDs, from LED ${seg.from} (its WLED segment ${seg.name})`
    : w.all > w.leds ? `${w.leds} of its ${w.all} LEDs (the most a light can have)` : `${w.leds} LEDs`;
  const parts = next.parts.length ? ` Its parts now cover ${next.parts.map((p) => `${p.name} ${p.from}–${p.to}`).join(", ")}.` : "";
  const shows = (done ? ` ${done} show${done === 1 ? "" : "s"} updated to match.` : "")
    + (open ? " The show you have open updates when you save it." : "")
    + (failed ? ` ${failed === true ? "Your shows" : `${failed} show${failed === 1 ? "" : "s"}`} couldn't be updated: open and save them.` : "");
  const nextStep = ip ? " Press Test to check it." : " Once the controller is on, type its IP into the light's window and press Test.";
  status(`${name} is now ${ip ? "a" : "a planned"} WLED light with ${ledsText}.${parts}${shows}${nextStep}`, failed ? true : "saved", "lights");
}

// Light groups on the Devices tab: a row each, with a window to name it and pick its lights and parts.
function renderGroups() {
  const rows = $("group-rows");
  if (!rows) return;
  $("group-table").hidden = !app.groups.length;
  $("group-none").hidden = !!app.groups.length;
  rows.replaceChildren(...app.groups.map((g, k) => {
    const tr = document.createElement("tr");
    tr.className = "device-line";
    tr.title = `Edit ${g.name}`;
    const cell = (...kids) => { const td = document.createElement("td"); td.append(...kids); tr.append(td); return td; };
    // The same order controls as the lights above: the order of the groups' lanes in the Show editor.
    const order = document.createElement("span");
    order.className = "order";
    const grip = document.createElement("span");
    grip.className = "grip";
    grip.textContent = "⠿";
    grip.title = "Drag to reorder";
    grip.draggable = true;
    grip.addEventListener("dragstart", (e) => {
      groupDrag.from = g;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", g.id);
      e.dataTransfer.setDragImage(tr, 10, 10);
    });
    grip.addEventListener("dragend", () => { groupDrag.from = null; groupDropMarks(); });
    const up = button("↑", () => moveGroup(g, k - 1, -1), "ghost small");
    const down = button("↓", () => moveGroup(g, k + 1, 1), "ghost small");
    up.dataset.move = "-1";
    down.dataset.move = "1";
    up.title = "Move up: its lane goes higher in the Show editor";
    down.title = "Move down: its lane goes lower in the Show editor";
    up.setAttribute("aria-label", `Move ${g.name} up`);
    down.setAttribute("aria-label", `Move ${g.name} down`);
    up.disabled = k === 0;
    down.disabled = k === app.groups.length - 1;
    const arrows = document.createElement("span");
    arrows.className = "arrows";
    arrows.append(up, down);
    order.append(grip, arrows);
    cell(order);
    cell(Object.assign(document.createElement("b"), { textContent: g.name }));
    cell(Object.assign(document.createElement("span"), { className: "hint", textContent: membersText(g.members, app.deviceList, 4) }));
    cell(Object.assign(document.createElement("span"), { className: "hint", textContent: sizeText(groupShares(g.members, app.deviceList)) || "–" }));
    const edit = button("Edit", () => openGroupWindow(g), "ghost");
    edit.setAttribute("aria-label", `Edit the group ${g.name}`);
    const del = button("Delete…", () => deleteGroup(g), "ghost danger");
    del.setAttribute("aria-label", `Delete the group ${g.name}`);
    cell(del, " ", edit).className = "device-actions";
    // As with a light, pressing anywhere else on the line opens it.
    tr.addEventListener("click", (e) => { if (!e.target.closest("button, .grip")) openGroupWindow(g); });
    tr.addEventListener("dragover", (e) => {
      if (!groupDrag.from) return;
      e.preventDefault();
      const r = tr.getBoundingClientRect(), above = e.clientY < (r.top + r.bottom) / 2;
      groupDropMarks(tr);
      tr.classList.toggle("drop-above", above);
      tr.classList.toggle("drop-below", !above);
    });
    tr.addEventListener("drop", (e) => {
      const from = groupDrag.from;
      if (!from) return;
      e.preventDefault();
      const r = tr.getBoundingClientRect(), above = e.clientY < (r.top + r.bottom) / 2;
      const to = k + (above ? 0 : 1) - (app.groups.indexOf(from) < k + (above ? 0 : 1) ? 1 : 0);
      groupDropMarks();
      moveGroup(from, to);
    });
    return tr;
  }));
  $("btn-new-group").disabled = !app.deviceList.length;
}

const groupDrag = { from: null };
const groupDropMarks = (keep) => {
  for (const r of document.querySelectorAll("#group-rows .drop-above, #group-rows .drop-below")) {
    if (r !== keep) r.classList.remove("drop-above", "drop-below");
  }
};

// Moves group `g` to position `to`; `by` (from ↑ or ↓) keeps the keyboard on that button.
function moveGroup(g, to, by = 0) {
  const next = app.groups.filter((x) => x !== g);
  to = Math.max(0, Math.min(to, next.length));
  next.splice(to, 0, g);
  if (next.every((x, i) => x === app.groups[i])) return;
  saveGroups(next, `Moved ${g.name} ${to < app.groups.indexOf(g) ? "up" : "down"}`, { rebake: false }).then(() => {
    if (!by) return;
    const row = $("group-rows").children[to];
    const same = row?.querySelector(`[data-move="${by}"]`);
    (same && !same.disabled ? same : row?.querySelector(`[data-move="${-by}"]`))?.focus();
  });
}

function openGroupWindow(group) {
  const w = editWindow(group ? `Edit group: ${group.name}` : "New group");
  const name = document.createElement("input");
  name.value = group?.name || "";
  name.maxLength = 60;
  name.placeholder = "e.g. Roof";
  const nl = document.createElement("label");
  nl.className = "field";
  nl.append("Name", name);
  const picked = new Set(group?.members || []);
  const list = document.createElement("div");
  list.className = "group-members";
  list.setAttribute("role", "group");
  list.setAttribute("aria-label", "Lights and parts in the group");
  const count = document.createElement("p");
  count.className = "hint";
  const draw = () => {
    list.replaceChildren(...memberChoices(app.deviceList).map((c) => {
      const box = document.createElement("input");
      box.type = "checkbox";
      // A part goes with its whole light: ticked and fixed while the light is in.
      const viaLight = c.part && picked.has(c.parent);
      box.checked = picked.has(c.id) || viaLight;
      box.disabled = viaLight;
      box.addEventListener("change", () => {
        if (box.checked) picked.add(c.id); else picked.delete(c.id);
        draw();
      });
      const l = document.createElement("label");
      l.className = c.part ? "group-member part" : "group-member";
      l.append(box, ` ${c.label}`);
      if (viaLight) l.title = "In the group with its whole light";
      return l;
    }));
    const members = tidyMembers([...picked], app.deviceList);
    count.textContent = members.length ? `Effects on the group run along these in this order (the Devices tab's), ${sizeText(groupShares(members, app.deviceList))} in all.`
      : "Pick the lights, or parts of lights, to put in it.";
  };
  draw();
  w.body.append(nl, Object.assign(document.createElement("span"), { className: "field-label", textContent: "Lights and parts" }), list, count);
  const save = button(group ? "Save" : "Add group", async () => {
    const problem = groupNameProblem(app.groups, name.value, group?.id);
    if (problem) { status(problem, "hint"); name.focus(); return; }
    const members = tidyMembers([...picked], app.deviceList);
    if (!members.length) { status("Pick at least one light or part", "hint"); return; }
    const v = name.value.trim().replace(/\s+/g, " ");
    const next = group ? app.groups.map((g) => (g === group ? { ...g, name: v, members } : g))
      : [...app.groups, { id: newGroupId(app.groups, v), name: v, members }];
    if (await saveGroups(next, group ? `${v} saved` : `Added the group ${v}. It has its own lane under House in the Show editor`)) w.dlg.close();
  }, "primary");
  w.foot.append(button("Cancel", () => w.dlg.close(), "ghost"), save);
  w.dlg.showModal();
  name.focus();
}

async function deleteGroup(g) {
  const used = await showsWith((show) => show.tracks?.some((t) => t.device === GROUP + g.id && t.clips.length)).catch(() => []);
  const where = used.length ? ` Its effects in ${used.length === 1 ? used[0] : `${used.length} shows`} stop playing, and stay on its lane until you clear it.` : "";
  if (!(await askYes(`Delete the group ${g.name}?${where}`, { yes: "Delete", danger: true }))) return;
  await saveGroups(app.groups.filter((x) => x !== g), `Deleted the group ${g.name}`);
}

// The names of saved shows that `uses`.
async function showsWith(uses) {
  const out = [];
  for (const s of await api("api/shows")) {
    const show = s.id === app.showId ? app.show : await api(`api/shows/${encodeURIComponent(s.id)}`);
    if (uses(show)) out.push(show.name || s.name);
  }
  return out;
}

async function saveGroups(next, what, { rebake = true } = {}) {
  try {
    app.groups = await api("api/light-groups", { method: "PUT", json: next });
  } catch (e) {
    status(`Couldn't save the groups: ${e.message}`, true, "groups");
    return false;
  }
  ensureTracks();
  renderGroups();
  timeline.layout();
  renderInspector();
  status(what, "saved", "groups");
  // Shows with effects on group lanes play the new groups from automations and playlists straight away.
  // (Their order only moves the lanes in the editor.)
  if (rebake) await rebakeShowsFor(null, (show) => show.tracks?.some((t) => isGroupTrack(t.device) && t.clips.length));
  return true;
}

// Re-bakes saved shows with a track on light `id`, so playlists, schedules and Home Assistant play them
// at its new length straight away. The open show re-bakes when it next saves.
async function rebakeShowsFor(id, uses = (show) => showUses(show, id)) {
  let done = 0, failed = 0, open = false, list;
  if (onPlan()) return { done, failed, open }; // the live profile's shows are made ready when you're back on it
  app.bakedKey = null;
  try { list = await api("api/shows"); } catch { return { done, failed: true, open }; }
  for (const s of list) {
    if (s.id === app.showId && app.dirty) { open = uses(app.show); continue; }
    try {
      const show = s.id === app.showId ? app.show : await api(`api/shows/${encodeURIComponent(s.id)}`);
      if (!uses(show)) continue;
      await picturesReady;
      const at = housePositionsFor(show);
      await uploadBake(s.id, await bakeOff(show, app.devices, FPS, at, app.groups), undefined, bakeNoteFor(at, show));
      if (s.id === app.showId) app.bakedKey = showBakeKey(at);
      done++;
    } catch { failed++; }
  }
  await refreshShows();
  return { done, failed, open };
}

// Saved shows with no frames on the server (saved before their frames got there, say) are made ready
// in the background, so the public page, playlists, schedules and Home Assistant can play them.
let showsReadying = null;
function keepShowsReady() {
  if (onPlan()) return Promise.resolve();
  showsReadying ||= (async () => {
    let list;
    try { list = await api("api/shows"); } catch { return; }
    let made = 0;
    for (const s of list.filter((x) => !x.baked)) {
      if (s.id === app.showId && app.dirty) continue; // the open show's are made when it saves
      try {
        const show = s.id === app.showId ? app.show : await api(`api/shows/${encodeURIComponent(s.id)}`);
        await picturesReady;
        const at = housePositionsFor(show);
        await uploadBake(s.id, await bakeOff(show, app.devices, FPS, at, app.groups), undefined, bakeNoteFor(at, show));
        made++;
      } catch { /* tried again next time */ }
    }
    if (made) await refreshShows();
  })().finally(() => { showsReadying = null; });
  return showsReadying;
}

$("convert-dialog").addEventListener("click", (e) => {
  const what = e.target.closest("[data-convert]")?.dataset.convert;
  if (what === "close") $("convert-dialog").close();
  else if (what === "scan") scanForConvert();
  else if (what === "go") convertLight();
});
for (const id of ["convert-ip", "convert-leds"]) {
  $(id).addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); convertLight(); } });
}
// With an IP the LEDs are read from the WLED, so the box is only for a planned light.
$("convert-ip").addEventListener("input", () => { $("convert-leds").disabled = !!$("convert-ip").value.trim(); });
$("finder-yes").addEventListener("click", () => answerFinder(true));
$("finder-no").addEventListener("click", () => answerFinder(false));
$("finder").addEventListener("click", (e) => {
  if (e.target.closest("[data-finder]")) stopFinder();
});
// Escape closes the window; make sure the light is let go too.
$("finder").addEventListener("close", () => { if (finder.device) stopFinder(false); });

// Govee models ------------------------------------------------------------------
async function loadModels() {
  try {
    const { models } = await (await fetch("static/models.json")).json();
    app.models = Object.fromEntries(models.map((m) => [m.sku, m]));
    const list = $("model-list");
    for (const m of models) list.append(new Option(`${m.sku} ${m.name}${m.status ? "" : " (untested)"}`, m.sku));
    renderDevices();
    timeline.draw(); // lights' notes on the timeline come from the models
  } catch { /* the picker is a convenience; manual entry still works */ }
}

const isWled = (d) => d?.kind === "wled";
// Whether a light has somewhere to send to: an IP, or a Home Assistant entity (output.linked).
const linked = (d) => !!(d?.ip || d?.entity);
// Why Test can't be pressed yet, for a planned light.
const plannedTip = (d) => isHa(d) ? "Pick its Home Assistant light under Edit to test it"
  : "Add its IP address under Edit to test it";

// Home Assistant's lights and switches, fetched once when first needed (server.py ha_entities).
let haEntities = null;
async function loadHaEntities() {
  if (!haEntities) haEntities = await api("api/ha/entities");
  return haEntities;
}

// The add functions below are used by the Add a light window: each returns what to tell the user,
// or throws with the reason it couldn't be added.
function addHaLights(entities) {
  const found = (haEntities || []).filter((e) => entities.includes(e.entity) && !app.deviceList.some((d) => d.entity === e.entity));
  if (!found.length) throw new Error("Pick a light or switch first");
  for (const { entity, name } of found) {
    app.deviceList.push({ id: `ha-${entity}`, kind: "ha", name, ip: "", entity, sku: "",
      protocol: entity.startsWith("switch.") ? "ha_switch" : "ha_light", segments: 1, bulbs: 1,
      reverse: false, gradient: false, brightness: 100 });
  }
  saveDevices();
  if (found.length > 1) return `Added ${found.map((e) => e.name).join(", ")}.`;
  return `Added ${found[0].name}. ${found[0].entity.startsWith("switch.") ? "It turns on when the show is bright there, at most once a second." : "It takes the show's colour a few times a second."}`;
}

// The Add a light window's list of Home Assistant lights and switches: type to find, press rows to pick.
const haPick = { picked: new Set(), kind: "" };
async function openHaPick() {
  haPick.picked.clear();
  haPick.kind = "";
  $("ha-find").value = "";
  $("ha-list").replaceChildren(Object.assign(document.createElement("p"), { className: "hint", textContent: "Loading…" }));
  $("ha-kinds").replaceChildren();
  $("ha-count").textContent = "";
  try {
    await loadHaEntities();
  } catch (e) {
    $("ha-list").replaceChildren(Object.assign(document.createElement("p"), { className: "hint warn",
      textContent: `Couldn't list Home Assistant's lights: ${e.message}` }));
    return;
  }
  drawHaPick();
}

function drawHaPick() {
  const all = haEntities || [], counts = kindCounts(all);
  $("ha-kinds").replaceChildren(...[{ id: "", label: "All" }, ...HA_KINDS].filter((k) => !k.id || counts[k.id]).map((k) => {
    const l = document.createElement("label"), r = document.createElement("input");
    Object.assign(r, { type: "radio", name: "ha-kind", checked: haPick.kind === k.id });
    r.addEventListener("change", () => { haPick.kind = k.id; drawHaPick(); });
    l.append(r, `${k.label} ${counts[k.id]}`);
    return l;
  }));
  const shown = findEntities(all, $("ha-find").value, haPick.kind);
  const added = new Set(app.deviceList.map((d) => d.entity).filter(Boolean));
  $("ha-list").replaceChildren(...shown.map((e) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "ha-row";
    const kind = HA_KINDS.find((k) => k.id === haKind(e)).one;
    row.append(Object.assign(document.createElement("b"), { textContent: e.name }),
      Object.assign(document.createElement("span"), { textContent: `${added.has(e.entity) ? "Already added" : kind} · ${e.entity}` }));
    row.disabled = added.has(e.entity);
    row.setAttribute("aria-pressed", String(haPick.picked.has(e.entity)));
    row.addEventListener("click", () => {
      if (haPick.picked.has(e.entity)) haPick.picked.delete(e.entity); else haPick.picked.add(e.entity);
      row.setAttribute("aria-pressed", String(haPick.picked.has(e.entity)));
      haPicked();
    });
    // A double-click adds just that one.
    row.addEventListener("dblclick", () => { haPick.picked = new Set([e.entity]); haPicked(); addLightNow(); });
    return row;
  }));
  if (!shown.length) $("ha-list").append(Object.assign(document.createElement("p"), { className: "hint",
    textContent: all.length ? "Nothing matches. Try fewer letters, or All." : "Home Assistant has no lights or switches." }));
  $("ha-count").textContent = shown.length === all.length ? `${all.length} in Home Assistant` : `${shown.length} of ${all.length}`;
  haPicked();
}

function haPicked() {
  const n = haPick.picked.size;
  if (addFlow.kind === "ha") $("add-go").textContent = n > 1 ? `Add ${n}` : "Add";
}

async function fillHaPicker(select, current = "") {
  select.replaceChildren(new Option("Loading…", ""));
  try {
    const list = await loadHaEntities();
    select.replaceChildren(new Option(current ? "Not linked" : "Pick a light or switch", ""),
      ...HA_KINDS.map((k) => {
        const g = document.createElement("optgroup");
        g.label = k.label;
        g.append(...findEntities(list, "", k.id).map((e) => new Option(`${e.name} (${e.entity})`, e.entity, false, e.entity === current)));
        return g;
      }).filter((g) => g.children.length));
    if (current && !list.some((e) => e.entity === current)) select.add(new Option(`${current} (not found)`, current, false, true));
  } catch (e) {
    select.replaceChildren(new Option(current || "Home Assistant isn't reachable", current));
    status(`Couldn't list Home Assistant's lights: ${e.message}`, true);
  }
}

// Twinkly (experimental): asks the light for its name and LED count, like WLED.
async function addTwinkly(ip) {
  if (app.deviceList.some((d) => d.ip === ip)) throw new Nudge(`${ip} is already on the list`);
  {
    const t = await api("api/twinkly/info", { method: "POST", json: { ip } })
      .catch((e) => { throw new Error(`Couldn't reach a Twinkly light there: ${e.message}`); });
    const segments = Math.min(t.leds, t.max);
    app.deviceList.push({ id: `twinkly-${ip}`, kind: "twinkly", name: t.name, ip, sku: "", protocol: "twinkly",
      segments, bulbs: segments, reverse: false, gradient: false, brightness: 100 });
    saveDevices();
    return `Added ${t.name}: ${segments} LEDs. Twinkly support is experimental, so press Test to check it.`;
  }
}

// A pixel controller: no API to ask, so the LED count comes from the form. A second light on the same
// controller starts just after the last one.
function addController(ip, leds, kind = "ddp") {
  const segments = Math.min(Math.max(Math.round(leds) || 50, 1), 1000);
  const n = app.deviceList.filter((d) => d.kind === kind && d.ip === ip).length + 1;
  const name = `Pixels ${ip.split(".").pop()}${n > 1 ? ` (${n})` : ""}`;
  const light = { id: controllerId(app.deviceList, ip, kind), kind, name, ip, sku: "", protocol: kind, segments,
    bulbs: segments, reverse: false, gradient: false, brightness: 100 };
  let where;
  if (kind === "e131") {
    Object.assign(light, nextUniverse(app.deviceList, ip));
    where = `universe ${light.universe}, channel ${light.channel}`;
  } else {
    light.first = nextFirstLed(app.deviceList, ip);
    where = `LED ${light.first}`;
  }
  app.deviceList.push(light);
  saveDevices();
  return `Added ${segments} LEDs on ${ip}, starting at ${where}. Press Test to check them.`;
}
// Protocols that aren't limited to 255 segments a light.
const LONG_PROTOCOLS = ["whole", "ddp", "e131"];

// Asks a WLED light for its name, LED count and segments (server.py wled_info).
async function wledInfo(ip) {
  const info = await api("api/wled/info", { method: "POST", json: { ip } });
  // A WLED set up as 2D can go up to a matrix's limit; it sorts out its own wiring.
  const m = info.matrix, grid = m && m.w * m.h <= (info.maxMatrix || MAX_MATRIX) && m.w * m.h <= info.leds ? m : null;
  const max = grid ? m.w * m.h : info.max;
  if (info.leds > max) status(`${info.name} has ${info.leds} LEDs; shows can drive the first ${max}`, "hint");
  return { ...info, matrix: grid, leds: Math.min(info.leds, max), all: info.leds };
}

const plainMatrix = ({ w, h }) => ({ w, h, start: "top left", order: "rows", zigzag: false });

async function addWled(ip) {
  const more = onlySegmentsAt(app.deviceList, ip); // some of its segments are lights already
  if (!more && app.deviceList.some((d) => d.ip === ip)) throw new Nudge(`${ip} is already on the list`);
  {
    const w = await wledInfo(ip).catch((e) => { throw new Error(`Couldn't reach a WLED light there: ${e.message}`); });
    if (more) {
      const free = segmentsOf(w.parts).filter((x) => !wledClash({}, ip, app.deviceList, x.segment));
      if (!free.length) throw new Nudge(`Every segment of ${w.name} is already a light`);
      const lights = segmentLights(app.deviceList, ip, free);
      app.deviceList.push(...lights);
      saveDevices();
      return `Added ${lights.map((d) => d.name).join(", ")} from ${w.name}'s other segments. Press Test on each to check it.`;
    }
    if (!w.matrix && w.parts.length > 1) {
      const how = await askChoice(`${w.name} has ${w.parts.length} segments in WLED: ${w.parts.map((p) => p.name).join(", ")}. `
        + "Add it as one light with a part for each, or as a separate light for each segment? Separate lights can each play WLED's own effects in scenes.",
      [{ value: "parts", label: "One light with parts" }, { value: "lights", label: "A light per segment", primary: true }],
      { title: `Add ${w.name}` });
      if (!how) return "";
      if (how === "lights") {
        const lights = segmentLights(app.deviceList, ip, w.parts);
        app.deviceList.push(...lights);
        saveDevices();
        return `Added ${lights.length} lights from ${w.name}'s segments: ${lights.map((d) => d.name).join(", ")}. Press Test on each to check it.`;
      }
    }
    const light = { id: `wled-${ip}`, kind: "wled", name: w.name, ip, sku: "", protocol: "ddp",
      segments: w.leds, bulbs: w.leds, reverse: false, gradient: false, brightness: 100, parts: w.parts };
    if (w.matrix) Object.assign(light, { matrix: plainMatrix(w.matrix), parts: [] });
    app.deviceList.push(light);
    saveDevices();
    if (w.matrix) return `Added ${w.name}: a ${w.matrix.w} × ${w.matrix.h} matrix.`;
    return `Added ${w.name}: ${w.leds} LEDs${w.parts.length ? `, with ${w.parts.length} parts from its WLED segments` : ""}.`;
  }
}

// Links WLED light `d` to the WLED at `ip`. A WLED with several segments asks whether the light is the
// whole WLED or one of its segments (the strings sharing the controller), so a planned WLED light with
// shows already made keeps them. False when cancelled or not possible.
async function linkWled(d, ip) {
  const shared = onlySegmentsAt(app.deviceList, ip, d.id);
  const clash = !shared && app.deviceList.find((x) => x.id !== d.id && x.ip === ip);
  if (clash) { status(`${ip} is already ${clash.name}`, "hint"); return false; }
  let w = null;
  try { w = await wledInfo(ip); } catch (e) {
    if (shared) { status(`Couldn't reach the WLED at ${ip} to pick ${d.name}'s segment: ${e.message}`, true); return false; }
  }
  const segs = w && !w.matrix ? segmentsOf(w.parts) : [];
  let seg = null;
  if (segs.length > 1) {
    const free = segs.filter((x) => !wledClash(d, ip, app.deviceList, x.segment));
    if (shared && !free.length) { status(`Every WLED segment on ${ip} is already a light`, "hint"); return false; }
    const pick = await askChoice(`${w.name} has ${segs.length} segments in WLED. Is ${d.name} the whole WLED, or one of its segments?`,
      [...(shared ? [] : [{ value: "whole", label: "The whole WLED" }]),
        ...free.map((x) => ({ value: String(x.segment), label: x.name, title: `LEDs ${x.from}–${x.to}`, primary: x === free[0] }))],
      { title: `Link ${d.name}` });
    if (!pick) return false;
    if (pick !== "whole") seg = segs.find((x) => String(x.segment) === pick);
  } else if (shared) {
    status(`${ip} is already used by lights on its WLED segments, and has no segment left for ${d.name}`, "hint");
    return false;
  }
  const was = d.segments;
  d.ip = ip;
  if (seg) {
    // Its parts keep their share of the light, as when converting.
    const f = segmentFields(seg);
    Object.assign(d, f, { parts: stretchParts(d.parts || [], was, f.segments) });
  } else { delete d.first; delete d.segment; }
  await saveDevices();
  const where = seg ? `its WLED segment ${seg.name}: ${d.segments} LEDs from LED ${d.first}` : `the WLED at ${ip}`;
  if (d.segments === was) { status(`${d.name} is now linked to ${where}. Press Test to check it.`, "saved"); return true; }
  status(`${d.name} is now linked to ${where}. Updating your shows…`);
  const { done, failed, open } = await rebakeShowsFor(d.id);
  const shows = (done ? ` ${done} show${done === 1 ? "" : "s"} updated to match.` : "")
    + (open ? " The show you have open updates when you save it." : "")
    + (failed ? ` ${failed === true ? "Your shows" : `${failed} show${failed === 1 ? "" : "s"}`} couldn't be updated: open and save them.` : "");
  status(`${d.name} is now linked to ${where}.${shows} Press Test to check it.`, failed ? true : "saved", "lights");
  return true;
}

// Replaces a WLED light's parts with its WLED segments. Part ids follow WLED's segment ids, so clips
// on a part stay with it when the segments are fetched again.
async function useWledSegments(d) {
  try {
    const w = await wledInfo(d.ip);
    if (isSegmentLight(d)) {
      const now = refreshedSegment(d, w.parts);
      if (!now) { status(`${d.name}'s segment isn't in WLED any more. Set its first LED and LEDs by hand, or delete it.`, true); return; }
      if (now.first === d.first && now.segments === d.segments) { status(`${d.name} already matches its WLED segment`, "hint"); return; }
      // Its own parts keep their share of the light, as when converting.
      Object.assign(d, { first: now.first, segments: now.segments, bulbs: now.segments,
        parts: stretchParts(d.parts || [], d.segments, now.segments) });
      saveDevices();
      status(`${d.name} now runs from LED ${now.first} for ${now.segments} LEDs, as its WLED segment does`);
      return;
    }
    if (!w.parts.length) { status(`${d.name} has only one segment in WLED, so there's nothing to split`, "hint"); return; }
    if (d.parts?.length && !(await askYes(`Replace ${d.name}'s parts with its ${w.parts.length} WLED segments? Clips on parts that disappear stay in your shows.`, { yes: "Replace" }))) return;
    d.segments = w.leds;
    d.parts = w.parts;
    saveDevices();
    status(`${d.name} now has ${w.parts.length} parts: ${w.parts.map((p) => p.name).join(", ")}`);
  } catch (e) { status(`Couldn't read ${d.name}'s segments: ${e.message}`, true); }
}

// Lights accept different forms of the realtime packet. See protocol.py.
const PROTOCOLS = {
  standard: "Realtime",
  whole: "Whole light (one colour)",
};

const skuOf = (text) => (text || "").trim().split(/\s+/)[0].toUpperCase();

// A small marker for what we know about the model on real lights (models.js). Working is what's
// expected, so only a limit or an untested model gets one.
function modelBadge(sku) {
  const m = app.models[skuOf(sku)];
  const span = document.createElement("span");
  if (!m || statusOf(m) === "works") return span;
  const s = STATUS[statusOf(m)];
  span.className = `badge ${s.cls}`;
  span.textContent = s.badge;
  span.title = modelSummary(m);
  return span;
}

// What each kind of planned light asks for, and what to do when it arrives.
const PLAN_KINDS = {
  govee: { count: "Segments",
    help: "Pick the <b>model</b> if you know it: it fills in the settings that suit it, and a badge flags a model that's limited or untested, so <b>Test</b> one before buying more. When it arrives, choose <b>+ Add a light → Govee light → Scan network</b> and <b>Link to</b>, or type its IP into its row." },
  wled: { count: "LEDs",
    help: "Set <b>LEDs</b> to how many it has. When it arrives, type its IP into its row." },
  ddp: { count: "LEDs",
    help: "Set <b>LEDs</b> to how many are on this string. When it arrives, type the controller's IP into its row." },
  e131: { count: "LEDs",
    help: "Set <b>LEDs</b> to how many are on this string. When it arrives, type the controller's IP into its row, and set its <b>universe</b> and <b>channel</b> there." },
  ha: { help: "Just give it a name. Once it's set up in Home Assistant, pick it in its row." },
  twinkly: { count: "LEDs",
    help: "Set <b>LEDs</b> to how many it has. When it arrives, type its IP into its row and press <b>Test</b>: Twinkly support hasn't been tried on a real light yet." },
};
// Older versions took the kind as a "model": still accept those typed in.
const TYPED_KINDS = { WLED: "wled", DDP: "ddp", "E1.31": "e131", HA: "ha", TWINKLY: "twinkly" };

function planKindChanged() {
  const kind = $("plan-kind").value, k = PLAN_KINDS[kind];
  $("add-help").innerHTML = `Build shows with it now. ${k.help}`;
  $("plan-model-field").hidden = kind !== "govee";
  $("plan-segments-field").hidden = !k.count;
  $("plan-segments-label").textContent = k.count || "";
  if (kind === "govee") planModelChanged();
  else $("plan-segments").max = 1000;
}

async function addPlanned() {
  const name = $("plan-name").value.trim();
  if (!name) throw new Error("Give it a name, as it'll appear on the timeline");
  const base = `planned-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "light"}`;
  let id = base;
  for (let n = 2; app.devices[id]; n++) id = `${base}-${n}`;
  const kind = $("plan-kind").value;
  const model = kind === "govee" ? app.models[skuOf($("plan-model").value)] : undefined;
  const segments = Math.max(1, Math.round(Number($("plan-segments").value)) || 15);
  const most = Number($("plan-segments").max) || 255;
  if (PLAN_KINDS[kind].count && segments > most) {
    throw new Error(`${PLAN_KINDS[kind].count} can be at most ${most}${kind === "govee" ? " for a Govee light on Realtime" : ""}`);
  }
  if (kind === "ha") {
    app.deviceList.push({ id, name, kind, ip: "", entity: "", sku: "", protocol: "ha_light", segments: 1, bulbs: 1,
      reverse: false, gradient: false, brightness: 100 });
  } else if (kind !== "govee") {
    const where = { ddp: { first: 1 }, e131: { universe: 1, channel: 1 } }[kind] || {};
    app.deviceList.push({ id, name, kind, ip: "", sku: "", protocol: { e131: "e131", twinkly: "twinkly" }[kind] || "ddp", segments,
      bulbs: segments, reverse: false, gradient: false, brightness: 100, ...where });
  } else {
    app.deviceList.push(newLight(model, { id, name, ip: "", sku: model ? model.sku : "", segments }));
  }
  if (!await saveDevices()) {
    // Not saved: take it off again, so it doesn't stop your other lights saving.
    app.deviceList = app.deviceList.filter((d) => d.id !== id);
    throw new Error(`Couldn't add ${name}: ${app.saveError}`);
  }
  return kind === "ha"
    ? `Added ${name} as a planned light. Build shows with it now; once it's in Home Assistant, pick it in its row.`
    : `Added ${name} as a planned light. Build shows with it now; when it arrives, type its IP into its row.`;
}

// The Add a light window: pick what kind of light, then fill in what that kind needs, then done.
const ADD_KINDS = {
  govee: { title: "Govee light", ip: true,
    help: "Switch on <b>LAN Control</b> for the light in the Govee Home app first. Then scan for it, or type its IP." },
  wled: { title: "WLED strip", ip: true,
    help: "Scan for it, or type its IP (it's on the WLED app's <b>Info</b> page). Its name and LEDs are filled in for you, and any segments you've set up in WLED become its <b>parts</b>." },
  ddp: { title: "Pixel controller (DDP)", ip: true, leds: true,
    help: "Falcon Player, ESPixelStick, ESPHome, Tasmota or an ESP32: turn on DDP in the controller's settings if it has a switch for it. Add each string separately; the next one on the same controller starts just after the last. A controller running several DDP instances on different ports takes its port after the IP, like 192.168.1.50:4049." },
  e131: { title: "Pixel controller (E1.31)", ip: true, leds: true,
    help: "Set the controller to take E1.31 (sACN) as <b>unicast</b>. Add each string separately; the next one starts just after the last, and you can change its <b>universe</b> and <b>channel</b> in its row." },
  ha: { title: "Home Assistant light or switch", entity: true,
    help: "Lights take the show's colour. Switches, such as a smart plug on an inflatable, turn on when the show is bright there. Both go back as they were afterwards. Pick as many as you like." },
  twinkly: { title: "Twinkly (experimental)", ip: true,
    help: "Type the light's IP (it's in the Twinkly app under <b>Device settings</b>). Twinkly support hasn't been tried on a real light yet, so press <b>Test</b> once it's added." },
  plan: { title: "Plan a light", plan: true, help: "" },
};
const addFlow = { kind: null };

function addStep(step) {
  const dlg = $("add-dialog");
  for (const sec of dlg.querySelectorAll("[data-step]")) sec.hidden = sec.dataset.step !== step;
  const k = ADD_KINDS[addFlow.kind];
  $("add-title").textContent = step === "kind" ? "Add a light" : k.title;
  $("add-steps").textContent = `Step ${{ kind: 1, details: 2, done: 3 }[step]} of 3`;
  dlg.querySelector('[data-add="back"]').hidden = step !== "details";
  $("add-cancel").hidden = step === "done";
  $("add-go").hidden = step !== "details";
  dlg.querySelector('[data-add="again"]').hidden = step !== "done";
  $("add-finish").hidden = step !== "done";
  $("add-error").hidden = true;
  if (step !== "details") return;
  $("add-help").innerHTML = k.help;
  $("add-scan").hidden = !["govee", "wled"].includes(addFlow.kind);
  $("add-ip-field").hidden = !k.ip;
  $("add-leds-field").hidden = !k.leds;
  $("add-entity-field").hidden = !k.entity;
  $("add-plan-fields").hidden = !k.plan;
  $("add-go").textContent = addFlow.kind === "plan" ? "Add planned light" : "Add";
  $("scan-results").replaceChildren();
  if (k.entity) openHaPick();
  if (k.plan) planKindChanged();
  const first = k.plan ? $("plan-kind") : k.entity ? $("ha-find") : $("add-ip");
  setTimeout(() => first.focus(), 0);
}

function openAddLight() {
  addFlow.kind = null;
  for (const id of ["add-ip", "plan-name", "plan-model"]) $(id).value = "";
  $("plan-kind").value = "wled";
  $("plan-segments").value = 15;
  $("plan-segments").max = 255;
  $("plan-info").replaceChildren();
  addStep("kind");
  $("add-dialog").showModal();
}

async function addLightNow() {
  const k = ADD_KINDS[addFlow.kind], ip = $("add-ip").value.trim();
  const go = $("add-go");
  $("add-error").hidden = true;
  try {
    if (k.ip && !ipOk(ip, addFlow.kind))
      throw new Error(addFlow.kind === "ddp" ? "Type the controller's IP address, like 192.168.1.50 or 192.168.1.50:4048"
                                             : "Type the light's IP address, like 192.168.1.50");
    go.disabled = true;
    go.textContent = "Adding…";
    const said = await {
      govee: () => addDevice({ id: ip, ip, sku: "" }),
      wled: () => addWled(ip),
      ddp: () => addController(ip, Number($("add-leds").value), "ddp"),
      e131: () => addController(ip, Number($("add-leds").value), "e131"),
      ha: () => addHaLights([...haPick.picked]),
      twinkly: () => addTwinkly(ip),
      plan: () => addPlanned(),
    }[addFlow.kind]();
    if (!said) return; // cancelled part-way (a WLED's segments: parts or lights?)
    $("add-done").textContent = said;
    addStep("done");
  } catch (e) {
    $("add-error").textContent = e.message;
    $("add-error").hidden = false;
  } finally {
    go.disabled = false;
    go.textContent = addFlow.kind === "plan" ? "Add planned light" : "Add";
    if (addFlow.kind === "ha") haPicked();
  }
}

function planModelChanged() {
  const typed = TYPED_KINDS[skuOf($("plan-model").value)];
  if (typed) {
    $("plan-model").value = "";
    $("plan-kind").value = typed;
    planKindChanged();
    return;
  }
  const m = app.models[skuOf($("plan-model").value)];
  const info = $("plan-info");
  info.replaceChildren();
  $("plan-segments").max = 255;
  if (!m) return;
  if (!$("plan-name").value) $("plan-name").value = m.name.replace(/^Govee\s+/, "");
  const light = newLight(m, {});
  $("plan-segments").max = LONG_PROTOCOLS.includes(light.protocol) ? 1000 : 255;
  if (m.segments) $("plan-segments").value = m.segments;
  info.append(modelBadge(m.sku), m.segments
    ? ` Starts on ${PROTOCOLS[light.protocol]} with ${m.segments} segments.`
    : " Govee doesn't publish segment counts, so 15 is a guess: check it with Test when it arrives.");
  if (m.note) info.append(` ${m.note}`);
}

function button(label, onclick, cls = "") {
  const b = document.createElement("button");
  b.textContent = label;
  b.className = cls;
  b.addEventListener("click", onclick);
  return b;
}

// A button that opens a window to choose something (an effect, a palette): it shows what's chosen,
// then "Change…", so it never looks like a drop-down list. `what` names it for screen readers.
function pickerButton(shown, onclick, what) {
  const b = button("", onclick, "picker-button");
  b.setAttribute("aria-haspopup", "dialog");
  const name = document.createElement("span");
  name.className = "picker-name";
  name.textContent = shown;
  const change = document.createElement("span");
  change.className = "picker-change";
  change.textContent = "Change…";
  b.append(name, change);
  b.setAttribute("aria-label", `${what}: ${shown}. Change`);
  return b;
}

function addDevice(found) {
  if (app.devices[found.id] || app.deviceList.some((d) => d.ip && d.ip === found.ip)) throw new Nudge(`${found.ip} is already on the list`);
  const name = `${found.sku || "Govee"} ${found.ip.split(".").pop()}`;
  app.deviceList.push(newLight(app.models[skuOf(found.sku)], { id: found.id, name, ip: found.ip, sku: found.sku || "" }));
  saveDevices();
  return `Added ${name}. Next, set its Segments with Find or Test.`;
}

async function scan() {
  const box = $("scan-results");
  box.textContent = "Scanning…";
  try {
    const found = await api("api/devices/scan", { method: "POST" });
    box.replaceChildren();
    if (!found.length) {
      box.innerHTML = `<p class="hint">No lights answered. Check <b>LAN Control</b> is on in the Govee Home app and
        that they're on the same network as HA-liday Show.</p>`;
      return;
    }
    for (const f of found) {
      const row = document.createElement("div");
      row.className = "scan-row";
      row.append(`${f.sku || "Govee"} at ${f.ip}`, modelBadge(f.sku));
      const known = app.devices[f.id] || app.deviceList.find((d) => d.ip === f.ip);
      if (known) { row.append(` (${known.name})`); box.append(row); continue; }
      row.append(button("Add", () => {
        try { addDevice(f); row.replaceChildren(`${f.sku || "Govee"} at ${f.ip} (added)`); } catch (e) { status(e.message, errorKind(e)); }
      }));
      const planned = app.deviceList.filter((d) => !d.ip && (d.kind || "govee") === "govee");
      if (planned.length) {
        const sel = document.createElement("select");
        for (const p of planned) sel.add(new Option(p.name, p.id));
        row.append(" or ", button("Link to", () => {
          const p = app.lights[sel.value];
          Object.assign(p, { ip: f.ip, sku: f.sku || p.sku });
          saveDevices();
          row.replaceChildren(`${f.sku || "Govee"} at ${f.ip} (${p.name})`);
        }), sel);
      }
      box.append(row);
    }
  } catch (e) { box.textContent = ""; status(`Scan failed: ${e.message}`, true); }
}

// WLED lights announce themselves on the network (server.py wled_scan); each found one can be added.
async function scanWled() {
  const box = $("scan-results");
  box.textContent = "Scanning…";
  try {
    const { found } = await api("api/wled/scan", { method: "POST" });
    box.replaceChildren();
    if (!found.length) {
      box.innerHTML = `<p class="hint">No WLED lights answered. Check they're switched on and on the same network as
        HA-liday Show.</p>`;
      return;
    }
    for (const f of found) {
      const row = document.createElement("div");
      row.className = "scan-row";
      const label = `${f.name} at ${f.ip}, ${f.leds} LEDs`;
      row.append(label);
      const known = app.deviceList.find((d) => d.ip === f.ip);
      const more = onlySegmentsAt(app.deviceList, f.ip);
      if (known && !more) { row.append(` (${known.name})`); box.append(row); continue; }
      if (more) row.append(` (${app.deviceList.filter((d) => d.ip === f.ip).map((d) => d.name).join(", ")})`);
      row.append(button(more ? "Add other segments" : "Add", async () => {
        try { if (await addWled(f.ip)) row.replaceChildren(`${label} (added)`); } catch (e) { status(e.message, errorKind(e)); }
      }));
      box.append(row);
    }
  } catch (e) { box.textContent = ""; status(`Scan failed: ${e.message}`, true); }
}

// preview -------------------------------------------------------------------
const preview = $("preview");
const pctx = preview.getContext("2d");
const ROW_H = 26, LABEL_W = 140;

let phonesOn = false; // the public page's Let visitors' phones join the show
function previewTracks() {
  const tracks = app.show.tracks.filter(playingDev);
  // Phones get a row while they join this show, even without a Phones lane: the house's main colour.
  if (!app.sceneId && !hasPhonesLane(app.show) && phonesJoin(app.show, phonesOn)) tracks.push({ device: PHONES, clips: [] });
  return tracks;
}

function layoutPreview() {
  const rows = Math.max(previewTracks().length, 1);
  const dpr = window.devicePixelRatio || 1;
  const w = preview.clientWidth || 600, h = rows * ROW_H;
  preview.style.height = `${h}px`;
  preview.width = Math.round(w * dpr);
  preview.height = Math.round(h * dpr);
  pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawPreview() {
  const w = preview.clientWidth;
  pctx.clearRect(0, 0, w, preview.height);
  const tracks = previewTracks();
  pctx.font = "12px system-ui, sans-serif";
  if (!tracks.length) {
    pctx.fillStyle = "#888";
    pctx.fillText("Add devices under Setup → Devices to see a preview here.", 4, 17);
    return;
  }
  const pos = housePositions(), composed = {};
  tracks.forEach((tr, row) => {
    const dev = app.devices[tr.device];
    // The phone's screen is one bar of its main colour here; the House panel's phone shows the picture.
    const rgb = dev.phones ? Uint8Array.from(mainColour([phoneScreenNow().frame])) : previewFrame(tr, dev, pos, composed);
    const n = dev.phones ? 1 : dev.segments;
    const cap = (dev.brightness ?? 100) / 100;
    if (cap < 1) for (let i = 0; i < rgb.length; i++) rgb[i] = Math.round(rgb[i] * cap);
    const y = row * ROW_H;
    pctx.fillStyle = "#aaa";
    pctx.fillText(dev.name, 4, y + 17, LABEL_W - 10);
    const bw = (w - LABEL_W) / n;
    for (let i = 0; i < n; i++) {
      pctx.fillStyle = `rgb(${rgb[i * 3]},${rgb[i * 3 + 1]},${rgb[i * 3 + 2]})`;
      pctx.fillRect(LABEL_W + i * bw + 1, y + 3, Math.max(bw - 2, 1), ROW_H - 6);
    }
  });
}

new ResizeObserver(layoutPreview).observe(preview);

// house view ------------------------------------------------------------------
const house = new House({
  api, status,
  frameFor(dev) {
    if (!dev.parent) return shownFrame(dev, housePositions());
    return gatherPart(shownFrame(app.lights[dev.parent], housePositions()), app.lights[dev.parent], dev.part);
  },
});
house.hiddenLights = new Set(prefs.get("house.hiddenLights", []));

// Scenes (sceneeditor.js): the Scene editor and Your scenes.
const sceneEd = new SceneEditor({
  api, status, house, asShown, prefs,
  lights: () => app.deviceList || [], devices: () => app.devices || {}, lightsKey: () => lightsKey(),
  palettes: () => allPalettes(), paletteChoices: () => paletteChoices(), askYes, presetsFor: (effect) => presetsFor(effect), afterList: (box) => foldLibraryList("scenes", box),
  positions: () => housePositionsAll(), groups: () => app.groups, editAdvanced: (id) => openSceneInEditor(id),
  picturesReady: () => picturesReady, onPlan: () => onPlan(),
  scheduleLink: (id) => scheduleLink("scene", id), scheduleLine: (id) => (entriesFor(scheduleState.entries || [], "scene", id).length
    ? scheduleLine(scheduleState.entries, "scene", id, scheduleState) : ""),
  chooseEffect: (opts) => chooseEffect({ groups: [[null, false]], ...opts }), wledPicker, chooseWledEffect,
  palettePicker: (name, onPick, opts) => palettePicker(name, onPick, { none: PALETTE_NONE, ...opts }),
  paletteStep: (ui, st, name, onPick) => drawPaletteStep(ui, st, name, "Each light starts on a warm white", onPick),
  paletteHome: (name) => paletteHome(name),
  radioRows: (...a) => nsRadioRows(...a),
  firstPalette: () => (seasonalPalette() || allPalettes().find((p) => p.name === app.colourPalette) || PRESET_PALETTES[0]).name,
  placeNew: (id) => placeNew("scenes", id), placeBeside: (from, id) => placeBeside("scenes", from, id),
  opened: () => { app.sceneChosen = true; showView("scene"); },
  closed: () => { app.sceneChosen = false; showView("scene"); },
});

// The House lane: its clips, and where each light's segments sit for them.
const houseClips = () => app.show.tracks.find((t) => t.device === HOUSE)?.clips || [];
const isHouse = (i) => app.show.tracks[i]?.device === HOUSE;
// A group lane plays its clips across a light group (see planGroups): House effects by where its
// lights are on the photo, light effects along them as one strip.
const groupById = (device) => app.groups.find((g) => GROUP + g.id === device) || null;
const isGroup = (i) => isGroupTrack(app.show.tracks[i]?.device);
const isLane = (i) => isHouse(i) || isGroup(i);
app.groupFor = groupById; // for the timeline's lane names
const trackKind = (i) => (isHouse(i) ? "house" : isGroup(i) ? "group" : "light");
// House effects go on the House lane and group lanes; light effects everywhere but the House lane.
const laneKind = (i) => (isGroup(i) ? "group" : isHouse(i) ? "house" : app.show.tracks[i]?.device === PHONES ? "phones"
  : gridOf(playingDev(app.show.tracks[i])) || shapeOf(playingDev(app.show.tracks[i])) ? "matrix" : "light");
// Scene-only effects (WLED's own, Live music): only in a scene, on a whole light (no parts; a WLED
// for WLED's own), as the one clip on its lane, all the way round.
// A whole light (no parts) for scene-only effects; WLED's own effect also takes a split WLED's own lane,
// and the lane of a part that's one of its WLED segments.
const sceneLight = (d, fx) => !!d && (fx?.wledOwn ? d.kind === "wled" && (!d.parent || wledSegmentPart(d, d.part))
  : !d.parent && !d.light && !d.parts?.length);
const wholeLane = (effect, i) => !!app.sceneId && sceneLight(playingDev(app.show.tracks[i] || {}), EFFECTS[effect]);
const onWholeLoop = (i) => !!app.show.tracks[i]?.clips.some((c) => EFFECTS[c.effect]?.wholeLoop);
const fitsTrack = (effect, i) => (EFFECTS[effect]?.wholeLoop ? wholeLane(effect, i)
  : !onWholeLoop(i) && laneTakes(effect, EFFECTS[effect], laneKind(i)));
const isTree = (id) => house.styles[id]?.style === "tree";
const onTree = (i) => isTree(app.show.tracks[i]?.device);
// A copy of a clip from track `from` as it goes on track `to`, or null if that lane can't take it.
const clipOnto = (c, from, to) => (!fitsTrack(c.effect, to) || (EFFECTS[c.effect]?.wholeLoop && onWholeLoop(to)) ? null
  : clipForLane(clone(c), EFFECTS[c.effect], { lane: laneKind(to), tree: onTree(to), fromMatrix: laneKind(from) === "matrix" }));
// The group lanes as they play, for composeLight; pass the house positions when there are any.
// Made once per animation frame or so, so the lights in a preview share each group's strip.
const plansMemo = { at: -Infinity, pos: null, plans: [] };
const groupPlans = (pos = {}) => {
  const now = performance.now();
  if (now - plansMemo.at > 12 || plansMemo.pos !== pos) {
    Object.assign(plansMemo, { at: now, pos, plans: planGroups(app.groups, app.deviceList, (id) => app.show.tracks.find((t) => t.device === id), pos) });
  }
  return plansMemo.plans;
};
// Group lanes need the house photo's positions for their House effects too.
const groupsUseHouse = (show = app.show) => (show.tracks || []).some((t) => isGroupTrack(t.device) && t.clips.some((c) => EFFECTS[c.effect]?.house));

// Whether clips suit their lights (compat.js). A long show on a slow light takes a while to
// check, so the timeline and effect chooser get theirs in the background (pass `then`), and every
// answer is remembered until the clip or the light changes. Nothing is saved with the show.
const ALLOW_UNFIT = "allowUnfit";
const allowUnfit = () => prefs.get(ALLOW_UNFIT, false);
const fitMemo = new Map(), fitJobs = new Map();
let fitTimer = null;

function fitContext(i) {
  if (isGroup(i)) return { dev: null, opts: {} };
  if (!isHouse(i)) return { dev: app.devices[app.show.tracks[i]?.device], opts: {} };
  const pos = housePositionsAll();
  const lights = houseLights().map((d) => ({ name: d.name, placed: !!pos[d.id], positions: pos[d.id] || null,
    device: { protocol: d.protocol, segments: d.segments } }));
  return { dev: null, opts: { house: { lights } } };
}

// A short stand-in for the House lane's lights in a remembered fit: their settings, and a sum over
// their traced positions, so retracing a light checks again without keying on every point.
function houseKey(house) {
  return house?.lights.map((l) => {
    let sum = 0;
    for (const q of l.positions || []) if (q) sum += q[0] * 7 + q[1] * 13;
    return [l.name, l.placed, l.device.protocol, l.positions?.length || 0, Math.round(sum * 1000)];
  });
}

function remember(key, fit) {
  if (fitMemo.size > 5000) fitMemo.clear();
  fitMemo.set(key, fit);
  return fit;
}

// The fit of `clip` on `dev`: worked out now, or with `then`, null and then(fit) once it's ready.
function fitFor(clip, dev, opts = {}, then = null) {
  const { start, end, ...rest } = clip;
  const key = JSON.stringify([rest, end - start, dev && [dev.protocol, dev.segments, linked(dev), dev.sku || ""], houseKey(opts.house)]);
  if (fitMemo.has(key)) return fitMemo.get(key);
  if (!then) return remember(key, clipFit(clip, dev, opts));
  const copy = { ...clip };
  const job = fitJobs.get(key) || { run: () => clipFit(copy, dev, opts), then: [] };
  job.then.push(then);
  fitJobs.set(key, job);
  fitTimer ??= setTimeout(runFits, 0);
  return null;
}

function runFits() {
  const until = performance.now() + 12;
  for (const [key, job] of fitJobs) {
    fitJobs.delete(key);
    const fit = remember(key, job.run());
    for (const then of job.then) then(fit);
    if (performance.now() > until) break;
  }
  fitTimer = fitJobs.size ? setTimeout(runFits, 0) : null;
}

const clipFitOn = (clip, i, then = null) => {
  const { dev, opts } = fitContext(i);
  return fitFor(clip, dev, opts, then);
};

// The fit of an effect added to several tracks at once: it won't work only if it won't work on any of
// them, and is limited where it's left off some.
function fitAcross(clip, tracks, then = null) {
  const ts = tracks.filter((t) => fitsTrack(clip.effect, t));
  const fits = ts.map(() => null);
  const combine = () => {
    if (ts.length <= 1) return fits[0] || { level: "ok", reasons: [] };
    const no = ts.filter((_, k) => fits[k].level === "no");
    if (no.length === ts.length) return { level: "no", reasons: [`Won't work on any of these lights. ${fits[0].reasons[0]}`] };
    if (no.length) return { level: "limited", reasons: [`Won't work on ${no.map(trackName).join(", ")}, so it's left off.`] };
    const w = worst(fits);
    return w.level === "ok" ? w : { level: w.level, reasons: [`On ${trackName(ts[fits.indexOf(w)])}: ${w.reasons[0]}`] };
  };
  let left = ts.length;
  ts.forEach((t, k) => {
    const fit = clipFitOn(clip, t, then && ((f) => { fits[k] = f; if (--left === 0) then(combine()); }));
    if (fit) { fits[k] = fit; left--; }
  });
  return left ? null : combine();
}

const unfit = (clip, i) => !allowUnfit() && clipFitOn(clip, i).level === "no";
const fitText = (fit) => `⚠ ${fit.level === "no" ? "Won't work here. " : ""}${fit.reasons.join(" ")}`;

// The physical light a track plays on, and a note if its realtime mode doesn't reach all of it.
function trackNote(dev) {
  if (dev?.phones) return null;
  const light = dev && (dev.light || app.lights[dev.parent] || dev);
  return light ? reachNote(light, app.models[skuOf(light.sku)]) : null;
}

let fitRedraw = false;
const redrawForFits = () => {
  if (fitRedraw) return;
  fitRedraw = true;
  requestAnimationFrame(() => { fitRedraw = false; timeline.draw(); });
};
// While a clip is resized its new length is still being checked, so it keeps its last mark meanwhile.
const lastFit = new WeakMap();
app.clipFit = (clip, i) => {
  const fit = clipFitOn(clip, i, redrawForFits);
  if (fit) lastFit.set(clip, fit);
  return fit || lastFit.get(clip) || null;
};
// A lane's warning: a prop packed away, or kept in this show for its effects though it's not in the
// show's season; otherwise anything about what the light can show.
app.trackNote = (dev) => {
  const light = dev && (dev.light || app.lights[dev.parent] || app.lights[dev.id]);
  if (light && isAway(light)) return "Packed away";
  if (light && !inSeason(light, app.show.season, app.seasons)) return "Not in this season";
  return trackNote(dev)?.short || null;
};

function housePositions() {
  return houseClips().length || groupsUseHouse() ? housePositionsAll() : {};
}
// The same for any saved show, so a show saved in the background (or checked by show health) gets the
// same bake note as when it's saved from the editor.
const housePositionsFor = (show) => ((show.tracks || []).some((t) => t.device === HOUSE && t.clips?.length) || groupsUseHouse(show)
  ? housePositionsAll() : {});

// Worked out at most every 100 ms: the preview, House panel and every light's frame share it.
const posMemo = { at: -Infinity, value: {} };
function housePositionsAll() {
  const now = performance.now();
  if (now - posMemo.at > 100) {
    house.devices = houseLights();
    const value = house.positions();
    // A part sits on its slice of the light's traced path.
    for (const d of app.deviceList) {
      for (const p of d.parts || []) if (value[d.id]) value[partId(d, p)] = pickPart(value[d.id], d, p);
    }
    Object.assign(posMemo, { at: now, value });
  }
  return posMemo.value;
}

// A light's colours at `time`: its own clips, then its groups' and the House lane's over them.
function lightFrame(tr, dev, time, pos) {
  if (!dev.parent && app.lights[dev.id]) return physicalFrame(app.lights[dev.id], time, pos);
  const rgb = renderTrack(tr.clips, time, dev.segments);
  if (pos[dev.id]) applyHouse(houseClips(), time, pos[dev.id], rgb);
  return dim(rgb, showLevel(app.show, dev.parent || dev.id));
}

// A whole physical light's colours, as the show plays it.
function physicalFrame(light, time, pos) {
  return dim(composeLight(light, (id) => app.show.tracks.find((t) => t.device === id), time, pos, houseClips(), undefined,
    groupPlans(pos)), showLevel(app.show, light.id));
}

// What a physical light shows now: stepped (and on Whole light, one colour) as on the real light.
const shownFrame = (light, pos) => asShown(light, app.time, (t) => physicalFrame(light, t, pos));

// What a preview row shows: for a split light and its parts, their share of what the light
// actually plays (so a part's clip shows over the whole light's). `composed` caches per light.
function previewFrame(tr, dev, pos, composed) {
  const light = dev.light || app.lights[dev.parent];
  if (!light) return asShown(dev, app.time, (t) => lightFrame(tr, dev, t, pos));
  const full = composed[light.id] ??= shownFrame(light, pos);
  if (dev.parent) return gatherPart(full, light, dev.part);
  return joinParts(light, full);
}

function drawHouse() {
  house.devices = houseLights();
  const panel = $("house");
  if (panel.closest(".panel").offsetParent) {
    house.drawPanel(panel, $("house-hint"));
    drawPhoneTile();
  }
  if (!$("view-house").hidden) house.drawSetup($("house-setup"));
}

// The phone in the corner of the House panel: what visitors' phones show now (phones.js), worked out
// as the bake does, from the same moment ten times a second. Shown while phones join this show or it
// has a Phones lane; clicking it folds it away.
function drawPhoneTile() {
  const tile = $("phone-tile");
  const want = !app.sceneId && (phonesJoin(app.show, phonesOn) || hasPhonesLane(app.show));
  tile.hidden = !want;
  if (!want) return;
  const folded = prefs.get("phoneTile.folded", false);
  tile.classList.toggle("folded", folded);
  tile.setAttribute("aria-expanded", String(!folded));
  if (folded) return;
  drawPhoneView(tile.querySelector(".phone-screen"), phoneScreenNow());
}

// The lights' frames at `t`, for the house's main colour.
const lightFramesAt = (t, pos = housePositions()) => lightsInShow(app.show, app.devices).filter((id) => app.lights[id])
  .map((id) => physicalFrame(app.lights[id], t, pos));

// A phone's screen at the playhead, as phones draw it: the Phones lane (with the house's main colour
// as phones get it, ten times a second), or without one, the house's main colour all over.
// Worked out once a moment: the Preview row and the House panel's phone both ask.
let phoneShown = { time: NaN, edits: -1, show: null, frame: null };
function phoneScreenNow() {
  const was = phoneShown;
  if (was.time === app.time && was.edits === app.edits && was.show === app.show && was.on === phonesOn) return was.frame;
  phoneShown = { time: app.time, edits: app.edits, show: app.show, on: phonesOn, frame: phoneScreenAt() };
  return phoneShown.frame;
}

function phoneScreenAt() {
  const lane = app.show.tracks.find((tr) => tr.device === PHONES), n = PHONE_GRID.w * PHONE_GRID.h;
  if (!lane) {
    const [r, g, b] = phoneNow(), out = new Uint8Array(n * 3);
    for (let i = 0; i < n; i++) out.set([r, g, b], i * 3);
    return { frame: out, w: PHONE_GRID.w, h: PHONE_GRID.h };
  }
  const t = Math.floor(app.time * PHONE_FPS + 1e-6) / PHONE_FPS;
  const main = laneUsesHouse(lane) ? mainColour(lightFramesAt(t)) : null;
  loadPhoneCopies(lane.clips);
  return phoneView(lane.clips, app.time, main, showLevel(app.show, PHONES));
}

// What phones show at the playhead, taken at the same moments as the bake (ten a second).
function phoneNow() {
  const t = Math.floor(app.time * PHONE_FPS + 1e-6) / PHONE_FPS, pos = housePositions();
  const lane = app.show.tracks.find((tr) => tr.device === PHONES);
  const frames = lane && !laneUsesHouse(lane) ? [] : lightFramesAt(t, pos);
  return phoneColourAt(app.show, t, frames);
}

// The stretch picked on the photo, if it's on light `d`: in view, or out of view with how many
// bulbs it holds.
function houseStretchEditor(d) {
  const st = house.active ? null : house.pickedStretch();
  if (st?.id !== d.id) return null;
  const hidden = st.hidden != null;
  const box = document.createElement("div");
  box.className = "house-stretch row";
  const label = document.createElement("span");
  label.textContent = `Stretch from point ${st.i} to ${st.i + 1}:`;
  const pick = (text, on, title, fn) => {
    const b = button(text, fn, on ? "primary" : "");
    b.title = title;
    return b;
  };
  box.append(label,
    pick("In view", !hidden, "Bulbs on this stretch can be seen from the photo", () => {
      house.setHidden(null); renderHouseLights();
    }),
    pick("Out of view", hidden, "This stretch runs where the photo can't see, such as round the back of the house, or is an extension lead", () => {
      house.setHidden(hidden ? st.hidden : 0); renderHouseLights();
    }));
  if (hidden) {
    const n = document.createElement("input");
    n.type = "number";
    n.min = "0";
    n.max = "2000";
    n.value = st.hidden;
    n.title = "0 for an extension lead";
    n.addEventListener("change", () => { house.setHidden(Number(n.value)); renderHouseLights(); });
    const l = document.createElement("label");
    l.append("Bulbs on it ", n);
    box.append(l);
  }
  box.append(button("✕", () => { house.stretch = null; renderHouseLights(); }, "ghost"));
  return box;
}

// The segment number picked on the photo: light that segment on the real light to see where it
// is, and unpin it. Dragging the number along the line pins it (see House.pinBulbs).
function houseSegmentEditor(d) {
  const pick = house.active ? null : house.pinPick;
  if (pick?.id !== d.id || gridOf(app.lights[d.id] || d)) return null; // a matrix has no LED numbers to pin
  const light = app.lights[d.parent || d.id];
  const num = pick.s + (d.from || 1); // counted on the whole light, in show order
  const pinned = house.pins[d.id]?.[pick.s] != null;
  const box = document.createElement("div");
  box.className = "house-stretch row";
  const label = document.createElement("span");
  label.textContent = `${unitWord(light, 1).replace(/^s/, "S")} ${num}${pinned ? " (pinned)" : ""}`;
  const lightIt = button("Light it", async () => {
    // Find segments lights one segment, counted from the light's own first one.
    const segment = light.reverse ? light.segments + 1 - num : num;
    try {
      await api("api/devices/probe", { method: "POST", json: { ...light, segment } });
      status(`${unitWord(light, 1).replace(/^s/, "S")} ${num} of ${light.name} is lit white. Drag its number to where it is.`);
    } catch (e) { status(`Couldn't light it: ${e.message}`, true); }
  }, "primary");
  lightIt.title = "Light just this segment on the real light, white, so you can see where it is";
  lightIt.disabled = !linked(light) || light.protocol === "whole";
  const stop = button("Stop", async () => {
    try { await api("api/devices/probe", { method: "POST", json: { ...light, segment: 0 } }); } catch { /* it lets go by itself */ }
  }, "ghost");
  stop.disabled = !linked(light);
  box.append(label, lightIt, stop);
  if (pinned) box.append(button("Unpin", () => { house.unpin(d.id, pick.s); renderHouseLights(); }, "ghost"));
  box.append(button("✕", () => { house.pinPick = null; renderHouseLights(); }, "ghost"));
  return box;
}

// Line, Icicle (how many drops and how far the longest hangs) or Spots (how wide the beams are), and
// for a matrix, Panel (its four corners).
function houseStyleControls(d) {
  const style = house.styles[d.id];
  const grid = gridOf(app.lights[d.id] || d), shape = shapeOf(app.lights[d.id] || d);
  const sel = document.createElement("select");
  sel.title = "How the light looks on the photo";
  sel.innerHTML = `<option value="line">Line</option><option value="icicle">Icicle</option>
    <option value="arches">Arches</option><option value="spots">Spots</option>${grid ? `<option value="panel">Panel</option><option value="tree">Mega-tree</option>` : ""}${shape ? `<option value="shape">Its shape</option>` : ""}`;
  sel.value = style?.style || "line";
  sel.addEventListener("change", () => {
    const need = SHAPE_POINTS[sel.value];
    if (need && house.paths[d.id]?.length !== need) {
      const photo = house.photo, aspect = photo?.naturalWidth && photo.naturalHeight ? photo.naturalWidth / photo.naturalHeight : 1.6;
      house.paths[d.id] = sel.value === "tree" ? defaultTree(aspect) : defaultPanel(grid || shape, aspect);
      delete house.pins[d.id];
    }
    house.setStyle(d.id, {
      panel: { style: "panel" },
      tree: { style: "tree" },
      shape: { style: "shape" },
      icicle: { style: "icicle", drops: defaultDrops(d), length: 0.06 },
      arches: { style: "arches", arches: 4, height: 0.08, down: false },
      spots: { style: "spots", beam: 0.5, aims: [] },
    }[sel.value] || null);
    house.stretch = null;
    renderHouseLights();
  });
  const l0 = document.createElement("label");
  l0.className = "row";
  l0.append("Style ", sel);
  if (!style) return [l0];
  if (style.style === "shape") {
    return shape ? [l0, hint("Drag its four corners to the prop's box on the photo.")]
      : [l0, hint("This only fits a shaped prop. Pick its shape for this light under Setup → Devices.")];
  }
  if (style.style === "panel" || style.style === "tree") {
    if (!grid) return [l0, hint("This only fits a matrix. Turn on Matrix for this light under Setup → Devices.")];
    if (style.style === "tree") {
      // Strings all the way round the pole: the back half drawn faint, behind, so a spin goes round.
      const round = document.createElement("input");
      round.type = "checkbox";
      round.checked = style.round === true;
      round.addEventListener("change", () => {
        house.setStyle(d.id, round.checked ? { style: "tree", round: true } : { style: "tree" });
        renderHouseLights();
      });
      const l1 = document.createElement("label");
      l1.className = "row";
      l1.title = "Tick if the strings go right round the pole: the half at the back is drawn faint, behind the front";
      l1.append(round, " Goes all the way round");
      return [l0, l1, hint("Drag the white point to the top of the tree and the other two to the ends of its base. Each column is a string. "
        + "Effects you add to it start out running down each column." + (round.checked ? " The first half of the strings runs left to right across the front, the rest back round behind." : ""))];
    }
    return [l0, hint(style.style === "tree"
      ? "Drag the white point to the top of the tree and the other two to the ends of its base. Each column is a string. Effects you add to it start out running down each column."
      : "Drag the four corners onto the panel's corners. The white one is its top left.")];
  }
  if (style.style === "arches") {
    // How many arches, how high, and whether they stand up from the line or hang down from it.
    const count = document.createElement("input");
    Object.assign(count, { type: "number", min: "1", max: "100", value: style.arches, title: "How many arches the light makes" });
    count.addEventListener("change", () => {
      house.setStyle(d.id, { ...style, arches: Math.min(Math.max(Math.round(Number(count.value)) || 1, 1), 100) });
      renderHouseLights();
    });
    const height = document.createElement("input");
    Object.assign(height, { type: "range", min: "0.01", max: "0.4", step: "0.005", value: style.height, title: "How high each arch is on the photo" });
    height.addEventListener("input", () => { style.height = Number(height.value); house.setStyle(d.id, style); });
    const way = document.createElement("select");
    way.innerHTML = `<option value="up">Up</option><option value="down">Down</option>`;
    way.value = style.down ? "down" : "up";
    way.title = "Whether the arches stand up from the line you traced or hang down from it";
    way.addEventListener("change", () => { house.setStyle(d.id, { ...style, down: way.value === "down" }); renderHouseLights(); });
    const row = (label, el) => { const l = document.createElement("label"); l.className = "row"; l.append(label, el); return l; };
    return [l0, row("Arches ", count), row("Height ", height), row("Curve ", way),
      hint("Trace the line the arches stand on (or hang from), from the end with the plug."
        + (grid ? " Its LEDs run along the arches in the wiring order set for the matrix under Setup → Devices." : ""))];
  }
  if (style.style === "spots") {
    const beam = document.createElement("input");
    beam.type = "range";
    beam.min = "0.1";
    beam.max = "1.5";
    beam.step = "0.05";
    beam.value = style.beam;
    beam.title = "How wide each spotlight's beam is";
    beam.addEventListener("input", () => { style.beam = Number(beam.value); house.setStyle(d.id, style); });
    const l1 = document.createElement("label");
    l1.className = "row";
    l1.append("Beam ", beam);
    return [l0, l1];
  }
  const drops = document.createElement("input");
  drops.type = "number";
  drops.min = "1";
  drops.max = "2000";
  drops.value = style.drops;
  drops.title = "How many drops hang from the light";
  drops.addEventListener("change", () => {
    house.setStyle(d.id, { ...style, drops: Math.min(Math.max(Math.round(Number(drops.value)) || 1, 1), 2000) });
    renderHouseLights();
  });
  const length = document.createElement("input");
  length.type = "range";
  length.min = "0.01";
  length.max = "0.3";
  length.step = "0.005";
  length.value = style.length;
  length.title = "How far the longest drop hangs on the photo";
  length.addEventListener("input", () => { style.length = Number(length.value); house.setStyle(d.id, style); });
  const l1 = document.createElement("label");
  l1.className = "row";
  l1.append("Drops ", drops);
  const l2 = document.createElement("label");
  l2.className = "row";
  l2.append("Length ", length);
  return [l0, l1, l2];
}

function hint(text) {
  const el = document.createElement("span");
  el.className = "hint";
  el.textContent = text;
  return el;
}

// The House tab's sidebar: a card per light. The selected light (or the one being traced) is
// highlighted on the photo and shows its settings; the rest stay one line each.
// A split light's parts are listed under its name.
function withLightHeader(d, card) {
  if (!d.parent || d.partIndex !== 0) return [card];
  const head = document.createElement("div");
  head.className = "house-light-head";
  head.textContent = app.lights[d.parent].name;
  return [head, card];
}

// What gets traced on the House tab: each light, or each part of a split light. A split light
// traced whole before it was split stays whole until its trace is split into parts.
function houseLights() {
  return app.deviceList.flatMap((d) => (d.parts?.length && !gridOf(d) && !house.paths[d.id]?.length
    ? d.parts.map((p) => app.devices[partId(d, p)]) : [d]));
}

function renderHouseLights() {
  $("house-remove").hidden = !house.photo || house.sample;
  $("house-dim").value = house.dim;
  const box = $("house-lights");
  if (!house.photo) {
    box.innerHTML = `<p class="hint">Upload a photo of your house to start.</p>`;
    return;
  }
  const intro = house.sample ? [sampleHouseCard()] : [];
  if (!app.deviceList.length) {
    box.replaceChildren(...intro, Object.assign(document.createElement("p"), { className: "hint",
      innerHTML: "Add your lights under <b>Setup → Devices</b> first." }));
    return;
  }
  const current = house.active || house.selected;
  box.replaceChildren(...intro, ...houseLights().flatMap((d) => {
    const card = document.createElement("div");
    const open = current === d.id;
    card.className = `house-card${open ? " selected" : ""}${d.parent ? " house-part" : ""}`;
    const pts = house.paths[d.id]?.length || 0;
    const head = document.createElement("div");
    head.className = "house-card-head";
    const name = document.createElement("b");
    name.textContent = d.parent ? d.partName : d.name;
    if (d.parent) {
      const sw = document.createElement("span");
      sw.className = "part-swatch";
      sw.style.background = `rgb(${partRgb(d.partIndex).join()})`;
      head.append(sw);
    }
    const state = document.createElement("span");
    state.className = "hint";
    const hidden = house.hiddenLights.has(d.id);
    state.textContent = house.active === d.id ? "Tracing…" : !pts ? "Not traced" : hidden ? "Hidden"
      : { icicle: "Icicle", arches: "Arches", spots: `${pts} spots` }[house.styles[d.id]?.style] || "Traced";
    // Hiding a light on the photo gets at one traced underneath it. Only the House tab's photo
    // hides it; the House panel and the show are unchanged.
    const eye = button(hidden ? "🙈" : "👁", (e) => {
      e.stopPropagation();
      if (hidden) house.hiddenLights.delete(d.id); else house.hiddenLights.add(d.id);
      prefs.set("house.hiddenLights", [...house.hiddenLights]);
      if (!hidden && house.stretch?.id === d.id) house.stretch = null;
      renderHouseLights();
    }, `ghost small house-eye${hidden ? " off" : ""}`);
    eye.title = hidden ? `Show ${d.name} on the photo` : `Hide ${d.name} on the photo, to get at a light under it`;
    eye.disabled = !pts;
    head.append(name, state, eye);
    card.append(head);
    if (!open) {
      card.title = "Select this light";
      card.addEventListener("click", () => {
        if (house.active) return;
        house.selected = d.id;
        house.stretch = null;
        renderHouseLights();
      });
      return withLightHeader(d, card);
    }
    const actions = document.createElement("div");
    actions.className = "row";
    if (house.active === d.id) {
      actions.append(button("Done", () => { house.active = null; renderHouseLights(); }, "primary"));
    } else {
      actions.append(button(pts ? "Retrace" : "Trace", async () => {
        if (pts && !(await askYes(`Trace ${d.name} again from the start?`, { yes: "Trace again" }))) return;
        delete house.paths[d.id];
        delete house.pins[d.id];
        if (house.styles[d.id]?.aims) house.styles[d.id].aims = [];
        house.active = house.selected = d.id;
        house.stretch = null;
        house.save();
        renderHouseLights();
      }, pts ? "" : "primary"));
    }
    if (pts) {
      actions.append(button("Clear", async () => {
        if (!(await askYes(`Remove ${d.name} from the photo?`, { yes: "Remove", danger: true }))) return;
        delete house.paths[d.id];
        delete house.pins[d.id];
        if (house.active === d.id) house.active = null;
        house.stretch = null;
        house.save();
        renderHouseLights();
      }, "ghost"));
    }
    // Traced whole before it was split: one click gives each part its own trace where it already is.
    if (d.parts?.length && pts && house.styles[d.id]?.style !== "spots" && !gridOf(d)) { // a matrix's parts stay on its shape
      const split = button("Split trace into parts", () => {
        house.splitTrace(d);
        house.selected = partId(d, d.parts[0]);
        house.stretch = null;
        renderHouseLights();
      }, "primary");
      split.title = "Give each part its own line, starting where it is now, so you can move the parts on their own";
      actions.append(split);
    }
    card.append(actions, ...houseStyleControls(d));
    const stretch = houseStretchEditor(d) || houseSegmentEditor(d);
    if (stretch) card.append(stretch);
    else if (house.active === d.id && house.styles[d.id]?.style === "spots") {
      card.append(hint("Click where each spotlight sits, starting nearest the plug."));
    } else if (pts && !house.active && house.styles[d.id]?.style === "spots") {
      card.append(hint("Drag a spot's round handle to aim it."));
    } else if (house.active === d.id && house.styles[d.id]?.style === "panel") {
      card.append(hint("Click the panel's four corners, starting at its top left and going round."));
    } else if (house.active === d.id && house.styles[d.id]?.style === "tree") {
      card.append(hint("Click the top of the tree, then the left and right ends of its base."));
    } else if (SHAPE_POINTS[house.styles[d.id]?.style]) {
      // The panel's own tip is under its Style.
    } else if (pts > 1 && !house.active && gridOf(app.lights[d.id] || d)) {
      // A matrix's LEDs follow its wiring along the line, so there are no numbers to pin (any saved
      // pins are kept but not used).
      card.append(hint("Click a line on the photo to mark part of it out of view. The matrix's LEDs run along it in "
        + "the wiring order set under Setup → Devices."));
    } else if (pts > 1 && !house.active) {
      card.append(hint("Click a line on the photo to mark part of it out of view. If the bulbs don't line up "
        + "with the real ones (a photo taken at an angle), drag a segment number along the line to where that "
        + "segment really is."));
      if (house.pins[d.id]) {
        card.append(button("Unpin all", () => { house.unpin(d.id); house.pinPick = null; renderHouseLights(); }, "ghost small"));
      }
    }
    if (d.parent && house.active === d.id) {
      card.append(hint(`Start at the end of ${d.partName} nearest the light's plug.`));
    }
    return withLightHeader(d, card);
  }));
  box.querySelector(".house-card.selected")?.scrollIntoView({ block: "nearest" });
}

// Shown above the lights while the sample house stands in for a photo.
function sampleHouseCard() {
  const card = document.createElement("div");
  card.className = "house-sample";
  card.append(Object.assign(document.createElement("p"), { innerHTML: "This is a <b>sample house</b>, so you "
    + "can try the House view before you take a photo of yours. <b>Upload photo</b> above to use your own." }));
  const todo = houseLights().filter((d) => !house.paths[d.id]?.length);
  if (todo.length) {
    const place = button("Put my lights on it", () => placeLightsOnSample(todo), "primary");
    place.title = "Put each light that isn't traced yet on the roof, porch, windows, tree and so on";
    card.append(place);
  }
  return card;
}

function placeLightsOnSample(lights) {
  const { paths, styles } = placeOnSample(lights, house.paths);
  const n = Object.keys(paths).length;
  Object.assign(house.paths, paths);
  for (const [id, st] of Object.entries(styles)) if (!house.styles[id]) house.styles[id] = st;
  house.save();
  renderHouseLights();
  status(n === lights.length ? `Put ${n} light${n === 1 ? "" : "s"} on the sample house`
    : `Put ${n} of your lights on the sample house; there's no room left for the rest`, n < lights.length);
}

// The House tab's zoom: how far in, and which buttons can still be pressed.
function houseZoomShown() {
  $("house-zoom-level").textContent = `${Math.round(house.zoom * 100)}%`;
  $("house-zoom-out").disabled = $("house-zoom-fit").disabled = house.zoom <= 1;
  $("house-zoom-in").disabled = house.zoom >= 8;
}

function wireHouse() {
  house.wireSetup($("house-setup"), () => { renderHouseLights(); houseZoomShown(); });
  const zoomBy = (f) => { house.zoomTo($("house-setup"), f ? house.zoom * f : 1); houseZoomShown(); };
  $("house-zoom-in").addEventListener("click", () => zoomBy(1.5));
  $("house-zoom-out").addEventListener("click", () => zoomBy(1 / 1.5));
  $("house-zoom-fit").addEventListener("click", () => zoomBy(0));
  $("house-upload").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    // Lines drawn for the sample house won't match a real photo.
    const wasSample = house.sample && Object.keys(house.paths).length;
    await house.upload(file);
    if (wasSample && !house.sample && (await askYes("Clear the lights you put on the sample house, so you can trace them on your photo?", { yes: "Clear", danger: true }))) {
      house.paths = {};
      house.pins = {};
      house.save();
    }
    renderHouseLights();
  });
  $("house-remove").addEventListener("click", async () => {
    if (!(await askYes("Remove the house photo? Your traced lights are kept for the next photo.", { yes: "Remove", danger: true }))) return;
    await house.removePhoto();
    renderHouseLights();
  });
  $("house-dim").addEventListener("input", (e) => { house.dim = Number(e.target.value); house.save(); });
  document.addEventListener("keydown", (e) => {
    if ($("view-house").hidden || e.target.closest("input, select, textarea")) return;
    if (!house.active) {
      if (e.key === "Escape" && (house.stretch || house.selected)) {
        if (house.stretch) house.stretch = null;
        else house.selected = null;
        renderHouseLights();
      }
      return;
    }
    if (e.key === "Enter" || e.key === "Escape") { house.active = null; renderHouseLights(); }
    if (e.key === "Backspace") {
      e.preventDefault();
      house.paths[house.active]?.pop();
      house.save();
      renderHouseLights();
    }
  });
}

// clip preview ----------------------------------------------------------------
// The selected clip loops on its own in the Selection panel, so a change can be seen without playing
// the show. With "Show on the light" ticked it also loops on the real light while the show is stopped.
const clipPreview = { canvas: null, clip: null, started: 0, dev: null, sent: 0, pending: null, failedAt: -Infinity };
const PREVIEW_SEND_MS = 66; // about 15 frames a second to the light
const previewOnLight = () => prefs.get("previewOnLight", true);
const toHex = (rgb) => Array.from(rgb, (b) => b.toString(16).padStart(2, "0")).join("");

function clipPreviewRow(clip, dev) {
  const row = document.createElement("div");
  row.className = "clip-preview";
  const canvas = document.createElement("canvas");
  canvas.title = "This clip on its own, looping";
  if (gridOf(dev) || shapeOf(dev)) canvas.classList.add("grid");
  if (clipPreview.clip !== clip) Object.assign(clipPreview, { clip, started: performance.now() });
  clipPreview.canvas = canvas;
  row.append(canvas);
  if (linked(dev) && !EFFECTS[clip.effect]?.experimental && !EFFECTS[clip.effect]?.sceneOnly) {
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = previewOnLight();
    box.addEventListener("change", () => {
      prefs.set("previewOnLight", box.checked);
      if (!box.checked) stopLightPreview();
    });
    const l = document.createElement("label");
    l.title = "Loop this clip on the light while the show is stopped";
    l.append(box, " Show on the light");
    row.append(l);
  }
  return row;
}

function drawClipPreview() {
  const c = clipPreview.canvas, sel = app.selected;
  // offsetParent is null while the Selection panel is hidden: no preview, on screen or on the light.
  const track = sel?.clip && c?.isConnected && c.offsetParent && app.show.tracks[sel.track];
  const clip = sel?.clip, len = clip && Math.max(clip.end - clip.start, 0.05);
  const t = clip && clip.start + ((performance.now() - clipPreview.started) / 1000) % len;
  if (track?.device === HOUSE || (isGroupTrack(track?.device) && EFFECTS[clip.effect]?.house)) {
    // A House clip on its own: as if one strip ran left to right across the house.
    if (clipPreview.dev) stopLightPreview();
    drawStrip(c, renderTrack([clip], t, 30), 30);
    return;
  }
  if (isGroupTrack(track?.device)) {
    // Along the group as one strip, with up to 120 of its segments.
    if (clipPreview.dev) stopLightPreview();
    const n = Math.max(1, Math.min(120, groupSegments(groupById(track.device)?.members || [], app.deviceList)));
    drawStrip(c, renderTrack([clip], t, n), n);
    return;
  }
  const dev = track && app.devices[track.device];
  if (!dev) { if (clipPreview.dev) stopLightPreview(); return; }
  const grid = gridOf(dev), shape = shapeOf(dev);
  const rgb = asShown(dev, t, (tt) => renderTrack([clip], Math.max(tt, clip.start), dev.segments, undefined, false, gridFor(dev)));
  if (grid) drawGrid(c, rgb, grid, (dev.brightness ?? 100) / 100);
  else if (shape) drawShape(c, rgb, shape, (dev.brightness ?? 100) / 100);
  else drawStrip(c, rgb, dev.segments, (dev.brightness ?? 100) / 100);
  const onLight = !onPlan() && previewOnLight() && linked(dev) && !EFFECTS[clip.effect]?.experimental && !EFFECTS[clip.effect]?.sceneOnly && !app.playing && !app.starting;
  if (onLight) sendPreview(dev, rgb);
  else if (clipPreview.dev) stopLightPreview();
}

// A row of segments in their colours, filling the canvas.
function drawStrip(c, rgb, n, cap = 1) {
  const dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  const ctx = c.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const bw = w / n, gap = bw >= 4 ? 1 : 0, pad = h > 12 ? 2 : 0;
  for (let i = 0; i < n; i++) {
    const [r, g, b] = [rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]].map((v) => Math.round(v * cap));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(i * bw + gap, pad, Math.max(bw - gap * 2, 0.5), h - pad * 2);
  }
}

// The add-on applies the light's brightness cap, so the clip's own colours are sent. A part
// lights its own slice of the light, with the rest off.
// A matrix's colours (rows from the top left) as a grid, as big as fits, in the middle.
const gridCanvas = document.createElement("canvas");
// A shaped prop's frame (wiring order) as round dots at its LEDs' spots, on a dark background.
function drawShape(c, rgb, shape, cap = 1) {
  const dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  const ctx = c.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#0b0d12";
  ctx.fillRect(0, 0, w, h);
  const cell = Math.min(w / shape.w, h / shape.h), x0 = (w - cell * shape.w) / 2, y0 = (h - cell * shape.h) / 2;
  const r = Math.max(cell * 0.4, 0.8);
  shape.cells.forEach((led, i) => {
    if (led < 0) return;
    const [R, G, B] = [rgb[led * 3], rgb[led * 3 + 1], rgb[led * 3 + 2]].map((v) => Math.round(v * cap));
    ctx.fillStyle = R + G + B ? `rgb(${R},${G},${B})` : "#252a33";
    ctx.beginPath();
    ctx.arc(x0 + ((i % shape.w) + 0.5) * cell, y0 + (Math.floor(i / shape.w) + 0.5) * cell, r, 0, 2 * Math.PI);
    ctx.fill();
  });
}

function drawGrid(c, rgb, { w: gw, h: gh }, cap = 1) {
  const dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  const ctx = c.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const cell = Math.min(w / gw, h / gh), gap = cell >= 4 ? 0.5 : 0;
  const x0 = (w - cell * gw) / 2, y0 = (h - cell * gh) / 2;
  if (!gap) {
    // Small cells: one image the size of the grid, scaled up, rather than a fill per LED (the effect
    // window animates dozens of these at once).
    gridCanvas.width = gw; gridCanvas.height = gh;
    const img = gridCanvas.getContext("2d").createImageData(gw, gh);
    for (let i = 0; i < gw * gh; i++) {
      img.data[i * 4] = rgb[i * 3] * cap; img.data[i * 4 + 1] = rgb[i * 3 + 1] * cap; img.data[i * 4 + 2] = rgb[i * 3 + 2] * cap;
      img.data[i * 4 + 3] = 255;
    }
    gridCanvas.getContext("2d").putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(gridCanvas, x0, y0, cell * gw, cell * gh);
    return;
  }
  for (let i = 0; i < gw * gh; i++) {
    const [r, g, b] = [rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]].map((v) => Math.round(v * cap));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(x0 + (i % gw) * cell + gap, y0 + Math.floor(i / gw) * cell + gap, Math.max(cell - gap * 2, 0.5), Math.max(cell - gap * 2, 0.5));
  }
}

function sendPreview(dev, rgb) {
  if (isAway(dev)) return; // packed away: nothing goes to it
  if (dev.parent) {
    const light = app.lights[dev.parent];
    [dev, rgb] = [light, scatterPart(rgb, light, dev.part, new Uint8Array(light.segments * 3))];
  } else if (dev.light) {
    [dev, rgb] = [dev.light, spreadParts(dev.light, rgb)];
  }
  if (gridOf(dev)) rgb = toWire(rgb, dev.matrix); // the editor works in rows; the light wants its wiring order
  const now = performance.now();
  if (clipPreview.pending || now - clipPreview.sent < PREVIEW_SEND_MS || now - clipPreview.failedAt < 5000) return;
  if (clipPreview.dev && clipPreview.dev !== dev.id) { stopLightPreview(); return; }
  clipPreview.sent = now;
  clipPreview.dev = dev.id;
  clipPreview.pending = api("api/devices/preview", { method: "POST", json: { ...dev, rgb: toHex(rgb) } })
    .catch((e) => {
      clipPreview.failedAt = performance.now();
      status(`Couldn't show the clip on ${dev.name}: ${e.message}`, true);
    })
    .finally(() => { clipPreview.pending = null; });
}

// Lets the light go back to what it was doing. Resolves once any frame still on its way has landed.
async function stopLightPreview() {
  const dev = app.lights[clipPreview.dev];
  clipPreview.dev = null;
  await clipPreview.pending;
  if (linked(dev)) await api("api/devices/preview", { method: "POST", json: { ...dev, stop: true } }).catch(() => {});
}

// effects and inspector -------------------------------------------------------
// A group lane's effects, in the effect chooser.
const GROUP_CHOICES = [["Across the group, by where its lights are on the house photo", true],
  ["Along the group, as if its lights were one strip", false]];
const labsOn = () => prefs.get("labs", false);
// house: true for the House lane's effects, false for lights', undefined for both. On a matrix, the
// lights' list also has the house effects that suit its grid (ON_A_MATRIX), with its own effects.
const visibleEffects = (keep, house, matrix = false) => Object.entries(EFFECTS)
  .filter(([key, fx]) => house === undefined || !!fx.house === house || (matrix && house === false && ON_A_MATRIX.includes(key)));
const shownGroup = (key, fx, house, matrix) => (matrix && house === false && ON_A_MATRIX.includes(key) ? "matrix" : fx.group);

// Previews in the effect chooser: each strip loops its effect for as long as the clip or selection
// (within reason) on the light's own segments.
const pickerPreview = { items: [], started: 0, owner: null };
const SHOW_PRESETS_KEY = "halidayshow.showPresets";
const MINE_ONLY_KEY = "halidayshow.myPresetsOnly";

// An effect's presets: the built-in ones, then the user's own (marked mine, shown with a ★).
const presetsFor = (effect) => [...(PRESETS[effect] || []), ...app.myPresets.filter((p) => p.effect === effect)];
const presetLabel = (p) => (p.mine ? `★ ${p.label}` : p.label);

// What a clip keeps when its effect changes: its place, and how it comes in, goes out and mixes.
const CLIP_KEEPS = ["effect", "start", "end", "transIn", "transInSecs", "transOut", "transOutSecs", "mix", "runs", "glitter", "glitterColor"];

// What a clip becomes with `effect` and, optionally, one of its presets: the effect's defaults, the
// colours and brightness carried over from `from` (the clip being changed), then the preset.
// A new effect (no `from`) takes its colours from `palette`: by default the open show's palette.
function chosenParams(effect, preset, from = null, palette = editorPalette()) {
  const out = defaultParams(effect);
  if (!from && palette) {
    const tmp = { effect, ...out };
    applyPalette(tmp, palette.colors);
    delete tmp.effect;
    Object.assign(out, tmp);
  }
  for (const p of EFFECTS[effect].params) {
    if (from && (p.type === "color" || p.key === "brightness") && from[p.key] !== undefined) out[p.key] = from[p.key];
  }
  return preset ? { ...out, ...presetParams(preset, out) } : out;
}

// The effect chooser, used both to add an effect and to change a clip's. Effects are shown as
// previewing buttons; with "Show presets" ticked each effect becomes a group of its default and its
// presets. groups lists [heading, house] sections (heading null for a single unnamed one).
// onPick(effect, preset) runs with the choice; current/currentPreset are outlined. suggested is
// {heading, looks: [{effect, label, params}]}, shown first, for adding to a part of the song.
// fit(clip, then), when given, says whether a choice suits the light (as fitFor does): ones that won't
// work are greyed out unless "Allow effects that won't work" is ticked, and the current one never is.
function chooseEffect({ title, groups, dev = null, length = 3, from = null, current = null, currentPreset = null,
  suggested = null, fit = null, only = null, paramsFor = null, palette = editorPalette(), onPick }) {
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog";
  const head = document.createElement("div");
  head.className = "effect-dialog-head";
  const h = document.createElement("h3");
  h.textContent = title;
  const toggle = document.createElement("input");
  toggle.type = "checkbox";
  try { toggle.checked = localStorage.getItem(SHOW_PRESETS_KEY) === "1"; } catch { /* not remembered */ }
  const tl = document.createElement("label");
  tl.append(toggle, "Show presets");
  tl.title = "Presets are ready-made settings for an effect, such as a slow or fast marquee";
  const mineOnly = document.createElement("input");
  mineOnly.type = "checkbox";
  try { mineOnly.checked = localStorage.getItem(MINE_ONLY_KEY) === "1"; } catch { /* not remembered */ }
  const ml = document.createElement("label");
  ml.append(mineOnly, "★ My presets only");
  ml.title = "Only show the presets you've saved";
  const allow = document.createElement("input");
  allow.type = "checkbox";
  allow.checked = allowUnfit();
  const al = document.createElement("label");
  al.append(allow, "Allow effects that won't work");
  al.title = "Let you pick effects this light can't show properly, such as a chase on a light that is one colour at a time";
  al.hidden = !fit;
  const close = button("✕", () => dlg.close(), "ghost");
  close.title = "Close (Esc)";
  // Why a greyed-out effect won't work, once it's clicked. In the header, so it shows wherever you've scrolled.
  const note = document.createElement("p");
  note.className = "hint fit-warning effect-dialog-note";
  note.hidden = true;
  head.append(h, tl, ml, al, close, note);
  const body = document.createElement("div");
  body.className = "effect-dialog-body";
  // Filters: what the effect is like (Moving, Sparkles, Calm…; every one ticked must fit) and its name.
  const filters = document.createElement("div");
  filters.className = "fx-filters";
  const find = Object.assign(document.createElement("input"), { type: "search", placeholder: "Find an effect", autocomplete: "off" });
  find.setAttribute("aria-label", "Find an effect");
  const chips = document.createElement("div");
  chips.className = "day-chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Show effects that are");
  const picked = new Set((prefs.get("fxFilters", []) || []).filter((t) => FX_FILTERS.some(([k]) => k === t)));
  for (const [tag, label, means] of FX_FILTERS) {
    const l = document.createElement("label");
    l.title = means;
    const c = Object.assign(document.createElement("input"), { type: "checkbox", checked: picked.has(tag) });
    c.addEventListener("change", () => {
      if (c.checked) picked.add(tag); else picked.delete(tag);
      prefs.set("fxFilters", [...picked]);
      render();
    });
    l.append(c, ` ${label}`);
    chips.append(l);
  }
  const clear = button("Clear", () => {
    picked.clear();
    prefs.set("fxFilters", []);
    find.value = "";
    for (const c of chips.querySelectorAll("input")) c.checked = false;
    render();
  }, "link-button");
  find.addEventListener("input", () => render());
  filters.append(find, chips, clear);
  // With presets showing, your folders from Library → Presets: going into one shows only your presets
  // in it (and its subfolders), still under their effects.
  const presetBar = Object.assign(document.createElement("nav"), { className: "preset-folders", hidden: true });
  presetBar.setAttribute("aria-label", "Your preset folders");
  let presetAt = "";
  head.append(filters, presetBar); // in the header, so they stay put as you scroll
  dlg.append(head, body);
  const shows = (key, fx) => matches(key, fx, [...picked], find.value);
  const len = Math.min(Math.max(length, 1), 6);

  const choice = (effect, preset, label, active) => {
    let blocked = null;
    const b = button("", () => {
      if (blocked) { note.textContent = `⚠ ${label} won't work here. ${blocked}`; note.hidden = false; return; }
      dlg.close(); app.paletteEffect = effect; onPick(effect, preset);
    }, active ? "active" : "");
    const strip = document.createElement("canvas");
    strip.className = `fx-strip${gridOf(dev) ? " grid" : ""}`; // a matrix's previews are its grid, so taller
    const span = document.createElement("span");
    span.textContent = label;
    b.append(strip, span);
    const base = paramsFor?.(effect);
    const params = base ? (preset ? { ...base, ...presetParams(preset, base) } : base) : chosenParams(effect, preset, from, palette);
    pickerPreview.items.push({ canvas: strip, clip: { effect, start: 0, end: len, ...params }, dev });
    const mark = (r) => {
      if (!r || r.level === "ok") return;
      if (r.level === "no" && !allow.checked && effect !== current) blocked = r.reasons.join(" ");
      b.classList.add(blocked ? "unfit" : "limited");
      if (blocked) al.hidden = false;
      b.title = fitText(r);
      span.textContent = `⚠ ${label}`;
    };
    if (fit) mark(fit({ effect, start: 0, end: Math.max(length, 0.05), ...params }, mark));
    return b;
  };
  const render = () => {
    pickerPreview.items = [];
    pickerPreview.owner = dlg;
    pickerPreview.started = performance.now();
    body.replaceChildren();
    note.hidden = true;
    ml.hidden = !toggle.checked;
    const pfolders = foldersOf("presets");
    if (!pfolders.some((f) => f.id === presetAt)) presetAt = "";
    const inFolder = toggle.checked && !!presetAt;
    const onlyMine = toggle.checked && (mineOnly.checked || inFolder);
    const here = inFolder ? within(pfolders, presetAt) : null;
    const filed = (p) => !here || (p.mine && here.has(folderOf(pfolders, `${p.effect}:${p.name}`)));
    presetBar.hidden = !toggle.checked || !pfolders.length;
    const go = (id) => { presetAt = id; render(); presetBar.querySelector("button")?.focus(); };
    const chip = (label, id, cls = "") => Object.assign(button(label, () => go(id), `ghost ${cls}`.trim()), { type: "button" });
    presetBar.replaceChildren(
      ...[{ id: "", name: "All presets" }, ...pathTo(pfolders, presetAt)].flatMap((f, i, all) => {
        const part = i === all.length - 1 ? Object.assign(document.createElement("b"), { textContent: f.name }) : chip(f.name, f.id, "link-button");
        return i ? [Object.assign(document.createElement("span"), { className: "hint", textContent: "›" }), part] : [part];
      }),
      ...childrenOf(pfolders, presetAt).map((f) => {
        const b = chip("", f.id, "preset-folder-chip");
        b.append(Object.assign(document.createElement("span"), { className: "folder-mark small", ariaHidden: "true" }), ` ${f.name}`);
        return b;
      }));
    if (suggested?.looks.length) {
      const sh = document.createElement("div");
      sh.className = "section-label effect-dialog-section";
      sh.textContent = suggested.heading;
      const row = document.createElement("div");
      row.className = "effect-picker";
      for (const look of suggested.looks) {
        if (shows(look.effect, EFFECTS[look.effect])) row.append(choice(look.effect, look, look.label, false));
      }
      if (row.children.length) body.append(sh, row);
    }
    for (const [named, house] of groups) {
      const heading = named || (suggested?.looks.length ? "All effects" : null);
      if (heading) {
        const sh = document.createElement("div");
        sh.className = "section-label effect-dialog-section";
        sh.textContent = heading;
        body.append(sh);
      }
      // Not when the House lane's own effects are offered too: Plasma and Spiral are listed there.
      const matrix = !!(gridOf(dev) || shapeOf(dev)) && !groups.some(([, h]) => h);
      // Scene-only effects: where the list asks for them (a scene's light row), or on a whole light's lane
      // in an Advanced scene.
      const sceneHere = (fx) => !!app.sceneId && house === false && sceneLight(dev, fx);
      const all = visibleEffects(current ?? undefined, house, matrix)
        .filter(([key, fx]) => (!only || only.includes(key)) && (!fx.sceneOnly || (only ? only.includes(key) : sceneHere(fx))))
        // House colour only on the Phones lane; that lane takes light effects only.
        .filter(([, fx]) => (dev?.phones ? !fx.wholeLoop : !fx.phones))
        .filter(([key, fx]) => shows(key, fx) || key === current)
        // Effects drawn on a grid only on a matrix (or with Allow effects that won't work): on a
        // strip they show one row of the picture, so Scrolling text and Picture show next to nothing.
        .filter(([key, fx]) => !fx.grid || !dev || !!(gridOf(dev) || shapeOf(dev)) || allow.checked || key === current)
        // The prop's singing face only on a shaped prop with its face set up.
        .filter(([key, fx]) => !fx.faceProp || !!faceRoles(dev) || key === current);
      // Under small headings (Basics, Movement, ...) when there's more than one kind.
      // A WLED's own effect comes first, in a box of its own look: it's a different way of playing.
      const kinds = EFFECT_GROUPS.map(([g, label]) => [label, all.filter(([key, fx]) => shownGroup(key, fx, house, matrix) === g), g])
        .filter(([, e]) => e.length)
        .sort((a, b) => (b[2] === "wled") - (a[2] === "wled"));
      for (const [kind, effects, g] of kinds) {
        // Each kind in its own box, its name and how many there are on top.
        const box = document.createElement("section");
        box.className = `fx-kind${g === "wled" ? " fx-kind-wled" : ""}`;
        if (kinds.length > 1 && !(toggle.checked && onlyMine)) {
          const sub = document.createElement("div");
          sub.className = "effect-dialog-kind";
          sub.append(kind, Object.assign(document.createElement("span"), { className: "fx-count", textContent: String(effects.length) }));
          box.append(sub);
        }
        if (g === "wled") {
          box.append(Object.assign(document.createElement("p"), { className: "hint",
            textContent: "Runs one of the WLED's own effects on the light itself: HA-liday Show tells it once, then sends nothing more." }));
        }
        body.append(box);
        if (!toggle.checked) {
          const row = document.createElement("div");
          row.className = "effect-picker";
          for (const [key, fx] of effects) row.append(choice(key, null, fx.label, key === current));
          box.append(row);
          continue;
        }
        const grid = document.createElement("div");
        grid.className = "preset-groups";
        for (const [key, fx] of effects) {
          const presets = presetsFor(key).filter((p) => (!onlyMine || p.mine) && filed(p));
          if (onlyMine && !presets.length) continue;
          const g = document.createElement("fieldset");
          g.className = `preset-group${key === current ? " current" : ""}`;
          const legend = document.createElement("legend");
          legend.textContent = fx.label;
          const row = document.createElement("div");
          row.className = "effect-picker";
          if (!onlyMine) row.append(choice(key, null, "Default", key === current && !currentPreset));
          for (const preset of presets) {
            row.append(choice(key, preset, presetLabel(preset), key === current && preset === currentPreset));
          }
          g.append(legend, row);
          grid.append(g);
        }
        if (grid.children.length) box.append(grid);
        else box.remove();
      }
    }
    if ((picked.size || find.value.trim()) && !body.querySelector(".effect-picker button")) {
      const none = Object.assign(document.createElement("p"), { className: "hint fx-none", textContent: "No effects are like that. " });
      none.append(button("Clear the filters", () => clear.click(), "link-button"));
      body.append(none);
    }
    clear.hidden = !picked.size && !find.value.trim();
    // Only offered when something here won't work on this light (a Govee light's limits, say).
    // On lights where every effect works, such as WLED, it doesn't show.
    al.hidden = !fit || (!allow.checked && !body.querySelector(".unfit"));
    if (inFolder && !body.querySelector(".preset-group")) {
      body.insertAdjacentHTML("beforeend", `<p class="hint">None of your presets in this folder are for these effects.</p>`);
    } else if (toggle.checked && onlyMine && !body.querySelector(".preset-group")) {
      body.insertAdjacentHTML("beforeend", `<p class="hint">No presets of your own yet. Select a clip and press <b>Save as preset</b>.</p>`);
    }
  };
  allow.addEventListener("change", () => { prefs.set(ALLOW_UNFIT, allow.checked); render(); });
  for (const [box, key] of [[toggle, SHOW_PRESETS_KEY], [mineOnly, MINE_ONLY_KEY]]) {
    box.addEventListener("change", () => {
      try { localStorage.setItem(key, box.checked ? "1" : "0"); } catch { /* not remembered */ }
      render();
    });
  }
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // the backdrop
  // Only if no other window has taken the previews over since (one can open as this one closes).
  dlg.addEventListener("close", () => { if (pickerPreview.owner === dlg) pickerPreview.items = []; dlg.remove(); });
  render();
  document.body.append(dlg);
  dlg.showModal();
  body.querySelector(".preset-group.current, .active")?.scrollIntoView({ block: "nearest" });
  return dlg;
}

function drawPickerPreviews() {
  for (const set of [pickerPreview, presetTabPreview, presetDialogPreview]) {
    const grids = set === pickerPreview; // the preset rows are a fixed strip's height
    const items = set.items;
    // offsetParent is null while the strips' panel or tab is hidden.
    if (!items.length || !items[0].canvas.isConnected || !items[0].canvas.offsetParent) continue;
    const secs = (performance.now() - set.started) / 1000;
    for (const { canvas, clip, dev } of items) {
      const n = dev?.segments || 15, grid = grids ? gridOf(dev) : null, cap = (dev?.brightness ?? 100) / 100;
      // On a matrix, each effect moves as the grid would show it. Music level moves to a made-up
      // level here: a few seconds from the song's start is often too quiet to show anything.
      const rgb = withMusicLevels(MADE_UP, () => asShown(dev, secs % clip.end, (t) => renderTrack([clip], t, n, undefined, false, grid || gridFor(dev))));
      if (grid) drawGrid(canvas, rgb, grid, cap); else drawStrip(canvas, rgb, n, cap);
    }
  }
}

function renderInspector() {
  const box = $("inspector");
  const sel = app.selected;
  const track = sel && app.show.tracks[sel.track];
  if (track && sel.range) { renderRangeInspector(sel.range); return; }
  if (track && !sel.clip) { renderTrackInspector(sel.track); return; }
  if (!sel || !track || !track.clips.includes(sel.clip)) {
    app.selected = null;
    box.innerHTML = `<p class="hint">Drag across a light, or the House lane, to select a stretch of time, then pick
      an effect to add it there.</p>`;
    return;
  }
  const clip = sel.clip;
  const dev = app.devices[track.device];
  box.replaceChildren();
  const h = document.createElement("h3");
  h.textContent = `${EFFECTS[clip.effect]?.label || clip.effect} on ${trackName(sel.track)}`;
  box.append(h, clipPreviewRow(clip, dev));
  const fit = clipFitOn(clip, sel.track);
  if (fit.level !== "ok") {
    const warn = document.createElement("p");
    warn.className = "hint fit-warning";
    warn.textContent = fitText(fit);
    box.append(warn);
  }

  // Settings are grouped so a clip with many of them stays readable.
  const group = (title) => {
    const g = document.createElement("fieldset");
    g.className = "insp-group";
    const legend = document.createElement("legend");
    legend.className = "section-label";
    legend.textContent = title;
    g.append(legend);
    return g;
  };
  const fxLabel = EFFECTS[clip.effect]?.label || clip.effect;
  const groups = { clip: group("Clip"), colours: group("Colours"), settings: group("Effect settings"),
    brightness: group("Brightness") };
  let target = groups.clip;
  const field = (label, el) => {
    const l = document.createElement("label");
    l.append(label, el);
    target.append(l);
    return el;
  };

  // The effect (and preset) is changed in the same chooser used to add one.
  const presets = presetsFor(clip.effect);
  // Prefer the user's own preset when one matches as well as a built-in one.
  const currentPreset = [...presets].reverse().find((pr) => matchesPreset(pr, clip)) || null;
  const effect = pickerButton(`${fxLabel}${currentPreset ? ` · ${presetLabel(currentPreset)}` : ""}`, () => chooseEffect({
    title: `Change the effect on ${trackName(sel.track)}`,
    groups: isGroup(sel.track) ? GROUP_CHOICES : [[null, isHouse(sel.track)]],
    dev, length: clip.end - clip.start, from: clip, current: clip.effect, currentPreset,
    fit: (c, then) => clipFitOn(c, sel.track, then),
    onPick: (key, preset) => {
      const params = chosenParams(key, preset, clip);
      if (key === clip.effect) {
        // Same effect: a preset only changes the settings it names, Default resets the rest.
        Object.assign(clip, preset ? presetParams(preset, clip) : params);
      } else {
        for (const k of Object.keys(clip)) if (!CLIP_KEEPS.includes(k)) delete clip[k];
        Object.assign(clip, params, { effect: key });
      }
      if (EFFECTS[key].wholeLoop) {
        // WLED's own effect and live effects play the whole time round, as the lane's only clip.
        Object.assign(clip, { start: 0, end: app.show.duration });
        app.show.tracks[sel.track].clips = [clip];
      }
      app.changed();
    },
  }), "Effect");
  effect.title = presets.length ? "Change this clip's effect or pick one of its presets" : "Change this clip's effect";
  field("Effect", effect);

  const timeInput = (key) => {
    const el = document.createElement("input");
    el.type = "number";
    el.step = "0.01";
    el.min = "0";
    el.value = clip[key].toFixed(2);
    el.addEventListener("change", () => {
      const v = Number(el.value);
      if (!Number.isFinite(v)) return;
      if (key === "start") clip.start = Math.min(Math.max(0, v), clip.end - 0.05);
      else clip.end = Math.max(v, clip.start + 0.05);
      app.changed();
    });
    return el;
  };
  field("Start", timeInput("start"));
  field("End", timeInput("end"));
  // On the House lane and group lanes: how the clip mixes with the lights' own effects underneath.
  if (isLane(sel.track)) {
    const mix = document.createElement("select");
    const labels = { cover: "Cover them", add: "Add to them", brighter: "Brighter of the two", "only where lit": "Only where they're lit" };
    for (const m of MIXES) mix.add(new Option(labels[m], m, false, m === (clip.mix || "cover")));
    mix.title = "How this clip mixes with the lights' own effects underneath";
    mix.addEventListener("change", () => {
      if (mix.value === "cover") delete clip.mix; else clip.mix = mix.value;
      app.changed();
    });
    field("Lights' own effects", mix);
  }
  // Singing face: what its mouth follows, so it's clear why it does or doesn't sing, with Measure again.
  if (clip.effect === "singingface" || clip.effect === "propface") field("Mouth", singerNote());
  // On a shaped prop: how a strip effect plays over the shape.
  if (shapeOf(app.devices[app.show.tracks[sel.track]?.device]) && !EFFECTS[clip.effect].house && !EFFECTS[clip.effect].grid && !EFFECTS[clip.effect].faceProp) {
    const runs = document.createElement("select");
    const labels = { strip: "Along the wire", round: "Round the shape", out: "Out from the middle", arms: "Along each arm",
      rows: "Left to right", columns: "Top to bottom" };
    const now = SHAPE_RUNS.includes(clip.runs) ? clip.runs : "strip";
    for (const r of SHAPE_RUNS) runs.add(new Option(labels[r], r, false, r === now));
    runs.title = "How this effect plays over the prop's shape";
    runs.addEventListener("change", () => {
      if (runs.value === "strip") delete clip.runs; else clip.runs = runs.value;
      app.changed();
    });
    field("Runs", runs);
  }
  // On a matrix: how a strip effect plays across the grid. House patterns are drawn across it as they are.
  if (gridOf(app.devices[app.show.tracks[sel.track]?.device]) && !EFFECTS[clip.effect].house && !EFFECTS[clip.effect].grid) {
    const runs = document.createElement("select");
    const labels = { rows: "Along each row", columns: "Down each column", strip: "Whole matrix as one strip" };
    for (const r of RUNS) runs.add(new Option(labels[r], r, false, r === (clip.runs || "rows")));
    runs.title = "How this effect plays on the matrix";
    runs.addEventListener("change", () => {
      if (runs.value === "rows") delete clip.runs; else clip.runs = runs.value;
      app.changed();
    });
    field("Runs", runs);
  }

  for (const p of EFFECTS[clip.effect].params) {
    if (unusedColour(clip.effect, p.key, clip)) continue;
    target = p.type === "color" ? groups.colours : p.type === "range" ? groups.brightness : groups.settings;
    let el;
    if (p.type === "hidden") continue;
    if (p.type === "wledfx" || p.type === "wledpal") {
      field(p.label, wledPicker(p.type, dev, clip, () => app.changed()));
      continue;
    }
    if (p.type === "picture") el = picturePicker(clip[p.key] ?? p.default);
    else if (p.faces) el = facePicker(clip[p.key] ?? p.default);
    else if (p.type === "select") {
      el = document.createElement("select");
      for (const o of p.options) el.add(new Option(o, o, false, o === (clip[p.key] ?? p.default)));
    } else {
      el = document.createElement("input");
      el.type = p.type;
      if (p.type === "number" || p.type === "range") Object.assign(el, { min: p.min, max: p.max, step: p.step });
      if (p.type === "text") el.maxLength = p.max;
      el.value = clip[p.key] ?? p.default;
    }
    const numeric = p.type === "number" || p.type === "range";
    const read = () => (numeric ? Number(el.value) : el.value);
    el.addEventListener("input", () => {
      if (numeric && !Number.isFinite(read())) return;
      clip[p.key] = read();
      app.changed({ live: true });
    });
    el.addEventListener("change", () => app.changed());
    // A colour list shows as many colour boxes as it uses.
    if (p.key === "count" && EFFECTS[clip.effect].list) el.addEventListener("change", () => renderInspector());
    if (p.type === "color") el.addEventListener("focus", () => { app.lastColourKey = p.key; });
    if (p.type === "range") {
      const shown = document.createElement("span");
      shown.className = "range-value";
      const show = () => { shown.textContent = `${el.value}%`; };
      el.addEventListener("input", show);
      show();
      const wrap = document.createElement("span");
      wrap.append(el, shown);
      field("", wrap);
      target.append(curveRow(clip, p));
      continue;
    }
    field(p.label, el);
    // Music level or Music bars following one of the song's parts: whether the song has it.
    if (p.key === "stem") { const n = stemNote(clip); if (n) target.append(n); }
    if (p.type === "number" && !EFFECTS[clip.effect].wledOwn) target.append(curveRow(clip, p)); // WLED's own settings stay put
  }
  // Transitions: how the clip comes in and goes out. Back to back with another clip, it crossfades.
  groups.transitions = group("Transitions");
  target = groups.transitions;
  for (const [key, label] of [["transIn", "In"], ["transOut", "Out"]]) {
    const type = document.createElement("select");
    for (const o of TRANSITIONS) type.add(new Option(o === "none" ? "None" : o[0].toUpperCase() + o.slice(1), o, false, o === (clip[key] || "none")));
    const secs = document.createElement("input");
    Object.assign(secs, { type: "number", min: 0.05, max: 30, step: 0.05, value: clip[`${key}Secs`] ?? 1 });
    secs.disabled = !clip[key] || clip[key] === "none";
    secs.setAttribute("aria-label", `${label} seconds`);
    type.addEventListener("change", () => {
      if (type.value === "none") { delete clip[key]; delete clip[`${key}Secs`]; } else {
        clip[key] = type.value;
        clip[`${key}Secs`] ??= 1;
      }
      secs.disabled = type.value === "none";
      secs.value = clip[`${key}Secs`] ?? 1;
      app.changed();
    });
    secs.addEventListener("change", () => {
      const v = Number(secs.value);
      if (!Number.isFinite(v) || v <= 0 || !clip[key]) return;
      clip[`${key}Secs`] = Math.min(v, 30);
      app.changed();
    });
    const wrap = document.createElement("span");
    wrap.className = "insp-trans";
    wrap.append(type, secs, " s");
    field(label, wrap);
  }

  // Glitter: sparkles over the effect. 0 is off (the setting is removed).
  groups.glitter = group("Glitter");
  target = groups.glitter;
  const glitter = document.createElement("input");
  Object.assign(glitter, { type: "range", min: 0, max: 100, step: 5, value: clip.glitter || 0 });
  glitter.setAttribute("aria-label", "Glitter amount");
  glitter.title = "White sparkles over the effect. All the way left is none";
  const glitterShown = document.createElement("span");
  glitterShown.className = "range-value";
  const glitterColour = document.createElement("input");
  Object.assign(glitterColour, { type: "color", value: clip.glitterColor || GLITTER_COLOUR });
  glitterColour.setAttribute("aria-label", "Glitter colour");
  const showGlitter = () => {
    glitterShown.textContent = Number(glitter.value) ? `${glitter.value}%` : "None";
    glitterColour.disabled = !Number(glitter.value);
  };
  const setGlitter = () => {
    const v = Number(glitter.value);
    if (v) clip.glitter = v; else { delete clip.glitter; delete clip.glitterColor; }
    showGlitter();
  };
  glitter.addEventListener("input", () => { setGlitter(); app.changed({ live: true }); });
  glitter.addEventListener("change", () => { setGlitter(); app.changed(); });
  glitterColour.addEventListener("input", () => { if (clip.glitter) { clip.glitterColor = glitterColour.value; app.changed({ live: true }); } });
  glitterColour.addEventListener("change", () => {
    if (!clip.glitter) return;
    if (glitterColour.value.toLowerCase() === GLITTER_COLOUR) delete clip.glitterColor; else clip.glitterColor = glitterColour.value;
    app.changed();
  });
  showGlitter();
  const glitterWrap = document.createElement("span");
  glitterWrap.append(glitter, glitterShown);
  field("Amount", glitterWrap);
  field("Colour", glitterColour);

  const colourKeys = EFFECTS[clip.effect].params.filter((p) => p.type === "color" && !unusedColour(clip.effect, p.key, clip)).map((p) => p.key);
  if (colourKeys.length) {
    groups.colours.append(paletteRow(clip, (c) => {
      const key = colourKeys.includes(app.lastColourKey) ? app.lastColourKey : colourKeys[0];
      clip[key] = c;
      app.lastColourKey = key;
      app.changed();
    }, button("Apply palette", () => {
      applyPalette(clip, currentPalette(clip).colors);
      app.changed();
      if (EFFECTS[clip.effect].list) renderInspector();
    }, "ghost")));
  }
  // Only groups with something in them (a legend alone) are shown.
  box.append(...Object.values(groups).filter((g) => g.children.length > 1));
  const actions = document.createElement("div");
  actions.className = "insp-actions";
  if (!EFFECTS[clip.effect].sceneOnly) actions.append(button("Save as preset…", () => savePresetFrom(clip), "ghost")); // scenes only
  actions.append(button("Copy", copySelection, "ghost"));
  if (!isLane(sel.track)) {
    actions.append(button("Copy to all lights", () => copyClipsTo([clip], sel.track, otherTracks(sel.track)), "ghost"));
  }
  actions.append(button("Delete clip", deleteSelected, "ghost danger"));
  box.append(actions);
}

// A setting's value curve: "Changes over the clip", then the value it ends at and how it gets there.
// Saved as clip.curves[key] = {to, shape}; turning it off removes it.
function curveRow(clip, p) {
  const row = document.createElement("div");
  row.className = "insp-curve";
  const on = document.createElement("input");
  on.type = "checkbox";
  on.checked = !!clip.curves?.[p.key];
  const ol = document.createElement("label");
  ol.append(on, p.type === "range" ? "Changes over the clip" : "Changes");
  ol.title = `Make ${p.label.toLowerCase()} change over the clip, such as speeding up into a chorus`;
  const to = document.createElement("input");
  Object.assign(to, { type: "number", min: p.min, max: p.max, step: p.step });
  to.setAttribute("aria-label", `${p.label} at the end`);
  const shape = document.createElement("select");
  shape.setAttribute("aria-label", `How ${p.label.toLowerCase()} changes`);
  for (const o of CURVE_SHAPES) shape.add(new Option(o[0].toUpperCase() + o.slice(1), o));
  const extra = document.createElement("span");
  extra.className = "insp-curve-to";
  extra.append("to", to, shape);
  const sync = () => {
    const c = clip.curves?.[p.key];
    extra.hidden = !c;
    if (c) { to.value = c.to; shape.value = c.shape || "steady"; }
  };
  const save = () => {
    const v = Number(to.value);
    if (!Number.isFinite(v)) return;
    clip.curves = { ...clip.curves, [p.key]: { ...clip.curves?.[p.key], to: Math.min(Math.max(v, p.min), p.max), shape: shape.value } };
    app.changed();
  };
  on.addEventListener("change", () => {
    if (on.checked) {
      const now = Number(clip[p.key] ?? p.default);
      // Start from a change worth seeing: double a speed, or the other end of the range.
      const guess = p.key === "speed" || p.key === "rate" ? Math.min(now * 2 || p.step || 1, p.max)
        : now > (p.min + p.max) / 2 ? p.min : p.max;
      clip.curves = { ...clip.curves, [p.key]: { to: guess, shape: "steady" } };
    } else if (clip.curves) {
      delete clip.curves[p.key];
      if (!Object.keys(clip.curves).length) delete clip.curves;
    }
    sync();
    app.changed();
  });
  to.addEventListener("change", save);
  shape.addEventListener("change", save);
  sync();
  row.append(ol, extra);
  return row;
}

// copy and paste ----------------------------------------------------------------
const trackName = (i) => (isHouse(i) ? "the House lane"
  : isGroup(i) ? `the ${groupById(app.show.tracks[i].device)?.name || "missing"} group`
  : app.devices[app.show.tracks[i]?.device]?.name || "missing light");
// The other lights' tracks (never the House lane or a group lane).
// (Not the Phones lane: "every light" means the real ones.)
const otherTracks = (i) => app.show.tracks.map((_, k) => k).filter((k) => k !== i && !isLane(k) && app.show.tracks[k].device !== PHONES
  && playingDev(app.show.tracks[k]));
const clone = (clip) => JSON.parse(JSON.stringify(clip));

function copySelection() {
  const sel = app.selected;
  if (sel?.range) return copyStretch(sel.range);
  if (!sel) { status("Select a clip, a light or a stretch to copy", "hint"); return false; }
  const clips = sel.clip ? [sel.clip] : app.show.tracks[sel.track].clips;
  if (!clips.length) { status("Nothing to copy on this light", "hint"); return false; }
  app.clipboard = { clips: clips.map(clone), track: sel.track, whole: !sel.clip };
  status(`Copied ${clips.length} effect${clips.length > 1 ? "s" : ""}`);
  renderInspector();
  return true;
}

// Ctrl+X: copies, then takes the clip or the stretch's effects out. (A whole light stays, as Clear does that.)
function cutSelection() {
  const sel = app.selected;
  if (!sel?.range && !sel?.clip) { status("Select a clip or a stretch to cut", "hint"); return; }
  if (!copySelection()) return;
  const n = sel.range ? deleteRange({ quiet: true }) : (deleteSelected(), 1);
  status(`Cut ${n} effect${n === 1 ? "" : "s"}. Select where they go and press Ctrl+V`);
}

// Onto another light, effects keep their times so the lights match.
// Onto the same light, they go to the playhead.
function paste() {
  const cb = app.clipboard, sel = app.selected;
  if (!cb) { status("Copy a clip or a light first", "hint"); return; }
  if (!sel) { status("Select the light to paste onto", "hint"); return; }
  if (cb.stretch) { pasteStretch(cb.stretch); return; }
  let shift = 0;
  if (sel.track === cb.track && !cb.whole) shift = app.time - Math.min(...cb.clips.map((c) => c.start));
  const fits = cb.clips.map((c) => clipOnto(c, cb.track, sel.track)).filter(Boolean);
  if (!fits.length) {
    status(isHouse(sel.track) ? "Only House effects can go on the House lane"
      : "House effects can only go on the House lane (Plasma and Spiral can go on a matrix too)", "hint");
    return;
  }
  const pasted = fits.map((c) => ({ ...c, start: c.start + shift, end: c.end + shift })).filter((c) => !unfit(c, sel.track));
  const left = fits.length - pasted.length;
  if (!pasted.length) { status(`${left === 1 ? "That effect won't" : "Those effects won't"} work on ${trackName(sel.track)}`, "hint"); return; }
  app.show.tracks[sel.track].clips.push(...pasted);
  app.selected = pasted.length === 1 ? { track: sel.track, clip: pasted[0] } : { track: sel.track, clip: null };
  status(`Pasted ${pasted.length} effect${pasted.length > 1 ? "s" : ""} onto ${trackName(sel.track)}`
    + (left ? `, leaving out ${left} that won't work there` : ""));
  app.changed();
}

function copyClipsTo(clips, from, targets, replace = false) {
  if (!targets.length) { status("There are no other lights", "hint"); return; }
  let left = 0;
  for (const t of targets) {
    const fits = clips.map((c) => clipOnto(c, from, t)).filter((c) => c && !unfit(c, t));
    left += clips.length - fits.length;
    if (replace) app.show.tracks[t].clips = [];
    app.show.tracks[t].clips.push(...fits);
  }
  status(`Copied ${clips.length} effect${clips.length > 1 ? "s" : ""} from ${trackName(from)} to `
    + (targets.length === 1 ? trackName(targets[0]) : `${targets.length} lights`)
    + (left ? `, leaving out ${left} where ${left === 1 ? "it" : "they"} won't work` : ""));
  app.changed();
}

function renderTrackInspector(i) {
  const box = $("inspector");
  const clips = app.show.tracks[i].clips;
  box.replaceChildren();
  const h = document.createElement("h3");
  const g = isGroup(i) && groupById(app.show.tracks[i].device);
  h.textContent = `${isHouse(i) ? "House lane" : g ? `${g.name} group` : trackName(i)}: ${clips.length} effect${clips.length === 1 ? "" : "s"}`;
  box.append(h);
  if (isGroup(i)) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = g
      ? `${membersText(g.members, app.deviceList, 6)}. Effects here run along the group as if it were one strip, or (House effects) across it by where its lights are on the house photo, on top of each light's own effects. Change the group under Setup → Devices.`
      : "This group has been deleted, so its effects don't play. Clear them, or remove the lane.";
    box.append(p);
  }
  const reach = !isLane(i) && trackNote(app.devices[app.show.tracks[i].device]);
  if (reach) {
    const p = document.createElement("p");
    p.className = "hint fit-warning";
    p.textContent = `⚠ ${reach.text}`;
    box.append(p);
  }
  if (isHouse(i)) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = Object.keys(housePositionsAll()).length
      ? "Effects here run across all your lights by where they are on the house photo, on top of each light's own effects. Drag across this lane to add one."
      : "Effects here run across all your lights by where they are on the house photo. Trace your lights under Setup → House first.";
    box.append(p);
  }
  if (!isLane(i) && otherTracks(i).length && clips.length) {
    const target = document.createElement("select");
    target.add(new Option("All other lights", "all"));
    for (const k of otherTracks(i)) target.add(new Option(trackName(k), k));
    const replace = document.createElement("input");
    replace.type = "checkbox";
    const label = document.createElement("label");
    label.append(replace, " Replace their effects");
    box.append("Copy all effects to ", target, label, button("Copy", () => {
      const targets = target.value === "all" ? otherTracks(i) : [Number(target.value)];
      copyClipsTo(clips, i, targets, replace.checked);
    }, "primary"));
  }
  if (clips.length) {
    const owner = `track:${i}`;
    box.append(paletteRow(owner, null,
      button("Recolour this light", () => recolour([i], currentPalette(owner)), "ghost"),
      button("Recolour all lights", () => recolour(app.show.tracks.map((_, k) => k), currentPalette(owner)), "ghost")));

  }
  box.append(button("Copy (Ctrl+C)", copySelection, "ghost"));
  const p = button("Paste here (Ctrl+V)", paste, "ghost");
  p.disabled = !app.clipboard;
  box.append(p);
  if (clips.length) {
    box.append(button(isHouse(i) ? "Clear the House lane" : isGroup(i) ? "Clear this group" : "Clear this light", () => {
      app.show.tracks[i].clips = [];
      app.changed();
    }, "ghost danger"));
  }
  // A track that plays on nothing (its light was removed, or it's a parts-only light's own track)
  // can be taken out of the show, with its effects.
  if (!isHouse(i) && !(isGroup(i) && g) && !playingDev(app.show.tracks[i])) {
    const dead = app.show.tracks.filter((t) => t.device !== HOUSE && !groupById(t.device) && !playingDev(t));
    const remove = async (tracks) => {
      const n = tracks.reduce((s, t) => s + t.clips.length, 0);
      if (n && !(await askYes(`Remove ${tracks.length === 1 ? "this track" : `${tracks.length} tracks`} and ${n} effect${n === 1 ? "" : "s"} from the show?`, { yes: "Remove", danger: true }))) return;
      app.show.tracks = app.show.tracks.filter((t) => !tracks.includes(t));
      app.select(null);
      app.changed();
      layoutPreview();
      timeline.layout();
    };
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = app.devices[app.show.tracks[i].device]
      ? "This light plays its parts only, so this track isn't played."
      : "This light isn't under Setup → Devices any more, so this track isn't played.";
    box.append(p, button("Remove from show", () => remove([app.show.tracks[i]]), "danger"));
    if (dead.length > 1) box.append(button(`Remove all ${dead.length} unplayed tracks`, () => remove(dead), "ghost danger"));
  }
}

// your own effect presets -----------------------------------------------------------
// Saved from a clip, they show in the effect chooser with a ★ and are managed on the Presets tab.
const presetTabPreview = { items: [], started: 0 };
const asPreset = (p) => ({ name: p.name, effect: p.effect, params: p.params, label: p.name, mine: true });

async function loadPresets() {
  try { app.myPresets = (await api("api/presets")).map(asPreset); } catch { app.myPresets = []; }
  renderPresetsTab();
}

let savePresetsTimer = null;
function savePresets() {
  clearTimeout(savePresetsTimer);
  savePresetsTimer = setTimeout(async () => {
    try {
      await api("api/presets", { method: "PUT",
        json: app.myPresets.map(({ name, effect, params }) => ({ name, effect, params })) });
      status("Presets saved", "saved", "presets");
    } catch (e) { status(`Couldn't save presets: ${e.message}`, true, "presets"); }
  }, 400);
}

// A name not yet used by another of that effect's presets.
function freePresetName(effect, base, except = null) {
  const taken = new Set(presetsFor(effect).filter((p) => p !== except).map((p) => p.label.toLowerCase()));
  if (!taken.has(base.toLowerCase())) return base;
  for (let i = 2; ; i++) if (!taken.has(`${base} ${i}`.toLowerCase())) return `${base} ${i}`;
}

// Asks for a name (and whether to keep the colours), then saves the clip's settings as a preset.
function savePresetFrom(clip) {
  const fx = EFFECTS[clip.effect];
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog save-preset-dialog";
  const form = document.createElement("form");
  form.method = "dialog";
  const h = document.createElement("h3");
  h.textContent = `Save as a ${fx.label} preset`;
  const name = document.createElement("input");
  name.required = true;
  name.maxLength = 60;
  name.value = freePresetName(clip.effect, `My ${fx.label.toLowerCase()}`);
  const nl = document.createElement("label");
  nl.append("Name", name);
  const colours = document.createElement("input");
  colours.type = "checkbox";
  colours.checked = true;
  const cl = document.createElement("label");
  cl.append(colours, "Include colours");
  cl.title = "Turn off to save only the movement and other settings, so the preset keeps whatever colours a clip has";
  const hasColours = fx.params.some((p) => p.type === "color");
  cl.hidden = !hasColours;
  const actions = document.createElement("div");
  actions.className = "insp-actions";
  const save = button("Save preset", () => {}, "primary");
  save.type = "submit";
  const cancel = button("Cancel", () => dlg.close(), "ghost");
  cancel.type = "button";
  actions.append(save, cancel);
  form.append(h, nl, cl, actions);
  dlg.append(form);
  form.addEventListener("submit", () => {
    const label = name.value.trim();
    if (!label) return;
    const params = {};
    for (const p of fx.params) {
      if (p.type === "color" && !colours.checked) continue;
      params[p.key] = clip[p.key] ?? p.default;
    }
    const finalName = freePresetName(clip.effect, label);
    app.myPresets.push(asPreset({ name: finalName, effect: clip.effect, params }));
    savePresets();
    renderPresetsTab();
    status(`Saved ★ ${finalName} as a ${fx.label} preset`, "saved");
    renderInspector();
  });
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  name.select();
}

// A window for editing one thing: its title, a body, and a foot of buttons. Escape or ✕ is Cancel.
function editWindow(title) {
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog form-dialog edit-dialog";
  const head = document.createElement("div");
  head.className = "effect-dialog-head";
  const h = document.createElement("h3");
  h.textContent = title;
  const x = button("✕", () => dlg.close(), "ghost");
  x.setAttribute("aria-label", "Close");
  head.append(h, x);
  const body = document.createElement("div");
  body.className = "form-dialog-body";
  const foot = document.createElement("div");
  foot.className = "form-dialog-foot";
  dlg.append(head, body, foot);
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  return { dlg, h, body, foot };
}

// After a window closes, back to the Edit… button of the row it was about.
function focusEdit(listId, name) {
  [...$(listId).querySelectorAll(".show-row")].find((r) => r.querySelector(".show-name")?.textContent === name)
    ?.querySelector("button")?.focus();
}

// A row in the Palettes and Presets lists, like Your shows: a picture, the name and a line of detail,
// then Edit and the rest.
function itemRow({ picture, name, detail, edit, extra = [], label, key = null }) {
  const row = document.createElement("div");
  row.className = "show-row item-row";
  if (key) row.dataset.key = key;
  row.setAttribute("role", "listitem");
  const main = document.createElement("div");
  main.className = "show-main";
  const b = document.createElement("b");
  b.className = "show-name";
  b.textContent = name;
  const d = document.createElement("div");
  d.className = "hint";
  d.textContent = detail;
  main.append(b, d);
  const actions = document.createElement("div");
  actions.className = "group show-actions";
  const e = button("Edit…", edit, "primary");
  e.setAttribute("aria-label", `Edit ${label} ${name}`);
  actions.append(e, ...extra);
  withMore(actions);
  row.append(picture, main, actions);
  return row;
}

// The Presets tab: your presets as a list by effect, each with a live preview. Edit… opens the preset
// in a window with a bigger preview and the same grouped settings as a clip; Save keeps the changes.
let presetEditing = null; // the preset whose row to bring into view after the list is drawn
const presetDialogPreview = { items: [], started: 0 };
const presetPreviewDev = () => app.devices[prefs.get("presetPreviewLight", "")] || null;
const presetClip = (p) => ({ effect: p.effect, start: 0, end: 4, ...chosenParams(p.effect, p, null, null) });
const hasColours = (effect) => EFFECTS[effect].params.some((q) => q.type === "color");
const keepsColours = (p) => EFFECTS[p.effect].params.some((q) => q.type === "color" && q.key in p.params);

// Built-in groups for picking an effect for a preset: lights' effects and the House lane's.
const PRESET_EFFECT_GROUPS = [["Light effects", false], ["House lane effects", true]];

function newPreset() {
  chooseEffect({
    title: "New preset: pick an effect to start from",
    groups: PRESET_EFFECT_GROUPS, dev: presetPreviewDev(), length: 4, palette: null,
    onPick: (key, preset) => {
      const fx = EFFECTS[key];
      const name = freePresetName(key, preset ? `My ${preset.label.toLowerCase()}` : `My ${fx.label.toLowerCase()}`);
      openPresetWindow(null, asPreset({ name, effect: key, params: chosenParams(key, preset, null, null) }));
    },
  });
}

function renderPresetsTab() {
  const list = $("my-presets");
  if (!list) return;
  presetTabPreview.items = [];
  presetTabPreview.started = performance.now();
  renderAiPresetIdeas();
  list.replaceChildren();
  if (!app.myPresets.length) {
    list.innerHTML = `<p class="hint">None yet. Press <b>+ New preset</b>, or select a clip in the editor and press
      <b>Save as preset…</b>.</p>`;
    return;
  }
  const dev = presetPreviewDev();
  for (const [key, fx] of Object.entries(EFFECTS)) {
    if (fx.sceneOnly) continue;
    const mine = app.myPresets.filter((p) => p.effect === key);
    if (!mine.length) continue;
    const h = document.createElement("h3");
    h.className = "item-group";
    h.textContent = fx.label;
    const rows = document.createElement("div");
    rows.className = "show-list";
    rows.setAttribute("role", "list");
    rows.setAttribute("aria-label", `${fx.label} presets`);
    for (const preset of mine) {
      const strip = document.createElement("canvas");
      strip.className = "fx-strip item-strip";
      presetTabPreview.items.push({ canvas: strip, clip: presetClip(preset), dev, preset });
      const shown = Object.keys(preset.params).length;
      const row = itemRow({
        picture: strip, name: preset.name, label: "preset", key: `${preset.effect}:${preset.name}`,
        detail: `${fx.label} · ${keepsColours(preset) ? "with its colours" : "keeps a clip's colours"}`
          + (shown ? "" : " · its settings as they come"),
        edit: () => openPresetWindow(preset),
        extra: [
          button("Rename…", () => { openPresetWindow(preset); document.activeElement?.select?.(); }, "ghost"),
          button("Duplicate", () => {
            const copy = asPreset({ name: freePresetName(preset.effect, `${preset.name} copy`), effect: preset.effect,
              params: structuredClone(preset.params) });
            app.myPresets.splice(app.myPresets.indexOf(preset) + 1, 0, copy);
            placeBeside("presets", `${preset.effect}:${preset.name}`, `${copy.effect}:${copy.name}`);
            presetEditing = copy;
            savePresets();
            renderPresetsTab();
          }, "ghost"),
          button("Delete…", () => deletePreset(preset), "ghost danger"),
        ],
      });
      if (preset === presetEditing) row.classList.add("just-changed");
      rows.append(row);
    }
    list.append(h, rows);
  }
  foldLibraryList("presets", list);
  libraryFolderButtons();
  list.querySelector(".just-changed")?.scrollIntoView({ block: "nearest" });
  presetEditing = null;
}

async function deletePreset(preset) {
  if (!(await askYes(`Delete the preset ${preset.name}? Clips using its settings keep them.`, { yes: "Delete", danger: true }))) return false;
  app.myPresets.splice(app.myPresets.indexOf(preset), 1);
  savePresets();
  const key = `${preset.effect}:${preset.name}`; // so a new one of the same name starts in no folder
  if (folderOf(foldersOf("presets"), key)) saveFolders("presets", moveItems(foldersOf("presets"), [key], ""), "Folders kept");
  renderPresetsTab();
  return true;
}

// Edit a preset (or make the new one, `draft`) in a window. The changes are made to a copy, and only
// kept when you press Save.
function openPresetWindow(preset, draft = null) {
  const work = draft || asPreset({ name: preset.name, effect: preset.effect, params: structuredClone(preset.params) });
  const w = editWindow(preset ? `Edit preset: ${preset.name}` : "New preset");
  w.dlg.classList.add("preset-dialog");
  const draw = () => {
    presetDialogPreview.items = [];
    presetDialogPreview.started = performance.now();
    renderPresetEditor(w.body, presetPreviewDev(), work, { redraw: () => { draw(); w.body.querySelector(".picker-button")?.focus(); },
      changed: () => { for (const item of presetDialogPreview.items) item.clip = presetClip(work); } });
  };
  draw();
  const save = button(preset ? "Save" : "Add preset", () => {
    const name = w.body.querySelector(".preset-name").value.trim();
    if (!name) { status("Give the preset a name", "hint"); w.body.querySelector(".preset-name").focus(); return; }
    work.name = work.label = freePresetName(work.effect, name, preset);
    if (preset) {
      const was = `${preset.effect}:${preset.name}`, now = `${work.effect}:${work.name}`;
      if (was !== now && folderOf(foldersOf("presets"), was)) saveFolders("presets", renameItem(foldersOf("presets"), was, now), "Folders kept");
      Object.assign(preset, { name: work.name, label: work.name, effect: work.effect, params: work.params });
    }
    else { app.myPresets.push(work); placeNew("presets", `${work.effect}:${work.name}`); }
    presetEditing = preset || work;
    savePresets();
    w.dlg.close();
    renderPresetsTab();
    if (work.name !== name) status(`Another ${EFFECTS[work.effect].label} preset is called ${name}, so it's saved as ${work.name}`, "hint");
    focusEdit("my-presets", work.name);
  }, "primary");
  const spacer = document.createElement("span");
  spacer.className = "spacer";
  if (preset) w.foot.append(button("Delete…", async () => { if (await deletePreset(preset)) w.dlg.close(); }, "ghost danger"));
  w.foot.append(spacer, button("Cancel", () => w.dlg.close()), save);
  w.dlg.addEventListener("close", () => { presetDialogPreview.items = []; });
  w.body.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList.contains("preset-name")) save.click(); });
  w.dlg.showModal();
  w.body.querySelector(".preset-name").focus();
}

function renderPresetEditor(box, dev, preset, { changed, redraw }) {
  box.replaceChildren();
  const fx = EFFECTS[preset.effect];

  const head = document.createElement("div");
  head.className = "preset-editor-head";
  const name = document.createElement("input");
  name.className = "preset-name";
  name.value = preset.name;
  name.maxLength = 60;
  name.title = "The preset's name";
  name.setAttribute("aria-label", "Name");
  name.addEventListener("input", () => { preset.name = preset.label = name.value; });
  const effect = pickerButton(fx.label, () => chooseEffect({
    title: `Change the effect of ${preset.name}`,
    groups: PRESET_EFFECT_GROUPS, dev, length: 4, from: { ...preset.params }, current: preset.effect, palette: null,
    onPick: (key, start) => {
      const keep = keepsColours(preset);
      const params = chosenParams(key, start, preset.params);
      if (!keep) for (const q of EFFECTS[key].params) if (q.type === "color") delete params[q.key];
      preset.effect = key;
      preset.params = params;
      redraw();
    },
  }), "Effect");
  effect.title = "Change the effect, or start again from one of its presets";
  const el = document.createElement("label");
  el.append("Effect", effect);
  head.append(name, el);

  // A large looping preview, on a chosen light's segments.
  const previewRow = document.createElement("div");
  previewRow.className = "preset-preview";
  const strip = document.createElement("canvas");
  strip.className = "fx-strip preset-preview-strip";
  presetDialogPreview.items.push({ canvas: strip, clip: presetClip(preset), dev, preset });
  const on = document.createElement("select");
  on.add(new Option("15 segments", ""));
  for (const d of app.deviceList) on.add(new Option(`${d.name} (${d.segments})`, d.id, false, d === dev));
  on.addEventListener("change", () => { prefs.set("presetPreviewLight", on.value); redraw(); });
  const ol = document.createElement("label");
  ol.append("Preview on", on);
  previewRow.append(strip, ol);

  const group = (title) => {
    const g = document.createElement("fieldset");
    g.className = "insp-group";
    const legend = document.createElement("legend");
    legend.className = "section-label";
    legend.textContent = title;
    g.append(legend);
    return g;
  };
  const groups = { colours: group("Colours"), settings: group("Effect settings"), brightness: group("Brightness") };

  // Colours are part of the preset only when ticked; otherwise clips keep their own.
  if (hasColours(preset.effect)) {
    const include = document.createElement("input");
    include.type = "checkbox";
    include.checked = keepsColours(preset);
    include.addEventListener("change", () => {
      for (const q of fx.params) {
        if (q.type !== "color") continue;
        if (include.checked) preset.params[q.key] ??= q.default;
        else delete preset.params[q.key];
      }
      changed();
      redraw();
    });
    const il = document.createElement("label");
    il.append(include, "Include colours");
    il.title = "Turn off to keep whatever colours a clip already has when this preset is picked";
    groups.colours.append(il);
  }
  const colourKeys = [];
  for (const q of fx.params) {
    if (q.type === "color" && !(q.key in preset.params)) continue;
    if (unusedColour(preset.effect, q.key, { ...defaultParams(preset.effect), ...preset.params })) continue;
    if (q.type === "color") colourKeys.push(q.key);
    const target = q.type === "color" ? groups.colours : q.type === "range" ? groups.brightness : groups.settings;
    let input;
    if (q.type === "picture") input = picturePicker(preset.params[q.key] ?? q.default);
    else if (q.faces) input = facePicker(preset.params[q.key] ?? q.default);
    else if (q.type === "select") {
      input = document.createElement("select");
      for (const o of q.options) input.add(new Option(o, o, false, o === (preset.params[q.key] ?? q.default)));
    } else {
      input = document.createElement("input");
      input.type = q.type;
      if (q.type === "number" || q.type === "range") Object.assign(input, { min: q.min, max: q.max, step: q.step });
      if (q.type === "text") input.maxLength = q.max;
      input.value = preset.params[q.key] ?? q.default;
    }
    input.dataset.key = q.key;
    const numeric = q.type === "number" || q.type === "range";
    const shown = document.createElement("span");
    shown.className = "range-value";
    const show = () => { shown.textContent = q.type === "range" ? `${input.value}%` : ""; };
    input.addEventListener("input", () => {
      const v = numeric ? Number(input.value) : input.value;
      if (numeric && !Number.isFinite(v)) return;
      preset.params[q.key] = v;
      show();
      changed();
      if (q.key === "count" && fx.list) redraw();
    });
    if (q.type === "color") input.addEventListener("focus", () => { app.lastColourKey = q.key; });
    show();
    const l = document.createElement("label");
    if (q.type === "range") l.append(input, shown);
    else l.append(q.label, input);
    target.append(l);
  }
  if (colourKeys.length) {
    const setColours = () => {
      for (const k of colourKeys) {
        const input = groups.colours.querySelector(`input[data-key="${k}"]`);
        if (input) input.value = preset.params[k];
      }
      changed();
    };
    groups.colours.append(paletteRow(preset, (c) => {
      preset.params[colourKeys.includes(app.lastColourKey) ? app.lastColourKey : colourKeys[0]] = c;
      setColours();
    }, button("Apply palette", () => {
      const tmp = { effect: preset.effect, ...preset.params };
      applyPalette(tmp, currentPalette(preset).colors);
      if (fx.list) {
        // The whole list: every colour the palette fills, and how many there are.
        for (const k of paletteKeys(preset.effect)) if (k in tmp && k in preset.params) preset.params[k] = tmp[k];
        preset.params.count = tmp.count;
        changed();
        redraw();
        return;
      }
      for (const k of colourKeys) preset.params[k] = tmp[k];
      setColours();
    }, "ghost")));
  }

  box.append(head, previewRow, ...Object.values(groups).filter((g) => g.children.length > 1));
}

// colour palettes ---------------------------------------------------------------
const allPalettes = () => [...PRESET_PALETTES, ...app.palettes];
// The open show's palette, or the Advanced scene's (null for none).
const editorPalette = () => (app.show ? showPalette(app.show, allPalettes()) : null);
// The palette a picker uses: one just picked in that picker (`owner` is what it colours: a clip, a
// track's row, a preset), else the show's, else the last one picked (remembered in this browser).
// A pick in one picker never leaks into another, or into the show's own colours.
const currentPalette = (owner = null) => (owner && app.rowPalette?.owner === owner
  && allPalettes().find((p) => p.name === app.rowPalette.name)) || editorPalette()
  || allPalettes().find((p) => p.name === app.colourPalette) || PRESET_PALETTES[0];

function swatch(color, onclick) {
  const el = document.createElement(onclick ? "button" : "span");
  el.className = "swatch";
  el.style.background = color;
  el.title = color;
  if (onclick) el.addEventListener("click", () => onclick(color));
  return el;
}

// Palette picker for the inspector. Clicking a swatch calls onSwatch with its colour.
function paletteRow(owner, onSwatch, ...actions) {
  const row = document.createElement("div");
  row.className = "palette-row";
  const swatches = document.createElement("span");
  swatches.className = "swatches";
  const fill = () => swatches.replaceChildren(...currentPalette(owner).colors.map((c) => swatch(c, onSwatch)));
  const shown = currentPalette(owner);
  const sel = palettePicker(shown.name, (name) => {
    // With a show palette, picking another here is just for this picker; without one, it's remembered.
    if (editorPalette()) app.rowPalette = { owner, name };
    else { app.colourPalette = name; prefs.set("colourPalette", name); }
    fill();
  }, { title: editorPalette() ? "Colours from a palette (just for this)" : "Colours from a palette", colors: shown.colors });
  fill();
  const label = document.createElement("span");
  label.className = "palette-label";
  label.append("Palette", sel);
  row.append(label, swatches, ...actions);
  if (onSwatch) row.title = "Click a colour to use it in the colour field you last picked";
  return row;
}

// Each light steps through the palette clip by clip, in time order, so lights stay matched.
function recolour(tracks, palette = currentPalette()) {
  const colors = palette.colors;
  let n = 0;
  for (const t of tracks) {
    const clips = [...app.show.tracks[t].clips].sort((a, b) => a.start - b.start);
    let k = 0;
    for (const c of clips) if (applyPalette(c, colors, k)) { k++; n++; }
  }
  if (!n) { status("No effects with colours to recolour", "hint"); return; }
  status(`Recoloured ${n} effect${n > 1 ? "s" : ""} with ${palette.name}`);
  app.changed();
}

async function loadPalettes() {
  try { app.palettes = await api("api/palettes"); } catch { app.palettes = []; }
  renderPalettes();
  renderInspector();
}

let savePalettesTimer = null;
function savePalettes() {
  clearTimeout(savePalettesTimer);
  savePalettesTimer = setTimeout(async () => {
    try {
      await api("api/palettes", { method: "PUT", json: app.palettes });
      status("Palettes saved", "saved", "palettes");
      renderInspector();
    } catch (e) { status(`Couldn't save palettes: ${e.message}`, true, "palettes"); }
  }, 300);
}

function uniqueName(base) {
  const names = new Set(allPalettes().map((p) => p.name));
  let name = base;
  for (let i = 2; names.has(name); i++) name = `${base} ${i}`;
  return name;
}

function renderPalettes() {
  const mine = $("my-palettes"), presets = $("preset-palettes");
  renderAiPaletteIdeas();

  presets.replaceChildren(...PRESET_PALETTES.map((p) => {
    // A card per built-in palette: its colours as one bar, then its name and Copy.
    const card = document.createElement("div");
    card.className = "palette-card";
    const bar = document.createElement("div");
    bar.className = "palette-bar";
    for (const c of p.colors) {
      const el = document.createElement("span");
      el.style.background = c;
      bar.append(el);
    }
    const name = document.createElement("span");
    name.className = "palette-name";
    name.textContent = p.name;
    const copy = button("Copy…", () => openPaletteWindow(null, { name: uniqueName(`My ${p.name}`), colors: [...p.colors] }), "ghost");
    copy.title = "Copy to your palettes, to change it";
    const foot = document.createElement("div");
    foot.className = "palette-foot";
    foot.append(name, copy);
    card.append(bar, foot);
    return card;
  }));
  if (!app.palettes.length) {
    mine.innerHTML = `<p class="hint">None yet. Press <b>+ New palette</b>, or copy a built-in one and change it.</p>`;
    return;
  }
  mine.setAttribute("role", "list");
  mine.setAttribute("aria-label", "Your palettes");
  mine.replaceChildren(...app.palettes.map((p, i) => itemRow({
    picture: paletteBar(p.colors), name: p.name, label: "palette", key: p.name,
    detail: `${p.colors.length} colour${p.colors.length === 1 ? "" : "s"}${p.name === app.colourPalette ? " · in use in the editor" : ""}`,
    edit: () => openPaletteWindow(p),
    extra: [
      button("Rename…", () => { openPaletteWindow(p); document.activeElement?.select?.(); }, "ghost"),
      button("Duplicate", () => {
        const copy = { name: uniqueName(`${p.name} copy`), colors: [...p.colors] };
        app.palettes.splice(i + 1, 0, copy);
        placeBeside("palettes", p.name, copy.name);
        savePalettes();
        renderPalettes();
      }, "ghost"),
      button("Delete…", () => deletePalette(p), "ghost danger"),
    ],
  })));
  foldLibraryList("palettes", mine);
  libraryFolderButtons();
}

// A palette's colours as one bar.
function paletteBar(colors) {
  const bar = document.createElement("div");
  bar.className = "palette-bar";
  for (const c of colors) {
    const el = document.createElement("span");
    el.style.background = c;
    bar.append(el);
  }
  return bar;
}

async function deletePalette(p) {
  if (!(await askYes(`Delete the palette ${p.name}? Effects already coloured with it keep their colours.`, { yes: "Delete", danger: true }))) return false;
  app.palettes.splice(app.palettes.indexOf(p), 1);
  savePalettes();
  if (folderOf(foldersOf("palettes"), p.name)) saveFolders("palettes", moveItems(foldersOf("palettes"), [p.name], ""), "Folders kept");
  renderPalettes();
  return true;
}

// Edit a palette (or make a new one from `draft`) in a window: its name and colours, kept on Save.
function openPaletteWindow(palette, draft = null) {
  const work = draft || { name: palette.name, colors: [...palette.colors] };
  const w = editWindow(palette ? `Edit palette: ${palette.name}` : "New palette");
  w.dlg.classList.add("palette-dialog");
  const name = document.createElement("input");
  name.value = work.name;
  name.maxLength = 60;
  const nl = document.createElement("label");
  nl.className = "field";
  nl.append("Name", name);
  const preview = document.createElement("div");
  const colours = document.createElement("div");
  colours.className = "palette-edit-colours";
  colours.setAttribute("role", "group");
  colours.setAttribute("aria-label", "Colours");
  const ch = document.createElement("span");
  ch.className = "field-label";
  ch.textContent = "Colours";
  const add = button("+ Add a colour", () => { work.colors.push(work.colors.at(-1)); draw(); colours.querySelector("li:last-child input")?.focus(); }, "ghost");
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = "Generate and Recolour use them in this order. Up to 12.";
  const draw = () => {
    preview.replaceChildren(paletteBar(work.colors));
    const list = document.createElement("ol");
    work.colors.forEach((c, k) => {
      const li = document.createElement("li");
      const el = document.createElement("input");
      el.type = "color";
      el.value = c;
      el.setAttribute("aria-label", `Colour ${k + 1}`);
      el.addEventListener("input", () => { work.colors[k] = el.value; preview.replaceChildren(paletteBar(work.colors)); });
      const hex = document.createElement("code");
      hex.textContent = c;
      el.addEventListener("input", () => { hex.textContent = el.value; });
      const up = button("↑", () => {
        [work.colors[k - 1], work.colors[k]] = [work.colors[k], work.colors[k - 1]];
        draw();
        colours.querySelectorAll("li")[k - 1]?.querySelector(k - 1 ? "button" : "input")?.focus();
      }, "ghost");
      up.setAttribute("aria-label", `Move colour ${k + 1} up`);
      up.disabled = k === 0;
      const rm = button("✕", () => {
        work.colors.splice(k, 1);
        draw();
        colours.querySelectorAll("li")[Math.min(k, work.colors.length - 1)]?.querySelector("input")?.focus();
      }, "ghost");
      rm.setAttribute("aria-label", `Remove colour ${k + 1}`);
      rm.disabled = work.colors.length <= 1;
      if (rm.disabled) rm.title = "A palette needs at least one colour";
      li.append(el, hex, up, rm);
      list.append(li);
    });
    colours.replaceChildren(list);
    add.disabled = work.colors.length >= 12;
    add.title = add.disabled ? "A palette holds up to 12 colours" : "";
  };
  draw();
  w.body.append(nl, preview, ch, colours, add, hint);
  const save = button(palette ? "Save" : "Add palette", () => {
    const v = name.value.trim();
    if (!v) { status("Give the palette a name", "hint"); name.focus(); return; }
    if (allPalettes().some((q) => q !== palette && q.name.toLowerCase() === v.toLowerCase())) {
      status("Give each palette its own name", "hint");
      name.select();
      return;
    }
    if (palette) {
      if (app.colourPalette === palette.name) { app.colourPalette = v; prefs.set("colourPalette", v); }
      // The open show follows a renamed palette (others keep the colours they last saved).
      if (app.show?.palette?.name === palette.name && v !== palette.name) { app.show.palette.name = v; app.changed(); }
      if (v !== palette.name && folderOf(foldersOf("palettes"), palette.name)) {
        saveFolders("palettes", renameItem(foldersOf("palettes"), palette.name, v), "Folders kept");
      }
      Object.assign(palette, { name: v, colors: work.colors });
    } else {
      app.palettes.push({ name: v, colors: work.colors });
      placeNew("palettes", v);
    }
    savePalettes();
    w.dlg.close();
    renderPalettes();
    focusEdit("my-palettes", v);
  }, "primary");
  name.addEventListener("keydown", (e) => { if (e.key === "Enter") save.click(); });
  const spacer = document.createElement("span");
  spacer.className = "spacer";
  if (palette) w.foot.append(button("Delete…", async () => { if (await deletePalette(palette)) w.dlg.close(); }, "ghost danger"));
  w.foot.append(spacer, button("Cancel", () => w.dlg.close()), save);
  w.dlg.showModal();
  name.focus();
}

// playlists ---------------------------------------------------------------------------
// Shows played back to back by HA-liday Show itself, so they carry on with the editor closed.
let playlists = [], playlistShows = [], playlistArchived = [], playlistPlaying = null, playlistWatch = null;
let playlistsLoaded = false; // never save over the stored playlists before they've been read
let scheduleState = { now: null, next: {}, scheduled: null, entries: [] }; // the schedule, its clock and next starts

// The Schedule tab (schedulepage.js).
const schedPage = new SchedulePage({
  api, status,
  timesEditor: (holder, opts) => scheduleEditor(holder, opts),
  targets: () => ({
    playlist: playlists.map((p) => ({ id: p.id, name: p.name })),
    show: playlistShows.map((x) => ({ id: x.id, name: x.name })),
    scene: playlistScenes.map((x) => ({ id: x.id, name: x.name })),
  }),
  folders: (type) => foldersOf({ playlist: "playlists", show: "shows", scene: "scenes" }[type]),
  stateChanged: (st) => { scheduleState = st; renderSunPlace(); updateScheduleLinks(); },
});

// For a playlist or scene: what the schedule does with it, and a way to the Schedule tab.
function scheduleLink(type, id) {
  const box = document.createElement("p");
  box.className = "sched-link-line";
  box.dataset.schedType = type;
  box.dataset.schedId = id;
  const text = document.createElement("span");
  text.className = "hint playlist-next";
  const open = button("Open Schedule", () => showView("schedule"), "ghost sched-open");
  const add = button("+ Add to schedule", async () => {
    await flushPlaylists();
    if (type === "scene") await sceneEd.flush?.();
    showView("schedule");
    await schedReady;
    await schedPage.add(type, id);
  }, "ghost sched-add");
  box.append(text, " ", add, " ", open);
  fillScheduleLink(box);
  return box;
}
function fillScheduleLink(box) {
  const { schedType: type, schedId: id } = box.dataset;
  const on = entriesFor(scheduleState.entries || [], type, id).length > 0;
  box.querySelector(".playlist-next").textContent = `${scheduleLine(scheduleState.entries || [], type, id, scheduleState)}.`;
  box.querySelector(".sched-open").hidden = !on;
}
function updateScheduleLinks() {
  for (const box of document.querySelectorAll(".sched-link-line")) fillScheduleLink(box);
  for (const row of document.querySelectorAll("[data-playlist-list] .show-row")) {
    const next = row.querySelector(".playlist-next");
    const line = playlistScheduleNote(row.dataset.playlistId);
    if (next) next.textContent = line;
  }
}
let schedReady = Promise.resolve();

// Your scenes, for Scene blocks: their names, and the first one for a new block.
let playlistScenes = [];
const sceneNames = () => Object.fromEntries(playlistScenes.map((s) => [s.id, s.name]));
function newPlaylistBlock(type) {
  const b = newBlock(type);
  if (type === "scene") b.scene = playlistScenes[0]?.id || "";
  return b;
}

async function loadPlaylists() {
  try {
    await flushPlaylists(); // an edit made just before leaving the page
    [playlists, playlistShows, playlistArchived, playlistScenes] = await Promise.all([api("api/playlists"), api("api/shows"),
      api("api/shows/archived").catch(() => []), api("api/house-scenes").catch(() => [])]);
    playlistsLoaded = true;
  } catch (e) {
    playlistsLoaded = false;
    status(`Couldn't load playlists: ${e.message}`, true);
  }
  await refreshPlaylistStatus();
  renderPlaylists();
  clearInterval(playlistWatch);
  playlistWatch = setInterval(refreshPlaylistStatus, 2000);
}

function stopPlaylistWatch() { clearInterval(playlistWatch); playlistWatch = null; }

async function refreshPlaylistStatus() {
  let st = {};
  try {
    [st, scheduleState] = await Promise.all([api("api/player"), api("api/schedule")]);
  } catch { /* try again next tick */ }
  if (scheduleState.now) {
    const [d, t] = scheduleState.now.split("T");
    $("playlist-clock").textContent = `Schedules go by HA-liday Show's clock, which says ${t} on ${d.split("-").reverse().join("/")}.`
      + (scheduleState.sunset ? ` Sunset today is at ${scheduleState.sunset}.` : "");
  }
  if (scheduleState.entries) {
    schedPage.state = scheduleState;
    schedPage.notes();
  }
  renderSunPlace();
  updateScheduleLinks();
  const now = st.playlist ? { ...st.playlist, show: st.playing ? st.show : null, block: st.block || null, name: st.playlist.name } : null;
  playlistPlaying = now;
  const nowText = !now ? ""
    : `▶ Playing ${now.name}: ${now.show ? (playlistShows.find((x) => x.id === now.show)?.name || now.show)
      : now.block ? playlistBlockLabel(now.block, sceneNames()) : "a pause"}`
      + (st.playlist?.finishing ? ". Its time is up, so it stops when this show ends." : "");
  for (const p of document.querySelectorAll("[data-playlist-now]")) p.textContent = nowText;
  markPlaylistPlaying();
}

// Marks what's playing without redrawing, so a name being typed isn't lost.
function markPlaylistPlaying() {
  const byId = playlistShowById();
  for (const row of document.querySelectorAll("[data-playlist-list] .show-row")) {
    const playing = playlistPlaying?.id === row.dataset.playlistId;
    row.classList.toggle("playing", playing);
    const play = row.querySelector(".playlist-play");
    play.textContent = playing ? "■ Stop" : "▶ Play";
    play.disabled = !playing && play.dataset.empty === "1";
  }
  const pl = openPlaylist();
  if (!pl || $("view-playlist").hidden) return;
  const playing = playlistPlaying?.id === pl.id;
  for (const li of document.querySelectorAll("#pl-order > li[data-k]")) {
    li.classList.toggle("current", playing && (li.dataset.show ? playlistPlaying.show === li.dataset.show
      : !!li.dataset.blockId && playlistPlaying.block?.id === li.dataset.blockId));
  }
  const play = $("pl-play");
  const empty = !playlistPlayable(itemsOf(pl), byId);
  play.textContent = playing ? "■ Stop" : "▶ Play";
  play.disabled = !playing && empty;
  play.title = !playing && empty ? "Add a saved show, a scene or a block first" : "";
}

// Where sunset is worked out for: shown once a playlist starts at sunset.
function renderSunPlace() {
  const form = $("sun-place");
  const usesSunset = (scheduleState.entries || []).some((e) => e.on && e.start === "sunset");
  const loc = scheduleState.location;
  form.hidden = !usesSunset && !(loc?.source === "you");
  if (form.hidden || form.contains(document.activeElement)) return;
  $("sun-place-text").textContent = !loc
    ? "Sunset times need to know where you are. Type your latitude and longitude (on Google Maps, right-click your house and click the numbers at the top to copy them)."
    : loc.source === "ha" ? `Sunset times are for Home Assistant's location (${loc.lat}, ${loc.lon}). Type another place to use that instead.`
      : `Sunset times are for ${loc.lat}, ${loc.lon}.`;
  $("sun-lat").value = loc?.source === "you" ? loc.lat : "";
  $("sun-lon").value = loc?.source === "you" ? loc.lon : "";
  $("sun-place-clear").hidden = loc?.source !== "you";
}

async function saveSunPlace(e) {
  e.preventDefault();
  // "51.5074, -0.1278" (as Google Maps copies it) pasted into the first box fills both. Only a comma
  // with a space after it, or a space, splits them, so a decimal comma ("51,5") isn't taken apart.
  const both = $("sun-lon").value.trim() ? [] : $("sun-lat").value.trim().split(/\s*,\s+|\s+/);
  const [lat, lon] = both.length === 2 ? both : [$("sun-lat").value, $("sun-lon").value];
  try {
    if (!lat.trim() || !String(lon).trim()) throw new Nudge("Type both a latitude and a longitude");
    scheduleState = await api("api/location", { method: "PUT", json: { lat: lat.trim(), lon: String(lon).trim() } });
    status("Saved where you are, for sunset times", "saved", "location");
  } catch (err) { status(err.message, errorKind(err), "location"); }
  document.activeElement?.blur();
  refreshPlaylistStatus();
}

// A playlist's line in Your playlists: what the schedule does with it (empty when it isn't on it).
function playlistScheduleNote(id) {
  const entries = scheduleState.entries || [];
  return entriesFor(entries, "playlist", id).length ? `${scheduleLine(entries, "playlist", id, scheduleState)}.` : "";
}

// Setup → Live music (livemusic.py) ---------------------------------------
// While the page is open it asks a few times a second what the chosen WLED hears.
let liveTimer = null, liveView = null;
function startLiveMusic() {
  if (liveTimer) return;
  if (!$("lm-bands").children.length) for (let i = 0; i < 16; i++) $("lm-bands").append(document.createElement("span"));
  const tick = async () => {
    try { renderLiveMusic(await api("api/live-music")); } catch { /* next time */ }
  };
  tick();
  liveTimer = setInterval(tick, 250);
}
function stopLiveMusic() { clearInterval(liveTimer); liveTimer = null; }

function renderLiveMusic(v) {
  liveView = v;
  const sel = $("lm-source");
  if (document.activeElement !== sel) {
    const opts = [["any", "Any WLED that sends sound"], ...v.sending.map((s) => [s.ip, `${s.name}${s.name === s.ip ? "" : ` · ${s.ip}`}`])];
    if (v.settings.source !== "any" && !opts.some(([ip]) => ip === v.settings.source)) opts.push([v.settings.source, `${v.settings.source} (not heard lately)`]);
    const key = JSON.stringify(opts);
    if (sel.dataset.key !== key) {
      sel.replaceChildren(...opts.map(([value, label]) => new Option(label, value)));
      sel.dataset.key = key;
    }
    sel.value = v.settings.source;
  }
  if (document.activeElement !== $("lm-from")) $("lm-from").value = v.settings.from;
  const old = v.sending.filter((s) => s.old);
  const note = !v.listening ? `HA-liday Show couldn't listen for sound: ${v.error || "unknown reason"}.`
    : !v.now && old.length ? `${old[0].name} sends sound in an older format. Update its WLED to 0.14 or later.`
      : !v.now ? "Not hearing any WLED yet. On the WLED with the microphone, turn on sending its sound to other devices (see the guide)."
        : "";
  $("lm-note").hidden = !note;
  $("lm-note-text").textContent = note;
  $("lm-badge").hidden = !v.now;
  $("lm-badge").textContent = v.music ? "✓ Hearing music" : "✓ Hearing sound, quieter than music";
  $("lm-levels").classList.toggle("is-quiet", !v.now);
  const n = v.now || {};
  for (const k of ["loud", "bass", "mid", "treble"]) {
    const val = n[k === "loud" ? "loudness" : k];
    $(`lm-${k}`).style.width = `${val ?? 0}%`;
    $(`lm-${k}-n`).value = val == null ? "—" : `${val}%`;
  }
  $("lm-beat").classList.toggle("on", !!n.beat);
  [...$("lm-bands").children].forEach((b, i) => { b.style.height = `${n.bands?.[i] ?? 0}%`; });
}

async function saveLiveMusic(change) {
  try { renderLiveMusic(await api("api/live-music", { method: "PUT", json: change })); status("Live music saved", "saved", "live"); }
  catch (e) { status(`Couldn't save Live music: ${e.message}`, true, "live"); }
}

// A schedule entry's times, days and (optionally) dates, for the Schedule tab: `pl.schedule` is the
// entry. `onChange` saves it; `noteFor` says when it next plays.
function scheduleEditor(pl, { onChange, noteFor, label = " On" }) {
  const box = document.createElement("div");
  const on = document.createElement("input");
  on.type = "checkbox";
  on.checked = !!pl.schedule?.on;
  const onLabel = document.createElement("label");
  onLabel.append(on, label);
  const body = document.createElement("div");
  body.className = "playlist-schedule";
  const note = document.createElement("p");
  note.className = "hint playlist-next";
  const changed = () => {
    onChange();
    note.textContent = noteFor(pl);
    // After the save, for the new next start.
    setTimeout(async () => { await refreshPlaylistStatus(); note.textContent = noteFor(pl); }, 1500);
  };
  const draw = () => {
    body.hidden = !pl.schedule?.on;
    body.replaceChildren();
    if (!pl.schedule?.on) return;
    const s = pl.schedule;
    const time = (key, label) => {
      const el = document.createElement("input");
      el.type = "time";
      el.value = s[key];
      el.setAttribute("aria-label", label);
      el.addEventListener("change", () => {
        const other = key === "start" ? s.end : s.start;
        if (!el.value || el.value === other) {
          status("The start and end need different times", "hint");
          el.value = s[key];
          return;
        }
        s[key] = el.value;
        changed();
        draw();
      });
      return el;
    };
    const times = document.createElement("div");
    times.className = "row";
    const kind = document.createElement("select");
    kind.setAttribute("aria-label", "Start at");
    kind.add(new Option("a time", "time"));
    kind.add(new Option("sunset", "sunset"));
    kind.value = s.start === "sunset" ? "sunset" : "time";
    kind.addEventListener("change", () => {
      if (kind.value === "sunset") { s.start = "sunset"; s.offset = 0; } else { s.start = s.end === "17:00" ? "16:00" : "17:00"; delete s.offset; }
      changed();
      draw();
    });
    times.append("From", kind);
    if (s.start === "sunset") {
      const mins = document.createElement("input");
      mins.type = "number";
      mins.min = 0;
      mins.max = 180;
      mins.step = 5;
      mins.value = Math.abs(s.offset || 0);
      mins.setAttribute("aria-label", "Minutes from sunset");
      const side = document.createElement("select");
      side.setAttribute("aria-label", "Before or after sunset");
      side.add(new Option("minutes after", "after"));
      side.add(new Option("minutes before", "before"));
      side.value = (s.offset || 0) < 0 ? "before" : "after";
      const set = () => {
        const m = Math.min(Math.max(Math.round(Number(mins.value) || 0), 0), 180);
        mins.value = m;
        s.offset = side.value === "before" ? -m : m;
        changed();
      };
      mins.addEventListener("change", set);
      side.addEventListener("change", set);
      times.append("(", mins, side, ")");
    } else times.append(time("start", "Start time"));
    times.append("to", time("end", "End time"));
    if (s.start === "sunset" ? s.end < "12:00" : s.end <= s.start) times.append(" (the next day)");
    if (s.start === "sunset" && s.end >= "12:00" && s.end < "22:00") {
      const warn = document.createElement("span");
      warn.className = "hint";
      warn.textContent = "On evenings the sun sets after this, it won't play.";
      times.append(warn);
    }
    const days = document.createElement("div");
    days.className = "day-chips";
    DAYS.forEach((name, d) => {
      const c = document.createElement("input");
      c.type = "checkbox";
      c.checked = s.days.includes(d);
      c.addEventListener("change", () => {
        s.days = c.checked ? [...s.days, d].sort() : s.days.filter((x) => x !== d);
        changed();
      });
      const l = document.createElement("label");
      l.append(c, name);
      days.append(l);
    });
    const dated = document.createElement("input");
    dated.type = "checkbox";
    dated.checked = !!s.from;
    const datesRow = document.createElement("div");
    datesRow.className = "row";
    const dl = document.createElement("label");
    dl.append(dated, " Only between");
    datesRow.append(dl);
    const pick = (key) => {
      const day = document.createElement("select"), month = document.createElement("select");
      for (let k = 1; k <= 31; k++) day.add(new Option(String(k), String(k).padStart(2, "0")));
      MONTHS.forEach((m, k) => month.add(new Option(m, String(k + 1).padStart(2, "0"))));
      day.setAttribute("aria-label", key === "from" ? "First day" : "Last day");
      month.setAttribute("aria-label", key === "from" ? "First month" : "Last month");
      [month.value, day.value] = s[key].split("-");
      const set = () => {
        const most = new Date(Date.UTC(2000, Number(month.value), 0)).getUTCDate(); // 29 in February
        if (Number(day.value) > most) day.value = String(most).padStart(2, "0");
        s[key] = `${month.value}-${day.value}`;
        changed();
      };
      day.addEventListener("change", set);
      month.addEventListener("change", set);
      return [day, month];
    };
    if (s.from) datesRow.append(...pick("from"), "and", ...pick("to"), "every year");
    dated.addEventListener("change", () => {
      if (dated.checked) {
        // From today on HA-liday Show's clock, for a week.
        const md = (d) => `${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
        const today = new Date(`${(scheduleState.now || new Date().toISOString()).slice(0, 10)}T00:00Z`);
        s.from = md(today);
        s.to = md(new Date(today.getTime() + 6 * 86400000));
      } else s.from = s.to = "";
      changed();
      draw();
    });
    body.append(times, days, datesRow);
  };
  on.addEventListener("change", () => {
    pl.schedule = { ...(pl.schedule || DEFAULT_SCHEDULE), days: [...(pl.schedule || DEFAULT_SCHEDULE).days], on: on.checked };
    changed();
    draw();
  });
  draw();
  note.textContent = noteFor(pl);
  box.append(onLabel, body, note);
  return box;
}

let savePlaylistsTimer = null;
function savePlaylists() {
  if (!playlistsLoaded) return;
  clearTimeout(savePlaylistsTimer);
  savePlaylistsTimer = setTimeout(async () => {
    try {
      await api("api/playlists", { method: "PUT", json: playlists });
      savePlaylistsTimer = null;
      status("Playlists saved", "saved", "playlists");
      bakeBlocks();
    } catch (e) { status(`Couldn't save playlists: ${e.message}`, true, "playlists"); }
  }, 300);
}

async function flushPlaylists() {
  if (!savePlaylistsTimer || !playlistsLoaded) return;
  clearTimeout(savePlaylistsTimer);
  savePlaylistsTimer = null;
  await api("api/playlists", { method: "PUT", json: playlists });
  await bakeBlocks();
}

// A playlist's colour, off and effect blocks play baked frames, as shows do, made here from
// effects.js. They're made again whenever a block or your lights change, or when HA-liday Show has
// none for a block (after an import, say). Which settings each was made with is kept in this
// browser; another browser makes them again once.
let blocksBaking = null, blocksAgain = false;
const lightsKey = () => lightsBakeKey(app.deviceList);

function bakeBlocks() {
  if (blocksBaking) { blocksAgain = true; return blocksBaking; }
  blocksBaking = (async () => {
    do {
      blocksAgain = false;
      try { await bakeBlocksOnce(); } catch (e) { status(`Couldn't get a playlist's blocks ready: ${e.message}`, true, "playlists"); }
    } while (blocksAgain);
    blocksBaking = null;
  })();
  return blocksBaking;
}

async function bakeBlocksOnce() {
  if (!playlistsLoaded || !app.deviceList?.length || onPlan()) return;
  const { baked } = await api("api/blocks");
  const have = new Set(baked);
  const made = prefs.get("blockBakes", {});
  const lk = lightsKey();
  const todo = playlists.flatMap((p) => itemsOf(p)).filter((x) => ["off", "colour", "effect"].includes(x.type)
    && (!have.has(x.id) || made[x.id] !== bakeKey(x, lk)));
  for (const block of todo) {
    const lights = app.deviceList;
    const probe = blockShow(block, lights, PLAYLIST_MAX_BLOCK_S);
    const trackOf = (id) => probe.tracks.find((tr) => tr.device === id);
    const look = (t) => lights.flatMap((l) => [...composeLight(l, trackOf, t)]);
    const loop = loopLength(block, FPS, look);
    await picturesReady;
    const blob = await bakeOff(blockShow(block, lights, loop), app.devices, FPS);
    const path = `api/blocks/${encodeURIComponent(block.id)}/baked`;
    try {
      await sendBaked(api, path, blob);
    } catch (e) {
      if (/no such building block/.test(e.message)) continue; // taken out meanwhile
      throw e;
    }
    made[block.id] = bakeKey(block, lk);
  }
  // Forget blocks that have gone.
  const ids = new Set(playlists.flatMap((p) => itemsOf(p)).map((x) => x.id));
  for (const id of Object.keys(made)) if (!ids.has(id)) delete made[id];
  prefs.set("blockBakes", made);
}

// Whenever HA-liday Show opens in a browser, and when your lights change, so blocks a schedule
// starts are ready even if the Playlist editor hasn't been opened since.
async function keepBlocksReady() {
  try {
    if (!playlistsLoaded) {
      const found = await api("api/playlists");
      if (!playlistsLoaded) { playlists = found; playlistsLoaded = true; }
    }
    await bakeBlocks();
  } catch { /* the Playlist editor tries again */ }
}

let openPlaylistId = null; // the playlist open in the Playlist editor
const openPlaylist = () => playlists.find((p) => p.id === openPlaylistId) || null;
const playlistShowById = () => Object.fromEntries(playlistShows.map((x) => [x.id, x]));

function renderPlaylists() {
  renderPlaylistLists();
  if (!$("view-playlist").hidden) renderPlaylistEditor();
  markPlaylistPlaying();
}

// Your playlists (the Playlist editor's start) and Library → Playlists.
function renderPlaylistLists() {
  const rows = playlistRows(playlists, playlistShows);
  for (const b of document.querySelectorAll("[data-playlist-new]")) b.disabled = !playlistsLoaded;
  for (const box of document.querySelectorAll("[data-playlist-list]")) {
    if (!rows.length) {
      box.removeAttribute("role");
      box.innerHTML = playlistsLoaded ? `<p class="hint">No playlists yet. Press <b>+ New playlist</b> to make one.</p>` : "";
      continue;
    }
    box.setAttribute("role", "list");
    box.setAttribute("aria-label", "Your playlists");
    box.replaceChildren(...rows.map(playlistRow));
    foldLibraryList("playlists", box);
  }
  libraryFolderButtons();
  updateScheduleLinks();
}

function playlistRow(r) {
  const row = document.createElement("div");
  row.className = "show-row";
  row.setAttribute("role", "listitem");
  row.dataset.playlistId = r.id;
  const main = document.createElement("div");
  main.className = "show-main";
  const name = document.createElement("b");
  name.className = "show-name";
  name.textContent = r.name;
  const details = document.createElement("div");
  details.className = "hint";
  details.textContent = r.details;
  const next = document.createElement("div");
  next.className = "hint playlist-next";
  main.append(name, details, next);
  const actions = document.createElement("div");
  actions.className = "group show-actions";
  const open = button("Edit", () => openPlaylistEditor(r.id), "primary");
  open.setAttribute("aria-label", `Edit ${r.name}`);
  const play = button("▶ Play", () => { const pl = playlists.find((x) => x.id === r.id); if (pl) togglePlaylist(pl); }, "ghost playlist-play");
  play.dataset.empty = r.playable ? "0" : "1";
  if (!r.playable) play.title = "Add a saved show, a scene or a block first";
  const dup = button("Duplicate", () => {
    const pl = playlists.find((x) => x.id === r.id);
    if (!pl || !playlistsLoaded) return;
    const copy = copyPlaylist(pl, playlists.map((x) => x.name));
    playlists.splice(playlists.indexOf(pl) + 1, 0, copy);
    placeBeside("playlists", pl.id, copy.id);
    savePlaylists();
    renderPlaylists();
    status(`Made ${copy.name}`, "saved", "playlists");
  }, "ghost");
  dup.setAttribute("aria-label", `Duplicate ${r.name}`);
  const ren = button("Rename…", async () => {
    const pl = playlists.find((x) => x.id === r.id);
    if (!pl || !playlistsLoaded) return;
    const name = await askText("Rename the playlist", { value: pl.name,
      check: (v) => (playlists.some((x) => x !== pl && x.name.toLowerCase() === v.toLowerCase()) ? `There's already a playlist called ${v}` : "") });
    if (!name || name === pl.name) return;
    pl.name = name.slice(0, 80);
    savePlaylists();
    renderPlaylists();
  }, "ghost");
  ren.setAttribute("aria-label", `Rename ${r.name}`);
  const del = button("Delete…", async () => {
    const pl = playlists.find((x) => x.id === r.id);
    if (pl && await deletePlaylist(pl)) renderPlaylists();
  }, "ghost");
  del.setAttribute("aria-label", `Delete ${r.name}`);
  actions.append(open, play, ren, dup, del);
  withMore(actions, 2);
  row.append(main, actions);
  return row;
}

function openPlaylistEditor(id) {
  openPlaylistId = id;
  app.playlistChosen = true;
  showView("playlist");
}

async function togglePlaylist(pl) {
  try {
    if (playlistPlaying?.id === pl.id) await api("api/player/stop", { method: "POST" });
    else {
      await flushPlaylists();
      await bakeBlocks();
      await api(`api/playlists/${encodeURIComponent(pl.id)}/play`, { method: "POST" });
      status(`Playing ${pl.name}. It carries on until you press Stop, even with this page closed.`);
    }
  } catch (e) { status(e.message, true); }
  refreshPlaylistStatus();
}

async function deletePlaylist(pl) {
  if (!(await askYes(`Delete the playlist "${pl.name}"? Its shows are kept.`, { yes: "Delete", danger: true }))) return false;
  if (playlistPlaying?.id === pl.id) await api("api/player/stop", { method: "POST" }).catch(() => {});
  playlists = playlists.filter((x) => x !== pl);
  savePlaylists();
  return true;
}

function newPlaylist() {
  if (!playlistsLoaded) return;
  const taken = new Set(playlists.map((p) => p.name.toLowerCase()));
  let name = "My playlist";
  for (let k = 2; taken.has(name.toLowerCase()); k++) name = `My playlist ${k}`;
  const pl = { id: `pl-${Date.now().toString(36)}`, name, shows: [], gap: 0, items: [] };
  playlists.push(pl);
  placeNew("playlists", pl.id);
  savePlaylists();
  openPlaylistEditor(pl.id);
}

// The Playlist editor ---------------------------------------------------------------
function renderPlaylistEditor() {
  const pl = openPlaylist();
  if (!pl) {
    if (playlistsLoaded) { app.playlistChosen = false; showView("playlist", { push: false }); }
    return;
  }
  pl.items = itemsOf(pl);
  if (document.activeElement !== $("pl-name")) $("pl-name").value = pl.name;
  renderBlockPalette();
  renderPlaylistBin();
  renderPlaylistOrder();
  $("pl-schedule").replaceChildren(scheduleLink("playlist", pl.id));
}

const showHue = (k) => (k * 67 + 200) % 360; // each place in the order has its own colour, on the strip too

function cardShell(cls) {
  const li = document.createElement("li");
  li.className = `pl-card ${cls}`;
  const grip = document.createElement("span");
  grip.className = "pl-grip";
  grip.textContent = "⠿";
  grip.title = "Drag";
  grip.setAttribute("aria-hidden", "true");
  const text = document.createElement("div");
  text.className = "pl-card-text";
  li.append(grip, text);
  return [li, text];
}

function showCard(show, id) {
  const [li, text] = cardShell("pl-show");
  li.dataset.show = id;
  const name = document.createElement("b");
  const shelved = !show && playlistArchived.find((x) => x.id === id);
  name.textContent = show ? show.name : shelved ? shelved.name : "Deleted show";
  const details = document.createElement("span");
  details.className = "hint";
  details.textContent = shelved ? "Archived, so skipped until it's restored"
    : !show ? "Skipped"
      : [songName(show.song) || "No song", fmtLength(show.duration), show.baked ? "" : "not saved yet, so skipped",
        show.in_progress ? "in progress" : ""].filter(Boolean).join(" · ");
  li.classList.toggle("unplayable", !show?.baked);
  text.append(name, details);
  return li;
}

// The swatch at the left of a block's card, as on the strip.
function blockSwatch(type, colour) {
  const s = document.createElement("span");
  s.className = `pl-swatch pl-swatch-${type}`;
  if (type === "colour") s.style.background = colour;
  s.setAttribute("aria-hidden", "true");
  return s;
}

// Building blocks, to drag into the running order like a show.
function renderBlockPalette() {
  $("pl-blocks").replaceChildren(...Object.entries(PLAYLIST_BLOCKS).map(([type, b]) => {
    const [li, text] = cardShell("pl-block-card");
    li.dataset.block = type;
    text.before(blockSwatch(type, "#ff0000"));
    const name = document.createElement("b");
    name.textContent = b.label;
    const hint = document.createElement("span");
    hint.className = "hint";
    hint.textContent = b.hint;
    text.append(name, hint);
    const add = button("+", () => changeOrder(inserted(openPlaylist().items, newPlaylistBlock(type)), true), "ghost pl-add");
    add.title = "Add at the end";
    add.setAttribute("aria-label", `Add ${b.label} at the end`);
    li.append(add);
    if (type === "scene" && !playlistScenes.length) {
      // Nothing to pick yet: say where scenes come from, and don't let one be dragged in.
      hint.textContent = "Make a scene in the Scene editor first";
      add.disabled = true;
      li.classList.add("pl-disabled");
      return li;
    }
    li.addEventListener("pointerdown", (e) => dragCard(e, li, () => newPlaylistBlock(type), null));
    return li;
  }));
}

function renderPlaylistBin() {
  const pl = openPlaylist();
  if (!pl) return;
  // Your shows go into their Library folders, like Library → Shows; finding looks in every folder.
  const folders = foldersOf("shows");
  const byId = new Map(playlistShows.map((s) => [s.id, s]));
  const view = browse({ folders, keys: [...byId.keys()], at: prefs.get("folderAt.playlistShows", ""),
    find: $("pl-filter").value, nameOf: (id) => byId.get(id).name });
  const go = (id) => {
    prefs.set("folderAt.playlistShows", id);
    renderPlaylistBin();
    $("pl-bin").querySelector(".folder-go, .link-button, .pl-add")?.focus();
  };
  const shows = view.items.map(({ key }) => byId.get(key)).sort((a, b) => a.name.localeCompare(b.name));
  const path = document.createElement("li");
  path.className = "pl-bin-path";
  pathNav(Object.assign(path.appendChild(document.createElement("nav")), { className: "folder-path" }), view.trail, "Shows", go);
  path.hidden = !view.trail.length;
  const subs = view.subs.map((sub) => folderButton(sub, "show", go, "li"));
  $("pl-bin").replaceChildren(path, ...subs, ...shows.map((s) => {
    const li = showCard(s, s.id);
    if (view.finding) {
      const where = pathText(folders, s.id);
      if (where) li.querySelector(".hint")?.after(Object.assign(document.createElement("span"), { className: "hint", textContent: `in ${where}` }));
    }
    const add = button("+", () => changeOrder(inserted(openPlaylist().items, { type: "show", id: s.id }), true), "ghost pl-add");
    add.title = "Add at the end";
    add.setAttribute("aria-label", `Add ${s.name} at the end`);
    li.append(add);
    li.addEventListener("pointerdown", (e) => dragCard(e, li, () => ({ type: "show", id: s.id }), null));
    return li;
  }));
  if (!shows.length && !subs.length) {
    $("pl-bin").append(Object.assign(document.createElement("li"), { className: "hint pl-empty",
      textContent: !playlistShows.length ? "No shows yet. Make one in the Show editor first."
        : view.finding ? "No shows match that." : "No shows in this folder." }));
  }
  markFull();
}

// + is greyed out once a playlist is full.
function markFull() {
  const pl = openPlaylist();
  if (!pl) return;
  for (const b of document.querySelectorAll("#pl-bin .pl-add, #pl-blocks .pl-add")) {
    const show = !!b.closest("#pl-bin");
    b.disabled = !fitsPlaylist(pl.items, { type: show ? "show" : "pause" });
    b.title = b.disabled ? (show ? `A playlist holds up to ${PLAYLIST_MAX} shows` : "This playlist is full") : "Add at the end";
  }
}

// A block's own settings, on its card in the running order.
function blockEditor(block) {
  const box = document.createElement("div");
  box.className = "pl-block-edit";
  const changed = (redraw = false) => {
    savePlaylists();
    if (redraw) renderPlaylistOrder();
    else drawPlaylistStrip();
  };
  const secs = document.createElement("input");
  secs.type = "number";
  secs.min = 0.5;
  secs.max = PLAYLIST_MAX_BLOCK_S;
  secs.step = 0.5;
  secs.value = block.seconds;
  secs.setAttribute("aria-label", "Seconds");
  secs.addEventListener("change", () => {
    const v = Math.min(Math.max(Math.round(Number(secs.value) * 10) / 10 || 0, 0.5), PLAYLIST_MAX_BLOCK_S);
    block.seconds = v;
    secs.value = v;
    changed(true);
  });
  const sl = document.createElement("label");
  sl.append(secs, " seconds");
  box.append(sl);
  if (block.type === "scene") {
    const chosen = playlistScenes.find((s) => s.id === block.scene);
    box.append(pickerButton(chosen ? chosen.name : "A scene that's gone: pick another",
      () => pickInFolders("scenes", playlistScenes.map((s) => ({ key: s.id, name: s.name })), {
        title: "Scene for this block", current: block.scene,
        onPick: (id) => { block.scene = id; changed(true); },
      }), "Scene"));
  }
  if (block.type === "colour") {
    const c = document.createElement("input");
    c.type = "color";
    c.value = block.colour;
    c.setAttribute("aria-label", "Colour");
    c.addEventListener("change", () => { block.colour = c.value; changed(true); });
    box.append(c);
  }
  if (block.type === "effect") {
    // The Show editor's effect window, with moving previews and presets; colours carry over.
    const clip = { effect: block.effect, ...defaultParams(block.effect), ...block.params };
    const presets = presetsFor(block.effect);
    const currentPreset = [...presets].reverse().find((pr) => matchesPreset(pr, clip)) || null;
    const eff = pickerButton(`${EFFECTS[block.effect]?.label || block.effect}${currentPreset ? ` · ${presetLabel(currentPreset)}` : ""}`,
      () => chooseEffect({
        title: "Effect for this block", groups: [[null, false]], length: 6, palette: null,
        current: block.effect, currentPreset, only: PLAYLIST_BLOCK_EFFECTS,
        paramsFor: (key) => chosenParams(key, null, clip, null),
        onPick: (key, preset) => {
          if (key === block.effect) {
            // Same effect: a preset only changes the settings it names, Default resets the rest.
            block.params = preset ? { ...block.params, ...presetParams(preset, clip) } : chosenParams(key, null, clip, null);
          } else {
            block.effect = key;
            block.params = chosenParams(key, preset, clip, null);
          }
          changed(true);
        },
      }), "Effect");
    const colours = button("Colours…", async () => {
      const name = await pickPalette({ title: "Colours for this block", ...paletteChoices() });
      const p = allPalettes().find((q) => q.name === name);
      if (!p) return;
      const c = { effect: block.effect, ...block.params };
      applyPalette(c, p.colors);
      for (const k of [...paletteKeys(block.effect), "count"]) if (k in c) block.params[k] = c[k];
      changed(true);
    }, "ghost");
    colours.title = "Colour this block from one of your palettes";
    colours.hidden = !paletteKeys(block.effect).length;
    const sw = document.createElement("span");
    sw.className = "pl-colours";
    for (const k of usedColourKeys(block.effect, clip)) {
      const s = document.createElement("span");
      s.style.background = clip[k];
      sw.append(s);
    }
    box.append(eff, colours, sw);
  }
  return box;
}

function drawPlaylistStrip() {
  const pl = openPlaylist();
  if (!pl) return;
  const byId = playlistShowById();
  $("pl-summary").textContent = playlistSummary(pl.items, byId);
  const s = playlistStrip(pl.items, byId, sceneNames());
  $("pl-strip").hidden = !s.blocks.length;
  $("pl-strip").replaceChildren(...s.blocks.map((b) => {
    const el = document.createElement("span");
    el.className = `pl-block pl-block-${b.type}`;
    el.style.left = `${b.start * 100}%`;
    el.style.width = `${b.width * 100}%`;
    if (b.type === "show") el.style.setProperty("--hue", showHue(b.k));
    if (b.type === "colour") el.style.background = b.colour;
    el.title = `${b.k + 1}. ${b.name}${b.type === "show" ? `, ${fmtLength(b.seconds)}` : ""}`;
    if (b.width > 0.08 && b.type === "show") el.textContent = b.name;
    return el;
  }));
  $("pl-strip").setAttribute("aria-label", `What plays each time round: ${s.blocks.map((b) => b.name).join(", ")}`);
}

function renderPlaylistOrder() {
  const pl = openPlaylist();
  if (!pl) return;
  const byId = playlistShowById();
  drawPlaylistStrip();
  const order = $("pl-order");
  const items = pl.items;
  order.replaceChildren(...items.map((item, k) => {
    let li;
    if (item.type === "show") {
      li = showCard(byId[item.id], item.id);
      li.style.setProperty("--hue", showHue(k));
    } else {
      const [card, text] = cardShell(`pl-block-card pl-in-order pl-${item.type}`);
      li = card;
      li.dataset.blockId = item.id;
      text.before(blockSwatch(item.type, item.colour));
      const name = document.createElement("b");
      name.textContent = playlistBlockLabel(item, sceneNames());
      const hint = document.createElement("span");
      hint.className = "hint";
      hint.textContent = PLAYLIST_BLOCKS[item.type]?.hint || "";
      text.append(name, hint, blockEditor(item));
    }
    li.dataset.k = k;
    const what = li.querySelector("b").textContent;
    const n = document.createElement("span");
    n.className = "pl-number";
    n.textContent = k + 1;
    li.querySelector(".pl-grip").after(n);
    const up = button("↑", () => changeOrder(moved(openPlaylist().items, k, k - 1)), "ghost");
    up.title = "Play earlier";
    up.setAttribute("aria-label", `Play ${what} earlier`);
    up.disabled = k === 0;
    const down = button("↓", () => changeOrder(moved(openPlaylist().items, k, k + 2)), "ghost");
    down.title = "Play later";
    down.setAttribute("aria-label", `Play ${what} later`);
    down.disabled = k === items.length - 1;
    const rm = button("✕", () => changeOrder(openPlaylist().items.filter((_, j) => j !== k)), "ghost");
    rm.title = "Take out of the playlist";
    rm.setAttribute("aria-label", `Take ${what} out`);
    const tools = document.createElement("span");
    tools.className = "pl-tools";
    tools.append(up, down, rm);
    li.append(tools);
    li.addEventListener("pointerdown", (e) => dragCard(e, li, null, k));
    return li;
  }));
  if (!items.length) order.innerHTML = `<li class="pl-empty">Drag shows and blocks here</li>`;
  markFull();
  markPlaylistPlaying();
}

function changeOrder(items, adding = false) {
  const pl = openPlaylist();
  if (!pl) return;
  if (items.length === pl.items.length && items.every((x, k) => x === pl.items[k])) {
    if (adding) status(`A playlist holds up to ${PLAYLIST_MAX} shows and ${PLAYLIST_MAX_ITEMS} things in all`, "hint");
    return;
  }
  pl.items = items;
  pl.shows = items.filter((x) => x.type === "show").map((x) => x.id);
  savePlaylists();
  renderPlaylistOrder();
}

// Dragging a card: a show or block into the running order, within it, or back out of it. `make`
// gives what a card from Your shows or Building blocks adds; `from` is a running-order card's place.
// Pointer events rather than the browser's own dragging, so it works with a finger too; a finger
// drags by the grip, so the lists still scroll.
function dragCard(e, card, make, from) {
  if (e.button !== 0 || e.target.closest("button, input, select, label")) return;
  if (e.pointerType !== "mouse" && !e.target.closest(".pl-grip")) return;
  e.preventDefault();
  const x0 = e.clientX, y0 = e.clientY;
  const box = $("pl-order-box"), order = $("pl-order");
  let ghost = null, line = null, at = null, dx = 0, dy = 0;
  card.setPointerCapture(e.pointerId);
  const place = (ev) => {
    ghost.style.transform = `translate(${ev.clientX - dx}px, ${ev.clientY - dy}px)`;
    const r = box.getBoundingClientRect();
    const inside = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
    const cards = [...order.querySelectorAll(":scope > li[data-k]")];
    if (inside) {
      at = dropIndex(cards.map((c) => { const b = c.getBoundingClientRect(); return b.top + b.height / 2; }), ev.clientY);
      const top = !cards.length ? 0 : at < cards.length ? cards[at].offsetTop - 4 : cards.at(-1).offsetTop + cards.at(-1).offsetHeight + 2;
      line.style.top = `${top}px`;
      if (!line.isConnected) order.append(line);
    } else {
      at = null;
      line.remove();
    }
    ghost.classList.toggle("pl-ghost-out", from !== null && !inside);
    if (ev.clientY < 50) window.scrollBy(0, -12);
    else if (ev.clientY > innerHeight - 50) window.scrollBy(0, 12);
  };
  const move = (ev) => {
    if (!ghost) {
      if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      const r = card.getBoundingClientRect();
      dx = x0 - r.left;
      dy = y0 - r.top;
      ghost = card.cloneNode(true);
      ghost.classList.add("pl-ghost");
      ghost.style.width = `${r.width}px`;
      ghost.setAttribute("aria-hidden", "true");
      document.body.append(ghost);
      line = document.createElement("li");
      line.className = "pl-drop-line";
      line.setAttribute("aria-hidden", "true");
      card.classList.add("pl-dragging");
      document.body.classList.add("pl-drag-on");
    }
    place(ev);
  };
  const end = (ev, drop) => {
    card.removeEventListener("pointermove", move);
    card.removeEventListener("pointerup", up);
    card.removeEventListener("pointercancel", cancel);
    if (!ghost) return; // just a click
    ghost.remove();
    line.remove();
    card.classList.remove("pl-dragging");
    document.body.classList.remove("pl-drag-on");
    const pl = openPlaylist();
    if (!drop || !pl) return;
    if (at !== null) changeOrder(from === null ? inserted(pl.items, make(), at) : moved(pl.items, from, at), from === null);
    else if (from !== null) changeOrder(pl.items.filter((_, k) => k !== from));
  };
  const up = (ev) => end(ev, true);
  const cancel = (ev) => end(ev, false);
  card.addEventListener("pointermove", move);
  card.addEventListener("pointerup", up);
  card.addEventListener("pointercancel", cancel);
}

// selected stretch of time ---------------------------------------------------------
const rangeTracks = (r) => r.tracks.filter((t) => app.show.tracks[t]);

function renderRangeInspector(r) {
  const box = $("inspector");
  box.replaceChildren();
  const tracks = rangeTracks(r);
  const h = document.createElement("h3");
  const lights = tracks.filter((t) => !isLane(t));
  const lanes = tracks.filter(isLane).map(trackName);
  h.textContent = `Selected ${fmtTime(r.start)} to ${fmtTime(r.end)} on `
    + (tracks.length === 1 ? trackName(tracks[0]) : !lanes.length ? `${tracks.length} lights`
      : [...lanes, ...(lights.length ? [`${lights.length} light${lights.length === 1 ? "" : "s"}`] : [])].join(", ").replace(/, ([^,]*)$/, " and $1"));
  box.append(h);
  const timeInput = (key) => {
    const el = document.createElement("input");
    el.type = "number";
    el.step = "0.01";
    el.min = "0";
    el.value = r[key].toFixed(2);
    el.addEventListener("change", () => {
      const v = Number(el.value);
      if (!Number.isFinite(v)) return;
      if (key === "start") r.start = Math.min(Math.max(0, v), r.end - 0.05);
      else r.end = Math.max(v, r.start + 0.05);
      app.select(app.selected);
    });
    const l = document.createElement("label");
    l.append(key === "start" ? "Start" : "End", el);
    return l;
  };
  const overlaps = tracks.some((t) => app.show.tracks[t].clips.some((c) => c.start < r.end && c.end > r.start));
  const del = button("Delete effects here", deleteRange, "ghost danger");
  del.disabled = !overlaps;
  // With the House lane in the selection, House effects go there and light effects on the lights.
  // Group lanes alone take both kinds, along the group or across it.
  const onHouse = tracks.some(isHouse), onGroup = tracks.some(isGroup);
  const groups = onGroup && !onHouse && !lights.length ? GROUP_CHOICES
    : !onHouse ? [[lights.length ? null : "For the groups", false]] : !lights.length && !onGroup ? [[null, true]]
    : [[lights.length ? "For the lights" : "For the groups", false], ["For the House lane, across all lights by where they are on the house photo", true]];
  const actions = document.createElement("div");
  actions.className = "add-actions";
  const choose = button("＋ Add effect…", () => chooseEffect({
    title: `Add an effect to ${h.textContent.replace(/^Selected /, "")}`,
    groups, dev: app.devices[app.show.tracks[lights[0] ?? tracks[0]]?.device], length: r.end - r.start,
    current: null, suggested: lights.length ? suggestionsFor(r, lights) : null,
    fit: (c, then) => fitAcross(c, tracks, then),
    onPick: (key, preset) => { app.lastAdd = { key, preset }; addToRange(key, preset); },
  }), "primary");
  actions.append(choose);
  const last = app.lastAdd;
  if (last && tracks.some((t) => rangeFits(last.key, t, tracks))) {
    actions.append(button(`Add ${EFFECTS[last.key].label}${last.preset ? ` · ${last.preset.label}` : ""} again`,
      () => addToRange(last.key, last.preset), "ghost"));
  }
  // Or let Generate fill just this stretch, leaving the rest of the show as it is.
  const gen = button("✨ Generate here…", () => generateDialog({ fill: "sel" }), "ghost");
  gen.title = "Fill the selected lights from here to there with effects that follow the song";
  actions.append(gen);
  // Adding is what a selection is for, so it comes first; clearing sits last, away from it.
  const times = document.createElement("div");
  times.className = "group";
  times.append(timeInput("start"), timeInput("end"),
    button("▶ Play this part", () => { app.setRegion(r); app.seek(r.start); play(); }, "ghost"));
  box.append(actions, times, moveToRow(r, overlaps), del);
}

// Move to…: the stretch's effects go to another lane at the same times (the top lane, with several).
function moveToRow(r, overlaps) {
  const rows = timeline.rows(), from = rangeTracks(r);
  const row = document.createElement("div");
  row.className = "group stretch-move";
  const target = document.createElement("select");
  target.setAttribute("aria-label", "Lane to move to");
  for (const t of rows) {
    if (!rowsBy(rows, from, rows.indexOf(t) - rows.indexOf(from[0]))) continue;
    const o = new Option(trackName(t), t);
    o.selected = t === from[0];
    target.add(o);
  }
  const go = button("Move", () => {
    const by = rows.indexOf(Number(target.value)) - rows.indexOf(from[0]);
    if (!by) { status("Pick another lane to move to", "hint"); return; }
    moveStretch(r, by, 0);
  }, "ghost");
  go.disabled = !overlaps || target.options.length < 2;
  const l = document.createElement("label");
  l.append(from.length > 1 ? "Move to (top lane)" : "Move to", target);
  row.append(l, go);
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = "Or drag the selection to another lane or time, or cut it (Ctrl+X) and paste it (Ctrl+V) on another light. What's already there is replaced.";
  return [row, hint].reduce((f, el) => (f.append(el), f), document.createDocumentFragment());
}

// The selected stretch moves and copies --------------------------------------------
// A clip as it goes on lane `to`, or null where it can't. WLED's own effect and Live music
// effects play the whole loop on their own light, so they never move with a stretch.
const stretchOnto = (c, from, to) => {
  if (EFFECTS[c.effect]?.wholeLoop) return null;
  const x = clipOnto(c, from, to);
  return x && !unfit(x, to) ? x : null;
};

const stretchNote = (res, rows) => [
  res.left ? `${res.left} effect${res.left === 1 ? " stays" : "s stay"} where ${res.left === 1 ? "it was" : "they were"}, as ${res.left === 1 ? "it won't" : "they won't"} work there` : "",
  res.skipped && rows > 1 ? `${res.skipped} lane${res.skipped === 1 ? "" : "s"} left as ${res.skipped === 1 ? "it was" : "they were"}` : "",
].filter(Boolean).join("; ");

// Moves the selected stretch `by` lanes down (up when negative) and `dt` seconds later, replacing
// what's there. Live moves (while dragging) only redraw; the timeline puts the show back first.
function moveStretch(r, by, dt, { live = false } = {}) {
  const rows = timeline.rows(), from = rangeTracks(r), to = rowsBy(rows, from, by);
  if (!to) { if (!live) status("There aren't enough lanes there for the whole selection", "hint"); return null; }
  dt = Math.max(dt, -r.start);
  const moves = from.map((t, k) => ({ from: t, to: to[k], pieces: piecesIn(app.show.tracks[t].clips, r.start, r.end) }));
  const res = placeStretch({ lanes: (i) => app.show.tracks[i].clips, moves, start: r.start, end: r.end, dt, onto: stretchOnto, lift: true });
  for (const [i, clips] of res.lanes) app.show.tracks[i].clips = clips;
  app.selected = { track: to[0], clip: null, range: { tracks: to, start: r.start + dt, end: r.end + dt } };
  if (live) { app.changed({ live: true }); return res; }
  const where = by ? (to.length === 1 ? trackName(to[0]) : `${trackName(to[0])} and the lanes below`) : "";
  const when = dt ? `${Math.abs(dt).toFixed(2)} s ${dt > 0 ? "later" : "earlier"}` : "";
  const note = stretchNote(res, from.length);
  status(res.placed.length
    ? `Moved ${res.placed.length} effect${res.placed.length === 1 ? "" : "s"}${where ? ` to ${where}` : ""}${where && when ? "," : ""}${when ? ` ${when}` : ""}${note ? `. ${note}` : ""}`
    : note || "No effects in the selection", res.placed.length ? undefined : "hint");
  app.changed();
  return res;
}
app.moveStretch = moveStretch;

function copyStretch(r) {
  const rows = rangeTracks(r).map((t) => ({ track: t, pieces: piecesIn(app.show.tracks[t].clips, r.start, r.end).map(clone) }));
  const n = rows.reduce((s, x) => s + x.pieces.length, 0);
  if (!n) { status("No effects in the selection", "hint"); return false; }
  app.clipboard = { stretch: { rows, start: r.start, end: r.end } };
  status(`Copied ${n} effect${n === 1 ? "" : "s"} from ${fmtTime(r.start)} to ${fmtTime(r.end)}`);
  renderInspector();
  return true;
}

// A copied stretch goes onto the selected light (and the lanes under it, for several), replacing
// what's there: at the selection's start if a stretch is selected, at the playhead on the light it
// came from, otherwise at the same times so it stays in step with the music.
function pasteStretch(s) {
  const sel = app.selected, rows = timeline.rows();
  const top = sel.range ? rangeTracks(sel.range)[0] : sel.track;
  const i0 = rows.indexOf(top);
  if (i0 < 0) { status("Select the light to paste onto", "hint"); return; }
  const at = sel.range ? sel.range.start : top === s.rows[0].track ? app.time : s.start;
  const moves = s.rows.map((x, k) => ({ from: x.track, to: rows[i0 + k], pieces: x.pieces.map(clone) })).filter((m) => m.to !== undefined);
  const res = placeStretch({ lanes: (i) => app.show.tracks[i].clips, moves, start: s.start, end: s.end, dt: at - s.start, onto: stretchOnto });
  for (const [i, clips] of res.lanes) app.show.tracks[i].clips = clips;
  const off = s.rows.length - moves.length;
  const note = [stretchNote(res, moves.length), off ? `${off} lane${off === 1 ? "" : "s"} didn't fit below` : ""].filter(Boolean).join("; ");
  if (!res.placed.length) { status(note || "Nothing to paste there", "hint"); return; }
  app.selected = { track: top, clip: null, range: { tracks: moves.map((m) => m.to), start: at, end: at + s.end - s.start } };
  status(`Pasted ${res.placed.length} effect${res.placed.length === 1 ? "" : "s"} onto ${moves.length === 1 ? trackName(top) : `${trackName(top)} and the lanes below`}${note ? `. ${note}` : ""}`);
  app.changed();
}

// Looks that suit the selected part of the song, in the current palette's colours.
function suggestionsFor(r, lights) {
  if (!app.show.sections?.length && !app.show.tempo) return null;
  const dev = app.devices[app.show.tracks[lights[0]].device];
  const { section, tier, looks } = suggestLooks({ ...app.show, duration: app.duration() }, r.start, r.end,
    dev?.segments || 15, prefs.get("genStyle", "balanced"), isSlow(dev));
  const colors = currentPalette().colors;
  for (const look of looks) {
    const tmp = { effect: look.effect };
    applyPalette(tmp, colors);
    delete tmp.effect;
    Object.assign(look.params, tmp);
  }
  const mood = { low: "quiet", mid: "steady", high: "loud" }[tier];
  return { heading: `Suggested for this ${section ? `part (${section.label}, ${mood})` : "part"} in ${currentPalette().name} colours`, looks };
}

// Whether an effect added to a selection spanning `tracks` goes on track t (see rangeTakes).
// Plasma and Spiral go on a matrix itself when the House lane isn't in the selection.
const rangeFits = (effect, t, tracks) => (EFFECTS[effect]?.wholeLoop ? wholeLane(effect, t) : !onWholeLoop(t)
  && ((ON_A_MATRIX.includes(effect) && laneKind(t) === "matrix" && !tracks.some(isHouse))
  || rangeTakes(!!EFFECTS[effect]?.house, trackKind(t), tracks.map(trackKind))));

function addToRange(effect, preset = null) {
  const r = app.selected.range;
  const clipFor = () => ({ effect, start: r.start, end: r.end, ...chosenParams(effect, preset) });
  const all = rangeTracks(r);
  const kind = all.filter((t) => rangeFits(effect, t, all));
  // Left off the lights it won't work on, unless that's allowed.
  const tracks = kind.filter((t) => !unfit(clipFor(), t));
  const left = kind.filter((t) => !tracks.includes(t));
  const label = `${EFFECTS[effect].label}${preset ? ` (${preset.label})` : ""}`;
  if (!tracks.length && !kind.length && all.some(onWholeLoop)) {
    status("A light on WLED's own effect or a Live music effect plays only that. Change or delete its clip to give it other effects", "hint");
    return;
  }
  if (!tracks.length) { status(`${label} won't work on ${left.map(trackName).join(", ")}`, "hint"); return; }
  const own = EFFECTS[effect].wholeLoop;
  const added = tracks.map((t) => {
    const clip = clipFor();
    // A mega-tree's strings are its columns, so effects run down them unless changed.
    if (onTree(t) && runsDownTree(EFFECTS[effect])) clip.runs = "columns";
    // WLED's own effect plays the whole time round, so it's the lane's only clip.
    if (own) { Object.assign(clip, { start: 0, end: app.show.duration }); app.show.tracks[t].clips = [clip]; }
    else app.show.tracks[t].clips.push(clip);
    return { track: t, clip };
  });
  // One light: edit the new clip straight away. Several: keep the selection to add more.
  if (added.length === 1) app.selected = added[0];
  status(`Added ${label} to ${added.length === 1 ? trackName(tracks[0]) : `${added.length} lights`}`
    + (left.length ? `, not ${left.map(trackName).join(", ")}, where it won't work` : ""));
  app.changed();
}

// Clears the selected stretch: clips inside it go, clips crossing its edges are trimmed.
function deleteRange({ quiet = false } = {}) {
  const r = app.selected.range;
  let n = 0;
  for (const t of rangeTracks(r)) {
    const kept = [];
    for (const c of app.show.tracks[t].clips) {
      if (c.end <= r.start || c.start >= r.end) { kept.push(c); continue; }
      n++;
      if (c.start < r.start) kept.push(clipPiece(c, c.start, r.start));
      if (c.end > r.end) kept.push(clipPiece(c, r.end, c.end));
    }
    app.show.tracks[t].clips = kept;
  }
  if (!n) { if (!quiet) status("No effects in the selection"); return 0; }
  if (!quiet) status(`Cleared ${n} effect${n > 1 ? "s" : ""} from the selection`);
  app.changed();
  return n;
}

function deleteSelected() {
  const sel = app.selected;
  if (sel?.range) { deleteRange(); return; }
  if (!sel?.clip) return;
  const clips = app.show.tracks[sel.track].clips;
  clips.splice(clips.indexOf(sel.clip), 1);
  app.selected = null;
  app.changed();
}

function duplicateSelected() {
  const sel = app.selected;
  if (!sel?.clip || EFFECTS[sel.clip.effect]?.wholeLoop) return; // it's the whole loop already
  const len = sel.clip.end - sel.clip.start;
  const copy = { ...sel.clip, start: sel.clip.end, end: sel.clip.end + len };
  app.show.tracks[sel.track].clips.push(copy);
  app.selected = { track: sel.track, clip: copy };
  app.changed();
}

// demo ------------------------------------------------------------------------
function renderDemo() {
  const on = hasDemo(app.deviceList), can = canStartDemo(app.deviceList);
  $("btn-demo").hidden = on;
  $("btn-demo").disabled = !can;
  $("btn-demo-remove").hidden = !on;
  $("demo-hint").innerHTML = on
    ? `The demo is set up: ${DEMO_LIGHTS.length} planned lights on the sample house, a sample song and <b>${DEMO_SHOW}</b>. `
      + "Remove it when you're ready to add your own lights. The sample song stays in your songs."
    : can
      ? `Adds ${DEMO_LIGHTS.length} planned lights on the sample house, a sample song and a show ready to play, so you `
        + "can try everything before your lights are up. Nothing is sent to real lights."
      : "The demo is for a fresh start, before you add lights of your own.";
}

async function tryDemo() {
  if (!canStartDemo(app.deviceList)) { status("The demo is only for a fresh start, with no lights yet", "hint"); return; }
  if (!(await confirmDiscard())) return;
  showView("editor");
  try {
    status("Setting up the demo…");
    app.deviceList = DEMO_LIGHTS.map((d) => ({ ...d }));
    await saveDevices();
    if (house.sample) {
      const { paths, styles } = placeOnSample(app.deviceList, house.paths);
      Object.assign(house.paths, paths);
      Object.assign(house.styles, styles);
      await api("api/house", { method: "PUT", json: { paths: house.paths, styles: house.styles, pins: house.pins, dim: house.dim } });
    }
    const christmas = allPalettes().find((p) => p.name === "Christmas") || currentPalette();
    const song = await sampleSong();
    status(`Adding ${song.name}…`);
    const ref = await uploadSong(api, song);
    const missed = await demoExtras(ref);
    await makeShow(DEMO_SHOW, ref, christmas.colors, christmas);
    status(missed.length ? `The demo is ready: press ▶ Play. Its song's ${missed.join(", ")} couldn't be added, so some things won't show`
      : "The demo is ready: press ▶ Play", missed.length ? "hint" : false);
  } catch (e) {
    status(`Couldn't set up the demo: ${e.message}`, true);
  }
}

// Keeps the sample song's shipped parts, drum hits, sounds and words with it, unless it has them already.
// Returns what couldn't be added; each piece is tried on its own, so one failing doesn't stop the rest.
async function demoExtras(ref) {
  const missed = [];
  const kept = await api(songExtraUrl("parts", ref)).catch(() => null);
  if (![...DEMO_PARTS, "music"].every((p) => kept?.[p])) {
    status("Adding the sample song's parts…");
    try {
      const sum = [];
      let rate = 0;
      for (const part of DEMO_PARTS) {
        const d = await new OfflineAudioContext(2, 1, 44100).decodeAudioData(await (await fetch(demoPartUrl(part))).arrayBuffer());
        const ch = [0, 1].map((c) => d.getChannelData(Math.min(c, d.numberOfChannels - 1)));
        rate = d.sampleRate;
        await savePart(api, ref, part, ch, rate);
        // The music without the singing is everything but the vocals.
        if (part !== "vocals") ch.forEach((x, c) => { sum[c] ||= new Float32Array(x.length); x.forEach((v, i) => { sum[c][i] += v; }); });
      }
      await savePart(api, ref, "music", sum, rate);
    } catch (e) {
      console.warn("demo parts", e);
      missed.push("parts");
    }
  }
  const extras = await (await fetch(DEMO_EXTRAS)).json().catch(() => ({}));
  for (const what of ["drums", "sounds", "lyrics"]) {
    try {
      if (!(await api(songExtraUrl(what, ref)).catch(() => null))) {
        if (!extras[what]) throw new Error(`no ${what} shipped`);
        await api(songExtraUrl(what, ref), { method: "PUT", json: extras[what] });
      }
    } catch (e) {
      console.warn("demo", what, e);
      missed.push(what === "drums" ? "drum hits" : what === "lyrics" ? "words" : what);
    }
  }
  return missed;
}

async function sampleSong() {
  const song = await (await fetch(DEMO_SONG)).blob();
  return new File([song], DEMO_SONG_NAME, { type: "audio/mpeg" });
}

// A new show called `name` on the song `file`: uploaded to the songs folder (so speakers can play it),
// listened to, generated in `colors` (or left blank without them) and saved.
async function makeShow(name, file, colors, palette = null) {
  // A song file to add first, or one already added ({source, path}).
  let ref = file;
  if (file instanceof Blob) {
    status(`Adding ${file.name}…`);
    ref = await uploadSong(api, file);
  }
  await openShow(null);
  setShowPalette(app.show, palette);
  app.show.name = name;
  $("show-name").value = name;
  app.show.audio = ref;
  app.changed();
  await loadAudio(ref);
  if (!songBuffer) throw new Error("the song didn't load");
  if (colors) {
    if (!(await analyseSong())) throw new Error("the song couldn't be listened to");
    await generate({ colors, style: "balanced", house: true, build: prefs.get("genBuild", true) });
  }
  await save();
}

async function removeDemo() {
  if (!(await askYes("Remove the demo's lights and its show? Your own shows and songs are kept.", { yes: "Remove", danger: true }))) return;
  const shows = await api("api/shows");
  for (const s of shows.filter((x) => x.name === DEMO_SHOW)) {
    await api(`api/shows/${encodeURIComponent(s.id)}`, { method: "DELETE" });
  }
  if (app.show.name === DEMO_SHOW) { app.dirty = false; app.chosen = false; await openShow(null, { chosen: false }); }
  Object.assign(house, withoutDemo(house));
  await api("api/house", { method: "PUT", json: { paths: house.paths, styles: house.styles, pins: house.pins, dim: house.dim } });
  app.deviceList = app.deviceList.filter((d) => !isDemoId(d.id));
  await saveDevices();
  await refreshShows();
  status("Removed the demo");
}

// your data -------------------------------------------------------------------
async function renderCopies() {
  let copies = [];
  try { copies = await api("api/backup/copies"); } catch { /* shown as none */ }
  const when = (s) => new Date(s * 1000).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  $("data-copies").replaceChildren(...copies.map((c) => {
    const get = Object.assign(document.createElement("a"), { className: "button ghost", textContent: "Download",
      href: `api/backup/copies/${encodeURIComponent(c.name)}`, download: c.name });
    const put = button("Put back", () => replaceData(`api/backup/copies/${encodeURIComponent(c.name)}/restore`, null,
      `Put back the copy from ${when(c.made)}? It replaces what you have now, and a copy of that is kept first.`));
    const del = button("Delete", async () => {
      if (!(await askYes(`Delete the copy from ${when(c.made)}? You can't put it back afterwards.`, { yes: "Delete", danger: true }))) return;
      try {
        await api(`api/backup/copies/${encodeURIComponent(c.name)}`, { method: "DELETE" });
        status("Deleted that copy");
      } catch (e) { status(`Couldn't delete that copy: ${e.message}`, true); }
      renderCopies();
    });
    del.classList.add("danger");
    return wizardRow(c.reason === "import" ? "Before an import" : c.reason === "delete" ? "Before deleting" : "Before a fresh start",
      `${when(c.made)} · ${Math.max(1, Math.round(c.size / 1024))} KB`, get, put, del);
  }));
}

// Import, put back or start afresh: the add-on keeps a copy first, then the page reloads with the new data.
async function replaceData(url, body, question) {
  if (!(await askYes(question))) return;
  clearTimeout(autoSaveTimer);
  await stop();
  try {
    // Save the open show first, so the copy kept beforehand has your latest changes.
    if (app.dirty && worthSaving()) await save();
    status("Working…");
    // A big backup goes up in pieces: Home Assistant refuses any one request over 16 MB.
    const r = body && body.size > PART
      ? await sendParts(api, `${url}/part`, body, {}, (f) => status(`Sending… ${Math.round(f * 100)}%`))
      : await api(url, { method: "POST", ...(body ? { body, headers: { "Content-Type": "application/zip" } } : {}) });
    if (url.endsWith("/reset")) {
      // A fresh start in this browser too: its layout, choices and the setup guide's "done".
      for (const k of Object.keys(localStorage)) if (k.startsWith("halidayshow.")) localStorage.removeItem(k);
    } else {
      prefs.set("lastShow", null);
    }
    status(r.restored ? `Imported ${r.restored} files` : "Done");
    app.dirty = false;  // what was open has been replaced, so don't ask about leaving it
    location.reload();
  } catch (e) {
    status(e.message, true);
    renderCopies();
  }
}

function wireData() {
  $("import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (file) replaceData("api/backup", file, `Import ${file.name}? It replaces your lights, shows, palettes, presets, `
      + "settings and house photo with the ones in the file. A copy of what you have now is kept first, under Your data.");
  });
  $("btn-afresh").addEventListener("click", () => replaceData("api/backup/reset", null, "Start afresh? This removes your "
    + "lights, shows, palettes, presets, settings and house photo, and resets this browser's layout, so HA-liday Show is "
    + "like new and the setup guide opens. Your songs are kept, and so is a copy of everything, under Your data."));
  $("btn-export").addEventListener("click", () => status("Exporting… check your downloads"));
}

// Setup → Speakers → Late at night (latespeaker.py): quieter, or silent, from a time until the morning.
async function loadLateSpeaker() {
  try {
    const late = await api("api/speakers/late");
    $("late-from").value = late.from;
    $("late-until").value = late.until;
    $("late-mode").value = late.mode;
    $("late-volume").value = late.volume;
    drawLateSpeaker();
  } catch { /* shown as it was */ }
}
function drawLateSpeaker() {
  const on = !!$("late-from").value;
  $("late-volume-wrap").hidden = $("late-mode").value !== "quieter";
  for (const id of ["late-until", "late-mode", "late-volume"]) $(id).disabled = !on;
  $("late-note").textContent = !on ? "Off: the speaker plays as usual at any time."
    : $("late-mode").value === "off" ? `From ${$("late-from").value} until ${$("late-until").value || "07:00"}, the speaker stays silent.`
      : `From ${$("late-from").value} until ${$("late-until").value || "07:00"}, the speaker plays at ${$("late-volume").value || 30}%.`;
}
async function saveLateSpeaker() {
  drawLateSpeaker();
  try {
    await api("api/speakers/late", { method: "PUT", json: {
      from: $("late-from").value, until: $("late-until").value || "07:00", mode: $("late-mode").value,
      volume: Number($("late-volume").value) || 30 } });
    status("Late at night saved", "saved");
  } catch (e) {
    status(`Couldn't save Late at night: ${e.message}`, true);
  }
}

// The Public page: switched on under Setup → More, set up on its own tab. What visitors can pick
// (shows and playlists, each with optional dates every year) and the queue they're waiting in.
let publicView = null;
let publicNames = { show: {}, playlist: {}, archived: {}, unready: {}, empty: new Set() };

function showPublicTab(on) {
  $("tab-public").hidden = !on;
  $("pub-open").hidden = !on;
}

// The queue and address from the server. It never touches publicView.items: those are yours, and an
// answer that left before your latest edit would undo it.
function renderPublicQueue(view) {
  showPublicTab(view.on);
  if (!view.on && shownPage === "public") showView("settings", { push: false });
  $("pub-now").textContent = queueText(view);
  $("pub-clear").hidden = !view.waiting.length;
  $("pub-tonight").replaceChildren(...tonightRows(view.tonight).map(([k, v]) => {
    const row = document.createElement("p");
    const b = document.createElement("b");
    b.textContent = `${k}: `;
    row.append(b, v);
    return row;
  }));
  // The link with the code is on the Who can start shows card; this line is for problems with the port.
  $("pub-address").textContent = view.error || !view.listening ? addressText(view, location.hostname) : "";
  $("pub-address").hidden = !$("pub-address").textContent;
}

// The Public page's side list: Access, Shows, Look, Words, Queue. The last one open is remembered.
function openPublicSection(tab) {
  const tabs = [...document.querySelectorAll(".pub-tab")];
  if (!tabs.some((t) => t.dataset.pubtab === tab)) tab = "access";
  for (const t of tabs) {
    const on = t.dataset.pubtab === tab;
    t.setAttribute("aria-selected", String(on));
    t.classList.toggle("active", on);
    t.tabIndex = on ? 0 : -1;
    $(`pub-panel-${t.dataset.pubtab}`).hidden = !on;
  }
  prefs.set("public.tab", tab);
}

// Words: every message visitors read, by group, each with the wording it starts with.
function renderPublicWords() {
  const view = publicView, list = $("pub-word-list");
  const groups = view.word_groups || [];
  if (!list.children.length || list.dataset.keys !== groups.flatMap((g) => g.words.map((w) => w.key)).join()) {
    list.dataset.keys = groups.flatMap((g) => g.words.map((w) => w.key)).join();
    list.replaceChildren(...groups.flatMap((g) => {
      const head = document.createElement("p");
      head.className = "pub-word-group";
      head.textContent = g.group;
      return [head, ...g.words.map((w) => {
        const row = document.createElement("label");
        row.className = "pub-word";
        const name = document.createElement("span");
        name.textContent = w.label;
        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 300;
        input.dataset.word = w.key;
        input.dataset.default = w.text;
        input.placeholder = w.text;
        const reset = document.createElement("button");
        reset.type = "button";
        reset.className = "ghost pub-word-reset";
        reset.textContent = "Reset";
        reset.title = `Back to "${w.text}"`;
        reset.addEventListener("click", (e) => {
          e.preventDefault();
          input.value = w.text;
          savePublic();
        });
        row.append(name, input, reset);
        return row;
      })];
    }));
  }
  for (const input of list.querySelectorAll("input[data-word]")) {
    const mine = view.words?.[input.dataset.word];
    if (document.activeElement !== input) input.value = mine ?? input.dataset.default;
    input.nextElementSibling.hidden = mine === undefined;
  }
  $("pub-words-reset").disabled = !Object.keys(view.words || {}).length;
}

// Your own wording, only where it differs from the default (an emptied box goes back to the default).
function publicWords() {
  const out = {};
  for (const input of document.querySelectorAll("#pub-word-list input[data-word]")) {
    const text = input.value.trim();
    if (text && text !== input.dataset.default) out[input.dataset.word] = text;
  }
  return out;
}

// Which look the Look tab is changing: "" for your everyday look, or a dated look's id.
let pubLookFor = "";
let pubPictureBump = 0; // a new picture uploaded, so its preview reloads

// Through the year: the dated looks, in the order they win.
function renderPublicLooks() {
  const view = publicView;
  view.looks ||= [];
  if (pubLookFor && !view.looks.some((r) => r.id === pubLookFor)) pubLookFor = "";
  $("pub-looks-today").textContent = todayLookText(view, view.today);
  const move = (from, to) => {
    if (to < 0 || to >= view.looks.length) return;
    const [r] = view.looks.splice(from, 1);
    view.looks.splice(to, 0, r);
    savePublic();
  };
  $("pub-looks").replaceChildren(...view.looks.map((r, k) => {
    const row = Object.assign(document.createElement("div"), { className: "pub-item" });
    if (r.id === pubLookFor) row.classList.add("on");
    const text = Object.assign(document.createElement("div"), { className: "pub-item-text" });
    const name = Object.assign(document.createElement("input"), { type: "text", value: r.name, maxLength: 40 });
    name.setAttribute("aria-label", "Name of this look");
    name.addEventListener("change", () => {
      const v = name.value.trim().replace(/\s+/g, " ");
      if (!v) { name.value = r.name; return; }
      r.name = v;
      savePublic();
    });
    const hint = Object.assign(document.createElement("div"), { className: "hint", textContent: datedLookText(r, view.today, view) });
    const dates = Object.assign(document.createElement("div"), { className: "row" });
    const pick = (key, label) => {
      const day = document.createElement("select"), month = document.createElement("select");
      for (let d = 1; d <= 31; d++) day.add(new Option(String(d), String(d).padStart(2, "0")));
      MONTHS.forEach((m, i) => month.add(new Option(m, String(i + 1).padStart(2, "0"))));
      day.setAttribute("aria-label", `${label} day`);
      month.setAttribute("aria-label", `${label} month`);
      [month.value, day.value] = r[key].split("-");
      const set = () => {
        const most = new Date(Date.UTC(2000, Number(month.value), 0)).getUTCDate();
        if (Number(day.value) > most) day.value = String(most).padStart(2, "0");
        r[key] = `${month.value}-${day.value}`;
        savePublic();
      };
      day.addEventListener("change", set);
      month.addEventListener("change", set);
      return [day, month];
    };
    dates.append("From", ...pick("from", "First"), "until", ...pick("to", "Last"));
    text.append(name, hint, dates);
    const up = button("↑", () => move(k, k - 1), "ghost small");
    up.disabled = k === 0;
    up.setAttribute("aria-label", `Move ${r.name} up`);
    const down = button("↓", () => move(k, k + 1), "ghost small");
    down.disabled = k === view.looks.length - 1;
    down.setAttribute("aria-label", `Move ${r.name} down`);
    const order = Object.assign(document.createElement("div"), { className: "pub-order" });
    order.append(up, down);
    const edit = button(r.id === pubLookFor ? "Changing it below" : "Change this look", () => pickPublicLook(r.id),
      r.id === pubLookFor ? "small" : "ghost small");
    edit.disabled = r.id === pubLookFor;
    const remove = button("Remove", async () => {
      if (!(await askYes(`Remove ${r.name}? Visitors get your everyday look on those dates instead.`, { yes: "Remove", danger: true }))) return;
      view.looks.splice(view.looks.indexOf(r), 1);
      if (pubLookFor === r.id) pickPublicLook("");
      savePublic();
    }, "ghost small");
    const actions = Object.assign(document.createElement("div"), { className: "pub-look-actions" });
    actions.append(edit, remove);
    row.append(text, order, actions);
    return row;
  }));
  const sel = $("pub-look-for");
  sel.replaceChildren(new Option("Everyday look", ""), ...view.looks.map((r) => new Option(r.name, r.id)));
  sel.value = pubLookFor;
}

// Point the Look tab, and the preview, at one look.
function pickPublicLook(id) {
  // Let go of a box being typed in first: that saves it to the look it belongs to, and a box with focus
  // keeps its words when redrawn, so it would show the other look's.
  if ($("pub-look").contains(document.activeElement)) document.activeElement.blur();
  pubLookFor = id;
  renderPublicLook();
  const frame = $("pub-preview-frame");
  if (frame.src || shownPage === "public") frame.src = `public-preview/${id ? `?look=${encodeURIComponent(id)}` : ""}`;
}

function renderPublicLook() {
  renderPublicLooks();
  const view = publicView, look = lookFor(view, pubLookFor);
  const dated = !!pubLookFor;
  $("pub-look-link").hidden = dated;
  $("pub-look-for-hint").textContent = dated
    ? "The title, welcome, picture, colours and snow for these dates. The link at the bottom, and everything on the other tabs, stay as they are every day."
    : "What visitors see at the top and bottom of the page, and its colours. The preview shows it as you go. Every other word on the page is on the Words tab.";
  const keep = (id, value) => { if (document.activeElement !== $(id)) $(id).value = value; };
  keep("pub-title", look.title);
  keep("pub-welcome", look.welcome);
  keep("pub-link-url", look.link);
  keep("pub-link-text", look.link_text);
  $("pub-theme").value = look.theme;
  $("pub-mode").value = look.mode;
  const own = look.theme === "custom";
  $("pub-colours").hidden = !own;
  $("pub-mode-label").hidden = own;
  for (const input of document.querySelectorAll("#pub-colours input[data-colour]")) {
    if (document.activeElement !== input) input.value = look.colours[input.dataset.colour];
  }
  const problems = own ? readability(look.colours) : [];
  $("pub-readability").textContent = problems.length ? `⚠ ${problems.join(" ")}` : own ? "✓ Everything is easy to read." : "";
  $("pub-readability").classList.toggle("warn", problems.length > 0);
  $("pub-spacing").value = look.spacing;
  $("pub-corners").value = look.corners;
  $("pub-size").value = look.size;
  $("pub-borders").checked = look.borders;
  $("pub-snow").checked = look.snow;
  $("pub-show-length").checked = look.show_length !== false;
  $("pub-covers").checked = look.covers !== false;
  $("pub-tour").checked = look.tour !== false;
  $("pub-warning").value = look.warning || "off";
  const ownPicture = dated && (view.look_pictures || []).includes(pubLookFor);
  const hasPicture = view.has_picture || ownPicture;
  for (const r of document.querySelectorAll("input[name=pub-picture]")) {
    r.checked = r.value === look.picture;
    if (r.value === "house") r.disabled = !view.has_house_photo;
    if (r.value === "upload") r.disabled = !hasPicture;
  }
  $("pub-picture-hint").textContent = !view.has_house_photo && !hasPicture
    ? "Add a photo under Setup → House, or choose a picture of your own."
    : !view.has_house_photo ? "There's no house photo yet (Setup → House)."
      : dated && look.picture === "upload" && !ownPicture ? "This look shows your everyday picture until you choose one for it." : "";
  const src = look.picture === "house" ? "api/house/photo"
    : look.picture === "upload" ? `api/public/picture${ownPicture ? `?look=${encodeURIComponent(pubLookFor)}` : ""}` : "";
  const preview = $("pub-picture-preview");
  // Reload when the picture itself changes (a new upload, or a new house photo), not only its kind.
  const key = `${src}#${view.picture_v || 0}#${pubPictureBump}`;
  if (src && preview.dataset.src !== key) {
    preview.dataset.src = key;
    preview.src = `${src}${src.includes("?") ? "&" : "?"}v=${view.picture_v || 0}-${pubPictureBump}`;
  }
  preview.hidden = !src;
  $("pub-open-page").href = visitorLink(view, location.hostname);
}

const MAX_MORE_HOURS = 6;

function dayChips(box) {
  DAYS.forEach((name, k) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = String(k);
    label.append(input, name);
    box.append(label);
  });
}

// One more set of opening hours (later at weekends, say): opens, closes, its days and Remove.
// savePublic reads it back with readMoreHours.
function moreHoursRow(h, i) {
  const row = document.createElement("div");
  row.className = "hours-set";
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", `More opening hours ${i + 1}`);
  const kind = document.createElement("select");
  kind.dataset.f = "kind";
  kind.setAttribute("aria-label", "Opens at");
  kind.append(new Option("at a time", "time"), new Option("at sunset", "sunset"));
  const sunset = h.start === "sunset";
  kind.value = sunset ? "sunset" : "time";
  const start = Object.assign(document.createElement("input"), { type: "time", value: sunset ? "17:00" : h.start });
  start.dataset.f = "start";
  start.setAttribute("aria-label", "Opening time");
  const offset = Object.assign(document.createElement("input"), { type: "number", min: -180, max: 180, step: 5, value: h.offset ?? 0 });
  offset.dataset.f = "offset";
  offset.setAttribute("aria-label", "Minutes after sunset");
  const offWrap = Object.assign(document.createElement("span"), { className: "pub-inline" });
  offWrap.append(offset, " minutes after");
  const end = Object.assign(document.createElement("input"), { type: "time", value: h.end });
  end.dataset.f = "end";
  end.setAttribute("aria-label", "Closing time");
  const showKind = () => { start.hidden = kind.value === "sunset"; offWrap.hidden = kind.value !== "sunset"; };
  kind.addEventListener("change", showKind);
  showKind();
  const opens = document.createElement("div");
  opens.className = "field";
  const inline = Object.assign(document.createElement("div"), { className: "pub-inline" });
  inline.append(kind, start, offWrap);
  opens.append("Opens", inline);
  const closes = document.createElement("label");
  closes.className = "field";
  closes.append("Closes ", end);
  const grid = Object.assign(document.createElement("div"), { className: "pub-grid" });
  grid.append(opens, closes);
  const days = Object.assign(document.createElement("div"), { className: "day-chips" });
  days.dataset.f = "days";
  days.setAttribute("role", "group");
  days.setAttribute("aria-label", "On these days");
  dayChips(days);
  for (const box of days.querySelectorAll("input")) box.checked = h.days.includes(Number(box.value));
  const remove = button("✕ Remove", () => { row.remove(); savePublic(); }, "ghost hours-remove");
  remove.setAttribute("aria-label", `Remove these opening hours`);
  const head = Object.assign(document.createElement("div"), { className: "hours-set-head" });
  head.append(Object.assign(document.createElement("b"), { textContent: "And also" }), remove);
  row.append(head, grid, days);
  return row;
}

// The extra sets as shown; one whose opening and closing are the same keeps what it had.
function readMoreHours() {
  const was = publicView.more_hours || [];
  return [...$("pub-more-hours").querySelectorAll(".hours-set")].flatMap((row, i) => {
    const f = (k) => row.querySelector(`[data-f="${k}"]`);
    const sunset = f("kind").value === "sunset";
    const h = { start: sunset ? "sunset" : f("start").value || "17:00", end: f("end").value || "22:00",
      days: [...f("days").querySelectorAll("input:checked")].map((b) => Number(b.value)) };
    if (sunset) h.offset = Math.max(-180, Math.min(180, Math.round(Number(f("offset").value) || 0)));
    if (h.start !== h.end) return [h];
    status("Opening and closing can't be the same time. Pick a different time for one of them.", "hint");
    return was[i] ? [was[i]] : [];
  });
}

function renderPublicHours() {
  const h = publicView.hours;
  const sunset = h.start === "sunset";
  $("pub-hours-on").checked = h.on;
  $("pub-hours").hidden = !h.on;
  $("pub-hours-start-kind").value = sunset ? "sunset" : "time";
  $("pub-hours-start").hidden = sunset;
  $("pub-hours-offset-wrap").hidden = !sunset;
  const keep = (id, value) => { if (document.activeElement !== $(id)) $(id).value = value; };
  if (!sunset) keep("pub-hours-start", h.start);
  keep("pub-hours-offset", h.offset ?? 0);
  keep("pub-hours-end", h.end);
  const days = $("pub-hours-days");
  if (!days.children.length) dayChips(days);
  for (const box of days.querySelectorAll("input")) box.checked = h.days.includes(Number(box.value));
  const more = $("pub-more-hours");
  if (!more.contains(document.activeElement)) more.replaceChildren(...(publicView.more_hours || []).map(moreHoursRow));
  $("pub-add-hours").disabled = (publicView.more_hours || []).length >= MAX_MORE_HOURS;
  const now = publicView.hours_now || { open: true };
  const hint = !h.on ? "Open all the time." : now.open ? "✓ Open now."
    : now.next ? `Closed now. Opens ${whenNext(now.next, now.now)}.`
      : sunset && !publicView.home ? "⚠ There's no home location to work out sunset from, so the page won't open. Set it in Home Assistant (Settings → System → General)."
        : !h.days.length ? "⚠ No days are picked, so the page never opens."
          : "⚠ These hours don't come round: the sun doesn't set before they end. Pick a later closing time.";
  $("pub-hours-hint").textContent = hint;
  $("pub-hours-hint").classList.toggle("warn", hint.startsWith("⚠"));
}

function renderPublicGuard() {
  const view = publicView;
  const keep = (id, value) => { if (document.activeElement !== $(id)) $(id).value = value; };
  keep("pub-address-input", view.address);
  keep("pub-distance", view.distance);
  $("pub-nearby").checked = view.nearby;
  $("pub-distance").disabled = !view.nearby;
  $("pub-link").textContent = visitorLink(view, location.hostname);
  $("pub-sign").href = "sign";
  if (document.activeElement !== $("pub-sign-text")) $("pub-sign-text").value = view.look?.sign_text || "";
  $("pub-nearby-hint").textContent = nearbyText(view);
  $("pub-nearby-hint").classList.toggle("warn", view.nearby && !view.home);
  keep("pub-admin-pin", view.admin_pin || "");
  $("pub-admin-note").textContent = view.admin_pin && view.admin_pin === view.listen_pin
    ? "⚠ This is the same as the listening PIN, so anyone you give that to can get in as admin too." : "";
  $("pub-admin-note").classList.toggle("warn", !!$("pub-admin-note").textContent);
}

let pubDragging = null; // the item being dragged in What visitors can pick

function renderPublicItems() {
  const view = publicView;
  renderPublicGuard();
  renderPublicHours();
  renderPublicLook();
  renderPublicWords();
  const dayPick = (k, key, label) => {
    const it = view.items[k];
    const day = document.createElement("select"), month = document.createElement("select");
    for (let k = 1; k <= 31; k++) day.add(new Option(String(k), String(k).padStart(2, "0")));
    MONTHS.forEach((m, k) => month.add(new Option(m, String(k + 1).padStart(2, "0"))));
    day.setAttribute("aria-label", `${label} day`);
    month.setAttribute("aria-label", `${label} month`);
    [month.value, day.value] = it[key].split("-");
    const set = () => {
      const most = new Date(Date.UTC(2000, Number(month.value), 0)).getUTCDate(); // 29 in February
      if (Number(day.value) > most) day.value = String(most).padStart(2, "0");
      publicView.items[k][key] = `${month.value}-${day.value}`;
      savePublic();
    };
    day.addEventListener("change", set);
    month.addEventListener("change", set);
    return [day, month];
  };
  // Order, as visitors see it: ↑ ↓ on each row, or drag it by its grip.
  const moveTo = (from, to) => {
    if (to < 0 || to >= publicView.items.length || to === from) return;
    const [it] = publicView.items.splice(from, 1);
    publicView.items.splice(to, 0, it);
    savePublic();
  };
  const order = (row, k, label) => {
    const grip = Object.assign(document.createElement("span"), { className: "pub-grip", textContent: "⠿", title: "Drag to move" });
    grip.setAttribute("aria-hidden", "true");
    grip.addEventListener("pointerdown", () => { row.draggable = true; });
    row.addEventListener("dragstart", (e) => { pubDragging = k; e.dataTransfer.effectAllowed = "move"; row.classList.add("dragging"); });
    row.addEventListener("dragend", () => { row.draggable = false; row.classList.remove("dragging"); pubDragging = null; });
    row.addEventListener("dragover", (e) => { if (pubDragging != null && pubDragging !== k) e.preventDefault(); });
    row.addEventListener("drop", (e) => { e.preventDefault(); if (pubDragging != null) moveTo(pubDragging, k); });
    const up = button("↑", () => moveTo(k, k - 1), "ghost small");
    up.disabled = k === 0;
    up.setAttribute("aria-label", `Move ${label} up`);
    const down = button("↓", () => moveTo(k, k + 1), "ghost small");
    down.disabled = k === view.items.length - 1;
    down.setAttribute("aria-label", `Move ${label} down`);
    const box = Object.assign(document.createElement("div"), { className: "pub-order" });
    box.append(up, down);
    return [grip, box];
  };
  let underHeading = false;
  const rows = view.items.map((it, k) => {
    const row = document.createElement("div");
    row.className = "pub-item";
    if (it.kind === "heading") {
      // A heading: the shows after it, up to the next one, are in a box with it on visitors' phones.
      underHeading = true;
      row.classList.add("pub-heading");
      const name = Object.assign(document.createElement("input"), { type: "text", value: it.name, maxLength: 60 });
      name.setAttribute("aria-label", "Heading");
      name.addEventListener("change", () => {
        const v = name.value.trim().replace(/\s+/g, " ");
        if (!v) { name.value = it.name; return; }
        publicView.items[k].name = v;
        savePublic();
      });
      const text = Object.assign(document.createElement("div"), { className: "pub-item-text" });
      text.append(name, Object.assign(document.createElement("span"), { className: "hint", textContent: "Heading: the shows below it, up to the next heading, are grouped under it" }));
      const remove = button("Remove", () => { publicView.items.splice(k, 1); savePublic(); }, "ghost");
      remove.title = "Takes the heading away. The shows under it stay on the page.";
      const [grip, box] = order(row, k, `the heading ${it.name}`);
      row.append(grip, text, box, remove);
      return row;
    }
    if (underHeading) row.classList.add("pub-under");
    const text = document.createElement("div");
    text.className = "pub-item-text";
    const name = document.createElement("div");
    name.className = "pub-item-name";
    const archived = it.kind === "show" && !(it.id in publicNames.show) && it.id in publicNames.archived;
    const missing = !archived && !(it.id in publicNames[it.kind]);
    const empty = it.kind === "playlist" && publicNames.empty.has(it.id);
    const wip = it.kind === "show" && !archived && !missing && publicNames.wip?.has(it.id);
    name.textContent = publicNames[it.kind][it.id] ?? publicNames.archived[it.id] ?? it.id;
    const hint = document.createElement("div");
    hint.className = "hint";
    hint.textContent = archived ? "Archived, so visitors don't see it. Restore it under Library → Shows to show it again."
      : missing ? `Not found or not saved yet, so visitors don't see it.`
        : wip ? "In progress, so visitors don't see it. Mark it finished in its ⋯ menu under Library → Shows."
        : empty ? "Its shows are all archived or not saved yet, so visitors don't see it."
        : itemText(it, view.today);
    const dates = document.createElement("div");
    dates.className = "row";
    const dated = document.createElement("input");
    dated.type = "checkbox";
    dated.checked = !!it.from;
    const dl = document.createElement("label");
    dl.append(dated, " Only from");
    dates.append(dl);
    if (it.from) dates.append(...dayPick(k, "from", "First"), "until", ...dayPick(k, "to", "Last"), "every year");
    dated.addEventListener("change", () => {
      const cur = publicView.items[k];
      if (dated.checked) [cur.from, cur.to] = ["12-01", "01-06"];
      else cur.from = cur.to = "";
      savePublic();
    });
    text.append(name, hint, dates);
    const remove = document.createElement("button");
    remove.className = "ghost";
    remove.textContent = "Remove";
    remove.title = "Takes it off the public page. The show or playlist itself stays.";
    remove.addEventListener("click", () => { publicView.items.splice(k, 1); savePublic(); });
    const [grip, box] = order(row, k, name.textContent);
    row.append(grip, text, box, remove);
    return row;
  });
  if (!rows.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "Nothing yet. Add a show or playlist below.";
    rows.push(p);
  }
  $("pub-items").replaceChildren(...rows);
  const left = Object.values(publicOffer()).some((list) => list.some((x) => !x.why));
  $("pub-add").hidden = !left; // headings can still be added
  $("pub-all-added").hidden = left;
  $("pub-per-phone").value = view.per_phone;
  $("pub-repeat").value = view.repeat_minutes ?? 15;
  $("pub-finish-close").checked = view.finish_by_close !== false;
  $("pub-rest-after").value = view.rest_after ?? 30;
  $("pub-rest-for").value = view.rest_for ?? 5;
  $("pub-phone-wait").value = view.phone_wait ?? 5;
  drawPublicListen(view);
  $("pub-queue").value = view.queue;
  drawPublicPick(view.pick);
}

// Queue or vote: with voting, one vote per phone each round, so the queue's limits don't apply.
function drawPublicPick(pick = "queue") {
  $("pub-pick").value = pick;
  const vote = pick === "vote";
  $("pub-queue-only").hidden = vote;
  $("pub-phone-wait-field").hidden = vote;
  $("pub-pick-hint").textContent = vote
    ? "While a show plays, visitors vote for the next one, one vote per phone, changeable until it starts. The most-voted plays next (a tie goes to the first to get there). With nothing on, the first vote plays straight away; with no votes, the lights rest. Your admin phone still picks outright, ahead of the votes."
    : "Each pick waits its turn in the queue, and plays in the order they came.";
}

// Listening on phones: the switch, the PIN, and what visitors need.
function drawPublicListen(view) {
  $("pub-listen").checked = !!view.listen;
  $("pub-listen-more").hidden = !view.listen;
  $("pub-phones").checked = !!view.phones;
  $("pub-record").checked = !!view.record;
  const pinOn = $("pub-listen-pin-on");
  // Ticked with no PIN yet stays ticked while you type one.
  if (document.activeElement !== $("pub-listen-pin") && !(pinOn.checked && !view.listen_pin)) pinOn.checked = !!view.listen_pin;
  if (document.activeElement !== $("pub-listen-pin")) $("pub-listen-pin").value = view.listen_pin || "";
  $("pub-listen-pin-wrap").hidden = !pinOn.checked;
  $("pub-listen-note").textContent = listenNote(view, pinOn.checked);
  // Set with the pre-show check's timing test, for every phone.
  $("pub-listen-timing").textContent = `${timingText(view.listen_offset)} Set it with the timing step of the pre-show check (Setup → Devices).`;
  $("pub-listen-timing-reset").hidden = !view.listen_offset;
}

// What to tell you under the listening settings.
function listenNote(view, pinTicked) {
  const notes = [];
  if (pinTicked && !view.listen_pin) notes.push("Type a PIN of 4 to 8 numbers. Until then, anyone nearby can listen.");
  else if (view.listen_pin) notes.push(`Visitors type ${view.listen_pin} to listen.`);
  if (!view.on) notes.push("Turn on Let visitors start shows (Setup → More) for the page to open.");
  if (view.can_shrink_songs === false) notes.push("Songs go to phones as they are, so big ones take a while to load on mobile data.");
  return notes.join(" ");
}

// What could still go on the public page: {show: [{id, name, why?}], playlist: […]}. A show that isn't
// ready is listed with why it can't be picked yet.
function publicOffer() {
  const added = new Set((publicView?.items || []).map((it) => `${it.kind}:${it.id}`));
  const out = { show: [], playlist: [] };
  for (const kind of ["show", "playlist"]) {
    for (const [id, name] of Object.entries(publicNames[kind] || {})) {
      if (!added.has(`${kind}:${id}`) && !(kind === "playlist" && publicNames.empty.has(id))) {
        out[kind].push(kind === "show" && publicNames.wip?.has(id) ? { id, name, wip: true } : { id, name });
      }
    }
  }
  for (const [id, name] of Object.entries(publicNames.unready || {})) {
    if (!added.has(`show:${id}`)) out.show.push({ id, name, why: "Open it and save it to offer it", wip: publicNames.wip?.has(id) });
  }
  return out;
}

// + Add shows or playlists…: a window to pick any number from either list, going into their folders.
function pickForPublic() {
  const offer = publicOffer();
  const kinds = ["show", "playlist"].filter((k) => offer[k].length);
  if (!kinds.length) return;
  const LIST = { show: { folders: "shows", one: "show", top: "Shows" }, playlist: { folders: "playlists", one: "playlist", top: "Playlists" } };
  const st = { kind: kinds[0], at: { show: "", playlist: "" }, picked: new Set(), wip: false };
  const { dlg, body, foot } = editWindow("Add to the public page");
  dlg.classList.add("pick-dialog");
  const chips = Object.assign(document.createElement("div"), { className: "day-chips" });
  chips.setAttribute("role", "radiogroup");
  chips.setAttribute("aria-label", "Show");
  for (const k of kinds) {
    const label = document.createElement("label");
    const r = Object.assign(document.createElement("input"), { type: "radio", name: "pub-pick-kind", checked: k === st.kind });
    r.addEventListener("change", () => { st.kind = k; find.value = ""; draw(); });
    label.append(r, ` ${LIST[k].top}`);
    chips.append(label);
  }
  const find = Object.assign(document.createElement("input"), { type: "search", placeholder: "Find in any folder", autocomplete: "off" });
  find.setAttribute("aria-label", "Find");
  find.addEventListener("input", () => draw());
  // Shows in progress are left out unless asked for: visitors won't see them until they're finished.
  const wipBox = Object.assign(document.createElement("input"), { type: "checkbox" });
  wipBox.addEventListener("change", () => { st.wip = wipBox.checked; draw(); });
  const wipLabel = document.createElement("label");
  wipLabel.append(wipBox, " Show in-progress shows too");
  wipLabel.hidden = !offer.show.some((x) => x.wip);
  const nav = Object.assign(document.createElement("nav"), { className: "folder-path" });
  nav.setAttribute("aria-label", "Folder");
  const subs = Object.assign(document.createElement("div"), { className: "song-list ns-folders" });
  const list = Object.assign(document.createElement("div"), { className: "song-list" });
  list.setAttribute("role", "group");
  const findBox = Object.assign(document.createElement("div"), { className: "ns-find" });
  findBox.append(find);
  body.append(...(kinds.length > 1 ? [chips] : []), findBox, wipLabel, nav, subs, list);
  const count = Object.assign(document.createElement("span"), { className: "hint" });
  count.setAttribute("aria-live", "polite");
  const add = button("Add", () => {
    for (const key of st.picked) {
      const [kind, ...id] = key.split(":");
      publicView.items.push({ kind, id: id.join(":"), from: "", to: "" });
    }
    dlg.close();
    savePublic();
  }, "primary");
  foot.append(count, Object.assign(document.createElement("span"), { className: "spacer" }), button("Cancel", () => dlg.close()), add);
  const go = (id) => { st.at[st.kind] = id; find.value = ""; draw(); subs.querySelector("button")?.focus() || list.querySelector("input")?.focus(); };
  function draw() {
    const k = st.kind, L = LIST[k];
    const byId = new Map(offer[k].filter((x) => st.wip || !x.wip).map((x) => [x.id, x]));
    wipLabel.hidden = k !== "show" || !offer.show.some((x) => x.wip);
    const folders = foldersOf(L.folders);
    const view = browse({ folders, keys: [...byId.keys()], at: st.at[k], find: find.value, nameOf: (id) => byId.get(id).name });
    st.at[k] = view.at;
    pathNav(nav, view.trail, L.top, go);
    subs.replaceChildren(...view.subs.map((sub) => folderButton(sub, L.one, go)));
    subs.hidden = !view.subs.length;
    const rows = view.items.map(({ key }) => byId.get(key)).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      .map((x) => {
        const key = `${k}:${x.id}`;
        const row = Object.assign(document.createElement("label"), { className: `song-row${st.picked.has(key) ? " picked" : ""}${x.why ? " disabled" : ""}` });
        const box = Object.assign(document.createElement("input"), { type: "checkbox", checked: st.picked.has(key), disabled: !!x.why });
        box.addEventListener("change", () => { if (box.checked) st.picked.add(key); else st.picked.delete(key); row.classList.toggle("picked", box.checked); tally(); });
        const where = view.finding ? pathText(folders, x.id) : "";
        const text = document.createElement("span");
        text.append(Object.assign(document.createElement("b"), { textContent: x.name }));
        if (where) text.append(Object.assign(document.createElement("span"), { className: "hint", textContent: `in ${where}` }));
        if (x.why) text.append(Object.assign(document.createElement("span"), { className: "hint why", textContent: x.why }));
        else if (x.wip) text.append(Object.assign(document.createElement("span"), { className: "hint why", textContent: "In progress: visitors won't see it until it's finished" }));
        row.append(box, text);
        return row;
      });
    list.replaceChildren(...(rows.length ? rows : [Object.assign(document.createElement("p"), { className: "hint",
      textContent: find.value.trim() ? "Nothing matches that." : view.subs.length ? "" : `No ${L.one}s here.` })]));
    tally();
  }
  function tally() {
    const n = st.picked.size;
    count.textContent = n ? `${n} picked` : "Tick what to add";
    add.textContent = n > 1 ? `Add ${n}` : "Add";
    add.disabled = !n;
  }
  draw();
  dlg.showModal();
  find.focus();
}

async function loadPublic({ items = false } = {}) {
  try {
    const view = await api("api/public");
    if (!pubPending) publicView = view;
    if (phonesOn !== !!view.phones) {
      phonesOn = !!view.phones;
      layoutPreview();
      drawHouse();
      if (!$("view-shows").hidden) renderShowLists(); // the On phones badges
    }
    renderPublicQueue(view);
    $("pub-on").checked = view.on;
    if (!items) return;
    await keepShowsReady();
    const [shows, lists, archived] = await Promise.all([api("api/shows"), api("api/playlists"),
      api("api/shows/archived").catch(() => [])]);
    // Archived shows aren't offered: visitors can't see them until they're restored.
    publicNames = {
      show: Object.fromEntries(shows.filter((s) => s.baked).map((s) => [s.id, s.name])),
      // Marked in progress: visitors don't get them until they're finished.
      wip: new Set(shows.filter((s) => s.in_progress).map((s) => s.id)),
      // Shows that still couldn't be made ready, offered greyed out with what to do.
      unready: Object.fromEntries(shows.filter((s) => !s.baked).map((s) => [s.id, s.name])),
      playlist: Object.fromEntries(lists.map((p) => [p.id, p.name])),
      archived: Object.fromEntries(archived.map((s) => [s.id, s.name])),
    };
    // Playlists with nothing visitors could play: every show archived, deleted or not saved yet.
    publicNames.empty = emptyPlaylists(lists, new Set(Object.keys(publicNames.show).filter((id) => !publicNames.wip.has(id))));
    renderPublicItems();
  } catch (e) {
    status(`Couldn't load the public page settings: ${e.message}`, true, "public");
  }
}

// The preview beside the settings catches up as soon as something's saved.
function refreshPreview() {
  $("pub-preview-frame").contentWindow?.postMessage("refresh", location.origin);
}

// Saves go one at a time, each sending your latest settings; only the last answer is drawn.
let pubSaving = Promise.resolve();
let pubPending = 0;

function savePublic() {
  if (!publicView) {
    status("Couldn't save the public page settings: they haven't loaded. Reload the page and try again.", true, "public");
    return pubSaving;
  }
  publicView.on = $("pub-on").checked;
  publicView.address = $("pub-address-input").value.trim().replace(/\/+$/, "");
  publicView.nearby = $("pub-nearby").checked;
  if (Number($("pub-distance").value)) publicView.distance = Number($("pub-distance").value);
  if (shownPage === "public") {
    const pin = $("pub-admin-pin").value.trim();
    if (!pin || /^[0-9]{4,8}$/.test(pin)) publicView.admin_pin = pin;
    else status("A PIN is 4 to 8 numbers. The admin PIN you had stays until you type one.", "hint");
  }
  if (shownPage === "public") {
    const sunset = $("pub-hours-start-kind").value === "sunset";
    const hours = {
      on: $("pub-hours-on").checked,
      start: sunset ? "sunset"
        : $("pub-hours-start").value || (publicView.hours.start === "sunset" ? "17:00" : publicView.hours.start),
      end: $("pub-hours-end").value || publicView.hours.end,
      days: [...$("pub-hours-days").querySelectorAll("input:checked")].map((b) => Number(b.value)),
      from: "", to: "",
    };
    if (sunset) hours.offset = Math.max(-180, Math.min(180, Math.round(Number($("pub-hours-offset").value) || 0)));
    // Start and end can't be the same time: say so, and keep the saved hours (everything else saves).
    if (hours.start !== hours.end) publicView.hours = hours;
    else status("Opening and closing can't be the same time. Pick a different time for one of them.", "hint");
    publicView.more_hours = readMoreHours();
    const picked = document.querySelector("input[name=pub-picture]:checked");
    const shown = lookFor(publicView, pubLookFor);
    const form = {
      ...publicView.look,
      title: $("pub-title").value, welcome: $("pub-welcome").value, theme: $("pub-theme").value,
      mode: $("pub-mode").value, snow: $("pub-snow").checked, picture: picked ? picked.value : shown.picture,
      link: $("pub-link-url").value.trim(), link_text: $("pub-link-text").value,
      sign_text: $("pub-sign-text").value,
      spacing: $("pub-spacing").value, corners: $("pub-corners").value, size: $("pub-size").value,
      borders: $("pub-borders").checked,
      show_length: $("pub-show-length").checked,
      covers: $("pub-covers").checked,
      tour: $("pub-tour").checked,
      warning: $("pub-warning").value,
      colours: Object.fromEntries([...document.querySelectorAll("#pub-colours input[data-colour]")]
        .map((i) => [i.dataset.colour, i.value])),
    };
    // A dated look takes only what it can change; the rest (the link, say) stays on your everyday look.
    const row = pubLookFor && publicView.looks.find((r) => r.id === pubLookFor);
    if (row) {
      row.look = Object.fromEntries(DATED_KEYS.map((k) => [k, form[k]]));
      publicView.look = { ...form, ...Object.fromEntries(DATED_KEYS.map((k) => [k, publicView.look[k]])) };
    } else publicView.look = form;
  }
  if (shownPage === "public" && $("pub-word-list").children.length) publicView.words = publicWords();
  if (Number($("pub-per-phone").value)) publicView.per_phone = Number($("pub-per-phone").value);
  if (shownPage === "public") {
    publicView.listen = $("pub-listen").checked;
    publicView.phones = $("pub-phones").checked;
    publicView.record = $("pub-record").checked;
    const pin = $("pub-listen-pin").value.trim();
    if (!$("pub-listen-pin-on").checked) publicView.listen_pin = "";
    else if (/^[0-9]{4,8}$/.test(pin)) publicView.listen_pin = pin;
    else if (pin) status("A PIN is 4 to 8 numbers. The PIN you had stays until you type one.", "hint");
  }
  if (Number($("pub-queue").value)) publicView.queue = Number($("pub-queue").value);
  if (shownPage === "public") publicView.pick = $("pub-pick").value === "vote" ? "vote" : "queue";
  if (shownPage === "public") publicView.finish_by_close = $("pub-finish-close").checked;
  for (const [id, key] of [["pub-repeat", "repeat_minutes"], ["pub-phone-wait", "phone_wait"],
    ["pub-rest-after", "rest_after"], ["pub-rest-for", "rest_for"]]) {
    const n = Number($(id).value);
    if ($(id).value !== "" && Number.isFinite(n)) publicView[key] = Math.max(0, Math.round(n));
  }
  if (shownPage === "public") renderPublicItems();
  pubPending++;
  pubSaving = pubSaving.then(async () => {
    const { on, items, per_phone, queue, address, nearby, distance, look, looks, hours, more_hours, words, listen, listen_pin, admin_pin,
      repeat_minutes, phone_wait, finish_by_close, rest_after, rest_for, pick, phones, record } = publicView;
    try {
      const view = await api("api/public", {
        method: "PUT", json: { on, items, per_phone, queue, address, nearby, distance, look, looks, hours, ...(more_hours ? { more_hours } : {}), words, listen, listen_pin, admin_pin,
          repeat_minutes, phone_wait, finish_by_close, rest_after, rest_for, phones: !!phones, record: !!record,
          ...(pick ? { pick } : {}) },
      });
      if (phonesOn !== !!view.phones) { phonesOn = !!view.phones; layoutPreview(); }
      if (pubPending === 1) {
        publicView = view;
        if (shownPage === "public") renderPublicItems();
      }
      renderPublicQueue(view);
      refreshPreview();
      status("Public page saved", "saved", "public");
    } catch (e) {
      status(`Couldn't save the public page settings: ${e.message}`, true, "public");
    } finally {
      pubPending--;
    }
  });
  return pubSaving;
}

function wirePublic() {
  $("pub-on").addEventListener("change", () => savePublic());
  $("pub-open").addEventListener("click", () => showView("public"));
  $("pub-per-phone").addEventListener("change", savePublic);
  $("pub-repeat").addEventListener("change", () => savePublic());
  $("late-card").addEventListener("change", saveLateSpeaker);
  $("pub-phone-wait").addEventListener("change", () => savePublic());
  $("pub-listen-card").addEventListener("change", () => savePublic());
  $("pub-phones-card").addEventListener("change", () => savePublic());
  $("pub-record-card").addEventListener("change", () => savePublic());
  $("pub-listen-pin-on").addEventListener("change", () => {
    $("pub-listen-pin-wrap").hidden = !$("pub-listen-pin-on").checked;
    if ($("pub-listen-pin-on").checked && !$("pub-listen-pin").value) $("pub-listen-pin").focus();
  });
  for (const id of ["pub-address-input", "pub-nearby", "pub-distance", "pub-sign-text"]) {
    $(id).addEventListener("change", savePublic);
  }
  $("pub-hours-card").addEventListener("change", () => savePublic());
  $("pub-add-hours").addEventListener("click", () => {
    const first = publicView.hours;
    const h = { start: first.start, end: first.end === "22:00" ? "23:00" : "22:00", days: [5, 6],
      ...(first.start === "sunset" ? { offset: first.offset ?? 0 } : {}) };
    if (h.start === h.end) h.start = "17:00";
    $("pub-more-hours").append(moreHoursRow(h, $("pub-more-hours").children.length));
    savePublic();
    $("pub-more-hours").lastElementChild?.querySelector("select")?.focus();
  });
  $("pub-admin-pin").addEventListener("change", () => savePublic());
  $("pub-look").addEventListener("change", (e) => {
    if (e.target.id === "pub-look-for") pickPublicLook(e.target.value);
    else if (e.target.id !== "pub-picture-file") savePublic();
  });
  $("pub-looks-add").addEventListener("click", async () => {
    const name = await askText("Add a dated look", { label: "Name", yes: "Add", max: 40,
      hint: "Such as Halloween or Christmas. It starts as a copy of your everyday look, from today for a month." });
    if (!name?.trim()) return;
    await pubSaving;
    const row = newDatedLook(publicView, name.trim().replace(/\s+/g, " "), publicView.today);
    (publicView.looks ||= []).push(row);
    await savePublic();
    pickPublicLook(publicView.looks.some((r) => r.id === row.id) ? row.id : "");
  });
  $("pub-showing").addEventListener("change", () => savePublic());
  $("pub-word-list").addEventListener("change", () => savePublic());
  $("pub-words-reset").addEventListener("click", async () => {
    if (!(await askYes("Put every word on the public page back to how it started? Your title, welcome and link stay.", { yes: "Put them back" }))) return;
    for (const input of document.querySelectorAll("#pub-word-list input[data-word]")) input.value = input.dataset.default;
    savePublic();
  });
  const tabs = [...document.querySelectorAll(".pub-tab")];
  for (const t of tabs) {
    t.addEventListener("click", () => openPublicSection(t.dataset.pubtab));
    // The arrow keys move between them, as in any tab list.
    t.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(t);
      const to = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowDown: (i + 1) % tabs.length, ArrowUp: (i + tabs.length - 1) % tabs.length,
        Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[to];
      openPublicSection(next.dataset.pubtab);
      next.focus();
    });
  }
  openPublicSection(prefs.get("public.tab", "access"));
  $("pub-picture-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      await pubSaving;
      status("Uploading the picture…");
      const where = pubLookFor ? `?look=${encodeURIComponent(pubLookFor)}` : "";
      const view = await api(`api/public/picture${where}`, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      publicView = { ...view, items: publicView.items };
      pubPictureBump++;
      renderPublicItems();
      refreshPreview();
      status("Public page picture saved", "saved", "public");
    } catch (e2) {
      status(`Couldn't save the picture: ${e2.message}`, true, "public");
    }
  });
  $("pub-copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("pub-link").textContent);
      status("Visitors' link copied");
    } catch {
      status("Couldn't copy it here. Select the link and copy it yourself.", "hint");
    }
  });
  $("pub-new-code").addEventListener("click", async () => {
    if (!(await askYes("Make a new code? The old link, and any QR code you've printed, stop working.", { yes: "Make a new code", danger: true }))) return;
    try {
      await pubSaving;
      const view = await api("api/public/code", { method: "POST" });
      publicView.code = view.code;
      renderPublicGuard();
      status("New code made. Share the new link", "saved", "public");
    } catch (e) {
      status(`Couldn't make a new code: ${e.message}`, true, "public");
    }
  });
  $("pub-queue").addEventListener("change", savePublic);
  $("pub-pick").addEventListener("change", () => { drawPublicPick($("pub-pick").value); savePublic(); });
  $("pub-add").addEventListener("click", () => { if (publicView) pickForPublic(); });
  $("pub-add-heading").addEventListener("click", async () => {
    if (!publicView) return;
    const name = await askText("Add a heading", { label: "Heading", max: 60, yes: "Add",
      hint: "Such as Christmas favourites. Move it above the shows it's for." });
    if (!name) return;
    publicView.items.push({ kind: "heading", name });
    savePublic();
  });
  $("pub-clear").addEventListener("click", async () => {
    try {
      renderPublicQueue(await api("api/public/clear", { method: "POST" }));
      status("Visitors' queue cleared");
    } catch (e) {
      status(`Couldn't clear the queue: ${e.message}`, true, "public");
    }
  });
  // Keep the queue up to date while you're looking at it.
  setInterval(async () => {
    if (document.hidden || shownPage !== "public") return;
    try {
      const view = await api("api/public");
      renderPublicQueue(view);
      // Open or closed changes by the clock, so the Opening hours line follows it.
      if (publicView && !pubPending) { publicView.hours_now = view.hours_now; renderPublicHours(); }
    } catch { /* offline for a moment */ }
  }, 5000);
}

// setup guide ----------------------------------------------------------------
// One window that walks a new user from nothing to a show. Each step uses the add-on's own windows
// (Add a light, Find, Add a speaker), so there's one way of doing each thing.
const WZ_STEPS = ["welcome", "lights", "check", "speaker", "house", "show", "next"];
const wz = { step: "welcome", start: "setup", house: "sample", song: "sample", ref: null };

function openWizard() {
  Object.assign(wz, { start: canStartDemo(app.deviceList) ? "demo" : "setup", house: "sample", song: "sample", ref: null });
  $("wz-show-name").value = "My first show";
  $("wz-song-name").textContent = "An MP3 or other song file from this device. It's split into its vocals, drums and bass as it's added, and you can paste its words.";
  wizardStep("welcome");
  if (!$("wizard").open) $("wizard").showModal();
}

function closeWizard() {
  prefs.set("wizard.done", true);
  if ($("wizard").open) $("wizard").close();
}

function pick(box, attr, value) {
  for (const b of $(box).querySelectorAll(`[data-${attr}]`)) b.classList.toggle("sel", b.dataset[attr] === value);
}

function wizardStep(step) {
  wz.step = step;
  const n = WZ_STEPS.indexOf(step);
  for (const sec of $("wizard").querySelectorAll("[data-wz-step]")) sec.hidden = sec.dataset.wzStep !== step;
  $("wz-dots").replaceChildren(...WZ_STEPS.map((s, i) => Object.assign(document.createElement("span"),
    { className: i <= n ? "on" : "" })));
  $("wz-step").textContent = `Step ${n + 1} of ${WZ_STEPS.length}`;
  $("wz-title").textContent = { welcome: "Welcome to HA-liday Show", lights: "Add your lights", check: "Check each light",
    speaker: "Where should the music play?", house: "Your house", show: "Make your first show", next: "What next" }[step];
  const q = (w) => $("wizard").querySelector(`[data-wz="${w}"]`);
  const back = q("back"), second = q("secondary"), first = q("primary");
  back.hidden = step === "welcome";
  second.hidden = step === "lights" || step === "check";
  $("wz-error").hidden = true;
  if (step === "welcome") {
    $("wz-start").querySelector('[data-start="demo"]').hidden = !canStartDemo(app.deviceList);
    pick("wz-start", "start", wz.start);
    second.textContent = "Skip, I'll look around";
    first.textContent = wz.start === "demo" ? "Start the demo" : "Let's start";
  } else if (step === "lights") {
    renderWizardLights();
    first.textContent = "Next";
  } else if (step === "check") {
    renderWizardCheck();
    first.textContent = "Next";
  } else if (step === "speaker") {
    renderWizardSpeakers();
    second.textContent = "Skip";
    first.textContent = "Next";
  } else if (step === "house") {
    const own = house.photo && !house.sample;
    $("wz-house").hidden = own;
    if (own) wz.house = "photo";
    pick("wz-house", "house", wz.house);
    $("wz-house-note").innerHTML = own ? "Your photo is already up. Trace your lights on it under <b>Setup → House</b>."
      : wz.house === "photo" && !house.sample ? "Photo saved. Trace your lights on it under <b>Setup → House</b> when you're ready." : "";
    second.textContent = "Skip";
    first.textContent = "Next";
  } else if (step === "next") {
    back.hidden = true;
    second.hidden = true;
    first.textContent = "Done";
  } else if (step === "show") {
    pick("wz-song", "song", wz.song);
    second.textContent = "Start with a blank show";
    first.textContent = "✨ Generate my show";
    first.disabled = !app.deviceList.length;
    first.title = app.deviceList.length ? "" : "Add a light first, so there's something to put effects on";
    return;
  }
  first.disabled = false;
  first.title = "";
}

function wizardRow(title, detail, ...end) {
  const row = document.createElement("div");
  row.className = "wz-row";
  const grow = document.createElement("span");
  grow.className = "grow";
  grow.append(Object.assign(document.createElement("b"), { textContent: title }),
    Object.assign(document.createElement("span"), { textContent: detail }));
  row.append(grow, ...end);
  return row;
}

const lightWhere = (d) => isHa(d) ? (d.entity || "Home Assistant") : d.ip || "Planned, no IP yet";
const lightKind = (d) => isWled(d) ? "WLED" : isHa(d) ? "Home Assistant" : d.kind === "twinkly" ? "Twinkly"
  : d.kind === "ddp" ? "DDP" : d.kind === "e131" ? "E1.31" : d.sku || "Govee";

function renderWizardLights() {
  $("wz-lights").replaceChildren(...app.deviceList.map((d) => wizardRow(d.name, `${lightKind(d)} · ${lightWhere(d)}`)));
  $("wz-add-light").textContent = app.deviceList.length ? "+ Add another light" : "+ Add a light";
}

function renderWizardCheck() {
  const box = $("wz-check");
  if (!app.deviceList.length) {
    box.replaceChildren(wizardRow("No lights yet", "Go back to add one, or carry on and add them later."));
    return;
  }
  box.replaceChildren(...app.deviceList.map((d) => {
    const end = [];
    if (!linked(d)) end.push(Object.assign(document.createElement("span"), { className: "hint", textContent: "Planned: test it when it arrives" }));
    else if (isPixels(d) || isHa(d)) {
      end.push(button("Test", () => testLight(d)));
      end.push(Object.assign(document.createElement("span"), { className: "hint ok", textContent: "✓ Set up" }));
    } else {
      end.push(button("Test", async () => { if (await testLight(d)) status(`Testing ${d.name} for 20 seconds`); }));
      const find = button("Find", () => findSegments(d), "ghost");
      find.disabled = LONG_PROTOCOLS.includes(d.protocol);
      end.push(find);
    }
    return wizardRow(d.name, isHa(d) ? "One colour at a time" : countText(d), ...end);
  }));
}

function renderWizardSpeakers() {
  const off = app.haAvailable === false;
  $("wz-speaker-help").innerHTML = off
    ? "Home Assistant isn't reachable from HA-liday Show, so songs play in this browser for now. You can add a speaker later under <b>Setup → Speakers</b>."
    : "Add the speaker the music should play on, and the lights follow it. Or skip this and play songs in this browser while you design.";
  $("wz-add-speaker").hidden = off;
  $("wz-speakers").replaceChildren(...(off ? [] : app.speakers.map((s) => wizardRow(s.name, s.entity_id,
    Object.assign(document.createElement("span"), { className: "hint ok", textContent: "✓ Added" })))));
}

async function wizardNext() {
  const step = wz.step;
  if (step === "welcome") {
    if (wz.start === "demo") { closeWizard(); await tryDemo(); return; }
    wizardStep("lights");
  } else if (step === "lights") wizardStep("check");
  else if (step === "check") wizardStep("speaker");
  else if (step === "speaker") {
    // The first speaker added plays shows started from automations, until one is picked in Setup → Speakers.
    if (app.speakers.length && !app.defaultSpeaker) {
      try {
        await api("api/speakers/show", { method: "PUT", json: { entity_id: app.speakers[0].entity_id } });
        await loadSpeakers();
      } catch { /* it can be picked under Setup → Speakers */ }
    }
    wizardStep("house");
  } else if (step === "house") {
    if (wz.house === "sample" && house.sample) {
      const todo = houseLights().filter((d) => !house.paths[d.id]?.length);
      if (todo.length) placeLightsOnSample(todo);
    }
    wizardStep("show");
  } else if (step === "show") await wizardMakeShow(true);
  else if (step === "next") closeWizard();
}

async function wizardMakeShow(generated) {
  const name = $("wz-show-name").value.trim() || "My first show";
  if (wz.song === "file" && !wz.ref) { $("wz-error").textContent = "Add your song first, or use the sample song."; $("wz-error").hidden = false; return; }
  $("wizard").close();
  prefs.set("wizard.done", true); // even if the page is closed while the show is made
  showView("editor");
  try {
    const song = wz.song === "file" ? wz.ref : await sampleSong();
    // Your own song's colours when you picked some as it was added, else the season's.
    const own = wz.song === "file" ? await songPalette(wz.ref) : null;
    const palette = own || seasonalPalette() || allPalettes().find((p) => p.name === "Christmas");
    await makeShow(name, song, generated ? palette.colors : null, palette);
    status(generated ? `${name} is ready: press ▶ Play` : `${name} is ready for your effects`);
    // Then where to go next, as the guide's last page.
    $("wz-next-lead").innerHTML = generated ? `<b>${esc(name)}</b> is ready. Press <b>▶ Play</b> to watch it on the house.`
      : `<b>${esc(name)}</b> is ready for your effects: drag across a light's track and press <b>＋ Add effect…</b>.`;
    wizardStep("next");
    $("wizard").showModal();
  } catch (e) {
    prefs.set("wizard.done", true);
    status(`Couldn't make the show: ${e.message}`, true);
  }
}

function wireWizard() {
  const dlg = $("wizard");
  $("btn-wizard").addEventListener("click", openWizard);
  dlg.addEventListener("cancel", () => prefs.set("wizard.done", true));
  dlg.addEventListener("click", (e) => {
    const what = e.target.closest("[data-wz]")?.dataset.wz;
    if (what === "close") closeWizard();
    else if (what === "back") wizardStep(WZ_STEPS[WZ_STEPS.indexOf(wz.step) - 1]);
    else if (what === "primary") wizardNext();
    else if (what === "secondary") {
      if (wz.step === "welcome") closeWizard();
      else if (wz.step === "show") wizardMakeShow(false);
      else wizardStep(WZ_STEPS[WZ_STEPS.indexOf(wz.step) + 1]);
    }
    const start = e.target.closest("[data-start]")?.dataset.start;
    if (start) { wz.start = start; wizardStep("welcome"); }
    const where = e.target.closest("[data-house]")?.dataset.house;
    if (where === "sample") { wz.house = "sample"; pick("wz-house", "house", "sample"); }
    const song = e.target.closest("[data-song]")?.dataset.song;
    if (song === "sample") { wz.song = "sample"; pick("wz-song", "song", "sample"); }
    // Your own song goes through Add a song, so it's split, its words kept and its colours offered too.
    // Back to the one you added; pressed again, it adds another instead.
    if (song === "file" && wz.ref && wz.song !== "file") { wz.song = "file"; pick("wz-song", "song", "file"); }
    else if (song === "file") {
      openAddSong({ onAdded: (v) => {
        if (!v) return;
        wz.ref = JSON.parse(v);
        wz.song = "file";
        const title = songLabel(wz.ref);
        $("wz-song-name").textContent = `${title}, added`;
        if ($("wz-show-name").value === "My first show") $("wz-show-name").value = title;
        pick("wz-song", "song", "file");
      } });
    }
  });
  $("wz-photo").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    await house.upload(file);
    wz.house = "photo";
    renderHouseLights();
    wizardStep("house");
  });
  $("wz-add-light").addEventListener("click", openAddLight);
  $("add-dialog").addEventListener("close", () => { if (dlg.open) renderWizardLights(); });
  $("wz-add-speaker").addEventListener("click", openAddSpeaker);
  $("speaker-dialog").addEventListener("close", () => { if (dlg.open) renderWizardSpeakers(); });
  $("finder").addEventListener("close", () => { if (dlg.open && wz.step === "check") renderWizardCheck(); });
}

// shows -----------------------------------------------------------------------
// Your shows, drawn into every [data-show-list]: the Show editor's start and Library → Shows.
let showListCache = [];
async function renderShowLists(shows = null) {
  try { showListCache = shows || await api("api/shows"); } catch { return; }
  renderArchivedShows();
  const seasons = app.seasons || [];
  const picked = seasonFilter();
  const shown = showListCache.filter((s) => inSeasonFilter(s, picked, seasons));
  const rows = showRows(shown, prefs.get("lastShow", null), new Date(), seasons, phonesOn);
  drawShowSeasons(picked, shown.length);
  for (const box of document.querySelectorAll("[data-show-list]")) {
    if (rows.length) {
      box.setAttribute("role", "list");
      box.setAttribute("aria-label", "Your shows");
    } else {
      box.removeAttribute("role");
      box.removeAttribute("aria-label");
    }
    if (!rows.length) {
      if (showListCache.length) {
        box.replaceChildren(Object.assign(document.createElement("p"), { className: "hint",
          textContent: `No shows for ${seasons.find((x) => x.id === picked)?.name || "this season"} yet.` }));
      } else box.innerHTML = `<p class="hint">No shows yet. Press <b>+ New show</b> to make your first one.</p>`;
      continue;
    }
    box.replaceChildren(...rows.map((r) => showRow(r)));
    // Picking a season shows its shows from every folder, each saying where it is (as Find does).
    foldLibraryList("shows", box, { finding: picked !== "all" });
  }
  libraryFolderButtons();
}

// Library → Shows' season buttons: All, then one per season, remembered in this browser. Shown once
// a show has a season (or one is picked), so a list with no seasonal shows stays as it was.
function seasonFilter() {
  const picked = prefs.get("showSeason", "all");
  return (app.seasons || []).some((x) => x.id === picked) ? picked : "all";
}

function drawShowSeasons(picked, count) {
  const seasons = app.seasons || [];
  const ids = new Set(seasons.map((x) => x.id));
  const tools = $("lib-show-tools");
  tools.hidden = !seasons.length || (picked === "all" && !showListCache.some((s) => ids.has(s.season)));
  if (tools.hidden) return;
  const choice = (id, label) => {
    const b = button(label, async () => {
      prefs.set("showSeason", id);
      await renderShowLists(showListCache);
      // The buttons are drawn afresh: keep the keyboard on the one just pressed.
      $("lib-season").querySelector(`[data-season="${CSS.escape(id)}"]`)?.focus();
    }, "");
    b.dataset.season = id;
    b.setAttribute("aria-pressed", String(id === picked));
    if (id !== "all") b.title = `${label} shows, and shows for any season`;
    return b;
  };
  $("lib-season").replaceChildren(choice("all", "All"), ...seasons.map((x) => choice(x.id, x.name)));
  $("lib-show-count").textContent = picked === "all" ? "" : `${count} shown, of ${showListCache.length}`;
}

function showRow(r) {
  const row = document.createElement("div");
  row.className = "show-row";
  row.append(showThumbEl(r.id, r.thumb));
  row.setAttribute("role", "listitem");
  row.dataset.showId = r.id;
  const main = document.createElement("div");
  main.className = "show-main";
  const name = document.createElement("b");
  name.className = "show-name";
  name.textContent = r.name;
  const head = document.createElement("div");
  head.append(name);
  if (r.last) {
    const badge = document.createElement("span");
    badge.className = "show-last";
    badge.textContent = "Last edited";
    head.append(badge);
  }
  if (r.inProgress) head.append(Object.assign(document.createElement("span"), { className: "show-wip", textContent: "In progress" }));
  if (r.phones) {
    head.append(Object.assign(document.createElement("span"), { className: "show-phones-badge", textContent: "On phones",
      title: r.phones === "lane" ? "Visitors' phones follow this show, with its own Phones lane"
        : "Visitors' phones follow this show, in the colour of your lights. Turn it off in ⚙ Show settings → Visitors' phones" }));
  }
  const details = document.createElement("div");
  details.className = "hint";
  details.textContent = r.details;
  main.append(head, details);
  if (r.palette) {
    // Its palette, as a strip of its colours with the palette's name.
    const pal = Object.assign(document.createElement("div"), { className: "show-palette hint" });
    const strip = Object.assign(document.createElement("span"), { className: "show-palette-strip" });
    strip.setAttribute("aria-hidden", "true");
    for (const c of r.palette.colours) {
      const chip = document.createElement("span");
      chip.style.background = c;
      strip.append(chip);
    }
    pal.append(strip, r.palette.name);
    pal.title = `Palette: ${r.palette.name}`;
    main.append(pal);
  }
  const actions = document.createElement("div");
  actions.className = "group show-actions";
  const open = button("Edit", () => openFromList(r.id, open), "primary");
  open.setAttribute("aria-label", `Edit ${r.name}`);
  const dup = button("Duplicate", () => duplicateShow(r), "ghost");
  dup.setAttribute("aria-label", `Duplicate ${r.name}`);
  const ren = button("Rename", () => renameInPlace(row, head, r), "ghost");
  open.dataset.act = "open";
  ren.dataset.act = "rename";
  ren.setAttribute("aria-label", `Rename ${r.name}`);
  const share = button("Share", () => shareShow(r), "ghost");
  share.setAttribute("aria-label", `Share ${r.name}`);
  share.title = "Download this show as a file you can send to anyone with HA-liday Show";
  const rm = button("Remove…", () => openRemoveShow(r), "ghost");
  rm.setAttribute("aria-label", `Archive or delete ${r.name}`);
  rm.dataset.act = "remove";
  const pv = button("▶ Preview", () => previewShow(r), "ghost");
  pv.setAttribute("aria-label", `Preview ${r.name} on your house`);
  pv.title = "Watch it on your house photo, with its song; nothing is sent to your lights";
  const mark = button(r.inProgress ? "Mark as finished" : "Mark as in progress", () => markShow(r.id, !r.inProgress), "ghost");
  mark.title = r.inProgress ? "Finished shows can go on the public page" : "Shows in progress aren't offered to visitors";
  const vid = button("Export video…", () => exportVideo(r), "ghost");
  vid.setAttribute("aria-label", `Export ${r.name} as a video`);
  vid.title = "An MP4 of the show playing on your house photo, with its song, to share";
  actions.append(open, pv, mark, dup, ren, share, vid, rm);
  withMore(actions, 2);
  row.append(main, actions);
  return row;
}

// In progress or finished (saved by its own route, so the show's bake stays). Shows in progress
// aren't offered on the public page.
async function markShow(id, inProgress) {
  try {
    await api(`api/shows/${encodeURIComponent(id)}/mark`, { method: "POST", json: { in_progress: inProgress } });
  } catch (e) {
    status(`Couldn't mark the show: ${e.message}`, true);
    return false;
  }
  const s = showListCache.find((x) => x.id === id);
  if (s) s.in_progress = inProgress;
  if (app.showId === id) {
    if (inProgress) app.show.in_progress = true;
    else delete app.show.in_progress;
    $("show-in-progress").checked = inProgress;
  }
  status(`${s?.name || "Show"} marked ${inProgress ? "in progress" : "finished"}`, "saved");
  renderShowLists(showListCache);
  if (playlistShows.some((x) => x.id === id)) {
    const p = playlistShows.find((x) => x.id === id);
    p.in_progress = inProgress;
    renderPlaylistBin();
    renderPlaylistOrder();
  }
  return true;
}

// ▶ Preview on a show's row: the show playing on your house photo, with its song, in a window. Nothing
// is sent to your lights, and the show open in the editor isn't touched.
// What each light (or part) of a saved show shows at time t, as on the real light: showColours(show)(t)(dev).
// For ▶ Preview and Export video, which play a show without opening it.
function showColours(show) {
  const byId = new Map((show.tracks || []).map((t) => [t.device, t]));
  const trackOf = (id) => byId.get(id);
  const houseFx = byId.get(HOUSE)?.clips || [];
  return (t) => {
    const pos = housePositionsAll();
    const plans = planGroups(app.groups, app.deviceList, trackOf, pos);
    const frames = new Map();
    const full = (light) => {
      if (!frames.has(light.id)) {
        // Music level follows this show's song (or a made-up level if it hasn't been measured yet).
        frames.set(light.id, withMusicLevels(show.audio ? show.loudness || MADE_UP : null,
          () => withVoiceLevels(show.audio ? singerOf(show) : null,
            () => asShown(light, t, (at) => dim(composeLight(light, trackOf, at, pos, houseFx, undefined, plans), showLevel(show, light.id))))));
      }
      return frames.get(light.id);
    };
    return (dev) => (!dev.parent ? full(app.lights[dev.id] || dev)
      : gatherPart(full(app.lights[dev.parent]), app.lights[dev.parent], dev.part));
  };
}

// Export video (video.js, video.py): the show on the house photo, frame by frame, encoded here and made
// into an MP4 with its song by the app. `r` is {id, name}.
const SECTION_COLOURS = ["#5b8def", "#e0a03a", "#47b37a", "#c062c8", "#e2605b", "#3fb8c4"];

function drawVideoFrame(ctx, L, v) {
  const { width: W, height: H } = L;
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#0b0d10";
  ctx.fillRect(0, 0, W, H);
  const font = (size, weight = 600) => `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  if (v.t >= v.duration) {
    // The closing card.
    ctx.globalAlpha = Math.min(1, (v.t - v.duration) / 0.5);
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = font(Math.round(Math.min(W, H) * 0.06), 700);
    ctx.fillText(BRAND, W / 2, H / 2);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = font(Math.round(Math.min(W, H) * 0.032), 500);
    ctx.fillText(LINK, W / 2, H / 2 + Math.min(W, H) * 0.07);
    ctx.globalAlpha = 1;
    return;
  }
  ctx.save();
  ctx.translate(L.photo.x, L.photo.y);
  house.paintInto(ctx, L.photo.w, L.photo.h, v.colours);
  ctx.restore();
  // The title, fading out after a few seconds.
  const a = titleAlpha(v.t);
  if (a > 0) {
    ctx.globalAlpha = a;
    const tl = L.title;
    if (!L.upright) {
      const g = ctx.createLinearGradient(0, L.photo.y, 0, L.photo.y + tl.size * 4);
      g.addColorStop(0, "rgba(0,0,0,0.6)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(L.photo.x, L.photo.y, L.photo.w, tl.size * 4);
    }
    ctx.textAlign = tl.align;
    ctx.fillStyle = "#ffffff";
    ctx.font = font(tl.size, 700);
    ctx.fillText(v.name, tl.x, tl.y, L.upright ? W - L.pad * 2 : L.photo.w - L.pad * 2);
    if (v.song) {
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.font = font(Math.round(tl.size * 0.55), 500);
      ctx.fillText(v.song, tl.x, tl.y + tl.size * 1.05, L.upright ? W - L.pad * 2 : L.photo.w - L.pad * 2);
    }
    ctx.globalAlpha = 1;
  }
  // The bar: the song's sections and beats, brighter where it's played, and where it is now.
  const b = L.bar, at = v.t / v.duration;
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(b.x, b.y, b.w, b.h);
  for (const s of v.bar.blocks) {
    const x0 = b.x + s.from * b.w, x1 = b.x + s.to * b.w;
    ctx.fillStyle = s.colour || SECTION_COLOURS[s.k % SECTION_COLOURS.length];
    ctx.globalAlpha = 0.35;
    ctx.fillRect(x0 + 1, b.y, Math.max(x1 - x0 - 2, 1), b.h);
    ctx.globalAlpha = 0.9;
    ctx.fillRect(x0 + 1, b.y, Math.max(Math.min(x1, b.x + at * b.w) - x0 - 2, 0), b.h);
    ctx.globalAlpha = 1;
    if (s.label && x1 - x0 > b.h * 3) {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.font = font(Math.round(b.h * 0.42), 600);
      ctx.fillText(s.label, x0 + b.h * 0.3, b.y + b.h * 0.64, x1 - x0 - b.h * 0.6);
    }
  }
  if (!v.bar.blocks.length) {
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(b.x, b.y, at * b.w, b.h);
  }
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  for (const k of v.bar.ticks) ctx.fillRect(b.x + k * b.w, b.y + b.h * 0.72, 2, b.h * 0.28);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(b.x + at * b.w - 2, b.y - b.h * 0.2, 4, b.h * 1.4);
  // Made with HA-liday Show, in the corner.
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.font = font(L.brand.size, 600);
  ctx.fillText(BRAND, L.brand.x, L.brand.y);
}

async function makeVideo(show, job, onProgress, stopped) {
  if (typeof VideoEncoder === "undefined") throw new Nudge("This browser can't make videos: try Chrome, Edge or Safari");
  await picturesReady;
  if (!house.photo) throw new Nudge("Add a photo of your house, or use the sample house, under Setup → House first");
  house.devices = houseLights();
  const { width, height } = job;
  let config = null;
  for (const c of [{ codec: "avc1.640028", kind: "h264", avc: { format: "annexb" } }, { codec: "avc1.4d0028", kind: "h264", avc: { format: "annexb" } },
    { codec: "vp09.00.40.08", kind: "ivf" }]) {
    const want = { codec: c.codec, width, height, bitrate: 10_000_000, framerate: VIDEO_FPS, ...(c.avc ? { avc: c.avc } : {}) };
    try { if ((await VideoEncoder.isConfigSupported(want)).supported) { config = { ...c, want }; break; } } catch { /* the next */ }
  }
  if (!config) throw new Nudge("This browser can't make videos this size: try Chrome, Edge or Safari");
  const total = Math.round((job.duration + TAIL_S) * VIDEO_FPS);
  const made = await api("api/video", { method: "POST", json: { show: job.id, name: job.name, codec: config.kind, fps: VIDEO_FPS,
    start: job.start, duration: job.duration, tail: TAIL_S } });
  job.video = made.id;
  // Encoded frames go to the app a few MB at a time, one piece after another.
  let pending = config.kind === "ivf" ? [ivfHeader(width, height, VIDEO_FPS, total)] : [], size = 0, sent = Promise.resolve(), failed = null, index = 0;
  const send = (all = false) => {
    if (!all && size < 4_000_000) return;
    const blob = new Blob(pending);
    pending = [];
    size = 0;
    sent = sent.then(() => api(`api/video/${made.id}/part`, { method: "POST", body: blob, headers: { "Content-Type": "application/octet-stream" } }));
    sent.catch((e) => { failed ||= e; });
  };
  const enc = new VideoEncoder({
    output: (chunk) => {
      const data = new Uint8Array(chunk.byteLength);
      chunk.copyTo(data);
      const piece = config.kind === "ivf" ? ivfFrame(data, index++) : data;
      pending.push(piece);
      size += piece.byteLength;
      send();
    },
    error: (e) => { failed ||= e; },
  });
  enc.configure(config.want);
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  const ctx = canvas.getContext("2d");
  const L = videoLayout(width, height, house.photo.naturalWidth / house.photo.naturalHeight);
  const coloursAt = showColours(show);
  const songName = show.audio ? songLabel(show.audio) : "", title = show.name || job.name;
  // The song under the title, unless the show is named after it.
  const v = { name: title, song: songName.toLowerCase() === title.toLowerCase() ? "" : songName, duration: job.duration,
    bar: barParts(show, job.start, job.duration) };
  try {
    for (let k = 0; k < total; k++) {
      if (stopped() || failed) break;
      v.t = k / VIDEO_FPS;
      v.colours = v.t < job.duration ? coloursAt(job.start + v.t) : null;
      drawVideoFrame(ctx, L, v);
      const frame = new VideoFrame(canvas, { timestamp: Math.round((k * 1e6) / VIDEO_FPS) });
      enc.encode(frame, { keyFrame: k % (VIDEO_FPS * 2) === 0 });
      frame.close();
      while (enc.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 4));
      if (k % 10 === 0) { onProgress(0.85 * (k / total), "Drawing the show…"); await new Promise((r) => setTimeout(r, 0)); }
    }
    if (!stopped() && !failed) await enc.flush();
  } finally {
    if (enc.state !== "closed") enc.close();
  }
  if (stopped()) return null;
  if (failed) throw failed;
  send(true);
  await sent;
  if (failed) throw failed;
  await api(`api/video/${made.id}/finish`, { method: "POST" });
  for (;;) {
    const st = await api(`api/video/${made.id}`);
    if (st.state === "done") return made.id;
    if (st.state === "failed") throw new Error(st.error || "the app couldn't make the video");
    if (stopped()) return null;
    onProgress(0.85 + 0.15 * st.progress, made.song ? "Adding the song…" : "Finishing…");
    await new Promise((r) => setTimeout(r, 500));
  }
}

async function exportVideo(r) {
  // A show open with changes not saved yet is saved first, so the video and its song match the editor.
  if (r.id === app.showId && app.dirty) { try { await save(); } catch (e) { status(`Couldn't save the show first: ${e.message}`, true); return; } }
  if (!r.id) { status("Save the show first", "hint"); return; }
  let show;
  try { show = r.id === app.showId ? structuredClone(app.show) : await api(`api/shows/${encodeURIComponent(r.id)}`); }
  catch (e) { status(`Couldn't open ${r.name}: ${e.message}`, true); return; }
  const w = editWindow(`Export video: ${r.name}`);
  w.dlg.classList.add("video-dialog");
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const end = show.duration || 60;
  const region = r.id === app.showId && app.region ? app.region : null;
  const choice = { shape: prefs.get("video.shape", "landscape"), part: region ? "region" : "all" };
  const radios = (name, rows) => {
    const box = el("div", { className: "video-choices", role: "radiogroup" });
    for (const [value, label, hint] of rows) {
      const input = el("input", { type: "radio", name, value, checked: choice[name] === value });
      input.addEventListener("change", () => { choice[name] = value; if (name === "shape") prefs.set("video.shape", value); });
      box.append(el("label", { className: "video-choice" }, input, el("span", {}, el("b", { textContent: label }), el("span", { className: "hint", textContent: hint }))));
    }
    return box;
  };
  const traced = Object.keys(house.paths || {}).length;
  const status_ = el("p", { className: "hint", textContent: house.photo
    ? `The show plays on your house photo${traced ? "" : " (trace your lights on it under Setup → House to see them)"}, with ${show.audio ? "its song" : "no song"}. It's made here and downloads as an MP4.`
    : "Add a photo of your house, or use the sample house, under Setup → House first." });
  const progress = el("progress", { max: 1, value: 0, hidden: true });
  const stage = el("p", { className: "hint", hidden: true });
  w.body.append(el("h4", { textContent: "Shape" }),
    radios("shape", [["landscape", "Landscape", "1920 × 1080, for YouTube and forums"], ["upright", "Upright", "1080 × 1920, for Shorts, Reels and TikTok"]]),
    el("h4", { textContent: "How much" }),
    radios("part", [["all", "The whole show", fmtTime(end, false)],
      ...(region ? [["region", "The play region", `${fmtTime(region.start, false)} to ${fmtTime(region.end, false)}`]] : [])]),
    status_, progress, stage);
  let stop = false, busy = false, jobId = null;
  const cancel = button("Close", () => w.dlg.close(), "ghost");
  const go = button("Export video", async () => {
    busy = true;
    go.disabled = true;
    cancel.textContent = "Cancel";
    progress.hidden = stage.hidden = false;
    for (const i of w.body.querySelectorAll("input")) i.disabled = true;
    const part = choice.part === "region" && region ? region : { start: 0, end };
    const job = { id: r.id, name: r.name, ...SHAPES[choice.shape], start: part.start, duration: Math.max(part.end - part.start, 0.5) };
    try {
      jobId = await makeVideo(show, job, (p, text) => { progress.value = p; stage.textContent = `${text} ${Math.round(p * 100)}%`; }, () => stop);
      jobId ??= job.video;
      if (stop) { if (jobId) api(`api/video/${jobId}/cancel`, { method: "POST" }).catch(() => {}); return; }
      progress.value = 1;
      stage.textContent = "Done. It's downloading now.";
      const download = () => {
        const a = el("a", { href: `api/video/${jobId}/file`, download: fileName(r.name) });
        document.body.append(a);
        a.click();
        a.remove();
      };
      download();
      go.replaceWith(button("Download again", download, "primary"));
    } catch (e) {
      stage.textContent = "";
      status(e instanceof Nudge ? e.message : `Couldn't make the video: ${e.message}`, errorKind(e));
      go.disabled = false;
      for (const i of w.body.querySelectorAll("input")) i.disabled = false;
      jobId = job.video || jobId;
    } finally {
      busy = false;
      cancel.textContent = "Close";
    }
  }, "primary");
  go.disabled = !house.photo;
  w.foot.append(el("span", { className: "spacer" }), cancel, go);
  w.dlg.addEventListener("close", () => {
    stop = true;
    // The app keeps it an hour at most; once you're done here it's let go, after a moment for the download.
    const id = jobId;
    if (id) setTimeout(() => api(`api/video/${id}/cancel`, { method: "POST" }).catch(() => {}), busy ? 0 : 120000);
  });
  w.dlg.showModal();
}

async function previewShow(r) {
  let show;
  try { show = r.id === app.showId ? structuredClone(app.show) : await api(`api/shows/${encodeURIComponent(r.id)}`); }
  catch (e) { status(`Couldn't open ${r.name}: ${e.message}`, true); return; }
  const w = editWindow(`Preview: ${r.name}`);
  w.dlg.classList.add("preview-dialog");
  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `${r.name} on your house photo`);
  const time = Object.assign(document.createElement("span"), { className: "hint preview-time" });
  const note = Object.assign(document.createElement("p"), { className: "hint",
    innerHTML: Object.keys(house.paths || {}).length ? "Nothing is sent to your lights."
      : "Nothing is sent to your lights. Your lights show here once they're on the photo under <b>Setup → House</b>." });
  const stage = Object.assign(document.createElement("div"), { className: "im-preview-frame preview-stage" });
  const photo = Object.assign(document.createElement("div"), { className: "preview-house" }); // the house takes the width the phone leaves
  photo.append(canvas);
  stage.append(photo);
  // Visitors' phones beside the house, when they join this show or it has a Phones lane.
  const phones = !!(phonesJoin(show, phonesOn) || hasPhonesLane(show));
  const phone = Object.assign(document.createElement("div"), { className: "phone-tile preview-phone" });
  const screen = Object.assign(document.createElement("canvas"), { className: "phone-screen", width: PHONE_GRID.w, height: PHONE_GRID.h });
  screen.setAttribute("role", "img");
  screen.setAttribute("aria-label", "What visitors' phones show");
  phone.append(screen, Object.assign(document.createElement("span"), { className: "phone-label", textContent: "Phones" }));
  if (phones) { stage.append(phone); w.dlg.classList.add("with-phone"); }
  w.body.append(stage, note);
  const audio = show.audio ? new Audio(audioUrl(show.audio)) : null;
  if (audio) audio.volume = volume.gain ?? 1;
  const end = show.duration || 60;
  // The time: the song's own when there is one, else a clock that can be paused and moved.
  let base = 0, since = performance.now(), playing = false, raf = 0;
  const now = () => (audio ? audio.currentTime : playing ? base + (performance.now() - since) / 1000 : base);
  const ctl = (text, label, fn, cls = "ghost") => {
    const b = button(text, fn, cls);
    b.setAttribute("aria-label", label);
    b.title = label;
    return b;
  };
  const toStart = ctl("⏮", "Back to the start", () => seek(0));
  const back = ctl("⏪", "Back 5 seconds", () => seek(now() - 5));
  const play = ctl("▶", "Play", () => (playing ? pause() : resume()), "primary preview-play");
  const fwd = ctl("⏩", "On 5 seconds", () => seek(now() + 5));
  const bar = Object.assign(document.createElement("input"), { type: "range", min: 0, max: end, step: 0.1, value: 0, className: "preview-seek" });
  bar.setAttribute("aria-label", "Where in the show");
  bar.addEventListener("input", () => seek(Number(bar.value)));
  const vol = Object.assign(document.createElement("input"), { type: "range", min: 0, max: 1, step: 0.05, value: volume.gain ?? 1, className: "preview-vol" });
  vol.setAttribute("aria-label", "Volume");
  vol.title = "Volume";
  vol.hidden = !audio;
  vol.addEventListener("input", () => { if (audio) audio.volume = Number(vol.value); });
  const volBox = Object.assign(document.createElement("span"), { className: "preview-volume" });
  volBox.append(glyphIcon("🔊"), vol);
  const controls = Object.assign(document.createElement("div"), { className: "preview-controls" });
  controls.append(toStart, back, play, fwd, bar, time, ...(audio ? [volBox] : []));
  w.body.insertBefore(controls, w.body.children[1]);
  const edit = button("Edit", () => { w.dlg.close(); openFromList(r.id); });
  w.foot.append(Object.assign(document.createElement("span"), { className: "spacer" }), edit, button("Close", () => w.dlg.close()));
  const coloursAt = showColours(show);
  const lane = show.tracks?.find((tr) => tr.device === PHONES);
  const physical = lightsInShow(show, app.devices).filter((id) => app.lights[id]);
  let phoneAt = NaN;
  // A phone's screen as phones draw it (phoneScreenAt does the same for the open show), ten times a second.
  const paintPhone = (t) => {
    const at = Math.floor(t * PHONE_FPS + 1e-6) / PHONE_FPS;
    if (!phones || at === phoneAt) return;
    phoneAt = at;
    const frames = () => { const c = coloursAt(at); return physical.map((id) => c(app.lights[id])); };
    const n = PHONE_GRID.w * PHONE_GRID.h;
    const view = withMusicLevels(show.audio ? show.loudness || MADE_UP : null, () => withVoiceLevels(show.audio ? singerOf(show) : null, () => {
      if (!lane) {
        const [r, g, b] = phoneColourAt(show, at, frames()), out = new Uint8Array(n * 3);
        for (let i = 0; i < n; i++) out.set([r, g, b], i * 3);
        return { frame: out, w: PHONE_GRID.w, h: PHONE_GRID.h };
      }
      return phoneView(lane.clips, t, laneUsesHouse(lane) ? mainColour(frames()) : null, showLevel(show, PHONES));
    }));
    drawPhoneView(screen, view);
  };
  const paint = () => {
    const t = Math.min(now(), end);
    house.paint(canvas, Math.min(window.innerHeight * 0.5, 420), coloursAt(t));
    paintPhone(t);
    if (document.activeElement !== bar) bar.value = t;
    time.textContent = `${fmtTime(t, false)} / ${fmtTime(end, false)}`;
  };
  const frame = () => {
    if (now() >= end || audio?.ended) { pause(); seek(end); return; }
    paint();
    raf = requestAnimationFrame(frame);
  };
  function resume() {
    if (now() >= end - 0.05) seek(0);
    playing = true;
    play.textContent = "⏸";
    play.setAttribute("aria-label", "Pause");
    play.title = "Pause";
    since = performance.now();
    audio?.play().catch(() => {});
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    base = now();
    playing = false;
    play.textContent = "▶";
    play.setAttribute("aria-label", "Play");
    play.title = "Play";
    audio?.pause();
    cancelAnimationFrame(raf);
    paint();
  }
  function seek(t) {
    t = Math.max(0, Math.min(end, t));
    if (audio) audio.currentTime = t;
    base = t;
    since = performance.now();
    paint();
  }
  // Space plays and pauses, the arrows move 5 seconds, Home goes to the start.
  w.dlg.addEventListener("keydown", (e) => {
    if (e.target === bar || e.target === vol) return;
    if (e.key === " ") { e.preventDefault(); (playing ? pause : resume)(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); seek(now() - 5); }
    else if (e.key === "ArrowRight") { e.preventDefault(); seek(now() + 5); }
    else if (e.key === "Home") { e.preventDefault(); seek(0); }
  });
  w.dlg.addEventListener("close", () => { cancelAnimationFrame(raf); audio?.pause(); });
  w.dlg.showModal();
  resume();
  play.focus();
}

// Sharing shows (sharing.js) ------------------------------------------------------
// Share downloads a .halidayshow file; Import show reads one into a new show, in two steps: its
// name and song, then which of your lights plays each of theirs.
// A picture for a share file: as saved (base64 frames), or null for one that's gone.
const sharedPictureOf = (id) => {
  const pic = getPicture(id);
  return pic ? { name: pic.name, w: pic.w, h: pic.h, frames: pic.frames.map(toBase64), delays: pic.delays } : null;
};
const shareContext = () => ({ models: app.models || {}, positions: housePositionsAll(), pictureOf: sharedPictureOf,
  faceOf: (id) => getFace(id) || null, seasons: app.seasons || [],
  shapeOf: (id) => house.styles[id]?.style });

function downloadText(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function shareShow(r) {
  try {
    // The open show with changes not yet saved is shared as you see it.
    const show = r.id === app.showId ? app.show : await api(`api/shows/${encodeURIComponent(r.id)}`);
    const share = makeShare(show, app.deviceList, shareContext());
    if (!share.tracks.length) { status(`${r.name} has no effects yet, so there's nothing to share`, "hint"); return; }
    const file = shareFileName(share.name);
    downloadText(file, JSON.stringify(share));
    status(`Downloaded ${file}. Send it to anyone with HA-liday Show. The song isn't in it, so they use their own copy`);
  } catch (err) {
    status(`Couldn't share ${r.name}: ${err.message}`, true);
  }
}

const imp = { step: 1, share: null, song: "", taken: [], mine: [], plan: {}, suggested: {}, length: null, asked: 0 };

async function importFile(file) {
  let share;
  try {
    share = readShare(await file.text());
  } catch (err) {
    status(`Couldn't import ${file.name}: ${err.message}`, true);
    return;
  }
  if (!(await confirmDiscard())) return;
  await refreshAudio().catch(() => {});
  imp.taken = (await api("api/shows").catch(() => [])).map((s) => s.name);
  imp.share = share;
  imp.mine = myLights(app.deviceList.filter((d) => !isDemoId(d.id)), shareContext());
  imp.plan = suggest(share.lights, imp.mine);
  imp.suggested = Object.fromEntries(Object.entries(imp.plan).map(([k, p]) => [k, p.light]));
  const guess = share.song ? suggestSong(share.song.name, app.songs || []) : null;
  imp.song = guess ? JSON.stringify(guess) : "";
  imp.length = null;
  $("im-name").value = freeName(share.name, imp.taken);
  $("im-title").textContent = `Import show: ${share.name}`;
  $("import-dialog").showModal();
  imSongs();
  imStep(1);
}

function imSongs() {
  const s = imp.share.song;
  $("im-song-hint").textContent = s
    ? `It was made to ${s.name} (${fmtLength(s.length)}). Songs aren't shared, so pick your copy.`
    : "It was made with no song.";
  const rows = [...$("audio-select").options].map((o) => {
    const ref = o.value ? JSON.parse(o.value) : null;
    return { value: o.value, label: ref ? songLabel(ref) : "No song for now",
      detail: ref ? `${ref.source === "media" ? "Media" : "Uploaded"}: ${ref.path}` : "Add it later in the editor, under ⚙ Show settings…" };
  });
  nsRadioRows($("im-songs"), "im-song", rows, imp.song, (v) => { imp.song = v; imSongs(); });
  imLength();
}

// The picked song's length against theirs, read from the file's own details (nothing is decoded).
function songSeconds(ref) {
  return new Promise((done) => {
    const a = new Audio();
    a.preload = "metadata";
    a.addEventListener("loadedmetadata", () => done(Number.isFinite(a.duration) ? a.duration : null));
    a.addEventListener("error", () => done(null));
    setTimeout(() => done(null), 8000);
    a.src = audioUrl(ref);
  });
}

async function imLength() {
  const mine = ++imp.asked, el = $("im-length"), theirs = imp.share.song?.length;
  if (!imp.song || !theirs) { imp.length = null; el.hidden = true; return; }
  const secs = await songSeconds(JSON.parse(imp.song));
  if (mine !== imp.asked) return;
  imp.length = lengthNote(theirs, secs);
  el.hidden = !imp.length;
  if (imp.length) notice(el, imp.length.ok ? "ok" : "warn", imp.length.ok ? `Your copy is ${imp.length.text}.` : `${imp.length.text}.`);
}

function imStep(step) {
  imPreviewStop();
  imp.step = step;
  $("im-step-1").hidden = step !== 1;
  $("im-step-2").hidden = step !== 2;
  $("im-back").hidden = step !== 2;
  $("im-add-song").hidden = step !== 1;
  $("im-next").textContent = step === 1 ? "Next →" : "Import show";
  $("im-play").hidden = step !== 2;
  if (step === 1) {
    $("im-count").textContent = "";
    $("im-name").focus();
    return;
  }
  const note = $("im-song-note");
  const ref = imp.song ? JSON.parse(imp.song) : null;
  note.hidden = false;
  if (!ref) notice(note, "warn", "No song yet. Add it later in the editor, under ⚙ Show settings….");
  else if (imp.length && !imp.length.ok) notice(note, "warn", `${songLabel(ref)}: ${imp.length.text}.`);
  else notice(note, "ok", `Song: your copy of ${songLabel(ref)}${imp.length ? `, ${imp.length.text}` : ""}.`);
  imLights();
  imPreviewButton();
  $("im-lights").querySelector("select")?.focus();
}

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

// A small map of a house: every light as a faint box, the one that matters filled in.
function miniMap(all, current, label) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 72 46");
  svg.setAttribute("class", "im-map");
  const el = (tag, attrs) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    svg.append(e);
  };
  el("rect", { x: 1, y: 1, width: 70, height: 44, rx: 4, class: "frame" });
  if (!current?.where) {
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("empty");
    return svg;
  }
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", label);
  const box = (w, cls) => el("rect", { x: 5 + w.x * 62, y: 5 + w.y * 36, width: Math.max(w.w * 62, 2.5),
    height: Math.max(w.h * 36, 2.5), rx: 1, class: cls });
  for (const l of all) if (l !== current && l.where) box(l.where, "other");
  box(current.where, "this");
  return svg;
}

function imLights() {
  const { share, mine, plan } = imp;
  const box = $("im-lights");
  const focused = document.activeElement?.id;
  const byId = new Map(mine.map((m) => [m.id, m]));
  let hint = share.lights.length
    ? `It was made for ${plural(share.lights.length, "light")}. Pick which of your lights plays each one. Effects stretch to fit your light, however many bulbs it has.`
    : "It only has effects across the whole house, so there are no lights to match.";
  if (share.lights.length && !mine.length) hint += " You haven't any lights yet: add them under Setup → Devices first.";
  $("im-lights-hint").textContent = hint;
  const usedBy = (id, but) => share.lights.filter((l) => l.key !== but && plan[l.key]?.light === id).map((l) => l.name);
  const rows = [];
  if (share.lights.length && mine.length) {
    const head = document.createElement("div");
    head.className = "im-head";
    head.setAttribute("aria-hidden", "true");
    head.innerHTML = "<span>In the show</span><span></span><span>Plays on your light</span>";
    rows.push(head);
  }
  for (const t of share.lights) {
    const p = plan[t.key];
    const m = p.light ? byId.get(p.light) : null;
    const row = document.createElement("div");
    row.className = "im-row";
    const theirs = document.createElement("div");
    theirs.className = "im-light";
    const text = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = t.name;
    const detail = document.createElement("span");
    detail.className = "hint";
    detail.textContent = [t.type.label,
      t.matrix ? `${t.matrix.w} × ${t.matrix.h} ${t.matrix.shape === "tree" ? "mega-tree" : "matrix"}` : t.segments === 1 ? "one colour" : plural(t.segments, "segment"),
      t.parts.length ? plural(t.parts.length, "part") : "", t.seasons?.length ? `${t.seasons.join(" and ")} prop` : ""]
      .filter(Boolean).join(" · ");
    text.append(name, detail);
    theirs.append(miniMap(share.lights, t, `Where ${t.name} is on their house`), text);
    const arrow = document.createElement("span");
    arrow.className = "im-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    const yours = document.createElement("div");
    yours.className = "im-pick";
    const col = document.createElement("div");
    const label = document.createElement("label");
    label.className = "im-on";
    label.htmlFor = `im-l-${t.key}`;
    label.textContent = "Plays on your light";
    const pick = document.createElement("select");
    pick.id = `im-l-${t.key}`;
    pick.setAttribute("aria-label", `Your light for ${t.name}`);
    for (const l of mine) {
      const others = usedBy(l.id, t.key);
      pick.add(new Option(others.length ? `${l.name} (also playing ${listOf(others)})` : l.name, l.id, false, l.id === p.light));
    }
    pick.add(new Option("Leave it out", "", false, !p.light));
    pick.addEventListener("change", () => {
      const to = byId.get(pick.value) || null;
      plan[t.key] = { light: to?.id || null, why: "", parts: partPlan(t, to) };
      imPrev.tracks = imPrev.levels = null;
      imLights();
    });
    const why = document.createElement("span");
    why.className = "im-why";
    const shared = m ? usedBy(m.id, t.key) : [];
    if (m && shared.length) {
      why.classList.add("hint");
      why.textContent = `Shares this light with ${listOf(shared)}. Where both play at once, the later effect shows.`;
    } else if (m && p.why && imp.suggested[t.key] === m.id) {
      why.classList.add("ok");
      why.textContent = `✓ Suggested: ${p.why}`;
    } else if (!m && !imp.suggested[t.key] && mine.length) {
      why.classList.add("warn");
      why.textContent = "⚠ None of your lights is much like it. Its effects won't come across unless you pick one.";
    } else if (!m) {
      why.classList.add("hint");
      why.textContent = "Left out: its effects won't come across.";
    }
    col.append(label, pick, why);
    const note = matrixNote(t, m);
    if (note) {
      const n = document.createElement("span");
      n.className = "im-why hint";
      n.textContent = note;
      col.append(n);
    }
    // Your own map only once your lights are on the house photo.
    if (mine.some((l) => l.where)) yours.append(miniMap(mine, m, `Where ${m?.name} is on your house`));
    yours.append(col);
    row.append(theirs, arrow, yours);
    if (m && t.parts.length) row.append(imParts(t, m, p));
    rows.push(row);
  }
  box.replaceChildren(...rows);
  if (focused?.startsWith("im-")) $(focused)?.focus();
  const { matched, left, total } = matchCount(share, plan);
  $("im-count").textContent = total ? `${matched} of ${plural(total, "light")} matched${left ? ` · ${left} left out` : ""}` : "";
}

// Their light's parts, each onto one of your parts, your whole light, or nowhere.
function imParts(t, m, p) {
  const box = document.createElement("div");
  box.className = "im-parts";
  const head = document.createElement("span");
  head.className = "im-parts-head";
  head.textContent = "Parts";
  box.append(head);
  for (const part of t.parts) {
    const name = document.createElement("label");
    name.htmlFor = `im-p-${t.key}-${part.key}`;
    name.textContent = part.name;
    const pick = document.createElement("select");
    pick.id = `im-p-${t.key}-${part.key}`;
    const at = p.parts[part.key] ?? null;
    for (const mp of m.parts) pick.add(new Option(mp.name, mp.id, false, mp.id === at));
    pick.add(new Option(m.whole ? "Whole light" : "All its parts", "whole", false, at === "whole"));
    pick.add(new Option("Leave it out", "", false, !at));
    pick.addEventListener("change", () => { p.parts[part.key] = pick.value || null; imPrev.tracks = imPrev.levels = null; });
    box.append(name, pick);
  }
  return box;
}

// ▶ Preview on your house: the show as it would import, with the pairings as they are now, on the
// house photo, with the song in this browser. Nothing is saved and no lights are sent anything.
const imPrev = { on: false, audio: null, start: 0, raf: 0, tracks: null };
// Effects this copy knows, on the lane they belong on: what an import keeps, and so what the preview plays.
// Plasma and Spiral may sit on a light lane (a matrix's) too.
const imFits = (fx, house) => !!EFFECTS[fx] && (!!EFFECTS[fx].house === house || (!house && ON_A_MATRIX.includes(fx)));

function imPreviewReady() {
  housePositionsAll(); // brings house.devices up to date
  return !!house.photo && house.devices.some((d) => house.paths[d.id]?.length);
}

function imPreviewButton() {
  const b = $("im-play");
  b.hidden = imp.step !== 2;
  const ready = imPreviewReady();
  b.disabled = !ready;
  b.title = ready ? "Play it on your house photo with these pairings. Your lights aren't sent anything"
    : "Put your lights on the house photo under Setup → House to preview shows there";
  b.textContent = imPrev.on ? "■ Stop preview" : "▶ Preview on your house";
  // A greyed-out button's tooltip doesn't show on a phone, so say why in the window too.
  $("im-preview-hint").hidden = ready || imp.step !== 2 || !imp.share.lights.length;
}

function imPreviewStart() {
  imPrev.on = true;
  imPrev.tracks = imPrev.levels = null;
  $("im-preview").hidden = false;
  const ref = imp.song ? JSON.parse(imp.song) : null;
  imPrev.audio = ref ? new Audio(audioUrl(ref)) : null;
  imPrev.start = performance.now();
  imPrev.audio?.play().catch(() => { imPrev.audio = null; imPrev.start = performance.now(); });
  imPreviewButton();
  imPreviewFrame();
}

function imPreviewStop() {
  if (!imPrev.on) return;
  imPrev.on = false;
  cancelAnimationFrame(imPrev.raf);
  imPrev.audio?.pause();
  imPrev.audio = null;
  $("im-preview").hidden = true;
  imPreviewButton();
}

function imPreviewFrame() {
  if (!imPrev.on) return;
  const end = imp.share.duration;
  const t = imPrev.audio ? imPrev.audio.currentTime : (performance.now() - imPrev.start) / 1000;
  if (t >= end || imPrev.audio?.ended) { imPreviewStop(); return; }
  imPrev.tracks ||= buildTracks(imp.share, imp.plan, imp.mine, imFits).tracks;
  imPrev.levels ||= shareLevels(imp.share, imp.plan);
  const byId = new Map(imPrev.tracks.map((tr) => [tr.device, tr]));
  const pos = housePositionsAll(), houseFx = byId.get(HOUSE)?.clips || [];
  const frames = new Map();
  const full = (light) => {
    const level = showLevel(imPrev.levels, light.id);
    if (!frames.has(light.id)) {
      frames.set(light.id, withMusicLevels(MADE_UP,
        () => asShown(light, t, (at) => dim(composeLight(light, (id) => byId.get(id), at, pos, houseFx), level))));
    }
    return frames.get(light.id);
  };
  house.paint($("im-canvas"), Math.min(window.innerHeight * 0.35, 320), (dev) => {
    if (!dev.parent) return full(app.lights[dev.id] || dev);
    return gatherPart(full(app.lights[dev.parent]), app.lights[dev.parent], dev.part);
  });
  $("im-preview-time").textContent = `${fmtTime(t, false)} of ${fmtTime(end, false)} · nothing is sent to your lights`;
  imPrev.raf = requestAnimationFrame(imPreviewFrame);
}

async function imSubmit(e) {
  e.preventDefault();
  const name = $("im-name").value.trim();
  if (imp.step === 1) {
    if (!name) { $("im-name").focus(); return; }
    if (imp.taken.some((n) => n.toLowerCase() === name.toLowerCase())) {
      status(`There's already a show called ${name}. Give this one its own name`, "hint");
      $("im-name").select();
      return;
    }
    imStep(2);
    return;
  }
  const share = imp.share;
  $("import-dialog").close();
  // The show's pictures go into your Pictures first, so its Picture effects point at them.
  const ids = Object.create(null);
  for (const pic of share.pictures || []) {
    const saved = { name: pic.name, w: pic.w, h: pic.h, frames: pic.frames, delays: pic.delays };
    try {
      const { id } = await api("api/pictures", { method: "POST", json: saved });
      keepPicture(id, saved);
      ids[pic.key] = id;
    } catch (err) { status(`Couldn't add the picture ${pic.name}, so its effects show their background: ${err.message}`, true, "pictures"); }
  }
  share.tracks = withPictureIds(share.tracks, ids);
  // Its own Singing faces join yours (or match one of yours that's the same), so its clips find them.
  const faceIds = Object.create(null);
  for (const f of share.faces || []) {
    const same = faceList().find((x) => x.name === f.name && JSON.stringify(getFace(x.id).recipe) === JSON.stringify(f.recipe));
    if (same) { faceIds[f.key] = same.id; continue; }
    try {
      const { id } = await api("api/faces", { method: "POST", json: { name: f.name, recipe: f.recipe } });
      keepFace(id, f);
      faceIds[f.key] = id;
    } catch (err) { status(`Couldn't add the face ${f.name}, so it shows as a snowman: ${err.message}`, true, "faces"); }
  }
  share.tracks = withFaceIds(share.tracks, faceIds);
  await openShow(null);
  const { tracks, dropped } = buildTracks(share, imp.plan, imp.mine, imFits);
  const season = shareSeason(share, app.seasons || []);
  Object.assign(app.show, { name, audio: imp.song ? JSON.parse(imp.song) : null, duration: share.duration,
    beats: share.beats, bars: share.bars, sections: share.sections, tracks, ...shareLevels(share, imp.plan),
    ...(season.id ? { season: season.id } : {}) });
  if (share.tempo !== null) app.show.tempo = share.tempo;
  ensureTracks();
  $("show-name").value = name;
  $("duration").value = Math.round(share.duration);
  showView("editor");
  try {
    await loadAudio(app.show.audio);
    app.changed();
    await save();
    status(`${name} imported`, "saved", "show");
    // Effects from a newer HA-liday Show than this one.
    const notes = [dropped ? `${plural(dropped, "effect")} in ${name} need a newer HA-liday Show, so they were left out. Update, then import it again to get them.` : "",
      season.note].filter(Boolean);
    if (notes.length) status(notes.join(" "), "hint");
  } catch (err) {
    status(`Couldn't save ${name}: ${err.message}`, true, "show");
  }
  renderSaveState();
  layoutPreview();
  timeline.layout();
  reportUnfit();
}

// Library → Songs --------------------------------------------------------------
let songRowsCache = [], songsMore = false, songsAsked = 0;
// Songs split into parts one after another, in the background (splitvocals.js makeParts): each song as
// it's added, and every song not yet split from Split all songs into parts. Only while this page is
// open; anything not done is picked up next time Split all is pressed.
const partsLine = { queue: [], now: null, stop: null, stopped: false, done: 0, cut: 0, failed: 0, listened: 0 };

// The draft a song file was made from, as makeParts takes it, so its parts can be cut from its original's.
async function editFor(ref) {
  const drafts = await api("api/drafts").catch(() => []);
  const d = drafts.find((x) => x.made?.source === ref.source && x.made?.path === ref.path && x.base);
  const draft = d && await api(`api/drafts/${encodeURIComponent(d.id)}`).catch(() => null);
  // A file with layers mixed in, or the song's EQ, isn't just the song cut up: it's split instead.
  if (!Array.isArray(draft?.pieces) || draft.layers?.length || draft.eq) return null;
  const base = (app.songs || []).find((s) => s.source === draft.base.source && s.path === draft.base.path);
  if (!base) return null;
  const key = (r) => `${r.source}:${r.path}`;
  return { base: draft.base, baseParts: base.parts || {}, crossfade: draft.crossfade || 0, fadeIn: draft.fadeIn || 0, fadeOut: draft.fadeOut || 0,
    pieces: draft.pieces.map((p) => ({ src: key(p.song), start: p.start, end: p.end, ...(p.transition ? { transition: p.transition } : {}) })) };
}

// Song files made from a draft (edits) and the song each was made from, by "source:path".
function editBases(drafts) {
  const m = new Map();
  for (const d of drafts || []) if (d.made && d.base) m.set(songKey(d.made), d.base);
  return m;
}
const songNamed = (ref) => (app.songs || []).find((s) => s.source === ref.source && s.path === ref.path);

// Edits without parts whose original has them get theirs cut from the original's (seconds each, no AI),
// without being asked, as they're only the original cut up. Each is tried once a visit.
const cutTried = new Set();
function cutEdits(drafts) {
  const refs = [];
  for (const [key, base] of editBases(drafts)) {
    const edit = (app.songs || []).find((s) => songKey(s) === key), original = songNamed(base);
    if (!edit || prepared(edit.parts) || !original || !prepared(original.parts) || cutTried.has(key)) continue;
    cutTried.add(key);
    refs.push({ source: edit.source, path: edit.path, cutOnly: true });
  }
  if (refs.length) prepareParts(refs);
}

// Adds songs to the line (first: to its front), and starts it if it isn't going.
function prepareParts(refs, { first = false } = {}) {
  // A song only being listened to (its parts left for later) is a different job from splitting it.
  const key = (r) => `${r.source}:${r.path}${r.listenOnly ? ":listen" : r.cutOnly ? ":cut" : ""}`, now = partsLine.now && key(partsLine.now);
  const fresh = refs.filter((r) => key(r) !== now && !partsLine.queue.some((x) => key(x) === key(r)));
  partsLine.queue = first ? [...fresh, ...partsLine.queue.filter((x) => !fresh.some((r) => key(r) === key(x)))] : [...partsLine.queue, ...fresh];
  showPartsLine();
  runPartsLine();
}

async function runPartsLine() {
  if (partsLine.now) return;
  partsLine.stopped = false;
  const refresh = async () => { await refreshAudio().catch(() => {}); if (!$("view-songs")?.hidden) renderSongsPage(); };
  let lastError = "";
  while (partsLine.queue.length && !partsLine.stopped) {
    const ref = partsLine.now = partsLine.queue.shift();
    let justSplit = false;
    partsLine.stop = null;
    showPartsLine(`Getting ready to ${ref.listenOnly ? "listen to" : ref.cutOnly ? "cut the parts of" : "split"} ${songLabel(ref)}…`, null);
    try {
      const edit = await editFor(ref).catch(() => null);
      if (partsLine.stopped) break;
      if (ref.cutOnly && !edit) { await refresh(); continue; } // layered or spliced: only Split into parts does it
      const out = await makeParts({ source: ref.source, path: ref.path }, api, { edit, listenOnly: !!ref.listenOnly, cutOnly: !!ref.cutOnly, say: (text, done) => showPartsLine(text, done),
        started: (stop) => { partsLine.stop = stop; if (partsLine.stopped) stop(); } });
      if (out.cut) partsLine.cut++;
      else if (out.made) partsLine.done++;
      else if (out.listened) partsLine.listened++;
      justSplit = out.made && !out.cut;
    } catch (e) {
      if (e.cancelled) break;
      partsLine.failed++;
      lastError = `Couldn't split ${songLabel(ref)} into parts: ${plainError(e)}`;
      status(lastError, true, "parts");
    }
    await refresh();
    // An original just split: its edits can now have their parts cut from it.
    if (justSplit) cutEdits(await api("api/drafts").catch(() => []));
  }
  const { done, cut, failed, stopped, listened } = partsLine;
  Object.assign(partsLine, { now: null, stop: null, done: 0, cut: 0, failed: 0, listened: 0, queue: stopped ? [] : partsLine.queue });
  if (stopped) await refresh();
  showPartsLine();
  const said = [done && `Split ${done} song${done === 1 ? "" : "s"} into parts`,
    cut && `cut ${cut} edit${cut === 1 ? "'s" : "s'"} parts from ${cut === 1 ? "its original" : "their originals"}`,
    listened && `listened to ${listened} song${listened === 1 ? "" : "s"} for the sounds in ${listened === 1 ? "it" : "them"}`, failed && `${failed} couldn't be split (${lastError})`,
    stopped && "stopped: any part already made is kept"].filter(Boolean).join("; ");
  if (said) status(said, failed ? true : stopped ? "hint" : "saved", "parts");
}

// The line's banner in Library → Songs: what it's doing, how far along, and Stop.
function showPartsLine(text = "", done = null) {
  const box = $("parts-queue");
  if (!box) return;
  if (text) status(text, "info", "parts"); // seen on every page, not just Library → Songs
  box.hidden = !partsLine.now && !partsLine.queue.length;
  if (box.hidden) return;
  const more = partsLine.queue.length;
  $("parts-queue-text").textContent = `${text || "Splitting songs into parts…"}${more ? ` · ${more} more song${more === 1 ? "" : "s"} to go` : ""}`;
  const bar = $("parts-queue-bar");
  if (done == null) bar.removeAttribute("value"); else bar.value = done;
}

// Split all songs into parts: every song not split yet (edits of split songs have theirs cut in seconds).
async function prepareAllSongs() {
  await refreshAudio().catch(() => {});
  const bases = editBases(await api("api/drafts").catch(() => songDrafts));
  // Not old splits that couldn't be matched to their song ("… (vocals)"): they're parts already.
  const todo = (app.songs || []).filter((s) => (!prepared(s.parts) || !s.sounds) && !/ \((vocals|music)\)\.wav$/i.test(s.path));
  if (!todo.length) { status("Every song is split into parts already", "saved", "parts"); return; }
  // Edits come after the originals, so theirs are cut from the originals' in seconds rather than split.
  // An edit with layers or other songs spliced in can't be cut from its original: the AI splits it.
  const cuttable = new Set();
  for (const s of todo) if (bases.has(songKey(s)) && await editFor(s).catch(() => null)) cuttable.add(songKey(s));
  const isEdit = (s) => cuttable.has(songKey(s));
  const originals = todo.filter((s) => !isEdit(s)), edits = todo.filter(isEdit);
  const split = originals.filter((s) => !prepared(s.parts)).length, cut = edits.filter((s) => !prepared(s.parts)).length;
  const queue = [...originals, ...edits].map((s) => ({ source: s.source, path: s.path }));
  // Only listening, or only edits to cut: seconds each, so no need to ask.
  if (!split) { prepareParts(queue); return; }
  const s1 = split === 1 ? "" : "s";
  if (!(await askYes(`Split ${split} song${s1} into parts (vocals, drums, bass and the rest), one after another? `
    + "It runs in this browser, so keep this page open: it takes a few minutes a song. "
    + (cut ? `Then ${cut} edit${cut === 1 ? " gets its" : "s get their"} parts cut from ${cut === 1 ? "its original" : "their originals"}, in seconds each. ` : "")
    + "You can carry on using HA-liday Show meanwhile, and Stop whenever you like; what's done is kept.", { yes: "Split them" }))) return;
  prepareParts(queue);
}

async function renderSongsPage() {
  showPartsLine();
  const mine = ++songsAsked; // only the latest answer is drawn
  try {
    const [list, shows, drafts, folders] = await Promise.all([api("api/songs"), api("api/shows"), api("api/drafts").catch(() => []),
      api("api/song-folders").catch(() => null)]);
    if (mine !== songsAsked) return;
    // A save on its way wins over what was read before it; a failed read keeps folders from being saved
    // over (it would replace them all).
    foldersRead("songs", folders);
    songRowsCache = songRows(list.songs, shows);
    songDrafts = drafts;
    songsMore = list.more;
    cutEdits(drafts);
  } catch (e) { status(`Couldn't list your songs: ${e.message}`, true, "songs"); return; }
  status("", "info", "songs");
  drawSongRows();
  renderArchivedSongs();
}

// Each original song as one card, with the edits made from it and its drafts inside (songlist.js).
const SONG_SHOWS = { all: "All", originals: "Originals", edits: "Edits", splits: "Splits", drafts: "Drafts" };
function drawSongRows() {
  const showing = prefs.get("songShow", "all") in SONG_SHOWS ? prefs.get("songShow", "all") : "all";
  for (const b of document.querySelectorAll("#song-show button")) b.setAttribute("aria-pressed", String(b.dataset.show === showing));
  const everything = songFamilies(songRowsCache, songDrafts);
  const fams = filterFamilies(everything, showing, $("song-filter").value);
  const box = $("songs-page-list");
  songSeen?.disconnect();
  const filtered = showing !== "all" || $("song-filter").value.trim();
  $("song-count").textContent = !songRowsCache.length ? ""
    : (filtered ? `${familyCount(fams)} shown, of ${familyCount(everything)}` : familyCount(everything))
      + (songsMore ? ". Only the first 2000 songs in your media folder are listed." : "");
  if (!fams.length) {
    box.removeAttribute("role");
    box.innerHTML = songRowsCache.length
      ? `<p class="hint">No songs match that.</p>`
      : `<p class="hint">No songs yet. Press <b>+ Add a song</b> to add one.</p>`;
    return;
  }
  box.removeAttribute("role");
  box.replaceChildren(...songFolderSections(fams, !!filtered));
  folderize("songs", box, { finding: !!filtered });
  // Drafts whose song has been archived, deleted or moved, so they can still be found and deleted.
  const keys = new Set(songRowsCache.map((r) => r.key));
  const lost = songDrafts.filter((d) => d.base && !keys.has(songKey(d.base)));
  if (lost.length && !$("song-filter").value.trim() && !songsMore) {
    const row = document.createElement("div");
    row.className = "show-row has-drafts-row";
    const head = document.createElement("div");
    head.className = "show-main";
    head.innerHTML = `<div><b class="show-name">Drafts of songs that aren't here any more</b></div>
      <div class="hint">Restore the song (under Archived songs) to open one, or delete it.</div>`;
    row.append(head);
    const list = draftList({ key: null, name: "songs that aren't here" }, lost);
    if (list) row.append(list);
    box.append(row);
  }
}

// The Music editor's drafts, listed under the song each started from.
let songDrafts = [];
let draftsRedraw = null;
function draftsChanged() {
  madeFrom.clear(); // an edit's lyrics follow its draft's cuts
  clearTimeout(draftsRedraw);
  draftsRedraw = setTimeout(() => {
    if (!$("view-songs").hidden) renderSongsPage();
  }, 300);
}

function draftList(r, drafts = null) {
  const mine = (drafts || songDrafts.filter((d) => d.base && songKey(d.base) === r.key))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  if (!mine.length) return null;
  const box = document.createElement("div");
  box.className = "song-drafts";
  box.setAttribute("aria-label", `Drafts of ${r.name}`);
  for (const d of mine) {
    const line = document.createElement("div");
    line.className = "song-draft";
    const name = document.createElement("b");
    name.textContent = `✎ ${d.name}`;
    const about = document.createElement("span");
    about.className = "hint";
    about.textContent = d.length ? fmtTime(d.length, false) : "";
    line.append(name, about);
    if (d.made) {
      const made = document.createElement("span");
      made.className = "hint";
      made.textContent = `· made ${d.made.path.split("/").pop()}`;
      line.append(made);
    } else {
      const badge = document.createElement("span");
      badge.className = "show-last";
      badge.textContent = "Draft";
      line.append(badge);
    }
    const spacer = document.createElement("span");
    spacer.className = "spacer";
    const open = button("Edit", () => openDraft(d.id), "");
    open.setAttribute("aria-label", `Edit the draft ${d.name}`);
    const rename = button("Rename…", () => renameDraft(d), "ghost");
    rename.setAttribute("aria-label", `Rename the draft ${d.name}`);
    const del = button("Delete…", () => deleteDraft(d), "ghost danger");
    del.setAttribute("aria-label", `Delete the draft ${d.name}`);
    line.append(spacer, open, rename, del);
    box.append(line);
  }
  return box;
}

async function openDraft(id) {
  app.songChosen = true;
  showView("music");
  await refreshAudio().catch(() => {});
  if (!(await music.openDraft(id))) { app.songChosen = !!music.base; showView("music"); }
}

// Back in the Music editor on the song you had open; if it's gone, its list instead.
async function reopenSong(ref) {
  app.songChosen = true;
  showView("music", { push: false });
  await refreshAudio().catch(() => {});
  await music.open(ref, { asked: true });
  if (!music.base) { app.songChosen = false; showView("music", { push: false }); }
}

async function renameDraft(d) {
  const name = await askText("Rename the draft", { value: d.name });
  if (!name || name === d.name) return;
  if (music.draft?.id === d.id) {
    $("music-name").value = name;
    music.draftChanged();
    return;
  }
  try {
    await api(`api/drafts/${encodeURIComponent(d.id)}/rename`, { method: "POST", json: { name } });
    music.keeper.renamed(d.id, name);
    renderSongsPage();
  } catch (e) { status(`Couldn't rename the draft: ${e.message}`, true, "songs"); }
}

// A copy of a draft to take another way: nothing is made until you press Make song file.
async function duplicateDraft(id) {
  try {
    const d = await api(`api/drafts/${encodeURIComponent(id)}`);
    const names = new Set(songDrafts.map((x) => x.name.toLowerCase()));
    let name = `${d.name} copy`;
    for (let k = 2; names.has(name.toLowerCase()); k++) name = `${d.name} copy ${k}`;
    const { id: _, modified, ...rest } = d;
    await api("api/drafts", { method: "POST", json: { ...rest, name: name.slice(0, 80), made: null } });
    status(`Made the draft "${name}". Press Edit on it to change it`, "saved", "songs");
    renderSongsPage();
  } catch (e) { status(`Couldn't duplicate the draft: ${e.message}`, true, "songs"); }
}

// A file about to be renamed that the Music editor has open (left with the top bar, say): the song there
// is put away first, once its last change is kept. Whether it's free.
async function letGoInMusic(path) {
  const uses = JSON.stringify([music.base, music.draft, music.pieces, music.layers]).includes(JSON.stringify(path));
  if (!uses) return true;
  if (await music.putAway()) {
    app.songChosen = false;
    if (lastEditor === "music") lastEditor = null;
    showResume();
    return true;
  }
  status("Your last change in the Music editor couldn't be kept yet, so it can't be renamed. Try again in a moment", true, "songs");
  return false;
}

// A copy of a song (or sample) file beside it: "name copy".
async function duplicateSongFile(ref, sample = false) {
  try {
    const out = await api("api/songs/duplicate", { method: "POST", json: { path: ref.path, sample } });
    placeBeside(sample ? "samples" : "songs", songKey(ref), songKey({ source: "media", path: out.path }));
    status(`Made ${out.path.split("/").pop()}`, "saved", sample ? "samples" : "songs");
    if (sample) renderSamplesPage();
    else { await refreshAudio().catch(() => {}); renderSongsPage(); }
  } catch (e) { status(`Couldn't duplicate it: ${e.message}`, true, sample ? "samples" : "songs"); }
}

async function renameSample(ref) {
  const stem = ref.path.split("/").pop().replace(/\.[^.]+$/, "");
  const name = await askText("Rename the sample", { value: stem, max: 120 });
  if (!name || name === stem) return;
  if (!(await letGoInMusic(ref.path))) return;
  try {
    const out = await api("api/songs/rename", { method: "POST", json: { path: ref.path, name, sample: true } });
    if (samplePlaying === ref.path) stopSample();
    status(`Renamed to ${out.path.split("/").pop()}`, "saved", "samples");
    renderSamplesPage();
  } catch (e) { status(`Couldn't rename it: ${e.message}`, true, "samples"); }
}

// Renames a song file in HA-liday Show's folder; shows, drafts and folders that use it follow.
async function renameSongFile(r) {
  const was = r.ref.path, stem = was.split("/").pop().replace(/\.[^.]+$/, "");
  const name = await askText("Rename the song file", { value: stem, max: 120 });
  if (!name || name === stem) return;
  if (!(await letGoInMusic(was))) return;
  try {
    const out = await api("api/songs/rename", { method: "POST", json: { path: was, name } });
    // The open show follows too, so its next save keeps the new name.
    if (app.show?.audio?.path === was && app.show.audio.source === "media") app.show.audio.path = out.path;
    status(`Renamed to ${out.path.split("/").pop()}${out.shows.length ? `, and ${plural(out.shows.length, "show")} using it` : ""}`, "saved", "songs");
    await refreshAudio().catch(() => {});
    renderSongsPage();
  } catch (e) { status(`Couldn't rename it: ${e.message}`, true, "songs"); }
}

async function deleteDraft(d) {
  const made = d.made ? ` The song file it made (${d.made.path.split("/").pop()}) stays.` : "";
  if (!(await askYes(`Delete the draft "${d.name}"? The song it started from isn't changed.${made}`, { yes: "Delete", danger: true }))) return;
  // Forgotten first, so a save on its way (or waiting to be tried again) can't make it again.
  music.keeper.forgetId(d.id);
  try {
    await api(`api/drafts/${encodeURIComponent(d.id)}`, { method: "DELETE" }).catch((e) => {
      if (e.status !== 404) throw e; // already gone (deleted in another tab) is fine
    });
    status(`Deleted the draft "${d.name}"`, "saved", "songs");
    renderSongsPage();
  } catch (e) { status(`Couldn't delete the draft: ${e.message}`, true, "songs"); }
}

// All the songs as one list, each marked by its song for folderize() to sort into folders.
function songFolderSections(fams, finding = false) {
  $("btn-new-folder").disabled = !folderLoaded.songs;
  $("btn-new-folder").title = folderLoaded.songs ? "A folder to sort your songs into, inside the one you're in; the files stay where they are"
    : "Couldn't load your folders just now";
  const box = document.createElement("div");
  box.className = "show-list";
  box.setAttribute("role", "list");
  box.setAttribute("aria-label", "Your songs");
  box.append(...fams.map((f) => {
    const card = songFamilyCard(f, finding);
    card.dataset.folderKey = f.original.key;
    return card;
  }));
  return [box];
}

// As cards, a song's edits, splits and drafts wait behind a strip at the foot of its card ("1 edit · 2 drafts"),
// opened in place; as a list they always show. While finding or filtering, every card is open so matches show.
const openSongCards = new Set();
function songFamilyCard(f, finding = false) {
  const card = document.createElement("div");
  card.className = "song-family";
  card.setAttribute("role", "listitem");
  card.append(songRow(f.original));
  const inside = kidsSummary(f);
  const tray = document.createElement("div");
  tray.className = "song-kids-tray";
  if (inside) {
    const key = f.original.key, open = finding || openSongCards.has(key);
    card.classList.add("has-kids");
    card.classList.toggle("open", open);
    tray.id = `song-kids-${Math.random().toString(36).slice(2, 10)}`;
    const strip = Object.assign(document.createElement("button"), { type: "button", className: "song-kids-toggle" });
    const what = Object.assign(document.createElement("span"), { className: "song-kids-what", textContent: inside });
    const how = Object.assign(document.createElement("span"), { className: "hint" });
    const show = (on) => {
      card.classList.toggle("open", on);
      strip.setAttribute("aria-expanded", String(on));
      how.textContent = on ? "Hide ▴" : "Show ▾";
    };
    strip.setAttribute("aria-controls", tray.id);
    strip.setAttribute("aria-label", `${inside} of ${f.original.name}`);
    strip.addEventListener("click", () => {
      const on = !card.classList.contains("open");
      if (on) openSongCards.add(key); else openSongCards.delete(key);
      show(on);
    });
    strip.append(what, how);
    show(open);
    card.append(strip, tray);
  }
  if (f.edits.length || f.drafts.length) {
    const kids = document.createElement("div");
    kids.className = "song-kids";
    kids.setAttribute("role", "group");
    kids.setAttribute("aria-label", `Edits of ${f.original.name}`);
    const h = document.createElement("div");
    h.className = "song-kids-head";
    h.textContent = "Edits of this song";
    kids.append(h, ...f.edits.map((e) => editKid(e, f.original)), ...f.drafts.map(draftKid));
    tray.append(kids);
  }
  if (f.splits?.length) {
    const kids = document.createElement("div");
    kids.className = "song-kids";
    kids.setAttribute("role", "group");
    kids.setAttribute("aria-label", `Vocals and music split from ${f.original.name}`);
    const h = document.createElement("div");
    h.className = "song-kids-head";
    h.textContent = "Split vocals";
    kids.append(h, ...f.splits.map(splitKid));
    tray.append(kids);
  }
  return card;
}

// One edit or draft under its song: a mark, a name and badge, a line or two of detail, and buttons.
function songKid(kind, icon, name, badge, lines, actions, song = null) {
  const row = document.createElement("div");
  row.className = `song-kid ${kind}`;
  const mark = document.createElement("span");
  mark.className = "song-kid-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = icon;
  if (song) row.append(songPlayButton(song));
  const main = document.createElement("div");
  main.className = "show-main";
  const head = document.createElement("div");
  const b = document.createElement("b");
  b.className = "show-name";
  b.textContent = name;
  const tag = document.createElement("span");
  tag.className = `song-badge ${kind}`;
  tag.textContent = badge;
  head.append(b, tag);
  main.append(head, ...lines);
  const acts = document.createElement("div");
  acts.className = "group show-actions";
  acts.append(...actions);
  withMore(acts);
  row.prepend(mark);
  row.append(main, acts);
  return row;
}

// Split into parts… for a song's row (splitvocals.js): its vocals, drums, bass and the rest kept with it.
// While songs are being split one after another, it goes to the front of that line instead.
// An edit whose original isn't split yet splits the original instead: the edit's parts are then cut from
// the original's in seconds, rather than the AI splitting the edit as well.
function splitButton(r, base = null) {
  const again = prepared(r.parts);
  const original = !again && base && songNamed(base);
  if (original && prepared(original.parts)) {
    const get = button("Get parts from the original", () => prepareParts([r.ref], { first: true }), "ghost");
    get.setAttribute("aria-label", `Cut ${r.name}'s parts from its original song's`);
    get.title = "Cuts this edit's parts from its original song's, in seconds. An edit with layers or other songs spliced in is split by the AI instead";
    return get;
  }
  if (original && !prepared(original.parts)) {
    const first = button("Split the original into parts…", () => prepareParts([{ source: original.source, path: original.path }, r.ref], { first: true }), "ghost");
    first.setAttribute("aria-label", `Split ${r.name}'s original song into its parts`);
    first.title = "Splits the song this edit was made from. This edit then gets its parts cut from the original's, in seconds";
    return first;
  }
  const split = button(again ? "Split into parts again…" : "Split into parts…", async () => {
    if (splitting() || partsLine.now) { prepareParts([r.ref], { first: true }); return; }
    splitVocals(r.ref, { api, askYes, status: (text, kind) => status(text, kind, "songs"), edit: await editFor(r.ref),
      later: (ref) => prepareParts([ref], { first: true }),
      songsChanged: async () => { await refreshAudio().catch(() => {}); renderSongsPage(); } });
  }, "ghost");
  split.setAttribute("aria-label", `Split ${r.name} into its parts`);
  split.title = "Split the song into its vocals, drums, bass and the rest of the music, kept with the song as its parts. An AI does it in your browser";
  return split;
}

// After a song's details: a Lyrics badge if it has words, and its parts in their colours, as the
// Music editor shows them.
// inherited: an edit with no words of its own whose original has them (its shows use those, through
// its cuts).
function songTags(r, inherited = false) {
  const chip = partsChip(r.parts);
  const pal = r.palette ? songPaletteNow(r.palette, allPalettes()) : null;
  if (!chip && !r.lyrics && !inherited && !pal) return null;
  const marks = document.createElement("div");
  marks.className = "song-marks";
  if (pal) {
    // Its palette, as a small strip of its colours with its name; pressing it picks again.
    const b = button("", () => offerSongColours(r.ref), "song-badge song-pal");
    const strip = Object.assign(document.createElement("span"), { className: "song-pal-strip", ariaHidden: "true" });
    for (const c of pal.colors.slice(0, 8)) strip.append(Object.assign(document.createElement("i"), { style: `background:${c}` }));
    b.append(strip, pal.name || "Palette");
    b.setAttribute("aria-label", `Palette: ${pal.name}. Change ${r.name}'s colours`);
    b.title = "The colours kept with this song: a new show of it starts in these. Press to pick again";
    marks.append(b);
  }
  if (r.lyrics || inherited) {
    marks.append(Object.assign(document.createElement("span"), { className: "song-badge lyrics", textContent: "♪ Lyrics",
      title: r.lyrics ? "It has its words, for Singing faces and the timeline's lyrics row"
        : "Its original's words, through your cuts, for Singing faces and the timeline's lyrics row" }));
  }
  if (chip) {
    chip.classList.add("small");
    chip.title = "Its vocals, drums, bass and the rest, kept with it";
    marks.append(chip);
  }
  return marks;
}

function editKid(e, original = null) {
  const r = e.row, d = e.draft;
  // Cut from its original alone (no layers, no other songs spliced in, its parts as they are): its shows
  // use the original's words through the cuts (editOf). A mashup's words are its file's own.
  const inherits = !r.lyrics && !!d && !d.layered && !!original?.lyrics && (d.uses || []).length > 0
    && d.uses.every((p) => p === original.ref.path);
  const details = document.createElement("div");
  details.className = "hint";
  const len = document.createElement("span");
  len.textContent = "…";
  details.append(len, ` · ${r.found} · `, d ? `made from the draft "${d.name}"` : "made before drafts, so Edit starts a new one");
  const marks = songTags(r, inherits);
  const uses = document.createElement("div");
  uses.className = "hint";
  uses.textContent = r.uses;
  const edit = d ? button("Edit draft", () => openDraft(d.id), "primary") : button("Edit", () => editSong(r.ref), "primary");
  edit.setAttribute("aria-label", d ? `Edit the draft ${d.name}, which made ${r.name}` : `Edit ${r.name} in the Music editor`);
  const ren = button("Rename…", () => renameSongFile(r), "ghost");
  ren.setAttribute("aria-label", `Rename ${r.name}`);
  ren.disabled = !r.own;
  // With a draft behind it, a copy of the draft to take another way; an older edit, a copy of its file.
  const dup = d ? button("Duplicate", () => duplicateDraft(d.id), "ghost")
    : r.own ? button("Duplicate", () => duplicateSongFile(r.ref), "ghost") : null;
  if (dup) {
    dup.setAttribute("aria-label", `Duplicate ${r.name}`);
    dup.title = d ? "A new draft to take another way; it makes its own song file when you're ready"
      : "A copy of the song file beside it";
  }
  const rm = button("Remove…", () => openRemoveSong(r), "ghost");
  rm.setAttribute("aria-label", `Archive or delete ${r.name}`);
  rm.disabled = !r.own;
  const row = songKid("edit", "✂", e.short, "Edit · song file", [details, marks, uses].filter(Boolean), [edit, ren, dup, splitButton(r, d?.base), rm].filter(Boolean), r);
  row.title = r.file;
  row._songLength = () => songLength(r).then((text) => { len.textContent = text; });
  songSeen ? songSeen.observe(row) : row._songLength();
  return row;
}

// The vocals or the music Split vocals made, under the song it came from, saying whether anything
// uses it, so unused ones can be removed.
function splitKid(x) {
  const r = x.row;
  const details = document.createElement("div");
  details.className = "hint";
  const len = document.createElement("span");
  len.textContent = "…";
  details.append(len, ` · ${r.file}`);
  const users = splitUsers(r, songDrafts);
  const uses = document.createElement("div");
  uses.className = "hint";
  uses.textContent = users.length ? `Used by ${users.join(", ")}`
    : "Not used by any show or draft, so you can remove it if you don't need it";
  const edit = button("Edit", () => editSong(r.ref), "ghost");
  edit.setAttribute("aria-label", `Edit ${r.name} in the Music editor`);
  const rm = button("Remove…", () => openRemoveSong(r), "ghost");
  rm.setAttribute("aria-label", `Archive or delete ${r.name}`);
  rm.disabled = !r.own;
  const part = x.part === "vocals" ? "Vocals" : "Music";
  const row = songKid("split", "♫", x.of ? `${x.of} · ${part}` : part,
    x.part === "vocals" ? "Just the singing" : "Without the singing", [details, uses], [edit, rm], r);
  row.title = r.file;
  row._songLength = () => songLength(r).then((text) => { len.textContent = text; });
  songSeen ? songSeen.observe(row) : row._songLength();
  return row;
}

function draftKid(d) {
  const details = document.createElement("div");
  details.className = "hint";
  details.textContent = `${d.length ? `${fmtTime(d.length, false)} · ` : ""}shows can use it once you press Make song file`;
  const open = button("Edit", () => openDraft(d.id), "primary");
  open.setAttribute("aria-label", `Edit the draft ${d.name}`);
  const rename = button("Rename…", () => renameDraft(d), "ghost");
  rename.setAttribute("aria-label", `Rename the draft ${d.name}`);
  const dup = button("Duplicate", () => duplicateDraft(d.id), "ghost");
  dup.setAttribute("aria-label", `Duplicate the draft ${d.name}`);
  const del = button("Delete…", () => deleteDraft(d), "ghost danger");
  del.setAttribute("aria-label", `Delete the draft ${d.name}`);
  return songKid("draft", "✎", d.name, "Draft · no file yet", [details], [open, rename, dup, del]);
}

// A song's cover art beside its row, from the song file's own tags.
function coverImg(ref, v = "", url = `api/audio/cover?${new URLSearchParams({ source: ref.source, path: ref.path, v: String(v) })}`) {
  const img = document.createElement("img");
  img.className = "song-cover";
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  img.src = url;
  img.addEventListener("error", () => img.remove());
  return img;
}

// Show settings → Picture: what pictures the show now, and Upload picture… / Remove.
function renderShowPicture() {
  const s = showListCache.find((x) => x.id === app.showId);
  const thumb = s ? showThumb(s) : showThumb({ name: app.show.name, colours: app.show.palette?.colors || [] });
  $("show-pic").replaceChildren(showThumbEl(app.showId || "", thumb));
  $("show-pic-upload").disabled = !app.showId;
  $("show-pic-remove").hidden = !thumb.picture;
  $("show-pic-hint").textContent = !app.showId ? "Save the show first, then give it a picture."
    : thumb.picture ? "Your picture, shown beside the show here and on the public page."
      : thumb.cover ? "Its song's cover art. Upload a picture to use that instead."
        : "Its colours, as it has no cover art. Upload a picture to show that instead.";
}

// A picture for a show: squared from the middle and shrunk to 512 pixels, sent as a JPEG.
async function uploadShowPicture(id, file) {
  try {
    const bmp = await createImageBitmap(file);
    const side = Math.min(bmp.width, bmp.height), size = Math.min(512, side);
    const c = Object.assign(document.createElement("canvas"), { width: size, height: size });
    c.getContext("2d").drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, size, size);
    const blob = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.88));
    await api(`api/shows/${encodeURIComponent(id)}/picture`, { method: "PUT", body: blob, headers: { "Content-Type": "image/jpeg" } });
    status("Picture saved", "saved", "show");
  } catch (err) {
    status(`Couldn't use that picture: ${err.message || "it isn't a picture this browser can open"}`, true, "show");
  }
  await renderShowLists();
  renderShowPicture();
}

// A show's picture, cover art or palette tile at the start of its row (showThumb).
function showThumbEl(id, thumb) {
  if (thumb?.picture) {
    return coverImg(null, "", `api/shows/${encodeURIComponent(id)}/picture?v=${thumb.picture}`);
  }
  if (thumb?.cover) return coverImg(thumb.cover, thumb.cover.v);
  const tile = Object.assign(document.createElement("span"), { className: "song-cover show-tile", textContent: thumb?.tile?.letter || "♪" });
  tile.setAttribute("aria-hidden", "true");
  const bg = tileBackground(thumb?.tile?.colours);
  if (bg) tile.style.background = bg;
  return tile;
}

function songRow(r) {
  const row = document.createElement("div");
  row.className = "show-row";
  // Cover art and ▶ together: beside each other in a list, ▶ over the cover on a card. A song with no cover art
  // gets a ♪ tile on a card.
  const art = Object.assign(document.createElement("div"), { className: "song-art" });
  if (r.cover) {
    const img = coverImg(r.ref, r.modified);
    img.addEventListener("error", () => art.prepend(songTile()));
    art.append(img);
  } else art.append(songTile());
  art.append(songPlayButton(r));
  row.append(art);
  const main = document.createElement("div");
  main.className = "show-main";
  const head = document.createElement("div");
  const name = document.createElement("b");
  name.className = "show-name";
  name.textContent = r.name;
  const orig = document.createElement("span");
  orig.className = "song-badge original";
  orig.textContent = "Original";
  head.append(name, orig);
  if (r.key === prefs.get("lastSong", "")) {
    const badge = document.createElement("span");
    badge.className = "show-last";
    badge.textContent = "Last edited";
    head.append(badge);
  }
  if (r.folder) {
    const where = document.createElement("span");
    where.className = "hint";
    where.textContent = `in ${r.folder}`;
    head.append(where);
  }
  const details = document.createElement("div");
  details.className = "hint";
  // "Length" is there for screen readers; on screen the time speaks for itself.
  const label = document.createElement("span");
  label.className = "sr-only";
  label.textContent = "Length ";
  const len = document.createElement("span");
  len.textContent = "…";
  details.append(label, len, ` · ${r.found}`);
  const marks = songTags(r);
  const uses = document.createElement("div");
  uses.className = "hint";
  uses.textContent = r.uses;
  main.append(...[head, details, marks, uses].filter(Boolean));
  const actions = document.createElement("div");
  actions.className = "group show-actions";
  const edit = button("Edit", () => editSong(r.ref), "primary");
  edit.setAttribute("aria-label", `Edit ${r.name} in the Music editor`);
  actions.append(edit);
  if (r.own) {
    const ren = button("Rename…", () => renameSongFile(r), "ghost");
    ren.setAttribute("aria-label", `Rename ${r.name}`);
    const dup = button("Duplicate", () => duplicateSongFile(r.ref), "ghost");
    dup.setAttribute("aria-label", `Duplicate ${r.name}`);
    dup.title = "A copy of the song file beside it, to cut a different way";
    actions.append(ren, dup);
  }
  const colours = button("Colours from this song…", () => offerSongColours(r.ref), "ghost");
  colours.setAttribute("aria-label", `Colours from ${r.name}`);
  colours.title = "A colour palette from the song's cover art, kept with the song and in your palettes";
  actions.append(colours, splitButton(r));
  const rm = button("Remove…", () => openRemoveSong(r), "ghost");
  rm.setAttribute("aria-label", `Archive or delete ${r.name}`);
  if (!r.own) {
    rm.disabled = true;
    rm.title = "Only songs in HA-liday Show's own folder (haliday_show in your media folder) can be archived or deleted here";
  }
  actions.append(rm);
  withMore(actions);
  row.append(main, actions);
  // The length is read once the row is on screen; a redraw starts over with new rows.
  row._songLength = () => songLength(r).then((text) => { len.textContent = text; });
  songSeen ? songSeen.observe(row) : row._songLength();
  return row;
}

function songTile() {
  return Object.assign(document.createElement("span"), { className: "song-cover song-tile", textContent: "♪", ariaHidden: "true" });
}

// Listening in Library → Songs: ▶ on a song's row plays it in the bar along the bottom (#song-player),
// one at a time, without opening the Music editor.
let songPlayer = null, songPlayingKey = "";
function songPlayButton(r) {
  const b = button("▶", () => playLibrarySong(r), "ghost song-play");
  b.dataset.songPlay = r.key;
  b.setAttribute("aria-label", `Play ${r.name}`);
  b.title = "Listen to it here";
  if (r.key === songPlayingKey && songPlayer && !songPlayer.paused) b.textContent = "⏸";
  return b;
}

function songPlayerButtons() {
  const on = songPlayer && !songPlayer.paused;
  for (const b of document.querySelectorAll("[data-song-play]")) {
    const mine = b.dataset.songPlay === songPlayingKey && on;
    if (b.textContent !== (mine ? "⏸" : "▶")) b.textContent = mine ? "⏸" : "▶";
    const name = b.getAttribute("aria-label").replace(/^(Play|Pause) /, "");
    b.setAttribute("aria-label", `${mine ? "Pause" : "Play"} ${name}`);
  }
  const play = $("song-player-play");
  play.textContent = on ? "⏸" : "▶";
  play.setAttribute("aria-label", on ? "Pause" : "Play");
  play.title = on ? "Pause" : "Play";
}

function songPlayerTime() {
  const a = songPlayer, len = Number.isFinite(a?.duration) ? a.duration : 0;
  const seek = $("song-player-seek");
  seek.max = String(len || 1);
  if (document.activeElement !== seek) seek.value = String(a?.currentTime || 0);
  $("song-player-time").textContent = `${fmtTime(a?.currentTime || 0, false)} / ${fmtTime(len, false)}`;
}

function playLibrarySong(r) {
  if (!songPlayer) {
    songPlayer = new Audio();
    songPlayer.preload = "auto";
    for (const ev of ["play", "pause", "ended"]) songPlayer.addEventListener(ev, songPlayerButtons);
    songPlayer.addEventListener("timeupdate", songPlayerTime);
    songPlayer.addEventListener("loadedmetadata", songPlayerTime);
    songPlayer.addEventListener("error", () => {
      if (songPlayer.src) status(`Couldn't play ${$("song-player-name").textContent}`, true, "songs");
    });
  }
  if (r.key === songPlayingKey && songPlayer.src) {
    if (songPlayer.paused) songPlayer.play().catch(() => {});
    else songPlayer.pause();
    return;
  }
  stopSample();
  songPlayingKey = r.key;
  songPlayer.src = audioUrl(r.ref);
  songPlayer.volume = Number($("song-player-vol").value);
  $("song-player-name").textContent = r.file || r.name;
  $("song-player").hidden = false;
  songPlayerTime();
  songPlayer.play().catch(() => {});
  songPlayerButtons();
}

function closeSongPlayer() {
  if (!songPlayer) return;
  songPlayer.pause();
  songPlayer.removeAttribute("src");
  songPlayer.load();
  songPlayingKey = "";
  $("song-player").hidden = true;
  songPlayerButtons();
}

function wireSongPlayer() {
  $("song-player-vol").value = String(volume.gain ?? 1);
  $("song-player-play").addEventListener("click", () => {
    if (!songPlayer?.src) return;
    if (songPlayer.paused) songPlayer.play().catch(() => {}); else songPlayer.pause();
  });
  $("song-player-seek").addEventListener("input", (e) => { if (songPlayer) songPlayer.currentTime = Number(e.target.value); songPlayerTime(); });
  $("song-player-vol").addEventListener("input", (e) => { if (songPlayer) songPlayer.volume = Number(e.target.value); });
  $("song-player-close").addEventListener("click", closeSongPlayer);
}

// New mashup: one song's singing over another's music. Picks both (songs split into parts), says how
// well they fit and what will change, then makes a draft of the music song in the Music editor with its
// own vocals muted and the other's on a layer, matched and lined up (music.js makeMashup).
// A button standing in for a <select> of songs: it shows the song picked and opens the Choose a song
// window (Library → Songs' folders) on press; onPick(ref) runs with a new choice.
function songButton(refs, current, { title, what, yes = "Choose" }, onPick) {
  const b = Object.assign(pickerButton(songLabel(current), null, what), { type: "button" });
  b.addEventListener("click", async () => {
    const r = await pickSong({ title, yes, refs, current });
    if (!r || songKey(r) === songKey(current)) return;
    current = refs.find((x) => songKey(x) === songKey(r)) || r;
    const fresh = pickerButton(songLabel(current), null, what);
    b.replaceChildren(...fresh.childNodes);
    b.setAttribute("aria-label", fresh.getAttribute("aria-label"));
    onPick(current);
  });
  return b;
}

async function newMashup() {
  await refreshAudio().catch(() => {});
  const songs = (app.songs || []).filter((s) => prepared(s.parts));
  if (songs.length < 2) {
    status(`A mashup needs two songs split into parts${songs.length ? " (one is so far)" : ""}: press Split all songs into parts first`, "hint", "songs");
    return;
  }
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const infos = new Map();
  const infoOf = async (s) => { const k = `${s.source}:${s.path}`; if (!infos.has(k)) infos.set(k, await songInfo(s).catch(() => null)); return infos.get(k); };
  // Each song is picked in the Choose a song window, from your folders; sel.value is its place in `songs`.
  const pick = (label, hint, i) => {
    const sel = { value: String(i) };
    const h = el("span", { className: "hint", textContent: "" });
    const b = songButton(songs, songs[i], { title: label, what: label }, (r) => { sel.value = String(songs.indexOf(r)); refresh(); });
    return { sel, h, box: el("div", { className: "field" }, el("b", { textContent: label }), b, h), hint };
  };
  const sing = pick("The singing from", "Its vocals part", 0), mus = pick("The music from", "Everything but its vocals", 1);
  const fit = el("div", { className: "mash-fit" });
  const at = el("select"), from = el("select");
  const toggle = (text, on = true) => { const c = el("input", { type: "checkbox", checked: on }); return { c, box: el("label", {}, c, ` ${text}`) }; };
  const mt = toggle("Match tempo"), mk = toggle("Match key"), lu = toggle("Line up on the bar");
  const note = el("p", { className: "hint" });
  const go = el("button", { type: "button", className: "primary", textContent: "Make mashup" });
  const cancel = el("button", { type: "button", textContent: "Cancel" });
  const sections = (info, whose) => [{ t: 0, label: `${whose} start (0:00)` },
    ...(info?.sections || []).map((x) => ({ t: x.start, label: `${whose} ${x.label} (${fmtTime(x.start, false)})` }))];
  const fill = (sel, list) => { sel.replaceChildren(...list.map((x) => new Option(x.label, String(x.t)))); const first = list.find((x) => x.t > 0.5); if (first) sel.value = String(first.t); };
  let asked = 0;
  const refresh = async () => {
    const mine = ++asked, a = songs[Number(sing.sel.value)], b = songs[Number(mus.sel.value)];
    const [ia, ib] = await Promise.all([infoOf(a), infoOf(b)]);
    if (mine !== asked) return; // picked again meanwhile
    const facts = (i) => [i?.tempo && `${Math.round(i.tempo * 10) / 10} BPM`, i?.key].filter(Boolean).join(" · ") || "not detected yet";
    sing.h.textContent = `${sing.hint} · ${facts(ia)}`;
    mus.h.textContent = `${mus.hint} · ${facts(ib)}`;
    fill(at, sections(ib, "The music's"));
    fill(from, sections(ia, "The singing's"));
    const same = a === b, f = mashFit(ia, ib);
    go.disabled = same;
    const words = { great: "✓ A great fit.", good: "✓ A good fit.", change: "A fit, with a change.", big: "⚠ A big change: it may sound odd." };
    const what = [mt.c.checked && ia?.tempo && ib?.tempo && Math.abs(f.speed - 1) >= 0.005
      ? `The singing is ${f.speed > 1 ? "sped up" : "slowed down"} ${Math.round(Math.abs(f.speed - 1) * 1000) / 10}% to ${Math.round(ib.tempo * 10) / 10} BPM` : "",
    mk.c.checked && f.semis ? `moved ${f.semis > 0 ? "up" : "down"} ${Math.abs(f.semis)} semitone${Math.abs(f.semis) === 1 ? "" : "s"} into ${ib.key}, so it sits in the music's key` : ""].filter(Boolean);
    fit.className = `mash-fit ${f.fit}`;
    fit.textContent = same ? "Pick two different songs." : `${words[f.fit]} ${what.length ? `${what.join(", and ")}.` : "It plays as it is."}`
      + (f.fit === "big" ? " Changes bigger than about 10%, or a few semitones, can start to sound odd." : "");
    note.textContent = same ? "" : `Makes a draft in the Music editor: ${songLabel(b)} with its own vocals muted, and ${songLabel(a)}'s vocals as a layer, `
      + "matched and lined up. Neither song is changed. Fine-tune it there, then Make song file.";
  };
  for (const t of [mt, mk]) t.c.addEventListener("change", refresh);
  const form = el("form", { method: "dialog" },
    el("div", { className: "effect-dialog-head" }, el("h3", { textContent: "New mashup" })),
    el("div", { className: "form-dialog-body mash" }, sing.box, mus.box, fit,
      el("div", { className: "mash-two" }, el("label", { className: "field" }, el("b", { textContent: "Start the singing at" }), at),
        el("label", { className: "field" }, el("b", { textContent: "From the singing's" }), from)),
      el("div", { className: "mash-toggles" }, mt.box, mk.box, lu.box), note),
    el("div", { className: "form-dialog-foot" }, el("span", { className: "spacer" }), cancel, go));
  const dlg = el("dialog", { className: "effect-dialog form-dialog mash-dialog" }, form);
  cancel.addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  await refresh();
  dlg.showModal();
  // The window stays open until it's going ahead, so nothing picked is lost.
  go.addEventListener("click", async () => {
    const a = songs[Number(sing.sel.value)], b = songs[Number(mus.sel.value)], ia = infos.get(`${a.source}:${a.path}`);
    await music.flush();
    if (music.unsaved && !(await askYes("Your last change to the draft couldn't be kept (is HA-liday Show still running?). Leave it anyway?", { yes: "Leave anyway" }))) return;
    dlg.close();
    app.songChosen = true;
    showView("music");
    await music.open({ source: b.source, path: b.path }, { asked: true });
    await music.makeMashup({ vocals: { source: "media", path: a.parts.vocals }, sing: { name: songLabel(a), tempo: ia?.tempo || null, key: ia?.key || null },
      at: Number(at.value), from: Number(from.value), matchTempo: mt.c.checked, matchKey: mk.c.checked, lineUp: lu.c.checked });
  });
}

async function editSong(ref) {
  // Ask before leaving the open draft, rather than after.
  await music.flush();
  if (music.unsaved && !(await askYes("Your last change to the draft couldn't be kept (is HA-liday Show still running?). Leave it anyway?", { yes: "Leave anyway" }))) return;
  app.songChosen = true;
  showView("music");
  await refreshAudio().catch(() => {});
  music.open(ref, { asked: true });
}

// Add a song: step 1 picks the file and its name, step 2 whether to detect it straight away (the
// default, so shows that use it get its beats and parts at once). Nothing is uploaded until Add song.
// `onAdded` is for the windows that open this one to pick the new song (New show, Choose a song).
const addSong = { step: 1, file: null, named: false, mode: "detect", busy: false, onAdded: null };

function asStarts() {
  const rows = detectChoices(Boolean(aiVia));
  if (!rows.some((r) => r.value === addSong.mode)) addSong.mode = rows[0].value;
  nsRadioRows($("as-starts"), "as-start", rows, addSong.mode, (v) => { addSong.mode = v; asStarts(); });
}

function asStep(step) {
  const note = $("add-song-dialog").querySelector(".dialog-note");
  if (note) note.hidden = true;
  addSong.step = step;
  $("as-step-1").hidden = step !== 1;
  $("as-step-2").hidden = step !== 2;
  $("as-step-3").hidden = step !== 3;
  $("as-back").hidden = step !== 2;
  for (const b of document.querySelectorAll("[data-as=cancel]")) b.hidden = step === 3;
  $("as-next").textContent = step === 1 ? "Next →" : step === 2 ? "Add song" : "Stop";
  $("as-next").classList.toggle("primary", step !== 3);
  if (step === 2) { asStarts(); $("as-split").checked = prefs.get("addSplit", true); $("as-starts").querySelector("input:checked")?.focus(); }
}

function asBusy(on, text = "") {
  addSong.busy = on;
  $("as-progress").textContent = text;
  for (const b of $("add-song-dialog").querySelectorAll("button, input")) b.disabled = on;
}

function openAddSong({ onAdded = null } = {}) {
  Object.assign(addSong, { file: null, named: false, mode: aiVia ? "ai" : "detect", busy: false, onAdded, stop: null, finish: null });
  $("as-file-name").textContent = "No file chosen yet";
  $("as-name").value = "";
  $("as-words").value = "";
  $("as-words-row").hidden = true;
  asBusy(false);
  $("add-song-dialog").showModal();
  asStep(1);
}

function asFilePicked(f) {
  if (!f) return;
  if (!isAudioName(f.name)) { status("Pick a song file: MP3, M4A, WAV, FLAC, OGG, Opus or WebM", "hint"); return; }
  addSong.file = f;
  $("as-file-name").textContent = `${f.name} · ${(f.size / 1048576).toFixed(1)} MB`;
  if (!addSong.named) $("as-name").value = nameFromFile(f.name);
}

async function asSubmit(e) {
  e.preventDefault();
  if (addSong.step === 3) { // Stop, or Done once it's finished
    if (addSong.finish) { addSong.finish(); return; }
    // Stop: now, or as soon as the next thing starts (it may be waiting for another song's split).
    addSong.stopped = true;
    $("as-next").disabled = true;
    addSong.stop?.();
    return;
  }
  if (addSong.busy) return;
  const f = addSong.file, name = $("as-name").value.trim();
  if (addSong.step === 1) {
    if (!f) { status("Choose a song file first", "hint"); return; }
    if (!name) { $("as-name").focus(); return; }
    let paths;
    try { paths = (await api("api/songs")).songs.map((s) => s.path); } catch (err) {
      status(`Couldn't check your songs: ${err.message}`, true, "songs");
      return;
    }
    if (nameTaken(savedName(name, f.name), paths)) {
      status(`There's already a song called ${name}. Give this one its own name`, "hint");
      $("as-name").select();
      return;
    }
    asStep(2);
    return;
  }
  const words = parseLyrics($("as-words").value);
  asBusy(true, `Uploading ${name}…`);
  let ref;
  try {
    ref = await uploadSong(api, f, savedName(name, f.name), (done) => {
      if (done < 1) $("as-progress").textContent = `Uploading ${name}… ${Math.round(done * 100)}%`;
    });
  } catch (err) {
    asBusy(false);
    status(`Couldn't add ${name}: ${err.message}`, true, "songs");
    return;
  }
  let info = null, failed = null, notesJob = null;
  const withAI = addSong.mode === "ai" && (Boolean(aiVia) || deviceNotes.ready());
  if (addSong.mode !== "later") {
    asBusy(true, `Listening to ${name}…`);
    try {
      audioCtx ||= new AudioContext();
      const song = await audioCtx.decodeAudioData(await f.arrayBuffer());
      const channels = Array.from({ length: song.numberOfChannels }, (_, c) => song.getChannelData(c));
      const { samples, rate } = toMono(channels, song.sampleRate);
      const r = await analyseInWorker(samples, rate);
      info = { tempo: r.tempo || null, ...(r.key ? { key: r.key } : {}), beats: r.beats, bars: r.bars, sections: describeSections(r.sections, r.traits) };
      await api(songInfoUrl(ref), { method: "PUT", json: info });
      // The AI's names and notes follow when they come, unless the song's sections were edited meanwhile.
      const first = info;
      if (withAI) { // written in front of you, as the first thing in step 3
        notesJob = async (say) => {
          const got = await aiSectionNotes(info.sections, r.traits, { name, duration: song.duration, tempo: info.tempo }, say);
          if (addSong.stopped || !got?.used || !sameSections((await songInfo(ref))?.sections, first.sections)) return false;
          await api(songInfoUrl(ref), { method: "PUT", json: { ...first, sections: got.sections } });
          music.reloadInfo?.(ref);
          return true;
        };
      }
    } catch (err) {
      failed = songLoadMessage(err);
      info = null;
    }
  }
  // Still busy: asGetReady takes over the window (so Add song can't be pressed twice meanwhile).
  placeNew("songs", songKey(ref));
  await refreshAudio().catch(() => {});
  renderSongsPage();
  const split = $("as-split").checked;
  prefs.set("addSplit", split);
  // The rest is done here in front of you: its parts (or, left for later, just listening to it, which
  // takes seconds), then its words lined up with the singing. Stop keeps whatever's done.
  const said = await asGetReady(ref, name, { split, words, detected: failed ? null : info, notes: notesJob });
  $("add-song-dialog").close();
  await refreshAudio().catch(() => {});
  renderSongsPage();
  if (failed) status(`${name} added, but couldn't be detected: ${failed}. Try Detect in the Music editor`, true, "songs");
  else status(said || addedMessage(name, info, { ai: Boolean(addSong.notesWritten) && info?.sections.length > 0 }), said ? "hint" : "saved", "songs");
  // Then colours from its cover, to pick or skip (only when there's something to offer).
  await offerSongColours(ref, { justAdded: true }).catch(() => {});
  addSong.onAdded?.([...$("audio-select").options].find((o) => o.value && JSON.parse(o.value).path === ref.path)?.value || "");
}

// Add a song, step 3: the song's parts and words, done in front of you, a line for each with how far
// along. Returns a word for the status line when something was stopped or went wrong, else "".
async function asGetReady(ref, name, { split, words, detected, notes = null }) {
  // A line for each step, each with how far along it is; the one in hand also has the bar and what
  // it's doing in words.
  const tasks = [
    { id: "add", text: detected ? "Added, and its beats and sections found" : "Added" },
    ...(notes ? [{ id: "notes", text: `Section notes written ${deviceNotes.ready() ? "on this device" : aiVia === "claude" ? "by Claude" : "by Home Assistant's AI"}` }] : []),
    ...(split ? [
      { id: "download", text: "The AI for splitting downloaded (the first time only)", hidden: true },
      { id: "vocals", text: "Vocals found" },
      { id: "drums", text: "Drums found" },
      { id: "bass", text: "Bass found, and the rest of the music is what's left" },
      { id: "save", text: "Parts kept with the song, and when each drum lands found" },
    ] : []),
    { id: "listen", text: "Listened to for the sounds in it (bells, a choir…)" },
    ...(words.length ? [{ id: "words", text: "Its words kept with it" }] : []),
  ];
  const order = tasks.map((t) => t.id);
  const list = $("as-tasks"), rows = new Map();
  list.replaceChildren(...tasks.map((t) => {
    const li = document.createElement("li");
    li.append(Object.assign(document.createElement("span"), { textContent: t.text }));
    li.hidden = !!t.hidden;
    rows.set(t.id, li);
    return li;
  }));
  const mark = (id, how, note = "") => {
    const li = rows.get(id);
    if (!li) return;
    li.hidden = false;
    li.className = how;
    li.querySelector(".hint")?.remove();
    if (note) li.append(" ", Object.assign(document.createElement("span"), { className: "hint", textContent: note }));
  };
  const say = (text, done = null) => {
    $("as-doing").textContent = text;
    const bar = $("as-bar");
    bar.hidden = !text;
    if (done == null) bar.removeAttribute("value"); else bar.value = done;
  };
  // A step's own progress: it's the one in hand, with its %, and those before it in its group are done.
  const at = (id, done, from = 0) => {
    const k = order.indexOf(id);
    for (let i = from; i < k; i++) if (rows.get(order[i]).className === "now" || !rows.get(order[i]).className) {
      if (!rows.get(order[i]).hidden) mark(order[i], "done");
    }
    mark(id, "now", done == null ? "" : `${Math.round(done * 100)}%`);
  };
  const finish = (ids, how, note = "") => {
    for (const id of ids) if (rows.has(id) && !["done", "failed", "skipped"].includes(rows.get(id).className) && !rows.get(id).hidden) mark(id, how, note);
  };
  $("as-doing-title").textContent = `Step 3 of 3: getting ${name} ready`;
  asStep(3);
  asBusy(false);
  Object.assign(addSong, { stop: null, finish: null, stopped: false, busy: true });
  mark("add", "done");
  let problem = "", notesWritten = false;
  // The section notes first (on this device they use the graphics chip, which then splits the song).
  if (notes) {
    mark("notes", "now");
    // Stop here leaves Detect's notes (the model finishes in the background, and what it writes is dropped).
    const stopped = new Promise((resolve) => { addSong.stop = () => resolve("stopped"); });
    try {
      const wrote = await Promise.race([notes((text, done) => {
        if (addSong.stopped) return;
        say(text, done);
        mark("notes", "now", done == null ? "" : `${Math.round(done * 100)}%`);
      }), stopped]);
      notesWritten = wrote === true;
      mark("notes", notesWritten ? "done" : "skipped", wrote === "stopped" ? "stopped: Detect's notes kept" : notesWritten ? "" : "kept as Detect wrote them");
    } catch { mark("notes", "skipped", "kept as Detect wrote them"); }
    addSong.stop = null;
    say("");
  }
  // Its parts (or, left for later, just listening to it), each step on its own line.
  const partSteps = ["download", "vocals", "drums", "bass", "save", "listen"].filter((id) => rows.has(id));
  if (partsLine.now || gpuBusy()) {
    mark(partSteps.find((id) => !rows.get(id).hidden), "now", "waiting");
    say("Waiting for the AI in this browser to finish another song first (one thing at a time)…");
  }
  const onStep = (text, done, step) => {
    say(text, step?.done ?? done);
    const id = step?.id === "cut" ? "vocals" : step?.id;
    if (!rows.has(id)) return;
    // The AI's download only gets a line when there's one to wait for (not when it's to hand already).
    if (id === "download" && rows.get(id).hidden && (step.done ?? 0) >= 1) return;
    at(id, step.done ?? null, order.indexOf(partSteps[0]));
    if (step.via === "cpu" && step.gaveUp) mark(id, "now", `${Math.round((step.done || 0) * 100)}% · on the processor (the graphics chip ran out of memory)`);
    else if (step.via) mark(id, "now", `${Math.round((step.done || 0) * 100)}% · ${step.via === "gpu" ? "on the graphics chip" : "on the processor, which is slower"}`);
    if (step.what === "downloading") mark(id, "now", `downloading the AI (the first time only)… ${Math.round((step.done || 0) * 100)}%`);
  };
  try {
    await makeParts(ref, api, { listenOnly: !split, say: onStep, started: (stop) => { addSong.stop = stop; if (addSong.stopped) stop(); } });
    finish(partSteps, "done");
  } catch (e) {
    const now = partSteps.find((id) => rows.get(id).className === "now") || partSteps.find((id) => !rows.get(id).hidden);
    if (e.cancelled) {
      mark(now, "skipped", split ? "stopped: press Split into parts… on it, or Split all songs into parts, to finish" : "stopped");
      finish(partSteps, "skipped");
      problem = `${name} added; you stopped splitting it into parts`;
    } else {
      mark(now, "failed", plainError(e));
      finish(partSteps, "skipped");
      problem = `${name} added, but couldn't be split into parts: ${plainError(e)}`;
    }
  }
  addSong.stop = null;
  $("as-next").disabled = false;
  // Its words: lined up with the singing once it has its vocals, else spread across the song.
  let wordsKept = false, lined = false;
  if (words.length) {
    mark("words", "now");
    try {
      say(`Loading ${name}…`);
      audioCtx ||= new AudioContext();
      const song = await audioCtx.decodeAudioData(await fetchSong(audioUrl(ref)));
      const voice = await songVoice(ref, song, { fresh: true }).catch(() => null);
      const parts = await api(`api/audio/parts?${new URLSearchParams({ source: ref.source, path: ref.path })}`).catch(() => ({}));
      let lines = null;
      if (parts?.vocals && !addSong.stopped) {
        // Stop here leaves the words placed roughly, to line up later.
        const stopped = new Promise((resolve) => { addSong.stop = () => resolve(null); });
        lines = (await Promise.race([lineUpLyrics(ref, api, words, (t, done, step) => {
          if (addSong.stopped) return;
          say(t, done);
          mark("words", "now", step?.what === "downloading" ? `downloading the AI (the first time only)… ${Math.round((done || 0) * 100)}%`
            : done == null ? "" : `lining up with the singing… ${Math.round(done * 100)}%`);
        }), stopped]))?.lines || null;
        addSong.stop = null;
        $("as-next").disabled = false;
      }
      lined = Boolean(lines);
      lines ||= placeLines(words, voice, song.duration);
      await api(songExtraUrl("lyrics", ref), { method: "PUT", json: songLyrics(savedLyrics(words.map((l) => l.text).join("\n"), lines, voice, song.duration)) });
      madeFrom.clear();
      wordsKept = true;
      mark("words", "done", lined ? "and lined up with the singing" : "and placed roughly");
    } catch (e) {
      mark("words", "failed", plainError(e));
      problem ||= `${name} added, but its words couldn't be kept: ${plainError(e)}`;
    }
  }
  say("");
  $("as-doing").textContent = problem ? "" : `${name} is ready.`;
  // Then its words in the Lyrics window: checked (or lined up properly), or added if none were pasted.
  $("as-check-words").textContent = wordsKept ? "Check the words…" : "Add words…";
  $("as-words-note").textContent = !wordsKept ? "For Singing faces and the lyrics row; you can add them later under Lyrics… too."
    : lined ? "" : "They're placed roughly, so pick a better way there.";
  $("as-check-words").onclick = () => openSongLyrics(ref, { start: wordsKept ? (lined ? "check" : "how") : "words" });
  $("as-words-row").hidden = false;
  // Done: the window stays until you close it, so you can see what happened.
  await new Promise((resolve) => {
    addSong.finish = resolve;
    $("as-next").disabled = false;
    $("as-next").textContent = "Done";
    $("as-next").classList.add("primary");
    $("as-next").focus();
  });
  Object.assign(addSong, { finish: null, busy: false, notesWritten });
  return problem;
}

// Colours from a song ----------------------------------------------------------------------------
// A palette from the song's cover art, picked in a small window after the song is added (or from
// its ⋯ menu, or the Music editor). The pick goes into your palettes, named after the song, and is
// kept with the song (coverpalette.js), so New show picks it for a show of that song.
const songPaletteUrl = (ref) => `api/audio/palette?${new URLSearchParams({ source: ref.source, path: ref.path })}`;

async function songPalette(ref) {
  try { return ref ? songPaletteNow(await api(songPaletteUrl(ref)), allPalettes()) : null; } catch { return null; }
}

// The cover's colours, or null without a cover (or one with no colour to speak of).
async function coverColours(ref) {
  const img = new Image();
  img.src = `api/audio/cover?${new URLSearchParams({ source: ref.source, path: ref.path, v: String(Date.now()) })}`;
  try { await img.decode(); } catch { return null; }
  const size = 64, canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);
  return coverPalette(ctx.getImageData(0, 0, size, size).data);
}

async function keepSongPalette(ref, colors, from) {
  const current = await api(songPaletteUrl(ref)).catch(() => null);
  // Picking again for the same song changes its palette rather than adding another.
  let mine = current && app.palettes.find((p) => p.name === current.name);
  if (mine) mine.colors = [...colors];
  else {
    mine = { name: songPaletteName(songLabel(ref), allPalettes().map((p) => p.name)), colors: [...colors] };
    app.palettes.push(mine);
  }
  savePalettes();
  renderPalettes();
  await api(songPaletteUrl(ref), { method: "PUT", json: { name: mine.name, colors: mine.colors, from } });
  status(`Kept ${mine.name}'s colours with the song and in your palettes`, "saved", "songs");
  if ($("songs-page-list")?.offsetParent) renderSongsPage();
}

// justAdded: straight after adding the song, where it says nothing if there's nothing to offer.
// With an AI set up, its ideas for the song join the cover's colours when they come.
async function offerSongColours(ref, { justAdded = false } = {}) {
  const [current, cover] = await Promise.all([songPalette(ref), coverColours(ref)]);
  const withAI = Boolean(aiVia);
  if (!cover && !withAI) {
    if (!justAdded) status(`${songLabel(ref)} has no cover art with colours to use. With an AI set up (Setup → AI), it can suggest some from the song's name`, "hint", "songs");
    return;
  }
  const options = cover ? [{ label: "From the cover", colors: cover, from: "cover" }] : [];
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  await new Promise((resolve) => {
    const dlg = el("dialog", { className: "effect-dialog form-dialog ask-dialog song-colours-dialog" });
    const close = el("button", { type: "button", textContent: justAdded ? "Skip" : "Close" });
    const body = el("div", { className: "form-dialog-body" },
      el("p", { className: "ask-text", textContent: `Colours for ${songLabel(ref)}. The one you pick is kept with the song, so a new show of it starts in these colours, and it's added to your palettes.` }));
    if (current) {
      body.append(el("div", { className: "ai-preset-idea" }, paletteBar(current.colors),
        el("span", { className: "ai-preset-idea-name", textContent: `Now: ${current.name}` })));
    }
    const option = (o) => {
      const use = button("Use these", async () => {
        use.disabled = true;
        try { await keepSongPalette(ref, o.colors, o.from); dlg.close(); } catch (err) {
          use.disabled = false;
          status(`Couldn't keep the colours: ${err.message}`, true, "songs");
        }
      }, "primary");
      return el("div", { className: "ai-preset-idea" }, paletteBar(o.colors),
        el("span", { className: "ai-preset-idea-name", textContent: o.label }), el("div", { className: "insp-actions" }, use));
    };
    for (const o of options) body.append(option(o));
    if (withAI) {
      // A spinner and the time so far, as the AI can take half a minute or more.
      const waiting = el("div", { className: "ai-preset-idea ai-colours-waiting" });
      const spin = el("span", { className: "spinner" });
      spin.setAttribute("aria-hidden", "true");
      const words = el("span", { textContent: "Asking the AI for colours that suit the song…" });
      const took = el("span", { className: "hint" });
      waiting.append(el("div", { className: "busy-row" }, spin, el("div", {}, words, el("br"), took)));
      words.setAttribute("aria-live", "polite");
      body.append(waiting);
      const began = Date.now();
      const tick = setInterval(() => {
        if (!waiting.isConnected && !dlg.open) { clearInterval(tick); return; }
        const sec = Math.round((Date.now() - began) / 1000);
        took.textContent = sec < 5 ? "" : `${sec} seconds so far. It can take up to a minute${cover ? "; you can use the cover's colours meanwhile" : ""}.`;
      }, 1000);
      const done = (text) => {
        clearInterval(tick);
        waiting.replaceChildren(el("p", { className: "hint", textContent: text }));
      };
      dlg.addEventListener("close", () => clearInterval(tick));
      api("api/ai/palettes", { method: "POST", json: { request: songColourRequest(songLabel(ref), cover),
        context: { palettes: allPalettes().map((p) => ({ name: p.name, colors: p.colors })) } } })
        .then((reply) => {
          const ideas = checkPalettes(reply).palettes.slice(0, 2);
          if (!ideas.length) { done("The AI had no colours to suggest this time."); return; }
          clearInterval(tick);
          waiting.replaceWith(...ideas.map((p) => option({ label: `From the song: ${p.name}`, colors: p.colors, from: "ai" })));
          if (!cover && dlg.open) body.querySelector("button.primary")?.focus();
        })
        .catch((err) => { done(`The AI couldn't suggest colours: ${err.message}`); });
    }
    const head = el("div", { className: "effect-dialog-head" }, el("h3", { textContent: "Colours from this song" }));
    const foot = el("div", { className: "form-dialog-foot" }, el("span", { className: "spacer" }), close);
    dlg.append(el("form", { method: "dialog" }, head, body, foot));
    close.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { dlg.remove(); resolve(); });
    document.body.append(dlg);
    dlg.showModal();
    body.querySelector("button.primary")?.focus();
  });
}

// Song lengths, read from each file's header by the browser, a few at a time. Kept for the visit,
// by file size and time too, so a song saved over or uploaded again is read afresh.
const songLengths = new Map(), songLengthQueue = [];
let songLengthsRunning = 0;
const songSeen = typeof IntersectionObserver === "function"
  ? new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { songSeen.unobserve(e.target); e.target._songLength?.(); }
  }) : null;
// Library → Pictures: images and GIFs for the Picture effect on matrices ---------------------------
// Every picture is fetched when the editor starts and kept decoded (pictures.js), as effects can't wait.
// Pictures load in the background at start-up; anything that bakes (the Picture effect reads them)
// waits for this first, so a show is never sent with a picture missing.
let picturesReady = Promise.resolve();
let picturesLoaded = false;

// Pictures with a sharper copy for phones, and those the phone preview has asked for.
const phoneCopies = new Set(), phoneAsked = new Set();
// The phone copies a Phones lane's pictures have, fetched and decoded once each, so the editor's phone
// preview shows what phones will.
function loadPhoneCopies(clips) {
  for (const c of clips || []) {
    const id = c.effect === "picture" ? c.picture : null;
    if (!id || !phoneCopies.has(id) || phoneAsked.has(id)) continue;
    phoneAsked.add(id);
    api(`api/pictures/${encodeURIComponent(id)}/phone`)
      .then((phone) => keepPhoneCopy(id, getPicture(id)?.name || "", phone))
      .then(() => { phoneShown = { time: NaN }; drawPhoneTile(); })
      .catch(() => {});
  }
}

async function loadPictures() {
  try {
    const list = await api("api/pictures");
    for (const p of list) if (p.phone) phoneCopies.add(p.id);
    await Promise.all(list.map(async (p) => {
      if (getPicture(p.id)) return;
      try { keepPicture(p.id, await api(`api/pictures/${encodeURIComponent(p.id)}`)); } catch { /* shown as missing */ }
    }));
    for (const { id } of pictureList()) if (!list.some((p) => p.id === id)) forgetPicture(id);
  } catch (e) { status(`Couldn't load your pictures: ${e.message}`, true, "pictures"); }
  picturesLoaded = true;
  if (!$("view-pictures").hidden) renderPicturesPage();
  // A show opened while they loaded may be showing a Picture effect's picker: draw it again.
  if (!$("view-editor").hidden) renderInspector();
}

// The Picture effect's picture: a list of yours, with a note when there are none yet.
function picturePicker(value) {
  const list = pictureList();
  const name = (id) => (!id ? (list.length ? "Pick a picture" : "None yet: add one under Library → Pictures")
    : getPicture(id)?.name || (picturesLoaded ? "A picture that's been deleted" : "Loading pictures…"));
  return folderChoice("pictures", () => pictureList().map((p) => ({ key: p.id, name: p.name })), value, name,
    { title: "Pick a picture", what: "Picture" });
}

// A button standing in for a <select> of a Library list's items: it shows the choice, opens
// pickInFolders, and like a select has a value and fires input and change when it changes.
function folderChoice(kind, items, value, nameOf, { title, what }) {
  let b;
  const show = () => {
    const fresh = pickerButton(nameOf(b.value), open, what);
    b.replaceChildren(...fresh.childNodes);
    b.setAttribute("aria-label", fresh.getAttribute("aria-label"));
  };
  const open = () => pickInFolders(kind, items(), { title, current: b.value, onPick: (key) => {
    b.value = key;
    show();
    b.dispatchEvent(new Event("input"));
    b.dispatchEvent(new Event("change"));
  } });
  b = pickerButton("", open, what);
  b.type = "button";
  b.value = value || "";
  show();
  return b;
}

// A picture's first frame, drawn big enough to see, dot for dot.
function pictureThumb(pic) {
  const c = document.createElement("canvas");
  c.className = "picture-thumb";
  c.width = pic.w;
  c.height = pic.h;
  c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(pic.frames[0]), pic.w, pic.h), 0, 0);
  return c;
}

function renderPicturesPage() {
  const box = $("pictures-list");
  const list = pictureList();
  if (!list.length) {
    box.innerHTML = `<p class="hint">None yet. Press <b>+ Add a picture</b> and pick a picture or an animated GIF.</p>`;
    libraryFolderButtons();
    return;
  }
  box.setAttribute("role", "list");
  box.setAttribute("aria-label", "Your pictures");
  box.replaceChildren(...list.map(({ id }) => {
    const pic = getPicture(id);
    const secs = pic.total / 1000;
    const detail = `${pic.w} × ${pic.h}${pic.frames.length > 1 ? ` · ${pic.frames.length} frames, ${secs.toFixed(secs < 10 ? 1 : 0)} s` : ""}`
      + (phoneCopies.has(id) ? " · sharp on phones" : "");
    return itemRow({
      picture: pictureThumb(pic), name: pic.name, label: "picture", key: id, detail,
      edit: () => renamePicture(id),
      extra: [button("Delete…", () => deletePicture(id), "ghost danger")],
    });
  }));
  // Edit… on a picture renames it: there's nothing else to change.
  for (const b of box.querySelectorAll(".show-actions .primary")) b.textContent = "Rename…";
  foldLibraryList("pictures", box);
  libraryFolderButtons();
}

async function renamePicture(id) {
  const pic = getPicture(id);
  const name = await askText("Rename the picture", { value: pic.name, max: 60 });
  if (!name || name === pic.name) return;
  try {
    await api(`api/pictures/${encodeURIComponent(id)}/rename`, { method: "POST", json: { name } });
    pic.name = name;
    renderPicturesPage();
  } catch (e) { status(`Couldn't rename the picture: ${e.message}`, true, "pictures"); }
}

async function deletePicture(id) {
  const pic = getPicture(id);
  if (!(await askYes(`Delete the picture ${pic.name}? Picture effects using it show their background instead.`, { yes: "Delete", danger: true }))) return;
  try {
    await api(`api/pictures/${encodeURIComponent(id)}`, { method: "DELETE" });
    forgetPicture(id);
    if (folderOf(foldersOf("pictures"), id)) saveFolders("pictures", moveItems(foldersOf("pictures"), [id], ""), "Folders kept");
    renderPicturesPage();
    keepShowsReady();
  } catch (e) { status(`Couldn't delete the picture: ${e.message}`, true, "pictures"); }
}

// A file's frames: a GIF through our own reader (so animations work in every browser), anything else
// through the browser as one frame.
async function readPictureFile(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return decodeGif(bytes);
  const img = await createImageBitmap(new Blob([bytes], { type: file.type }));
  // Shrunk by the browser first if it's big, then averaged down to size in shrinkPicture.
  const scale = Math.min(1, 512 / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale)), h = Math.max(1, Math.round(img.height * scale));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  return { w, h, frames: [ctx.getImageData(0, 0, w, h).data], delays: [1000] };
}

async function addPictures(files) {
  const note = $("picture-progress");
  const added = [];
  for (const file of files) {
    note.textContent = `Adding ${file.name}…`;
    try {
      const decoded = await readPictureFile(file);
      const pic = shrinkPicture(decoded);
      const name = file.name.replace(/\.[^.]+$/, "").slice(0, 60) || "Picture";
      // A sharper copy for visitors' phones goes with it; if it can't be made, the picture still is.
      const phone = await makePhoneCopy(decoded).catch(() => null);
      const saved = { name, w: pic.w, h: pic.h, frames: pic.frames.map(toBase64), delays: pic.delays, ...(phone ? { phone } : {}) };
      const { id } = await api("api/pictures", { method: "POST", json: saved });
      keepPicture(id, saved);
      if (phone) { phoneCopies.add(id); phoneAsked.add(id); keepPhoneCopy(id, name, phone).catch(() => {}); }
      added.push(id);
    } catch (e) {
      status(`Couldn't add ${file.name}: ${e.message}`, true, "pictures");
    }
  }
  note.textContent = "";
  if (added.length) {
    const at = folderAt("pictures");
    if (at && folderLoaded.pictures) saveFolders("pictures", moveItems(foldersOf("pictures"), added, at), null);
    status(`Added ${added.length === 1 ? getPicture(added[0]).name : `${added.length} pictures`}`, "saved", "pictures");
  }
  renderPicturesPage();
}

// Library → Faces: the Singing face's characters, the built-in ones and yours, made in the face maker
// from a recipe (faces.js draws both). Yours load at start-up with the pictures, as effects can't wait.
let facesLoaded = false;
async function loadFaces() {
  try {
    const list = await api("api/faces");
    for (const { id } of faceList()) if (!list.some((f) => f.id === id)) forgetFace(id);
    for (const f of list) keepFace(f.id, f);
  } catch (e) { status(`Couldn't load your faces: ${e.message}`, true, "faces"); }
  facesLoaded = true;
  if (!$("view-faces").hidden) renderFacesPage();
  if (!$("view-editor").hidden) renderInspector();
}

const faceName = (c) => (isBuiltIn(c) ? builtInName(c) : getFace(c)?.name || (facesLoaded ? "A face that's been deleted" : "Loading faces…"));

// The Singing face's Character: the built-in faces, then yours.
// Your faces in your folders from Library → Faces, and the built-in ones (in no folder) with them.
function facePicker(value) {
  const name = (id) => (isBuiltIn(id) ? builtInName(id) : getFace(id)?.name || faceName(id));
  return folderChoice("faces", () => [...faceList().map((f) => ({ key: f.id, name: f.name })),
    ...CHARACTERS.map((c) => ({ key: c, name: builtInName(c), hint: "Built in" }))], value, name,
  { title: "Pick a face", what: "Character" });
}

// A face drawn into a canvas, dot for dot, on black: a character, or a recipe (the face maker's).
function paintFace(canvas, who, face = {}) {
  const { width: w, height: h } = canvas;
  const img = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x + 0.5) / w, v = (y + 0.5) / h;
    const c = (typeof who === "string" ? faceColour(who, u, v, face) : recipeColour(who, u, v, face)) || [0, 0, 0];
    const o = (y * w + x) * 4;
    img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
  }
  canvas.getContext("2d").putImageData(img, 0, 0);
}
function faceThumb(who) {
  const c = Object.assign(document.createElement("canvas"), { className: "picture-thumb", width: 42, height: Math.round(42 / FACE_ASPECT) });
  paintFace(c, who, { mouth: 0.5 });
  return c;
}
const partName = (s) => builtInName(String(s));
const faceDetail = (r) => [`${partName(r.head.shape)} head`, `${r.eyes.style} eyes`,
  ...(r.top.style !== "none" ? [r.top.style] : []), ...Object.keys(r.extras)].join(" · ");

function renderFacesPage() {
  const box = $("faces-list");
  const mine = faceList();
  if (!mine.length) {
    box.removeAttribute("role");
    box.innerHTML = `<p class="hint">None of your own yet. Press <b>+ New face</b>, or <b>Duplicate</b> one of the built-in faces below to start from it.</p>`;
  } else {
    box.setAttribute("role", "list");
    box.setAttribute("aria-label", "Your faces");
    box.replaceChildren(...mine.map(({ id, name }) => itemRow({
      picture: faceThumb(id), name, label: "face", key: id, detail: faceDetail(getFace(id).recipe),
      edit: () => openFaceMaker(id),
      extra: [button("Duplicate", () => openFaceMaker(null, id)), button("Delete…", () => deleteFace(id), "ghost danger")],
    })));
    foldLibraryList("faces", box);
  }
  libraryFolderButtons();
  const built = $("faces-builtin");
  built.setAttribute("role", "list");
  built.setAttribute("aria-label", "Built-in faces");
  built.replaceChildren(...CHARACTERS.map((c) => {
    const row = itemRow({ picture: faceThumb(c), name: builtInName(c), label: "face", detail: "Built in", edit: () => openFaceMaker(null, c) });
    const b = row.querySelector(".show-actions .primary");
    b.textContent = "Duplicate";
    b.setAttribute("aria-label", `Duplicate the ${builtInName(c)} face to make your own`);
    return row;
  }));
}

async function deleteFace(id) {
  const face = getFace(id);
  if (!(await askYes(`Delete the face ${face.name}? Singing faces using it show a snowman instead.`, { yes: "Delete", danger: true }))) return;
  try {
    await api(`api/faces/${encodeURIComponent(id)}`, { method: "DELETE" });
    forgetFace(id);
    if (folderOf(foldersOf("faces"), id)) saveFolders("faces", moveItems(foldersOf("faces"), [id], ""), "Folders kept");
    renderFacesPage();
    rebakeShowsFor(null, (show) => usesOwnFace(show, id));
  } catch (e) { status(`Couldn't delete the face: ${e.message}`, true, "faces"); }
}

// Whether a show's Singing faces use face `id`.
const usesOwnFace = (show, id) => !!show?.tracks?.some((t) => t.clips?.some((c) => c.effect === "singingface" && c.character === id));

// The face maker: a face from parts, with a preview that sings. `id` is one of yours to change; otherwise
// a new face, starting from `from` (a built-in, or one of yours) or a plain one.
const TRIMMED = ["top hat", "santa hat", "witch hat", "elf hat", "bobble hat", "cat ears", "bear ears"];
const EXTRA_COLOURS = { beard: "#f4f8ff", moustache: "#f4f8ff", whiskers: "#dddddd", "pointy ears": "#f5c8a8", baubles: "#d0202a",
  scarf: "#d0202a", "bow tie": "#d0202a" };
function openFaceMaker(id, from = null) {
  const own = id ? getFace(id) : null;
  const recipe = cleanRecipe(own ? own.recipe : recipeOf(from || ""));
  let name = own ? own.name : from ? `My ${faceName(from).toLowerCase()}` : "My face";
  const w = editWindow(own ? `Edit face: ${own.name}` : "New face");
  w.dlg.classList.add("face-dialog");

  // The preview: big and smooth, and as a phone shows it (dot for dot), singing "ah", "oo", "ee" and "mm".
  const big = Object.assign(document.createElement("canvas"), { className: "face-preview", width: 150, height: 200 });
  const small = Object.assign(document.createElement("canvas"), { className: "face-preview dots", width: 27, height: 36 });
  big.setAttribute("aria-label", "Preview");
  const looks = document.createElement("div");
  looks.className = "face-looks";
  const sideLabel = Object.assign(document.createElement("span"), { className: "hint", textContent: "As on a phone" });
  const smallBox = document.createElement("div");
  smallBox.append(small, sideLabel);
  looks.append(big, smallBox);
  let raf = 0, last = -1;
  const sing = (now) => {
    const t = now / 1000, k = Math.floor(t * 3), shape = "aoem"[k % 4];
    const key = `${k}-${blinkAt(t) > 0.5}`;
    if (key !== last) {
      last = key;
      const face = { mouth: shape === "m" ? 0 : 0.5 + 0.5 * Math.abs(Math.sin(t * 3)), shape, blink: blinkAt(t), look: [0, -1, 0, 1][Math.floor(t / 2) % 4] };
      paintFace(big, recipe, face);
      paintFace(small, recipe, face);
    }
    raf = requestAnimationFrame(sing);
  };
  const redraw = () => { last = -1; };
  raf = requestAnimationFrame(sing);
  w.dlg.addEventListener("close", () => cancelAnimationFrame(raf));

  const form = document.createElement("div");
  form.className = "face-form";
  const nameIn = Object.assign(document.createElement("input"), { value: name, maxLength: 60, className: "face-name" });
  nameIn.setAttribute("aria-label", "Name");
  nameIn.addEventListener("input", () => { name = nameIn.value; });
  const colourIn = (get, set, label) => {
    const c = Object.assign(document.createElement("input"), { type: "color", value: get(), title: label });
    c.setAttribute("aria-label", label);
    c.addEventListener("input", () => { set(c.value); redraw(); });
    return c;
  };
  const row = (label, ...kids) => {
    const l = document.createElement("label");
    l.className = "face-row";
    const b = document.createElement("span");
    b.textContent = label;
    l.append(b, ...kids);
    return l;
  };
  // A part chosen from its list, with its colour (hidden when the part has none).
  const partRow = (label, obj, key, list, colours = []) => {
    const sel = document.createElement("select");
    for (const o of list) sel.add(new Option(partName(o), o, false, o === obj[key]));
    const ins = colours.map(([k, l]) => colourIn(() => obj[k], (v) => { obj[k] = v; }, `${label}: ${l}`));
    const show = () => ins.forEach((c, i) => { c.hidden = obj[key] === "none" || (i === 1 && !TRIMMED.includes(obj[key])); });
    sel.addEventListener("change", () => { obj[key] = sel.value; show(); redraw(); });
    sel.setAttribute("aria-label", label);
    show();
    return row(label, sel, ...ins);
  };
  const cheeks = Object.assign(document.createElement("input"), { type: "checkbox", checked: !!recipe.cheeks });
  const cheekColour = colourIn(() => recipe.cheeks || "#f07090", (v) => { recipe.cheeks = v; cheeks.checked = true; }, "Cheeks colour");
  cheeks.addEventListener("change", () => { recipe.cheeks = cheeks.checked ? cheekColour.value : ""; redraw(); });
  const extras = document.createElement("div");
  extras.className = "face-extras";
  for (const e of RECIPE_PARTS.extras) {
    const tick = Object.assign(document.createElement("input"), { type: "checkbox", checked: e in recipe.extras });
    const col = colourIn(() => recipe.extras[e] || EXTRA_COLOURS[e], (v) => { recipe.extras[e] = v; tick.checked = true; }, `${partName(e)} colour`);
    tick.addEventListener("change", () => { if (tick.checked) recipe.extras[e] = col.value; else delete recipe.extras[e]; redraw(); });
    const l = document.createElement("label");
    l.className = "face-extra";
    l.append(tick, ` ${partName(e)} `, col);
    extras.append(l);
  }
  form.append(row("Name", nameIn),
    partRow("Head", recipe.head, "shape", RECIPE_PARTS.head, [["colour", "colour"]]),
    partRow("Face patch", recipe.head, "patch", RECIPE_PARTS.patch, [["patchColour", "colour"]]),
    partRow("Eyes", recipe.eyes, "style", RECIPE_PARTS.eyes, [["colour", "colour"]]),
    partRow("Nose", recipe.nose, "style", RECIPE_PARTS.nose, [["colour", "colour"]]),
    partRow("Mouth", recipe.mouth, "style", RECIPE_PARTS.mouth, [["colour", "colour"]]),
    row("Cheeks", cheeks, cheekColour),
    partRow("On top", recipe.top, "style", RECIPE_PARTS.top, [["colour", "colour"], ["colour2", "second colour"]]),
    row("Extras", extras));
  const layout = document.createElement("div");
  layout.className = "face-maker";
  layout.append(looks, form);
  w.body.append(layout);

  const save = button(own ? "Save" : "Add face", async () => {
    const n = name.trim();
    if (!n) { status("Give the face a name", "hint"); nameIn.focus(); return; }
    const body = { name: n, recipe: cleanRecipe(recipe) };
    save.disabled = true;
    try {
      if (own) {
        await api(`api/faces/${encodeURIComponent(id)}`, { method: "PUT", json: body });
        keepFace(id, body);
        // Shows singing with it play the new look from automations and playlists straight away.
        rebakeShowsFor(null, (show) => usesOwnFace(show, id));
      } else {
        const { id: made } = await api("api/faces", { method: "POST", json: body });
        keepFace(made, body);
        if (from && !isBuiltIn(from)) placeBeside("faces", from, made); else placeNew("faces", made);
      }
      w.dlg.close();
      renderFacesPage();
      if (!$("view-editor").hidden) renderInspector();
      status(own ? `Saved ${n}` : `Added ${n}`, "saved", "faces");
    } catch (e) {
      save.disabled = false;
      status(`Couldn't save the face: ${e.message}`, true, "faces");
    }
  }, "primary");
  const spacer = Object.assign(document.createElement("span"), { className: "spacer" });
  if (own) w.foot.append(button("Delete…", async () => { w.dlg.close(); await deleteFace(id); }, "ghost danger"));
  w.foot.append(spacer, button("Cancel", () => w.dlg.close()), save);
  w.dlg.showModal();
  nameIn.focus();
  nameIn.select();
}

// Library → Samples: short sounds for the Music editor's layers, in their own folder ---------------
let samplePlayer = null, samplePlaying = null;
function stopSample() {
  samplePlayer?.pause();
  samplePlaying = null;
  for (const b of document.querySelectorAll("#samples-list [data-play]")) b.textContent = "▶";
}

// Folders you go into (folders.js), the same in every Library list. Each list draws its rows as
// usual, each marked with data-folder-key; folderize() then keeps only what's in the open folder,
// with the path to it and its folders first, and gives every row Move to… and dragging. While finding,
// every match shows, each saying which folder it's in.
const FOLDER_LISTS = {
  songs: { noun: "song", many: "songs", top: "Songs", redraw: () => drawSongRows(),
    stopFinding: () => { $("song-filter").value = ""; prefs.set("songShow", "all"); } },
  samples: { noun: "sample", many: "samples", top: "Samples", redraw: () => drawSamples() },
  shows: { noun: "show", many: "shows", top: "Shows", newButton: "[data-show-new]", redraw: () => showListCache && renderShowLists(showListCache),
    stopFinding: () => prefs.set("showSeason", "all") },
  scenes: { noun: "scene", many: "scenes", top: "Scenes", newButton: "[data-scene-new]", redraw: () => sceneEd.drawLists?.() },
  playlists: { noun: "playlist", many: "playlists", top: "Playlists", newButton: "[data-playlist-new]", redraw: () => renderPlaylistLists() },
  palettes: { noun: "palette", many: "palettes", top: "Palettes", newButton: "#btn-new-palette", redraw: () => renderPalettes() },
  presets: { noun: "preset", many: "presets", top: "Presets", newButton: "#btn-new-preset", redraw: () => renderPresetsTab() },
  pictures: { noun: "picture", many: "pictures", top: "Pictures", newButton: "#btn-add-picture", redraw: () => renderPicturesPage() },
  faces: { noun: "face", many: "faces", top: "Faces", newButton: "#btn-new-face", redraw: () => renderFacesPage() },
};
const folderData = Object.fromEntries(Object.keys(FOLDER_LISTS).map((k) => [k, []]));
const folderLoaded = {}, folderSaving = {}, folderChains = {};
const foldersOf = (kind) => folderData[kind] || [];

// Read from the server: songs and samples keep {source, path}, the rest keys. A save on its way wins
// over what was read before it; a failed read keeps folders from being saved over.
function foldersRead(kind, saved) {
  if (folderSaving[kind]) return;
  folderLoaded[kind] = Array.isArray(saved);
  if (!folderLoaded[kind]) return;
  folderData[kind] = kind === "songs" || kind === "samples" ? fromSongFolders(saved) : saved;
}

async function loadLibraryFolders() {
  try {
    const all = await api("api/library-folders");
    for (const k of LIBRARY_KINDS) foldersRead(k, all[k] || []);
  } catch { for (const k of LIBRARY_KINDS) folderLoaded[k] = false; }
  redrawLibraryLists();
}

function redrawLibraryLists() {
  for (const k of LIBRARY_KINDS) FOLDER_LISTS[k].redraw();
}

// Saves go one after another, each showing at once; a failed one reads the folders back afresh.
function saveFolders(kind, next, what) {
  if (!folderLoaded[kind]) { status("Couldn't load your folders, so they can't be changed just now. Try again in a moment", true, "folders"); return false; }
  folderData[kind] = next;
  folderSaving[kind] = (folderSaving[kind] || 0) + 1;
  FOLDER_LISTS[kind].redraw();
  const send = kind === "songs" ? () => api("api/song-folders", { method: "PUT", json: toSongFolders(next) })
    : kind === "samples" ? () => api("api/sample-folders", { method: "PUT", json: toSongFolders(next) })
      : () => api("api/library-folders", { method: "PUT", json: { kind, folders: next } });
  folderChains[kind] = (folderChains[kind] || Promise.resolve()).then(async () => {
    try {
      await send();
      if (what) status(what, "saved", "folders");
    } catch (e) {
      status(`Couldn't save the folders: ${e.message}`, true, "folders");
      folderSaving[kind]--;
      try {
        const back = kind === "songs" ? await api("api/song-folders") : kind === "samples" ? await api("api/sample-folders")
          : (await api("api/library-folders"))[kind];
        foldersRead(kind, back);
      } catch { folderLoaded[kind] = false; }
      folderSaving[kind]++;
      FOLDER_LISTS[kind].redraw();
    } finally { folderSaving[kind]--; }
  });
  return true;
}

// The folder open in each list ("" for the top), remembered across visits.
function folderAt(kind) {
  const id = prefs.get(`folderAt.${kind}`, "");
  return id && foldersOf(kind).some((f) => f.id === id) ? id : "";
}
function goFolder(kind, id, { push = true } = {}) {
  prefs.set(`folderAt.${kind}`, id || "");
  // Each folder you go into is a step Back takes you out of.
  if (push && shownPage === kind) {
    try { history.pushState({ page: kind, n: (shownN += 1), folder: id || "" }, "", `#${kind}`); } catch { /* still works */ }
  }
  FOLDER_LISTS[kind].redraw();
  $(`view-${kind}`)?.scrollIntoView?.({ block: "start" });
}

// Something new made while a folder is open goes in it.
function placeNew(kind, key) {
  const at = folderAt(kind);
  if (at && key && folderLoaded[kind]) saveFolders(kind, moveItems(foldersOf(kind), [key], at), null);
}

// A copy goes in the same folder as what it's a copy of.
function placeBeside(kind, from, key) {
  const id = folderOf(foldersOf(kind), from);
  if (id && key && folderLoaded[kind]) saveFolders(kind, moveItems(foldersOf(kind), [key], id), null);
}

function askFolderName(title, current, place, folders, except = null) {
  return askText(title, { value: current, max: 60, yes: current ? "Rename" : "Make folder",
    check: (v) => nameProblem(folders, v, place, except) });
}

async function newFolder(kind, thenMove = null) {
  const at = folderAt(kind), folders = foldersOf(kind);
  const name = await askFolderName("New folder", "", at, folders);
  if (name === null) return;
  const made = addFolder(folders, name, at);
  saveFolders(kind, thenMove ? moveItems(made.folders, [thenMove], made.id) : made.folders,
    thenMove ? `Moved into ${name}` : `Folder ${name} made`);
}

// The "+ New folder" button beside each list's "+ New …" one.
function libraryFolderButtons() {
  for (const [kind, lib] of Object.entries(FOLDER_LISTS)) {
    if (!lib.newButton) continue;
    for (const nb of document.querySelectorAll(lib.newButton)) {
      if (nb.nextElementSibling?.dataset.libFolder === kind) continue;
      const b = button("+ New folder", () => newFolder(kind));
      b.type = "button";
      b.dataset.libFolder = kind;
      nb.after(" ", b);
    }
  }
  for (const b of document.querySelectorAll("[data-lib-folder]")) {
    const kind = b.dataset.libFolder;
    b.disabled = !folderLoaded[kind];
    b.title = `A folder to sort your ${FOLDER_LISTS[kind].many} into, inside the one you're in; nothing moves on disk`;
  }
}

const DRAG_ITEM = "application/x-haliday-item", DRAG_FOLDER = "application/x-haliday-folder";
let dragging = null; // {kind, key} or {kind, folder}

// Something dragged lands on a folder (or a part of the path): it moves there.
function folderDrop(el, kind, to) {
  el.addEventListener("dragover", (e) => {
    if (!dragging || dragging.kind !== kind) return;
    if (dragging.folder && (dragging.folder === to || moveProblem(foldersOf(kind), dragging.folder, to))) return;
    e.preventDefault();
    el.classList.add("drop-here");
  });
  el.addEventListener("dragleave", () => el.classList.remove("drop-here"));
  el.addEventListener("drop", (e) => {
    e.preventDefault();
    el.classList.remove("drop-here");
    if (!dragging || dragging.kind !== kind) return;
    moveInto(kind, dragging, to);
    dragging = null;
  });
}

function moveInto(kind, what, to) {
  const folders = foldersOf(kind), where = to ? folders.find((f) => f.id === to)?.name : "the top";
  if (what.folder) {
    const problem = moveProblem(folders, what.folder, to);
    if (problem) { status(problem, "hint", "folders"); return; }
    saveFolders(kind, moveFolder(folders, what.folder, to), `Moved the folder to ${where}`);
  } else {
    saveFolders(kind, moveItems(folders, [what.key], to), `Moved ${what.name || "it"} to ${where}`);
  }
}

// Pick one of a Library list's items in a window you go into folders in, like the Library page,
// with Find across every folder. Opens in the folder the current choice is in. An item's own `hint`
// (such as "Built in") shows under its name.
function pickInFolders(kind, items, { title, current = "", onPick }) {
  const lib = FOLDER_LISTS[kind], folders = foldersOf(kind);
  let at = folderOf(folders, current);
  const w = editWindow(title);
  w.dlg.classList.add("folder-pick");
  const find = Object.assign(document.createElement("input"), { type: "search", placeholder: `Find a ${lib.noun}` });
  find.setAttribute("aria-label", `Find a ${lib.noun}`);
  const path = Object.assign(document.createElement("nav"), { className: "folder-path" });
  path.setAttribute("aria-label", "Where you are");
  const list = Object.assign(document.createElement("div"), { className: "move-list pick-list" });
  const row = (onclick, mark, name, hint, cls = "") => {
    const b = button("", onclick, `move-choice ${cls}`.trim());
    b.append(mark, Object.assign(document.createElement("span"), { className: "pick-text" }));
    b.lastChild.append(Object.assign(document.createElement("b"), { textContent: name }),
      ...(hint ? [Object.assign(document.createElement("span"), { className: "hint", textContent: hint })] : []));
    return b;
  };
  const draw = () => {
    const v = pickerView(folders, items, at, find.value);
    const finding = !!find.value.trim();
    path.hidden = finding;
    path.replaceChildren(...[{ id: "", name: lib.top }, ...v.path].flatMap((f, i, all) => {
      const last = i === all.length - 1;
      const part = last ? Object.assign(document.createElement("b"), { textContent: f.name })
        : button(f.name, () => { at = f.id; draw(); }, "ghost path-part");
      return i ? [Object.assign(document.createElement("span"), { className: "hint", textContent: " › " }), part] : [part];
    }));
    list.replaceChildren(
      ...v.folders.map(({ folder, count }) => row(() => { at = folder.id; draw(); list.firstElementChild?.focus(); },
        Object.assign(document.createElement("span"), { className: "folder-mark small", ariaHidden: "true" }),
        folder.name, `${plural(count, lib.noun, lib.many)} ›`, "pick-folder")),
      ...v.items.map((it) => {
        const b = row(() => { w.dlg.close(); if (it.key !== current) onPick(it.key); },
          Object.assign(document.createElement("span"), { className: "pick-dot", ariaHidden: "true" }),
          it.name, [it.hint || "", finding && it.where ? `in ${it.where}` : "", it.key === current ? "chosen now" : ""].filter(Boolean).join(" · "));
        if (it.key === current) b.classList.add("current");
        return b;
      }));
    if (!list.children.length) {
      list.append(Object.assign(document.createElement("p"), { className: "hint",
        textContent: finding ? `No ${lib.many} match.` : items.length ? "Nothing in this folder." : `No ${lib.many} yet.` }));
    }
  };
  find.addEventListener("input", draw);
  w.body.append(find, path, list);
  w.foot.append(Object.assign(document.createElement("span"), { className: "spacer" }), button("Cancel", () => w.dlg.close()));
  draw();
  w.dlg.showModal();
  (list.querySelector(".current") || list.querySelector("button"))?.focus();
}

// Move to…: every folder in the list, indented, with where it is now marked.
function moveToWindow(kind, what) {
  const folders = foldersOf(kind), lib = FOLDER_LISTS[kind];
  const here = what.folder ? (folders.find((f) => f.id === what.folder)?.parent || "") : folderOf(folders, what.key);
  const blocked = what.folder ? within(folders, what.folder) : new Set();
  const w = editWindow(`Move ${what.name} to`);
  const list = document.createElement("div");
  list.className = "move-list";
  const choice = (label, to, depth = 0) => {
    const b = button("", () => { w.dlg.close(); moveInto(kind, what, to); }, "move-choice");
    b.style.paddingLeft = `${12 + depth * 18}px`;
    b.append(Object.assign(document.createElement("span"), { className: to ? "folder-mark small" : "folder-mark small top" }),
      Object.assign(document.createElement("span"), { textContent: label }));
    if (to === here) { b.disabled = true; b.append(Object.assign(document.createElement("span"), { className: "hint", textContent: " (it's here)" })); }
    else if (to && blocked.has(to)) b.disabled = true;
    list.append(b);
  };
  choice(`${lib.top}, in no folder`, "");
  for (const { folder, depth } of flatTree(folders)) choice(folder.name, folder.id, depth + 1);
  const make = what.folder ? null : button("+ New folder…", () => { w.dlg.close(); newFolder(kind, what.key); }, "ghost");
  if (make) make.title = "A new folder in the one you're in, with this moved into it";
  w.body.append(list);
  w.foot.append(...(make ? [make] : []), Object.assign(document.createElement("span"), { className: "spacer" }), button("Cancel", () => w.dlg.close()));
  w.dlg.showModal();
  list.querySelector("button:not(:disabled)")?.focus();
}

function folderRow(kind, f, keys) {
  const lib = FOLDER_LISTS[kind], folders = foldersOf(kind);
  const row = document.createElement("div");
  row.className = "show-row folder-row";
  row.setAttribute("role", "listitem");
  const open = button("", () => goFolder(kind, f.id), "folder-open");
  const { folders: subs, items } = countIn(folders, f.id, keys);
  const count = [items ? plural(items, lib.noun, lib.many) : "", subs ? plural(subs, "folder") : ""].filter(Boolean).join(" · ") || "Empty";
  open.append(Object.assign(document.createElement("span"), { className: "folder-mark", ariaHidden: "true" }),
    Object.assign(document.createElement("span"), { className: "folder-text" }));
  open.lastChild.append(Object.assign(document.createElement("b"), { className: "show-name", textContent: f.name }),
    Object.assign(document.createElement("span"), { className: "hint", textContent: count }));
  open.setAttribute("aria-label", `Open the folder ${f.name}: ${count}`);
  const ren = button("Rename…", async () => {
    const name = await askFolderName("Rename the folder", f.name, f.parent || "", folders, f.id);
    if (name !== null && name !== f.name) saveFolders(kind, renameFolder(folders, f.id, name), "Folder renamed");
  }, "ghost");
  const mv = button("Move to…", () => moveToWindow(kind, { folder: f.id, name: f.name }), "ghost");
  const del = button("Delete…", async () => {
    const up = f.parent ? folders.find((x) => x.id === f.parent)?.name : null;
    if (!(await askYes(`Delete the folder ${f.name}? Nothing in it is deleted: it moves up to ${up ? `the folder ${up}` : `the top of ${lib.top}`}.`, { yes: "Delete", danger: true }))) return;
    saveFolders(kind, deleteFolder(folders, f.id), `Folder ${f.name} deleted`);
  }, "ghost danger");
  const actions = document.createElement("div");
  actions.className = "group show-actions";
  actions.append(Object.assign(document.createElement("span"), { className: "folder-chev", ariaHidden: "true", textContent: "›" }),
    moreMenu(`More for the folder ${f.name}`, ren, mv, del));
  row.append(open, actions);
  row.addEventListener("click", (e) => { if (!e.target.closest("button, .row-menu")) goFolder(kind, f.id); });
  row.draggable = true;
  row.addEventListener("dragstart", (e) => { dragging = { kind, folder: f.id, name: f.name }; e.dataTransfer.setData(DRAG_FOLDER, f.id); });
  row.addEventListener("dragend", () => { dragging = null; });
  folderDrop(row, kind, f.id);
  return row;
}

// The path to the open folder: the list's name, then each folder down to this one.
function folderPath(kind, at) {
  const nav = document.createElement("nav");
  nav.className = "folder-path";
  nav.setAttribute("aria-label", "Folder");
  const step = (label, id) => {
    const b = button(label, () => goFolder(kind, id), "link-button");
    folderDrop(b, kind, id);
    return b;
  };
  nav.append(step(FOLDER_LISTS[kind].top, ""));
  const path = pathTo(foldersOf(kind), at);
  path.forEach((f, k) => {
    nav.append(Object.assign(document.createElement("span"), { className: "hint", ariaHidden: "true", textContent: "›" }));
    nav.append(k === path.length - 1 ? Object.assign(document.createElement("b"), { textContent: f.name }) : step(f.name, f.id));
  });
  return nav;
}

// The Library's own lists mark their rows their own way (data-show-id and so on).
const LIB_KEY = { shows: (r) => r.dataset.showId, scenes: (r) => r.dataset.sceneId, playlists: (r) => r.dataset.playlistId,
  palettes: (r) => r.dataset.key, presets: (r) => r.dataset.key, pictures: (r) => r.dataset.key,
  faces: (r) => r.dataset.key };
function foldLibraryList(kind, box, { finding = false } = {}) {
  for (const r of box.querySelectorAll(".show-row")) {
    const k = LIB_KEY[kind](r);
    if (k) r.dataset.folderKey = k;
  }
  folderize(kind, box, { finding });
}

// box: the list's own box, drawn; rows marked data-folder-key. finding: every match shows, flat.
function folderize(kind, box, { finding = false } = {}) {
  const lib = FOLDER_LISTS[kind], folders = foldersOf(kind), loaded = folderLoaded[kind];
  const rows = [...box.querySelectorAll("[data-folder-key]")];
  const keys = rows.map((r) => r.dataset.folderKey);
  for (const row of rows) {
    const key = row.dataset.folderKey, name = row.querySelector(".show-name")?.textContent || key;
    const actions = row.querySelector(".show-actions");
    if (loaded && actions) {
      const mv = button("Move to…", () => moveToWindow(kind, { key, name }), "ghost");
      mv.setAttribute("aria-label", `Move ${name} to a folder`);
      addToMore(actions, mv);
    }
    if (loaded && !finding) {
      row.draggable = true;
      row.addEventListener("dragstart", (e) => {
        if (e.target !== row) return;
        dragging = { kind, key, name };
        e.dataTransfer.setData(DRAG_ITEM, key);
      });
      row.addEventListener("dragend", () => { dragging = null; });
    }
  }
  if (!loaded || (!folders.length && !folderAt(kind))) return;
  if (finding) {
    for (const row of rows) {
      const id = folderOf(folders, row.dataset.folderKey);
      if (!id) continue;
      const go = button(`in ${pathText(folders, row.dataset.folderKey)}`, () => { lib.stopFinding?.(); goFolder(kind, id); }, "link-button folder-where");
      go.title = "Go to this folder";
      row.querySelector(".show-main")?.append(go);
    }
    return;
  }
  const at = folderAt(kind);
  for (const row of rows) if (folderOf(folders, row.dataset.folderKey) !== at) row.remove();
  // Lists inside the box (a preset's effect, say) left empty go, with their headings.
  for (const list of box.querySelectorAll(".show-list")) {
    if (list.children.length || list === box) continue;
    const h = list.previousElementSibling;
    if (h?.matches("h3.item-group")) h.remove();
    list.remove();
  }
  for (const p of box.querySelectorAll(":scope > p.hint")) p.remove();
  const subs = childrenOf(folders, at);
  const head = [];
  if (at) head.push(folderPath(kind, at));
  if (subs.length) {
    const list = document.createElement("div");
    list.className = "show-list folder-list";
    list.setAttribute("role", "list");
    list.setAttribute("aria-label", "Folders");
    list.append(...subs.map((f) => folderRow(kind, f, keys)));
    head.push(list);
  }
  const left = rows.some((r) => r.isConnected);
  if (!left && at) {
    head.push(Object.assign(document.createElement("p"), { className: "hint",
      textContent: subs.length ? "" : `Nothing in here yet. Use ⋯ → Move to… on a ${lib.noun}, or drag one onto this folder's name above.` }));
  }
  if (head.length) box.removeAttribute("role");
  box.prepend(...head);
}

let samplesShown = [];

async function renderSamplesPage() {
  let samples;
  try {
    let saved;
    [samples, saved] = await Promise.all([api("api/samples"), api("api/sample-folders").catch(() => null)]);
    foldersRead("samples", saved);
  } catch (e) { status(`Couldn't list your samples: ${e.message}`, true, "samples"); return; }
  samplesShown = samples;
  drawSamples();
}

function drawSamples() {
  const box = $("samples-list"), samples = samplesShown;
  $("btn-new-sample-folder").disabled = !folderLoaded.samples;
  if (!samples.length && !foldersOf("samples").length) {
    box.innerHTML = `<p class="hint">No samples yet. Press <b>+ Add a sample</b>, or make one from a song in the Music editor.</p>`;
    return;
  }
  const list = document.createElement("div");
  list.className = "show-list";
  list.setAttribute("role", "list");
  list.setAttribute("aria-label", "Your samples");
  list.append(...samples.map(sampleRow));
  box.replaceChildren(list);
  folderize("samples", box);
}

function sampleRow(s) {
  const ref = { source: s.source, path: s.path };
  const name = s.path.split("/").pop().replace(/\.[^.]+$/, "");
  const row = document.createElement("div");
  row.className = "show-row";
  row.setAttribute("role", "listitem");
  const main = document.createElement("div");
  main.className = "show-main";
  const title = document.createElement("b");
  title.className = "show-name";
  title.textContent = name;
  const len = document.createElement("div");
  len.className = "hint";
  len.textContent = "…";
  songLength({ key: songKey(ref), ref, size: s.size, modified: s.modified }).then((t) => { len.textContent = t; });
  main.append(title, len);
  const actions = document.createElement("div");
  actions.className = "group show-actions";
  const play = button(samplePlaying === s.path ? "■" : "▶", () => {
    const same = samplePlaying === s.path;
    stopSample();
    if (same) return;
    samplePlayer ||= new Audio();
    samplePlayer.src = audioUrl(ref);
    samplePlayer.volume = volume.gain ?? 1;
    samplePlayer.onended = () => stopSample();
    samplePlayer.play().catch(() => {});
    samplePlaying = s.path;
    play.textContent = "■";
  });
  play.dataset.play = "1";
  play.setAttribute("aria-label", `Play ${name}`);
  const del = button("Delete…", async () => {
    if (!(await askYes(`Delete the sample "${name}"? It's removed from HA-liday Show's Samples folder for good.`, { yes: "Delete", danger: true }))) return;
    try {
      if (samplePlaying === s.path) stopSample();
      await api(`api/samples?path=${encodeURIComponent(s.path)}`, { method: "DELETE" });
      status(`Deleted ${name}`, "saved", "samples");
      renderSamplesPage();
    } catch (e) { status(`Couldn't delete ${name}: ${e.message}`, true, "samples"); }
  }, "ghost danger");
  del.setAttribute("aria-label", `Delete ${name}`);
  const ren = button("Rename…", () => renameSample(ref), "ghost");
  ren.setAttribute("aria-label", `Rename ${name}`);
  const dup = button("Duplicate", () => duplicateSongFile(ref, true), "ghost");
  dup.setAttribute("aria-label", `Duplicate ${name}`);
  actions.append(play, ren, dup, del);
  withMore(actions);
  row.dataset.folderKey = songKey(ref);
  row.append(main, actions);
  return row;
}

async function addSamples(files) {
  const have = new Set((await api("api/samples").catch(() => [])).map((s) => s.path.split("/").pop().toLowerCase()));
  for (const f of files) {
    if (have.has(f.name.toLowerCase()) && !(await askYes(`There's already a sample called ${f.name}. Replace it?`, { yes: "Replace" }))) continue;
    try {
      const ref = await uploadSong(api, f, f.name, (done) => { $("sample-progress").textContent = `Adding ${f.name}… ${Math.round(done * 100)}%`; }, { sample: true });
      if (ref?.path) placeNew("samples", songKey(ref));
      status(`Added ${f.name} to your samples`, "saved", "samples");
    } catch (e) { status(`Couldn't add ${f.name}: ${e.message}`, true, "samples"); }
  }
  $("sample-progress").textContent = "";
  renderSamplesPage();
}

function songLength(r) {
  const key = `${r.key}|${r.size}|${r.modified}`;
  if (!songLengths.has(key)) {
    songLengths.set(key, new Promise((resolve) => {
      songLengthQueue.push(() => readSongLength(r.ref).then(resolve));
      pumpSongLengths();
    }));
  }
  return songLengths.get(key);
}
function pumpSongLengths() {
  while (songLengthsRunning < 3 && songLengthQueue.length) {
    songLengthsRunning++;
    songLengthQueue.shift()().finally(() => { songLengthsRunning--; pumpSongLengths(); });
  }
}
function readSongLength(ref) {
  return new Promise((resolve) => {
    const a = new Audio();
    a.preload = "metadata";
    let settled = false;
    const done = (text) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      a.removeAttribute("src");
      a.load();
      resolve(text);
    };
    // A file that never answers mustn't hold up the rest.
    const timer = setTimeout(() => done("?:??"), 10000);
    a.addEventListener("loadedmetadata", () => done(Number.isFinite(a.duration) ? fmtTime(a.duration, false) : "?:??"), { once: true });
    a.addEventListener("error", () => done("can't play here"), { once: true });
    a.src = audioUrl(ref);
  });
}

// Archive or delete -------------------------------------------------------------
// One window for both: a show (from its row or Show settings) or a song (from Library → Songs).
let removing = null;
// A note in a window, in the same style as the top bar's messages: ✓ when all's well, ⚠ when it
// needs your attention before you go on.
function notice(el, kind, text) {
  el.className = `notice is-${kind}`;
  const mark = document.createElement("span");
  mark.className = "mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = kind === "ok" ? "✓" : "⚠";
  const msg = document.createElement("span");
  msg.textContent = text;
  el.replaceChildren(mark, msg);
}
const listOf = (names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function openRemoveShow(r) {
  let lists = [];
  try { lists = (await api("api/playlists")).filter((p) => p.shows.includes(r.id)).map((p) => p.name); } catch { /* still removable */ }
  removing = { kind: "show", id: r.id, name: r.name };
  $("rm-title").textContent = `Remove ${r.name}`;
  notice($("rm-what"), lists.length ? "warn" : "ok",
    lists.length ? `It's in ${lists.length === 1 ? "the playlist" : "the playlists"} ${listOf(lists)}.` : "It isn't in any playlist.");
  $("rm-shows").hidden = true;
  $("rm-archive-note").innerHTML = `<b>Archive</b> keeps it, out of the way, under <b>Archived shows</b> at the foot of
    your shows, where <b>Restore</b> brings it back.${lists.length ? " Its playlists skip it until then." : ""}
    Automations that start it won't find it while it's archived.`;
  $("rm-delete-note").innerHTML = `<b>Delete for good</b> removes it${lists.length ? ` and takes it out of ${esc(listOf(lists))}` : ""}.
    A copy of everything is kept under <b>Setup → Your data</b>, just in case.`;
  $("remove-dialog").showModal();
}

async function openRemoveSong(r) {
  let users = [];
  try { users = (await api(`api/songs/users?path=${encodeURIComponent(r.ref.path)}`)).shows; } catch { /* asked below */ }
  removing = { kind: "song", path: r.ref.path, key: songKey(r.ref), name: r.name, users };
  $("rm-title").textContent = `Remove ${r.name}`;
  notice($("rm-what"), users.length ? "warn" : "ok", users.length ? `Used by ${listOf(users.map((s) => s.name))}.` : "No show uses it.");
  $("rm-shows").hidden = !users.length;
  // The song instead: picked in the Choose a song window, from your folders, kept in the hidden field.
  const others = (app.songs || []).filter((x) => x.source === "media" && x.path !== r.ref.path);
  const sel = $("rm-replacement"), radio = document.querySelector("input[name=rm-instead][value=song]");
  sel.value = others.length ? JSON.stringify({ source: others[0].source, path: others[0].path }) : "";
  $("rm-replacement-pick").replaceChildren(...(others.length ? [songButton(others, others[0],
    { title: "The song to use instead", what: "The song to use instead", yes: "Use this song" }, (x) => {
      sel.value = JSON.stringify({ source: x.source, path: x.path });
      radio.checked = true;
    })] : []));
  radio.disabled = !others.length;
  (others.length ? radio : document.querySelector("input[name=rm-instead][value=none]")).checked = true;
  $("rm-archive-note").innerHTML = `<b>Archive</b> moves it to the <b>Archived</b> folder in HA-liday Show's songs folder,
    out of its song lists. <b>Restore</b>, under <b>Archived songs</b>, puts it back${users.length
    ? " and gives it back to any of these shows left without a song" : ""}.`;
  $("rm-delete-note").innerHTML = `<b>Delete for good</b> removes the song file. A copy of your shows and settings is kept
    under <b>Setup → Your data</b>, but the song file itself can't be brought back.`;
  $("remove-dialog").showModal();
}

async function doRemove(forGood) {
  const r = removing;
  if (!r || $("remove-dialog").querySelector("button.busy")) return;
  if (forGood && !(await askYes(`Delete ${r.name} for good?`, { yes: "Delete", danger: true }))) return;
  // It can take a few seconds (the shows using a song are changed and saved again), so say so, and
  // hold the window's buttons until it's done.
  const dlg = $("remove-dialog"), pressed = $(forGood ? "rm-delete" : "rm-archive");
  const buttons = [...dlg.querySelectorAll("button")].filter((b) => b !== pressed); // the busy one stays bright
  const done = busyButton(pressed, forGood ? "Deleting…" : "Archiving…");
  for (const b of buttons) b.disabled = true;
  const hold = (e) => e.preventDefault();
  dlg.addEventListener("cancel", hold);
  status(`${forGood ? "Deleting" : "Archiving"} ${r.name}…`, "info", r.kind === "show" ? "shows" : "songs");
  const release = () => {
    done();
    for (const b of buttons) b.disabled = false;
    dlg.removeEventListener("cancel", hold);
  };
  try {
    if (r.kind === "show") {
      if (r.id === app.showId) {
        // An archived show keeps your latest changes; a deleted one doesn't need them. Either way
        // nothing saves it again afterwards.
        clearTimeout(autoSaveTimer);
        if (saving) await saving;
        if (!forGood && app.dirty && worthSaving()) await save();
      }
      if (forGood) await api(`api/shows/${encodeURIComponent(r.id)}`, { method: "DELETE" });
      else await api(`api/shows/${encodeURIComponent(r.id)}/archive`, { method: "POST" });
      release();
      $("remove-dialog").close();
      status(forGood ? `Deleted ${r.name}` : `Archived ${r.name}`, "saved", "shows");
      if (r.id === app.showId) {
        app.dirty = false;
        app.chosen = false;
        await openShow(null, { chosen: false });
        showView("editor", { push: false }); // the show is gone, so Back mustn't lead to it
      } else await refreshShows();
    } else {
      // The server changes the shows' songs on disk, so the open show must be on disk first, or a
      // later save would put the old song back.
      if (app.showId) {
        clearTimeout(autoSaveTimer);
        if (saving) await saving;
        if (app.dirty && worthSaving()) {
          if (!autoSaveOn()) {
            release();
            $("remove-dialog").close();
            status(`Save ${app.show.name} first, then remove the song`, "hint");
            return;
          }
          await save();
        }
      }
      const keep = !$("rm-shows").hidden && document.querySelector("input[name=rm-instead][value=song]").checked;
      const replacement = keep ? JSON.parse($("rm-replacement").value) : null;
      const res = await api(`api/songs/${forGood ? "delete" : "archive"}`, { method: "POST", json: { path: r.path, replacement } });
      release();
      $("remove-dialog").close();
      // Out of the list straight away; the list is then drawn again from what's on disk.
      for (const row of document.querySelectorAll(`#view-songs [data-song-play="${CSS.escape(r.key)}"]`)) {
        row.closest(".song-kid, .song-family, .show-row")?.remove();
      }
      if (songPlayingKey === r.key) closeSongPlayer();
      status(forGood ? `Deleted ${r.name}` : `Archived ${r.name}`, "saved", "songs");
      await songMovedFor(res.shows);
    }
  } catch (e) {
    release();
    status(`Couldn't ${forGood ? "delete" : "archive"} ${r.name}: ${e.message}`, true, r.kind === "show" ? "shows" : "songs");
    scheduleAutoSave(); // it was paused for the removal; the open show still saves as you edit
  }
}

// The server changed these shows' songs; the open one follows, without counting as an edit.
async function songMovedFor(shows) {
  const mine = (shows || []).find((s) => s.id === app.showId);
  if (mine) {
    if (mine.audio) app.show.audio = mine.audio; else delete app.show.audio;
    await loadAudio(app.show.audio);
  }
  await refreshAudio().catch(() => {});
  await Promise.all([renderSongsPage(), refreshShows()]);
}

function archivedRow(name, details, actions) {
  const row = document.createElement("div");
  row.className = "show-row";
  row.setAttribute("role", "listitem");
  const main = document.createElement("div");
  main.className = "show-main";
  const head = document.createElement("div");
  const b = document.createElement("b");
  b.className = "show-name";
  b.textContent = name;
  head.append(b);
  main.append(head);
  for (const d of details) {
    const line = document.createElement("div");
    line.className = "hint";
    line.textContent = d;
    main.append(line);
  }
  const group = document.createElement("div");
  group.className = "group show-actions";
  group.append(...actions);
  row.append(main, group);
  return row;
}

function fillArchived(box, rows) {
  const summary = box.querySelector("summary");
  summary.dataset.label ||= summary.textContent;
  summary.textContent = `${summary.dataset.label} (${rows.length})`;
  box.hidden = !rows.length;
  const list = box.querySelector(".show-list");
  list.setAttribute("role", "list");
  list.setAttribute("aria-label", summary.dataset.label);
  list.replaceChildren(...rows);
}

async function renderArchivedShows() {
  let list = [];
  try { list = await api("api/shows/archived"); } catch { return; }
  const rows = () => showRows(list, null).map((r) => {
    const restore = button("Restore", async () => {
      try {
        const res = await api(`api/shows/${encodeURIComponent(r.id)}/restore`, { method: "POST" });
        status(res.name === r.name ? `Restored ${r.name}` : `Restored ${r.name} as ${res.name}`, "saved", "shows");
        await refreshShows();
      } catch (e) { status(`Couldn't restore ${r.name}: ${e.message}`, true, "shows"); }
    }, "ghost");
    restore.setAttribute("aria-label", `Restore ${r.name}`);
    const del = button("Delete for good…", async () => {
      if (!(await askYes(`Delete ${r.name} for good? It's also taken out of any playlists.`, { yes: "Delete", danger: true }))) return;
      try {
        await api(`api/shows/${encodeURIComponent(r.id)}?archived=1`, { method: "DELETE" });
        status(`Deleted ${r.name}`, "saved", "shows");
        await refreshShows();
      } catch (e) { status(`Couldn't delete ${r.name}: ${e.message}`, true, "shows"); }
    }, "ghost danger");
    del.setAttribute("aria-label", `Delete ${r.name} for good`);
    return archivedRow(r.name, [r.details], [restore, del]);
  });
  for (const box of document.querySelectorAll("[data-show-archived]")) fillArchived(box, rows());
}

async function renderArchivedSongs() {
  let list = [];
  try { list = await api("api/songs/archived"); } catch { return; }
  const rows = list.map((x) => {
    const name = x.path.split("/").pop().replace(/\.[^.]+$/, "");
    const restore = button("Restore", async () => {
      try {
        const res = await api("api/songs/restore", { method: "POST", json: { path: x.path } });
        status(`Restored ${name}`, "saved", "songs");
        await songMovedFor(res.shows);
      } catch (e) { status(`Couldn't restore ${name}: ${e.message}`, true, "songs"); }
    }, "ghost");
    restore.setAttribute("aria-label", `Restore ${name}`);
    const del = button("Delete for good…", async () => {
      if (!(await askYes(`Delete ${name} for good? The song file can't be brought back.`, { yes: "Delete", danger: true }))) return;
      try {
        await api("api/songs/delete", { method: "POST", json: { path: x.path, archived: true } });
        status(`Deleted ${name}`, "saved", "songs");
        renderArchivedSongs();
      } catch (e) { status(`Couldn't delete ${name}: ${e.message}`, true, "songs"); }
    }, "ghost danger");
    del.setAttribute("aria-label", `Delete ${name} for good`);
    const from = x.from.split("/").slice(0, -1).join("/");
    return archivedRow(name, [`was in ${from || "your songs folder"}`,
      x.songless.length ? `Left without a song: ${x.songless.join(", ")}` : "No show was left without it"], [restore, del]);
  });
  fillArchived($("songs-archived"), rows);
}

// After the list is redrawn, puts keyboard focus back on a row's button in the list you're looking at.
function focusRow(id, act) {
  const box = [...document.querySelectorAll("[data-show-list]")].find((b) => b.offsetParent);
  box?.querySelector(`.show-row[data-show-id="${CSS.escape(id)}"] [data-act="${act}"]`)?.focus();
}

async function openFromList(id, btn = null) {
  if (id !== app.showId) {
    if (!(await confirmDiscard())) return;
    // Its song can take a while to arrive on a phone, so the button says it's working meanwhile.
    const done = btn ? busyButton(btn, "Opening…") : () => {};
    try { await openShow(id); } finally { done(); }
  }
  app.chosen = true;
  showView("editor");
  $("btn-all-shows").focus();
}

async function duplicateShow(r) {
  const name = copyName(r.name, showListCache.map((s) => s.name));
  try {
    const { id } = await api(`api/shows/${encodeURIComponent(r.id)}/duplicate`, { method: "POST", json: { name } });
    placeBeside("shows", r.id, id);
    status(`Made ${name}`, "saved", "shows");
    await refreshShows();
    focusRow(id, "open");
  } catch (e) { status(`Couldn't duplicate ${r.name}: ${e.message}`, true, "shows"); }
}

// Rename right in the row: Enter or leaving the box saves, Escape puts it back.
function renameInPlace(row, head, r) {
  if (row.querySelector(".show-rename")) return;
  const input = document.createElement("input");
  input.className = "show-rename";
  input.value = r.name;
  input.maxLength = 80;
  input.setAttribute("aria-label", `New name for ${r.name}`);
  const before = [...head.childNodes];
  head.replaceChildren(input);
  input.focus();
  input.select();
  let done = false;
  const finish = async (keep, byKey = false) => {
    if (done) return;
    done = true;
    const refocus = () => { if (byKey) focusRow(r.id, "rename"); };
    const name = input.value.trim().replace(/\s+/g, " ");
    if (!keep || !name || name === r.name) { head.replaceChildren(...before); refocus(); return; }
    if (showListCache.some((s) => s.id !== r.id && s.name.toLowerCase() === name.toLowerCase())) {
      status("Give each show its own name", "hint");
      head.replaceChildren(...before);
      refocus();
      return;
    }
    const isOpen = r.id === app.showId;
    if (isOpen && saving) await saving;
    const old = app.show.name;
    if (isOpen) { app.show.name = name; $("show-name").value = name; }
    try {
      await api(`api/shows/${encodeURIComponent(r.id)}/rename`, { method: "POST", json: { name } });
      status("Show renamed", "saved", "shows");
      await refreshShows();
      refocus();
    } catch (e) {
      if (isOpen) { app.show.name = old; $("show-name").value = old; }
      head.replaceChildren(...before);
      refocus();
      status(`Couldn't rename ${r.name}: ${e.message}`, true, "shows");
    }
  };
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); finish(true, true); }
    else if (e.key === "Escape") { e.preventDefault(); finish(false, true); }
  });
  input.addEventListener("blur", () => finish(true));
}

async function refreshShows() {
  const shows = await api("api/shows");
  renderShowLists(shows);
  renderSaveState();
}

async function confirmDiscard() {
  if (!app.dirty) return true;
  if (autoSaveOn() && worthSaving()) {
    try { await autoSave(); return true; } catch { /* fall through to asking */ }
  }
  return (await askYes("You have unsaved changes. Discard them?", { yes: "Discard", danger: true }));
}

// auto save -------------------------------------------------------------------
// Saves (and bakes) a couple of seconds after the last change. A brand-new show is only
// created once it has an effect in it, so trying things out doesn't litter the show list.
const AUTOSAVE_MS = 2000;
let autoSaveTimer = null, saving = null;
const autoSaveOn = () => $("autosave").checked;
const worthSaving = () => !!app.showId || !!app.sceneId || app.show.tracks.some((t) => t.clips.length);

function renderSaveState(text) {
  $("show-title").textContent = app.show.name;
  $("save-state").textContent = text ?? (app.dirty ? (autoSaveOn() && worthSaving() ? "Unsaved changes…" : "Unsaved changes") : app.showId || app.sceneId ? "All changes saved" : "");
}

function scheduleAutoSave() {
  clearTimeout(autoSaveTimer);
  renderSaveState();
  if (!autoSaveOn() || !app.dirty || !worthSaving()) return;
  autoSaveTimer = setTimeout(() => {
    // Saving re-bakes the show, so wait until playback stops.
    if (app.playing) { scheduleAutoSave(); return; }
    autoSave().catch((e) => status(`Auto save failed: ${e.message}`, true, "show"));
  }, AUTOSAVE_MS);
}

async function autoSave() {
  clearTimeout(autoSaveTimer);
  if (saving) await saving;
  if (!app.dirty) return;
  renderSaveState("Saving…");
  saving = save().finally(() => { saving = null; });
  try { await saving; status(app.sceneId ? "Scene saved" : "Show saved", "saved", "show"); } finally {
    renderSaveState();
    if (app.dirty) scheduleAutoSave(); // edited while saving
  }
}

// chosen: whether you picked this show (so the Show editor shows it), rather than the blank show
// that's loaded behind Your shows when the page opens.
async function openShow(id, { chosen = true } = {}) {
  await stop();
  clearTimeout(autoSaveTimer);
  leaveSceneMode();
  lastGenerate = null; // Try again is for the show it was generated in
  $("btn-generate-again").hidden = true;
  app.serverBakeNote = null;
  if (id) {
    app.show = await api(`api/shows/${encodeURIComponent(id)}`);
    app.serverBakeNote = (await api(`api/shows/${encodeURIComponent(id)}/baked/key`).catch(() => null))?.key || null;
    app.show.beats ||= [];
    app.show.bars ||= [];
    app.show.sections ||= [];
    app.show.tracks ||= [];
  } else {
    app.show = blankShow();
  }
  app.showId = id || null;
  app.region = null;
  renderRegion();
  app.dirty = false;
  app.bakedKey = null;
  app.selected = null;
  app.history = [];
  ensureTracks();
  commit();
  if (app.showId) prefs.set("lastShow", app.showId);
  if (chosen) app.chosen = true;
  renderSaveState();
  $("show-name").value = app.show.name;
  $("duration").value = Math.round(app.show.duration || 60);
  renderOutput();
  renderInspector();
  await loadAudio(app.show.audio);
  app.seek(0);
  await refreshShows();
  layoutPreview();
  timeline.layout();
  reportUnfit();
  // Opened from Library → Shows (or by the setup guide or demo while it shows): go to the show.
  if (chosen && !$("view-shows").hidden) showView("editor");
}

// Advanced scenes (sceneeditor.js) open here, in the Show editor with no song: the timeline is one
// time round, and saving goes to the scene. app.sceneId says one is open.
async function openSceneInEditor(id) {
  let scene;
  try {
    scene = await api(`api/house-scenes/${encodeURIComponent(id)}`);
  } catch (e) { status(`Couldn't open the scene: ${e.message}`, true); return; }
  if (!(await confirmDiscard())) return;
  await openShow(null, { chosen: false });
  app.show = { name: scene.name, audio: null, duration: scene.loop, beats: [], bars: [], sections: [],
    tracks: structuredClone(scene.tracks || []), ...(scene.palette ? { palette: scene.palette } : {}) };
  app.sceneId = id;
  app.sceneSchedule = scene.schedule || null; // from before the Schedule tab: kept as it is, unused
  app.sceneReact = scene.react || null;
  app.history = [];
  ensureTracks();
  commit();
  document.body.classList.add("editing-scene");
  $("sb-loop").value = Math.round(scene.loop);
  app.loop = true; // a scene goes round; not kept as your Loop setting
  $("loop").checked = true;
  app.chosen = true;
  renderSceneBanner();
  renderSaveState();
  renderInspector();
  app.seek(0);
  layoutPreview();
  timeline.layout();
  showView("editor");
}

function leaveSceneMode() {
  if (!app.sceneId) return;
  app.sceneId = null;
  document.body.classList.remove("editing-scene");
  app.loop = prefs.get("loop", false);
  $("loop").checked = app.loop;
}

// A scene goes round every 10 minutes at most: anything dragged past that is cut there.
const MAX_SCENE_LOOP_S = 600;
const sceneNow = () => {
  const loop = Math.min(Math.round(app.duration() * 1000) / 1000, MAX_SCENE_LOOP_S);
  const tracks = app.show.tracks.map((t) => ({ device: t.device,
    clips: t.clips.filter((c) => c.start < loop).map((c) => (c.end > loop ? clipPiece(c, c.start, loop) : c)) }));
  return { name: app.show.name, mode: "advanced", loop, tracks, ...(app.show.palette ? { palette: app.show.palette } : {}),
    ...(app.sceneSchedule ? { schedule: app.sceneSchedule } : {}), ...(app.sceneReact ? { react: app.sceneReact } : {}) };
};

// React to music, for the Advanced scene open in the Show editor. Saved with the scene as other edits are.
async function openSceneReact() {
  const w = editWindow("React to music");
  const cfg = reactOf({ react: app.sceneReact });
  const id = app.sceneId;
  const scenes = await api("api/house-scenes").catch(() => []);
  const heard = await api("api/live-music").catch(() => null);
  w.body.append(reactForm(cfg, { scenes: lookChoices(scenes, id), heard, idPrefix: "sb-rx" }, () => {
    if (app.sceneId !== id) return;
    app.sceneReact = { ...cfg };
    app.dirty = true;
    app.edits++;
    scheduleAutoSave();
  }));
  w.foot.append(button("Done", () => w.dlg.close(), "primary"));
  w.dlg.showModal();
}

// The schedule, for the Advanced scene open in the Show editor: what it does with the scene, and a
// way to the Schedule tab (the scene stays open, under ↩ in the top bar).
function openSceneWhen() {
  const w = editWindow("Schedule");
  w.body.append(scheduleLink("scene", app.sceneId));
  w.body.addEventListener("click", (e) => { if (e.target.closest("button")) w.dlg.close(); });
  w.foot.append(button("Done", () => w.dlg.close(), "primary"));
  w.dlg.showModal();
}

async function saveScene() {
  const scene = sceneNow(), edits = app.edits, id = app.sceneId;
  await api(`api/house-scenes/${encodeURIComponent(id)}`, { method: "PUT", json: scene });
  if (app.edits === edits) app.dirty = false;
  await sceneEd.bakeAndSend(id, scene);
  renderSceneBanner();
}

function renderSceneBanner() {
  const on = !!app.sceneId;
  $("scene-banner").hidden = !on;
  $("btn-export-video").hidden = on; // a scene has no song or end to make a video of
  if (!on) return;
  const ok = canBasic(sceneNow(), app.deviceList || []);
  $("sb-basic").disabled = !ok;
  $("sb-palette").replaceChildren(palettePicker(app.show.palette?.name || "", changeShowPalette,
    { title: "The scene's palette", none: PALETTE_NONE, colors: editorPalette()?.colors }));
  // A clip dragged past the end makes the loop longer.
  if (document.activeElement !== $("sb-loop")) $("sb-loop").value = Math.round(app.duration());
}

async function leaveScene(toBasicMode = false) {
  const id = app.sceneId;
  if (!id) return;
  await stop();
  try {
    if (saving) await saving;
    if (toBasicMode) {
      await api(`api/house-scenes/${encodeURIComponent(id)}`, { method: "PUT", json: toBasic(sceneNow()) });
      app.dirty = false;
    } else if (app.dirty) await save();
  } catch (e) { status(`Couldn't save the scene: ${e.message}`, true); return; }
  await openShow(null, { chosen: false });
  app.chosen = false;
  if (toBasicMode) await sceneEd.open(id);
  else { app.sceneChosen = false; showView("scene"); }
}

// Once a show is open, says how many of its clips won't work on their lights (worked out in the
// background). They stay in the show and play as they always did; the timeline marks them.
function reportUnfit() {
  const show = app.show, clips = [];
  show.tracks.forEach((tr, i) => tr.clips.forEach((c) => clips.push([c, i])));
  let left = clips.length, count = 0;
  const done = (fit) => {
    if (fit.level === "no") count++;
    if (--left || !count || show !== app.show) return;
    status(`${count} clip${count === 1 ? " won't" : "s won't"} work on ${count === 1 ? "its light" : "their lights"}. `
      + "They're hatched on the timeline: select one to see why.", "hint");
  };
  for (const [c, i] of clips) {
    const fit = clipFitOn(c, i, done);
    if (fit) done(fit);
  }
}

// The singer's level, for the Singing face (show.voice, like show.loudness): from the song's vocals
// where Split vocals has made them, else the voice range of the song itself. Measured once per song
// and kept with it (api/audio/voice), so every show on the song uses the same; a show keeps a copy.
const usesFace = (show) => (show?.tracks || []).some((t) => t.clips?.some((c) => c.effect === "singingface" || c.effect === "propface"));
const songExtraUrl = (what, ref) => `api/audio/${what}?${new URLSearchParams({ source: ref.source, path: ref.path })}`;
// The song's vocals part, if Split vocals has made it (your songs list says); before 0.2.402 they were a
// song of their own, which start-up moves into the song's parts, but one it couldn't match stays.
function vocalsOf(ref) {
  const song = (app.songs || []).find((s) => s.source === ref.source && s.path === ref.path);
  if (song?.parts?.vocals) return { source: "media", path: song.parts.vocals };
  return vocalsPlaces(ref, stemNames(ref.path).vocals)
    .find((v) => (app.songs || []).some((s) => s.source === v.source && s.path.toLowerCase() === v.path.toLowerCase()));
}

// The singer of the song `ref` (decoded as `song`): as kept with the song, or measured now (fresh:
// always) and kept with it.
async function songVoice(ref, song, { fresh = false } = {}) {
  const vocalsRef = vocalsOf(ref), seconds = Math.round(song.duration * 100) / 100;
  // An edit of a song whose vocals were split: the original's singer, through the cuts.
  const edit = vocalsRef ? null : await editOf(ref, song.duration);
  if (edit?.voice?.from === "vocals" && Array.isArray(edit.voice.values)) {
    return { ...mapVoice(edit.voice, edit.pieces, edit.crossfade, edit.src, song.duration), from: "vocals", through: edit.name,
      cuts: edit.cuts, song: ref.path, seconds };
  }
  if (!fresh) {
    const kept = await api(songExtraUrl("voice", ref)).catch(() => null);
    if (kept && Array.isArray(kept.values) && kept.fps && !(vocalsRef && kept.from === "song")
      && Math.abs(kept.values.length / kept.fps - song.duration) < 1) return { ...kept, song: ref.path, seconds };
  }
  const mono = (decoded) => toMono(Array.from({ length: decoded.numberOfChannels }, (_, c) => decoded.getChannelData(c)), decoded.sampleRate);
  let samples, rate, from = "vocals";
  try {
    if (!vocalsRef) throw new Error("no vocals");
    const vocals = await audioCtx.decodeAudioData(await fetchSong(audioUrl(vocalsRef)));
    ({ samples, rate } = mono(vocals));
  } catch {
    from = "song";
    const m = mono(song);
    samples = voiceBand(m.samples, m.rate);
    rate = m.rate;
  }
  // seconds: the song's length then, so a different file under the same name is measured again.
  const curve = levelCurve(samples, rate, ref.path, VOICE_FPS);
  const voice = { ...curve, shapes: voiceShapes(samples, rate, VOICE_FPS, curve.values), from, seconds };
  api(songExtraUrl("voice", ref), { method: "PUT", json: { fps: voice.fps, values: voice.values, shapes: voice.shapes, from } }).catch(() => {});
  return voice;
}

// A show's copy of its song's lyrics (lyrics.js fromSong), brought up to date. Lyrics a show placed
// itself before they were kept with songs move to the song, unless the song has its own.
async function syncLyrics(show, ref, duration) {
  const { lyrics: song, edit } = await songWords(ref, duration);
  if (song === undefined || app.show !== show || show.audio !== ref) return;
  const mine = show.lyrics, ours = !!mine && (!mine.song || mine.song === ref.path);
  let next = mine;
  if (song) {
    const copy = fromSong(song, show.voice || null, duration, ref.path);
    next = copy ? { ...copy, ...(edit ? { through: edit.name } : {}) } : mine;
  }
  else if (ours && mine.fromSong) next = undefined; // removed from the song
  else if (ours && songLyrics(mine)) {
    await api(songExtraUrl("lyrics", ref), { method: "PUT", json: songLyrics(mine) }).catch(() => {});
    next = { ...mine, song: ref.path, fromSong: true };
  }
  if (app.show !== show || JSON.stringify(next) === JSON.stringify(mine)) return;
  if (next) show.lyrics = next; else delete show.lyrics;
  setVoiceLevels(singerOf(show));
  app.changed();
}

// A show's copy of when each drum lands in its song (from the song's drums part; an edit's from its
// original's, through its cuts), for Drum hits and Generate, brought up to date.
async function syncDrums(show, ref, duration) {
  const edit = await editOf(ref, duration);
  // A mashup's file has its own (from its drums part, layers and all); one made without parts falls
  // back to its original's through the cuts.
  const fileHits = () => api(songExtraUrl("drums", ref)).catch(() => undefined);
  let hits = edit?.layered ? await fileHits() : null;
  if (!hits) hits = edit?.drums ? mapHits(edit.drums, edit.pieces, edit.crossfade, edit.src) : edit?.layered ? hits : await fileHits();
  if (hits === undefined || app.show !== show || show.audio !== ref) return;
  const mine = show.drums, next = hits ? { song: ref.path, ...hits } : mine && mine.song !== ref.path ? mine : undefined;
  if (JSON.stringify(next) === JSON.stringify(mine)) return;
  if (next) show.drums = next; else delete show.drums;
  setVoiceLevels(singerOf(show));
  app.changed();
}

let measuringVoice = null;
async function ensureVoice({ fresh = false } = {}) {
  const show = app.show, ref = show?.audio, song = songBuffer;
  if (!ref?.path || !song) return;
  if (measuringVoice) return measuringVoice;
  measuringVoice = (async () => {
    // Every show gets its song's lyrics, for the timeline's lyrics row; only a Singing face needs the singer.
    await syncDrums(show, ref, song.duration);
    if (!usesFace(show)) { await syncLyrics(show, ref, song.duration); return; }
    const edit = await editOf(ref, song.duration);
    const viaEdit = !vocalsOf(ref) && edit?.voice?.from === "vocals";
    // Measured again when the edit's cuts have changed (the file made again), or its original's vocals came since.
    if (fresh || !voiceFits(show, ref.path, song.duration, !!vocalsOf(ref) || viaEdit) || (viaEdit && show.voice.cuts !== edit.cuts)) {
      const voice = await songVoice(ref, song, { fresh });
      if (app.show !== show || show.audio !== ref) return;
      show.voice = voice;
      setVoiceLevels(singerOf(show));
      app.changed();
    }
    await syncLyrics(show, ref, song.duration);
  })().finally(() => { measuringVoice = null; });
  return measuringVoice;
}

// Whether the show's song has lyrics placed, which the Singing face mouths.
const placedLyrics = () => !!app.show.lyrics?.shapes && (!app.show.lyrics.song || app.show.lyrics.song === app.show.audio?.path);

// What the Singing face's mouth follows now, in words, with Measure again.
function singerNote() {
  const box = document.createElement("div");
  const note = Object.assign(document.createElement("p"), { className: "hint" });
  const v = app.show.voice, ref = app.show.audio;
  note.textContent = !ref ? "It follows the singer in the show's song. This show has no song yet."
    : !v ? (songBuffer ? "The singer hasn't been measured yet: press Measure again." : "The singer is measured once the song has loaded.")
    : placedLyrics() ? (v.from === "vocals" ? "It mouths the song's lyrics, opening wider as the vocals get louder."
      : "It mouths the song's lyrics, so the vocals don't need splitting. It opens wider on louder parts of the song.")
    : v.from === "vocals" && v.through ? `It follows the vocals that Split into parts made from ${v.through}, through your edit's cuts.`
    : v.from === "vocals" ? "It follows the vocals that Split into parts made from this song."
    : "It follows the voice range of the song. For a closer match, use Split into parts on this song, then press Measure again.";
  const again = button("Measure again", async () => {
    if (!songBuffer) { status("Wait for the song to load first", "hint"); return; }
    again.disabled = true;
    status("Measuring the singer…");
    try {
      await ensureVoice({ fresh: true });
      status(app.show.voice ? `Measured the singer from ${app.show.voice.from === "vocals" ? "the vocals" : "the song"}` : "Couldn't measure the singer",
        app.show.voice ? "saved" : true);
    } catch (e) { status(`Couldn't measure the singer: ${e.message}`, true); }
    renderInspector();
  }, "ghost small");
  again.hidden = !ref;
  const placed = placedLyrics();
  const through = placed && app.show.lyrics.fromSong && app.show.lyrics.through;
  const lyrics = button(through ? "Edit lyrics…" : placed ? "Lyrics… (placed)" : "Lyrics…", openShowLyrics, "ghost small");
  lyrics.title = through ? `This song is an edit of ${through}: its lyrics are placed on ${through} in the Music editor, and follow your cuts`
    : "Paste the song's words for the mouth to sing them, placed for you, then tweaked if you like";
  lyrics.hidden = !ref;
  box.append(note, again, lyrics);
  return box;
}

// A song file made from a draft in the Music editor: the draft's pieces and its original song, with the
// original's lyrics and singer, which the file uses through the draft's cuts (so they're placed once,
// on the original, for every edit of it). Null for any other song, or when the draft's been changed
// since the file was made (its length no longer matches `duration`). Asked once per file until your
// songs are listed again or lyrics are saved.
const madeFrom = new Map();
async function editOf(ref, duration) {
  const key = `${ref.source}:${ref.path}`;
  if (!madeFrom.has(key)) {
    const asking = (async () => {
      const drafts = await api("api/drafts");
      const d = drafts.find((x) => x.made?.source === ref.source && x.made?.path === ref.path && x.base);
      if (!d) return null;
      const draft = await api(`api/drafts/${encodeURIComponent(d.id)}`);
      const k = (r) => `${r.source}:${r.path}`;
      const [words, voice, drums] = await Promise.all(["lyrics", "voice", "drums"].map((w) => api(songExtraUrl(w, draft.base)).catch(() => null)));
      const pieces = draft.pieces.map((p) => ({ src: k(p.song), start: p.start, end: p.end, ...(p.transition ? { transition: p.transition } : {}) })), crossfade = draft.crossfade || 0;
      // A mashup (layers heard, or the song's own parts changed): its file's own lyrics and drum hits,
      // made with it, are what's heard, not the original's.
      const layered = (draft.layers || []).some((l) => !l.muted && l.clips?.length) || Boolean(draft.parts);
      return { id: d.id, base: draft.base, name: draft.base.path.replace(/^.*\//, "").replace(/\.[^.]+$/, ""), layered,
        pieces, crossfade, src: k(draft.base), words, voice, drums, length: arrange(pieces, crossfade).total,
        cuts: JSON.stringify([pieces, crossfade]) };
    })();
    madeFrom.set(key, asking);
    asking.catch(() => madeFrom.delete(key)); // asked again next time
  }
  const edit = await madeFrom.get(key).catch(() => null);
  return edit && Math.abs(edit.length - duration) <= 0.5 ? edit : null;
}

// The lyrics a show on `ref` sings: its original's through the draft's cuts for an edit (edit set),
// else the song's own. lyrics undefined when they couldn't be asked for.
async function songWords(ref, duration) {
  const edit = await editOf(ref, duration);
  const mapped = edit?.words && !edit.layered && mapLyrics(edit.words, edit.pieces, edit.crossfade, edit.src);
  if (mapped) return { lyrics: mapped, edit };
  return { lyrics: await api(songExtraUrl("lyrics", ref)).catch(() => undefined) };
}

// Lyrics… in a show (Singing face): the show's song's lyrics. Saved with the song, so every show on it
// uses them; the show takes its copy straight away.
async function openShowLyrics() {
  if (!songBuffer) { status("Wait for the song to load first", "hint"); return; }
  await ensureVoice().catch(() => {});
  const show = app.show, ref = show.audio;
  // An edit's lyrics are its original's: they're changed on the original, in the Music editor.
  const edit = await editOf(ref, songBuffer.duration);
  if (edit?.words && !edit.layered) { await openDraft(edit.id); return; } // a mashup's words are its file's own
  const kept = await api(songExtraUrl("lyrics", ref)).catch(() => null);
  const mine = show.lyrics && (!show.lyrics.song || show.lyrics.song === ref.path) ? show.lyrics : null;
  openLyrics({ ref, duration: songBuffer.duration, voice: show.voice || null, lyrics: kept || mine,
    async save(words) {
      await api(songExtraUrl("lyrics", ref), { method: "PUT", json: words });
      if (app.show !== show) return;
      const copy = words && fromSong(words, show.voice || null, songBuffer?.duration || 0, ref.path);
      if (copy) show.lyrics = copy; else delete show.lyrics;
      setVoiceLevels(singerOf(show));
      app.changed();
      renderInspector();
    } });
}

// Lyrics… in the Music editor: the song's lyrics, for every show on it.
// start: the screen to open on ("words", "how" or "check"), else the check if it has words.
// song: the song already decoded ({duration, sampleRate, numberOfChannels, getChannelData}), if the
// caller has it, so it isn't fetched again. A window says what's happening until the words are ready.
async function openSongLyrics(ref, { start = null, song = null } = {}) {
  const wait = editWindow(`Lyrics for ${ref.path.replace(/^.*\//, "").replace(/\.[^.]+$/, "")}`);
  const note = Object.assign(document.createElement("p"), { className: "hint", textContent: song ? "Getting the words ready…" : "Loading the song…" });
  const bar = Object.assign(document.createElement("progress"), { className: "lyrics-wait" });
  wait.body.append(note, bar);
  wait.foot.append(button("Cancel", () => wait.dlg.close()));
  let cancelled = false;
  wait.dlg.addEventListener("close", () => { cancelled = true; });
  wait.dlg.showModal();
  try {
    audioCtx ||= new AudioContext();
    song ||= await audioCtx.decodeAudioData(await fetchSong(audioUrl(ref)));
    if (cancelled) return;
    note.textContent = "Getting the words ready…";
    // Finding where the singing is can take a while the first time (it reads the song's vocals), and
    // only placing and saving need it, so the window opens without waiting.
    const voice = songVoice(ref, song);
    voice.catch(() => {});
    const kept = await api(songExtraUrl("lyrics", ref)).catch(() => null);
    if (cancelled) return;
    cancelled = true;
    wait.dlg.close();
    await openLyrics({ ref, duration: song.duration, inMusic: true, voice, lyrics: kept, start,
      save: (words) => api(songExtraUrl("lyrics", ref), { method: "PUT", json: words }).then(() => madeFrom.clear()) });
  } catch (e) {
    if (!cancelled) wait.dlg.close();
    status(`Couldn't open the lyrics: ${plainError(e)}`, true);
  }
}

// Lyrics… (lyrics.js): a song's words, placed across the singing for the Singing face to mouth. One step at
// a time in one window: the words, how to place them, that way's own screen (the AI's progress, or tapping
// along), then a check of every line before saving. Words already kept with the song open on the check.
// save({text, lines}) keeps them with the song, or save(null) removes them. inMusic: opened from the Music
// editor, where the words can then be placed one by one on its Lyrics lane. voice: where the singing is,
// or a promise of it; steps that need it wait for it. Resolves once it's closed.
function openLyrics({ ref, duration, voice: voiceSoon, lyrics, inMusic = false, save: keep, start = null }) {
  const w = editWindow(`Lyrics for ${ref.path.replace(/^.*\//, "").replace(/\.[^.]+$/, "")}`);
  w.dlg.classList.add("lyrics-dialog");
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  let lines = savedLines(lyrics) || [];
  const audio = new Audio(audioUrl(ref));
  audio.volume = volume.gain ?? 1;
  let stopAt = null, tapping = -1, starts = [], before = null, aborter = null;
  audio.addEventListener("timeupdate", () => { if (stopAt != null && audio.currentTime >= stopAt) { audio.pause(); stopAt = null; } });
  const time = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;

  // Which step you're on, shown at the top as in the app's other step-by-step windows.
  const steps = el("p", { className: "hint ns-step" });
  // Where the singing is, once it's known; until then a line under the steps says it's being found.
  let voice = null;
  const listening = el("p", { className: "hint busy-row lyrics-listening", hidden: true }, el("span", { className: "spinner" }),
    el("span", { textContent: "Finding where the singing is. You can carry on: placing the words waits for this." }));
  const voiceReady = Promise.resolve(voiceSoon).then((v) => { voice = v; listening.hidden = true; }, (e) => {
    // Placing still works without it, evenly over the whole song, so say so rather than stop.
    listening.replaceChildren(`Couldn't find where the singing is (${plainError(e)}), so placing spreads the lines over the whole song.`);
  });
  if (voiceSoon instanceof Promise) listening.hidden = false;
  // Runs fn once the singing's been found, with `b` (the button pressed) showing it's waiting meanwhile,
  // unless the window was closed while it waited.
  const withVoice = async (b, fn) => {
    if (b) b.disabled = true;
    try { await voiceReady; } finally { if (b) b.disabled = false; }
    if (w.dlg.open) return fn();
  };
  const screens = {};
  const screen = (name, step, label, ...kids) => (screens[name] = Object.assign(el("section", { className: "lyrics-screen", hidden: true }, ...kids), { step, label }));

  // 1. The words.
  const text = el("textarea", { rows: 10, className: "lyrics-text", value: lyrics?.text || "", placeholder: "Run, run Rudolph\nSanta's got to make it to town…" });
  text.setAttribute("aria-label", "The song's words");
  const wordsHint = el("p", { className: "hint" });
  screen("words", 1, "the words", el("p", { className: "hint", textContent: "Paste the song's words, one line of the song per line. Blank lines are left out." }), text, wordsHint);

  // 2. How to place them: three ways, each saying what it does and whether an AI does it.
  const way = (icon, title, tag, ai, what, onclick) => {
    const b = button("", onclick, `lyrics-way${ai ? " ai" : ""}`);
    b.type = "button";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ico");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", `#i-${icon}`);
    svg.append(use);
    b.append(el("span", { className: "lyrics-way-head" }, svg, el("b", { textContent: title }), el("span", { className: "lyrics-way-tag", textContent: tag })),
      el("span", { className: "lyrics-way-what", textContent: what }));
    return b;
  };
  const howHint = el("p", { className: "hint" });
  screen("how", 2, "how to place them", el("p", { className: "hint", textContent: "How should the words be placed in the song? You can try another way afterwards." }),
    el("div", { className: "lyrics-ways" },
      way("ai", "Line up with the singing", "AI · a minute or two", true,
        "An AI listens to the song's vocals and puts each word where it's sung. The most accurate. Works best on English songs, and once the song's split into parts.", () => lineUp()),
      way("spread", "Spread them out", "Instant · no AI", false,
        "Places the lines evenly over where the song sounds like singing, longer words taking longer. A rough start.", (e) => withVoice(e?.currentTarget, () => {
          place();
          show("check", `${lines.length} lines spread across the singing. Press ▶ on a line to check it, and type a better start for any that's off.`);
        })),
      way("tap", "Tap along", "You · as it plays", false,
        "The song plays and you press Space (or the button) as each line starts. Good for fixing lines that are off.", (e) => withVoice(e?.currentTarget, tapAlong))),
    howHint);

  // 3a. Lining up with the singing (align.js), in this window, with Cancel.
  const alignText = el("span", { textContent: "Starting…" });
  alignText.setAttribute("aria-live", "polite");
  const alignBar = el("progress", { className: "busy-progress", max: 1 });
  const alignCancel = button("Cancel", () => aborter?.abort(), "ghost");
  screen("align", 3, "lining up with the singing", el("p", { className: "busy-row" }, el("span", { className: "spinner" }), alignText), alignBar,
    el("p", { className: "hint", textContent: "An AI in this browser is listening to the song's vocals for each word. Keep this page open until it's done." }),
    el("p", { className: "row" }, alignCancel));
  async function lineUp() {
    const words = parseLyrics(text.value);
    show("align");
    alignText.textContent = "Starting…";
    alignBar.value = 0;
    aborter = new AbortController();
    try {
      const got = await lineUpLyrics(ref, api, words, (t, done) => { alignText.textContent = t; if (done != null) alignBar.value = done; }, aborter.signal);
      if (!got) return show("how", null, "Couldn't fit these words to the song. Check they're its words, one line of the song per line.");
      before = lines.length ? lines : null;
      lines = got.lines;
      show("check", `${lines.length} lines lined up with the singing${got.vocals ? "" : " (the song isn't split into parts, so it listened to the whole song: splitting it first lines up better)"}. Press ▶ on a line to check it.`);
    } catch (e) {
      show("how", null, e.cancelled || aborter.signal.aborted ? "Stopped: the words are as they were." : `Couldn't line up the words: ${plainError(e)}`);
    } finally {
      aborter = null;
    }
  }

  // 3b. Tapping along: the song plays from the start, and each press starts the line it names.
  const tapNow = el("p", { className: "lyrics-now" }), tapNext = el("p", { className: "hint lyrics-next" }), tapCount = el("p", { className: "hint" });
  const tapButton = button("", () => tap(), "primary lyrics-tap");
  const tapStop = button("Stop", () => { endTapping(); show("check", "Stopped: lines you tapped have their new starts, the rest are as they were."); }, "ghost");
  screen("tap", 3, "tap along", tapCount, tapNow, tapNext, tapButton,
    el("p", { className: "hint", textContent: "Press the button, or the space bar, just as each line starts. The song plays from the beginning." }),
    el("p", { className: "row" }, tapStop));
  function tapAlong() {
    if (!lines.length) place();
    if (!lines.length) return;
    before = null;
    tapping = 0;
    starts = lines.map((l) => l.start);
    show("tap");
    cue();
    audio.currentTime = 0;
    stopAt = null;
    audio.play();
    tapButton.focus();
  }
  function cue() {
    tapCount.textContent = `Line ${tapping + 1} of ${lines.length}`;
    tapNow.textContent = `“${lines[tapping].text}”`;
    tapNext.textContent = lines[tapping + 1] ? `Then: ${lines[tapping + 1].text}` : "That's the last line.";
    tapButton.textContent = `Line ${tapping + 1} starts`;
  }
  function tap() {
    if (tapping < 0) return;
    starts[tapping] = audio.currentTime;
    tapping++;
    lines = fromStarts(lines, starts, voice, duration);
    if (tapping < lines.length) return cue();
    endTapping();
    show("check", "Done. Press ▶ on a line to check it.");
  }
  function endTapping() { tapping = -1; audio.pause(); }
  // Space taps, once: its keyup is stopped too, as some browsers press a focused button on keyup.
  w.dlg.addEventListener("keydown", (e) => { if (tapping >= 0 && e.code === "Space") { e.preventDefault(); if (!e.repeat) tap(); } });
  w.dlg.addEventListener("keyup", (e) => { if (e.code === "Space") e.preventDefault(); });

  // 4. Check every line: hear it, or type a better start.
  const list = el("div", { className: "lyrics-lines" });
  const checkHint = el("p", { className: "hint" });
  const undo = button("Undo the line-up", () => { if (before) { lines = before; before = null; draw(); checkHint.textContent = "Put back as they were."; } undo.hidden = true; }, "ghost small");
  screen("check", 4, "check", checkHint, list,
    el("p", { className: "row" }, button("Try another way", () => show("how"), "ghost"), button("Change the words", () => show("words"), "ghost"), undo),
    el("p", { className: "hint", textContent: "To get each word just right, "
      + (inMusic ? "save, then drag it on the Lyrics lane under the sections." : "open the song in the Music editor and drag it on its Lyrics lane.") }));
  const place = () => { lines = placeLines(parseLyrics(text.value), voice, duration); };
  const draw = () => {
    list.replaceChildren(...lines.map((l, i) => {
      const start = el("input", { type: "number", min: 0, max: Math.floor(duration), step: 0.05, value: l.start.toFixed(2), className: "lyrics-start" });
      start.setAttribute("aria-label", `When "${l.text}" starts, in seconds`);
      start.addEventListener("change", () => withVoice(null, () => {
        const at = lines.map((x) => x.start);
        at[i] = Math.min(Math.max(Number(start.value) || 0, 0), duration);
        lines = fromStarts(lines, at, voice, duration);
        draw();
      }));
      const play = button("▶", () => { audio.currentTime = Math.max(0, l.start - 0.3); stopAt = l.end + 0.3; audio.play(); }, "ghost small");
      play.setAttribute("aria-label", `Play "${l.text}"`);
      return el("div", { className: "lyrics-line" }, start, play, el("span", { className: "lyrics-words", textContent: l.text }),
        el("span", { className: "hint", textContent: `${time(l.start)} – ${time(l.end)}` }));
    }));
  };

  // The footer changes with the screen: Back, and Next (the words) or Save (the check).
  const back = button("Back", () => (current === "check" ? show("how") : show("words")), "ghost");
  const next = button("Next", () => withVoice(next, () => {
    if (!parseLyrics(text.value).length) { wordsHint.textContent = "Paste the words first, one line of the song per line."; return; }
    // The same lines as before keep their starts (a typo fixed, say); otherwise they're placed afresh.
    const now = parseLyrics(text.value);
    if (lines.length && now.length === lines.length) {
      const kept = now.map((l, i) => (lines[i].times && lines[i].words.length === l.words.length ? { ...l, start: lines[i].start, times: lines[i].times } : l));
      lines = fromStarts(kept, lines.map((l) => l.start), voice, duration);
    } else lines = [];
    show("how");
  }), "primary");
  const save = button("Save", () => withVoice(save, () => finish(songLyrics(savedLyrics(text.value, lines, voice, duration)))), "primary");
  const remove = button("Remove lyrics", () => finish(null), "ghost danger");
  remove.hidden = !lyrics;
  w.foot.append(remove, el("span", { className: "spacer" }), back, button("Cancel", () => w.dlg.close(), "ghost"), next, save);
  w.body.append(steps, listening, ...Object.values(screens));

  let current = null;
  function show(name, message = null, howMessage = null) {
    if (current === "tap" && name !== "tap") endTapping();
    current = name;
    for (const [n, sc] of Object.entries(screens)) sc.hidden = n !== name;
    steps.textContent = `Step ${screens[name].step} of 4: ${screens[name].label}`;
    back.hidden = !["how", "check"].includes(name);
    next.hidden = name !== "words";
    save.hidden = name !== "check";
    remove.hidden = !lyrics || name !== "check";
    if (name === "how") howHint.textContent = howMessage || "";
    if (name === "words") wordsHint.textContent = "";
    if (name === "check") {
      draw();
      checkHint.textContent = message || `${lines.length} lines. Press ▶ on a line to check it, and type a better start for any that's off.`;
      undo.hidden = !before;
    }
    (name === "words" ? text : name === "tap" ? tapButton : screens[name].querySelector("button"))?.focus();
  }
  w.dlg.addEventListener("close", () => { audio.pause(); aborter?.abort(); });
  async function finish(words) {
    save.disabled = remove.disabled = true;
    try {
      await keep(words);
    } catch (e) {
      status(`Couldn't save the lyrics: ${e.message}`, true);
      save.disabled = remove.disabled = false;
      return;
    }
    w.dlg.close();
    status(words ? `Lyrics saved with ${ref.path}: Singing faces mouth them` : "Lyrics removed", "saved", "show");
  }
  show(start && (start !== "check" || lines.length) ? start : lines.length && text.value ? "check" : "words");
  w.dlg.showModal();
  return new Promise((done) => w.dlg.addEventListener("close", done, { once: true }));
}

// stage(text), if given, hears what's happening while the lights are got ready (Play shows it).
async function save({ stage = null } = {}) {
  if (app.sceneId) return saveScene();
  if (!app.showId) {
    // A new show starts in progress, until you mark it finished.
    app.show.in_progress = true;
    const { id } = await api("api/shows", { method: "POST", json: { name: app.show.name } });
    placeNew("shows", id);
    app.showId = id;
    prefs.set("lastShow", id);
  }
  await ensureVoice().catch(() => {});
  const pos = housePositions();
  const key = showBakeKey(pos);
  if (refreshShowPalette(app.show, allPalettes())) app.dirty = true;
  // Opened again with nothing changed since: the bake already on the server is the one Play needs.
  // (Unless its length has changed, a different song file, say: saving puts that right.) Asked again
  // now, as another browser may have changed the show, or be part way through sending its bake.
  if (app.bakedKey === null && !app.dirty && app.serverBakeNote && app.serverBakeNote === bakeNoteFor(pos)
    && Math.abs((app.show.duration || 0) - app.duration()) < 0.01) {
    const now = (await api(`api/shows/${encodeURIComponent(app.showId)}/baked/key`).catch(() => null))?.key;
    if (now === app.serverBakeNote) app.bakedKey = key;
  }
  if (onPlan()) {
    // Looking at a plan: the show is saved, and the frames made for the live lights stay until it's
    // saved on the live profile (switching back does that for every show changed here).
    if (app.dirty) {
      app.show.duration = app.duration();
      const edits = app.edits;
      await api(`api/shows/${app.showId}`, { method: "PUT", json: app.show });
      if (app.edits === edits) app.dirty = false;
      prefs.set("profile.rebake", true);
    }
    await refreshShows();
    renderOutput();
    return;
  }
  if (app.dirty || app.bakedKey === null) {
    app.show.duration = app.duration();
    const edits = app.edits;
    await api(`api/shows/${app.showId}`, { method: "PUT", json: app.show });
    if (app.edits === edits) app.dirty = false;
    app.bakedKey = null;  // saving the show clears the server's bake
    app.serverBakeNote = null;
  }
  if (app.bakedKey !== key) {
    if (stage) { stage("Preparing…"); await drawn(); }
    await picturesReady;
    const blob = await bakeOff(app.show, app.devices, FPS, pos, app.groups);
    stage?.("Sending…");
    await uploadBake(app.showId, blob, stage ? (f) => stage(`Sending… ${Math.round(f * 100)}%`) : undefined, bakeNoteFor(pos));
    app.bakedKey = key;
  }
  await refreshShows();
  renderOutput();
}

// What a show's bake depends on besides the show: the lights, the groups and where they are on the house.
const showBakeKey = (pos) => JSON.stringify([lightsBakeKey(app.deviceList), app.groups, pos, pictureList().map((p) => p.id)]);
// The same, kept with the bake on the server for when the show is next opened. The show itself and
// every setting of every light go in (not just the ones above), so a change made since, here or in
// another browser, bakes again.
// "phones": bakes from before 0.2.367 have no colours for visitors' phones (phones.js), so they're made again.
// Your faces' recipes join the note only for a show that uses them, so other shows' notes are unchanged
// and editing a face marks just its shows as needing a bake.
const bakeNoteFor = (pos, show = app.show) => {
  const faces = facesUsed(show);
  return bakeNote([show, app.deviceList, app.groups, pos, FPS, pictureList().map((p) => p.id), "phones",
    ...(Object.keys(faces).length ? [faces] : [])]);
};

// note: what it was baked for (bakeNoteFor), kept with it on the server.
async function uploadBake(showId, blob, progress = undefined, note = null) {
  if (onPlan()) return; // a plan's frames never reach the lights
  // Frames are mostly the same colours over and over, so gzipped they're many times smaller and
  // Play starts sooner. A browser that can't gzip sends them as they are.
  const { data, gz } = await packed(blob);
  blob = data;
  const query = { ...(note ? { key: note } : {}), ...(gz ? { gz: "1" } : {}) };
  const q = Object.keys(query).length ? `?${new URLSearchParams(query)}` : "";
  // A long show on many bulbs is more than Home Assistant passes on in one go, so it goes in pieces.
  if (blob.byteLength > PART) await sendParts(api, `api/shows/${showId}/baked/part`, new Blob([blob]), query, progress);
  else if (progress) await putWithProgress(`api/shows/${showId}/baked${q}`, blob, progress);
  else {
    await api(`api/shows/${showId}/baked${q}`, {
      method: "PUT", body: blob, headers: { "Content-Type": "application/octet-stream" },
    });
  }
}

async function saveClicked() {
  clearTimeout(autoSaveTimer);
  try {
    status("Saving…");
    if (saving) await saving;
    await save();
    status("Show saved", "saved", "show");
  } catch (e) { status(`Save failed: ${e.message}`, true, "show"); }
  renderSaveState();
}

// audio -----------------------------------------------------------------------
async function refreshAudio() {
  madeFrom.clear(); // drafts and their files may have changed
  soundsShown = null; // and a song may have been listened to since
  const list = await api("api/audio");
  // Each song's parts stay readable (song.parts) but out of anything a song is copied into or saved
  // as (a show's song, a draft's), which only ever hold {source, path}.
  for (const a of list) {
    const parts = a.parts || {}, sounds = !!a.sounds;
    delete a.parts;
    delete a.sounds;
    Object.defineProperty(a, "parts", { value: parts, enumerable: false });
    Object.defineProperty(a, "sounds", { value: sounds, enumerable: false }); // listened to (sounds.js)
  }
  app.songs = list;
  if (app.show) showSongSounds(app.show.audio);
  const sel = $("audio-select");
  sel.replaceChildren(new Option("No song (lights only)", ""));
  const current = app.show?.audio;
  for (const a of list) {
    const label = `${a.source === "media" ? "Media" : "Uploaded"}: ${a.path}`;
    const value = JSON.stringify({ source: a.source, path: a.path });
    sel.add(new Option(label, value, false, !!current && current.source === a.source && current.path === a.path));
  }
  // A show playing one of a song's parts (its vocals, say), which aren't listed as songs.
  if (current?.path?.includes("/.parts/") && !list.some((a) => a.source === current.source && a.path === current.path)) {
    sel.add(new Option(`Part: ${songLabel(current)}`, JSON.stringify({ source: current.source, path: current.path }), false, true));
  }
}

// The loudness of each of the song's parts (Split into parts), for Music level and Music bars set to
// follow one. Kept with the show's loudness (show.loudness.parts), so each part is measured once per show.
const songPartsOf = (ref) => (app.songs || []).find((s) => s.source === ref.source && s.path === ref.path)?.parts || {};
const usesStem = (show) => (show?.tracks || []).some((t) => t.clips?.some((c) => EFFECTS[c.effect]?.music && STEMS[c.stem]));
let measuringParts = null;
async function measurePartLevels(show, ref) {
  const paths = songPartsOf(ref), want = partsToMeasure(show.loudness, paths);
  if (!want.length || measuringParts) return;
  measuringParts = (async () => {
    const parts = { ...(show.loudness.parts || {}) };
    for (const p of want) {
      try {
        const d = await audioCtx.decodeAudioData(await fetchSong(audioUrl({ source: "media", path: paths[p] })));
        const mono = toMono(Array.from({ length: d.numberOfChannels }, (_, c) => d.getChannelData(c)), d.sampleRate);
        parts[p] = levelCurve(mono.samples, mono.rate, ref.path, show.loudness.fps).values;
      } catch { /* that part follows the whole song */ }
    }
    if (app.show !== show || show.audio !== ref || !show.loudness) return;
    show.loudness = { ...show.loudness, parts };
    setMusicLevels(show.loudness);
    // Saved with the show's next save, or now if a clip follows a part.
    if (usesStem(show)) app.changed(); else renderInspector();
  })().finally(() => { measuringParts = null; });
}

// What Music level or Music bars follows, in words, when it's set to a part the song doesn't have.
function stemNote(clip) {
  const part = STEMS[clip.stem];
  if (!part) return null;
  const note = Object.assign(document.createElement("p"), { className: "hint" });
  const ref = app.show.audio, have = app.show.loudness?.parts?.[part]?.length;
  note.textContent = have ? `It follows the song's ${clip.stem}, from Split into parts.`
    : ref && songPartsOf(ref)[part] ? `The ${clip.stem} are measured once the song has loaded. Until then it follows the whole song.`
    : `This song hasn't been split into parts, so it follows the whole song. Use Split into parts on it in Library → Songs for its ${clip.stem}.`;
  return note;
}

let audioCtx;
let songBuffer = null; // the decoded song, for Detect
async function loadAudio(ref) {
  app.peaks = null;
  songBuffer = null;
  // An Advanced scene has no song: on the lights it follows live music, so its preview makes some up.
  useMusicLevels(ref ? app.show?.loudness : app.sceneId ? MADE_UP : null);
  setVoiceLevels(ref ? singerOf(app.show) : null);
  app.songMarks = [];
  loadSongMarks();
  app.audioDuration = 0;
  await refreshAudio();
  if (!ref) {
    audio.removeAttribute("src");
    audio.load();
    timeline.layout();
    renderSongSummary();
    return;
  }
  const url = audioUrl(ref);
  audio.src = url;
  status("Loading song…");
  try {
    const buf = await fetchSong(url);
    audioCtx ||= new AudioContext();
    const decoded = await audioCtx.decodeAudioData(buf);
    app.peaks = computePeaks(decoded);
    songBuffer = decoded;
    app.audioDuration = decoded.duration;
    // The song's loudness, for the Music level effect. Kept with the show (saved with its next save);
    // measured again only when the song has changed.
    if (app.show && app.show.audio === ref && !levelsFit(app.show, ref.path, decoded.duration)) {
      const channels = Array.from({ length: decoded.numberOfChannels }, (_, c) => decoded.getChannelData(c));
      const mono = toMono(channels, decoded.sampleRate);
      app.show.loudness = levelCurve(mono.samples, mono.rate, ref.path);
      // A show already using Music level (its song changed) needs saving and baking again.
      if (app.show.tracks?.some((t) => t.clips.some((c) => EFFECTS[c.effect]?.music))) app.changed();
    }
    if (app.show?.audio === ref) { setMusicLevels(app.show.loudness); setVoiceLevels(singerOf(app.show)); ensureVoice(); measurePartLevels(app.show, ref); }
    status("", "info", "song");
  } catch (e) {
    status(songLoadMessage(e), true, "song");
  }
  timeline.layout();
  renderSongSummary();
}

// A song's name from its file; one of a song's parts (its vocals, say) is named after the song: "Carol (vocals)".
function songLabel(ref) {
  if (ref.path.includes("/.parts/")) {
    for (const s of app.songs || []) {
      const part = Object.entries(s.parts || {}).find(([, path]) => path === ref.path)?.[0];
      if (part) return `${songLabel(s)} (${part})`;
    }
  }
  return ref.path.split("/").pop().replace(/\.[^.]+$/, "");
}

// The Song panel's one line: the song's name, then its length, tempo and sections when known.
function renderSongSummary() {
  const ref = app.show?.audio;
  $("song-title").textContent = ref ? songLabel(ref) : "No song";
  const n = app.show?.sections?.length || 0;
  const meta = ref
    ? [app.audioDuration ? fmtTime(app.audioDuration, false) : "",
      app.show.tempo ? `${Math.round(app.show.tempo)} BPM` : "",
      n ? `${n} section${n === 1 ? "" : "s"}` : ""]
    : ["Lights only", `${Math.round(app.show?.duration || 60)} s`];
  $("song-meta").textContent = meta.filter(Boolean).join(" · ");
  $("song-title").title = ref ? `${ref.source === "media" ? "Media" : "Uploaded"}: ${ref.path}` : "";
  showSongSounds(ref);
}

// What can be heard in the song (sounds.js), under its name once it's been listened to.
let soundsShown = null;
async function showSongSounds(ref) {
  const key = ref ? `${ref.source}:${ref.path}` : null, box = $("song-sounds");
  if (key === soundsShown?.key && soundsShown.done) return;
  soundsShown = { key, done: false };
  box.hidden = true;
  if (!ref) return;
  const sounds = await songSounds(ref);
  if (soundsShown?.key !== key) return;
  soundsShown.done = true;
  const found = soundsIn(sounds), things = found.filter((k) => !SOUNDS[k].mood).map((k) => SOUNDS[k].label);
  const moods = found.filter((k) => SOUNDS[k].mood).map((k) => SOUNDS[k].label.toLowerCase());
  const and = (list) => list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}` : list[0];
  box.textContent = [things.length && `Heard: ${things.join(", ")}`, moods.length && `sounds ${and(moods)}`].filter(Boolean).join(" · ");
  box.title = "What HA-liday Show heard when it listened to the song. Generate and the AI pick looks to suit it.";
  box.hidden = !box.textContent;
}

// Choose a song: Library → Songs' folders, or a search across them (the hidden select stays the source of
// truth), applied on Use. It opens in the folder of the show's song, or where you last were.
const songDlg = { at: "", folders: [], homeOf: new Map(), song: "" };
let songPick = "";
function renderSongList() {
  songDlg.song = songPick;
  drawSongFolders({ find: $("song-find"), path: $("song-path"), folders: $("song-folders"), songs: $("song-list"), name: "song-pick" },
    songDlg, (v) => { songPick = v; renderSongList(); }, renderSongList);
  $("duration-wrap").hidden = songPick !== "";
}

// Shows the folder the picked song is in (the top, where "No song, lights only" is, for none), with the
// folders read afresh, as Add a song… may have just filed one.
async function songDialogAtPick() {
  Object.assign(songDlg, await songFolderInfo());
  const ref = songPick ? JSON.parse(songPick) : null;
  songDlg.at = ref ? folderOf(songDlg.folders, songDlg.homeOf.get(songKey(ref)) || songKey(ref)) || "" : "";
  $("song-find").value = "";
  renderSongList();
}

async function openSongDialog() {
  songPick = $("audio-select").value;
  await songDialogAtPick();
  $("song-dialog").returnValue = ""; // Escape keeps the last value, so a cancel must not look like Use
  $("song-dialog").showModal();
  ($("song-list").querySelector("input:checked") || $("song-find")).focus();
}

function computePeaks(buffer, rate = 100) {
  const size = Math.max(1, Math.floor(buffer.sampleRate / rate));
  const n = Math.ceil(buffer.length / size);
  const data = new Float32Array(n);
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const ch = buffer.getChannelData(c);
    for (let i = 0; i < n; i++) {
      let m = data[i];
      for (let j = i * size, end = Math.min(j + size, ch.length); j < end; j++) {
        const v = Math.abs(ch[j]);
        if (v > m) m = v;
      }
      data[i] = m;
    }
  }
  let max = 0;
  for (const v of data) if (v > max) max = v;
  if (max > 0) for (let i = 0; i < n; i++) data[i] /= max;
  return { rate, data };
}

// speakers --------------------------------------------------------------------
// Two speakers: the one the editor plays on while you design (kept per browser), and the show
// speaker that automations play the show on (the show's own, or the default in Settings).
const speaker = () => (onPlan() ? "" : prefs.get("editorSpeaker", ""));
const speakerName = (id) => app.speakers.find((s) => s.entity_id === id)?.name || id;

async function loadSpeakers() {
  try {
    const body = await api("api/speakers");
    app.speakers = body.speakers;
    app.speakerCandidates = body.candidates || [];
    app.haAvailable = body.available;
    app.defaultSpeaker = body.show_speaker || null;
  } catch { app.speakers = []; app.speakerCandidates = []; }
  renderOutput();
  renderSpeakers();
}

// The Speakers tab: the speakers the editor offers, and HA's other media players to test and add.
const speakerTests = {}; // entity -> {busy, ok, text}

function renderSpeakers() {
  $("speakers-ha").textContent = app.haAvailable === false
    ? "Home Assistant isn't reachable from HA-liday Show, so speakers can't be listed or tested right now." : "";
  const cells = (tr, ...items) => {
    for (const it of items) {
      const td = document.createElement("td");
      td.append(it);
      tr.append(td);
    }
    return tr;
  };
  const result = (entity) => {
    const t = speakerTests[entity];
    const span = document.createElement("span");
    span.className = `hint${t && !t.busy && !t.ok ? " error" : ""}`;
    span.textContent = t ? ` ${t.text}` : "";
    return span;
  };
  const testButton = (entity, label, cls = "") => {
    const b = button(speakerTests[entity]?.busy ? "Testing…" : label, () => testSpeaker(entity), cls);
    b.disabled = !!speakerTests[entity]?.busy;
    b.title = "Plays a short chime on it";
    return b;
  };
  const rows = $("speaker-rows");
  rows.replaceChildren(...app.speakers.map((s) => {
    const delay = document.createElement("input");
    Object.assign(delay, { type: "number", step: 10, value: s.delay_ms ?? 0 });
    delay.setAttribute("aria-label", `Delay for ${s.name}, in milliseconds`);
    delay.addEventListener("change", async () => {
      try {
        await api("api/speakers/delay", { method: "PUT", json: { entity_id: s.entity_id, delay_ms: Number(delay.value) || 0 } });
        s.delay_ms = Number(delay.value) || 0;
        renderOutput();
      } catch (err) { status(`Couldn't save the delay: ${err.message}`, true); }
    });
    const actions = document.createElement("span");
    actions.className = "group";
    actions.append(testButton(s.entity_id, "Test again", "ghost"), button("Remove", () => removeSpeaker(s.entity_id), "ghost danger"),
      result(s.entity_id));
    return cells(document.createElement("tr"), s.name, s.entity_id, s.state, delay, actions);
  }));
  if (!app.speakers.length) {
    rows.innerHTML = `<tr><td colspan="5" class="hint">None yet. Press <b>+ Add a speaker</b> to add one.</td></tr>`;
  }
  renderSpeakerCandidates();
}

// The Add a speaker window. Speakers added while it's open stay in its list with their tick, so you can see it worked.
const addedHere = new Set();

function renderSpeakerCandidates() {
  const q = $("speaker-filter").value.trim().toLowerCase();
  const all = (app.speakerCandidates || []).filter((c) => !c.added || addedHere.has(c.entity_id));
  $("speaker-filter").hidden = all.length < 8;
  const shown = all.filter((c) => !q || `${c.name} ${c.entity_id}`.toLowerCase().includes(q));
  const list = $("candidate-rows");
  list.replaceChildren(...shown.map((c) => {
    const row = document.createElement("div");
    row.className = "speaker-row";
    const who = document.createElement("span");
    who.className = "speaker-who";
    who.append(Object.assign(document.createElement("b"), { textContent: c.name }),
      Object.assign(document.createElement("span"), { textContent: c.state ? `${c.entity_id} · ${c.state}` : c.entity_id }));
    const actions = document.createElement("span");
    actions.className = "speaker-actions";
    const t = speakerTests[c.entity_id];
    if (c.added) {
      actions.append(Object.assign(document.createElement("span"), { className: "hint ok", textContent: t?.text || "✓ Added" }));
    } else if (c.can_play) {
      const b = button(t?.busy ? "Testing…" : t && !t.ok ? "Try again" : "Test and add", () => testSpeaker(c.entity_id, true),
        t && !t.ok ? "" : "primary");
      b.disabled = !!t?.busy;
      b.title = "Plays a short chime on it";
      actions.append(b);
      if (t) actions.append(Object.assign(document.createElement("span"), { className: `hint${t.busy ? "" : " error"}`, textContent: t.text }));
    } else {
      actions.append(Object.assign(document.createElement("span"), { className: "hint", textContent: "Can't be sent a song to play" }));
    }
    row.append(who, actions);
    return row;
  }));
  if (!shown.length) {
    list.innerHTML = `<p class="hint">${app.haAvailable === false ? "Home Assistant isn't reachable, so speakers can't be listed right now."
      : q ? "No speakers match that." : "No other media players in Home Assistant."}</p>`;
  }
}

function openAddSpeaker() {
  addedHere.clear();
  $("speaker-filter").value = "";
  for (const c of app.speakerCandidates || []) if (!c.added) delete speakerTests[c.entity_id];
  renderSpeakerCandidates();
  $("speaker-dialog").showModal();
  loadSpeakers();
}

async function testSpeaker(entity, adding = false) {
  speakerTests[entity] = { busy: true, text: "Playing a chime…" };
  renderSpeakers();
  try {
    const r = await api("api/speakers/test", { method: "POST", json: { entity_id: entity } });
    speakerTests[entity] = r.ok
      ? { ok: true, text: `✓ ${adding ? "Added" : "Works"}. It took ${r.start_s} s to start.` }
      : { ok: false, text: `✗ ${r.error}` };
    if (r.ok && adding) addedHere.add(entity);
  } catch (e) {
    speakerTests[entity] = { ok: false, text: `✗ ${e.message}` };
  }
  await loadSpeakers();
}

async function removeSpeaker(entity) {
  try { await api("api/speakers/remove", { method: "POST", json: { entity_id: entity } }); } catch (e) {
    status(`Couldn't remove it: ${e.message}`, true);
  }
  delete speakerTests[entity];
  await loadSpeakers();
}

// Fills a speaker <select>; a saved choice that HA no longer lists stays, marked unavailable.
function speakerOptions(sel, first, current, label = (s) => s.name) {
  sel.replaceChildren(new Option(first, ""));
  for (const s of app.speakers) sel.add(new Option(label(s), s.entity_id));
  if (current && !app.speakers.some((s) => s.entity_id === current)) {
    sel.add(new Option(`${current} (not added under Setup → Speakers)`, current));
  }
  sel.value = current || "";
}

function renderOutput() {
  const current = speaker();
  speakerOptions($("output-select"), "Song in this browser", current, (s) => `Speaker: ${s.name}`);
  speakerOptions($("show-speaker"), app.defaultSpeaker ? `Default (${speakerName(app.defaultSpeaker)})`
    : "Default (lights only)", app.show.media_player);
  speakerOptions($("default-speaker"), "None (lights only)", app.defaultSpeaker);
  const sp = app.speakers.find((s) => s.entity_id === current);
  $("lights-wrap").hidden = !!current;
  $("volume-wrap").hidden = !!current;
  $("offset-label").textContent = current ? "Speaker delay" : "Light offset";
  $("offset-hint").textContent = current
    ? "How late this speaker plays after it reports starting. Raise it if the lights lead the music."
    : "Use this to line the lights up with the audio if they lead or lag.";
  $("offset").value = current ? (sp?.delay_ms ?? 0) : prefs.get("offset", 0);
  $("automation-input").textContent = JSON.stringify({ action: "play", show: app.showId || app.show.name });
  $("automation-show").textContent = `"${app.show.name}"`;
}

async function offsetChanged(e) {
  const v = Number(e.target.value) || 0;
  if (!speaker()) { prefs.set("offset", v); return; }
  try {
    await api("api/speakers/delay", { method: "PUT", json: { entity_id: speaker(), delay_ms: v } });
    const sp = app.speakers.find((s) => s.entity_id === speaker());
    if (sp) sp.delay_ms = v;
  } catch (err) { status(`Couldn't save the delay: ${err.message}`, true); }
}

// transport -------------------------------------------------------------------
const lightsOn = () => !onPlan() && $("lights").checked && app.show.tracks.some((t) => linked(playingDev(t)));
const offset = () => (Number($("offset").value) || 0) / 1000;

function currentTime() {
  return hasAudio() && !app.remote ? audio.currentTime : (performance.now() - app.clockStart) / 1000;
}

// While a speaker plays, follow the add-on's clock.
async function followRemote() {
  try {
    const st = await api("api/player");
    if (!app.playing || !app.remote) return;
    if (!st.playing) { stop(); return; }
    app.clockStart = performance.now() - st.position * 1000;
  } catch { /* try again next tick */ }
}

async function syncLights() {
  if (app.remote) { followRemote(); return; }
  if (!app.playing || !lightsOn()) return;
  // The position is a little old by the time it arrives, so add half the last round trip.
  const sent = performance.now();
  try {
    await api("api/player/sync", { method: "POST", json: { position: currentTime() + (app.syncLatency || 0) } });
    const half = (performance.now() - sent) / 2000;
    app.syncLatency = app.syncLatency == null ? half : app.syncLatency * 0.8 + half * 0.2;
  } catch { /* the next sync will retry */ }
}

// Browser playback plays the region (when set) instead of the whole show.
const playEnd = () => (app.region && !app.remote ? Math.min(app.region.end, app.duration()) : app.duration());

// The bar under the top bar: what's on your lights, whatever started it (schedule, automation, a
// visitor, a scene), with Stop and Restart. Asked every few seconds; the time ticks on in between.
const nowBar = { on: null, at: 0, busy: false };
async function refreshNowBar() {
  try { nowBar.on = nowOn(await api("api/player")); nowBar.at = performance.now(); } catch { return; }
  drawNowBar();
}

function drawNowBar() {
  const on = nowBar.on, bar = $("now-bar");
  // The Show editor's own Play has its transport; the bar is for everything else.
  const editorsOwn = app.playing && on?.kind === "show" && on.id === app.showId;
  bar.hidden = !on || editorsOwn;
  if (bar.hidden) return;
  bar.querySelector(".now-kind").textContent = `${KIND_WORDS[on.kind]} on now:`;
  bar.querySelector(".now-title").textContent = on.title;
  bar.querySelector(".now-detail").textContent = [on.detail, on.scene ? `${on.scene} comes back after` : ""].filter(Boolean).join(" · ");
  const pos = on.duration ? Math.min(on.position + (performance.now() - nowBar.at) / 1000, on.duration) : 0;
  const prog = bar.querySelector(".now-progress");
  prog.hidden = !on.duration;
  prog.firstElementChild.style.width = on.duration ? `${(pos / on.duration) * 100}%` : "0";
  bar.querySelector(".now-time").textContent = on.duration ? `${fmtLength(pos)} / ${fmtLength(on.duration)}` : "";
  const box = bar.querySelector(".now-actions");
  const key = on.actions.map((a) => a.act).join() + on.kind + on.id;
  if (box.dataset.key === key) return;
  box.dataset.key = key;
  box.replaceChildren(...on.actions.map((a) => {
    const b = button(a.act === "preview" ? `👁 ${a.label}` : a.act === "restart" ? `⏮ ${a.label}` : `■ ${a.label}`,
      () => (a.act === "preview" ? livePreview() : nowAction(a.act)), a.act === "stop" || a.act === "stop-scene" ? "small" : "ghost small");
    b.setAttribute("aria-label", `${a.label} ${on.title}`);
    return b;
  }));
}

// Preview on the bar: the house photo showing what your lights are showing right now, as it goes
// out to them (whatever started it), asked for several times a second while the window is open.
function livePreview() {
  const w = editWindow("On your lights now");
  w.dlg.classList.add("preview-dialog");
  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "What your lights are showing now, on your house photo");
  const frameBox = Object.assign(document.createElement("div"), { className: "im-preview-frame" });
  frameBox.append(canvas);
  const what = Object.assign(document.createElement("p"), { className: "hint" });
  what.setAttribute("aria-live", "polite");
  const note = Object.assign(document.createElement("p"), { className: "hint",
    innerHTML: Object.keys(house.paths || {}).length ? "What's going out to your lights, a few times a second."
      : "Your lights show here once they're on the photo under <b>Setup → House</b>." });
  w.body.append(frameBox, what, note);
  w.foot.append(Object.assign(document.createElement("span"), { className: "spacer" }), button("Close", () => w.dlg.close()));
  let frames = new Map(), open = true, timer = 0;
  const paint = () => {
    house.paint(canvas, Math.min(window.innerHeight * 0.5, 420), (dev) => {
      const light = dev.parent ? app.lights[dev.parent] : app.lights[dev.id] || dev;
      const full = frames.get(light?.id);
      if (!full) return new Uint8Array((dev.segments || 1) * 3);
      return dev.parent ? gatherPart(full, light, dev.part) : full;
    });
  };
  const ask = async () => {
    if (!open) return;
    try {
      const [now, st] = await Promise.all([api("api/player/frame"), timer % 5 ? null : api("api/player").catch(() => null)]);
      if (st) { const on = nowOn(st); what.textContent = on ? `${KIND_WORDS[on.kind]}: ${on.title}` : "Nothing is on your lights now."; }
      const bytes = Uint8Array.from(atob(now.rgb || ""), (c) => c.charCodeAt(0));
      const next = new Map();
      let at = 0;
      for (const t of now.tracks || []) {
        let rgb = bytes.subarray(at, at + t.segments * 3);
        at += t.segments * 3;
        const light = app.lights[t.device];
        if (light && gridOf(light)) rgb = fromWire(rgb, light.matrix);
        next.set(t.device, rgb);
      }
      frames = next;
      if (!now.playing) what.textContent = "Nothing is on your lights now.";
    } catch { /* try again next time */ }
    paint();
    timer++;
    if (open) setTimeout(ask, 150);
  };
  w.dlg.addEventListener("close", () => { open = false; });
  w.dlg.showModal();
  paint();
  ask();
}

async function nowAction(act) {
  const on = nowBar.on;
  if (!on || nowBar.busy) return;
  nowBar.busy = true;
  try {
    if (act === "stop") await api("api/player/stop", { method: "POST", json: {} });
    else if (act === "stop-scene") await api(`api/house-scenes/${encodeURIComponent(on.id)}/stop`, { method: "POST" });
    else if (on.kind === "playlist") await api(`api/playlists/${encodeURIComponent(on.id)}/play`, { method: "POST" });
    else await api("api/player/play", { method: "POST", json: { show: on.id, position: 0, ...(on.mediaPlayer ? { media_player: on.mediaPlayer } : {}) } });
    status(act === "restart" ? `${on.title} started again` : `${on.title} stopped`);
  } catch (e) { status(`Couldn't do that: ${e.message}`, true); }
  nowBar.busy = false;
  await refreshNowBar();
}

function renderRegion() {
  const r = app.region;
  $("region-wrap").hidden = !r;
  if (r) $("region-label").textContent = `Region ${fmtTime(r.start)} to ${fmtTime(r.end)}`;
  $("btn-region-generate").hidden = !!app.sceneId; // Generate is for shows
}

async function play() {
  if (app.playing || app.starting) return;
  app.starting = true;
  // Getting the lights ready can take a while (much longer on a phone), so Play says so meanwhile.
  const done = busyButton($("btn-play"), "Starting…");
  app.playStage = done.say;
  try {
    await stopLightPreview();
    await startPlaying();
  } finally {
    app.starting = false;
    app.playStage = null;
    done();
    if (!app.playing) $("btn-play").textContent = "▶ Play";
  }
}

async function startPlaying() {
  const r = app.region;
  if (r && !speaker() && (app.time < r.start || app.time >= r.end - 0.01)) app.seek(r.start);
  else if (app.time >= app.duration() - 0.01) app.seek(0);
  if (speaker() && !app.sceneId) {
    if (!app.show.audio) { status("Pick a song to play on a speaker", "hint"); return; }
    try {
      status("Starting the speaker…");
      await save({ stage: app.playStage });
      const st = await api("api/player/play", {
        method: "POST", json: { show: app.showId, position: app.time, media_player: speaker() },
      });
      if (r || app.loop) status("Play region and Loop only work with the song in this browser", "hint");
      else status("", "info", "play");
      app.clockStart = performance.now() - st.position * 1000;
    } catch (e) { status(`Couldn't play: ${e.message}`, true, "play"); return; }
    app.remote = true;
    app.playing = true;
    $("btn-play").textContent = "⏸ Stop";
    app.syncTimer = setInterval(syncLights, 500);
    return;
  }
  if (lightsOn()) {
    try {
      status("Preparing lights…");
      await save({ stage: app.playStage });
      await api("api/player/play", {
        method: "POST", json: app.sceneId ? { scene: app.sceneId, position: app.time }
          : { show: app.showId, position: app.time, offset: offset() },
      });
      status("", "info", "play");
    } catch (e) {
      status(`Lights unavailable: ${e.message}`, true, "play");
    }
  }
  app.playStage?.("Starting…");
  if (hasAudio()) {
    audio.currentTime = app.time;
    try { await audio.play(); } catch (e) { status(`Can't play audio: ${e.message}`, true); return; }
  } else {
    app.clockStart = performance.now() - app.time * 1000;
  }
  app.playing = true;
  $("btn-play").textContent = "⏸ Pause";
  syncLights();
  app.syncTimer = setInterval(syncLights, 1000);
}

async function stop() {
  const wasPlaying = app.playing;
  app.playing = false;
  app.remote = false;
  clearInterval(app.syncTimer);
  audio.pause();
  $("btn-play").textContent = "▶ Play";
  if (wasPlaying) {
    // Only its own show: a scene that has come back since is left on. An Advanced scene being
    // edited is turned off.
    try {
      if (app.sceneId) await api(`api/house-scenes/${encodeURIComponent(app.sceneId)}/stop`, { method: "POST" });
      else await api("api/player/stop", { method: "POST", json: { show: app.showId || "" } });
    } catch { /* nothing to stop */ }
  }
}

function tapBeat() {
  app.show.beats.push(app.time);
  app.show.beats.sort((a, b) => a - b);
  app.changed();
}

function fillBeats() {
  const bpm = Number($("bpm").value);
  if (!(bpm >= 20 && bpm <= 300)) { status("Enter a BPM between 20 and 300", "hint"); return; }
  const start = app.time, step = 60 / bpm, end = app.duration();
  const beats = app.show.beats.filter((b) => b < start - 0.001);
  for (let t = start; t <= end; t += step) beats.push(Math.round(t * 1000) / 1000);
  app.show.beats = beats;
  app.changed();
}

// What Detect found in a song is also kept with the song file (in the Music editor or here), so any
// show using that song can start from it.
const songInfoUrl = (a) => `api/audio/info?source=${encodeURIComponent(a.source)}&path=${encodeURIComponent(a.path)}`;
async function songInfo(ref) {
  try { return ref ? await api(songInfoUrl(ref)) : null; } catch { return null; }
}

// The marks put on the show's song in the Music editor, drawn on the beat lane and snapped to. They
// stay with the song (not the show), so they're read afresh whenever the editor shows.
async function loadSongMarks() {
  const ref = app.show?.audio;
  const info = ref ? await songInfo(ref) : null;
  if (ref !== app.show?.audio) return;
  const marks = info?.marks || [];
  if (JSON.stringify(marks) === JSON.stringify(app.songMarks || [])) return;
  app.songMarks = marks;
  timeline.layout();
}

function applySongInfo(info) {
  Object.assign(app.show, {
    beats: [...info.beats], bars: [...info.bars], sections: info.sections.map((s) => ({ ...s })), tempo: info.tempo || null,
  });
  if (info.tempo) $("bpm").value = info.tempo;
}

// After picking a song: take its saved beats and sections, asking first if the show has its own.
async function importSongInfo({ quiet = true } = {}) {
  const ref = app.show.audio;
  const info = await songInfo(ref);
  if (ref !== app.show.audio) return;
  if (!info?.beats?.length && !info?.sections?.length) { // nothing, or only its marks
    if (!quiet) status("No beats saved for this song yet. Use Detect here or in the Music editor", "hint");
    return;
  }
  const has = app.show.beats.length || app.show.sections?.length;
  if (has && !(await askYes("Replace this show's beat markers and sections with the ones saved for this song?", { yes: "Replace" }))) return;
  applySongInfo(info);
  app.changed();
  status(`Using the song's ${info.beats.length} beats and ${info.sections.length} sections`);
}

// Finds the beats, bars and sections in the song, in a worker so the editor stays responsive.
async function detectBeats() {
  if (!songBuffer) { status("Choose a song first", "hint"); return; }
  if ((app.show.beats.length || app.show.sections?.length)
      && !(await askYes("Replace the beat markers and sections with ones found in the song?", { yes: "Replace" }))) return;
  const r = await analyseSong({ ai: true });
  if (!r) return;
  app.changed();
  const parts = `${r.sections.length} section${r.sections.length === 1 ? "" : "s"}`;
  status((r.tempo ? `Found ${r.beats.length} beats at ${r.tempo} BPM, and ${parts}` : `No steady beat found; found ${parts}`)
    + (aiVia ? ". The AI is writing notes for them; carry on meanwhile" : ""));
}

// Analyses the loaded song and puts its beats, bars, sections and tempo on the show (without
// committing the change). Returns the result, or null if it failed or the song changed meanwhile.
// With ai (the Detect button only), the AI then rewrites the section notes in the background.
async function analyseSong({ ai = false, cancelled = () => false } = {}) {
  const song = songBuffer;
  const channels = Array.from({ length: song.numberOfChannels }, (_, c) => song.getChannelData(c));
  const { samples, rate } = toMono(channels, song.sampleRate);
  status("Listening to the song…");
  $("btn-detect").disabled = true;
  let r;
  try {
    r = await analyseInWorker(samples, rate);
    // What's kept with the song (sounds, singing, drums, words) goes into the notes too.
    if (app.show.audio) r.traits = withFacts(r.traits, sectionFacts(r.sections, await songFacts(app.show.audio)));
  } catch (e) {
    status(`Couldn't analyse the song: ${e.message}`, true);
    return null;
  } finally {
    $("btn-detect").disabled = false;
  }
  if (song !== songBuffer || cancelled()) return null;
  // Names and notes you wrote on the song's sections (in either editor) carry over to the new ones.
  const saved = app.show.audio ? await songInfo(app.show.audio) : null;
  if (song !== songBuffer || cancelled()) return null;
  const old = [...(saved?.sections || []), ...(app.show.sections || [])];
  const key = r.key || saved?.key; // a key found before stays if none is found now
  const info = { tempo: r.tempo || null, ...(key ? { key } : {}), beats: r.beats, bars: r.bars,
    sections: describeSections(keepYours(r.sections, old), r.traits) };
  applySongInfo(info);
  const ref = app.show.audio;
  if (ref) api(songInfoUrl(ref), { method: "PUT", json: info }).catch(() => {});
  // Then the AI's notes, when they come, if nothing (here or in the Music editor) has changed the
  // sections meanwhile. Not an undo step: Ctrl+Z still takes back what you did last.
  const applied = app.show.sections;
  if (ai) {
    aiSectionNotes(info.sections, r.traits, { name: songTitle(ref), duration: song.duration, tempo: info.tempo }).then(async (got) => {
      if (!got?.used || app.show.sections !== applied || ref !== app.show.audio) return;
      if (ref && !sameSections((await songInfo(ref))?.sections, info.sections)) return;
      if (app.show.sections !== applied || ref !== app.show.audio) return;
      const better = { ...info, sections: got.sections };
      app.show.sections = better.sections.map((s) => ({ ...s }));
      // Folded into the current undo step, so Ctrl+Z takes back your last change, not the notes.
      if (app.history.length) app.history[app.historyIndex] = JSON.stringify(app.show);
      app.dirty = true;
      app.edits++;
      timeline.layout();
      renderSongSummary();
      scheduleAutoSave();
      if (ref) await api(songInfoUrl(ref), { method: "PUT", json: better });
      music.reloadInfo?.(ref);
      status("The AI wrote the section notes; see them in the Music editor");
    }).catch(() => {});
  }
  return r;
}

const sameSections = (a, b) => JSON.stringify(a || []) === JSON.stringify(b || []);

const songTitle = (ref) => (ref?.path || "").split("/").pop().replace(/\.[^.]+$/, "");

// The AI's notes (and better names) for a song's sections, from what was measured in each:
// {sections, used} (used: how many of its notes or names were kept), or null without an AI or if it
// fails, when the notes stay as they were.
// say(text, done 0-1 or null): how it's going, for a window showing it (else the status line).
async function aiSectionNotes(sections, traits, song, say = null) {
  if (deviceNotes.ready()) return deviceSectionNotes(sections, traits, song, say);
  if (!aiVia || !sections?.length) return null;
  const { request, context } = aiRequest(sections, traits, song);
  try {
    say?.(`Asking ${aiVia === "claude" ? "Claude" : "Home Assistant's AI"} for the section notes…`, null);
    const reply = await api("api/ai/sections", { method: "POST", json: { request, context } });
    const got = describeWithAI(sections, traits, reply);
    if (!got.used) status("The AI's reply couldn't be used, so the section notes stay as they were", "hint");
    return got;
  } catch (e) {
    status(`The AI couldn't write the section notes, so they stay as they were: ${e.message}`, "hint");
    return null;
  }
}

// Generate: a first draft of the whole show from the song, a palette and a style.
let generateSeed = 0;

// What the palette window offers: the built-in palettes and yours, the one in season marked.
const PALETTE_NONE = "None: each effect's own colours";
const paletteChoices = () => ({
  groups: [["Built in", PRESET_PALETTES], ["Your palettes", app.palettes, foldersOf("palettes")]],
  note: (p) => (p === seasonalPalette() ? "in season" : ""),
});
// A button for picking a palette by eye (with None, when `none` is given). `name` is the current one.
function palettePicker(name, onPick, { title = "Pick a palette", none = null, colors = null } = {}) {
  const now = allPalettes().find((p) => p.name === name);
  const btn = paletteButton({ title, current: name, colors: now?.colors || colors, none, ...paletteChoices() }, (picked) => {
    btn.set(picked, allPalettes().find((q) => q.name === picked)?.colors);
    onPick(picked);
  });
  return btn;
}

// Show settings: the show's palette. Changing it asks whether to recolour what's already there.
function renderShowPalette() {
  $("show-palette").replaceChildren(palettePicker(app.show.palette?.name || "", changeShowPalette,
    { title: "The show's palette", none: PALETTE_NONE, colors: editorPalette()?.colors }));
}

async function changeShowPalette(name) {
  const palette = name ? allPalettes().find((p) => p.name === name) : null;
  if (name && !palette) return;
  setShowPalette(app.show, palette);
  app.changed();
  renderShowPalette();
  if (app.sceneId) renderSceneBanner();
  const tracks = app.show.tracks.map((_, i) => i).filter((i) => app.show.tracks[i].clips.length);
  if (palette && tracks.length && (await askYes(`Recolour the effects already in this show with ${palette.name}?`, { yes: "Recolour", no: "Leave them" }))) recolour(tracks, palette);
  renderInspector();
}

// The settings Generate asks for, shared by its own window and step 2 of New show. `nodes` go in a
// form; read() gives what to generate with (and remembers the choices for next time).
function generateControls({ paletteFrom = null } = {}) {
  let paletteName = (editorPalette() || seasonalPalette() || currentPalette()).name;
  const pl = document.createElement("span");
  pl.className = "palette-label";
  pl.append("Colours", palettePicker(paletteName, (name) => { paletteName = name; }, { title: "Colours to generate with" }));
  const style = document.createElement("select");
  for (const [key, st] of Object.entries(STYLES)) style.add(new Option(st.label, key, false, key === prefs.get("genStyle", "balanced")));
  const sl = document.createElement("label");
  sl.append("Style", style);
  // Feel: which looks the show leans towards. Surprise me picks one afresh each time.
  const feel = document.createElement("select");
  feel.add(new Option("Surprise me", "surprise"));
  for (const [key, f] of Object.entries(FEELS)) feel.add(new Option(f.label, key));
  feel.value = Object.hasOwn(FEELS, prefs.get("genFeel", "surprise")) ? prefs.get("genFeel") : "surprise";
  const fl = document.createElement("label");
  fl.append("Feel", feel);
  fl.title = "The kind of looks the show leans towards. Surprise me picks a different feel each time you generate.";
  const house = document.createElement("input");
  house.type = "checkbox";
  house.checked = true;
  const hl = document.createElement("label");
  hl.append(house, "Sweep across the house as the music lifts");
  hl.hidden = !Object.keys(housePositionsAll()).length;
  const build = document.createElement("input");
  build.type = "checkbox";
  build.checked = prefs.get("genBuild", true);
  const bl = document.createElement("label");
  bl.append(build, "Build up: a few lights in quiet parts, more as the music builds, all of them in the loudest");
  // How long one effect may run before the look changes, in bars (a bar is four beats).
  const longest = document.createElement("select");
  for (const [v, label] of [[2, "2 bars"], [4, "4 bars"], [8, "8 bars"], [0, "Any length"]]) {
    longest.add(new Option(label, String(v), false, v === prefs.get("genMaxBars", 4)));
  }
  const ll = document.createElement("label");
  ll.append("Longest effect", longest);
  ll.title = "How long one effect may run before the look changes. A bar is four beats: 4 bars is about 8 seconds at 120 BPM. "
    + "An effect from the AI that runs longer is cut into pieces in the next colours of the palette.";
  const read = () => {
    prefs.set("genStyle", style.value);
    prefs.set("genFeel", feel.value);
    prefs.set("genBuild", build.checked);
    prefs.set("genMaxBars", Number(longest.value));
    // In New show the palette comes from step 1 (paletteFrom), so it isn't asked twice.
    const name = paletteFrom ? paletteFrom() : paletteName;
    const chosen = allPalettes().find((p) => p.name === name) || seasonalPalette() || currentPalette();
    return { colors: chosen.colors, paletteName: chosen.name, style: style.value, house: !hl.hidden && house.checked,
      build: build.checked, maxBars: Number(longest.value), feel: feel.value };
  };
  return { nodes: paletteFrom ? [sl, fl, ll, bl, hl] : [pl, sl, fl, ll, bl, hl], read };
}

// What Generate can fill: the whole song, the selected stretch (on its lights), or one of the song's
// sections (on every light). [{value, label, part}], part null for the whole song.
function generateParts() {
  const out = [{ value: "all", label: "The whole song", part: null }];
  const r = app.selected?.range;
  if (r) {
    const tracks = rangeTracks(r);
    const lights = tracks.filter((t) => !isLane(t)).length;
    out.push({ value: "sel", label: `The selection: ${fmtTime(r.start)} to ${fmtTime(r.end)}`
      + (lights ? `, ${lights} light${lights === 1 ? "" : "s"}` : ""),
      part: { start: r.start, end: r.end, tracks: new Set(tracks) } });
  }
  // The play region (the green stretch along the ruler), on every light.
  if (app.region) {
    out.push({ value: "region", label: `The play region: ${fmtTime(app.region.start)} to ${fmtTime(app.region.end)}`,
      part: { start: app.region.start, end: Math.min(app.region.end, app.duration()), tracks: null } });
  }
  (app.show.sections || []).forEach((sec, k) => {
    if (!(sec.end > sec.start)) return;
    out.push({ value: `s${k}`, label: `${sec.label || `Section ${k + 1}`}: ${fmtTime(sec.start)} to ${fmtTime(sec.end)}`,
      part: { start: sec.start, end: sec.end, tracks: null } });
  });
  return out;
}

function generateDialog({ fill = "all" } = {}) {
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog save-preset-dialog";
  const form = document.createElement("form");
  form.method = "dialog";
  const h = document.createElement("h3");
  h.textContent = "Generate a show";
  const hint = document.createElement("p");
  hint.className = "hint";
  // Fill: the whole song, or just a part of it, leaving the rest of the show as it is.
  const parts = generateParts();
  const where = document.createElement("select");
  for (const p of parts) where.add(new Option(p.label, p.value, false, p.value === fill));
  const wl = document.createElement("label");
  wl.append("Fill", where);
  wl.hidden = parts.length < 2;
  const explain = () => {
    const part = parts.find((p) => p.value === where.value)?.part;
    h.textContent = part ? "Generate part of the show" : "Generate a show";
    hint.textContent = "Fills your lights with effects that follow the song's beats and sections: soft looks in quiet "
      + "parts, fast ones on the beat when it gets loud, and the same looks each time a chorus comes back. "
      + (part ? `It replaces the effects from ${fmtTime(part.start)} to ${fmtTime(part.end)}`
        + (part.tracks ? " on the selected lights" : "") + " and leaves the rest of the show as it is. "
        : "It replaces the lights' effects. ")
      + "Ctrl+Z brings them back. Generate again for a different take.";
  };
  where.addEventListener("change", explain);
  explain();
  const controls = generateControls();
  // Made by the rules (instant, the same looks every time) or by the AI, which also reads your section notes.
  const maker = document.createElement("select");
  maker.add(new Option("Rules (instant)", "rules"));
  maker.add(new Option("AI (follows your section notes)", "ai"));
  maker.value = aiVia && prefs.get("genMaker", "rules") === "ai" ? "ai" : "rules";
  const ml = document.createElement("label");
  ml.append("Made by", maker);
  ml.hidden = !aiVia;
  const noted = (app.show.sections || []).filter((x) => x.notes).length;
  const notesHint = document.createElement("p");
  notesHint.className = "hint";
  notesHint.textContent = noted ? `${noted} section${noted === 1 ? " has" : "s have"} notes from the Music editor; the AI follows them.`
    : "Add notes to the song's sections in the Music editor to tell the AI what happens in each part.";
  // Anything else for the AI to go on, kept with the show so it can be tweaked between takes.
  const note = Object.assign(document.createElement("textarea"), { rows: 2, maxLength: 500,
    value: typeof app.show.generate_note === "string" ? app.show.generate_note : "",
    placeholder: "e.g. keep the pillars steady white, save the big colours for the last chorus, no strobes" });
  const nl = document.createElement("label");
  nl.className = "field gen-note";
  nl.append("Anything else?", note, Object.assign(document.createElement("span"), { className: "hint",
    textContent: "Tell the AI anything else about how this take should look. It's kept with the show." }));
  const showNotes = () => { notesHint.hidden = nl.hidden = maker.value !== "ai"; };
  maker.addEventListener("change", showNotes);
  showNotes();
  const actions = document.createElement("div");
  actions.className = "insp-actions";
  const go = button("Generate", () => {}, "primary");
  go.type = "submit";
  const cancel = button("Cancel", () => dlg.close(), "ghost");
  cancel.type = "button";
  actions.append(go, cancel);
  form.append(h, hint, wl, ml, notesHint, nl, ...controls.nodes, actions);
  dlg.append(form);
  form.addEventListener("submit", () => {
    if (!ml.hidden) prefs.set("genMaker", maker.value);
    const opts = { ...controls.read(), part: parts.find((p) => p.value === where.value)?.part || null };
    if (maker.value === "ai") {
      const said = note.value.trim().replace(/\s+/g, " ");
      if (said !== (app.show.generate_note || "")) {
        if (said) app.show.generate_note = said;
        else delete app.show.generate_note;
        app.dirty = true;
        scheduleAutoSave();
      }
      opts.note = said;
    }
    runGenerate(opts, maker.value === "ai");
  });
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
}

// New show, in steps: its song (found by folder, as in Library → Songs), its name, its colours, then
// (with an AI set up) how it starts. Nothing is made until Create show, so Cancel leaves everything as it was.
const newShow = { step: 1, song: "", start: "empty", named: false, taken: [], gen: null, at: "", folders: [], homeOf: new Map() };
const NS_STEPS = ["song", "name", "colour", "start"];

function nsRadioRows(box, name, rows, picked, onPick) {
  const hadFocus = box.contains(document.activeElement);
  box.replaceChildren(...rows.map((r) => {
    const row = document.createElement("label");
    row.className = `song-row${r.value === picked ? " picked" : ""}${r.disabled ? " disabled" : ""}`;
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = name;
    radio.checked = r.value === picked;
    radio.disabled = Boolean(r.disabled);
    radio.addEventListener("change", () => onPick(r.value));
    const text = document.createElement("span");
    const b = document.createElement("b");
    b.textContent = r.label;
    const detail = document.createElement("span");
    detail.className = "hint";
    detail.textContent = r.detail;
    text.append(b, detail);
    if (r.why) {
      const why = document.createElement("span");
      why.className = "hint why";
      why.textContent = r.why;
      text.append(why);
    }
    if (r.picture) row.append(radio, r.picture, text);
    else row.append(radio, text);
    return row;
  }));
  // Redrawing would drop the keyboard focus of someone arrowing through the list.
  if (hadFocus) box.querySelector("input:checked")?.focus();
}

// Which folder each song is in: an edit sits with the song it was made from.
async function songFolderInfo() {
  try {
    const [list, shows, drafts, saved] = await Promise.all([api("api/songs"), api("api/shows"), api("api/drafts").catch(() => []),
      api("api/song-folders").catch(() => null)]);
    foldersRead("songs", saved);
    const homeOf = new Map();
    for (const f of songFamilies(songRows(list.songs, shows), drafts)) {
      for (const k of [f.original.key, ...f.edits.map((e) => e.row.key), ...f.splits.map((x) => x.row.key)]) homeOf.set(k, f.original.key);
    }
    return { folders: foldersOf("songs"), homeOf };
  } catch { return { folders: [], homeOf: new Map() }; }
}

async function nsLoadFolders() {
  Object.assign(newShow, await songFolderInfo());
}

// A window for picking one song (or sample) by going into Library → Songs' (or Samples') folders, or
// finding it by name. Edits of a song sit with it, as in the Library. With parts, a song that's been
// split offers its parts too (Vocals, Drums…), so you take the whole song or just a part of it.
// Resolves to the ref picked (a part's own ref when a part is picked), or null if you close it. current:
// the song picked now, whose folder it opens in.
async function pickSong({ title = "Choose a song", yes = "Choose", refs, kinds = ["songs"], parts = false, fitTo = null, sections = false, current = null } = {}) {
  // fitTo ({tempo, key}): songs can be sorted by how well they'd fit over that (mashfit.js), each saying
  // how. sections: a song's sections can be picked, so only that stretch of it is used. Then the result
  // also carries {from, to} (seconds in it, or none for all of it) and lineUp (its bars on the song's).
  const facts = new Map(); // each song's tempo and key (from Detect)
  if (fitTo && (fitTo.tempo || fitTo.key)) {
    try { for (const s of (await api("api/songs")).songs) facts.set(songKey(s), { tempo: s.tempo, key: s.key }); } catch { /* sorted by name */ }
  }
  const shelves = {};
  if (kinds.includes("samples")) {
    let samples = [];
    try {
      const [list, saved] = await Promise.all([api("api/samples"), api("api/sample-folders").catch(() => null)]);
      foldersRead("samples", saved);
      samples = list.map((x) => ({ source: x.source, path: x.path }));
    } catch { /* none to offer */ }
    const family = new Map(samples.map((r) => [songKey(r), [r]]));
    shelves.samples = { label: "Samples", one: "sample", folders: foldersOf("samples"), family, at: folderAt("samples") };
  }
  if (kinds.includes("songs")) {
    const { folders, homeOf } = await songFolderInfo();
    const family = new Map(); // the folder key a song sits under (its original's) → its songs
    for (const r of refs || app.songs || []) {
      const k = homeOf.get(songKey(r)) || songKey(r);
      if (!family.has(k)) family.set(k, []);
      family.get(k).push(r);
    }
    // Opens where the song picked now is (current), else where you last were in Library → Songs.
    const home = current ? folderOf(folders, homeOf.get(songKey(current)) || songKey(current)) : null;
    shelves.songs = { label: "Songs", one: "song", folders, family, at: home ?? folderAt("songs") };
  }
  const tabs = Object.keys(shelves);
  const st = { tab: tabs.includes("songs") && !shelves.samples?.family.size ? "songs" : tabs[0], picked: null, part: "",
    byFit: facts.size > 0, section: null, lineUp: true, info: null };
  const label = (r) => songLabel(r);
  const { dlg, body, foot } = editWindow(title);
  dlg.classList.add("pick-dialog");
  const tabBox = Object.assign(document.createElement("span"), { className: "seg-buttons pick-tabs" });
  tabBox.setAttribute("role", "group");
  tabBox.setAttribute("aria-label", "Look in");
  for (const t of tabs) {
    const b = button(shelves[t].label, () => { st.tab = t; find.value = ""; draw(); });
    b.dataset.tab = t;
    tabBox.append(b);
  }
  tabBox.hidden = tabs.length < 2;
  const find = Object.assign(document.createElement("input"), { type: "search", placeholder: "Find in any folder", autocomplete: "off" });
  find.setAttribute("aria-label", "Find by name");
  find.addEventListener("input", () => draw());
  const findBox = Object.assign(document.createElement("div"), { className: "ns-find" });
  findBox.append(find);
  // Sort by name, or best fit first for the song being edited.
  const sortBox = Object.assign(document.createElement("div"), { className: "pick-sort" });
  if (facts.size) {
    const seg = Object.assign(document.createElement("span"), { className: "seg-buttons" });
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", "Sort");
    for (const [v, t] of [[false, "By name"], [true, "Best fit first"]]) {
      const b = button(t, () => { st.byFit = v; draw(); });
      b.dataset.fit = String(v);
      seg.append(b);
    }
    sortBox.append(Object.assign(document.createElement("span"), { className: "hint", textContent: "Sort" }), seg,
      Object.assign(document.createElement("span"), { className: "hint",
        textContent: `for this draft: ${[fitTo.tempo && `${Math.round(fitTo.tempo)} BPM`, fitTo.key].filter(Boolean).join(", ")}` }));
  }
  sortBox.hidden = !facts.size;
  const nav = Object.assign(document.createElement("nav"), { className: "folder-path" });
  nav.setAttribute("aria-label", "Folder");
  const subs = Object.assign(document.createElement("div"), { className: "song-list ns-folders" });
  const list = Object.assign(document.createElement("div"), { className: "song-list" });
  list.setAttribute("role", "radiogroup");
  // The picked song's parts: all of it, or one part.
  const partBox = Object.assign(document.createElement("fieldset"), { className: "pick-parts" });
  partBox.hidden = true;
  const sectionBox = Object.assign(document.createElement("fieldset"), { className: "pick-parts pick-sections" });
  sectionBox.hidden = true;
  body.append(tabBox, findBox, sortBox, nav, subs, list);
  const note = Object.assign(document.createElement("span"), { className: "hint" });
  note.setAttribute("aria-live", "polite");
  let done = null;
  const result = () => {
    const ref = st.part && st.picked?.parts?.[st.part] ? { source: st.picked.source, path: st.picked.parts[st.part] } : st.picked;
    if (!ref || !sections) return ref;
    return { source: ref.source, path: ref.path, ...(st.section ? { from: st.section.start, to: st.section.end } : {}), lineUp: st.lineUp };
  };
  const choose = button(yes, () => { done = result(); dlg.close(); }, "primary");
  foot.append(note, Object.assign(document.createElement("span"), { className: "spacer" }), button("Cancel", () => dlg.close()), choose);
  foot.before(partBox);
  foot.before(sectionBox);
  const go = (id) => { shelves[st.tab].at = id; find.value = ""; draw(); subs.querySelector("button")?.focus() || list.querySelector("input")?.focus(); };
  function drawParts() {
    const have = parts && st.picked ? PART_ORDER.filter((p) => st.picked.parts?.[p]) : [];
    partBox.hidden = !have.length;
    if (!have.length) { st.part = ""; return; }
    if (!have.includes(st.part)) st.part = "";
    const legend = Object.assign(document.createElement("legend"), { textContent: `Use from ${label(st.picked)}` });
    const opt = (value, text) => {
      const l = Object.assign(document.createElement("label"), { className: "pick-part" });
      const r = Object.assign(document.createElement("input"), { type: "radio", name: "pick-part", value, checked: st.part === value });
      r.addEventListener("change", () => { st.part = value; drawNote(); });
      l.append(r, ` ${text}`);
      return l;
    };
    partBox.replaceChildren(legend, opt("", "The whole song"), ...have.map((p) => opt(p, PART_WORDS[p])));
  }
  // Which stretch of it: all of it, or one of its sections; and lined up on the bar.
  async function drawSections() {
    if (!sections || !st.picked) { sectionBox.hidden = true; return; }
    const ref = st.picked, info = st.info?.ref === ref ? st.info.info : await songInfo(ref).catch(() => null);
    if (st.picked !== ref) return;
    st.info = { ref, info };
    const secs = info?.sections || [];
    sectionBox.hidden = false;
    const chip = (text, sec) => {
      const on = sec ? st.section?.start === sec.start : !st.section;
      // Marked in place, so the keyboard stays on it.
      const b = button(text, () => {
        st.section = sec;
        for (const c of chips.children) { const now = c === b; c.classList.toggle("on", now); c.setAttribute("aria-pressed", String(now)); }
        drawNote();
      }, on ? "on" : "");
      b.setAttribute("aria-pressed", String(on));
      return b;
    };
    const chips = Object.assign(document.createElement("div"), { className: "chips" });
    chips.append(chip("All of it", null), ...secs.map((x) => chip(`${x.label} ${fmtTime(x.start, false)} – ${fmtTime(x.end, false)}`, x)));
    const lu = Object.assign(document.createElement("input"), { type: "checkbox", checked: st.lineUp });
    lu.addEventListener("change", () => { st.lineUp = lu.checked; });
    const luLabel = Object.assign(document.createElement("label"), { title: "Its first bar lands on the song's nearest bar, where both have been detected" });
    luLabel.append(lu, " Line up on the bar");
    sectionBox.replaceChildren(Object.assign(document.createElement("legend"), { textContent: "Which part of it" }),
      secs.length ? chips : Object.assign(document.createElement("p"), { className: "hint", textContent: "All of it (it hasn't been detected, so it has no sections yet)" }), luLabel);
  }
  function drawNote() {
    note.textContent = st.picked ? `Picked: ${label(st.picked)}${st.part ? ` (${PART_WORDS[st.part].toLowerCase()})` : ""}`
      + (st.section ? `, its ${st.section.label}` : "") : `Pick a ${shelves[st.tab].one}`;
    choose.disabled = !st.picked;
  }
  function draw() {
    const shelf = shelves[st.tab];
    for (const b of tabBox.querySelectorAll("button")) {
      b.setAttribute("aria-pressed", String(b.dataset.tab === st.tab));
      b.classList.toggle("active", b.dataset.tab === st.tab);
    }
    for (const b of sortBox.querySelectorAll("button")) {
      b.setAttribute("aria-pressed", String(b.dataset.fit === String(st.byFit)));
      b.classList.toggle("active", b.dataset.fit === String(st.byFit));
    }
    sortBox.hidden = !facts.size || st.tab !== "songs";
    const fits = st.tab === "songs" && facts.size ? new Map(rankFits([...shelf.family.values()].flat(), fitTo, (r) => facts.get(songKey(r)) || {})
      .map((f, i) => [songKey(f.song), { ...f, rank: i }])) : null;
    list.setAttribute("aria-label", shelf.label);
    const nameOf = (k) => shelf.family.get(k).map((r) => `${label(r)} ${r.path}`).join(" ");
    const view = browse({ folders: shelf.folders, keys: [...shelf.family.keys()], at: shelf.at, find: find.value, nameOf });
    shelf.at = view.at;
    pathNav(nav, view.trail, shelf.label, go);
    subs.replaceChildren(...view.subs.map((sub) => folderButton(sub, shelf.one, go)));
    subs.hidden = !view.subs.length;
    const words = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const rows = view.items.flatMap(({ key, where }) => shelf.family.get(key)
      .filter((r) => !words.length || words.every((w) => `${label(r)} ${r.path}`.toLowerCase().includes(w)))
      .map((r) => ({ r, where })))
      .sort((a, b) => (st.byFit && fits ? fits.get(songKey(a.r)).rank - fits.get(songKey(b.r)).rank : 0)
        || label(a.r).localeCompare(label(b.r), undefined, { numeric: true }))
      .map(({ r, where }) => {
        const key = songKey(r), on = st.picked && songKey(st.picked) === key;
        const row = Object.assign(document.createElement("label"), { className: `song-row${on ? " picked" : ""}` });
        const radio = Object.assign(document.createElement("input"), { type: "radio", name: "pick-song", checked: on });
        radio.addEventListener("change", () => { st.picked = r; st.part = ""; st.section = null; draw(); drawSections(); list.querySelector("input:checked")?.focus(); });
        // A double-click takes it whole.
        row.addEventListener("dblclick", () => { st.picked = r; st.part = ""; done = r; dlg.close(); });
        const text = document.createElement("span");
        const has = parts ? partsText(r.parts) : "";
        const fit = fits?.get(key), known = fit && (facts.get(key)?.tempo || facts.get(key)?.key);
        const hint = Object.assign(document.createElement("span"), { className: "hint",
          textContent: [known && `${fit.tempo} · ${fit.key}`, where ? `in ${where}` : r.path.split("/").pop(), has && `parts: ${has}`].filter(Boolean).join(" · ") });
        if (known) hint.prepend(Object.assign(document.createElement("span"), { className: `fitb fit-${fit.fit}`, textContent: FITS[fit.fit] }), " ");
        text.append(Object.assign(document.createElement("b"), { textContent: label(r) }), hint);
        row.append(radio, text);
        return row;
      });
    list.replaceChildren(...(rows.length ? rows : [Object.assign(document.createElement("p"), { className: "hint",
      textContent: words.length ? "Nothing matches that." : view.subs.length ? "" : `No ${shelf.one}s in this folder.` })]));
    drawParts();
    drawNote();
  }
  draw();
  dlg.showModal();
  find.focus();
  return new Promise((resolve) => dlg.addEventListener("close", () => resolve(done)));
}

const PART_ORDER = ["vocals", "drums", "bass", "rest", "music"];
const PART_WORDS = { vocals: "Just the vocals", drums: "Just the drums", bass: "Just the bass", rest: "The rest (no vocals, drums or bass)", music: "The music (no vocals)" };

// The songs in a folder of Library → Songs, its subfolders and the path to it, or the songs a search
// finds in any folder: shared by New show and Choose a song. ui: {find, path, folders, songs} elements
// and the radios' name;
// st: {at, folders, homeOf, song}, where at and song change as you go; onPick(value) for a song row.
function drawSongFolders(ui, st, onPick, redraw) {
  const folders = st.folders, find = ui.find.value.trim().toLowerCase();
  const at = folders.some((f) => f.id === st.at) ? st.at : "";
  const where = (ref) => folderOf(folders, st.homeOf.get(songKey(ref)) || songKey(ref));
  const refs = [...$("audio-select").options].filter((o) => o.value).map((o) => JSON.parse(o.value));
  const row = (ref) => {
    const id = where(ref);
    return { value: JSON.stringify(ref), label: songLabel(ref),
      detail: find && id ? `in ${pathTo(folders, id).map((f) => f.name).join(" › ")}` : ref.path.split("/").pop() };
  };
  let rows;
  if (find) {
    const words = find.split(/\s+/);
    rows = refs.filter((r) => words.every((w) => `${songLabel(r)} ${r.path}`.toLowerCase().includes(w))).map(row);
  } else {
    rows = refs.filter((r) => where(r) === at).map(row);
    if (!at) rows.unshift({ value: "", label: "No song, lights only", detail: "Set how long the show runs" });
  }
  // The path, and the folders in this one.
  const path = ui.path;
  path.hidden = !!find || !at;
  path.replaceChildren();
  if (at && !find) {
    // type=button, as these windows are forms that a plain button would submit (and close).
    const step = (label, id) => Object.assign(button(label, () => { st.at = id; redraw(); }, "link-button"), { type: "button" });
    path.append(step("Songs", ""));
    const trail = pathTo(folders, at);
    trail.forEach((f, k) => {
      path.append(Object.assign(document.createElement("span"), { className: "hint", textContent: "›" }));
      path.append(k === trail.length - 1 ? Object.assign(document.createElement("b"), { textContent: f.name }) : step(f.name, f.id));
    });
  }
  const keys = refs.map((r) => st.homeOf.get(songKey(r)) || songKey(r));
  ui.folders.replaceChildren(...(find ? [] : childrenOf(folders, at)).map((f) => {
    const { items, folders: subs } = countIn(folders, f.id, [...new Set(keys)]);
    const b = button("", () => { st.at = f.id; redraw(); ui.folders.querySelector("button")?.focus(); }, "song-row ns-folder");
    b.type = "button";
    b.append(Object.assign(document.createElement("span"), { className: "folder-mark small" }),
      Object.assign(document.createElement("span"), { className: "folder-text" }),
      Object.assign(document.createElement("span"), { className: "folder-chev", textContent: "›" }));
    b.children[1].append(Object.assign(document.createElement("b"), { textContent: f.name }),
      Object.assign(document.createElement("span"), { className: "hint",
        textContent: [items ? plural(items, "song") : "", subs ? plural(subs, "folder") : ""].filter(Boolean).join(" · ") || "Empty" }));
    return b;
  }));
  ui.folders.hidden = !ui.folders.children.length;
  if (!rows.length) {
    ui.songs.replaceChildren(Object.assign(document.createElement("p"), { className: "hint",
      textContent: find ? "No songs match that." : "No songs in this folder." }));
  } else nsRadioRows(ui.songs, ui.name, rows, st.song, onPick);
}

function nsSongs() {
  drawSongFolders({ find: $("ns-find"), path: $("ns-song-path"), folders: $("ns-folders"), songs: $("ns-songs"), name: "ns-song" },
    newShow, (v) => { newShow.song = v; nsSongPicked(); }, nsSongs);
  $("ns-length-wrap").hidden = newShow.song !== "";
  $("ns-picked").textContent = newShow.song ? `Picked: ${songLabel(JSON.parse(newShow.song))}` : "Picked: no song, lights only";
}

// Until you type a name of your own, the show is named after its song.
function nsSongPicked() {
  const ref = newShow.song ? JSON.parse(newShow.song) : null;
  if (!newShow.named) $("ns-name").value = freeName(ref ? songLabel(ref) : "Untitled show", newShow.taken);
  nsSongs();
  // The song's own colours become the show's, unless you've picked colours yourself.
  const asked = newShow.song;
  (ref ? songPalette(ref) : Promise.resolve(null)).then((pal) => {
    if (newShow.song !== asked) return;
    newShow.songPalette = pal && allPalettes().some((p) => p.name === pal.name) ? pal.name : "";
    if (!newShow.paletteChosen) newShow.palette = newShow.songPalette || newShow.defaultPalette;
    if (!$("ns-step-colour").hidden) nsPalettes();
  });
}

// A colours step (New show, New scene): None and the song's own colours first, then your palettes in
// your folders from Library → Palettes (go into a folder; the path comes back out), then the built-in
// ones. ui: {path, folders, list, picked} elements; st: {palette, palAt, own?}, where palette and palAt
// change as you go; name: the radios' name; none: what None does; onPick() after a pick or a move.
function drawPaletteStep(ui, st, name, none, onPick) {
  const own = st.own, folders = foldersOf("palettes");
  const row = (p) => ({ value: p.name, label: p.name, picture: paletteBar(p.colors),
    detail: p.name === own ? `This song's colours · ${p.colors.length} colours` : `${p.colors.length} colours` });
  const mine = app.palettes.filter((p) => p.name !== own);
  const view = pickerView(folders, mine.map((p) => ({ key: p.name, name: p.name })), st.palAt || "");
  st.palAt = view.path.at(-1)?.id || "";
  const inFolder = !!st.palAt;
  const rows = inFolder ? view.items.map((it) => row(mine.find((p) => p.name === it.key)))
    : [{ value: "", label: "None", detail: none },
      ...allPalettes().filter((p) => p.name === own).slice(0, 1).map(row),
      ...view.items.map((it) => row(mine.find((p) => p.name === it.key))),
      ...PRESET_PALETTES.filter((p) => p.name !== own).map((p) => ({ ...row(p), detail: `Built in · ${p.colors.length} colours` }))];
  const go = (id) => { st.palAt = id; onPick(); (ui.folders.querySelector("button") || ui.list.querySelector("input"))?.focus(); };
  ui.path.hidden = !inFolder;
  ui.path.replaceChildren(...(inFolder ? [{ id: "", name: "Palettes" }, ...view.path] : []).flatMap((f, i, all) => {
    const part = i === all.length - 1 ? Object.assign(document.createElement("b"), { textContent: f.name })
      : Object.assign(button(f.name, () => go(f.id), "link-button"), { type: "button" });
    return i ? [Object.assign(document.createElement("span"), { className: "hint", textContent: "›" }), part] : [part];
  }));
  ui.folders.replaceChildren(...view.folders.map(({ folder, count }) => {
    const b = Object.assign(button("", () => go(folder.id), "song-row ns-folder"), { type: "button" });
    b.append(Object.assign(document.createElement("span"), { className: "folder-mark small" }),
      Object.assign(document.createElement("span"), { className: "folder-text" }),
      Object.assign(document.createElement("span"), { className: "folder-chev", textContent: "›" }));
    b.children[1].append(Object.assign(document.createElement("b"), { textContent: folder.name }),
      Object.assign(document.createElement("span"), { className: "hint", textContent: plural(count, "palette") }));
    return b;
  }));
  ui.folders.hidden = !view.folders.length;
  // The pick may be in another folder, so say what it is.
  const shown = rows.some((r) => r.value === (st.palette || ""));
  const where = pathText(folders, st.palette || "");
  ui.picked.textContent = shown ? "" : `Picked: ${st.palette || "None"}${where ? ` (in ${where})` : ""}`;
  ui.picked.hidden = shown;
  if (!rows.length) {
    ui.list.replaceChildren(Object.assign(document.createElement("p"), { className: "hint", textContent: "Nothing in this folder." }));
  } else nsRadioRows(ui.list, name, rows, st.palette, (v) => { st.palette = v; onPick(true); });
}
// The folder holding a palette of yours, so a colours step opens where the pick shows.
const paletteHome = (name) => (app.palettes.some((p) => p.name === name) ? folderOf(foldersOf("palettes"), name) : "");

function nsPalettes() {
  newShow.own = newShow.songPalette;
  drawPaletteStep({ path: $("ns-pal-path"), folders: $("ns-pal-folders"), list: $("ns-palettes"), picked: $("ns-pal-picked") },
    newShow, "ns-palette", "Each effect keeps its own colours", (picked) => { if (picked) newShow.paletteChosen = true; nsPalettes(); });
}

function nsStarts() {
  const choices = startChoices({ song: newShow.song !== "", lights: app.deviceList.some((d) => !d.light), ai: Boolean(aiVia) });
  if (!choices.some((c) => c.value === newShow.start && !c.disabled)) newShow.start = "empty";
  nsRadioRows($("ns-starts"), "ns-start", choices, newShow.start, (v) => { newShow.start = v; nsStarts(); });
  $("ns-gen").hidden = newShow.start === "empty";
  $("ns-next").textContent = newShow.start === "empty" ? "Create show" : "Create and generate";
}

function nsStep(step) {
  newShow.step = step;
  const steps = aiVia ? NS_STEPS : NS_STEPS.slice(0, 3), name = steps[step - 1];
  $("ns-step-1").hidden = name !== "song";
  $("ns-step-name").hidden = name !== "name";
  $("ns-step-colour").hidden = name !== "colour";
  $("ns-step-2").hidden = name !== "start";
  $("ns-back").hidden = step === 1;
  $("ns-upload-wrap").hidden = step !== 1;
  const label = { song: "song", name: "name", colour: "colours", start: "how should it start?" };
  for (const [id, n] of [["ns-step-1-label", "song"], ["ns-step-name-label", "name"], ["ns-step-colour-label", "colour"]]) {
    $(id).textContent = `Step ${steps.indexOf(n) + 1} of ${steps.length}: ${label[n]}`;
  }
  $("ns-step-2").querySelector(".ns-step").textContent = `Step ${steps.length} of ${steps.length}: ${label.start}`;
  $("ns-next").textContent = step < steps.length ? "Next →" : "Create show";
  if (name === "song") ($("ns-songs").querySelector("input:checked") || $("ns-find")).focus();
  if (name === "name") { $("ns-name").focus(); $("ns-name").select(); }
  if (name === "colour") {
    // Open on the folder of the palette picked now, so it shows.
    newShow.palAt = paletteHome(newShow.palette);
    nsPalettes();
    ($("ns-palettes").querySelector("input:checked") || $("ns-palettes").querySelector("input"))?.focus();
  }
  if (name === "start") { nsStarts(); $("ns-starts").querySelector("input:checked")?.focus(); }
}

async function openNewShow() {
  if (!(await confirmDiscard())) return;
  await refreshAudio().catch(() => {});
  newShow.taken = (await api("api/shows").catch(() => [])).map((s) => s.name);
  await nsLoadFolders();
  Object.assign(newShow, { song: "", start: "empty", named: false, at: folderAt("songs"), songPalette: "", paletteChosen: false,
    gen: generateControls({ paletteFrom: () => newShow.palette }) });
  $("ns-gen").replaceChildren(...newShow.gen.nodes);
  newShow.palette = newShow.defaultPalette = (seasonalPalette() || allPalettes().find((p) => p.name === app.colourPalette) || PRESET_PALETTES[0]).name;
  $("ns-find").value = "";
  nsSongPicked();
  $("ns-length").value = 60;
  fillSeasonPicker($("ns-season"), "");
  $("ns-season-wrap").hidden = !(app.seasons || []).length;
  $("new-show-dialog").showModal();
  nsStep(1);
}

async function nsSubmit(e) {
  e.preventDefault();
  const steps = aiVia ? NS_STEPS : NS_STEPS.slice(0, 3), name = steps[newShow.step - 1];
  if (name === "name") {
    const typed = $("ns-name").value.trim();
    if (!typed) { $("ns-name-note").textContent = "Give the show a name"; $("ns-name").focus(); return; }
    if (newShow.taken.some((n) => n.toLowerCase() === typed.toLowerCase())) {
      $("ns-name-note").textContent = `There's already a show called ${typed}. Give this one its own name.`;
      $("ns-name").select();
      return;
    }
  }
  if (newShow.step < steps.length) { nsStep(newShow.step + 1); return; }
  if (!aiVia) newShow.start = "empty";
  const show = { name: $("ns-name").value.trim(), audio: newShow.song ? JSON.parse(newShow.song) : null,
    length: Math.max(1, Number($("ns-length").value) || 60), start: newShow.start,
    palette: allPalettes().find((p) => p.name === newShow.palette) || null,
    gen: newShow.start === "empty" ? null : newShow.gen.read(), season: $("ns-season").value || null };
  $("new-show-dialog").close();
  await createShow(show);
}

async function createShow({ name, audio: ref, length, start, gen, palette = null, season = null }) {
  await openShow(null);
  setShowPalette(app.show, palette);
  app.show.name = name;
  if (season) {
    app.show.season = season; // lists the all-year lights and that season's props
    ensureTracks();
  }
  $("show-name").value = name;
  app.show.audio = ref;
  if (!ref) {
    app.show.duration = length;
    $("duration").value = length;
  }
  showView("editor");
  try {
    await loadAudio(ref);
    if (ref) await importSongInfo();
    app.changed();
    await save();
    status(`${name} saved`, "saved", "show");
  } catch (err) {
    status(`Couldn't save ${name}: ${err.message}`, true, "show");
  }
  renderSaveState();
  if (start === "ai") await runGenerate(gen, true);
}

// Generate (or the AI) with these options, kept so Try again can run them again with a new seed and, for
// Surprise me, a new feel.
let lastGenerate = null, lastFeel = null;
function runGenerate(opts, ai, again = false) {
  lastGenerate = { opts, ai, showId: app.showId };
  $("btn-generate-again").hidden = false;
  const go = { ...opts, again };
  return ai ? generateWithAI(go) : generate(go);
}

function generateAgain() {
  if (!lastGenerate || lastGenerate.showId !== app.showId) { generateDialog(); return; }
  runGenerate(lastGenerate.opts, lastGenerate.ai, true);
}

// What can be heard in a show's song (sounds.js), once it's been listened to; null if not.
// What's kept with a song beyond Detect, for the section notes (sectionnotes.js sectionFacts): what can
// be heard in it, the singing (only measured from its vocals part, as the whole song's is a guess), the
// drum hits and the lined-up lyrics. Whatever isn't there yet is null.
async function songFacts(ref) {
  if (!ref?.path) return {};
  const get = (what) => api(songExtraUrl(what, ref)).catch(() => null);
  const [sounds, voice, drums, lyrics] = await Promise.all(["sounds", "voice", "drums", "lyrics"].map(get));
  return { sounds, voice: voice?.from === "vocals" ? voice : null, drums, lyrics };
}

async function songSounds(ref) {
  if (!ref?.path) return null;
  return api(songExtraUrl("sounds", ref)).catch(() => null);
}

// The feel for this take: the one picked, or for Surprise me the one the song's mood suggests (the
// first time), else any other than last time's.
function takeFeel(feel, { hint = null, again = false } = {}) {
  if (!Object.hasOwn(FEELS, feel) && hint && !again && Object.hasOwn(FEELS, hint)) feel = hint;
  if (!Object.hasOwn(FEELS, feel)) {
    const others = FEEL_KEYS.filter((k) => k !== lastFeel);
    feel = others[Math.floor(Math.random() * others.length)];
  }
  lastFeel = feel;
  return feel;
}

// The effects your other recent shows lean on (in at least two of the last five you changed), so a
// new show steers clear of them and they don't all look alike.
async function recentLooks() {
  let list;
  try { list = await api("api/shows"); } catch { return []; }
  const recent = list.filter((s) => s.id !== app.showId).sort((a, b) => (b.modified || 0) - (a.modified || 0)).slice(0, 5);
  const count = {};
  const shows = await Promise.all(recent.map((s) => api(`api/shows/${encodeURIComponent(s.id)}`).catch(() => null)));
  for (const show of shows) {
    const used = new Set();
    for (const tr of show?.tracks || []) for (const c of tr.clips || []) if (c?.effect && c.effect !== "fade") used.add(c.effect);
    for (const e of used) count[e] = (count[e] || 0) + 1;
  }
  const enough = Math.min(2, recent.length);
  return Object.entries(count).filter(([, n]) => n >= enough).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([e]) => e);
}

async function generate({ colors, style, house, build, maxBars = prefs.get("genMaxBars", 4), part = null, feel = "surprise", again = false }) {
  // A split light gets effects on its parts; its own track (all the parts at once) is left for you.
  // Its parts light up and go dark together when building up.
  // A part of the show: only the selected lights (every light when the selection is only on lanes).
  const picked = part?.tracks && app.show.tracks.some((tr, i) => part.tracks.has(i) && !isLane(i)) ? part.tracks : null;
  const lights = app.show.tracks.filter((tr, i) => tr.device !== HOUSE && tr.device !== PHONES && playingDev(tr) && !playingDev(tr).light && (!picked || picked.has(i)))
    .map((tr) => {
      const dev = app.devices[tr.device];
      return { id: tr.device, group: dev.parent || dev.id, segments: dev.segments, slow: isSlow(dev),
        fits: (c) => fitFor(c, dev).level !== "no", grid: gridOf(dev), tree: isTree(tr.device) }; // (house here is the House lane option)
    });
  if (!lights.length) { status("Add your lights under Setup → Devices first", "hint"); return; }
  // Listen to the song first if that hasn't been done yet.
  if (songBuffer && !app.show.beats.length && !app.show.sections?.length && !(await analyseSong())) return;
  // The song's drum hits and lyrics, up to date, and each light's role (roles.js).
  await ensureVoice().catch(() => {});
  const roles = rolesFor(roleLanes(), await loadHouseRoles(), app.show.roles);
  for (const l of lights) l.role = roles[l.id];
  const show = app.show;
  const sounds = await songSounds(show.audio);
  feel = takeFeel(feel, { hint: feelFor(sounds), again });
  const avoid = await recentLooks();
  const result = generateShow({ ...show, duration: app.duration(), sounds }, lights, colors, { style, house, build, maxBars, seed: ++generateSeed, feel, avoid });
  if (part) {
    const tracks = part.tracks || new Set(show.tracks.map((_, i) => i));
    applyGeneratedPart(show, result, { start: part.start, end: part.end, tracks, house });
  } else applyGenerated(show, result);
  app.select(null);
  app.changed();
  const named = FEELS[feel].label.toLowerCase();
  status(`Generated ${/^[aeiou]/.test(named) ? "an" : "a"} ${named} show for ${lights.length} light${lights.length === 1 ? "" : "s"}`
    + (part ? ` from ${fmtTime(part.start)} to ${fmtTime(part.end)}` : "") + ". Try again for another, Ctrl+Z to undo");
}

// Generate with the AI: the whole show from the song, its sections and their notes, in one request.
async function generateWithAI({ colors, paletteName, style, house, build, maxBars = prefs.get("genMaxBars", 4), part = null, note = "",
  feel = "surprise", again = false }) {
  // A window over the editor while the AI works, so it's plain it's busy and nothing is changed
  // underneath it; Cancel (or Esc) stops waiting and leaves the show as it was.
  if (!aiLights().some((l) => !l.house)) { status("Add your lights under Setup → Devices first", "hint"); return; }
  const busy = busyWindow(`Generating ${app.show.name || "your show"}`);
  if (songBuffer && !app.show.beats.length && !app.show.sections?.length) {
    busy.say("Listening to the song first…");
    const heard = await analyseSong({ cancelled: () => busy.cancelled });
    if (!heard || busy.cancelled) { busy.close(); return; }
  }
  const pace = { calm: "calm and gentle, with slow movement", balanced: "balanced, building with the music",
    lively: "lively, with lots of movement on the beat" }[style] || "balanced";
  const mood = FEELS[takeFeel(feel, { hint: feelFor(await songSounds(app.show.audio)), again })];
  const avoid = await recentLooks();
  const span = part ? `the part of the song from ${fmtTime(part.start)} to ${fmtTime(part.end)} only` : "the whole song";
  const request = `Make a complete light show for ${span}${build ? "" : " on every light"}. Use the "${paletteName}" colours `
    + `(${colors.join(", ")}). Keep it ${pace}: quiet sections soft, loud sections bright and on the beat, and the `
    + "same looks each time a section comes back. Change looks on bar lines. Follow each section's notes."
    + (build ? " Build it up as a person would: in quiet sections use only one or a few lights and leave the rest "
      + "dark; bring more lights in as the music builds, adding them on bar lines; use every light together only "
      + "in the loudest sections and the chorus. Keep the parts of one light (named Light · Part) on or off together." : "")
    + (house ? " Add sweeps across the house as the music lifts into louder sections." : "")
    + ` Make it feel ${mood.label.toLowerCase()}: lean towards effects such as ${mood.likes.slice(0, 6).join(", ")}.`
    + (avoid.length ? ` Their other recent shows lean on ${avoid.join(", ")}, so use those little or not at all.` : "")
    + " Before placing any clips, decide one idea for the whole show in a line (a picture or a little story, such as"
    + " \"a frosty night that thaws into a party\") and keep every section true to it. Start your summary with that idea."
    + (note ? ` Also, from the person making the show: ${note}` : "");
  // Clips longer than Longest effect are cut at bar lines here, rather than asking the AI for more,
  // shorter clips, which could run past how much it may write in one reply.
  // For a part, only what lands inside it is kept, and only the part is cleared first.
  const tidy = (placed) => placed.flatMap(({ trackIndex, clip }) => splitLong(part ? partOf([clip], part.start, part.end) : [clip], {
    maxBars, colors, bars: app.show.bars || [], bps: (app.show.tempo || 120) / 60,
  }).map((c) => ({ trackIndex, clip: c })));
  const selectionFor = part ? (lights) => {
    const mine = part.tracks && lights.some((l) => !l.house && part.tracks.has(l.trackIndex));
    return { start: part.start, end: part.end,
      lights: lights.filter((l) => (l.house ? house : !mine || part.tracks.has(l.trackIndex))).map((l) => l.name) };
  } : null;
  try {
    await describe(request, selectionFor, { replaceAll: !part, clearPart: part, what: part ? "this part" : "the show", busy, tidy });
  } finally {
    busy.close();
  }
}

// A window that covers the editor while something long runs: a spinner, what's happening with a
// running count of seconds, and Cancel. Returns {say(text), close(), signal, cancelled}.
function busyWindow(title) {
  const dlg = document.createElement("dialog");
  dlg.className = "effect-dialog busy-dialog";
  dlg.setAttribute("aria-labelledby", "busy-title");
  const h = document.createElement("h3");
  h.id = "busy-title";
  h.textContent = title;
  const row = document.createElement("p");
  row.className = "busy-row";
  const spin = document.createElement("span");
  spin.className = "spinner";
  const text = document.createElement("span");
  text.setAttribute("aria-live", "polite");
  row.append(spin, text);
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = "Nothing in the show changes until it's done. Cancel stops waiting and keeps the show as it is.";
  const ctl = new AbortController();
  const cancel = button("Cancel", () => stop(), "ghost");
  const actions = document.createElement("div");
  actions.className = "insp-actions";
  actions.append(cancel);
  dlg.append(h, row, hint, actions);
  const started = performance.now();
  let what = "";
  const tick = () => {
    const secs = Math.round((performance.now() - started) / 1000);
    text.textContent = `${what} ${secs} s`;
  };
  const timer = setInterval(tick, 1000);
  const state = {
    signal: ctl.signal,
    cancelled: false,
    say(t) { what = t; tick(); },
    close() {
      clearInterval(timer);
      if (dlg.open) dlg.close();
      dlg.remove();
    },
  };
  function stop() {
    state.cancelled = true;
    ctl.abort();
    state.close();
    status("Cancelled. Your show is as it was", "hint");
  }
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); stop(); }); // Esc
  document.body.append(dlg);
  dlg.showModal();
  cancel.focus();
  state.say("Getting ready…");
  return state;
}

// Presets from a description in words: the AI suggests a few, shown with live previews on the Presets
// tab until you keep the ones you like.
let aiPresetIdeas = [];

async function describePresets(e) {
  e.preventDefault();
  const request = $("ai-preset-request").value.trim();
  if (!request) { $("ai-preset-request").focus(); return; }
  // Presets are for any light, so not the effects made for matrices.
  const context = { effects: effectsForAI({ matrix: false }), palettes: allPalettes().map((p) => ({ name: p.name, colors: p.colors })) };
  const done = aiWorking($("btn-ai-preset"), $("ai-preset-request"), $("ai-preset-hint"), "presets");
  let reply;
  try {
    reply = await api("api/ai/presets", { method: "POST", json: { request, context } });
  } catch (err) {
    done(err.message, true);
    return;
  }
  const { presets, skipped } = checkPresets(reply);
  aiPresetIdeas = presets;
  const extra = skipped.length ? ` (left out ${skipped.length}: ${[...new Set(skipped)].slice(0, 2).join("; ")})` : "";
  const message = `${reply.summary || `Made ${presets.length} presets`}${extra}`;
  done(presets.length ? `✓ ${message} Keep the ones you like.` : message, !presets.length);
  renderPresetsTab();
}

function renderAiPresetIdeas() {
  const box = $("ai-preset-ideas");
  box.replaceChildren();
  const dev = presetPreviewDev();
  for (const idea of aiPresetIdeas) {
    const card = document.createElement("div");
    card.className = "ai-preset-idea";
    const strip = document.createElement("canvas");
    strip.className = "fx-strip";
    const name = document.createElement("span");
    name.className = "ai-preset-idea-name";
    name.textContent = idea.name;
    const fx = document.createElement("span");
    fx.className = "hint";
    fx.textContent = EFFECTS[idea.effect].label;
    const actions = document.createElement("div");
    actions.className = "insp-actions";
    const drop = () => { aiPresetIdeas = aiPresetIdeas.filter((x) => x !== idea); };
    actions.append(
      button("Keep", () => {
        const kept = asPreset({ ...idea, name: freePresetName(idea.effect, idea.name) });
        app.myPresets.push(kept);
        presetEditing = kept;
        drop();
        savePresets();
        renderPresetsTab();
        status(`Kept ★ ${kept.name} as a ${EFFECTS[idea.effect].label} preset`);
      }, "primary"),
      button("Dismiss", () => { drop(); renderPresetsTab(); }, "ghost"),
    );
    card.append(strip, name, fx, actions);
    presetTabPreview.items.push({ canvas: strip, clip: presetClip(idea), dev });
    box.append(card);
  }
}

// Palettes from a description in words: the AI suggests a few, shown on the Palettes tab until you
// keep the ones you like.
let aiPaletteIdeas = [];

async function describePalettes(e) {
  e.preventDefault();
  const request = $("ai-palette-request").value.trim();
  if (!request) { $("ai-palette-request").focus(); return; }
  const context = { palettes: allPalettes().map((p) => ({ name: p.name, colors: p.colors })) };
  const done = aiWorking($("btn-ai-palette"), $("ai-palette-request"), $("ai-palette-hint"), "palettes");
  let reply;
  try {
    reply = await api("api/ai/palettes", { method: "POST", json: { request, context } });
  } catch (err) {
    done(err.message, true);
    return;
  }
  const { palettes, skipped } = checkPalettes(reply);
  aiPaletteIdeas = palettes;
  const extra = skipped.length ? ` (left out ${skipped.length}: ${skipped.slice(0, 2).join("; ")})` : "";
  const message = `${reply.summary || `Made ${palettes.length} palettes`}${extra}`;
  done(palettes.length ? `✓ ${message} Keep the ones you like.` : message, !palettes.length);
  renderPalettes();
}

function renderAiPaletteIdeas() {
  const box = $("ai-palette-ideas");
  box.replaceChildren(...aiPaletteIdeas.map((idea) => {
    const card = document.createElement("div");
    card.className = "ai-preset-idea";
    const bar = document.createElement("div");
    bar.className = "palette-bar";
    for (const c of idea.colors) {
      const el = document.createElement("span");
      el.style.background = c;
      bar.append(el);
    }
    const name = document.createElement("span");
    name.className = "ai-preset-idea-name";
    name.textContent = idea.name;
    const actions = document.createElement("div");
    actions.className = "insp-actions";
    const drop = () => { aiPaletteIdeas = aiPaletteIdeas.filter((x) => x !== idea); };
    actions.append(
      button("Keep", () => {
        const kept = { name: uniqueName(idea.name), colors: [...idea.colors] };
        app.palettes.push(kept);
        drop();
        savePalettes();
        renderPalettes();
        status(`Kept ${kept.name} in your palettes`);
      }, "primary"),
      button("Dismiss", () => { drop(); renderPalettes(); }, "ghost"),
    );
    card.append(bar, name, actions);
    return card;
  }));
}

// Section notes on this device (notesworker.js): a small model this browser keeps, used instead of
// Claude or Home Assistant when it's downloaded here, this browser can run it, and Setup → AI says to.
const deviceNotes = {
  worker: null, kept: false, gpu: null, busy: null, queue: Promise.resolve(), asked: 0, pending: null,
  ready() { return this.kept && this.gpu === "ok" && prefs.get("notesWith", "device") !== "ai"; },
  // Stopping it fails the request in hand (a stopped worker never answers, and the next would wait on it).
  stop(why = "the notes model was stopped") {
    this.worker?.terminate();
    this.worker = null;
    const p = this.pending;
    this.pending = null;
    p?.(new Error(why));
  },
  // One request at a time; `progress(stage, done)` hears how it's going. Writing that takes longer than
  // `limit` (a stuck graphics chip, say) stops the model, so nothing waits on it for ever.
  ask(msg, progress = () => {}, limit = 0) {
    const run = () => new Promise((resolve, reject) => {
      const id = ++this.asked;
      this.worker ||= new Worker(new URL("./notesworker.js", import.meta.url), { type: "module" });
      const timer = limit && setTimeout(() => this.stop("it took too long, so it was stopped"), limit);
      const done = (fn, v) => { clearTimeout(timer); this.pending = null; fn(v); };
      this.pending = (e) => done(reject, e);
      this.worker.onmessage = ({ data }) => {
        if (data.id !== id) return; // from a request that has already given up
        if (data.stage) progress(data.stage, data.done);
        else if (data.error) done(reject, new Error(data.error));
        else done(resolve, data);
      };
      this.worker.onerror = (e) => this.stop(e.message || "the notes model stopped");
      this.worker.postMessage({ ...msg, id });
    });
    const p = this.queue.then(run, run);
    this.queue = p.catch(() => {});
    return p;
  },
};

// Anything else on the graphics chip (splitting, lining up words) frees the notes model first.
// Not while it's busy outside a turn (downloading, or checking this browser can run it): that doesn't
// hold the chip for long, and stopping it would undo the download.
beforeGpuTurn((who) => { if (who !== "notes" && !deviceNotes.pending) deviceNotes.stop(); });

// What the notes model's failure means, without the graphics chip's own words.
const notesProblem = (e) => (/webgpu|ortrun|compute pipeline|external instance/i.test(e?.message || "")
  ? "the graphics chip stopped it (it may have been busy). Describe sections tries again" : e?.message || String(e));

async function deviceSectionNotes(sections, traits, song, say = null) {
  const asks = devicePrompts(sections, traits, song);
  if (!asks.length) return null;
  try {
    const tell = say || ((text) => status(text));
    const { written } = await gpuTurn(() => deviceNotes.ask({ write: asks.map(({ index, messages }) => ({ index, messages })), maxTokens: 160 },
      (stage, done) => (stage === "load" ? tell("Loading the notes model on this device…", null)
        : tell(`Writing section notes on this device… ${Math.round((done || 0) * 100)}%`, done || 0)), (2 + asks.length) * 60000), "notes");
    const got = describeWithAI(sections, traits, fromDevice(written));
    if (!got.used) {
      console.info("HA-liday Show: the notes model wrote", written); // so its answers can be looked at
      status("The notes model's answer couldn't be used, so the section notes stay as they were", "hint");
    }
    return got;
  } catch (e) {
    status(`The notes model couldn't write the notes, so they stay as they were: ${notesProblem(e)}`, "hint");
    return null;
  }
}

async function renderNotesCard({ check = false } = {}) {
  if (check) {
    try { Object.assign(deviceNotes, await deviceNotes.ask({ check: true })); } catch { deviceNotes.gpu = "none"; }
  }
  const { kept, gpu, busy } = deviceNotes;
  $("notes-state").textContent = busy ? busy
    : gpu === null ? "Checking…"
      : gpu === "none" ? "This browser can't run it: use Chrome or Edge on a computer."
        : gpu === "no-f16" ? "This computer's graphics chip can't run it."
          : kept ? "✓ Downloaded" : "";
  $("notes-state").className = kept && !busy ? "song-badge ok" : "hint";
  $("notes-download").hidden = kept || gpu !== "ok";
  $("notes-download").disabled = !!busy;
  $("notes-forget").hidden = !kept || !!busy;
  $("notes-with").value = prefs.get("notesWith", "device");
}

$("notes-download").addEventListener("click", async () => {
  navigator.storage?.persist?.().catch(() => {}); // so the browser keeps it rather than clearing it when space runs low
  deviceNotes.busy = "Downloading… 0%";
  renderNotesCard();
  try {
    await deviceNotes.ask({ download: true }, (stage, done) => {
      deviceNotes.busy = `Downloading… ${Math.round((done || 0) * 100)}% (you can carry on meanwhile)`;
      $("notes-state").textContent = deviceNotes.busy;
    });
    deviceNotes.busy = null;
    prefs.set("notesModelHere", true);
    status("The notes model is downloaded: Detect and Describe sections will use it");
  } catch (e) {
    deviceNotes.busy = null;
    status(`Couldn't download the notes model: ${e.message}`, true);
  }
  renderNotesCard({ check: true }).then(renderAiModels);
});
$("notes-forget").addEventListener("click", async () => {
  await deviceNotes.ask({ forget: true }).catch(() => {});
  deviceNotes.stop();
  prefs.set("notesModelHere", false);
  renderNotesCard({ check: true }).then(renderAiModels);
});
$("notes-with").addEventListener("change", (e) => prefs.set("notesWith", e.target.value));
// Only browsers that have downloaded it look at start-up (the rest when Setup → AI is opened).
if (prefs.get("notesModelHere", false)) renderNotesCard({ check: true });

$("ai-with").addEventListener("change", async (e) => {
  try {
    await api("api/ai/with", { method: "PUT", json: { with: e.target.value } });
    await loadAiStatus();
    status(`Writing with ${e.target.value === "ha" ? "Home Assistant's AI Task" : "Claude"} from now on`, "saved");
  } catch (err) { status(`Couldn't change it: ${err.message}`, true); }
});

// Setup → AI: the models that run in this browser, whether it has each, and getting them ahead of time.
// The stems worker (stemsworker.js) keeps them; a short-lived one answers here.
const aiModels = { busy: null };
function modelsWorker(msg, progress = () => {}) {
  return new Promise((resolve, reject) => {
    const w = new Worker(new URL("./stemsworker.js", import.meta.url), { type: "module" });
    const done = (fn, v) => { w.terminate(); fn(v); };
    w.onmessage = ({ data }) => {
      if (data.error) done(reject, new Error(data.error));
      else if (data.stage === "download") progress(data.done);
      else done(resolve, data);
    };
    w.onerror = (e) => done(reject, new Error(e.message || "it couldn't start in this browser"));
    w.postMessage(msg);
  });
}
const modelRows = () => [...document.querySelectorAll("#view-ai tr[data-models]")];
async function renderAiModels() {
  const rows = modelRows(), names = rows.flatMap((r) => r.dataset.models.split(","));
  let kept = {}, store = true;
  try { ({ kept, store } = await modelsWorker({ kept: names })); } catch { store = false; }
  let have = 0;
  for (const row of rows) {
    const mine = row.dataset.models.split(","), here = mine.every((n) => kept[n]);
    have += here ? 1 : 0;
    const cell = row.querySelector(".ai-model-state");
    if (aiModels.busy === row) continue;
    if (here) cell.replaceChildren(Object.assign(document.createElement("span"), { className: "song-badge ok", textContent: "✓ Downloaded" }));
    else if (!store) cell.replaceChildren(Object.assign(document.createElement("span"), { className: "hint", textContent: "Downloads when it's used" }));
    else cell.replaceChildren(button("Download", () => getModels([row]), "small"));
  }
  // The notes model only counts where this browser can run it.
  const notes = deviceNotes.kept ? 1 : 0, all = rows.length + (deviceNotes.gpu === "ok" || notes ? 1 : 0);
  const badge = $("ai-browser-state");
  badge.textContent = !store ? "Downloads when used" : have + notes === all ? "✓ All downloaded" : `${have + notes} of ${all} downloaded`;
  badge.className = `song-badge ${store && have + notes === all ? "ok" : "original"}`;
  $("ai-get-all").hidden = !store || (have === rows.length && (deviceNotes.kept || deviceNotes.gpu !== "ok"));
  $("ai-forget-all").hidden = !store || (!have && !notes);
  $("ai-models-note").textContent = store ? ""
    : "This browser can't keep the models, as HA-liday Show isn't open over https here: each one is downloaded when it's used.";
}
async function getModels(rows) {
  if (aiModels.busy) return;
  for (const row of rows) {
    aiModels.busy = row;
    const cell = row.querySelector(".ai-model-state");
    const say = (done) => { cell.textContent = `Downloading… ${Math.round(done * 100)}%`; };
    say(0);
    try { await modelsWorker({ fetch: row.dataset.models.split(",") }, say); } catch (e) {
      status(`Couldn't download it: ${e.message}`, true);
    }
    aiModels.busy = null;
    await renderAiModels();
  }
}
$("ai-get-all").addEventListener("click", async () => {
  navigator.storage?.persist?.().catch(() => {}); // so the browser keeps them rather than clearing them when space runs low
  const todo = modelRows().filter((r) => !r.querySelector(".song-badge.ok"));
  await getModels(todo);
  if (!$("notes-download").hidden) $("notes-download").click();
});
$("ai-forget-all").addEventListener("click", async () => {
  if (!(await askYes("Remove the AI models from this browser? They're downloaded again when they're next used.", { yes: "Remove" }))) return;
  await modelsWorker({ forget: true }).catch(() => {});
  if (deviceNotes.kept) $("notes-forget").click();
  await renderAiModels();
});

// Describe it: effects from a request in words, made by the AI the add-on is set up with.
let aiVia = null; // how AI requests go ("claude" or "ha"), or null when no AI is set up

async function loadAiStatus() {
  let st = { via: null };
  try { st = await api("api/ai"); } catch { /* older add-on or offline */ }
  aiVia = st.via;
  const text = st.via === "claude" ? `Using Claude (${st.model}) with the API key from the app's Configuration tab.`
    : st.via === "ha" ? `Using Home Assistant's AI Task${st.entity ? ` (${st.entity})` : ""}.`
      : "Not set up yet: add a Claude API key on the app's Configuration tab, or set up an AI integration with an AI Task entity in Home Assistant.";
  $("ai-status").textContent = text;
  // Setup → AI: which one is in use, and the choice when both are set up.
  const both = Boolean(st.claude && st.entities?.length);
  $("ai-with-row").hidden = !both;
  if (both) $("ai-with").value = st.via === "ha" ? "ha" : "claude";
  const writer = $("ai-writer-state");
  writer.textContent = st.via === "claude" ? "✓ Using Claude" : st.via === "ha" ? "✓ Using Home Assistant's AI" : "Not set up";
  writer.className = `song-badge ${st.via ? "ok" : "original"}`;
  for (const td of document.querySelectorAll(".ai-writer-ready")) {
    td.replaceChildren(Object.assign(document.createElement("span"), { className: `song-badge ${st.via ? "ok" : "original"}`,
      textContent: st.via ? "✓ Ready" : "Not set up" }));
  }
  $("ai-hint").textContent = st.via ? "" : "Set up an AI under Setup → AI to use this.";
  $("ai-hint").hidden = !!st.via;
  $("ai-preset-hint").textContent = st.via ? "" : $("ai-hint").textContent;
  $("ai-preset-hint").hidden = !!st.via;
  $("ai-palette-hint").textContent = st.via ? "" : $("ai-hint").textContent;
  $("ai-palette-hint").hidden = !!st.via;
  // With no AI there's nothing for Create to do, so it shouldn't look ready to press.
  $("btn-ai").disabled = $("btn-ai-preset").disabled = $("btn-ai-palette").disabled = !st.via;
}

// The lights as the AI knows them: unique names, with the House lane when the house photo is traced.
function aiLights() {
  const seen = new Set(), traced = Object.keys(housePositionsAll()).length > 0;
  const lights = [];
  app.show.tracks.forEach((tr, i) => {
    if (tr.device === HOUSE) {
      if (traced) lights.push({ name: "House", trackIndex: i, segments: 0, house: true });
      return;
    }
    const role = aiRoles?.[tr.device];
    const dev = playingDev(tr);
    if (!dev || dev.phones) return; // the AI designs for your lights, not visitors' phones
    let name = dev.name || tr.device;
    for (let k = 2; seen.has(name.toLowerCase()); k++) name = `${dev.name || tr.device} (${k})`;
    seen.add(name.toLowerCase());
    const grid = gridOf(dev);
    lights.push({ name, trackIndex: i, segments: dev.segments, ...(isSlow(dev) ? { slow: true } : {}),
      ...(grid ? { matrix: { ...grid, shape: isTree(tr.device) ? "tree" : "panel" } } : {}), ...(role ? { role } : {}) });
  });
  return lights;
}
let aiRoles = null; // each light's role (roles.js) for the request being made

async function describeIt(e) {
  e.preventDefault();
  const request = $("ai-request").value.trim();
  if (!request) { $("ai-request").focus(); return; }
  const sel = app.selected;
  await describe(request, (lights) => {
    const names = (ts) => lights.filter((l) => ts.includes(l.trackIndex)).map((l) => l.name);
    return sel?.range ? { start: sel.range.start, end: sel.range.end, lights: names(rangeTracks(sel.range)) }
      : sel?.clip ? { start: sel.clip.start, end: sel.clip.end, lights: names([sel.track]) } : null;
  });
}

// Sends a request to the AI with the show's context and puts the clips it makes on the show.
// selectionFor(lights) gives the selection to send; replaceAll clears the lights first, as Generate does.
async function describe(request, selectionFor, { replaceAll = false, clearPart: part = null, what = "your effects", busy = null, tidy = (p) => p } = {}) {
  // The song's drum hits and lyrics up to date, and each light's role, for the AI to design with.
  await ensureVoice().catch(() => {});
  aiRoles = rolesFor(roleLanes(), await loadHouseRoles(), app.show.roles);
  const sounds = await songSounds(app.show.audio);
  const lights = aiLights();
  if (!lights.some((l) => !l.house)) { status("Add your lights under Setup → Devices first", "hint"); return; }
  const selection = selectionFor ? selectionFor(lights) : null;
  const show = app.show, duration = app.duration();
  const context = buildContext({ show, lights, duration, selection, palettes: allPalettes(), sounds });
  const done = aiWorking(undefined, undefined, undefined, what);
  status(`Asking the AI to make ${what}…`);
  busy?.say(`The AI is designing ${what} from the song and its notes (usually under a minute)…`);
  let reply;
  try {
    reply = await api("api/ai/clips", { method: "POST", json: { request, context }, signal: busy?.signal });
  } catch (err) {
    if (busy?.cancelled) { done("Cancelled. Nothing was changed"); return; }
    done(err.message, true);
    status(err.message, true);
    return;
  }
  if (show !== app.show || busy?.cancelled) { done(""); return; } // another show was opened, or Cancel
  const checked = checkClips(reply, lights, duration), skipped = checked.skipped;
  // The AI can't see what each light can show, so clips that won't work on theirs are left out.
  const placed = tidy(checked.placed.filter(({ trackIndex, clip }) => {
    if (clipFitOn(clip, trackIndex).level !== "no") return true;
    skipped.push(`${EFFECTS[clip.effect].label} won't work on ${trackName(trackIndex)}`);
    return false;
  }));
  if (placed.length) {
    if (replaceAll) for (const l of lights) show.tracks[l.trackIndex].clips = [];
    // Generating a part: the lights it was for are cleared there, and only there, first.
    if (part) {
      const names = new Set(selection?.lights || []);
      for (const l of lights) {
        if (names.size && !names.has(l.name)) continue;
        const tr = show.tracks[l.trackIndex];
        tr.clips = clearPart(tr.clips, part.start, part.end);
      }
    }
    placeClips(show, placed);
    app.select(null);
    app.changed();
  }
  const extra = skipped.length ? ` (left out ${skipped.length}: ${[...new Set(skipped)].slice(0, 2).join("; ")})` : "";
  const message = `${reply.summary || `Added ${placed.length} effects`}${extra}`;
  done(placed.length ? `✓ ${message}` : message, !placed.length);
  status(message, placed.length ? "info" : "hint");
}

// A button showing that what it started is still going: a spinner and `label` (changed with the
// returned function's .say(label)) until the returned function is called. It ignores presses meanwhile.
function busyButton(btn, label) {
  const was = btn.innerHTML;
  const say = (text) => { btn.innerHTML = `<span class="spinner" aria-hidden="true"></span> ${text}`; };
  btn.classList.add("busy");
  btn.setAttribute("aria-busy", "true");
  say(label);
  const done = () => {
    btn.classList.remove("busy");
    btn.removeAttribute("aria-busy");
    if (btn.innerHTML.includes('class="spinner"')) btn.innerHTML = was;
  };
  done.say = say;
  return done;
}

// Lets the browser draw (a busy button, say) before something that keeps it busy, like baking.
const drawn = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r)));

// Shows that the AI is working (a spinner and a running count of seconds in the panel) until the
// returned function is called with the outcome to leave there.
function aiWorking(btn = $("btn-ai"), input = $("ai-request"), hint = $("ai-hint"), what = "your effects") {
  const label = btn.innerHTML;
  btn.disabled = input.disabled = true;
  btn.innerHTML = `<span class="spinner"></span> Working…`;
  hint.hidden = false;
  hint.classList.remove("error");
  const started = performance.now();
  const tick = () => {
    const secs = Math.round((performance.now() - started) / 1000);
    hint.textContent = `Asking the AI to make ${what}… ${secs} s (usually 10 to 60 seconds)`;
  };
  tick();
  const timer = setInterval(tick, 1000);
  return (message, error = false) => {
    clearInterval(timer);
    btn.disabled = input.disabled = false;
    btn.innerHTML = label;
    hint.textContent = message;
    hint.classList.toggle("error", error);
  };
}

function frame() {
  if (app.playing) {
    app.time = currentTime();
    const end = playEnd();
    if (app.time >= end) {
      if (app.loop && !app.remote) {
        app.seek(app.region ? app.region.start : 0);
        // The add-on's player stops at the end of the show, so start it again for the next lap.
        // A scene goes round on the lights by itself.
        if (!app.region && lightsOn() && !app.sceneId) {
          api("api/player/play", { method: "POST", json: { show: app.showId, position: 0, offset: offset() } })
            .catch(() => {});
        }
      } else {
        app.time = end;
        stop();
      }
    }
    timeline.follow(app.time);
  }
  $("clock").textContent = fmtTime(app.time);
  timeline.drawPlayhead();
  drawPreview();
  drawHouse();
  drawClipPreview();
  drawPickerPreviews();
  requestAnimationFrame(frame);
}

// wiring ----------------------------------------------------------------------
// Library and Setup each hold several pages; each remembers the page last open in it.
// Each editor's list is a Library page; older links and history may still name the lists the
// editors had of their own.
const EDITOR_LIST = { editor: "shows", music: "songs", playlist: "playlists", scene: "scenes" };
const LIBRARY_LIST = { showlist: "shows", songlist: "songs", playlistlist: "playlists", scenelist: "scenes" };
const SECTIONS = { library: ["shows", "scenes", "songs", "samples", "pictures", "faces", "palettes", "presets", "playlists"], setup: ["devices", "speakers", "house", "editors", "livemusic", "ai", "data", "settings", "labs"] };
const sectionPage = { library: "shows", setup: "devices" };

// Opens a tab (editor, music, library, setup) or a page in Library or Setup (devices, palettes…).
let livePreviewing = false;
function showView(view, { push = true } = {}) {
  view = LIBRARY_LIST[view] || view;
  // An editor with nothing open in it shows that list in the Library, where things are opened from.
  const open = { editor: app.chosen, music: app.songChosen, playlist: app.playlistChosen, scene: app.sceneChosen };
  if (view in open && !open[view]) view = EDITOR_LIST[view];
  if (view === "labs" && !labsOn()) view = "settings";
  if (view === "public" && $("tab-public").hidden) view = "settings";
  if (view === "ai") { renderNotesCard({ check: true }).then(renderAiModels); loadAiStatus(); }
  // Live music effects move to what a WLED hears (or a made-up song) while a scene is being edited.
  const live = (view === "scene" && app.sceneChosen) || (view === "editor" && !!app.sceneId);
  if (live !== livePreviewing) { livePreviewing = live; if (live) startLivePreview(api); else stopLivePreview(); }
  const section = Object.keys(SECTIONS).find((k) => SECTIONS[k].includes(view));
  if (section) sectionPage[section] = view;
  const page = SECTIONS[view] ? sectionPage[view] : view;
  const top = section || view;
  // The editors are opened from the Library, so they light its tab.
  const lit = top in EDITOR_LIST ? "library" : top;
  for (const t of document.querySelectorAll(".tab")) {
    t.classList.toggle("active", t.dataset.view === lit);
    if (t.dataset.view === lit) t.scrollIntoView({ block: "nearest", inline: "nearest" }); // on a phone the tab row scrolls
  }
  for (const t of document.querySelectorAll(".subtab[data-view]")) t.classList.toggle("active", t.dataset.view === page);
  for (const k of Object.keys(SECTIONS)) $(`section-${k}`).hidden = k !== top;
  for (const v of ["editor", "music", "playlist", "scene", "public", "schedule", ...Object.values(SECTIONS).flat()]) $(`view-${v}`).hidden = v !== page;
  if (page !== "songs") closeSongPlayer();
  if (page === "songs") $("view-songs").append($("songs-block"));
  if (page === "shows") renderShowLists();
  // Going back to the shows (← All shows, or the browser's Back) puts the show away, so it stops too.
  if (page === "shows" && !app.chosen && app.playing) stop();
  if (page === "songs") renderSongsPage();
  if (page === "scenes") sceneEd.refresh();
  if (page === "scene") sceneEd.draw(); else { sceneEd.stopPreview(); sceneEd.flush(); }
  if (page === "samples") renderSamplesPage(); else stopSample();
  if (page === "pictures") renderPicturesPage();
  if (page === "faces") renderFacesPage();
  if (page === "music") refreshAudio().catch(() => {}).then(() => music.show()); else music.hide();
  if (page === "speakers") { loadSpeakers(); loadLateSpeaker(); }
  // A season switched from Home Assistant since: show it as it is now.
  if (page === "devices") {
    api("api/seasons").then((list) => {
      if (JSON.stringify(list) === JSON.stringify(app.seasons)) return;
      app.seasons = list;
      house.away = awayIds(app.deviceList, app.seasons);
      renderDevices();
    }).catch(() => {});
  }
  if (page === "devices") loadPreshowLast();
  if (page === "house") renderHouseLights();
  if (page === "data") renderCopies();
  if (page === "settings") loadPublic();
  if (page === "livemusic") startLiveMusic(); else stopLiveMusic();
  if (page === "public") {
    loadPublic({ items: true });
    const frame = $("pub-preview-frame");
    if (!frame.src) frame.src = "public-preview/";
  }
  if (page === "scenes" || page === "scene") api("api/schedule").then((st) => { scheduleState = st; updateScheduleLinks(); sceneEd.drawLists?.(); }).catch(() => {});
  if (page === "schedule") {
    schedReady = loadPlaylists().then(() => schedPage.load()).then(() => schedPage.draw());
  } else schedPage.flush();
  if (["playlists", "playlist", "schedule"].includes(page)) { if (page !== "schedule") loadPlaylists(); } else stopPlaylistWatch();
  if (page === "editor") { layoutPreview(); timeline.layout(); loadSongMarks(); }
  rememberPage(page, push);
  helpPageChanged();
  if (page in EDITOR_LIST) lastEditor = page;
  showResume();
}

// Out of an editor with something still open in it: a button in the top bar goes back to it.
let lastEditor = null;
function showResume() {
  const b = $("btn-resume");
  const open = { editor: app.chosen && !app.sceneId, music: app.songChosen, playlist: app.playlistChosen, scene: app.sceneChosen };
  const name = lastEditor && !(shownPage in EDITOR_LIST) && open[lastEditor] && ({
    editor: () => app.show?.name, music: () => $("music-name").value || music.base?.path.split("/").pop(),
    playlist: () => openPlaylist()?.name, scene: () => $("sc-name").value,
  })[lastEditor]?.();
  b.hidden = !name;
  if (!name) return;
  const what = { editor: "show", music: "song", playlist: "playlist", scene: "scene" }[lastEditor];
  b.textContent = `↩ ${name}`;
  b.title = `Back to the ${what} you were editing`;
  b.setAttribute("aria-label", `Back to the ${what} ${name}`);
}

// The browser's Back and Forward move between pages of HA-liday Show (inside Home Assistant too:
// the app's frame shares the tab's history), instead of leaving it. Each page visited is an entry,
// named in the address after # and numbered, so a refused Back can be undone step for step.
let shownPage = null, undoing = false, navigating = false;
let shownN = (() => { try { return Number.isInteger(history.state?.n) ? history.state.n : 0; } catch { return 0; } })();
const isPage = (p) => typeof p === "string" && /^[a-z]+$/.test(p) && !!$(`view-${LIBRARY_LIST[p] || p}`);

// Where you were, kept in this browser: Home Assistant opens the app afresh, with no #page, each
// time you come back to it, so it reopens there (and the show, song or playlist you had open).
function rememberPlace() {
  if (!shownPage) return;
  const ref = music.base && { source: music.base.source, path: music.base.path };
  prefs.set("place", { page: shownPage, playlist: openPlaylistId, draft: music.draft?.id || null, song: ref || null,
    scene: sceneEd.id || null, editScene: app.sceneId || null });
}
addEventListener("pagehide", rememberPlace);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") rememberPlace(); });

function rememberPage(page, push) {
  if (page === shownPage && push) return;
  const first = shownPage === null;
  shownPage = page;
  rememberPlace();
  try {
    if (push && !first) history.pushState({ page, n: (shownN += 1) }, "", `#${page}`); // drops any Forward
    // Coming back to a list keeps which of its folders this step was in, for Forward and Back.
    else history.replaceState({ page, n: shownN, ...(history.state?.page === page && "folder" in history.state ? { folder: history.state.folder } : {}) }, "", `#${page}`);
  } catch { /* a sandboxed frame may refuse; the pages still work */ }
}

// Back or Forward: go to that page as the app's own buttons would, asking first where they would.
async function pageFromHistory(e) {
  if (undoing) { undoing = false; return; } // the browser putting back a refused move
  const named = e.state?.page || location.hash.slice(1);
  const page = LIBRARY_LIST[named] || named;
  const n = Number.isInteger(e.state?.n) ? e.state.n : shownN;
  // Undo the move (all its steps) and stay where you are.
  const refuse = () => {
    if (n === shownN) return;
    undoing = true;
    history.go(shownN - n);
  };
  // Back or Forward between folders of the list you're on.
  if (page === shownPage && page in FOLDER_LISTS && !navigating) {
    shownN = n;
    goFolder(page, e.state?.folder || "", { push: false });
    return;
  }
  if (!isPage(page) || navigating || document.querySelector("dialog[open]")) {
    refuse();
    // Back while the AI is generating is how you'd stop it on a phone: it's Cancel.
    document.querySelector(".busy-dialog[open] .insp-actions button")?.click();
    return;
  }
  navigating = true;
  try {
    // Back (not Forward) from an editor to its Library page puts the open thing away, as ← All … does.
    const back = n < shownN;
    if (back && shownPage === "editor" && page === "shows") {
      if (!(await confirmDiscard())) { refuse(); return; }
      app.chosen = false;
    }
    if (back && shownPage === "music" && page === "songs") {
      await music.flush();
      if (music.unsaved && !(await askYes("Your last change to the draft couldn't be kept (is HA-liday Show still running?). Leave it anyway?", { yes: "Leave anyway" }))) { refuse(); return; }
      app.songChosen = false;
    }
    if (back && shownPage === "playlist" && page === "playlists") app.playlistChosen = false;
    // Forward again to the show, song or playlist that was open.
    if (page === "playlist" && !app.playlistChosen && openPlaylist()) app.playlistChosen = true;
    if (page === "editor" && !app.chosen && app.showId) app.chosen = true;
    if (page === "music" && !app.songChosen && music.base) app.songChosen = true;
    shownN = n;
    showView(page, { push: false }); // also puts the page that actually showed in the address
    if (shownPage === "shows") renderShowLists();
  } finally {
    navigating = false;
  }
}

function wire() {
  // Windows live at the top of the page, so they can open over any tab (the setup guide opens
  // Add a light and Add a speaker from the editor).
  for (const d of document.querySelectorAll(".view dialog")) document.body.append(d);
  for (const tab of document.querySelectorAll(".tab, .subtab[data-view]")) tab.addEventListener("click", () => showView(tab.dataset.view));
  wireSongPlayer();
  addLayoutSwitches(prefs);
  $("btn-new-group").addEventListener("click", () => openGroupWindow(null));
  $("btn-resume").addEventListener("click", () => lastEditor && showView(lastEditor));

  $("show-name").addEventListener("change", (e) => {
    app.show.name = e.target.value.trim() || "Untitled show";
    app.changed();
    renderSaveState();
  });
  $("btn-save").addEventListener("click", saveClicked);
  $("song-filter").addEventListener("input", drawSongRows);
  for (const b of document.querySelectorAll("#song-show button")) {
    b.addEventListener("click", () => { prefs.set("songShow", b.dataset.show); drawSongRows(); });
  }
  $("btn-add-song").addEventListener("click", openAddSong);
  $("btn-prepare-songs").addEventListener("click", () => prepareAllSongs());
  $("btn-new-mashup").addEventListener("click", () => newMashup());
  $("parts-queue-stop").addEventListener("click", () => { partsLine.stopped = true; partsLine.queue = []; partsLine.stop?.(); showPartsLine("Stopping…"); });
  $("btn-add-sample").addEventListener("click", () => $("sample-upload").click());
  $("btn-new-sample-folder").addEventListener("click", () => newFolder("samples"));
  $("sample-upload").addEventListener("change", (e) => { const files = [...e.target.files]; e.target.value = ""; if (files.length) addSamples(files); });
  $("btn-new-folder").addEventListener("click", () => newFolder("songs"));
  $("as-form").addEventListener("submit", asSubmit);
  $("as-back").addEventListener("click", () => asStep(1));
  $("as-name").addEventListener("input", () => { addSong.named = true; });
  $("as-file").addEventListener("change", (e) => { asFilePicked(e.target.files[0]); e.target.value = ""; });
  for (const b of document.querySelectorAll("[data-as=cancel]")) b.addEventListener("click", () => $("add-song-dialog").close());
  // Not while it's uploading or listening: the song would be half added.
  $("add-song-dialog").addEventListener("cancel", (e) => { if (addSong.busy) { e.preventDefault(); addSong.finish?.(); } });
  $("btn-all-songs").addEventListener("click", async () => {
    await music.flush();
    if (music.unsaved && !(await askYes("Your last change to the draft couldn't be kept (is HA-liday Show still running?). Leave it anyway?", { yes: "Leave anyway" }))) return;
    if (!music.unsaved) await music.putAway();
    app.songChosen = false;
    showView("music");
  });
  $("btn-all-shows").addEventListener("click", async () => {
    if (!(await confirmDiscard())) return;
    const id = app.showId;
    app.chosen = false;
    showView("editor");
    await renderShowLists();
    if (id) focusRow(id, "open");
  });
  for (const b of document.querySelectorAll("[data-scene-new]")) b.addEventListener("click", () => sceneEd.newScene());
  $("sc-back").addEventListener("click", () => sceneEd.close());
  $("sc-name").addEventListener("change", (e) => sceneEd.rename(e.target.value));
  $("sc-same").addEventListener("change", (e) => sceneEd.setSame(e.target.checked));
  $("sc-advanced").addEventListener("click", () => sceneEd.toAdvanced());
  $("lm-source").addEventListener("change", (e) => saveLiveMusic({ source: e.target.value }));
  $("lm-from").addEventListener("change", (e) => saveLiveMusic({ from: Number(e.target.value) }));
  $("sb-back").addEventListener("click", () => leaveScene());
  $("sb-when").addEventListener("click", openSceneWhen);
  $("sb-react").addEventListener("click", openSceneReact);
  $("sb-basic").addEventListener("click", () => leaveScene(true));
  $("sb-loop").addEventListener("change", (e) => {
    const v = Math.min(Math.max(Math.round(Number(e.target.value)) || 20, 1), 600);
    e.target.value = v;
    // Effects past the new end are cut to it, so the scene goes round where you said.
    for (const t of app.show.tracks) {
      t.clips = t.clips.filter((c) => c.start < v);
      for (const c of t.clips) c.end = Math.min(c.end, v);
    }
    app.show.duration = v;
    app.changed();
  });
  for (const b of document.querySelectorAll("[data-show-health]")) b.addEventListener("click", openShowHealth);
  for (const b of document.querySelectorAll("[data-show-new]")) {
    b.addEventListener("click", openNewShow);
  }
  for (const b of document.querySelectorAll("[data-show-import]")) {
    b.addEventListener("click", () => { $("im-file").value = ""; $("im-file").click(); });
  }
  $("im-file").addEventListener("change", (e) => { if (e.target.files[0]) importFile(e.target.files[0]); });
  $("im-form").addEventListener("submit", imSubmit);
  $("im-back").addEventListener("click", () => imStep(1));
  $("im-play").addEventListener("click", () => (imPrev.on ? imPreviewStop() : imPreviewStart()));
  $("import-dialog").addEventListener("close", imPreviewStop);
  for (const b of document.querySelectorAll("[data-im=cancel]")) b.addEventListener("click", () => $("import-dialog").close());
  $("im-add-song").addEventListener("click", () => openAddSong({ onAdded: (v) => { if (v) imp.song = v; imSongs(); } }));
  $("ns-form").addEventListener("submit", nsSubmit);
  $("ns-back").addEventListener("click", () => nsStep(Math.max(1, newShow.step - 1)));
  $("ns-find").addEventListener("input", () => nsSongs());
  $("song-find").addEventListener("input", () => renderSongList());
  $("song-find").addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); });
  $("ns-find").addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); });
  $("ns-name").addEventListener("input", () => { newShow.named = true; $("ns-name-note").textContent = ""; });
  for (const b of document.querySelectorAll("[data-ns=cancel]")) b.addEventListener("click", () => $("new-show-dialog").close());
  $("ns-upload-wrap").addEventListener("click", () => openAddSong({ onAdded: (v) => { if (v) newShow.song = v; nsSongPicked(); } }));
  $("autosave").checked = prefs.get("autosave", true);
  $("autosave").addEventListener("change", (e) => { prefs.set("autosave", e.target.checked); scheduleAutoSave(); });
  $("btn-delete").addEventListener("click", () => {
    if (!app.showId) return;
    $("show-dialog").close();
    openRemoveShow({ id: app.showId, name: app.show.name });
  });
  for (const b of document.querySelectorAll("[data-rm=close]")) b.addEventListener("click", () => $("remove-dialog").close());
  $("rm-archive").addEventListener("click", () => doRemove(false));
  $("rm-delete").addEventListener("click", () => doRemove(true));
  $("btn-show-settings").addEventListener("click", () => {
    $("btn-delete").disabled = !app.showId;
    $("show-in-progress").checked = !app.showId || app.show.in_progress === true;
    $("show-in-progress").disabled = !app.showId;
    renderShowPicture();
    fillSeasonPicker($("show-season"), app.show.season);
    renderShowPalette();
    renderShowBrightness();
    renderShowPhones();
    renderShowRoles();
    $("show-dialog").showModal();
  });
  $("show-phones").addEventListener("change", (e) => {
    if (e.target.checked) delete app.show.phones; else app.show.phones = false;
    app.changed();
    layoutPreview();
    renderShowPhones();
    drawHouse();
  });
  $("show-phones-lane").addEventListener("click", async () => {
    const at = app.show.tracks.findIndex((t) => t.device === PHONES);
    // It starts with House colour across the show, so you only design the parts you want to.
    if (at < 0) app.show.tracks.push({ device: PHONES, clips: [newClip("housecolour", 0, Math.max(app.duration(), 1))] });
    else {
      const n = app.show.tracks[at].clips.filter((c) => c.effect !== "housecolour").length;
      if (n && !(await askYes(`Remove the Phones lane and its ${n === 1 ? "effect" : `${n} effects`}? Phones go back to your house's main colour.`,
        { yes: "Remove", danger: true }))) return;
      app.show.tracks.splice(at, 1);
    }
    app.selected = null; // track numbers have moved
    ensureTracks();
    app.changed();
    renderInspector();
    renderShowPhones();
    timeline.layout();
    layoutPreview();
    drawHouse();
  });
  wireLevel($("show-brightness"), $("show-brightness-out"), (v) => setWholeLevel(app.show, v));
  $("show-season").addEventListener("change", (e) => {
    if (e.target.value) app.show.season = e.target.value; else delete app.show.season;
    app.selected = null; // lanes come and go, so track numbers move
    ensureTracks();
    app.changed();
    renderInspector();
    renderShowBrightness(); // its list of lights follows the lanes
    timeline.layout();
  });
  $("show-pic-upload").addEventListener("click", () => $("show-pic-file").click());
  $("show-pic-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (file && app.showId) await uploadShowPicture(app.showId, file);
  });
  $("show-pic-remove").addEventListener("click", async () => {
    if (!app.showId) return;
    try {
      await api(`api/shows/${encodeURIComponent(app.showId)}/picture`, { method: "DELETE" });
      status("Picture removed", "saved", "show");
    } catch (err) { status(`Couldn't remove the picture: ${err.message}`, true, "show"); }
    await renderShowLists();
    renderShowPicture();
  });
  $("show-in-progress").addEventListener("change", async (e) => {
    const on = e.target.checked;
    if (!app.showId) return; // a new show is saved in progress anyway
    if (!(await markShow(app.showId, on))) e.target.checked = !on;
  });
  $("btn-song").addEventListener("click", () => refreshAudio().catch(() => {}).then(openSongDialog));
  $("song-dialog").addEventListener("close", () => {
    const sel = $("audio-select");
    if ($("song-dialog").returnValue !== "use" || songPick === sel.value) return;
    sel.value = songPick;
    sel.dispatchEvent(new Event("change"));
  });
  // Opens the picked song in the Music editor, or Library → Songs when it's lights only.
  $("btn-song-music").addEventListener("click", () => {
    $("song-dialog").close("");
    if (songPick) editSong(JSON.parse(songPick));
    else showView("music");
  });

  $("audio-select").addEventListener("change", async (e) => {
    app.show.audio = e.target.value ? JSON.parse(e.target.value) : null;
    app.changed();
    await stop();
    await loadAudio(app.show.audio);
    await importSongInfo();
  });
  // A song added from Choose a song comes back picked, ready for Use this song.
  $("btn-song-add").addEventListener("click", () => openAddSong({ onAdded: (v) => { if (v) songPick = v; songDialogAtPick(); } }));
  $("duration").addEventListener("change", (e) => {
    app.show.duration = Math.max(1, Number(e.target.value) || 60);
    app.changed();
  });
  audio.addEventListener("ended", stop);

  $("btn-play").addEventListener("click", () => (app.playing ? stop() : play()));
  $("btn-home").addEventListener("click", () => app.seek(app.region ? app.region.start : 0));
  $("loop").checked = app.loop;
  $("loop").addEventListener("change", (e) => { app.loop = e.target.checked; prefs.set("loop", app.loop); });
  $("btn-clear-region").addEventListener("click", () => app.setRegion(null));
  $("btn-region-generate").addEventListener("click", () => generateDialog({ fill: "region" }));
  $("btn-tap").addEventListener("click", tapBeat);
  $("btn-fill-beats").addEventListener("click", fillBeats);
  $("btn-detect").addEventListener("click", detectBeats);
  $("btn-song-beats").addEventListener("click", () => importSongInfo({ quiet: false }));
  $("btn-generate").addEventListener("click", () => generateDialog());
  $("btn-generate-again").addEventListener("click", generateAgain);
  $("ai-form").addEventListener("submit", describeIt);
  $("ai-preset-form").addEventListener("submit", describePresets);
  $("ai-palette-form").addEventListener("submit", describePalettes);
  $("btn-clear-beats").addEventListener("click", async () => {
    if ((app.show.beats.length || app.show.sections?.length) && (await askYes("Remove all beat markers and sections?", { yes: "Remove", danger: true }))) {
      Object.assign(app.show, { beats: [], bars: [], sections: [] });
      app.changed();
    }
  });
  $("snap").checked = app.snap;
  $("snap").addEventListener("change", (e) => { app.snap = e.target.checked; prefs.set("snap", app.snap); });
  $("lights").checked = prefs.get("lights", true);
  $("lights").addEventListener("change", (e) => {
    prefs.set("lights", e.target.checked);
    if (!e.target.checked && app.playing) {
      (app.sceneId ? api(`api/house-scenes/${encodeURIComponent(app.sceneId)}/stop`, { method: "POST" })
        : api("api/player/stop", { method: "POST", json: { show: app.showId || "" } })).catch(() => {});
    }
  });
  $("offset").addEventListener("change", offsetChanged);
  $("output-select").addEventListener("change", async (e) => {
    await stop();
    prefs.set("editorSpeaker", e.target.value);
    renderOutput();
  });
  $("show-speaker").addEventListener("change", (e) => {
    app.show.media_player = e.target.value || null;
    app.changed();
    renderOutput();
  });
  $("default-speaker").addEventListener("change", async (e) => {
    try {
      const body = await api("api/speakers/show", { method: "PUT", json: { entity_id: e.target.value || null } });
      app.defaultSpeaker = body.show_speaker;
    } catch (err) { status(`Couldn't save the default speaker: ${err.message}`, true); }
    renderOutput();
  });
  app.zoomed = () => prefs.set("pps", app.pps);
  $("btn-zoom-in").addEventListener("click", () => timeline.zoom(1.5));
  $("btn-zoom-out").addEventListener("click", () => timeline.zoom(1 / 1.5));

  $("btn-scan").addEventListener("click", () => (addFlow.kind === "wled" ? scanWled() : scan()));
  $("ha-find").addEventListener("input", drawHaPick);
  $("ha-find").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    // Enter picks the only match, and adds what's picked.
    const rows = [...$("ha-list").querySelectorAll(".ha-row:not(:disabled)")];
    if (!haPick.picked.size && rows.length === 1) rows[0].click();
    if (haPick.picked.size) addLightNow();
  });
  $("btn-add-light").addEventListener("click", openAddLight);
  $("btn-preshow").addEventListener("click", openPreshow);
  $("btn-export-video").addEventListener("click", () => exportVideo({ id: app.showId, name: app.show.name }));
  $("help-report").addEventListener("click", () => openReport());
  $("pub-listen-timing-reset").addEventListener("click", async () => {
    try {
      const view = await api("api/public", { method: "PUT", json: { listen_offset: 0 } });
      if (publicView) publicView.listen_offset = view.listen_offset;
      drawPublicListen(view);
      status("Phones play the music as they get it again", "saved", "public");
    } catch (e) { status(`Couldn't reset the phones' timing: ${e.message}`, true, "public"); }
  });
  $("preshow-dialog").addEventListener("click", (e) => {
    if (e.target.closest("[data-preshow='close']") || e.target === $("preshow-dialog")) $("preshow-dialog").close();
  });
  $("preshow-dialog").addEventListener("close", () => {
    preshow.run++;
    preshowLetGo();
    if (preshow.timingOn) api("api/preshow/timing", { method: "POST", json: { stop: true } }).catch(() => {});
    preshow.timingOn = false;
  });
  $("btn-add-speaker").addEventListener("click", openAddSpeaker);
  $("btn-demo").addEventListener("click", tryDemo);
  $("btn-demo-remove").addEventListener("click", removeDemo);
  $("speaker-filter").addEventListener("input", renderSpeakerCandidates);
  $("speaker-dialog").addEventListener("click", (e) => {
    if (e.target.closest('[data-speaker="close"]')) $("speaker-dialog").close();
  });
  for (const b of $("add-dialog").querySelectorAll("[data-kind]")) {
    b.addEventListener("click", () => { addFlow.kind = b.dataset.kind; addStep("details"); });
  }
  $("add-dialog").addEventListener("click", (e) => {
    const what = e.target.closest("[data-add]")?.dataset.add;
    if (what === "close") $("add-dialog").close();
    else if (what === "back") addStep("kind");
    else if (what === "again") openAddLight();
    else if (what === "go") addLightNow();
  });
  $("add-dialog").addEventListener("input", () => { $("add-error").hidden = true; });
  $("add-dialog").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input") && !$("add-go").hidden) { e.preventDefault(); addLightNow(); }
  });
  $("btn-new-preset").addEventListener("click", newPreset);
  for (const b of document.querySelectorAll("[data-playlist-new]")) b.addEventListener("click", newPlaylist);
  $("btn-all-playlists").addEventListener("click", async () => {
    await flushPlaylists().catch(() => {});
    app.playlistChosen = false;
    showView("playlist");
  });
  $("pl-name").addEventListener("change", () => {
    const pl = openPlaylist();
    if (!pl) return;
    const v = $("pl-name").value.trim();
    if (!v || playlists.some((q) => q !== pl && q.name.toLowerCase() === v.toLowerCase())) {
      status("Give each playlist its own name", "hint");
      $("pl-name").value = pl.name;
      return;
    }
    pl.name = v;
    savePlaylists();
  });
  $("pl-filter").addEventListener("input", renderPlaylistBin);
  $("pl-play").addEventListener("click", () => { const pl = openPlaylist(); if (pl) togglePlaylist(pl); });
  $("pl-delete").addEventListener("click", async () => {
    const pl = openPlaylist();
    if (!pl || !(await deletePlaylist(pl))) return;
    app.playlistChosen = false;
    showView("playlist");
  });
  $("sun-place").addEventListener("submit", saveSunPlace);
  $("sun-place-clear").addEventListener("click", async () => {
    try { scheduleState = await api("api/location", { method: "PUT", json: {} }); } catch (err) { status(err.message, true); }
    refreshPlaylistStatus();
  });
  $("btn-new-profile").addEventListener("click", newProfile);
  $("profile-pick").addEventListener("change", (e) => switchProfile(e.target.value));
  $("profile-banner-back").addEventListener("click", () => switchProfile(profile.view.live));
  $("btn-new-season").addEventListener("click", async () => {
    const seasons = app.seasons || [];
    const name = await askText("New season", { max: 40, yes: "Add season",
      check: (n) => (seasons.some((x) => x.name.toLowerCase() === n.trim().toLowerCase()) ? "There's already a season with that name" : "") });
    if (name) saveSeasons([...seasons, newSeason(seasons, name)], `${name} added`);
  });
  $("btn-add-picture").addEventListener("click", () => $("picture-upload").click());
  $("btn-new-face").addEventListener("click", () => openFaceMaker(null));
  $("picture-upload").addEventListener("change", (e) => {
    const files = [...e.target.files];
    e.target.value = "";
    if (files.length) addPictures(files);
  });
  $("btn-new-palette").addEventListener("click", () => {
    openPaletteWindow(null, { name: uniqueName("My palette"), colors: ["#ff0000", "#00ff00", "#0000ff"] });
  });
  $("plan-model").addEventListener("change", planModelChanged);
  $("plan-kind").addEventListener("change", planKindChanged);


  document.addEventListener("keydown", (e) => {
    if (music.active) { music.key(e); return; }
    // A picker button (Character, Picture, Effect…) stands in for a list, so its keys are its own too.
    const typing = ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName) || !!e.target.closest?.(".picker-button");
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === "s") { e.preventDefault(); if (!$("view-editor").hidden) saveClicked(); return; }
    // The effect chooser handles its own keys (Escape closes it).
    if (typing || $("view-editor").hidden || document.querySelector("dialog[open]")) return;
    if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); restore(e.shiftKey ? 1 : -1); }
    else if (mod && e.key.toLowerCase() === "y") { e.preventDefault(); restore(1); }
    else if (mod && e.key.toLowerCase() === "c") { e.preventDefault(); copySelection(); }
    else if (mod && e.key.toLowerCase() === "v") { e.preventDefault(); paste(); }
    else if (mod && e.key.toLowerCase() === "x") { e.preventDefault(); cutSelection(); }
    else if (e.key === " ") { e.preventDefault(); app.playing ? stop() : play(); }
    else if (e.key === "b" || e.key === "B") tapBeat();
    else if (e.key === "Delete" || e.key === "Backspace") deleteSelected();
    else if (e.key === "d" || e.key === "D") duplicateSelected();
    else if (e.key === "Home") app.seek(0);
    else if (e.key === "+" || e.key === "=") timeline.zoom(1.5);
    else if (e.key === "-") timeline.zoom(1 / 1.5);
    else if (e.key === "Escape") app.select(null);
  });
  window.addEventListener("beforeunload", (e) => { if (app.dirty) { e.preventDefault(); e.returnValue = ""; } });
}

// Setup → Labs → Packet lab: send a hand-made message to one light and show what comes back.
const LAB_HELP = {
  json: "A whole LAN message, sent as it is.",
  razer: "The command byte and its data in hex; the BB header, length and checksum are added. Set Length field to override it.",
  ptreal: "One app command per line, in hex; each is padded to 20 bytes and given its checksum.",
};

function renderLab() {
  const lights = $("lab-light"), keep = lights.value;
  // The lab speaks Govee's LAN protocol, so it only offers Govee lights.
  lights.replaceChildren(...app.deviceList.filter((d) => d.ip && (d.kind || "govee") === "govee").map((d) => new Option(`${d.name} (${d.ip})`, d.ip)));
  if (keep) lights.value = keep;
  for (const id of ["btn-lab-send", "btn-lab-sweep", "btn-lab-start-sweep", "btn-lab-flag-sweep", "btn-lab-mode-sweep"]) {
    $(id).disabled = !lights.options.length;
  }
}

function fillLab() {
  const t = LAB_TEMPLATES[$("lab-template").value];
  const hex = $("lab-colour").value;
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  $("lab-kind").value = t.kind;
  $("lab-text").value = t.text(Math.max(1, Math.min(255, Number($("lab-n").value) || 1)), rgb);
  $("lab-length").value = t.length ?? "";
  $("lab-repeat").value = t.repeat ?? 1;
  $("lab-interval").value = t.interval ?? 100;
  $("lab-on").checked = !!t.realtimeOn;
  $("lab-help").textContent = LAB_HELP[t.kind];
}

async function labSend(sweep = null) {
  const json = sweep ? { ip: $("lab-light").value, steps: sweep } : {
    ip: $("lab-light").value, kind: $("lab-kind").value, text: $("lab-text").value,
    length: $("lab-length").value, repeat: Number($("lab-repeat").value),
    interval_ms: Number($("lab-interval").value), realtime_on: $("lab-on").checked,
  };
  try {
    await api("api/lab/send", { method: "POST", json });
  } catch (e) { status(`Not sent: ${e.message}`, true); return; }
  const legend = $("lab-legend");
  legend.hidden = !sweep;
  if (sweep) legend.replaceChildren(...sweep.map((s) => Object.assign(document.createElement("li"), { textContent: s.label })));
  labWatch(!!sweep);
}

function labWatch(steps) {
  const poll = async () => {
    let s;
    try { s = await api("api/lab"); } catch { return; }
    $("lab-now").hidden = !(steps && s.steps > 1);
    $("lab-now").textContent = s.running ? `Now ${s.step} of ${s.steps}: ${s.label}` : "Finished";
    const log = $("lab-log");
    log.hidden = false;
    log.textContent = [`${s.running ? "Sending" : "Done"}: ${s.sent} sent to ${s.ip}`,
      ...s.log.map((e) => `${e.t.toFixed(2).padStart(7)}s ${{ sent: "→", received: "←", step: "▶" }[e.dir]} ${e.text}`)].join("\n");
    if (s.running) setTimeout(poll, 500);
  };
  poll();
}

function wireLab() {
  for (const [k, t] of Object.entries(LAB_TEMPLATES)) $("lab-template").add(new Option(t.label, k));
  for (const id of ["lab-template", "lab-n", "lab-colour"]) $(id).addEventListener("change", fillLab);
  $("lab-kind").addEventListener("change", () => { $("lab-help").textContent = LAB_HELP[$("lab-kind").value]; });
  $("lab-light").addEventListener("change", () => {
    const d = app.deviceList.find((x) => x.ip === $("lab-light").value);
    if (d) { $("lab-n").value = d.segments; fillLab(); }
  });
  $("btn-lab-send").addEventListener("click", () => labSend());
  for (const [id, sweep] of [["btn-lab-sweep", windowSweep], ["btn-lab-start-sweep", startSweep],
    ["btn-lab-flag-sweep", flagSweep], ["btn-lab-mode-sweep", modeSweep]]) {
    $(id).addEventListener("click", () => {
      const d = app.deviceList.find((x) => x.ip === $("lab-light").value);
      const w = sweepWindow(app.models[skuOf(d?.sku)], Number($("lab-n").value));
      status(`Sweeping the first ${w} bulbs`);
      labSend(sweep(w));
    });
  }
  $("btn-lab-stop").addEventListener("click", () => api("api/lab/stop", { method: "POST", json: {} }).catch(() => {}));
  fillLab();
}

// Setup → Labs → Listen for Govee traffic: record what the lights say to each other, e.g. during Scene Stage.
async function listenForTraffic() {
  try {
    await api("api/diagnostics/listen", { method: "POST", json: { seconds: 60 } });
  } catch (e) { status(`Couldn't listen: ${e.message}`, true); return; }
  $("btn-listen").disabled = true;
  const poll = async () => {
    let s;
    try { s = await api("api/diagnostics/listen"); } catch { setTimeout(poll, 2000); return; }
    $("listen-status").textContent = s.running
      ? `Listening… ${s.left} seconds left, ${s.count} messages so far.`
      : s.count
        ? `Heard ${s.count} messages. Download the recording and attach it to a GitHub issue.`
        : "Heard nothing. The lights may talk to each other directly, out of Home Assistant's hearing.";
    const rows = $("listen-summary").querySelector("tbody");
    rows.replaceChildren(...s.summary.map((r) => {
      const tr = document.createElement("tr");
      for (const v of [r.from, r.to, r.cmd, r.count]) {
        const td = document.createElement("td");
        td.textContent = v;
        tr.append(td);
      }
      return tr;
    }));
    $("listen-summary").hidden = !s.summary.length;
    $("listen-download").hidden = s.running || !s.count;
    if (s.running) setTimeout(poll, 2000); else $("btn-listen").disabled = false;
  };
  poll();
}

// 0.2.207 took out Govee scenes and the App segments, Per bulb, Razer and v2 protocols. Says once, in
// each browser, what that changed here.
async function tellRetired() {
  const r = (await api("api/info").catch(() => null))?.retired;
  if (!r || prefs.get("retiredSeen", 0) === r.at) return;
  prefs.set("retiredSeen", r.at);
  const said = [];
  const list = (names) => names.length > 3 ? `${names.slice(0, 3).join(", ")} and ${names.length - 3} more`
    : names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names.join("");
  if (r.lights?.length) said.push(`${list(r.lights)} ${r.lights.length === 1 ? "is" : "are"} now on Realtime`);
  if (r.clips) said.push(`${r.clips} Govee scene clip${r.clips === 1 ? " was" : "s were"} taken out of ${list(r.shows)}`);
  if (r.blocks) said.push(`${r.blocks} Govee scene block${r.blocks === 1 ? " is" : "s are"} now Off in your playlists`);
  if (said.length) status(`Govee scenes, App segments and Per bulb are gone: ${said.join("; ")}.`);
}

async function init() {
  wire();
  $("btn-listen").addEventListener("click", listenForTraffic);
  wireLab();
  wireHouse();
  wireWizard();
  wireData();
  wirePublic();
  $("phone-tile").addEventListener("click", () => { prefs.set("phoneTile.folded", !prefs.get("phoneTile.folded", false)); drawHouse(); });
  $("sched-add").addEventListener("click", () => schedPage.addAny());
  new Layout(() => { layoutPreview(); timeline.layout(); }, "show", $("view-editor"));
  const musicLayout = new Layout(null, "music", $("view-music"));
  // Clicking a section, mark, clip or join opens a folded Selection panel, so the change shows.
  new MutationObserver(() => {
    if (musicLayout.layout.collapsed.includes("selection") && $("view-music").querySelector(".music-selection > .music-section:not([hidden])"))
      musicLayout.toggleCollapsed("selection");
  }).observe($("view-music").querySelector(".music-selection"), { subtree: true, attributeFilter: ["hidden"] });
  new Layout(null, "playlist", $("view-playlist"));
  initHelp(() => [...document.querySelectorAll("main.view")].find((v) => !v.hidden)?.id.replace(/^view-/, "") ?? null);
  // Settings → Layout shows one editor's layout at a time.
  const pickLayout = (name) => {
    for (const b of document.querySelectorAll("[data-layout-pick]")) b.setAttribute("aria-pressed", String(b.dataset.layoutPick === name));
    for (const part of document.querySelectorAll("[data-layout-for]")) part.hidden = part.dataset.layoutFor !== name;
    prefs.set("layoutEditor", name);
  };
  for (const b of document.querySelectorAll("[data-layout-pick]")) b.addEventListener("click", () => pickLayout(b.dataset.layoutPick));
  pickLayout(["show", "music", "playlist"].includes(prefs.get("layoutEditor")) ? prefs.get("layoutEditor") : "show");
  $("exp-labs").checked = labsOn();
  $("tab-labs").hidden = !labsOn();
  $("exp-labs").addEventListener("change", (e) => {
    prefs.set("labs", e.target.checked);
    $("tab-labs").hidden = !e.target.checked;
    if (!e.target.checked && sectionPage.setup === "labs") sectionPage.setup = "settings";
  });
  // Says what it's waiting for, so a slow step is easy to spot.
  const loading = (text) => { $("app-loading-text").textContent = text; };
  try {
    loading("Loading your lights…");
    await loadProfiles();
    await loadDevices();
    // In the background: bakes wait for these (Picture and Singing face effects read them), the page doesn't.
    picturesReady = Promise.all([loadPictures(), loadFaces()]);
    loadSpeakers();
    loadModels();
    loadPalettes();
    loadPresets();
    loadLibraryFolders();
    loadAiStatus();
    // The public page's settings are only waited for when that's the page opening (its tab shows once
    // they're in).
    const publicLoaded = loadPublic();
    house.load().then(() => { renderHouseLights(); keepShowsReady(); bakeOutOfDate(); });
    loading("Loading your shows…");
    const shows = await api("api/shows");
    await openShow(null, { chosen: false });
    // Reloaded, bookmarked, or back in the app after a while: open the page you were on, with what
    // you had open in it.
    const place = prefs.get("place", null);
    const wanted = location.hash.slice(1) || place?.page;
    const same = place?.page === wanted;
    // It opens on the Library: your shows and songs, with the editors a tab away.
    showView("library");
    if (wanted === "public") { loading("Opening the public page…"); await publicLoaded; }
    if (isPage(wanted) && wanted !== shownPage) {
      loading({ editor: "Opening your show…", music: "Opening your song…", scene: "Opening your scene…",
        playlist: "Opening your playlist…" }[wanted] || "Opening where you were…");
      const last = prefs.get("lastShow", null);
      if (same && wanted === "editor" && shows.some((x) => x.id === last)) { await openShow(last, { chosen: false }); app.chosen = true; }
      if (same && wanted === "playlist" && place.playlist) { openPlaylistId = place.playlist; app.playlistChosen = true; }
      if (same && wanted === "scene" && place.scene) await sceneEd.open(place.scene);
      if (same && wanted === "editor" && place.editScene) await openSceneInEditor(place.editScene);
      if (same && wanted === "music" && place.draft) await openDraft(place.draft);
      else if (same && wanted === "music" && place.song) await reopenSong(place.song);
      else showView(wanted, { push: false });
    }
    window.addEventListener("popstate", pageFromHistory);
    $("app-loading").hidden = true;
    // Only now, with the app on screen: getting scenes and playlist blocks ready bakes them in this
    // browser, which keeps the page busy for a while (most after an update).
    setTimeout(() => { keepBlocksReady(); sceneEd.keepReady(); }, 500);
    // A fresh install opens the setup guide, once.
    if (!app.deviceList.length && !shows.length && !prefs.get("wizard.done", false)) openWizard();
    tellRetired();
    refreshNowBar();
    setInterval(() => { if (!document.hidden) refreshNowBar(); }, 3000);
    setInterval(drawNowBar, 500);
  } catch (e) {
    status(`Couldn't reach HA-liday Show: ${e.message}`, true);
    // Said where the loading was, with a way to try again, rather than leaving the page looking empty.
    $("app-loading-text").textContent = `Couldn't load HA-liday Show: ${e.message}`;
    $("app-loading").querySelector(".spinner").hidden = true;
    $("app-loading-retry").hidden = false;
    $("app-loading-retry").onclick = () => location.reload();
  }
  requestAnimationFrame(frame);
}

watchSliders();
init();
