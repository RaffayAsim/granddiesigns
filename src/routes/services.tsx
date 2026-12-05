import { createFileRoute, Link } from "@tanstack/react-router";
import { LOGOS, WEBSITES } from "@/components/gd/data";
import { GdPage, SecHead, SubHero, Ticks, Timeline } from "@/components/gd/ui";
import { ChatPanel, LeadsChartPanel } from "@/components/gd/Panels";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => seo({
    title: "Branding, Website Design, Digital Marketing & AI Automation Services | Grand Designs",
    description: "Explore our services: custom logo design and brand identity, website design and development, SEO and paid ads, and AI automation. One team, fixed prices, full ownership.",
    path: "/services",
    breadcrumbs: [{ name: "Services", path: "/services" }],
  }),
});

const ridgecraft = LOGOS.find((l) => l.title === "RidgeCraft Roofing") ?? LOGOS[0];
const property = WEBSITES[0];

function ServicesPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Our services"
        title="Everything your brand needs to grow online."
        lede="Logo design, website design and development, digital marketing, and AI automation from one team. Start with one service, or let us handle the whole journey from logo to launch."
        art={{ big: "4", small: "core services" }}
      />

      <section className="gd-section">
        <div className="gd-wrap gd-feats">
          <article className="gd-feat">
            <div className="gd-feat-media gd-cut-lg logo"><img src={ridgecraft.image} alt={`${ridgecraft.title} logo designed by Grand Designs`} /></div>
            <div className="gd-feat-body">
              <span className="gd-eyebrow">Brand identity</span>
              <h2>Logo Design</h2>
              <p>Distinctive logo marks, colour and type systems, and complete brand identity packages that make a new business look established.</p>
              <Ticks items={["Custom vector logo marks", "Colour & typography systems", "Brand guidelines handbook", "Full copyright transfer"]} />
              <Link to="/logo-design" className="gd-btn gd-btn-navy">Explore logo design <span className="gd-arrow">→</span></Link>
            </div>
          </article>

          <article className="gd-feat flip">
            <div className="gd-feat-media gd-cut-lg"><img src={property.image} alt={`${property.title} website`} /></div>
            <div className="gd-feat-body">
              <span className="gd-eyebrow">Web design &amp; development</span>
              <h2>Website Design &amp; Dev</h2>
              <p>Mobile-first websites and landing pages built for speed, easy to update, and designed to turn visitors into enquiries.</p>
              <Ticks items={["Responsive UI/UX design", "95+ performance scores", "Easy content management", "E-commerce ready"]} />
              <Link to="/website-design" className="gd-btn gd-btn-navy">Explore web design <span className="gd-arrow">→</span></Link>
            </div>
          </article>

          <article className="gd-feat">
            <div className="gd-feat-media gd-cut-lg gd-panel"><LeadsChartPanel /></div>
            <div className="gd-feat-body">
              <span className="gd-eyebrow">Growth</span>
              <h2>Digital Marketing</h2>
              <p>SEO and paid campaigns on Google and Meta, with dashboards that show leads and revenue, not just clicks.</p>
              <Ticks items={["Technical SEO audits", "Google & Meta ads", "Conversion tracking", "Weekly ROI reports"]} />
              <Link to="/marketing" className="gd-btn gd-btn-navy">Explore marketing <span className="gd-arrow">→</span></Link>
            </div>
          </article>

          <article className="gd-feat flip">
            <div className="gd-feat-media gd-cut-lg gd-panel"><ChatPanel /></div>
            <div className="gd-feat-body">
              <span className="gd-eyebrow">Automation</span>
              <h2>AI Automation</h2>
              <p>AI assistants and CRM workflows that answer enquiries in seconds, qualify leads, and book calls while your team sleeps.</p>
              <Ticks items={["Custom AI agents & chatbots", "CRM & pipeline automation", "Automated onboarding", "24/7 lead response"]} />
              <Link to="/ai-automation" className="gd-btn gd-btn-navy">Explore AI automation <span className="gd-arrow">→</span></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="gd-section gd-tint" id="process">
        <div className="gd-wrap">
          <SecHead
            eyebrow="How we work"
            title="Four phases from"
            accent="brief to launch."
            text="Every project follows the same process, with a demo at each milestone so you always know where things stand."
          />
          <Timeline />
        </div>
      </section>
    </GdPage>
  );
}
