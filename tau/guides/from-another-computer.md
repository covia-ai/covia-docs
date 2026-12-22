---
title: Reach Tau by Covia from another computer
description: Let a tool or remote agent on another device reach Tau's MCP endpoint over HTTPS with tailscale serve, while Tau itself stays bound to loopback.
sidebar_position: 13
---

# Reach Tau by Covia from another computer

Tau by Covia listens only on this computer: its venue binds to the loopback address `127.0.0.1`, so nothing on your network can reach it. To let a tool or a remote agent on another device in, put Tailscale in front of it on this computer. Tailscale serves the venue over HTTPS to the devices your tailnet allows, and Tau's own binding stays as it is.

Every request still needs a key. A named token is accepted at the MCP and A2A endpoints (`/mcp` and `/a2a`) only.

## Before you start

- Tau is running on this computer, on port `8085` unless you changed `venue.port`.
- Tailscale is installed and signed in on this computer and on the other device, in the same tailnet.
- You have a named token for the tool (see [Connect another MCP client](./connect-other-mcp-clients.md)), or an envoy's token for a remote agent (see [Remote agents](./remote-agents.md)).

## Keep the venue on loopback

Do not change `venue.bindAddress` to `0.0.0.0` or a network address to make Tau reachable. The venue speaks plain HTTP. Bound to your network, every request, with its `Authorization: Bearer` key, would cross the network unencrypted, readable by anyone on the same Wi-Fi or path, and the key would let them act with that token's access. `tailscale serve` adds HTTPS and limits who can connect to your tailnet's devices.

## 1. Serve the venue over Tailscale

On the computer running Tau:

```bash
tailscale serve --bg http://127.0.0.1:8085
```

Use your port if it is not 8085. The first run may ask you to turn on HTTPS certificates for the tailnet; agree. Tailscale then serves the venue at `https://<this computer's tailnet name>/` and keeps doing so across restarts.

## 2. Point the tool at the tailnet address

On the other device, use the MCP address:

```text
https://<this computer's tailnet name>/mcp
```

with the header `Authorization: Bearer <key>`. For example, in the HTTP shape most clients take:

```json
{
  "mcpServers": {
    "tau": {
      "url": "https://<this computer's tailnet name>/mcp",
      "headers": { "Authorization": "Bearer <key>" }
    }
  }
}
```

The stdio bridge (`--mcp-stdio`) connects only to Tau on the same computer, so a client on another device must use this HTTP shape.

## What protects the venue here

- **The key.** Tau does not read Tailscale's identity headers, so it does not know which tailnet device or person sent a request. The key alone admits it. Give each tool its own named token with the narrowest preset, and revoke it when you are done.
- **Your tailnet's access rules.** They decide which devices can reach this computer at all. Keep them as narrow as you can.
- **The audit log.** Each request leaves a line in `~/.tau/logs/access.log`, and sign-ins, refusals, token issue, and secret writes go to `~/.tau/logs/audit.log`.

A hosted agent, running in someone else's cloud, reaches a tailnet address only if its MCP calls leave from a device on your tailnet.

## Check it worked

On the other device, with the key in `TAU_KEY`:

```bash
curl -s https://<this computer's tailnet name>/mcp \
  -H "Authorization: Bearer $TAU_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

A `result` with a `tools` list means it works. On the computer running Tau, `tailscale serve status` shows what is being served. (Tailscale commands are Tailscale's own; check its documentation if they differ.)

## Stop serving

```bash
tailscale serve reset
```

Then revoke the tokens you made for other devices, under **Connected tools** on Tau's Access page.

## If it goes wrong

| What you see | Cause and fix |
|---|---|
| HTTP 401 | The key is wrong, expired, or revoked. Make a new key. |
| HTTP 502 or a Tailscale error page | Tailscale is serving, but Tau is not running or is on another port. Start Tau, or serve its actual port. |
| The address does not resolve | The other device is not on the tailnet, or your tailnet's rules block it. |
| A certificate error | HTTPS certificates are not turned on for the tailnet. Run `tailscale serve` again and accept, or turn them on in Tailscale's admin console. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into a coding agent on the computer running Tau:

```text
Make Tau by Covia reachable from my other devices over Tailscale, without changing Tau's own binding.
1. Check Tailscale is installed and signed in (`tailscale status`). If not, stop and tell me.
2. Read venue.port from ~/.tau/config.json (default 8085). Do not change venue.bindAddress.
3. Run `tailscale serve --bg http://127.0.0.1:<port>` and tell me if it asks to enable HTTPS certificates.
4. Run `tailscale serve status` and tell me the MCP address: https://<tailnet name>/mcp.
Never print or ask for any Tau key. Remind me to give each remote tool its own named token.
Reference: https://docs.covia.ai/tau/guides/from-another-computer
```
:::

## Related

- [Security model](../concepts/security-model.md): Tau's defaults and what they protect.
- [config.json](../reference/config-json.md): `venue.port` and `venue.bindAddress`.
- [Remote agents](./remote-agents.md): envoys for agents outside your Tau.
