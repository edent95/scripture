// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《士师记》第 4 章故事版的画面：底波拉、巴拉和雅亿。
// 光照第 1 章：底波拉 淡紫，巴拉 天蓝，雅亿 淡粉，希百（基尼人）灰绿，以色列人 蓝白，迦南人 暗红，耶宾王与统帅西西拉 = 大一点的暗红加一道环。
// 第 5 章的歌唱的是同一件事，那里照诗句画（地动、星星、大河）；这一章只画经文叙述的：没有雨，也没有星星打仗。
// 雅亿的事不画刺人：帐棚里一点红光，外面一根橛子和一把木锤；绳子松了，光灭了。
// 第 5 章接着用：camp(K) 给出 inside（帐棚里面）、mallet、peg、tabor（他泊山）、kishon（基顺河）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, GOAT, GRAIN, IRON, JUDGE, KENITE, LEAF, MUD, STONE, WOOD, judgesLand } from './judges-1.js';

const RND = (() => { const r = seeded(2404); return Array.from({ length: 900 }, () => r()); })();
export const DEB = JUDGE.deborah, BAR = JUDGE.barak, JAEL = JUDGE.jael;
const sp = (n, k = 0) => [cl(((n * 0.7549 + k * 0.31) % 1) + (RND[(n + 300 + k * 7) % 900] - 0.5) * 0.16), cl(((n * 0.5698 + k * 0.17) % 1) + (RND[(n + 500 + k * 7) % 900] - 0.5) * 0.2)];

export function camp(K) {
  const { g, at, ell, fill, ink, path, seg } = K, S = judgesLand(K), { box, fade, haze, shape, skin, bowl, lamp, mat } = S;
  /** 木锤：柄在下，头在上；底在 (x, y) */
  const mallet = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k, k); box(-3.4, -62, 6.8, 62, '#6a4a2e', '236,190,130', 1, 1.4); g.beginPath(); g.roundRect(-22, -84, 44, 27, 6); fill('#7a5634'); ink('255,226,174', 1, 1.7); for (const e of [-14, -5, 6, 15]) seg(e, -81, e + 1, -60, WOOD, 0.8, 1); });
  /** 帐棚的木橛子：尖朝下，尖端在 (x, y) */
  const peg = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k * 0.74, k); shape([[0, 0], [-7, -20], [-7.5, -58], [-5, -63], [5, -63], [7.5, -58], [7, -20]]); g.closePath(); fill('#7a5634'); ink('255,226,174', 1, 1.6); shape([[-7, -46], [0, -43, 7, -46]]); ink('60,42,28', 1, 2.4); seg(-2, -16, -2, -56, WOOD, 0.7, 1); });
  /** 盛奶的皮袋：立着的一个水滴形，口用绳子扎住；底在 (x, y) */
  const milk = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k, k); shape([[-5, -52], [-9, -40, -20, -30], [-31, -12, -17, -1], [0, 4, 17, -1], [31, -12, 20, -30], [9, -40, 5, -52]]); g.closePath(); fill('#7a5a40'); ink('255,226,174', 1, 1.6); seg(0, -40, 0, -4, '255,226,174', 0.55, 1); for (let n = 0; n < 6; n++) seg(-3, -36 + n * 6, 3, -34 + n * 6, '255,226,174', 0.7, 1); box(-7, -48, 14, 4, '#b08a58', '255,226,174', 1, 1); shape([[-5, -52], [-8, -61, -3, -60], [0, -56, 4, -61], [9, -60, 5, -52]]); g.closePath(); fill('#7a5a40'); ink('255,226,174', 1, 1.3); });
  /** 他泊山：平原里孤零零的一座圆山，山脚中间在 (x, y)，高 h */
  const tabor = (x, y, h, now, w = h * 1.5) => { S.knoll(x, y - h, w, y, { terr: 0, c: '#263d44' }); for (let n = 0; n < 40; n++) { const u = (RND[n] - 0.5) * 1.5, v = y - h * (0.5 + 0.5 * Math.cos(Math.PI * Math.abs(u))) * (0.1 + 0.82 * RND[n + 50]); ell(x + u * w, v, h * 0.034, h * 0.026); fill('#2f5a4a'); ink(LEAF, 0.55, 0.8); } };
  /** 基顺河：弯弯曲曲的一条，y0 远、y1 近；wide 宽几成 */
  const kishon = (x, y0, y1, now, wide = 1, c = '#27507f') => { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.03) { const y = lerp(y0, y1, q), xx = x + Math.sin(q * 5.4) * (16 + q * 46), w = (2 + q * 15) * wide; A.push([xx - w, y]); B.push([xx + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill(c); path(A); ink('196,226,255', 0.9, 1.3); path(B); ink('196,226,255', 0.9, 1.3); };
  /** 帐棚里面：山羊毛的幔子、柱子、一盏灯；门开在 door，外面亮 day */
  const inside = (now, { door = 336, day = 0.6, light: lit = 1, FY = 196 } = {}) => {
    g.fillStyle = '#2b2430'; g.fillRect(L, -400, R - L, 1100); for (let x = L; x < R; x += 22) { seg(x, 30, x + 2, FY, GOAT, 0.32, 1.1); seg(x + 11, 34, x + 12, FY, GOAT, 0.12, 0.8); } for (const y of [84, 140]) { seg(L, y, R, y, '170,90,80', 0.5, 5); seg(L, y + 7, R, y + 7, GRAIN, 0.4, 1.6); }
    { const P = []; for (let x = L; x <= R; x += 14) P.push([x, 34 + 16 * Math.abs(Math.sin(((x + 10) / 140) * Math.PI)) * -1 + 14]); path([[L, -400], ...P, [R, -400]]); g.closePath(); fill('#1c1822'); path(P); ink(GOAT, 0.9, 1.6); }
    g.fillStyle = '#3a3034'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, GOAT, 0.8, 1.4); for (let n = 0; n < 50; n++) { ell(L + RND[n + 100] * (R - L), FY + 8 + RND[n + 160] * 90, 1.7, 1); fill(`rgba(${MUD},0.35)`); }
    if (door !== null) { shape([[door - 32, FY], [door - 28, 92], [door + 28, 92], [door + 32, FY]]); g.closePath(); const q = g.createLinearGradient(0, 84, 0, FY); q.addColorStop(0, `rgba(120,120,150,${0.25 + 0.75 * day})`); q.addColorStop(1, `rgba(240,200,140,${0.2 + 0.8 * day})`); fill('#0d1224'); fill(q); ink(GOAT, 1, 1.8); shape([[door + 28, 92], [door + 4, 92], [door + 14, 140, door + 31, 152], [door + 28, 92]]); g.closePath(); fill('#4a3d4a'); ink(GOAT, 1, 1.2); seg(door + 22, 146, door + 34, 150, GRAIN, 1, 2.2); haze(door, 160, 90, 80, 0.5 * day); }
    for (const x of [-70, 118, 268, 470]) { box(x - 3.4, 34, 6.8, FY - 20, '#6a4a2e', WOOD, 1, 1.2); } lamp(150, 126, now, lit); box(136, 128, 30, 4, '#6a4e34', WOOD, 1, 1);
  };
  /** 织毯：平铺着的，中间在 (x, y)；up 盖着东西时中间拱起一点 */
  const rug = (x, y, w, up = 0) => { const P = (e, f) => [x + e * w + f * 8, y + f * 12 - (1 - e * e) * up * (1 - (f + 1) * 0.32)]; const row = (f) => Array.from({ length: 17 }, (_, n) => P(-1 + n / 8, f)); path([...row(-1), ...row(1).reverse()]); g.closePath(); fill('#7a3a44'); ink('240,176,150', 1, 1.5); for (const [f, c, lw] of [[-0.6, GRAIN, 2.2], [-0.2, '96,140,190', 3], [0.2, GRAIN, 2.2], [0.6, '96,140,190', 3]]) { path(row(f)); ink(c, 0.85, lw); } for (let n = 0; n < 12; n++) for (const e of [-1, 1]) { const q = P(e, -1 + n / 5.5); seg(q[0], q[1], q[0] + e * 8, q[1] + 1, '240,176,150', 0.9, 1.1); } };
  return { ...S, inside, kishon, mallet, milk, peg, rug, tabor };
}

export const BEATS = [
  { at: '把他们卖在迦南王耶宾手里', set: 'hazor', dur: 7, p: {} },
  { at: '用强力压迫以色列人二十年', set: 'nine', dur: 7.5, p: {} },
  { at: '她坐在以法莲山地的一棵棕树下', set: 'palm', dur: 7.5, p: {} },
  { at: '你去，把人带上他泊山', set: 'call', dur: 7.5, p: {} },
  { at: '引到基顺河来', set: 'lure', dur: 7.5, p: {} },
  { at: '你若不和我一起去，我就不去', set: 'ifgo', dur: 8, p: {} },
  { at: '卖在一个女人手里', set: 'glory', dur: 7.5, p: {} },
  { at: '一万人跟着他上去', set: 'climb', dur: 7.5, p: {} },
  { at: '他把帐棚支到了靠近基低斯的橡树旁', set: 'heber', dur: 7, p: {} },
  { at: '都召集到基顺河', set: 'gather', dur: 7.5, p: {} },
  { at: '巴拉就从他泊山下来', set: 'down', dur: 7, p: {} },
  { at: '西西拉从战车上下来', set: 'panic', dur: 7.5, p: {} },
  { at: '巴拉追赶战车和军队', set: 'chase', dur: 7, p: {} },
  { at: '西西拉徒步逃到希百的妻子雅亿的帐棚', set: 'alone', dur: 7.5, p: {} },
  { at: '她用毯子把他盖住', set: 'tent', dur: 7, p: { cover: 1, milk: 0 } },
  { at: '她就打开盛奶的皮袋给他喝', set: 'tent', dur: 7.5, p: { cover: 1, milk: 1, z: 1.75, cx: 240, cy: 218 } },
  { at: '他又叫她站在帐棚门口', set: 'guard', dur: 7, p: { out: 0 } },
  { at: '雅亿拿起帐棚的橛子', set: 'guard', dur: 8, p: { out: 1 } },
  { at: '我给你看你要找的那个人', set: 'show', dur: 7.5, p: {} },
  { at: '以色列人的手越来越重', set: 'press', dur: 7.5, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = { tent: { cover: 0, milk: 0, ...CAM }, guard: { out: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky, spokes } = K;
  const aim = (p) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); }; // 镜头：几倍、对着哪里；画完要 g.restore()
  const S = camp(K), { horse, above, bowl, box, chariot, chief, curve, datePalm, day, fade, folk, foe, goatTent, haze, house, inside, kishon, knoll, land, mallet, milk, oak, olive, one, out, peg, plain, prints, quad, rings, road, rug, say, shape, sheep, skin, spear, tabor, tell, tufts } = S;
  const ground = (y, c = '#24353c') => S.ground(y, c);
  const flip = (x, y, f) => { g.save(); g.translate(x, y); g.scale(-1, 1); f(); g.restore(); };
  const PALM = (now, k = 1.35) => datePalm(196, 214, k, now);
  return {
    hazor({ now, s }) {
      day(0.15); land(140); ground(170); tell(230, 200, 1.4, now, { lit: 1, open: 1, windows: ['240,110,84'] }); const t = ramp(s, 0.3, 3.6), k = ramp(s, 3.2, 6.4); chief(230, 116, 12, now); one(lerp(236, 292, ramp(s, 0, 2)), 222, FOE, 9, 1, now); ring(lerp(236, 292, ramp(s, 0, 2)), 222, 15, FOE, 0.8, 1.3); for (let n = 0; n < 26; n++) { const [a, b] = sp(n), x = lerp(-120 + a * 130, 60 + a * 120, t) + k * 30; folk(x, 226 + b * 36, 4, 1 - k * 0.35); } for (let n = 0; n < 20; n++) { const e = n < 10 ? 0 : 1, q = (n % 10) / 9, u = ramp(s, 1 + q * 1.6, 3 + q * 1.6); foe(lerp(230, 66 + q * 176, u), lerp(216, e ? 274 - q * 4 : 214, u), 4.4); if (n % 3 === 0) spear(lerp(230, 66 + q * 176, u) + 6, lerp(216, e ? 274 : 214, u) + 8, 26, u, 0, '206,130,96'); }
    },
    nine({ now, s }) {
      sky(0.6); plain(120); const rows = [[132, 0.26, 15, 30], [150, 0.34, 12, 38], [174, 0.46, 9, 52], [206, 0.64, 7, 74]]; rows.forEach(([y, k, N, gap], r) => { for (let n = N - 1; n >= 0; n--) { const t = ramp(s, (3 - r) * 0.9 + n * 0.12, (3 - r) * 0.9 + 1.4 + n * 0.12); if (t <= 0) continue; const x = lerp(460, 400 - n * gap * 1.12 + (r % 2) * 14, t); flip(x, y, () => chariot(0, 0, k, now + n, { run: t < 1 ? 1 : 0, a: ramp(t, 0, 0.2) })); if (k > 0.3) foe(x + 18 * k, y - 44 * k, 4.6 * k + 0.8); } });
      for (let n = 0; n < 26; n++) { const [a, b] = sp(n), x = 20 + a * 360, y = 252 + b * 20; folk(x, y, 4, 0.9); const u = (now * 0.2 + n / 26) % 1; ell(x + Math.sin(u * 7 + n) * 5, y - 8 - u * 210, 1.9, 1.9); fill(`rgba(${LAMP},${ramp(s, 3.6, 5) * 0.95 * Math.sin(Math.PI * u)})`); }
    },
    palm({ now, s }) {
      day(0.45); land(140); knoll(36, 104, 180, 196, { terr: 5 }); knoll(368, 100, 180, 196, { terr: 5 }); ground(196); S.village(36, 122, 0.3, 0.8, now); S.village(368, 118, 0.3, 0.8, now, 0.4); const P = curve([-80, 274], [50, 268], [120, 252], [168, 232]); road(P, 22, 14, 0.8); PALM(now, 1.25); S.mat(208, 240, 44); one(208, 224, DEB, 11, 1, now); // 两个来断案的人：一只羊，各说各的；断完了各走各的
      const t = ramp(s, 0.3, 2.2), k = ramp(s, 4, 6.8); one(lerp(lerp(40, 160, t), -30, k), lerp(262, 246, t) + k * 22, LAMP, 6, 1, now); one(lerp(lerp(400, 262, t), 420, k), lerp(262, 246, t) + k * 14, LAMP, 6, 1, now); sheep(lerp(lerp(388, 238, t), 384, k), 266 + k * 4, 0.75, t < 1 || (k > 0 && k < 1) ? now * 6 : 1); say(208, 224, 0.2, now, DEB, ramp(s, 2.6, 3.4) * (1 - k), 40, 14); say(208, 224, Math.PI - 0.2, now, DEB, ramp(s, 2.6, 3.4) * (1 - k), 40, 14); for (let n = 0; n < 7; n++) { const [x, y] = P(cl(0.02 + n * 0.085 + t * 0.1 + k * 0.3)); folk(x, y - 3, 4.4); }
    },
    call({ now, s }) {
      day(0.35); land(150); ground(176); const t = ramp(s, 0, 2.8), k = ramp(s, 3, 7); datePalm(74, 226, 1.15, now); S.mat(92, 246, 40); one(92, 230, DEB, 10.5, 1, now); const x = lerp(430, 162, t); prints((q) => [lerp(440, x, q), 250], 1, BAR, 1, 0.06); one(x, 234, BAR, 10, 1, now); say(92, 230, 0, now, DEB, ramp(s, 2.6, 3.4), 30, 14); tabor(292, 178, 104, now, 118); haze(292, 80, 90, 50, 1.1 * k); for (let n = 0; n < 40; n++) { const u = cl(k * 1.5 - RND[n] * 0.5), [a, b] = sp(n), e = n % 2 ? 1 : -1; if (k > 0) one(lerp(292 + e * (110 + a * 40), 292 + e * a * 34, u), lerp(182 + b * 6, 84 + a * 12 + b * 8, u), LAMP, 2.8, 0.9 * ramp(k, 0, 0.15), now); }
    },
    lure({ now, s }) {
      day(0.2); S.far(130, 0.5); ground(150, '#2b3340'); tabor(330, 160, 76, now, 96); kishon(232, 152, 320, now); const t = ramp(s, 0.3, 6.6), P = (u) => [lerp(-60, 196, u), 226 - Math.sin(u * 3) * 16]; tell(-40, 172, 0.5, now, { lit: 1, windows: ['240,110,84'] }); for (let n = 0; n < 30; n++) { const u = (now * 0.12 + n / 30) % 1, [x, y] = [lerp(20, 224, u), 206 - Math.sin(u * 3) * 22]; ell(x, y, 2.2, 2.2); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * u)})`); } haze(232, 196, 90, 70, 1.2 * (0.6 + 0.4 * Math.sin(now * 1.5)));
      for (let n = 4; n >= 0; n--) { const u = cl(t - n * 0.17 + 0.06), [x, y] = P(u); chariot(x - 40, y + 14 + (n % 2) * 20, 0.72, now + n, { run: t < 1 ? 1 : 0 }); if (!n) chief(x - 56, y - 22, 8, now); else foe(x - 56, y - 20 + (n % 2) * 20, 4.6); }
    },
    ifgo({ now, s }) {
      // 先一个人走两步又退回来；她也动身，两个人才一起上路
      day(0.3); land(144); ground(168); knoll(340, 78, 170, 190, { terr: 5 }); datePalm(60, 214, 1.15, now); const P = curve([96, 238], [190, 256], [250, 220], [346, 104]); road(P, 26, 8); const go1 = ramp(s, 0.4, 1.7) * (1 - ramp(s, 2.2, 3.6)), go = ramp(s, 4.2, 7.6), a = Math.max(go1 * 0.2, go * 0.88), b = go * 0.88; const [x, y] = P(Math.min(0.96, a + 0.06 + go * 0.03)), [u, v] = P(b); const k = lerp(1, 0.68, go); if (go1 > 0.02) ring(...P(0.06 + 0.2 * go1), 14, BAR, 0.5, 1); one(u, v - 12 * k, DEB, 10.5 * k, 1, now); one(x + 8 * k, y - 4 * k, BAR, 10 * k, 1, now); prints(P, a, BAR, 1, 0.05); if (go > 0.02) prints((q) => { const [c, d] = P(q); return [c, d - 8]; }, b, DEB, 1, 0.05); rings(lerp(x, u, 0.5), lerp(y, v, 0.5) - 8, ramp(s, 7, 8) * 0.8, LAMP, 1, 26, now);
    },
    glory({ now, s }) {
      sky(0.8); land(140); ground(164); knoll(48, 92, 150, 188, { terr: 4 }); oak(330, 214, 0.95, now); goatTent(286, 216, 0.86, now, { lit: 0.9 }); one(286, 208, JAEL, 8, 1, now); rings(286, 208, ramp(s, 4.6, 6), JAEL, 2, 14, now); const Q = curve([40, 200], [120, 252], [170, 262], [196, 262]), t = ramp(s, 0.2, 3.4); prints(Q, t, LAMP, 0.9, 0.06); const [x, y] = Q(t); one(x - 9, y - 8, DEB, 9, 1, now); one(x + 9, y - 3, BAR, 9, 1, now); const k = ramp(s, 1.6, 6), P = curve([196, 150], [150, 190], [206, 222], [262, 226]); for (let n = 0; n < 24; n++) if (n / 24 < k) { const [a, b] = P(n / 24); ell(a, b, 2, 1.4); fill(`rgba(${FOE},0.95)`); } const [a, b] = P(k); one(a, b - 5, FOE, 7, 1, now); ring(a, b - 5, 12, FOE, 0.8, 1.2); // 他会走进她的帐棚，不会落在他们手里
    },
    climb({ now, s }) {
      day(0.4); S.far(170, 0.5); ground(196); tabor(200, 236, 168, now, 214); const P = (q) => { const u = q * 3, seg0 = Math.min(2, Math.floor(u)), f = u - seg0, y = lerp(238, 78, (q * 3) / 3), w = 150 * (1 - q) + 14, e = seg0 % 2 ? -1 : 1; return [200 + e * lerp(-w, w, f) * 0.8, y]; }; for (let n = 0; n < 60; n++) { const a = P(n / 60), b = P((n + 1) / 60); seg(...a, ...b, MUD, 0.5, 4); } const t = ramp(s, 0, 6.8); for (let n = 0; n < 84; n++) { const u = t * 1.02 - n * 0.0112; if (u < 0) { const [a, b] = sp(n); folk(20 + a * 200, 246 + b * 26, 3.8); } else { const [x, y] = P(Math.min(0.94, u)); folk(x + (RND[n] - 0.5) * 7, y - 3 + (RND[n + 90] - 0.5) * 6, lerp(3.8, 3, u)); } } const [x, y] = P(Math.min(0.97, t * 1.02 + 0.02)); one(x + 6, y - 8, BAR, 7.5, 1, now); one(x - 10, y - 9, DEB, 7.5, 1, now);
    },
    heber({ now, s }) {
      day(0.55); land(140); ground(166); knoll(20, 104, 170, 186, { terr: 3 }); for (const [x, y] of [[-6, 146], [32, 138], [66, 150]]) goatTent(x, y, 0.3, now, { lit: 0.7 }); for (let n = 0; n < 5; n++) one(-14 + n * 20, 156 + (n % 2) * 5, KENITE, 3.4, 1, now); oak(306, 214, 1.35, now); const t = ramp(s, 0, 3), k = ramp(s, 3, 5); const x = lerp(60, 214, t); prints((q) => [lerp(60, x, q), lerp(170, 246, q)], t, KENITE, 0.9, 0.06); if (k > 0.02) { g.save(); g.translate(212, 222); g.scale(1, 0.2 + 0.8 * k); goatTent(0, 0, 0.98, now, { lit: k, open: 1 }); g.restore(); } one(lerp(x, 176, k), lerp(180, 244, t), KENITE, 8.5, 1, now); one(lerp(x - 22, 246, k), lerp(178, 246, t), JAEL, 7.5, 1, now); for (let n = 0; n < 4; n++) S.goat(lerp(20 + n * 14, 90 + n * 26 + (n > 1 ? 150 : 0), t), lerp(186, 262, t) + (n % 2) * 6, 0.62, n % 2 ? 1 : -1, now, t < 1 ? 1 : 0);
    },
    gather({ now, s }) {
      day(0.25); S.far(126, 0.5); ground(148, '#2b3340'); tabor(318, 158, 84, now, 104); for (let n = 0; n < 26; n++) { const [a, b] = sp(n); folk(318 + (a - 0.5) * 46, 78 + Math.abs(a - 0.5) * 20 + b * 12, 2.6); } kishon(262, 154, 320, now, 0.9); const m = ramp(s, 0, 1.8); foe(lerp(292, 40, m), lerp(160, 206, m), 4.6, 1 - ramp(s, 1.8, 2.4)); chief(28, 184, 10, now); const C = [[70, 178, 0.42], [130, 182, 0.42], [190, 180, 0.42], [40, 214, 0.62], [128, 218, 0.62], [-60, 214, 0.62], [84, 262, 0.86], [-50, 262, 0.86]]; C.forEach(([x, y, k], n) => { const t = ramp(s, 1.6 + n * 0.34, 4 + n * 0.34); if (t > 0) { chariot(lerp(x - 260, x, t), y, k, now + n, { run: t < 1 ? 1 : 0 }); foe(lerp(x - 260, x, t) - 22 * k, y - 44 * k, 5 * k + 1); } }); for (let n = 0; n < 24; n++) { const [a, b] = sp(n, 2), t = ramp(s, 3 + a, 5.4 + a); foe(lerp(-120, 30 + a * 200, t), 226 + b * 46, 3.8, t); }
    },
    down({ now, s }) {
      const t = ramp(s, 0.4, 6.6); day(0.4 + 0.2 * t); S.far(170, 0.5); ground(206, '#2b3340'); tabor(258, 224, 164, now, 214); one(272, 62, DEB, 9, 1, now); say(272, 62, Math.PI, now, DEB, 1 - ramp(s, 1.4, 2.4), 30, 12); const P = (u, e) => [lerp(254, 40, u) + e * 26 * u, 224 - 82 * (1 + Math.cos(Math.PI * cl((258 - lerp(254, 40, u)) / 214))) + 6 + e * 16 * u]; haze(...P(Math.min(1, t + 0.24), 0), 90, 80, 1.5); for (let n = 0; n < 90; n++) { const u = cl(t * 1.5 - 0.1 - RND[n] * 0.6), e = (RND[n + 100] - 0.5) * 2, [x, y] = P(u, e); folk(x + (1 - u) * e * 26, y + (1 - u) * 5, lerp(3, 4.2, u)); if (n % 9 === 0 && u > 0.1) spear(x - 6, y + 6, 22, 0.95, -0.5, PALE); } const [x, y] = P(cl(t * 1.02), 0); one(x - 6, y - 4, BAR, lerp(8, 10, t), 1, now); for (let n = 0; n < 7; n++) chariot(-150 + n * 22, 262 - n * 4, 0.6, now, { a: 0.9 });
    },
    panic({ now, s }) {
      day(0.3); S.far(140, 0.5); ground(162, '#2b3340'); haze(320, 90, 200, 130, 1.4 * ramp(s, 0, 1.6)); const t = ramp(s, 0.4, 3.4); const C = [[60, 200, 0.72, -0.5], [176, 194, 0.66, 0.6], [300, 208, 0.74, -0.8], [110, 254, 0.95, 0.35]]; C.forEach(([x, y, k, r], n) => { const e = n % 2 ? -1 : 1; g.save(); g.translate(x, y); g.scale(e, 1); chariot(-t * 16, -Math.sin(Math.PI * t) * 9, k, now + n, { run: 1 - t, tilt: r * t, horses: t < 0.35 }); if (t >= 0.35) horse(lerp(60, 120 + n * 20, ramp(s, 1.6, 6)), 3, 0.62 * k * 1.3, now * 9 + n, 1, ['#4a3a44', '236,214,206', '150,108,100']); g.restore(); }); for (const [x, y, r] of [[232, 252, 0.2], [30, 262, 1]]) at(x, y, 0, () => { g.scale(1, 0.42); spokes(0, 0, 15, r + t * 3, IRON, t); });
      for (let n = 0; n < 36; n++) { const [a, b] = sp(n), q = n * 2.4 + now * (n % 2 ? 1.4 : -1.2) * (1 - 0.5 * t); foe(20 + a * 360 + Math.cos(q) * 13 * t, 190 + b * 78 + Math.sin(q) * 7 * t, 3.8); } const k = ramp(s, 3.2, 7); const x = lerp(110, 26, k), y = lerp(206, 238, ramp(s, 3.2, 4.2)); chief(x, y, 9.5, now); prints((q) => [lerp(110, x, q), 252], k, FOE, 1.2, 0.1); for (let n = 0; n < 16; n++) { const [a, b] = sp(n, 5); folk(lerp(470, 350, t) + a * 70, 180 + b * 88, 4.2); } one(lerp(450, 336, t), 214, BAR, 9.5, 1, now);
    },
    chase({ now, s }) {
      day(0.35); land(140); ground(164, '#2b3340'); tell(16, 196, 0.86, now, { lit: 1, open: 1, windows: ['240,110,84'] }); road((q) => [lerp(60, 460, q), 232 + Math.sin(q * 4) * 8], 16, 40, 0.8); const t = ramp(s, 0, 6.6); for (const [x, y, k, r] of [[300, 210, 0.6, 0.9], [212, 262, 0.72, -0.9], [366, 256, 0.7, 0.7]]) chariot(x, y, k, now, { horses: 0, tilt: r }); for (let n = 0; n < 40; n++) { const [a, b] = sp(n), x1 = 80 + a * 210, x = lerp(x1 + 170, x1, Math.min(1, t * 1.2)), d = ramp(t, 0.35 + (1 - a) * 0.5, 0.45 + (1 - a) * 0.5), y = 204 + b * 62; foe(x, y, 4, 1 - d); out(x, y, 4, FOE, d); } for (let n = 0; n < 34; n++) { const [a, b] = sp(n, 3), x = lerp(410, 196, t) + a * 130; folk(x, 200 + b * 66, 4.2); if (n % 5 === 0) spear(x - 6, 208 + b * 66, 26, 0.95, -0.5, PALE); } one(lerp(400, 176, t), 226, BAR, 10, 1, now);
    },
    alone({ now, s }) {
      sky(0.9); land(144); ground(168); oak(350, 210, 1.2, now); goatTent(286, 222, 0.95, now, { lit: 0.9 }); one(286, 214, JAEL, 8, 1, now); chariot(-30, 196, 0.5, now, { horses: 0, tilt: 0.8 }); const P = curve([-10, 206], [70, 268], [120, 190], [222, 244]), t = ramp(s, 0, 6.8); prints(P, t, FOE, 1.2, 0.04); const [x, y] = P(t); one(x, y - 6, FOE, 8.5, 1, now); ring(x, y - 6, 14, FOE, 0.75, 1.2); for (let n = 0; n < 3; n++) { const u = (now * 0.9 + n / 3) % 1; ell(x - 12 - u * 12, y - 12 - u * 6, 1.5 + u * 1.6, 1.4 + u); fill(`rgba(226,180,170,${0.6 * (1 - u) * (t < 1 ? 1 : 0.2)})`); }
    },
    tent({ now, s, p }) { aim(p);
      const m = p.milk, c = p.cover; inside(now, { day: 0.75 }); const on = m > 0 ? 1 : ramp(s, 3.4, 5.6), lift = m > 0 ? Math.sin(Math.PI * ramp(s, 1.4, 6.6)) : 0, cov = m > 0 ? 1 - ramp(s, 1.2, 2.2) + ramp(s, 5.6, 7) : on; const inn = m > 0 ? 1 : ramp(s, 0.2, 3); S.mat(182, 262, 96); const guest = () => one(lerp(336, 176, inn), lerp(196, 218, inn) - lift * 10, FOE, 10, 1 - cov * 0.45, now); ring(lerp(336, 176, inn), lerp(196, 218, inn) - lift * 10, 16, FOE, 0.7 * (1 - cov), 1.3); // 毯子先叠在一边，再盖过去
      if (cov > 0.02) fade(cov, () => rug(182, 246, 74, 0)); if (cov < 0.98) fade(1 - cov, () => { for (let n = 0; n < 3; n++) rug(66, 236 - n * 7, 34, 0); }); guest(); // 毯子平铺在席上，光停在席沿正中、暗下来
      const jx = m > 0 ? lerp(326, 226, Math.min(1, lift * 1.6)) : lerp(lerp(364, 262, ramp(s, 1.4, 4)), 326, ramp(s, 5.4, 6.8)); one(jx, 222, JAEL, 10, 1, now); milk(m > 0 ? 306 - 0 : 306, 262, 1, m > 0 ? -0.95 * ramp(s, 0.6, 1.8) * (1 - ramp(s, 5.6, 6.6)) : 0); if (m > 0.02) { bowl(262, 262, 1.2, 0); const f = ramp(s, 1.2, 3) * (1 - ramp(s, 3.6, 5.4)); if (s > 1.3 && s < 3) { shape([[258, 228], [256, 238, 260, 252]]); ink('244,246,255', 0.95 * m, 4); } ell(262, 253, 15 * f, 3.4 * f); fill('rgba(244,246,255,0.95)'); }
      g.restore();
    },
    guard({ now, s, p }) {
      // 从外面看：门口的雅亿；近处一根拉绳子的橛子和一把木锤
      const o = p.out, dead = o * ramp(s, 4.4, 5.8); sky(0.9); moon(56, 40, 1, 0); land(136); ground(166); oak(372, 200, 1, now); goatTent(200, 212, 1.5, now, { lit: 0.9 * (1 - dead * 0.85), open: 1 }); const [rx, ry] = [200, 194]; fade(1 - dead, () => { haze(rx, ry, 44, 34, 1, FOE); one(rx, ry, FOE, 6, 1, now); }); if (dead > 0.02) out(rx, ry, 6, FOE, dead);
      const t = o > 0 ? 0 : 0, look = o > 0 ? 1 : ramp(s, 0.4, 2.2); const pull = o * ramp(s, 1.6, 2.8); shape([[262, 150], [290, 190, 318, lerp(244, 262, pull)]]); ink(GOAT, 1, 2.4); if (pull < 0.98) fade(1 - pull, () => peg(320, 274, 0.72, 0.28)); else { ell(320, 270, 7, 3); fill('#0e1420'); ink(MUD, 0.9, 1); } if (pull < 0.98) fade(1 - pull, () => mallet(352, 278, 0.6, 0.9)); const back = o * ramp(s, 2.8, 4.2); const x = o > 0 ? lerp(lerp(236, 312, ramp(s, 0, 1.4)), 206, back) : lerp(208, 236, look), y = o > 0 ? lerp(lerp(226, 252, ramp(s, 0, 1.4)), 208, back) : lerp(206, 226, look); one(x, y, JAEL, lerp(9.5, 7.5, back), 1, now); if (o > 0) prints((q) => [lerp(312, x, q), lerp(262, y + 10, q)], back, JAEL, 0.8, 0.09);
      if (o < 0.02) { const w = ramp(s, 2.4, 6.6); for (let n = 0; n < 2; n++) one(lerp(-40, 172, w) - n * 13, 252 + n * 6, LAMP, 5, 1, now); prints((q) => [lerp(-30, lerp(-40, 172, w), q), 266], 1, LAMP, 0.8, 0.1); say(236, 226, Math.PI - 0.2, now, JAEL, ramp(s, 5.6, 6.6), 40, 14); }
    },
    show({ now, s }) {
      day(0.4); inside(now, { day: 0.8, light: 0.9 }); S.mat(170, 262, 96); rug(176, 252, 74, 2); out(170, 236, 10, FOE); ring(170, 236, 26, FOE, 0.25, 1); const t = ramp(s, 0.4, 3.4); bowl(84, 258, 1.1, 0); milk(48, 262, 0.95, 0); one(lerp(352, 258, t), 218, JAEL, 9.5, 1, now); say(258, 218, Math.PI, now, JAEL, ramp(s, 3.4, 4.4), 34, 14); const k = ramp(s, 2.6, 5.6); one(lerp(380, 300, k), 228, BAR, 10, k, now); for (let n = 0; n < 5; n++) folk(326 + n * 9, 186 + (n % 2) * 8, 3.8, ramp(s, 4 + n * 0.3, 5 + n * 0.3));
    },
    press({ now, s }) {
      day(0.2); land(140); ground(166); const t = ramp(s, 0.2, 6.8), q = Math.floor(t * 3.999) / 4, st = lerp(q, q + 0.25, ramp(t * 4 - q * 4, 0, 0.6)); above(200, 0.6, now); tell(200, 206, 1.3, now, { lit: Math.max(0, 1 - st * 1.3), ruin: ramp(t, 0.72, 1), windows: ['240,110,84'] }); chief(200, lerp(126, 176, ramp(t, 0.72, 1)), lerp(13, 6, t), now, 1 - ramp(t, 0.86, 0.98)); if (t > 0.86) out(200, 170, 7, FOE, ramp(t, 0.88, 1)); for (let n = 0; n < 72; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2) % 3, a = RND[n], d = lerp(190 + r * 34 + a * 40, 26 + r * 40 + a * 46, st); folk(200 + e * d, 222 + RND[n + 80] * 42, 4.2); if (n % 7 === 0) spear(200 + e * d - e * 6, 230 + RND[n + 80] * 42, 26, 0.95, -e * 0.4, PALE); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
