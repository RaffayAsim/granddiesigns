import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/gd/ServicePage";
import { ChatPanel } from "@/components/gd/Panels";
import { Ticks } from "@/components/gd/ui";
import { faqLd, seo, serviceLd } from "@/components/gd/seo";

const DESCRIPTION = "AI automation for small businesses: AI chatbots and voice agents that answer leads 24/7, book appointments, and sync with your CRM, plus Zapier and Make workflows.";

const FAQS = [
  { q: "What can AI automation do for a small business?", a: "Answer website, SMS, and social inquiries instantly, qualify and book leads, send follow-ups, update your CRM, and handle onboarding paperwork automatically." },
  { q: "What is an AI chatbot for a business website?", a: "An AI assistant trained on your services, prices, and FAQs. It answers visitor questions in plain language, captures their details, and books appointments into your calendar, 24/7." },
  { q: "Which tools and CRMs do you integrate with?", a: "HubSpot, GoHighLevel, Salesforce, Zapier, Make, Google Workspace, calendars, and custom databases. If it has an API, we can usually connect it." },
  { q: "Is my customer data safe?", a: "Yes. We build with privacy in mind, limit data access to what each workflow needs, and can keep sensitive data inside your own accounts." },
  { q: "How long does it take to set up AI automation?", a: "Most automation projects go live in about 14 days, starting with the workflow that saves you the most time." },
];

export const Route = createFileRoute("/ai-automation")({
  component: AiAutomationPage,
  head: () => seo({
    title: "AI Automation Agency: AI Chatbots, Voice Agents & CRM Workflows | Grand Designs",
    description: DESCRIPTION,
    path: "/ai-automation",
    breadcrumbs: [{ name: "Services", path: "/services" }, { name: "AI Automation", path: "/ai-automation" }],
    jsonLd: [serviceLd("AI Automation", DESCRIPTION, "/ai-automation"), faqLd(FAQS)],
  }),
});

function Showcase() {
  return (
    <section className="gd-section gd-tint">
      <div className="gd-wrap">
        <article className="gd-feat flip">
          <div className="gd-feat-media gd-cut-lg gd-panel"><ChatPanel /></div>
          <div className="gd-feat-body">
            <span className="gd-eyebrow">See it work</span>
            <h2>A lead answered and booked in under a minute.</h2>
            <p>Your AI chatbot is trained on your services, prices, and service area. It answers questions, qualifies the lead, books the appointment, and updates your CRM.</p>
            <Ticks items={["Website, SMS & social chat", "Books into your calendar", "Syncs with your CRM", "Hands off to a human when needed"]} />
          </div>
        </article>
      </div>
    </section>
  );
}

function AiAutomationPage() {
  return (
    <ServicePage
      crumb="AI Automation"
      eyebrow="AI automation & chatbots"
      title="AI automation that scales your business without extra hires."
      lede="AI chatbots, voice agents, and automated workflows that respond to every lead, keep your CRM up to date, and handle repetitive tasks around the clock."
      art={{ big: "24/7", small: "lead response" }}
      primaryCta="Plan my automation"
      guarantees={[
        { title: "24/7/365 lead response", desc: "Never miss an inquiry" },
        { title: "Private & secure", desc: "Your data stays protected" },
        { title: "99.9% pipeline uptime", desc: "Automatic retries & recovery" },
        { title: "14-day deployment", desc: "Production-ready sprints" },
      ]}
      deliverablesHead={{ eyebrow: "What we build", title: "Business automation that", accent: "pays for itself.", text: "We find the repetitive work slowing your team down and replace it with reliable AI and workflow automation." }}
      deliverables={[
        { icon: "ai", title: "AI chatbots & voice agents", desc: "Trained on your business to answer, qualify, and book.", items: ["Lead qualification", "Appointment booking", "Customer support answers"] },
        { icon: "link", title: "Workflow automation", desc: "Connect your tools so data moves on its own.", items: ["Zapier & Make automations", "Lead routing to sales reps", "Contracts and onboarding"] },
        { icon: "shield", title: "CRM automation", desc: "Keep your pipeline clean and every lead followed up.", items: ["HubSpot, GoHighLevel, Salesforce", "Lead scoring", "Automated follow-ups"] },
      ]}
      showcase={<Showcase />}
      process={[
        { when: "Days 1–3", title: "Process audit", desc: "We map your tools and repetitive tasks to find the biggest wins." },
        { when: "Days 4–8", title: "Build & prototype", desc: "Prompts, integrations, and a working prototype you can try." },
        { when: "Days 9–12", title: "Stress testing", desc: "Edge-case testing so every workflow is reliable before launch." },
        { when: "Days 13–14", title: "Launch & handover", desc: "Go-live with monitoring, documentation, and video walkthroughs." },
      ]}
      faqs={FAQS}
    />
  );
}
