---
description: Close the month in your Nirvani workspace on one page, with revenue collected and refunds, recurring revenue with new, cancelled and past-due subscriptions, what is overdue, and up to five next steps. Reads only.
argument-hint: "[days back, default 30]"
---

# Month close

One page that closes the month for the account owner. Arguments, if any: $ARGUMENTS

The argument may give how many days back the close covers, such as 30 or 31. With none, use 30. This command only reads: it calls no tool the README marks Write, and it changes and sends nothing.

Load the nirvani-reports skill for what each number means and its limits.

## Steps

The reads below do not depend on each other after step 1, so call them together where you can.

1. `nirvani_whoami` for the workspace name and timezone.
2. `nirvani_revenue_report` with days, for what was collected per month and by what it was for, less refunds.
3. `nirvani_subscription_report` with days, for the subscriptions per currency: active and what they bill per cycle, new, cancelled and past due.
4. `nirvani_cash_report` with days, for what customers owe now, how overdue it is, and the largest overdue invoices.
5. `nirvani_payment_recovery_status` for the failed payments and past-due subscriptions waiting on a follow-up.

## What to show

Lead with one line: the workspace and the period.

1. Revenue: collected per currency, with refunds shown apart and the net. Then what it was for, largest first.
2. Recurring revenue: per currency, the active subscriptions and what they bill per cycle, the new ones, the cancelled ones and the past-due ones with payer.
3. Refunds: the total per currency as the revenue report gives it.
4. Overdue: the amount owed per currency by how overdue it is, and the largest overdue invoices with contact.
5. Next steps: up to five. Each names a specific record from the reads above and a concrete action, such as the largest overdue invoice and its contact, or the past-due subscription that has waited longest.

## Rules

- Amounts are per currency and never added across currencies.
- The subscription report sums what subscriptions bill per cycle and does not know how long a cycle is. Call it "billed per cycle", not monthly recurring revenue, unless the user confirms every subscription bills monthly.
- A subscription counts as cancelled by the last change on its record, and as new by the day it was created. Say so once.
- Owed and overdue are as of now, not as of the end of the period.
- This command issues no refund and cancels no subscription, and no tool here does either. A next step that needs one is done in the workspace.
- Say what each report did not read when it says so: a cap on payments, invoices or subscriptions is repeated, not hidden.
- When a tool answers that the workspace has not granted access to an area yet (payments and invoices are such areas), write one line in that part saying so, then carry on with the rest.
- Never invent a number. Do not compare with an earlier period unless you read that period too.
- Suggest follow-up commands by name, such as the cash command for the overdue invoices; do not start them.
- Do not paste raw JSON.
