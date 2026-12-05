import { createFileRoute, Link } from "@tanstack/react-router";
import { LOGOS } from "@/components/gd/data";
import { Gallery, GdPage, HexIcon, SecHead, StatsCard, SubHero, Ticks } from "@/components/gd/ui";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => seo({
    title: "About Grand Designs | Digital & Creative Studio for Growing Businesses",
    description: "Meet Grand Designs: brand designers, web developers, marketers, and automation specialists building logos, websites, campaigns, and AI systems for small businesses.",
    path: "/about",
    breadcrumbs: [{ name: "About", path: "/about" }],
  }),
});

const VALUES = [
  { icon: "logo" as const, tag: "Craft over commodity", title: "Vector-grade identity", desc: "Every logo is balanced, geometry-tested, and delivered with full commercial copyright." },
  { icon: "web" as const, tag: "Speed is revenue", title: "Modern, fast websites", desc: "Sub-second page loads, conversion-focused layouts, and reliable hosting." },
  { icon: "marketing" as const, tag: "Measurable results", title: "Growth you can track", desc: "We hold campaigns to revenue and cost per customer, not vanity impressions." },
  { icon: "ai" as const, tag: "Scale without overhead", title: "AI & workflow systems", desc: "Lead routing, 24/7 support assistants, and automated operations." },
];

function AboutPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "About" }]}
        eyebrow="Our story"
        title="A studio built for businesses that want to grow."
        lede="Grand Designs brings brand designers, web engineers, marketers, and automation specialists under one roof, so your logo, website, and growth all work together."
        art={{ big: "10+", small: "years of excellence" }}
        actions={<>
          <Link to="/contact" className="gd-btn gd-btn-cyan">Work with us <span className="gd-arrow">→</span></Link>
          <Link to="/work" className="gd-btn gd-btn-ghost">See our work</Link>
        </>}
      />
      <StatsCard />

      <section className="gd-section gd-after-overlap">
        <div className="gd-wrap">
          <SecHead eyebrow="What we believe" title="Four principles behind" accent="every project." text="Whether it's a $99 logo or a full brand, website, and automation build, every project gets the same standard of work." />
          <div className="gd-values">
            {VALUES.map((v) => (
              <div className="gd-dcard" key={v.title}>
                <HexIcon name={v.icon} />
                <span className="gd-eyebrow">{v.tag}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gd-section gd-tint">
        <div className="gd-wrap">
          <div className="gd-feat">
            <div className="gd-feat-body">
              <span className="gd-eyebrow">How we work with you</span>
              <h2>Clear terms, direct access.</h2>
              <p>No account-manager maze. You work with the people doing the work, on a fixed scope and a clear timeline.</p>
              <Ticks items={[
                "100% ownership of files and source code",
                "No hidden markups",
                "Transparent milestones",
                "Direct line to senior leads",
              ]} />
              <Link to="/process" className="gd-btn gd-btn-navy">See our process <span className="gd-arrow">→</span></Link>
            </div>
            <Gallery items={LOGOS.slice(0, 4)} />
          </div>
        </div>
      </section>
    </GdPage>
  );
}
