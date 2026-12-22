---
title: Tau by Covia documentation
description: Start here for Tau by Covia, the desktop app that runs your own agent on your computer inside a Covia venue it embeds.
sidebar_position: 0
slug: /
---

# Tau by Covia documentation

Tau by Covia is a desktop app that runs your own agent on your computer, as a permissioned local hub for the tools and agents you work with. Tau embeds a complete Covia [venue](/docs/overview/venues), which it shows as your **Home**. It keeps your conversations, memory, skills, and keys in an encrypted store in your home folder, and your agent acts under an identity made from a recovery phrase that only you hold.

What the hub holds to:

- **Each key is bound to its platform's address.** A token you connect for GitHub, Slack, or another platform is granted to your assistant only at that platform's address, so it cannot be sent anywhere else.
- **MCP tools that make changes start switched off.** When you add an MCP server, its tools that only read start on; the ones that change or delete things stay off until you switch them on.
- **Coding agents get scoped, expiring tokens.** Claude Code, Codex, Cursor, and other MCP clients connect with a named token that carries only the access you choose and expires after the lifetime you pick.
- **The Inbox holds the risky steps.** For an agent on scoped permissions, an overwrite, a delete, replacing a stored key, or giving an agent permissions waits in your Inbox for your answer. For an overwrite or a delete in a place the card names, you can choose **Always allow**. Sends through a connected platform's token, and MCP tools you have switched on, run without asking.
- **You choose who does the powerful things.** Creating and revoking access tokens, making envoys, and answering approval requests each have a setting in **Settings → Access**. To begin with, a new token needs your yes.
- **You can see what left.** The Record's **Left this computer** filter lists every step that sent something away from this computer.

These pages are written for two readers: people who run Tau, and the coding agents those people work with. Every Tau command, path, setting, operation, and message here was checked against Tau's source code. Steps that happen in another program (an installer warning, a client's settings screen, Ollama or Tailscale commands) follow that program's own behaviour and are marked where they were not checked.

## Choose a path

**Run Tau yourself**

- Install it: [macOS](./get-started/macos.md), [Windows](./get-started/windows.md), [Linux](./get-started/linux.md), or [build from source](./get-started/from-source.md).
- Set it up and get a first reply: [First run](./get-started/first-run.md).
- Learn how it fits together: [Your agent](./concepts/your-agent.md), [Home and venue](./concepts/home-and-venue.md), [Security model](./concepts/security-model.md).

**Connect a coding agent or another MCP client**

- [Claude Code](./guides/connect-claude-code.md), [Codex](./guides/connect-codex.md), [Cursor](./guides/connect-cursor.md), [Claude Desktop](./guides/connect-claude-desktop.md), or [any other MCP client](./guides/connect-other-mcp-clients.md).
- Then read [Build on Tau](./build-on-tau/index.md): rules for agents, an AGENTS.md block, a prompt pack, and a skill your coding agent can load.

**Look something up**

- [config.json](./reference/config-json.md), [command line](./reference/cli.md), [environment](./reference/environment.md), [operations](./reference/operations.md), [MCP](./reference/mcp.md), [HTTP API](./reference/http-api.md), [file locations](./reference/file-locations.md), [keyboard shortcuts](./reference/keyboard-shortcuts.md).
- Something wrong? [Troubleshooting](./help/troubleshooting.md) is organised by the exact message Tau shows.

## For language models and coding agents

- [`/tau/llms.txt`](pathname:///tau/llms.txt) lists every Tau page with a one-line summary.
- [`/tau/llms-full.txt`](pathname:///tau/llms-full.txt) holds every Tau page in one Markdown file.
- Every page is also served as Markdown: add `.md` to its path, or use **Copy page as Markdown** at the foot of the page.

See [llms.txt and Markdown pages](./build-on-tau/llms-txt.md) for how to feed these to an agent.

## What these docs cover

These pages describe the launch build of Tau, version 1.0.0, which is not released yet (see the [changelog](./help/changelog.md)).

Where Tau does not do something yet, the page says so. For example, Tau has no screen for adding outside A2A agents yet, agents have no keys of their own, and individual jobs are not signed.

## Licence

Tau and the Covia runtime it embeds are open source under the Eclipse Public License 2.0 (EPL-2.0). The Covia SDKs are under the Apache License 2.0.
