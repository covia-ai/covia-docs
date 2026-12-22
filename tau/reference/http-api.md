---
title: HTTP API of Tau by Covia
sidebar_label: HTTP API
description: Tau embeds a Covia venue, so the Covia REST API under /api/v1/ works on 127.0.0.1:8085 with a login; examples invoke v/ops/tau/info and list jobs.
sidebar_position: 6
---

# HTTP API of Tau by Covia

Tau by Covia embeds a complete Covia venue, so the [Covia REST API](/docs/user-guide/api/) is available on your computer at `http://127.0.0.1:8085/api/v1/`. Everything that page documents (invoking operations, following jobs, reading values, listing operations) works against Tau, within what your credential allows.

## Before you start

- Tau is running. Check with the status route below.
- You have a login: either a login as you from **Make a login…** on **Settings → Access**, or the login Tau keeps in `~/.tau/tool-token.json` while **Keep a login as you for local tools** is ticked. Both are behind **Show advanced options…** on the Access page, which asks you to confirm a warning first.
- Named tokens do not work here: they are accepted at the MCP and A2A endpoints only. For a scoped credential, use the [MCP endpoint](./mcp.md).

:::warning
A login as you carries everything you can do. Anyone who holds it can read your secrets and act as you until it expires. Prefer a named token over MCP when a tool does not need your full authority.
:::

## Base URL and authentication

| Property | Value |
|---|---|
| Base URL | `http://127.0.0.1:8085/api/v1/` (the port is `venue.port`) |
| Header | `Authorization: Bearer <login>` |
| Content type | `application/json` |
| Open without a key | `GET /api/v1/status` only, among the routes under this base URL |

`tool-token.json` already holds the header, as `{"Authorization": "Bearer <jwt>"}`. To put it in a shell variable:

```bash
AUTH=$(python3 -c 'import json,os;print(json.load(open(os.path.expanduser("~/.tau/tool-token.json")))["Authorization"])')
```

On Windows (PowerShell):

```powershell
$AUTH = (Get-Content -Raw "$env:USERPROFILE\.tau\tool-token.json" | ConvertFrom-Json).Authorization
```

## Check the venue is up

```bash
curl -s http://127.0.0.1:8085/api/v1/status
```

Send it without an `Authorization` header. The answer gives the venue's name, its DID, its status, and counts of its assets, users, and operations.

## Examples

These follow the shapes in the [Covia REST API](/docs/user-guide/api/). Tau's own tests do not exercise these exact requests.

### Run v/ops/tau/info

`POST /api/v1/run` runs an operation and returns its result:

```bash
curl -s -X POST http://127.0.0.1:8085/api/v1/run \
  -H "Authorization: $AUTH" \
  -H "Content-Type: application/json" \
  -d '{"operation":"v/ops/tau/info","input":{}}'
```

The result carries `app`, `version`, `venue`, `did`, `skills`, `store`, `storeVersion`, `adapterVersions`, `pid`, and `started`.

### Invoke an operation as a job and follow it

`POST /api/v1/invoke` starts a job and returns its record. Add `?wait=30000` to wait up to 30 seconds for it to finish:

```bash
curl -s -X POST 'http://127.0.0.1:8085/api/v1/invoke?wait=30000' \
  -H "Authorization: $AUTH" \
  -H "Content-Type: application/json" \
  -d '{"operation":"v/ops/agent/request","input":{"agentId":"Tau","input":{"task":"Summarise what you can help me with in three lines."},"timeout":0}}'
```

Then poll the job by its `id`:

```bash
curl -s http://127.0.0.1:8085/api/v1/jobs/<job id> -H "Authorization: $AUTH"
```

A job is finished when its `status` is `COMPLETE`, `FAILED`, `CANCELLED`, or `REJECTED`. Do not submit the same request again to check on it.

### List jobs

Your own Job IDs:

```bash
curl -s http://127.0.0.1:8085/api/v1/jobs -H "Authorization: $AUTH"
```

The same list with details, through Tau's `v/ops/tau/jobs` (see [operations](./operations.md#jobs)):

```bash
curl -s -X POST http://127.0.0.1:8085/api/v1/run \
  -H "Authorization: $AUTH" \
  -H "Content-Type: application/json" \
  -d '{"operation":"v/ops/tau/jobs","input":{"limit":20,"status":["FAILED"]}}'
```

Read-only operations, such as reading data, leave no job, so they do not appear in either list.

## Other routes

The venue also serves a web dashboard (**Settings → General → Open dashboard** opens it in your browser) and the documentation routes Covia lists, such as `/openapi` and `/swagger`. It serves your agents over A2A too: see [MCP endpoint](./mcp.md#a2a).

## If it goes wrong

| Symptom | Cause |
|---|---|
| Connection refused | Tau is not running, or `venue.port` is not 8085. |
| A named token's key is refused | Named tokens work at the MCP and A2A endpoints only. Use a login. |
| The login from `tool-token.json` is refused | The file is refreshed hourly and removed when Tau quits. Read it again, or check **Keep a login as you for local tools** (under **Show advanced options…**) is ticked. |

See also [Troubleshooting](../help/troubleshooting.md).

## Related

- [MCP endpoint](./mcp.md)
- [Operations](./operations.md)
- [File locations](./file-locations.md)
