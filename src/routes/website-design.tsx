import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/gd/ServicePage";
import { WEBSITES } from "@/components/gd/data";

export const Route = createFileRoute("/website-design")({
  component: WebsiteDesignPage,
  head: () => ({
    meta: [
      { title: "Custom Website Design & Development | Grand Designs" },
      { name: "description", content: "Fast, mobile-first websites, landing pages and e-commerce stores designed to turn visitors into customers. You own 100% of the code." },
    ],
  }),
});

function WebsiteDesignPage() {
  return (
    <ServicePage
      crumb="Website Design"
      eyebrow="Website design & development"
      title="A website that turns visitors into customers."
      lede="Custom-designed, mobile-first websites and online stores that load fast, rank well, and are easy for your team to update."
      art={{ big: "2–4 wks", small: "typical launch" }}
      primaryCta="Start my website"
      guarantees={[
        { title: "99+ PageSpeed score", desc: "Optimised Core Web Vitals" },
        { title: "100% mobile responsive", desc: "Sharp on every screen size" },
        { title: "Built to convert", desc: "Clear calls to action, fast forms" },
        { title: "Full code ownership", desc: "You own 100% of the source" },
      ]}
      deliverablesHead={{ eyebrow: "What you get", title: "Designed, built, and", accent: "ready to grow.", text: "From the first wireframe to launch day, we handle design, development, hosting setup, and handover." }}
      deliverables={[
        { icon: "web", title: "Custom design", items: ["Wireframes and designs you approve", "Brand-matched layouts", "Up to 15+ pages"] },
        { icon: "rocket", title: "Build & launch", items: ["Fast, responsive build", "Contact and lead forms", "Hosting and deployment"] },
        { icon: "chart", title: "Ready to grow", items: ["SEO-ready structure", "Analytics setup", "Easy content editing"] },
      ]}
      gallery={{ items: WEBSITES.slice(0, 6), web: true, title: "Websites for", accent: "real businesses.", text: "Property managers, cleaners, landscapers, mechanics, and authors." }}
      packages="website"
      faqs={[
        { q: "How long does a website take?", a: "Most marketing websites launch in 2 to 4 weeks. Larger sites and web apps take 4 to 8 weeks, with previews at every milestone." },
        { q: "Can I update the site myself?", a: "Yes. We set up an easy content editor so your team can change text, images, and pages without touching code." },
        { q: "Do you build online stores?", a: "Yes. Our e-commerce packages include product catalogues, payments with Stripe, PayPal and Apple Pay, coupons, and inventory tracking." },
        { q: "Who owns the website?", a: "You do. Every package includes complete source files and 100% ownership, with no monthly or hidden fees." },
      ]}
    />
  );
}
