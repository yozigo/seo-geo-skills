---
name: whats-changed
description: >
  Brief a person on what changed in their AI visibility over a period and
  whether the change is real. Use when the person asks what changed this week,
  why visibility dropped or rose, for a weekly summary, for a summary for
  their boss, or whether a page or placement that went live on a date made a
  difference.
argument-hint: "[brand] [period, or the date something went live]"
---

# What changed

**Input:** `$ARGUMENTS` is the brand and, if given, a period or a date. If it
is empty or still literal, take them from the person's message. With no
period, do not pass `window`: the default is the last 7 days against the 7
before. A period the person named goes in `window`.

**Question to send:** `What changed for <brand>?`

## Steps

1. **One batch of two calls:**
   - `list_my_brands`
   - `get_whats_changed view=digest` with the brand and `limit=30`

   If the person gave the date something went live, send
   `get_whats_changed view=around` with `date` as YYYY-MM-DD in place of the
   digest. That view compares equal periods before and after the date. Report
   what it returns, and if it does not give the answers collected in each
   period, say that comparability was not checked.

2. **Check both periods are comparable before calling any change real.**
   Compare `totals.responses` with `totals.responses_prev`, the AI answers
   collected in each period. State both. If one period collected over a tenth
   fewer answers than the other, say that before the headline: part of the
   movement may come from the missing checks.

3. **Read the headline movement** in `totals`: `visibility_pct` against
   `visibility_pct_prev` and `visibility_change_pts`, `sentiment_score`
   against `sentiment_score_prev`, `avg_position` against `avg_position_prev`,
   `prompts_gained` and `prompts_lost`. `verdict`, an object beside `totals`,
   gives `direction` (up, down or flat, as the server judges it) and compares
   the brand with the median of its tracked competitors.

4. **Read what moved** in the rows. Each row has a `kind`: a prompt, a
   competitor or a source. They come grouped in that order, biggest move
   first within each kind.

## Deliverable

- **In one line.** The direction the verdict gives, by how many points, for
  which dates, against the period of equal length before it.
- **Is it comparable.** The answers collected in each period, and what that
  means for the headline.
- **Other figures.** Sentiment and average position, before and now; prompts
  gained and lost; the brand against the competitor median.
- **What moved.** Up to three prompts with before, after and change; the
  competitors that moved, with their change; the sources the digest lists.
  Say only what the rows state. They do not say that a competitor passed the
  brand or that a site started citing it.
- **The place to look.** The prompt with the largest loss, or the largest
  gain when nothing fell. State that it moved. Do not state that it caused
  the headline change.

Then offer one step: reading what AI said on that prompt, which is
`get_prompt view=answers` with its `prompt_id`.

## What not to do

- Do not predict next week. Yozigo does not forecast.
- Do not explain a change with a cause the results do not show.
- Do not compare periods of different lengths.

## When something fails

- **The digest says some parts are incomplete.** Report the parts that are
  complete and name the ones that are not.
- **A change field is absent.** No comparison was made for that figure. Do not
  report it as zero change.
- **The digest has no rows.** Read `empty_reason`. Nothing moved, or no check
  ran in one of the periods.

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
