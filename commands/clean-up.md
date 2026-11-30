---
description: A data hygiene audit of your Nirvani workspace. Finds likely duplicate contacts, contacts with no email and no phone, deals with no value or owner, long overdue tasks and past appointments never marked. Audits first, then offers fixes one group at a time, each on your yes.
argument-hint: "[area to check]"
---

# Clean-up

Audit the workspace's data and list what needs tidying. Arguments, if any: $ARGUMENTS

The audit comes first and only reads. Fixes come after, one group at a time, and each runs only on the user's yes.

## Audit steps

1. `nirvani_whoami` for the user's role and the workspace timezone.
2. Contacts: page through `nirvani_contacts_search` with no query, limit 50, up to 10 pages. From what was read:
   - Likely duplicates: contacts that share an email, share a phone number, or share the same full name and company. Group them.
   - Unreachable: contacts with no email and no phone.
3. Deals: page through `nirvani_opportunities_search` with status "open", limit 50, up to 10 pages. Flag deals with no value or a value of zero, and deals with no owner. `nirvani_pipelines_list` gives stage names.
4. Tasks: `nirvani_tasks_search` with completed false and dueTo set to 30 days ago. These are open tasks more than 30 days overdue. A search by due date reads the 500 tasks with the latest due dates and says when older matches may be missing.
5. Appointments: `nirvani_no_show_report` with days 31 for how many past appointments were never marked, then `nirvani_calendar_events_list` for the same period to name the past appointments whose status is still new or confirmed. With no calendarId it searches at most 20 calendars and says how many it did not search.
6. `nirvani_users_list` to show owners by name.

## What to show

Start with how much was read, so the user knows the audit's reach: how many contacts and deals, over how many pages, and that anything beyond that was not checked. When the task search says older matches may be missing, repeat it. When the appointment list says some calendars were not searched, repeat how many. Then five groups, each with a count and a short table of the first 20 findings with record ids:

1. Likely duplicate contacts, grouped, with what they share.
2. Contacts with no email and no phone.
3. Open deals with no value, and open deals with no owner.
4. Open tasks more than 30 days overdue, with owner.
5. Past appointments never marked as showed or no-show.

Call duplicates "likely". Two records that share a name can be two different people.

## Fixes, one group at a time

Ask which group the user wants to work on. Do one group, then come back to the list. For every fix, show the exact records and the exact change, and run it only on the user's yes.

- Duplicates: no tool here merges contacts. Show each pair side by side and say the merge is done in the workspace.
- Copying a missing email or phone onto the record the user keeps: ask the user to confirm the exact fields, then `nirvani_contact_update`. It is destructive: it overwrites the fields passed. Never pass tags to it, because that replaces the whole tag list.
- Deleting a spare record: `nirvani_contact_delete` is destructive, permanent and for a workspace admin only. Name the exact contact and ask the user to confirm each one. Never delete in bulk.
- Unreachable contacts: add the details the user supplies with a confirmed contact update as above, or tag them for review. For a tag, check `nirvani_tags_list` for an existing name, ask the user to confirm the contacts and the tag, then `nirvani_contact_add_tags`. Never make up an email or a phone number.
- Deals: ask the user to confirm the value or the owner they gave, then `nirvani_opportunity_update`. It is destructive: it overwrites the fields passed. Never guess a value.
- Finishing a task: ask the user to confirm which, then `nirvani_contact_task_complete`.
- Moving a task's due date or owner: ask the user to confirm the change, then `nirvani_contact_task_update`, which is destructive.
- Removing a task: ask the user to confirm the exact task, then `nirvani_contact_task_delete`, which is destructive and permanent.
- Appointments: mark each one showed or no-show only on the user's word for that appointment. First read `nirvani_no_show_recovery_status` and `nirvani_review_request_status`. When either is on, say in the plan that marking no-show can send the contact a rebooking message, or that marking showed can send a review request. Then ask the user to confirm and call `nirvani_appointment_update`, which is destructive.

## Rules

- A yes covers the records the user has seen listed, nothing more. A change to many records is read back in full first.
- After an error or an unclear answer on a write, read the record again before trying a second time.
- Never invent a value, an owner, an email or an attendance status.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly, skip that group and carry on with the rest.
