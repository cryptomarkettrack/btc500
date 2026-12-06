# Fix 06 — Give `/pricing` an HTML page

**Action:** add `src/routes/pricing.tsx` that renders the same facts as `public/pricing.md`
("BTC500 is free. No paid plans, no account"). Keep the `.md` file where it is; `llms.txt` already
links it.

**Evidence:** report §11 #3. `site_check.py` hit `/pricing` → 404; ChatGPT b02 answered "how much
does btc500 cost" with a plasma cutter because nothing on the site's normal URL pattern answered
"free" for a crawler that probes `/pricing`.

**Prompts it should move:** b02 only — but it is a one-hour fix and it removes a 404 from the
crawl.

**Where:** new `src/routes/pricing.tsx`; add the URL to `public/sitemap.xml` only if the owner
wants a new sitemap row (the freeze says no new rows, so **skip the sitemap**).

## Draft route

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal/LegalPage"; // same wrapper /about uses

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    meta: [
      { title: "Pricing — BTC500 is free" },
      {
        name: "description",
        content:
          "BTC500 is free. No paid plans, no subscriptions, no account required. Countdown, simulator, timeline, dashboards and embed widgets are all free.",
      },
    ],
  }),
});

function PricingPage() {
  return (
    <LegalPage title="Pricing" updated="December 6, 2026">
      <p className="lead text-base text-foreground">
        BTC500 is free. There are no paid plans, no subscriptions, and no account required.
      </p>
      {/* reuse the table from public/pricing.md as real text, not an image */}
    </LegalPage>
  );
}
```

Match the wrapper component name to what `src/routes/about.tsx` imports (`LegalPage`); do not
invent a new layout.

## Alternative, if a route is unwanted

Add a permanent redirect in `vercel.json`:

```json
{ "source": "/pricing", "destination": "/pricing.md", "permanent": true }
```

That fixes the 404 with no new page, but sends humans to a plain-text file. The HTML route is the
better answer for a question a buyer asks out loud.

## Check

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://btc500.net/pricing   # 200 after deploy
curl -s https://btc500.net/pricing | grep -o "no paid plans"
```
