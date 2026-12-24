// 《法句经》第 26 章（婆罗门品）的画面，全书最后一章。说法和前几章一致：一点光 = 一个人的心，蓝白 未定，红 恶意与贪欲，金 清净的人。
// 这一章每首都在说「谁才配叫婆罗门」，所以主角一直是那点金光；天神 白光；佛陀只画成更大的金光，不画样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { DARK, LEAF, ORA, RED } from './mangala-sutta-kit.js';
import { RND, mod, tools } from './dhammapada-24.js';

export const BEATS = [
  { at: '用力截断水流', set: 'dam', dur: 7, p: {} },
  { at: '在两种法上都到达彼岸', set: 'cross', dur: 7, p: { over: 1 } },
  { at: '此岸、彼岸都不存在', set: 'cross', dur: 7, p: { over: 1, none: 1 } },
  { at: '该做的已经做完', set: 'settled', dur: 7, p: {} },
  { at: '太阳在白天发光', set: 'four', dur: 8, p: {} },
  { at: '日日夜夜都以他的威光闪耀', set: 'daynight', dur: 8, p: {} },
  { at: '把自己的污垢赶走了', set: 'wash', dur: 7, p: {} },
  { at: '不要打婆罗门', set: 'strike', dur: 7, p: {} },
  { at: '害人的心在哪里退下去', set: 'ebb', dur: 7, p: {} },
  { at: '三处都管住了', set: 'gates', dur: 7, p: {} },
  { at: '就像婆罗门礼拜祭火', set: 'altar', dur: 7, p: {} },
  { at: '不是因为盘着发髻', set: 'marks', dur: 7, p: {} },
  { at: '你却在擦洗外面', set: 'pot', dur: 7.5, p: {} },
  { at: '从垃圾堆捡来的布', set: 'rags', dur: 7.5, p: {} },
  { at: '一无所有、什么都不执取的人', set: 'own', dur: 7, p: {} },
  { at: '他割断了皮带', set: 'oxfree', dur: 7.5, p: {} },
  { at: '拔起了门闩', set: 'bar', dur: 7.5, p: {} },
  { at: '忍耐的力量就是他的军队', set: 'army', dur: 7.5, p: {} },
  { at: '最后一个身体', set: 'last', dur: 7, p: {} },
  { at: '像针尖上的芥子', set: 'needle', dur: 7, p: {} },
  { at: '放下了重担', set: 'burden', dur: 7, p: {} },
  { at: '懂得什么是道', set: 'fork', dur: 7, p: {} },
  { at: '不恋家，欲求很少', set: 'between', dur: 7, p: {} },
  { at: '他都放下棍子', set: 'weapons', dur: 7, p: {} },
  { at: '在拿棍子的人当中他很平静', set: 'spears', dur: 7, p: {} },
  { at: '像芥子从针尖上掉下去', set: 'four4', dur: 7, p: {} },
  { at: '他说话不粗暴', set: 'gentle', dur: 7, p: {} },
  { at: '只要别人没给，他就不拿', set: 'notgiven', dur: 8, p: {} },
  { at: '对来世都没有渴望', set: 'worlds', dur: 7, p: {} },
  { at: '深入了不死之境', set: 'plunge', dur: 7, p: {} },
  { at: '越过了福与恶这两种执著', set: 'both', dur: 7, p: {} },
  { at: '他像月亮一样无垢', set: 'clear', dur: 7.5, p: {} },
  { at: '泥泞的、难走的路', set: 'mud', dur: 7.5, p: {} },
  { at: '他舍弃了欲乐，出家游行', set: 'leave', dur: 7.5, p: {} },
  { at: '越过了天上的束缚', set: 'bonds', dur: 7, p: {} },
  { at: '变得清凉', set: 'cool', dur: 7, p: {} },
  { at: '众生的死去和投生', set: 'births', dur: 8, p: {} },
  { at: '都不知道他去了哪里', set: 'gone', dur: 8, p: {} },
  { at: '前面、后面、中间都一无所有', set: 'empty', dur: 7, p: {} },
  { at: '像公牛一样高贵', set: 'bull', dur: 7, p: {} },
  { at: '又到达了出生的终点', set: 'end', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.cross = { over: 0, none: 0 };

const sets = (K0) => {
  const K = tools(K0), { g, at, banks, bird, bowl, bundle, buddha, curve, dawn, deer, deva, dim, ell, fill, flame, flower, glow, ground, hills, hut, ink, jar, lamp, light, mind, moon, part, path, rays, ring, river, rope, seg, shape, sky, steps, thorns, tree, trunk, vine } = K, { ox, sun } = props(K0);
  const W = '#7a5636', WE = '244,204,150';
  const tuft = (x, y, k, c = LEAF) => { for (const m of [-1, 0, 1]) seg(x, y, x + m * 4 * k, y - 9 * k, c, 0.6, 1.1); };
  const tufts = (y0, y1, m = 40, c = LEAF) => { for (let n = 0; n < m; n++) { const [a, b, z] = RND[n + 150]; tuft(L + a * 1240, y0 + b * (y1 - y0), 0.7 + z * 0.5, c); } };
  const road = (y0, y1, c = 'rgba(110,92,58,0.42)') => { path([[L, y0], [R, y0], [R, y1], [L, y1]]); g.closePath(); fill(c); for (const y of [y0, y1]) seg(L, y, R, y, GOLD, 0.45, 1.1); };
  const skin = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-14, -30], [-30, -38, -34, -24], [-22, -16, -22, 0], [-24, 16, -36, 26], [-24, 34, -14, 24], [0, 32, 14, 24], [24, 34, 36, 26], [24, 16, 22, 0], [22, -16, 34, -24], [30, -38, 14, -30], [6, -40, 0, -46], [-6, -40, -14, -30]]); g.closePath(); fill('#3a2f34'); ink(WE, 1, 1.5); for (let n = 0; n < 9; n++) { ell(-12 + (n % 3) * 12, -16 + Math.floor(n / 3) * 14, 2.2, 1.8); fill(`rgba(${LAMP},0.85)`); } });
  /** 一根朝上的铁针，针尖在 (x, y) */
  const needle = (x, y, h, now) => { path([[x, y], [x + 5, y + h * 0.35], [x + 7, y + h], [x - 7, y + h], [x - 5, y + h * 0.35]]); g.closePath(); fill('#8fa0c8'); ink(LAMP, 1, 1.5); seg(x - 1.5, y + 16, x - 3, y + h - 4, '255,255,255', 0.7, 1.4); };
  const spear = (x, y, rot, len, c = WE) => at(x, y, rot, () => { seg(0, 0, -len, 0, c, 1, 3); path([[20, 0], [3, -6], [-3, 0], [3, 6]]); g.closePath(); fill('#c9d4ee'); ink(LAMP, 1, 1.2); });
  const crowd = (x, y, m, c, a, now) => { for (let n = 0; n < m; n++) { const [p, q] = RND[mod(n + Math.round(x), 400)]; light(x + (p - 0.5) * 66, y + (q - 0.5) * 26, 5.4, c, a * (0.9 + 0.1 * Math.sin(now * 2 + n))); } };
  /** 一座有棱有角的山，山脚在 y，宽 w 高 h */
  const crag = (x, y, w, h) => { const T = [[-1, 0], [-0.72, -0.24], [-0.55, -0.3], [-0.34, -0.66], [-0.2, -0.7], [0, -1], [0.16, -0.82], [0.3, -0.76], [0.5, -0.4], [0.7, -0.32], [1, 0]].map(([a, b]) => [x + a * w, y + b * h]); path(T); g.closePath(); fill('#26345b'); path(T); ink(LAMP, 0.95, 1.6); g.save(); path(T); g.closePath(); g.clip(); path([[x, y - h], [x - w * 0.08, y - h * 0.6], [x + w * 0.06, y - h * 0.3], [x - w * 0.04, y], [x + w, y], [x + w, y - h]]); g.closePath(); fill('rgba(9,14,30,0.4)'); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 60], px = x + (a * 2 - 1) * w, py = y - b * h * 0.9; path([[px, py], [px + w * 0.09, py + 5], [px + w * (0.1 + c * 0.05), py + h * 0.14]]); ink(PALE, 0.4, 1); } g.restore(); };
  /** 弓形的老琴（古印度的弧形竖琴） */
  const harp = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-34, 2], [-34, 24, -8, 24], [10, 24, 14, 6], [-10, 10, -34, 2]]); g.closePath(); fill('#7a4a30'); ink('255,226,170', 1, 1.6); shape([[8, 14], [34, 12, 34, -20], [34, -32, 24, -36]]); ink('24,18,20', 1, 7); shape([[8, 14], [34, 12, 34, -20], [34, -32, 24, -36]]); ink('226,190,130', 1, 4.6); for (let n = 0; n < 6; n++) { const q = n / 5; seg(-28 + n * 6, 5 + n * 0.6, 33 - (1 - q) * 5, lerp(-34, -4, q), LAMP, 1, 1.1); } for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); for (const e of [0]) { g.beginPath(); g.arc(-4, -8, 26 + t * 22, -2.7 + e, -1.9 + e); ink('255,226,170', 0.8 * (1 - t), 1.4); } } });

  return {
    dam({ s, now }) {
      sky(0.8); hills(118, 0.7); ground(120, '#1b2745'); const k = ramp(s, 0.6, 3), dry = ramp(s, 2.6, 6);
      river(150, 228, now, { v: lerp(110, 24, k), x1: 214, c: '#4a2a44', line: '244,160,150' });
      g.fillStyle = '#2a2530'; g.fillRect(214, 150, R, 78); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n], x = 226 + a * 590, y = 156 + b * 66; path([[x, y], [x + 8 + c * 8, y + 4], [x + 5, y + 11]]); ink('170,140,130', 0.6 * dry, 1); } if (dry < 0.98) dim(1 - dry, () => river(150 + 34 * dry, 228 - 34 * dry, now, { v: 110, x0: 214, c: '#4a2a44', line: '244,160,150' })); for (const y of [150, 228]) seg(214, y, R, y, PALE, 0.7, 1.3);
      // 一根根木桩砸下去，再堆石头
      for (let n = 0; n < 7; n++) { const q = ramp(s, 0.4 + n * 0.3, 1.1 + n * 0.3), y = lerp(-60, 146 + n * 11, q * q); shape([[196, y + 34], [197, y - 26], [205, y - 34], [213, y - 26], [214, y + 34]]); g.closePath(); fill(W); ink(WE, 1, 1.4); } for (let n = 0; n < 9; n++) { const q = ramp(s, 2 + n * 0.14, 2.8 + n * 0.14); if (q > 0) { ell(228 + (n % 2) * 13, lerp(20, 154 + n * 9, q * q), 12, 9, n); fill('#33426b'); ink(LAMP, 1, 1.3); } }
      mind(268, 104, 11.5, now, { gold: 0.4 + 0.6 * dry }); rays(268, 104, 19, 35, now, ramp(s, 5, 6.8));
    },
    cross({ s, now, p, B }) {
      sky(1); hills(150, 0.8 * (1 - p.none)); const o = p.over; river(150, 330, now, { v: lerp(24, 6, p.none) }); banks(now, 96, 312, 158, { a: 1 - p.none });
      const x = lerp(lerp(66, 338, o), 200, p.none), y = lerp(lerp(140, 138, o) + Math.sin(Math.PI * o) * 46, 188, p.none);
      if (!B.p.none) { for (let n = 0; n < 3; n++) { const c = ramp(s, 2 + n * 0.5, 2.8 + n * 0.5), px = 34 + n * 24; shape([[px - 4, 188 + n * 8], [px - 3, 164 + n * 8], [px + 3, 164 + n * 8], [px + 4, 188 + n * 8]]); g.closePath(); fill(W); ink(WE, 1, 1.2); path(c < 0.5 ? curve(px, 170 + n * 8, (px + x) / 2, 206, x, y + 4) : curve(px, 170 + n * 8, px + 18, 196 + n * 8, px + 40, 192 + n * 9)); ink(RED, c < 0.5 ? 1 : 0.75, 2.6); }
        if (o > 0.12 && o < 0.92) { for (let n = -3; n <= 3; n++) seg(x - 30 + Math.abs(n) * 2, y + 14 + n * 2.6, x + 30 - Math.abs(n) * 2, y + 14 + n * 2.6, WE, 1, 2.6); } }
      if (p.none > 0.05) for (let n = 0; n < 5; n++) { const t = mod(now * 0.1 + n / 5, 1); for (const e of [-1, 1]) seg(x + e * (34 + t * 60), y + 14 + n * 17, x + e * (80 + t * 170), y + 14 + n * 17, GOLD, 0.8 * Math.sin(Math.PI * t) * p.none, 1.8); } mind(x, y, 12, now, { gold: 0.35 + 0.65 * o }); rays(x, y, 20, 34 + 14 * p.none, now, Math.max(p.none, ramp(o, 0.9, 1)));
    },
    settled({ s, now }) {
      sky(1); hills(204, 0.6); ground(206); const k = ramp(s, 0.4, 5.4), X = 200; tree(X, 212, 1.75, now, 0.8); for (const x of [-250, -70, 460, 640]) tree(x, 210, 1.4, now, 0.4, x & 1);
      for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n], x = 60 + a * 280 + Math.sin(now * 2 + n) * 9 * (1 - k), y = lerp(70 + b * 160, 238 + b * 22, ease(cl(k * 1.5 - c * 0.5))); ell(x, y, 1.6 + c * 1.6, 1.4 + c); fill(`rgba(214,180,150,${lerp(0.9, 0.45, k)})`); }
      ell(X, 236, 42, 9); fill('#4a432f'); ink('226,196,130', 1, 1.5); for (let n = -6; n <= 6; n++) seg(X + n * 5.4, 230, X + n * 6.4, 242, '226,196,130', 0.6, 1); mind(X, 214, 13, now, { gold: 0.3 + 0.7 * k }); rays(X, 214, 22, 46, now, ramp(s, 4, 6.6), GOLD, 26);
    },
    four({ s, now }) {
      const on = [0, 1, 2, 3].map((n) => ramp(s, 0.2 + n * 1.7, 1.4 + n * 1.7)); sky(0.9); { const q = g.createLinearGradient(L, 0, 118, 0); q.addColorStop(0, `rgba(196,146,92,${0.75 * on[0]})`); q.addColorStop(0.75, `rgba(150,120,100,${0.6 * on[0]})`); q.addColorStop(1, 'rgba(60,70,110,0)'); g.fillStyle = q; g.fillRect(L, -400, 118 - L, 900); } hills(206, 0.6); ground(208);
      dim(0.2 + 0.8 * on[0], () => sun(50, 104, 21, now)); dim(0.25 + 0.75 * on[1], () => at(150, 104, 0, () => { g.scale(1.35, 1.35); moon(0, 0, 1); }));
      // 武士的铠甲：一片片牛皮缀成，平搭在横杆上，圆盾分开靠在架脚
      dim(0.3 + 0.7 * on[2], () => { glow(250, 130, 60, 80, ORA, 0.5 * on[2]); for (const e of [212, 288]) seg(e, 92, e, 210, WE, 1, 3.4); seg(204, 100, 296, 100, WE, 1, 4); path([[222, 100], [278, 100], [278, 158], [264, 164], [250, 159], [236, 164], [222, 158]]); g.closePath(); fill('#5d3f2a'); ink('255,226,158', 1, 1.8); g.save(); g.clip(); for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { g.beginPath(); g.arc(220 + c * 9 + (r % 2) * 4.5, 104 + r * 11, 5, 0, Math.PI); ink('255,226,158', 0.9, 1.3); } g.restore(); ell(222, 190, 17, 21); fill('#7a5230'); ink('255,226,158', 1, 2); ell(222, 190, 5, 6.4); fill('#c9973f'); ink('255,240,200', 1, 1.2); for (let n = 0; n < 5; n++) { const t = now * 0.5 + n * 1.3; const q = (0.5 + 0.5 * Math.sin(t * 2)) * on[2]; seg(232 + n * 9, 108 + (n % 2) * 26 - 5 * q, 232 + n * 9, 108 + (n % 2) * 26 + 5 * q, '255,255,255', q, 1.4); } });
      ell(350, 206, 30, 6); fill('#4a432f'); ink('226,196,130', 1, 1.2); mind(350, 176, 11, now, { gold: on[3] }); rays(350, 176, 19, 42, now, on[3], GOLD, 24);
    },
    daynight({ s, now }) {
      const t = now * 0.42, d = 0.5 + 0.5 * Math.cos(t); sky(1 - d * 0.9); dawn(d); hills(212, 0.7); ground(214); const X = 200, Y = 128, a0 = t + Math.PI / 2; g.save(); g.beginPath(); g.rect(L, -400, R - L, 610); g.clip(); { const sx = X - Math.cos(a0) * 168, sy = 226 - Math.sin(a0) * 186; if (sy < 230) sun(sx, sy, 15, now); const mx = X + Math.cos(a0) * 168, my = 226 + Math.sin(a0) * 186; if (my < 250) moon(mx, my, 1); } g.restore();
      for (const [x, z] of [[-280, 1.5], [-110, 1.3], [40, 1], [364, 1.05], [510, 1.4], [680, 1.5]]) tree(x, 220, z, now, 0.5 + 0.5 * d, x & 1); shape([[X - 40, 218], [X - 34, 196, X - 30, 192], [X + 30, 192], [X + 34, 196, X + 40, 218]]); g.closePath(); fill('#33426b'); ink(GOLD, 1, 1.6);
      glow(X, Y, 180, 150, GOLD, 0.6 * ramp(s, 0, 3)); buddha(X, Y, now, lerp(1.1, 1.9, ramp(s, 0, 4)));
    },
    wash({ s, now }) {
      sky(1); hills(134, 0.7); river(136, 330, now, { v: 44 }); tree(60, 140, 1.3, now, 0.8); tree(480, 140, 1.4, now, 0.7, 1); tree(-200, 140, 1.5, now, 0.7); const c = ramp(s, 0.8, 5.6), X = 160, Y = 184;
      for (let n = 0; n < 14; n++) { const [a, b, z] = RND[n + 40], k = ramp(s, 0.6 + n * 0.26, 3.6 + n * 0.26), t = (n / 14) * TAU, x = lerp(X + Math.cos(t) * (12 + b * 10), 250 + n * 40, k * k), y = lerp(Y + Math.sin(t) * (11 + b * 9), 196 + (n % 4) * 13, k); ell(x, y, 8 + z * 4, 6 + b * 3, t); fill('#4a2c26'); ink('214,150,120', 1, 1.4); if (k > 0.1) for (const e of [0, 5]) seg(x - 20 - e * 2, y + 6 + e, x - 9, y + 6 + e, LAMP, 0.6, 1.2); }
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); ell(X, Y + 20, 22 + t * 60, 6 + t * 14); ink(LAMP, 0.9 * (1 - t), 1.6); } mind(X, Y, 12.5, now, { red: 0.25 * (1 - c), gold: c }); rays(X, Y, 21, 42, now, ramp(s, 5, 6.8));
    },
    strike({ s, now }) {
      sky(0.8); hills(212, 0.6); ground(214); const X = 250, Y = 184, h = ramp(s, 1.2, 1.9), back = ramp(s, 3.2, 5.6), hit = ramp(s, 1.8, 2) * (1 - ramp(s, 2.6, 3.4)), rot = lerp(lerp(-1.25, -0.06, h), 0.95, back);
      glow(92, 168, 70, 70, RED, 0.6 * (1 - back)); mind(92, 178, 11, now, { red: 0.95 * (1 - back * 0.9) }); if (back < 0.6) for (let n = 0; n < 10; n++) { const a = Math.PI + (n / 9) * Math.PI; seg(92 + Math.cos(a) * 18, 178 + Math.sin(a) * 18, 92 + Math.cos(a) * (28 + 5 * Math.sin(now * 5 + n)), 178 + Math.sin(a) * (28 + 5 * Math.sin(now * 5 + n)), RED, 0.9 * (1 - back), 2); }
      at(lerp(106, 104, back), lerp(170, 206, back), back > 0.5 ? lerp(rot, 0.08, ramp(back, 0.5, 1)) : rot, () => { shape([[0, -4], [66, -8, 136, -6], [142, 0, 136, 7], [66, 7, 0, 4]]); g.closePath(); fill(W); ink(WE, 1, 1.6); for (const q of [40, 84]) { ell(q, 0, 4, 3); ink(WE, 0.8, 1); } });
      if (hit > 0.01) for (let n = 0; n < 9; n++) { const a = -2.7 + n * 0.28; seg(X + Math.cos(a) * 18, Y - 10 + Math.sin(a) * 18, X + Math.cos(a) * 38, Y - 10 + Math.sin(a) * 38, '255,200,170', hit, 2.4); }
      const calm = ramp(s, 3, 6); for (let n = 0; n < 3; n++) { const t = mod(now * 0.13 + n / 3, 1); g.beginPath(); g.arc(X, Y, 24 + t * 130, Math.PI - 0.55, Math.PI + 0.55); ink(GOLD, 0.8 * Math.sin(Math.PI * t) * calm, 1.8); } mind(X, Y, 13, now, { gold: 1 }); rays(X, Y, 22, 38, now, 0.5 + 0.5 * calm);
    },
    ebb({ s, now }) {
      sky(0.9); const k = ramp(s, 0.8, 6), e = lerp(150, 236, k); hills(116, 0.7); ground(118, '#2a2834'); tufts(126, 220, 44);
      const P = [[56, 150], [120, 178], [186, 146], [262, 182], [334, 154], [92, 214], [226, 218], [318, 220], [-90, 170], [-210, 150], [470, 170], [590, 150], [700, 180]]; P.forEach(([x, y], n) => { const f = cl((e - y - 2) / 26); if (f > 0) { mind(x, y, 7, now + n, { gold: f, a: f }); } });
      // 红的潮水往下退，露出来的地方静下来
      const Yl = (x, n) => e + Math.sin(x * 0.03 + now * 1.6 + n) * lerp(9, 3, k) + Math.sin(x * 0.011 - now) * 5; const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, Yl(x, 0)]); path(pts); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill('rgba(96,28,40,0.95)'); for (let n = 0; n < 9; n++) { path(pts.map(([x]) => [x, Yl(x, n * 0.6) + n * (6 + n)])); ink(n ? RED : '255,190,170', n ? 0.7 - n * 0.06 : 1, n ? 1.4 : 2.4); }
      if (k < 0.95) for (let n = 0; n < 5; n++) seg(60 + n * 70, e + 24, 60 + n * 70, e + 40, '255,190,170', 0.8 * (1 - k), 2);
    },
    gates({ s, now }) {
      sky(0.9); hills(134, 0.6); ground(136, '#16243a'); const X = 200; glow(X, 176, 170, 60, GOLD, 0.3 + 0.3 * ramp(s, 4, 7));
      mind(X, 160, 13, now, { gold: 0.4 + 0.6 * ramp(s, 1, 6) }); rays(X, 160, 22, 40, now, ramp(s, 5, 6.8)); hut(X + 100, 158, 54, 58, 1, now); tree(76, 158, 0.9, now, 0.8);
      // 篱笆上三个口，一个一个关上；外面的红藤进不来
      for (let x = L; x < R; x += 11) { const gap = [92, 200, 308].some((c) => Math.abs(x - c) < 28); if (!gap) { seg(x, 246, x, 196 + (Math.abs(x) % 3) * 4, '150,110,80', 1, 3); } } for (let m = 0; m < 6; m++) for (const [a, b] of [[L, 64], [120, 172], [228, 280], [336, R]]) { const q = [], y = 204 + m * 7.4; for (let x = a; x <= b; x += 5.5) q.push([x, y + Math.cos((x / 11) * Math.PI + m * Math.PI) * 2.4]); path(q); ink('196,150,104', 0.95, 2.4); }
      [92, 200, 308].forEach((c, n) => { const k = ramp(s, 0.6 + n * 1.6, 1.8 + n * 1.6), w = lerp(12, 54, k); for (const e of [-28, 28]) { shape([[c + e - 5, 248], [c + e - 4, 178], [c + e + 4, 178], [c + e + 5, 248]]); g.closePath(); fill(W); ink(WE, 1, 1.5); } const x0 = c - 27; path([[x0, 192], [x0 + w, 192 - (1 - k) * 8], [x0 + w, 244 + (1 - k) * 10], [x0, 244]]); g.closePath(); fill('#5d422c'); ink(k > 0.95 ? GOLD : WE, 1, 2); for (let m = 1; m < 5; m++) seg(x0 + (w * m) / 5, 193, x0 + (w * m) / 5, 245, WE, 0.7, 1.4); seg(x0, 242, x0 + w, 195, WE, 0.9, 1.8);
        vine(curve(c - 40 + n * 20, 300, c + 20, 276, c - 8, lerp(180, 256, k), 26), 1, now, { w: 2.6, gap: 4 }); });
    },
    altar({ s, now }) {
      sky(0.9); hills(218, 0.6); ground(220); const k = ramp(s, 0.8, 4), X = 200; glow(X, 150, 130, 120, ORA, 0.5);
      for (let r = 0; r < 4; r++) { const w = 62 - r * 9, y = 232 - r * 14; for (let c = 0; c < 6; c++) { g.beginPath(); g.rect(X - w + (c * w * 2) / 6, y - 14, (w * 2) / 6, 14); fill((c + r) % 2 ? '#7a4a30' : '#6a3e2a'); ink('255,204,150', 0.95, 1.2); } }
      for (let n = 0; n < 5; n++) { at(X - 16 + n * 8, 176, (n - 2) * 0.35, () => seg(-14, 0, 14, 0, '110,70,44', 1, 5)); } for (const [n, x] of [-18, -9, 0, 9, 18].entries()) flame(X + x, 176, 52 + (n % 2) * 16 + (n === 2 ? 26 : 0), now, n);
      // 长柄木勺，往火里添酥油
      const t = 0.12 + 0.1 * Math.sin(now * 1.2); at(X + 32, 116, t, () => { seg(0, 0, 92, -14, WE, 1, 4); shape([[-18, -6], [-16, 8, 0, 8], [8, 6, 8, -4]]); g.closePath(); fill(W); ink(WE, 1, 1.5); }); for (let n = 0; n < 4; n++) { const q = mod(now * 0.8 + n / 4, 1); ell(X + 18, 124 + q * 30, 1.8, 3.4); fill(`rgba(255,226,158,${1 - q})`); }
      const y = lerp(166, 214, k), x = lerp(60, 92, k); path(curve(60, 166, 66, 200, x, y)); ink(GOLD, 0.4 * k, 1.4); mind(x, y, 12, now, { gold: 0.3 + 0.7 * k }); light(330, 178, 12, GOLD, 1); rays(330, 178, 20, 36, now, 1);
      ell(92, 240, 28, 5); ink(GOLD, 0.6, 1.2);
    },
    marks({ s, now }) {
      sky(0.8); hills(222, 0.6); ground(224); const k = ramp(s, 2.6, 6.2);
      dim(1 - 0.45 * k, () => { // 发髻、羚羊皮、手杖和水罐：都挂在他身边，他还是原来那个颜色
        seg(28, 232, 28, 76, WE, 1, 4); seg(196, 232, 196, 76, WE, 1, 4); seg(20, 78, 204, 78, WE, 1, 4);
        const cx = 66, cy = 128; seg(cx, 78, cx, 100, WE, 0.9, 1.4); for (let n = 0; n < 3; n++) rope(curve(cx - 14 + n * 14, cy + 20, cx - 18 + n * 16, cy + 40, cx - 12 + n * 13, cy + 52 + (n % 2) * 8, 10), '196,140,96', 7); for (let r = 0; r < 4; r++) rope(curve(cx - 33 + r * 7, cy + 14 - r * 11, cx, cy + 27 - r * 11, cx + 33 - r * 7, cy + 14 - r * 11, 14), '196,140,96', 11);
        seg(136, 78, 136, 92, WE, 0.9, 1.4); skin(136, 136, 1); });
      mind(112, 214, 11, now, { a: 0.9 }); for (const x of [60, 160]) K.dash(() => seg(112, 206, x === 60 ? 68 : 136, 182, LAMP, 0.6 * (1 - k), 1.2));
      mind(306, 176, 7 + 7 * k, now, { gold: k }); rays(306, 176, 24, 60, now, ramp(k, 0.4, 1), GOLD, 26); ell(306, 232, 34, 6); ink(GOLD, 0.8 * k, 1.4);
    },
    pot({ s, now }) {
      sky(0.7); hills(232, 0.6); ground(234); const X = 200, cut = ramp(s, 1.6, 4), body = () => { shape([[X - 34, 62], [X - 34, 78, X - 48, 88], [X - 104, 112, X - 96, 172], [X - 86, 226, X - 34, 238], [X + 34, 238], [X + 86, 226, X + 96, 172], [X + 104, 112, X + 48, 88], [X + 34, 78, X + 34, 62]]); g.closePath(); };
      ell(X, 238, 84, 10); fill('rgba(4,7,16,0.8)'); body(); fill('#8a5434'); g.save(); body(); g.clip(); for (let n = 0; n < 8; n++) { ell(X - 46, 150, 40 - n * 5, 62 - n * 8); fill('rgba(255,214,160,0.06)'); } for (let y = 110; y < 230; y += 26) { shape([[X - 110, y], [X, y + 14, X + 110, y]]); ink('255,214,160', 0.55, 1.4); }
      // 剖开一块看里面：全是带刺的藤
      const hole = () => { shape([[X - 6, 104], [X + 50, 100, X + 80, 136], [X + 84, 190, X + 48, 218], [X + 4, 226, X - 26, 206], [X - 44, 150, X - 6, 104]]); g.closePath(); }; dim(cut, () => { hole(); fill('#0a0d1c'); g.save(); hole(); g.clip(); for (let n = 0; n < 9; n++) { const a = RND[n + 11][0], pts = []; for (let q = 0; q <= 1; q += 0.045) pts.push([X - 40 + q * 130, 112 + n * 12 + Math.sin(q * 9 + n * 1.9 + Math.sin(now * 0.7) * 0.2) * (14 + a * 14)]); thorns(pts, n % 3 ? RED : '176,120,110', 1, 1.15); } g.restore(); hole(); ink('255,214,160', 1, 2.2); }); g.restore();
      body(); ink('255,214,160', 1, 2.4); ell(X, 62, 36, 8); fill('#2a1a18'); ink('255,214,160', 1, 2.2);
      // 一块布在外面来回擦，擦得发亮
      const w = Math.sin(now * 2.6), hx = X - 104 + Math.abs(w) * 8, hy = 150 + w * 44; shape([[hx - 22, hy - 16], [hx, hy - 24, hx + 20, hy - 12], [hx + 26, hy + 6, hx + 14, hy + 18], [hx - 8, hy + 24, hx - 24, hy + 12], [hx - 16, hy, hx - 22, hy - 16]]); g.closePath(); fill('#c9d4ee'); ink('255,255,255', 1, 1.4); for (const e of [-6, 4]) seg(hx - 14, hy + e, hx + 12, hy + e + 3, '110,130,180', 0.8, 1.1); mind(hx - 34, hy, 9, now, {}); for (const [n, [a, b]] of [[X - 62, 118], [X - 78, 152], [X - 60, 198]].entries()) { const q = 6 * (0.6 + 0.4 * Math.sin(now * 3 + n * 2)); seg(a - q, b, a + q, b, '255,255,255', 1, 1.4); seg(a, b - q, a, b + q, '255,255,255', 1, 1.4); }
    },
    rags({ s, now }) {
      sky(1); hills(212, 0.6); ground(214); for (const [x, h] of [[-330, 26], [-210, 20], [-90, 26], [20, 22], [384, 24], [500, 20], [620, 26], [740, 22]]) { trunk(x, 222, h, 260, 0.75); } for (let n = 0; n < 16; n++) { ell(L + 30 + n * 82, 6 + (n % 3) * 9, 62, 30); fill('#1b3440'); ink(LEAF, 0.55, 1.2); }
      seg(16, 66, 268, 78, '150,120,110', 1, 7); const x0 = 86, y0 = 76, C = ['#8a5f2b', '#6d4a2a', '#7a4a26', '#9a6c34', '#a07a40', '#84602f'];
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const n = r * 5 + c, k = ramp(s, 0.2 + n * 0.17, 1 + n * 0.17); if (k <= 0) continue; const w = 27, h = 26, sw = Math.sin(now * 1.1 + r * 0.4) * r * 0.9, tx = lerp(x0 + c * w + (RND[n][0] - 0.5) * 90, x0 + c * w + sw, k), ty = lerp(250, y0 + r * h, k); path([[tx, ty], [tx + w, ty + (c % 2)], [tx + w + 1, ty + h], [tx, ty + h - (c % 2)]]); g.closePath(); fill(C[(n * 5 + r) % 6]); ink('244,196,112', 0.9, 1.2); g.save(); g.setLineDash([3, 3]); seg(tx + 3, ty + 4, tx + w - 3, ty + 4, '255,236,190', k, 1); seg(tx + 4, ty + 3, tx + 4, ty + h - 3, '255,236,190', k, 1); g.restore(); }
      const k = ramp(s, 3.4, 6.6); ell(312, 236, 34, 7); fill('#4a432f'); ink('226,196,130', 1, 1.4); mind(312, 214, 10, now, { gold: 0.4 + 0.6 * k }); rays(312, 214, 18, 38, now, k);
    },
    own({ s, now }) {
      sky(0.9); hills(216, 0.6); ground(218); // 左边抱着一堆东西；右边的一样样放掉
      const pile = [[52, 236, 15], [86, 238, 17], [122, 236, 15], [66, 210, 14], [104, 211, 15], [85, 186, 13]]; glow(86, 190, 90, 80, RED, 0.5); pile.forEach(([x, y, r], n) => bundle(x, y, r, ['#6b4a34', '#4a3f5e', '#6a3a3c'][n % 3], [ORA, '196,176,226', RED][n % 3])); jar(150, 238, 40, 1); mind(86, 142, 11, now, { red: 0.8 }); pile.forEach(([x, y, r]) => { path(curve(86, 150, (86 + x) / 2 + (x - 86) * 0.4, (150 + y - r * 1.6) / 2, x, y - r * 1.6)); ink(RED, 1, 2.2); });
      const k = ramp(s, 0.8, 5), X = 300; for (let n = 0; n < 5; n++) { const q = ramp(s, 0.6 + n * 0.75, 2 + n * 0.75), a = Math.PI * (0.12 + n * 0.19); dim(1 - q, () => bundle(X + Math.cos(a) * 40 + q * (n - 2) * 34, 180 + Math.sin(a) * 34 + q * 40, 11)); } mind(X, lerp(180, 150, k), 11 + 3 * k, now, { gold: k }); rays(X, lerp(180, 150, k), 22, 54, now, ramp(s, 4.4, 6.6), GOLD, 26); ell(X, 240, 40, 6); ink(GOLD, 0.7 * k, 1.4);
    },
    oxfree({ s, now }) {
      sky(0.9); hills(196, 0.7); ground(198); tufts(210, 280, 50); const b = [ramp(s, 1.2, 2), ramp(s, 2, 2.8), ramp(s, 2.8, 3.6)], go = ramp(s, 3.4, 7), x = lerp(210, 262, go) + Math.sin(now * 7) * 2 * (1 - go);
      shape([[36, 246], [38, 122], [47, 112], [56, 122], [58, 246]]); g.closePath(); fill(W); ink(WE, 1, 1.8);
      if (go > 0.2) glow(x, 180, 140, 90, GOLD, 0.45 * go); ox(x, 246, 2.05, go > 0.03 && go < 0.97 ? now * 5 : 0.6);
      const nx = x + 66, ny = 166; // 皮带、绳索、链子
      const tie = (n, y0, tx, ty, draw) => { if (b[n] < 0.5) draw(curve(56, y0, (56 + tx) / 2, (y0 + ty) / 2 + 16, tx, ty, 22)); else { draw(curve(56, y0, 74, y0 + 30, 92, y0 + 46 + n * 6, 10)); draw(curve(104 + n * 14, 254 + n * 5, 126 + n * 14, 246 + n * 5, 146 + n * 14, 256 + n * 5, 9)); } };
      tie(0, 136, nx - 8, ny - 14, (p) => { path(p); ink('40,24,20', 1, 9); path(p); ink('190,120,80', 1, 6.4); }); tie(1, 158, nx - 4, ny + 2, (p) => rope(p, '226,196,130', 5)); tie(2, 184, nx, ny + 22, (p) => { p.forEach(([a, c], n) => { if (n % 1 === 0) { ell(a, c, 6, n % 2 ? 2.4 : 4.4, 0.15); ink('186,200,230', 1, 2.2); } }); });
      const f = ramp(s, 3.4, 5); light(x + 36, 92, 10, GOLD, f); rays(x + 36, 92, 17, 30, now, f);
    },
    bar({ s, now }) {
      sky(0.4); const up = ramp(s, 0.6, 2.6), op = ramp(s, 2.8, 6.2); g.fillStyle = '#1b2238'; g.fillRect(L, -200, R - L, 600); for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n], x = L + a * 1240, y = -60 + b * 310; shape([[x, y], [x + 12 + c * 12, y + 4, x + 26 + c * 22, y - 1]]); ink(PALE, 0.3, 1.1); } ground(250);
      g.beginPath(); g.rect(96, 40, 208, 212); fill('#e0b968'); glow(200, 150, 210, 170, GOLD, 0.95 * op); if (op > 0.05) { g.save(); g.beginPath(); g.rect(96, 40, 208, 212); g.clip(); mind(200, 158, 15, now, { gold: 1 }); rays(200, 158, 26, 80, now, op, '255,248,220', 30); g.restore(); }
      for (const e of [-1, 1]) { const w = lerp(104, 22, op), x0 = 200 + e * 104, x1 = x0 - e * w, d = op * 15; path([[x0, 40], [x1, 40 - d * 0.4], [x1, 252 + d], [x0, 252]]); g.closePath(); fill('#5d422c'); ink(WE, 1, 2); for (let n = 1; n < 5; n++) seg(lerp(x0, x1, n / 5), 42, lerp(x0, x1, n / 5), 252 + (d * n) / 5, WE, 0.55, 1.3); for (const y of [78, 214]) seg(x0, y, x1, y + (y > 150 ? d * 0.6 : 0), WE, 0.9, 5); }
      for (const [x, y, w, h] of [[78, 24, 18, 232], [304, 24, 18, 232], [66, 12, 268, 24]]) { g.beginPath(); g.rect(x, y, w, h); fill('#6d4a2c'); ink(WE, 1, 1.8); }
      at(lerp(200, 206, up), lerp(146, 270, ramp(up, 0.55, 1)) - Math.sin(Math.PI * cl(up * 1.4)) * 62, lerp(0, -0.12, up), () => { g.beginPath(); g.rect(-120, -9, 240, 18); fill('#8a6238'); ink('255,232,190', 1, 2.2); seg(-112, -2, 112, -3, '255,232,190', 0.5, 1.2); });
      if (op < 0.2) mind(200, 228, 9, now, {});
    },
    army({ s, now }) {
      sky(0.8); hills(206, 0.6); ground(208); const X = 196, Y = 170, on = ramp(s, 1.6, 5); glow(290, 176, 170, 80, GOLD, 0.5 * on);
      // 背后一排排站着的，是忍下来的力量，不是兵
      for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) { const x = 250 + c * 34 + (r % 2) * 16, y = 146 + r * 27, k = ramp(on, c * 0.05 + r * 0.05, c * 0.05 + r * 0.05 + 0.4); if (k > 0.02) { { g.globalAlpha = k; spear(x + 4, y - 26, -Math.PI / 2, 44); g.globalAlpha = 1; } shape([[x - 13, y + 24], [x - 14, y - 2, x - 7, y - 3], [x + 5, y - 3], [x + 10, y - 2, x + 9, y + 24]]); g.closePath(); g.globalAlpha = k; fill('#6a4c26'); ink('255,226,158', k, 1.5); for (const d of [-6, 1]) seg(x + d, y + 1, x + d, y + 22, '255,226,158', 0.6, 1); g.globalAlpha = 1; } }
      for (let n = 0; n < 9; n++) { const t = mod(now * 0.3 + n / 9, 1), y0 = 96 + (n * 37) % 110, tx = X - 42 + (n % 3) * 5; if (t < 0.55) { const q = t / 0.55; at(lerp(-40, tx, q), lerp(y0, Y + (y0 - 150) * 0.24, q), (Y - y0) * 0.0022, () => { seg(0, 0, -46, 0, RED, 1, 2.6); path([[10, 0], [-3, -5], [-3, 5]]); g.closePath(); fill(`rgb(${RED})`); }); } else { const q = (t - 0.55) / 0.45; at(tx - q * 10, lerp(Y + (y0 - 150) * 0.24, 236, q * q), 1.2 * q, () => dim(1 - q * 0.5, () => { seg(0, 0, -42, 0, RED, 1, 2.4); })); } } for (let n = 0; n < 11; n++) at(38 + n * 11, 240 + (n % 3) * 6, (n % 5 - 2) * 0.13, () => seg(-18, 0, 18, 0, RED, 0.7 * on, 2.2));
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(X, Y, 28 + n * 7, Math.PI - 0.9, Math.PI + 0.9); ink('255,236,190', 0.95 - n * 0.28, 2.2); } mind(X, Y, 14, now, { gold: 1 });
    },
    last({ s, now }) {
      sky(1); hills(150, 0.8); ground(152); path([[L, 236], [340, 196], [R, 196], [R, 226], [340, 226], [L, 306]]); g.closePath(); fill('rgba(110,92,58,0.42)');
      // 一世一只泥罐，前面的都碎了，只剩最后这一只
      const P = [[-340, 1.7], [-250, 1.6], [-160, 1.55], [-76, 1.5], [2, 1.4], [70, 1.3], [132, 1.2], [188, 1.1]]; P.forEach(([x, z], n) => { const y = 252 - (x - 0) * 0.075, k = n < 4 ? 1 : ramp(s, 0.3 + (n - 4) * 0.8, 1 + (n - 4) * 0.8); if (k < 0.5) { jar(x, y, 40 * z, 0.9); light(x, y - 18 * z, 5, GOLD, 0.7); } else { shape([[x - 14 * z, y - 12 * z], [x - 10 * z, y, x, y], [x + 10 * z, y, x + 14 * z, y - 8 * z], [x + 7 * z, y - 15 * z], [x + 1 * z, y - 7 * z], [x - 6 * z, y - 17 * z]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.85, 1.4); for (const [a, b] of [[20, 2], [-22, 4], [26, 8]]) { path([[x + a * z - 5, y + b], [x + a * z, y + b - 7], [x + a * z + 6, y + b]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.8, 1.2); } } });
      const k = ramp(s, 3.4, 6.4), X = 296; glow(X, 190, 120, 110, GOLD, 0.3 + 0.4 * k); jar(X, 232, 78, 1); mind(X, lerp(200, 134, k), 12, now, { gold: 1 }); rays(X, lerp(200, 134, k), 21, 44, now, k);
    },
    needle({ s, now }) {
      sky(0.9); hills(232, 0.5); river(234, 330, now, { v: 6 }); // 左：莲叶上的水珠；右：针尖上的芥子
      const X = 96, Y = 176; shape([[X, Y + 16], [X + 10, 226, X - 4, 270]]); ink(LEAF, 0.95, 4); ell(X, Y, 74, 25); fill('#24535a'); ink('176,226,200', 1, 2); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(X, Y - 2, X + Math.cos(t) * 68, Y + Math.sin(t) * 22, LEAF, 0.6, 1); } for (let n = 0; n < 3; n++) { const t = mod((now + 1) * 0.22 + n / 3, 1), e = n % 2 ? -1 : 1, q = ease(cl(t / 0.6)), dx = X + e * q * 76, dy = t < 0.6 ? Y - 6 + q * 8 : lerp(Y + 2, 240, ((t - 0.6) / 0.4) ** 2); ell(dx, dy, 8, 7.4); fill('rgba(120,168,232,0.95)'); ink('236,244,255', 1, 1.5); }
      const nx = 280, ny = 104; needle(nx, ny, 190, now); for (let n = 0; n < 4; n++) { const t = mod((now + 2) * 0.2 + n / 4, 1), e = n % 2 ? 1 : -1; let x, y; if (t < 0.35) { x = nx + 0; y = lerp(-20, ny - 9, (t / 0.35) ** 2); } else if (t < 0.45) { x = nx + e * 4 * ((t - 0.35) / 0.1); y = ny - 9; } else { const q = (t - 0.45) / 0.55; x = nx + e * (4 + q * 48); y = ny - 9 + q * q * 156 - Math.sin(Math.PI * cl(q * 2)) * 10; } ell(x, y, 9, 8.4); fill('#c98a3a'); ink('255,226,158', 1, 1.6); ell(x - 3, y - 3, 2, 1.6); fill('rgba(255,248,220,0.9)'); }
      const k = ramp(s, 0.6, 5.6); mind(188, 84, 12, now, { gold: k }); rays(188, 84, 20, 40, now, ramp(k, 0.6, 1));
    },
    burden({ s, now }) {
      sky(1); hills(194, 0.7); ground(196); road(226, 252); const walk = ramp(s, 0, 2.6), put = ramp(s, 2.6, 4.2), up = ramp(s, 4, 6.8), x = lerp(70, 178, walk), bx = lerp(x, x - 58, put), by = lerp(196 + Math.abs(Math.sin(now * 3)) * 2 * (1 - put), 240, put * put); steps([[-200, 240], [x - 8, 240]], 1, LAMP, 0.8, 17);
      at(bx, by, 0, () => { bundle(0, 0, 38, '#5d422c', WE); bundle(-20, -50, 17, '#4a3f5e', '196,176,226'); bundle(20, -50, 17, '#6a3a3c', RED); seg(-48, -20, 48, -20, WE, 1, 2.6); seg(-44, -36, 44, -36, WE, 1, 2.6); });
      const ux = lerp(x, 300, up), uy = lerp(lerp(218, 224, walk), 120, up); if (up > 0.02) { path(part(curve(178, 224, 250, 224, 300, 120), up)); ink(GOLD, 0.8, 2); } mind(ux, uy, lerp(9, 14, up), now, { red: 0.3 * (1 - put), gold: up }); rays(ux, uy, 22, 46, now, ramp(up, 0.6, 1)); if (put < 0.4) for (let n = 0; n < 3; n++) seg(x - 24 + n * 24, 96, x - 24 + n * 24, 112, RED, 0.8 * (1 - put * 2.5), 2);
    },
    fork({ s, now }) {
      sky(1); hills(130, 0.8); ground(132); glow(330, 120, 130, 80, GOLD, 0.7); glow(60, 124, 120, 70, '6,8,16', 0.95);
      const lane = (pts, w0, w1, c, e) => { const A = [], B = []; pts.forEach(([x, y], n) => { const w = lerp(w0, w1, n / (pts.length - 1)); A.push([x - w, y]); B.unshift([x + w, y]); }); path([...A, ...B]); g.closePath(); fill(c); ink(e, 0.9, 1.6); }; const Lp = curve(196, 218, 150, 180, 62, 134, 30), Rp = curve(204, 218, 250, 180, 330, 134, 30);
      lane(Lp, 24, 5, '#3a2c30', '176,110,100'); lane(Rp, 24, 5, '#5d5236', GOLD); path([[172, 216], [228, 216], [240, 330], [160, 330]]); g.closePath(); fill('#4a4234'); for (const e of [[172, 216, 160, 330], [228, 216, 240, 330]]) seg(...e, GOLD, 0.7, 1.6);
      for (let n = 0; n < 6; n++) { const q = Lp[7 + n * 4], z = 1.5 - n * 0.2; thorns(curve(q[0] - 34 * z, q[1] + 6, q[0], q[1] - 34 * z, q[0] + 34 * z, q[1] + 6, 12), RED, 1, 0.8 * z + 0.2); } for (let n = 0; n < 5; n++) { const q = Rp[6 + n * 5]; for (const e of [-1, 1]) flower(q[0] + e * (30 - n * 4), q[1] + 2, 7 - n * 0.8, '255,226,158'); }
      const peek = Math.sin(Math.PI * ramp(s, 0.6, 2.8)), go = ramp(s, 2.8, 6.4), q = go > 0 ? Rp[Math.round(go * 26)] : [200 - peek * 26, lerp(250, 222, ramp(s, 0, 1)) - peek * 8]; mind(q[0], q[1] - 8, lerp(12, 8, go), now, { gold: 0.3 + 0.7 * go }); rays(q[0], q[1] - 8, 15, 27, now, ramp(go, 0.6, 1)); if (go > 0.1) steps(Rp.slice(0, Math.round(go * 24)), 1, GOLD, 1, 13);
    },
    between({ s, now }) {
      sky(1); hills(140, 0.8); ground(142); path([[186, 142], [214, 142], [262, 330], [138, 330]]); g.closePath(); fill('#4a4234'); seg(186, 142, 138, 330, GOLD, 0.7, 1.4); seg(214, 142, 262, 330, GOLD, 0.7, 1.4);
      // 左边是村子，右边是修行人的草棚，他从中间走过去
      for (const [x, y, w] of [[-250, 190, 80], [-130, 214, 90], [28, 176, 58], [92, 216, 78]]) hut(x, y, w, w * 1.05, 1, now, x); crowd(60, 238, 7, LAMP, 0.95, now); jar(24, 238, 20, 0.9); crowd(-110, 244, 7, LAMP, 0.9, now);
      for (const [x, y, z] of [[320, 180, 1], [366, 222, 1.35], [500, 200, 1.2], [640, 214, 1.4]]) { for (const e of [-24, 24]) seg(x + e * z, y, x + e * z, y - 24 * z, WE, 1, 3); shape([[x - 38 * z, y - 16 * z], [x - 18 * z, y - 36 * z, x - 8 * z, y - 48 * z], [x + 8 * z, y - 48 * z], [x + 18 * z, y - 36 * z, x + 38 * z, y - 16 * z]]); g.closePath(); fill('#3f4a34'); ink(LEAF, 1, 1.5); for (let n = -7; n <= 7; n++) { seg(x + n * z, y - 46 * z, x + n * 5.2 * z, y - 17 * z, LEAF, 0.6, 1); seg(x + n * 5.2 * z, y - 17 * z, x + n * 5.6 * z, y - 11 * z, LEAF, 0.9, 1.2); } } crowd(318, 236, 7, ORA, 0.95, now); crowd(520, 240, 6, ORA, 0.9, now); tree(400, 186, 1, now, 0.6);
      const k = ramp(s, 0.2, 6.4), y = lerp(262, 158, k); for (let n = 0; n < 17; n++) { const q = 282 - n * 7.4, z = (q - 130) / 150; if (q > y + 13) { ell(200 + (n % 2 ? 8 : -8) * z, q, 4.4 * z, 2.8 * z, n % 2 ? 0.2 : -0.2); fill(`rgba(${GOLD},1)`); } } mind(200, y, lerp(13, 8.5, k), now, { gold: 1 }); rays(200, y, lerp(22, 15, k), lerp(36, 28, k), now, 1);
    },
    weapons({ s, now }) {
      sky(1); hills(166, 0.7); ground(168); for (const [x, z] of [[-300, 1.7], [-140, 1.4], [44, 1.5], [366, 1.4], [520, 1.7], [690, 1.5]]) tree(x, 178, z, now, 0.9, x & 1); tufts(184, 280, 50); const k = ramp(s, 0.3, 2.4), c = ramp(s, 2.6, 6.2);
      deer(lerp(-50, 108, c), 226, 1.15, c < 0.97 ? now * 5 : 0, c > 0.97 ? 0.6 : 0, 1); deer(lerp(470, 296, c), 220, 1.05, c < 0.97 ? now * 5 : 0, 0, -1); bird(lerp(120, 178, c), lerp(20, 226, c), 1.2, now, c < 0.95 ? 1 : 0, 1);
      // 三根打人的木棍，一根接一根放到地上
      const club = (x, y0, y1, r0, r1, h, q) => at(x, lerp(y0, y1, q * q), lerp(r0, r1, q), () => { path([[-h, -3.4], [h * 0.5, -5], [h, -6.4], [h + 4, 0], [h, 6.4], [h * 0.5, 5], [-h, 3.4]]); g.closePath(); fill(W); ink(WE, 1, 1.6); for (const [a, b, v] of [[-0.8, -0.1, -1], [0.05, 0.8, 1.4], [-0.4, 0.3, 1.6]]) seg(h * a, v, h * b, v, WE, 0.45, 0.9); ell(h * 0.42, -1.5, 3.4, 1.9); ink(WE, 0.8, 0.9); });
      club(204, 112, 244, -1, 0.07, 72, k); club(188, 122, 257, 0.9, -0.1, 84, ramp(s, 0.6, 2.7)); club(224, 104, 268, -0.6, 0.03, 66, ramp(s, 0.9, 3));
      mind(200, 160, 13, now, { gold: 0.4 + 0.6 * k }); rays(200, 160, 22, 42, now, ramp(s, 2.4, 5));
    },
    spears({ s, now }) {
      sky(0.6); hills(200, 0.6); ground(202); const X = 200, Y = 170, k = ramp(s, 0.3, 2.4), q = ramp(s, 2.6, 6.4); glow(X, Y, 60 + 90 * q, 50 + 70 * q, GOLD, 0.6);
      for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.39 + [0.1, -0.16, 0.2, -0.08, 0.14, -0.2, 0.06, -0.14][n], r = lerp(210, [128, 112, 134, 118, 126, 140, 116, 132][n], k), x = X + Math.cos(a) * r * 1.15, y = Y + Math.sin(a) * r * 0.62, t = Math.atan2(Y - y, X - x) + [0.14, -0.2, 0.1, 0.12, -0.1, 0.2, -0.12, 0.16][n], j = Math.sin(now * 7 + n) * 1.5; at(x + Math.cos(t) * j, y + Math.sin(t) * j - 3, t, () => { path([[-30, -2.6], [30, -4], [58, -5.6], [62, 0], [58, 5.6], [30, 4], [-30, 2.6]]); g.closePath(); fill(W); ink(WE, 1, 1.5); seg(16, -1, 52, -1.4, WE, 0.5, 0.9); ell(38, 1.4, 3, 1.6); ink(WE, 0.8, 0.8); }); glow(x, y, 26, 24, RED, 0.7); light(x, y, 9, RED, 1); }
      mind(X, Y, 14, now, { gold: 1 }); rays(X, Y, 23, 34 + 14 * q, now, 0.4 + 0.6 * q, GOLD, 24); 
    },
    four4({ s, now }) {
      sky(0.9); hills(236, 0.5); ground(238); const X = 200, ny = 128; needle(X, ny, 130, now); const done = ramp(s, 1, 6.2);
      // 贪、嗔、骄慢、诋毁：四粒红的，一粒一粒从针尖滚下去
      for (let n = 0; n < 4; n++) { const t = s - 0.3 - n * 1.35, e = n % 2 ? 1 : -1; let x = X - 3 + n * 2, y = ny - 14 - n * 21; const lead = Math.min(n, Math.max(0, Math.floor((s - 0.3) / 1.35 + 0.35))); y += lead * 21; if (t > 0) { const q = cl(t / 1.3); x = X + e * (6 + q * (34 + n * 24)); y = ny - 14 + q * q * 124 - Math.sin(Math.PI * cl(q * 1.7)) * 12; } ell(x, y, 10, 9); fill('#6a2422'); ink('244,140,110', 1, 1.6); g.beginPath(); g.arc(x, y, 5.5, 0.4, 1.9); ink('244,140,110', 0.7, 1.1); }
      mind(306, 104, 12.5, now, { red: 0.5 * (1 - done), gold: done }); rays(306, 104, 21, 42, now, ramp(s, 5.4, 7)); for (const x of [-180, 520]) tree(x, 242, 1.6, now, 0.5);
    },
    gentle({ s, now }) {
      sky(1); hills(206, 0.6); ground(208); seg(L, 92, 190, 104, '150,120,110', 1, 9); shape([[110, 100], [150, 70, 210, 62]]); ink('150,120,110', 1, 6); for (let n = 0; n < 22; n++) { const x = L + n * 28 + 10; ell(Math.min(x, 206), 70 + (n % 3) * 12 + (x > 206 ? -10 : 0), 15, 7, n); fill('#24535a'); ink(LEAF, 0.9, 1.2); }
      for (const [n, x] of [36, 74, 128].entries()) bird(x, 90 + n * 1.5, 1.35, now, 0, n === 1 ? -1 : 1); // 鸟停在枝上，没有惊飞
      const X = 122, Y = 194; for (let n = 0; n < 5; n++) { const t = mod(now * 0.15 + n / 5, 1); g.beginPath(); g.arc(X, Y, 24 + t * 230, -0.4, 0.22); ink('255,226,158', 0.95 * Math.sin(Math.PI * t) * ramp(s, 0, 1.5), 3); } const P = [[252, 176], [288, 206], [322, 170], [352, 212], [262, 230], [318, 238]]; P.forEach(([x, y], n) => { const k = ramp(s, 1.4 + n * 0.6, 3 + n * 0.6); mind(x, y, 7 + k * 1.5, now + n, { gold: k * 0.85, a: lerp(0.7, 1, k) }); }); ell(X, 222, 34, 7); fill('#4a432f'); ink('226,196,130', 1, 1.3); mind(X, Y, 13, now, { gold: 1 }); rays(X, Y, 22, 34, now, 1);
    },
    notgiven({ s, now }) {
      sky(1); hills(186, 0.7); ground(188); road(214, 250); const x = lerp(16, 356, ramp(s, 0.2, 7)); for (const q of [-240, -90, 480, 640]) tree(q, 194, 1.5, now, 0.6);
      // 长的短的、小的大的、好的坏的，都摆在路边
      const lit = (cx, f) => { const n = cl(1 - Math.abs(x - cx) / 40); if (n > 0) glow(cx, 178, 44, 44, GOLD, 0.5 * n); f(); }; lit(46, () => { for (const [a, l] of [[34, 104], [48, 104]]) seg(a, 204, a + 8, 204 - l, WE, 1, 5); seg(64, 204, 66, 176, WE, 1, 5); }); lit(112, () => { K.at(108, 194, 0, () => { g.beginPath(); g.arc(0, 0, 8, 0, TAU); ink('255,214,130', 1, 3.4); }); }); lit(170, () => jar(166, 206, 74, 1)); lit(236, () => { for (let n = 0; n < 9; n++) { const b = RND[n + 7][1]; ell(218 + (n % 5) * 9, 202 - Math.floor(n / 5) * 9 - b * 3, 6.4, 5); fill(n % 3 ? '#c9973f' : '#8f9cbc'); ink('255,236,190', 1, 1.2); } }); lit(300, () => { shape([[278, 180], [280, 204, 296, 206], [306, 206], [320, 202, 322, 176], [314, 184], [308, 174], [300, 186], [292, 176], [278, 180]]); g.closePath(); fill('#4a3630'); ink('190,150,130', 1, 1.6); path([[298, 186], [302, 194], [297, 200]]); ink('190,150,130', 1, 1.3); }); lit(362, () => { for (let r = 0; r < 3; r++) { g.beginPath(); g.roundRect(340, 194 - r * 13, 48, 12, 5); fill(['#6b3b4d', '#7d4b3b', '#5a4574'][r]); ink('255,200,180', 1, 1.2); } });
      steps([[-300, 236], [x - 12, 236]], 1, GOLD, 1, 16); mind(x, 224, 12, now, { gold: 1 }); rays(x, 224, 20, 32, now, 1);
    },
    worlds({ s, now }) {
      sky(1); hills(212, 0.6); ground(214); const X = 200, c = [ramp(s, 1, 2.6), ramp(s, 2.8, 4.4)], up = ramp(s, 4, 6.6), Y = lerp(168, 118, up); hut(62, 220, 84, 88, 1, now); crowd(66, 236, 5, LAMP, 0.95, now); hut(-110, 220, 80, 84, 1, now);
      // 右上：来世盼着去的天上，云里一座亮着的屋
      for (const [dx, dy, r] of [[-34, 8, 22], [34, 9, 22], [0, 2, 34]]) { ell(330 + dx, 100 + dy, r, r * 0.46); fill('#24335a'); ink('246,248,255', 0.9, 1.3); } K.hut(330, 94, 52, 54, 1, now); glow(330, 74, 70, 60, '246,248,255', 0.35);
      const th = (k, x0, y0, lx, ly) => { if (k < 0.5) { path(curve(x0, y0, (x0 + X) / 2, (y0 + Y) / 2 + 24, X, Y)); ink(RED, 1, 3); } else { path(curve(x0, y0, lerp((x0 + X) / 2, lx, k), lerp((y0 + Y) / 2 + 24, ly, k), lerp(X, lx, k), lerp(Y, ly + 26, k))); ink(RED, 0.75, 2.8); } }; th(c[0], 98, 196, 122, 212); th(c[1], 308, 112, 296, 160); mind(X, Y, 13, now, { red: 0.4 * (1 - c[1]), gold: c[1] }); rays(X, Y, 22, 46, now, up);
    },
    plunge({ s, now }) {
      sky(1); hills(96, 0.6); const f = ramp(s, 0.6, 6), y = lerp(40, 198, f); g.fillStyle = '#16335c'; g.fillRect(L, 98, R - L, 400); { const q = g.createLinearGradient(0, 110, 0, 280); q.addColorStop(0, 'rgba(231,191,106,0)'); q.addColorStop(1, `rgba(231,191,106,${0.25 + 0.55 * f})`); g.fillStyle = q; g.fillRect(L, 98, R - L, 400); }
      for (let n = 0; n < 12; n++) { const yy = 98 + n * n * 1.7, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, yy + Math.sin(x * 0.04 + now * (1.2 - n * 0.09) + n) * (3 - n * 0.2)]); path(pts); ink(n > 6 ? GOLD : LAMP, n ? 0.6 - n * 0.03 : 1, n ? 1.1 : 2); }
      if (y > 100) { for (let n = 0; n < 4; n++) { const t = mod(now * 0.3 + n / 4, 1); ell(200, 99, 14 + t * 90, 3 + t * 9); ink(LAMP, (1 - t), 1.8); } for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n], q = mod(b + now * 0.25, 1), by = lerp(y - 14, 104, q); ring(200 + (a - 0.5) * 34 * (0.4 + q), by, 2 + c * 3, '255,240,200', 0.9 * (1 - q * 0.5), 1.4); } }
      mind(200, y, 14, now, { gold: 0.5 + 0.5 * f }); rays(200, y, 24, 30 + 60 * f, now, f, '255,236,190', 30);
    },
    both({ s, now }) {
      sky(0.9); hills(222, 0.6); ground(224); const up = ramp(s, 1.2, 6), Y = lerp(208, 84, up), X = 200; glow(X, Y, 100, 90, GOLD, 0.5 * up);
      // 左一堆黑石头，右一堆白石头：数善数恶的都留在地上
      for (const [e, c, l] of [[-1, '#151a2c', '150,120,130'], [1, '#d9e2f6', '255,255,255']]) { glow(X + e * 108, 216, 70, 50, e < 0 ? RED : LAMP, 0.4); for (let n = 0; n < 15; n++) { const r = n < 5 ? 0 : n < 9 ? 1 : n < 12 ? 2 : n < 14 ? 3 : 4, i = n - [0, 5, 9, 12, 14][r], w = 5 - r; ell(X + e * 108 + (i - (w - 1) / 2) * 22, 237 - r * 13.5 + RND[n][1] * 3, 10.5 + RND[n][2] * 4, 7 + RND[n][3] * 3, (RND[n][0] - 0.5) * 0.9); fill(c); ink(l, 1, 1.6); } const k = ramp(s, 1 + (e > 0 ? 1 : 0), 2 + (e > 0 ? 1 : 0)), ex = X + e * 80, ey = 196; if (k < 0.5) { path(curve(ex, ey, X + e * 40, (ey + Y) / 2 + 24, X, Y)); ink(e < 0 ? RED : '214,226,250', 1, 2.8); } else { path(curve(ex, ey, X + e * 56, 214, X + e * 40, 238)); ink(e < 0 ? RED : '214,226,250', 0.9, 2.8); } }
      for (let n = 0; n < 5; n++) seg(X - 16 + n * 8, Y + 26 + (n % 2) * 6, X - 16 + n * 8, Y + 48 + (n % 2) * 8, GOLD, 0.8 * up, 1.6); mind(X, Y, 13, now, { gold: 0.4 + 0.6 * up }); rays(X, Y, 22, 50, now, ramp(up, 0.5, 1), GOLD, 26);
    },
    clear({ s, now }) {
      const k = ramp(s, 0.6, 5.8); sky(1); hills(136, 0.8); at(200, 62, 0, () => { g.scale(1.9, 1.9); moon(0, 0, 0.75 + 0.25 * k); }); glow(200, 62, 170, 120, '246,226,170', 0.4 * k);
      g.fillStyle = `rgb(${[lerp(62, 20, k), lerp(50, 46, k), lerp(48, 92, k)].map(Math.round)})`; g.fillRect(L, 138, R - L, 400); seg(L, 138, R, 138, LAMP, 0.9, 1.4); for (const x of [-200, 30, 372, 560]) tree(x, 142, 1.1, now, 0.5, x & 1);
      // 浑水里的泥慢慢沉底，水清了，月亮整个映出来
      dim(0.15 + 0.85 * k, () => { ell(200, 212, 31, 30); fill('#e9d7a6'); ink('255,244,214', 1, 1.6); for (let n = 0; n < 7; n++) { const w = 4 + 12 * (1 - k); seg(200 - 40, 190 + n * 8 + Math.sin(now + n) * w * 0.3, 200 + 40, 190 + n * 8 + Math.sin(now * 1.3 + n) * w * 0.3, '20,46,92', 0.5, 1.4); } }); glow(200, 212, 120, 70, '246,226,170', 0.5 * k);
      for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n], x = L + 60 + a * 1120 + Math.sin(now * 0.8 + n) * 8 * (1 - k), y = lerp(146 + b * 120, 268 + b * 16, ease(cl(k * 1.4 - c * 0.4))); ell(x, y, 5 + c * 7, 2.4 + c * 2.6); fill(`rgba(120,92,72,${lerp(0.85, 0.5, k)})`); }
      mind(92, 122, 10, now, { gold: k }); rays(92, 122, 17, 30, now, k);
    },
    mud({ s, now }) {
      sky(0.9); hills(132, 0.7); g.fillStyle = '#3a2c28'; g.fillRect(L, 134, R - L, 400); seg(L, 134, R, 134, '190,150,130', 0.9, 1.4); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n], x = L + a * 700, y = 146 + b * 130; ell(x, y, 16 + c * 26, 3 + c * 4); if (n % 3) { ink('190,150,130', 0.5, 1.2); } else { fill('#4e5a78'); ink(LAMP, 0.7, 1); } }
      shape([[262, 134], [250, 176, 274, 204], [286, 250, 270, 330], [R, 330], [R, 134]]); g.closePath(); fill('#2a3a4a'); ink(GOLD, 1, 2); glow(360, 140, 150, 110, GOLD, 0.5); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 80]; tuft(296 + a * 510, 150 + b * 120, 0.9 + c * 0.4); } tree(362, 150, 1.05, now, 1); tree(560, 146, 1.4, now, 1, 1);
      const k = ramp(s, 0.1, 6.4), x = lerp(24, 322, k), firm = ramp(x, 256, 292), hop = Math.abs(Math.sin(k * 22)) * 8 * (1 - firm), y = lerp(208, 196, firm) - hop; for (let n = 0; n < 12; n++) { const px = -20 + n * 24; if (px > x - 12 || px > 256) continue; ell(px, 224 + (n % 2) * 9, 9, 4.6); fill('#140d10'); ink('214,170,140', 1, 1.4); } if (firm < 1) for (let n = 0; n < 7; n++) { const a = Math.PI * (0.1 + n * 0.13); ell(x + Math.cos(a) * 13, y + 8 + Math.sin(a) * 9, 4.4, 3.4); fill('#6a4c3c'); ink('214,170,140', 1 - firm, 1); }
      mind(x, y, 12, now, { gold: 0.35 + 0.65 * firm }); rays(x, y, 20, 42, now, firm);
    },
    leave({ s, now }) {
      sky(1); hills(150, 0.9); ground(152); crag(292, 152, 104, 92); crag(-120, 152, 120, 60); crag(540, 152, 130, 78);
      const Q = curve(112, 246, 330, 252, 304, 156, 40), A = [], B = []; Q.forEach(([x, y], n) => { const w = lerp(20, 3, n / 40); A.push([x, y - w * 0.8]); B.unshift([x + w * 0.4, y + w * 0.8]); }); path([...A, ...B]); g.closePath(); fill('#5a4e3a'); ink(GOLD, 0.8, 1.4);
      const k = ramp(s, 0.6, 7); hut(76, 246, 118, 128, 1 - 0.55 * k, now); for (const [x, y, w] of [[-90, 230, 90], [-210, 240, 96]]) hut(x, y, w, w, 0.7, now, x); for (const [n, x] of [22, 34].entries()) light(x, 252, 4.6, n ? ORA : LAMP, 1); jar(142, 250, 30, 0.95); for (const x of [470, 640]) tree(x, 160, 1.5, now, 0.6);
      const n = Math.round(lerp(0, 34, k)), [x, y] = Q[n]; steps(Q.slice(0, Math.max(2, n - 1)), 1, GOLD, 1, 14); mind(x, y - 10, lerp(12, 8, k), now, { gold: 0.4 + 0.6 * k }); rays(x, y - 10, lerp(20, 14, k), lerp(34, 27, k), now, ramp(k, 0.3, 0.8));
    },
    bonds({ s, now }) {
      sky(1); hills(226, 0.6); ground(228); const X = 200, a = ramp(s, 1, 2.2), b = ramp(s, 2.8, 4), free = ramp(s, 4, 6.6), Y = 138; glow(X, Y, 60 + 120 * free, 50 + 100 * free, GOLD, 0.6);
      for (const [dx, dy, r] of [[-60, 10, 34], [60, 12, 36], [-118, 16, 26], [120, 18, 26], [0, 2, 52]]) { ell(X + dx, 24 + dy, r, r * 0.46); fill('#2c3b68'); ink('246,248,255', 1, 1.5); } for (const [x, y, k] of [[X - 104, 22, 0.75], [X - 42, 2, 0.5], [X + 74, 14, 0.62]]) deva(x, y, now, k, 1);
      shape([[X - 14, 250], [X - 10, 220], [X + 10, 220], [X + 14, 250]]); g.closePath(); fill(W); ink(WE, 1, 1.6); hut(60, 234, 76, 80, 1, now); hut(342, 234, 76, 80, 1, now, 1);
      if (a < 0.5) rope(curve(X, 222, X + 8, 190, X, Y + 8, 8), '214,150,110', 6); else { rope(curve(X, 222, X + 16, 206, X + 46, 238, 9), '214,150,110', 6); } if (b < 0.5) rope(curve(X, 46, X - 8, 90, X, Y - 8, 8), '226,234,252', 6); else rope(curve(X, 46, X + 4, 62, X + Math.sin(now * 1.5) * 6, 84, 6), '226,234,252', 6);
      mind(X, Y, 14, now, { gold: 0.3 + 0.7 * free }); rays(X, Y, 23, 58, now, free, GOLD, 28);
    },
    cool({ s, now }) {
      sky(1); hills(214, 0.6); ground(216); const k = ramp(s, 0.8, 5.4), X = 200, h = 1 - k; glow(X, 170, 170, 110, RED, 0.55 * h); // 左边喜好的火、右边厌恶的火，都熄了
      for (const [x, c] of [[78, 0], [322, 3]]) { for (let n = 0; n < 5; n++) at(x - 24 + n * 12, 232, (n - 2) * 0.3, () => seg(-20, 0, 20, 0, h > 0.4 ? '150,90,60' : '96,92,110', 1, 6)); for (let n = 0; n < 6; n++) flame(x - 30 + n * 12, 230, (52 + (n % 3) * 24) * h, now, n + c); if (k > 0.5) K.smoke(x, 224, (k - 0.5) * 1.6, now, c, 60); }
      for (let n = 0; n < 5; n++) { for (const y of [84, 128, 178]) { const x0 = L + mod(n * 250 + now * 26 + y * 3, 1240), q = []; for (let d = 0; d < 120; d += 8) q.push([x0 + d, y + n * 6 + Math.sin((x0 + d) * 0.03 + n) * 5]); path(q); ink(LAMP, 0.55 * k, 1.5); } } for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n], q = cl(k * 2 - c); if (q > 0) { ell(L + a * 1240, 226 + b * 50, 2.6 * q, 2.6 * q); fill(`rgba(${LAMP},0.85)`); } }
      const y = lerp(190, 142, k); mind(X, y, 14, now, { red: 0.5 * h, gold: k }); rays(X, y, 23, 50, now, ramp(k, 0.6, 1), '232,240,255', 26);
    },
    births({ s, now }) {
      sky(1); hills(152, 0.7); ground(154); // 高处一点金光看着；底下一盏熄了，别处一盏亮起
      crag(200, 172, 100, 86); mind(200, 72, 13, now, { gold: 1 }); rays(200, 72, 22, 44, now, ramp(s, 0, 4), GOLD, 24);
      const S = Array.from({ length: 26 }, (_, n) => [L + 30 + ((n * 487) % 1190), 184 + (n * 29) % 76]).concat([[52, 196], [124, 226], [196, 196], [270, 232], [346, 200], [84, 252], [236, 256], [330, 254]]); S.forEach(([x, y], n) => { const t = mod(now * 0.13 + n * 0.283, 1), [tx, ty] = S[(n + 3) % S.length], near = Math.abs(tx - x) < 260; ring(x, y, 8, PALE, 0.75, 1.3); if (t < 0.5) light(x, y, 7, n % 4 === 0 ? RED : n % 4 === 1 ? GOLD : LAMP, Math.sin(Math.PI * cl(t * 2)) ** 0.5); else if (near) { const q = (t - 0.5) * 2, c = curve(x, y, (x + tx) / 2, Math.min(y, ty) - 46, tx, ty, 20); path(part(c, q)); ink(LAMP, 0.6 * (1 - q * 0.6), 1.4); const p = c[Math.round(q * 20)]; light(p[0], p[1], 3.6, LAMP, 0.95); } });
    },
    gone({ s, now }) {
      sky(1); hills(226, 0.6); ground(228); const k = ramp(s, 1, 4.6), X = 200; // 天神在上、乐神在旁、人在下，都往中间找；中间什么也没有
      for (const [n, x] of [62, 200, 338].entries()) { deva(x, 40, now + n, 0.95, 1); } harp(52, 142, 1.35, now); harp(338, 142, 1.35, now + 2); light(40, 112, 8, '236,196,216', 1); light(326, 112, 8, '236,196,216', 1); hut(-60, 234, 74, 78, 1, now); hut(470, 234, 74, 78, 1, now); for (const [n, x] of [70, 116, 162, 238, 284, 330].entries()) light(x, 236 + (n % 2) * 9, 7, LAMP, 1);
      const seek = [[62, 58, 150, 112], [338, 58, 250, 112], [200, 60, 200, 100], [84, 132, 142, 142], [304, 132, 258, 142], [116, 226, 156, 178], [284, 226, 244, 178]], q = ramp(s, 3.4, 6.4); g.save(); g.setLineDash([4, 6]); g.lineDashOffset = -now * 12; for (const [a, b, c, d] of seek) seg(a, b, lerp(a, c, q), lerp(b, d, q), LAMP, 0.85 * q, 1.6); g.restore();
      steps([[150, 206], [196, 166]], 1, GOLD, 0.95 * (1 - k * 0.35), 12); mind(X, lerp(158, 138, k), 13 * (1 - k * 0.4), now, { gold: 1, a: 1 - k }); if (k > 0.02 && k < 0.99) for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; seg(X + Math.cos(t) * (16 + k * 34), 138 + Math.sin(t) * (16 + k * 34), X + Math.cos(t) * (22 + k * 48), 138 + Math.sin(t) * (22 + k * 48), GOLD, 1 - k, 1.4); }
    },
    empty({ s, now }) {
      sky(1); hills(206, 0.5); ground(208); road(222, 250); const X = [322, 78, 200]; // 前面、后面、中间，一处一处空掉
      X.forEach((x, n) => { const k = ramp(s, 0.6 + n * 1.5, 1.9 + n * 1.5); dim(1 - k, () => { bundle(x - 20, 226 + k * 12, 17, '#6b4a34'); jar(x + 22, 228 + k * 12, 48, 1); bundle(x + 2, 200 + k * 12, 12, '#4a3f5e', '196,176,226'); }); for (let m = 0; m < 14; m++) { if (k <= 0 || k >= 1) break; const [a, b] = RND[m + n * 14]; ell(x + (a - 0.5) * 80, 220 - b * 40 - k * 60, 2, 2); fill(`rgba(${GOLD},${1 - k})`); } if (k > 0.5) { ell(x, 236, 40, 7); ink(GOLD, 0.45, 1.3); } });
      const q = ramp(s, 4.4, 6.8); mind(200, 146, 12 + 2 * q, now, { gold: 0.4 + 0.6 * q }); rays(200, 146, 23, 30 + 54 * q, now, q, GOLD, 30); glow(200, 146, 300 * q, 130 * q, GOLD, 0.4 * q);
    },
    bull({ s, now }) {
      sky(0.8); const k = ramp(s, 0.4, 5); dawn(0.75 * k); glow(214, 130, 190, 150, GOLD, 0.8 * k); hills(210, 0.8); const H = (x) => 216 + ((x - 200) / 26) ** 2 * 0.36, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, Math.min(H(x), 300)]); path(pts); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('#16203c'); path(pts); ink(GOLD, 1, 2); for (let n = 0; n < 44; n++) { const [a, b] = RND[n], x = 20 + a * 360; tuft(x, H(x) + 8 + b * 40, 1, GOLD); }
      for (let n = 0; n < 26; n++) { const t = Math.PI * (1 + n / 25), r0 = 150, r1 = 168 + (n % 2) * 26 * k; seg(204 + Math.cos(t) * r0, 200 + Math.sin(t) * r0 * 0.9, 204 + Math.cos(t) * r1, 200 + Math.sin(t) * r1 * 0.9, GOLD, 0.75 * k, 1.8); }
      const x = lerp(120, 196, k); ox(x, 220, 2.5, k < 0.96 ? now * 3.6 : 0.4); mind(x + 34, 76 - 6, 10, now, { gold: 1 }); rays(x + 34, 70, 17, 32, now, k);
    },
    end({ s, now }) {
      sky(1); const k = ramp(s, 3.6, 8); hills(196, 0.7); ground(198); // 上：天界；下：恶道；左边一串：过去的一世一世；到这里为止
      dim(ramp(s, 1.4, 3), () => { for (const [dx, dy, r] of [[-46, 9, 28], [46, 10, 28], [0, 2, 44]]) { ell(92 + dx, 48 + dy, r, r * 0.42); fill('#2c3b68'); ink('246,248,255', 1, 1.4); } for (const [x, y, k] of [[50, 48, 0.62], [92, 30, 0.44], [128, 46, 0.52]]) deva(x, y, now, k, 1); path([[14, 292], [22, 256], [40, 262], [56, 244], [78, 252], [96, 240], [118, 251], [140, 242], [156, 260], [168, 256], [180, 292]]); g.closePath(); fill('#1c0a10'); ink(RED, 1, 1.6); for (let n = 0; n < 8; n++) flame(42 + n * 15, 268, 22 + (n % 3) * 7, now, n); });
      const P = Array.from({ length: 15 }, (_, n) => [L + 8 + n * 43, 164 + Math.sin(n * 0.9) * 13]); P.forEach(([x, y], n) => { const on = ramp(s, (14 - n) * 0.16, (14 - n) * 0.16 + 0.8); ring(x, y, 9, GOLD, 0.95 * on, 1.8); light(x, y, 3.4, LAMP, 0.5 * on); if (n) { const [a, b] = P[n - 1]; seg(a + 11, b, x - 11, y, GOLD, 0.7 * on, 1.5); } }); seg(P[14][0] + 11, P[14][1], 262, 146, GOLD, 0.8, 1.6);
      const X = 284, Y = 142; glow(X, Y, 90 + 190 * k, 80 + 130 * k, GOLD, 0.4 + 0.4 * k); mind(X, Y, 12 + 5 * k, now, { gold: 1 }); rays(X, Y, 28, 40 + 70 * k, now, 0.4 + 0.6 * k, GOLD, 34);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
