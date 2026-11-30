# Contributing

This repository is the published Nirvani plugin for Claude. Nirvani Company maintains it. Bug reports and feature requests are welcome through [issues](https://github.com/Nirvani-Company/nirvani-claude-plugin/issues/new/choose). Code changes are made by the Nirvani team; an outside pull request is reviewed and, if accepted, re-created by a maintainer so it runs the full check suite.

## Repository layout

| Path | Purpose |
| --- | --- |
| `.claude-plugin/plugin.json` | Plugin manifest: name, version, listing metadata. |
| `.claude-plugin/marketplace.json` | Marketplace manifest, so Claude Code installs the plugin from this repository. |
| `.claude-plugin/icon.png` | Listing icon, 1024 by 1024 PNG. The directory keeps the first icon it receives, so it does not change. |
| `.mcp.json` | The remote MCP server the plugin connects to. |
| `commands/*.md` | Slash commands, one workflow each: which tools to call, in what order, what to show, and where to stop for confirmation. The file name is the command name. |
| `skills/nirvani-workspace/SKILL.md` | The core skill: the rules that apply to every Nirvani task. |
| `skills/nirvani-*/SKILL.md` | Topic skills Claude loads by area: sales, inbox, scheduling, billing, marketing, reports and automations. They cross-reference each other by name instead of repeating text. |
| `agents/*.md` | Agents that only read, for heavier analysis. They name read tools only and carry no `tools` field; the read-only rule opens each body. It is an instruction backed by the repository check, not a technical lock. |
| `rules/nirvani-rules.md` | The core rules for every other AI client, in one place. Edit this file, never a copy. |
| `gemini-extension.json`, `GEMINI.md`, `commands/nirvani/*.toml` | The Gemini CLI extension: manifest, context file and one command per slash command. The context file and the commands are generated. |
| `codex/` | The Codex package: config snippet, a README, and a generated `AGENTS.md`. |
| `clients/` | The Cursor and VS Code packages: config snippets, a README, and generated rule files. |
| `scripts/` | Dependency-free checks that CI runs, and `sync-clients.mjs`, which writes the generated files. |
| `.github/repository.json` | Repository description, homepage, topics and security settings, applied by the Repository settings workflow. |

## Rules for every change

1. Branch from `main`. Never commit to `main` directly.
2. One change per commit, with a message that says what changed and why.
3. Open a pull request using the template. CODEOWNERS review is required.
4. Every check in the CI workflow passes. A pull request is not ready while a check is red.
5. No em dashes in any file. Never name an upstream platform provider in any file; the white-label check enforces it. No secrets, tokens, or customer data anywhere.
6. After changing `rules/nirvani-rules.md`, or adding, renaming or re-describing a command, run `node scripts/sync-clients.mjs`. It rewrites `GEMINI.md`, `codex/AGENTS.md`, the Cursor and VS Code rule files and the Gemini CLI commands. The repository checks fail when one of them is out of date.
7. Commands, skills and agents are plain markdown. Every `nirvani_` tool they name is in the README's tool tables. In a command, each write tool is confirmed, and called destructive or admin only where it is, in the same paragraph or list item that names it. A command described as reads only names no write tool, and an agent names read tools only. The repository checks enforce all of this.

## Versioning

Follow [Semantic Versioning](https://semver.org):

| Change | Bump |
| --- | --- |
| Wording fixes in the README, a skill, a command or an agent that do not change behavior | Patch |
| New skill guidance, a new command, skill or agent, new tool coverage, new listing metadata | Minor |
| Removed tools, renamed plugin, changed server URL, or anything that breaks an existing install | Major |

A versioned change updates `version` in `.claude-plugin/plugin.json`, the plugin entry and `metadata.version` in `.claude-plugin/marketplace.json`, and `gemini-extension.json`, and adds a dated section at the top of `CHANGELOG.md`. CI fails when they disagree.

## Releasing

Releases are automatic. When a merge to `main` carries a version with no release yet, the Release workflow validates the plugin, creates the tag `nirvani--v<version>`, and publishes a GitHub release with that version's changelog section. Nobody tags by hand.

## Running the checks

From a Codespace or any Node 22 environment:

```bash
node scripts/check-repo.mjs
```

```bash
node scripts/check-live.mjs
```

```bash
node scripts/sync-clients.mjs --check
```

```bash
npx --yes @anthropic-ai/claude-code@2.1.330 plugin validate . --strict --profile directory
```

The white-label check needs the `NIRVANI_FORBIDDEN_TERMS` secret and runs in CI only.
