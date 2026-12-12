import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ART_DIR =
  'C:\\Users\\THINK PAD\\.gemini\\antigravity\\brain\\0d9bdc56-ffc4-4477-bea2-6cfaa43db534';
const OUT_DIR = path.resolve(process.cwd(), 'public', 'assets');
const SCRATCH = path.join(ART_DIR, 'scratch');
fs.mkdirSync(SCRATCH, { recursive: true });

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

function lumCheck(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

async function run() {
  const { data: heroRaw, info: hInfo } = await sharp(path.join(OUT_DIR, 'hero-youth.png'))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = hInfo.width; // 2752
  const H = hInfo.height; // 1536

  // Extract tailored suit collar + crisp white dress shirt + navy tie + lapels
  const suitSrc = await sharp(path.join(ART_DIR, 'founder_suit_portrait_crossed_1796465150643.jpg'))
    .extract({ left: 448, top: 426, width: 344, height: 228 })
    .resize(895, 790, { fit: 'fill', kernel: 'lanczos3' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const SW = suitSrc.info.width; // 895
  const SH = suitSrc.info.height; // 790
  const suitData = suitSrc.data;

  // Aligned squarely onto boy's neck center (x ~ 444)
  const offX = -42;
  const offY = 668;

  const out = Buffer.from(heroRaw);

  // Accurate right boundary separating boy's right shoulder & coat sleeve from girl behind him
  function getBoyRightEdgeX(y) {
    if (y < 755) return 590;
    if (y < 825) return 590 + ((y - 755) / 70) * 195; // follows top trap/shoulder edge smoothly out to 785
    if (y < 930) return 785 + ((y - 825) / 105) * 135; // outer shoulder curve reaches 920
    if (y < 1230) return 920 + ((y - 930) / 300) * 130; // sleeve width reaches 1050
    if (y < 1420) return 1050 + ((y - 1230) / 190) * 70;
    return 1120;
  }

  function getBoyLeftEdgeX(y) {
    if (y < 785) return 260;
    if (y < 940) return 260 - ((y - 785) / 155) * 245;
    return 0;
  }

  // Tight accurate strap path preserving charcoal backpack straps + hardware neatly over navy coat
  function strapWeight(x, y) {
    if (y < 790 || y > 1465) return 0;
    const tL = clamp01((y - 790) / 675);
    const leftCx = 212 - 90 * Math.sin(tL * Math.PI * 0.78);
    const leftHalf = 36 - 7 * tL;
    const leftW = 1 - smoothstep(leftHalf - 6, leftHalf + 5, Math.abs(x - leftCx));

    const tR = clamp01((y - 775) / 690);
    const rightCx = 712 + 90 * Math.sin(tR * Math.PI * 0.72);
    const rightHalf = 38 - 7 * tR;
    const rightW = 1 - smoothstep(rightHalf - 6, rightHalf + 5, Math.abs(x - rightCx));

    return Math.max(leftW, rightW) * smoothstep(805, 835, y);
  }

  // Smooth closed collar U-curve wrapping naturally under his chin/neck
  function getSuitCollarTopY(x) {
    const dx = (x - 442) / 158;
    return 832 - 84 * clamp01(dx * dx);
  }

  // Stage 1: Recolor entire shirt + gray collar + right shoulder rim + forearm into Dark Navy Wool Blazer
  for (let y = 720; y < H; y++) {
    const minX = Math.floor(getBoyLeftEdgeX(y));
    const maxX = Math.min(W - 1, Math.ceil(getBoyRightEdgeX(y)));

    for (let x = Math.max(0, minX); x <= maxX; x++) {
      const i = (y * W + x) * 4;
      const r = heroRaw[i];
      const g = heroRaw[i + 1];
      const b = heroRaw[i + 2];

      const suitCollarY = getSuitCollarTopY(x);
      const isWarmSkin = r > g + 8 && r > b + 14 && r > 96;
      const isElbowShadowSkin = y > 1150 && x > 740 && r > g + 5 && r > b + 9 && r > 55;

      // Preserve neck & chin skin strictly above collar curve!
      if (x >= 285 && x <= 595 && y < suitCollarY && isWarmSkin) continue;

      // Preserve background green trees/fields & pale sky cleanly without clipping upper shoulders
      const shoulderTopY = x < 310 ? 730 + (310 - x) * 0.42 : 715 + Math.max(0, x - 595) * 0.45;
      if (y < shoulderTopY) continue;
      const isBgGreen = g > r && g > b + 6;
      const isBgBright = lumCheck(r, g, b) > 195 && y < 915 && x < 235 && b - r < 14;
      if (isBgGreen || isBgBright) continue;

      // Protect Girl's hair, cheek, ear, and burgundy sweater on top-right outside boy's shoulder curve
      const isGirlForeground = y < 885 && x > 615 && (r > b + 12 || (r < 36 && g < 26 && b < 26));
      if (isGirlForeground) continue;

      // Protect tiny bottom clasped fingers below y=1472
      if (y > 1472 && x >= 195 && x <= 440 && isWarmSkin) continue;

      const lum = lumCheck(r, g, b);
      const isBareArmSkin = y > 1155 && (isWarmSkin || isElbowShadowSkin);
      const isShirtOrShadow =
        !isBareArmSkin && (b >= r - 12 || lum < 210);
      if (!isBareArmSkin && !isShirtOrShadow) continue;

      const sWeight = strapWeight(x, y);
      if (sWeight > 0.35 && !isBareArmSkin && lum < 105) {
        const sr = Math.round(r * 0.72);
        const sg = Math.round(g * 0.74);
        const sb = Math.round(b * 0.8);
        out[i] = Math.round(out[i] * (1 - sWeight) + sr * sWeight);
        out[i + 1] = Math.round(out[i + 1] * (1 - sWeight) + sg * sWeight);
        out[i + 2] = Math.round(out[i + 2] * (1 - sWeight) + sb * sWeight);
        continue;
      }

      const isPoloButton = !isBareArmSkin && lum > 155 && x > 315 && x < 485 && y > 895;
      const grain = isBareArmSkin ? ((x * 5 + y * 11) % 7) - 3 : 0;
      const baseL = isBareArmSkin
        ? Math.max(24, Math.min(62, lum * 0.32 + grain))
        : isPoloButton
          ? 42
          : Math.max(20, Math.min(105, lum * 0.44));

      const nr = Math.min(255, Math.round(baseL * 0.62 + 8));
      const ng = Math.min(255, Math.round(baseL * 0.85 + 15));
      const nb = Math.min(255, Math.round(baseL * 1.26 + 32));

      const edgeFade = smoothstep(minX, minX + 5, x) * (1 - smoothstep(maxX - 5, maxX, x));
      out[i] = Math.round(r * (1 - edgeFade) + nr * edgeFade);
      out[i + 1] = Math.round(g * (1 - edgeFade) + ng * edgeFade);
      out[i + 2] = Math.round(b * (1 - edgeFade) + nb * edgeFade);
    }
  }

  // Stage 2: Smoothly Composite Crisp Photographic White Dress Shirt + Navy Tie + Blazer Lapels
  for (let y = 735; y < 1465; y++) {
    for (let x = 230; x < 705; x++) {
      const i = (y * W + x) * 4;
      const origR = heroRaw[i];
      const origG = heroRaw[i + 1];
      const origB = heroRaw[i + 2];

      const suitCollarY = getSuitCollarTopY(x);
      // Clean smooth curve cut right along the neck/collar interface without sharp step boxes!
      if (y < suitCollarY - 3) continue;

      if (origG > origR && origG > origB + 7) continue;
      if (y < 885 && x > 590 && (origR > origB + 10 || (origR < 36 && origG < 26))) continue;

      const sx = x - offX;
      const sy = y - offY;
      if (sx < 0 || sx >= SW || sy < 0 || sy >= SH) continue;

      const si = (sy * SW + sx) * 4;
      const sr = suitData[si];
      const sg = suitData[si + 1];
      const sb = suitData[si + 2];

      // Cleanly exclude ONLY warm skin pixels at donor chin inside center V (< 82px)
      const isDonorSkinOrBeard =
        sy < 148 && Math.abs(x - 442) < 82 && sr > sb + 12;
      if (isDonorSkinOrBeard) continue;

      const sLum = lumCheck(sr, sg, sb);
      if (Math.abs(x - 442) > 152 && sLum > 110) continue;

      const vCenter = 446;
      const halfSpan = y < 940 ? 190 : y < 1200 ? 205 : 155;
      const distNorm = Math.abs(x - vCenter) / halfSpan;
      if (distNorm >= 1.0) continue;

      const horizMask = 1 - smoothstep(0.6, 1.0, distNorm);
      // Avoid clipping outer upper white collar corners around his jaw
      const collarClipY = Math.abs(x - 442) > 95 ? suitCollarY - 22 : suitCollarY;
      const topMask = smoothstep(collarClipY - 3, collarClipY + 7, y);
      const botMask = 1 - smoothstep(1340, 1445, y);
      const sWeight = strapWeight(x, y);
      const mask = horizMask * topMask * botMask * (1 - sWeight);
      if (mask <= 0.01) continue;

      const chinShade = y < suitCollarY + 24 ? 0.87 + 0.13 * smoothstep(suitCollarY, suitCollarY + 24, y) : 1.0;

      const mr = Math.min(255, (sr * 1.02 + 2) * chinShade);
      const mg = Math.min(255, (sg * 1.02 + 2) * chinShade);
      const mb = Math.min(255, (sb * 1.01 + 2) * chinShade);

      out[i] = Math.round(out[i] * (1 - mask) + mr * mask);
      out[i + 1] = Math.round(out[i + 1] * (1 - mask) + mg * mask);
      out[i + 2] = Math.round(out[i + 2] * (1 - mask) + mb * mask);
    }
  }

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .png()
    .toFile(path.join(OUT_DIR, 'hero-employment.png'));

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: 40, top: 620, width: 1080, height: 916 })
    .jpeg({ quality: 92 })
    .toFile(path.join(SCRATCH, '_boy_suit_preview.jpg'));

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: 0, top: 45, width: 2752, height: 1260 })
    .resize(1376, 630)
    .jpeg({ quality: 90 })
    .toFile(path.join(SCRATCH, '_emp_hero_preview.jpg'));

  console.log('✓ Final seamless hero-employment.png generated!');
}

run();
