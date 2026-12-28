---
name: content-brief
description: >
  Build a content brief from two sources at once: Google's results page for
  the topic (who ranks, what people also ask) and what AI engines search for
  and cite when they answer it, so one page can win both. Use when the person
  asks what to write, wants a brief or an outline for a prompt or keyword,
  wants a blog post that gets them recommended by AI, or asks which page to
  write next.
argument-hint: "<the question or keyword to win>"
allowed-tools:
  - mcp__plugin_yozigo_yozigo__list_my_brands
  - mcp__plugin_yozigo_yozigo__get_brand_context
  - mcp__plugin_yozigo_yozigo__get_visibility
  - mcp__plugin_yozigo_yozigo__get_prompts
  - mcp__plugin_yozigo_yozigo__get_prompt
  - mcp__plugin_yozigo_yozigo__get_competitors
  - mcp__plugin_yozigo_yozigo__get_competitor
  - mcp__plugin_yozigo_yozigo__get_sources
  - mcp__plugin_yozigo_yozigo__get_source
  - mcp__plugin_yozigo_yozigo__get_perception
  - mcp__plugin_yozigo_yozigo__get_opportunities
  - mcp__plugin_yozigo_yozigo__get_opportunity
  - mcp__plugin_yozigo_yozigo__get_content_brief
  - mcp__plugin_yozigo_yozigo__get_demand
  - mcp__plugin_yozigo_yozigo__get_seo
  - mcp__plugin_yozigo_yozigo__get_backlinks
  - mcp__plugin_yozigo_yozigo__get_ai_traffic
  - mcp__plugin_yozigo_yozigo__audit
  - mcp__plugin_yozigo_yozigo__generate_fix
  - mcp__plugin_yozigo_yozigo__get_whats_changed
  - mcp__plugin_yozigo_yozigo__explain
  - mcp__plugin_yozigo_yozigo__research
  - mcp__yozigo__list_my_brands
  - mcp__yozigo__get_brand_context
  - mcp__yozigo__get_visibility
  - mcp__yozigo__get_prompts
  - mcp__yozigo__get_prompt
  - mcp__yozigo__get_competitors
  - mcp__yozigo__get_competitor
  - mcp__yozigo__get_sources
  - mcp__yozigo__get_source
  - mcp__yozigo__get_perception
  - mcp__yozigo__get_opportunities
  - mcp__yozigo__get_opportunity
  - mcp__yozigo__get_content_brief
  - mcp__yozigo__get_demand
  - mcp__yozigo__get_seo
  - mcp__yozigo__get_backlinks
  - mcp__yozigo__get_ai_traffic
  - mcp__yozigo__audit
  - mcp__yozigo__generate_fix
  - mcp__yozigo__get_whats_changed
  - mcp__yozigo__explain
  - mcp__yozigo__research
  - mcp__claude_ai_Yozigo__list_my_brands
  - mcp__claude_ai_Yozigo__get_brand_context
  - mcp__claude_ai_Yozigo__get_visibility
  - mcp__claude_ai_Yozigo__get_prompts
  - mcp__claude_ai_Yozigo__get_prompt
  - mcp__claude_ai_Yozigo__get_competitors
  - mcp__claude_ai_Yozigo__get_competitor
  - mcp__claude_ai_Yozigo__get_sources
  - mcp__claude_ai_Yozigo__get_source
  - mcp__claude_ai_Yozigo__get_perception
  - mcp__claude_ai_Yozigo__get_opportunities
  - mcp__claude_ai_Yozigo__get_opportunity
  - mcp__claude_ai_Yozigo__get_content_brief
  - mcp__claude_ai_Yozigo__get_demand
  - mcp__claude_ai_Yozigo__get_seo
  - mcp__claude_ai_Yozigo__get_backlinks
  - mcp__claude_ai_Yozigo__get_ai_traffic
  - mcp__claude_ai_Yozigo__audit
  - mcp__claude_ai_Yozigo__generate_fix
  - mcp__claude_ai_Yozigo__get_whats_changed
  - mcp__claude_ai_Yozigo__explain
  - mcp__claude_ai_Yozigo__research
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

3. **Then Google's results page, in a second batch of one call:**
   `research view=serp` with `keyword` set to the primary keyword of the
   brief (the entry in `totals.keywords` whose `role` is primary). When the
   brief has no keyword, use the topic itself. Set `country` when the person
   named one. A results page is fetched once for a keyword and country and
   kept, and served from Yozigo's store after that; only a new one uses the
   account's research allowance (see the rule on it below). If it answers `running`, send it again after
   `retry_after_seconds`.

4. **When the brief answers that no tracked prompt is worded like the
   topic**, Yozigo has no AI answers for it. Do not write a brief from
   memory, and do not stop: build the Google half. Second batch, two calls:
   `research view=serp` with `keyword` set to the topic, and, when the topic
   is ten words or fewer, `research view=keyword_ideas` with `keyword` set to
   the topic. Write the deliverable from those and the writer view, leave
   out every section about AI answers, and say at the top that this brief
   has the Google side only because the topic is not tracked. Then offer to
   add the topic as a tracked question with the `setup` skill, so that the
   AI side can be measured.

5. **Read the evidence from AI answers** in the brief result:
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

6. **Read the evidence from Google** in the results-page result:
   - the rows are the pages that rank, in order: `google_position`, `title`,
     `domain`, `url`;
   - `totals.people_also_ask`: the questions Google shows under the results;
   - `totals.features`: what else is on the page (an AI Overview, a featured
     snippet, videos, and so on), by Google's own names;
   - `totals.ai_overview_cites`: the sites Google's AI Overview cites, when
     the page as fetched carried them. `totals.ai_overview` true with no
     such list means the overview is there and its sources were not
     captured: do not say it cites nobody;
   - `totals.data_as_of`, `totals.keyword` and `totals.country`: quote them.
     Results differ by country and by day.

7. **Put the two together.**
   - **Pages to beat:** a site that is both in the Google rows and in
     `totals.pages_ai_cites` wins twice. List those first. Match by site,
     and name the page from each list.
   - **Format:** read the ranking titles and say what kind of page ranks
     (a list, a comparison, a guide, a tool page). That is your reading of
     ten titles; say so.
   - **Sections:** the searches AI ran and the people-also-ask questions are
     the two lists of what the page must answer. A question in both comes
     first.

8. **Read the writer view** for the facts to use: the offer, the audience, the
   pages to link to, competitors, and claims AI gets wrong. Those claims come
   as short labels. Pass them on as things to check before writing; do not
   decide which side of a claim is true.

## Deliverable

A brief someone can hand to a writer, built from both sources. Mark where
each part comes from.

- **Target.** The prompt, how often AI names the brand on it, over how many
  answers and which dates. The keyword and country of the Google results
  page, and its date.
- **Pages to beat.** Sites that rank on Google and are cited by AI, each with
  its Google position and the number of AI answers citing it. Say when no
  site is in both.
- **Who ranks on Google.** The results in order:

  | Position | Page | Site |
  | --- | --- | --- |

  Then one line on the kind of page that ranks, as your reading of the
  titles, and one line on what else Google shows on the page.
- **Who AI cites.** Address and number of answers citing each, then one line
  with the companies and products AI names in these answers, and the sites
  Google's AI Overview cites when the result lists them.
- **Angle.** One sentence on what this page should do. It is your proposal:
  the results list addresses and titles, not the pages' content. Say so.
- **Outline.** Headings phrased as the questions people ask, each with one
  line on what it must answer, the direct answer first under each heading.
  After each heading put its source in brackets: (AI search), (People also
  ask) or (both). Sections found in both sources come first.
- **Keywords to use.** Keyword, searches a month, who ranks now, and the
  section that covers it. Say how many loosely matched keywords you left out.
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
- **The results page could not be fetched** (the allowance is used up, the
  server does not know `view=serp`, or it is still running with no call
  left). Say that the Google half is missing and why, write the brief from
  the AI evidence, and mark every section as from AI answers only.
- **The results page is from an earlier month.** The result's date says so.
  Quote the date; do not call it today's results.
- **The brand's own page is already cited.** Say which page, and make the
  brief about strengthening that page, not writing a new one.

<!-- shared:start -->
## Rules for every Yozigo skill

1. **Account check first.** Unless this conversation already holds a Yozigo result for this brand, put `list_my_brands` in the first batch of calls.
   - No Yozigo tools in view: look for them before you say so. Run the host's tool search for `list_my_brands`; when it reports a Yozigo server that is still connecting, wait about five seconds and search again, up to three times. A server that asks for sign-in is not still connecting.
   - Still no Yozigo tools: the person is not connected, or has no account yet. Say in one line what Yozigo does (it measures how often AI engines name and cite a brand), say in the person's terms what you were about to look up, give the connect steps below with their sign-up line, and offer the `content-demand-finder` skill, which works without an account. Stop.
   - `list_my_brands` answers that no brand is set up, or `orgs` comes back empty: the account exists and has no brand yet. Run the `setup` skill's steps. Report nothing else.
   - The organisation of the brand in use carries `blocked`: its plan is inactive. Pass on what `blocked` says, address included, and stop.
   - The brand they named is not in the list: show the brands that are, and ask whether to use one of them or to add the new one with the `setup` skill. Stop.
   - Several brands and none named: ask which one, and stop.
   - A brand with no `latest_data`: its first check has not finished. Say so, report nothing else from this batch, and offer to look again later. Do not report it as zero.
2. **Work out what the person wants before the first call.** Read three things from their message: the result they are after (to be named by AI, to rank on Google, a page to write, a fix, a comparison), the thing they named (a brand, a competitor, a keyword, a page, a country, an engine), and how much they want (one figure, or a full review). Answer that and nothing wider. When the message fits another Yozigo skill better, run that skill's steps without asking. Ask a question only when two readings would lead to different calls and no result can settle it, such as which of several brands.
3. **Every figure comes from a tool result** and is quoted with its period and its unit. When a result carries an `empty_reason`, pass the reason on. Missing is never zero. When `notes` or `showing` say that rows were left out or that more exist, call the list partial.
4. **Never fill a gap** with a web search, a page fetch, or what you already know about the site. A skill that opens pages of the brand's own website says so in its steps. A guessed figure looks the same as a measured one to the person reading it.
5. **`question` is the skill's own sentence**, given under "Question to send", with the brand filled in, and the same on every call of one run. Do not put the person's message or the slash command there. The server reads filters out of that text: a skill's name becomes a topic filter, and an engine named in a topic becomes an engine filter. What the person did ask for goes into arguments you set yourself: `engines`, `region`, `window`, `topics`, `include`. For a call outside a skill's steps, such as the step after a yes, send what that call is for as one plain sentence. Then read `applied` and `notes` in each result: if the result was narrowed by a topic, engine, country or source the person did not ask for, say which one before any figure.
6. **Call budget for one message:** at most four calls that read a list, sent together, and `list_my_brands`, which is not counted. Calls that read one named thing (`get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`, `research`) come on top, in the same batch or in a second one, up to ten calls in total; a list call past the fourth is not run. The connector's own instructions state the limit of four; it runs these one-item reads past it. A call that answers "not run" or "too many requests" is never repeated: report what you have. A call that answers `busy` did not run and may be sent once more. A result whose `totals.status` is `running` is still being fetched or measured: if a call is left, send the same call again after `retry_after_seconds`; if none is left, say it is still running and offer to fetch it as the next step. Report no figure from it until then.
7. **Run the steps without asking.** Never ask the person whether to run a call, a step or a skill that reads data: run it and report. The one thing to ask about is a list that will be saved to the account (rule 10).
8. **Keep the server's order.** Rows arrive ranked by rule. Choose from the top and explain the choice. Do not re-rank and do not attach a score of your own.
9. **Write for a marketer who has never seen Yozigo.** Open with the answer in one or two sentences. Then at most one table per section, ten rows unless they asked for more or the skill gives its own number, with column names in plain words ("Searches a month", not `search_volume`) and the unit in the heading. The first time a measure appears, say in a few words what it means and which way is good ("difficulty, 0 to 100, higher is harder to rank for"). After the figures say what they mean for this brand and what to do about it. No field names, tool names or ids in the reply. Results end with a line starting "Shown to the user:", and some carry a note, that ask for a reply of about two sentences because a Yozigo panel shows the rows. In ChatGPT and claude.ai follow it for the rows a panel shows, and still write the parts of the deliverable that no panel shows: the verdict, the reasons, an outline. In a terminal (Claude Code) no panel is drawn: ignore that line and that note, and write the deliverable in full.
10. **Only the `setup` skill changes the account**, and only after the person has seen the exact list and said yes: a brand, competitors, questions to track, the first check. Every other skill reads. When another skill's plan needs such a change, offer the `setup` skill as the next step.
11. **New research data has an allowance.** `research view=keyword_ideas`, `view=site_lookup`, `view=backlinks`, `view=competitors`, `view=serp` and `view=who_ranks` fetch data Yozigo does not hold yet, once, inside the account's research allowance; data Yozigo already holds costs nothing, and so do `view=site_crawl`, `view=page_speed` and `view=site_issues`. Read `totals.allowance.state` in the result. Anything other than `ok` means nothing new was fetched: pass on what the result's note says, call the rows stored data, and do not send that view again in this message. Parts named in `totals.not_loaded` are missing, not zero. Never state the allowance as money.
12. **Close with one next step** that you can run here, and run it after a yes. Never close with a menu. A step that names another Yozigo skill runs that skill if it is installed (in Claude Code, `/yozigo:<name>`); if it is not, make the call the result names for that step.

**Connect steps.** No Yozigo account yet: create one at https://accounts.yozigo.ai/signup (an existing account signs in at https://accounts.yozigo.ai/login). Then connect. Claude Code: the Yozigo plugin adds the server; without the plugin, `claude mcp add --transport http yozigo https://mcp.yozigo.ai/mcp`. Either way, run `/mcp` and sign in. ChatGPT and claude.ai: add a custom connector with the address `https://mcp.yozigo.ai/mcp`. Signing in uses the person's own Yozigo account; there is no key to paste. Once connected, the `setup` skill shows what is still missing, adds what can be added in the chat and says where to finish the rest: do not promise that the brand is added or checked from the chat.
<!-- shared:end -->
