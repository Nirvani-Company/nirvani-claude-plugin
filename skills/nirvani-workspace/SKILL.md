---
name: nirvani-workspace
description: Use when the user asks about their Nirvani workspace or customers: contacts, leads, deals, pipelines, appointments, calendars, conversations, texts, emails, notes, tasks, tags, workflows, forms, products, invoices, or payments. Covers lookups, updates, booking, follow-ups, and messaging through the Nirvani connector tools (nirvani_*).
---

# Working in a Nirvani workspace

The Nirvani connector exposes 47 tools prefixed `nirvani_`. Read tools never change data. Write tools create or change customer records and send real messages, so treat them carefully.

## Start every task from an id

- Contacts: call `nirvani_contacts_search` with the name, email, phone, or company the user gave you. Confirm the match when more than one contact comes back. Use `nirvani_contact_get` for the full profile.
- Deals: call `nirvani_pipelines_list` once to learn pipeline and stage ids, then `nirvani_opportunities_search`. Stage names in the user's words map to stage ids from the pipeline list.
- Appointments: call `nirvani_calendars_list` for calendar ids, then `nirvani_calendar_free_slots` before booking with `nirvani_appointment_book`.
- Conversations: `nirvani_conversations_search` by contact id, then `nirvani_conversation_messages` for the thread.
- Before creating a contact: call `nirvani_contact_find_duplicate` with the email or phone. If one exists, update it with `nirvani_contact_update` instead.
- A contact's history: `nirvani_contact_notes_list`, `nirvani_contact_tasks_list`, and `nirvani_contact_appointments_list`. Edit a note with `nirvani_contact_note_update`, a task with `nirvani_contact_task_update`, and finish a task with `nirvani_contact_task_complete`.
- People to assign: `nirvani_users_list` returns the user ids that task and deal owner fields take.
- Tags, fields, automations: `nirvani_tags_list` before tagging, so you reuse the names automations key on; `nirvani_custom_fields_list` for custom field ids; `nirvani_workflows_list` before `nirvani_contact_workflow_add`, which starts a workflow that can message the contact.
- Leads and money: `nirvani_forms_list` and `nirvani_form_submissions_list` for what people submitted; `nirvani_products_list` for what the business sells; `nirvani_invoices_list`, `nirvani_invoice_get`, and `nirvani_payments_list` for what was billed and paid.
- Merge fields such as the office phone or booking link: `nirvani_custom_values_list`.
- Billing: `nirvani_invoice_create` makes a draft from the contact's record; read back the line items, total, and due date before `nirvani_invoice_send`, which reaches the customer and cannot be recalled. `nirvani_invoice_record_payment` is only for money already received (cash, check, card in person, bank transfer); take only a card's last four digits. `nirvani_invoice_void` voids a sent invoice that should not be paid, and discards a draft that was never sent. If a send or payment answers that Nirvani did not confirm it, check the invoice with `nirvani_invoice_get` before trying again.
- Unsure which workspace is connected: call `nirvani_whoami`.

## Before any write

State exactly what will change and ask the user to confirm: the contact, the field values, the stage or status, the appointment time and calendar, or the message text and channel. Then call one write tool. After it returns, report the record id so the user can refer to it later.

## Messages

- SMS needs a plain text message. Keep it short and include the business name when the contact may not recognize the number.
- Email needs a subject plus a plain text body (html is optional). Do not send marketing to many contacts from this connector; it is for one conversation at a time.

## Reading results

Tool results carry a one line summary followed by JSON. Summarize for the user in prose or a short table: names, stage, value, next appointment, last message. Do not paste raw JSON unless the user asks for it.

## When a tool reports an error

- "connection is read-only": the user connected without write access. Ask them to reconnect Nirvani in Claude and allow write access.
- "workspace connection needs attention": the workspace's platform connection must be reconnected by the Nirvani admin. Tell the user; nothing on their side fixes it.
- "has not granted access to ... yet": the workspace has not allowed that area (for example forms or payments) on its connection. Tell the user their Nirvani admin can allow it; every other tool still works.
- "no longer enabled" or "access was removed": the workspace or the user's membership was revoked by the Nirvani admin.
- Validation messages name the field to fix. Adjust and retry once.

## Dates and times

Use ISO 8601 with the workspace timezone offset when booking or listing appointments, for example `2026-11-03T14:00:00-06:00`. `nirvani_whoami` reports the workspace timezone.
