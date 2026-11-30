---
description: One page for the account owner on the last 7 or 30 days in your Nirvani workspace, with revenue collected, what is owed and overdue, the pipeline and win rate, lead sources, the no-show rate, the team's work, and what the automations did. Reads only.
argument-hint: "[7 or 30 days, default 7]"
---

# Owner report

One page for the account owner on how the business did over the last 7 or 30 days. Arguments, if any: $ARGUMENTS

The argument may give the number of days. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

Load the nirvani-reports skill for what each number means and its limits.

## Steps

Call these together where you can.

1. `nirvani_whoami` for the workspace name and timezone. Take days as 7 unless the user gave 30. For any other number use 7 when it is 7 or less and 30 when it is more, and say which was used. Work out today's date and the first day of the period in the workspace timezone.
2. Money: `nirvani_cash_report` with days, for what was collected in the period and what is owed and overdue now, by age. `nirvani_revenue_report` with days, for what was collected by month and by what it was paid for, and the line items of the paid invoices issued in the period.
3. Sales: `nirvani_pipeline_report` with days, for open deals and value by stage, deals won and lost, and the win rate. `nirvani_deal_owner_report` with days, for the same per owner.
4. Leads: `nirvani_lead_source_report` with days, for new contacts by source and the sources that led to deals.
5. Appointments: `nirvani_no_show_report` with days, for showed, no-show, cancelled and never marked, and the no-show rate.
6. Team: `nirvani_team_report` with days, for each member's open and overdue tasks, appointments held, open and won deals, and conversations assigned. `nirvani_unanswered_report` with minHours 24, for conversations that have waited more than a day.
7. Automations: the seven status tools. Each says whether its automation is on, off or paused, and shows its latest activity and what it would do next:
   - `nirvani_invoice_chaser_status`
   - `nirvani_won_deal_invoicing_status`
   - `nirvani_stalled_deal_nudge_status`
   - `nirvani_payment_recovery_status`
   - `nirvani_no_show_recovery_status`
   - `nirvani_review_request_status`
   - `nirvani_speed_to_lead_status`

## What to show

One page, in this order. Lead with one line: the workspace, the period with its two dates, and the three numbers that matter most (collected, deals won, new contacts).

1. Revenue: collected in the period per currency, by month when the period spans two, and the largest line items.
2. Owed: what customers owe now, how much of it is overdue and by how long, and the largest overdue invoices.
3. Pipeline: open deals and value by stage, won and lost in the period with the win rate, and the same per owner in a short table.
4. Lead sources: new contacts by source, and the sources that produced open or won deals.
5. Appointments: showed, no-shows and the no-show rate, and how many were never marked.
6. Team: one line per member, with overdue tasks and conversations waiting called out.
7. Automations: a table of the seven: on, off or paused, and what each did.

Then **Three things for the owner**. Each one names a specific number or record from this page and what to do about it, such as the overdue amount over 60 days, the owner with the most overdue tasks, or the source that brought contacts and no deals. No generic advice. If the page supports fewer than three, give fewer and say why.

## Rules

- Quote each report with its limits:
  - Cash and revenue: amounts are per currency and never added across currencies. Owed and overdue are as of now, not as of the end of the period. Payments count on the day they were made and line items by the day their invoice was issued, so the two do not add up to each other.
  - Pipeline and owners: a deal counts as won or lost on the day its status changed. When a number is "at least", say so; the win rate is then left out.
  - Leads: a contact with no source is grouped as unknown.
  - No-shows: the rate is no-shows out of appointments marked showed or no-show.
  - Team: an appointment counts as held when it is marked showed. When the report says conversations do not name who they are assigned to, leave that column out and say why.
  - Waiting: the newest message is from the contact; that is not proof that nobody replied.
- What the automations did: the cash report counts the reminders the invoice chaser sent and the invoices won deal invoicing made in the period. For the other five, the status shows the latest activity and what is next, not a total for the period. Say that, and do not turn it into a count.
- When a report says a number may be low or a part was left out, repeat it next to that number.
- When a tool answers that the workspace has not granted access to an area yet, write one line in that section saying so, then carry on with the rest.
- Never invent a number. Do not compare with an earlier period unless you read that period too.
- Suggest follow-up commands by name, such as the cash command for the overdue invoices or the pipeline-review command for the oldest deals; do not start them.
- Do not paste raw JSON.
