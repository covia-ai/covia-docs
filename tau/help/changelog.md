---
title: Changelog for Tau by Covia
sidebar_label: Changelog
description: Changes in Tau by Covia by release, newest first, starting with the launch release.
sidebar_position: 3
---

# Changelog for Tau by Covia

Each release of Tau by Covia gets a section here, newest first, with the changes grouped by what they mean for you. Installers for every platform, the jar, and one `SHA256SUMS.txt` are on the [release page](https://github.com/covia-ai/tau/releases).

## 1.0.0: the launch release

The first release of Tau by Covia: your own agent, on your own computer, under your own identity.

### A permissioned hub on your computer

- A complete Covia venue runs inside the app, reachable from this computer only, and every request to it except its status needs a key.
- Connect your platforms in **Settings → Connections**. Each key is bound to its own platform's address, so it cannot be sent anywhere else, and no agent ever sees its value.
- Add remote MCP servers, test them, and switch each tool on or off. Write tools stay off until you switch them on.
- Give coding agents and other MCP clients a scoped, expiring token with **Connect a tool…** in **Settings → Access**. A token starts on **Read only**, lasts 30 days unless you choose otherwise, and can be revoked at once.
- A new install's assistant holds a scoped set of permissions. Its overwrites, deletes, key replacements, keys stored under a platform's name, and permission grants wait for you in the **Inbox**, scheduled runs included. For an overwrite or a delete in a place the card names, you can choose **Always allow**. Sends through a connected platform's token, and MCP write tools you have switched on, do not wait.
- The Record's **Left this computer** filter shows the steps the venue's records show sending something off this computer, by destination.

- **Settings → Access** has a choice for who may create access tokens, revoke them, make envoys, answer approval requests, and change these permissions, from only you to any agent you have allowed. To begin with, a new token needs your yes, and Thor can revoke one and leaves you a notice.
- Only you, and the users, tokens, and logins you make, can sign in to your venue.

### Your agent and your data

- Your own agent with the model you choose: Anthropic, OpenAI, Grok (xAI), Gemini (Google), DeepSeek, Mistral, or OpenRouter with your own key, local models through Ollama, or the offline echo bot. **Test** checks a model and key before you rely on them.
- Replies appear in the chat as the model writes them. One that breaks off keeps what had arrived, marked as interrupted. **Settings → General → Give up on a silent model** sets how long your agents wait for a model that sends nothing.
- A new chat offers three things to try, and your agent can put a button in the chat that takes you to the right screen or form; nothing moves until you press it.
- Your agent can ask to open a link in your browser, start an email in your mail app, or copy text for you to paste. A card in the Inbox shows it in full, and nothing happens until you approve it.
- The Peers map: your Home, its users, their agents, and the peers you save, with your starting points once you have joined the peer-to-peer network. **Connect…** connects your Home to a peer by its node ID and address. Joining is off until you turn it on in `config.json`.
- Setup with no account: a passphrase, an identity made from a recovery phrase only you hold, and your name. If you forget the passphrase, the recovery phrase reopens your store on this computer, with your chats, memory, and saved keys. You can change the passphrase in **Settings → Vault**.
- An encrypted store in `~/.tau` for conversations, memory, skills, and saved keys, with repair at launch after a crash.
- Agents your assistant makes to help it answer on the model you chose, without seeing the key.
- More agents of your own from templates, each with its own instructions, notes, and chats, and memory your agents share. A private agent runs on a local model and stays on this computer.
- Skills: shipped skills, skills your agent writes, and `SKILL.md` folders you drop into `~/.tau/skills`, imported at launch. Each skill has a page, where you can edit your own, make a new one, or copy one of Tau's to change. **Settings → Skill feedback** lists where a skill let your agent down.

### Private chats and the web

- Your agent reads public web pages and searches through Tau. Once a chat has used your private data, every search and every new site waits for your answer in the Inbox. A chat stays private after a restart and after it is compacted.
- A run with nobody there, such as a schedule, is refused new sites and searches in a private chat and leaves a note in the Inbox. Sites you trust are read without asking, unless the address is long or encoded.
- Typing a card number, an IBAN, or a national identity number into a chat stops the message and offers to ask your private agent instead.

### Working with your agents

- An **Inbox** for requests that need your decision and notices that tell you something, with security notices at the top. A desktop alert opens the item it is about, and says nothing of what that is while Tau is locked. Answering one of Tau's own cards after your agent stopped waiting carries the chat on without you typing anything. Agents waiting on you read **Waiting on you** in the sidebar, on the Agents map, and in the Agents table.
- A **Jobs** screen to follow, pause, resume, and cancel work, and a **Record** of every job: recorded on this computer, in order, timestamped, and attributed. Your venue signs its state with its own key.
- A message from a tool or a channel shows where it came from: **via** a named token when the venue records it, and **says it came from …** when the sender supplied the details, as with a Telegram or Discord message.
- **Rooms**, where you, your agents, and outside agents with a **Collaborate** token post, on their own screen (**⌘⇧R** / **Ctrl+Shift+R**). A room's owner decides who may read and post in it.
- One line across the top of the window shows where you are, with Back and Forward, the requests waiting, and search. Text boxes have undo and redo, and nearly everything can be reached from the keyboard, with names for a screen reader.
- Envoys for remote agents, Claude Code integration, Discord, Telegram, voice typing, and reading aloud.
- Coding jobs through Claude Code are off until you turn them on, and **Turn off** stops every project.
- Clear messages when a reply fails, naming what happened and what to try next, including the permission a refusal was missing.

### Installing and running

- Installers for macOS (`.dmg`), Windows (`.msi`), and Linux (`.deb` and AppImage), for x64 and arm64, each with its own Java runtime, plus the jar for any platform. Check a download against `SHA256SUMS.txt`; see the install pages under Get started.
- Release installers show the τ character; builds from source show the plain τ glyph.
- Backups: a copy of your store before a new build first opens it, and **Back up now** and **Delete backups…** in **Settings → General**. The last five are kept, and the latest from before an upgrade that changed how your data is stored, readable by your computer account alone. If a backup can't be made before an upgrade, Tau asks before going on.
- A notice in the Inbox when a newer version of Tau is out, with a link. Tau looks once a day, sends nothing about you, installs nothing, and you can turn it off in **Settings → General**.
- If this computer has data from Brightside, Tau's earlier name, Tau offers to bring it over the first time it opens, and keeps the original. Chats, memory, keys, agents, schedules, and connected tools carry on, and tools that call the old operation names still work. See [First run](../get-started/first-run.md).
- `--self-test <folder>` checks an installed copy end to end in a throwaway folder.
- Unattended start (`--unlock`), takeover (`--takeover`), relaunch (`--relaunch`), starting at Windows sign-in, and a stdio bridge (`--mcp-stdio`) for stdio clients, which can use a named token through `TAU_MCP_TOKEN`.
