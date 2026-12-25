// 生成「宋律」新增 6 套变体的极简宋画意境 SVG 背景（3 浅 + 3 深）。
// 浅色（1920×1080）：竹素(bamboo-mist)、藕荷(lotus-mist)、绢帛(silk-scroll)
// 深色（1920×1200）：松烟(pine-soot)、幽篁(dark-bamboo)、紫宸(indigo-night)
// 与 generate-landscapes.mjs / generate-moonlit-night.mjs 解耦，互不覆盖。
import { writeFileSync, mkdirSync } from "node:fs";

const ASSETS = new URL("./assets/", import.meta.url);
const f = (n) => Number(n.toFixed(1));

/** 多频正弦叠加 + 1-2-1 平滑生成自然山脊。 */
function ridge(w, seed, baseY, amp, steps = 64) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y =
      baseY -
      amp *
        (0.55 +
          0.45 *
            Math.sin(t * 6.0 + seed * 2.1) *
            Math.sin(t * 11.0 + seed * 3.7) *
            (0.6 + 0.4 * Math.sin(t * 23.0 + seed)));
    pts.push([f(t * w), f(y)]);
  }
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = p;
    const c = pts[Math.min(pts.length - 1, i + 1)];
    return [b[0], f((a[1] + b[1] * 2 + c[1]) / 4)];
  });
}

function landmass(w, h, pts) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (const [x, y] of pts.slice(1)) d += ` L ${x} ${y}`;
  return `${d} L ${w} ${h} L 0 ${h} Z`;
}

function ridgeline(pts) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (const [x, y] of pts.slice(1)) d += ` L ${x} ${y}`;
  return d;
}

function stars(w, top, seeds, color, avoid) {
  const out = [];
  for (const s of seeds) {
    const x = (((Math.sin(s * 12.9898) * 43758.5453) % 1) + 1) % 1;
    const y = (((Math.sin(s * 78.233) * 12345.6789) % 1) + 1) % 1;
    const px = f(90 + x * (w - 180));
    const py = f(50 + y * (top - 50));
    if (avoid && Math.hypot(px - avoid.cx, py - avoid.cy) < avoid.r) continue;
    const r = f(0.9 + ((((s * 7) % 1) + 1) % 1) * 1.3);
    const op = f(0.2 + ((((s * 13) % 1) + 1) % 1) * 0.36);
    out.push(`<circle cx="${px}" cy="${py}" r="${r}" fill="${color}" opacity="${op}"/>`);
  }
  return out.join("");
}

/** 一片竹叶（双弧闭合路径）。 */
function bambooLeaf(x, y, len, angleDeg, color, op) {
  const rad = (angleDeg * Math.PI) / 180;
  const ex = f(x + Math.cos(rad) * len);
  const ey = f(y + Math.sin(rad) * len);
  const nx = -Math.sin(rad);
  const ny = Math.cos(rad);
  const w = len * 0.14;
  const cx1 = f(x + Math.cos(rad) * len * 0.45 + nx * w);
  const cy1 = f(y + Math.sin(rad) * len * 0.45 + ny * w);
  const cx2 = f(x + Math.cos(rad) * len * 0.45 - nx * w);
  const cy2 = f(y + Math.sin(rad) * len * 0.45 - ny * w);
  return `<path d="M ${f(x)} ${f(y)} Q ${cx1} ${cy1} ${ex} ${ey} Q ${cx2} ${cy2} ${f(x)} ${f(y)} Z" fill="${color}" opacity="${op}"/>`;
}

/** 一竿疏竹（微曲竹竿 + 竹节 + 几簇细叶）。 */
function bambooStalk(xBase, h, lean, width, segments, color, op, leafClusters = []) {
  const out = [];
  const step = h / segments;
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const x0 = xBase + lean * t0 * t0;
    const y0 = h - i * step;
    const x1 = xBase + lean * t1 * t1;
    const y1 = h - (i + 1) * step;
    const w = f(width * (1 - t0 * 0.42));
    out.push(
      `<line x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="butt" opacity="${op}"/>`
    );
    if (i > 0) {
      out.push(
        `<ellipse cx="${f(x0)}" cy="${f(y0)}" rx="${f(w * 0.92)}" ry="2.4" fill="${color}" opacity="${f(Math.min(1, op * 1.15))}"/>`
      );
    }
    const cluster = leafClusters.find((c) => c.seg === i);
    if (cluster) {
      for (const [len, ang] of cluster.leaves) {
        out.push(bambooLeaf(x0, y0, len, ang, color, f(op * 0.9)));
      }
    }
  }
  return out.join("");
}

// ---- 浅色 1：竹素（青竹冷白） --------------------------------------------
function bambooMist() {
  const W = 1920, H = 1080;
  const layers = [
    { baseY: 560, amp: 220, seed: 1.9, from: "#9EB7A6", op: 0.62 },
    { baseY: 700, amp: 250, seed: 3.4, from: "#6E9882", op: 0.68 },
    { baseY: 850, amp: 230, seed: 5.2, from: "#467560", op: 0.72 },
  ];
  let defs = `<filter id="bmBlur"><feGaussianBlur stdDeviation="56"/></filter>`;
  layers.forEach((l, i) => {
    defs += `<linearGradient id="bm${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l.from}" stop-opacity="${l.op}"/><stop offset="0.6" stop-color="${l.from}" stop-opacity="${f(l.op * 0.48)}"/><stop offset="1" stop-color="${l.from}" stop-opacity="0"/></linearGradient>`;
  });
  let body = `<ellipse cx="600" cy="480" rx="680" ry="86" fill="#FFFFFF" fill-opacity="0.34" filter="url(#bmBlur)"/>`;
  body += `<ellipse cx="1360" cy="420" rx="560" ry="74" fill="#FFFFFF" fill-opacity="0.28" filter="url(#bmBlur)"/>`;
  layers.forEach((l, i) => {
    body += `<path d="${landmass(W, H, ridge(W, l.seed, l.baseY, l.amp))}" fill="url(#bm${i})"/>`;
  });
  // 右侧疏竹三竿，形成竖向节奏与留白对比
  body += bambooStalk(1680, H, -52, 13, 9, "#2D5F4B", 0.44, [
    { seg: 4, leaves: [[92, 150], [74, 178], [62, 128]] },
    { seg: 6, leaves: [[110, 148], [88, 172], [72, 200], [66, 120]] },
    { seg: 8, leaves: [[84, 162], [68, 188], [76, 132]] },
  ]);
  body += bambooStalk(1785, H, -36, 9, 8, "#3B705A", 0.34, [
    { seg: 5, leaves: [[78, 155], [64, 192], [58, 134]] },
    { seg: 7, leaves: [[88, 144], [72, 174]] },
  ]);
  body += bambooStalk(1560, H, 28, 7, 7, "#52826E", 0.24, [
    { seg: 4, leaves: [[70, 26], [58, 52], [48, 8]] },
    { seg: 6, leaves: [[76, 18], [62, 44]] },
  ]);
  // 左下角一竿淡竹影平衡构图
  body += bambooStalk(170, H, 40, 8, 6, "#588470", 0.22, [
    { seg: 3, leaves: [[76, -18], [64, 12], [52, -40]] },
    { seg: 5, leaves: [[68, -28], [58, 4]] },
  ]);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}

// ---- 浅色 2：藕荷（钧窑月白藕粉） ----------------------------------------
function lotusMist() {
  const W = 1920, H = 1080;
  const layers = [
    { baseY: 540, amp: 200, seed: 2.3, from: "#C5AEBD", op: 0.68 },
    { baseY: 675, amp: 225, seed: 4.5, from: "#A484A0", op: 0.72 },
    { baseY: 825, amp: 210, seed: 6.1, from: "#7B5B82", op: 0.68 },
  ];
  let defs = `<filter id="lmBlur"><feGaussianBlur stdDeviation="54"/></filter>`;
  defs += `<radialGradient id="lmGlow"><stop offset="0" stop-color="#F7DFDF" stop-opacity="0.58"/><stop offset="1" stop-color="#F7DFDF" stop-opacity="0"/></radialGradient>`;
  layers.forEach((l, i) => {
    defs += `<linearGradient id="lm${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l.from}" stop-opacity="${l.op}"/><stop offset="0.58" stop-color="${l.from}" stop-opacity="${f(l.op * 0.48)}"/><stop offset="1" stop-color="${l.from}" stop-opacity="0"/></linearGradient>`;
  });
  let body = `<ellipse cx="1390" cy="270" rx="340" ry="260" fill="url(#lmGlow)"/>`;
  body += `<circle cx="1390" cy="270" r="56" fill="#FBF5F4" fill-opacity="0.62"/>`;
  body += `<ellipse cx="520" cy="490" rx="680" ry="82" fill="#FFFFFF" fill-opacity="0.32" filter="url(#lmBlur)"/>`;
  body += `<ellipse cx="1440" cy="610" rx="620" ry="68" fill="#FFFFFF" fill-opacity="0.24" filter="url(#lmBlur)"/>`;
  layers.forEach((l, i) => {
    body += `<path d="${landmass(W, H, ridge(W, l.seed, l.baseY, l.amp))}" fill="url(#lm${i})"/>`;
  });
  // 平远水面微澜与左下荷叶剪影
  body += `<rect x="0" y="888" width="${W}" height="192" fill="#C9B3C4" fill-opacity="0.22"/>`;
  body += `<rect x="280" y="922" width="160" height="2" rx="1" fill="#FFFFFF" opacity="0.45"/>`;
  body += `<rect x="640" y="956" width="210" height="2" rx="1" fill="#FFFFFF" opacity="0.36"/>`;
  body += `<rect x="1180" y="938" width="190" height="2" rx="1" fill="#FFFFFF" opacity="0.38"/>`;
  // 淡荷叶三片与花苞一点（克制点染）
  body += `<ellipse cx="320" cy="968" rx="68" ry="16" fill="#6F7A70" opacity="0.26"/>`;
  body += `<ellipse cx="430" cy="996" rx="52" ry="13" fill="#6F7A70" opacity="0.22"/>`;
  body += `<ellipse cx="220" cy="1008" rx="44" ry="10" fill="#7D867B" opacity="0.18"/>`;
  body += `<path d="M 358 966 Q 354 912 368 874" fill="none" stroke="#6F7A70" stroke-width="2.4" opacity="0.28"/>`;
  body += `<ellipse cx="370" cy="866" rx="14" ry="20" fill="#B66B7A" opacity="0.36"/>`;
  body += `<path d="M 1580 996 Q 1586 942 1572 904" fill="none" stroke="#6F7A70" stroke-width="2" opacity="0.22"/>`;
  body += `<ellipse cx="1570" cy="898" rx="11" ry="16" fill="#B66B7A" opacity="0.30"/>`;
  body += `<ellipse cx="1635" cy="994" rx="58" ry="13" fill="#6F7A70" opacity="0.20"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}

// ---- 浅色 3：绢帛（古绢浅绛赭石） ----------------------------------------
function silkScroll() {
  const W = 1920, H = 1080;
  const p0 = ridge(W, 1.4, 515, 255);
  const p1 = ridge(W, 3.1, 660, 275);
  const p2 = ridge(W, 5.5, 815, 250);
  let defs = `<filter id="ssBlur"><feGaussianBlur stdDeviation="52"/></filter>`;
  defs += `<linearGradient id="ss0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8A986" stop-opacity="0.68"/><stop offset="0.6" stop-color="#C8A986" stop-opacity="0.34"/><stop offset="1" stop-color="#C8A986" stop-opacity="0"/></linearGradient>`;
  defs += `<linearGradient id="ss1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A87A56" stop-opacity="0.72"/><stop offset="0.6" stop-color="#A87A56" stop-opacity="0.36"/><stop offset="1" stop-color="#A87A56" stop-opacity="0"/></linearGradient>`;
  defs += `<linearGradient id="ss2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7E5238" stop-opacity="0.76"/><stop offset="0.6" stop-color="#7E5238" stop-opacity="0.38"/><stop offset="1" stop-color="#7E5238" stop-opacity="0"/></linearGradient>`;
  defs += `<linearGradient id="ssSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D89A60" stop-opacity="0.32"/><stop offset="1" stop-color="#D89A60" stop-opacity="0"/></linearGradient>`;
  let body = `<ellipse cx="420" cy="280" rx="460" ry="260" fill="url(#ssSun)"/>`;
  body += `<ellipse cx="960" cy="450" rx="820" ry="80" fill="#FCF6EA" fill-opacity="0.36" filter="url(#ssBlur)"/>`;
  body += `<path d="${landmass(W, H, p0)}" fill="url(#ss0)"/>`;
  body += `<path d="${ridgeline(p0)}" fill="none" stroke="#8C6B4A" stroke-opacity="0.18" stroke-width="1.6"/>`;
  body += `<ellipse cx="620" cy="640" rx="700" ry="70" fill="#FCF6EA" fill-opacity="0.30" filter="url(#ssBlur)"/>`;
  body += `<path d="${landmass(W, H, p1)}" fill="url(#ss1)"/>`;
  body += `<path d="${ridgeline(p1)}" fill="none" stroke="#6E4A30" stroke-opacity="0.22" stroke-width="1.8"/>`;
  body += `<ellipse cx="1320" cy="760" rx="640" ry="62" fill="#FCF6EA" fill-opacity="0.24" filter="url(#ssBlur)"/>`;
  body += `<path d="${landmass(W, H, p2)}" fill="url(#ss2)"/>`;
  body += `<path d="${ridgeline(p2)}" fill="none" stroke="#5A3924" stroke-opacity="0.24" stroke-width="1.8"/>`;
  // 极简飞雁四只（两弧 V 形）
  const geese = [
    [1380, 250, 18],
    [1428, 228, 15],
    [1470, 262, 13],
    [1515, 240, 11],
  ];
  for (const [gx, gy, s] of geese) {
    body += `<path d="M ${gx - s} ${gy} Q ${gx - s * 0.4} ${gy - s * 0.45} ${gx} ${gy} Q ${gx + s * 0.4} ${gy - s * 0.45} ${gx + s} ${gy}" fill="none" stroke="#6B523E" stroke-width="2" stroke-linecap="round" opacity="0.58"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}

// ---- 深色 1：松烟（徽墨暖黑 × 琥珀高阁灯火） -----------------------------
function pineSoot() {
  const W = 1920, H = 1200;
  const p0 = ridge(W, 2.2, 505, 230);
  const p1 = ridge(W, 4.1, 725, 215);
  const p2 = ridge(W, 6.3, 910, 195);
  const WATER_Y = 928;
  const defs = `
<filter id="psHaze"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="psSoft"><feGaussianBlur stdDeviation="8"/></filter>
<radialGradient id="psAmber"><stop offset="0" stop-color="#F7C97A" stop-opacity="0.72"/><stop offset="0.35" stop-color="#C98A3E" stop-opacity="0.32"/><stop offset="1" stop-color="#C98A3E" stop-opacity="0"/></radialGradient>
<radialGradient id="psSkyGlow"><stop offset="0" stop-color="#5B4630" stop-opacity="0.34"/><stop offset="1" stop-color="#161411" stop-opacity="0"/></radialGradient>
<linearGradient id="psM0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A5844" stop-opacity="0.74"/><stop offset="1" stop-color="#2E261E" stop-opacity="0.46"/></linearGradient>
<linearGradient id="psM1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3C2E" stop-opacity="0.88"/><stop offset="1" stop-color="#1D1712" stop-opacity="0.62"/></linearGradient>
<linearGradient id="psM2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E251D"/><stop offset="1" stop-color="#0D0B09"/></linearGradient>
<linearGradient id="psWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18130E"/><stop offset="1" stop-color="#090706"/></linearGradient>`;
  const px = 1605, py = 782; // 亭阁右移下沉，避开中央输入框遮挡
  const body = `
<rect width="${W}" height="${H}" fill="#120F0C"/>
<ellipse cx="1440" cy="340" rx="560" ry="340" fill="url(#psSkyGlow)"/>
${stars(W, 420, [1.2, 3.8, 5.4, 7.1, 9.5, 11.7, 13.3, 15.8, 18.2, 20.4, 22.9, 25.1, 27.6, 30.2, 32.8, 35.1, 38.4, 41.2], "#EFE2C8")}
<path d="${landmass(W, H, p0)}" fill="url(#psM0)"/>
<path d="${ridgeline(p0)}" fill="none" stroke="#B79E7E" stroke-opacity="0.18" stroke-width="1.6"/>
<ellipse cx="960" cy="600" rx="900" ry="64" fill="#D4B88E" fill-opacity="0.10" filter="url(#psHaze)"/>
<path d="${landmass(W, H, p1)}" fill="url(#psM1)"/>
<path d="${ridgeline(p1)}" fill="none" stroke="#C9A878" stroke-opacity="0.22" stroke-width="1.6"/>
<ellipse cx="980" cy="804" rx="880" ry="56" fill="#D4B88E" fill-opacity="0.09" filter="url(#psHaze)"/>
<path d="${landmass(W, H, p2)}" fill="url(#psM2)"/>
<path d="${ridgeline(p2)}" fill="none" stroke="#C9A878" stroke-opacity="0.20" stroke-width="1.5"/>
<rect x="0" y="${WATER_Y}" width="${W}" height="${H - WATER_Y}" fill="url(#psWater)"/>
<ellipse cx="960" cy="${WATER_Y + 6}" rx="980" ry="26" fill="#D4B88E" opacity="0.08" filter="url(#psHaze)"/>
<ellipse cx="${px}" cy="${py + 12}" rx="170" ry="125" fill="url(#psAmber)" filter="url(#psHaze)"/>
<g fill="#0E0B09">
  <rect x="${px - 36}" y="${py + 22}" width="72" height="36"/>
  <path d="M ${px - 62} ${py + 24} Q ${px} ${py - 2} ${px + 62} ${py + 24} Z"/>
  <path d="M ${px - 44} ${py + 4} Q ${px} ${py - 28} ${px + 44} ${py + 4} Z"/>
</g>
<rect x="${px - 10}" y="${py + 26}" width="20" height="22" rx="2" fill="#F8D892"/>
<circle cx="${px}" cy="${py + 36}" r="28" fill="#E8AE5A" opacity="0.34" filter="url(#psSoft)"/>
<ellipse cx="${px}" cy="${WATER_Y + 46}" rx="42" ry="4" fill="#F0C274" opacity="0.46"/>
<ellipse cx="${px - 8}" cy="${WATER_Y + 78}" rx="56" ry="3.4" fill="#D99B4E" opacity="0.30"/>
<ellipse cx="${px + 6}" cy="${WATER_Y + 114}" rx="68" ry="3" fill="#C4863C" opacity="0.20"/>
<ellipse cx="${px - 4}" cy="${WATER_Y + 156}" rx="82" ry="2.6" fill="#B87A32" opacity="0.14"/>
<path d="M 240 1200 L 240 940 M 240 1010 L 180 960 M 240 990 L 305 948 M 240 950 L 195 908" stroke="#090705" stroke-width="10" stroke-linecap="round" fill="none"/>
<ellipse cx="195" cy="908" rx="68" ry="18" fill="#0B0907" opacity="0.92"/>
<ellipse cx="305" cy="948" rx="74" ry="19" fill="#0B0907" opacity="0.88"/>
<ellipse cx="180" cy="962" rx="64" ry="16" fill="#0B0907" opacity="0.88"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}

// ---- 深色 2：幽篁（墨竹深林 × 碧月萤火） ---------------------------------
function darkBamboo() {
  const W = 1920, H = 1200;
  const p0 = ridge(W, 2.7, 535, 225);
  const p1 = ridge(W, 5.1, 760, 200);
  const WATER_Y = 930;
  const MOON = { cx: 1380, cy: 295, r: 52 };
  const defs = `
<filter id="dbHaze"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="dbSoft"><feGaussianBlur stdDeviation="7"/></filter>
<radialGradient id="dbMoonGlow"><stop offset="0" stop-color="#C8E8D8" stop-opacity="0.54"/><stop offset="0.45" stop-color="#6FAE92" stop-opacity="0.22"/><stop offset="1" stop-color="#6FAE92" stop-opacity="0"/></radialGradient>
<linearGradient id="dbM0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#487562" stop-opacity="0.72"/><stop offset="1" stop-color="#192D24" stop-opacity="0.46"/></linearGradient>
<linearGradient id="dbM1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27473A" stop-opacity="0.90"/><stop offset="1" stop-color="#0D1914" stop-opacity="0.72"/></linearGradient>
<linearGradient id="dbWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1E17"/><stop offset="1" stop-color="#060D0A"/></linearGradient>`;
  let body = `<rect width="${W}" height="${H}" fill="#0A120F"/>`;
  body += stars(W, 420, [2.1, 4.4, 6.2, 8.9, 10.3, 12.6, 14.9, 17.5, 19.8, 22.1, 24.7, 27.3, 29.9, 33.4, 36.7], "#D8EAE0", { cx: MOON.cx, cy: MOON.cy, r: 210 });
  body += `<ellipse cx="${MOON.cx}" cy="${MOON.cy}" rx="280" ry="250" fill="url(#dbMoonGlow)"/>`;
  body += `<circle cx="${MOON.cx}" cy="${MOON.cy}" r="${MOON.r}" fill="#E1F2E8" fill-opacity="0.90"/>`;
  body += `<path d="${landmass(W, H, p0)}" fill="url(#dbM0)"/>`;
  body += `<path d="${ridgeline(p0)}" fill="none" stroke="#8EC9AE" stroke-opacity="0.20" stroke-width="1.6"/>`;
  body += `<ellipse cx="940" cy="650" rx="920" ry="62" fill="#B6DCC9" fill-opacity="0.11" filter="url(#dbHaze)"/>`;
  body += `<path d="${landmass(W, H, p1)}" fill="url(#dbM1)"/>`;
  body += `<path d="${ridgeline(p1)}" fill="none" stroke="#7FC4A2" stroke-opacity="0.24" stroke-width="1.8"/>`;
  body += `<rect x="0" y="${WATER_Y}" width="${W}" height="${H - WATER_Y}" fill="url(#dbWater)"/>`;
  // 湖面碎月水痕
  body += `<ellipse cx="${MOON.cx}" cy="${WATER_Y + 28}" rx="34" ry="3.2" fill="#CFEADF" opacity="0.52"/>`;
  body += `<ellipse cx="${MOON.cx - 12}" cy="${WATER_Y + 58}" rx="48" ry="3" fill="#B8DFCE" opacity="0.34"/>`;
  body += `<ellipse cx="${MOON.cx + 10}" cy="${WATER_Y + 94}" rx="62" ry="2.8" fill="#A0CEBA" opacity="0.22"/>`;
  body += `<ellipse cx="${MOON.cx - 6}" cy="${WATER_Y + 138}" rx="74" ry="2.4" fill="#88B8A2" opacity="0.14"/>`;
  // 右侧与左侧修竹深影
  body += bambooStalk(1700, H, -68, 16, 10, "#08100C", 0.90, [
    { seg: 4, leaves: [[104, 152], [86, 178], [72, 128]] },
    { seg: 6, leaves: [[124, 146], [98, 172], [84, 200], [74, 118]] },
    { seg: 8, leaves: [[96, 160], [78, 186]] },
  ]);
  body += bambooStalk(1805, H, -44, 12, 9, "#0A1410", 0.78, [
    { seg: 5, leaves: [[92, 158], [76, 188], [66, 130]] },
    { seg: 7, leaves: [[100, 144], [82, 174]] },
  ]);
  body += bambooStalk(1585, H, 32, 9, 8, "#162A22", 0.56, [
    { seg: 5, leaves: [[82, 24], [66, 48]] },
    { seg: 7, leaves: [[88, 16], [70, 42]] },
  ]);
  body += bambooStalk(190, H, 48, 11, 7, "#0B1511", 0.74, [
    { seg: 4, leaves: [[86, -16], [72, 12], [60, -38]] },
    { seg: 6, leaves: [[80, -24], [66, 6]] },
  ]);
  // 萤火微光（暖金点缀）
  const fireflies = [
    [1520, 760, 5.5],
    [1640, 680, 4.2],
    [1460, 880, 4.8],
    [280, 790, 4.5],
    [390, 870, 3.6],
  ];
  for (const [fx, fy, r] of fireflies) {
    body += `<circle cx="${fx}" cy="${fy}" r="${r * 4.5}" fill="#DFBA6A" opacity="0.30" filter="url(#dbSoft)"/>`;
    body += `<circle cx="${fx}" cy="${fy}" r="${r}" fill="#F6DEA0" opacity="0.95"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}

// ---- 深色 3：紫宸（玄靛夜空 × 雪青月华） ---------------------------------
function indigoNight() {
  const W = 1920, H = 1200;
  const p0 = ridge(W, 1.6, 515, 245);
  const p1 = ridge(W, 3.9, 735, 215);
  const p2 = ridge(W, 6.2, 905, 185);
  const WATER_Y = 924;
  const MOON = { cx: 1470, cy: 290, r: 50 };
  const defs = `
<filter id="inHaze"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="inSoft"><feGaussianBlur stdDeviation="7"/></filter>
<radialGradient id="inMoonGlow"><stop offset="0" stop-color="#E2D4F4" stop-opacity="0.56"/><stop offset="0.45" stop-color="#9A78C4" stop-opacity="0.24"/><stop offset="1" stop-color="#9A78C4" stop-opacity="0"/></radialGradient>
<mask id="inCrescent"><rect width="${W}" height="${H}" fill="#FFFFFF"/><circle cx="${MOON.cx + 22}" cy="${MOON.cy - 10}" r="${f(MOON.r * 0.90)}" fill="#000000"/></mask>
<linearGradient id="inM0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A5A8C" stop-opacity="0.72"/><stop offset="1" stop-color="#28213B" stop-opacity="0.46"/></linearGradient>
<linearGradient id="inM1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#40355B" stop-opacity="0.88"/><stop offset="1" stop-color="#191426" stop-opacity="0.64"/></linearGradient>
<linearGradient id="inM2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B233D"/><stop offset="1" stop-color="#0B0912"/></linearGradient>
<linearGradient id="inWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141021"/><stop offset="1" stop-color="#08060D"/></linearGradient>
<linearGradient id="inShaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DFD2F2" stop-opacity="0.34"/><stop offset="1" stop-color="#8B72B0" stop-opacity="0"/></linearGradient>`;
  let body = `<rect width="${W}" height="${H}" fill="#0F0C16"/>`;
  body += stars(
    W,
    430,
    [1.3, 2.8, 4.1, 5.9, 7.2, 8.7, 10.1, 11.9, 13.4, 15.2, 16.9, 18.4, 20.2, 21.8, 23.5, 25.3, 26.8, 28.6, 30.4, 32.1, 33.9, 35.6, 37.2, 39.1, 41.5, 43.2],
    "#EFE8F8",
    { cx: MOON.cx, cy: MOON.cy, r: 220 }
  );
  body += `<ellipse cx="${MOON.cx}" cy="${MOON.cy}" rx="280" ry="250" fill="url(#inMoonGlow)"/>`;
  // 弦月（使用 SVG mask 真镂空，避免遮罩圆在月晕上留下暗盘痕迹）
  body += `<circle cx="${MOON.cx}" cy="${MOON.cy}" r="${MOON.r}" fill="#F0E8F9" fill-opacity="0.96" mask="url(#inCrescent)"/>`;
  body += `<path d="${landmass(W, H, p0)}" fill="url(#inM0)"/>`;
  body += `<path d="${ridgeline(p0)}" fill="none" stroke="#C5B2DE" stroke-opacity="0.22" stroke-width="1.6"/>`;
  body += `<ellipse cx="960" cy="615" rx="900" ry="60" fill="#D9CBEB" fill-opacity="0.11" filter="url(#inHaze)"/>`;
  body += `<path d="${landmass(W, H, p1)}" fill="url(#inM1)"/>`;
  body += `<path d="${ridgeline(p1)}" fill="none" stroke="#B69ED6" stroke-opacity="0.24" stroke-width="1.8"/>`;
  body += `<ellipse cx="940" cy="806" rx="880" ry="52" fill="#D9CBEB" fill-opacity="0.09" filter="url(#inHaze)"/>`;
  body += `<path d="${landmass(W, H, p2)}" fill="url(#inM2)"/>`;
  body += `<path d="${ridgeline(p2)}" fill="none" stroke="#C8B4E3" stroke-opacity="0.24" stroke-width="1.8"/>`;
  body += `<rect x="0" y="${WATER_Y}" width="${W}" height="${H - WATER_Y}" fill="url(#inWater)"/>`;
  body += `<path d="M ${MOON.cx - 38} ${WATER_Y} L ${MOON.cx + 38} ${WATER_Y} L ${MOON.cx + 66} ${H} L ${MOON.cx - 66} ${H} Z" fill="url(#inShaft)" opacity="0.72"/>`;
  body += `<ellipse cx="${MOON.cx}" cy="${WATER_Y + 26}" rx="32" ry="3" fill="#E6DBF4" opacity="0.54"/>`;
  body += `<ellipse cx="${MOON.cx - 14}" cy="${WATER_Y + 58}" rx="48" ry="2.8" fill="#CEBCE6" opacity="0.34"/>`;
  body += `<ellipse cx="${MOON.cx + 12}" cy="${WATER_Y + 96}" rx="64" ry="2.6" fill="#B59ED4" opacity="0.22"/>`;
  body += `<ellipse cx="${MOON.cx - 8}" cy="${WATER_Y + 142}" rx="78" ry="2.4" fill="#9E86C0" opacity="0.14"/>`;
  // 远处一抹绛金宫灯倒影作为暖点
  body += `<ellipse cx="420" cy="896" rx="46" ry="32" fill="#D69B78" opacity="0.44" filter="url(#inHaze)"/>`;
  body += `<circle cx="420" cy="896" r="6" fill="#F2CAA8" opacity="0.96"/>`;
  body += `<ellipse cx="420" cy="${WATER_Y + 24}" rx="18" ry="2.6" fill="#E8B692" opacity="0.44"/>`;
  body += `<ellipse cx="416" cy="${WATER_Y + 52}" rx="26" ry="2.4" fill="#D69B78" opacity="0.24"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
}

const jobs = [
  ["bamboo-mist", bambooMist],
  ["lotus-mist", lotusMist],
  ["silk-scroll", silkScroll],
  ["pine-soot", pineSoot],
  ["dark-bamboo", darkBamboo],
  ["indigo-night", indigoNight],
];

mkdirSync(ASSETS, { recursive: true });
for (const [name, fn] of jobs) {
  const svg = fn();
  const uri = "data:image/svg+xml," + encodeURIComponent(svg);
  writeFileSync(new URL(`${name}.svg`, ASSETS), svg);
  writeFileSync(new URL(`${name}.uri.txt`, ASSETS), uri);
  console.log(`${name}: svg=${Buffer.byteLength(svg)}B uri=${Buffer.byteLength(uri)}B`);
}
