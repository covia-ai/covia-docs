---
title: Backups and recovery in Tau by Covia
sidebar_label: Backups and recovery
description: What Tau backs up and when, how to restore a backup by hand, how crash repair works, and what the recovery phrase can and cannot bring back.
sidebar_position: 11
---

# Backups and recovery in Tau by Covia

Everything Tau by Covia keeps for you (conversations, memory, skills, agents, and the secret stores with your provider keys) lives in one encrypted file, `venue.etch`, in your data folder. Your identity lives in `identity.enc`, opened by your passphrase or recreated from your recovery phrase. This guide covers keeping copies of those, putting a copy back, and what happens after a crash.

Restoring is a manual copy of files: there is no restore button, and Tau can't undo a restore.

## Before you start

- Know your data folder: `~/.tau` on macOS and Linux, `%USERPROFILE%\.tau` on Windows (or the folder of the `config.json` you start Tau with).
- Keep your recovery phrase offline, apart from the computer. It is the only way back to your identity if you forget your passphrase.

## What you need to recover what

| You still have | Identity | Conversations, memory, skills, agents | Provider keys |
|---|---|---|---|
| The whole data folder and your passphrase | yes | yes | yes |
| `venue.etch` and your recovery phrase | yes (a new passphrase is set) | yes | yes |
| Your recovery phrase only | yes | no (an empty store is made) | no |
| `identity.enc`, `vault.salt`, and your passphrase, no store | yes | no | no |
| `venue.etch` alone | no | no | no |

The store cannot be opened without the seed behind your identity, and the phrase cannot recreate a store that is lost. There is no online recovery service and no escrow.

## Automatic backups

Tau copies its data store into `backups/` in your data folder:

- **Before a new build first opens the store.** A build is known by its version and when it was built. Starting a build that has not opened this store before makes a backup first, with the store still closed, before any upgrade of the store's format runs. The folder is named `<yyyyMMdd-HHmmss>-before-<version>`, where the version is that of the new build about to open the store. The start-up progress shows "Backing up the data store before upgrading…". An upgrade makes one backup, however many starts it takes.
- **When you ask.** **Settings → General**, under **Data store**, **Back up now**. The folder is named `<yyyyMMdd-HHmmss>-now`. Tau says: `Backed up to <folder>. The last 5 backups are kept; your passphrase and access tokens are never copied.`

The newest **five** backups are kept, and with them the latest one from before an upgrade that changed how the store is written, because an older Tau can open only that one. **Open backups folder**, beside **Back up now**, shows them in your file manager. A first run, with no store yet, makes none.

### When a backup can't be made \{#no-backup}

If Tau can't make the backup before an upgrade, for example because the disk is full, it asks before it opens the store. Nothing has changed at that point:

- **Try again**, once you have freed some space. The backup needs as much free space as your data takes now.
- **Go on without a backup**. You may then be unable to go back to the version you had.
- **Quit**.

A start with nobody to ask (`--unlock`) stops and gives the reason.

Each backup holds:

| Copied | Never copied |
|---|---|
| `venue.etch` | `unlock.passphrase` (your remembered passphrase) |
| `identity.enc` | `tool-token.json` and `operator-token.json` (kept logins) |
| `vault.salt` | `keys.enc` |
| `config.json`, `prefs.properties`, `file-roots.json`, `trusted-sites.json`, and an older install's `identity.json` | |

So opening a backup takes your passphrase or your recovery phrase, as the store itself does.

Where the file system has owner permissions (macOS and Linux), the `backups/` folder, each backup's folder, and every file in it can be read by you alone. On Windows they follow your user account's own access rules.

Each backup's `identity.enc` stays under the passphrase it was taken with. If you [change your passphrase](#change-passphrase) or [recover with your phrase](#forgotten-passphrase), an older backup still opens with the old one. If the old passphrase may be known to someone else, delete the backups: **Settings → General**, under **Data store**, **Delete backups…** removes every backup after asking ("This can't be undone."). If another program has a backup's files open, Tau says how many it could not delete. One left in part holds a `PARTLY-DELETED.txt` file and can't be restored; Tau tries it again at the next backup.

Not in backups: `skills/`, `files/`, and `code/`. They sit outside the store as plain files. Copy them yourself if they matter.

## Back up by hand

1. Quit Tau (**Quit Tau** in **Settings → General**, ⌘Q or Ctrl+Q, or **Exit** from the tray icon), so the store records a clean close.
2. Copy the whole data folder somewhere safe.
3. Leave out `unlock.passphrase`, unless the copy is itself protected as well as your passphrase is: anyone who reads that file can open your vault. `tool-token.json` and `operator-token.json` are removed when Tau quits and are not needed.

## Restore a backup

1. Quit Tau, so nothing holds the store.
2. Move the current `venue.etch` out of the data folder (and `identity.enc` and `vault.salt`, if you are restoring those too). Move them rather than delete them.
3. Copy the backup's files into the data folder.
4. Start Tau and open it with the passphrase the backup was taken with, or with your recovery phrase.
5. Check your conversations, memory, and agents. Keep the moved-aside files until you are satisfied.

A restore brings back the store as it was when the backup was made. Everything written after that, such as newer conversations, memory, and jobs, is not in it.

A backup made while Tau was running (**Back up now**) restores like a store that was not closed cleanly: Tau checks and rebuilds it at the first start, as below.

A backup made before an upgrade holds the store in the older format. A newer build opens it and may upgrade it again. An older build cannot open a store a newer build has upgraded; it stops with "This data store was written by a newer Tau. Nothing was changed: start the newer Tau to open it." To go back to an older build after an upgrade, restore the backup made just before the upgrade (its folder name carries the version of the build that upgraded the store) and start the older build.

## After a crash

If Tau was not closed cleanly (a crash, a power cut, a launch stopped dead), the store cannot be opened as it is. With `repairStore` set to `true` (the default) in `config.json`, the next launch:

1. shows "Checking the data store…",
2. rebuilds the store into a fresh file,
3. keeps the old file beside it as `venue.etch.unclean-<yyyyMMdd-HHmmss>`,
4. opens the chat with a note: "Tau wasn't closed cleanly last time, so it checked and rebuilt its data store before starting. The previous file is kept as venue.etch.unclean-… in case anything is missing."

If the check could not read the whole old file, the note adds: "The check could not read the whole old file, so anything written after the last save may be missing." The repair brings back the last saved point, not necessarily every change made just before the crash.

Keep the `unclean` file until you are sure nothing is missing. **Settings → General → Data store** lists kept files, and **Remove kept files…** deletes them after asking ("This can't be undone.").

To be stopped instead, set `"repairStore": false`. The launch then ends with: `Tau's data store wasn't closed cleanly last time. Set "repairStore": true in config.json to have it repaired on launch, or restore a backup of venue.etch.`

If Tau was stopped part-way through compacting its store, it refuses to open it ("Tau was stopped part-way through compacting its data store, and can't open it until that is put right by hand.") Your data is still in the store. Keep every `venue.etch` file as it is and ask for help; see [Troubleshooting](../help/troubleshooting.md#interrupted-compaction).

## Change your passphrase \{#change-passphrase}

You need your current passphrase. If you have forgotten it, use your recovery phrase [instead](#forgotten-passphrase).

1. Open **Settings → Vault** (**Vault → Passphrase** in the sidebar layout).
2. Under **Change passphrase**, enter your **Current passphrase**, then the **New passphrase**, and the same again in **New passphrase again**. It must be at least 8 characters.
3. Choose **Change passphrase**. Tau says `Passphrase changed. Use the new one from now on.`

Nothing restarts. If the change fails, or the computer stops part-way, either the old passphrase or the new one opens Tau.

| | After the change |
|---|---|
| Your recovery phrase, identity, conversations, and keys | the same |
| Access tokens and logins | still work. If someone else has used your passphrase, revoke them in **Settings → Access** |
| A passphrase stored on this computer | forgotten, and so is opening Tau without asking. Store the new one at the next open if you want that |
| Backups | each still opens with the passphrase it was made under. Tau tells you how many there are |
| A folder kept from an older install (`~/.brightside-before-tau`) | still opens with the passphrase it had, which may be stored in it. Tau names the folder; delete it once you no longer need it |

## Forgotten passphrase

1. On the window that asks for your passphrase, choose **Forgot passphrase?**.
2. Enter the recovery phrase and a new passphrase.

The **Recover Tau** window says the phrase reopens your chats, memory, and saved API keys as they are.

Tau checks the phrase against the store in your data folder before it changes anything. Only then does it write a new `identity.enc`, and after that clear any remembered passphrase and the kept logins for local tools. Your conversations, memory, skills, and provider keys come back with the store. A valid phrase for a different identity is refused when a store is present.

Backups made before the recovery still open with the old passphrase. If you are recovering because someone else may know it, use **Delete backups…** under **Settings → General → Data store** afterwards.

## Missing or damaged files \{#damaged-files}

`identity.enc` and `vault.salt` work as a pair. If `vault.salt` is missing, or either file is damaged, no passphrase can open Tau, and the **Welcome back** window says so. There are two ways back:

- **From a backup.** Quit Tau and copy both files from the same backup into the data folder. Tau then opens with the passphrase that backup was made under.
- **With your recovery phrase.** Choose **Forgot passphrase?** and follow the steps above. Tau makes a new `vault.salt` if it needs one, and keeps a damaged one as `vault.salt.damaged`.

If `identity.enc` is gone altogether, Tau starts as a new install. Quit and put the pair back from a backup, or choose **Import an existing recovery phrase** and enter your phrase: it opens the store that is already there.

Tau notices a file that is the wrong size. One that is the right size but holds something else looks the same as a wrong passphrase. If you are sure of your passphrase and it is refused, try the pair from a backup.

## Start again

To reset Tau completely, quit it, then remove the whole data folder. The next start runs first-run setup. Installing, upgrading, and uninstalling Tau never touch the data folder, so an uninstall alone does not reset it.

Remove the folder only if you have a copy of anything you want to keep: without `venue.etch`, your recovery phrase brings back your identity but none of your data.

## Check it worked

- After **Back up now**, the folder named in the message exists and holds `venue.etch` and `identity.enc`.
- Under **Data store**, the line under **Back up now** says how many backups are kept.
- After a restore, Tau opens with your passphrase, and your conversations are in **Chats**.

## If it goes wrong

| Message | What to do |
|---|---|
| `Couldn't back up.` followed by a file error | Check free disk space and that you can write to the data folder. |
| `This data store was written by a newer Tau. Nothing was changed: start the newer Tau to open it.` | Start the newer build, or restore a backup made before the upgrade. |
| `Tau couldn't repair its data store:` followed by a reason | The repair failed. Keep every `venue.etch` file, restore a backup, or ask for help. |
| `Part of the vault is missing or damaged, so no passphrase can open it.` | See [Missing or damaged files](#damaged-files). |
| Tau `couldn't delete` one or more backups | Another program may have a file there open. Close it, then try again. |
| A restored backup will not open with your passphrase | It holds the `identity.enc` from when it was taken, under the passphrase you had then. Use that passphrase, or your recovery phrase. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Help me back up Tau by Covia safely.
1. Check whether Tau is running. If it is, ask me to quit it (Settings → General → Quit Tau) before copying anything; do not kill the process.
2. Copy the data folder (~/.tau, or %USERPROFILE%\.tau on Windows) to a destination I choose, excluding unlock.passphrase, tool-token.json, and operator-token.json.
3. List what was copied and its total size. Do not open, print, or upload venue.etch, identity.enc, or any secret file.
4. If a backups/ folder exists, list its folders and tell me the newest one.
Reference: https://docs.covia.ai/tau/guides/backups-and-recovery
```
:::

## Related

- [File locations](../reference/file-locations.md): every file in the data folder.
- [Security model](../concepts/security-model.md): how the store and identity are protected.
- [Identity](../concepts/identity.md): the recovery phrase and passphrase.
