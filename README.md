# SEO and GEO skills by Yozigo

Skills and a Claude Code plugin for [Yozigo](https://yozigo.ai). They let an AI
assistant work on both sides of search with real figures. **SEO:** keywords,
who ranks, near misses, competitors, backlinks and spam links, site problems,
page speed. **GEO:** how often ChatGPT, Gemini and Google's AI name your brand,
who they name instead, and which websites they cite. Then what to write and
what to fix, for both.

The skills are plain [agent skills](https://agentskills.io): one folder per
skill with a `SKILL.md`. Setup for each place is below: [Claude Code](#claude-code),
[claude.ai](#claudeai), [ChatGPT](#chatgpt-chatgptcom) and
[Codex and other agents](#codex-and-other-agents).

## What you need

A Yozigo account with a brand set up. Create one at
https://accounts.yozigo.ai/signup. If you run a skill without an account, it
tells you so and stops; it does not guess.

One skill, `content-demand-finder`, also works with no account. In that mode it
reasons from your business description and states no figures.

## Install

### Claude Code

```
/plugin marketplace add yozigo/seo-geo-skills
/plugin install yozigo
```

Restart Claude Code. The plugin adds the Yozigo connector. Run `/mcp`, choose
`yozigo`, and sign in with your Yozigo account. There is no key to paste.

To try it from a local copy of this repository:

```
claude plugin marketplace add /path/to/seo-geo-skills
claude plugin install yozigo@yozigo
```

### claude.ai

Plugins work in web chat on every plan.

1. Turn on code execution, which skills need: **Settings > Capabilities**.
2. Open **Customize > Plugins**, choose **Add > Add marketplace > Add from a
   repository**, enter `yozigo/seo-geo-skills`, then add the **Yozigo** plugin.
3. Open **Customize > Connectors**. If Yozigo is not listed, choose
   **+ Add > Add custom connector** and enter `https://mcp.yozigo.ai/mcp`.
   Sign in with your Yozigo account.
4. In a new chat, open **+ > Connectors**, switch Yozigo on, and ask: "What
   should example.com do first?", with your own website

On Team and Enterprise, an owner adds the connector first, in **Organization
settings > Connectors**; each member then connects their own account. A free
Claude account can hold one custom connector.

The `seo-geo-strategist` agent does not run in web chat. Use Claude Code or
Cowork for the full review, or start with the action plan skill.

Claude's own guides: [plugins](https://support.claude.com/en/articles/13837440-use-plugins-in-claude),
[custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

### ChatGPT (chatgpt.com)

OpenAI offers custom servers and skill uploads on **ChatGPT Business,
Enterprise and Edu**, on the web. It does not list Free, Plus or Pro for them.
On Business, only an admin or owner can add the server; on Enterprise and Edu,
an admin can allow members to.

1. **Connect Yozigo.** Open **Plugins**, press **+**, and choose **Add custom
   MCP server**. Name it `Yozigo`, enter `https://mcp.yozigo.ai/mcp`, choose
   OAuth as the sign-in, accept the notice, and choose **Create as a plugin**.
   Install it and sign in with your Yozigo account.
2. **Add the skills.** Download this repository (**Code > Download ZIP**) and
   unzip it. Each folder in `plugins/yozigo/skills/` is one skill: zip the
   folder you want. In ChatGPT, open **Plugins > Plugin Directory > Skills**,
   then **Add > Upload from your computer**. Start with `action-plan`,
   `keyword-research` and `ai-visibility`. ChatGPT scans a skill before you
   can use it.
3. **Ask.** Start a new chat, type `@`, choose Yozigo, and ask: "What should
   example.com do first?", with your own website

The `seo-geo-strategist` agent is for Claude Code and Cowork and is not
part of the ChatGPT setup.

OpenAI's own guides: [custom MCP servers](https://help.openai.com/en/articles/12584461-developer-mode-and-full-mcp-connectors-in-chatgpt-beta),
[skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).

Menu names on both sites were checked against these guides on 28 December 2026
and can change.

### Codex and other agents

```
git clone https://github.com/yozigo/seo-geo-skills
cp -R seo-geo-skills/plugins/yozigo/skills/* ~/.agents/skills/
```

Then add the connector at `https://mcp.yozigo.ai/mcp`.

## No permission prompts

Each skill lists the Yozigo tools it uses in its `allowed-tools`, so Claude
Code runs them without asking while the skill is active. To allow them
outside a skill as well, add one line to `permissions.allow` in your Claude
Code settings:

```json
"mcp__plugin_yozigo_yozigo__*"
```

When you type a skill's command (`/yozigo:action-plan`), nothing is asked.
When you ask in your own words and Claude picks a Yozigo skill by itself,
Claude Code asks once whether it may use that skill; choose "always allow".
A plugin cannot switch that question off for you.

ChatGPT and claude.ai ask in their own way the first time a tool runs; choose
"Always allow" there.

## Skills

| Command | What it does | Needs an account |
| --- | --- | --- |
| `/yozigo:action-plan <website>` | Start here. Where you stand on Google and in AI answers, the one page or question to work on first with the edits to make, and the two steps after it | yes |
| `/yozigo:setup <website>` | Shows what your account tracks and what is missing, and adds questions to track after your yes. Adding a brand, competitors and the first check happens in the chat where Yozigo has switched that on, and otherwise at accounts.yozigo.ai | tells you how to create one |
| `/yozigo:ai-visibility` | Visibility per AI engine, the questions you are missing from, and what AI said | yes |
| `/yozigo:competitor-analysis [competitor or domain]` | You against tracked competitors in AI answers and on Google, or the competitors of any website with their keywords and backlinks | yes |
| `/yozigo:content-brief <question>` | A brief a writer can start from: title, length, keywords with volume and difficulty, the pages to beat, an angle and a section-by-section outline, from Google's results page and from what AI searches for and cites | yes |
| `/yozigo:site-audit <website>` | A check of your site, three pages at a time: what is wrong, how each page scores, whether AI can read it, how fast the homepage loads | yes |
| `/yozigo:keyword-research [seed keyword]` | Keywords with volume and difficulty, tied to AI questions, or live ideas for any seed keyword with intent and the pages to build | yes |
| `/yozigo:content-demand-finder <website>` | What customers ask AI, and what to write | no |
| `/yozigo:whats-changed` | What moved this week and whether it is real | yes |
| `/yozigo:foundations` | Shared rules and the map from a goal to a skill | no |

There is also a `seo-geo-strategist` agent in Claude Code and Cowork for a full
SEO and GEO review in one report: ask for "a full SEO and GEO review of
example.com".

## What the skills will not do

- State a figure that a Yozigo result does not hold.
- Replace missing data with a web search or a guess.
- Save anything you have not seen. Only the setup skill changes your account
  (a brand, competitors, questions to track, the first check), and it shows
  you each list and waits for your yes first. Every other skill reads.
- Ask before reading. The skills run their steps and report.

## Known limits in this version

- The content brief and the action plan open public web pages as they run.
  The brief reads your site map and up to five pages: the ones to beat and
  your own. The action plan reads your site map and your page that is closest
  to page one of Google. A site that blocks readers is named as not read. In
  ChatGPT and claude.ai this needs web access to be on.
- New research data has an allowance per account. Keyword ideas for a new
  seed, the Google lookup of a new website, its backlinks, its competitors
  and Google's results page for a search are fetched once and kept: the
  next time anyone asks, Yozigo answers from its own store (a results page
  is fetched again only after about three months). When the account's allowance is used up, the
  skills say so and answer from the data Yozigo already holds.
- Competitor analysis in AI answers covers competitors you track in Yozigo.
  For any other website the comparison is the Google side: competitors,
  keywords and backlinks.
- The competitor list for a website is built from shared Google results, so
  it can hold directories and far larger sites. The skill says which rows
  are which.
- Site audit checks three pages of your own site at a time, the homepage
  first and then the sitemap's order, and measures the speed of one page. Ask
  for the next pages to go on, up to 50 pages into the site. An account can
  check ten batches a day; a finished batch is kept for a day.
- The account is created at accounts.yozigo.ai. Adding a brand, competitors
  and the first check from the chat is not switched on for every account yet:
  the setup skill says so and gives the address to finish at.

## For maintainers

`shared/rules.md` is the one copy of the rules every skill carries.
`plugins/yozigo/tools.json` lists the connector's tools and views.

```
node scripts/build.mjs          # copy the shared rules into each skill, write the tool index and the ChatGPT metadata
node scripts/build.mjs --check  # fail if anything is stale, or a skill names a tool or view that does not exist
```

## Licence

MIT. Copyright (c) 2026 Yozigo AI Labs. See [LICENSE](LICENSE).
