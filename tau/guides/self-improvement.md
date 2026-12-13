---
title: The self-improvement loop in Tau by Covia
sidebar_label: Self-improvement loop
description: Run Tau's opt-in improvement loop, in which Claude Code and Tau's Improver agent choose, build, test, and relaunch changes to Tau on your computer, with nothing pushed without you.
sidebar_position: 12
---

# The self-improvement loop in Tau by Covia

Tau by Covia can work on its own source. The improvement loop is a procedure, run by Claude Code on your computer, in which Claude Code and an agent of yours called **Improver** choose a change, build it, test it, relaunch Tau into the new build, and check it. It is for people developing Tau, not something an installed Tau does by itself.

- **Opt-in.** It runs only when you invoke it or schedule it yourself. Installing Tau sets up no schedule.
- **Nothing is pushed without you.** The loop commits on the branch its checkout is on (`improve`) and fast-forwards your local `develop` branch only. Pushing and releasing stay yours.
- **Design questions come to you.** Routine fixes go ahead; anything touching authority, start-up, or the loop itself is raised as a question for you.

The procedure is the `improvement-loop` skill in Tau's repository, at `.claude/skills/improvement-loop/SKILL.md`. This page describes how to set it up and what a run does; the skill owns the exact commands and limits.

## Before you start

- A clone of Tau's source, with its Covia dependency built, as in [Build from source](../get-started/from-source.md). The loop builds with Maven and expects Covia's source beside Tau's (`../covia`), which it never edits.
- Claude Code, signed in, with the `gh` command if you want it to read and open GitHub issues.
- On Windows, Git Bash: the skill's scripts are shell scripts.
- Python 3 on the path (the scripts call Tau's MCP endpoint with it).
- Tau set up and opened once with **Store my passphrase in plaintext on this computer** ticked, so a relaunch can open it without you. Without a remembered passphrase the loop cannot relaunch, and reports the build for you to start.
- **Keep a login as you for local tools** ticked on Tau's Access page (under **Local tools**, after **Show advanced options…**). The loop's scripts read `~/.tau/tool-token.json` to call Tau as you. That login can do everything you can; see [Security model](../concepts/security-model.md).
- A checkout at `~/.tau/code/tau` that is a git worktree of your clone, on a branch named `improve`. This is Tau's own Claude Code project.

## What a run does

1. **Preflight.** Fetches in your main checkout (which may be on any branch: the loop works from the `develop` branch, never from your checkout's working files), checks the worktree is clean, and rebases `improve` on `develop`. Runs smoke checks against the running Tau.
2. **Improver.** Makes sure the agent `Improver` exists: a fork of your main assistant, with the same tools and skills, unrestricted permissions, and the `self-improvement` skill pinned. Its definition is the skill's `agent.json`, applied on every run.
3. **Covia upgrade, when due.** Upgrades the Covia build Tau uses when its code has changed in ways Tau uses, or a week has passed. Never to a Covia older than the store's format.
4. **Improve.** Takes candidates from open issues, the skill-feedback backlog in `w/skill-feedback`, its own ideas, and what it found hard to see or do. Consults Improver once per run, then builds one substantial change at a time, each as its own commit.
5. **Relaunch and check.** Builds the jar, runs `java -jar target/tau.jar --relaunch` (a new Tau opens with the remembered passphrase and takes over from the running one), then runs the smoke checks. On success it copies the jar to `~/.tau/code/last-good.jar`. On failure it relaunches `last-good.jar`, reverts that change's commits, and stops taking new changes.
6. **Merge.** Reviews what `develop` will gain, then fast-forwards your local `develop` to `improve`. If your main checkout is on `develop`, that is a fast-forward merge there, left alone if your uncommitted work blocks it; if it is on another branch, only the `develop` branch moves, your checkout is untouched, and the report says `develop` moved. Never pushes.
7. **Report.** A short message: first what needs you, then anything reported to Covia, then what changed.

A run aims to finish within an hour or so and treats two hours as a soft ceiling.

## Run it

In Claude Code, in your Tau clone, ask:

> Run one pass of the improvement loop.

Claude Code loads the `improvement-loop` skill and follows it. To run it on a schedule, use any scheduler on your computer that can start Claude Code with that request; the schedule is yours to set up and keep.

## Who does what

| Who | Part |
|---|---|
| Claude Code | Runs the loop: upgrades, builds, tests, relaunches, merges, reports. |
| Improver | Keeps the backlog honest, says what hurts most, weighs Claude Code's ideas, tries things. |
| Your assistant and Tau's gods | Report misses and ideas to the backlog (`v/ops/tau/report-skill-feedback`) as they meet them. You can read it in **Settings → Skill feedback**. |
| You | Answer design questions, file issues, push, release. |

The loop and its agents leave these alone without your word: any agent's permissions and the start-up pass that repairs them, the security skill and secret handling, what memory holds, which provider receives your data, and history.

## Where things are

| What | Where |
|---|---|
| The loop's checkout | `~/.tau/code/tau`, a worktree on branch `improve` |
| The backlog | `w/skill-feedback`, entries marked `resolved` when fixed |
| The last good build | `~/.tau/code/last-good.jar` |
| The Covia commit last installed | `~/.tau/code/.covia-installed` |
| Work and design questions | issues on Tau's GitHub repository |

## The store, and going back to an earlier build

A jar alone cannot undo a change to the data store. When a newer Covia upgrades the store's format, an older build, `last-good.jar` included, cannot open it. Past that point the loop fixes forward, and its report says the store moved.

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
| `Tau is not running, or this login is not kept` | Tick **Keep a login as you for local tools** (under **Show advanced options…** on the Access page) and make sure Tau is running. |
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
