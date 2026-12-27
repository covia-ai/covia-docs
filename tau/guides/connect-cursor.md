---
title: Connect Cursor to Tau by Covia
sidebar_label: Connect Cursor
description: Give Cursor a named token for Tau's MCP endpoint by adding mcpServers.tau to ~/.cursor/mcp.json or a project's .cursor/mcp.json.
sidebar_position: 3
---

# Connect Cursor to Tau by Covia

Tau by Covia runs an MCP endpoint on your computer at `http://127.0.0.1:8085/mcp`. When you add it to Cursor, Cursor's agent can use the Tau tools a named token carries: reading your workspace, handing your assistant tasks, or posting in rooms. Cursor's turns show in Tau under the token's name.

Cursor reaches Tau over HTTP, with the key in a fixed `Authorization: Bearer` header. The endpoint listens on loopback only.

## Before you start

- Tau is running and open with your passphrase.
- Cursor is installed.
- You know Tau's port: `8085` unless you changed `venue.port` in `~/.tau/config.json`.
- You have chosen the access (below).

## Choose the access

| You want Cursor to | Preset | What the token can reach |
|---|---|---|
| Read and list what is in your workspace | **Read only** | `v/ops/covia/read` and `v/ops/covia/list`, reading under `w/` |
| Hand your assistant tasks and follow them | **Ask the assistant** | the above, plus `v/ops/agent/request`, `v/ops/job/status`, `v/ops/job/result` |
| Take part in [rooms](./rooms-with-outside-agents.md) | **Collaborate** | reading your workspace, plus `v/ops/room/read`, `v/ops/room/wait`, `v/ops/room/post` |
| Do everything you can | **Unrestricted** (only after **Show advanced options…**) | any operation, as you. Avoid it |

**Ask the assistant** carries the warning "The assistant can run commands on this computer through Claude Code, so whoever holds this key can ask it to." Details: [Token presets](../reference/token-presets.md).

## Where Cursor keeps the settings

| Scope | File |
|---|---|
| Every project (macOS, Linux) | `~/.cursor/mcp.json` |
| Every project (Windows) | `%USERPROFILE%\.cursor\mcp.json` |
| One project | `.cursor/mcp.json` in the project folder |

These locations are Cursor's own, not Tau's, and were not checked for this page; if they differ, follow Cursor's documentation.

A project file is easy to commit by mistake. If you use one, add it to `.gitignore`.

## Connect a tool (in the app)

In Tau, Cursor uses **Another MCP client (HTTP)** with the JSON format.

1. Open **Vault → Access** (or **Settings → Access**, which opens the same page) and choose **Connect a tool…**.
2. Set **Tool** to **Another MCP client (HTTP)**, and leave **Format** on **JSON (most clients)**.
3. Set **Access** (it starts on **Read only**) and **Expires in** (1 day, 7 days, 30 days, or 90 days; 30 days by default).
4. Check **Name**. Tau fills in `mcp-client` (or `mcp-client-2` and so on if the name is taken). Change it to `cursor` if you want Cursor's turns to show under that name. Use lower-case letters, digits, and hyphens.
5. Choose **OK**. Tau makes the token and shows a card at the top of the page, `Made <name>`, with: "Add this to the client's MCP settings. What it does is shown as `<name>`. The settings carry its key: keep them out of shared files."
6. Choose **Copy** (Tau clears the clipboard after 60 seconds) and merge the `tau` entry into the `mcpServers` object of `mcp.json`. If the file does not exist, paste the whole thing. It has this shape:

   ```json
   {
     "mcpServers": {
       "tau": {
         "url": "http://127.0.0.1:8085/mcp",
         "headers": { "Authorization": "Bearer <key>" }
       }
     }
   }
   ```

7. Choose **Test connection** on the card. `Works: the key reaches N tools.` means the key is accepted.

If the file already has other servers, add only the `"tau": {...}` entry inside the existing `mcpServers`.

**Unrestricted** under **Access**, **Until revoked** under **Expires in**, and the logins appear only after you choose **Show advanced options…** on the Access page and confirm its warning.

## Check it worked

1. Open Cursor's MCP settings. `tau` is listed and its tools are shown.
2. Ask Cursor's agent to list the `tau` tools.
3. To check the key on its own, with the key in `TAU_KEY`:

   ```bash
   curl -s http://127.0.0.1:8085/mcp \
     -H "Authorization: Bearer $TAU_KEY" \
     -H "Content-Type: application/json" \
     -H "Accept: application/json, text/event-stream" \
     -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
   ```

## Change the key, or revoke the token

Under **Connected tools** on the Access page, **New key** replaces the key (paste the new one into `mcp.json`), **Revoke** stops the token at once, and the eye button shows the key again after asking for your passphrase. To disconnect Cursor, remove the `tau` entry from `mcp.json`.

## If it goes wrong

| What you see | What to do |
|---|---|
| Cursor shows `tau` with an error, and Tau's test says `The venue didn't accept this key. It may have expired or been revoked: make a new key.` | Give the token a **New key** or connect Cursor again, and update `mcp.json`. |
| `Couldn't reach the venue. Check Tau is open and not locked.` | Start Tau; check the port in `url`. |
| Cursor does not list `tau` | Check the JSON is valid and the entry is inside `mcpServers`, then reload Cursor. |
| A tool call is refused | The preset does not include that operation. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into Cursor's agent after adding the server:

```text
Tau by Covia is configured as the MCP server "tau" (http://127.0.0.1:8085/mcp) in Cursor's mcp.json.
1. Confirm you can see the "tau" tools. If not, check mcp.json is valid JSON with a "tau" entry under "mcpServers", without printing the header value.
2. List the "tau" tools and tell me which Tau preset they suggest (Read only, Ask the assistant, or Collaborate).
3. If you have the workspace list tool, list "w/" and summarise it.
If mcp.json is inside this project, make sure it is in .gitignore. Never print, copy, or commit the key, and never ask me for it.
Reference: https://docs.covia.ai/tau/guides/connect-cursor
```
:::

## Related

- [Permissions and tokens](../concepts/permissions-and-tokens.md)
- [MCP reference](../reference/mcp.md)
- [Connect another MCP client](./connect-other-mcp-clients.md)
