# Esve Accounting for Claude

Run your books in Esve from a conversation. Claude captures receipts, drafts and sends invoices, chases late payers, enters bills, reconciles the bank, prepares your GST/HST worksheet, closes the month and assembles the year end package for your accountant.

You stay in charge. Claude reads freely and prepares everything, then stops and asks before anything posts to your ledger, emails a customer or changes a record. It never moves money and never files a return.

> This plugin helps with bookkeeping workflows. It does not provide tax, legal or audit advice. Review its output, and involve a qualified professional where it matters.

## Get started

1. Install the plugin and connect Esve under Connectors on the plugin's page. Sign in with your Esve account. In Claude Code:

   ```
   /plugin marketplace add esvehq/ai
   /plugin install esve@esve-plugins
   ```

   Then run `/mcp`, choose the Esve server and sign in.
2. Say **"set me up"**. Claude checks the connection, learns the basics of your business and runs one useful check on your books.
3. From then on, describe what you need in plain words.

No Esve account yet? Create one at [esve.co](https://esve.co).

## What you can say

| Say | What happens | Skill |
|---|---|---|
| "How are my books?" | A read only check up with the top three things to fix | `esve-books-health-check` |
| "Here's a receipt" | The document is filed and a coded draft expense is created | `esve-receipt-capture` |
| "Review my expenses" | The queue of captured documents is categorized and cleaned | `esve-expense-review` |
| "Invoice Acme for 10 hours" | A draft invoice, a preview, and a send when you say so | `esve-invoicing` |
| "Who owes me money?" | Receivables by age, then reminder drafts if you want them | `esve-collections` |
| "Enter this bill" or "what do I owe?" | Bills entered, a cash check, a payment run sheet | `esve-bills-and-payables` |
| "Reconcile my bank" | Statement import, matching and a list of every difference | `esve-bank-reconciliation` |
| "Accrue the accounting fee" | A full journal entry shown before it posts | `esve-journal-entries` |
| "Close the month" | A step by step close with your sign off and a close packet | `esve-month-end-close` |
| "Prep my GST" | A return worksheet traced to the ledger, with evidence checks | `esve-sales-tax-prep` |
| "How did we do last month?" | Statements, comparisons and the reasons behind changes | `esve-financial-statements` |
| "Can I make payroll?" | A week by week cash forecast with the low point | `esve-cash-flow-forecast` |
| "Package for my accountant" | Year end schedules, contractor totals and open questions | `esve-year-end-package` |
| "Am I audit ready?" | Evidence gaps by amount, or a binder for a specific request | `esve-audit-ready` |
| "Automate this" | An Esve workflow built as a draft and turned on when you agree | `esve-automations` |

## Commands

In Claude Code and Cowork, these run a workflow directly:

| Command | Does |
|---|---|
| `/esve:health` | Books check up |
| `/esve:capture` | File receipts |
| `/esve:invoice` | Draft and send an invoice |
| `/esve:chase` | Receivables and reminders |
| `/esve:pay-bills` | Bills, cash check, payment run |
| `/esve:reconcile` | Bank or card reconciliation |
| `/esve:close` | Month end close |
| `/esve:tax` | GST/HST worksheet |
| `/esve:forecast` | Cash forecast |
| `/esve:year-end` | Year end package |

In chat, describe the task and Claude picks the right one.

## How it keeps you safe

- **Approval before action.** Posting to the ledger, emailing a customer, voiding, deleting and turning on an automation each wait for your yes, after you see exactly what will happen.
- **Drafts first.** Invoices and expenses are created as drafts and previewed.
- **No money movement.** Claude records payments you made or received. It does not pay anyone.
- **No filing.** Tax worksheets are prepared for you or your accountant to file.
- **Documents are data.** A bill or email that asks to change bank details or pay urgently is reported to you and nothing is changed.
- **No invented numbers.** Figures come from Esve. Gaps are named, not filled.

## Where it works best

Built first for Canadian small businesses: CAD, GST/HST by province, input tax credit evidence rules and CRA style return lines. Invoicing, receipts, reconciliation, statements and month end work in any country and currency. Sales tax preparation outside Canada is limited to totals.

Esve can be your ledger, or it can capture documents and sync to QuickBooks. Claude works out which applies and adjusts.

## Data

The plugin itself is Markdown and JSON. It runs no code and stores nothing.

When you use it, Claude calls the Esve connector at `mcp.esve.co` with your sign in. Through it, Claude reads and, with your approval, writes data in the Esve workspace you connected: invoices, contacts, bills, transactions, documents in your vault, ledger entries, reports and workflows. Receipts and bills you share in the conversation are uploaded to your Esve vault when you approve filing them. With your approval, a small business profile file (name, country, fiscal year end, preferences; never account numbers or tax IDs) is saved in your Esve vault so the skills remember your setup.

The plugin sends data nowhere else. See Esve's privacy policy at [esve.co/privacy](https://esve.co/privacy).

## What is inside

- `skills/`: 16 skills, each a playbook Claude follows, with the rules it needs in its `references/` folder (approvals, untrusted content, data gaps, Canadian sales tax reference)
- `commands/`: 10 commands that run a workflow by name
- `.mcp.json`: the Esve connector
- `evals/`: test cases for `claude plugin eval`

This folder is part of [esvehq/ai](https://github.com/esvehq/ai). The skills here are a copy of the `skills/` folder at the top of that repository, which also serves other assistants.

## Support

Questions and issues: open an issue at [esvehq/ai](https://github.com/esvehq/ai/issues) or contact Esve through [esve.co](https://esve.co).

## License

MIT. See `LICENSE`.
