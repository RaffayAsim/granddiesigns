import { createFileRoute, Link } from "@tanstack/react-router";
import LegalPage from "@/components/gd/LegalPage";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/refund-policy")({
  component: RefundPolicyPage,
  head: () => seo({
    title: "Refund Policy & Money-Back Guarantee | Grand Designs",
    description: "How the Grand Designs money-back guarantee works: the 24-hour request window, what qualifies, non-refundable items, and how to request a refund.",
    path: "/refund-policy",
    breadcrumbs: [{ name: "Refund Policy", path: "/refund-policy" }],
  }),
});

function RefundPolicyPage() {
  return (
    <LegalPage
      current="/refund-policy"
      eyebrow="Legal · Money-back guarantee"
      title="Refund Policy"
      lede="How our money-back guarantee works, what qualifies, and how to request a refund."
      sections={[
        { title: "Our 100% Money-Back Guarantee (Net of Fees)", body: <p>We stand behind our work with a 100% money-back guarantee, subject to the conditions below. Where a refund qualifies, we refund 100% of the fees you paid for the affected service, less non-refundable bank, card, payment-processor, transaction, and currency-conversion fees. Those charges are taken by financial institutions and processors, are outside our control, and are not returned to us, so they can't be included in any refund.</p> },
        { title: "The 24-Hour Window (Strict Condition)", body: <p>A refund request must be submitted in writing, with a reason, within twenty-four (24) hours of the qualifying event. This window is strict and non-extendable — requests after 24 hours are not eligible, regardless of reason. Unless your order states otherwise, the 24 hours run from the earlier of (a) the time of your payment or (b) the time we deliver the relevant deliverable or milestone for your review.</p> },
        { title: "A Valid Reason Is Required — No \"Change of Mind\"", body: <p>Refunds are available only where you give a genuine, qualifying reason within the 24-hour window. A change of mind is not accepted and does not qualify — this includes deciding you no longer want the deliverable or service, changing your creative direction after sprint work has begun, buyer's remorse, finding another provider, or personal, financial, or scheduling changes unrelated to the quality of our work. Qualifying reasons generally relate to our inability or failure to provide the service ordered. We may ask for reasonable details to review the request.</p> },
        { title: "Non-Refundable Items", body: (
          <>
            <p>Even within the 24-hour window, the following are non-refundable:</p>
            <ul>
              <li>Bank, card, payment-processor, transaction, and currency-conversion fees;</li>
              <li>Third-party costs already incurred on your behalf (domain names, hosting, stock media, cloud compute, API usage, ad spend);</li>
              <li>Services already fully performed and delivered, and sprint milestones you've approved;</li>
              <li>Rush or expedited services once started; and</li>
              <li>Any service where you've already received, downloaded, deployed, or used the final code, vector designs, or deliverables.</li>
            </ul>
          </>
        ) },
        { title: "Work Already Performed", body: <p>Where part of the work has been completed at the time of a qualifying request, we may, at our discretion, refund the portion of fees for work not yet performed (net of the non-refundable fees and costs above) rather than the full amount. We aim to be fair and transparent about the value of work already done.</p> },
        { title: "How to Request a Refund", body: (
          <ol>
            <li>Submit a written ticket via our <Link to="/contact">Executive Support Desk</Link> within the 24-hour window.</li>
            <li>Include your name, order/invoice number, the service purchased, the date and time of payment or delivery, and a clear statement of your reason.</li>
            <li>We'll acknowledge your request and may ask for more information.</li>
            <li>If approved, we'll refund your original payment method, net of the non-refundable fees above, within 5–7 business days (subject to your bank's or processor's timelines).</li>
          </ol>
        ) },
        { title: "Chargebacks", body: <p>Please contact us first — most issues are resolved quickly. Filing a chargeback instead of following this policy, especially for services already performed or delivered, may be treated as a breach of our Terms. We reserve the right to contest improper chargebacks with your order, delivery records, and communications, and to suspend services and recover related costs.</p> },
        { title: "Your Statutory Rights", body: <p>Nothing in this policy limits any non-waivable rights you may have under applicable law. Where mandatory consumer-protection law gives you greater rights, those apply.</p> },
      ]}
    />
  );
}
