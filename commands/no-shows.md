---
description: See who missed an appointment in Nirvani with the no-show report and each missed appointment's contact, plus a drafted rebooking message per person. Sends only the messages you approve, one at a time.
argument-hint: "[days] [calendar name]"
---

# No-shows

Find missed appointments and help win them back. Arguments, if any: $ARGUMENTS

## Steps

1. When a calendar was named, `nirvani_calendars_list` for its id.
2. `nirvani_no_show_report` with days (default 30, at most 31) and calendarId when one was named. It returns attendance per calendar and overall, the no-show rate, and the no-show appointments with contact id, calendar and start time.
3. `nirvani_no_show_recovery_status` to see whether automatic rebooking messages are on, who it already messaged, and who it would message next.
4. For each missed appointment, most recent first:
   - `nirvani_contact_get` for the name and do not disturb settings.
   - `nirvani_contact_appointments_list` with upcomingOnly true, to see whether they already booked again.
   - `nirvani_conversations_search` with the contactId, to see whether anyone has been in touch since.
5. `nirvani_custom_values_list` for the workspace's booking link, if it keeps one.

## What to show

- The attendance summary, with the report's limit stated: the no-show rate is no-shows out of the appointments marked showed or no-show. Cancelled, completed and never marked appointments are counted apart, and appointments that have not started are not counted.
- A table of no-shows: contact, calendar, when, already rebooked or not, last contact, and whether no-show recovery already messaged or will message them.
- For each person who has not rebooked and has not been messaged: a rebooking message labelled DRAFT with its channel. Leave out anyone who already rebooked. If no-show recovery will message someone at its next run, say so instead of drafting a second message.
- If do not disturb is on for the channel, say the channel is off for that contact and draft nothing on it.

## Sending

Send nothing until the user approves a specific draft. Then, for that one person:

1. Read back the recipient, the channel and the final text, and ask the user to confirm.
2. Call `nirvani_message_send` once with contactId, channel ("sms" or "email"), message, and subject for email. It is destructive: the contact receives it and it cannot be recalled.
3. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_conversation_messages` before trying again.

One confirmation per person. Never batch-send. If the user wants to book someone straight away instead, use the book command's flow: free slots first, then a confirmed booking.

## Rules

- This command does not change an appointment's status. If the user says an appointment was marked wrongly, show the change and confirm it before `nirvani_appointment_update`, which is destructive.
- Switching no-show recovery on or off is for a workspace admin and belongs to the automations command.
- Never invent a booking link, a time or a reason for the miss. Use the workspace's own link or leave the link out and say so.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
