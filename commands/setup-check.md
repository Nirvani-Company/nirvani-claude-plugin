---
description: Check that your Nirvani connection is ready for the common workflows. Shows who you are connected as, which areas the workspace has not granted, your calendars, pipelines, team, phone numbers and custom fields, and what is missing. Reads only.
---

# Setup check

Check what this connection can do and what is missing. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

## Steps

1. `nirvani_whoami`: workspace, email, role (admin or member), timezone, and whether the connection can write.
2. Then call these together and note, for each one, whether it answered or said the workspace has not granted that area yet:
   - `nirvani_calendars_list`
   - `nirvani_pipelines_list`
   - `nirvani_users_list`
   - `nirvani_phone_numbers_list`
   - `nirvani_custom_fields_list` with model "all"
   - `nirvani_contacts_search` with limit 1
   - `nirvani_conversations_search` with limit 1
   - `nirvani_tasks_search` with limit 1
   - `nirvani_invoices_list` with limit 1
   - `nirvani_payments_list` with limit 1
   - `nirvani_products_list` with limit 1
   - `nirvani_forms_list` with limit 1
   - `nirvani_social_accounts_list`
   - `nirvani_blog_sites_list`
   - `nirvani_workflows_list`
   - `nirvani_tags_list`
   - `nirvani_custom_values_list`

## What to show

1. **Connection**: workspace, who you are signed in as, role, timezone, read only or read and write.
2. **Areas**: a table of area and state. State is one of: working, working but empty, or not granted. For "not granted", quote the area the tool named and say a Nirvani admin allows it on the workspace's connection; every other tool keeps working.
3. **Workspace setup**: calendars (count and names), pipelines with their stages, team members with roles, phone numbers and what each can do, custom fields by record type, and connected social accounts with any expired connection.
4. **Ready for**: one line per common workflow, saying ready or what is missing:
   - Morning brief and week review: need calendars, tasks, conversations, deals and invoices to answer.
   - New lead and pipeline review: need at least one pipeline with stages.
   - Book and no-shows: need at least one calendar.
   - Inbox and after-call messages: need conversations, and write access to send. Text messages also need a phone number that can text.
   - Invoice and cash: need invoices and payments granted, and write access to create or send.
   - Content: needs marketing granted, a blog site for blog drafts, and write access.
   - Automations: status needs no special role; switching one on needs the workspace admin role.
5. **To fix**: a short numbered list, each naming who does it. The user reconnects Nirvani in Claude to allow write access. A Nirvani admin allows an area, adds a member or changes a role. Calendars, pipelines, blog sites and social accounts are set up in the workspace itself.

## Rules

- "Working but empty" is not an error. Say what is empty and which workflow that limits.
- Do not test write access by writing. Read it from `nirvani_whoami`.
- Do not show customer records from the test reads; only whether each area answered.
- Never guess at a cause. Quote what the tool said. If the answer says the workspace connection needs attention, say a Nirvani admin has to reconnect it and that nothing on the user's side fixes it.
