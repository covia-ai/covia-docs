---
title: Connect Claude Code to Tau by Covia
sidebar_label: Connect Claude Code
description: Give Claude Code a named token for Tau's MCP endpoint, add it with one claude mcp add command, and check that it connects.
sidebar_position: 1
---

# Connect Claude Code to Tau by Covia

Tau by Covia runs an MCP endpoint on your computer at `http://127.0.0.1:8085/mcp`. When you connect Claude Code to it, Claude Code can use the Tau tools a named token carries: reading your workspace, handing your assistant tasks, or posting in rooms, depending on the access you choose. Claude Code's turns show in Tau under the token's name, so you can tell them apart from your own.

Nothing reaches the endpoint without a key. The endpoint listens on loopback only, so tools on other computers cannot reach it unless you set that up yourself (see [From another computer](./from-another-computer.md)).

## Before you start

- Tau is running, and open with your passphrase (not locked). A locked Tau still accepts named tokens, but you make them with Tau open.
- Claude Code is installed and `claude` runs in a terminal.
- You know Tau's port. It is `8085` unless you changed `venue.port` in `~/.tau/config.json` (see [config.json](../reference/config-json.md)).
- You have decided what Claude Code should be able to do. See [Choose the access](#choose-the-access) below.

## Choose the access

A named token carries one preset. Pick the narrowest one that does the job:

| You want Claude Code to | Preset | What the token can reach |
|---|---|---|
| Read and list what is in your workspace | **Read only** | `v/ops/covia/read` and `v/ops/covia/list`, reading under `w/` |
| Hand your assistant tasks and follow them | **Ask the assistant** | the above, plus `v/ops/agent/request`, `v/ops/job/status`, `v/ops/job/result` |
| Take part in [rooms](./rooms-with-outside-agents.md) with you and your agents | **Collaborate** | reading your workspace, plus `v/ops/room/read`, `v/ops/room/wait`, `v/ops/room/post` |
| Do everything you can | **Unrestricted** (only after **Show advanced options…**) | any operation, as you. Avoid it: anyone with the key acts as you in all but name |

Beside **Ask the assistant**, Tau shows: "The assistant can run commands on this computer through Claude Code, so whoever holds this key can ask it to." The token carries none of Claude Code's own tools, but your assistant can use them when asked. Choose **Read only** or **Collaborate** when Claude Code does not need to give your assistant work.

The full list of tools and permissions per preset is in [Token presets](../reference/token-presets.md).

## Connect a tool (in the app)

1. Open **Vault → Access** (or **Settings → Access**, which opens the same page) and choose **Connect a tool…**.
2. Set **Tool** to **Claude Code**.
3. Set **Access**. It starts on **Read only**.
4. Set **Expires in**: 1 day, 7 days, 30 days (the default), or 90 days.
5. Check **Name**. Tau fills in `claude-code` (or `claude-code-2`, `claude-code-3` if that name is taken). Use lower-case letters, digits, and hyphens; this is the name Claude Code's turns show under.
6. Choose **OK**. Tau makes the token and shows a card at the top of the page, **Made claude-code**, with: "Run this in a terminal, in the project you want it in. What it does is shown as claude-code. The settings carry its key: keep them out of shared files."
7. Choose **Copy**. The copied text is one command, with the key already in it. Tau clears the clipboard after 60 seconds.
8. In a terminal, change to the project you want Tau in and paste the command. It has this shape (with your port if it is not 8085):

   ```bash
   claude mcp add --transport http --scope local tau http://127.0.0.1:8085/mcp --header "Authorization: Bearer <key>"
   ```

9. Back in Tau, choose **Test connection** on the card. Tau lists the tools the key reaches at the MCP endpoint, as Claude Code will see them. Choose **Done** to hide the card.

`--scope local` keeps the server and its key in your own Claude Code settings (`~/.claude.json`) for this project only, never in the repository.

What **Test connection** can say:

| Message | Meaning |
|---|---|
| `Works: the key reaches N tools.` | The key is accepted. N is the number of tools the token carries. |
| `The venue didn't accept this key. It may have expired or been revoked: make a new key.` | The key was refused (HTTP 401 or 403). |
| `Couldn't reach the venue. Check Tau is open and not locked.` | Nothing answered at the address. |
| `The venue answered, but not as an MCP server should. The log has the details.` | Something answered, but not with an MCP tool list, or its whole answer did not come within ten seconds. Look in `~/.tau/logs/tau.log`. |

The test waits up to ten seconds for the venue's whole answer. An answer that starts and then stalls is not asked for a second time.

**Unrestricted** under **Access**, **Until revoked** under **Expires in**, and the logins appear only after you choose **Show advanced options…** on the Access page and confirm its warning: "These give a tool everything you can do: a login as you, a login as the venue operator, and the Unrestricted preset. Anyone with one can read your secrets and act as you. Show them?"

### Sharing the setup through `.mcp.json`

To share the server definition with a project without sharing a key, write a project `.mcp.json` that reads the key from an environment variable:

```json
{
  "mcpServers": {
    "tau": {
      "type": "http",
      "url": "http://127.0.0.1:8085/mcp",
      "headers": { "Authorization": "Bearer ${TAU_MCP_TOKEN}" }
    }
  }
}
```

Each person then sets `TAU_MCP_TOKEN` to their own key before starting Claude Code. Never commit a `.mcp.json` that holds a key.

Claude Code asks each person to approve a server from a project `.mcp.json` the first time they start it in that project. Until then, `claude mcp list` shows `tau` as `Pending approval`. If `TAU_MCP_TOKEN` is not set, it also warns `Missing environment variables: TAU_MCP_TOKEN`.

### Using a login as you instead (advanced)

A named token is the right choice for almost every case. If you want Claude Code to act as you, with everything you can do and its turns indistinguishable from yours, Tau can keep a login as you in `~/.tau/tool-token.json` while it runs. Choose **Show advanced options…** on the Access page, confirm the warning, and tick **Keep a login as you for local tools** under **Local tools**. The file holds a login valid for a day, renewed every hour, and removed when Tau quits. Then point Claude Code at it:

```json
{
  "mcpServers": {
    "tau": {
      "type": "http",
      "url": "http://127.0.0.1:8085/mcp",
      "headersHelper": "cat ~/.tau/tool-token.json"
    }
  }
}
```

Claude Code runs a `headersHelper` only in a folder you have trusted (the trust prompt when you first start Claude Code there). In a folder you have not trusted, the helper does not run and the connection fails with `Dynamic Client Registration rejected (HTTP 404)`.

On Windows the helper may run under `cmd.exe`, which has no `cat` and does not expand `~`. Use `powershell.exe -NoProfile -Command Get-Content -Raw C:/Users/<you>/.tau/tool-token.json` instead. Anyone who can read your files can use this login.

## Check it worked

1. Run:

   ```bash
   claude mcp list
   ```

   The `tau` entry shows as connected (`tau … ✔ Connected`).
2. Start Claude Code in the project and ask it to list Tau's tools. With **Read only**, it can call the workspace read and list tools. You can also check from any terminal with `curl`, without Claude Code:

   ```bash
   curl -s http://127.0.0.1:8085/mcp \
     -H "Authorization: Bearer $TAU_KEY" \
     -H "Content-Type: application/json" \
     -H "Accept: application/json, text/event-stream" \
     -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
   ```

   Set `TAU_KEY` in your shell first, so the key does not end up in your shell history. A working key returns a `result` with a `tools` list. A refused key returns HTTP 401.

## Change the key, or revoke the token

Every named token is listed under **Connected tools** on the Access page, with its preset, who made it, and when it expires. From there:

- The eye button (**Show the key**) asks for your passphrase, then shows the key until you hide it or leave the page.
- **New key**: makes a fresh key with its lifetime starting over. The old key, and work it started, stop at once. Run the `claude mcp add` command again with the new key (remove the old entry first).
- **Revoke**: after the confirmation "Its key stops working at once, on work it already started too.", the token stops working.

To remove the server from Claude Code, run `claude mcp remove tau --scope local` in the same project. (This is Claude Code's own command; check `claude mcp --help` if it differs.)

A token listed as made by one of your agents has no **New key**: the agent that made it renews it. You can still revoke it here.

You can also ask in chat. Your assistant can list your named tokens, and passes the rest on:

- **To make or renew one**, it asks Odin. Tau asks you to approve before anything is made. The key never appears in the chat: it is on the Access page, behind your passphrase.
- **To revoke one**, it asks Thor, who can do it without asking you first. A notice in your [Inbox](../concepts/inbox.md) says which token was revoked, by whom, and why.

Those are the starting choices. Change them on the Access page under **What agents may do**, with **Create access tokens** and **Revoke access tokens**.

## If it goes wrong

| What you see | What to do |
|---|---|
| `claude mcp list` shows `tau` as failed, and Tau's Test connection says the key was refused | The token expired or was revoked. Give it a **New key** or make a new token, and add the server again. |
| `Couldn't reach the venue. Check Tau is open and not locked.` | Start Tau. If you changed `venue.port`, use that port in the URL. |
| A failed OAuth client registration in Claude Code | The request reached Tau without a valid key, so Tau answered 401. With `headersHelper`, check the helper command prints the file; with a header, check the key. |
| Claude Code connects but a tool call is refused | The token's preset does not include that operation or permission. Connect the tool again with the access the job needs. |

More fixes are in [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into Claude Code after you have added the `tau` server:

```text
Tau by Covia is connected to you as the MCP server "tau" (http://127.0.0.1:8085/mcp).
1. Run `claude mcp list` and confirm "tau" is connected. If it is not, stop and tell me what it says.
2. List the tools the "tau" server offers and tell me which preset they suggest (Read only, Ask the assistant, or Collaborate).
3. If you have the workspace list tool, list the path "w/" and summarise what is there.
Never print, log, or write the Authorization header or the key anywhere, and never ask me for it. If a call is refused, tell me which operation was refused instead of trying another way round.
Reference: https://docs.covia.ai/tau/guides/connect-claude-code
```
:::

## Related

- [Permissions and tokens](../concepts/permissions-and-tokens.md): what a named token is and what it can do.
- [MCP reference](../reference/mcp.md): the endpoint, authentication, and tool names.
- [Rooms with outside agents](./rooms-with-outside-agents.md): use a Collaborate token to work with your agents in a room.
