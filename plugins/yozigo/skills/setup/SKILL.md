---
name: setup
description: >
  Get a person started with Yozigo: check whether they have an account and a
  brand, send them to create one if not, and show what is being tracked once it
  exists. Use when the person says they are new, asks how to get started, wants
  to track their brand in ChatGPT and other AI assistants, asks what their
  account covers, or when another Yozigo skill found no account or no brand.
argument-hint: "<your website>"
---

# Setup

**Input:** `$ARGUMENTS` is the website to set up. If it is empty or still
literal, take it from the person's message.

Every other Yozigo skill reads from a brand that is set up. This skill finds
out how far the person has got and moves them one step.

**Question to send:** `What is set up for <brand>?`

## Steps

1. **`list_my_brands`.** Find the brand the person named, or their only
   brand, and pick the first line that fits it. Other organisations and
   brands in the result do not decide the line.

   | What you see | What to say and do |
   | --- | --- |
   | No Yozigo tools in this session | They are not connected, or have no account yet. Give the connect steps from the rules below, with their sign-up line. Stop. |
   | `list_my_brands` says no brand is set up, or `orgs` is empty, or no organisation holds a brand | The account exists and has no brand yet. Pass on the address the result gives, or https://accounts.yozigo.ai/login, and ask them to add the brand there. Stop. |
   | The brand's organisation carries `blocked` | The plan is inactive. Pass on what `blocked` says, address included. Stop. |
   | A brand with no `latest_data` | The brand exists and its first check has not finished. Say so, and offer to look again later. |
   | A brand with `latest_data` | Go to step 2. |

2. **Show what is tracked.** One batch, with the brand:
   - `get_brand_context view=profile`
   - `get_brand_context view=plan` with `detail=full`
   - `get_brand_context view=coverage`

3. **Point out what is thin.** Few tracked competitors, one country, a feed
   that is missing or stale in coverage, or little allowance left in the plan.
   Each of these changes what the other skills can show.

## Deliverable

- **Your account.** Organisation, brand, plan, in one line.
- **What Yozigo tracks for you.** Countries, AI engines, topics, competitors
  and the check schedule, from the profile.
- **Your allowance.** What the plan includes and what is left, from the plan
  view.
- **Data that is loaded.** One line per feed from coverage: fresh, stale or
  missing, and what it powers.
- **One thing to fix in the setup**, if any, and where in the Yozigo app it is
  done.

Then offer the `action-plan` skill.

## What not to do

- Do not create, change or remove anything. Adding a brand, a competitor or a
  prompt is done in the Yozigo app.
- Do not quote a trial length, a price or a plan limit from memory. Quote only
  what the plan view returns.
- Do not describe a missing feed as a zero.

## When something fails

- **The brand is in several organisations, or the person named none and has
  several.** List them with their plans and ask which one to use.
- **A call answers that the plan is inactive.** Pass on what the result
  says, including its address.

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
