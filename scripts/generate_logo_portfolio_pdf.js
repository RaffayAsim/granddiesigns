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

// 8 Logoport slides in deliberate order:
// Slide 3 is the OFFICIAL BANNER HEADING (1b38c6: /03 Logo Folio LOGO COLLECTION)
// followed by all 7 case studies!
const logoSlideFiles = [
  '1b38c6254452757.6a843e6aacc13.webp', // SLIDE 3: /03 Logo Folio LOGO COLLECTION (BANNER SLIDE)
  'c3f136254452757.6a843e6aad0b0.webp', // SLIDE 4: Character Mascot Overview
  '6e7254254452757.6a843e6aae80e.webp', // SLIDE 5: Character Marks & Expressions
  '820662254452757.6a843e6aaece3.webp', // SLIDE 6: Koko de Bagel, OHNANA, Little a cafe, Heffee
  'c82b1e254452757.6a843e6aaf14d.webp', // SLIDE 7: SOUL Pilates Silhouette
  'c7bdd3254452757.6a843e6aaf565.webp', // SLIDE 8: SOUL Pilates 3D Metal & Lightbox
  'f7a3a1254452757.6a843e6ab1d2c.webp', // SLIDE 9: Starry Studio Monogram Facade
  '2bd971254452757.6a843e6ab0d6c.webp'  // SLIDE 10: Déare Privé Luxury Crest & Embroidery
].map(f => getBase64Image(path.join(rootDir, 'Portfolio', 'Logoport', f)));

const caseStudyMeta = [
  {
    category: 'COLLECTION SHOWCASE · VOLUME 01 BANNER',
    ref: 'SECTION REF: GD-LOG-00',
    title: 'Logo Folio · Master Brand Symbol Architecture',
    desc: 'The official collection of bespoke marks, character mascots, and high-fashion heraldic crests.',
    tags: ['LOGO COLLECTION', 'FOLIO INTRO', 'BRAND ARCHITECTURE']
  },
  {
    category: 'CASE STUDY 01 · MASCOT &amp; CHARACTER IDENTITY',
    ref: 'PROJECT REF: GD-LOG-01',
    title: 'Artisan Character Mascots · Playful Brand Marks',
    desc: 'Bespoke character-driven identity design engineered for high recall across mobile, packaging, and merchandise.',
    tags: ['MASCOT DESIGN', 'CHARACTER BRANDING', 'VECTOR ART']
  },
  {
    category: 'CASE STUDY 01 · MASCOT SYSTEM ARCHITECTURE',
    ref: 'PROJECT REF: GD-LOG-02',
    title: 'Character Form &amp; Expression Architecture',
    desc: 'Structured expression variations, vector curves, and flexible brand lockups across light and dark backgrounds.',
    tags: ['EXPRESSION SUITE', 'MULTI-BACKGROUND', 'DYNAMIC LOCKUPS']
  },
  {
    category: 'CASE STUDY 01 · RETAIL &amp; HOSPITALITY MARKS',
    ref: 'PROJECT REF: GD-LOG-03',
    title: 'Koko de Bagel, OHNANA, Little a cafe &amp; Heffee',
    desc: 'Four distinctive culinary and café identities engineered with charming narrative warmth and commercial appeal.',
    tags: ['CULINARY MARKS', 'COFFEE &amp; BAKERY', 'RETAIL IDENTITY']
  },
  {
    category: 'CASE STUDY 02 · LUXURY WELLNESS &amp; FITNESS',
    ref: 'PROJECT REF: GD-LOG-04',
    title: 'SOUL Pilates · Kinetic Human Silhouette Mark',
    desc: 'Harmonious geometric curves capturing flow, balance, and human motion in a timeless minimalist silhouette.',
    tags: ['WELLNESS IDENTITY', 'KINETIC SILHOUETTE', 'MINIMALIST LUXURY']
  },
  {
    category: 'CASE STUDY 02 · 3D SIGNAGE &amp; EMBODIMENT',
    ref: 'PROJECT REF: GD-LOG-05',
    title: 'SOUL Pilates · 3D Brushed Metal &amp; Architectural Signage',
    desc: 'Physical manifestation featuring precision-cut satin brass letters, halo LED lighting, and lightbox framing.',
    tags: ['ARCHITECTURAL SIGNAGE', '3D METAL FABRICATION', 'LIGHTBOX SUITE']
  },
  {
    category: 'CASE STUDY 03 · HAUTE MONOGRAM &amp; APPAREL',
    ref: 'PROJECT REF: GD-LOG-06',
    title: 'Starry Studio · Gold Monogram &amp; Retail Facade',
    desc: 'Elegant script ligature monogram paired with gold leaf window vinyl and boutique storefront architecture.',
    tags: ['SCRIPT MONOGRAM', 'GOLD LEAF APPAREL', 'BOUTIQUE SIGNAGE']
  },
  {
    category: 'CASE STUDY 04 · HAUTE COUTURE EMBROIDERY',
    ref: 'PROJECT REF: GD-LOG-07',
    title: 'Déare Privé · Luxury Symmetry Crest &amp; Embroidery Suite',
    desc: 'Regal heraldic crest with intricate monogram detailing, embossed letterpress stationery, and metallic thread embroidery.',
    tags: ['HERALDIC CREST', 'HAUTE EMBROIDERY', 'LUXURY PACKAGING']
  }
];

// Lightweight, pure vector & CSS kinetic canvas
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
  <title>Grand Designs — Logo Design &amp; Brand Marks Portfolio</title>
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
      font-size: 72px;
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

    /* FULL-WIDTH TOP DARK SHADE: Masks MADEBYC DESIGN, LOGO DESIGN, and all legacy header text */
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

    /* 3 Deliverables Hero Layout on Slide 11 */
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
      <div class="header-category-badge">VOLUME 01 · BESPOKE LOGO ARCHITECTURE</div>
      <div class="header-info-tag">HOUSTON, TX · USA</div>
    </div>

    <div class="hero-center-stage">
      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>CUSTOM BRAND ARCHITECTURE &amp; IDENTITY DESIGN</span>
      </div>

      <h1 class="hero-main-title">
        Engineering Marks That Turn Vision Into <span class="text-cyan">Market Leaders.</span>
      </h1>

      <p class="hero-subtitle">
        A curated compendium of bespoke visual identities, illustrated mascot marks, luxury monograms, and architectural signage engineered by Grand Designs. Built for infinite scale and commercial authority.
      </p>

      <div class="hero-buttons-row">
        <div class="btn-cyan">EXPLORE REAL CASE STUDIES ↓</div>
        <div class="btn-glass">REQUEST CUSTOM ESTIMATE →</div>
      </div>

      <div class="hero-metrics-grid">
        <div class="metric-card">
          <div class="metric-title">01 / VECTOR GEOMETRY</div>
          <div class="metric-desc">Constructed on mathematical golden-ratio grids and pristine bezier curves.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">02 / 100% CUSTOM CRAFT</div>
          <div class="metric-desc">Zero templates. Pure original artistic direction tailored to your market.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">03 / FULL IP OWNERSHIP</div>
          <div class="metric-desc">Complete legal transfer of all intellectual property, trademarks &amp; source files.</div>
        </div>
        <div class="metric-card">
          <div class="metric-title">04 / ENTERPRISE PRODUCTION</div>
          <div class="metric-desc">Native AI, EPS, SVG, transparent PNGs, monochrome &amp; brand guidelines.</div>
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
      <div class="header-info-tag">SECTION 01 / 05</div>
    </div>

    <div class="hero-center-stage">
      <div class="hero-pill-badge">
        <span class="cyan-dot"></span>
        <span>THE CREATIVE BLUEPRINT</span>
      </div>

      <h2 class="hero-main-title" style="font-size: 60px;">
        Architecting Marks That <span class="text-cyan">Command Authority.</span>
      </h2>

      <p class="hero-subtitle">
        At <strong>Grand Designs</strong>, a logo is never just a graphic. It is the visual anchor of an entire commercial enterprise, designed to bridge creative artistry with unmistakable commercial clarity.
      </p>

      <div class="pillars-hero-grid">
        <div class="pillar-glass-card">
          <div class="pillar-num">01 / GEOMETRY</div>
          <div class="pillar-title">Precision Vector Grid</div>
          <div class="pillar-desc">Mathematically balanced kerning and pure bezier vector geometry ensuring pristine fidelity at any magnification.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">02 / SCALE</div>
          <div class="pillar-title">Omni-Scale Fidelity</div>
          <div class="pillar-desc">Engineered to hold structural clarity whether rendered as a 16px favicon or debossed into a 10-foot architectural sign.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">03 / STORY</div>
          <div class="pillar-title">Distinctive Soul</div>
          <div class="pillar-desc">From playful character mascots to ultra-refined haute luxury monograms, we capture the exact emotional essence of your brand.</div>
        </div>
        <div class="pillar-glass-card">
          <div class="pillar-num">04 / ASSETS</div>
          <div class="pillar-title">Production Toolkits</div>
          <div class="pillar-desc">Complete source bundles: native vector (.AI, .SVG, .EPS), transparent PNGs, monochrome palettes, and brand manuals.</div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>CONFIDENTIAL CLIENT SHOWCASE</span>
      <span>PAGE 02</span>
    </div>
  </div>

  <!-- ==================== SLIDES 3 TO 10: 8 CASE STUDIES (SLIDE 3 IS OFFICIAL BANNER) ==================== -->
  ${logoSlideFiles.map((imgBase64, index) => {
    const meta = caseStudyMeta[index];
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
          
          <!-- FULL-WIDTH TOP DARK SHADE: Masks MADEBYC DESIGN, LOGO DESIGN, and all legacy header text -->
          <div class="showcase-top-shade">
            <div class="top-shade-left">
              <span class="cyan-dot"></span>
              <span class="top-shade-label">GRAND DESIGNS · LOGO ARCHITECTURE</span>
            </div>
            <div class="watermark-cover-pill">
              <span class="cyan-dot"></span>
              <span>GRAND DESIGNS OFFICIAL ARCHIVE</span>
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

  <!-- ==================== SLIDE 11: DELIVERABLES (SUBPAGE HERO STYLE) ==================== -->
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
        Every logo designed by Grand Designs is delivered in a complete, turnkey enterprise asset package ready for immediate digital deployment and architectural fabrication.
      </p>

      <div class="deliverables-hero-grid">
        <div class="deliverable-glass-card">
          <div class="pillar-num">01 / VECTOR FORMATS</div>
          <div class="pillar-title">Native Master Vectors</div>
          <div class="pillar-desc">
            Raw vector master files in Adobe Illustrator (.AI), EPS, and SVG. Fully outlined typography and paths for infinite billboard and packaging scaling.
          </div>
        </div>

        <div class="deliverable-glass-card">
          <div class="pillar-num">02 / COLOR SYSTEMS</div>
          <div class="pillar-title">Pantone &amp; Digital Color</div>
          <div class="pillar-desc">
            Strict Pantone matching system (PMS) for flawless physical printing, CMYK offset printing specs, and calibrated RGB/HEX codes for retina screens.
          </div>
        </div>

        <div class="deliverable-glass-card">
          <div class="pillar-num">03 / BRAND MANUAL</div>
          <div class="pillar-title">Brand Standards Manual</div>
          <div class="pillar-desc">
            Comprehensive brand guidelines covering clear-space margins, minimum size thresholds, dark/light contrast rules, and typography pairings.
          </div>
        </div>
      </div>
    </div>

    <div class="slide-footer" style="border: none; background: transparent;">
      <span>GRAND DESIGNS · HOUSTON, TX</span>
      <span>PRODUCTION STANDARDS &amp; DELIVERABLES</span>
      <span>PAGE 11</span>
    </div>
  </div>

  <!-- ==================== SLIDE 12: CLOSING CTA (SUBPAGE HERO STYLE) ==================== -->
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
        Ready to Build a Brand That <span class="text-cyan">Stands Out?</span>
      </h2>

      <p class="hero-subtitle">
        Partner with Grand Designs for world-class logo architecture, custom brand identity systems, and commercial design that drives lasting valuation.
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
      <span>PAGE 12</span>
    </div>
  </div>

</body>
</html>`;

const tempHtmlPath = path.join(rootDir, 'Portfolio', 'temp_logo_portfolio.html');
const outputPdfPath = path.join(rootDir, 'Portfolio', 'Grand_Designs_Logo_Portfolio.pdf');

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
