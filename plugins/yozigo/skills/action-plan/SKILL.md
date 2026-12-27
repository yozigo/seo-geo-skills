---
name: action-plan
description: >
  Look at how a brand stands in AI answers and decide the one thing its owner
  should do next, in plain language, without making them choose. Use when the
  person does not know where to start, asks how they are doing in ChatGPT or AI
  search, what is wrong, what to do first, or gives a website with no specific
  question. Also the right entry point for anyone new to Yozigo.
argument-hint: "<your website or brand>"
---

# Action plan

**Input:** `$ARGUMENTS` is the website or brand. If it is empty or still literal,
take it from the person's message. If they named none, the account check shows
their brands.

Someone gave you a brand and does not know what to ask. Look, decide, and do
the first thing for them.

## Steps

1. **One batch of four calls.** Pass the brand on the last three.
   - `list_my_brands`
   - `get_opportunities view=growth_plan`
   - `get_visibility view=overview`
   - `get_brand_context view=coverage`

2. **Check the data is there.** In the coverage result, a feed whose `status`
   is not `fresh`, or `totals.feeds_missing` above 0, comes before any plan.
   Say which feed, what it powers (`powers`) and how to fill it
   (`how_to_fill`). If the AI answers feed is missing, there is no plan to give
   yet: say so and stop.

3. **Read where they stand** from the overview: `totals.visibility_pct`,
   `totals.responses`, the window in `applied.window`, and `verdict`, which
   compares the brand with the median of its tracked competitors.

4. **Take the first row of the growth plan.** The server ranked it highest by
   expected impact. Its `evidence` is the reason. Its `next_tool` and
   `next_args` are the first step.

5. **Name that first step in the person's words.** For a lever not in this
   table, follow the row's `next_tool` and `next_args` as given.

   | `lever` | What it means | First step |
   | --- | --- | --- |
   | `beat_competitor` | AI names a rival on questions where it does not name you | the `competitor-analysis` skill on that rival |
   | `win_prompts_with_content` | Questions where you are absent from every answer | the `content-brief` skill on the row's prompt |
   | `act_on_opportunities` | Yozigo already holds open actions for you | `get_opportunity` with the row's `opportunity_id`, then show its steps |
   | `get_placed_on_cited_sites` | Sites AI cites for your questions accept placements | `get_sources view=placements` |
   | `join_communities` | Community and social sites carry a share of the citations | `get_sources view=pages` with `source_type=social_media` |
   | `track_new_competitors` | AI often names a brand you do not track | `get_competitors view=suggested` |

6. **Offer to run it now**, and run it after a yes.

## Deliverable

Short. A page, not a report.

- **Where you stand.** Two or three sentences: how often AI answers name the
  brand, over how many answers and which dates, and how that compares with the
  competitor median. One or two figures, each with its period.
- **The one thing holding you back.** The first lever and its evidence, in
  plain words.
- **Do this first.** What it is, why it comes before the others for this
  brand, and the effort the row states (`effort`).
- **Then these two.** The second and third rows, one line each, marked as
  later.
- **What I checked.** One line naming the four results, so the person can see
  the figures are theirs.

Close by offering to run the first step.

## What not to do

- Do not list every lever with equal weight. The person asked what to do
  first.
- Do not turn `size` into a forecast. It counts prompts, actions or sites. It
  is not a traffic or revenue estimate.
- Do not recommend a step the results do not support.

## When something fails

- **`get_opportunities` returns no rows.** Read its `empty_reason`. With no
  levers, lead with the overview and offer the `ai-visibility` skill.
- **`verdict` is absent.** The brand tracks no competitors. Say so, and do not
  compare.
- **A result is marked low sample.** Call the figure an early signal.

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
