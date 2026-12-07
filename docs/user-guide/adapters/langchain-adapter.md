---
id: langchain-adapter
title: LangChain Adapter
sidebar_label: LangChain
---

# LangChain Adapter

Every AI workflow needs a model call somewhere, and nobody wants to wire a different vendor SDK for each provider — or lose governance the moment a prompt leaves the building. The LangChain adapter gives the venue one governed LLM surface: OpenAI, Anthropic, Ollama, and xAI, plus any OpenAI-compatible endpoint, behind a consistent interface for messages, tool calling, and structured output. Swap providers without touching the calling code; every call is a job in the audit trail.

This adapter powers the Level 3 (LLM call) layer in the [agent architecture](/docs/user-guide/agents/#architecture). It can also be invoked directly for one-shot LLM calls. Covia is model-agnostic; the default models below are what a backend uses when you don't set `model`, not a recommendation.

## Backends

| Operation | Provider | Default Model | API Key Secret |
|-----------|----------|---------------|----------------|
| `langchain:openai` | OpenAI | `gpt-5.6-terra` | `OPENAI_API_KEY` |
| `langchain:anthropic` | Anthropic | `claude-sonnet-5` | `ANTHROPIC_API_KEY` |
| `langchain:gemini` | Google Gemini | `gemini-3.6-flash` | `GOOGLE_API_KEY` |
| `langchain:xai` | xAI (Grok) | `grok-4.3` | `XAI_API_KEY` |
| `langchain:deepseek` | DeepSeek | `deepseek-v4-flash` | `DEEPSEEK_API_KEY` |
| `langchain:mistral` | Mistral | `mistral-medium-latest` | `MISTRAL_API_KEY` |
| `langchain:openrouter` | OpenRouter | `openrouter/auto` | `OPENROUTER_API_KEY` |
| `langchain:ollama` | Ollama (local) | `qwen` | None required |

Any other OpenAI-compatible provider or local gateway works through `langchain:openai` by setting the `url` field. `langchain:models` reports what this venue actually offers — providers, models, recommendations by intent, and each operation’s declared [`model` facet](../agents/llm-backends#what-a-model-declares-about-itself).

### Setting API Keys

Store API keys via the secrets manager:

```json
{ "operation": "v/ops/secret/set", "input": { "name": "OPENAI_API_KEY", "value": "sk-..." } }
{ "operation": "v/ops/secret/set", "input": { "name": "ANTHROPIC_API_KEY", "value": "sk-ant-..." } }
```

Keys are resolved from the caller's secret store at invocation time. A backend that requires a key but can't resolve one fails fast with an error naming the secret it expected — it does not silently continue.

### Azure OpenAI

Models deployed on **Azure OpenAI in Foundry Models** work through `langchain:openai` with configuration only. Three things differ from OpenAI:

- **`url`** is your resource's v1 endpoint: `https://<resource>.openai.azure.com/openai/v1/`. Use the `/openai/v1/` path; the older `/openai/deployments/...` path needs an `api-version` query parameter that this client does not send.
- **`model`** is the *deployment name* you chose in Azure, not the underlying model id. Naming each deployment after its model (for example `gpt-5.4-mini`) keeps agent configs readable.
- **`apiKey`** is the resource key (Keys and Endpoint in the portal, or `az cognitiveservices account keys list`). Store it under its own name so it doesn't shadow a real OpenAI key, and point `apiKey` at it:

```json
{ "operation": "v/ops/secret/set", "input": { "name": "AZURE_OPENAI_API_KEY", "value": "<resource key>" } }
```

```json
{
  "operation": "v/ops/langchain/openai",
  "input": {
    "url": "https://<resource>.openai.azure.com/openai/v1/",
    "model": "gpt-5.4-mini",
    "apiKey": "s/AZURE_OPENAI_API_KEY",
    "prompt": "What is the capital of France?"
  }
}
```

Tool calling and structured output (`responseFormat` with a schema) work as they do against OpenAI. An unknown deployment name fails with the provider's `DeploymentNotFound` (HTTP 404); a wrong key fails with HTTP 401.

For agents, put the same three fields in the agent config — see [LLM Backends](../agents/llm-backends#azure-openai). To spare callers the endpoint and key name, publish an operation with them as defaults:

```json
{
  "name": "Azure OpenAI Chat",
  "description": "Chat with a model deployed on our Azure OpenAI resource.",
  "operation": {
    "adapter": "langchain:openai",
    "secretKey": "AZURE_OPENAI_API_KEY",
    "default": {
      "url": "https://<resource>.openai.azure.com/openai/v1/",
      "model": "gpt-5.4-mini"
    },
    "input": {
      "type": "object",
      "properties": {
        "prompt": { "type": "string" },
        "messages": { "type": "array" },
        "model": { "type": "string", "description": "Azure deployment name" }
      }
    }
  }
}
```

Callers of that operation send only `prompt` or `messages`; the key comes from their own `AZURE_OPENAI_API_KEY` secret.

## Usage

### Simple Prompt

```json
{
  "operation": "v/ops/langchain/openai",
  "input": {
    "prompt": "What is the capital of France?",
    "model": "gpt-5.4-mini"
  }
}
```

**Response:** `{ "response": "The capital of France is Paris." }`

### Messages with System Prompt

```json
{
  "operation": "v/ops/langchain/anthropic",
  "input": {
    "model": "claude-sonnet-5",
    "messages": [
      { "role": "system", "content": "You are a helpful assistant." },
      { "role": "user", "content": "Explain lattice technology in one paragraph." }
    ]
  }
}
```

**Response:**

```json
{
  "role": "assistant",
  "content": "Lattice technology is a mathematical framework..."
}
```

### Tool Calling

Provide tool definitions and the LLM can request tool calls:

```json
{
  "operation": "v/ops/langchain/openai",
  "input": {
    "model": "gpt-5.4-mini",
    "messages": [
      { "role": "user", "content": "What's the weather in London?" }
    ],
    "tools": [
      {
        "name": "get_weather",
        "description": "Get current weather for a city",
        "parameters": {
          "type": "object",
          "properties": {
            "city": { "type": "string" }
          },
          "required": ["city"]
        }
      }
    ]
  }
}
```

**Response:**

```json
{
  "role": "assistant",
  "toolCalls": [
    { "id": "call_abc123", "name": "get_weather", "arguments": { "city": "London" } }
  ]
}
```

To continue the conversation, execute the tool and send the result back:

```json
{
  "messages": [
    { "role": "user", "content": "What's the weather in London?" },
    { "role": "assistant", "toolCalls": [{ "id": "call_abc123", "name": "get_weather", "arguments": { "city": "London" } }] },
    { "role": "tool", "id": "call_abc123", "name": "get_weather", "content": "{\"temp\": 15, \"condition\": \"cloudy\"}" }
  ],
  "tools": [...]
}
```

### Structured Output

Request JSON output conforming to a schema:

```json
{
  "operation": "v/ops/langchain/openai",
  "input": {
    "model": "gpt-5.4-mini",
    "messages": [
      { "role": "user", "content": "Extract the person's name and age from: 'Alice is 30 years old'" }
    ],
    "responseFormat": {
      "name": "PersonInfo",
      "schema": {
        "type": "object",
        "properties": {
          "name": { "type": "string" },
          "age": { "type": "integer" }
        },
        "required": ["name", "age"],
        "additionalProperties": false
      }
    }
  }
}
```

The OpenAI backend enables **strict mode** by default — the response is guaranteed to conform to the schema.

## Input Reference

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `prompt` | string | — | Simple prompt (alternative to `messages`) |
| `systemPrompt` | string | — | System message (with `prompt` mode) |
| `messages` | array | — | Conversation messages (system, user, assistant, tool) |
| `tools` | array | — | Tool definitions for function calling |
| `model` | string | Backend default | Model name override |
| `responseFormat` | string or object | `"text"` | `"text"`, `"json"`, or `{name, schema}` |
| `apiKey` | string | From secret store | Override API key |
| `url` | string | Backend default | Override API endpoint (use for OpenAI-compatible providers) |

Assistant responses also carry `tokens` (`{input, output, total}`) and `finishReason` when the provider reports them.

## Related

- [Agents: LLM Backends](/docs/user-guide/agents/llm-backends) — configuring backends for agents
- [Agents Overview](/docs/user-guide/agents/) — how LangChain fits in the agent architecture
