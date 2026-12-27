---
name: content-demand-finder
description: >
  Find what customers ask AI assistants in a market and turn it into content
  to write. With a Yozigo account it uses measured demand; with no account it
  reasons from the business description and states no numbers. Use when the
  person does not know what to write about, asks for content ideas, a content
  plan, or what their customers ask ChatGPT.
argument-hint: "<website> [what you sell] [who buys] [market]"
---

# Content demand finder

**Input:** `$ARGUMENTS` is the website and anything the person said about what
they sell, who buys and where. If it is empty or still literal, take it from
the person's message.

This skill has two modes. Send the mode A batch. If there are no Yozigo tools
in the session, or `list_my_brands` shows no brand, switch to mode B: in this
skill that replaces the "stop" in rule 1.

## Mode A: the person has a brand in Yozigo

**Question to send:** `What do customers of <brand> ask?`

1. **One batch of four calls**, with the brand:
   - `list_my_brands`
   - `get_demand view=suggested` with `limit=15`
   - `get_demand view=fanout_clusters` with `limit=10`
   - `get_prompts view=content_targets`

2. **Read the suggested questions**: what people ask AI in this market. Each
   row has `prompt`, `funnel`, `intent`, `region`, `demand_level`, and a
   Google `keyword` with its `search_volume`. That volume belongs to the
   keyword, which can fit the question loosely. It is not a count of people
   asking AI.

3. **Read the fan-out clusters**: the groups of searches AI engines ran behind
   the scenes while answering. Each row has `cluster`, `description`, `times`,
   `queries`, `prompts` and `trend`. A page that answers a whole group serves
   many questions at once.

4. **Read the content targets**: the tracked prompts most winnable with
   content, with the post type and the reason (`why`). The reason says
   whether to write a new page or to improve a page AI already cites.

### Deliverable for mode A

- **What people ask AI in your market.** The suggested questions, grouped by
  funnel stage, with the country each row states. Say how many there are in
  all, from `showing`.
- **What AI searches for behind the scenes.** The fan-out groups.
- **Work on these first.** The first content targets, each with its post type
  and reason, in the server's order. Mark each as a new page or as a page to
  improve, as its reason says.

Then offer the `content-brief` skill on the first target.

## Mode B: no Yozigo tools, or no brand

Make no data calls. Work from what the person tells you.

**The hard rule of this mode: state no measurement.** No search volume, no
visibility figure, no count of answers, as a number or as a range. Words such
as "likely" or "commonly asked" are fine; they are claims about customers, not
measurements.

1. **Collect four things**, asking once for whatever is missing: the website,
   what they sell, who buys, and the market or country. If only a website is
   given, infer the rest and say what you inferred in one line.

2. **Find five customer problems**, in the customer's words. A problem, not a
   topic: "I cannot tell which tool my team will actually use" is a problem;
   "tool selection" is not.

3. **Write six questions under each problem**, phrased the way a person would
   ask an AI assistant. Mark each as learning, comparing or choosing.

4. **Pick ten to check first.** Rank by how close the question is to a buying
   decision, then by whether this business can answer it better than a
   generalist. Say that this ranking is your reading of the business and not a
   measurement.

### Deliverable for mode B

- **Business read.** Three lines: what they sell, who buys, where. Mark
  anything inferred.
- **Five problems**, each with its six questions.
- **Ten to check first**, each with one sentence of reasoning.
- **Next step: measure it.** Say plainly that nothing above was measured.
  Say that Yozigo asks a brand's tracked questions to AI engines on a
  schedule and reports who gets named and cited. To see the real answers:
  a person with no account creates one at https://accounts.yozigo.ai/signup
  and adds the brand; a person whose account has no brand yet adds it at the
  address the `list_my_brands` result gave. Then they connect, using the
  connect steps below. Offer to continue with the `action-plan` skill once
  that is done; in this mode that offer is the one next step.

## Quality bar for mode B

- Would a competitor's list look the same? If yes, the problems are too
  general. Redo step 2.
- Is any figure in the report a measurement? If so, delete it.
- Does the close say plainly that nothing here was measured?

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
