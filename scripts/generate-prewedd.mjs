// Generator ilustrasi prewedding bertema Adat Jawa (SVG berlapis, bertekstur).
// Jalankan: node scripts/generate-prewedd.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
mkdirSync(out, { recursive: true });

const W = 800;
const H = 1000;

const defs = (id, sky) => `
<defs>
  <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">${sky}</linearGradient>
  <linearGradient id="gold${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#FBE8A6"/><stop offset=".45" stop-color="#D4AF37"/><stop offset="1" stop-color="#7C5A12"/>
  </linearGradient>
  <linearGradient id="wood${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#3B2412"/><stop offset=".5" stop-color="#6B4423"/><stop offset="1" stop-color="#2E1B0D"/>
  </linearGradient>
  <linearGradient id="cloth${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2A1A0E"/><stop offset="1" stop-color="#0E0804"/>
  </linearGradient>
  <linearGradient id="kebaya${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#8E2B2B"/><stop offset="1" stop-color="#4A1212"/>
  </linearGradient>
  <linearGradient id="beskap${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#1F2A44"/><stop offset="1" stop-color="#0B0F1C"/>
  </linearGradient>
  <linearGradient id="skin${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#D9A877"/><stop offset="1" stop-color="#9C6B43"/>
  </linearGradient>
  <radialGradient id="glow${id}" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset=".5" stop-color="#E5B84A" stop-opacity=".25"/><stop offset="1" stop-color="#E5B84A" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="vig${id}" cx=".5" cy=".45" r=".75">
    <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/>
  </radialGradient>
  <pattern id="kawung${id}" width="48" height="48" patternUnits="userSpaceOnUse">
    <g fill="none" stroke="#D4AF37" stroke-opacity=".16" stroke-width="1.2">
      <ellipse cx="24" cy="12" rx="7" ry="11"/><ellipse cx="24" cy="36" rx="7" ry="11"/>
      <ellipse cx="12" cy="24" rx="11" ry="7"/><ellipse cx="36" cy="24" rx="11" ry="7"/>
    </g>
    <circle cx="24" cy="24" r="2" fill="#D4AF37" fill-opacity=".25"/>
  </pattern>
  <pattern id="parang${id}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
    <path d="M0 20 Q10 0 20 20 T40 20" fill="none" stroke="#E5C366" stroke-opacity=".55" stroke-width="2"/>
    <path d="M0 36 Q10 16 20 36 T40 36" fill="none" stroke="#E5C366" stroke-opacity=".3" stroke-width="1.5"/>
  </pattern>
  <filter id="grain${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 .8  0 0 0 0 .65  0 0 0 0 .3  0 0 0 .09 0"/>
  </filter>
  <filter id="blur${id}"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="soft${id}"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="shadow${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#000" flood-opacity=".6"/></filter>
</defs>`;

const frame = (id, title, sub) => `
<rect x="30" y="30" width="740" height="940" rx="6" fill="none" stroke="url(#gold${id})" stroke-width="2" stroke-opacity=".85"/>
<rect x="44" y="44" width="712" height="912" rx="3" fill="none" stroke="#D4AF37" stroke-opacity=".35"/>
${[[44, 44, 1, 1], [756, 44, -1, 1], [44, 956, 1, -1], [756, 956, -1, -1]]
  .map(
    ([x, y, sx, sy]) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="url(#gold${id})" stroke-width="1.6">
  <path d="M0 46 Q0 0 46 0"/><path d="M10 34 Q10 10 34 10"/><circle cx="20" cy="20" r="3" fill="#D4AF37"/>
  <path d="M0 70 Q18 56 14 40" stroke-opacity=".6"/><path d="M70 0 Q56 18 40 14" stroke-opacity=".6"/></g>`,
  )
  .join('')}
<rect x="150" y="852" width="500" height="92" fill="#0B0704" fill-opacity=".55" rx="4"/>
<path d="M170 858H630" stroke="url(#gold${id})" stroke-opacity=".7"/>
<text x="400" y="893" text-anchor="middle" fill="#E8C75C" font-family="Georgia, serif" font-size="22" letter-spacing="8">${title}</text>
<text x="400" y="924" text-anchor="middle" fill="#FAF4E8" fill-opacity=".72" font-family="Georgia, serif" font-style="italic" font-size="14">${sub}</text>`;

const finish = (id) => `
<rect width="${W}" height="${H}" filter="url(#grain${id})"/>
<rect width="${W}" height="${H}" fill="url(#vig${id})"/>`;

/** Gunungan kecil sebagai ornamen. */
const gunungan = (x, y, s, op = 0.9) => `
<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}">
  <path d="M0 -90 C-22 -55 -52 -20 -54 38 C-55 60 -40 70 -26 70 H26 C40 70 55 60 54 38 C52 -20 22 -55 0 -90Z" fill="#2A1A0E" stroke="url(#goldX)" stroke-width="2.2"/>
  <path d="M0 -72 C-16 -44 -40 -12 -41 36 C-41 52 -30 58 -20 58 H20 C30 58 41 52 41 36 C40 -12 16 -44 0 -72Z" fill="none" stroke="#E5C366" stroke-opacity=".5"/>
  <path d="M0 -50 V54" stroke="#D4AF37" stroke-width="2"/>
  ${[-30, -8, 14, 34].map((d, i) => `<path d="M0 ${d} C-${12 + i * 3} ${d - 4} -${20 + i * 4} ${d - 12} -${22 + i * 4} ${d - 24} M0 ${d} C${12 + i * 3} ${d - 4} ${20 + i * 4} ${d - 12} ${22 + i * 4} ${d - 24}" fill="none" stroke="#E5C366" stroke-width="1.6" stroke-linecap="round"/><circle cx="-${22 + i * 4}" cy="${d - 24}" r="2" fill="#F3D98B"/><circle cx="${22 + i * 4}" cy="${d - 24}" r="2" fill="#F3D98B"/>`).join('')}
  <path d="M-20 62 L0 46 L20 62Z" fill="#8E2B2B" stroke="#D4AF37" stroke-width="1"/>
  <circle cx="0" cy="-60" r="4" fill="#FBE8A6"/>
</g>`;

/** Melati garland (untaian bunga melati). */
const melati = (d, count, startX, startY, dx, dy) =>
  Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const x = startX + dx * t;
    const y = startY + dy * t + Math.sin(t * Math.PI) * 14;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i * 37})">
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5" rx="2.6" ry="5" fill="#FAF4E8" transform="rotate(${a})"/>`).join('')}
      <circle r="1.8" fill="#E6C25A"/></g>`;
  }).join('');

/** Sosok mempelai pria (beskap, blangkon, kain batik, keris). */
const groom = (x, y, s, id) => `
<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow${id})">
  <!-- kain batik -->
  <path d="M-62 330 L-56 130 L56 130 L66 330Z" fill="#3A2412"/>
  <path d="M-62 330 L-56 130 L56 130 L66 330Z" fill="url(#parang${id})"/>
  <path d="M-62 330 H66" stroke="#D4AF37" stroke-width="3"/>
  <!-- beskap -->
  <path d="M-66 140 C-70 90 -52 52 -22 46 L22 46 C52 52 70 90 66 140 L58 190 H-58Z" fill="url(#beskap${id})" stroke="#D4AF37" stroke-opacity=".6" stroke-width="1.4"/>
  <path d="M-22 46 L0 120 L22 46" fill="none" stroke="#E5C366" stroke-width="1.6"/>
  ${[70, 92, 114, 136, 158].map((v) => `<circle cx="0" cy="${v}" r="2.6" fill="#E5C366"/>`).join('')}
  <path d="M-58 190 H58" stroke="#D4AF37" stroke-width="5"/>
  <!-- keris di punggung -->
  <path d="M30 120 L48 250" stroke="#6B4423" stroke-width="7" stroke-linecap="round"/>
  <path d="M26 112 Q36 100 46 114" fill="#D4AF37"/>
  <!-- leher & kepala -->
  <path d="M-12 30 H12 V50 H-12Z" fill="url(#skin${id})"/>
  <ellipse cx="0" cy="0" rx="26" ry="32" fill="url(#skin${id})"/>
  <path d="M-3 -4 Q-9 6 -3 9" fill="none" stroke="#7A4E2D" stroke-width="1.5"/>
  <path d="M-15 -8 Q-10 -12 -5 -8M6 -8 Q11 -12 16 -8" stroke="#2A1608" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M-8 16 Q0 21 9 16" stroke="#7A3A2A" stroke-width="2" fill="none" stroke-linecap="round"/>
  <!-- blangkon -->
  <path d="M-30 -8 C-32 -40 -14 -52 4 -50 C26 -50 34 -34 30 -8 C18 -22 -16 -22 -30 -8Z" fill="#2B1608" stroke="#D4AF37" stroke-width="1.4"/>
  <path d="M-30 -8 C-16 -22 18 -22 30 -8" fill="none" stroke="#E5C366" stroke-width="1.6"/>
  <ellipse cx="-30" cy="-12" rx="7" ry="11" fill="#2B1608" stroke="#D4AF37"/>
  <path d="M-14 -34 H16" stroke="#E5C366" stroke-opacity=".6"/>
</g>`;

/** Sosok mempelai wanita (kebaya, sanggul, melati, kain batik). */
const bride = (x, y, s, id) => `
<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow${id})">
  <!-- kain jarik -->
  <path d="M-52 330 L-46 130 L46 130 L56 330Z" fill="#4A2A12"/>
  <path d="M-52 330 L-46 130 L46 130 L56 330Z" fill="url(#parang${id})"/>
  <path d="M-52 330 H56" stroke="#D4AF37" stroke-width="3"/>
  <!-- kebaya -->
  <path d="M-52 138 C-58 90 -40 56 -16 46 H16 C40 56 58 90 52 138 L46 182 H-46Z" fill="url(#kebaya${id})" stroke="#E5C366" stroke-opacity=".7" stroke-width="1.4"/>
  <path d="M-16 46 L0 112 L16 46" fill="none" stroke="#F3D98B" stroke-width="1.6"/>
  <path d="M-46 182 H46" stroke="#D4AF37" stroke-width="6"/>
  <g stroke="#F3D98B" stroke-opacity=".5" fill="none"><path d="M-40 100 Q-30 90 -20 100M20 100 Q30 90 40 100M-44 130 Q-32 118 -20 130M20 130 Q32 118 44 130"/></g>
  <!-- selendang -->
  <path d="M-30 52 Q-60 120 -34 200" fill="none" stroke="#E5C366" stroke-width="5" stroke-opacity=".8"/>
  <path d="M-12 30 H12 V50 H-12Z" fill="url(#skin${id})"/>
  <ellipse cx="0" cy="0" rx="24" ry="30" fill="url(#skin${id})"/>
  <path d="M-2 -2 Q-8 6 -3 9" fill="none" stroke="#7A4E2D" stroke-width="1.4"/>
  <path d="M-14 -7 Q-9 -11 -4 -7M5 -7 Q10 -11 15 -7" stroke="#2A1608" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M-7 15 Q0 20 8 15" stroke="#A8322F" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <!-- rambut & sanggul -->
  <path d="M-26 -4 C-28 -38 -8 -46 4 -44 C22 -44 28 -26 24 -4 C14 -22 -14 -24 -26 -4Z" fill="#0D0604"/>
  <circle cx="22" cy="-22" r="19" fill="#0D0604" stroke="#D4AF37" stroke-opacity=".5"/>
  <path d="M8 -26 Q22 -40 36 -24" fill="none" stroke="#D4AF37" stroke-width="1.6"/>
  ${melati('', 7, 6, -40, 30, 6)}
  <!-- tusuk konde -->
  <path d="M-18 -34 L-32 -50" stroke="#D4AF37" stroke-width="2"/><circle cx="-33" cy="-52" r="3" fill="#F3D98B"/>
  <!-- untaian melati menjuntai -->
  ${melati('', 9, 30, -6, 6, 100)}
</g>`;

const petals = (n, seed) => {
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => {
    const x = 70 + rnd() * 660;
    const y = 70 + rnd() * 700;
    const s = 0.5 + rnd() * 1.1;
    return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(4 * s).toFixed(1)}" ry="${(8 * s).toFixed(1)}" fill="#FAF4E8" fill-opacity="${(0.25 + rnd() * 0.45).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }).join('');
};

const svg = (id, sky, body, title, sub) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none">${defs(id, sky)}
<rect width="${W}" height="${H}" fill="url(#sky${id})"/>
${body}
${finish(id)}
${frame(id, title, sub)}
</svg>`.replaceAll('goldX', `gold${id}`);

/* ---------- 1. Sinar Pendopo ---------- */
const joglo = (id) => `
<rect width="${W}" height="${H}" fill="url(#kawung${id})"/>
<circle cx="400" cy="330" r="300" fill="url(#glow${id})"/>
<!-- atap joglo tumpang sari -->
${[0, 1, 2, 3].map((i) => `<path d="M${90 + i * 40} ${230 - i * 24} L400 ${118 - i * 14} L${710 - i * 40} ${230 - i * 24}" fill="${i % 2 ? '#22140A' : '#2E1B0D'}" stroke="url(#gold${id})" stroke-opacity="${0.8 - i * 0.12}" stroke-width="${2.2 - i * 0.3}"/>`).join('')}
<path d="M90 230 H710" stroke="url(#gold${id})" stroke-width="3"/>
<path d="M110 242 H690" stroke="#D4AF37" stroke-opacity=".4"/>
<!-- tumpang sari -->
${Array.from({ length: 12 }, (_, i) => `<rect x="${130 + i * 45}" y="244" width="30" height="14" fill="#3B2412" stroke="#D4AF37" stroke-opacity=".5"/>`).join('')}
<!-- soko guru -->
${[150, 650]
  .map(
    (x) => `<rect x="${x - 18}" y="258" width="36" height="560" fill="url(#wood${id})"/>
<rect x="${x - 26}" y="258" width="52" height="22" fill="#2E1B0D" stroke="url(#gold${id})" stroke-opacity=".7"/>
<rect x="${x - 26}" y="796" width="52" height="26" fill="#2E1B0D" stroke="url(#gold${id})" stroke-opacity=".7"/>
${Array.from({ length: 8 }, (_, i) => `<path d="M${x - 10} ${300 + i * 62} Q${x} ${284 + i * 62} ${x + 10} ${300 + i * 62} Q${x} ${316 + i * 62} ${x - 10} ${300 + i * 62}" stroke="#D4AF37" stroke-opacity=".5" fill="none"/>`).join('')}`,
  )
  .join('')}
<!-- lampu gantung -->
${[260, 400, 540]
  .map(
    (x, i) => `<line x1="${x}" y1="${i === 1 ? 140 : 236}" x2="${x}" y2="${i === 1 ? 250 : 290}" stroke="#D4AF37" stroke-opacity=".8"/>
<circle cx="${x}" cy="${i === 1 ? 290 : 322}" r="46" fill="url(#glow${id})"/>
<path d="M${x - 14} ${i === 1 ? 250 : 290} h28 l8 ${i === 1 ? 40 : 34} l-22 18 l-22 -18 z" fill="#F3D98B" fill-opacity=".35" stroke="url(#gold${id})" stroke-width="1.5"/>
<circle cx="${x}" cy="${i === 1 ? 292 : 322}" r="6" fill="#FFF1BF"/>`,
  )
  .join('')}
<!-- lantai marmer berperspektif -->
<path d="M44 800 H756 V956 H44Z" fill="#150D06"/>
<path d="M44 800 H756" stroke="#D4AF37" stroke-opacity=".5"/>
${Array.from({ length: 6 }, (_, i) => `<path d="M${400 + (i - 2.5) * 40} 800 L${400 + (i - 2.5) * 190} 956" stroke="#D4AF37" stroke-opacity=".14"/>`).join('')}
${[830, 870, 915].map((y) => `<path d="M44 ${y} H756" stroke="#D4AF37" stroke-opacity=".12"/>`).join('')}
<ellipse cx="400" cy="808" rx="170" ry="16" fill="#000" fill-opacity=".5" filter="url(#soft${id})"/>
${gunungan(205, 640, 1.0, 0.85)}${gunungan(595, 640, 1.0, 0.85)}
${groom(345, 400, 1.05, id)}
${bride(458, 410, 1.0, id)}
${petals(26, 3)}`;

/* ---------- 2. Roncen Melati ---------- */
const roncen = (id) => `
<rect width="${W}" height="${H}" fill="url(#kawung${id})"/>
<circle cx="400" cy="420" r="340" fill="url(#glow${id})"/>
<!-- latar daun & melati -->
${Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2;
  return `<ellipse cx="${400 + Math.cos(a) * 300}" cy="${460 + Math.sin(a) * 340}" rx="14" ry="46" fill="#1F3320" fill-opacity=".55" transform="rotate(${(a * 180) / Math.PI + 90} ${400 + Math.cos(a) * 300} ${460 + Math.sin(a) * 340})"/>`;
}).join('')}
<!-- gebyok kayu belakang -->
<path d="M120 780 V300 Q120 150 400 130 Q680 150 680 300 V780Z" fill="#1B110A" stroke="url(#gold${id})" stroke-width="2" stroke-opacity=".75"/>
<path d="M146 780 V310 Q146 180 400 160 Q654 180 654 310 V780Z" fill="none" stroke="#D4AF37" stroke-opacity=".35"/>
${Array.from({ length: 10 }, (_, i) => `<path d="M${140 + i * 56} 170 Q${168 + i * 56} 220 ${196 + i * 56} 170" stroke="#D4AF37" stroke-opacity=".28" fill="none"/>`).join('')}
<!-- sosok close-up -->
${groom(330, 360, 1.5, id)}
${bride(500, 370, 1.42, id)}
<!-- garlands melati besar -->
<g filter="url(#shadow${id})">${melati('', 26, 120, 660, 560, 60)}${melati('', 20, 150, 700, 500, 40)}</g>
${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${130 + i * 66} ${690 + Math.sin(i) * 10})"><circle r="26" fill="url(#glow${id})"/>${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-9" rx="5" ry="10" fill="#FAF4E8" transform="rotate(${a})"/>`).join('')}<circle r="3.4" fill="#E6C25A"/></g>`).join('')}
${petals(40, 11)}`;

/* ---------- 3. Senja Pelataran ---------- */
const senja = (id) => `
<circle cx="400" cy="470" r="250" fill="#FFB347" fill-opacity=".35" filter="url(#blur${id})"/>
<circle cx="400" cy="470" r="86" fill="#FFD77A"/>
<circle cx="400" cy="470" r="86" fill="url(#glow${id})"/>
${[
  [0.4, 'M44 560 L190 380 L260 470 L380 330 L470 460 L580 360 L756 560Z', '#5C2A34'],
  [0.7, 'M44 600 L150 470 L250 540 L360 430 L470 540 L600 440 L756 600Z', '#3A1C26'],
]
  .map(([o, d, f]) => `<path d="${d}" fill="${f}" fill-opacity="${o + 0.3}"/>`)
  .join('')}
<!-- gunung berapi / merapi -->
<path d="M240 620 L400 360 L560 620Z" fill="#2A1520" fill-opacity=".85"/>
<!-- awan -->
${[
  [150, 220, 1],
  [560, 170, 1.3],
  [420, 300, 0.8],
]
  .map(([x, y, s]) => `<g fill="#FFC27A" fill-opacity=".4" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="70" ry="12"/><ellipse cx="30" cy="-8" rx="46" ry="10"/><ellipse cx="-30" cy="6" rx="50" ry="8"/></g>`)
  .join('')}
<!-- sawah berundak -->
${Array.from({ length: 6 }, (_, i) => `<path d="M44 ${600 + i * 28} Q400 ${570 + i * 30} 756 ${600 + i * 28} V${640 + i * 28} H44Z" fill="${i % 2 ? '#1A2A18' : '#223A1F'}" stroke="#D4AF37" stroke-opacity=".18"/>`).join('')}
<!-- gapura candi bentar -->
${[[70, 1], [730, -1]]
  .map(
    ([x, d]) => `<g transform="translate(${x} 0) scale(${d} 1)">
  <path d="M0 800 V430 H70 L96 470 H120 V800Z" fill="#1C0F0A" stroke="url(#gold${id})" stroke-opacity=".7"/>
  ${[470, 520, 570, 620, 670, 720].map((y) => `<path d="M10 ${y} H108" stroke="#D4AF37" stroke-opacity=".25"/>`).join('')}
  <path d="M-6 430 L30 396 L76 430Z" fill="#2A160E" stroke="#D4AF37" stroke-opacity=".8"/>
  <circle cx="40" cy="410" r="3" fill="#FBE8A6"/></g>`,
  )
  .join('')}
<!-- jalan pelataran -->
<path d="M290 800 L330 640 H470 L510 800 H44 V956 H756 V800Z" fill="#1A0F08"/>
<path d="M330 640 L120 956 M470 640 L680 956" stroke="#D4AF37" stroke-opacity=".25"/>
${[700, 740, 790, 850, 920].map((y) => `<path d="M${400 - (y - 640) * 0.63} ${y} H${400 + (y - 640) * 0.63}" stroke="#D4AF37" stroke-opacity=".12"/>`).join('')}
<!-- pohon beringin siluet -->
${[[140, 1], [660, 1]]
  .map(
    ([x]) => `<g transform="translate(${x} 800)"><path d="M-8 0 V-200 M0 -140 L-60 -200 M0 -170 L70 -230" stroke="#0A0604" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="0" cy="-250" rx="110" ry="60" fill="#0F1A0F"/><ellipse cx="-50" cy="-210" rx="70" ry="40" fill="#14230F"/><ellipse cx="60" cy="-230" rx="70" ry="38" fill="#14230F"/></g>`,
  )
  .join('')}
<!-- pasangan dari belakang/samping, bayangan panjang -->
<ellipse cx="400" cy="820" rx="150" ry="12" fill="#000" fill-opacity=".55" filter="url(#soft${id})"/>
<path d="M370 820 L240 950 L300 950 L400 826Z" fill="#000" fill-opacity=".35"/>
${groom(358, 520, 0.82, id)}
${bride(448, 528, 0.78, id)}
${gunungan(250, 760, 0.6, 0.6)}
${Array.from({ length: 28 }, (_, i) => `<circle cx="${70 + ((i * 97) % 660)}" cy="${80 + ((i * 53) % 340)}" r="${(0.8 + (i % 3) * 0.6).toFixed(1)}" fill="#FFE9A8" fill-opacity=".7"/>`).join('')}
${petals(18, 5)}`;

/* ---------- 4. Gebyok Kencana ---------- */
const gebyok = (id) => `
<rect width="${W}" height="${H}" fill="url(#kawung${id})"/>
<circle cx="400" cy="400" r="320" fill="url(#glow${id})"/>
<!-- panel gebyok berukir -->
<rect x="70" y="100" width="660" height="700" rx="6" fill="#1B110A" stroke="url(#gold${id})" stroke-width="2.4"/>
<path d="M70 150 Q400 60 730 150" fill="#2A1A0E" stroke="url(#gold${id})" stroke-width="2"/>
${[0, 1, 2].map((i) => `<rect x="${92 + i * 216}" y="190" width="196" height="580" rx="4" fill="#24160B" stroke="#D4AF37" stroke-opacity=".55"/>
<path d="M${100 + i * 216} 200 Q${190 + i * 216} 150 ${280 + i * 216} 200" stroke="#D4AF37" stroke-opacity=".5" fill="none"/>
${Array.from({ length: 6 }, (_, k) => `<g transform="translate(${190 + i * 216} ${250 + k * 90})" fill="none" stroke="#D4AF37" stroke-opacity=".38"><path d="M0 -30 Q30 -10 0 0 Q-30 10 0 30"/><path d="M0 -30 Q-30 -10 0 0 Q30 10 0 30"/><circle r="4" fill="#D4AF37" fill-opacity=".4"/></g>`).join('')}`).join('')}
<!-- pintu tengah terbuka berpendar -->
<rect x="308" y="190" width="184" height="580" rx="4" fill="#3A2412"/>
<rect x="318" y="200" width="164" height="560" fill="url(#glow${id})"/>
<path d="M318 200 V760 M482 200 V760" stroke="url(#gold${id})" stroke-width="2"/>
<!-- tirai & kembang kelapa -->
${[[120, 1], [680, -1]]
  .map(
    ([x, d]) => `<g transform="translate(${x} 150) scale(${d} 1)"><path d="M0 0 Q40 200 10 420 Q-6 520 20 640" stroke="#8E2B2B" stroke-width="22" stroke-linecap="round" stroke-opacity=".85"/>
    <path d="M0 0 Q40 200 10 420 Q-6 520 20 640" stroke="#D4AF37" stroke-width="2" stroke-dasharray="6 8" stroke-opacity=".7"/></g>`,
  )
  .join('')}
<!-- lantai & karpet -->
<path d="M70 800 H730 V956 H70Z" fill="#120A05"/>
<path d="M240 800 H560 L640 940 H160Z" fill="#6E1F22" stroke="url(#gold${id})" stroke-opacity=".8"/>
<path d="M270 810 H530 L600 930 H200Z" fill="url(#parang${id})" fill-opacity=".6"/>
<!-- bunga rangkai -->
${[[110, 1], [690, -1]]
  .map(
    ([x, d]) => `<g transform="translate(${x} 800) scale(${d} 1)"><path d="M0 0 V-90" stroke="#3E5A2B" stroke-width="5"/><path d="M-28 0 H28 L18 -46 H-18Z" fill="#8C5A2B" stroke="#D4AF37"/>
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="${Math.cos(i) * 26}" cy="${-110 + Math.sin(i * 1.7) * 22}" r="${9 + (i % 3) * 3}" fill="${i % 2 ? '#FAF4E8' : '#E6C25A'}" fill-opacity=".92"/>`).join('')}</g>`,
  )
  .join('')}
<!-- pasangan duduk di pelaminan (kursi) -->
<g filter="url(#shadow${id})">
  <path d="M290 640 V430 Q400 380 510 430 V640Z" fill="#6E1F22" stroke="url(#gold${id})" stroke-width="2"/>
  <path d="M310 640 V450 Q400 410 490 450 V640Z" fill="none" stroke="#E5C366" stroke-opacity=".5"/>
</g>
${groom(352, 440, 0.95, id)}
${bride(452, 446, 0.92, id)}
<path d="M260 650 H540 V690 H260Z" fill="#6E1F22" stroke="url(#gold${id})"/>
${gunungan(190, 700, 0.55, 0.8)}${gunungan(610, 700, 0.55, 0.8)}
${petals(24, 9)}`;

const skyWarm = '<stop offset="0" stop-color="#2B1C12"/><stop offset=".55" stop-color="#1A120B"/><stop offset="1" stop-color="#0C0603"/>';
const skyDusk =
  '<stop offset="0" stop-color="#2A1238"/><stop offset=".35" stop-color="#8A3A3A"/><stop offset=".6" stop-color="#E58A3B"/><stop offset="1" stop-color="#2A130C"/>';

const files = {
  'prewedd-1.svg': svg('1', skyWarm, joglo('1'), 'SINAR PENDOPO', 'Pawiwahan Adat Jawa — Widodo &amp; Wilujeng'),
  'prewedd-2.svg': svg('2', skyWarm, roncen('2'), 'RONCEN MELATI', 'Solo Putri &amp; Beskap Kencana'),
  'prewedd-3.svg': svg('3', skyDusk, senja('3'), 'SENJA PELATARAN', 'Langkah Bersama Menuju Hari Bahagia'),
  'prewedd-4.svg': svg('4', skyWarm, gebyok('4'), 'GEBYOK KENCANA', 'Kehangatan Restu Keluarga'),
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(out, name), content);
  console.log('wrote', name, content.length);
}
