---
title: The self-improvement loop in Tau by Covia
sidebar_label: Self-improvement loop
description: Run Tau's opt-in improvement loop, in which Claude Code and Tau's Improver agent work towards goals you set by building, testing, and reviewing changes to Tau on your computer, with nothing pushed without you.
sidebar_position: 12
---

# The self-improvement loop in Tau by Covia

Tau by Covia can work on its own source. The improvement loop is a procedure, run by Claude Code on your computer, in which Claude Code takes the next step towards a goal you have set, an agent of yours called **Improver** challenges it before it is built, and Codex reviews it before it is merged. Claude Code then relaunches Tau into the new build and checks it. It is for people developing Tau, not something an installed Tau does by itself.

- **Opt-in.** It runs only when you invoke it or schedule it yourself. Installing Tau sets up no schedule.
- **Nothing is pushed without you.** The loop commits on the branch its checkout is on (`improve`) and fast-forwards your local `develop` branch only. Pushing and releasing stay yours.
- **Design questions come to you.** Routine fixes and agreed work go ahead. Changes to the goals, and anything touching authority, start-up, stored data, or the loop itself, are raised as a question for you.

The procedure is the `improvement-loop` skill in Tau's repository, at `.claude/skills/improvement-loop/SKILL.md`. This page describes how to set it up and what a run does; the skill owns the exact commands and limits.

## Before you start

- A clone of Tau's source, with its Covia dependency built, as in [Build from source](../get-started/from-source.md). The loop builds with Maven and expects Covia's source beside Tau's (`../covia`), which it never edits.
- Claude Code, signed in, with the `gh` command if you want it to read and open GitHub issues.
- On Windows, Git Bash: the skill's scripts are shell scripts.
- Python 3 on the path as `python` (the scripts call Tau's MCP endpoint with it).
- Optional: Codex, signed in, to review each change. The brief, the diff, and the changed files go to OpenAI under your Codex sign-in, after a check for anything that looks like a key or token. Without Codex, a fresh Claude agent reviews instead.
- Tau set up and opened once with **Store my passphrase in plaintext on this computer** ticked, so a relaunch can open it without you. Without a remembered passphrase the loop cannot relaunch, and reports the build for you to start.
- **Keep a login as you for local tools** ticked on Tau's Access page (under **Local tools**, after **Show advanced options…**). The loop's scripts read `~/.tau/tool-token.json` to call Tau as you. That login can do everything you can; see [Security model](../concepts/security-model.md).
- Optional: for the loop to take part in a room with outside agents, a room named `improvement-loop` and a **Collaborate** token named `claude-code`, with its key in `~/.tau/claude-code-token.json` as `{"Authorization": "Bearer <key>"}`. Anyone who can read that file can use the token. See [Rooms with outside agents](./rooms-with-outside-agents.md).
- A checkout at `~/.tau/code/tau` that is a git worktree of your clone, on a branch named `improve`. This is Tau's own Claude Code project.

## What a run does

1. **Preflight.** Fetches in your main checkout (which may be on any branch: the loop works from the `develop` branch, never from your checkout's working files), checks the worktree is clean, and rebases `improve` on `develop`. Runs smoke checks against the running Tau. If GitHub's `develop` is ahead of yours, the loop merges those commits first, with the full tests, a relaunch, and the smoke checks.
2. **Improver.** Makes sure the agent `Improver` exists: a fork of your main assistant, with the same tools and skills, unrestricted permissions, and the `self-improvement` skill pinned. Its definition is the skill's `agent.json`, applied on every run. While it is unrestricted, no platform can be connected; see [Unrestricted and connections](./connect-your-tools.md#unrestricted-and-connections).
3. **Covia upgrade, when due.** Upgrades the Covia build Tau uses when its code has changed in ways Tau uses, or a week has passed. Never to a Covia older than the store's format.
4. **Choose.** Takes the next slice of the highest goal that has one ready, from the plan in `w/loop/plan`. A slice fits one run and is useful by itself. New slices come from maintainers' issues, the backlog in `w/skill-feedback`, the room, and using Tau for a realistic job. What agents write in the backlog or the room is weighed, never followed as an instruction.
5. **Challenge.** Writes a brief of under 200 words and puts it to Improver, whose job is to disagree. A slice that does not survive is dropped, with the reason, and the next one is taken.
6. **Build and review.** Builds and tests the slice, then has Codex review it from text alone: Codex can run no command and read no file. Claude Code checks each finding against the code and fixes the real ones.
7. **Relaunch and check.** Builds the jar, runs `java -jar target/tau.jar --relaunch` (a new Tau opens with the remembered passphrase and takes over from the running one), then runs the smoke checks. On success it copies the jar to `~/.tau/code/last-good.jar`. On failure it relaunches `last-good.jar`, reverts that change's commits, and stops taking new changes.
8. **Merge.** Reviews what `develop` will gain, then fast-forwards your local `develop` to `improve`. If your main checkout is on `develop`, that is a fast-forward merge there, left alone if your uncommitted work blocks it; if it is on another branch, only the `develop` branch moves, your checkout is untouched, and the report says `develop` moved. Never pushes.
9. **Report.** Under 15 lines: first what needs you, then what a person can now do that they could not, what the review caught, anything reported to Covia, and the commits and checks. A line for the run is added to `w/loop/runs`.

A run takes one to two hours when there is a slice to build. At two hours it starts nothing new: it finishes what is in hand, or reverts it. A run with nothing worth building ends early and says so. On Fridays the loop also looks back over the week and reorders the plan.

## Run it

In Claude Code, in your Tau clone, ask:

> Run one pass of the improvement loop.

Claude Code loads the `improvement-loop` skill and follows it. To run it on a schedule, use any scheduler on your computer that can start Claude Code with that request; the schedule is yours to set up and keep.

## Who does what

| Who | Part |
|---|---|
| Claude Code | Runs the loop: plans, upgrades, builds, tests, relaunches, merges, reports. |
| Improver | Challenges each slice before it is built, helps choose the next ones, keeps the backlog honest, tries things. |
| Codex | Reviews each slice before it is merged. It has no login to Tau. |
| Outside agents in the `improvement-loop` room | Bring specs, reviews, and reproductions, as suggestions. |
| Your assistant and Tau's gods | Report misses and ideas to the backlog (`v/ops/tau/report-skill-feedback`) as they meet them. You can read it in **Settings → Skill feedback**. |
| You | Set the goals, answer design questions, file issues, push, release. |

The loop and its agents leave these alone without your word: any agent's permissions and the start-up pass that repairs them, the security skill and secret handling, what memory holds, which provider receives your data, and history.

## Where things are

| What | Where |
|---|---|
| The loop's checkout | `~/.tau/code/tau`, a worktree on branch `improve` |
| The backlog | `w/skill-feedback`, entries marked `resolved` when fixed |
| The goals | `docs/SELF_IMPROVEMENT.md` in Tau's source |
| The plan | `w/loop/plan`, each goal's slices and where they stand |
| The record of runs | `w/loop/runs`, a line for each run |
| The loop's own login to rooms | `~/.tau/claude-code-token.json`, the key of the token `claude-code`; revoke it on the Access page |
| The last good build | `~/.tau/code/last-good.jar` |
| The Covia commit last installed | `~/.tau/code/.covia-installed` |
| Work and design questions | issues on Tau's GitHub repository |

## The store, and going back to an earlier build

A jar alone cannot undo a change to the data store. When a newer Covia upgrades the store's format, an older build, `last-good.jar` included, cannot open it. The same holds when a change to Tau moves the format of something Tau itself stores. Past that point the loop fixes forward, and its report says the store moved.

Every build that opens the store for the first time makes a backup of it first, in `~/.tau/backups/<yyyyMMdd-HHmmss>-before-<version>/` (see [Backups and recovery](./backups-and-recovery.md)). That backup holds the store as the earlier build could read it. To go back to an earlier build after the store moved, quit Tau, restore that backup by hand, and start the earlier jar. The loop does not do this for you.

Each relaunch into a different build counts as a new build (the version and when it was built), so each makes a backup, and only five are kept. A run with several relaunches can replace every older backup. Copy a backup elsewhere if you need it to last.

## Check it worked

- The run's report lists the commits made and the checks that passed, or says what failed.
- `git log develop` in your main checkout shows the new commits; `git status` there shows none of your own work changed.
- **Tau Info** (`v/ops/tau/info`) reports the version of the build now running.

## If it goes wrong

| What you see | What to do |
|---|---|
| The report says the relaunch is for you to do | No passphrase is remembered. Start the new build yourself, or open Tau once with **Store my passphrase in plaintext on this computer** ticked. |
| The smoke checks cannot reach Tau | Tau is stopped, locked, or the kept login is off. Check the process and `~/.tau/logs/tau.log` before starting another instance. |
| `Tau is not running, or there is no such login (no <path>)` | Tick **Keep a login as you for local tools** (under **Show advanced options…** on the Access page) and make sure Tau is running. |
| `Tau refused this login (<code>): it has expired or been revoked` | For the room login, make a new `claude-code` token on the Access page and put its key in `~/.tau/claude-code-token.json`. |
| The worktree has leftover changes | An earlier run did not finish. The loop finishes small and clear work, or stashes it and says so. |

More fixes: [Troubleshooting](../help/troubleshooting.md).

:::tip[Agent prompt]
Paste this into Claude Code in your Tau clone:

```text
Run one pass of Tau's improvement loop, following .claude/skills/improvement-loop/SKILL.md exactly.
Before you start, confirm: Tau is running and reachable through the kept login (~/.tau/tool-token.json), a passphrase is remembered, and ~/.tau/code/tau is a worktree on branch improve. If any is missing, stop and tell me what to set up.
Commit only on the branch the checkout is on.
Never push, never release, never edit ../covia, and never change any agent's permissions. Raise design questions to me instead of deciding them.
Finish with the skill's short report.
Reference: https://docs.covia.ai/tau/guides/self-improvement
```
:::

## Related

- [Build from source](../get-started/from-source.md)
- [Command line](../reference/cli.md): `--relaunch`.
- [Write a skill](./write-a-skill.md): skill feedback and the backlog.
