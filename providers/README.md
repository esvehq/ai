# Provider plugins

Packages of the Esve skills and MCP server for specific assistants. Each lives in `providers/<assistant>/plugin/`.

| Assistant | Folder | Status |
|---|---|---|
| Claude | [`claude/plugin`](claude/plugin/README.md) | Ready |

Do not edit the `skills/` folder inside a plugin. It is a copy of the top level [`skills/`](../skills/README.md) folder, written by `node scripts/sync.mjs`.
