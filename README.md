<p align="center">
  <img src=".claude-plugin/icon.png" alt="Nirvani" width="96" height="96">
</p>

# Nirvani for Claude

Run your Nirvani workspace from Claude in plain language. Find and update contacts, move deals through pipelines, check calendar availability and book appointments, read conversations, and send SMS or email to a contact. Every action runs as you, inside the workspace you choose, with the permissions you grant at sign-in.

This repository is the official Claude plugin for Nirvani. It connects Claude to the Nirvani remote MCP server at `https://mcp.nirvani.ai/mcp` and adds the `nirvani-workspace` skill, which teaches Claude how to work safely with your workspace data.

[![CI](https://github.com/Nirvani-Company/nirvani-claude-plugin/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Nirvani-Company/nirvani-claude-plugin/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-informational.svg)](LICENSE)

## Install

### Claude Code

Claude Code 2.1.275 or later:

```
/plugin install nirvani --marketplace Nirvani-Company/nirvani-claude-plugin
```

Earlier versions take two steps:

```
/plugin marketplace add Nirvani-Company/nirvani-claude-plugin
/plugin install nirvani@nirvani
```

The first time Claude calls a Nirvani tool, it opens the Nirvani sign-in page in your browser.

### Claude on the web, desktop and mobile

Add Nirvani as a connector: open **Settings**, then **Connectors**, choose **Add custom connector**, and enter `https://mcp.nirvani.ai/mcp`. On Team and Enterprise plans an owner adds the connector once for the organization.

## Before you connect

Your email must belong to a Nirvani workspace that is enabled for Claude. Your Nirvani admin enables the workspace and adds members. If sign-in says your email is not recognized, ask your admin to add you.

## Sign in

1. Enter your work email on the Nirvani sign-in page, then the six digit code sent to that address.
2. Pick your workspace if you belong to more than one.
3. Review the permissions and choose **Allow**.

| Permission | Scope | What it allows |
| --- | --- | --- |
| Read | `nirvani:read` | Search and read contacts, deals, pipelines, calendars, appointments and conversations. |
| Write | `nirvani:write` | Create and change contacts and deals, book appointments, and send messages. |

Sign-in uses OAuth 2.1 with PKCE (S256). Claude receives a scoped access token only: never your sign-in code, and never your workspace's platform credentials.

## What you can ask

- "Find Dana Ortiz and show me her open deals."
- "Move the Lakeside Dental deal to Proposal Sent and set the value to 6,000."
- "What times are free on the consultation calendar next Tuesday? Book Sam Lee at the first one."
- "Read my last conversation with Jordan and draft a reply."
- "Add the tag `vip` to everyone I talked about above."

Before any change, Claude states exactly what will change and asks you to confirm. After a change, it reports the record id.

## Tools

The connector exposes 47 tools: 27 read tools that never change data, and 20 write tools that change customer records, send real messages, or bill customers.

### Read

| Tool | What it does |
| --- | --- |
| `nirvani_whoami` | Show which Nirvani workspace and user this connection acts as, and what it is allowed to do. |
| `nirvani_contacts_search` | Find contacts by name, email, phone, or company. |
| `nirvani_contact_get` | Read one contact's full profile by contact id. |
| `nirvani_contact_find_duplicate` | Check whether a contact with this email or phone already exists, before creating one. |
| `nirvani_contact_appointments_list` | List every appointment one contact has had or has booked, newest first. |
| `nirvani_appointment_get` | Read one appointment by id: its time, status, calendar, owner, and notes. |
| `nirvani_contact_notes_list` | Read the notes on one contact's timeline, newest first. |
| `nirvani_contact_tasks_list` | List the follow-up tasks on one contact, open tasks first. |
| `nirvani_users_list` | List the workspace's team members with their user ids, names, emails, and roles. |
| `nirvani_pipelines_list` | List sales pipelines and their stages with ids. |
| `nirvani_opportunities_search` | Find deals by name, pipeline, stage, status, or contact. |
| `nirvani_opportunity_get` | Read one deal by opportunity id: its stage, status, value, owner, and contact. |
| `nirvani_calendars_list` | List booking calendars in the workspace with ids. |
| `nirvani_calendar_events_list` | List appointments in a date range, optionally for one calendar or user. |
| `nirvani_calendar_free_slots` | List open booking slots for a calendar between two dates. |
| `nirvani_tags_list` | List every tag used in the workspace, so contacts are tagged with the names automations already key on. |
| `nirvani_custom_fields_list` | List the workspace's own contact and deal fields with their ids, types, and allowed options. |
| `nirvani_workflows_list` | List the workspace's automation workflows with their ids and whether they are published. |
| `nirvani_invoices_list` | Find invoices by status or contact, with amounts due and paid. |
| `nirvani_invoice_get` | Read one invoice by id: its line items, totals, status, and contact. |
| `nirvani_custom_values_list` | List the workspace's custom values, the shared merge fields such as the office phone or booking link that messages and templates fill in. |
| `nirvani_forms_list` | List the workspace's lead and intake forms with their ids. |
| `nirvani_form_submissions_list` | Read what people submitted on the workspace's forms, newest first, with each submitter's contact id and answers. |
| `nirvani_products_list` | List the products and services the workspace sells, with their ids. |
| `nirvani_payments_list` | List payments the workspace has received, newest first, with amount, status, payer, and what each was for. |
| `nirvani_conversations_search` | Find message threads, optionally for one contact or by text. |
| `nirvani_conversation_messages` | Read the recent messages in one conversation. |

### Write

| Tool | What it does |
| --- | --- |
| `nirvani_contact_create` | Create a new contact. |
| `nirvani_contact_update` | Change fields on an existing contact. Overwrites the fields you pass. |
| `nirvani_contact_add_tags` | Add one or more tags to a contact. |
| `nirvani_contact_remove_tags` | Remove one or more tags from a contact. Other tags stay as they are. |
| `nirvani_contact_task_create` | Create a follow-up task on a contact with a due date, optionally assigned to a team member. |
| `nirvani_contact_task_complete` | Mark a contact's task as done, or reopen it. |
| `nirvani_contact_task_update` | Change a contact's task: its title, details, due date, or the team member who owns it. |
| `nirvani_contact_workflow_add` | Enroll a contact in an automation workflow. The workflow then runs its steps, which can message the contact. |
| `nirvani_contact_workflow_remove` | Take a contact out of an automation workflow so its remaining steps do not run for them. |
| `nirvani_contact_add_note` | Add a plain text note to a contact's timeline. |
| `nirvani_contact_note_update` | Replace the text of an existing note on a contact's timeline. |
| `nirvani_opportunity_create` | Create a deal for a contact in a pipeline stage. |
| `nirvani_opportunity_update` | Move a deal to another stage, change its status, value, name, or owner. |
| `nirvani_invoice_create` | Create a draft invoice for a contact with line items, a due date, and an optional discount. Nothing is sent and nobody is charged. |
| `nirvani_invoice_send` | Send an invoice to its contact by email, text, or both, with a link to pay it. The customer receives it and it cannot be recalled. |
| `nirvani_invoice_record_payment` | Mark an invoice paid, in full or in part, for money received outside the invoice link: cash, check, card in person, or bank transfer. Nobody is charged. |
| `nirvani_invoice_void` | Void a sent invoice so it can no longer be paid; it stays on record as void. A draft that was never sent is discarded instead, since drafts cannot be voided. |
| `nirvani_appointment_book` | Book an appointment for a contact on a calendar. |
| `nirvani_appointment_update` | Reschedule an appointment, or change its status to confirmed, cancelled, showed, or no-show. |
| `nirvani_message_send` | Send an SMS or email to a contact from the workspace. The message is delivered to the contact and cannot be recalled. |

No tool charges a card or deletes records. Invoices are created as drafts and reach the customer only through `nirvani_invoice_send`. Forms, products, payments, custom values and invoice changes need the workspace to allow them on its connection; until it does, those tools say so and every other tool keeps working.

Every tool carries MCP annotations (`readOnlyHint`, `destructiveHint`), so Claude can require your approval before a write runs.

## Data and security

- **No local code.** The plugin contains a server reference and a skill. It installs nothing on your machine and runs no scripts.
- **One destination.** The plugin talks only to `mcp.nirvani.ai`. That server reads and writes records in your Nirvani workspace when you ask Claude to, and nothing else.
- **Scoped access.** Each connection is limited to one workspace and to the permissions you granted. A read-only connection cannot change data.
- **Revocable.** Remove the connector in Claude, or ask your Nirvani admin to remove your access, and the connection stops working at once.

Privacy policy: https://mcp.nirvani.ai/privacy. Security reports: see [SECURITY.md](SECURITY.md).

## Troubleshooting

| Message | Cause | Fix |
| --- | --- | --- |
| Email not recognized | Your email is not a member of an enabled workspace. | Ask your Nirvani admin to add you. |
| Connection is read-only | You connected without write access. | Reconnect Nirvani in Claude and allow write access. |
| Workspace connection needs attention | The workspace's platform connection must be renewed. | Your Nirvani admin reconnects it. Nothing on your side fixes it. |
| No longer enabled, or access was removed | The workspace or your membership was turned off. | Contact your Nirvani admin. |

## Support

- Documentation: https://mcp.nirvani.ai/docs
- Help: https://mcp.nirvani.ai/support or support@nirvani.ai
- Bugs and requests: [open an issue](https://github.com/Nirvani-Company/nirvani-claude-plugin/issues/new/choose)

## Versioning

Releases follow [Semantic Versioning](https://semver.org). Each release is tagged `nirvani--v<version>` and listed in [CHANGELOG.md](CHANGELOG.md) and on the [releases page](https://github.com/Nirvani-Company/nirvani-claude-plugin/releases).

## License

[MIT](LICENSE). Copyright 2026 Nirvani Company. Nirvani and the Nirvani logo are trademarks of Nirvani Company; the license does not grant rights to them.
