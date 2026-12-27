---
name: action-plan
description: >
  Look at how a brand stands in AI answers and decide the one thing its owner
  should do next, in plain language, without making them choose. Use when the
  person does not know where to start, asks how they are doing in ChatGPT or AI
  search, what is wrong, what to do first, or gives a website with no specific
  question. Also the right entry point for anyone new to Yozigo.
argument-hint: "<your website or brand>"
---

# Action plan

**Input:** `$ARGUMENTS` is the website or brand. If it is empty or still literal,
take it from the person's message. If they named none, the account check shows
their brands.

Someone gave you a brand and does not know what to ask. Look, decide, and do
the first thing for them.

**Question to send:** `What should <brand> do first?`

## Steps

1. **One batch of four calls.** Pass the brand on the last three.
   - `list_my_brands`
   - `get_opportunities view=growth_plan`
   - `get_visibility view=overview`
   - `get_brand_context view=coverage`

   The overview can carry a note not to call `get_opportunities` for this
   week's actions. That note is about the action list. The growth plan is a
   different view, and this skill needs it.

2. **Check the data is there.** Only the AI answers feed gates the plan: if
   the coverage result shows it missing, there is no plan to give yet. Say
   so, say how to fill it (`how_to_fill`), and stop. Another feed that is
   missing or stale gets one line under "What I checked", and only when the
   first lever depends on what it powers (`powers`).

3. **Read where they stand** from the overview:
   - `totals.visibility_pct`, `totals.visibility_change_pts`,
     `totals.responses`, and the window in `applied.window`;
   - `verdict`, an object beside `totals` (not inside it): `status`,
     `you_pct`, `peer_median_pct` and `peers`, the number of tracked
     competitors the median is taken over.

4. **Take the first row of the growth plan.** The server ranked the levers by
   expected impact. The row's `evidence` is the reason. Its `next_tool` and
   `next_args` are the first step.

   If a note says some levers could not be checked, the list is partial and
   its first row may not be the top lever. Then look at the overview's
   `guide`: when it names a lever that is missing from the rows, lead with
   that one, and say the plan came back partial.

5. **Name that first step in plain words.** For a lever not in this table,
   follow the row's `next_tool` and `next_args` as given.

   | `lever` | What it means | First step |
   | --- | --- | --- |
   | `beat_competitor` | AI names a rival on questions where it does not name you | the `competitor-analysis` skill on the rival in `next_args.competitor` |
   | `win_prompts_with_content` | Questions where you are absent from every answer | the `content-brief` skill with `next_args.prompt_id` |
   | `act_on_opportunities` | Yozigo already holds open actions for you | `get_opportunity` with an `opportunity_id`, then show its steps |
   | `get_placed_on_cited_sites` | Sites AI cites for your questions accept placements | `get_sources view=placements` |
   | `join_communities` | Community and social sites carry a share of the citations | `get_sources view=pages` with `source_type=social_media` |
   | `track_new_competitors` | AI often names a brand you do not track | `get_competitors view=suggested` |

   Two details:
   - `win_prompts_with_content` gives the prompt's id, not its wording. Call
     it "the question you are most absent from", and name it when the brief
     comes back. Do not guess the wording.
   - For `act_on_opportunities`, the overview sometimes carries
     `totals.week_plan`, the week's actions ordered by impact. When it is
     there, take the action from its first row. When it is not, use the
     lever's `next_args.opportunity_id`.

6. **Offer to run it now**, and run it after a yes.

## Deliverable

Short. A page, not a report.

- **Where you stand.** Two or three sentences: how often AI answers name the
  brand, over how many answers and which dates, and how that compares with the
  competitor median. One or two figures, each with its period.
- **The one thing holding you back.** The first lever and its evidence, in
  plain words.
- **Do this first.** What it is, why it comes before the others for this
  brand, and the effort the row states (`effort`).
- **Then these two.** The second and third rows, one line each, marked as
  later.
- **What I checked.** One line naming the four results, so the person can see
  the figures are theirs.

Close by offering to run the first step.

## What not to do

- Do not list every lever with equal weight. The person asked what to do
  first.
- Do not turn `size` into a forecast. It counts prompts, actions or sites. It
  is not a traffic or revenue estimate.
- Do not recommend a step the results do not support.

## When something fails

- **`get_opportunities` returns no rows.** Read its `empty_reason`. With no
  levers, lead with the overview and offer the `ai-visibility` skill.
- **`verdict` is absent.** Do not compare, and do not give a reason for its
  absence: the results do not state one.
- **A result is marked low sample.** Call the figure an early signal.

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
