# Nirvani for Cursor and VS Code

Config and rule files to copy into the project where you use the editor. Each editor needs two things: the server entry, and the Nirvani core rules.

Both server entries use the address ending `?toolsets=core`: the everyday set, under 40 tools. Both editors limit how many tools a chat can use, and the full list of 232 is over those limits. Join more areas with commas, such as `?toolsets=core,money` (sales, inbox, scheduling, money, records, marketing, setup, admin, reports, automations), or leave the parameter out for every tool. `?mode=read` lists the read tools only. Toolsets and `mode=read` are a convenience filter on what one connection lists, not an access control: for a connection that must not write, leave write access off at sign-in.

The rule files are generated from [rules/nirvani-rules.md](../rules/nirvani-rules.md), the one source for every client's copy, and the repository checks fail when one differs.

## Cursor

**Verification status:** unverified. Cursor's documentation site could not be reached on 2026-11-30. The formats below follow a search summary of its official pages (an `mcpServers` entry with `url`, rules as `.mdc` files in `.cursor/rules` with `description`, `globs` and `alwaysApply`, and the install link format). Nothing here was run in Cursor by us.

1. Copy [cursor/mcp.json](cursor/mcp.json) to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for every project. If the file exists, add the `nirvani` entry to its `mcpServers`.

   ```json
   {
     "mcpServers": {
       "nirvani": {
         "url": "https://mcp.nirvani.ai/mcp?toolsets=core"
       }
     }
   }
   ```

2. Copy [cursor/nirvani.mdc](cursor/nirvani.mdc) to `.cursor/rules/nirvani.mdc` in your project:

   ```bash
   mkdir -p .cursor/rules
   curl -fsSL https://raw.githubusercontent.com/Nirvani-Company/nirvani-claude-plugin/main/clients/cursor/nirvani.mdc -o .cursor/rules/nirvani.mdc
   ```

3. Open Cursor's MCP settings and sign in to Nirvani when it asks.

One-click install link, for step 1 only. Paste it into your browser's address bar. It is built to the documented format (the server entry as JSON, base64 encoded) and was not tested in Cursor:

```
cursor://anysphere.cursor-deeplink/mcp/install?name=nirvani&config=eyJ1cmwiOiJodHRwczovL21jcC5uaXJ2YW5pLmFpL21jcD90b29sc2V0cz1jb3JlIn0=
```

## VS Code (GitHub Copilot)

**Verification status:** the server entry (`servers`, `"type": "http"`, `url`, in `.vscode/mcp.json`) and the `code --add-mcp` command were confirmed against the VS Code documentation source on 2026-11-30. The instructions file location (`.github/copilot-instructions.md`) is unverified: that page could not be reached. No one-click install link is given, because its format was not confirmed. Nothing here was run in VS Code by us.

1. Copy [vscode/mcp.json](vscode/mcp.json) to `.vscode/mcp.json` in your project. If the file exists, add the `nirvani` entry to its `servers`.

   ```json
   {
     "servers": {
       "nirvani": {
         "type": "http",
         "url": "https://mcp.nirvani.ai/mcp?toolsets=core"
       }
     }
   }
   ```

   Or add it to your user profile from a shell:

   ```bash
   code --add-mcp '{"name":"nirvani","type":"http","url":"https://mcp.nirvani.ai/mcp?toolsets=core"}'
   ```

2. Append [vscode/copilot-instructions.md](vscode/copilot-instructions.md) to `.github/copilot-instructions.md` in your project:

   ```bash
   mkdir -p .github
   curl -fsSL https://raw.githubusercontent.com/Nirvani-Company/nirvani-claude-plugin/main/clients/vscode/copilot-instructions.md >> .github/copilot-instructions.md
   ```

3. Start the server from the MCP view and sign in to Nirvani when VS Code asks.

## Try it

Ask for a workflow in plain words, such as "run my Nirvani morning brief". The assistant calls `nirvani_playbook` for the steps and stops for your yes before any change.
