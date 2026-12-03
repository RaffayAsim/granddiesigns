import LeadForm from "./LeadForm";

/** Navy pitch on the left, form on the right, split like the two halves of the logo. */
export default function SplitCta({ source = "Home strategy CTA" }: { source?: string }) {
  return (
    <section className="gd-split" id="start">
      <div className="gd-split-left">
        <span className="gd-eyebrow">Free strategy session</span>
        <h2>Ready to scale your brand, website and <span>automation?</span></h2>
        <p>Work directly with our senior designers and engineers. Tell us your goals and we'll send a tailored plan with fixed pricing within 48 hours.</p>
        <ul className="gd-checks">
          <li>Direct access to senior creative and engineering leads</li>
          <li>Fixed-price roadmap, no surprise invoices</li>
          <li>Reply within one business day</li>
        </ul>
      </div>
      <div className="gd-split-right">
        <LeadForm source={source} title="Tell us about your project" hint="Takes about a minute." />
      </div>
    </section>
  );
}
