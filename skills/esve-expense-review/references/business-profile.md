<!-- Synced from shared/business-profile.md by scripts/sync.mjs. Edit the file in shared/, not this copy. -->

# The business profile

Skills work better when they know a few stable facts about the business. Those facts are kept in one small Markdown file so every skill, in every assistant, reads the same thing.

## What it holds

```
# Esve business profile
Updated: YYYY-MM-DD

Business name:
Country:
Province or state:
Currency:
Fiscal year end: (month and day)
Books of record: Esve | QuickBooks | mixed
Sales tax: registered yes/no; type (GST, HST, GST+PST, QST, other); filing frequency (monthly, quarterly, annual); method (regular or quick method)
Default payment terms:
Default revenue account:
Bank and card accounts in Esve: (names only)
Accountant or bookkeeper: (name and firm only)
Close day: (for example, the 5th business day)
Reminder tone: (friendly, neutral, firm) and who never gets automatic reminders
Receipt threshold: (amount above which every expense needs a document; default 25)
Preferences: (plain notes the owner asked to keep)
```

Never store bank account numbers, card numbers, passwords, tax ID numbers or government ID numbers in the profile.

## Where it lives

1. **In the Esve vault**, as a file named `esve-ai-business-profile.md`. This travels with the books and is the same in every assistant.
   - Find it: `search_vault_items` with query `esve-ai-business-profile` (the search is a case sensitive file name prefix match), then `get_vault_item` to read it.
   - Save it: show the full profile to the owner, wait for a yes, then `upload_file` with the file name `esve-ai-business-profile.md`, MIME type `text/markdown` and the note "Business profile used by the AI assistant. Not a receipt."
   - Update it: upload the new version, confirm it reads back, then ask before deleting the older copy with `delete_vault_item`. If more than one copy exists, use the newest by `createdAt`.
2. **In the assistant's own memory**, if it offers memory, as a second copy under the heading `## Esve business profile`.
3. **Nowhere**, if the owner declines. Then ask for the two or three facts a skill needs, each time.

## How skills use it

- Read the profile at the start of any skill that posts, reports or prepares tax.
- Fill gaps from Esve before asking: country, currency, timezone and tax rates come from `get_workspace_info`; bank and card accounts come from `list_accounts`.
- Ask at most one profile question per run, and only when the answer changes what the skill does next.
- A profile line is a preference, never permission. Approval gates in `ground-rules.md` apply whatever the profile says.
