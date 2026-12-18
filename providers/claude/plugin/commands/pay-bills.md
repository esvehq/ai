---
description: Work the bill pile. Enter bills, check cash, prepare a payment run and record what was paid
---

Run the `esve-bills-and-payables` skill as a chain with two approvals and a cash check between them:

1. Enter any new bills the user shared (first approval: entry).
2. Show what is owed and when.
3. Run the cash check using `esve-cash-flow-forecast` logic: cash on hand, money expected in, payroll and other must pay items.
4. Propose the payment run (second approval: the run sheet). The owner pays at their bank.
5. When the owner confirms what was paid, record the payments.

Hold any bill whose payment details changed until the owner has verified it by phone. This command never moves money.
