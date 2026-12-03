import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Helper to convert image file to base64 Data URI
function getBase64Image(filePath) {
  if (!fs.existsSync(filePath)) {
    console.warn('File not found:', filePath);
    return '';
  }
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/webp';
  const data = fs.readFileSync(filePath).toString('base64');
  return `data:${mime};base64,${data}`;
}

const logoDarkBg = getBase64Image(path.join(rootDir, 'BG remove dark bg logo.png'));

// Lightweight real logo marks for kinetic canvas (10-20KB each)
const realLogos = [
  'logo0.png', 'logo1.png', 'logo2.png', 'logo3.png',
  'logo4.png', 'logo5.png', 'logo6.png', 'logo7.png',
  'logo8.png', 'logo9.png', 'logo11.png', 'logo12.png'
].map(f => getBase64Image(path.join(rootDir, 'src', 'assets', 'real-logos', f)));

// 20 Brand Identity case study slides:
// Slide 3 is the OFFICIAL BANNER HEADING (4d78f0: BRAND-ING / LOGO COLLECTION)
// followed by the remaining curated case study slides!
const biFilenames = [
  '4d78f0254452757.6a843e6aa9b6a.webp', // SLIDE 3: /02 BRAND-ING BANNER SLIDE (swapped from slide 16)
  'a428b8254452757.6a843e6aa3e7b.webp', // SLIDE 4: Eterna Beauty Clinic Concept
  '341766254452757.6a843e6aa4514.webp', // SLIDE 5: Typographic Architecture
  'd8eee6254452757.6a843e6aa551e.webp', // SLIDE 6: Harmonic Color System
  '33fcbc254452757.6a843e6aa5b0b.webp', // SLIDE 7: Specialty Packaging Suite
  '85e1bf254452757.6a843e6aa6688.webp', // SLIDE 8: Boutique Shopping Bags
  '721e61254452757.6a843e6aa6b12.webp', // SLIDE 9: Guest Collateral & Print
  'c7599f254452757.6a843e6aa6f98.webp', // SLIDE 10: Storefront & Ambience
  '0f964b254452757.6a843e6aa7c46.webp', // SLIDE 11: Botanical Crest & Apothecary (1ce8d6 removed)
  '5641f8254452757.6a843e6aa8251.webp', // SLIDE 12: Cylindrical Canister Suite
  '44f1fe254452757.6a843e6aa8891.webp', // SLIDE 13: Botanical Label System
  '449c9a254452757.6a843e6aa8ec8.webp', // SLIDE 14: Rigid Collector Gift Box
  'dcbf1b254452757.6a843e6aa37db.webp', // SLIDE 15: Sustainable Bags & Pouches (swapped from slide 3)
  'fbc2df254452757.6a843e6aaa1da.webp', // SLIDE 16: Lazy Noona Jewelry Identity
  '3fc6f2254452757.6a843e6aaba5e.webp', // SLIDE 17: Direct Mail & Architectural Framing (from original 21)
  'dfe826254452757.6a843e6aac5b5.webp', // SLIDE 18: Complete Asset Ecosystem (from original 23)
  '5f0f12254452757.6a843e6aaa863.webp', // SLIDE 19: Tactile Print Finishes & Stocks
  'ea2079254452757.6a843e6aaaed3.webp', // SLIDE 20: Staff Apparel & Merchandise
  '6dfb2e254452757.6a843e6aab562.webp', // SLIDE 21: Digital Style Sheet & Scale
  '5c83af254452757.6a843e6aabf67.webp'  // SLIDE 22: Pop-Up Architecture & Exhibits
];

const biSlideData = biFilenames.map(f => getBase64Image(path.join(rootDir, 'Portfolio', 'Brand Identity', f)));

const biSlideMeta = [
  {
    category: 'COLLECTION SHOWCASE · VOLUME 02 BANNER',
    ref: 'SECTION REF: GD-BID-00',
    title: 'Brand Identity &amp; Packaging Architecture Portfolio',
    desc: 'The official collection of comprehensive visual identity systems, luxury packaging, and retail touchpoints.',
    tags: ['BRAND IDENTITY', 'FOLIO INTRO', 'PACKAGING DESIGN']
  },
  {
    category: 'CASE STUDY 01 · VISUAL IDENTITY &amp; ESSENCE',
    ref: 'PROJECT REF: GD-BID-01',
    title: 'Éterna Beauty Clinic · High-End Minimalist Aesthetics',
    desc: 'Understated elegance celebrating architectural stillness, natural stone textures, and serene brand spaces.',
    tags: ['BEAUTY CLINIC', 'ARCHITECTURAL BRAND', 'MINIMAL LUXURY']
  },
  {
    category: 'CASE STUDY 01 · TYPOGRAPHY &amp; LOGO GEOMETRY',
    ref: 'PROJECT REF: GD-BID-02',
    title: 'Éterna · Typographic Architecture &amp; Wordmark Lockup',
    desc: 'Custom high-contrast serif letterforms paired with delicate bilingual typography for international luxury.',
    tags: ['CUSTOM SERIF', 'BILINGUAL SYSTEM', 'PRECISION KERNING']
  },
  {
    category: 'CASE STUDY 01 · COLOR HARMONY &amp; PALETTES',
    ref: 'PROJECT REF: GD-BID-03',
    title: 'Éterna · Warm Earth &amp; Natural Travertine Palette',
    desc: 'Calibrated earthy clay, soft cream, and deep taupe tones creating a sensory tactile atmosphere.',
    tags: ['COLOR SYSTEM', 'EARTH TONES', 'TACTILE PALETTE']
  },
  {
    category: 'CASE STUDY 01 · PACKAGING ARCHITECTURE',
    ref: 'PROJECT REF: GD-BID-04',
    title: 'Éterna · Clinical Skincare Packaging &amp; Bottle Suite',
    desc: 'Matte frosted amber and white glass dropper bottles with clean typographic label hierarchies.',
    tags: ['COSMETIC PACKAGING', 'GLASS BOTTLES', 'CLEAN LABELS']
  },
  {
    category: 'CASE STUDY 01 · RETAIL MERCHANDISE',
    ref: 'PROJECT REF: GD-BID-05',
    title: 'Éterna · Boutique Shopping Bags &amp; Foil-Stamped Boxes',
    desc: 'Heavyweight uncoated cotton bags with grosgrain ribbon handles and blind debossed logo seals.',
    tags: ['RETAIL CARRIERS', 'SHOPPING BAGS', 'DEBOSSED EMBLEMS']
  },
  {
    category: 'CASE STUDY 01 · PRINTED COLLATERAL',
    ref: 'PROJECT REF: GD-BID-06',
    title: 'Éterna · Treatment Menu Systems &amp; Client Consultation Kits',
    desc: 'Archival appointment cards, treatment guides, and envelope inserts printed on tactile textured stocks.',
    tags: ['CONSULTATION KITS', 'TEXTURED STOCK', 'APPOINTMENT CARDS']
  },
  {
    category: 'CASE STUDY 01 · SPATIAL EXPERIENCE',
    ref: 'PROJECT REF: GD-BID-07',
    title: 'Éterna · Interior Clinic Ambience &amp; Architectural Wayfinding',
    desc: 'Subtle illuminated blade signs, door placards, and spatial styling designed for peaceful client journeys.',
    tags: ['WAYFINDING', 'SPATIAL BRANDING', 'CLINIC AMBIENCE']
  },
  {
    category: 'CASE STUDY 02 · BOTANICAL TEA PACKAGING',
    ref: 'PROJECT REF: GD-BID-08',
    title: 'Botanical Tea · Minimalist Organic Tea Identity System',
    desc: 'Minimalist luxury aesthetic celebrating organic purity, mindfulness, and sensory serenity.',
    tags: ['WELLNESS BRAND', 'LUXURY PACKAGING', 'BOTANICAL']
  },
  {
    category: 'CASE STUDY 02 · LUXURY CANISTER DESIGN',
    ref: 'PROJECT REF: GD-BID-09',
    title: 'Botanical Tea · Matte Cylindrical Canisters with Gold Foiling',
    desc: 'Airtight metal canisters with soft-touch matte finish, metallic gold foil typography, and batch seals.',
    tags: ['CANISTER PACKAGING', 'GOLD FOIL', 'LUXURY FINISHES']
  },
  {
    category: 'CASE STUDY 02 · BOTANICAL LABEL SYSTEM',
    ref: 'PROJECT REF: GD-BID-10',
    title: 'Botanical Tea · Variant Label Architecture &amp; Herbal Taxonomy',
    desc: 'Color-coded flavor bands, brewing temperature guidelines, and origin transparency certification.',
    tags: ['LABEL ARCHITECTURE', 'FLAVOR CODING', 'ORIGIN CERTIFICATION']
  },
  {
    category: 'CASE STUDY 02 · UNBOXING ARCHITECTURE',
    ref: 'PROJECT REF: GD-BID-11',
    title: 'Botanical Tea · Rigid Collector Gift Box &amp; Presentation Suite',
    desc: 'Magnetic-closure presentation boxes with custom foam inserts, ribbon pull-tabs, and authenticity cards.',
    tags: ['RIGID GIFT BOX', 'UNBOXING EXPERIENCE', 'MAGNETIC CLOSURE']
  },
  {
    category: 'CASE STUDY 02 · SUSTAINABLE BAGS &amp; POUCHES',
    ref: 'PROJECT REF: GD-BID-12',
    title: 'Botanical Tea · Sustainable Retail Carriers &amp; Resealable Zip Pouches',
    desc: '100% biodegradable kraft shopping bags and multi-barrier freshness zip pouches for loose-leaf leaves.',
    tags: ['ECO CARRIERS', 'RESEALABLE POUCH', 'SUSTAINABLE PACKAGING']
  },
  {
    category: 'CASE STUDY 03 · JEWELRY IDENTITY &amp; EMBLEM',
    ref: 'PROJECT REF: GD-BID-13',
    title: 'Lazy Noona · Fine Jewelry &amp; Pearl Emblem Identity',
    desc: 'Whimsical seashell pearl emblem and customized typewriter logotype for boutique artisanal jewelry.',
    tags: ['JEWELRY BRAND', 'PEARL EMBLEM', 'ARTISAN IDENTITY']
  },
  {
    category: 'CASE STUDY 03 · CORRESPONDENCE SYSTEMS',
    ref: 'PROJECT REF: GD-BID-14',
    title: 'Direct Mail &amp; Gallery Presentation · Framed Brand Artwork',
    desc: 'Gallery-hung branded architectural prints, framed poster mockups, and corporate correspondence.',
    tags: ['GALLERY PRINTS', 'ARCHITECTURAL POSTERS', 'EXHIBIT ART']
  },
  {
    category: 'CASE STUDY 03 · IDENTITY ECOSYSTEM',
    ref: 'PROJECT REF: GD-BID-15',
    title: 'The Master Identity Ecosystem · Complete Brand Asset Compendium',
    desc: 'A harmonious brand world encompassing physical touchpoints, digital platforms, and packaging.',
    tags: ['COMPLETE ECOSYSTEM', 'BRAND GOVERNANCE', 'ENTERPRISE IDENTITY']
  },
  {
    category: 'CASE STUDY 03 · TACTILE FINISHES',
    ref: 'PROJECT REF: GD-BID-16',
    title: 'Tactile Printing Techniques · Spot UV, Foil Stamping &amp; Heavyweights',
    desc: '600gsm duplexed cotton stocks, edge-painted margins, holographic foil seals, and precision dies.',
    tags: ['600GSM DUPLEX', 'SPOT UV', 'EDGE PAINTING']
  },
  {
    category: 'CASE STUDY 03 · APPAREL &amp; MERCHANDISE',
    ref: 'PROJECT REF: GD-BID-17',
    title: 'Brand Touchpoints · Premium Staff Apparel &amp; Lifestyle Merchandise',
    desc: 'Heavyweight organic cotton tees, embroidered canvas aprons, enamel pins, and branded accessories.',
    tags: ['STAFF UNIFORMS', 'EMBROIDERED APPAREL', 'BRAND ACCESSORIES']
  },
  {
    category: 'CASE STUDY 03 · DIGITAL ASSET MANUAL',
    ref: 'PROJECT REF: GD-BID-18',
    title: 'Multi-Device Scaling · Vector Precision Across Retina Displays',
    desc: 'Vector icon sets, responsive favicon scaling, and digital brand style sheets for web and mobile.',
    tags: ['RESPONSIVE ASSETS', 'VECTOR LIBRARY', 'DESIGN SYSTEM']
  },
  {
    category: 'CASE STUDY 03 · EXPERIENTIAL ACTIVATION',
    ref: 'PROJECT REF: GD-BID-19',
    title: 'Experiential Branding · Trade Show Exhibits &amp; Pop-Up Retail Displays',
    desc: 'Modular exhibition booth architecture, backdrop graphics, and tactile product demonstration plinths.',
    tags: ['POP-UP RETAIL', 'EXHIBIT ARCHITECTURE', 'BRAND ACTIVATION']
  }
];

function renderKineticCanvasBg() {
  const cols = [
    [ { logo: realLogos[0] }, { web: 'Enterprise Portal', color: '#0284c7' }, { logo: realLogos[1] } ],
    [ { web: 'SaaS Platform', color: '#00b4d8' }, { logo: realLogos[2] }, { web: 'Luxury Boutique', color: '#38bdf8' } ],
    [ { logo: realLogos[3] }, { web: 'Fintech Advisory', color: '#0369a1' }, { logo: realLogos[4] } ],
    [ { web: 'Creative Agency', color: '#0284c7' }, { logo: realLogos[5] }, { web: 'E-Commerce Hub', color: '#00b4d8' } ],
    [ { logo: realLogos[6] }, { web: 'Hospitality Brand', color: '#0ea5e9' }, { logo: realLogos[7] } ],
    [ { web: 'Media Network', color: '#38bdf8' }, { logo: realLogos[8] }, { web: 'Architectural Group', color: '#0284c7' } ]
  ];

  return `
    <div class="kinetic-canvas-bg">
      ${cols.map(col => `
        <div class="kinetic-col">
          ${col.map(item => `
            ${item.logo ? `
              <div class="kinetic-card logo-card">
                <img src="${item.logo}" alt="">
              </div>
            ` : `
              <div class="kinetic-card web-card">
                <div class="browser-bar">
                  <span class="browser-dot dot-red"></span>
                  <span class="browser-dot dot-yellow"></span>
                  <span class="browser-dot dot-green"></span>
                  <div class="browser-pill">${item.web}</div>
                </div>
                <div class="web-preview-body" style="background: radial-gradient(circle at 70% 30%, ${item.color}22 0%, #030812 85%);">
                  <div class="mini-hero-line w-60"></div>
                  <div class="mini-hero-line w-40" style="background: ${item.color};"></div>
                  <div class="mini-cards-row">
                    <div class="mini-card"></div>
                    <div class="mini-card"></div>
                  </div>
                </div>
              </div>
            `}
          `).join('')}
        </div>
      `).join('')}
    </div>
    <div class="ambient-cyan-glow"></div>
    <div class="dot-matrix-overlay"></div>
  `;
}

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grand Designs — Brand Identity &amp; Packaging Architecture</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    @page {
      size: 1920px 1080px;
      margin: 0;
    }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #030812;
      color: #ffffff;
      -webkit-font-smoothing: antialiased;
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
    .slide {
      width: 1920px;
      height: 1080px;
      page-break-after: always;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background-color: #030812;
    }

    /* Kinetic Background Canvas (Subpage Hero Style) */
    .kinetic-canvas-bg {
      position: absolute;
      inset: -40px;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 22px;
      padding: 0 40px;
      opacity: 0.28;
    }
    .kinetic-col {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .kinetic-col:nth-child(even) {
      margin-top: -80px;
    }
    .kinetic-col:nth-child(odd) {
      margin-top: -140px;
    }
    .kinetic-card {
      border-radius: 16px;
      overflow: hidden;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(51, 65, 85, 0.85);
      box-shadow: 0 14px 35px rgba(0, 0, 0, 0.6);
      display: flex;
      flex-direction: column;
      aspect-ratio: 4 / 3;
    }
    .kinetic-card.logo-card {
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: radial-gradient(circle, rgba(15, 23, 42, 0.95) 0%, rgba(3, 8, 18, 0.98) 100%);
    }
    .kinetic-card.logo-card img {
      max-width: 85%;
      max-height: 85%;
      object-fit: contain;
      filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5));
    }
    .kinetic-card.web-card {
      background: #020617;
    }
    .browser-bar {
      height: 24px;
      background: #0f172a;
      border-bottom: 1px solid #1e293b;
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 0 10px;
    }
    .browser-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    .dot-red { background: #ef4444; opacity: 0.8; }
    .dot-yellow { background: #f59e0b; opacity: 0.8; }
    .dot-green { background: #10b981; opacity: 0.8; }
    .browser-pill {
      margin-left: 10px;
      background: rgba(255, 255, 255, 0.08);
      padding: 2px 10px;
      border-radius: 4px;
      font-family: 'Space Mono', monospace;
      font-size: 8px;
      color: #94a3b8;
      letter-spacing: 0.05em;
    }
    .web-preview-body {
      flex: 1;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      justify-content: center;
    }
    .mini-hero-line {
      height: 8px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.2);
    }
    .w-60 { width: 65%; }
    .w-40 { width: 45%; }
    .mini-cards-row {
      display: flex;
      gap: 8px;
      margin-top: 10px;
    }
    .mini-card {
      flex: 1;
      height: 28px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    /* Ambient Lighting Overlays */
    .ambient-cyan-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 1400px;
      height: 800px;
      background: radial-gradient(circle, rgba(0, 180, 216, 0.28) 0%, transparent 70%);
      filter: blur(100px);
      pointer-events: none;
      z-index: 2;
    }
    .dot-matrix-overlay {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(#00b4d8 1.5px, transparent 1.5px);
      background-size: 36px 36px;
      opacity: 0.18;
      pointer-events: none;
      z-index: 3;
    }

    /* Top Global Header Bar on Slides */
    .slide-header {
      height: 90px;
      padding: 0 70px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(0, 180, 216, 0.2);
      background: rgba(3, 8, 18, 0.88);
      backdrop-filter: blur(12px);
      z-index: 20;
    }
    .brand-logo-img {
      height: 48px;
      object-fit: contain;
    }
    .header-category-badge {
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.18em;
      color: #00b4d8;
      background: rgba(0, 180, 216, 0.1);
      border: 1px solid rgba(0, 180, 216, 0.3);
      padding: 8px 20px;
      border-radius: 999px;
      text-transform: uppercase;
    }
    .header-info-tag {
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      color: #94a3b8;
      letter-spacing: 0.05em;
    }

    /* Bottom Global Footer Bar */
    .slide-footer {
      height: 50px;
      padding: 0 70px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      font-family: 'Space Mono', monospace;
      font-size: 12px;
      color: #64748b;
      letter-spacing: 0.08em;
      background: #030812;
      z-index: 20;
    }

    /* Hero Center Stage Container */
    .hero-center-stage {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 60px 100px;
      position: relative;
      z-index: 10;
    }
    .hero-pill-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: rgba(0, 180, 216, 0.12);
      border: 1px solid rgba(0, 180, 216, 0.4);
      padding: 9px 24px;
      border-radius: 999px;
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      letter-spacing: 0.18em;
      color: #00b4d8;
      text-transform: uppercase;
      margin-bottom: 24px;
    }
    .cyan-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #00b4d8;
      box-shadow: 0 0 10px #00b4d8;
    }
    .hero-main-title {
      font-family: 'Outfit', sans-serif;
      font-size: 70px;
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: -0.025em;
      color: #ffffff;
      max-width: 1200px;
    }
    .text-cyan {
      color: #00b4d8;
    }
    .hero-subtitle {
      font-size: 20px;
      color: #cbd5e1;
      font-weight: 300;
      max-width: 920px;
      line-height: 1.65;
      margin-top: 22px;
    }
    .hero-buttons-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      margin-top: 32px;
    }
    .btn-cyan {
      background: #00b4d8;
      color: #ffffff;
      padding: 15px 36px;
      border-radius: 999px;
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      box-shadow: 0 4px 25px rgba(0, 180, 216, 0.45);
    }
    .btn-glass {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #ffffff;
      padding: 15px 36px;
      border-radius: 999px;
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      backdrop-filter: blur(10px);
    }

    /* 4 Metrics Cards Grid */
    .hero-metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      width: 100%;
      max-width: 1200px;
      margin-top: 40px;
      text-align: left;
    }
    .metric-card {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(51, 65, 85, 0.9);
      border-radius: 16px;
      padding: 20px 24px;
      backdrop-filter: blur(12px);
    }
    .metric-title {
      font-family: 'Space Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      color: #00b4d8;
      letter-spacing: 0.08em;
    }
    .metric-desc {
      font-size: 13px;
      color: #94a3b8;
      margin-top: 6px;
      line-height: 1.5;
    }

    /* ==================== CASE STUDY SLIDES WITH FULL TOP & BOTTOM SHADES ==================== */
    .image-showcase-container {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 70px 30px 70px;
      position: relative;
    }
    .image-frame-card {
      width: 100%;
      height: 100%;
      border-radius: 18px;
      overflow: hidden;
      position: relative;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
      border: 1px solid rgba(0, 180, 216, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      background: #000000;
    }
    .showcase-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    /* FULL-WIDTH TOP DARK SHADE: Masks MADEBYC DESIGN, BRANDING, and all legacy header text */
    .showcase-top-shade {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 100px;
      background: linear-gradient(to bottom, #030812 0%, #030812 52%, rgba(3, 8, 18, 0.94) 75%, transparent 100%);
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding: 20px 36px 0 36px;
      z-index: 15;
    }
    .top-shade-left {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(3, 8, 18, 0.95);
      border: 1px solid rgba(0, 180, 216, 0.4);
      padding: 7px 18px;
      border-radius: 999px;
      backdrop-filter: blur(8px);
    }
    .top-shade-label {
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.15em;
      color: #00b4d8;
      text-transform: uppercase;
    }
    .watermark-cover-pill {
      background: rgba(3, 8, 18, 0.96);
      border: 1px solid rgba(0, 180, 216, 0.6);
      backdrop-filter: blur(8px);
      padding: 7px 20px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.15em;
      color: #38bdf8;
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.7);
    }

    /* FULL-WIDTH BOTTOM METADATA SHADE */
    .showcase-info-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(to top, #030812 0%, rgba(3, 8, 18, 0.98) 60%, rgba(3, 8, 18, 0.85) 85%, transparent 100%);
      padding: 35px 40px 22px 40px;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      z-index: 15;
    }
    .showcase-title-box h4 {
      font-family: 'Outfit', sans-serif;
      font-size: 26px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 4px;
    }
    .showcase-title-box p {
      font-size: 14px;
      color: #cbd5e1;
    }
    .showcase-meta-tags {
      display: flex;
      gap: 10px;
    }
    .meta-tag {
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      background: rgba(0, 180, 216, 0.15);
      color: #38bdf8;
      border: 1px solid rgba(0, 180, 216, 0.35);
      padding: 5px 14px;
      border-radius: 6px;
    }

    /* 4-Pillars Hero Layout on Slide 2 */
    .pillars-hero-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      width: 100%;
      max-width: 1400px;
      margin-top: 40px;
      text-align: left;
    }
    .pillar-glass-card {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(51, 65, 85, 0.9);
      border-radius: 18px;
      padding: 30px;
      backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    }
    .pillar-num {
      font-family: 'Space Mono', monospace;
      font-size: 12px;
      color: #00b4d8;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .pillar-title {
      font-family: 'Outfit', sans-serif;
      font-size: 22px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 10px;
    }
    .pillar-desc {
      font-size: 14px;
      color: #94a3b8;
      line-height: 1.6;
    }

    /* 3 Deliverables Hero Layout on Slide 24 */
    .deliverables-hero-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 28px;
      width: 100%;
      max-width: 1400px;
      margin-top: 40px;
      text-align: left;
    }
    .deliverable-glass-card {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(51, 65, 85, 0.9);
      border-radius: 18px;
      padding: 34px;
      backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    }
  </style>
</head>
<body>

  <!-- ==================== SLIDE 1: MASTER COVER (SUBPAGE HERO STYLE) ==================== -->
  <div class="slide">
    ${renderKineticCanvasBg()}

    <div class="slide-header" style="border: none; background: transparent;">
      <img src="${logoDarkBg}" alt="Grand Designs" class="brand-logo-img">
      <div class="header-category-badge">VOLUME 02 · BRAND ARCHITECTURE &amp; PACKAGING</div>
      <div class="header-info-tag">HOUSTON, TX · USA</div>
    </div>

    <div class="hero-center-stage">
      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>HOLISTIC IDENTITY &amp; PACKAGING SYSTEMS</span>
      </div>

      <h1 class="hero-main-title">
        Holistic Brand Systems &amp; <span class="text-cyan">Packaging Architecture.</span>
      </h1>

      <p class="hero-subtitle">
        An exhaustive presentation of enterprise brand identity systems, custom structural dielines, luxury canister suites, and physical touchpoints engineered by Grand Designs.
      </p>

      <div class="hero-buttons-row">
        <div class="btn-cyan">EXPLORE 21 CASE STUDIES ↓</div>
        <div class="btn-glass">REQUEST PACKAGING ESTIMATE →</div>
      </div>

      <div class="hero-metrics-grid">
        <div class="metric-card">
          <div class="metric-title">01 / STRUCTURAL DIELINES</div>
          <div class="metric-desc">Precision vector dielines with accurate cut, score &amp; fold specifications.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">02 / TACTILE MATERIALITY</div>
          <div class="metric-desc">Spot UV, metallic foil stamping, emboss masks &amp; sustainable substrates.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">03 / HARMONIZED SYSTEMS</div>
          <div class="metric-desc">Pantone, CMYK &amp; RGB color matching across retail, print &amp; digital.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">04 / BRAND GOVERNANCE</div>
          <div class="metric-desc">Exhaustive brand guideline manuals ensuring flawless vendor execution.</div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>DIGITAL PLATFORM: granddiesigns.com</span>
      <span>PAGE 01</span>
    </div>
  </div>

  <!-- ==================== SLIDE 2: STUDIO PHILOSOPHY (SUBPAGE HERO STYLE) ==================== -->
  <div class="slide">
    ${renderKineticCanvasBg()}

    <div class="slide-header" style="border: none; background: transparent;">
      <img src="${logoDarkBg}" alt="Grand Designs" class="brand-logo-img">
      <div class="header-category-badge">METHODOLOGY &amp; PHILOSOPHY</div>
      <div class="header-info-tag">SECTION 01 / 04</div>
    </div>

    <div class="hero-center-stage">
      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>THE STRATEGIC BLUEPRINT</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 60px;">
        Holistic Identities Built to <span class="text-cyan">Scale Commercially.</span>
      </h2>

      <p class="hero-subtitle">
        At <strong>Grand Designs</strong>, brand identity transcends the logo. It is a comprehensive visual ecosystem spanning tactile materials, unboxing choreography, spatial retail experiences, and digital platforms.
      </p>

      <div class="pillars-hero-grid">
        <div class="pillar-glass-card">
          <div class="pillar-num">01 / RESONANCE</div>
          <div class="pillar-title">Distinctive Personality</div>
          <div class="pillar-desc">Custom typography, bespoke brand marks, and rich storytelling tailored precisely to your brand's market positioning.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">02 / PACKAGING</div>
          <div class="pillar-title">Packaging &amp; Dielines</div>
          <div class="pillar-desc">Production-ready structural dielines, gold foil stamp specifications, embossing depths, and eco-friendly substrates.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">03 / COHESION</div>
          <div class="pillar-title">Omnichannel Cohesion</div>
          <div class="pillar-desc">Harmonized color models (Pantone, CMYK, RGB), scalable pattern engines, and uniform stationery systems.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">04 / GOVERNANCE</div>
          <div class="pillar-title">Brand Standards Manual</div>
          <div class="pillar-desc">Exhaustive brand guideline documents ensuring your internal team and external vendors execute with zero brand drift.</div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>CONFIDENTIAL CLIENT SHOWCASE</span>
      <span>PAGE 02</span>
    </div>
  </div>

  <!-- ==================== SLIDES 3 TO 23: 21 CASE STUDIES (SLIDE 3 IS OFFICIAL BANNER) ==================== -->
  ${biSlideData.map((imgBase64, index) => {
    const meta = biSlideMeta[index];
    const pageNum = (index + 3).toString().padStart(2, '0');
    return `
    <div class="slide">
      <div class="slide-header">
        <img src="${logoDarkBg}" alt="Grand Designs" class="brand-logo-img">
        <div class="header-category-badge">${meta.category}</div>
        <div class="header-info-tag">${meta.ref}</div>
      </div>

      <div class="image-showcase-container">
        <div class="image-frame-card">
          <img src="${imgBase64}" alt="${meta.title}" class="showcase-img">
          
          <!-- FULL-WIDTH TOP DARK SHADE: Masks MADEBYC DESIGN, BRANDING, and all legacy header text -->
          <div class="showcase-top-shade">
            <div class="top-shade-left">
              <span class="cyan-dot"></span>
              <span class="top-shade-label">GRAND DESIGNS · BRAND IDENTITY ARCHIVE</span>
            </div>
            <div class="watermark-cover-pill">
              <span class="cyan-dot"></span>
              <span>GRAND DESIGNS BRAND IDENTITY</span>
            </div>
          </div>

          <!-- FULL-WIDTH BOTTOM METADATA SHADE -->
          <div class="showcase-info-bar">
            <div class="showcase-title-box">
              <h4>${meta.title}</h4>
              <p>${meta.desc}</p>
            </div>
            <div class="showcase-meta-tags">
              ${meta.tags.map(t => `<span class="meta-tag">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="slide-footer">
        <span>GRAND DESIGNS · HOUSTON, TX</span>
        <span>${meta.ref}</span>
        <span>PAGE ${pageNum}</span>
      </div>
    </div>
    `;
  }).join('')}

  <!-- ==================== SLIDE 24: PRODUCTION STANDARDS (SUBPAGE HERO STYLE) ==================== -->
  <div class="slide">
    ${renderKineticCanvasBg()}

    <div class="slide-header" style="border: none; background: transparent;">
      <img src="${logoDarkBg}" alt="Grand Designs" class="brand-logo-img">
      <div class="header-category-badge">TECHNICAL SPECIFICATIONS</div>
      <div class="header-info-tag">PRODUCTION SUITE</div>
    </div>

    <div class="hero-center-stage">
      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>ENTERPRISE STANDARDS</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 58px;">
        What We Ship in Every <span class="text-cyan">Brand Identity System.</span>
      </h2>

      <p class="hero-subtitle">
        Every brand identity system designed by Grand Designs is delivered in a complete, turnkey enterprise asset package prepared for commercial manufacturing and print vendors.
      </p>

      <div class="deliverables-hero-grid">
        <div class="deliverable-glass-card">
          <div class="pillar-num">01 / PRODUCTION FILES</div>
          <div class="pillar-title">Native Print Formats</div>
          <div class="pillar-desc">
            Native Adobe Illustrator (.AI), vector PDF, high-res TIFF, EPS, and transparent PNG bundles prepared with CMYK color profiles, bleeds, and crop marks.
          </div>
        </div>

        <div class="deliverable-glass-card">
          <div class="pillar-num">02 / PACKAGING DIELINES</div>
          <div class="pillar-title">Structural Dieline Blueprints</div>
          <div class="pillar-desc">
            Accurate vector structural dielines with distinct cut lines, crease lines, foil stamp layers, spot UV masks, and embossing depth coordinates.
          </div>
        </div>

        <div class="deliverable-glass-card">
          <div class="pillar-num">03 / BRAND MANUAL</div>
          <div class="pillar-title">Brand Standards Manual</div>
          <div class="pillar-desc">
            Exhaustive 40+ page brand manual detailing clear-space rules, minimum reproduction sizes, color formulas (Pantone, HEX, RGB, CMYK), and typography rules.
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>PRODUCTION STANDARDS &amp; DELIVERABLES</span>
      <span>PAGE 24</span>
    </div>
  </div>

  <!-- ==================== SLIDE 25: CLOSING CTA (SUBPAGE HERO STYLE) ==================== -->
  <div class="slide">
    ${renderKineticCanvasBg()}

    <div class="slide-header" style="border: none; background: transparent;">
      <img src="${logoDarkBg}" alt="Grand Designs" class="brand-logo-img">
      <div class="header-category-badge">DIRECT CONSULTATION</div>
      <div class="header-info-tag">granddiesigns.com</div>
    </div>

    <div class="hero-center-stage">
      <img src="${logoDarkBg}" alt="Grand Designs" style="height: 90px; object-fit: contain; margin-bottom: 24px;">

      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>START YOUR BRAND TRANSFORMATION</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 64px;">
        Ready to Bring Your Brand <span class="text-cyan">Vision to Life?</span>
      </h2>

      <p class="hero-subtitle">
        Partner with Grand Designs for world-class brand identity architecture, custom packaging dielines, and turnkey corporate guidelines that build enterprise value.
      </p>

      <div class="hero-buttons-row" style="margin-top: 36px;">
        <div class="btn-cyan">SCHEDULE CONSULTATION · granddiesigns.com</div>
        <div class="btn-glass">HOUSTON HEADQUARTERS · TEXAS, USA</div>
      </div>

      <div class="hero-metrics-grid" style="margin-top: 45px; grid-template-columns: repeat(3, 1fr);">
        <div class="metric-card" style="text-align: center;">
          <div class="metric-title">STUDIO LOCATION</div>
          <div class="metric-desc" style="color: #ffffff; font-size: 15px; font-weight: 600;">Houston, Texas, USA</div>
        </div>
        <div class="metric-card" style="text-align: center;">
          <div class="metric-title">DIGITAL PLATFORM</div>
          <div class="metric-desc" style="color: #ffffff; font-size: 15px; font-weight: 600;">granddiesigns.com</div>
        </div>
        <div class="metric-card" style="text-align: center;">
          <div class="metric-title">DIRECT INQUIRIES</div>
          <div class="metric-desc" style="color: #ffffff; font-size: 15px; font-weight: 600;">granddiesigns.com/contact</div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>© 2026 GRAND DESIGNS · CONFIDENTIAL AGENCY PRESENTATION DECK</span>
      <span>PAGE 25</span>
    </div>
  </div>

</body>
</html>`;

const tempHtmlPath = path.join(rootDir, 'Portfolio', 'temp_brand_identity_portfolio.html');
const outputPdfPath = path.join(rootDir, 'Portfolio', 'Grand_Designs_Brand_Identity_Portfolio.pdf');

fs.writeFileSync(tempHtmlPath, htmlContent, 'utf-8');
console.log('HTML presentation written to:', tempHtmlPath);

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
if (!fs.existsSync(edgePath)) {
  console.error('Edge executable not found at:', edgePath);
  process.exit(1);
}

console.log('Rendering PDF via Headless Microsoft Edge...');
const cmd = `"${edgePath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "file:///${tempHtmlPath.replace(/\\\\/g, '/')}"`;

try {
  execSync(cmd, { stdio: 'inherit' });
  console.log('SUCCESS! PDF created at:', outputPdfPath);
  
  if (fs.existsSync(outputPdfPath)) {
    const stats = fs.statSync(outputPdfPath);
    console.log(`PDF File Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
  }
} catch (err) {
  console.error('Error rendering PDF:', err);
}
