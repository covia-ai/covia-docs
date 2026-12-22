---
title: Permissions and tokens in Tau by Covia
sidebar_label: Permissions and tokens
description: How Tau's venue checks capabilities on every operation, what sits outside those checks, and the named tokens, presets, and logins you give other tools.
sidebar_position: 10
---

# Permissions and tokens in Tau by Covia

In Tau by Covia, what a principal may do is set by **capabilities** that your venue checks on every venue operation, whatever a model says or a skill suggests. This page explains how capabilities work, which paths run outside them, and the keys you give other tools: named tokens and logins.

## Capabilities

A capability pairs an ability with a path in your venue. Examples from Tau's presets:

| Capability | Allows |
|---|---|
| `w/` with `crud/read` | reading anything in your workspace |
| `j/` with `job/read` | reading your jobs |
| `g/<agentId>` with `agent/request` | giving that agent tasks |
| `x/room` with `room/post` | posting in any room of yours |

When a request reaches an operation, the venue checks the caller's capabilities for that act and refuses what they do not cover, with a refusal that names what was missing. This holds for you, your agents, the system agents, and every tool holding a token.

Who holds what today:

| Principal | Capabilities |
|---|---|
| You, acting in person | everything in your own namespaces |
| Agents Tau makes for you (the main assistant and every template) | the set for their starting point, scoped, with overwrites, deletes, key replacements, and grants waiting for you in the Inbox (except where you chose **Always allow**); Unrestricted only when you choose it |
| A tool holding a named token | only the tools and capabilities on that token |
| A tool holding a login as you | everything you can do |
| The system agents | their own set, described in [Agents](./agents.md#system-agents) |

Each starting point has its own set, listed on the agent's [Agent info](./agents.md#agent-info) page; see [Agents](./agents.md#templates). Skills do not change any of this: a skill exposes tools, and the venue still checks the caller's capabilities when a tool runs.

## What sits outside the checks

Capabilities constrain venue operations. Some paths run outside them:

- **Claude Code.** When your agent hands work to Claude Code, Claude Code runs as your computer account, with your account's access to files and programs. Coding jobs are off until you turn them on in **Settings → Connections → Claude Code** (a project you declare in `config.json` runs without that), and **Turn off** there stops them in every project. In Tau's own project folder (`~/.tau/code/tau`), building, testing, editing files, and git run without asking, and any other command is refused unless **Other commands** is on.
- **Native code in Tau's process.** Tau and its venue share one process. Code loaded into it (for example the on-device speech libraries, after you agree to download them, or a module Odin loads) can reach anything the process holds.
- **Relaunching.** The relaunch path starts Tau from another build, which then runs with everything Tau holds. When an agent asks for a build other than the one running, an Inbox card shows you the build's SHA-256, and nothing starts until you approve.
- **Files readable by your account.** A remembered passphrase and kept local-tool logins are plain-text files; any program running as you can read them.
- **The model's judgement.** Capabilities limit what an agent may do; they do not make its choices safe. A model persuaded by hostile content can misuse anything it holds.

## What agents may do

Some of Tau's own operations hand out or cut off access, or answer for you. An agent needs two things for each: a permission of its own, and your setting under **What agents may do** in **Settings → Access**. The stricter of the two applies. You can always do these yourself in Tau.

| On screen | Starts as | Granted to |
|---|---|---|
| **Create access tokens** (and renew them) | **Others can ask, I approve in Tau** | Odin |
| **Revoke access tokens** | **Thor or Hermod, without asking me** | Thor and Hermod |
| **Make and change envoys** | **Others can ask, I approve in Tau** | Hermod, and assistants on the scoped assistant set |
| **Answer approval requests** | **Only me, in Tau** | Odin and Thor |
| **Change these permissions** | **Only me, in Tau** | Odin |

Each choice lets everyone the one before it does, and more:

- **Only me, in Tau**: no agent, token, or login may do it.
- **Others can ask, I approve in Tau**: each call waits for you in the [Inbox](./inbox.md). **Answer approval requests** does not offer this one.
- The system agents granted it, by name, **without asking me**.
- **Any agent I've allowed, without asking me**.

A choice that lets others act without you first says what that opens up and asks you to confirm. An approval covers one exact call. A call that would hand on more than its caller may do itself asks you even where your setting would let it go ahead, so a token from Odin that can do more than read your workspace always asks.

These settings cover Tau's own operations (`v/ops/tau/create-token`, `v/ops/tau/revoke-token`, `v/ops/tau/make-envoy`, and the others like them). Covia's own token operations (`v/ops/token/…`) follow capabilities alone; no agent on a scoped set and no system agent can make or revoke a token with them. An Unrestricted agent or a full-access token can.

If you let others answer approval requests, they can give only a plain yes or no for this once, never **Always allow**, and never to a request they had a hand in. The answer says who gave it and why.

Apart from an envoy's, your assistant does not make tokens itself: it asks Odin to make one and Thor to revoke one. A token Odin makes is yours, lasts 1 to 90 days (30 unless you say otherwise), and its key appears only in **Settings → Access**, behind your passphrase, and in a new stored secret if you asked for one. When Thor revokes a token without asking, a notice in your Inbox says which and why.

## Named tokens

A **named token** is a key for one tool. Its requests are yours, but only with the tools and capabilities set on it, and each turn it makes is labelled with the token's name. Make them with **Connect a tool…** in **Access**: the **Access** tab of the **Vault** screen (**⌘0** / **Ctrl+0**), also reached from **Settings → Access**.

| Field | Values |
|---|---|
| **Tool** | **Antigravity**, **Claude Code**, **Claude Desktop**, **A2A agent**, **Another MCP client (HTTP)**, or **Another MCP client (stdio)** |
| **Format** | for **Another MCP client (HTTP)** only: **JSON (most clients)** or **TOML (clients set up in a .toml file)** |
| **Access** | a preset (below) or **Custom…** (one operation per line, such as `v/ops/covia/read`, within permissions you write); it starts on **Read only** |
| **Expires in** | 1 day, 7 days, 30 days (default), or 90 days; **Until revoked** only after **Show advanced options…** |
| **Name** | filled in from the tool, such as `claude-code`; lower-case letters, digits, and hyphens, up to 64: the name its turns show |

A named token works at your venue's MCP endpoint, `http://127.0.0.1:8085/mcp`, and at its [A2A endpoints](../reference/mcp.md#a2a), and nowhere else. Its capabilities hold at both; its list of tools limits MCP only. Tau makes it in-process as you, so its key never passes through an operation result, a job record, or a model. The venue keeps the key sealed in its secret store, and **Connected tools** lists each one with:

- **Show the key** and copy, behind your passphrase;
- **New key**: the old key stops working at once, and so does work it started (a token made by one of your agents offers only **Revoke**);
- **Revoke**: the token stops working at once, on work it already started too.

An MCP client sees exactly the tools on its token. Tokens keep working while Tau is locked; quit Tau or revoke the token to stop a tool.

### Presets

| Preset | What it gives |
|---|---|
| **Ask the assistant** | give your assistant tasks and follow them; read your workspace |
| **Read only** | read and list your workspace |
| **Collaborate** | read your workspace, and read, follow, and post in rooms |
| **Unrestricted** | everything you can do, through any operation; anyone with its key acts as you in all but name. Offered only after **Show advanced options…** |

The exact tools and capabilities of each are in [Token presets](../reference/token-presets.md). A token that can ask your assistant can, through it, ask Claude Code to run commands on this computer: treat an **Ask the assistant** token accordingly.

### Connect a tool

**Connect a tool…**, the one action on the Access page, makes a named token for a chosen client and shows that client's exact settings on a card, with **Copy** and **Test connection**. Codex, Cursor, and other HTTP clients use **Another MCP client (HTTP)**, in JSON or TOML. It starts on **Read only** and offers only the scoped presets. **Unrestricted**, keys that last until revoked, both logins, and the kept logins for local tools are behind **Show advanced options…**, with a warning and a confirmation, and a preset that can hand the assistant work says beside it that the assistant can run commands on this computer. See [Connect Claude Code](../guides/connect-claude-code.md).

## Logins

A **login** is a signed bearer token for a principal. Its requests are that principal's, with everything it can do.

Make one with **Make a login…** under **Logins** on the Access page, which shows only after **Show advanced options…** and its confirmation.

| Login | Acts as | Lifetimes |
|---|---|---|
| **As you** | you | 5 minutes, 1 hour (default), 1 day, 30 days |
| **As the venue operator** | the venue itself: its users, adapters, and secrets | same |

A login is shown once and kept nowhere. Treat a copied login as a password until it expires.

A login is not labelled as a tool: its requests look like you speaking, and your agent cannot tell them apart from you. When your agent needs to know a message came from a tool, give the tool a named token instead.

### Kept logins for local tools

Two opt-in checkboxes under **Local tools**, shown after **Show advanced options…**, keep a login on disk for programs on this computer, such as the stdio MCP bridge:

| Checkbox | File | Contents |
|---|---|---|
| **Keep a login as you for local tools** | `~/.tau/tool-token.json` | `{"Authorization": "Bearer <login>"}` |
| **Keep a venue operator login for local tools** | `~/.tau/operator-token.json` | same, for the operator |

Each is valid for a day, renewed every hour while Tau runs, set to owner-only permissions where the file system supports it, and removed on quit, on Lock until you open Tau again, and when you turn its checkbox off. Anyone who can read the file can act as that principal until it expires. Keep the operator login only on a computer nobody else signs in to.

## Attribution: via

Covia records each request's route apart from its content. When a request comes through a named token, the route names the token, and Tau shows the token's name with the request: on room posts (`from` is you, `via` is the token) and, to your agent, on the turn's verified From line. A copied label inside message text cannot replace the recorded route.

### Chat turns from a named token

Chat turns that an MCP tool starts with a named token show as **via** the token's name in the chat. Tau reads that name only from the line the venue writes at the head of the task, so a chat message or room post that names a token, or copies that line, is not captioned as coming through it, and the venue's line wins over any `via` details the message carries.

A message with no such line, such as a Telegram or Discord message, is captioned from the `via` details its sender supplied. Because the venue does not vouch for them, the caption reads **says it came from …** instead of **via …**. A message you spoke here and an answer from the Inbox still read **via**. A room post passed on to an agent carries no such details, so it has no caption; the room itself shows who posted.

## Limits

- An agent with your full authority, which is an Unrestricted agent, could use Covia's own token operations to make a token and read its key, whatever you chose under **What agents may do**. The shipped token skill only lists tokens, and tells the agent to send you to Settings or ask Odin or Thor, but that is guidance.
- A finished job's record does not keep which token it came through.
- Capabilities do not confine Claude Code or native code (above).

## Related

- [Capabilities](/docs/user-guide/capabilities) and [UCAN](/docs/user-guide/adapters/ucan) in the Covia docs.
- [The security model](./security-model.md).
- [MCP reference](../reference/mcp.md).
