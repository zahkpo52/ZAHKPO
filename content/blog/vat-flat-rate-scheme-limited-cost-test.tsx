import Link from "next/link";

import type { BlogMeta } from "@/types/content";

export const meta: BlogMeta = {
  slug: "vat-flat-rate-scheme-limited-cost-test",
  title: "VAT Flat Rate Scheme: the limited cost test",
  description:
    "How the VAT Flat Rate Scheme works: the £150,000 joining limit, sector rates, the 16.5% limited cost business test with examples, and who cannot join.",
  category: "VAT",
  date: "2026-12-02",
  readingTime: 6,
  related: ["/services/vat-returns", "/services/bookkeeping"],
};

export default function Body() {
  return (
    <>
      <p>
        The VAT Flat Rate Scheme is meant to make VAT simpler for small businesses, but the limited
        cost business rule means many service clients now pay 16.5% rather than their sector rate.
        This guide sets out how the scheme and the test work, using HMRC&apos;s own guidance and
        examples.
      </p>

      <h2>How the scheme works</h2>
      <p>
        A business on the scheme pays HMRC a fixed percentage of its VAT-inclusive turnover and
        keeps the difference between the VAT it charges customers and what it pays HMRC. It cannot
        reclaim VAT on its purchases, except certain capital assets over £2,000.
      </p>
      <p>
        HMRC&apos;s example: a photographer bills a customer £1,000 plus VAT at 20%, £1,200 in total.
        The flat rate for photography is 11%, so the flat rate payment is 11% of £1,200: £132.
      </p>

      <h2>Joining and leaving</h2>
      <ul>
        <li>
          A business can join if it expects its VAT taxable turnover (excluding VAT) in the next
          year to be £150,000 or less, and it is not associated with another business.
        </li>
        <li>
          It stops being eligible if its total income for the year is more than £230,000. This
          figure includes VAT and covers both taxable and exempt income.
        </li>
      </ul>

      <h2>Sector rates</h2>
      <p>
        The rate depends on the trade that most closely describes what the business will do in the
        coming year. Some examples from HMRC&apos;s table:
      </p>
      <ul>
        <li>Accountancy or book-keeping: 14.5%</li>
        <li>Management consultancy: 14%</li>
        <li>Computer and IT consultancy or data processing: 14.5%</li>
        <li>Any other activity not listed elsewhere: 12%</li>
      </ul>

      <h2>The limited cost business test</h2>
      <p>
        A business is a limited cost business, and pays 16.5%, if what it spends on relevant goods
        (including VAT) is either less than 2% of its flat rate turnover, or more than 2% but less
        than £1,000 a year. For a quarterly return the £1,000 becomes £250. HMRC&apos;s quarterly
        examples:
      </p>
      <ul>
        <li>Turnover £10,000, goods £260: above 2% and above £250, so the sector rate applies.</li>
        <li>Turnover £20,000, goods £325: below 2%, so 16.5%.</li>
        <li>Turnover £10,000, goods £225: above 2% but below £250, so 16.5%.</li>
      </ul>
      <p>
        The test is applied for each return, so a client close to the line can move between 16.5%
        and their sector rate from one quarter to the next.
      </p>

      <h2>What counts as goods</h2>
      <p>
        Only goods used exclusively for the business count. Stationery, gas and electricity used
        only for the business, stock for a shop and cleaning products are examples HMRC gives. These
        do not count:
      </p>
      <ul>
        <li>any services, including accountancy fees, advertising, rent and postage</li>
        <li>anything supplied electronically, and software that is downloaded or bespoke</li>
        <li>capital expenditure goods, such as a laptop or mobile phone</li>
        <li>vehicle costs including fuel, unless the business is in the transport sector</li>
        <li>food or drink for the owner or staff</li>
        <li>gifts, promotional items and goods bought only to pass the test</li>
      </ul>

      <h2>The first-year 1% discount</h2>
      <p>
        In its first year of VAT registration a business gets a 1% reduction in its flat rate, until
        the day before the first anniversary of becoming VAT registered (not of joining the scheme).
        It is not available if the business registered for VAT 12 months after it was required to.
      </p>

      <h2>Who cannot join</h2>
      <p>Among others, a business cannot use the scheme if it:</p>
      <ul>
        <li>left the Flat Rate Scheme in the 12 months before applying</li>
        <li>
          in the last 12 months accepted a compound penalty offer, was convicted of a VAT offence,
          or was assessed with a penalty for dishonest conduct
        </li>
        <li>uses a second-hand or auctioneers&apos; margin scheme, or must use the Tour Operator&apos;s Margin Scheme</li>
        <li>is in, or eligible to join, a VAT group</li>
        <li>is associated with another business</li>
      </ul>

      <h2>A simple control for practices</h2>
      <ul>
        <li>Run the 2% and £250 test on every flat rate return, not once a year.</li>
        <li>Record which purchases were treated as relevant goods and why.</li>
        <li>Check the first-year 1% discount has stopped on the anniversary of registration.</li>
        <li>Where a client pays 16.5% every quarter, compare it with standard VAT accounting.</li>
      </ul>

      <h2>How ZAH can help</h2>
      <p>
        We prepare <Link href="/services/vat-returns">VAT returns</Link> for UK practices, including
        the limited cost check on each flat rate return, and keep the{" "}
        <Link href="/services/bookkeeping">books</Link> that support it.{" "}
        <Link href="/contact">Talk to us</Link> about taking on part of your VAT workload.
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
