# Fix 01 — One halving date in the two machine-readable files

**Action:** replace the hardcoded halving date on line 6 of `src/content/llms.txt` and
`src/content/llms-full.txt` with the `{{HALVING_DATE}}` token the file already uses elsewhere.
It resolves to **April 12, 2028**, matching the five live pages and line 41 of the same file, and
it can no longer drift. **Applied 2026-12-06.**

**Evidence:** report §9 and §11 #1. On 2026-12-06 the five live pages (`/`, `/halving-dates`,
`/bitcoin-500-day-cycle`, `/timeline`, `/when-to-sell-bitcoin-after-halving`) all rendered
Apr 12, 2028 and Aug 25, 2029; line 6 of both llms files said April 11, while line 41 of
`llms.txt` said "the current April 12, 2028 halving estimate".

**Prompts it should move:** b03 (branded date answer), p21, p23, p24 — every answer that repeats
a date.

**Where:** `src/content/llms.txt:6`, `src/content/llms-full.txt:6`.

## Diff applied

```diff
-- Halving: April 11, 2028, block 1,050,000
+- Halving: {{HALVING_DATE}}, block 1,050,000
```

The token is rendered by `renderLlmsText()` in `src/lib/llms-dates.ts` from `computeCycle()`, the
same model behind the countdown and `/halving-dates`. `npm run build` passes with the change.

## Check after build

```bash
curl -s https://btc500.net/llms.txt | sed -n '6p'
curl -s https://btc500.net/llms-full.txt | sed -n '6p'
# both should read: - Halving: April 12, 2028, block 1,050,000
```

The sell date follows from the same estimate (T+500 = August 25, 2029), so no second edit is
needed. The buy date is fixed at November 28, 2026 and is already correct everywhere.

Do not also rewrite the "dates move with block times" method note: it is true for the halving and
sell estimates, and line 41 already scopes it correctly ("the buy date is fixed once published").
