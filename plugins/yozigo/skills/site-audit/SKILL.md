---
name: site-audit
description: >
  Check whether AI engines can reach, read and quote a website, score its key
  pages, and rank the fixes. Use when the person asks whether their site is
  technically ready for AI search, whether robots.txt blocks AI bots, which AI
  crawlers visit, why a page is not cited, or wants an audit of a page or of
  their site.
argument-hint: "<your website or one page URL>"
---

# Site audit

**Input:** `$ARGUMENTS` is the website, or one page URL. If it is empty or
still literal, take it from the person's message.

**What this is, and is not.** Yozigo scores one page per call with fixed
rules. This skill audits the homepage and up to two more pages in one run, and
offers the next pages after that. It is not a crawl of the whole site. It
reports page size; it does not measure loading speed. Say both in the report.

**Question to send:** `Can the site of <brand> be read and quoted?`

## Steps

1. **First batch, four calls**, with the brand:
   - `list_my_brands`
   - `get_ai_traffic view=crawlers`
   - `get_seo view=top_pages`
   - `audit view=ai_access` with `domain`

2. **Second batch, three calls**, each with `limit=30` so that every check
   comes back:
   - `audit view=live` with `url` set to the homepage. Write the address the
     way the top pages result writes it (with or without `www`). With no top
     pages, use `https://` and the brand's domain.
   - `audit view=live` for the first two rows of the top pages result that are
     not the homepage. Their address is in `page`.

   If the person gave one page URL, audit that page and the homepage only.

3. **One call is left. Use it once**, for the first of these that applies:
   - the access check answered `busy`: send it again;
   - the homepage audit came back with no page score and a
     `retry_after_seconds`: call it again with the same `url`.

   Anything else that is still pending stays pending. Yozigo keeps a running
   audit for a short time, so the next message can fetch it.

4. **Read access first.** In the `ai_access` result every row is one check and
   says whether it passed. A check that passed and still carries an `issue`
   is worth one line, with its `fix`. A failed check here comes before everything else,
   because a page AI cannot reach earns nothing. In the crawlers result read
   `totals.robots_blocked`, `totals.robots_not_mentioned` and the rows, one
   bot each. If `showing` says more bots exist than the rows hold, say "top N
   of M".

5. **Read each page audit.** `totals.page_score`, the score per category, and
   the rows. Each row is a check with `action` (Fix is a failed check, Improve
   is a passed check that still loses points), `points_lost`, `issue` and
   `fix`. Rows come in the server's order: Fix rows first, then Improve rows,
   each by points lost.
   - `totals.site_score` is there only when the site checks finished. Take it
     from any audit that has it.
   - A result with a page score whose status is still running has finished
     the page checks and not the site checks. Report the page score.
   - A row whose `fix` is empty has no fix text. Say so; do not write one.

6. **Look for the same failed check on two or more audited pages.** It may sit
   in a shared page template; that is a guess, so say it as one. Say how many
   of the audited pages it hit. Do not extend that
   count to pages you did not audit.

## Deliverable

- **Can AI read the site.** The access checks that failed, or one line saying
  all passed, or that the check did not run. AI bots seen in the window, how
  many crawls, and how many bots robots.txt blocks.
- **Scores.** The site score, and:

  | Page | Score | Weakest category |
  | --- | --- | --- |

- **On several pages.** The failed checks that two or more audited pages
  share: the check, which pages, points lost per page, what to change. Leave
  the section out when there is none.
- **Page by page.** For each page, its first three rows in the server's
  order: the check, points lost, the issue, the fix.
- **What was not checked.** How many pages were audited, anything still
  pending, and that loading speed is not measured here. If a row says to use
  PageSpeed Insights, pass that on as the place to measure speed. Do not state
  a speed figure.

Then offer one step, the first of these that applies:

1. something is pending: fetch it;
2. an access check failed: `generate_fix` with the view that matches it
   (`view=robots`, `view=llms_txt` or `view=schema`);
3. otherwise: audit the next top pages, up to three, if any are left.

## What not to do

- Do not call a three-page audit a site audit without saying how many pages it
  covers.
- Do not quote a fix that is not in the rows.
- Do not fetch pages yourself to extend the audit.
- Do not merge the pages' rows into one ranking of your own.

## When something fails

- **No top pages are stored.** Audit the homepage only and say so. SEO data is
  loaded from SEO Research in the Yozigo app.
- **The crawlers result is empty.** Read `empty_reason`: the crawl tracker may
  not be connected. That is a setup finding, not a sign that no bot came.
- **A page cannot be fetched.** Report it as a finding for that page.
- **An audit answers that too many audits are running, or that the daily
  limit is reached.** That is Yozigo's limit, not a finding about the page.
  Name the pages not audited and offer to run them next.
- **The access check did not run** even after the second try. Say so plainly,
  say that reach is therefore unknown, and offer it as the next step.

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
5. **Call budget for one message:** at most four calls, sent together. Calls that read one named thing (`get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`) may follow in a second batch, up to eight calls in total; any other call past the fourth is not run. The connector's own instructions state the limit of four; it runs these one-item reads past it. A call that answers "not run" or "too many requests" is never repeated: report what you have. A call that answers `busy` did not run and may be sent once more.
6. **Keep the server's order.** Rows arrive ranked by rule. Choose from the top and explain the choice. Do not re-rank and do not attach a score of your own.
7. **How much to write.** Results end with a line starting "Shown to the user:", and some carry a note, that ask for a reply of about two sentences because a Yozigo panel shows the rows. In ChatGPT and claude.ai follow it for the rows a panel shows, and still write the parts of the deliverable that no panel shows: the verdict, the reasons, an outline. In a terminal (Claude Code) no panel is drawn: ignore that line and that note, and write the deliverable in full.
8. **Change nothing on the account.** These skills read. Adding a brand, a competitor or a prompt is done by the person in the Yozigo app.
9. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu. A step that names another Yozigo skill runs that skill if it is installed (in Claude Code, `/yozigo:<name>`); if it is not, make the call the result names for that step.

**Connect steps.** No Yozigo account yet: create one at https://accounts.yozigo.ai/signup and add your brand first (an existing account signs in at https://accounts.yozigo.ai/login). Then connect. Claude Code: the Yozigo plugin adds the server; without the plugin, `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`. Either way, run `/mcp` and sign in. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste.
<!-- shared:end -->
