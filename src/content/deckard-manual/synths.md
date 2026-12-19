---
title: DECKARD's own synths
order: 11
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
  <img src="/manual/screenshots/tribe.png" alt="Tribe's Voice page in the Control area: Wave and Pitch under Oscillator, Type, Speed and Depth under Modulation, and Decay, Level and Pan under Amp. Type is Envelope, Speed reads 55 ms, and the Depth knob is filled from its centre to the right at +30. Its other tabs are Tone, Delay, Side-Chain Effects and Side-Chain Input." loading="lazy" />
  <figcaption>Tribe's Voice page.</figcaption>
</figure>

Tribe is a drum synth voice: one oscillator, one pitch modulator and a decay. Load it on
a pad for each drum you want. Kicks, toms, snares, zaps and bells all come from the
**Voice** page.

| Page | What's on it |
| --- | --- |
| **Voice** | The oscillator (sine, triangle, square or saw) and its **Pitch**, the pitch modulator (**Type**, **Speed** and **Depth**), and **Decay**, **Level** and **Pan**. |
| **Tone** | **Low Boost** and the Decimator. |
| **Delay** | A stereo delay whose echoes cross from side to side, and **Grain**, which repeats a slice of the drum as a stutter. |
| **Side-Chain Effects** | **Ring** and **Cross**, which bring in another sound ([see below](#a-partner-for-ring-and-cross-modulation)). |
| **Side-Chain Input** | The sound Tribe takes as its partner. |

### The voice

**Pitch** sets the pad's pitch, from 31 Hz to 8.8 kHz. Played from the keyboard, other
notes transpose it. Each hit starts the sound again and lets it ring for the **Decay**
time; letting go of the pad doesn't cut it short.

The modulator bends the pitch. **Depth** sets how far and which way. Its knob rests in
the middle and fills to the right for a positive depth and to the left for a negative
one; at 0 the modulator does nothing. A little goes a long way on a low drum: +30 lifts
a 100 Hz kick to about 340 Hz, and full **Depth** takes it past 10 kHz. A negative
**Depth** pulls the pitch down, and where that would take it below about 18 Hz the
oscillator idles there until the modulator lets go. **Type** chooses the shape:

| Type | What the pitch does |
| --- | --- |
| **Saw** | Jumps to the top of the swing and falls to the bottom, over and over. |
| **Square** | Switches between the top and the bottom. |
| **Triangle** | Falls from the top to the bottom and climbs back. |
| **S&H** | Takes a new random pitch on every cycle. |
| **Noise** | Stays put, with hiss laid over the tone: the one for snares. |
| **Envelope** | Sweeps once from **Depth** to the pitch: the one for kicks and toms. |

**Speed** sets how fast the shape runs, and what it reads depends on **Type**:

- With **Envelope** it reads the length of the sweep, from 6.35 s down to 7 ms. A short
  sweep is a kick's thump and a long one a falling zap. With a negative **Depth** on a
  low drum you hear a thump, a gap, then a quick rise to the pitch.
- With the other types it reads a rate, from 0.03 Hz up to 5 kHz. Slow rates are heard
  as the pitch moving. Fast ones change the tone of the sound, for bells and metal.

**Noise** works differently from the rest. **Depth** sets how much hiss there is, and
its direction makes no difference: a little sits under the tone, around the middle of
either side it is as loud as the tone, and near full it replaces it. The hiss swells
and fades twice in every cycle of **Speed**, so a slow **Speed** makes it pulse.

<figure class="screenshot">
  <img src="/manual/screenshots/mk3-tribe.png" alt="The MK3's screens showing Tribe's Voice page: Wave, Pitch, Type, Speed and Depth on the left screen, Decay, Level and Pan on the right, with page 1 of 5." loading="lazy" />
  <figcaption>Tribe on the MK3. Its pages are on the page buttons like any plug-in's.</figcaption>
</figure>

### Level

Every hit plays at the same level, whatever its velocity. To make some steps louder than
others, set **Level** per step: like every knob on Tribe, it can be automated.

### Low Boost, the Decimator, Grain and the delay

- **Low Boost** lifts the low end, and distorts as you turn it up.
- **Decim Frq** lowers the sample rate and **Decim Bit** the bit depth, for a grainy,
  crushed sound. Both are off at 0.
- **Grain**, on the **Delay** page, records a slice of the drum and repeats it, then
  records a later one and repeats that, stepping down the drum's tail. **Balance**
  crossfades from the plain drum to the slices, and is off at 0. **Speed** runs from 0
  to 127 and sets how long a slice is, following the tempo: a quarter note at the
  bottom, a 32nd note in the middle, and short enough at the top to turn the drum into
  a buzz. Every hit starts again from the start of the drum. Once the drum has died
  away, the next recording is silence.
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
3. Go to **Side-Chain Effects**, the page before it, and raise **Ring** or **Cross**.

<figure class="screenshot">
  <img src="/manual/screenshots/tribe-side-chain-effects.png" alt="Tribe's Side-Chain Effects page in the Control area, with two knobs under Side-Chain: Ring at 60 % and Cross at 0 %." loading="lazy" />
  <figcaption>Ring and Cross, on the page before Side-Chain Input.</figcaption>
</figure>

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
