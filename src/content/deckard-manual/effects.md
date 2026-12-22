---
title: DECKARD's own effects
order: 12
description: Vinyl Emulation, a stereo effect that adds the noise, wear and frequency loss of a record played through an old turntable.
---

Besides its versions of Maschine's effects, DECKARD has effects of its own. Add them
from the **+** at the end of any chain.

## Vinyl Emulation

<figure class="screenshot">
  <img src="/manual/screenshots/vinyl-emulation.png" alt="Vinyl Emulation's controls in the Control area: Surface and Character pages with hiss, crackle, dust, density, pitch, rumble, age, gain, drive and mix." loading="lazy" />
  <figcaption>Vinyl Emulation.</figcaption>
</figure>

Vinyl Emulation is a native stereo effect that adds the noise, small defects and
frequency loss associated with a record played through an older turntable. It is an
effect rather than an instrument: it processes the audio already present in the sound
or group.

It has two pages:

| Page | Controls, from left to right | Purpose |
| --- | --- | --- |
| **Surface** | Hiss, Crackle, Dust, Density, Pitch, Rumble, Age, Gain | Record surface noise, event timing, ageing, and output level. |
| **Character** | Drive, Mix | Saturation and the dry/wet balance. |

### Surface

All percentage controls run from 0 to 100%. **PITCH** and **GAIN** are centred controls:
their midpoint is zero, so they read from −12 to +12 semitones or dB.

- **Hiss** adds a continuous, filtered noise bed. At 0% it contributes no hiss;
  higher values make the background noise more apparent.
- **Crackle** adds short, randomly triggered clicks and pops. The control sets their
  level. The events are generated independently for the left and right channels and
  decay quickly.
- **Dust** adds less frequent, larger short-lived dust events. The control sets their
  level; the events are separate from Crackle and have a longer decay.
- **Density** controls how often Crackle and Dust events are triggered. It changes
  event frequency rather than the level of an event. At 0% the random event
  generators are effectively silent; raising Density makes the surface busier.
- **Pitch** is the turntable-speed character of the generated surface events. It
  reads −12 to +12 semitones, with 0 at the centre. Higher values make crackle and
  dust events decay faster and increase their effective event rate; lower values make
  them slower and longer. It does not transpose or pitch-shift the incoming audio.
- **Rumble** adds low-frequency filtered noise, like mechanical or acoustic vibration
  from a turntable. The control sets its level.
- **Age** rolls high frequencies out of the wet signal with a low-pass filter. At 0%
  the cutoff is 18 kHz; at the default 20% it is about 15.1 kHz; at 100% it is about
  3.6 kHz. Higher values make the record sound progressively duller and older. Age
  does not directly change the hiss, crackle, dust or rumble levels.
- **Gain** trims the final output from −12 to +12 dB, with 0 dB at the centre. It is
  applied after the dry/wet mix, so it affects both the original and processed signal
  in the final output.

### Character

- **Drive** applies progressively stronger soft clipping to the processed signal. At
  0% it is bypassed. Higher values add harmonic colour and saturation; keep an eye on
  level when combining high Drive with high surface-noise settings.
- **Mix** blends the original input with the processed signal. At 0% the effect is a
  true dry bypass; at 100% only the processed signal is heard. Age, the generated
  surface texture and Drive are all on the wet side of this blend.

### Signal chain

The per-channel signal path is:

<figure class="screenshot">
  <img src="/manual/screenshots/vinyl-emulation-signal-chain.svg" alt="Vinyl Emulation signal chain: input feeds a dry path and an age low-pass filter; hiss, crackle, dust and rumble generators sum into a wet texture mixed with the aged signal, then drive, dry/wet mix, gain, and output." loading="lazy" />
  <figcaption>Per-channel signal chain.</figcaption>
</figure>

The texture generators are Hiss, Crackle, Dust and Rumble. Density controls the
trigger rate of the transient Crackle and Dust generators, while Pitch changes the
rate-dependent event behaviour. The wet signal is then saturated by Drive and mixed
with the unfiltered, unprocessed input. Gain is the final trim after that blend.

### Starting points

- **Subtle record character:** leave Mix near 25–40%, use a little Hiss and Rumble,
  and keep Crackle and Dust low.
- **Older, worn record:** raise Age and Mix together, then add modest Crackle, Dust
  and Density. Use Gain to match the processed level to the bypassed level.
- **Obvious surface effect:** raise Density first, then balance Crackle and Dust
  separately. Use Drive sparingly if the surface noise becomes too sharp.

The factory defaults are Hiss 10%, Crackle 10%, Dust 50%, Density 20%, Pitch 0,
Rumble 10%, Age 20%, Gain 0 dB, Drive 10% and Mix 50%.
