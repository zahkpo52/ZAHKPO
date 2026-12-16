import Link from "next/link";

import type { BlogMeta } from "@/types/content";

export const meta: BlogMeta = {
  slug: "staff-christmas-party-tax-exemption",
  title: "Staff Christmas parties: the £150 tax exemption",
  description:
    "How the £150 per head exemption for annual staff parties works: the conditions, what counts in the cost, two or more events, and what to report on a P11D.",
  category: "Payroll",
  date: "2026-12-15",
  readingTime: 5,
  related: ["/services/payroll", "/services/bookkeeping"],
};

export default function Body() {
  return (
    <>
      <p>
        December is when clients ask whether the staff Christmas party is &quot;tax-free&quot;. It
        can be, but only if it meets the conditions in section 264 of the Income Tax (Earnings and
        Pensions) Act 2003. Get it wrong and the full cost becomes a taxable benefit for every
        employee who attended. Here is how the exemption works, based on GOV.UK and HMRC&apos;s
        Employment Income Manual.
      </p>

      <h2>The three conditions</h2>
      <p>
        An employer does not have to report anything to HMRC, or pay tax and National Insurance, on
        a party or similar social function if it:
      </p>
      <ul>
        <li>is open to all employees (or to all employees at one location, where there is more than one);</li>
        <li>is annual, such as a Christmas party or a summer barbecue; and</li>
        <li>costs £150 or less per head.</li>
      </ul>
      <p>
        The exemption also applies to online or virtual parties. HMRC&apos;s manual gives the
        example of a virtual annual function where each employee receives a food and drink hamper
        costing £100 per head: that is within the limit, so it is exempt.
      </p>

      <h2>&quot;Annual&quot; and &quot;open to all&quot;</h2>
      <p>
        The event must be one that recurs each year. A one-off celebration, such as a 25th
        anniversary party, does not qualify. Separate parties for different departments are fine,
        as long as every employee can attend one of them. A party for directors only is not open
        to staff generally, so it does not qualify at all: in HMRC&apos;s example, a directors&apos;
        party costing £75 per head is fully taxable on each director who attends.
      </p>

      <h2>Working out the cost per head</h2>
      <p>The cost per head is the total cost of the function divided by the number of people attending. Include:</p>
      <ul>
        <li>VAT;</li>
        <li>any transport provided to get employees to the event; and</li>
        <li>any overnight accommodation provided so they can attend.</li>
      </ul>
      <p>
        Divide by everyone who attends, including guests who are not employees, not just by the
        number of staff.
      </p>

      <h2>£150 is a limit, not an allowance</h2>
      <p>
        This is the point clients most often miss. If the cost per head goes over £150, the whole
        cost is a taxable benefit, not just the excess. A party costing £160 per head is taxed on
        £160 for each employee who attended, including the cost for any family or household members
        they brought as guests.
      </p>

      <h2>Two or more events in a tax year</h2>
      <p>
        Where there are two or more annual functions, work out the cost per head of each and add
        them together. If the total is £150 or less, they are all exempt. If the total is over
        £150, the events that make the best use of the £150 are exempt and the rest are taxable.
      </p>
      <p>
        HMRC&apos;s example: two annual dinner dances open to all staff, one costing £100 per head
        (£10,000 for 100 people) and the other £80 per head (£8,000 for 100 people). Together they
        come to £180, so both cannot be exempt. Exempting the first is the better result: staff who
        attended both are taxed on £80, staff who attended only the second are taxed on £80, and
        staff who attended only the first have nothing to pay.
      </p>

      <h2>What to report if it is not exempt</h2>
      <p>If an event does not qualify, the employer must:</p>
      <ul>
        <li>report the cost on each employee&apos;s form P11D; and</li>
        <li>pay Class 1A National Insurance on the full cost of the event.</li>
      </ul>
      <p>
        Social functions provided as part of a salary sacrifice arrangement must also be reported
        for each employee, even if the event would otherwise be exempt.
      </p>

      <h2>A quick checklist for practices</h2>
      <ul>
        <li>Ask each payroll client what staff events they held in the tax year, not just at Christmas.</li>
        <li>Get the full invoices, including VAT, transport and hotel costs, and the head count.</li>
        <li>Check that every event was open to all staff, or all staff at one site.</li>
        <li>Add up the cost per head across all events before deciding what is exempt.</li>
        <li>Flag anything over the limit for the P11D and Class 1A calculation.</li>
      </ul>

      <h2>How ZAH can help</h2>
      <p>
        We run <Link href="/services/payroll">payroll</Link> and year-end benefits work for UK
        practices, and keep the <Link href="/services/bookkeeping">books</Link> that show what each
        staff event actually cost. <Link href="/contact">Talk to us</Link> about taking on part of
        your payroll workload.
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
