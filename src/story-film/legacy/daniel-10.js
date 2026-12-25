// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《但以理书》第 10 章故事版的画面：二十一天的哀悼、底格里斯河边的那一位、被拦阻的二十一天。
// 光的说法和第 9 章一样：但以理金，使者白光，和他在一起的人蓝白；河边的那一位 = 一道束着金带的白光（细麻布），没有身形和脸；
// 波斯的首领 青，希腊的首领 绿，米迦勒 = 另一道带金的白光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { CYRUS, FIRE, FOE, LEAF, RND, SAND, WHITE, stage } from './daniel-9.js';

export const BERYL = '118,214,204', BRONZE = '226,150,88', MICH = '255,236,190', JAVAN = '150,220,170';

/** 河边几幕共用的布景（第 12 章也用） */
export function riverside(K) {
  const { g, angel, dawn, ell, fade, fill, flame, haze, hills, ink, light, palm, path, poly, ring, seg, shape, sky, at, folk } = K;
  /** 残月：月底的月亮，只剩一弯，在东边天亮以前升起来 */
  const crescent = (x, y, r, a = 1) => fade(a, () => { haze(x, y, r * 5, r * 5, 0.6); at(x, y, 0.35, () => { g.beginPath(); g.arc(0, 0, r, Math.PI / 2, Math.PI * 1.5); g.quadraticCurveTo(-r * 1.0, 0, 0, r); g.closePath(); fill('#f1dfae'); ink(GOLD, 1, 1); }); });
  const reeds = (x0, x1, y, n, now, a = 0.9) => { for (let i = 0; i < n; i++) { const [u, v, w] = RND[(i * 5 + 3) % 400], x = lerp(x0, x1, (i + u) / n), h = 16 + v * 22, q = Math.sin(now * 0.9 + i) * 2.4; g.beginPath(); g.moveTo(x, y + w * 6); g.quadraticCurveTo(x, y - h * 0.5, x + q, y - h); ink(LEAF, 0.75 * a, 1.2); if (i % 3 === 0) { ell(x + q, y - h - 3, 1.7, 5); fill(`rgba(176,132,84,${a})`); } } };
  /** 大河横过画面：对岸 y 146，水面到 212，近岸在下面 */
  const river = (now, k = 0.25, moon = 1) => {
    sky(1 - k * 0.7); dawn(k); if (moon) crescent(330, 56, 12, 1); hills(140, L, R, 0.7); g.fillStyle = '#17213f'; g.fillRect(L, 139, R - L, 20); for (let n = 0; n < 24; n++) palm(L + n * 53 + RND[n][0] * 24, 146, 16 + RND[n][1] * 12, 0.55);
    g.fillStyle = '#1b3564'; g.fillRect(L, 148, R - L, 72); seg(L, 148, R, 148, SAND, 0.8, 1.2); for (let n = 0; n < 9; n++) { const y = 154 + n * 7; g.beginPath(); for (let x = L; x <= R; x += 9) g.lineTo(x, y + Math.sin(x * 0.04 + now * 1.1 + n * 1.9) * (0.8 + n * 0.14)); ink(LAMP, 0.42 - n * 0.02, 0.9); } if (moon) for (let n = 0; n < 9; n++) { const w = 3 + n * 1.4 + Math.sin(now * 1.6 + n * 2) * 2; seg(330 - w, 153 + n * 7, 330 + w, 153 + n * 7, GOLD, 0.6 - n * 0.05, 1.1); }
    const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 212 + Math.sin(x * 0.021) * 4 + Math.sin(x * 0.006 + 1) * 4]); path(pts); g.lineTo(R, 800); g.lineTo(L, 800); g.closePath(); fill('#1c2242'); path(pts); ink(SAND, 1, 1.6); for (let n = 1; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * (7 + n * 2)])); ink(SAND, 0.16, 0.7); } reeds(-300, 60, 214, 34, now); reeds(345, 700, 214, 34, now);
  };
  /** 那一位：一道白光，束着金带。cloth 细麻布、gem 水苍玉、face 闪电和火把、bronze 擦亮的铜、voice 声音。(x, y) 是金带的地方 */
  const figure = (x, y, k, now, { cloth = 1, gem = 0, face = 0, bronze = 0, voice = 0, a = 1 } = {}) => fade(a, () => {
    const T = y - 74 * k, B = y + 62 * k; haze(x, y - 6 * k, 130 * k, 140 * k, 0.9, WHITE);
    // 闪电：一道从光的顶上直劈到天，两边远处各有一道
    if (face > 0.01) for (const [bx, y0, y1, w, m] of [[x, T + 8 * k, -190, 3, 0], [x - 138 * k, B - 6 * k, -190, 1.7, 1], [x + 138 * k, B - 6 * k, -190, 1.7, 2]]) { const on = 0.6 + 0.4 * Math.sin(now * 5 + m * 2.3), pts = [], N = Math.max(5, Math.round((y0 - y1) / 24)); for (let q = 0; q <= N; q++) pts.push([bx + (q ? (q % 2 ? 1 : -1) * (5 + RND[q + m * 20][0] * 9) : 0), lerp(y0, y1, q / N)]); path(pts); ink('150,180,255', face * on * 0.45, w * 3.2); path(pts); ink('248,250,255', face * on, w); for (let q = 2; q < N; q += 3) { const [u, v] = pts[q], e = q % 2 ? 1 : -1; path([[u, v], [u + e * 10, v + 9], [u + e * 13, v + 20], [u + e * 24, v + 30]]); ink('226,236,255', face * on * 0.75, w * 0.6); } }
    // 细麻布：一幅直垂的布，像一根柱子，裹着里面的光
    const sway = (v) => Math.sin(now * 0.8 + v * 0.03) * 2.4, W = 25; const S = () => { g.beginPath(); for (let q = 0; q <= 1.001; q += 0.1) g.lineTo(x - W * k + sway(q * 140), lerp(T, B, q)); for (let n = 0; n <= 10; n++) g.lineTo(x + (-W + n * W * 0.2) * k + sway(140), B + (n % 2 ? 5 : 0) * k); for (let q = 1; q >= -0.001; q -= 0.1) g.lineTo(x + W * k + sway(q * 140), lerp(T, B, q)); g.closePath(); };
    S(); const q = g.createLinearGradient(0, T, 0, B); q.addColorStop(0, `rgba(255,255,255,${0.12 * cloth})`); q.addColorStop(0.25, `rgba(244,247,255,${0.85 * cloth})`); q.addColorStop(1, `rgba(190,202,236,${0.8 * cloth})`); fill(q); g.save(); S(); g.clip(); for (let n = -5; n <= 5; n++) { g.beginPath(); for (let v = 0; v <= 1.001; v += 0.1) g.lineTo(x + n * 4.6 * k + sway(v * 140) + Math.sin(v * 5 + n) * 1.2, lerp(T, B + 6, v)); ink('104,118,170', 0.55 * cloth, 0.9); } g.restore();
    if (gem > 0.01) { haze(x, y - 30 * k, 60 * k, 60 * k, gem, BERYL); for (const [gy, r] of [[-38, 20]]) { const H = []; for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + Math.PI / 6; H.push([x + Math.cos(t) * r * k, y + (gy + Math.sin(t) * r * 1.15) * k]); } const cy = y + gy * k, I = H.map(([u, v]) => [lerp(x, u, 0.5), lerp(cy, v, 0.5)]); path(H); g.closePath(); fill(`rgba(34,140,140,${gem})`); ink('214,255,246', gem, 1.6); path(I); g.closePath(); fill(`rgba(120,226,212,${0.6 * gem})`); ink('214,255,246', gem, 1); H.forEach((h, n) => seg(...h, ...I[n], '214,255,246', 0.8 * gem, 0.9)); } }
    // 精金的带子
    for (const [d, h] of [[5, 34], [12, 27]]) { path([[x + d * k, y + 4 * k], [x + (d + 2) * k + sway(90), y + (4 + h) * k]]); ink('232,179,74', cloth, 4 * k); }
    g.beginPath(); g.moveTo(x - (W + 3) * k, y - 7 * k); g.quadraticCurveTo(x, y - 1 * k, x + (W + 3) * k, y - 7 * k); g.lineTo(x + (W + 3) * k, y + 5 * k); g.quadraticCurveTo(x, y + 11 * k, x - (W + 3) * k, y + 5 * k); g.closePath(); fill('#e8b34a'); ink('255,240,196', 1, 1.5); for (let n = -4; n <= 4; n++) { ell(x + n * 5.4 * k, y + (2 - Math.abs(n) * 0.7) * k, 1.6 * k, 1.6 * k); fill('#8a5a1c'); }
    // 两支火把、两根擦亮的铜，立在光的两边
    if (face > 0.01) for (const e of [-1, 1]) { const tx = x + e * 62 * k, ty = y - 22 * k; poly([[tx - 5 * k, ty], [tx + 5 * k, ty], [tx + 2 * k, ty + 64 * k], [tx - 2 * k, ty + 64 * k]], '#5c4530', GOLD, face, 1.2); flame(tx, ty, 34 * k, now + e, face); }
    if (bronze > 0.01) for (const e of [-1, 1]) { const px = x + e * 100 * k, w = 8 * k, y0 = y - 40 * k, q2 = g.createLinearGradient(px - w, 0, px + w, 0); q2.addColorStop(0, `rgba(110,58,30,${bronze})`); q2.addColorStop(0.4, `rgba(255,216,164,${bronze})`); q2.addColorStop(1, `rgba(150,84,44,${bronze})`); haze(px, y, 34 * k, 60 * k, 0.8 * bronze, BRONZE); g.beginPath(); g.roundRect(px - w, y0, w * 2, B - y0, 3 * k); fill(q2); ink('255,226,180', bronze, 1.2); for (const v of [y0 - 4 * k, B - 2 * k]) { g.beginPath(); g.roundRect(px - w * 1.5, v, w * 3, 6 * k, 2); fill(`rgba(226,150,88,${bronze})`); ink('255,226,180', bronze, 1.1); } const t = (Math.sin(now * 1.6 + e) + 1) / 2, v = lerp(y0 + 10 * k, B - 12 * k, t); seg(px - w * 0.8, v + 4, px + w * 0.8, v - 4, '255,252,236', bronze, 2.4); }
    if (voice > 0.01) { for (let n = 0; n < 5; n++) { const q3 = (now * 0.2 + n / 5) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(x, y - 20 * k, (60 + q3 * 170) * k, e - 0.6, e + 0.6); ink(WHITE, voice * 0.7 * Math.sin(Math.PI * q3), 1.5); } } for (let n = 0; n < 90; n++) { const [u, v] = RND[n + 100], e = n % 2 ? 1 : -1; light(x + e * (122 + u * 130) * k, y + (v * 110 - 50) * k + Math.sin(now * 3 + n) * 1.5, 1.9, WHITE, 0.8 * voice); } }
  });
  return { crescent, figure, reeds, river };
}

export const BEATS = [
  { at: '说的是大争战', set: 'war', dur: 6.5, p: {} },
  { at: '哀悼了三个七天', set: 'fast', dur: 7, p: {} },
  { at: '底格里斯河的岸边', set: 'bank', dur: 5.5, p: {} },
  { at: '穿着细麻布衣服', set: 'one', dur: 6, p: { cloth: 1 } },
  { at: '身体像水苍玉', set: 'one', dur: 6, p: { cloth: 1, gem: 1, face: 1 } },
  { at: '像擦亮的铜', set: 'one', dur: 6, p: { cloth: 1, gem: 1, face: 1, bronze: 1, voice: 1 } },
  { at: '逃跑，躲藏起来', set: 'flee', dur: 6, p: {} },
  { at: '只剩下但以理一个人', set: 'alone', dur: 6, p: {} },
  { at: '沉沉地睡着了', set: 'asleep', dur: 6.5, p: { low: 1 } },
  { at: '有一只手碰到他', set: 'touch', dur: 6, p: { up: 0.35 } },
  { at: '站在你站的地方', set: 'touch', dur: 6, p: { up: 1 } },
  { at: '从他头一天', set: 'first', dur: 7, p: {} },
  { at: '拦阻了二十一天', set: 'block', dur: 7, p: {} },
  { at: '米迦勒来帮我', set: 'block', dur: 6.5, p: { help: 1 } },
  { at: '日后会遭遇什么', set: 'later', dur: 7, p: {} },
  { at: '把脸朝向地上，说不出话来', set: 'mute', dur: 5.5, p: { bow: 1 } },
  { at: '碰他的嘴唇', set: 'mute', dur: 6, p: { bow: 0.3, lips: 1 } },
  { at: '连气息也没有留下', set: 'breath', dur: 6.5, p: {} },
  { at: '要坚强，要坚强', set: 'strong', dur: 6, p: { on: 1 } },
  { at: '我主请说', set: 'strong', dur: 5.5, p: { on: 1, say: 1 } },
  { at: '同波斯的首领作战', set: 'back', dur: 7, p: {} },
  { at: '写在真实的书上的事', set: 'truth', dur: 6.5, p: {} },
  { at: '一同坚守', set: 'truth', dur: 6, p: { two: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { one: { cloth: 0, gem: 0, face: 0, bronze: 0, voice: 0 }, asleep: { low: 0 }, touch: { up: 0 }, block: { help: 0 }, mute: { bow: 0, lips: 0 }, strong: { on: 0, say: 0 }, truth: { two: 0 } });

const sets = (K0) => {
  const K = { ...stage(K0) }; Object.assign(K, riverside(K));
  const { g, angel, at, box, crescent, crown, dawn, ell, fade, far, figure, fill, flame, folk, gold, gone, ground, haze, house, ink, jar, king, light, mark, night, palm, path, poly, reeds, ring, rings, river, room, scroll, seg, shape, sky, troop, wave } = K;
  /** 近岸上的石头和灌木，能躲人 */
  const bush = (x, y, k) => { for (const [dx, dy, r] of [[-12, -8, 12], [12, -9, 12], [0, -17, 14]]) { ell(x + dx * k, y + dy * k, r * k, r * 0.86 * k); fill('#1f4048'); ink(LEAF, 0.95, 1.2); g.beginPath(); g.arc(x + dx * k, y + dy * k, r * 0.6 * k, 0.2, 1.9); ink(LEAF, 0.45, 0.8); } };
  const rock = (x, y, k) => { poly([[x - 26 * k, y], [x - 20 * k, y - 20 * k], [x - 2 * k, y - 29 * k], [x + 18 * k, y - 18 * k], [x + 26 * k, y]], '#3a4064', SAND, 1, 1.4); for (let n = 0; n < 4; n++) seg(x + (4 + n * 5) * k, y - (22 - n * 5) * k, x + (n * 5) * k, y - 3, SAND, 0.35, 0.8); };
  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    war({ s, now }) { // 窗前的但以理，天上显出两军对阵
      night(0.12); const k = ramp(s, 0.8, 4); haze(200, 74, 230, 80, 0.8 * k, FOE); fade(k, () => { for (const e of [-1, 1]) { const X = 200 - e * lerp(70, 34, k); troop(X, 62, 11, e > 0 ? CYRUS : FOE, e, now, { rows: 4, gap: 14 }); } for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU + now; seg(200 + Math.cos(t) * 8, 78 + Math.sin(t) * 8, 200 + Math.cos(t) * 17, 78 + Math.sin(t) * 17, '255,240,200', 0.9, 1.5); } });
      far(196, 0.7); ground(206); for (const [x, n] of [[-120, 1], [-50, 2], [20, 3], [72, 4], [328, 5], [384, 6], [450, 7], [520, 8]]) house(x, 212, 46, 30 + RND[n][0] * 16, { n, lit: 0.3 }); house(200, 240, 110, 78, { lit: 0 }); box(172, 174, 44, 32, '#e8b970', GOLD, 1, 2); haze(194, 190, 70, 56, 0.8); gold(194, 194, 1, 6); king(300, 236, 1, 5.5, CYRUS);
    },
    fast({ s, now }) { // 饼、肉、酒、油都摆着没有动；上面二十一轮日子一轮轮过去
      room(now, 0); const k = cl((s - 0.3) / 5.4) * 21; for (let n = 0; n < 21; n++) { const x = 170 + (n % 7) * 30, y = 46 + Math.floor(n / 7) * 31, a = cl(k - n); ring(x, y, 9.5, GOLD, 0.35 + 0.5 * a, 1.1); if (a > 0) { ell(x, y, 8.5 * a, 8.5 * a); fill(`rgba(${GOLD},0.9)`); haze(x, y, 20, 20, 0.5 * a); } }
      box(150, 206, 214, 9, '#5c452c', GOLD, 1, 1.4); for (const x of [162, 344]) box(x, 215, 8, 50, '#5c452c', GOLD, 0.9, 1); for (const [x, y] of [[184, 205], [206, 205], [195, 196]]) { ell(x, y - 4, 14, 5.5); fill('#b98d54'); ink('255,226,170', 1, 1.2); for (const d of [-5, 0, 5]) seg(x + d - 2, y - 6, x + d + 2, y - 3, '96,62,30', 0.9, 1); }
      ell(252, 203, 24, 5); fill('#4b3a2c'); ink(SAND, 1, 1.2); shape([[234, 201], [236, 184, 252, 184], [270, 184, 270, 201]]); g.closePath(); fill('#9a5a48'); ink('255,206,170', 1, 1.3); seg(268, 192, 284, 184, WHITE, 1, 3.4); ell(286, 183, 3.4, 3.4); fill(`rgb(${WHITE})`); jar(310, 206, 42, 1); jar(342, 206, 22, 1); gold(98, 222, 1, 6.5); rings(98, 222, 0.6, GOLD, 2, 15, now); // 他离桌子远远的
    },
    bank({ s, now }) { river(now); const k = ramp(s, 0.2, 4); gold(lerp(70, 196, k), 224, 1, 6.5); for (let n = 0; n < 7; n++) folk(lerp(20, 104, k) + (n % 4) * 14 + RND[n][0] * 8, 226 + Math.floor(n / 4) * 11 + RND[n][1] * 5, 1, 3); for (let q = 0; q < k; q += 0.09) { ell(lerp(70, 196, q), 233, 1.6, 0.9); fill(`rgba(${GOLD},0.6)`); } palm(258, 234, 76, 1); palm(282, 236, 54, 1); },
    one({ s, now, p }) { river(now, 0.1, 0); figure(200, 122, 1.05, now, { cloth: p.cloth, gem: p.gem, face: p.face, bronze: p.bronze, voice: p.voice, a: lerp(0.3, 1, p.cloth) }); for (let n = 0; n < 9; n++) { const w = (8 + n * 3) * (0.7 + 0.3 * Math.sin(now * 1.7 + n * 2)); seg(200 - w, 192 + n * 2.4, 200 + w, 192 + n * 2.4, WHITE, 0.7 * p.cloth * (1 - n / 11), 1.3); } gold(200, 236, 1, 6); for (let n = 0; n < 6; n++) folk(128 - n * 11, 238 + (n % 2) * 7, 0.9, 2.8); },
    flee({ s, now }) { // 只有他看得见；别人往石头和树丛后面躲
      river(now, 0.1, 0); figure(270, 128, 0.8, now, { gem: 0.8, face: 1, bronze: 0.8 }); gold(268, 230, 1, 6.5); const H = [[36, 236, 0], [92, 250, 1], [150, 232, 0], [-60, 240, 1]]; const k = (n) => ramp(s, 0.4 + (n % 4) * 0.25, 3.6 + (n % 4) * 0.35);
      for (let n = 0; n < 12; n++) { const [hx, hy] = H[n % 3], q = k(n), x0 = 236 - (n % 4) * 9, y0 = 226 + (n % 3) * 9, X = hx + (Math.floor(n / 3) - 1.5) * 9, x = lerp(x0, X, q), y = lerp(y0, hy - 13, q) - Math.abs(Math.sin(now * 9 + n)) * 4 * (1 - q); for (let m = 1; m < 5; m++) seg(x + m * 7, y + 2, x + m * 7 + 4, y + 2, LAMP, 0.5 * Math.sin(q * Math.PI), 1); light(x + Math.sin(now * 16 + n) * 0.8, y, 2.8, LAMP, 1 - q * 0.35); }
      H.forEach(([x, y, b], n) => (b ? bush(x, y, 1.15) : rock(x, y, 1.15))); bush(-140, 240, 1.2); rock(-220, 246, 1.2); bush(480, 240, 1.2); rock(560, 246, 1);
    },
    alone({ s, now }) { river(now, 0.08, 0); const k = ramp(s, 0.6, 5); figure(200, 116, 1.12, now, { gem: 0.8, face: 1, bronze: 0.8 }); light(200, 240, lerp(8, 4.4, k), GOLD, lerp(1, 0.6, k)); ring(200, 240, lerp(9, 12, k), GOLD, 0.6, 1.1); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU, q = (now * 0.25 + RND[n][0]) % 1; ell(200 + Math.cos(t) * (8 + q * 30), 240 + Math.sin(t) * (5 + q * 9) + q * 10, 1.5 * (1 - q), 1.5 * (1 - q)); fill(`rgba(${GOLD},${(1 - q) * 0.9})`); } },
    asleep({ s, now, p }) { // 他伏在地上，光贴着地；声音一圈圈从上面过来
      river(now, 0.08, 0); figure(276, 122, 0.8, now, { gem: 0.7, face: 0.7, bronze: 0.7 }); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; g.beginPath(); g.arc(262, 60, 30 + q * 190, Math.PI * 0.55, Math.PI * 0.86); ink(WHITE, 0.85 * Math.sin(Math.PI * q), 1.5); } const y = lerp(214, 240, p.low); haze(140, 240, 70, 18, 0.9); ell(140, y, lerp(6, 26, p.low), lerp(6, 4.2, p.low)); fill('rgba(255,226,158,0.85)'); light(140 + 18 * p.low, y, 5, GOLD, 0.85); for (let n = 0; n < 9; n++) { const x = 92 + n * 12; for (const d of [-2, 0, 2]) seg(x, 249, x + d, 243, LEAF, 0.7, 0.9); } for (let n = 0; n < 3; n++) { const q = (now * 0.16 + n / 3) % 1; ring(150 + q * 14, y - 10 - q * 30, 2 + q * 4, GOLD, 0.7 * Math.sin(q * Math.PI) * p.low, 1.1); }
    },
    touch({ s, now, p }) { river(now, 0.1, 0); angel(290, 128, now, 1, 1.4); const y = lerp(240, 188, p.up), tr = Math.sin(now * 17) * 1.3 * (1.2 - p.up * 0.6), k = ramp(s, 0.3, 2.2); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(280, 126 + n * 2); g.quadraticCurveTo(210, 118 + n * 5, lerp(280, 176, k), lerp(126, y - 6 + n * 2, k)); ink(n % 2 ? GOLD : WHITE, 0.75, 1.3); } haze(172, y, 60, 50, 0.8 * k); if (p.up < 0.6) { ell(172, 243, 22 * (1 - p.up), 4); fill('rgba(231,191,106,0.5)'); } else { haze(172, 246, 34, 8, 0.8 * p.up); for (let n = 0; n < 9; n++) { ell(172 + Math.sin(n * 2.4) * 7, lerp(y + 18, 242, n / 8), 1.5, 1.5); fill(`rgba(${GOLD},${(0.75 - n * 0.06) * p.up})`); } } gold(172 + tr, y, 1, 6.5); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(172, y, 14 + n * 5, (e > 0 ? 0 : Math.PI) - 0.5, (e > 0 ? 0 : Math.PI) + 0.5); ink(GOLD, 0.8 - n * 0.3, 1.1); } },
    first({ s, now }) { // 二十一天排成一排，头一天的话就已经到了上面，使者从那里下来
      night(0.05); haze(200, -30, 260, 90, 1.1); ground(216); for (let n = 0; n < 21; n++) { const x = 40 + n * 16; ring(x, 206, 6.6, GOLD, 1, 1.4); ell(x, 206, 5, 5); fill(`rgba(${GOLD},${n ? 0.4 : 1})`); if (n) seg(x - 10.4, 206, x - 5.6, 206, GOLD, 0.4, 0.9); } const u = ramp(s, 0.4, 2.2), d = ramp(s, 2.6, 6); haze(40, 206, 34, 34, 1.2); gold(40, 206, 1, 6.5); g.beginPath(); for (let q = 0; q <= u; q += 0.04) g.lineTo(40 + q * q * 90, 200 - q * 190); ink('255,240,200', 0.95, 2.2); if (d > 0) { const f = (q) => [130 + q * 222, 12 + q * q * 168]; g.beginPath(); for (let q = 0; q <= d; q += 0.04) g.lineTo(...f(q)); ink(WHITE, 0.6, 1.3); const [x, y] = f(d); angel(x, y - 8, now, 1, 0.95); } light(360, 238, 6, GOLD, 1); },
    block({ s, now, p }) { // 青的一位带着矛墙横在路上；第二道光来了，墙让开一条缝
      night(0.05); far(196, 0.7); ground(206); const h = p.help, k = h > 0.01 ? 1 : ramp(s, 0.3, 2.6); path([[0, 212], [400, 212]]); ink(GOLD, 0.4, 10); gold(372, 208, 1, 5.5); for (let n = 0; n < 21; n++) { const on = h > 0.01 ? 1 : cl((s - 1) / 5 * 21 - n); ell(50 + n * 15, 26, 4.4, 4.4); fill(`rgba(${GOLD},${0.15 + 0.85 * on})`); ink(GOLD, 0.8, 0.9); }
      const X = lerp(-20, 96, k) + Math.sin(now * 2) * 2 * (1 - h) + h * 44; angel(X, 160, now, 1, 1.25); if (h < 0.9) for (let n = 0; n < 6; n++) seg(X + 14, 140 + n * 9, X + 36, 140 + n * 9, WHITE, 0.6 * (1 - h) * k, 1.2);
      at(232 + 26 * h, 0, 0, () => { haze(0, 156, 90, 90, 0.8, CYRUS); light(0, 152, 11, CYRUS, 1); crown(0, 137, 1.2, CYRUS); }); for (let n = 0; n < 9; n++) { const x = 174 + n * 14 + h * (n < 4 ? 30 : 40), tilt = h * 0.5, y = 210; at(x, y, tilt, () => { seg(0, 0, 0, -106, SAND, 1, 2); poly([[-3.4, -104], [0, -120], [3.4, -104]], `rgb(${CYRUS})`, WHITE, 1, 0.8); ell(0, -30, 7, 11); fill('#22385a'); ink(CYRUS, 1, 1.5); ell(0, -30, 2, 3); fill(`rgb(${CYRUS})`); }); }
      if (h > 0.01) { angel(lerp(200, 186, h), lerp(-60, 118, h), now, h, 1.45, MICH); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; seg(192 + Math.cos(t) * 20, 128 + Math.sin(t) * 20, 192 + Math.cos(t) * 34, 128 + Math.sin(t) * 34, MICH, h, 1.6); } }
    },
    later({ s, now }) { // 一条长路伸到天边，一代一代的人走在上面
      night(0.1); far(120, 0.8); g.fillStyle = '#141c3a'; g.fillRect(L, 122, R - L, 500); const P = (q) => [lerp(236, 200, 1 - (1 - q) ** 2), lerp(300, 122, 1 - (1 - q) ** 2)], k = ramp(s, 0.3, 6); const l = [], r = []; for (let q = 0; q <= 1; q += 0.03) { const [x, y] = P(q), w = lerp(84, 1.5, 1 - (1 - q) ** 2); l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); fill('rgba(231,191,106,0.2)'); ink(GOLD, 1, 1.5); for (const e of [-1, 1]) for (let n = 7; n >= 1; n--) { const z = 0.75 ** (7 - n) , y = 122 + 128 * z; if (e < 0 && n > 5) continue; house(lerp(200, 236, z) + e * (84 * z + 34 * z), y, 44 * z, 40 * z, { n, lit: cl(k * 7 - (7 - n)) }); } haze(P(1)[0], 118, 110, 44, 0.9 * k); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 10], q = 0.24 + a * 0.74, [x, y] = P(q), z = 1 - q; light(x + (b - 0.5) * 140 * z * z, y, 0.9 + 2.4 * z, LAMP, cl(k * 1.5 - q)); } gold(98, 244, 1, 6.5); angel(52, 212, now, 1, 1.05); wave(60, 212, -0.4, now, WHITE, 0.9, 3, 60, 0.5); },
    mute({ s, now, p }) { // 他低到地面，不出声；嘴边被碰了，声音才出来
      river(now, 0.08, 0); angel(272, 140, now, 1, 1.35); const y = lerp(182, 241, p.bow), k = p.lips; haze(150, y, 50, 40, 0.6 + 0.6 * k); light(150, y, 6.5, GOLD, lerp(0.6, 1, k)); if (k < 0.5) { for (let n = 0; n < 3; n++) seg(136 + n * 11, y + 11, 142 + n * 11, y + 11, PALE, 0.7, 1.4); } else { ell(150, y + 1, 11, 11); ink('255,240,200', k, 1.6); wave(146, y, Math.PI * 1.15, now, GOLD, k, 5, 96, 0.55); } if (k > 0.01) { for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(262, 140 + n * 3); g.quadraticCurveTo(206, 150 + n * 8, lerp(262, 158, k), lerp(140, y, k)); ink(WHITE, 0.75 * k, 1.3); } light(160, y - 1, 3, WHITE, k); } },
    breath({ s, now }) { // 重重的东西压下来，气息一口比一口小，最后停了
      night(0); ground(222); const k = ramp(s, 0.3, 3.4); haze(200, 90, 210, 90, 0.7 * k, FOE); { const y = lerp(-90, 192, k), B = [[84, -34], [70, -78], [98, -116], [146, -136], [206, -142], [262, -130], [304, -104], [330, -66], [318, -30], [270, -12], [200, -4], [128, -12]]; path(B.map(([u, v]) => [u, y + v])); g.closePath(); fill('#3a3048'); ink(FOE, 0.95, 2); for (const p2 of [[[98, -116], [140, -88], [206, -96], [262, -130]], [[140, -88], [128, -48], [84, -34]], [[206, -96], [236, -56], [318, -30]], [[128, -48], [180, -34], [236, -56]], [[180, -34], [200, -4]]]) { path(p2.map(([u, v]) => [u, y + v])); ink(FOE, 0.5, 1.2); } for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 40]; seg(110 + a * 180, y - 24 - b * 84, 118 + a * 180, y - 30 - b * 84, SAND, 0.3, 0.9); } } light(200, 208, lerp(8, 4.4, k), GOLD, lerp(1, 0.5, k)); for (let n = 0; n < 5; n++) { const a = cl(4.8 - s - n * 0.5); ring(228 + n * 24, 208, 10 - n * 1.8, GOLD, a * 0.5 + 0.5, 1.4); } },
    strong({ s, now, p }) { near(p.say, 160, 176, 1.6, 135, 160); river(now, 0.22, 0); angel(292, 138, now, 1, 1.35); const k = p.on, X = 160, Y = lerp(236, 176, k); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(280, 136 + n * 3); g.quadraticCurveTo(220, 126 + n * 5, X + 10, Y - 4 + n * 2); ink(n % 2 ? GOLD : WHITE, 0.7 * (1 - p.say * 0.7), 1.3); } haze(X, Y, 130 * k + 20, 110 * k + 20, 1.2); haze(X, 246, 50, 11, 0.8 * k); for (let n = 0; n < 12; n++) { ell(X + Math.sin(n * 2.4) * 12, lerp(Y + 46, 242, n / 11), 1.6, 1.6); fill(`rgba(${GOLD},${(0.8 - n * 0.05) * k})`); } /* 站起来：离了地的光，底下只剩一点亮和几粒细点 */ for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU, r = (n % 2 ? 28 : 40) * k; seg(X + Math.cos(t) * 14, Y + Math.sin(t) * 14, X + Math.cos(t) * (14 + r), Y + Math.sin(t) * (14 + r), GOLD, 0.95 * k * (1 - p.say * 0.65), 1.8); } gold(X, Y, 1, lerp(5, 11, k)); if (p.say > 0.01) wave(X + 8, Y, -0.35, now, '255,240,200', p.say, 5, 84, 0.6); },
    back({ s, now }) { // 白光回去对着青的首领；海的那一边，绿的首领起来了
      night(0.12); far(150, 0.5); const k = ramp(s, 0.3, 3), j = ramp(s, 3, 6); g.fillStyle = '#1b3564'; g.fillRect(L, 152, 420 + 118, 200); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x < 122; x += 8) g.lineTo(x, 160 + n * 13 + Math.sin(x * 0.05 + now * 1.2 + n * 2) * 2); ink(LAMP, 0.4, 1); } const c = [[118, 152], [130, 180, 104, 206], [96, 240, 128, 320], [820, 320], [820, 152]]; shape(c); g.closePath(); fill('#1c2242'); shape([[118, 152], [130, 180, 104, 206], [96, 240, 128, 320]]); ink(SAND, 1, 1.6);
      const X = lerp(150, 236, k); angel(X, 176, now, 1, 1.3); light(320, 176, 10, CYRUS, 1); crown(320, 162, 1.1, CYRUS); troop(346, 206, 4, CYRUS, -1, now, { rows: 3, gap: 12 }); if (k > 0.9) for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + now * 1.5, r = 9 + 5 * Math.abs(Math.sin(now * 4 + n)); seg(279 + Math.cos(t) * 5, 176 + Math.sin(t) * 5, 279 + Math.cos(t) * r * 1.6, 176 + Math.sin(t) * r * 1.6, '255,240,200', 0.95, 1.6); }
      haze(40, 140, 100 * j, 80 * j, 0.9 * j, JAVAN); if (j > 0.02) { light(40, lerp(190, 128, j), 10, JAVAN, j); crown(40, lerp(190, 128, j) - 14, 1.1, GOLD, j); } for (const [x, y, z] of [[24, 192, 0.36], [50, 232, 0.44], [-70, 214, 0.45]]) at(x + 8 * j, y + Math.sin(now * 1.3 + x) * 1.5, 0, () => { g.scale(z * j + 0.001, z * j + 0.001); K0.ship({ sail: 1 }); });
    },
    truth({ s, now, p }) { // 摊开的大书卷；两道光一左一右守着
      night(0.03); ground(222); haze(200, 116, 190, 130, 0.9); at(200, 116, 0, () => { g.scale(1.75, 1.75); scroll(0, 0, 1, { n0: 130 }); }); const k = ramp(s, 0.4, 4.5); if (p.two < 0.5) { const y = lerp(56, 172, k); haze(200, y, 74, 14, 1.2, WHITE); seg(152, y, 248, y, '255,250,230', 0.95, 2); } angel(86, 150, now, 1, 1.5); if (p.two > 0.01) { angel(314, lerp(-40, 150, p.two), now, p.two, 1.5, MICH); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 200 + e * 114; seg(x - 16, 204 + n * 5, x + 16, 204 + n * 5, e > 0 ? MICH : WHITE, 0.8 * p.two * (1 - n * 0.28), 1.5); } } gold(200, 246, 1, 6);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
