---
name: esve-journal-entries
description: Prepare, review, post and reverse manual journal entries in Esve's ledger, including accruals, prepaid expenses, depreciation, owner draws and contributions, loan payments, reclassifications and corrections. Use when the owner or their accountant says "journal entry", "adjusting entry", "accrue", "reclass", "book depreciation", "record the loan payment", "fix this entry", "reverse that entry", or when month end close finds an adjustment to make.
---

# Journal entries

Manual entries are the most powerful and the most dangerous tool in the books. This skill prepares each one fully, shows the reasoning, and posts only what the owner approved, exactly as shown.

Read first: `references/ground-rules.md`, `references/books-of-record.md`. If the books live in another ledger, prepare the entry as a table for the accountant and post nothing in Esve.

## When a journal entry is the wrong tool

Use the purpose built path whenever one exists, because it keeps the subledger and the ledger in step:

| Need | Use instead |
|---|---|
| A sale or customer payment | `esve-invoicing` |
| A vendor bill or its payment | `esve-bills-and-payables` |
| An everyday expense | `esve-receipt-capture` |
| Cancelling an invoice | void or credit note in `esve-invoicing` |

Never post a manual entry to Accounts Receivable or Accounts Payable to "fix" a customer or vendor balance without saying that it will make the aging and the ledger disagree, and getting a clear yes.

## Step 1. Understand the adjustment

Get, or work out from the books:

- What happened, in one sentence.
- The date it belongs to (period end for accruals and depreciation).
- The amount and how it was calculated.
- Whether it should reverse next period (accruals usually do).

If the owner cannot explain an entry their accountant asked for, prepare it as requested and label it "per accountant instruction".

## Step 2. Build the entry

1. Map account names to ids with `list_accounts`. If an account is missing, name it and ask the owner to add it in Esve. Do not substitute a similar account quietly.
2. Use the templates in `references/entry-templates.md`.
3. Check: debits equal credits; every line has an account; the date is in an open period (ask if the period was already closed or filed); amounts are positive.
4. Write a memo that will make sense in a year: what, why, period, and source ("Accrue Nov accounting fees, est. from engagement letter; reverses Dec 1").

## Step 3. Show and explain

Use the proposed journal entry table from `references/output-formats.md`, then:

- **Why**: one sentence.
- **Effect**: which report lines move and by how much ("Net income for November drops by CAD 1,500; liabilities rise by CAD 1,500").
- **Support**: the calculation or document behind the amount.
- **Reverses?**: yes on date, or no.

Ask: "Post this entry dated Nov 30?" A change to any line means showing it again.

## Step 4. Post and confirm

On yes: `create_journal_entry`. Then `list_gl_entries` for that date and source manual, find the entry, confirm lines and totals, and give its entry number.

For an entry that reverses: the connector does not schedule reversals. Offer to post the reversing entry now, dated the first day of the next period, as a second approval. Say clearly which is which.

## Step 5. Corrections

To undo a posted entry: find it (`list_gl_entries`), show it, and on yes call `void_gl_entry`. That posts a reversing entry and keeps the original for the audit trail. Then post the corrected entry as a new one.

- A void in a closed or filed period changes reported numbers. Say so and suggest correcting in the current period instead, unless the accountant says otherwise.
- Never edit history by voiding and reposting many entries to tidy up. Each void is its own approval.

## Batches

At month end, several adjustments are common. Prepare all of them, show them in one batch with a combined effect on net income, and ask once. Post in order and read each back.

## Do not

- Do not post plug entries to make something balance.
- Do not post to system accounts (receivables, payables, tax accounts, opening balance equity) without stating the consequence.
- Do not decide accounting policy. Depreciation method, capitalisation threshold and revenue recognition come from the owner or their accountant.
