/* SEO helpers: per-page meta, canonical URL, Open Graph and JSON-LD structured data. */
export const SITE_URL = "https://granddiesigns.com";
export const SITE_NAME = "Grand Designs";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

type Crumb = { name: string; path: string };

export function seo({
  title, description, path, jsonLd = [], breadcrumbs,
}: { title: string; description: string; path: string; jsonLd?: object[]; breadcrumbs?: Crumb[] }) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const ld = [...jsonLd];
  if (breadcrumbs?.length) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...breadcrumbs].map((c, i) => ({
        "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
      })),
    });
  }
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: ld.map((obj) => ({ type: "application/ld+json", children: JSON.stringify(obj) })),
  };
}

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Grand Designs Studio",
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  image: OG_IMAGE,
  description: "Grand Designs is a digital and creative studio offering custom logo design and brand identity, website design and development, SEO and digital marketing, and AI automation for small businesses and startups.",
  address: { "@type": "PostalAddress", addressLocality: "Houston", addressRegion: "TX", addressCountry: "US" },
  areaServed: "United States",
  priceRange: "$$",
  knowsAbout: ["Logo design", "Brand identity", "Website design", "Web development", "E-commerce", "SEO", "Google Ads", "Meta Ads", "AI automation", "Chatbots", "CRM automation"],
};

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceLd(name: string, description: string, path: string, offers?: { name: string; price: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "United States",
    ...(offers ? {
      offers: offers.map((o) => ({ "@type": "Offer", name: o.name, price: o.price.replace(/[^0-9.]/g, ""), priceCurrency: "USD" })),
    } : {}),
  };
}
