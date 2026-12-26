---
title: Install Tau by Covia on macOS
sidebar_label: Install on macOS
description: Install Tau by Covia on a Mac from the dmg, check the install with the self-test, start it at sign-in, and uninstall it.
sidebar_position: 1
---

# Install Tau by Covia on macOS

Tau by Covia ships for macOS as a `.dmg` that carries its own Java runtime, so you install nothing else. This page installs it, checks the install with Tau's built-in self-test, shows where your data lives, and covers starting Tau at sign-in and removing it.

## Before you start

- A Mac with Apple silicon (`arm64`) or an Intel processor (`x64`).
- The installer for your processor and `SHA256SUMS.txt`, both from the same release on Tau's GitHub release page once it is published. No Tau release exists yet; until then, [build from source](./from-source.md).
- An API key for a model provider, or none: the offline echo bot needs no key.

| Your Mac | File |
|---|---|
| Apple silicon (M-series) | `tau-<version>-mac-arm64.dmg` |
| Intel | `tau-<version>-mac-x64.dmg` |

To check which you have, choose **Apple menu → About This Mac**: "Chip" means Apple silicon, "Processor" means Intel. Or run `uname -m` in Terminal (`arm64` or `x86_64`).

### Check the download

Every release carries one `SHA256SUMS.txt` with a SHA-256 checksum for each of its files. Put it in the same folder as the `.dmg` and run, in that folder:

```bash
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
```

The line for your file must end `OK`. If it says `FAILED`, delete the download and fetch it again from the release page.

## Install

1. Open the `.dmg`.
2. Drag **Tau.app** into **Applications**.
3. Eject the disk image.
4. Open **Tau** from Applications.

The app is at `/Applications/Tau.app`. Its launcher is `/Applications/Tau.app/Contents/MacOS/Tau`, which is the path to use for every command on this page.

### If macOS warns on first open

Release installers are built to be signed with a Developer ID and notarised by Apple. A build that is not signed, such as one you package yourself from source, makes macOS stop the first open with a message that it cannot verify the app is free of malware. The exact wording varies by macOS version, and these steps have not yet been checked against a released installer. To open it anyway:

1. Choose **Done** (or **OK**) on the warning.
2. Open **System Settings → Privacy & Security**.
3. Scroll to **Security**, where Tau is named, and choose **Open Anyway**.
4. Confirm with your Mac password or Touch ID, then choose **Open**.

macOS remembers the choice, so later opens go straight in. On older macOS versions, Control-click **Tau.app** in Applications and choose **Open**.

:::caution
Only do this for an installer you built yourself, or one you downloaded from Tau's release page and [checked against `SHA256SUMS.txt`](#check-the-download).
:::

### Version shown by macOS

Finder and **Get Info** show the version without any suffix after the numbers, so a beta such as 1.0.0-beta.2 shows as 1.0.0. The version in Tau's own **About** (**Settings → General → About**) is the full one.

## Check it worked \{#check-it-worked}

Tau can test an installed copy end to end without touching your data. Run the launcher with `--self-test` and a folder that is empty or does not exist yet:

```bash
/Applications/Tau.app/Contents/MacOS/Tau --self-test ~/tau-check
echo "exit code: $?"
```

The self-test starts a throwaway Tau in that folder on a free port, so a Tau you already have running is left alone. It uses the offline echo bot and a fixed throwaway passphrase. Each check prints `PASS`, `FAIL`, or `SKIP` (with the reason) and is appended to `~/tau-check/self-test-report.txt`. The last line is `RESULT PASS` or `RESULT FAIL (<n> failed)`.

Every run checks the Java in use and whether the character art that comes with the build can be read (that line reports `SKIP` when there is none beside the jar). The first run also checks that the venue answers on `127.0.0.1` and on no other address this Mac has, that a website's browser request is refused while a page on this computer is allowed, that setup saves an identity, that one chat turn comes back, that a Read only named token lists tools over MCP and is refused once revoked, that a room post reads back, and that the venue closes. Run the same command again and the second run checks that the store reopens without a repair and the first run's chat is still there.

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
| Data folder | `~/.tau` (that is, `/Users/<you>/.tau`) |
| Settings file | `~/.tau/config.json` |
| Encrypted store | `~/.tau/venue.etch` |
| Logs | `~/.tau/logs/tau.log` |
| Program | `/Applications/Tau.app` |
| Bundled Java | `/Applications/Tau.app/Contents/runtime/Contents/Home/bin/java` |
| Jar | `/Applications/Tau.app/Contents/app/tau.jar` |

Finder hides folders whose names start with a dot: press **Cmd+Shift+.** to show them. The full list is in [File locations](../reference/file-locations.md).

## Upgrade

Open the new `.dmg` and drag **Tau.app** into Applications again, replacing the old one. Quit Tau first. Your data folder is untouched; the first time a new build opens your store, Tau copies it to `~/.tau/backups/` (see [Backups and recovery](../guides/backups-and-recovery.md)).

## Start at sign-in

Tau has no built-in sign-in setting on macOS (the **Start Tau when I sign in to Windows** option appears only on Windows). The building block is the `--unlock` flag: it opens Tau with your stored passphrase, puts it in the menu-bar tray (or minimised, without a tray), and leaves a Tau that is already running alone.

`--unlock` needs a stored passphrase. Open Tau once, tick **Store my passphrase in plaintext on this computer** on the **Welcome back** screen, and choose **Open Tau**. Anyone who can read files as your macOS account can then open Tau, so do this only on a Mac and account you trust.

To start it at sign-in, add a launch agent. Save this as `~/Library/LaunchAgents/ai.covia.tau.unlock.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>ai.covia.tau.unlock</string>
  <key>ProgramArguments</key>
  <array>
    <string>/Applications/Tau.app/Contents/MacOS/Tau</string>
    <string>--unlock</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
</dict>
</plist>
```

Then load it once:

```bash
launchctl load ~/Library/LaunchAgents/ai.covia.tau.unlock.plist
```

This is a standard macOS launch agent; Tau's own tests do not cover it. To stop it, run `launchctl unload` on the same file and delete it.

| `--unlock` result | Exit code | Message |
|---|---|---|
| Already running | `0` | `Tau is already running on port 8085.` |
| Not set up yet | `1` | `Tau is not set up yet; run it without --unlock first.` |
| No stored passphrase | `1` | `No passphrase is remembered; unlock once with 'Store my passphrase in plaintext on this computer' ticked, or run without --unlock.` |

Every flag is in the [CLI reference](../reference/cli.md).

## Uninstall

1. Quit Tau (**Cmd+Q**, or **Exit** in the tray menu).
2. Drag **Tau.app** from Applications to the Bin.
3. If you added the launch agent above, unload and delete it.

Your data folder `~/.tau` stays. To remove your data as well, quit Tau and delete the folder yourself (`rm -rf ~/.tau`). Without a backup and your recovery phrase this cannot be reversed.

## If it goes wrong

- The self-test exits `2`: [Self-test refused](../help/troubleshooting.md#self-test-refused).
- A self-test line says `FAIL`: [A self-test check failed](../help/troubleshooting.md#self-test-failed).
- Tau says it is already running: [Already running](../help/troubleshooting.md#already-running).
- Anything else: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Check my Tau by Covia install on this Mac. Run
/Applications/Tau.app/Contents/MacOS/Tau --self-test ~/tau-check
and report the exit code (0 passed, 1 a check failed, 2 folder refused, 64 no folder).
Show me every line of ~/tau-check/self-test-report.txt that starts with FAIL or SKIP.
Run the same command a second time and confirm the report has two "RESULT PASS" lines
and a "PASS history:" line. Never point --self-test at ~/.tau, and do not change
anything in ~/.tau. Delete ~/tau-check when done.
```
:::
