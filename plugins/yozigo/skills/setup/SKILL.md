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
   | No Yozigo tools in this session | Give the connect steps from the rules below. Stop. |
   | The person cannot sign in, or `orgs` is empty | They need an account. Send them to https://accounts.yozigo.ai/signup to create it and add their brand. Ask them to tell you when it is done. Stop. |
   | No organisation holds a brand | The account exists and has no brand yet. Ask them to sign in at https://accounts.yozigo.ai/login and add the brand. Stop. |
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
- **The plan has ended.** The result says so. Pass on what the result says, and tell
  the person a plan is chosen in the Yozigo app after signing in at
  https://accounts.yozigo.ai/login.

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
