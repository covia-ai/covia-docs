---
title: Connect another MCP client to Tau by Covia
sidebar_label: Connect another MCP client
description: Connect any MCP client to Tau, over HTTP with an Authorization Bearer header or over stdio with Tau's --mcp-stdio bridge, and test the key with curl.
sidebar_position: 5
---

# Connect another MCP client to Tau by Covia

Tau by Covia exposes one MCP endpoint, on your computer only, at `http://127.0.0.1:8085/mcp`. Any MCP client can use it in one of two ways:

- **HTTP**: the client sends each request to the endpoint with the header `Authorization: Bearer <key>`.
- **stdio**: the client runs Tau's bridge, `java -jar tau.jar --mcp-stdio`, which forwards messages to the endpoint.

Either way the client can use only the tools its named token carries, and its turns show in Tau under the token's name.

## Before you start

- Tau is running and open with your passphrase.
- You know Tau's port: `8085` unless you changed `venue.port` in `~/.tau/config.json`.
- You know whether your client takes an HTTP URL with headers, or launches a command.
- You have chosen the access:

| The client should | Preset |
|---|---|
| Read and list your workspace | **Read only** |
| Hand your assistant tasks and follow them | **Ask the assistant** |
| Read, follow, and post in [rooms](./rooms-with-outside-agents.md) | **Collaborate** |
| Do everything you can (avoid) | **Unrestricted** (only after **Show advanced options…**) |

The tools and permissions behind each preset are in [Token presets](../reference/token-presets.md). A custom token (Access set to **Custom…**) takes a list of operations, one per line, and a JSON list of permissions, each `{"with": a path, "can": an ability}`.

## Connect a tool (in the app)

1. Open **Vault → Access** (or **Settings → Access**, which opens the same page) and choose **Connect a tool…**.
2. Set **Tool** to **Another MCP client (HTTP)** or **Another MCP client (stdio)**. For HTTP, set **Format** to **JSON (most clients)** or **TOML (clients set up in a .toml file)**. The list also has **Antigravity** and **A2A agent**, described [below](#antigravity-and-a2a-agents).
3. Set **Access** (it starts on **Read only**) and **Expires in** (1 day, 7 days, 30 days, or 90 days; 30 days by default).
4. Check **Name**. Tau fills in `mcp-client` for HTTP and `mcp-stdio` for stdio (with `-2`, `-3` added if taken). Use lower-case letters, digits, and hyphens, up to 64; the client's turns show under this name.
5. Choose **OK**. Tau makes the token and shows a card at the top of the page with the settings and where they go: "Add this to the client's MCP settings" (JSON and stdio) or "Add this to the client's TOML settings file, then restart it" (TOML).
6. Choose **Copy** (Tau clears the clipboard after 60 seconds), add the settings to the client, then choose **Test connection** on the card.

With **Access** set to **Custom…**, the dialog shows **Tools** and **Permissions**: "Any tools, within the permissions you write; it starts from the preset you last chose." **Unrestricted** under **Access**, **Until revoked** under **Expires in**, and the logins appear only after you choose **Show advanced options…** on the Access page and confirm its warning.

The settings take one of the shapes below.

### HTTP shape

Most clients take an `mcpServers` object like this:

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

With **Format** set to **TOML (clients set up in a .toml file)**, the same settings come as a table:

```toml
[mcp_servers.tau]
url = "http://127.0.0.1:8085/mcp"
http_headers = { "Authorization" = "Bearer <key>" }
```

If your client asks for the pieces separately, they are:

| Setting | Value |
|---|---|
| Transport | HTTP (MCP's streamable HTTP; the endpoint answers JSON or an event stream) |
| URL | `http://127.0.0.1:8085/mcp` |
| Header | `Authorization: Bearer <key>` |

A named token is accepted at `/mcp` and at Tau's A2A endpoints, not at its other HTTP routes.

### stdio shape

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

**Connect a tool…** writes the Java and jar of the copy of Tau you are running. The paths per OS for an installed copy are in [Connect Claude Desktop](./connect-claude-desktop.md). From source, use Java 25 or later and your built `target/tau.jar`. If Tau is not running, the bridge can start it only when a passphrase is remembered and **Keep a login as you for local tools** (under **Show advanced options…**) is ticked, so open Tau first.

### Antigravity and A2A agents

With **Tool** set to **Antigravity**, the token is named `antigravity` and the card shows the JSON HTTP shape above: "Add this to ~/.gemini/config/mcp_config.json, then refresh under Plugins → Installed → MCP Servers".

With **Tool** set to **A2A agent**, the token is named `a2a-agent` and the card shows the settings for an A2A v1.0 client. They point at your assistant's own A2A endpoint:

```json
{
  "url": "http://127.0.0.1:8085/a2a/<your DID>/g/<Agent ID>",
  "agentCard": "http://127.0.0.1:8085/a2a/<your DID>/g/<Agent ID>/.well-known/agent-card.json",
  "headers": { "Authorization": "Bearer <key>" }
}
```

The token works there only for agents its permissions cover. **Read only** covers none. **Test connection** checks the key at the MCP endpoint.

## Check it worked

Test the key without the client. Put the key in an environment variable so it stays out of your shell history, then:

```bash
curl -s http://127.0.0.1:8085/mcp \
  -H "Authorization: Bearer $TAU_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

On Windows PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8085/mcp `
  -Headers @{ Authorization = "Bearer $env:TAU_KEY"; Accept = "application/json, text/event-stream" } `
  -ContentType "application/json" `
  -Body '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

| Result | Meaning |
|---|---|
| JSON with `result.tools` (possibly on a `data:` line) | The key works; these are the tools the client will see. |
| HTTP 401 or 403 | The key was refused: wrong, expired, or revoked. |
| Connection refused | Tau is not running, or the port is different. |

To call a tool the same way, send `"method":"tools/call"` with `"params":{"name":"<tool>","arguments":{...}}`. Operation paths and their MCP tool names are listed in [Operations](../reference/operations.md) and [MCP](../reference/mcp.md).

## Change the key, or revoke the token

Under **Connected tools** on the Access page, **New key** replaces the key (the old one stops at once), **Revoke** stops the token at once, and the eye button shows the key again after asking for your passphrase. A token listed as made by one of your agents has no **New key**.

## If it goes wrong

| What you see | What to do |
|---|---|
| HTTP 401 from `/mcp` | Make a new key, and check the header reads exactly `Authorization: Bearer <key>`. |
| A refusal from `/api/v1/...` with a named token | Expected: a named token works at the MCP and A2A endpoints only. Use the MCP endpoint, or see [HTTP API](../reference/http-api.md). |
| A browser page cannot call the endpoint | Tau allows browser pages only from this computer by default; see `venue.corsOrigins` in [config.json](../reference/config-json.md). |
| A tool call is refused | The token's preset does not include that operation or permission. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Connect this MCP client to Tau by Covia.
Endpoint: http://127.0.0.1:8085/mcp (or the port in venue.port of ~/.tau/config.json). Auth: header "Authorization: Bearer <key>" from a Tau named token.
1. Find where this client keeps its MCP server settings and add a server named "tau" in the HTTP shape (url + headers). If the client only launches commands, use Tau's stdio bridge instead: command = Tau's Java, args = ["-jar", <tau.jar>, "--mcp-stdio"], env TAU_MCP_TOKEN.
2. Put the literal placeholder PASTE-KEY-HERE where the key goes. I will paste the key from Tau's Vault → Access page myself. Never ask me for it, print it, or commit it.
3. Once I say the key is in, check it by POSTing {"jsonrpc":"2.0","id":1,"method":"tools/list"} to the endpoint with the header read from the environment variable TAU_KEY, and report how many tools came back.
Reference: https://docs.covia.ai/tau/guides/connect-other-mcp-clients
```
:::

## Related

- [MCP reference](../reference/mcp.md)
- [Permissions and tokens](../concepts/permissions-and-tokens.md)
- [From another computer](./from-another-computer.md)
