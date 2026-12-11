<!-- The user guide is written here, a page per topic. tools/check_guide.py checks its links. -->

# Troubleshooting

When something's not right, and where things are kept.

Something wrong, or not as you expected? **Report a problem…** at the bottom of the **Help** panel (or
**Report this** beside an error message in the top bar) opens a short window: say what went wrong, then
**Open on GitHub** for a new issue already filled in (you'll need a free GitHub account), or **Copy** to
paste it anywhere else. It adds your version, how HA-liday Show is installed, the kinds of lights you
have, your browser and the app's recent warnings and errors. Names, addresses, song names and your
codes and PINs are taken out first, and **What's sent with it** shows exactly what goes. The recent
warnings are kept in memory only, never written anywhere, and start afresh when HA-liday Show restarts.

| Problem | Try |
| --- | --- |
| The app won't start and its **Log** says a port is already used | Home Assistant gives HA-liday Show a free port when it first starts, so another app has taken it since: stop that app or change its port. On Docker or pipx, set `HALIDAY_SHOW_PORT` to a free one. If it's the public page's port, change **public_port** on the app's **Configuration** tab. |
| Scan finds no WLED strips | Check they're switched on and on the same network. Add the strip by IP instead (it's on the WLED app's **Info** page). |
| Only part of a WLED strip lights up | In WLED, open **Config → Sync Interfaces** and untick **Use main segment only**. |
| A pixel controller doesn't light | For DDP, check DDP is switched on in the controller's settings. For E1.31, check it takes E1.31 as **unicast** and that **universe** and **channel** in the light's window match the controller's set-up. Then check **LEDs** matches the number on the string. |
| Scan finds no Govee lights | Check **LAN Control** is on for each light in the Govee Home app, and that Home Assistant and the lights are on the same network with multicast allowed. Add the light by IP instead. |
| Test only turns a Govee light on | Change **Protocol** on the Devices tab and test again. |
| Only the first part of a Govee light lights up | Some Govee lights only accept a few segments in realtime mode. The 30 m Christmas String Lights 2 (H70C5) stops at 44 bulbs. The 100 m version (H70C9) also lights only part of the string. The 480LED Net Lights (H6811) reach about half the net. **Whole light (one colour)** lights the whole string, one colour at a time. Run from a WLED controller, every bulb lights: see [Moving a Govee light to WLED](lights.md#moving-a-govee-light-to-wled). |
| The editor stops loading a few minutes after starting | Open the app's **Log** and look for *the app has been stuck*. Report a problem on GitHub with those lines included: they show what HA-liday Show was busy with. Restarting the app gets you going again. |
| A Home Assistant light lags behind the music | They change at most 4 times a second (a switch once a second), so fast effects look steppy. Use fades, colour changes and pulses on them. |
| A Twinkly light doesn't light | Twinkly support is experimental. Please say what happens on GitHub. |
| The integration says *Cannot connect to host 127.0.0.1:8099* | Update the integration to 0.2.527 or later in **Settings → Marketplace**, then restart Home Assistant. It then finds the app's new port by itself. |
| A Twinkly light stalls part-way | Turn off Home Assistant's own Twinkly integration while you use it (see [Twinkly lights](lights.md#twinkly-lights-experimental)). |
| One of a Twinkly's two strings runs backwards | Tick **Second string reversed** in the light's window. |
| A Twinkly's effects start on the wrong one of its two strings | Tick **Strings swapped** in the light's window. |
| Effects run from the wrong end | Turn on **Reverse** on the Devices tab. |
| Lights run ahead of or behind the music | In the browser, adjust **Light offset** under **Setup → Speakers**. On a speaker, adjust its **Delay ms** in the same place. |
| A speaker can't be added | The test shows Home Assistant's reason. Some integrations can't play files from the media folder; use another media player for the song. |
| A show from an automation plays no music | Set a **Show speaker** for the show, or a **Default show speaker** on the Speakers tab. |
| House lane effects do nothing | Trace the lights on the House tab first. |
| The House view looks sparse | Set **Bulbs** on the Devices tab to the real count. |

## Where things are stored

Shows, scenes, devices and their groups, palettes, your presets, playlists, the schedule and
building blocks, each song's beats, parts, notes and marks, your song folders, the Music editor's
drafts, the house photo, the public page's own picture and settings live in the app's config folder (`/app_configs/<slug>_haliday_show/`, or `/addon_configs/…` on older Home Assistant), so
they are included in Home Assistant backups. Uploaded songs go to `/media/haliday_show/` (samples to its
`Samples` folder) so media
players can play them. The editor layout, the editing speaker, the song volume, the Show player's light offset,
**Show the Labs tab** and a few other editor choices (such as **Snap**, zoom and **Loop**) are kept in each browser.

<!-- nav: made by tools/check_guide.py -->

---

← [Setting up the AI](ai.md) · [Contents](README.md) · [Running without Home Assistant](without-home-assistant.md) →
<!-- /nav -->
