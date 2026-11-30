---
description: Review the last 7 days in your Nirvani workspace, with deals won and lost and the win rate, cash collected, lead sources, no-show rate, and tasks completed and slipped. Ends with three specific things to do next week. Reads only.
---

# Week review

Summarize the last 7 days and say what to do next week. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

## Steps

Call these together where you can.

1. `nirvani_whoami` for the workspace timezone. Work out today's date and the date 6 days ago in that timezone; those two dates bound the week.
2. `nirvani_pipeline_report` with days 7: deals won and lost, the win rate, open value per stage, and the oldest open deals.
3. `nirvani_cash_report` with days 7: payments collected in the week, what is owed and overdue now, and what the invoice chaser and won deal invoicing did.
4. `nirvani_lead_source_report` with days 7: new contacts by source, and per source how many have an open or a won deal.
5. `nirvani_no_show_report` with days 7: showed, no-show, cancelled, never marked, and the no-show rate.
6. Tasks completed: `nirvani_tasks_search` with completed true, dueFrom the first day of the week and dueTo today.
7. Tasks slipped: `nirvani_tasks_search` with completed false and dueTo yesterday.
8. `nirvani_unanswered_report` with minHours 24, for conversations that have waited more than a day.

## What to show

A short review in this order, each with its numbers:

1. Deals: won (count and value), lost, win rate, open pipeline value.
2. Cash: collected this week, owed now, overdue now by age.
3. Leads: new contacts by source, with the sources that produced deals.
4. Appointments: showed, no-shows and the no-show rate, and how many were never marked.
5. Tasks: completed, and slipped (open and past due), with the oldest few by name and owner.
6. Waiting: conversations waiting more than a day.

Then **Three things to do next week**. Each one names a specific record or number from this review and a concrete action, for example "Call the two deals over 45 days old in Proposal: <names>" or "Chase the three invoices over 30 days overdue". No generic advice. If the data supports fewer than three, give fewer and say why.

## Rules

- Quote each report with its limits:
  - Pipeline: a deal counts as won or lost on the day its status changed. When a number is "at least", say so; the win rate is then left out.
  - Cash: amounts are per currency and never added across currencies. Owed and overdue are as of now, not as of the end of the week.
  - Leads: a contact with no source is grouped as unknown.
  - No-shows: the rate is no-shows out of appointments marked showed or no-show.
  - Tasks: the search goes by due date, so "completed" means finished tasks that were due this week, not every task finished this week. When the answer says older matches may be missing, repeat it.
  - Waiting: the newest message is from the contact; that is not proof that nobody replied.
- When a tool answers that the workspace has not granted access to an area yet, write one line in that section saying so, then carry on with the rest.
- Never invent a number. Do not compare with a previous week unless you read that week too.
- Suggest follow-up commands by name; do not start them.
