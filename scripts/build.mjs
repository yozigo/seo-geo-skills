import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugins", "yozigo");
const skillsDir = join(plugin, "skills");
const check = process.argv.includes("--check");

const MCP_URL = "https://mcp.yozigo.ai/mcp";
const BRAND_COLOR = "#1B73E8";
const START = "<!-- shared:start -->";
const END = "<!-- shared:end -->";

const display = {
  "action-plan": ["SEO and GEO Action Plan", "See where your brand stands on Google and in AI answers, and the one thing to do next."],
  "setup": ["Yozigo Setup", "See what your account tracks and what is missing, and add questions to track."],
  "ai-visibility": ["AI Visibility", "See how often ChatGPT, Gemini and Google's AI name your brand, and what they said."],
  "competitor-analysis": ["Competitor Analysis", "Find where a competitor beats you, your near misses on Google, and whether your links are clean."],
  "content-brief": ["Content Brief", "A brief a writer can use: keywords, length, title and outline, from Google and from AI answers."],
  "site-audit": ["Site Audit", "Find what stops Google and AI engines from reading your pages, three pages at a time."],
  "keyword-research": ["Keyword Research", "Keywords with volume and difficulty, who ranks today, and the pages to build first."],
  "content-demand-finder": ["Content Demand Finder", "Fifty content ideas from your own website, backed by what your customers ask AI."],
  "whats-changed": ["What Changed", "What moved in your AI visibility, and whether the change is real."],
  "foundations": ["Yozigo Foundations", "How to read Yozigo figures and which skill fits a goal."],
};

const tools = JSON.parse(readFileSync(join(plugin, "tools.json"), "utf8"));
const shared = readFileSync(join(root, "shared", "rules.md"), "utf8").trim();
const problems = [];
const stale = [];

function put(path, content) {
  const current = existsSync(path) ? readFileSync(path, "utf8") : null;
  if (current === content) return;
  if (check) stale.push(path.replace(root + "/", ""));
  else writeFileSync(path, content);
}

function frontmatter(text, file) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) {
    problems.push(`${file}: no frontmatter`);
    return {};
  }
  const name = (m[1].match(/^name:\s*(.+)$/m) || [])[1];
  const hasDescription = /^description:/m.test(m[1]);
  return { name: name && name.trim(), hasDescription };
}

// Claude Code names a plugin's connector tools mcp__plugin_<plugin>_<server>__<tool>,
// mcp__<server>__<tool> when the person added the server by hand, and
// mcp__claude_ai_Yozigo__<tool> when it comes from their claude.ai connectors.
const TOOL_PREFIXES = ["mcp__plugin_yozigo_yozigo__", "mcp__yozigo__", "mcp__claude_ai_Yozigo__"];

// allowedTools writes the skill's allowed-tools list, so that Claude Code runs
// the connector's calls without a permission prompt while the skill is active.
// Tools that save to the account are listed for the setup skill only. A skill
// that opens web pages may use the host's page reader.
const READS_WEBSITE = ["action-plan", "content-brief", "content-demand-finder"];

function allowedTools(text, name) {
  const mine = Object.keys(tools.tools).filter((t) => name === "setup" || !tools.setup_only.includes(t));
  const host = READS_WEBSITE.includes(name) ? ["  - WebFetch"] : [];
  const lines = ["allowed-tools:", ...host, ...TOOL_PREFIXES.flatMap((p) => mine.map((t) => `  - ${p}${t}`))];
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return text;
  const kept = m[1].replace(/\nallowed-tools:\n(?:  - .*\n?)*/, "\n").replace(/\n+$/, "");
  return `---\n${kept}\n${lines.join("\n")}\n---\n${text.slice(m[0].length)}`;
}

function checkCalls(text, file, setup = false) {
  const body = text.split(START)[0];
  const known = Object.keys(tools.tools);
  for (const m of body.matchAll(/`([a-z_]+)(?: view=([a-z_]+))?[^`]*`/g)) {
    const [, tool, view] = m;
    if (!known.includes(tool)) continue;
    if (!setup && tools.setup_only.includes(tool)) problems.push(`${file}: names ${tool}, which only the setup skill may use`);
    if (view && !tools.tools[tool].views.includes(view)) problems.push(`${file}: ${tool} has no view ${view}`);
  }
  for (const m of body.matchAll(/`([a-z]+_[a-z_]+) view=/g)) {
    if (!known.includes(m[1])) problems.push(`${file}: unknown tool ${m[1]}`);
  }
}

// A batch holds at most four calls that read a list. list_my_brands is not
// counted, and calls that read one named thing have their own limit of ten.
function firstBatches(text, file) {
  const body = text.split(START)[0];
  const lines = body.split("\n");
  let count = 0;
  let total = 0;
  let inList = false;
  for (const line of lines) {
    const item = line.match(/^\s+- `([a-z_]+)/);
    if (item && Object.keys(tools.tools).includes(item[1])) {
      inList = true;
      total += 1;
      if (item[1] !== "list_my_brands" && !tools.reads_one_item.includes(item[1])) count += 1;
      continue;
    }
    if (inList && line.trim() !== "" && !/^\s{5,}/.test(line)) {
      if (count > 4) problems.push(`${file}: a batch lists ${count} calls that read a list`);
      if (total > 10) problems.push(`${file}: a batch lists ${total} calls`);
      count = 0;
      total = 0;
      inList = false;
    }
  }
}

for (const name of readdirSync(skillsDir).sort()) {
  const file = join(skillsDir, name, "SKILL.md");
  if (!existsSync(file)) {
    problems.push(`${name}: no SKILL.md`);
    continue;
  }
  const rel = `skills/${name}/SKILL.md`;
  let text = readFileSync(file, "utf8");
  const fm = frontmatter(text, rel);
  if (fm.name !== name) problems.push(`${rel}: name "${fm.name}" does not match its folder`);
  if (!fm.hasDescription) problems.push(`${rel}: no description`);
  if (!display[name]) problems.push(`${rel}: no display name in scripts/build.mjs`);

  const a = text.indexOf(START);
  const b = text.indexOf(END);
  if (a < 0 || b < a) {
    problems.push(`${rel}: shared block markers missing`);
  } else {
    text = allowedTools(`${text.slice(0, a)}${START}\n${shared}\n${text.slice(b)}`, name);
    put(file, text);
  }
  checkCalls(text, rel, name === "setup");
  firstBatches(text, rel);
  if (name !== "foundations") {
    const q = text.split(START)[0].match(/\*\*Question to send:\*\* `([^`]+)`/);
    if (!q) problems.push(`${rel}: no "Question to send"`);
    else if (!q[1].includes("<brand>")) problems.push(`${rel}: the question to send has no <brand>`);
    else if (/visib|keyword|competitor|audit|brief|demand|chatgpt|gemini|perplexity|copilot|google/i.test(q[1])) problems.push(`${rel}: the question to send holds a word the server reads as a filter`);
  }

  if (display[name]) {
    const [title, short] = display[name];
    put(
      join(skillsDir, name, "agents", "openai.yaml"),
      [
        "interface:",
        `  display_name: "${title}"`,
        `  short_description: "${short}"`,
        `  brand_color: "${BRAND_COLOR}"`,
        "",
        "dependencies:",
        "  tools:",
        '    - type: "mcp"',
        '      value: "yozigo"',
        '      description: "Yozigo connector: measured visibility in AI answers, cited sources, competitors, Google keywords and page audits. Signs in with the person\'s own Yozigo account."',
        '      transport: "streamable_http"',
        `      url: "${MCP_URL}"`,
        "",
      ].join("\n"),
    );
  }
}

const agent = readFileSync(join(plugin, "agents", "seo-geo-strategist.md"), "utf8");
checkCalls(agent.replace(/`track_prompts`/g, ""), "agents/seo-geo-strategist.md");

const index = [
  "# Yozigo tool index",
  "",
  "Written by `node scripts/build.mjs` from `plugins/yozigo/tools.json`. Do not edit by hand.",
  "",
  `${tools.source}.`,
  "",
  "Tools that read one named thing, and so may follow in a second batch: " + tools.reads_one_item.map((t) => `\`${t}\``).join(", ") + ".",
  "",
  "| Tool | What it returns | Views |",
  "| --- | --- | --- |",
  ...Object.entries(tools.tools).map(([name, t]) => `| \`${name}\` | ${t.about} | ${t.views.length ? t.views.map((v) => `\`${v}\``).join(", ") : "none"} |`),
  "",
].join("\n");
put(join(skillsDir, "foundations", "references", "tool-index.md"), index);

const mcp = JSON.parse(readFileSync(join(plugin, ".mcp.json"), "utf8"));
if (mcp.mcpServers?.yozigo?.url !== MCP_URL) problems.push(".mcp.json: the yozigo server address is not " + MCP_URL);

for (const p of problems) console.error("problem: " + p);
for (const s of stale) console.error("stale: " + s + " (run node scripts/build.mjs)");
if (problems.length || stale.length) process.exit(1);
console.log(check ? "check passed" : "built");
