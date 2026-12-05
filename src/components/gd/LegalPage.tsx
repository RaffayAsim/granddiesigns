import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { GdPage, SubHero } from "./ui";

export type LegalRoute = "/privacy" | "/terms" | "/refund-policy" | "/nda" | "/royalty-policy";

export const LEGAL_PAGES: { to: LegalRoute; label: string }[] = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/refund-policy", label: "Refund Policy" },
  { to: "/nda", label: "Confidentiality & NDA" },
  { to: "/royalty-policy", label: "Royalty & Ownership" },
];

export interface LegalSection { title: string; body: ReactNode }

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Shared layout for every legal / policy page. Section text is passed in unchanged. */
export default function LegalPage({
  current, eyebrow, title, lede, sections,
}: { current: LegalRoute; eyebrow: string; title: string; lede: string; sections: LegalSection[] }) {
  return (
    <GdPage>
      <SubHero
        short
        crumbs={[{ label: title }]}
        eyebrow={eyebrow}
        title={title}
        lede={lede}
        actions={
          <div className="gd-legal-meta" style={{ marginTop: 0 }}>
            <span><strong>Effective:</strong> January 5, 2026</span>
            <span><strong>Last updated:</strong> July 7, 2026</span>
          </div>
        }
      />

      <section className="gd-section" style={{ paddingTop: 72 }}>
        <div className="gd-wrap gd-legal-grid">
          <aside className="gd-legal-aside">
            <div className="gd-toc-wrap">
              <h2>On this page</h2>
              <ol className="gd-toc">
                {sections.map((s) => <li key={s.title}><a href={`#${slug(s.title)}`}>{s.title}</a></li>)}
              </ol>
            </div>
            <div>
              <h2>Legal pages</h2>
              <nav className="gd-legal-links" aria-label="Legal pages">
                {LEGAL_PAGES.map((p) => (
                  <Link key={p.to} to={p.to} aria-current={p.to === current ? "page" : undefined}>
                    {p.label} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <article className="gd-article">
            {sections.map((s, i) => (
              <section key={s.title} id={slug(s.title)}>
                <h2><em>{String(i + 1).padStart(2, "0")}</em>{s.title}</h2>
                {s.body}
              </section>
            ))}
            <section id="contact">
              <div className="contact-card">
                <p><strong>Grand Designs</strong> · Houston, Texas, USA</p>
                <p>Questions about this policy? <Link to="/contact">Contact our team</Link> and we'll reply within one business day.</p>
              </div>
            </section>
          </article>
        </div>
      </section>
    </GdPage>
  );
}
