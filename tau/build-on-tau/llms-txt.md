---
title: llms.txt and Markdown pages for Tau by Covia
sidebar_label: llms.txt and Markdown pages
description: The machine-readable forms of the Tau docs (/tau/llms.txt, /tau/llms-full.txt, and a Markdown copy of every page) and how to feed them to a coding agent.
sidebar_position: 4
---

# llms.txt and Markdown pages for Tau by Covia

The Tau by Covia docs are published in forms a coding agent can read without parsing HTML. Use them to give an agent exactly the pages it needs, or the whole set.

## What is published

| Resource | URL | What it holds |
|---|---|---|
| Index | `https://docs.covia.ai/tau/llms.txt` | A title, a one-paragraph summary of Tau, and one line per page: its title, link, and one-sentence description. |
| Everything | `https://docs.covia.ai/tau/llms-full.txt` | Every Tau page, section by section, in one plain-text file. |
| One page | the page's URL with `.md` added | That page as Markdown. |

Pages are listed in this order: the overview, then Get started, Concepts, Guides, Build on Tau, Reference, and Help.

The Covia runtime docs have their own files at `https://docs.covia.ai/llms.txt` and `https://docs.covia.ai/llms-full.txt`. They do not include the Tau pages.

### Markdown per page

Add `.md` to a page's path:

| Page | Markdown |
|---|---|
| `https://docs.covia.ai/tau/reference/mcp` | `https://docs.covia.ai/tau/reference/mcp.md` |
| `https://docs.covia.ai/tau/build-on-tau/prompt-pack` | `https://docs.covia.ai/tau/build-on-tau/prompt-pack.md` |
| `https://docs.covia.ai/tau/` (the overview) | `https://docs.covia.ai/tau/index.md` |
| `https://docs.covia.ai/tau/build-on-tau/` (a section's first page) | `https://docs.covia.ai/tau/build-on-tau/index.md` |

A page that is a folder's `index` keeps the name `index.md`.

## Feed them to an agent

| Situation | Give the agent |
|---|---|
| It needs one fact or one task | The `.md` of that page. |
| It should find its own way | `llms.txt`, and let it fetch the pages it needs. |
| It should know everything, and has room | `llms-full.txt`. |
| It runs offline | Download `llms-full.txt` (or the pages) into the repository and point it at the file. |

### Point an agent at the index

:::tip[Agent prompt]
Paste this into your coding agent:

```text
Fetch https://docs.covia.ai/tau/llms.txt. It indexes the Tau by Covia docs, one
line per page with a description. Pick only the pages relevant to my task, fetch
each as Markdown (the page URL with .md added), and work from them. Quote exact
commands, settings and error strings from the pages rather than from memory. If the
pages do not cover something, say so instead of guessing.

My task: <task>
```
:::

### Keep a local copy

```bash
mkdir -p docs/vendor
curl -fsSL https://docs.covia.ai/tau/llms-full.txt -o docs/vendor/tau-llms-full.txt
```

Then add a line to your `AGENTS.md` or `CLAUDE.md`, such as:

```markdown
- Tau reference: docs/vendor/tau-llms-full.txt (refresh from https://docs.covia.ai/tau/llms-full.txt).
```

See [AGENTS.md blocks](./agents-md.md) for complete blocks.

## Check it worked

```bash
curl -fsSI https://docs.covia.ai/tau/llms.txt
curl -fsS https://docs.covia.ai/tau/reference/cli.md | head -5
```

The first answers `200`. The second prints the start of the command-line reference in Markdown.

## Related

- [Build on Tau](./index.md)
- [The working-with-tau skill](./working-with-tau-skill.md)
