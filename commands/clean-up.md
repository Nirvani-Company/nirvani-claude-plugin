---
description: A read-only data hygiene audit of your Nirvani workspace. Finds likely duplicate contacts, contacts with no email and no phone, deals with no value or owner, long overdue tasks and past appointments never marked. Lists findings and offers fixes one group at a time, each after you confirm it.
argument-hint: "[area to check]"
---

# Clean-up

Audit the workspace's data and list what needs tidying. Arguments, if any: $ARGUMENTS

The audit itself only reads. Nothing changes unless the user picks a fix afterwards and confirms it.

## Audit steps

1. `nirvani_whoami` for the user's role and the workspace timezone.
2. Contacts: page through `nirvani_contacts_search` with no query, limit 50, up to 10 pages. From what was read:
   - Likely duplicates: contacts that share an email, share a phone number, or share the same full name and company. Group them.
   - Unreachable: contacts with no email and no phone.
3. Deals: page through `nirvani_opportunities_search` with status "open", limit 50, up to 10 pages. Flag deals with no value or a value of zero, and deals with no owner. `nirvani_pipelines_list` gives stage names.
4. Tasks: `nirvani_tasks_search` with completed false and dueTo set to 30 days ago. These are open tasks more than 30 days overdue.
5. Appointments: `nirvani_no_show_report` with days 31 for how many past appointments were never marked, then `nirvani_calendar_events_list` for the same period to name the past appointments whose status is still new or confirmed.
6. `nirvani_users_list` to show owners by name.

## What to show

Start with how much was read, so the user knows the audit's reach: how many contacts and deals, over how many pages, and that anything beyond that was not checked. Then five groups, each with a count and a short table of the first 20 findings with record ids:

1. Likely duplicate contacts, grouped, with what they share.
2. Contacts with no email and no phone.
3. Open deals with no value, and open deals with no owner.
4. Open tasks more than 30 days overdue, with owner.
5. Past appointments never marked as showed or no-show.

Call duplicates "likely". Two records that share a name can be two different people.

## Fixes, one group at a time

Ask which group the user wants to work on. Do one group, then come back to the list. For every fix, show the exact records and the exact change, and run it only after the user says yes. Ask the user to confirm each group's plan before its first write.

- Duplicates: no tool here merges contacts. Show each pair side by side and say the merge is done in the workspace. Copying a missing email or phone onto the record the user keeps uses `nirvani_contact_update`, which is destructive: it overwrites the fields passed. Deleting the spare record uses `nirvani_contact_delete`, which is destructive, permanent and for a workspace admin only: name the exact contact and get a clear yes for each one. Never delete in bulk.
- Unreachable contacts: add the details the user supplies with `nirvani_contact_update`, or tag them for review with `nirvani_contact_add_tags` after checking `nirvani_tags_list` for an existing tag name. Never make up an email or a phone number.
- Deals: set the value or the owner the user gives with `nirvani_opportunity_update`, which is destructive: it overwrites the fields passed. Never guess a value.
- Tasks: finish a task with `nirvani_contact_task_complete`, or move its due date or owner with `nirvani_contact_task_update` (destructive). Removing one uses `nirvani_contact_task_delete`, which is destructive and permanent.
- Appointments: mark each one showed or no-show with `nirvani_appointment_update` (destructive) only on the user's word for that appointment. Say first that marking a no-show can lead to a rebooking message when no-show recovery is on, and that marking showed can lead to a review request when that is on; `nirvani_no_show_recovery_status` and `nirvani_review_request_status` show whether they are.

## Rules

- A yes covers the records the user has seen listed, nothing more. A change to many records is read back in full first.
- After an error or an unclear answer on a write, read the record again before trying a second time.
- Never invent a value, an owner, an email or an attendance status.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly, skip that group and carry on with the rest.
