import { createFileRoute } from "@tanstack/react-router";
import LeadForm from "@/components/gd/LeadForm";
import { GdPage, SubHero } from "@/components/gd/ui";
import { seo } from "@/components/gd/seo";

type ContactSearch = { package?: string };

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  validateSearch: (search: Record<string, unknown>): ContactSearch => ({
    package: typeof search.package === "string" && search.package ? search.package.slice(0, 80) : undefined,
  }),
  head: () => seo({
    title: "Contact Grand Designs | Get a Free Quote for Your Logo or Website",
    description: "Tell us about your logo, website, marketing, or AI automation project. We reply within one business day with a plan and a fixed-price quote.",
    path: "/contact",
    breadcrumbs: [{ name: "Contact", path: "/contact" }],
  }),
});

const STEPS = [
  { title: "We review your brief", desc: "A senior designer reads it the same day." },
  { title: "20-minute strategy call", desc: "We ask questions and share first ideas." },
  { title: "Fixed-price proposal", desc: "A clear plan, timeline, and price within 48 hours." },
];

function ContactPage() {
  const { package: pkg } = Route.useSearch();
  return (
    <GdPage band={false}>
      <SubHero
        short
        crumbs={[{ label: "Contact" }]}
        eyebrow="Start a project"
        title="Tell us what you're building."
        lede="We reply within one business day with a plan and a fixed price."
      />

      <section className="gd-contact-sec">
        <div className="gd-wrap gd-contact-grid">
          <div className="gd-shadow">
            <div className="gd-cform gd-cut-lg">
              <LeadForm variant="full" source="Contact page" defaultPackage={pkg} />
            </div>
          </div>

          <aside className="gd-next">
            <h2>What happens next</h2>
            <ol className="gd-steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="gd-node">{i + 1}</span>
                  <div><strong>{s.title}</strong><p>{s.desc}</p></div>
                </li>
              ))}
            </ol>
            <dl className="gd-info">
              <div><dt>Studio</dt><dd>Houston HQ &amp; global desks</dd></div>
              <div><dt>Hours</dt><dd>Monday to Friday</dd></div>
              <div><dt>Response time</dt><dd>Within one business day</dd></div>
            </dl>
          </aside>
        </div>
      </section>
    </GdPage>
  );
}
