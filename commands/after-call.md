---
description: Wrap up a call in Nirvani. Logs a note, completes or creates tasks, moves the deal stage and drafts the follow-up message. Changes run after you confirm the plan, and the message is sent only on its own yes.
argument-hint: <contact> <what happened>
---

# After a call

Call details: $ARGUMENTS

If the contact or what happened is missing, ask for it and stop.

## Steps

1. `nirvani_contacts_search` for the contact. Confirm the match when more than one comes back.
2. Read the current state: `nirvani_contact_get` (profile and do not disturb settings), `nirvani_contact_tasks_list` for open tasks, `nirvani_opportunities_search` with the contactId for open deals, and `nirvani_pipelines_list` to map stage names to ids.
3. Task owner: `nirvani_whoami` for the user's email, then `nirvani_users_list` and match that email to a team member. That user id owns new tasks by default. If no team member matches, new tasks will be unassigned; say so in the plan.
4. `nirvani_won_deal_invoicing_status`, to learn whether a deal marked won gets an invoice automatically, and in which mode.
5. From what the user said happened, work out the note, the tasks this call finishes, the tasks it creates, and whether the deal moves. Use only what the user said. If the outcome is unclear (for example whether the deal moves), ask.

## Show the plan, then confirm

Show one plan and ask the user to confirm it:

- Note: the exact text to log, in plain language, in the user's own account of the call.
- Tasks to complete: each open task this call finishes, by title.
- Tasks to create: title, due date and owner for each next step.
- Deal: the stage or status change, from and to, and any value change. Leave the deal alone when nothing the user said moves it.
- Automatic invoice: when the plan marks a deal won and won deal invoicing is on, say so in the plan with its mode: "Won deal invoicing is on in draft mode, so an invoice for this deal's value will be drafted", or "in send mode, so an invoice will be created and sent to the customer". The yes to the plan covers that, so it must be in the plan before the yes.

After the user has confirmed the plan, run in this order:

1. `nirvani_contact_add_note` once the plan is confirmed, with contactId and note.
2. `nirvani_contact_task_complete` for each finished task the user confirmed, with contactId and taskId.
3. `nirvani_contact_task_create` for each new task the user confirmed, with contactId, title, body, dueDate, and assignedTo when an owner was matched.
4. `nirvani_opportunity_update` once the deal change is confirmed, with opportunityId and pipelineStageId or status. It is destructive: it overwrites the fields passed.

Creating a task is a single attempt: if Nirvani answers that it did not confirm the task, check `nirvani_contact_tasks_list` before trying again. After an error or an unclear answer on the note, check `nirvani_contact_notes_list` first, so it is not logged twice. Report the ids of what changed.

## Follow-up message

Draft the follow-up after the plan has run, and treat it separately:

1. Check do not disturb in the contact's settings. If the channel is switched off, say so and do not draft on that channel; offer the other one if it is open.
2. Show the message labelled DRAFT, with its channel, and a subject for email. Include only what the user said was agreed on the call.
3. Ask the user to confirm this one message. Only then call `nirvani_message_send` with contactId, channel (`sms` or `email`), message, and subject for email. It is destructive: the contact receives it and it cannot be recalled.
4. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_conversation_messages` before trying again.

## Rules

- A yes to the plan is not a yes to the message. The message needs its own confirmation.
- Never invent what was said, a price, a date or a promise.
- If the call recording has a transcript and the user asks for it, find the call in `nirvani_conversation_messages` and read it with `nirvani_call_transcript_get`. The audio itself is never returned.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
