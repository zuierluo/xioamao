/* ------------------------------------------------------------------ */
/*  Cat SVG presets and generator for CatGallery                      */
/*  12 unique Chinese domestic cats with different colors & patterns  */
/* ------------------------------------------------------------------ */

interface CatPreset {
  /** Chinese display name */
  label: string;
  /** Primary fur color */
  body: string;
  /** Belly / lighter accent */
  secondary: string;
  /** Pattern variant */
  pattern: 'solid' | 'tabby' | 'calico' | 'bicolor' | 'tortie' | 'pointed';
  /** SVG viewBox height (width is always 400) — drives masonry feel */
  height: number;
}

const CATS: CatPreset[] = [
  { label: '橘猫', body: '#FF8C42', secondary: '#FFD699', pattern: 'tabby', height: 500 },
  { label: '黑猫', body: '#3D2C2C', secondary: '#6B5252', pattern: 'solid', height: 440 },
  { label: '白猫', body: '#F5F0EB', secondary: '#FFF8F0', pattern: 'solid', height: 480 },
  { label: '三花猫', body: '#FFF8F0', secondary: '#FF8C42', pattern: 'calico', height: 420 },
  { label: '狸花猫', body: '#8B7355', secondary: '#C4A882', pattern: 'tabby', height: 490 },
  { label: '灰猫', body: '#9E9E9E', secondary: '#C7C7C7', pattern: 'solid', height: 430 },
  { label: '橘白猫', body: '#FFF8F0', secondary: '#FF8C42', pattern: 'bicolor', height: 470 },
  { label: '奶牛猫', body: '#3D2C2C', secondary: '#FFF8F0', pattern: 'bicolor', height: 500 },
  { label: '玳瑁猫', body: '#8B6914', secondary: '#3D2C2C', pattern: 'tortie', height: 450 },
  { label: '蓝猫', body: '#8F9DC6', secondary: '#B8C5E0', pattern: 'solid', height: 460 },
  { label: '奶油猫', body: '#F5D6B8', secondary: '#FCEAD9', pattern: 'solid', height: 415 },
  { label: '重点色猫', body: '#F0E6D3', secondary: '#6B5252', pattern: 'pointed', height: 485 },
];

export interface CatItem {
  id: number;
  label: string;
  src: string;
  pattern: CatPreset['pattern'];
  height: number;
}

export function generateAllCats(): CatItem[] {
  return CATS.map((c, i) => ({ id: i, label: c.label, src: generateCatDataUri(c), pattern: c.pattern, height: c.height }));
}

/* ------------------------------------------------------------------ */
/*  SVG cat generator — returns a data URI                             */
/* ------------------------------------------------------------------ */

const PINK = '#FFB5C2';
const NOSE = '#FF8C94';
const EYE = '#3D2C2C';
const WHISKER = '#555';

function esc(s: string): string {
  return s.replace(/#/g, '%23').replace(/&/g, '%26');
}

function generateCatDataUri(preset: CatPreset): string {
  const { body, secondary, pattern, height } = preset;
  const H = height;
  const cx = 200;

  const headY = Math.round(H * 0.28);
  const earTipY = Math.round(headY - 90);
  const earBaseY = Math.round(headY - 40);
  const bodyCY = Math.round(H * 0.68);
  const bodyRX = 105;
  const bodyRY = Math.round(H * 0.17);
  const pawY = Math.round(H - 40);

  const stripeColor = pattern === 'tabby' ? adjustBrightness(body, -30) : body;
  const thirdColor = pattern === 'tortie' ? '#C4956A' : '#FFF8F0';

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${H}">`;

  // Tail
  const tailY = bodyCY + 20;
  svg += `<path d="${esc(`M115,${tailY} Q40,${tailY - 80} 55,${tailY - 200} C60,${tailY - 250} 80,${tailY - 220} 85,${tailY - 190}`)}" fill="none" stroke="${esc(body)}" stroke-width="18" stroke-linecap="round"/>`;

  // Body + belly
  svg += `<ellipse cx="${cx}" cy="${bodyCY}" rx="${bodyRX}" ry="${bodyRY}" fill="${esc(body)}"/>`;
  svg += `<ellipse cx="${cx}" cy="${bodyCY + 10}" rx="65" ry="${Math.round(bodyRY * 0.65)}" fill="${esc(secondary)}" opacity="0.6"/>`;

  // Pattern overlays
  if (pattern === 'tabby') {
    for (const sy of [bodyCY - bodyRY * 0.6, bodyCY - bodyRY * 0.2, bodyCY + bodyRY * 0.3]) {
      svg += `<path d="M${cx - 80},${sy} Q${cx},${sy - 8} ${cx + 80},${sy}" fill="none" stroke="${esc(stripeColor)}" stroke-width="6" stroke-linecap="round" opacity="0.25"/>`;
    }
    svg += `<path d="M${cx - 30},${headY - 55} L${cx - 15},${headY - 70} L${cx},${headY - 55} L${cx + 15},${headY - 70} L${cx + 30},${headY - 55}" fill="none" stroke="${esc(stripeColor)}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>`;
    svg += `<line x1="${cx - 45}" y1="${headY - 10}" x2="${cx - 65}" y2="${headY - 5}" stroke="${esc(stripeColor)}" stroke-width="3" stroke-linecap="round" opacity="0.25"/>`;
    svg += `<line x1="${cx + 45}" y1="${headY - 10}" x2="${cx + 65}" y2="${headY - 5}" stroke="${esc(stripeColor)}" stroke-width="3" stroke-linecap="round" opacity="0.25"/>`;
  }

  if (pattern === 'calico') {
    svg += `<ellipse cx="${cx - 50}" cy="${bodyCY - 20}" rx="35" ry="25" fill="${esc(secondary)}" opacity="0.7"/>`;
    svg += `<ellipse cx="${cx + 55}" cy="${bodyCY + 15}" rx="30" ry="22" fill="${esc(secondary)}" opacity="0.7"/>`;
    svg += `<ellipse cx="${cx + 30}" cy="${bodyCY - 30}" rx="25" ry="20" fill="#3D2C2C" opacity="0.5"/>`;
    svg += `<ellipse cx="${cx - 30}" cy="${bodyCY + 25}" rx="28" ry="18" fill="#3D2C2C" opacity="0.5"/>`;
    svg += `<ellipse cx="${cx - 35}" cy="${headY}" rx="30" ry="35" fill="${esc(secondary)}" opacity="0.6"/>`;
    svg += `<ellipse cx="${cx + 40}" cy="${headY + 10}" rx="20" ry="25" fill="#3D2C2C" opacity="0.4"/>`;
  }

  if (pattern === 'bicolor') {
    svg += `<ellipse cx="${cx}" cy="${bodyCY}" rx="${bodyRX}" ry="${bodyRY}" fill="${esc(secondary)}" opacity="0.85"/>`;
    svg += `<ellipse cx="${cx - 30}" cy="${bodyCY - 35}" rx="60" ry="50" fill="${esc(body)}"/>`;
    svg += `<path d="M${cx},${headY - 78} Q${cx + 60},${headY - 40} ${cx + 78},${headY} L${cx + 78},${headY + 50} L${cx},${headY + 50} Z" fill="${esc(body)}"/>`;
  }

  if (pattern === 'tortie') {
    svg += `<ellipse cx="${cx - 35}" cy="${bodyCY - 15}" rx="40" ry="30" fill="${esc(secondary)}" opacity="0.65"/>`;
    svg += `<ellipse cx="${cx + 40}" cy="${bodyCY + 10}" rx="35" ry="25" fill="#8B6914" opacity="0.55"/>`;
    svg += `<ellipse cx="${cx}" cy="${bodyCY - 35}" rx="30" ry="20" fill="${esc(thirdColor)}" opacity="0.5"/>`;
    svg += `<ellipse cx="${cx - 30}" cy="${headY}" rx="28" ry="30" fill="${esc(secondary)}" opacity="0.5"/>`;
    svg += `<ellipse cx="${cx + 35}" cy="${headY - 5}" rx="20" ry="25" fill="#8B6914" opacity="0.5"/>`;
  }

  if (pattern === 'pointed') {
    svg += `<ellipse cx="${cx}" cy="${bodyCY}" rx="${bodyRX}" ry="${bodyRY}" fill="${esc(secondary)}" opacity="0.5"/>`;
    svg += `<ellipse cx="${cx}" cy="${headY + 5}" rx="55" ry="50" fill="${esc(secondary)}" opacity="0.7"/>`;
    svg += `<ellipse cx="${cx - 45}" cy="${pawY}" rx="25" ry="16" fill="${esc(secondary)}" opacity="0.7"/>`;
    svg += `<ellipse cx="${cx + 45}" cy="${pawY}" rx="25" ry="16" fill="${esc(secondary)}" opacity="0.7"/>`;
    svg += `<path d="${esc(`M115,${bodyCY + 5} Q80,${bodyCY - 30} 55,${bodyCY - 80}`)}" fill="none" stroke="${esc(secondary)}" stroke-width="18" stroke-linecap="round" opacity="0.7"/>`;
  }

  // Paws
  svg += `<ellipse cx="${cx - 45}" cy="${pawY}" rx="22" ry="15" fill="${esc(body)}"/>`;
  svg += `<ellipse cx="${cx + 45}" cy="${pawY}" rx="22" ry="15" fill="${esc(body)}"/>`;
  svg += `<ellipse cx="${cx - 40}" cy="${pawY + 4}" rx="6" ry="4" fill="${esc(secondary)}" opacity="0.7"/>`;
  svg += `<ellipse cx="${cx + 40}" cy="${pawY + 4}" rx="6" ry="4" fill="${esc(secondary)}" opacity="0.7"/>`;

  // Head
  svg += `<circle cx="${cx}" cy="${headY}" r="78" fill="${esc(body)}"/>`;

  // Ears
  svg += `<polygon points="${cx - 65},${earBaseY} ${cx - 95},${earTipY} ${cx - 30},${headY - 60}" fill="${esc(body)}"/>`;
  svg += `<polygon points="${cx - 60},${earBaseY + 3} ${cx - 82},${earTipY + 18} ${cx - 35},${headY - 50}" fill="${PINK}"/>`;
  svg += `<polygon points="${cx + 65},${earBaseY} ${cx + 95},${earTipY} ${cx + 30},${headY - 60}" fill="${esc(body)}"/>`;
  svg += `<polygon points="${cx + 60},${earBaseY + 3} ${cx + 82},${earTipY + 18} ${cx + 35},${headY - 50}" fill="${PINK}"/>`;

  // Eyes (yellow for dark-furred cats)
  const eyeColor = (body === '#3D2C2C' || body === '#9E9E9E') ? '#FFD700' : EYE;
  svg += `<ellipse cx="${cx - 28}" cy="${headY + 2}" rx="14" ry="16" fill="${esc(eyeColor)}"/>`;
  svg += `<ellipse cx="${cx + 28}" cy="${headY + 2}" rx="14" ry="16" fill="${esc(eyeColor)}"/>`;
  svg += `<circle cx="${cx - 32}" cy="${headY - 3}" r="5" fill="#FFFFFF"/>`;
  svg += `<circle cx="${cx + 24}" cy="${headY - 3}" r="5" fill="#FFFFFF"/>`;
  svg += `<circle cx="${cx - 24}" cy="${headY + 7}" r="2.5" fill="#FFFFFF"/>`;
  svg += `<circle cx="${cx + 32}" cy="${headY + 7}" r="2.5" fill="#FFFFFF"/>`;

  // Nose
  svg += `<polygon points="${cx - 5},${headY + 28} ${cx + 5},${headY + 28} ${cx},${headY + 34}" fill="${NOSE}"/>`;

  // Mouth (ω shape)
  svg += `<path d="M${cx - 15},${headY + 40} Q${cx - 8},${headY + 48} ${cx},${headY + 40}" fill="none" stroke="${EYE}" stroke-width="2" stroke-linecap="round"/>`;
  svg += `<path d="M${cx},${headY + 40} Q${cx + 8},${headY + 48} ${cx + 15},${headY + 40}" fill="none" stroke="${EYE}" stroke-width="2" stroke-linecap="round"/>`;

  // Cheek blush
  svg += `<ellipse cx="${cx - 60}" cy="${headY + 22}" rx="14" ry="9" fill="${PINK}" opacity="0.4"/>`;
  svg += `<ellipse cx="${cx + 60}" cy="${headY + 22}" rx="14" ry="9" fill="${PINK}" opacity="0.4"/>`;

  // Whiskers
  for (const wy of [headY + 16, headY + 26, headY + 36]) {
    const offset = (wy - (headY + 16)) * 0.5;
    svg += `<line x1="${cx - 65}" y1="${wy}" x2="${cx - 110}" y2="${wy - 8 + offset}" stroke="${WHISKER}" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>`;
    svg += `<line x1="${cx + 65}" y1="${wy}" x2="${cx + 110}" y2="${wy - 8 + offset}" stroke="${WHISKER}" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>`;
  }

  svg += '</svg>';
  return `data:image/svg+xml,${esc(svg)}`;
}

/** Crude brightness adjustment for hex color strings */
function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xFF) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xFF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xFF) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
