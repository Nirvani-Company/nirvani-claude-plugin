---
name: nirvani-scheduling
description: Use when the user checks availability, books, moves or cancels appointments, blocks time, writes appointment notes or follows up no-shows in their Nirvani workspace. Covers calendars and their setup, calendar groups, rooms and equipment, the reminders and other messages a calendar sends by itself, free slots, booking, rescheduling, attendance status, blocked time, appointment notes and how full the calendars are. Load nirvani-workspace first for the shared safety rules.
---

# Scheduling in Nirvani: calendars and appointments

The shared rules are in the nirvani-workspace skill. This skill adds what is specific to calendars, booking, blocked time, appointment notes and no-shows.

## Tools in this area

| Job | Tool | Type |
| --- | --- | --- |
| Calendars and groups | `nirvani_calendars_list`, `nirvani_calendar_groups_list` | Read |
| One calendar's setup | `nirvani_calendar_get` | Read |
| Rooms and equipment | `nirvani_calendar_resources_list`, `nirvani_calendar_resource_get` | Read |
| The messages a calendar sends by itself | `nirvani_calendar_notifications_list` | Read |
| Appointments in a date range | `nirvani_calendar_events_list` | Read |
| Open slots | `nirvani_calendar_free_slots` | Read |
| One appointment | `nirvani_appointment_get` | Read |
| One contact's appointments | `nirvani_contact_appointments_list` | Read |
| Blocked time | `nirvani_blocked_slots_list` | Read |
| Appointment notes | `nirvani_appointment_notes_list` | Read |
| Attendance summary | `nirvani_no_show_report` | Read |
| How full the calendars are | `nirvani_calendar_utilisation_report` | Read |
| Book | `nirvani_appointment_book` | Write |
| Reschedule, cancel, mark attendance | `nirvani_appointment_update` | Write, destructive |
| Block time | `nirvani_blocked_slot_create` | Write, destructive |
| Notes on an appointment | `nirvani_appointment_note_create`, `nirvani_appointment_note_update`, `nirvani_appointment_note_delete` | Write (update and delete are destructive) |
| Delete an appointment or blocked time | `nirvani_appointment_delete` | Write, destructive, admin only |
| Create a calendar | `nirvani_calendar_create` | Write, admin only |
| Change or delete a calendar | `nirvani_calendar_update`, `nirvani_calendar_delete` | Write, destructive, admin only |
| Create a calendar group, a room or a piece of equipment | `nirvani_calendar_group_create`, `nirvani_calendar_resource_create` | Write, admin only |
| Change or delete a group, a room or a piece of equipment | `nirvani_calendar_group_update`, `nirvani_calendar_group_delete`, `nirvani_calendar_resource_update`, `nirvani_calendar_resource_delete` | Write, destructive, admin only |
| Add, change or delete a message a calendar sends by itself | `nirvani_calendar_notification_create`, `nirvani_calendar_notification_update`, `nirvani_calendar_notification_delete` | Write, destructive, admin only |

## Id lookup chain

1. Workspace timezone: `nirvani_whoami`.
2. Calendar id: `nirvani_calendars_list`. Group id: `nirvani_calendar_groups_list`.
3. Contact id: `nirvani_contacts_search`.
4. Open times: `nirvani_calendar_free_slots` with calendarId, startDate, endDate and timezone.
5. Appointment id: `nirvani_calendar_events_list` (startTime, endTime, optional calendarId or userId) or `nirvani_contact_appointments_list`.
6. Note id: `nirvani_appointment_notes_list`.
7. Room or equipment id: `nirvani_calendar_resources_list`, asked once per kind. Notification id: `nirvani_calendar_notifications_list` for one calendar.

## Booking

1. Find the contact and the calendar. With several calendars and no clear match, ask which.
2. Read free slots for the days the user asked about. Propose two or three, in the workspace timezone.
3. Read back contact, calendar, date, time and timezone, and ask the user to confirm. Say that booking sends the calendar's own notifications to the contact unless the user asks for none.
4. Call `nirvani_appointment_book` once with calendarId, contactId and startTime in ISO 8601 with the workspace offset, for example `2026-11-03T14:00:00-06:00`. The end defaults to the calendar's slot length.
5. Report the appointment id.

## Changing an appointment

`nirvani_appointment_update` reschedules (startTime, endTime, calendarId) or sets appointmentStatus to "new", "confirmed", "cancelled", "showed" or "noshow". It is destructive: show the change, from and to, and confirm it first. To cancel, set the status to cancelled, which keeps the history. `nirvani_appointment_delete` removes the record for good, is for a workspace admin only, and refuses a repeating series unless the user asks for the whole series in so many words.

## Blocked time

`nirvani_blocked_slots_list` takes exactly one of a calendar, a team member or a group, with a date range. `nirvani_blocked_slot_create` blocks one calendar or one team member, never both, between two full dates and times with an offset. It stops bookings in that stretch, so confirm the range first.

## Calendar setup, for a workspace admin

`nirvani_calendar_get` reads one calendar's setup: whether it is active, its appointment length, its team members and its opening hours. Any member can read it. The three tools that change a calendar are for a workspace admin only.

- **Create.** `nirvani_calendar_create` takes the name, the appointment length, the opening hours and the team. The calendar is created inactive unless the admin asks for it active, so nobody can book on it before it has been checked. A name already in use is refused. It is a single attempt: check `nirvani_calendars_list` before trying again.
- **Change.** `nirvani_calendar_update` is destructive: what people can book changes straight away. Opening hours are replaced whole when passed. Appointments already booked stay as they are. Read the calendar first, show each change from and to, and confirm.
- **Delete.** `nirvani_calendar_delete` is destructive and permanent. The calendar has to be inactive first, and one with an appointment in the next 12 months is refused: those are cancelled or moved first. Booking links and automations that point at the calendar stop working. Name the exact calendar and confirm. Switching it to inactive with an update keeps it.

## Groups, rooms and equipment, for a workspace admin

Any member can read these. Every create, change and delete is admin only.

- **Groups.** A calendar group is a set of calendars offered together on one booking page. `nirvani_calendar_group_create` makes one with no calendars in it; a name or an address ending already in use is refused. `nirvani_calendar_group_update` changes its name, description or booking address ending. A new address ending breaks every booking link to the group that is already out, so say so and confirm. `nirvani_calendar_group_delete` refuses a group that still holds a calendar.
- **Rooms and equipment.** `nirvani_calendar_resources_list` lists rooms or equipment, one kind per call. A room has a capacity; equipment has a quantity and how many are out of service. A piece of equipment serves one calendar at most; a room can serve several. Once one serves a calendar, that calendar's appointments can only be booked while it is free, so confirm the calendars before `nirvani_calendar_resource_create` or `nirvani_calendar_resource_update`. On an update, the calendar list replaces the whole list. `nirvani_calendar_resource_delete` refuses one that still serves a calendar: take it off its calendars first.
- A create is a single attempt. Check the list before trying again.

## The messages a calendar sends by itself

A calendar can send confirmations, reminders, follow-ups and notices of a cancelled or moved appointment by itself. These reach real customers.

- **Read first.** `nirvani_calendar_notifications_list` shows, for one calendar, each message: its type, who gets it, the channel, when it goes out, its wording, and whether it is switched on.
- **The three write tools are admin only and destructive.** Before `nirvani_calendar_notification_create` or `nirvani_calendar_notification_update`, show the admin the exact wording, the channel, who receives it and when it goes out, and get their yes to that one notification. The user writes or approves the wording. Do not invent it.
- **On or off is always stated.** A create has to say whether the notification starts switched on. Switched on, it goes out automatically for every appointment on the calendar from then on. Offer to save it switched off first, then switch it on with an update on a second yes.
- **Timing.** A reminder needs how long before the appointment, a follow-up how long after. The other types go out when the appointment is booked, confirmed, cancelled or moved, and take no timing.
- **What an update cannot change.** The type, the channel and the receiver stay. For another kind, delete the notification and add a new one, each on its own yes.
- **Duplicates are refused.** One with the same type, channel, receiver and timing as an existing one is not created.
- **Read the answer.** When a create answers that the notification is not switched off although off was asked for, say that it may be going out and what the answer tells the admin to do. Do not create it again.
- **A delete** stops the message for appointments already booked too, and cannot be undone.
- The tools themselves send nothing. The calendar does, later.

## Gotchas

- **Calendar utilisation looks ahead.** `nirvani_calendar_utilisation_report` covers the coming days (default 7, at most 31): booked time against the time still open per calendar, and booked time per team member. It reads at most 20 active calendars and says how many it left out. See nirvani-reports.
- **Book only an offered slot.** Do not book over the free slot check unless the user asks for that in so many words.
- **Notifications.** Booking and rescheduling send the calendar's notifications by default. Mention it in the confirmation. `nirvani_calendar_notifications_list` shows what a calendar sends.
- **Dates.** A plain date means that whole day in the workspace timezone. Times need an offset.
- **Attendance drives automations.** Marking an appointment no-show can lead to a rebooking message, and marking it showed can lead to a review request, when a workspace admin has switched those on. Read `nirvani_no_show_recovery_status` and `nirvani_review_request_status` first and put the consequence in the plan before the yes (see nirvani-automations).
- **The appointment list reads up to 20 calendars** when no calendar is named, and says how many it did not search. Repeat that, or pass a calendarId.
- **The no-show rate** is no-shows out of appointments marked showed or no-show. Never marked appointments are counted apart. See nirvani-reports.
- **After an error or an unclear answer on a booking,** check `nirvani_contact_appointments_list` before trying again, so the contact is not booked twice.
- **Appointment notes** are internal. A note delete is permanent.

## Worked examples

**"What times are free on the consultation calendar next Tuesday? Book Sam Lee at the first one."**
1. `nirvani_calendars_list` for the consultation calendar; `nirvani_contacts_search` for Sam Lee.
2. `nirvani_calendar_free_slots` for next Tuesday.
3. Show the open times and say: "Book Sam Lee on the consultation calendar, Tuesday at 9:00 am? Sam gets the calendar's confirmation."
4. After the yes: `nirvani_appointment_book`. Report the appointment id.

**"Move Dana's Thursday appointment to Friday afternoon."**
1. `nirvani_contact_appointments_list` with upcomingOnly true for Dana.
2. `nirvani_calendar_free_slots` for Friday on the same calendar; propose two afternoon slots.
3. Confirm the move from the old time to the new time, then `nirvani_appointment_update` with appointmentId and startTime.

**"Block my calendar on the 24th."**
1. `nirvani_users_list` for the user's id.
2. Confirm: "Block all of the 24th for you, so nobody can book it?"
3. `nirvani_blocked_slot_create` with assignedUserId, startTime, endTime and a title.

To book in one line use the book command; to follow up missed appointments use the no-shows command.
