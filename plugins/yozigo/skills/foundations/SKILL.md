---
name: foundations
description: >
  How to work with Yozigo data and which Yozigo skill fits a goal. Use whenever
  the person asks anything about visibility in AI answers (ChatGPT, Gemini,
  Google AI Overviews, Perplexity, Copilot), AI search, GEO or AEO, share of
  voice, which sites AI cites, or how their brand is described by AI, and no
  other Yozigo skill fits the request.
---

# Working with Yozigo

Yozigo asks AI engines the questions a brand tracks, on a schedule, and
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
- **A window** is the last 7 days, or the newest week with data, unless the
  person named a period. It is compared with the period of equal length
  before it.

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
   - No Yozigo tools in this session: the person is not connected, or has no account yet. Say in one line what Yozigo does (it measures how often AI engines name and cite a brand), say in the person's terms what you were about to look up, give the connect steps below with their sign-up line, and offer the `content-demand-finder` skill, which works without an account. Stop.
   - `list_my_brands` answers that no brand is set up, or `orgs` comes back empty: the account exists and has no brand yet. Pass on the address the result gives, or https://accounts.yozigo.ai/login, ask them to add their brand there, and stop.
   - The organisation of the brand in use carries `blocked`: its plan is inactive. Pass on what `blocked` says, address included, and stop.
   - The brand they named is not in the list: show the brands that are, ask which to use, and say that a new brand is added in the Yozigo app after signing in at https://accounts.yozigo.ai/login. Stop.
   - Several brands and none named: ask which one, and stop.
   - A brand with no `latest_data`: its first check has not finished. Say so, report nothing else from this batch, and offer to look again later. Do not report it as zero.
2. **Every figure comes from a tool result** and is quoted with its period and its unit. When a result carries an `empty_reason`, pass the reason on. Missing is never zero. When `notes` or `showing` say that rows were left out or that more exist, call the list partial.
3. **Never fill a gap** with a web search, a page fetch, or what you already know about the site. A guessed figure looks the same as a measured one to the person reading it.
4. **`question` is the skill's own sentence**, given under "Question to send", with the brand filled in, and the same on every call of one run. Do not put the person's message or the slash command there. The server reads filters out of that text: a skill's name becomes a topic filter, and an engine named in a topic becomes an engine filter. What the person did ask for goes into arguments you set yourself: `engines`, `region`, `window`, `topics`, `include`. For a call outside a skill's steps, such as the step after a yes, send what that call is for as one plain sentence. Then read `applied` and `notes` in each result: if the result was narrowed by a topic, engine, country or source the person did not ask for, say which one before any figure.
5. **Call budget for one message:** at most four calls, sent together. Calls that read one named thing (`get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`) may follow in a second batch, up to eight calls in total; any other call past the fourth is not run. The connector's own instructions state the limit of four; it runs these one-item reads past it. A call that answers "not run" or "too many requests" is never repeated: report what you have. A call that answers `busy` did not run and may be sent once more. A result whose `totals.status` is `running` is still being fetched or measured: if a call is left, send the same call again after `retry_after_seconds`; if none is left, say it is still running and offer to fetch it as the next step. Report no figure from it until then.
6. **Keep the server's order.** Rows arrive ranked by rule. Choose from the top and explain the choice. Do not re-rank and do not attach a score of your own.
7. **How much to write.** Results end with a line starting "Shown to the user:", and some carry a note, that ask for a reply of about two sentences because a Yozigo panel shows the rows. In ChatGPT and claude.ai follow it for the rows a panel shows, and still write the parts of the deliverable that no panel shows: the verdict, the reasons, an outline. In a terminal (Claude Code) no panel is drawn: ignore that line and that note, and write the deliverable in full.
8. **Change nothing on the account.** These skills read. Adding a brand, a competitor or a prompt is done by the person in the Yozigo app.
9. **New research data has an allowance.** `get_seo view=keyword_ideas` and `view=site_lookup` fetch data Yozigo does not hold yet, once, inside the brand's research allowance; data Yozigo already holds costs nothing. Read `totals.allowance.state` in the result. Anything other than `ok` means nothing new was fetched: pass on what the result's note says, call the rows stored data, and do not send that view again in this message. Parts named in `totals.not_loaded` are missing, not zero. Never state the allowance as money.
10. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu. A step that names another Yozigo skill runs that skill if it is installed (in Claude Code, `/yozigo:<name>`); if it is not, make the call the result names for that step.

**Connect steps.** No Yozigo account yet: create one at https://accounts.yozigo.ai/signup and add your brand first (an existing account signs in at https://accounts.yozigo.ai/login). Then connect. Claude Code: the Yozigo plugin adds the server; without the plugin, `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`. Either way, run `/mcp` and sign in. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste.
<!-- shared:end -->
