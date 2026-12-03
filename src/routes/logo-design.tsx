import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/gd/ServicePage";
import { LOGOS } from "@/components/gd/data";

export const Route = createFileRoute("/logo-design")({
  component: LogoDesignPage,
  head: () => ({
    meta: [
      { title: "Custom Logo Design & Brand Identity | Grand Designs" },
      { name: "description", content: "Custom vector logos and brand identity systems with unlimited revisions, full copyright transfer, and first concepts in 48–72 hours." },
    ],
  }),
});

function LogoDesignPage() {
  return (
    <ServicePage
      crumb="Logo Design"
      eyebrow="Logo design & brand identity"
      title="A logo that makes your business look established."
      lede="Custom vector logos and brand identity systems, designed by senior designers and delivered with full ownership."
      art={{ big: "48–72h", small: "first concepts" }}
      primaryCta="Start my logo"
      guarantees={[
        { title: "100% vector ownership", desc: "AI, EPS, SVG, PNG & PDF files" },
        { title: "Unlimited revisions", desc: "Until you love it" },
        { title: "Full copyright transfer", desc: "Trademark-ready rights" },
        { title: "48–72h delivery", desc: "First concepts, fast" },
      ]}
      deliverablesHead={{ eyebrow: "What you get", title: "More than a logo.", accent: "A full identity.", text: "Every package ships with the files and guidelines your printer, web developer, and sign maker will ask for." }}
      deliverables={[
        { icon: "cube", title: "Master vector logo system", items: ["Primary, secondary & icon marks", "Full colour, mono & reversed", "Print and web formats"] },
        { icon: "doc", title: "Brand style guide", items: ["Colour palette in HEX, RGB, CMYK", "Typography pairings", "Usage do's and don'ts"] },
        { icon: "stack", title: "Stationery & collateral", items: ["Business cards & letterhead", "Email signature", "Social media profile kit"] },
      ]}
      gallery={{ items: LOGOS.slice(0, 6), title: "Marks built for", accent: "real businesses.", text: "A few recent logos. Hover to tilt and see who each one is for." }}
      packages="logo"
      faqs={[
        { q: "What files will I receive?", a: "Vector source files (.AI, .SVG, .EPS), web and print formats (PNG, JPG, WebP, PDF), full colour, mono and reversed versions, plus your brand colours in HEX, RGB and CMYK." },
        { q: "How many revisions do I get?", a: "The Basic package includes 2 revisions. The Startup and Professional packages include unlimited revisions until you're happy." },
        { q: "Do I own the logo?", a: "Yes. Full copyright transfers to you on final delivery, so you can trademark it and use it anywhere." },
        { q: "How fast is delivery?", a: "First concepts arrive within 48 to 72 hours. Most logo projects are finished within one to two weeks, depending on feedback." },
      ]}
    />
  );
}
