# Changelog

## 0.2.532

- **Fixed: on iPhones and iPads, Listen on the visitors' page kept stopping and starting.** The music
  played for a couple of seconds, went quiet, then carried on, over and over, in Safari and Chrome
  alike (laptops and Android phones were fine). Those phones now keep the music in time without the
  small speed changes they can't handle, so it plays smoothly. Any other phone found to have the same
  trouble switches over by itself.

## 0.2.531

- **The 100 m Christmas String Lights 2 (H70C9) are now marked as limited.** Someone found that in
  realtime mode they only light part of the string, as the 30 m version does. The editor now warns you
  before you design a show for the whole string. **Whole light (one colour)** still lights all of it.

## 0.2.530

- **The 480LED Net Lights (H6811) are now marked as limited.** Someone found that in realtime mode
  they only light about half the net. The editor now warns you before you design a show for the whole
  net. **Whole light (one colour)** still lights all of it, one colour at a time.

## 0.2.529

- **New for Twinkly: Strings swapped.** On a set of two strings where effects start on the wrong
  string, open the light's window under **Setup → Devices** and tick **Strings swapped**. The two
  strings change places, and each keeps running the way it already does.

## 0.2.528

- **Fixed: Home Assistant's HA-liday Show entities could stay unavailable until a restart** if the
  app's link to your MQTT broker failed in an unexpected way. It now keeps trying to reconnect, as it
  already did after an ordinary drop.
- If HA-liday Show ever stops responding (the editor won't load and shows stop), its **Log** now says
  so after 10 seconds, with details of what it was doing. Please include those lines when you report
  it on GitHub, so it can be fixed.

## 0.2.527

- **Fixed: the HA-liday Show integration stopped working after 0.2.526** (*Failed setup, will retry …
  Cannot connect to host 127.0.0.1:8099*). It was still looking for the app on its old port. It now
  asks Home Assistant where the app is each time it starts, so it follows the new port by itself.
  Update the integration (**Settings → Marketplace**), then restart Home Assistant.

## 0.2.526

- **Fixed: the app no longer fails to start when another app already uses port 8099.** Home Assistant
  now picks a free port for HA-liday Show itself. You don't need to do anything: the sidebar panel and
  the HA-liday Show integration follow it. If you ever add the integration by hand, the port is in
  the app's **Log** (*on port …*).

## 0.2.525

- **Govee H705C (45 m Permanent Outdoor Lights):** a new one now starts on **Whole light (one colour)**,
  as Realtime only turns it on. Its model shows **⚠ limited** with a note saying why. Lights you've
  already added keep their settings.

## 0.2.524

- **New for Twinkly: Second string reversed.** On a set of two strings where one runs the wrong way
  (the **Test** dot goes backwards along one string only), open the light's window and tick **Second
  string reversed**. Use **Reverse** as well if the whole light still starts from the wrong end.
- **Twinkly lights that stall part-way:** the guide now says to turn off Home Assistant's own Twinkly
  integration while you use the light here, as it knocks the light out of the mode shows use.

## 0.2.523

- **Fixed: Home Assistant no longer warns about HA-liday Show's folders every few hours.** The app now
  asks for its config folder using Home Assistant's new "app" names, so the Supervisor's warning about
  old names stops. Your shows, lights and settings stay exactly where they are.

## 0.2.522

- **Fixed: recording a video no longer silences the music on your phone.** On Android (and Chrome or
  Edge anywhere) the song is now copied onto the video, so you keep hearing it while you film. If a
  video is recorded while the song changes, the video carries on but may go quiet for the next song.

## 0.2.521

- **Record is now a small camera button** at the end of the row, so **Listen** and **Join** keep their
  room and nothing breaks across two lines on the visitors' page.

## 0.2.520

- **Fixed: Let visitors record a video of the lights now stays ticked.** In 0.2.519 the tick under
  **Public page → Listening** wasn't saved, so it came back unticked and visitors never saw **Record**.

## 0.2.519

- **Visitors can record a video of your lights.** Tick **Let visitors record a video of the lights**
  under **Public page → Listening**, and visitors get a **Record** button. It opens the camera full
  screen, with **Flip** to swap between the back and front cameras, even mid-video. If they're
  listening, the song goes on the video in time with the lights (never their microphone), with a small
  "Made with HA-liday Show" in the corner. Then they can **Share** or **Save** it. Videos stay on their
  phone. The camera needs the page reached over https, such as through your tunnel.

## 0.2.518

- **The welcome's last step gets drawings too.** **Hear the music** shows a phone with headphones and
  **Join the show** a phone held up glowing, in the same style as the phone on **Pick a song**. Their
  **Listen** and **Join the show** buttons still work there and then.

## 0.2.517

- **Test mode on the public page.** On your unlocked admin phone (tap the title five times), press
  **Test mode** to try the page out without disturbing the neighbours. Picks work as usual on phones
  (queue, timings, **Listen**, **Join**) but nothing goes to the lights or the speaker. Everyone on the page
  sees a note that you're testing. Press **End test mode** when you're done; it also ends by itself after
  30 minutes.

## 0.2.516

- **The welcome's "Pick a song" step no longer looks like a real button.** The copy of one of your
  shows with a **Start** button is replaced by a **How it works** drawing: a phone showing the list of
  songs, with a finger pressing one, beside two numbered steps (**Find a song in the list**, **Press its
  Start**). Change the wording under **Words → Welcome**.

## 0.2.515

- **Pick the next song without leaving the show.** While a visitor's phone has joined the show, the
  bottom of the screen now shows what's on and what's next, with **Pick next** (**Vote next** in Vote
  mode). It shrinks the colours to the top third and brings up the list of shows underneath. After a
  pick, on **Back to the lights**, or after 15 seconds untouched, the colours fill the screen again.
  **Leave** has moved to the top corner. You can change the new wording on the **Public page** tab,
  under **Words → Joining the show**.

## 0.2.514

- **House and group effects now light every bulb on your icicles.** On an icicle light with a segment
  for each LED (a WLED light, say), effects on the **House** lane, and House effects on a group, only
  coloured the first bulb or so on each drop, so they looked thin. Every bulb now gets its own place on
  the house, down its drop, so the effect fills the whole light. The **House** view shows it the same
  way: each bulb on a drop in its own colour.

## 0.2.513

- **A playlist no longer stops without a word.** If something went wrong while one of a playlist's
  scenes or blocks was playing, the whole playlist quietly stopped: the app and your Home Assistant cards
  said **Nothing is on your lights now**, while lights on WLED's own effects carried on with the last
  effect they'd been given. The playlist now moves on to its next item, and the app's log says what went
  wrong.

## 0.2.512

- **Music level and Music bars can follow one part of the song.** Their new **Follows** setting picks
  **vocals**, **drums**, **bass** or **the rest** instead of **the whole song**, so a strip can pump with
  just the bass line, say. The song needs **Split into parts…** first. Each part is measured the next
  time you open the show, and kept with it. A song that isn't split carries on following the whole song.
## 0.2.511

- **Muting a part in the Music editor works straight away.** Muting or soloing the song's **Vocals**,
  **Drums**, **Bass** or **Rest** while the song played sometimes didn't take effect until you pressed
  **Play** again, because that part's audio was still loading. Now the song carries on from where it
  was as soon as the part is ready, with your change heard.

## 0.2.510

- **The pre-show check spots WLEDs whose Wi-Fi dozes.** WLED has a **Disable WiFi sleep** setting; with
  it unticked, the WLED's Wi-Fi naps between packets and shows can stutter. **Setup → Devices → ✓ Pre-show
  check** now reads it from each WLED and, if it's on, shows an amber line with a **Fix** button. **Fix**
  changes it on the WLED and restarts it, which takes about 10 seconds. You only need to do it once.

## 0.2.509

- **Smoother fast effects.** About one frame in 18 was being dropped on its way to your lights, which
  showed as a small hitch a couple of times a second on fast, busy effects (chases, sparkles, anything
  moving along a string). Every frame now goes out, at the same 40 frames a second as before. This
  applies to WLED, Govee realtime, DDP, E1.31 and Twinkly lights; nothing else changes.

## 0.2.508

- **No more warning in Home Assistant's log about the device registry.** The HA-liday Show integration
  looked through Home Assistant's devices in a way Home Assistant now warns about (and will stop allowing
  in 2027.9). It now does it the new way, so the warning that appeared in **Settings → System → Logs**
  after starting Home Assistant has gone. Nothing else changes.

## 0.2.507

- **Song cards match show cards.** In **Library → Songs**, cover art is now square and the cards are the
  same size as in **Library → Shows**, so a song and its shows look the same. As cards, the page uses the
  full width, as **Shows** does.
- **Edits fit inside their song's card.** An edit's colours, **♪ Lyrics** and **Parts** now wrap onto
  more lines instead of running off the side of the card, and its ✂ and **▶** sit at the top.

## 0.2.506

- **Songs as cards.** **Library → Songs** now shows each song as a card with its cover art across the top
  and **▶** on it, like **Library → Shows**. **Cards** and **List**, at the top right, switch back to the
  rows you had before.
- **A song's edits and drafts fold into its card.** A strip at the foot of a card says what's inside, such
  as **1 edit · 2 drafts**. Press it to open them in the card, and again to put them away. While you
  **Find** something or pick **Edits**, **Splits** or **Drafts**, every card is open so you can see what
  matched.

## 0.2.505

- **The effect window no longer stretches.** With your browser zoomed (110%, say), the moving previews
  in the effect window kept getting wider until they pushed the window, or the page, out of shape. They
  now stay the size of their buttons at any zoom.

## 0.2.504

- **No more flashing between scenes in a playlist.** Going from one scene (or colour or effect block) to
  the next made Govee lights flash a few times, because they were let go and taken back in between. They
  now carry straight on into the next block. Switching from one scene to another by hand, or on the
  schedule, no longer flashes either.

## 0.2.503

- **Profiles: plan next year's display.** Under **Setup → Devices → Profiles**, press **+ New profile** to
  make a copy of your house, such as **Next year**. Add the lights you mean to buy, take out ones you're
  replacing, upload a new photo, trace it and regroup lights, all without touching tonight's lights.
  Your shows are shared: open one in the plan and it has lanes for the plan's lights, while lanes for
  lights that aren't in it are hidden (never deleted).
- While you look at a plan, a banner says so and nothing plays on your lights: **▶ Play** plays in the
  preview only. Switch with **Profile** in the top bar, or **Back to Now** on the banner.
- When the lights go up, press **Make this the live one…**. Shows, schedules, Home Assistant and the
  visitors' page then play on it, and your shows are saved again for the new lights in the background.
  The old profile stays as it was, so you can switch back.

## 0.2.502

- **Singing faces on shaped props.** A face prop can now sing along: its mouth shapes light one at a time
  with the singer, its eyes blink, and the rest is its outline. Importing an xLights model brings its face
  with it; or set one up by hand under **Singing face** in the prop's window (**Setup → Devices**), picking
  the bit for each mouth shape and the eyes. Then add **Prop's singing face** to the prop's lane. It
  follows the song's lyrics too, once you've added them with **Lyrics…**.

## 0.2.501

- **Bits for shaped props.** A star's points, a spinner's arms or a snowflake's middle can each have
  their own lane in the Show editor. An xLights model's submodels come in as bits when you import it,
  or make your own in the prop's window under **Setup → Devices**: press **+ New bit**, then press LEDs on
  the picture. Bits can share LEDs; where they do, the clip that started last shows.
- **Generate**, the AI and shared shows use bits too, and importing a shared show suggests your prop of
  the same shape.

## 0.2.500

- **Shaped props: stars, wreaths, spinners and more.** A WLED light or pixel controller can now be a
  shaped prop. Open it under **Setup → Devices** and pick its **Shape**: **Star**, **Circle or wreath**,
  **Spinner**, **Candy cane** or **Window frame** (set a few numbers, such as points and LEDs per point),
  or **xLights model (.xmodel)…** to load a vendor's prop file, such as a coroplast snowflake. A picture
  shows where each LED sits, and **Test wiring** lights the real prop the same way, LED 1 white, so you
  can check where the wire starts.
- On the house photo, give it the **Its shape** style and drag its corners round the prop.
- In the Show editor, a clip on a shaped prop has **Runs**: **Round the shape**, **Out from the middle**,
  **Along each arm**, **Left to right**, **Top to bottom** or **Along the wire**. Fire, snowfall and the
  House patterns are drawn across the shape. More is coming: lanes for a prop's bits, and singing faces.

## 0.2.499

- **No more warning in Home Assistant's log about the HA-liday Show integration.** Home Assistant warned that the integration looks up a device in a way that stops working in 2027.8. It now does it the new way, so nothing changes for you.

## 0.2.498

- **Pictures of every dashboard card in the guide.** The
  [Dashboard cards](https://github.com/gdeboos/ha-liday-show/blob/main/docs/guide/dashboard-cards.md) page now
  has a section for each card (Player, Browse, Scenes, Schedule, Visitors and checks, House) with a
  picture of it, so you can see what each one looks like before you add it.

## 0.2.497

- **A new user guide, with screenshots.** The guide is now a page per topic on GitHub (songs, the Music
  editor, scenes, the public page, visitors' phones, dashboard cards and so on), grouped by what you're
  doing, with a picture of each page and **previous** and **next** links. Open it from
  [the guide's contents](https://github.com/gdeboos/ha-liday-show/blob/main/docs/guide/README.md).
- The app's **Documentation** tab is now a short overview with the quick start and links to each page,
  instead of one very long page.
- **? Help**'s **More in the guide ↗** links, and the dashboard cards' help links, go to the new pages.

## 0.2.496

- **Turn the visitors' page on and off from Home Assistant.** The **HA-liday Show: Visitors and checks** card has a button to turn the page on or off, and a **QR code** button that shows the code visitors scan, handy for holding your phone up at the gate. There's also a **Visitors' page** switch on the **HA-liday Show** device, so an automation can open the page at dusk and close it at bedtime. You can hide the new buttons in the card's options.

## 0.2.495

- **Run the pre-show check from Home Assistant.** The **HA-liday Show: Visitors and checks** card has a **Run check** button that lists anything to fix or look at, so you can check from your phone while you're out by the lights. There's also a **Run pre-show check** button on the **HA-liday Show** device and a **HA-liday Show: Run pre-show check** action, so an automation can run the check every evening and tell you if something's wrong (there's an example in the guide). It does everything the check in HA-liday Show does by itself; watching each light blink still needs HA-liday Show.

## 0.2.494

- **A Schedule card for your dashboard.** **HA-liday Show: Schedule** shows what plays when, today and the days ahead, as a timeline with a day on each row and a line for now. Shows and playlists are the tall bars and scenes the thin ones; what's already finished today is faded. Press a bar for its times. On a narrow card, or if you choose **List** in its options, it's a list instead. You can also choose how many days it shows and leave scenes out. See **Dashboard cards** in the guide.

## 0.2.493

- **A Govee light that doesn't answer the pre-show check is now amber, not red.** Some networks, such as lights on their own VLAN, let commands reach a Govee light but not its answers back, so it plays shows fine but can't answer the check. It's now flashed in the **Looking** step like the others for you to confirm by eye, and it no longer sends Home Assistant a **not answering** event.

## 0.2.492

- **Scene buttons show their colours.** On the **HA-liday Show: Scenes** card, each button has a strip of that scene's colours along its bottom, so you can spot the one you want.
- **Tap a light on the House card** to see which light it is (and which part and bulb).
- **Season tags on Browse.** A show with a season has a small tag on its tile, such as **Halloween**.
- **Open HA-liday Show from any card.** If HA-liday Show is in your Home Assistant sidebar, each card has a small **↗** in its corner that opens it. Each of these can be switched off in the card's options.

## 0.2.491

- **Fixed: Govee lights that work in shows failing the pre-show check.** The check found Govee lights only by a scan across your network, which some routers don't pass on and some lights answer in a way it didn't hear. Now any light the scan misses is asked directly at its address, as shows talk to it, before the check says it didn't answer. **Find lights** on **Setup → Devices** also hears lights that answer that way.

## 0.2.490

- **The HA-liday Show cards resize properly.** On a sections dashboard, the card editor's **Layout** tab no longer warns that they don't support resizing. Each card starts at a sensible size, tidies itself up when you make it narrow, and scrolls inside itself when you give it a set height. The **House** card's picture grows or shrinks to fill the space you give it.

## 0.2.489

- **The HA-liday Show cards have a visual editor.** Press a card while editing your dashboard to set its options, no YAML needed. Every card has a **Title** and **Hide the title**. You can also hide parts of each card (the cover art, what's next, Brightness, the pre-show check and so on), pick which scenes the **Scenes** card shows and in what order, set its **Columns**, make **Browse** show only shows or only playlists with smaller or bigger tiles, and set how tall the **House** card can be. Cards you've already added look the same as before. See **Dashboard cards** in the guide.

## 0.2.488

- **Your house on your dashboard.** With the HA-liday Show integration, **+ Add card** now offers **HA-liday Show: House**: your house photo with the lights moving on it as they are right now, drawn just like the editor's **House** tab. It's handy on a wall tablet, or to check the show from your phone when you're away. See **Dashboard cards** in the guide.
- That completes the Home Assistant integration: entities without MQTT, actions, events, sensors, a player, and five dashboard cards.

## 0.2.487

- **Two more dashboard cards.** With the HA-liday Show integration, **+ Add card** now also offers **HA-liday Show: Scenes** (a button per scene, with **Brightness** and **Off**) and **HA-liday Show: Visitors and checks** (the visitors' page, the queue or votes, phones listening, the last pre-show check, and **Skip this pick**). See **Dashboard cards** in the guide.

## 0.2.486

- **HA-liday Show cards for your Home Assistant dashboards.** With the HA-liday Show integration, **+ Add card** now offers **HA-liday Show: Player** (what's playing and what's next, with **Play**, **Stop** and **Skip**) and **HA-liday Show: Browse** (your shows and playlists as tiles in your folders: press one to play it). They work on phones and away from home, for everyone in your household. See **Dashboard cards** in the guide.

## 0.2.485

- **A player in Home Assistant.** With the HA-liday Show integration, the **HA-liday Show** device now has a **Player**: the show that's on, its song and cover art, its playlist and how far through it is. Pick a show as its **Source**, then **Play**, **Stop**, or **Next** to skip a visitor's pick. It works with Home Assistant's media control card.
- **More sensors in Home Assistant:** **Next on the schedule**, **Visitors waiting**, **Phones listening**, **Last pre-show check** and **Visitors' page open**. See **Sensors and the player** in the guide.

## 0.2.484

- **Actions in Home Assistant.** With the HA-liday Show integration, automations and scripts get **HA-liday Show: Play** (a show, playlist or scene, and for a show a speaker of your choice and a start point), **Stop**, **Skip** (ends a visitor's pick) and **Season props**. If something's wrong, such as a show name that doesn't exist, the action says so.
- **Events in Home Assistant.** The **HA-liday Show** device now has **Show**, **Visitors**, **Pre-show check** and **Lights** event entities. They show in the logbook and can start automations: when a show starts or ends, a visitor picks or votes, a pre-show check finishes, or a light doesn't answer it. See **Actions** and **Events** under **Home Assistant integration** in the guide.

## 0.2.483

- **New: the HA-liday Show integration for Home Assistant.** Install it from **Settings → Marketplace** with **Add from link** (`https://github.com/gdeboos/ha-liday-show`), and Home Assistant gets your shows, playlists, scenes and season switches without needing MQTT. After a restart, it's waiting under **Settings → Devices & services → Discovered**. The entities keep the names they had with MQTT, so your automations keep working. See **Home Assistant integration** in the guide.
- This is the first step: more sensors, a media player, actions, events and dashboard cards follow in the next updates.

## 0.2.482

- **Small fixes to the new folder windows.** The song window now opens in the folder of the song picked now, in **New mashup** and **Remove song**. Shortcut keys like Space and Delete no longer act on the show while a **Change…** button has focus. Pressing a preset folder in the effect window keeps your place for the keyboard.

## 0.2.481

- **Preset folders in the effect window.** With **Show presets** on, your folders from **Library → Presets** show under the filters. Press one to see only your presets in it, still grouped under their effects, and **All presets** to see everything again.

## 0.2.480

- **Mashups and Remove song use your folders.** In **New mashup**, **The singing from** and **The music from** now open the song window with your folders (press **Change…**). So does **Another song** when you remove a song that shows use, which used to list file names.

## 0.2.479

- **Faces and pictures from your folders.** A Singing face's **Character** and a Picture effect's picture are no longer drop-down lists: press **Change…** for a window with your folders from **Library → Faces** or **Library → Pictures**, and **Find** to look in all of them. The built-in faces are there too, marked **Built in**.

## 0.2.478

- **New show and New scene: palettes in folders.** The colours step of **+ New show** and **+ New scene** now shows your palettes in your folders from **Library → Palettes**, then the built-in ones. If the palette picked is in another folder, a line under the list says which.

## 0.2.477

- **Palettes in folders.** The window that opens from **Palette → Change…** (on a clip, in **Show settings**, **Generate**, playlist blocks and the Scene editor) now shows **Your palettes** in your folders from **Library → Palettes**. Press a folder to go into it, and the heading to come back out. It opens in the folder of the palette you're using.

## 0.2.476

- **Schedule uses your folders.** **+ Add to schedule** (and pressing a row's name to change what it plays) now shows your folders from the Library on the **Playlists**, **Shows** and **Scenes** tabs. **Find by name** still looks everywhere, and says which folder each one is in.

## 0.2.475

- **Phones are in time from the first beat.** When a show starts and phones are listening, each phone now loads the song first. The lights start once every listening phone has it, waiting no more than 3 seconds so one slow phone can't hold things up, and the page says "Getting the music ready…" meanwhile. Before, the phone started a second or two behind and took about 5 seconds to catch up.
- **The next song loads while the current one plays.** Phones load the next show in the queue during this one, so it starts in time too.
- If a phone does start out of time, it now puts itself right within about a second, not 5.

## 0.2.474

- **Every slider shows its exact number.** Every slider in the editors now has a small box beside it with its exact setting, such as **Speed** and **Intensity** for **WLED's own effect** in the Scene editor, so you can set several lights to exactly the same. Type a number into the box, or use the **↑** and **↓** keys there (hold **Shift** for bigger steps). The **←** and **→** keys still nudge a slider you've clicked on.

## 0.2.473

- **Fixed: WLEDs set to sync took each other's effects.** In a scene where several WLEDs each play a different **WLED's own effect**, WLED's own Sync passed each one on to the others, so they all ended up on whichever was set last. Now HA-liday Show tells each WLED not to pass its look on. Your Sync settings in WLED stay as they are, so changes you make in the WLED app still sync.

## 0.2.472

- **A playlist carries on after a restart.** If HA-liday Show restarts while a playlist is playing (after an update, a Home Assistant or computer restart, or a crash), it picks up again from the show or block it was on, whether you put it on yourself, from Home Assistant or from the **Schedule**. A scene that was on comes back too. Anything you'd stopped stays off, and a scheduled one whose end time passed while it was restarting stays off.

## 0.2.471

- **You can see the AI working on a song's colours.** In the **Colours from this song** window, the AI's turn now has a spinner and, after a few seconds, how long it's taken so far. It can take up to a minute.
- **A song's palette shows in Library → Songs.** A song with colours kept with it has a small strip of them, with the palette's name, beside its **♪ Lyrics** and **Parts** pills. Press it to pick again. The row updates as soon as you press **Use these**.

## 0.2.470

- **Choose a song uses your folders.** In the Show editor, **Change…** beside the song now shows your folders from **Library → Songs** instead of one long list. It opens on the folder the show's song is in, and **Find a song in any folder** searches them all.

## 0.2.469

- **Lyrics… no longer keeps you waiting.** The window opens straight away instead of sitting on "Getting the words ready…". The first time you open it for a song, it still has to find where the singing is, which can take a while; a line at the top says so, and you can read or type the words meanwhile. Only placing the words and **Save** wait for it.

## 0.2.468

- **Visitors can start a show straight away over your scenes.** While a scene, or a block of your playlist (such as your scenes playlist), is on, the visitors' page now offers **Start** instead of **Queue**, and no longer says they'll wait for the block to finish. Their pick takes over at once, then your scenes carry on.

## 0.2.467

- **Fixed: visitors' picks waited behind a playlist of scenes.** While a playlist's scene, colour, effect or off block was on, a visitor's pick waited for a show that never came, so with a scenes-only playlist it never played. Now a block doesn't hold a pick back, just as a scene on its own doesn't: the pick plays straight away, then your playlist carries on with its next item. Pauses still play out in full first.
- **The visitors' page names your playlist.** While one of your playlist's blocks is on, the page says **On now:** with the playlist's name, rather than "Scene block". It shows no progress bar and no **Listen** button, since a block has no song to hear.
- In the editor, a playing scene block now goes by its scene's name.

## 0.2.466

- **Lyrics… opens straight away.** In the Music editor, **Lyrics…** no longer downloads the whole song again before opening, so it's much quicker. Wherever it does still need to load the song, a window now opens at once saying so, with a **Cancel** button, instead of nothing seeming to happen.

## 0.2.465

- **Different opening hours on different days.** Under **Public page → Hours**, press **+ Add more hours** for another set of opening hours with its own days, such as staying open until 22:30 on Saturday and Sunday. Each set has its own **Opens**, **Closes** and days, and **✕ Remove** takes one away. Where two sets cover the same time, the page stays open until the later closing, and **Shows finish by closing time** goes by that later time too. Your existing hours stay as they were.

## 0.2.464

- **Picking a playlist's scene, by folder.** A **Scene** block in the Playlist editor now has a **Change…** button instead of a drop-down. It opens a window with your scene folders: go into a folder (it opens in the one the current scene is in), go back with the path at the top, or type in **Find a scene** to search every folder.

## 0.2.463

- **Fixed: big backups wouldn't import.** **Import…** on **Setup → Settings → Your data** stopped with "Maximum request body size 16777216 exceeded" for an export over 16 MB (lots of pictures or faces, say), because Home Assistant turns away anything bigger in one go. Big backups now go up in pieces, with how far it's got shown as it sends.

## 0.2.462

- **Delete copies you don't need.** Each copy kept under **Setup → Settings → Your data** now has a **Delete** button, which asks first, so you can clear out old ones.

## 0.2.461

- **The demo's song comes ready.** **Try the demo** now adds the sample *Jingle Bells* already split into its vocals, drums, bass and the rest, with when each drum lands, its sounds and its words placed. The demo show follows the drums, the Music editor shows its parts, and the words appear on the timeline, with no split to wait for.

## 0.2.460

- **The setup guide catches up.** In its last step, **Add my own song…** now opens **Add a song**, so your song is split into its vocals, drums and bass, keeps its words if you paste them and offers its cover's colours, and your first show is made in those colours. A new last page, **What next**, points you to the Music editor, Singing faces, the pre-show check, the schedule and public page, and the AI.

## 0.2.459

- **See each step as a song is got ready.** After **Add song**, every step has its own line with its own percentage: the section notes, then the vocals, drums and bass (saying whether it's on the graphics chip or the slower processor), keeping the parts, listening for sounds, and lining up the words. A ✓ shows each one done, and the AI's first download gets a line of its own only when there is one.
- **Section notes from this device get used more often.** When the notes model leaves out the "Notes:" label but writes proper sentences, they're now kept instead of thrown away. If its answer still can't be used, what it wrote goes to the browser's console, so it can be looked into.

## 0.2.458

- **Lyrics stand out.** On **Library → Songs**, a song with words now has a pink **♪ Lyrics** pill, the same size as its **Parts** pill, instead of a faint grey one.
- **Basic or Advanced on every scene.** **Library → Scenes** shows a green **Basic** or purple **Advanced** pill beside each scene's name, in both **Cards** and **List**. An Advanced scene's line now starts "Goes round every…".

## 0.2.457

- **Fixed: section notes failing while a song splits.** Writing section notes on this device and splitting a song into parts both use your graphics chip, and running together could lose it ("Failed to create a WebGPU compute pipeline…"). The AI in your browser now does one thing at a time, so adding a song writes its notes, then splits it. If the notes ever do fail, the message says so in plain words.

## 0.2.456

- **A clearer AI tab.** **Setup → AI** now shows the two places AI runs (in your browser, free and private, or Claude / Home Assistant's AI for writing), then a list of every feature that uses AI, where it runs, and whether it's ready.
- **Download the in-browser models ahead of time.** Each model (Split into parts, Sounds in a song, Line up the words, Section notes) has **Download** and shows **✓ Downloaded** once your browser has it. **Download all models** and **Remove them from this browser** do them all at once.
- **Pick Claude or Home Assistant's AI.** With both set up, **Use** chooses which one writes for you. Before, your Claude key always won.

## 0.2.455

- **Lyrics…** now goes a step at a time, like the other step-by-step windows ("Step 2 of 4: how to place them").
  Paste the words, pick how to place them, then that way's own screen (the AI's progress with **Cancel**, or
  **Tap along** showing the line to listen for in big letters with the next one under it), then **Check** every
  line before you **Save**. The three ways all look alike now, so none looks already chosen. A song that already
  has its words opens on **Check**, with **Try another way** and **Change the words**.
- **Add a song** says **Step 1 of 3** to **Step 3 of 3** (it said "of 2" before its last screen). When it's
  done, **Check the words…** opens the Lyrics window to check the words you pasted (or pick a better way, if
  they were only placed roughly), and **Add words…** lets you paste them if you didn't.

## 0.2.454

- **Edits show ♪ Lyrics when they use their original's words.** In **Library → Songs**, an edit cut from a song with lyrics now has the **♪ Lyrics** badge too, as its shows sing the original's words through your cuts.

## 0.2.453

- **Section notes written on your own computer.** Under **Setup → AI**, the new **Section notes on this
  device** card lets you download a small AI model (1.2 GB, once) that your browser keeps. After that,
  **Detect** and **✨ Describe sections** have it write each section's notes right there, so nothing about
  your songs leaves the house and there's nothing to pay. It needs Chrome or Edge on a computer, and the
  card says if yours can't run it. **Write section notes with** picks it or Claude / Home Assistant; it's
  the default once downloaded. It writes notes only; renaming sections still needs Claude or Home Assistant.

## 0.2.452

- **Fixed: edits failing to split with "lost touch".** Home Assistant sometimes cuts off a big song or part as your browser downloads it (it says "Connection lost" in its log). HA-liday Show now carries on from where the download got to instead of giving up, so splitting songs, cutting an edit's parts and lining up words get through. Press **Split all songs into parts** to finish the edits that failed.

## 0.2.451

- **Detect** and **✨ Describe sections** write richer section notes. As well as how loud each part is,
  they now say what can be heard in it (a choir, sleigh bells, brass), where the singing starts and
  stops, when the drums come in, any cymbal crashes and the line being sung, and they suggest lighting
  to match: twinkles for bells, slow washes for a choir, everything in when the drums start. That comes
  from what's already been found for the song (by **Split into parts** and **Lyrics**), so it works
  without an AI, and the AI gets it too when you have one set up.

## 0.2.450

- **Scenes with a WLED on its own effect are quick again.** Opening such a scene took several seconds since 0.2.439, and the page froze for a while after each change (such as **Recolour**). It now opens in about half a second and stays responsive. The WLED effect previews in the editor still move as before.

## 0.2.449

- **Clearer sliders on WLED rows.** In a Basic scene, a light on **WLED's own effect** now names its sliders on its row: **Speed** and **Intensity** are the WLED's own sliders for that effect (Intensity sits where other lights have **Glitter**). Switching a light to WLED's own effect no longer keeps a Glitter setting it can't use.

## 0.2.448

- **A scene's palette now colours every effect you pick.** In a Basic scene with a palette, changing a light's effect gives it the palette's colours, going round the palette from light to light, instead of keeping the light's old colours. So you don't have to recolour each light after picking its effect. **WLED's own effect** picks up the palette too: its three colours come from it and the WLED palette starts on **\* Colors Only**, so the WLED draws in your colours.

## 0.2.447

- **Clearer ways to place a song's words.** In **Lyrics…**, the three buttons are now cards with an icon and a line saying what each does: **Line up with the singing** (marked **AI**), **Spread them out** (instant, no AI; it was **Place automatically**) and **Tap along** (you, as the song plays).
- **Lining up with the singing shows in its own window**, saying how far along it is, with **Cancel**.

## 0.2.446

- **Pick WLED palettes by eye too.** For a light on **WLED's own effect**, the palette is now a button showing its colours. Press it to open the **WLED palette** window, which shows every palette your WLED has as a strip of colours, with a search box. **Default** shows the colours your chosen effect uses on its own, such as **Fire 2012**'s fire colours.

## 0.2.445

- **Adding a song gets it all ready in front of you.** After **Add song**, the window stays open with a line for each step and how far along it is: added (with its beats and sections), split into its parts, and its words. **Stop** keeps whatever's done, and **Done** closes it. It no longer splits in the background afterwards.
- **Paste a song's words as you add it.** Step 2 of **Add a song** has an optional **Words** box. Once the song's split, its words are lined up with the singing, ready for Singing faces and the lyrics row.

## 0.2.444

- **Pick WLED effects by eye.** In a scene, **WLED's own effect** now sits first in the effect window, in its own blue box, so it's easy to find. Picking it opens a new **WLED effect** window showing every one of your WLED's effects moving, in the light's colours, with a search box. Press one to pick it. To change it later, press the effect's name under **WLED's own effect**.

## 0.2.443

- **Every WLED strip effect now moves in the preview.** The last 33 of WLED's effects for a strip of lights now show as the WLED draws them, including **Aurora**, **Noise 1** to **4**, **Fill Noise**, **Noise Pal**, **Lake**, **Colortwinkles**, **Bouncing Balls**, **Popcorn**, **Drip**, **Rolling Balls**, **Fireworks 1D**, **Ripple**, **Halloween Eyes**, **Fairy**, **Sunrise**, **Dancing Shadows** and **TV Simulator**. Only WLED's 2D, sound-reactive and particle (**PS**) effects still show the rough stand-in. Tip: on the **Default** palette, some noise effects are a single colour on the WLED itself, and the preview shows that too; pick a palette to see them move.

## 0.2.442

- **Splitting into parts rides out a dropped connection.** If the connection to HA-liday Show drops while songs are being split or an edit's parts are being cut (the Wi-Fi blips, or the app restarts after an update), it now waits and tries again for about a minute instead of failing with "Failed to fetch". If it still can't, it says it lost touch, so you know to press **Split into parts…** on that song again.

## 0.2.441

- **More WLED effects move in the preview.** Another 54 of WLED's own effects now show as the WLED draws them, including **Sinelon**, **Pride 2015**, **Glitter**, **Dissolve**, **Heartbeat**, **Bpm**, **Blends**, **Lighthouse**, **Stream**, **Oscillate**, **Spots**, **Phased**, **Sine**, **Washing Machine**, **Traffic Light**, **ICU** and the chase, strobe, sparkle, sweep and wipe effects. Effects that keep their own pace, such as **ICU**'s pauses and **Chase Flash**'s flashes, keep it in the preview too. The noise effects and the rest still show the rough stand-in for now.

## 0.2.440

- **WLED effects play as WLED intends.** When a scene switches a WLED to one of its own effects, the WLED now also loads that effect's own settings for its extra sliders and options, as it does when you pick the effect in WLED. Your speed, intensity, palette and colours still apply. This fixes effects such as **Palette** showing a single colour and **Scanner** pausing at each end. The preview uses the same settings.

## 0.2.439

- **See WLED's own effects move in the preview.** A light on **WLED's own effect** in a scene now shows the effect as the WLED draws it, worked out with WLED's own code: **Fire 2012**, **Pacifica**, **Twinklefox**, **Rainbow**, **Colorloop**, **Candle**, **Meteor**, **Juggle**, **Fireworks Starburst**, **Plasma**, **Lightning** and about 20 more, in your chosen palette, colours and speed. Other WLED effects show a rough moving stand-in for now, and the light's row says which you're seeing. More effects will follow.

## 0.2.438

- **Library → Songs shows parts and lyrics at a glance.** A song's parts now show as **Parts:** with a coloured dot for each, the same as in the Music editor, and a **♪ Lyrics** badge shows which songs have their words.

## 0.2.437

- **Playlists of scenes play.** A playlist made only of scene blocks (or colour, off or effect blocks), with no shows, can now be played: its **Play** button works, and its schedule starts it. Before, it said **No shows yet** and wouldn't play, even from the schedule. Its card now shows how many blocks it has and how long it takes to go round.

## 0.2.436

- **Visitors' picks no longer wait behind a scene.** With a scene on, a show picked on the public page now starts straight away, as the guide says, and the scene comes back a couple of seconds after it ends. Before, the pick sat in the queue until the scene was turned off, and turning it off with **Stop the lights** meant the scene didn't come back afterwards.

## 0.2.435

- **A different WLED effect on each part.** In a scene, a WLED light whose parts came from its segments (**Fetch segments**) can give each part one of **WLED's own effects**, for example Fire on Left and Twinkle on Right. In a Basic scene, turn on **Each part on its own** and pick it on each part's row; in an Advanced scene, on each part's lane. Parts you drew yourself still play HA-liday Show's effects. While any part plays WLED's own effect, the light's other parts show what WLED has set for them.

## 0.2.434

- **WLED's own effect on a light with parts.** A WLED light split into parts can now play one of **WLED's own effects** in a scene. In a Basic scene, pick it on the light's own row (with **Each part on its own** off); in an Advanced scene, on the light's own lane. The WLED plays it across all its segments.

## 0.2.433

- **Pre-show check and lights sharing a WLED.** With a WLED added as a light per segment, the check said all but one of its strings couldn't be reached. It now asks the WLED once for all of them. HA-liday Show also asks each WLED one thing at a time everywhere (for example when several strings start WLED's own effects in a scene), as its small web server drops questions that arrive together.

## 0.2.432

- **Link a WLED light to one segment.** Typing a WLED's IP into a planned WLED light now asks whether it's the whole WLED or one of its segments, so a light you've already made shows for (say your Pillars) becomes that one string and keeps its shows and parts. A WLED light already linked to the whole WLED has **Just one segment…** in its window for the same. Then add the WLED to bring in its other strings.

## 0.2.431

- **One WLED, several lights.** Adding a WLED that has segments now asks: **One light with parts** (as before) or **A light per segment**. With a light per segment, each string on the controller (say pillars on one pin, window icicles on the others) is its own light that you can split into parts, trace and group, and each can play **WLED's own effects** in scenes on just its segment.
- **Convert to WLED…** can make a light one segment of a WLED, so lights you've rewired to a shared controller keep their shows.
- **Update from WLED** in a segment light's window reads its segment again after you change it in WLED, and adding the WLED again adds any segments that aren't lights yet.

## 0.2.430

- **✨ Line up with the singing.** In the **Lyrics** window, paste the words, then press **Line up with the singing**: an AI listens to the song's vocals and puts every word where it's actually sung, so Singing faces mouth the words in time with no fiddly placing. **Undo** puts back what was there. It downloads once (about 95 MB), takes a minute or two a song in your browser, works best on songs split into parts, and understands English.
- **The Lyrics window no longer misses your first press** after pasting: the lines are placed as you paste.

## 0.2.429

- **Save one sound as a sample.** **Save as sample…** in the Music editor now asks which sound to keep: **As you hear it**, one of the song's parts (**Just the drums** for a drum fill, **Just the vocals** for a sung line), or, while you're editing a layer on its own, just that layer.

## 0.2.428

- **DJ transitions at a join.** In the Music editor, click a join's **✂** and pick a **Transition**: **Echo out**, **Filter sweep** or **Drop the bass**. Each keeps time with the music and plays in the song file you make, and you hear it as soon as you pick it.

## 0.2.427

- **Change a layer's volume over a stretch.** While you're editing a layer on its own in the Music editor, select a stretch and the **Selection** panel offers **Mute here**, **Quieter here**, **Fade in here** and **Fade out here** for that layer. They show on its lane, play and go into the song file, and **As it was** takes them off again.

## 0.2.426

- **Turn a layer down while the song sings.** In the Music editor's **Mixer**, a layer's **Quieten** (which was **Quieten the song**) now has a choice beside it: **the song** dips under the layer as before, or **this layer** goes down while the song sings and comes back up between lines, so a horn or choir layer doesn't fight the singer. It needs the song split into parts.

## 0.2.425

- **Snap to the drums.** In the Music editor, selections now snap to the song's kicks and snares as well as its beats, so you can cut or repeat right on a drum hit (zoom in to feel it; hold Shift to place them freely). While you're editing a layer on its own, they snap to the drums of its clips' songs.

## 0.2.424

- **Edits get their parts from their original by themselves.** Once a song is split, its edits have their parts cut from it in seconds whenever **Library → Songs** is open, so you don't need to split them. An edit's **⋯** says **Get parts from the original** to do it there and then.
- **Split all songs into parts counts only the songs that need splitting.** Edits are no longer counted as songs to split: it splits the originals first, then cuts their edits' parts from them in seconds.

## 0.2.423

- **Repeat a stretch.** In the Music editor's **Selection** panel, **Repeat ×2** and **Repeat ×4** play what you've selected twice or four times in a row, and what comes after moves on. Select whole bars for a seamless loop. While you're editing a layer on its own, it repeats just that layer.

## 0.2.422

- **Splice a song into a layer.** While you're editing a layer on its own in the Music editor, **Add another song** puts the song into that layer: **Insert into Choir at playhead** moves the rest of the layer on to make room, and **Add to end of Choir** adds it after the layer's last clip. The song and your other layers stay where they are.

## 0.2.421

- **Shows follow your mashups.** A song file made from a mashup now carries the words you actually hear: the layered song's lyrics where its vocals play (timed through the clip, at its tempo), and none of the song's own where you've muted its vocals. A **Singing face** on it mouths the right words, and **Drum hits** follow the drums that are really there rather than the original song's.

## 0.2.420

- **Find a match.** When you add a clip in the Music editor, **Sort: Best fit first** puts the songs that would fit best over yours at the top, each with **Great fit**, **Good fit**, **Fits with a change** or **Big change** and why ("4 BPM faster · C major, fits A minor").
- **Add just a section.** After picking a song, **Which part of it** lists its sections (**Chorus 0:48 – 1:12**…): pick one to add just that stretch, lined up on the bar.

## 0.2.419

- **Edits no longer offer to be split on their own.** An edit gets its parts from its original song, so while the original isn't split, the edit's **⋯** says **Split the original into parts…**. That splits the original, then cuts the edit's parts from it in seconds, rather than running the AI on the edit as well.

## 0.2.418

- **✨ New mashup.** In **Library → Songs**, pick a song for the singing and one for the music: it says how well they fit and what it'll change, then opens a ready-made draft in the Music editor, the music's own vocals muted and the other song's singing on a layer, matched in tempo and key and lined up on the bar.
- **Clips line up on the bar.** A clip you add or drag on a layer lands with its first bar on the song's nearest bar (hold **Alt** to place it freely).
- **Tempo and key side by side.** A clip of another song shows its tempo and key beside this song's, with **Match tempo and key** in one click.

## 0.2.417

- **Faders for the song's parts.** In the Music editor, a song split into parts has **Vocals**, **Drums**, **Bass** and **Rest** under it in the **Mixer**, each with mute, solo and volume, like stems on a DJ controller: mute the vocals for an instrumental, or turn the drums down.
- **Change them over a stretch.** Select part of the song and the **Selection** panel offers **Mute vocals here** (or drums, bass, rest) and **Vocals only here**; press **Drums muted here ✕** to bring them back.
- **See the parts.** **Parts**, by the zoom buttons, shows the song as its four parts on rows of their own, with where each is muted hatched.
- All of it is kept with the draft, follows your cuts, and goes into the song file you make and into that file's own parts.

## 0.2.416

- **Split into parts is quicker.** The maths around the AI is now shared across your computer's cores, so the graphics chip no longer sits idle between pieces of the song.
- **The split window says where it's running:** **on the graphics chip**, or **on the processor**, which is much slower. If the graphics chip runs out of memory part way, it says so: close other apps and tabs, then split again.

## 0.2.415

- **Edit a layer on its own.** In the Music editor, click a layer's name on its lane (or **⋯ → Edit this layer**) and the big waveform shows just that layer, with the song faintly behind and its clips' songs' beats and sections. Select a stretch and **Cut** it (**Cut and close up**, or **Cut and leave a gap**), hear it first with **Preview cut**, or **Keep only this**. The song and the other layers don't move. **← Back to the song** when you're done.
- **Change a clip's part where it is.** Click a clip of a split song and pick **Use**: the whole song, or just its vocals, drums, bass or the rest.
- **No more clipped words.** With lyrics placed, **Cut** warns when it would start or end in the middle of a sung word, and offers to move it between words.

## 0.2.414

- **What you can do to a selection is beside it.** In the Music editor, select a stretch and the **Selection** panel says what it is (such as **Verse · 0:15.90 to 0:31.70**, 15.8 s, about 8 bars) with **▶ Play selection**, **Preview cut**, **Cut**, **Keep only this** and **Save as sample…**. The **Edit** panel keeps **✂ Suggest cuts…**, **Undo** and **Redo**, so no more rows of greyed-out buttons.
- **The song's parts are in the Song panel.** It shows **Parts:** with each part's colour when the song is split, and **Split into parts…** (or **Split again…**) beside it.
- **Splice is now called Add another song**, which says what it does.

## 0.2.413

- **A tidier Mixer.** In the Music editor, every row of the **Mixer** now has its controls lined up in the same columns: name, **M** and **S**, **Volume**, **EQ**, **Quieten the song**, **Match tempo** and **Key**. **+ Add a clip…**, **Rename** and **Remove** have moved into each layer's **⋯** menu, and you double-click a layer's name to rename it.
- **Mute and solo.** **M** silences a row and **S** lets you hear only what you've soloed: a layer on its own, or the song with just one layer. They're in the Mixer and at the left of each lane on the waveform, and it keeps playing while you press them. A muted layer is also left out of **Make song file**; solo is only for listening.
- **Clips say which part they are.** A clip of just a song's vocals (or drums, bass…) is labelled **Vocals · Carol** in the part's colour.

## 0.2.412

- **Layered edits get their parts in seconds, and right.** When you press **Make song file** on a draft with layers or EQ, the new file's parts (vocals, drums, bass and the rest) now include them: a layer of another song's vocals goes into the vocals, a sample into the rest of the music, and so on, at the layer's volume, tempo and key. Before, the layers and EQ were left out of the parts: for a file you made that way, open its draft and press **Make song file** again to put them in.

## 0.2.411

- **The guide is up to date with song parts.** The **Songs** chapter mentions what HA-liday Show heard in a song, and the Singing face notes talk about splitting a song into parts rather than the old Split vocals.

## 0.2.410

- **Add a song without splitting it.** The second step of **Add a song** has a new switch, **Split it into parts afterwards**. Turn it off on a slower computer, and the song is only listened to for its sounds (seconds). Split it later with **Split all songs into parts** in **Library → Songs**, overnight say. Your choice is remembered.

## 0.2.409

- **HA-liday Show listens to your songs.** Once a song is split into parts, a small AI listens to it for sleigh bells, bells and chimes, xylophone, a choir, brass, strings, piano, organ, guitar, synthesiser, woodwind, harp, whistling and clapping, and for how it sounds (happy, sad, tender, exciting, angry, scary or Christmassy). It takes seconds. The **Song** panel in the editor says what it heard.
- **Generate suits the sounds.** Each part of the song leans towards looks that suit what's playing: twinkles for sleigh bells, slow washes for a choir or strings, chases for guitar. On **Surprise me**, the first take follows the song's mood (a scary song gets a spooky feel). The AI is told what's heard in each part too.
- **Songs you've already split** are listened to when you press **Split all songs into parts** in **Library → Songs**: seconds each.

## 0.2.408

- **Generate has a Feel.** In **Generate a show**, pick **Playful**, **Elegant**, **Rock'n'roll**, **Retro**, **Spooky** or **Dreamy**, or leave it on **Surprise me** for a different one each time. The message afterwards says which feel it went for.
- **↻ Try again.** After you generate, a **Try again** button appears beside **✨ Generate**: press it for another take with the same choices (and, on Surprise me, a new feel). Ctrl+Z still brings back the one before.
- **More looks, and less of the same.** Generate now also uses candlelight, falling snow, icicle drips, stacking blocks, rainbows, firelight, lightning and strobes, and steers clear of the effects your last few other shows lean on.
- **The AI starts with an idea.** With the AI making the show, it first decides one idea for the whole show (such as "a frosty night that thaws into a party"), keeps every part true to it, and tells you the idea when it's done.

## 0.2.407

- **Generate follows the drums and the words.** For a song split into parts, with its lyrics, and your lights' roles set, a generated show:
  - flashes your kick, snare and crash lights on the real drum hits;
  - pulses your vocals lights on each sung word;
  - pumps your bass lights in the loudest parts;
  - keeps melody lights on the main look and background lights calm.
  It also changes looks where lyric lines start, and treats a part whose lines come back as a chorus. **Generate** with the AI gets all of this too.
- **The whole house is saved for the big moments.** With **Sweep across the house as the music lifts** on, Generate now uses the whole house at most three times: into the first chorus, as the last chorus lands, and on the final crash.
- **Two new effects:** **Drum hits** (flashes on a drum's hits) and **Words** (pulses on each sung word), in the effect chooser under music.

## 0.2.406

- **Light roles.** **Setup → Devices** has a new **Light roles** list saying which part of the music each light (and each part of a split light) reacts to: kick drum, snare, crash cymbals, bass, vocals, melody or background. Each starts with a guess you can change. A show can give a light a different role under **Show settings → Light roles**, so shows don't all look alike. Generate starts using them in a coming release.

## 0.2.405

- **New songs are split into parts automatically.** After you add a song, its vocals, drums, bass and the rest are split out in the background. A bar in **Library → Songs** shows which song it's on and how far it's got, with **Stop**. Keep the page open until it's done; you can carry on using HA-liday Show meanwhile.
- **Split all songs into parts**, under your songs, splits every song that isn't split yet, one after another. Edits of a split song get their parts cut from the original's in seconds.
- Pressing **Split into parts…** on a song while others are being split puts it next in line.

## 0.2.404

- **Adding a clip to a layer is now a window** instead of a long drop-down. In the Music editor, **+ Add a clip…** on a layer opens your **Samples** and **Songs** in their folders, with a box to find one in any folder. Pick one and press **Add**.
- **A song's parts sit with the song.** Pick a song that's been split into parts and choose **The whole song** or just one part (**Just the vocals**, **Just the drums** and so on) under **Use from**. The separate **Song parts** list is gone. **Splice → Choose song…** offers parts the same way.

## 0.2.403

- **Split into parts.** **Split vocals…** is now **Split into parts…**, and splits a song into its **vocals**, **drums**, **bass** and **the rest** of the music, all kept with the song. Use any of them as a layer in the Music editor. A song you split before keeps its vocals, and only the drums, bass and rest are found. The first time, it downloads about 40 MB more of AI, and it takes longer than splitting the vocals did.
- **Drum hits.** From the drums, HA-liday Show finds when each kick, snare, hi-hat and crash lands. In the Music editor you'll see them as small marks along the bottom of the waveform (red kicks, blue snares, gold crashes), and they follow your cuts. Generate will use them soon, so flashes land on the real hits.
- Song files made from a draft get their drums, bass and rest cut from the original's too, with their drum hits.

## 0.2.402

- **A song's vocals and music now belong to the song.** **Split vocals** keeps them with the song as its **parts** instead of saving two new songs. In **Library → Songs** the song's row says **parts: vocals and music**, and they're renamed, copied, archived and deleted with it.
- **Your earlier splits have been tidied up.** "… (vocals)" and "… (music)" songs are now their song's parts, and shows and drafts that used them still do. Any that couldn't be matched to their song stay where they were, under **Splits**.
- **Edits don't need splitting.** A song file made from a draft gets its own vocals and music, cut from the original's the same way, in seconds.
- **Layers can use any song's parts.** In the Music editor, **+ Add a clip at the playhead…** lists them under **Song parts**, such as "Jingle Bells (vocals)".
- This is the first step towards drums and bass parts, and a smarter **Generate** that uses them.

## 0.2.401

- **Sharper pictures and GIFs on phones.** When you add a picture under **Library → Pictures**, a sharper copy is now kept for visitors' phones. A **Picture** on the **Phones** lane is drawn four times finer than before, so photos, logos and GIFs look smooth rather than blocky. Your matrices still use the usual copy.
- Pictures you added before don't have the sharper copy: delete and add them again to get it. Their rows say **sharp on phones** once they have it.

## 0.2.400

- **Lyrics are enough for a Singing face.** With lyrics placed, the mouth now sings every word even if you haven't split the vocals, including quieter parts of the song. The note under **Mouth** says it mouths the lyrics, and no longer suggests splitting the vocals. Press **Save** on a show to update what's on your lights and phones.

## 0.2.399

- **Edits follow their original's lyrics automatically.** A song file you made from a draft in the Music editor now sings the original song's lyrics through your cuts, with no button to press, so you place the words once on the original and every edit keeps up. If you split the original's vocals, the edit's Singing face follows those too. On an edit, the Singing face's button says **Edit lyrics…** and opens its draft in the Music editor. The **Bring in the lyrics** button has gone, as it's no longer needed.
- **Lyrics on the show timeline.** Once a show's song has lyrics, the words appear along the bottom of the **Song** lane in the Show editor, so you can line effects up with them. Click a word to jump there.

## 0.2.398

- Removing a song or show now shows that it's working: the button you pressed says **Deleting…** or **Archiving…** with a spinner, the window's other buttons wait, and the song leaves the list as soon as it's gone. Before, the window just sat there for a few seconds.

## 0.2.397

- Show cards in **Library → Shows** are tidier: the show's palette is now a full-width strip of its colours with its name under it, instead of a squashed strip running into the name.
- **Library → Presets** shows cards too, each with its moving preview across the top, in their effect groups. **Cards** and **List** switch between cards and rows, as on the other libraries.

## 0.2.396

- **Place lyrics on the Music editor's waveform.** Open a song in the Music editor and you'll find a **Lyrics** lane under the sections, with each word as a block. Drag a word to move it, drag its edges to make it longer or shorter, and click it to hear it. It zooms and scrolls with the waveform, and changes are kept with the song as you go. With a draft open, the words follow your cuts.
- The **Lyrics…** window is back to the words, **Place automatically** and **Tap along…**; the small waveform in it has gone in favour of the lane.

## 0.2.395

- **Sharper Singing faces on phones.** On visitors' phones (and the phone preview in the editor), a Singing face is now drawn four times finer each way, so it looks smooth instead of blocky. Everything else on the Phones lane keeps its LED-dot look, matching your matrices. The phone draws it itself, so nothing extra is sent and the timing is unchanged.

## 0.2.394

- **Cards in the Library.** **Shows**, **Scenes**, **Pictures**, **Faces** and **Palettes** now show as cards: a show's cover art or picture big across the top, a scene's or palette's colours as a wide strip, each picture and face large. **Cards** and **List** at the top right of each switch back to rows if you prefer, remembered for each one. **Songs**, **Samples**, **Playlists** and **Presets** stay as rows.

## 0.2.393

- **Place each word on the waveform.** **Lyrics…** now shows the song's waveform, with every word as a block under it and the singer's level drawn over the song. Drag a word to move it, or drag its edges to make it longer or shorter. A line now ends where its last word does, so the mouth stays shut through an instrumental. Click the waveform to play from there; **+** and **−** zoom.
- Each line in **Lyrics…** shows when it ends as well as when it starts.

## 0.2.392

- **Shared shows carry your own faces.** **Share** now puts the faces you made (Library → Faces) that a show's Singing faces use into the file. Whoever imports it gets them added to their **Library → Faces**, so the characters look just as you made them.

## 0.2.391

- **Make your own Singing faces.** **Library → Faces** lists every Singing face character. Press **+ New face** to open the face maker and build one from parts: a head shape, eyes, nose, mouth, cheeks, a hat (or antlers, ears or a star) and extras such as a beard, whiskers or a scarf, each in your own colours. The preview sings and blinks as you go, big and as a phone shows it.
- **Duplicate** any face, built-in or yours, to start from it. Your faces appear under **Your faces** in a Singing face clip's **Character**, can go in folders, and are kept in your backups.
- Changing one of your faces changes it in every show that uses it.

## 0.2.390

- **Tap along is clearer.** In **Lyrics…**, the button now says which line it's waiting for (**Line 1 starts**, **Line 2 starts**…), so your first press marks the first line, not the second. **Done** now stays shown once you've tapped the last line.

## 0.2.389

- **Library → Shows** marks the shows visitors' phones follow with an **On phones** badge, while phones are allowed to join under **Public page → Listening**. Shows you've taken off phones (in **⚙ Show settings… → Visitors' phones**) don't have it.

## 0.2.388

- **Lyrics are kept with the song.** Place them once and every show on that song sings them. You can now add them in the Music editor too: open the song and press **Lyrics…** under **Beats and sections**. Lyrics you've already placed in a show move to its song the next time you open the show.
- **Song files made from a draft keep the lyrics**, moved to follow your cuts and repeats.
- **Older edits:** for a song file you made from a draft before now, open **Lyrics…** and press **Bring in the lyrics from…** to bring over the original song's lyrics through that draft's cuts.
- The singer is measured once per song, so a second show on the same song doesn't measure it again.

## 0.2.387

- **Nine more Singing faces.** A **Singing face** clip's **Character** now also offers a reindeer, an elf, a Christmas tree, a penguin, a robin, a teddy bear, a skull, a witch and a black cat, alongside the snowman, pumpkin, gingerbread person, Santa and ghost. They all sing, blink and glance about the same way. A library of faces, where you can make your own, is coming next.

## 0.2.386

- **Lyrics for Singing faces.** Select a **Singing face** clip and press **Lyrics…** to make it mouth the actual words. Paste the song's words, one line per line, and they're placed across the singing for you. If a line comes in early or late, type its start, or press **Tap along…** and press **Next line** as each line starts while the song plays. Each word's mouth shapes come from its spelling, and the mouth shuts between words.

## 0.2.385

- **Singing faces sing better.**
  - The mouth now takes the shape of what's being sung: a tall "ah", a round "oo", a wide "ee" with teeth showing, or shut. It's guessed from the sound of the singer, so no lyrics are needed.
  - It snaps open on each word and closes a moment after, instead of flickering.
  - **Mouth sensitivity** (in the clip's settings) opens it on quieter singing, or only on the loud notes.
  - The characters now blink, glance about and bob with the music. Turn **Blinks, glances and bobs** off for a still face.
  - Shows with a Singing face measure their singer again the next time they're opened and saved, to work out the mouth shapes.

## 0.2.384

- **Listen to songs in Library → Songs.** Each song, edit and split has a **▶** button that plays it in a bar along the bottom of the page, with pause, a slider to jump about, the volume and **✕** to stop. No need to open the Music editor just to hear one.

## 0.2.383

- **Phones show the Phones lane again after an update.** A phone could keep some of the effect code from before an update and mix it with the new, which stopped the lane loading, so it showed only plain colours (no GIFs, faces or matrix effects). Phones now always take a matching set. Reload the visitors' page on a phone that's been open a while.

## 0.2.382

- **Singing faces sing wherever they are in the show.** A Singing face that didn't start at the very beginning of the show followed the wrong part of the song (usually the quiet intro), so its mouth stayed shut. It now follows the singer at its own place in the song. Phones pick this up straight away; if a face is on one of your matrices, save the show once so the lights get it too.

## 0.2.381

- The **Palette** button in a narrow panel (such as **Selection → Colours**) no longer runs out of its box: a long palette name is shortened to fit instead.

## 0.2.380

- **See what a Singing face follows.** Select a **Singing face** clip and its settings now say what the mouth follows: the vocals from **Split vocals**, the voice range of the song, or nothing yet (with why). **Measure again** measures the singer afresh, handy right after you split a song's vocals.

## 0.2.379

- **▶ Preview** in **Library → Shows** now shows visitors' phones beside your house, as the House panel does in the Show editor: what their screens show as the show plays. It appears when phones join the show or it has a **Phones** lane.

## 0.2.378

- The vocals and music that **Split vocals** makes now sit under the song they came from in **Library → Songs**, in a **Split vocals** group, so they're in that song's folder instead of loose at the top. They follow it when you pick a song for a new show or to splice in, too.
- Each split says what uses it, or **Not used by any show or draft**, so you know which you can remove (**⋯ → Remove…**). The new **Splits** button beside **Find** lists them all.

## 0.2.377

- **Sharper pictures on phones.** A phone's screen is now twice as detailed (54 × 96), and drawn crisp rather than blurred, so GIFs, faces and text on the **Phones** lane look like clean pixel art. Pictures are still kept at up to 64 × 64 when you add them, as for your matrices.
- **Turning off the welcome now works.** Unticking **Welcome first-time visitors** under **Public page → Shows** didn't stop the welcome showing on visitors' phones. It does now.

## 0.2.376

- **Split vocals works through Home Assistant again.** The AI's download (about 90 MB, the first time) was being cut off part way through Home Assistant, which showed as "network error". HA-liday Show now downloads it once itself, checks it, and hands it to your browser in small pieces, so it gets through. Splitting a song then starts much sooner the second time, until HA-liday Show restarts.

## 0.2.375

- In the **Music editor**, **Splice** now has **Choose song…** instead of a long drop-down list. It opens your songs in their folders, as in **Library → Songs**, with a box to find a song in any folder. Pressing **Insert at playhead** or **Add to end** before choosing opens it too.

## 0.2.374

- **A welcome for first-time visitors.** The first time a phone opens the visitors' page, three short steps explain it: what it's for with the flashing lights warning (now also saying the phone's screen flashes if they join the show), how to pick a song with the actual button they'll press (**Start**, **Queue** or **Vote**) and the rules that apply, and **Listen** and **Join the show** with buttons that start them there and then. Each phone sees it once; **How this works** at the bottom of the page brings it back. Turn it off with **Welcome first-time visitors** under **Public page → Shows**, and change its words under **Welcome** on the **Words** tab.
- **Joining the show is quicker after the welcome.** A phone that accepted the warning there goes straight to the colours, without the 3-second warning screen.

## 0.2.373

- **Split vocals shows what it's doing.** While a song is split, a window covers the page with a spinner, what's happening (downloading the AI the first time, splitting, saving) and how far along it is, with **Cancel** to stop. Before, it only said so in the small status line, which was easy to miss.
- **Split vocals copes better with a slow connection.** If the AI's download is cut off part way, it's tried again twice before giving up, and if it can't be got at all you're told why rather than just "network error".

## 0.2.372

- **Singing face.** A new effect for the **Phones** lane and your matrices: a snowman, a pumpkin, a gingerbread person, Santa or a ghost, whose mouth opens and closes with the singer. Find it under **On a matrix** in the effect chooser, then pick the **Character**.
  - If you've used **Split vocals** on the song, the mouth follows the vocals; otherwise it follows the voice range of the song, which works well when the singing stands out.
  - The singer is measured the first time you save the show with a Singing face, and again if you change its song.
- On phones, the space above and below a Phones lane's picture now carries on its own top and bottom colours, rather than one glow all round.

## 0.2.371

- **A phone's screen is now a little matrix.** The **Phones** lane takes matrix effects as well as light effects, so visitors' phones can show **Fire**, **Plasma**, **Scrolling text** ("Merry Christmas!"), your own pictures and GIFs with **Picture**, and the rest, like a prop they hold. Light effects such as **Chase** run down the screen. Each phone draws it itself, smoothly, with the same effects as the editor.
  - The phone in the corner of the **House** panel now shows the screen as phones will, picture and all.
  - On a phone, **Scrolling text** reads best with **Size** set to **small**.

## 0.2.370

- **Join is one press.** On the visitors' page, **Join** now goes straight in: the screen opens dark with the flashing warning for a few seconds, then the colours fade in. No second **Join** to press, and **Leave** is there from the start. You can change the warning's words on the **Words** tab, under **Joining the show**.

## 0.2.369

- **A slimmer bar at the top of the visitors' page.** What stays pinned as visitors scroll is now just what's on, its progress, and **Listen** and **Join** side by side, so it takes up much less of the screen. **Join** is in your page's colour so it stands out. Listening's details, **Music out of time?**, the warning before joining, and your admin **Skip** and **Stop the lights** are in a card just under it, which scrolls away with the page.

## 0.2.368

- **House colour for the Phones lane.** A new **House colour** effect shows your house's main colour on visitors' phones, as they do without a Phones lane. **Add a Phones lane** now starts the lane with **House colour** across the whole show, so you only design the parts you want to (a big chorus, say) and leave the rest following the house. You'll find it under **Basics** in the effect chooser, on the Phones lane only. The **Preview** panel now has a **Phones** row whenever phones join the show, with or without a Phones lane, showing what phones will show.

## 0.2.367

- **Phones join the show.** Visitors' phones can now be part of your show: their screen glows with your lights' colours, in time with the music. It's off until you turn on **Let visitors' phones join the show** under **Public page → Listening**. Visitors then press **Join** in the card at the top of the page.
  - Phones show your house's main colour as it changes. For more control, give a show its own **Phones** lane (**⚙ Show settings… → Add a Phones lane**) and design what phones show, like any light. Phones then stay dark wherever the lane has nothing.
  - A show can stay out: turn off **Phones join this show** in its **⚙ Show settings…**.
  - A small phone in the corner of the **House** panel shows what phones will show as you edit and play. Click it to fold it away.
  - Your shows need saving once to get their colours for phones, so **Check all shows** marks them out of date after this update. Press **Fix** there to save them all.

## 0.2.366

- **Start a playlist from Home Assistant.** The **HA-liday Show** device now has a **Playlist** select and a **Play playlist** button, next to **Show** and **Play**, so an automation can start a whole playlist. It works in Docker and pipx installs too, without `hassio.app_stdin`. See **Automations** in the guide. (Needs the MQTT integration.)

## 0.2.365

- **Export a show as a video.** **🎬 Video…** in the Show editor's top bar, or **Export video…** in a show's **⋯** under **Library → Shows**, makes an MP4 of the show playing on your house photo, with its song, to share anywhere.
  - Pick **Landscape** (1920 × 1080, for YouTube and forums) or **Upright** (1080 × 1920, for Shorts, Reels and TikTok).
  - Pick **The whole show**, or **The play region** if you've set one, for a short clip.
  - It starts with the show's name (and song, if it's named differently), has a bar along the bottom showing the song's sections and beats as it plays, a small "Made with HA-liday Show" in the corner, and ends with a short closing card.
  - It's made in your browser, then HA-liday Show adds the song, so it takes a few seconds for a short show and a minute or two for a long one. It downloads by itself when it's done. Nothing is kept afterwards.
  - It needs a house photo (or the sample house) with your lights traced on it, and a browser that can make videos, such as Chrome, Edge or Safari.

## 0.2.364

- **Report a problem.** Under **Help** (bottom of the Help panel) there's now **Report a problem…**, and any error message in the top bar has a **Report this** button beside it.
  - Say what went wrong (and, if you like, what you expected). Then **Open on GitHub** opens a new issue already filled in, or **Copy** puts the report on the clipboard to paste into a forum, Reddit or Discord.
  - It adds by itself: your HA-liday Show version and how it's installed, what kinds of lights you have (such as "2 Govee (H706A, H70C5), 1 WLED"), whether Home Assistant is connected, your browser and screen, and the app's recent warnings and errors.
  - Light names, IP and device addresses, Home Assistant entity names, song names, web addresses, and your public code and PINs are taken out first. You see everything before you send it.

## 0.2.363

- **Show health.** HA-liday Show can now look through your shows for problems without opening them:
  - **Clips that won't show** (red) or only partly show (amber) on their light, such as a chase on a light set to one colour, or effects past what a light can reach.
  - **Shows saved before you changed your lights**, groups or house tracing, which play as they were. **Fix** saves the show again as things are now, without opening it.
  - **Effects on lights you've removed**, which don't play.
  - Each problem has **Open**, to go straight to that show.
- It runs in two places:
  - **✓ Check all shows** on **Library → Shows** checks every show.
  - The **pre-show check** has a new **Shows that could play tonight** section, for the visitors' picks and tonight's schedule.
- Nothing in a show is changed unless you press **Fix**.
- The pre-show check no longer stops with an error on a light saved without a name.

## 0.2.362

- **Visitors can vote for what's next.** On the **Public page**, under **Limits**, the new **How visitors pick** setting has two choices:
  - **Queue**: first come, first served, as before.
  - **Vote**: while a show plays, visitors vote on their phones for the next one, and the show with the most votes plays next.
- How voting works:
  - Each phone gets one vote per round. Pressing another show changes it, and pressing **Your vote** takes it back.
  - Everyone sees each show's votes as they come in, with **Winning** on the leader.
  - With nothing on, the first vote plays straight away. When a show ends with no votes, the lights rest until someone votes.
  - A tie goes to the show that got there first.
  - **Same song again after**, opening hours, **Nearby only** and rest breaks still apply. **Requests per phone**, **Queue length** and **Same phone again after** don't, so they're hidden in Vote mode.
  - Your admin phone still picks a show outright, and it plays ahead of the votes.
- The **Queue** page shows the votes so far. The new words visitors read are under **Words → Voting**.

## 0.2.361

- **Timing with your phone, in the pre-show check.** With the visitors' page and **Listen on your phone** switched on, the pre-show check has a timing step after looking at your lights. Open the visitors' page on your phone and press **Start the timing test**. Every light flashes white once a second for half a minute. Press **Listen** on your phone and it beeps along. Then answer:
  - **Beep comes first** or **Flash comes first**: every phone's music moves a tenth of a second the right way. Listen to a few more and answer again.
  - **Yes, in time** when they land together.
- The timing is kept for **every phone**, so visitors start in time too. Each phone's own **Earlier** and **Later** still go on top.
- **Public page → Listening** shows the phones' timing, with **Reset** to put it back.

## 0.2.360

- **Pre-show check.** A new **✓ Pre-show check** button at the top of **Setup → Devices** checks everything is ready before your lights go on:
  1. It asks every light whether it's there. Planned lights and props that are packed away are left out.
  2. It checks **How shows start tonight**, but only what you've set up: the visitors' page (it's running, can be reached at its **Public address**, is open tonight, has shows to pick and its queue is ready), the schedule, both, or neither. With neither, it's amber rather than red, as you may be starting shows yourself.
  3. It checks the sound: a speaker where a show uses one, otherwise phone listening.
  4. Then each light blinks white in turn, and you press **Yes**, **No** or **Skip**. On **No**, **Check segments** shows which part of it works.
  5. You get a list in green, amber and red, each problem with what to do about it. Setup shows the last result, such as "Last checked tonight at 18:40: all good."
- **Check segments** in a light's window: a white bar goes slowly from the first bulb (or LED) to the last, so you can see a stretch that doesn't light, or a light that starts at the wrong end.

## 0.2.359

- **The AI suggests colours for a song too.** With an AI set up, the **Colours from this song** window also asks it for palettes that suit the song: its mood, its season and what it's about, going by the song's name and its cover's colours. Up to two show up under **From the song** a few seconds after the window opens, beside the cover's colours. Pick whichever you like.
- A song with no cover art now gets colours too, when an AI is set up.
- **Edits keep the song's colours.** A song file made in the Music editor (**Make song file**) now comes with the original song's colours, as it already did its cover art. If you've given the made file colours of its own, making it again keeps them.

## 0.2.358

- **Colours from a song.** When you add a song with cover art, a small window offers a colour palette made from the cover: its main colours, made bright and vivid for lights, without black, greys or whites. Press **Use these** or **Skip**.
- The palette you pick is kept with the song and added to **Library → Palettes**, named after the song. Edit it there like any of your palettes.
- **+ New show** with that song picks its palette for you in the colours step (marked "This song's colours"). Change it there or later in **Show settings**. If you've already picked colours yourself, they're left alone.
- For songs you already have: **Colours from this song…** in a song's **⋯** menu, or **Colours…** in the Music editor's **Beats and sections** panel.

## 0.2.357

- **Moving the join between two effects moves both.** Where one effect ends exactly as the next starts, drag the line between them and the first gets longer as the second gets shorter (or the other way), so no gap or overlap opens up. The pointer shows a double arrow there. Hold **Ctrl** while dragging to move just one effect's edge, as before.

## 0.2.356

- **Move a whole stretch to another lane.** Select a stretch on the timeline (drag across it, holding **Alt** if it starts on a clip), then:
  - **Drag it**: press inside the selection and drag it up or down to another light, or along to another time. Every effect in it moves together, and if you selected several lights they all move together.
  - **Cut and paste it**: **Ctrl+X** (or **Ctrl+C** to copy), click another light's name and press **Ctrl+V**. It lands at the same times, so it stays in step with the music.
  - **Move to**: pick a light in the new **Move to** list in the Selection panel and press **Move**. Handy on a phone or tablet.
- Whatever was already on that light in that stretch is replaced, and effects crossing the selection's edges are cut there. **Ctrl+Z** undoes the whole move in one go.
- **Ctrl+X** also cuts a single selected clip.

## 0.2.355

- **Colour dots on the visitors' page.** Each show (and Coming soon show) with a palette now has a row of small dots in its colours before how long it lasts, so people can choose by colour as well as by song. A playlist shows its first show's.

## 0.2.354

- **Library → Shows** shows each show's palette: a strip of its colours and the palette's name, under the show's details.

## 0.2.353

- **Music on your phone** under a show's name now sits on the same line as how long it lasts, rather than a little higher. On a narrow phone it moves to the next line with its icon.

## 0.2.352

- While a phone is listening, the line under **Sound off** now just says **Listening on this phone**, rather than repeating the name of what's on (the card already shows it). If you'd changed this line on the **Words** tab, yours stays as it was.

## 0.2.351

- **Proper icons on the visitors' page.** Every button now has a simple drawn icon in the page's own colours instead of an emoji: **Start**, **Queue**, **Queued**, **On now**, **Listen**, **Sound off**, **Earlier** and **Later**, **Install app**, **Cancel**, **Try again**, and your admin buttons. So do **Music on your phone** and the line that says you're listening. Emoji look different on every phone and clashed with the colour themes.
- If you'd changed any of those words on the **Words** tab and started them with an emoji, the page now leaves the emoji off and shows the icon.

## 0.2.350

- The public page can change its look through the year. On **Public page → Look**, **Through the year** lets you add dated looks, such as *Halloween* from 1 Oct to 2 Nov, each with its own title, welcome, picture, colours and snow. A new one starts as a copy of your everyday look. Where dates overlap, the one higher in the list wins, and outside them visitors get your everyday look. Pick a look under **Look you're changing** to edit it and see it in the preview, whatever the date.

## 0.2.349

- **Cover art in the card at the top of the visitors' page.** What's on now shows its song's cover art beside its name (or a tile with its first letter, as in the list). On a narrow phone, such as a Fold's front screen, **🎧 Listen** and **Sound off** move to their own line underneath, full width, so the name keeps room to read.
- **Coming soon shows have their cover art too.**

## 0.2.348

- On the public page, the small button that turns the music off on a visitor's phone now just says **🔇 Sound off**.

## 0.2.347

- On the public page, the button for stopping the music on a visitor's phone now says **🔇 Phone sound off** (and the long one **Turn the music off on this phone (the lights carry on)**), instead of just **Stop**, which looked as if it would stop the show. If you've changed these words under **Public page → Words**, yours stay.

## 0.2.346

- **Try a Coming soon show early from your admin phone.** On the visitors' page unlocked with the admin PIN, shows under **Coming soon** now have **+ Queue**, so you can check one on the lights before its dates. They stay under **Coming soon**, greyed out with no button, for everyone else.

## 0.2.345

- While a window is open (the effect chooser, Add a song, Show settings and the rest), the page behind it no longer scrolls. Scrolling to the end of a window stops there too.

## 0.2.344

- The effect chooser has filters along its top: **Find an effect**, and chips for **Moving**, **Sparkles and twinkles**, **Flashing**, **Steady**, **Colourful**, **Calm**, **Lively** and **Follows the music** (tick more than one to narrow further). Each kind of effect now sits in its own box with a count, so the list is easier to scan.
- Effects for a matrix (Scrolling text, Picture, Fire, Snowfall, Music bars) are only offered on a light set up as a matrix.
- **Allow effects that won't work** only appears when something in the list really won't work on that light (some Govee lights). On WLED and other lights where every effect works, it's gone.

## 0.2.343

- **The app stays responsive while it gets shows ready.** Baking shows, scenes and playlist blocks (after an update, or when you change a light) now happens in the background, so the tabs and buttons keep working while it runs. Before, the page could freeze for a second or two at a time.

## 0.2.342

- **HA-liday Show opens quicker again.** Getting your scenes and playlist blocks ready (which keeps the page busy for a while, most after an update) now starts once the app is on screen, rather than holding up the loading box. The public page's settings are only waited for when that's the page you're opening.

## 0.2.341

- **HA-liday Show opens quicker.** It no longer waits for every picture in your Library before showing the app: pictures load in the background, and anything that needs one (making a show with a Picture effect ready) waits for them by itself.
- **The loading box says what it's doing**: **Loading your lights…**, **Loading the public page…**, **Loading your shows…**, then **Opening your song…** (or show, scene or playlist) if you had one open, so it's easy to see if one step is slow.

## 0.2.340

- **Clearer names on Public page → Limits.** **Before a show can be picked again** is now **Same song again after**, and **Before a phone can pick again** is now **Same phone again after**, each with a plainer explanation underneath. They work as before.

## 0.2.339

- **Your admin phone skips the cool-down.** A show that's resting after it played (**Again in 12 minutes**) now shows **+ Queue** on your phone unlocked with the admin PIN, so you can play it again straight away. You still can't queue a show that's already waiting or playing.

## 0.2.338

- **Late at night, for the neighbours.** Under **Setup → Speakers → Late at night**, pick a time (say 9pm) until the morning when the speaker either **plays quieter** at a volume you set, or **stays silent** (the lights still play, and visitors can listen on their phones). The volume goes back to how it was for the first show after. It applies to everything on a speaker, not only visitors' picks.

## 0.2.337

- **Rest breaks, for the neighbours.** After 30 minutes of visitors' picks playing back to back, the lights rest for 5 minutes before the next pick starts, and the visitors' page says so. Set both under **Public page → Hours → For the neighbours** (0 turns rests off). Your own shows, playlists and the schedule aren't affected.

## 0.2.336

- **Shows finish by closing time.** With opening hours set, a visitor's pick that wouldn't finish before you close (counting what's already waiting) isn't taken: its button says **Too long for tonight**, and anyone who tries is told when you close. It's on to start with; turn it off with **Shows finish by closing time** under **Public page → Hours**.

## 0.2.335

- **Tonight at a glance**, on **Public page → Queue**: how many shows visitors have picked since midday, the most picked, and how many phones are listening right now. It starts afresh when HA-liday Show restarts.

## 0.2.334

- **A show rests after it plays.** Once a visitor's pick has played, nobody can pick it again for 15 minutes; its button says **Again in 12 minutes** (say). Set it under **Public page → Limits → Before a show can be picked again** (0 turns it off).
- **A short wait after your own pick.** Once a phone's pick has played, that phone waits 5 minutes before picking another ("Thanks for picking! You can pick again in 5 minutes."). Set it under **Before a phone can pick again**. Your admin phone doesn't wait.

## 0.2.333

- **Smaller, focused tabs with less scrolling.** What was the long **Setup → Settings** page is now its own tabs under **Setup**: **Editors** (layouts), **Live music**, **AI**, **Your data**, and **More** (the public page switch, setup guide, demo and Experimental). Nothing was removed, only moved.
- **The Public page tab is split the same way**: **Access** (link, code, sign, Nearby), **Hours**, **Limits** (requests per phone and queue length), **Shows**, **Listening**, **Admin**, **Look**, **Words** and **Queue**.

## 0.2.332

- **Admin controls on your phone.** With your phone unlocked by the admin PIN, the card at the top of the visitors' page has **⏭ Skip** (ends a visitor's pick that's playing) and **■ Stop the lights** (stops everything and clears the queue, after asking). **Up next** has **Remove** beside everyone else's picks.

## 0.2.331

- **The flashing lights warning is remembered.** Once a visitor presses **I understand**, their phone doesn't ask again on later visits, unless you change the warning's words.
- **🎧 Listen only shows while something's on.** With nothing playing there's nothing to hear, so the button waits until a show starts (or the visitor is already listening).

## 0.2.330

- **Install the visitors' page as an app.** On Android an **📲 Install app** button appears at the top of the page; on an iPhone use **Share → Add to Home Screen**. The app opens full screen, is named after your title, uses your page's colours with a string-of-bulbs icon, and has your code built in. The button's words are on the **Words** tab.

## 0.2.329

- **No speaker? The music plays on the visitor's phone.** With listening on, a show that has no speaker (no **Show speaker** and no default one) says **🎧 Music on your phone** on the visitors' page. Pressing **▶ Start** or **+ Queue** on it starts listening on that phone at the same time, so they hear the song when it comes on. Change the words on the **Words** tab.

## 0.2.328

- **No repeats on your admin phone either.** A phone unlocked with the admin PIN now also sees **✓ Queued** or **♪ On now**, and can't queue a show that's already waiting or playing. It still skips Nearby, the opening hours, the listening PIN and the limits.

## 0.2.327

- **The same show can't be queued twice.** Once a show is waiting in the queue, or playing now, visitors can't pick it again until it's played: its button says **✓ Queued** or **♪ On now** instead of **+ Queue**. Your phone with the admin PIN can still add it. The new words are on the **Words** tab.

## 0.2.326

- **Up next is easier to read**: each pick shows its show's cover art and its full name (up to two lines), with its place and when it starts underneath. Your own picks have a soft highlight instead of a red border.
- **The button on each show says + Queue** while something's on or others are waiting, and **▶ Start** when the show would play straight away. Change its words on the **Words** tab.

## 0.2.325

- **A tidier visitors' page, with far less scrolling.** Your picture is now a banner with the title over it, and the flashing lights warning is one line (unless visitors have to accept it). A card at the top shows what's on with a bar for how far through it is, **🎧 Listen**, and the visitor's own place in the queue, and it stays in view as they scroll. **Music out of time?** opens the Earlier/Later buttons only for people who need them.
- **Everyone can see the queue.** **Up next** lists the waiting picks by show name (never who picked them), with when each starts. Your own is outlined, with **Cancel** beside it.
- **Show rows are compact**, with **▶ Start** beside the name, and say **Playing now** or **In the queue**. With two or more headings, buttons above the shows (**All**, then one per heading) show just that heading's shows.
- New words for all of this are on the **Words** tab.

## 0.2.324

- **Admin PIN** for the public page, under **Public page → Access**. Open your visitors' link, tap the title five times quickly and type the PIN: that phone then skips **Nearby only**, the opening hours, the listening PIN, the limit per phone and a full queue, and works while visitors are switched off. There's no button for it on the page, so visitors won't find it. Your phone remembers it until you change the PIN.

## 0.2.323

- **Music ahead / behind** for people listening on their phone: while listening, **◀ Earlier** and **Later ▶** move the music by 0.05 s at a time, so it lines up with the lights. Handy with Bluetooth headphones and speakers, which play a little late. Each phone remembers its own setting. The words are on the **Words** tab, under **Listening on a phone**.

## 0.2.322

- Fixed **🎧 Listen on your phone** not showing on some phones after an update. A phone (or a tunnel such as Cloudflare) could keep the old copy of the visitors' page's script and use it with the new page. The page's files now change their address whenever they change, so phones always get the new ones.

## 0.2.321

- **Preview** on the green bar under the tabs opens your house photo showing what your lights are showing right now, whatever started it: a show, a playlist, a scene or a visitor's pick. It's what's actually going out to the lights, so brightness and music reactions show too.

## 0.2.320

- A green bar under the tabs now shows whatever is on your lights, however it started (the schedule, an automation, a visitor or you): the show, playlist or scene, how far through it is, and **Restart** and **Stop** (**Turn off** for a scene).

## 0.2.319

- A visitors' page left open on a phone now loads again by itself after HA-liday Show updates or restarts. Before, a page opened before an update carried on as the old version, so **🎧 Listen on your phone** didn't appear until it was refreshed.

## 0.2.318

- Visitors can **listen to the music on their own phone**, in time with the lights. Turn on **Let visitors listen on their phone** on the **Public page** tab, under **Shows → Listening on phones**. Visitors press **🎧 Listen on your phone** and hear whatever show is on, however it was started, joining part-way through if they arrive late. Your show's speaker plays as usual.
- **Needs a PIN to listen** keeps it to people with your PIN (4 to 8 numbers), handy for trying it out before your speakers and sign are up. Phones ask once, and again after you change it. With **Nearby only** on, they still need to be nearby too.
- HA-liday Show now makes a small copy of each song for phones (about 4 MB for 3 minutes), so it loads quickly over mobile data. This makes the app a little bigger to download.
- The words visitors see while listening can be changed on the **Words** tab, under **Listening on a phone**.

## 0.2.317

- New **Live music** effect for scenes: **Spectrum bars**. The music from bass to treble as up to 16 bars, side by side along a strip or rising up a matrix's columns, each as high as that part of the sound is loud. Pick it from the **Live music** group in a scene light's effect window.

## 0.2.316

- New **Live music** effect for scenes: **Beat burst**. Each beat the WLED hears sets off a short burst, a ripple, shockwave, sparkle or flash, with its brightness following the loudness, bass, mid or treble. Pick the burst and how long it lasts (**Length**) on the light's row.

## 0.2.315

- New **Live music** effects for scenes, starting with **Level meter**: a light fills with the level of the music a WLED with a microphone hears. **Follows** picks the loudness, the bass, the mid or the treble, so different lights can move to different parts of the music. With no music it breathes gently in its colours. Pick it from the **Live music** group in a light's effect window in a scene.

## 0.2.314

- Scenes can hand a WLED light over to one of **WLED's own effects**. Pick **WLED's own effect** for that light (under **On this WLED** in the effect window), then pick the effect and palette from the WLED's own lists, with colours, speed and intensity. When the scene plays, the WLED runs that effect itself and your other lights play as usual. Its sound-reactive effects follow the WLED's own microphone. The preview shows only its colours.

## 0.2.313

- Matrices can be split into parts now. In a matrix's window, under **Parts**, drag across the grid to make a rectangle (a star in one corner, say, or each window of a panel). Each part gets its own lane in your shows, where effects made for matrices fill its rectangle. With **Also play as one** ticked, the matrix's own lane still plays across the whole grid, and the LEDs outside every part follow it.

## 0.2.312

- **Music level** shows in its previews again. In the effect window and the preset previews it moves to a made-up level (the start of a song is often too quiet to show anything), and **▶ Preview** in **Library → Shows** follows that show's own song rather than staying dark.

## 0.2.311

- A matrix set up as a row of arches (or drawn as a plain line) on **Setup → House** now lights along the arches in its real wiring order, so the house preview matches what your lights do.

## 0.2.310

- **Setup → House**: a **Mega-tree** has a new **Goes all the way round** tick. Tick it if your tree's strings go right round the pole. The strings at the back are then drawn faint behind the front ones, so a **Spiral** looks like it turns round the tree.

## 0.2.309

- Shared shows now say which lights are matrices and how big they are. When you import one, their matrices are suggested for your matrices and their mega-trees for your mega-trees. The match screen tells you if the sizes differ (matrix effects stretch to fit) or if you've picked a strip for one (they show only a slice).

## 0.2.308

- **Public page → Shows**: put what visitors can pick in your own order with **↑** and **↓**, or by dragging a row's **⠿** grip.
- **+ Add heading…** groups shows for visitors under a title, such as *Christmas favourites*: on their phones, the shows below a heading sit in a box with its name.

## 0.2.307

- **✨ Generate** and the AI now use your matrices properly: **Fire**, **Snowfall**, **Music bars**, **Plasma** and **Spiral** turn up there, mixed in with the usual looks, and effects on a mega-tree run down its strings.
- **Plasma** and **Spiral** can now go on a matrix's own lane: they're under **On a matrix** in its effect chooser.
- Pasting a clip from a strip onto a mega-tree makes it run down the strings, as adding one does.

## 0.2.306

- On a matrix, the effect window's moving previews and the clips on the timeline are now drawn as the grid, so you can see **Fire**, **Scrolling text** or a picture as they'll look rather than a thin slice.

## 0.2.305

- Shared shows now carry their season and which lights are seasonal props. When you import one, a Halloween show becomes your Halloween show (if you have that season), and their Halloween props are suggested for yours. The match screen marks their props, such as **Halloween prop**.

## 0.2.304

- **Split vocals…** separates a song into its singing and the music behind it, saved as two new songs, such as "Jingle Bells (vocals)" and "Jingle Bells (music)". Find it under a song's **⋯** in **Library → Songs**, or in the Music editor. An AI does it in your browser; the first time, the browser downloads it (about 90 MB). It's quickest where the browser can use the graphics card (recent Chrome or Edge); otherwise it's slow, so leave the page open.

## 0.2.303

- Layers in the Music editor have a **Key**: pick **Match the song** and each clip moves up or down to the song's key, so a sample or another song doesn't clash. You can also move a layer by hand, from **+6** to **−6 semitones**. **Detect** now finds a song's key too, shown beside its tempo.

## 0.2.302

- The Music editor's **EQ** panel has a **Filter**, like a DJ mixer's: slide it left to muffle the song or a layer, right to thin it out. It changes partway through with **+ Change here**, gliding like the faders, so you can sweep it for a build-up and drop. It's in **Make song file**, and a purple line on the waveform shows it.

## 0.2.301

- The Music editor's waveform now shows what the mixer does. A grey band hangs down from the top where a layer quietens the song (deeper for a bigger dip, labelled such as **Song −16 dB**), and thin orange, green and blue lines along the bottom show the song's bass, mid and treble, gliding into each change.

## 0.2.300

- Give a show its own picture: **⚙ Show settings… → Picture → Upload picture…**. It's used instead of the song's cover art in **Library → Shows** and on the public page. **Remove** goes back to the cover art.
- A show with no picture and no cover art now gets a tile in its colours with its first letter, in the Library and on the public page, so every show has a picture.

## 0.2.299

- Visitors on the public page now see each show's cover art beside its name, from its song (a playlist shows its first show's). Turn it off with **Show cover art** under **Public page → Shows → On the page**.

## 0.2.298

- In the Music editor, a layer that quietens the song now has **By** beside **Quieten the song**: slide it to dip the song just a little (3 dB) or nearly to silence (24 dB). It starts at 8 dB, as before, so your drafts sound the same.

## 0.2.297

- **Library → Shows** has season buttons above the list once a show has a season: **All**, **Halloween**, **Christmas** and your own. Pick one to see just that season's shows (and the ones for any season), from every folder. Your choice is remembered.

## 0.2.296

- Automations without MQTT can put a season's props out or pack them away: send `{action: season, season: Halloween, out: true}` (or `out: false`) to the app, as you do for shows and scenes. The guide's **Without MQTT** section has the details.

## 0.2.295

- Any clip can have **Glitter**: white sparkles twinkling over its effect, such as a red chase with glitter on it. Find it under **Glitter** in the Selection panel, with **Amount** and **Colour**. Scenes have a **Glitter** slider on each light's row too. Old shows look exactly as they did.

## 0.2.294

- Songs with cover art (MP3, M4A and FLAC) now show it beside their name in **Library → Songs**, and beside each show that uses them in **Library → Shows**. Songs were always kept exactly as you added them, so the art was already there.
- A song you make in the Music editor (**Make song file**) keeps the cover art of the song you started from.

## 0.2.293

- A light's parts can be put in order with **↑** and **↓** on each part's line, in the light's window under **Setup → Devices**. A part swaps places with the one next to it and keeps its length, and its effects in your shows go with it, so nothing breaks.

## 0.2.292

- A new house **Style**, **Arches**, for lights hung in arches or swags. Trace the line they stand on (or hang from) under **Setup → House**, then set how many **Arches**, their **Height**, and **Curve**: **Up** or **Down**. The bulbs follow the curves on the photo, and effects run up and over each arch.

## 0.2.291

- While HA-liday Show first loads, it says **Loading your shows…** over the page, so **Library → Shows** no longer looks empty for a moment. If it can't load, it says why, with **Try again**.

## 0.2.290

- **Play** with **Lights** on starts much sooner after an edit: the show's light frames are now packed small before they're sent, so **Sending…** takes a fraction of the time (often a few seconds less on a long show, more on a phone). Scenes and playlist blocks are sent packed too.

## 0.2.289

- **Setup → House** can zoom in on the photo, so you can place lights exactly. Use **+**, **−** and **Fit** above the photo, or hold Ctrl (⌘ on a Mac) and scroll to zoom where you point. Scroll or drag with the middle mouse button to move around. On a phone or tablet, pinch to zoom and slide two fingers to move.

## 0.2.288

- HA-liday Show now opens straight on **Library → Shows**, instead of showing an empty Show editor for a moment while it loads.

## 0.2.287

- Scenes can **react to music** heard by a WLED with a microphone. Open a scene and switch on **React to music** under **Music** (for an Advanced scene, press **React to music…** above the timeline). The scene gets brighter as the music gets louder, flashes on each beat, and can switch to another of your scenes while the bass or treble is strong. When the music stops it glides back to normal. Which WLED it listens to is set under **Setup → Settings → Live music**.

## 0.2.286

- The **Schedule** tab has a **Week** view under the list: seven days from today, a row per day, showing what really plays when. Each of your schedule's rows is a bar in its own colour. Where a row has to wait for another to finish, the wait is hatched, and a row that never gets a turn that day shows only hatched. Scenes fade where they wait for a playlist or show. Press a bar to find its row, and use **‹ ›** to look at other weeks.

## 0.2.285

- With MQTT set up, each season is a switch in Home Assistant (such as **Halloween props out**): on while its props are out, off while they're packed away. Flip it from a dashboard, or let an automation put the props out on a date. **Setup → Devices** shows the change next time you open it.

## 0.2.284

- A show can have a **Season** (in **⚙ Show settings…**, or as you make it with **+ New show**): a Halloween show lists your all-year lights and your Halloween props, but not your Christmas ones. Lanes with effects on them always stay, marked **Not in this season**. Shows start as **Any season**, which lists every light as before.
- In the Show editor, a packed-away prop's lane says **Packed away**, and a show's row in **Library → Shows** names its season.

## 0.2.283

- **Seasons** for props that only go up for part of the year. Under **Seasons** on **Setup → Devices** (Halloween and Christmas to start with, plus **+ New season**), each season has an **Out** / **Packed away** switch. Tick a light's seasons in its window. While a season's props are packed away nothing is sent to them, and shows, scenes and playlists play on everything else. Showing only a season's props in a show comes next.

## 0.2.282

- New **Library → Pictures**: add pictures and animated GIFs (press **+ Add a picture**), sort them into folders, rename and delete them. They're shrunk to fit a 64 × 64 matrix as they're added.
- New effect for matrices, **Picture**: shows one of your pictures or GIFs, fitted, filling or stretched, still or scrolling, with GIFs playing at the speed you pick.
- Shared shows carry the pictures their **Picture** effects use, and importing one adds them to your Pictures. Shows without pictures share as before.

## 0.2.281

- More effects for matrices, under **On a matrix**: **Fire** (flames rising from the bottom), **Snowfall** (snow or rain falling down each column) and **Music bars** (a bar per column rising with the song).
- New effect, **Plasma**: soft blobs of colour that swirl and merge, across the house or across a matrix, with **Lava lamp** and **Northern lights** presets.

## 0.2.280

- New effect for matrices, **Scrolling text**: type a message, such as "Merry Christmas", and it scrolls across your panel or round your mega-tree, in one colour or a rainbow of letters, as tall as the matrix allows. It's under the new **On a matrix** heading in the effect chooser.

## 0.2.279

- A matrix can be a **Mega-tree** on the house photo: pick it under **Style** on **Setup → House**, then drag the white point to the top of your tree and the other two to the ends of its base. Each column is a string, and effects you add to the tree on the timeline start out running **Down each column**.
- New effect, **Spiral**: stripes that wind round a mega-tree and turn, with **Candy cane** and **Twirl** presets. On the House lane it's slanted stripes moving along the house.

## 0.2.278

- WLED lights, pixel controllers and E1.31 controllers can be a **matrix**: a panel or a mega-tree laid out as a grid, up to 4,096 LEDs (64 × 64). A WLED set up as 2D is added as one straight away; for others, open the light under **Setup → Devices** and turn on **Laid out as a grid** under **Matrix**, then set its size and wiring. **Test wiring** lights the top left white, the top row red and the left column green, so you can see the wiring settings are right.
- On the house photo, a matrix can be a **Panel**: pick it under **Style** on **Setup → House** and drag its four corners onto the real panel.
- In a show, each clip on a matrix has **Runs**: **Along each row**, **Down each column** or **Whole matrix as one strip**. House patterns like **Stripes** and **Chequerboard** are drawn across the grid. The clip's preview shows the grid.

## 0.2.277

- When **✨ Generate** uses the AI, an **Anything else?** box lets you tell it more about how the take should look, such as "no strobes, save the big colours for the last chorus". What you type is kept with the show, ready for your next take.

## 0.2.276

- The play region (the green stretch you drag along the time ruler) can be generated too: press **✨ Generate here…** beside its times in the **Playback** panel, or pick **The play region** under **Fill** in **✨ Generate**. Every light is filled there, and the rest of the show stays as it was.

## 0.2.275

- **✨ Generate** can fill just part of a show. **Fill** picks the whole song, one of the song's sections, or what you've selected on the timeline, and everything else stays as it was. Select a stretch and press **✨ Generate here…** in the **Selection** panel to go straight there. It works with the AI too.

## 0.2.274

- Shows can be marked **In progress** or finished. New shows (and copies) start in progress, with a badge on their row in **Library → Shows**; **Mark as finished** in the show's **⋯** menu, or **In progress** in **⚙ Show settings…**, changes it. Your existing shows all count as finished.
- Shows in progress aren't offered on the **Public page**, and visitors don't see them, even inside a playlist, so you can take one back to work on it without losing its place. **+ Add shows or playlists…** leaves them out unless you tick **Show in-progress shows too**.
- The Playlist editor says how many of a playlist's shows are still in progress, and **Your shows** marks them.
## 0.2.273

- On the **Schedule** tab, picking what a row plays now opens a window instead of one long list, with
  tabs for **Playlists**, **Shows** and **Scenes** and a **Find by name** box that looks through all
  three. **+ Add to schedule** opens it first, so you pick what to add straight away. Press a row's name
  to change it.

## 0.2.272

- **+ New scene** now takes three steps, like **+ New show**: a name, a palette, and **Basic** or
  **Advanced**. Each light starts on a colour from the palette in turn (it starts on the season's, or the
  one you last used); pick **None** for warm white as before. **Advanced** opens the
  new scene straight in the Show editor.
- Scenes have their own **Palette**, as shows do. It's above the lights in the Scene editor (and in the
  banner for an Advanced scene). Lights you turn on from **Off** take its colours, and changing it offers
  to recolour the lights already on.

## 0.2.271

- Fixed: the **Preview** in the Scene editor could show the scene you had open before, after opening
  another one. It now always shows the scene you're editing, from the moment it opens.

## 0.2.270

- Fixed: the public page could open zoomed out on phones. A show whose name has no spaces (underscores
  instead, like a file name) made the "On now" line wider than the screen. Every line on the page now
  wraps long words, including your own words and links, and a button too long to fit beside a show's
  name goes underneath it.

## 0.2.269

- In the Playlist editor, an **Effect** block picks its effect in the same window as the Show editor, with moving previews and presets, instead of two drop-down lists. Its colours carry over when you change effect.

## 0.2.268

- On the **Public page**, **+ Add shows or playlists…** opens a window instead of a drop-down list. Go into your folders as in the Library, or find a show in any folder, and tick as many shows and playlists as you like to add them in one go.
- In the Playlist editor, **Your shows** now uses your folders from **Library → Shows**: press a folder to go into it, and the path above the list to go back up. **Find a show** still looks everywhere, and says which folder each match is in.

## 0.2.267

- Buttons no longer show emoji. Symbols such as play, pause, back, on, stop, volume, **Generate**'s sparkle, **Show settings**' cog and the scissors are now drawn as simple line icons in the button's own colour, so they look the same on every computer and phone (Windows used to show some as blue boxes).

## 0.2.266

- **▶ Preview** in **Library → Shows** now has full player controls: play and pause, back to the start, back and on 5 seconds, a bar to jump to any point, the time, and volume. On a keyboard, Space plays and pauses, the arrow keys move 5 seconds and Home goes back to the start.

## 0.2.265

- Each show in **Library → Shows** has **▶ Preview**: it plays the show on your house photo in a window, with its song, so you can see what's in a folder without opening each show. Nothing is sent to your lights.

## 0.2.264

- **+ New show** now goes step by step: **song**, then **name**, then **colours**, then (with an AI set up) how it starts. **← Back** goes to the step before.
- Picking the song uses your song folders: go into a folder as in **Library → Songs**, or use **Find a song in any folder**. It opens in the folder you last had open in **Songs**.
- The colours step shows every palette as its colours, so you can see what you're picking.

## 0.2.263

- No more browser pop-ups. Naming a new folder, renaming things, and every "Are you sure?" question now use HA-liday Show's own windows, in its own colours. A name that's already taken says so under the box, rather than in a separate pop-up.
- Buttons in these windows say what they do (**Delete**, **Replace**, **Make folder**), and the ones that remove something are red.

## 0.2.262

- Folders are now real folders you go into, in every Library list (shows, scenes, playlists, songs, samples, palettes and presets). A list shows its folders first, then what's in no folder; press a folder to see only what's in it. The path at the top (**Songs › Rock › Arctic Monkeys**) and the browser's **Back** take you back up.
- Folders can hold folders, up to 8 deep.
- Move things with **⋯ → Move to…**, or drag a row onto a folder (or onto a name in the path to move it up). Folders move the same way.
- **+ New folder** makes one inside the folder you're in, and anything you add or make there (a new show, an uploaded song) goes in it. A **Duplicate** stays in the same folder as the original.
- Deleting a folder deletes nothing in it: what it held moves up a level.
- **Find** on **Songs** searches every folder, and each match says which folder it's in.
- Your folders carry over as they are.

## 0.2.261

- Every Library list now has **Rename…**, **Duplicate** and remove (**Remove…** or **Delete…**) under each row's **⋯**. New ones: renaming scenes, playlists, samples, palettes and presets from the list; duplicating your own songs, older edits and samples (a copy of the file called "… copy").
- Renaming a sample keeps it in its folder and in any Music editor layers that use it.
- **← All songs** in the Music editor now properly puts the song away, and renaming a song (or sample) that's still open there, after leaving it with the top bar, simply puts it away first, rather than saying to press **← All songs**.

## 0.2.260

- Edits and drafts in **Library → Songs** now have a **⋯** menu. **Rename…** renames an edit's song file, and the shows, drafts and folders that use it follow. **Duplicate** makes a new draft from it, so you can take it another way and make a second file. Your own songs can be renamed the same way.
- **⋯** menus can no longer be cut off at the edge of a song's card.

## 0.2.259

- Buttons that take you into an editor now all say **Edit**: on shows, playlists and song drafts (they said **Open**), as on scenes and songs.

## 0.2.258

- Scenes and playlists can be copied: **Duplicate** is under each one's **⋯** in **Library → Scenes** and **Library → Playlists**. The copy is called "… copy", plays straight away and isn't on the schedule.
- Folders in every Library list (shows, scenes, playlists, songs, samples, palettes and presets) keep **Rename…** and **Delete…** under a **⋯** beside their name.

## 0.2.257

- Fixed shows going missing from the **Public page**'s list (and being skipped by playlists and schedules). A show saved before its lights' frames reached HA-liday Show wasn't ready to play, so it was quietly left out. Such shows are now made ready in the background when you open HA-liday Show, and again when you open the **Public page**. Any that still can't be are listed greyed out, saying to open and save them.

## 0.2.256

- Rows in the Library are shorter. Each keeps its main button (**Open** on a show, **▶ Play** and **Edit** on a scene, **Edit** on a song, and so on) and puts the rest under **⋯**: **Duplicate**, **Rename**, **Share**, the row's **Folder**, and **Remove…** last.

## 0.2.255

- Fixed **Save failed: too many uploads at once** after saves of a long show had failed (the problem fixed in 0.2.254). Each failed save left a half-sent copy behind, and enough of those blocked new saves for up to an hour. Now any that have stopped arriving are cleared as soon as they get in the way.

## 0.2.254

- Fixed **Save failed: progress is not a function** when saving a long show (one big enough to be sent in pieces). This came in with 0.2.252.

## 0.2.253

- **Play starts straight away when you open a show again.** Before, the first **▶ Play** after opening a show got your lights ready all over again, even when nothing had changed, which could take a while on a phone. Now HA-liday Show remembers which lights the show was last got ready for, and only does it again after you change the show or your lights (or update the app).

## 0.2.252

- **Play shows that it's getting ready.** The first press of **▶ Play** after opening a show gets your lights ready, which can take a while on a phone. The button now says **Preparing…**, then **Sending…** with how far it's got, instead of looking like nothing happened.
- **Open** in **Library → Shows** says **Opening…** while the show's song loads.

## 0.2.251

- **Folders everywhere in the Library**, like Songs and Samples: **Shows**, **Scenes**, **Playlists**, your **Palettes** and **Presets**. Press **+ New folder** beside the **+ New …** button, then pick a folder under **Folder** on each row. Folders fold away, and can be renamed or deleted (what's in them stays).
- A palette or preset you rename stays in its folder.

## 0.2.250

- **✨ Generate** uses the new effects: fairy lights, waves, aurora and flowing colours in quiet parts; theatre chases, juggling dots, dissolves and a sweeping beam in the middle; fireworks, ripples, fast theatre chases and bouncing balls at the loudest.
- Generated shows now crossfade into each new section, and lights fade in as they join and fade out as they go dark, instead of switching. Changes within a section still land on the beat.
- With lights traced on the house photo, a ring of colour bursts across the house when every light comes in together.
- It still builds up: fewer lights in quiet parts, all of them only for the biggest moments.

## 0.2.249

- The AI (**Describe it** and **Generate with AI**) knows what every effect looks like, including all the new ones, so it picks them by look.
- It can now use transitions (fading or wiping clips in and out, and crossfading between them), settings that change over a clip (a chase speeding up into the chorus), and how a House lane effect mixes with the lights' own effects.
- A whole new show from the AI still builds up: fewer lights in quiet parts, all of them only for the biggest moments. House lane effects count as lighting everything, so the AI keeps them for big moments or has them recolour only the lights that are on.

## 0.2.248

- Eight new effects for the House lane and group lanes, made for layering with **Lights' own effects** (Add, Brighter of the two, Only where they're lit):
  - **House solid**: one colour everywhere.
  - **House gradient**: your colours blended across the house.
  - **Stripes**: at any angle, still or moving. Try **Candy cane**.
  - **Chequerboard**: squares of colour, still or swapping.
  - **Colour wave**: your palette rolling across the house.
  - **House sparkle**: sparkles over every light.
  - **Spotlight**: a soft light wandering over the house.
  - **Polka dots**: dots of colour across the house.
- When adding an effect to a group lane, **Across the group, by where its lights are on the house photo** now comes first.

## 0.2.247

- Saving a show is quicker. Getting a show ready for the lights now takes about a third of the time it did, and the effects with a list of colours (Fairy lights, Ocean waves, Aurora, Flowing colours, Juggle, Ripple, Bouncing balls, Stacking blocks) are four to six times quicker than in 0.2.237–0.2.246.

## 0.2.246

- Buttons that open a window to choose from (a clip's **Effect**, a **Palette**, an effect in the Scene editor) no longer look like drop-down lists. They show what's chosen, followed by **Change…**.

## 0.2.245

- Picking a palette is now visual: wherever you choose one (a clip's colours, **Show settings**, **New show**, **✨ Generate**, playlist blocks and the Scene editor), press the button showing its colours and pick from a window of colour bars instead of a list of names.

## 0.2.244

- **A palette for each show.** Pick one in the **New show** window (it starts on the palette in season), or change it in **⚙ Show settings…**. Effects you add take its colours, and the effect chooser previews every effect in them.
- Change a show's palette and you're asked whether to recolour the effects already in it.
- The palette picker under a clip's colours starts on the show's palette. Picking another there is just for that clip.
- Your existing shows have no palette until you pick one, so nothing about them changes. The demo uses Christmas.

## 0.2.243

- **Mixing lanes with the lights**, after xLights' layer blending. A clip on the House lane or a group lane has a new **Lights' own effects** setting under **Clip**:
  - **Cover them**: as before.
  - **Add to them**: a white sweep brightens a red chase as it passes.
  - **Brighter of the two**: whichever is brighter.
  - **Only where they're lit**: a rainbow wave over a chase makes a rainbow chase.

## 0.2.242

- **Settings that change over a clip**, after xLights' value curves. Under any number setting (speed, size, how many, brightness), turn on **Changes**, give the value to reach, and pick **Steady**, **Ease in**, **Ease out** or **Up and back**. Make a chase speed up into the chorus, or let a light swell and fade.
- A changing speed moves smoothly, so nothing jumps backwards as it speeds up.

## 0.2.241

- **Transitions**, after xLights: every clip can now come **In** and go **Out** gently instead of switching on and off. Under **Transitions** in the Selection panel, pick **Fade**, **Wipe**, **Wipe back**, **From the middle** or **Dissolve**, and how many seconds.
- Two clips back to back on one light crossfade: the old look turns into the new one, with no dark gap.
- On the House lane and group lanes, a clip fades in and out over the lights' own effects.
- Changing a clip's effect keeps its transitions.

## 0.2.240

- New **Music level** effect, after xLights' VU meter, under **Follows the music**: the light fills from green to red as the song gets louder, with a dot that marks the peak and falls back. Try **From the middle**.
- To make this work, HA-liday Show now measures how loud a show's song is when you open the show, and keeps it with the show when you next save. Your shows are otherwise unchanged.

## 0.2.239

- Five new effects borrowed from xLights:
  - **Morph** (on a light, under **Movement**): a band of light stretches to the far end, then shrinks away into it.
  - **Shockwave** (House lane): a ring of colour spreading across the house from a point you choose. Lovely on a big beat.
  - **Pinwheel** (House lane): spokes spinning round a point on the house, or a spiral with **Twist**.
  - **Curtain** (House lane): curtains opening across the house, or closing, or rising.
  - **Butterfly** (House lane): swirling waves of colour over the whole house.

## 0.2.238

- Eight new effects under **Movement**, after WLED's:
  - **Theatre chase**: one lit in every few, stepping along. Its **Rainbow chase** preset lights them in rainbow colours.
  - **Juggle**: coloured dots swinging back and forth with fading trails.
  - **Ripple**: drops landing and rippling outwards.
  - **Dissolve**: segments lighting one at a time in random order, then going out the same way.
  - **Bouncing balls**: balls bouncing up from the start of the light. Its **Popcorn** preset pops them up at random.
  - **Lighthouse**: a soft beam sweeping past.
  - **Stacking blocks**: blocks dropping and piling up until the light is full.
  - **Fill to a level**: lit up to a level that rises or falls over the clip. Try **Count down**.
- All but **Fill to a level** work in scenes and playlist blocks too.

## 0.2.237

- Five new effects, after WLED's:
  - **Fairy lights**: old-fashioned coloured bulbs that each fade on and off on their own.
  - **Ocean waves**: swells of blue rolling along the light.
  - **Aurora**: drifting curtains of green, teal and purple, like the northern lights.
  - **Flowing colours**: soft patches of colour drifting and blending.
  - **Sunrise**: a slow dawn over the length of the clip, or a sunset.
- They're under a new **Calm** heading in the effect window (Fairy lights is under **Sparkle and festive**). Apart from Sunrise, they work in scenes and playlist blocks too.
- The first four take up to 8 colours. Pick how many with **Colours**, and **Apply palette** fills them all from your palette.

## 0.2.236

- Five new festive effects, after WLED's favourites:
  - **Halloween eyes**: pairs of eyes open along the light, blink, and close again.
  - **Fireworks**: bursts in three colours that bloom and fade. Try the **Finale** preset.
  - **Drip**: drops swell, fall and splash. Set **Icicle length** on icicle lights so each icicle drips on its own.
  - **Candles**: every bulb flickers like its own candle.
  - **Snow**: flakes falling along the light. The **Rain** preset makes it rain instead.
- The effect window is easier to find your way around: effects are under headings, **Basics**, **Movement** and **Sparkle and festive**.
- The new effects work in scenes and playlist blocks too.

## 0.2.235

- New presets, borrowed from WLED's favourites. Tick **Show presets** in the effect window to find them:
  - **Pulse · Heartbeat** now beats twice, lub-dub, like a real heart. The old steady one is called **Steady beat**, and clips that used it are unchanged.
  - **Comet · Meteor**: a long tail that breaks up and sparkles as it fades.
  - **Scanner · Twin scanner**: two dots from opposite ends, crossing in the middle.
  - **Twinkle · Dark sparkle**: the light lit all over in your colour, with bulbs blinking out.
- Three new settings make these work, and you can use them on any clip: **Shape** on Pulse, **Tail** on Comet and **Eyes** on Scanner.
- Eight new built-in palettes: **Classic C9 bulbs** (old-style big Christmas bulbs), **Retro clown**, **Lava**, **Aurora**, **Ice and fire**, **Autumn**, **Sakura** and **Orange and teal**.

## 0.2.234

- **Library → Samples** has folders. Press **+ New folder**, then pick a folder on each sample. Folders fold away and can be renamed or deleted (their samples stay). The sample files don't move, so nothing that uses them breaks.
- In the Music editor, a layer's **+ Add a clip** list groups samples by folder.

## 0.2.233

- New **Schedule** tab at the top, between **Library** and **Setup**: everything that plays by itself, in one list. Each row plays a playlist, a show (round and round) or a scene at its times, days and dates, as schedules did before.
- The same playlist, show or scene can now be on the schedule more than once, such as 17:00 to 22:00 on weekdays and until 23:00 at weekends. A playlist with two rows back to back carries straight on.
- Where times overlap, the row higher in the list plays first. Drag ⠿, or press **↑** and **↓**, to change the order. A scene can still be on alongside a playlist or show, and comes back after.
- Your existing playlist and scene schedules have moved to the **Schedule** tab for you, unchanged.
- **When it plays** in the Playlist and Scene editors now says what the schedule does with them, with **+ Add to schedule** and **Open Schedule**. The sunset location is at the bottom of the **Schedule** tab.

## 0.2.232

- The Scene editor's lights line up neatly. Every row has the same columns, **Effect**, **Colours**, **Speed** and **Brightness**, with a dash where an effect has no speed.
- The **Style** column has gone: pick a preset in the effect window instead (tick **Show presets**). The effect button shows the preset's name, such as **Three colours · Still blocks**.
- The colour boxes come first, with **Palette…** beside them.
- A split light's **Each part on its own** switch now sits under its name, so a light played whole is a single row.

## 0.2.231

- A Govee light with a segment for every bulb (such as the Christmas String Lights 2 on **Per bulb**, with **Bulbs** the same as **Segments**) now says bulbs rather than segments: "300 bulbs" on **Setup → Devices**, "Bulbs 1–100" for a part on the timeline, and in the Groups list.

## 0.2.230

- In the Scene editor, pressing a light's effect opens the same effect window as the Show editor, with each effect moving in that light's colours. Tick **Show presets** there to pick a preset. **Off**, beside the effect, turns that light off in the scene.
- Scenes can now set each part of a split light. Turn on **Each part on its own** under the light's name to give every part its own effect. A light that only plays as parts has a row for each part.

## 0.2.229

- Adding a Home Assistant light or switch is much easier. Instead of one long drop-down, the window has a **Find** box and a list you can narrow to **Colour lights**, **Other lights** or **Switches**. Colour lights come first.
- Tick as many as you like and press **Add** to add them all at once. Ones you've already added are greyed out.
- In a Home Assistant light's own window, the drop-down is now split into the same three kinds.

## 0.2.228

- The **Public page** now has a list down the left, the same as **Library** and **Setup**: **Access**, **Shows**, **Look**, **Words** and **Queue**, each with a line saying what's in it. On a phone the list runs along the top.

## 0.2.227

- Lights now use the right word for their size. WLED strips, Twinkly and pixel controllers say **LEDs** (in their window, their parts, the timeline and the group list), and only Govee lights say **Segments**.
- **Bulbs** now only shows on Govee lights, where it can differ. On LED lights it follows **LEDs** by itself. A Home Assistant light no longer shows a count at all, as it's one colour.
- The **Size** column on **Setup → Devices** and in **Groups** says what's in each, such as "200 LEDs" or "90 LEDs and 15 segments". Nothing about your saved lights or shows has changed.

## 0.2.226

- WLED now comes first. **+ Add a light** and **Plan a light** list **WLED strip** first, then the pixel
  controllers, then **Govee light**, and a planned light starts as a WLED strip.
- The user guide, the app's **Info** tab and the README lead with WLED too. In the guide, **1. Devices**
  covers WLED strips and pixel controllers before Govee lights, and **Moving from Govee Light Show** has
  moved to the reference part at the end.
- The guide is checked against everything released lately, and now:
  - says that **Export…** includes your scenes, light groups, song folders and Music editor drafts;
  - lists **Live music** under **Setup → Settings**;
  - names the **Public page** tab's own tabs (**Shows**, **Access**) in its first steps;
  - shows how drafts and song files sit inside a song's card in **Library → Songs**;
  - calls the Music editor's **Edit** panel a panel, not a card;
  - mentions folding on the timeline;
  - no longer promises scenes that react to **Live music** in "the next update".

## 0.2.225

- The Show editor's **Timeline** is now never taller than your screen. With lots of lights it scrolls them inside itself, so the times, song and beats stay in view and you no longer scroll the whole page up and down.
- Use the mouse wheel over the light names to scroll through the lights. Dragging a selection near the top or bottom edge scrolls too.

## 0.2.224

- A light that plays only as parts (such as **Roof · Left**, **Center** and **Right** with no **Roof** track)
  can now fold too: the **▸** on its first part tucks the rest away under it.
- Over the names on the timeline the pointer is now a hand, not a cross, and the arrow says **Fold away**
  or **Unfold** when you point at it.

## 0.2.223

- Groups on **Setup → Devices** are now listed like your lights, in a table: the ⠿ handle and **↑ ↓** on
  the left to reorder them (drag works too), then the name, its lights and parts, its segments, and
  **Delete…** and **Edit** on the right. Press anywhere on a group's line to change it.

## 0.2.222

- The Show editor's timeline folds: press **▸** before **House** to tuck all the group lanes away under it,
  or before a split light's name to tuck its parts away. **▾** brings them back, and the timeline remembers
  what you folded.

## 0.2.221

- Groups on **Setup → Devices** have **↑** and **↓** to change their order, which is the order of their
  lanes in the Show editor.

## 0.2.220

- Fixed: on **Setup → House**, a light set to **Icicle** could look like a plain line, with no drops
  hanging from it. That happened when **Drops** was more than the light's bulbs, which the old starting
  number often was. Drops now always hang below the line.
- A light you switch to **Icicle** now starts with one drop for about every five bulbs, instead of three
  drops a segment. Lights you've already set keep their number: lower **Drops** if yours look crowded.

## 0.2.219

- **Light groups.** Under **Groups** on **Setup → Devices**, press **+ New group**, name it (such as Roof)
  and pick its lights and parts.
- Each group gets its own lane in the Show editor, under **House**. Effects on it either run **along the
  group as if its lights were one strip** (a chase flows from one icicle strip into the next) or **across
  the group by where its lights are on the house photo** (Sweep, House wipe and Rainbow wave, measured
  across just those lights).
- While a group's effect runs it takes over (or, for the house-photo kind, goes over) its lights; the rest of
  the time each light plays its own.

## 0.2.218

- **Plan a light** now starts by asking what kind of light it is: a Govee light, a WLED strip, a pixel
  controller (DDP or E1.31), a Home Assistant light or switch, or a Twinkly. Each only asks for what it
  needs: a Govee light its model and **Segments**, the strips and controllers their **LEDs**, and a Home
  Assistant one just a name. The help in the window says what to do when that kind arrives.
- If a planned light can't be saved, the window now says why and doesn't add it, instead of saying it
  was added. That stops one bad light from blocking every save after it.
- When your lights can't be saved, the message now names the light that's the problem.

## 0.2.217

- The **Public page** tab is now in five tabs: **Access**, **Shows**, **Look**, **Words** and **Queue**,
  with a big **▶ Open the page** button above them. The preview stays beside them, and the tab you had
  open last is remembered.
- New **Words** tab: every message visitors read, from "Pick a show" to "You're too far away", in
  boxes you can change. **Reset** puts one back, **Put every word back** resets them all. The sign's
  "Scan to start a light show" is there too.
- New on the **Shows** tab:
  - **Show how long each lasts** (on to start with), to hide the "About 3 minutes" under each show.
  - **Flashing lights warning**: **Off**, **A note at the top**, or **Ask visitors to accept it before
    Start** (an **I understand** button first). Its words are on the **Words** tab.
- Fixed: with opening hours on, the visitors' page could stop updating while a visitor's show was
  playing.

## 0.2.216

- **Setup → Settings** has a new **Live music** card. It shows what a WLED light with a microphone hears:
  how loud it is, each beat, and the bass, middle and treble, as it happens. Set that WLED's
  AudioReactive sound sync to **Send** (the guide has the steps) and it appears under **Listen to**.
  **Counts as music from** sets how loud counts as music rather than chatter.
- Nothing on your lights changes yet: scenes that react to it come next.

## 0.2.215

- The top bar is now just **Library**, **Setup** and **Public page**. The editors open from the Library:
  **Open** on a show, **Edit** on a song or scene, **Open** on a playlist, or **+ New …**. **← All shows**
  (or songs, scenes or playlists) takes you back to that Library page, and **Library** stays lit while
  you're in an editor.
- If you leave an editor through the top bar with something still open, a **↩** button with its name sits
  next to the tabs and takes you straight back to it.
- The editors' own copies of those lists (Your shows, Your songs and so on) are gone, as they were the
  same as the Library's.

## 0.2.214

- Playlists have a **Scene** building block: one of your scenes for a set time between shows, going
  round as it does on its own, at your scenes' brightness. Pick the scene on the block's card in
  **Running order**. If you delete the scene later, the block says so and is skipped.

## 0.2.213

- **Setup → Devices** no longer shows **✓ works** next to lights that work as they should. Only
  **⚠ limited** and **? untested** are shown, so the ones that need a look stand out. The same goes for
  **Plan a light** and **Scan network**.

## 0.2.212

- Scenes can come on by themselves. Under **When it plays** in the Scene editor (or **When it plays…**
  for an Advanced scene), turn on **Comes on by itself on a schedule** and pick times, days and dates, as
  for a playlist. A start can be at sunset.
- The scene comes on at its start (after the show that's on, if one is) and goes off at its end. Shows
  and playlists in between take over and hand back, so a scene from sunset to midnight with your show
  playlist at six just works.
- **Your scenes** says when each scene comes on.

## 0.2.211

- **Convert to WLED…** works before the controller is plugged in. Leave the IP blank, set **LEDs** to
  how many it will have, and the light becomes a planned WLED light, with its shows and parts ready.
  Type its IP into the light's window once it's on.
- If a WLED doesn't answer, the message now says you can convert it as a planned light instead.

## 0.2.210

- Your scenes are in **Home Assistant** (with the MQTT broker app set up). Each scene has its own scene
  entity, such as `scene.ha_liday_show_candy_cane`, so it's in **Scenes**, dashboards, automations and
  voice. There's also one light, `light.ha_liday_show`: pick a scene as its **Effect**, turn it on or
  off, and set its **brightness**, which dims scenes but never shows.
- A scene turned on from Home Assistant while a show or playlist is playing waits for it to finish.
- Automations without MQTT can send `{action: scene, scene: Candy cane}` (or `scene: "off"`).

## 0.2.209

- **Convert to WLED…**: moved a Govee light over to a WLED controller? Press **Edit** on it in
  **Setup → Devices**, then **Convert to WLED…**, and give it the WLED's IP address (or **Scan network**).
  The light keeps its name, its tracks in every show and its place on the house photo. Its **Segments**
  become the WLED's LEDs, and its parts keep their share of the light, so **Left**, **Center** and
  **Right** still cover the same stretches.
- Shows that use the light are updated as soon as it's converted, so they play on every LED from
  playlists, schedules and Home Assistant without opening them.

## 0.2.208

- Scenes have an **Advanced** mode. Press **Advanced** beside a scene's name and it opens in the
  **Show editor**, with no song: put effects on the timeline, use the **House** lane, and the timeline
  goes round and round. Set how long under **Goes round every**. **▶ Play** shows it on your lights from
  the playhead.
- **Switch to Basic** goes back to a row per light, while each light still has one effect across the
  whole loop. In **Your scenes**, an Advanced scene says how often it goes round, and **Edit** opens it
  in the Show editor.

## 0.2.207

- A clear-out of the Govee options that never quite worked. **Govee scenes**, and the **Per bulb**,
  **App segments**, **Realtime (Razer)** and **Realtime v2** protocols, are gone.
- **Protocol** on **Setup → Devices** now offers **Realtime** and **Whole light (one colour)** (the old
  **Whole light only**).
- Lights that were on a protocol that's gone move to **Realtime** when you update. A light with more
  segments than Realtime can send is cut down to fit (44 for the 30 m Christmas String Lights 2, as
  that's all it lights in realtime), and its parts, such as **Left**, **Center** and **Right**, keep
  their share of it.
- Govee scene clips are taken out of your shows, and playlist blocks that used one become **Off**.
  The rest of each show stays as it was, and plays straight away without re-saving.
- The first time you open HA-liday Show after updating, the status bar says which lights moved and how
  many scene clips came out.
- **Setup → Labs** loses the **Per bulb speed test** and the App segments and Razer test messages.

## 0.2.206

- Fixed: **Your scenes** could say "Couldn't load your scenes" if you'd ever used Govee's own scenes in a
  show, because both were kept in the same folder. Your scenes now have a folder of their own, and any
  you'd already made move there by themselves.

## 0.2.205

- **Scenes**, like the one-tap scenes in the Govee app. A scene sets every light at once and plays
  until you choose something else. Make them in the new **Scene** tab (the **Scene editor**): give
  each light an **Effect** (or **Off**), a **Style**, **Colours**, **Speed** and **Brightness**, or turn
  on **Same for every light**. The **Preview** shows it on your house photo, and changes save as you
  make them.
- **▶ Play** on a scene (in **Your scenes**, **Library → Scenes**, or **▶ Play on lights** in the
  editor) keeps it going round and round. Start a show or a playlist and it takes the lights over;
  once it's finished, or you stop it, the scene comes back. **■ Stop** on the scene turns it off.
- Scenes are in your data exports and backups. Turning them on from Home Assistant (a light and a
  scene for each) comes in a later update.

## 0.2.204

- Shared shows now keep their **Brightness** from **⚙ Show settings…**. When you import one, the
  whole-show level comes along, and each light's level goes onto the light of yours that plays it.
  **▶ Preview on your house** shows it dimmed too. Older copies of HA-liday Show still open these files;
  they just play them at 100%.

## 0.2.203

- **⚙ Show settings…** has a new **Brightness** section. **Whole show** dims the whole show, and
  **Each light in this show** dims one light at a time, without touching your effects. The preview shows
  the result as you drag, and shows you made before keep playing at 100%.

## 0.2.202

- Coming back to HA-liday Show from elsewhere in Home Assistant now opens where you left it, instead of
  on **Library**: the same page, with the same show, song, draft or playlist open. Reloading does the
  same. If what you had open has gone, you get that editor's list.

## 0.2.201

- The **Music editor**'s **Playback** panel has **⏮** (back to the start), **⏪** and **⏩** (back or on a bar,
  or 5 seconds before the song is detected). If the song is playing it carries on from there. Point at
  each for what it does; the keys are Home, comma and full stop.

## 0.2.200

- Fixed: in the **Music editor**, a long clip on a layer that ran past the end of the song couldn't be
  shortened, because its end was out of reach. Its end now sits at the song's end, ready to drag in,
  and a new clip is trimmed to the song's end when you add it.

## 0.2.199

- In the **Music editor**, layer lanes are taller and each clip shows its own waveform and, if its
  song has been detected, its section colours. You can see where the chorus or the drop is before you
  place it.
- New **✂ Split at playhead** in a clip's panel (or press S) cuts a clip in two, so you can take out the
  middle of a song on a layer and keep the parts you want. Clicking a clip now puts the playhead where
  you clicked, ready to split.

## 0.2.198

- **? Help**, at the top right, opens tips for the page you're on in a drawer beside it (over it on a
  phone). It changes as you move between pages. Topics fold open, **Search help** looks through every
  page's tips, and **More in the guide ↗** opens that part of the full guide.
- Each panel in the **Show**, **Music** and **Playlist** editors has a **?** beside its **⋯**. It shows a
  few tips for that panel, and **More in Help →** opens the rest.
- The old **How to…** lists (Music editor, the Show editor's **Selection** panel and **Settings → Layout**)
  and the House tab's "How to trace your lights" have moved into Help, so they look the same everywhere
  and no longer push the page down. A few long notes at the top of pages are now one line.

## 0.2.197

- In the **Music editor**, **EQ** on the song's or a layer's row now opens its **Bass**, **Mid** and
  **Treble** faders in the **Selection** panel, so the Mixer stays short. Press **EQ** again or **✕** to
  close them, or another row's **EQ** to switch to its faders. Clicking a ◆ change opens its faders there
  too.

## 0.2.196

- The **Music** and **Playlist** editors are now made of panels, like the **Show editor**. Drag a panel
  by its title to move it, press **▾** to fold it to its title, or use its **⋯** menu to move it, hide it
  or pick a page layout (**Classic**, **Side columns** or **Right column**).
- The **Music editor** has a **Selection** panel beside the waveform. Click a section, a ⚑ mark, a clip on
  a layer or a ✂ join and you change it there, instead of in a row that popped up inside another box. If you've folded the panel, it opens again when you click one.
- In both editors the top panels stay in view as you scroll while there's room for them, so **Play** and
  **Make song file** are to hand.
- On a phone, **Splice** and **Smoothing** (Music) and **Building blocks** (Playlist) start folded, so the
  waveform and the running order are near the top. Panels along the top or bottom put their title above
  their buttons on a phone, so nothing runs off the screen.
- **Setup → Settings → Layout** has **Show**, **Music** and **Playlist** buttons. Each editor keeps its
  own layout, with its own reset button. Your Show editor layout is kept as it was.

## 0.2.195

- The **Music editor** has a **Mixer**, like a DJ's, for making mash-ups. The song and each layer have
  an **EQ** button that opens **Bass**, **Mid** and **Treble** faders. Turn a band up or down, or right
  down to **off**, for example to take the bass out of one song while another carries it.
- **+ Change here** makes the faders change partway through, gliding to the new settings over a second
  or so, so you can bring the bass in at the drop. Changes show as small diamonds you can click, drag or
  delete, and they move with your cuts.
- Layers have a **Match tempo** switch. It speeds up or slows down that layer's clips to the song's beat
  without changing their pitch. The song needs **Detect** first. Each clip's own tempo is found when you
  add it, and you can type it in the clip's panel if it's wrong.
- **Make song file** includes all of it.

## 0.2.194

- In the **Music editor**, clicking the waveform now just moves the playhead and keeps your selection, so
  you can still **Preview cut** or **Cut selection** after listening from somewhere else. To clear the
  selection, press **✕** next to its times or Esc.

## 0.2.193

- **Music editor** layers have a new **Quieten the song** switch. Turn it on and the song dips a little
  while that layer's clips play, so a voice or a "ho ho ho" comes through clearly, then comes back up
  gently afterwards. It's off for new layers, and the dip goes into the song file **Make song file** makes.

## 0.2.192

- New in the **Music editor**: **layers**, for playing samples or other songs on top of the song, such
  as sleigh bells over the intro or a "ho ho ho" on the last chorus. Press **+ Add layer** under the
  waveform (up to four), then pick a sample or song under it to put a clip at the playhead. Drag a clip
  to move it, drag its ends to trim it, and click it for its **Volume**, **Fade in** and **Fade out**.
- A new clip starts a little quieter than the song so it sits in the mix, and **Make song file** mixes
  everything into one file without distorting.
- Clips are pinned to the music, so they move with your cuts. Layers are saved in the draft, and **Undo**
  takes back layer changes too.

## 0.2.191

- **Make song file** in the **Music editor** has a new **Even out the volume** switch, on to start with.
  It turns the new song file up or down so it plays at about the same loudness as other songs you make,
  so a loud song doesn't blast out after a quiet one in a playlist. It never turns a song up so far
  that it distorts, and the status bar says how much it changed. Song files you've already made aren't
  changed; make one again to even it out.

## 0.2.190

- New: **Library → Samples**, for short sounds such as sleigh bells or a "ho ho ho". Make one from a
  song: select part of it in the **Music editor** and press **Save as sample…**. Or press **+ Add a
  sample** to add a file. **▶** plays one and **Delete…** removes it. They're kept in a **Samples**
  folder of their own, out of **Your songs** and the shows' song lists. They're the first part of
  layering sounds over a song in the **Music editor**, which comes in the next updates.

## 0.2.189

- **Your songs** can be sorted into your own folders, such as **Christmas** or **Party**. Press **+ New
  folder** under the list, then pick the folder under **Folder** on a song; its edits and drafts go
  with it. Each folder folds away when you press its name, with **Rename…** and **Delete…** beside it.
- Folders only sort the list: song files stay where they are, so your shows and speakers still find
  them.

## 0.2.188

- Splicing a song into another in the **Music editor** no longer loses its beats, parts and marks. They
  show where the spliced-in song lands (its marks faintly, with a dashed line), and **Make song file**
  keeps them in the new file along with the song you opened, rather than detecting it all afresh.
  Only a spliced-in song that hasn't been detected yet means the new file is detected again.

## 0.2.187

- **Your songs** (in **Library → Songs** and the **Music editor**) groups each song with what was made
  from it. Each song you added is one card marked **Original**; inside it, under **Edits of this song**:
  - **✂ Edit · song file** (purple): a song file made in the Music editor, with **Edit draft** to reopen
    the draft it came from. Edits made before drafts (named "… (edit)") are found by their name.
  - **✎ Draft · no file yet** (amber): a draft that hasn't made a song file, so shows can't use it yet.
- An edit is no longer listed twice (once as a song, once under its draft).
- **All**, **Originals**, **Edits** and **Drafts** beside **Find** show just those.

## 0.2.186

- On the **Public page** tab, the small picture under **Picture at the top** now changes when you choose
  a new picture. It used to keep showing the old one, although visitors and the preview already got
  the new one.

## 0.2.185

- Every on/off setting is now a switch that slides across (blue when on), instead of a tick box: in
  the editor (**Lights**, **Loop**, **Snap**), windows, **Setup**, playlists and the **Public page**.
- Days of the week, in a playlist's schedule and the public page's **Opening hours**, are pill
  buttons with a ✓ that fill in when picked.
- The user guide now says "turn on" and "turn off" to match.

## 0.2.184

- **Import show…** now has **▶ Preview on your house** on its **Match your lights** step. It plays the
  show on your house photo with the pairings you've picked, and your song in this browser, so you can
  try different pairings before you import. Nothing is sent to your lights.

## 0.2.183

- Share shows. **Share**, on each show in **Your shows** and **Library → Shows**, downloads the show as a
  small `.halidayshow` file to send to anyone with HA-liday Show. It holds the effects and a short
  description of each light, but not the song, your house photo or your settings.
- **Import show…**, beside **+ New show**, makes a new show from one of those files. First pick your copy
  of the song (the closest name is picked for you, and a ⚠ says if its length is different). Then match
  your lights: each of theirs is paired with the most similar of yours, with the reason shown, and you
  can change any pairing, match parts, let two share one of your lights, or leave one out.

## 0.2.182

- **Library → Palettes** and **Library → Presets** are now lists like **Your shows**, with **Edit…**,
  **Duplicate** and **Delete…** on each.
- **Edit…** opens a window. For a palette: its name and colours, which you can reorder with **↑**. For a
  preset: the same settings and live preview as before. **Save** keeps the changes, and **Cancel**
  leaves things as they were, so nothing changes by accident.
- **+ New palette**, **Copy…** on a built-in palette, and **+ New preset** open the same window, and
  nothing is added until you press **Add palette** or **Add preset**.

## 0.2.181

- In the **Library** side menu, the group holding **Songs**, **Palettes** and **Presets** is now called
  **Ingredients**, so it isn't mixed up with a playlist's **Building blocks** (Pause, Colour, Off and
  Effect).

## 0.2.180

- The user guide is checked against everything released lately. It now counts the tabs along the top
  correctly (five, and **Public page** once it's on), says where drafts of a song you've archived or
  deleted are listed (at the end of **Your songs**), explains which beats a song file made from a draft
  keeps, and lists more of what each browser remembers.
- The **Claude API key** setting on the **Configuration** tab now says it's used for all the AI
  features, not just **Describe it**.

## 0.2.179

- The user guide now explains, step by step, how to reach the public page from the street (under
  **The public page → Reaching the page from outside your home**): **Cloudflare Tunnel**, **Tailscale
  Funnel**, your own reverse proxy, or Wi-Fi only, and why Home Assistant Cloud can't be used.
- **Keeping it safe** now explains why a plain port forward on your router isn't enough: phones only
  share their location with secure (https) pages, which a tunnel or proxy gives you.

## 0.2.178

- **Nearby only** is now stricter about who counts as being on your home Wi-Fi (and so isn't asked
  where they are). Only phones on your home network count. Visitors reaching the page through any
  tunnel or proxy are always checked, including ones like Tailscale Funnel that don't say where a
  visitor came from. Cloudflare Tunnel was already covered.

## 0.2.177

- The public page is harder to misuse. From a security review:
  - **Someone guessing at the code can no longer lock real visitors out.** Before, a couple of wrong
    guesses a second used up everyone's limit and real visitors were told "Lots of people are asking".
  - **Each visitor's phone has its own limit** on how often it can ask, so one person or a script
    can't flood the page and slow your lights down.
  - **Your house photo or own picture reaches visitors without its hidden details**, such as the exact
    spot it was taken, the phone and the time, or the extra picture or short video some phones hide in
    a photo. A phone photo still shows the right way up. Your own copy is unchanged.
- The user guide has a new **Keeping it safe** section under **The public page**, including why a
  tunnel or proxy is better than forwarding the port on your router.

## 0.2.176

- The **Public page** settings are tidier and easier to scan:
  - Every setting has its name above it and its explanation under it, and short ones sit side by
    side.
  - **How the page looks** is split into **Words**, **Picture at the top**, **Colours and style** and
    **Link at the bottom**.
  - **Opening hours** now reads **Opens** and **Closes**, and the days are buttons you press on and off.
  - The visitors' link sits in a box with **Copy** and **New code…**, with **Message on the sign** and
    **Print sign…** under it, and warnings (such as no home location) stand out on an orange tint.
  - The picture choice is one row of three, and a choice you can't pick yet (no house photo) is faded.

## 0.2.175

- The public page now fits phones properly. With **Falling snow** on, the page was shrunk to a small
  column with tiny text on many phones; it now fills the screen at a normal size.

## 0.2.174

- New **Print sign…** on the **Public page** tab, under **Who can start shows**. It opens an A4 sign
  in a new tab with your title, "Scan to start a light show", a big QR code with your visitors'
  link, your opening hours and a **Message on the sign** of your own. Press **Print sign**.
- **Download QR code** on the sign gives you the code as a picture to use elsewhere.
- Check your phone's camera reads the code before you put the sign up. After **New code…**, print a
  new sign: the old code stops working.

## 0.2.173

- New **Opening hours** card on the **Public page** tab. Tick **Only open at set times**, then pick
  **From** (a time, or sunset plus or minus some minutes), **until** and the days. Underneath, it
  says whether the page is open now or when it next opens.
- Outside those hours, visitors see when to come back, such as "Shows start at 5pm. Come back then!"
  or "Shows start tomorrow at 4:32pm". The shows are still listed, with no **▶ Start** buttons, and
  their phones aren't asked for their location until it opens.
- Anyone already waiting in the queue at closing time still gets their show.

## 0.2.172

- The user guide's public page section now follows the **Public page** tab part by part, so it's
  easier to find what you need. **Your data** and **Where things are stored** now mention the public
  page's own picture.
- The app's **Info** tab in Home Assistant now mentions the public page.

## 0.2.171

- More ways to style the public page, under **How the page looks** on the **Public page** tab:
  - **Your own colours** (under **Colours**): pick **Background**, **Cards**, **Text**, **Headings** and
    **Buttons**. Small print and borders are mixed from your text and background, and button words
    are black or white, whichever reads better. A check under the colours tells you if anything is
    hard to read.
  - **Spacing**: **Compact**, **Normal** or **Roomy**.
  - **Corners**: **Square**, **Soft** or **Round**.
  - **Text size**: **Small**, **Normal** or **Large**.
  - **Card borders**: on or off.
- The preview shows each change straight away.

## 0.2.170

- Playlists have **Building blocks** to go between shows, in place of the one **Pause between shows**
  setting. In the Playlist editor, drag them into **Running order** like a show, as many as you like,
  each with its own length:
  - **Pause**: your lights as they normally are.
  - **Colour**: every light one colour, which you pick.
  - **Off**: every light dark.
  - **Effect**: an effect such as **Twinkle** or **Rainbow** on every light, with a **Style** and
    **Colours** from your palettes.
- Your playlists keep playing as before: each one's pause is now a **Pause** block after each show.
- The coloured bar shows the blocks too, and the line at the top says which block is playing.

## 0.2.169

- The **Public page** tab now has a **Preview** beside the settings, phone-sized, showing the page as
  visitors with your code see it. It catches up as soon as you change something, so you can try
  colours, words and pictures and see them straight away. Its buttons don't start anything. On a
  narrower screen it sits below the settings.
- The **Nearby only** hint now says phones are asked for their location when the page opens.

## 0.2.168

- New **How the page looks** card on the **Public page** tab, so the visitors' page can be yours:
  - **Title** and **Welcome**: your own name for the page and a line or two underneath.
  - **Picture at the top**: none, your house photo, or a picture of your own (**Choose picture…**).
  - **Colours**: **Plain**, **Classic Christmas**, **Frosty** or **Halloween**, each with
    **Light**, **Dark** or **Follow the phone**. Every one is easy to read.
  - **Falling snow**, left out for anyone whose phone is set to reduce motion.
  - **Link at the bottom**, such as a charity or donation page, with your own words.
- **Open the page** on the card opens your visitors' page to see how it looks.
- The title, words and picture only show to people with your code. Without it, visitors just see
  your colours and "Scan the code on the sign".

## 0.2.167

- In the **Music editor** you can now change one cut without undoing the rest. Click a cut's **✂**: as
  well as playing the join, a panel under the waveform says what was cut there. **Adjust cut** brings
  that part back and selects it, so you can drag its edges and press **Cut selection** again. **Put
  back** undoes just that cut. Handy when you open a draft and want to tweak an earlier cut.

## 0.2.166

- With **Nearby only** on, the public page now checks where the phone is as soon as it opens.
  **▶ Start** buttons only appear for phones by the lights. Anyone further away sees "You're too far
  away to start a show. Come and see the lights!", and can still see what's on and what's coming soon.
- A phone that won't share its location is told how to allow it, with **Try again**. The page keeps
  checking while it's open, so someone walking up to the lights gets the buttons once they're close.

## 0.2.165

- Playlists have their own editor: a new **Playlist** tab under **Editors**, next to **Show** and
  **Music**. Like those, it starts on a list, **Your playlists** (also under **Library → Playlists**),
  with **Open**, **▶ Play** and **Delete** for each.
- Open a playlist and drag shows from **Your shows** into **Running order**, drag them up and down to
  change the order, or drag one back out to take it out. **+**, **↑**, **↓** and **✕** still work too.
  On a phone, drag by the dots at the left of a card.
- A coloured bar shows one time through the playlist, each show as long as it plays, and it says how
  long that takes. The show that's playing is outlined.
- The schedule, sunset place and Show player link are under **When it plays** in the editor.

## 0.2.164

- **Suggest cuts** in the **Music editor** asks the AI (if you've set one up) which option works best
  musically. The options appear straight away so you can listen meanwhile; when it answers, its choice
  is marked **AI's pick** and each option gets a short reason, such as "Drops the repeated second
  verse; keeps the 1:12 crash". The options stay where they are. It uses the song's name, your section names and notes and your
  marks, so it avoids cutting moments you've marked. Without an AI, nothing changes.

## 0.2.163

- On the **Public page** tab, **+ Add** no longer offers a playlist whose shows are all archived (or
  not saved yet), since visitors would never see it. One that's already on the list says so.

## 0.2.162

- The public page has more room around its headings, so **Coming soon** no longer sits right on top of
  the shows under it.

## 0.2.161

- The public page now needs a code. Visitors open a link with your code in it (the one your QR code
  will hold); without it, the page just says to scan the sign. Find the **Visitors' link** on the
  **Public page** tab under **Who can start shows**, with **Copy**, and **New code…** if it's been
  shared where it shouldn't be. **After updating, your old link stops working: use the new one.**
- New **Public address** setting: the web address your tunnel gives the page, such as
  `https://lights.yourdomain.com`, so the link is the one visitors will use.
- New **Nearby only within 100 m** (on to start with): phones reaching the page through the
  internet must be by your house to start a show. They're asked to share their location when they
  press **▶ Start**; it's only used for the check and isn't kept. Phones on your home Wi-Fi aren't
  asked. It measures from your home location in Home Assistant.

## 0.2.160

- **Make song file** again: the window that asks whether to **Replace it** now also lists any other
  drafts that splice that file in, since they'll play the new version too.
- If a change to a draft can't be kept, you're told even when you've already moved on to another song,
  and it's tried again with your next change. Closing the page asks first while one is still waiting.
- **Rename…** on a draft in **Your songs** changes only its name, so it can't undo an edit made in
  another tab meanwhile.

## 0.2.159

- The **Library** side menu is grouped: **Shows** (your shows and **Playlists**, now next to each
  other) and **Building blocks** (**Songs**, **Palettes** and **Presets**). On a phone a thin line
  separates the groups.

## 0.2.158

- HA-liday Show now opens on **Library**, with your shows, rather than the Show editor (which opened on
  the same list anyway).
- The tabs along the top are reordered and grouped: **Library**, then the two editors together under
  **Editors** (now labelled **Show** and **Music**), then **Setup**, with a thin line between the
  groups.

## 0.2.157

- The **Music editor** keeps your edits as **drafts**, so you can stop and come back to them, or tweak a
  cut later. Your first change to a song starts a draft (name it under **Draft** at the top), and it's
  kept a moment after every change, even if you close the page or switch to your phone.
- **Your songs** lists each song's drafts under it, with **Open**, **Rename…** and **Delete…**, and a
  **Draft** badge until you've made a song file from it. A song can have several, such as a "Short
  version" and a "Party mix".
- **Save as new file** is now **Make song file**. It writes the draft as a new song file, as before, but
  the draft stays open to keep changing. Making it again asks whether to **Replace it** (and lists the
  shows that use it) or **Make a new file**.
- The song you opened is never changed. Songs you edited before this are ordinary songs: **Edit** starts
  a draft from them.

## 0.2.156

- The public page has its own **Public page** tab along the top. It appears once you tick **Let
  visitors start shows** under **Setup → Settings**. The shows and playlists you'd already ticked are
  on it, available all year.
- Add shows and playlists with **+ Add**, and take them off with **Remove**.
- Each can have dates: tick **Only from** and pick the first and last day (say 1 Dec until 6 Jan).
  They come round every year. Outside them, visitors see it greyed out under **Coming soon** with the
  day it starts, and when nothing can be picked yet, the page says "Coming soon on 1 December".
- Archived shows are never offered to visitors, on their own or inside a playlist.
- The queue, **Requests per phone** and **Queue length** have moved to the new tab.

## 0.2.155

- In the **Music editor** you can now add, name, recolour and move **marks** straight after a cut, without
  saving first. **⚑ Add mark** no longer greys out. Marks you add while editing are also kept on the song
  you opened, and carried over when you **Save as new file**. A part spliced in from another song is the
  one place you can't mark until you've saved.

## 0.2.154

- New: **marks**. In the **Music editor**, press **⚑ Add mark** (or **M**, even while the song plays) to
  flag a moment, such as a big hit or the bells coming in. Click a flag to give it a **Name** and
  **Colour**, move it or delete it, and drag it to move it.
- Marks are kept with the song, so every show using it gets them: in the **Show editor** they show as
  coloured flags on the **Beats** lane, with a line down through the lights, and clips snap to them.
- **Detect** leaves your marks alone, and they follow your cuts and are kept when you **Save as new file**.

## 0.2.153

- New: a **Public page**, so people passing by can start a show from their phone. Turn it on under
  **Setup → Settings → Public page** with **Let visitors start shows**, and tick the shows and playlists
  they can pick.
- Visitors see your ticked shows and playlists, each with a **▶ Start** button. If nothing's on, theirs
  starts straight away. If something is, they're told where they are in the queue and roughly how long
  it'll be ("You're next, starting in about 2 minutes").
- During one of your playlists, a visitor's pick plays after the show that's on, then your playlist
  carries on. A scheduled playlist that's due to start waits for a visitor's show to finish. A playlist
  a visitor picks plays through once.
- Each phone can have one show waiting, and up to 5 can wait in all. Change both with **Requests per
  phone** and **Queue length**. **Clear the queue** empties it, and so does pressing **■ Stop**.
- The music plays on the show's speaker, the same as your scheduled shows.
- For now, try it on your home Wi-Fi: the card shows the address to open on your phone. Getting it onto
  the internet for a QR code outside, opening hours and a printable sign come in the next releases.
## 0.2.152

- The user guide, the app's page in the app store and the README now cover everything added lately:
  the **Library** tab's pages (Shows, Songs, Palettes, Presets, Playlists), playlists with schedules
  and sunset starts, the Show player for shows with no speaker, how **Generate** builds up, what an
  export includes, and the on-screen names of a few settings. Nothing in the app itself has changed.

## 0.2.151

- The user guide's **Suggest cuts** section is rewritten as step-by-step instructions, with what the
  options mean and how it picks them. It's now in the **4. Build a show** contents, and **Editing a
  song** points to it.

## 0.2.150

- **Suggest cuts** in the **Music editor** now opens in its own window, so you don't have to go back and
  forth between the section panel and the **Edit** card. Press **✂ Shorten…** on a section (it opens set
  to that section) or **✂ Suggest cuts…** in the **Edit** card. Step 1 is what to shorten and how long
  you'd like it; step 2 lists the options to hear and **Use**. **← Back** tries another length.

## 0.2.149

- Going back to **Your shows** (with **← All shows** or your browser's **Back**) now stops the show if
  it was playing. The song used to carry on in the background with nothing on screen to stop it.

## 0.2.148

- New in the **Music editor**: **Suggest cuts**, in the **Edit** card. Pick **the whole song** or one
  section under **Shorten**, type how long you'd like it **to about** (such as 1:30 or 20), and press
  **✂ Find cuts**. You get up to three options, each taking out whole bars where the music either side
  of the join matches, so the cut isn't heard. Press a cut's **▶** to hear its join (it's shown in red
  on the waveform), then **Use**. **Undo** takes it back.
- A section you've picked has a **✂ Shorten…** button that sets this up for that section, for when the
  intro, say, goes on too long.
- Suggestions need the song detected first (**Detect**), since they follow its bars.

## 0.2.147

- **✨ Generate**, and **Generate with AI** in **+ New show**, have a new **Longest effect** setting: how
  long one effect may run before the look changes. Pick **2 bars**, **4 bars**, **8 bars** or **Any
  length**; it starts on **4 bars** (about 8 seconds at 120 BPM). Quiet parts used to hold one look
  for 8 bars (16 with **Calm**). **Rules** keep to it, and an effect from the AI that runs longer is cut
  at bar lines into pieces, each in the next colours of your palette.

## 0.2.146

- The **Music editor** is tidier. **File name** and **Save as new file** now sit at the top, beside the
  song's name and **← All songs**, as **Save** does in the Show editor, so they no longer move down the
  page when you open a section. **Unsaved edits** shows next to them until you save.
- Its two **How to…** lists are now one, at the top, and it also holds the tips that used to sit above
  the song and beside the old save button. The **From** and **to** boxes show a dash until you select
  something.

## 0.2.145

- While the AI generates a show (**✨ Generate** with **Made by** set to **AI**, or **+ New show** with
  **Generate with AI**), a **Generating…** window now covers the editor. It shows a spinner, what's
  happening and the time so far, and nothing in the show can change underneath it. Press **Cancel**
  (or Esc, or Back on a phone) to stop waiting and keep the show as it was.

## 0.2.144

- **+ New show** no longer offers **Generate a first draft**. It's now **Start empty** or, with an AI set
  up, **Generate with AI**. Without an AI, the show is made straight after step 1, so there's no
  second step with only one choice. The quick draft made by rules is still **✨ Generate** in the
  editor's **Show** panel.

## 0.2.143

- Your browser's **Back** and **Forward** buttons (and swiping back on a phone) now move between
  HA-liday Show's tabs and pages, in Home Assistant too. Before, **Back** left HA-liday Show
  altogether. From an open show **Back** goes to **Your shows**, and from a song in the Music editor
  to **Your songs**, asking first if you'd lose changes, as **← All shows** and **← All songs** do.
- Without Home Assistant (Docker or Python), reloading the page now keeps you on the tab or page you
  were on.

## 0.2.142

- Songs over 16 MB can be added now. Through Home Assistant they used to fail with "Maximum request
  body size 16777216 exceeded", because Home Assistant won't pass on more than 16 MB at once. A bigger
  song now goes up in pieces, and **Add a song** shows how far it's got. This also fixes saving a long
  edit in the **Music editor**, and choosing or uploading a big song for a show.
- The same limit could stop a long show on lots of bulbs from saving or playing, because its prepared
  light frames passed 16 MB (for example a song over about three minutes across 700 bulbs). Those now
  go in pieces too.
- When a window is open, problems and tips now show inside it, just above its buttons, as well as at
  the top. They used to be hidden behind the window.

## 0.2.141

- **+ Add a song** now asks, in step 2, whether the AI should name the parts: **Detect, then let the AI
  name the parts** is picked to start with when an AI is set up, or choose **Detect only** or **Add it
  as it is**. The top bar tells you when the AI's names and notes have arrived.
- **+ Add a song…** in the **New show** window and in a show's **Choose a song** window (in place of
  **Upload a song…**) opens the same window, so every song you add is detected, and it comes back
  picked.

## 0.2.140

- With an AI set up, the AI now writes your songs' section notes. After **Detect** (in either editor,
  or when you add a song) or **✨ Describe sections**, the simple notes appear straight away, and the
  AI's replace them a little later while you carry on. It can't hear the song, so it works from what was
  measured in each section and the song's name. If it knows the song, it uses what it knows of it.
- It also renames the sections Detect named itself, such as **Part B** to **Verse** or **Bridge**. Names
  you gave and notes you wrote are never changed. Without an AI, the simple notes stay as before.

## 0.2.139

- The editors no longer have drop-downs to switch: the **Show editor** shows the open show's name
  beside **← All shows**, and the **Music editor** the open song's name beside **← All songs**. To
  change show or song, go back to the list, so nothing changes by a slip of the mouse.
- The Music editor's **Upload** button has gone; use **+ Add a song** on **Your songs**, which also
  detects the song. **Another song…** for inserting is still there, with its own **Upload**.

## 0.2.138

- Song sections now get **Notes** written for you. **Detect** writes them for every section, and the
  new **✨ Describe sections** button in the **Music editor** writes them again for the sections as
  they are now. Each note says what that part of the song is like, then how to light it. For example:
  "Quiet, sparse, bass-heavy. Keep it gentle: slow fades or a soft glow on a few lights", or "Loud;
  goes quiet at 1:43. Everything on…; go dark or very dim when it drops".
- These notes steer **Generate** with **AI**, and **Describe it**, as your own notes do. Notes you've
  typed or changed, and names you've given sections, are never replaced. Pressing **Detect** again
  now keeps them too: it used to start the sections afresh.

## 0.2.137

- The **Music editor** now opens on **Your songs** each visit, the same list as **Library → Songs**,
  laid out like **Your shows**. Press **Edit** on a song to open it; **← All songs** goes back. The song
  you last opened has a **Last edited** badge.
- **+ Add a song** (under either list, in place of **Upload a song…**) opens a short window:
  - **Step 1:** choose the file and give it a name. It tells you if a song already has that name, so
    an upload can't replace one by mistake.
  - **Step 2:** **Detect beats and parts now** (picked to start with), or **Add it as it is**. Detected
    songs are ready to use: a show that picks one gets its beats and parts straight away.
- **Open in the Music editor**, in a show's **Choose a song** window, now opens the song you picked.

## 0.2.136

- **+ New show** now opens a short window instead of an empty show straight away:
  - **Step 1:** give it a name and pick a song (or upload one). The name fills in from the song
    until you type your own, and it tells you if another show already has it.
  - **Step 2:** choose how it starts: **Start empty**, **Generate a first draft**, or **Generate with
    AI** (when an AI is set up), with the colours and style underneath.
- The show is saved as soon as you press **Create show** (or **Create and generate**), so it's in **Your shows** straight away.
  **Cancel** leaves everything as it was.

## 0.2.135

- In the **Remove…** window, the line saying where a show or song is used now has the same look as
  the messages at the top right: a green ✓ when nothing uses it ("It isn't in any playlist."), and an
  orange ⚠ when something does ("It's in the playlist Christmas Eve."), so it catches your eye before
  you choose.

## 0.2.134

- Shows and songs can now be archived or deleted. Press **Remove…** on a show (in **Your shows**,
  **Library → Shows**, or **Show settings**, where **Delete show…** is now **Remove show…**) or on a song
  in **Library → Songs**. The window says where it's used, then offers:
  - **Archive**: kept, out of the way, under a folded **Archived** list at the foot of the page, with
    **Restore** to bring it back.
  - **Delete for good…**: removed after you confirm. A copy of your shows and settings is kept under
    **Setup → Settings → Your data** first, but a deleted song file can't be brought back.
- An archived show is skipped by its playlists (they mark it *archived*) and automations can't start it.
  **Restore** puts it back in the same places. Deleting a show for good takes it out of its playlists.
- When a song goes, the shows using it can play **Another song** or **No song for now** (the lights only).
  Restoring the song gives it back to the shows that were left without one.
- Only songs in HA-liday Show's own folder can be archived or deleted, as the rest of your media folder
  may belong to other apps.
- **Export…** now includes archived shows.

## 0.2.133

- Fixed: since 0.2.132, the **Change…** window for a show's song came up with no songs to pick. It
  works again.

## 0.2.132

- New **Library → Songs**: every song in your media folder, with its length, what **Detect** found (or
  "not detected yet") and which shows use it. **Find** narrows the list by name, folder or show.
  **Edit** opens a song in the **Music editor**, and **Upload a song…** adds one.

## 0.2.131

- The **Show editor** now opens on **Your shows**, a list of every show with its song, its length and
  when it last changed. Nothing changes in a show until you press **Open**, so a stray click or key
  can't alter it. The show you were last editing has a **Last edited** badge.
- From the list you can **Duplicate** a show (the copy plays straight away) or **Rename** it in place.
  Each show needs its own name, as automations can start a show by its name. **+ New show** starts a
  fresh one.
- **← All shows**, at the start of the Show panel, takes you back to the list. Switching tabs keeps
  your show open.
- The same list is under **Library → Shows**.

## 0.2.130

- **✨ Generate** now builds a show up the way you would by hand, instead of lighting every light all
  the time. Quiet parts use a few lights and leave the rest dark. As the music builds, more lights
  join every few bars, and the chorus and loudest parts use every light at once. A verse that comes
  back uses the same lights as before, and the parts of a split light go on and off together.
  Every light gets its moment: in a song with no chorus or loud part, the loudest part uses them all.
- It's the new **Build up** box in the Generate window, ticked to start with. Untick it to fill every
  light as before. It works whether **Made by** is **Rules** or **AI**, and the AI is now told to
  design this way for whole shows in **Describe it** too, unless you ask otherwise.

## 0.2.129

- The **Editor** and **Music** tabs are now called **Show editor** and **Music editor**, so it's clear
  which one makes shows and which one edits songs. Nothing else about them has changed.

## 0.2.128

- Nudges such as "Choose a song first" or "Give each palette its own name" now show in orange and fade
  by themselves, instead of sticking in red as if something had failed. Red that stays is kept for
  real failures.
- A red failure now goes away by itself once the same thing works: a song that loads clears "Couldn't
  load the song", and a palette, preset, playlist, lights or show save that works clears its failed
  save.
- Screen readers announce failures straight away, and say they can be pressed to dismiss.

## 0.2.127

- Saving is easier to notice. When a show, your lights, palettes, presets, playlists or the house
  photo save, the top right lights up green with a ✓ for a few seconds, then settles to a small
  **✓ Saved · 08:14**, so you can always check when something last saved.
- When a save fails, or something else goes wrong, the message now shows in red with a ⚠ and stays
  until you press it, instead of being easy to miss.

## 0.2.126

- New volume slider (🔊) next to the clock in the **Playback** panel and on the **Music** tab. It sets
  how loud the song plays in your browser while you edit, and both tabs share the same level. Your
  browser remembers it. Speakers, the lights and your shows aren't affected. The slider is hidden
  while the song plays on a speaker.

## 0.2.125

- New **Show player**, for music without a speaker. When a playlist, its schedule or an automation
  starts a show that has no **Show speaker**, the song can now play in a browser instead. Open the
  **Show player** link on **Library → Playlists** on a computer connected to your speakers, press
  **▶ Start the Show player** and leave it open. The lights follow the music. Without Home Assistant,
  this is how scheduled shows get their music.
- Shows you play from the editor or on a speaker don't play in the Show player, so you never hear a
  song twice. It has its own **Light offset**, if the lights and music need lining up.

## 0.2.124

- Playlists can now start at sunset. Under **Play on a schedule**, change **From** to **sunset**. You
  can start up to 3 hours before or after it, such as 15 **minutes after**. The start time moves
  with the sunset through the year. An end time in the morning, such as 01:00, means the next
  morning. If the sun sets after the end time on some evenings (21:00 in midsummer, say), it doesn't
  play on those evenings, and the page warns you.
- Sunset times use Home Assistant's location. Without Home Assistant, a box appears above your
  playlists for your latitude and longitude; you can copy them from Google Maps. The page shows
  today's sunset next to HA-liday Show's clock.

## 0.2.123

- Playlists can now play on a schedule. On **Library → Playlists**, tick **Play on a schedule**, then
  set the times (such as 17:00 to 22:00), the days, and if you like, the dates (such as 25 Oct to
  31 Oct, every year). The playlist starts by itself at the start time. At the end time it finishes
  the show that's on, then stops. Under each schedule it says when it next starts.
- If you press **■ Stop** during the scheduled time, it stays off until its next start. Turning a
  schedule on during its time starts it straight away, and changing the times while it plays just
  moves when it stops. If two playlists' times overlap, they take turns in list order.
- The page shows HA-liday Show's clock, so you can check it's on your time. With Docker, set `TZ` in
  `docker-compose.yml` to your time zone.

## 0.2.122

- New **Library → Playlists**: play several shows back to back. Press **New playlist**, add your
  shows with **Add a show…** and put them in order with **↑** and **↓**. Set the **Pause between
  shows**, then press **▶ Play**. The shows play one after another and start again from the top until
  you press **■ Stop**. It keeps going with the page closed, and each show plays on its own show
  speaker.
- Automations can start a playlist too: send `{action: play, playlist: Halloween night}` the same way
  you start a show.

## 0.2.121

- **Preview cut** on the **Music** tab now moves the red playhead as it plays: it runs up to your
  selection, jumps over it as the cut would, and carries on. When it finishes, the playhead waits at
  the start of the selection, so you can preview again or cut.

## 0.2.120

The **Music** tab, tidied up after a review:

- Each join in an edited song now has a **✂** at the top of the waveform. Click it to hear a few seconds
  either side of the join. The join line is clearer too.
- Zoomed out, the beat lines thin out to every bar, then every 2nd or 4th bar, so you can see the music
  again, especially on a phone. Zoom in to see every beat.
- With no song chosen, the buttons and boxes are greyed out instead of looking ready to press.
- You can work the waveform from the keyboard: Tab to it, then **←** and **→** move a beat at a time,
  and Shift selects as you go. Screen readers hear where the playhead is.
- **From** and **to** now say they're in seconds.
- Pointing at a greyed-out **Detect** after an edit says why: save the edit first.
- The **Beats and sections** help sits under **How to…**, and the save hint says "your songs folder"
  rather than a folder path.
- The "unsaved changes" question when you close the page now also appears in older Safari and the
  Home Assistant app on iPhone.

## 0.2.119

- **Library → Palettes** can now make palettes with the AI, like **Presets** can. Describe some
  colours, such as "frosty winter night" or "tropical sunset", and press **✨ Make palettes**: you get up to
  three ideas, each shown as a colour bar. **Keep** adds one to your palettes, where you can rename it
  and change its colours as usual. It needs an AI set up, as for **Describe it**.

## 0.2.118

- House lane effects now get the same **⚠ Too fast** warning as a light's own effects. A sweep, wipe
  or wave across the house is checked on each of your slow lights (**Per bulb**, **App segments**,
  **Whole light only** and Home Assistant lights), and the warning names the ones it would look
  steppy on, such as **Pillars · Left**. The clip gets the orange corner on the timeline as well.
  Nothing in your shows changes; they're only marked.

## 0.2.117

- The long instructions in **Selection**, at the top of **Music** and under **Settings → Layout** are
  now one short line, with the rest under **How to…**. Press it to open or close it; it stays the way
  you left it.
- On a phone, **Preview** and **House** now start folded, so the timeline is near the top of the
  editor. Open them with **▸** as before. Once you fold or unfold a panel yourself, your choice is kept.
- **⚙ Settings…** in the **Show** panel is now **⚙ Show settings…**, so it isn't mixed up with
  **Setup → Settings**. It opens the same window as before.

## 0.2.116

- When a song won't load, the message now says why and what to do: the file has gone from your songs
  folder (pick it again under **Song**), this browser can't play it (try an MP3 or WAV), or HA-liday
  Show didn't answer. It used to show the browser's own wording.
- **✨ Create** in **Describe it**, and its twin for presets in **Library**, are greyed out until an AI
  is set up, so they no longer look ready to press. Any button you can't press right now looks greyed
  out too.
- Under **Setup → Devices**, a planned light now shows a greyed-out **Test** button instead of
  **Planned**. Point at it to see what to add under **Edit** so you can test it.
- Short clips on the timeline no longer have their names running into the next clip. A name that
  doesn't fit ends in "…".
- Moving around with the keyboard now shows a clear blue ring on whatever you're on.

## 0.2.115

- Home Assistant now calls add-ons **apps**, so the guide, the README and HA-liday Show's own messages
  say **app** too. For example, your Claude API key goes in **Settings → Apps → HA-liday Show →
  Configuration**. Nothing about how it works has changed.
- The install button on GitHub now opens **HA-liday Show** straight in your Home Assistant, offering to
  add the repository first. The old **Add repository** button didn't always work on newer Home
  Assistant versions.
- The automation examples now use the `hassio.app_stdin` action, with `app:` where it used to say
  `addon:`. Automations you already have with `hassio.addon_stdin` keep working, so you don't need to
  change them.

## 0.2.114

- On a phone, the **Editor** and **Music** pages no longer slide sideways: the song picker in
  **Playback** and the **File name** box now fit the screen.
- Red, green and orange words are easier to read, in both light and dark: the **works** and
  **limited** badges, warnings, error messages, and buttons such as **Delete** and **Start afresh…**.
  Grey hints are a touch darker too.
- The small buttons are bigger and easier to hit: the ▾ and ⋯ on each panel, the timeline's − and +,
  and the ↑ ↓ arrows under **Setup → Devices**. They're bigger again on a touch screen.
- Screen readers now name every box: the **Describe it** box, each palette's name and colours in
  **Library**, and each speaker's delay under **Setup → Speakers**. The ▾ and ⋯ panel buttons say
  which panel they belong to.

## 0.2.113

- HA-liday Show has moved on GitHub, to **github.com/gdeboos/ha-liday-show**. You don't need to change
  anything in your own Home Assistant: the old address still works and sends you to the new one, so
  updates keep arriving as normal.
- If you run it with Docker, the image is now `ghcr.io/gdeboos/ha-liday-show`. Change the `image:` line
  in your `docker-compose.yml` to that to keep getting updates. pipx installs need no change.

## 0.2.112

- New **Your data** under **Setup → Settings**. **Export…** downloads one file with your lights, shows,
  palettes, presets, settings and house photo. **Import…** puts a file like that back, replacing what's
  there. Your songs stay in your songs folder either way.
- **Start afresh…** clears it all, so the add-on is like new and the setup guide opens. It also resets
  this browser's layout and choices, such as **Show the Labs tab**. Your songs are kept.
- Before an import or a fresh start, a copy of what you had is kept and listed under **Your data**
  (the newest five), with **Put back** and **Download**. So you can try the setup guide and then get
  everything back.

## 0.2.111

- A new **setup guide** opens the first time you use the add-on. In one window it walks you through
  adding your lights, checking each one with **Test** or **Find**, picking a speaker, choosing the sample
  house or your own photo, and making your first show from a song with **✨ Generate my show** (or
  **Start with a blank show**).
- Its first page offers **Try the demo** as well as **Set up my lights**, while you have no lights yet.
- Every step can be skipped, and **← Back** goes back a step. To run it again, press **Run the setup
  guide** under **Setup → Settings**.
- The first speaker you add in the guide becomes the **Default show speaker**, if you haven't picked one.

## 0.2.110

- New **Try the demo**, for trying the add-on before your lights are up, or with no lights at all. On a
  fresh install, press it under **Setup → Devices** or **Setup → Settings → Demo**. It adds seven planned
  lights already placed on the sample house, a sample song, and **Demo show** in Christmas colours,
  ready for **▶ Play**. Nothing is sent to real lights.
- The sample song is a music-box *Jingle Bells*, made for the add-on and free to use in your own shows.
- **Remove the demo** under **Setup → Settings → Demo** takes away the demo's lights and **Demo show**,
  and keeps your own shows.

## 0.2.109

- Until you upload a photo, **Setup → House** and the editor's **House** panel now show a drawn sample
  house instead of nothing, so you can try the House view and the **House** lane straight away.
- Press **Put my lights on it** on **Setup → House** to put your lights on the sample house's roofline,
  eaves, porch, windows, tree, garage and path. A light named after where it is, like *Porch* or
  *Icicles*, goes there.
- When you upload your own photo, you're asked whether to clear the lights on the sample house so you
  can trace them on your photo. **Remove photo** takes you back to the sample house.

## 0.2.108

- Fixed: a Home Assistant switch with **Brightness %** below about 50 never turned on in a show.
  Switches now ignore **Brightness %**, as a plug can't dim.
- In the editor a Home Assistant switch now shows as plain on or off, the way it really works, and a
  clip is marked if it would leave the switch off the whole time, or keep it on so its colours are
  lost.
- All your Home Assistant lights and switches now share about 10 changes a second between them, which
  is what a Hue bridge or a Zigbee network keeps up with. With lots of them, each changes a little less
  often instead of all of them falling behind.
- Home Assistant lights join in sooner at the start of a show.
- The warning on a Home Assistant light now talks about it showing one colour at a time, rather than
  being "too short".

## 0.2.107

- Icons now sit beside the tabs along the top (**Editor**, **Music**, **Library**, **Setup**), the pages in
  the side menu (**Devices**, **Speakers**, **House**, **Settings**, **Labs**, **Palettes**, **Presets**) and
  the section headings on those pages, such as **Timing**, **Automations**, **Layout** and **AI**, so
  you can find your way at a glance.

## 0.2.106

- The **Packet lab** and **Listen for Govee traffic** have moved out of **Setup → Settings** into their own
  **Labs** tab under **Setup**, so Settings is shorter.
- **Labs** is hidden until you want it: tick **Show the Labs tab** under **Setup → Settings →
  Experimental**. It's remembered in this browser, so turn it on once on each computer or phone you use.

## 0.2.105

- **Setup → Devices** is now one tidy line per light: its name, IP, model, and a small bar of its
  segments with each part in its colour, plus how many segments and parts it has. Hover the bar to see
  each part's segments.
- Press a light's line (or **Edit**) to open its window, with all its settings and its parts in one
  place. **Find**, **Test** and **Remove light** are in there too, and changes save as you make them.
- **Test** is still on each line, so you can check a light without opening it.
- On a phone the list drops the IP and model so it fits, and tapping a line opens the light.

## 0.2.104

- **Find** (next to **Segments** under **Setup → Devices**) now opens its questions in a window in front
  of you. Before, they appeared at the top of the page, so with a few lights it looked as if **Find**
  did nothing.
- The window shows how far through you are, and says what it found at the end. If the light can't be
  reached, it says so there too. **Cancel**, **✕** or Esc stops it and lets the light go.

## 0.2.103

- The documentation now covers every kind of light, not just Govee. **Requirements** lists them all, and
  the **Devices** section has the Govee-only steps (setting the segment count, picking a **Protocol**)
  under their own **Govee lights** heading, next to the sections for WLED, pixel controllers, Home
  Assistant lights and Twinkly.
- **Troubleshooting** has new rows for WLED strips, pixel controllers, Home Assistant lights and Twinkly.
- The **Packet lab** only offers Govee lights, since it speaks Govee's language.
- The add-on's description in the Add-on Store now lists the kinds of light it drives.

## 0.2.102

- Adding a speaker now happens in its own window, like adding a light: press **+ Add a speaker** under
  **Setup → Speakers**, then **Test and add** next to the one you want. The long list of every media
  player in Home Assistant no longer fills the page.
- With lots of media players, type in **Find a speaker** at the top of the window to narrow the list.
- A speaker you add stays in the window with a green tick, so you can see it worked before pressing
  **Done**. If the test fails, the reason shows next to **Try again**.

## 0.2.101

- **Scan network** now finds WLED strips too: in **+ Add a light**, pick **WLED strip** and press **Scan
  network**, then **Add** the ones it finds. Typing the IP still works.
- The kinds of light in **+ Add a light** have icons, so they're quicker to tell apart.
- Planning a light that hasn't arrived is now its own choice, **Plan a light**, under **Not arrived
  yet?**, apart from the lights you already have.

## 0.2.100

- Adding a light is now one button: **+ Add a light** under **Setup → Devices** opens a short
  step-by-step window. Pick what you're adding (Govee, WLED, a pixel controller, a Home Assistant light or
  switch, Twinkly, or a light that hasn't arrived), fill in just what that kind needs, and press **Add**.
  Each step tells you what to do, so the long notes above the list of lights have gone.
- When it's added you can go straight on to **Add another**. If something's wrong, like a mistyped IP,
  the window says so and stays open.
- **Scan network** for Govee lights is now inside the window, under **Govee light**.

## 0.2.99

- **Twinkly** lights, experimental: under **Setup → Devices**, pick **Twinkly (experimental)** next to
  **Add by IP** and type the light's IP. Its name and number of LEDs are filled in for you, and you can
  split it into parts like any other light. It uses Twinkly's own realtime mode, which Twinkly doesn't
  officially support and which hasn't been tried on a real Twinkly yet, so press **Test** first.
- When a show or test ends, the Twinkly goes back to what it was playing.

## 0.2.98

- Any **light or switch in Home Assistant** can now be in your shows: Zigbee and Hue bulbs, LIFX, or a
  smart plug for an inflatable or a lit-up prop. Under **Setup → Devices**, pick **Home Assistant light or
  switch** next to **Add by IP**, pick it from the list and press **Add**.
- A light takes the show's colour up to 4 times a second, so fades, colour changes and pulses look
  best. A switch turns on while the show is bright there and changes at most once a second, to spare the
  plug and the prop; it suits beats in slower songs and changes between sections. Effects that are too
  fast for one are marked on the timeline.
- When the show or a test ends, each light and switch goes back to how it was before.

## 0.2.97

- The logo in the **Add-on Store** now shows the same Christmas tree as the add-on's icon.

## 0.2.96

- Nothing changes inside Home Assistant.
- The documentation now mentions, under **Requirements**, that you can run HA-liday Show without
  Home Assistant add-ons, and the front page explains the three ways to install it.

## 0.2.95

- A new look: **HA-liday Show** has its own icon and logo in the **Add-on Store**, and the icon also
  appears next to the name at the top of the editor and on its browser tab.

## 0.2.94

- Nothing changes inside Home Assistant.
- You can now install HA-liday Show with Python on a Mac, a Linux PC or a Raspberry Pi, with no Docker
  and no Home Assistant add-ons. See **Running without Home Assistant → With Python** in the
  documentation.

## 0.2.93

- Nothing changes inside Home Assistant.
- You can now run HA-liday Show with Docker on a NAS, a Raspberry Pi or a Linux PC, without Home
  Assistant add-ons. See **Running without Home Assistant → With Docker** in the documentation.

## 0.2.92

- Pixel controllers that speak **E1.31** (also called sACN) now work: most Falcon and Kulp controllers, and
  anything set up for xLights. Under **Setup → Devices**, pick **Pixel controller (E1.31)** next to
  **Add by IP**, type its IP and how many **LEDs** the string has, and press **Add by IP**.
- Each light has a **universe** and **channel** in its row, so it matches how the controller is set up.
  Add the same IP again for the next string and it starts just after the last one. Lights can share a
  universe without blanking each other.
- When a show or test stops, the controller is told straight away, so it goes back to what it was doing
  without waiting.
- You can plan one before it arrives: type **E1.31** as the model next to **Add planned light**.

## 0.2.91

- Nothing changes inside Home Assistant. This is groundwork for running HA-liday Show on its own, on a
  computer or NAS without Home Assistant add-ons.
- Run that way, you can open the editor from other devices once you set a password. Your browser asks
  for it the first time; any user name works.
- It can still use your Home Assistant speakers, AI and MQTT entities if you tell it where they are. See
  **Running without Home Assistant** in the documentation.

## 0.2.90

- **Pixel controllers** now work too: Falcon Player, ESPixelStick, ESPHome, Tasmota, home-made ESP32
  strings and anything else that takes DDP. Under **Setup → Devices**, pick **Pixel controller (DDP)**
  next to **Add by IP**, type its IP and how many **LEDs** the string has, and press **Add by IP**.
- One controller can drive several lights. Add the same IP again and the new light starts just after the
  last one; you can change where each starts with **first LED** in its row. If two lights on one
  controller share LEDs, the row says so.
- You can plan one before it arrives: type **DDP** as the model next to **Add planned light**.

## 0.2.89

- When the add-on starts, any of your saved lights from before WLED support are marked as Govee lights,
  so every light says what kind it is. Nothing else about them changes, and you don't need to do anything.

## 0.2.88

- **WLED strips** now work alongside your Govee lights. Under **Setup → Devices**, pick **WLED** next to
  **Add by IP** and type the strip's IP: its name and number of LEDs are filled in for you, and each
  LED is its own segment. Shows, tests, live previews and the House view all work as they do for Govee.
- A WLED strip can be split into **parts** like any other light. If you've already set up segments in
  WLED, they become its parts when you add it, with their names. Press **Use WLED segments** under the
  strip to bring them in again after changing them in WLED; clips on a part stay with it.
- You can plan a WLED strip before it arrives: type **WLED** as the model next to **Add planned light**
  and set **Segments** to its number of LEDs.

## 0.2.87

- The add-on is now called **HA-liday Show**, ready for lights other than Govee. Home Assistant sees
  it as a new add-on, so install **HA-liday Show** and start it: it copies your shows, lights,
  palettes, presets, settings, house photo and songs across from **Govee Light Show** the first time.
  The **Documentation** tab's **Moving from Govee Light Show** section has the steps, including the
  few things to set again (your Claude API key, **Show in sidebar**, and MQTT automations).
- The sidebar entry is now **HA-liday Show**.

## 0.2.86

- The model list under **Setup → Devices** now comes from Govee's own list of lights with LAN Control,
  so it has over 100 newer lights, such as the Permanent Outdoor Lights 2 Pro and Prism, the Curtain
  Lights Pro and the Christmas Sparkle String Lights. Point at a model's **? untested** badge to see
  whether Govee lists it as having LAN Control, which the add-on needs.

## 0.2.85

- The four sweeps in **Setup → Settings → Packet lab** now work over the right number of bulbs on their
  own for lights whose realtime window is known (44 on the Christmas String Lights 2), even when
  **Segments** shows the whole light. Before, picking such a light set **Segments** to 300 and the sweeps
  lit nothing.

## 0.2.84

- Two more experiments in **Setup → Settings → Packet lab** for lights whose realtime colours stop short,
  like the Christmas String Lights 2 at bulb 44: **Try other flags** and **Try app modes first**. Each
  step lights the light in its own colour; the list under the buttons says which is which.

## 0.2.83

- Lights on **Per bulb** now go off between clips, and show a whole-light colour properly. Before, when
  the whole light was meant to be one colour (or off), it could fade out or keep showing the last colour
  instead.

## 0.2.82

- The model list under **Setup → Devices** is now our own, based on what real lights showed rather than
  Govee's out-of-date product list. Each model's badge says **✓ works**, **⚠ limited** or **? untested**
  (not tried with the add-on yet), and points at what we know. Sensors, plugs and other things that
  aren't lights are gone from it.
- A tested model starts with the settings that suit it when you plan it or add it from **Scan
  network**: the 30 m Christmas String Lights 2 (H70C5) starts on **Per bulb** with 300 segments and
  300 bulbs. Lights you've already added keep their settings.

## 0.2.81

- The editor now knows which effects each light can show. In the effect chooser, effects that won't
  work on that light are greyed out: a chase or two-colour blocks on a light set to **Whole light only**
  (it shows one colour at a time), or a chase wider than a short light. Click one to see why, or tick
  **Allow effects that won't work** to use it anyway. Effects that work but not quite as meant, such as
  ones too fast for a slow light, get a **⚠**.
- Your existing shows open and play as before. Clips that won't work on their light are hatched on the
  timeline with a **⚠**, the **Selection** panel says why, and a message when you open the show says
  how many there are.
- **Copy to all lights**, paste and adding an effect to several lights at once leave out the lights it
  won't work on and say so. **Generate** and **Describe it** only use effects that work on each light.
- A Christmas String Lights 2 (H70C5) set to a realtime protocol now shows **⚠ first 44 bulbs only**
  under its name on the timeline.
- Previews now look like the real light. On **Per bulb**, **App segments** and **Whole light only**,
  the timeline, **Preview**, house photo, **Selection** strip and effect chooser step at the light's own
  pace instead of moving smoothly, and a **Whole light only** light shows the one colour it really will.

## 0.2.80

- New in **Setup → Settings → Packet lab**: **Try ways to switch on**. A TV sync box gets colour onto the
  whole of the Christmas String Lights 2, while the add-on's realtime colours only reach the first 44 bulbs.
  This tries seven guesses at how the sync box switches the light over, each followed by a rainbow. If the
  rainbow spreads further along your light during one of them, tell us its number.

## 0.2.79

- On lights using **Per bulb**, **App segments** or **Whole light only**, the **Selection** panel now warns
  **⚠ Too fast for this light** when a clip's effect changes faster than the light can follow (a quick
  chase, sparkle or strobe), as it would look steppy on the real light.

## 0.2.78

- **Generate**, **Describe it** and the effect ideas in the **Selection** panel now pick looks that suit
  lights on **Per bulb**, **App segments** or **Whole light only**, which can only change a few times a
  second: colour changes, fades, pulses and still blocks rather than fast chases and sparkles.

## 0.2.77

- **Per bulb (experimental)** no longer drops pictures. Each picture now waits as long as the light
  needs to take it in, and the colour covering most of the light is sent as the background, so looks
  where most of the string is one colour (fades, flashes, a few bulbs moving) change up to about 6 times
  a second. Busy looks like a full rainbow still change only once or twice a second.

## 0.2.76

- **Packet lab** has a **Per bulb speed test**: it flips a light between red and blue pictures at a rate
  you pick, with a small picture or the whole light, to find how fast **Per bulb (experimental)** can go.

## 0.2.75

- New, experimental **Protocol** on **Setup → Devices**: **Per bulb (experimental)**, for lights whose
  Govee app has **Finger sketch**, such as the Christmas String Lights 2 and the icicle lights. It gives
  every bulb its own colour, the whole length of the string, where realtime mode stops after a few dozen
  bulbs. Set **Segments** to the number of bulbs (300 on the 30 m Christmas String Lights 2) and press
  **Test**. It changes up to about 4 times a second, so slower looks suit it best.
- Lights using **Per bulb**, **App segments** or **Whole light only** can have up to 1,000 segments.

## 0.2.74

- **Packet lab** has a **Run sweep** button for lights whose realtime mode only reaches their first few
  dozen bulbs, like the Christmas String Lights 2 and the icicle lights. It tries nine ways of reaching
  the rest, each in its own colour, so a short video of the light shows whether any of them works.

## 0.2.73

- **Setup → Settings → Packet lab**: send one of your lights a message you choose and see what it sends
  back. For trying out new ways of driving lights; ready-made starting points cover the realtime forms,
  Govee app commands and status requests.
- The model badge on **Setup → Devices** now says **? untested** instead of **⚠ unverified** for models
  Govee's list doesn't mark for realtime. That list is out of date for newer lights, many of which work.
  The Permanent Outdoor Lights Pro now shows **✓ realtime**.

## 0.2.72

- **Setup → Settings → Listen for Govee traffic** records, for a minute, the messages your Govee lights
  send each other that Home Assistant can hear. For example, run **Scene Stage** in the Govee Home app,
  press **Listen**, then **Download** the recording and attach it to a GitHub issue. It helps work out
  how Govee drives lights like the Christmas String Lights 2 in more detail than the add-on can yet.
  Nothing is sent to your lights.

## 0.2.71

- **App segments (experimental)** lags less. It now sends only a few segment changes at a time, the
  biggest first, and skips changes too small to see. Before, it could send more than a light like the
  H70C5 could keep up with, so the light fell further and further behind.

## 0.2.70

- New, experimental **Protocol** on **Setup → Devices**: **App segments (experimental)**. It colours a
  light the way the Govee Home app does, in the app's own segments, for lights like the 30 m Christmas
  String Lights 2 (H70C5) whose realtime mode only reaches some of the bulbs. Set **Segments** to the
  number the Govee app shows (10 for the H70C5) and press **Test**. It changes up to 10 times a second,
  so slower looks suit it best.

## 0.2.69

- **Setup → Devices**: the 30 m Christmas String Lights 2 (H70C5) is now marked **⚠ limited**. In
  realtime mode it only lights its first 44 bulbs, so the badge suggests **Whole light only** if you
  want the whole string lit. A new line in the user guide's troubleshooting table covers this.

## 0.2.68

- **Setup → Devices**: each part of a split light has a **Test** button that lights just that part on
  the real light, in its colour with its first segment white, so you can see where it starts and
  ends. **Test parts** lights them all, and **Stop** lets the light go.
- While a test is lit, changing the light's **Segments**, **Reverse**, **Protocol** or a part's
  segments shows on the light straight away, without pressing **Test** again.

## 0.2.67

- The add-on has its own icon and logo, a string of coloured lights, in the **Add-on Store** and on
  the add-on's page, instead of the blank placeholder. Nothing in the add-on itself has changed.

## 0.2.66

- Docs: a refreshed README with screenshots, a proper intro on the add-on's **Info** tab, and a
  reorganised user guide with a heading for every topic, so it's easier to scan and find things.
  Nothing in the add-on itself has changed.

## 0.2.65

- Editor: every panel except the Timeline can be collapsed to its title with the ▾ arrow before its
  name, and opened again with ▸. Which panels are collapsed is saved in your browser with the rest of
  the layout.

## 0.2.64

- Editor: the **Show** panel is one line, with the show, **Save**, **⚙ Settings…** and **Generate**.
  **Settings…** opens the show's settings: its name, its show speaker (moved from the Song panel),
  auto save, and **Delete show…**, which is now well away from Save.
- Editor: the **Song** panel shows the song's name, length, tempo and sections, with **Change…** to
  pick another, upload one, or choose no song and set the show's length.
- Toolbar panels along the top or bottom of the editor are slim one-row bars that stretch to fill
  the row. They can still be dragged by their title or moved with ⋯.

## 0.2.63

- Four tabs instead of eight: **Editor**, **Music**, **Library** (Palettes and Presets) and **Setup**
  (Devices, Speakers, House and Settings). Library and Setup list their pages down the side, or along
  the top on a phone, and each remembers the page you last had open.
- **Setup → Speakers** now holds everything about where the song plays and when: your speakers, the
  default show speaker, **Light offset** and the automation input, which used to be on Settings. The
  long note about speakers that can't play shows is tucked into a **Why can't some speakers play
  shows?** link.
- **Library → Palettes**: built-in palettes are shown as a compact grid of cards, under **Built in**
  rather than "Presets", so they don't get mixed up with effect presets.
- The Devices table scrolls sideways in its own box when the page is narrow.

## 0.2.62

- Editor: a new default layout puts the timeline first. Show and Playback run across the top, Song,
  Preview, House and Beats sit down the left, and Selection and Describe it down the right, so the
  timeline and the selected clip fit on screen together. A layout you arranged yourself is kept;
  **Reset layout** switches to the new one.
- Editor: the top area stays in view while you scroll, as long as it's short enough not to crowd out
  the timeline.
- Selection: **＋ Add effect…** comes first and stands out; **Delete effects here** moves to the end.
- A slightly darker blue for buttons and tabs, so their white text is easier to read.

## 0.2.61

- **House** tab: pin segments where they really are. Drag a picked light's segment number along its line
  and the bulbs between pins are spread evenly, so a photo taken at an angle lines up with the real
  bulbs. **Light it** lights just that segment on the real light to find it. Right-click or **Unpin**
  removes a pin.

## 0.2.60

- **House** tab: a light split into parts is listed as its parts, and each part is traced on its own, so
  parts that aren't joined up on the photo can each go where they really are. A light traced whole before
  it was split has **Split trace into parts**, which cuts its line at each part's ends.
- Editor: a track for a light that's no longer on the Devices tab can be taken out of the show with
  **Remove from show** (or **Remove all unplayed tracks**).

## 0.2.59

- **House** tab: a split light shows each part in its colour, with unused segments as faint unlit bulbs. The
  picked light has segment numbers along it and its parts named, and hovering a bulb shows its light, segment
  and part.

## 0.2.58

- Parts on the **Devices** tab are listed one per line, each with a colour and its segment count, under a
  bar that maps the light's segments (parts in their colours, unused ones grey).
- A split light with only one track on the timeline is drawn like any other light, without the group bar.

## 0.2.57

- A split light's tracks are grouped on the timeline: a coloured bar, a tint, the parts indented under the
  light, and heavier lines around the group.
- **Also play as one** under a light's parts: untick it for a light you only use in parts, and its own
  track goes away.
- The tabs are in a more natural order: Editor, Music, Presets, Palettes, then Devices, House, Speakers,
  then Settings. On a phone they sit on their own row and scroll sideways, and wide tables scroll inside
  the page instead of widening it.

## 0.2.56

- A light split into parts can still be played as one: its own track (marked *All parts*) runs effects
  across all the parts joined end to end, skipping unused segments. A clip on a part's own track takes
  over on that part while it plays, so you can run one effect up, across and down your pillars and still
  give one pillar its own moment.
- **House** tab: hide a light on the photo with 👁 to get at a light traced underneath it. It only hides it
  there, not in the House panel or the show.

## 0.2.55

- Reorder lights on the **Devices** tab: drag a light by its ⠿ handle or use ↑ and ↓. Every show's
  timeline, the preview and the House tab follow the new order, with a split light's parts kept under it.

## 0.2.54

- Split a light into parts on the **Devices** tab, like an xLights submodel: **Split into parts…**, then
  set each part's first and last segment (for example *Front roof* 3–23, *Side* 24–40). Each part gets
  its own track, preview row and House view stretch, and segments in no part stay off during a show.

## 0.2.53

- The selection on the **Music** tab is much easier to see: the selected waveform turns green, everything
  outside it is dimmed, and its edges are solid lines with grips across the ruler.

## 0.2.52

- Easier shortening on the **Music** tab. Once a song is detected, selection edges snap to bars (or beats);
  hold Shift to place them freely. Click a section in the lane to select exactly its stretch of song, and
  Shift-click to add more, then **Cut selection**. **Preview cut** plays the few seconds either side of the
  join before you commit.
- Beats, bars and sections now follow your cuts and splices instead of disappearing, so you can keep
  snapping, and saving keeps them (with your section names, colours and notes) rather than detecting again.

## 0.2.51

- **Generate** can be made by the AI: pick **AI** under **Made by** and it makes the whole show in your
  colours and style, following the notes on the song's sections from the Music tab.

## 0.2.50

- Section **Notes** on the Music tab: a line about what happens in that part of the music, or how you'd
  like it lit ("bells only, very gentle", "big drop, everything flashes"). Saved with the song, carried into
  shows with its sections, and passed to the AI by **Describe it**, which is told to follow them.

## 0.2.49

- Edit a song's sections on the **Music** tab. A new lane above the waveform shows each section in its
  colour; click one to rename it, pick its colour (every section with that name changes), split it at the
  playhead, merge it with the next or delete it, and drag the line between two sections to move it.
  Changes save with the song, and the editor's timeline uses the colours you pick.

## 0.2.48

- On the **Music** tab the beat lane is now above the waveform, and each beat's orange line runs down
  through it (stronger at the start of a bar), as in the editor.

## 0.2.47

- The **Music** tab's waveform now looks like the editor's: sections as the same coloured, named bands
  (easy to see in dark mode too) and beats in a lane underneath, with each bar's first beat stronger.

## 0.2.46

- **✨ Make presets** on the Presets tab: describe a look ("slow icy shimmer", "warm fire flicker")
  and the AI suggests up to three presets with live previews. **Keep** the ones you like.

## 0.2.45

- **Detect** on the **Music** tab: finds a song's tempo, beats, bars and sections, draws them over the
  waveform and keeps them with the song file. Saving an edit detects the new file straight away.
- Picking a song in the editor brings in its saved beats and sections (asking first if the show already
  has some), and **From song** in the Beats panel re-imports them. Detect in the editor saves to the song
  too. Results are dropped if the file is replaced.

## 0.2.44

- **Describe it** now shows it's working: the button spins with a seconds counter while the AI
  makes your effects, and the result (or what went wrong) stays in the panel afterwards.

## 0.2.43

- **Suggestions**: once the song has been analysed, **＋ Add effect…** on a selection starts with looks
  suggested for that part of the song (quiet, steady or loud), timed to the tempo and in your palette's
  colours.
- **Generate** starts on the palette for the time of year (Halloween, Bonfire Night, Christmas and more)
  when one is in season.

## 0.2.42

- **Describe it**: a new editor panel where you type what you'd like ("red and green chase on the roof
  in the chorus") and an AI adds those effects, lined up with the beats and sections. It uses Claude if
  you add a Claude API key on the add-on's Configuration tab, otherwise Home Assistant's AI Task with
  whichever AI integration you've set up there (including local ones). Clips are checked before they're
  placed, and Ctrl+Z undoes them. The Settings tab shows which AI is in use.

## 0.2.41

- **✨ Generate** in the Show panel makes a first draft of the whole show from the song, in the palette
  and style (Calm, Balanced or Lively) you pick. Quiet sections get slow, soft looks and loud ones fast
  looks that move on the beat, every light moves together in the chorus, repeated sections get the same
  looks, quiet starts and ends fade, and it can sweep across the house as the music lifts. It detects
  the beats first if needed, Ctrl+Z undoes it, and pressing it again gives a different take.

## 0.2.40

- **Detect** on the Beats panel listens to the song and finds its tempo, beats, bars and sections.
  Bar starts are drawn as stronger beat markers, and sections (Intro, Verse, Chorus, Bridge, Outro)
  as tinted, named bands behind the waveform. It runs in the browser, in a background worker, so
  nothing leaves your network. **Clear** now removes sections too.

## 0.2.39

- A **Music** tab for editing songs before you build a show. Select part of the waveform to **Cut** it or
  **Keep only** that part, splice in another song with **Insert at playhead** or **Add to end**, and set a
  crossfade for the joins plus a fade in and out. Undo, zoom and play the result, then **Save as new
  file** to write a WAV to `/media/govee_show/`, ready to pick under **Song**. The original is untouched.

## 0.2.38

- A proper preset editor on the **Presets** tab: your presets listed by effect on the left, and the
  picked one edited on the right with a large live preview (on any light's segments), the same
  grouped Colours, Effect settings and Brightness as a clip, palettes, and Include colours. Changes
  show and save as you make them. **New preset** starts one from any effect or built-in preset, and
  the effect of a preset can be changed.

## 0.2.37

- Your own effect presets. **Save as preset…** on a clip saves its settings under a name, with its
  colours included unless you untick **Include colours**. They show in the effect chooser after the
  built-in presets with a ★, and **★ My presets only** shows just yours. A new **Presets** tab lists
  them by effect with previews, to rename, change settings, duplicate or delete. Stored in the
  add-on, so they're the same in every browser.

## 0.2.36

- One **effect chooser** for adding an effect and for changing a clip's: a window with a previewing
  button for every effect. Open it with **＋ Add effect…** on a selection (plus an **Add … again**
  button for the last one you added) or the **Effect** button on a clip.
- **Show presets** in the chooser turns each effect into its own boxed group, Default first then its
  presets, all previewed. It remembers whether presets were showing. The separate Preset button is
  gone; the Effect button now names the preset a clip matches (for example Three colours · Wide
  marquee).
- Changing a clip's effect keeps its colours and brightness and resets its other settings.

## 0.2.35

- Calmer clip settings: presets moved behind a **Preset** button next to **Effect**, which names the
  preset the clip matches (or Custom). Their previews only play when you open it, and only one
  drawer of previews (effects or presets) is open at a time. The preset drawer stays open while you
  try presets.

## 0.2.34

- Changing an existing clip's effect now shows previews too: the **Effect** dropdown is a button
  that opens the same previewing effect buttons used to add one, on that light's segments and for
  the clip's length, with the current effect outlined.
- Effect presets: a selected clip shows presets for its effect (for example **Three colours
  presets**: Still blocks, Alternating, Wide stripes, Slow, Fast and Wide marquee), each previewed
  in the clip's own colours. Picking one sets the effect's settings and keeps your colours. Every
  effect except Solid and Govee scene has some, including the House lane's.

## 0.2.33

- Page layouts: choose how the editor's top, left, middle, right and bottom areas fit together.
  **Classic** is the layout so far; **Side columns** runs left and right the full height of the
  page; **Right column** runs just the right side full height. Pick one at the bottom of any
  panel's ⋯ menu or under Settings → Layout. Empty areas take no space.
- A panel's ⋯ menu now shows a small picture of the page: click the area to move the panel there.

## 0.2.32

- Documentation refresh. The add-on guide is rewritten to cover everything up to now, in the order
  you'd use it: devices, speakers, tracing your house (out-of-view stretches, icicles and spots),
  building a show, the full effect list including the House lane, playing, automations and
  troubleshooting. The README's feature list and repository layout are brought up to date, and
  the in-app hints now point to the Speakers tab for the default show speaker.

## 0.2.31

- New **House** lane at the top of the timeline, for effects that run across all your lights by
  where they are on the house photo: **Sweep** (a band of colour crossing the house left to right,
  right to left, up, down, or out from or in to the centre), **House wipe** (fills the house with a
  colour in that direction) and **Rainbow wave**. They sit on top of each light's own effects; set
  **Elsewhere** to let those show through outside the sweep or wipe. Lights need tracing on the
  House tab first, and bulbs out of view or off the photo are left alone.

## 0.2.30

- Every effect button in the Selection panel now has a small strip playing that effect, so you can
  see what each one looks like before adding it. It uses the effect's default settings and runs
  on the selected light's segments, for as long as the selection (up to 6 seconds before it loops).

## 0.2.29

- House view: spotlights, such as the H7093. Set a light's **Style** to **Spots**, press Trace and
  click where each spotlight sits. Each one shines a soft wash of colour onto the photo; drag its
  round handle to aim it, and set **Beam** for how wide the beams are. Each spot shows its share
  of the light's segments.

## 0.2.28

- The House tab lists your lights in a sidebar beside the photo instead of a row above it, so it
  stays tidy with lots of lights. Click a light (in the list or on the photo) to highlight it and
  show its settings: Trace, Clear, Style, and the stretch you clicked. The tracing help is folded
  away under **How to trace your lights**. On a phone the photo comes first, with the list below.

## 0.2.27

- House view: icicle lights. Set a light to **Icicle** on the House tab and say how many drops it
  has and how far the longest hangs. It's drawn as staggered drops hanging from the traced line,
  each drop in its segment's colour, sharing out the light's **Bulbs**.

## 0.2.26

- House view: parts of a light that can't be seen from the photo, such as eaves running round the
  back of the house or an extension lead, can be marked **Out of view**. Click the stretch on the
  House tab, choose Out of view and say how many bulbs are on it (0 for a lead). Those bulbs keep
  their place in the light's segments but aren't drawn, so the bulbs in view show the right part
  of each effect.
- Fixed the timeline's zoom and scrolling. Once zoomed in, the timeline could scroll its own
  drawing out of sight, leaving a blank strip. The mouse wheel also only worked over part of it
  and Ctrl+wheel jumped in big steps. Now the wheel scrolls anywhere on the timeline, Ctrl+wheel or
  a trackpad pinch zooms smoothly round the pointer, the + and − buttons and keys zoom round the
  playhead when it's in view, and the zoom level is remembered however you change it.

## 0.2.25

- New **Bulbs** column on the Devices tab. The House view draws exactly that many bulbs along the
  light, shared evenly across its segments, so it matches the real string. Blank keeps the guess
  of 4 bulbs per segment.

## 0.2.24

- New **Speakers** tab. Test a Home Assistant media player there (it plays a short chime the way a
  show starts) and only speakers that pass are offered in the editor. Media players that can't be
  sent a song are marked, and a failed test shows Home Assistant's reason. Speaker delays and the
  default show speaker are set there too. Add your speakers again after updating.

## 0.2.23

- Separate speakers for editing and for the real show. The speaker in the Playback panel is now
  only where the editor plays, kept per browser. Automations and the MQTT Play button use the
  **Show speaker** in the Song panel, or the new **Default show speaker** on the Settings tab.
  Shows that already had a speaker keep it as their show speaker. Pick your editing speaker
  again in Playback after updating.

## 0.2.22

- New **House** view. Upload a photo of your house on the House tab and trace where each light
  runs on it. The editor's House panel then plays the show on the photo, with each segment drawn
  as a few glowing bulbs.

## 0.2.21

- The Selection panel can be hidden too. Only the timeline always stays.
- Drag a panel by its title to move it or change its order within a zone. The ⋯ menu also has
  **Earlier** and **Later**.
- Zoom is no longer its own panel: its − and + buttons are in the Timeline's title bar.

## 0.2.20

- Fix: the Brightness slider's handle stopped short of the end at 100%. Sliders no longer pick up
  the padding and border meant for text boxes.
- Editor layout has five zones: top and bottom across the full width, and left, middle and right
  between them. The timeline is a panel too and can go in any of them. Panels other than the
  timeline and Selection can be hidden, and brought back from Settings → Layout.

## 0.2.19

- The Effects bar is gone. Select a stretch of a light and the Selection panel shows a button for
  each effect: one click adds it.
- Selecting a clip loops it on its own above its settings, so edits show straight away. Tick
  **Show on the light** to loop it on the real light too while the show is stopped.

## 0.2.18

- Experimental **Govee scenes**: switch on in Settings → Experimental to add a Govee scene effect.
  Its clip hands the light to one of the Govee app's built-in scenes, picked from Govee's scene
  list for the light's model, then the show takes the light back. Unofficial, so it may not work
  on every light.

## 0.2.17

- Fix: while playing from the editor, long effects like rainbow skipped every second or so. The
  lights jumped to match the browser whenever they were more than 40 ms apart, which network
  delay alone could cause. Small differences are now eased out, the browser allows for the
  delay, and only a real seek makes the lights jump.

## 0.2.16

- Fix: lights blinked about once a minute during long effects. The "realtime on" command was
  repeated every minute and some lights blink when they hear it. It's now only sent while a
  light starts up, and the constant stream of colours keeps the light in realtime mode.

## 0.2.15

- The clip settings below the timeline are grouped into Clip, Colours, Effect settings and
  Brightness, and the brightness slider shows its value.
- Fix: after updating the add-on, browsers could keep running the previous version's editor, so
  new settings like Brightness didn't appear until a hard refresh. The editor's files are now
  checked for updates on every load.

## 0.2.14

- Every effect now has a **Brightness %** slider. Rainbow's own brightness setting moves into it,
  and existing rainbow clips keep their level.
- New **Brightness %** per light on the Devices tab, which caps that light in every show and in
  the preview. It applies straight away, without re-saving shows.

## 0.2.13

- Fix: lights that hold one colour, including Find segments, could still flicker back to their own
  scene. Unchanged colours are now streamed 10 times a second instead of twice.

## 0.2.12

- Fix: Find segments only flashed the segment. Between questions it switched realtime mode off and
  on, and an unchanged colour was only re-sent every 20 seconds. The light now stays in realtime
  mode until Find stops, and colours are re-sent every half second, which also keeps lights that
  hold one colour during a show from slipping back to their own scene.

## 0.2.11

- **Find segments**: press **Find** next to a light's segment count and answer "can you see any
  light?" a few times. It lights one segment at a time and narrows down the count, so a light can
  stay on its reel.

## 0.2.10

- New per-light **Protocol** option on the Devices tab, for lights that turn on but ignore the
  Test pattern: Realtime (the default), Realtime (Razer), Realtime v2, or Whole light only, which
  uses the official colour command for lights with no realtime mode.

## 0.2.9

- Fix: a light that was switched off could miss the "realtime on" command while it powered up and
  stay on its last scene. The command is now repeated twice a second for the first 5 seconds.

## 0.2.8

- Fix: realtime colour packets set the "gradient off" flag the way OpenRGB and SignalRGB do (it
  was inverted), which some lights need before they show colours. Blend still turns blending on.
- The add-on log shows the first colour packet when you press Test, to help diagnose lights that
  don't respond.

## 0.2.7

- Arrange the editor: move any panel to the top, left, right or bottom of the timeline with its ⋯
  button, or from Settings → Layout. Saved per browser.
- New Settings tab with the light offset / speaker delay, the automation instructions and the
  layout, replacing the "Playback and automation" dropdown.

## 0.2.6

- Play region: drag along the time ruler (or press "Play this part" on a selection) to play just
  that part of the show. Tick Loop to repeat the region, or the whole show, while you design.
- Auto save: shows save themselves a couple of seconds after each change (switch it off next to
  Save). A note shows whether everything is saved.

## 0.2.5

- Colour palettes: 18 presets (Christmas, Halloween, Bonfire Night, Pride, Ocean, Fire and more)
  plus your own on the new Palettes tab. Click a palette colour to use it in an effect, apply a
  palette to an effect, or recolour every effect on a light or the whole show.
- New effects: Pulse, Gradient, Colour cycle, Comet, Scanner, Flicker and Lightning.
- Two colours and Three colours can move along the light like theatre marquee lights.
- Dragging on the timeline now selects a stretch of time (on one or several lights) instead of
  adding an effect straight away. Click an effect to add it there, or delete to clear it.
- Tidier top bar, grouped into Show, Song, Playback, Beats and Zoom.

## 0.2.4

- Copy and paste effects: Ctrl+C / Ctrl+V for a clip or a whole light (click its name), and
  "Copy all effects to" another light or every light, optionally replacing theirs.
- New Two colours and Three colours effects: split a light into halves or thirds, or alternate the
  colours along it.

## 0.2.3

- Model picker for planned lights (about 290 Govee models): fills in the name and shows whether
  Govee lists the model as supporting realtime segment control. Devices and scan results show
  the same marker.

## 0.2.2

- Fix install: use a Home Assistant base image tag that exists (Python 3.13, Alpine 3.22) and
  move build settings into the Dockerfile (build.yaml is deprecated).

## 0.2.1

- Planned lights: add a light you don't have yet (name and segment count) and build shows with it.
  When it arrives, link it from a scan or by typing its IP; its shows carry over.

## 0.2.0

- Timeline editor with song waveform, one track per device, draggable and resizable effect clips,
  beat markers (tap, BPM fill, click to add or remove) with snapping, zoom and undo.
- Seven effects: solid, fade, chase, rainbow, strobe, twinkle and wipe, each previewed live per segment.
- Device discovery over the Govee LAN API, manual add by IP, and a test pattern for checking segment
  count and direction.
- Shows saved to the add-on config folder and baked into precomputed frames on save.
- Playback from the browser: the song plays in the browser and the add-on streams frames to the
  lights over Govee's realtime (razer) protocol, kept in sync with the audio.
- Songs from the Home Assistant media folder or uploaded through the editor (saved to
  `/media/govee_show`).
- Play the song on a Home Assistant media player, with the lights following it and a delay
  setting per speaker.
- Automations: MQTT discovery entities (show select, play and stop buttons, status sensor) when a
  broker is set up, and play/stop commands through the `hassio.addon_stdin` action.

## 0.1.0

- Initial add-on skeleton with a placeholder ingress page.
