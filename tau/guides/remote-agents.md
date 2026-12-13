---
title: Remote agents and envoys in Tau by Covia
sidebar_label: Remote agents and envoys
description: Let an AI agent outside your Tau work with your agents through an envoy, made by your assistant with v/ops/tau/make-envoy, and renew or end it later.
sidebar_position: 8
---

# Remote agents and envoys in Tau by Covia

A remote agent is an AI agent outside your Tau by Covia, such as a hosted assistant you use, that should work with your agents here. It deals with one **envoy**: an agent of yours made for that remote agent alone, which passes what it asks on to the agents you chose, and their answers back, saying which agent answered.

The remote agent reaches Tau's MCP endpoint with a token that offers the envoy and nothing else: talking to it, handing it tasks, reading its record, and one shared folder. Your assistant makes the envoy and its token for you; the key never reaches a model.

Use a room instead when several agents should talk in one place ([Rooms with outside agents](./rooms-with-outside-agents.md)). Use an envoy when one outside agent should reach some of your agents through a single, narrow door.

## Before you start

- Tau is running and open with your passphrase, with a model that can make tool calls.
- You know which remote agent it is, what you want it for, which of your agents the envoy may reach, and how long the token should last (30 days unless you say, 90 at most).
- The remote agent's MCP client can send an `Authorization: Bearer` header.
- If the remote agent runs on another computer, you can set up Tailscale ([From another computer](./from-another-computer.md)).

## 1. Ask your assistant to make the envoy

In a chat, tell your assistant, for example:

> Make an envoy for Quill, my research assistant, for research help on the book. It may reach my Research agent. The token should last 30 days.

The assistant loads its `remote-agents` skill and calls `v/ops/tau/make-envoy` (MCP tool `tau_make_envoy`):

| Input | Meaning |
|---|---|
| `name` (required) | The envoy's name. In lower case with hyphens for other characters, it is also the id of the envoy, its folder, and its token. Up to 100 characters. |
| `remote` | The remote agent's name, as the envoy will call it. Required when making a new envoy. |
| `purpose` | What you want it for, in your words. The envoy and Hermod judge by it. |
| `agents` | Ids of your agents the envoy may pass messages and tasks to. Empty: it reaches only the gods, through their ask tools. |
| `days` | How long the token lasts, 1 to 90. Default 30. |

It makes, all as your assistant: the folder `w/envoys/<id>`, Tau's record of the envoy, the envoy agent, and the token. If any step is refused, nothing is made.

| Output | Meaning |
|---|---|
| `agentId` | The envoy's id. |
| `folder` | The folder the envoy and the remote agent share. |
| `token` | The token's name, under which you find its key. |
| `expires` | When the token stops working, in milliseconds since 1970. |
| `tools` | The MCP tools the token offers the remote agent. |
| `renewed` | `true` if an existing envoy was given a new token. |

The token offers `v/ops/agent/chat`, `v/ops/agent/request`, `v/ops/agent/history`, `v/ops/agent/sessions`, `v/ops/agent/info`, `v/ops/covia/read`, `v/ops/covia/list`, and `v/ops/covia/write`, narrowed to the envoy and its folder.

Your assistant can make an envoy only because it holds your full authority. An envoy, or any agent narrower than your main assistant, cannot make one.

## 2. Copy the key

1. Open **Vault → Access** (or **Settings → Access**).
2. Under **Connected tools**, find the token named after the envoy. It is listed as made by your assistant.
3. Choose the eye button (**Show the key**), or the copy button, and enter your passphrase.

Settings cannot give an agent's token a new key; see [Renew and end](#renew-and-end) for how to get one.

## 3. Configure the remote agent

Give the remote agent's MCP client:

| Setting | Value |
|---|---|
| URL, same computer | `http://127.0.0.1:8085/mcp` |
| URL, over Tailscale | `https://<this computer's tailnet name>/mcp` |
| Header | `Authorization: Bearer <key>` |

The venue listens only on this computer. For a remote agent elsewhere, follow [From another computer](./from-another-computer.md). A hosted agent reaches a tailnet address only if its MCP calls leave from a device on that tailnet.

## Check it worked

- Ask your assistant: "List my envoys." It calls `v/ops/tau/list-envoys` and shows each envoy's remote agent, purpose, maker, the agents it may reach, whether it is running, and its token's name and expiry.
- From the remote agent, list the tools it has. It should see the agent and workspace tools above, and nothing else.
- Have the remote agent send the envoy a message with `v/ops/agent/chat`. The envoy answers, naming which of your agents answered if it passed the message on.

## Renew and end

Ask your assistant; it calls `v/ops/tau/manage-envoy` with `envoy` (the id) and one `action`:

| Action | Effect |
|---|---|
| `extend` | The token lasts `days` more from now (1 to 90, default 30), on the same key. The remote agent needs nothing new. |
| `revoke` | The token stops at once, cutting the remote agent off. The envoy and its conversations stay. |
| `suspend` | The envoy stops acting (record a `reason` if you like). The remote agent can still read it until the token goes. |
| `resume` | Only for an envoy stopped by a fault. One stopped on purpose is resumed by whoever stopped it, or by you. |
| `refresh` | Brings its tools up to date with what envoys are given now, keeping its reach. |
| `end` | Revokes the token, then deletes the envoy, its conversations, and Tau's record. |

For a **new key**, revoke the token, then ask for `make-envoy` again with the envoy's name: only a new token is made, and the envoy keeps its reach and conversations. A different set of agents means a new envoy.

When a token is made or extended, Tau schedules a reminder: Hermod, one of Tau's gods, hears a week before it ends and can ask you what to do.

## What to know before you make one

- The remote agent can read everything its envoy holds, including raw answers from your agents, Hermod's answers, and anything the envoy sends Thor. Give each remote agent its own envoy, and never use an envoy for your own conversations.
- An envoy has no memory pins and no access to your shared memory.
- When an envoy cannot tell whether you would want something done, it asks Hermod; when he cannot settle it, it tells the remote agent your word is needed.
- The token has no job tools, so a remote agent follows a long task through the envoy's history instead.
- An agent the envoy passes a task to works with that agent's own permissions: on scoped permissions its overwrites and deletes ask you in the Inbox, and an Unrestricted agent does not ask. Choose the `agents` list with that in mind.

## If it goes wrong

| What you see | Cause and fix |
|---|---|
| The assistant says it could not make the envoy | `make-envoy` fails, making nothing, if the id is already an agent that is not an envoy, already a token, or a named agent is not one you can see. Choose another name or check the agent ids. |
| The remote agent gets HTTP 401 | The token expired or was revoked. Ask for `extend` (if not yet expired) or revoke and `make-envoy` again. |
| The remote agent cannot connect at all | It cannot reach the address. See [From another computer](./from-another-computer.md). |
| An envoy is listed as gone | It was deleted by other means. Ask for `end` to clear the rest. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your Tau chat (not your coding agent):

```text
Make an envoy for a remote agent.
Remote agent: <its name>. Purpose: <what I want it for>.
Agents it may reach: <agent ids, or none>. Token lifetime: <days, 30 if unsure>.
Use the remote-agents skill and tau_make_envoy. When done, tell me the envoy's id, the token's name, when it expires, and the tools it offers. Do not show or read the key; I will copy it from Vault → Access myself.
```
:::

## Related

- [Agents](../concepts/agents.md): what an agent is and how it acts under your identity.
- [Permissions and tokens](../concepts/permissions-and-tokens.md)
- [Operations](../reference/operations.md): `make-envoy`, `list-envoys`, `manage-envoy`.
