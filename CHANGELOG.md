# Changelog

All notable changes to the Nirvani plugin for Claude are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Each release section is headed `## [x.y.z] - YYYY-MM-DD`. The newest release comes first and must match the `version` in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`; CI enforces it.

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

[1.5.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.5.0
[1.4.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.4.0
[1.3.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.3.0
[1.2.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.2.0
[1.1.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.1.0
[1.0.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.0.0
