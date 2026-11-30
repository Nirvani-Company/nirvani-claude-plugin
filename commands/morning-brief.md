---
description: Today in one screen for your Nirvani workspace, covering appointments, tasks due and overdue, conversations waiting on you, new contacts by source, the open pipeline by stage with deals won and lost since yesterday, and overdue invoices. Reads only.
---

# Morning brief

Build one screen that tells the user what today holds. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

## Steps

Run the reads below. They do not depend on each other after step 1, so call them together where you can.

1. `nirvani_whoami` for the workspace name, the user's role and the workspace timezone. Work out today's and yesterday's date in that timezone and use them everywhere below.
2. Today's appointments: `nirvani_calendar_events_list` with startTime and endTime both set to today's date. With no calendarId it searches at most 20 calendars and says how many it did not search.
3. Tasks: `nirvani_tasks_search` with completed false and dueTo set to today. Split the answer into due today and overdue (due before today).
4. Conversations waiting: `nirvani_unanswered_report` with limit 10.
5. New contacts: `nirvani_lead_source_report` with days 2. Its window is yesterday and today in workspace time, and it gives counts by source, not names.
6. Pipeline: `nirvani_pipeline_report` with days 2. It gives open deals and value per stage as of now, and the deals won and lost yesterday and today.
7. Overdue invoices: `nirvani_cash_report` with days 1 for what is overdue, by age, and the largest overdue invoices.

## What to show

Lead with one line: the workspace, the date, and the three things that most need attention today. Then six short sections, each a compact table or a few lines, in this order:

1. Appointments today
2. Tasks: due today, then overdue
3. Waiting on a reply
4. New contacts since yesterday, by source
5. Pipeline: open deals by stage, and deals won and lost since yesterday
6. Overdue invoices

Show names, times in the workspace timezone, amounts with their currency, and record ids only where the user will need them next. A section with nothing in it gets one line saying so.

Close with up to three suggested next steps that name the matching command, such as the inbox command for waiting conversations, the cash command for overdue invoices or the pipeline review command for the oldest deals. Suggest only. Do not start them.

## Rules

- Say what each section covers and no more:
  - Appointments: when the answer says some calendars were not searched, repeat how many.
  - Tasks: when the answer says older matches may be missing, repeat it.
  - Waiting: these are conversations whose newest message is from the contact. That is not proof that nobody replied, because a reply made outside the conversation does not show.
  - New contacts: counts by source for yesterday and today. This brief does not list them by name.
  - Pipeline: the report does not show stage moves, so do not say which deals "moved". It shows where open deals stand now and which were won or lost in the window. A deal counts as won or lost on the day its status changed.
  - Amounts are per currency and never added across currencies.
- When a tool answers that the workspace has not granted access to an area yet, write one line in that section saying so and that a Nirvani admin can allow it, then carry on with the rest.
- Never invent a name, a time or an amount. If a read fails, say which section is missing.
- Do not paste raw JSON.
