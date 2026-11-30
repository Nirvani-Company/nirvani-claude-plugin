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

Walk the README's "Before you switch one on" checks with the admin and get an answer to each:

1. It is off until you switch it on, and it starts from that moment. Nothing that happened earlier is picked up.
2. Who it reaches: the stalled deal nudge and failed payment recovery only make tasks for the team. The invoice chaser and won deal invoicing work with invoices that reach customers. No-show recovery, the review request and speed to lead send messages to customers.
3. For the three that message customers: the business may contact these people, the text tells them how to opt out, and the admin has read the safeguards (do not contact is respected, daytime hours only, a daily cap with a lower cap on the first day, one message per contact, and a reply of STOP ends automated messages once it has been seen).
4. The team knows it is being switched on and who handles the replies or tasks it produces.

### Step 2: show the preview

Show that automation's status tool answer again in full: exactly which records it would act on next, which it would skip and why, and any warning. This is the preview. Ask whether that list looks right.

### Step 3: collect the settings

Ask only for what that automation needs, and offer the defaults for the rest:

- Invoice chaser (`nirvani_invoice_chaser_settings`): channel, the days past due on which a reminder goes out, and the sending hour.
- Won deal invoicing (`nirvani_won_deal_invoicing_settings`): draft or send (draft is the default and the safer choice), days until due, and channel when it sends.
- Stalled deal nudge (`nirvani_stalled_deal_nudge_settings`): days without an update that count as stalled, which pipelines, and who gets the task when a deal has no owner.
- Failed payment recovery (`nirvani_payment_recovery_settings`): hours to wait after a failure, and who gets the task when the contact has no owner.
- No-show recovery (`nirvani_no_show_recovery_settings`), review request (`nirvani_review_request_settings`) and speed to lead (`nirvani_speed_to_lead_settings`): the message text, the email subject, the link (the review request needs its review link, and its text must use the link), and the sending hours.

**The message text comes from the admin.** For the three that message customers, ask the admin to type or paste the exact text and subject. Do not write it for them and do not fill it in from the status answer. If the admin asks for a suggestion, you may offer one labelled DRAFT, and then stop: the admin must send back the final wording in their own message before anything is saved. Never invent message text and switch the automation on in the same step. The text may use only the merge fields the tool allows: first name, business name and link.

### Step 4: read back and confirm

Read back everything in one block: the automation, on, every setting, and for the three that message customers the full subject and text exactly as the admin gave it, plus who the preview says gets it first. Ask the admin to confirm with a clear yes to switching this automation on with these settings. Stop and wait for that answer.

### Step 5: switch on

Only after that yes, call the one settings tool once with enabled true and onlyIfEnabled false, so a setup that is already running is not overwritten. For the three that message customers, pass emailRulesConfirmed true only when the admin stated in step 1 that the business may email these people and that the text says how to opt out; pass smsConsentConfirmed true only when the admin chose text messages for no-show recovery and stated that the business holds each customer's agreement to receive texts. Never set either on your own judgment.

Then call the status tool again and show what is now scheduled. If the settings tool refuses the text or the link, show its reason word for word and go back to step 3. If the answer is an error or unclear, read the status tool before trying again.

## Switching one off

Still for a workspace admin only. Show the status, confirm with the admin, then call the settings tool once with enabled false.

## Rules

- One automation per confirmation. Never switch on several at once.
- Never change a setting the admin did not name.
- When a status tool answers that the workspace has not granted access to an area yet, show that in the table row and carry on with the others.
- State what the status shows and no more: a preview lists what would happen at the next run; later runs depend on what changes in the workspace.
