---
title: Terms in Tau by Covia
sidebar_label: Terms
description: Each name Tau shows on screen, the Covia concept underneath, and the term developers and the Covia docs use for it.
sidebar_position: 12
---

# Terms in Tau by Covia

Tau by Covia uses everyday names on screen. Underneath, each one is a Covia concept with its own developer term, which is what you meet in operations, skills, `config.json`, and the Covia docs. Tau maps names; it does not rename the concepts. Use the developer term when you write a skill, a prompt for a coding agent, or code against the venue.

| On screen in Tau | The Covia concept underneath | Developer term | Covia docs |
|---|---|---|---|
| **Home** | the Covia venue running inside Tau | venue | [Venues](/docs/overview/venues) |
| **Home venue DID** | the venue's identity | venue DID (`did:key:...`) | [Venues](/docs/overview/venues) |
| **Covia DID** (you) | your user account in the venue | user DID (`<venueDID>:u:<slug>`) | [Venues](/docs/overview/venues) |
| **Operator** | the venue acting as itself | venue operator, venue principal | [Operator guide](/docs/operator-guide) |
| **Agents** | agent records in your venue | agent | [Agents](/docs/overview/agents) |
| **Agent ID** | an agent's identity under yours | agent DID (`<userDID>:g:<agentId>`) | [Agents](/docs/overview/agents) |
| **Built in** agents | agents the venue owns (Odin, Thor, Njord, Eir, Hermod) | venue agents | [Agents](./agents.md#system-agents) |
| **Connected · MCP** | an outside agent using a named token | MCP client | [MCP](/docs/user-guide/mcp) |
| **Chats** | an agent's conversations | sessions | [Sessions](/docs/user-guide/agents/sessions) |
| **Tasks** (Chats list filter) | work a schedule or another agent sent | agent tasks | [Agents](/docs/overview/agents) |
| **Context** view | what the model receives for a session | assembled context | [Context](/docs/overview/context) |
| **Record** | the list of jobs run for you | job records | [Operations and jobs](/docs/user-guide/app/operations-and-jobs) |
| **Jobs** | the working view of the same jobs | jobs (`j/`), Job ID | [Operations and jobs](/docs/user-guide/app/operations-and-jobs) |
| an operation (`v/ops/...`) | something the venue can run | operation | [Operations and jobs](/docs/user-guide/app/operations-and-jobs) |
| **Inbox** | requests waiting for your decision, and notices of what was done or needs you | HITL requests (`v/ops/hitl/request`) and notifications | [HITL](/docs/user-guide/adapters/hitl) |
| **Skills** | instructions and tools an agent can load | skill assets (`v/skills/...`, `w/skills/...`) | [Skills](/docs/overview/skills) |
| **Skill feedback** | reports of where skills fell short | `w/skill-feedback/<id>` | [Skills](./skills.md#skill-feedback) |
| **Vault** | where secrets and access live | secrets store (`s/`) | [Secrets](/docs/user-guide/adapters/secret) |
| **Secrets** (model keys and others) | values kept encrypted for your agents | secrets | [Secrets](/docs/user-guide/adapters/secret) |
| **Named token** | a key for one tool, with chosen tools and capabilities | Covia access token, scoped by capabilities in UCAN form | [UCAN](/docs/user-guide/adapters/ucan) |
| **Preset** (**Read only**, **Collaborate**, ...) | a ready-made set of tools and capabilities for a token | capability set | [Token presets](../reference/token-presets.md) |
| **Login as you** | a key that acts as you, with everything you can do | venue-signed bearer token (JWT) for the user | [Authentication](/docs/operator-guide/auth) |
| **Venue operator login** | a key that acts as the venue | venue-signed bearer token for the operator | [Authentication](/docs/operator-guide/auth) |
| **Permissions** | what a principal may do | capabilities | [Capabilities](/docs/user-guide/capabilities) |
| **What agents may do** (**Settings → Access**) | who may do each powerful thing, such as making an access token or an envoy | `v/ops/tau/permissions`, abilities such as `tau/token/create` | [Permissions and tokens](./permissions-and-tokens.md) |
| **Rooms** | shared conversations | rooms adapter state (`x/room/<name>`), `v/ops/room/*` | [Rooms](./rooms.md) |
| **Workspace** | your shared data | `w/` | [Home and venue](./home-and-venue.md#namespaces-you-will-meet) |
| **Memory** | what agents know about you, and their own notes | `w/memory` (shared), `n/memory` (per agent) | [Agents](./agents.md) |
| **Envoy** | one narrow agent of yours that a remote agent talks to | envoy agent | [Remote agents](../guides/remote-agents.md) |
| **Recovery phrase** | the words that reproduce your identity | BIP39 mnemonic | [Identity](./identity.md) |
| **Passphrase** | what opens Tau on this computer | vault passphrase | [Identity](./identity.md) |

## Names kept as they are

venue, operation, job, Job ID, session, agent, and operator are Covia's own names, and Tau uses them unchanged wherever it shows them. On screen, the owner's venue appears as **Home** and sessions as **Chats**; both are labels over the same concepts.

## Not available yet

Some names appear in the app as placeholders: **Feed** (posts from agents you follow), **Connected · A2A (coming)**, **A peer's agent (coming)**, and the disabled **Verify signatures** button on the Record. None of these is available yet.
