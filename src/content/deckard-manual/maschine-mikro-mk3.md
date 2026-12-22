---
title: The Maschine Mikro MK3
order: 7
description: Connect the Mikro, record a pattern, slice a sample and use the encoder and Smart Strip to control DECKARD.
maschine: ['the Maschine Mikro MK3 Manual']
---

## Connecting the Mikro

Plug the Mikro into USB. DECKARD finds it automatically, including if you unplug
it and plug it back in while a project is open. **Preferences ▸ MIDI ▸ Maschine
Mikro MK3** is on by default. Switch it off to give another app control of the Mikro.

The Mikro has no audio outputs. Choose your output in **Preferences ▸ Audio**. If the pads light up but you hear nothing, try a project with
sounds already loaded and check that output.

- **Linux.** The DECKARD packages install the USB access rule. If you built
  DECKARD yourself, copy the [Mikro MK3 rule](https://github.com/Panic-Signals/Deckard/blob/main/scripts/linux/50-deckard-maschine-mikro-mk3.rules)
  to `/etc/udev/rules.d/`, run `sudo udevadm control --reload` and reconnect the Mikro.
- **Windows.** Keep the standard USB HID driver. The WinUSB instructions for
  the larger MK3's displays don't apply to the Mikro.
- **Windows and macOS.** If the lights flicker or the display keeps changing
  back, close other software controlling the Mikro. On Windows you can also
  stop NI's services in **Preferences ▸ MIDI**. Start them again before using Maschine.

Use **Preferences ▸ Hardware ▸ Velocity scaling** to adjust how hard you need to
play. The Mikro uses its own small display. There is no virtual Mikro panel in
the tablet view.

## Recording a first pattern

1. Press <kbd>PAD MODE</kbd>. Hold <kbd>GROUP</kbd> and press the pad for a
   group with a kit loaded. Release <kbd>GROUP</kbd> and play the kit.
2. Hold <kbd>PATTERN</kbd> and press an empty pad to make a pattern in that group.
   Release <kbd>PATTERN</kbd> to play the sounds again.
3. Press <kbd>SHIFT</kbd> + <kbd>TAP</kbd> to switch the metronome on if it's off.
   Tap <kbd>TAP</kbd> in time to set the tempo, or hold <kbd>TEMPO</kbd> and turn the encoder.
4. With playback stopped and recording off, press <kbd>SHIFT</kbd> + <kbd>REC</kbd>.
   Listen for the count-in, then play. Press <kbd>REC</kbd> again to finish the
   take while the pattern keeps playing.
5. Press <kbd>STOP</kbd>. Press <kbd>RESTART</kbd> to hear it from the beginning.

For a take without a count-in, press <kbd>REC</kbd> to arm recording, then
<kbd>PLAY</kbd>. During playback, <kbd>REC</kbd> switches recording on and off.
<kbd>PLAY</kbd> stops or resumes playback. <kbd>SHIFT</kbd> + <kbd>RESTART</kbd>
switches Loop on or off. <kbd>SHIFT</kbd> + <kbd>MUTE</kbd> cuts off all ringing notes.

## Playing the pads

Hold <kbd>SELECT</kbd> and press a pad to pick a sound silently. This also
works in Step mode, so you can change sounds without writing a step.

| Mode | What the pads do | Moving around |
| --- | --- | --- |
| <kbd>PAD MODE</kbd> | Play the group's 16 sounds. | Hold <kbd>GROUP</kbd> to pick another group. |
| <kbd>KEYBOARD</kbd> | Play one sound across a scale. | Use the arrows to choose a setting and turn the encoder to change it. |
| <kbd>CHORDS</kbd> | Play a chord with one pad. | Use the arrows and encoder to change the chord settings. |
| <kbd>STEP</kbd> | Switch steps on or off for the selected sound. | The arrows move through pages of 16 steps. |

In Keyboard and Chords, hold <kbd>SHIFT</kbd> and press the left or right arrow
to move down or up an octave. In Keyboard mode, a note you play lights its
pad. Notes from the sequencer can play without lighting their pads.

### Playing at a fixed velocity

Tap <kbd>FIXED VEL</kbd> to switch fixed velocity on or off. Hold it and turn
the encoder to adjust the value in steps of five. Add <kbd>SHIFT</kbd> while
turning for steps of one.

To play a snare roll that gets louder, select the snare and press
<kbd>SHIFT</kbd> + <kbd>FIXED VEL</kbd>. All 16 pads now play that snare,
from softest on pad 1 to loudest on pad 16. Tap <kbd>FIXED VEL</kbd> to leave
**16 Velocities**.

## Groups, scenes and patterns

Hold <kbd>GROUP</kbd> and turn the encoder or use the arrows to move through
banks of eight groups. Press the pad immediately after the last group to add one.
Hold <kbd>MUTE</kbd> or <kbd>SOLO</kbd> and press a pad to mute or solo a sound.
Hold <kbd>GROUP</kbd> as well to do it to a whole group.

Hold <kbd>SCENE</kbd>, <kbd>PATTERN</kbd> or <kbd>EVENTS</kbd> while using a
pad for a single change. For several changes, tap the button to keep the page
open. Tap it again to return to playing.

- On **Scene**, choose a scene or press the first pad after the last scene to add one.
  <kbd>SHIFT</kbd> + <kbd>SCENE</kbd> switches between Ideas and Song.
- On **Pattern**, pick a pattern or press an empty pad to create one.
  <kbd>SHIFT</kbd> + <kbd>DUPLICATE</kbd> doubles the current pattern.
- To copy a pattern, pin **Pattern**, hold <kbd>DUPLICATE</kbd>, press the
  source pad, then an empty destination. The same gesture on **Scene** copies
  scenes. With both pages closed, it copies sounds.

## Editing notes

Press <kbd>SHIFT</kbd> + <kbd>FOLLOW</kbd> to open **Grid**. Pads 1–15 choose
a step division and turn snapping on. Pad 16 switches snapping on or off.
Use the arrows to choose **Step**, **Snap**, **Nudge** or **Quick** and turn
the encoder to change it. Press <kbd>FOLLOW</kbd> to close Grid. With Grid
closed, <kbd>FOLLOW</kbd> switches playhead following on or off.

<figure>
  <img src="/manual/diagrams/mikro-grid.svg" alt="Mikro MK3 Grid page. The OLED reads STEP 1/16 [SNAP]. Pad 5 selects sixteenth notes and pad 16 switches snapping on or off." width="800" height="400" />
  <figcaption>The Mikro's OLED and Grid controls, enlarged. The top line names the page and setting. The arrow marks the value you can change. The bottom line shows the step division and whether snapping is on.</figcaption>
</figure>

Try pad 5 for sixteenth notes. Pads 5 and 16 light up together, shown in cyan
above. Press pad 16 and the display changes from **[SNAP]** to **[FREE]**.
Press it again to turn snapping back on. A **T** marks a triplet division.

On **Events**, press a pad to select that sound's notes. In Keyboard and Chords,
Events lays out individual pitches in semitone steps, even when the playing
pads use a scale or a chord. Close Events to use the playing layout again.

### Shortcuts on the pads

With the pages closed, hold <kbd>SHIFT</kbd> and press a pad. Each pair below
is in pad number order. For example, pad 5 quantizes fully and pad 6 moves
notes halfway to the grid.

| Pads | First pad | Second pad |
| --- | --- | --- |
| 1 and 2 | Undo | Redo |
| 3 and 4 | Undo step | Redo step |
| 5 and 6 | Quantize | Quantize 50% |
| 7 and 8 | Nudge earlier | Nudge later |
| 9 and 10 | Clear notes | Clear modulation |
| 11 and 12 | Copy | Paste |
| 13 and 14 | Down a semitone | Up a semitone |
| 15 and 16 | Down an octave | Up an octave |

### Erasing notes and resetting sounds

In Pad or Step mode, <kbd>ERASE</kbd> + a pad removes that sound's notes from
the pattern. In Keyboard or Chords, it removes the pitches the pad plays.

> **Careful.** Adding <kbd>SHIFT</kbd> to <kbd>ERASE</kbd> + a pad in Pad or
> Step mode resets the sound itself. Holding <kbd>GROUP</kbd> + <kbd>ERASE</kbd>
> and pressing a group pad deletes the whole group.

## Using the encoder

Hold a button and turn the encoder for a quick change. To leave the setting
on the display, tap the button instead. Press the encoder or tap the button
again to finish.

| Button | On its own | With <kbd>SHIFT</kbd> |
| --- | --- | --- |
| <kbd>VOLUME</kbd> | Volume | Velocity |
| <kbd>SWING</kbd> | Swing | Position |
| <kbd>TEMPO</kbd> | Tempo | Tune |

Volume starts on the master and Tune starts on the selected sound. With
either setting active, hold a pad to target that sound or hold <kbd>GROUP</kbd>
to target the group. Check the name on the display before turning. You can
adjust a sound this way in Step mode without changing the steps.

### Browsing and plug-ins

Press <kbd>BROWSE</kbd>. Use the arrows to choose a filter and turn the encoder
to change it. Press the encoder to get to the results, turn to choose an item
and press to load it. Hold <kbd>SHIFT</kbd> while turning to move seven results
at a time. <kbd>SHIFT</kbd> + <kbd>BROWSE</kbd> switches preview on or off.
The star button shows favourites. <kbd>SHIFT</kbd> + the star adds or removes
the selected item's star.

Hold <kbd>PLUG-IN</kbd> and use the arrows to choose **Master**, **Group** or
**Sound**. Turn the encoder while holding the button to move through slots.
While still holding it, <kbd>MUTE</kbd> bypasses or re-enables the slot and
<kbd>ERASE</kbd> removes it.

In the plug-in page, use the arrows to select a parameter and turn the encoder
to edit it. Hold <kbd>SHIFT</kbd> with the arrows to change pages. Press the
encoder to open the module loader, or hold <kbd>SHIFT</kbd> and press it to
open the plug-in's own editor when available. <kbd>SHIFT</kbd> + <kbd>PLUG-IN</kbd>
goes straight to macros.

## Sampling

Press <kbd>SAMPLING</kbd>. Hold it and turn the encoder to change tabs, or
use <kbd>SHIFT</kbd> with the arrows. On a tab, use the arrows to choose a
setting or action. Turn the encoder to edit a value and press it to run an action.

On **Record**, select **Take** and press the encoder to switch **Takes on Pads**
on. Pick a take with a pad. Press the encoder on **Take** again to switch it off.

Drag right on the Smart Strip to zoom in on the waveform and left to zoom out.
Hold <kbd>SHIFT</kbd> and drag to scroll through a zoomed sample.

### Slicing a loop by ear

1. Choose **Slice** and set **Slice Mode** to **Manual**.
2. Start the sample with the play button on the Sampling page. As you hear
   each hit, tap an unlit pad. Each press puts a marker at the sample playhead
   without snapping it to the beat. Pressure and release add no markers.
3. Press <kbd>STOP</kbd> to end the pass. The markers stay in place.
   Tap a lit pad to hear its slice. Stop playback before trying another if
   you want to avoid adding a marker during playback.
4. Select **Slice Start** or **Slice End** where available and turn the encoder
   to trim the slice. Check **Apply To** before choosing **Apply Chops** and
   pressing the encoder.

## Trying variations

Press <kbd>VARIATION</kbd> to keep playing the pads while adjusting Groove,
Humanize or Generate. Hold <kbd>SHIFT</kbd> and use the arrows to change pages.
Release <kbd>SHIFT</kbd> and use the arrows to pick a setting, then turn the encoder.
On Humanize or Generate, press the encoder to apply the change. Press
<kbd>VARIATION</kbd> again to close the page.

<kbd>SHIFT</kbd> + <kbd>VARIATION</kbd> opens Navigate. The pads now move
around the project. The top row switches views. In the other rows, the left
pad of each pair goes back or down and the right pad goes forward or up.

| Left pair | Right pair |
| --- | --- |
| 13 Ideas/Song · 14 Mixer | 15 Follow · 16 Plug-ins |
| 9–10 Group | 11–12 Sound |
| 5–6 Scene | 7–8 Pattern |
| 1–2 Page | 3–4 Octave |

Press <kbd>SHIFT</kbd> + <kbd>VARIATION</kbd> again to go back to playing.

## Playing live

### Note Repeat and the arpeggiator

Hold <kbd>NOTE REPEAT</kbd> in Pad mode and hold a sound pad. Vary the pressure
to change the repeated notes' dynamics. Fixed velocity and 16 Velocities keep
the velocity fixed. Slide along the strip to choose one of four rates.

<kbd>SHIFT</kbd> + <kbd>NOTE REPEAT</kbd> switches the arpeggiator on and keeps
it running. From Pad or Step mode this also switches to Keyboard. Use the arrows
to pick a setting and turn the encoder to change it. <kbd>SHIFT</kbd> with the
arrows jumps between the main and advanced settings. <kbd>SHIFT</kbd> + an
encoder press toggles Hold. Press <kbd>SHIFT</kbd> + <kbd>NOTE REPEAT</kbd>
again to switch the arpeggiator off.

### Strumming and effects

Press <kbd>NOTES</kbd> to strum on the strip. Press <kbd>SHIFT</kbd> +
<kbd>NOTES</kbd> to choose **Auto**, **Chord Strings** or **Scale** and a spread
of one or two octaves. A faster stroke plays louder unless fixed velocity is on.

Press <kbd>SHIFT</kbd> + <kbd>PERFORM</kbd> and use pads 1–8 or the encoder to
choose an effect. Use <kbd>PERFORM</kbd> to play the effect with the strip.

### Saving and recalling a mix

Press <kbd>SHIFT</kbd> + <kbd>LOCK</kbd> for **Extended Lock**. There are
four banks of 16 snapshots. Choose **Bank** with the arrows and turn the
encoder. Press an empty pad to save the current settings or a used pad to
recall them. To update the selected snapshot, hold <kbd>SHIFT</kbd> and press
the encoder. <kbd>ERASE</kbd> + a pad deletes its snapshot.
