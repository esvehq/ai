<!-- Synced from shared/extraction-fields.md by scripts/sync.mjs. Edit the file in shared/, not this copy. -->

# Fields to extract from a receipt or bill

Extract what is printed. Leave blank what is not.

| Field | Notes |
|---|---|
| Vendor name | The trading name at the top. Keep the legal name too if both appear |
| Vendor tax registration number | In Canada, a GST/HST number is 9 digits followed by RT and 4 digits. Record it exactly as printed |
| Document date | The purchase or invoice date, not the print or email date |
| Document number | Receipt, invoice or order number |
| Currency | From the symbol and the vendor's country. If unclear, ask |
| Subtotal | Before tax and tip |
| Tax lines | Each tax separately with its label and rate (GST, HST, PST, QST, VAT, sales tax) |
| Tip or gratuity | Separate from tax. Tips carry no input tax credit |
| Total | The amount paid or payable. If the receipt shows a balance due, it is a bill |
| Payment method | Cash, debit, credit, e-transfer; the last four digits if printed. Never record a full card number |
| Line items | Only when lines belong in different accounts or have different tax treatment |
| Buyer name | Needed as evidence on documents of 500 dollars or more in Canada |
| Category hints | What was bought, in a few words |

## Sanity checks

- Subtotal plus taxes plus tip equals total, within one cent. If not, a line was misread: say which.
- Tax divided by subtotal is close to a real rate for the vendor's province. If it is not, part of the purchase is exempt or zero rated, or a tip is mixed in. Flag it.
- The date is not in the future and not more than a year old without the owner knowing.
- A total with no vendor name, or a vendor with no total, is not ready to file.

## Common traps

- **Card slip and itemised receipt for the same purchase**: one expense, two images. Attach both to one transaction.
- **Hotel folios**: room, taxes, parking and meals belong in different accounts. Split when the owner tracks them separately.
- **Fuel receipts**: tax may be included in the price per litre and shown as a single included amount.
- **Restaurant receipts**: record tip separately; meals follow the half credit rule in Canada.
- **Foreign receipts**: VAT from another country is not Canadian input tax. Record it as part of the cost.
- **Subscriptions billed in another currency**: the receipt amount and the card charge differ. The card charge is the cost.
- **Refunds and credits**: a negative total is a refund. Record it as a reduction of the original expense, not as income.
