import { useEffect, useState, type FormEvent } from "react";
import {
  validateFullName,
  validateUSPhoneNumber,
  validateStrictEmail,
  formatUSPhoneNumber,
} from "@/lib/usFormValidation";
import { WEB3FORMS_KEY } from "@/components/gd/data";
import { GdMark } from "@/components/gd/ui";

const SERVICES = ["Logo Design", "Website Design & Dev", "Digital Marketing", "AI Automation"];

/** 50%-off promo modal shown shortly after a visit (2026 redesign). */
export default function GlobalPromoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0]);

  // Show once per visit (browser session), not on every page load.
  useEffect(() => {
    const KEY = "gd-promo-seen";
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* storage blocked: fall through and show once for this page load */
    }
    const timer = setTimeout(() => {
      setIsOpen(true);
      try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const fullName = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const message = String(fd.get("message") || "");

    const failed = [validateFullName(fullName), validateUSPhoneNumber(phone), validateStrictEmail(email)].find((c) => !c.isValid);
    if (failed) { setError(failed.message || "Please check the form."); return; }
    if (!fd.get("terms")) { setError("Please agree to the terms of use and privacy policy."); return; }

    setLoading(true);
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[50% OFF PROMO] New Inquiry: ${service} from ${fullName}`,
          from_name: "Grand Designs Promo Desk",
          name: fullName,
          phone,
          email,
          service,
          message: message || "Requested 50% discount consultation",
          promo_code: "STUDIO50",
          source_url: window.location.href,
          botcheck: fd.get("botcheck") ? true : "",
        }),
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setIsSubmitted(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="gd-promo gd-scope" role="dialog" aria-modal="true" aria-labelledby="gd-promo-title" onClick={() => setIsOpen(false)}>
      <div className="gd-promo-box gd-cut-lg" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="gd-promo-close" aria-label="Close offer" onClick={() => setIsOpen(false)}>✕</button>

        <div className="gd-promo-side gd-navband">
          <GdMark className="gd-promo-mark" />
          <div className="gd-promo-badge gd-hex"><small>Up to</small><strong>50%</strong><small>off</small></div>
          <div>
            <span className="gd-eyebrow">Limited-time studio offer</span>
            <p className="gd-promo-side-title">Logo, website, marketing &amp; AI automation, for less.</p>
            <p className="gd-promo-side-text">Claim up to 50% off your next brand identity, website, marketing campaign, or AI workflow.</p>
          </div>
        </div>

        <div className="gd-promo-main">
          {isSubmitted ? (
            <div className="gd-form-done" role="status">
              <span className="gd-eyebrow">Offer claimed</span>
              <h3>Thank you. We'll be in touch soon.</h3>
              <p>A senior member of our team will reply within one business day with your discounted quote.</p>
              <button type="button" className="gd-btn gd-btn-navy" onClick={() => setIsOpen(false)}>Close</button>
            </div>
          ) : (
            <form className="gd-form" onSubmit={handleSubmit} noValidate>
              <div>
                <h3 id="gd-promo-title">Get <span style={{ color: "var(--gd-cyan)" }}>50% off</span> your project</h3>
                <p className="hint" style={{ marginTop: 6 }}>Tell us what you need. Takes 30 seconds.</p>
              </div>

              <fieldset className="gd-chips">
                <legend className="gd-legend">Service</legend>
                {SERVICES.map((s) => (
                  <label className="gd-chipc" key={s}>
                    <input type="radio" name="service" value={s} checked={service === s} onChange={() => setService(s)} />
                    <span>{s}</span>
                  </label>
                ))}
              </fieldset>

              <div className="gd-field"><label htmlFor="promo-name">Full name</label><input id="promo-name" name="name" autoComplete="name" placeholder="Jane Cooper" /></div>
              <div className="gd-row2">
                <div className="gd-field"><label htmlFor="promo-phone">Phone</label><input id="promo-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 000-0000" value={phone} onChange={(e) => setPhone(formatUSPhoneNumber(e.target.value))} /></div>
                <div className="gd-field"><label htmlFor="promo-email">Email</label><input id="promo-email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" /></div>
              </div>
              <div className="gd-field">
                <label htmlFor="promo-msg">Project details <span style={{ fontWeight: 400, color: "var(--gd-muted)" }}>(optional)</span></label>
                <textarea id="promo-msg" name="message" rows={2} style={{ minHeight: 64 }} placeholder="A line or two about your goals" />
              </div>
              <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: "none" }} />

              <label className="gd-promo-terms">
                <input type="checkbox" name="terms" id="promo-terms" />
                <span>I agree to the <a href="/terms">Terms of Use</a> and <a href="/privacy">Privacy Policy</a>.</span>
              </label>

              {error && <p className="gd-form-error" role="alert">{error}</p>}

              <button type="submit" className="gd-btn gd-btn-cyan" disabled={loading} style={{ width: "100%" }}>
                {loading ? "Sending…" : "Claim my 50% off"} <span className="gd-arrow">→</span>
              </button>
              <p className="gd-promo-fine">No spam. Your details stay private.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
