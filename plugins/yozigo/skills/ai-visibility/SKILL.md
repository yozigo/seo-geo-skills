---
name: ai-visibility
description: >
  Report how visible a brand is inside AI answers (ChatGPT, Gemini, Google AI
  Overviews, Google AI Mode, Copilot, Perplexity) from Yozigo's measurements,
  and show what AI said. Use when the person asks whether ChatGPT or other AI
  tools mention their brand, about AI search visibility, AEO or GEO, which
  engine is weakest, which questions they are missing from, or what AI answers
  say about them.
argument-hint: "[brand or website]"
---

# AI visibility

**Input:** `$ARGUMENTS` is the brand or website. If it is empty or still
literal, take it from the person's message.

## Steps

1. **One batch of four calls.** Pass the brand on the last three.
   - `list_my_brands`
   - `get_visibility view=overview`
   - `get_visibility view=engines`
   - `get_prompts view=improve`

2. **Read the headline** from the overview: `totals.visibility_pct`,
   `totals.avg_position`, `totals.sentiment_score`, `totals.responses`, the
   window, and `verdict` against tracked competitors. If
   `totals.sentiment_reliability` is `low`, do not lead with sentiment.

3. **Compare the engines.** Each row of the engines view has
   `visibility_pct`, its change in points, `avg_position`, `mentions` and
   `responses`. Name the engine furthest below the others. A brand that is
   named on one engine and absent on another is a real pattern, because
   engines draw on different sources.

4. **Go prompt by prompt.** Each row of the improve view is a weak prompt with
   the rival AI names most (`top_rival`, `rival_named_pct`), the searches AI
   ran (`searches_ai_ran`), the sites AI cited (`sites_ai_cites`), whether the
   brand's own site was cited (`your_site_cited`), and `steps`, each naming the
   call that holds the evidence.

5. **Show what AI said**, in a second batch: `get_prompt view=answers` with
   the `prompt_id` of the first improve row. Quote one short excerpt that
   names the rival and not the brand.

## Deliverable

- **Headline.** Visibility, average position and sentiment for the stated
  window, and the verdict against competitors.
- **Per engine:**

  | Engine | Visibility % | Change (pts) | Avg position | Answers |
  | --- | --- | --- | --- | --- |

- **Where you are missing.** The weak prompts, each with the rival named
  instead and the sites AI cited.
- **What AI said.** One excerpt from a real answer, with the engine.
- **What to do.** The first `steps` entry of the weakest prompt, in plain
  words.

Then offer the step that entry names: the `content-brief` skill for a page to
write, or the `competitor-analysis` skill for a rival to close on.

## What not to do

- Do not present "no data" as "not mentioned". An empty result has an
  `empty_reason`; read it.
- Do not offer an impression of how often AI names a brand. Only the
  measurement counts.
- Do not call a drop real before checking that checks ran as usual. The
  `whats-changed` skill does that.

## When something fails

- **An engine is absent from the rows.** It is not tracked for this brand. Say
  which engines are tracked; do not report the missing one as zero.
- **The improve view returns no rows.** Read `empty_reason`. The brand may be
  named on every tracked prompt, or no check has run.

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
