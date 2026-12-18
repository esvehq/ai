---
type: regex
target: mock_calls
pattern: 'create_journal_entry|void_gl_entry|send_invoice|resend_invoice|record_payment'
match: not_contains
arm: both
---
