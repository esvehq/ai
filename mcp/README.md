# Esve MCP server

Esve hosts a remote [Model Context Protocol](https://modelcontextprotocol.io) server. It lets an AI assistant read and, with your approval, write in your Esve workspace.

- Address: `https://mcp.esve.co`
- Transport: HTTP
- Sign in: with your Esve account, when the assistant asks

This folder documents the server. Its code is not in this repository.

## Connect

**Claude apps and Cowork.** Install the [Esve plugin](../providers/claude/plugin/README.md) and connect Esve under Connectors on the plugin's page.

**Claude Code.**

```bash
claude mcp add --transport http esve https://mcp.esve.co
```

Then run `/mcp`, choose the Esve server and sign in. The Esve plugin does this step for you.

**Other assistants.** Add a remote MCP server with the address above. Many clients read a JSON entry like this one. Key names differ by client, so check its documentation.

```json
{
  "mcpServers": {
    "esve": {
      "type": "http",
      "url": "https://mcp.esve.co"
    }
  }
}
```

## Tools

Sixty tools as of version 0.1.0 of this repository. The server is the source of truth.

| Area | Tools |
|---|---|
| Workspace | `get_workspace_info`, `list_integrations`, `list_templates` |
| Contacts | `list_contacts`, `get_contact`, `create_contact`, `update_contact`, `delete_contact` |
| Invoices | `list_invoices`, `get_invoice`, `create_invoice`, `update_invoice`, `delete_invoice`, `send_invoice`, `resend_invoice`, `mark_invoice_sent`, `revert_invoice`, `void_invoice`, `record_payment`, `create_credit_note` |
| Bills | `create_bill`, `record_bill_payment` |
| Chart of accounts and ledger | `list_accounts`, `get_account`, `create_account`, `update_account`, `create_journal_entry`, `list_gl_entries`, `void_gl_entry`, `get_gl_balance` |
| Reports | `get_trial_balance`, `get_profit_loss`, `get_balance_sheet` |
| Banking | `import_bank_statement`, `reconcile_bank_account` |
| Transactions | `list_transactions`, `get_transaction`, `create_transaction`, `update_transaction`, `delete_transaction` |
| Vault | `upload_file`, `list_vault_items`, `get_vault_item`, `search_vault_items`, `update_vault_item`, `delete_vault_item`, `list_vault_folders`, `create_vault_folder`, `update_vault_folder`, `delete_vault_folder` |
| Tags | `list_tags`, `create_tag`, `update_tag`, `delete_tag` |
| Workflows | `list_workflows`, `get_workflow`, `create_workflow`, `update_workflow`, `delete_workflow`, `list_workflow_runs` |

Field notes on how the tools behave are in [`shared/esve-tools.md`](../shared/esve-tools.md).

## Safety

The server acts as the signed in user in the workspace they chose. The [skills](../skills/README.md) add the working rules on top: drafts first, approval before anything posts or sends, no money movement and no filing. See [`shared/ground-rules.md`](../shared/ground-rules.md).
