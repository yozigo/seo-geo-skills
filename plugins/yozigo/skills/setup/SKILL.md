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

## Steps

1. **`list_my_brands`.** Read the result and pick the first line that fits.

   | What you see | What to say and do |
   | --- | --- |
   | No Yozigo tools in this session | Give the connect steps from the rules below. Stop. |
   | The person cannot sign in, or `orgs` is empty | They need an account. Send them to https://accounts.yozigo.ai/signup to create it and add their brand. Ask them to tell you when it is done. Stop. |
   | An organisation with an empty `brands` list | The account exists and has no brand yet. Ask them to sign in at https://accounts.yozigo.ai/login and add the brand. Stop. |
   | A brand with no `latest_data` | The brand exists and its first check has not finished. Say so, and offer to look again later. |
   | A brand with `latest_data` | Go to step 2. |

2. **Show what is tracked.** One batch, with the brand:
   - `get_brand_context view=profile`
   - `get_brand_context view=plan`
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

- **Several organisations.** List them with their plans and ask which one to
  use.
- **The plan has ended.** The result says so. Pass on what the result says, and tell
  the person a plan is chosen in the Yozigo app after signing in at
  https://accounts.yozigo.ai/login.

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
