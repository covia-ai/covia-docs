---
title: Skills in Tau by Covia
sidebar_label: Skills
description: What a skill is in Tau, where skills come from (shipped, written by your agent, or imported from SKILL.md folders), and how skill feedback works.
sidebar_position: 8
---

# Skills in Tau by Covia

A skill in Tau by Covia is a named piece of instructions an agent can load when a task calls for it, optionally with tools that come with it. Underneath, a skill is an asset in your venue. Skills shape how an agent works; they are not permission boundaries. Loading a skill gives an agent tools and instructions, never extra permissions, and an unloaded skill takes nothing away.

## How an agent uses skills

An agent sees a skills index: one description line per skill. The description is the trigger, so it says which tasks the skill serves and when to load it.

- **Loading** a skill adds its instructions and its tools to the session, and reveals its child skills in the index. Children are not loaded automatically.
- **Unloading** removes its tools and children, but instructions already in the conversation stay in its history.
- **Pinned** skills load in every session and are rebuilt after compaction. Agents made from the Research, Software development, and Writing & editing templates pin `research`, `coding`, and `writing`.

To see what an agent can discover, open the **Skills** screen (**⌘8** / **Ctrl+8**) while that agent is the one you have open. Each directory and each skill is a page of its own, with a path along the top that leads back. A skill's page shows:

- **State** (**Available**, or **Shadowed** when a skill of the same name comes earlier in the search order), and how many tools and further skills it brings;
- **What it is for**, its description;
- **Instructions**, folded until you open them;
- **Tools it grants**, by name;
- **Agents that can find it**, the agents of yours whose skill libraries lead to it;
- **What it leads to**, each a row that opens.

Looking at a skill here never loads it into a chat.

To see what a session has loaded, open the chat's **Context** view, tabs **Skills** and **Loaded** (see [Chats and sessions](./chats-and-sessions.md#the-context-view)).

## Where skills come from

An agent on Tau's standard setup searches two skillsets, in this order. The first one with a skill of a given name wins, so a skill of yours shadows a shipped skill of the same name.

| Source | Path | Written by |
|---|---|---|
| Your agent's own skills, including imported folders | `w/skills/<name>` | your agent, and Tau's importer |
| Tau's shipped skills | `v/skills/tau-root` | the venue, at every start |

### Shipped skills

Tau ships its skill library inside the app and installs it under `v/skills/tau/...` each time the venue starts (for example `v/skills/tau/files/vault` or `v/skills/tau/coding/self-improvement`). An agent's index starts with a few entry skills, and loading one reveals the skills in it. The main ones are:

| Entry skill | What it leads to |
|---|---|
| `interactions` | what it can do for you, past chats, remembering what you prefer, voice, and asking for a decision or approval |
| `collaboration` | handing work to your other agents, making agents, rooms, remote agents, and A2A |
| `work` | writing, research, coding, planning, notes, reading documents, tables, files, and automation |
| `integrations` | connected services, websites with APIs, messaging bots, and MCP tool servers |
| `covia-grid` | operations across venues, jobs, assets, and lattice data |
| `system` | Tau's window, the model in use, what each agent may do, approvals, backups, diagnostics and logs, administration, writing skills, and self-improvement |
| `security` | secrets, privacy, permissions, and access tokens |

Some of the skills they reveal come from the venue's own library, such as `v/skills/root/agents`. Only the venue writes `v/`, so you cannot edit a shipped skill in place. Choose **Copy to edit** on its page to make a copy in **Your skills**: your copy takes the original's place for your assistant, and an upgrade leaves it alone.

### Skills you write yourself

On the Skills screen, **Your skills** has **New skill…**, and each skill of your own has **Edit**, which changes its description and instructions where they are shown. **Save** is refused if the skill changed after you began, and what you typed is kept. Leaving with unsaved changes asks first. A skill imported from a file is changed in its file: its page names the file and offers no **Edit**.

### Skills your agent writes

Your agent can write and refine its own skills under `w/skills/<name>`, using the shipped skill-authoring skill. These live in the encrypted store, not as files on disk. Your agent can also delete one of its skills (`v/ops/tau/delete-skill`). A deleted skill comes back only from a backup. See [Write a skill](../guides/write-a-skill.md).

### Imported SKILL.md folders

Put skills in `~/.tau/skills` (`%USERPROFILE%\.tau\skills` on Windows) and Tau imports them into your agent's `w/skills` at the next start. Two layouts work:

```text
~/.tau/skills/weekly-report/SKILL.md
~/.tau/skills/weekly-report.md
```

What Tau reads from each:

- The **name** comes from the folder or file name, made lower-case with anything other than `a-z`, `0-9`, and `-` turned into `-`, up to 64 characters. A `name` field in the frontmatter is not read.
- The **description** comes from the frontmatter's `description` line, and is required. A skill without one is skipped with the reason `needs a non-empty 'description' in its frontmatter`.
- The whole file, frontmatter included, is stored as the skill's content. When the skill is loaded, Covia strips the frontmatter and reads any `tools` list of operation paths.
- `scripts/`, `references/`, and `assets/` folders beside a `SKILL.md` are not imported.
- `README.md` in the folder is ignored. Tau seeds one on first run.

Import is an update: a changed file replaces the stored skill, an unchanged one is skipped, and removing a file from the folder does not delete the stored skill. Tau does not export skills back to files.

:::caution
A skill is instructions to your agent, which acts with every permission it holds. Read a third-party skill, and check any tools it lists, before you put it in the folder.
:::

## Skill feedback

When a skill lets your agent down, it can append a report under `w/skill-feedback/<id>` with `v/ops/tau/report-skill-feedback`. That operation writes nowhere else. Reports have a category (`failed-load`, `missing-skill`, `instruction-conflict`, `missing-capability`, `improvement`, or `other`), a summary of up to 500 characters, and optional details, the action that failed, and the error.

**Settings → Skill feedback** shows the reports. The list is read-only and kept up to date, with open entries first, each opening to its details, and each copyable as Markdown for an issue. The [self-improvement](../guides/self-improvement.md) workflow works from this list.

## Related

- [Write a skill](../guides/write-a-skill.md).
- [Skills](/docs/overview/skills) in the Covia docs.
