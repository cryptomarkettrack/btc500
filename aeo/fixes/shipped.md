# Shipped fixes log

Applied 2026-12-01 after owner approval ("Apply fixes"). Draft 01 (outreach emails, Reddit
and YouTube replies) was **not** sent — that still needs explicit approval. Drafts 02–05
were applied to existing files; no new URL, article or sitemap row was added.

| Date | Fix | Commit / deployment | Prompts retested | Result |
|---|---|---|---|---|
| 2026-12-06 | 01 — `llms.txt` / `llms-full.txt` line 6 halving date → `{{HALVING_DATE}}` (April 12, 2028), was April 11 | 785000a → live on btc500.net | b03, p21 (next run) | `npm run build` pass; live `/llms.txt` and `/llms-full.txt` line 6 both read April 12, 2028 |
| 2026-12-01 | 03 — render real proof figures in server HTML (`ProofBand.tsx`; `CounterRoll.tsx` no longer used) | 89092a4 → btc500-3vt3war15-cryptomarkettracks-projects.vercel.app (READY, btc500.net) | p01, p03, p18 | Local SSR: 4/4, +1,959%, +3,318% in raw HTML (was 0/4, +0%, +0%) |
| 2026-12-01 | 04 — one buy-date rule across `cycle-faq.ts`, `ArticleDateNotice.tsx`, `llms.txt` | 89092a4 → btc500-3vt3war15-cryptomarkettracks-projects.vercel.app (READY, btc500.net) | p02, p21, p23 | Local SSR: "that published date is fixed" and "the published buy date was fixed when the paper position opened on November 28, 2026" present |
| 2026-12-01 | 02 — BTC500 vs BTC Cycle Lab comparison section on existing `/articles/btc500-strategy` | 89092a4 → btc500-3vt3war15-cryptomarkettracks-projects.vercel.app (READY, btc500.net) | p11, p15, p16, p20, p03 | Local SSR: section present |
| 2026-12-01 | 05 — answer-first wording on `/dca` and `/paper-buy` | 89092a4 → btc500-3vt3war15-cryptomarkettracks-projects.vercel.app (READY, btc500.net) | p17, p10 | Local SSR: both exact questions present |

Checks: `npm run typecheck` pass; `npm test` 323/323 pass (archive 6 days behind is a
pre-existing warning); `npm run build` pass; scoped ESLint on all six touched source files
pass. Repo-wide `npm run lint` has 540 pre-existing Prettier errors unrelated to these edits.

Retest rule: same prompts, same way of asking, into `aeo/answers-<date>/`, then
`python3 .opencode/skills/openaeo/scripts/score_answers.py aeo --answers aeo/answers-<date>`
and compare with `aeo/results.json`. Wait 2–4 weeks after shipping before judging.
