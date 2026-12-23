// 《道德经》第 24 章的画面：踮着脚尖站不稳的人；跨大步停在半路、小步走到了的人；被自己的旗子挡住的人；关紧门窗的屋子；夸一次就灭一片的田；吹大了就破的球；金光底下排着这六样；凉掉的剩饭；树干上多长的疙瘩；都往两边退开的人；一样也不要的金光；一小步一小步走到天亮。没有情节，只画经文说的关系。
// 和第 1 到 23 章同一套说法：道 = 没有边的金光；照着道做事的人 = 金光点，别人 = 蓝白光点；骄傲、夸自己的声音 = 橙色（第 9、22 章）；功劳 = 东西上的一点金光（第 22 章）；虚线 = 已经没有的、本来的样子（第 14、15 章）。
// 这一章自己的说法：站得稳不稳、走得远不远 = 看脚印。整只脚印 = 踏实，只有前半个 = 踮着脚。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '踮起脚跟的人站不稳', set: 'tiptoe', dur: 7, p: {} },
  { at: '跨大步的人走不远', set: 'stride', dur: 8, p: {} },
  { at: '自我表现的人', set: 'banners', dur: 7.5, p: {} },
  { at: '自以为是的人', set: 'shut', dur: 7.5, p: {} },
  { at: '自我夸耀的人', set: 'boast', dur: 8, p: {} },
  { at: '自高自大的人', set: 'puff', dur: 7.5, p: {} },
  { at: '来看，', set: 'six', dur: 7, p: {} },
  { at: '这些叫作吃剩的饭', set: 'rice', dur: 7.5, p: {} },
  { at: '多长的肉瘤', set: 'burl', dur: 7, p: {} },
  { at: '人们大概都厌恶它们', set: 'shun', dur: 7, p: {} },
  { at: '所以有道的人不这样做', set: 'refuse', dur: 8, p: {} },
  { at: '最后回到脚下', set: 'walk', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const LAND = '#111a33', LEAF = '150,206,186', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', GREY = '150,162,196';
const TUFTS = (() => { const q = seeded(2401); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 田里的苗：一行一行，越近越疏越大；[x, y, 大小, 随机]
const CROP = (() => { const q = seeded(2403), out = []; [158, 172, 189, 210, 236, 266].forEach((y, n) => { const gap = 22 + n * 6; for (let x = L + q() * gap; x < R; x += gap) out.push([x + (q() - 0.5) * 7, y + (q() - 0.5) * 3, 0.62 + n * 0.14, q()]); }); return out; })();
const RICE = (() => { const q = seeded(2407); return Array.from({ length: 190 }, () => [q() * 2 - 1, q(), q() * 3, q()]); })();
const SHARDS = (() => { const q = seeded(2409); return Array.from({ length: 15 }, (_, n) => [(n / 15) * TAU + q() * 0.3, 0.5 + q() * 0.7, q() * 6, q()]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const field = (H, half, clear = 0.8) => { sky(clear); hills(H, L, R, 0.6); ground(H); tufts(H + 10, 298, half); };
  const man = (x, y, a = 1, r = 5) => light(x, y, r, LAMP, a);
  const dashed = (f, d = [4, 5]) => { g.setLineDash(d); f(); g.setLineDash([]); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); g.beginPath(); g.rect(-26, -32, 52, 32); fill('#222d4a'); ink(LAMP, 0.9, 1.3);
    path([[-37, -32], [-21, -56], [21, -56], [37, -32]]); g.closePath(); fill('#17223f'); ink(LAMP, 0.95, 1.4); for (let n = -6; n <= 6; n++) seg(n * 3.3, -55, n * 5.6, -33, PALE, 0.4, 0.7);
    for (const [wx, w, h, b] of [[-13, 13, 12, -23], [10, 12, 25, -25]]) { haze(wx, b + h / 2, 20, 0.3 * lit); g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(lit > 0.02 ? `rgba(255,220,146,${0.85 * lit})` : '#0b1226'); ink(GOLD, 0.35 + 0.6 * lit, 1); seg(wx, b, wx, b + h, '23,34,63', 0.8, 0.8); }
  });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); seg(0, 0, 0, -26, LEAF, 0.9, 3); for (const [cx, cy, r] of [[-11, -34, 13], [11, -34, 13], [0, -48, 14]]) { ell(cx, cy, r, r * 0.9); fill('#1c3a4a'); ink(LEAF, 0.9, 1.1); g.beginPath(); g.arc(cx, cy, r * 0.6, 0.4, 2.4); ink(LEAF, 0.5, 0.7); } });

  /** 一只脚印，脚尖朝右：toe 只有前半个。z 大小，a 浓淡 */
  const sole = (x, y, z, c = LAMP, a = 1, toe = false, rot = 0, side = 1) => at(x, y, rot, () => { // side：左脚还是右脚，脚心那一弯朝里
    g.scale(z, z * side);
    [[15.2, -3.6, 2.5], [16.4, -0.2, 1.8], [15.8, 2.4, 1.6], [14.3, 4.6, 1.4], [12.2, 6.3, 1.2]].forEach(([X, Y, r]) => { ell(X, Y, r * 1.15, r); fill(`rgba(${c},${a})`); });
    if (toe) {
      g.beginPath(); g.moveTo(3, -5.2); g.bezierCurveTo(7, -7, 12, -6, 12.4, -1); g.bezierCurveTo(12.4, 4, 7, 7.4, 2, 6); g.quadraticCurveTo(0.6, 0, 3, -5.2); g.closePath(); fill(`rgba(${c},${0.8 * a})`); ink(c, a, 0.8);
      dashed(() => { g.beginPath(); g.moveTo(0, -3.4); g.bezierCurveTo(-5, -1.6, -8, -4.4, -13, -4.4); g.bezierCurveTo(-18.5, -3.6, -18.5, 4.4, -13, 5); g.bezierCurveTo(-8, 5.4, -4, 5.4, 0, 5.6); ink(GREY, 0.9 * a, 0.8); }, [1.8, 2]);
    } else { g.beginPath(); g.moveTo(3, -5.2); g.bezierCurveTo(7, -7, 12, -6, 12.4, -1); g.bezierCurveTo(12.4, 4, 7, 7.4, 2, 6.2); g.bezierCurveTo(-3, 5.2, -8, 5.4, -13, 5); g.bezierCurveTo(-18.5, 4.4, -18.5, -3.6, -13, -4.4); g.bezierCurveTo(-8, -4.6, -3, -0.6, 3, -5.2); g.closePath(); fill(`rgba(${c},${0.8 * a})`); ink(c, a, 0.8); }
  });
  /** 站着的人：一点光，下面一道光落到脚印上。脚下多宽就站得多稳 */
  const stand = (x, y, h, foot, c, r, tilt = 0, a = 1) => at(x, y, tilt, () => {
    const q = g.createLinearGradient(0, -h, 0, 0); q.addColorStop(0, `rgba(${c},${0.55 * a})`); q.addColorStop(1, `rgba(${c},${0.16 * a})`);
    path([[-r * 0.9, -h], [r * 0.9, -h], [foot, 0], [-foot, 0]]); g.closePath(); fill(q); seg(-r * 0.9, -h, -foot, 0, c, 0.5 * a, 0.9); seg(r * 0.9, -h, foot, 0, c, 0.5 * a, 0.9); light(0, -h, r, c, a);
  });
  /** 长旗子：上面一根横杆，布垂下来 k 成 */
  const banner = (x, y, w, h, k, now, c = HOT, body = '#5a3436') => { // y 是地面，h 是杆高
    seg(x, y, x, y - h, c, 1, 2); seg(x - w / 2 - 3, y - h + 3, x + w / 2 + 3, y - h + 3, c, 1, 2); ell(x, y - h - 2, 2.4, 2.4); fill(`rgba(${c},1)`); if (k <= 0.02) return;
    const len = (h - 16) * k, e = (v) => Math.sin(now * 1.6 + x * 0.3 + v * 3) * 2.2 * v, A = [], B = []; for (let n = 0; n <= 8; n++) { const v = n / 8; A.push([x - w / 2 + e(v), y - h + 4 + len * v]); B.unshift([x + w / 2 + e(v), y - h + 4 + len * v]); }
    path([...A, [x + e(1), y - h + 4 + len - w * 0.22], ...B]); g.closePath(); fill(body); ink(c, 1, 1.4); for (const d of [0.16, 0.84]) { path(A.map(([X, Y]) => [X + w * d, Y]).slice(0, 8)); ink(c, 0.45, 0.8); } for (let n = 1; n < 6; n++) { const v = n / 6; if (len * v > 8) { path([[x - w * 0.18 + e(v), y - h + 4 + len * v], [x + e(v), y - h - 1 + len * v], [x + w * 0.18 + e(v), y - h + 4 + len * v]]); ink(c, 0.7, 1); } }
  };
  /** 六种做法的小图，底在 (x, y)：dead 只剩灰色虚线 */
  const habit = (n, x, y, z, now, dead = 0) => at(x, y, 0, () => {
    g.scale(z, z); const c = HOT, was = g.globalAlpha;
    if (dead > 0.5) { dashed(() => {
      [() => { path([[-5, -58], [5, -58], [1, -4], [-1, -4]]); g.closePath(); ink('196,206,232', 1, 1.5); ring(0, -64, 6, '196,206,232', 1, 1.5); },
        () => { for (const d of [-32, 32]) { ell(d, -2, 12, 4.5); ink('196,206,232', 1, 1.5); } g.beginPath(); g.moveTo(-32, -10); g.quadraticCurveTo(0, -56, 32, -10); ink('196,206,232', 1, 1.5); },
        () => { for (const d of [-20, 0, 20]) { g.beginPath(); g.rect(d - 8, -54, 16, 42); ink('196,206,232', 1, 1.5); seg(d, -12, d, 0, '196,206,232', 1, 1.5); } },
        () => { g.beginPath(); g.rect(-24, -30, 48, 30); ink('196,206,232', 1, 1.5); path([[-33, -30], [-19, -52], [19, -52], [33, -30]]); g.closePath(); ink('196,206,232', 1, 1.5); },
        () => { for (const r of [10, 20, 30]) ring(0, -30, r, '196,206,232', 1, 1.5); },
        () => ring(0, -32, 31, '196,206,232', 1, 1.5)][n](); }, [3, 4]); return; }
    [() => { sole(-4, -1, 0.95, LAMP, 1, true); stand(4, -2, 60, 2, LAMP, 5, Math.sin(now * 2.2) * 0.12); },
      () => { sole(-34, -1, 0.95, LAMP, 1); sole(30, -1, 0.95, LAMP, 1); g.beginPath(); g.moveTo(-32, -9); g.quadraticCurveTo(0, -62, 32, -9); ink(c, 0.95, 1.5); const u = 0.5 + 0.5 * Math.sin(now * 1.5), v = 1 - u; man(v * v * -32 + u * u * 32, v * v * -9 + 2 * u * v * -62 + u * u * -9 - 3, 1, 5); },
      () => { haze(0, -26, 34, 0.5, LAMP); for (const d of [-21, 21, 0]) banner(d, 0, 17, 62, 1, now); },
      () => { g.beginPath(); g.rect(-26, -32, 52, 32); fill('#222d4a'); ink(LAMP, 0.95, 1.4); path([[-36, -32], [-21, -56], [21, -56], [36, -32]]); g.closePath(); fill('#17223f'); ink(LAMP, 0.95, 1.4); for (let m = -5; m <= 5; m++) seg(m * 3.9, -55, m * 6.4, -33, PALE, 0.4, 0.7); g.beginPath(); g.rect(-9, -26, 18, 26); fill('#3a2f38'); ink(HOT, 1, 1.3); seg(0, -26, 0, 0, HOT, 1, 1.3); seg(-6, -13, 6, -13, HOT, 1, 2); for (const d of [-18, 18]) { g.beginPath(); g.rect(d - 4.5, -24, 9, 10); fill('#3a2f38'); ink(HOT, 0.9, 1); } },
      () => { for (let m = 0; m < 4; m++) { const t = (now * 0.35 + m / 4) % 1; ring(0, -30, 8 + t * 28, c, 1 - t, 2); } man(0, -30, 1, 5.5); },
      () => ball(0, -34, 31, 1, now)][n](); g.globalAlpha = was;
  });
  /** 吹起来的球：中间还是那一点光 */
  const ball = (x, y, r, a, now) => { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); q.addColorStop(0, `rgba(${HOT},${0.16 * a})`); q.addColorStop(0.75, `rgba(${HOT},${0.24 * a})`); q.addColorStop(1, `rgba(${HOT},${0.6 * a})`); const w = r * 0.018 * Math.sin(now * 7); ell(x, y, r + w, r - w); fill(q); ink(HOT, a, 1.6); g.beginPath(); g.arc(x, y, r * 0.82, Math.PI * 1.08, Math.PI * 1.42); ink('255,226,200', 0.9 * a, Math.max(1, r * 0.04)); man(x, y, a, Math.min(6, r * 0.6)); };
  /** 碗里的饭：full 从 1 满满一碗到 0 只剩碗底一点；cold 凉了几分 */
  const riceBowl = (x, y, w, full, cold, now) => at(x, y, 0, () => {
    const z = w / 130; g.scale(z, z); const rim = -62, col = [0, 1, 2].map((n) => Math.round(lerp([255, 248, 232][n], [186, 166, 134][n], cold))).join(',');
    haze(0, rim - 8, 90, 0.4 * (1 - cold));
    ell(0, 0, 26, 6); fill('#1a2440'); ink(CLAY, 1, 1.3);
    ell(0, rim, 65, 19); fill('#0e1730'); ink(CLAY, 1, 1.6);
    g.save(); g.beginPath(); g.rect(-90, -200, 180, 200 + rim); g.ellipse(0, rim, 64, 18, 0, 0, Math.PI); g.closePath(); g.clip(); // 碗沿以上，加上碗口看进去的那一片
    const rx = lerp(43, 61, full), ry = lerp(11, 40, full), cx = lerp(5, 0, full), cy = lerp(rim + 8, rim + 7, full);
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, Math.PI, TAU); g.ellipse(cx, cy, rx, lerp(6, 11, full), 0, 0, Math.PI); g.closePath(); fill(`rgb(${col.split(',').map((v) => Math.round(v * 0.62)).join(',')})`); g.clip();
    for (const [u, v, t] of RICE) { ell(cx + u * rx, cy + 9 - v * (ry + 12), 3.4, 1.7, t); fill(`rgba(${col},0.95)`); } g.restore();
    g.beginPath(); g.moveTo(-65, rim); g.bezierCurveTo(-62, -26, -40, -4, -24, 0); g.lineTo(24, 0); g.bezierCurveTo(40, -4, 62, -26, 65, rim); g.ellipse(0, rim, 65, 19, 0, 0, Math.PI); g.closePath(); fill('#26325a'); ink(CLAY, 1, 1.7);
    for (const [d, a] of [[13, 0.9], [18, 0.5]]) { g.beginPath(); g.ellipse(0, rim + d, 63 - d * 0.35, 18, 0, 0.12, Math.PI - 0.12); ink(CLAY, a, 1); }
    for (let n = 0; n < 5; n++) { const pts = []; for (let v = 0; v <= 1; v += 0.1) pts.push([(n - 2) * 19 + Math.sin(v * 6 + now * 1.4 + n) * 6, rim - 40 - v * 58]); path(pts); ink(LAMP, 0.55 * (1 - cold) * cl(1 - cold * 1.5), 1.6); }
    for (const [X, Y, t] of [[-84, -4, 0.4], [-76, 3, 1.9], [-52, 8, 2.6], [58, 8, 0.8], [79, 1, 2.2], [88, 6, 0.2], [44, 12, 1.4], [-66, -3, 1], [66, 0, 2.8], [-93, 5, 2.4]]) { ell(X, Y, 4.4, 2.2, t); fill(`rgba(${col},${1 - full})`); }
  });
  /** 长了疙瘩的树，底在 (0,0)，高约 210：k 疙瘩长了多少 */
  const burlTree = (x, y, z, k, now, line = 0) => at(x, y, 0, () => {
    g.scale(z, z); const sway = Math.sin(now * 0.9) * 1.5;
    for (const [a, b, c, d, w] of [[0, -138, -62, -186, 9], [2, -146, 58, -190, 9], [0, -130, 0, -200, 12]]) { seg(a, b, c + sway, d, CLAY, 1, w + 2.4); seg(a, b, c + sway, d, '43,51,84', 1, w); }
    for (const [cx, cy, r] of [[-86, -186, 25], [84, -190, 25], [-52, -208, 31], [52, -210, 31], [0, -222, 36]]) { ell(cx + sway, cy, r * 1.15, r * 0.85); fill('#1c3a4a'); ink(LEAF, 0.95, 1.4); for (const q of [0.72, 0.45]) { ell(cx + sway, cy, r * 1.15 * q, r * 0.85 * q, 0, 0.3, 2.5); ink(LEAF, 0.5, 0.9); } }
    const side = (e) => { g.beginPath(); g.moveTo(e * 34, 0); g.quadraticCurveTo(e * 21, -18, e * 20, -60); g.lineTo(e * 16, -146); };
    g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-21, -18, -20, -60); g.lineTo(-16, -150); g.lineTo(16, -150); g.lineTo(20, -60); g.quadraticCurveTo(21, -18, 34, 0); g.closePath(); fill('#2b3354'); side(-1); ink(CLAY, 1, 1.6); side(1); ink(CLAY, 1, 1.6);
    for (const d of [-0.6, -0.2, 0.2, 0.6]) { g.beginPath(); g.moveTo(d * 26, -4); g.quadraticCurveTo(d * 17, -60, d * 14, -142); ink(CLAY, 0.4, 0.9); }
    if (k > 0.02) { const r = 37 * k, X = 13 + 17 * k, Y = -84; const BUMPS = [[0, 0, 1], [0.1, -0.68, 0.6], [0.7, -0.3, 0.55], [0.72, 0.38, 0.52], [0.12, 0.74, 0.55], [-0.35, 0.3, 0.6]], blob = (m) => { g.beginPath(); for (const [u, v, q] of BUMPS) { g.moveTo(X + u * r + q * r * 0.72 + m, Y + v * r); g.arc(X + u * r, Y + v * r, q * r * 0.72 + m, 0, TAU); } }; haze(X, Y, 62 * k, 0.45, HOT); blob(1.8); fill(`rgb(${HOT})`); blob(0); fill('#5a3a36'); for (const [u, v, q] of BUMPS) { g.beginPath(); g.arc(X + u * r, Y + v * r, q * r * 0.5, -0.9, 1.5); ink(HOT, 0.7, 1.1); g.beginPath(); g.arc(X + u * r, Y + v * r, q * r * 0.28, -0.7, 1.2); ink(HOT, 0.5, 0.9); } if (line) dashed(() => { g.beginPath(); g.moveTo(20.4, -34); g.lineTo(16.6, -134); ink('255,255,255', line, 1.8); }); }
  });

  return {
    // 左边踮着脚尖，晃一晃倒了；右边整只脚踩着，稳稳的
    tiptoe({ s, now, half }) {
      const H = 178; field(H, half, 0.85); bush(-110, H + 4, 1.4); house(-290, H + 4, 1.4, 0.6); bush(520, H + 4, 1.4); house(690, H + 4, 1.4, 0.6);
      const up = ramp(s, 0.3, 1.8), f = cl((s - 4.4) / 1), Y = 238, x = 160; ell(x - 6, Y, 62, 25); ink(PALE, 0.35, 0.8); ell(286, Y, 62, 25); ink(PALE, 0.35, 0.8);
      const lift = up > 0.5; for (const e of [-1, 1]) { sole(x - 10, Y + e * 11, 1.75, LAMP, 1, lift, 0, e); sole(284, Y + e * 11, 1.75, LAMP, 1, false, 0, e); }
      const h = lerp(72, 122, up), sway = up * Math.sin(s * 3.4) * 0.05 * (1 + s * 0.55) * (1 - f), px = lerp(x - 8, x + 4, up);
      if (f > 0) dashed(() => { path([[px - 6, Y - h], [px + 6, Y - h], [px + 4, Y], [px - 4, Y]]); g.closePath(); ink(LAMP, 0.65 * f, 1); ring(px, Y - h, 8, LAMP, 0.85 * f, 1.2); });
      stand(px, Y, h, lerp(24, 4, up), LAMP, 7, sway - f * f * 1.5, 1); stand(286, Y, 72, 24, LAMP, 7);
      if (f >= 1) for (const e of [-1, 0, 1]) { const t = Math.PI * 1.5 + e * 0.6, X = px - Math.sin(1.5) * h, V = Y - Math.cos(1.5) * h; seg(X + Math.cos(t) * 13, V + Math.sin(t) * 13, X + Math.cos(t) * 20, V + Math.sin(t) * 20, HOT, 0.9, 1.6); }
    },
    // 上面大步，停在半路；下面小步，走到屋子
    stride({ s, now, half }) {
      const H = 146; field(H, half, 0.85); bush(-110, H + 4, 1.3); bush(-290, H + 4, 1.5); bush(560, H + 4, 1.4); bush(710, H + 4, 1.4);
      g.fillStyle = '#1b2544'; g.fillRect(L, 176, R - L, 88); for (const y of [176, 264]) seg(L, y, R, y, CLAY, 0.7, 1.1); dashed(() => seg(L, 218, R, 218, PALE, 0.35, 1), [8, 9]);
      house(340, 210, 1.5); const A = 44, big = 58, N = 3, a = cl((s - 0.4) / 2.6) * N, n0 = Math.min(N, Math.floor(a)), u = a - n0;
      for (let n = 0; n <= n0; n++) { sole(A + n * big, 200 + (n % 2 ? 5 : -5), 0.95, LAMP, 1, false, 0, n % 2 ? 1 : -1); if (n < n0) { g.beginPath(); g.moveTo(A + n * big + 4, 190); g.quadraticCurveTo(A + (n + 0.5) * big + 4, 128, A + (n + 1) * big + 4, 190); ink(HOT, 0.7, 1.4); } }
      const tired = ramp(s, 3, 4.6), ax = A + a * big + 4; man(ax, 186 - Math.sin(u * Math.PI) * 32 + tired * 6, 1 - 0.45 * tired, 6 - tired);
      if (tired > 0.1) for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1; g.beginPath(); g.arc(ax + 9 + t * 12, 184 - t * 16, 2.5 + t * 3, 0, TAU); ink(GREY, tired * (1 - t) * 0.95, 1.1); }
      const b = cl((s - 0.4) / 6.6), bx = lerp(A, 326, b), step = 17; for (let n = 0; A + n * step <= bx + 1; n++) sole(A + n * step, 246 + (n % 2 ? 5 : -5), 0.52, LAMP, 1, false, 0, n % 2 ? 1 : -1); man(bx + 4, 231 - Math.abs(Math.sin(b * 50)) * 2.4, 1, 6); haze(bx + 4, 231, 30, 0.8 * ramp(s, 6.6, 7.8), LAMP);
    },
    // 旗子一面一面挂起来，把自己挡住
    banners({ s, now, half }) {
      const H = 170; field(H, half, 0.85); bush(-90, H + 4, 1.4); house(-270, H + 4, 1.4, 0.7); house(500, H + 4, 1.4, 0.7); bush(690, H + 4, 1.4);
      const M = [200, 212], done = ramp(s, 5, 6.4); haze(...M, 60, 0.7 - 0.45 * done, LAMP); man(...M, 1, 8);
      const LIST = [[128, 0], [272, 1], [152, 2], [248, 3], [176, 4], [224, 5], [200, 6]];
      for (const [x, n] of LIST) { const k = ramp(s, 0.4 + n * 0.68, 1.5 + n * 0.68); if (s > 0.2 + n * 0.68) banner(x, 246 + (((x - 128) / 24) % 2) * 3, 25, 146, k, now); }
      [[40, 246], [360, 246], [86, 270], [314, 270], [-40, 262], [446, 262], [-130, 244], [540, 246]].forEach(([x, y]) => { const e = x < 200 ? 1 : -1, t0 = 1, t1 = ((e > 0 ? 112 : 288) - x) / (M[0] - x), t = lerp(t0, t1, ramp(s, 0.6, 2.4)); dashed(() => seg(x + e * 9, y - 2, lerp(x, M[0], t), lerp(y, M[1], t), LAMP, 0.75, 1.1), [3, 5]); man(x, y, 1, 5); });
    },
    // 门窗一扇扇关上：话进不去，光出不来
    shut({ s, now, half }) {
      const H = 186; field(H, half, 0.8); bush(-110, H + 4, 1.4); bush(-290, H + 4, 1.5); bush(520, H + 4, 1.4); house(690, H + 4, 1.4, 0.7);
      const c = [ramp(s, 0.8, 2), ramp(s, 2.1, 3.3), ramp(s, 3.5, 5)], open = 1 - c[2], x0 = 112, x1 = 288, top = 118, base = 230;
      path([[176, base], [224, base], [262, 300], [138, 300]]); g.closePath(); fill(`rgba(${LAMP},${0.24 * open})`);
      g.beginPath(); g.rect(x0, top, x1 - x0, base - top); fill('#222d4a'); ink(LAMP, 1, 1.7); for (const x of [x0 + 8, 158, 242, x1 - 8]) seg(x, top, x, base, PALE, 0.55, 2); g.beginPath(); g.rect(x0 - 8, base, x1 - x0 + 16, 6); fill('#2b3657'); ink(LAMP, 0.9, 1.2);
      path([[x0 - 26, top], [x0 + 22, 62], [x1 - 22, 62], [x1 + 26, top]]); g.closePath(); fill('#17223f'); ink(LAMP, 1, 1.7); for (let n = -12; n <= 12; n++) seg(200 + n * 5.4, 63, 200 + n * 8.9, top - 1, PALE, 0.35, 0.8); seg(x0 + 18, 61, x1 - 18, 61, LAMP, 1, 3);
      const hole = (x, y, w, h, k) => { g.beginPath(); g.rect(x - w / 2, y, w, h); fill('#0b1226'); g.save(); g.beginPath(); g.rect(x - w / 2, y, w, h); g.clip(); haze(200, 196, 110, 0.75, LAMP); if (w > 40) man(200, 200, 1, 8); g.restore();
        for (const e of [-1, 1]) { const q = (w / 2) * lerp(0.08, 1, k), X = e < 0 ? x - w / 2 : x + w / 2 - q; g.beginPath(); g.rect(X, y, q, h); fill('#4a3436'); ink(HOT, 1, 1.3); if (k > 0.4) for (const v of [0.33, 0.66]) seg(X + q * v, y + 2, X + q * v, y + h - 2, HOT, 0.4 * k, 0.8); } if (k > 0.97) seg(x - w * 0.24, y + h * 0.5, x + w * 0.24, y + h * 0.5, HOT, 1, 4); g.beginPath(); g.rect(x - w / 2, y, w, h); ink(CLAY, 1, 1.5); };
      hole(139, 144, 30, 40, c[0]); hole(261, 144, 30, 40, c[1]); hole(200, 140, 54, 90, c[2]);
      [[44, 222, 100], [66, 262, 118], [356, 222, 300], [334, 262, 282], [-50, 250, 90], [452, 250, 310]].forEach(([x, y, X], n) => { const d = Math.atan2(200 - y, 200 - x), len = Math.abs(X - x); for (let m = 0; m < 3; m++) { const t = (now * 0.32 + m / 3 + n * 0.21) % 1, r = 10 + t * Math.max(12, len - 18); g.beginPath(); g.arc(x, y, r, d - 0.62 + t * 0.2, d + 0.62 - t * 0.2); ink(LAMP, 0.95 * Math.sin(Math.PI * t), 1.7); } man(x, y, 1, 5.5); });
    },
    // 每夸一次，田里的金光就灭一片
    boast({ s, now, half }) {
      const H = 140; sky(0.85); hills(H, L, R, 0.7); ground(H); house(330, H + 3, 0.9, 0.7); bush(60, H + 3, 0.9); bush(-160, H + 3, 1.1); house(-300, H + 3, 1, 0.7); bush(560, H + 3, 1.1); house(720, H + 3, 1, 0.7);
      const M = [200, 212], WAVES = [[1.6, 80], [3.4, 170], [5.2, 760]];
      for (const [x, y, z, v] of CROP) {
        if (Math.abs(x - 200) > half + 20 || Math.hypot(x - M[0], (y - M[1]) * 1.7) < 24) continue; const d = Math.hypot(x - M[0], (y - M[1]) * 1.9), W = WAVES.find(([, r]) => d < r) ?? WAVES[2], off = ramp(s, W[0] + (d / W[1]) * 1.2, W[0] + 0.7 + (d / W[1]) * 1.2);
        for (const [e, h] of [[-1, 10], [1, 11], [0, 16]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 1.5 * z, y - h * z * 0.7, x + e * 8 * z + Math.sin(now * 1.4 + v * 9) * z, y - h * z); ink(LEAF, 0.95 - 0.35 * off, 1.5 * z); }
        const gy = y - 19 * z - off * 16; haze(x, gy, 13 * z, 0.9 * (1 - off)); if (off > 0.05) dashed(() => ring(x, y - 19 * z, 4.2 * z, GOLD, 0.75 * off, 1), [1.6, 2]); if (off < 1) { ell(x, gy, 2.7 * z, 2.7 * z); fill(`rgba(${WARM},${1 - off})`); }
      }
      for (const [t0, r] of WAVES) { const k = cl((s - t0) / 1.9); if (k > 0 && k < 1) for (const m of [1, 0.86]) { ell(M[0], M[1], r * k * m, (r * k * m) / 1.9); ink(HOT, (1 - k * 0.7) * m, 2.6); } }
      const on = ramp(s, 1.2, 1.8); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ell(M[0], M[1], 9 + t * 40, (9 + t * 40) / 1.6); ink(HOT, on * (1 - t), 2.2); } man(...M, 1, 7);
    },
    // 越吹越大，破了；月亮还在
    puff({ s, now, half }) {
      const H = 232; sky(0.95); moon(342, 22, 1); hills(H, L, R, 0.8); ground(H); tufts(H + 10, 298, half); bush(-90, H + 4, 1.5); house(-280, H + 4, 1.4, 0.8); bush(520, H + 4, 1.4); house(690, H + 4, 1.4, 0.8);
      const k = cl(s / 4.6) ** 0.75, r = lerp(7, 92, k), f = cl((s - 4.7) / 1.5), X = 184, cy = H + 6 - r; if (s < 4.7) ball(X, cy, r, 1, now * (0.4 + k)); else {
        dashed(() => ring(X, H + 6 - 92, 92, HOT, 0.8, 1.4)); if (f < 0.25) for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(X + Math.cos(t) * 98, H - 86 + Math.sin(t) * 98, X + Math.cos(t) * (108 + f * 90), H - 86 + Math.sin(t) * (108 + f * 90), WARM, 1 - f * 4, 2); }
        for (const [t, v, w, q] of SHARDS) { const x = X + Math.cos(t) * (92 + f * 34 * v), y0 = H - 86 + Math.sin(t) * 92, y = lerp(y0, H + 12 + q * 24, f * f); at(x, y, w + f * 4 * v, () => { g.beginPath(); g.moveTo(-9, 2); g.quadraticCurveTo(0, -7, 10, 1); g.quadraticCurveTo(1, -1, -9, 2); g.closePath(); fill('#7a4a3c'); ink(HOT, 1, 1.2); }); }
        man(X, lerp(H - 86, H + 14, f * f), 1, 6); }
    },
    // 道的金光底下，刚才那六样
    six({ s, now, half }) {
      const H = 108, b = ramp(s, 0.2, 2); sky(0.6); haze(200, -30, 170, 0.5 + 0.55 * b, GOLD, 3.6); hills(H, L, R, 0.4); ground(H, 0.5); tufts(H + 12, 298, half, 0.25);
      [[70, 170], [200, 170], [330, 170], [70, 258], [200, 258], [330, 258]].forEach(([x, y], n) => { const k = ramp(s, 0.7 + n * 0.65, 1.7 + n * 0.65); path([[x - 16, -40], [x + 16, -40], [x + 48, y], [x - 48, y]]); g.closePath(); const q = g.createLinearGradient(0, -20, 0, y); q.addColorStop(0, `rgba(${WARM},${0.2 * k})`); q.addColorStop(1, `rgba(${WARM},${0.05 * k})`); fill(q); ell(x, y, 50, 10); fill(`rgba(${WARM},${0.14 * k})`); ink(GOLD, 0.6 * k, 1); if (k > 0.01) { g.save(); g.globalAlpha = k; habit(n, x, y, 0.98, now); g.restore(); } });
      for (const [x, y, z] of [[-90, 196, 1.3], [-250, 230, 1.5], [500, 196, 1.3], [660, 232, 1.5]]) bush(x, y, z);
    },
    // 热饭吃到只剩碗底一点，凉了，干了
    rice({ s, now }) {
      const T = 226, cold = ramp(s, 3.4, 6.6); sky(0.75); hills(170, L, R, 0.5); ground(170, 0.4); haze(200, 150, 180, 0.3 * (1 - cold), GOLD, 1.6);
      g.beginPath(); g.rect(L, T, R - L, 16); fill('#2f2a3c'); ink(CLAY, 1, 1.5); g.beginPath(); path([[L, T], [L, T - 24], [R, T - 24], [R, T]]); g.closePath(); fill('#272438'); seg(L, T - 24, R, T - 24, CLAY, 0.8, 1.2); for (let n = 0; n < 5; n++) seg(L, T - 20 + n * 4.4, R, T - 20 + n * 4.4, CLAY, 0.14, 0.7); g.fillStyle = '#10172c'; g.fillRect(L, T + 16, R - L, 400);
      riceBowl(200, T - 12, 158, 1 - ramp(s, 0.7, 3.4), cold, now);
      for (const d of [0, 6]) seg(314, T - 9 + d * 0.6, 380, T - 17 + d * 0.9, CLAY, 1, 2.4); // 放下的筷子
      const lit = 1 - ramp(s, 4, 5.4); at(62, T - 8, 0, () => { ell(0, 0, 15, 4); fill('#26325a'); ink(CLAY, 1, 1.2); seg(0, 0, 0, -26, CLAY, 1, 3); g.beginPath(); g.moveTo(-15, -32); g.quadraticCurveTo(0, -20, 15, -32); g.closePath(); fill('#26325a'); ink(CLAY, 1, 1.3); if (lit > 0.02) { haze(0, -42, 44, 0.9 * lit); g.beginPath(); g.moveTo(-4, -33); g.quadraticCurveTo(-5, -41, Math.sin(now * 5), -50); g.quadraticCurveTo(5, -41, 4, -33); g.closePath(); fill(`rgba(${WARM},${lit})`); } else seg(0, -32, 1, -37, GREY, 1, 1.6); });
    },
    // 树干上多长出来的疙瘩；虚线是本来的树干
    burl({ s, now, half }) {
      const H = 218; field(H, half, 0.9); for (const [x, z] of [[-120, 0.8], [-290, 0.95], [520, 0.85], [700, 0.95]]) if (Math.abs(x - 200) < half + 110) burlTree(x, H + 10, z, 0, now);
      burlTree(200, 252, 1.05, ramp(s, 0.6, 4.4), now, ramp(s, 4.2, 5.4));
    },
    // 走近一看，都往两边退开
    shun({ s, now, half }) {
      const H = 160; field(H, half, 0.7); bush(-150, H + 4, 1.3); house(-300, H + 4, 1.3, 0.6); bush(560, H + 4, 1.3); house(710, H + 4, 1.3, 0.6);
      const c = ramp(s, 2.2, 4.6); ell(200, 236, 112, 32); fill(`rgba(${GREY},${0.1 * c})`); dashed(() => { ell(200, 236, 112, 32); ink(GREY, 0.75 * c, 1.1); });
      burlTree(238, 234, 0.62, 1, now); riceBowl(158, 250, 58, 0, 1, now);
      const go = ramp(s, 0.2, 2), back = ramp(s, 2.4, 5.4);
      [[44, 196, 122, 214], [28, 230, 104, 236], [52, 262, 120, 258], [-14, 214, 70, 222], [-30, 252, 66, 246], [356, 196, 296, 208], [372, 230, 314, 232], [348, 262, 288, 260], [416, 216, 332, 222], [430, 254, 330, 248], [-120, 236, -20, 236], [-220, 214, -110, 218], [530, 236, 420, 236], [630, 216, 510, 218]].forEach(([x, y, X, Y], n) => { const px = lerp(lerp(x, X, go), x, back), py = lerp(lerp(y, Y, go), y, back); if (back > 0 && n !== 3 && n !== 4 && n !== 8 && n !== 9) { const D = Math.hypot(x - X, y - Y), t = Math.atan2(y - Y, x - X); for (let q = 0, m = 0; q < D * back - 8; q += 17, m++) { const e = m % 2 ? 1 : -1; sole(X + Math.cos(t) * q - Math.sin(t) * e * 3.6, Y + Math.sin(t) * q + Math.cos(t) * e * 3.6 + 6, 0.42, LAMP, 0.9, false, t, e); } } man(px, py - (go < 1 || (back > 0 && back < 1) ? Math.abs(Math.sin(px * 0.2)) * 2.5 : 0), 1, 5.4); });
    },
    // 六样来到面前，他一样也不要
    refuse({ s, now, half }) {
      const H = 152; sky(0.75); haze(200, -40, 130, 0.6, GOLD, 3.2); hills(H, L, R, 0.5); ground(H); tufts(H + 10, 298, half); bush(-130, H + 4, 1.4); house(-300, H + 4, 1.4, 0.7); bush(540, H + 4, 1.4); house(700, H + 4, 1.4, 0.7);
      const LIST = [[44, 196, 130, 122], [354, 184, 270, 122], [106, 210, 142, 150], [282, 230, 258, 150], [54, 264, 128, 178], [360, 266, 272, 178]];
      LIST.forEach(([x, y, X, Y], n) => { const t = 0.2 + n * 0.95, a = ramp(s, t, t + 1), d = ramp(s, t + 1.2, t + 2), e = x < 200 ? -1 : 1; if (a <= 0.01) return; g.save(); g.globalAlpha = a; habit(n, lerp(lerp(200 + e * 165, X, a), x, d), lerp(lerp(Y - 30, Y, a), y, d), 0.86, now, d); g.restore(); });
      const q = ramp(s, 6, 7.8); haze(200, 176, 90, 0.4 + 0.3 * q); for (const e of [-1, 1]) sole(198, 246 + e * 10, 1.6, GOLD, 1, false, 0, e); stand(200, 246, 68, 22, GOLD, 8.5);
    },
    // 一小步一小步，走到天亮
    walk({ s, now, half }) {
      const H = 138, d = ramp(s, 3.4, 7.4); sky(0.95 - 0.5 * d); dawn(d * 0.9); moon(76, lerp(46, 160, ramp(s, 0, 5)), 1 - ramp(s, 3.6, 5)); haze(290, H, 120, 0.9 * d, GOLD, 1.9); hills(H, L, R, 1); ground(H); tufts(H + 14, 298, half);
      // 路：v 从 0 近处到 1 天边
      const P = (v) => { const y = lerp(300, H, 1 - (1 - v) ** 1.9), w = (y - H) / (300 - H); return [290 - 210 * w + Math.sin(v * 5.6) * 74 * (w ** 0.75), y, w]; }, A = [], B = []; for (let n = 0; n <= 50; n++) { const [x, y, w] = P(n / 50); A.push([x - 50 * w - 1, y]); B.unshift([x + 50 * w + 1, y]); } path([...A, ...B]); g.closePath(); fill('#2c3050'); path(A); ink(CLAY, 0.85, 1.2); path(B); ink(CLAY, 0.85, 1.2);
      house(-60, H + 40, 1.2, 1 - d); bush(-230, H + 30, 1.5); bush(500, H + 34, 1.5); house(650, H + 26, 1.2, 1 - d); bush(372, H + 26, 0.9);
      const k = lerp(0.1, 0.7, cl(s / 8)), N = 30; for (let n = 0; n < N; n++) { const v = 0.06 + (n / N) * 0.8; if (v > k) break; const [x, y, w] = P(v), [X, Y] = P(v + 0.02), t = Math.atan2(Y - y, X - x), z = 0.12 + w * 0.72, e = n % 2 ? 1 : -1; sole(x - Math.sin(t) * e * 9 * w, y + Math.cos(t) * e * 6 * w, z, WARM, 1, false, t, e); }
      const [x, y, w] = P(k), r = 4.5 + w * 6; haze(x, y - r * 1.6, 30 + 40 * w, 0.9); light(x, y - r * 1.6 - Math.abs(Math.sin(k * 60)) * 1.6, r, GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
