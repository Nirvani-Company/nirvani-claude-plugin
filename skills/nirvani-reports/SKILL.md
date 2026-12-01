---
name: nirvani-reports
description: Use when the user asks for numbers about their Nirvani workspace, such as cash owed and collected, pipeline value and win rate, where leads come from, who is waiting for a reply, no-show rates, revenue by month and line item, the work per team member, the pipeline per deal owner, subscriptions, tasks completed, or how full the calendars are. Explains the eleven read-only reports, what each number means and the stated limits to repeat when quoting them. Load nirvani-workspace first for the shared safety rules.
---

# The eleven Nirvani reports

Eleven read-only summaries any member can ask for. They change nothing and send nothing. None returns message or note text. This skill says what each number means and which limits to state when you quote it. The shared rules are in the nirvani-workspace skill.

| Report | Tool | Period | Narrow by |
| --- | --- | --- | --- |
| Cash | `nirvani_cash_report` | days, default 7, at most 90 | none |
| Pipeline | `nirvani_pipeline_report` | days, default 30, at most 90 | pipelineId |
| Lead sources | `nirvani_lead_source_report` | days, default 30, at most 90 | none |
| Unanswered conversations | `nirvani_unanswered_report` | as of now | limit (default 10, at most 50), minHours |
| No-shows | `nirvani_no_show_report` | days, default 30, at most 31 | calendarId |
| Revenue | `nirvani_revenue_report` | days, default 90, at most 365 | none |
| Team | `nirvani_team_report` | days, default 30, at most 31 | none |
| Deal owners | `nirvani_deal_owner_report` | days, default 30, at most 90 | pipelineId |
| Subscriptions | `nirvani_subscription_report` | days, default 30, at most 365 | none |
| Tasks completed | `nirvani_tasks_completed_report` | days, default 7, at most 90 | none |
| Calendar utilisation | `nirvani_calendar_utilisation_report` | days ahead, default 7, at most 31 | none |

Days end today in workspace time: 1 is today only, 7 the last week. Calendar utilisation is the one report that looks ahead: its days start now.

## Rules for quoting any report

1. Lead with the numbers the user asked about.
2. State the limit that goes with each number, in a few words. The limits are below.
3. When the answer carries a note that a total may be incomplete or is "at least", repeat it. Do not round it away.
4. Amounts are totalled per currency. Never add across currencies.
5. Do not compare with an earlier period unless you read that period too.
6. A report is a summary. For the records behind a number, use the list tool named for it.

## Cash report

**What it shows:** what customers owe and how overdue it is, in age bands (1 to 30 days, 31 to 60, 61 to 90, over 90); drafts not yet sent; payments collected over the period; the largest overdue invoices; and what the invoice chaser and won deal invoicing did.

**Limits to state:** owed and overdue are as of now, whatever the period; only collected payments and automation activity follow the days asked for. Amounts are per currency, in workspace time.

**Behind the numbers:** `nirvani_invoices_list`, `nirvani_invoice_get`, `nirvani_payments_list`.

## Pipeline report

**What it shows:** open deals and their value per pipeline and stage; deals won and lost over the period with the win rate; the average age of open deals; and the five oldest open deals.

**Limits to state:** a deal counts as won or lost on the day its status changed, and one with no such date is left out and counted apart. Value is summed per currency when a deal names one, otherwise in the workspace's own currency. Past the report's read cap the numbers are given as "at least" and the win rate is left out.

**Behind the numbers:** `nirvani_opportunities_search`, `nirvani_opportunity_get`.

## Lead source report

**What it shows:** contacts added over the period grouped by source, and per source how many now have an open deal or a won deal, with the won value.

**Limits to state:** a contact with no source is grouped as unknown. The report says when a number may be low because it reached its read cap. A won deal is counted for the source of its contact, which is not proof that the source caused the sale.

**Behind the numbers:** `nirvani_contacts_search`, `nirvani_form_submissions_list`.

## Unanswered conversations report

**What it shows:** how many conversations have a newest message from the contact, how long ago that message came (under 1 hour, 1 to 4 hours, 4 to 24 hours, over 24 hours), and the longest waiting with contact, channel and conversation id.

**Limits to state:** say "the newest message is from the contact", not "nobody replied". A reply made outside the conversation does not show. Calls, reviews and comments, and conversations with only an automated reply so far, are counted apart. Some conversations are counted as "could not tell". Message text is not included; read a thread with `nirvani_conversation_messages`.

**Behind the numbers:** `nirvani_conversations_search`, `nirvani_conversation_messages`.

## No-show report

**What it shows:** per calendar and overall, how many appointments showed, were no-shows, were cancelled, were completed or were never marked; the no-show rate; and the no-show appointments with contact id, calendar and start time.

**Limits to state:** the no-show rate is no-shows out of the appointments marked showed or no-show. Cancelled, completed and never marked appointments are counted apart; appointments that have not started are not counted; removed ones are left out. A high "never marked" count means the rate rests on few appointments. It reads up to 20 calendars.

**Behind the numbers:** `nirvani_calendar_events_list`, `nirvani_contact_appointments_list`.

## Revenue report

**What it shows:** what was collected over the period per calendar month and by what the payments were for, less refunds; and the line items of the invoices issued in that time that are paid in full or in part, largest first.

**Limits to state:** amounts are per currency. Payments count on the day they were made and line items by the day their invoice was issued, so the two do not add up to each other. An invoice's paid amount is split across its lines by each line's share, so a discount, a tax or a part payment falls on every line alike. A payment with no stated purpose is grouped as unknown, and an invoice that comes without lines is counted under no item. A month the period covers only in part is marked as partial. Three things the report cannot tell apart, and says so: a payment marked partly refunded with no refund amount is counted in full, a payment recorded by hand on an invoice may not be in the payments list, and test payments are counted like any other. Payments and line items are read apart, so one half can be reported while the other is named as missing. The report says when it reached its read cap or left a part out; repeat it.

**Behind the numbers:** `nirvani_payments_list`, `nirvani_invoices_list`, `nirvani_invoice_get`.

## Team report

**What it shows:** per team member, open and overdue tasks, appointments held and no-shows over the period, open deals owned with their value, deals won in the period, and conversations assigned with how many have a newest message from the contact. Every member gets a line, and work with no owner is one line, unassigned.

**Limits to state:** tasks, open deals and conversations are as of now; only appointments and won deals follow the days asked for. An appointment counts as held when it is marked showed. The conversation count is among the conversations assigned to that member whose newest message is from the contact; it is not the unanswered report's number. When the report says conversations do not name who they are assigned to, leave those numbers out and say why. It reads up to set caps of tasks, deals, conversations and calendars: a number from a list cut short is given as "at least", and every part it could not read is named. A removed member who still owns work is marked as no longer on the team.

**Behind the numbers:** `nirvani_tasks_search`, `nirvani_opportunities_search`, `nirvani_calendar_events_list`, `nirvani_conversations_search`, `nirvani_users_list`.

## Deal owner report

**What it shows:** the pipeline per deal owner: open deals and their value, deals won and lost over the period with each owner's win rate, and the average age of their open deals. Deals with no owner are grouped as unassigned.

**Limits to state:** the same as the pipeline report. A deal counts as won or lost on the day its status changed. Past the report's read cap the numbers are given as "at least" and the win rate is left out. An owner removed from the team is marked as no longer on the team. A win rate over a handful of deals says little; give the counts beside it.

**Behind the numbers:** `nirvani_opportunities_search`, `nirvani_users_list`.

## Subscription report

**What it shows:** the subscriptions customers pay on a repeating basis, per currency: how many are active and what they bill, how many are new, cancelled and past due over the period, and the past-due ones with payer.

**Limits to state:** amounts are what each subscription bills per cycle, summed per currency. The report does not know how long a cycle is, so the sum is not a monthly figure unless every subscription bills monthly: call it "billed per cycle". A subscription counts as new by the day it was created and as cancelled by the last change on its record. It reads at most 1,000 subscriptions and says when there were more. Test-mode subscriptions are left out and counted.

**Behind the numbers:** `nirvani_subscriptions_list`, `nirvani_subscription_get`, `nirvani_payment_recovery_status`.

## Tasks completed report

**What it shows:** the follow-up tasks finished over the period: how many, per team member, and the tasks themselves with contact and owner.

**Limits to state:** the workspace keeps no time of completion. A task counts by the last change on its record, which for most tasks is the moment it was marked done. A task edited after it was finished counts by that edit, and one with no such date counts by its due date. It reads at most 1,000 completed tasks and says when there were more.

**Behind the numbers:** `nirvani_tasks_search`, `nirvani_users_list`.

## Calendar utilisation report

**What it shows:** how full the booking calendars are over the coming days: booked time against the time still open per calendar, and booked time per team member.

**Limits to state:** it looks ahead, because open time is only known for days to come. Booked time is the appointments not cancelled. Open time is the free slots still offered multiplied by the calendar's appointment length. Utilisation is booked over booked plus open. Per team member it gives booked time only. It reads at most 20 active calendars and says how many it left out.

**Behind the numbers:** `nirvani_calendars_list`, `nirvani_calendar_get`, `nirvani_calendar_events_list`, `nirvani_calendar_free_slots`.

## Statistics that are not reports

`nirvani_social_stats` and `nirvani_email_campaign_stats` return the workspace's own figures for social accounts and for one email campaign. `nirvani_contact_timeline` is one contact's history in date order. They are read tools, covered in nirvani-marketing and nirvani-sales.

## Worked examples

**"Who has been waiting longest for a reply?"**
`nirvani_unanswered_report`. Answer: "Twelve conversations have a newest message from the contact; four have waited over 24 hours. The longest is Dana Ortiz by text, two days. That means the last message in the thread is theirs; a reply made outside the conversation would not show here."

**"What is our win rate this quarter?"**
`nirvani_pipeline_report` with days 90. Give won, lost and the rate, and add: "Deals are counted on the day their status changed." If the report says "at least", say the win rate was left out and why.

**"How much are we owed?"**
`nirvani_cash_report`. Give owed and overdue per currency with the age bands, and add: "Owed is as of now. Collected covers the last 7 days."

**"Which lead source is working?"**
`nirvani_lead_source_report`. Rank sources by won deals and value, name the size of the unknown group, and do not claim a cause.

**"How did we do this month?"**
`nirvani_revenue_report` with days 30 for what was collected by month and the largest line items, and `nirvani_cash_report` for what is owed now. Say: "Payments count on the day they were made and line items by the day their invoice was issued, so the two do not add up to each other."

**"Who on the team is behind?"**
`nirvani_team_report`. Name the members with the most overdue tasks and waiting conversations, with the counts, and add: "Tasks and conversations are as of now."

The morning brief, end of day, week review, owner report, month close, cash, pipeline review, inbox and no-shows commands each build on these reports.
