import { createFileRoute } from "@tanstack/react-router";
import WorkMasonry from "@/components/gd/WorkMasonry";
import { FeaturedQuote, GdPage, ReviewRow, SubHero } from "@/components/gd/ui";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () => seo({
    title: "Portfolio: Logo Design & Website Design Examples | Grand Designs",
    description: "Browse logo design and website design examples for roofing companies, cleaning services, accountants, restaurants, property managers, and authors.",
    path: "/work",
    breadcrumbs: [{ name: "Work", path: "/work" }],
  }),
});

function WorkPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Work" }]}
        eyebrow="Portfolio"
        title="Logo and website design portfolio."
        lede="Brands and websites we've launched for roofers, cleaners, accountants, restaurants, property managers, and authors. Filter by type, then click any project for a closer look."
        art={{ big: "500+", small: "projects launched" }}
      />

      <section className="gd-section">
        <div className="gd-wrap"><WorkMasonry /></div>
      </section>

      <section className="gd-section gd-tint">
        <div className="gd-wrap">
          <FeaturedQuote
            review={{
              initials: "CM",
              name: "Carlos Mendoza",
              role: "Hospitality & Restaurant Group",
              quote: "The brand identity, signage design, and modern mobile menu turned our venue into a regional destination.",
              metric: "1 team",
              metricLabel: "Identity, signage, and mobile menu, all designed together.",
            }}
          />
          <ReviewRow />
        </div>
      </section>
    </GdPage>
  );
}
