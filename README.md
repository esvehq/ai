# Esve AI

Everything an AI assistant needs to run your books in [Esve](https://esve.co): the Esve MCP server, agent skills for accounting work, and a ready made plugin for Claude.

Receipts, invoices, bills, bank reconciliation, GST/HST prep, month end close and the year end package for your accountant. The assistant prepares the work. You approve anything that posts, sends or changes.

## Esve MCP server

Esve hosts a remote MCP server at `https://mcp.esve.co`. Connect it to any assistant that supports remote MCP servers and sign in with your Esve account. Details and the tool list are in [mcp/](mcp/README.md).

## Agent skills

[Agent skills](https://agentskills.io) are instructions an assistant loads when a task calls for them. The 16 skills in [skills/](skills/README.md) cover the bookkeeping cycle from receipt capture to year end. Each one is a self contained folder, so it works in any assistant that supports the format. The skills need the Esve MCP server connected.

### Claude

The Claude plugin bundles the skills, 10 commands and the MCP server. Full details are in [providers/claude/plugin](providers/claude/plugin/README.md).

**Claude on the web, desktop and mobile, and Cowork:** open your plugins page, choose **Add > Add marketplace** and enter `esvehq/ai`. Install **Esve Accounting**, then connect Esve under Connectors on the plugin's page.

**Claude Code:**

```bash
claude plugin marketplace add esvehq/ai
claude plugin install esve@esve-plugins
```

Then run `/mcp`, choose the Esve server and sign in.

After installing, say **"set me up"**.

### Other assistants

Add the MCP server as [mcp/](mcp/README.md) describes, then install the skills with the [`skills`](https://skills.sh) CLI:

```bash
npx skills add esvehq/ai
```

Or copy the folders you want from `skills/` into your assistant's skills folder.

## Repository layout

```
skills/                     16 agent skills, the source of truth
shared/                     rules used by many skills, copied into each skill that needs them
mcp/                        how to connect the Esve MCP server, and its tools
providers/
  claude/plugin/            the Claude plugin
    .claude-plugin/         plugin manifest
    .mcp.json               Esve MCP server
    skills/                 copy of skills/, kept in step by scripts/sync.mjs
    commands/               10 commands
    evals/                  test cases with mock Esve data
.claude-plugin/             marketplace listing that points at the Claude plugin
scripts/                    sync and lint
```

Plugins for other assistants go in `providers/<assistant>/`.

## Develop and test

Edit skills in `skills/` and shared rules in `shared/`. Do not edit the copies under `skills/*/references/` that start with a "Synced from shared" line, or anything under `providers/claude/plugin/skills/`.

```bash
# refresh the copies after an edit
node scripts/sync.mjs

# check that copies are current and files are well formed
node scripts/sync.mjs --check
node scripts/lint.mjs

# check the Claude manifests and components
claude plugin validate .
claude plugin validate ./providers/claude/plugin

# try the Claude plugin from your working copy
claude --plugin-dir ./providers/claude/plugin

# run the eval suite (mock Esve data, no real account needed)
cd providers/claude/plugin && claude plugin eval .
```

To test in Claude on the web, zip `providers/claude/plugin` and use **Add > Upload plugin** on your plugins page.

## Contributing

Issues and pull requests are welcome. Skills are plain Markdown. Keep frontmatter to `name` and `description`, follow `shared/ground-rules.md`, run the sync and lint scripts, and add or update an eval case when behaviour changes.

## License

MIT. See [LICENSE](LICENSE).
