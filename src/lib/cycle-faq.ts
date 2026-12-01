/**
 * Visible FAQ + FAQPage JSON-LD for /bitcoin-500-day-cycle.
 * Answers stay conceptual; live dates and prices render in the page body.
 */

export const CYCLE_FAQ = [
  {
    question: "What is the Bitcoin 500-day rule?",
    answer:
      "The Bitcoin 500-day rule is the fixed-window framework behind this page: buy Bitcoin 500 days before each halving and sell it 500 days after. The window spans about 1,000 days and is measured against the daily-close archive, not chosen by curve-fitting past returns.",
  },
  {
    question: "When is 500 days before the next Bitcoin halving?",
    answer:
      "T-500 is the calendar day 500 days before the next estimated Bitcoin halving. The halving is triggered at a block height (the next one is 1,050,000), so the estimate moves if blocks arrive faster or slower than ten minutes; once BTC500 publishes a buy date and opens the paper position on it, that published date is fixed. BTC500 shows the live estimate on this page and on the homepage countdown.",
  },
  {
    question: "What happens 500 days before a Bitcoin halving?",
    answer:
      "T-500 is the start of the BTC500 window, not a forecast that a bottom has printed. Historically it has fallen in the later part of the post-peak decline or the early recovery, before the halving itself. This page compares Bitcoin’s price on that date with the price at the halving and, when the window has closed, at T+500.",
  },
  {
    question: "What happens 500 days after a Bitcoin halving?",
    answer:
      "T+500 is the end of the BTC500 window — about 16 months after the event. In completed cycles it has often landed after the strongest post-halving advance. The rule then stays in cash until the next T-500. A handful of cycles is a small sample; the next window can look different.",
  },
  {
    question: "Should you buy Bitcoin before or after the halving?",
    answer:
      "BTC500 studies a fixed pre-halving entry at T-500. That is a measurement rule, not a claim that buying after the event cannot work, and not a recommendation that anyone should buy. The simulator lets you compare that window with other dates using the same historical prices. Nothing here is financial advice.",
  },
  {
    question: "Should you sell Bitcoin before the halving?",
    answer:
      "The BTC500 rule does not sell before the event. It holds from T-500 through the halving to T+500. Selling before the halving is a different strategy. Past windows do not prove the next one, and this site does not tell anyone when they should sell.",
  },
  {
    question: "When should you sell Bitcoin after the halving?",
    answer:
      "BTC500’s historical exit is T+500. That is one rules-based date, not a forecast of the cycle top. Some completed windows were still rising at that point; others had already cooled. Compare the dates on the timeline rather than treating T+500 as a guaranteed peak.",
  },
  {
    question: "Did Bitcoin fall below the T-500 price before earlier halvings?",
    answer:
      "In BTC500’s daily-close archive it did, in every completed window. The drawdown table on this page lists each cycle’s T-500 entry, the lowest close that followed, how long the low took to arrive, and how many pre-halving closes were below entry. The 2012 window is the extreme case. These are daily closes, so intraday lows were deeper than the table shows, and a historical drawdown is not a forecast of the next window.",
  },
  {
    question: "Is 500 days an optimized number?",
    answer:
      "No. 500 is a fixed, round number, not the output of a search for the best historical entry. The timing test on this page re-runs every completed window with the entry moved from 120 days earlier to 120 days later while keeping the T+500 exit fixed, so the cost of missing the exact date is published rather than assumed. Four completed windows is a small sample, and the result describes the past only.",
  },
  {
    question: "How has Bitcoin performed 500 days before previous halvings?",
    answer:
      "The table on this page lists the T-500, halving, and T+500 prices from BTC500’s historical archive for the 2012, 2016, 2020, and 2024 cycles. Completed T-500 to T+500 windows in that dataset finished higher than they started. Later windows started at a higher Bitcoin price and produced smaller multiples than the earliest ones. Past performance does not guarantee future results.",
  },
  {
    question: "Is the 500-day rule better than buy-and-hold or DCA?",
    answer:
      "The comparison table on this page puts the same $10,000 through the rule and through a single buy at the first T-500 held to the last T+500, using the same dated span and daily-close archive. It also shows what each T-500 entry did against an entry on the halving day. A dollar-cost average spreads entries across the window instead of picking one date; the DCA page runs that question on the same archive rather than assuming an answer here. Four completed windows cannot establish that any approach is better going forward, and none of this is financial advice.",
  },
] as const;
