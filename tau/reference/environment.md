---
title: Environment variables and system properties for Tau by Covia
sidebar_label: Environment variables and system properties
description: The environment variables and Java system properties Tau reads at run time, and the variables its packaging script reads at build time.
sidebar_position: 3
---

# Environment variables and system properties for Tau by Covia

Tau by Covia reads only a handful of environment variables and Java system properties. None of them chooses the data folder: that is set only by passing a config path on the command line (see [config.json](./config-json.md#the-data-folder-follows-the-file)).

## Environment variables (run time)

| Variable | Effect |
|---|---|
| `TAU_NO_TRAY` | `1` starts Tau without a system tray icon. Closing the window then quits. |
| `TAU_MCP_TOKEN` | A named token's key for the `--mcp-stdio` bridge, which then sends it instead of the login in `tool-token.json`. A leading `Bearer ` is accepted. A value with a space, carriage return, or line feed in it is ignored. **Connect a tool** writes this into the configuration of Claude Desktop and other stdio clients. |
| `TAU_CHARACTER_DIR` | Where Tau looks for its character. Release installers include it; a source build without one shows the τ glyph. The system property `tau.character.dir` wins over it. With neither set, Tau looks in `character/` in the data folder, then beside the installed app. |
| `ANTHROPIC_API_KEY` | Reaches only the gods (Odin and Tau's other built-in agents), and only while the venue's own store has no Anthropic key. Your assistant and your other agents read keys from your own store alone, so they still need the key entered in **Settings → Models**, which shows no key until you do. When your assistant has no Anthropic key and this variable is set, its failed reply says `ANTHROPIC_API_KEY in the environment reaches only Tau's own helpers. Add the key in Settings → Models for your assistant.` |
| `OLLAMA_BASE_URL` | Where to find Ollama when `venue.adapters.langchain.ollamaUrl` is not set. Default `http://localhost:11434`. Covia reads it to reach Ollama; Tau reads it too, to tell whether an Ollama model runs on this computer (a loopback address), as a [private agent](../concepts/private-chats.md#private-agents) needs. |
| `SystemRoot` | Windows only: where Tau finds PowerShell. |

The provider keys Tau stores from **Settings → Models** use these secret names. Covia reads a key from the environment only for the gods, and only when the venue's own store holds none of that name. Tau's template names `ANTHROPIC_API_KEY`, the key for the default model; the others are listed so you can recognise them.

| Provider (as shown) | Secret name |
|---|---|
| Anthropic | `ANTHROPIC_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| Grok (xAI) | `XAI_API_KEY` |
| Gemini (Google) | `GOOGLE_API_KEY` |
| DeepSeek | `DEEPSEEK_API_KEY` |
| Mistral | `MISTRAL_API_KEY` |
| OpenRouter | `OPENROUTER_API_KEY` |
| Ollama (local) | none |
| Echo bot (offline, no key) | none |

### Set an environment variable for one launch

| OS | Command |
|---|---|
| macOS, Linux | `TAU_NO_TRAY=1 java -jar tau.jar` |
| Windows (PowerShell) | `$env:TAU_NO_TRAY = "1"; java -jar tau.jar` |

For `TAU_MCP_TOKEN`, put the variable in the MCP client's own configuration (its `env` block), which is what **Connect a tool** generates. This example uses the paths of an installed macOS copy:

```json
{
  "mcpServers": {
    "tau": {
      "command": "/Applications/Tau.app/Contents/runtime/Contents/Home/bin/java",
      "args": ["-jar", "/Applications/Tau.app/Contents/app/tau.jar", "--mcp-stdio"],
      "env": { "TAU_MCP_TOKEN": "<named token key>" }
    }
  }
}
```

## Java system properties

Pass these with `-D` before `-jar`, for example `java -Dtau.motion=off -jar tau.jar`.

| Property | Values | Effect |
|---|---|---|
| `tau.motion` | `full`, `reduced`, `off` | How much the character moves. Wins over **Settings → Theme → Motion** (`ui.motion`) and the operating system's setting. |
| `tau.character.dir` | a folder path | Where Tau looks for its character. Wins over `TAU_CHARACTER_DIR`. |

Tau sets these itself; you do not need to:

| Property | Set by |
|---|---|
| `apple.laf.useScreenMenuBar`, `apple.awt.application.name` | Every start, so the macOS menu bar is named Tau. |
| `java.awt.headless` | `--self-test` and `--soak-report`. |
| `tau.home` | Not a user setting: a logging property Tau sets to the data folder so logs go to `<data folder>/logs/`. |

## Build time

The installer script `packaging/package.sh` in the Tau source reads:

| Variable | Effect |
|---|---|
| `TAU_APP_VERSION` | The installer version. Without it, the `pom.xml` version without `-SNAPSHOT`. |
| `TAU_MAC_SIGN_IDENTITY` | macOS: the signing identity for the app. |
| `TAU_MAC_KEYCHAIN` | macOS: the keychain that holds that identity. |
| `TAU_CHARACTER_PACK` | A folder holding another character pack to include. Without it, the pack in `character/` in the source. |
| `TAU_CODESIGN_TIMESTAMP` | macOS: `0` signs without a secure timestamp, for a trial build. |
| `JAVA_HOME` | The JDK whose tools build the bundled runtime and installer. |

The self-improvement scripts in the Tau source (`.claude/skills/improvement-loop/`) also read `TAU_HOME` for a data folder other than `~/.tau` and `MAIN_AGENT` for an assistant id other than `Tau`. The app itself reads neither.

## Related

- [Command-line flags](./cli.md)
- [config.json](./config-json.md)
- [File locations](./file-locations.md)
