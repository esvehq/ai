# Esve agent skills

Sixteen skills in the open [Agent Skills](https://agentskills.io) format. Each folder holds a `SKILL.md` and the reference files it needs, so a skill can be installed alone. They all need the [Esve MCP server](../mcp/README.md) connected.

| Skill | Use it to |
|---|---|
| `esve-setup` | Connect Esve, save a business profile and run a first check |
| `esve-books-health-check` | Get a read only check up with the top things to fix |
| `esve-receipt-capture` | File receipts and create coded draft expenses |
| `esve-expense-review` | Work the queue of captured documents |
| `esve-invoicing` | Draft, preview, send and record payment on invoices |
| `esve-collections` | See who owes what and draft reminders |
| `esve-bills-and-payables` | Enter bills, check cash and plan a payment run |
| `esve-bank-reconciliation` | Import a statement, match it and explain differences |
| `esve-journal-entries` | Prepare and post journal entries with approval |
| `esve-month-end-close` | Close the month step by step with a close packet |
| `esve-sales-tax-prep` | Prepare a GST/HST worksheet traced to the ledger |
| `esve-financial-statements` | Read statements, comparisons and what changed |
| `esve-cash-flow-forecast` | Forecast cash week by week |
| `esve-year-end-package` | Assemble the year end package for an accountant |
| `esve-audit-ready` | Find evidence gaps or build a binder for a request |
| `esve-automations` | Build Esve workflows as drafts and turn them on with approval |

## Install

```bash
npx skills add esvehq/ai
```

Or copy the folders you want into your assistant's skills folder. Claude users get the same skills through the [Claude plugin](../providers/claude/plugin/README.md).

## Editing

`SKILL.md` and a skill's own reference files are edited here. Reference files that start with a "Synced from shared" line are copies of files in [`shared/`](../shared/README.md). Edit the source there, then run `node scripts/sync.mjs`.
