import { createFileRoute, Link } from "@tanstack/react-router";
import SplitCta from "@/components/gd/SplitCta";
import { GdPage, GuaranteeCard, SubHero, Ticks } from "@/components/gd/ui";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/location")({
  component: LocationPage,
  head: () => seo({
    title: "Houston Logo Design & Web Design Studio | Grand Designs",
    description: "Grand Designs is based in Houston, Texas, offering logo design, website design, digital marketing, and AI automation to local businesses and clients across the US.",
    path: "/location",
    breadcrumbs: [{ name: "Locations", path: "/location" }],
  }),
});

function LocationPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Locations" }]}
        eyebrow="Studio headquarters"
        title="Based in Houston. Working with brands worldwide."
        lede="Our team is headquartered in Houston, Texas, delivering brand identity, websites, digital marketing, and AI automation to growing businesses across the US and beyond."
        art={{ big: "HTX", small: "Houston, Texas" }}
        actions={<>
          <Link to="/contact" className="gd-btn gd-btn-cyan">Book a discovery call <span className="gd-arrow">→</span></Link>
          <Link to="/work" className="gd-btn gd-btn-ghost">See our work</Link>
        </>}
      />

      <GuaranteeCard items={[
        { title: "Houston, Texas", desc: "Headquarters & global desks" },
        { title: "Under 24 hours", desc: "Guaranteed response time" },
        { title: "Mon–Fri", desc: "8:00 AM – 7:00 PM CST" },
        { title: "Worldwide", desc: "Remote projects in any time zone" },
      ]} />

      <section className="gd-section gd-after-overlap">
        <div className="gd-wrap gd-feat">
          <div className="gd-feat-body">
            <span className="gd-eyebrow">Located in Houston, Texas</span>
            <h2>One team, wherever your business is.</h2>
            <p>Our headquarters is in Houston, and most projects run remotely with video calls, shared previews, and a direct line to your project lead. Local Houston clients are welcome to meet in person.</p>
            <Ticks items={["Brand identity & logo design", "Website design & development", "Digital marketing & SEO", "AI automation & workflows"]} />
            <Link to="/contact" className="gd-btn gd-btn-navy">Schedule a discovery call <span className="gd-arrow">→</span></Link>
          </div>
          <div className="gd-map gd-cut-lg">
            <iframe
              title="Map of Houston, Texas"
              src="https://maps.google.com/maps?q=Houston%20TX&t=&z=12&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <SplitCta source="Location page" />
    </GdPage>
  );
}
