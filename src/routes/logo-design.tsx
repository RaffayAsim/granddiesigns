import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/gd/ServicePage";
import { LOGOS, PACKAGES } from "@/components/gd/data";
import { faqLd, seo, serviceLd } from "@/components/gd/seo";

const DESCRIPTION = "Custom logo design and brand identity services from $99. Vector files, unlimited revisions, full copyright transfer, and first concepts in 48–72 hours.";

const FAQS = [
  { q: "How much does a custom logo design cost?", a: "Logo packages start at $99 (2 concepts), $249 for the Startup Logo Pack (5 concepts, unlimited revisions, full master files), and $499 for a Professional Brand package with brand guidelines. All prices are one-time with no monthly fees." },
  { q: "What files will I receive with my logo?", a: "Vector source files (.AI, .SVG, .EPS), web and print formats (PNG, JPG, WebP, PDF), full colour, mono and reversed versions, plus your brand colours in HEX, RGB and CMYK." },
  { q: "How many logo revisions do I get?", a: "The Basic package includes 2 revisions. The Startup and Professional packages include unlimited revisions until you're happy with your logo." },
  { q: "Do I own the copyright to my logo?", a: "Yes. Full copyright transfers to you on final delivery, so you can trademark your logo and use it anywhere: website, signage, vehicles, merchandise, and social media." },
  { q: "How long does logo design take?", a: "First logo concepts arrive within 48 to 72 hours. Most logo projects are finished within one to two weeks, depending on how quickly feedback comes back." },
  { q: "What's the difference between a logo and a brand identity?", a: "A logo is your mark. A brand identity is the full system around it: colour palette, typography, usage rules, and assets like business cards and social profiles, so your business looks consistent everywhere." },
];

export const Route = createFileRoute("/logo-design")({
  component: LogoDesignPage,
  head: () => seo({
    title: "Custom Logo Design Services & Brand Identity | From $99 | Grand Designs",
    description: DESCRIPTION,
    path: "/logo-design",
    breadcrumbs: [{ name: "Services", path: "/services" }, { name: "Logo Design", path: "/logo-design" }],
    jsonLd: [serviceLd("Logo Design", DESCRIPTION, "/logo-design", PACKAGES.logo.map((p) => ({ name: p.name, price: p.price }))), faqLd(FAQS)],
  }),
});

function LogoDesignPage() {
  return (
    <ServicePage
      crumb="Logo Design"
      eyebrow="Custom logo design & brand identity"
      title="Logo design that makes your business look established."
      lede="Professional, custom logo design and brand identity packages for small businesses and startups. Designed by senior designers, delivered as vector files, and yours to own outright."
      art={{ big: "48–72h", small: "first logo concepts" }}
      primaryCta="Start my logo"
      guarantees={[
        { title: "100% vector ownership", desc: "AI, EPS, SVG, PNG & PDF files" },
        { title: "Unlimited revisions", desc: "On Startup & Professional packages" },
        { title: "Full copyright transfer", desc: "Trademark-ready rights" },
        { title: "48–72h delivery", desc: "First concepts, fast" },
      ]}
      deliverablesHead={{ eyebrow: "What's included", title: "More than a logo.", accent: "A complete brand identity.", text: "Every logo design package ships with the files and guidelines your printer, web developer, and sign maker will ask for." }}
      deliverables={[
        { icon: "cube", title: "Master vector logo system", items: ["Primary, secondary & icon marks", "Full colour, mono & reversed", "Print and web formats"] },
        { icon: "doc", title: "Brand style guide", items: ["Colour palette in HEX, RGB, CMYK", "Typography pairings", "Logo usage do's and don'ts"] },
        { icon: "stack", title: "Stationery & social kit", items: ["Business card & letterhead design", "Email signature", "Social media profile images"] },
      ]}
      gallery={{ items: LOGOS.slice(0, 6), title: "Logo design examples for", accent: "real businesses.", text: "Recent logos for cleaning companies, roofers, accountants, restaurants, and financial advisors. Hover to tilt." }}
      packages="logo"
      faqs={FAQS}
    />
  );
}
