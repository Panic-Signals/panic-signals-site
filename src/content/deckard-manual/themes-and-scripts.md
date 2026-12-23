---
title: Themes and controller scripts
order: 14
description: Restyle the MK3's screens and DECKARD's window with a theme, and change what any button or page does with DECKARD's controller scripts.
---

## Themes for the MK3's screens

DECKARD draws the MK3's screens itself, so they can be restyled: colours, fonts and
text sizes, plus an optional animated border on the chosen button. Every page uses the
theme, so one file changes them all.

Choose the screens' theme in **Preferences ▸ Hardware ▸ Hardware theme**. **Desktop
theme** is the menu above it, and it does not change the MK3. DECKARD comes with
nineteen. Six are drawn in full:

- **Maschine:** the look of Maschine's own screens.
- **Palenight:** lavender text and purple and cyan accents on black, so the screens
  blend into the MK3's bezel. A new install starts with it.
- **Palenight Blue Green:** the same colours on a deep blue-grey background.
- **Solarized Dark.**
- **LCD:** one colour on a dark background, like the display of an old sampler. The
  pads and group buttons light in that colour too. **LCD colour**, under the theme,
  chooses **Yellow / black**, **Red / black** or **Blue / white**.
- **Deep:** black screens, with whatever is lit in the focused group's colour and text
  in IBM Plex, the font of DECKARD's window. Each knob's dial sits at the left of its
  cell, the parameters' section names run along one row above the knobs' names, and the
  chain is a strip under the top buttons: each device's name after an instrument or FX
  icon, the focused one framed. On the Control page, a
  plug-in's own picture shows on the left screen when its first four knobs have no
  pictures of their own.

Twelve more are palettes for the screens: **Nord**, **Gruvbox**, **Dracula**,
**Catppuccin**, **Tokyo Night**, **One Dark**, **Rosé Pine**, **Kanagawa**,
**Everforest**, **Monokai**, **Ayu** and **GitHub Dark**. They are not offered as
desktop themes. The last, **System**, takes its colours from your computer's desktop:
see [Following your desktop](#following-your-desktop).

<figure class="screenshot">
  <img src="/manual/screenshots/theme-maschine-lfo.png" alt="The LFO page on the MK3's screens in the Maschine theme." loading="lazy" />
  <figcaption>The LFO page in the Maschine theme…</figcaption>
</figure>

<figure class="screenshot">
  <img src="/manual/screenshots/theme-palenight-blue-green-lfo.png" alt="The same LFO page in the Palenight Blue Green theme: a deep blue-grey background, white and lavender text, the TRI and SYNC buttons filled purple, and the wave drawn in blue." loading="lazy" />
  <figcaption>…and in Palenight Blue Green.</figcaption>
</figure>

<figure class="screenshot">
  <img src="/manual/screenshots/theme-deep-control.png" alt="The Control page on the MK3's screens in the Deep theme: black screens with the Master, Group and Sound buttons along the top, MASTER filled red. Under them the chain in one row, each device's name after an instrument or FX icon: Pigments, framed, then EQ, Compressor, Raum and a plus for a new one. Below, red pictures over the knobs: a filter's curve over Cutoff and Resonance, an envelope over Attack and Release, and a compressor's curve over Threshold and Ratio, with FILTER, AMP ENV and COMP above the knobs' names and values." loading="lazy" />
  <figcaption>The Control page in Deep, with pictures over the knobs.</figcaption>
</figure>

### Following your desktop

On Linux, **System** gives the MK3's screens and DECKARD's window the colours of your
desktop theme, and follows it while DECKARD runs. Change your desktop theme and the
screens and the window change with it, within a second or two.

- On Omarchy it uses the colours of the current Omarchy theme: the background, the text,
  the accent and the selection.
- On other desktops, such as GNOME and KDE, it follows their light or dark setting and
  their accent colour.
- On macOS and Windows, or a desktop that shares neither, it looks like **Maschine**.

<figure class="screenshot">
  <img src="/manual/screenshots/theme-system-mk3.png" alt="Six small views of the MK3's screens in the System theme, one for each of six Omarchy desktop themes. Ethereal is deep navy, Tokyo Night dark blue-grey, Gruvbox warm dark grey and Everforest grey-green, each with light text and the SOUND tab in the theme's accent. Rosé Pine is cream and Catppuccin Latte pale grey, both with dark text, and Catppuccin Latte's SOUND tab is bright blue." loading="lazy" />
  <figcaption>The same screen under six Omarchy themes.</figcaption>
</figure>

### Editing colours

Under the two menus, **Edit** has a **Desktop** tab and a **Hardware** tab. Changing
one does not change the other. The screens and the window update as you change a
colour.

**Desktop** sets the window's **Background** and **Text**. Panels, buttons and
selection are mixed from those two. Groups, sounds, patterns and scenes keep the
colours you gave them. **Reset** puts the desktop theme chosen above back.

**Hardware** sets the screens:

- **Background**, the screens behind everything, and **Text**, the names and values.
- **Muted**, for labels and ticks.
- **Accent**, for knobs, markers, and the orange parts of a plug-in picture.
- **Handles**, for the dots on the EQ, filter and effect plots, and the dot beside a
  knob while that parameter is modulated.
- **Text on colour**, for writing drawn on a group or pad colour.
- **Button** and **Button text**, and **Selected** and **Selected text**, for the
  chosen button or tab. **Button** also colours the lines on a plot. It does not fill
  the plot, and **Text** does not recolour a plug-in picture.

Type a name next to **Theme name** and click **Save theme**. The theme appears in
**Hardware theme**. **Export** saves that file so you can send it to someone. They
click **Import** and choose the file. **Remove my copy** deletes only your file, so a
theme that came with DECKARD comes back. Maschine and LCD keep their own names: save a
variation under a new one.

### Making your own

A theme is one small file that lists only what it changes from another theme.
DECKARD reloads it each time you save, so you can tweak it with the MK3 in front of
you. [THEMING.md](https://github.com/Panic-Signals/Deckard/blob/main/THEMING.md) in
DECKARD's repository shows how, step by step.

## Themes for DECKARD's window

**Preferences ▸ Hardware ▸ Desktop theme** restyles DECKARD's own window with any of
the hand-written themes. It is separate from **Hardware theme**, so the window
and the MK3 can each have their own. The twelve palettes are for the screens only.

- A theme changes the window's backgrounds, lines and text, in every view.
- Groups, sounds, patterns and scenes keep the colours you gave them, in every theme.
- **Maschine** is the ordinary dark window.
- **System** takes the window's background and text from your desktop, as it does
  for the screens ([Following your desktop](#following-your-desktop)).
- A theme file you saved restyles the MK3. The window's own background and text are set on the **Desktop** tab.

## Controller scripts

Every button, pad, knob, light and screen on the MK3, and the Launchpad Pro's session
grid, is run by a Lua script that you can replace. **Controller ▸ Open Controller
Scripts Folder** opens your scripts folder. Its `defaults` folder holds DECKARD's own
scripts.

1. Copy a script from `defaults` to the same place in your folder. For the Control
   page, copy `defaults/pages/control.lua` to `pages/control.lua`.
2. Edit your copy. DECKARD reloads it when you save.
3. To go back to DECKARD's version, delete your copy.

[docs/controller-api.md](https://github.com/Panic-Signals/Deckard/blob/main/docs/controller-api.md)
in DECKARD's repository describes what a script can do.

### The script workshop

The script workshop is a window for writing a script and seeing what it does as you go.
Turn on [debug mode](#debug-mode), then choose **View ▸ Script Workshop**.

<figure class="screenshot">
  <img src="/manual/screenshots/script-workshop.png" alt="The Script Workshop window in three columns. On the left, under Your Scripts, pages/control.lua is ticked and selected, above the buttons New from DECKARD's, Import with a folder menu set to pages, and Show Folder. In the middle, an editor shows pages/control.lua with Save and Revert buttons and the note 'replaces DECKARD's'; comments are grey, keywords purple, strings green and numbers orange. On the right, the MK3's two screens show the Control page, with a row of eight display buttons above them and eight knobs K1 to K8 below, then SHIFT, Jog minus, Jog plus, Jog press, Press and Save Picture. Under that a Lua line has run deckard.state().page and answered control." loading="lazy" />
  <figcaption>The Control page's script in the editor, with the screens it draws on the right.</figcaption>
</figure>

- **Your scripts** lists the scripts in your folder. Click one to edit it. Untick one to
  switch it off: DECKARD's own script runs in its place and your file is kept.
- **New from DECKARD's…** copies one of DECKARD's scripts to your folder and opens it.
- **Import…** brings in a `.lua` file, into the folder chosen in the menu beside it. It
  never replaces a script you already have.
- **Save**, or <kbd>Cmd</kbd> + <kbd>S</kbd> (<kbd>Ctrl</kbd> + <kbd>S</kbd> on Windows
  and Linux) in the editor, saves the script and loads it. The screens redraw at once.
- If the script has a mistake, the error shows under the editor and its line is marked
  red. DECKARD keeps running the scripts as they were until you fix it.

The right-hand side shows the MK3's two screens as your scripts draw them, and works
with no controller connected:

- The buttons **1** to **8** above the screens are the display buttons. Hold the mouse
  down to hold one.
- Drag **K1** to **K8** to turn the knobs under the screens.
- **SHIFT** stays held until you click it again. **Jog −**, **Jog +** and **Jog press**
  work the jog wheel.
- **Press…** presses any other button on the MK3, by name.
- **Save Picture…** saves both screens as a PNG.

The **Lua** line at the bottom runs what you type in the loaded scripts and shows the
answer, so you can look at a value without adding a `print`: try
`deckard.state().page`.

## Plug-in mappings

On the Control page, the MK3 draws what each knob does above it: a filter's curve over
its cutoff and resonance, an envelope over its times, an EQ band, a compressor's curve,
an LFO's wave, the list of a switch's values, and a dial over every other knob. DECKARD
works these out from the knobs' names and values, for any plug-in.

A **mapping** goes further for one plug-in: a small Lua file that puts its parameters on
the knobs in the order you want, gives its pages their names, and says which pictures go
over which knobs and how to read its values in hertz, milliseconds and decibels.

1. Put the file in the `mappings` folder of your scripts folder (**Controller ▸ Open
   Controller Scripts Folder**), in a folder named after the plug-in's maker:
   `mappings/acme/ladder.lua`.
2. Load the plug-in. Its pages come first on the Control page, then the rest of its
   parameters, eight a page. A plug-in whose preset already has its own pages keeps them.
3. DECKARD reloads the mapping each time you save it. If it has a mistake, such as a
   name it uses but never declares, the MK3 shows the error and the plug-in goes back to
   its usual pages until you fix it.

DECKARD comes with mappings for Arturia Pigments, Native Instruments Massive X and
Monark, Plugin Alliance bx_oberhausen and Vital. A mapping of yours with the same
folder and file name replaces DECKARD's.

The "Plug-in mappings" section of
[docs/controller-api.md](https://github.com/Panic-Signals/Deckard/blob/main/docs/controller-api.md)
describes the file, with an example. To write one for a new plug-in,
`plugin-probe` in DECKARD's repository lists your plug-ins and their parameters, and
measures what a synthesizer's knobs do in hertz and milliseconds.

## Debug mode

Debug mode adds tools for finding out why something isn't working and for writing
controller scripts. Turn it on with **Preferences ▸ General ▸ Debug mode**. It adds:

- **View ▸ Debug Console:** a panel along the bottom of the window with DECKARD's log
  as it is written: plug-ins loading, script errors, and each status line and error
  DECKARD shows. **Filter** keeps the lines that contain what you type, **Pause** holds
  the list still while you read, and **Copy** puts the lines shown on the clipboard.
- **Show Log File:** the same log is kept in `deckard.log` in DECKARD's settings folder.
  Send that file with a bug report.
- **View ▸ Script Workshop:** [the script workshop](#the-script-workshop).
- **Preferences ▸ Debug:** the console's switch, and **Features in the works**, a list
  of features that aren't finished and can be tried early. A feature marked as needing
  a restart changes the next time you open DECKARD.
