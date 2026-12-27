---
title: The security model of Tau by Covia
sidebar_label: The security model
description: What Tau protects, how, and where the limits are, in plain words.
sidebar_position: 11
---

# The security model of Tau by Covia

This page says what Tau by Covia protects, how, and where the limits are. Tau is open source: Tau and the Covia runtime are licensed under EPL-2.0, and the Covia SDKs under Apache 2.0, so every statement here can be checked against the code.

## Local by default

Tau runs a complete venue on your computer (see [Home and venue](./home-and-venue.md)). By default it listens on loopback only: `127.0.0.1`, and IPv6 loopback `::1` too, so other computers on your network or the internet cannot reach it. Programs on your own computer can send it requests, so the venue does not rely on location alone: anonymous access is off, and reading or changing anything needs a key. By default only you, the users you add, and the named tokens and logins you make can sign in: a key the venue does not know is refused.

`GET /api/v1/status` is the one route that answers without a key. It gives the venue's name, its DID, and its version.

These are defaults: the `venue` section of `config.json` can change the bind address, CORS, and authentication. The endpoint is plain HTTP. To reach Tau from another device, keep the venue on loopback and use the approach in [From another computer](../guides/from-another-computer.md).

### Browser pages

Tau sets `corsOrigins` to `"loopback"`, so web pages may call the venue only when they come from this computer. Without it, Covia's default answers any web origin, which would let a website you visit read the status route.

## What is stored, and where it goes

Your conversations, memory, skills your agent wrote, agents, rooms, job records, and saved keys live in an encrypted store, `~/.tau/venue.etch`, opened with a key derived from your identity. Your passphrase protects that identity on disk. Some files sit outside the encryption: logs, settings files, imported skill files, the files in Tau's folders, and a remembered passphrase or kept login if you chose them. The full table is in [Identity](./identity.md#what-is-encrypted-and-what-is-not).

Local storage does not mean all processing is local:

- A hosted model receives the context of each message, under its provider's terms. A model you run yourself, or the offline echo bot, avoids that.
- Platforms, MCP servers, and search providers you connect receive what your agent sends them ([Connect your tools](../guides/connect-your-tools.md)).
- Your agents read public web pages and search through Tau. Once a chat has used your private data, a new site, a long or encoded address, and every search ask you first ([Private chats](./private-chats.md)). Beyond that, an agent on scoped permissions reaches the internet only through the operations it runs: a connected platform's key only at that platform's address, the MCP tools you switch on, model calls, messages it sends, Claude Code, and Moltbook. An Unrestricted agent can reach any address.
- A link or an email you approve for an agent opens in your own browser or mail app, and the site gets everything in the link ([Inbox](./inbox.md#links-emails-and-copied-text)).
- A private agent runs on a model on this computer and has no way off it.
- The Record's **Left this computer** filter lists the steps the venue's records show sending something away; what Tau itself sends and a finished subgoal's calls are not in it.

Tau sends no telemetry. Once a day an installed release asks GitHub which version of Tau is the latest; the request says nothing about you, your computer, or your version, and you can turn it off in **Settings → General**.

## What agents may do

Your venue checks capabilities on every venue operation (see [Permissions and tokens](./permissions-and-tokens.md)). Today:

- The agents Tau makes for you hold scoped permissions: each starting point has its own set, and a new install's main assistant holds the scoped assistant set ([Agents](./agents.md#templates)). An assistant from an older install keeps the permissions it had, apart from making and revoking access tokens, until you choose **Use the scoped set…** on its page.
- On scoped permissions, an overwrite, a delete, replacing a stored key, storing a new key under a name Tau binds to a platform, or giving an agent permissions waits for your answer in the [Inbox](./inbox.md), scheduled runs included. A write under a path that only looks like an agent's own notes or the shared memory asks like any other overwrite. So does an operation whose effect Tau cannot tell. Making something new does not ask, and neither does a change in a place where you answered **Always allow**; the agent's page lists those places and undoes them.
- Making or revoking access tokens, making envoys, answering your approval requests, and changing these rules each follow a setting you choose in **Settings → Access**. To begin with, only you can answer requests or change the rules, making a token or an envoy waits for your approval, and Thor and Hermod can revoke a token without asking ([What agents may do](./permissions-and-tokens.md#what-agents-may-do)).
- Opening a link in your browser, starting an email in your mail app, and copying text to your clipboard wait for your own yes in Tau's window every time.
- Sends are not gated. A message sent through a connected platform's token, and a call to an MCP server's write tools once you have switched them on, go ahead without a card.
- **Unrestricted** is a labelled choice you make for an agent. Its deletes and overwrites do not ask, and it is not available while anything is connected, since it could send a connected key anywhere. The same holds for an agent whose permissions would let it use your keys at any address. While such an agent exists, nothing can be connected and no connection's key can be stored, by you or by an agent.
- Each connected platform's key can be used only at that platform's address, and no agent ever sees a stored key's value.
- Skills expose tools and give instructions. They grant nothing, and they restrict nothing.

Your agent's built-in instructions tell it to treat messages from anyone but you as outside parties, to trust the recorded route of a message over what the message says, and to ask you before sharing your private data or doing anything irreversible on someone else's behalf. That is guidance to the model; the venue does not enforce it. A model persuaded by hostile content can still misuse any power it holds, for example by sending something it can read to a site on the internet.

## What tools may do

Other tools reach Tau with a key you make in **Access**:

- A **named token** acts for you at the MCP and A2A endpoints, but only with the capabilities it carries, and over MCP only with its tools, and each request it makes is labelled with the token's name. It stops working when its lifetime ends (30 days by default; 1, 7, or 90 days if you choose, or **Until revoked** after **Show advanced options…**), and **Revoke** ends it at once. Its key is kept sealed in the venue's secret store and never passes through your agent or a model; seeing it again takes your passphrase.
- A **login** as you, or as the venue operator, carries everything that principal can do, and its requests look like that principal speaking.
- The **Unrestricted** preset is a named token with everything you can do. Anyone with its key acts as you in all but name.

**Lock** hides the window and asks for your passphrase again, but the venue keeps running: named tokens keep working while Tau is locked, and kept logins for local tools are removed until you open Tau again. Quit Tau, or revoke a token, to stop a tool reaching it.

### Connect a tool and advanced options

**Connect a tool…** starts on **Read only**. **Unrestricted**, keys that last until revoked, both logins, and the logins kept for local tools sit behind **Show advanced options…**, with a warning and a confirmation.

## What the Record shows

Every job is recorded on this computer, in order, timestamped, and attributed. Your venue signs its state with its own key.

The **Record** screen lists the jobs run for you, newest first, up to the newest 500. The Record is read-only: you can open a row in **Jobs**, copy it, or export the rows, and nothing on the screen edits, deletes, or reverses an entry. Verify is not available yet. See [The Record and jobs](./record-and-jobs.md).

## Your identity and recovery

Your identity comes from one secret, reproduced by your twelve-word recovery phrase. The phrase together with your store brings back everything. The phrase alone restores your identity, not your data, and a copy of your store cannot be opened without the phrase or your passphrase. There is no online recovery service, no escrow, and no back door.

You can change your passphrase in **Settings → Vault** (**Vault → Passphrase** in the sidebar layout). It asks for the current one even when that is stored on this computer, and no agent or outside tool can do it. Someone who has already opened a copy of your data with the old passphrase has the seed, which a new passphrase does not change, and any token or login they took still works, so revoke those in **Settings → Access**. See [Change your passphrase](../guides/backups-and-recovery.md#change-passphrase).

Keep the recovery phrase offline, away from this computer and away from your data backups: anyone holding both has everything. See [Identity](./identity.md).

### Backups

Tau copies the store, `identity.enc`, `vault.salt`, the settings files, and your trusted sites into `~/.tau/backups/` before a new build first opens the store, and when you choose **Back up now**. It keeps the last five, and the latest from before an upgrade that changed how the store is written, readable by your computer account alone. If it can't make the backup before an upgrade, it asks before going on. Each backup still opens with the passphrase it was taken with, so if an old passphrase may be known to someone else, **Delete backups…** in **Settings → General** removes them all, after asking. Restoring is a manual copy of a backup folder; see [Backups and recovery](../guides/backups-and-recovery.md).

## Limits worth knowing

- An Unrestricted agent holds your full authority. Such an agent could use the venue's own token operations to make a token and read its key, whatever you chose under **What agents may do**.
- Tau and its venue share one process. Anything that can read that process's memory, such as malware running as you, can read its keys while it runs. Quit Tau to clear them from memory.
- Capabilities constrain venue operations, not native code. Claude Code, when your agent hands it work, runs as your computer account outside the venue's checks; coding jobs are off until you turn them on, except in a project you declare in `config.json`. Odin can load modules, and can relaunch Tau into another build once you approve that build in the Inbox. That approval is not a code signature or a sandbox.
- A remembered passphrase is stored in plain text and protected only by your computer account. While it is remembered, revealing the primary seed or a secret's value does not ask for the passphrase.
- Kept local-tool logins are plain-text files; any program running as you can read them until they expire.
- A finished job's record does not keep which token it came through.
- Tau does not undo actions. Recovering deleted data means restoring a backup.
- Disk encryption, backups, malware protection, and physical security are your computer's job.

## Related

- [Permissions and tokens](./permissions-and-tokens.md).
- [Shared responsibility](/docs/user-guide/security/shared-responsibility) in the Covia docs.
