import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import MegaNavbar from "@/components/MegaNavbar";
import SiteFooter from "@/components/SiteFooter";
import {
  FEATURED_REVIEW, PACKAGES, PROCESS, REVIEWS, SERVICES, STATS,
  type Pkg, type PkgCategory, type Review, type ServiceKey, type WorkItem,
} from "./data";
import { useGdMotion } from "./motion";

/* ---------- Brand mark ---------- */
export function GdMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 112" className={className} aria-hidden="true">
      <path d="M46 4 L6 27 L6 85 L46 108 L46 80 L28 70 L28 42 L46 32 Z" fill="#1E3A8A" />
      <path d="M54 4 L94 27 L94 85 L54 108 L54 80 L72 70 L72 42 L54 32 Z" fill="#00B4D8" />
      <path d="M40 50 L62 50 L62 62 L40 62 Z" fill="#1E3A8A" />
    </svg>
  );
}

export function BrandLockup() {
  return (
    <Link to="/" className="gd-brand" aria-label="Grand Designs home">
      <GdMark />
      <span className="gd-brand-name">GRAND DESIGNS<small>DIGITAL &amp; CREATIVE STUDIO</small></span>
    </Link>
  );
}

/* ---------- Icons ---------- */
const ICON_PATHS: Record<string, ReactNode> = {
  logo: (<><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="2" /></>),
  web: (<><rect x="2" y="4" width="20" height="16" rx="1" /><path d="M2 9h20" /><path d="M9 14l-2 2 2 2M15 14l2 2-2 2" /></>),
  marketing: (<><path d="M3 20h18" /><path d="M5 16l4-5 4 3 6-8" /><path d="M15 6h4v4" /></>),
  ai: (<><rect x="5" y="7" width="14" height="12" rx="2" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" /></>),
  cube: (<><path d="M12 2l9 5v10l-9 5-9-5V7z" /><path d="M12 12l9-5M12 12v10M12 12L3 7" /></>),
  doc: (<><path d="M4 4h12l4 4v12H4z" /><path d="M8 10h8M8 14h8M8 18h5" /></>),
  stack: (<><rect x="3" y="6" width="13" height="9" /><rect x="8" y="10" width="13" height="9" /></>),
  rocket: (<><path d="M5 19c1-3 3-5 6-6" /><path d="M14 4c4 0 6 2 6 6l-7 7-6-6z" /><circle cx="15" cy="9" r="1.5" /></>),
  chart: (<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
};

export function HexIcon({ name }: { name: keyof typeof ICON_PATHS | ServiceKey }) {
  return (
    <span className="gd-icon" aria-hidden="true">
      <svg className="bg" viewBox="0 0 56 62"><path d="M28 1 L55 16 L55 46 L28 61 L1 46 L1 16 Z" fill="#F1F7FB" stroke="#D9E4EF" /></svg>
      <svg className="ico" viewBox="0 0 24 24">{ICON_PATHS[name]}</svg>
    </span>
  );
}

/* ---------- Page shell ---------- */
export function GdPage({ children, band = true }: { children: ReactNode; band?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useGdMotion(rootRef);
  return (
    <div className="gd" ref={rootRef}>
      <div className="gd-progress" aria-hidden="true" />
      <MegaNavbar />
      <div className="gd-nav-space" aria-hidden="true" />
      <main>{children}</main>
      {band && <FinalBand />}
      <SiteFooter />
    </div>
  );
}

export function FinalBand() {
  return (
    <section className="gd-band">
      <div className="gd-wrap gd-band-row">
        <div>
          <h2>Let's build your next market-leading brand.</h2>
          <p>Logo, website, marketing, and automation from one team.</p>
        </div>
        <Link to="/contact" className="gd-btn gd-btn-navy">Book a strategy call <span className="gd-arrow">→</span></Link>
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, accent, text }: { eyebrow: string; title: ReactNode; accent?: ReactNode; text?: ReactNode }) {
  return (
    <div className="gd-sec-head">
      <div>
        <span className="gd-eyebrow">{eyebrow}</span>
        <h2>{title} {accent && <span>{accent}</span>}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return <ul className="gd-ticks">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

/* ---------- Subpage hero ---------- */
/** 3D hexagonal prism with orbit rings; tilts toward the cursor (see motion.ts). */
export function HexArt({ big, small }: { big: string; small: string }) {
  return (
    <div className="gd-prism-scene" data-px="0.12">
      <div className="gd-prism-tilt" aria-hidden="true">
        <div className="gd-orbit o2"><i /></div>
        <div className="gd-prism-float">
          <div className="gd-prism">
            {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="f" style={{ ["--i" as string]: i }} />)}
            <span className="cap top" />
            <span className="cap bot" />
          </div>
        </div>
        <div className="gd-orbit o1"><i /></div>
      </div>
      <div className="gd-prism-label"><strong>{big}</strong><span>{small}</span></div>
    </div>
  );
}

const RIBBON_A = ["Logo design", "Brand identity", "Website design", "Web development", "E-commerce stores", "SEO"];
const RIBBON_B = ["Google Ads", "Meta Ads", "AI chatbots", "CRM automation", "Landing pages", "Conversion optimisation"];
/** Two crossing, scrolling ribbons of services (home page). */
export function Ribbons() {
  const row = (items: string[]) => [...items, ...items].map((t, i) => (
    <span key={i} style={{ display: "contents" }}><span>{t}</span><i aria-hidden="true" /></span>
  ));
  return (
    <div className="gd-ribbons" aria-label="Services we offer">
      <div className="gd-ribbon r2" aria-hidden="true"><div className="gd-ribbon-track">{row(RIBBON_B)}</div></div>
      <div className="gd-ribbon r1"><div className="gd-ribbon-track">{row(RIBBON_A)}</div></div>
    </div>
  );
}

export interface Crumb { label: string; to?: "/services" | "/work" | "/packages" }
export function SubHero({
  crumbs, eyebrow, title, lede, art, actions, short,
}: { crumbs: Crumb[]; eyebrow: string; title: ReactNode; lede: ReactNode; art?: { big: string; small: string }; actions?: ReactNode; short?: boolean }) {
  return (
    <section className={`gd-navband gd-subhero${short ? " short" : ""}`}>
      <div className="gd-wrap gd-subhero-grid">
        <div className="gd-rise">
          <nav className="gd-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} style={{ display: "contents" }}>
                <span aria-hidden="true">/</span>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
          <span className="gd-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="gd-lede">{lede}</p>
          {actions && <div className="gd-actions">{actions}</div>}
        </div>
        {art && !short && <HexArt big={art.big} small={art.small} />}
      </div>
    </section>
  );
}

/* ---------- Overlap card (stats / guarantees) ---------- */
export function StatsCard() {
  return (
    <section className="gd-overlap" aria-label="Studio numbers">
      <div className="gd-wrap">
        <div className="gd-shadow">
          <div className="gd-stats-card gd-cut-lg">
            {STATS.map((s) => (
              <div className="gd-stat" key={s.label}>
                <div className="gd-stat-num">{s.num}<em>{s.suf}</em></div>
                <div className="gd-stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GuaranteeCard({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <section className="gd-overlap" aria-label="Guarantees">
      <div className="gd-wrap">
        <div className="gd-shadow">
          <div className="gd-stats-card gd-cut-lg">
            {items.map((g) => (
              <div className="gd-stat" key={g.title}>
                <div className="gd-stat-title">{g.title}</div>
                <div className="gd-stat-lbl">{g.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Service rows ---------- */
export function ServiceRows() {
  return (
    <div className="gd-svc-list">
      {SERVICES.map((s) => (
        <Link key={s.key} to={s.to} className="gd-svc">
          <HexIcon name={s.key} />
          <div><h3>{s.title}</h3><div className="sub">{s.sub}</div></div>
          <p className="desc">{s.desc}</p>
          <span className="go" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- Process timeline ---------- */
export function Timeline({ steps = PROCESS }: { steps?: { when: string; title: string; desc: string }[] }) {
  return (
    <ol className="gd-timeline">
      {steps.map((p, i) => (
        <li key={p.title}>
          <span className="gd-node">{String(i + 1).padStart(2, "0")}</span>
          <em>{p.when}</em>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Testimonials ---------- */
export function FeaturedQuote({ review = FEATURED_REVIEW }: { review?: Review & { metric: string; metricLabel: string } }) {
  return (
    <div className="gd-qfeat">
      <div className="gd-qmain">
        <blockquote>{review.quote}</blockquote>
        <div className="gd-who"><span className="gd-avatar">{review.initials}</span><div><strong>{review.name}</strong><span>{review.role}</span></div></div>
      </div>
      <div className="gd-qmetric"><div className="big">{review.metric}</div><p>{review.metricLabel}</p></div>
    </div>
  );
}

export function ReviewRow({ reviews = REVIEWS }: { reviews?: Review[] }) {
  return (
    <div className="gd-qrow">
      {reviews.map((r) => (
        <div className="gd-mini" key={r.name}>
          <div><div className="gd-stars" aria-label="5 out of 5 stars">★★★★★</div><p>{r.quote}</p></div>
          <div className="gd-who"><span className="gd-avatar">{r.initials}</span><div><strong>{r.name}</strong><span>{r.role}</span></div></div>
        </div>
      ))}
    </div>
  );
}

/* ---------- FAQ ---------- */
export function Faq({ faqs, title = "Answers, without the fine print." }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <div className="gd-faq-grid">
      <div className="gd-faq-side">
        <span className="gd-eyebrow">Frequently asked</span>
        <h2>{title}</h2>
        <p>Can't find what you're looking for? Our team replies within one business day.</p>
        <Link to="/contact" className="gd-link">Ask us directly</Link>
      </div>
      <div className="gd-faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q} <span className="gd-pm" aria-hidden="true">+</span></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/* ---------- Pricing ---------- */
export function PriceCards({ list }: { list: Pkg[] }) {
  return (
    <>
      {list.map((k) => (
        <article key={k.name} className={`gd-pcard gd-cut${k.popular ? " pop" : ""}`}>
          <span className={`gd-pbadge${k.popular ? "" : " quiet"}`}>{k.popular ? "Most popular" : "One-time"}</span>
          <div><h3>{k.name}</h3><p className="psub">{k.sub}</p></div>
          <div className="gd-pprice"><strong>{k.price}</strong><s>{k.was}</s><span>One-time payment</span></div>
          <Ticks items={k.features} />
          <Link to="/contact" search={{ package: k.name }} className="gd-btn gd-btn-navy">Choose {k.name}</Link>
        </article>
      ))}
    </>
  );
}

const CATS: { key: PkgCategory; label: string }[] = [
  { key: "logo", label: "Logo design" },
  { key: "website", label: "Websites" },
  { key: "ecommerce", label: "E-commerce" },
];
export function PricingSwitch({ initial = "logo" }: { initial?: PkgCategory }) {
  const [cat, setCat] = useState<PkgCategory>(initial);
  const idx = CATS.findIndex((c) => c.key === cat);
  return (
    <>
      <div className="gd-seg" role="group" aria-label="Package category">
        <span className="gd-seg-ind" aria-hidden="true" style={{ transform: `translateX(${idx * 100}%)` }} />
        {CATS.map((c) => (
          <button key={c.key} type="button" aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>{c.label}</button>
        ))}
      </div>
      <div className="gd-prices" key={cat}><PriceCards list={PACKAGES[cat]} /></div>
    </>
  );
}

/* ---------- 3D tilt on hover ---------- */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 12).toFixed(2)}deg) translateZ(10px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  return ref;
}

function GalleryItem({ item }: { item: WorkItem }) {
  const ref = useTilt<HTMLElement>();
  return (
    <figure ref={ref} className="gd-gitem gd-cut">
      <img src={item.image} alt={`${item.title} ${item.type === "logo" ? "logo" : "website"}`} loading="lazy" />
      <figcaption>{item.title} · {item.category}</figcaption>
    </figure>
  );
}
export function Gallery({ items, web }: { items: WorkItem[]; web?: boolean }) {
  return <div className={`gd-gallery${web ? " web" : ""}`}>{items.map((it) => <GalleryItem key={it.title} item={it} />)}</div>;
}
