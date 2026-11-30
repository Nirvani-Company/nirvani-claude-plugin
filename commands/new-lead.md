---
description: Take a new lead into Nirvani in one go. Checks for a duplicate, creates or updates the contact, opens a deal in the right pipeline stage, adds a follow-up task and offers free appointment slots. Each change runs only after you confirm the plan.
argument-hint: <name, email, phone, company, what they want>
---

# New lead

Lead details: $ARGUMENTS

If no details were given, ask for at least a name and an email or phone, then stop.

## Steps

1. Read the details and list what you understood: name, email, phone, company, source, what they want, value if stated. Do not fill gaps with guesses.
2. Check for a duplicate: `nirvani_contact_find_duplicate` with the email or phone. With neither, use `nirvani_contacts_search` with the name. When more than one contact could match, show them and ask which.
3. `nirvani_pipelines_list` for pipelines and stages. With one pipeline, use it and its first stage. With several, pick the one the user named or ask which. Never guess between pipelines.
4. If the contact exists, `nirvani_opportunities_search` with the contactId and status "all", so an existing deal is seen before one is opened.
5. `nirvani_users_list` when the user named an owner; `nirvani_tags_list` before using a tag, so existing tag names are reused.

## Show the plan, then confirm

Show one plan and ask the user to confirm it before any write:

- Contact: create new, or update the existing one (name it and list only the fields that would change; an update overwrites the fields passed).
- Deal: name, pipeline, stage, value (only if the user gave one) and owner. If the contact already has an open deal in that pipeline, say so and ask whether to update it or leave it.
- Follow-up task: title, due date and owner. Default: "Follow up with <name>", due the next working day, owned by the user. Say that this is the default so the user can change it.

After a yes, run in this order and stop at the first failure:

1. `nirvani_contact_create`, or `nirvani_contact_update` for an existing contact (destructive: it overwrites the fields passed).
2. `nirvani_opportunity_create` with name, pipelineId, pipelineStageId, contactId, and monetaryValue and assignedTo when given. Use `nirvani_opportunity_update` instead when the user chose to update an existing deal.
3. `nirvani_contact_task_create` with contactId, title, body, dueDate and assignedTo.

Creating a task is a single attempt: if Nirvani answers that it did not confirm the task, check `nirvani_contact_tasks_list` before trying again. Treat the contact and the deal the same way: after an error or an unclear answer, look with `nirvani_contact_find_duplicate` or `nirvani_opportunities_search` before trying again, so nothing is made twice. Report the contact id, the deal id and the task id.

## Offer a booking

Then offer an appointment. If the user wants one:

1. `nirvani_calendars_list`, and ask which calendar when it is not obvious.
2. `nirvani_calendar_free_slots` with calendarId, startDate and endDate for the next few working days.
3. Propose two or three slots in the workspace timezone.
4. When the user picks one, read back contact, calendar and time, and ask them to confirm. Say that booking sends the calendar's own notifications to the contact unless they ask for none. Then call `nirvani_appointment_book` once and report the appointment id.

## Rules

- Do not message the lead from this command. If the user asks for a welcome message, check do not disturb with `nirvani_contact_get`, show a draft labelled DRAFT, and send with `nirvani_message_send` only after a yes to that message. A send is a single attempt: if it is unconfirmed, check `nirvani_conversation_messages` before trying again.
- If speed to lead is on, a new contact may get an automated first email. `nirvani_speed_to_lead_status` shows whether it is on; mention it when it is.
- Never invent contact details, a deal value or an owner.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
