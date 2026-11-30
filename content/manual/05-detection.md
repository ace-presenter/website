# Detection

<a id="help-detection-overview"></a>

## Let ACE follow the service

*Turn on listening so ACE moves song lyrics and finds Bible verses as they are sung and spoken.*

ACE can listen to the service and keep up with it: it moves song lyrics as people sing, and finds Bible verses the preacher names or reads.

### Start listening

> **On a Mac**
>
> 1. Click **START** in the toolbar, or click the **IDLE** pill at the top. You can also choose **Detection › Toggle Listening** (`⇧⌘L`).

> **On Windows**
>
> 1. Click **START** in the toolbar, or click the **IDLE** pill at the top. You can also choose **Detection › Toggle Listening**.

2. Pick what to listen for with the buttons next to **START**: **AUTO** (songs and Bible), **SONG** or **BIBLE**.
3. The pill reads **LISTENING**. Click **STOP** to stop.

Before the service, check that ACE hears the right microphone. See [Choose the microphone](#help-detection-audio-input).

### Follow, suggest or hold

The **FOLLOW**, **SUGGEST** and **HOLD** buttons beside the **LISTENING** pill decide what detection may do:

- **FOLLOW**: ACE takes songs and verses live and moves the slides by itself.
- **SUGGEST**: ACE keeps listening but never changes the screens. It shows what it heard under **DETECTION SUGGESTS**; click **TAKE LIVE** to use it.
- **HOLD**: ACE keeps listening but leaves the screens to you.

> **On a Mac**
>
> Shortcuts: `⇧⌘F` follow, `⇧⌘S` suggest, `⇧⌘H` hold. `⌥↩` takes a suggestion live and `Esc` dismisses it.

> **On Windows**
>
> Shortcuts: `Ctrl+Shift+F` follow, `Ctrl+Shift+S` suggest, `Ctrl+Shift+H` hold. `Alt+Enter` takes a suggestion live and `Esc` dismisses it.


### If ACE moves the wrong way

After an automatic move, a message offers to undo it. You can also choose **Detection › Undo Automatic Move** within 30 seconds.

### Plans

| Plan | Listening |
|---|---|
| Free | One service day a week |
| Pro and Venue | Unlimited |

On Free, the first day you start listening in a week (Monday to Sunday) becomes that week's service day, open until midnight. Something already running at midnight keeps running. For the rest of the week, ACE says **This week's service day is used** and names the day the next one opens. If you used ACE before 3.0, you keep unlimited listening for 6 months. See [plans](#help-plans).

---

<a id="help-detection-audio-input"></a>

## Choose the microphone ACE listens to

*Pick the microphone or sound desk input for detection, and check that ACE hears the voices.*

Detection is only as good as what it hears. Choose the right input before the service, then check the level.

### Choose the input

> **On a Mac**
>
> 1. Choose **Detection › Detection Settings…** (`⌥⌘,`).

> **On Windows**
>
> 1. Choose **Detection › Detection Settings…** (`Ctrl+Alt+,`).

2. Under **Audio Input**, open the menu and pick your microphone or audio interface. **System default** uses the computer's own default input.
3. If the interface has several inputs, use **Listen to** to pick only the ones that carry voices, such as **Inputs 1–2**. **All inputs, mixed together** hears everything.
4. If ACE is listening, it asks **Restart listening?** first, because listening stops for about 10 seconds. Click **Restart listening**.

> **Tip:** Songs are heard best through a vocals-only send from the sound desk: the lead and choir mics, with no band, into its own input.

### Check the level

Start listening, then look under **Audio Input** in Detection Settings.

- A line says what ACE hears, such as **Input is good — ACE can hear the voices.**, **Mostly music — ACE will miss words.**, **Too quiet for ACE to hear the words well.**, **Too loud — the input is distorting.** or **No sound is reaching ACE.** The numbers under it show the loudest peak and how much is voice or music. A fix appears under any problem.
- **Voices clear** means the voices stand out. **Band louder than voices — use a vocals-only send** means they don't.
- The **LISTENING** pill has small bars that move with the sound. Amber bars mean almost nothing is arriving. An amber warning sign beside the pill means the input needs attention; point at it to read why.

### If the pill changes

| Pill | What it means |
|---|---|
| **NO WORDS** | Sound is arriving, but no words for 15 seconds. Fine during an instrumental; otherwise check the input and the mic gain. |
| **BUILT-IN MIC** | The chosen input isn't connected, so ACE is using another one. Reconnect it, or choose an input. |
| **MIC LOST** | The microphone was lost. Check the cable or interface, then click the pill to try again. |

Choosing an input works on every plan. Listening itself is one service day a week on Free. See [plans](#help-plans).

---

<a id="help-song-detection"></a>

## Follow songs automatically

*Let ACE find the song being sung and move its lyric slides, including when the band plays live.*

ACE listens to the words being sung, works out which song it is, and moves its slides as the song goes, chorus repeats included.

### Get ready

1. Put the day's songs in the plan. ACE can also find songs in your Library, but it is most reliable with the day's set loaded. See [Build a service](#help-build-a-service).
2. Choose **AUTO** or **SONG** next to **START**.
3. Start listening. See [Let ACE follow the service](#help-detection-overview).

When ACE is sure of a song, it takes it live (in **FOLLOW**) or offers it (in **SUGGEST**). It waits until one song is clearly ahead, so the first slide can take a few lines.

### A band playing live

ACE follows the words, so a band playing live works with no recording. A vocals-only send from the sound desk helps most. See [Choose the microphone](#help-detection-audio-input).

To tune it, look under **Song matching** in **Detection Settings**:

- **Cautious**, **Balanced** or **Eager**: how sure ACE must be before it changes song. **Balanced** suits most services. If the wrong song is picked, choose **Cautious**.
- **Expect the next song in the plan**: the song after the current one is found a little sooner.
- **Follow the song's structure**: slides follow the song's order as well as the words, so the right chorus repeat goes up.
- **Match sung words to the sound**: see [Match sung words to the sound](#help-match-sung-words).

### Songs that aren't in ACE

Under **Online Song ID**, **Look up unknown songs online** asks an online service to name a song that isn't in your plan or Library. If the song is in your Library, ACE adds it to the plan but doesn't take it live. If not, a message offers **Find on SongSelect** so you can import it under your CCLI licence. ACE never copies lyrics from the internet.

It names the song only, never its lyrics, and nothing goes live on its own.

> **On a Mac**
>
> To identify the song, ACE sends a short transcript and about 10 seconds of audio to the online service.

> **On Windows**
>
> To identify the song, ACE sends a short transcript to the online service.


Free includes 10 lookups a month. When they're used up, ACE offers Pro, and detection on your computer carries on as usual. Pro and Venue include more lookups. See [What each plan includes](#help-plans).

### Your own recordings (Song Bank)

The Song Bank recognises a recording you play, such as a backing track, by its sound. It matches that exact recording, never live singing. It helps when the song is in a language speech recognition can't follow.

> **On a Mac**
>
> Under **Song Bank — Acoustic ID**, click **Build from audio files…** and choose recordings you own. Restart listening afterwards.

> **On Windows**
>
> Under **Song Bank — Acoustic ID**, click **Add recordings…** and choose recordings you own. They are used as soon as they're added.


The Song Bank needs Venue. The recordings never leave the computer.

---

<a id="help-match-sung-words"></a>

## Match sung words to the sound

*Help ACE find songs sooner by comparing the sound of the singing with each song's lyrics.*

New in 3.0. Speech recognition turns singing into words, and words sung by a choir or over a loud band often come through unclear. With this setting on, ACE also compares the sound of the singing with the lyrics of each song it knows. Songs are found sooner, and slides keep up better when the words are hard to make out.

### Turn it on or off

> **On a Mac**
>
> 1. Choose **Detection › Detection Settings…** (`⌥⌘,`).

> **On Windows**
>
> 1. Choose **Detection › Detection Settings…** (`Ctrl+Alt+,`).

2. Under **Song matching**, find **Match sung words to the sound**.
3. Switch it on or off. You don't need to restart listening.

It is on by default.

### What it does

- It works only while ACE is listening.
- It uses your songs' own lyrics: the songs in your plan and your Library. A song ACE doesn't have can't be matched this way.
- It adds to the words ACE hears. It doesn't replace them.
- It uses a little more of the computer's graphics processor. On an older computer, you can turn it off and song detection still works from the words alone.

### If it is greyed out

The note **Not available in this copy of ACE: its sound model isn't installed.** means this copy of ACE doesn't have the part it needs. Song detection still works from the words.

It works on every plan, within listening's limits: one service day a week on Free. See [plans](#help-plans).

---

<a id="help-bible-detection"></a>

## Find verses the preacher says

*Let ACE hear a Bible reference or a quoted verse and bring it up for you.*

While ACE is listening in **AUTO** or **BIBLE**, it picks out Bible references and verses the preacher reads.

### When a reference is said

When the preacher says a reference such as "John three sixteen" or "John chapter three, verse sixteen":

- If that passage is already in your plan, ACE takes it live (in **FOLLOW**). A message says what went on screen and offers to undo it.

> **On a Mac**
>
> - If it isn't in the plan, it appears in the Bible workspace as **DETECTED**. Click **Show** to put it on the screens.

> **On Windows**
>
> - If it isn't in the plan, it appears in the Bible workspace as **Detected:** with the reference. Click **Show** to put it on the screens.

- A chapter on its own ("turn to Romans 8") is only offered, never put up, until a verse is said.
- A reference mentioned in passing ("my favourite verse is…") is held back and only offered.

> **Tip:** Add the day's readings to the plan before the service, so a spoken reference goes straight to its cue.

To put a heard verse with no cue straight on the screens, turn on **Send a heard verse straight to Program** under **Spoken Scripture** in Detection Settings. It is off by default, so you see a verse before the congregation does.

### When a verse is quoted

If the preacher reads a verse's words without saying where it is, ACE can still recognise a close reading. It is handled like a spoken reference: taken live if that passage is in your plan, otherwise shown in the Bible workspace. A looser quote or paraphrase appears under **SUGGESTED VERSES** in the Bible workspace. Click **Show** to put one up, or **CLEAR** to dismiss them all.

### Moving through a reading

When a verse is on screen, the preacher can move the reading by saying where to go. For now ACE understands this in English only; other languages come in a later update. These always work while ACE listens for scripture:

| Say | Where the reading goes |
|---|---|
| "the next verse", "the verse after that" | The next verse |
| "the previous verse", "the verse before that" | The verse before |
| "skip two verses", "jump ahead two verses", "go down two verses", "forward two verses", "two verses later" | Two verses on |
| "go back two verses", "go up two verses", "two verses back", "two verses earlier" | Two verses back |
| "the verse after next" | Two verses on |
| "the next two verses", "two more verses" | The next verse, and the reading carries on from there |
| "the next chapter", "the previous chapter", "back two chapters" | The chapter is offered, not shown |

Any number up to ten works, for example "skip three verses" or "go back five verses". A move stays in the chapter on screen.

Under **Spoken Verse Navigation** in Detection Settings, **Let the preacher move the reading** adds looser phrases. It is off by default. With it on:

- **One verse on:** "next verse", "read on", "keep reading", "keep going", "carry on", "carry on reading", "continue reading", "let's continue", "on to the next one", "go to the next verse", "look at the next verse"
- **One verse back:** "previous verse", "go back a verse", "back a verse", "back up a verse", "one verse back", "the verse before this"

Quoting the passage doesn't move it: "the verse says…", "this verse says…" or "that same verse" leave the reading where it is.

### With a licensed translation on screen

When a licensed online Bible is on screen, ACE listens with a built-in Bible in the same language, then shows the verse in your licensed translation once its chapter has loaded. That needs the internet.

If the chapter can't load in time, the verse is only offered, in the built-in Bible's words. A note under it names the Bible shown and says yours couldn't load.

Bible detection is part of listening: one service day a week on Free, unlimited on Pro and Venue. See [plans](#help-plans).

---

<a id="help-detection-models"></a>

## Choose speech recognition and language

*Pick how ACE turns speech into words, which speech model it uses, and the language of your service.*

Speech recognition turns what ACE hears into words. These settings are in Detection Settings.

> **On a Mac**
>
> To open it, choose **Detection › Detection Settings…** (`⌥⌘,`).

> **On Windows**
>
> To open it, choose **Detection › Detection Settings…** (`Ctrl+Alt+,`).


### Backend

| Choice | What it is | Plan |
|---|---|---|
| **WhisperKit (on-device)** | The default on Free. Runs on this computer, works offline, free and private. | Every plan |
| **Deepgram (cloud)** | Online speech recognition for speech and scripture. Needs you to be signed in. The default on Pro and Venue: the fastest detection. | Pro (300 minutes a month) or Venue (900); on Free, only minutes you already bought |

> **On a Mac**
>
> On macOS 26, you can also choose **Apple Speech (on-device)**: free and private, and the most accurate ACE measured for preaching and scripture. It isn't used for Arabic, Russian or African languages; ACE uses its own model for those.

> **On Windows**
>
> Apple Speech isn't available on Windows.


If ACE is listening when you change the backend, it asks first, because listening stops for about 10 seconds.

#### Cloud minutes

While you listen with **Deepgram (cloud)**, ACE counts the minutes against your plan's monthly allowance.

To see what is left, pick **Deepgram (cloud)** in Detection Settings: under **Deepgram Cloud** it says, for example, "Cloud minutes: 240 of 300 left this month", with "+ 120 bought" on the end when you have bought minutes. Without an internet connection it shows no number.

- Once you have used about 80% of the month's minutes, a message says how many are left. It shows once a month.
- When the minutes run out, ACE switches back to **WhisperKit (on-device)** by itself, so listening carries on, and a window says the monthly limit is reached. On Pro it offers **Buy 300 minutes**, **Buy 900 minutes** or **Upgrade to Venue**; on Venue, the two Buy buttons. Click **Keep on-device** to carry on without them.
- If the cloud can't be reached, for example with no internet, ACE switches to **WhisperKit (on-device)** by itself and says so. It tries the cloud again the next time it opens.

On Free, cloud speech isn't included and there's no trial. If you bought minutes before, you can still use them: Detection Settings shows how many are left, for example "ACE Free: 42 bought cloud minutes left." When they're used up, ACE shows the plans instead. Free can't buy more minutes.

On-device speech recognition is never counted.

### Speech model

With **WhisperKit (on-device)**, choose under **Detection model**:

- **Automatic (recommended)**: ACE uses Large v3 Turbo where the computer keeps up, and Base where it doesn't.
- **Large v3 Turbo — Multilingual**: the most accurate, and best for songs. Needs a fast computer.
- **Base — Multilingual**: faster, and fine on any computer.

Both come with ACE, so there is nothing to download. **RUNNING** marks the model in use and **NEXT START** the one that loads next time. To switch now, click **Apply now (listening pauses ~10 s)**, or wait until you next start listening.

> **On Windows**
>
> **Choose file…** lets you use a speech model file you already have.


If the pill reads **FALLING BEHIND**, the computer can't keep up. Choose **Base**. With **Automatic**, ACE moves to Base by itself when it falls behind during a service.

### Language

Open the **Language** menu and choose:

- **English (default)**.
- **Auto (multilingual)**: ACE works out the language as it goes. A little slower, and useful for bilingual services.
- A single language, if your service is always in it.

Some languages, such as Yoruba, Igbo, Hausa and Swahili, need Large v3 Turbo. **Automatic** uses it for them on any computer. If you chose Base yourself, a note asks you to choose Large v3 Turbo.

> **On a Mac**
>
> A ✨ beside a language means ACE knows extra church words in it.


On-device speech recognition works on every plan, within listening's limits. See [plans](#help-plans).
