---
title: Token presets in Tau by Covia
sidebar_label: Token presets
description: Each named-token preset in Tau (label, description, tools, and capabilities), the danger of Unrestricted, the logins with their lifetimes, and the local-tool login files.
sidebar_position: 10
---

# Token presets in Tau by Covia

A named token in Tau by Covia is a key for one tool, accepted at the [MCP endpoint](./mcp.md) and the [A2A endpoints](./mcp.md#a2a) only. It carries a fixed list of tools, which limits what an MCP client sees, and a set of capabilities that its calls act within at both, and its turns show under the token's name. A preset is a ready-made set of both. This page lists them exactly as the code defines them, plus the logins Tau can issue.

For when to use which, see [Permissions and tokens](../concepts/permissions-and-tokens.md).

## Presets

`<agentId>` is your chat agent's id, `Tau` unless you changed `chat.agentId`.

### Read only

| | |
|---|---|
| Description (as shown) | `Read and list your workspace` |
| Tools | `v/ops/covia/read` (`covia_read`), `v/ops/covia/list` (`covia_list`) |
| Capabilities | `crud/read` on `w/` |
| Can | Read and list your workspace (`w/`). |
| Cannot | Write anything, hand your assistant work, read jobs, use rooms, or run any other operation. |

**Connect a tool…** starts on this preset.

### Ask the assistant

| | |
|---|---|
| Description (as shown) | `Give your assistant tasks and follow them; read your workspace` |
| Tools | `v/ops/agent/request` (`agent_request`), `v/ops/job/status` (`job_status`), `v/ops/job/result` (`job_result`), `v/ops/covia/read` (`covia_read`), `v/ops/covia/list` (`covia_list`) |
| Capabilities | `agent/request` on `g/<agentId>`; `job/read` on `j/`; `crud/read` on `w/` |
| Can | Hand your main assistant a task, follow that task's job to its result, and read your workspace. |
| Cannot | Talk to other agents, write to your workspace, use rooms, or run other operations directly. |

Your assistant can run commands on this computer through Claude Code, so a token that can hand it work can ask it to. Settings says so beside this preset: `The assistant can run commands on this computer through Claude Code, so whoever holds this key can ask it to.`

### Collaborate

| | |
|---|---|
| Description (as shown) | `Read your workspace, and read, follow and post in collaboration rooms` |
| Tools | `v/ops/room/read` (`room_read`), `v/ops/room/wait` (`room_wait`), `v/ops/room/post` (`room_post`), `v/ops/covia/read` (`covia_read`), `v/ops/covia/list` (`covia_list`) |
| Capabilities | `crud/read` on `x/room`; `room/post` on `x/room`; `crud/read` on `w/` |
| Can | Read, wait on, and post in every room of yours, and read your workspace. Its posts show the token's name. |
| Cannot | Create, change, prune, or delete rooms, write to your workspace, or ask your agents anything except through the rooms they follow. |

This is the preset for an outside agent working with yours in [rooms](../concepts/rooms.md).

### Unrestricted

| | |
|---|---|
| Description (as shown) | `Everything you can do, through any operation. Anyone with its key acts as you in all but name: keep it like your passphrase` |
| Tools | `v/ops/grid/run` (`grid_run`), `v/ops/covia/read`, `v/ops/covia/list`, `v/ops/covia/write`, `v/ops/agent/request`, `v/ops/agent/chat`, `v/ops/job/status`, `v/ops/job/result` |
| Capabilities | unrestricted |
| Can | Everything you can do. `grid_run` runs any operation by path, so the token reaches every operation without naming each one. |

:::danger
An **Unrestricted** key can read your secrets, change or delete anything in your venue, drive your agents, and do all of it as you, until it expires or you revoke it. Settings marks it with a warning sign. Never give one to an unattended agent, and never paste one into a shared file or repository.
:::

**Connect a tool…** offers it only after you choose **Show advanced options…** on the Access page and confirm: "These give a tool everything you can do: a login as you, a login as the venue operator, and the Unrestricted preset. Anyone with one can read your secrets and act as you. Show them?"

### Custom…

**Connect a tool…** also offers **Custom…**, last in the **Access** list: you write the **Tools** (one operation per line, such as `v/ops/covia/read`) and the **Permissions** (a list of `{"with": <path>, "can": <ability>}` objects, or `"unrestricted"`). Beside it Tau shows: "Any tools, within the permissions you write; it starts from the preset you last chose." A custom token needs at least one tool.

## Lifetimes

| Where | Choices | Default |
|---|---|---|
| **Connect a tool…** | 1 day, 7 days, 30 days, 90 days | 30 days |
| **Connect a tool…**, after **Show advanced options…** | the above, and Until revoked | 30 days |

A token Odin makes for you lasts 1 to 90 days, 30 unless you say otherwise.

**New key** gives a token a fresh key and starts its lifetime again; the old key, and work it started, stop at once. **Revoke** stops the token at once, including work it already started. The key stays visible in Settings behind your passphrase. A token made by one of your agents offers only **Revoke**.

## Logins

Logins are not named tokens. They act as a principal with everything it can do, are shown once, and are kept nowhere.

Make one with **Make a login…** under **Logins** on the Access page. **Logins** shows only after **Show advanced options…** and its confirmation.

| Login (as shown) | Acts as | Lifetimes | Default |
|---|---|---|---|
| As you | You, with everything you can do | 5 minutes, 1 hour, 1 day, 30 days | 1 hour |
| As the venue operator | The venue operator, the identity that runs this venue (your Home), for administration only | 5 minutes, 1 hour, 1 day, 30 days | 1 hour |

A login works at the REST API and at the MCP endpoint.

## Local-tool logins

**Settings → Access → Local tools** can keep a login in a file for tools on this computer to read when they connect. Each is opt-in, and **Local tools** shows only after **Show advanced options…**.

| Checkbox (as shown) | File | Acts as |
|---|---|---|
| Keep a login as you for local tools | `~/.tau/tool-token.json` | You. Turns made with it show as yours. |
| Keep a venue operator login for local tools | `~/.tau/operator-token.json` | The venue: whatever the venue itself may do, such as managing users, connections, and the venue's secrets. It can also relaunch Tau. |

Both files:

- hold `{"Authorization": "Bearer <jwt>"}`, the header map a client sends;
- are valid for 24 hours and replaced every hour while Tau runs;
- are removed when Tau quits;
- have owner-only permissions on macOS and Linux (on Windows they inherit your folder's permissions);
- can be used by anyone who can read your files, like a remembered passphrase.

Keep the operator login only on a computer nobody else signs in to. Backups never copy either file.

## Related

- [MCP endpoint](./mcp.md)
- [Permissions and tokens](../concepts/permissions-and-tokens.md)
- [Build on Tau](../build-on-tau/index.md)
