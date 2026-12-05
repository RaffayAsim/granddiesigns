import { Link } from "@tanstack/react-router";
import { BrandLockup } from "@/components/gd/ui";
import { SERVICES } from "@/components/gd/data";

/** Site-wide footer (2026 redesign). */
export default function SiteFooter() {
  return (
    <footer className="gd-footer gd-scope">
      <div className="gd-wrap">
        <div className="gd-footer-cols">
          <div>
            <BrandLockup />
            <p className="about">Custom logo design, website design and development, digital marketing, and AI automation for growing businesses.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => <li key={s.key}><Link to={s.to}>{s.title}</Link></li>)}
              <li><Link to="/packages">Pricing &amp; packages</Link></li>
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/work">Our work</Link></li>
              <li><Link to="/process">Our process</Link></li>
              <li><Link to="/location">Locations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/terms">Terms of service</Link></li>
              <li><Link to="/refund-policy">Refund policy</Link></li>
              <li><Link to="/nda">NDA</Link></li>
              <li><Link to="/royalty-policy">Royalty &amp; ownership</Link></li>
            </ul>
          </div>
        </div>
        <div className="gd-legal">
          <span>© {new Date().getFullYear()} Grand Designs. All rights reserved.</span>
          <span>Digital &amp; creative studio</span>
        </div>
      </div>
    </footer>
  );
}
