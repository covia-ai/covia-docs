---
title: Troubleshooting Tau by Covia
sidebar_label: Troubleshooting
description: Fixes for Tau by Covia keyed by the exact message or symptom, plus the logs, Copy diagnostics, the Developer tab, and starting again from scratch.
sidebar_position: 1
---

# Troubleshooting Tau by Covia

Each heading below is the exact message Tau by Covia shows (in code formatting, with placeholders such as `<port>` for the parts that vary) or, where there is no message, the symptom. Search this page for the words you see. If Tau will not start at all, run the [self-test](#self-test-failed) first; once it is running, use [Copy diagnostics](#copy-diagnostics) and the [logs](#logs).

Paths below use `~/.tau`, the data folder on every system (`%USERPROFILE%\.tau` on Windows). If you start Tau with a settings file of your own, the data folder is that file's folder.

## Installing and the self-test

### `Self-test refused: <folder> is not empty and was not made by a self-test` \{#self-test-refused}

Exit code `2`. The self-test only runs in a folder that is new, empty, or one an earlier self-test made (it holds a `.tau-self-test` marker). Related refusals:

- `Self-test refused: <folder> is the default data directory; use an empty folder`: you pointed it at `~/.tau`. It never runs on your real data.
- `Self-test refused: <folder> is not a folder`: the path is a file.
- `Usage: tau --self-test <empty or self-test folder>` (exit code `64`): no folder followed `--self-test`.

Fix: pass a new path, such as `~/tau-check`. Commands per system: [macOS](../get-started/macos.md#check-it-worked), [Windows](../get-started/windows.md#check-it-worked), [Linux](../get-started/linux.md#check-it-worked).

### A self-test line says `FAIL` \{#self-test-failed}

Exit code `1`, and the report ends `RESULT FAIL (<n> failed)`. Read `self-test-report.txt` in the folder; each `FAIL <step>: <detail>` line names what broke.

| Step | What a failure means |
|---|---|
| `runtime` | Names the Java in use; an installed copy should use its bundled runtime |
| `character` | The build's character art could not be read. A jar with no `character` folder beside it reports `SKIP` here |
| `venue` / `run` | The venue did not start; the detail and `logs/tau.log` in the folder give the cause |
| `loopback` | The venue answered on an address other than `127.0.0.1`, or not at all |
| `web-origins` | A website's browser request was allowed, or a page on this computer was refused |
| `onboarding` | The identity was not saved |
| `chat` | The echo-bot chat turn did not come back |
| `token` / `token-revoked` | A Read only token could not list tools over MCP, or still worked after being revoked |
| `room` | A room post was not read back |
| `close` | The venue or its store did not close cleanly at the end of the run |
| `clean-close` / `identity` / `history` | (second run) the store needed a repair, or the first run's identity or chat was missing |

`SKIP` lines are checks that could not run on this computer (for example, `loopback` when the computer has no other address); they do not fail the run. If a check fails on a clean install, report it with the whole report attached.

## Starting up

### `Could not load the configuration file` \{#could-not-load-config}

A dialog with the path to `config.json` and the parser's message, then Tau exits with code `66`. The file is JSON5 (comments are allowed) and must be a single object. Common causes are a missing comma, an unclosed brace, or a top level that is not `{ ... }` (`Configuration must be a JSON object`).

Fix: open `~/.tau/config.json` in a text editor and correct the line the message names, or move the file aside: Tau writes a fresh commented default the next time it starts. Every key: [config.json](../reference/config-json.md).

### `Unknown option <option> (the options are --unlock and --takeover)` \{#unknown-option}

Printed to standard error, exit code `64`. The desktop app accepts only `--unlock`, `--takeover`, and an optional path to a settings file. `--self-test`, `--mcp-stdio`, and `--relaunch` are separate modes with their own usage. Check the spelling (two hyphens). All flags: [CLI reference](../reference/cli.md).

### `Tau is already running on port <port>.` \{#unlock-already-running}

From `--unlock`, exit code `0`. Something already answers on the port, so `--unlock` leaves it alone and exits. This is not an error: Tau is up. If that is not your Tau, see [port in use](#port-in-use).

### `Tau is not set up yet; run it without --unlock first.` \{#unlock-not-set-up}

From `--unlock`, exit code `1`. The data folder has no identity yet. Open Tau normally once and [complete setup](../get-started/first-run.md).

### `There is data from before the rename in <folder>: open Tau without --unlock to bring it over.` \{#unlock-older-data}

From `--unlock`, which has nobody to ask. The folder holds an install from before Tau took its present name. `--unlock` then exits with code `1`, because Tau itself [is not set up yet](#unlock-not-set-up). Open Tau normally and choose whether to [bring it over](../get-started/first-run.md#bring-over-older-install).

### `No passphrase is remembered; unlock once with 'Store my passphrase in plaintext on this computer' ticked, or run without --unlock.` \{#unlock-no-passphrase}

From `--unlock`, exit code `1`. `--unlock` opens Tau without anyone present, so it needs a stored passphrase. Open Tau normally, tick **Store my passphrase in plaintext on this computer** on the **Welcome back** window and choose **Open Tau**. The same applies to `--relaunch`, which says `No passphrase is remembered in <folder>, so a new Tau could not unlock by itself: unlock once with 'Store my passphrase in plaintext on this computer' ticked.`

Storing the passphrase keeps it as plain text in `~/.tau/unlock.passphrase`; read [First run](../get-started/first-run.md#store-your-passphrase) before you choose it.

### `Tau took over from the one that was running, then couldn't start` \{#took-over-then-failed}

An unattended start (`--unlock --takeover`, or a relaunch) stopped the running Tau and then failed itself, so neither is running. The dialog gives the reason; the same reason is in `~/.tau/logs/tau.log` on a line starting `--unlock:`. A common cause is a relaunch into an older build that cannot read the store (see [newer store](#newer-store)). Start Tau normally to get it back.

### `That passphrase didn't work.` \{#passphrase-didnt-work}

On the **Welcome back** window. The passphrase is case-sensitive and checked exactly; try again, watching for Caps Lock and keyboard layout. If you have forgotten it, choose **Forgot passphrase?** and recover with your recovery phrase; Tau checks the phrase against your store before changing anything ([First run](../get-started/first-run.md#forgot-your-passphrase)). A wrong passphrase is reported only on this window, never in the log.

### `Part of the vault is missing or damaged, so no passphrase can open it.` \{#vault-damaged}

On the **Welcome back** window. `vault.salt` in the data folder is missing, or it or `identity.enc` is damaged. Put both back from the same backup, or choose **Forgot passphrase?** and use your recovery phrase. See [Missing or damaged files](../guides/backups-and-recovery.md#damaged-files).

### Your passphrase wasn't changed \{#passphrase-not-changed}

On **Settings → Vault** (**Vault → Passphrase** in the sidebar layout). In every case your old passphrase still works, unless the files it needs are damaged.

| Message | What to do |
|---|---|
| `That isn't your current passphrase. Nothing was changed.` | Type the passphrase you open Tau with now |
| `Your passphrase wasn't changed: keys from an older version are still being moved.` | Quit Tau, open it again, then try again |
| `Your passphrase can't be changed: part of the vault in the data folder is missing, damaged or changed since it was unlocked.` | Before you quit Tau, put `identity.enc` and `vault.salt` back from the same backup. With no backup, lock Tau, choose **Forgot passphrase?**, and use your recovery phrase |
| `Your passphrase wasn't changed. Check that the disk isn't full and no other program has the data folder's files open, then try again.` | Free some space or close the other program. `tau.log` has the details |

### The stored passphrase couldn't be deleted \{#stored-passphrase-left}

Another program may have `unlock.passphrase` open. Close it, then delete that file from the data folder.

### `couldn't start up. See the logs.` \{#couldnt-start-up}

The full message begins "Sorry" and names Tau. The venue failed to start after your passphrase was accepted. Open `~/.tau/logs/tau.log` and find `Venue failed to start`, followed by the cause. The sections below cover the common ones.

### `Venue failed to start` \{#venue-failed-to-start}

In `tau.log`, followed by the cause on the next lines. Find the cause among the headings on this page; if none matches, use [Copy diagnostics](#copy-diagnostics) and report it.

### `File lock failed on venue.etch` \{#file-lock-failed}

In `tau.log`. Another process still holds the store without answering on the port: a Tau that stopped part-way through quitting, or another program (such as a backup or sync tool) holding the file. Wait a moment and open Tau again, or quit that process. Keep `~/.tau` out of live-sync folders.

### Already running on this computer \{#already-running}

Two processes cannot share the store, so Tau checks the port before showing a window.

- **On a computer that is already set up**, Tau asks `Tau is already running on this computer.` and `Take over from it?`, with **Take Over** and **Cancel** and a checkbox **Always take over without asking**. **Take Over** asks the running copy to stop cleanly (using your identity's key, after you enter the passphrase) and waits until it has released the store. **Cancel** exits. The `--takeover` flag takes over without asking.
- **During first setup**, a new install cannot take over (it does not hold the running copy's key), so Tau says `Tau seems to be running on this computer already (something answers on port <port>).` and exits. Quit the other Tau (tray icon, then **Exit**) and start again, or give this copy another `venue.port` in its `config.json` to run two.

If taking over is refused, the running copy is left alone and the message says why:

- `Tau is already running on this computer and couldn't be taken over. Quit it (tray icon ▸ Quit) and try again.`: quit the running copy yourself. The item in the tray menu is **Exit**.
- `The Tau already running keeps its data in a newer format (version <n>) than this build reads (version <n>), so it was left running. Start a build on a newer Covia instead.`: this build is older than the one running. Keep using the running one, or start a newer build. A variant names one part of the data and ends `Start a newer build instead.`

### `Your data wasn't brought over` \{#not-brought-over}

The copy of an older install's folder could not be made. The old folder is as it was, and the dialog gives the reason, with **Try again**, **Start fresh**, and **Quit**.

| Reason | What to do |
|---|---|
| `The old build is still running. Quit it completely, from its tray icon, and try again.` | Quit the old build, then choose **Try again** |
| `There isn't enough free disk space: the copy needs <size> and <size> is free.` | Free some space, then choose **Try again** |
| `Something changed the old folder while it was being copied. Make sure the old build has quit.` | Quit the old build and anything else using the folder, then choose **Try again** |
| `The old config.json can't be read, so Tau can't tell where its data is.` | Correct `config.json` in the old folder, then choose **Try again** |
| `The old config.json keeps its data store outside the folder, at <path>. It has to be moved by hand.` | Quit, and move the store by hand. **Start fresh** leaves it where it is and makes a new identity |
| `Another Tau is already bringing this data over, or is being set up. Let it finish, then try again.` | Wait for the other window to finish |
| `Another Tau has just set up <folder>.` | Quit, and open Tau again |
| `The copy didn't finish: <reason>` | Read the reason, then choose **Try again** |

### `Tau is already set up here, so nothing was saved.` \{#set-up-elsewhere}

During first setup. The data folder already holds an identity this setup did not make, for example because another copy of Tau finished setup there first. The message continues `Quit, and open Tau again.` It then opens with the passphrase of the identity that is there.

### `The Tau already running on this computer has a different identity, so this one can't ask it to stop.` \{#different-identity}

The running copy uses another data folder (another identity). Only a copy with the same identity can ask it to stop. The message continues `Quit it (tray icon ▸ Quit) and try again.` Quit it with **Exit** in its tray menu and try again, or run this copy on another port.

### `Something is listening on port <port> but it isn't answering as Tau.` \{#port-in-use}

Another program holds Tau's port (`8085` by default). The message continues `Stop it, or change the port in config.json, and try again.` A variant names the HTTP status: `Something is listening on port <port> but it isn't Tau (HTTP <status>).`

Find the program:

```bash
lsof -nP -iTCP:8085 -sTCP:LISTEN          # macOS, Linux
```

```powershell
Get-NetTCPConnection -LocalPort 8085 -State Listen | Select-Object OwningProcess
```

Stop it, or set another port in `~/.tau/config.json`:

```json5
{ "venue": { "port": 8086 } }
```

Tools you connected point at the old port, so update their URLs (`http://127.0.0.1:8086/mcp`).

### `This data store was written by a newer Tau. Nothing was changed` \{#newer-store}

The store was upgraded by a newer build, and this build cannot read it. Nothing was changed. Start the newer Tau. An older build cannot undo an upgrade; to go back, restore the backup taken before the upgrade (see [Backups and recovery](../guides/backups-and-recovery.md)).

### `Your data couldn't be backed up` \{#no-backup}

Shown before an upgrade, when Tau can't make the backup it takes first. Nothing has changed yet. Free some disk space (the backup needs as much as your data takes now) and choose **Try again**, or **Quit** and start the version you had. **Go on without a backup** upgrades anyway, and you may then be unable to go back. See [Backups and recovery](../guides/backups-and-recovery.md#no-backup).

### `Tau couldn't relaunch.` \{#couldnt-relaunch}

From **Relaunch Tau…**, followed by the reason. The running Tau carries on. `Wait until Home is ready, then try again.` means Tau is still starting.

**Relaunch Tau…** reopens the same version. When an agent or a tool asks Tau to relaunch from another build, the request waits in your Inbox, and nothing starts until it is approved.

## The data store

### `Tau wasn't closed cleanly last time, so it checked and rebuilt its data store before starting.` \{#store-not-closed-cleanly}

Shown once the window opens after a crash, a forced quit, or a power cut. The message continues `The previous file is kept as venue.etch.unclean-<yyyyMMdd-HHmmss> in case anything is missing.` and may list what the check found. Repair restores the last saved checkpoint, so something written just before the crash can be missing.

Keep the `venue.etch.unclean-*` file until you have checked your conversations and settings. When you are happy, **Settings → General → Data store → Remove kept files…** deletes it (this cannot be undone).

This happens because `repairStore` is `true` by default in `config.json`.

### `Tau's data store wasn't closed cleanly last time. Set "repairStore": true in config.json` \{#repairstore-off}

You set `"repairStore": false`, so Tau stops instead of repairing. Either set it back to `true` (or remove the line) and start Tau, or restore a backup of `venue.etch` by hand.

### `Tau couldn't repair its data store` \{#store-repair-failed}

The repair itself failed; the message gives the reason. Related messages say where things are:

- `The store's last saved state is incomplete (<n> missing), so it was not replaced. The original is untouched at <path>; the partial rebuild is at <path>`
- `Could not install the repaired store; the original is back in place at <path> and the rebuild is at <path>`
- `Could not install the repaired store, and could not put the original back.` followed by both paths: rename one of them to `venue.etch`.

Do not delete any `venue.etch*` file. Restore a backup if you have one, and report the problem with [Copy diagnostics](#copy-diagnostics).

### `Tau was stopped part-way through compacting its data store` \{#interrupted-compaction}

A crash during a compaction you asked for left the store in files the launch-time repair cannot put right. Your data is still in the store. Keep every `venue.etch` file in the data folder exactly as it is: do not move, rename, or delete any of them. Putting it right needs manual repair tools. Report it with the message and the list of `venue.etch*` files, or restore a backup.

## Connecting tools over MCP

### The MCP client gets HTTP 401 \{#mcp-401}

Tau's MCP endpoint (`http://127.0.0.1:8085/mcp` by default) needs a key on every request: anonymous access is off. A 401 (with a `WWW-Authenticate: Bearer` header) means the key is missing, expired, revoked, or not this Tau's.

- **Named token**: open **Vault → Access** (or **Settings → Access**) and check the token is listed and in date. If it expired or was revoked, give it a new key and paste the new key into the tool's settings. A named token keeps working while Tau is locked.
- **Kept login for local tools** (`tool-token.json`): it lasts 24 hours, is refreshed hourly while Tau is open, and is removed when Tau quits or locks. Open Tau with your passphrase, or switch the tool to a named token.
- **Header form**: the header must be `Authorization: Bearer <key>`, with the word `Bearer` and one space.
- **Another data folder**: a key made by one Tau is refused by another (a separate data folder is a separate identity).

Setup per client: [Claude Code](../guides/connect-claude-code.md), [Codex](../guides/connect-codex.md), [Cursor](../guides/connect-cursor.md), [Claude Desktop](../guides/connect-claude-desktop.md), [other MCP clients](../guides/connect-other-mcp-clients.md). Tokens: [Permissions and tokens](../concepts/permissions-and-tokens.md).

### `User is not registered at this venue: <did>` \{#user-not-registered}

Only you, and users you add, can sign in to your venue. The request was signed with a key that belongs to neither. Give the tool a named token instead: **Connect a tool…** in **Settings → Access**.

### Connect a tool: test results \{#connect-a-tool-results}

**Test connection**, on the card that **Connect a tool…** shows, sends one `tools/list` request with the key.

| Result | What to do |
|---|---|
| `Works: the key reaches <n> tools.` | Nothing: the key works. The number depends on the access you chose (Read only is the default) |
| `The venue didn't accept this key. It may have expired or been revoked: make a new key.` | Give the token a **New key** under **Connected tools**, or choose **Connect a tool…** again, and paste the new settings into the tool |
| `Couldn't reach the venue. Check Tau is open and not locked.` | Open Tau. If you changed `venue.port`, the copied settings must use the new port |
| `The venue answered, but not as an MCP server should. The log has the details.` | Something else may be on the port ([port in use](#port-in-use)); otherwise check `tau.log` |

### `To start Tau automatically, unlock it once with 'Store my passphrase in plaintext on this computer' ticked and tick 'Keep a login as you for local tools' in Settings > Access.` \{#mcp-stdio-auto-start}

From `--mcp-stdio` (the stdio bridge Claude Desktop and other stdio clients run), exit code `1`. Tau was not running, and the bridge may start it only when both are true:

1. A passphrase is stored: tick **Store my passphrase in plaintext on this computer** on the **Welcome back** window.
2. **Keep a login as you for local tools** is ticked in **Settings → Access** (in the sidebar layout, **Vault → Access**). It is under **Local tools**, which shows after you choose **Show advanced options…** and confirm its warning.

Or start Tau yourself before the client connects. Related messages from the bridge:

- `Tau could not start automatically. Open it to check the saved passphrase and see the logs.`: the unattended start failed; see [`--unlock` messages](#unlock-no-passphrase) and `tau.log`.
- `Tau is still starting. Reconnect the MCP client once it is ready.`: the start took longer than 30 seconds. Reconnect.
- `Usage: java -jar tau.jar --mcp-stdio [path/to/config.json]` (exit code `64`): an unexpected argument.

### `Tau MCP connection failed.` \{#mcp-connection-failed}

The full message is `Tau MCP connection failed. Unlock Tau, enable 'Keep a login as you for local tools' in Settings > Access, then reconnect the client.` (sometimes followed by `Check the configuration path and venue port.`). The bridge had no usable login: Tau is locked, the kept login is off, or the settings path or port is wrong. Open Tau with your passphrase and tick the setting (under **Local tools**, after **Show advanced options…**), or give the bridge a named token in `TAU_MCP_TOKEN` instead.

With `TAU_MCP_TOKEN` set in the client's `env`, the bridge sends that key and needs no kept login. A value containing a space or line break is ignored.

### An agent or a tool may not do something \{#may-not}

Creating or revoking access tokens, managing envoys, answering your approval requests, and changing these permissions are each governed by a setting in **Settings → Access → What agents may do**. In every case below, nothing was changed.

| Message | What to do |
|---|---|
| `<name> may not <action>: it has not been granted that.` | Do it yourself in Tau, or grant it to that agent |
| `Nobody but the owner may <action>, and only in Tau itself: no agent, and no access token or login.` | Do it yourself in Tau, or change the setting the message names |
| `The yes to <action> was not given in Tau, and the owner's settings count no other.` | Have the agent ask again, and approve it in your Inbox in Tau |

All the settings: [What agents may do](../reference/screens-and-settings.md#what-agents-may-do).

## Models

### Model test results \{#model-test-not-working}

**Test** in **Settings → Models** sends the model one short request. Each headline is followed by the venue's reason, including the provider's own error.

| Result | What to do |
|---|---|
| `Not working: the key or the model needs fixing.` | Check the key belongs to the chosen provider and is pasted whole; choose another model if the key lacks access |
| `The provider couldn't answer just now. Try again later.` | The provider is busy or unreachable; try later or pick another provider |
| `The test call failed.` | Read the reason under it; `The test call failed in the venue; its log has the details` points to `tau.log` |
| `The test couldn't run.` | Tau could not start the test; check `tau.log` |

The reason may read `No answer from the model within <n> seconds; the provider may be busy or out of reach`. For Ollama, check it is running and the model is pulled ([Local models](../guides/local-models.md)).

After a failed test, a hint line may follow with the next step: `Check the key for this provider, or paste a new one.`, `Paste a key for this provider, or choose the echo bot, which needs none.`, or, for the failures in the [chat table below](#chat-problems), the same next step the chat gives (for Ollama, `Run ollama pull <model>, then send again.`).

### `No <provider> API key is set, so <model> can't answer yet.` \{#no-api-key-set}

Shown when Tau starts. Every message fails until a key is added. Add it in **Settings → Models** (it applies from the next message), or choose **Echo bot (offline, no key)** or a local model. An `ANTHROPIC_API_KEY` exported before Tau starts does not answer for your assistant: it reaches only Tau's own built-in helpers, and only while your venue's store holds no Anthropic key. Your assistant needs the key entered in **Settings → Models** ([Environment](../reference/environment.md)).

### A chat message shows a problem \{#chat-problems}

When a message fails, the chat shows what happened, what to try, and where the log is (`Settings → General → Open logs folder, tau.log`, with a `problem <ref>` to search for).

| Message | What to do |
|---|---|
| `No model key is set.` | `Add one in Settings → Models.` With no Anthropic key and `ANTHROPIC_API_KEY` in the environment, it says instead: `ANTHROPIC_API_KEY in the environment reaches only Tau's own helpers. Add the key in Settings → Models for your assistant.` |
| `The model provider didn't accept your key.` | Check the key in **Settings → Models**, or paste a new one |
| `Your model account has reached its limit.` | Check your plan or credit with the provider, or choose another model in **Settings → Models** |
| `That model isn't available to your key.` | Choose another model in **Settings → Models** |
| `<model> isn't available from <provider> any more.` | The provider no longer has that model. Choose another model in **Settings → Models** |
| `Ollama doesn't have <model> yet.` | `Run ollama pull <model>, then send again.` ([Local models](../guides/local-models.md)) |
| `Ollama isn't running on this computer.` | Start Ollama, then send again |
| `This conversation is too long for the model.` | Start a new chat, or choose a model with a larger context in **Settings → Models** |
| `The model declined to answer this message.` | Rephrase it, or choose another model. A provider's moderation refusal (HTTP 403) shows this too |
| `The model sent back an empty answer.` | Try again |
| `The model's answer couldn't be read.` | Try again, or choose another model |
| `<provider> didn't answer in time.` | Check your connection, then try again |
| `Tau couldn't reach <provider>.` | Check your connection, then try again |
| `The connection to <provider> dropped before it answered.` | Send again to try once more |
| `The connection to <provider> dropped before the reply was finished.` | Send again to try once more. What had arrived stays in the chat, marked `Interrupted` |
| `The model stopped sending anything, so Tau stopped waiting.` | Try again. **Settings → General → Give up on a silent model** sets how long Tau waits (five minutes to begin with) |
| `The model provider is busy or limiting how fast you can ask.` | Wait a minute, then send again |
| `The model provider had a problem on its side.` | Try again in a few minutes |
| `Couldn't reach the network.` | Check your connection and try again |
| `Tau is still starting up.` | Wait a moment and try again; if it keeps happening, restart Tau |
| `A tool the assistant used failed.` | Ask it to try another way, or check that tool's settings |
| `Refused: <permission> on <resource>.` | That permission was not given to this agent or token. For a tool's token, change its access in **Vault → Access**; for a room, its owner decides who takes part, in **Rooms** |
| `Something went wrong.` | Try again; if it keeps happening, look in the log |

A provider's own words such as "requires X on Y" or "not permitted" are not read as a refused permission: only the venue's own refusals show as `Refused:`.

### A reply is taking too long \{#stop-this-reply}

After about 20 seconds the thinking bubble shows a stop control. If the model has sent nothing for 30 seconds or more, the bubble says so: `Nothing from the model for …`. It asks **Stop this reply?**:

- **Stop waiting** ends only the wait. You can carry on chatting at once; what the assistant is still doing finishes on its own, and its reply appears if it answers.
- **Stop the assistant** also interrupts the step it is running now, such as a tool call that never returns, and frees it for your next message.
- **Keep waiting** closes the question.

Nothing that already happened is reversed. To cancel a single job, open **Jobs**, select it, and cancel it there. Cancelling a chat's job stops the assistant's work on that reply ([Record and jobs](../concepts/record-and-jobs.md)).

## Skills

### A skill in `~/.tau/skills` does not appear \{#skill-skipped}

Skills in `~/.tau/skills` are imported when Tau opens. A skill without a description is skipped, and `tau.log` says so on a line like:

```text
Imported 0 filesystem skill(s) into w/skills (2 unchanged) ... skipped 1: {my-skill=needs a non-empty 'description' in its frontmatter}
```

Fix: give the `SKILL.md` a frontmatter block with a one-line `description`:

```markdown
---
description: Drafts release notes from merged pull requests.
---
```

Other checks: the layout must be `~/.tau/skills/<name>/SKILL.md` or `~/.tau/skills/<name>.md` (`README.md` is ignored); the skill's name comes from the folder or file name, not from a `name` field; and import runs at launch, so quit and reopen Tau after adding one. Full guide: [Write a skill](../guides/write-a-skill.md).

## Diagnostics

### Logs \{#logs}

Tau writes plain-text rolling logs to `~/.tau/logs`:

| File | Holds | Kept |
|---|---|---|
| `tau.log` | The app's log (rolled daily as `tau.<yyyy-MM-dd>.<n>.log`) | 7 days, up to 100 MB |
| `audit.log` | The venue's audit trail | 30 days |
| `access.log` | Requests to the venue | 7 days |

Open the folder from **Settings → General → Advanced → Open logs folder**. Logs are not encrypted. To follow the log live:

```bash
tail -f ~/.tau/logs/tau.log
```

```powershell
Get-Content "$env:USERPROFILE\.tau\logs\tau.log" -Wait -Tail 50
```

### Copy diagnostics \{#copy-diagnostics}

**Settings → Developer → Report a problem → Copy diagnostics** copies a report ready to paste into a bug report, and shows `Copied, with secrets taken out`. It holds:

- the Tau and Covia versions, and your platform;
- the safety settings in force, one line each: `Venue bound to`, `Anonymous access`, `New users created on first sign-in`, `Login as you kept for local tools`, `Venue operator login kept for local tools`, `Passphrase remembered on this computer`, `Access token keys kept sealed by the venue`, and `Audit and access logs`;
- the venue's adapters and their status;
- the last 200 log lines.

Before copying, Tau removes anything shaped like a key, a token, a signed login, a seed, a passphrase, or an email address, and your home folder path. Read the report before you share it all the same.

### The Developer tab \{#developer-tab}

**Settings → Developer** shows how Tau is running:

- **Venue**: **Status** (where the venue answers and what it is bound to, or `Not running`), **Versions**, **Adapters**, and the buttons **Open dashboard** (the venue's web dashboard, in your browser) and **Show raw context** (exactly what the model receives for the chat on screen).
- **Files**: **Settings file**, with **Open settings file** and **Open logs folder**.
- The live log, with a **Level** filter (All, INFO, WARN, ERROR), a **Contains** filter, and **Refresh**.
- **Report a problem**, with **Copy diagnostics**.

## Starting again from scratch \{#start-again}

Removing the data folder deletes your identity, conversations, memory, skills, saved keys, and tokens. Without a backup and your recovery phrase, it cannot be reversed. Backups live inside the data folder (`~/.tau/backups`), so copy any you want to keep somewhere else first.

1. Quit Tau (**Quit Tau** in **Settings → General**, **Exit** in the tray menu, or **Cmd+Q** / Ctrl+Q). Check no Tau is still running.
2. If you turned on **Start Tau when I sign in to Windows**, turn it off first, or remove the `Tau` value under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` afterwards.
3. Remove the folder:

   ```bash
   rm -rf ~/.tau
   ```

   ```powershell
   Remove-Item -Recurse -Force "$env:USERPROFILE\.tau"
   ```

4. Open Tau. It starts [first-run setup](../get-started/first-run.md). To keep your identity, choose **Import an existing recovery phrase**; your old data does not come back without the store.

Uninstalling Tau leaves the data folder alone, so uninstalling alone does not start you again from scratch. Restoring from a backup instead: [Backups and recovery](../guides/backups-and-recovery.md).
