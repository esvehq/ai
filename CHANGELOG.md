# Changelog

## 0.1.0

First version.

- 16 skills in the open Agent Skills format: setup, books health check, receipt capture, expense review, invoicing, collections, bills and payables, bank reconciliation, journal entries, month end close, sales tax prep, financial statements, cash flow forecast, year end package, audit ready, automations.
- Shared rules for approvals, untrusted content, data gaps, books of record, the business profile, Canadian sales tax and output formats, copied into each skill that uses them.
- Claude plugin in `providers/claude/plugin`: the skills, 10 commands (health, capture, invoice, chase, pay-bills, reconcile, close, tax, forecast, year-end), the Esve MCP server in `.mcp.json`, and an eval suite with mock Esve data.
- Pointer and tool list for the Esve MCP server in `mcp/`.
