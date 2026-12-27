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
rules. This skill audits the homepage and up to three more pages in one run.
It is not a crawl of the whole site, and it does not measure loading speed.
Say both in the report.

## Steps

1. **First batch, three calls**, with the brand:
   - `list_my_brands`
   - `get_ai_traffic view=crawlers`
   - `get_seo view=top_pages`

2. **Second batch, up to five calls.** These read one page each:
   - `audit view=ai_access` with `domain`
   - `audit view=live` with `url` set to the homepage
   - `audit view=live` for up to three more pages: the first rows of the top
     pages result. If the person gave one page URL, audit that page and the
     homepage only.

3. **If an audit answers that it is still running**, do not call again in this
   message. Report the pages that finished, name the ones pending, and offer
   to fetch them next.

4. **Read access first.** In the `ai_access` result every row is a check with
   `passed` true or false. A failed check here comes before everything else,
   because a page AI cannot reach earns nothing. In the crawlers result read
   `totals.robots_blocked`, `totals.robots_not_mentioned` and the bots that
   came.

5. **Read each page audit.** `totals.page_score`, `totals.site_score`, the
   score per category, and the rows: each is a check with `action` (Fix is a
   failed check, Improve is a passed check that still loses points),
   `points_lost`, `issue` and `fix`.

6. **Look for the same fix on several pages.** A check that fails on every
   audited page is probably in the template. Say how many of the audited pages
   it hit. Do not extend that count to pages you did not audit.

## Deliverable

- **Can AI read the site.** The access checks that failed, or one line saying
  all passed. AI bots seen in the window, and how many are blocked by
  robots.txt.
- **Page scores:**

  | Page | Score | Top category to fix |
  | --- | --- | --- |

- **Fixes, largest loss first:**

  | # | Fix | Points lost | Pages audited that have it | What to change |
  | --- | --- | --- | --- | --- |

- **What was not checked.** How many pages were audited, and that speed is not
  measured here. If a row says to use PageSpeed Insights, pass that on as the
  place to measure speed. Do not state a speed figure.

Then offer one step: `generate_fix` with `view=robots`, `view=llms_txt` or
`view=schema` when the matching access check failed, or the largest fix
otherwise.

## What not to do

- Do not call a four-page audit a site audit without saying how many pages it
  covers.
- Do not quote a fix that is not in the rows.
- Do not fetch pages yourself to extend the audit.

## When something fails

- **No top pages are stored.** Audit the homepage only and say so. SEO data is
  loaded from SEO Research in the Yozigo app.
- **The crawlers result is empty.** Read `empty_reason`: the crawl tracker may
  not be connected. That is a setup finding, not a sign that no bot came.
- **A page cannot be fetched.** Report it as a finding for that page.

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
