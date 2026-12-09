# Changelog

All notable changes to the Nirvani plugin for Claude are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Each release section is headed `## [x.y.z] - YYYY-MM-DD`. The newest release comes first and must match the `version` in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`; CI enforces it.

## [1.11.0] - 2026-12-09

### Changed

- The plugin is now under the [Nirvani Plugin License](https://github.com/Nirvani-Company/nirvani-claude-plugin/blob/main/LICENSE) in place of the MIT License. You may install and run it, unchanged, to use Nirvani with an account you are allowed to use. Beyond that, you may not copy, change, redistribute or resell it. Versions up to and including 1.10.0 stay under the MIT License. Installing the plugin and using it with your Nirvani account work as before.
- The `license` field in the plugin and marketplace manifests names the new license, and the README badge and License section match.

## [1.10.0] - 2026-12-02

### Added

- Twenty-seven more tools, 259 in all: 111 read and 148 write. 109 of the write tools are destructive and 63 are for a workspace admin only. The README lists every one by area with its type.
- Email campaign control. Any member with write access can create a draft, change it, copy it and archive it; none of that sends anything. Anyone can read one campaign, preview it as it is stored to go out, and run the workspace's own check for a missing subject, sender or unsubscribe link. A workspace admin can schedule a draft for one set time and one audience, pause it, cancel it, send one real test email to a user of the workspace's own team, bring a campaign back out of the archive, and delete a draft or an archived one. There is no send now, and no tool resumes a paused campaign.
- Scheduling a campaign needs three confirmations. Called without them the tool schedules nothing and shows the campaign's name, the number of recipients and a short code for its content. It runs only when the call repeats all three, so a draft that changed after the admin looked at it is caught.
- Switching a workflow on or off, for a workspace admin only (`nirvani_workflow_status_update`). Switching one on needs the workflow's name and the number of its email and text message steps repeated back, and the number of any steps the tool cannot read. Switching one off needs the name only. No tool creates, edits or deletes a workflow.
- Workflow reads for any member: one workflow's steps with the wording its email and text message steps send (`nirvani_workflow_get`), its run history (`nirvani_workflow_logs_list`) and its counts (`nirvani_workflow_stats`).
- Stock: `nirvani_inventory_list` shows what the store counts, and `nirvani_inventory_update` sets a count or whether a price keeps selling at zero.
- Late fees, for a workspace admin only. They are set on invoice templates: `nirvani_invoice_template_late_fees_update` sets the late fee that new invoices from a template start with. `nirvani_invoice_template_payment_methods_update` sets whether a template's invoices offer bank debit only. Neither charges anyone.
- Estimate templates: list, read, create, change and, for a workspace admin, delete. An invoice template can now be deleted too, by a workspace admin.
- A core rule for email campaigns and the workflow switch, 16 in all, and a README section, "Email campaigns and the workflow switch", that says who can do what and which confirmations each call needs.

### Changed

- The README's "Owner controls" section, the core rules and the `nirvani-workspace` skill name all 63 admin only tools. The README gives the new size of each toolset.
- The `nirvani-marketing` skill covers email campaigns from draft to schedule, in place of the note that campaigns were read only. The `nirvani-billing` skill covers stock, late fees, bank debit only and estimate templates. The `nirvani-automations` skill points to the workflow switch.
- The lists of what can be removed, and of the writes that are sent once, include the new records. The docs no longer say that no tool deletes an invoice template. The `customize` command still deletes none, as its playbook does.
- Client copies of the core rules regenerated with `scripts/sync-clients.mjs`.

## [1.9.0] - 2026-12-02

### Added

- The `customize` slash command, 27 in all, with its Gemini CLI command. It walks an owner through making the workspace theirs, one area at a time: tags, custom fields with folders and custom values, pipelines and stages, calendars with groups, rooms and equipment, appointment reminders, email templates, invoice templates, products with prices and collections, and trigger links. It reads each area first, shows a short summary, asks what to add, rename or remove, shows the exact plan, and runs each change only on a yes to that item. `/nirvani:customize tags` does one area.
- The connector now serves the same walk as the `customize` playbook, so it works in any connected assistant: "Use Nirvani to help me make my workspace mine."
- The repository check holds the command to its limits: it names only tools that create, change or delete the workspace's own setup, calls every delete permanent, and keeps its rules for reminders, email templates and field folders.

### Changed

- The "Make it yours" section in the README and in the `nirvani-workspace` skill now points at the command and the playbook, and covers products, prices and trigger links.
- A new appointment reminder is saved switched off unless the admin says to start it straight away.
- The core rules name 27 playbooks. Client copies regenerated with `scripts/sync-clients.mjs`.

## [1.8.0] - 2026-12-01

### Added

- Thirty-one more tools, 232 in all: 102 read and 130 write. 96 of the write tools are destructive and 52 are for a workspace admin only. The README lists every one by area with its type.
- Customization tools for an owner: custom field folders (`nirvani_custom_field_folders_list` and its create, rename and delete), creating, changing and deleting email templates, calendar groups, rooms and equipment, the messages a calendar sends by itself (`nirvani_calendar_notifications_list` and its create, change and delete), invoice templates with the invoice settings, the store settings, product collections, and `nirvani_association_create` for a new kind of link between records.
- A "Make it yours" section in the README and in the `nirvani-workspace` skill. It walks an owner through customizing a workspace in ten steps: tags, custom fields and folders, custom values, pipeline stages, calendars and groups, rooms and equipment, appointment reminders, email templates, invoice templates and product collections. Each step names its tools, reads first, and stops for a yes before any write. It is a section and not a slash command, because the connector has no playbook for it and every command here maps to one.
- Two core rules, 15 in all. One for the messages a calendar sends by itself: they reach real customers, so the assistant shows the exact wording, the channel, who receives it and when it goes out, and gets the admin's yes first. One for the limits of the setup tools.
- The README's "Owner controls" section and the core rules name all 52 admin only tools. The README gives the size of each toolset.

### Changed

- The README, the core rules and the skills now say that changing or deleting an email template is for a workspace admin only, that on some connections a template change can only replace the whole body and cannot read it first (the tool says which applies), that field folders exist for businesses and custom objects only, and that no tool changes a contact or deal field's choices.
- The `nirvani-scheduling` skill covers groups, rooms, equipment and calendar notifications. The `nirvani-inbox` skill covers email templates. The `nirvani-billing` skill covers invoice templates, the invoice and store settings and product collections.
- The lists of what can be removed, and of the writes that are sent once, include the new records. The README states that no tool deletes an invoice template or removes a kind of link, and that no tool cancels a subscription or handles a password.

## [1.7.0] - 2026-12-01

### Added

- The `first-run` slash command, 26 in all, with its Gemini CLI command. It is the place to start on a newly connected workspace: it reads contacts, the pipeline, the calendar, conversations waiting on a reply, money owed and which automations are on, then names the three most useful things to do next, each with the sentence that starts it. Reads only.
- The connector now has a page of every playbook with a copy-ready sentence for each, at `https://mcp.nirvani.ai/playbooks`. The README links it.

## [1.6.0] - 2026-12-01

### Added

- Forty-seven more tools, 201 in all: 92 read and 109 write. 82 of the write tools are destructive and 36 are for a workspace admin only. The README lists every one by area with its type.
- Owner controls for a workspace admin: the team's roles and permission switches (`nirvani_team_list`, `nirvani_team_member_update`, `nirvani_team_member_remove`), pipelines and their stages, booking calendars, renaming a tag, renaming or deleting a custom field, creating or deleting a custom value, changing or deleting a trigger link, changing or deleting a price, deleting a product, and the permanent deletes of a conversation, a social post and a record of an object. The README's "Owner controls" section names all 36 admin only tools.
- Three bulk tools behind a dry run: `nirvani_contacts_bulk_update`, `nirvani_contacts_bulk_workflow_add` and `nirvani_opportunities_bulk_update`. Each defaults to a dry run that changes nothing, takes 50 records a call at most, and runs for real only with the token and the count the dry run returned.
- Three more reports, eleven in all: `nirvani_subscription_report`, `nirvani_tasks_completed_report` and `nirvani_calendar_utilisation_report`. Also `nirvani_social_stats`, `nirvani_email_campaign_stats` and `nirvani_contact_timeline`.
- More day-to-day tools: read one message and why it failed, send a saved email template, put a contact on a business or take it off, list and create links between records, read a calendar's setup, read the workspace profile, list and record order fulfilment, delete an estimate, change a social post, change a blog post, and take a scheduled blog post back to a draft.
- Three slash commands, 25 in all, each with its Gemini CLI command: `team-access-review` (who can see and do what, with a plan of suggested changes; reads only), `cleanup-duplicates` (likely duplicate contacts pair by pair, with missing details copied onto the one you keep on your yes) and `month-close` (revenue, refunds, recurring revenue and overdue amounts on one page; reads only).
- The core rules name the 36 admin only tools and gain a rule for the bulk tools: dry run first, show every record, then the real run.
- The `admin` toolset joins the list of address endings, for the owner controls.

### Changed

- The README, the skills and four commands no longer say that a custom field, a trigger link, a social post or an estimate cannot be removed, that a blog post's schedule cannot be cancelled, or that a contact cannot be linked to a business. Each of those now has a tool, and most are for a workspace admin only.
- The `nirvani-workspace` skill covers the owner controls and the bulk tools. The `nirvani-reports` skill covers the three new reports and their limits. The other topic skills list the new tools of their area.
- The repository checks hold `team-access-review` and `month-close` to reads only.

## [1.5.0] - 2026-11-30

### Added

- Seven slash commands, 22 in all: `quote-to-cash` (estimate, then invoice, then a recorded payment, one stage per yes), `win-back` (past customers with nothing on record for 90 days, up to 20, each with a drafted outreach), `new-client` (contact, business, deal, tasks and first appointment, confirmed group by group), `review-replies` (a drafted reply per review or comment in the inbox, to post from the workspace), and three that only read: `owner-report`, `deal-desk` and `end-of-day`.
- Five more tools, 154 in all: 79 read and 75 write. `nirvani_playbook` serves the 22 workflows to any client. `nirvani_revenue_report`, `nirvani_team_report` and `nirvani_deal_owner_report` bring the reports to eight. `nirvani_blog_post_schedule` creates a blog post that goes public on its own at a set time.
- Packages for other AI clients, in this repository: a Gemini CLI extension (`gemini-extension.json`, `GEMINI.md` and 22 commands in `commands/nirvani/`), a Codex package (`codex/`), and Cursor and VS Code packages (`clients/`). The README's "Use with other AI clients" section says what each installs, how, and whether its format was confirmed against the client's documentation.
- One source for the core rules every other client gets, `rules/nirvani-rules.md`. `scripts/sync-clients.mjs` writes each client's copy and the Gemini CLI commands, and the repository checks fail when one is out of date.
- The README explains toolsets (`?toolsets=core`, `?mode=read`): a shorter tool list for clients that cap the number of tools. They are a convenience filter, not an access control.
- Repository checks for the new parts: quote-to-cash never names the tool that creates and sends an invoice in one step; review-replies never claims a reply was posted; the content command schedules only a blog post, with its own tool; every generated client file matches its source; every client config points at the Nirvani server and nowhere else; the Gemini CLI manifest carries the plugin's version; and the admin only tools the core rules list are the ones the README marks.

### Changed

- The `content` command can schedule the blog post, only when you ask for that in so many words and confirm the exact time. It still never publishes and never schedules a social post.
- Failed payment recovery can also make a task for a past-due subscription when a workspace admin includes those. Its status lists past-due subscriptions either way. The `automations` command and the `nirvani-automations` skill ask about it.
- `nirvani_custom_field_create` can create a field with choices (dropdown, radio, checkbox or multi-select) with its options. The `nirvani-workspace` skill has the admin confirm every option, since neither a field nor its options can be changed afterwards.
- The `nirvani-reports` skill covers the three new reports and their limits, and the `nirvani-marketing` skill covers scheduling a blog post.

## [1.4.0] - 2026-11-30

### Added

- Fifteen slash commands that run the daily workflows end to end: `morning-brief`, `pipeline-review`, `cash`, `inbox`, `new-lead`, `after-call`, `book`, `no-shows`, `invoice`, `week-review`, `contact`, `clean-up`, `automations`, `content` and `setup-check`. Each one names the tools it calls, in order, and where it stops for your confirmation.
- Seven topic skills that Claude loads by area: `nirvani-sales`, `nirvani-inbox`, `nirvani-scheduling`, `nirvani-billing`, `nirvani-marketing`, `nirvani-reports` and `nirvani-automations`. Each lists its tools, how to find the ids they take, the pitfalls, and worked examples.
- Four agents that only read, for heavier jobs: `nirvani-pipeline-analyst`, `nirvani-collections`, `nirvani-inbox-triage` and `nirvani-data-auditor`. Each is instructed to call read tools only and returns findings and drafts for you to approve. The repository checks fail if an agent file names a write tool; that is an instruction backed by a check, not a technical lock.
- The README opens with what you can do in one line: the commands, the skills and the agents. It also gains a "Before you switch one on" checklist for automations.
- A change you confirm that can set off an automation is named in the plan before you say yes: a new contact with speed to lead on, a deal marked won with won deal invoicing on, an appointment marked showed or no-show with the review request or no-show recovery on.
- Repository checks for the new parts: every command and agent has a description; every tool they name is in the README's tool tables; each write tool a command names is confirmed, and called destructive or admin only where it is, in the same paragraph or list item; commands described as reads only name no write tool; the content command cannot publish or schedule and the invoice command cannot create and send in one step; agents name read tools only; and the README's counts of commands, skills and agents match the files.

### Changed

- The `nirvani-workspace` skill is now the core skill. It keeps the rules that apply everywhere (find the id first, confirm before any change, writes that are sent once, do not disturb, error answers) and points to the topic skill for each area.
- Every command, skill and agent carries the same safety rules: reads run freely, one confirmation per customer-facing send, nothing sent in a batch, drafts labelled as drafts, and each report quoted with its limits.
- The listing description and keywords reflect the wider scope.

### Fixed

- The README said every automation starts from the moment it is switched on. Six do. The invoice chaser acts on invoices that are already overdue, so switching it on sends reminders for the existing backlog from its first run. The README, the `automations` command and the `nirvani-automations` skill now say so, and the guided switch-on gets a yes to the number of invoices that will be reminded.

## [1.3.0] - 2026-11-30

### Added

- One hundred and two more tools, 149 in all: 75 read and 74 write. New areas are estimates, recurring invoices, subscriptions, orders, products and prices, coupons, documents, workspace-wide task search, followers, do not disturb, businesses and custom objects, call recordings and transcripts, email templates, blocked time, appointment notes, social posts, blog posts, media, trigger links, funnels, surveys, email campaigns, phone numbers, tags and custom fields.
- Five reports: cash, pipeline, lead sources, unanswered conversations and no-shows.
- Seven automations, each off until a workspace admin switches it on: invoice chaser, won deal invoicing, stalled deal nudge, failed payment recovery, no-show recovery, review request and speed to lead. Each has a status tool that shows what it would do before it is switched on.
- The README groups the tools by area and marks each write tool that is destructive or for a workspace admin only.
- The `nirvani-workspace` skill covers the new areas: do not disturb settings, drafts by default for social and blog posts, admin only tools, reports, and what an admin checks before switching an automation on.

### Changed

- The README states what can now be removed and by whom. Any member with write access: a note or a task on a contact, a note on an appointment, an invoice draft that was never sent. A workspace admin only: a contact, a deal, a tag, an appointment or blocked time. No tool charges a card.
- Sending a message and creating a task are attempted once. The skill checks the conversation or the contact's tasks before trying again when Nirvani did not confirm the first attempt.

## [1.2.0] - 2026-11-29

### Added

- Four invoice tools, 47 in all: create a draft invoice, send it by email or text, record a payment received outside the pay link, and void an invoice.
- The `nirvani-workspace` skill confirms line items, total, and due date before an invoice is sent, and takes only a card's last four digits.

## [1.1.0] - 2026-11-28

### Added

- Twenty-five more tools, 43 in all: team members, deal detail, notes, tasks and their edits, tag removal, appointment changes and history, duplicate checks, workspace tags, custom fields and custom values, workflows, forms and submissions, products, invoices, and payments.
- The `nirvani-workspace` skill covers the new areas: check for a duplicate before creating a contact, reuse existing tag names, look up team members before assigning, and confirm a workflow before enrolling a contact.

## [1.0.0] - 2026-11-21

First public release.

### Added

- Connection to the Nirvani remote MCP server at `https://mcp.nirvani.ai/mcp` (Streamable HTTP, OAuth 2.1 with PKCE).
- Eighteen tools: ten read tools for contacts, deals, pipelines, calendars, appointments and conversations, and eight write tools for contacts, deals, appointment booking and messages.
- `nirvani-workspace` skill: look up ids before acting, confirm before any change, report record ids after a change, and format results for a busy team.
- Marketplace manifest, so Claude Code installs the plugin straight from this repository.
- Listing icon, privacy policy link, security policy, support routes and release automation.

[1.11.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.11.0
[1.10.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.10.0
[1.9.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.9.0
[1.8.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.8.0
[1.7.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.7.0
[1.6.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.6.0
[1.5.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.5.0
[1.4.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.4.0
[1.3.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.3.0
[1.2.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.2.0
[1.1.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.1.0
[1.0.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.0.0
