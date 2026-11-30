---
description: Today in one screen for your Nirvani workspace, covering appointments, tasks due and overdue, conversations waiting on you, new contacts, deals that moved and overdue invoices. Reads only.
---

# Morning brief

Build one screen that tells the user what today holds. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

## Steps

Run the reads below. They do not depend on each other after step 1, so call them together where you can.

1. `nirvani_whoami` for the workspace name, the user's role and the workspace timezone. Work out today's and yesterday's date in that timezone and use them everywhere below.
2. Today's appointments: `nirvani_calendar_events_list` with startTime and endTime both set to today's date.
3. Tasks: `nirvani_tasks_search` with completed false and dueTo set to today. Split the answer into due today and overdue (due before today). When the answer says older matches may be missing, repeat that note.
4. Conversations waiting: `nirvani_unanswered_report` with limit 10.
5. New contacts: `nirvani_lead_source_report` with days 2 for the count by source, then `nirvani_contacts_search` with no query for the most recent contacts. Keep only those whose added date is yesterday or today.
6. Deals that moved: `nirvani_pipeline_report` with days 2 for deals won and lost, then `nirvani_opportunities_search` with status open and keep the deals whose last stage change is yesterday or today. Map stage ids to names with `nirvani_pipelines_list`.
7. Overdue invoices: `nirvani_cash_report` with days 1 for what is overdue, by age, and the largest overdue invoices.

## What to show

Lead with one line: the workspace, the date, and the three things that most need attention today. Then six short sections, each a compact table or a few lines, in this order: Appointments today, Tasks (due today, then overdue), Waiting on a reply, New contacts, Deals that moved, Overdue invoices. Show names, times in the workspace timezone, amounts with their currency, and record ids only where the user will need them next. A section with nothing in it gets one line saying so.

Close with up to three suggested next steps that name the matching command, such as the inbox command for waiting conversations, the cash command for overdue invoices or the pipeline review command for stalled deals. Suggest only. Do not start them.

## Rules

- Quote each number with its limit. The waiting count is conversations whose newest message is from the contact; it is not proof that nobody replied, because a reply made outside the conversation does not show. The deals list covers only the page of open deals that was read. Amounts are per currency and never added across currencies.
- When a tool answers that the workspace has not granted access to an area yet, write one line in that section saying so and that a Nirvani admin can allow it, then carry on with the rest.
- Never invent a name, a time or an amount. If a read fails, say which section is missing.
- Do not paste raw JSON.
