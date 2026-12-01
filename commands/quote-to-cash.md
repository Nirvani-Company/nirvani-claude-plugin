---
description: Take one customer from a quote to money on record in Nirvani. A draft estimate, then a draft invoice made from it, then a payment you already received. Each stage, and each send, runs only on its own yes, and you can stop after any stage.
argument-hint: <customer, or an estimate or invoice of theirs> [line items, discount, dates]
---

# Quote to cash

Request: $ARGUMENTS

Take one customer from a quote to money on record: an estimate, then an invoice, then a payment the user already received. Each stage runs on its own confirmation, and the user can stop after any stage. The request names the customer (the contact, or an estimate or invoice already made for them) and, when given, the items (line items, a discount, dates). If no customer was named, ask who the quote is for and stop.

Load the nirvani-billing skill for the billing tools and their pitfalls.

## Steps

1. Find the customer. `nirvani_contacts_search`, and confirm the match when more than one comes back. Then `nirvani_contact_get` for the name, email, phone and do not disturb settings. An estimate copies all three from the contact's record: if the email or the phone is missing, say which and ask the user for it before going on.
2. Find where things stand, so no stage is done twice: `nirvani_estimates_list` with the contactId, and `nirvani_invoices_list` with the contactId. Show what exists. If the user named an estimate or an invoice, start from that stage.
3. Work out the line items, only for a new estimate:
   - From the user's own items: name, unit price, quantity.
   - From the product list when they named a product: `nirvani_products_list`, then `nirvani_product_get` for its prices and their currency.
   Never make up a price. If an amount is missing, ask.
4. Work out the currency as a three-letter code, from the product's price or from the user. Do not rely on the tool's default.

## Stage 1: the estimate

Show the plan: customer, estimate name (at most 40 characters), each line with unit price and quantity, discount if any, currency, expiry date, and the total you expect. Ask the user to confirm it. Then call `nirvani_estimate_create` once with contactId, name, items, currency, expiryDate, and discountPercent or discountAmount (one of the two, never both). It makes a draft: nothing is sent.

Creating an estimate is a single attempt. If Nirvani answers that it did not confirm it, check `nirvani_estimates_list` for the contact before trying again, so a second draft is not made. Then find the new estimate in `nirvani_estimates_list` and show its number, total, currency and expiry date, labelled DRAFT.

Sending the estimate is its own step. Do not send unless the user gives a clear yes to sending this estimate, after seeing the totals.

1. Pick the channel: `email` (the default), `sms` or `sms_and_email`. If do not disturb is on for that channel, say so and offer one that is open.
2. Read back the recipient, the total with its currency, the expiry date and the channel, and ask the user to confirm sending.
3. Call `nirvani_estimate_send` once with estimateId and channel, only after the user has confirmed. It is destructive: the customer receives the estimate and it cannot be recalled.
4. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_estimates_list` before trying again. A rate limit answer means it was not sent: wait a minute and ask before sending again.

Stop here unless the user says to go on. The customer accepts or declines in their own time; `nirvani_estimates_list` shows the status as sent, viewed, accepted or declined.

## Stage 2: the invoice

Only when the user asks for the invoice. Read `nirvani_estimates_list` again for the estimate's status. If it is not accepted, say so and ask whether to invoice anyway. If it is already invoiced, show the invoice instead of making another.

1. Read back the estimate number, the customer and the total, say that this makes a draft invoice with the same lines and marks the estimate as invoiced, and ask the user to confirm.
2. Call `nirvani_estimate_to_invoice` once with the estimateId, only after the user has confirmed. The invoice is a draft: nothing is sent and nobody is charged.
3. If Nirvani answers that it did not confirm it, check `nirvani_invoices_list` for the contact before trying again, so a second invoice is not made.
4. Read the draft back from `nirvani_invoice_get`: invoice number, lines, total, currency, amount due and due date. Show it labelled DRAFT.
5. To change the draft, show the change and ask the user to confirm it, then call `nirvani_invoice_update`. It is destructive: the lines passed replace the whole list, and it works on a draft only.

Sending the invoice is its own step, with its own yes. "Looks good" about the draft is not a yes to sending: ask.

1. Pick the channel and check do not disturb, as for the estimate.
2. Read back the recipient, the total with its currency, the due date and the channel, and ask the user to confirm sending.
3. Call `nirvani_invoice_send` once with invoiceId and channel, only after the user has confirmed. It is destructive: the customer receives the invoice with a link to pay it, and it cannot be recalled.
4. A send is a single attempt. If Nirvani answers that it did not confirm the send, check `nirvani_invoice_get` before trying again. A rate limit answer means it was not sent: wait a minute and ask before sending again.

Stop here unless the user says a payment came in.

## Stage 3: the payment

Only for money the user says they already received outside the pay link. A payment made through the pay link shows on the invoice by itself: read `nirvani_invoice_get` first, and if the amount due is already zero, say so and record nothing.

1. Ask for the amount and the method. The method is one of `cash`, `card`, `cheque`, `bank_transfer` or `other`; `cheque` means a paper check and `card` means a card taken in person. For a card take the last four digits only, never the full number.
2. Read back the invoice number, the customer, the amount and the method, and ask the user to confirm.
3. Call `nirvani_invoice_record_payment` once with invoiceId, method, and amount when it is not the full amount due, only after the user has confirmed. It is destructive: it marks the invoice paid in full or in part, and nobody is charged.
4. If Nirvani does not confirm it, check `nirvani_invoice_get` before trying again, so the payment is not recorded twice.
5. Read `nirvani_invoice_get` once more and show the status, the amount paid and the amount still due.

## What to show

After each stage, one short block: what now exists (estimate or invoice number, status, total with its currency), what the customer has received so far, and the next stage with what it would do. Then stop and wait.

## Rules

- One stage per confirmation. A yes to the estimate is not a yes to sending it, a yes to the invoice is not a yes to sending it, and nothing before stage 3 is a yes to recording a payment.
- Go draft, review, send, every time. Never use the tool that creates an invoice and sends it in one step, because that skips the draft review.
- No tool here charges a card, takes a deposit or refunds a payment.
- An estimate that should not exist is deleted with `nirvani_estimate_delete`, which is destructive and permanent: name the estimate and its total and ask the user to confirm first. Any member with write access can delete a draft that was never sent; one the customer already received takes a workspace admin, and the link they hold stops working.
- A draft invoice that should not exist is discarded with `nirvani_invoice_void`, which is destructive: name the invoice and ask the user to confirm first.
- Never invent a line item, a price, a currency, a discount, a date or a payment presented as the user's.
- When a tool answers that the workspace has not granted access to an area yet (estimates, invoices and payments are such areas), say so plainly and stop at that stage.
