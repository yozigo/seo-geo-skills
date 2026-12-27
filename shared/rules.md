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
