---
title: Private chats in Tau by Covia
sidebar_label: Private chats
description: When a chat in Tau by Covia counts as private, what the amber Private chip means, when your agent asks before reading the web or searching, private agents that stay on this computer, and the Record's Left this computer filter.
sidebar_position: 6.5
---

# Private chats in Tau by Covia

Tau by Covia lets your agent read public web pages and search the web without any setup. Once a chat has used your private data, it asks you before anything new leaves the computer from that chat. This page explains when a chat counts as private, what it asks, and how to keep an agent entirely on this computer.

## When a chat is private

A chat becomes private as soon as its agent reads something of yours:

- your files or drives, or your vault;
- a connected platform or MCP server ([Connect your tools](../guides/connect-your-tools.md));
- your agent's memory or notes, your Inbox, a room, or your jobs;
- a list of your agents, chats, schedules, or secret names, or a recording it transcribes;
- another agent's work;
- or when someone other than you hands it work.

What you type yourself never makes a chat private. Once private, a chat stays private, after a restart and after the chat is compacted. Two cases start private from the first turn:

- An agent whose always-on context carries your data, including anything it remembers about you. This is strict on purpose: anything remembered could end up in a search or an address.
- A task an agent hands over from a private chat.

A tool Tau cannot place counts as private too, and so does any operation Tau has not decided on, unless it is on a short list of steps that bring nothing of yours back (such as a model call); even a listed one counts when it names a private path. A chat with a finished subgoal also counts as private, because the venue keeps only the subgoal's result, so Tau cannot tell what it read.

### The Private chip

A private chat shows an amber **Private** chip, with a lock, in its header. Hover over it for the reason: "This chat has used your private data, so Tau asks you before it searches the web or opens a new site." Choose it to open **Settings → Connections → Web reading**.

## What a private chat asks

In a chat that is not private, your agent reads pages and searches without asking. In a private chat:

- **Every search asks**, because a search sends its words to the search provider.
- **Opening a site** asks unless the site is on your [trusted sites](../guides/connect-your-tools.md#web-reading) or this chat was already allowed it.
- **A long or encoded address always asks**, even on a trusted or allowed site, because an address can carry data. The card names the reason, for example "its query is long".
- **An allowed site asks again** once about 2,000 characters have gone to it in addresses from this chat.

These questions cover web pages and searches. What your agent sends through a platform or MCP server you connected goes without a card.

The question arrives as a card in your [Inbox](./inbox.md):

| Card | Choices |
|---|---|
| **Search the web from this chat?** | **Allow once**, **Block** |
| **Open a page on `<site>`?** | **Allow once**, **Allow this site for this chat**, **Block** |

A card waits up to a day. When you answer, Tau tells the chat what you chose and the work carries on, with nothing more to type. While it waits, your agent says the request is in the Inbox and stops. If you choose **Allow this site for this chat** after your agent stopped waiting, the address the card was about goes through the next time the same request is made.

Only **Block** blocks. A card that closes without an answer, because it expired or was withdrawn, records nothing, and the same request asks again with a new card.

When nobody is there to ask, for example a scheduled task, the search or page is refused and a notice arrives in your Inbox, without an alert: **A search was not run** or **A page on `<site>` was not opened**, with **Open Web reading**. A schedule that sends a message into an existing chat counts as a run with nobody there too. To let a scheduled task read a site, add it to your trusted sites.

Allowed sites last until the chat is closed or Tau restarts. **Sites allowed in chats** on the Web reading tab lists them; **Forget** makes that chat ask again.

## Private agents

A private agent runs on a model on this computer and has no way off it. Make one from **New agent** with the starting point **Private (stays on this computer)**: "Runs on a model on this computer and cannot reach the internet, tool servers, Claude Code or your other agents."

- It needs [Ollama](../guides/local-models.md) on this computer. The form links to **Get Ollama**, offers **Check again**, and asks which local model to use in **Model**.
- It can read your workspace and files, keep its own notes, and ask you things and leave you notices in the Inbox. It checks with you before it overwrites or deletes a file, unless you chose **Always allow** there. A desktop alert about it says only which agent it is from.
- Its chat shows **Stays on this computer** beside the model.
- Its [Agent info](./agents.md#agent-info) page shows a **Privacy** row. If its permissions are widened or its model no longer runs on this computer, the row says **No longer private**.

When you type a card number, an IBAN, or a national identity number into a chat, Tau stops the message before it is sent and offers **Ask your private agent instead**.

## Left this computer

The Record's **Left this computer** filter shows only the steps that sent something off this computer: model calls, web and API calls, tool servers, Claude Code, remote agents, and messages. Each row shows the time, the agent, the destination, and the kind. Web and API calls show the host only, and an MCP server added in Tau shows by its name and host. When a site redirected a page, each site it was sent on to is listed too. Requests that were refused before anything was sent are left out. The filter reads the turns kept under a compacted stretch and a subgoal while it runs; a finished subgoal's calls, a bot's replies, and what Tau itself sends are not listed. It goes only by the venue's and Tau's own words on a call, never by text a page or server sent back. See [Record and jobs](./record-and-jobs.md).

## Related

- [Connect your tools](../guides/connect-your-tools.md): trusted sites, web search keys, and connections.
- [Inbox](./inbox.md): answering cards.
- [Local models](../guides/local-models.md): Ollama.
- [Security model](./security-model.md).
