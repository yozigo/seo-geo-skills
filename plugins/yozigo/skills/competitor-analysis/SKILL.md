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

## Steps

1. **One batch of four calls.** Pass the brand on the last three.
   - `list_my_brands`
   - `get_competitors view=landscape`
   - `get_seo view=scorecard`
   - `get_seo view=keyword_gap`

2. **Pick the rival to study.** The one the person named. If they named none,
   the one the landscape result names in `guide`. If there is no `guide`, the
   first row where `is_you` is false.

3. **Read the standing in AI answers** from the landscape: each brand's
   `share_of_voice_pct`, `mention_rate_pct`, `avg_position` and
   `sentiment_score`, and in `totals` the brand's own share and `your_rank`.
   The unit of `responses` here is prompt checks, one per prompt per day. Say
   so if you quote it.

4. **Read the standing on Google** from the scorecard: `organic_traffic`,
   `organic_keywords`, `referring_domains` and `domain_rank` per site. A value
   of null means that side is not loaded. Quote the "data as of" date when the
   result carries one.

5. **Read the keyword gap.** Rows are keywords a competitor ranks for and the
   brand does not, with `search_volume`, `difficulty`, `cpc` and each
   competitor's position. `totals.counts` splits them into missing, weaker and
   stronger. To see near misses, call the same view with `gap_type=weaker` in
   a later message.

6. **See where the rival wins in AI answers**, in a second batch:
   `get_competitor view=gap` with the rival's name. It returns the prompts
   where AI names the rival and not the brand, the engines that favour it, and
   the sites behind those answers.

## Deliverable

1. **Comparison table**, one row per brand:

   | Brand | Share of voice % | Mention rate % | Avg position | Traffic / mo | Organic keywords | Referring domains |
   | --- | --- | --- | --- | --- | --- | --- |

2. **Where the rival wins in AI answers.** The prompts, the engines, and the
   sites AI cites there.
3. **Keyword gaps on Google.** Keyword, searches a month, difficulty, the best
   competitor position.
4. **Verdict**, in two or three sentences: is the brand losing on content
   (prompts and keywords with no page), on authority (referring domains far
   below), or on the sites AI cites? Use only what the results show.

Then offer one step: the `content-brief` skill on the first prompt the rival
wins, or `get_backlinks view=gap` for the pages that link to rivals and not
the brand.

## What not to do

- Do not present a raw diff of two lists. Say what the difference means.
- Do not compare against a site Yozigo does not track for this brand. It has
  no data here.

## When something fails

- **The rival is not tracked.** Say so. `get_competitors view=suggested` lists
  brands AI names that the brand does not track yet. A competitor is added in
  the Yozigo app. `audit view=compare` can still compare one page of any
  public site with one of the brand's pages.
- **The scorecard shows null values.** That data is not loaded. Say which side
  is missing and that it is loaded from SEO Research in the Yozigo app.
- **No tracked competitors.** The landscape is empty. Offer
  `get_competitors view=suggested`.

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
