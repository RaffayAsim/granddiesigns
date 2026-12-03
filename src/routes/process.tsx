import { createFileRoute } from "@tanstack/react-router";
import SplitCta from "@/components/gd/SplitCta";
import { GdPage, SecHead, SubHero, Timeline } from "@/components/gd/ui";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => ({
    meta: [
      { title: "Our Process — 4 Phases from Brief to Launch | Grand Designs" },
      { name: "description", content: "Discovery, design, build, and launch: how Grand Designs delivers brands, websites, and automation with a demo at every milestone." },
    ],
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
