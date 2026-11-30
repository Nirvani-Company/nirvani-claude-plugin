---
name: nirvani-workspace
description: Use when the user asks about their Nirvani workspace or customers: contacts, leads, deals, pipelines, appointments, calendars, conversations, texts, emails, calls, notes, tasks, tags, workflows, forms, surveys, products, invoices, estimates, payments, documents, social or blog posts, reports, or automations. Covers lookups, updates, booking, follow-ups, messaging, billing, and reporting through the Nirvani connector tools (nirvani_*).
---

# Working in a Nirvani workspace

The Nirvani connector exposes 149 tools prefixed `nirvani_`: 75 read tools and 74 write tools. Read tools never change data. Write tools create, change or remove customer records, send real messages, and bill customers, so treat them carefully. The README lists every tool by area.

## Start every task from an id

- Contacts: call `nirvani_contacts_search` with the name, email, phone, or company the user gave you. Confirm the match when more than one contact comes back. Use `nirvani_contact_get` for the full profile.
- Deals: call `nirvani_pipelines_list` once to learn pipeline and stage ids, then `nirvani_opportunities_search`. Stage names in the user's words map to stage ids from the pipeline list. `nirvani_opportunity_upsert` creates a deal or updates the one the contact already has in that pipeline.
- Appointments: call `nirvani_calendars_list` for calendar ids, then `nirvani_calendar_free_slots` before booking with `nirvani_appointment_book`. `nirvani_blocked_slots_list` shows time that cannot be booked.
- Conversations: `nirvani_conversations_search` by contact id, then `nirvani_conversation_messages` for the thread. `nirvani_call_transcript_get` reads a recorded call; the audio itself is never returned.
- Before creating a contact: call `nirvani_contact_find_duplicate` with the email or phone. If one exists, update it with `nirvani_contact_update` instead.
- A contact's history: `nirvani_contact_notes_list`, `nirvani_contact_tasks_list`, and `nirvani_contact_appointments_list`. Edit a note with `nirvani_contact_note_update`, a task with `nirvani_contact_task_update`, and finish a task with `nirvani_contact_task_complete`. Tasks across the whole workspace: `nirvani_tasks_search`.
- People to assign: `nirvani_users_list` returns the user ids that task, deal owner and follower fields take.
- Tags, fields, automations: `nirvani_tags_list` before tagging, so you reuse the names automations key on; `nirvani_custom_fields_list` for custom field ids; `nirvani_workflows_list` before `nirvani_contact_workflow_add`, which starts a workflow that can message the contact. `nirvani_contacts_bulk_tag` changes up to 100 contacts at once and can start or stop automations keyed on the tag, so read the list of contacts back first.
- Leads and money: `nirvani_forms_list` and `nirvani_form_submissions_list` for what people submitted; `nirvani_products_list` and `nirvani_product_get` for what the business sells and at what price; `nirvani_invoices_list`, `nirvani_invoice_get`, `nirvani_estimates_list`, and `nirvani_payments_list` for what was quoted, billed and paid.
- Merge fields such as the office phone or booking link: `nirvani_custom_values_list`.
- Unsure which workspace is connected, or whether the user is a workspace admin: call `nirvani_whoami`.

## Before any write

State exactly what will change and ask the user to confirm: the contact, the field values, the stage or status, the appointment time and calendar, or the message text and channel. Then call one write tool. After it returns, report the record id so the user can refer to it later.

## Writes that are sent once

Sending a message and creating a task are single attempt: the connector tries once and never repeats it automatically. The same holds for every send, every delete, recording a payment, and creating invoices, posts, media files, trigger links, tags and custom fields.

- If the answer says Nirvani did not confirm the write, do not try again straight away. Check first, with the tool the answer names: `nirvani_conversation_messages` after `nirvani_message_send`, `nirvani_contact_tasks_list` after `nirvani_contact_task_create`, `nirvani_invoice_get` after an invoice send or payment.
- Try again only when the check shows the write did not happen. Tell the user what you found either way.
- A rate limit answer on a message or a task means it was not sent. Wait a minute, then ask the user before sending again.

## Messages

- SMS needs a plain text message. Keep it short and include the business name when the contact may not recognize the number.
- Email needs a subject plus a plain text body (html is optional). Do not send marketing to many contacts from this connector; it is for one conversation at a time.
- Do not disturb: `nirvani_contact_get` shows a contact's settings. Do not message a contact on a channel that is switched off for them. `nirvani_contact_dnd_update` switches channels on or off one by one; confirm the contact and the channels first. A channel the contact opted out of themselves stays blocked and cannot be reopened from here.
- `nirvani_message_schedule_cancel` stops a scheduled text or email, and the cancel cannot be undone. `nirvani_inbound_message_add` records a message the contact sent outside Nirvani; it sends nothing, cannot be removed, and can start automations that run on a customer reply.

## Billing

- `nirvani_invoice_create` and `nirvani_estimate_create` make drafts. Read back the line items, total, and due or expiry date before `nirvani_invoice_send` or `nirvani_estimate_send`, which reach the customer and cannot be recalled. `nirvani_invoice_update` edits a draft only.
- `nirvani_invoice_text2pay` creates and sends in one step, so confirm everything before calling it.
- `nirvani_invoice_record_payment` is only for money already received (cash, check, card in person, bank transfer); take only a card's last four digits. No tool charges a card.
- `nirvani_invoice_void` voids a sent invoice that should not be paid, and discards a draft that was never sent.
- A recurring invoice from `nirvani_invoice_schedule_create` is a draft that sends nothing. `nirvani_invoice_schedule_start` begins billing the customer every cycle; confirm the amount, the cycle and the start date first. `nirvani_invoice_schedule_cancel` stops further invoices.
- `nirvani_document_send` and `nirvani_document_template_send` email a document for signature and cannot be recalled.

## Social posts, blog posts and media

- `nirvani_social_post_create` and `nirvani_blog_post_create` save a draft by default. Schedule or publish only when the user asks for it in so many words, and read the full text back first: a published post is public and no tool here takes it down.
- Look up accounts with `nirvani_social_accounts_list` and blog sites with `nirvani_blog_sites_list` first.
- `nirvani_media_upload` takes a public https link, or the file's bytes up to 2.5 MB. No tool removes a media file, a trigger link or a custom field again, so confirm names before creating one.
- `nirvani_custom_field_create` makes text, number, money, phone and date fields. Fields with a list of choices are made in the workspace itself.

## Removing records

- Any member with write access can remove a note or a task on a contact (`nirvani_contact_note_delete`, `nirvani_contact_task_delete`) and a note on an appointment (`nirvani_appointment_note_delete`).
- Only a workspace admin can remove a contact (`nirvani_contact_delete`), a deal (`nirvani_opportunity_delete`), a tag (`nirvani_tag_delete`), or an appointment or blocked time (`nirvani_appointment_delete`).
- Every removal is permanent. Name the exact record and get a clear yes first. Offer the option that keeps history where one exists: close a deal as lost with `nirvani_opportunity_update`, cancel an appointment with `nirvani_appointment_update`, take a tag off one contact with `nirvani_contact_remove_tags`.

## Reports

`nirvani_cash_report`, `nirvani_pipeline_report`, `nirvani_lead_source_report`, `nirvani_unanswered_report` and `nirvani_no_show_report` are read-only summaries any member can ask for. Lead with the numbers the user asked about, and pass on any note in the answer that a total may be incomplete.

## Automations

Seven automations each have a status tool (any member) and a settings tool (workspace admin only): invoice chaser, won deal invoicing, stalled deal nudge, failed payment recovery, no-show recovery, review request, and speed to lead. Every one is off until a workspace admin switches it on.

- Call the status tool first, for example `nirvani_invoice_chaser_status` or `nirvani_speed_to_lead_status`, and show the user what the automation would do before any settings change.
- `nirvani_no_show_recovery_settings`, `nirvani_review_request_settings` and `nirvani_speed_to_lead_settings` send real messages to customers once on. The admin writes the message text; do not write and save one without the admin reading and approving the exact wording. Email is the default. They skip contacts marked do not contact, send in daytime hours only, are capped per day, and stop for anyone who replies STOP.
- `nirvani_invoice_chaser_settings` and `nirvani_won_deal_invoicing_settings` can send invoices to customers. `nirvani_stalled_deal_nudge_settings` and `nirvani_payment_recovery_settings` only make tasks for the team.
- If the user is not a workspace admin, say so and show the status instead.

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

Use ISO 8601 with the workspace timezone offset when booking or listing appointments, for example `2026-11-03T14:00:00-06:00`. `nirvani_whoami` reports the workspace timezone.
