import type { CSSProperties } from "react";

const v = (vars: Record<string, string>) => vars as CSSProperties;

/** Illustrative marketing chart (labelled as an example campaign). */
export function LeadsChartPanel() {
  const bars = [22, 30, 41, 48, 63, 78, 94];
  return (
    <div className="gd-mk">
      <div className="gd-mk-top"><span>Qualified leads per month</span><em>Example campaign</em></div>
      <div className="gd-bars" aria-hidden="true">
        {bars.map((h, i) => <i key={i} style={v({ "--h": `${h}%`, "--d": `${(i * 0.08).toFixed(2)}s` })} />)}
      </div>
      <div className="gd-mk-foot">
        <div><strong>4.2x</strong><span>Return on ad spend</span></div>
        <div><strong>Page 1</strong><span>Google ranking in 60 days</span></div>
      </div>
    </div>
  );
}

/** Sample AI assistant conversation that books an appointment. */
export function ChatPanel() {
  return (
    <div className="gd-chat">
      <div className="gd-chat-head"><span className="gd-live" />Website assistant · online</div>
      <p className="gd-msg them" style={v({ "--d": ".2s" })}>Hi, do you repair roofs in Katy?</p>
      <p className="gd-msg us" style={v({ "--d": "1s" })}>Yes, Katy is in our service area. Would you like a free inspection this week?</p>
      <p className="gd-msg them" style={v({ "--d": "1.9s" })}>Thursday morning works.</p>
      <p className="gd-msg us" style={v({ "--d": "2.7s" })}>Done. You're booked for Thursday at 10:00. A confirmation is on its way.</p>
      <span className="gd-booked" style={v({ "--d": "3.4s" })}>✓ Added to CRM · Calendar invite sent</span>
    </div>
  );
}
