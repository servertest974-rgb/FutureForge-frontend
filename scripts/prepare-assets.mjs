import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'assets');
const ART_DIR = 'C:\\Users\\THINK PAD\\.gemini\\antigravity\\brain\\0d9bdc56-ffc4-4477-bea2-6cfaa43db534';

fs.mkdirSync(OUT_DIR, { recursive: true });

// 1. Clean tricolor orange/green rising sun & leaf emblem (logo.png)
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120">
  <circle cx="80" cy="40" r="21" fill="#F26522"/>
  <path d="M52 50 C60 22, 100 22, 108 50" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>
  <!-- Left green leaf / uplifting wing -->
  <path d="M18 96 C26 60, 56 44, 78 54 C62 66, 46 82, 34 102 Z" fill="#16A34A"/>
  <!-- Right saffron swoosh / rising figure -->
  <path d="M142 96 C132 56, 102 42, 76 58 C96 66, 112 80, 124 102 Z" fill="#F26522"/>
  <!-- Center orange human figure -->
  <circle cx="80" cy="64" r="9" fill="#EA580C"/>
  <path d="M62 96 C66 76, 94 76, 98 96 Z" fill="#F26522"/>
  <!-- Bottom green ground arc -->
  <path d="M22 104 Q80 86 138 104" fill="none" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
</svg>`;

await sharp(Buffer.from(logoSvg))
  .resize(160, 120)
  .png({ compressionLevel: 9 })
  .toFile(path.join(OUT_DIR, 'logo.png'));

// Helper to resize/save local photo cleanly
const savePhoto = async (srcName, destName, width, height, cropSpec = null) => {
  const srcPath = path.join(ART_DIR, srcName);
  const destPath = path.join(OUT_DIR, destName);
  let pipeline = sharp(srcPath);
  if (cropSpec) {
    const meta = await sharp(srcPath).metadata();
    pipeline = pipeline.extract({
      left: Math.round(meta.width * cropSpec.left),
      top: Math.round(meta.height * cropSpec.top),
      width: Math.round(meta.width * cropSpec.width),
      height: Math.round(meta.height * cropSpec.height),
    });
  }
  await pipeline
    .resize(width, height, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 90 })
    .toFile(destPath);
};

if (!fs.existsSync(path.join(OUT_DIR, 'hero-youth.png'))) {
  await savePhoto('hero_youth_banner_1796386285332.jpg', 'hero-youth.jpg', 1600, 900);
}
const heroSource = fs.existsSync(path.join(OUT_DIR, 'hero-youth.png'))
  ? path.join(OUT_DIR, 'hero-youth.png')
  : path.join(OUT_DIR, 'hero-youth.jpg');
const heroMeta = await sharp(heroSource).metadata();
const blurBuf = await sharp(heroSource)
  .extract({
    left: 0,
    top: 0,
    width: Math.round(heroMeta.width * 0.08),
    height: Math.round(heroMeta.height * 0.54),
  })
  .flop()
  .resize(1200, 1500, { fit: 'fill' })
  .toBuffer();
await sharp(blurBuf).blur(32).jpeg({ quality: 90 }).toFile(path.join(OUT_DIR, 'hero-field-blur.jpg'));
await savePhoto('hariom_verma_1796386289892.jpg', 'founder-hariom.jpg', 600, 800);
await savePhoto('blog_3_1796386327288.jpg', 'student-girl.jpg', 600, 750, {
  left: 0.36,
  top: 0.25,
  width: 0.28,
  height: 0.72,
});
await savePhoto('promo_rural_1796386304394.jpg', 'village-scene.jpg', 1200, 700);
await savePhoto('blog_2_1796386314897.jpg', 'blog-1.jpg', 800, 500);
await savePhoto('blog_4_1796386337583.jpg', 'blog-2.jpg', 800, 500);
await savePhoto('promo_women_1796386292157.jpg', 'blog-3.jpg', 800, 500);
await savePhoto('blog_3_1796386327288.jpg', 'promo-youth.jpg', 800, 550, {
  left: 0.32,
  top: 0.22,
  width: 0.64,
  height: 0.76,
});
await savePhoto('women_head_1796386339272.jpg', 'promo-women.jpg', 700, 700);
await savePhoto('promo_rural_1796386327308.jpg', 'promo-rural.jpg', 900, 560);

console.log('✓ Prepared all 11 assets in client/public/assets/');
