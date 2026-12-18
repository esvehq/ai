# GST/HST worksheet layout

File name: `esve-gst-worksheet-<period>` (for example `2026-Q3`, `2026-11`, `FY2026`).

## Sheet 1. Return lines

| Line | Description | Amount | Source |
|---|---|---|---|
| 101 | Total revenue for the period, before tax | | Revenue accounts, ledger |
| 103 | GST/HST collected or collectible | | Tax collected account, ledger |
| 104 | Adjustments that increase net tax | 0.00 | Owner or accountant |
| 105 | Total GST/HST and adjustments (103 + 104) | | |
| 106 | Input tax credits | | Input tax credit account, ledger |
| 107 | Adjustments that decrease net tax | 0.00 | Owner or accountant |
| 108 | Total ITCs and adjustments (106 + 107) | | |
| 109 | Net tax (105 minus 108) | | Negative means refund |
| 110 | Instalments paid | | Owner |
| 111 | Rebates claimed | | Owner or accountant |

Header: business name, reporting period, method, books of record, prepared date and time, and the review line.

## Sheet 2. Sales detail

One row per invoice dated in the period (not draft):

| Invoice | Date | Customer | Province or country | Subtotal | Tax rate | Tax | Total | Status | Ledger entry |

Totals row. Subtotals by rate. A separate block for invoices with no tax, with the reason column to be filled in.

## Sheet 3. Purchases and credits

One row per expense or bill with tax:

| Date | Vendor | Document in vault | Total | Tax claimed | Supplier registration no. | Evidence tier | Evidence ok? | Notes |

Evidence tier is under 100, 100 to 499.99, or 500 and over. Notes carry flags: meal (allowable part only), no registration number, tax does not fit rate, foreign supplier.

## Sheet 4. Tax account activity

Every ledger line on the tax collected and input tax credit accounts in the period: entry number, date, memo, source (system, manual, import, ai), debit, credit. Manual entries are highlighted, since they are where the worksheet and the invoices diverge.

## Sheet 5. Cross checks

| Check | Result | Amount | Detail | Recommended fix |
|---|---|---|---|---|

## Sheet 6. Reconciliation to the balance sheet

```
Tax collected account, closing balance          X
Input tax credit account, closing balance       Y
Net per balance sheet                           X - Y
Net tax this period (line 109)                  A
Net tax of earlier unfiled or unpaid periods    B
Expected net (A + B)                            A + B
Difference                                      0.00 or explained
```

## Multi province businesses

When sales carry different rates, show line 103 broken out by rate on Sheet 2. The return itself takes totals, but the breakdown is what an accountant checks first.

## Annual filers

For an annual return, build the sales and purchases sheets by month so the accountant can scan the year, and note instalments paid.
