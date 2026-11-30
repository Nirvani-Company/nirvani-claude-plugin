---
description: A 360 view of one person in Nirvani, with profile, do not disturb, deals, appointments, tasks, notes, recent messages and invoices. Reads only.
argument-hint: <name, email or phone>
---

# Contact 360

Who: $ARGUMENTS

If nobody was named, ask for a name, an email or a phone number and stop. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

## Steps

1. `nirvani_contacts_search` with what the user gave. With several matches, list them (name, email, phone, company) and ask which. With none, say so.
2. Then read, together where you can, using the contact id:
   - `nirvani_contact_get`: full profile, tags, owner, source, custom fields and do not disturb settings.
   - `nirvani_opportunities_search` with the contactId and status "all": every deal, open and closed.
   - `nirvani_contact_appointments_list`: past and upcoming appointments.
   - `nirvani_contact_tasks_list`: open tasks first.
   - `nirvani_contact_notes_list`: notes, newest first.
   - `nirvani_conversations_search` with the contactId, then `nirvani_conversation_messages` for the most recent thread.
   - `nirvani_invoices_list` with the contactId, and `nirvani_payments_list` with the contactId.
3. `nirvani_pipelines_list` to show stage names, `nirvani_users_list` to show owners by name, and `nirvani_custom_fields_list` to show custom field names instead of ids.

## What to show

One page, in this order:

1. **Profile**: name, company, email, phone, address, owner, source, tags, added date, and custom fields that have a value.
2. **Do not disturb**: which channels are open and which are switched off. Say it plainly, for example "Text messages are off for this contact; email is open."
3. **Deals**: name, pipeline, stage, status, value, owner.
4. **Appointments**: the next one first, then the last few, with status.
5. **Tasks**: open tasks with due date and owner; overdue ones marked.
6. **Notes**: the latest few, with date.
7. **Recent messages**: the last several messages with direction, channel and date, and whether the newest is from the contact.
8. **Invoices and payments**: status, amount due, due date; payments received.

End with one line on what stands out, such as an overdue invoice, an open task past due or a message waiting for a reply, and the command that deals with it.

## Rules

- Customer details are shown to the person asking and nowhere else. Do not paste raw JSON.
- A section with nothing in it gets one line saying so. When a tool answers that the workspace has not granted access to an area yet, say so in that section and carry on with the rest.
- Never fill a missing field with a guess.
- If the user then asks for a change, show it and confirm it first, as the nirvani-workspace skill describes.
