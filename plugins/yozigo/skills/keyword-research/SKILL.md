---
name: keyword-research
description: >
  Find the Google keywords worth writing for, with search volume, difficulty
  and who ranks today, each tied to a question people ask AI. Use when the
  person asks for keywords, keyword research, search volume, keyword
  difficulty, easy keywords, or what to target in content.
argument-hint: "[topic] [country]"
---

# Keyword research

**Input:** `$ARGUMENTS` is the topic and, if given, a country. If it is empty
or still literal, take them from the person's message. With no topic, research
the brand's whole market.

**Where the keywords come from.** Yozigo's stored research for the brand and
the Google keywords of its tracked competitors. A topic outside that set
returns nothing. Yozigo does not look up a new seed from here. Say so when it
matters; never fill the gap with estimates.

## Steps

1. **One batch of three calls**, with the brand:
   - `list_my_brands`
   - `get_seo view=content_keywords`
   - `get_demand view=suggested`

   On the keyword call set `include` to the topic when one was given,
   `country` when one was named, and `min_volume` or `max_difficulty` when the
   person asked for them.

2. **Read the keyword table.** Each row has `keyword`, `search_volume`,
   `difficulty`, `intent` where known, `who_ranks`, `their_position`, and
   `use_for_prompt`, the tracked prompt it fits. The summary says the level
   shown (easy, medium or hard), how many exist at each level, and the "data
   as of" date. The server asks that this one table be the keyword research:
   do not call other `get_seo` views for the same message.

3. **Read the AI side.** The suggested view lists questions people ask AI in
   this market, with intent, funnel stage and measured demand where it exists.

4. **Group by page.** Keywords that share one `use_for_prompt` belong on one
   page. Name each group after that prompt.

## Deliverable

State the country and the "data as of" date first.

| Keyword | Searches / mo | Difficulty | Intent | Who ranks now | Use it for |
| --- | --- | --- | --- | --- | --- |

Then, in prose:

- **Start here.** The first rows, and why: the server orders by fit to the
  prompt, then search volume, at the level shown.
- **Pages to build.** Each group, with the prompt it serves and its keywords.
- **What people ask AI.** The suggested questions that no tracked prompt
  covers yet.
- **What is not here.** If the topic returned nothing, say that it is outside
  the stored research.

Then offer one step: the `content-brief` skill on the first group's prompt.

## What not to do

- Do not state a volume or difficulty that is not in a row.
- Do not re-sort the table by a formula of your own.
- Do not present medium or hard keywords unless the person asks. To see them,
  they say so in their next message.

## When something fails

- **The table is empty with an `include` filter.** The topic is outside the
  stored set. Say so, and offer the table without the filter.
- **`applied` shows a topic or source the person did not ask for.** The server
  read it from the wording. Say which, and offer to run without it.
- **No SEO snapshot is loaded.** The result says so. Keywords are loaded from
  SEO Research in the Yozigo app.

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
