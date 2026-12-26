---
title: Chats and sessions in Tau by Covia
sidebar_label: Chats and sessions
description: How Tau shows conversations as Chats, the Covia session underneath each one, and how to inspect exactly what the model receives.
sidebar_position: 4
---

# Chats and sessions in Tau by Covia

Tau by Covia shows your conversations as **Chats**. Underneath, each chat is a Covia **session** of one agent: an ordered history of messages, tool calls, and results, kept in your venue's store. The words are two names for one thing; on screen it is a chat, and in operations, skills, and the Covia docs it is a session.

## Where chats appear

- **Home** (**⌘1** / **Ctrl+1**) shows your main agent's current chat on its own, with nothing else around it.
- The **Chats list** (**⌘\\** / **Ctrl+\\**) sits beside the chat on **Home** and on **Agents**, and lists the saved conversations of the agent you have chosen. Its filter shows **Chats**, **Tasks** (work a schedule or another agent sent), or **All**.
- **New chat** (**⌘N** / **Ctrl+N**) opens a clean chat on Home; a conversation starts only when you send.

A chat belongs to one agent. A message from you, a turn from a tool using one of your named tokens, a post a room tells the agent about, or a task from another agent can each start or continue a session.

A message from a connected tool or a channel is captioned with where it came from. A turn from a named token reads **via** the token's name, taken only from the venue's own record. A Telegram or Discord message reads **says it came from …**, because the sender supplied those details and the venue does not vouch for them. See [Permissions and tokens](./permissions-and-tokens.md#attribution-via).

## Sending and stopping

A chat with no messages offers three things to try. Choosing one puts it in the message box; nothing is sent until you send it.

**Enter** sends; **Shift+Enter** or **Ctrl+Enter** adds a new line. The reply appears in the chat as the model writes it. While the agent is working, its progress shows in a bubble with the reply's running time, and a tool call that has run for ten seconds gets a row of its own with its name, its own time, and **Stop step**, which ends that step alone; the reply carries on without its result. The stop control asks **Stop this reply?** with three choices:

| Choice | What happens |
|---|---|
| **Stop the assistant** | also ends what the agent is doing now, such as a tool call that never returns, and frees it for your next message |
| **Stop waiting** | lets you carry on chatting at once; the agent's own work keeps running, and if it answers, the reply appears in the chat |
| **Keep waiting** | closes the question and carries on |

What a finished step did stays done. Every turn is a job, so you can also see it on the Jobs screen. Cancelling a chat's job there stops the agent's work on that reply (see [The Record and jobs](./record-and-jobs.md)).

**Stop the assistant** cancels your message rather than trying it again. What had arrived of the reply stays, a message you sent meanwhile is answered next, and the agent's work in other chats carries on.

When a reply is held up by a question from that chat, the bubble reads **Waiting for your answer**, and **Answer** opens the request in the [Inbox](./inbox.md).

While Tau is still opening another agent's chat, a message you try to send stays in the message box until that chat is ready, so it only reaches the agent named on screen.

If you open another chat or another agent while a reply is on its way, the bubble is there again when you come back, with the same running time and the reply so far. It also shows for work something else started in that chat, such as a queued message. There the stop control asks **Stop the assistant?**, with **Stop the assistant** and **Keep waiting**.

### When a model goes quiet \{#silent-model}

A reply has no time limit while the model keeps sending something. After 30 seconds with nothing at all, the bubble says `Nothing from the model for …` and offers the stop control. After five minutes of silence the reply fails. To change that, use **Settings → General → Give up on a silent model**; it applies to all your agents and to Tau's own system agents. Thinking counts as sending something, even when the provider does not show it.

Tau does not send your message again by itself after a failure. Send another message when you want to try again.

### When a reply breaks off \{#interrupted-reply}

If the connection drops part way, or you stop the assistant while it is writing, what had arrived stays in the chat, marked `Interrupted: the rest of this reply never arrived.` The assistant knows that reply was cut short, so you can ask it to carry on.

## Inspecting a chat

Every chat has read-only views beside it. On Home the tab row is hidden; choose **Inspect this chat** (**⌘I** / **Ctrl+I**) to open it. On the Agents screen the tabs show along the top:

| Tab | What it shows |
|---|---|
| **Chat** | the conversation |
| **Overview** | a summary of this session |
| **Context** | exactly what the agent's model receives for this chat |
| **Agent** | the agent the chat belongs to: its Agent ID, permissions, instructions, model, what loads in every turn, and the changes you have **Always allowed**, each with **Ask me first again** |
| **Record** | not available yet ("This chat's record is coming"); every job is already on the Record and Jobs screens |

### The Context view

The **Context** tab is the most useful view when an agent does something unexpected. It shows the assembled context as its own row of tabs, each with a count:

| Context tab | What it shows |
|---|---|
| **Overview** | the model operation, the context budget and how much of it this assembly uses, tokens counted so far |
| **Messages** | every message the model receives, in order, grouped as Head (identity, instructions, skills index), Live (loaded skill instructions and context entries), Conversation, Tool loop, and Tail |
| **Cycle detail** | the cycle that produced each turn |
| **Tools** | every tool definition the model receives, and any configured tool that did not resolve |
| **Skills** | the skills loaded in this session, the tools each grants, and what each reveals |
| **Loaded** | the context entries loaded for this session and what each put into the context |
| **Raw** | the whole assembly as JSON |

**Show Context → Raw** (**⌘⇧I** / **Ctrl+Shift+I**, in the **Developer** menu on macOS and Linux, or from Search on Windows) jumps straight to the raw view. Looking at any of these views changes nothing and runs no job.

## Long chats

When a chat grows past what the model can take, the agent compacts it: an older stretch is replaced in the model's context by a summary the agent writes. The chat shows a collapsed marker where that stretch was, which opens to the summary. Tau still reads the turns under each compacted stretch, so a [private chat](./private-chats.md) stays private and **Left this computer** keeps its calls.

## What carries across chats

A new chat starts with no messages, but the agent keeps its instructions, its pinned skills, your shared memory (`w/memory`), and its own notes (`n/memory`). Skills loaded in one chat are not loaded in the next until the agent loads them again.

## Related

- [Sessions](/docs/user-guide/agents/sessions) in the Covia docs.
- [Keyboard shortcuts](../reference/keyboard-shortcuts.md).
- [Skills](./skills.md).
