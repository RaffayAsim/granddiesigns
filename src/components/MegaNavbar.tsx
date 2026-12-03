import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { BrandLockup } from "@/components/gd/ui";
import { SERVICES } from "@/components/gd/data";

/** Site-wide navigation (2026 redesign). Fixed to the top; pages leave 76px for it. */
export default function MegaNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropOpen) return;
    const onDoc = (e: MouseEvent) => { if (!dropRef.current?.contains(e.target as Node)) setDropOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDropOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [dropOpen]);

  const close = () => { setMobileOpen(false); setDropOpen(false); };
  const active = { className: "is-active" };

  return (
    <header className="gd-nav gd-scope">
      <div className="gd-wrap gd-nav-row">
        <BrandLockup />

        <nav className="gd-nav-links" aria-label="Main">
          <Link to="/" activeProps={active} activeOptions={{ exact: true }}>Home</Link>
          <div
            className="gd-nav-item"
            ref={dropRef}
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <button type="button" className="gd-nav-drop" aria-expanded={dropOpen} aria-controls="gd-services-menu" onClick={() => setDropOpen((v) => !v)}>
              Services ▾
            </button>
            {dropOpen && (
              <div className="gd-drop" id="gd-services-menu">
                {SERVICES.map((s) => (
                  <Link key={s.key} to={s.to} onClick={close}><strong>{s.title}</strong><span>{s.sub}</span></Link>
                ))}
                <Link to="/services" onClick={close}><strong>All services</strong><span>Overview and our process</span></Link>
              </div>
            )}
          </div>
          <Link to="/work" activeProps={active}>Work</Link>
          <Link to="/packages" activeProps={active}>Pricing</Link>
          <Link to="/about" activeProps={active}>About</Link>
          <Link to="/contact" activeProps={active}>Contact</Link>
        </nav>

        <Link to="/contact" className="gd-btn gd-btn-navy gd-nav-cta">Start a project</Link>

        <button
          type="button"
          className="gd-burger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="gd-mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
        </button>
      </div>

      {mobileOpen && (
        <nav className="gd-mobile" id="gd-mobile-menu" aria-label="Mobile">
          <div className="gd-wrap">
            <Link to="/" onClick={close}>Home</Link>
            <Link to="/services" onClick={close}>Services</Link>
            {SERVICES.map((s) => <Link key={s.key} to={s.to} className="sub" onClick={close}>{s.title}</Link>)}
            <Link to="/work" onClick={close}>Work</Link>
            <Link to="/packages" onClick={close}>Pricing</Link>
            <Link to="/about" onClick={close}>About</Link>
            <Link to="/contact" onClick={close}>Contact</Link>
            <Link to="/contact" className="gd-btn gd-btn-navy" onClick={close}>Start a project</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
