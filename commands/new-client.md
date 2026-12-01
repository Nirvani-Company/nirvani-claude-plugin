---
description: Onboard a new client in Nirvani with the contact, the business they belong to, a deal, follow-up tasks and a first appointment. Shows one plan in four groups and runs each group only after you confirm that group.
argument-hint: <name, email, phone, business, what they bought> [first meeting time]
---

# New client

Client details: $ARGUMENTS

Onboard a new client: the contact, the business they belong to, a deal, the follow-up tasks and a first appointment. The details say who the client is and what they bought or want and, when given, when the first appointment should be. If no details were given, ask for at least a name and an email or phone, then stop.

Load the nirvani-sales skill for contacts, deals and businesses, and the nirvani-scheduling skill for booking.

## Steps

1. Read the details and list what you understood: the person's name, email and phone, the business name with its phone, website and address, what they are buying, the value if stated, and the first meeting if stated. Do not fill gaps with guesses.
2. Check for a duplicate contact: `nirvani_contact_find_duplicate` with the email or phone. With neither, `nirvani_contacts_search` with the name. When more than one contact could match, show them and ask which.
3. Check for the business: `nirvani_object_records_search` with the object key business and the business name. If it is already on record, use it and create nothing. With no business named, leave the business out.
4. `nirvani_pipelines_list` for pipelines and stages. With several pipelines, pick the one the user named or ask which. Never guess between pipelines. If the contact exists, `nirvani_opportunities_search` with the contactId and status "all", so an existing deal is seen before one is opened.
5. Task owner: `nirvani_whoami` for the user's email and the workspace timezone, then `nirvani_users_list` and match that email to a team member. That user id is the default owner. If no team member matches, the tasks will be unassigned; say so in the plan.
6. For a first appointment: `nirvani_calendars_list`, and with several calendars use the one the user named or ask which. Then `nirvani_calendar_free_slots` with calendarId, startDate and endDate around what the user asked for, and pick two or three slots to offer.
7. `nirvani_tags_list` before using a tag, so existing tag names are reused, and `nirvani_speed_to_lead_status`, to learn whether a new contact gets an automated first email.

## Show the plan, then confirm group by group

Show the whole plan once, in four groups, before any write:

- Group 1, contact and business: create the contact or update the existing one (name it and list only the fields that would change), with the business name as the contact's company; the tags to add, if any; and the business record to create, or the one already on record. When speed to lead is on and the plan creates a contact with an email, say in the plan: "Speed to lead is on, so creating this contact may send them its first email within minutes." The yes to this group covers that send, so it must be in the plan before the yes.
- Group 2, deal: name, pipeline, stage, value (only if the user gave one) and owner. If the contact already has an open deal in that pipeline, say so and ask whether to update it or leave it.
- Group 3, follow-up tasks: title, due date and owner for each. Default: "Send welcome and next steps to <name>", due the next working day, and "Check in with <name>", due in seven days. Say that these are the defaults so the user can change them.
- Group 4, first appointment: calendar, date, start time and timezone, from a slot the free slot check returned. Say that booking sends the calendar's own notifications to the contact unless the user asks for none. With no first meeting asked for, leave this group out.

Then take the groups in order. Ask the user to confirm one group, run it, report the ids, and only then ask about the next. A yes to one group is not a yes to the next. Stop at the first failure.

Group 1, once the user has confirmed it:

1. For a new contact, `nirvani_contact_create` once this group is confirmed. Pass the contact's own fields and companyName; tags may be passed here for a new contact.
2. For an existing contact, `nirvani_contact_update` once this group is confirmed. It is destructive: it overwrites the fields passed. Never pass tags to it, because that replaces the contact's whole tag list.
3. To tag an existing contact, `nirvani_contact_add_tags` once this group is confirmed. It adds to the tags already there.
4. For a business that is not on record, `nirvani_business_create` once this group is confirmed, with name and the phone, email, website and address the user gave.

Group 2, once the user has confirmed it:

1. `nirvani_opportunity_create` once this group is confirmed, with name, pipelineId, pipelineStageId, contactId, and monetaryValue and assignedTo when given.
2. When the user chose to update an existing deal instead, `nirvani_opportunity_update` once that change is confirmed. It is destructive: it overwrites the fields passed. Before a deal is marked won, read `nirvani_won_deal_invoicing_status`; when it is on, say in the plan that an invoice will be drafted or sent, by its mode.

Group 3, once the user has confirmed it:

1. `nirvani_contact_task_create` for each task the user confirmed, with contactId, title, body, dueDate, and assignedTo when an owner was matched.

Group 4, once the user has picked a slot:

1. Read back contact, calendar, date, start time and timezone, and ask the user to confirm the booking.
2. Only after the user has confirmed, call `nirvani_appointment_book` once with calendarId, contactId, startTime with the workspace offset, and title. Pass toNotify false only when the user asked for no notifications.

Each write is a single attempt. After an error or an unclear answer, look before trying again, so nothing is made twice: `nirvani_contact_find_duplicate` for the contact, `nirvani_businesses_list` for the business, `nirvani_opportunities_search` for the deal, `nirvani_contact_tasks_list` for a task, `nirvani_contact_appointments_list` for the appointment.

## What to show

At the end, one summary: the contact id, the business id, the deal id, the task ids and the appointment id with its time, and anything that was left out and why.

## Rules

- The four groups do not link the contact to the business record. The contact carries the business name as its company. Say so in the summary, and offer the link as a separate step: `nirvani_contact_business_link` puts the contact on the business. It is destructive, because a contact is on one business at a time and a new link replaces the one it had, so name the contact and the business and ask the user to confirm that one link first.
- Book only a slot that `nirvani_calendar_free_slots` returned.
- Do not message the client from this command unless asked. If the user asks for a welcome message, check do not disturb with `nirvani_contact_get`, show a draft labelled DRAFT, and ask the user to confirm that one message before `nirvani_message_send`, which is destructive: the contact receives it and it cannot be recalled. A send is a single attempt: if it is unconfirmed, check `nirvani_conversation_messages` before trying again. A rate limit answer means it was not sent: wait a minute and ask before sending again.
- An estimate or an invoice for the client belongs to the quote-to-cash and invoice commands. Suggest them; do not start them.
- Never invent contact details, a business address, a deal value, an owner or a meeting time.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly, leave that group out and carry on with the rest.
