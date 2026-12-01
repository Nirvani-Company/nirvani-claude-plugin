---
name: nirvani-scheduling
description: Use when the user checks availability, books, moves or cancels appointments, blocks time, writes appointment notes or follows up no-shows in their Nirvani workspace. Covers calendars and their setup, calendar groups, free slots, booking, rescheduling, attendance status, blocked time, appointment notes and how full the calendars are. Load nirvani-workspace first for the shared safety rules.
---

# Scheduling in Nirvani: calendars and appointments

The shared rules are in the nirvani-workspace skill. This skill adds what is specific to calendars, booking, blocked time, appointment notes and no-shows.

## Tools in this area

| Job | Tool | Type |
| --- | --- | --- |
| Calendars and groups | `nirvani_calendars_list`, `nirvani_calendar_groups_list` | Read |
| One calendar's setup | `nirvani_calendar_get` | Read |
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

## Id lookup chain

1. Workspace timezone: `nirvani_whoami`.
2. Calendar id: `nirvani_calendars_list`. Group id: `nirvani_calendar_groups_list`.
3. Contact id: `nirvani_contacts_search`.
4. Open times: `nirvani_calendar_free_slots` with calendarId, startDate, endDate and timezone.
5. Appointment id: `nirvani_calendar_events_list` (startTime, endTime, optional calendarId or userId) or `nirvani_contact_appointments_list`.
6. Note id: `nirvani_appointment_notes_list`.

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

## Gotchas

- **Calendar utilisation looks ahead.** `nirvani_calendar_utilisation_report` covers the coming days (default 7, at most 31): booked time against the time still open per calendar, and booked time per team member. It reads at most 20 active calendars and says how many it left out. See nirvani-reports.
- **Book only an offered slot.** Do not book over the free slot check unless the user asks for that in so many words.
- **Notifications.** Booking and rescheduling send the calendar's notifications by default. Mention it in the confirmation.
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
