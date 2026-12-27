---
title: Connect Codex to Tau by Covia
sidebar_label: Connect Codex
description: Give Codex a named token for Tau's MCP endpoint by adding an mcp_servers.tau table to ~/.codex/config.toml, then check it with codex mcp list.
sidebar_position: 2
---

# Connect Codex to Tau by Covia

Tau by Covia runs an MCP endpoint on your computer at `http://127.0.0.1:8085/mcp`. When you add it to Codex, Codex can use the Tau tools a named token carries: reading your workspace, handing your assistant tasks, or posting in rooms, depending on the access you choose. Codex's turns show in Tau under the token's name.

Codex reaches Tau over HTTP, with the key sent as a fixed `Authorization: Bearer` header. The endpoint listens on loopback only.

## Before you start

- Tau is running and open with your passphrase.
- Codex is installed, and you can edit `~/.codex/config.toml` (on Windows, `%USERPROFILE%\.codex\config.toml`).
- You know Tau's port: `8085` unless you changed `venue.port` in `~/.tau/config.json`.
- You have chosen the access (below).

## Choose the access

| You want Codex to | Preset | What the token can reach |
|---|---|---|
| Read and list what is in your workspace | **Read only** | `v/ops/covia/read` and `v/ops/covia/list`, reading under `w/` |
| Hand your assistant tasks and follow them | **Ask the assistant** | the above, plus `v/ops/agent/request`, `v/ops/job/status`, `v/ops/job/result` |
| Take part in [rooms](./rooms-with-outside-agents.md) | **Collaborate** | reading your workspace, plus `v/ops/room/read`, `v/ops/room/wait`, `v/ops/room/post` |
| Do everything you can | **Unrestricted** (only after **Show advanced options…**) | any operation, as you. Avoid it |

Beside **Ask the assistant**, Tau shows: "The assistant can run commands on this computer through Claude Code, so whoever holds this key can ask it to." Choose **Read only** or **Collaborate** when Codex does not need to give your assistant work. Details per preset: [Token presets](../reference/token-presets.md).

## Connect a tool (in the app)

In Tau, Codex uses **Another MCP client (HTTP)** with the TOML format, the one for clients set up in a `.toml` file.

1. Open **Vault → Access** (or **Settings → Access**, which opens the same page) and choose **Connect a tool…**.
2. Set **Tool** to **Another MCP client (HTTP)**.
3. Set **Format** to **TOML (clients set up in a .toml file)**.
4. Set **Access**. It starts on **Read only**.
5. Set **Expires in**: 1 day, 7 days, 30 days (the default), or 90 days.
6. Check **Name**. Tau fills in `mcp-client` (or `mcp-client-2` and so on if the name is taken). Change it to `codex` if you want Codex's turns to show under that name. Use lower-case letters, digits, and hyphens.
7. Choose **OK**. Tau makes the token and shows a card at the top of the page, `Made <name>`, with: "Add this to the client's TOML settings file, then restart it. What it does is shown as `<name>`. The settings carry its key: keep them out of shared files."
8. Choose **Copy** (Tau clears the clipboard after 60 seconds) and paste the table into `~/.codex/config.toml`. It has this shape:

   ```toml
   [mcp_servers.tau]
   url = "http://127.0.0.1:8085/mcp"
   http_headers = { "Authorization" = "Bearer <key>" }
   ```

9. Restart Codex.
10. Back in Tau, choose **Test connection** on the card. `Works: the key reaches N tools.` means the key is accepted.

**Unrestricted** under **Access**, **Until revoked** under **Expires in**, and the logins appear only after you choose **Show advanced options…** on the Access page and confirm its warning.

Keep the key in your own `~/.codex/config.toml`, never in a `.codex/config.toml` inside a repository you share.

To keep the key out of the file, Codex can read it from an environment variable instead. Replace the `http_headers` line with `bearer_token_env_var = "TAU_MCP_TOKEN"` and set `TAU_MCP_TOKEN` to the key before starting Codex. This follows Codex's own documentation; it was not tested with Tau.

## Check it worked

1. Run:

   ```bash
   codex mcp list
   ```

   `tau` is in the list of servers Codex has.
2. Ask Codex to list the `tau` server's tools.
3. To check the key without Codex, run this with the key in `TAU_KEY`:

   ```bash
   curl -s http://127.0.0.1:8085/mcp \
     -H "Authorization: Bearer $TAU_KEY" \
     -H "Content-Type: application/json" \
     -H "Accept: application/json, text/event-stream" \
     -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
   ```

   A working key returns a `result` with a `tools` list; a refused one returns HTTP 401.

## Change the key, or revoke the token

Under **Connected tools** on the Access page:

- **New key** gives the token a fresh key, its lifetime starting over. The old key stops at once: paste the new one into `config.toml` and restart Codex.
- **Revoke** stops the token at once, on work it already started too.
- The eye button (**Show the key**) asks for your passphrase, then shows the current key again.

To disconnect Codex, delete the `[mcp_servers.tau]` table and restart Codex. Revoke the token too if nothing else uses it.

## If it goes wrong

| What you see | What to do |
|---|---|
| `tau` is missing from `codex mcp list` | Check the table is in `~/.codex/config.toml` (not a project file Codex is not reading), and restart Codex. |
| Test connection says `The venue didn't accept this key. It may have expired or been revoked: make a new key.` | Give the token a **New key**, or connect Codex again, and update `config.toml`. |
| `Couldn't reach the venue. Check Tau is open and not locked.` | Start Tau, and check the port in `url`. |
| Codex connects but a tool call is refused | The preset does not include that operation. Connect Codex again with the access the job needs. |

The Codex table shape follows Codex's own MCP documentation. If your Codex version expects something different, its documentation for HTTP MCP servers is the reference; the URL and the `Authorization: Bearer` header stay the same. More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into Codex after you have added the table and restarted:

```text
Tau by Covia is configured for you as the MCP server "tau" (http://127.0.0.1:8085/mcp) in ~/.codex/config.toml.
1. Run `codex mcp list` and confirm "tau" is there. If not, check that ~/.codex/config.toml has a [mcp_servers.tau] table with url and http_headers, without printing the header value.
2. List the tools "tau" offers and tell me which Tau preset they suggest (Read only, Ask the assistant, or Collaborate).
3. If you have the workspace list tool, list "w/" and summarise it.
Never print, copy, or commit the Authorization value, and never ask me for the key. If a call is refused, report which operation was refused.
Reference: https://docs.covia.ai/tau/guides/connect-codex
```
:::

## Related

- [Permissions and tokens](../concepts/permissions-and-tokens.md)
- [MCP reference](../reference/mcp.md)
- [Connect another MCP client](./connect-other-mcp-clients.md)
