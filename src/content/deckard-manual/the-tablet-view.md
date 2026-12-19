---
title: The tablet view
order: 15
description: Show the MK3 or the JAM on an iPad or Android tablet over Wi-Fi — how to pair it, how to add a second one, and what the numbers in Advanced are for.
---

A tablet can show a panel — the MK3's or the JAM's — and touch it directly. The tablet and
the computer talk over your Wi-Fi, and the tablet draws the same pads, knobs and screens
the on-screen panel does. Touches come back the other way, so a pad pressed on the tablet
lights in DECKARD and plays.

Nothing is shared until you press **Start**. There is no port open and nothing on your
network until then.

## Choosing what the tablet shows

The window offers three choices, drawn as the devices themselves:

- **Jam** — the JAM's pads, its touch strips and its encoder.
- **MK3** — the MK3's two screens, its eight knobs and its pads.
- **Both** — both panels, either on one tablet or on two.

The choice is what **Start** serves. While a view is running the choice cannot be clicked,
because changing it would drop the tablet already on it — **Stop**, choose, then **Start**
again. The one exception is adding the other panel, which does not drop anything: see *Two
tablets*.

<figure class="screenshot">
  <img src="/manual/screenshots/tablet-view-choices.png" alt="The Tablet View window: the heading Play on your tablet, then three device outlines labelled Jam, MK3 and Both with the MK3 one highlighted. To their right a Start button with the words Not sharing under it, and below, the collapsed Advanced section and a build line." loading="lazy" />
  <figcaption>The three choices, and the one button that starts serving.</figcaption>
</figure>

## Pairing a tablet

Press **Start** and the window shows how to join. Each panel has its own block, and each
block gives both ways in, because not every tablet has a camera pointed at the screen:

- **With a camera.** Point the tablet's camera at the square code and tap the link it
  offers.
- **Without one.** Open the address in the tablet's browser — type it exactly — and then
  type the six digits underneath.

**Address** chooses how the address is given: by name (`deckard.local`) or by this
computer's IP address. Some networks and tablets can't find the name, and the IP address
works on all of them. The square code changes with it, so choose before you scan. DECKARD
remembers the choice.

The address and the number both belong to that panel. **Copy address** and **Copy code** put
them on this computer's clipboard, not the tablet's — useful for pasting into a message, or
straight across from a Mac to an iPad signed in to the same account.

Once a tablet has joined, the block folds away — it has done its job. To pair another one,
press **Show the codes again**.

<figure class="screenshot">
  <img src="/manual/screenshots/tablet-view-pairing.png" alt="The Tablet View window while the Jam waits for a tablet: Address, with Name (deckard.local) and IP address (192.168.1.20), the second chosen; then a square code, the words Camera: point it at the code, then No camera: open this in the tablet's browser with the address under it and a Copy address button, then the words then type this code with six large digits and a Copy code button." loading="lazy" />
  <figcaption>The Jam's block while it waits: the code for a camera, the address and number for everything else.</figcaption>
</figure>

> **Note:** Adding the page to the tablet's Home Screen is worth doing once. iOS then opens
> it without browser toolbars, and remembers the address.

## Starting it from the controller

The JAM can be shared from an MK3 or a Maschine+ too, without going to the computer. Press
<kbd>SETTINGS</kbd>, go to the **VIRTUAL JAM** tab, and press **START** (display button 8).
The right screen shows the code to scan. See
[The virtual Jam](/software/deckard/manual/maschine-plus#the-virtual-jam). On a computer it
uses the address you chose in the window. A Maschine+ always uses its IP address.

## Two tablets

If you want one tablet on the MK3 and another on the JAM, serve both: choose **Both** before
you press Start, and the window shows a door for each panel — each tablet joins the panel it
should show, with its own number. After the first one joins, press **Show the codes again**
for the second.

While both panels are serving, the status line counts them separately — *1 on Jam · 1 on MK3*.
With one panel serving it just says how many tablets are connected.

One tablet can also show both panels, and that is the last row of the same block, offered
while the codes are showing: **Copy that link**, then paste it into that tablet's browser. The
link carries the session with it, so it is not something to type by hand.

Already started with one panel and want to add the other? Press **Also serve the MK3** (or
the JAM) rather than stopping. The panel already running is left alone, so the tablet on it
does not notice.

## When the view stops

Stopping ends the session: the codes are spent, and a tablet that was connected drops. The
tablet will ask for the current code when you start again — the address it was opened from
still works, which is why the numbers are worth leaving alone.


## Advanced

Each panel is a small web server of its own, so each has a number: the JAM on 8787 and the
MK3 on 8788 unless you change them. While a panel is running, the address beside its number
uses that number — and if the number is taken, that address shows the one actually in use
instead, which is how you can tell. A stopped panel shows its number alone.

There is no reason to change either one. They stay the same between runs, and that is what
lets a tablet's Home Screen shortcut keep reaching DECKARD. If another program has taken a
number, DECKARD says so and serves on a free one instead — close the other program and press
Start again to go back. **Reset** returns a number to its default; zero lets the system
choose, and no saved shortcut survives that.

## On an iPad

- **There is no fullscreen.** iOS leaves a fullscreen page with a downward drag, and a
  downward drag is how a hand turns the JAM's encoder — so turning a knob would have thrown
  you out of the page. Add the page to the Home Screen instead; that has no toolbars and no
  such gesture.
- **Pinching does not zoom** the panel, and a double tap presses twice rather than zooming
  the page.
- **Rotating and resizing** re-fits the panel to what is on screen.

## If it doesn't connect

- **The address with a name in it doesn't work.** `deckard.local` is found by the local
  network, and some routers and tablets won't find it. Choose **IP address** beside
  **Address** and scan the code again. DECKARD does this by itself
  when it cannot advertise its name at all; if it says *mDNS unavailable and
  no LAN address found*, the machine is not on a network it can see, and the tablet cannot
  reach it until it is.
- **A tablet says the session ended.** That is what stopping looks like from the tablet's
  side. Start the view again and type the new code.
- **The page is old.** Reload it; the pages are served fresh each time, so what you see is
  what this build drew.
