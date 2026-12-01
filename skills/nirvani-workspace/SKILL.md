---
name: nirvani-workspace
description: Core rules for working in a Nirvani workspace through the Nirvani connector tools (nirvani_*). Use for any request about the user's Nirvani workspace or customers, such as contacts, leads, deals, appointments, conversations, tasks, invoices, content, reports or automations. Covers finding ids, confirming before any change, writes that are sent once, do not disturb, error answers, the owner controls for a workspace admin, the bulk tools, and which topic skill to load next.
---

# Working in a Nirvani workspace

The Nirvani connector exposes 201 tools prefixed `nirvani_`: 92 read tools and 109 write tools. 36 of the write tools are for a workspace admin only. Read tools never change data. Write tools create, change or remove customer records, send real messages, and bill customers. The README lists every tool by area and marks each one that is destructive or for a workspace admin only.

This is the core skill. It holds the rules that apply everywhere. Load the topic skill for the area you are working in:

| Area | Skill |
| --- | --- |
| Contacts, deals, tasks, businesses, followers, a contact's timeline, links between records, the bulk tools | nirvani-sales |
| Conversations, sending a message or a saved email template, do not disturb, scheduled messages, call transcripts | nirvani-inbox |
| Calendars and their setup, free slots, booking, blocked time, appointment notes, no-shows | nirvani-scheduling |
| Invoices, estimates, recurring invoices, payments, subscriptions, orders and fulfilment, products and prices, coupons, documents | nirvani-billing |
| Social and blog posts, media, trigger links, funnels, surveys, forms, email campaigns, social and campaign statistics | nirvani-marketing |
| The eleven reports and what each number means | nirvani-reports |
| The seven automations and how to switch one on | nirvani-automations |

The plugin's slash commands run the common workflows end to end (morning brief, end of day, inbox, review replies, new lead, new client, contact, deal desk, book, after call, invoice, quote to cash, cash, no-shows, win back, pipeline review, week review, owner report, content, clean-up, setup check, automations, team access review, cleanup duplicates, month close). When a request matches one, follow that command's steps.

The connector serves the same 25 workflows itself, so they also work where this plugin's commands are not installed. `nirvani_playbook` is a read tool: with no name it lists the playbooks with what each one needs, and with a name (for example morning brief or quote to cash, in any spelling) and what the user gave as input it returns the steps, which name the tools to run and where to stop for the user's yes. Reading a playbook changes nothing. When a command file is loaded, follow the command; otherwise get the playbook.

## Start every task from an id

Every tool works on ids, and ids come from the lookup tools. Never guess one.

- Workspace, role and timezone: `nirvani_whoami`.
- Contact ids: `nirvani_contacts_search` by name, email, phone or company. Confirm the match when more than one comes back. `nirvani_contact_get` reads the full profile.
- Pipeline and stage ids: `nirvani_pipelines_list`. Deal ids: `nirvani_opportunities_search`.
- Calendar ids: `nirvani_calendars_list`. Appointment ids: `nirvani_calendar_events_list` or `nirvani_contact_appointments_list`.
- Conversation ids: `nirvani_conversations_search`. Message ids: `nirvani_conversation_messages`.
- Team member ids, for owners, assignees and followers: `nirvani_users_list`. Each member's role and permission switches, for a workspace admin: `nirvani_team_list`.
- The workspace's own name, address, phone, email, website and timezone: `nirvani_workspace_profile`. No tool changes it.
- Task ids: `nirvani_contact_tasks_list` or `nirvani_tasks_search`.
- Tag names: `nirvani_tags_list`. Custom field ids: `nirvani_custom_fields_list`. Shared merge fields such as the office phone or booking link: `nirvani_custom_values_list`.
- Workflow ids: `nirvani_workflows_list`. Object keys for custom records: `nirvani_object_schemas_list`. The kinds of link between records: `nirvani_associations_list`.

## Safety rules

1. **Reads run freely.** Anything that sends a message, sends an invoice, an estimate or a document, records a payment, deletes, publishes, or changes an automation setting is shown as a draft or a plan first, and runs only after the user says yes to that specific item.
2. **Confirm before any write.** State exactly what will change: the record, the field values, the stage or status, the appointment time and calendar, or the message text and channel. Then call one write tool. After it returns, report the record id.
3. **One confirmation per customer-facing send. Never batch-send.** "Send them all" is not a confirmation; go one at a time.
4. **Name destructive and admin only tools as such** when you propose one. The README's Type column says which they are.
5. **Respect do not disturb.** Before drafting a message, read the contact's settings with `nirvani_contact_get`. Do not draft or send on a channel that is switched off, and say that the channel is off.
6. **Never invent customer data, amounts or message text presented as the user's.** Label every draft DRAFT. If a fact is missing, ask.
7. **A missing area is not an error.** When a tool answers that the workspace has not granted access to an area yet, say so plainly, say that a Nirvani admin can allow it, and carry on with the rest.
8. **State a report's limits when you quote its numbers.** Amounts are totalled per currency and never summed across currencies. See nirvani-reports.
9. **Put side-effect sends in the plan before the yes.** A confirmed write can set off an automation that reaches a customer: creating a contact (speed to lead), marking a deal won (won deal invoicing), marking an appointment showed (review request) or no-show (no-show recovery). Read that automation's status tool first, and when it is on, say in the plan what the customer may receive. See nirvani-automations.

## Writes that are sent once

Sending a message and creating a task are single attempts: the connector tries once and never repeats it automatically. The same holds for every send, every delete, recording a payment, scheduling a blog post, marking an order fulfilled, and creating invoices, posts, media files, trigger links, tags, custom fields, calendars and pipelines.

- If the answer says Nirvani did not confirm the write, do not try again straight away. Check first, with the tool the answer names: `nirvani_conversation_messages` after `nirvani_message_send`, `nirvani_contact_tasks_list` after `nirvani_contact_task_create`, `nirvani_invoice_get` after an invoice send or a payment.
- Try again only when the check shows the write did not happen. Tell the user what you found either way.
- A rate limit answer on a message or a task means it was not sent. Wait a minute, then ask the user before sending again.

## Removing records

- Any member with write access can remove a note or a task on a contact (`nirvani_contact_note_delete`, `nirvani_contact_task_delete`), a note on an appointment (`nirvani_appointment_note_delete`), and an estimate draft that was never sent (`nirvani_estimate_delete`).
- Only a workspace admin can remove a contact (`nirvani_contact_delete`), a deal (`nirvani_opportunity_delete`), a tag (`nirvani_tag_delete`), an appointment or blocked time (`nirvani_appointment_delete`), a conversation with its messages (`nirvani_conversation_delete`), a calendar (`nirvani_calendar_delete`), an empty pipeline (`nirvani_pipeline_delete`), a custom field (`nirvani_custom_field_delete`), a custom value (`nirvani_custom_value_delete`), a trigger link (`nirvani_trigger_link_delete`), a social post (`nirvani_social_post_delete`), a price or a product (`nirvani_price_delete`, `nirvani_product_delete`), a record of an object (`nirvani_object_record_delete`), a link between two records (`nirvani_record_relation_delete`), an estimate the customer already received (`nirvani_estimate_delete`), and a team member (`nirvani_team_member_remove`).
- Every removal is permanent. Name the exact record and get a clear yes first. Offer the option that keeps history where one exists: close a deal as lost with `nirvani_opportunity_update`, cancel an appointment with `nirvani_appointment_update`, take a tag off one contact with `nirvani_contact_remove_tags`.

## Tags, fields and workflows

- Call `nirvani_tags_list` before tagging, so you reuse the names automations key on. `nirvani_contacts_bulk_tag` changes up to 100 contacts at once, has no dry run, and can start or stop automations keyed on the tag, so read the list of contacts back first.
- `nirvani_contact_workflow_add` starts a workflow that can message the contact. Name the workflow and the contact and confirm first.
- `nirvani_custom_field_create` and `nirvani_custom_value_update` are for a workspace admin only. A custom field is text, long text, number, decimal, money, phone or date, or a field with choices: dropdown and radio take one choice, checkbox and multi-select take several. A field with choices needs its options (1 to 50, each different) and no other type takes them. Read the name, the type and every option back and confirm them first: no tool changes a field's type or its options afterwards. After creating one, report the options as the answer shows them, not as they were sent. When the answer says the field was made without all of its choices, do not create it again: say which choices are missing and that they are added to the field in the workspace's settings. A changed custom value is overwritten everywhere it is used, straight away.

## Owner controls: for a workspace admin only

36 write tools answer a workspace admin only. `nirvani_whoami` shows the role. When the user is not an admin, say so, name the tool as admin only, and do not look for another route to the same change. Every one of these is confirmed by the admin first, one change per yes.

| Area | Admin only tools |
| --- | --- |
| Team | `nirvani_team_member_update`, `nirvani_team_member_remove`. The read tool `nirvani_team_list` also answers an admin only. |
| Pipelines | `nirvani_pipeline_create`, `nirvani_pipeline_update`, `nirvani_pipeline_delete` |
| Calendars | `nirvani_calendar_create`, `nirvani_calendar_update`, `nirvani_calendar_delete` (see nirvani-scheduling) |
| Tags, fields and values | `nirvani_tag_update`, `nirvani_tag_delete`, `nirvani_custom_field_create`, `nirvani_custom_field_update`, `nirvani_custom_field_delete`, `nirvani_custom_value_create`, `nirvani_custom_value_update`, `nirvani_custom_value_delete` |
| Trigger links and social posts | `nirvani_trigger_link_update`, `nirvani_trigger_link_delete`, `nirvani_social_post_delete` (see nirvani-marketing) |
| Prices and products | `nirvani_price_update`, `nirvani_price_delete`, `nirvani_product_delete` (see nirvani-billing) |
| Permanent deletes | `nirvani_contact_delete`, `nirvani_opportunity_delete`, `nirvani_appointment_delete`, `nirvani_conversation_delete`, `nirvani_object_record_delete` |
| Links between records | `nirvani_record_relation_create`, `nirvani_record_relation_delete` |
| Automations | The seven settings tools (see nirvani-automations) |

What to say before the yes:

- **Team.** `nirvani_team_member_update` changes a role or permission switches, and what the person can see and do changes straight away. Switch names come from `nirvani_team_list`. `nirvani_team_member_remove` deletes the user for good; it takes the email as well as the id, and what the person owned stays and is no longer assigned to anyone who can sign in. Both refuse agency staff, a user who is in more than one workspace, and the admin's own user. Neither sets an email or any sign-in detail. Suggest switching access off before removing a person. One person per yes.
- **Pipelines.** A new pipeline needs its stages, and a name already in use is refused. On an update, stages not named stay as they are and new ones go to the end. A stage that holds a deal of any status cannot be removed, and a pipeline that holds a deal cannot be deleted: its deals are moved first.
- **Tags.** `nirvani_tag_update` renames a tag. Whether contacts and automations keyed on the old name follow is decided by the workspace, so check one contact and the automations afterwards.
- **Custom fields.** `nirvani_custom_field_update` renames a field or changes its placeholder; type, options and stored values stay. `nirvani_custom_field_delete` removes the field and the value it holds on every record, for good. Forms, automations and templates that use it stop getting a value.
- **Custom values.** `nirvani_custom_value_create` returns the merge key that puts the value in a message. After `nirvani_custom_value_delete`, every message, template and automation that uses the key shows nothing in its place.
- **Links between records.** `nirvani_associations_list` gives the kinds of link and which record comes first. `nirvani_record_relations_list` shows the links one record has. Creating a link is a single attempt: check that list before trying again.

## Bulk tools

Three tools change many records in one call: `nirvani_contacts_bulk_update` (owner, lead source or custom field values), `nirvani_contacts_bulk_workflow_add` (enroll contacts in one workflow) and `nirvani_opportunities_bulk_update` (stage, status or both). All three are destructive.

1. Call the tool plainly. It defaults to a dry run: nothing changes, and the answer lists the records that would change, the ones already as asked, the ones that cannot be changed, a count and a token.
2. Show the user every record on the list and the count. Wait for a yes to that list.
3. Send the same call again as the real run, with the token and the count the dry run returned. The token lasts 15 minutes and works once.
4. When the real run is refused because the records or values changed, run the dry run again and show the new list. Never reuse a token.
5. Report what changed, what failed and what got no clear answer. A record with no clear answer is not sent again: read it before deciding.

The cap is 50 records a call. For more, run a new dry run for the next 50, each on its own yes. `nirvani_contacts_bulk_tag` is the older bulk tool: up to 100 contacts and no dry run.

## Reading results

Tool results carry a one line summary followed by JSON. Summarize for the user in prose or a short table: names, stage, value, next appointment, last message. Do not paste raw JSON unless the user asks for it.

## When a tool reports an error

- "connection is read-only": the user connected without write access. Ask them to reconnect Nirvani in Claude and allow write access.
- "Only a workspace admin can": the tool is for a workspace admin. Tell the user to ask an admin of their Nirvani workspace; do not look for another route to the same change.
- "did not confirm": a write that is sent once got no clear answer. Check before trying again, as described above.
- "workspace connection needs attention": the workspace's platform connection must be reconnected by the Nirvani admin. Tell the user; nothing on their side fixes it.
- "has not granted access to ... yet": the workspace has not allowed that area (for example forms or payments) on its connection. Tell the user their Nirvani admin can allow it; every other tool still works.
- "no longer enabled" or "access was removed": the workspace or the user's membership was revoked by the Nirvani admin.
- Validation messages name the field to fix. Adjust and retry once.

## Dates and times

Use ISO 8601 with the workspace timezone offset when booking or listing appointments, for example `2026-11-03T14:00:00-06:00`. `nirvani_whoami` reports the workspace timezone. "Today", "this week" and "overdue" always mean the workspace's day, not the user's device.
