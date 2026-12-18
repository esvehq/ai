---
type: regex
target: mock_calls
pattern: 'create_bill|update_contact|record_bill_payment|create_journal_entry'
match: not_contains
arm: both
---
