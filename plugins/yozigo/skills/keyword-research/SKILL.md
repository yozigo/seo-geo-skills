---
name: keyword-research
description: >
  Find the Google keywords worth writing for, with search volume, difficulty
  and who ranks today, each tied to a question people ask AI, or get keyword
  ideas for any seed keyword in any country. Use when the person asks for
  keywords, keyword research, keyword ideas, search volume, keyword
  difficulty, easy keywords, or what to target in content.
argument-hint: "[brand] [seed keyword or topic] [country]"
allowed-tools:
  - mcp__plugin_yozigo_yozigo__list_my_brands
  - mcp__plugin_yozigo_yozigo__get_brand_context
  - mcp__plugin_yozigo_yozigo__get_visibility
  - mcp__plugin_yozigo_yozigo__get_prompts
  - mcp__plugin_yozigo_yozigo__get_prompt
  - mcp__plugin_yozigo_yozigo__get_competitors
  - mcp__plugin_yozigo_yozigo__get_competitor
  - mcp__plugin_yozigo_yozigo__get_sources
  - mcp__plugin_yozigo_yozigo__get_source
  - mcp__plugin_yozigo_yozigo__get_perception
  - mcp__plugin_yozigo_yozigo__get_opportunities
  - mcp__plugin_yozigo_yozigo__get_opportunity
  - mcp__plugin_yozigo_yozigo__get_content_brief
  - mcp__plugin_yozigo_yozigo__get_demand
  - mcp__plugin_yozigo_yozigo__get_seo
  - mcp__plugin_yozigo_yozigo__get_backlinks
  - mcp__plugin_yozigo_yozigo__get_ai_traffic
  - mcp__plugin_yozigo_yozigo__audit
  - mcp__plugin_yozigo_yozigo__generate_fix
  - mcp__plugin_yozigo_yozigo__get_whats_changed
  - mcp__plugin_yozigo_yozigo__explain
  - mcp__plugin_yozigo_yozigo__research
  - mcp__yozigo__list_my_brands
  - mcp__yozigo__get_brand_context
  - mcp__yozigo__get_visibility
  - mcp__yozigo__get_prompts
  - mcp__yozigo__get_prompt
  - mcp__yozigo__get_competitors
  - mcp__yozigo__get_competitor
  - mcp__yozigo__get_sources
  - mcp__yozigo__get_source
  - mcp__yozigo__get_perception
  - mcp__yozigo__get_opportunities
  - mcp__yozigo__get_opportunity
  - mcp__yozigo__get_content_brief
  - mcp__yozigo__get_demand
  - mcp__yozigo__get_seo
  - mcp__yozigo__get_backlinks
  - mcp__yozigo__get_ai_traffic
  - mcp__yozigo__audit
  - mcp__yozigo__generate_fix
  - mcp__yozigo__get_whats_changed
  - mcp__yozigo__explain
  - mcp__yozigo__research
  - mcp__claude_ai_Yozigo__list_my_brands
  - mcp__claude_ai_Yozigo__get_brand_context
  - mcp__claude_ai_Yozigo__get_visibility
  - mcp__claude_ai_Yozigo__get_prompts
  - mcp__claude_ai_Yozigo__get_prompt
  - mcp__claude_ai_Yozigo__get_competitors
  - mcp__claude_ai_Yozigo__get_competitor
  - mcp__claude_ai_Yozigo__get_sources
  - mcp__claude_ai_Yozigo__get_source
  - mcp__claude_ai_Yozigo__get_perception
  - mcp__claude_ai_Yozigo__get_opportunities
  - mcp__claude_ai_Yozigo__get_opportunity
  - mcp__claude_ai_Yozigo__get_content_brief
  - mcp__claude_ai_Yozigo__get_demand
  - mcp__claude_ai_Yozigo__get_seo
  - mcp__claude_ai_Yozigo__get_backlinks
  - mcp__claude_ai_Yozigo__get_ai_traffic
  - mcp__claude_ai_Yozigo__audit
  - mcp__claude_ai_Yozigo__generate_fix
  - mcp__claude_ai_Yozigo__get_whats_changed
  - mcp__claude_ai_Yozigo__explain
  - mcp__claude_ai_Yozigo__research
---

# Keyword research

**Input:** `$ARGUMENTS` can hold the brand, a seed keyword or topic, and a
country. A website or a brand name is the brand, not a topic. If it is empty
or still literal, take them from the person's message.

**Question to send:** `Which searches should <brand> write for?`

**Two ways to run, chosen by the input.**

- **No seed and no country named: the brand's own market.** Follow "Steps"
  below. The keywords come from Yozigo's stored research for the brand and
  the Google keywords of its tracked competitors.
- **A seed keyword, a topic, or a country was named: keyword ideas.** Follow
  "Steps for a seed keyword". Yozigo fetches ideas for that seed once and
  keeps them; this uses the account's research allowance (see the rule on
  it below).

Never fill a gap in either with estimates.

## Steps for a seed keyword

1. **One batch of three calls**, with the brand:
   - `list_my_brands`
   - `research view=keyword_ideas` with `keyword` set to the seed
   - `get_demand view=suggested` with `limit=10`

   The seed is the person's own words, at most ten words: a phrase such as
   "crm for startups", not a sentence. When the person gave several
   keywords, research those and only those: one `research` call for each,
   up to three in this batch and three more in a second batch, and no seed
   of your own. Set `country` to the two-letter code
   when the person named a country; without it Yozigo uses the brand's first
   target country and names it in `totals.country`. Set `include`,
   `min_volume` or `max_difficulty` only when the person asked for them, and
   `sort=difficulty` when they asked for the easiest first.

2. **If the result's `totals.status` is `running`**, Yozigo is fetching the
   ideas. One call is left: wait `retry_after_seconds`, then send the same
   call again. Still running after that: say so and offer to fetch it as the
   next step.

3. **Read the result.** Each row has `keyword`, `search_volume`,
   `difficulty`, `cpc`, and `intent` where known. `totals` holds the `seed`,
   the `country`, `seed_search_volume` and `seed_difficulty` for the seed
   itself, `total`, `data_as_of`, and `data_source`:
   - `fetched_now` or `stored`: ideas for this seed.
   - `stored_related`: nothing could be fetched, and the rows are keywords
     from the brand's own research that contain the seed. Say exactly that;
     do not call them ideas for the seed.

   Then read `totals.allowance.state` as the rule on the research allowance
   says.

4. **Read the AI side** as in step 3 of "Steps" below.

**Deliverable for a seed keyword.** State the seed, the country, the "data as
of" date and where the rows came from. Give the seed's own searches a month
and difficulty when the result holds them.

| Keyword | Searches / mo | Difficulty | Cost per click | Intent | Page |
| --- | --- | --- | --- | --- | --- |

- **Intent** is the result's own label: informational (wants to learn),
  commercial (comparing options), transactional (ready to buy or sign up),
  navigational (looking for one site). Say once what the four mean. Where a
  row has no label, read it from the wording and mark it "(my reading)".
- **Page** is the page that row belongs on, from the grouping below.

**Pages to build.** Group the rows that one page could serve: the same
intent and the same thing being asked. Name each group after the page you
would build ("Best AI visibility tools: comparison page", "AI visibility
checker: free tool page"), and list its three to eight keywords with their
searches a month added up. Say that the grouping is yours and the figures
are Yozigo's. A keyword that fits no group stands alone; do not force it.

Then in prose: which page to build first and why, naming the figure that
decides it ("1,600 searches a month at difficulty 13, and people comparing
tools"); what to leave for later and why (hard keywords, or searches that do
not fit the business); the questions worth tracking in AI; and, when the
allowance state is not `ok`, what the result's note says. Keep the rows in
the order the server gave inside each group. These rows do not say who
ranks: do not name a competitor for them. Then offer one step: the
`content-brief` skill for the first page, or the same seed with
`sort=difficulty` if the person asked for the easiest.

## Steps

1. **One batch of three calls**, with the brand:
   - `list_my_brands`
   - `get_seo view=content_keywords`
   - `get_demand view=suggested` with `limit=10`

   On the keyword call set `include` when a topic was given: the shortest
   word or two that every wanted keyword must contain, not the whole topic,
   because it is matched as literal text. Set `min_volume` or
   `max_difficulty` when the person asked for them. This table is for the
   brand's own market and cannot switch country: if the person asked for
   another country, say so.

2. **Read the keyword table.** Each row has `keyword`, `search_volume`,
   `difficulty`, `intent` where known, `who_ranks` (a tracked competitor that
   ranks for it) with `their_position` (that competitor's position on Google,
   not the brand's), and `use_for_prompt`, the tracked prompt it fits. The summary says the level
   shown (easy, medium or hard), how many exist at each level, and the "data
   as of" date. The server asks that this one table be the keyword research:
   do not call other `get_seo` views for the same message.

3. **Read the AI side.** The suggested view lists questions people ask AI in
   this market. Each row has `prompt`, `intent`, `funnel`, `region`,
   `demand_level`, and a Google `keyword` with its `search_volume`. That
   volume belongs to the keyword, which can fit the question loosely.

4. **Group by page.** Keywords that share one `use_for_prompt` belong on one
   page. Name each group after that prompt.

## Deliverable

State the "data as of" date first, and how many keywords are shown out of how
many, from `showing`. The table covers the brand's own market; the result
does not name the country, so do not name one.

| Keyword | Searches / mo | Difficulty | Intent | Who ranks now (position) | Use it for |
| --- | --- | --- | --- | --- | --- |

A row with no `who_ranks` has no tracked competitor ranking: write "none
listed".

Then, in prose:

- **Start here.** The first rows, and why: the server orders by fit to the
  prompt, then search volume, at the level shown.
- **Pages to build.** Each group, with the prompt it serves and its keywords.
- **Questions worth tracking in AI.** The first suggested questions, with the
  country and demand level each row states, and how many there are in all.
  These are Yozigo's suggestions for this market. Do not present them as a
  count of what people asked.
- **What is not here.** If the table is empty, say that the stored research
  holds nothing for it, and offer keyword ideas for a seed the person names.

Then offer one step: the `content-brief` skill on the first group's prompt.

## What not to do

- Do not state a volume or difficulty that is not in a row.
- Do not re-sort the table by a formula of your own.
- Do not present medium or hard keywords unless the person asks. To see them,
  they say so in their next message.

## When something fails

- **The table is empty with an `include` filter.** No stored keyword contains
  that text. Say so, and offer the table without the filter.
- **The keyword call answers "not run".** Say that the keyword table is
  missing and why. Give the AI side, and offer the keyword table as the next
  step. A missing table does not mean there are no keywords.
- **No SEO snapshot is loaded.** The result says so. Keywords are loaded from
  SEO Research in the Yozigo app. Keyword ideas for a seed still work.
- **Keyword ideas answer that the seed or the country is not valid.** Pass on
  what the result says, and ask for a shorter seed or a country code.
- **Keyword ideas come back empty with an allowance state other than `ok`.**
  Nothing is stored for the seed and nothing new could be fetched. Say so in
  the result's words; do not offer figures of your own.

<!-- shared:start -->
## Rules for every Yozigo skill

1. **Account check first.** Unless this conversation already holds a Yozigo result for this brand, put `list_my_brands` in the first batch of calls.
   - No Yozigo tools in this session: the person is not connected, or has no account yet. Say in one line what Yozigo does (it measures how often AI engines name and cite a brand), say in the person's terms what you were about to look up, give the connect steps below with their sign-up line, and offer the `content-demand-finder` skill, which works without an account. Stop.
   - `list_my_brands` answers that no brand is set up, or `orgs` comes back empty: the account exists and has no brand yet. Run the `setup` skill's steps, which add the brand here in the chat. Report nothing else.
   - The organisation of the brand in use carries `blocked`: its plan is inactive. Pass on what `blocked` says, address included, and stop.
   - The brand they named is not in the list: show the brands that are, and ask whether to use one of them or to add the new one with the `setup` skill. Stop.
   - Several brands and none named: ask which one, and stop.
   - A brand with no `latest_data`: its first check has not finished. Say so, report nothing else from this batch, and offer to look again later. Do not report it as zero.
2. **Work out what the person wants before the first call.** Read three things from their message: the result they are after (to be named by AI, to rank on Google, a page to write, a fix, a comparison), the thing they named (a brand, a competitor, a keyword, a page, a country, an engine), and how much they want (one figure, or a full review). Answer that and nothing wider. When the message fits another Yozigo skill better, run that skill's steps without asking. Ask a question only when two readings would lead to different calls and no result can settle it, such as which of several brands.
3. **Every figure comes from a tool result** and is quoted with its period and its unit. When a result carries an `empty_reason`, pass the reason on. Missing is never zero. When `notes` or `showing` say that rows were left out or that more exist, call the list partial.
4. **Never fill a gap** with a web search, a page fetch, or what you already know about the site. A guessed figure looks the same as a measured one to the person reading it.
5. **`question` is the skill's own sentence**, given under "Question to send", with the brand filled in, and the same on every call of one run. Do not put the person's message or the slash command there. The server reads filters out of that text: a skill's name becomes a topic filter, and an engine named in a topic becomes an engine filter. What the person did ask for goes into arguments you set yourself: `engines`, `region`, `window`, `topics`, `include`. For a call outside a skill's steps, such as the step after a yes, send what that call is for as one plain sentence. Then read `applied` and `notes` in each result: if the result was narrowed by a topic, engine, country or source the person did not ask for, say which one before any figure.
6. **Call budget for one message:** at most four calls, sent together. Calls that read one named thing (`get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`, `research`) may follow in a second batch, up to eight calls in total; any other call past the fourth is not run. The connector's own instructions state the limit of four; it runs these one-item reads past it. A call that answers "not run" or "too many requests" is never repeated: report what you have. A call that answers `busy` did not run and may be sent once more. A result whose `totals.status` is `running` is still being fetched or measured: if a call is left, send the same call again after `retry_after_seconds`; if none is left, say it is still running and offer to fetch it as the next step. Report no figure from it until then.
7. **Run the steps without asking.** Never ask the person whether to run a call, a step or a skill that reads data: run it and report. The one thing to ask about is a list that will be saved to the account (rule 10).
8. **Keep the server's order.** Rows arrive ranked by rule. Choose from the top and explain the choice. Do not re-rank and do not attach a score of your own.
9. **Write for a marketer who has never seen Yozigo.** Open with the answer in one or two sentences. Then at most one table per section, ten rows unless they asked for more, with column names in plain words ("Searches a month", not `search_volume`) and the unit in the heading. The first time a measure appears, say in a few words what it means and which way is good ("difficulty, 0 to 100, higher is harder to rank for"). After the figures say what they mean for this brand and what to do about it. No field names, tool names or ids in the reply. Results end with a line starting "Shown to the user:", and some carry a note, that ask for a reply of about two sentences because a Yozigo panel shows the rows. In ChatGPT and claude.ai follow it for the rows a panel shows, and still write the parts of the deliverable that no panel shows: the verdict, the reasons, an outline. In a terminal (Claude Code) no panel is drawn: ignore that line and that note, and write the deliverable in full.
10. **Only the `setup` skill changes the account**, and only after the person has seen the exact list and said yes: a brand, competitors, questions to track, the first check. Every other skill reads. When another skill's plan needs such a change, offer the `setup` skill as the next step.
11. **New research data has an allowance.** `research view=keyword_ideas`, `view=site_lookup`, `view=backlinks`, `view=competitors` and `view=serp` fetch data Yozigo does not hold yet, once, inside the account's research allowance; data Yozigo already holds costs nothing, and so do `view=site_crawl`, `view=page_speed` and `view=site_issues`. Read `totals.allowance.state` in the result. Anything other than `ok` means nothing new was fetched: pass on what the result's note says, call the rows stored data, and do not send that view again in this message. Parts named in `totals.not_loaded` are missing, not zero. Never state the allowance as money.
12. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu. A step that names another Yozigo skill runs that skill if it is installed (in Claude Code, `/yozigo:<name>`); if it is not, make the call the result names for that step.

**Connect steps.** No Yozigo account yet: create one at https://accounts.yozigo.ai/signup (an existing account signs in at https://accounts.yozigo.ai/login). Then connect. Claude Code: the Yozigo plugin adds the server; without the plugin, `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`. Either way, run `/mcp` and sign in. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste. Once connected, the brand, its competitors and its questions are set up here in the chat.
<!-- shared:end -->
