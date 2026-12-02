---
name: nirvani-billing
description: Use when the user bills customers or looks at money in their Nirvani workspace. Covers invoices, estimates (quotes), recurring invoices, recording a payment already received, payments, subscriptions and the subscription report, orders and marking them fulfilled, products and prices, stock, late fees, invoice and estimate templates, coupons, and documents sent for signature. Every invoice and estimate starts as a draft and is sent only after a clear yes. Load nirvani-workspace first for the shared safety rules.
---

# Billing in Nirvani: invoices, estimates and payments

The shared rules are in the nirvani-workspace skill. This skill adds what is specific to money. Two facts frame everything here: **no tool charges a card**, and **nothing reaches a customer until a send tool is called**.

## Tools in this area

| Job | Read | Write |
| --- | --- | --- |
| Invoices | `nirvani_invoices_list`, `nirvani_invoice_get` | `nirvani_invoice_create` (draft), `nirvani_invoice_update` (draft only), `nirvani_invoice_send`, `nirvani_invoice_text2pay`, `nirvani_invoice_record_payment`, `nirvani_invoice_void` |
| Estimates | `nirvani_estimates_list` | `nirvani_estimate_create` (draft), `nirvani_estimate_send`, `nirvani_estimate_to_invoice`, `nirvani_estimate_delete` |
| Recurring invoices | `nirvani_invoice_schedules_list`, `nirvani_invoice_schedule_get` | `nirvani_invoice_schedule_create` (draft), `nirvani_invoice_schedule_start`, `nirvani_invoice_schedule_cancel` |
| Money received | `nirvani_payments_list`, `nirvani_subscriptions_list`, `nirvani_subscription_get`, `nirvani_cash_report`, `nirvani_revenue_report`, `nirvani_subscription_report` | none |
| Orders | `nirvani_orders_list`, `nirvani_order_get`, `nirvani_order_fulfillments_list` | `nirvani_order_fulfillment_create` |
| Products and coupons | `nirvani_products_list`, `nirvani_product_get`, `nirvani_coupons_list` | `nirvani_product_create`, `nirvani_product_update`, `nirvani_price_create`, `nirvani_coupon_create`, `nirvani_price_update` (admin only), `nirvani_price_delete` (admin only), `nirvani_product_delete` (admin only) |
| Documents | `nirvani_documents_list`, `nirvani_document_templates_list` | `nirvani_document_send`, `nirvani_document_template_send` |
| Invoice templates and settings | `nirvani_invoice_templates_list`, `nirvani_invoice_template_get`, `nirvani_invoice_settings_get` | `nirvani_invoice_template_create`, `nirvani_invoice_template_update` (destructive), `nirvani_invoice_template_delete` (destructive, admin only) |
| Late fees and ways to pay, on a template | `nirvani_invoice_template_get` | `nirvani_invoice_template_late_fees_update`, `nirvani_invoice_template_payment_methods_update` (both destructive, admin only) |
| Estimate templates | `nirvani_estimate_templates_list`, `nirvani_estimate_template_get` | `nirvani_estimate_template_create`, `nirvani_estimate_template_update` (destructive), `nirvani_estimate_template_delete` (destructive, admin only) |
| Stock | `nirvani_inventory_list` | `nirvani_inventory_update` (destructive) |
| Product collections and the store | `nirvani_product_collections_list`, `nirvani_product_collection_get`, `nirvani_store_settings_get` | `nirvani_product_collection_create`, `nirvani_product_collection_update` (destructive), `nirvani_product_collection_delete` (destructive, admin only) |

Every send, the payment record, the void, and starting or cancelling a recurring invoice are destructive: they reach the customer or cannot be undone. The README marks each one.

## Id lookup chain

1. Contact id: `nirvani_contacts_search`. The contact's name, email and phone are copied onto the invoice from their record.
2. Deal value, when billing a deal: `nirvani_opportunities_search`, then `nirvani_opportunity_get`.
3. Product and price: `nirvani_products_list`, then `nirvani_product_get` for each price's amount and currency.
4. Invoice id: `nirvani_invoices_list` (status, contactId) or the answer from `nirvani_invoice_create`.
5. Estimate id: `nirvani_estimates_list`. Recurring invoice id: `nirvani_invoice_schedules_list`.
6. Document id: `nirvani_documents_list`. Template id: `nirvani_document_templates_list`.
7. Sender, when it is not the connected user: `nirvani_users_list`.

## The draft, review, send flow

1. Build the line items from what the user gave, the deal's value, or a product's price. Each line has a name, a unit price and a quantity (default 1). Never make up an amount.
2. Show the plan and ask the user to confirm it, then call `nirvani_invoice_create` or `nirvani_estimate_create`. Both make a draft. Pass the currency as a three-letter code rather than relying on the default. Pass a discount as a percentage or a fixed amount, never both. Dates are YYYY-MM-DD.
3. Read the draft back: an invoice with `nirvani_invoice_get` (lines, total, amount due and due date). There is no tool that reads one estimate, so read an estimate back from `nirvani_estimates_list` filtered by the contact. Label it DRAFT.
4. Send only on a clear yes to sending, after the user has seen the totals: `nirvani_invoice_send` or `nirvani_estimate_send` with the channel `email` (the default), `sms` or `sms_and_email`. The customer receives it and it cannot be recalled.
5. A send is a single attempt. If the answer says Nirvani did not confirm it, check `nirvani_invoice_get` before trying again.

## Gotchas

- **Invoice templates are setup, not billing.** `nirvani_invoice_template_create` saves lines, a discount and terms under a name. No customer is on a template, no invoice is made or sent, and nobody is charged. `nirvani_invoice_template_update` overwrites what the template held, and passing lines replaces every line; read it with `nirvani_invoice_template_get` and show each change first. `nirvani_invoice_template_delete` is admin only and permanent: name the template and confirm. No tool makes an invoice from a template: an invoice is still built with `nirvani_invoice_create`.
- **Estimate templates work the same way.** `nirvani_estimate_templates_list` and `nirvani_estimate_template_get` read them. `nirvani_estimate_template_create` saves lines, a discount and terms; no estimate is made or sent. `nirvani_estimate_template_update` overwrites what the template held, so read it and show each change first. When the tool refuses an update because the stored template holds a part it cannot save back, it names the part and saves nothing: say so and point to the workspace. `nirvani_estimate_template_delete` is admin only and permanent.
- **Late fees are set on invoice templates, by a workspace admin.** `nirvani_invoice_template_late_fees_update` sets the late fee that new invoices made from one template start with: on or off, the amount, how often it is charged, the days of grace and the most it can add up to. Read the template with `nirvani_invoice_template_get`, show the fee stored now and the new one, and get the admin's yes. A new amount has to come with its kind, a fixed amount or a percentage; never guess either. The call charges nobody. No tool changes the late fee of one invoice; `nirvani_invoice_get` shows the one an invoice holds.
- **Bank debit only is set on a template.** `nirvani_invoice_template_payment_methods_update` chooses whether invoices made from one template offer bank debit only or the workspace's usual ways to pay. It is admin only, it is not set on one invoice, and it charges nothing, saves no card and takes no payment.
- **Stock.** `nirvani_inventory_list` shows each price whose stock the store counts, with how many are available and whether it keeps selling at zero. `nirvani_inventory_update` sets the count; it never adds to it, and a sale made in between is overwritten. Read the list right before, show the count before and the count after, and confirm. A count below zero is refused. Selling at zero is its own switch: change it only when the user names it.
- **The invoice and store settings are read only.** `nirvani_invoice_settings_get` shows the business details, titles, number prefixes, terms, due days, late fees and tips. `nirvani_store_settings_get` shows the shipping origin and the order emails. Both are changed in the workspace's own settings.
- **Product collections.** A collection is a named group of products in the store. `nirvani_product_collection_create` makes it empty; products are put in it in the workspace's store. A name or an address ending another collection has is refused. On `nirvani_product_collection_update`, a new address ending breaks links to the collection's page that are already out. `nirvani_product_collection_delete` is admin only, permanent, and deletes no product.
- **The contact needs a name, an email and a phone.** Estimates, text to pay and recurring invoices refuse a contact whose record is missing any of the three, and the answer names what is missing. Add it with a confirmed `nirvani_contact_update`, then retry.
- **Text to pay.** `nirvani_invoice_text2pay` creates and sends in one step. Use it only when the user asks for exactly that, and confirm every line, the total and the recipient before calling it.
- **Editing.** `nirvani_invoice_update` works on a draft only, and the items you pass replace the whole list of lines.
- **Recording a payment** is for money already received outside the pay link. The method is `cash`, `card` (a card taken in person), `cheque` (a paper check), `bank_transfer` or `other`. Confirm the invoice, the amount and the method. For a card take the last four digits only, never the full number. Nobody is charged.
- **Voiding.** `nirvani_invoice_void` voids a sent invoice, which stays on record, and discards a draft that was never sent.
- **Deleting an estimate.** `nirvani_estimate_delete` is destructive and permanent; there is no void for estimates. Any member with write access can delete a draft that was never sent. An estimate the customer already received takes a workspace admin, and the link the customer holds stops working. Confirm the estimate and its total first.
- **Estimate to invoice.** `nirvani_estimate_to_invoice` makes a draft invoice with the same lines and marks the estimate invoiced. The invoice still has to be sent.
- **Recurring invoices.** `nirvani_invoice_schedule_create` saves a draft that sends nothing. `nirvani_invoice_schedule_start` begins billing the customer on every cycle from the start date, so confirm the amount, the cycle and the start date first. `nirvani_invoice_schedule_cancel` stops further invoices; ones already sent stay as they are.
- **Currency.** Amounts are per currency. Never add across currencies.
- **Do not disturb.** Before sending by text or email, read the contact's settings with `nirvani_contact_get` and do not send on a channel that is off.
- **Documents.** Both document send tools email a document for review and signature and cannot be recalled. Confirm the document and the recipients.
- **Products.** A new product has no price until `nirvani_price_create` adds one. A coupon takes a percentage or a fixed amount off, never both.
- **Changing or removing a price or a product is for a workspace admin only.** `nirvani_price_update` changes a price's name or amount: the old amount is overwritten, the new one applies to what is sold from now on, and currency, type and billing cycle stay. Whether subscriptions already running move to it is decided by the workspace's payment setup. `nirvani_price_delete` and `nirvani_product_delete` are permanent, and checkouts, funnels and invoices that offer the price or product lose it. To take a product out of the store and keep it, use `nirvani_product_update`. All three are destructive: name the exact price or product and confirm.
- **Fulfilling an order.** `nirvani_order_fulfillment_create` marks items of an order as fulfilled, with the carrier and tracking number when there is one. It is destructive: no tool takes a fulfilment back. The customer is not notified by it; telling them is a separate, confirmed `nirvani_message_send`. Price ids and quantities come from `nirvani_order_get`. It is a single attempt: check `nirvani_order_fulfillments_list` before trying again.
- **Subscriptions are read only.** `nirvani_subscription_report` sums what subscriptions bill per cycle, per currency. It does not know how long a cycle is, so do not call it a monthly figure unless every subscription bills monthly. No tool cancels a subscription or issues a refund. See nirvani-reports.
- **Automations.** The invoice chaser and won deal invoicing can send invoices without a person in the loop once a workspace admin switches them on. The chaser covers invoices that are already overdue when it is switched on. See nirvani-automations.
- **Areas.** Payments and invoices need the workspace to allow them on its connection. When a tool says the area is not granted, say so and carry on.

## Worked examples

**"Draft an invoice for Lakeside Dental for the onboarding package, due in 14 days, and show it to me before it goes out."**
1. `nirvani_contacts_search` for the contact; `nirvani_products_list` and `nirvani_product_get` for the onboarding package price.
2. Show the plan: one line at the product's price, due date 14 days out. Get the yes.
3. `nirvani_invoice_create`, then `nirvani_invoice_get`. Show the DRAFT with its total.
4. Stop. Send only when the user says to send it: confirm recipient, total and channel, then `nirvani_invoice_send`.

**"Mark invoice 1042 paid, they gave us a check."**
1. `nirvani_invoices_list` to find the invoice; `nirvani_invoice_get` for the amount due.
2. Confirm: "Record a payment by paper check for the full amount due on invoice 1042? Nobody is charged." Ask for the check number if they have it.
3. `nirvani_invoice_record_payment` with invoiceId, method `cheque` and checkNumber. If the answer is unconfirmed, read the invoice again before retrying.

**"Bill Harbor Physio 400 every month starting on the 1st."**
1. Find the contact. Show the plan: one line of 400, monthly, first invoice on the 1st, no end date.
2. After the yes: `nirvani_invoice_schedule_create`. It is a draft and sends nothing.
3. Ask separately: "Start it? From the 1st Harbor Physio is sent an invoice every month until it is cancelled." Only after that yes: `nirvani_invoice_schedule_start`.

For a guided invoice use the invoice command; for a quote that becomes an invoice and then a recorded payment, one stage per yes, use the quote-to-cash command; for what is owed and overdue use the cash command.
