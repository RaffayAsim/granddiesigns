import { useId, useState, type FormEvent } from "react";
import {
  formatUSPhoneNumber, validateFullName, validateStrictEmail, validateUSPhoneNumber,
} from "@/lib/usFormValidation";
import { WEB3FORMS_KEY } from "./data";

const SERVICE_OPTIONS = ["Logo & brand", "Website", "E-commerce", "Marketing", "AI automation"];

/**
 * Lead form used across the site. `compact` is the home/CTA version;
 * `full` adds business name, service chips, budget and timeline.
 * Submits to the same Web3Forms inbox as the previous forms.
 */
export default function LeadForm({
  variant = "compact", source, defaultPackage, title, hint,
}: { variant?: "compact" | "full"; source: string; defaultPackage?: string; title?: string; hint?: string }) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");

    const checks = [validateFullName(name), validateStrictEmail(email), validateUSPhoneNumber(phone)];
    const failed = checks.find((c) => !c.isValid);
    if (failed) { setError(failed.message || "Please check the form."); return; }
    setError(null);

    const services = fd.getAll("services").map(String);
    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_KEY);
    payload.append("subject", `[${source}] New inquiry from ${name}${defaultPackage ? ` · ${defaultPackage}` : ""}`);
    payload.append("name", name);
    payload.append("email", email);
    payload.append("phone", phone);
    if (defaultPackage) payload.append("package", defaultPackage);
    const service = fd.get("service");
    if (service) payload.append("service", String(service));
    if (services.length) payload.append("services", services.join(", "));
    ["company", "budget", "timeline", "message"].forEach((k) => {
      const v = fd.get(k);
      if (v) payload.append(k, String(v));
    });
    payload.append("source_page", source);

    setSubmitting(true);
    try {
      await fetch("https://api.web3forms.com/submit", { method: "POST", body: payload });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="gd-form-done" role="status">
        <span className="gd-eyebrow">Inquiry received</span>
        <h3>Thank you. We'll be in touch soon.</h3>
        <p>A senior member of our team will reply within one business day.</p>
      </div>
    );
  }

  return (
    <form className="gd-form" onSubmit={onSubmit} noValidate>
      {title && <h3>{title}</h3>}
      {hint && <p className="hint">{hint}</p>}
      {defaultPackage && (
        <p className="hint" style={{ marginTop: 0 }}>Selected package: <strong>{defaultPackage}</strong></p>
      )}

      <div className="gd-row2">
        <div className="gd-field"><label htmlFor={id("name")}>Full name</label><input id={id("name")} name="name" autoComplete="name" placeholder="Jane Cooper" /></div>
        <div className="gd-field"><label htmlFor={id("email")}>Email</label><input id={id("email")} name="email" type="email" autoComplete="email" placeholder="jane@company.com" /></div>
      </div>

      <div className={variant === "full" ? "gd-row2" : undefined}>
        <div className="gd-field">
          <label htmlFor={id("phone")}>Phone</label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(555) 000-0000"
            value={phone} onChange={(e) => setPhone(formatUSPhoneNumber(e.target.value))} />
        </div>
        {variant === "full" && (
          <div className="gd-field"><label htmlFor={id("company")}>Business name</label><input id={id("company")} name="company" autoComplete="organization" placeholder="Cooper Roofing Co." /></div>
        )}
      </div>

      {variant === "compact" ? (
        <div className="gd-field">
          <label htmlFor={id("service")}>What do you need?</label>
          <select id={id("service")} name="service" defaultValue="Logo & brand identity">
            <option>Logo &amp; brand identity</option>
            <option>Website design &amp; development</option>
            <option>E-commerce store</option>
            <option>Digital marketing</option>
            <option>AI automation</option>
            <option>Not sure yet</option>
          </select>
        </div>
      ) : (
        <>
          <fieldset className="gd-chips">
            <legend className="gd-legend">What do you need? <span>Choose any</span></legend>
            {SERVICE_OPTIONS.map((s, i) => (
              <label className="gd-chipc" key={s}>
                <input type="checkbox" name="services" value={s} defaultChecked={i < 2} />
                <span>{s}</span>
              </label>
            ))}
          </fieldset>
          <div className="gd-row2">
            <div className="gd-field">
              <label htmlFor={id("budget")}>Budget</label>
              <select id={id("budget")} name="budget" defaultValue="$500 – $1,500">
                <option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $5,000</option><option>$5,000+</option>
              </select>
            </div>
            <div className="gd-field">
              <label htmlFor={id("timeline")}>Timeline</label>
              <select id={id("timeline")} name="timeline" defaultValue="Within a month">
                <option>As soon as possible</option><option>Within a month</option><option>1 – 3 months</option><option>Just exploring</option>
              </select>
            </div>
          </div>
        </>
      )}

      <div className="gd-field">
        <label htmlFor={id("message")}>Project details</label>
        <textarea id={id("message")} name="message" placeholder="A few lines about your business and goals" />
      </div>

      {error && <p className="gd-form-error" role="alert">{error}</p>}

      <button className="gd-btn gd-btn-navy" type="submit" disabled={submitting} style={{ justifySelf: variant === "full" ? "start" : "stretch" }}>
        {submitting ? "Sending…" : variant === "full" ? "Send my brief" : "Get my free plan"} <span className="gd-arrow">→</span>
      </button>
    </form>
  );
}
