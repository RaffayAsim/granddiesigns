import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PACKAGES, type PkgCategory, type WorkItem } from "./data";
import {
  Faq, Gallery, GdPage, GuaranteeCard, HexIcon, PriceCards, SecHead, SubHero, Ticks, Timeline,
} from "./ui";

export interface ServicePageProps {
  crumb: string;
  eyebrow: string;
  title: string;
  lede: string;
  art: { big: string; small: string };
  primaryCta: string;
  guarantees: { title: string; desc: string }[];
  deliverables: { icon: Parameters<typeof HexIcon>[0]["name"]; title: string; desc?: string; items: string[] }[];
  deliverablesHead: { eyebrow: string; title: string; accent: string; text: string };
  gallery?: { items: WorkItem[]; web?: boolean; title: string; accent: string; text: string };
  showcase?: ReactNode;
  packages?: PkgCategory;
  process?: { when: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

/** One template for every service detail page (logo, web, marketing, AI). */
export default function ServicePage(p: ServicePageProps) {
  return (
    <GdPage>
      <SubHero
        crumbs={[{ label: "Services", to: "/services" }, { label: p.crumb }]}
        eyebrow={p.eyebrow}
        title={p.title}
        lede={p.lede}
        art={p.art}
        actions={<>
          <Link to="/contact" className="gd-btn gd-btn-cyan">{p.primaryCta} <span className="gd-arrow">→</span></Link>
          {p.packages
            ? <Link to="/packages" className="gd-btn gd-btn-ghost">See packages</Link>
            : <Link to="/work" className="gd-btn gd-btn-ghost">See our work</Link>}
        </>}
      />
      <GuaranteeCard items={p.guarantees} />

      <section className="gd-section gd-after-overlap">
        <div className="gd-wrap">
          <SecHead {...p.deliverablesHead} />
          <div className="gd-deliv">
            {p.deliverables.map((d) => (
              <div className="gd-dcard" key={d.title}>
                <HexIcon name={d.icon} />
                <h3>{d.title}</h3>
                {d.desc && <p>{d.desc}</p>}
                <Ticks items={d.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {p.gallery && (
        <section className="gd-section gd-tint">
          <div className="gd-wrap">
            <SecHead eyebrow="Recent work" title={p.gallery.title} accent={p.gallery.accent} text={p.gallery.text} />
            <Gallery items={p.gallery.items} web={p.gallery.web} />
            <div className="gd-foot-row"><span>See logos and websites side by side in the full portfolio.</span><Link to="/work" className="gd-link">View all work</Link></div>
          </div>
        </section>
      )}

      {p.showcase}

      {p.process && (
        <section className="gd-section">
          <div className="gd-wrap">
            <SecHead eyebrow="How it works" title="From first call" accent="to launch." text="A clear plan with a demo at every milestone." />
            <Timeline steps={p.process} />
          </div>
        </section>
      )}

      {p.packages && (
        <section className="gd-section">
          <div className="gd-wrap">
            <SecHead eyebrow="Packages" title="Pick a package." accent="Fixed price." text="One-time payment, no monthly fees. Every package includes full ownership." />
            <div className="gd-prices"><PriceCards list={PACKAGES[p.packages]} /></div>
            <p className="gd-note-center">Need something different? <Link to="/contact" className="gd-link">Ask for a custom quote</Link></p>
          </div>
        </section>
      )}

      <section className="gd-section gd-tint">
        <div className="gd-wrap"><Faq faqs={p.faqs} title={`${p.crumb} questions, answered.`} /></div>
      </section>
    </GdPage>
  );
}
