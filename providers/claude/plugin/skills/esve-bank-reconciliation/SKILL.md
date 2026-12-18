---
name: esve-bank-reconciliation
description: Reconcile a bank or credit card account in Esve against its statement. Imports the statement, runs the match, explains every difference and lists outstanding items. Use when the owner says "reconcile", "bank rec", "match my bank", "import my bank statement", "why doesn't my bank balance match", "reconcile my credit card", or as part of month end close.
---

# Bank reconciliation

The goal is one sentence the owner can trust: "Your books agree with the bank at CAD X as of the statement date, and here is everything still in transit."

Read first: `references/ground-rules.md`, `references/books-of-record.md`, `references/data-gaps.md`. If the books live in another ledger, reconcile there and stop.

## Step 1. Set the target

Ask for, or confirm:

1. Which account (`list_accounts`, bank and credit card types). One account per run.
2. The statement end date and the statement ending balance, read from the statement itself.
3. The statement file: CSV, OFX or QFX export from the bank. PDF statements cannot be imported; ask for an export, or for the owner to read out the lines that matter.

Check the starting point: the statement's opening balance should equal the ending balance of the last reconciliation. If the owner does not know, compare the opening balance with the books balance at that date (`get_trial_balance` as of the day before the statement starts). A gap here means an earlier period is off: say so before going on.

## Step 2. Import the statement (needs a yes)

1. Read the file. Identify the format and, for CSV, the columns. See `references/statement-formats.md`.
2. Show what will be imported: account, date range, number of lines, total money in, total money out, and the first three rows as parsed.
3. Check for overlap: if these dates were imported before, importing again may duplicate lines. Ask before continuing.
4. On yes: `import_bank_statement` with the account id, the file content and format, and `columnMapping` for CSV (zero based positions, as strings).

Card accounts: charges are money out and payments are money in. Confirm the sign convention on the first rows before importing.

## Step 3. Run the reconciliation (needs a yes)

`reconcile_bank_account` with the account, statement date and statement ending balance. It returns a reconciliation id, matched count, unmatched bank lines, unmatched book entries and the difference.

Report those five numbers plainly. A difference of zero with nothing unmatched is done: go to Step 6.

## Step 4. Explain what is unmatched

The connector reports counts. To explain them, compare the two sides yourself:

- **Bank side**: the statement lines from the file you imported.
- **Book side**: `list_gl_entries` for the statement period (split the range if a window returns 200), keeping lines on this bank account.

Match in passes and remove matches as you go:

1. Exact amount and date within 3 days.
2. Exact amount, date within 10 days (cheques, transfers, card settlements).
3. One bank line equal to several book entries (a deposit of several customer payments, a card processor payout net of fees).
4. One book entry equal to several bank lines (a bill paid in instalments).

Classify whatever is left:

| Left over | Usually is | Fix |
|---|---|---|
| On the bank, not in the books | Bank fees, interest, card processor fees, a subscription, a customer payment not recorded, a loan payment | Record it: expense via `esve-receipt-capture` or `esve-expense-review`, customer payment via `esve-invoicing`, or a journal via `esve-journal-entries` |
| In the books, not on the bank | Outstanding cheque, deposit in transit, payment recorded on the wrong date or account, duplicate entry | Leave if it will clear next period; correct if wrong |
| Amount differs slightly | Processor fee netted from a deposit, foreign exchange, a typo | Record the fee or fix the amount |
| Same line twice | Duplicate import or duplicate entry | Remove one, with approval |

See `references/statement-formats.md` for processor payouts and other traps.

## Step 5. Propose fixes, one batch

List each proposed fix with its amount and the skill that makes it. Nothing is posted from this skill except through those skills' own approvals. After fixes, run Step 3 again and report the new numbers.

Stop when the difference is zero, or when what remains is listed item by item as outstanding. Never close a gap with a plug entry to a suspense or miscellaneous account. A difference that cannot be explained is reported as unexplained, with the amount.

## Step 6. The reconciliation report

```
Account:              RBC Chequing
Statement date:       2026-11-30
Statement balance:    CAD 24,310.55
Book balance:         CAD 23,110.55
Outstanding deposits:   + 0.00
Outstanding payments:   - 1,200.00   (1 item, listed below)
Adjusted bank balance: CAD 23,110.55
Difference:            CAD 0.00
```

Then the outstanding items, the fixes made during the run, and anything unexplained. Offer to save the report to the vault as `esve-bank-rec-<account>-<YYYY-MM>.md` (needs a yes), so month end and year end can find it.

## Do not

- Do not import a statement twice for the same dates without asking.
- Do not force a match on amount alone when two candidates exist; show both.
- Do not report "reconciled" while a difference remains.
