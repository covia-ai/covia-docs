---
title: First run of Tau by Covia
sidebar_label: First run
description: Set up Tau by Covia the first time, choose a model or the offline echo bot, get a first reply, and open, lock, and recover Tau afterwards.
sidebar_position: 5
---

# First run of Tau by Covia

The first time Tau by Covia opens, a short setup makes your identity and your encrypted store on this computer. There is no account and no sign-up. This page walks through setup, choosing a model (or the offline echo bot), your first reply, and what happens each time you open Tau after that.

## Before you start

- Tau installed ([macOS](./macos.md), [Windows](./windows.md), [Linux](./linux.md)) or [built from source](./from-source.md).
- Paper and a pen for your recovery phrase.
- An API key for a model provider, or none: the offline echo bot needs no key, and a local model through Ollama needs none either (see [Local models](../guides/local-models.md)).

What stays local and what does not: your data is stored on this computer, and Tau sends no telemetry. When you use a hosted model, the context of each message goes to that model's provider. Platforms, MCP servers, and search providers you connect receive what your agent sends them.

## Bring over an older install \{#bring-over-older-install}

Tau used to be called Brightside, and kept its data in `~/.brightside` (`%USERPROFILE%\.brightside` on Windows). If that folder holds an install and Tau is not set up yet, Tau asks **Bring over your Brightside data?** before setup:

- **Bring it over** copies the folder to `~/.tau`, checks that the copy is complete, and then renames the original to `~/.brightside-before-tau`. Your identity, chats, memory, skills, and saved keys carry on, and your passphrase and recovery phrase stay the same. Tau then says **Your data is here** and where the original is. Remove the original once Tau has run well for a while.
- **Start fresh** goes on to setup with a new identity and leaves the old folder alone. Once that setup is finished, Tau does not offer again.
- **Quit** changes nothing, and Tau asks again next time.

Quit the old build completely first. A large store can take a few minutes to copy. If the copy can't be made, the old folder stays as it was, and Tau says why: see [Your data wasn't brought over](../help/troubleshooting.md#not-brought-over).

Afterwards, check these:

- Your assistant keeps its old Agent ID, `Brightside`. Leave `chat.agentId` in `config.json` as it is: changing it makes a new, empty assistant beside the old one.
- Outside tools whose settings name the old folder need to point at `~/.tau`. Check each one in **Settings → Access**.
- On Windows, if the old build started when you signed in, turn it off in Task Manager, under **Startup apps**.

## Set up

Each screen has **Back** and a main button; **Enter** presses the main button. Nothing is saved until **Finish**.

1. **Welcome to Tau.** Choose **Get started**.
2. **Secure your Tau.** Type a passphrase in **Passphrase** and again in **Confirm passphrase**, then choose **Continue**. It must be at least 8 characters (`Use at least 8 characters.`), and both must match (`The passphrases don't match.`). Your identity, conversations, memory, and saved keys are encrypted with it. Logs, `config.json`, and the `files`, `code`, and `skills` folders are not.
3. **Your identity.** Choose **Create a new identity** (the default) or **Import an existing recovery phrase**, then **Continue**.
4. **Your recovery phrase** (new identity). Tau shows twelve words. Write them down in order and keep them somewhere safe, away from this computer, then choose **I've saved it**. A **Copy** button exists; a phrase on the clipboard can be read by other programs, so paper is safer.
5. **Confirm your phrase.** Type the two words Tau asks for (for example **Word #3** and **Word #9**) and choose **Continue**. A mismatch shows `Those words don't match; check your phrase.`

   If you chose to import instead, **Import your recovery phrase** takes a phrase of twelve to twenty-four words from another Tau (or another BIP39 phrase) in place of steps 4 and 5. If Tau's data is already on this computer, the phrase must open that data before anything is saved. An invalid phrase shows `That's not a valid recovery phrase.`

6. **What should I call you?** Type your name in **Your name**. Under the field, your new identity appears as a generated mark and a short fingerprint. You can change the name later; your identity stays the same.
7. Choose **Finish**. Tau shows `Setting things up…`, saves your identity and passphrase, starts your Home (the venue on this computer), and goes on to the last step, [choosing a model](#choose-a-model).

### Your recovery phrase and your store

The recovery phrase reproduces your identity, and with it the key that opens your store. Together with your store (`~/.tau`), it brings everything back: conversations, memory, skills, and saved keys. The phrase alone, without the store, restores your identity only. No one else holds a copy: there is no recovery service and no backdoor. Keep backups of your data as well (see [Backups and recovery](../guides/backups-and-recovery.md)).

## Choose a model \{#choose-a-model}

For the last step of setup, Tau opens **Settings → Models**.

1. Under **Model**, pick a **Provider** and a **Model**. The first model listed for each provider is its default.
2. Paste the provider's key in **API key**. **Get a `<Provider>` key →** (or **Get an** …, before a vowel) opens the provider's page for making one. For a provider that needs no key, the field reads `No key needed for this provider`.
3. Choose **Test**. Tau sends the model one short request with that key. The key is not saved by testing.
4. Choose **Save and start chatting**. Tau saves the model and key and opens your chat, with the cursor in the message box. If the provider needs a key and there is none, Tau says so and stays on the page. When you come back to this page later, the button is **Save**, and **Save and start chatting** appears after a test that works. If you leave the page without saving, Tau asks **Use `<model>`?** (or **Save your `<Provider>` key?**, when you only typed a key) with **Save** and **Discard**.

The key is stored encrypted in your venue's secret store, never in `config.json`.

To try Tau with no key, choose the provider **Echo bot (offline, no key)** and **Save and start chatting**. Every reply then echoes what you sent; everything else in the app works end to end. Pick a real model here later.

You can also close the page without saving. You are in either way, and until a model can answer, Tau says so when it starts: `No <provider> API key is set, so <model operation> can't answer yet. Add the key in Settings → Models and it takes effect straight away.`

| Test result | Means |
|---|---|
| `Works: the model replied in <n> s.` | The model and key work |
| `Not working: the key or the model needs fixing.` | Check the key, or choose another model |
| `The provider couldn't answer just now. Try again later.` | The provider is busy or out of reach |
| `The test call failed.` | See the reason shown under it, and the log |

Each result is followed by the venue's reason, including the provider's own error. More on providers, models, and keys: [Models and keys](../guides/models-and-keys.md).

## Your first reply

A new chat offers three things to try, each of which works with nothing connected. Choosing one puts it in the message box for you to change or send; nothing is sent for you.

Type a message and press **Enter** to send it. **Shift+Enter** (or **Ctrl+Enter**) starts a new line.

- **With a model and key**, your agent replies in the chat. Try "What can you help me with on this computer?". It loads skills for a task and keeps short notes of your preferences across conversations.
- **With the echo bot**, the reply repeats your message.

The reply appears as the model writes it. If it takes a while, a small stop control appears on the "thinking" bubble after about 20 seconds. It asks **Stop this reply?** with three choices:

- **Stop waiting**: you can carry on chatting at once; whatever the assistant is still doing finishes on its own, and its reply appears if it answers.
- **Stop the assistant**: also ends what it is doing now, such as a tool call that never returns.
- **Keep waiting**: closes the question.

A model that goes quiet or a reply that breaks off is explained in [Chats and sessions](../concepts/chats-and-sessions.md#silent-model).

Stopping reverses nothing that already happened.

Right-click a message, a conversation, or an agent to see what you can do with it. **Cmd+N** (Ctrl+N on Windows and Linux) starts a new chat; **Cmd+K** opens the command palette. **Search** in the top line opens the palette too. Everything else is under **Settings** (at the foot of the sidebar, or **Cmd+,**). Shortcuts: [Keyboard shortcuts](../reference/keyboard-shortcuts.md).

## Check it worked

- The sidebar shows **Home**, and your message and its reply are in the chat.
- **Settings → Models** shows your provider and model; **Test** reports `Works`.
- `~/.tau` (`%USERPROFILE%\.tau` on Windows) now holds `config.json`, `venue.etch`, `identity.enc`, and `vault.salt`.

## Connect your tools

Your agent can already read public web pages. To let it work with the tools you use, open **Settings → Connections**:

- **Platforms**: paste a token for GitHub, Linear, Notion, Slack, and many more. Tau tests it at once and keeps it to that platform's address.
- **MCP servers**: add a remote MCP server, or sign in to one in your browser, and choose which of its tools your agents may use.
- **Web search**, a group under **Platforms**: add a Tavily or Exa key so your agent can search.

Start with read-only tokens. See [Connect your tools](../guides/connect-your-tools.md) for every step.

Once a chat has used anything private (your files, memory, or a connected tool), it shows an amber **Private** chip and asks you in the Inbox before it searches or opens a new site. See [Private chats](../concepts/private-chats.md).

## Opening it again

Tau shows a small **Welcome back** window before the main window: "Enter your passphrase to open Tau." Type it in **Passphrase** and choose **Open Tau** (or press **Enter**). The main window appears once your Home is ready. A wrong passphrase shows `That passphrase didn't work.` on that window, not in the log. If a file it needs is missing or damaged, the window says that instead and how to get back in ([Troubleshooting](../help/troubleshooting.md#vault-damaged)).

### Store your passphrase \{#store-your-passphrase}

The **Store my passphrase in plaintext on this computer** checkbox on the **Welcome back** window keeps your passphrase in `~/.tau/unlock.passphrase` so Tau can open without asking. It is stored as plain text, protected only by your computer account: anyone who can read files as your account can open Tau. Use it only on a computer and account you trust. Untick it at the next open to delete the file.

With it stored, **Settings → General → Startup → Open Tau with my stored passphrase, without asking** opens Tau at launch without the window, and the `--unlock` flag can start Tau unattended (see the install page for your system). A stored passphrase is never included in Tau's own backups.

### Change your passphrase \{#change-your-passphrase}

Open **Settings → Vault** (**Vault → Passphrase** in the sidebar layout). Under **Change passphrase**, enter your current passphrase, then the new one twice, and choose **Change passphrase**. Tau does not restart, and your recovery phrase stays the same. A passphrase stored on this computer is forgotten, so tick the box again at the next open if you still want it. For what happens to your backups, see [Change your passphrase](../guides/backups-and-recovery.md#change-passphrase).

### Forgot your passphrase \{#forgot-your-passphrase}

Choose **Forgot passphrase?** on the **Welcome back** window. In **Recover Tau**, enter your recovery phrase and a new passphrase twice, then choose **Recover**. Tau checks the phrase against your existing store before it changes anything, then reopens the store with the new passphrase. Your chats, memory, and saved API keys come back as they were.

### Lock

**Lock** asks for the passphrase again. Choose **Settings → General → Account → Lock**, or **Lock** in the menu under your name at the top right, or press **Cmd+L** (Ctrl+L). Tau keeps running behind the **Welcome back** window: named tokens you made for outside tools keep working, and a kept login for local tools is removed until you open Tau with the passphrase again. Lock always asks, even with a stored passphrase.

To stop Tau completely, choose **Quit Tau** (**Cmd+Q**, Ctrl+Q). Closing the window also quits, unless you ticked **Keep running in the tray when I close the window** in **Settings → General → System tray**.

## If it goes wrong

- `That passphrase didn't work.`: [Wrong passphrase](../help/troubleshooting.md#passphrase-didnt-work).
- Tau says it is already running: [Already running](../help/troubleshooting.md#already-running).
- A model test fails: [Model test results](../help/troubleshooting.md#model-test-not-working).
- Anything else: [Troubleshooting](../help/troubleshooting.md).

Next: [connect your tools](../guides/connect-your-tools.md), [connect Claude Code](../guides/connect-claude-code.md) or [another MCP client](../guides/connect-other-mcp-clients.md), [write a skill](../guides/write-a-skill.md), or read how [your agent](../concepts/your-agent.md) and the [security model](../concepts/security-model.md) work.
