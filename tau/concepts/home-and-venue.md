---
title: Home and venue in Tau by Covia
sidebar_label: Home and venue
description: Home is the Covia venue Tau runs on your computer; this page explains what that venue holds, who acts in it, and how it is reached.
sidebar_position: 2
---

# Home and venue in Tau by Covia

Tau by Covia runs a complete Covia venue inside the app, on your computer. On screen it is called **Home**; in the Covia docs and in code it is a **venue**. Everything your agents do happens as operations and jobs in this venue.

## What the venue holds

| What | Where |
|---|---|
| The venue's identity, a `did:key` made from your recovery phrase | shown as **Home venue DID** in **Settings → Identity** |
| Its store: agents, chats, memory, skills, secrets, rooms, job records | `~/.tau/venue.etch`, encrypted |
| The catalogue of operations and shipped skills (`v/`) | written by the venue at start-up |
| Your workspace and your account's data | under your user in the store |
| File roots for agents | `~/.tau/files`, `~/.tau/code`, `~/.tau/logs` (read-only) |

Paths are the same on every OS: `~/.tau` on macOS and Linux, `%USERPROFILE%\.tau` on Windows. See [File locations](../reference/file-locations.md).

## Namespaces you will meet

Paths in the venue start with a short prefix. You see them in skills, token permissions, and the Context view.

| Prefix | Holds | Written by |
|---|---|---|
| `v/` | the venue's catalogue: operations (`v/ops/...`), shipped skills (`v/skills/...`), models (`v/models/...`) | the venue only |
| `w/` | your workspace: shared memory (`w/memory`), your agents' skills (`w/skills`), skill feedback | you and your agents |
| `g/` | your agents, one record each (`g/<agentId>`) | you |
| `n/` | an agent's private scratch and notes (`n/memory`) | that agent |
| `s/` | your secrets: model keys, token keys | you, through Settings |
| `h/` | your Inbox requests | agents asking you |
| `j/` | your jobs | the venue |
| `x/room` | rooms, read-only view | the rooms adapter |

## Who acts in it

- **You**, the owner: a user of the venue, `<venueDID>:u:<slug>`. The chat and Settings act as you. One venue serves one owner. Only you, and users you add, can sign in.
- **Your agents**: sub-principals of you, `<your user DID>:g:<agentId>`.
- **The operator**: the venue itself. It owns the system agents (see [Agents](./agents.md#system-agents)). **Settings → Identity → Switch user** (also reached from the menu under your name at the top right) lets you act as the operator for the session; every launch starts as you.
- **Outside tools**: they reach the venue with a named token or a login you make (see [Permissions and tokens](./permissions-and-tokens.md)).

## How it is reached

| Surface | Default | Notes |
|---|---|---|
| HTTP API | `http://127.0.0.1:8085/api/v1/...` | needs a key, except `GET /api/v1/status` |
| MCP | `http://127.0.0.1:8085/mcp` | needs a key |
| A2A | `http://127.0.0.1:8085/a2a`, and `/a2a/<your user DID>/g/<agentId>` for one agent | needs a key |
| stdio MCP bridge | the `--mcp-stdio` flag (see [CLI](../reference/cli.md)) | for clients that only speak stdio |

The venue binds to `127.0.0.1` and also listens on IPv6 loopback `::1`, so only this computer reaches it. Anonymous access is off. `GET /api/v1/status` answers without a key and gives the venue's name, its DID, and its version. The port, bind address, and other venue settings live under `venue` in `config.json` (see [config.json](../reference/config-json.md)). To reach Tau from another device, see [From another computer](../guides/from-another-computer.md).

An outside A2A client can reach your agents at the A2A addresses above. Adding other agents to Tau over A2A, and peers' agents, are not available yet.

## When the app is closed

The venue runs in the same process as the app. **Lock** hides the window and asks for your passphrase again, but the venue keeps running, and named tokens keep working. Quitting Tau stops the venue; nothing answers on port 8085 until you start Tau again.

## Related

- [Venues](/docs/overview/venues) in the Covia docs.
- [Identity](./identity.md) for the DIDs and keys.
- [The security model](./security-model.md).
