---
name: foundations
description: >
  How to work with Yozigo data and which Yozigo skill fits a goal. Use whenever
  the person asks anything about visibility in AI answers (ChatGPT, Gemini,
  Google AI Overviews, Perplexity, Copilot), AI search, GEO or AEO, share of
  voice, which sites AI cites, or how their brand is described by AI. Also use
  before any other Yozigo skill, for the shared rules on the account check,
  figures, and the call budget.
---

# Working with Yozigo

Yozigo asks AI engines the questions a brand's buyers ask, every day, and
records each answer: whether the brand was named, where in the answer, which
competitors were named, which websites were cited, and how the brand was
described. The **yozigo** connector returns those measurements, together with
Google search data and page audits for the same brand.

Your job is to say what the figures mean and what to do next, not to hand over
tables.

## Goal to skill

| The person says | Use |
| --- | --- |
| "Here is my site, what should I do?" or anything vague | the `action-plan` skill |
| "I am new", "how do I start", "what does my account cover?" | the `setup` skill |
| "Does ChatGPT mention us?", "which engine is weakest?" | the `ai-visibility` skill |
| "Why does AI recommend a competitor?", "who leads my category?" | the `competitor-analysis` skill |
| "What should I write?", "give me a brief for this question" | the `content-brief` skill |
| "Can AI read my site?", "audit this page" | the `site-audit` skill |
| "Find me keywords" | the `keyword-research` skill |
| "I do not know what to write about" | the `content-demand-finder` skill |
| "What changed this week?", "did it work?" | the `whats-changed` skill |
| "Which websites does AI cite in my industry?" | `get_sources view=domains` |
| "Is AI saying anything that hurts us?" | `get_perception view=claims` |
| "What exactly did ChatGPT say?" | `get_prompt view=answers` |

## Reading the figures

- **Visibility %** is the share of AI answers that name the brand. It is
  measured on the brand's tracked prompts only.
- **Share of voice %** is the brand's share of all mentions of tracked brands.
  It depends on which competitors are tracked.
- **Average position** is the brand's place among the brands named in an
  answer. 1 is first. Lower is better.
- **Sentiment score** runs 0 to 100, and 50 is neutral. When a result says
  sentiment reliability is low, do not lead with it.
- **Citations** are links AI engines gave as sources. A brand can be named
  without being cited, and cited without being named.
- **Google figures** (traffic, keywords, backlinks, difficulty) are estimates
  from monthly snapshots. Quote the "data as of" date.
- **A window** is the last 7 days unless the person named a period, and it is
  compared with the period of equal length before it.

## Why a result can be empty

A result with no rows carries an `empty_reason`. Pass it on in plain words.

| `empty_reason` | Say |
| --- | --- |
| `no_runs` | No checks ran in this period. |
| `not_tracked` | That engine or country is not tracked. Name what is. |
| `filter_no_match` | The filter matched nothing. Name the filter, and check `applied` for one the server took from the wording. |
| `not_loaded` | That data was never loaded. Say how it is loaded. |
| `not_on_plan` | The plan does not include it. |
| `truly_zero` | A real zero. |

## Talking to the person

- Default to plain language. Give a term its meaning the first time it
  appears, then use it freely.
- Never answer with a bare table. Say which row to act on, and why.
- When the person uses marketing terms themselves, drop the definitions.

## Reference

`references/tool-index.md` lists every tool with its views. Read it only when
you need to check that a view exists.

<!-- shared:start -->
## Rules for every Yozigo skill

1. **Account check first.** Unless this conversation already holds a Yozigo result for this brand, put `list_my_brands` in the first batch of calls.
   - No Yozigo tools in this session: say what you were about to pull, give the connect steps below, and stop.
   - The tools are there but the person cannot sign in, or `orgs` comes back empty: they have no Yozigo account yet. Send them to https://accounts.yozigo.ai/signup to create one (an existing account signs in at https://accounts.yozigo.ai/login), ask them to tell you when it is done, and stop.
   - An organisation with no brand: ask them to add their brand in the Yozigo app after signing in, and stop.
   - Several brands and none named: ask which one, and stop.
   - A brand with no `latest_data`: its first check has not finished. Say so. Do not report it as zero.
2. **Every figure comes from a tool result** and is quoted with its period and its unit. When a result carries an `empty_reason`, pass the reason on. Missing is never zero.
3. **Never fill a gap** with a web search, a page fetch, or what you already know about the site. A guessed figure looks the same as a measured one to the person reading it.
4. **Pass the person's message, unchanged, as `question`** on every call, and set `view` and the filters yourself. Then read `applied` in the result: if the server took a filter from the wording that the person did not mean, say which one before drawing any conclusion from an empty or narrow result.
5. **Call budget for one message:** at most four calls, sent together. Calls that read one named thing (`get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`) may follow in a second batch, up to eight calls in total. Never repeat a call that was stopped; report what you have.
6. **Keep the server's order.** Rows arrive ranked by rule. Choose from the top and explain the choice. Do not re-rank and do not attach a score of your own.
7. **Where the host shows Yozigo panels** (ChatGPT, claude.ai), do not repeat their rows: give the verdict, the one thing to do, and the offer. In a terminal (Claude Code), write the deliverable in full.
8. **Change nothing on the account.** These skills read. Adding a brand, a competitor or a prompt is done by the person in the Yozigo app.
9. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu.

**Connect steps.** Claude Code: `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`, then `/mcp` to sign in. The Yozigo plugin does this for you. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste.
<!-- shared:end -->
