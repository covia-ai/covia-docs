---
title: Agents in Tau by Covia
sidebar_label: Agents
description: Your agents, the templates they start from, the system agents the venue runs, and what an Agent ID is.
sidebar_position: 3
---

# Agents in Tau by Covia

In Tau by Covia an agent is a record in your venue with its own instructions, model, private notes, and chats. You start with one (see [Your agent](./your-agent.md)) and can make as many as you like. The **Agents** screen (**⌘2** on macOS, **Ctrl+2** elsewhere) lists every agent your venue knows.

## The Agents screen

Tabs: **All**, **Yours**, **Connected**. Columns: **Agent**, **Kind**, **Lives on**, **State**, **Access**. **State** reads **Waiting on you** while an agent of yours has an open request in the [Inbox](./inbox.md), as the sidebar and the Agents map do, and goes back to its run state once you answer.

| Kind | What it is |
|---|---|
| **Yours** | an agent you made, running in your venue |
| **Built in** | a system agent owned by the venue (shown only while you act as the operator, see below) |
| **Connected · MCP** | an outside agent that reaches your venue with a named token you gave it |

**Add an agent** offers:

- **Create here**: a new agent on this computer, with its own instructions and model.
- **Connected · MCP: give it a named token**: for an agent you already use elsewhere; this opens token making in Access (see [Permissions and tokens](./permissions-and-tokens.md)).
- **Connected · A2A (coming)** and **A peer's agent (coming)**: shown, but not available yet.

Double-click an agent, or select it and press **Enter**, to open its chat. For a connected agent that opens its access instead.

Right-click an agent for **Open**, **Agent info**, **Permissions…**, **Copy id**, **Copy Agent ID (DID)**, and **Delete…**. Deleting asks first ("Its conversations and memory will be removed. This can't be undone."). Rooms an agent owns pass to you when it is deleted.

## Making an agent

**Create here** opens the **New agent** dialog: **Name**, **Starting point**, **Instructions**, **What it may do**, and **Model**. The instructions open every turn, scheduled runs included, and you can change them later on the agent's **Agent** tab. The model uses the keys already stored in **Settings → Models**. **What it may do** says in a sentence what the starting point allows, for example "It can read your workspace and files, keep notes, and ask you things in the Inbox. It checks with you before it overwrites or deletes anything. The full list is on its page."

Tau shows the agent under the name you typed. Its id is made from that name in plain letters, digits, `.`, `-`, and `_`: accents are dropped ("José María" becomes `Jose-Maria`), anything else becomes `-`, and a number is added when another agent has that id. A name with no Latin letter or digit gets the id `agent`, then `agent-2`, and so on. The id never changes. If you already have an agent shown by exactly that name, Tau opens it.

### Agents your assistant makes \{#agents-your-assistant-makes}

Your assistant can make agents to help it, once you approve any permissions it gives them. An agent it makes without a model of its own answers on the model you chose for your assistant, and follows it when you choose another. The helper's page shows that model. Neither the assistant nor the helper sees the key, and the permission covers only that model at its provider. The assistant's page lists it as "Let agents it makes use the model you chose for it, without seeing the key".

### Templates

| Starting point | What it is for | Pinned skill | May also |
|---|---|---|---|
| **Personal assistant** | everyday questions, planning, and getting things done | none | write and delete in your workspace and file folders, and hand work to your other agents |
| **Research** | checking sources and separating evidence from inference | `research` | write in your workspace |
| **Software development** | understanding, building, and reviewing software | `coding` | write and delete in your file folders, and write in your workspace |
| **Writing & editing** | writing that keeps your intent and voice | `writing` | write and delete in your workspace |
| **Blank slate** | only the standard Tau setup and a short instruction to follow yours | none | nothing more |
| **Private (stays on this computer)** | work that must not leave this computer | none | see [Private chats](./private-chats.md#private-agents) |

Every agent may also run operations (each still checks what it touches), read your workspace, file folders, and its own jobs, keep notes, load skills, and ask you through the Inbox. Every starting point except Private may read public web pages and search through Tau. No template holds an internet grant of its own.

**Overwrites and deletes wait for you.** Every write and delete a template allows goes through Tau's change check: making something new goes straight through, and an overwrite or a delete waits for your **Approve** in the [Inbox](./inbox.md), scheduled runs included. The agent's own notes and the shared memory never ask, but a write under a path that only looks like them asks like any other overwrite. Sends through a connected platform's token, and calls to an MCP server's write tools once you have switched them on, are not checked this way.

An overwrite or a delete in a place the card can name also offers **Always allow**: that agent may then make that kind of change in that file folder, drive, or top-level workspace item, and everything inside it, without asking. Replacing and deleting are allowed separately, and the agent's page undoes it (see [Agent info](#agent-info)).

**Unrestricted (not recommended)** is a separate tick box: "Lets it do anything you can, without checking with you first." It is not offered for a private agent, and it is greyed out while anything is connected in **Settings → Connections**, with the reason in amber and an **Open Connections** button (see [Connect your tools](../guides/connect-your-tools.md#unrestricted-and-connections)). Permissions that would let an agent use your keys at any address are refused in the same way.

### What every agent you make shares

Every agent Tau makes for you gets the same setup: the skill sources `w/skills` and `v/skills/tau-root` (in that order), a small set of starting tools (reading the venue, editing memory, reporting skill feedback, compacting its chat), your shared memory `w/memory`, its own private `n/memory`, and a context load that tells it who you are, and the day, date, and time zone when the chat began. Each agent can take tasks, so a request, a schedule, or another agent can hand it work.

What it knows about you in `w/memory` is shared with your other agents. Its `n/memory` is its own.

## Agent info

**Agent info** opens from an agent's right-click menu, or from its name and the info button in a chat's header. **Permissions…** in the same menu goes straight to what it may do.

- **At the top:** its name, whether it is running (with **Stop**), its **Agent ID** as a short fingerprint with a copy button, **Permissions** (**Scoped** or **Unrestricted**) with **Change permissions**, and its **Model**.
- **At a glance:** whether it is **Scoped** or **Unrestricted**, how many things it may do outright, and how many it asks you about first.
- **What it may do:** each permission in plain words, with those that wait for your answer in a list of their own, **Asks you first**. They read, for example, "Read your workspace", "Write to your file folders (asks you first before overwriting or deleting)", or, for a connection, "Use the key GITHUB_TOKEN without seeing it, only with api.github.com". For your main assistant it adds **Doesn't ask first** and **Needs an extra grant**. A private agent has a **Privacy** row.
- **Always allowed:** each place where you answered **Always allow**, such as "Replace anything in the vault", with **Ask me first again**. It shows only once there is one.
- **Unrestricted:** **Make it Unrestricted…** asks first and says that its deletes and overwrites will then not ask, scheduled runs included. While something is connected the row reads **Not available**, with the reason and **Open Connections**. An agent that is already Unrestricted offers **Use the scoped set…**.
- **Details** (folded): the technical rows, including its id, Agent ID, owner, model, operation, system prompt (with **Edit instructions**), and what loads in every turn.

## Agent ID

An agent's Agent ID is a DID under yours:

```text
<your user DID>:g:<agentId>
```

For example, if your user DID is `did:key:z6Mk...:u:alex`, an agent with id `research` is `did:key:z6Mk...:u:alex:g:research`.

The Agent ID is an address. An agent has no key of its own: it acts under your identity, within its capabilities, and the venue attributes what it does to that Agent ID. Per-agent keys are not available yet.

## System agents

Your venue also runs a small team of system agents, owned by the venue itself rather than by you. You see them only while acting as the venue operator: **Settings → Identity → Switch user**. The Agents screen then lists them as **Built in**, the chat talks to them, and the Inbox shows the venue's requests.

| Agent | Role |
|---|---|
| **Odin**, the administrator | makes changes that need administrator rights (adding users, managing adapters, restarting Tau (including a relaunch), and compacting the store), and makes and renews access tokens when asked; the others answer to him |
| **Thor**, the guardian | responds to reported threats, can stop and restrict agents, revokes access tokens, and can leave you a security notice |
| **Njord** | a specialist with a narrow role of his own, outside the scope of these pages |
| **Eir**, the healer | repairs faults in Tau itself; Tau asks her when its own repair fails, and when agents need upgrading to Tau's current setup |
| **Hermod**, the messenger | keeps the envoys that remote agents deal with, and their tokens (see [Remote agents](../guides/remote-agents.md)) |

Your agents reach them through narrow operations (`v/ops/tau/ask-odin`, `v/ops/tau/alert-thor`, `v/ops/tau/ask-eir`, `v/ops/tau/ask-hermod`), which only you, your agents, your tokens, and the venue itself can call. A system agent asks you for decisions through the Inbox, like any agent: adding a user, issuing a grant, and relaunching Tau from a different build each wait for your approval there. For access tokens, envoys, and answering requests, you choose what each may do without you (see [What agents may do](./permissions-and-tokens.md#what-agents-may-do)). Thor, Eir, and Hermod report the changes they make to Odin. What each may do is set by capabilities the venue checks; Odin can also relaunch Tau into another build and load modules, which runs native code outside those checks (see [The security model](./security-model.md#limits-worth-knowing)).

## Outside agents

An agent you run elsewhere (in Claude Code, Codex, Cursor, or another MCP client) joins with a named token. It is not an agent record in your venue and has no Agent ID; its requests are yours, limited to the token's tools and permissions, and labelled with the token's name. See [Connect Claude Code](../guides/connect-claude-code.md) and [Rooms](./rooms.md).

An outside agent that should talk to one of your agents, rather than to your venue, can be given an envoy: one narrow agent of yours that passes its requests on. See [Remote agents](../guides/remote-agents.md).

## Related

- [Agents](/docs/overview/agents) in the Covia docs.
- [Chats and sessions](./chats-and-sessions.md).
