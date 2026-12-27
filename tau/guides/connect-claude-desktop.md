---
title: Connect Claude Desktop to Tau by Covia
sidebar_label: Connect Claude Desktop
description: Connect Claude Desktop to Tau through Tau's own stdio bridge, java -jar tau.jar --mcp-stdio, with a named token's key in TAU_MCP_TOKEN.
sidebar_position: 4
---

# Connect Claude Desktop to Tau by Covia

Claude Desktop starts its local MCP servers as commands that talk over standard input and output. Tau by Covia ships a small bridge for this: `java -jar tau.jar --mcp-stdio`. Claude Desktop runs it, and the bridge forwards each MCP message to Tau's endpoint at `http://127.0.0.1:8085/mcp`. Claude Desktop can then use the Tau tools its key allows.

Closing Claude Desktop ends its bridge and leaves Tau running. The bridge never opens Tau's data store and never takes over a running Tau.

## Before you start

- Tau is running and open with your passphrase. Start Tau yourself before Claude Desktop; see [Starting the app from Claude Desktop](#starting-the-app-from-claude-desktop) for why.
- Claude Desktop is installed.
- You know where Tau's Java and `tau.jar` are (table below).
- You have chosen the access (below).

## Choose the access

| You want Claude Desktop to | Preset | What the token can reach |
|---|---|---|
| Read and list what is in your workspace | **Read only** | `v/ops/covia/read` and `v/ops/covia/list`, reading under `w/` |
| Hand your assistant tasks and follow them | **Ask the assistant** | the above, plus `v/ops/agent/request`, `v/ops/job/status`, `v/ops/job/result` |
| Take part in [rooms](./rooms-with-outside-agents.md) | **Collaborate** | reading your workspace, plus `v/ops/room/read`, `v/ops/room/wait`, `v/ops/room/post` |

Details: [Token presets](../reference/token-presets.md).

## Where the bundled Java and jar are

For an installed copy, use the Java bundled with Tau and its jar. An upgrade keeps these paths.

| OS | Java (`command`) | Jar |
|---|---|---|
| macOS | `/Applications/Tau.app/Contents/runtime/Contents/Home/bin/java` | `/Applications/Tau.app/Contents/app/tau.jar` |
| Windows | `C:\Program Files\Tau\runtime\bin\java.exe` (or the folder you chose at install) | `C:\Program Files\Tau\app\tau.jar` |
| Linux (`.deb`) | `/opt/tau/lib/runtime/bin/java` | `/opt/tau/lib/app/tau.jar` |
| Linux (AppImage) | no stable path inside the image | build `tau.jar` from source and point at that instead |

In JSON, Windows backslashes must be doubled (`C:\\Program Files\\Tau\\app\\tau.jar`), or use forward slashes.

## Where Claude Desktop keeps its settings

Open Claude Desktop and choose **Settings → Developer → Edit config**. That opens `claude_desktop_config.json`, which Claude Desktop keeps in:

| OS | File |
|---|---|
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |

These locations and menu names are Claude Desktop's own, not Tau's, and were not checked for this page; if they differ, follow Claude Desktop's documentation.

## Connect a tool (in the app)

1. Open **Vault → Access** (or **Settings → Access**, which opens the same page) and choose **Connect a tool…**.
2. Set **Tool** to **Claude Desktop**.
3. Set **Access** (it starts on **Read only**) and **Expires in** (1 day, 7 days, 30 days, or 90 days; 30 days by default).
4. Check **Name**. Tau fills in `claude-desktop` (or `claude-desktop-2`, `claude-desktop-3` if that name is taken). Claude Desktop's turns show under this name.
5. Choose **OK**. Tau makes the token and shows a card at the top of the page, **Made claude-desktop**, with: "Add this to claude_desktop_config.json (Settings → Developer → Edit config), then restart Claude Desktop. What it does is shown as claude-desktop. The settings carry its key: keep them out of shared files." The settings already hold the Java and jar of the copy of Tau you are running, and the key.
6. Choose **Copy** (Tau clears the clipboard after 60 seconds), merge the `tau` entry into `mcpServers` in `claude_desktop_config.json`, and restart Claude Desktop.
7. Choose **Test connection** on the card. `Works: the key reaches N tools.` means the key is accepted.

**Test connection** checks the key against Tau's HTTP endpoint. It does not run the Java command, so check Claude Desktop too (below).

**Until revoked** is offered under **Expires in** only after you choose **Show advanced options…** on the Access page and confirm its warning.

### The settings it writes

The settings have this shape (macOS paths shown; Tau writes the paths of the copy you are running):

```json
{
  "mcpServers": {
    "tau": {
      "command": "/Applications/Tau.app/Contents/runtime/Contents/Home/bin/java",
      "args": ["-jar", "/Applications/Tau.app/Contents/app/tau.jar", "--mcp-stdio"],
      "env": { "TAU_MCP_TOKEN": "<key>" }
    }
  }
}
```

The bridge sends the key in `TAU_MCP_TOKEN` (with or without a leading `Bearer `) instead of any login. A value with a space or a line break in it is ignored. Claude Desktop needs absolute paths for both `java` and the jar.

For a Tau with a non-default data folder, add the absolute path of its `config.json` after `--mcp-stdio`. The bridge reads only `venue.port` from it.

## Starting the app from Claude Desktop

If Tau is not running when Claude Desktop starts the bridge, the bridge tries to start Tau with `--unlock` and waits up to 30 seconds for it. Each check that Tau is up counts only a whole answer that comes within two seconds. Starting Tau works only when both are true:

- you have opened Tau once with **Store my passphrase in plaintext on this computer** ticked, so a passphrase is remembered, and
- **Keep a login as you for local tools** is ticked. It is under **Local tools** on the Access page, which shows only after you choose **Show advanced options…** and confirm its warning.

Tau keeps the **Keep a login as you for local tools** choice in its encrypted store and copies it to `prefs.properties` each time it starts and each time you change it, so the bridge can read it before Tau is open with your passphrase. This holds even with `TAU_MCP_TOKEN` set. Otherwise the bridge stops with `To start Tau automatically, unlock it once with 'Store my passphrase in plaintext on this computer' ticked and tick 'Keep a login as you for local tools' in Settings > Access.` The simplest course is to open Tau yourself first. A remembered passphrase is kept in plaintext in `~/.tau/unlock.passphrase`; see [Security model](../concepts/security-model.md) before you turn it on.

## Check it worked

1. In Claude Desktop, open **Settings → Developer**. `tau` is listed as running.
2. Start a chat and ask Claude to list the Tau tools it has.
3. To check the bridge from a terminal, run the same command Claude Desktop runs. It waits for MCP messages on standard input; press Ctrl+C to end it. If it exits at once, it prints the reason on standard error.

## Change the key, or revoke the token

Under **Connected tools** on the Access page, **New key** replaces the key (update `TAU_MCP_TOKEN` and restart Claude Desktop), **Revoke** stops the token at once, and the eye button shows the key again after asking for your passphrase. To disconnect, remove the `tau` entry and restart Claude Desktop.

## If it goes wrong

The bridge prints these on standard error, which Claude Desktop shows in its MCP logs:

| Message | What to do |
|---|---|
| `To start Tau automatically, unlock it once with 'Store my passphrase in plaintext on this computer' ticked and tick 'Keep a login as you for local tools' in Settings > Access.` | Open Tau yourself with your passphrase, then restart Claude Desktop. |
| `Tau could not start automatically. Open it to check the saved passphrase and see the logs.` | Start Tau by hand and read `~/.tau/logs/tau.log`. |
| `Tau is still starting. Reconnect the MCP client once it is ready.` | Wait for Tau to finish starting, then reconnect. |
| `Tau MCP connection failed. Unlock Tau, enable 'Keep a login as you for local tools' in Settings > Access, then reconnect the client.` | Check `TAU_MCP_TOKEN` holds a current key with no spaces (the message mentions the kept login either way). Without a key there, the bridge needs the kept login, which is under **Show advanced options…**. If the message ends with `Check the configuration path and venue port.`, the `config.json` path after `--mcp-stdio` or its `venue.port` is wrong. |
| `Usage: java -jar tau.jar --mcp-stdio [path/to/config.json]` | The `args` have an extra option. Only a config path may follow `--mcp-stdio`. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into a coding agent that can edit files on this computer:

```text
Help me connect Claude Desktop to Tau by Covia through Tau's stdio bridge.
1. Find Tau's bundled Java and tau.jar for this OS (macOS: /Applications/Tau.app/Contents/runtime/Contents/Home/bin/java and /Applications/Tau.app/Contents/app/tau.jar; Windows: C:\Program Files\Tau\runtime\bin\java.exe and C:\Program Files\Tau\app\tau.jar; Linux .deb: /opt/tau/lib/runtime/bin/java and /opt/tau/lib/app/tau.jar). Confirm both files exist.
2. Open claude_desktop_config.json (macOS: ~/Library/Application Support/Claude/, Windows: %APPDATA%\Claude\). Add or update only mcpServers.tau with "command" = the Java path and "args" = ["-jar", <jar path>, "--mcp-stdio"]. Keep every other server unchanged and keep the JSON valid.
3. Leave "env": { "TAU_MCP_TOKEN": "PASTE-KEY-HERE" } as a placeholder. I will paste the key myself from Tau's Vault → Access page. Never ask me for the key, and never print it.
4. Tell me to restart Claude Desktop.
Reference: https://docs.covia.ai/tau/guides/connect-claude-desktop
```
:::

## Related

- [Command line](../reference/cli.md): `--mcp-stdio` and its exit codes.
- [Environment](../reference/environment.md): `TAU_MCP_TOKEN`.
- [Connect another MCP client](./connect-other-mcp-clients.md): the stdio shape for other clients.
