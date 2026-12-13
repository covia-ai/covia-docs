---
title: Inbox in Tau by Covia
sidebar_label: Inbox
description: The Inbox holds the requests your agents and the system agents raise for your decision; this page says what it is and what it is not.
sidebar_position: 6
---

# Inbox in Tau by Covia

The **Inbox** in Tau by Covia (**⌘5** / **Ctrl+5**) holds requests waiting for your decision: questions, choices, and approvals that an agent raised because it decided it needed you. Underneath, these are Covia human-in-the-loop (HITL) requests.

## Where requests come from

An agent raises a request by calling `v/ops/hitl/request`. Your agents do this through the shipped `hitl` skill, which tells them to ask only when the decision is yours or information is missing, to gather related questions into one request, and to write it so it stands alone. The system agents (see [Agents](./agents.md#system-agents)) ask the same way.

The Inbox merges two inboxes into one list: yours, and the venue's, where the system agents ask. When you act as the operator, they are the same inbox.

A request shows only what the agent put in it: a title, a description, its questions, who asked, and when it expires. It never shows the conversation behind it, so a good request explains what the agent wants to do, why, and what happens either way.

## What arrives

| Card | From | Choices |
|---|---|---|
| A question or choice | One of your agents, or a system agent, through the `hitl` skill | **Answer**, or **Approve** and **Decline** for a single yes-or-no, and **Reject…**; one **Comment (optional)** box under the choices |
| A change to check, such as "Tau wants to delete your file report.md in the vault" | Tau, before a scoped agent overwrites or deletes something of yours, replaces a stored key, stores a new key under a name Tau binds to a platform (the card names the platform it would connect, as in "Store … and connect Telegram?"), or gives an agent permissions | **Approve**, **Decline**, **Reject…** |
| **Search the web from this chat?** or **Open a page on `<site>`?** | Tau, from a [private chat](./private-chats.md) | **Allow once**, **Allow this site for this chat** (pages only), **Block** |
| **A search was not run** or **A page on `<site>` was not opened** | Tau, when a run with nobody there wanted to search or open a page | **Got it** |
| **Sign in to `<provider>` again** | Tau, when a signed-in MCP server needs you ([Connect your tools](../guides/connect-your-tools.md#sign-in)) | Yes opens the MCP servers tab and signs in again |

A card's first line says in plain words what it asks. The exact path and operation of a change are under a folded **Details** line.

## Answering

Each open request carries an amber **Waiting on you** badge. An agent with an open request reads **Waiting on you** in the sidebar, on the Agents map, and in the Agents table's State column, until you answer. Depending on what it asks, you can:

| Control | What it does |
|---|---|
| **Approve** | answers yes and sends |
| **Decline** | answers no and sends; the agent is told you declined |
| **Answer** | sends your answers to the request's questions |
| **Reject…** | turns the request down without answering it, with an optional reason |
| **Comment (optional)** | the card's one comment box, under the choices; adds a note to your answer |

"Decline answers no. Reject turns the request down without answering it." Required questions must be answered before you can send (`Answer the required questions first.`). Once a request closes it keeps its answer line, such as **Approved** or **Declined**, and any comment, and drops its choices. Its outcome shows as **Answered**, **Rejected**, **Expired** (unanswered), or **Withdrawn** (the requester took it back). A system agent can withdraw only a request it raised itself.

Your answer goes through the venue's HITL operation as the request's owner, and only while the request is still open; if it changed while you had it open, Tau asks you to refresh rather than answering a stale form.

### Answers carry the chat on

When you answer one of Tau's own cards after the agent stopped waiting (allowing a site, blocking a request, or approving or declining a change), Tau keeps your answer at once and sends that chat one line saying what you chose, so the work continues without you typing anything. While a card waits, the agent says the request is in your Inbox and stops.

## After a restart

Requests your agents raise survive a restart, and the answer still reaches the agent. Some cards are Tau's own, waited on by the running app:

- A web card, a change check, or a system agent's approval left open when Tau stopped is closed when Tau next opens, with the line "No longer needed: Tau restarted after this was asked, so the request waiting for the answer has ended and nothing was done. If it is still wanted, it will be asked again."
- **Got it** notes stay.
- **Sign in again** notices are taken up again: a yes still opens the sign-in, and signing in withdraws the notice.

## Notifications

The Inbox is watched for as long as Tau is open (not locked), including while the window is minimised or in the tray. Each new request notifies once; requests already waiting when you open Tau do not. The sidebar badge, the mark on the tray icon, and notifications all come from the same list. The header shows when the next open request expires.

## What the Inbox is

- A place for decisions an agent chose to bring to you.
- Where Tau's own checks wait for you: overwrites, deletes, replacing a stored key, storing a new key under a platform's name, and giving an agent permissions, for agents on scoped permissions, and every search or new site in a private chat. A write under a path that only looks like an agent's own notes or the shared memory, such as one with a `..` step, asks like any other overwrite.
- A record of how each request ended.

## What the Inbox is not

- **It does not check agents on Unrestricted permissions.** Their overwrites and deletes do not ask, scheduled runs included. An agent's [Agent info](./agents.md#agent-info) page says which set it has.
- **It does not stop other actions.** Sending a message, sending through a connected platform's token, calling an MCP server's write tools once you have switched them on, or anything else an agent may do runs without a card. An agent asks about those only when its instructions or judgement lead it to; the model follows that, and the venue does not enforce it.
- **It does not hand out permissions.** A request can offer a grant, shown as **Also grant …**, but an agent cannot yet use a grant you approve, so the `hitl` skill tells agents not to offer them.

## Related

- [HITL adapter](/docs/user-guide/adapters/hitl) in the Covia docs.
- [Private chats](./private-chats.md): web and search cards.
- [The Record and jobs](./record-and-jobs.md): a job waiting for your input shows as **Waiting on you** there.
- [The security model](./security-model.md).
