import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import {
  AUTHOR_JOB_TITLE,
  AUTHOR_NAME,
  CONTACT_EMAIL,
  generatePageHead,
  generateWebPageSchema,
} from "@/lib/site";

const policySchema = generateWebPageSchema({
  path: "/editorial-policy",
  name: "Editorial Policy — BTC500",
  description:
    "How BTC500 researches, reviews, corrects and labels its Bitcoin halving research: named authorship, primary data sources, update dates, and no sponsored conclusions.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Editorial Policy", path: "/editorial-policy" },
  ],
});

export const Route = createFileRoute("/editorial-policy")({
  head: () =>
    generatePageHead({
      path: "/editorial-policy",
      title: "Editorial Policy | BTC500",
      description:
        "How BTC500 produces Bitcoin research: named authorship, primary data sources, review dates, correction policy, and a clear line between data and opinion.",
      keywords: "BTC500 editorial policy, Bitcoin research standards, BTC500 corrections",
      ogTitle: "Editorial Policy — BTC500",
      ogDescription:
        "Named authorship, primary sources, review dates and a public correction policy.",
      schema: policySchema,
    }),
  component: EditorialPolicyPage,
});

function EditorialPolicyPage() {
  return (
    <LegalPage title="Editorial Policy" updated="December 5, 2026">
      <p>
        BTC500 publishes data-driven Bitcoin cycle research. This page explains who is responsible
        for it, where the numbers come from, how often they are checked, and what happens when
        something is wrong.
      </p>

      <section>
        <h2>Who is responsible</h2>
        <p>
          <strong>{AUTHOR_NAME}</strong> — {AUTHOR_JOB_TITLE} — is the named author and the person
          accountable for the methodology and content on every page. Contact:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Read more{" "}
          <Link to="/about" hash="author">about the author</Link>.
        </p>
      </section>

      <section>
        <h2>How content is produced</h2>
        <ul>
          <li>
            <strong>Primary data first.</strong> Historical prices come from Bitstamp daily closes;
            live prices from Binance, Coinbase, Kraken and CoinGecko; block height from public
            Bitcoin APIs; ETF flows from the TFTC open series (SoSoValue and Farside); insider
            transactions from SEC Form 4 filings.
          </li>
          <li>
            <strong>Numbers are computed, not typed.</strong> Dates, returns and drawdowns are
            generated from the bundled archive by the same code that renders the page, so a figure
            cannot drift between articles and tools.
          </li>
          <li>
            <strong>Methods are published.</strong> The calculation behind each dataset is described
            on the <Link to="/about">about page</Link> and in the relevant article, including
            limitations and sample sizes.
          </li>
          <li>
            <strong>History is not a forecast.</strong> Completed cycles are reported as history.
            Projected halving dates are labelled as estimates derived from live block height and can
            move.
          </li>
        </ul>
      </section>

      <section>
        <h2>Review dates</h2>
        <p>
          Every page carries a last-reviewed date. The homepage is re-checked whenever the live
          cycle data or copy changes; articles are re-checked when a fact in them changes or when
          new data is published. The date shown is the date of the last substantive review, not the
          date of an automatic build.
        </p>
      </section>

      <section>
        <h2>Corrections</h2>
        <p>
          If a figure is wrong, email the correction with a source. Verified corrections are
          published on the page, the review date is updated, and the change is visible in the
          site&apos;s public commit history. Substantive corrections are never silently edited out.
        </p>
      </section>

      <section>
        <h2>Independence and funding</h2>
        <p>
          BTC500 is free to use. It carries no sponsored articles, no paid placements and no
          affiliate links, and no company pays for a conclusion. The site is not a fund, broker or
          advisory service; nothing published here is personal financial advice. See the{" "}
          <Link to="/terms">terms</Link> for the full disclaimer.
        </p>
      </section>

      <section>
        <h2>Automation and AI</h2>
        <p>
          Tooling helps generate charts and check the site, but published analysis and commentary
          are reviewed by the named author before release. No page is published unattended, and no
          AI-generated claim is presented as a data finding without a source.
        </p>
      </section>
    </LegalPage>
  );
}
