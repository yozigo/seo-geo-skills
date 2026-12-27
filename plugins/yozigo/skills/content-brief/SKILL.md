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

## Steps

1. **No topic given.** One batch: `list_my_brands` and
   `get_prompts view=content_targets`. Show the first three targets with the
   post type and the reason each row gives, recommend the first, and ask for a
   yes. Stop here.

2. **Topic given.** One batch of four calls, with the brand:
   - `list_my_brands`
   - `get_content_brief` with `prompt` set to the topic
   - `get_brand_context view=writer`
   - `get_seo view=content_keywords`

3. **If the brief call answers that no tracked prompt is worded like the
   topic**, do not write a brief from memory. Make the call the error names
   (`get_prompts view=list`), show the closest tracked prompts, and ask which
   to use. A prompt is added to tracking in the Yozigo app.

4. **Read the evidence** in the brief result:
   - the rows are the searches AI engines ran to answer this prompt. These are
     what the page has to answer;
   - the pages AI cites today, and the brands it names;
   - whether any of the brand's own pages are cited.

5. **Read the writer view** for the facts to use: the offer, the audience, the
   pages to link to, competitors, and claims to handle with care.

6. **Read the keywords** that fit this prompt: `keyword`, `search_volume`,
   `difficulty`, `who_ranks`. Use the rows whose `use_for_prompt` matches.
   Quote the "data as of" date from the summary.

## Deliverable

A brief someone can hand to a writer.

- **Target.** The prompt, and how often AI names the brand on it today.
- **Angle.** One sentence on what this page does that the cited pages do not.
- **What the page must answer.** The searches AI ran, grouped.
- **Outline.** Headings phrased as the questions people ask, each with one
  line on what it must answer. Put the direct answer first under each heading.
- **Keywords to use.** Keyword, searches a month, difficulty, and the section
  that covers it.
- **Pages AI cites today.** The ones to match or beat, and what they have in
  common.
- **Facts and links.** From the writer view: what to state about the brand,
  and which of its pages to link to.
- **Format.** The page type the content target row names, if there is one.

## Do not write the article unless asked

This skill produces a brief. If the person then asks for the article, write it
from this evidence and the writer view only, then run `audit view=draft` with
the text in `content` and fix what it lists before handing the draft over.

## When something fails

- **The brief has no searches.** The prompt has too few answers yet. Say so,
  and build the outline from the pages AI cites.
- **No keywords match the prompt.** Leave the keyword section out and say that
  no stored keyword fits. Do not suggest volumes.
- **The brand's own page is already cited.** Say which page, and make the
  brief about strengthening that page, not writing a new one.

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
