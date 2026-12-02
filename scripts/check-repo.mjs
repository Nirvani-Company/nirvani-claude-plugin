#!/usr/bin/env node
// Static checks for the Nirvani Claude plugin repository. Node 22, no dependencies.
//
//   node scripts/check-repo.mjs                        every static check; white-label runs when its secret is set
//   node scripts/check-repo.mjs --require-white-label  same, but fail when the white-label secret is missing
//
// The white-label check reads a comma separated list from NIRVANI_FORBIDDEN_TERMS. This repository is
// public and so are its Actions logs, so a hit is reported by file, line and term number, never by the term.
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { ROOT, Report, isBinaryPath, readJson, readText, repoFiles } from "./lib.mjs";
import { GEMINI_COMMANDS_DIR, RULES_PATH, RULE_COPIES, generatedFiles, playbookName, strayGeminiCommands } from "./sync-clients.mjs";

const args = new Set(process.argv.slice(2));
const report = new Report("Repository checks");

const REQUIRED_FILES = [
  "README.md",
  "LICENSE",
  "CHANGELOG.md",
  "SECURITY.md",
  "SUPPORT.md",
  "CONTRIBUTING.md",
  "CODE_OF_CONDUCT.md",
  ".gitignore",
  ".editorconfig",
  ".mcp.json",
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".claude-plugin/icon.png",
  ".github/CODEOWNERS",
  ".github/repository.json",
  ".github/pull_request_template.md",
  ".github/ISSUE_TEMPLATE/config.yml",
  ".github/ISSUE_TEMPLATE/bug_report.yml",
  ".github/ISSUE_TEMPLATE/feature_request.yml",
  "rules/nirvani-rules.md",
  "gemini-extension.json",
  "GEMINI.md",
  "codex/README.md",
  "codex/AGENTS.md",
  "codex/config.toml",
  "clients/README.md",
  "clients/cursor/mcp.json",
  "clients/cursor/nirvani.mdc",
  "clients/vscode/mcp.json",
  "clients/vscode/copilot-instructions.md",
];

const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/;
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twenty-one", "twenty-two", "twenty-three", "twenty-four", "twenty-five", "twenty-six", "twenty-seven", "twenty-eight", "twenty-nine", "thirty"];

function check(name, fn) {
  try {
    const detail = fn();
    report.pass(name, typeof detail === "string" ? detail : "");
  } catch (error) {
    report.fail(name, error.message);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function parseNumber(token) {
  const lower = token.toLowerCase();
  if (/^\d+$/.test(lower)) return Number(lower);
  const index = NUMBER_WORDS.indexOf(lower);
  return index === -1 ? NaN : index;
}

const files = repoFiles();
const textFiles = files.filter((path) => !isBinaryPath(path) && existsSync(resolve(ROOT, path)));

check("Required files present", () => {
  const missing = REQUIRED_FILES.filter((path) => !existsSync(resolve(ROOT, path)));
  assert(missing.length === 0, `missing ${missing.join(", ")}`);
  return `${REQUIRED_FILES.length} files`;
});

let plugin;
let marketplace;
let mcp;
check("Manifests parse as JSON", () => {
  plugin = readJson(".claude-plugin/plugin.json");
  marketplace = readJson(".claude-plugin/marketplace.json");
  mcp = readJson(".mcp.json");
  readJson(".github/repository.json");
  return "plugin.json, marketplace.json, .mcp.json, repository.json";
});

check("Plugin manifest has listing metadata", () => {
  assert(plugin, "plugin.json did not load");
  for (const field of ["name", "version", "description", "homepage", "repository", "license", "privacyPolicyUrl"]) {
    assert(typeof plugin[field] === "string" && plugin[field].trim() !== "", `plugin.json ${field} is missing`);
  }
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(plugin.name), `plugin.json name "${plugin.name}" must be lowercase kebab-case`);
  assert(SEMVER.test(plugin.version), `plugin.json version "${plugin.version}" is not semantic`);
  assert(plugin.author && plugin.author.name && plugin.author.email, "plugin.json author needs name and email");
  for (const field of ["homepage", "privacyPolicyUrl"]) {
    assert(plugin[field].startsWith("https://"), `plugin.json ${field} must be https`);
  }
  assert(/^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(plugin.repository), "plugin.json repository must be https://github.com/<owner>/<repo>");
  assert(plugin.description.length <= 300, `plugin.json description is ${plugin.description.length} characters; keep it at 300 or fewer`);
  return `${plugin.name} ${plugin.version}`;
});

let releaseVersion;
check("Versions agree across manifests and changelog", () => {
  assert(plugin && marketplace, "manifests did not load");
  const entry = (marketplace.plugins ?? []).find((item) => item.name === plugin.name);
  assert(entry, `marketplace.json lists no plugin named "${plugin.name}"`);
  assert(entry.source === "./", `marketplace.json source for "${plugin.name}" must be "./"`);
  assert(entry.version === plugin.version, `marketplace entry version ${entry.version} differs from plugin.json ${plugin.version}`);
  assert(marketplace.metadata?.version === plugin.version, `marketplace metadata.version ${marketplace.metadata?.version} differs from plugin.json ${plugin.version}`);
  for (const field of ["description", "homepage", "repository", "license"]) {
    assert(entry[field] === plugin[field], `marketplace entry ${field} differs from plugin.json`);
  }
  const changelog = readText("CHANGELOG.md");
  const heading = changelog.match(/^## \[(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\] - (\d{4}-\d{2}-\d{2})$/m);
  assert(heading, "CHANGELOG.md has no release heading in the form ## [x.y.z] - YYYY-MM-DD");
  assert(heading[1] === plugin.version, `newest CHANGELOG release is ${heading[1]}, plugin.json says ${plugin.version}`);
  assert(!Number.isNaN(Date.parse(heading[2])), `CHANGELOG date ${heading[2]} is not a valid date`);
  const tag = `${plugin.name}--v${plugin.version}`;
  assert(changelog.includes(`[${plugin.version}]: ${plugin.repository}/releases/tag/${tag}`), `CHANGELOG.md needs the link line [${plugin.version}]: ${plugin.repository}/releases/tag/${tag}`);
  releaseVersion = plugin.version;
  return `${releaseVersion} (tag ${tag})`;
});

check("MCP server reference is a single https endpoint", () => {
  assert(mcp, ".mcp.json did not load");
  const servers = Object.entries(mcp.mcpServers ?? {});
  assert(servers.length >= 1, ".mcp.json defines no servers");
  for (const [name, server] of servers) {
    assert(server.type === "http", `server "${name}" must use type "http" (remote, no local process)`);
    assert(typeof server.url === "string" && server.url.startsWith("https://"), `server "${name}" url must be https`);
    assert(!("command" in server), `server "${name}" must not run a local command`);
    assert(!("headers" in server) && !("env" in server), `server "${name}" must not embed headers or environment values`);
  }
  return servers.map(([name, server]) => `${name} ${server.url}`).join(", ");
});

check("Listing icon is a square PNG between 512 and 2048 px, under 2 MB", () => {
  const path = resolve(ROOT, ".claude-plugin/icon.png");
  const bytes = readFileSync(path);
  const signature = "89504e470d0a1a0a";
  assert(bytes.subarray(0, 8).toString("hex") === signature, "icon.png is not a PNG");
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  assert(width === height, `icon is ${width}x${height}; it must be square`);
  assert(width >= 512 && width <= 2048, `icon is ${width} px; it must be 512 to 2048`);
  const size = statSync(path).size;
  assert(size < 2 * 1024 * 1024, `icon is ${size} bytes; it must be under 2 MB`);
  return `${width}x${height}, ${Math.round(size / 1024)} KB`;
});

// Values a tool argument takes, quoted in code type so the reader passes them exactly. They are not tool names.
const ARGUMENT_VALUES = new Set(["sms_and_email", "bank_transfer", "partially_paid"]);

check("Skills have valid frontmatter", () => {
  const skills = files.filter((path) => /^skills\/[^/]+\/SKILL\.md$/.test(path));
  assert(skills.length > 0, "no skills/<name>/SKILL.md found");
  for (const path of skills) {
    const text = readText(path);
    const match = text.match(/^---\n([\s\S]*?)\n---\n/);
    assert(match, `${path} has no frontmatter block`);
    const name = match[1].match(/^name:\s*(.+)$/m)?.[1].trim();
    const description = match[1].match(/^description:\s*(.+)$/m)?.[1].trim();
    const folder = path.split("/")[1];
    assert(name === folder, `${path} name "${name}" must match its folder "${folder}"`);
    assert(description && description.length >= 40, `${path} description is missing or too short to trigger reliably`);
    assert(description.length <= 1024, `${path} description is ${description.length} characters; the limit is 1024`);
  }
  return skills.join(", ");
});

check("README documents install, tools and every tool the skill names", () => {
  assert(plugin, "plugin.json did not load");
  const readme = readText("README.md");
  const words = readme.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  assert(words >= 40, `README has ${words} words; the directory requires at least 40`);
  const repo = plugin.repository.replace("https://github.com/", "");
  const installLine = `/plugin install ${plugin.name} --marketplace ${repo}`;
  assert(readme.includes(installLine), `README must include the install line: ${installLine}`);
  for (const server of Object.values(mcp?.mcpServers ?? {})) {
    assert(readme.includes(server.url), `README must name the server URL ${server.url}`);
  }
  assert(readme.includes(plugin.privacyPolicyUrl), "README must link the privacy policy URL from plugin.json");

  const documented = new Set([...readme.matchAll(/^\|\s*`([a-z][a-z0-9_]*)`\s*\|/gm)].map((m) => m[1]));
  const claimed = readme.match(/exposes ([A-Za-z-]+|\d+) tools/);
  assert(claimed, 'README must state how many tools the connector exposes ("exposes N tools")');
  const count = parseNumber(claimed[1]);
  assert(count === documented.size, `README says ${claimed[1]} tools but its tables list ${documented.size}`);

  const skillTools = new Set();
  for (const path of files.filter((p) => /^skills\/[^/]+\/SKILL\.md$/.test(p))) {
    const text = readText(path);
    for (const m of text.matchAll(/`([a-z]+_[a-z0-9_]+)`/g)) if (!ARGUMENT_VALUES.has(m[1])) skillTools.add(m[1]);
    const skillCount = text.match(/exposes ([A-Za-z-]+|\d+) tools/);
    if (skillCount) {
      assert(parseNumber(skillCount[1]) === documented.size, `${path} says ${skillCount[1]} tools but README lists ${documented.size}`);
    }
  }
  const undocumented = [...skillTools].filter((tool) => !documented.has(tool));
  assert(undocumented.length === 0, `skill names tools the README does not document: ${undocumented.join(", ")}`);
  return `${words} words, ${documented.size} tools documented`;
});

// The plugin's markdown components. A command's name is its file name; an agent's is its frontmatter name.
const skillFiles = files.filter((path) => /^skills\/[^/]+\/SKILL\.md$/.test(path));
const commandFiles = files.filter((path) => /^commands\/[^/]+\.md$/.test(path));
const agentFiles = files.filter((path) => /^agents\/[^/]+\.md$/.test(path));
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Splits a markdown component into its frontmatter fields and its body. Values are read as plain single-line scalars. */
function component(path) {
  const text = readText(path);
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert(match, `${path} has no frontmatter block`);
  const fields = {};
  for (const line of match[1].split("\n")) {
    const field = line.match(/^([A-Za-z][A-Za-z0-9-]*):\s*(.*)$/);
    assert(field, `${path} frontmatter line is not "key: value": ${line}`);
    const value = field[2].trim();
    const quoted = /^"(.*)"$/.exec(value);
    // An unquoted value holding ": " is not valid YAML, and the loader then drops every field.
    assert(quoted || !value.includes(": "), `${path} frontmatter ${field[1]} holds ": "; reword it or put the value in double quotes`);
    fields[field[1]] = quoted ? quoted[1] : value;
  }
  return { text, fields, body: match[2] };
}

/** Every tool the README's tables document, with the Type column beside it: "Read", "Write", "Write, destructive" and so on. */
function documentedTools() {
  const types = new Map();
  for (const row of readText("README.md").matchAll(/^\|\s*`([a-z][a-z0-9_]*)`\s*\|\s*([^|]+?)\s*\|/gm)) types.set(row[1], row[2]);
  return types;
}

check("Commands and agents have valid frontmatter", () => {
  for (const path of commandFiles) {
    const name = path.slice("commands/".length, -".md".length);
    assert(KEBAB.test(name), `${path} must be named in lowercase kebab-case`);
    const { fields, body } = component(path);
    const description = fields.description ?? "";
    assert(description.length >= 40, `${path} description is missing or too short to tell the commands apart`);
    assert(description.length <= 1024, `${path} description is ${description.length} characters; the limit is 1024`);
    const takesArguments = body.includes("$ARGUMENTS");
    assert(!takesArguments || fields["argument-hint"], `${path} reads $ARGUMENTS but has no argument-hint`);
    assert(takesArguments || !fields["argument-hint"], `${path} has an argument-hint but never reads $ARGUMENTS`);
    assert(body.trim().length >= 200, `${path} has no workflow in its body`);
  }
  for (const path of agentFiles) {
    const file = path.slice("agents/".length, -".md".length);
    assert(KEBAB.test(file), `${path} must be named in lowercase kebab-case`);
    const { fields, body } = component(path);
    assert(fields.name === file, `${path} name "${fields.name}" must match its file name "${file}"`);
    const description = fields.description ?? "";
    assert(description.length >= 40, `${path} description is missing or too short to trigger reliably`);
    assert(description.length <= 1024, `${path} description is ${description.length} characters; the limit is 1024`);
    assert(body.trim().length >= 200, `${path} has no instructions in its body`);
  }
  return `${commandFiles.length} commands, ${agentFiles.length} agents`;
});

/** A markdown body as its paragraphs and list items: a list item is its own block, with its wrapped lines. */
function blocks(body) {
  const out = [];
  let current = [];
  const flush = () => {
    if (current.length) out.push(current.join("\n"));
    current = [];
  };
  for (const line of body.split("\n")) {
    if (line.trim() === "") flush();
    else {
      if (/^\s*(?:[-*]|\d+\.)\s/.test(line)) flush();
      current.push(line);
    }
  }
  flush();
  return out;
}

check("Commands, skills and agents name only documented tools", () => {
  const types = documentedTools();
  assert(types.size > 0, "README documents no tools");
  const unknown = [];
  let named = 0;
  for (const path of [...commandFiles, ...skillFiles, ...agentFiles]) {
    const text = readText(path);
    // Every nirvani_ name wherever it stands, and every snake_case name set in code type.
    const names = new Set([...text.matchAll(/\bnirvani_[a-z0-9_]*[a-z0-9]/g)].map((m) => m[0]));
    for (const m of text.matchAll(/`([a-z]+_[a-z0-9_]+)`/g)) if (!ARGUMENT_VALUES.has(m[1])) names.add(m[1]);
    named += names.size;
    for (const name of names) if (!types.has(name)) unknown.push(`${path}: ${name}`);
  }
  assert(unknown.length === 0, `not in the README's tool tables: ${unknown.join(", ")}`);
  return `${named} tool references in ${commandFiles.length + skillFiles.length + agentFiles.length} files`;
});

const TOOL_NAME = /\bnirvani_[a-z0-9_]*[a-z0-9]/g;

check("Commands confirm each write where they name it, and agents only read", () => {
  const types = documentedTools();
  const toolsIn = (text) => [...new Set([...text.matchAll(TOOL_NAME)].map((m) => m[0]))].filter((name) => types.has(name));
  const isWrite = (name) => types.get(name).startsWith("Write");
  let writing = 0;
  let checked = 0;
  for (const path of commandFiles) {
    const { fields, body } = component(path);
    const writes = toolsIn(body).filter(isWrite);
    // A command that tells the user it only reads must not name a tool that writes.
    if (/\breads only\b/i.test(fields.description ?? "")) {
      assert(writes.length === 0, `${path} is described as reads only but names write tools: ${writes.join(", ")}`);
      assert(/only reads/i.test(body), `${path} is described as reads only but its body does not say it only reads`);
    }
    if (writes.length === 0) continue;
    writing += 1;
    const parts = blocks(body);
    for (const name of writes) {
      const type = types.get(name);
      const needs = [["confirm", /\bconfirm/i]];
      if (type.includes("destructive")) needs.push(["destructive", /\bdestructive\b/i]);
      if (type.includes("admin only")) needs.push(["admin", /\badmin\b/i]);
      // One paragraph or list item must name the tool and carry every word its type calls for.
      const naming = parts.filter((part) => part.includes(name));
      const ok = naming.some((part) => needs.every(([, pattern]) => pattern.test(part)));
      assert(ok, `${path} names ${name} (${type}) but no paragraph or list item that names it also says: ${needs.map(([word]) => word).join(", ")}`);
      checked += 1;
    }
  }
  for (const path of agentFiles) {
    const { body } = component(path);
    const writes = toolsIn(body).filter(isWrite);
    assert(writes.length === 0, `${path} is an agent that only reads but names write tools: ${writes.join(", ")}`);
    const opening = body.trim().split("\n")[0];
    assert(/read-only/i.test(opening), `${path} must open its body with the read-only rule`);
  }
  return `${checked} write tool mentions confirmed in ${writing} of ${commandFiles.length} commands, ${agentFiles.length} agents read only`;
});

// Things one command must never do, whatever else changes in it.
check("Commands keep their hard limits", () => {
  const types = documentedTools();
  const content = "commands/content.md";
  if (commandFiles.includes(content)) {
    const text = readText(content);
    text.split("\n").forEach((line, index) => {
      for (const option of ["publishNow", "scheduleAt"]) {
        assert(!line.includes(option) || /do not pass/i.test(line), `${content}:${index + 1} names ${option} outside a "do not pass" sentence; this command never publishes and never schedules a social post`);
      }
    });
    // A blog post is scheduled with its own tool, only when asked. The social post never is.
    assert(text.includes("The social post is never scheduled here"), `${content} must say that the social post is never scheduled here`);
    assert(/A yes to saving drafts is not a yes to scheduling/.test(text), `${content} must say that a yes to saving drafts is not a yes to scheduling`);
  }

  // The invoice tools whose README row says they create and send in one step. Commands that bill go draft, review, send.
  const readme = readText("README.md");
  const rowOf = (name) => readme.match(new RegExp("^\\|\\s*`" + name + "`.*$", "m"))?.[0] ?? "";
  const sendOnCreate = [...types.keys()].filter((name) => name.includes("invoice") && /send it .*in one step/.test(rowOf(name)));
  assert(sendOnCreate.length > 0, "README no longer marks a tool that creates and sends an invoice in one step; update this check");
  for (const path of ["commands/invoice.md", "commands/quote-to-cash.md", "commands/new-client.md"]) {
    if (!commandFiles.includes(path)) continue;
    const text = readText(path);
    const used = sendOnCreate.filter((name) => text.includes(name));
    assert(used.length === 0, `${path} names ${used.join(", ")}, which creates and sends in one step; this command goes draft, review, send`);
  }

  const mustSay = {
    "commands/quote-to-cash.md": ["One stage per confirmation", "Go draft, review, send, every time"],
    "commands/win-back.md": ["The list is capped at 20 and the checks at 40", "Never batch-send", "enrolls nobody in a workflow or a campaign"],
    "commands/new-client.md": ["A yes to one group is not a yes to the next", "Book only a slot that"],
    "commands/review-replies.md": ["Never say a reply was posted", "They cannot be posted from here", "Never batch-send", "in exchange for changing or removing a review"],
    "commands/customize.md": [
      "One change per yes",
      "Every delete here is permanent",
      "with active false, so the new reminder is saved switched off",
      "show the exact wording, the channel, who receives it and when it goes out",
      "the tool's answer says which applies",
      "Field folders exist here for businesses and custom objects only",
      "cannot be changed after creation",
      "No tool here removes an invoice template or a kind of link between records",
      "never sends a message, charges a card, takes a payment, refunds, cancels a subscription or touches a user or a password",
      "One area that cannot be read never stops the walk",
    ],
  };
  for (const [path, sentences] of Object.entries(mustSay)) {
    if (!commandFiles.includes(path)) continue;
    const text = readText(path);
    for (const sentence of sentences) assert(text.includes(sentence), `${path} lost a rule it must keep: "${sentence}"`);
  }

  // No tool posts a reply on a review site, so the command must never say one was posted from here.
  const reviews = "commands/review-replies.md";
  if (commandFiles.includes(reviews)) {
    readText(reviews).split("\n").forEach((line, index) => {
      const claims = /\b(?:reply|replies|response|responses)\b[^.]*\b(?:was|were|is|are|has been|have been|gets?|will be) (?:posted|published)\b/i.test(line) || /\b(?:post|publish)(?:es|ed|ing)? (?:the|a|each|this|your) (?:reply|replies|response)s? (?:to|on) (?:the|a) (?:review|site)/i.test(line);
      const allowed = /\bnever\b|\bcannot\b|in the workspace/i.test(line);
      assert(!claims || allowed, `${reviews}:${index + 1} reads as if a reply is posted from here; no tool posts a reply on a review site`);
    });
    const { body } = component(reviews);
    const writes = [...new Set([...body.matchAll(TOOL_NAME)].map((m) => m[0]))].filter((name) => types.get(name)?.startsWith("Write"));
    const allowedWrites = ["nirvani_message_send", "nirvani_conversation_update"];
    const extra = writes.filter((name) => !allowedWrites.includes(name));
    assert(extra.length === 0, `${reviews} names ${extra.join(", ")}; it may only send a private message and mark a conversation read`);
  }

  // The customize command sets the workspace up. It names no tool that messages a customer, moves money or changes a team member.
  const customize = "commands/customize.md";
  if (commandFiles.includes(customize)) {
    const { body } = component(customize);
    const writes = [...new Set([...body.matchAll(TOOL_NAME)].map((m) => m[0]))].filter((name) => types.get(name)?.startsWith("Write"));
    const setup = /^nirvani_(tag|custom_field|custom_field_folder|custom_value|pipeline|calendar|calendar_group|calendar_resource|calendar_notification|email_template|invoice_template|product|price|product_collection|trigger_link)_(create|update|delete)$/;
    const extra = writes.filter((name) => !setup.test(name));
    assert(extra.length === 0, `${customize} names ${extra.join(", ")}; it may only create, change and delete the workspace's own setup`);
    for (const line of body.split("\n")) assert(!/nirvani_[a-z_]+_delete/.test(line) || /\bpermanent\b/.test(line), `${customize} names a delete without calling it permanent: ${line.slice(0, 80)}`);
  }

  // Commands that must stay read-only keep the words the read-only check keys on.
  for (const name of ["morning-brief", "week-review", "contact", "setup-check", "owner-report", "deal-desk", "end-of-day", "team-access-review", "month-close", "first-run"]) {
    const path = `commands/${name}.md`;
    if (!commandFiles.includes(path)) continue;
    assert(/\breads only\b/i.test(component(path).fields.description ?? ""), `${path} must be described as "Reads only", so the check that it names no write tool applies`);
  }
  return "content never publishes and schedules only a blog post, billing commands never create and send in one step, review replies are never posted from here, customize changes only the setup of the workspace, ten commands stay read-only";
});

check("README counts of commands, skills and agents match the files", () => {
  const readme = readText("README.md");
  const counted = [
    ["slash commands", commandFiles.length],
    ["skills", skillFiles.length],
    ["agents", agentFiles.length],
  ];
  for (const [what, actual] of counted) {
    // The first place the README puts a number before the word is its count.
    const claim = [...readme.matchAll(new RegExp("\\b([A-Za-z-]+|\\d+) " + what + "\\b", "g"))].find((m) => !Number.isNaN(parseNumber(m[1])));
    assert(claim, `README must say how many ${what} the plugin adds`);
    assert(parseNumber(claim[1]) === actual, `README says ${claim[1]} ${what} but the repository has ${actual}`);
  }
  return counted.map(([what, actual]) => `${actual} ${what}`).join(", ");
});

check("README lists every command, skill and agent", () => {
  const readme = readText("README.md");
  assert(plugin, "plugin.json did not load");
  const missing = [];
  for (const path of commandFiles) {
    const name = path.slice("commands/".length, -".md".length);
    if (!new RegExp("`/" + plugin.name + ":" + name + "[` ]").test(readme)) missing.push(`/${plugin.name}:${name}`);
  }
  for (const path of skillFiles) {
    const name = path.split("/")[1];
    if (!readme.includes("`" + name + "`")) missing.push(name);
  }
  for (const path of agentFiles) {
    const name = path.slice("agents/".length, -".md".length);
    if (!readme.includes("`" + name + "`")) missing.push(name);
  }
  assert(missing.length === 0, `README does not list: ${missing.join(", ")}`);
  return `${commandFiles.length} commands, ${skillFiles.length} skills, ${agentFiles.length} agents`;
});

// The packages for other AI clients: one source for the rules, and nothing that points anywhere but the Nirvani server.
const SERVER_URL = () => Object.values(mcp?.mcpServers ?? {})[0]?.url;

/** A client config may narrow the tool list on the address and nothing else. */
function assertServerAddress(value, where) {
  const base = SERVER_URL();
  assert(typeof value === "string", `${where} has no server address`);
  const url = new URL(value);
  assert(`${url.origin}${url.pathname}` === base, `${where} points at ${url.origin}${url.pathname}, not ${base}`);
  for (const key of url.searchParams.keys()) assert(["toolsets", "mode"].includes(key), `${where} carries the parameter "${key}"; only toolsets and mode are allowed`);
  assert(url.username === "" && url.password === "" && url.hash === "", `${where} must be a plain address`);
}

function assertNoLocalProcess(server, where) {
  for (const key of ["command", "args", "env", "headers", "cwd"]) assert(!(key in server), `${where} must not set "${key}": the server is remote and needs no secret in a file`);
}

check("Client rule files hold the canonical rules word for word", () => {
  const rules = readText(RULES_PATH).trim();
  assert(rules.length >= 500, `${RULES_PATH} is too short to be the core rules`);
  for (const path of RULE_COPIES) {
    assert(existsSync(resolve(ROOT, path)), `${path} is missing; run node scripts/sync-clients.mjs`);
    assert(readText(path).includes(rules), `${path} does not hold ${RULES_PATH} word for word; run node scripts/sync-clients.mjs`);
  }
  return `${RULE_COPIES.length} copies of ${RULES_PATH}`;
});

check("Generated client files are up to date", () => {
  const expected = generatedFiles();
  const stale = [...expected].filter(([path, content]) => !existsSync(resolve(ROOT, path)) || readText(path) !== content).map(([path]) => path);
  assert(stale.length === 0, `out of date, run node scripts/sync-clients.mjs: ${stale.join(", ")}`);
  const stray = strayGeminiCommands();
  assert(stray.length === 0, `no slash command stands behind: ${stray.join(", ")}`);
  const toml = [...expected.keys()].filter((path) => path.startsWith(`${GEMINI_COMMANDS_DIR}/`));
  assert(toml.length === commandFiles.length, `${toml.length} Gemini CLI commands for ${commandFiles.length} slash commands`);
  for (const path of toml) {
    const text = readText(path);
    const command = path.slice(GEMINI_COMMANDS_DIR.length + 1, -".toml".length);
    assert(text.includes("nirvani_playbook") && text.includes(`name "${playbookName(command)}"`), `${path} does not fetch the ${playbookName(command)} playbook`);
    // Gemini CLI runs !{...} as a shell command and reads @{...} as a file.
    assert(!text.includes("!{") && !text.includes("@{"), `${path} holds !{ or @{, which Gemini CLI would run or read`);
    assert(/^description = ".+"$/m.test(text) && /^prompt = """$/m.test(text), `${path} needs a description and a prompt`);
  }
  return `${expected.size} files, ${toml.length} Gemini CLI commands`;
});

check("Core rules name real tools, the admin only tools and every playbook", () => {
  const types = documentedTools();
  const rules = readText(RULES_PATH);
  const names = [...new Set([...rules.matchAll(TOOL_NAME)].map((m) => m[0]))];
  const unknown = names.filter((name) => !types.has(name));
  assert(unknown.length === 0, `${RULES_PATH} names tools the README does not document: ${unknown.join(", ")}`);
  const adminRule = rules.split("\n").find((line) => /for a workspace admin only/.test(line)) ?? "";
  const listed = [...adminRule.matchAll(TOOL_NAME)].map((m) => m[0]).filter((name) => types.get(name).includes("admin only")).sort();
  const admin = [...types].filter(([, type]) => type.includes("admin only")).map(([name]) => name).sort();
  assert(JSON.stringify(listed) === JSON.stringify(admin), `${RULES_PATH} must list exactly the README's admin only tools; missing: ${admin.filter((name) => !listed.includes(name)).join(", ") || "none"}`);
  const playbooks = commandFiles.map((path) => playbookName(path.slice("commands/".length, -".md".length)));
  const playbookRule = rules.split("\n").find((line) => line.includes("The names:")) ?? "";
  const given = playbookRule.slice(playbookRule.indexOf("The names:") + "The names:".length).replace(/\.\s*$/, "").split(",").map((name) => name.trim()).filter(Boolean);
  assert(JSON.stringify([...given].sort()) === JSON.stringify([...playbooks].sort()), `${RULES_PATH} must name exactly the ${playbooks.length} playbooks behind the slash commands`);
  const count = rules.match(/has (\d+) ready-made workflows/);
  assert(count && Number(count[1]) === playbooks.length, `${RULES_PATH} must say "has ${playbooks.length} ready-made workflows"`);
  for (const phrase of ["Confirm before any write", "One yes per item", "drafted and shown before it is sent", "never summed across currencies", "never guess one"]) {
    assert(rules.includes(phrase), `${RULES_PATH} lost a core rule: "${phrase}"`);
  }
  return `${names.length} tools, ${admin.length} admin only, ${playbooks.length} playbooks`;
});

check("Client packages point only at the Nirvani server", () => {
  assert(plugin && mcp, "manifests did not load");
  const gemini = readJson("gemini-extension.json");
  const known = ["name", "version", "description", "mcpServers", "contextFileName"];
  const extra = Object.keys(gemini).filter((key) => !known.includes(key));
  assert(extra.length === 0, `gemini-extension.json has fields this check does not know: ${extra.join(", ")}`);
  assert(gemini.name === plugin.name, `gemini-extension.json name "${gemini.name}" must be "${plugin.name}", so its commands are /${plugin.name}:<name>`);
  assert(gemini.version === plugin.version, `gemini-extension.json version ${gemini.version} differs from plugin.json ${plugin.version}`);
  assert(typeof gemini.description === "string" && gemini.description.length >= 40, "gemini-extension.json needs a description");
  assert(gemini.contextFileName === "GEMINI.md", 'gemini-extension.json contextFileName must be "GEMINI.md"');
  const geminiServers = Object.entries(gemini.mcpServers ?? {});
  assert(geminiServers.length === 1, "gemini-extension.json must define exactly one server");
  for (const [name, server] of geminiServers) {
    assertNoLocalProcess(server, `gemini-extension.json server "${name}"`);
    assert(!("url" in server), `gemini-extension.json server "${name}" must use httpUrl; Gemini CLI reads url as an SSE endpoint`);
    assertServerAddress(server.httpUrl, `gemini-extension.json server "${name}"`);
  }

  const cursor = readJson("clients/cursor/mcp.json");
  const cursorServers = Object.entries(cursor.mcpServers ?? {});
  assert(cursorServers.length === 1, "clients/cursor/mcp.json must define exactly one server");
  for (const [name, server] of cursorServers) {
    assertNoLocalProcess(server, `clients/cursor/mcp.json server "${name}"`);
    assertServerAddress(server.url, `clients/cursor/mcp.json server "${name}"`);
  }

  const vscode = readJson("clients/vscode/mcp.json");
  const vscodeServers = Object.entries(vscode.servers ?? {});
  assert(vscodeServers.length === 1, "clients/vscode/mcp.json must define exactly one server");
  for (const [name, server] of vscodeServers) {
    assertNoLocalProcess(server, `clients/vscode/mcp.json server "${name}"`);
    assert(server.type === "http", `clients/vscode/mcp.json server "${name}" must use type "http"`);
    assertServerAddress(server.url, `clients/vscode/mcp.json server "${name}"`);
  }

  const codex = readText("codex/config.toml");
  assert(/^\[mcp_servers\.[a-z0-9_-]+\]$/m.test(codex), "codex/config.toml must hold one [mcp_servers.<name>] table");
  const codexUrl = codex.match(/^url = "([^"]+)"$/m)?.[1];
  assertServerAddress(codexUrl, "codex/config.toml");
  assert(!/^\s*(?:command|args|bearer_token|http_headers)\b/m.test(codex), "codex/config.toml must not run a command or hold a token or headers");

  // Every Nirvani server address in the client pages is the server, with at most a toolset or mode on it.
  const pages = ["codex/README.md", "clients/README.md"];
  const host = new URL(SERVER_URL()).host;
  const documented = documentedTools().size;
  for (const path of pages) {
    const text = readText(path);
    for (const match of text.matchAll(/https:\/\/[^\s)<>"'`|]+/g)) {
      const address = match[0].replace(/[.,;:]+$/, "");
      if (new URL(address).host === host) assertServerAddress(address, `${path} (${address})`);
    }
    for (const match of text.matchAll(/\b(?:all|of) (\d+)\b/g)) assert(Number(match[1]) === documented, `${path} says ${match[1]} tools but the README lists ${documented}`);
    assert(/Verification status:/.test(text), `${path} must state its verification status`);
  }

  // The Cursor install link carries the same server entry as the config file beside it.
  const link = readText("clients/README.md").match(/cursor:\/\/anysphere\.cursor-deeplink\/mcp\/install\?name=([a-z0-9-]+)&config=([A-Za-z0-9+/=]+)/);
  if (link) {
    assert(link[1] === cursorServers[0][0], `the Cursor install link names "${link[1]}", the config file "${cursorServers[0][0]}"`);
    const decoded = JSON.parse(Buffer.from(link[2], "base64").toString("utf8"));
    assert(JSON.stringify(decoded) === JSON.stringify(cursorServers[0][1]), "the Cursor install link does not carry the server entry of clients/cursor/mcp.json");
  }

  // A root AGENTS.md would instruct agents working on this repository, not the people who install from it.
  assert(!existsSync(resolve(ROOT, "AGENTS.md")), "AGENTS.md at the root is read as instructions for work on this repository; the rules for users are in codex/AGENTS.md");

  const readme = readText("README.md");
  assert(readme.includes("## Use with other AI clients"), 'README needs the section "Use with other AI clients"');
  for (const path of ["rules/nirvani-rules.md", "codex/README.md", "clients/README.md", "gemini-extension.json", "GEMINI.md"]) {
    assert(readme.includes(path), `README's section on other AI clients must name ${path}`);
  }
  return "Gemini CLI, Codex, Cursor, VS Code";
});

check("Repository settings file is well formed", () => {
  const settings = readJson(".github/repository.json");
  assert(typeof settings.description === "string" && settings.description.length > 0 && settings.description.length <= 350, "description must be 1 to 350 characters");
  assert(typeof settings.homepage === "string" && settings.homepage.startsWith("https://"), "homepage must be https");
  assert(Array.isArray(settings.topics) && settings.topics.length > 0 && settings.topics.length <= 20, "topics must list 1 to 20 entries");
  for (const topic of settings.topics) {
    assert(/^[a-z0-9][a-z0-9-]{0,49}$/.test(topic), `topic "${topic}" must be lowercase letters, digits and hyphens, 50 characters at most`);
  }
  assert(new Set(settings.topics).size === settings.topics.length, "topics contain duplicates");
  return `${settings.topics.length} topics`;
});

const EM_DASH = String.fromCharCode(0x2014);
check("No em dashes", () => {
  const hits = [];
  for (const path of textFiles) {
    readText(path).split("\n").forEach((line, index) => {
      if (line.includes(EM_DASH)) hits.push(`${path}:${index + 1}`);
    });
  }
  assert(hits.length === 0, hits.join(", "));
  return `${textFiles.length} files`;
});

// Built from parts so this file does not match its own patterns.
const PLACEHOLDER = new RegExp(["\\bT" + "ODO\\b", "\\bFIX" + "ME\\b", "\\bT" + "BD\\b", "INSERT " + "HERE", "REPLACE " + "WITH YOUR", "lorem " + "ipsum"].join("|"), "i");
check("No placeholders", () => {
  const hits = [];
  for (const path of textFiles) {
    readText(path).split("\n").forEach((line, index) => {
      if (PLACEHOLDER.test(line)) hits.push(`${path}:${index + 1}`);
    });
  }
  assert(hits.length === 0, hits.join(", "));
  return `${textFiles.length} files`;
});

const SECRET_PATTERNS = [
  ["GitHub token", /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b/],
  ["GitHub fine-grained token", /\bgithub_pat_[A-Za-z0-9_]{60,}\b/],
  ["Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["Slack token", /\bxox[abpr]-[A-Za-z0-9-]{10,}/],
  ["Private key", /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/],
  ["Bearer token", /\bBearer\s+[A-Za-z0-9._~+/=-]{32,}/],
];
check("No secrets", () => {
  const hits = [];
  for (const path of textFiles) {
    readText(path).split("\n").forEach((line, index) => {
      for (const [label, pattern] of SECRET_PATTERNS) {
        if (pattern.test(line)) hits.push(`${path}:${index + 1} (${label})`);
      }
    });
  }
  assert(hits.length === 0, hits.join(", "));
  return `${textFiles.length} files, ${SECRET_PATTERNS.length} patterns`;
});

// Same contract as the connector's page tests: each comma separated entry is a case-insensitive
// pattern, so the secret's owner can add word boundaries where a short name needs them.
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const forbidden = (process.env.NIRVANI_FORBIDDEN_TERMS ?? "")
  .split(",")
  .map((term) => term.trim())
  .filter(Boolean)
  .map((term) => {
    try {
      return new RegExp(term, "i");
    } catch {
      return new RegExp(escapeRegExp(term), "i");
    }
  });
if (forbidden.length === 0) {
  if (args.has("--require-white-label")) {
    report.fail("White-label firewall", "NIRVANI_FORBIDDEN_TERMS is empty or not available to this run");
  } else {
    report.skip("White-label firewall", "NIRVANI_FORBIDDEN_TERMS not set; CI runs this check");
  }
} else {
  check("White-label firewall", () => {
    const hits = [];
    for (const path of files) {
      const content = isBinaryPath(path) ? "" : readText(path);
      const lines = [path, ...content.split("\n")];
      lines.forEach((line, index) => {
        forbidden.forEach((pattern, termIndex) => {
          if (pattern.test(line)) {
            hits.push(index === 0 ? `${path} (file name, term ${termIndex + 1})` : `${path}:${index} (term ${termIndex + 1})`);
          }
        });
      });
    }
    assert(hits.length === 0, hits.join(", "));
    return `${files.length} files, ${forbidden.length} terms`;
  });
}

report.finish();
