---
name: esve-month-end-close
description: Close a month in Esve step by step with the owner approving each gate. Covers capture queue cleared, receivables and payables checked, bank and cards reconciled, adjusting entries posted, sales tax accounts reviewed, statements checked, a plain English summary written and a close packet produced. Use when the owner says "close the month", "month end", "close the books", "do my monthly bookkeeping", "close November", "are we ready to close", or "send the close packet to my accountant".
---

# Month end close

A close is a sequence, and the order is the product. Each step has a finish line, and the owner signs off before numbers are reported as final.

Read first: `references/ground-rules.md`, `references/books-of-record.md`, `references/data-gaps.md`, `references/output-formats.md`.

**If the books live in another ledger**, the close happens there. Run only Steps 1, 2 and 9 here (cutoff, capture queue, packet of documents) and say that the financial close belongs to that ledger.

## Step 0. Agree on the month

Default to the last full calendar month. Confirm the month, the fiscal year it sits in, and whether this is a first pass or a re-run. If the month was already closed and sent to the accountant, ask before changing anything dated in it.

Keep a running close log from here on: each step, its status and its numbers. `references/close-checklist.md` has the checklist.

## Step 1. Cutoff

Find anything dated in the wrong month:

- Invoices dated in the month but still draft (work done, not billed).
- Invoices sent in the first days of the next month for work in this month.
- Expense documents dated in the month that arrived after it.

List them. The owner decides what belongs to the month.

## Step 2. Clear the capture queue

Run `esve-expense-review` for documents and draft expenses dated up to month end. Finish line: nothing pending or in error for the month, or each leftover listed with a reason.

## Step 3. Receivables

Run `esve-collections` Part 1 as of month end. Then:

- Compare the aging total with the Accounts Receivable balance on the month end trial balance. Explain any gap above 1.00.
- List invoices over 90 days and ask whether any should be written off or credited. Decisions go to `esve-invoicing` or `esve-journal-entries`.

## Step 4. Payables

Run `esve-bills-and-payables` Part 2 as of month end. Ask: "Any bills for this month that have not arrived yet?" Those become accruals in Step 6. Compare the list with the Accounts Payable balance and state any gap.

## Step 5. Bank and cards

Run `esve-bank-reconciliation` for every bank and credit card account, to the statement date nearest month end. Finish line: each account reconciled with outstanding items listed, or the unexplained difference stated.

Do not go past this step with an account unreconciled unless the owner says "skip for now". Record the skip in the log and on the packet.

## Step 6. Adjusting entries

Propose, with amounts and support, only those that apply (templates in `references/entry-templates.md`):

- Accruals for bills not yet received (from Step 4).
- Prepaid expenses to spread.
- Depreciation, if booked monthly.
- Loan interest and principal split.
- Payment processor fees and bank charges found in Step 5.
- Reclassifications found in Steps 2 to 5.
- Reversal of last month's accruals, if not already reversed.

Show them as one batch with the combined effect on net income. Post through `esve-journal-entries` on a yes.

## Step 7. Sales tax accounts

If registered: read the tax collected and input tax credit balances at month end and the activity for the month. Check that taxed invoices produced tax collected and that expenses with tax produced credits. If a filing period ended this month, offer `esve-sales-tax-prep`. Do not prepare a return here.

## Step 8. Review the statements

1. `get_trial_balance` at month end: balanced.
2. `get_profit_loss` for the month and for the prior month; `get_balance_sheet` at month end.
3. Run the review tests in `references/close-checklist.md`: uncategorized accounts empty, no negative assets, revenue and expense lines within a sensible range of last month, balance sheet accounts with support.
4. For each line that moved by more than 25% and more than a small amount (default 250), find the reason in the ledger entries and write one sentence.

## Step 9. Sign off gate

Present the close summary and stop:

```
Close for November 2026 (books: Esve)
Capture queue:        cleared / N left
Receivables:          CAD X, agrees to ledger / gap CAD Y
Payables:             CAD X, agrees to ledger / gap CAD Y
Bank and cards:       N of N reconciled
Adjusting entries:    N posted, net effect CAD X
Sales tax position:   about CAD X owing / refundable
Net income:           CAD X (October: CAD Y)
Open items:           list
```

Ask: "Ready for me to write the summary and build the close packet?" Nothing is described as final before this yes.

## Step 10. Summary and packet

Write the plain English summary: 150 to 250 words, headline first ("November came in at CAD 12,400 net, up 6% from October"), then revenue, main costs, cash, what changed and why, and one to three things to watch. Define any term that is not plain English.

Build the packet in the format from `references/close-packet-format.md`. Save a copy to the vault on a yes.

Sending the packet to an accountant or anyone else is a separate decision: draft the message, show it with the recipient, and wait.

## Step 11. Lock in

Esve has no period lock in the connector. Tell the owner that entries dated in the closed month can still be changed, record the close date in the log, and offer to add "Closed through YYYY-MM on DATE" to the business profile so later runs warn before touching the period.

## After

One line: closed, with net income and open items. One offer, the most relevant: `esve-cash-flow-forecast` on the fresh numbers, `esve-sales-tax-prep` if a period ended, or `esve-collections` if receivables grew.

## Do not

- Do not fix a flagged item without approval. Show the gap, recommend, wait.
- Do not restate a number after sign off without saying it changed and why.
- Do not close around an unexplained difference by posting to a suspense account.
