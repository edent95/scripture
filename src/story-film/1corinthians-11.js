// 《哥林多前书》第 11 章的画面：前半是聚会里蒙头的事，照经文一句句画，不评论；后半是主的晚餐，从抢着吃到彼此等。
// 光色与零件照第 9 章：保罗 橙，基督 金，上帝 高处的白光，天使 白光；男人 蓝白，女人 淡粉。人只画成光，蒙头画成一块搭上去的布。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, ORANGE, PINK, RED, TEAL, props, scatter } from './1corinthians-9.js';

export const BEATS = [
  { at: '你们要效法我', set: 'follow', dur: 7, p: {} },
  { at: '持守那些传下来的教导', set: 'pass', dur: 7, p: {} },
  { at: '基督的头是上帝', set: 'heads', dur: 7, p: {} },
  { at: '凡是男人祷告', set: 'man', dur: 6.5, p: {} },
  { at: '和剃了头发的女人', set: 'woman', dur: 6.5, p: { shorn: 1 } },
  { at: '就让她蒙上头', set: 'woman', dur: 6, p: { shorn: 1, veil: 1 } },
  { at: '上帝的形像和荣耀', set: 'image', dur: 7, p: {} },
  { at: '而是女人出于男人', set: 'made', dur: 7, p: {} },
  { at: '为了天使', set: 'angels', dur: 6.5, p: {} },
  { at: '一切都出于上帝', set: 'both', dur: 7.5, p: {} },
  { at: '合适吗', set: 'judge', dur: 6.5, p: {} },
  { at: '留长头发，却是她的荣耀', set: 'hair', dur: 7, p: {} },
  { at: '没有这样的习惯', set: 'churches', dur: 6.5, p: {} },
  { at: '变得更坏', set: 'worse', dur: 6.5, p: {} },
  { at: '你们当中有分裂', set: 'split', dur: 6.5, p: {} },
  { at: '经得起考验的人', set: 'tested', dur: 6.5, p: {} },
  { at: '各人抢先吃自己的饭', set: 'greedy', dur: 7.5, p: {} },
  { at: '叫那些没有的人羞愧', set: 'shamed', dur: 7, p: {} },
  { at: '被交出去的那一夜', set: 'night', dur: 6.5, p: { up: 1 } },
  { at: '这是我的身体', set: 'night', dur: 7, p: { up: 1, broke: 1, cu: 1 } },
  { at: '用我的血立的新约', set: 'night', dur: 7.5, p: { broke: 1, cup: 1 } },
  { at: '宣告主的死', set: 'until', dur: 7.5, p: {} },
  { at: '不相称地吃', set: 'unworthy', dur: 6.5, p: {} },
  { at: '人要先察验自己', set: 'examine', dur: 7.5, p: {} },
  { at: '软弱、生病', set: 'sick', dur: 7, p: {} },
  { at: '受他管教', set: 'turn', dur: 7.5, p: {} },
  { at: '要彼此等候', set: 'wait', dur: 7.5, p: {} },
  { at: '就在家里吃', set: 'home', dur: 6, p: {} },
  { at: '等我来了再安排', set: 'come', dur: 7, p: {} },
];

const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), woman: { shorn: 0, veil: 0 }, night: { up: 0, broke: 0, cup: 0 } };

const MEET = scatter(26, -160, 560, 206, 254, 31, 19), VIOLET = '196,176,240';
const FACTION = [[66, 226, LAMP], [200, 230, TEAL], [334, 226, VIOLET], [-90, 232, TEAL], [490, 234, LAMP]].flatMap(([cx, cy, c], i) => scatter(7, -32, 32, -17, 17, 61 + i * 17, 15).map(([a, b]) => [cx, cy, a, b, c]));

const sets = (K0) => {
  const K = props(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, haze, ground, scene, fade, love, paul, poly, box, loaf, bowl, cup, fire, flame, lamp, scroll, house, leaf, table, people } = K;
  /** 一块长头巾，搭在光旁边的小木架上：k 从半空落下来多少（不披在光上，免得像个人） */
  const veil = (x, y, r, k, c) => { const X0 = x + r * 1.9, X1 = x + r * 4.9, top = y - r * 1.5, bot = y + r * 2.9; for (const q of [X0, X1]) seg(q, top - 2, q, bot, CLAY, 1, 2.4); seg(X0 - 5, top, X1 + 5, top, CLAY, 1, 2.8); if (k <= 0.01) return; const dy = -(1 - k) * 62, a = X0 + 5, b = X1 - 5, h = r * 3.3; fade(Math.min(1, k * 2), () => {
    g.beginPath(); g.moveTo(a, top + dy - 2); g.lineTo(b, top + dy - 2); g.lineTo(b + 1, top + dy + h); for (let n = 4; n > 0; n--) g.quadraticCurveTo(lerp(a, b, (n - 0.5) / 4), top + dy + h + 5, lerp(a, b, (n - 1) / 4), top + dy + h); g.closePath(); fill('#6a5478'); ink(FAIR, 1, 1.5);
    for (let n = 1; n < 6; n++) seg(lerp(a, b, n / 6), top + dy + 3, lerp(a, b, n / 6), top + dy + h - 2, FAIR, 0.38, 1); seg(a + 1, top + dy + h - 6, b - 1, top + dy + h - 6, c, 0.9, 1.6); }); };
  const rays = (x, y, r0, r1, n, c, a, now = 0) => { for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.05, q = m % 2 ? r1 : lerp(r0, r1, 0.6); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * q, y + Math.sin(t) * q, c, a, 1.4); } };
  const high = (x, y, r, now, a = 1) => { haze(x, y, r * 8, 0.8 * a, FAIR); light(x, y, r, FAIR, a); for (let n = 0; n < 2; n++) ring(x, y, r + 8 + n * 8 + Math.sin(now * 1.3 + n) * 1.5, FAIR, a * (0.6 - n * 0.2), 1.1); };
  /** 屋子里头：砖墙、地、窗 */
  const room = (H, tone = '#1a2342', win = []) => { sky(0.6); box(L, -80, R - L, H + 80, tone); for (let y = 0, r = 0; y < H; y += 15, r++) { seg(L, y, R, y, PALE, 0.11, 0.6); for (let x = L + (r % 2) * 16; x < R; x += 32) seg(x, y, x, y + 15, PALE, 0.09, 0.6); } for (const x of win) { box(x - 24, 56, 48, 56, '#0a1226', CLAY, 0.9, 1.3); for (const [a, b] of [[-12, 70], [6, 64], [12, 92], [-6, 98]]) { ell(x + a, b, 1.1, 1.1); fill(`rgba(${FAIR},0.9)`); } } ground(H); };
  const hang = (x, y, z, now, lit = 1) => { seg(x, -80, x, y - 12 * z, PALE, 0.8, 1.2); lamp(x, y, z, now, lit); };
  const drops = (a, b, n, now, c, al) => { for (let m = 0; m < n; m++) { const t = (now * 0.24 + m / n) % 1; ell(lerp(a[0], b[0], t), lerp(a[1], b[1], t), 2.1, 2.1); fill(`rgba(${c},${al * Math.sin(Math.PI * t)})`); } };
  return {
    follow({ s, now }) {
      const H = 196, k = ramp(s, 0.2, 6.4), X = [lerp(120, 338, k), lerp(56, 252, k), lerp(-6, 178, k)]; scene(H, 1, 0.8); poly([[L, 256], [R, 256], [R, 212], [L, 212]], '#19264a', PALE, 0.55, 1.2); // 前面的金光留下脚印，他踩着走；后面的人再踩着他的走
      house(66, H + 4, 54, 46, 0.7); house(-110, H + 4, 66, 52, 0.7); house(480, H + 4, 66, 50, 0.7); house(330, H + 4, 58, 60, 0.7);
      for (let n = 0; n < 48; n++) { const x = -190 + n * 11.5; if (x < X[0] - 12) { ell(x, 240 + (n % 2 ? 4 : -4), 4, 2.2); fill(`rgba(${x < X[2] - 14 ? LAMP : x < X[1] - 12 ? ORANGE : GOLD},0.9)`); } } love(X[0], 227, 10, now); paul(X[1], 228, 9, now); [0, 24, 46, 72, 98].forEach((d, n) => light(X[2] - d, 227 + (n % 2) * 5 - Math.abs(Math.sin(now * 2.4 + n)) * 2, 6.6, LAMP, 1));
    },
    pass({ s, now }) {
      const H = 214; scene(H, 0.7, 0.5); // 一盏灯的火，点着下一盏，一盏一盏传下去
      const P = [[62, 206], [130, 218], [200, 226], [270, 218], [338, 206], [430, 214], [500, 222], [-20, 214], [-90, 222]], done = cl((s - 0.4) / 5);
      P.forEach(([x, y], n) => { const o = n < 7 ? n : n - 6, k = n === 0 ? 1 : ramp(s, 0.4 + (o - 1) * 1.2, 1.4 + (o - 1) * 1.2); lamp(x, y, 1.35, now + n, k); light(x + 4, y + 28, 7.5, n === 0 ? ORANGE : LAMP, 0.55 + 0.45 * k); if (n && n < 5) { const [a, b] = P[n - 1], q = cl((s - 0.2 - (n - 1) * 1.2) / 0.9); if (q > 0 && q < 1) flame(lerp(a - 26, x - 26, q), lerp(b - 14, y - 14, q) - Math.sin(Math.PI * q) * 40, 18, 5, now * 6, '255,206,120', 1); } });
      for (let n = 0; n < 4; n++) { const [a, b] = P[n], [c, d] = P[n + 1], q = cl(done * 4 - n); if (q <= 0) continue; g.beginPath(); for (let m = 0; m <= 16; m++) { const t = (m / 16) * q; g.lineTo(lerp(a - 26, c - 26, t), lerp(b - 32, d - 32, t) - Math.sin(Math.PI * t) * 34); } ink('255,206,120', 0.6, 1.4); }
    },
    heads({ s, now }) {
      const H = 236, P = [[84, 52, FAIR, 13], [162, 104, GOLD, 11], [240, 156, LAMP, 11], [318, 206, PINK, 11]]; scene(H, 0.8, 0.5); // 四点光，一个接着一个：上帝、基督、男人、女人
      P.forEach(([x, y, c, r], n) => { const k = ramp(s, 0.2 + n * 1.3, 1.5 + n * 1.3); if (n) { const [a, b, c0] = P[n - 1]; seg(lerp(a, x, 0.28), lerp(b, y, 0.28), lerp(a, x, 0.28 + 0.44 * k), lerp(b, y, 0.28 + 0.44 * k), c0, 0.8 * k, 1.8); if (k > 0.9) drops([lerp(a, x, 0.28), lerp(b, y, 0.28)], [lerp(a, x, 0.72), lerp(b, y, 0.72)], 3, now, FAIR, 1); } haze(x, y, r * 7, 0.6 * k, c); light(x, y, r, c, k); ring(x, y, r + 9, c, 0.8 * k, 1.4); });
      people([[40, 246, 1], [96, 252, 2], [150, 246, 3], [206, 252, 4], [-60, 246, 2], [420, 246, 1], [480, 250, 3]], now, 0.5, 4.6);
    },
    man({ s, now }) {
      const H = 220, k = ramp(s, 1.4, 3), off = ramp(s, 3, 5.4); room(H, '#1a2342', [-80, 480]); hang(70, 84, 1, now); hang(330, 84, 1, now); // 男人祷告时布盖下来，他头上的那团金光跟着暗了
      haze(200, 72, 120, lerp(0.8, 0.12, off)); love(200, 72, 13, now, lerp(1, 0.3, off)); ring(200, 72, 24, GOLD, lerp(0.8, 0.3, off), 1.2);
      drops([200, 156], [200, 98], 4, now, FAIR, 1 - off); light(200, 182, 15, LAMP, 1); veil(200, 182, 15, k, LAMP); people([[56, 236, 1], [92, 250, 2], [128, 238, 3], [272, 238, 4], [308, 250, 5], [346, 236, 1], [-40, 244, 2], [440, 244, 3]], now, 0.8, 5.6);
    },
    woman({ s, now, p, B }) {
      const H = 220, on = B.p.veil, v = p.veil, b = on ? lerp(0.3, 1, v) : lerp(1, 0.3, ramp(s, 1, 3)); room(H, '#1a2342', [-80, 480]); // 女人头上没有布，她头上的那团蓝白光暗了；旁边是剪下的头发和剪刀。蒙上以后又亮起来
      haze(150, 70, 120, 0.7 * b, LAMP); light(150, 70, 13, LAMP, b); ring(150, 70, 24, LAMP, 0.7 * b, 1.2); drops([150, 156], [150, 98], 4, now, PINK, b); light(150, 182, 15, PINK, 1); veil(150, 182, 15, v, PINK);
      const c = ramp(s, 1.6, 4); fade(on ? lerp(1, 0.4, v) : 1, () => { box(246, 204, 100, 10, '#5a4030', CLAY, 1, 1.3); seg(256, 214, 256, 238, CLAY, 1, 3); seg(336, 214, 336, 238, CLAY, 1, 3); for (let n = 0; n < 9; n++) { const q = on ? 1 : cl((s - 0.8 - n * 0.28) / 1.1), x = 262 + n * 8, y = lerp(118, 202, q * q); if (q <= 0) continue; g.beginPath(); g.moveTo(x - 9, y - 5); g.bezierCurveTo(x - 3, y - 13, x + 3, y + 5, x + 10, y - 4); ink('206,156,110', 1, 2.4); }
        // 那时的剪刀：一整片铁弯过来，两片刀口对着夹
        at(296, 78, 0.18, () => { const o = 0.16 + (on ? 0 : 0.13 * Math.abs(Math.sin(s * 3)) * (1 - c)); g.beginPath(); g.moveTo(-15, 34); g.bezierCurveTo(-26, -14, 26, -14, 15, 34); ink('170,190,226', 1, 6); for (const e of [-1, 1]) at(e * 15, 32, e * (0.26 - o), () => { poly([[-e * 7, 0], [e * 5, 0], [e * 4, 26], [-e * 10, 74]], '#8fa2cc', LAMP, 1, 1.5); seg(-e * 3, 6, -e * 8, 64, FAIR, 0.6, 1); }); }); });
      people([[40, 238, 1], [80, 250, 2], [220, 250, 3], [372, 244, 1], [-40, 244, 2], [440, 244, 3]], now, 0.7, 5.4);
    },
    image({ s, now }) {
      const H = 232, a = ramp(s, 0.2, 1.8), b = ramp(s, 1.8, 3.8), c = ramp(s, 3.8, 5.8); scene(H, 0.6, 0.5); // 上面的光照在男人身上，他也发出一样的光芒；男人的光再照在女人身上
      haze(96, 62, 190, 0.9 * a, FAIR); light(96, 62, 17, FAIR, a); rays(96, 62, 26, 56, 24, FAIR, 0.9 * a, now);
      if (b > 0.1) drops([126, 92], [180, 142], 5, now, FAIR, b); haze(204, 166, 100, 0.7 * b, LAMP); light(204, 166, 12, LAMP, lerp(0.5, 1, b)); rays(204, 166, 20, lerp(20, 44, b), 24, FAIR, 0.95 * b, now);
      if (c > 0.1) drops([236, 178], [294, 198], 4, now, LAMP, c); haze(322, 208, 80, 0.7 * c, PINK); light(322, 208, 12, PINK, lerp(0.5, 1, c)); rays(322, 208, 20, lerp(20, 36, c), 20, LAMP, 0.95 * c, now);
    },
    made({ s, now }) {
      const H = 212; scene(H, 1, 0.8); // 园子里：先有一点光，再从它旁边分出另一点
      for (const [x, z] of [[-270, 1.1], [-130, 1.3], [52, 1.25], [350, 1.3], [470, 1.1], [610, 1.3]]) { const top = H - 78 * z; g.beginPath(); g.moveTo(x - 8 * z, H + 8); g.quadraticCurveTo(x - 1, H - 30, x - 5 * z, top); g.lineTo(x + 5 * z, top); g.quadraticCurveTo(x + 3, H - 30, x + 9 * z, H + 8); g.closePath(); fill('#3a3040'); ink(CLAY, 0.9, 1.2); for (let n = 0; n < 60; n++) { const a = n * 2.4, q = Math.sqrt(n / 60); leaf(x + Math.cos(a) * q * 44 * z, top - 4 + Math.sin(a) * q * 32 * z, a + Math.sin(now * 0.7 + n) * 0.08, 1); } for (let n = 0; n < 6; n++) { ell(x + Math.cos(n * 2.1) * 26 * z, top + Math.sin(n * 2.7) * 18 * z, 3.4, 3.4); fill('#c8743e'); ink(CLAY, 1, 0.8); } }
      for (let n = 0; n < 80; n++) { const x = L + n * 15.5, y = 222 + (n * 17) % 34; for (const d of [-2, 0, 2]) seg(x, y, x + d, y - 6, '150,196,128', 0.55, 1); } const k = ramp(s, 1.8, 5), x = lerp(200, 170, k), x2 = lerp(200, 236, k); haze(200, 176, 120, 0.6, FAIR);
      if (k > 0.02) { for (let n = 0; n < 5; n++) { const o = n - 2; g.beginPath(); g.moveTo(x, 182 + o * 3); g.quadraticCurveTo((x + x2) / 2, 182 + o * 6, x2, 184 + o * 2.4); ink(FAIR, 0.8 * (1 - ramp(s, 5, 6.8) * 0.55), 1.2); } light(x2, 184, lerp(4, 13, k), PINK, k); } light(x, 182, 14, LAMP, 1);
    },
    angels({ s, now }) {
      const H = 222; scene(H, 0.7, 0.5); haze(200, 70, 230, 0.5 * ramp(s, 0, 3), FAIR); // 高处一圈白光朝着她；她头上蒙着布
      [[56, 104], [90, 62], [140, 34], [200, 24], [260, 34], [310, 62], [344, 104], [-70, 92], [470, 92]].forEach(([x, y], n) => { const k = ramp(s, 0.2 + n * 0.25, 1.8 + n * 0.25), yy = y + Math.sin(now * 0.9 + n) * 2; haze(x, yy, 50, 0.8 * k, FAIR); light(x, yy, 7.5, FAIR, k); ring(x, yy, 14, FAIR, 0.7 * k, 1); });
      const k = ramp(s, 2.6, 5); haze(200, 190, 110, 0.7 * k, PINK); light(200, 190, 14, PINK, 1); veil(200, 190, 14, ramp(s, 1.2, 3), PINK); people([[60, 240, 1], [100, 250, 2], [142, 242, 3], [258, 242, 4], [300, 250, 5], [342, 240, 1], [-40, 244, 1], [440, 244, 2]], now, 0.8, 5.6);
    },
    both({ s, now }) {
      const H = 240, k = ramp(s, 0.4, 3), top = ramp(s, 4, 6), a = now * 0.35, P = (t) => [200 + Math.cos(t) * 92, 164 + Math.sin(t) * 44]; scene(H, 0.9, 0.5); high(200, 38, 12, now, lerp(0.25, 1, top)); // 她从他来，他又从她来，转成一个圆；整个圆都从上面的光来
      for (const [o, c] of [[0, LAMP], [Math.PI, PINK]]) { const pts = []; for (let m = 0; m <= 30; m++) pts.push(P(a + o + 0.24 + (m / 30) * (Math.PI - 0.48) * k)); path(pts); ink(c, 0.35, 7); path(pts); ink(c, 1, 2); for (let n = 0; n < 4; n++) { ell(...P(a + o + 0.3 + ((now * 0.3 + n / 4) % 1) * (Math.PI - 0.6)), 2.6, 2.6); fill(`rgba(${FAIR},${k})`); } const [x, y] = P(a + o); haze(x, y, 60, 0.5, c); light(x, y, 12, c, 1); }
      if (top > 0.02) for (let n = 0; n < 12; n++) { const [x, y] = P((n / 12) * TAU), q = (now * 0.3 + n * 0.37) % 1; ell(lerp(200, x, q), lerp(52, y, q), 1.9, 1.9); fill(`rgba(${FAIR},${top * Math.sin(Math.PI * q)})`); }
    },
    judge({ s, now }) {
      const H = 216; room(H, '#1a2342', [-80, 480]); hang(110, 74, 1, now); hang(290, 74, 1, now); // 聚会里她正向上祷告，布叠在一边；众人看着，各自想
      for (let n = 0; n < 7; n++) { const t = (now * 0.2 + n / 7) % 1; ell(200 + Math.sin(t * 6 + n) * 6, lerp(168, 20, t), 2.6, 2.6); fill(`rgba(${PINK},${Math.sin(Math.PI * t)})`); } haze(200, 190, 80, 0.5, PINK); light(200, 190, 13, PINK, 1);
      box(248, 208, 54, 9, '#5a4030', CLAY, 1, 1.3); seg(254, 217, 254, 238, CLAY, 1, 2.6); seg(296, 217, 296, 238, CLAY, 1, 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(253 + n, 200 - n * 7, 44 - n * 2, 8, 3.5); fill('#5a4a6e'); ink(FAIR, 1, 1.2); }
      [[44, 214], [70, 236], [108, 250], [152, 246], [336, 250], [362, 232], [372, 208], [-30, 236], [440, 236]].forEach(([x, y], n) => { light(x, y, 7, n % 3 === 1 ? PINK : LAMP, 1); const k = ramp(s, 1 + n * 0.35, 2.4 + n * 0.35), d = Math.atan2(190 - y, 200 - x); for (let m = 0; m < 3; m++) { ell(x + Math.cos(d) * (13 + m * 8), y + Math.sin(d) * (13 + m * 8), 1.9, 1.9); fill(`rgba(${FAIR},${k * (0.95 - m * 0.2)})`); } });
    },
    hair({ s, now }) {
      const H = 240, k = ramp(s, 0.4, 3.6), d = ramp(s, 3.4, 5.6); scene(H, 0.9, 0.5); // 同样长的头发：左边那点光暗下去，右边那点光披着它，亮起来
      const locks = (x, y, c, a) => { for (let n = 0; n < 21; n++) { const o = (n - 10) / 10, len = (118 - Math.abs(o) * 14) * k; if (len < 4) continue; const pts = []; for (let m = 0; m <= 18; m++) { const t = m / 18; pts.push([x + o * (3 + 13 * Math.sin(Math.min(1, t * 1.7) * 1.57)) + Math.sin(t * 7 + now * 0.9 + n * 0.12) * 4 * t, y - 20 + t * len]); } path(pts); ink(c, a * (0.75 + 0.125 * ((n * 7) % 3)), 2.2); } seg(x - 5, y - 15, x + 5, y - 15, RED, a, 3.4); }; // 一束头发，用绳扎着，挂在光的旁边
      locks(156, 104, '150,120,96', lerp(1, 0.6, d)); light(108, 104, 13, LAMP, lerp(1, 0.4, d)); haze(292, 150, 130, 0.9 * d); locks(340, 104, '232,184,116', 1); rays(292, 104, 24, lerp(24, 44, d), 20, GOLD, 0.85 * d, now); light(292, 104, 13, PINK, 1); people([[36, 248, 1], [200, 246, 2], [368, 248, 3], [-40, 246, 1], [440, 246, 2]], now, 0.6, 5);
    },
    churches({ s }) {
      sky(1); hills(150, L, R, 1); g.fillStyle = '#141d38'; g.fillRect(L, 150, R - L, 500); for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, 158 + n * 24 + Math.sin(x * 0.014 + n * 1.7) * 9]); path(pts); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill(n % 2 ? '#16203e' : '#1a2648'); path(pts); ink(PALE, 0.5, 1); } // 一处一处聚会的屋子，远近都一样
      [[62, 164, 0.8], [172, 160, 0.7], [292, 166, 0.8], [-80, 170, 0.8], [440, 168, 0.8], [560, 172, 0.9], [-220, 176, 0.9], [118, 206, 1.05], [246, 210, 1.1], [352, 208, 1.05], [48, 250, 1.3], [190, 254, 1.35], [322, 252, 1.3], [-110, 246, 1.3], [470, 248, 1.3], [620, 250, 1.3]].forEach(([x, y, z], n) => { const k = ramp(s, 0.3 + n * 0.2, 1.4 + n * 0.2); house(x, y, 44 * z, 32 * z, k); for (const [a, c] of [[-30, LAMP], [30, PINK]]) light(x + a * z, y - 2, 3.6 * z, c, k); });
    },
    worse({ s, now }) {
      const H = 214, k = ramp(s, 0.6, 5.4); room(H, '#1c2342', [-80, 480]); // 人越聚越多，屋里反倒越来越暗，灯火越缩越小
      hang(200, 84, 2.1, now, lerp(1, 0.22, k)); hang(-40, 84, 1.3, now, lerp(1, 0.2, k)); hang(440, 84, 1.3, now, lerp(1, 0.2, k)); g.fillStyle = `rgba(6,4,12,${0.4 * k})`; g.fillRect(L, -80, R - L, 700); MEET.forEach(([x, y], n) => { const q = ramp(s, n * 0.1, 1.4 + n * 0.1), X = lerp(x + (x < 200 ? -260 : 260), x, q); light(X, y, 6.2, LAMP, lerp(1, 0.4, k)); if (n % 3 === 0) light(X, y, 6.2, RED, 0.85 * k); });
    },
    split({ s, now }) {
      const H = 178, k = ramp(s, 0.8, 4.4); room(H, '#1a2342', [70, 330, -190, 590]); hang(200, 84, 1.4, now, 0.8); // 同在一间屋里，地裂开，一伙一伙站开了
      [130, 268, -34, 434].forEach((c) => { const P = [[c, H], [c - 9, H + 16], [c + 8, H + 32], [c - 7, H + 50], [c + 10, H + 70], [c, H + 120]], w = 12 * k; if (w > 0.3) poly([...P.map(([x, y], n) => [x - w * (0.25 + n * 0.2), y]), ...P.map(([x, y], n) => [x + w * (0.25 + n * 0.2), y]).reverse()], '#04060e', RED, 0.95 * k, 1.5); const W = [[c, H], [c + 6, H - 26 * k], [c - 5, H - 58 * k], [c + 4, H - 100 * k]]; path(W); ink('4,6,14', k, 3.4); path(W); ink(RED, 0.7 * k, 1); });
      FACTION.forEach(([x, y, a, b, c]) => light(lerp(200 + (x - 200) * 0.62 + a * 2.1, x + a, k), lerp(226 + b * 2, y + b, k), 6.2, c, 1));
    },
    tested({ s, now }) {
      const H = 200, k = ramp(s, 1, 5); scene(H, 0.6, 0.5); for (let n = 0; n < 46; n++) { const t = (now * (0.35 + (n % 5) * 0.05) + n * 0.137) % 1, x = -400 + t * 1100, y = 30 + (n * 47) % 220; path([[x, y], [x + 26, y - 4], [x + 60, y + 2]]); ink(PALE, 0.65 * Math.sin(Math.PI * t), 1.4); } // 大风吹过一伙一伙的人：多半被吹得歪、暗下去，稳得住的几个看出来了
      FACTION.forEach(([x, y, a, b, c], n) => { const good = n % 7 === 2 || n === 11, X = x + a + (good ? 0 : (8 + 5 * Math.sin(now * 5 + n)) * k), Y = y + b; if (good) { haze(X, Y, 46, 0.9 * k, GOLD); light(X, Y, lerp(6, 9, k), c, 1); ring(X, Y, 15, GOLD, k, 2); } else { light(X, Y, 5.8, c, lerp(1, 0.3, k)); for (let m = 1; m < 4; m++) { ell(X + m * 7, Y - m, 2.4 - m * 0.5, 1.6 - m * 0.3); fill(`rgba(${c},${0.4 * k})`); } } });
    },
    greedy({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 4), dr = ramp(s, 3, 5.6); room(H, '#1a2342', [200, -190, 590]); hang(96, 76, 1.1, now); hang(304, 76, 1.1, now, 0.6); // 一张桌子：左边的抢着吃喝，酒罐都倒了；右边的碗是空的
      const sw = Math.sin(now * 2.6) * 9 * dr, X = 74 + sw; haze(X, 148, 60, 0.6, LAMP); light(X, 148, 11, LAMP, 1); light(X, 148, 11, RED, 0.65 * dr); if (dr > 0.4) for (let n = 0; n < 3; n++) { const q = Math.sin(now * 3) * 0.3; g.beginPath(); g.arc(X, 148, 18 + n * 6, 3.9 + q, 5.5 + q); ink(RED, 0.8 - n * 0.2, 1.4); }
      table(200, 196, 330, 46); for (let n = 0; n < 7; n++) { const q = ramp(s, 0.3 + n * 0.35, 1.5 + n * 0.35); loaf(lerp(218 + n * 17, [76, 94, 112, 85, 103, 94, 130][n], q), lerp(194, [194, 194, 194, 186, 186, 178, 194][n], q) - Math.sin(Math.PI * q) * 30, 1.15); } at(196, 193, -1.5 * dr, () => jar(0, 0, 42, 1)); cup(46, 194, 26, '170,40,66');
      if (dr > 0.3) { ell(150, 194, 22 * dr, 3); fill('rgba(170,40,66,0.95)'); seg(142, 198, 142, 244, '176,40,64', dr, 4); for (let n = 0; n < 4; n++) { const t = (now * 0.9 + n / 4) % 1; ell(142, 200 + t * 44, 2.4, 3.6); fill('rgba(206,70,92,1)'); } ell(142, 249, 34 * dr, 5.5); fill('rgba(150,34,58,0.95)'); }
      for (const x of [262, 330]) { bowl(x, 194, 17, null); light(x + 4, 166, lerp(9, 5.5, k), LAMP, lerp(1, 0.45, k)); } people([[210, 252, 1], [274, 252, 2], [340, 248, 3], [-60, 244, 1], [450, 244, 2]], now, 0.4, 5);
    },
    shamed({ s, now }) {
      const H = 222, k = ramp(s, 1, 4.6); sky(0.9); hills(H, L, R, 0.5); ground(H); house(-70, H, 80, 60, 1); house(-190, H, 80, 66, 1); house(480, H, 84, 64, 1); house(600, H, 84, 58, 1); // 屋里有桌有灯有吃的；没有的人退到门外，缩成一小点
      box(30, 62, 218, H - 62, '#2a2636', CLAY, 1, 1.9); box(22, 54, 234, 10, '#4a4038', CLAY, 1, 1.5); haze(118, 140, 88, 0.75, '244,176,96'); box(206, 146, 42, H - 146, '#0f1830', CLAY, 1, 1.4); lamp(118, 100, 1.1, now); seg(80, 101, 150, 101, CLAY, 1, 2.6); for (const x of [58, 104, 146, 184]) light(x, 166 + (x % 3) * 2, 8, LAMP, 1); table(118, 188, 140, 32); for (const [x, y] of [[74, 186], [92, 186], [83, 178]]) loaf(x, y, 1.1); cup(120, 186, 24); jar(156, 186, 34, 1);
      [[218, 208, 292, 236], [226, 214, 320, 246], [212, 214, 342, 234]].forEach(([a, b, c, d]) => { const x = lerp(a, c, k), y = lerp(b, d, k); for (let m = 0; m < 6; m++) { ell(lerp(a, x, m / 6), lerp(b, y, m / 6) + 6, 1.7, 1); fill(`rgba(${LAMP},${0.45 * k})`); } light(x, y, lerp(8, 4, k), LAMP, lerp(1, 0.5, k)); bowl(x + 13, y + 9, 7, null); });
    },
    night({ s, now, p, B }) {
      const H = 216, b = p.broke, c = p.cup, up = p.up, y = lerp(203, 118, up), d = 15 * b; room(H, '#171e3a', [-196, 60, 340, 596]); hang(120, 58, 1.1, now); hang(280, 58, 1.1, now); // 那一夜的桌子：先拿起饼，再掰开，再拿起杯
      [80, 112, 144, 256, 288, 320].forEach((x, n) => light(x, 178 + (n % 2) * 3, 6.6, LAMP, 1)); haze(200, 160, 130, 0.85); love(200, 166, 13, now); table(200, 206, 330, 38); if (c > 0.3) { haze(236, 104, 60, 0.9 * c); rays(236, 100, 30, 44, 16, GOLD, 0.8 * c, now); } cup(236, lerp(203, 120, c), 34, '170,40,66');
      if (up > 0.3) haze(lerp(140, 200, up), y - 7, 60, 0.8 * up); for (const e of [-1, 1]) at(lerp(140, 200, up) + e * d, y - 7 - (e > 0 ? 13 * b * p.cu : 0), e * 0.22 * b, () => { g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(e * 26, -13, e * 28, 11, 0, 11); if (b > 0.05) { g.lineTo(e * 4, 5); g.lineTo(-e * 2, 1); g.lineTo(e * 4, -5); } g.closePath(); fill('#8a5c34'); ink(CLAY, 1, 1.6); seg(e * 9, -7, e * 11, 5, CLAY, 0.8, 1.2); });
      if (B.p.broke && !B.p.cup) for (let n = 0; n < 7; n++) { const t = cl((s - 1.2 - n * 0.2) / 2); if (t > 0 && t < 1) { ell(200 + (n - 3) * 4, lerp(120, 198, t * t), 1.6, 1.6); fill(`rgba(${CLAY},1)`); } }
      [[60, 236], [104, 248], [152, 252], [248, 252], [296, 248], [340, 236]].forEach(([x, y1], n) => { light(x, y1, 7, LAMP, 1); if (B.p.cup) { const t = (now * 0.25 + n / 6) % 1; ell(lerp(236, x, t), lerp(110, y1, t * t), 2.2, 2.2); fill(`rgba(255,200,150,${Math.sin(Math.PI * t) * c})`); } });
    },
    until({ s, now }) {
      const H = 196, k = ramp(s, 3.6, 6.8), d = ramp(s, 0.2, 1.6), y0 = lerp(H + 10, 142, k); scene(H, 0.7, 0.8); // 左边金光熄成一圈，那是他的死；一桌接一桌的饼和杯，一直排到他再来的天亮
      haze(338, H, 300, 0.7 * k, '232,176,96'); if (k > 0.01) { love(338, y0, 19, now, k); rays(338, y0, 30, lerp(30, 60, k), 26, GOLD, 0.95 * k, now); } ground(H);
      light(34, 140, 13, GOLD, 1 - d); ring(34, 140, 13, GOLD, d, 2); ring(34, 140, 20, GOLD, 0.35 * d, 1); for (let n = 0; n < 5; n++) { const x = 68 + n * 66, y = 224 - (n % 2) * 6, a = ramp(s, 1.2 + n * 0.6, 2.2 + n * 0.6); fade(a, () => { haze(x, y - 14, 44, 0.6); box(x - 23, y, 46, 6, '#5a4030', CLAY, 1, 1.2); for (const e of [-18, 18]) seg(x + e, y + 6, x + e, y + 22, CLAY, 1, 2.4); loaf(x - 10, y, 1.05); cup(x + 11, y, 20); light(x - 16, y + 30, 5.2, LAMP, 1); light(x + 14, y + 32, 5.2, LAMP, 1); }); }
    },
    unworthy({ s, now }) {
      const H = 214, k = ramp(s, 1, 2.6), st = ramp(s, 2.4, 5.6), x = lerp(330, 262, k) + 30 * st, y = lerp(150, 176, k) + 58 * st; scene(H, 0.6, 0.4); haze(200, 150, 150, lerp(0.85, 0.2, st)); table(200, 196, 240, 42); // 随手一抓，杯子打翻，红的酒漫过来，染到他自己身上
      loaf(142, 193, 2); at(lerp(226, 238, k), 193, 1.45 * k, () => cup(0, 0, 58, k > 0.4 ? '20,14,24' : '170,40,66')); if (st > 0.01) { ell(292 - 4 * st, 193, 28 * st, 3.6); fill('rgba(176,40,64,1)'); g.beginPath(); g.moveTo(306, 194); g.bezierCurveTo(312, 206, 308, 216, 310, 246); ink('176,40,64', st, 6); ell(286, 246, 74 * st, 9 * st); fill('rgba(150,30,54,0.95)'); ink(RED, 0.9, 1.3); }
      light(x, y, 10, LAMP, 1 - st * 0.75); light(x, y, 10, RED, st); if (st > 0.4) for (let n = 0; n < 2; n++) ring(x, y, 15 + n * 6, RED, (0.9 - n * 0.3) * st, 1.4); people([[44, 238, 1], [82, 250, 2], [120, 242, 3], [-40, 244, 1], [440, 244, 2]], now, 0.8, 6);
    },
    examine({ s, now }) {
      const H = 232, k = cl((s - 0.4) / 4.6), a = -2.6 + k * 6, C = [136, 134], g2 = ramp(s, 5.2, 7), q = seeded(8), lx = C[0] + Math.cos(a) * 74, ly = C[1] + Math.sin(a) * 70; scene(H, 0.7, 0.4); // 人自己是一团大光，身上有看不清的暗斑；拿灯绕着照一圈，照到的都现出来、褪掉，才转向桌上的饼和杯
      haze(...C, 160, 0.55 + 0.35 * g2, LAMP); for (let n = 0; n < 6; n++) { ell(...C, 58 - n * 7, 58 - n * 7); fill(`rgba(${LAMP},${0.16 + 0.1 * g2})`); } for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU, d = 22 + q() * 22, w = 9 + q() * 7, d1 = (k * 7.8 - t) / 0.7, on = ease(cl(d1)), off = ease(cl(d1 - 1.6)), x = C[0] + Math.cos(t - 2.6) * d, y = C[1] + Math.sin(t - 2.6) * d; if (off > 0.98) continue; g.beginPath(); for (let m = 0; m <= 16; m++) { const u = (m / 16) * TAU; g.lineTo(x + Math.cos(u) * w * (1 + 0.25 * Math.sin(u * 3 + n)), y + Math.sin(u) * w * 0.8 * (1 + 0.2 * Math.cos(u * 2 + n))); } g.closePath(); fill(`rgba(16,20,44,${lerp(0.1, 0.95, on) * (1 - off)})`); ink(RED, on * (1 - off), 1.6); }
      lamp(lx + 14, ly + 10, 1.15, now);
      haze(312, 168, 90, 0.3 + 0.55 * g2); table(312, 196, 118, 42); loaf(286, 193, 1.7); cup(334, 193, 44); for (let n = 0; n < 4; n++) { ell(lerp(232, 254, n / 3), lerp(164, 176, n / 3), 2.4, 2.4); fill(`rgba(${GOLD},${g2})`); }
    },
    sick({ s, now }) {
      const H = 200; room(H, '#161c36', [-150, 550]); hang(200, 70, 1, now, 0.45); box(166, 132, 68, 7, '#5a4030', CLAY, 0.9, 1.2); loaf(184, 131, 1.1, 0.8); cup(214, 131, 22, '120,30,52', 0.8); // 一排草席：有的弱，有的病，有的睡着了，只剩一圈
      [[60, 214, 0], [156, 210, 1], [256, 214, 2], [348, 210, 0], [104, 244, 2], [206, 246, 0], [306, 244, 1], [-50, 226, 1], [450, 228, 2]].forEach(([x, y, m], n) => { poly([[x - 38, y + 11], [x - 30, y + 2], [x + 40, y + 2], [x + 32, y + 11]], '#4a4038', CLAY, 0.9, 1.2); for (let q = 0; q < 8; q++) seg(x - 27 + q * 8.6, y + 3, x - 34 + q * 8.6, y + 10, CLAY, 0.45, 0.8); for (const d of [0, 1]) { g.beginPath(); g.roundRect(x + 14 + d, y + 1 - d * 5, 20 - d * 2, 5, 2); fill('#33406c'); ink(PALE, 0.8, 1.1); } const k = ramp(s, 0.6 + n * 0.35, 2.4 + n * 0.35), X = x - 6, Y = y - 4; if (m === 2) { light(X, Y, 6.4, LAMP, 1 - k); ring(X, Y, 6.4, LAMP, 0.9 * k, 1.5); } else if (m === 1) { light(X, Y, 6.4, LAMP, 1 - 0.8 * k); light(X, Y, 6.4, RED, (0.5 + 0.25 * Math.sin(now * 2 + n)) * k); } else light(X, Y, lerp(6.4, 4.4, k), LAMP, lerp(1, 0.4 + 0.12 * Math.sin(now * 1.6 + n), k)); });
    },
    turn({ s, now }) {
      sky(0.7); hills(196, L, R, 0.5); const Y = (x) => 196 + 78 * ease((x - 190) / 190), pts = [], G = 248, k = ramp(s, 0.2, 2.4), b = ramp(s, 3.4, 6.6); for (let x = L; x <= R; x += 10) pts.push([x, Y(x)]); path(pts); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#1a2648'); path(pts); ink(LAMP, 0.9, 1.6); // 众光顺着坡往黑处滑；滑到半路的几个被金光拦住，转回来
      const dk = g.createRadialGradient(410, 270, 10, 410, 270, 190); dk.addColorStop(0, 'rgba(4,2,8,1)'); dk.addColorStop(0.5, 'rgba(20,4,12,0.8)'); dk.addColorStop(1, 'rgba(20,4,12,0)'); g.fillStyle = dk; g.fillRect(200, 60, R - 200, 500);
      for (let n = 0; n < 14; n++) { const t = (now * 0.12 + n / 14) % 1, x = lerp(262, 440, t); light(x, Y(x) - 9 - (n % 3) * 7, 5, RED, 0.85 * Math.sin(Math.PI * t)); } haze(G, Y(G) - 46, 100, 0.9 * k); love(G, Y(G) - 58, 14, now, k);
      [[0, 0], [22, 5], [44, -3]].forEach(([d, e]) => { const x = lerp(lerp(70 - d, G - 14 - d * 0.7, k), 150 - d * 1.5, b); light(x, Y(x) - 9 + e * 0.6, 7.4, LAMP, 1); ring(x, Y(x) - 9 + e * 0.6, 13, GOLD, b, 1.4); }); if (b > 0.05) { const Q = []; for (let m = 0; m <= 20; m++) { const t = (m / 20) * b, x = lerp(G - 10, 162, t); Q.push([x, Y(x) - 24 - Math.sin(Math.PI * t) * 24]); } path(Q); ink(GOLD, 0.95, 2); } people([[30, 214, 1], [70, 230, 2], [-60, 216, 3], [-120, 230, 1]], now, 0.7, 5.4);
    },
    wait({ s, now }) {
      const H = 200, k = ramp(s, 0.6, 5), glow = ramp(s, 5, 6.8); room(H, '#1c2444', [-190, 60, 590]); hang(132, 72, 1.1, now); hang(236, 72, 1.1, now); box(306, 100, 58, 100, '#0a1226', CLAY, 1, 1.6); for (const [a, b] of [[320, 118], [346, 128], [334, 146]]) { ell(a, b, 1.2, 1.2); fill(`rgba(${FAIR},0.9)`); } // 饭摆好了，谁也没动，等最后一个从门口走进来坐下
      haze(180, 206, 170, 0.35 + 0.5 * glow); for (const x of [86, 130, 176, 222]) light(x, 178, 7.4, LAMP, 1); ell(178, 212, 134, 28); fill('#5a4030'); ink(CLAY, 1, 1.8); ell(178, 210, 124, 23); ink(CLAY, 0.4, 1); jar(126, 210, 26, 1); loaf(178, 214, 2.3); cup(212, 216, 28); for (const [x, y] of [[88, 214], [122, 228], [152, 202], [244, 226], [258, 206]]) bowl(x, y, 11, '214,206,120'); for (const [x, y] of [[32, 224], [78, 246], [132, 256], [190, 257]]) light(x, y, 7.4, LAMP, 1);
      const x = k < 0.5 ? lerp(346, 330, k * 2) : lerp(330, 262, k * 2 - 1), y = k < 0.5 ? lerp(184, 222, k * 2) : lerp(222, 248, k * 2 - 1); ring(262, 248, 11, LAMP, 0.85 * (1 - ramp(k, 0.8, 1)), 1.3); light(x, y, lerp(5.5, 7.4, k), LAMP, 1); ring(x, y, 14, GOLD, glow, 1.6); light(-60, 236, 7, LAMP, 1); light(450, 236, 7, LAMP, 1);
    },
    home({ s, now }) {
      const H = 224, k = ramp(s, 1, 4.6), o = ramp(s, 4.6, 6); scene(H, 1, 0.7); house(-90, H, 80, 60, 0.7); house(500, H, 84, 64, 0.7); house(326, H, 92, 70, 1); // 饿了的先在自己家里吃；远处聚会的屋子亮着灯等他
      box(36, 84, 176, H - 84, '#2a2636', CLAY, 1, 1.9); box(28, 75, 192, 10, '#4a4038', CLAY, 1, 1.5); haze(118, 160, 72, 0.75, '244,176,96'); const arch = (w, h) => { g.beginPath(); g.moveTo(80 - w, H); g.lineTo(80 - w, H - h); g.arc(80, H - h, w, Math.PI, TAU); g.lineTo(80 + w, H); g.closePath(); }; arch(26, 24); fill('#5b4334'); ink(CLAY, 1, 1.6); arch(12, 12); fill('#12080c'); ink(CLAY, 1, 1.2); fire(80, H - 1, 0.5, now); table(162, 198, 74, 26); lamp(190, 122, 0.8, now); seg(168, 123, 206, 123, CLAY, 1, 2.2);
      bowl(154, 195, 14, '214,206,120', 1 - 0.75 * k); if (k < 0.5) loaf(182, 195, 1.1); light(122, 188, lerp(5.5, 9, k), LAMP, lerp(0.55, 1, k)); [[270, 238], [292, 246], [376, 240]].forEach(([x, y]) => light(x, y, 6, LAMP, 1)); for (let n = 0; n < 7; n++) { ell(222 + n * 11, 230 + Math.sin(n) * 2, 2.2, 1.3); fill(`rgba(${GOLD},${cl(o * 7 - n)})`); }
    },
    come({ s, now }) {
      const H = 168, k = ramp(s, 0.4, 6.6), Q = (t) => [lerp(18, 262, t) + Math.sin(t * 7) * 22 * (1 - t), lerp(174, 240, t)]; sky(1); hills(H, L, R, 1); ground(H); // 信先到了，摊在他们中间；他自己还在路上，慢慢走近
      for (const e of [-1, 1]) { const pts = []; for (let m = 0; m <= 34; m++) { const [x, y] = Q(m / 34); pts.push([x, y + e * lerp(3, 13, m / 34)]); } path([[L, 172 + e], ...pts]); ink(PALE, 0.7, 1.3); } for (let n = 0; n < 40; n++) { const t = n / 40; if (t > k * 0.72 - 0.03) break; const [x, y] = Q(t); ell(x, y + (n % 2 ? 3 : -1), lerp(1.2, 3, t), lerp(0.7, 1.6, t)); fill(`rgba(${ORANGE},0.9)`); } const [px, py] = Q(k * 0.72); haze(px, py - 6, 50, 0.6, ORANGE); paul(px, py - 6, lerp(4.5, 9, k), now); seg(px + 12, py + 4, px + 15, py - 30, CLAY, k, 2.2);
      house(276, 208, 62, 50, 1); house(346, 206, 66, 66, 1); house(440, 208, 80, 56, 1); house(580, 208, 70, 62, 1); scroll(334, 230, 60, 32, 1, 1); [[286, 238], [310, 260], [360, 260], [384, 240], [416, 240], [456, 250]].forEach(([x, y], n) => light(x, y + Math.sin(now + n) * 0.8, 6.2, LAMP, 1));
    },
  };
};

// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const NEAR = { night: [2, 200, 165, 125] };
for (const n of Object.keys(NEAR)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(NEAR)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
