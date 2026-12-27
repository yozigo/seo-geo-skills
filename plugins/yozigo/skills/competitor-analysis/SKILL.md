---
name: competitor-analysis
description: >
  Compare a brand with its competitors in AI answers and on Google, and find
  where a rival wins. Use when the person asks who their competitors are in AI
  answers, why AI recommends a competitor over them, about share of voice,
  which keywords competitors rank for that they do not, or wants a battlecard
  for one rival.
argument-hint: "[your brand] [competitor name or domain]"
---

# Competitor analysis

**Input:** `$ARGUMENTS` is the brand and, if given, one competitor. If it is
empty or still literal, take both from the person's message.

**Question to send:** `Who is named instead of <brand>?`

## Steps

1. **One batch of four calls.** Pass the brand on the last three.
   - `list_my_brands`
   - `get_competitors view=landscape`
   - `get_seo view=scorecard`
   - `get_seo view=keyword_gap`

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

5. **Read the keyword gap.** Rows are keywords a competitor ranks for and the
   brand does not, with `search_volume`, `difficulty`, `cpc` and each
   competitor's position. This call returns the missing keywords only, so a
   zero for weaker or stronger in `totals.counts` does not mean there are
   none. Near misses come from the same view with `gap_type=weaker`, in a
   later message. Report the count in `showing` and any note about keywords
   left out as the result words them.

   A rival that Yozigo does not track has no row in the landscape, the
   scorecard or the gap. Follow "A website Yozigo does not track" for it.

6. **See where the rival wins in AI answers**, in a second batch:
   `get_competitor view=gap` with `competitor` set to the rival's name. It returns the prompts
   where AI names the rival and not the brand, the sites behind those
   answers, and in `totals.by_engine` the share of answers naming the rival
   (`rival_pct`) and the brand (`you_pct`) on each engine.

## A website Yozigo does not track

When the person names a site that is not a tracked competitor, or asks how
any website does on Google, Yozigo can look that site up on Google. It cannot
say how AI answers treat an untracked brand.

1. **One batch of two calls**, with the brand: `list_my_brands`, and
   `get_seo view=site_lookup` with `domain` set to the site. Set `country`
   when the person named one. The lookup is fetched once and kept; it uses
   the brand's research allowance (rule 9).
2. **If `totals.status` is `running`**, wait `retry_after_seconds` and send
   the same call again, up to twice.
3. **Read the result.** `totals` holds `organic_traffic`, `organic_keywords`,
   `backlinks`, `referring_domains`, `domain_rank`, `keywords_ranked`,
   `top_pages`, `country` and `data_as_of`. Rows are the site's keywords with
   `google_position`, `search_volume`, `traffic`, `difficulty`, `cpc` and the
   ranking `url`. A part named in `totals.not_loaded` is missing, not zero.
4. **Report** the site's size on Google, its first keywords in the server's
   order, and its top pages, with the country and date. Say that this is the
   Google side only. Then offer one step: `get_seo view=scorecard` to set it
   beside the brand's own figures, or, to have AI answers compared too, adding
   the site as a competitor in the Yozigo app.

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
  brand. It has no AI data here; its Google side comes from the lookup above.

## When something fails

- **The rival is not tracked.** Say so, and offer
  `get_competitors view=suggested` as the next step: it lists brands AI names
  that the brand does not track yet. A competitor is added in the Yozigo app.
  For its Google side, run "A website Yozigo does not track".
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
