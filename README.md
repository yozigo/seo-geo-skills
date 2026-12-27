# Yozigo skills

Skills and a Claude Code plugin for [Yozigo](https://yozigo.ai). They let an AI
assistant read Yozigo's measurements and act on them: how often ChatGPT, Gemini
and Google's AI name your brand, who they name instead, which websites they
cite, what to write, and what to fix.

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
/plugin marketplace add yozigo/yozigo-skills
/plugin install yozigo
```

Restart Claude Code. The plugin adds the Yozigo connector. Run `/mcp`, choose
`yozigo`, and sign in with your Yozigo account. There is no key to paste.

To try it from a local copy of this repository:

```
claude plugin marketplace add /path/to/yozigo-skills
claude plugin install yozigo@yozigo
```

### ChatGPT

Add Yozigo as a custom connector with the address `https://mcp.yozigo.ai/mcp`
and sign in with your Yozigo account. Then add the skills you want from
`plugins/yozigo/skills/`. Each skill folder ships an `agents/openai.yaml` that
names the connector it depends on.

### Codex and other agents

```
git clone https://github.com/yozigo/yozigo-skills
cp -R yozigo-skills/plugins/yozigo/skills/* ~/.agents/skills/
```

Then add the connector at `https://mcp.yozigo.ai/mcp`.

## Skills

| Command | What it does | Needs an account |
| --- | --- | --- |
| `/yozigo:action-plan <website>` | Start here. Where you stand in AI answers and the one thing to do next | yes |
| `/yozigo:setup <website>` | Checks your account and shows what is being tracked | tells you how to create one |
| `/yozigo:ai-visibility` | Visibility per AI engine, the questions you are missing from, and what AI said | yes |
| `/yozigo:competitor-analysis [competitor]` | You against tracked competitors in AI answers and on Google, or any website's standing on Google | yes |
| `/yozigo:content-brief <question>` | A brief built from what AI searches for and cites | yes |
| `/yozigo:site-audit <website>` | Whether AI can read your key pages, how fast the homepage loads, with ranked fixes | yes |
| `/yozigo:keyword-research [seed keyword]` | Keywords with volume and difficulty, tied to AI questions, or ideas for any seed keyword | yes |
| `/yozigo:content-demand-finder <website>` | What customers ask AI, and what to write | no |
| `/yozigo:whats-changed` | What moved this week and whether it is real | yes |
| `/yozigo:foundations` | Shared rules and the map from a goal to a skill | no |

There is also a `geo-strategist` agent in Claude Code for a full review in one
report.

## What the skills will not do

- State a figure that a Yozigo result does not hold.
- Replace missing data with a web search or a guess.
- Change anything on your account. They read; you make changes in the Yozigo
  app.

## Known limits in this version

- New research data has an allowance per brand. Keyword ideas for a new seed
  and the Google lookup of a new website are fetched once and kept. When a
  brand's allowance is used up, the skills say so and answer from the data
  Yozigo already holds.
- Competitor analysis in AI answers covers competitors you track in Yozigo.
  Any other website can be looked up on Google only.
- Site audit scores two pages per run and measures the speed of one. It is
  not a crawl of the whole site. A site-wide summary exists only for pages
  already audited in the Yozigo app.
- Account creation and brand setup happen in the Yozigo app, not in the chat.

## For maintainers

`shared/rules.md` is the one copy of the rules every skill carries.
`plugins/yozigo/tools.json` lists the connector's tools and views.

```
node scripts/build.mjs          # copy the shared rules into each skill, write the tool index and the ChatGPT metadata
node scripts/build.mjs --check  # fail if anything is stale, or a skill names a tool or view that does not exist
```

## Licence

MIT. Copyright (c) 2026 Yozigo AI Labs. See [LICENSE](LICENSE).
