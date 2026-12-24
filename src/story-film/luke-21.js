// 《路加福音》第 21 章故事版的画面：寡妇的两个小铜钱、圣殿要被拆毁、将来的事、无花果树发芽。
// 光的说法照第 15、19、20 章：耶稣 金，门徒 稍大的蓝白，众人与有钱人 蓝白，穷寡妇与女人 淡粉，兵丁与敌人 红，君王 紫加冠。
// 冒名的人：外面一圈金，里面是红。人子驾云来，只画云和光，没有样子。死了的光只剩一圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, GRAIN, HOLY, LEAF, RND, STONE, WOOD, lukeProps } from './luke-19.js';

const PINK = '244,172,196', SUN = '255,214,140';

export const BEATS = [
  { at: '看见有钱人把捐款', set: 'rich', dur: 7, p: {} },
  { at: '他又看见一个穷寡妇', set: 'widow', dur: 6.5, p: {} },
  { at: '把她全部的生活费都投进去了', set: 'weigh', dur: 7.5, p: {} },
  { at: '用漂亮的石头', set: 'fair', dur: 6, p: {} },
  { at: '没有一块石头会留在另一块石头上', set: 'fall', dur: 7.5, p: {} },
  { at: '会有什么预兆', set: 'when', dur: 6, p: {} },
  { at: '冒我的名来', set: 'false', dur: 7.5, p: {} },
  { at: '结局不会立刻就到', set: 'rumor', dur: 7, p: {} },
  { at: '民族要起来攻打民族', set: 'war', dur: 7, p: {} },
  { at: '会有大地震', set: 'quake', dur: 8, p: {} },
  { at: '押到君王和总督面前', set: 'trial', dur: 8, p: {} },
  { at: '我会给你们口才和智慧', set: 'mouth', dur: 7, p: {} },
  { at: '连父母、兄弟、亲戚、朋友', set: 'kin', dur: 7, p: {} },
  { at: '一根头发也不会失掉', set: 'endure', dur: 6.5, p: {} },
  { at: '耶路撒冷被军队围住', set: 'army', dur: 7, p: {} },
  { at: '要逃到山上去', set: 'flee', dur: 7, p: {} },
  { at: '给孩子喂奶的女人', set: 'mothers', dur: 6.5, p: {} },
  { at: '被掳到各国去', set: 'captive', dur: 7.5, p: {} },
  { at: '太阳、月亮和星星会出现预兆', set: 'signs', dur: 7, p: {} },
  { at: '海洋和波涛的怒号', set: 'roar', dur: 7, p: { storm: 1 } },
  { at: '驾着云来', set: 'cloud', dur: 8, p: {} },
  { at: '你们看无花果树', set: 'fig', dur: 7.5, p: {} },
  { at: '天和地都要过去', set: 'pass', dur: 7.5, p: {} },
  { at: '像罗网一样', set: 'snare', dur: 7, p: {} },
  { at: '你们要时时醒着', set: 'awake', dur: 7, p: {} },
  { at: '橄榄山的山上过夜', set: 'olivet', dur: 7.5, p: {} },
  { at: '清早就到圣殿里他那里去', set: 'dawn', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.roar = { storm: 0 };

const sets = (K) => {
  const { g, clouds, ell, fill, hills, ink, jar, moon, path, ring, seg, sky, at, water } = K;
  const { block, box, coin, colonnade, court, curve, day, fade, far, ground, haze, house, incense, jerusalem, king, lamp, mat, olive, one, prints, purse, quad, rings, road, room, say, shape, spear, stone, table, temple, throne, tufts, village } = lukeProps(K);
  const gold = (x, y, r = 6, a = 1) => one(x, y, GOLD, r, a), folk = (x, y, r = 3, a = 1) => one(x, y, LAMP, r, a), foe = (x, y, r = 5, a = 1) => one(x, y, FOE, r, a), gone = (x, y, r, c, a = 1) => ring(x, y, r, c, a * 0.85, 1.5);
  /** 圣殿里收捐款的箱子：木箱上面一个浅浅的铜漏斗 */
  const chest = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); box(-24, -50, 48, 50, '#5a4028', WOOD, 1, 1.5); for (const q of [-34, -17]) seg(-24, q, 24, q, WOOD, 0.6, 1); for (const e of [-16, 16]) seg(e, -50, e, 0, GOLD, 0.8, 2.2); path([[-10, -50], [-19, -63], [19, -63], [10, -50]]); g.closePath(); fill('#9a7436'); ink(GOLD, 1, 1.5); ell(0, -64, 19, 5); fill('#1a1420'); ink(GOLD, 1, 1.5); });
  /** 四个尖的星 */
  const star = (x, y, h, a = 1) => { path([[x, y - h], [x + h * 0.2, y - h * 0.2], [x + h, y], [x + h * 0.2, y + h * 0.2], [x, y + h], [x - h * 0.2, y + h * 0.2], [x - h, y], [x - h * 0.2, y - h * 0.2]]); g.closePath(); fill(`rgba(${HOLY},${a})`); };
  const yard = (now) => court(now, { k: 0.8, y: 146, light: 0.4 });
  const mountains = (y, c = '#1d284c', from = 0) => { const pts = []; for (let x = L, n = 0; x <= R + 30; x += 30, n++) { const [a, b] = RND[(n * 3 + 17) % 300]; pts.push([x + a * 14, y - (24 + b * 56) * cl((x - from + 200) / 260, 0.25, 1)]); } path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(STONE, 0.7, 1.2); pts.forEach(([x, q], n) => { if (n % 2) return; path([[x, q + 4], [x + 8, q + 18], [x + 2, q + 34]]); ink(PALE, 0.25, 0.8); }); };
  const zoom = (z, cx, cy, ty, f) => { g.save(); g.translate(200, ty); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 怀着或抱着孩子的女人：一大一小两点光，外面一道弧抱着 */
  const mother = (x, y, k, now, inside) => { one(x, y, PINK, 6.4 * k); const [a, b] = inside ? [0, 14] : [9, 9]; one(x + a * k, y + b * k, HOLY, 3 * k); g.beginPath(); g.arc(x + a * k, y + (b - 1) * k, 9.5 * k, -0.4, Math.PI + 0.4); ink(PINK, 0.95, 1.5); };

  return {
    rich({ s, now }) {
      yard(now); for (const [x, k] of [[-120, 0.9], [20, 0.9], [380, 0.9], [520, 0.9]]) chest(x, 214, k); chest(210, 240, 1.35); gold(84, 236, 8); haze(84, 236, 70, 50, 0.9); rings(84, 236, 0.8, GOLD, 2, 15, now);
      const t = s / 1.35; for (let n = 0; n < 5; n++) { const q = cl(t - n), x = 290 + n * 27 - Math.min(t, 3) * 9, y = 226 + (n % 2) * 13; folk(x, y, 6); purse(x + 11, y + 16, 1, 1 - q * 0.45); if (q > 0 && q < 1) for (let m = 0; m < 6; m++) { const u = cl(q * 1.6 - m * 0.1); if (u > 0 && u < 1) coin(lerp(x, 210, u), lerp(y, 156, u) - Math.sin(u * Math.PI) * 34, 6); } } if (s > 6.8) for (const [x, y] of [[232, 138], [250, 134], [268, 146], [216, 147]]) coin(x, y, 6);
    },
    widow({ s, now }) {
      yard(now); g.fillStyle = 'rgba(10,15,32,0.35)'; g.fillRect(L, -400, R - L, 1100); gold(44, 176, 8); haze(44, 176, 70, 50, 0.9); chest(214, 252, 1.9); const k = ramp(s, 0, 2.4), x = lerp(40, 122, k), y = 226; one(x, y, PINK, 8); prints((t) => [lerp(10, x - 8, t), y + 20], 1, PINK, 1.2, 0.12); for (const [a, b] of [[318, 218], [342, 232], [366, 214]]) { folk(a, b, 6, 0.8); purse(a + 11, b + 15, 0.9, 0.55); }
      for (const n of [0, 1]) { const u = cl((s - 2.6 - n * 0.8) / 2.2) * (n ? 0.62 : 0.84), cx = lerp(x + 12, 214, u), cy = lerp(y - 8, 138, u) - Math.sin(u * Math.PI) * 26; if (s > 1.6) { haze(cx, cy, 26, 20, 1); coin(cx, cy, 5, 0.6); } }
    },
    weigh({ s, now }) {
      room(now, {}); const k = ramp(s, 0.4, 2.6), d = ramp(s, 2.8, 5.4); // 左：有钱人投进一小把，家里还堆得满满的。右：她投进两个，家里什么也不剩
      for (let r = 6; r >= 0; r--) for (let c = 0; c < 9 - r; c++) { const [a, b, d] = RND[r * 9 + c]; coin(74 + (c - (8 - r) / 2) * 13 + (a - 0.5) * 7, 214 - r * 6 + (b - 0.5) * 4, 7.6, 0.42 + d * 0.3); } for (const x of [38, 72, 106]) purse(x, 242, 1.3, 1); folk(74, 150, 7.4); for (let n = 0; n < 5; n++) coin(lerp(100, 162, k) + (n % 3) * 9 - 9, lerp(180, 244, k) - Math.floor(n / 3) * 4 - Math.sin(k * Math.PI) * 20, 6, 0.42, 0.5 + 0.5 * (1 - d));
      one(330, 176, PINK, 7.4); { const x = 350, y = 226, w = 26; shape([[x - w, y - w * 0.5], [x - w * 0.7, y + w * 0.4, x, y + w * 0.4], [x + w * 0.7, y + w * 0.4, x + w, y - w * 0.5]]); g.closePath(); fill('#6a4a34'); ink(WOOD, 1, 1.5); ell(x, y - w * 0.5, w, w * 0.28); fill('#120d18'); ink(WOOD, 1, 1.4); } purse(302, 236, 1.4, lerp(0.5, 0, k)); haze(240, 232, 90 * d + 1, 66 * d + 1, 1.3); for (const n of [0, 1]) coin(lerp(304, 230 + n * 21, k), lerp(220, 236 + n * 4, k) - Math.sin(k * Math.PI) * 26, lerp(4, 8, d), 0.5); for (let n = 0; n < 14; n++) { const a = Math.PI + (n / 13) * Math.PI; seg(240 + Math.cos(a) * 26, 232 + Math.sin(a) * 22, 240 + Math.cos(a) * (n % 2 ? 36 : 46), 232 + Math.sin(a) * (n % 2 ? 32 : 40), GOLD, d * 0.95, 1.5); }
    },
    fair({ s, now }) {
      day(0.55); far(172); ground(180, '#1f2846'); colonnade(L, 86, 190, 78, 44); colonnade(314, R, 190, 78, 44); temple(200, 214, 1.12, now, { glow: 1.1, door: 0.2 }); for (const [n, x, y] of [[0, 142, 74], [1, 200, 56], [2, 258, 74], [3, 132, 150], [4, 268, 150], [5, 200, 92], [6, 162, 120], [7, 238, 120]]) { const q = 0.35 + 0.65 * Math.max(0, Math.sin(now * 1.5 + n * 1.9)), h = 4 + q * 7; star(x, y, h, q); }
      for (let n = 0; n < 9; n++) { const [a, , , d] = RND[n + 60]; folk(46 + n * 13 + a * 5, 238 + (n % 2) * 9, 4 + d); } say(150, 236, -0.9, now, LAMP, ramp(s, 1, 2), 40, 10, 0.4); gold(292, 240, 8.4); haze(292, 240, 70, 46, 0.9);
    },
    fall({ s, now }) {
      day(0.12); far(172, 0.6); ground(180, '#1a2140'); const d = ramp(s, 1.4, 6.4), f = ramp(d, 0, 0.6); fade(1 - f, () => { colonnade(L, 86, 190, 78, 44); colonnade(314, R, 190, 78, 44); temple(200, 214, 1.12, now, { glow: 0.5 * (1 - f) }); }); haze(200, 214, 260, 46, 0.6 * f, '170,160,170');
      if (d > 0) for (let n = 0; n < 100; n++) { const [a, b, c, e] = RND[n + 60], mid = n % 4, q = ramp(d, c * 0.35, 0.5 + c * 0.5), x0 = mid ? 118 + a * 164 : -80 + a * 560, y0 = mid ? 210 - b * 158 : 188 - b * 70, x1 = mid ? 200 + (a - 0.5) * 300 : x0, y1 = 228 - (mid ? (1 - Math.abs(a - 0.5) * 2) * 42 * e : 14 * e); if (n % 5 === 0) block(lerp(x0, x1, q), lerp(y0, y1, q * q), 16 + e * 11, 13 + c * 6, '#4c5472', Math.min(1, d * 5), q * (e - 0.5) * 1.6); else fade(Math.min(1, d * 5), () => stone(lerp(x0, x1, q), lerp(y0, y1, q * q), 0.9 + e * 0.8, n)); }
      gold(60, 252, 7.4); for (let n = 0; n < 6; n++) folk(82 + n * 13, 250 + (n % 2) * 7, 4.4);
    },
    when({ s, now }) {
      sky(1); far(168, 0.7); ground(176, '#17203d'); jerusalem(306, 176, 0.42, now, { lit: 0.7 }); const x = 150, y = 212; gold(x, y, 9); haze(x, y, 90, 60, 0.9); rings(x, y, 0.8, GOLD, 2, 16, now); [[214, 204], [236, 222], [206, 236], [172, 252], [240, 246], [264, 208], [272, 236], [130, 254]].forEach(([a, b], n) => { folk(a, b, 5.4); say(a, b, Math.atan2(y - b, x - a), now + n, LAMP, ramp(s, 0.4 + n * 0.3, 1.2 + n * 0.3), 24, 10, 0.4); });
    },
    false({ s, now }) {
      day(0.2); far(150, 0.7); ground(158, '#1b2441'); const M = curve([200, 300], [200, 250], [200, 200], [200, 164]), A = curve([200, 236], [150, 220], [110, 214], [56, 196]), B = curve([200, 236], [250, 220], [300, 214], [348, 196]); road(M, 30, 9); road(A, 17, 9, 0.7); road(B, 17, 9, 0.7); haze(200, 150, 90, 70, 1); gold(200, 158, 9); rings(200, 158, 0.9, GOLD, 2, 16, now);
      const k = ramp(s, 0.4, 2); for (const [x, y, d] of [[56, 184, 0.3], [348, 184, Math.PI - 0.3]]) { haze(x, y, 44, 34, k, FOE); foe(x, y, 6, k); ring(x, y, 10.5, GOLD, k, 2.4); say(x, y, d, now, FOE, k, 52, 18, 0.5); }
      for (let n = 0; n < 16; n++) { const [a, b, , d] = RND[n + 9], t = ramp(s, 1.6 + a * 2, 5 + a * 2) * (0.35 + b * 0.55), w = n % 4, P = w === 0 ? A : w === 1 ? B : M, q = w > 1 ? lerp(0.1, 0.28 + b * 0.5, ramp(s, 0, 6)) : t, [x, y] = P(q); folk(x + (d - 0.5) * 16, y + (a - 0.5) * 10, 4); }
    },
    rumor({ s, now }) {
      sky(0.7); far(150, 0.9); for (const [x, y] of [[60, 146], [128, 140], [330, 142], [-120, 142], [470, 144], [620, 142]]) { haze(x, y, 60, 40, 0.8 + 0.2 * Math.sin(now * 3 + x), FOE); for (let n = 0; n < 5; n++) { const u = x - 12 + n * 6, h = 18 + ((n * 7) % 11); shape([[u - 3, y + 8], [u - 4, y + 2, u + Math.sin(now * 5 + n) * 2, y + 8 - h], [u + 4, y + 2, u + 3, y + 8]]); fill(n % 2 ? 'rgba(255,206,122,0.95)' : 'rgba(236,120,72,0.95)'); } for (let n = 0; n < 4; n++) spear(x - 26 + n * 17, y + 12, 18, 0.9); } ground(156, '#1b2441');
      // 路还很长：结局在最远的那一头
      const P = curve([70, 288], [150, 216], [330, 236], [214, 158]); road(P, 36, 4); haze(214, 156, 30, 20, 1); one(214, 156, HOLY, 3.4); gold(92, 250, 8); haze(92, 250, 60, 46, 0.9); for (const [n, a, b] of [[0, 122, 240], [1, 138, 250], [2, 112, 262], [3, 134, 266], [4, 154, 242], [5, 156, 258]]) folk(a + Math.sin(now * 8 + n) * 1.2 * (1 - ramp(s, 2.6, 4.4)), b, 5); say(92, 250, -0.1, now, GOLD, ramp(s, 2.4, 3.4), 60, 14, 0.5);
    },
    war({ s, now }) {
      day(0.15); haze(200, 150, 320, 110, 0.8, FOE); far(150, 0.6); ground(158, '#1f1f3a'); const k = ramp(s, 0.2, 4); for (const e of [-1, 1]) { const c = e < 0 ? FOE : '240,190,110', X = 200 + e * lerp(210, 34, k); for (let n = 0; n < 24; n++) { const col = Math.floor(n / 4), row = n % 4, [a, b] = RND[n + 20], x = X + e * (col * 28 + a * 7), y = 184 + row * 20 + b * 5; at(x - e * 5, y - 2, -e * 1.0, () => spear(0, 0, 26)); one(x, y, c, 4.8); } king(X + e * 78, 160, 7, 1, now); seg(X + e * 40, 176, X + e * 40, 106, WOOD, 1, 2.4); seg(X + e * 40 - 15, 108, X + e * 40 + 15, 108, WOOD, 1, 2.4); quad([[X + e * 40 - 12, 109], [X + e * 40 + 12, 109], [X + e * 40 + 11 + Math.sin(now * 2) * 2, 138], [X + e * 40 - 13 + Math.sin(now * 2) * 2, 138]], e < 0 ? '#8a3a34' : '#8a6a34', c, 1, 1.4); }
      const z = ramp(s, 3.4, 4.4); for (let n = 0; n < 9; n++) { const y = 176 + n * 9, q = 6 + 4 * Math.sin(now * 6 + n * 2); seg(200 - q, y - q * 0.6, 200 + q, y + q * 0.6, HOLY, z * 0.9, 1.5); seg(200 - q, y + q * 0.6, 200 + q, y - q * 0.6, HOLY, z * 0.9, 1.5); }
    },
    quake({ s, now }) {
      const sh = s < 7.6 ? Math.sin(s * 31) * 1.8 * (1 - ramp(s, 5, 7.6)) : 0, k = ramp(s, 0.4, 3); g.save(); g.translate(sh, 0); sky(1); haze(200, -10, 330, 120, 0.7 * ramp(s, 4, 6), FOE);
      const c = ramp(s, 4.2, 6.6); { const x = lerp(-60, 142, c), y = lerp(-30, 52, c); for (let n = 0; n < 9; n++) { path([[x, y], [x - 60 - (n % 3) * 26, y - 32 - (n - 4) * 4]]); ink(n % 2 ? SUN : HOLY, c * (0.8 - n * 0.05), 1.3); } one(x, y, HOLY, 6, c); } // 天上的大预兆：拖着尾巴的星
      far(150, 0.8); ground(158, '#221f38'); for (const [x, y, z, r] of [[44, 198, 0.8, -0.12], [138, 188, 0.66, 0.1], [296, 192, 0.8, -0.09]]) at(x, y, r * k, () => house(0, 0, z, now, { stair: 0, lit: 1 - k })); // 房子歪了，灯灭了
      const G = [[196, 158], [184, 176], [210, 196], [192, 220], [216, 246], [200, 300]], w = 17 * k; if (k > 0.02) { path([...G.map(([x, y], n) => [x - w * (0.3 + n * 0.2), y]), ...G.map(([x, y], n) => [x + w * (0.3 + n * 0.2), y]).reverse()]); g.closePath(); fill('#05060d'); ink(FOE, 0.95, 1.6); }
      // 饥荒：枯了的田；瘟疫：躺下的光只剩一圈
      for (let n = 0; n < 22; n++) { const [a, b, , d] = RND[n + 130], x = 254 + a * 170, y = 214 + b * 46, h = 20, q = (d - 0.3) * 1.6 * ramp(s, 2, 4); seg(x, y, x + Math.sin(q) * h, y - Math.cos(q) * h, '190,156,110', 0.95, 1.5); ell(x + Math.sin(q) * h, y - Math.cos(q) * h, 2, 4, q); fill('#a08458'); } for (let n = 0; n < 8; n++) { const [, b] = RND[n + 170], x = 26 + n * 18, y = 224 + b * 28, q = ramp(s, 2.6 + n * 0.3, 3.8 + n * 0.3) * (n % 3 ? 1 : 0.3); folk(x, y, 5, 1 - q); if (n % 3) gone(x, y, 6, LAMP, q); } g.restore();
    },
    trial({ s, now }) {
      day(0.2); far(140, 0.6); ground(148, '#1c2442'); const P = curve([20, 250], [110, 256], [180, 238], [262, 230]); // 会堂、监牢，最后是君王和总督跟前
      house(58, 188, 1.15, now, { stair: 0 }); box(140, 128, 74, 62, '#141a30', STONE, 0.95, 1.4); for (let y = 137; y < 190; y += 9) seg(140, y, 214, y, STONE, 0.2, 0.7); for (let n = 0; n < 18; n++) seg(146 + (n % 6) * 12 + (Math.floor(n / 6) % 2) * 6, 128 + Math.floor(n / 6) * 18, 146 + (n % 6) * 12 + (Math.floor(n / 6) % 2) * 6, 137 + Math.floor(n / 6) * 18, STONE, 0.3, 0.8); box(160, 152, 34, 38, '#05070f', STONE, 1, 1.6); for (const e of [168, 177, 186]) seg(e, 153, e, 190, WOOD, 1, 3.6); for (const e of [162, 178]) seg(158, e, 196, e, WOOD, 1, 4.4); throne(326, 210, 1.3); king(326, 146, 8.4, 1, now); road(P, 22, 16); const t = ramp(s, 0.2, 5) * 0.86, X = (q) => P(Math.max(0, q));
      for (let n = 0; n < 3; n++) { const [x, y] = X(t - n * 0.085); folk(x, y - 4, 5.6); if (n) { const [u, v] = X(t - (n - 1) * 0.085); seg(x + 7, y - 4, u - 7, v - 4, GRAIN, 0.95, 1.5); } } for (const d of [0.09, -0.27]) { const [x, y] = X(Math.min(0.99, t + d)); foe(x, y - 4, 5.2); spear(x + 7, y + 6, 32); } const [x, y] = X(t); if (s > 5) say(x, y - 4, -0.9, now, GOLD, ramp(s, 5, 6), 58, 14, 0.4);
    },
    mouth({ s, now }) {
      room(now, {}); const k = ramp(s, 0.4, 2.6), d = ramp(s, 3, 5), x = 136, y = 212; haze(x, 60, 90, 130, 0.9 * k); for (let n = 0; n < 9; n++) { const e = (n - 4) / 4, pts = []; for (let q = 0; q <= k; q += 0.05) pts.push([x + e * 34 * cl(1 - q) ** 0.8 + Math.sin(q * 6 + n) * 3, lerp(-60, y - 10, q)]); if (pts.length > 1) { path(pts); ink(n % 2 ? GOLD : HOLY, 0.75, 1.3); } } haze(x, y, 60 * k + 1, 44 * k + 1, 1); folk(x, y, 8); ring(x, y, 14, GOLD, k, 1.8);
      // 对面的话飞过来，到他跟前就断了
      for (const [n, a, b] of [[0, 306, 196], [1, 330, 214], [2, 312, 234], [3, 352, 200], [4, 356, 232], [5, 338, 248]]) { const u = 16 * d; foe(a + u, b, 6.4); if (n < 3) say(a + u, b, Math.PI, now + n * 0.4, FOE, 1 - d * 0.5, lerp(110, 40, d), 12, 0.3); } for (let n = 0; n < 4; n++) { const q = (now * 0.26 + n / 4) % 1; g.beginPath(); g.arc(x, y, 18 + q * 118, -0.42, 0.42); ink(GOLD, d * 0.95 * (1 - q * 0.7), 2); }
    },
    kin({ s, now }) {
      day(0.12); far(150, 0.6); ground(158, '#1b2140'); house(104, 212, 1.75, now, { stair: 0, up: 1 }); const k = ramp(s, 0.8, 3.6), x = lerp(120, 258, k), y = 238; for (const [n, a, b, c] of [[0, 92, 222, '236,158,96'], [1, 112, 230, PINK], [2, 74, 234, LAMP], [3, 134, 224, LAMP], [4, 96, 246, LAMP]]) { one(a, b, c, 6); if (n < 4) for (const e of [-4, 4]) seg(a + 11, b + e, a + 18 + 12 * Math.sin(Math.min(1, k * 1.3) * Math.PI), b + e * 1.6, c, 0.9, 1.5); } prints((t) => [lerp(134, x - 10, t), 254], k, LAMP, 1, 0.09); for (const [a, b] of [[296, 212], [322, 226], [308, 250], [350, 212], [344, 246]]) { foe(a, b, 5.6); spear(a + 8, b + 10, 40); }
      for (const [a, b, n] of [[258, 238, 0], [212, 224, 1], [218, 252, 2]]) { const X = n ? lerp(120, a, ramp(s, 0.8 + n * 0.5, 3.4 + n * 0.5)) : x, d = n === 1 ? ramp(s, 5, 6.4) : 0; folk(X, b, 5.8, 1 - d); if (n === 1) gone(X, b, 7, LAMP, d); }
    },
    endure({ s, now }) {
      sky(0.6); far(170, 0.6); ground(178, '#17203d'); const x = 200, y = 204; for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 40], q = (now * (0.3 + c * 0.25) + a) % 1, X = lerp(R, L, q), Y = 90 + b * 170, pts = []; for (let m = 0; m <= 12; m++) { const u = X + m * 9, dx = (u - x) / 60, up = Math.exp(-dx * dx) * (Y < y ? -1 : 1) * Math.max(0, 52 - Math.abs(Y - y)); pts.push([u, Y + up + Math.sin(u * 0.05 + n) * 3]); } path(pts); ink(n % 3 ? PALE : FOE, 0.7 * Math.sin(q * Math.PI), 1.3); } // 风从对面刮过来，绕过他去；他一根也不少
      stone(200, 256, 4.6, 5, 0.12); haze(x, y, 100, 74, 1); folk(x, y - 4, 10); const k = ramp(s, 0.6, 3.4); for (let n = 0; n < 24; n++) { const a = Math.PI * (1.02 + (n / 23) * 0.96), v = cl(k * 2 - n / 24), h = 15 + 24 * v, w = 9 + Math.sin(now * 2.4 + n * 0.4) * 3; g.beginPath(); g.moveTo(x + Math.cos(a) * 13, y - 4 + Math.sin(a) * 13); g.quadraticCurveTo(x + Math.cos(a) * h, y - 4 + Math.sin(a) * h, x + Math.cos(a) * h * 1.15 - w, y - 4 + Math.sin(a) * h * 1.1); ink(GOLD, 0.95 * v, 1.1); }
    },
    army({ s, now }) {
      day(0.12); haze(200, 170, 380, 130, 0.6, FOE); hills(150, L, R, 0.6); ground(156, '#1e1f3c'); const k = ramp(s, 0, 4.4), file = (n, front) => { const a = (n / 44) * TAU, sy = Math.sin(a); if ((sy > 0) !== front) return; const [u] = RND[n], q = lerp(1.9, 1, k) + u * 0.07, x = 200 + Math.cos(a) * 176 * q, y = 198 + sy * 50 * q; spear(x + 6, y + 6, sy > 0 ? 30 : 20); foe(x, y, sy > 0 ? 5 : 3.8); if (n % 11 === 3) { seg(x - 6, y + 4, x - 6, y - 40, WOOD, 1, 2); seg(x - 15, y - 39, x + 3, y - 39, WOOD, 1, 1.8); quad([[x - 13, y - 38], [x + 1, y - 38], [x + 1, y - 20], [x - 13, y - 20]], '#8a3a34', FOE, 1, 1.2); } }; for (let n = 0; n < 44; n++) file(n, false); jerusalem(200, 212, 0.62, now, { lit: lerp(1, 0.5, k) }); for (let n = 0; n < 44; n++) file(n, true);
    },
    flee({ s, now }) {
      sky(0.9); haze(40, 170, 190, 90, 0.8, FOE); mountains(204, '#1c274a', 160); jerusalem(50, 216, 0.4, now, { lit: 0.4 }); g.fillStyle = '#1b2442'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, STONE, 0.5, 1); const P = curve([60, 224], [150, 262], [230, 230], [340, 146]); road(P, 22, 7); for (let n = 0; n < 24; n++) { const [a, b, c, d] = RND[n + 30], t = cl(0.02 + a * 0.55 + ramp(s, 0, 7) * 0.36), [x, y] = P(t), z = 1 - t * 0.35, X = x + (c - 0.5) * 10, Y = y + (b - 0.5) * 16; for (let m = 1; m < 3; m++) { const [u, v] = P(Math.max(0, t - m * 0.022)); ell(u + (c - 0.5) * 10, v + (b - 0.5) * 16 + 3, 1.7, 1.1); fill(`rgba(${LAMP},${0.6 - m * 0.2})`); } folk(X, Y - 3, (4 + d) * z); if (n % 5 === 0) purse(X + 7, Y + 7, 0.5 * z, 0.8); }
    },
    mothers({ s, now }) {
      sky(0.8); haze(-10, 160, 200, 110, 0.9, FOE); mountains(200, '#1a2445', 220); g.fillStyle = '#1c2240'; g.fillRect(L, 196, R - L, 500); road((t) => [lerp(L, R, t), 238 + Math.sin(t * 9) * 5], 44, 44); for (let n = 0; n < 18; n++) { const [a, b] = RND[n + 88]; stone(L + a * (R - L), n % 2 ? 206 + b * 6 : 264 + b * 10, 0.7 + b * 0.7, n); } const m = s * 7; mother(140 + m, 214, 1.5, now, true); mother(220 + m * 0.8, 222, 1.7, now, false); mother(84 + m, 226, 1.4, now, false); for (let n = 0; n < 12; n++) { ell(60 + m - n * 13, 252 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${PINK},${0.8 - n * 0.06})`); }
    },
    captive({ s, now }) {
      day(0.08); haze(200, 150, 240, 90, 0.7, FOE); far(146, 0.6); ground(154, '#1d1f3b'); for (let n = 0; n < 4; n++) { const pts = []; for (let q = 0; q < 1; q += 0.06) pts.push([130 + n * 46 + Math.sin(q * 5 + now * 0.8 + n) * (3 + q * 12), 176 - q * 80]); path(pts); ink('150,150,176', 0.5, 2); } for (let n = 0; n < 50; n++) { const [a, , , e] = RND[n + 100], x = 200 + (a - 0.5) * 190, y = 192 - (1 - Math.abs(a - 0.5) * 2) * 30 * e; stone(x, y, 0.8 + e * 0.8, n); }
      // 用绳子串着，往四面八方去
      for (const [ex, ey] of [[-40, 214], [70, 296], [330, 296], [440, 214]]) { const P = curve([200, 200], [lerp(200, ex, 0.3), 212], [lerp(200, ex, 0.6), lerp(212, ey, 0.5)], [ex, ey]), t = 0.3 + ramp(s, 0, 7.5) * 0.4; let last; for (let n = 0; n < 4; n++) { const [x, y] = P(Math.max(0.02, t - n * 0.1)); if (last) seg(x, y, ...last, GRAIN, 0.95, 1.4); last = [x, y]; } for (let n = 0; n < 4; n++) folk(...P(Math.max(0.02, t - n * 0.1)), 4.8, 0.9); const [x, y] = P(t + 0.11); foe(x, y, 5.4); spear(x + 6, y + 6, 26); } // 城的废墟上，外族人走来走去
      for (let n = 0; n < 5; n++) foe(140 + n * 30 + Math.sin(now * 0.7 + n) * 8, 160 - (2 - Math.abs(n - 2)) * 6, 4.6);
    },
    signs({ s, now }) {
      sky(1); const k = ramp(s, 0.8, 4); haze(110, 74, 110, 90, 1 - 0.5 * k); one(110, 74, SUN, 26, 1 - k * 0.7); if (k > 0.01) { ell(110 + 30 * (1 - k) + 6, 71, 25, 25); fill(`rgba(16,12,26,${0.95 * k})`); } moon(316, 126, 1); if (k > 0) { ell(316, 126, 17, 17); fill(`rgba(176,58,44,${0.6 * k})`); }
      for (let n = 0; n < 34; n++) { const [a, b, c, d] = RND[n + 200], x = -60 + a * 520, y = 8 + b * 150, q = d > 0.5 ? ramp(s, 1.4 + c * 3, 3.6 + c * 3) : 0, X = x + q * 46, Y = y + q * 60, w = Math.sin(now * 5 + n) * 1.2 * k; if (Math.hypot(x - 110, y - 74) < 60 || Math.hypot(x - 316, y - 126) < 40) continue; if (q > 0.02) { seg(x, y, X, Y, HOLY, 0.6, 1.2); } star(X + w, Y, 5 + d * 2); } far(206, 0.8); ground(214, '#141c38'); village(200, 220, 0.4, 0.7, now); for (let n = 0; n < 11; n++) { const [a, , , d] = RND[n + 50]; folk(100 + n * 19 + a * 6, 238 + (n % 2) * 9, 4.2 + d); }
    },
    roar({ now, p }) {
      const m = p.storm; sky(1 - m * 0.75); clouds(m); water(0, 2, m * 0.9, 146); water(3, 7, m, 146); shape([[L, 300], [L, 218], [-60, 212, 60, 222], [120, 228, 152, 250], [170, 274, 178, 310]]); g.closePath(); fill('#26304e'); ink(STONE, 1, 1.6); shape([[R, 300], [R, 216], [420, 210, 330, 224], [280, 232, 254, 254], [236, 276, 230, 310]]); g.closePath(); fill('#26304e'); ink(STONE, 1, 1.6); for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 10], x = n % 2 ? -20 + a * 140 : 290 + a * 130, y = 236 + b * 22, f = n % 4 === 1 ? m : 0; folk(x + Math.sin(now * 9 + n) * 1.6 * m, y + f * 5, 4.6, 1 - f * 0.65); }
    },
    cloud({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 5), y = lerp(-20, 86, k), x = 200; haze(x, y, 330, 230, 0.5 + 0.9 * k); for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU + 0.05, r = n % 2 ? 92 : 124; seg(x + Math.cos(a) * 46, y + Math.sin(a) * 36, x + Math.cos(a) * lerp(46, r, k), y + Math.sin(a) * lerp(36, r * 0.8, k), n % 3 ? GOLD : HOLY, 0.75 * k, 1.5); } haze(x, y, 60, 50, 1.6, HOLY); gold(x, y, 13); for (const [a, b, w] of [[-104, 34, 44], [104, 34, 44], [-58, 26, 46], [58, 26, 46], [0, 34, 56], [-34, 44, 44], [36, 44, 44]]) { ell(x + a, y + b, w, w * 0.42); fill('#6f7896'); for (let n = 0; n < 4; n++) { ell(x + a, y + b + n * 2, w * (1 - n * 0.17), w * 0.42 * (1 - n * 0.17), 0, Math.PI * 1.04, Math.PI * 1.96); ink(HOLY, n ? 0.35 : 1, n ? 0.8 : 1.5); } }
      far(206, 0.7); ground(214, '#1a2342'); const u = ramp(s, 4, 6.8); for (let n = 0; n < 19; n++) { const [a, b, , d] = RND[n + 70], X = 16 + n * 20 + a * 8, Y = lerp(258, 236, u) + b * 10; folk(X, Y, lerp(3.6, 5.2, u) + d * 0.6, lerp(0.55, 1, u)); seg(X, Y - 9, X, Y - 9 - 9 * u, GOLD, u * 0.95, 1.5); }
    },
    fig({ s, now }) {
      const k = ramp(s, 1, 6); day(lerp(0.25, 0.65, k)); far(158); ground(166, '#1d2947'); tufts(182, 90, now, Math.floor(70 * k)); { const x = lerp(330, 312, k), y = lerp(150, 56, k); haze(x, y, 120, 100, 0.9, SUN); one(x, y, SUN, 12); }
      const tree = (x, y, z, big) => at(x, y, 0, () => { g.scale(z, z); shape([[-9, 0], [-4, -20, -8, -40], [0, -46], [8, -40], [5, -20, 11, 0]]); g.closePath(); fill('#6a6470'); ink('214,206,214', 1, 1.3); [[-8, -38, -34, -60, -58, -78], [-5, -42, -18, -76, -28, -106], [0, -44, 2, -80, 4, -116], [5, -42, 24, -74, 36, -102], [8, -38, 38, -58, 62, -72], [-20, -56, -40, -62, -66, -58], [20, -54, 44, -54, 70, -50]].forEach(([a, b, c, d, e, f], n) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); ink('134,126,140', 1, 5.4 - n * 0.3); for (let m = 0; m < 6; m++) { const q = 0.4 + m * 0.12, u = 1 - q, X = u * u * a + 2 * u * q * c + q * q * e, Y = u * u * b + 2 * u * q * d + q * q * f, v = cl(k * 2.2 - ((n * 3 + m) % 7) * 0.15) * 1.15; if (v < 0.02) { ell(X, Y, 2, 2); fill('#8a9a6a'); continue; } at(X, Y, (m % 2 ? 0.9 : -0.9) + (n - 2) * 0.24 + Math.sin(now + m + n) * 0.05, () => { g.scale(v, v); seg(0, 0, 0, -5, LEAF, 1, 1.2); shape([[0, -4], [-8, -5, -11, -11], [-7, -12], [-8, -19, -4, -20], [-2, -17], [0, -26, 2, -17], [4, -20], [8, -19, 7, -12], [11, -11], [8, -5, 0, -4]]); g.closePath(); fill(big ? '#3f7a5a' : '#35604f'); ink('186,230,196', 1, 1); seg(0, -5, 0, -19, '186,230,196', 0.6, 0.8); }); } }); }); for (const [x, y, z] of [[24, 186, 0.42], [366, 188, 0.46], [486, 190, 0.5], [-110, 190, 0.5]]) tree(x, y, z); tree(160, 246, 1.42, true); for (const [x, y] of [[292, 236], [310, 228], [316, 246], [334, 236]]) folk(x, y, 5); gold(264, 240, 8); haze(264, 240, 60, 44, 0.9);
    },
    pass({ s, now }) {
      const k = ramp(s, 0.8, 5.4); g.fillStyle = '#05070f'; g.fillRect(L, -400, R - L, 1100); { sky(1); far(168); ground(176, '#1c2642'); village(84, 200, 0.6, 1 - k, now); jerusalem(306, 206, 0.42, now, { lit: 1 - k }); } g.fillStyle = `rgba(5,7,15,${0.9 * k})`; g.fillRect(L, -400, R - L, 1100); if (k > 0) for (let n = 0; n < 110; n++) { const [a, b, c, d] = RND[n + 130], e = n % 2 ? 84 : 306, x = e + (a - 0.5) * 170, y = 206 - b * 66, q = cl(k * 1.3 - d * 0.4); ell(x + q * 50 * (c - 0.5), y - q * (20 + d * 80), 1.8, 1.8); fill(`rgba(${n % 3 ? PALE : STONE},${q > 0 ? 0.9 * (1 - q * 0.65) : 0})`); }
      const x = 200, y = 214; haze(x, y, 150, 110, 0.6 + 0.7 * k); gold(x, y, 11); for (let n = 0; n < 120; n++) { const a = n * 2.39996, u = Math.sqrt((n + 1) / 120), r = 26 + u * 250 * lerp(0.35, 1, k), X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r * 0.8; if (Y > 262) continue; ell(X, Y, 2.3, 2.3); fill(`rgba(${n % 3 ? GOLD : HOLY},${0.8 + 0.2 * Math.sin(now * 1.6 - u * 9)})`); }
    },
    snare({ s, now }) {
      day(0.12); far(140, 0.6); ground(148, '#1b2140'); table(200, 216, 92); for (const [x, y] of [[112, 222], [288, 220]]) jar(x, y, 40, 1); jar(306, 236, 28, 1); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + 0.2, x = 200 + Math.cos(a) * 122, y = 216 + Math.sin(a) * 32; folk(x, y + Math.sin(now * 1.6 + n) * 2, 5.4, 0.85); if (n % 3 === 0) { shape([[x + 6, y - 9], [x + 7, y, x + 11, y], [x + 15, y, x + 16, y - 9]]); g.closePath(); fill('#6a4a34'); ink(GRAIN, 1, 1.1); } }
      // 一张网忽然罩下来：绳结成格，边上坠着石头
      const k = s < 3 ? 0 : cl((s - 3) / 0.8) ** 2, y0 = lerp(-150, 0, k), N = 16, M = 8, Q = (n, q) => { const u = (n / N) * 2 - 1, top = 122 + 34 * u * u; return [200 + u * lerp(104, 172, q ** 0.6) + Math.sin(q * 9 + n) * 2, y0 + lerp(top, 252 - 12 * u * u + 4 * Math.sin(n * 2), q)]; }; for (let m = 0; m < M; m++) for (let n = 0; n < N; n++) { seg(...Q(n, m / M), ...Q(n + 1, (m + 1) / M), GRAIN, 0.85, 1.2); seg(...Q(n + 1, m / M), ...Q(n, (m + 1) / M), GRAIN, 0.85, 1.2); } for (const q of [0, 1]) { path(Array.from({ length: N + 1 }, (_, n) => Q(n, q))); ink(GRAIN, 1, 2.4); } for (let n = 0; n <= N; n++) { const [x, y] = Q(n, 1); stone(x, y + 7, 0.5, n); }
    },
    awake({ s, now }) {
      sky(1); moon(322, 48, 1); far(158, 0.7); ground(166, '#151d38'); house(80, 196, 0.9, now, { stair: 0, lit: 0 }); house(332, 196, 0.9, now, { stair: 0, lit: 0 }); for (const [x, y] of [[36, 232], [62, 244], [96, 234], [308, 240], [340, 230], [366, 244]]) { mat(x, y + 10, 17, 0.8); folk(x, y, 4.8, 0.32); } const k = ramp(s, 0.4, 2.4); for (const [n, x, y] of [[0, 160, 230], [1, 200, 218], [2, 240, 232]]) { folk(x, y, 7); ring(x, y, 12, HOLY, 0.7, 1.2); lamp(x - 4, y + 25, now + n, k, 0.95); for (let m = 0; m < 4; m++) { const q = (now * 0.2 + m / 4 + n * 0.2) % 1; for (let j = 0; j < 3; j++) { ell(x + Math.sin(q * 7 + n + j * 0.5) * 3, y - 16 - q * 120 - j * 6, 2.2 - j * 0.4, 2.2 - j * 0.4); fill(`rgba(${GOLD},${Math.sin(q * Math.PI) * k * (0.95 - j * 0.25)})`); } } } haze(200, -20, 200, 120, 0.8 * k, HOLY);
    },
    olivet({ s, now }) {
      const k = ramp(s, 1, 5.6); day(lerp(0.6, 0, k)); if (k > 0.3) moon(80, 44, (k - 0.3) / 0.7); far(176, 0.7); jerusalem(94, 206, 0.44, now, { lit: 0.7 }); shape([[130, 236], [206, 232, 246, 198], [290, 146, 360, 140], [520, 136, 640, 200], [R, 230], [R, 320], [L, 320], [L, 236]]); g.closePath(); fill('#22304c'); ink(LEAF, 0.6, 1.3); for (const [x, y, z] of [[276, 180, 0.7], [392, 152, 0.8], [318, 226, 0.95], [246, 238, 0.8], [396, 226, 1], [500, 170, 0.9], [600, 214, 1]]) olive(x, y, z, now);
      const P = curve([94, 212], [150, 266], [230, 238], [338, 166]); road(P, 15, 8, 0.8); const [x, y] = P(k); prints(P, k, GOLD, 0.9, 0.05); gold(x, y - 5, 8); haze(x, y - 5, 60, 46, 1); for (let n = 1; n < 7; n++) { const [a, b] = P(Math.max(0, k - 0.05 - n * 0.035)); folk(a, b - 4 + (n % 2 ? 4 : -4), 4.2); }
    },
    dawn({ s, now }) {
      const k = ramp(s, 0, 4); day(lerp(0.2, 1, k)); one(lerp(366, 350, k), lerp(150, 80, k), SUN, 11, k); haze(350, 90, 130, 100, k, SUN); far(150); ground(158, '#26304c'); colonnade(L, 112, 162, 56, 36); colonnade(288, R, 162, 56, 36); temple(200, 168, 0.8, now, { glow: 1, door: 0.6 }); incense(134, 172, 0.45, now); gold(200, 194, 9); haze(200, 194, 90, 56, 1); rings(200, 194, 0.9, GOLD, 2, 16, now); const u = ramp(s, 0.6, 6); for (let n = 0; n < 46; n++) { const [a, b, c, d] = RND[n + 110], e = n % 3, t = Math.PI * (0.02 + (n / 45) * 0.96), tx = 200 + Math.cos(t) * (66 + b * 88), ty = 200 + Math.sin(t) * (26 + b * 34), sx = e === 0 ? -60 - a * 90 : e === 1 ? 460 + a * 90 : 120 + a * 160, sy = e === 2 ? 330 + a * 30 : 230 + c * 40, q = cl(u * 1.5 - c * 0.5); folk(lerp(sx, tx, q), lerp(sy, ty, q), 3.8 + d); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
