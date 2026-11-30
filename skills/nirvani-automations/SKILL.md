---
name: nirvani-automations
description: Use when the user asks what a Nirvani automation does, whether one is on, what it would do next, or wants to switch one on or off. Covers the seven automations (invoice chaser, won deal invoicing, stalled deal nudge, failed payment recovery, no-show recovery, review request, speed to lead), their safeguards, and the status-then-settings flow. Settings are for a workspace admin only. Load nirvani-workspace first for the shared safety rules.
---

# The seven Nirvani automations

Seven automations run in the background once a workspace admin switches them on. Each has a status tool that any member can call and a settings tool that only a workspace admin can use. The shared rules are in the nirvani-workspace skill.

| Automation | What it does when on | Reaches | Status tool | Settings tool (destructive, admin only) |
| --- | --- | --- | --- | --- |
| Invoice chaser | Sends each overdue invoice to its customer again, with its pay link, on the days past due the admin sets. | Customers | `nirvani_invoice_chaser_status` | `nirvani_invoice_chaser_settings` |
| Won deal invoicing | Makes one invoice for every deal that moves to won, as a draft or sent straight away. | Customers, when set to send | `nirvani_won_deal_invoicing_status` | `nirvani_won_deal_invoicing_settings` |
| Stalled deal nudge | Makes one follow-up task for the owner of each open deal that goes a set number of days without an update. | The team only | `nirvani_stalled_deal_nudge_status` | `nirvani_stalled_deal_nudge_settings` |
| Failed payment recovery | Makes one task for the contact's owner when a customer's payment fails and is not settled afterwards. | The team only | `nirvani_payment_recovery_status` | `nirvani_payment_recovery_settings` |
| No-show recovery | Sends one rebooking message to a contact who missed an appointment. | Customers | `nirvani_no_show_recovery_status` | `nirvani_no_show_recovery_settings` |
| Review request | Sends one review request by email after an appointment the contact attended. | Customers | `nirvani_review_request_status` | `nirvani_review_request_settings` |
| Speed to lead | Sends one first email to a new contact within minutes. | Customers | `nirvani_speed_to_lead_status` | `nirvani_speed_to_lead_settings` |

## What is true of all seven

- **Off until a workspace admin switches it on.** It starts from that moment. Nothing that happened earlier is picked up.
- **The status tool is the preview.** It reads only, works whether the automation is on or off, and shows what would happen at the next run and what is skipped and why.
- **Settings are for a workspace admin only.** For any other member the tool refuses before anything changes. Say so and show the status instead. `nirvani_whoami` shows the role.
- **Fields left out keep their saved value.** Change only what the admin named.

## Safeguards for the three that message customers

No-show recovery, the review request and speed to lead:

- The admin writes the message. No text is built in, and the automation cannot be switched on without one.
- The text may use only the merge fields the tool allows: first name, business name and link. Other merge fields, markup and typed-in links are refused.
- Email is the default. The review request and speed to lead are email only; no-show recovery can text when the admin chooses that and states that the business holds each customer's agreement to receive texts.
- A contact marked do not contact is skipped, checked right before each send.
- Messages go out in daytime hours only, and each automation is capped per day, with a lower cap on the first day.
- Each contact gets the message once. Anyone who replies STOP gets no more automated messages once the reply has been seen, which is not instant; marking the contact do not contact stops them at once.
- Telling people in the text how to opt out, and writing only to people the business may contact, stay the business's responsibility. The settings tool asks the admin to state this each time.

## The status-then-settings flow

1. **Status first.** Call the status tool and show the answer: on or off, what it would do next, what it skips and why, any warning or pause.
2. **Check the role.** If the user is not a workspace admin, stop here.
3. **Walk the checks** under "Before you switch one on" in the README with the admin.
4. **Collect the settings** the admin wants. For the three that message customers, the admin types or pastes the exact message text, subject and link. Never write the text and save it in the same step. If asked for a suggestion, offer one labelled DRAFT and wait for the admin to send back the final wording themselves.
5. **Read back** every setting and the full text, and get a clear yes to switching that one automation on.
6. **Call the settings tool once** with enabled true. Pass onlyIfEnabled false so a setup that is already running is not overwritten. For the three that message customers, pass emailRulesConfirmed true (and smsConsentConfirmed true for texts) only when the admin has stated in this conversation that the business may contact these people and that the text says how to opt out. Never set either on your own judgment.
7. **Status again**, to show what is now scheduled.

One automation per confirmation. To switch one off: status, confirm with the admin, then the settings tool with enabled false.

## Gotchas

- **Do not double up.** Before a person sends a reminder or a rebooking message by hand, read the status tool: the automation may already have sent one or be about to.
- **Changes restart it.** For the three that message customers, any change while it is on starts it over from that moment.
- **Won deal invoicing** has two modes, draft and send. Draft is the default and the safer choice: a person still sends each invoice.
- **The two task makers** send nothing to the customer, but a workspace workflow that starts when a task is added still runs for their tasks.
- **A pause.** An automation can pause itself, for example speed to lead when a burst of new contacts looks like an import, or a task maker after repeated failures. The status tool shows the reason; an admin resumes it through the settings tool.
- **A refused text or link.** Show the tool's reason word for word and ask the admin for a corrected text. Do not fix it yourself and save.
- **An unclear answer** from a settings tool: read the status tool before trying again.

## Worked examples

**"What would the invoice chaser do if I switched it on?"**
`nirvani_invoice_chaser_status`. Show which overdue invoices would get a reminder at the next run and which are waiting. Change nothing.

**"Turn on the stalled deal nudge at 10 days."** (admin)
1. `nirvani_stalled_deal_nudge_status`: off; shows which deals would have got a task.
2. Walk the checks. It only makes tasks for the team, and only for deals that stall after it is switched on.
3. Read back: "Switch the stalled deal nudge on, 10 days without an update, every pipeline, tasks to the deal's owner?" Get the yes.
4. `nirvani_stalled_deal_nudge_settings` with enabled true, stallDays 10 and onlyIfEnabled false. Then status again.

**"Switch on speed to lead."** (admin, no text given)
1. Status, role check, the checks.
2. Ask the admin for the exact subject and message. Do not supply one. Stop until they send it.
3. Read the text back in full with the sending hours and the preview of who is next. Ask for a clear yes, and whether the business may email these contacts and the text says how to opt out.
4. Only then: `nirvani_speed_to_lead_settings` with enabled true, the admin's message and subject, emailRulesConfirmed true because the admin stated it, and onlyIfEnabled false.

**"Switch on the review request."** (member, not admin)
Say that only a workspace admin can change it, show `nirvani_review_request_status`, and stop.

For the guided walk-through use the automations command.
