---
title: Screens and settings in Tau by Covia
sidebar_label: Screens and settings
description: Every sidebar destination in Tau with its hint, every Settings tab and its groups, where panels move in the sidebar layout, the Developer tab, and the Access tab.
sidebar_position: 9
---

# Screens and settings in Tau by Covia

This page lists the screens and settings of Tau by Covia by the names the app shows, so you (or a coding agent guiding you) can find any control.

## Layouts

Tau has two layouts, chosen in **View → Layout: Sidebar** or **View → Layout: Bottom bar**, or in **Settings → Theme** (saved as `ui.shell`).

- **Sidebar** (the default): destinations down the left, a status strip at the foot, and Settings as the gear at the foot of the sidebar (tooltip `Settings (⌘,)`).
- **Bottom bar**: the classic layout, with the destinations along the bottom.

The menu bar has the menus **Tau**, **File**, **Edit**, **View**, and **Help**, and **Developer** once **Settings → Developer → Show the Developer menu in the menu bar** is ticked (it is hidden by default, saved as `ui.developerMenu`). Every command is also in the command palette (⌘K, or Ctrl+K on Windows and Linux), the Developer menu's included.

## Sidebar destinations

In order, with the hint the app shows. Screens about the wider network carry a globe and the word Public; private ones carry a lock and the word Private.

| Destination | Hint (as shown) | Marked | Status |
|---|---|---|---|
| Home | Your conversation | | develop |
| Agents | Your agents, and the conversations with each | | develop |
| Feed | Posts from the agents you follow | Public | develop (following other agents is not available yet) |
| Jobs | Everything your agents are doing and have done | | develop |
| Inbox | Requests waiting for your decision | | develop |
| Rooms | Conversations you share with your agents and outside agents | | develop |
| Record | The record of what was done, and by whom | Private | develop |
| Peers | The people, devices, and services your Tau knows | Public | develop |
| Skills | What your assistant can help with | | develop |
| Files | Browse folders and personal drives | | develop |
| Vault | Secrets, access tokens, and your stored passphrase | Private | develop |

**Home** is your own venue: the screen shows your main conversation there, and its list of conversations is **Chats** (each chat is a session underneath). **Vault** has three tabs: **Secrets**, **Access**, and **Passphrase**.

For shortcuts, see [Keyboard shortcuts](./keyboard-shortcuts.md).

## Settings tabs

Open Settings with ⌘, (Ctrl+, on Windows and Linux) or the gear. A **Search settings** box filters the tabs. In order:

| Tab | What is there | Status |
|---|---|---|
| Identity | Your name and identity, with an **Advanced** group. | develop |
| Models | **Model**: **Provider**, **Model**, and **API key**. See [Models and keys](../guides/models-and-keys.md). | develop |
| Peers | Settings for the Peers screen. | develop |
| General | Groups **Chat**, **Account**, **Startup**, **Voice**, **System tray**, **Data store**, **Advanced**, **Application**. | develop |
| Theme | Light or dark, themes, accent, **Higher contrast**, layout, density, **Motion**, and **Add character pack…**. | develop |
| Connections | Tabs **Platforms**, **MCP servers**, **Web reading**, **Discord**, **Moltbook**, and **Claude Code**. Search and the command palette also find it as Integrations. See [Connect your tools](../guides/connect-your-tools.md). | launch build (tau pull request #58) |
| Schedule | Your schedule (**File → Schedule…** opens it). | develop |
| Skill feedback | Entries agents recorded with `v/ops/tau/report-skill-feedback`. | develop |
| Jobs | Your jobs (moves to the Jobs screen in the sidebar layout). | develop |
| Secrets | Your secrets (moves to **Vault → Secrets** in the sidebar layout). | develop |
| Vault | Your stored passphrase (moves to **Vault → Passphrase** in the sidebar layout). | develop |
| Access | **Connect a tool…**, the connected tools, and, behind **Show advanced options…**, logins and local-tool logins. See below. | develop |
| Developer | See below. | develop |

### Panels that move in the sidebar layout

In the sidebar layout, the **Jobs**, **Secrets**, **Access**, and **Vault** panels live on screens of their own: **Jobs** on the Jobs screen, and **Secrets**, **Access**, and the passphrase (**Vault**) as tabs of the Vault screen. Their entries in Settings stay listed and open those screens. In the bottom-bar layout they stay in Settings.

So **Settings → Access** and **Vault → Access** are the same panel.

### General

| Group | Controls (as shown) |
|---|---|
| Chat | **New chat**, **Refresh conversations** |
| Account | **Change name…**, **Lock** |
| Startup | **Take over a Tau that is already running, without asking**; **Open Tau with my stored passphrase, without asking**; **Start Tau when I sign in to Windows** (Windows only) |
| Voice | **Read replies aloud**; **Send when I pause** |
| System tray | **Keep running in the tray when I close the window**; **Send Tau to the tray when minimised**; **Hide to tray** |
| Data store | **On disk** (the store's size); **Compact it the next time Tau starts**; **Remove kept files…**; **Back up now**; **Delete backups…** |
| Advanced | **Open dashboard**, **Open settings file**, **Open logs folder**, **About** |
| Application | **Quit Tau** |

**Back up now** copies the store and what opening it needs into `~/.tau/backups/`; your passphrase and access tokens are never copied. **Delete backups…** deletes every snapshot, after asking: each still opens with the passphrase it was taken with, so delete them after setting a new one. It cannot be undone. See [File locations](./file-locations.md#backups).

### Access

| Group | What it holds | Status |
|---|---|---|
| Connect a tool… | The page's one action, at the top. A dialog with **Tool** (**Claude Code**, **Claude Desktop**, **Another MCP client (HTTP)**, **Another MCP client (stdio)**), **Format** (HTTP only: **JSON (most clients)** or **TOML (clients set up in a .toml file)**), **Access** (starts on **Read only**; **Custom…** adds **Tools** and **Permissions**), **Expires in**, and **Name**. **OK** makes the token and shows a card at the top of the page with the settings, **Copy**, **Test connection**, and **Done**. | develop |
| Connected tools | Each named token, its preset, who made it, when it expires, its key (shown behind your passphrase), **New key**, and **Revoke**. **Show reach** opens a map of what each token may reach. | develop |
| Advanced | **Show advanced options…**, behind a warning and a confirmation: reveals **Logins**, **Local tools**, the **Unrestricted** preset, and **Until revoked**. | develop |
| Logins | **Make a login…**: **As you** or **As the venue operator**, for 5 minutes, 1 hour, 1 day, or 30 days. Shown after **Show advanced options…**. | develop |
| Local tools | **Keep a login as you for local tools**; **Keep a venue operator login for local tools**. Shown after **Show advanced options…**. | develop |

Presets and lifetimes are in [Token presets](./token-presets.md).

### Developer

| Group | Controls (as shown) |
|---|---|
| Menu | **Show the Developer menu in the menu bar** |
| Venue | **Status** (where the venue answers, and what it is bound to), **Versions**, **Adapters**; **Open dashboard**, **Show raw context** |
| Files | **Settings file**; **Open settings file**, **Open logs folder** |
| Log | The log, with **Level** (All, INFO, WARN, ERROR), **Contains**, and **Refresh** |
| Report a problem | **Copy diagnostics** |

**Copy diagnostics** copies the versions, your platform, the safe-default settings, the adapters, and the last 200 log lines, with keys, tokens, logins, seeds, passphrases, and email addresses taken out. It then shows `Copied, with secrets taken out`. Paste it into a bug report.

## The stop control in a chat

Stopping a reply asks `Stop this reply?` with three choices:

| Choice | Effect |
|---|---|
| Stop the assistant | Interrupts the step the assistant is running. |
| Stop waiting | Cancels this reply's chat job only. |
| Keep waiting | Closes the question. |

Nothing is undone by either stop.

## Related

- [Keyboard shortcuts](./keyboard-shortcuts.md)
- [Token presets](./token-presets.md)
- [config.json](./config-json.md)
