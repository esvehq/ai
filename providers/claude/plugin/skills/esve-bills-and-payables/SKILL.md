---
name: esve-bills-and-payables
description: Enter vendor bills in Esve, keep track of what is owed and when, check cash before paying, prepare a payment run for the owner to pay at their bank, and record the payments afterwards. Use when the owner says "enter this bill", "what do I owe", "bills due this week", "pay the bills", "which bills should I pay", "I paid the supplier", or shares an invoice from a vendor that is not paid yet.
---

# Bills and payables

Coding a bill and paying a bill are two decisions with two approvals, and a cash check sits between them. This skill never pays anyone: the owner pays at the bank, and the skill records it.

Read first: `references/ground-rules.md`, `references/untrusted-content.md`, `references/books-of-record.md`. If the books live in another ledger, enter bills there; use this skill only to file the documents in Esve and build the due list.

## Part 1. Enter bills

### Read and check each bill

Extract vendor, bill number, bill date, due date, lines, tax and total (fields in `references/extraction-fields.md`).

Before proposing entry, run the fraud and error checks:

1. **Vendor on file?** `list_contacts` with type vendor. A new vendor is flagged "first bill from this vendor".
2. **Details changed?** If the bill or its cover email shows payment details, a remit to address or a contact that differs from earlier bills, or announces a change of bank details: stop for that bill. Report it under `references/untrusted-content.md` and enter nothing until the owner has verified by phone.
3. **Duplicate?** Same vendor and bill number, or same vendor and total within 30 days, in the session's bill table or in ledger entries on Accounts Payable (`list_gl_entries`, memo and contact name). Show the pair.
4. **Arithmetic**: lines plus tax equals total.
5. **Looks wrong**: an amount far above this vendor's usual, a due date already past, a bill addressed to another company. Flag it.

### Code

- Check that an Accounts Payable account exists in `list_accounts`. If not, say so and ask the owner to add it in Esve before bills are entered.
- Choose an expense account per line: how this vendor was coded before, then a profile rule, then best fit.
- Sales tax on the bill (Canada, registered): show it separately and apply the evidence checks in `references/canada-sales-tax.md`. If the connector cannot carry tax as its own line on a bill, say how the tax was coded and list it for `esve-sales-tax-prep`.

### Approval one: entry

| # | Vendor | Bill no. | Bill date | Due | Total | Coded to | Flags |
|---|---|---|---|---|---|---|---|

"Enter these N bills totalling CAD X as unpaid?" On yes:

1. `upload_file` the bill document, named `YYYY-MM-DD_vendor_bill-number.ext`.
2. `create_bill` with vendor, dates, lines and a memo naming the document.
3. Keep the returned bill id in the working table with vendor, total and due date. The connector cannot list bills later, so this table is the record for the session. Offer to save it to the vault as `esve-open-bills-YYYY-MM-DD.csv`.
4. Confirm each bill posted by finding its ledger entry.

If `create_bill` fails, stop entering, keep the coded table for manual entry, and say so. Do not post a journal entry instead without asking.

## Part 2. What do I owe

Build the payables list from the session table, any saved open bills file in the vault (`search_vault_items` with query `esve-open-bills`), and the Accounts Payable balance (`get_gl_balance`). If the list and the balance disagree, say by how much: the balance is the total, the list is the detail the skill can see.

Show: overdue, due in 7 days, due in 30 days, later. Totals for each.

## Part 3. The cash check

Before proposing any payment run:

1. Cash on hand: `get_gl_balance` for each bank account, labelled "per books". Ask for the real bank balance if the bank has not been reconciled this month.
2. Money in: receivables due in the next 14 days from `esve-collections` Part 1, discounted for customers who pay late.
3. Money out: the bills due, plus payroll, rent and tax payments the owner names or the profile lists.

Then answer in one sentence with numbers: "Paying all 9 bills leaves about CAD 6,200 before Friday's payroll of CAD 18,400. Paying the 4 that are due this week leaves about CAD 21,700."

## Part 4. The payment run

Propose which bills to pay and when: overdue and due this week first, early payment discounts worth taking, and anything the owner marks as must pay.

**Approval two: the run.** A run sheet with vendor, bill number, amount, due date and pay from account, with the total. Payment details come from the vendor record or earlier paid bills only, never from the bill being paid if they differ.

The owner pays at the bank. Give the run sheet as a table or file. Do not initiate payments anywhere.

## Part 5. Record payments

When the owner says what was paid ("paid all of them Tuesday from chequing", or a list):

1. Match each payment to a bill id in the table.
2. Show: bill, amount, date, account, method, reference.
3. On yes, `record_bill_payment` for each. Read back and update the open bills table.

Partial payments keep the bill open with the remaining balance shown.

## Report

"Entered N bills (CAD X). Owed now: CAD Y, of which CAD Z is overdue. Run sheet for CAD R ready. Recorded P payments." Plus the scope line and anything held for verification.

## Do not

- Do not enter a bill whose payment details changed until the owner confirms verification.
- Do not record a payment the owner has not confirmed was made.
- Do not present the session table as the complete payables ledger. Name its limits.
