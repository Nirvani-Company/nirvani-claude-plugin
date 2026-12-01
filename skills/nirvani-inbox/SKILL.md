---
name: nirvani-inbox
description: Use when the user reads or answers customer conversations in their Nirvani workspace. Covers finding threads, reading messages, drafting and sending a text message or an email to one contact, sending a saved email template, checking why a message failed, do not disturb settings, cancelling a scheduled message, call recordings and transcripts, and creating, changing and deleting email templates. Load nirvani-workspace first for the shared safety rules.
---

# The Nirvani inbox: conversations and messages

The shared rules are in the nirvani-workspace skill. This skill adds what is specific to conversations, sending, do not disturb, scheduled messages and calls.

## Tools in this area

| Job | Tool | Type |
| --- | --- | --- |
| Find threads | `nirvani_conversations_search` | Read |
| Read a thread | `nirvani_conversation_messages` | Read |
| One message and its delivery status | `nirvani_message_get` | Read |
| Who is waiting | `nirvani_unanswered_report` | Read |
| A contact's channel settings | `nirvani_contact_get` | Read |
| Call recording details | `nirvani_call_recording_get` | Read |
| Call transcript | `nirvani_call_transcript_get` | Read |
| Email templates | `nirvani_email_templates_list` | Read |
| Send a text or an email | `nirvani_message_send` | Write, destructive |
| Send a saved email template | `nirvani_message_send_template` | Write, destructive |
| Cancel a scheduled message | `nirvani_message_schedule_cancel` | Write, destructive |
| Mark read or unread, star | `nirvani_conversation_update` | Write |
| Switch do not disturb per channel | `nirvani_contact_dnd_update` | Write, destructive |
| Record a message received elsewhere | `nirvani_inbound_message_add` | Write, destructive |
| Delete a conversation with its messages | `nirvani_conversation_delete` | Write, destructive, admin only |
| Create an email template | `nirvani_email_template_create` | Write |
| Change or delete an email template | `nirvani_email_template_update`, `nirvani_email_template_delete` | Write, destructive, admin only |

## Id lookup chain

1. Contact id: `nirvani_contacts_search`.
2. Conversation id: `nirvani_conversations_search` with the contactId, or with query text. The unanswered report also returns conversation ids.
3. Message ids: `nirvani_conversation_messages` with the conversationId. A call's message id is what the recording and transcript tools take. An email message also carries its own email message id, which cancelling a scheduled email takes.

## Sending a message

`nirvani_message_send` takes contactId, channel ("sms" or "email"), message, and for email a subject (html is optional). It sends to one contact. It is not for marketing to many people.

1. Read the contact's do not disturb settings with `nirvani_contact_get`. If the channel is off, say so and stop; offer another open channel.
2. Show the message labelled DRAFT with the recipient and channel.
3. Send only after the user says yes to that message. One confirmation per message; never batch-send.
4. The send is a single attempt. If the answer says Nirvani did not confirm it, check `nirvani_conversation_messages` before sending again, so the contact does not get it twice. A rate limit answer means it was not sent; wait a minute and ask before trying again.
5. Report the message id.

Writing tips: a text message is plain and short, and names the business when the contact may not recognize the number. An email has a subject and a plain text body.

### Sending a saved email template

`nirvani_message_send_template` emails one of the workspace's saved templates to one contact. Template ids come from `nirvani_email_templates_list`.

- The template goes out as it is stored, under its own subject unless another is given.
- A template that holds a merge field is refused, because the field would reach the contact unfilled. So is one that is not plain HTML or is over 20,000 characters. Say so and offer a plain message instead.
- The same rules as any send: read do not disturb first, name the template and the recipient, get a yes to that one email, send once. After an answer that did not confirm it, check `nirvani_conversation_messages` before sending again.

## Email templates

- **Create.** `nirvani_email_template_create` saves a reusable template with a name, a subject and an HTML or plain text body. It is not admin only. Nothing is sent. A name the template search already shows is refused. Script, frames and similar active content in the body are refused. Show the name, the subject and the wording and confirm first. It is a single attempt: check `nirvani_email_templates_list` before trying again.
- **Merge fields.** Write them plainly, like `{{contact.first_name}}`. A merge field with a bar and a fallback inside its braces is refused. A template that holds any merge field is refused by `nirvani_message_send_template`, because the field would reach the contact unfilled.
- **Change.** `nirvani_email_template_update` is destructive and admin only: whatever sends from the template uses the new version from then on. A new body replaces the whole body. A template made in the design editor keeps its design; its body is changed in the workspace.
- **Connections that can only replace the body.** On some workspace connections a change can only replace the whole body, with the preview text. The stored body cannot be read first or read back, and the name, subject and sender cannot be changed from here. The tool says which applies and names anything it did not change. Tell the admin before the yes that the old body cannot be shown, and repeat what the answer says afterwards. On such a connection a new template stores its name, body and preview text only, and the answer names what was not stored.
- **Delete.** `nirvani_email_template_delete` is destructive, permanent and admin only. An automation or campaign that sends from the template has nothing to send from it afterwards. Name the exact template and confirm.

## Do not disturb

- `nirvani_contact_get` shows the settings per channel. Treat a switched off channel as closed.
- `nirvani_contact_dnd_update` switches channels on or off one by one: calls, email, text and the other messaging channels the tool lists. Channels left out keep their setting.
- Switching a channel on stops outbound messages there. Switching it off allows them again, so confirm the contact and the channels with the user first.
- A channel the contact opted out of themselves is locked and cannot be reopened from here. Say so; do not look for another route.

## Scheduled messages

`nirvani_message_schedule_cancel` stops a text or an email that is scheduled to go out later. Pass the message id for a text, or the email message id for an email, never both. The cancel cannot be undone. If the answer does not confirm it, the message may still be sent: check the conversation before relying on it.

## Calls

- `nirvani_call_recording_get` says whether a call has a recording, with its format and size. The audio itself is never returned.
- `nirvani_call_transcript_get` returns the transcript sentence by sentence. Summarize it; quote only the lines the user asks for.

## Gotchas

- **Why a message failed.** `nirvani_message_get` reads one message by id: its direction, channel, delivery status and, when it failed, the reason given. Read it before sending the same message again.
- **Deleting a conversation** is destructive, permanent and for a workspace admin only. `nirvani_conversation_delete` removes the conversation with every message in it; the contact stays. Name the conversation and its contact and confirm that one delete. Marking it read with `nirvani_conversation_update` keeps the history.
- **The unanswered report's limit.** It counts conversations whose newest message is from the contact. That is not "nobody replied": a reply made outside the conversation does not show. See nirvani-reports.
- **Replies go out by text or email only.** For a thread on any other channel, give the draft and say it has to be sent from the workspace.
- **Recording an inbound message** with `nirvani_inbound_message_add` sends nothing, cannot be removed, and can start automations that run on a customer reply. Confirm first.
- **Marking read** with `nirvani_conversation_update` changes only the read state or the star.
- **Templates** from `nirvani_email_templates_list` are listed with their ids. The text you send is the text the user approved.

## Worked examples

**"Read my last conversation with Jordan and draft a reply."**
1. `nirvani_contacts_search` "Jordan"; confirm which Jordan.
2. `nirvani_conversations_search` with the contactId, then `nirvani_conversation_messages`.
3. `nirvani_contact_get`: text messages are open.
4. Show a reply labelled DRAFT. The user edits one line and says "send it".
5. Read back the final text and channel, get the yes, call `nirvani_message_send` once, report the message id.

**"Stop texting Maria, she asked us to email only."**
1. Find Maria; `nirvani_contact_get` shows text is open.
2. Say: "Switch do not disturb on for text messages for Maria Lopez? Email stays open." This is a destructive change to her settings.
3. After the yes: `nirvani_contact_dnd_update` with the contactId and sms set to true.

**"What did the customer say on yesterday's call?"**
1. Find the conversation, then the call in `nirvani_conversation_messages`.
2. `nirvani_call_recording_get` to see whether it was recorded; `nirvani_call_transcript_get` for the transcript.
3. Summarize what was asked and what was agreed. If there is no transcript, say so.

To work through everyone who is waiting, use the inbox command. For reviews and comments that arrived as conversations, use the review-replies command: a reply cannot be posted to a review site from here, so it drafts each reply for the user to post from the workspace. For past customers who have gone quiet, use the win-back command.
