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
   - `get_whats_changed view=digest` with the brand and `detail=full`

   If the person gave the date something went live, use
   `get_whats_changed view=around` with `date` in place of the digest.

2. **Check both periods are comparable before calling any change real.**
   Compare `totals.responses` with `totals.responses_prev`, the AI answers
   collected in each period. State both. If one period collected over a tenth
   fewer answers than the other, say that before the headline: part of the
   movement may come from the missing checks.

3. **Read the headline movement** in `totals`: `visibility_pct` against
   `visibility_pct_prev` and `visibility_change_pts`, `sentiment_score`
   against `sentiment_score_prev`, `avg_position` against `avg_position_prev`,
   `prompts_gained` and `prompts_lost`. `verdict`, an object beside `totals`,
   compares the brand with the median of its tracked competitors.

4. **Read what moved** in the rows. Each row has a `kind`: a prompt, a
   competitor or a source. They come grouped in that order, biggest move
   first within each kind.

## Deliverable

- **In one line.** Up, down or flat, by how many points, for which dates,
  against the period of equal length before it.
- **Is it comparable.** The answers collected in each period, and what that
  means for the headline.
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
   - No Yozigo tools in this session: say what you were about to pull, give the connect steps below, and stop.
   - The tools are there but the person cannot sign in, or `orgs` comes back empty: they have no Yozigo account yet. Send them to https://accounts.yozigo.ai/signup to create one (an existing account signs in at https://accounts.yozigo.ai/login), ask them to tell you when it is done, and stop.
   - No organisation holds a brand: ask them to add their brand in the Yozigo app after signing in, and stop. An organisation with no brand does not matter when another one holds the brand.
   - The brand they named is not in the list: show the brands that are, and ask which to use. Stop.
   - Several brands and none named: ask which one, and stop.
   - A brand with no `latest_data`: its first check has not finished. Say so. Do not report it as zero.
2. **Every figure comes from a tool result** and is quoted with its period and its unit. When a result carries an `empty_reason`, pass the reason on. Missing is never zero. When `notes` or `showing` say that rows were left out or that more exist, call the list partial.
3. **Never fill a gap** with a web search, a page fetch, or what you already know about the site. A guessed figure looks the same as a measured one to the person reading it.
4. **`question` is the skill's own sentence**, given under "Question to send", with the brand filled in, and the same on every call of one run. Do not put the person's message or the slash command there. The server reads filters out of that text: a skill's name becomes a topic filter, and an engine named in a topic becomes an engine filter. What the person did ask for goes into arguments you set yourself: `engines`, `region` or `country`, `window`, `topics`, `include`. For a call outside a skill's steps, such as the step after a yes, send what that call is for as one plain sentence. Then read `applied` and `notes` in each result: if the result was narrowed by a topic, engine, country or source the person did not ask for, say which one before any figure.
5. **Call budget for one message:** at most four calls, sent together. Calls that read one named thing (`get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`) may follow in a second batch, up to eight calls in total; any other call past the fourth is not run. The connector's own instructions state the limit of four; it runs these one-item reads past it. A call that answers "not run" is never repeated: report what you have. A call that answers `busy` did not run and may be sent once more.
6. **Keep the server's order.** Rows arrive ranked by rule. Choose from the top and explain the choice. Do not re-rank and do not attach a score of your own.
7. **Where the host shows Yozigo panels** (ChatGPT, claude.ai), do not repeat their rows: give the verdict, the one thing to do, and the offer. In a terminal (Claude Code), write the deliverable in full; a note in a result that says a panel already shows the rows does not apply there.
8. **Change nothing on the account.** These skills read. Adding a brand, a competitor or a prompt is done by the person in the Yozigo app.
9. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu. A step that names another Yozigo skill runs that skill if it is installed (in Claude Code, `/yozigo:<name>`); if it is not, make the call the result names for that step.

**Connect steps.** Claude Code: `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`, then `/mcp` to sign in. The Yozigo plugin does this for you. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste.
<!-- shared:end -->
