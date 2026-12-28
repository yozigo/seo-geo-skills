# SEO and GEO skills by Yozigo

Skills and a Claude Code plugin for [Yozigo](https://yozigo.ai). They let an AI
assistant work on both sides of search with real figures. **SEO:** keywords,
who ranks, near misses, competitors, backlinks and spam links, site problems,
page speed. **GEO:** how often ChatGPT, Gemini and Google's AI name your brand,
who they name instead, and which websites they cite. Then what to write and
what to fix, for both.

The skills are plain [agent skills](https://agentskills.io): one folder per
skill with a `SKILL.md`. The same files run in Claude Code, ChatGPT and Codex.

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

### ChatGPT

Add Yozigo as a custom connector with the address `https://mcp.yozigo.ai/mcp`
and sign in with your Yozigo account. Then add the skills you want from
`plugins/yozigo/skills/`. Each skill folder ships an `agents/openai.yaml` that
names the connector it depends on.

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
| `/yozigo:action-plan <website>` | Start here. Where you stand on Google and in AI answers, and the one thing to do next | yes |
| `/yozigo:setup <website>` | Shows what your account tracks and what is missing, and adds questions to track after your yes. Adding a brand, competitors and the first check happens in the chat where Yozigo has switched that on, and otherwise at accounts.yozigo.ai | tells you how to create one |
| `/yozigo:ai-visibility` | Visibility per AI engine, the questions you are missing from, and what AI said | yes |
| `/yozigo:competitor-analysis [competitor or domain]` | You against tracked competitors in AI answers and on Google, or the competitors of any website with their keywords and backlinks | yes |
| `/yozigo:content-brief <question>` | A brief built from Google's results page and from what AI searches for and cites, together | yes |
| `/yozigo:site-audit <website>` | A check of your site, three pages at a time: what is wrong, how each page scores, whether AI can read it, how fast the homepage loads | yes |
| `/yozigo:keyword-research [seed keyword]` | Keywords with volume and difficulty, tied to AI questions, or live ideas for any seed keyword with intent and the pages to build | yes |
| `/yozigo:content-demand-finder <website>` | What customers ask AI, and what to write | no |
| `/yozigo:whats-changed` | What moved this week and whether it is real | yes |
| `/yozigo:foundations` | Shared rules and the map from a goal to a skill | no |

There is also a `seo-geo-strategist` agent in Claude Code and Cowork for a full
SEO and GEO review in one report: ask for "a full SEO and GEO review of
<website>".

## What the skills will not do

- State a figure that a Yozigo result does not hold.
- Replace missing data with a web search or a guess.
- Save anything you have not seen. Only the setup skill changes your account
  (a brand, competitors, questions to track, the first check), and it shows
  you each list and waits for your yes first. Every other skill reads.
- Ask before reading. The skills run their steps and report.

## Known limits in this version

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
