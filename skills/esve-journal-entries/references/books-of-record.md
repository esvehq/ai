<!-- Synced from shared/books-of-record.md by scripts/sync.mjs. Edit the file in shared/, not this copy. -->

# Books of record: where the real ledger lives

Esve can play two roles, and every skill has to know which one applies before it posts anything.

## The two roles

**A. Esve is the ledger.** Invoices, bills, payments and journal entries post to Esve's own general ledger. The trial balance, profit and loss and balance sheet in Esve are the books.

**B. Esve feeds another ledger.** Esve captures receipts and documents, turns them into coded transactions, and syncs them to QuickBooks (or another ledger later). The books live there. Esve's ledger may be empty or partial.

Some workspaces are mixed: they invoice from Esve and keep expenses in QuickBooks. Treat mixed as role B for anything about expenses and month end, and say so.

## How to tell

Run these reads once per session, in this order:

1. `get_workspace_info`: note country, currency, timezone and `connectedApps`.
2. `list_integrations`: is QuickBooks connected, and does it need a new sign in?
3. `get_trial_balance` for today: does it hold more than a handful of accounts with balances?
4. `list_gl_entries` for the last 90 days: are there posted entries from invoices, bills or manual journals?
5. Check the saved business profile (see `business-profile.md`) for a `Books of record` line.

Then decide:

- Profile says which ledger is the books: follow it.
- No QuickBooks connection and the Esve ledger has activity: role A.
- QuickBooks connected and the Esve ledger is nearly empty: role B.
- Anything else: ask one question. "Are your official books in Esve or in QuickBooks?" Save the answer to the profile.

## What changes by role

| Task | Role A: Esve is the ledger | Role B: Esve feeds another ledger |
|---|---|---|
| Receipts and expenses | Code and publish. Month end reads Esve's ledger | Code and sync. Month end is run in the other ledger; Esve's job is that nothing is left unsynced |
| Journal entries | Post in Esve with approval | Do not post in Esve. Prepare the entry for the owner's accountant or the other ledger |
| Bank reconciliation | Run in Esve | Run in the other ledger. In Esve, only check for documents with no transaction |
| Financial statements | From Esve reports | From the other ledger. Esve reports may be partial; say so before quoting them |
| Sales tax prep | From Esve's tax accounts | From the other ledger's tax report. Esve supplies the receipt evidence for input tax credits |

## Rules

- Never sum a figure across two ledgers.
- Never post a correcting journal in Esve for something that lives in the other ledger.
- When QuickBooks shows `requiresReauth`, tell the owner the sync is paused until they sign in again in Esve. Do not treat missing synced data as zero.
- Name the ledger in every packet and report: "Books: Esve" or "Books: QuickBooks, documents: Esve".
