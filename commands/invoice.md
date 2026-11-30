---
description: Build a draft invoice in Nirvani from a deal or from your own line items, show the totals, and send it only on a clear yes.
argument-hint: <contact or deal> [line items, due date]
---

# Invoice

Request: $ARGUMENTS

If no contact or deal was named, ask for one and stop.

## Steps

1. Find who is billed. `nirvani_contacts_search` for a contact, or `nirvani_opportunities_search` for a deal and then `nirvani_opportunity_get` for its value and contact. Confirm the match when more than one comes back.
2. Work out the line items:
   - From the user's own line items when they gave them: name, unit price, quantity.
   - From the deal when they asked for that: one line for the deal's value, named after the deal. If the deal has no value, say so and ask for the amount.
   - From the product list when they named a product: `nirvani_products_list`, then `nirvani_product_get` for its prices and their currency.
   Never make up a price. If an amount is missing, ask.
3. Work out the currency as a three-letter code. Take it from the product's price or from the deal when it names one; otherwise ask the user. Do not rely on the tool's default.
4. `nirvani_invoices_list` with the contactId, to see whether an open or draft invoice for the same thing already exists. If one does, show it and ask before making another.

## Create the draft

Show the plan: contact, invoice name, each line with unit price and quantity, discount if any, currency, due date, and the total you expect. Ask the user to confirm it. Then call `nirvani_invoice_create` once with contactId, name, items, currency, dueDate, and discountPercent or discountAmount (one of the two, never both). It makes a draft: nothing is sent and nobody is charged.

Creating an invoice is a single attempt. If Nirvani answers that it did not confirm it, check `nirvani_invoices_list` for the contact before trying again, so a second draft is not made.

Then read the draft back from `nirvani_invoice_get`: invoice number, lines, total, currency, amount due and due date. Show it labelled DRAFT.

To change a draft, show the change and ask the user to confirm it, then call `nirvani_invoice_update`. It is destructive: the lines passed replace the whole list, and it works on a draft only.

## Send

Do not send unless the user gives a clear yes to sending this invoice, after seeing the totals. "Looks good" about the draft is not a yes to sending: ask.

1. Pick the channel: `email` (the default), `sms`, or `sms_and_email`.
2. Check do not disturb with `nirvani_contact_get`. If that channel is switched off for the contact, say so and offer one that is open. Do this before the read-back, so the read-back names a channel that can be used.
3. Read back the recipient, the total with its currency, the due date and the channel, and ask the user to confirm sending.
4. Call `nirvani_invoice_send` once with invoiceId and channel, only after the user has confirmed. It is destructive: the customer receives the invoice with a link to pay it, and it cannot be recalled.
5. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_invoice_get` before trying again.

## Rules

- Always go draft, review, send. Never use the tool that creates an invoice and sends it in one step, because that skips the draft review.
- No tool charges a card. Recording a payment that was already received belongs to the cash command.
- A draft that should not exist is discarded with `nirvani_invoice_void`, which is destructive: name the invoice and ask the user to confirm first.
- Never invent a line item, a price, a currency, a discount or a due date presented as the user's.
- When a tool answers that the workspace has not granted access to an area yet, say so plainly and carry on with the rest.
