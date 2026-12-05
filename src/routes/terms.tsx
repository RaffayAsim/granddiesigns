import { createFileRoute, Link } from "@tanstack/react-router";
import LegalPage from "@/components/gd/LegalPage";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => seo({
    title: "Terms of Service | Grand Designs",
    description: "The terms that govern logo design, website development, digital marketing, and AI automation projects with Grand Designs.",
    path: "/terms",
    breadcrumbs: [{ name: "Terms of Service", path: "/terms" }],
  }),
});

function TermsPage() {
  return (
    <LegalPage
      current="/terms"
      eyebrow="Legal · Master service agreement"
      title="Terms of Service"
      lede="The agreement that covers every logo, website, marketing, and automation project we deliver."
      sections={[
        { title: "Who We Are", body: <p>Grand Designs ("we," "us," "our") is a full-service creative technology provider based in Houston, Texas, USA. We provide bespoke brand identity &amp; logo design, custom web application engineering, performance digital marketing, and autonomous AI automation services to businesses, startups, and enterprises ("you," the "Client").</p> },
        { title: "Acceptance", body: <p>By placing an order, paying an invoice or deposit, signing a proposal, clicking "I agree," or otherwise using our services or website, you agree to these Terms, our <Link to="/privacy">Privacy Policy</Link>, <Link to="/refund-policy">Refund Policy</Link>, <Link to="/royalty-policy">IP &amp; Ownership Policy</Link>, and our <Link to="/nda">Confidentiality/NDA terms</Link>. If you agree on behalf of a company, you confirm you're authorized to bind it. Electronic acceptance and email confirmations are valid and binding.</p> },
        { title: "Orders & Scope", body: <p>The specific services, deliverables, revision rounds, price, and timeline for each engagement are set out in your order, proposal, or statement of work. Anything not expressly listed is out of scope and may require a separate quote. Delivery timelines are good-faith estimates, not guarantees, unless a signed order states otherwise.</p> },
        { title: "Payment in Advance", body: <p>All fees are payable in advance or per agreed sprint milestones. Unless your order states otherwise, we require payment before work begins on each deliverable phase. All fees are in U.S. Dollars. You're responsible for applicable taxes and any bank, card, or transaction fees. Third-party costs you authorize (domain registration, hosting, stock assets, fonts, paid ad spend, API usage) are billed to you and are non-refundable once incurred.</p> },
        { title: "Revisions & Approval", body: <p>Your order states the included revision rounds. Revisions must be reasonable and within the original creative brief; extra scope or extra rounds are billable. You're responsible for reviewing and approving staging environments and vector proofs before production deployment. Once you approve a deliverable or launch into production, later corrections are treated as new billable sprint work.</p> },
        { title: "Ownership & Intellectual Property", body: <p>Subject to full payment, you own the final custom deliverables (source code, vector logos, design files, web assets) and retain 100% of your copyright, trademarks, and intellectual property. We claim no ongoing royalties or equity. We retain our own pre-existing developer tools, utility libraries, and agency know-how. Third-party assets (stock images, licensed fonts, open-source libraries) remain subject to their respective licenses.</p> },
        { title: "Your Responsibilities & Warranties", body: <p>You confirm that you own or have all rights to the content, media, and materials you provide us, that they don't infringe anyone's rights and aren't unlawful or defamatory, and that you'll obtain any needed permissions. You agree to provide feedback, content, and approvals promptly; delays extend project timelines.</p> },
        { title: "No Guarantee of Results", body: <p>We provide professional creative engineering and strategic services. While we build according to modern industry standards, we do not guarantee specific sales revenues, conversion numbers, ad ROI, organic search ranking spots, or third-party platform algorithm performance. Case studies and past client results are illustrative, not guarantees.</p> },
        { title: "Confidentiality", body: <p>We treat your trade secrets, business concepts, technical architecture, and proprietary information as strictly confidential under our automatic <Link to="/nda">NDA terms</Link>, which apply to every engagement.</p> },
        { title: "Disclaimers & Limitation of Liability", body: <p>Services and the website are provided "as is" and "as available," without implied warranties to the fullest extent permitted by law. We are not liable for indirect, incidental, or consequential damages, or for lost revenue, data, or profits. Our total aggregate liability for any order will not exceed the fees you actually paid us for that specific order.</p> },
        { title: "Indemnification", body: <p>You agree to defend and hold us harmless from claims arising out of your content, your use of the deliverables, your breach of these Terms, or your violation of any law or third-party right.</p> },
        { title: "Termination", body: <p>Either party may end an order for uncured material breach after 10 days' written notice. We may suspend or terminate immediately for non-payment or unlawful/abusive conduct. On termination, you pay for work performed to date; fees are non-refundable except as stated in our Refund Policy; completed, paid deliverables will be delivered.</p> },
        { title: "Governing Law & Dispute Resolution", body: <p>These Terms are governed by Texas law. The parties will first try to resolve disputes informally. If unresolved within 30 days, disputes (except small-claims and IP/confidentiality injunctions) will be settled by binding arbitration (AAA Commercial Rules) in Harris County, Texas, on an individual basis only — no class actions. Courts in Harris County, Texas have exclusive jurisdiction for any matter not arbitrated.</p> },
        { title: "Changes & Miscellaneous", body: <p>We may update these Terms by posting a revised version with a new "Last updated" date; continued use means acceptance. These Terms plus your order are the entire agreement. If any provision is unenforceable, the rest stands. We may use qualified subcontractors. Notices to us: <Link to="/contact">Houston Headquarters &amp; Support Desk</Link>.</p> },
      ]}
    />
  );
}
