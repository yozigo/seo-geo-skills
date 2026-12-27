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

**Question to send:** `How often is <brand> named, by engine?` An engine, a
country or a period the person asked for goes in `engines`, `region` or
`window`.

## Steps

1. **One batch of four calls.** Pass the brand on the last three.
   - `list_my_brands`
   - `get_visibility view=overview`
   - `get_visibility view=engines`
   - `get_prompts view=improve` with `limit=5`

2. **Read the headline** from the overview: `totals.visibility_pct`,
   `totals.avg_position`, `totals.sentiment_score`, `totals.responses`, and
   the window. `verdict` is an object beside `totals` (not inside it):
   `status`, `you_pct`, `peer_median_pct`, `peers`. When the totals carry
   `sentiment_reliability` and it is `low`, do not lead with sentiment.

3. **Compare the engines.** Each row of the engines view has
   `visibility_pct`, its change in points, `avg_position`, `mentions` and
   `responses`. Use the engine names the rows use. Name the engine furthest
   below the others. A brand that is
   named on one engine and absent on another is a pattern worth stating.

4. **Go prompt by prompt.** Each row of the improve view is a weak prompt with
   the tracked rival AI names most (`top_rival`, `rival_named_pct`), the
   brand AI names most whether tracked or not (`top_brand`, `top_brand_pct`,
   `top_brand_tracked`), the searches AI
   ran (`searches_ai_ran`), the sites AI cited (`sites_ai_cites`), whether the
   brand's own site was cited (`your_site_cited`), and `steps`, each naming the
   call that holds the evidence.

5. **Show what AI said**, in a second batch: `get_prompt view=answers` with
   the `prompt_id` of the first improve row. Quote one short excerpt and name
   its engine. Excerpts are cut short, so the rival's name may not be in the
   text: then say which brands the row lists in `brands_named`. That list can
   hold phrases that are not brands. Leave those out.

## Deliverable

- **Headline.** Visibility, average position and sentiment for the stated
  window, and the verdict against competitors.
- **Per engine:**

  | Engine | Visibility % | Change (pts) | Avg position | Answers |
  | --- | --- | --- | --- | --- |

- **Where you are missing.** The weakest prompts the result returned, each
  with the brand named most, the tracked rival named most when it is a
  different one, and the sites AI cited. Say how many prompts were checked,
  from `showing`.
- **What AI said.** One excerpt from a real answer, with the engine.
- **What to do.** The first `steps` entry of the weakest prompt, in plain
  words.

Then offer the step that entry names. An entry that calls
`get_content_brief` is the `content-brief` skill, for a page to write. An
entry that calls `get_competitor` is the `competitor-analysis` skill, for a
rival to close on.

## What not to do

- Do not present "no data" as "not mentioned". An empty result has an
  `empty_reason`; read it.
- Do not offer an impression of how often AI names a brand. Only the
  measurement counts.
- Do not call a drop real before checking that checks ran as usual. The
  `whats-changed` skill does that.

## When something fails

- **An engine is absent from the rows.** Read `applied` first: an `engines`
  filter leaves the others out. With no such filter, the engine is not
  tracked for this brand. Say which engines the rows cover; do not report the
  missing one as zero.
- **The improve view returns no rows.** Read `empty_reason`. The brand may be
  named on every tracked prompt, or no check has run.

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
