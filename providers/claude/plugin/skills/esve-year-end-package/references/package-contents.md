# Year end package contents

Folder and file naming: `esve-year-end-<FY>/NN-<schedule>.<ext>`. An index file lists every schedule with its status: included, included with gaps, not applicable, or missing.

| # | Schedule | Source in Esve | Notes |
|---|---|---|---|
| 00 | Index and cover note | | Business, fiscal year, books of record, prepared date, status of each schedule, review line |
| 01 | Trial balance at year end | `get_trial_balance` | Prior year end alongside if available |
| 02 | Profit and loss for the year | `get_profit_loss` | Monthly columns from twelve calls, plus the total |
| 03 | Balance sheet at year end | `get_balance_sheet` | Prior year end alongside |
| 04 | General ledger detail | `list_gl_entries` | Every entry and line for the year. Split windows; state the count per month |
| 05 | Bank and card reconciliations | Saved reconciliation reports, statements in the vault | One per account at year end, with outstanding items |
| 06 | Receivables aging at year end | `list_invoices` | Tie to ledger. Note doubtful accounts the owner identifies |
| 07 | Payables at year end | Open bills file, ledger | Tie to ledger. State limits of the list |
| 08 | Prepaids and accruals | Close schedules, journal entries | Balance, what it is, when it clears |
| 09 | Fixed assets | Expense and bill documents | Date, description, cost, vendor, document. Disposals with proceeds |
| 10 | Loans and leases | Ledger, lender statements | Opening balance, payments, interest, closing balance |
| 11 | Shareholder or owner account | Ledger | Every entry for the year with memo. Opening and closing balance |
| 12 | Sales tax | Worksheets, tax account ledger | Returns by period, net tax, payments, year end balance reconciled |
| 13 | Payroll summary | Ledger | Totals only: gross wages, employer costs, remittances. No per person detail |
| 14 | Contractor payments | Transactions, bills, ledger | Per payee totals for the calendar year |
| 15 | Manual journal entries | `list_gl_entries` source manual | Entry number, date, lines, memo |
| 16 | Receipts index | Vault, transactions | Expenses over threshold with document names; list without documents |
| 17 | Revenue detail | `list_invoices` | Invoices by customer for the year; top customers; credit notes |
| 18 | Unusual items and questions | Close logs, notes | Each with amount and ledger reference |

## Checks before handing over

- Schedules 01 to 03 agree with each other (net income on 02 flows to equity on 03; 01 totals match).
- Schedules 05, 06, 07, 10, 11 and 12 each tie to their trial balance line.
- Every "included with gaps" has the gap written in one line.
- No schedule contains full account numbers, card numbers or tax ID numbers.

## What the accountant usually adds

For the owner's understanding, not for this skill to do: depreciation and capital cost allowance, income tax provision, year end accruals they identify, closing entries, and the returns themselves.

## Timing

Suggest starting the package in the month after year end, once the last month is closed. Canadian corporations generally file within six months of year end, and tax owing is due sooner; the accountant sets the real dates.
