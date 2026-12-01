---
description: A first look at your newly connected Nirvani workspace, covering contacts, the pipeline, the calendar, conversations waiting on a reply, money owed and which automations are on, then the three most useful things to do next with the sentence that starts each. Reads only.
---

# First look

Give the owner of a newly connected Nirvani workspace a first look at what is in it, then the three most useful things to do next. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing. Tell the user so in one line before the first read: this look writes nothing, sends nothing and contacts no customer.

## Steps

1. `nirvani_whoami` for the workspace name, who the user is signed in as, their role, the workspace timezone, and whether the connection can write. Say the workspace name back first, so the user knows which workspace this is. Work out today's date in that timezone and use it below.
2. Run the reads below. They do not depend on each other, so call them together where you can. Note for each one whether it answered, answered with nothing in it, or could not be read:
   - Contacts: `nirvani_contacts_search` with no query and limit 1, for how many contacts the workspace holds.
   - Pipeline: `nirvani_pipeline_report` with days 30, for the open deals and their value per stage, the deals won and lost, and the oldest open deals.
   - Calendar: `nirvani_calendar_events_list` with startTime set to today's date and endTime set to the date 7 days after it.
   - Conversations waiting: `nirvani_unanswered_report` with limit 10.
   - Money owed: `nirvani_cash_report` with days 30, for what customers owe and how overdue it is.
   - Automations: the seven status tools, which read only and any member can call: `nirvani_invoice_chaser_status`, `nirvani_won_deal_invoicing_status`, `nirvani_stalled_deal_nudge_status`, `nirvani_payment_recovery_status`, `nirvani_no_show_recovery_status`, `nirvani_review_request_status` and `nirvani_speed_to_lead_status`.
3. `nirvani_playbook` with no name, for the list of playbooks. Each entry carries its title and, in say, the sentence that starts it. Take every sentence you give the user from there, word for word.

## What to show

Lead with one line: the workspace, who the user is signed in as, and whether this connection is read only or read and write. Then three short parts, in plain words an owner reads in a minute:

1. What is in the workspace, one line each: contacts (how many), pipeline (open deals and their value per currency, and how old the oldest is), calendar (appointments in the next 7 days), conversations waiting on a reply (how many, and the longest wait), money owed (owed and overdue per currency), automations (which are on, by name, or that none is on). An area with nothing in it gets one line saying so.
2. Not readable: one line for each area that could not be read, with the reason the tool gave. Leave this part out when every area answered.
3. Three things to do next, numbered. Each one has the reason, taken from a number read above, the title of the playbook that does it, and the sentence to say, in quotes.

## Choosing the three

Go down this list and take the first three that apply to this workspace:

1. Conversations are waiting on a reply: Inbox.
2. Invoices are overdue: Cash.
3. Open deals have sat for 30 days or more: Pipeline review.
4. There are appointments in the next 7 days: Morning brief.
5. There are contacts or deals and no automation is on: Automations. Say that seeing the status is open to everyone and that switching one on is a step for a workspace admin.
6. When fewer than three apply, fill up with Morning brief, then Week review, then Owner report.

An empty workspace is not an error. When there are no contacts, no deals and no appointments, say in one line that the workspace is new and empty, and suggest New lead to put the first lead in, Setup check to see what is missing, and Morning brief to run each day once there is something in it.

Do not suggest a playbook whose area could not be read; take the next one on the list. On a read-only connection, say once that a playbook that changes things will stop at a plan until the user reconnects Nirvani with write access.

## Rules

- This command writes nothing and sends nothing, and it starts no other playbook. Suggest only: the user starts a playbook by saying its sentence.
- Show counts and amounts, not customer records. Name a contact or a deal only where it is the reason for a suggestion.
- Amounts are per currency and never added across currencies.
- Conversations waiting are those whose newest message is from the contact. That is not proof that nobody replied, because a reply made outside the conversation does not show.
- Calendar: when the answer says some calendars were not searched, repeat how many.
- When a tool answers that the workspace has not granted access to an area yet, or that the user's own access does not cover it, write one line under Not readable saying so and who can change it, then carry on with the rest. One area that cannot be read never stops the look.
- Never invent a name, a count or an amount. If a read fails, say which part is missing.
- Do not paste raw JSON.
