---
description: Book an appointment in Nirvani. Finds free slots for a contact, proposes two or three, and books the one you choose after you confirm it.
argument-hint: <contact> <when>
---

# Book an appointment

Request: $ARGUMENTS

If the contact or the time frame is missing, ask for it and stop.

## Steps

1. `nirvani_contacts_search` for the contact. Confirm the match when more than one comes back. If nobody matches, say so and offer the new lead command.
2. `nirvani_calendars_list`. With one calendar, use it. With several, use the one the user named or ask which.
3. `nirvani_whoami` for the workspace timezone when it is not known yet.
4. `nirvani_calendar_free_slots` with calendarId, startDate and endDate covering what the user asked for ("next Tuesday", "this week in the afternoon"), and timezone. If nothing is free, widen the range once and say that you did.
5. `nirvani_contact_appointments_list` with upcomingOnly true, so an existing booking is seen first.

## What to show

Propose two or three slots that fit the request, in the workspace timezone, with the calendar name. Mention any appointment the contact already has coming up. Ask which slot.

## Booking

When the user picks a slot:

1. Read back contact, calendar, date, start time and timezone, and the title if there is one. Say that booking sends the calendar's own notifications to the contact unless the user asks for none. Ask the user to confirm.
2. Only after the user has confirmed, call `nirvani_appointment_book` once with calendarId, contactId, startTime in ISO 8601 with the workspace offset, and title. Pass toNotify false only when the user asked for no notifications.
3. Report the appointment id and the booked time.

## Rules

- Book only a slot that `nirvani_calendar_free_slots` returned. Do not book over the free slot check unless the user asks for that in so many words and confirms it.
- Booking is a write. After an error or an unclear answer, check `nirvani_contact_appointments_list` before trying again, so the contact is not booked twice.
- Moving or cancelling an existing appointment uses `nirvani_appointment_update`, which is destructive: show the change and ask the user to confirm it first. Deleting an appointment is permanent and for a workspace admin only; offer cancelling instead, which keeps the history.
- Never invent a slot or a contact.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
