import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Hero3D from "@/components/gd/Hero3D";
import PortfolioRing from "@/components/gd/PortfolioRing";
import SplitCta from "@/components/gd/SplitCta";
import { HOME_FAQS } from "@/components/gd/data";
import { Faq, FeaturedQuote, GdPage, ReviewRow, SecHead, ServiceRows, StatsCard } from "@/components/gd/ui";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Grand Designs — Logo Design, Web Dev, Marketing & AI Automation" },
      { name: "description", content: "Grand Designs is an end-to-end digital studio: custom logo design, high-converting website development, digital marketing, and intelligent AI automation." },
      { property: "og:title", content: "Grand Designs — Logo Design, Web Dev, Marketing & AI Automation" },
      { property: "og:description", content: "Grand Designs — Custom logo design, website development, digital marketing campaigns, and AI workflow automation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const ROTATING = ["iconic brands.", "high-converting websites.", "growth campaigns.", "smart automation."];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % ROTATING.length), 2600);
    return () => clearInterval(t);
  }, []);
  return <span className="gd-rot">{ROTATING[i]}</span>;
}

function Index() {
  return (
    <GdPage>
      {/* 1. HERO */}
      <section className="gd-navband gd-hero">
        <div className="gd-wrap gd-hero-grid">
          <div>
            <span className="gd-eyebrow">Digital &amp; creative studio</span>
            <h1>Transform your vision into <RotatingWord /></h1>
            <p className="gd-lede">Logo design, website design and development, digital marketing, and AI automation, built to help your business grow.</p>
            <div className="gd-actions">
              <Link to="/contact" className="gd-btn gd-btn-cyan">Get a free quote <span className="gd-arrow">→</span></Link>
              <Link to="/work" className="gd-btn gd-btn-ghost">See our work</Link>
            </div>
            <div className="gd-proof">
              <span><strong>500+</strong> brands &amp; sites launched</span>
              <span><strong>99%</strong> client satisfaction</span>
            </div>
          </div>
          <Hero3D />
        </div>
      </section>

      {/* 2. STATS */}
      <StatsCard />

      {/* 3. SERVICES */}
      <section className="gd-section gd-after-overlap" id="services">
        <div className="gd-wrap">
          <SecHead
            eyebrow="What we do"
            title="Four services."
            accent="One studio behind your growth."
            text="From the first sketch of your logo to the automation that answers leads at 2am, one team handles all of it."
          />
          <ServiceRows />
          <div className="gd-foot-row">
            <span>Need something custom? We scope every project individually.</span>
            <Link to="/services" className="gd-link">View all services</Link>
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK */}
      <section className="gd-section gd-work-bg" id="work">
        <div className="gd-wrap">
          <SecHead
            eyebrow="Selected work"
            title="Brands and websites built to"
            accent="stand out."
            text="Real projects for real businesses: roofers, cleaners, accountants, restaurants, and authors."
          />
          <PortfolioRing />
          <div className="gd-foot-row">
            <span>Drag the ring, click a project, or use the arrows.</span>
            <Link to="/work" className="gd-link">Explore full portfolio</Link>
          </div>
        </div>
      </section>

      {/* 5. STRATEGY CTA + FORM */}
      <SplitCta />

      {/* 6. TESTIMONIALS */}
      <section className="gd-section" id="reviews">
        <div className="gd-wrap">
          <SecHead
            eyebrow="Client reviews"
            title="Results our clients"
            accent="talk about."
            text="500+ launches across branding, web, marketing, and automation. Here is what a few of those clients said."
          />
          <FeaturedQuote />
          <ReviewRow />
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="gd-section gd-tint" id="faq">
        <div className="gd-wrap"><Faq faqs={HOME_FAQS} /></div>
      </section>
    </GdPage>
  );
}
