import Link from "next/link";

import type { BlogMeta } from "@/types/content";

export const meta: BlogMeta = {
  slug: "vat-cash-accounting-scheme-explained",
  title: "VAT Cash Accounting Scheme explained",
  description:
    "How the VAT Cash Accounting Scheme works: the £1.35 million joining limit, £1.6 million exit, excluded invoices, records and what happens when you leave.",
  category: "VAT",
  date: "2026-12-15",
  readingTime: 6,
  related: ["/services/vat-returns", "/services/bookkeeping"],
};

export default function Body() {
  return (
    <>
      <p>
        Under normal VAT accounting a business pays VAT on its sales invoices whether or not the
        customer has paid. For a client with slow-paying customers that means funding VAT out of
        its own cash. The Cash Accounting Scheme changes the timing, not the amount. Here is how it
        works, based on GOV.UK and VAT Notice 731.
      </p>

      <h2>How the scheme works</h2>
      <p>Under cash accounting a business:</p>
      <ul>
        <li>pays VAT on its sales when the customer pays it; and</li>
        <li>reclaims VAT on its purchases when it has paid the supplier.</li>
      </ul>
      <p>
        The VAT rates and the amount of VAT charged do not change. Only the VAT period in which
        each amount is declared changes.
      </p>

      <h2>Who can join</h2>
      <p>A business can use cash accounting if:</p>
      <ul>
        <li>it is registered for VAT; and</li>
        <li>
          its estimated VAT taxable turnover in the next 12 months is £1.35 million or less (taxable
          turnover is everything it sells that is not VAT exempt).
        </li>
      </ul>
      <p>VAT Notice 731 adds that the business must also:</p>
      <ul>
        <li>have no VAT Returns outstanding;</li>
        <li>
          not owe HMRC any money, or have an arrangement in place to clear what it owes; and
        </li>
        <li>
          not have been convicted of a VAT offence, or penalised for dishonest VAT evasion, in the
          last year.
        </li>
      </ul>
      <p>
        There is no application. An eligible business starts at the beginning of a VAT accounting
        period and does not have to tell HMRC. When switching from invoice accounting, take care
        not to account for VAT twice on sales already declared on earlier returns.
      </p>

      <h2>Who cannot use it</h2>
      <p>
        A business on the VAT Flat Rate Scheme cannot also use cash accounting: the Flat Rate
        Scheme has its own cash-based turnover method instead. Cash accounting can, however, be
        combined with the Annual Accounting Scheme.
      </p>

      <h2>Transactions left out of the scheme</h2>
      <p>Even inside the scheme, normal VAT accounting applies to:</p>
      <ul>
        <li>invoices with payment terms of 6 months or more;</li>
        <li>invoices raised in advance of the supply;</li>
        <li>goods bought or sold on lease purchase, hire purchase, conditional sale or credit sale;</li>
        <li>goods imported into Northern Ireland from the EU; and</li>
        <li>goods moved out of a customs warehouse.</li>
      </ul>

      <h2>Part payments</h2>
      <p>
        Where a customer pays only part of an invoice, VAT is due on the proportion paid. Payments
        are allocated to invoices in the order they were issued. VAT Notice 731 has worked examples
        in section 8.
      </p>

      <h2>Records</h2>
      <p>
        The records must link each payment to its invoice and to the bank evidence. HMRC suggests a
        cash book with separate VAT columns. HMRC may also ask for invoices paid in cash to be
        endorsed as paid.
      </p>

      <h2>When a business must leave</h2>
      <p>
        A business can leave at any time, at the end of a VAT period. It must leave once its VAT
        taxable turnover in a 12-month period goes over £1.6 million, or if it otherwise stops
        being eligible. VAT Notice 731 allows a business to stay in if a one-off increase, such as
        selling a capital asset, takes it over the limit and it meets the conditions in paragraph
        2.6; it should record that decision.
      </p>

      <h2>VAT on unpaid invoices when you leave</h2>
      <p>
        On leaving, the business must account for VAT on all sales and purchases not yet paid,
        whether or not the customer has paid. It can do this straight away or spread it over the
        next 6 months. The 6-month option is not available if:
      </p>
      <ul>
        <li>turnover in the last 3 months went over £1.35 million; or</li>
        <li>HMRC has written to withdraw the business&apos;s use of the scheme.</li>
      </ul>
      <p>
        Bad debt relief may then be available on invoices that stay unpaid, once its own conditions
        are met.
      </p>

      <h2>When it suits a client</h2>
      <ul>
        <li>Customers take a long time to pay, or there are regular bad debts.</li>
        <li>Most sales are on credit to business customers rather than paid at the time of sale.</li>
        <li>It suits less well where the client regularly reclaims VAT, because input tax is only reclaimed once suppliers are paid.</li>
      </ul>

      <h2>How ZAH can help</h2>
      <p>
        We prepare <Link href="/services/vat-returns">VAT returns</Link> for UK practices on cash or
        invoice accounting, and keep the <Link href="/services/bookkeeping">books</Link> so that
        payments match invoices cleanly. <Link href="/contact">Talk to us</Link> about taking on part
        of your VAT workload.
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
