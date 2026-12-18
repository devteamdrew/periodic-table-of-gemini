# Periodic Table of Gemini: benchmark sources

Retrieved 2026-12-17 (Helium: 2026-12-18, see section 7). Companion to `benchmarks.js`. Every number below was read from a primary page: artificialanalysis.ai (AA), arena.ai, or Google's own docs and blog. Nothing is estimated or interpolated.

## 1. Models

| Key | Official name | Released (public) | Announced | Status | Source |
|---|---|---|---|---|---|
| H | Gemini 4 Hydrogen (`gemini-4-hydrogen`) | 2026-11-12 | 2026-11-12 | available, free tier | Gemini API changelog https://ai.google.dev/gemini-api/docs/changelog ; model page https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen |
| He | Gemini Helium (`gemini-helium`, no "4" in its name) | 2026-12-18 | 2026-12-18 | available, free tier | changelog (entry 2026-12-18); https://ai.google.dev/gemini-api/docs/models/gemini-helium ; blog https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/ |
| C | Gemini 4 Carbon (`gemini-4-carbon`) | 2026-11-10 | 2026-10-28 (Google blog) | available | changelog; https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon ; blog https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/ |
| Ne | Gemini 4 Neon (`gemini-4-neon`) | 2026-11-18 | 2026-11-18 | available | changelog; https://ai.google.dev/gemini-api/docs/models/gemini-4-neon |
| Ar | Gemini 4 Argon (`gemini-4-argon`) | 2026-10-13 | 2026-09-30 (to trusted cyber defenders, "rolling out soon") | DEPRECATED. From 2026-12-15 API calls route to Carbon at Carbon rates; not selectable in AI Studio | changelog (entries 2026-10-13, 2026-12-01, 2026-12-15); https://ai.google.dev/gemini-api/docs/models/gemini-4-argon ; blog https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/ |
| Ti | Gemini Titanium (no "4" in its name) | 2026-12-16 | 2026-12-16 | restricted: approved partners only, Fairwind Beacon tier | https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/ |

"Released" is the date the model became publicly callable per the Gemini API changelog. The dates (Argon 13 Oct, Carbon 10 Nov, Hydrogen 12 Nov, Neon 18 Nov) are confirmed by Google's own changelog. The "Gemini 4" grouping holds for H, C, Ne, Ar. Titanium is branded "Gemini Titanium" (the blog never calls it Gemini 4 Titanium).

Prices (Google changelog, paid tier, per 1M tokens in/out): Hydrogen $1.50/$7.50, Helium $1.50/$7.50, Neon $3/$15, Carbon $4/$20 (introductory $2/$10 ended 2026-11-30), Argon $4/$20, Titanium $6/$30 (blog).

## 2. The six stats

| Key | Label | Metric | Unit | Source | Swapped? |
|---|---|---|---|---|---|
| int | INTELLIGENCE | AA Intelligence Index v5.0.2 | pts | https://artificialanalysis.ai/leaderboards/models | no |
| code | CODING | AA Terminal-Bench 4.1 (agentic coding) | % solved | same | YES, replaces AA Coding Index |
| rsn | REASONING | AA HLE-Diamond (Humanity's Last Exam) | % correct | same | YES, replaces AA Math Index |
| spd | SPEED | AA output speed | tokens/s | same | no |
| val | VALUE | AA blended price, 3:1 input:output, inverted | USD per 1M tokens | same | no |
| arena | ARENA | arena.ai Text Arena, Overall | Elo | https://arena.ai/leaderboard/chat/text | no |

Swap reasons:
- **CODING.** AA has no Coding Index any more. `https://artificialanalysis.ai/evaluations/artificial-analysis-coding-index` returns 404. AA's Intelligence Index v5.0.2 absorbed coding into nine evals: AA-Briefcase v1.1, AutomationBench-AA, Terminal-Bench 4.1, FrontierCode-AA 2.0, AA-Omniscience v1.1, GDP.pdf, HLE-Diamond, CritPt v2 (Hard), Terminal-Bench-Science 0.1. AA's other indexes are Progress, Coding Agent (agent products), Search, Cyber, Safety, Decision, Openness and six industry "Capability Indexes". Terminal-Bench 4.1 is the AA-run coding component with values for all four released models. FrontierCode-AA 2.0 is also covered and could be swapped in.
- **MATH to REASONING.** AA has no Math Index (404). AIME 2025 and MATH-500 are flagged legacy/deprecated, and the Gemini 4 AA records carry null for them. HLE-Diamond is a current AA-run expert-level reasoning set covered for all four. The label is REASONING because it is not math-only. For a literal MATH bar, `BENCH.alts.arenaMath` has the Arena Text "Math" category (H 1517, C 1525, Ne 1526, Ar 1532). It is human-preference Elo, so all four sit within 15 points.
- **Variant choice.** AA and Arena list each model at several reasoning efforts. Every Gemini number uses the model's top listed effort, and AA's and Arena's top-effort variants match: Hydrogen xHigh, Carbon High (its maximum), Neon xHigh, Argon High (its maximum). The AA model pages headline the same variants (62 / 54 / 60 / 51). The High-effort Intelligence Index values are in `BENCH.alts.aaHighVariant`: Neon 59.8, Hydrogen 51.0.
- **VALUE ratio.** AA's pages say they use a "blended 3:1 input/output price ratio". The blend is (3 x input + output) / 4. AA also exposes a 7:2:1 cache blend; Neon would be $2.205 there.

## 3. Every number

All AA values were read from the AA model pages and the AA leaderboard payload on 2026-12-17 (AA updates speed on a 5-day rolling basis). Arena values are from the Dec 15, 2026 leaderboard, read 2026-12-17.

| Model | INT (pts) | CODING (%) | REASONING (%) | SPEED (tok/s) | VALUE ($/1M, 3:1) | ARENA (Elo) |
|---|---|---|---|---|---|---|
| Hydrogen (AA Xhigh / Arena xHigh) | 54.1 | 55.1 | 58.8 | 196.1 | 3.00 | 1495 (#15) |
| Helium (xhigh, 2026-12-18) | 55 (index v5.1, NOT v5.0.2) | null | 64.7 | null | 3.00 (derived) | null |
| Carbon (High) | 60.1 | 66.2 | 69.1 | 83.6 | 8.00 | 1528 (#2) |
| Neon (Xhigh / xHigh) | 61.5 | 65.2 | 71.3 | 120.4 | 6.00 | 1511 (#5) |
| Argon (High) | 50.5 | 58.1 | 56.7 | 79.9 | 8.00 | 1523 (#3) |
| Titanium | null | null | null | null | 12.00 (derived, see below) | null |

Source URLs per cell:
- Hydrogen: https://artificialanalysis.ai/models/gemini-4-hydrogen
- Carbon: https://artificialanalysis.ai/models/gemini-4-carbon
- Neon: https://artificialanalysis.ai/models/gemini-4-neon
- Argon: https://artificialanalysis.ai/models/gemini-4-argon
- ARENA, all four: https://arena.ai/leaderboard/chat/text. Per-model Arena pages are at `/leaderboard/chat/text/models/gemini-4-<name>-<effort>-<id>`.

Raw values: Terminal-Bench 4.1 = 0.5505 / 0.6616 / 0.6515 / 0.5808 (H/C/Ne/Ar). HLE-Diamond = 0.588 / 0.691 / 0.713 / 0.567. Index and speed are rounded to 1 decimal (AA's page text rounds the index to a whole number: 54, 60, 62, 51). Arena ratings are rounded to integers as displayed (1494.9 -> 1495).

The Terminal-Bench 4.1 and HLE-Diamond values were checked on each model's own AA page (`terminalBench41`, `hleDiamond` fields) as well as on the leaderboard payload.

## 4. Scale anchors (top and floor)

Bars are drawn as `clamp((value - floor) / (top - floor), 0, 1)`. This works for VALUE too, because there `top` is the cheapest and `floor` the priciest.

| Stat | Top (whole leaderboard) | Model | Floor used | Real minimum | Alt anchor |
|---|---|---|---|---|---|
| INTELLIGENCE | 64.8 | top-ranked model | 20 (design) | 1.7 (LFM3-VL-2B) | none |
| CODING | 68.2 % | Kimi K3.1 Pro | 20 (design) | 0 | none |
| REASONING | 80.2 % | top-ranked model | 20 (design) | 2.8 % (Nemotron 3 Nano 4B) | none |
| SPEED | 795.9 tok/s | Celeris-1 | 0 (design) | 4.8 (Phi-4 Mini Instruct) | `topFrontier` 196.1, Gemini 4 Hydrogen (Xhigh), the fastest model with Index >= 50. Recommended, since a small speed-tuned model dwarfs every frontier model on the raw top |
| VALUE | $0.00 | Command A+ (7 open-weights models tied at $0) | $16.00 (measured: GPT-6.3 Astra and another top model, $8 in / $40 out) | n/a | `topFrontier` $2.00, GPT-6.1 Terra (Max), the cheapest model with Index >= 50. Cheapest non-zero price is $0.06 (Nova Micro) |
| ARENA | 1549 | GPT-6.3 Astra (Max) | 1300 (design) | 953 (StableLM Tuned Alpha 7B) | none |

Floors marked "design" are empty-bar anchors chosen to make bars readable, not measurements. Change them freely. Tops come from AA's own leaderboard payload (299 model variants) and Arena's 430-model Text table. AA's Intelligence Index page text confirms the top: the leading model scores 65, followed by GPT-6.3 Astra (Max) with a score of 64.

## 5. Nulls and why

- **Titanium, int/code/rsn/spd.** It is not on artificialanalysis.ai: `models/gemini-titanium` returns 404 and the leaderboard payload has no entry. It has no public API (Fairwind Beacon partners only), so AA cannot run it.
- **Titanium, arena.** Not on the Arena Text leaderboard (430 models, Dec 15, 2026). Arena has no access to battle it.
- **Titanium, val = 12.00 (DERIVED).** Google's blog states $6 in / $30 out per 1M tokens. (3 x 6 + 30) / 4 = $12.00, using AA's 3:1 blend. AA does not list this model, so set it to null if only AA-measured values are allowed. The cell carries `derived: true`.
- **Titanium's own benchmarks** (SEC-bench Pro 92.2% pass@1, ExploitBench PLUS 63.5%, SRE-Bench 99.2% and others) are Google-reported cyber benchmarks that no other model has on these leaderboards. They are not usable for the six bars. They are on the blog above if a flavour line is wanted.

## 6. Caveats

- **Argon is deprecated.** Google shows it as retired and routes its API traffic to Carbon. AA and Arena still list Argon (data dated Dec 15). The dex should show Argon as retired, not current. Arena puts Argon (1523) above Neon and Hydrogen; AA puts it last of the four.
- **Neon beats Carbon on AA Intelligence** (61.5 vs 60.1) because Neon is read at xHigh and Carbon's maximum is High. At High-for-all, Neon is 59.8 and Carbon 60.1. Carbon still leads on Arena and Terminal-Bench 4.1.
- **AA numbers are live.** AA re-benchmarks and re-averages speed (5-day window), so the speed and price figures drift. The arena figures are a Dec 15 snapshot.
- **Fetching.** AA pages were read as server-rendered pages (curl) and parsed from the embedded Next.js payload. arena.ai returns 403 to plain curl, so its leaderboards were read with a headless browser script. No logins or API keys were used.
- **Arena payload oddity.** The Arena data lists Neon's input/output price as $1.5/$7.5 (Hydrogen's price). The prices in this file come from Google's changelog and AA, not Arena.
- **Sources.** Every stored number is primary-sourced: artificialanalysis.ai, arena.ai, and Google's own docs and blog.


## 7. Helium (added 2026-12-18)

Google released Gemini Helium on 2026-12-18: the Gemini API changelog lists `gemini-helium` as generally available on the free and paid tiers, and the launch post is dated the same day. Google describes it as succeeding Gemini 4 Hydrogen. Web search results still called it an unreleased rumour that day; Google's own pages are the evidence used here.

Every other model keeps its 2026-12-17 values. Only Helium is dated 2026-12-18.

| Stat | Value | Source and reasoning |
|---|---|---|
| INTELLIGENCE | 55, flagged `*` | https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/ : "Artificial Analysis Intelligence Index v5.1 with a score of 55 at its xhigh thinking level". A whole number, quoted by Google; its methodology PDF says the index results are sourced from Artificial Analysis. **Different index version:** AA moved from v5.0.2 to v5.1 after our snapshot. On v5.1 Hydrogen xhigh is 49.93 (read on AA, 2026-12-18) against 54.1 on our card, so 55 must not be compared with the other cards. The card says so. |
| CODING | null | AA lists no Helium score. Google's table gives Terminal-Bench 4.1 = 60.0%, but the methodology PDF says it is self-computed with the Antigravity CLI harness and cheating-adjusted. The same table gives Hydrogen 59.7% against AA's 55.1%, so it is a different measurement. |
| REASONING | 64.7 | Same post: HLE-Diamond 64.7% at xhigh. The methodology PDF says HLE-Diamond is sourced from the AA leaderboard, and its Hydrogen value (58.8%) equals ours. |
| SPEED | null | AA has no Helium entry; Google gives no tokens-per-second figure. |
| VALUE | 3.00, derived | https://ai.google.dev/gemini-api/docs/pricing#gemini-helium : $1.50 in / $7.50 out. (3 x 1.5 + 7.5) / 4 = $3.00. Same as Hydrogen. |
| ARENA | null | Not in Arena's public dataset (https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset, `text` / `latest`, board dated 2026-12-15). arena.ai itself returned a bot check on 2026-12-18, so the live page was not read. The post quotes other Arena boards (Code Arena WebDev 1,755; Agent Arena 1,284), which are not the Text Arena used here. |

Methodology PDF: https://deepmind.google/models/evals-methodology/gemini-helium . Checked on AA on 2026-12-18: `models/gemini-helium` returned 404, and the models leaderboard had no mention of Helium.

**To refresh:** once AA and Arena list Helium, re-read all models together on index v5.1, so every card is on one version, and drop the `*`.
