---
description: Find contacts in your Nirvani workspace that are likely the same person, see each pair side by side, and on your yes for that pair copy what is missing onto the contact you keep. There is no merge, so the other contact's history stays where it is, and deleting it is a separate, permanent step for a workspace admin.
argument-hint: "[name, email or phone to look for duplicates of]"
---

# Clean up duplicates

Find contacts that are likely the same person and tidy them one pair at a time. Arguments, if any: $ARGUMENTS

The argument may give who to look for duplicates of: a name, an email or a phone number. With none, scan the contacts.

Say this before anything else: there is no merge in these tools. What can be done for a pair is to copy missing details and tags onto the contact that is kept. The other contact's conversations, appointments, deals, invoices and notes stay on the other contact and do not move.

Load the nirvani-sales skill for the contact tools and their pitfalls.

## Find

1. `nirvani_whoami` for the user's role.
2. With a name, an email or a phone given: `nirvani_contacts_search` for it, then `nirvani_contact_find_duplicate` with the email and with the phone of each match.
3. With nothing given: page through `nirvani_contacts_search` with no query, limit 50, up to 10 pages. Group contacts that share an email, share a phone number, or share the same full name and company. Say how many contacts were read and that anything beyond that was not checked.

## Show each pair

For each pair, read both with `nirvani_contact_get` and `nirvani_contact_timeline`, and show them side by side: name, email, phone, company, owner, tags, when each was added, and how much history each has (messages, appointments, deals, invoices, notes and tasks). Say which one you would keep and why: as a rule the one with more history. Say what the kept contact is missing that the other has.

Then ask about this pair only: keep which one, and copy what. A yes to one pair is not a yes to the next.

## On a yes for that pair

Show the exact fields, tags and note that will be written, and ask the user to confirm them for this pair. Then:

1. Once the user has confirmed the fields, call `nirvani_contact_update` on the contact to keep, with only the fields it is missing and the other has. It is destructive: it overwrites the fields passed, so pass nothing the kept contact already has. Never pass tags to it, because that replaces the contact's whole tag list.
2. Once the user has confirmed the tags, call `nirvani_contact_add_tags` on the contact to keep, with the tags only the other one has. Say first that tags can start the automations keyed on them.
3. Once the user has confirmed the note, call `nirvani_contact_add_note` on the contact to keep, with one line naming the other contact's id and that it was found to be a duplicate.
4. Do not delete the other contact as part of this yes. Deleting is a separate step for a workspace admin. Say what would be lost with it: its history, listed from the timeline. Only when the user then asks for that contact to be deleted, and is a workspace admin, name the contact, ask the user to confirm that one delete, and call `nirvani_contact_delete`. It is destructive, permanent and for a workspace admin only.

## Rules

- One pair at a time, each on its own yes. Never work through a list of pairs on one yes.
- Call duplicates "likely". When the two contacts could be two different people, such as two people at one company sharing a phone number, say so and leave them alone unless the user says they are the same person.
- Each write is a single attempt. After an error or an unclear answer, read the contact again with `nirvani_contact_get` before trying again.
- The timeline reads the newest messages of the contact's three most recent conversations and the first page of the deals and of the invoices. When it says a part held more than was read, repeat that next to the count.
- Do not message either contact in this command.
- Never invent an email, a phone number or any other detail.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
