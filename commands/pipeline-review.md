---
description: Review your Nirvani sales pipeline with the pipeline report, the oldest open deals and a suggested next action for each stalled deal. Offers follow-up tasks, created only after you confirm each one.
argument-hint: "[pipeline name] [days]"
---

# Pipeline review

Review the sales pipeline and propose what to do about deals that are not moving. Arguments, if any: $ARGUMENTS

## Steps

1. `nirvani_pipelines_list` for pipeline and stage ids. If the user named a pipeline, match it by name; if the name matches none, list the pipelines and ask which one.
2. `nirvani_pipeline_report` with days (default 30, at most 90) and the pipelineId when one was named. It returns open deals and value per pipeline and stage, deals won and lost with the win rate, the average age of open deals, and the five oldest open deals.
3. `nirvani_stalled_deal_nudge_status` to see whether the stalled deal nudge is on and which deals it would make a task for next.
4. For each of the oldest open deals, and any deal the nudge lists, read what is needed to suggest a next step:
   - `nirvani_opportunity_get` for stage, value, owner and contact.
   - `nirvani_contact_tasks_list` for open tasks on the deal's contact.
   - `nirvani_conversations_search` with the contactId for the date of the last message.
   - `nirvani_contact_appointments_list` with upcomingOnly true for a booked next step.
5. `nirvani_users_list` once, to show owners by name.

## What to show

- A summary: open deals and value per stage, won and lost in the period with the win rate, and average age.
- A table of stalled deals: deal, stage, value, owner, days open, last contact, open task or next appointment, and one suggested next action. Base each suggestion on what the reads show, for example "no open task and no message in 21 days: call and confirm the decision date". Say so when a deal has no value or no owner.
- Then offer: "I can create a follow-up task for any of these."

## Creating follow-up tasks

Only when the user asks. For each task, show the plan first: contact, title, details, due date and owner (the deal's owner, or unassigned when the deal has none). Ask the user to confirm that task, then call `nirvani_contact_task_create` once with contactId, title, body, dueDate, and assignedTo when there is an owner. Report the task id.

- Creating a task is a single attempt. If Nirvani answers that it did not confirm the task, check `nirvani_contact_tasks_list` before trying again, so the task is not made twice.
- Several tasks need a yes for each one, or one clear yes to a list the user has read in full. Never create tasks the user has not seen.
- Skip a deal that already has an open follow-up task and say so.

## Rules

- State the report's limits with its numbers: a deal counts as won or lost on the day its status changed; values are summed per currency; when the report says a number is "at least", repeat that and note that the win rate is left out.
- This command never moves a stage, changes a value or deletes a deal on its own. If the user asks for a change, show it and ask them to confirm before calling `nirvani_opportunity_update`, which is destructive: it overwrites the fields passed. Before a deal is marked won, read `nirvani_won_deal_invoicing_status`; when it is on, say in the plan that an invoice will be drafted or sent, by its mode. Deleting a deal is permanent and for a workspace admin only; offer closing it as lost instead.
- Changing the stalled deal nudge is for a workspace admin and belongs to the automations command.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
- Never invent a deal, an owner or an amount.
