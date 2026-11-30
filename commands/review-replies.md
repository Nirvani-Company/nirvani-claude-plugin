---
description: Read the reviews and comments waiting in your Nirvani inbox and draft a reply to each. A reply cannot be posted from here, so each one is a draft to post from the workspace. A private message to the reviewer is sent only on its own yes.
argument-hint: "[how many, default 10, at most 20]"
---

# Review replies

Draft a reply to each review and comment that is waiting in the workspace. Arguments, if any: $ARGUMENTS

The argument may give a limit: how many to work through (default 10, at most 20).

Load the nirvani-inbox skill for conversations, sending and do not disturb.

Say this to the user first, so they know what to expect:

- The connector can read a review or a comment only where it arrived as a conversation in the workspace's inbox. No tool here reads the workspace's review list itself, a star rating, or a review that never became a conversation.
- The connector cannot post a reply on the site where the review or comment was left. Messages go out from here by text message or email only. So each reply is a draft for the user to post from the workspace, and the only thing this command can send is a private message to the same person, on its own yes.

## Steps

1. `nirvani_unanswered_report` with limit 10. Apart from ordinary messages, it counts the conversations whose newest entry is a review or a comment. It gives that count only: not the conversations and not their text.
2. `nirvani_conversations_search` with limit 50. From the answer keep the conversations whose last message type names a review or a comment, newest first, and take the limit of them (default 10, at most 20). If none carries such a type, say so, give the count from step 1, and stop: the reviews are then read and answered in the workspace.
3. For each one kept:
   - `nirvani_conversation_messages` with the conversationId, for the text of the review or comment and anything already said in the thread. If the text is not there, say that only the last line the search shows is available, and work from that.
   - `nirvani_contact_get` for the person's name and do not disturb settings, when the conversation has a contact.
   - When the reply depends on it, what they are writing about: `nirvani_contact_appointments_list` or `nirvani_invoices_list` with the contactId.
4. `nirvani_custom_values_list` once, for the business's own details such as its phone or booking link.

## What to show

First the count from the report and how many of them were found and read, so the user knows what is missing.

Then one block per review or comment: who wrote it, where it came from as the conversation names it, when, what it says in one line, whether a reply is already in the thread, and the reply labelled DRAFT.

- Keep each reply short and specific to what was written. Thank a happy reviewer by name. For a complaint, acknowledge it, do not argue, and offer a way to reach the business directly.
- A reply to a review is public. Leave out anything private: no appointment details, no amounts and no account facts, even when the reads show them.
- If a reply needs a fact you do not have (what happened, what the business will do about it), ask the user instead of guessing. Never promise a refund, a discount or a result the user did not state.
- Say with the drafts: "Post these from the workspace. They cannot be posted from here."

## A private message, only when asked

If the user also wants to reach one reviewer privately, treat it as its own step for that one person:

1. Check do not disturb in the contact's settings. If the channel is switched off, say so and do not draft on it. A channel the contact opted out of stays blocked.
2. Show the private message labelled DRAFT, with its channel, and a subject for email.
3. Read back the recipient, the channel and the final text, and ask the user to confirm this one message. Only then call `nirvani_message_send` once with contactId, channel (`sms` or `email`), message, and subject for email. It is destructive: the contact receives it and it cannot be recalled.
4. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_conversation_messages` before trying again. A rate limit answer means it was not sent: wait a minute and ask before sending again.

One confirmation per person. Never batch-send. A private message is not the public reply: say so, so the user still posts the reply in the workspace.

After a reply is posted in the workspace, you may offer to mark the conversation read with `nirvani_conversation_update`. Do it only after the user has confirmed.

## Rules

- Never say a reply was posted. This command posts nothing in public.
- Never invent what happened, a name, a date or an offer. Drafts stay labelled DRAFT.
- Do not offer a reviewer anything in exchange for changing or removing a review.
- When a tool answers that the workspace has not granted access to an area yet (conversations is such an area), say so plainly and stop.
