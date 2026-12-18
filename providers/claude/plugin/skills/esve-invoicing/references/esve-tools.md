<!-- Synced from shared/esve-tools.md by scripts/sync.mjs. Edit the file in shared/, not this copy. -->

# Working with the Esve connector

Field notes for the Esve MCP tools. Skills refer to tools by their plain names; the app may show them with a prefix.

## First calls in any session

- `get_workspace_info`: name, country, currency, timezone, tax rates, invoice numbering, connected apps. Use it for locale and defaults. Do not repeat payment instructions or logo data from it back into chat.
- `list_integrations`: which of QuickBooks, Google Drive, OneDrive, Gmail, Outlook and Stripe are connected, and whether one needs a new sign in.
- `list_accounts` (limit 100, page with offset): the full chart of accounts with `id`, `name`, `type`, `classification` (Asset, Liability, Equity, Revenue, Expense), `accountNumber` and `isSystem`. Cache the name to id map for the session.

## Chart of accounts

- `create_account` makes bank style accounts only: checking, savings, credit, cash or other. Revenue, expense and other ledger accounts are added in the Esve app. If a needed account is missing, name it and ask the owner to add it there.
- System accounts to look for by name: Accounts Receivable, GST/HST Collected, GST/HST Input Tax Credits, Opening Balance Equity. Check that Accounts Payable exists before entering bills.

## Invoices

- `create_invoice` always creates a draft. Set `currency` at creation; it cannot be changed later. One `taxRate` applies to the whole invoice. Pass `contactId` when the customer exists.
- `get_invoice` returns the data and a rendered PDF. Use it to preview before sending. Pass `includeContent: false` when only the data is needed.
- `update_invoice` replaces line items: send every line, not just the changed one.
- Use the invoice `id` in tool calls, not the display number.
- `send_invoice` emails the customer and posts to the ledger. `mark_invoice_sent` posts to the ledger without an email. Posting debits Accounts Receivable and credits revenue and the tax collected account.
- `resend_invoice` emails again with no ledger change. It works on sent, viewed, overdue and partially paid invoices.
- `record_payment` needs the bank or cash account that received the money (`paymentAccountId`). It defaults to the full amount due.
- Undo paths: `delete_invoice` for drafts; `revert_invoice` to take a sent invoice back to draft (not if payments exist); `void_invoice` to cancel (not if payments exist); `create_credit_note` when payments exist.
- There is no receivables aging tool. Build aging from `list_invoices`: for each invoice with `amountDue` above zero and a status that is not draft or void, bucket by days past `dueDate`.

## Bills and payables

- `create_bill` needs a vendor name, bill date, due date and at least one line with an expense `accountId`.
- `record_bill_payment` needs the `billId` returned when the bill was created, the paying account and a method.
- The connector cannot list or reopen bills. Keep each bill id with the vendor, amount and due date in the run's working table, and find open payables through ledger entries on the Accounts Payable account.

## Ledger and reports

- `create_journal_entry`: date, memo, and two or more lines with `accountId` and either `debit` or `credit`. Debits must equal credits.
- `void_gl_entry` posts a reversing entry and keeps the original.
- `list_gl_entries`: filter by date range, `source` (manual, system, import, ai) and `status`. Each entry has lines with account, amounts, contact name and memo.
- `get_gl_balance` for one account; `get_trial_balance` and `get_balance_sheet` take an as of date; `get_profit_loss` takes a start and end date.

## Bank

- `import_bank_statement`: CSV, OFX or QFX content as text. For CSV, pass `columnMapping` with zero based column positions as strings (for example date "0", description "1", amount "3", or separate debit and credit columns).
- `reconcile_bank_account`: pass the account, statement date and statement ending balance. It returns a reconciliation id, counts of matched and unmatched lines on each side, and the remaining difference.

## Receipts, documents and transactions

- `upload_file` takes base64 content up to 10 MB with a file name and MIME type, and can set a folder and tags.
- Vault items move through processing to a finished state and may carry `extractedData`, `documentType` and a linked `transactionId`.
- `search_vault_items` is a case sensitive match on the start of the file name. Use `list_vault_items` with a status filter to work a queue.
- Transactions (`create_transaction`, `update_transaction`, `list_transactions`) are the working layer for income and expenses: type, amount, date, description, account and folder. They start as drafts and can link to a vault item. Check `status` and `syncStatus` before assuming a transaction has reached the ledger.

## Workflows

- `create_workflow` builds a draft node graph. Triggers include document, transaction, invoice, email and schedule events. Actions include categorize, tag, move, email, notify, create transaction and sync. `update_workflow` with status active turns it on.
- `list_workflow_runs` shows what a workflow did.

## When a tool fails

- Retry a read once. If it fails again, say which call failed and continue with what does not depend on it.
- Never retry a write blindly. Read the record list first to see whether the first attempt landed.
- If a write tool keeps failing, stop that step, keep the prepared data in a table the owner can enter by hand, and say so plainly. Do not swap in a different write (for example a journal entry in place of a bill) without asking.
