# Streaming

<a id="help-stream-panel"></a>

## Use the Stream panel

*Open the Stream panel, find your way around its seven pages, and go live or stop.*

The Stream panel holds everything about your live stream: where it goes, its sound and picture, recording, captions and the schedule.

### Open it

Choose **Output › Stream…**.

In the **Stream** layout, the red **STREAM** button in the toolbar opens it too. It reads **LIVE** while you're streaming.

### The top bar

The bar along the top is always there, whatever page is open:

- The pill says how the stream is doing: **OFF AIR**, **CONNECTING…**, **● LIVE · 2 OF 2**, **1 OF 2 LIVE** (one destination isn't getting through), **RECONNECTING** or **NOT SENDING**.
- **DELAY** shows a broadcast delay, and **TEST** shows test mode is on.
- Next to it: how long you've been on air and the picture size, or the next scheduled Go Live.
- **Preset** loads a saved set of destinations and settings, like "Sunday YouTube + Facebook".
- The big button is **● Go live**, or **■ Stop stream** while you're on air. **Stop stream** stops every destination, the vertical stream included.

### The seven pages

| Page | What's on it |
|---|---|
| **Destinations** | Where the stream goes, and **Test the connection** |
| **Sound** | What goes out, loudness and microphone clean-up |
| **Video** | Which screen the stream shows, the camera, size, frame rate and bitrate |
| **Recording** | Record Program, the recordings folder, split files and ISO |
| **Captions & chapters** | Live captions on the stream, and YouTube chapters |
| **Extra outputs** | The vertical 9:16 stream and the clean feed |
| **Schedule & control** | Broadcast delay, test mode, the schedule and holding screens |

Each page shows a small sign in the list, such as coloured dots for destinations, **● REC** while recording, or **MUTED**.

Under the list, **HOLDING SCREENS** puts **Starting soon**, **Be right back** or **Thank you for watching** on the stream in one click. The sound carries on. Click it again to take it off.

### Keyboard

> **On a Mac**
>
> - `⌘1` to `⌘7` open the seven pages, in the order above.
> - `↑` and `↓` move through the page list.
> - `Esc` closes the panel.

> **On Windows**
>
> - `Ctrl+1` to `Ctrl+7` open the seven pages, in the order above.
> - `↑` and `↓` move through the page list.
> - `Esc` closes the panel.


> **Important:** `Return` never goes live. Going live is always a click on **● Go live**.

### Other ways to start the stream

A cue, a scene or the schedule on **Schedule & control** can start the stream too, with the same destinations and settings. A scene always asks "Go live now?" first. See [Scenes](#help-scenes).

### Plans

Free can stream on one service day a week, to one destination, with the ACE FREE mark. Pro and Venue stream any day, to up to 4 destinations at once. Stream health and recording need Pro or Venue. See [plans](#help-plans).

---

<a id="help-stream-destinations"></a>

## Stream to YouTube, Facebook or another service

*Add the places your stream goes, with the server address and stream key each service gives you.*

A destination is one place your stream goes, such as your YouTube channel or your Facebook page. Each service gives you two things to copy into ACE: a **server address** and a **stream key**.

### Add a destination

1. In YouTube Studio, Facebook or your streaming service, start setting up a live stream and find its server address (sometimes called the stream URL) and stream key.
2. In ACE, open the Stream panel and go to **Destinations**. See [Use the Stream panel](#help-stream-panel).
3. Click **+ Add destination**. A new card opens for editing.
4. Paste the server address into the address field. It starts with `rtmp://`, `rtmps://` or `srt://`.
5. Paste the stream key into the key field. Use the eye button to check it.
6. Give it a name if you like. ACE suggests one, such as YouTube or Facebook, from the address.
7. Click **Done**. The card says **Ready** when it has everything.

> **On a Mac**
>
> The fields are labelled **Name**, **Server URL** and **Stream Key**.

> **On Windows**
>
> The address field shows `rtmp://… / srt://…` and the key field shows **stream key** until you type.


Make sure the switch on the card is on. Only destinations that are on go live.

> **Important:** Treat a stream key like a password. Anyone who has it can stream to your channel.

> **On a Mac**
>
> ACE keeps stream keys in your Mac's Keychain.

> **On Windows**
>
> ACE keeps stream keys sealed on this PC.


### SRT addresses

If your service gives you an `srt://` address, the card asks for a **Stream ID**, a **Passphrase** and a **Latency** instead of a stream key. Copy them from your service; leave a field empty if the service didn't give you one.

> **On Windows**
>
> SRT needs a newer streaming part that not every Windows build has yet. If an `srt://` destination won't connect, use the service's RTMP or RTMPS address instead.


### Several places at once

Pro and Venue can stream to up to 4 destinations at the same time. Free streams to one, with the ACE FREE mark. See [plans](#help-plans).

ACE makes the picture once, but each destination uses its own share of your internet upload. The top of the **Destinations** page shows roughly how much upload you need. Click **Test the connection** before the service to check each server and your upload.

### More on each card

Click **Edit** on a card to find:

- A backup server, for services that have one, such as YouTube. Where ACE knows it, **Use** fills it in. It takes the same stream key. Needs Pro or Venue.
- **Test destination (unlisted or private key)**: for rehearsals. Test mode streams only to test destinations, and **Go live** never does.
- **Output**: a different size, bitrate or codec for this one destination.

### If it doesn't work

See [Fix streaming problems](#help-stream-troubleshoot).

---

<a id="help-recording"></a>

## Record the service

*Record the sermon with its words, make AI sermon notes, record what the stream shows to a file, and choose where recordings go.*

ACE can record in two ways:

- **The sermon:** the audio ACE listens to, together with the words it hears. This works on every plan.
- **The program:** the same picture and sound your stream carries, as a video file. This needs Pro or Venue.

### Record the sermon

1. Click **REC** in the toolbar. While it records, it shows the time.
2. Click it again to stop.

ACE writes down the words while listening runs, so start listening too if you want a transcript. To save only the words without the audio, right-click **REC** and turn on **Transcript only (no audio)** before you start.

> **On Windows**
>
> The audio is saved while on-device listening runs. With cloud speech (Deepgram), only the words are saved.


#### Past recordings

> **On a Mac**
>
> Right-click **REC** and choose **Past Recordings…**.

> **On Windows**
>
> Choose **Editors › Past Recordings…**, or right-click **REC**.


Each recording has these buttons:

- The folder button shows the audio file.
- **Captions** saves the chapter markers as captions (SRT or VTT).
- **Transcript** saves the words as text (TXT and SRT).
- **AI Notes** makes structured sermon notes from the transcript, saved as a text file. Free includes one set a month; Pro and Venue include more. See [What each plan includes](#help-plans).

### Record the program

You don't have to be streaming to record the program.

1. Open the Stream panel and go to **Recording**. See [Use the Stream panel](#help-stream-panel).
2. Under **Program Recording**, choose the **Resolution**, **Frame rate** and **Format**. **H.264** suits most people. The ProRes formats are for editing and make very large files.
3. Click **Record Program**. The time counts up, and the page list shows **● REC**.
4. Click **Stop Recording** when you're done. Wait while it says **Finishing the file…**.
5. The page shows **Saved:** and the file name.

> **On a Mac**
>
> Click **Show in Finder** to find the file.

> **On Windows**
>
> Click **Show in Explorer** to find the file.


> **Tip:** **ProRes 4444 (transparent)** records the words, lower thirds and logo on a clear background, without the camera, so an editor can lay them over their own footage.

### Choose where recordings go

Under **Save to**, recordings go to **ACE Recordings (default)** until you click **Choose…** and pick another folder, such as an external drive. **Use Default** goes back.

If the folder you chose can't be found, for example the drive isn't plugged in, ACE records to the default folder instead and says so.

### Split long recordings

Under **Split files**, choose **By size** or **By length** to save a long service as several files, one after another. Nothing is lost between them.

### Record each screen (ISO)

Under **Also record each screen (ISO)**, tick the screens you want. Each goes to its own file. They start and stop with **Record Program**, and every file begins on the same frame, which makes editing easier.

### Disk space

Before you start, and again while recording, ACE warns when the drive is getting full, for example "Room for about 40 min of recording on this drive." If the drive fills, recording stops.

### More recording options

- On this page, **Separate audio tracks** keeps the microphone and ACE's own sound on their own tracks, for editing afterwards.
- On **Extra outputs**, the **Vertical 9:16** picture for Shorts, Reels and TikTok can be recorded too: turn on **Record it with Record Program**.
- The **clean feed** on **Extra outputs** sends the words and graphics without background, media or camera as a separate source. See [Send video to other systems](#help-video-outputs).

### Plans

Sermon recording and past recordings work on every plan. Record Program and ISO need Pro or Venue. If this computer had ACE before 3.0, you keep recording for six months after 3.0 came out. See [plans](#help-plans).

---

<a id="help-stream-troubleshoot"></a>

## Fix streaming problems

*Quick fixes when the stream won't start, keeps dropping, falls behind or looks wrong.*

Start with the pill in the Stream panel's top bar and the line under each destination. They say what's wrong and whose problem it is: your internet, this computer, or the server.

### Go live does nothing, or a destination says "Needs a key"

- Open **Destinations** and check each card says **Ready**. **Needs a server** or **Needs a key** means something is missing. See [Stream to YouTube, Facebook or another service](#help-stream-destinations).
- Check the switch on the card is on.
- If **TEST** shows in the top bar, test mode is on: only test destinations receive the stream. Turn it off on **Schedule & control**.

### "This week's service day is used"

ACE Free streams on one day a week. The next day opens on Monday. Pro and Venue have no weekly limit. See [plans](#help-plans).

### The pill says CONNECTING… or RECONNECTING

- Check the internet connection. ACE keeps trying by itself; each destination reconnects on its own.
- Check the stream key. Some services give a new key for each event.
- Click **Test the connection** on **Destinations** to see whether each server can be reached.

### "Can't keep up", "Slow upload" or "Low bandwidth"

Your upload can't carry the stream. On the **Video** page, lower the bitrate, or stream to fewer places at once. A destination that can't keep up drops its picture briefly to catch up; the others carry on.

### "Dropping frames"

If the line says this computer isn't making frames fast enough, the internet is not the cause. Close other apps, or stream at 720p.

### 1 OF 2 LIVE

One destination isn't getting through. Look at its card for the reason; the others are fine.

### No sound on the stream

Open **Sound**. If the page list says **MUTED**, the stream's sound is muted. Check the input you chose there.

### The lyrics are full screen instead of a bar

On **Video**, check which screen **Stream shows**, and give that screen a lower-third theme. See [Show lower thirds](#help-lower-thirds).

### The ACE FREE mark is on the stream

That's the Free plan. Sign in with Pro or Venue to remove it. See [The ACE FREE mark](#help-free-watermark).

### Viewers see things late

A broadcast delay may be on: the top bar shows **DELAY**. Change it on **Schedule & control**. Streaming services add their own delay on top.

> **On Windows**
>
> ## The Stream panel says this build has no streaming encoder
>
> This copy of ACE was built without streaming. Install ACE from [ace-presenter.app](https://www.ace-presenter.app/) to get the full version.
