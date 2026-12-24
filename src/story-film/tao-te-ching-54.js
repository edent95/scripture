// 《道德经》第 54 章的画面：插得浅的桩子一拔就倒，埋得深的柱子拉不动；藤抱住树，大风也吹不脱；一代一代来上香火的人；从一个人、一家、一乡、一国看到整个天下，每退远一层，金光就多亮一层；隔着河，用自己家看懂别人家；最后又从天下一路看回自己。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：照着道做事的人（和说话的「我」）= 金光点，别人 = 蓝白光点；德 = 东西里面亮起来的金光（第 21 章）；天下 = 海中间的一块地（第 13、29 章）；硬来的人 = 橙色（第 29 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；空圈 = 已经不在的（第 14 章）。
// 这一章自己的说法：修它 = 那一层的金光亮起来。props(K) 是第 54 到 59 章共用的布景。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', RED = '226,104,88', STRAW = '222,190,120', GREY = '176,188,220', KING = '186,150,232', BLUE = '120,164,226';
const TUFTS = (() => { const q = seeded(5401); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const TREE = (() => { const q = seeded(5417), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();
const PEAKS = [[-84, -12, 40, 24], [-50, -20, 66, 30], [34, -22, 78, 33], [78, -14, 46, 26]];

/** 第 54 到 59 章共用的布景 */
export const props = (K) => {
  const { g, at, ell, fill, ink, light, path, seg } = K;
  const { cottage, shrub, thatch } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35, skip) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); if (skip?.(x, y)) continue; for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5], off = 0) => { g.save(); g.setLineDash(d); g.lineDashOffset = off; f(); g.restore(); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const box = (x, y, w, h, f, c, a = 1, lw = 1.3) => { g.beginPath(); g.rect(x, y, w, h); fill(f); if (c) ink(c, a, lw); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); cottage(lit); });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shrub(x / 7); });
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house(x, y, z) : tree(x, y, z * 0.95, 0)); };
  /** 树，高约 100，原点在根。full 叶子还剩几成，c 叶子的颜色，lean 被风吹得多歪 */
  function tree(x, y, z, now, { full = 1, c = LEAF, lean = 0, bark = BARK } = {}) { at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * (0.9 + lean * 0.12) + x) * (1.6 + lean * 0.16) + lean, X = (px, py) => px + (w * py * py) / 9000; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(X(x0, y0), y0, X(x1, y1), y1, bark, 1, d); TREE.leaves.forEach(([lx, ly, t, o], n) => { if ((n * 0.618) % 1 > full) return; ell(X(lx, ly), ly, 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${c},${0.5 + 0.45 * o})`); }); }); }
  /** 往哪里看：从光点照出去的一小片光 */
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  const rope = (x0, y0, x1, y1, sag, a = 1, w = 2, c = HOT) => { const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([lerp(x0, x1, u), lerp(y0, y1, u) + sag * 4 * u * (1 - u)]); path(pts); ink(c, a, w); };
  const calm = (y, now, half, c0 = '#16274c', c1 = '#0d1730') => { const q = g.createLinearGradient(0, y, 0, y + 150); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, 0.6, 1); for (let n = 1; n < 15; n++) { const yy = y + n * 7 + n * n * 0.35; for (let m = 0; m < 16; m++) { const x = L + ((m * 80 + n * 47 + now * (4 + n * 0.5)) % (R - L)); if (Math.abs(x - 200) < half + 40) seg(x, yy, x + 22 + n * 1.6, yy, PALE, 0.26, 0.8); } } };
  const flame = (x, y, h, w, now, a = 1) => { if (h < 1) return; haze(x, y - h * 0.4, h * 1.05 + 8, 0.6 * a, HOT); for (const [k, c, o] of [[1, '#d9743c', 0], [0.68, '#f2ab55', 1.3], [0.36, '#ffe6a6', 2.4]]) { const t = Math.sin(now * 5 + o + x) * w * 0.14, hh = h * k * (1 + 0.05 * Math.sin(now * 8 + o)); g.beginPath(); g.moveTo(x - w * k * 0.42, y); g.bezierCurveTo(x - w * k * 0.85, y - hh * 0.42, x - w * k * 0.12 + t * 0.4, y - hh * 0.55, x + t, y - hh); g.bezierCurveTo(x + w * k * 0.22 + t * 0.4, y - hh * 0.6, x + w * k * 0.85, y - hh * 0.4, x + w * k * 0.42, y); g.closePath(); fill(c); } };
  /** 圆肚陶罐，底在 (x, y)，高 h，full 里面的粮食堆到多高（0 空，1 冒尖） */
  const pot = (x, y, h, full = 0, c = CLAY) => at(x, y, 0, () => { g.scale(h / 50, h / 50); if (full > 0.02) { g.beginPath(); g.moveTo(-15, -46); g.quadraticCurveTo(0, -46 - 24 * full, 15, -46); g.closePath(); fill('#e0b665'); ink(WARM, 1, 1.2); for (let n = 0; n < 7; n++) { ell(-9 + n * 3, -48 - full * (3 + (n % 3) * 2.4), 1.3, 1.3); fill('#fff0c4'); } } g.beginPath(); g.moveTo(-15, -46); g.quadraticCurveTo(-10, -40, -14, -37); g.bezierCurveTo(-34, -28, -26, -4, -13, 0); g.lineTo(13, 0); g.bezierCurveTo(26, -4, 34, -28, 14, -37); g.quadraticCurveTo(10, -40, 15, -46); g.closePath(); fill('#3a3048'); ink(c, 1, 1.8); for (const yy of [-28, -23]) { g.beginPath(); g.moveTo(-24, yy); g.quadraticCurveTo(0, yy + 6, 24, yy); ink(c, 0.7, 1); } ell(0, -46, 15, 3); ink(c, 1, 1.4); });
  /** 夯土城：原点在城门脚下，宽约 220。lit 灯，gold 城里的金光 */
  const town = (x, y, z, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); haze(0, -40, 130, 0.35 * lit, GOLD, 1.1);
    for (const [hx, hy, hz] of [[-76, -40, 0.62], [-44, -52, 0.6], [44, -52, 0.6], [76, -40, 0.62], [-14, -58, 0.56], [18, -62, 0.56], [-60, -30, 0.7], [-26, -34, 0.7], [28, -34, 0.7], [62, -30, 0.7]]) house(hx, hy, hz, lit);
    const wall = [[-118, 0], [-108, -28], [108, -28], [118, 0]]; shape(wall, '#2c2a45', CLAY, 1, 1.5); for (let n = 1; n < 5; n++) seg(-117 + n * 1.8, -n * 5, 117 - n * 1.8, -n * 5, CLAY, 0.4, 0.8); // 一层层夯起来的土
    box(-22, -38, 44, 38, '#3a3350', CLAY, 1, 1.5); box(-9, -20, 18, 20, '#0a1124', GOLD, 0.9, 1.2); box(-16, -56, 32, 18, '#26335a', PALE); for (const q of [-9, 0, 9]) box(q - 2.5, -52, 5, 9, `rgba(255,220,146,${0.1 + 0.75 * lit})`, null); thatch(-28, 28, -14, 14, -55, -70);
  });
  /** 海中间的那块地，原点在地的中间，半宽 124 */
  const isle = (lit = 1, now = 0, spots = [[-72, 12], [-40, 24], [0, 14], [54, 8], [74, 20], [36, 28], [92, 4], [-96, 2], [-6, 34]]) => {
    const rim = (e) => { g.beginPath(); for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU, r = 1 + 0.045 * Math.sin(t * 3 + 1) + 0.03 * Math.sin(t * 7); g.lineTo(Math.cos(t) * (124 + e) * r, Math.sin(t) * (44 + e * 0.5) * r); } g.closePath(); };
    rim(7); ink(LAMP, 0.4, 0.9); rim(0); fill('#22395a'); ink(LAMP, 0.95, 1.5);
    PEAKS.forEach(([x, y, h, w], n) => { shape([[x - w * 1.15, y], [x - w * 0.86, y - h * 0.3], [x - w * 0.62, y - h * 0.36], [x - w * 0.4, y - h * 0.7], [x - w * 0.2, y - h * 0.74], [x + 2, y - h * 0.92], [x + w * 0.16, y - h * 0.82], [x + w * 0.36, y - h * 0.78], [x + w * 0.56, y - h * 0.42], [x + w * 0.82, y - h * 0.36], [x + w * 1.15, y]], n % 2 ? '#2c3e6a' : '#243459', LAMP, 0.95); for (let m = 1; m < 5; m++) path([[x + (m - 2.5) * w * 0.2, y - h * (0.72 - Math.abs(m - 2.3) * 0.12)], [x + (m - 2.5) * w * 0.26 - 2, y - h * 0.42], [x + (m - 2.5) * w * 0.34, y - h * 0.16]]), ink(PALE, 0.4, 0.8); });
    { const l = [], r = []; for (let u = 0; u <= 1.001; u += 0.05) { const x = -8 + Math.sin(u * 8.2) * 18 * (0.45 + u * 0.6) + u * 26, y = lerp(-20, 43, u), w = 1.6 + u * 5; l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); fill('#5b8fd0'); }
    for (const [x, y, z] of [[-94, 14, 0.28], [-22, 6, 0.28], [22, 2, 0.28], [62, 32, 0.32], [106, 16, 0.26]]) bush(x, y, z);
    spots.forEach(([x, y], n) => { const q = typeof lit === 'function' ? lit(n) : lit; house(x, y, 0.4, q); if (q > 0.05) haze(x, y - 6, 19, 0.6 * q); });
  };
  /** 说话、响声：从 (x, y) 朝 rot 散开的短弧 */
  const sound = (x, y, rot, now, a = 1, c = LAMP, far = 46, r0 = 9, sp = 0.5) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const u = (now * sp + n / 4) % 1; g.beginPath(); g.arc(x, y, r0 + u * far, rot - 0.45, rot + 0.45); ink(c, 0.9 * Math.sin(Math.PI * u) * a, 1.5); } };
  /** 豆形的古油灯，脚底在 (x, y)，h 火苗高 */
  const lamp = (x, y, z, h, now, oil = 0.6) => at(x, y, 0, () => { g.scale(z, z); if (h > 1) flame(14, -42, h, 13, now); shape([[-18, 0], [-17, -4], [-7, -8], [-5, -15], [-8, -18], [-5, -21], [-5, -28], [5, -28], [5, -21], [8, -18], [5, -15], [7, -8], [17, -4], [18, 0]], '#7a4a3a', CLAY, 0.95, 1.4); shape([[-30, -40], [-28, -29], [-22, -27], [22, -27], [28, -29], [30, -40]], '#7a4a3a', CLAY, 1, 1.6); seg(-28, -34, 28, -34, CLAY, 0.6, 1); ell(0, -40, 30, 5.6); fill('#1c1420'); ink(CLAY, 1, 1.4); if (oil > 0) { ell(0, -39.6, 27 * cl(oil + 0.25), 4.2 * cl(oil + 0.25)); fill('#c79a4c'); } seg(2, -39, 14, -43, WARM, 1, 2.2); });
  const stalk = (x, y, h, now, ripe = 1, c = STRAW) => { const w = Math.sin(now * 1.1 + x * 0.3) * 1.6 + 4 * ripe, tx = x + w, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(ripe > 0.5 ? c : LEAF, 0.95, 1.2); if (ripe > 0.05) for (let n = 0; n < 5; n++) { ell(tx + n * 1.5 * ripe, ty + n * n * 0.75 * ripe - 1, 1.9 * ripe, 1.3 * ripe, 0.7); fill(`rgba(${c},1)`); } g.beginPath(); g.moveTo(x, y - h * 0.3); g.quadraticCurveTo(x - 5, y - h * 0.55, x - 8, y - h * 0.42); ink(ripe > 0.5 ? c : LEAF, 0.8, 1); };
  /** 竹篮里的婴儿：只有一点光，旁边一叠软布，篮底在 y=0，半宽约 104 */
  const cradle = (x, y, z, now, glow = 1, b = 0.5 + 0.5 * Math.sin(now * 1.5)) => at(x, y, 0, () => {
    g.scale(z, z); ell(0, 2, 104, 9); fill('rgba(4,8,20,0.55)'); ell(0, -76, 104, 21); fill('#0d1529'); ink(CLAY, 0.9, 1.8);
    g.beginPath(); g.moveTo(-90, -74); g.bezierCurveTo(-66, -104, -34, -98, -8, -96); g.bezierCurveTo(32, -94, 66, -98, 90, -74); g.quadraticCurveTo(0, -46, -90, -74); fill('#2b3b63'); ink(LAMP, 0.9, 1.4);
    haze(-30, -98, 84 + 12 * b, glow); light(-30, -100, 11 + b, GOLD, glow);
    for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(54 - 58 / 2 + m * 1.5, -72 - 7 - m * 7, 58 - m * 3, 7, 3); fill('#38507f'); ink(LAMP, 0.95, 1.2); }
    const bowl = () => { g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(-94, -6, -52, -4); g.lineTo(52, -4); g.quadraticCurveTo(94, -6, 104, -76); g.quadraticCurveTo(0, -46, -104, -76); g.closePath(); }; bowl(); fill('#4a382e'); g.save(); bowl(); g.clip(); for (let r = 0; r < 9; r++) for (let n = 0; n < 24; n++) { const bx = -108 + n * 9.4 + (r % 2) * 4.7, by = -74 + r * 8.4 + 14 * (1 - (bx / 104) ** 2); g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + 3.6, by - 3.4, bx + 7.4, by); ink(CLAY, 0.7, 1.3); } g.restore(); bowl(); ink(CLAY, 1, 2);
  });
  /** 王：紫光点，头上一顶平板垂珠的冠（周代的冕） */
  const king = (x, y, r = 9) => { haze(x, y, r * 4, 0.4, KING); light(x, y, r, KING, 1); const w = r * 1.35, t = y - r * 1.55; box(x - r * 0.55, t, r * 1.1, r * 0.7, '#3a2a58', WARM, 1, 1); for (const e of [-1, 1]) for (const d of [0.98, 0.72]) for (let n = 1; n < 4; n++) { ell(x + e * w * d, t + n * r * 0.34, r * 0.12, r * 0.12); fill(`rgb(${WARM})`); } box(x - w, t - r * 0.22, w * 2, r * 0.26, '#6b4a96', WARM, 1, 1.1); };
  return { king, haze, ground, tufts, dashed, fade, man, sage, shape, box, house, bush, sides, tree, gaze, rope, calm, flame, pot, town, isle, sound, lamp, stalk, cradle };
};

export const BEATS = [
  { at: '善于建立的', set: 'post', dur: 7.5, p: {} },
  { at: '善于抱持的', set: 'vine', dur: 8, p: {} },
  { at: '子孙因此祭祀', set: 'rite', dur: 8, p: {} },
  { at: '在自身上修它', set: 'wide', dur: 7, p: { lv: 0 } },
  { at: '在一家里修它', set: 'wide', dur: 7, p: { lv: 1 } },
  { at: '在一乡里修它', set: 'wide', dur: 7.5, p: { lv: 2 } },
  { at: '在一国里修它', set: 'wide', dur: 7.5, p: { lv: 3 } },
  { at: '在天下修它', set: 'wide', dur: 8, p: { lv: 4 } },
  { at: '从一家去看一家', set: 'look', dur: 7.5, p: {} },
  { at: '从一乡去看一乡', set: 'far', dur: 8, p: {} },
  { at: '从天下去看天下', set: 'hill', dur: 7.5, p: {} },
  { at: '就凭这个', set: 'back', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'wide' ? { lv: 0 } : { x: 0 }]));

const DUSTY = (() => { const q = seeded(5431); return Array.from({ length: 60 }, () => [(q() + q() - 1) * 46, (q() + q() - 1) * 42, 1.1 + q() * 1.7, q(), q() * TAU]); })();
const GUST = (() => { const q = seeded(5437); return Array.from({ length: 26 }, () => [q(), 20 + q() * 190, 40 + q() * 60, q() * 6]); })();
const VILLAGE = [[74, 140, 0.8], [140, 116, 0.66], [262, 116, 0.66], [328, 140, 0.8], [58, 214, 1], [128, 246, 1.06], [272, 246, 1.06], [344, 214, 1], [-40, 170, 0.9], [440, 170, 0.9], [-130, 224, 1.05], [530, 224, 1.05]];
const FIELD = (() => { const q = seeded(5441), out = []; for (let r = 0; r < 4; r++) for (let x = L; x < R; x += 11 + r * 2) out.push([x + q() * 6, 218 + r * 18 + q() * 5, 17 + r * 4, r]); return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { thatch } = taoFolk(K);
  const { haze, ground, tufts, dashed, fade, man, sage, shape, box, house, sides, tree, gaze, rope, calm, pot, town, isle, stalk } = props(K);

  /** 从远处弯过来的河，中线在 200 附近，w0、w1 远处和近处的半宽 */
  const river = (H, w0, w1) => { const l = [], r = []; for (let u = 0; u <= 1.001; u += 0.05) { const x = 200 + Math.sin(u * 5.4) * (5 + 12 * u), w = lerp(w0, w1, u ** 1.4), y = lerp(H, 330, u); l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); fill('#2d5f9d'); path(l); ink(LAMP, 0.95, 1.5); path(r); ink(LAMP, 0.95, 1.5); };
  // 五层：一身、一家、一乡、一国、天下。t 这一层演了几秒
  const LAYERS = [
    (t, now, half) => { sky(1); hills(134, L, R, 0.9); ground(134); tufts(146, 288, half, 0.35, (x, y) => Math.abs(x - 200) < 104 && y > 180); sides(176, 1.2); const k = ramp(t, 0.6, 5.4);
      shape([[112, 238], [134, 212], [266, 212], [288, 238]], '#4a3b2c', STRAW, 1, 1.5); for (let n = 1; n < 12; n++) seg(134 + n * 11, 212, 112 + n * 14.7, 238, STRAW, 0.55, 0.9); // 草席
      haze(200, 200, 100, 0.25 + 0.7 * k); light(200, 206, 15, LAMP, 1 - k); light(200, 206, 15, GOLD, k);
      for (const [dx, dy, r, o, ph] of DUSTY) { const q = cl((t - 0.5 - o * 3) / 1.8), e = dx < 0 ? -1 : 1, x = lerp(200 + dx * 0.5, 200 + dx * 1.7 + e * 34, ease(q)), y = lerp(206 + dy * 0.5, 243 + Math.abs(dy) * 0.26, q * q); ell(x + (q ? 0 : Math.sin(now + ph)), y, r * 1.25, r); fill(q > 0.95 ? 'rgba(108,96,108,0.85)' : 'rgba(84,72,86,1)'); ink('190,170,176', 0.6, 0.7); } },
    (t, now, half) => { sky(1); hills(206, L, R, 0.8); ground(206); tufts(214, 288, half, 0.35, (x) => Math.abs(x - 200) < 150); const k = ramp(t, 1.2, 5.6); sides(222, 1.2); haze(200, 160, 200, 0.2 + 0.45 * k, GOLD, 1.1);
      box(72, 112, 256, 118, '#2a2740', PALE, 0.95, 1.6); { const q = g.createRadialGradient(200, 200, 10, 200, 200, 150); q.addColorStop(0, `rgba(255,214,140,${0.3 + 0.4 * k})`); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; g.fillRect(73, 113, 254, 116); }
      for (const x of [72, 158, 242, 328]) box(x - 5, 110, 10, 120, '#5a4238', CLAY, 1, 1.2); thatch(44, 356, 100, 300, 114, 46); box(56, 228, 288, 8, '#33304a', PALE, 0.9, 1.1);
      for (const [x, y, r, o] of [[172, 204, 9, 0], [192, 207, 8, 0.6], [207, 214, 5.4, 1.4], [218, 216, 4.6, 2], [229, 213, 6, 1]]) { light(x, y + Math.sin(now * 1.2 + o), r, LAMP, 1 - k); light(x, y + Math.sin(now * 1.2 + o), r, GOLD, k); }
      for (const [x, o] of [[96, 0], [130, 0.8], [270, 0.4], [304, 1.2]]) pot(x, 227, 44, ramp(t, 1 + o, 3 + o)); for (const [x, o] of [[26, 0], [374, 0.5]]) { const v = ramp(t, 3.6 + o, 5.6 + o); if (v > 0.01) pot(lerp(x < 200 ? 90 : 310, x, v), lerp(227, 250, v), 40, 1); } },
    (t, now, half) => { sky(1); hills(104, L, R, 0.9); ground(104); tufts(116, 288, half, 0.3, (x, y) => Math.abs(x - 200) < 40); const k = ramp(t, 0.8, 6.2);
      for (const [x, y] of VILLAGE) { g.beginPath(); g.moveTo(200, 196); g.quadraticCurveTo(lerp(200, x, 0.5), y + 8, x, y + 3); ink('120,110,130', 0.5, 5); }
      haze(200, 150, 150, 0.2 + 0.4 * k, GOLD, 1.2); tree(200, 200, lerp(0.6, 1.36, k), now); ell(200, 202, 40, 9); ink(CLAY, 0.8, 1.6);
      VILLAGE.forEach(([x, y, z], n) => { const q = ramp(t, 0.6 + (n % 8) * 0.45, 2 + (n % 8) * 0.45); if (q > 0.02) haze(x, y - 16, 44 * z, 0.5 * q); house(x, y, z, q); });
      for (const [x, y, o] of [[170, 218, 0], [232, 220, 1], [186, 232, 2], [214, 236, 3], [106, 172, 4], [296, 172, 5]]) { light(x, y + Math.sin(now * 1.4 + o), 5, LAMP, 1 - k); light(x, y + Math.sin(now * 1.4 + o), 5, GOLD, k); } },
    (t, now, half) => { sky(1); hills(120, L, R, 1); ground(120); const k = ramp(t, 0.8, 6); town(200, 196, 1.36, 0.1 + 0.9 * ramp(t, 0.2, 2.6)); g.fillStyle = '#1a2a3c'; g.fillRect(L, 204, R - L, 400); seg(L, 204, R, 204, LEAF, 0.6, 1); for (const [x, z] of [[-60, 1], [-190, 1.1], [462, 1], [590, 1.1]]) house(x, 196, z, k); shape([[190, 197], [210, 197], [240, 330], [160, 330]], '#3a3448', CLAY, 0.7, 1); // 田中间的大路
      haze(200, 250, 230, 0.4 * k, GOLD, 1.7); for (const [x, y, h] of FIELD) { if (Math.abs(x - 200) > half + 12 || Math.abs(x - 200) < 12 + (y - 200) * 0.25) continue; const q = ramp(t, 0.8 + Math.abs(x - 200) / 120, 3 + Math.abs(x - 200) / 120); stalk(x, y, h * (0.7 + 0.3 * q), now, q); } },
    (t, now, half) => { sky(1); calm(110, now, half); const k = ramp(t, 0.4, 6); haze(200, 178, 230, 0.16 + 0.42 * k, GOLD, 1.4); at(200, 186, 0, () => { g.scale(1.34, 1.34); isle((n) => ramp(t, 0.3 + [2, 1, 0, 1, 2, 1, 3, 3, 0][n] * 1.2, 2 + [2, 1, 0, 1, 2, 1, 3, 3, 0][n] * 1.2), now); }); },
  ];
  // 镜头在第 lv 层：近的一层缩小退去，远的一层从放大落定
  const zoom = (lv, T, now, half) => { const a = Math.floor(lv), f = lv - a; const put = (n, k, al) => fade(al, () => at(200, 170, 0, () => { g.scale(k, k); g.translate(-200, -170); LAYERS[n](T(n), now, half / k); })); if (f < 0.002) return put(a, 1, 1); if (f > 0.998) return put(a + 1, 1, 1); put(a, 1, 1); fade(ease(cl(f * 1.6)), () => at(200, 170, 0, () => { const k = lerp(1.9, 1, ease(f)); g.scale(k, k); g.translate(-200, -170); LAYERS[a + 1](T(a + 1), now, half); })); };

  return {
    // 左边的桩子插得浅，一拉就倒；右边的柱子埋得深，拉不动
    post({ s, now, half }) {
      const H = 146, pull = ramp(s, 0.8, 2.4), out = ramp(s, 2.4, 4.2), strain = pull * Math.sin(now * 9) * 1.4; sky(1); hills(H, L, R, 0.9); g.fillStyle = '#1b1f38'; g.fillRect(L, H, R - L, 700);
      for (let n = 0; n < 9; n++) { const y = H + 12 + n * 15; for (let x = L; x < R; x += 34) if (Math.abs(x - 200) < half + 40) seg(x + (n % 2) * 17, y, x + (n % 2) * 17 + 16, y + 1, CLAY, 0.16, 0.9); } seg(L, H, R, H, PALE, 0.95, 1.6); sides(H, 1.2);
      // 夯实的深坑
      shape([[264, H], [344, H], [334, 262], [274, 262]], '#2f2a44', CLAY, 0.7, 1.2); for (let n = 1; n < 9; n++) seg(266 + n * 1.1, H + n * 13, 342 - n * 1.1, H + n * 13, CLAY, 0.4, 1); haze(304, 220, 70, 0.75, GOLD);
      const post = (len, w) => { box(-w / 2, -len, w, len, '#6d5348', CLAY, 1, 1.7); for (const q of [-0.22, 0.1, 0.3]) seg(w * q, -len + 6, w * q + 1, -6, CLAY, 0.45, 0.9); ell(0, -len, w / 2, 3.4); fill('#a2806a'); ink(WARM, 1, 1.2); };
      shape([[102, H], [114, H + 22], [128, H + 22], [142, H]], '#0c1226', CLAY, 0.8 * out, 1.1); at(122, lerp(H + 20, H + 3, out), lerp(strain * 0.006 - pull * 0.09, -1.5, out), () => post(94, 15));
      at(304 + strain * 0.4, 254, 0, () => post(186, 24));
      const a0 = lerp(strain * 0.006 - pull * 0.09, -1.5, out), tx = 122 + Math.sin(a0) * 84, ty = lerp(H + 20, H + 3, out) - Math.cos(a0) * 84, mx = lerp(lerp(66, 48, pull), 26, out), my = H - 8; rope(tx, ty, mx, my, lerp(8, 0, pull) + out * 5); light(mx, my, 6.5, HOT, 1);
      const bx = lerp(236, 210, pull) + strain; for (const d of [0, 17]) light(bx - d - 3, H - 8, 6.5, HOT, 1); rope(292, 94, bx, H - 8, lerp(9, 0, pull)); 
    },
    // 藤一圈圈抱住树，大风吹走叶子，藤没有脱
    vine({ s, now, half }) {
      const H = 232, k = ramp(s, 0.2, 3.6), w = ramp(s, 3.6, 5); sky(1 - 0.35 * w); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 290, half); sides(H + 8, 1.2); haze(200, 150, 120, 0.4 * k);
      for (const [o, y, len, ph] of GUST) { const u = (now * 0.5 + o) % 1, x = lerp(-half + 160, half + 240, u); g.beginPath(); g.moveTo(x - len, y); g.quadraticCurveTo(x - len * 0.5, y - 7 + Math.sin(now * 2 + ph) * 3, x, y); ink(LAMP, 0.6 * w * Math.sin(Math.PI * u), 1.2); }
      const lean = 7 * w * (1 + 0.15 * Math.sin(now * 3)), X = (y) => 200 + lean * ((H - y) / 210) ** 2 * 1.6, W = (y) => 17 + 9 * cl((y - 190) / 42) ** 2;
      const edge = []; for (let y = H; y >= -80; y -= 8) edge.push(y); path([...edge.map((y) => [X(y) - W(y), y]), ...edge.map((y) => [X(y) + W(y), y]).reverse()]); g.closePath(); fill('#4a3d40'); ink(BARK, 1, 1.8); for (const q of [-0.5, -0.1, 0.35, 0.7]) { path(edge.map((y) => [X(y) + W(y) * q + Math.sin(y * 0.12 + q * 9) * 2, y])); ink(BARK, 0.4, 1); }
      for (const [y, e, len] of [[66, -1, 92], [34, 1, 110], [104, 1, 58]]) { path([[X(y), y + 6], [X(y) + e * len * 0.5, y - 14], [X(y) + e * len + lean * 2, y - 26]]); ink(BARK, 1, 6); path([[X(y), y + 6], [X(y) + e * len * 0.5, y - 14], [X(y) + e * len + lean * 2, y - 26]]); ink('74,61,64', 1, 3); for (let n = 0; n < 13; n++) { const lx = X(y) + e * (len * 0.35 + n * len * 0.055) + lean * 1.6, ly = y - 14 - (n % 4) * 8 + (n % 3) * 7, gone = cl((s - 4 - (n * 0.37) % 2.4) / 2) * (n % 3 ? 1 : 0); if (gone < 1) { ell(lx + gone * 190, ly + gone * 36 + Math.sin(gone * 9) * 9, 8, 4.4, n + gone * 6 + Math.sin(now * (1 + 4 * w) + n) * 0.2); fill(`rgba(${LEAF},${0.9 * (1 - gone * 0.8)})`); } } }
      // 藤：前面看得见的一段段，绕着树上去
      const TOP = 8, turns = 7.5, P = (u) => { const y = lerp(H, TOP, u), t = u * turns * TAU; return [X(y) + Math.sin(t) * (W(y) + 4), y, Math.cos(t)]; }; let run = []; const flush = () => { if (run.length > 1) { path(run); ink('26,52,52', 1, 7.5); path(run); ink('112,170,128', 1, 5); path(run); ink(WARM, 0.75, 1); } run = []; };
      for (let u = 0; u <= k; u += 0.004) { const [x, y, z] = P(u); if (z > -0.4) run.push([x, y]); else flush(); } flush();
      for (let n = 1; n < 19; n++) { const u = n / 19.5; if (u > k) break; const [x, y, z] = P(u); if (z < 0) continue; const e = n % 2 ? 1 : -1; at(x, y, e * 0.7 + 0.3 * w * Math.sin(now * 6 + n), () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(e * 4, -11, e * 15, -12, e * 19, -3); g.bezierCurveTo(e * 13, 5, e * 5, 5, 0, 0); fill('#3f7a6c'); ink(LEAF, 1, 1.1); }); }
      sage(128, H - 2, 7, now);
    },
    // 供桌和冒着热气的鼎；一代人拜过，退到左边成了空圈，下一代又走上来
    rite({ s, now, half }) {
      const H = 162; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 288, half); sides(H + 26, 1.25); haze(200, 120, 130, 0.6);
      shape([[128, 178], [138, 164], [262, 164], [272, 178]], '#5a4238', CLAY, 1, 1.5); box(128, 178, 144, 9, '#6d5348', CLAY, 1, 1.4); for (const x of [138, 256]) box(x, 187, 7, 26, '#5a4238', CLAY, 1, 1.3);
      at(200, 166, 0, () => { g.scale(0.9, 0.9); for (const x of [-20, 20, 0]) box(x - 4, -18, 8, 20, '#2f6d5c', LEAF, 1, 1.3); g.beginPath(); g.moveTo(-34, -52); g.bezierCurveTo(-34, -18, -20, -10, 0, -10); g.bezierCurveTo(20, -10, 34, -18, 34, -52); g.closePath(); fill('#2f6d5c'); ink(LEAF, 1, 1.8); for (const y of [-40, -34]) seg(-32, y, 32, y, LEAF, 0.8, 1); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 27 - 5, -68, 10, 15); ink(LEAF, 1, 2.6); } ell(0, -52, 35, 6); fill('#14303a'); ink(LEAF, 1, 1.6); for (let n = 0; n < 5; n++) { const pts = []; for (let u = 0; u <= 1; u += 0.08) pts.push([-18 + n * 9 + Math.sin(u * 6 + now * 1.6 + n) * (3 + u * 6), -56 - u * 74]); path(pts); ink(WARM, 0.55, 1.5); } });
      pot(152, 166, 24, 1); pot(248, 166, 24, 1);
      const turn = 3 * cl((s - 0.8) / 6), f = Math.floor(turn), go = f + ease(cl((turn - f) * 1.5)); // 一代 = 两个大的带一个小的；一代代往左走
      for (let n = 0; n < 9; n++) { const u = go - n, x = 200 - u * 74, y = 238; if (Math.abs(x - 200) > half + 40) continue; const past = cl(u * 1.6 - 0.3), here = 1 - cl(Math.abs(u) * 1.6), bow = here * Math.max(0, Math.sin(now * 2.4)) * 4; haze(x, y - 4, 40, 0.5 * here); for (const [dx, dy, r] of [[-17, 0, 7.6], [0, 0, 7.6], [15, 3, 5]]) { man(x + dx, y + dy + bow, r, 1 - past); if (here > 0.05) light(x + dx, y + dy + bow, r, GOLD, here); dashed(() => ring(x + dx, y + dy, r, PALE, 0.95 * past, 1.4), [3, 3]); } }
    },
    // 从一身退远到天下
    wide({ s, now, p, B, half }) { const lv = p.lv, go = B.p.lv; zoom(lv, (n) => (n < go ? 99 : n === go ? Math.max(0, s - (go ? 1.1 : 0)) : 0), now, half); },
    // 隔着一条河：看清自己和自己家，也就看懂对岸
    look({ s, now, half }) {
      const H = 128; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 288, half, 0.3, (x) => Math.abs(x - 200) < 60); river(H, 14, 50); for (let n = 0; n < 12; n++) { const u = (n / 12 + now * 0.05) % 1, y = H + 6 + u * 170; seg(192 + ((n * 7) % 16) - u * 18, y, 206 + ((n * 7) % 16) - u * 6, y, LAMP, 0.5 * Math.sin(Math.PI * u), 1); }
      const see = ramp(s, 1, 3), seeH = ramp(s, 3.4, 5.6); house(66, 196, 1.5, 1); haze(66, 170, 60, 0.4); sides(200, 1.2);
      fade(0.28 + 0.72 * seeH, () => house(334, 196, 1.5, seeH)); haze(334, 170, 60, 0.4 * seeH);
      if (seeH < 0.99) for (let n = 0; n < 9; n++) haze(286 + n * 13 + Math.sin(now * 0.4 + n) * 6, 146 + (n % 3) * 22, 30, 0.42 * (1 - seeH), '150,164,200', 2.2);
      sage(122, 234, 9, now); gaze(122, 232, -0.02, 170, see, GOLD, 0.12); gaze(96, 172, -0.02, 210, seeH * 0.9, GOLD, 0.13); light(290, 234, 9, LAMP, 0.35 + 0.65 * see); haze(290, 234, 40, 0.75 * see); 
    },
    // 站得更远：这边的村子、城，照亮那边的村子、城
    far({ s, now, half }) {
      const H = 96; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 288, half, 0.26, (x) => Math.abs(x - 200) < 50); river(H, 7, 46);
      const a = ramp(s, 0.6, 3), b = ramp(s, 3.6, 6.2), vil = (cx, lit) => { for (const [dx, y, z] of [[-46, 214, 0.66], [-4, 206, 0.6], [36, 216, 0.66], [-24, 244, 0.76], [22, 246, 0.76]]) { house(cx + dx, y, z, lit); haze(cx + dx, y - 12, 28, 0.42 * lit); } };
      town(88, 154, 0.66, 1); fade(0.35 + 0.65 * b, () => town(312, 154, 0.66, b)); vil(82, 1); fade(0.35 + 0.65 * a, () => vil(322, a)); for (const [x, y] of [[-120, 190], [-240, 210], [520, 190], [640, 210]]) house(x, y, 1, x < 0 ? 1 : a);
      gaze(126, 226, 0, 180, a, GOLD, 0.14); gaze(160, 132, 0, 150, b, GOLD, 0.16); sage(134, 228, 7, now);
    },
    // 高崖上看海里的天下
    hill({ s, now, half }) {
      sky(1); calm(92, now, half); const k = ramp(s, 1.4, 5.4); haze(256, 156, 160, 0.4 * k, GOLD, 1.4); at(262, 164, 0, () => { g.scale(0.98, 0.98); isle((n) => ramp(s, 1.2 + (n % 5) * 0.7, 2.6 + (n % 5) * 0.7), now); });
      shape([[L, 500], [L, 150], [-150, 146], [-20, 158], [40, 152], [92, 160], [84, 192], [98, 226], [90, 262], [104, 500]], '#1a2546', PALE, 0.95, 1.5); for (let n = 0; n < 26; n++) { const x = 74 - n * 18; seg(x, 168 + (n % 3) * 9, x - 8, 206 + (n % 4) * 10, PALE, 0.28, 0.8); }
      const x = lerp(-20, 62, ramp(s, 0, 2)); sage(x, 144, 8.5, now); gaze(x, 144, 0.1, 230, ramp(s, 1.4, 3), GOLD, 0.28);
    },
    // 又从天下一路看回自己
    back({ s, now, half }) { zoom(4 - 4 * cl((s - 0.8) / 6), () => 99, now, half); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
