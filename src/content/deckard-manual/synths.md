---
title: DECKARD's own synths
order: 10
description: Replicant, a classic subtractive synth with a supersaw, Plaits, Mutable Instruments' macro-oscillator, and Tribe, a drum synth voice.
---

Besides its versions of Maschine's instruments, DECKARD has three synths of its own. Add
them from the **+** at the end of any chain: **Internal ▸ Replicant**,
**Internal ▸ Plaits** or **Internal ▸ Tribe**. All three work as mod-matrix targets.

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

## Tribe

<figure class="screenshot">
  <img src="/manual/screenshots/tribe.png" alt="Tribe's Voice page in the Control area: Wave and Pitch under Oscillator, Type, Speed and Depth under Modulation, and Decay, Level and Pan under Amp. Its other tabs are Partner, Delay and Side-Chain Input." loading="lazy" />
  <figcaption>Tribe's Voice page.</figcaption>
</figure>

Tribe is a drum synth voice: one oscillator, one pitch modulator and a decay. Load it on
a pad for each drum you want. Kicks, toms, snares, zaps and bells all come from the
**Voice** page.

| Page | What's on it |
| --- | --- |
| **Voice** | The oscillator (sine, triangle, square or saw) and its **Pitch**, the pitch modulator (**Type**, **Speed** and **Depth**), and **Decay**, **Level** and **Pan**. |
| **Partner** | **Ring** and **Cross**, which bring in another sound ([see below](#a-partner-for-ring-and-cross-modulation)), **Low Boost**, the Decimator and **Accent**. |
| **Delay** | A stereo delay whose echoes cross from side to side, and **Grain**, which repeats a sliver of the drum. |
| **Side-Chain Input** | The sound Tribe takes as its partner. |

### The voice

**Pitch** sets the pad's pitch, from 20 Hz to 12 kHz. Played from the keyboard, other
notes transpose it. Each hit starts the sound again and lets it ring for the **Decay**
time; letting go of the pad doesn't cut it short.

The modulator bends the pitch. **Depth** sets how far and which way, and at 0 the
modulator does nothing. A little goes a long way on a low drum: full **Depth** is
about 7.6 kHz, whatever **Pitch** is set to, and half is a quarter of that. **Speed** runs from 0.1 Hz up to 5 kHz, fast enough to change
the tone of the sound and not only its pitch. **Type** chooses its shape:

| Type | What the pitch does |
| --- | --- |
| **Saw** | Jumps up and falls back, over and over. |
| **Square** | Switches between two pitches. |
| **Triangle** | Rises and falls. |
| **S&H** | Takes a new random pitch on every cycle. |
| **Noise** | Turns the pitch into hiss, which fades through each cycle of **Speed**: the one for snares. |
| **Envelope** | Sweeps once from **Depth** down to the pitch: the one for kicks and toms. |

<figure class="screenshot">
  <img src="/manual/screenshots/mk3-tribe.png" alt="The MK3's screens showing Tribe's Voice page: Wave, Pitch, Type, Speed and Depth on the left screen, Decay, Level and Pan on the right, with page 1 of 4." loading="lazy" />
  <figcaption>Tribe on the MK3. Its pages are on the page buttons like any plug-in's.</figcaption>
</figure>

### Accent

**Accent** sets how much louder a hard hit is than a soft one. A note with a velocity of
110 or more is accented. At 0 every hit plays at the same level. As you turn it up,
accented hits get louder and the others quieter.

Notes you enter in the step sequencer have a velocity of 100, so they aren't accented
until you raise their velocity. Like every knob on Tribe, **Accent** can be automated and
set per step.

### Low Boost, the Decimator, Grain and the delay

- **Low Boost** lifts the low end, and distorts as you turn it up.
- **Decim Frq** lowers the sample rate and **Decim Bit** the bit depth, for a grainy,
  crushed sound. Both are off at 0.
- **Grain**, on the **Delay** page, records a very short piece of the drum and repeats
  it, for a buzz, a stutter or a held tone. **Balance** mixes it in, and is off at 0.
  **Speed** sets how often a new piece is recorded, in 16th notes from 128 down to a
  tenth of one, following the tempo. Turning it up also makes the piece shorter. Every
  hit starts a new recording, so the piece is the start of the drum.
- **Delay ▸ Depth** sets the level of the echoes and how long they repeat, with one
  knob. **Time** runs from 5 ms to 2 s. With **Sync** on, **Time** counts in 16th notes
  instead, from a quarter of one to 8, and follows the tempo.
  Turning **Time** while a sound rings bends the pitch of the echoes.

### A partner for ring and cross modulation

Tribe can take another sound as its partner and use it to change its own:

- **Ring** multiplies Tribe's sound by the partner's. At 100 % you only hear Tribe
  while the partner is sounding too.
- **Cross** lets the partner modulate the pitch of Tribe's oscillator, for metallic
  and clangorous sounds.

The partner can be anything: another Tribe, a sample, a plug-in. To choose it:

1. Go to Tribe's **Side-Chain Input** page.
2. Turn **Source** to the sound you want.
3. Go back to **Partner** and raise **Ring** or **Cross**.

<figure class="screenshot">
  <img src="/manual/screenshots/tribe-side-chain.png" alt="Tribe's Side-Chain Input page in the Control area: Source set to A1:S2, a Gain knob at +20.0 dB, and a filter with Center Freq and Width." loading="lazy" />
  <figcaption>The second sound of group A1 chosen as Tribe's partner.</figcaption>
</figure>

With no **Source** chosen, **Ring** and **Cross** do nothing.

To hear only the result and not the partner, pull the partner's fader down: it still
reaches Tribe. Muting the partner stops it playing, so it stops reaching Tribe as well.

> **Note:** a partner that itself listens to a side-chain (another Tribe with a partner
> of its own, or a sound with a side-chained Compressor) has to be on an earlier pad
> than the Tribe that hears it. On a later pad Tribe hears silence. Two Tribes can't be
> each other's partner.

## Zhora

Another of DECKARD's instruments, **Zhora**, doesn't make a sound of its own. It plays a
modular synth over CV and keeps it in tune. It has its own chapter:
[Controlling modular synths](/software/deckard/manual/modular-synths#zhora).

## In Maschine

Replicant, Plaits, Tribe, Zhora and the Tuner are saved in the project like plug-ins. Maschine can't play them
and reports them as missing plug-ins, but keeps their settings when it saves the
project, so they come back when you open it in DECKARD again.
