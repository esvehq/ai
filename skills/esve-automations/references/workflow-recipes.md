# Workflow recipes

Starting points for `create_workflow`. Adjust labels, amounts and addresses to the business. Field names inside `config` follow the examples in the `create_workflow` tool description; when the tool description and this file differ, the tool wins. Build every recipe as a draft and read it back before turning it on.

Node layout: trigger at `{ "x": 400, "y": 100 }`, each following node 150 lower.

## 1. Large expense alert

```
When: a document is created
If:   amount is greater than 1000
Then: notify the owner
```

```json
{
  "name": "Large expense alert",
  "description": "Notify the owner when a captured document is over 1000.",
  "triggerType": "document.created",
  "nodes": [
    { "id": "t1", "type": "trigger", "position": { "x": 400, "y": 100 },
      "data": { "label": "Document created", "config": { "triggerType": "document.created" } } },
    { "id": "c1", "type": "condition", "position": { "x": 400, "y": 250 },
      "data": { "label": "Amount over 1000", "config": { "field": "trigger.data.amount", "operator": "greater_than", "value": "1000" } } },
    { "id": "a1", "type": "action", "position": { "x": 400, "y": 400 },
      "data": { "label": "Notify owner", "config": { "actionType": "send_notification", "params": { "title": "Large expense captured", "message": "A document over 1000 was captured. Review it in Esve." } } } }
  ],
  "edges": [
    { "id": "e1", "source": "t1", "target": "c1" },
    { "id": "e2", "source": "c1", "target": "a1" }
  ]
}
```

## 2. Receipt routing by type

```
When: a document is categorized
Then: add a tag for the category
Then: move it to the matching folder
```

Use `add_tags` and `move_to_folder` actions. Look up tag and folder ids first with `list_tags` and `list_vault_folders`. One workflow per routing rule keeps each easy to read and to pause.

## 3. Overdue invoice nudge, with approval

```
When: an invoice becomes overdue
Wait: 3 days
Then: notify the owner
Then: human approval
Then: send the reminder email to the customer
```

Nodes: `trigger` (invoice.overdue), `delay` ({ "duration": 3, "unit": "days" }), `action` (send_notification), `human_approval`, `action` (send_email).

Email wording follows the collections tone guide. Keep it to the invoice number, the amount due, the due date and a line that says to ignore the note if payment was already made. Never put payment details in the workflow's email text; the invoice carries them.

If the owner wants it fully unattended, remove the approval node only after they see the exact wording and recipient rule, and add a condition that skips customers they named as never to be reminded.

## 4. Paid invoice notice

```
When: an invoice is paid
Then: notify the owner
```

Trigger `invoice.paid`, one `send_notification` action. A customer facing thank you email is a separate, optional action that needs the owner's wording.

## 5. Weekly books check reminder

```
When: every Monday at 8:00
Then: notify the owner: "Time for the weekly books check. Ask your assistant: how are my books?"
```

Trigger `schedule.cron` with a weekly schedule in the workspace timezone, one `send_notification` action. The check itself runs in the assistant with the books health check skill; the workflow is the nudge.

## 6. Month end reminder

```
When: the first business day of the month at 9:00
Then: notify the owner: "Last month is ready to close. Ask your assistant: close the month."
```

Trigger `schedule.cron`. If the schedule cannot express "first business day", use the first day of the month.

## 7. Sync approved documents

```
When: a document's status changes to approved
Then: sync to QuickBooks
```

Only for workspaces whose books live in QuickBooks, and only when the status change is made by a person. Check `list_integrations` first: if QuickBooks needs a new sign in, the workflow will fail until that is fixed.

## Checks before turning any recipe on

- Does the trigger fire more often than expected? A document trigger fires for every upload, including non receipts.
- Could two workflows act on the same event and undo each other?
- Is there an action that reaches a person outside the business without an approval step?
- What happens when the action fails? Check `list_workflow_runs` after the first few runs.
