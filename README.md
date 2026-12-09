<p align="center">
  <img src=".claude-plugin/icon.png" alt="Nirvani" width="96" height="96">
</p>

# Nirvani for Claude

Run your Nirvani workspace from Claude in plain language. Find and update contacts, move deals through pipelines, check calendar availability and book appointments, read conversations, and send SMS or email to a contact. Create and send invoices and estimates, draft social posts, blog posts and email campaigns, ask for reports on cash, revenue, subscriptions, pipeline, deal owners, the team, lead sources, unanswered conversations, no-shows, calendar utilisation and tasks completed, and let a workspace admin run the owner controls: the team's access, pipelines, calendars and their reminders, templates, scheduling an email campaign, switching a workflow on or off, and the automations that follow up for you. Every action runs as you, inside the workspace you choose, with the permissions you grant at sign-in.

This repository is the official Claude plugin for Nirvani. It connects Claude to the Nirvani remote MCP server at `https://mcp.nirvani.ai/mcp` and adds twenty-seven slash commands for the daily workflows, eight skills that teach Claude each area of the workspace, and four agents that only read, for heavier analysis. All of it is plain markdown: no code runs on your machine.

Not on Claude? The same repository carries packages for Gemini CLI, Codex, Cursor and VS Code, and the connector serves the same 27 workflows to any MCP client. See [Use with other AI clients](#use-with-other-ai-clients).

[![CI](https://github.com/Nirvani-Company/nirvani-claude-plugin/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Nirvani-Company/nirvani-claude-plugin/actions/workflows/ci.yml)
[![License: proprietary](https://img.shields.io/badge/license-proprietary-informational.svg)](LICENSE)

## Run your day in one line

Install the plugin and these work straight away. Reads run freely. Anything that sends a message, sends an invoice, records a payment, deletes, publishes or changes an automation is shown to you as a draft or a plan first, and runs only after you say yes to that specific item.

### Commands

Every playbook, with a sentence to copy into any connected assistant, is also listed at [mcp.nirvani.ai/playbooks](https://mcp.nirvani.ai/playbooks).

In Claude Code, type the command. Everywhere else, ask for the same thing in plain words and the skills take over.

| Command | What you get |
| --- | --- |
| `/nirvani:first-run` | Start here. A first look at a newly connected workspace: contacts, the pipeline, the calendar, conversations waiting on a reply, money owed and which automations are on, then the three most useful things to do next, each with the sentence that starts it. Reads only. |
| `/nirvani:morning-brief` | Today in one screen: appointments, tasks due and overdue, conversations waiting on you, new contacts by source since yesterday, the open pipeline by stage with deals won and lost since yesterday, overdue invoices. Reads only. |
| `/nirvani:end-of-day` | The day closed out: deals won and lost today, payments collected, appointments held, then what slipped (overdue tasks, conversations waiting, appointments never marked) and the first three things for tomorrow. Reads only. |
| `/nirvani:pipeline-review` | The pipeline report plus the oldest open deals, with a suggested next action per stalled deal. Offers follow-up tasks, created after you confirm. |
| `/nirvani:cash` | What you are owed, overdue invoices by age, and what the invoice chaser did. Offers to draft reminders or record a payment, after you confirm. |
| `/nirvani:inbox` | Conversations waiting on you, longest wait first, with a drafted reply per thread. Sends only the ones you approve, one at a time. |
| `/nirvani:review-replies [how many]` | The reviews and comments waiting in your inbox, with a drafted reply for each. A reply cannot be posted to a review site from here, so each one is a draft you post from the workspace. A private message to the reviewer is sent only on its own yes. |
| `/nirvani:new-lead <details>` | Duplicate check, contact created or updated, deal opened in the right stage, follow-up task added, free appointment slots offered. |
| `/nirvani:new-client <details> [first meeting]` | A new client onboarded: the contact, the business they belong to, a deal, follow-up tasks and a first appointment. One plan in four groups, and each group runs only after you confirm that group. |
| `/nirvani:after-call <contact> <what happened>` | Note logged, tasks completed or created, deal stage moved, follow-up message drafted for your approval. |
| `/nirvani:book <contact> <when>` | Free slots found, two or three proposed, the one you choose booked. |
| `/nirvani:no-shows` | The no-show report and the 10 most recent missed appointments with their contacts, with a drafted rebooking message per person for your approval. |
| `/nirvani:invoice <contact or deal>` | A draft invoice from the deal or your line items, totals shown, sent only on a clear yes. |
| `/nirvani:quote-to-cash <customer> [line items]` | One customer from a quote to money on record: a draft estimate, then a draft invoice made from it, then a payment you already received. Each stage, and each send, runs on its own yes, and you can stop after any stage. |
| `/nirvani:win-back [days] [offer]` | Past customers who have gone quiet: a won deal or a paid invoice, and no message or appointment on record for 90 days or the number you give. Up to 20, each with a drafted outreach, sent only on your yes, one at a time. |
| `/nirvani:week-review` | The last 7 days: deals won and lost with win rate, cash collected, lead sources, no-show rate, tasks completed and slipped. Ends with three specific things to do next week. Reads only. |
| `/nirvani:owner-report [7 or 30]` | One page for the account owner on the last 7 or 30 days: revenue collected, what is owed and overdue, the pipeline and win rate per owner, lead sources, the no-show rate, the team's work, and what the automations did. Reads only. |
| `/nirvani:contact <name, email or phone>` | A 360 view of one person: profile, do not disturb, deals, appointments, tasks, notes, recent messages, invoices. Reads only. |
| `/nirvani:deal-desk <deal>` | Everything Nirvani holds about one deal on one page before a call: the deal, its contact and business, notes, tasks, the conversation, appointments, estimates and invoices, ending with three talking points drawn only from what was read. Reads only. |
| `/nirvani:clean-up` | A data hygiene audit: likely duplicate contacts, contacts with no email and no phone, deals with no value or owner, long overdue tasks, past appointments never marked. Audits first, then fixes one group at a time on your yes. |
| `/nirvani:automations` | All seven automations in one table, and a guided switch-on for a workspace admin that walks the checks, shows the preview (for the invoice chaser, how many overdue invoices get a reminder at the next run), and uses your own message text. |
| `/nirvani:content <topic>` | A social post and a blog post drafted from your brief and saved as drafts. Never publishes. Schedules the blog post only when you ask for that and confirm the exact time. |
| `/nirvani:setup-check` | Who you are connected as, which areas the workspace has not granted, your calendars, pipelines, team, phone numbers and custom fields, and what is missing. Reads only. |
| `/nirvani:customize [area]` | Make the workspace yours, one area at a time: tags, custom fields and custom values, pipelines and stages, calendars with groups, rooms and equipment, appointment reminders, email templates, invoice templates, products with prices and collections, and trigger links. It reads each area first and runs each change on your yes to that item. Many changes are for a workspace admin; a new reminder is saved switched off. |
| `/nirvani:team-access-review [focus]` | Who on the team can see and do what: every member's role and permission switches side by side, what stands out, and a numbered plan of suggested changes. For a workspace admin. Reads only. |
| `/nirvani:cleanup-duplicates [name, email or phone]` | Contacts that are likely the same person, shown pair by pair. On your yes for one pair, the missing details and tags are copied onto the contact you keep. There is no merge: the other contact's history stays where it is, and deleting it is a separate, permanent step for a workspace admin. |
| `/nirvani:month-close [days]` | The month closed on one page: revenue collected and refunds, recurring revenue with new, cancelled and past-due subscriptions, what is overdue, and up to five next steps. Reads only. |

### Skills

Claude loads these by topic, so it knows the tools, the lookups and the pitfalls of the area you are working in.

| Skill | Covers |
| --- | --- |
| `nirvani-workspace` | The core rules: find the id first, confirm before any change, writes that are sent once, do not disturb, error answers. Also the owner controls for a workspace admin: the team, pipelines, tags, custom fields with their folders and custom values. Holds the "Make it yours" walk-through for customizing a workspace. |
| `nirvani-sales` | Contacts, deals, tasks, businesses, followers, a contact's timeline, links between records and the bulk tools. |
| `nirvani-inbox` | Conversations, sending a message or a saved email template, creating and changing email templates, do not disturb, scheduled messages, call recordings and transcripts. |
| `nirvani-scheduling` | Calendars and their setup, calendar groups, rooms and equipment, the messages a calendar sends by itself, free slots, booking, blocked time, appointment notes, no-shows and calendar utilisation. |
| `nirvani-billing` | Invoices, estimates, recurring invoices, payments, subscriptions, orders and fulfilment, products and prices, stock, product collections, invoice templates with their late fees, estimate templates, the invoice and store settings, coupons and documents. |
| `nirvani-marketing` | Social posts, blog posts and scheduling one, media, trigger links, funnels, surveys, forms, email campaigns from draft to check, schedule and test send, email templates, and the social and campaign statistics. |
| `nirvani-reports` | The eleven reports: what each number means and its stated limits. |
| `nirvani-automations` | The seven automations: what each does, its safeguards, and the status-then-settings flow. |

### Agents

Four agents that only read, for heavier jobs. Each reads, analyses and reports back, and what it recommends you approve in the main conversation. Each agent is instructed to call read tools only, and the repository checks fail if an agent file names a write tool. That is an instruction backed by a check, not a technical lock: your connection's own permissions still decide what can be written, and a connection signed in with read access only cannot change anything.

| Agent | What it returns |
| --- | --- |
| `nirvani-pipeline-analyst` | Deal and revenue analysis: where deals stall, which to act on, and what the numbers do and do not support. |
| `nirvani-collections` | A prioritised collections list with a drafted reminder per customer. Drafts only. |
| `nirvani-inbox-triage` | Waiting conversations ranked by urgency, with a drafted reply for each. Drafts only. |
| `nirvani-data-auditor` | A data hygiene audit with a scorecard, findings by group and recommended fixes. Recommends only. |

### How it stays safe

- One confirmation per customer-facing send. Nothing is sent in a batch.
- Do not disturb is checked before a message is drafted, and a channel that is off stays off.
- A send or a new task is attempted once. When Nirvani does not confirm it, Claude checks before trying again, so nothing goes out twice.
- Drafts are labelled drafts. Claude does not make up customer details, amounts or message text and present them as yours.
- Tools that are destructive or for a workspace admin only are named as such before they are used.
- A message a calendar sends by itself reaches real customers. Before one is added or changed, Claude shows the exact wording, the channel, who receives it and when it goes out, and waits for the admin's yes.
- An email campaign is scheduled, and a workflow is switched on, only by a workspace admin and only after the confirmations the tool asks for: the campaign's name, the number of recipients and a short code for its content, or the workflow's name and the number of its email and text message steps. There is no send now.
- A bulk change starts as a dry run that changes nothing. You see every record it would touch, 50 at most, before the real run.
- When a change you confirm can set off an automation that reaches a customer (a new contact with speed to lead on, a deal marked won with won deal invoicing on, an appointment marked showed or no-show), Claude says so in the plan before you say yes.
- When your workspace has not granted an area, Claude says so and carries on with the rest.
- Every report number comes with its limit. "Waiting" means the newest message is from the contact, not that nobody replied.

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

## Use with other AI clients

The Nirvani server at `https://mcp.nirvani.ai/mcp` works with any client that supports remote MCP. This repository also carries a package for four of them, so the same guidance reaches models that are not Claude. Each package is a server address plus text files; none runs code on your machine.

Every package rests on the same two things. The **core rules** come from one file, [rules/nirvani-rules.md](rules/nirvani-rules.md), and each client's copy holds it word for word (the repository checks fail when one differs). The **27 workflows** come from the connector's `nirvani_playbook` tool, so no client needs this plugin's commands.

| Client | What it installs | How to install | Verification status |
| --- | --- | --- | --- |
| Gemini CLI | An extension: the Nirvani server, the core rules as its context file (`GEMINI.md`), and 27 commands named like the Claude ones (`/nirvani:morning-brief` and so on) that each fetch the matching playbook. | `gemini extensions install https://github.com/Nirvani-Company/nirvani-claude-plugin`, then `/mcp auth nirvani` to sign in. | Format confirmed against the Gemini CLI documentation and source on 2026-11-30 (`gemini-extension.json`, `httpUrl`, `contextFileName`, TOML commands under `commands/`). Not installed or run by us. |
| Codex | The Nirvani server entry for `~/.codex/config.toml`, and an `AGENTS.md` with the core rules to add to your own project. | [codex/README.md](codex/README.md) | Config keys and commands confirmed against the Codex source on 2026-11-30. Where Codex reads `AGENTS.md` from was not checked again. Not run by us. |
| Cursor | The server entry for `.cursor/mcp.json`, and a rule file for `.cursor/rules`. | [clients/README.md](clients/README.md#cursor) | Unverified: built from a search summary of Cursor's documentation, which could not be reached. Not run by us. |
| VS Code (GitHub Copilot) | The server entry for `.vscode/mcp.json`, and the core rules for your instructions file. | [clients/README.md](clients/README.md#vs-code-github-copilot) | Server entry confirmed against the VS Code documentation source on 2026-11-30. The instructions file location is unverified. Not run by us. |

Notes on the layout:

- **Gemini CLI reads this repository's root as the extension**, so `gemini-extension.json` and `GEMINI.md` sit at the root. Its commands are TOML files and Claude's are Markdown files in the same `commands/` folder. To keep them apart, the Gemini ones sit in `commands/nirvani/`: Gemini CLI reads only `.toml` files there and names each one after its folder, which gives the same `/nirvani:<name>` Claude Code uses. Claude Code reads only the `.md` files.
- **Gemini CLI also loads `skills/` and, as a preview feature, `agents/` from an extension.** The files here were written for Claude and carry a name and a description, which is what Gemini CLI's loader asks for, but how they behave there was not tested. An agent loaded that way gets every tool of the session, so its read-only rule is an instruction, as it is in Claude.
- **There is no `AGENTS.md` at the root on purpose.** Codex, Cursor and other agents read a root `AGENTS.md` as instructions for work on the repository they are opened in. This repository is something you install from, not a project you work in, so the rules are in `codex/AGENTS.md` for you to add to your own project.
- **Editors get the `?toolsets=core` address** by default, because they limit how many tools a chat can use. See [Toolsets](#toolsets-fewer-tools-for-clients-with-a-cap).

Any other client: add `https://mcp.nirvani.ai/mcp` as a remote MCP server, sign in, and ask for a workflow in plain words. The assistant finds `nirvani_playbook` on its own, and the server sends the core rule (confirm before any write) with its instructions.

## Before you connect

Your email must belong to a Nirvani workspace that is enabled for Claude. Your Nirvani admin enables the workspace and adds members. If sign-in says your email is not recognized, ask your admin to add you.

## Sign in

1. Enter your work email on the Nirvani sign-in page, then the six digit code sent to that address.
2. Pick your workspace if you belong to more than one.
3. Review the permissions and choose **Allow**.

| Permission | Scope | What it allows |
| --- | --- | --- |
| Read | `nirvani:read` | Search and read contacts, deals, tasks, calendars, appointments, conversations, invoices, payments, products, documents, marketing content and workspace setup, and run the reports and automation status checks. |
| Write | `nirvani:write` | Create and change contacts, deals, tasks and appointments, send messages, invoices, estimates and documents, create posts and other content, and remove the records listed under [Tools](#tools). Some writes are for a workspace admin only. |

Sign-in uses OAuth 2.1 with PKCE (S256). Claude receives a scoped access token only: never your sign-in code, and never your workspace's platform credentials.

## What you can ask

- "Find Dana Ortiz and show me her open deals."
- "Move the Lakeside Dental deal to Proposal Sent and set the value to 6,000."
- "What times are free on the consultation calendar next Tuesday? Book Sam Lee at the first one."
- "Read my last conversation with Jordan and draft a reply."
- "Add the tag `vip` to everyone I talked about above."
- "Draft an invoice for Lakeside Dental for the onboarding package, due in 14 days, and show it to me before it goes out."
- "Who has been waiting longest for a reply?"
- "What would the invoice chaser do if I switched it on?"

Before any change, Claude states exactly what will change and asks you to confirm. After a change, it reports the record id. For the workflows you run every day, use the [commands](#commands) above.

## Make it yours

A new workspace comes with generic settings. Run `/nirvani:customize` to make it your own, or `/nirvani:customize tags` for one area. Outside Claude Code, say "Use Nirvani to help me make my workspace mine." and the connector's `customize` playbook runs the same walk. Claude takes one area at a time: it reads what is there first, shows a short summary, asks what you want to add, rename or remove, shows the exact plan, and runs each change only on your yes to that item. One change per yes. The `nirvani-workspace` skill carries the same order.

Most of these writes are for a workspace admin only. `nirvani_whoami` shows your role. The Type column under [Tools](#tools) marks each one.

| Step | Read first | Then, on your yes |
| --- | --- | --- |
| 1. Tags | `nirvani_tags_list` | `nirvani_tag_create` adds a tag. Renaming with `nirvani_tag_update` and deleting with `nirvani_tag_delete` are admin only. |
| 2. Custom fields and folders | `nirvani_custom_fields_list` for contact and deal fields. `nirvani_object_schemas_list` for businesses and custom objects, then `nirvani_custom_field_folders_list` for their folders. | `nirvani_custom_field_create`, `nirvani_custom_field_update` and `nirvani_custom_field_delete`, all admin only. Folders: `nirvani_custom_field_folder_create`, `nirvani_custom_field_folder_update` and `nirvani_custom_field_folder_delete`, all admin only. |
| 3. Custom values | `nirvani_custom_values_list` | `nirvani_custom_value_create`, `nirvani_custom_value_update` and `nirvani_custom_value_delete`, all admin only. A changed value is overwritten everywhere it is used, straight away. |
| 4. Pipeline stages | `nirvani_pipelines_list` | `nirvani_pipeline_create` for a new pipeline with its stages, `nirvani_pipeline_update` to rename, add or remove stages. Both admin only. A stage that holds a deal cannot be removed. |
| 5. Calendars and groups | `nirvani_calendars_list`, `nirvani_calendar_get`, `nirvani_calendar_groups_list` | `nirvani_calendar_create` and `nirvani_calendar_update`. Groups: `nirvani_calendar_group_create`, `nirvani_calendar_group_update` and `nirvani_calendar_group_delete`. All admin only. |
| 6. Rooms and equipment | `nirvani_calendar_resources_list` (rooms and equipment are listed separately), `nirvani_calendar_resource_get` | `nirvani_calendar_resource_create`, `nirvani_calendar_resource_update` and `nirvani_calendar_resource_delete`, all admin only. Once a room or a piece of equipment serves a calendar, that calendar can only be booked while it is free. |
| 7. Appointment reminders | `nirvani_calendar_notifications_list` for one calendar | `nirvani_calendar_notification_create`, `nirvani_calendar_notification_update` and `nirvani_calendar_notification_delete`, all admin only. These message real customers: Claude shows the exact wording, the channel, who receives it and when it goes out, and gets the admin's yes first. |
| 8. Email templates | `nirvani_email_templates_list` | `nirvani_email_template_create` saves a new template and sends nothing. Changing one with `nirvani_email_template_update` and deleting one with `nirvani_email_template_delete` are admin only. |
| 9. Invoice templates | `nirvani_invoice_templates_list`, `nirvani_invoice_template_get`, and `nirvani_invoice_settings_get` for the terms and number prefixes already set | `nirvani_invoice_template_create` and `nirvani_invoice_template_update`. No invoice is made or sent. The walk deletes no template: `nirvani_invoice_template_delete` does that outside it, admin only and for good. |
| 10. Products, prices and collections | `nirvani_products_list`, `nirvani_product_get` for one product's prices, `nirvani_product_collections_list`, `nirvani_product_collection_get`, and `nirvani_store_settings_get` for the store's settings | `nirvani_product_create`, `nirvani_price_create` and `nirvani_product_update`. Changing a price with `nirvani_price_update`, and deleting with `nirvani_price_delete` or `nirvani_product_delete`, are admin only. Collections: `nirvani_product_collection_create` and `nirvani_product_collection_update`. Deleting one with `nirvani_product_collection_delete` is admin only and deletes no product. |
| 11. Trigger links | `nirvani_trigger_links_list` | `nirvani_trigger_link_create` adds a link. Changing one with `nirvani_trigger_link_update` and deleting one with `nirvani_trigger_link_delete` are admin only. A deleted link stops leading anywhere in messages already sent. |

What to know before you start:

- **Reminders reach customers.** A calendar notification that is switched on goes out automatically for every appointment on that calendar. The create tool has to be told whether it starts switched on or off. The command saves a new one switched off unless the admin says, in so many words, to start it straight away.
- **Email templates on some connections.** On some workspace connections a change to an email template can only replace the whole body, and the stored body cannot be read first or read back. The tool says which applies, and names anything it did not change. A template made in the design editor keeps its design and is changed in the workspace.
- **Field folders exist for businesses and custom objects only.** Folders of contact and deal fields are arranged in the workspace's settings.
- **A contact or deal field's choices cannot be changed by any tool.** `nirvani_custom_field_update` renames a field or changes its placeholder, and nothing else. Agree every choice before the field is created.
- **Read-only settings.** The invoice settings and the store settings can be read here and are changed in the workspace's own settings.
- **Nothing here sends a message, charges a card, takes a payment or sends an invoice.** Templates, products, prices and collections are setup only. The command refunds nothing, cancels no subscription and touches no user or password.
- **Deletes are permanent.** Each one is named, with what goes with it, and runs on its own yes. The walk deletes no invoice template, and no tool removes a kind of link.
- **Not an admin?** You get every read and summary, the few changes open to any member with write access, and a plain note of what an admin has to do for the rest.

## Tools

The connector exposes 259 tools: 111 read tools that never change data, and 148 write tools that change customer records, send real messages, bill customers, or change how the workspace is set up.

The tables below group the tools by area. The **Type** column says what each tool is:

- **Read**: never changes data.
- **Write**: creates or changes something.
- **destructive**: the write overwrites or removes something, switches something on that keeps acting, or sends something that cannot be recalled. 109 of the 148 write tools carry this mark.
- **admin only**: only a workspace admin can run it. Any other member is refused before anything changes. 63 write tools carry this mark, and [Owner controls](#owner-controls-what-needs-a-workspace-admin) lists them. `nirvani_whoami` shows your role.

### Workspace and contacts

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_whoami` | Read | Show which Nirvani workspace and user this connection acts as, and what it is allowed to do. |
| `nirvani_playbook` | Read | Get the ready-made, step-by-step playbook for a common job, such as a morning brief, inbox triage, a new lead, quote to cash or an owner report. Without a name it lists the 27 playbooks. Reading one changes nothing. |
| `nirvani_contacts_search` | Read | Find contacts by name, email, phone, or company. |
| `nirvani_contact_get` | Read | Read one contact's full profile by contact id. |
| `nirvani_contact_find_duplicate` | Read | Check whether a contact with this email or phone already exists, before creating one. |
| `nirvani_contact_notes_list` | Read | Read the notes on one contact's timeline, newest first. |
| `nirvani_users_list` | Read | List the workspace's team members with their user ids, names, emails, and roles. |
| `nirvani_businesses_list` | Read | List the businesses (companies) the workspace keeps on record, with their ids, contact details, and addresses. |
| `nirvani_business_get` | Read | Read one business by id: its name, phone, email, website, and address. |
| `nirvani_object_schemas_list` | Read | List the kinds of records the workspace keeps, such as businesses and its own custom objects, with the key each one goes by. With a key, shows that one object's fields. |
| `nirvani_object_records_search` | Read | Find records of one object, such as businesses or a custom object, by text in its searchable fields. |
| `nirvani_object_record_get` | Read | Read one record of an object by id, with its field values, owners, and followers. |
| `nirvani_workflows_list` | Read | List the workspace's automation workflows with their ids and whether they are published. |
| `nirvani_campaigns_list` | Read | List the workspace's campaigns with their ids. Campaigns are the older kind of automation; most workspaces automate with workflows instead. |
| `nirvani_contact_timeline` | Read | Show one contact's history in date order, newest first: messages, appointments, notes, tasks, deals and invoices in one list. |
| `nirvani_associations_list` | Read | List the kinds of link the workspace has between records, such as between a contact and a custom object, with the two kinds of record each one joins. |
| `nirvani_record_relations_list` | Read | List the links one record has to other records: a contact's, a deal's or a custom object record's. |
| `nirvani_workflow_get` | Read | Read one automation workflow by id: what starts it, its steps in plain form, the wording its email and text message steps send, how the steps connect, and its settings. |
| `nirvani_workflow_logs_list` | Read | List the run history of one workflow, newest first: one row per step of a run, with the contact or record, the outcome and the time. |
| `nirvani_workflow_stats` | Read | Count the log records of one workflow: how many entered, finished or failed, grouped by outcome, step, step type, reason for leaving or time. |
| `nirvani_contact_create` | Write | Create a new contact. |
| `nirvani_contact_update` | Write, destructive | Change fields on an existing contact. Overwrites the fields you pass. |
| `nirvani_contact_add_tags` | Write | Add one or more tags to a contact. |
| `nirvani_contact_remove_tags` | Write, destructive | Remove one or more tags from a contact. Other tags stay as they are. |
| `nirvani_contacts_bulk_tag` | Write, destructive | Add tags to, or remove tags from, up to 100 contacts in one step. Tags can start or stop automations that are keyed on them. |
| `nirvani_contact_add_note` | Write | Add a plain text note to a contact's timeline. |
| `nirvani_contact_note_update` | Write, destructive | Replace the text of an existing note on a contact's timeline. |
| `nirvani_contact_note_delete` | Write, destructive | Delete one note from a contact's timeline. The note cannot be restored. |
| `nirvani_contact_dnd_update` | Write, destructive | Switch do not disturb on or off for a contact, channel by channel: calls, email, text and the workspace's other messaging channels. On stops outbound messages on that channel. |
| `nirvani_contact_followers_add` | Write | Add team members as followers of a contact, so they are kept up to date on it. |
| `nirvani_contact_followers_remove` | Write, destructive | Take team members off a contact's followers. Other followers stay as they are. |
| `nirvani_contact_workflow_add` | Write, destructive | Enroll a contact in an automation workflow. The workflow then runs its steps, which can message the contact. |
| `nirvani_contact_workflow_remove` | Write, destructive | Take a contact out of an automation workflow so its remaining steps do not run for them. |
| `nirvani_contact_campaign_add` | Write, destructive | Add a contact to a campaign. The campaign then runs its steps, which can message the contact. |
| `nirvani_contact_campaign_remove` | Write, destructive | Take a contact out of a campaign so its remaining steps do not run for them. |
| `nirvani_contact_delete` | Write, destructive, admin only | Delete a contact. The contact is gone for good and cannot be restored. |
| `nirvani_business_create` | Write | Create a business (company) record in the workspace, with its contact details and address. |
| `nirvani_business_update` | Write, destructive | Change a business's name, contact details, or address. Overwrites the fields you pass. |
| `nirvani_object_record_create` | Write | Create a record of an object, such as a business or one of the workspace's custom objects, from its field values. |
| `nirvani_object_record_update` | Write, destructive | Change field values on an existing record of an object. Overwrites the values you pass. |
| `nirvani_contacts_bulk_update` | Write, destructive | Set the owner, the lead source or custom field values on up to 50 contacts in one step. The values the contacts had are overwritten. It defaults to a dry run that changes nothing and lists what would change; the real run needs the token and the count the dry run returned. It never changes a name, an email, a phone number or tags. |
| `nirvani_contacts_bulk_workflow_add` | Write, destructive | Enroll up to 50 contacts in one automation workflow in one step. The workflow then runs its steps for each of them, which can message every one of those contacts. It defaults to a dry run that changes nothing and lists what would change; the real run needs the token and the count the dry run returned. |
| `nirvani_contact_business_link` | Write, destructive | Put a contact on a business (company), so the business lists it as one of its people. A contact is on one business at a time, so a link to another business replaces the one it had. |
| `nirvani_contact_business_unlink` | Write, destructive | Take a contact off the business (company) it is on. The contact and the business both stay as they are. |
| `nirvani_object_record_delete` | Write, destructive, admin only | Delete one record of an object, such as a business or a custom object record. It is gone for good and cannot be restored. |
| `nirvani_record_relation_create` | Write, admin only | Link two records with one of the workspace's kinds of link, such as a contact with a custom object record. |
| `nirvani_record_relation_delete` | Write, destructive, admin only | Remove one link between two records. |
| `nirvani_association_create` | Write, admin only | Create a kind of link between two kinds of record, such as contacts and a custom object, so records of the two can be linked. No tool here renames or removes a kind of link afterwards. |
| `nirvani_workflow_status_update` | Write, destructive, admin only | Publish an automation workflow so it runs, or take it back to a draft so it stops. A published workflow acts on its own from then on, and its email and text message steps reach real customers. Switching one on runs only when the call repeats the workflow's name and the number of its email and text message steps, as the tool shows them first. Switching one off needs the name only. No tool creates, edits or deletes a workflow. |

### Deals and tasks

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_pipelines_list` | Read | List sales pipelines and their stages with ids. |
| `nirvani_opportunities_search` | Read | Find deals by name, pipeline, stage, status, or contact. |
| `nirvani_opportunity_get` | Read | Read one deal by opportunity id: its stage, status, value, owner, and contact. |
| `nirvani_contact_tasks_list` | Read | List the follow-up tasks on one contact, open tasks first. |
| `nirvani_tasks_search` | Read | Find follow-up tasks across the whole workspace by owner, contact, open or done, title text, or due date. |
| `nirvani_opportunity_create` | Write | Create a deal for a contact in a pipeline stage. |
| `nirvani_opportunity_update` | Write, destructive | Move a deal to another stage, change its status, value, name, or owner. |
| `nirvani_opportunity_upsert` | Write, destructive | Create a deal for a contact in a pipeline, or update the deal the contact already has in that pipeline, in one step. An existing deal is overwritten with the fields passed. |
| `nirvani_opportunity_followers_add` | Write | Add team members as followers of a deal, so they are kept up to date on it. |
| `nirvani_opportunity_followers_remove` | Write, destructive | Take team members off a deal's followers. Other followers stay as they are. |
| `nirvani_opportunity_delete` | Write, destructive, admin only | Delete a deal. The deal is gone for good and cannot be restored. |
| `nirvani_contact_task_create` | Write | Create a follow-up task on a contact with a due date, optionally assigned to a team member. |
| `nirvani_contact_task_complete` | Write | Mark a contact's task as done, or reopen it. |
| `nirvani_contact_task_update` | Write, destructive | Change a contact's task: its title, details, due date, or the team member who owns it. |
| `nirvani_contact_task_delete` | Write, destructive | Delete one follow-up task from a contact. The task cannot be restored. |
| `nirvani_opportunities_bulk_update` | Write, destructive | Move up to 50 deals to one stage, set one status on them, or both, in one step. It defaults to a dry run that changes nothing and lists what would change; the real run needs the token and the count the dry run returned. Marking deals won can start the workspace's automations for won deals. |
| `nirvani_pipeline_create` | Write, admin only | Create a sales pipeline with its stages. |
| `nirvani_pipeline_update` | Write, destructive, admin only | Rename a sales pipeline, or rename, add and remove its stages. A stage that holds a deal cannot be removed. |
| `nirvani_pipeline_delete` | Write, destructive, admin only | Delete an empty sales pipeline. It is gone for good and cannot be restored. |

### Conversations

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_conversations_search` | Read | Find message threads, optionally for one contact or by text. |
| `nirvani_conversation_messages` | Read | Read the recent messages in one conversation. |
| `nirvani_call_recording_get` | Read | Check whether a call in a conversation has a recording, with the recording's format and size. The audio itself is not returned. |
| `nirvani_call_transcript_get` | Read | Read the transcript of a recorded call sentence by sentence, with the time and audio channel of each sentence. |
| `nirvani_email_templates_list` | Read | List the workspace's email templates and template folders with their ids. |
| `nirvani_message_get` | Read | Read one message by id: its direction, channel, delivery status and, when it failed, the reason given. |
| `nirvani_message_send` | Write, destructive | Send an SMS or email to a contact from the workspace. The message is delivered to the contact and cannot be recalled. It is sent once and never repeated automatically. |
| `nirvani_message_schedule_cancel` | Write, destructive | Cancel a text or an email that is scheduled to go out later, so it is not sent. The cancel cannot be undone. |
| `nirvani_conversation_update` | Write | Mark a conversation read or unread, or add or remove its star. Nothing else about the conversation changes. |
| `nirvani_inbound_message_add` | Write, destructive | Put a message or call that a contact sent on record in their conversation, such as one that arrived outside Nirvani. Nothing is sent to the contact. The entry cannot be removed, and automations that run when a customer replies may start. |
| `nirvani_message_send_template` | Write, destructive | Send one of the workspace's saved email templates to a contact by email. The email is delivered to the contact and cannot be recalled. It is sent once and never repeated automatically. A template that holds a merge field is refused, because the field would reach the contact unfilled. |
| `nirvani_conversation_delete` | Write, destructive, admin only | Delete a conversation with every message in it. It is gone for good and cannot be restored. |
| `nirvani_email_template_create` | Write | Create a reusable email template with a subject and an HTML or plain text body. Nothing is sent. |
| `nirvani_email_template_update` | Write, destructive, admin only | Change an email template's name, subject, preview text, sender or body. Every email sent from the template afterwards carries the change. On some connections it can only replace the whole body and cannot read it first; the tool says which applies. |
| `nirvani_email_template_delete` | Write, destructive, admin only | Delete an email template. It is gone for good and cannot be restored. |

### Calendars and appointments

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_calendars_list` | Read | List booking calendars in the workspace with ids. |
| `nirvani_calendar_groups_list` | Read | List the workspace's calendar groups with their ids. |
| `nirvani_calendar_events_list` | Read | List appointments in a date range, optionally for one calendar or user. |
| `nirvani_calendar_free_slots` | Read | List open booking slots for a calendar between two dates. |
| `nirvani_appointment_get` | Read | Read one appointment by id: its time, status, calendar, owner, and notes. |
| `nirvani_contact_appointments_list` | Read | List every appointment one contact has had or has booked, newest first. |
| `nirvani_appointment_notes_list` | Read | Read the notes on one appointment, with who wrote each and when. |
| `nirvani_blocked_slots_list` | Read | List the blocked time on a calendar, a team member, or a calendar group in a date range: the stretches in which no appointment can be booked. |
| `nirvani_calendar_get` | Read | Read one booking calendar's setup: whether it is active, its appointment length, its team members and its opening hours. |
| `nirvani_calendar_resources_list` | Read | List the rooms or the equipment appointments can take up, with their ids, size and the calendars each serves. |
| `nirvani_calendar_resource_get` | Read | Read one room or piece of equipment by id: its name, size, whether it is active, and the calendars it serves. |
| `nirvani_calendar_notifications_list` | Read | List the messages one calendar sends by itself about its appointments, such as confirmations and reminders: who gets each, on which channel, when, and its wording. |
| `nirvani_appointment_book` | Write | Book an appointment for a contact on a calendar. |
| `nirvani_appointment_update` | Write, destructive | Reschedule an appointment, or change its status to confirmed, cancelled, showed, or no-show. |
| `nirvani_appointment_note_create` | Write | Add a plain text note to an appointment. |
| `nirvani_appointment_note_update` | Write, destructive | Replace the text of an existing note on an appointment. |
| `nirvani_appointment_note_delete` | Write, destructive | Delete one note from an appointment. The note cannot be restored. |
| `nirvani_blocked_slot_create` | Write, destructive | Block a stretch of time on one calendar or for one team member, so no appointment can be booked in it. |
| `nirvani_appointment_delete` | Write, destructive, admin only | Delete an appointment or a blocked slot from the calendar. It is gone for good and cannot be restored. Deleting a repeating series removes every occurrence. |
| `nirvani_calendar_create` | Write, admin only | Create a booking calendar with its appointment length, opening hours and team. It is created inactive unless you ask for it active, so nobody can book on it before it has been checked. |
| `nirvani_calendar_update` | Write, destructive, admin only | Change a booking calendar: its name, whether it is active, its appointment length, its opening hours or its team. What people can book changes straight away. |
| `nirvani_calendar_delete` | Write, destructive, admin only | Delete a booking calendar. It is gone for good and cannot be restored. The calendar has to be inactive first, and one with an appointment in the next 12 months is refused. |
| `nirvani_calendar_group_create` | Write, admin only | Create a calendar group: a set of calendars offered together on one booking page. It starts with no calendars in it. |
| `nirvani_calendar_group_update` | Write, destructive, admin only | Change a calendar group's name, description or booking address ending. A new address ending breaks booking links to the group that are already out. |
| `nirvani_calendar_group_delete` | Write, destructive, admin only | Delete an empty calendar group. It is gone for good and cannot be restored. A group that still holds a calendar is refused. |
| `nirvani_calendar_resource_create` | Write, admin only | Create a room or a piece of equipment that appointments can take up. Once it serves a calendar, that calendar can only be booked while it is free. |
| `nirvani_calendar_resource_update` | Write, destructive, admin only | Change a room or a piece of equipment: its name, description, size, whether it is active, or the calendars it serves. |
| `nirvani_calendar_resource_delete` | Write, destructive, admin only | Delete a room or a piece of equipment. It is gone for good and cannot be restored. One that still serves a calendar is refused. |
| `nirvani_calendar_notification_create` | Write, destructive, admin only | Add a message a calendar sends by itself about its appointments, such as a reminder before each one. Once it is active, real customers receive it automatically for every appointment on the calendar. |
| `nirvani_calendar_notification_update` | Write, destructive, admin only | Change a message a calendar sends by itself: its wording, timing, recipients or whether it is active. Real customers receive the changed message automatically from then on. |
| `nirvani_calendar_notification_delete` | Write, destructive, admin only | Delete a message a calendar sends by itself. The calendar stops sending it, and it cannot be restored. |

### Invoices, estimates and payments

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_invoices_list` | Read | Find invoices by status or contact, with amounts due and paid. |
| `nirvani_invoice_get` | Read | Read one invoice by id: its line items, totals, status, and contact, with its late fee when one is stored. |
| `nirvani_estimates_list` | Read | List estimates (quotes) by status or contact, with their totals and expiry dates. |
| `nirvani_invoice_schedules_list` | Read | List recurring invoices: who each one bills, how much, how often, and whether it is running. |
| `nirvani_invoice_schedule_get` | Read | Read one recurring invoice by id: its line items, schedule, status, and the invoices it has produced. |
| `nirvani_payments_list` | Read | List payments the workspace has received, newest first, with amount, status, payer, and what each was for. |
| `nirvani_subscriptions_list` | Read | List the subscriptions customers pay on a repeating basis, with amount, status, and payer. |
| `nirvani_subscription_get` | Read | Read one subscription by id: its amount, status, payer, and what it was bought through. |
| `nirvani_orders_list` | Read | List orders placed through the workspace's checkouts and stores, with amount, status, and buyer. |
| `nirvani_order_get` | Read | Read one order by id: what was bought, the amounts, status, and buyer. |
| `nirvani_order_fulfillments_list` | Read | List what has been fulfilled on one order: which items went out, when, and the carrier and tracking number. |
| `nirvani_invoice_templates_list` | Read | List the workspace's invoice templates with their ids, names and totals. |
| `nirvani_invoice_template_get` | Read | Read one invoice template by id: its lines, discount, terms and total. |
| `nirvani_invoice_settings_get` | Read | Show the workspace's invoice and estimate settings: the business details printed on them, the titles, number prefixes and terms, the days until an invoice is due and an estimate expires, the smallest part payment, late fees and tips. No tool changes these settings. The late fee of one invoice template has its own tool. |
| `nirvani_estimate_templates_list` | Read | List the workspace's estimate (quote) templates with their ids, names and totals. |
| `nirvani_estimate_template_get` | Read | Read one estimate (quote) template by id: its lines, discount, terms and total. |
| `nirvani_invoice_create` | Write | Create a draft invoice for a contact with line items, a due date, and an optional discount. Nothing is sent and nobody is charged. |
| `nirvani_invoice_update` | Write, destructive | Change a draft invoice: its name, line items, dates, discount, or terms. Only a draft can be edited; an invoice that was already sent is refused. |
| `nirvani_invoice_send` | Write, destructive | Send an invoice to its contact by email, text, or both, with a link to pay it. The customer receives it and it cannot be recalled. |
| `nirvani_invoice_text2pay` | Write, destructive | Create an invoice and send it to the contact in one step, with a link to pay it. The customer receives it right away and it cannot be recalled. |
| `nirvani_invoice_record_payment` | Write, destructive | Mark an invoice paid, in full or in part, for money received outside the invoice link: cash, check, card in person, or bank transfer. Nobody is charged. |
| `nirvani_invoice_void` | Write, destructive | Void a sent invoice so it can no longer be paid; it stays on record as void. A draft that was never sent is discarded instead, since drafts cannot be voided. |
| `nirvani_estimate_create` | Write | Create a draft estimate (quote) for a contact with line items, an expiry date, and an optional discount. Nothing is sent. |
| `nirvani_estimate_send` | Write, destructive | Send an estimate to its contact by email, text, or both. The customer receives it and it cannot be recalled. |
| `nirvani_estimate_to_invoice` | Write | Make a draft invoice from an estimate, with the same contact and line items, and mark the estimate as invoiced. The invoice reaches the customer only when it is sent. |
| `nirvani_invoice_schedule_create` | Write | Create a recurring invoice for a contact: line items billed every set number of days, weeks, months, or years. It is saved as a draft and sends nothing until it is started. |
| `nirvani_invoice_schedule_start` | Write, destructive | Start a draft recurring invoice. From its start date the customer is sent an invoice on every cycle until it ends or is cancelled. |
| `nirvani_invoice_schedule_cancel` | Write, destructive | Cancel a recurring invoice so it sends no further invoices. Invoices it already sent stay as they are. |
| `nirvani_estimate_delete` | Write, destructive | Delete an estimate (quote). It is gone for good and cannot be restored. A draft that was never sent can be deleted by any member with write access; one the customer already received, by a workspace admin only. |
| `nirvani_order_fulfillment_create` | Write, destructive | Mark items of an order as fulfilled, with the carrier and tracking number when there is one. No tool here takes a fulfilment back. The customer is not notified by it. |
| `nirvani_invoice_template_create` | Write | Create an invoice template with its lines, discount and terms. No invoice is made or sent. |
| `nirvani_invoice_template_update` | Write, destructive | Change an invoice template's name, title, lines, discount or terms. What it held before is overwritten. Deleting a template is a separate tool for a workspace admin. |
| `nirvani_invoice_template_late_fees_update` | Write, destructive, admin only | Change the late fee invoices made from one invoice template start with: on or off, the amount, how often it is charged, the days of grace and the most it can add up to. |
| `nirvani_invoice_template_payment_methods_update` | Write, destructive, admin only | Choose whether invoices made from one invoice template offer bank debit only, or the workspace's usual ways to pay. Nothing is charged and no payment is taken. |
| `nirvani_invoice_template_delete` | Write, destructive, admin only | Delete an invoice template. It is gone for good and cannot be restored. |
| `nirvani_estimate_template_create` | Write | Create an estimate (quote) template with its lines, discount and terms. No estimate is made or sent. |
| `nirvani_estimate_template_update` | Write, destructive | Change an estimate (quote) template's name, title, lines, discount or terms. What it held before is overwritten. |
| `nirvani_estimate_template_delete` | Write, destructive, admin only | Delete an estimate (quote) template. It is gone for good and cannot be restored. |

### Products, coupons and documents

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_products_list` | Read | List the products and services the workspace sells, with their ids. |
| `nirvani_product_get` | Read | Read one product by id together with its prices: each price's amount, currency, and whether it is one time or recurring. |
| `nirvani_coupons_list` | Read | List discount coupons with their codes, discount, dates, and how often each was used. |
| `nirvani_documents_list` | Read | List documents and contracts, such as proposals sent for signature, with status, payment status, and recipients. |
| `nirvani_document_templates_list` | Read | List the document and contract templates a new document can be sent from, with their ids. |
| `nirvani_store_settings_get` | Read | Show the settings of the workspace's online store: the address orders ship from, and whether customers are emailed about an order and about its fulfilment, with the subject of each. No tool changes them. |
| `nirvani_product_collections_list` | Read | List the product collections of the workspace's store, with their ids, names and address endings. |
| `nirvani_product_collection_get` | Read | Read one product collection by id: its name, address ending, image and search listing text. |
| `nirvani_inventory_list` | Read | List the stock the workspace's store counts: each price with its product, its stock code, how many are available and whether it keeps selling at zero. |
| `nirvani_product_create` | Write | Create a product or service the workspace sells. It has no price until one is added. |
| `nirvani_product_update` | Write, destructive | Change a product's name, type, description, or store visibility. Fields left out keep their current value. |
| `nirvani_price_create` | Write | Add a price to a product: a one time amount, or a recurring amount billed every set number of days, weeks, months, or years. |
| `nirvani_coupon_create` | Write | Create a discount coupon: a code customers enter at checkout for a percentage or a fixed amount off, from a start date and optionally until an end date. |
| `nirvani_document_send` | Write, destructive | Send a document or contract to its recipients by email for review and signature. The recipients receive it and it cannot be recalled. |
| `nirvani_document_template_send` | Write, destructive | Create a document from a template for a contact and send it to them by email. The contact receives it and it cannot be recalled. |
| `nirvani_price_update` | Write, destructive, admin only | Change a price's name or amount. The old amount is overwritten. The new amount applies to what is sold from now on. |
| `nirvani_price_delete` | Write, destructive, admin only | Delete one price from a product. The price is gone for good and cannot be restored. |
| `nirvani_product_delete` | Write, destructive, admin only | Delete a product with all of its prices. They are gone for good and cannot be restored. |
| `nirvani_product_collection_create` | Write | Create a product collection: a named group of products in the workspace's store. It starts empty; products are put in it in the workspace's store. |
| `nirvani_product_collection_update` | Write, destructive | Change a product collection's name, address ending, image or search listing text. A new address ending breaks links to the collection's page that are already out. |
| `nirvani_product_collection_delete` | Write, destructive, admin only | Delete a product collection. It is gone for good and cannot be restored. No product is deleted. |
| `nirvani_inventory_update` | Write, destructive | Set how many of one price are in stock, or whether it keeps selling at zero. The count is set, never added to, and the count before is overwritten. |

### Marketing and content

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_social_accounts_list` | Read | List the social media accounts connected to the workspace, with the account ids a post goes out on and whether each connection is still valid. |
| `nirvani_social_posts_list` | Read | List the workspace's social media posts: drafts, scheduled posts, published posts and failed ones, with their text, accounts and dates. |
| `nirvani_blog_sites_list` | Read | List the workspace's blog sites with their ids. A blog post belongs to one blog site. |
| `nirvani_blog_posts_list` | Read | List the posts of one blog site, with title, status, address ending, author and publish date. |
| `nirvani_media_list` | Read | List the files or folders in the workspace's media library, with name, type and size. |
| `nirvani_trigger_links_list` | Read | List the workspace's trigger links: tracked links for messages that can start an automation when clicked, with where each one leads and its merge key. |
| `nirvani_funnels_list` | Read | List the workspace's funnels or websites with their ids, paths and steps. |
| `nirvani_funnel_pages_list` | Read | List the pages of one funnel or website, with the step each page belongs to. |
| `nirvani_forms_list` | Read | List the workspace's lead and intake forms with their ids. |
| `nirvani_form_submissions_list` | Read | Read what people submitted on the workspace's forms, newest first, with each submitter's contact id and answers. |
| `nirvani_surveys_list` | Read | List the workspace's surveys with their ids. |
| `nirvani_survey_submissions_list` | Read | Read what people answered on the workspace's surveys, newest first, with each submitter's contact id and answers. |
| `nirvani_email_campaigns_list` | Read | List the workspace's email campaigns (bulk email sends) with their status: draft, scheduled, sent, paused and so on. |
| `nirvani_social_stats` | Read | Show how the workspace's connected social accounts did over the last days: posts, reach, engagement and followers. |
| `nirvani_email_campaign_stats` | Read | Show how one email campaign did: how many were sent, delivered, opened and clicked, and how many bounced or unsubscribed. |
| `nirvani_email_campaign_get` | Read | Read one email campaign by id: its name, status, subject, preview text and sender, and its body when asked for. |
| `nirvani_email_campaign_preview` | Read | Show one email campaign as it is stored to go out: the subject, the preview text and the rendered body, with its merge fields still in place. |
| `nirvani_email_campaign_check` | Read | Run the workspace's own check of one email campaign before a send: a missing subject or sender, a missing unsubscribe link, merge fields that cannot be read or filled. |
| `nirvani_social_post_create` | Write, destructive | Create a social media post for the workspace's connected accounts: saved as a draft by default, scheduled for a set time, or published right away. A published post is public and cannot be recalled with these tools. |
| `nirvani_blog_post_create` | Write, destructive | Create a post on one of the workspace's blog sites: saved as a draft by default, or published right away. A published post is public on the blog. |
| `nirvani_blog_post_schedule` | Write, destructive | Create a post on one of the workspace's blog sites that goes public on its own at a set future time. From that time on the post is public on the blog. Until then `nirvani_blog_post_unschedule` takes it back to a draft; no tool here moves the time. |
| `nirvani_media_upload` | Write | Add a file to the workspace's media library, from a public https link or from the file's own bytes: an image, video, audio file or PDF. No tool here removes a file again. |
| `nirvani_trigger_link_create` | Write | Create a trigger link: a tracked link for messages that leads to an address and can start an automation when clicked. |
| `nirvani_social_post_update` | Write, destructive | Change the text of a draft or scheduled social post, or move the time a scheduled post goes out. A post that already went out is refused. |
| `nirvani_social_post_delete` | Write, destructive, admin only | Delete a social post from the workspace. It is gone for good and cannot be restored. A scheduled post then does not go out. A post that already went out may stay on the social network itself. |
| `nirvani_blog_post_update` | Write, destructive | Change an existing blog post: its title, body, short description or cover image. A published post changes on the public blog straight away. |
| `nirvani_blog_post_unschedule` | Write, destructive | Take a scheduled blog post back to a draft, so it does not go public at its set time. |
| `nirvani_trigger_link_update` | Write, destructive, admin only | Change a trigger link's name or the address it leads to. |
| `nirvani_trigger_link_delete` | Write, destructive, admin only | Delete a trigger link. It is gone for good and cannot be restored. |
| `nirvani_email_campaign_create` | Write | Create an email campaign as a draft, with an HTML or plain text body. A draft is only stored: this call cannot schedule or send it. |
| `nirvani_email_campaign_update` | Write, destructive | Change a draft email campaign's name, subject, preview text, sender or body. What it held before is overwritten. |
| `nirvani_email_campaign_duplicate` | Write | Copy an email campaign with its content into a new draft under a new name. The copy is only stored: it is not scheduled or sent. |
| `nirvani_email_campaign_archive` | Write | Move an email campaign that is not waiting to send or sending into the archive. It is kept, and can be brought back. |
| `nirvani_email_campaign_unarchive` | Write, admin only | Bring an archived email campaign back out of the archive. It comes back in whatever status it had under the archive. |
| `nirvani_email_campaign_delete` | Write, destructive, admin only | Delete an email campaign that is a draft or archived. It is gone for good and cannot be restored. |
| `nirvani_email_campaign_schedule` | Write, destructive, admin only | Schedule a draft email campaign to go out to a chosen audience at one set time, at least 15 minutes ahead. At that time real people receive the email, and what was sent cannot be recalled. It runs only when the call repeats the campaign's name, the number of recipients and the short code for its content, as the tool shows them first. |
| `nirvani_email_campaign_pause` | Write, destructive, admin only | Pause an email campaign that is scheduled or sending, so that it stops going out. Emails already sent are not recalled. No tool resumes a paused campaign. |
| `nirvani_email_campaign_cancel` | Write, destructive, admin only | Cancel an email campaign that is scheduled, sending or paused, so nothing more of it goes out. Emails already sent are not recalled. |
| `nirvani_email_campaign_test_send` | Write, destructive, admin only | Send one real test email of a campaign to the address of one of this workspace's own users. The email is delivered and cannot be recalled. |

### Workspace setup

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_tags_list` | Read | List every tag used in the workspace, so contacts are tagged with the names automations already key on. |
| `nirvani_custom_fields_list` | Read | List the workspace's own contact and deal fields with their ids, types, and allowed options. |
| `nirvani_custom_values_list` | Read | List the workspace's custom values, the shared merge fields such as the office phone or booking link that messages and templates fill in. |
| `nirvani_phone_numbers_list` | Read | List the phone numbers the workspace owns, with what each can do (text, picture messages, calls) and which one is the default. |
| `nirvani_workspace_profile` | Read | Read the workspace's own profile: its name, address, phone, email, website and timezone, and the business details on record. No tool changes it. |
| `nirvani_custom_field_folders_list` | Read | List the folders that group the custom fields of businesses or of a custom object, with their ids and how many fields each holds. Field folders exist here for businesses and custom objects only. |
| `nirvani_tag_create` | Write | Create a tag in the workspace, so it can be put on contacts and used by automations. |
| `nirvani_tag_delete` | Write, destructive, admin only | Delete a tag from the workspace. The tag comes off every contact that has it and cannot be restored; automations keyed on it stop matching. |
| `nirvani_custom_field_create` | Write, destructive, admin only | Create a custom field on contacts or deals: text, long text, number, decimal, money, phone or date, or a field with choices (dropdown, radio, checkbox or multi-select) with its options. No tool here changes a field's type or its options afterwards. |
| `nirvani_custom_value_update` | Write, destructive, admin only | Change a custom value, the shared merge field that messages, templates and automations fill in. The old value is overwritten everywhere it is used, straight away. |
| `nirvani_tag_update` | Write, destructive, admin only | Rename a tag in the workspace. |
| `nirvani_custom_field_update` | Write, destructive, admin only | Rename a custom field on contacts or deals, or change its placeholder. Its type and its choices stay: no tool changes a contact or deal field's choices. |
| `nirvani_custom_field_delete` | Write, destructive, admin only | Delete a custom field from contacts or deals. The field and the value it holds on every record are gone for good and cannot be restored. |
| `nirvani_custom_value_create` | Write, admin only | Create a custom value: a shared merge field that messages, templates and automations fill in. |
| `nirvani_custom_value_delete` | Write, destructive, admin only | Delete a custom value. It is gone for good and cannot be restored. |
| `nirvani_custom_field_folder_create` | Write, admin only | Create a folder to group the custom fields of businesses or of a custom object. |
| `nirvani_custom_field_folder_update` | Write, destructive, admin only | Rename a custom field folder. The fields inside stay where they are and keep their values. |
| `nirvani_custom_field_folder_delete` | Write, destructive, admin only | Delete an empty custom field folder. It is gone for good and cannot be restored. A folder that still holds a field is refused. |

### Team and access

Owner controls for the team. All three answer a workspace admin only, the read included.

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_team_list` | Read | List the workspace's team members with each one's role and every permission switch on their user: what they may see and do in the workspace. Only a workspace admin can read it. Sign-in details are never part of the answer. |
| `nirvani_team_member_update` | Write, destructive, admin only | Change a team member's role or permission switches in the workspace. What they can see and do there changes straight away. It never sets an email or any sign-in detail, and it refuses agency staff, a user in more than one workspace, and your own user. |
| `nirvani_team_member_remove` | Write, destructive, admin only | Remove a team member. Their user is deleted for good and cannot be restored. What they owned stays and is no longer assigned to anyone who can sign in. Agency staff, your own user, and a user in more than one workspace are refused. |

### Reports

Eleven read-only summaries that any member can ask for: cash, revenue, subscriptions, the pipeline, the pipeline per deal owner, the work per team member, tasks completed, lead sources, unanswered conversations, no-shows and calendar utilisation. Amounts are totalled per currency and never across currencies. None of them returns message or note text, and a report that could not read everything says what it left out.

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_cash_report` | Read | Summarize the workspace's cash: what customers owe and how overdue it is, drafts not yet sent, payments collected over the last days, the largest overdue invoices, and what the invoice chaser and won deal invoicing did. |
| `nirvani_pipeline_report` | Read | Summarize the sales pipelines: open deals and their value per pipeline and stage, deals won and lost over the last days with the win rate, how old the open deals are on average, and the five oldest open deals. |
| `nirvani_revenue_report` | Read | Summarize what the workspace collected over the last days: payments per month and by what they were for, less refunds, and the line items of the invoices issued in that time that are paid in full or in part, largest first. |
| `nirvani_deal_owner_report` | Read | Summarize the sales pipeline per deal owner: open deals and their value, deals won and lost over the last days with the win rate, and how old each owner's open deals are on average. Deals with no owner are grouped as unassigned. |
| `nirvani_team_report` | Read | Summarize the work per team member: open and overdue tasks, appointments held over the last days, open deals owned with their value, deals won, and the conversations assigned to them, with how many of those have a newest message from the contact. |
| `nirvani_lead_source_report` | Read | Summarize where new contacts came from: contacts added over the last days grouped by source, and per source how many now have an open deal or a won deal, with the won value. |
| `nirvani_unanswered_report` | Read | Summarize the conversations whose newest message is from the contact: how many, how long ago that message came, and the longest waiting with contact, channel and conversation id. Calls, reviews and comments, and conversations with only an automated reply so far, are counted apart. Message text is not included. |
| `nirvani_no_show_report` | Read | Summarize appointment attendance over the last days: per calendar and overall, how many appointments showed, were no-shows, were cancelled, were completed or were never marked, the no-show rate, and the no-show appointments with contact id, calendar and start time. |
| `nirvani_subscription_report` | Read | Summarize the subscriptions customers pay on a repeating basis, per currency: how many are active and what they bill, how many are new, cancelled and past due, and the past-due ones with payer. |
| `nirvani_tasks_completed_report` | Read | Summarize the follow-up tasks finished over the last days: how many, per team member, and the tasks themselves with contact and owner. |
| `nirvani_calendar_utilisation_report` | Read | Summarize how full the booking calendars are over the coming days: booked time against the time still open per calendar, and booked time per team member. |

### Automations

Seven automations run in the background once a workspace admin switches them on. Each has a status tool that any member can call and a settings tool that only a workspace admin can use.

- **Every one is off until a workspace admin switches it on.**
- **Six start from that moment; the invoice chaser does not.** The invoice chaser acts on invoices that are already overdue, so switching it on sends reminders for the existing overdue backlog from its first run. The other six pick up nothing that happened earlier: won deal invoicing invoices only deals won after it is switched on, and a deal already won is never invoiced.
- **Check first.** The status tool shows what the automation would do next, and what it skips and why, whether it is on or off. An admin can read it before switching anything on.
- **Two only make a task.** The stalled deal nudge and failed payment recovery make a follow-up task for a team member and send nothing to the customer.
- **Two work with invoices.** The invoice chaser re-sends an invoice the customer already received. Won deal invoicing makes each invoice as a draft, or sends it when the admin chooses that.
- **Three message customers:** no-show recovery, the review request and speed to lead. For these:
  - The admin writes the message. No text is built in, and the automation cannot be switched on without one.
  - Email is the default. The review request and speed to lead are email only; no-show recovery can text when the admin chooses that.
  - A contact marked do not contact is skipped, checked right before each send.
  - Messages go out in daytime hours only.
  - Each one is capped per day, with a lower cap on the first day.
  - Anyone who replies STOP gets no more automated messages once the reply has been seen.
  - Each message goes out once and is never repeated. Telling people in the text how to opt out, and writing only to people the business may contact, stay the business's responsibility.

### Before you switch one on

A workspace admin goes through these before switching any automation on. The `/nirvani:automations` command walks them one by one.

1. **Read the status tool.** It shows exactly what the automation would act on next, and what it would skip and why. If that list looks wrong, stop.
2. **Know when it starts.** Six start from the moment you switch them on and pick up nothing earlier. The invoice chaser is the exception: it reminds for invoices that are already overdue. Its status tool says how many get a reminder at the next run; agree to that number before switching it on.
3. **Know who it reaches.** Two only make tasks for your team. Two work with invoices that reach customers. Three send messages to customers.
4. **For the three that message customers, bring your own text.** You write the subject and the message; Claude does not write it and switch the automation on in the same step. Once your text is read back, Claude asks you to state that your business may email these people and that the text says how to opt out. For text messages it asks two more things: that you hold each customer's agreement to receive texts, and that you have a registered sending number.
5. **Tell the team.** Someone handles the replies or the tasks it produces.
6. **Confirm the exact settings.** Claude reads every setting back, with the full message text, and switches on one automation per yes.

| Automation | What it does when on |
| --- | --- |
| Invoice chaser | Sends each overdue invoice to its customer again, with its pay link, on the days past due the admin sets. |
| Won deal invoicing | Makes one invoice for every deal that moves to won, for the deal's value, as a draft or sent straight away. |
| Stalled deal nudge | Makes one follow-up task for the owner of each open deal that goes a set number of days without an update. |
| Failed payment recovery | Makes one task for the contact's owner when a customer's payment fails and is not settled afterwards. Past-due subscriptions get a task too only when the admin includes them. |
| No-show recovery | Sends one rebooking message to a contact who missed an appointment. |
| Review request | Sends one review request by email after an appointment the contact attended. |
| Speed to lead | Sends one first email to a new contact within minutes. |

| Tool | Type | What it does |
| --- | --- | --- |
| `nirvani_invoice_chaser_status` | Read | Show whether automatic reminders for overdue invoices are on, which overdue invoices get a reminder at the next run, which are waiting and until when, and the reminders already sent. |
| `nirvani_invoice_chaser_settings` | Write, destructive, admin only | Turn automatic reminders for overdue invoices on or off, and set the channel, the days past due they go out on, and the local hour. When on, each overdue invoice is sent to its customer again on those days, with its pay link. |
| `nirvani_won_deal_invoicing_status` | Read | Show whether invoices are made automatically for won deals, which recently won deals got one, and which wait for a value or a contact. |
| `nirvani_won_deal_invoicing_settings` | Write, destructive, admin only | Turn automatic invoices for won deals on or off. When on, every deal that moves to won gets one invoice for its value, to its contact, as a draft or sent straight away. |
| `nirvani_stalled_deal_nudge_status` | Read | Show whether follow-up tasks are made automatically for open deals with no update, which deals get one at the next run, and which are skipped and why. |
| `nirvani_stalled_deal_nudge_settings` | Write, destructive, admin only | Turn automatic follow-up tasks for stalled deals on or off, and set how many days without an update count as stalled. The connector sends nothing to the customer; a workspace workflow that starts when a task is added still runs for these tasks. |
| `nirvani_payment_recovery_status` | Read | Show whether a task is made automatically when a customer's payment fails, which failed payments get one at the next run, which are skipped and why, and which subscriptions are past due. |
| `nirvani_payment_recovery_settings` | Write, destructive, admin only | Turn automatic tasks for failed payments, and when included for past-due subscriptions, on or off. The task goes to the contact's owner. The connector sends nothing to the customer; a workspace workflow that starts when a task is added still runs for these tasks. |
| `nirvani_no_show_recovery_status` | Read | Show whether contacts who missed an appointment get one rebooking message, exactly which appointments would be followed up next, and which are skipped and why. |
| `nirvani_no_show_recovery_settings` | Write, destructive, admin only | Turn the rebooking message for missed appointments on or off, and set its text, channel, booking link and sending hours. When on, real messages go to customers. |
| `nirvani_review_request_status` | Read | Show whether contacts get one review request after an appointment they attended, exactly which appointments would lead to one next, and which are skipped and why. |
| `nirvani_review_request_settings` | Write, destructive, admin only | Turn the review request after attended appointments on or off, and set its text, review link and sending hours. When on, real emails go to customers. |
| `nirvani_speed_to_lead_status` | Read | Show whether new contacts get one first email within minutes, exactly which contacts would be messaged next, and which are skipped and why. |
| `nirvani_speed_to_lead_settings` | Write, destructive, admin only | Turn the first email to new contacts on or off, and set its text and sending hours. When on, real emails go to customers. |

### Owner controls: what needs a workspace admin

63 write tools answer a workspace admin only. Any other member is refused before anything changes, and there is no other route to the same change. They fall into eleven groups:

- **Team:** `nirvani_team_member_update`, `nirvani_team_member_remove`. The read tool `nirvani_team_list` also answers an admin only, because it shows every member's permission switches.
- **Pipelines and calendars:** `nirvani_pipeline_create`, `nirvani_pipeline_update`, `nirvani_pipeline_delete`, `nirvani_calendar_create`, `nirvani_calendar_update`, `nirvani_calendar_delete`.
- **Calendar groups, rooms, equipment and notifications:** `nirvani_calendar_group_create`, `nirvani_calendar_group_update`, `nirvani_calendar_group_delete`, `nirvani_calendar_resource_create`, `nirvani_calendar_resource_update`, `nirvani_calendar_resource_delete`, `nirvani_calendar_notification_create`, `nirvani_calendar_notification_update`, `nirvani_calendar_notification_delete`.
- **Workspace setup:** `nirvani_tag_update`, `nirvani_tag_delete`, `nirvani_custom_field_create`, `nirvani_custom_field_update`, `nirvani_custom_field_delete`, `nirvani_custom_value_create`, `nirvani_custom_value_update`, `nirvani_custom_value_delete`, `nirvani_custom_field_folder_create`, `nirvani_custom_field_folder_update`, `nirvani_custom_field_folder_delete`, `nirvani_trigger_link_update`, `nirvani_trigger_link_delete`.
- **Email templates:** `nirvani_email_template_update`, `nirvani_email_template_delete`. Creating a template with `nirvani_email_template_create` is not admin only.
- **Prices and products:** `nirvani_price_update`, `nirvani_price_delete`, `nirvani_product_delete`, `nirvani_product_collection_delete`.
- **Late fees and billing templates:** `nirvani_invoice_template_late_fees_update`, `nirvani_invoice_template_payment_methods_update`, `nirvani_invoice_template_delete`, `nirvani_estimate_template_delete`. Creating or changing an invoice template or an estimate template is not admin only.
- **Email campaigns:** `nirvani_email_campaign_schedule`, `nirvani_email_campaign_pause`, `nirvani_email_campaign_cancel`, `nirvani_email_campaign_test_send`, `nirvani_email_campaign_unarchive`, `nirvani_email_campaign_delete`. Creating, changing, copying and archiving a draft are not admin only.
- **Workflows:** `nirvani_workflow_status_update`, which switches a workflow on or off.
- **Permanent deletes and record links:** `nirvani_contact_delete`, `nirvani_opportunity_delete`, `nirvani_appointment_delete`, `nirvani_conversation_delete`, `nirvani_social_post_delete`, `nirvani_object_record_delete`, `nirvani_record_relation_create`, `nirvani_record_relation_delete`, `nirvani_association_create`.
- **Automation settings:** the seven settings tools under [Automations](#automations).

One more case: `nirvani_estimate_delete` lets any member with write access delete a draft, and only a workspace admin delete an estimate the customer already received.

The team tools never set an email or any sign-in detail. They refuse agency staff, a user who is in more than one workspace, and your own user.

What an admin should know about the newer controls:

- **Calendar notifications message real customers.** The three tools that add, change or delete one are admin only. One that is switched on goes out automatically for every appointment on its calendar. Before a create or a change, Claude shows the exact wording, the channel, who receives it and when it goes out, and gets the admin's yes first. A reminder needs its timing before the appointment and a follow-up its timing after it. The tools themselves send nothing.
- **Changing or deleting an email template is admin only.** Whatever sends from the template uses the new version from then on. On some connections a change can only replace the whole body, and the stored body cannot be read first or read back; the tool says which applies and names anything it did not change. The body of a template made in the design editor is never replaced from here.
- **Field folders exist for businesses and custom objects only.** The folder tools refuse contacts and deals; those folders are arranged in the workspace's settings. A folder that still holds a field is not deleted.
- **A contact or deal field's choices cannot be changed by any tool.** `nirvani_custom_field_update` renames a field or changes its placeholder only.
- **Groups, rooms and equipment.** A calendar group that still holds a calendar is not deleted, and neither is a room or a piece of equipment that still serves a calendar. A piece of equipment serves one calendar at most.
- **A kind of link is permanent here.** `nirvani_association_create` makes one, and no tool renames or removes it afterwards.
- **Late fees are set on invoice templates.** `nirvani_invoice_template_late_fees_update` sets the late fee that new invoices made from a template start with. It charges nobody. No tool changes the late fee of one invoice; `nirvani_invoice_get` shows the one an invoice holds.
- **Bank debit only is set on a template, not on one invoice.** `nirvani_invoice_template_payment_methods_update` charges nothing, saves no card and takes no payment.

### Email campaigns and the workflow switch

These are the tools that can reach many people at once, so they are the most tightly held.

- **Any member with write access can work on a draft.** `nirvani_email_campaign_create`, `nirvani_email_campaign_update`, `nirvani_email_campaign_duplicate` and `nirvani_email_campaign_archive` only store or file a campaign. None of them sends anything. An update changes a draft only, and a campaign that is scheduled, sending or paused is not archived.
- **Any member can read and check one.** `nirvani_email_campaign_get`, `nirvani_email_campaign_preview` and `nirvani_email_campaign_check` show the campaign, how it is stored to go out, and what the workspace's own check finds: a missing subject or sender, a missing unsubscribe link, merge fields that cannot be filled.
- **Workspace admin only:** scheduling a campaign (`nirvani_email_campaign_schedule`), pausing one (`nirvani_email_campaign_pause`), cancelling one (`nirvani_email_campaign_cancel`), a test send (`nirvani_email_campaign_test_send`), bringing one back out of the archive (`nirvani_email_campaign_unarchive`), deleting one (`nirvani_email_campaign_delete`), and switching a workflow on or off (`nirvani_workflow_status_update`). Any other member is refused before anything changes.
- **Scheduling needs three confirmations.** There is no send now. A draft is scheduled for one time, at least 15 minutes and at most 365 days ahead, to one audience: contacts you name (up to 25), tags, an engagement segment, or everyone. Called without confirmations, the tool schedules nothing and shows the campaign's name, the number of recipients it counted and a short code for the content. It runs only when the call repeats all three exactly, so a draft that changed after the admin looked at it is caught. Run the check and the preview first.
- **Switching a workflow on needs its confirmations too.** The tool reads the workflow's steps first. It publishes only when the call repeats the workflow's name and the number of its email and text message steps. When the workflow holds steps the tool cannot read, it says so, since such a step may message contacts on another channel, and asks for their number as well. Switching a workflow off needs the name only. A published workflow runs by itself from then on. The switch enrolls nobody.
- **Pause and cancel stop what has not gone out.** Emails already sent are not recalled. No tool resumes a paused campaign: copy it with `nirvani_email_campaign_duplicate` and schedule the copy.
- **A test send is a real email.** It goes to one address, which has to belong to a user of this workspace's own team.
- **Unarchive and delete.** An archived campaign comes back in the status it had, and the tool says so when that status is live. Only a draft or an archived campaign can be deleted, and it is gone for good.
- **Workflow reads.** `nirvani_workflow_get` shows what starts a workflow, its steps and the wording its email and text message steps send. `nirvani_workflow_logs_list` and `nirvani_workflow_stats` show its run history and counts. The run history names the contacts that went through, so treat it as personal data. No tool creates, edits or deletes a workflow.
- **Each of these calls is made once.** The status is read back afterwards, and the answer says what it reads. When Nirvani does not confirm one, look at the campaign or the workflow before trying again.

### Bulk tools: a dry run first, 50 at most

Three tools change many records in one step: `nirvani_contacts_bulk_update` (owner, lead source or custom field values), `nirvani_contacts_bulk_workflow_add` (enroll contacts in one workflow) and `nirvani_opportunities_bulk_update` (stage, status or both).

- **Dry run by default.** Called plainly, each one changes nothing and returns the records that would change, with the count.
- **50 records a call, at most.**
- **The real run is tied to what you saw.** It needs the token and the count the dry run returned. The token lasts 15 minutes and works once. When the records or the values differ from the dry run, the call is refused and nothing changes.
- **Each record is written once.** The answer lists every record that failed or got no clear answer. Nothing is sent again.

`nirvani_contacts_bulk_tag` is the older bulk tool and works differently: it takes up to 100 contacts and has no dry run, so Claude reads the full contact list back before you say yes.

### What no tool does, and what can be removed

No tool charges a card, takes a new payment, issues a refund or cancels a subscription. No tool handles a team member's sign-in details or a password. No tool sends an email campaign straight away or resumes a paused one, and no tool creates, edits or deletes a workflow. Invoices and estimates are created as drafts and reach the customer only through a send tool (`nirvani_invoice_send`, `nirvani_estimate_send`) or through `nirvani_invoice_text2pay`, which creates and sends in one step. A recorded payment is money already received. A recurring invoice sends nothing until it is started, and the invoice automations send nothing until a workspace admin switches them on.

These records can be removed, and a removal cannot be undone:

- By any member with write access: a note or a task on a contact, a note on an appointment, an invoice draft that was never sent (`nirvani_invoice_void` discards it), and an estimate draft that was never sent.
- By a workspace admin only: a contact, a deal, a conversation with its messages, an appointment or blocked time, a calendar, an empty pipeline, a tag, a custom field, an empty custom field folder, a custom value, a trigger link, a social post, an email template, an empty calendar group, a room or a piece of equipment, a message a calendar sends by itself, a price, a product, a product collection, an invoice template, an estimate template, an email campaign that is a draft or archived, a record of an object, a link between two records, an estimate the customer already received, and a team member.

A sent invoice is voided and stays on record; it is never deleted. No tool removes a blog post, a media file or a kind of link between records once it is created, and no tool takes a fulfilment back. The invoice settings and the store settings can be read and are changed in the workspace's own settings. Deleting a social post that already went out removes it from the workspace; it may stay on the social network itself.

A social post is saved as a draft unless you ask to schedule or publish it, and a blog post is saved as a draft unless you ask to publish or schedule it. A published post is public. A scheduled blog post goes public on its own at its time; until then `nirvani_blog_post_unschedule` takes it back to a draft.

### Sent once

Writes that are not safe to repeat are attempted once and never retried automatically. That includes sending a message, creating a task, creating or sending an invoice or estimate, recording a payment, every delete, scheduling a blog post, scheduling, pausing or cancelling an email campaign, a campaign's test send, switching a workflow on or off, marking an order fulfilled, and creating a post, a media file, a trigger link, a tag, a custom field, a field folder, a calendar, a calendar group, a room or a piece of equipment, a calendar notification, a pipeline, an email template, an email campaign, an invoice template, an estimate template, a product collection or a kind of link between records. A bulk tool writes each record once. When Nirvani does not confirm such a write, the answer names what to check before trying again, so nothing is sent or created twice.

### Playbooks: the workflows in any client

The connector itself serves the 27 workflows behind the commands above, in two ways, so they do not depend on this plugin:

- As MCP prompts, for clients that show prompts.
- Through the read tool `nirvani_playbook`, for clients that do not. With no name it lists the 27 with what each one needs. With a name, such as morning brief or quote to cash, and what you gave as input, it returns the steps: which tools to run, in what order, and where to stop for your yes. Reading a playbook changes nothing.

In Claude Code the slash commands and the playbooks carry the same steps. The commands add references to the skills.

### Toolsets: fewer tools for clients with a cap

Some AI clients cap how many tools a server may expose, and 259 is over several of those caps. The server address can ask for part of the tools:

| Address ending | What it lists |
| --- | --- |
| `/mcp` | Every tool. |
| `/mcp?toolsets=core` | The everyday set, under 40 tools: contacts, deals, tasks, conversations, the calendar and the five everyday reports, with a look at invoices and payments. |
| `/mcp?toolsets=sales,inbox` | Area toolsets, joined with commas: sales, inbox, scheduling, money, records, marketing, setup, admin, reports and automations. The admin toolset holds the owner controls. |
| `/mcp?mode=read` | Read tools only, alone or with toolsets. |

Every toolset includes `nirvani_whoami`, `nirvani_playbook`, `nirvani_users_list`, `nirvani_contacts_search` and `nirvani_contact_get`. With those five counted, the toolsets hold: core 39, sales 52, inbox 20, scheduling 37, money 65, records 22, marketing 48, setup 23, admin 77, reports 16 and automations 19. A playbook that names a tool outside the chosen toolsets says so in its first sentence.

**Toolsets and `mode=read` are a convenience filter on what one connection lists, not an access control.** The same sign-in works on the plain address with every tool it was granted. For a connection that must not write, leave write access off at sign-in.

### Access by area

Some areas, such as forms, payments, marketing and workspace setup, need the workspace to allow them on its connection. Until it does, those tools say so and every other tool keeps working.

Every tool carries MCP annotations (`readOnlyHint`, `destructiveHint`), so Claude can require your approval before a write runs.

## Data and security

- **No local code.** The plugin contains a server reference plus skills, commands and agents written as plain markdown. It has no hooks, installs nothing on your machine and runs no scripts. The packages for other AI clients are the same: a server address and text files. The files in `scripts/` are repository checks that run in CI, not on your machine.
- **One destination.** The plugin talks only to `mcp.nirvani.ai`. That server reads and writes records in your Nirvani workspace when you ask Claude to, and nothing else.
- **Scoped access.** Each connection is limited to one workspace and to the permissions you granted. A read-only connection cannot change data.
- **Revocable.** Remove the connector in Claude, or ask your Nirvani admin to remove your access, and the connection stops working at once.

Privacy policy: https://mcp.nirvani.ai/privacy. Security reports: see [SECURITY.md](SECURITY.md).

## Troubleshooting

| Message | Cause | Fix |
| --- | --- | --- |
| Email not recognized | Your email is not a member of an enabled workspace. | Ask your Nirvani admin to add you. |
| Connection is read-only | You connected without write access. | Reconnect Nirvani in Claude and allow write access. |
| Only a workspace admin can do this | The tool is marked admin only and your role is member. | Ask an admin of your Nirvani workspace to run it. |
| The workspace has not granted access yet | The workspace has not allowed that area on its connection. | Your Nirvani admin allows it. Every other tool keeps working. |
| Nirvani did not confirm the change | A write that is sent once got no clear answer. | Check the record the message names before trying again. |
| Workspace connection needs attention | The workspace's platform connection must be renewed. | Your Nirvani admin reconnects it. Nothing on your side fixes it. |
| No longer enabled, or access was removed | The workspace or your membership was turned off. | Contact your Nirvani admin. |

## Support

- Documentation: https://mcp.nirvani.ai/docs
- Help: https://mcp.nirvani.ai/support or support@nirvani.ai
- Bugs and requests: [open an issue](https://github.com/Nirvani-Company/nirvani-claude-plugin/issues/new/choose)

## Versioning

Releases follow [Semantic Versioning](https://semver.org). Each release is tagged `nirvani--v<version>` and listed in [CHANGELOG.md](CHANGELOG.md) and on the [releases page](https://github.com/Nirvani-Company/nirvani-claude-plugin/releases).

## License

[Nirvani Plugin License](LICENSE). Copyright 2026 Nirvani Company. All rights reserved. You may install and run the plugin, unchanged, to use Nirvani with an account you are allowed to use. Beyond that, you may not copy, change, redistribute or resell it. Versions up to 1.10.0 were released under the MIT License and stay under it. Nirvani and the Nirvani logo are trademarks of Nirvani Company; the license does not grant rights to them.
