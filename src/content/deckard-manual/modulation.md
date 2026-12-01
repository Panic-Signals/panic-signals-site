---
title: Modulation
order: 7
description: The mod matrix, up to 16 LFOs and envelopes per project, and sending them to external gear as MIDI CC.
maschine: ['“Working with Patterns and Clips” (automation) in the Maschine 3 Software Manual']
---

Maschine records knob movements into patterns as automation, and DECKARD does too (see
[AUTO is a switch](/software/deckard/manual/maschine-mk3#auto-is-a-switch)). DECKARD
adds a second kind of modulation that Maschine doesn't have: **routes**, which let a
source such as an LFO, an envelope or how hard you press a key move any knob
continuously.

<figure class="screenshot">
  <img src="/manual/screenshots/mod-matrix.png" alt="DECKARD's window with the Assignment area's MOD tab open, showing a route from LFO 2 to a filter's cutoff, and a recorded pressure curve under the pattern." loading="lazy" />
  <figcaption>A route from LFO 2 to a filter’s cutoff, set up in the Assignment area’s MOD tab.</figcaption>
</figure>

## The mod matrix

A **route** connects one source to one knob.

| Part | What it is |
| --- | --- |
| **Source** | **Pressure**, **Slide** or **Pitch** from your playing (see [Expressive recording](/software/deckard/manual/expression)), or **LFO 1–16** and **ENV 1–16** from the LFO panel. |
| **Target** | Any continuous knob in a sound's chain: the Sampler, a drum synth, a built-in effect, Replicant, Plaits, or a hosted plug-in's parameter. |
| **Low** and **High** | The range the knob sweeps as the source moves from its lowest to its highest. Set Low above High to turn the movement upside down. |
| **Curve** | Bends the response, so more of the movement happens near the bottom or the top. |
| **Mode** | **Range** sweeps the knob between Low and High. **Add** adds the source's movement to the knob's own value, and several Add routes on one knob add up. |

While a route drives a knob, the knob moves on screen and on the MK3 so you can see
it. Turning the knob yourself still sets its own value, from where it was set rather
than from where the route has moved it.

### Making a route

1. Select a sound, and a module in its chain, in the Control area.
2. Open the Assignment area with the small arrow under the Control area's icons, and
   choose its **MOD** tab.
3. Click **Assign** under a knob, then choose a source and set Mode, Low, High and
   Curve. A **Pitch** route also has a **Range**, from 1 to 48 semitones.

**ROUTES**, at the right of the MOD tab, lists all of the sound's routes in one place.
Every route in the project is listed, and can be made and changed, in
[the matrix on the LFOs page](#the-matrix-on-the-lfos-page). On the MK3,
<kbd>SHIFT</kbd> + <kbd>SOLO</kbd> shows the same list: see
[The mod matrix page](/software/deckard/manual/maschine-mk3#the-mod-matrix-page).

> **Note:** Pressure, Slide and Pitch drive the whole sound, not each voice. Pressure
> follows the hardest-pressed note, Pitch the latest one.

## LFOs and envelopes

<figure class="screenshot">
  <img src="/manual/screenshots/lfos.png" alt="The LFOs page. The top half is the LFO panel: a list with LFO 1 and LFO 2, LFO 1's stepped triangle wave with a vertical playhead line and a dot in the middle, and its settings. The bottom half is the mod matrix, with three routes in rows: LFO 1 to a Filter's Cutoff, LFO 2 to a Sampler's Tune, and Pressure to a Sampler's Pan." loading="lazy" />
  <figcaption>The LFOs page: the LFO panel on top, the mod matrix underneath.</figcaption>
</figure>

Open the LFOs page with the circle-and-sine button in the header. Its top half is the
LFO panel, and its bottom half is
[the mod matrix](#the-matrix-on-the-lfos-page).

- Scroll over the top half to reach the panel's **MIDI CC** and **CV** sections.
- Drag the bar between the halves to give one of them more room. Double-click it to
  split the page in half again.

A project has up to 16 LFOs, one per pad, shared by all its sounds. **+ Add LFO** makes
one, and right-clicking an LFO's name removes it. On the MK3 they're on
[the LFO page](/software/deckard/manual/maschine-mk3#the-lfo-page).

### LFO mode

| Setting | What it does |
| --- | --- |
| **Shape** | Sine, Square, Triangle, Saw, Random or Wander. Wander drifts smoothly and never repeats. |
| **Sync** and **Rate** | Synced: a note length, following the tempo. Free: a rate in Hz. |
| **Phase** | Where in its cycle the LFO starts. |
| **Level** | How far it moves. |
| **Offset** | Shifts the whole wave up or down. |
| **Jitter** | Mixes noise into the wave. |
| **Quantize** | Steps the wave into stairs. |
| **Trigger** | A sound whose notes restart the LFO. Off: it runs freely. |
| **Fade in** | Time for the LFO to reach full level after it restarts. Shown once a Trigger is set. |
| **M** | Mutes it. A muted LFO moves nothing. |

### The playhead

An LFO's picture has a **playhead**: a line down the middle, with a dot where it crosses
the wave. The dot is what the LFO is sending now. The wave travels from right to left
through the playhead at the LFO's own rate, so the left half is what the LFO has just
done and the right half is what comes next.

With **Quantize** on, each step reaches the playhead when you hear the knob jump. A slow
LFO crawls and a fast one races. The MK3's LFO page shows the same playhead.

An envelope's picture has no playhead: it shows the ADSR shape.

### Envelope mode

Switch an LFO's **Mode** to Envelope and it becomes an ADSR envelope, shown as **ENV n**.
The notes of its **Trigger** sound play it, from patterns and live.

- **Attack**, **Decay** and **Release** each run from 1 ms to 10 s. **Sustain** is the
  level held while notes are down.
- **Retrigger on:** every note starts the attack again, from where the envelope is.
  **Off:** only a note played when none is held starts it again, for legato playing.
- **Level**, **Quantize** and **Mute** work as in LFO mode.

Each slot keeps its LFO and envelope settings separately, so you can switch back and
forth.

## The matrix on the LFOs page

The bottom half of the LFOs page lists every route in the project, one per row. You can
make and change routes here without opening each sound's MOD tab.

1. Select the sound you want to modulate. It needs an instrument or an effect: without
   one, **+ Add route** is greyed out.
2. Click **+ Add route**. The new route goes from the LFO shown in the panel (or from
   Pressure, when the project has no LFO) to the sound's first knob that has no route
   yet.
3. Change the row to what you want:

| Column | What it sets |
| --- | --- |
| **Sound** | The sound the route belongs to. Choose another sound to move the route there. |
| **Source** | Pressure, Slide, Pitch, or one of the project's LFOs and envelopes. |
| **Module** | Which module in the sound's chain. |
| **Parameter** | Which of that module's knobs. |
| **Mode**, **Low**, **High**, **Curve** | As in [The mod matrix](#the-mod-matrix). Drag Low, High and Curve, or click one to type a value. |
| **×** | Removes the route. |

These are the same routes as in the Assignment area's MOD tab and on the MK3's mod
matrix page, so a change in one place shows in the others.

> **Note:** a **Pitch** route's **Range** isn't in the matrix. Set it in the MOD tab.

## Sending modulation out as MIDI CC

An LFO or envelope can also move a control on external gear. Scroll down the LFO panel
to its **MIDI CC** section, click **+ Add CC** and set:

- **Source:** the LFO or envelope;
- **Port** and **Channel:** where to send it;
- **CC:** the controller number, 0–119;
- **Depth:** how far it moves. A new CC route starts at Depth 0 and sends nothing
  until you raise it.

DECKARD sends a value only when it changes. While you choose a CC number, it waits
until the number has stayed put for a quarter of a second, so the numbers you pass
through get nothing. Audio exports don't send MIDI.

On the MK3, turn a route's **Group** past the last group to **MIDI** on the mod matrix
page.

## Sending modulation out as CV

With a DC-coupled audio interface, an LFO or envelope can also move a modular synth as
control voltage, from the **CV** section at the bottom of the LFO panel. See
[Controlling modular synths](/software/deckard/manual/modular-synths).

## Saving

<aside class="callout warning" role="note">
  <p class="callout-title">Maschine deletes these if it saves the project</p>
  <p>Routes, LFOs, envelopes, CC routes and CV routes are saved in a part of the project only DECKARD reads. If you open the project in Maschine and save it there, they’re lost. See <a href="/software/deckard/manual/differences-from-maschine#files-and-maschine">Files and Maschine</a>.</p>
</aside>
