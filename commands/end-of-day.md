---
description: Close the day in your Nirvani workspace. What moved today (deals won and lost, payments, appointments held), what slipped (overdue tasks, conversations waiting, appointments not marked), and the first three things for tomorrow. Reads only.
---

# End of day

Close the day in the workspace: what moved, what slipped, and where to start tomorrow. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

## Steps

Run the reads below. They do not depend on each other after step 1, so call them together where you can.

1. `nirvani_whoami` for the workspace name and timezone. Work out today's and tomorrow's date in that timezone and use them everywhere below.
2. Deals: `nirvani_pipeline_report` with days 1, for the deals won and lost today and where the open deals stand.
3. Payments: `nirvani_cash_report` with days 1, for what was collected today and what is overdue now.
4. Appointments today: `nirvani_calendar_events_list` with startTime and endTime both set to today's date, for each appointment and its status, and `nirvani_no_show_report` with days 1 for the counts. With no calendarId the list searches at most 20 calendars and says how many it did not search.
5. Tasks that slipped: `nirvani_tasks_search` with completed false and dueTo set to today. Split the answer into due today and still open, and overdue from before today.
6. Conversations waiting: `nirvani_unanswered_report` with limit 10.
7. Tomorrow: `nirvani_calendar_events_list` with startTime and endTime both set to tomorrow's date, and `nirvani_tasks_search` with completed false, dueFrom and dueTo both set to tomorrow.

## What to show

Lead with one line: the workspace and the date. Then three parts, each a compact table or a few lines.

What moved today:

1. Deals won and lost today, with count and value.
2. Payments collected today, per currency.
3. Appointments held: the ones marked showed, with the no-shows next to them.

What slipped:

1. Tasks due today that are still open, then tasks overdue from before today, oldest first, with owner.
2. Conversations waiting on a reply, longest wait first.
3. Appointments that started today and were never marked showed, no-show or cancelled.
4. Invoices overdue now, as the cash report gives them.

Tomorrow:

1. Appointments, in time order.
2. Tasks due.

Then **First three things for tomorrow**. Each one names a specific record from the reads above and a concrete action, for example the conversation that has waited longest, with the contact's name, the overdue task with its owner, or the first appointment and what is still open for that contact. No generic advice. If the day supports fewer than three, give fewer and say why.

A part with nothing in it gets one line saying so.

## Rules

- Say what each part covers and no more:
  - Deals: a deal counts as won or lost on the day its status changed. The report does not show stage moves, so do not say which deals "moved" a stage.
  - Payments: amounts are per currency and never added across currencies. Overdue is as of now.
  - Appointments: held means marked showed. An appointment that has not started yet is not counted, and one that was never marked is listed as not marked, not as held. When the list says some calendars were not searched, repeat how many.
  - Tasks: the search goes by due date and reads the 500 tasks with the latest due dates. When the answer says older matches may be missing, repeat it. This command does not show which tasks were completed today, because the search has no completion date.
  - Waiting: these are conversations whose newest message is from the contact. That is not proof that nobody replied, because a reply made outside the conversation does not show.
- When a tool answers that the workspace has not granted access to an area yet, write one line in that part saying so, then carry on with the rest.
- Never invent a name, a time or an amount. If a read fails, say which part is missing.
- Suggest the matching command by name, such as the inbox command for waiting conversations or the no-shows command for missed appointments. Suggest only; do not start them.
- Do not paste raw JSON.
