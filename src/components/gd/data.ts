/* Shared content for the redesigned Grand Designs site. */
import webProperty from "@/assets/gd/web-property.jpg";
import webCleaners from "@/assets/gd/web-cleaners.jpg";
import webLawns from "@/assets/gd/web-lawns.jpg";
import webGrooming from "@/assets/gd/web-grooming.jpg";
import webMechanic from "@/assets/gd/web-mechanic.jpg";
import webCharles from "@/assets/gd/web-charles.jpg";
import webGresh from "@/assets/gd/web-gresh.jpg";
import webRichard from "@/assets/gd/web-richard.jpg";
import webTicketing from "@/assets/gd/web-ticketing.jpg";
import logoBrightNest from "@/assets/gd/logo-brightnest.jpg";
import logoHearth from "@/assets/gd/logo-hearth.jpg";
import logoOlive from "@/assets/gd/logo-olive.jpg";
import logoBrightNestCleaning from "@/assets/gd/logo-brightnest-cleaning.jpg";
import logoPurePath from "@/assets/gd/logo-purepath.jpg";
import logoRidgeCraft from "@/assets/gd/logo-ridgecraft.jpg";
import logoSummit from "@/assets/gd/logo-summit.jpg";
import logoLedger from "@/assets/gd/logo-ledger.jpg";
import logoClarity from "@/assets/gd/logo-clarity.jpg";

export type WorkType = "logo" | "website";
export interface WorkItem {
  title: string;
  category: string;
  type: WorkType;
  image: string;
}

export const WORK: WorkItem[] = [
  { title: "Houston Property Mgmt", category: "Real estate website", type: "website", image: webProperty },
  { title: "BrightNest", category: "Cleaning business", type: "logo", image: logoBrightNest },
  { title: "Huntington Cleaners", category: "Commercial cleaning website", type: "website", image: webCleaners },
  { title: "RidgeCraft Roofing", category: "Roofing business", type: "logo", image: logoRidgeCraft },
  { title: "Just Right Lawns", category: "Lawn care website", type: "website", image: webLawns },
  { title: "Ledger Lane", category: "Finance & accounting", type: "logo", image: logoLedger },
  { title: "Lilly's Mobile Grooming", category: "Pet services website", type: "website", image: webGrooming },
  { title: "Hearth & Hand", category: "Restaurant", type: "logo", image: logoHearth },
  { title: "Mobile Mechanic Houston", category: "Auto repair website", type: "website", image: webMechanic },
  { title: "Summit Shield", category: "Roofing & construction", type: "logo", image: logoSummit },
  { title: "Charles Ray Ford Sr.", category: "Executive author website", type: "website", image: webCharles },
  { title: "Clarity CFO", category: "Finance advisory", type: "logo", image: logoClarity },
  { title: "QHQ Ticketing Portal", category: "Event platform website", type: "website", image: webTicketing },
  { title: "PurePath Cleaning Co.", category: "Cleaning business", type: "logo", image: logoPurePath },
  { title: "Gresh Harbuck", category: "Author website", type: "website", image: webGresh },
  { title: "Olive Branch Kitchen", category: "Restaurant", type: "logo", image: logoOlive },
  { title: "Richard Morrell", category: "Author website", type: "website", image: webRichard },
  { title: "BrightNest Cleaning", category: "Cleaning business", type: "logo", image: logoBrightNestCleaning },
];

/** The 12 projects shown on the home page ring. */
export const RING_WORK = WORK.slice(0, 12);
export const LOGOS = WORK.filter((w) => w.type === "logo");
export const WEBSITES = WORK.filter((w) => w.type === "website");

export type ServiceKey = "logo" | "web" | "marketing" | "ai";
export type ServiceRoute = "/logo-design" | "/website-design" | "/marketing" | "/ai-automation";
export const SERVICES: { key: ServiceKey; title: string; sub: string; desc: string; to: ServiceRoute }[] = [
  { key: "logo", title: "Logo Design", sub: "Brand identity & systems", desc: "Custom logo design and complete brand identity packages: vector files, colour palettes, typography, and brand guidelines.", to: "/logo-design" },
  { key: "web", title: "Website Design & Dev", sub: "Websites & online stores", desc: "Custom, mobile-first website design and development, landing pages, and e-commerce stores built to rank and convert.", to: "/website-design" },
  { key: "marketing", title: "Digital Marketing", sub: "SEO, Google & Meta ads", desc: "SEO, Google Ads, and Meta Ads campaigns that bring in qualified leads, with reporting tied to real revenue.", to: "/marketing" },
  { key: "ai", title: "AI Automation", sub: "Chatbots & workflows", desc: "AI chatbots, voice agents, and CRM automation that answer leads 24/7, book calls, and cut hours of manual work.", to: "/ai-automation" },
];

export const STATS = [
  { num: "10", suf: "+", label: "Years of excellence" },
  { num: "500", suf: "+", label: "Brands & sites launched" },
  { num: "99", suf: "%", label: "Client satisfaction rate" },
  { num: "24", suf: "/7", label: "Dedicated support" },
];

export const PROCESS = [
  { when: "Weeks 1–2", title: "Discovery & strategy", desc: "Positioning workshop, competitor review, and wireframes you sign off." },
  { when: "Weeks 3–5", title: "Brand & design", desc: "Logo suite, design system, and clickable prototypes reviewed weekly." },
  { when: "Weeks 6–9", title: "Build & integrate", desc: "Clean code, CMS setup, AI agents, and integrations with your tools." },
  { when: "Weeks 10–12", title: "Test & launch", desc: "Cross-browser QA, speed and SEO checks, then a smooth go-live." },
];

export interface Review { initials: string; name: string; role: string; quote: string }
export const FEATURED_REVIEW: Review & { metric: string; metricLabel: string } = {
  initials: "SJ", name: "Sarah Jenkins", role: "CEO, PropTech Realty",
  quote: "Our new website launched in under 3 weeks. Conversion rates increased by 140% in month one, and the mobile performance is blazing fast.",
  metric: "+140%", metricLabel: "Website conversion rate in the first month after launch.",
};
export const REVIEWS: Review[] = [
  { initials: "DC", name: "David Chen", role: "Founder, FinTech SaaS", quote: "The visual identity they built completely changed how investors perceive our company." },
  { initials: "MV", name: "Marcus Vance", role: "Director of Growth", quote: "Targeted Google and Meta ads scaled our qualified leads with a 4.2x return on ad spend." },
  { initials: "ER", name: "Elena Rostova", role: "COO, Logistics Network", quote: "The AI workflows connected to our CRM removed 20+ hours of manual data entry every week." },
];

export const HOME_FAQS = [
  { q: "How much does a custom logo design cost?", a: "Our logo design packages start at $99 for 2 concepts, $249 for the Startup Logo Pack with 5 concepts and unlimited revisions, and $499 for a full brand identity with guidelines. Every package is a one-time fee with full ownership." },
  { q: "How much does a website cost?", a: "Website packages start at $299 for a 1–3 page site, $699 for a 5–8 page professional website, and $1,499 for a fully custom design. E-commerce stores start at $799. There are no monthly or hidden fees." },
  { q: "How long does it take to design and build a website?", a: "Most small business websites and landing pages launch in 2 to 4 weeks. Larger sites, online stores, and web apps take 4 to 8 weeks, with preview links at every milestone." },
  { q: "What's included with a logo design package?", a: "Vector source files (.AI, .SVG, .EPS), web and print formats (PNG, JPG, WebP), monochrome versions, colour palettes in HEX, RGB and CMYK, typography pairings, and, in the Professional package, a brand guidelines handbook." },
  { q: "Do you offer SEO and digital marketing?", a: "Yes. We run technical SEO, local SEO, Google Ads, and Meta Ads campaigns, with live dashboards showing leads, cost per lead, and return on ad spend." },
  { q: "How can AI automation help a small business?", a: "AI chatbots and automations answer website inquiries 24/7, qualify leads, book appointments into your calendar, and update your CRM, so your team spends less time on repetitive work." },
];

export type PkgCategory = "logo" | "website" | "ecommerce";
export interface Pkg { name: string; sub: string; price: string; was: string; popular?: boolean; features: string[] }
export const PACKAGES: Record<PkgCategory, Pkg[]> = {
  logo: [
    { name: "Basic Logo", sub: "2 concepts, fast delivery.", price: "$99", was: "$199", features: ["2 logo concepts", "2 revisions", "PNG + JPEG files", "48-hour delivery", "Full ownership rights"] },
    { name: "Startup Logo Pack", sub: "5 concepts, full files.", price: "$249", was: "$499", popular: true, features: ["5 logo concepts", "Unlimited revisions", "AI, PSD & vector master files", "Stationery mockup preview", "Social media profile exports", "100% money-back guarantee"] },
    { name: "Professional Brand", sub: "Brand guide + master files.", price: "$499", was: "$899", features: ["10+ logo concepts", "Full brand guidelines", "All vector & raster files", "Dedicated senior designer", "Colour & type hierarchy", "Usage do's and don'ts"] },
  ],
  website: [
    { name: "Startup Website", sub: "A fast, credible site for new businesses.", price: "$299", was: "$400", features: ["1 to 3 page website", "2 stock images", "Contact forms", "5 revisions", "Lifetime technical support", "Complete source files"] },
    { name: "Professional Website", sub: "A complete site built to win enquiries.", price: "$699", was: "$1,000", popular: true, features: ["5 to 8 page website", "5 stock images", "Contact forms", "10 revisions", "Dedicated project manager", "Lifetime technical support"] },
    { name: "Professional Web Design", sub: "Custom design and advanced features.", price: "$1,499", was: "$2,999", features: ["Custom UX/UI design in Figma", "Unlimited pages & CMS", "E-commerce / multilingual", "95+ performance score", "Third-party API integrations", "1 year premium hosting"] },
  ],
  ecommerce: [
    { name: "Elite Website", sub: "Multi-page site with store capability.", price: "$459", was: "$1,600", features: ["10 to 15 page website", "Custom lead forms", "10 revisions", "Dedicated project manager", "100% mobile responsive", "Complete source files"] },
    { name: "Startup E-Store", sub: "Up to 100 products, SEO ready.", price: "$799", was: "$1,598", popular: true, features: ["Up to 100 products", "Live search & filters", "Coupons & discount codes", "Stripe, PayPal & Apple Pay", "Analytics & pixel setup", "Inventory dashboard"] },
    { name: "Professional E-Store", sub: "Large catalogue and automation.", price: "$1,399", was: "$2,798", features: ["500+ product catalogue", "Cart & inventory sync", "Product reviews & ratings", "Abandoned-cart emails", "Priority VIP support", "Wholesale pricing rules"] },
  ],
};

export const WEB3FORMS_KEY = "a02c3a24-0150-4b1a-b0be-b2bdd36576fc";
