<!-- Synced from shared/output-formats.md by scripts/sync.mjs. Edit the file in shared/, not this copy. -->

# Output formats

How skills present results, so everything from these skills looks like one product.

## In chat

- Lead with the answer in one sentence that carries the key number and its as of date.
- Then one table, if the result is tabular. Amount columns are right aligned with the currency code in the header, not repeated in every cell.
- Then at most three items that need the owner, each with the action and the amount.
- End with the scope line (see `ground-rules.md`, rule 6) and at most one offer of a next step.
- No walls of text. Details live in the file or page, not the message.

## Tables used across skills

**Receivables aging**

| Customer | Invoice | Issued | Due | Days late | Amount due | Last reminder |
|---|---|---|---|---|---|---|

Buckets: current, 1 to 30, 31 to 60, 61 to 90, over 90 days. Total each bucket.

**Proposed journal entry**

| Date | Account | Debit | Credit | Memo |
|---|---|---|---|---|

Always show totals and a one line reason. Debits equal credits or the entry is not shown.

**Approval batch**

| # | What | Who or which account | Amount | Effect |
|---|---|---|---|---|

Followed by the count, the total and the question. One yes covers the batch as shown.

**Exceptions**

| Item | Problem | What I recommend | Needs you? |
|---|---|---|---|

## Files and pages

When the app can create files or pages, produce the packet in the format the owner prefers (profile line `Preferences`), and otherwise:

- **Workbooks** (.xlsx): one sheet per schedule, a first sheet named Summary, amounts as numbers, formulas for totals, no merged cells.
- **One page summaries** (PDF or a page): business name, period, books of record, key figures, a short narrative, open items.
- **Worksheets for accountants** (.csv or .xlsx): one row per source transaction, with the ledger entry number, date, account, amount, tax and document reference.

File names: `esve-<what>-<period>.<ext>`, for example `esve-close-packet-2026-11.xlsx`, `esve-gst-worksheet-2026-Q3.xlsx`, `esve-year-end-2026.zip`.

If the app cannot create files, give the same content as tables in chat and say that a file was not produced.

Every packet, worksheet and report carries: the period, the as of date and time, the books of record, what could not be checked, and the line "Prepared with Esve and an AI assistant for review. Not tax, legal or audit advice."

## Tone

Plain words. An owner should be able to read any output aloud to a partner. Define a term the first time it appears ("accrual: an expense you owe but have not been billed for yet"). No jargon in headlines.
