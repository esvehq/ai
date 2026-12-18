# Statement formats and matching traps

## Formats

**OFX and QFX**: structured exports. Dates, amounts and signs are unambiguous. Prefer these when the bank offers them.

**CSV**: every bank is different. Before importing:

1. Find the header row. Some banks put account details in the first lines; the header is the first row that names columns.
2. Identify columns by position, counting from zero: date, description, and either one signed amount column or separate debit and credit columns.
3. Check the date format on two rows where day and month differ (is 03/04 March 4 or April 3?). If the file never disambiguates, ask.
4. Check the sign: in a single amount column, are withdrawals negative? In card exports, purchases are often positive.
5. Strip thousands separators and currency symbols only if the import rejects them.
6. A running balance column is not imported, but use it to check your parse: opening balance plus all lines should equal the closing balance.

`columnMapping` takes positions as strings, for example:

```
{ "date": "0", "description": "1", "amount": "3" }
{ "date": "0", "description": "2", "debit": "4", "credit": "5" }
```

**PDF statements**: not importable. Ask for the export. If none exists, reconcile from totals: ending balance, plus the handful of lines the books do not already hold.

## Traps

**Processor payouts (Stripe, Square, PayPal, Shopify).** The bank shows one net deposit; the books show several customer payments at gross. The difference is the processor's fee. Match the deposit to the group of payments and record the fee as an expense. Compare net to net, or every line looks broken.

**Transfers between own accounts.** One movement, two statements. Reconcile each side to the same transfer entry; do not record it as income or expense.

**Credit card payments.** Paying the card from chequing is a transfer between a bank account and a liability account, not an expense. The expenses are the individual charges.

**Cheques and pre authorised payments.** Recorded on the day written, cleared days later. They are outstanding items, not errors, until they are stale (over 6 months).

**E-transfers and deposits near month end.** Sent on the 30th, received on the 1st. Deposit in transit.

**Refunds.** A negative charge on a card or a credit on the bank matches a refund or credit note, not a sale.

**Foreign currency lines.** The bank's converted amount is the real one. Small differences from the invoice amount are exchange gain or loss.

**Bank corrections.** A fee and its reversal both appear. Match them to each other; nothing needs recording if they net to zero in the period.

**Duplicate lines after re-import.** Same date, description and amount appearing twice across two imports. Compare against the statement's own count of lines before deciding.
