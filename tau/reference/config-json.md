---
title: config.json in Tau by Covia
sidebar_label: config.json
description: Every key in Tau's config.json, with its type, default, and effect, plus the prefs.properties, file-roots.json, and trusted-sites.json files Tau keeps beside it.
sidebar_position: 1
---

# config.json in Tau by Covia

Tau by Covia reads one hand-edited settings file, `config.json`, at start-up. Every key is optional: an empty object `{}` is a complete configuration, and Tau supplies a working default for anything you leave out. Choices you make in the app (theme, startup, models) are kept elsewhere, so your file and its comments stay as you wrote them.

## Where the file is

| OS | Default path |
|---|---|
| macOS | `~/.tau/config.json` |
| Linux | `~/.tau/config.json` |
| Windows | `%USERPROFILE%\.tau\config.json` |

To open it from the app, choose **Settings → General → Open settings file** (also **Settings → Developer → Open settings file**, and **Developer → Open settings file** in the menu bar once the Developer menu is shown).

### The data folder follows the file

The folder that holds `config.json` is the data folder: the encrypted store (`venue.etch`), the identity files, logs, and the `files`, `code`, and `logs` roots all live beside it.

The only way to use another data folder is to pass the path to another config file as a positional argument:

```bash
java -jar tau.jar /path/to/other/config.json
```

Any argument that does not start with `--` is taken as the config path. No environment variable or system property chooses the data folder. If the file does not exist, Tau creates its folder and writes the commented default template shown below. See [cli](./cli.md) for the other arguments.

## Format and loading

- The file is JSON5: comments (`//` and `/* */`) and trailing commas are allowed.
- The top level must be an object. Anything else fails with `Configuration must be a JSON object`.
- If the file cannot be read or parsed, Tau shows a dialog reading `Could not load the configuration file`, then the path and the parser's message, and exits with code 66.
- Changes take effect on the next start. The `v/ops/tau/restart` operation also re-reads the file and restarts the venue inside the running app (see [operations](./operations.md)).
- Model API keys do not belong in this file. Enter them in **Settings → Models**, where they are stored encrypted. An `ANTHROPIC_API_KEY` in the environment reaches only the gods, and only while the venue's own store has no key; your assistant needs the key entered in **Settings → Models** (see [environment](./environment.md)).

## The default template

This is the file Tau writes when none exists, quoted exactly from the code (`AppConfig.DEFAULT_TEMPLATE`):

```json5
{
	// Tau configuration: edit and restart Tau to apply.
	// Every key is optional; delete this file to restore the defaults.
	// Your chosen name is kept in the venue store (not here).

	// Look and feel to start in: "dark" or "light". The mode and themes chosen
	// in the app (Settings → Theme) are remembered in prefs.properties and win over this.
	"theme": "dark",

	// If Tau wasn't closed cleanly (a crash, a power cut), its data
	// store is rebuilt on the next launch and the old file kept beside it.
	// Set false to be stopped instead, and restore a backup by hand.
	"repairStore": true,

	// The embedded Covia venue. Any Covia venue config key is accepted here
	// and replaces Tau's default for that key. Defaults: bound to
	// 127.0.0.1, encrypted persistent store at ~/.tau/venue.etch,
	// anonymous access disabled, users auto-created, MCP endpoint enabled,
	// plus confined files and code (writable) and logs (read-only) roots.
	// Claude Code projects go under "adapters": {"claudecode": {"projects":
	// {...}}} here; Tau's own source is one by default (docs/INTEGRATIONS.md).
	// Voice typing transcribes on this computer; "adapters": {"speech": {...}}
	// can choose another engine or model (docs/VOICE.md).
	"venue": {
		"name": "Tau",
		"port": 8085
		// Model API keys do NOT belong in this file. Enter them in the app
		// (Settings → Models): they are stored in the encrypted secret
		// stores on the venue. An ANTHROPIC_API_KEY exported before
		// launching reaches only the gods, and only while the venue's
		// own store has no key (docs/CONFIGURATION.md).
	},

	// The agent the chat window talks to. Created on first use at
	// <your DID>/g/<agentId>; the settings below are re-applied on startup.
	"chat": {
		"agentId": "Tau",
		"operation": "v/ops/llmagent/chat",
		// Model operation used for replies. The model chosen in the app
		// (Settings → Models) is kept in the venue store
		// and takes precedence over this key.
		// Use "v/test/ops/llm" for an offline echo bot.
		"llmOperation": "v/models/anthropic/claude-sonnet-5-6"
		// How the assistant should behave. Leave it out to use Tau's
		// default persona (a warm, private personal assistant):
		// ,"systemPrompt": "You are Tau, ..."
	}
}
```

The `docs/` files it mentions are in the Tau source repository. Where its comment says "users auto-created", the default in force is `venue.users.autoCreate: false`, described [below](#default-venue-settings).

## Top-level keys

| Key | Type | Default | Effect |
|---|---|---|---|
| `theme` | string, `"dark"` or `"light"` | `"dark"` | The mode Tau starts in. A choice made in **Settings → Theme** is saved as `ui.mode` in `prefs.properties` and wins over this key. |
| `repairStore` | boolean | `true` | What happens when the store was not closed cleanly (a crash or power cut). `true`: Tau rebuilds it into a fresh file on the next launch and keeps the old one beside it as `venue.etch.unclean-<yyyyMMdd-HHmmss>`. `false`: start-up stops with the message below. |
| `soak` | boolean | `false` | `true` makes every launch on this file record a soak (a long idle test run) under `soak/` in the data folder: a sample a minute, and every freeze, sleep, store repair, and logged error. `tau --soak-report <data folder>` reads it (see [cli](./cli.md)). Meant for a data folder and port kept for the soak, never your everyday one. |
| `venue` | object | Tau's defaults (see [venue](#venue)) | Configuration for the Covia venue Tau embeds. Merged over Tau's defaults. |
| `chat` | object | see [chat](#chat) | Which agent the chat window talks to, and how it is set up. |

With `"repairStore": false`, an unclean store stops start-up with:

```text
Tau's data store wasn't closed cleanly last time. Set "repairStore": true in config.json to have it repaired on launch, or restore a backup of venue.etch.
```

## venue

The `venue` object is passed to the Covia venue that Tau embeds, so any key the Covia venue understands is accepted (see [Venues](/docs/overview/venues)). Tau merges your object over its own defaults:

- Nested objects merge key by key, so leaving a key out keeps Tau's default for it.
- A scalar or a list you set replaces Tau's default.
- To switch a default off you must set it explicitly. For example, anonymous access stays off unless you set `"auth": {"public": {"enabled": true}}`.

### Default venue settings

The key spellings marked "Covia constant" are the values of Covia's `Config` and `Fields` constants that Tau's code uses. Each spelling was found as a string in a local Covia 0.13.0-SNAPSHOT build, the version Tau compiles against; that build may not be the exact one a given Tau release ships with.

| Key | Type | Tau's default | Effect | Spelling |
|---|---|---|---|---|
| `venue.name` | string | `"Tau"` | The venue's name. | Covia constant |
| `venue.hostname` | string | `"localhost"` | The host name the venue uses for itself. | Covia constant |
| `venue.port` | integer | `8085` | The HTTP port for the REST API, the MCP endpoint, and the dashboard. The `--mcp-stdio` bridge reads only this key. | Covia constant |
| `venue.bindAddress` | string | `"127.0.0.1"` | The address the venue listens on. Loopback only, so other computers cannot reach it. The venue also opens IPv6 loopback, `::1`. | Covia constant |
| `venue.store` | string | `<data folder>/venue.etch` | The encrypted store. | Covia constant |
| `venue.users.autoCreate` | boolean | `false` | Only you and the users you add can sign in. `true` creates a user on first sign-in, for local testing; Tau ignores it, with a warning in the log, when `venue.bindAddress` reaches beyond this computer. | Covia constant |
| `venue.auth.public.enabled` | boolean | `false` | Anonymous access is off: HTTP and MCP requests need a key. | Covia constant |
| `venue.corsOrigins` | string | `"loopback"` | Browser pages may call the venue only from this computer. See the note below. | Covia constant |
| `venue.maxToolIterations` | integer | `1000` | How many tool calls one turn may make before it is cut off (Covia's own default is 30). | Covia constant |
| `venue.logging` | object | `{"audit": true, "access": true}` | Writes `audit.log` (sign-ins, refusals, token issue, secret writes) and `access.log` (one line per HTTP request) under `logs/`. | Covia constant |
| `venue.file.roots` | object | `files` at `<data folder>/files`, `code` at `<data folder>/code`, `logs` at `<data folder>/logs` with `"readOnly": true` | Folders on this computer the venue's file tools may reach. `file-roots.json` is laid over this (see below). | Covia constant |
| `venue.mcp` | object | `{}` | Present, so the MCP endpoint at `/mcp` is on. | Covia constant |
| `venue.a2a` | object | `{}` | Present, so the A2A endpoints are on. Its `defaultChatOp`, which would answer messages sent to the venue itself, is unset. See [mcp](./mcp.md#a2a). | from Tau's code |
| `venue.adapters.speech` | object | `{"engine": "local", "local": {"fetchNatives": true}}` | Voice typing transcribes on this computer. | Covia constant (`adapters`) |
| `venue.adapters.token.keepRawTokens` | boolean | `true` | The venue keeps each named token's key sealed, so Settings can show it again. | Covia constant (`adapters`); `keepRawTokens` from Tau's code |
| `venue.adapters.claudecode.projects` | object | Tau adds a project `tau` at `<data folder>/code/tau` | Folders Claude Code may work in when your assistant hands it a task. A `tau` project of your own replaces the default. | Covia constant (`adapters`) |

### Browser origins

The `venue.corsOrigins` default of `"loopback"` lets web pages call the venue only from this computer, so a website cannot read the venue's open status route.

### Reading the web

Tau's web reading (the `v/ops/tau/fetch` and `v/ops/tau/search` operations, see [operations](./operations.md#vopstau-reading-the-web)) takes three optional keys under `venue.adapters.tauweb`. None is set by default.

| Key | Type | Default when unset | Effect |
|---|---|---|---|
| `venue.adapters.tauweb.trustedSites` | list of strings | none | Sites a chat may open without asking, even after it has used your private data. An entry without a port also covers its subdomains. A long or encoded address still asks. This is the list **Settings → Connections → Web reading** shows; changes made there are kept in [`trusted-sites.json`](#trusted-sitesjson), and this file is left as you wrote it. |
| `venue.adapters.tauweb.searchUrl` | string | none | The address a search is sent to when no search provider key is connected, with `{query}` where the words go. A value without `{query}` is ignored. |
| `venue.adapters.tauweb.searchProvider` | string, `"tavily"` or `"exa"` | Tavily, then Exa | The provider used first when you have connected keys for both. Search providers are connected with a key on the Connections screen (see [Connect your tools](../guides/connect-your-tools.md#web-search)). |

```json5
{
  "venue": {
    "adapters": {
      "tauweb": {
        "trustedSites": ["en.wikipedia.org", "docs.python.org"],
        "searchProvider": "exa"
      }
    }
  }
}
```

- With no provider key and no `searchUrl`, a search answers that web search is not set up.
- An entry that many unrelated sites share, such as `co.uk` or `github.io`, is dropped at start with a warning in the log. Add the exact site instead, such as `yourname.github.io`.
- The list is read when Tau starts. Changing the adapter's configuration while Tau runs does not change the trusted sites; only the Web reading tab does.

See [Connect your tools](../guides/connect-your-tools.md#web-reading) for the tab and [Private chats](../concepts/private-chats.md) for when a chat asks.

### Joining the P2P network \{#p2p}

Your Home stays off the P2P network unless you turn it on here. Once joined, other peers can learn your venue's key, name, and DID, and your Home may contact addresses it learns from them, so the starting points are not a limit on whom it contacts.

| Key | Type | Default | Effect |
|---|---|---|---|
| `venue.adapters.p2p.join` | boolean | `false` | Starts a P2P node with your venue's key. |
| `venue.adapters.p2p.peers` | list | none | Starting points. Each needs the node's `did:key` in `did` and its P2P `host:port` in `address`; a venue's web address is not enough. |
| `venue.adapters.p2p.port` | integer | unset | Unset, your Home only dials out. Set, even to `0` for any free port, it opens a separate plain TCP listener on **every** network interface, whatever `venue.bindAddress` says. |
| `venue.adapters.p2p.url` | string | unset | The address your node advertises to others. Needs `port`, and a publicly reachable host. |
| `venue.adapters.p2p.allowPrivateURL` | boolean | `false` | Set `true`, your Home may dial local addresses it learns from other peers, and may advertise a local `url`. Another peer can then point your Home at devices on your network, so leave it off unless you trust the network. |
| `venue.adapters.p2p.relay` | boolean | `true` | Once joined, your Home passes signed messages on for other peers over the connections it has. Set `false` to opt out. |

To connect two Homes on one local network, give one a `port`, and list it in the other's `peers` at its local address. You can also connect to one peer for this run with [**Connect…** on the Peers map](./screens-and-settings.md#connect-to-a-peer).

To leave, set `join` to `false` and restart Tau. Other peers may keep what they already learned. What the network shows is on [the Peers map](./screens-and-settings.md#peers-map).

### Covia keys left unset

| Key | Default when unset | Effect |
|---|---|---|
| `venue.adapters.langchain.ollamaUrl` | the `OLLAMA_BASE_URL` environment variable, then `http://localhost:11434` | Where Covia looks for Ollama. An operation's own `url` input wins over all three. |

### Examples

Run a second Tau beside the first, in its own data folder and on another port:

```json5
// /Users/me/tau-work/config.json, started with:
//   java -jar tau.jar /Users/me/tau-work/config.json
{
  "venue": { "port": 8086 }
}
```

Let Claude Code work in one more folder:

```json5
{
  "venue": {
    "adapters": {
      "claudecode": {
        "projects": {
          "notes": "/Users/me/notes"
        }
      }
    }
  }
}
```

Point Covia at an Ollama server on another port:

```json5
{
  "venue": {
    "adapters": { "langchain": { "ollamaUrl": "http://localhost:11500" } }
  }
}
```

## chat

| Key | Type | Default | Effect |
|---|---|---|---|
| `chat.agentId` | string | `"Tau"` | The id of the agent the chat window talks to. It is created on first use at `<your DID>/g/<agentId>`. Set it before starting if an existing assistant has another id. An assistant brought over from an older install keeps its id, `Brightside`, without this key. |
| `chat.operation` | string | `"v/ops/llmagent/chat"` | The agent's transition operation. |
| `chat.llmOperation` | string | `"v/models/anthropic/claude-sonnet-5-6"` | The model operation used for replies. A model chosen in **Settings → Models** is kept in the store and wins over this key. `"v/test/ops/llm"` is the offline echo bot. |
| `chat.systemPrompt` | string | unset | Replaces Tau's default persona. Leave it out to keep the default, a private assistant on your own computer that treats anyone but you as an outside party and asks you, through the Inbox when you are away, before sharing your private material or doing anything irreversible, outward-facing, or costly. |

These settings are applied again at every start.

## prefs.properties

Choices made in the app are saved in `prefs.properties` in the data folder. You do not need to edit it; delete a line to return to the default. The commands named below are in Search (⌘K or Ctrl+K), and in the **View** menu on macOS and Linux.

| Key | Values | Set from |
|---|---|---|
| `ui.mode` | `dark`, `light`, `system` | **Settings → Theme** |
| `ui.theme.dark` | a theme id | **Settings → Theme** |
| `ui.theme.light` | a theme id | **Settings → Theme** |
| `ui.accent` | `#RRGGBB` | **Settings → Theme** |
| `ui.higherContrast` | `true`, `false` | **Settings → Theme → Higher contrast** |
| `ui.shell` | `rail` (sidebar, the default), `classic` (bottom bar) | **Settings → Theme → Layout** |
| `ui.rail.collapsed` | `true`, `false` | the command **Sidebar: collapse or expand** |
| `ui.density` | `comfortable`, `compact` | **Settings → Theme → Density** |
| `ui.window.bounds` | `x,y,width,height` | the window |
| `ui.window.maximised` | `true`, `false` | the window |
| `ui.peers.examples` | `on`, `off` | **Peers → Show examples** |
| `ui.peers.services` | `on`, `off` | **Peers → Show services** |
| `updates.check` | `true` (the default), `false` | **Settings → General → Tell me when there's a new version of Tau** |
| `updates.lastCheck`, `updates.told` | written by Tau | when Tau last looked for a new version, and the version you have been told of |
| `ui.developerMenu` | `shown`, or absent (hidden) | **Settings → Developer → Show the Developer menu in the menu bar** (macOS and Linux) |
| `ui.homeSteps` | `shown`, or absent (hidden) | the command **Steps from Home: show or hide** |
| `ui.reveal.<name>` | which folding panels, such as the Jobs timeline, were left open | the panel |
| `ui.motion` | `full`, `reduced`, `off`, `system` | **Settings → Theme → Motion** |
| `startup.takeOver` | `true`, `false` | **Settings → General → Startup**, or **Always take over without asking** |
| `startup.unlock` | `true`, `false` | **Settings → General → Startup** |
| `startup.atSignIn` | `true`, `false` | **Settings → General → Startup** (Windows only) |
| `tray.keepOpen` | `true`, `false` | **Settings → General → System tray → Keep running in the tray when I close the window** |
| `toolToken.keep` | `true`, `false` | A copy of **Settings → Access → Keep a login as you for local tools**, which the store holds. Tau writes it at each start and each change so the `--mcp-stdio` bridge can read it before the store is open and start Tau when it is not running. |

Older installs also wrote `voice.readRepliesAloud`, `voice.sendAfterPauseSeconds`, and `tray.minimise`. Tau now keeps those choices in the encrypted store: at start it copies any such line into the store and removes it from the file.

## file-roots.json

Folders you add, change, or remove in the **Files** screen are saved in `file-roots.json` in the data folder, so `config.json` stays hand-edited. The file maps a root's name to its settings, and is laid over `venue.file.roots` root by root: a root named here replaces the configured root of that name, and a `null` removes even one of Tau's defaults. Changes apply to the running venue at once and at each start.

Root names are 1 to 64 letters, digits, dots, dashes, or underscores, starting with a letter or digit.

## trusted-sites.json

Sites you add or remove on **Settings → Connections → Web reading** are saved in `trusted-sites.json` in the data folder, so `config.json` stays hand-edited. The file holds two lists:

```json
{
  "added": ["docs.python.org"],
  "removed": ["en.wikipedia.org"]
}
```

The trusted sites in force are those in `venue.adapters.tauweb.trustedSites`, less the ones under `removed`, plus the ones under `added`. A change on the tab applies at once; a hand edit to `config.json` shows on the tab after the next start. If `trusted-sites.json` cannot be read, no site is trusted that run, so every site asks until the file is fixed or removed.

The tab accepts a site name only, such as `docs.python.org`: no `https://`, path, port, `*`, user name, or IP address. Only the owner's screen changes this list; no agent operation can.

## Related

- [Environment variables and system properties](./environment.md)
- [File locations](./file-locations.md)
- [Command-line flags](./cli.md)
