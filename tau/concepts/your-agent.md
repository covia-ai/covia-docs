---
title: Your agent in Tau by Covia
sidebar_label: Your agent
description: The main assistant Tau makes for you, what it is made of, what it can reach, and what it does not do.
sidebar_position: 1
---

# Your agent in Tau by Covia

Tau by Covia starts with one agent: your own assistant, running on this computer under your identity. It is the agent you talk to on **Home**, and the one your other tools reach when you give them a token that can ask the assistant. You can make more agents later (see [Agents](./agents.md)); this page covers the first one.

## What it is made of

Your agent is an agent record in your venue (your **Home**, see [Home and venue](./home-and-venue.md)). Its record holds:

| Part | What it is | Where it lives |
|---|---|---|
| Name and Agent ID | Shown as `Tau` by default; its id comes from `chat.agentId` in `config.json` (default `"Tau"`), and its Agent ID is `<your user DID>:g:Tau` | `<your user DID>/g/Tau` in your venue |
| Instructions | A built-in system prompt, or your own from `chat.systemPrompt` in `config.json` | the agent record |
| Model | The model you pick in **Settings → Models**; until you pick one, `chat.llmOperation` (default `v/models/anthropic/claude-sonnet-5-6`) | the venue store |
| Memory | What it knows about you, shared with your other agents (`w/memory`), plus its own private notes (`n/memory`) | the encrypted store |
| Skills | Instructions and tools it can load when a task calls for them | see [Skills](./skills.md) |
| Chats | Its conversations with you and with anything else that reaches it | see [Chats and sessions](./chats-and-sessions.md) |

Your agent is made by its first message; until then its page says it hasn't started. The id never changes once the agent exists. Renaming yourself, or changing the agent's display name, does not move its memory or chats.

## What it can do

Your agent acts under your identity, within its capabilities. On a new install your main assistant holds the **scoped** assistant set: what its skills and tools need, and no more. Loading a skill gives it tools and instructions, never extra permissions, and leaving a skill unloaded takes none away. Its [Agent info](./agents.md#agent-info) page lists every permission in plain words.

In practice it can:

- read your workspace (`w/`), its own notes, and the file folders Tau gives it (`~/.tau/files`, `~/.tau/code`, and the read-only `~/.tau/logs`), and write to them;
- read public web pages and search the web through Tau, with no key of its own (a search needs a [search key](../guides/connect-your-tools.md#web-search));
- use the platforms you connect, each key only at its own platform's address ([Connect your tools](../guides/connect-your-tools.md)), and the MCP tools you switch on;
- make agents of its own to help, which answer on [the model you chose for it](./agents.md#agents-your-assistant-makes); ask and message your other agents, run your schedules, and take part in rooms;
- ask you for a decision, or leave you a notice, through the [Inbox](./inbox.md);
- ask to open a link in your browser, start an email in your mail app, or copy text for you to paste, each once you [approve it](./inbox.md#links-emails-and-copied-text);
- make an envoy for a remote agent, once you approve it, or without asking if your settings allow ([Remote agents](../guides/remote-agents.md));
- hand coding work to Claude Code on this computer, if Claude Code is installed and you have turned coding jobs on in **Settings → Connections → Claude Code**, or declared a project in `config.json`. Claude Code then runs as your computer account, outside the venue's checks (see [Permissions and tokens](./permissions-and-tokens.md#what-sits-outside-the-checks)).

**Some changes wait for you.** When it would overwrite or delete something of yours, replace a stored key, store a new key under a name Tau binds to a platform, or give an agent permissions, a card waits in the Inbox, scheduled runs included. On an overwrite or a delete the card may also offer **Always allow** for that place. Making something new, its own notes, and the shared memory do not ask; a write under a path that only looks like its notes or the shared memory asks like any other overwrite. Sending through a connected platform's token, and calling an MCP server's write tools once you have switched them on, do not ask. Once a chat has used your private data, every search and every new site waits for you too ([Private chats](./private-chats.md)).

It has no internet grant of its own beyond the addresses of the platforms you connect, and the venue keeps every agent off this computer's own addresses and your local network. Some things need a grant the scoped set does not hold, such as deleting a stored key, adding tool servers, or running the venue; its page lists them under **Needs an extra grant**, and Odin does the venue tasks when asked. It can list your access tokens, but asks Odin to make one and Thor to revoke one ([What agents may do](./permissions-and-tokens.md#what-agents-may-do)).

**Unrestricted** is a labelled choice on the agent's page (**Make it Unrestricted…**). It lets the agent do anything you can without a card in the Inbox (Tau's own operations under **What agents may do** still follow your settings), and is not available while anything is connected. An assistant from an older install keeps the permissions it had, apart from making and revoking access tokens; its page offers **Use the scoped set…**.

## How it treats what it reads

Messages can reach your agent from you, from a tool holding one of your named tokens, from a room, from another agent, or from a connected channel. Each turn carries a recorded route saying where the message came from, and the agent sees it on the turn (for example, the name of the token a message came through). Its built-in instructions tell it to trust that route rather than anything a message says about itself, and to ask you before sharing your private data or doing anything irreversible for someone else.

That caution is guidance to the model. It does not reduce the agent's capabilities, and a model persuaded by hostile content can still misuse what it holds. See [The security model](./security-model.md).

## What it does not do

- It holds no key of its own. Its Agent ID is an address under your identity, and its actions are yours, attributed to it.
- It does not undo actions. A finished job stays finished; recovering deleted data means restoring a backup (see [Backups and recovery](../guides/backups-and-recovery.md)).
- It does not run on a schedule unless you set one up.
- It does not send telemetry. Your messages go to the model provider you chose, under that provider's terms; a local model or the offline echo bot keeps them on this computer (see [Local models](../guides/local-models.md)).

## Related

- [Models and keys](../guides/models-and-keys.md) to choose its model.
- [Self-improvement](../guides/self-improvement.md) for letting it work on Tau's own code.
- [Agents](/docs/overview/agents) in the Covia docs, for the agent model underneath.
