---
title: FAQ for Tau by Covia
sidebar_label: FAQ
description: Short answers about Tau by Covia, covering accounts, telemetry, where your data is, models, offline use, cost, licence, approvals, undo, A2A, and more than one user.
sidebar_position: 2
---

# Frequently asked questions about Tau by Covia

Short answers about Tau by Covia, each with a link to the page that has the detail.

### Do I need an account? \{#account}

No. Setup asks for a passphrase, makes your identity from a recovery phrase that only you hold, and asks what to call you. Nothing is registered anywhere. See [First run](../get-started/first-run.md).

### Does it send telemetry? \{#telemetry}

No. Tau has no analytics. Once a day an installed release asks GitHub which version of Tau is the latest. The request says nothing about you, your computer, or your version, though GitHub sees your network address, as any site does. To turn it off, untick **Tell me when there's a new version of Tau** in **Settings → General**. Your data leaves your computer only through things you choose to use: the model provider you pick (it receives the context of each message), platforms, MCP servers, search providers, and other tools you connect, and the on-device voice model, which is downloaded only after you agree. See the [security model](../concepts/security-model.md).

### How do I know there is a new version? \{#new-version}

Tau leaves one notice in the [Inbox](../concepts/inbox.md), with a button that opens the release page. It downloads and installs nothing: you install the new version over the old one, and your data stays where it is.

### Where is my data? \{#where-is-my-data}

In a folder called `.tau` in your home folder (`~/.tau`; on Windows `%USERPROFILE%\.tau`), on every system. Conversations, memory, skills, saved keys, and tokens are in the encrypted store `venue.etch`. Logs, `config.json`, and the `files`, `code`, and `skills` folders are plain files. A passphrase you choose to store is kept in plain text in `unlock.passphrase`. Installing, upgrading, and uninstalling never touch this folder. See [File locations](../reference/file-locations.md).

### Which models can I use? \{#models}

Anthropic, OpenAI, Grok (xAI), Gemini (Google), DeepSeek, Mistral, and OpenRouter with your own key; local models through Ollama with no key; and the offline echo bot for trying the app. The default is Anthropic's Claude Sonnet 5.6. Choose in **Settings → Models**, and use **Test** before you rely on a key. See [Models and keys](../guides/models-and-keys.md).

### Does it work offline? \{#offline}

The app, your store, and your Home run on your computer, so Tau opens and works without a network. Replies need a model: a hosted provider needs the internet, while a local model through Ollama or the echo bot does not. Connections such as Discord, GitHub, or an MCP server need their services. See [Local models](../guides/local-models.md).

### Does it cost anything? \{#cost}

Tau is free and open source. If you use a hosted model, the provider bills you for that use under your own account with them. A local model or the echo bot costs nothing to run.

### What is the licence? \{#licence}

Tau and the Covia runtime it embeds are under the Eclipse Public License 2.0. The Covia SDKs are under Apache 2.0. The source is on GitHub; see [Build from source](../get-started/from-source.md).

### Can my agents approve their own requests? \{#approvals}

No. An agent raises a request and waits for the answer, and to begin with only you can give it. **Settings → Access** has a setting, **Answer approval requests**, that lets others answer some requests for you; even then, nobody can approve a request they made or had a hand in. Tau's own checks also wait in your Inbox: for an agent on scoped permissions, an overwrite, a delete, replacing a stored key, or giving an agent permissions asks you first (you can choose **Always allow** for an overwrite or a delete in a place the card names), and a private chat asks before it searches or opens a new site. Other tool calls do not stop for the Inbox: sends through a connected platform's token, and MCP tools once you switch them on, run without asking. Named tokens you give to outside tools carry only the access you choose. See [Inbox](../concepts/inbox.md) and [Permissions and tokens](../concepts/permissions-and-tokens.md).

### Can I undo something an agent did? \{#undo}

No. Undo and redo work on what you type in Tau's text boxes, and nothing an agent has done is reversed by them. Every job is recorded on this computer, in order, timestamped, and attributed, so you can see what was done and by whom ([Record and jobs](../concepts/record-and-jobs.md)). Stopping a reply stops further work and reverses nothing. Backups are copies of your store; restoring one is a manual file copy that brings back the whole store as it was ([Backups and recovery](../guides/backups-and-recovery.md)).

### Does it speak A2A? \{#a2a}

Yes, for agents that call yours. An outside A2A client can reach one of your agents at that agent's A2A address, with a named token: choose **A2A agent** in **Connect a tool…** (**Settings → Access**). Tau has no screen for adding an outside A2A agent yet; the `a2a` skill covers calling one, for an agent you allow to send to its address. Other agents can also connect over MCP, or as a remote agent through an envoy. See [A2A](../reference/mcp.md#a2a), [Other MCP clients](../guides/connect-other-mcp-clients.md), and [Remote agents](../guides/remote-agents.md).

### Can more than one person share one install? \{#multiple-users}

No. A Tau has one owner. Each person should run their own Tau under their own computer account, with their own data folder and recovery phrase. To run a second, independent Tau for yourself, start it with its own settings file and port ([Build from source](../get-started/from-source.md)).

### Are the installers signed? \{#signed}

Release installers are built to be signed: on macOS with a Developer ID and notarised by Apple, and on Windows both the `.msi` and `Tau.exe`. A build that is not signed, such as one you package from source, makes macOS and Windows warn the first time you open it. Every release also carries `SHA256SUMS.txt`, so you can check a download. The install pages say what to expect and how to check: [macOS](../get-started/macos.md), [Windows](../get-started/windows.md), [Linux](../get-started/linux.md).

### Is there a phone or tablet version? \{#mobile}

No. Tau is a desktop app for macOS, Windows, and Linux. To reach it from another device, see [From another computer](../guides/from-another-computer.md).
