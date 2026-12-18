# Shared rules

Reference files used by more than one skill. They are the source of truth. `node scripts/sync.mjs` copies each one into the `references/` folder of every skill that links to it, so that each skill stays self contained.

| File | Holds |
|---|---|
| `ground-rules.md` | Approval gates and what the skills never do |
| `untrusted-content.md` | How documents and emails are treated, and fraud holds |
| `data-gaps.md` | What to do when a figure cannot be read |
| `books-of-record.md` | Working out whether Esve or QuickBooks is the ledger |
| `business-profile.md` | The saved profile of the business |
| `esve-tools.md` | Field notes on the Esve MCP tools |
| `canada-sales-tax.md` | GST/HST rates, return lines and evidence rules |
| `output-formats.md` | How results are presented |
| `entry-templates.md` | Journal entry templates |
| `extraction-fields.md` | Fields read from receipts and bills |

A skill uses a shared file by linking to it as `references/<file>`.
