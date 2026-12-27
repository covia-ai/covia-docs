---
title: Connect your tools to Tau by Covia
sidebar_label: Connect your tools
description: Give your agent the tools you already use from Settings → Connections in Tau by Covia, with a platform token, a remote MCP server, a browser sign-in, or a web search key, and see what each connection lets it do.
sidebar_position: 0
---

# Connect your tools to Tau by Covia

**Settings → Connections** in Tau by Covia is where you give your agent the tools you already use: GitHub, Linear, Notion, Slack, and the other platforms Tau knows, remote MCP servers, and a web search provider. Each connection is tested when you make it, and each stored key can be used only with its own platform's address.

This page is about your agent reaching other services. To let another program, such as Claude Code, reach your Tau, see [Connect Claude Code](./connect-claude-code.md) and the other client guides.

## Open Connections

Open **Settings** (at the foot of the sidebar, or press **Cmd+,** on macOS and **Ctrl+,** elsewhere) and choose **Connections**. The command palette (**Cmd+K**, Ctrl+K) also finds it as **Settings: Connections**, or by its old name, Integrations.

The page has these tabs:

| Tab | For |
|---|---|
| **Platforms** | A card per platform: paste a token once, and your agent can work with it |
| **MCP servers** | Remote MCP servers, added with a token or by signing in, and a switch for each of their tools |
| **Web reading** | Sites your chats may open without asking, the search key in use, and the sites each chat was allowed |
| **Discord**, **Moltbook** | The settings for each of these |
| **Claude Code** | Whether your assistant can hand coding jobs to Claude Code, and what a job may use. See [Claude Code jobs](#claude-code-jobs) |

## Before you start

- Tau is open with your passphrase.
- Your assistant uses the safer (scoped) permissions. While any of your agents is **Unrestricted**, nothing can be connected. When it is your assistant, the Platforms tab shows **Use the safer permissions first** with a **Use the safer permissions** button, and **Connect…** stays off. An Unrestricted agent could send any stored key to any address, so Tau never lets the two exist together. See [Unrestricted and connections](#unrestricted-and-connections).
- An account at the platform, and the right to make a token there.

## Connect a platform

1. On **Platforms**, find the platform. Until something is connected, the tab opens with **Most used** (GitHub, Slack, Linear, Notion, Jira, and GitLab), then every group: Code, Issues and projects, Docs and knowledge, Mail and calendar, Chat and support, Monitoring and incidents, Deploy and cloud, Business, and Web search. **Search platforms** filters them.
2. Choose **Connect…** on its card. The **Connect `<Platform>` token** form opens.
3. Choose **Create a token at `<Platform>`** to open the platform's own page for making one (for Zendesk the link is **About Zendesk API tokens**). Under **Choose**, the form says which scopes to pick: the narrowest that let your agent read.
4. Paste the token. Platforms that live on a site of your own (Jira, Confluence, Zendesk, and Shopify) also ask for the **Site** (for example `yoursite.atlassian.net`) and, for Jira, Confluence, and Zendesk, your login **Email**. Tau checks the site belongs to the platform.
5. Read the line under the form: "Your assistant can do whatever this token allows. Pick read-only unless you want it to make changes."
6. Choose **OK**. Tau shows `Saving and testing <Platform>…`, stores the token encrypted on this computer, and tests it at once.

The card then shows a **Connected** chip and **Connected as `<account>`**, or **Check this** with the reason. A connected card also suggests a first request, such as **Try asking:** followed by two examples. Its actions are **Test**, **Replace token…**, and **Remove…**. Tau never shows a stored token again: **Replace token…** starts empty.

You can also connect from chat. Paste a key into a message and Tau stops it before it is sent, in a pop-up titled **Looks like a key**. For a token that one platform can use on its own, the choices include **Save as your `<Platform>` connection**, which does the steps above and shows the test's answer. Your message is not sent; it then names the stored secret instead of the key.

### What a connection lets your agent do

A connection gives your agent whatever the token allows at that platform, and nothing anywhere else:

- Tau keeps the token in your encrypted store and gives your assistant the right to use it **only in requests to that platform's address**, for example `api.github.com`. The key cannot be sent to any other address, including another connected platform.
- Your agent never sees the token itself. Its permissions list each connection in words, such as "Use the key GITHUB_TOKEN without seeing it, only with api.github.com", on its [Agent info](../concepts/agents.md#agent-info) page.
- Pick read-only scopes unless your agent should make changes. Some platforms (Asana, ClickUp) have no read-only token; the form says so.
- Requests your agent sends with a connected token, writes included, do not wait for you in the Inbox. The token's scopes are what limits them.
- If an agent stores a new key under a platform's name (such as `SLACK_BOT_TOKEN`), Tau asks you first in the Inbox, naming the platform it would connect.

### Test

**Test** on a card, or **Test connections** at the top of the tab for every connected platform, runs inside Tau, not through your agent. It makes one fixed read request to the platform's own address, follows no redirect, gives up when the whole answer does not come in time, and reports who the token belongs to and, where the platform says, what it can do and when it expires. A failure says what kind it was: the token was not accepted, it lacks a permission, the site is wrong, the platform was unreachable, or it redirected. Neither the token nor the platform's answer is shown or recorded.

For a platform on a site of your own (Jira, Confluence, Zendesk, and Shopify), the test goes only to the site you gave at **Connect**. If Tau has no site for the token, the test sends nothing and says "Tau doesn't know which `<Platform>` site this token is for." with "Use Replace token… and give your site."

### Remove

**Remove…** asks "Remove your `<Platform>` connection?" and explains: "Its token is deleted from this computer and your agent can no longer use `<Platform>`. The token itself still works at `<Platform>` until you revoke it there." Revoke it at the platform as well when you are done with it.

### Platforms and what to choose

| Platform | What the form asks | Choose |
|---|---|---|
| GitHub | Token | A fine-grained token for only the repositories you choose, with read-only access to Contents, Issues, Pull requests, and Metadata |
| GitLab | Token | The read_api scope; api only if your agent should make changes |
| Linear | API key | A personal API key with Read access only |
| Jira | Site, Email, API token | A classic API token; it acts with your own Jira permissions |
| Asana | Token | A personal access token (no read-only choice) |
| ClickUp | API token | Your personal API token (no read-only choice) |
| monday.com | API token | Your personal API token; it acts with your own board permissions |
| Airtable | Token | A personal access token with data.records:read and schema.bases:read, for only the bases you choose |
| Trello | API key, Token | An API key from a Power-Up you own, then a token for it with read access only |
| Notion | Token | An internal integration with Read content only, shared with just the pages it needs |
| Confluence | Site, Email, API token | A classic API token; it acts with your own Confluence permissions |
| Calendly | Token | A personal access token |
| Slack | Token | A bot token (xoxb-) with channels:read, channels:history and users:read; add chat:write only if your agent should post. A user token (xoxp-) sees what you see |
| Telegram | Bot token | The token BotFather gives you; the bot sees only chats it is added to |
| Twilio | Account SID, Auth token | These carry the whole account's access |
| SendGrid | API key | A restricted key with read-only access |
| Zendesk | Site, Email, API token | An API token you already have, which acts with your own agent role. Zendesk no longer lets anyone create one, and existing ones stop working on 30 April 2027. Tau can't use the OAuth tokens that replace them |
| Intercom | Access token | From a private app, with read permissions only unless your agent should reply |
| Sentry | Auth token | org:read, project:read and event:read only |
| PagerDuty | API key | A read-only REST API key |
| Datadog | API key, Application key | An application key limited to read scopes; the US1 site only |
| Cloudflare | API token | A custom user token with read permissions only |
| Vercel | Token | A token scoped to one team, with an expiry date |
| Stripe | Restricted key | A restricted key with Read access to what your agent needs; avoid your full secret key |
| HubSpot | Access token | A private app with read scopes only |
| Shopify | Shop, Access token | An Admin API token with read_orders, read_products, and read_customers only. One from a custom app made in your shop's admin keeps working. New apps are made in Shopify's Dev Dashboard, and their tokens last 24 hours, so you would replace yours each day |
| Tavily, Exa | API key | See [Web search](#web-search) |

**Gmail**, **Google Calendar**, and **Google Drive** sign in through Google's MCP servers instead: their cards say **Sign in…** and open the MCP servers tab ([Google Workspace](#google-workspace)). **Discord**'s card opens the Discord tab, which runs the bot.

## Add an MCP server

The **MCP servers** tab adds remote MCP servers and says which of their tools your agents may use. Its sections are **Your servers**, **Sign in**, and **With a token**.

### With a token

1. Choose **Add a server…**, or **Add…** beside a preset under **With a token**: GitHub, Linear, Hugging Face (token optional), Cloudflare, or Supabase. A preset fills in the address and links to the page for making its token.
2. In **Add an MCP server**, fill in **Name** (how your agents will know it), **Address** (the server's `https://` address), and **Token** if the server needs one.
3. Choose **OK**. Tau tests the server first and keeps nothing if the test fails. When it passes, the card shows **Working: N tools.**

The address must be `https://`. Plain `http://` is accepted only for a server on this computer, for testing your own, and your agents reach such a server only if your Home allows local addresses, which it does not by default. An address on your own network is refused.

**Paste a configuration…** takes the `mcpServers` JSON many apps use, lists what it found, and adds the remote servers you tick, each after the same test. A bearer token in an entry's `Authorization` header is stored as that server's secret. Local servers (an entry with a `command`) are listed as **Local** and not added: Tau never runs a program from a pasted configuration.

### Sign in

Under **Sign in**, Notion, Linear, Sentry, Atlassian, and Cloudflare connect with one click in your browser:

1. Choose **Sign in…** on the card.
2. A page from the provider opens in your browser. Choose your account, check what Tau asks for, and choose **Allow**. If Tau cannot open your browser, it shows the address with **Copy address**.
3. Tau finishes on its own and adds the provider's server.

If you cancel before Tau has kept the sign-in, nothing is kept. A cancelled first sign-in is also ended at the provider where it can be. Cancelling **Sign in again** leaves your earlier connection as it was.

Tau renews the sign-in by itself. If the provider stops accepting it, the card shows **Sign in again** and a notice arrives in your [Inbox](../concepts/inbox.md), with a **Sign in…** button that starts it from there. The notice goes once you are signed in again. A sign-in carried over from an older install also needs signing in again: Tau keeps none of its renewal details and sends nothing to the addresses it names. **Sign out…** ends the sign-in at the provider where it can, and removes its servers and tokens from this computer. Atlassian's card notes that your site admin may need to allow new apps first. Vercel's card says **Not yet**: use a Vercel token on the Platforms tab.

### Google Workspace

Gmail, Google Calendar, and Google Drive need a Google client of your own, because Google does not let apps register themselves. Google's personal setup makes one for just your account, with no review and no cost. The **Connect Google Workspace** page walks through it. You can go back to the other servers partway: Tau keeps what you pasted until you sign in, choose **Cancel**, or lock Tau.

1. **Open Google's personal setup** (**Open Google Cloud**) and sign in with the Google Account your agent should use.
2. **Choose a project**, or create one.
3. **Create a Desktop app client**.
4. **Copy the Client ID and Client Secret** into Tau. Tau checks their shape: a Client ID ends in `.apps.googleusercontent.com`, and a Client Secret usually starts `GOCSPX-`.
5. Tick the services under **Connect**: Gmail, Google Calendar, Google Drive.
6. Under **Your agent may**, keep **Read only (recommended)**, or choose **Also allow sending and changing**.
7. Choose **Sign in with Google** and allow it in your browser.

Your agent can do whatever you allow here, as you, in your Google Account. Sign in again to change the choice.

### Tool switches

Each server lists its tools, with the server's own descriptions ("Tool names and descriptions are the server's own words, not Tau's."), a chip, and a switch:

- **Only reads**: starts on.
- **Can make changes**: starts off; switch it on only if you want your agents to do that.
- **Not sure**: the server does not say, so it starts off.

The switches are yours: a later test never switches a tool on, and a tool that stops saying it only reads is switched off. A tool you switched off stays off, even when a refresh does not list it. They apply to all your agents. Once a tool that can make changes is on, your agents use it without waiting for you in the Inbox. Agents reach a server only through Tau, by the name you gave it, and never hold its token or address. **Remove…** deletes the server and its token from this computer; the token keeps working at the server until you revoke it there.

## Web search

Under **Web search** on the Platforms tab, connect **Tavily** or **Exa** with your own API key. Each search is billed to your account with that provider; Exa's **Test** is itself one search.

- Searches go through Tau, which sends the words to that provider's address only. No agent is given the key.
- With both connected, Tavily is used unless `searchProvider` in `config.json` names Exa.
- With neither, and no `searchUrl` in `config.json`, your agent says web search is not set up and points you here.

## Web reading

Your agents read public web pages through Tau, with no key and no connection. The **Web reading** tab shows how:

- **Trusted sites**: sites your chats can open without asking, even after using your private data. **Add site…** takes a site name only, such as `docs.python.org`, which covers its subdomains. Names that many unrelated sites share, such as `github.io` or `co.uk`, are refused: add the exact site instead. **Remove** asks first.
- **Web search**: which key searches use (Tavily, Exa, or **No search key**), with a button to its card on Platforms.
- **Sites allowed in chats**: the sites each chat was allowed from an Inbox card, until the chat is closed or Tau restarts, with the pages opened and the characters sent to each. **Forget** makes that chat ask again.

When a chat asks before reading, and why, is on [Private chats](../concepts/private-chats.md).

## Claude Code jobs

Your assistant can hand coding jobs to the Claude Code on this computer once you turn them on. On the **Claude Code** tab, **Review and turn on…** lists what a job can use before you agree, and **Turn off** stops every project, those in `config.json` included. Until you have used the switch, a project you declared yourself in `config.json` runs, and the tab says "On for the projects in config.json".

| Setting | What it does |
|---|---|
| **Spending limit** | A job stops once it has used this much, as Claude Code estimates it. It starts at US$5 |
| **Folder** | Jobs work in this folder. Anything outside it is refused unless **Other commands** is on |
| **Other commands** | Off, any command outside building, testing, editing files, and git is refused. With **Let Claude Code decide** ticked, Claude Code's own safety checks decide, and an allowed script can do anything you can |
| **Your GitHub sign-in** | Off to begin with. On, jobs can push and open pull requests as you |
| **Internet** | On to begin with, for web search and package installs |

## Unrestricted and connections

An agent with Unrestricted permissions may use every key you hold, at any address, so no connection could hold it back. Tau keeps the two apart, whichever comes first:

- While any of your agents is Unrestricted, or has permissions that let it use your keys at any address, nothing can be connected. **Use the safer permissions** on the Platforms or MCP servers tab switches your assistant back; the tab waits until the switch is written. If the switch is refused, the tab says "Couldn't switch to the safer permissions; see the chat." and the chat gives the reason.
- While anything is connected, no agent can be made Unrestricted. The New agent form shows the choice greyed out, and an agent's page shows **Unrestricted: Not available**, with the reason ("Not available while GitHub is connected, because an Unrestricted agent could send their keys anywhere. To use it, disconnect it in Connections first.") and an **Open Connections** button.

## What leaves this computer

A connection sends requests to that platform, server, or search provider when your agent uses it. The Record's **Left this computer** filter lists every such step by where it went. See [Record and jobs](../concepts/record-and-jobs.md) and [Private chats](../concepts/private-chats.md).

## Known limits

- Write access is whatever the token allows; there is no per-connection switch for write requests, and writes do not wait in the Inbox.
- Local (program) MCP servers are not supported.
- Servers that only let in clients they have reviewed (Vercel) cannot be signed in to yet.
- Google Workspace needs a Google client of your own.
- Datadog's test and skill use the US1 site.
- An MCP server's tool switches apply to all of your agents alike.

## Related

- [Connect Claude Code](./connect-claude-code.md) and the other connect guides: let a coding agent or MCP client use Tau.
- [Private chats](../concepts/private-chats.md): when your agent asks before reading the web or searching.
- [Agents](../concepts/agents.md): permissions and Agent info.
- [Inbox](../concepts/inbox.md): approval cards and sign-in notices.
- [Security model](../concepts/security-model.md).
