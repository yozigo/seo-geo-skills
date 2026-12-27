---
name: keyword-research
description: >
  Find the Google keywords worth writing for, with search volume, difficulty
  and who ranks today, each tied to a question people ask AI, or get keyword
  ideas for any seed keyword in any country. Use when the person asks for
  keywords, keyword research, keyword ideas, search volume, keyword
  difficulty, easy keywords, or what to target in content.
argument-hint: "[brand] [seed keyword or topic] [country]"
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
  keeps them; this uses the brand's research allowance (rule 9).

Never fill a gap in either with estimates.

## Steps for a seed keyword

1. **One batch of three calls**, with the brand:
   - `list_my_brands`
   - `get_seo view=keyword_ideas` with `keyword` set to the seed
   - `get_demand view=suggested` with `limit=10`

   The seed is the person's own words, at most ten words: a phrase such as
   "crm for startups", not a sentence. Set `country` to the two-letter code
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

   Then read `totals.allowance.state` as rule 9 says.

4. **Read the AI side** as in step 3 of "Steps" below.

**Deliverable for a seed keyword.** State the seed, the country, the "data as
of" date and where the rows came from. Give the seed's own searches a month
and difficulty when the result holds them.

| Keyword | Searches / mo | Difficulty | Cost per click | Intent |
| --- | --- | --- | --- | --- |

Then in prose: which rows to start with and why, in the order the server
gave; the questions worth tracking in AI; and, when the allowance state is
not `ok`, what the result's note says. These rows do not say who ranks: do
not name a competitor for them. Then offer one step: the same seed with
`sort=difficulty` if the person wants the easiest, or the `content-brief`
skill on the first suggested question.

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
