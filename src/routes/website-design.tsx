import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/gd/ServicePage";
import { PACKAGES, WEBSITES } from "@/components/gd/data";
import { faqLd, seo, serviceLd } from "@/components/gd/seo";

const DESCRIPTION = "Custom website design and development for small businesses: fast, mobile-friendly, SEO-ready websites and e-commerce stores from $299. You own 100% of the code.";

const FAQS = [
  { q: "How much does a small business website cost?", a: "Website packages start at $299 for a 1–3 page site, $699 for a 5–8 page professional website with a dedicated project manager, and $1,499 for a fully custom design with CMS. Online stores start at $799. All prices are one-time." },
  { q: "How long does it take to build a website?", a: "Most small business websites launch in 2 to 4 weeks. Larger websites, e-commerce stores, and web apps take 4 to 8 weeks, with preview links at every milestone." },
  { q: "Will my website be mobile-friendly and SEO-ready?", a: "Yes. Every site is fully responsive, built for fast load times and strong Core Web Vitals, and set up with clean page structure, meta tags, and a sitemap so search engines can index it." },
  { q: "Can I update my website myself?", a: "Yes. We set up an easy content editor so your team can change text, images, and pages without touching code." },
  { q: "Do you build e-commerce websites?", a: "Yes. Our e-commerce packages include product catalogues, Stripe, PayPal and Apple Pay checkout, discount codes, and inventory tracking." },
  { q: "Who owns the website and code?", a: "You do. Every package includes complete source files and 100% ownership, with no monthly or hidden fees from us." },
];

export const Route = createFileRoute("/website-design")({
  component: WebsiteDesignPage,
  head: () => seo({
    title: "Custom Website Design & Development Services | From $299 | Grand Designs",
    description: DESCRIPTION,
    path: "/website-design",
    breadcrumbs: [{ name: "Services", path: "/services" }, { name: "Website Design", path: "/website-design" }],
    jsonLd: [serviceLd("Website Design and Development", DESCRIPTION, "/website-design", [...PACKAGES.website, ...PACKAGES.ecommerce].map((p) => ({ name: p.name, price: p.price }))), faqLd(FAQS)],
  }),
});

function WebsiteDesignPage() {
  return (
    <ServicePage
      crumb="Website Design"
      eyebrow="Website design & development"
      title="Website design that turns visitors into customers."
      lede="Custom, mobile-first websites, landing pages, and e-commerce stores for small businesses. They load fast, rank well on Google, and are easy for your team to update."
      art={{ big: "2–4 wks", small: "typical website launch" }}
      primaryCta="Start my website"
      guarantees={[
        { title: "99+ PageSpeed score", desc: "Optimised Core Web Vitals" },
        { title: "100% mobile responsive", desc: "Sharp on every screen size" },
        { title: "SEO-ready build", desc: "Clean structure, meta & sitemap" },
        { title: "Full code ownership", desc: "You own 100% of the source" },
      ]}
      deliverablesHead={{ eyebrow: "What's included", title: "Designed, built, and", accent: "ready to grow.", text: "From the first wireframe to launch day, we handle web design, development, hosting setup, and handover." }}
      deliverables={[
        { icon: "web", title: "Custom web design", items: ["Wireframes and designs you approve", "Brand-matched layouts", "Up to 15+ pages"] },
        { icon: "rocket", title: "Development & launch", items: ["Fast, responsive build", "Contact and lead capture forms", "Hosting setup and deployment"] },
        { icon: "chart", title: "Built to grow", items: ["On-page SEO and sitemap", "Google Analytics setup", "Easy content editing"] },
      ]}
      gallery={{ items: WEBSITES.slice(0, 6), web: true, title: "Website design examples for", accent: "real businesses.", text: "Property managers, commercial cleaners, landscapers, mechanics, pet groomers, and authors." }}
      packages="website"
      faqs={FAQS}
    />
  );
}
