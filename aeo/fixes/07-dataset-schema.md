# Fix 07 — Make the dataset machine-citable

**Action:** extend `generateDatasetSchema()` in `src/lib/site.ts` so the Dataset on `/simulator`
points at the downloadable file, carries a licence and a modified date. Today it describes the
data but gives a crawler nowhere to fetch it.

**Evidence:** report §13 #7 and p24 ("how do i verify bitcoin cycle returns with historical price
data" — no vendor recommended by either engine). `/data/500-day-cycles.json` returns 200 with a
`schema`, `generated`, `citation` and `licence` field; `/simulator` already links it once. The
JSON-LD does not.

**Prompts it should move:** p24, p22.

**Where:** `src/lib/site.ts` — `generateDatasetSchema()` (called by `src/routes/simulator.tsx:103`).

## Draft change

```ts
export function generateDatasetSchema(datasetModified: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "BTC500 500-day halving cycle dataset",
    description:
      "T-500 to T+500 daily closes, returns, drawdowns and entry-timing deltas for the 2012, 2016, 2020 and 2024 Bitcoin halvings.",
    url: `${SITE_URL}/bitcoin-500-day-cycle`,
    creator: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    temporalCoverage: "2011-07-17/..",
    variableMeasured: "Bitcoin closing price in USD",
    measurementTechnique: "Historical daily close from Bitstamp",
    dateModified: datasetModified,
    distribution: {
      "@type": "DataDownload",
      encodingFormat: "application/json",
      contentUrl: `${SITE_URL}/data/500-day-cycles.json`,
    },
    citation: `BTC500 (2026). Bitcoin 500-day cycle dataset. ${SITE_URL}/data/500-day-cycles.json`,
  };
}
```

Pass the dataset's own `generated` date from the loader rather than `new Date()`, so the schema
date changes exactly when the data changes. If the loader is not already available in
`simulator.tsx`, use the build constant the archive module exposes; do not add a network call.

## Why the URL moves to `/bitcoin-500-day-cycle`

That page is the canonical explainer and already links the JSON five times. Pointing the Dataset
`url` there ties the schema to the page that explains the method, while `distribution.contentUrl`
stays the machine-readable file.

## Check

```bash
curl -s https://btc500.net/simulator | grep -o '"@type":"Dataset"' | head -1
curl -s https://btc500.net/simulator | grep -o 'data/500-day-cycles.json' | head -1
```

After deploying, re-run Google's Rich Results test on `/simulator` and confirm the Dataset is
detected without errors. Do not mark the dataset `isAccessibleForFree: false` anywhere; it is
free to cite with attribution, which is the point.
