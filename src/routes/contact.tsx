import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import {
  AUTHOR_JOB_TITLE,
  AUTHOR_NAME,
  CONTACT_EMAIL,
  TWITTER_HANDLE,
  generatePageHead,
  generateWebPageSchema,
} from "@/lib/site";

const contactSchema = generateWebPageSchema({
  path: "/contact",
  name: "Contact BTC500",
  description:
    "How to reach BTC500 about a data correction, a methodology question, a press request, or a bug on the site.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ],
});

export const Route = createFileRoute("/contact")({
  head: () =>
    generatePageHead({
      path: "/contact",
      title: "Contact BTC500 — Corrections, Data & Press",
      description:
        "Email BTC500 about a data correction, a methodology question, a press request or a bug. Every message is read by the person responsible for the site's content.",
      keywords: "contact BTC500, Bitcoin halving site contact, BTC500 corrections",
      ogTitle: "Contact BTC500",
      ogDescription: "Corrections, data questions, press and feedback — reach the person behind BTC500.",
      schema: contactSchema,
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <LegalPage title="Contact BTC500" updated="December 5, 2026">
      <p>
        BTC500 is a small, independent research site. Email is the fastest way to reach it, and it
        goes to the person responsible for the content, not a support queue.
      </p>

      <section id="contact">
        <h2>Email</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p>
          Useful subjects: <strong>Data correction</strong>, <strong>Methodology question</strong>,{" "}
          <strong>Press</strong>, <strong>Bug report</strong>, or <strong>Embed permission</strong>.
          Include the page URL and the figure you are questioning; corrections with a source are
          usually handled the same day.
        </p>
      </section>

      <section>
        <h2>Who answers</h2>
        <p>
          <strong>{AUTHOR_NAME}</strong> — {AUTHOR_JOB_TITLE}, responsible for methodology and
          content. You can read more about the data sources and calculation method on the{" "}
          <Link to="/about">about page</Link>, and the standards this site follows in the{" "}
          <Link to="/editorial-policy">editorial policy</Link>.
        </p>
      </section>

      <section>
        <h2>Corrections</h2>
        <p>
          If a number on BTC500 is wrong, it gets fixed and the page&apos;s review date is updated.
          Corrections to historical prices, halving dates or ETF flow figures are logged in the same
          commit history that generates the downloadable dataset.
        </p>
      </section>

      <section>
        <h2>Elsewhere</h2>
        <p>
          Follow{" "}
          <a href="https://x.com/btc500halving" target="_blank" rel="noopener noreferrer me">
            {TWITTER_HANDLE}
          </a>{" "}
          on X for new research and cycle updates. Please do not send direct messages asking for
          personalized investment advice — the site cannot give it.
        </p>
      </section>
    </LegalPage>
  );
}
