import { createFileRoute } from "@tanstack/react-router";
import WorkMasonry from "@/components/gd/WorkMasonry";
import { FeaturedQuote, GdPage, ReviewRow, SubHero } from "@/components/gd/ui";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () => ({
    meta: [
      { title: "Our Work — Logo & Website Portfolio | Grand Designs" },
      { name: "description", content: "Logos and websites we've designed for roofers, cleaners, accountants, restaurants, property managers, and authors." },
    ],
  }),
});

function WorkPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Work" }]}
        eyebrow="Portfolio"
        title="Brands and websites we've launched."
        lede="Roofers, cleaners, accountants, restaurants, and authors. Filter by type, then click any project for a closer look."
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
