---
title: Install Tau by Covia on Linux
sidebar_label: Install on Linux
description: Install Tau by Covia on Linux from the deb or the AppImage, check the install with the self-test, start it at sign-in, and uninstall it.
sidebar_position: 3
---

# Install Tau by Covia on Linux

Tau by Covia ships for Linux as a `.deb` package and as an AppImage, each carrying its own Java runtime, so you install nothing else. This page installs either one, checks the install with Tau's built-in self-test, shows where your data lives, and covers starting Tau at sign-in and removing it.

## Before you start

- A 64-bit Linux desktop on x64 or `arm64`. The `.deb` is for Debian, Ubuntu, and their derivatives; the AppImage runs on most other distributions. Tau's CI builds the installers on Ubuntu 22.04, installs each one there, and runs its self-test.
- The file for your processor and `SHA256SUMS.txt`, both from the same release on Tau's GitHub release page once it is published. No Tau release exists yet; until then, [build from source](./from-source.md).
- An API key for a model provider, or none: the offline echo bot needs no key.

| Format | x64 | arm64 |
|---|---|---|
| Debian package | `tau-<version>-linux-x64.deb` | `tau-<version>-linux-arm64.deb` |
| AppImage | `tau-<version>-linux-x64.AppImage` | `tau-<version>-linux-arm64.AppImage` |

Run `uname -m` to check: `x86_64` means x64, `aarch64` means arm64.

Linux shows no unsigned-installer warning for either format, so check the download yourself. Every release carries one `SHA256SUMS.txt` with a SHA-256 checksum for each of its files. Put it in the same folder as your download and run, in that folder:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```

The line for your file must end `OK`. If it says `FAILED`, delete the download and fetch it again from the release page.

## Install the deb

```bash
sudo apt install ./tau-<version>-linux-x64.deb
```

The program goes to `/opt/tau`, and the launcher is `/opt/tau/bin/Tau`. Where `xdg-utils` and a desktop menu exist, the package adds a **Tau** entry to the menu (category Utility). On a minimal or server system the install still succeeds and prints:

```text
Tau: xdg-utils is not installed, so no menu entry was added. Start Tau with /opt/tau/bin/Tau.
```

or, where `xdg-utils` is installed but there is no desktop menu:

```text
Tau: no desktop menu to add an entry to, so none was added. Start Tau with /opt/tau/bin/Tau.
```

Start it from the menu, or run:

```bash
/opt/tau/bin/Tau
```

## Or run the AppImage

```bash
chmod +x tau-<version>-linux-x64.AppImage
./tau-<version>-linux-x64.AppImage
```

The AppImage is the whole program in one file; there is nothing to install. If it will not start (for example because FUSE is missing), set `APPIMAGE_EXTRACT_AND_RUN=1`, which makes it unpack to a temporary folder instead (this is how Tau's CI runs it):

```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./tau-<version>-linux-x64.AppImage
```

The AppImage has no fixed path inside it, so for tools that need a path to Tau's Java and jar (such as an MCP client using the stdio bridge), use the `.deb` or a jar you [built from source](./from-source.md).

## Check it worked \{#check-it-worked}

Tau can test an installed copy end to end without touching your data. Run the launcher with `--self-test` and a folder that is empty or does not exist yet:

```bash
/opt/tau/bin/Tau --self-test ~/tau-check            # deb
./tau-<version>-linux-x64.AppImage --self-test ~/tau-check   # AppImage
echo "exit code: $?"
```

The self-test starts a throwaway Tau in that folder on a free port, so a Tau you already have running is left alone. It runs headless, uses the offline echo bot, and uses a fixed throwaway passphrase. Each check prints `PASS`, `FAIL`, or `SKIP` (with the reason) and is appended to `~/tau-check/self-test-report.txt`. The last line is `RESULT PASS` or `RESULT FAIL (<n> failed)`.

Every run checks the Java in use and whether the character art that comes with the build can be read (that line reports `SKIP` when there is none beside the jar). The first run also checks that the venue answers on `127.0.0.1` and on no other address this computer has, that a website's browser request is refused while a page on this computer is allowed, that setup saves an identity, that one chat turn comes back, that a Read only named token lists tools over MCP and is refused once revoked, that a room post reads back, and that the venue closes. Run the same command again and the second run checks that the store reopens without a repair and the first run's chat is still there.

| Exit code | Meaning |
|---|---|
| `0` | Every check passed |
| `1` | A check failed (the report names it) |
| `2` | The folder was refused: it is your real data folder, not a folder, or not empty and not made by a self-test |
| `64` | No folder was given |

Delete the folder when you are done: `rm -rf ~/tau-check`.

Then [set Tau up](./first-run.md).

## Where your data lives

Tau keeps everything in a folder called `.tau` in your home folder. Installing, upgrading, and uninstalling never create, change, or remove anything in it.

| What | Path |
|---|---|
| Data folder | `~/.tau` |
| Settings file | `~/.tau/config.json` |
| Encrypted store | `~/.tau/venue.etch` |
| Logs | `~/.tau/logs/tau.log` |
| Program (deb) | `/opt/tau` |
| Bundled Java (deb) | `/opt/tau/lib/runtime/bin/java` |
| Jar (deb) | `/opt/tau/lib/app/tau.jar` |
| Program (AppImage) | the AppImage file itself |

The full list is in [File locations](../reference/file-locations.md).

## Upgrade

Quit Tau. For the deb, install the newer package the same way (`sudo apt install ./tau-<newer>-linux-x64.deb`). For the AppImage, replace the file. Your data folder is untouched; the first time a new build opens your store, Tau copies it to `~/.tau/backups/` (see [Backups and recovery](../guides/backups-and-recovery.md)).

## Start at sign-in

Tau has no built-in sign-in setting on Linux (the **Start Tau when I sign in to Windows** option appears only on Windows). The building block is the `--unlock` flag: it opens Tau with your stored passphrase, puts it in the system tray (or minimised, where the desktop has no tray), and leaves a Tau that is already running alone.

`--unlock` needs a stored passphrase. Open Tau once, tick **Store my passphrase in plaintext on this computer** on the **Welcome back** screen, and choose **Open Tau**. Anyone who can read files as your account can then open Tau, so do this only on a computer and account you trust.

Most desktops start the entries in `~/.config/autostart` at sign-in. Save this as `~/.config/autostart/tau-unlock.desktop`:

```ini
[Desktop Entry]
Type=Application
Name=Tau
Exec=/opt/tau/bin/Tau --unlock
Terminal=false
```

For the AppImage, put its full path in `Exec`. This is a standard desktop autostart entry; Tau's own tests do not cover it. Delete the file to stop it.

| `--unlock` result | Exit code | Message (standard error) |
|---|---|---|
| Already running | `0` | `Tau is already running on port 8085.` |
| Not set up yet | `1` | `Tau is not set up yet; run it without --unlock first.` |
| No stored passphrase | `1` | `No passphrase is remembered; unlock once with 'Store my passphrase in plaintext on this computer' ticked, or run without --unlock.` |

To run Tau with no tray icon at all, set `TAU_NO_TRAY=1`. Every flag is in the [CLI reference](../reference/cli.md).

## Uninstall

1. Quit Tau (**Ctrl+Q**, or **Exit** in the tray menu).
2. For the deb: `sudo apt remove tau`. For the AppImage: delete the file.
3. If you added the autostart entry above, delete it.

Your data folder `~/.tau` stays. To remove your data as well, quit Tau and delete the folder yourself (`rm -rf ~/.tau`). Without a backup and your recovery phrase this cannot be reversed.

## If it goes wrong

- The self-test exits `2`: [Self-test refused](../help/troubleshooting.md#self-test-refused).
- A self-test line says `FAIL`: [A self-test check failed](../help/troubleshooting.md#self-test-failed).
- Tau says it is already running: [Already running](../help/troubleshooting.md#already-running).
- Anything else: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Check my Tau by Covia install on Linux. Run
/opt/tau/bin/Tau --self-test ~/tau-check
(or the AppImage path with --self-test ~/tau-check) and report the exit code
(0 passed, 1 a check failed, 2 folder refused, 64 no folder). Show me every line of
~/tau-check/self-test-report.txt that starts with FAIL or SKIP. Run the same command a
second time and confirm the report has two "RESULT PASS" lines and a "PASS history:" line.
Never point --self-test at ~/.tau and change nothing in ~/.tau. Delete ~/tau-check when done.
```
:::
