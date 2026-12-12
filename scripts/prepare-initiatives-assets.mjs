import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ART_DIR =
  'C:\\Users\\THINK PAD\\.gemini\\antigravity\\brain\\0d9bdc56-ffc4-4477-bea2-6cfaa43db534';
const OUT_DIR = path.resolve(process.cwd(), 'public', 'assets');

fs.mkdirSync(OUT_DIR, { recursive: true });

async function cropAndSave(srcPath, destName, leftP, topP, widthP, heightP, w, h, pos = 'top') {
  const m = await sharp(srcPath).metadata();
  await sharp(srcPath)
    .extract({
      left: Math.round(m.width * leftP),
      top: Math.round(m.height * topP),
      width: Math.round(m.width * widthP),
      height: Math.round(m.height * heightP),
    })
    .resize(w, h, { fit: 'cover', position: pos })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, destName));
}

async function run() {
  await sharp(path.join(ART_DIR, 'blog_3_1796386327288.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-education.jpg'));

  await sharp(path.join(ART_DIR, 'blog_4_1796386337583.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-employment.jpg'));

  await sharp(path.join(ART_DIR, 'blog_5_1796386353170.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-skills.jpg'));

  await sharp(path.join(ART_DIR, 'promo_women_1796386292157.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-women.jpg'));

  await sharp(path.join(ART_DIR, 'promo_rural_1796386327308.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-rural.jpg'));

  // Schemes Help Desk (villagers reviewing schemes with facilitator at Gyan Kendra)
  await cropAndSave(
    path.join(ART_DIR, 'promo_rural_1796386304394.jpg'),
    'init-schemes.jpg',
    0.04,
    0.34,
    0.42,
    0.56,
    800,
    440,
    'center'
  );

  // Entrepreneurship (youth planning startup & business ideas together)
  await cropAndSave(
    path.join(ART_DIR, 'hero_youth_banner_1796386285332.jpg'),
    'init-enterprise.jpg',
    0.4,
    0.2,
    0.58,
    0.78,
    800,
    440,
    'center'
  );

  // Youth Leadership (youth united overlooking sunlit hills)
  await sharp(path.join(OUT_DIR, 'cta-sunset.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-youth.jpg'));

  // Featured Campaign #2 yellow-helmet skilled technician crop from hero-youth.png (clean single subject showing shoulder strap)
  await cropAndSave(
    path.join(OUT_DIR, 'hero-youth.png'),
    'campaign-skill.jpg',
    0.432,
    0.15,
    0.168,
    0.74,
    520,
    640,
    'top'
  );

  // Success Stories clean single-subject portraits
  await cropAndSave(
    path.join(OUT_DIR, 'hero-youth.png'),
    'story-amit.jpg',
    0.075,
    0.08,
    0.195,
    0.58,
    420,
    420,
    'top'
  );
  await cropAndSave(
    path.join(OUT_DIR, 'hero-youth.png'),
    'story-rekha.jpg',
    0.575,
    0.32,
    0.20,
    0.54,
    420,
    420,
    'top'
  );

  // Editorial Legal Awareness graphic (mahogany judge gavel & brass justice scales)
  const legalSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="440" viewBox="0 0 800 440">
    <defs>
      <linearGradient id="bgL" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FEF3C7"/>
        <stop offset="55%" stop-color="#FDE68A"/>
        <stop offset="100%" stop-color="#D97706"/>
      </linearGradient>
      <radialGradient id="sunG" cx="0.28" cy="0.3" r="0.65">
        <stop offset="0%" stop-color="#FFFBEB" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#78350F"/>
        <stop offset="50%" stop-color="#451A03"/>
        <stop offset="100%" stop-color="#270E02"/>
      </linearGradient>
      <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDE047"/>
        <stop offset="50%" stop-color="#D97706"/>
        <stop offset="100%" stop-color="#92400E"/>
      </linearGradient>
    </defs>
    <rect width="800" height="440" fill="url(#bgL)"/>
    <rect width="800" height="440" fill="url(#sunG)"/>
    <rect x="0" y="340" width="800" height="100" fill="#92400E" fill-opacity="0.28"/>
    <ellipse cx="265" cy="356" rx="95" ry="22" fill="#3B1706"/>
    <ellipse cx="265" cy="340" rx="92" ry="20" fill="url(#wood)" stroke="#B45309" stroke-width="2"/>
    <g transform="translate(250,245) rotate(-24)">
      <rect x="0" y="28" width="220" height="18" rx="9" fill="url(#wood)"/>
      <rect x="-36" y="-4" width="88" height="74" rx="10" fill="url(#wood)" stroke="#D97706" stroke-width="2"/>
      <rect x="-22" y="-4" width="12" height="74" fill="url(#brass)"/>
      <rect x="22" y="-4" width="12" height="74" fill="url(#brass)"/>
    </g>
    <g transform="translate(545,85)">
      <rect x="-10" y="245" width="140" height="18" rx="6" fill="url(#brass)"/>
      <rect x="15" y="230" width="90" height="18" rx="6" fill="#B45309"/>
      <rect x="54" y="20" width="12" height="215" rx="5" fill="url(#brass)"/>
      <circle cx="60" cy="16" r="13" fill="#FDE047" stroke="#B45309" stroke-width="3"/>
      <path d="M-60 55 Q60 28 180 55" fill="none" stroke="url(#brass)" stroke-width="10" stroke-linecap="round"/>
      <line x1="-52" y1="55" x2="-92" y2="165" stroke="#92400E" stroke-width="2.5"/>
      <line x1="-52" y1="55" x2="-12" y2="165" stroke="#92400E" stroke-width="2.5"/>
      <path d="M-100 165 Q-52 198 -4 165 Z" fill="url(#brass)" stroke="#92400E" stroke-width="2"/>
      <line x1="172" y1="55" x2="132" y2="165" stroke="#92400E" stroke-width="2.5"/>
      <line x1="172" y1="55" x2="212" y2="165" stroke="#92400E" stroke-width="2.5"/>
      <path d="M124 165 Q172 198 220 165 Z" fill="url(#brass)" stroke="#92400E" stroke-width="2"/>
    </g>
  </svg>`;
  await sharp(Buffer.from(legalSvg)).jpeg({ quality: 92 }).toFile(path.join(OUT_DIR, 'init-legal.jpg'));

  // Health Initiative visual: vibrant rural community awareness camp photo (from blog_1 community hall)
  // Wait: blog_1_1796386303219.jpg is a bright sunlit rural community awareness & wellness session!
  await sharp(path.join(ART_DIR, 'blog_1_1796386303219.jpg'))
    .resize(800, 440, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 91 })
    .toFile(path.join(OUT_DIR, 'init-health.jpg'));

  console.log('✓ Prepared all Our Initiatives assets cleanly!');
}

run();
