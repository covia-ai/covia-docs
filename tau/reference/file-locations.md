---
title: File locations in Tau by Covia
sidebar_label: File locations
description: Where Tau keeps its settings, encrypted store, identity, logs, logins, skills, backups, and other files on macOS, Windows, and Linux.
sidebar_position: 7
---

# File locations in Tau by Covia

Tau by Covia keeps everything in one data folder, with the same layout on every OS. Installing, upgrading, and uninstalling never create, change, or remove anything in it.

| OS | Data folder |
|---|---|
| macOS | `~/.tau` (`/Users/<you>/.tau`) |
| Linux | `~/.tau` (`/home/<you>/.tau`) |
| Windows | `%USERPROFILE%\.tau` (`C:\Users\<you>\.tau`) |

Another data folder is used only when you start Tau with the path to a `config.json` elsewhere: that file's folder then holds everything below (see [config.json](./config-json.md#the-data-folder-follows-the-file)). To reset Tau completely, quit it, then remove the whole data folder.

## Contents

Paths are relative to the data folder.

| Path | What it is | Encrypted | Status |
|---|---|---|---|
| `config.json` | Your settings ([reference](./config-json.md)). | no | develop |
| `prefs.properties` | Choices made in the app that act before the store opens: theme, layout, startup, tray, and a copy of **Keep a login as you for local tools** (`toolToken.keep`) for the `--mcp-stdio` bridge ([reference](./config-json.md#prefsproperties)). | no | develop |
| `file-roots.json` | Folder changes made in the **Files** screen. | no | develop |
| `trusted-sites.json` | Trusted sites added or removed on **Settings → Connections → Web reading**, as `added` and `removed` lists laid over `venue.adapters.tauweb.trustedSites` ([reference](./config-json.md#trusted-sitesjson)). Holds no secrets. Absent until you change the list on screen. | no | develop |
| `venue.etch` | The store: conversations, memory, skills, agents, saved keys, personal drives, and the job record. | yes | develop |
| `venue.etch.unclean-<yyyyMMdd-HHmmss>` | The store as it was before a start-up repair after an unclean close. Remove it once the repaired store has proved itself (**Settings → General → Data store → Remove kept files…**). | yes | develop |
| `venue.etch.compact` | Present while compaction is asked for; the next start compacts the store and removes it. | no | develop |
| `vault.salt` | The non-secret salt for hardening your passphrase. | no | develop |
| `identity.enc` | Your identity key, encrypted with your passphrase. | yes | develop |
| `keys.enc` | Normally absent: provider keys an older install kept here are moved into the store at start and the file deleted. | yes | develop |
| `identity.json` | Where an earlier Tau kept the identity. | | develop |
| `unlock.passphrase` | Your passphrase in plain text, only if you ticked **Store my passphrase in plaintext on this computer**. | no | develop |
| `tool-token.json` | A login as you for local tools, as `{"Authorization": "Bearer <jwt>"}`. Kept only while **Keep a login as you for local tools** is ticked; valid 24 hours, replaced hourly, removed when Tau quits. Owner-only permissions on macOS and Linux. | no | develop |
| `operator-token.json` | The same for a venue operator login, while **Keep a venue operator login for local tools** is ticked. | no | develop |
| `mcp-startup.lock` | Coordinates `--mcp-stdio` bridges that start Tau. Holds no credentials. | no | develop |
| `logs/tau.log` | The application log. Rolls daily and at 10 MB as `tau.<yyyy-MM-dd>.<n>.log`, kept 7 days, 100 MB in all. | no | develop |
| `logs/audit.log` | Sign-ins, refusals, token issue, and secret writes. Kept 30 days, 100 MB in all. | no | develop |
| `logs/access.log` | One line per HTTP request. Request bodies and query strings are not logged. Kept 7 days, 50 MB in all. | no | develop |
| `files/` | Tau-managed files: the writable `files` root. | no | develop |
| `code/` | Source checkouts the assistant works on: the writable `code` root. | no | develop |
| `code/tau/` | Tau's own source, the default Claude Code project. Created empty. | no | develop |
| `code/last-good.jar`, `code/.covia-installed` | Kept by the self-improvement loop, if you run it. | no | develop |
| `skills/` | Your skill files, imported into your agent at every start. A `README.md` is written on first run. | no | develop |
| `themes/` | Extra `*.theme.json` themes (**Settings → Theme → Open themes folder**). | no | develop |
| `run/` | The copy of a jar that `--relaunch` started from. | no | develop |
| `backups/<yyyyMMdd-HHmmss>-<reason>/` | Snapshots of the store and what opening it needs. Owner-only permissions on macOS and Linux. See below. | yes (the store) | develop |
| `last-build` | Names the build that last opened the store. | no | develop |
| `soak/` | Only when `"soak": true` is set in `config.json`: a soak's samples, events, daily summaries, and report ([reference](./config-json.md#top-level-keys)). Safe to delete. | no | develop |
| `character/` | Optional: Tau's character, when it is not beside the installed app. Without one Tau shows the τ glyph. | no | develop |

The `logs/` folder is also a read-only root, so your assistant can read its own logs but not change them. **Settings → General → Open logs folder** opens it.

## Backups

Tau takes a snapshot into `backups/`:

- automatically, when a new build first opens the store, as `<stamp>-before-<version>`;
- when you choose **Settings → General → Data store → Back up now**, as `<stamp>-now`.

Each snapshot holds the store and, when present, `identity.enc`, `vault.salt`, `config.json`, `prefs.properties`, `file-roots.json`, and `trusted-sites.json`. It never copies `unlock.passphrase`, `tool-token.json`, `operator-token.json`, or `keys.enc`. On macOS and Linux the `backups/` folder, each snapshot, and every file in it are readable by you alone; on Windows they take your user's own permissions. The last five snapshots are kept.

Each snapshot still opens with the passphrase it was taken with, even after you set a new one. **Settings → General → Data store → Delete backups…** deletes every snapshot, after asking. It cannot be undone.

There is no restore button. To restore, quit Tau, then copy a snapshot's files back into the data folder by hand. See [Backups and recovery](../guides/backups-and-recovery.md).

## Outside the data folder

| What | Where | OS |
|---|---|---|
| Start at sign-in | Registry `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, value `Tau` (or `Tau (<data folder>)` for another data folder) | Windows only |

### Installed program folders

| What | Where | OS |
|---|---|---|
| macOS app | `/Applications/Tau.app` | macOS |
| Windows program | `C:\Program Files\Tau` (chosen at install) | Windows |
| Linux `.deb` program | `/opt/tau` | Linux |

## Related

- [config.json](./config-json.md)
- [Security model](../concepts/security-model.md)
- [Backups and recovery](../guides/backups-and-recovery.md)
