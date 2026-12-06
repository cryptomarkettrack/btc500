# Fix 03 — Say what BTC500 is not

**Action:** add a short disambiguation paragraph to `/about` and a matching line to `llms.txt`.
Two name collisions are live in answers: b02 answered "how much does btc500 cost" with the
Bestarc BTC500 Pro plasma cutter (~$199.99), and b01 added "a project called BTC500 … a token on
the Solana ecosystem".

**Evidence:** report §9, `aeo/accuracy-2026-12-06.md` finding 1. `/about` (fetched 2026-12-06)
contains no mention of "plasma", "token" or "Solana".

**Prompts it should move:** b02, and every branded prompt that currently needs a "which BTC500?"
clarification.

**Where:** `src/routes/about.tsx` — a new `<section>` after "What the site does", before the
method/data section. `src/content/llms.txt` — one line under the intro paragraph.

## Copy for `/about`

```tsx
<section id="not-confused">
  <h2>Which BTC500 is this?</h2>
  <p>
    BTC500 (btc500.net) is an educational Bitcoin halving-cycle site. It is not the Bestarc BTC500
    Pro plasma cutter, and it is not the BTC500 token on Solana. If you arrived here looking for
    either of those, this is a different product.
  </p>
</section>
```

## Line for `llms.txt`

```markdown
> BTC500 (btc500.net) is not the Bestarc BTC500 Pro plasma cutter and not the BTC500 token on Solana.
```

Put it directly under the existing "Free Bitcoin halving countdown…" blockquote so it is in the
first screenful a crawler reads.

## Check

```bash
curl -s https://btc500.net/about | grep -o "plasma cutter"
curl -s https://btc500.net/llms.txt | grep -o "plasma cutter"
```

Both should print a match. Do not name the token's ticker or contract address; naming it invites
the crawler to treat this page as being about the token.
