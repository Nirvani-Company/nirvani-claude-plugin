---
description: Who on the team can see and do what in your Nirvani workspace, with every member's role and permission switches side by side, what stands out, and a numbered plan of suggested changes for a workspace admin to decide on. Reads only.
argument-hint: "[one area or person to look at more closely]"
---

# Team access review

Show who on the team has access to what, and suggest changes as a plan. Arguments, if any: $ARGUMENTS

The argument may give a focus: one area or one person to look at more closely, such as money, a team member's name, or admins. With none, cover the whole team. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

Load the nirvani-workspace skill for the owner controls, and the nirvani-reports skill for the team report's limits.

## Steps

1. `nirvani_whoami` for the workspace and the user's own role. The next step is for a workspace admin. When the user is not one, say that an admin has to run this review, show what `nirvani_users_list` gives (names and roles) and stop.
2. `nirvani_team_list` for every team member with their role and every permission switch. A switch a user's record does not carry is shown at its default.
3. `nirvani_team_report` with days 30, to see who is working: open tasks, appointments, deals owned and conversations.

## What to show

1. One table: name, role, and the switches that are off for that person and on by default. Mark agency staff as such.
2. Who can move or see money, per person: invoices, payments, recording a payment, refunds, cancelling subscriptions and exporting payments.
3. Who can change the workspace, per person: settings, workflows, bulk actions and tags.
4. What stands out, each with the reason:
   - more admins than the work seems to need;
   - a member with money or settings access and no activity in the last 30 days;
   - a member limited to their assigned records, who cannot use this connection at all;
   - two people in the same job with different switches.
5. Suggested changes, as a numbered plan: the person, the role or the exact switch by name, the value it would get, and why. Mark each one as a suggestion.

## Rules

- This command changes nothing. A change to a team member is made afterwards by a workspace admin, one person at a time, after the user has read that person's change and said yes to it. Do not offer to make several changes on one yes.
- Never suggest removing a person outright. Suggest switching access off, and say that removal is a separate, permanent step for an admin.
- Switches describe what the workspace allows a user. They do not say what a person did: only the team report shows activity, and only for the last 30 days.
- A team member's sign-in details are not part of any answer. Do not ask for them and do not show any.
- The team report counts an appointment as held when it is marked showed. When it says a number may be low or a part was left out, repeat that.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
- Do not paste raw JSON.
