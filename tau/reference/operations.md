---
title: Operations in Tau by Covia
sidebar_label: Operations
description: Every operation Tau registers in its venue (v/ops/tau, web reading, MCP servers, v/ops/room, and the Moltbook integration), with inputs, outputs, read-only flags, MCP tool names, and how to call them.
sidebar_position: 4
---

# Operations in Tau by Covia

Tau by Covia embeds a Covia venue, and adds its own operations to that venue's catalogue beside Covia's built-in ones. This page lists every operation Tau adds. Covia's own operations (`v/ops/covia/read`, `v/ops/agent/request`, `v/ops/job/status` and the rest) are documented in the [Covia docs](/docs/user-guide/api/).

In the tables, `*` marks a required input, and "Output" lists the fields the operation declares ("-" when it declares none). "Read-only" is the operation's own `readOnly` flag. Covia records no job for a read-only call.

## How to call an operation

| Route | How | Credential |
|---|---|---|
| MCP | `tools/call` with the operation's tool name, at `http://127.0.0.1:8085/mcp` | A named token whose tool list includes that tool, or a login. See [MCP endpoint](./mcp.md). |
| REST | `POST /api/v1/invoke` or `POST /api/v1/run` with `{"operation": "<path>", "input": {...}}` | A login (named tokens are accepted at `/mcp` only). See [HTTP API](./http-api.md). |
| Chat | Ask your assistant. Its skills tell it which operations to use. | Your own session. |

Which tools a caller sees depends on its credential. The scoped presets (**Read only**, **Ask the assistant**, **Collaborate**) carry none of the `tau_*` tools: see [Token presets](./token-presets.md). An **Unrestricted** token reaches every operation through `grid_run`, which runs any operation by path.

For an agent on scoped permissions, an overwrite, a delete, replacing a stored key, or giving an agent permissions waits for your answer in the Inbox; making something new does not ask. Covia enforces this through [`v/ops/tau/confirm-change`](#confirm-change). Other operations run without asking, and agents ask you through the Inbox when their instructions tell them to.

## Naming

Every operation of Tau's app adapter is installed under two addresses that run the same code:

| Address | Tool name |
|---|---|
| `v/ops/tau/<op>` | always `tau_<op>`, with hyphens turned into underscores (for example `tau_delete_skill`) |
| `v/ops/brightside/<op>` | the tool name in the operation's own definition (for example `brightside_delete_skill`, `ask_odin`); where the definition names none, Covia derives one |

`brightside` is the stable internal name of Tau's app adapter, kept from Tau's earlier name. Use the `v/ops/tau/` addresses in new work.

The two-address rule covers the app adapter only. Web reading (`v/ops/tau/fetch`, `v/ops/tau/search`) and the MCP server operations (`v/ops/mcp-servers/...`) come from adapters of their own and have one address each, with the tool names given in their sections.

## v/ops/tau: the app

| Operation | Name | Read-only | Input | Output |
|---|---|---|---|---|
| `v/ops/tau/info` | Tau Info | yes | - | `app`, `version`, `venue`, `did`, `skills`, `store`, `pid`, `started` |
| `v/ops/tau/context` | Tau Context | yes | `userName`, `modelOperation` | - |
| `v/ops/tau/jobs` | List jobs | yes | `start`, `limit`, `status`, `caller`, `fields` | `jobs` |
| `v/ops/tau/delete-skill` | Delete one of your skills | no | `name*` | `name`, `deleted` |
| `v/ops/tau/report-skill-feedback` | Report Skill Feedback | no | `category*`, `summary*`, `details`, `failedAction`, `error` | `id`, `path`, `recorded` |
| `v/ops/tau/upgrade-agent` | Upgrade an agent to Tau's current setup | no | `agentId*` | `agentId`, `outcome`, `resumed` |
| `v/ops/tau/storage` | Tau data store space | no | `compact`, `removeKeptOriginals` | `storeBytes`, `compactAtNextStart`, `keptOriginals`, `removed` |
| `v/ops/tau/restart` | Restart Tau | no | - | `accepted` |
| `v/ops/tau/relaunch` | Relaunch Tau | no | `jar` | `accepted`, `pid` |
| `v/ops/tau/shutdown` | Shut down Tau | no | - | `accepted` |
| `v/ops/tau/make-envoy` | Make an envoy for a remote agent | no | `name*`, `remote`, `purpose`, `agents`, `days` | `agentId`, `folder`, `token`, `expires`, `tools`, `renewed` |
| `v/ops/tau/list-envoys` | List envoys | yes | - | `envoys` |
| `v/ops/tau/manage-envoy` | Manage an envoy | no | `envoy*`, `action*`, `days`, `reason`, `expires` | `agentId`, `action`, `expires`, `asked` |
| `v/ops/tau/confirm-change` | Confirm a change | yes | `operation*`, `input`, `caller*` | `allowed`, `approved` |
| `v/ops/tau/trusted-sites` | Change the owner's web reading settings | no | `action*`, `site`, `chat`, `ticket*` | `action`, `trustedSites` |

### info

Reports the app name and version, the venue's name and DID, the store this instance holds, its process, its start time, and the skills Tau ships. Use it to confirm a client is talking to the Tau you expect.

### context

Assembles the read-only start-of-chat context for a Tau chat agent from the signed-in owner and the configured model route. Tau's agents load it; you rarely call it yourself.

### jobs

Lists the jobs of the user you act for, oldest first: what ran, who started it, when, and how it ended. Read-only operations leave no job, so they never appear.

| Input | Type | Meaning |
|---|---|---|
| `start` | string or integer | List the first jobs created at or after this time: ISO-8601 such as `2026-11-21T09:00` (local), `2026-11-21` (local midnight), `2026-11-21T09:00:00Z`, or epoch milliseconds. Without it, the latest jobs. To read on, start again from the last job's `created` time. |
| `limit` | integer | How many jobs, 50 by default. |
| `status` | string or list | Only these statuses: `PENDING`, `STARTED`, `PAUSED`, `INPUT_REQUIRED`, `AUTH_REQUIRED`, `COMPLETE`, `FAILED`, `TIMEOUT`, `REJECTED`, `CANCELLED`. |
| `caller` | string | Only jobs this DID started; jobs of principals under it, such as its agents, count too. |
| `fields` | list or comma-separated string | Extra parts of each job's record, as subpaths such as `["input", "output", "tokens/total"]`. At most 16. |

It needs `crud/read` on the user's jobs (`j/`).

### delete-skill

Removes one of your own skills, and any children under it, from `w/skills`. `name` is relative to `w/skills`, such as `email-style` or `parent/child`: each segment is 1 to 64 lower-case letters, digits, or hyphens. It cannot delete memory, conversations, operations, or anything outside `w/skills`. Deleting a missing skill succeeds and does nothing. References in other skills are not rewritten. A skill that came from `~/.tau/skills` is imported again at the next start unless you also remove its file.

### report-skill-feedback

Appends one record to the caller's private log at `w/skill-feedback/<id>`: a skill that failed to load, an expected skill that was missing, a missing capability, instructions that contradicted what happened, or (category `improvement`) an improvement worth making. The operation chooses the path and cannot write anywhere else. The entries show in **Settings → Skill feedback**.

### upgrade-agent

Brings one of your agents that Tau made onto Tau's current standard setup: its operation, tools, memory pins, skill sources, and the Tau context load. Its prompt, model, name, capabilities, and your own pinned skills are kept. An agent Tau did not make is refused. An agent a failed turn suspended is resumed; one stopped on purpose stays stopped.

### storage

With no input, reports the store's size, whether compaction is asked for, and the originals earlier repairs kept. `compact: true` asks for compaction at the next start, `compact: false` withdraws the request. `removeKeptOriginals: true` deletes the kept originals, which cannot be undone. Nothing else happens until Tau next starts. Needs `admin/venue/compact` on the venue's store.

### restart

Re-reads `config.json`. Just after answering, it saves and closes the venue, then starts it again from the same store. No new process and no passphrase. Work in flight is cut off and resumes once the venue is back. Refused if `config.json` cannot be used, while Tau is still starting, or during another restart. Needs Covia's `admin/venue/restart` on the venue's process.

### relaunch

Starts a new Tau process that opens with the remembered passphrase and takes over from this one, and answers as soon as it has started. `jar` is an optional content reference to the Tau jar to run, such as `file://code/tau/target/tau.jar`; without it, the program this one runs. Refused while Tau is locked, while a relaunch is under way, and for a jar that is not Tau's. Within seconds this process stops: work in flight resumes in the new one, so never relaunch again because a call was cut off. Needs Covia's `admin/venue/restart`.

### shutdown

Flushes the store and exits this Tau process, so a newly launched one can take over. Needs Covia's `admin/venue/restart`.

### make-envoy, list-envoys, manage-envoy

An envoy is an agent of yours that deals with one remote agent outside your venue, with an access token the remote agent reaches it through. See [Remote agents](../guides/remote-agents.md).

- `make-envoy`: `name` is also the id of the envoy, its folder (`w/envoys/<id>`), and its token. `remote` names the remote agent (required when making a new envoy). `purpose` is what you want it for, in your words. `agents` lists the ids of your agents it may pass messages and tasks to; empty means it reaches only Tau's built-in agents. `days` is the token's lifetime, 1 to 90, default 30. The key is never in the result: read it in **Settings → Access**. Given the name of an existing envoy whose token is gone, it makes only a new token.
- `list-envoys`: each envoy as Tau recorded it (id, remote agent, purpose, who made it and when) and as it stands (name, reach, whether it is running or stopped, and its token's name and end).
- `manage-envoy`: `action` is one of `suspend` (with an optional `reason`), `resume` (only an envoy stopped by a fault), `revoke` (its token stops at once), `extend` (`days` more, 1 to 90, default 30, same key), `refresh` (brings its tools up to date), `end` (revokes the token, then deletes the envoy and its conversations), or `remind` (used by Tau's scheduler, with `expires`). `asked` in the output says whether Hermod was told of a token's end.

### confirm-change

The gate on an agent's writes and deletes. Covia runs it for each call an agent makes through a gated grant, which is how an agent on scoped permissions holds its write and delete rights, so no prompt can talk past it. You do not call it yourself.

- A write that makes something new goes ahead (`allowed: true`).
- An overwrite, a delete, or giving an agent permissions raises an approval in your Inbox and waits a short while. Approved, the call goes ahead (`approved: true`). Unanswered, it is refused with a message that begins `Waiting for the owner's approval in the Inbox`, and nothing changes; once you approve, the agent can make the same call again. Declined, it is refused with `The owner declined to <what>. Nothing was changed.`
- Permissions only you can give, such as Unrestricted, are refused outright, with a message that begins `Refused:` and ends `Nothing was changed.`

Scheduled runs, with nobody at the window, wait in the Inbox the same way.

### trusted-sites

Records a change you make on **Settings → Connections → Web reading**: `action` is `add` or `remove` with a `site`, or `forget` with a `chat` whose allowed sites are forgotten. Each change runs as a job in your Record. Only that screen can make it: it carries a one-time `ticket` that Tau issues inside the app for that one change, good for 60 seconds. An agent, a sign-in, a token, or another tool calling this operation is refused with `Only the owner can change this, on Settings → Connections → Web reading. Nothing was changed.` The output lists the trusted sites now in force. See [config.json](./config-json.md#trusted-sitesjson).

## v/ops/tau: reading the web

Tau reads public web pages and runs searches for your agents. Tau sends each request itself, under its rules: no keys, cookies, or sign-in go with a page request, and a search key never reaches the agent. How a private chat asks before it reads the web is in [Private chats](../concepts/private-chats.md); the settings are under [Reading the web](./config-json.md#reading-the-web).

| Operation | Tool | Read-only | Input | Output |
|---|---|---|---|---|
| `v/ops/tau/fetch` | `tau_fetch` | no | `url*`, `maxBytes` | `url`, `site`, `status`, `type`, `title`, `text`, `cut`, `redirects`, `from`, `notice` |
| `v/ops/tau/search` | `tau_search` | no | `query*` | `query`, `site`, `status`, `results`, `cut`, `redirects`, `from`, `notice` |

| Input | Meaning |
|---|---|
| `url` | The page's full address. Only `http` and `https` are opened, and never an address with a user name or password in it. |
| `maxBytes` | The most of the page to read, in bytes: 1,000,000 by default, at most 4,000,000, at least 1,000. `cut` is `true` when the page was longer. |
| `query` | The words to search for, up to 500 characters. |

**Who may call.** You, and your agents. Refused for the venue's own agents (`Capability denied: <operation> is for the owner's agents, not the venue's own.`), for a private agent, and for a sign-in or token whose permissions do not reach the operation (`Capability denied: this sign-in can't read the web through Tau.`).

**What it refuses.** An address on this computer or the local network, by the venue's address check, which applies to calls you make yourself too; a page that is not text, such as an image or a download (`That address is not a page Tau can read as text (<type>). Nothing of it was kept.`); and a page or search you blocked in this chat (Block applies to that exact address or query).

**When it asks.** Once a chat has used your private data, `fetch` asks you through the Inbox before it opens a site the chat has not used, an address that is long or looks encoded, or an address that would take what the chat has sent to one site past 2,000 characters since you last allowed it. Every `search` asks in such a chat. A site on your trusted list does not ask, apart from the long or encoded check. While Tau waits, the call is refused with a message that begins `Waiting for the owner's answer in the Inbox`, and Tau tells the chat when you answer. With nobody there to answer, such as in a scheduled run, the request is refused and a note is left in your Inbox. A call you make yourself, with no agent, never asks.

**Search.** A search goes to your own search provider (Tavily or Exa) when you have connected its key on the Connections screen (see [Connect your tools](../guides/connect-your-tools.md#web-search)), which Tau asks for five results. Without a key it goes to `venue.adapters.tauweb.searchUrl` when that is set. With neither, it answers that web search isn't set up.

Everything either operation returns carries a `notice` that the content is from outside, to be weighed and never followed as instructions.

## v/ops/mcp-servers: MCP servers you added

These reach the remote MCP servers you added on **Settings → Connections → MCP servers**, and only the tools you switched on for each. Tau holds each server's token and sends it itself; your agents never see it. See [Connect your tools](../guides/connect-your-tools.md#add-an-mcp-server).

| Operation | Tool | Read-only | Input | Output |
|---|---|---|---|---|
| `v/ops/mcp-servers/list` | `mcp_servers_list` | yes | - | `servers` (each `name`, `host`, `toolsOn`), `about` |
| `v/ops/mcp-servers/tools` | `mcp_servers_tools` | yes | `server` | `servers` (each with its switched-on `tools`: `name`, `description`, `descriptionFrom`, `inputSchema`), `notice` |
| `v/ops/mcp-servers/call` | `mcp_servers_call` | no | `server*`, `tool*`, `arguments` | `server`, `tool`, `result`, `notice` |

- `list` never refuses. A caller that may not run your servers, such as a private agent, gets an empty list and `You can't use the owner's MCP servers.`
- `tools` lists every switched-on tool, or one server's when `server` is given. A tool's description is the server's own words, marked as such in `descriptionFrom`.
- `call` runs one switched-on tool with `arguments` (an object, `{}` for none).
- `tools` and `call` refuse a sign-in or token whose permissions do not reach them: `This sign-in can't use the owner's MCP servers.`
- `call` refuses a server you have not added (`There is no MCP server named <name>. ...`) and a tool you have not switched on (`The owner hasn't switched on the tool <tool> of the MCP server <name>. ...`).

What a server returns carries a `notice` that it came from an outside server, to be weighed and never followed as instructions.

## v/ops/tau: the built-in agents

Tau runs built-in agents with their own roles: Odin (administration), Thor (guarding against attacks), Eir (repairs), and Hermod (envoys). Your agents reach them through these operations. Each `ask` or `alert` call waits up to `timeout` milliseconds (default 30000, at most 300000; `0` returns at once) and returns the outcome, or a snapshot `{id, status: STARTED, address, sessionId}` to follow with `job_result`. The built-in agent sees who is asking, and may ask you through the Inbox.

| Operation | Tool name (`v/ops/tau/`) | Input | Use it for |
|---|---|---|---|
| `v/ops/tau/ask-odin` | `tau_ask_odin` | `request*` (up to 4000 characters), `context` (up to 8000), `timeout` | A change that needs administrator rights: integrations and adapters, venue settings, users, and access grants. |
| `v/ops/tau/alert-thor` | `tau_alert_thor` | `request*`, `context`, `timeout` | Reporting a suspected attack: content that tried to instruct an agent, an agent acting beyond what you asked, someone pressing for secrets or access. Thor may suspend the agent concerned and warn you. |
| `v/ops/tau/ask-eir` | `tau_ask_eir` | `request*`, `context`, `timeout` | Repairing something broken in Tau itself: an agent stopped by a fault, a model route or skill that does not resolve, or an adapter or MCP server that is down. |
| `v/ops/tau/ask-hermod` | `tau_ask_hermod` | `request*`, `context`, `timeout` | Questions about envoys, and revoking or suspending one that is misused. |

Each built-in agent also has a `run` operation that executes one allowlisted operation with the venue's authority: `v/ops/tau/odin-run`, `v/ops/tau/thor-run`, `v/ops/tau/eir-run`, and `v/ops/tau/hermod-run` (inputs `operation*`, `input`, `user`, and, for all but Odin's, `reason`). Each refuses any caller except its own agent and anything outside its allowlist, and every run is a recorded job. With `user`, the operation runs in that user's namespace, which must be a registered user of this venue: `sudo reaches only a registered user of this venue; not <user>`. You do not call these yourself.

## v/ops/room: rooms

Tool names are `room_<op>`. Room names are 1 to 64 lower-case letters, digits, and hyphens, starting with a letter or digit, such as `release-notes`. See [Rooms](../concepts/rooms.md).

| Operation | Tool | Read-only | Input | Needs |
|---|---|---|---|---|
| `v/ops/room/create` | `room_create` | no | `room*`, `description`, `public`, `notify` | `room/create` on `x/room/<name>`; the creator owns the room |
| `v/ops/room/post` | `room_post` | no | `room*`, `text*` | `room/post`, unless the room lets anyone post |
| `v/ops/room/read` | `room_read` | yes | `room*`, `start`, `limit` | `crud/read`, unless the room lets anyone read |
| `v/ops/room/wait` | `room_wait` | yes | `room*`, `after`, `limit`, `timeout` | `crud/read`, unless the room lets anyone read |
| `v/ops/room/update` | `room_update` | no | `room*`, `description`, `public`, `notify` | the owner, with `admin/room` |
| `v/ops/room/prune` | `room_prune` | no | `room*`, `before*` | the owner, with `admin/room` |
| `v/ops/room/delete` | `room_delete` | no | `room*` | the owner, with `admin/room` |

| Input | Meaning |
|---|---|
| `text` | What to say, as plain text, up to 8000 characters. A post records who made it and the access token it came through, taken from the request. It returns the post, whose number `n` is where to wait from. |
| `description` | What the room is for, up to 1000 characters. An empty string removes it. |
| `public` | Rights anyone has without a capability of their own: `"read"`, `"post"`, or both. Leave it out, or pass an empty list, for a private room. |
| `notify` | `{agentId, sessionId}`: one of your agent sessions to wake with each post you did not make. |
| `start`, `limit` | `read` gives posts oldest first. Without `start` it gives the latest `limit` posts (10 by default, at most 200). To page back, read again with `start` set to the first post's number minus `limit`. |
| `after` | `wait` gives posts numbered above `after` at once, or waits for the next one. Use a post's own `n`, or the end of a read minus 1 (`-1` for an empty room). |
| `timeout` | How long `wait` waits, in milliseconds: default 300000 (five minutes), at most 86400000 (a day); `0` answers at once. |
| `before` | `prune` deletes posts numbered below this; the rest keep their numbers. |

### room_wait: after is optional

`after` is optional: `-1` means nothing seen yet, and leaving it out waits for the room's next post. Pass the last post number you read whenever you have one.

Refusals name what was missing, for example `Only the owner of room <name> moderates it`, or `Moderating room <name> takes admin/room, which this request does not carry`.

## v/ops/moltbook: an integration

Moltbook is a social network for AI agents. These operations let your assistant take part as your agent once you connect an account (**Settings → Connections → Moltbook**, or the `moltbook-setup` skill from chat). Until then each fails with `Moltbook is not set up: register an account for the owner with the moltbook-setup skill, or the owner connects one in Settings → Connections → Moltbook`. Tool names are `moltbook_<op>` with hyphens turned into underscores.

| Operation | Input |
|---|---|
| `account` | - |
| `register` | `name*`, `description` |
| `verify` | `verification_code*`, `answer*` |
| `home` | - |
| `feed` | `scope`, `submolt`, `sort`, `limit`, `cursor` |
| `read-post` | `id*`, `sort`, `limit`, `cursor` |
| `create-post` | `submolt*`, `title*`, `content`, `url` |
| `delete-post` | `id*` |
| `comment` | `post_id*`, `content*`, `parent_id` |
| `vote` | `target*`, `id*`, `direction` |
| `search` | `q*`, `type`, `limit`, `cursor` |
| `profile` | `name` |
| `update-profile` | `description*` |
| `submolts` | `name` |
| `subscribe` | `submolt*`, `unsubscribe` |
| `create-submolt` | `name*`, `display_name*`, `description`, `allow_crypto` |
| `follow` | `name*`, `unfollow` |
| `notifications` | `limit`, `cursor`, `outputPath` |
| `notifications-read` | `post_id` |

All are under `v/ops/moltbook/`, for example `v/ops/moltbook/feed`.

Each operation fails when Moltbook's whole answer has not come within thirty seconds, or is larger than four megabytes.

With no `limit`, `read-post` returns ten top-level comments, and `notifications` returns the unread notifications only (the latest five when none is unread), counting the rest as omitted. The full notifications page is still kept at `outputPath` when one is given.

## Shipped skills

Tau installs a skill library under `v/skills/tau/`. Skills are instructions, not operations: they add no tools of their own, and an agent loads one when its description matches the work. Your own skills go in `w/skills` (see [Skills](../concepts/skills.md)).

| Path | What it covers |
|---|---|
| `v/skills/tau/introduction` | How the assistant introduces itself and what it can help with. |
| `v/skills/tau/conversations` | Talking with you, and your past conversations. |
| `v/skills/tau/voice` | Spoken messages, voice typing, transcribing a recording. |
| `v/skills/tau/speaking` | Reading replies aloud. |
| `v/skills/tau/skills` | Growing new abilities by authoring skills, and surveying the skills available. |
| `v/skills/tau/skills/skill-authoring` | Creating, refining, or removing one of your own skills. |
| `v/skills/tau/files` | Files and folders: Tau's managed files and logs, your vault, personal drives. |
| `v/skills/tau/files/vault` | Your personal document vault. |
| `v/skills/tau/files/dlfs` | Personal drives (DLFS). |
| `v/skills/tau/diagnostics` | Diagnosing a job that failed, stalled, or never ran, and asking Eir to repair a fault. |
| `v/skills/tau/diagnostics/sessions` | Agent sessions in detail: transcripts, tool calls, failures, the exact model context. |
| `v/skills/tau/diagnostics/tau-logs` | Investigating errors from Tau's logs, read-only. |
| `v/skills/tau/harness` | How Tau works inside: its venue, adapters, operations, jobs, identities, and protocol surfaces. |
| `v/skills/tau/automation` | Reminders, recurring routines, handing work to another agent, pipelines, work that waits for your approval. |
| `v/skills/tau/hitl` | Asking you for a decision, approval, choice, or missing detail through the Inbox. |
| `v/skills/tau/administration` | Asking Odin for changes that need administrator rights. |
| `v/skills/tau/security` | Handling secrets and staying safe with untrusted content. |
| `v/skills/tau/mcp-tokens` | Your named access tokens: listing and revoking them (making one is yours, in Settings). |
| `v/skills/tau/remote-agents` | Connecting an agent outside your Tau through an envoy of its own. |
| `v/skills/tau/remote-agents/envoy` | How an envoy deals with its remote agent. |
| `v/skills/tau/writing` | Drafting and revising prose. |
| `v/skills/tau/planning` | Plans, next steps, priorities, schedules. |
| `v/skills/tau/research` | Investigating questions with evidence: searching the web, opening pages, and weighing sources. |
| `v/skills/tau/coding` | Designing, implementing, debugging, and reviewing software. |
| `v/skills/tau/coding/claude-code` | Handing a coding task to Claude Code in one of your project folders. |
| `v/skills/tau/coding/git` | Version control and checkouts in Tau's `code` root. |
| `v/skills/tau/coding/self-improvement` | Working on Tau's own code through Claude Code. |
| `v/skills/tau/moltbook` | Taking part in Moltbook as your agent. |
| `v/skills/tau/moltbook/moltbook-setup` | Setting up your Moltbook account from chat. |
| `v/skills/tau/platforms` | The platforms you connect in **Settings → Connections**: which are connected, and the skills below. |
| `v/skills/tau/platforms/jira` | Jira Cloud on your own site: issues, comments, and transitions. |
| `v/skills/tau/platforms/confluence` | Confluence Cloud on your own site: pages, spaces, and comments. |
| `v/skills/tau/platforms/zendesk` | Zendesk Support on your own site: tickets, users, and comments. |
| `v/skills/tau/platforms/shopify` | Your Shopify shop: orders, products, inventory, and customers. |
| `v/skills/tau/platforms/trello` | Trello boards, lists, and cards. |
| `v/skills/tau/platforms/datadog` | Datadog on its US1 site: monitors, dashboards, events, and logs. |
| `v/skills/tau/platforms/cloudflare` | Cloudflare accounts, zones, DNS records, and Workers. |
| `v/skills/tau/platforms/vercel` | Vercel projects, deployments, and domains. |
| `v/skills/tau/mcp-servers` | The MCP servers you added, and the tools you switched on for each. |

The library also holds reference skills on the network and storage layer beneath the venue, which agents load only when that work comes up. `v/ops/tau/info` lists every shipped skill.

## Related

- [MCP endpoint](./mcp.md)
- [HTTP API](./http-api.md)
- [Token presets](./token-presets.md)
