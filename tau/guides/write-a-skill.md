---
title: Write a skill for Tau by Covia
sidebar_label: Write a skill
description: Add a skill for your agent by dropping a SKILL.md into ~/.tau/skills, or by asking the agent to write one, and remove one with v/ops/tau/delete-skill.
sidebar_position: 6
---

# Write a skill for Tau by Covia

A skill is a short set of instructions your agent loads when a task calls for it: how you like your weekly report written, how your team names branches, what to check before a release. Tau by Covia ships a library of skills. You can add your own by dropping a markdown file into your skills folder, or by asking your agent to write one.

Skills shape what an agent does. They are not permission boundaries: a skill grants nothing the agent does not already hold. See [Skills](../concepts/skills.md) for how loading works.

## Before you start

- Tau is installed, and you know your data folder: `~/.tau` on macOS and Linux, `%USERPROFILE%\.tau` on Windows.
- You can restart Tau. Skills in the folder are imported at launch only.

## What is read from a skill file

Tau accepts the open Agent Skills format: a frontmatter block between `---` lines, then markdown instructions. Of the frontmatter, Tau itself reads one field:

| Part | What Tau does with it |
|---|---|
| `description` | **Required.** One line. It is all the agent sees before it decides to load the skill, so say what the skill does and when to use it, in the words you would use when asking for that task. Quotes around it are optional. |
| The skill's name | Taken from the **folder or file name**, not from the frontmatter. It is lower-cased, every run of other characters becomes `-`, and it is cut to 64 characters. `Weekly Report/SKILL.md` becomes `weekly-report`. |
| `name` in the frontmatter | Not read by Tau. Keep it if you share the file with other tools, and make it match the folder name. |
| The whole file | Stored as the skill's body, unchanged. When the skill loads, the Covia runtime strips the frontmatter and reads any `tools`, `skills`, or `skillsets` lists in it. |
| `tools: [...]` | A list of operation paths, such as `tools: [v/ops/http/get]`, offered to the agent while the skill is loaded. The agent still needs the permission to run them. |

A file without a non-empty `description` is skipped, and the log says it "needs a non-empty 'description' in its frontmatter".

A minimal skill:

```markdown
---
name: weekly-report
description: How I like my weekly report written. Load when drafting the weekly report.
---

Keep it to five bullets, lead with wins, plain language, no filler.
```

## Add a skill from a file

1. Quit Tau (⌘Q on macOS, Ctrl+Q elsewhere).
2. Put the skill in the `skills` folder in your data folder. Either layout works:

   | Layout | Example | Skill name |
   |---|---|---|
   | A folder holding `SKILL.md` | `~/.tau/skills/weekly-report/SKILL.md` | `weekly-report` |
   | A single markdown file at the top level | `~/.tau/skills/weekly-report.md` | `weekly-report` |

   `README.md` at the top level is ignored. Files in `scripts/`, `references/`, or `assets/` beside a `SKILL.md` are not imported: only the `SKILL.md` text is brought across.
3. Start Tau and open it with your passphrase. The first time it opens in each launch, Tau imports every skill in the folder into your agent's own skills, at `w/skills/<name>`. A skill whose description and text have not changed is left alone. Import never deletes anything.

If the folder does not exist, Tau creates it at launch with a short `README.md` about the format. Nothing is imported that time.

A skill of yours with the same name as a shipped skill takes its place for your agent.

### Editing and removing an imported skill

Edit the file and restart Tau: the changed skill is written over the imported copy. Deleting the file does **not** remove the imported skill, because import never deletes. Remove it as described under [Delete a skill](#delete-a-skill).

## Write one on the Skills screen

1. Open **Skills** (⌘8 on macOS, Ctrl+8 elsewhere) and open **Your skills**.
2. Choose **New skill…** and name it in lower-case letters, digits, and hyphens, such as `weekly-report`.
3. Choose **Edit**, fill in what it is for (one line your assistant sees before loading it) and the instructions, and choose **Save**.

To change one of Tau's own skills, open it and choose **Copy to edit**. The copy goes to **Your skills**, and your assistant uses it in place of the original. A skill imported from `~/.tau/skills` is changed in its file instead.

## Ask your agent to write one

Your agent can write and refine its own skills, using its shipped skill-authoring skill. Ask it in plain words:

> Write a skill for how I like release notes: short, grouped by what a developer can now do, each change with how to check it.

It writes the skill to `w/skills/<name>`, where it can find and load it whenever the task comes up. A skill can keep detail behind a child skill (`w/skills/<parent>/<child>`) that appears only once the parent is loaded.

On scoped permissions, your agent asks you in the Inbox before it overwrites or deletes one of your skills, unless you chose **Always allow** on an earlier card for that place; an Unrestricted agent does not ask, and Tau has no way to bring the old version back. Keep your own copies of skills that matter in `~/.tau/skills`, and see [Backups and recovery](./backups-and-recovery.md).

## Delete a skill

Ask your agent: "Delete the skill weekly-report." It calls `v/ops/tau/delete-skill` (MCP tool `tau_delete_skill`):

| Input | Meaning |
|---|---|
| `name` (required) | The name relative to `w/skills`, such as `weekly-report` or `release/notes` for a child. Each segment is 1 to 64 lower-case letters, digits, or hyphens, and does not start or end with a hyphen. |

| Output | Meaning |
|---|---|
| `name` | The validated name. |
| `deleted` | `true` if the skill existed and was removed; `false` if it was already absent (still a success). |

It removes the skill and any children under it. It cannot touch anything outside `w/skills`, and it does not edit other skills that refer to the deleted one. There is no undo: restoring a deleted skill means restoring a backup, or importing its file again.

If the file is still in `~/.tau/skills`, remove it there too, or the next launch imports it again.

## Check it worked

- Open **Skills** in the sidebar (⌘8 on macOS, Ctrl+8 elsewhere). Your skill is listed among what your assistant can discover.
- In a chat, ask for the task the description names. **Inspect this chat** (⌘I, Ctrl+I) shows the skills loaded so far.
- If an imported skill is missing, look in `~/.tau/logs/tau.log` for `Imported N filesystem skill(s) into w/skills` and any skipped files with their reason.

## Report a skill that misbehaves

When a skill fails to load, an expected skill is missing, or its instructions contradict what the agent sees, the agent records it with `v/ops/tau/report-skill-feedback` in `w/skill-feedback/<id>`. Categories are `failed-load`, `missing-skill`, `instruction-conflict`, `missing-capability`, `improvement`, and `other`. You can read the list, open entries first, in **Settings → Skill feedback**, and copy an entry as Markdown for an issue. You can also ask your agent to record one.

## If it goes wrong

| Symptom | Cause and fix |
|---|---|
| The skill never appears | Tau imports at launch only: restart Tau and open it. Check the file is `SKILL.md` inside a folder, or a top-level `.md`. |
| Log says `needs a non-empty 'description' in its frontmatter` | Add a one-line `description:` inside the leading `---` block. The block must start on the first line. |
| The skill has a different name than in its frontmatter | The name comes from the folder or file name. Rename the folder. |
| A deleted skill comes back | Its file is still in `~/.tau/skills`. Remove the file. |
| Scripts beside the skill do nothing | Bundled `scripts/`, `references/`, and `assets/` are not imported. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into your coding agent to have it write a skill file for Tau:

```text
Write a skill for Tau by Covia that teaches my agent: <describe the task and how I like it done>.
Rules:
- Create ~/.tau/skills/<name>/SKILL.md (Windows: %USERPROFILE%\.tau\skills\<name>\SKILL.md). The folder name is the skill name: lower-case letters, digits, and hyphens, at most 64 characters.
- Start the file with a frontmatter block: ---, then name: <same as the folder>, then a one-line description: saying what the skill does and when to load it, in the words I would use, then ---.
- After the frontmatter, write concise instructions for the agent mid-task: when to act, what good looks like, what never to do. Aim for 1 to 2 KB.
- Do not rely on scripts/, references/, or assets/ folders: Tau imports only SKILL.md.
When done, tell me to restart Tau so it imports the skill.
Reference: https://docs.covia.ai/tau/guides/write-a-skill
```
:::

## Related

- [Skills](../concepts/skills.md): namespaces, shipped skills, and how a load works.
- [Operations](../reference/operations.md): `delete-skill` and `report-skill-feedback`.
- [File locations](../reference/file-locations.md): the skills folder.
