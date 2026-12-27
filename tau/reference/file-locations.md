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

| Path | What it is | Encrypted |
|---|---|---|
| `config.json` | Your settings ([reference](./config-json.md)). | no |
| `prefs.properties` | Choices made in the app that act before the store opens: theme, layout, startup, tray, and a copy of **Keep a login as you for local tools** (`toolToken.keep`) for the `--mcp-stdio` bridge ([reference](./config-json.md#prefsproperties)). | no |
| `file-roots.json` | Folder changes made in the **Files** screen. | no |
| `trusted-sites.json` | Trusted sites added or removed on **Settings → Connections → Web reading**, as `added` and `removed` lists laid over `venue.adapters.tauweb.trustedSites` ([reference](./config-json.md#trusted-sitesjson)). Holds no secrets. Absent until you change the list on screen. | no |
| `venue.etch` | The store: conversations, memory, skills, agents, saved keys, personal drives, and the job record. | yes |
| `venue.etch.unclean-<yyyyMMdd-HHmmss>` | The store as it was before a start-up repair after an unclean close. Remove it once the repaired store has proved itself (**Settings → General → Data store → Remove kept files…**). | yes |
| `venue.etch.compact` | Present while compaction is asked for; the next start compacts the store and removes it. | no |
| `vault.salt` | The non-secret salt for hardening your passphrase. Made at setup or by a recovery, and kept when you change your passphrase. | no |
| `vault.salt.damaged` | Normally absent: a damaged salt that a recovery replaced. | no |
| `identity.enc` | Your identity key, encrypted with your passphrase. Rewritten when you change it. | yes |
| `keys.enc` | Normally absent: provider keys an older install kept here are moved into the store at start and the file deleted. | yes |
| `identity.json` | Normally absent: the name an older install kept here is moved into the store at start and the file deleted. | no |
| `unlock.passphrase` | Your passphrase in plain text, only if you ticked **Store my passphrase in plaintext on this computer**. Removed when you change your passphrase or recover with your phrase. | no |
| `tool-token.json` | A login as you for local tools, as `{"Authorization": "Bearer <jwt>"}`. Kept only while **Keep a login as you for local tools** is ticked; valid 24 hours, replaced hourly, removed when Tau quits. Owner-only permissions on macOS and Linux. | no |
| `operator-token.json` | The same for a venue operator login, while **Keep a venue operator login for local tools** is ticked. | no |
| `claude-code-token.json` | The key of the access token `claude-code`, only if you put it there for the [self-improvement loop](../guides/self-improvement.md). Works until the token expires or you revoke it; quitting Tau leaves the file in place. | no |
| `mcp-startup.lock` | Coordinates `--mcp-stdio` bridges that start Tau. Holds no credentials. | no |
| `logs/tau.log` | The application log. Rolls daily and at 10 MB as `tau.<yyyy-MM-dd>.<n>.log`, kept 7 days, 100 MB in all. | no |
| `logs/audit.log` | Sign-ins, refusals, token issue, and secret writes. Kept 30 days, 100 MB in all. | no |
| `logs/access.log` | One line per HTTP request. Request bodies and query strings are not logged. Kept 7 days, 50 MB in all. | no |
| `files/` | Tau-managed files: the writable `files` root. | no |
| `code/` | Source checkouts the assistant works on: the writable `code` root. | no |
| `code/tau/` | Tau's own source, the default Claude Code project. Created empty. | no |
| `code/last-good.jar`, `code/.covia-installed` | Kept by the self-improvement loop, if you run it. | no |
| `skills/` | Your skill files, imported into your agent at every start. A `README.md` is written on first run. | no |
| `themes/` | Extra `*.theme.json` themes (**Settings → Theme → Open themes folder**). | no |
| `run/` | The copy of the jar a relaunch started from. Earlier copies are removed at the next relaunch. | no |
| `backups/<yyyyMMdd-HHmmss>-<reason>/` | Snapshots of the store and what opening it needs. Owner-only permissions on macOS and Linux. See below. | yes (the store) |
| `last-build` | Names the build that last opened the store, and the format it left the store in. | no |
| `soak/` | Only when `"soak": true` is set in `config.json`: a soak's samples, events, daily summaries, and report ([reference](./config-json.md#top-level-keys)). Safe to delete. | no |
| `character/` | Optional: a character pack, put here by **Settings → Theme → Add character pack…**. Deleting it brings back the one an installed release carries, or the τ glyph. | no |
| `cache/speech/` | The speech models and engine libraries that voice typing and reading aloud download once you agree. Safe to delete. | no |

The `logs/` folder is also a read-only root, so your assistant can read its own logs but not change them. **Settings → General → Open logs folder** opens it.

## Backups

Tau takes a snapshot into `backups/`:

- automatically, when a new build first opens the store, as `<stamp>-before-<version>`;
- when you choose **Settings → General → Data store → Back up now**, as `<stamp>-now`.

Each snapshot holds the store and, when present, `identity.enc`, `vault.salt`, `config.json`, `prefs.properties`, `file-roots.json`, `trusted-sites.json`, and an older install's `identity.json`. It never copies `unlock.passphrase`, `tool-token.json`, `operator-token.json`, or `keys.enc`. On macOS and Linux the `backups/` folder, each snapshot, and every file in it are readable by you alone; on Windows they take your user's own permissions. The last five snapshots are kept, and the latest from before an upgrade that changed how the store is written.

Each snapshot still opens with the passphrase it was taken with, even after you set a new one. **Settings → General → Data store → Delete backups…** deletes every snapshot, after asking. It cannot be undone. A snapshot that could be deleted only in part holds a `PARTLY-DELETED.txt` file and can't be restored; Tau tries it again at the next snapshot.

There is no restore button. To restore, quit Tau, then copy a snapshot's files back into the data folder by hand. See [Backups and recovery](../guides/backups-and-recovery.md).

## Outside the data folder

| What | Where | OS |
|---|---|---|
| Start at sign-in | Registry `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, value `Tau` (or `Tau (<data folder>)` for another data folder) | Windows only |

### Data from an older install

An older install, from before Tau had its present name, kept its data in `~/.brightside` (`%USERPROFILE%\.brightside` on Windows). When Tau starts on its default data folder, finds that one, and has no install of its own yet, it offers to bring the data over:

- **Bring it over** copies the folder to `~/.tau`, and then renames the original to `~/.brightside-before-tau`. Your identity, chats, memory, skills, keys, and passphrase stay the same.
- **Start fresh** sets up a new identity and leaves the old folder alone.
- **Quit** changes nothing, and Tau asks again next time.

| Path, beside the data folder | What it is |
|---|---|
| `~/.brightside-before-tau` | The original, kept so that you can go back. Remove it once Tau has run well for a while. |
| `~/.tau-before-move` | Only when `~/.tau` held a setup that was never finished: that setup, set aside. |
| `~/.tau-moving.lock` | An empty file that keeps two copies of Tau from bringing the data over at once. |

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
