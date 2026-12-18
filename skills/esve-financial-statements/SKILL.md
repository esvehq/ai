---
name: esve-financial-statements
description: Produce and explain financial statements from Esve, including profit and loss, balance sheet and trial balance for any period, with comparisons, the reasons behind changes and a plain English summary. Use when the owner asks "how did we do last month", "show me my P&L", "balance sheet", "trial balance", "why did profit drop", "compare this quarter to last", "what are my biggest expenses", "management report" or "numbers for my bank or investors".
---

# Financial statements

Numbers first, then what they mean. Every figure comes straight from Esve reports and can be traced to ledger entries. Read only.

Read first: `references/books-of-record.md`, `references/data-gaps.md`, `references/output-formats.md`. If the books live in another ledger, say that Esve's reports may be partial and ask whether to continue.

## Step 1. Pin down the ask

Work out, and state back in one line before pulling data:

- **Which statement**: profit and loss, balance sheet, trial balance, or the full set.
- **Period**: a month, quarter, year to date or custom range. Default to the last full month. Use the fiscal year from the profile for "this year".
- **Compared with**: the prior period of the same length by default; the same period last year when asked or when the business is seasonal.
- **For whom**: the owner (plain English), an accountant (full detail), or a lender or investor (formal, with the status of the books stated).

## Step 2. Pull

- Profit and loss: `get_profit_loss` for the period, and again for the comparison period. The report has no built in comparison.
- Balance sheet: `get_balance_sheet` as of the period end, and as of the comparison date.
- Trial balance: `get_trial_balance` as of the period end. Check `isBalanced`.
- Chart of accounts: `list_accounts` for types and numbers, so lines can be grouped (revenue, cost of sales if used, operating expenses, other income and expense).

Before presenting, run three quick tests and report a failure at the top, not in a footnote:

1. Trial balance is balanced.
2. Balance sheet totals agree (assets equal liabilities plus equity).
3. Uncategorized accounts are empty for the period. If not, say the statements include CAD X of uncategorized items.

State whether the period has been closed (`esve-month-end-close` log or profile line). Statements for an open period are labelled "preliminary".

## Step 3. Present

**Profit and loss**: account, this period, comparison, change, change %. Group and subtotal: revenue, cost of sales and gross profit if the chart has cost of sales accounts, operating expenses, net income. Sort expenses by size.

**Balance sheet**: assets, liabilities and equity with the comparison column. The report gives equity as a total; show it that way and do not invent a breakdown.

**Trial balance**: account number, account, debit, credit, totals.

Lead with one sentence: "November: revenue CAD 48,200, expenses CAD 35,800, net income CAD 12,400, up CAD 700 on October."

## Step 4. Explain the changes

For each line that moved by more than 25% and more than a small amount (default 250), or any line the owner asks about:

1. Pull the ledger entries behind it: `list_gl_entries` for the period, filtered to the account, for both periods.
2. Find the cause: a new vendor or customer, one large item, timing (a bill landing in a different month), a recurring cost missing, a reclassification.
3. Write one sentence with the amounts. "Software rose CAD 1,180 because the annual design tool subscription (CAD 1,140) was billed in November."

If the cause is not visible in the entries, say "cause not clear from the ledger" rather than guess.

## Step 5. A few ratios, only when useful

Offer these when the audience is the owner or a lender, with the formula in words:

- Gross margin and net margin.
- Operating expenses as a share of revenue.
- Current ratio (current assets over current liabilities), if the chart separates current items.
- Days sales outstanding from receivables and revenue.
- Cash runway: cash divided by average monthly net outflow, only when the business is spending more than it earns.

Skip any ratio the chart of accounts cannot support. Never benchmark against an industry without a source.

## Step 6. Package

For a management report or an outside reader, build the pack per `references/output-formats.md`: summary, statements, variance notes, and a statement of basis ("Prepared from the books in Esve as of DATE. Unaudited. Period closed on DATE or preliminary."). Sending it to anyone is the owner's call: draft the message, show the recipient, wait.

## Do not

- Do not adjust, round to hide, or reclassify anything to improve how the statements look.
- Do not call statements final for an open period.
- Do not present Esve reports as the full books when another ledger is the books of record.
- Do not give an opinion on whether the business qualifies for a loan or what it is worth.
