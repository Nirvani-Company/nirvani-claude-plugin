---
description: See the money in your Nirvani workspace with the cash report, overdue invoices by age, and what the invoice chaser did. Offers to draft reminders or record a payment, each only after you confirm it.
argument-hint: "[days]"
---

# Cash

Show what customers owe, what came in, and what to chase. Arguments, if any: $ARGUMENTS

## Steps

1. `nirvani_cash_report` with days (default 7, at most 90). It returns what is owed and how overdue it is (1 to 30 days, 31 to 60, 61 to 90, over 90), drafts not yet sent, payments collected in the period, the largest overdue invoices, and what the invoice chaser and won deal invoicing did.
2. `nirvani_invoices_list` with status "sent", then again with status "partially_paid". Keep the invoices whose due date has passed and work out days overdue from the due date and today's date in the workspace timezone (`nirvani_whoami` reports the timezone).
3. `nirvani_invoice_chaser_status` for whether automatic reminders are on, which invoices get a reminder next, which are waiting, and the reminders already sent.

## What to show

- Owed and overdue per currency, with the age bands.
- Collected in the period, and drafts not yet sent.
- A table of overdue invoices, oldest first: customer, invoice number, amount due, due date, days overdue, and whether the chaser already reminded or will remind next.
- One line on the invoice chaser: on or off, and what it did in the period.
- Then offer: "I can draft a reminder for any of these, or record a payment you have already received."

## Drafting a reminder

Only when the user asks, and one customer at a time.

1. `nirvani_invoice_get` for the exact amount due and line items, and `nirvani_contact_get` for the contact's do not disturb settings. If the channel is switched off for that contact, say so and do not draft on that channel.
2. If the chaser is on and will remind this invoice at its next run, say so first, so the customer is not reminded twice.
3. Write the reminder and label it DRAFT. Use only facts from the invoice. Show the channel, the recipient and the full text.
4. Send only after the user says yes to that one message: `nirvani_message_send` with contactId, channel ("sms" or "email"), message, and subject for email. To send the invoice itself again with its pay link, use `nirvani_invoice_send` instead. Both are destructive: the customer receives it and it cannot be recalled.
5. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_conversation_messages` (or `nirvani_invoice_get` for an invoice send) before trying again.

Never send reminders in a batch. Each customer-facing send needs its own confirmation.

## Recording a payment

Only for money the user says they already received. Ask for the invoice, the amount and the method (cash, card in person, paper check, bank transfer or other). For a card take the last four digits only, never the full number. Show the plan and ask the user to confirm it, then call `nirvani_invoice_record_payment` once. It is destructive: it marks the invoice paid in full or in part, and nobody is charged. If Nirvani does not confirm it, check `nirvani_invoice_get` before trying again. No tool here charges a card.

## Rules

- State the report's limits with its numbers: amounts are per currency and never added across currencies; what is owed is as of now, while collected payments cover the days asked for.
- Changing the invoice chaser is for a workspace admin and belongs to the automations command.
- Never invent an amount, a due date or a payment. A draft is labelled DRAFT until it is sent.
- When a tool answers that the workspace has not granted access to an area yet (payments and invoices are such areas), say so plainly and carry on with the rest.
