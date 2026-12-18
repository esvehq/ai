---
name: esve-books-health-check
description: A read only check up on the books in Esve that says what is fine, what needs attention and what to do first. Use when the owner asks "how are my books", "are my books clean", "what needs my attention", "am I ready for month end", "give me the big picture", "anything unusual", or asks for a weekly books check. Changes nothing.
---

# Books health check

A ten minute review that a careful bookkeeper would do before touching anything. Read only: this skill never writes.

Read `references/books-of-record.md` and `references/data-gaps.md` before starting. If Esve feeds another ledger, say so at the top and run only the checks marked (both).

## The checks

Run all that apply, in order. For each, record a status: good, attention or problem, with the count and the amount.

1. **Connection and sync (both).** `list_integrations`. Anything connected that needs a new sign in is a problem: synced data is stale until fixed.

2. **Ledger balances.** `get_trial_balance` as of today. `isBalanced` must be true. A trial balance that does not balance is a problem and goes to the top of the report.

3. **Accounts that should not carry balances.**
   - Uncategorized Income, Uncategorized Expense, Uncategorized Asset: any balance is attention.
   - Opening Balance Equity: a balance long after setup is attention.
   - Undeposited Funds: a balance older than a few days, or a negative balance, is attention.
   - Any asset account with a credit balance or liability account with a debit balance (other than tax accounts in a refund position) is attention.

4. **Receivables.** Page through `list_invoices` with no status filter. Build aging as described in `references/esve-tools.md`. Report total owed, total overdue, the oldest invoice and any customer over 60 days. Compare the total owed with the Accounts Receivable balance from the trial balance; a gap above 1.00 is attention (payments recorded outside invoices, or manual journals to receivables).

5. **Draft invoices (both).** Drafts older than 7 days: work done and not billed, or abandoned drafts. Attention, with the total.

6. **Capture queue (both).** `list_vault_items` with status pending and with status error; `list_transactions` and count drafts. Documents waiting, documents that failed and expenses not yet published are attention, with counts and the oldest date.

7. **Receipts on file.** For expense transactions in the last 60 days above the profile's receipt threshold (default 25), count those with no linked vault item. Attention, with the count and total.

8. **Sales tax accounts.** If the profile says registered: read the balances of the tax collected and input tax credit accounts. A tax collected balance of zero in a business that issued taxed invoices this period is a problem. Report the net position as "about CAD X owing" or "about CAD X refundable", labelled as an estimate until `esve-sales-tax-prep` is run.

9. **Bank and cards.** For each bank and card account, `get_gl_balance`. Ask the owner for the current statement or online balance only if they want the comparison now; otherwise note "not compared with the bank" in scope and offer `esve-bank-reconciliation`.

10. **Period activity.** `get_profit_loss` for the current month to date and for the prior full month. Flag any expense line that more than doubled or any revenue line that fell by more than half, as a question, not a conclusion.

11. **Duplicates.** Within the last 60 days, look for two expense transactions or two ledger entries with the same amount and the same vendor or memo within 5 days. List pairs as "possible duplicate, check". Say what window was scanned.

## The report

Follow `references/output-formats.md`.

1. One sentence verdict: "Your books are in good shape with 3 things to fix", or "2 problems need attention before anything else".
2. A status table:

| Area | Status | What I found | Fix with |
|---|---|---|---|

3. The top three actions, most valuable first, each with the skill that does it.
4. The scope line: period covered, pages read, and what was not checked.

Rank problems first, then attention items by amount. Keep good news to one line.

## After

Offer the single most useful next step, by name. Never start it without a yes:

- queue items waiting: "Want me to work the receipt queue?" (`esve-expense-review`)
- overdue receivables: "Want reminder drafts for the late ones?" (`esve-collections`)
- bank not compared: "Want to reconcile the bank?" (`esve-bank-reconciliation`)
- month just ended: "Want to start the close?" (`esve-month-end-close`)
