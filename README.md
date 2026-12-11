<div align="center">

<img src="docs/brand/banner.svg" alt="HA-liday Show" width="600">

**Music-synchronised light shows for the lights you already have, made for Home Assistant.**

A simple alternative to xLights for WLED strips, pixel controllers, Govee lights, Twinkly and any Home
Assistant light: design a show in your browser, watch it play on a photo of your house, then run it from
an automation. Install it as a Home Assistant app (formerly called an add-on), or run it on
its own with Docker or Python.

<sub>A hobby project, written almost entirely by AI. See [How this is made](#-how-this-is-made).</sub>

[![CI](https://github.com/gdeboos/ha-liday-show/actions/workflows/ci.yml/badge.svg)](https://github.com/gdeboos/ha-liday-show/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/dynamic/yaml?url=https%3A%2F%2Fraw.githubusercontent.com%2Fgdeboos%2Fha-liday-show%2Fmain%2Fhaliday_show%2Fconfig.yaml&query=%24.version&label=version&color=blue)](haliday_show/CHANGELOG.md)
![Architectures](https://img.shields.io/badge/arch-amd64%20%7C%20aarch64-informational)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-green)](LICENSE)
[![Coded with Claude](https://img.shields.io/badge/coded%20with-Claude-d97757)](#-how-this-is-made)

[![Open HA-liday Show in your Home Assistant](https://my.home-assistant.io/badges/supervisor_app.svg)](https://my.home-assistant.io/redirect/supervisor_app/?app=5aa48a95_haliday_show&repository_url=https%3A%2F%2Fgithub.com%2Fgdeboos%2Fha-liday-show)

[Install](#-installation) · [Features](#-features) · [User guide](docs/guide/README.md) ·
[Changelog](haliday_show/CHANGELOG.md) · [Development](#-development)

![The editor: a generated show on five lights, playing on the house preview](docs/images/editor.webp)

</div>

## ✨ Highlights

- 🎵 **Hears the song for you.** Tempo, beats, bars and sections (intro, verse, chorus…) are detected
  in your browser as soon as you add a song, and every effect snaps to them.
- 🪄 **A first draft in one click.** **Generate** fills your lights with effects that follow the
  music, in the palette and style you pick, building up the way you would by hand: a few lights in
  quiet parts, every light in the chorus. Ready for you to tweak.
- 💬 **Or just describe it.** "Red and green chase on the roof in every chorus" and an AI adds it,
  using Claude or any AI you've set up in Home Assistant, local models included.
- 🏠 **See it on your house.** Trace your lights on a photo and the editor plays the show there,
  bulb by bulb, so you can design without standing in the garden.
- 🔌 **Works with the lights you have.** WLED, pixel controllers over DDP or E1.31, Govee, Twinkly, and
  any Home Assistant light or smart plug, all in one show.
- 🌟 **Scenes for the rest of the evening.** One-tap looks for the whole house that play between shows,
  come on by themselves from sunset, and show up in Home Assistant as scenes and a light.
- 📦 **Plan before you buy.** Add lights that haven't arrived yet and link them to the real ones later.
- ⏯️ **Runs itself.** Put shows in a playlist that plays every evening, at set times or from sunset.
  The music plays on any Home Assistant speaker, or in a browser left open on a computer with
  speakers. Automations can start shows too, through MQTT entities or `hassio.app_stdin`.
- 📱 **Let passers-by join in.** A public page for a QR code on a sign: people near your house pick a
  show on their phone and it joins a queue between your own, in a look you choose (a different one for Halloween or Christmas, if you like). They can listen to
  the music on their phone too, in time with the lights.
- 🐳 **Runs where you want.** A Home Assistant app, or on its own with Docker or Python.

## 📸 A closer look

<table>
  <tr>
    <td width="50%"><img src="docs/images/chooser.webp" alt="The effect chooser, with suggestions for the selected part of the song and a live preview of every effect"></td>
    <td width="50%"><img src="docs/images/house.webp" alt="Lights traced on a photo of a house: a roof line, icicles, windows, a tree and four spotlights"></td>
  </tr>
  <tr>
    <td><b>Pick an effect.</b> Suggestions fit the part of the song you selected, and every button
    previews the effect on that light.</td>
    <td><b>Trace your house.</b> Lines, icicles and spotlights, each drawn bulb by bulb from the plug
    end.</td>
  </tr>
</table>

## 🚀 Installation

**Lights**, in any mix, on the same network as wherever HA-liday Show runs:

| Kind | What you need |
| --- | --- |
| WLED | Any WLED strip |
| Pixel controllers | DDP (Falcon Player, ESPixelStick, ESPHome, Tasmota, ESP32) or E1.31/sACN (Falcon, Kulp, xLights set-ups) |
| Govee | **LAN Control** turned on in the Govee Home app, and a model with Govee's per-segment realtime mode |
| Home Assistant | Any light or switch, such as Zigbee or Hue bulbs, or a smart plug for a prop |
| Twinkly | Experimental: not tried on a real Twinkly yet |

### As a Home Assistant app (recommended)

Apps were called add-ons before Home Assistant 2026.2. You need Home Assistant OS or Supervised
(anything with **Settings → Apps**).

1. Press **Show app on My Home Assistant** above. It opens your Home Assistant, offers to add this
   repository, then opens the **HA-liday Show** page.
   <details><summary>Adding it by hand</summary>

   Go to **Settings → Apps** and press **Install app** to open the **App store**. Open the ⋮ menu,
   choose **Repositories** and add `https://github.com/gdeboos/ha-liday-show`. Then find
   **HA-liday Show** in the store.
   </details>
2. Press **Install**, turn on **Show in sidebar**, and start it.
3. Open **HA-liday Show** from the sidebar and follow the
   [quick start](docs/guide/getting-started.md#quick-start).

Home Assistant builds the app on your machine the first time, which takes a few minutes. For show
entities in automations, also set up the Mosquitto broker app and the MQTT integration (optional).

### Without Home Assistant apps

If your Home Assistant can't install apps (a "Container" or "Core" install), or you don't use Home
Assistant at all, run it on any always-on machine on your network instead:

- **[With Docker](docs/guide/without-home-assistant.md#with-docker)** on a NAS, Raspberry Pi or Linux PC, with the
  ready-made [`docker-compose.yml`](standalone/docker-compose.yml).
- **[With Python](docs/guide/without-home-assistant.md#with-python)** on a Mac, Linux or a Raspberry Pi:
  `pipx install git+https://github.com/gdeboos/ha-liday-show`

It's the same app with the same saved files, so shows copy across. You open it in a browser with a
password, and it can still use your Home Assistant speakers, AI and MQTT if you point it at them. See
[Running without Home Assistant](docs/guide/without-home-assistant.md).

## 🧰 Features

<details open>
<summary><b>💡 Lights</b></summary>

- One **Add a light** window for every kind: pick what you're adding and fill in only what it needs
- **WLED** strips, found on the network or added by IP, with their LED count and WLED segments filled
  in for you (as parts of one light, or a light per segment for a controller driving several strings);
  a Govee light rewired to WLED converts in one step, keeping its shows and parts
- **Profiles**: keep a plan for next year (lights you mean to buy, a new photo and layout, new groups)
  beside your real display, design shows for it, and make it live when the lights go up
- **Seasons** for props that only go up for part of the year: a show lists only its season's props,
  a switch packs a season's props away so nothing is sent to them, and buttons on the show list show
  one season's shows
- **Matrices**: WLED panels and mega-trees (or a pixel controller's) up to 64 × 64, placed on the house
  photo as a panel or a tree, with each effect playing along rows, down columns or round the whole grid,
  House patterns, spirals, scrolling text, fire, snowfall, music bars and your own pictures and animated
  GIFs drawn across it, used by Generate and the AI too, rectangle parts with their own lanes, and a wiring test
- **Shaped props**: stars, wreaths, spinners, candy canes, window frames and xLights custom models
  (.xmodel), with effects that run round the shape, out from the middle or along each arm, and a wiring test
- **Pixel controllers** over DDP (Falcon Player, ESPixelStick, ESPHome, Tasmota, ESP32) or E1.31/sACN
  (Falcon, Kulp, xLights set-ups), with several lights on one controller
- **Govee** lights, found on the network, with a test pattern and a few yes or no questions to set
  their segments
- Any **Home Assistant** light or switch (Zigbee, Hue, LIFX bulbs, smart plugs for inflatables), put
  back as it was after the show
- **Twinkly** lights (experimental), through Twinkly's local realtime mode
- Set each light's segments, bulb count, brightness and direction, and **Test** it on the real light
- Dim a whole show, or one light in it, from the show's settings, on top of each effect's own brightness
- Plan shows before your lights arrive: add planned lights by name and segment count, then link
  them to the real lights later
- Put your lights in any order (drag them on the Devices tab) and every show's timeline follows
- Split a light into parts (say, the front, side and back of a roof line) that each get their own
  track, while the light's own track still plays across all of them as one; segments in no part
  stay off during the show. **Test** a part to see exactly where it starts and ends on the real light

</details>

<details open>
<summary><b>🏠 Your house</b></summary>

- See the show on a photo of your house: trace where each light runs and the editor plays it there,
  bulb by bulb
- No photo yet? A drawn sample house stands in, and one button puts your lights on its roof, porch,
  windows and tree
- **Try the demo**: seven planned lights on the sample house, a sample song (already split into its
  parts, with its drums, sounds and words) and a show ready to play, in one press, with no lights needed
- A setup guide on first run: lights, a speaker, the house, then a first show generated from a song
- **Share** a show as a small file, and **Import** one someone shared: pick your copy of the song,
  then match their lights to yours (suggested by kind, size and where they are on the house), and
  preview it on your house photo before importing
- **Export** and **Import** everything in one file, or **Start afresh**, with a copy kept first so it
  can be undone
- Draw icicle lights as hanging drops, arches and swags as curves, and spotlights as beams aimed at the wall
- Mark stretches that run out of view (round a corner, or an extension lead) so the bulb count
  still lines up; those bulbs still play in the real show
- Pin segments to where they really are when the photo is taken at an angle
- A sidebar lists every light so houses with many lights stay manageable

</details>

<details open>
<summary><b>🎬 Building a show</b></summary>

- Detect the song's tempo, beats, bars and sections automatically, in the browser, with a note on
  each section saying what it sounds like and how to light it (written by the AI, if you have one)
- Generate a first draft of a whole show from the song in one click, in a palette and style you pick,
  building up like a person would (a few lights in quiet parts, all of them in the chorus), with a
  limit on how long one effect runs; with an AI, a window shows it working and Cancel stops it
- Describe effects in words and an AI adds them, using Claude with your API key or any AI set up in
  Home Assistant, including local ones (pick which under **Setup → AI**, which also lists every AI feature,
  where it runs, and the in-browser models to download ahead of time)
- Effect suggestions for the selected part of the song, timed to its tempo
- Timeline editor with the song's waveform, one track per light, beat markers and snapping, and
  smooth zoom (+/−, Ctrl+wheel or pinch) and scroll
- 36 effects on each light (solid, two and three colours, pulse, gradient, colour cycle, fade, chase,
  rainbow, comet, scanner, flicker, lightning, strobe, twinkle, wipe, and more after WLED's:
  Halloween eyes, fireworks, drip, candles, snow, fairy lights, ocean waves, aurora, flowing colours,
  sunrise, theatre chase, juggle, ripple, dissolve, bouncing balls, lighthouse, stacking blocks and
  fill to a level, and xLights' morph and VU meter, which follows the song's loudness) with live, segment-level previews, built-in presets for each, and your own
  presets saved from any clip
- Export a show as an MP4 video of it playing on your house photo, with its song, landscape or upright, to share
- Show health: every show checked for clips your lights can't show, shows saved before your lights changed (with Fix) and lights you've removed
- A pre-show check: every light asked whether it's there and blinked for you to see, how tonight's shows start, the sound, and a timing test that puts every listening phone in time
- A palette for each show and scene: new effects take its colours and the effect chooser previews in them
- A palette from each song's cover art (and, with an AI, ideas that suit the song), offered when you add it and picked for you when a new show uses that song
- Transitions on any clip (fade, wipe, from the middle or dissolve, in and out), with crossfades
  between clips back to back
- Glitter on any clip: sparkles in the colour you choose over its effect
- Settings that change over a clip, like xLights' value curves: speed up a chase into the chorus,
  or swell the brightness
- House and group lane clips can cover the lights' own effects, add to them, keep the brighter, or
  show only where they're lit
- A **House** lane for effects that run across all your lights by where they are on the photo, like
  xLights' model effects: sweeps, wipes and rainbow waves in any direction, shockwaves, pinwheels,
  curtains and butterfly patterns, plus solid colour, gradients, stripes, chequerboards, colour waves,
  sparkle, a spotlight and polka dots
- Colour palettes for holidays and moods, plus your own (or ones the AI makes from a description), to
  recolour an effect, a light or the whole show in one click
- Copy and paste effects between lights, move or cut and paste a whole stretch across lights, play and loop just a region, undo and redo
- A **Playlist editor**: drag shows into a running order, with building blocks between them (a pause,
  one colour, lights off, an effect or one of your scenes), and a bar showing how long each plays
- **Scenes**: one-tap looks for the whole house, like the Govee app's, that play until you choose
  something else and come back after a show. Build them in the **Scene editor**, light by light or
  the same for every light, or switch one to **Advanced** to give it a timeline and the House lane in
  the Show editor. In Home Assistant each scene is a scene entity, and one light turns them on and off
  and dims them. Scenes can come on and go off by themselves, at set times or from sunset. A WLED light
  in a scene can play one of WLED's own effects instead, previewed moving as the WLED draws it
- **Live music**: see what a WLED with a microphone hears (loudness, beats, bass to treble) in Settings,
  and have scenes **react to music**: brighter when it's louder, a flash on each beat, other scenes for
  strong bass or treble, and **live music effects** on scene lights (a level meter or a burst on every beat, following the
  loudness, bass, mid or treble, and spectrum bars from bass to treble)
- Playlists: several shows back to back, round and round, with a Show player page to play the music
  on any computer with speakers
- A Schedule tab: playlists, shows and scenes that play by themselves (times or sunset, days and
  dates), as many entries as you like, taking turns where they overlap, with a week view of what
  really plays when
- Knows what each light can show: effects that won't work on a light (a chase on a light that shows one
  colour at a time) are greyed out in the chooser, such clips in older shows are marked on the timeline,
  and previews step at a slow light's own pace so they look like the real thing
- **Library → Shows**: your shows, to open in the Show editor, duplicate or rename; the editors all open from the Library, with a **↩** button in the top bar back to what you were editing
- **Library → Songs**: every song, whether it's detected and which shows use it, with a search, your own folders, and Edit in the Music editor
- **Folders** for every Library list: shows, scenes, playlists, your palettes and presets, as well as songs and samples
- **Archive or delete** shows and songs, with a way back: archived ones can be restored, and shows using a song can take another one
- Add a song in one window (name it, upload it, detect it); big songs go up in pieces, so files over
  Home Assistant's 16 MB limit upload fine
- Cut, trim, repeat and splice songs in the **Music editor**, with crossfades and DJ transitions (echo out, filter sweep, drop the bass), as named **drafts** kept as you go that you can come back to and tweak, then make into a song file
- **Even out the volume** when making a song file, so songs play at about the same loudness
- **✨ New mashup**: one song's singing over another's music in a click, matched in tempo and key and lined up on the bar
- **HA-liday Show listens to your songs** for sleigh bells, choirs, brass, guitar and more, and how they sound (happy, scary…), and Generate picks looks to suit
- **Generate has a Feel** (Playful, Elegant, Rock'n'roll, Retro, Spooky, Dreamy or Surprise me) and **Try again**; it avoids the looks your other shows lean on, and the AI starts from a one-line idea for the show
- **Generate follows the drums and the words**: each light's role picks what it does (Drum hits on real drum hits, Words on sung words), looks change on lyric lines, and the whole house is kept for the biggest moments
- **Light roles**: which part of the music each light reacts to (kick, snare, crash, bass, vocals, melody or background), guessed for your house and changeable per show
- **Split into parts**: AI in your browser separates a song into its vocals, drums, bass and the rest, kept with the song as its parts (stems), split automatically when a song is added (or all at once), which follow it into edits and can be layered; the drums give when each kick, snare, hi-hat and crash lands
- **Layers** in the Music editor: samples or songs played over a song, pinned to the music so they follow cuts, mixed into the song file, optionally quietening the song under them by as much as you choose, or going quieter themselves while the song sings, and muted, quieter or faded over any stretch
- **Mixer** in the Music editor: bass, mid and treble faders and a DJ filter on the song and each layer, changing partway through, layers moved into the song's key, and layers matched to the song's tempo, with mute and solo on every row and faders for the song's own vocals, drums, bass and rest, for mash-ups
- **Samples**: short sounds (sleigh bells, a "ho ho ho") to layer over songs, made from part of a song (as you hear it, or just its drums, vocals, bass or a layer) or added as files
- **Section notes**: what each part of a song is like (loudness, the sounds heard, singing, drums, words) and how to light it, written by rules, by Claude or Home Assistant's AI, or by a small AI model in your browser so nothing leaves the house
- **Suggest cuts**: shorten the song or one section to a length you pick, by whole bars where the join isn't heard; with an AI, it picks the best and says why
- **Marks**: flag and name moments in a song (a big hit, the bells coming in); every show using the song sees them and clips snap to them
- A volume slider for the song while you edit, in the **Show editor** and **Music editor**
- **? Help** on every page: tips for the page you're on, a ? on each editor panel, search, and links into the guide
- **Light groups**: pick lights and parts (the roof's icicles, say) and give them one effect on their own lane, along them as one strip or across them on the house photo
- Fold a split light's parts, or all the group lanes, away on the timeline
- Arrange the Show, Music and Playlist editors your way: pick a page layout, then drag, collapse or hide any panel
- The browser's Back and Forward buttons move between the app's pages, inside Home Assistant too

</details>

<details open>
<summary><b>▶️ Playing it</b></summary>

- Save and load shows, with auto save; each show is baked into precomputed frames for reliable playback
- Play the song on any Home Assistant media player (with a per-speaker delay), or in the browser
- Schedule or trigger shows from automations: the HA-liday Show integration (from Home Assistant's
  Marketplace, with dashboard cards for playing and browsing shows, scenes, visitors and checks, and your house live) or MQTT entities (show and playlist selects,
  play/stop buttons, status), or the `hassio.app_stdin` action
- Playlists play by themselves at set times or from sunset, carrying on with the page closed
- A **public page** for people passing by, on its own port, with its own **Public page** tab:
  - They pick a show or playlist on their phone and it joins a queue, slotting in between your
    playlist's shows; one request per phone and a queue limit keep it fair
  - Or they vote for what plays next, with live counts, and the most-voted show plays when the current one ends
  - A printable A4 sign with a QR code, your title, opening hours and a message
  - A code in the link (the QR code on the sign) and a nearby-only location check keep it to people
    near your house; **Start** only appears once they're close enough
  - Opening hours (set times or from sunset, chosen days), telling visitors when to come back; each
    show or playlist can also have dates every year, and shows as coming soon until then
  - Guides for putting it online with Cloudflare Tunnel, Tailscale Funnel or your own proxy, or
    keeping it to your Wi-Fi
  - Visitors can listen to the music on their own phone, in time with the lights, with an optional PIN
    (a small copy of each song is made for phones with ffmpeg)
  - Phones join the show: visitors' screens glow with the house's main colour, or a show's own
    Phones lane, in time with the lights (off until you turn it on; a show can stay out). The phone's
    screen is a small matrix, so the lane takes matrix effects too: fire, scrolling text, pictures and GIFs,
    and a singing face (14 characters, from a snowman and Santa to a skull and a black cat, or your own from the face maker) whose mouth follows the vocals, or the
    song's lyrics, lined up word by word with the singing by an AI listening to the vocals, and tweaked by tapping along or dragging words on the Music editor's lyrics lane, kept with the song for every show and edit of it, and shown on the show timeline
  - Visitors can record a video of the lights with their phone's camera (back or front, flipped mid-way),
    with the song as the soundtrack and a small watermark, then share or save it; it never leaves their phone
  - Installable as an app on visitors' phones (home-screen icon, full screen, your code built in)
  - Fair turns and neighbour guardrails: no repeats, cool-downs, finish by closing time, rest breaks, and a
    quieter (or silent) speaker late at night
  - An admin PIN (hidden behind five taps on the title) lets your own phone past the nearby check,
    opening hours and limits, for trying it out
  - Every word visitors read can be changed, and an optional flashing lights warning (a note, or
    one to accept before Start)
  - Your own title, welcome, picture, colour theme or your own colours (with a readability check),
    spacing, corners, text size, falling snow and a link, with a live preview beside the settings
  - Kept safe: only the visitors' page is on its port, each phone has its own request limit, and
    photos are shared without where they were taken

</details>

The full walkthrough is in the **[user guide](docs/guide/README.md)**, a page per topic with screenshots.
The app's **Documentation** tab in Home Assistant has a short overview that links to it.

## ⚙️ How it works

```mermaid
flowchart LR
    subgraph Browser["Editor (browser)"]
        A[Song analysis<br/>tempo · beats · sections] --> B[Timeline &amp; effects]
        B --> C[Baker<br/>renders every frame]
    end
    subgraph Addon["Service (Python, aiohttp): HA app, Docker or pipx"]
        D[(Baked show)] --> E[Player]
    end
    C -- save --> D
    E -- "DDP over LAN UDP" --> W[💡 WLED strips · pixel controllers]
    E -- "E1.31 unicast" --> X[💡 E1.31 controllers]
    E -- "razer packets over LAN UDP" --> F[💡 Govee lights]
    E -- "light and switch actions" --> Y[💡 HA lights and plugs]
    E -- "realtime over LAN UDP" --> Z[💡 Twinkly, experimental]
    E -- "start song" --> G[🔊 HA media player]
    H[Automations<br/>MQTT · app_stdin] --> E
    V["📱 Visitors' phones<br/>public page, own port"] -- "pick a show" --> E
```

One Python service (aiohttp) serves the editor and plays shows. As an app it is reached only through
Home Assistant ingress; run on its own (Docker or pipx) it answers its own port, and other devices need
the password set in `HALIDAY_SHOW_PASSWORD`. The public page for visitors is a separate small web app
on its own port (18099) that serves only that page and its queue, never the editor.
Effects are written once, in JavaScript: the editor uses them for the live preview and, on save,
renders every frame of the show into a compact baked file. The player only streams those frames, each
light in its own protocol and at the pace it can take: Govee lights over Govee's undocumented
per-segment "razer" LAN protocol (or the official one-colour command, for lights without it), WLED and DDP controllers over DDP, E1.31 controllers over unicast E1.31, Home Assistant lights
and switches through Home Assistant's actions, and Twinkly over its realtime mode. Each kind gets its
own rate limiting and keepalive, and lights set up over HTTP are put back as they were afterwards. It
follows either the browser's audio position or, for a Home
Assistant speaker, starts the lights when the speaker reports it is playing (plus that speaker's
delay) and corrects large drift from its reported position.

## 🛠️ Development

```sh
pip install -r haliday_show/requirements.txt pytest pytest-aiohttp
python -m pytest
node --test tests/js/*.mjs
```

Run the service locally (requests from this machine are allowed without ingress):

```sh
cd haliday_show/app
HALIDAY_SHOW_CONFIG=/tmp/gs/config HALIDAY_SHOW_MEDIA=/tmp/gs/media python -m halidayshow
# then open http://localhost:8099/ (HALIDAY_SHOW_PORT changes the port)
# Optional: HA_URL=http://homeassistant.local:8123 HA_TOKEN=<long-lived token> to use real speakers
```

To try it the way people run it without Home Assistant: `pipx install .` then
`HALIDAY_SHOW_PASSWORD=pw haliday-show` (data goes in `~/haliday-show/`), or build the app image
and run it with `--network host`, as [`standalone/docker-compose.yml`](standalone/docker-compose.yml) does.

No lights to hand? Add planned lights on **Setup → Devices** and everything except the real output
works. To try it in Home Assistant, copy the `haliday_show` folder into `/addons` (Samba or SSH app),
then press **Check for updates** in the **App store**; it appears as a local app and builds on your machine.

**Releasing:** bump the version in `pyproject.toml`, `haliday_show/config.yaml` and
`haliday_show/app/halidayshow/__init__.py` together (CI checks they match), and add an entry to
[`CHANGELOG.md`](haliday_show/CHANGELOG.md). Merging to `main` also publishes the Docker image to
`ghcr.io/gdeboos/ha-liday-show` (`latest` and the version) for standalone installs.

<details>
<summary><b>Repository layout</b></summary>

```
repository.yaml                         Home Assistant app repository metadata
pyproject.toml                          Version, test settings, and the pipx install (haliday-show command)
standalone/docker-compose.yml           Running without Home Assistant, with Docker
.github/workflows/ci.yml                Tests, versions, app image, standalone and pipx checks
.github/workflows/publish.yml           Publishes the image to ghcr.io for Docker installs
docs/images/                            Screenshots for the README
docs/images/guide/                      The user guide's screenshots (made by tools/screenshots.py)
docs/brand/                             Logo, icon and favicon (SVG originals; the app's PNGs are made from them)
haliday_show/                             The app (config, Dockerfile, docs, changelog)
  README.md                             Intro shown on the app's Info tab
  DOCS.md                               Short overview on the app's Documentation tab, linking to docs/guide/
  CHANGELOG.md                          What changed in each version
  icon.png, logo.png                    Pictures shown in the App store (from docs/brand)
  app/halidayshow/__main__.py             Entry points (app and haliday-show) and environment settings
  app/halidayshow/protocol.py             Govee LAN and razer packet encoding
  app/halidayshow/wled.py                 WLED and DDP: packets, the light's name, LEDs and segments, and the scan
  app/halidayshow/e131.py                 E1.31 (sACN) packets and each controller's shared universes
  app/halidayshow/twinkly.py              Twinkly (experimental): HTTP login and modes, realtime packets
  app/halidayshow/discovery.py            Govee multicast scan (WLED's scan is in wled.py)
  app/halidayshow/preshow.py              Pre-show check: asks each light whether it's there, how tonight's shows start, the sound
  app/halidayshow/report.py               Report a problem: recent warnings (in memory), light kinds, install, and taking out anything private
  app/halidayshow/video.py                Export video: takes the editor's encoded frames, adds the song with ffmpeg, makes the MP4
  app/halidayshow/timingtest.py           The pre-show check's timing test: a flash on every light and a beep for phones, each second
  app/halidayshow/listen.py               Records other Govee traffic (Labs → Listen)
  app/halidayshow/lab.py                  Packet lab: hand-made messages to one Govee light
  app/halidayshow/output.py               Streaming to each kind of light: pace, keepalive, putting back, test pattern
  app/halidayshow/baked.py                Baked show file format
  app/halidayshow/player.py               Plays baked frames against a movable clock
  app/halidayshow/playlists.py            Saved playlists and their building blocks: checking them, finding one by name
  app/halidayshow/schedule.py             The schedule's entries: starts and stops playlists, shows and scenes at their times
  app/halidayshow/sun.py                  Sunset times, for playlists that start at sunset
  app/halidayshow/runner.py               Starts shows on a speaker or for the browser, plays playlists and visitors' requests
  app/halidayshow/public.py               The public page on its own port: visitors' choices, their queue and listening on phones
  app/halidayshow/songcopy.py             Small copies of songs (ffmpeg) for visitors listening on their phones
  app/halidayshow/imagemeta.py            Takes the GPS location and other hidden details out of photos visitors see
  app/halidayshow/songtags.py             Reads a song file's cover art (MP3, M4A, FLAC, WAV) and keeps it on WAVs made from it
  app/halidayshow/scenelib.py             Your scenes (Scene editor): checking them as they're saved
  app/halidayshow/livemusic.py            Live music: listens for WLED's sound sync (what its microphone hears)
  app/halidayshow/react.py                React to music: a scene's level, beat flash and bass/treble look from live music
  app/halidayshow/storage.py              Shows, settings, songs and the house photo on disk
  app/halidayshow/backup.py               Export, import and start afresh, with copies kept first
  app/halidayshow/archive.py              Archiving, restoring and deleting shows and songs
  app/halidayshow/ha.py                   Home Assistant API (media players, lights and switches, MQTT details)
  app/halidayshow/commands.py             Automation commands over app stdin
  app/halidayshow/mqtt.py                 MQTT discovery entities
  app/halidayshow/integration.py          what the Home Assistant integration talks to (state, websocket, commands)
  app/halidayshow/server.py               HTTP API for the editor; who may connect (ingress or password)
  app/halidayshow/watchdog.py             Logs what the app was doing if it ever gets stuck
  app/halidayshow/migrate.py              One-time copy of saved data from the old Govee Light Show add-on
  app/halidayshow/ai.py                   Describe it, AI presets, palettes, section notes and the pick of suggested cuts: asks Claude or HA's AI Task
  app/halidayshow/static/                 The editor (plain ES modules, no build step)
    index.html, style.css               Page and styles
    player.html                         The Show player page
    sign.html, js/sign.js               The printable sign with the QR code (made by segno)
    public/                             The public page visitors see (the only files served on its port):
                                        index.html, public.js and public.css; colours.js has the
                                        readability sums shared with the editor; words.json is every
                                        message visitors read, with its starting wording;
                                        listensync.js keeps a listening phone in time with the lights;
                                        record.js films the lights with the camera for visitors' videos
    js/app.js                           Editor state, panels, inspector and playback
    js/ask.js                           HA-liday Show's own question and name windows, in place of the browser's pop-ups
    js/effecttags.js                    What each effect is like (Moving, Calm…), for the effect chooser's filters
    js/nowbar.js                        The bar saying what's on your lights now, with Restart and Stop
    js/partorder.js                     Moving a light's part along it with ↑ and ↓, keeping its effects
    js/folderbrowse.js                  Going into Library folders to pick shows and playlists (public page, a playlist's Your shows)
    js/glyphs.js                        Draws the symbols on buttons (▶ ⏸ ⏩ 🔊 …) as line icons, never emoji
    js/effects.js                       Effect definitions, House lane effects and the baker
    js/bakeoff.js, js/bakeworker.js     Bakes (and gzips) in a worker, so the editor stays responsive
    js/timeline.js                      Timeline canvas: waveform, clips, selection, zoom
    js/help.js                          The Help drawer's words: tips per page and panel, search
    js/helpui.js                        The Help drawer and the editors' ? bubbles
    js/house.js                         House photo: tracing, bulb layout, icicles, spots
    js/samplehouse.js, sample-house.svg  The sample house and its ready-made places for lights
    js/demo.js, sample-song.mp3         Try the demo: its planned lights and the music-box song
    demo/                               The sample song's parts, drum hits, sounds and words
    js/devicetest.js                    Frames for testing a light's parts on the Devices tab
    js/labtemplates.js                  Packet lab starting points
    js/lightgroups.js                   Light groups: members, names, which lanes a selection's effect goes on
    js/layout.js                        Movable panel layout
    js/liblayout.js                     Library lists as cards or rows (the Cards / List switch)
    js/palettes.js                      Colour palette presets
    js/bakekey.js                       A short note of which lights a show was baked for, kept with the bake so reopening it needn't bake again
    js/folders.js                       Folders you go into, in every Library list: the tree, moving, deleting, finding
    js/libfolders.js                    The Library lists that keep their folders together, and keeping a renamed item in its folder
    js/palettepicker.js                 The window for picking a palette by its colours
    js/showpalette.js                   A show's own palette: followed by name, with a copy of its colours
    js/coverpalette.js                  A song's colours: a palette from its cover art for lights, its name, the AI's request
    js/stretch.js                       Moving, cutting and pasting a selected stretch of time across lanes
    js/joins.js                         Moving the join between two back-to-back effects
    js/preshow.js                       The pre-show check's sums and words: what you saw, the results, Setup's last-checked line
    js/showhealth.js                    Show health: a saved show's problems (clips that won't show, out of date, removed lights), in words
    js/report.js                        Report a problem: the GitHub issue's title, body and link, and the browser in words
    js/lyrics.js                        Lyrics for Singing faces: placing lines across the singing, tapping along, moving words, words to mouth shapes
    js/align.js                         Line up with the singing: lyrics placed word by word where an AI hears them sung (CTC alignment)
    js/faces.js                         Singing faces: the built-in characters, faces drawn from recipes (the face maker), yours kept for effects
    js/phones.js                        Phones join the show: the house's main colour, the Phones lane's id, reading a bake's phone colours
    js/video.js                         Export video: where things go on the frame, the sections bar, IVF wrapping for VP9
    js/schedule.js                      Schedule entries in words, and small helpers for them
    js/schedulepage.js                  The Schedule tab: entries in priority order, saved as you go
    js/playlisteditor.js                Playlist editor: where a dragged card lands, running time, building blocks
    js/sceneeditor.js                   Scene editor and Your scenes: rows per light, preview, saving and baking
    js/stems.js                         Split into parts: the song's spectrum in and out of each AI model (MDX-Net: vocals, drums, bass), chunk by chunk
    js/stemsworker.js                   Split vocals' worker: fetches the model and its runtime, runs the split
    js/notesworker.js                   Section notes on this device: a small AI model (Qwen2.5-1.5B) run in the browser
    js/stemsmath.js                     Split into parts' helpers: the spectrum maths, on several cores
    js/splitvocals.js                   Split into parts… on a song: decode, split in the worker, keep each part with the song, find the drum hits
    js/roles.js                         Light roles: what each light reacts to, guessed, then your house's and each show's own
    js/drumhits.js                      When each kick, snare, hi-hat and crash lands, from a song's drums part
    js/sounds.js                        What can be heard in a song (bells, choir, guitar…) and its mood, from YAMNet
    js/songparts.js                     The Music editor's faders and changes for the song's own vocals, drums, bass and rest
    js/mashfit.js                       How well one song fits over another (tempo and key), and lining clips up on the bar
    js/reactui.js                       React to music settings for a scene (Scene editor and Advanced scenes)
    js/housescenes.js                   A scene's sums: what each light plays, its loop, its row's colours
    js/showbright.js                    Show settings → Brightness: the whole show and each light in it
    js/publicsettings.js                The Public page tab: its address, dates and queue in words
    js/sectionnotes.js                  Notes for song sections, from what each sounds like
    js/showplayer.js                    Show player: plays songs of shows started with no speaker
    js/music.js                         Music editor: cutting, trimming and splicing songs
    js/musiclevel.js                    The song's loudness over time, and each split part's, saved with a show for Music level
    js/cutfinder.js                     Suggest cuts: where whole bars can go without the join being heard
    js/drafts.js                        Keeps the Music editor's drafts on the server as you edit
    js/loudness.js                      How loud a song is, and evening it out (Make song file)
    js/layers.js                        Layers: clips pinned to the song, mixing them in, and the limiter
    js/mixer.js                         The Music editor's bass, mid and treble faders and DJ filter, with changes that glide
    js/tempo.js                         Matching a layer to the song's tempo, keeping its pitch
    js/volume.js                        The song volume slider shared by the Show editor and Music editor
    js/songload.js                      Fetching a song, and saying plainly why one did not load
    js/statusline.js                    The message spot in the top bar: saved, settled and error states
    js/showlist.js                      Your shows: the rows of the show list (sorting, details, copy names)
    js/songlist.js                      Library → Songs: the rows of the song list and its search
    js/analysis.js                      Song analysis: tempo, beats, bars and sections
    js/analysis-worker.js               Runs the analysis off the main thread
    js/autogen.js                       Generates a draft show from the analysis
    js/newshow.js                       The New show window's name and start choices
    js/sharing.js                       Share and Import show: the .halidayshow file, light suggestions, tracks
    js/upload.js                        Sends big songs and baked shows in pieces, under ingress's 16 MB limit
    js/models.js                        Reads models.json: each Govee model's tested status and settings
    js/convert.js                       Convert to WLED: a Govee light becomes a WLED light, parts stretched
    js/wledsegments.js                  A WLED as a light per segment: each from its first LED, with its segment id
    js/addsong.js                       The Add a song window's names and messages
    js/lightspeed.js                    How fast each protocol can change a light, and previews at that pace
    js/compat.js                        Whether a clip's effect can show on its light, for marking and blocking
    js/controllers.js                   Pixel controllers (DDP, E1.31): where a new light starts, overlaps
    js/aiclips.js                       Describe it: context for the AI, checking its clips and presets
    models.json                         Our list of Govee lights: tested status and default settings
tools/build_models.py                   Adds new lights from Govee's LAN Control list to models.json
tools/make_sample_song.py               Renders the demo's music-box Jingle Bells (static/sample-song.mp3)
tools/check_guide.py                    Checks the user guide's links and keeps its previous/next lines
tools/screenshots.py                    Makes the user guide's screenshots from the demo
tools/govee_btsnoop.py                  Decrypts the Govee app's Bluetooth traffic from an Android log
docs/guide/                             The user guide, a page per topic (the one to edit)
docs/README.md                          Index of the notes below, one per kind of light
docs/govee-protocols.md                 How Govee lights are driven: findings, measurements, open questions
docs/capture-help.md                    Capturing the Govee app's traffic, for working out new commands
docs/wled.md                            How WLED strips are driven: DDP, and how WLED segments become parts
docs/ddp.md                             Pixel controllers over DDP: several lights on one controller
docs/e131.md                            E1.31 (sACN) controllers: universes, shared universes, stopping
docs/ha-lights.md                       Home Assistant lights and switches: pace, switching, putting back
docs/twinkly.md                         Twinkly (experimental): login, realtime packets, putting back
docs/public-page-security.md            Security review of the public page: what faces the internet, what was fixed
custom_components/haliday_show/         The Home Assistant integration (from the Marketplace; hacs.json at the root)
tests/                                  pytest and node tests (tests/js)
tests_integration/                      The integration's tests, with Home Assistant's test kit
```

</details>

## 🤖 How this is made

HA-liday Show is a hobby project, and almost all of its code is written by AI (Anthropic's Claude), with
a person deciding what to build and trying it on real lights. Every change runs through automated tests
and a test build before it's released. Govee models with a **✓ works** or **⚠ limited** badge in the
model list have been tried on real lights; ones marked **? untested** are best effort. WLED,
pixel controllers, Home Assistant lights and Twinkly have so far only been tested against pretend
devices on the wire, so reports from real ones are especially welcome. If something doesn't work on yours, please
[open an issue](https://github.com/gdeboos/ha-liday-show/issues): **Help → Report a problem…** in the app
fills one in for you, with the details that help, and takes out names, addresses and codes first.

## 📄 Licence

MIT, see [LICENSE](LICENSE), except one folder: `haliday_show/app/halidayshow/static/js/wled-effects/`
holds WLED's own effects translated to JavaScript (to preview them in the editor), and stays under
WLED's licence, the EUPL 1.2 (see the `LICENSE` and `README.md` in that folder). Not affiliated with
Govee, WLED, Twinkly or Home Assistant.
