---
title: DECKARD on the Maschine+
order: 17
description: Start a Maschine+ from a USB stick and play DECKARD on it without a computer, get it on your network, and sync it with DECKARD on your computer.
---

A Maschine+ can start from a USB stick, and DECKARD publishes one that starts DECKARD: on
the Maschine+'s own pads, knobs, screens and outputs, with no computer. Take the stick out
and the Maschine+ starts Maschine as before. Nothing inside it is changed.

> **Note:** This is new, and has been tried on one Maschine+ so far. Keep your projects
> backed up.

The pages on its screens are the ones DECKARD has on an MK3, so
[The Maschine MK3](/software/deckard/manual/maschine-mk3) applies here too. This chapter
covers what only the Maschine+ has.

## What you need

- A **Maschine+ with system update 2.4.0** or later.
- A **USB stick of 16 GB or more**. Everything on it is erased, and again with each new
  version of DECKARD.
- An **SD card** in the Maschine+, as for Maschine. Your projects are kept there, and the
  libraries and samples you sync, so a large one is worth having. Format it as **exFAT** or
  **MS-DOS (FAT32)**: the Maschine+ can't read a Mac's own formats.
- **A computer** to write the stick with.

## Making the USB stick

<aside class="callout warning" role="note">
  <p class="callout-title">Unlocking can’t be undone</p>
  <p>A Maschine+ starts from a USB stick only after its advanced features are unlocked, and it keeps a record that they were. Native Instruments’ own warning says that modifying the system isn’t supported, may cause problems, and may void the warranty.</p>
</aside>

1. In Maschine, on the Maschine+, press <kbd>SETTINGS</kbd> and open the **SYSTEM** tab.
   Press **ADVANCED** (display button 2), read the warning, and press **UNLOCK**.
2. On your computer, download `deckard-<version>-maschine-plus.wic.bz2` from the
   [releases page](https://github.com/Panic-Signals/Deckard/releases).
3. Write it to the stick with [balenaEtcher](https://etcher.balena.io/): choose the file,
   choose the stick, and press **Flash**. Check that you chose the stick, because whatever
   you choose is erased.
4. Switch the Maschine+ off, plug the stick in, and switch it on. The first start takes a
   little longer.

To go back to Maschine, switch off, take the stick out, and switch on.

## Sound, projects and plug-ins

- **Audio** plays through the Maschine+'s own outputs. Plug in a class-compliant USB
  interface at any time and DECKARD switches to it. Pull it out and DECKARD goes back.
- **Projects** are on the SD card, in `Native Instruments/Maschine 3/Projects`, where
  Maschine keeps its own. See
  [Files on the screens](/software/deckard/manual/maschine-mk3#files-on-the-screens) for
  saving, naming and opening them.
- **Libraries** are the ones built into the Maschine+, the expansions on the SD card, and
  those you [sync](#syncing-with-your-computer) from your computer.
- **Native Instruments' plug-ins** that came with the Maschine+ work: Massive, FM8,
  Kontakt, Reaktor, Phasis and Raum. [Activate them](#activating-native-instruments-plug-ins) once
  for the DECKARD drive.
- **Other plug-ins** need a Linux VST3 version. Sync them from your computer, or copy the
  `.vst3` into `Native Instruments/VST` on the SD card. VST2, Windows and Mac plug-ins
  can't be used. A plug-in's own window never opens, so you set it with the knobs.

## Saving and exporting

Files go to the `Native Instruments/Maschine 3` folder on the SD card. Press <kbd>FILE</kbd>:

- **SAVE** opens the Save page. Choose Project, Group or Sound with **CONTENT TYPE** (knob 1),
  then press **SAVE** (display button 8). A group or sound is saved under its own name, in
  `Groups` or `Sounds`. If another file has the name, a number is added.
- **EXPORT AUDIO** exports the song to `Exports`. In the Ideas view it exports each scene.

The screen says when it's done, or why it didn't work.

## Wi-Fi

Press <kbd>SETTINGS</kbd>, then push the jog wheel down for the **WI-FI** tab. The right
screen lists the networks around.

1. Turn the jog wheel to a network and press it.
2. If the network has a password, type it: turn the wheel to a character and press the wheel
   to add it. Push the wheel up or down for capitals, small letters, digits and symbols.
3. Press **CONNECT** (display button 8).

<figure class="screenshot">
  <img src="/manual/screenshots/maschine-plus-typing.png" alt="Both screens while a Wi-Fi password is typed. Left: Password for Studio, with AAAA typed and the note At least 8 characters. Right: rows of capitals, small letters, digits and symbols, under the buttons Space, Backspace, Cancel and Connect." loading="lazy" />
  <figcaption>Typing a password. Projects are named on the same page.</figcaption>
</figure>

The Maschine+ keeps the password of every network it has joined and reconnects when it
starts. If a password is wrong, or has changed, it asks for it again. **SEARCH** (display button 7) looks for networks again. To leave the network you're
on, choose it and press **DISCONNECT** (display button 8). The Maschine+ then joins none until
you choose one or start it again.

<figure class="screenshot">
  <img src="/manual/screenshots/maschine-plus-wifi.png" alt="The WI-FI tab. Left: Connected to Home (192.168.1.50), then the address and password of FILES, the SSH login and its password, and the paired computer Studio Mac. Right: seven networks with padlocks and signal bars, Home marked Connected. Display buttons: Passwords, SSH, Files, Hotspot, Search and Disconnect." loading="lazy" />
  <figcaption>Connected, with FILES and SSH on: the left screen has the addresses and passwords.</figcaption>
</figure>

### The hotspot

With no Wi-Fi around, press **HOTSPOT** (display button 4). The Maschine+ makes its own
network, and the left screen shows its name and password. Join it from a computer, tablet
or phone. Press **HOTSPOT** again to turn it off.

The Maschine+ can't be on your own Wi-Fi at the same time. If it's on a network, it asks
whether to disconnect from it first: press **START** (display button 8) or **CANCEL**.

## Activating Native Instruments' plug-ins

The activations on your Maschine+ belong to its own system. When it starts from the DECKARD
drive, its plug-ins run as demos: Raum and Phasis go silent after 30 minutes, and so does
everything that plays through them. The screen then says **Raum demo over: SETTINGS > NI
ACCOUNT**. Activate them for the drive with your Native Instruments account:

1. Connect the Maschine+ to [Wi-Fi](#wi-fi).
2. Press <kbd>SETTINGS</kbd>, go to the **NI ACCOUNT** tab and press **SIGN IN**.
3. Scan the QR code with your phone, or open the address shown and type the code. Sign in
   with the account you set up the Maschine+ with, and approve the code.
4. When the display says **All activated**, press **RESTART**. Only DECKARD starts again, not the Maschine+, and your project comes back with its unsaved changes.

<figure class="screenshot">
  <img src="/manual/screenshots/maschine-plus-ni-account.png" alt="The NI ACCOUNT tab. Left: waiting for you to approve the code, the address ni.de/auth and the code ABCD-EFGH. Right: a large QR code, with Cancel on display button 8." loading="lazy" />
  <figcaption>The code to approve on your phone.</figcaption>
</figure>

The right display then lists each product. **Another account's** means the account you signed
in with doesn't own it. Press **SIGN OUT**, then sign in with the other one. If your browser
signs you in to the wrong account by itself, open the address in a private window.

You sign in on Native Instruments' own page, so DECKARD never sees your password. The
licences are kept on the drive. If you write a new version to the drive, sign in again. The
Maschine+'s own activations don't change. Libraries you sync from your computer aren't
activated yet.

## The virtual Jam

You can play a Maschine JAM drawn on a tablet or phone beside the Maschine+. The tablet has
to be on the same Wi-Fi network, or on the Maschine+'s [hotspot](#the-hotspot).

1. Press <kbd>SETTINGS</kbd> and go to the **VIRTUAL JAM** tab, to the right of WI-FI.
2. Press **START** (display button 8). A QR code appears on the right screen.
3. Point the tablet's camera at it and open the link.

<figure class="screenshot">
  <img src="/manual/screenshots/maschine-plus-virtual-jam.png" alt="The VIRTUAL JAM tab. Left: 1 connected, the address 192.168.1.50:8787 and the code 482 916. Right: a large QR code, with Stop on display button 8." loading="lazy" />
  <figcaption>Scan the code to join. The left screen says how many tablets are connected.</figcaption>
</figure>

With no camera, open the address on the left screen in the tablet's browser and type the
code. More than one tablet can join.

**STOP** disconnects them all. After a stop or a restart there's a new code to scan. The
page itself is the JAM from [The tablet view](/software/deckard/manual/the-tablet-view).

## Files in a browser

**FILES** (display button 3 on the WI-FI tab) opens the SD card to any browser on the same
network. The first time, DECKARD makes up a password. Keep it or type your own (at least 8
characters), and press **TURN ON**. Then open the address on the left screen and enter the
password.

<figure class="screenshot">
  <img src="/manual/screenshots/maschine-plus-files.png" alt="A browser page headed DECKARD Plus, SD card, Native Instruments/Maschine 3/Projects, with the buttons Upload files and New folder, a Live sets folder and three projects with their sizes." loading="lazy" />
  <figcaption>The SD card's projects in a browser.</figcaption>
</figure>

Click a file to download it. **Upload files** adds files to the folder you're in. Nothing
can be deleted from there. FILES stays on until you press it again, also after a restart.

## Syncing with your computer

DECKARD on your computer can copy your projects, sounds, samples, libraries and Linux
plug-ins to the Maschine+, into the same folders, so its browser shows what your
computer's does. Projects you made or changed on the Maschine+ come back. Nothing is ever
deleted on either side.

Press the two arrows in DECKARD's header, or choose **File ▸ Sync with Maschine+…**.

<figure class="screenshot narrow">
  <img src="/manual/screenshots/header-sync.png" alt="The left of DECKARD's header: the wordmark, the browser, mixer and plug-in icons, Save, and after it two arrows pointing opposite ways, before the transport." loading="lazy" />
  <figcaption>The sync is the last icon before the transport. A narrow window hides it.</figcaption>
</figure>

### Connecting the first time

<figure class="screenshot">
  <img src="/manual/screenshots/sync-connect.png" alt="The sync window's first step, Connect your Maschine+: a drawing of the Maschine+ at the left and, at the right, DECKARD on deckard-plus, paired before, with the word Connected. Six steps run along the top: Connect, Projects, Samples, Libraries, Plug-ins and Review." loading="lazy" />
  <figcaption>Connect, the first of six steps.</figcaption>
</figure>

With both on the same network, your Maschine+ is listed by itself. Before you pair, turn on
**FILES** on its WI-FI tab: until a computer is paired, the Maschine+ answers only while FILES
is on. Then press **Pair**, and type the six digits the Maschine+ shows. After that it connects on its own, also when your router
gives the Maschine+ a new address. After five wrong codes
you have to wait 15 minutes for a new one.

A new DECKARD on the Maschine+'s stick forgets the computers it was paired with. **Connect**
then says so and shows **Pair** again. **Forget it**, under a Maschine+ you paired with, forgets
it on your computer.

If it isn't listed, open **Other ways to connect**. Type the address the WI-FI tab shows, or
put the Maschine+'s SD card in your computer.

### Choosing what goes

<figure class="screenshot">
  <img src="/manual/screenshots/sync-projects.png" alt="The Projects step: three projects with checkboxes, two ticked. Night Drive says 6 samples included and uses Deep Matter, not selected. Basement Dub says 1 sample not found on this computer. Below, Groups, Sounds, Effect and instrument presets, and Other files. The free space on the USB stick and SD card is at the bottom." loading="lazy" />
  <figcaption>Each project says which samples go with it, and what's missing.</figcaption>
</figure>

- **Projects**: your projects, with the samples they use, and the groups, sounds and presets
  you saved.
- **Samples**: the samples, recordings and exports in your user folders. **Add a folder…**
  adds one from anywhere else on the computer.
- **Libraries**: the Native Instruments libraries you have installed. Those the Maschine+
  already has are marked.
- **Plug-ins**: Linux VST3 plug-ins. Press **Choose…** for the folder you keep them in. One
  you add while this step is open appears in a few seconds.

### Reviewing and syncing

<figure class="screenshot">
  <img src="/manual/screenshots/sync-review.png" alt="The Review step, Ready to sync. Left: what was chosen of each kind with a Change link, a warning that projects use Deep Matter, which isn't selected, with an Add button, and the project Jam 12-18 coming back. Right: 5.3 GB, 4821 files, about 30 minutes; under Where it goes, DECKARD on deckard-plus over Wi-Fi with Maschine+ SD card (recommended) chosen, Maschine+ USB stick, and SD card in this computer; the room on the USB stick and SD card, and Check again." loading="lazy" />
  <figcaption>Review says what is copied, how long it takes and where it goes.</figcaption>
</figure>

**Where it goes** has three choices:

- **Maschine+ SD card**, over Wi-Fi. This is the one to use.
- **Maschine+ USB stick**, over Wi-Fi. Libraries, samples and plug-ins go to the stick, and
  your projects still go to the SD card. A new version of DECKARD erases the stick.
- **SD card in this computer**: take the card out of the Maschine+ and put it in your
  computer's card reader. If it isn't found by itself, you're asked to pick it.

The room shown is from when the window connected. If you changed the Maschine+'s SD card
since, press **Check again**.

<aside class="callout warning" role="note">
  <p class="callout-title">The first sync can take five to six hours</p>
  <p>SD cards are slow to write to. Syncing all your Native Instruments libraries and samples the first time can take five to six hours, whether over Wi-Fi or with the card in your computer. Start it when you can leave it: after that, only what's new or changed is copied.</p>
</aside>

Press **Start sync**. Only new and changed files are copied. You can hide the window and
keep working, or cancel: the next sync goes on from there. Your choices are kept, so next
time you start at Review.

- **Libraries, samples and plug-ins** go to the SD card, or to the USB stick if you choose it.
- **Projects and your user folders** always go to the SD card.
- **While files are copied**, the Maschine+ shows "Syncing with" and your computer's name in
  place of the project's name.
- **A project open on the Maschine+** is never replaced while it's open. Yours is put beside
  it, with "(Desktop)" after its name, or sent at the next sync.
- **If a project changed on both sides**, neither copy is replaced. The other one is put
  beside it, with "(Maschine+)" or "(Desktop)" after its name.
- **If a project changed on the Maschine+ while it's open on your computer**, it waits. Save and
  close it, then sync again.

<aside class="callout warning" role="note">
  <p class="callout-title">A new version erases the stick</p>
  <p>Writing a new DECKARD image to the stick erases the settings and passwords on it, and anything you chose to sync to the stick. What's on the SD card stays. Sync what was on the stick again afterwards.</p>
</aside>

## Passwords and SSH

**SSH** (display button 2 on the WI-FI tab) lets you log in to the Maschine+ as root from a
terminal. You only need it if you know what that's for. The left screen shows the command
and the password.

FILES and SSH keep their passwords when you turn them off and on. To change one, press
**PASSWORDS** (display button 1), then **CHANGE SSH** or **CHANGE FILES**. **UNPAIR**, on
display button 4 of the same page, forgets every computer you've paired.

<figure class="screenshot">
  <img src="/manual/screenshots/maschine-plus-passwords.png" alt="The WI-FI tab after PASSWORDS is pressed: display buttons 1 to 4 read Passwords, Change SSH, Change Files and Unpair." loading="lazy" />
  <figcaption>After PASSWORDS, the next three buttons change the passwords and unpair.</figcaption>
</figure>

You can do the same from your computer. In the sync window's **Connect** step, under
**Settings on the Maschine+**, turn FILES and SSH on or off and set new passwords.

<figure class="screenshot narrow">
  <img src="/manual/screenshots/sync-settings.png" alt="Settings on the Maschine+ in the sync window. Files in a browser is on, with a Turn off button, a New password field and a Change button. SSH is off, with Turn on, Choose a password and Set." loading="lazy" />
  <figcaption>The Maschine+'s settings, from your computer.</figcaption>
</figure>

> **Note:** None of this is encrypted on its way over the network, apart from SSH itself, and
> the passwords are readable on the stick. On a network you don't trust, turn FILES off.
