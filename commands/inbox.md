---
description: Triage the conversations waiting on you in Nirvani, longest wait first, with a drafted reply for each. Sends only the replies you approve, one at a time.
argument-hint: "[how many] [minimum hours waiting]"
---

# Inbox

Work through the conversations whose newest message is from the contact. Arguments, if any: $ARGUMENTS

## Steps

1. `nirvani_unanswered_report` with limit (default 10, at most 50) and minHours when the user gave one. It lists the longest waiting conversations with contact, channel and conversation id. It carries no message text.
2. For each listed conversation, longest wait first:
   - `nirvani_conversation_messages` with the conversationId to read the thread.
   - `nirvani_contact_get` for the contact's name and do not disturb settings.
   - When the reply depends on it, read what the contact is asking about: `nirvani_contact_appointments_list`, `nirvani_opportunities_search` with the contactId, or `nirvani_invoices_list` with the contactId.
3. Draft one reply per thread.

## What to show

First the counts from the report, with its limit stated: these are conversations whose newest message is from the contact. That is not proof that nobody replied, since a reply made outside the conversation does not show. Calls, reviews and comments, and conversations with only an automated reply, are counted apart.

Then one block per thread: contact, channel, how long they have waited, a one line summary of what they asked, and the reply labelled DRAFT with its channel. For email include a subject.

- If do not disturb is on for that channel, say the channel is off for this contact and do not offer to send on it. A channel the contact opted out of stays blocked.
- Replies can be sent from here by text message or email only. For a thread on any other channel, give the draft and say it has to be sent from the workspace.
- If a reply needs a fact you do not have (a price, a date, a decision), ask the user instead of guessing.

## Sending

Send nothing until the user approves a specific draft. Then, for that one thread:

1. Read back the recipient, the channel and the final text, and ask the user to confirm.
2. Only after the user has confirmed, call `nirvani_message_send` once with contactId, channel (`sms` or `email`), message, and subject for email. It is destructive: the contact receives the message and it cannot be recalled.
3. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_conversation_messages` before trying again, so the contact does not get it twice. A rate limit answer means it was not sent: wait a minute and ask before sending again.
4. Report the message id, then move to the next thread.

"Send them all" is not a confirmation. Go one thread at a time and get a yes for each. Never batch-send.

After a reply is sent, you may offer to mark the conversation read with `nirvani_conversation_update`. Do it only after the user has confirmed.

## Rules

- Never invent what the user would say about amounts, dates or promises. Drafts are labelled DRAFT.
- Use the workspace's own details from `nirvani_custom_values_list` (such as the booking link) rather than making one up.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
