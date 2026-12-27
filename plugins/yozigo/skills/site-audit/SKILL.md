---
name: site-audit
description: >
  Check whether AI engines can reach, read and quote a website, score its key
  pages, measure how fast the homepage loads, and rank the fixes. Use when the
  person asks whether their site is technically ready for AI search, whether
  robots.txt blocks AI bots, which AI crawlers visit, why a page is not cited,
  how fast a page is, about Core Web Vitals, or wants an audit of a page or of
  their site.
argument-hint: "<your website or one page URL>"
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

# Site audit

**Input:** `$ARGUMENTS` is the website, or one page URL. If it is empty or
still literal, take it from the person's message.

**What this is, and is not.** Yozigo scores one page per call with fixed
rules. This skill audits the homepage and one more page in one run, measures
the homepage's loading speed with Google PageSpeed Insights, and offers the
next pages after that. It is not a crawl of the whole site: say so in the
report. Where Yozigo holds stored audits of more of the brand's pages,
`research view=site_issues` sums them up, and the skill offers it as a next
step.

**Question to send:** `Can the site of <brand> be read and quoted?`

## Steps

1. **First batch, four calls**, with the brand:
   - `list_my_brands`
   - `get_ai_traffic view=crawlers`
   - `get_seo view=top_pages`
   - `research view=page_speed` with `domain`. Google takes ten to thirty seconds to
     load the page, so this call usually answers `running`: it is sent first
     so that the measurement is done by the time step 2 asks again.

2. **Second batch, four calls.** Give the two `view=live` calls `limit=30` so
   that every check comes back:
   - `audit view=ai_access` with `domain`
   - `audit view=live` with `url` set to the homepage. Write the address the
     way the top pages result writes it (with or without `www`). With no top
     pages, use `https://` and the brand's domain.
   - `audit view=live` for the first row of the top pages result that is not
     the homepage. Its address is in `page`.
   - `research view=page_speed` with the same `domain` as in step 1, unless step 1
     already returned figures or said that speed is not switched on.

   If the person gave one page URL, audit that page in place of the second
   page, and measure the speed of that page: pass it as `url` on both speed
   calls.

3. **No call is left after these eight.** Anything still pending stays
   pending: an access check that answered `busy`, an audit with no page score
   and a `retry_after_seconds`, a speed result still `running`. Yozigo keeps
   a running audit and a speed measurement for a short time, so the next
   message can fetch them.

4. **Read access first.** In the `ai_access` result every row is one check and
   says whether it passed. A check that passed and still carries an `issue`
   is worth one line, with its `fix`. A failed check here comes before everything else,
   because a page AI cannot reach earns nothing. In the crawlers result read
   `totals.robots_blocked`, `totals.robots_not_mentioned` and the rows, one
   bot each. If `showing` says more bots exist than the rows hold, say "top N
   of M".

5. **Read each page audit.** `totals.page_score`, the score per category, and
   the rows. Each row is a check with `action` (Fix is a failed check, Improve
   is a passed check that still loses points), `points_lost`, `issue` and
   `fix`. Rows come in the server's order: Fix rows first, then Improve rows,
   each by points lost.
   - `totals.site_score` is there only when the site checks finished. Take it
     from any audit that has it.
   - A result with a page score whose status is still running has finished
     the page checks and not the site checks. Report the page score.
   - A row whose `fix` is empty has no fix text. Say so; do not write one.

6. **Look for the same failed check on both audited pages.** It may sit in a
   shared page template; that is a guess, so say it as one. Do not extend it
   to pages you did not audit.

7. **Read the speed result.** `totals.performance_score` is Google's lab
   score out of 100 for a mobile load. Each row is one figure: `metric_name`,
   `value` with its `unit`, `rating` (good, needs_improvement or poor) and
   `source`. `source` is `real_users` for what Chrome users experienced over
   28 days, and `lab` for one test load on a mid-range phone.
   `totals.real_user_data` says whether the real-user rows are for this
   `page`, for the whole `site`, or that there are `none`; say which.
   `totals.core_web_vitals` is `passed` or `failed` and is there only when
   Google returned all three vitals from real users: without it, make no
   pass or fail claim. `totals.top_fixes` are Google's own fixes with the
   load time each is estimated to save, in milliseconds.

## Deliverable

- **Can AI read the site.** The access checks that failed, or one line saying
  all passed, or that the check did not run. AI bots seen in the window, how
  many crawls, and how many bots robots.txt blocks.
- **Scores.** The site score, and:

  | Page | Score | Weakest category |
  | --- | --- | --- |

- **On both pages.** The failed checks the two audited pages share: the
  check, points lost per page, what to change. Leave the section out when
  there is none.
- **Speed.** The page measured and the date. The performance score, the Core
  Web Vitals verdict when there is one, then:

  | Figure | Value | Rating | Real users or lab |
  | --- | --- | --- | --- |

  Then Google's fixes from `top_fixes`, each with the time it is estimated to
  save. Leave the table out when speed is pending or not switched on, and say
  which.
- **Page by page.** For each page, its first three rows in the server's
  order: the check, points lost, the issue, the fix.
- **What was not checked.** How many pages were audited, anything still
  pending, and that speed was measured for one page only. When the speed
  result says speed is not switched on, say that loading speed is not
  measured here, and state no speed figure.

Then offer one step, the first of these that applies:

1. something is pending: fetch it;
2. an access check failed: `generate_fix` with the view that matches it
   (`view=robots`, `view=llms_txt` or `view=schema`);
3. more top pages are left: audit the next ones, up to three;
4. otherwise: `research view=site_issues`, the problems repeated across the pages
   Yozigo holds stored audits for. It answers that nothing is stored when the
   brand's pages were never audited in the Yozigo app; pass that on as it is.

## What not to do

- Do not call a two-page audit a site audit without saying how many pages it
  covers.
- Do not call a lab figure what visitors experience, and do not state a speed
  figure that is not in a row.
- Do not quote a fix that is not in the rows.
- Do not fetch pages yourself to extend the audit.
- Do not merge the pages' rows into one ranking of your own.

## When something fails

- **No top pages are stored.** Audit the homepage only and say so. SEO data is
  loaded from SEO Research in the Yozigo app.
- **The crawlers result is empty.** Read `empty_reason`: the crawl tracker may
  not be connected. That is a setup finding, not a sign that no bot came.
- **A page cannot be fetched.** Report it as a finding for that page.
- **An audit answers that too many audits are running, or that the daily
  limit is reached.** That is Yozigo's limit, not a finding about the page.
  Name the pages not audited and offer to run them next.
- **The access check did not run.** Say so plainly, say that reach is
  therefore unknown, and offer it as the next step.
- **Google could not load the page for the speed measurement.** The result
  says so and gives Google's reason code. Report it as a finding for that
  page; it is not a Yozigo limit.
- **Speed measuring is at Google's limit for today.** Say so; it works again
  the next day.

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
11. **New research data has an allowance.** `research view=keyword_ideas`, `view=site_lookup` and `view=backlinks` fetch data Yozigo does not hold yet, once, inside the account's research allowance; data Yozigo already holds costs nothing. Read `totals.allowance.state` in the result. Anything other than `ok` means nothing new was fetched: pass on what the result's note says, call the rows stored data, and do not send that view again in this message. Parts named in `totals.not_loaded` are missing, not zero. Never state the allowance as money.
12. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu. A step that names another Yozigo skill runs that skill if it is installed (in Claude Code, `/yozigo:<name>`); if it is not, make the call the result names for that step.

**Connect steps.** No Yozigo account yet: create one at https://accounts.yozigo.ai/signup (an existing account signs in at https://accounts.yozigo.ai/login). Then connect. Claude Code: the Yozigo plugin adds the server; without the plugin, `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`. Either way, run `/mcp` and sign in. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste. Once connected, the brand, its competitors and its questions are set up here in the chat.
<!-- shared:end -->
