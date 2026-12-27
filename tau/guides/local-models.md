---
title: Use a local model with Tau by Covia and Ollama
sidebar_label: Use a local model with Ollama
description: Run your agent on a model served by Ollama on your own computer, chosen in Settings → Models as "Ollama (local)", with no API key.
sidebar_position: 9
---

# Use a local model with Tau by Covia and Ollama

Tau by Covia can send your agent's model calls to Ollama running on your computer instead of a hosted provider. You need no API key, and while Ollama runs on this computer the conversation context your agent sends for each reply stays on it.

## Before you start

- Tau is installed and open with your passphrase.
- You have room on disk and enough memory for the model you choose; Ollama's model pages list what each needs.
- You pick a model that supports **tool calling**. Your agent works through tool calls (reading files, loading skills, using operations), so a model without them can chat but cannot do much else.

## 1. Install Ollama and pull a model

1. Install Ollama from [ollama.com](https://ollama.com) for your OS, and start it. It serves on `http://localhost:11434` by default.
2. Pull a model, for example:

   ```bash
   ollama pull qwen3:8b
   ```

   Use any model name from Ollama's library. The name you pull is the model id you give Tau.
3. Check it is installed:

   ```bash
   ollama list
   ```

## 2. Choose the model in Settings

1. Open **Settings → Models** (⌘, on macOS, Ctrl+, elsewhere, then **Models**).
2. In the **Model** group, set **Provider** to **Ollama (local)**. The **API key** field reads "No key needed for this provider".
3. Set **Model**. The list offers the models Ollama reports as installed. With none installed, or Ollama not running, it suggests `qwen3:8b` and shows how to get it: "If Ollama isn't running, start it; then run ollama pull qwen3:8b in a terminal.", with a **Get Ollama →** link. The field is editable ("Which model to use: pick one, or type the id of any model Ollama (local) serves"), so you can also type any model id exactly as `ollama list` shows it, such as `qwen3:8b` or `llama3.1:8b`.
4. Choose **Test**. Tau sends the model one short request. `Works: the model replied in N s.` means it answered.
5. Choose **Save**. The new model applies from your next message.

The `ollama` commands on this page are Ollama's own and were not checked for this page; Ollama's documentation lists the models it serves.

The composer's model chip shows "On this computer" for an Ollama model, where hosted models show "Your key".

## How the Ollama address is found

Tau has no setting for Ollama's address. The Covia runtime inside Tau resolves it in this order:

1. `venue.adapters.langchain.ollamaUrl` in `~/.tau/config.json`
2. the `OLLAMA_BASE_URL` environment variable, set before Tau starts
3. `http://localhost:11434`

To use Ollama on a non-default port, add this to `config.json` and restart Tau:

```json5
{
  "venue": {
    "adapters": {
      "langchain": { "ollamaUrl": "http://localhost:11500" }
    }
  }
}
```

This order is the Covia runtime's behaviour (its Ollama operation documents it), not something Tau's own code sets.

## What stays on your computer

- With Ollama at a `localhost` address, the context sent for each reply goes to Ollama on this computer, not to a provider. Your agent's own context tells it that model processing "uses the local Ollama (local) route".
- If you point `ollamaUrl` or `OLLAMA_BASE_URL` at another machine, the context goes there instead, over whatever connection that address uses. "On this computer" in the model chip does not check the address.
- Other things your agent does still reach the network when it uses them: web requests, connected services such as Discord, and any tool that calls out. Choosing a local model changes where model calls go, nothing else.

## Use a local model for one agent only

When you make a new agent (**+ Agent** on the Agents screen, or **New agent** in the File menu; on Windows, which has no menu bar, in the command palette, Ctrl+K), the **New agent** form has its own provider and model choice, with the same options. Pick **Ollama (local)** there to run that agent locally while your main assistant keeps another model.

## Check it worked

- **Test** in **Settings → Models** says `Works: the model replied in N s.`
- Send a message. The model chip under the composer shows the model's label or id and "On this computer".
- `ollama ps` in a terminal shows the model loaded while your agent replies.

## If it goes wrong

| What you see | Usual cause and fix |
|---|---|
| `The provider couldn't answer just now. Try again later.` or `The test call failed.` | Ollama is not running, or not at the address Tau resolves. Start Ollama; check `ollamaUrl` and `OLLAMA_BASE_URL`. |
| `Not working: the key or the model needs fixing.` | The model id is not one Ollama has. Run `ollama list` and type the id exactly, or `ollama pull` it. |
| `No answer from the model within N seconds; the provider may be busy or out of reach` | The model is still loading, or too large for this computer. Try again, or choose a smaller model. |
| A reply fails with `Ollama isn't running on this computer.` | Start Ollama, then send again. |
| A reply fails with `Ollama doesn't have <model> yet.` | Run `ollama pull <model>` as the message says, then send again. |
| The agent replies but never uses tools | The model does not support tool calling. Choose one that does. |
| Your installed model is not in the list | The list is what Ollama reports, so check Ollama is running. You can also type the id in the **Model** field. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Set up Ollama for Tau by Covia on this computer.
1. Check whether Ollama is installed (`ollama --version`) and running (`ollama list`). If not installed, tell me where to get it; do not install anything without asking.
2. Suggest one model that supports tool calling and fits this computer's memory, and run `ollama pull <model>` only after I agree.
3. Confirm `ollama list` shows it, then tell me to open Tau's Settings → Models, choose "Ollama (local)", type the model id exactly as listed, choose Test, then Save.
4. If Ollama listens anywhere other than http://localhost:11434, tell me the value to put in venue.adapters.langchain.ollamaUrl in ~/.tau/config.json.
Reference: https://docs.covia.ai/tau/guides/local-models
```
:::

## Related

- [Models and keys](./models-and-keys.md): every provider, keys, and the default model.
- [config.json](../reference/config-json.md): `venue.adapters` and `chat.llmOperation`.
- [Security model](../concepts/security-model.md): what leaves your computer and when.
