---
title: Install Tau by Covia on Windows
sidebar_label: Install on Windows
description: Install Tau by Covia on Windows from the msi, check the install with the self-test, start it when you sign in, and uninstall it.
sidebar_position: 2
---

# Install Tau by Covia on Windows

Tau by Covia ships for Windows as an `.msi` that carries its own Java runtime, so you install nothing else. This page installs it, checks the install with Tau's built-in self-test, shows where your data lives, and covers starting Tau when you sign in and removing it.

## Before you start

- Windows on an x64 or Arm (`arm64`) processor, and an account that can approve an installer (the default install folder is under `C:\Program Files`).
- The installer for your processor and `SHA256SUMS.txt`, both from the same release on Tau's GitHub release page once it is published. No Tau release exists yet; until then, [build from source](./from-source.md).
- An API key for a model provider, or none: the offline echo bot needs no key.

| Your PC | File |
|---|---|
| x64 (Intel or AMD) | `tau-<version>-windows-x64.msi` |
| Arm | `tau-<version>-windows-arm64.msi` |

To check which you have, open **Settings → System → About** and read **System type**.

### Check the download

Every release carries one `SHA256SUMS.txt` with a SHA-256 checksum for each of its files. In PowerShell, in the folder holding both, print the installer's checksum and the line the release lists for it:

```powershell
(Get-FileHash .\tau-<version>-windows-x64.msi -Algorithm SHA256).Hash
Select-String -Path .\SHA256SUMS.txt -Pattern 'windows-x64.msi'
```

For an Arm PC, use the `arm64` file name in both lines. The two must be the same string (`Get-FileHash` prints it in capitals, `SHA256SUMS.txt` in lower case). If they differ, delete the download and fetch it again from the release page.

## Install

1. Run the `.msi`.
2. Follow the installer. It shows the licence (Eclipse Public License 2.0) and lets you choose the install folder.
3. Open **Tau** from the Start menu (it is in a **Tau** group) or from the desktop shortcut the installer adds.

Unless you chose another folder, the program is in `C:\Program Files\Tau` and the launcher is `C:\Program Files\Tau\Tau.exe`.

To install without the wizard, from an elevated PowerShell:

```powershell
msiexec /i tau-<version>-windows-x64.msi /qn /norestart
```

### If SmartScreen warns

Release installers are built to be code-signed, both the `.msi` and the `Tau.exe` it installs. A build that is not signed, such as one you package yourself from source, can make Microsoft Defender SmartScreen stop the installer with "Windows protected your PC" (these steps have not yet been checked against a released installer). To run it anyway, choose **More info**, check that the file name is the one you downloaded, then choose **Run anyway**.

:::caution
Only do this for an installer you built yourself, or one you downloaded from Tau's release page and [checked against `SHA256SUMS.txt`](#check-the-download).
:::

## Check it worked \{#check-it-worked}

Tau can test an installed copy end to end without touching your data. `Tau.exe` has no console window, so start it with `Start-Process -Wait -PassThru` to get the exit code, then read the report file:

```powershell
$p = Start-Process -FilePath "C:\Program Files\Tau\Tau.exe" `
  -ArgumentList '--self-test', "$env:USERPROFILE\tau-check" -Wait -PassThru
"exit code: $($p.ExitCode)"
Get-Content "$env:USERPROFILE\tau-check\self-test-report.txt"
```

Use a folder that is empty or does not exist yet. The self-test starts a throwaway Tau in that folder on a free port, so a Tau you already have running is left alone. It uses the offline echo bot and a fixed throwaway passphrase. Each check is written to `self-test-report.txt` as `PASS`, `FAIL`, or `SKIP` (with the reason), and the last line is `RESULT PASS` or `RESULT FAIL (<n> failed)`.

Every run checks the Java in use and whether the character art that comes with the build can be read (that line reports `SKIP` when there is none beside the jar). The first run also checks that the venue answers on `127.0.0.1` and on no other address this PC has, that a website's browser request is refused while a page on this computer is allowed, that setup saves an identity, that one chat turn comes back, that a Read only named token lists tools over MCP and is refused once revoked, that a room post reads back, and that the venue closes. Run the same command again and the second run checks that the store reopens without a repair and the first run's chat is still there.

| Exit code | Meaning |
|---|---|
| `0` | Every check passed |
| `1` | A check failed (the report names it) |
| `2` | The folder was refused: it is your real data folder, not a folder, or not empty and not made by a self-test |
| `64` | No folder was given |

Delete the folder when you are done: `Remove-Item -Recurse -Force "$env:USERPROFILE\tau-check"`.

Then [set Tau up](./first-run.md).

## Where your data lives

Tau keeps everything in a folder called `.tau` in your user profile. Installing, upgrading, and uninstalling never create, change, or remove anything in it.

| What | Path |
|---|---|
| Data folder | `%USERPROFILE%\.tau` (for example `C:\Users\<you>\.tau`) |
| Settings file | `%USERPROFILE%\.tau\config.json` |
| Encrypted store | `%USERPROFILE%\.tau\venue.etch` |
| Logs | `%USERPROFILE%\.tau\logs\tau.log` |
| Program | `C:\Program Files\Tau` (or the folder you chose) |
| Bundled Java | `C:\Program Files\Tau\runtime\bin\java.exe` |
| Jar | `C:\Program Files\Tau\app\tau.jar` |

The full list is in [File locations](../reference/file-locations.md).

## Upgrade

Quit Tau, then run the newer `.msi`. Every Tau installer shares one upgrade code, so a newer one replaces the older copy instead of installing beside it. The installer's version leaves out any suffix after the numbers, so 1.0.0-beta.1 and 1.0.0-beta.2 both install as 1.0.0: uninstall one beta before you install the next. Your data folder is untouched; the first time a new build opens your store, Tau copies it to `%USERPROFILE%\.tau\backups\` (see [Backups and recovery](../guides/backups-and-recovery.md)).

## Start when you sign in

1. Open Tau once, tick **Store my passphrase in plaintext on this computer** on the **Welcome back** screen, and choose **Open Tau**. Anyone who can read files as your Windows account can then open Tau, so do this only on a PC and account you trust.
2. Open **Settings → General**. Under **Startup**, tick **Start Tau when I sign in to Windows**.

Tau then starts in the system tray at sign-in, opened with your stored passphrase. It adds a per-user entry named `Tau` under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` whose command runs Tau with `--unlock`; Task Manager lists it under **Startup apps**, where you can disable it. Turning the setting off, or forgetting the stored passphrase, removes the entry.

You can run the same unattended start yourself:

```powershell
$p = Start-Process -FilePath "C:\Program Files\Tau\Tau.exe" -ArgumentList '--unlock' -PassThru
```

`--unlock` uses the stored passphrase, comes up in the tray, and leaves a Tau that is already running alone. Its messages go to standard error, which `Tau.exe` does not show; check `%USERPROFILE%\.tau\logs\tau.log` for lines starting `--unlock:`.

| `--unlock` result | Exit code | Logged message |
|---|---|---|
| Already running | `0` | `Tau is already running on port 8085.` |
| Not set up yet | `1` | `Tau is not set up yet; run it without --unlock first.` |
| No stored passphrase | `1` | `No passphrase is remembered; unlock once with 'Store my passphrase in plaintext on this computer' ticked, or run without --unlock.` |

Every flag is in the [CLI reference](../reference/cli.md).

## Uninstall

1. If you turned on **Start Tau when I sign in to Windows**, turn it off first, so the sign-in entry is removed.
2. Quit Tau (**Ctrl+Q**, or **Exit** in the tray menu).
3. Open **Settings → Apps → Installed apps**, find **Tau**, and choose **Uninstall**. Or, from an elevated PowerShell: `msiexec /x tau-<version>-windows-x64.msi /qn`.

Your data folder `%USERPROFILE%\.tau` stays. To remove your data as well, quit Tau and delete the folder yourself. Without a backup and your recovery phrase this cannot be reversed.

## If it goes wrong

- The self-test exits `2`: [Self-test refused](../help/troubleshooting.md#self-test-refused).
- A report line says `FAIL`: [A self-test check failed](../help/troubleshooting.md#self-test-failed).
- Tau says it is already running: [Already running](../help/troubleshooting.md#already-running).
- Anything else: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Check my Tau by Covia install on Windows, in PowerShell. Run
$p = Start-Process -FilePath "C:\Program Files\Tau\Tau.exe" -ArgumentList '--self-test', "$env:USERPROFILE\tau-check" -Wait -PassThru
and report $p.ExitCode (0 passed, 1 a check failed, 2 folder refused, 64 no folder).
Tau.exe has no console, so read "$env:USERPROFILE\tau-check\self-test-report.txt" and show
me every line starting with FAIL or SKIP. Run it a second time and confirm the report has
two "RESULT PASS" lines and a "PASS history:" line. Never point --self-test at
%USERPROFILE%\.tau and change nothing there. Delete the tau-check folder when done.
```
:::
