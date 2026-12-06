# Fix 03 — Put the real record figures in the server-rendered HTML

**Action:** stop rendering `0`, `+0%` and `+0%` as the initial proof figures. AI crawlers
read the raw HTML, so today they are told the site's record is 0/4 and +0% even though the
table on the same page shows 29.9x, 34.2x, 11.7x and 6.60x.

**Evidence:** `aeo/accuracy.md` finding 1; `aeo/site-check.json` (13,526 characters of raw
text, so this is not an empty-page problem — it is a wrong-value problem); report §9/§11.

**Prompts it should move:** p01, p03, p18 (category/trust prompts where proof matters).

**Where:** `src/components/home/CounterRoll.tsx` and `src/components/home/ProofBand.tsx`.

## Draft change (preferred: render the truth, drop the roll)

`CounterRoll` currently starts with `const [shown, setShown] = useState<number | null>(null)`
and renders `"0"` until an IntersectionObserver animation finishes. Replace the component
usage with plain text and remove the now-unused import:

```tsx
{/* ProofBand.tsx */}
<span className="font-data text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
  {profitable}/{totalCompleted}
</span>
```

and for the two percentages:

```tsx
<span className="font-data text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
  {avgReturn !== null ? `+${Math.round(avgReturn)}%` : "—"}
</span>
```

Trade-off: the one-time count-up animation is lost. Keep it only if the server HTML still
contains the final value — for example, initialise state with `value` and animate a visual
duplicate that is marked `aria-hidden`, so the crawler reads the real number once.

## Verification

1. `npm run typecheck` and `npm test`.
2. `curl -sS https://btc500.net/ | grep -o 'Completed cycles higher'` and check the
   surrounding HTML contains the real numbers, not `0/4` / `+0%`.
3. Rerun `python3 .opencode/skills/openaeo/scripts/site_check.py btc500.net --crawl 40 --out aeo/site-check.json`.
4. Record the ship date in `aeo/fixes/shipped.md`; retest the same prompts in 2–4 weeks.

## Review checklist

- [x] All figures come from the archive; no invented numbers.
- [x] Fix is to an existing file, no new route.
- [ ] Not yet applied — owner approval required by the chosen scope.
