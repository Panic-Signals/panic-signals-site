---
title: Native Instruments and Kontakt on Linux
order: 19
description: Get Native Access, Kontakt, Massive and NI libraries installed, activated and readable on Linux through Wine and yabridge.
---

Native Instruments does not support Linux, so running Native Access, Kontakt and NI's
plug-ins through Wine and yabridge hits a few specific snags. Once those pieces are in
place, the plug-ins, activations and libraries persist across reboots and work normally
in DECKARD and other native Linux DAWs.

## Before you start

Follow the [Windows plug-ins on Linux](/software/deckard/manual/getting-started#windows-plug-ins-on-linux)
steps in **Getting started** first: install Wine (Staging 9.22+ needs yabridge built
from source via **Preferences ▸ Plug-ins: Manager ▸ Windows plug-ins**), install
yabridge, and install Native Access into your Wine prefix (`~/.wine` by default).

> **Note:** Use native Linux builds of any DAW you host yabridge plug-ins in. Flatpak
> DAWs run inside a sandbox that cannot launch Wine for yabridge.

## Starting Native Access cleanly

Native Access relies on a Windows background service, `NTKDaemonService`
(`NTKDaemon.exe`). Under Wine, that service is stopped after a reboot. When Native
Access cannot reach it, it falls back to `wmic datafile` to check the daemon version
(which fails under Wine with `Error: Alias not found`), then tries to reinstall
`NTKDaemon` and aborts with a permission error.

Start the service before opening Native Access:

```sh
wine net start NTKDaemonService
wine "C:\Program Files\Native Instruments\Native Access\Native Access.exe"
```

You only need `NTKDaemonService` running when you open Native Access to install,
update, locate or activate products. DECKARD and your plug-ins do not need it running
day to day.

### Avoiding `Error: open EISDIR` from desktop launchers

Launching `Native Access.exe` from a desktop application menu (such as KDE Plasma or
GNOME under `systemd --user`) can pass a journal socket as `stderr`. Electron/Node.js
inside Native Access then crashes at startup with `Error: open EISDIR` in
`createWritableStdioStream`.

Wrap both commands in a small launcher script (for example `~/.local/bin/native-access`)
that redirects stdio to a regular file:

```sh
#!/usr/bin/env bash
set -euo pipefail
export WINEPREFIX="${WINEPREFIX:-$HOME/.wine}"
export WINEDEBUG="${WINEDEBUG:--all}"
exec </dev/null >"${XDG_CACHE_HOME:-$HOME/.cache}/native-access.log" 2>&1
wine net start NTKDaemonService || true
exec wine "C:\\Program Files\\Native Instruments\\Native Access\\Native Access.exe" "$@"
```

Make it executable (`chmod +x ~/.local/bin/native-access`) and point your Native Access
`.desktop` entry's `Exec=` line at it.

## Installing plug-ins and libraries

Native Access uses three different installer formats, and only one finishes reliably
inside Native Access on Wine:

- **`SlimContent` libraries** (many newer Kontakt libraries and expansions): Native
  Access downloads raw folders directly with `aria2c.exe` and registers them
  automatically.
- **`.zip` plug-in installers** (such as Kontakt, Massive and Massive X): Native Access
  uses InstallAware (`* Setup PC.exe`), which often appears stuck indefinitely on
  *Installing…* because it unpacks thousands of files silently in Wine for 1–5 minutes
  and returns exit code `100` on completion rather than `0`.
- **Older `.iso` disk images:** Wine has no kernel ISO mounter, so Native Access
  downloads the `.iso` and stalls when it tries to mount it.

### Installing `.zip` plug-in installers directly

Look in Native Access's configured download folder (set in Native Access Preferences),
unzip the downloaded archive, and run the installer silently from a terminal:

```sh
unzip -o "<Plugin>_Installer.zip" -d /tmp/ni-install
WINEDEBUG=-all wine "/tmp/ni-install/<Plugin> Setup PC.exe" /s
```

Wait 1–5 minutes for it to finish (expect exit code `100` on success), then sync
yabridge and rescan in DECKARD:

```sh
~/.local/share/yabridge/yabridgectl sync
```

If a plug-in installs only a 64-bit VST2 `.dll` instead of a `.vst3`, add its folder
once before syncing:

```sh
~/.local/share/yabridge/yabridgectl add "$HOME/.wine/drive_c/Program Files/Native Instruments/VSTPlugins 64 bit"
~/.local/share/yabridge/yabridgectl sync
```

### Installing `.iso` libraries or reusing Windows copies

- **From a stalled `.iso`:** Extract the `.iso` on Linux (`7z x <file>.iso` or mount it
  with `-o loop`). Run any `* Setup PC.exe` inside it with `WINEDEBUG=-all wine ... /s`,
  or move the extracted library folder into `~/.wine/drive_c/users/Public/Documents/`.
- **From an existing Windows install:** Copy your library folders onto Linux, open
  Native Access, and choose **… ▸ Locate** next to each product. Native Access verifies
  the files, writes the Wine registry entries and saves its activation token without
  re-downloading the content.

Once installed or located, open Native Access once so it detects the installed products
and activates them (otherwise plug-ins like Kontakt or Massive open in Demo mode).

## Fixing the Kontakt VC++ runtime crash

Even after NI's installers run Microsoft's Visual C++ redistributable (`vcredist`),
Wine uses its own built-in `msvcp140.dll` by default. Kontakt 8 can hit an
unimplemented `std::basic_istream` function in Wine's built-in DLL, aborting and
spawning a small blank `Kontakt 8` Wine crash window.

Override the VC++ runtime DLLs to prefer Microsoft's native copies already in
`C:\windows\system32`:

```sh
for dll in msvcp140 msvcp140_1 msvcp140_2 msvcp140_atomic_wait msvcp140_codecvt_ids vcruntime140 vcruntime140_1 vcruntime140_threads concrt140; do
  wine reg add "HKCU\Software\Wine\DllOverrides" /v "$dll" /t REG_SZ /d "native,builtin" /f
done
```

Restart DECKARD (or your DAW) so Kontakt reloads with the overrides.

## Using Kontakt libraries and expansions in DECKARD

- **Kontakt libraries and `.nksn` snapshots:** Encrypted Kontakt Player libraries and
  `.nksn` snapshot presets cannot be pre-loaded directly from DECKARD's Browser on
  Linux. Add **Kontakt 8** (or Kontakt) to a sound, open the plug-in window, and load
  your libraries and snapshots from Kontakt's own browser.
- **Maschine expansions:** Expansions registered in Wine's registry (via Native Access)
  are discovered automatically when you press **Refresh** in **Preferences ▸ Library**.
  Plain copied expansion folders can also be added under **Additional library folders**
  there.

## Display scaling and realtime memory privileges

### Clearing yabridge's low `memlock` warning

If yabridge warns that the memory locking limit is too low (`8388608` bytes), give your
user realtime `memlock` privileges so audio buffers stay pinned in RAM:

- **Fedora:** `sudo dnf install realtime-setup && sudo usermod -aG realtime "$USER"`
- **Arch / Manjaro:** install `realtime-privileges` and run `sudo gpasswd -a "$USER" realtime`
- **Debian / Ubuntu:** `sudo usermod -aG audio "$USER"` (if `/etc/security/limits.d/audio.conf` is present)

Reboot afterward and check `ulimit -l`.

### Crisp UI sizing on HiDPI screens

1. **Inside Kontakt:** Click **KONTAKT ⌄ ▸ View ▸ Zoom** to adjust Kontakt's own UI
   zoom. (Kontakt locks its horizontal width to its current view and only resizes
   vertically by dragging.)
2. **Global Wine DPI:** Run `winecfg` ▸ **Graphics** and raise **Screen resolution** from
   `96` dpi (for example to `144` or `192` dpi).
3. **Prevent double-scaling:** Create `~/.vst3/yabridge/yabridge.toml`:

   ```toml
   ["*.vst3"]
   editor_disable_host_scaling = true
   ```

4. **Enable ClearType in Wine:**

   ```sh
   wine reg add "HKCU\Control Panel\Desktop" /v FontSmoothingType /t REG_DWORD /d 2 /f
   ```

5. **Wayland / KDE XWayland stretch:** On KDE Plasma Wayland, if legacy X11 scaling is
   set to *Scaled by the system* (`[Xwayland] Scale=1.35` in `~/.config/kwinrc`), KWin
   upscales Wine windows on top of Wine's DPI and makes text look pixelated. Set
   **System Settings ▸ Display & Monitor ▸ Display Configuration ▸ Legacy applications
   (X11)** to **Apply scaling themselves** (`Scale=1`).

> **Note:** Legacy raster plug-ins such as Massive 1 use fixed-resolution bitmaps and
> will still look slightly soft when scaled above 100%, even with native pixel rendering.
