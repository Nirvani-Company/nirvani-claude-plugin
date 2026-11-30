---
name: nirvani-reports
description: Use when the user asks for numbers about their Nirvani workspace, such as cash owed and collected, pipeline value and win rate, where leads come from, who is waiting for a reply, or no-show rates. Explains the five read-only reports, what each number means and the stated limits to repeat when quoting them. Load nirvani-workspace first for the shared safety rules.
---

# The five Nirvani reports

Five read-only summaries any member can ask for. They change nothing and send nothing. None returns message or note text. This skill says what each number means and which limits to state when you quote it. The shared rules are in the nirvani-workspace skill.

| Report | Tool | Period | Narrow by |
| --- | --- | --- | --- |
| Cash | `nirvani_cash_report` | days, default 7, at most 90 | none |
| Pipeline | `nirvani_pipeline_report` | days, default 30, at most 90 | pipelineId |
| Lead sources | `nirvani_lead_source_report` | days, default 30, at most 90 | none |
| Unanswered conversations | `nirvani_unanswered_report` | as of now | limit (default 10, at most 50), minHours |
| No-shows | `nirvani_no_show_report` | days, default 30, at most 31 | calendarId |

Days end today in workspace time: 1 is today only, 7 the last week.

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

## Worked examples

**"Who has been waiting longest for a reply?"**
`nirvani_unanswered_report`. Answer: "Twelve conversations have a newest message from the contact; four have waited over 24 hours. The longest is Dana Ortiz by text, two days. That means the last message in the thread is theirs; a reply made outside the conversation would not show here."

**"What is our win rate this quarter?"**
`nirvani_pipeline_report` with days 90. Give won, lost and the rate, and add: "Deals are counted on the day their status changed." If the report says "at least", say the win rate was left out and why.

**"How much are we owed?"**
`nirvani_cash_report`. Give owed and overdue per currency with the age bands, and add: "Owed is as of now. Collected covers the last 7 days."

**"Which lead source is working?"**
`nirvani_lead_source_report`. Rank sources by won deals and value, name the size of the unknown group, and do not claim a cause.

The morning brief, week review, cash, pipeline review, inbox and no-shows commands each build on these reports.
