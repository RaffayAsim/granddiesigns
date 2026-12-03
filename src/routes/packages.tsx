import { createFileRoute, Link } from "@tanstack/react-router";
import { GdPage, PricingSwitch, SubHero } from "@/components/gd/ui";

export const Route = createFileRoute("/packages")({
  component: PackagesPage,
  head: () => ({
    meta: [
      { title: "Pricing & Packages — Logo, Website & E-commerce | Grand Designs" },
      { name: "description", content: "Fixed-price packages for logo design, websites, and e-commerce stores. One-time payment, full ownership, and a money-back guarantee." },
    ],
  }),
});

function PackagesPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Pricing" }]}
        eyebrow="Packages & pricing"
        title="Fixed prices. No monthly fees."
        lede="Pay once, own everything. Every package includes full ownership rights and a money-back guarantee."
        art={{ big: "$99", small: "logos from" }}
      />

      <section className="gd-section">
        <div className="gd-wrap">
          <PricingSwitch />
          <div className="gd-guar">
            <div><strong>100% money-back guarantee</strong><span>If we miss the brief, you get a full refund.</span></div>
            <div><strong>100% ownership rights</strong><span>Source files and rights transfer to you.</span></div>
            <div><strong>No monthly or hidden fees</strong><span>The price you see is the price you pay.</span></div>
          </div>
          <p className="gd-note-center">
            Need digital marketing or AI automation? These are scoped per project.{" "}
            <Link to="/contact" className="gd-link">Book a free call</Link> and we'll send a fixed quote.
          </p>
        </div>
      </section>
    </GdPage>
  );
}
