---
description: Close a month in Esve, gate by gate, and build the close packet
---

Close the books for the month the user named. If they named none, use the last full calendar month and confirm it first.

Run the `esve-month-end-close` skill from start to finish. Keep its order and its gates:

1. Cutoff and capture queue (`esve-expense-review`).
2. Receivables (`esve-collections`, read only) and payables (`esve-bills-and-payables`, what is owed).
3. Bank and card reconciliations (`esve-bank-reconciliation`).
4. Adjusting entries (`esve-journal-entries`), shown as one batch.
5. Sales tax account review, statement review, then the sign off summary.
6. Only after the owner signs off: the plain English summary and the close packet.

Nothing posts, sends or is called final without the owner's yes at that step. End with one line on what closed, what is still open and one suggested next step.
