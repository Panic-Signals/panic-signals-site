---
title: Differences from Maschine
order: 3
description: What works the same, what works differently, what isn't there yet, and what happens to your files.
maschine: ['the Maschine 3 Software Manual']
---

## What works the same

Most of Maschine is there and works as NI's manual describes:

- the **Ideas view** (scenes and patterns) and the **Song view** (sections);
- groups of 16 sounds, the **pattern editor** and **piano roll**, with velocity,
  probability and MIDI controller lanes;
- the **Sampler**, sampling, slicing and time-stretching;
- the **drum synths**, Bass Synth, Poly Synth, the **effects** and the **Perform FX**;
- **Note Repeat and the Arpeggiator**, scales and chords, Euclidean patterns;
- **Lock** snapshots, **Macros**, automation recorded from the knobs;
- the **Browser** (<kbd>F4</kbd>), with your Maschine library if Maschine 3 is
  installed;
- Maschine's keyboard shortcuts, including Take and Step undo.

### Looping part of a song

In the Song view, click **Loop** in the transport to show a highlighted loop range in the
timeline. Song playback repeats the arrangement inside this range.

<figure class="screenshot">
  <img src="/manual/screenshots/song-loop-region.png" alt="Song view showing the highlighted loop range from bar 5 through bar 12 in the timeline." loading="lazy" />
  <figcaption>The Song loop range highlighted in the timeline.</figcaption>
</figure>

- Drag inside the highlighted range to move it.
- Drag either edge to resize it. The pointer changes to a horizontal resize pointer over
  the resize area.
- Moving and resizing snap to complete bars, and the range stays inside the arrangement.
- The loop state and range are saved with the project.

<figure class="screenshot">
  <img src="/manual/screenshots/song-loop-resize.png" alt="Song view showing the horizontal resize pointer over the right edge of the loop range." loading="lazy" />
  <figcaption>Hover over either loop edge to resize the range.</figcaption>
</figure>

DECKARD's versions of Maschine's instruments and effects are its own sound engines,
written to behave like Maschine's. They're close, but not identical.

## What works differently

<div class="split">

| In Maschine | In DECKARD |
| --- | --- |
| **AUTO** on the MK3 writes automation while you hold it. | **AUTO** is a switch: press it once to start writing, again to stop. |
| The controller screens look the way NI drew them. | The screens are drawn by DECKARD and can be [themed](/software/deckard/manual/themes-and-scripts). |
| The controller's behaviour is built in. | Each page is an editable script: **Controller ▸ Open Controller Scripts Folder**. |
| Pad pressure only shapes Note Repeat. | Each sound's **Pad Touch** setting can record pressure as aftertouch or a CC. See [Expressive recording](/software/deckard/manual/expression). |
| A plug-in's extra outputs reach the mixer by routing them into other sounds' audio inputs. | Each extra output gets its own mixer strip. See [Multi-output plug-ins](/software/deckard/manual/multi-output-plug-ins). |
| Plug-ins run on macOS and Windows. | Plug-ins run on macOS, Windows and Linux. DECKARD loads VST3 plug-ins, VST2 plug-ins that have a VST3 version, and Audio Units on macOS. On Linux, Windows plug-ins run through Wine and yabridge (**Preferences ▸ Plug-ins: Manager ▸ Windows plug-ins**). |
| **Edit ▸ Undo** steps back one at a time. | **Edit ▸ Undo History** also jumps back up to 30 steps at once. |

</div>

## Ratchets


A ratchet makes one note play several times inside its own length. Maschine has no
ratchets; in DECKARD every note can have one.

<figure class="screenshot">
  <img src="/manual/screenshots/ratchet-velocity.png" alt="The pattern editor with three notes on sound 1 and the Velocity lane under them. The first note is split by three thin lines into four hits, and its velocity stems step down from left to right. The second note is plain and has one stem. The third note is split into eight hits, and its stems step up." loading="lazy" />
  <figcaption>A four-hit ratchet falling, a plain note, and an eight-hit ratchet rising.</figcaption>
</figure>

- **Repeats** is how many times the note plays, from 1 (a plain note) to 16. The hits
  share the note's length evenly, so a longer note gives slower hits. Drag the note's
  end and the hits spread out or close up with it.
- **Shape** sets the hits' velocities:
  - **Flat:** every hit plays at the note's velocity.
  - **Down:** the first hit plays at the note's velocity, and each one after it is
    quieter, heading for the **Floor**.
  - **Up:** the first hit plays at the note's velocity, and each one after it is
    louder. The last hit plays at the **Ceiling**.
- **Floor** (0 to start with) and **Ceiling** (127 to start with) are where a falling
  or rising ratchet is heading. A Floor above the note's velocity, or a Ceiling below
  it, changes nothing.

To give a note a ratchet:

1. Select one or more notes in the pattern editor or piano roll.
2. Right-click one and open **Ratchet**.
3. Drag **Repeats**, or double-click it and type a number, and choose **Flat**,
   **Down** or **Up**. **Floor** and **Ceiling** are below.

You can also choose **Ratchet** in the list of lanes under the notes (with
**Velocity** and **Probability**) and drag a note's bar up or down to set its
Repeats.

Each hit after the first is drawn as a thin line across the note, and as a fainter
stem in the **Velocity** lane.

- **Probability** is rolled once for the whole note: all its hits play, or none do.
- Hits that would start after the pattern's end don't play.
- A note's pitch, slide and pressure curves carry on through the hits. They don't
  start again on each one.
- **Export MIDI** writes each hit as its own note.

On the MK3, ratchets are on the [Step and Events pages](/software/deckard/manual/maschine-mk3#ratchets-on-the-step-and-events-pages).



In Maschine, an audio loop always starts on the pattern's first beat. In DECKARD you
can slide it.

- **Drag the loop's waveform** in the pattern editor: its sound's row in the drum
  grid, or anywhere without a note in the piano roll. The waveform follows the
  pointer and its new place shows as bars, beats and sixteenths.
- It snaps to the grid. Hold <kbd>SHIFT</kbd> to move it freely.
- Each pattern places the same loop on its own.
- A recording from an external input isn't corrected for latency: drag a late take
  into place this way.

Maschine plays the loop from the first beat again.

## Pasting notes at the playhead

While the song is stopped, click the ruler above the pattern to put the playhead there.
<kbd>⌘V</kbd> then pastes the copied notes at the playhead, keeping their spacing, onto
the sounds they were copied from. The pattern only gets longer if the notes run past
its end.

Once you press play, <kbd>⌘V</kbd> pastes after the copied notes again until you put the
playhead in the pattern again. To paste somewhere else, right-click the note area and
choose **Paste**: the notes go where you clicked.

## The scale in the piano roll

The piano roll shows the scale chosen in the menu beside **QUANTIZE**. Rows of notes
in the scale are plain, and rows outside it are tinted with the sound's colour.

**Fold to Scale** hides the rows outside the scale, so every row you see is a note of
it:

<figure class="screenshot">
  <img src="/manual/screenshots/piano-roll-fold.png" alt="The piano roll folded to A Minor. The Fold to Scale button, three lines with a bracket closing on them, is lit at the bottom of the strip of mode buttons on the left. Every key is named, from E2 up to B3, with no sharps between them, and the A3 key is in the sound's colour. Four notes sit on the rows." loading="lazy" />
  <figcaption>Folded to A Minor: only the scale's notes have rows, and every key is named.</figcaption>
</figure>

- Click the **Fold to Scale** button, the last in the strip of mode buttons left of the
  sound list, or choose **View ▸ Fold to Scale**. Do the same again to see every note.
- A note outside the scale keeps its row, so folding never hides a note.
- Dragging a note up or down a row moves it one step of the scale, not one semitone.
- The controller does the same. The **PITCH** knob of the Events and Step pages, and
  the 4-D encoder's up and down in Keyboard mode, move each note one step of the
  scale. A note outside the scale goes to the nearest note of it first. With
  <kbd>SHIFT</kbd>, the 4-D encoder still moves notes by an octave.
- Every key is named when its row is tall enough.
- With the **Chromatic** scale, every note is in the scale and nothing folds.

When a [Sampler Preview](/software/deckard/manual/sampler-preview#key-and-root) finds
that a sample is in a key, the scale follows it.

## Without a controller

Three panels in the **View** menu do in the window what otherwise needs hardware:

- **View ▸ Note Repeat / Arp** switches Note Repeat and the Arpeggiator on and sets
  them. They work on the computer keyboard's notes (<kbd>⌘K</kbd>) as well as on pads.
- **View ▸ Lock** takes, recalls and morphs Lock snapshots.
- **View ▸ MIDI Monitor** lists what comes in on each MIDI input, the MK3's pads
  included, and what DECKARD sends to each output. It helps when setting up MPE
  keyboards and MIDI CC routes.

### Keyboard shortcuts for playback and recording

In the main window, press <kbd>Space</kbd> to play or stop. To play the current
scene or song from the beginning, press <kbd>Ctrl</kbd> + <kbd>Space</kbd>.

- <kbd>Shift</kbd> + <kbd>Space</kbd> starts playback and recording together. While playing,
  press it to turn recording on or off without stopping playback.
- From a stop, <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Space</kbd> counts in before recording from the
  beginning. Set the number of bars in **Preferences**. The shortcut always
  counts in for at least one bar.
- On the Sampling page, <kbd>Shift</kbd> + <kbd>Enter</kbd> plays or stops the selected sample.

## Session recording

DECKARD can record its own master output to a WAV file, for capturing a live set or
archiving a session. Maschine has nothing like it.

To record:

1. Choose **File ▸ Record Session to File…** and pick where to save it. This *arms*
   recording and opens the **Session Recorder** window with its live meters and
   waveform. Nothing is written yet, and the header reads **READY**.
2. Press **Play ▸** in the window, or <kbd>Space</kbd> while the window is focused, to
   start recording. The header reads **RECORDING SESSION**.
3. **Pause ⏸** (or <kbd>Space</kbd> again) holds the recording; the header reads
   **PAUSED**. Press **Play ▸** to carry on.
4. Choose **File ▸ Stop Session Recording**, or **Stop** in the window, when you're
   done. This finalizes the file. If you arm and stop without ever pressing **Play ▸**,
   no file is written.

Pausing holds the timer and leaves the paused time out of the file. Resuming carries on
into the same file, so the file holds exactly the audio recorded while playing, with the
paused spans left out.

The file is named `session-<project>-<date>-<time>.wav` to start with. DECKARD records
the **master bus**, after its level and pan, as **24-bit stereo at the engine's sample
rate**. Recording is independent of the song's transport: it captures exactly what you'd
hear at the master out, whether or not the song is playing.

### The Recorder window

**View ▸ Session Recorder** shows or hides the recorder. It's a fixed-size window with a
**📌 Pin** toggle, on to start with, that floats it above other windows so you can
glance at the timer while you work.

<figure class="screenshot narrow">
  <img src="/manual/screenshots/session-recorder.png" alt="The DECKARD Recorder window mid-recording. Its title bar reads DECKARD Recorder. Below, a red dot and RECORDING SESSION sit beside a highlighted 📌 Pin toggle. A large centred timer reads 00:42:17, and under it: started 22:14, 730.7 MB on disk, ~3h 51m left. A red scrolling stereo waveform fills the middle in two lanes, the left channel above the right. Green L and R level meters below read peak -1.3 dB and peak -2.6 dB. A line reads 48 kHz · 24-bit · stereo, then the file name session-night-run-2026-11-17-2214.wav, and a controls row with a Pause button and a Stop button." loading="lazy" />
  <figcaption>The Session Recorder window while recording.</figcaption>
</figure>

It shows:

- its state in the header — **READY**, **RECORDING SESSION** or **PAUSED**;
- a running **set timer**, counting up as HH:MM:SS, which holds while paused;
- a scrolling **stereo waveform** of the master output, the left channel above the right;
- **L** and **R** level meters with their **peak dB**;
- the **time remaining** before the recording has to stop;
- the sample rate and the file name;
- **Play ▸** / **Pause ⏸** and **Stop** controls.

### One recorder at a time

Session recording and the Sampler's own recorder share the engine's single master tap,
so only one can run at a time. While a session recording is going, sampling into the
**Sampler** is unavailable, and starting a session recording is unavailable while
you're sampling.

### When it stops on its own

A session records to one WAV file, and DECKARD keeps that file valid as it goes, so a
recording survives a crash. It also stops cleanly on its own when:

- free disk space nears the reserve set in **Preferences** (about 1 GB to start with);
- the file reaches the **4 GB** WAV size ceiling — it's a single file and isn't split;
- the audio device or the sample rate changes while it's recording.

### Preferences

**Preferences** has a **recording folder** and a **disk-reserve** (in MB) setting for
session recording.

## Precise slice placement and ZERO-X

In **Sampling ▸ SLICE**, turn on the **SLICE** tool and move the crosshair over the
waveform. The vertical placement guide shows exactly where a click will add a cut.
Zoom in to place a cut on an individual sample frame.

Turn on **ZERO-X** to snap the guide to a nearby zero crossing. The guide shows the
snapped position before you click. **ZERO-X** works in all six slicing modes, for
automatically generated cuts, new cuts you place, and markers you drag. If there is
no nearby crossing, the cut stays at the requested position.

<figure class="screenshot narrow">
  <img src="/manual/screenshots/zero-x-crosshair.png" alt="Sampling waveform with ZERO-X enabled. The crosshair is just to the right of the red placement guide, which is aligned with a zero crossing." loading="lazy" />
  <figcaption>With ZERO-X on, the placement guide shows where the cut will snap before you click.</figcaption>
</figure>

Turning **ZERO-X** on also snaps eligible existing markers without regenerating the
slice layout or closing removed gaps. You can undo that adjustment in one step.
Turning **ZERO-X** off leaves your markers where they are.

### Removing a slice divider

With **REMOVE** enabled, click a divider between two slices to remove the boundary
and merge the slices into one continuous slice. Clicking a slice's start divider
joins it to the slice before it; clicking its end divider joins the following slice
to it. The audio does not move, and the merge can be undone.

Clicking inside a slice still removes that slice while preserving its disabled gap.
Click the disabled region again to restore the removed slice and its original
boundaries.

## Sampling from another app

In **Sampling ▸ RECORD**, DECKARD has a fourth **SOURCE**, **App**, beside **Ext. Ster.**,
**Ext. Mono** and **Internal**. It records what another application plays, such as a
browser, Spotify or Apple Music, with no loopback driver to install. Maschine has nothing
like it.

<figure class="screenshot">
  <img src="/manual/screenshots/sampling-record-app.png" alt="The Sampling panel's RECORD tab. A line reads No sample: record one, or load one into the sound's Sampler. Below it are an empty input meter with THRESHOLD 0.0 dB, a START button, a dimmed CANCEL button and the hint Press START to record your input source. Along the bottom, the RECORDING section shows MODE Detect and THRESHOLD 0.0 dB, and the INPUT section shows SOURCE App and APP All apps. There is no MONITOR field." loading="lazy" />
  <figcaption>RECORD with SOURCE set to App, ready to record every other application.</figcaption>
</figure>

1. Set **SOURCE** to **App**.
2. Choose what to record in **APP**: **All apps** records everything the computer plays
   except DECKARD itself, or pick one application by name.
3. Arm the recording as usual, in **Detect**, **Sync** or **Loop**.
4. Press play in the other application.

You can arm before the application makes a sound. While it's silent, the info bar reads
**Waiting for** and its name. The recording carries on through pauses and track changes,
and silence fills the gaps.

- **MONITOR** is hidden with **App**: you already hear the application through your
  speakers.
- **Auto** can't start with **App**, as there's no instrument for it to play.
- An application that has played audio this session stays in the list after it stops.
  On macOS every open application is listed, whether or not it's playing.
- **APP**, like the other RECORD settings, isn't saved in the project.

### What your computer needs

- **macOS 14.2 or later.** The first time, macOS asks whether DECKARD may record other
  applications' audio. If you choose **Don't Allow**, the recording stays silent and the
  panel says DECKARD isn't allowed. To change your answer, turn DECKARD on in **System
  Settings ▸ Privacy & Security ▸ Screen & System Audio Recording**, then set
  **SOURCE** away from **App** and back.
- **Windows 10 version 2004 or later.** Applications running as administrator aren't
  listed.
- **Linux with PipeWire** as the sound server, as on current Ubuntu and Fedora. Without
  it, the panel reads **PipeWire isn't running**.

## Metronome

The metronome in Maschine is a simple on/off click. DECKARD's metronome has more sounds and timing options.

- Click the **metronome** icon in the header to turn it on or off (or press <kbd>SHIFT</kbd> + <kbd>TAP</kbd> on the controller).
- Right-click the **metronome** icon to open its settings.

<figure class="screenshot narrow">
  <img src="/manual/screenshots/metronome-menu.png" alt="The metronome menu, showing Advanced metronome, sound choices, 8th notes, Swing, and Volume." loading="lazy" />
  <figcaption>Right-click the metronome icon for metronome settings.</figcaption>
</figure>

- **Advanced metronome** turns the extra metronome settings on or off. When it's off, the metronome uses the standard click and the extra settings are hidden.
- **Sound** chooses the metronome sound: **click**, **beep**, **clave**, **rimshot**, **cowbell**, **soft_tick**, or **hihat**.
- **8th notes** adds quieter off-beat clicks between the main beats, for practising with an eighth-note feel.
- **Swing** moves those off-beat clicks earlier or later (-100% to +100%, with 0% in the centre).
- **Volume** sets the metronome level.

The metronome follows the song's tempo and time signature. When **8th notes** is on, the off-beats stay quieter than the main beats.

## Linux CPU latency

On Linux, **Preferences ▸ General** has a **CPU latency** setting,
**Disable CPU deep sleep (0µs DMA latency)**. When it's on, DECKARD asks the kernel
not to enter deep CPU sleep states while it runs, which can reduce audio dropouts and
xruns. When it's off (or when DECKARD closes), the normal power-saving behavior comes
back. Maschine has nothing like it.

The setting needs write access to `/dev/cpu_dma_latency`. The Linux packages install a
udev rule for this; if access is missing, the toggle is disabled and tells you what's
needed.

## Not there yet

These parts of Maschine aren't in DECKARD yet:

- **Punching in and re-recording audio takes** while the song plays. Sampling works,
  and a recorded loop plays with its pattern.
- Some context-menu items: Clear and Color on scenes, and Rename, Clear and Color on
  sections.
- Editing a clip's notes, and the MK3's clip pages.
- **MIDI mode** (the MK3 as a plain MIDI controller), the MK3's footswitch input and the
  NKS light guide.
- Running DECKARD as a plug-in inside a DAW.

## Files and Maschine

- **DECKARD reads and writes Maschine projects, groups, sounds and presets.** Projects
  it saves open in Maschine 3, and files it doesn't change are written back byte for
  byte.
- **What DECKARD adds is saved in an extra block** inside the `.mxprj`: note
  expression, ratchets, LFOs and envelopes, mod-matrix routes, CC and CV routes, each
  sound's Pad Touch settings and extra-output strips.
  Maschine skips the block, so the project still opens there.
- **Replicant, Plaits, Zhora and the Tuner** are saved like plug-ins. Maschine reports them as missing
  plug-ins and can't play them, but keeps their settings when it saves.

<aside class="callout warning" role="note">
  <p class="callout-title">Saving in Maschine deletes DECKARD’s extras</p>
  <p>DECKARD opens Maschine projects and saves them in Maschine’s format, so the same file opens in both programs. But if you open a project in Maschine and <strong>save it there</strong>, Maschine deletes everything only DECKARD has:</p>
  <ul>
    <li>LFOs and envelopes, and the mod-matrix, MIDI CC and CV routes they drive;</li>
    <li>note expression: polyphonic aftertouch, MPE pressure, slide and pitch, and release velocity;</li>
    <li>ratchets: each note plays once again;</li>
    <li>where you moved an audio loop to: it starts on the first beat again;</li>
    <li>each sound’s Pad Touch settings;</li>
    <li>the mixer strips of multi-output plug-ins.</li>
  </ul>
  <p>Your notes, patterns, sounds and settings that Maschine has too are kept. Replicant and Plaits keep their settings, but Maschine can’t play them.</p>
  <p><strong>To keep DECKARD’s features,</strong> save in Maschine with <strong>File ▸ Save As…</strong> under a new name, or keep a copy of the project before you open it in Maschine.</p>
</aside>
