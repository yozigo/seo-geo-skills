---
name: competitor-analysis
description: >
  Compare a brand with its competitors in AI answers and on Google, and find
  where a rival wins. Also finds the competitors of any website on Google,
  with their keywords and backlinks. Use when the person asks who their
  competitors are, why AI recommends a competitor over them, about share of
  voice, which keywords competitors rank for that they do not, who competes
  with a given domain, or wants a battlecard for one rival.
argument-hint: "[your brand] [competitor name or domain]"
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

# Competitor analysis

**Input:** `$ARGUMENTS` is the brand and, if given, one competitor. If it is
empty or still literal, take both from the person's message.

**Question to send:** `Who is named instead of <brand>?`

## Steps

1. **One batch of three calls.** Pass the brand on the last two.
   - `list_my_brands`
   - `get_competitors view=landscape`
   - `get_seo view=scorecard`

2. **Pick the rival to study.** The one the person named. If they named none,
   the first landscape row where `is_you` is false.

3. **Read the standing in AI answers** from the landscape: each brand's
   `share_of_voice_pct`, `mention_rate_pct`, `avg_position` and
   `sentiment_score`, and in `totals` the brand's own share and `your_rank`.
   The unit of `responses` here is prompt checks, not answers: quote it the
   way the result's `units` define it. If `showing` says fewer rows came back than there are
   brands, say so.

4. **Read the standing on Google** from the scorecard: `organic_traffic`,
   `organic_keywords`, `referring_domains` and `domain_rank` per site. A value
   of null means that side is not loaded. Quote the "data as of" date when the
   result carries one. The scorecard covers the sites tracked on Google, which
   can be a different set from the brands tracked in AI answers. Keep the two
   tables apart, and do not fill one from the other.

5. **Read the keyword gap** (it comes with step 6). Rows are keywords a
   competitor ranks for and the brand does not, with `search_volume`, `difficulty`, `cpc` and each
   competitor's position. This call returns the missing keywords only, so a
   zero for weaker or stronger in `totals.counts` does not mean there are
   none. Near misses come from the same view with `gap_type=weaker`, in a
   later message. Report the count in `showing` and any note about keywords
   left out as the result words them.

   A rival that Yozigo does not track has no row in the landscape, the
   scorecard or the gap. Follow "Any website on Google" for it.

   Leave out a competitor's own name and any keyword that is not about what
   the brand sells, and say how many you left out. Order the rest by what the
   brand can win: low `difficulty` first among keywords with a real
   `search_volume`. Name the country the result was read for.

6. **A second batch of three calls.**
   - `get_seo view=keyword_gap` with `max_difficulty=45`, `limit=40`, and
     `competitors` set to the scorecard's competitor sites that are close to
     the brand's own business. Leave out a site with more than twenty times
     the `organic_keywords` of the middle competitor: a large general site
     ranks for so many broad terms that they bury the winnable ones. Say
     which site you left out. If only large sites are tracked, send all.
   - `get_competitor view=gap` with `competitor` set to the rival's name. It
     returns the prompts where AI names the rival and not the brand, the
     sites behind those answers, and in `totals.by_engine` the share of
     answers naming the rival (`rival_pct`) and the brand (`you_pct`) on each
     engine.
   - `research view=competitors` with `domain` set to the brand's own
     website. It returns the sites that rank on Google for the same searches
     as the brand, whether Yozigo tracks them or not: `competitor`,
     `shared_keywords`, `organic_keywords`, `organic_traffic`,
     `referring_domains`, `domain_rank`. Sites here that are not in the
     scorecard are competitors on Google the brand does not track yet.

## Any website on Google

When the person names a website that is not a tracked competitor, or asks
who competes with any domain, Yozigo finds that site's competitors on Google
and compares them, with keywords and backlinks. It cannot say how AI answers
treat a brand it does not track. Call the website the person named "the
site".

1. **One batch of three calls**, with the brand on each.
   - `list_my_brands`
   - `research view=competitors` with `domain` set to the site
   - `research view=site_lookup` with `domain` set to the site and `limit=100`

   Set `country` on both research calls when the person named one. Each is
   fetched once and kept; a site nobody has looked up before uses the
   account's research allowance (see the rule on it below).

2. **Pick the competitor to study.** The one the person named, if it is in
   the competitor rows. Otherwise the first row that is a business like the
   site. The list is built from shared Google results, so it can hold a
   directory, a marketplace or a site many times larger: say which rows are
   which, and do not call such a row a rival.

3. **A second batch of two calls.**
   - `research view=site_lookup` with `domain` set to that competitor and
     `limit=100`
   - `research view=backlinks` with `domain` set to the site

4. **If `totals.status` is `running`** on a call, send the same call again
   after `retry_after_seconds` while calls are left (eight in all). The
   competitor list comes back as soon as it is there: when
   `totals.not_loaded` names the linking sites or domain rank of the
   competitors, those figures are still being fetched. Report the rows
   without them and say so; they are there on the next run.

5. **Read the results.**
   - Competitor rows: `competitor`, `shared_keywords` (searches where both
     rank), `organic_keywords`, `organic_traffic`, `referring_domains`,
     `domain_rank` (0 to 100, higher is stronger).
   - Each site lookup: `totals` holds `organic_traffic`, `organic_keywords`,
     `backlinks`, `referring_domains`, `domain_rank`, `country` and
     `data_as_of`; rows are that site's keywords with `google_position`,
     `search_volume`, `traffic`, `difficulty` and the ranking `url`. The rows
     are the site's first hundred keywords by visits, not all of them.
   - Backlink rows: the sites linking to the site, strongest first.
   - A part named in `totals.not_loaded` is missing, not zero.

6. **Work out the gaps from the two keyword lists**, and say they come from
   each site's first hundred keywords:
   - **Keyword gaps:** keywords where the competitor's `google_position` is
     10 or better and that are not in the site's list.
   - **Near misses:** keywords in the site's own list at position 4 to 20.
     These are the closest to more visits.
   - **Backlink gap:** the two sites' `referring_domains` and `domain_rank`
     side by side.

### Deliverable for any website

1. **Who competes with the site on Google**, one row per competitor returned,
   in the server's order:

   | Competitor | Keywords shared | Keywords it ranks for | Visits / mo | Linking sites | Domain rank |
   | --- | --- | --- | --- | --- | --- |

2. **The site and the competitor side by side:** visits a month, keywords,
   backlinks, linking sites, domain rank, with the country and date.
3. **Keyword gaps.** Keyword, searches a month, difficulty, the competitor's
   position, the page of the competitor that ranks.
4. **Near misses.** Keyword, searches a month, the site's position, the page.
5. **Backlinks.** The gap in linking sites, and the site's strongest linking
   sites.
6. **Verdict**, in two or three sentences: where the competitor is ahead
   (keywords, links or both), with the figures, and the first thing to do.
   Say that this is the Google side only.

Then offer one step: the `content-brief` skill on the first keyword gap. To
have AI answers compared too, the site is added as a tracked competitor with
the `setup` skill: say so in one line.

## Deliverable

1. **In AI answers**, one row per brand the landscape returned:

   | Brand | Share of voice % | Mention rate % | Avg position | Sentiment |
   | --- | --- | --- | --- | --- |

2. **On Google**, one row per site the scorecard returned:

   | Site | Traffic / mo | Organic keywords | Referring domains | Domain rank |
   | --- | --- | --- | --- | --- |

3. **Where the rival wins in AI answers.** The prompts, the engines, and the
   sites AI cites there.
4. **Keyword gaps on Google.** Keyword, searches a month, difficulty, the best
   competitor position.
5. **Verdict**, in two or three sentences, on the three gaps these results
   measure: the prompts where AI names the rival and not the brand, the
   keywords a competitor ranks for and the brand does not, and authority
   (referring domains and domain rank). State each with its figures. They
   are in different units, so do not rank one against another. The results
   do not show whether the brand has a page for a prompt, so do not say it
   has none.

Then offer one step: the `content-brief` skill on the first prompt the rival
wins. Mention in one line that `get_backlinks view=gap` shows the pages that
link to rivals and not the brand, for the authority side.

## What not to do

- Do not present a raw diff of two lists. Say what the difference means.
- Do not compare in AI answers against a site Yozigo does not track for this
  brand. It has no AI data here; its Google side comes from "Any website on
  Google".
- Do not call every site in the competitor list a rival. It lists sites that
  share Google results, which includes directories and far larger sites.

## When something fails

- **The rival is not tracked.** Say so, and offer
  `get_competitors view=suggested` as the next step: it lists brands AI names
  that the brand does not track yet. A competitor is added in the Yozigo app.
  For its Google side, run "Any website on Google".
  `audit view=compare` can still compare one page of any public site with one
  of the brand's pages.
- **The scorecard shows null values.** That data is not loaded. Say which side
  is missing and that it is loaded from SEO Research in the Yozigo app.
- **No tracked competitors.** The landscape is empty. Offer
  `get_competitors view=suggested` as the next step.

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
