import { createFileRoute } from "@tanstack/react-router";
import SplitCta from "@/components/gd/SplitCta";
import { GdPage, SecHead, SubHero, Timeline } from "@/components/gd/ui";
import { seo } from "@/components/gd/seo";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => seo({
    title: "Our Branding & Web Design Process: Brief to Launch | Grand Designs",
    description: "Discovery, design, development, and launch: how Grand Designs delivers logos, websites, and automation in four clear phases with a demo at every milestone.",
    path: "/process",
    breadcrumbs: [{ name: "Our process", path: "/process" }],
  }),
});

function ProcessPage() {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Our process" }]}
        eyebrow="How we work"
        title="Four phases from brief to launch."
        lede="A clear plan, weekly demos, and no surprises. Here's what working with us looks like."
        art={{ big: "12 wks", small: "full brand + site" }}
      />
      <section className="gd-section">
        <div className="gd-wrap">
          <SecHead eyebrow="The phases" title="What happens," accent="and when." text="Timelines are for a full brand and website project. Logo-only or website-only projects move faster." />
          <Timeline />
        </div>
      </section>
      <SplitCta source="Process page" />
    </GdPage>
  );
}
