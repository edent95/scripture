// 《道德经》第 53 章的画面：提着一点小光走在大路上的人，路边岔出去的斜路；平平稳稳的牛车，挤着去爬小路的人；扫得发亮的朝堂，长满野草的田，见了底的粮仓；一件绣花的衣服，一把出鞘的剑，吃不完倒掉的肉，堆到门外的财宝；一家一家的粮食都往宫里走；最后又回到那条大路。没有情节，只画经文说的关系。
// 和第 1 到 29、48 到 52 章同一套说法：道 = 发着金光的大路（第 18、25 章）；说话的「我」= 金光点（第 16、20、25 章），别人 = 蓝白光点；王 = 紫光（第 17 章）；抢来的、争来的 = 红；玉画成玉璧，金子画成圆饼（第 9 章）。
// 这一章自己的说法：斜路、小路 = 橙色的窄路，通向荆棘和乱石。布景的零件在第 48 章的 props(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, GRAIN, HOT, JADE, KING, LEAF, RED, STRAW, WARM, props } from './tao-te-ching-48.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '稍微有一点知识', set: 'way', dur: 7, p: { n: 0 } },
  { at: '唯一怕的就是走上斜路', set: 'way', dur: 8, p: { n: 1 } },
  { at: '大道很平坦', set: 'flat', dur: 7.5, p: {} },
  { at: '人们却喜欢走小路', set: 'by', dur: 8, p: {} },
  { at: '朝廷十分整洁', set: 'court', dur: 7.5, p: {} },
  { at: '田地十分荒芜', set: 'field', dur: 7.5, p: {} },
  { at: '粮仓十分空虚', set: 'barn', dur: 7.5, p: {} },
  { at: '穿着华丽的衣服', set: 'robe', dur: 7, p: {} },
  { at: '佩着锋利的剑', set: 'sword', dur: 6.5, p: {} },
  { at: '吃喝到厌腻', set: 'feast', dur: 7.5, p: {} },
  { at: '钱财货物多得用不完', set: 'store', dur: 7.5, p: {} },
  { at: '这叫作强盗头子', set: 'rob', dur: 8.5, p: {} },
  { at: '这不合乎道啊', set: 'way', dur: 8, p: { n: 2 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { n: 0 }]));

const THORN = (() => { const q = seeded(5301); return Array.from({ length: 120 }, () => [q(), q(), q() * TAU, 0.6 + q() * 0.8]); })();
const WEEDS = (() => { const q = seeded(5311); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 34 + q() * 46, (q() - 0.5) * 30, q() * 0.5, Math.floor(q() * 3)]).sort((a, b) => a[1] - b[1]); })();
const GRAINS = (() => { const q = seeded(5321); return Array.from({ length: 260 }, () => [(q() - 0.5) * 2, q(), q() * 3]); })();
const WALKERS = (() => { const q = seeded(5331); return Array.from({ length: 22 }, (_, n) => [n % 2 ? 1 : -1, n * 0.2 + q() * 0.2, q()]); })();
// 库房里的东西：[种类, x, y]，从下往上堆
const GOODS = (() => { const out = []; [['silk', 6, 260], ['gold', 9, 241], ['jade', 7, 228], ['coin', 9, 202], ['silk', 6, 185], ['gold', 8, 166], ['silk', 5, 153], ['jade', 5, 134]].forEach(([k, c, y]) => { for (let n = 0; n < c; n++) out.push([k, 200 + (n - (c - 1) / 2) * (k === 'silk' ? 38 : k === 'jade' ? 34 : 25), y]); }); return out; })();
const HOUSES = [[42, 196, 0.72], [92, 222, 0.86], [40, 256, 1], [358, 196, 0.72], [308, 222, 0.86], [360, 256, 1], [-60, 212, 0.95], [-160, 240, 1.1], [-280, 212, 1], [460, 212, 0.95], [560, 240, 1.1], [690, 212, 1]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky, spokes } = K;
  const { thatch } = taoFolk(K);
  const { bowl, daylight, ding, gaze, ground, haze, house, man, millet, ox, sack, sage, shadow, shape, sides, steam, tree, tufts } = props(K);
  /** 荆棘丛：弯弯的枝，上面一根根刺 */
  const thorns = (x, y, w, h, n, a = 1, c = '196,120,104') => { for (let m = 0; m < n; m++) { const [u, v, t, z] = THORN[m % THORN.length], px = x + (u - 0.5) * w, py = y + (v - 0.5) * h, l = 26 * z, q = (k) => [px + Math.cos(t) * l * (k - 0.5) * 1.6, py - Math.sin(k * Math.PI) * l * 0.8]; g.beginPath(); for (let k = 0; k <= 1.01; k += 0.1) g.lineTo(...q(k)); ink(c, a, 1.6); for (let k = 0.15; k < 1; k += 0.18) { const [ax, ay] = q(k); seg(ax, ay, ax + (m % 2 ? 4 : -4), ay - 5, c, a, 1.2); } } };
  /** 宫殿的正殿：夯土台基、台阶、柱子、直坡的大屋顶。底中点在原点，宽约 260 */
  const hall = (x, y, z, { lit = 1, tone = '#6a3038' } = {}) => at(x, y, 0, () => { g.scale(z, z); shape([[-136, 0], [-130, -30], [130, -30], [136, 0]], '#3a3350', '226,196,190', 1, 1.6); for (let n = 1; n < 4; n++) seg(-135 + n * 1.4, -n * 7.5, 135 - n * 1.4, -n * 7.5, CLAY, 0.3, 0.8); shape([[-34, 0], [-28, -30], [28, -30], [34, 0]], '#4d4468', '240,214,206', 1, 1.4); for (let n = 1; n < 5; n++) seg(-34 + n * 1.2, -n * 6, 34 - n * 1.2, -n * 6, '240,214,206', 0.7, 1); g.beginPath(); g.rect(-112, -92, 224, 62); fill('#1c1830'); g.fillStyle = `rgba(255,204,130,${0.34 * lit})`; g.fillRect(-112, -92, 224, 62); for (let n = 0; n < 8; n++) { const px = -108 + n * 30.8; g.beginPath(); g.rect(px - 4, -92, 8, 62); fill(tone); ink('240,150,120', 1, 1.2); } thatch(-146, 146, -100, 100, -90, -136); seg(-104, -137, 104, -137, GOLD, 1, 3.4); });

  return {
    // 一条宽宽的大路。0：他手里只有一点小光，走上来；1：左边岔出一条斜路，他看了看，还是走大路；2：天要亮了，宫殿缩在斜路的尽头，他还走在大路上
    way({ s, now, B, half }) {
      const n = B.p.n, H = 150, w = (y) => lerp(12, 150, (y - H) / 150), lit = n === 0 ? lerp(0.15, 0.4, ramp(s, 1, 6)) : n === 1 ? 0.45 : lerp(0.45, 1, ramp(s, 1, 7)); sky(); if (n === 2) { daylight(0.35 * ramp(s, 1, 7)); haze(200, H, 210, ramp(s, 1, 7) * 0.9, GOLD, 1.4); } hills(H, L, R, 1); ground(H, 0.8, '#12213a'); tufts(H + 14, 290, half, 0.45); for (const [x, y, z] of [[322, 196, 0.86], [282, 172, 0.5], [386, 222, 1.1], [500, 214, 1.2], [650, 220, 1.3]]) tree(x, y, z, now);
      // 斜路：从大路左边岔出去，弯进荆棘里
      const fork = (u) => [lerp(142, 20, u) - Math.sin(u * 3) * 10, 232 - 46 * u + Math.sin(u * 7) * 9]; const a = [], b = []; for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = fork(u), q = lerp(12, 3.4, u); a.push([x, y - q]); b.unshift([x, y + q]); } if (n) { path([...a, ...b]); g.closePath(); fill('#4a3340'); path(a); ink(HOT, 0.95, 1.4); path(b); ink(HOT, 0.95, 1.4); }
      path([[200 - w(H), H], [200 + w(H), H], [200 + w(320), 320], [200 - w(320), 320]]); g.closePath(); fill('#33345a'); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, `rgba(255,214,140,${0.75 * lit})`); q.addColorStop(1, `rgba(231,191,106,${0.28 * lit})`); g.fillStyle = q; g.fill(); } for (const e of [-1, 1]) seg(200 + e * w(H), H, 200 + e * w(320), 320, GOLD, 0.5 + 0.5 * lit, 1.8); for (let m = 0; m < 26; m++) { const v = ((m * 0.618) % 1) ** 1.4, y = H + 10 + v * 140, x = 200 + (((m * 0.377) % 1) - 0.5) * 1.7 * w(y); ell(x, y, 1.6 + v * 3, 0.7 + v); ink(PALE, 0.35, 0.8); }
      if (n === 1) { haze(8, 184, 76, 0.8, RED); thorns(18, 192, 110, 40, 22); thorns(-110, 196, 180, 50, 26, 0.8); } if (n === 2) { const k = ramp(s, 0.2, 2); g.globalAlpha = k; haze(40, 170, 90, 0.7, RED); hall(44, 186, 0.36, { lit: 0.6 }); light(44, 164, 4.4, RED, k); thorns(44, 204, 120, 18, 14, 0.9); g.globalAlpha = 1; }
      const y = n === 0 ? lerp(292, 256, ramp(s, 0.2, 6)) : n === 1 ? lerp(256, 206, ramp(s, 4.6, 7.8)) : lerp(236, 174, ramp(s, 0.8, 7.6)), r = lerp(4.6, 9.5, (y - H) / 130), look = n === 1 ? ramp(s, 0.8, 2) * (1 - ramp(s, 3.8, 4.8)) : 0; if (n === 1) { gaze(200, y, Math.PI + 0.3, 150, look, GOLD, 0.2); if (look > 0.05) for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU; seg(200 + Math.cos(t) * (15 + Math.sin(now * 9 + m) * 1.5), y + Math.sin(t) * 15, 200 + Math.cos(t) * 20, y + Math.sin(t) * 20, HOT, look, 1.6); } } gaze(200, y, -Math.PI / 2, n === 0 ? 34 : 54, (1 - look) * 0.8, GOLD, 0.36); sage(200, y, r, now);
    },
    // 大路又宽又平：牛车慢慢走过去，车上一碗水，一滴也没有洒
    flat({ s, now, half }) {
      const x = lerp(20, 232, ramp(s, 0, 7.2)), H = 176; sky(); hills(H, L, R, 0.9); ground(H); sides(186, 1.1); g.fillStyle = '#4a4458'; g.fillRect(L, 206, R - L, 64); haze(200, 238, 260, 0.4, GOLD, 1.6); for (const y of [206, 270]) seg(L, y, R, y, GOLD, 0.95, 1.8); tufts(276, 292, half, 0.4);
      shadow(x, 254, 124, 7); ox(x + 84, 252, 1.08, x * 0.16); seg(x + 2, 214, x + 116, 208, CLAY, 1, 3.6); seg(x + 114, 196, x + 119, 220, CLAY, 1, 3); shape([[x - 78, 216], [x + 16, 216], [x + 16, 224], [x - 78, 224]], '#75594a', CLAY, 1, 1.6); spokes(x - 30, 230, 24, x / 24, CLAY, 1);
      at(x - 30, 216, 0, () => { g.beginPath(); g.moveTo(-30, -26); g.quadraticCurveTo(-25, 0, -11, 0); g.lineTo(11, 0); g.quadraticCurveTo(25, 0, 30, -26); g.closePath(); fill('#8a5a44'); ink(WARM, 1, 1.8); for (let q = 0; q < 6; q++) path([[-20 + q * 7, -13], [-16.5 + q * 7, -18], [-13 + q * 7, -13]]), ink(WARM, 0.8, 1.2); ell(0, -26, 30, 7); fill('#4f8ad0'); ink(WARM, 1, 2); ell(Math.sin(now) * 3 - 5, -26, 11, 2); ink('240,247,255', 0.8, 1); }); sage(x + 28, 204, 7.5, now);
    },
    // 中间的大路空着；大家挤到两边的小路上，爬乱石，钻荆棘
    by({ s, now, half }) {
      const H = 128, w = (y) => lerp(10, 66, (y - H) / 170); sky(); hills(H, L, R, 1); ground(H, 0.8, '#12213a'); path([[200 - w(H), H], [200 + w(H), H], [200 + w(320), 320], [200 - w(320), 320]]); g.closePath(); fill('#3b3a5c'); { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, 'rgba(255,214,140,0.6)'); q.addColorStop(1, 'rgba(231,191,106,0.25)'); g.fillStyle = q; g.fill(); } for (const e of [-1, 1]) seg(200 + e * w(H), H, 200 + e * w(320), 320, GOLD, 0.95, 1.8);
      const lane = (e, u) => [200 + e * (62 + u * 92 + Math.sin(u * 11) * 20 * (1 - u * 0.5)), 272 - u * 130]; for (const e of [-1, 1]) { for (let m = 0; m < 7; m++) { const x = 200 + e * (128 + (m % 3) * 34 - m * 3), y = 268 - m * 20, z = 23 - m * 1.7; shape([[x - z * 0.9, y + 2], [x - z * 1.1, y - z * 0.4], [x - z * 0.5, y - z * 0.95], [x + z * 0.3, y - z * 0.8], [x + z * 1.05, y - z * 0.35], [x + z * 0.8, y + 4]], '#4a5272', LAMP, 0.9, 1.3); path([[x - z * 0.5, y - z * 0.95], [x - z * 0.1, y - z * 0.45], [x + z * 1.05, y - z * 0.35]]); ink(PALE, 0.7, 1); seg(x - z * 0.1, y - z * 0.45, x - z * 0.2, y + 2, PALE, 0.7, 1); } thorns(200 + e * 140, 232, 96, 70, 13); thorns(200 + e * 172, 176, 90, 40, 10, 0.9); thorns(200 + e * 330, 220, 200, 90, 22, 0.7); const p = []; for (let u = 0; u <= 1.001; u += 0.03) p.push(lane(e, u)); path(p); ink('74,51,64', 1, 9); path(p); ink(HOT, 0.8, 1.2); }
      for (const [e, d, o] of WALKERS) { const k = cl((s - d + 0.6) / 5.4), join = Math.min(1, k * 5), u = cl((k - 0.2) / 0.8) * (0.35 + 0.65 * (1 - d / 5)), [lx, ly] = lane(e, u), jit = u > 0 ? Math.sin(now * 5 + o * 9) * 2 * (1 - ramp(s, 6, 8) * 0.5) : 0; if (k > 0) man(lerp(200 + e * 14 * o, lx + jit, join), lerp(296, ly + Math.abs(jit), join), 5.4); }
    },
    // 朝堂上，几个人拿着扫帚从左扫到右，扫过的地方闪闪发亮
    court({ s, now, half }) {
      const k = ramp(s, 0.2, 6.4), sx = lerp(20, 350, k); sky(); hills(196, L, R, 0.8); ground(196); for (const x of [-190, 590]) hall(x, 214, 0.8, { lit: 0.8 }); hall(200, 226, 1.12, { lit: 0.5 + 0.5 * k }); haze(200, 160, 170, 0.3 * k, GOLD, 1.3);
      g.fillStyle = '#2f3358'; g.fillRect(L, 226, R - L, 200); seg(L, 226, R, 226, LAMP, 0.9, 1.4); for (let r = 1; r < 5; r++) seg(L, 226 + r * r * 4, R, 226 + r * r * 4, PALE, 0.35, 0.9); for (let n = -16; n < 17; n++) seg(200 + n * 34, 226, 200 + n * 62, 300, PALE, 0.35, 0.9);
      g.save(); g.beginPath(); g.rect(L, 226, sx - L, 80); g.clip(); g.fillStyle = 'rgba(206,222,255,0.16)'; g.fillRect(L, 226, R - L, 80); for (let n = 0; n < 30; n++) { const x = L + ((n * 97) % (R - L)), y = 236 + ((n * 41) % 50), q = (4 + (n % 3) * 3) * (0.6 + 0.4 * Math.sin(now * 2 + n)); seg(x - q, y, x + q, y, '240,247,255', 0.95, 1.3); seg(x, y - q, x, y + q, '240,247,255', 0.95, 1.3); } g.restore();
      for (let n = 0; n < 46; n++) { const x = sx + 34 + n * 11, y = 238 + ((n * 29) % 46); if (x < 200 + half + 10 && x < 820) { ell(x, y, 2.6, 1.6); fill(`rgba(${CLAY},${0.85 * (1 - ramp(s, 6, 7))})`); } } for (let n = 0; n < 3; n++) { const x = sx - 6 - n * 46, y = 252 + n * 14, t = Math.sin(now * 7 + n) * 0.35; man(x - 16, y - 20, 6.4); at(x - 14, y - 26, t, () => { seg(-4, -14, 14, 24, CLAY, 1, 3.2); shape([[10, 22], [18, 19], [38, 42], [8, 46]], '#a8874a', STRAW, 1, 1.4); for (const d of [0.2, 0.4, 0.6, 0.8]) seg(lerp(10, 18, d), 21, lerp(8, 38, d), 44, '92,70,36', 1, 1.2); seg(11, 27, 22, 25, RED, 1, 2); }); }
    },
    // 田里的谷子歪下去，野草长得比人还高，犁倒在草里
    field({ s, now, half }) {
      const H = 178, k = ramp(s, 0.4, 6.6); sky(); hills(H, L, R, 0.9); ground(H, 0.8, '#231f2e'); for (const [x, z] of [[48, 0.8], [352, 0.76], [-120, 1], [520, 1]]) house(x, 190, z, 0.6 * (1 - k)); for (let r = 0; r < 5; r++) seg(L, 200 + r * 20, R, 200 + r * 20, CLAY, 0.4 * (1 - k * 0.6), 1.2);
      const plough = () => at(224, 262, 0.12, () => { seg(-54, -6, 34, -10, '196,150,120', 1, 5); seg(34, -10, 66, -40, '196,150,120', 1, 5); seg(6, -9, 18, 12, '196,150,120', 1, 5); shape([[4, 8], [30, 8], [38, 20], [10, 18]], '#6f8f94', '214,240,236', 1, 1.5); });
      let drawn = false; for (const [x, v, h, lean, d, kind] of WEEDS) { const y = lerp(196, 290, v); if (!drawn && y > 250) { plough(); drawn = true; } if (Math.abs(x - 200) > half + 30) continue; const o = ramp(k, d, d + 0.5) * lerp(0.7, 1.15, v); if (kind === 0 && k < 0.98) { g.globalAlpha = 1 - 0.7 * k; millet(x, y, 30 * lerp(0.7, 1.1, v) * (1 - 0.45 * k), 0.9, now, 20 * k); g.globalAlpha = 1; } if (o <= 0) continue; const H1 = h * o, w = Math.sin(now * 0.9 + x) * 3; for (const e of [-0.5, 0, 0.45]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 8, y - H1 * 0.7, x + e * H1 * 0.8 + lean * o * 0.5 + w, y - H1 * (1 - Math.abs(e) * 0.4)); ink(kind === 1 ? '150,140,120' : '118,160,130', 0.95, 1.5); } if (kind === 1) for (let q = 0; q < 6; q++) { const t = Math.PI + (q / 5) * Math.PI; seg(x + lean * o * 0.5 + w, y - H1, x + lean * o * 0.5 + w + Math.cos(t) * 6 * o, y - H1 + Math.sin(t) * 6 * o, '206,196,176', 0.9, 1.2); } }
    },
    // 剖开的圆粮仓：粮食一直往下落，落到底，只剩几粒
    barn({ s, now, half }) {
      const H = 246, k = ramp(s, 0.3, 5.8), top = lerp(136, 238, k); sky(); hills(200, L, R, 0.9); ground(200); tufts(252, 290, half, 0.35); sides(208, 1.1); shadow(200, 262, 108, 9); for (const x of [132, 176, 224, 268]) { g.beginPath(); g.rect(x - 5, H, 10, 14); fill('#4b3831'); ink(CLAY, 1, 1.3); }
      const body = () => { g.beginPath(); g.moveTo(112, 118); g.lineTo(288, 118); g.quadraticCurveTo(296, 180, 284, H); g.lineTo(116, H); g.quadraticCurveTo(104, 180, 112, 118); g.closePath(); }; body(); fill('#120f1c'); g.save(); body(); g.clip(); g.beginPath(); g.moveTo(96, 260); g.lineTo(96, top + 6); g.quadraticCurveTo(200, top - 20 * (1 - k), 304, top + 6); g.lineTo(304, 260); g.closePath(); g.globalAlpha = 1 - ramp(s, 5.2, 6.2); fill('#9c7c3e'); for (const [u, v, t] of GRAINS) { const y = lerp(top + 4, H, v); if (y < H - 1) { ell(200 + u * 92, y, 3, 1.8, t); fill(`rgba(${v > 0.5 ? GRAIN : WARM},0.9)`); } } g.globalAlpha = 1; for (let n = 0; n < 6; n++) { ell(150 + n * 21 + (n % 2) * 7, H - 4 - (n % 3), 3, 1.8, n); fill(`rgba(${GRAIN},${ramp(s, 5, 6)})`); } g.restore(); body(); ink(CLAY, 1, 7); body(); ink('75,56,49', 1, 4.4);
      for (const y of [150, 184, 218]) for (const [a, b] of [[104, 116], [284, 296]]) seg(a, y, b, y, STRAW, 1, 2.6); shape([[84, 122], [200, 56], [316, 122]], '#5b482f', STRAW, 1, 2); for (let n = -9; n <= 9; n++) seg(200 + n * 1.5, 60, 200 + n * 12, 121, STRAW, 0.6, 1);
      // 底下的小口，粮食往外漏，被一袋一袋背走
      for (let n = 0; n < 4; n++) { const q = cl((s - 0.4 - n * 1.3) / 2.4); if (q > 0 && q < 1) { const x = lerp(276, 470, q); sack(x, 258 - Math.abs(Math.sin(q * 14)) * 3, 1.3); man(x + 20, 246, 5.6); } } const m = ramp(s, 6, 7); man(82, 244, 6, 0.45 + 0.35 * (1 - m)); gaze(82, 236, 0.08, 74, 0.6 * m);
    },
    // 衣架上一件宽袖的长衣，花纹一片一片亮起来
    robe({ s, now, half }) {
      const H = 230, k = ramp(s, 0.4, 5.6); sky(); hills(H - 24, L, R, 0.8); ground(H - 24); tufts(H + 14, 290, half, 0.3); haze(200, 140, 170, 0.25 + 0.4 * k, KING, 1.2); shadow(200, 262, 120, 8); for (const x of [56, 344]) { seg(x, 260, x, 62, CLAY, 1, 5); seg(x - 16, 260, x + 16, 260, CLAY, 1, 5); } seg(38, 68, 362, 68, CLAY, 1, 5.4); for (const e of [-1, 1]) ell(200 + e * 162, 68, 6, 6), fill(`rgb(${GOLD})`);
      const sway = Math.sin(now * 0.9) * 2, cloth = () => { g.beginPath(); g.moveTo(176, 72); g.lineTo(72, 74); g.quadraticCurveTo(64, 120, 76 + sway, 166); g.quadraticCurveTo(108, 172, 132, 158); g.lineTo(146, 126); g.quadraticCurveTo(142, 190, 118 + sway, 250); g.quadraticCurveTo(200, 262, 282 + sway, 250); g.quadraticCurveTo(258, 190, 254, 126); g.lineTo(268, 158); g.quadraticCurveTo(292, 172, 324 + sway, 166); g.quadraticCurveTo(336, 120, 328, 74); g.lineTo(224, 72); g.lineTo(200, 92); g.closePath(); }; cloth(); fill('#5c2447'); g.save(); cloth(); g.clip();
      // 菱形纹和卷云纹（战国的绣花常见）
      for (let r = 0; r < 9; r++) for (let n = 0; n < 13; n++) { const x = 70 + n * 22 + (r % 2) * 11, y = 88 + r * 21, o = ramp(k, ((n * 5 + r * 3) % 11) * 0.06, 0.3 + ((n * 5 + r * 3) % 11) * 0.06); if (o <= 0) continue; if ((n + r) % 3) { path([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]]); g.closePath(); ink((n + r) % 3 === 1 ? GOLD : JADE, o, 1.5); ell(x, y, 2, 2); fill(`rgba(${WARM},${o})`); } else { g.beginPath(); for (let t = 0; t < 7; t += 0.35) g.lineTo(x + Math.cos(t) * (8 - t), y + Math.sin(t) * (8 - t)); ink('246,150,130', o, 1.6); } }  for (const w of [[16, 1]]) for (const f of [() => { g.moveTo(72, 74); g.quadraticCurveTo(64, 120, 76 + sway, 166); }, () => { g.moveTo(328, 74); g.quadraticCurveTo(336, 120, 324 + sway, 166); }, () => { g.moveTo(118 + sway, 250); g.quadraticCurveTo(200, 262, 282 + sway, 250); }, () => { g.moveTo(232, 142); g.quadraticCurveTo(250, 196, 160 + sway, 254); }]) { g.beginPath(); f(); if (w[1]) { ink(GOLD, 1, w[0] + 3); g.beginPath(); f(); ink('42,26,60', 1, w[0]); } } g.restore(); cloth(); ink(WARM, 1, 2);
      for (const p of [[[176, 72], [200, 104], [232, 142]], [[224, 72], [200, 104]]]) { path(p); ink(GOLD, 1, 7); path(p); ink('92,36,71', 1, 3); } g.beginPath(); g.moveTo(141, 144); g.quadraticCurveTo(200, 154, 257, 144); ink(GOLD, 1, 9); g.beginPath(); g.moveTo(141, 144); g.quadraticCurveTo(200, 154, 257, 144); ink('120,40,60', 1, 5); at(200, 150, 0, () => { seg(0, 0, -5 + sway, 52, RED, 1, 2.4); ell(-2, 22, 8, 8); fill('#24504e'); ink(JADE, 1, 1.6); ell(-2, 22, 2.6, 2.6); fill('#5c2447'); }); const u = (now * 0.2) % 1; haze(80 + u * 240, 110 + u * 90, 34, 0.4 * k * Math.sin(Math.PI * u)); haze(24, 206, 40, 0.6, KING); K.light(24, 206, 8, KING, 1);
    },
    // 一把剑从剑鞘里慢慢抽出来，刃上一道冷光
    sword({ s, now, half }) {
      const k = ramp(s, 0.5, 4.4), d = 176 * k; sky(0.6); hills(238, L, R, 0.8); ground(238); tufts(252, 290, half, 0.3); haze(200, 140, 210, 0.2 + 0.2 * k, RED, 1.2);
      at(200, 142, -0.36, () => { const pull = d * 0.72; at(-pull + 36, 0, 0, () => { shape([[-62, -10], [96, -8.5], [122, 0], [96, 8.5], [-62, 10]], '#7f9fa6', '224,246,244', 1, 1.8); seg(-62, 0, 118, 0, '224,246,244', 0.95, 1.4); for (let n = 0; n < 13; n++) { const x = -54 + n * 12; path([[x, 0], [x + 6, -6], [x + 12, 0], [x + 6, 6]]); g.closePath(); ink('70,96,104', 0.8, 0.9); } const u = (now * 0.4) % 1.6; if (u < 1) { const x = lerp(-60, 116, u); haze(x, 0, 34, 0.8 * k * Math.sin(Math.PI * u), LAMP); seg(x - 12, -8, x + 6, 8, '255,255,255', k * Math.sin(Math.PI * u), 2.6); }
        shape([[-70, -17], [-60, -14], [-60, 14], [-70, 17]], '#8a6a3c', GOLD, 1, 1.8); g.beginPath(); g.rect(-116, -6.5, 46, 13); fill('#4b3831'); ink(CLAY, 1, 1.6); for (const x of [-101, -86]) { g.beginPath(); g.rect(x - 2.5, -10, 5, 20); fill('#8a6a3c'); ink(GOLD, 1, 1.5); } ell(-119, 0, 5, 13); fill('#8a6a3c'); ink(GOLD, 1, 1.8); K.light(-94, -22, 6.5, KING, 1); });
        // 剑鞘盖在剑刃上面
        g.beginPath(); g.moveTo(-14, -15); g.lineTo(166, -13); g.quadraticCurveTo(178, 0, 166, 13); g.lineTo(-14, 15); g.closePath(); fill('#3a1f2c'); ink(CLAY, 1, 2); for (const x of [2, 60, 118]) { g.beginPath(); g.rect(x, -15, 11, 30); fill('#8a6a3c'); ink(GOLD, 1, 1.3); } for (const x of [36, 94, 146]) { g.beginPath(); for (let t = 0; t < 7; t += 0.35) g.lineTo(x + Math.cos(t) * (8 - t), Math.sin(t) * (8 - t)); ink(GOLD, 0.9, 1.3); } });
      const far = ramp(s, 2.6, 6); for (let n = 0; n < 9; n++) man(lerp(130 + n * 18, n < 5 ? 40 + n * 16 : 300 + (n - 5) * 26, far), 262 + (n % 3) * 7, 5, 0.9);
    },
    // 墙里面一桌子肉，吃不下的倒在地上；墙外面的人家，碗是空的
    feast({ s, now, half }) {
      const k = ramp(s, 0.4, 6.4), H = 196; sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 16, 290, half, 0.3); g.fillStyle = '#2a2436'; g.fillRect(L, 92, 252 - L, 144); g.fillStyle = 'rgba(255,190,110,0.12)'; g.fillRect(L, 92, 252 - L, 144); for (const x of [-300, -180, -60, 30, 218]) { g.beginPath(); g.rect(x - 5, 92, 10, 144); fill('#6a3038'); ink(CLAY, 1, 1.2); } g.fillStyle = '#33304e'; g.fillRect(L, 236, 252 - L, 200); seg(L, 236, 252, 236, CLAY, 1, 1.4); thatch(L, 262, L, 226, 92, 46); haze(130, 180, 190, 0.4, HOT);
      shadow(124, 250, 124, 8); for (const x of [22, 226]) seg(x, 222, x, 250, CLAY, 1, 5); g.beginPath(); g.rect(8, 212, 232, 10); fill('#75594a'); ink(CLAY, 1, 1.6); [[42, 0.96], [124, 1.2], [206, 0.96]].forEach(([x, z], n) => { ding(x, 212, z); steam(x, 212 - 68 * z, 26, now + n, 0.5); }); for (const [x, y] of [[82, 212], [166, 212]]) bowl(x, y, 1.6, 1, 1); K.light(124, 102, 10 + 2 * k, KING, 1);
      for (let n = 0; n < 22; n++) { const d = (n / 22) * 4.6, f = cl((s - 0.4 - d) / 0.8); if (f <= 0) continue; const e = n % 2 ? 1 : -1, tx = 124 + e * (18 + (n % 7) * 15), ty = 276 - Math.floor(n / 9) * 7 + (n % 3) * 3, x = lerp(124 + e * 30, tx, f), y = lerp(160, ty, f * f) - Math.sin(Math.PI * f) * 30; ell(x, y, 7, 4.6, n); fill(n % 2 ? '#c98a5c' : '#e0a878'); ink('120,70,50', 0.9, 1); }
      // 土墙
      g.beginPath(); g.rect(252, 92, 18, 206); fill('#4a3b3a'); ink(CLAY, 1, 1.8); for (let y = 104; y < 296; y += 13) seg(253, y, 269, y, CLAY, 0.45, 0.9); seg(246, 91, 276, 91, PALE, 1, 4);
      house(334, 222, 1.05, 0.12); for (const [x, y] of [[300, 262], [336, 270], [374, 262]]) { man(x, y - 14, 5.4, lerp(0.85, 0.5, k)); at(x, y + 9, 0, () => { g.beginPath(); g.moveTo(-13, -9); g.quadraticCurveTo(-10, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(10, 0, 13, -9); g.closePath(); fill('#6b4a3c'); ink(CLAY, 1, 1.5); ell(0, -9, 13, 3.2); fill('#1a1216'); ink(CLAY, 1, 1.4); }); } for (const x of [500, 640, 770]) house(x, 226, 1.1, 0.1);
    },
    // 库房里的丝绸、金饼、玉璧、铜钱，堆到屋顶，又滚到门外
    store({ s, now, half }) {
      sky(); hills(196, L, R, 0.9); ground(196); tufts(262, 290, half, 0.3); sides(204, 1.1); shadow(200, 268, 140, 9); haze(200, 180, 190, 0.2 + 0.5 * ramp(s, 1, 6), GOLD, 1.1); g.beginPath(); g.rect(74, 98, 252, 164); fill('#1b1a30'); thatch(46, 354, 92, 308, 100, 46);
      const one = (kind, x, y, r = 0) => at(x, y, r, () => { if (kind === 'silk') { g.beginPath(); g.roundRect(-18, -19, 36, 19, 8); fill(['#7a4258', '#3f5a86', '#4f7a5c'][Math.abs(Math.round(x)) % 3]); ink(LAMP, 1, 1.3); g.beginPath(); for (let t = 0; t < 9; t += 0.4) g.lineTo(9 + Math.cos(t) * (7 - t * 0.7), -9.5 + Math.sin(t) * (7 - t * 0.7)); ink(LAMP, 0.9, 1); } else if (kind === 'gold') { ell(0, -7.5, 7.5, 7.5); fill('#d3a340'); ink(WARM, 1, 1.3); for (const [u, v] of [[-2.4, -9.6], [2.6, -8.8], [-0.4, -5]]) { ell(u, v, 1.5, 1.1); fill('rgba(140,96,36,0.8)'); } } else if (kind === 'jade') { ell(0, -13, 13, 13); fill('#24504e'); ink(JADE, 1, 1.5); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; ell(Math.cos(t) * 8.6, -13 + Math.sin(t) * 8.6, 1, 1); fill(`rgb(${JADE})`); } ell(0, -13, 4.4, 4.4); fill('#1b1a30'); ink(JADE, 1, 1.1); } else { shape([[-3, -17], [3, -17], [3, -12], [8, -10], [9, 0], [3, -3], [-3, -3], [-9, 0], [-8, -10], [-3, -12]], '#5e7a68', '196,226,206', 1, 1.3); } });
      GOODS.forEach(([kind, x, y], n) => { const f = ramp(s, 0.1 + n * 0.085, 0.7 + n * 0.085); if (f > 0) one(kind, x, lerp(y - 60, y, f * f)); }); for (const x of [74, 326]) { g.beginPath(); g.rect(x - 6, 98, 12, 166); fill('#4b3831'); ink(CLAY, 1, 1.6); } g.beginPath(); g.rect(60, 261, 280, 7); fill('#2a3760'); ink(PALE, 0.9, 1.2);
      for (let n = 0; n < 12; n++) { const f = ramp(s, 4 + n * 0.24, 5.2 + n * 0.24); if (f <= 0) continue; const e = n % 2 ? 1 : -1, x = 200 + e * lerp(110, 150 + (n >> 1) * 13, f); one(['gold', 'coin', 'jade'][n % 3], x, lerp(230, 280 + (n % 3) * 4, f * f), e * f * (n % 3 === 1 ? 1.2 : 0.2)); } K.light(200, 82, 7, KING, 1);
    },
    // 家家的粮食一袋一袋往宫里走，家家的灯灭了；高台上的紫光变成红的
    rob({ s, now, half }) {
      const H = 160, k = ramp(s, 1, 7.4); sky(lerp(1, 0.6, k)); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 290, half, 0.3); haze(200, 120, 180, 0.25 + 0.55 * k, k > 0.5 ? RED : KING, 1.2); hall(200, 190, 0.86, { lit: 0.4 + 0.6 * k });
      for (const [x, y, z] of HOUSES) { const e = x < 200 ? 1 : -1, p = Array.from({ length: 13 }, (_, q) => { const u = q / 12; return [lerp(x + e * 24 * z, 200 - e * 12, u), lerp(y + 2, 214, u) + Math.sin(u * Math.PI) * 14]; }); path(p); ink('74,64,96', 1, 8); path(p); ink(RED, 0.55, 1); } for (const [n, [x, y, z]] of HOUSES.entries()) house(x, y, z, 1 - ramp(s, 2.4 + (n % 6) * 0.7, 3.4 + (n % 6) * 0.7));
      for (const [n, [x, y, z]] of HOUSES.entries()) { const e = x < 200 ? 1 : -1; for (let q = 0; q < 3; q++) { const u = cl((s - 0.2 - (n % 6) * 0.62 - q * 0.9) / 2.8); if (u <= 0 || u >= 1) continue; const px = lerp(x + e * 24 * z, 200 - e * 12, u), py = lerp(y + 2, 214, u) + Math.sin(u * Math.PI) * 14; sack(px, py + 5 - Math.abs(Math.sin(u * 16)) * 2, 0.86); light(px + e * 13, py - 4, 3.8, RED, 1); } }
      const pile = Math.floor(ramp(s, 2.6, 7.6) * 12); for (let n = 0; n < pile; n++) { const r = n < 5 ? 0 : n < 9 ? 1 : 2; sack(200 + (n - [2, 6.5, 10][r]) * 19, 212 - r * 15, 0.9); } light(200, 132, 8, KING, 1 - k); light(200, 132, 9, RED, k); for (let n = 0; n < 9; n++) { const a = Math.PI + (n + 0.5) * (Math.PI / 9); seg(200 + Math.cos(a) * 15, 132 + Math.sin(a) * 15, 200 + Math.cos(a) * (22 + Math.sin(now * 5 + n) * 2), 132 + Math.sin(a) * (22 + Math.sin(now * 5 + n) * 2), RED, k, 2); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
