---
description: See all seven Nirvani automations in one table, and switch one on with a guided, admin-only walk through the checks, the status preview and your own message text. Nothing changes until you confirm the exact settings.
argument-hint: "[automation to switch on or off]"
---

# Automations

Show the state of the seven automations and, when asked, walk a workspace admin through switching one on. Arguments, if any: $ARGUMENTS

Load the nirvani-automations skill for what each automation does and its safeguards.

## Part 1: status of all seven (reads only)

1. `nirvani_whoami` for the user's role.
2. Call all seven status tools. They read only and any member can call them:
   - `nirvani_invoice_chaser_status`
   - `nirvani_won_deal_invoicing_status`
   - `nirvani_stalled_deal_nudge_status`
   - `nirvani_payment_recovery_status`
   - `nirvani_no_show_recovery_status`
   - `nirvani_review_request_status`
   - `nirvani_speed_to_lead_status`
3. Show one table: automation, on or off (or paused, with the reason), what it does, who it reaches (customers or the team), what it would do at its next run, and what it skipped and why.

If no argument was given, stop here and offer the guided switch-on.

## Part 2: guided switch-on (workspace admin only)

Every settings tool is destructive and for a workspace admin only. If the user's role is not admin, say that only a workspace admin can change an automation, show the status, and stop. Do not look for another route.

Handle one automation per run. Go through these steps in order and do not skip one.

### Step 1: before you switch one on

Walk the README's "Before you switch one on" checks with the admin:

1. Each one is off until you switch it on.
2. When it starts acting:
   - The invoice chaser does not start from a clean slate. It acts on invoices that are already overdue: every sent or partly paid invoice past its due date is in scope from its first run.
   - The other six start from the moment they are switched on. Won deal invoicing invoices only deals won after that moment; a deal that was already won is never invoiced, even if it is reopened and won again. The stalled deal nudge, failed payment recovery, no-show recovery, the review request and speed to lead pick up nothing that happened earlier.
3. Who it reaches: the stalled deal nudge and failed payment recovery only make tasks for the team. The invoice chaser sends invoices to customers again, and won deal invoicing sends invoices to customers when its mode is `send`. No-show recovery, the review request and speed to lead send messages to customers.
4. For the three that message customers, the safeguards: do not contact is respected, daytime hours only, a daily cap with a lower cap on the first day, one message per contact, and a reply of STOP ends automated messages once it has been seen.
5. The team knows it is being switched on and who handles the replies or tasks it produces.

### Step 2: show the preview

Show that automation's status tool answer again in full: exactly which records it would act on next, which it would skip and why, and any warning. This is the preview. Ask whether that list looks right.

**Invoice chaser: get a yes to the number.** Read from `nirvani_invoice_chaser_status` how many overdue invoices there are and how many would get a reminder at the next run (it sends 25 a day at most and says so when more are due). Say it plainly: "Switching this on sends a reminder for N overdue invoices at the next run, including invoices that were overdue before today." List them. Do not go on until the admin says yes to that number.

### Step 3: collect the settings

Ask only for what that automation needs, and offer the defaults for the rest. Give the admin the exact values to choose from:

- Invoice chaser: channel `email` (default), `sms` or `sms_and_email`; the days past due on which a reminder goes out (default 1, 7 and 14); and the sending hour.
- Won deal invoicing: mode `draft` (default: the invoice waits for a person to send it) or `send` (it is created and sent to the customer); days until due; and for `send`, channel `email`, `sms` or `sms_and_email`.
- Stalled deal nudge: days without an update that count as stalled, which pipelines, and who gets the task when a deal has no owner.
- Failed payment recovery: hours to wait after a failure, who gets the task when the contact has no owner, and whether past-due subscriptions get a task too. Subscriptions are left out unless the admin asks for them; including them starts recovery over from that moment and sets aside the subscriptions that are past due right then, so only one that goes past due later gets a task.
- No-show recovery, review request and speed to lead: the message text, the email subject, the link, and the sending hours. The review request needs its review link and its text must use the link. The channel is `email`; only no-show recovery also offers `sms`.

**The message text comes from the admin.** For the three that message customers, ask the admin to type or paste the exact text and subject. Do not write it for them and do not fill it in from the status answer. If the admin asks for a suggestion, you may offer one labelled DRAFT, and then stop: the admin must send back the final wording in their own message before anything is saved. Never invent message text and switch the automation on in the same step. The text may use first name, business name and link and no other merge field; the subject may use first name and business name only.

### Step 4: read back, then ask the two questions

Read back everything in one block: the automation, on, every setting, and for the three that message customers the full subject and text exactly as the admin gave it, plus who the preview says gets it first.

Only now, with the admin's own text read back, ask what the settings tool needs the business to state. Ask each as its own question and take the answers from the admin's words in this conversation:

- For email: "May your business email these customers?" and "Does this text tell them how to opt out?" Both must be a yes before emailRulesConfirmed is passed as true.
- For text messages (no-show recovery with channel `sms` only): "Does your business hold each customer's agreement to receive texts?" and "Does it have a registered sending number?" Both must be a yes before smsConsentConfirmed is passed as true. These are separate from the email questions; a yes to one pair says nothing about the other.

Never set either flag on your own judgment. If an answer is no or unsure, stop and say what has to be in place first.

Then ask the admin to confirm with a clear yes to switching this one automation on with these settings. Stop and wait for that answer.

### Step 5: switch on

Each settings tool below is destructive and for a workspace admin only. Call the one tool once, only after the admin has confirmed in step 4, with enabled true and onlyIfEnabled false, so a setup that is already running is not overwritten.

- `nirvani_invoice_chaser_settings`: destructive, admin only. Call it only after the admin has confirmed the settings and the number of invoices that get a reminder at the next run.
- `nirvani_won_deal_invoicing_settings`: destructive, admin only. Call it only after the admin has confirmed the mode.
- `nirvani_stalled_deal_nudge_settings`: destructive, admin only. Call it only after the admin has confirmed the number of days.
- `nirvani_payment_recovery_settings`: destructive, admin only. Call it only after the admin has confirmed the waiting time and whether past-due subscriptions are included.
- `nirvani_no_show_recovery_settings`: destructive, admin only. Call it only after the admin has confirmed the text and answered the questions for its channel.
- `nirvani_review_request_settings`: destructive, admin only. Call it only after the admin has confirmed the text and link and answered the email questions.
- `nirvani_speed_to_lead_settings`: destructive, admin only. Call it only after the admin has confirmed the text and answered the email questions.

Then call the status tool again and show what is now scheduled. If the settings tool refuses the text or the link, show its reason word for word and go back to step 3. If the answer is an error or unclear, read the status tool before trying again.

## Switching one off

Still for a workspace admin only, and still a destructive change. Show the status, ask the admin to confirm, then call that automation's settings tool once with enabled false.

## Rules

- One automation per confirmation. Never switch on several at once.
- Never change a setting the admin did not name.
- When a status tool answers that the workspace has not granted access to an area yet, show that in the table row and carry on with the others.
- State what the status shows and no more: a preview lists what would happen at the next run; later runs depend on what changes in the workspace.
