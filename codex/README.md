# Nirvani for Codex

Connect Codex to the Nirvani MCP server and give it the Nirvani core rules. Two parts: the server entry, and the guidance file.

**Verification status:** the config keys (`[mcp_servers.<name>]`, `url`, `bearer_token_env_var`) and the commands (`codex mcp add --url`, `codex mcp login`) were read from the Codex source on 2026-11-30: its config schema and its `mcp` command. Codex's documentation site could not be reached that day, and none of this was run in Codex by us. Where Codex reads `AGENTS.md` from is stated from its public description and was not checked again.

## 1. Add the server

Either run:

```bash
codex mcp add nirvani --url "https://mcp.nirvani.ai/mcp?toolsets=core"
codex mcp login nirvani
```

Or add the table in [config.toml](config.toml) to `~/.codex/config.toml` yourself and then run `codex mcp login nirvani`:

```toml
[mcp_servers.nirvani]
url = "https://mcp.nirvani.ai/mcp?toolsets=core"
```

`codex mcp login nirvani` opens the Nirvani sign-in page in your browser. Sign in with your work email, pick your workspace, and allow the permissions you want.

If your Codex version refuses the `url` key or has no `mcp login`, update Codex; older versions handled remote servers differently.

### Which address

- `?toolsets=core` is the everyday set, under 40 tools: contacts, deals, tasks, conversations, the calendar and the five everyday reports. It is the address to start with.
- Join more areas with commas, such as `?toolsets=core,money`. The areas are sales, inbox, scheduling, money, records, marketing, setup, admin, reports and automations. The admin area holds the owner controls, which answer a workspace admin only.
- Leave the parameter out for all 232 tools.
- `?mode=read` lists the read tools only.

Toolsets and `mode=read` are a convenience filter on what this connection lists, not an access control. The same sign-in works on the plain address. For a connection that must not write, leave write access off at sign-in.

### Without a browser

For an agent with no browser, Nirvani issues a connection key on request (see Support in the [main README](../README.md#support)). Put it in an environment variable and name that variable in the config. Never write the key itself into a file:

```toml
[mcp_servers.nirvani]
url = "https://mcp.nirvani.ai/mcp?toolsets=core"
bearer_token_env_var = "NIRVANI_CONNECTION_KEY"
```

## 2. Add the guidance

[AGENTS.md](AGENTS.md) in this folder holds the Nirvani core rules: ids come from lookup tools, confirm before any write, one yes per item, a message is drafted and shown before it is sent, destructive and admin only tools are named as such, a bulk change starts as a dry run and takes 50 records at most, a message a calendar sends by itself is shown word for word before it is added or changed, and amounts are never summed across currencies. It also tells Codex to call `nirvani_playbook` for the 26 ready-made workflows.

Codex reads `AGENTS.md` from the project it is working in, not from this repository. That is why the file sits in this folder and not at the repository root: a root `AGENTS.md` here would only instruct agents that work on this repository's own files. Add the rules where you use Codex:

- For one project, append them to the `AGENTS.md` at that project's root:

  ```bash
  curl -fsSL https://raw.githubusercontent.com/Nirvani-Company/nirvani-claude-plugin/main/codex/AGENTS.md >> AGENTS.md
  ```

- For every project, append them to your own Codex instructions file:

  ```bash
  curl -fsSL https://raw.githubusercontent.com/Nirvani-Company/nirvani-claude-plugin/main/codex/AGENTS.md >> ~/.codex/AGENTS.md
  ```

The file is generated from [rules/nirvani-rules.md](../rules/nirvani-rules.md), the one source for every client's copy, and the repository checks fail when it differs.

## 3. Try it

Ask for a workflow in plain words, such as "run my Nirvani morning brief" or "we just got a new lead: Dana Ortiz, dana@example.com". Codex calls `nirvani_playbook` for the steps and stops for your yes before any change.
