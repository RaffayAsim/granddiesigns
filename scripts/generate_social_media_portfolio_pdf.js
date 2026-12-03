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

// 4 Social Media slides:
// Slide 3 is the OFFICIAL BANNER HEADING (17408d: SOCIAL MEDIA / PORTFOLIO / DROTIS)
// followed by the remaining 3 case study slides!
const smFilenames = [
  '46606e254452757.6a843e6aae284.webp', // SLIDE 3: /04 SOCIAL MEDIA BANNER SLIDE
  '17408d254452757.6a843e6aad9a7.webp', // SLIDE 4: Drotis Haircare Performance Creative Suite
  'f05e77254452757.6a843e6ab1226.webp', // SLIDE 5: Curated 9-Grid Aesthetic Strategy
  '0e9101254452757.6a843e6ab17f2.webp'  // SLIDE 6: Interactive Stories & Social Launch
];

const smSlideData = smFilenames.map(f => getBase64Image(path.join(rootDir, 'Portfolio', 'Social Media', f)));

const smSlideMeta = [
  {
    category: 'COLLECTION SHOWCASE · VOLUME 03 BANNER',
    ref: 'SECTION REF: GD-SOC-00',
    title: 'Social Media &amp; Performance Creative Architecture',
    desc: 'The official collection of omnichannel social ad sets, Instagram feed curation, and mobile conversion funnels.',
    tags: ['SOCIAL MEDIA', 'FOLIO INTRO', 'PAID CAMPAIGNS']
  },
  {
    category: 'CASE STUDY 01 · PERFORMANCE AD CAROUSEL',
    ref: 'PROJECT REF: GD-SOC-01',
    title: 'Drotis Haircare · High-CTR Paid Ad Creative Suite',
    desc: 'Direct-response social ads featuring product benefits, ingredient highlights, and conversion-optimized call-to-actions.',
    tags: ['PAID SOCIAL ADS', 'CAROUSEL ASSETS', 'CONVERSION OPTIMIZATION']
  },
  {
    category: 'CASE STUDY 02 · EDITORIAL FEED ARCHITECTURE',
    ref: 'PROJECT REF: GD-SOC-02',
    title: 'Drotis · Curated 9-Grid Aesthetic Strategy &amp; Curation',
    desc: 'Harmonized Instagram grid layout balancing editorial close-ups, product hero shots, and brand affirmations.',
    tags: ['FEED CURATION', '9-GRID ARCHITECTURE', 'CONTENT RHYTHM']
  },
  {
    category: 'CASE STUDY 03 · ENGAGEMENT &amp; STORY SYSTEMS',
    ref: 'PROJECT REF: GD-SOC-03',
    title: 'Drotis · Interactive Stories &amp; Social Launch Framework',
    desc: 'Mobile-optimized story frames, product drop countdowns, customer reviews, and lifestyle proof badges.',
    tags: ['9:16 STORY KITS', 'COMMUNITY ENGAGEMENT', 'LAUNCH CAMPAIGN']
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
  <title>Grand Designs — Social Media &amp; Performance Creative Architecture</title>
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
      max-width: 900px;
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

    /* FULL-WIDTH TOP DARK SHADE: Masks MADEBYC DESIGN, SOCIAL MEDIA, and all legacy header text */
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

    /* 3 Deliverables Hero Layout on Slide 7 */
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
      <div class="header-category-badge">VOLUME 03 · DIGITAL CREATIVE &amp; PERFORMANCE</div>
      <div class="header-info-tag">HOUSTON, TX · USA</div>
    </div>

    <div class="hero-center-stage">
      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>SOCIAL MEDIA &amp; PERFORMANCE CAMPAIGN ARCHITECTURE</span>
      </div>

      <h1 class="hero-main-title">
        High-Conversion <span class="text-cyan">Social Media Systems.</span>
      </h1>

      <p class="hero-subtitle">
        A strategic portfolio of performance-driven ad creatives, aesthetic Instagram grid architectures, and cohesive digital campaign systems engineered by Grand Designs.
      </p>

      <div class="hero-buttons-row">
        <div class="btn-cyan">EXPLORE CAMPAIGN CASES ↓</div>
        <div class="btn-glass">REQUEST SOCIAL AD ESTIMATE →</div>
      </div>

      <div class="hero-metrics-grid">
        <div class="metric-card">
          <div class="metric-title">01 / 3-SECOND HOOK</div>
          <div class="metric-desc">Thumb-stopping visual contrast and mobile feed typography.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">02 / 9-GRID RHYTHM</div>
          <div class="metric-desc">Cohesive aesthetic color rhythm converting viewers into followers.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">03 / HIGH-CTR PAID ADS</div>
          <div class="metric-desc">Optimized safe zones and high-conversion swipe-up / CTA cards.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">04 / MASTER FIGMA KITS</div>
          <div class="metric-desc">Turnkey editable design systems for rapid in-house content output.</div>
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
        <span>THE SOCIAL PLAYBOOK</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 60px;">
        Engineered for Engagement, <span class="text-cyan">Built for Conversion.</span>
      </h2>

      <p class="hero-subtitle">
        At <strong>Grand Designs</strong>, social media design is a high-velocity conversion engine designed to stop users mid-scroll, build deep brand affinity, and drive direct commercial action.
      </p>

      <div class="pillars-hero-grid">
        <div class="pillar-glass-card">
          <div class="pillar-num">01 / HOOK</div>
          <div class="pillar-title">Visual Impact</div>
          <div class="pillar-desc">Thumb-stopping visual contrast, bold typography, and immediate emotional payoff tailored to mobile feed environments.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">02 / UNIFORMITY</div>
          <div class="pillar-title">Grid &amp; Story Rhythm</div>
          <div class="pillar-desc">Cohesive color palettes, repeatable template architectures, and structured post rhythms that turn casual visitors into loyal followers.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">03 / CONVERSION</div>
          <div class="pillar-title">Performance Paid Ads</div>
          <div class="pillar-desc">High-CTR ad creatives built specifically for Meta, Instagram Stories/Reels, and TikTok ad algorithms with optimized CTA zones.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">04 / ASSETS</div>
          <div class="pillar-title">Production Systems</div>
          <div class="pillar-desc">Turnkey master Figma components, story stickers, highlight badges, and editable content kits for ongoing internal execution.</div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>CONFIDENTIAL CLIENT SHOWCASE</span>
      <span>PAGE 02</span>
    </div>
  </div>

  <!-- ==================== SLIDES 3 TO 6: 4 CASE STUDIES (SLIDE 3 IS OFFICIAL BANNER) ==================== -->
  ${smSlideData.map((imgBase64, index) => {
    const meta = smSlideMeta[index];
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
          
          <!-- FULL-WIDTH TOP DARK SHADE: Masks MADEBYC DESIGN, SOCIAL MEDIA, and all legacy header text -->
          <div class="showcase-top-shade">
            <div class="top-shade-left">
              <span class="cyan-dot"></span>
              <span class="top-shade-label">GRAND DESIGNS · DIGITAL STUDIO ARCHIVE</span>
            </div>
            <div class="watermark-cover-pill">
              <span class="cyan-dot"></span>
              <span>GRAND DESIGNS DIGITAL STUDIO</span>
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

  <!-- ==================== SLIDE 7: DELIVERABLES (SUBPAGE HERO STYLE) ==================== -->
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
        <span>TECHNICAL DELIVERABLES</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 58px;">
        What We Ship in Every <span class="text-cyan">Social Creative Kit.</span>
      </h2>

      <p class="hero-subtitle">
        Every campaign asset suite created by Grand Designs is delivered in full multi-resolution export formats with editable master toolkits.
      </p>

      <div class="deliverables-hero-grid">
        <div class="deliverable-glass-card">
          <div class="pillar-num">01 / RESOLUTIONS</div>
          <div class="pillar-title">Multi-Ratio Export Sets</div>
          <div class="pillar-desc">
            1080×1080px (1:1 Feed), 1080×1350px (4:5 Portrait Feed), and 1080×1920px (9:16 Full Screen Stories &amp; Reels) with platform safe-zone compliance.
          </div>
        </div>

        <div class="deliverable-glass-card">
          <div class="pillar-num">02 / FIGMA SYSTEMS</div>
          <div class="pillar-title">Master Figma Toolkits</div>
          <div class="pillar-desc">
            Pre-configured auto-layout component templates, customizable text tokens, responsive typography styles, and curated asset libraries.
          </div>
        </div>

        <div class="deliverable-glass-card">
          <div class="pillar-num">03 / CONVERSION</div>
          <div class="pillar-title">Paid Ad Optimization</div>
          <div class="pillar-desc">
            Safe-zone compliant layouts preventing UI overlaps, bold value proposition framing, and high-conversion swipe-up / CTA buttons.
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>PRODUCTION STANDARDS &amp; DELIVERABLES</span>
      <span>PAGE 07</span>
    </div>
  </div>

  <!-- ==================== SLIDE 8: CLOSING CTA (SUBPAGE HERO STYLE) ==================== -->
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
        <span>START YOUR DIGITAL TRANSFORMATION</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 64px;">
        Ready to Launch Your Next <span class="text-cyan">High-Impact Campaign?</span>
      </h2>

      <p class="hero-subtitle">
        Partner with Grand Designs for comprehensive social media identity systems, performance paid advertising creative, and curated feed aesthetics.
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
      <span>PAGE 08</span>
    </div>
  </div>

</body>
</html>`;

const tempHtmlPath = path.join(rootDir, 'Portfolio', 'temp_social_media_portfolio.html');
const outputPdfPath = path.join(rootDir, 'Portfolio', 'Grand_Designs_Social_Media_Portfolio.pdf');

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
