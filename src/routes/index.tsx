import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Hero3D from "@/components/gd/Hero3D";
import PortfolioRing from "@/components/gd/PortfolioRing";
import SplitCta from "@/components/gd/SplitCta";
import { HOME_FAQS } from "@/components/gd/data";
import { Faq, FeaturedQuote, GdPage, ReviewRow, Ribbons, SecHead, ServiceRows, StatsCard } from "@/components/gd/ui";
import { faqLd, seo, SITE_NAME, SITE_URL } from "@/components/gd/seo";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => seo({
    title: "Logo Design, Website Design & AI Automation Agency | Grand Designs",
    description: "Grand Designs is a creative studio for custom logo design, website design and development, SEO and digital marketing, and AI automation. Fixed prices from $99.",
    path: "/",
    jsonLd: [
      { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      faqLd(HOME_FAQS),
    ],
  }),
});

const ROTATING = ["iconic logo designs.", "high-converting websites.", "measurable growth.", "smart AI automation."];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % ROTATING.length), 2600);
    return () => clearInterval(t);
  }, []);
  return <span className="gd-rot" key={i}>{ROTATING[i]}</span>;
}

function Index() {
  return (
    <GdPage>
      {/* 1. HERO */}
      <section className="gd-navband gd-hero">
        <div className="gd-wrap gd-hero-grid">
          <div className="gd-hero-copy">
            <span className="gd-eyebrow">Logo design · Web design · Marketing · AI automation</span>
            <h1>Transform your vision into <RotatingWord /></h1>
            <p className="gd-lede">Grand Designs is a digital and creative studio. We design custom logos and brand identities, build fast websites and online stores, run SEO and ad campaigns, and set up AI automation that helps small businesses grow.</p>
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
            eyebrow="Our services"
            title="Branding, web design, marketing and AI."
            accent="One studio behind your growth."
            text="From the first sketch of your logo to the website, the ad campaign, and the AI assistant that answers leads at 2am, one team handles all of it."
          />
          <ServiceRows />
          <div className="gd-foot-row">
            <span>Need something custom? We scope every project individually.</span>
            <Link to="/services" className="gd-link">View all services</Link>
          </div>
        </div>
      </section>

      <Ribbons />

      {/* 4. SELECTED WORK */}
      <section className="gd-section gd-work-bg" id="work">
        <div className="gd-wrap">
          <SecHead
            eyebrow="Selected work"
            title="Logo and website design"
            accent="built to stand out."
            text="Real projects for real businesses: roofing companies, cleaning services, accountants, restaurants, property managers, and authors."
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
