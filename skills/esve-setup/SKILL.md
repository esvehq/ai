---
name: esve-setup
description: Connect Esve, check the connection, learn the basics of the business and run one useful check on the books. Use when someone has just installed the Esve plugin or skills, says "set me up", "get started", "connect Esve", "what can you do with my books", when Esve tools are missing or failing with sign in errors, or when another Esve skill needs the business profile and none is saved.
---

# Set up Esve

Four moves: connect, look, learn, prove. The whole thing takes a few minutes and ends with a saved business profile and one real result from the owner's own books.

Read `references/ground-rules.md` first. Setup is read only until the profile is saved, and saving needs a yes.

## Step 1. Check the connection

Call `get_workspace_info`.

- **It works**: say which workspace is connected, by name, and continue. If the name is not the business the owner expects, stop and help them reconnect to the right workspace before reading anything else.
- **No Esve tools in this session**: the Esve MCP server is not connected yet. Tell the owner to connect it and sign in with their Esve account, then say "try again". In the Claude apps, Esve is under Connectors on the plugin's page. In Claude Code, run `/mcp`, choose the Esve server and sign in. In any other assistant, add the Esve MCP server in its MCP or connector settings.
- **Sign in or session errors**: ask the owner to disconnect and reconnect Esve, then try again once. If it still fails, stop and say so. Do not keep retrying.

No Esve account yet? Say that these skills work with an Esve workspace and point them to esve.co to create one. Do not create accounts.

## Step 2. Look before asking

Read, in this order, and keep the results for the rest of the session:

1. `get_workspace_info`: country, currency, timezone, tax rates, connected apps.
2. `list_integrations`: what is connected and whether anything needs a new sign in.
3. `list_accounts` (limit 100): bank and card accounts, and whether system accounts for receivables and sales tax exist.
4. `get_trial_balance` for today and `list_gl_entries` for the last 90 days: is there a live ledger here?
5. `search_vault_items` with query `esve-ai-business-profile`: is there a saved profile?

Decide the books of record using `references/books-of-record.md`.

If a profile exists, show it, ask what changed, update only those lines and skip to Step 4.

## Step 3. Learn the business

Build the profile from `references/business-profile.md`. Fill every line you can from Step 2. Then ask only for what is missing, one question at a time, in this order, stopping as soon as the owner wants to move on:

1. "Is Esve your main set of books, or do your books live in QuickBooks with Esve handling receipts and invoices?" (skip if clear)
2. "When does your fiscal year end?"
3. "Are you registered for sales tax (GST/HST in Canada)? How often do you file?"
4. "Who reviews your books: you, a bookkeeper or an accountant?"
5. "When you chase late invoices, do you prefer friendly, neutral or firm? Anyone I should never remind automatically?"

Show the finished profile. Ask: "Save this so every Esve skill can use it?" On yes, save it as the profile file says and read it back.

## Step 4. Prove value with one run

Pick the first match and run it now:

| What you found | Run |
|---|---|
| Unpaid invoices past due | `esve-collections`, read only: who owes what, oldest first |
| Vault items pending or draft transactions waiting | `esve-expense-review`, read only: what is waiting and what it adds up to |
| A live ledger with activity this month | `esve-books-health-check` |
| A nearly empty workspace | Offer to create the first invoice with `esve-invoicing`, or capture the first receipt with `esve-receipt-capture` |

## Step 5. Close with the menu

One line on what is set up. Then the five things worth knowing, each with the words that start it:

- "How are my books?" for a health check
- "Who owes me money?" for receivables and reminders
- "Here's a receipt" for expense capture
- "Close the month" for month end
- "Prep my GST" for the sales tax worksheet

Offer one rhythm, once: "Want a books check every Monday and a month end close on the fifth business day? Say 'weekly books check' or 'close the month' and I'll run them." If the app supports scheduled tasks and the owner says yes, set them up; otherwise leave it as a phrase they can say.

## Do not

- Do not read documents, invoices or ledger detail before the owner confirms the workspace is theirs.
- Do not save anything without showing it first.
- Do not store bank numbers, card numbers, tax IDs or passwords in the profile.
