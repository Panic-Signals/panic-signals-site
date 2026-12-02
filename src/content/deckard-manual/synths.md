---
title: DECKARD's own synths
order: 10
description: Replicant, a classic subtractive synth with a supersaw, and Plaits, Mutable Instruments' macro-oscillator.
---

Besides its versions of Maschine's instruments, DECKARD has two synths of its own, and a tape-style [Looper](#looper). Add
them from the **+** at the end of any chain: **Internal ▸ Replicant** or
**Internal ▸ Plaits**. Both work as mod-matrix targets.

## Replicant

<figure class="screenshot">
  <img src="/manual/screenshots/replicant.png" alt="Replicant's controls in the Control area: oscillators, filter, envelopes and modulation." loading="lazy" />
  <figcaption>Replicant.</figcaption>
</figure>

Replicant is a classic subtractive synth. Its pages are **Oscillators**, **Filter**,
**Amp**, **Modulation** and **Super**.

| Page | What's on it |
| --- | --- |
| **Oscillators** | Two oscillators (saw, pulse, triangle or sine), a sub oscillator and noise. |
| **Filter** | A resonant low-pass, band-pass or high-pass filter, with its own envelope. |
| **Amp** | The amp envelope, velocity, key tracking, glide and volume. |
| **Modulation** | An LFO to pitch and cutoff, and vibrato on the mod wheel. 16 voices or Mono, stereo spread, analog-style drift and the bend range. |
| **Super** | Turns oscillator 1 into a JP-8000-style supersaw: up to seven detuned copies, their detune and their mix. |

## Plaits

<figure class="screenshot">
  <img src="/manual/screenshots/plaits.png" alt="Plaits' controls in the Control area: engine, Harmonics, Timbre and Morph, and the envelope." loading="lazy" />
  <figcaption>Plaits.</figcaption>
</figure>

Plaits is Mutable Instruments' macro-oscillator module, built from Émilie Gillet's
open-source code, so it sounds like the module.

- **Engines:** all 24, including virtual analogue, waveshaping, FM, grains, additive,
  wavetables, chords, speech, strings, modal resonators and the drum models.
- **Harmonics, Timbre and Morph** take the names the module's manual gives them for
  the engine chosen. Virtual Analog, for example, shows Detune, Square and Saw.
- **Envelope:** the module's low-pass gate (Decay and Colour), or a plain gate with a
  Release.
- **Voices:** 1, 2, 4 or 8.

Plaits' code is © Emilie Gillet, used under the MIT licence, shown in DECKARD's About
box.

## Zhora

DECKARD's third instrument, **Zhora**, doesn't make a sound of its own. It plays a
modular synth over CV and keeps it in tune. It has its own chapter:
[Controlling modular synths](/software/deckard/manual/modular-synths#zhora).

## Looper

The **Looper** records what its Sound hears into a loop and plays it back like a tape,
in time with the song. Add it with **+ ▸ Internal ▸ Looper**, then choose what it
records: in the Sound's channel properties, on the **Input** page, set the audio
**Source** to the input of your interface that your guitar, bass or microphone is on.

<figure class="screenshot narrow">
  <img src="/manual/screenshots/looper.png" alt="The Looper's panel in the mixer: a cassette with two reels and a label reading 4 bars · 120.00, and under it a Record button with a play triangle, Clear, ÷2 and ×2 buttons, and the loop's waveform. To the right are its knobs: Mode, Length, Fade, Set Bpm, Monitor, Speed, Inertia and Warble." loading="lazy" />
  <figcaption>The Looper in the mixer.</figcaption>
</figure>

### Recording a loop

Recording is one button, under the cassette in the mixer. It shows a triangle; click
it and the Looper records, and the button becomes a square. Click it again to stop.

- **With the song stopped,** the loop is as long as you played. With **Set Tempo** on,
  DECKARD takes your loop for 1, 2, 4, 8 or 16 bars, whichever puts the tempo nearest
  120, sets the project's tempo to match, and starts the song with the loop. If it
  guessed wrong, **÷2** and **×2** halve and double the bar count, and the tempo
  follows.
- **With the song playing,** recording starts and stops on the next bar line. The
  record light blinks while it waits.
- **Length** fixes the first pass at 1, 2, 4, 8 or 16 bars, so it closes by itself.

The loop then belongs to the song. It plays when the song plays, stops when the song
stops, and starts from its beginning when the song does. The cassette's reels turn
once a bar.

**Clear** empties the loop.

### Adding to a loop

Click Record on a loop to play over it. **Mode** says what happens to what is already
there:

| Mode | |
|------|--|
| **Overdub** | The new pass is added to the loop. |
| **Replace** | The new pass takes the place of what it covers. |
| **Tape** | The new pass is added, and what was there fades a little each time round. **Fade** sets how much of it is kept. |

### Tape controls

- **Speed** plays the loop from half to twice its speed, with its pitch, as tape does.
  It gets there gradually; **Inertia** sets how heavy the tape is. Speed is a
  mod-matrix target, so an LFO can pull the tape for you.
- **Warble** adds a tape machine's slow wow and faster flutter.
- **Monitor** passes what you play through, so you hear yourself.
- **Offset** moves what you record up to 50 ms earlier or later against the song, if
  your passes land ahead of or behind the beat.

### A foot switch

The Looper's last page, **Triggers**, has **Start**, **Stop** and **Clear**. MIDI-learn
them as you would any knob to press them from a foot controller. **Start** on a loop
that is recording closes it and goes straight on to overdubbing. The notes C3, D3 and
E3 press Start, Stop and Clear too.

### Using the loop elsewhere

Drag the waveform under the cassette onto another Sound to put a copy of the loop
there as audio. The copy is its own file: later passes on the Looper leave it alone.

### Where the loop is kept

A loop is saved with the project, as a WAV file in the **Recordings** folder beside
it. Save the project to keep a loop you have just made. Exports and bounces play the
loop as it was last saved.

> **Note:** for now the Looper records an input of your audio interface. Recording
> another Sound, a Group or the whole mix is planned.

## In Maschine

Replicant, Plaits, Zhora, the Tuner and the Looper are saved in the project like plug-ins. Maschine can't play them
and reports them as missing plug-ins, but keeps their settings when it saves the
project, so they come back when you open it in DECKARD again.
