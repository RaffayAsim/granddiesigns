import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/gd/ServicePage";
import { LeadsChartPanel } from "@/components/gd/Panels";
import { Ticks } from "@/components/gd/ui";
import { faqLd, seo, serviceLd } from "@/components/gd/seo";

const DESCRIPTION = "Digital marketing agency for small businesses: SEO, local SEO, Google Ads, and Meta (Facebook & Instagram) Ads with live reporting on leads and ROI. No long-term contracts.";

const FAQS = [
  { q: "What digital marketing services do you offer?", a: "SEO and local SEO, Google Search and Performance Max ads, Meta (Facebook and Instagram) ads, landing page and conversion rate optimisation, and analytics and tracking setup." },
  { q: "How much should I spend on Google Ads or Meta Ads?", a: "It depends on your market and goals. On a free strategy call we recommend a starting ad budget and show the results you can realistically expect from it." },
  { q: "How long does SEO take to work?", a: "Paid ads can bring leads within the first weeks. SEO builds over 2 to 6 months, and many clients reach page 1 for key local terms within about 60 days." },
  { q: "Am I locked into a long-term contract?", a: "No. There are no long-term lock-ins. We keep clients by delivering results." },
  { q: "How do you report marketing results?", a: "You get a live dashboard plus a weekly summary showing leads, cost per lead, and return on ad spend, with clear next steps." },
];

export const Route = createFileRoute("/marketing")({
  component: MarketingPage,
  head: () => seo({
    title: "Digital Marketing Agency: SEO, Google Ads & Meta Ads | Grand Designs",
    description: DESCRIPTION,
    path: "/marketing",
    breadcrumbs: [{ name: "Services", path: "/services" }, { name: "Digital Marketing", path: "/marketing" }],
    jsonLd: [serviceLd("Digital Marketing and SEO", DESCRIPTION, "/marketing"), faqLd(FAQS)],
  }),
});

function Showcase() {
  return (
    <section className="gd-section gd-tint">
      <div className="gd-wrap">
        <article className="gd-feat">
          <div className="gd-feat-media gd-cut-lg gd-panel"><LeadsChartPanel /></div>
          <div className="gd-feat-body">
            <span className="gd-eyebrow">Reporting</span>
            <h2>See exactly what your ad budget earns.</h2>
            <p>Every campaign comes with a live dashboard tracking leads, cost per lead, and return on ad spend, so you always know which channels are working.</p>
            <Ticks items={["Live conversion tracking", "Cost per lead by channel", "Weekly ROI summaries", "Clear next-step recommendations"]} />
          </div>
        </article>
      </div>
    </section>
  );
}

function MarketingPage() {
  return (
    <ServicePage
      crumb="Digital Marketing"
      eyebrow="Digital marketing & SEO"
      title="Digital marketing that shows up as revenue, not just clicks."
      lede="SEO, Google Ads, and Meta Ads campaigns for small businesses, built around one goal: more qualified leads at a lower cost per lead."
      art={{ big: "$12M+", small: "ad spend managed" }}
      primaryCta="Get a marketing plan"
      guarantees={[
        { title: "$12M+ managed spend", desc: "Proven in competitive niches" },
        { title: "Real-time dashboards", desc: "Transparent conversion tracking" },
        { title: "No long-term lock-ins", desc: "Results keep you with us" },
        { title: "Google & Meta certified", desc: "Direct platform support" },
      ]}
      deliverablesHead={{ eyebrow: "What we run", title: "SEO, paid ads, and CRO.", accent: "One growth plan.", text: "We pick the channel mix that fits your market and budget, then optimise it every week." }}
      deliverables={[
        { icon: "marketing", title: "Google Ads & Performance Max", desc: "Reach customers at the moment they search for what you sell.", items: ["Keyword and negative keyword strategy", "High-converting ad copy", "Smart bidding"] },
        { icon: "link", title: "Meta Ads (Facebook & Instagram)", desc: "Campaigns that build awareness and drive sales.", items: ["Scroll-stopping video creative", "Lookalike audiences", "Full-funnel retargeting"] },
        { icon: "chart", title: "SEO & conversion optimisation", desc: "Rank on Google and convert more of the traffic you already get.", items: ["Technical and local SEO", "Content and authority backlinks", "A/B testing and heatmaps"] },
      ]}
      showcase={<Showcase />}
      process={[
        { when: "Week 1", title: "Audit & strategy", desc: "Ad account, SEO, and tracking audit, then a channel plan and budget." },
        { when: "Week 2", title: "Setup & creative", desc: "Conversion tracking, landing pages, ad copy, and creative variants." },
        { when: "Weeks 3–6", title: "Launch & learn", desc: "Campaigns go live and we test audiences, offers, and creative." },
        { when: "Ongoing", title: "Optimise & scale", desc: "Weekly optimisation and reporting, scaling what works." },
      ]}
      faqs={FAQS}
    />
  );
}
