// 故事版画面的共用件：画笔、天、海、船、城、陶罐……和放映的规矩。每一章的画面（<slug>-<章号>.js）只写布景与每一刻。
// 画风：夜空、金线，不画人、不写字。一个人 = 一点光。画板 400×300，中间一定看得见，宽屏两边露出更多。
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x) => { const k = cl(x); return k * k * (3 - 2 * k); };
export const ramp = (s, a, b) => ease((s - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const TAU = Math.PI * 2;
export const GOLD = '231,191,106', PALE = '164,182,222', LAMP = '206,222,255';
export const L = -420, R = 820; // 画到多宽：宽屏两边会露出来

export const seeded = (n) => { let s = n; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
export const DUST = (() => { const r = seeded(77); return Array.from({ length: 170 }, () => { const x = L + r() * (R - L); return [x, 70 - (x - 200) * 0.2 + (r() + r() + r() - 1.5) * 46, 0.25 + r() * 0.35]; }); })();
export const STARS = (() => { const r = seeded(7); return Array.from({ length: 150 }, () => [L + r() * (R - L), -120 + r() * 300, 0.4 + r() * 0.9, r() * TAU]); })();

/** 光晕的贴图：一种颜色只画一次渐变，之后一直贴。一幕上百点光时省一大半；没有 DOM（测试）时返回 null，照旧现画 */
const HALOS = new Map();
function halo(c) {
  if (typeof document === 'undefined') return null;
  if (!HALOS.has(c)) {
    const v = document.createElement('canvas'); v.width = v.height = 128;
    const h = v.getContext('2d'), q = h.createRadialGradient(64, 64, 0, 64, 64, 64);
    q.addColorStop(0, `rgba(${c},0.55)`); q.addColorStop(0.3, `rgba(${c},0.17)`); q.addColorStop(1, `rgba(${c},0)`);
    h.fillStyle = q; h.fillRect(0, 0, 128, 128); HALOS.set(c, v);
  }
  return HALOS.get(c);
}

/**
 * 一章的放映员。beats 每一刻：at 是正文那一段里的几个字，set 布景，dur 演几秒，p 要变到的样子；start 每个布景的起始样子；
 * sets(kit) 返回 { 布景名: ({ s, now, p, B, half }) => 画 }：s 这一刻演了几秒（到 dur 停），now 一直走，B 是这一刻。
 */
export function makeFilm(g, { beats: BEATS, start: START, sets }, { still = false, fit = [400, 290], cx = 0.5 } = {}) {
  let i = -1, s = 0, now = 0, phase = 0, cut = 1, from = {}, p = {};
  let bold = 1; // 画得很小时（书的封面）线要加粗，不然看不见
  let x0 = L, x1 = R; // 看得见的左右边：海浪只画这一段，手机省一大半
  const b = () => BEATS[i];
  const seen = (x, m) => x + m > x0 && x - m < x1; // 这一块在不在画面里

  // ── 画笔 ──
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); };
  const ink = (c, a, w = 1) => { g.strokeStyle = `rgba(${c},${cl(a)})`; g.lineWidth = w * bold; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  const fill = (c) => { g.fillStyle = c; g.fill(); };
  const ring = (x, y, r, c, a, w = 1) => { if (r <= 0 || a <= 0) return; g.beginPath(); g.arc(x, y, r, 0, TAU); ink(c, a, w); };
  const seg = (x1, y1, x2, y2, c, a, w) => { path([[x1, y1], [x2, y2]]); ink(c, a, w); };
  const at = (x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); f(); g.restore(); };
  const light = (x, y, r, c, a) => {
    if (a <= 0.01) return;
    const pic = halo(c);
    if (pic) { const was = g.globalAlpha; g.globalAlpha = was * cl(a); g.drawImage(pic, x - r * 6, y - r * 6, r * 12, r * 12); g.globalAlpha = was; } else {
    const q = g.createRadialGradient(x, y, 0, x, y, r * 6);
    q.addColorStop(0, `rgba(${c},${0.55 * a})`); q.addColorStop(0.3, `rgba(${c},${0.17 * a})`); q.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = q; g.fillRect(x - r * 6, y - r * 6, r * 12, r * 12);
    }
    g.beginPath(); g.arc(x, y, r, 0, TAU); fill(`rgba(${c === GOLD ? '255,226,158' : c === LAMP ? '232,240,255' : c},${a})`);
  };
  const jonah = (x, y, a = 1, r = 4) => light(x, y, r * (1 + 0.06 * Math.sin(now * 2.2)), GOLD, a);

  function sky(clear = 1) {
    const q = g.createLinearGradient(0, -100, 0, 250);
    q.addColorStop(0, '#070c1c'); q.addColorStop(1, clear > 0.5 ? '#1c2c50' : '#16223f');
    g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
    for (const [x, y, r] of DUST) { g.fillStyle = `rgba(190,204,240,${0.42 * clear})`; g.fillRect(x, y, r * 2, r * 2); }
    for (const [x, y, r, t] of STARS) { if (r > 1.15) { const q = r * 3.4 * (0.8 + 0.2 * Math.sin(now + t)); seg(x - q, y, x + q, y, LAMP, 0.4 * clear, 0.5); seg(x, y - q, x, y + q, LAMP, 0.4 * clear, 0.5); } g.beginPath(); g.arc(x, y, r, 0, TAU); fill(`rgba(214,224,248,${clear * (0.45 + 0.3 * Math.sin(now * 1.3 + t))})`); }
  }
  /** 海面第 k 层在 x 处的高度。storm 越大浪越高、浪尖越尖 */
  const sea = (x, k, storm, base = 178) => {
    const amp = (1.3 + 31 * storm) * (0.72 + k * 0.07), a = Math.sin(x * 0.0165 + phase + k * 0.9), c = Math.sin(x * 0.037 - phase * 1.25 + k * 2.1);
    return base + k * 11 - amp * (lerp(a, 1 - 2 * Math.abs(Math.sin((x * 0.0165 + phase + k * 0.9) / 2)), storm * 0.55) + c * 0.32);
  };
  function water(k0, k1, storm, base) {
    const a = L + Math.floor((x0 - L) / 7 - 3) * 7, stop = Math.min(R, x1 + 21);
    for (let k = k0; k <= k1; k++) {
      const pts = []; for (let x = a; x <= stop; x += 7) pts.push([x, sea(x, k, storm, base)]);
      path(pts); g.lineTo(stop, 700); g.lineTo(a, 700); g.closePath();
      fill(`rgb(${13 + k * 1.2},${22 + k * 1.8},${44 + k * 3})`);
      // 每层三条平行的排线，像版画的水纹
      for (let n = 0; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 2.7 + n * n * 0.3])); ink(PALE, (n ? 0.27 - n * 0.045 : 0.62) - k * 0.022, n ? 0.55 : 1); }
      // 浪背风那一面的短排线
      if (storm > 0.12) { g.beginPath(); for (let m = 2; m < pts.length - 2; m++) { const [x, y] = pts[m], d = pts[m + 2][1] - pts[m - 2][1]; if (d > 3) { const q = Math.min(16, d * 1.1); g.moveTo(x, y + 2); g.lineTo(x - q * 0.45, y + 2 + q); } } ink(PALE, 0.2, 0.6); }
    }
  }
  /** 船：原点在吃水线中间。oars 桨伸出多少，reach 桨划到哪 */
  function ship({ sail = 1, oars = 0 } = {}) {
    const hull = () => { g.beginPath(); g.moveTo(-60, -21); g.quadraticCurveTo(-52, 15, -27, 17); g.lineTo(29, 17); g.quadraticCurveTo(55, 13, 63, -27); g.quadraticCurveTo(44, -9, 0, -8); g.quadraticCurveTo(-40, -8, -60, -21); g.closePath(); };
    for (const d of [-1, 1]) { for (let n = 1; n < 6; n++) { const k = n / 6; seg(d * lerp(27, 2, k), lerp(-9, -76, k), d * lerp(17, 1, k), lerp(-9, -76, k), PALE, 0.4, 0.6); } seg(d * 27, -9, d * 2, -78, PALE, 0.5, 0.7); seg(d * 17, -9, d, -78, PALE, 0.5, 0.7); }
    jar(-44, -10, 12, 0.7); jar(-36, -8, 12, 0.7); bale(38, -9, 13, 10, 0.7);
    g.beginPath(); g.moveTo(-60, -21); g.bezierCurveTo(-68, -34, -58, -42, -53, -35); g.bezierCurveTo(-51, -30, -57, -28, -58, -32); ink(GOLD, 0.95, 1.4);
    g.beginPath(); g.moveTo(63, -27); g.quadraticCurveTo(70, -36, 66, -42); ink(GOLD, 0.95, 1.4);
    seg(0, -9, 0, -86, PALE, 0.95, 2.2); for (let n = 0; n < 7; n++) seg(-1.8, -18 - n * 8, 1.8, -19 - n * 8, GOLD, 0.6, 0.7);
    { const q = Math.sin(now * 3) * 2; g.beginPath(); g.moveTo(0, -86); g.quadraticCurveTo(-8, -90 + q, -17, -85 - q); g.lineTo(0, -80); ink(GOLD, 0.8, 0.9); }
    seg(-60, -21, 0, -84, PALE, 0.35, 0.7); seg(62, -26, 0, -84, PALE, 0.35, 0.7);
    // 帆：风平时张开，风暴里收起来卷在横杆上
    const h = lerp(5, 46, sail), belly = 9 * sail;
    g.beginPath(); g.moveTo(-31, -77); g.lineTo(31, -77); g.quadraticCurveTo(31 + belly, -77 + h / 2, 27, -77 + h); g.quadraticCurveTo(0, -77 + h + belly * 0.7, -27, -77 + h); g.quadraticCurveTo(-31 + belly, -77 + h / 2, -31, -77);
    fill('#22345c'); ink(PALE, 0.9, 1.1);
    if (sail > 0.3) for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(n * 11, -77); g.quadraticCurveTo(n * 11 + belly, -77 + h / 2, n * 10, -76 + h); ink(PALE, 0.28 * sail, 0.7); }
    if (sail > 0.3) for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(-30, -77 + (h * n) / 5); g.quadraticCurveTo(belly, -77 + (h * n) / 5 + belly * 0.6, 30, -77 + (h * n) / 5); ink(PALE, 0.2 * sail, 0.5); }
    else for (let n = -3; n <= 3; n++) { ell(n * 9, -74.5, 1.8, 4); ink(GOLD, 0.7, 0.8); } // 卷起来的帆，一圈圈绳子捆着
    seg(-35, -77, 35, -77, PALE, 0.95, 2);
    hull(); fill('#121c36'); ink(GOLD, 0.95, 1.5);
    g.save(); hull(); g.clip();
    for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-64, -13 + n * 7); g.quadraticCurveTo(0, 2 + n * 7, 66, -18 + n * 7); ink(GOLD, 0.32, 0.7); }
    for (let n = 0; n < 17; n++) { const x = -52 + n * 6.6; for (const m of [0, 1]) { ell(x + m * 3, -5 + m * 7 - Math.abs(x) * 0.05, 0.7, 0.7); fill(`rgba(${GOLD},0.7)`); } }
    for (let n = 0; n < 24; n++) { const x = -56 + n * 5; seg(x, 8 + (n % 3), x + 3.4, 17, PALE, 0.22, 0.6); } // 船底的暗面
    g.restore();
    g.beginPath(); g.moveTo(-57, -26); g.quadraticCurveTo(-30, -14, 0, -13); g.quadraticCurveTo(40, -13, 60, -31); ink(GOLD, 0.6, 0.8); for (let n = 0; n < 10; n++) { const x = -46 + n * 10.4, y = -13 - (x * x) * 0.0033; seg(x, y, x, y + 5, GOLD, 0.55, 0.8); } // 船舷的栏杆
    seg(-46, -20, -63, 17, GOLD, 0.9, 1.5); path([[-60, 9], [-67, 21], [-61, 24], [-56, 11]]); g.closePath(); fill('#121c36'); ink(GOLD, 0.9, 1); // 舵桨
    if (oars > 0.02) for (let n = 0; n < 5; n++) {
      const t = now * 3.1, a = Math.sin(t) * 0.42, x = -32 + n * 15, lift = Math.max(0, Math.cos(t)) * 7;
      const ex = x + Math.sin(a) * 34 * oars, ey = 1 + 33 * oars - lift;
      seg(x, 0, ex, ey, GOLD, 0.95 * oars, 1.5); seg(lerp(x, ex, 0.8), lerp(0, ey, 0.8), ex, ey, GOLD, oars, 3.4);
    }
  }
  /** 从天上扔下来的风：一束弯线冲向海面 */
  function wind(a) {
    if (a <= 0.02) return;
    for (let n = 0; n < 26; n++) {
      const t = (now * 0.55 + n * 0.381) % 1, x = 620 - n * 27, y = -70 + (n % 4) * 13, k0 = cl(t * 1.5 - 0.45), k1 = cl(t * 1.5);
      const pts = []; for (let k = k0; k <= k1 + 0.001; k += 0.04) pts.push([x - 165 * k + 26 * Math.sin(k * 5 + n), y + 235 * k * (0.75 + 0.25 * k)]);
      if (pts.length > 1) { path(pts); ink(n % 3 ? PALE : GOLD, a * 0.62 * Math.sin(Math.PI * t), n % 2 ? 0.7 : 1.3); if (n % 4 === 0) { const [ex, ey] = pts.at(-1); g.beginPath(); for (let q = 0; q < 5.4; q += 0.3) g.lineTo(ex - 9 + Math.cos(q) * (9 - q * 1.4), ey + Math.sin(q) * (9 - q * 1.4)); ink(PALE, a * 0.6 * Math.sin(Math.PI * t), 0.9); } }
    }
  }

  const ell = (x, y, rx, ry, rot = 0, a = 0, b = TAU) => { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a, b); }; // 从无到有时半径可能算成负的，浏览器会报错
  /** 陶罐，底在 (x, y)，高 h */
  const jar = (x, y, h, a = 0.85) => at(x, y, 0, () => { g.beginPath(); g.moveTo(-h * 0.16, -h); g.lineTo(h * 0.16, -h); g.lineTo(h * 0.12, -h * 0.82); g.bezierCurveTo(h * 0.5, -h * 0.66, h * 0.36, -h * 0.2, h * 0.1, 0); g.lineTo(-h * 0.1, 0); g.bezierCurveTo(-h * 0.36, -h * 0.2, -h * 0.5, -h * 0.66, -h * 0.12, -h * 0.82); g.closePath(); fill('#1a2747'); ink(GOLD, a, 0.9); for (const k of [0.62, 0.52]) seg(-h * 0.31, -h * k, h * 0.31, -h * k, GOLD, a * 0.55, 0.6); g.beginPath(); g.arc(-h * 0.2, -h * 0.8, h * 0.11, 1.6, 4.9); ink(GOLD, a * 0.8, 0.8); g.beginPath(); g.arc(h * 0.2, -h * 0.8, h * 0.11, -1.8, 1.5); ink(GOLD, a * 0.8, 0.8); });
  /** 捆好的货包 */
  const bale = (x, y, w, h, a = 0.8) => { g.beginPath(); g.roundRect(x - w / 2, y - h, w, h, 2.5); fill('#17233f'); ink(GOLD, a, 0.9); for (let n = 1; n < 4; n++) seg(x - w / 2 + 1, y - h + (h * n) / 4, x + w / 2 - 1, y - h + (h * n) / 4, PALE, a * 0.25, 0.5); seg(x - w * 0.2, y - h, x - w * 0.2, y, GOLD, a * 0.7, 0.8); seg(x + w * 0.2, y - h, x + w * 0.2, y, GOLD, a * 0.7, 0.8); };
  /** 盘起来的绳子 */
  const coil = (x, y, w, a = 0.7) => { for (let n = 0; n < 4; n++) { ell(x, y - n * 2.2, w - n * 0.8, w * 0.32); fill('#141f3b'); ink(PALE, a, 0.8); } };
  /** 椰枣树：树干带一节一节的纹，叶子随风轻摆 */
  const palm = (x, y, h, a = 0.7) => { const top = [x + h * 0.1, y - h]; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.5, ...top); ink(PALE, a, 1.5); for (let n = 1; n < 7; n++) seg(x - 1.6 + n * n * h * 0.002, y - (h * n) / 7, x + 1.8 + n * n * h * 0.002, y - (h * n) / 7 - 1, PALE, a * 0.6, 0.6); for (let n = 0; n < 8; n++) { const t = Math.PI + (n / 7) * Math.PI, w = Math.sin(now * 0.9 + n) * 1.2, lx = top[0] + Math.cos(t) * h * 0.4 + w, ly = top[1] + Math.sin(t) * h * 0.2 + Math.abs(Math.cos(t)) * h * 0.2; g.beginPath(); g.moveTo(...top); g.quadraticCurveTo(top[0] + Math.cos(t) * h * 0.24, top[1] + Math.sin(t) * h * 0.27 - 2, lx, ly); ink(PALE, a, 0.9); } };
  /** 远山：几道山脊，下面跟着排线 */
  const HILLS = (() => { const q = seeded(19), out = []; for (let k = 0; k < 2; k++) { const ph = q() * 9; out.push((x) => (k ? 15 : 27) * (0.55 + 0.3 * Math.sin(x * 0.011 + ph) + 0.22 * Math.sin(x * 0.027 + ph * 2))); } return out; })();
  function hills(gy, x0, x1, a = 1) { HILLS.forEach((h, k) => { const pts = []; for (let x = x0; x <= x1; x += 6) pts.push([x, gy - Math.max(0, h(x) * Math.min(1, (x - x0) / 70, (x1 - x) / 70))]); path(pts); g.lineTo(x1, gy); g.lineTo(x0, gy); g.closePath(); g.globalAlpha = a; fill(k ? '#121c38' : '#182548'); g.globalAlpha = 1; for (let n = 0; n < 4; n++) { path(pts.map(([x, y]) => [x, Math.min(gy, y + n * 3.6)])); ink(PALE, a * (n ? 0.15 : 0.5), n ? 0.5 : 0.9); } }); }
  /** 云：一团团圆弧叠成的云带，里面再套细线。a 浓淡 */
  const CLOUDS = (() => { const q = seeded(43); return Array.from({ length: 13 }, (_, n) => [L + n * 98 + q() * 40, -32 + q() * 58, 26 + q() * 24, q() * 9]); })();
  function clouds(a, part = 0) { // part：从中间往两边让开多远
    if (a <= 0.02) return;
    g.globalAlpha = cl(a);
    for (const [x0, y, w, t] of CLOUDS) { const x = x0 + Math.sin(now * 0.12 + t) * 14 + (x0 < 200 ? -part : part); if (!seen(x, w * 1.7)) continue; for (const [dx, dy, k] of [[-w * 0.95, 7, 0.58], [w * 0.95, 8, 0.52], [0, 0, 0.9]]) { ell(x + dx, y + dy, w * k, w * k * 0.56); fill('#0e1730'); for (let n = 0; n < 5; n++) { ell(x + dx, y + dy + n * 1.4, w * k * (1 - n * 0.17), w * k * 0.56 * (1 - n * 0.17), 0, n ? 0.25 : 0.1, Math.PI - (n ? 0.5 : 0.1)); ink(PALE, n ? 0.24 : 0.62, n ? 0.6 : 1); } } }
    g.globalAlpha = 1;
  }
  /** 月亮和水里的月光 */
  function moon(x, y, a, sea0) {
    if (a <= 0.02) return;
    { const q = g.createRadialGradient(x, y, 12, x, y, 62); q.addColorStop(0, `rgba(${GOLD},${0.26 * a})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - 62, y - 62, 124, 124); }
    ell(x, y, 17, 17); g.globalAlpha = a; fill('#e9d7a6'); g.globalAlpha = 1; ink(GOLD, 0.9 * a, 1.2);
    for (const [cx, cy, q] of [[4, -5, 4], [7, 6, 2.6], [-5, 6, 3.4], [-6, -6, 2.2], [0, 0, 1.6]]) { ell(x + cx, y + cy, q, q); fill(`rgba(150,128,84,${0.3 * a})`); ell(x + cx, y + cy, q, q, 0, 2.6, 5.2); ink('112,92,56', 0.6 * a, 0.6); }
    for (let n = 0; n < 5; n++) { ell(x - n * 1.6, y, 16.5 - n * 1.6, 16.5, 0, Math.PI / 2, Math.PI * 1.5); ink('112,92,56', 0.35 * a, 0.6); }
    if (sea0) for (let n = 0; n < 15; n++) { const w = (5 + n * 1.5) * (0.6 + 0.4 * Math.sin(now * 1.7 + n * 1.9)), cx = x + Math.sin(now * 0.8 + n * 2.3) * 4; seg(cx - w, sea0 + n * 6.4, cx + w, sea0 + n * 6.4, GOLD, a * (0.6 - n * 0.032), 1); }
  }
  /** 浪尖的白沫和甩出来的水点 */
  function foam(k, storm) {
    if (storm < 0.3) return;
    const a = cl((storm - 0.3) * 1.3);
    for (let x = L + Math.floor((x0 - L) / 11 - 2) * 11; x < Math.min(R, x1 + 60); x += 11) {
      const y = sea(x, k, storm), l = sea(x - 11, k, storm), q = sea(x + 11, k, storm);
      if (y > l || y > q) continue;
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x - 5 - n * 7, y + 2 + n * 2.6, 4.6 - n, Math.PI * 0.95, Math.PI * 1.95); ink(LAMP, a * (0.85 - n * 0.2), 1); }
      for (let n = 0; n < 7; n++) { const t = (now * 0.8 + n * 0.143 + k * 0.3) % 1; ell(x - 6 - t * (20 + n * 5), y - 4 - Math.sin(Math.PI * t) * (9 + (n % 3) * 7), 1.1 - t * 0.5, 1.1 - t * 0.5); fill(`rgba(${LAMP},${a * 0.8 * (1 - t)})`); }
    }
  }

  /** 尼尼微：原点在城门脚下。rise 恶往上升演了几秒；lit 窗里的灯有多亮 */
  function city({ rise = 0, lit = 1 } = {}) {
    // 「它的恶已经上升」：墙里升起的暗线
    if (rise) for (let n = 0; n < 9; n++) { const h = 118 * ramp(rise, 0.8 + n * 0.12, 3.4 + n * 0.06), x = -58 + n * 15, pts = []; for (let y = 0; y <= h; y += 4) pts.push([x + Math.sin(y * 0.055 + now * 1.1 + n) * (2 + y * 0.06), -44 - y]); if (pts.length > 1) { path(pts); ink('196,120,108', 0.7, 1.3); } }
    // 阶梯形的高塔（亚述的城里常见）
    for (let n = 0; n < 5; n++) { const w = 62 - n * 12, y = -48 - n * 15; g.beginPath(); g.rect(-62 - w / 2 + 14, y - 15, w, 15); fill('#15203c'); ink(PALE, 0.6, 0.9); for (let q = 4; q < w; q += 5) seg(-62 - w / 2 + 14 + q, y - 12, -62 - w / 2 + 14 + q, y - 2, PALE, 0.2, 0.5); }
    for (const [x, w, h] of [[24, 24, 80], [-38, 30, 74], [2, 38, 96], [44, 26, 66], [70, 22, 56]]) { g.beginPath(); g.rect(x - w / 2, -h, w, h); fill('#17233f'); ink(PALE, 0.7, 1); for (let y = 10; y < h - 34; y += 7) seg(x - w / 2 + 3, -h + y, x + w / 2 - 3, -h + y, PALE, 0.22, 0.6); for (let q = -1; q <= 1; q++) { g.beginPath(); g.rect(x + q * w * 0.27 - 1.5, -h + 9 + (q & 1) * 7, 3, 5); fill(`rgba(${GOLD},${lit * (0.55 + 0.25 * Math.sin(now * 1.5 + x + q))})`); } for (let q = -w / 2; q < w / 2 - 2; q += 6) { g.beginPath(); g.rect(x + q, -h - 4, 3.4, 4); ink(PALE, 0.6, 0.7); } }
    const wall = [[-90, 0]]; for (let x = -90; x < 90; x += 12) wall.push([x, -40], [x + 6, -40], [x + 6, -34], [x + 12, -34]); wall.push([90, 0]);
    path(wall); fill('#111b34'); ink(GOLD, 0.9, 1.2);
    for (let y = -28, m = 0; y < 0; y += 5, m++) { seg(-88, y, 88, y, GOLD, 0.25, 0.5); for (let x = -84 + (m % 2) * 5; x < 88; x += 10) seg(x, y, x, y + 5, GOLD, 0.2, 0.5); }
    for (const x of [-62, -30, 30, 62]) { g.beginPath(); g.rect(x - 7, -46, 14, 46); fill('#15203d'); ink(GOLD, 0.8, 1); for (let y = -40; y < -4; y += 5) seg(x - 5, y, x + 5, y, GOLD, 0.25, 0.5); for (const q of [-6, -1, 4]) { g.beginPath(); g.rect(x + q, -50, 3, 4); ink(GOLD, 0.7, 0.7); } }
    g.beginPath(); g.moveTo(-10, 0); g.lineTo(-10, -18); g.arc(0, -18, 10, Math.PI, TAU); g.lineTo(10, 0); fill('#060a16'); ink(GOLD, 0.8, 1); for (const q of [13, 16]) { g.beginPath(); g.arc(0, -18, q, Math.PI, TAU); ink(GOLD, 0.5, 0.7); }
    palm(-106, 2, 34); palm(-118, 3, 25, 0.55); palm(104, 2, 30);
  }

  /** 一匹跑着的马，头朝右，蹄子在 y=0。coat = [身子的颜色, 线, 缰绳] */
  function horse(x, y, k, t, a = 1, coat = ['#243257', LAMP, '226,104,80']) {
    at(x, y - Math.abs(Math.sin(t)) * 3 * k, 0, () => {
      g.scale(k, k); g.globalAlpha = a;
      for (const [lx, ph, f] of [[-19, 0, 1], [-15, 0.7, 1], [15, 2.6, -1], [19, 3.3, -1]]) { const w = Math.sin(t + ph), kx = lx + w * 9, ky = -12 - Math.max(0, w) * 3, fx = kx + (f > 0 ? -2 : 3) + w * 9, fy = -Math.max(0, Math.cos(t + ph)) * 7; path([[lx, -24], [kx, ky], [fx, fy]]); ink(PALE, 1, 3); path([[lx, -24], [kx, ky], [fx, fy]]); ink('30,42,74', 1, 1.2); seg(fx - 1, fy, fx + 3, fy, GOLD, 0.95, 1.5); }
      g.beginPath(); g.moveTo(-25, -35); g.quadraticCurveTo(-12, -42, 4, -38); g.quadraticCurveTo(16, -40, 23, -53); g.quadraticCurveTo(27, -61, 33, -61); g.lineTo(35, -66); g.lineTo(37, -60); g.quadraticCurveTo(46, -55, 50, -48); g.quadraticCurveTo(49, -44, 45, -45); g.quadraticCurveTo(38, -48, 35, -47); g.quadraticCurveTo(30, -38, 26, -30); g.quadraticCurveTo(20, -20, 4, -22); g.quadraticCurveTo(-10, -19, -21, -22); g.quadraticCurveTo(-31, -27, -25, -35); g.closePath(); fill(coat[0]); ink(coat[1], 1, 1.4);
      for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-18 + n * 7, -36); g.quadraticCurveTo(-15 + n * 7, -29, -18 + n * 7, -23); ink(LAMP, 0.25, 0.6); } for (let n = 0; n < 6; n++) { const mx = 22 + n * 2, my = -51 - n * 1.7; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx - 7, my - 3, mx - 12, my + 3 + Math.sin(t + n) * 2); ink(LAMP, 0.85, 0.9); }
      g.beginPath(); g.moveTo(-25, -34); g.bezierCurveTo(-34, -40, -40, -30, -46, -33 + Math.sin(t) * 3); ink(LAMP, 1, 2); g.beginPath(); g.moveTo(-25, -34); g.bezierCurveTo(-33, -34, -38, -26, -44, -26 + Math.sin(t) * 3); ink(LAMP, 0.8, 1); ell(39, -55, 1, 1); fill(`rgba(${GOLD},1)`); path([[34, -61], [41, -49]]); ink(coat[2], 1, 1.3); path([[8, -39], [12, -30], [10, -22]]); ink(coat[2], 1, 1.8);
      g.globalAlpha = 1;
    });
  }
  const spokes = (x, y, r, roll, c = GOLD, a = 1) => { ring(x, y, r, c, a, 2); ring(x, y, r - 2.6, c, a * 0.6, 0.7); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + roll; seg(x, y, x + Math.cos(t) * (r - 2), y + Math.sin(t) * (r - 2), c, a, 1.4); } ell(x, y, 2.4, 2.4); fill(`rgba(${c},${a})`); };
  /** 声音从上面落到 (x, y)：一圈圈弧线，不画来源 */
  const voice = (x, y, a = 1, c = GOLD) => { for (let n = 0; n < 5; n++) { const t = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(x, y - 147, 20 + t * 125, Math.PI * 0.2, Math.PI * 0.8); ink(c, 0.6 * Math.sin(Math.PI * t) * a, 1.1); } };
  /** 从 (x, y) 往外喊出去的声音 */
  const shout = (x, y, a = 1, far = 120, c = GOLD) => { for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; ring(x, y, 8 + t * far, c, 0.7 * (1 - t) * a, 1.1); } };
  /** 发怒：头顶窜起几条红火舌，一高一低地跳（以前是一圈往外的刺，看着像病毒） */
  const rage = (x, y, a) => { if (a <= 0.01) return; for (let n = -2; n <= 2; n++) { const h = (15 - Math.abs(n) * 3.2) * (0.72 + 0.28 * Math.sin(now * 5.3 + n * 1.9)), bx = x + n * 4.2, by = y - 8 + Math.abs(n) * 1.8, q = Math.sin(now * 3.7 + n) * 2.2 + n * 1.3; g.beginPath(); g.moveTo(bx - 2.3, by); g.quadraticCurveTo(bx - 2.6, by - h * 0.5, bx + q, by - h); g.quadraticCurveTo(bx + 3, by - h * 0.45, bx + 2.3, by); fill(`rgba(226,120,92,${0.45 * Math.min(1, a)})`); ink('226,120,92', Math.min(1, a), 1.1); } };
  /** 天亮：a 从 0 夜到 1 日出，盖在夜空上 */
  const dawn = (a) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -100, 0, 230); q.addColorStop(0, `rgba(44,62,104,${0.7 * a})`); q.addColorStop(0.6, `rgba(120,96,96,${0.75 * a})`); q.addColorStop(1, `rgba(206,150,86,${0.8 * a})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); };

  const SETS = sets({ g, horse, spokes, voice, shout, rage, dawn, at, bale, clouds, coil, ell, fill, foam, hills, ink, jar, jonah, light, moon, palm, path, ring, sea, seg, ship, sky, water, wind, city });
  return {
    get index() { return i; },
    get held() { return i >= 0 && s >= b().dur; },
    go(n) {
      if (n === i) return;
      const same = i >= 0 && BEATS[n].set === b().set && Math.abs(n - i) === 1;
      // 切布景：先摆成上一刻的样子（没有就用这个布景的起始样子），再演到这一刻
      if (!same) { const last = BEATS[n - 1]; p = { ...START[BEATS[n].set], ...(last?.set === BEATS[n].set ? last.p : {}) }; cut = still || i < 0 ? 1 : 0; }
      from = { ...p }; i = n; s = still ? b().dur : 0;
    },
    step(dt) {
      if (i < 0) return;
      const B = b();
      if (!still) { now += dt; s = Math.min(B.dur, s + dt); cut = Math.min(1, cut + dt / 0.45); }
      const k = still ? 1 : ease(s / Math.min(B.dur, 3.2)), base = START[B.set];
      for (const key of Object.keys(base)) p[key] = lerp(from[key] ?? base[key], B.p[key] ?? base[key], k);
      phase += still ? 0 : dt * (0.45 + 1.25 * (p.storm ?? 0));
    },
    /** 画到 W×H：中间 fit（默认 400×290）一定看得见，两边和上面露出更多背景 */
    paint(W, H) {
      if (i < 0) return;
      const z = Math.min(W / fit[0], H / fit[1]);
      bold = fit[0] < 400 ? cl(0.95 / z, 1, 1.9) : 1;
      x0 = Math.max(L, 200 - (W * cx) / z); x1 = Math.min(R, 200 + (W * (1 - cx)) / z); // cx：中间那一点摆在画面的哪里（横幅偏右）
      g.save(); g.translate(W * cx - 200 * z, H - fit[1] * z); g.scale(z, z);
      SETS[b().set]({ s, now, p, B: b(), half: W / 2 / z }); // half：从中间到看得见的边有多远
      g.restore();
      if (cut < 1) { g.fillStyle = `rgba(7,12,28,${1 - ease(cut)})`; g.fillRect(0, 0, W, H); }
    },
  };
}
