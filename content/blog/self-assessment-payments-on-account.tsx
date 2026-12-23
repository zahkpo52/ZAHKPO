import Link from "next/link";

import type { BlogMeta } from "@/types/content";

export const meta: BlogMeta = {
  slug: "self-assessment-payments-on-account",
  title: "Self Assessment payments on account explained",
  description:
    "How payments on account work: who pays them, the 31 January and 31 July dates, a worked example, and how to reduce them if a client's income falls.",
  category: "Tax",
  date: "2026-12-02",
  readingTime: 5,
  related: ["/services/personal-tax", "/services/bookkeeping"],
};

export default function Body() {
  return (
    <>
      <p>
        Every January some clients are surprised by a Self Assessment bill that looks far bigger
        than the tax on their profits. The reason is usually payments on account. Here is how they
        work, using the rules and examples on GOV.UK, so your team can explain the January figure
        before the client sees it. (Short of hands this January? See our{" "}
        <Link href="/services/personal-tax/">Self Assessment preparation</Link> support for practices.)
      </p>

      <h2>What payments on account are</h2>
      <p>
        Payments on account are advance payments towards the client&apos;s next tax bill. For a
        self-employed client they include Class 4 National Insurance. There are two payments, each
        half of the tax owed for the previous year, due by midnight on 31 January and 31 July.
      </p>

      <h2>Who does not have to make them</h2>
      <p>A client does not make payments on account if either of these applies:</p>
      <ul>
        <li>their last Self Assessment tax bill was less than £1,000, or</li>
        <li>
          more than 80% of last year&apos;s tax was already paid another way, for example through
          their tax code or tax taken off savings interest by the bank.
        </li>
      </ul>

      <h2>The balancing payment</h2>
      <p>
        Payments on account are based on last year&apos;s figures. If the client&apos;s tax for the
        year turns out higher, the difference is paid as a balancing payment by midnight on 31
        January after the end of the tax year. Capital gains and student loan repayments are not
        part of payments on account; they are paid with the balancing payment.
      </p>

      <h2>A worked example</h2>
      <p>This example is the one HMRC uses on GOV.UK.</p>
      <ul>
        <li>The client&apos;s bill for 2023 to 2024 is £3,000.</li>
        <li>
          They already made two payments on account of £900 for that year (31 January 2024 and 31
          July 2024), £1,800 in total, based on 2022 to 2023.
        </li>
        <li>
          By 31 January 2025 they pay the £1,200 balancing payment plus the first payment on account
          for 2024 to 2025 of £1,500: £2,700.
        </li>
        <li>The second payment on account of £1,500 is due by 31 July 2025.</li>
      </ul>
      <p>
        If the same client had made no payments on account the year before, the 31 January 2025
        payment would be the full £3,000 plus the first £1,500: £4,500. That is the January shock
        new self-employed clients often feel, so it is worth warning them in the autumn.
      </p>

      <h2>Reducing payments on account</h2>
      <p>
        A client can ask HMRC to reduce their payments on account if their business profits or other
        income go down, their tax relief goes up, or more tax is deducted at source than last year.
        It can be done online in their Self Assessment account (&quot;Reduce payments on
        account&quot;) or by post on form SA303. The claim must be made by 31 January after the end of
        the tax year. If the payments are reduced too far, HMRC charges interest on the difference,
        so the reduction should rest on real figures, not hope.
      </p>

      <h2>Key dates for the 2025 to 2026 tax year</h2>
      <ul>
        <li>Paper return: by 11:59pm on 31 October 2026.</li>
        <li>To have the tax collected through the tax code: file online by 30 December 2026.</li>
        <li>Online return and payment: by 11:59pm on 31 January 2027.</li>
        <li>Second payment on account for 2026 to 2027, where due: 31 July 2027.</li>
      </ul>

      <h2>A simple control for practices</h2>
      <ul>
        <li>Check each client against the £1,000 and 80% tests when the return is prepared.</li>
        <li>Show the January total (balancing payment plus first payment on account) on the summary you send the client.</li>
        <li>Diary 31 July as well as 31 January.</li>
        <li>Only claim a reduction where current-year figures support it, and keep the working.</li>
      </ul>

      <h2>How ZAH can help</h2>
      <p>
        We prepare <Link href="/services/personal-tax">Self Assessment returns</Link> for UK
        practices, with the payment on account figures worked out and shown clearly for the client
        letter, and the <Link href="/services/bookkeeping">books</Link> behind them kept up to date.{" "}
        <Link href="/contact">Talk to us</Link> about taking on part of your January workload.
      </p>
      <p>
        <em>
          This guide summarises GOV.UK and HMRC guidance as at December 2026. Always check the
          current rules on GOV.UK before advising a client.
        </em>
      </p>
    </>
  );
}
