---
name: esve-sales-tax-prep
description: Prepare a sales tax worksheet from the books in Esve for the owner or their accountant to file, with Canadian GST/HST by return line with every figure traced to ledger entries and documents, plus checks on input tax credit evidence. Use when the owner says "prep my GST", "GST/HST return", "sales tax", "how much GST do I owe", "HST filing", "ITCs", "what tax did I collect", or when a filing period has ended. Prepares only. Never files.
---

# Sales tax prep

The output is a worksheet the owner can file from, or hand to an accountant, with every number traceable. This skill does not file, pay or give tax advice.

Read first: `references/ground-rules.md`, `references/canada-sales-tax.md`, `references/books-of-record.md`, `references/data-gaps.md`.

## Scope

- **Canada, GST/HST, regular method**: full worksheet.
- **Quick method**: sales totals only, then hand to the accountant.
- **PST, QST and other countries**: totals of tax collected and paid as recorded in the books, clearly labelled as totals, with no return prepared.
- **Books in another ledger**: use that ledger's tax report for the figures. This skill then only checks receipt evidence in Esve.

## Step 1. Confirm the facts

From the profile, or ask:

1. Registered? Since when?
2. Reporting period for this return (start and end dates).
3. Method: regular or quick.
4. Was the previous return filed, and what was its net tax? (To check opening balances.)

Then confirm current rates on the CRA site if web access is available, and say whether you did.

## Step 2. Pull the period

1. `list_accounts`: find the tax collected account, the input tax credit account and all revenue accounts.
2. `list_gl_entries` for the period with no status filter. Split the date range until no window returns 200 entries. Voided entries and their reversals both stay in.
3. `list_invoices` (all pages): invoices dated in the period that are not draft, with subtotal, tax and status.
4. Expense transactions and bills dated in the period, with their documents.

## Step 3. Build the lines

Use `references/gst-hst-worksheet.md`.

- **Line 101, revenue**: credits less debits on revenue accounts for the period, before tax. Include zero rated and exempt sales; exclude tax itself.
- **Line 103, tax collected**: credits less debits on the tax collected account for the period.
- **Line 106, input tax credits**: debits less credits on the input tax credit account for the period.
- **Lines 104 and 107, adjustments**: only what the owner or accountant identifies. Default zero, and say so.
- **Line 105** is 103 plus 104. **Line 108** is 106 plus 107. **Line 109** is 105 minus 108.

## Step 4. Cross checks

Every one of these is reported, pass or fail:

1. **Tax collected against invoices**: the sum of tax on invoices dated in the period should equal line 103. List differences (manual journals to the tax account, invoices posted in a different period than dated, voids across periods).
2. **Rate test**: line 103 divided by taxable revenue should sit near the business's usual rate. A blend is normal with customers in several provinces; a result far below means untaxed sales to explain (exempt, zero rated, out of country, or missed tax).
3. **Untaxed invoices**: list invoices in the period with no tax and ask whether each customer is outside Canada, exempt or an error.
4. **Credits against evidence**: for each expense with a claimed credit, is there a document in the vault, and does it meet the evidence rules for its size (supplier name, date, total; registration number at 100 dollars or more; buyer name and description at 500 or more)? List the ones that fail, with the tax at risk.
5. **Credits not captured**: expenses with documents showing tax where no credit was recorded. These are money left on the table.
6. **Meals and entertainment**: credits claimed at more than the allowable part are flagged with the adjustment.
7. **Balance check**: tax accounts' closing balances should equal the net of unfiled periods. If the previous return was filed and paid, was the payment entry posted?
8. **Cutoff**: taxed invoices dated in the last and first three days around period end.

## Step 5. Present

1. Headline: "For July 1 to September 30, the books show net tax of CAD 3,412.50 owing (line 109)."
2. The return line table: line, description, amount.
3. Cross check results, failures first, each with an amount and a recommended fix.
4. What was not checked.
5. The worksheet file (`esve-gst-worksheet-<period>`), listing every invoice and every credit behind the totals.
6. The line: "Prepared with Esve and an AI assistant for review. Not tax advice. Check against your CRA account before filing."

## Step 6. After the owner files

Only when the owner says the return is filed and paid: offer the remittance entry from `references/entry-templates.md`, using the amounts as filed, through `esve-journal-entries` with its approval. Save the worksheet to the vault on a yes.

## Do not

- Do not file, submit or pay anything, on any site.
- Do not decide whether a supply is taxable, exempt or zero rated. Ask, or send it to the accountant.
- Do not smooth over a failed cross check to make the worksheet tidy.
- Do not state a filing deadline as fact unless the owner gave it or it was read from their CRA account.
