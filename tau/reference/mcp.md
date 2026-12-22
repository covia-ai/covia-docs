---
title: MCP endpoint of Tau by Covia
sidebar_label: MCP endpoint
description: Tau's MCP endpoint at http://127.0.0.1:8085/mcp, the credentials it accepts and what each one sees, the stdio bridge, tool naming, the A2A endpoints, and a curl example.
sidebar_position: 5
---

# MCP endpoint of Tau by Covia

Tau by Covia serves the Model Context Protocol from the Covia venue it embeds. Any MCP client on your computer (Antigravity, Claude Code, Codex, Cursor, Claude Desktop, or your own) can connect to it with a key, and sees the operations that key allows as MCP tools.

## Endpoint

| Property | Value |
|---|---|
| URL | `http://127.0.0.1:8085/mcp` |
| Port | `8085`, set by `venue.port` in [config.json](./config-json.md#venue) |
| Bound to | `127.0.0.1` (and `::1`): this computer only |
| Transport | MCP Streamable HTTP: JSON-RPC 2.0 over `POST /mcp`, an optional event stream on `GET /mcp`, `DELETE /mcp` to end a session |
| Protocol version | `2025-06-18` |
| Anonymous access | Off. Every request needs `Authorization: Bearer <key>`. |
| Readiness | `GET http://127.0.0.1:8085/api/v1/status` answers without a key while the venue is up |

Tau must be running, and opened with your passphrase since it started: the venue comes up only then. **Lock** (⌘L or Ctrl+L) leaves the venue running but removes `tool-token.json`; you need to open Tau again to make or manage keys. To reach the endpoint from another computer, see [From another computer](../guides/from-another-computer.md).

## Credentials and what each one sees

| Credential | How you get it | Who its turns show as | What `tools/list` returns |
|---|---|---|---|
| Named token (MCP) | **Settings → Access → Connect a tool…** | The token's name, for example `claude-code` | Exactly the token's own tool list. Verified by Tau's tests: a **Collaborate** token lists `room_read`, `room_wait`, and `room_post`, and a post made with it records the token's name as `via` and you as `from`. |
| Login as you | **Settings → Access → Make a login…**, **As you** | You | Whatever Covia's MCP registry lists for you. Not verified for Tau. Covia's default groups appear to be `covia`, `grid`, `asset`, `secret`, `agent`, and `skills`, which would leave out the `tau_*`, `room_*`, and `moltbook_*` tools. |
| Venue operator login | **Make a login…**, **As the venue operator** | The venue | As for Login as you, in the venue's own namespace. Not verified. |
| `tool-token.json` | **Keep a login as you for local tools**, under **Show advanced options…** | You | As for Login as you. Not verified. |

A named token is accepted at `/mcp` and at the [A2A endpoints](#a2a). The REST API under `/api/v1/` refuses it; use a login there (see [HTTP API](./http-api.md)).

A named token's tools are fixed when it is made. The calls it makes act within its capabilities and your authority, so it can never do more than you can. For each preset's exact tools and capabilities, see [Token presets](./token-presets.md).

### Advanced options

**Make a login…** (as you or as the venue operator), the **Unrestricted** preset, **Until revoked**, and the **Local tools** checkboxes sit behind **Show advanced options…** on the Access page, with a warning and a confirmation.

## Tool naming

An operation's tool name comes from its definition. The ones you will meet most:

| Operation | Tool |
|---|---|
| `v/ops/covia/read`, `v/ops/covia/list`, `v/ops/covia/write` | `covia_read`, `covia_list`, `covia_write` |
| `v/ops/agent/request`, `v/ops/agent/chat` | `agent_request`, `agent_chat` |
| `v/ops/job/status`, `v/ops/job/result` | `job_status`, `job_result` |
| `v/ops/grid/run` | `grid_run` |
| `v/ops/room/<op>` | `room_<op>` |
| `v/ops/tau/<op>` | `tau_<op>` with hyphens turned into underscores |
| `v/ops/moltbook/<op>` | `moltbook_<op>` with hyphens turned into underscores |

The server name in every configuration **Connect a tool** generates is `tau`. Some clients prefix tool names with the server name (for example `mcp__tau__covia_read` in Claude Code).

## Try it with curl

These requests mirror what **Test connection** sends. Replace `<key>` with a named token's key from **Settings → Access**. Keep the key out of your shell history and shared files.

List the tools the key reaches:

```bash
curl -s http://127.0.0.1:8085/mcp \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

The answer is a JSON-RPC result whose `result.tools` lists each tool's `name`, `description`, and `inputSchema`. It may come as plain JSON or as one event-stream frame (`data: {...}`). Send `Accept: application/json` alone to get plain JSON.

Call a tool (here with a **Read only** token, which carries `covia_list`):

```bash
curl -s http://127.0.0.1:8085/mcp \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"covia_list","arguments":{"path":"w/"}}}'
```

A tool's own failure comes back as a result with `"isError": true`. A refused key gets HTTP `401` or `403`.

MCP clients normally open with `initialize` first. The venue accepts it, and its reply may carry an `Mcp-Session-Id` header to send on later requests:

```bash
curl -si http://127.0.0.1:8085/mcp \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":0,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```

Tau's own tests and **Test connection** call `tools/list` and `tools/call` without a session, as above.

## The stdio bridge

For clients that launch a command instead of speaking HTTP, Tau ships a bridge:

```bash
java -jar tau.jar --mcp-stdio [path/to/config.json]
```

It forwards MCP messages between standard input and output and the HTTP endpoint, reading only `venue.port` from the config. For its messages and exit codes, see [cli](./cli.md#--mcp-stdio).

| Credential the bridge sends | When |
|---|---|
| The key in `TAU_MCP_TOKEN` | The variable is set. This is what **Connect a tool** writes for Claude Desktop and **Another MCP client (stdio)**, so the client acts as that named token. |
| The login in `tool-token.json` | Otherwise. The client then acts as you. |

The configuration **Connect a tool** generates for a stdio client:

```json
{
  "mcpServers": {
    "tau": {
      "command": "<path to Tau's java>",
      "args": ["-jar", "<path to tau.jar>", "--mcp-stdio"],
      "env": { "TAU_MCP_TOKEN": "<key>" }
    }
  }
}
```

For the bundled Java and jar paths of installed copies, see [cli](./cli.md). When Tau is not running, the bridge starts it only if your passphrase is remembered and **Keep a login as you for local tools** is ticked; otherwise start Tau yourself first. See [cli](./cli.md#--mcp-stdio).

## Connect a tool

**Settings → Access → Connect a tool** (also **Vault → Access** in the sidebar layout) makes a named token for one client and shows its settings with the key in them.

| Tool | Token name | Where the settings go | Shape |
|---|---|---|---|
| Antigravity | `antigravity` | `~/.gemini/config/mcp_config.json`, then refresh under **Plugins → Installed → MCP Servers** | `mcpServers.tau` with `url` and `headers.Authorization` |
| Claude Code | `claude-code` | A terminal, in the project you want it in | `claude mcp add --transport http --scope local tau http://127.0.0.1:8085/mcp --header "Authorization: Bearer <key>"` |
| Claude Desktop | `claude-desktop` | `claude_desktop_config.json` (**Settings → Developer → Edit config**), then restart Claude Desktop | the stdio shape above |
| A2A agent | `a2a-agent` | The agent's A2A client settings | `url` (your assistant's A2A address), `agentCard`, and `headers.Authorization`: see [A2A](#a2a) |
| Another MCP client (HTTP), **Format** set to **JSON (most clients)** | `mcp-client` | The client's MCP settings | `mcpServers.tau` with `url` and `headers.Authorization` |
| Another MCP client (HTTP), **Format** set to **TOML (clients set up in a .toml file)** | `mcp-client` | The client's TOML settings file, then restart the client | `[mcp_servers.tau]` with `url` and `http_headers = { "Authorization" = "Bearer <key>" }` |
| Another MCP client (stdio) | `mcp-stdio` | The client's MCP settings | the stdio shape above |

For Cursor, choose the HTTP client with the JSON format and put the settings in `~/.cursor/mcp.json` (or `.cursor/mcp.json` in one project). For Codex, choose the TOML format and put them in `~/.codex/config.toml`; `codex mcp list` then shows `tau`.

**Access** starts on **Read only** and offers the scoped presets, and **Custom…** for tools and permissions you write yourself. **Unrestricted** joins them once the advanced options are shown. **Expires in** offers 1 day, 7 days, 30 days (the default), and 90 days. **Test connection** sends `tools/list` and gives up when the venue's whole answer has not come within ten seconds; a connection dropped before any answer is tried once more, and an answer that started and stalled is not asked for a second time. It reports one of:

| Result | Meaning |
|---|---|
| `Works: the key reaches N tools.` | The key is accepted and lists N tools. |
| `The venue didn't accept this key. It may have expired or been revoked: make a new key.` | HTTP 401 or 403, or a JSON-RPC error. |
| `Couldn't reach the venue. Check Tau is open and not locked.` | Nothing accepted the connection. |
| `The venue answered, but not as an MCP server should. The log has the details.` | Any other answer, including one that did not finish in time. |

For step-by-step setup per client, see [Connect Claude Code](../guides/connect-claude-code.md), [Connect Codex](../guides/connect-codex.md), [Connect Cursor](../guides/connect-cursor.md), [Connect Claude Desktop](../guides/connect-claude-desktop.md), and [Connect other MCP clients](../guides/connect-other-mcp-clients.md).

## A2A

Tau's venue also serves the A2A protocol (v1.0), so an agent that speaks A2A can message one of your agents directly.

| Address | What it is |
|---|---|
| `http://127.0.0.1:8085/a2a/<your DID>/g/<Agent ID>` | One of your agents: JSON-RPC over `POST`. |
| `http://127.0.0.1:8085/a2a/<your DID>/g/<Agent ID>/.well-known/agent-card.json` | That agent's Agent Card. |
| `http://127.0.0.1:8085/.well-known/agent-card.json` | The venue's own Agent Card. It answers without a key. |
| `http://127.0.0.1:8085/a2a` | The venue itself. Tau sets no agent to answer here, so a new message to it is refused. Use an agent's own address. |

Apart from the venue's own card, every request needs `Authorization: Bearer <key>`. A named token reaches the agents its capabilities cover: for example, an **Ask the assistant** token reaches the agent it was made for.

**Connect a tool** with **A2A agent** chosen gives you these settings, with your assistant's address in them:

```json
{
  "url": "http://127.0.0.1:8085/a2a/<your DID>/g/Tau",
  "agentCard": "http://127.0.0.1:8085/a2a/<your DID>/g/Tau/.well-known/agent-card.json",
  "headers": { "Authorization": "Bearer <key>" }
}
```

To give an outside agent an agent of its own to deal with, make it an envoy: see [Remote agents](../guides/remote-agents.md).

## Related

- [Token presets](./token-presets.md)
- [Operations](./operations.md)
- [HTTP API](./http-api.md)
- [Permissions and tokens](../concepts/permissions-and-tokens.md)
