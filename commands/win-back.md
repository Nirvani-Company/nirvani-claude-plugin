---
description: Find past customers in Nirvani who have gone quiet, with a won deal or a paid invoice and no message or appointment on record for 90 days or the number you give. Lists up to 20 with a drafted outreach for each, and sends only a draft you approve, one at a time.
argument-hint: "[days quiet, default 90] [what to say or offer]"
---

# Win back

Find customers who have gone quiet and draft one outreach message for each. Arguments, if any: $ARGUMENTS

The arguments may give days (how long without contact counts as quiet) and an offer (what the user wants to say or offer, in their own words). This command drafts. It sends nothing unless the user approves one specific draft.

Load the nirvani-inbox skill for sending and do not disturb.

## Steps

1. `nirvani_whoami` for the workspace timezone. Work out today's date there and the cutoff date: today minus days (default 90, at least 30, at most 365).
2. Collect past customers. No tool lists contacts by when they were last in touch, so start from the people who bought:
   - `nirvani_opportunities_search` with status "won" and limit 50, page 1 and page 2.
   - `nirvani_invoices_list` with status "paid" and limit 50, page 1 and page 2.
   Keep each contact once, with their latest won deal or paid invoice. Leave out anyone whose latest deal or invoice is newer than the cutoff. Count how many contacts that leaves.
3. Check at most 40 of them, oldest purchase first, and stop as soon as 20 are found quiet. For each one:
   - `nirvani_conversations_search` with the contactId: the date of the last message in their conversation.
   - `nirvani_contact_appointments_list` with the contactId: the last appointment and any upcoming one.
   A contact is quiet when the last message and the last appointment are both older than the cutoff, or there are none, and no appointment is coming up.
4. For each quiet contact, `nirvani_contact_get` for the name and the do not disturb settings, and `nirvani_opportunities_search` with the contactId and status "open": someone with an open deal is already being worked, so list them apart and draft nothing for them.
5. `nirvani_custom_values_list` once, for the workspace's own booking link, if it keeps one.

## What to show

- First the reach of the search: how many won deals and paid invoices were read, how many past customers that gave, how many were checked, and how many were not checked. Say that customers beyond those pages were not looked at.
- A table of the quiet customers, 20 at most: contact, what they last bought and when, last message date, last appointment date, and which channels are open.
- For each one, a message labelled DRAFT with its channel, and a subject for email. Use only what the reads show (their name, what they bought, how long ago) and what the user gave as the offer. With no offer, write a plain check-in and make no promise of a price or a discount.
- If do not disturb is on for every channel, list the contact as do not contact and draft nothing. If it is on for one channel, draft only on a channel that is open. A channel the contact opted out of stays blocked.
- If more than 20 were quiet or some were not checked, say so with the numbers, and offer to carry on with the next ones.

## Sending

Send nothing until the user approves a specific draft. Then, for that one person:

1. Read back the recipient, the channel and the final text, and ask the user to confirm.
2. Only after the user has confirmed, call `nirvani_message_send` once with contactId, channel (`sms` or `email`), message, and subject for email. It is destructive: the contact receives it and it cannot be recalled.
3. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_conversation_messages` before trying again. A rate limit answer means it was not sent: wait a minute and ask before sending again.

One confirmation per person. "Send them all" is not a confirmation. Never batch-send.

After a send, you may offer a follow-up task for that contact. Show the title, the due date and the owner, ask the user to confirm that task, then call `nirvani_contact_task_create` once. Creating a task is a single attempt: if Nirvani answers that it did not confirm the task, check `nirvani_contact_tasks_list` before trying again.

## Rules

- The list is capped at 20 and the checks at 40. Do not go past either in one run.
- Quiet is judged from the conversations and the calendar in Nirvani only. A call or a visit that was never logged does not show, so say that the list is of customers with nothing on record since the cutoff, not proof that nobody spoke to them.
- This command tags nobody, enrolls nobody in a workflow or a campaign, and changes no contact.
- Writing only to people the business may contact stays the business's responsibility. Leave out anyone the user says not to contact.
- Never invent a purchase, a date, an offer or a discount. Drafts stay labelled DRAFT until they are sent.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
