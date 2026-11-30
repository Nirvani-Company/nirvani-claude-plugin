# Changelog

All notable changes to the Nirvani plugin for Claude are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Each release section is headed `## [x.y.z] - YYYY-MM-DD`. The newest release comes first and must match the `version` in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`; CI enforces it.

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

[1.3.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.3.0
[1.2.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.2.0
[1.1.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.1.0
[1.0.0]: https://github.com/Nirvani-Company/nirvani-claude-plugin/releases/tag/nirvani--v1.0.0
