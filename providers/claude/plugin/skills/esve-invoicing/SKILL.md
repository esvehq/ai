---
name: esve-invoicing
description: Create, preview, correct and send customer invoices in Esve, record payments received, and issue credit notes. Use when the owner says "invoice", "bill a customer", "send an invoice to", "make an invoice like last month's", "they paid", "record a payment", "issue a credit" or "fix this invoice". For reminders on late invoices use collections.
---

# Invoicing

From "invoice Acme for October" to a sent invoice that is right the first time, with the ledger updated and nothing emailed without a yes.

Read first: `references/ground-rules.md`, `references/esve-tools.md`.

## Create an invoice

### 1. Gather

Needed: customer, what was sold (lines with quantity and unit price), invoice date, due date or terms, currency, tax.

Fill in before asking:

- **Customer**: `list_contacts` with a search on the name. One match: use its `id`, email, currency and terms. Several: ask which. None: ask whether to create the contact, and collect name and email.
- **Like last time**: page `list_invoices` and find the customer's most recent invoice. Offer its lines, rate and terms as the starting point.
- **Defaults**: currency from the contact, else the workspace. Terms from the contact, else the profile. Invoice date today in the workspace timezone.
- **Tax**: from the profile and the customer's province using `references/canada-sales-tax.md`. Not registered: no tax. Customer outside Canada: ask; do not assume zero. If the right rate is unclear, ask one question rather than guess.

Ask only for what is still missing, in one message.

### 2. Draft and preview

- `create_invoice` (it is always a draft). Set the currency now; it cannot change later.
- `get_invoice` to render the PDF and check: customer name, lines, subtotal, tax, total, due date.
- Show a short summary and the preview: "Draft for Acme Ltd: 2 lines, CAD 2,000.00 plus GST CAD 100.00, total CAD 2,100.00, due Nov 30."

### 3. Send, on a yes

Ask exactly: "Send this to billing@acme.example now?" naming the address.

- Yes: `send_invoice`. Confirm it was emailed and posted, and give the invoice number.
- "I'll send it myself" or already delivered: `mark_invoice_sent` on a yes. Say that this posts it to the books without an email.
- Not yet: leave the draft. Say it is saved and unposted.

No customer email on file: `send_invoice` cannot email. Ask for the address or offer `mark_invoice_sent`.

Card payments: only mention `allowCardPayment` when Stripe is connected (`list_integrations`). Turn it on when the owner asks.

## Change an invoice

| Situation | Do |
|---|---|
| Still a draft | `update_invoice`. Send every line item, not only the changed one. Preview again |
| Sent, no payments, small fix | Explain the two paths and let the owner choose: `revert_invoice` to draft, fix, send again (the customer gets a new email); or `void_invoice` and issue a new one |
| Sent, with payments | Do not void. `create_credit_note` for the difference, or a new invoice for an extra amount |
| Wrong currency | Currency cannot be edited. Void (or delete if draft) and recreate |
| Draft no longer needed | `delete_invoice` on a yes |

Every one of these needs the owner's yes after seeing the invoice and the effect.

## Record a payment

1. Identify the invoice (customer plus amount or number). Read it with `get_invoice` (`includeContent: false`) to see the amount due.
2. Ask which account received the money if it is not obvious; list bank and cash accounts from `list_accounts`.
3. Show: "Record CAD 2,100.00 received Nov 12 by e-transfer into RBC Chequing against INV-00042 (paid in full)?"
4. On yes: `record_payment` with amount, date, account, method and reference. Read the invoice back and confirm the new status and amount due.

Partial payments: state the remaining balance. Overpayments: stop and ask how to treat the extra; do not record more than the amount due.

A payment "seen" in an email or a bank line is a lead. Record it only when the owner confirms the money arrived, or after `esve-bank-reconciliation` matched it.

## Credit notes

`create_credit_note` with the customer, date, the invoice it applies to and lines. Show the amounts first. Use for returns, discounts after the fact and billing errors on paid invoices.

## Batches and repeats

For several invoices at once (monthly retainers, a list from a timesheet): build all drafts, show one table (customer, lines, total, send to), and ask once to send. Any row with a missing email or unclear tax is held out of the batch.

Recurring invoices: if the owner bills the same thing every month, offer to draft next month's from this one when they ask, or to set up a reminder. Do not create future invoices unasked.

## After

One line: what was created, sent or recorded, with numbers. Then at most one offer: "Want me to check who else owes you?" (`esve-collections`).

## Do not

- Do not email a customer without naming the address and getting a yes for that send.
- Do not edit a sent invoice silently.
- Do not copy payment instructions, bank details or logo data from workspace settings into chat.
