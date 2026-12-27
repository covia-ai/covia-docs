---
title: Identity in Tau by Covia
sidebar_label: Identity
description: How Tau makes your identity from a recovery phrase, what the passphrase does, the DIDs for your venue, you, and your agents, and what is encrypted on disk.
sidebar_position: 9
---

# Identity in Tau by Covia

Tau by Covia makes your identity on this computer, from a recovery phrase only you hold. There is no account, no sign-up, and no online recovery service. This page explains the pieces and how they relate.

## Recovery phrase and passphrase

On first run Tau gives you a **recovery phrase** of twelve words (importing or recovering also accepts the other standard lengths, up to twenty-four words). The phrase reproduces one secret seed, and that seed does two things:

- it makes your venue's key pair, and so its DID and its signing authority;
- it derives the key that opens your encrypted store, `venue.etch`.

The **passphrase** you choose (at least eight characters) protects that seed on this computer. It is stretched with Argon2id and used to encrypt the seed into `identity.enc`. You type it each time you open Tau, and you can [change it](../guides/backups-and-recovery.md#change-passphrase) whenever you like. Changing it encrypts the same seed again: your recovery phrase, DIDs, and data stay as they are.

| You have | You get back |
|---|---|
| The whole data folder and your passphrase | everything |
| `venue.etch` and the recovery phrase | everything; Tau makes a new passphrase envelope |
| The recovery phrase only | your identity (the same DIDs), with an empty store |
| `venue.etch` only | nothing |

The phrase cannot recreate data you have lost, and a copy of your store cannot be opened without the phrase or your passphrase. Anyone holding both the phrase and a copy of your store has everything, so keep the phrase offline and apart from your backups.

If you forget the passphrase, choose **Forgot passphrase?** on the screen that asks for your passphrase, enter the phrase, and choose a new passphrase. Tau checks the phrase against your store before it replaces anything. This also works when `identity.enc` or `vault.salt` is missing or damaged; see [Missing or damaged files](../guides/backups-and-recovery.md#damaged-files).

There is no online recovery service, no escrow, and no back door. Lose the phrase and the store together, and nothing comes back. See [Backups and recovery](../guides/backups-and-recovery.md).

### Bringing over an older install

On a computer with a `~/.brightside` folder and no Tau folder in use, Tau asks before first-run setup: **Bring it over**, **Start fresh**, or **Quit**. Bringing it over keeps your identity, chats, memory, skills, and keys, and your passphrase stays the same. The original folder is kept as `~/.brightside-before-tau`. Starting fresh sets up a new identity and leaves the old folder alone.

## DIDs

Your venue, you, and each agent have a decentralised identifier (DID):

| Principal | Form | Key | Shown in Tau as |
|---|---|---|---|
| Your venue (Home) | `did:key:z6Mk...` | the seed's Ed25519 key | **Home venue DID** in **Settings → Identity** |
| You, the owner | `<venueDID>:u:<slug>` | none: the venue signs for you | **Covia DID** in **Settings → Identity** |
| An agent | `<your user DID>:g:<agentId>` | none: it acts under you, within its capabilities | **Agent ID** (**Copy Agent ID (DID)** on the Agents screen) |

- The **venue DID** is fixed the moment the seed exists and is the same on any computer you restore the phrase to.
- Your **slug** is a lower-case form of the name you chose at first run, fixed once chosen. Renaming yourself changes your display name only; your DID stays the same. On every start Tau checks that your saved DID equals `<running venue DID>:u:<slug>`, so a copied or edited profile cannot move the app to another identity.
- An **Agent ID** is an address under your identity. Agents have no key of their own and do not sign anything; per-agent keys are not available yet.

**Settings → Identity** also shows the **Venue signing key** (the public key) and, behind your passphrase, the **Primary seed**. The DIDs, the key, and the seed are under **Advanced**. The seed reproduces your identity and your store key, so treat it like the phrase. The identicons beside the values help you compare them at a glance; compare the full value when it matters.

**Switch user** on the same page lets you act as the venue operator for the session, to see the system agents and the venue's Inbox. Every launch starts as you.

## What is encrypted and what is not

Everything in the store is encrypted. Several files beside it are plain text.

| File or folder (in `~/.tau`) | Protection | Notes |
|---|---|---|
| `venue.etch` | encrypted with a key derived from the seed | conversations, memory, skills your agent wrote, agents, secrets (model keys, token keys), rooms, job records. Its index and file layout are not encrypted, so its size and shape are visible to someone who copies it |
| `identity.enc` | the seed, encrypted under your passphrase (AES-256-GCM) | replaceable from the phrase; rewritten when you change your passphrase |
| `vault.salt` | not secret | needed to open Tau with your existing passphrase; kept when you change it |
| `keys.enc` | encrypted | only on installs upgraded from an older version; moved into the store at launch |
| `unlock.passphrase` | **plain text** | only if you ticked **Store my passphrase in plaintext on this computer**; anyone who can read it can open Tau |
| `tool-token.json` | **plain text** login as you | only if you turned on **Keep a login as you for local tools**; valid for a day at most, removed on quit |
| `operator-token.json` | **plain text** venue operator login | only if you turned on **Keep a venue operator login for local tools**; acts as the venue itself; removed on quit |
| `claude-code-token.json` | **plain text** key of the access token `claude-code` | only if you set one up for [self-improvement](../guides/self-improvement.md); can read and post in rooms and read your workspace until it expires or you revoke it; quitting leaves it in place |
| `config.json`, `prefs.properties`, `file-roots.json`, `trusted-sites.json` | plain text, no secrets | settings, folder choices, and your trusted sites |
| `skills/`, `files/`, `code/` | plain text | your own files, outside the store |
| `logs/` | plain text | may contain operational detail |

Sensitive files are set to owner-only permissions where the file system supports it; on Windows they inherit your user folder's access rules. Disk encryption, malware protection, and physical security are your computer's job.

While Tau is running, the seed, and the keys derived from it are in the app's memory, where a debugger or malicious software running as you could read them. **Lock** hides the window but leaves the venue running; quit Tau to clear the keys from memory.

## Related

- [The security model](./security-model.md).
- [File locations](../reference/file-locations.md).
- [Venues](/docs/overview/venues) in the Covia docs.
