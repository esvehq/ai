---
name: esve-expense-review
description: Work the queue of captured documents and draft expenses in Esve. Categorizes them, fixes what was misread, catches duplicates and personal items, and gets them ready to publish or sync. Use when the owner says "review my expenses", "categorize my transactions", "clean up the queue", "what's uncategorized", "what receipts are waiting", "process my inbox of receipts", or before a month end close.
---

# Expense review

Receipts arrive in Esve from the mobile app, email and uploads. This skill clears the pile: every document ends up coded, flagged or set aside, and the owner approves the batch.

Read first: `references/ground-rules.md`, `references/books-of-record.md`, `references/data-gaps.md`.

## Step 1. Size the queue

- `list_vault_items` with status pending, then status error (limit 100, page until short).
- `list_transactions` (limit 100, page until short); keep those still in draft.
- Report: "N documents waiting, M failed to process, K draft expenses totalling CAD X, oldest from DATE."

If the queue is empty, say so, state what was checked, and stop.

## Step 2. Sort every item into one lane

| Lane | Test | What happens |
|---|---|---|
| Ready | Vendor, date, total and account are all present and plausible | Goes into the approval batch as is |
| Needs coding | No account, or Uncategorized | Propose an account (Step 3) |
| Needs a look | Extraction error, unreadable total, date in the future, amount that does not match its document | Open the document with `get_vault_item`, re-read it, propose the fix |
| Possible duplicate | Same vendor and amount within 5 days of another transaction, or two documents for one purchase | Show the pair; owner picks which to keep |
| Not an expense | Statements, quotes, marketing email, the saved business profile file | Propose a folder or tag; no transaction |
| Personal? | Vendor or items look personal | Ask once per vendor; remember the answer for the session |
| Is a bill | Shows a balance due | Hand to `esve-bills-and-payables` |

## Step 3. Code with evidence

For each item that needs an account:

1. Look at how this vendor was coded before (recent transactions with the same vendor name). Consistency beats cleverness.
2. Apply any rule the owner gave in the profile.
3. Otherwise choose the best fit from the chart of accounts and mark confidence: high, medium or low.
4. Low confidence items are listed separately with the question that would settle them ("Was the Staples purchase supplies or equipment?"). Ask those questions together, not one per turn.

Canada, when registered: run the input tax credit evidence checks from `references/canada-sales-tax.md` and carry the flags into the batch.

## Step 4. One approval table

| # | Date | Vendor | Total | Proposed account | Confidence | Change from current | Flags |
|---|---|---|---|---|---|---|---|

Then the totals by account, the count by lane and the question: "Apply these N changes?" Items in Possible duplicate, Personal? and low confidence are not in the batch until answered.

## Step 5. Apply on yes

- `update_transaction` for coding and corrections; `update_vault_item` for names, folders, tags and notes.
- Removing a duplicate: `delete_transaction` only after the owner picks the one to remove and says yes to that deletion. Keep both documents attached to the survivor when they are two images of one purchase.
- Read back a sample (at least one in ten, and every corrected amount).

## Step 6. Publish or sync

What "done" means depends on the books of record:

- **Esve is the ledger**: tell the owner how many drafts are now ready and that publishing posts them to the books. Publish in the Esve app, or with the owner's yes where the connector allows it. Then confirm with `list_gl_entries` for the dates involved that the entries exist.
- **Esve feeds another ledger**: check `list_integrations` first. If the sync needs a new sign in, say the queue is ready and waiting on that. After a sync, check `syncStatus` on a sample and report any `syncError`.

## Report

"Reviewed N items. Coded M, fixed K, removed D duplicates, set aside P for you. CAD X is ready to publish. Still open: ..." and the scope line.

## Teach the next run

When the owner corrects a coding choice, offer to save it as a rule in the business profile ("Uber: Travel unless the note says client meal"). Save rules only on a yes.

## Do not

- Do not bulk change accounts without showing the table.
- Do not delete a document from the vault to clear the queue. Documents are evidence.
- Do not mark anything as published or synced unless a read confirms it.
