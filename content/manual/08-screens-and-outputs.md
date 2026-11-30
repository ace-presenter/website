# Screens & outputs

<a id="help-screen-setup"></a>

## Set up your screens

*Choose which display, window or feed each screen goes to, and fix its colour and shape.*

Screen Setup is where you tell ACE which projector or TV shows what.

### Open Screen Setup

Choose **Output › Screen Setup…**.

> **On a Mac**
>
> The shortcut is `⇧⌘,`.

> **On Windows**
>
> The shortcut is `Ctrl+Shift+,`.


### Send a screen to a display

1. On the left, select a screen under **Audience** (what the room sees) or **Stage** (what the people at the front see).
2. Click the big box that says where it goes (**Click to choose where this screen goes** when it has nowhere yet).
3. Pick a display. You can also pick **Not in use — nothing opens**, a window on this computer, or **NDI — send over the network**. See [Send video to other systems](#help-video-outputs).
4. Click **Done**.

To add another, click **+** beside **Audience** or **Stage**:

- **New screen — its own layers and theme** when this display needs different content.
- **Another output — same content, second destination** when it should show exactly the same thing.

### Find out which display is which

- **Identify: Screens** flashes a number on each connected display.
- **Identify: Outputs** shows each output's name on its display.
- **Test Patterns…** shows a test picture on the selected output's display.
- To see what one output is sending right now, click **PROGRAM** above the program monitor and choose it. Choose **Program** to go back. Watching never changes what's live or streamed.
- To see every output side by side, choose **Output › All Screens**, or **All Screens** at the top of the **PROGRAM** menu. An output set to **Not in use — nothing opens** reads *not connected*, so you can set up screens before they are plugged in. Click a picture to watch that output in PROGRAM.

### Fix the picture

Select an output and use the tabs under its picture:

- **Color**: brightness, saturation and contrast, to match a projector. **Reset** puts them back.
- **Corner Pin**: drag the four corners to straighten a picture projected at an angle.
- **Layers**: hide layers on this output, for example media on a confidence screen.

### Show or hide a screen quickly

Use **Toggle Audience Screen** and **Toggle Stage Screen** in the **Workspace** menu.

> **On a Mac**
>
> **Toggle Audience Screen** is `⌥⌘A` and **Toggle Stage Screen** is `⌥⌘S`.

> **On Windows**
>
> **Toggle Audience Screen** is `Ctrl+L` and **Toggle Stage Screen** is `Ctrl+Shift+D`.


### Save it for each room

Speakers in other parts of the building, like an overflow room or the foyer, are [zones](#help-room-zones). If this computer is used in more than one room, save each room's screens and audio as a [venue](#help-venues) and switch between them in one click.

### What each plan allows

- **Free:** one audience screen, on one display and over the network as that same screen. No stage screen, no extra screens or mirrors, and the ACE FREE mark is shown. See [The ACE FREE mark](#help-free-watermark).
- **Pro and Venue:** stage screens, extra screens and mirrors, and splitting one picture across several projectors (edge blend).

> **On a Mac**
>
> SDI output also needs Pro or Venue.


A show set up with more screens than your plan allows still opens. The extra screens simply stay dark, and ACE tells you which plan they need. See [plans](#help-plans).

### If it doesn't work

- **A display was unplugged.** Plug it back in, then open Screen Setup and check where each screen goes.
- **Nothing appears on the projector.** Make sure the screen isn't set to **Not in use — nothing opens**, and use **Identify: Screens** to check you picked the right display.

---

<a id="help-video-outputs"></a>

## Send video to other systems

*Send a screen to OBS, vMix, a vision mixer or a capture card over NDI, Syphon or SDI.*

Besides projectors and TVs, a screen can go out as a video feed to other software or equipment. Pick the feed as the screen's destination in [Screen Setup](#help-screen-setup).

### The kinds of feed

| Feed | Goes to | Plan |
|---|---|---|
| NDI | Any computer on your network, such as OBS, vMix or a TriCaster | Every plan |
| Syphon | Other apps on this same Mac | Every plan |
| SDI | A Blackmagic card, then a cable to your switcher | Pro and Venue |

> **On Windows**
>
> On Windows, Spout takes Syphon's place: it shares a screen with other apps on the same PC, such as OBS, on every plan. Choose **Spout — share with apps on this PC** as the screen's destination. If it isn't in the list, this PC's graphics can't send Spout. SDI output isn't available on Windows yet.


### Send a screen over NDI

1. Open **Output › Screen Setup…** and select the screen.
2. Click its destination box and choose **NDI — send over the network**.
3. In your other software, add the NDI source. It has the screen's name.

> **On a Mac**
>
> For Syphon, choose **Syphon — share with apps on this Mac** instead. For SDI, choose your card from the **SDI —** entries; the Blackmagic Desktop Video driver must be installed.


### Every feed shows what its screen shows

Each feed is drawn the same way, so it carries exactly what its screen carries: its Look, its theme, lower thirds and your logo. If a feed looks wrong, fix the screen, not the feed. See [Use Looks](#help-looks).

### Key words over your cameras

A normal feed draws on black, which a switcher can't key. To lay ACE's words over your cameras:

1. Select the output in Screen Setup.
2. Under **Transparency**, choose **Straight** (most NDI receivers expect this) or **Premultiplied**.

Whatever the screen's Look doesn't draw then comes through clear.

> **On a Mac**
>
> For SDI, turn on **Key + fill (two connectors)**: the picture goes out on one connector and its key on the next.


You can also turn on **Overlay source with transparency** in Screen Setup's advanced section: lower thirds and logo only, on a clear background.

A **clean feed** (the words and graphics without background, media or camera) can be added in one click from the Stream panel's **Extra outputs** page. See [The Stream panel](#help-stream-panel).

### On the Free plan

Free sends one audience screen, over a display and over the network as that same screen. Stage screens and extra screens don't go out over NDI either. Feeds carry the ACE FREE mark. See [The ACE FREE mark](#help-free-watermark).

### If it doesn't work

- **NDI isn't offered, or doesn't start.** The NDI runtime is missing on this computer. Screen Setup says so in its advanced section.

> **On a Mac**
>
> **Settings › NDI** shows **NDI runtime ready** when it is installed. Turn on **Show advanced** at the bottom of the Settings sidebar to see the NDI page.

> **On Windows**
>
> **Preferences › NDI** shows whether the NDI runtime is installed. Turn on **Show advanced** to see the NDI page.


- **The key looks dark around the edges.** Switch **Transparency** between **Straight** and **Premultiplied** to match your receiver.

---

<a id="help-spatial-audio"></a>

## Spatial Audio in headphones

*Hear the service and each translation language placed around you, in headphones only. The speakers aren't affected.*

Spatial Audio makes a separate mix for headphones. The service sounds as if it comes from two speakers in front of you, and each translation language can sit in its own place, to the left or to the right. That makes it easy to follow two languages at once.

Only the headphones get this mix. The congregation speakers, the stage monitor and the translation transmitters play the normal sound, whether Spatial Audio is on or off.

> **On Windows**
>
> On Windows, **Test voice** plays a short sound instead of the language's name, so you can still hear where its slider points.


### Turn it on

1. Open **Output › Screen Setup…** and choose **Audio** at the top.
2. Turn on **Spatial Audio**.
3. Under **Headphones**, choose the output your headphones are plugged into. Use wired headphones if you can: Bluetooth headphones add a delay. Pick them by name: **Off** means there is no headphone mix. The headphones need outputs of their own. If the speakers or a language use the same ones, the headphones stay silent and ACE says why.

### Place a translation language

1. Under **Translations**, click **Add language** if the language isn't there yet, and choose its output. A new language starts on a free output, never on your headphones.
2. With Spatial Audio on, each language has a slider. Drag it to choose where the language sounds in the headphones, from left to right. **Centre** is straight ahead.
3. Click **Test voice** to hear the language's name in the headphones, from where its slider points. Move the slider while it speaks. Click **Stop** to end it early.

ACE remembers each language's place with the [venue](#help-venues), so it's the same next time.

### Good to know

- The service keeps its stereo. Something on the left of the recording stays on the left.

> **On a Mac**
>
> - If the computer gets too busy, ACE switches the headphones to plain stereo to keep the sound running. Turn Spatial Audio off and on again when things are quieter.


- Switching Spatial Audio off or on during a song can make a very short blip on the speakers. Do it between songs when you can.

---

<a id="help-room-zones"></a>

## Room zones for extra speakers

*Play the service on speakers in another part of the building, like an overflow room or the foyer, each at its own level and lined up in time with the main speakers.*

A zone is a set of speakers in one part of the room or building: an overflow room, the foyer, a balcony, or fill speakers at the front of the stage. A zone plays the same sound as the main speakers, on its own outputs and at its own level. ACE can also hold it back a moment (a delay), so people near those speakers don't hear the sound twice.

Zones play everything ACE plays on the main speakers, including the sound of videos.

Zones belong to a venue, a saved set-up for a room. You make the zones in the venue, then switch to that venue so they play. See [Venues](#help-venues).

### Add a zone

1. Open **Output › Venues…**.
2. Pick your venue on the left. No venue yet? Type a name in **New venue name…** and press Return.
3. Under **STAGE LAYOUT**, click **Initialize room model** if you see it. A plan of the room appears, with **STAGE** at the top and **REAR** at the bottom.
4. Click **Add zone**. A square called **Zone 1** appears in the middle of the plan.
5. Type a name in **Zone name**, like "Overflow" or "Foyer".
6. Drag the square to where that part of the room is.
7. Click **Add speaker** to put a speaker dot in the zone, then drag the dot to where the speaker really is. Add a dot for each speaker.
8. Click **Switch to this venue** so the zone plays.

> **On a Mac**
>
> The Venues shortcut is `⇧⌘V`.

> **On Windows**
>
> The Venues shortcut is `Ctrl+Shift+V`.


To remove a zone, click it on the plan and click **Remove zone**.

### Choose the zone's outputs

A zone is silent until you tell ACE where its speakers are plugged in.

1. Open **Output › Screen Setup…** and choose **Audio** at the top.
2. Under **Zones**, open the zone's menu. It says **Not routed** at first.
3. Pick the audio device its speakers are connected to. Pick **The front-of-house device** if they're on the same device as the main speakers.
4. Open the **Out** menu next to it and choose the outputs, a **Stereo pair** or one **Mono** output.
5. Click **Test tone**. A short beep plays on those outputs only, so you can hear that you picked the right ones.

Only the zones of the venue that is switched on are listed here.

Each zone needs outputs of its own. If the main speakers, another zone or a translation language already use them, the zone stays silent and ACE says which one has them.

### Set the level

In **Output › Venues…**, click the zone on the plan and drag **Level**. 0 dB is the same as the main speakers. Move it down if the zone is too loud, up if it's too quiet.

During the service, use the **ZONES** tab on the right, under the live picture. Each zone has a slider to turn it up or down, and an **ON** button that mutes it (it then reads **MUTE**). These changes are for now only: next time, the zone starts at its **Level** again.

> **On a Mac**
>
> If you don't see the panel on the right, choose **Workspace › Toggle Right Panel** (`⌥⌘0`).

> **On Windows**
>
> If you don't see the panel on the right, choose **Workspace › Toggle Right Panel** (`Ctrl+Alt+0`).


### Line it up in time (delay)

Sound travels about one metre every 3 milliseconds. Without a delay, people near a zone's speakers can hear the sound twice: once from the zone and a moment later from the main speakers.

- With **Manual** off, ACE works out the delay from the plan and shows it as **auto … ms**. It measures from the zone's speaker dots to the middle of the zone, so put the dots where the speakers really are. A zone with no dots gets no delay.
- The automatic delay is a starting point. Listen from the zone. If you hear an echo, tick **Manual** and drag the slider (0 to 200 ms) until the zone and the main speakers sound like one.

### Change the tone (EQ)

Each zone has its own tone controls. They change the sound of that zone only, never the main speakers or the other zones.

In **Output › Venues…**, click the zone on the plan. Under **Tone**:

- **Low cut** takes out rumble and boom that small speakers can't play. Choose **Off**, **80 Hz**, **120 Hz** or **150 Hz**. **120 Hz** suits small speakers in a foyer.
- **Bass** turns the low sounds down or up, from −12 to +12 dB.
- **Middle** turns the middle sounds, where voices are, down or up. **Frequency** picks which part: lower for warmth, higher to make words clearer. It starts at 1.0 kHz.
- **Treble** turns the high sounds down or up. Turn it down if the zone sounds harsh, up if it sounds dull.
- **Flat** puts every tone control back to the start.

Small moves, 2 or 3 dB, are usually enough. Tone changes play straight away and are saved with the venue, like the level and the delay.

### Good to know

- Changes to the zones of the venue that is switched on play straight away.
- ACE can play up to 12 zones. Another one shows **too many zones or languages — not routed.**
- The room plan is 20 m wide and 30 m deep, and each new zone is 4 m square. You can move zones and speakers, but not resize them.
- You can drag the person on the plan, but it doesn't change the sound.

---

<a id="help-venues"></a>

## Venues: save a room's set-up

*Save which displays, speakers and zones a room uses, switch rooms in one click, and copy venues between a Mac and a PC.*

A venue is a saved set-up for one room: which display each screen goes to, which screens are switched off, which audio devices play the main speakers, the stage monitor and the translations, and the room's [zones](#help-room-zones). If this computer is used in more than one room, for example the main hall on Sunday and the chapel midweek, make a venue for each and switch in one click.

A venue here is not the Venue plan. Venues work on every plan.

### Save a venue

1. Set up the room first: the screens in **Output › Screen Setup…**, and the speakers under **Audio** in the same window.
2. Open **Output › Venues…**.
3. Type a name in **New venue name…** at the top left and press Return.

The new venue keeps the screens and audio as they are now. Its details are on the right: **OUTPUTS** lists the display each screen uses.

> **On a Mac**
>
> The Venues shortcut is `⇧⌘V`.

> **On Windows**
>
> The Venues shortcut is `Ctrl+Shift+V`.


### Switch to a venue

1. Open **Output › Venues…**.
2. Pick the venue on the left.
3. Click **Switch to this venue**.

The screens move to the venue's displays, the audio goes to the venue's devices and its zones start playing. The venue that's on shows **ACTIVE**. When ACE starts, it comes back with the audio and zones of the active venue.

### What a venue keeps up to date

- **Audio:** what you change under **Audio** in Screen Setup is saved into the active venue straight away.
- **Zones:** what you change under **STAGE LAYOUT** is saved as you go.
- **Screens:** a venue keeps the displays it had when you made it. Moving a screen in Screen Setup later doesn't change the venue. To save the new displays, make a new venue. Its zones start empty.

### Detection language

Under **DETECTION**, **LANGUAGE** gives a venue its own listening language, for example Spanish for a Spanish service. **Use global setting** leaves your Detection setting as it is. When you switch to a venue with a different language, ACE asks first: **Apply venue** or **Keep global**.

### Rename or delete

Pick the venue, then click the pencil to rename it or the bin to delete it. Deleting happens at once and can't be undone.

To stop using the active venue without deleting it, click **Stop using this venue**. ACE keeps the venue but no longer sets it up when it opens. Your screens stay as they are, and the venue's zones are turned off.

### Share venues between your computers

With **Venue** and the [shared library](#help-shared-library) turned on, a venue you save on one computer appears on every computer signed in to your church's account, Mac and PC alike. There's nothing to copy.

- **The room is shared:** the name, the zones with their level, delay and tone, Spatial Audio and where each language sounds, and the detection language. Change one on any computer and the others get it at their next sync.
- **Each computer keeps its own screens and audio devices.** Pick them once on each computer. A change on another computer never moves them.
- A venue that comes from another computer leaves this computer's screens as they are until you pick them.

Without the shared library, copy the file by hand, as below.

### Copy venues between a Mac and a PC

ACE keeps every venue in one file, `venues.json`. ACE on a Mac and ACE on a PC read the same file, so you can copy it from one computer to the other.

1. Quit ACE on both computers.
2. Find `venues.json` on the computer that has the venues (the folders are below).
3. Copy it into the same folder on the other computer, for example with a USB stick.
4. Open ACE.

Where the file is:

- **Mac:** in Finder, choose **Go › Go to Folder…** and type `~/Library/Application Support/ACE`.
- **PC:** type `%APPDATA%\ACE Suites\ACE Presenter\ACE` in the File Explorer address bar.

The file holds all your venues, so copying it replaces the venues on the other computer.

The names, the zones with their level and delay, and the detection language come across as they are. The rest belongs to the computer that made the venue:

- **Audio devices:** another computer's devices show as not connected, and the main speakers play on this computer's default output. Pick this computer's devices under **Audio**, for the zones too.
- **Screens:** each computer names its displays its own way.

> **On a Mac**
>
> Switching to a venue made on a PC leaves this Mac's screens as they are. Choose their displays in Screen Setup and save the venue again.

> **On Windows**
>
> A venue made on a Mac says **Made on a Mac: switching to this venue leaves this PC's screens as they are.**
>
> The choice of each output's channels for the main speakers, the stage monitor and the languages is Mac only in 3.0, and so is **METAL TOGGLES**. A venue keeps them for the Mac, and the Venues window says so.

---

<a id="help-free-watermark"></a>

## The ACE FREE mark

*What the ACE FREE mark is, where it appears on the Free plan, and how to remove it.*

On the Free plan, ACE shows a small mark: the ACE logo with **ACE FREE** under it. It fades in for about 8 seconds every 30 seconds, in a different corner each time, and then fades away. Every screen and feed shows it in the same corner at the same moment.

### Where it appears

On the Free plan, the mark is on:

- the room's screens;
- the live stream, on every destination, the vertical one included;
- video feeds such as NDI, and the transparent overlay feed. On a feed with transparency, the mark is keyed too.

> **On a Mac**
>
> Syphon and SDI feeds carry it as well.


### Remove it

Sign in with a Pro or Venue plan. The mark goes from every screen and feed straight away; you don't need to restart anything. See [plans](#help-plans).

### If you used ACE before 3.0

If this computer already had ACE set up before it updated to 3.0, it gets six months of grace from the day 3.0 came out. During that time the stream, recordings and video feeds stay clean, as they were before 3.0. The room's screens show the mark, as they did before.

When the six months end, the mark appears on every output of a Free computer. A new install of ACE gets the Free plan's rules straight away, with no grace.

> **Note:** The grace belongs to the computer, not to the person. A copy of ACE installed fresh on another computer starts on the new rules.

### If it doesn't work

- **You're on Pro or Venue but still see the mark.** Check that you're signed in on this computer, with the account that has the plan.
- **The mark is on the stream, but your church used ACE before 3.0.** The grace only covers computers that had ACE set up before updating. It also ends six months after 3.0 came out.
