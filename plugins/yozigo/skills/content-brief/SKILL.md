---
name: content-brief
description: >
  Build a content brief from what AI engines search for and cite when they
  answer one question, so a page can win that question. Use when the person
  asks what to write, wants a brief or an outline for a prompt or keyword,
  wants a blog post that gets them recommended by AI, or asks which page to
  write next.
argument-hint: "<the question or keyword to win>"
---

# Content brief

**Input:** `$ARGUMENTS` is the question or keyword to win. If it is empty or
still literal, take it from the person's message.

**Question to send:** `What should one new page of <brand> cover?` The topic
goes in `prompt`, never in `question`: an engine named in the topic would
narrow the brief to that engine.

## Steps

1. **No topic given.** One batch: `list_my_brands` and
   `get_prompts view=content_targets`. Show the first three targets with the
   post type and the reason each row gives, recommend the first, and ask for a
   yes. Stop here.

2. **Topic given.** One batch of three calls, with the brand:
   - `list_my_brands`
   - `get_content_brief` with `limit=50` and `prompt` set to the topic. If
     the topic came from an earlier Yozigo result that holds a `prompt_id`,
     pass `prompt_id` and leave `prompt` out.
   - `get_brand_context view=writer` with `limit=50`

3. **When the brief answers that no tracked prompt is worded like the
   topic**, do not write a brief from memory. Make one more call,
   `get_prompts view=list` with `limit=100`, pick the tracked prompts closest
   in meaning to the topic, show up to five, and ask which to use. If none is
   close, say so. A new prompt is added to tracking in the Yozigo app. Stop here.

4. **Read the evidence** in the brief result:
   - the rows are the searches AI engines ran to answer this prompt, with how
     often (`times`). These are what the page has to answer;
   - `totals.pages_ai_cites`: the pages AI cites today, with the number of
     answers citing each;
   - `totals.your_pages_cited`: the brand's own pages that are cited, if any;
   - `totals.visibility_pct` over `totals.responses` answers, and the window;
   - `totals.keywords`: Google keywords for this prompt, each with `role`,
     `search_volume`, and where known `who_ranks` and `their_position`. The
     primary keyword fits the prompt. Secondary keywords are matched loosely:
     keep the ones that plainly belong to this topic and leave the rest out;
   - `totals.brands_ai_names`: what AI names in these answers. The list can
     hold product names, crawlers and phrases that are not rival brands.
     Report only the entries that are companies or products.

5. **Read the writer view** for the facts to use: the offer, the audience, the
   pages to link to, competitors, and claims AI gets wrong. Those claims come
   as short labels. Pass them on as things to check before writing; do not
   decide which side of a claim is true.

## Deliverable

A brief someone can hand to a writer.

- **Target.** The prompt, how often AI names the brand on it, over how many
  answers and which dates.
- **Angle.** One sentence on what this page should do. It is your proposal:
  the results list the cited pages' addresses, not their content. Say so.
- **What the page must answer.** The searches AI ran, grouped by what they
  ask.
- **Outline.** Headings phrased as the questions people ask, each with one
  line on what it must answer. Put the direct answer first under each heading.
- **Keywords to use.** Keyword, searches a month, who ranks now, and the
  section that covers it. Say how many loosely matched keywords you left out.
- **Pages AI cites today.** Address and number of answers citing each, then
  one line with the companies and products AI names in these answers.
- **Facts and links.** From the writer view: what to state about the brand,
  which of its pages to link to, and the claims to check first.

Then offer one step: writing the article from this brief.

## Do not write the article unless asked

This skill produces a brief. If the person then asks for the article, write it
from this evidence and the writer view only, then run `audit view=draft` with
the text in `content` and fix what it lists before handing the draft over.

## When something fails

- **The brief has no searches.** The prompt has too few answers yet. Say so,
  and build the outline from the pages AI cites.
- **The brief has no keywords.** Leave the keyword section out and say that
  no stored keyword fits. Do not suggest volumes.
- **The brand's own page is already cited.** Say which page, and make the
  brief about strengthening that page, not writing a new one.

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
