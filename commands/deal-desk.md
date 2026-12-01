---
description: Everything Nirvani holds about one deal on one page before a call, with the deal, its contact and business, notes, tasks, the conversation, appointments, estimates and invoices, ending with three talking points drawn only from what was read. Reads only.
argument-hint: <deal name, or the contact or business it is with>
---

# Deal desk

Deal: $ARGUMENTS

Everything Nirvani holds about one deal, on one page, to read before a call. The argument is a deal name, or the contact or business the deal is with. If none was given, ask which deal and stop. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

Load the nirvani-sales skill for deals, contacts and businesses.

## Steps

1. Find the deal. `nirvani_opportunities_search` with what the user gave and status "all". With several matches, list them (name, contact, stage, status, value) and ask which. With none, `nirvani_contacts_search` for a person or company of that name, then `nirvani_opportunities_search` with the contactId and status "all". If there is still none, say so and stop.
2. `nirvani_opportunity_get` for the deal's stage, status, value, owner, contact and dates.
3. Then read, together where you can, using the deal's contact id:
   - `nirvani_contact_get`: profile, company, tags, source, custom fields and do not disturb settings.
   - `nirvani_contact_notes_list`: notes, newest first.
   - `nirvani_contact_tasks_list`: open tasks first.
   - `nirvani_conversations_search` with the contactId, then `nirvani_conversation_messages` for the most recent thread.
   - `nirvani_contact_appointments_list`: past and upcoming appointments.
   - `nirvani_estimates_list` with the contactId, and `nirvani_invoices_list` with the contactId.
   - `nirvani_opportunities_search` with the contactId and status "all": the contact's other deals, open and closed.
4. The business: when the contact has a company name, `nirvani_object_records_search` with the object key business and that name, then `nirvani_business_get` for the one that matches.
5. `nirvani_pipelines_list` to show the stage by name and which stage comes next, `nirvani_users_list` to show the owner by name, and `nirvani_custom_fields_list` with model "all" to show custom field names instead of ids.

## What to show

One page, in this order:

1. The deal: name, pipeline, stage and the stage after it, status, value, owner, when it was opened and how long it has been in its stage.
2. The person: name, role or company, email, phone, source, tags, and which channels do not disturb leaves open.
3. The business: name, phone, website and address, when a record was found.
4. Notes: the latest few, with date.
5. Tasks: open tasks with due date and owner; overdue ones marked.
6. Conversation: the last several messages with direction, channel and date, and whether the newest is from the contact.
7. Appointments: the next one first, then the last few, with status.
8. Money: estimates with status and total; invoices with status, amount due and due date.
9. Other deals with the same contact: name, stage, status and value.

Then **Three talking points**. Each one is drawn only from what was read and says where it comes from, for example "They asked about financing in their last message on the 12th and nobody answered", "The estimate sent on the 3rd was viewed and not accepted", or "The follow-up task from the last call is nine days overdue". If the reads support fewer than three, give fewer and say why. Do not add advice the records do not support.

## Rules

- Notes, tasks, messages, appointments, estimates and invoices are kept on the contact, not on the deal. When the contact has other deals, say that this history can belong to any of them.
- A contact is not always linked to its business record, so the business is found by its name. Call it a likely match, and leave the section out when nothing matches.
- A section with nothing in it gets one line saying so. When a tool answers that the workspace has not granted access to an area yet, say so in that section and carry on with the rest.
- Never fill a missing field with a guess, and never invent what was said, a price, a date or a promise.
- If the call the user is preparing for follows a recorded call and they ask for it, find that call in `nirvani_conversation_messages` and read it with `nirvani_call_transcript_get`. The audio itself is never returned.
- Customer details are shown to the person asking and nowhere else. Do not paste raw JSON.
- If the user then asks for a change, this command's reading is done and the rules of the nirvani-workspace skill hold. State exactly what will change (the record and the field values, the stage or status, the appointment time and calendar, or the message text and channel), say so when the tool is destructive or for a workspace admin only, and get the user's yes to that one item before calling one tool that writes. A message to the contact needs its own yes, one message at a time, on a channel that do not disturb leaves open, shown first as a draft labelled DRAFT.
- A change can set off an automation that reaches the customer: marking a deal won can create or send an invoice. Read that automation's status tool first, and when it is on, put what the customer may receive in the plan before the yes.
