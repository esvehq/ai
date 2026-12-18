<!-- Synced from shared/data-gaps.md by scripts/sync.mjs. Edit the file in shared/, not this copy. -->

# Absent is not zero

The most common way an assistant produces a confident wrong number: a list was cut short, a field was empty, or a call failed quietly, and the gap was read as good news.

## The rule

Before reporting any figure, ask what would make it look like this if the business were fine, and what would make it look like this if the data were incomplete. If the two cannot be told apart, say so.

## Where it bites in Esve

1. **Lists are pages, not totals.** `list_invoices`, `list_transactions`, `list_vault_items`, `list_contacts` and `list_accounts` return up to 100 rows per call (25 by default). Always pass the largest limit and page with `offset` until a page comes back short. A total built from one page is labelled partial.

2. **The ledger list has a cap and no offset.** `list_gl_entries` returns up to 200 entries. For a busy period, split the date range (by month, then week, then day) until every window returns fewer than 200. Never total a window that came back full.

3. **Filters are narrower than the data.** `list_invoices` filters on draft, sent, paid, overdue and void, but an invoice can also be viewed or partially paid. For receivables, list without a status filter and classify each invoice yourself from `amountDue`, `dueDate` and `status`.

4. **Zero and empty are different.** A report line of 0 for an account that had activity last month, a tax account with no balance in a business that charges tax, a bank account with no entries: each is a question, not a fact. Cross check against the ledger rows.

5. **Voids come in pairs.** A voided entry stays in the ledger with status void, and a reversing entry is posted, sometimes in a later period. When totalling activity for a period, include both and let them net. Filtering on posted alone double counts the reversal.

6. **An empty result and a failed call look alike.** If a list comes back empty where records are expected (no invoices at all, no accounts), retry once and then say the call returned nothing rather than "there are none".

7. **Reports are flat.** `get_profit_loss` returns revenue and expense lines with totals and no prior period. Comparisons need a second call for the earlier period. `get_balance_sheet` shows equity as a total. Do not infer detail that is not there.

8. **Synced data can be stale.** When an integration shows `requiresReauth` or is disconnected, anything that depends on it is as old as the last sync. Say so.

9. **Dates carry a timezone.** Use the workspace timezone from `get_workspace_info` for cutoffs. A transaction stamped just after midnight UTC may belong to the previous day locally.

## Saying it well

Name the gap in one sentence and move on:

> "Receivables are CAD 37,055 across 20 invoices. That is every unpaid invoice in Esve as of today; I paged through all 143 invoices to get it."

> "The ledger list for March came back full at 200 entries, so I split it by week. The GST figures below are from all five weeks."

When something cannot be determined, say that and stop. A named gap is useful. A made up zero gets forwarded to a bank or an accountant.
