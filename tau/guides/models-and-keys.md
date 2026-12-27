---
title: Models and keys in Tau by Covia
sidebar_label: Models and keys
description: Choose the model your agent uses, store a provider's API key in Tau's encrypted vault, test it, and fall back to the offline echo bot.
sidebar_position: 10
---

# Models and keys in Tau by Covia

Your agent's replies come from a model you choose: a hosted provider with your own API key, a local model through Ollama, or the offline echo bot for trying Tau with no key at all. Tau by Covia keeps keys in the venue's encrypted secret stores, never in `config.json`.

When you use a hosted provider, each reply sends the context it needs to that provider. Choose with that in mind.

## Before you start

- Tau is installed and open with your passphrase.
- You have an API key from the provider you want, or you plan to use Ollama or the echo bot.

## Providers

Shown in **Settings → Models** in this order. When you switch provider, its first model is selected. For Ollama, that is one you have installed.

| Provider (as shown) | Key name | Models offered | Any model id? |
|---|---|---|---|
| Anthropic | `ANTHROPIC_API_KEY` | Claude Opus 5.5, Claude Sonnet 5.6, Claude Sonnet 5.5, Claude Fable 5.1, Claude Haiku 5.5, and the previous Claude Opus 5, Claude Sonnet 5, Claude Haiku 4.5 | no |
| OpenAI | `OPENAI_API_KEY` | GPT-5.6, GPT-5.4 mini | no |
| Grok (xAI) | `XAI_API_KEY` | Grok 4.3, Grok 4.5 | no |
| Gemini (Google) | `GOOGLE_API_KEY` | Gemini 3.6 Flash, Gemini 3.5 Flash | no |
| DeepSeek | `DEEPSEEK_API_KEY` | DeepSeek V4 Flash, DeepSeek V4 Pro | no |
| Mistral | `MISTRAL_API_KEY` | Mistral Medium, Mistral Large | no |
| OpenRouter | `OPENROUTER_API_KEY` | Claude Sonnet 5, GPT-5.4 mini, Gemini 3.5 Flash, DeepSeek V4 Flash, Mistral Medium, Auto (OpenRouter picks) | yes |
| Ollama (local) | none | The models installed in Ollama; with none, `qwen3:8b` is suggested | yes |
| Echo bot (offline, no key) | none | Echo bot (repeats your message) | no |

For OpenRouter and Ollama the **Model** field is editable: type any model id the provider serves. OpenRouter's **Auto** may route a turn to a model without tool calls, which your agent needs, so a pinned model is the safer choice.

Model operations are named `v/models/<provider>/<model id>`, for example `v/models/anthropic/claude-sonnet-5-6`.

## Add a key and choose a model

1. Open **Settings → Models** (⌘, on macOS, Ctrl+, elsewhere). The last step of first-run setup opens it for you.
2. In the **Model** group, set **Provider** and **Model**.
3. Paste your key into **API key**. The link `Get a <provider> key →` (or `Get an …` before a vowel) opens the provider's key page. If a key is already stored, leave the field blank to keep it ("A key is stored; paste a new one to replace it").
4. Choose **Test**. Tau sends the model one short request ("Reply with the single word OK."), using the key in the field or else the stored one. Nothing is saved by a test. When it passes with a change you have not saved, **Save and start chatting** appears under the answer: it saves what was tested and opens your chat.
5. Choose **Save**. Tau shows "Saved. The new key applies from the next message.", or "Saved." when you changed only the model. A model saved without its provider's key starts being used as soon as that key is stored, here or in **Vault → Secrets**. In first-run setup the button is **Save and start chatting**.

If you leave the page with a model or key unsaved, Tau asks whether to keep it, with **Save** and **Discard**.

The key goes into the encrypted secret stores of the venue: yours, and the venue operator's, so your agents and Tau's own gods each find their copy. The model choice is kept in the venue store too, and it wins over `chat.llmOperation` in `config.json`.

What **Test** can say:

| Message | Meaning |
|---|---|
| `Works: the model replied in N s.` | The model and key work. |
| `Not working: the key or the model needs fixing.` | The provider refused: usually a wrong key, or a model id it does not serve. The provider's own reason is shown under it. |
| `The provider couldn't answer just now. Try again later.` | The provider is busy or unreachable. |
| `The test call failed.` | The call failed inside the venue; its log has the details. |
| `The test couldn't run.` | The test itself could not start. |

## A key in the environment

A key exported before Tau starts, such as `ANTHROPIC_API_KEY`, reaches only Tau's own helpers (the gods), and only while the venue's own store has no key of that name. Your assistant and your other agents read keys from your own store alone, so they need the key entered in **Settings → Models**, and **Settings → Models** shows no key until you do.

When your assistant has no Anthropic key and `ANTHROPIC_API_KEY` is set, its failed reply says so: "No model key is set. ANTHROPIC_API_KEY in the environment reaches only Tau's own helpers. Add the key in Settings → Models for your assistant."

Never put an API key in `config.json`.

## See, change, or remove a stored key

Stored keys are listed under **Vault → Secrets** (also **Settings → Secrets**), with the value shown behind your passphrase. To replace one, paste a new key in **Settings → Models** and save. Each user on the venue has their own store, so different users can use different keys.

## The default model

A new install uses `v/models/anthropic/claude-sonnet-5-6`, which needs an Anthropic key. Until a model can answer, Tau says so in the dialog after each start.

To change the default without the app, set `chat.llmOperation` in `~/.tau/config.json` and restart. A model chosen in **Settings → Models** still takes precedence.

```json5
{
  "chat": { "llmOperation": "v/models/openai/gpt-5.6-terra" }
}
```

For OpenRouter and Ollama, `v/models/openrouter/<vendor>/<model>` and `v/models/ollama/<model>` name any model they serve.

## The echo bot: no key needed

Choose **Echo bot (offline, no key)** as the provider, or set:

```json5
{
  "chat": { "llmOperation": "v/test/ops/llm" }
}
```

The app works end to end and every reply repeats your message. It is useful for checking an install, connecting tools, or testing rooms without spending anything.

## Models for other agents

Each agent you make has its own model. Choose it in the **New agent** form (**+ Agent** on the Agents screen) or later in the agent's settings. An agent your assistant makes uses your assistant's model unless it was given one of its own. See [Agents](../concepts/agents.md#agents-your-assistant-makes).

## Check it worked

- **Test** says `Works: the model replied in N s.`
- The model chip under the chat composer shows the model you chose, with "Your key" for a hosted provider or "On this computer" for Ollama.
- Send a message and get a real reply.

## If it goes wrong

| What you see | Cause and fix |
|---|---|
| `Model saved, but the key couldn't be stored. Paste it again and press Save.` | The venue could not save the key. Paste it again; if it fails again, check Tau is open (not locked) and see `~/.tau/logs/tau.log`. |
| Replies fail after a key change | A new key applies from the next message. Send another. |
| `No model key is set.` with "ANTHROPIC_API_KEY in the environment reaches only Tau's own helpers" | The environment key does not reach your assistant. Paste the key in **Settings → Models** and save. |
| `<Model> isn't available from <provider> any more.` | The provider no longer serves that model. Choose another in **Settings → Models**. |
| `<Provider> didn't answer in time.` or `Tau couldn't reach <provider>.` | Check your connection, then try again. |
| `This conversation is too long for the model.` | Start a new chat, or choose a model with a larger context. |
| `No answer from the model within N seconds; the provider may be busy or out of reach` | Network or provider trouble. Try again, or test another model. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Help me choose and configure the model for Tau by Covia.
1. Read ~/.tau/config.json (Windows: %USERPROFILE%\.tau\config.json) and tell me the current chat.llmOperation, or that it is unset (default v/models/anthropic/claude-sonnet-5-6). Do not add API keys to this file.
2. Ask which provider I want. Tell me its key name (ANTHROPIC_API_KEY, OPENAI_API_KEY, XAI_API_KEY, GOOGLE_API_KEY, DEEPSEEK_API_KEY, MISTRAL_API_KEY, OPENROUTER_API_KEY; none for Ollama or the echo bot).
3. Tell me to paste the key myself in Tau's Settings → Models, choose Test, then Save. Never ask me for the key or print it.
4. If I want no key at all for now, set chat.llmOperation to "v/test/ops/llm" (the echo bot) and tell me to restart Tau.
Reference: https://docs.covia.ai/tau/guides/models-and-keys
```
:::

## Related

- [Use a local model with Ollama](./local-models.md)
- [config.json](../reference/config-json.md): `chat.llmOperation`.
- [Environment](../reference/environment.md): provider key variables.
