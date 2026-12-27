---
title: Inbox in Tau by Covia
sidebar_label: Inbox
description: The Inbox holds the requests that wait for your decision and the notices your agents and Tau leave you; this page says what it is and what it is not.
sidebar_position: 6
---

# Inbox in Tau by Covia

The **Inbox** in Tau by Covia (**⌘5** / **Ctrl+5**) holds two kinds of card. A **request** waits for your decision: a question, a choice, or an approval. A **notice** tells you something, and nothing waits on it. Underneath, requests are Covia human-in-the-loop (HITL) requests, and notices are Covia notifications.

From the top, the screen shows:

- **Security**: security notices you have not marked as seen. With several, **Mark all as seen** takes them all.
- **Waiting on you**: open requests, the soonest to expire first.
- **Notices**: newest first, with unread ones marked **New**.
- **Earlier**: notices you have read, and requests that have ended.

## Where requests come from

An agent raises a request by calling `v/ops/hitl/request`. Your agents do this through the shipped `hitl` skill, which tells them to ask only when the decision is yours or information is missing, to gather related questions into one request, and to write it so it stands alone. The system agents (see [Agents](./agents.md#system-agents)) ask the same way.

An agent leaves a notice with `v/ops/notify/send`, and can replace or take back its own (`v/ops/notify/withdraw`). Each agent may have only a limited number of unread notices. Tau leaves notices of its own too.

The Inbox merges two inboxes into one list: yours, and the venue's, where the system agents ask. When you act as the operator, they are the same inbox.

A request shows only what the agent put in it: a title, a description, its questions, who asked, and when it expires. It never shows the conversation behind it, so a good request explains what the agent wants to do, why, and what happens either way. A notice says who it is from: "From Tau", "From Thor", or "From your agent …". One sent with your own authority, through a token, a login, or a schedule, reads "Sent as you, not by Tau".

## What arrives

### Requests

| Card | From | Choices |
|---|---|---|
| A question or choice | One of your agents, or a system agent, through the `hitl` skill | **Answer**, or **Approve** and **Decline** for a single yes-or-no, and **Reject…**; one **Comment (optional)** box under the choices |
| A change to check, such as "Tau wants to delete your file report.md in the vault" | Tau, before a scoped agent overwrites or deletes something of yours, replaces a stored key, stores a new key under a name Tau binds to a platform (the card names the platform it would connect, as in "Store … and connect Telegram?"), or gives an agent permissions | **Approve**, **Decline**, **Reject…**, and **Always allow** on an overwrite or a delete in a place the card names |
| A call to one of Tau's own powerful operations, such as making an access token or an envoy | Tau, when your setting or the call itself says to ask ([What agents may do](./permissions-and-tokens.md#what-agents-may-do)) | **Approve**, **Decline**, **Reject…** |
| **Add the user …?**, **Issue a grant to …?**, or **Relaunch Tau from another build** | Tau, before a system agent's call that widens access or starts a different build | **Approve**, **Decline**, **Reject…** |
| **Open a link to …?**, **Start an email to …?**, or **Copy text to your clipboard?** | One of your agents ([Links, emails, and copied text](#links-emails-and-copied-text)) | **Approve**, which does it there and then, **Decline**, **Reject…** |
| **Search the web from this chat?** or **Open a page on `<site>`?** | Tau, from a [private chat](./private-chats.md) | **Allow once**, **Allow this site for this chat** (pages only), **Block** |

A card's first line says in plain words what it asks. The exact path and operation of a change are under a folded **Details** line. A change to check expires after 7 days without an answer. A web card, and a card for a link, an email, or copied text, expires after 24 hours.

#### Links, emails, and copied text \{#links-emails-and-copied-text}

An agent can ask to open a web link in your browser, start an email in your mail app, or put text on your clipboard. The card shows the whole link or text, and nothing happens until you choose **Approve**.

- It asks every time. There is no **Always allow**, and only your own yes in Tau's window counts: one given through a login or a token, or by an agent you let answer requests, does nothing.
- An email opens in your mail app with its addresses, subject, and body filled in. You send it yourself. A link that would add a hidden copy or an attachment is refused.
- The card says when a link goes to this computer or your own network, how many lines a text has, and when an email or a text has letters that can look like others. That last check is a best effort, so read the card before you approve.
- A web link is shown in plain characters, so a look-alike letter in it appears as a code. A site can still send your browser on to another one.
- A link or text that is too long to check, hides characters, or looks like it holds a key is refused before it reaches you.
- An agent can have one link or email card and one copy card open at a time, and after one you did not approve it waits a minute before it can ask again.
- The agent is told that it has asked. To know your answer, it has to look the request up.
- Tau never opens a file this way and never reads your clipboard.

Only your own agents can ask, and not while Tau is locked. An envoy, a private agent, a system agent, and a tool with a token or login cannot.

### Notices

| Notice | When | What you can do |
|---|---|---|
| **Security action: access token … revoked**, **Envoy … cut off**, **Permission changed: …**, or a warning from Thor | an agent acted on your access without asking you first, or Thor has something to warn you about | read it and press **Seen**; it stays at the top until you do. A notice about a revoked token or a changed permission also has **Open Access** |
| **Sign in to `<provider>` again** | a connection needs you to sign in ([Connect your tools](../guides/connect-your-tools.md#sign-in)) | **Sign in…**; the notice goes once you have signed in |
| **A search was not run** or **A page on `<site>` was not opened** | a run with nobody there wanted to search or open a page | **Open Web reading**; this one arrives without an alert |
| **Tau `<version>` is available** | a newer release of Tau is out (one notice for each version) | **Open release page**. Tau downloads and installs nothing |
| **A link you approved didn't open**, **An email you approved didn't open**, or **Text you approved wasn't copied** | this computer did not let Tau do what you approved | copy it from the request, which is still in the Inbox |
| News from an agent | one of your agents, or a system agent, has something to tell you | read it |

Opening the Inbox marks notices as read, except security notices. News is cleared 30 days after you read it; security notices stay. When an agent gave a reason, it is quoted under "The reason given", apart from what Tau says was done.

## Answering

Each open request carries an amber **Waiting on you** badge. An agent with an open request reads **Waiting on you** in the sidebar, on the Agents map, and in the Agents table's State column, until you answer. In the chat itself, a reply held up by a question from that chat reads **Waiting for your answer**, and **Answer** opens the request here. Depending on what it asks, you can:

| Control | What it does |
|---|---|
| **Approve** | answers yes and sends |
| **Always allow** | answers yes, and lets that agent make that kind of change in that place, and everything inside it, without asking again |
| **Decline** | answers no and sends; the agent is told you declined |
| **Answer** | sends your answers to the request's questions |
| **Reject…** | turns the request down without answering it, with an optional reason |
| **Comment (optional)** | the card's one comment box, under the choices; adds a note to your answer |

"Decline answers no. Reject turns the request down without answering it." Required questions must be answered before you can send (`Answer the required questions first.`). Once a request closes it keeps its answer line, such as **Approved** or **Declined**, and any comment, and drops its choices. Its outcome shows as **Answered**, **Rejected**, **Expired** (unanswered), or **Withdrawn** (the requester took it back). A system agent can withdraw only a request it raised itself.

**Always allow** covers a whole file folder, drive, or the vault, or one top-level item in your workspace. Replacing and deleting are allowed separately. It is not offered for deleting a whole drive, for stored keys, access tokens, permissions, agents, and conversations, or for an operation whose effect Tau cannot tell. To take it back, choose **Ask me first again** under **Always allowed** on the agent's [Agent info](./agents.md#agent-info) page.

Only you answer requests to begin with. In **Settings → Access** you can let the system agents you choose, or any agent you have allowed, answer a plain yes or no for you; the answer then says who gave it and why. A yes given outside Tau's window, by a login or a full-access token, to one of Tau's own cards counts only if that setting lets others answer, and never for a link, an email, or copied text.

Your answer goes through the venue's HITL operation as the request's owner, and only while the request is still open; if it changed while you had it open, Tau asks you to refresh rather than answering a stale form.

### Answers carry the chat on

When you answer one of Tau's own cards after the agent stopped waiting (allowing a site, blocking a request, or approving or declining a change), Tau keeps your answer at once and sends that chat one line saying what you chose, so the work continues without you typing anything. While a card waits, the agent says the request is in your Inbox and stops.

## After a restart

Requests your agents raise survive a restart, and the answer still reaches the agent. Some cards are Tau's own, waited on by the running app:

- A web card, a change check, a card for a link, an email, or copied text, or a system agent's approval left open when Tau stopped is closed when Tau next opens, with the line "No longer needed: Tau restarted after this was asked, so the request waiting for the answer has ended and nothing was done. If it is still wanted, it will be asked again."
- Notices stay. A sign-in notice is withdrawn once you have signed in, or the connection is gone.

## Notifications

The Inbox is watched for as long as Tau runs, including while the window is minimised, in the tray, or locked.

- **A security notice** alerts you as it arrives, always.
- **A request** alerts you as it arrives, and once more before it expires, unless it had less than a day.
- **Other notices** alert you as they arrive.

Requests and ordinary notices from one agent alert at most once a minute, and the rest are told together. While you are in Tau the alert is a short message in the window. In another app it is a desktop notification, and choosing it opens the item. While Tau is locked it says only that there is a question, news, or a security action to show you, and an alert about a private agent says only which agent it is from. What was already waiting when you open Tau again is summed up in one line, such as "2 waiting for you, 1 expired, 3 notices".

The amber count in the sidebar and the mark on the tray icon are for open requests only. With none open, a plain dot in the sidebar means unread notices, and a red one a security notice you have not marked as seen. The header shows when the next open request expires, in days from two days on. In Chat, the Inbox panel beside the conversation counts what is waiting (**Inbox · 2 waiting**), and **Answer in Inbox** opens a request here.

## What the Inbox is

- A place for decisions an agent chose to bring to you, and for news from your agents and Tau.
- Where Tau's own checks wait for you: overwrites, deletes, replacing a stored key, storing a new key under a platform's name, and giving an agent permissions, for agents on scoped permissions, and every search or new site in a private chat. A write under a path that only looks like an agent's own notes or the shared memory, such as one with a `..` step, asks like any other overwrite. A change in a place where you chose **Always allow** does not ask.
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
