---
title: Command-line flags for Tau by Covia
sidebar_label: Command-line flags
description: Every command-line flag Tau accepts, what each does, the exact messages it prints, and its exit codes.
sidebar_position: 2
---

# Command-line flags for Tau by Covia

Tau by Covia is a Java program, so every flag works with `java -jar tau.jar`. Tau checks for the special modes first, in this order: `--self-test`, then `--soak-report`, then `--mcp-stdio`, then `--relaunch`. Anything else starts the desktop app. Building from source puts the jar at `target/tau.jar`.

## Installed copies

The native installers bundle their own Java and the jar, and their launchers pass arguments through in the same way.

| Installed copy | Bundled Java | Jar |
|---|---|---|
| macOS (`/Applications/Tau.app`) | `Contents/runtime/Contents/Home/bin/java` | `Contents/app/tau.jar` |
| Windows (`C:\Program Files\Tau` by default) | `runtime\bin\java.exe` | `app\tau.jar` |
| Linux `.deb` (`/opt/tau`) | `lib/runtime/bin/java` | `lib/app/tau.jar` |
| Linux AppImage | inside the image | inside the image |

The AppImage has no stable inner path, so point tools that need a jar at a separately built `tau.jar`.

## Summary

| Command | What it does | Exit codes |
|---|---|---|
| `java -jar tau.jar [config]` | Starts the desktop app. | 0, 64, 66 |
| `java -jar tau.jar --unlock [config]` | Starts unattended with the remembered passphrase. | 0, 1, 64, 66 |
| `java -jar tau.jar --takeover [config]` | Takes over a running Tau without asking. | 0, 64, 66 |
| `java -jar tau.jar --mcp-stdio [config]` | Runs a stdio MCP bridge to the running Tau. | 0, 1, 64 |
| `java -jar tau.jar --relaunch [config]` | Starts a new Tau that opens with the remembered passphrase and takes over, then exits. | 0, 1, 64 |
| `java -jar tau.jar --self-test <folder>` | Runs a headless end-to-end check in a throwaway folder. | 0, 1, 2, 64 |
| `java -jar tau.jar --soak-report <folder>` | Judges a soak recorded in a data folder. | 0, 1, 2, 3, 64 |

`[config]` is an optional path to a `config.json`. Its folder becomes the data folder (see [config.json](./config-json.md#the-data-folder-follows-the-file)). Without it, Tau uses `~/.tau/config.json`.

## Starting the app

```bash
java -jar tau.jar [--unlock] [--takeover] [path/to/config.json]
```

Any argument that does not start with `--` is the config path. Any other `--` option fails with exit code 64 and prints:

```text
Unknown option --foo (the options are --unlock and --takeover)
```

If the config file cannot be loaded, Tau shows a dialog starting `Could not load the configuration file` and exits with code 66.

On the default data folder, if data from an older install is in `~/.brightside` and Tau is not set up yet, Tau first offers to bring it over: see [File locations](./file-locations.md#data-from-an-older-install). **Quit** there exits with code 0.

If something already answers on Tau's port:

- On a computer where this data folder has no vault yet (first run), Tau explains that it seems to be running already and exits with code 0. To run two, give the new one another `venue.port`.
- Otherwise Tau asks `Tau is already running on this computer.` with **Take Over** and **Cancel**, and a checkbox **Always take over without asking**. Cancel exits with code 0.

### --unlock

For a launch nobody is sitting at, such as a scheduled task. Tau opens with the remembered passphrase at once, without waiting for **Open Tau**, and comes up in the system tray (minimised when there is no tray). It needs a passphrase saved earlier with **Store my passphrase in plaintext on this computer** ticked.

| Situation | Output | Exit code |
|---|---|---|
| Tau is already running on the port (and `--takeover` is not given) | `Tau is already running on port 8085.` on standard output | 0 |
| This data folder is not set up | `Tau is not set up yet; run it without --unlock first.` | 1 |
| Data from an older install is waiting to be brought over | `There is data from before the rename in <folder>: open Tau without --unlock to bring it over.` on standard error, then the message above | 1 |
| No passphrase is remembered | `No passphrase is remembered; unlock once with 'Store my passphrase in plaintext on this computer' ticked, or run without --unlock.` | 1 |
| Opening with the remembered passphrase, or starting, fails | the reason, on standard error | 1 |

On Windows, **Settings → General → Startup → Start Tau when I sign in to Windows** registers an `--unlock` launch under the current user's `Run` key.

### --takeover

Takes over a running Tau without asking, and presses **Open Tau** with the remembered passphrase if there is one. The passphrase dialog still shows progress and accepts the passphrase by hand if the remembered one fails. With `--unlock`, the takeover also happens unattended. The setting **Settings → General → Startup → Take over a Tau that is already running, without asking** does the same on every launch.

Tau leaves the running one alone when that one keeps its data in a newer format than this build reads.

## --mcp-stdio

```bash
java -jar tau.jar --mcp-stdio [path/to/config.json]
```

A small process for MCP clients that launch a command instead of speaking HTTP. It forwards MCP messages between standard input and output and `http://127.0.0.1:<port>/mcp`. It reads only `venue.port` from the config file, never opens the store, and never takes over a running Tau. It accepts neither `--unlock` nor `--takeover`.

The bridge sends one of these as `Authorization`, read again for every request:

1. The key in the `TAU_MCP_TOKEN` environment variable, when it is set. This is what **Connect a tool** writes for stdio clients.
2. Otherwise the login in `tool-token.json` beside the config file, which Tau keeps there only while **Keep a login as you for local tools** is ticked in **Settings → Access** (under **Local tools**, after **Show advanced options…**).

| Situation | Message on standard error | Exit code |
|---|---|---|
| Another option, or more than one config path | `Usage: java -jar tau.jar --mcp-stdio [path/to/config.json]` | 64 |
| Tau is not running and cannot be started automatically | `To start Tau automatically, unlock it once with 'Store my passphrase in plaintext on this computer' ticked and tick 'Keep a login as you for local tools' in Settings > Access.` | 1 |
| Tau was started but did not answer in 30 seconds | `Tau is still starting. Reconnect the MCP client once it is ready.` | 1 |
| Tau could not be started | `Tau could not start automatically. Open it to check the saved passphrase and see the logs.` | 1 |
| No usable credential, a config problem, a bad port, or a dropped connection | `Tau MCP connection failed. Unlock Tau, enable 'Keep a login as you for local tools' in Settings > Access, then reconnect the client. Check the configuration path and venue port.` | 1 |
| The client closes the connection | none | 0 |

When Tau is not running, the bridge starts it with `--unlock`, holding `mcp-startup.lock` in the data folder so that several clients share one start. It does so only when the passphrase is remembered and **Keep a login as you for local tools** is ticked: the store holds that choice, and Tau copies it to `prefs.properties` (`toolToken.keep`) at each start and each change, so the bridge can read it before the store is open. The bridge counts Tau as up only when a whole answer comes on the port within two seconds. Closing a client ends its bridge, never Tau.

## --relaunch

```bash
java -jar tau.jar --relaunch [path/to/config.json]
```

Starts a new Tau with `--unlock --takeover` and exits at once. It is how a local tool, such as the self-improvement loop, brings in a new build without holding a login. A jar is first copied into `<data folder>/run/`, so the build can be replaced while its copy runs. It needs a remembered passphrase. Run from your own shell it asks nothing, while the [`v/ops/tau/relaunch`](./operations.md#relaunch) operation asks you before it starts another build.

| Situation | Output | Exit code |
|---|---|---|
| Started | `Started Tau as process <pid> from <path>; it unlocks and takes over from any Tau running. Its log says how it went.` | 0 |
| Another option, or more than one config path | `Usage: java -jar tau.jar --relaunch [path/to/config.json]` | 64 |
| No passphrase remembered | `No passphrase is remembered in <folder>, so a new Tau could not unlock by itself: unlock once with 'Store my passphrase in plaintext on this computer' ticked.` | 1 |
| The process could not start | `Could not start Tau: <reason>` | 1 |

## --self-test

```bash
java -jar tau.jar --self-test /tmp/tau-self-test
```

Proves an installed copy works end to end, headless, in a throwaway data folder, through the same code the app runs. It never touches `~/.tau` or a running Tau: the venue takes a free port. The folder must be empty, or one an earlier self-test made (it holds `.tau-self-test`).

The first run sets up a new identity with the fixed passphrase `self-test-only-passphrase` and the offline echo bot, then checks each step. A second run in the same folder reopens the store it left and checks that the first run's chat turn is still there.

| Step | What it checks |
|---|---|
| `runtime` | The Java version in use. |
| `character` | Whether Tau's character is present and reads. Without one the step is SKIP and the τ glyph stands in. |
| `venue` | The venue starts. |
| `identity`, `onboarding` | An identity is made and saved (or found again on a second run). |
| `loopback` | The venue answers on loopback and is refused on the computer's other addresses. |
| `web-origins` | A request from a website is refused and one from a page on this computer is allowed (the `corsOrigins` default). |
| `chat` | A chat turn with the echo bot returns the greeting. |
| `token` | A Read only named token reaches its tools over MCP. |
| `token-revoked` | The revoked key is refused. |
| `room` | A room post is made and read back. |
| `close`, `clean-close` | The store closes cleanly. |
| `history` | On a second run, the first run's chat turn is in the reopened store. |

Each step is reported as PASS, FAIL, or SKIP (with the reason) on standard output and appended to `<folder>/self-test-report.txt`, since a Windows launcher has no console.

| Situation | Message | Exit code |
|---|---|---|
| Every step passed | the report | 0 |
| A step failed | the report | 1 |
| No folder given | `Usage: tau --self-test <empty or self-test folder>` | 64 |
| The folder is `~/.tau` | `Self-test refused: <path> is the default data directory; use an empty folder` | 2 |
| The folder holds other files | `Self-test refused: <path> is not empty and was not made by a self-test` | 2 |
| The folder cannot be prepared | `Self-test could not prepare <path>: <reason>` | 2 |

## --soak-report

```bash
java -jar tau.jar --soak-report <data folder>
```

Reads a soak that a data folder with `"soak": true` in its `config.json` recorded under `soak/` (see [config.json](./config-json.md#top-level-keys)), judges it against the bar of no freezes and no store repairs over seven days, and at least one quit that a later launch found closed cleanly, and prints the report. It also writes `soak/report.txt` and one `day-<date>.txt` per day there. It is headless and read-only, never opens the store, and is safe to run while Tau runs. Naming the soak's `config.json` instead of its folder also works. A printed report ends with `Written to <folder>/soak/report.txt`.

| Situation | Message | Exit code |
|---|---|---|
| The soak met the bar | the report | 0 |
| The soak failed the bar | the report | 1 |
| The folder holds no soak | `No soak is recorded in <folder>/soak. Set "soak": true in its config.json and run Tau.` | 2 |
| Not enough is recorded yet | the report | 3 |
| No folder given | `Usage: tau --soak-report <data folder of the soak>` | 64 |

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Success, or nothing to do (another Tau is running and was left alone). |
| 1 | Failure: an unattended start failed, no passphrase was remembered, the bridge failed, a relaunch failed, a self-test step failed, or a soak failed its bar. |
| 2 | The self-test refused the folder, or `--soak-report` found no soak. |
| 3 | `--soak-report`: not enough of the soak is recorded yet. |
| 64 | Wrong arguments. |
| 66 | The config file could not be loaded. |

## Related

- [Environment variables and system properties](./environment.md)
- [The MCP endpoint](./mcp.md)
- [File locations](./file-locations.md)
