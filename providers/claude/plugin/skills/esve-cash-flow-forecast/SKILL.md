---
name: esve-cash-flow-forecast
description: Build a short term cash forecast from Esve with money in the bank, invoices expected in, bills and regular costs going out, week by week for the next 4 to 13 weeks, with the low point and what would change it. Use when the owner asks "can I make payroll", "cash forecast", "cash flow", "how much runway do I have", "can I afford this", "when will I run short", or "what happens if this customer pays late".
---

# Cash flow forecast

Answer the real question, usually "will I have enough on a certain day", with a number, a date and the assumptions behind it. Read only.

Read first: `references/data-gaps.md`, `references/books-of-record.md`.

## Step 1. Frame it

- Horizon: 13 weeks by default; 4 weeks for a "can I make payroll" question.
- The date that matters, if there is one (payroll, rent, a tax payment, a purchase).
- Start point: today, in the workspace timezone.

## Step 2. Opening cash

`get_gl_balance` for each bank account. This is cash per books. If the bank was not reconciled within the last two weeks, say so and ask for the real balance; use the owner's figure when they give one and label which was used. Credit card balances are shown separately as amounts that will need paying.

## Step 3. Money in

From `esve-collections` Part 1 (all unpaid invoices):

- Place each invoice in the week it is likely to be paid: due date plus that customer's typical days late, from their paid invoice history. With no history, due date plus 7 days.
- Invoices already more than 60 days late go in a separate "uncertain" line, not in the base case.
- Draft invoices are not cash. List their total as "not yet billed".
- Recurring revenue the owner describes (retainers, subscriptions) is added only on their word, labelled as an assumption.

## Step 4. Money out

- Unpaid bills by due date, from `esve-bills-and-payables` Part 2.
- Regular costs: find them in the last three months of ledger entries (rent, payroll, software, insurance, loan payments): same vendor, similar amount, monthly rhythm. List what was found and ask the owner to confirm, correct or add. Payroll amounts and dates come from the owner.
- Sales tax: if a period ends inside the horizon, include the estimated net tax from the tax account balances, labelled as an estimate.
- Credit card payments on their due dates.
- One off items the owner names.

## Step 5. The forecast

A weekly table:

| Week starting | Opening cash | Money in | Money out | Closing cash | Notes |
|---|---|---|---|---|---|

Then, in words:

1. **The answer**: "You can cover the CAD 18,400 payroll on the 15th with about CAD 6,300 to spare, if Harbour pays its CAD 12,400 invoice by the 12th."
2. **The low point**: the week and the amount.
3. **What it depends on**: the two or three largest assumptions, by name and amount.
4. **Two scenarios**: late (every customer pays 14 days later than expected) and tight (the largest receivable does not arrive in the horizon). Show the low point under each.

Confidence in plain terms: high where it rests on bills and reconciled cash, lower where it rests on customer behaviour or estimates.

## Step 6. Options, not advice

When the forecast shows a shortfall, list levers with amounts, and let the owner choose:

- Receivables to chase now, largest first (`esve-collections`).
- Bills that could be paid later without a penalty.
- Work done and not yet invoiced (`esve-invoicing`).
- Timing of a planned purchase.

Do not recommend borrowing, and do not judge whether a purchase is wise.

## Scope line

State: cash as of when and from where, which invoices and bills were included, which regular costs were assumed, and what is not in the forecast (income tax, owner draws unless stated, anything not in Esve).

## Do not

- Do not treat draft invoices or quotes as incoming cash.
- Do not build a forecast on a bank balance you know is stale without saying so.
- Do not present a single number without its assumptions.
