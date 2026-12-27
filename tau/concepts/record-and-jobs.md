---
title: The Record and jobs in Tau by Covia
sidebar_label: The Record and jobs
description: How Tau records every job, what the Record and Jobs screens show, and which actions you can take on running work.
sidebar_position: 7
---

# The Record and jobs in Tau by Covia

Work in Tau by Covia runs as **jobs**: a job is one invocation of an operation in your venue, with a Job ID, an input, a status, a result, and who started it. Chat turns, scheduled runs, operations your connected tools call, and room waits made as ordinary operation calls are jobs. Not every tool call inside a turn is a job of its own, and some reads Tau makes for its own screens leave no job.

Every job is recorded on this computer, in order, timestamped, and attributed. Your venue signs its state with its own key.

Two screens show this history. The **Record** is the plain, read-only list. **Jobs** is the working view, with details and the actions you can take on work still running.

## The Record screen

**Record** (**⌘6** / **Ctrl+6**) lists every job run for you on this computer, newest first, up to the newest 500 rows. Columns:

| Column | What it shows |
|---|---|
| **Time** | when the job started |
| **Started by** | you, one of your agents, or someone else |
| **Agent** | the agent that ran it, if any |
| **What** | the operation |
| **Status** | **Queued**, **Running**, **Paused**, **Waiting on you**, **Completed**, **Failed**, **Timed out**, **Refused**, or **Cancelled** |

Right-click a row for **Open in Jobs**, **Copy id**, or **Copy as JSON**. **Export…** saves the rows on screen as a JSON file.

### Left this computer

**Left this computer**, beside **By hour** under the Record's header, shows only the steps that sent something off this computer: model calls, web and API calls, WebSocket connections, tool servers, Claude Code, remote agents, and messages. The columns become **Time**, **Agent**, **Destination**, and **Kind**, newest first. Web and API calls show the host only, each redirect hop included; an MCP server added in Tau shows by its name and host; model calls show each agent's model as it is set now. It reads the turns kept under a compacted stretch and a subgoal while it runs, and goes only by the venue's and Tau's own words on a call, never by text a page or server sent back. A request refused before anything was sent is left out, and so is a model test that failed for want of a key. Tau's own daily look for a new version shows as **Update check**, to `api.github.com`. With nothing to show it reads `Nothing has left this computer in this period.` See [Private chats](./private-chats.md).

The Record offers no way to edit, delete, or reverse an entry. **Verify signatures** is shown but disabled: Verify is not available yet.

## The Jobs screen

**Jobs** (**⌘4** / **Ctrl+4**) shows the same jobs with filters and details. Filter by time range, by status (**All statuses** or one status, including **Queued** and **Refused**), and by who started them (**Started by**, default **Anyone**). A scheduled run counts as whoever scheduled it.

Select a job and choose **Details** to open its page. At the top it says how the job went, who started it, and when. Below are:

- **What ran**: the operation, when it started and finished, who started it, the agent, a link to the agent's conversation or, for a room wait, to the room, the job it ran inside (if any), and tokens used.
- **What it produced**: the output or the error, when there is one.
- **Record**: the **Job ID**, **Input**, and **History**, folded until you choose **Show the record**.

`HIDDEN` in a job stands for a secret, or for something that may hold one. The job had the real value; the record doesn't keep it.

### Acting on a job

| Action | What it does |
|---|---|
| **Pause** | pauses a queued or running job that supports it |
| **Resume** | resumes a paused job |
| **Message…** (**Send a message…** in the details) | sends a message to a job that accepts one |
| **Cancel…** | cancels the job |

Each action goes through Covia's job operations as you, and appears only when the job allows it. A job that timed out cannot be resumed or retried; cancel it to close it. Cancelling a chat's job stops the agent's work on that reply. Cancelling stops further work; it does not reverse what the job already did.

Looking at either screen runs nothing. Each action you take leaves its own job record.

## Agents read the same history

`v/ops/tau/jobs` lists your jobs for an agent, oldest first: the latest ones, or the first created from a `start` time, with optional `limit` (1 to 200, default 50), `status`, `caller`, and `fields`. See [Operations](../reference/operations.md).

## Limits

- The Record and Jobs show one row per job. Not every tool call is its own job, so a chat turn that made several tool calls is one row; its steps show in the agent's conversation.
- A finished job's record does not say which access token it came through: Covia keeps a job's route only while it runs.
- A scheduled run's record does not say a schedule started it, so it shows as whoever scheduled it.
- A time range can, rarely, include a job created just before it.
- Per-job signatures and Verify are not available yet. The record is ordered, timestamped, and attributed; no individual job carries a signature or receipt.
- **Left this computer** does not list a finished subgoal's calls, a bot's replies, a link you approve for an agent (it opens in your own browser, and its card stays in the Inbox), or what Tau itself sends, such as connection tests and sign-ins. On the P2P network, it lists each [**Connect…**](../reference/screens-and-settings.md#connect-to-a-peer) you confirm, and no other traffic.
- The **Record** tab beside a chat is not available yet; use the Record and Jobs screens.

## Related

- [Operations and jobs](/docs/user-guide/app/operations-and-jobs) in the Covia docs.
- [Chats and sessions](./chats-and-sessions.md) for stopping a reply.
