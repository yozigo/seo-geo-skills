# Yozigo tool index

Written by `node scripts/build.mjs` from `plugins/yozigo/tools.json`. Do not edit by hand.

Tool definitions served by https://mcp.yozigo.ai/mcp, read on 2026-12-27, plus the views keyword_ideas, site_lookup, audit site and audit speed from the backend branch feature/mcp-research-tools.

Tools that read one named thing, and so may follow in a second batch: `get_prompt`, `get_source`, `get_competitor`, `get_opportunity`, `get_content_brief`, `audit`, `generate_fix`.

| Tool | What it returns | Views |
| --- | --- | --- |
| `list_my_brands` | The organisations and brands the person can read, with plan and role. The account check. | `brands`, `portfolio` |
| `get_brand_context` | What the brand is and what its account covers. | `profile`, `writer`, `plan`, `freshness`, `coverage` |
| `get_visibility` | How often AI engines name the brand. | `overview`, `engines`, `position`, `regions`, `trend`, `shopping` |
| `get_prompts` | The tracked questions and how the brand does on each. | `performance`, `list`, `by_topic`, `movers`, `improve`, `content_targets`, `answers` |
| `get_prompt` | One question in depth: what each engine answered, cited and searched for. | `detail`, `answers`, `trend`, `fanout` |
| `get_competitors` | The brand against its tracked competitors in AI answers. | `landscape`, `matrix`, `by_engine`, `suggested` |
| `get_competitor` | One rival against the brand: the prompts it wins and the sites behind them. | `profile`, `gap` |
| `get_sources` | The websites and pages AI engines cite for the brand's questions. | `domains`, `pages`, `my_pages`, `movers`, `by_type`, `by_engine`, `by_country`, `placements`, `my_placements` |
| `get_source` | One cited website or page: which questions and engines cite it. | `detail`, `trend` |
| `get_perception` | What AI engines say about the brand, and the tone. | `claims`, `sentiment` |
| `get_opportunities` | Yozigo's ranked actions and growth levers. | `list`, `growth_plan` |
| `get_opportunity` | One action in full: reason, evidence, steps, drafts, contacts. | `detail` |
| `get_content_brief` | The evidence for a page that would win one tracked question. | `brief` |
| `get_demand` | What people ask AI in the brand's market, and the searches AI runs behind the scenes. | `suggested`, `clusters`, `fanout`, `health`, `fanout_clusters`, `recommend` |
| `get_seo` | Google organic search: the brand's monthly snapshots, plus keyword ideas for any seed and a lookup of any website, fetched once inside the brand's research allowance. | `keywords`, `content_keywords`, `competitor_keywords`, `keyword_gap`, `scorecard`, `top_pages`, `keyword_ideas`, `site_lookup` |
| `get_backlinks` | Backlinks, joined with whether AI cites the linking site. | `ai_cited`, `gap`, `backlink_gap` |
| `get_ai_traffic` | Which AI crawlers reach the site and whether robots.txt lets them in. | `crawlers` |
| `audit` | Scores one public page for how well AI engines can read, trust and quote it; also the stored findings across the brand's pages, and measured page speed. | `live`, `ai_access`, `compare`, `draft`, `site`, `speed` |
| `generate_fix` | Ready-to-paste files: llms.txt, robots.txt rules, schema. | `llms_txt`, `robots`, `schema` |
| `get_whats_changed` | One-call briefing for a period against the one before it. | `digest`, `around` |
| `explain` | Explains a Yozigo metric or term. | none |
| `track_prompts` | Adds prompts to tracking after a preview and a confirmation. Not used by these skills. | none |
