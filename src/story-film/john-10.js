// 《约翰福音》第 10 章故事版的画面：石头羊圈和门、认得声音的羊、好牧人与逃走的雇工、冬天的所罗门廊、又拿起石头。
// 光的说法照第 1、9 章：耶稣（也是比喻里的牧人）金，贼与强盗 红，看门的 蓝白，雇工 土黄 HIRE，陌生人 灰褐 STRANGE，质问的首领 淡紫，听的人 蓝白，约翰 橙，那个看见了的人 薄荷绿 BORN。
// 羊圈是当时野地里那种：石头堆的矮墙，墙头压着荆棘，留一个口子当门。foldP(K) 给出羊圈和羊，后面几章也可以用。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, PHAR, RND, STONE, WOOD } from './john-1.js';
import { lukeProps as nineteen } from './luke-19.js';
import { BORN, nineProps } from './john-9.js';

const FOE = '226,110,88', HIRE = '214,176,120', STRANGE = '168,146,140';

export function foldP(K) {
  const { g, ell, fill, ink, path, seg } = K, { shape, haze } = nineProps(K), ewe = nineteen(K).lamb;
  const RX = 150, RY = 44, H = 30, GAP = 0.2;
  /** 乱石堆的墙：大小不一的粗石一块块摞着，墙顶高低不平，圈也不是正圆 */
  const wob = (t) => 1 + 0.045 * Math.sin(t * 3 + 0.6) + 0.03 * Math.sin(t * 5 + 2);
  const wall = (x, y, k, a, b, front) => { const A = (t) => [x + Math.cos(t) * RX * k * wob(t), y + Math.sin(t) * RY * k * wob(t)], N = Math.max(4, Math.round((Math.abs(b - a) / Math.PI) * 22)), top = [], bot = []; for (let n = 0; n <= 30; n++) { const [u, v] = A(lerp(a, b, n / 30)); bot.push([u, v]); top.push([u, v - (H - 4) * k]); } path([...bot, ...top.reverse()]); g.closePath(); fill(front ? '#34364a' : '#262a42'); for (let r = 3; r >= 0; r--) for (let n = 0; n < N; n++) { const [c, d, e, f] = RND[(n * 5 + r * 47 + (front ? 90 : 0)) % 300]; if (r === 3 && c > 0.72) continue; const [u, v] = A(lerp(a, b, (n + 0.25 + (r % 2) * 0.45 + (c - 0.5) * 0.3) / N)), w = (8.6 + d * 6) * k, h = (4.2 + e * 2.6) * k; ell(u, v - (4 + r * 7.4 + (f - 0.5) * 3) * k, w, h, (f - 0.5) * 0.35); fill(front ? ['#7c7884', '#69677a', '#8b8379', '#5d6076'][(n + r * 3) % 4] : ['#4c506a', '#434861', '#555468', '#3d425c'][(n + r * 3) % 4]); ink(STONE, front ? 0.62 : 0.32, 0.9); } for (let n = 0; n < 20; n++) { const [u, v] = A(lerp(a, b, (n + 0.5) / 20)), [c, d] = RND[n + 200]; if (c < 0.3) continue; for (const e of [-1, 0.2, 1]) seg(u - e * 5 * k, v - (H - 2) * k, u + (e * 8 + (c - 0.5) * 12) * k, v - (H + 5 + d * 8) * k, '150,128,104', front ? 0.85 : 0.5, 0.9); } };
  /** 羊圈：中间在 (x, y)，门在正前面。open 门开多少；inside 画在墙中间的东西；glow 门口的光 */
  const fold = (x, y, k, { open = 0, inside, leaf = 1, glow = 0 } = {}) => { ell(x, y, RX * k, RY * k); fill('#3a3644'); wall(x, y, k, Math.PI, TAU, 0); inside?.(); if (glow > 0) haze(x, y + RY * k - 8, 90 * k * glow, 60 * k * glow, 1.6 * glow); wall(x, y, k, Math.PI, Math.PI / 2 + GAP, 1); wall(x, y, k, Math.PI / 2 - GAP, 0, 1); const gx = x - RX * k * Math.sin(GAP), gw = 2 * RX * k * Math.sin(GAP), gy = y + RY * k * 0.98; if (leaf) { const w = gw * (1 - open * 0.8); for (let n = 0; n < 4; n++) seg(gx + 1, gy - (5 + n * 7) * k, gx + w, gy - (5 + n * 7) * k + open * 5 * k, WOOD, 1, 2.6 * k); for (let n = 0; n < 4; n++) seg(gx + 2 + (n * (w - 3)) / 3, gy - 1, gx + 2 + (n * (w - 3)) / 3, gy - 30 * k, WOOD, 1, 2.4 * k); } };
  /** 牧人的杖：一根没修直的长树枝，顶上带个节疤 */
  const crook = (x, y, k = 1, a = 1) => { for (const [c, w] of [['60,42,30', 5], [WOOD, 3.2]]) { shape([[x - 1 * k, y + 15 * k], [x + 2 * k, y, x - 0.5 * k, y - 14 * k], [x - 2 * k, y - 26 * k, x + 1.5 * k, y - 38 * k]]); ink(c, a, w * k); } if (a > 0.3) { ell(x + 1.4 * k, y - 38 * k, 3 * k, 3.6 * k); fill('#a57c50'); ell(x + 0.6 * k, y - 16 * k, 2.4 * k, 1.8 * k); fill('#a57c50'); } };
  /** 圈里的羊站的位置 */
  const PEN = [[-92, 4], [-60, -12], [-58, 18], [-24, -6], [-20, 24], [16, -14], [20, 14], [54, -4], [60, 20], [92, 2]];
  return { PEN, crook, ewe, fold };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('讲起了羊和牧人', 'pen', 7.5, { first: 1 }),
  b('从别处爬进去', 'pen', 7, { thief: 1 }),
  b('看门的给牧人开门', 'pen', 7, { dawn: 1, open: 1 }),
  b('按名字叫自己的羊', 'pen', 8, { dawn: 1, open: 1, out: 1 }),
  b('他走在前面', 'lead', 7.5),
  b('它们绝不会跟着', 'strange', 7),
  b('是打比方', 'puzzle', 7),
  b('我是羊的门', 'gate', 7),
  b('能进能出，找到草吃', 'gate', 8, { green: 1 }),
  b('贼来，只是为了偷', 'raid', 7),
  b('得的更丰盛', 'life', 8),
  b('好牧人为羊舍弃自己的性命', 'good', 8),
  b('他拿雇工来比', 'hire', 7.5, { flee: 1 }),
  b('狼就抓羊，把它们赶散', 'hire', 7, { flee: 1, scat: 1 }),
  b('我认识我的羊，我的羊也认识我', 'know', 8),
  b('不是这个圈里的', 'other', 8.5),
  b('好再把它取回来', 'takeup', 9),
  b('犹太人中间又起了分裂', 'crowd', 6.5, { split: 1 }),
  b('他被鬼附着，疯了', 'crowd', 6.5, { split: 1, mad: 1 }),
  b('鬼能开瞎子的眼睛吗', 'crowd', 7, { split: 1, eye: 1 }),
  b('正过献殿节', 'winter', 7),
  b('所罗门廊下走着', 'porch', 7, { first: 1 }),
  b('你让我们悬着心到什么时候', 'porch', 6.5, { ring: 1 }),
  b('就为我作见证', 'porch', 8, { ring: 1, deeds: 1 }),
  b('我的羊听我的声音，我认识它们', 'hear', 7.5),
  b('从他手里夺走', 'hand', 7.5, { in: 1 }),
  b('父比一切都大', 'hand', 7.5, { in: 1, dad: 1 }),
  b('我和父是一', 'one', 7.5),
  b('又拿起石头，要砸死他', 'stones', 7, { up: 1 }),
  b('为哪一件拿石头砸我', 'stones', 8, { up: 1, deeds: 1 }),
  b('却把自己当作上帝', 'stones', 7, { up: 1, high: 1 }),
  b('你们的律法上不是写着', 'law', 8),
  b('又派到世界上来的那一位', 'sent', 7.5),
  b('父在我里面', 'inin', 8),
  b('从他们手里脱身走了', 'slip', 7.5),
  b('又到约旦河对岸', 'cross', 7.5),
  b('约翰没有行过一件神迹', 'told', 7.5),
  b('在那里，许多人信了他', 'faith', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { pen: { thief: 0, dawn: 0, open: 0, out: 0 }, gate: { green: 0 }, hire: { flee: 0, scat: 0 }, crowd: { split: 0, mad: 0, eye: 0 }, porch: { ring: 0, deeds: 0 }, hand: { in: 0, dad: 0 }, stones: { up: 0, deeds: 0, high: 0 } });
const GRASS = (k) => [44, 60, 60].map((v, n) => lerp(v, [78, 124, 78][n], k));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { C, altar, blind, born, bowl, bright, colonnade, crew, curve, day, fade, folk, glow, ground, haze, hall, jesus, jordan, loaf, olive, one, pall, plant, prints, quad, reeds, rings, road, rock, say, scroll, shape, stoneJar, stream, sun, temple, tufts, village, wet, wolf } = nineProps(K), { PEN, crook, ewe, fold } = foldP(K);
  const shep = (x, y, now, r = 8, a = 1) => { fade(a, () => crook(x + 15, y, 1)); jesus(x, y, now, r, a, 1); };
  const flowers = (y, deep, k, n = 60) => { for (let m = 0; m < n; m++) { const [a, c, d] = RND[m + 70], q = ramp(k, d * 0.6, d * 0.6 + 0.4); ell(L + a * (R - L), y + c * deep, 2.4 * q, 2.2 * q); fill(['#e0607a', '#f0c050', '#e8e4f4', '#b48ae0'][m % 4]); } };
  /** 走在路上的羊，点着步子 */
  const walk = (x, y, k, dir, now, n = 0) => ewe(x, y - Math.abs(Math.sin(now * 3 + n * 1.3)) * 1.6, k, dir);
  const porchBg = () => { sky(0.7); g.fillStyle = 'rgba(96,120,170,0.16)'; g.fillRect(L, -400, R - L, 1100); colonnade(L, R, 196, 150, 62, 1); g.fillStyle = '#2c3350'; g.fillRect(L, 196, R - L, 500); seg(L, 196, R, 196, STONE, 0.9, 1.3); for (let n = 0; n < 5; n++) seg(L, 208 + n * (11 + n * 2), R, 208 + n * (11 + n * 2), STONE, 0.18, 0.7); for (let x = L; x < R; x += 46) seg(x, 196, 200 + (x - 200) * 1.5, 300, STONE, 0.14, 0.7); };
  /** 他做过的几件好事：水变酒的石缸、饼、看见了的人、卷起褥子走了的病人 */
  const deeds = (now, k, y = 92) => { const T = (n) => cl(k * 4.4 - n * 1.1); fade(T(0), () => { haze(56, y - 12, 64, 50, 0.9); stoneJar(46, y + 24, 0.86, 0.95, '196,84,110', 0); bowl(82, y + 24, 0.9, 1, '196,84,110'); }); fade(T(1), () => { haze(150, y, 60, 44, 0.9); for (const [u, v] of [[-17, 10], [17, 12], [0, 0]]) { ell(150 + u, y + v + 3, 19, 8); fill('#7a5630'); loaf(150 + u, y + v, 19); } }); fade(T(2), () => { haze(250, y - 6, 66, 50, 1.2, BORN); born(250, y - 4, now, 10); }); fade(T(3), () => { haze(340, y - 2, 60, 44, 0.9); at(334, y + 14, -0.06, () => { quad([[-34, -6], [22, -6], [22, 7], [-34, 7]], '#7a6242', '226,190,132', 1, 1.3); for (let n = 0; n < 9; n++) seg(-30 + n * 6, -5, -30 + n * 6, 6, '226,190,132', 0.4, 0.8); ell(24, 0.5, 5, 7); fill('#5a4830'); ink('226,190,132', 1, 1.3); g.beginPath(); g.ellipse(24, 0.5, 2.4, 3.6, 0, 0, 5); ink('226,190,132', 1, 1); }); one(362, y - 12, LAMP, 7.6, 1, now); }); };
  /** 一颗颗从 A 流到 B 的光；dir -1 反着流 */
  const flow = (A, B, now, a, c, n = 8, seed = 0, arc = 0) => { for (let m = 0; m < n; m++) { const q = (now * 0.2 + m / n + seed) % 1; ell(lerp(A[0], B[0], q), lerp(A[1], B[1], q) - Math.sin(Math.PI * q) * arc, 1.9, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };

  return {
    pen({ s, now, p, B }) {
      const f = B.p.first, d = p.dawn, th = p.thief * (1 - d); sky(1 - 0.6 * d); K.dawn(0.75 * d); if (d < 0.9) K.moon(330, 18, 1 - d); hills(112, L, R, 0.8); ground(118, C([26, 32, 54], [62, 78, 72], d)); tufts(126, 150, now, 80, '130,176,150');
      const shut = f ? ramp(s, 5, 6.6) : 1 - p.open, inn = [], outs = [];
      PEN.forEach(([dx, dy], n) => {
        if (f) { const t = ramp(s, 0.1 + n * 0.42, 2 + n * 0.42), sx = -30 - n * 16, sy = 262 + (n % 3) * 7, x = t < 0.6 ? lerp(sx, 200, t / 0.6) : lerp(200, 200 + dx, (t - 0.6) / 0.4), y = t < 0.6 ? lerp(sy, 232, t / 0.6) : lerp(224, 184 + dy, (t - 0.6) / 0.4); (t < 0.72 ? outs : inn).push([x, y, dx < 0 && t >= 0.72 ? -1 : 1, n]); }
        else if (p.out > 0.01) { const t = ramp(s, 0.5 + n * 0.55, 2.6 + n * 0.55), ex = 232 + n * 17 + (n % 2) * 10, ey = 246 + (n % 3) * 13, x = t < 0.4 ? lerp(200 + dx, 200, t / 0.4) : lerp(200, ex, (t - 0.4) / 0.6), y = t < 0.4 ? lerp(184 + dy, 224, t / 0.4) : lerp(224, ey, (t - 0.4) / 0.6); (t < 0.34 ? inn : outs).push([x, y, 1, n, t]); }
        else inn.push([200 + lerp(dx, dx * 0.55 - 44, th), 184 + dy, th > 0.5 || dx <= 0 ? -1 : 1, n]);
      });
      const t = ramp(s, 0.8, 5.6);
      fold(200, 184, 1, { open: 1 - shut, glow: p.open * 0.7, inside: () => { inn.sort((a, c) => a[1] - c[1]).forEach(([x, y, e]) => ewe(x, y, 0.8, e)); if (th > 0.05 && t > 0.62) { const q = (t - 0.62) / 0.38; haze(290, 176, 60, 40, 1, FOE); one(lerp(326, 282, q), lerp(140, 180, q), FOE, 6.6, th, now); } } });
      if (th > 0.05) { const q = Math.min(1, t / 0.62), x = lerp(430, 326, q), y = q < 0.6 ? lerp(258, 214, q / 0.6) : lerp(214, 140, (q - 0.6) / 0.4); if (t <= 0.62) one(x, y, FOE, 6.6, th, now); prints((v) => [lerp(430, 362, v), lerp(262, 222, v)], Math.min(1, q / 0.6), FOE, 1.2, 0.12); for (let n = 0; n < 5; n++) if (q > 0.98 - n * 0.09) seg(328 + n * 6, 146 + n * 14, 332 + n * 6, 150 + n * 14, FOE, 0.9 * th, 1.6); }
      one(148, 238, LAMP, 5.6, f ? ramp(s, 5, 6) : 1, now);
      if (d > 0.02) { const x = lerp(-40, 188, ramp(d, 0, 0.8)), y = 254; if (p.out < 0.02) prints((v) => [lerp(-90, x, v), 262], 1, GOLD, 1.2, 0.06); shep(x, y, now, 9); if (p.out > 0.02) say(x, y - 4, -Math.PI / 2, now, GOLD, p.out, 44, 16, 0.6); }
      outs.sort((a, c) => a[1] - c[1]).forEach(([x, y, e, n, v]) => { if (v !== undefined) haze(x, y - 14, 30 * v, 22 * v, v); walk(x, y, 0.84, e, now * (f || (v < 1 && v > 0) ? 1 : 0), n); });
    },
    lead({ s, now }) {
      const k = ramp(s, 0, 7.2); bright(0.75, 116, [74, 108, 78]); sun(330, 22, 13, now); tufts(126, 150, now, 90, '160,214,140'); flowers(134, 140, 1, 40); olive(60, 142, 0.8, now); olive(372, 250, 1.1, now); const P = curve([-240, 286], [60, 280], [180, 170], [420, 176]); road(P, 40, 18, 0.7); const T = lerp(0.42, 0.88, k), [x, y] = P(T); prints(P, T, GOLD, 1.1, 0.03, 0.1);
      const out = []; for (let n = 0; n < 11; n++) { const [u, v] = P(Math.max(0, T - 0.075 - n * 0.045)); out.push([u, v + ((n % 3) - 1) * 8, n]); } out.sort((a, c) => a[1] - c[1]).forEach(([u, v, n]) => walk(u, v + 4, lerp(0.62, 1.05, cl((v - 176) / 100)), 1, now, n)); shep(x, y - 8, now, 9); say(x, y - 8, Math.PI + 0.35, now, GOLD, 1, 50, 14, 0.4);
    },
    strange({ s, now }) {
      // 陌生人在右边叫，羊掉头往左边跑
      const k = ramp(s, 1.7, 6); bright(0.5, 120, [66, 92, 78]); tufts(130, 140, now, 90, '150,200,140'); olive(34, 150, 0.9, now); olive(384, 154, 1, now); one(336, 220, STRANGE, 8, 1, now); say(336, 220, Math.PI, now, STRANGE, 1, 100, 14, 0.34); crook(352, 220, 1);
      const S = [[238, 196], [262, 222], [230, 238], [204, 212], [196, 250], [250, 256], [176, 230], [214, 178]]; S.map(([x, y], n) => { const t = cl(k * 1.4 - (n % 4) * 0.1); return [lerp(x, x - 150 - (n % 3) * 14, t), lerp(y, 206 + (y - 215) * 1.3, t), t, n]; }).sort((a, c) => a[1] - c[1]).forEach(([x, y, t, n]) => { if (t > 0.05 && t < 1) for (let m = 0; m < 3; m++) seg(x + 24 + m * 7, y - 6 - m * 5, x + 36 + m * 7, y - 7 - m * 5, LAMP, 0.6 * Math.sin(Math.PI * t), 1); ewe(x, y - Math.abs(Math.sin(now * 7 + n)) * 3 * (t > 0.02 && t < 0.99 ? 1 : 0), 0.95, t > 0.02 ? -1 : 1); });
    },
    puzzle({ s, now }) {
      // 他说的羊圈浮在话里；听的人面前却只有雾
      const k = ramp(s, 1.8, 5.8); hall(now, 0, 0); jesus(86, 224, now, 9); say(86, 224, -0.55, now, GOLD, 1, 70, 15, 0.4); haze(196, 104, 180, 110, 1); fade(1 - 0.45 * k, () => fold(196, 108, 0.62, { open: 1, inside: () => { for (const [dx, dy] of PEN.slice(1, 8)) ewe(196 + dx * 0.55, 108 + dy * 0.55, 0.46, dx > 0 ? 1 : -1); } })); crew([[236, 226], [264, 246], [292, 222], [318, 244], [346, 226], [248, 264], [300, 266]], PHAR, now, 6); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 55]; haze(170 + a * 210 + Math.sin(now * 0.3 + n) * 10, 130 + c * 72, 72, 26, 1.25 * k, '120,134,176'); }
    },
    gate({ s, now, p }) {
      // 羊圈的口子上没有木门，站在那里的就是他
      const k = p.green, z = 1.42, cx = 200, gy = 168 + 44 * z - 8; bright(0.25 + 0.55 * k, 92, GRASS(k)); tufts(104, 60, now, 60, '150,206,140'); if (k > 0.02) { flowers(224, 60, k, 90); sun(60, 18, 13, now, k); }
      if (k < 0.5) { const t = ramp(s, 1, 5.4); for (const [e, y, n] of [[-1, 246, 0], [1, 252, 1], [-1, 266, 2]]) { const x = cx + e * lerp(74 + n * 16, 170 + n * 16, t); haze(x, y, 40, 28, 0.8, FOE); one(x, y, FOE, 6.4, 1 - k * 2, now); } }
      const inn = PEN.map(([dx, dy], n) => [cx + dx * 1.35, 168 + dy * 1.2, n]); fold(cx, 168, z, { leaf: 0, glow: 1, inside: () => inn.sort((a, c) => a[1] - c[1]).forEach(([x, y, n]) => { if (k > 0.5 && n % 2) return; ewe(x, y, 1.02, (x < cx) === (k > 0.02) ? 1 : -1); }) });
      glow(cx, gy - 12, 0.3, now, 110); jesus(cx, gy - 14, now, 10.5, 1, 3); if (k > 0.02) [0, 1, 2, 3, 4].forEach((n) => { const t = ramp(s, 0.6 + n * 0.9, 3 + n * 0.9), e = n % 2 ? 1 : -1, x = lerp(cx + e * 20, cx + e * (54 + n * 24), t), y = lerp(gy + 2, 252 + (n % 3) * 12, t); fade(k * cl(t * 5), () => { ewe(x, y, 1.08, e); if (t > 0.98) plant('grass', x + e * 29, y + 1, 0.9, now, n); }); });
    },
    raid({ s, now }) {
      // 夜里，墙推倒了一角，水槽翻了，羊被拖走，剩下的挤成一团
      const k = ramp(s, 0.6, 5.6); sky(1); hills(118, L, R, 0.7); ground(124, '#1c2036'); haze(290, 190, 150, 90, 0.9, FOE); fold(170, 176, 0.92, { open: 1, inside: () => { for (const [x, y] of [[74, 164], [112, 162], [96, 178], [88, 192]]) ewe(x, y, 0.8, -1); } }); shape([[262, 218], [270, 178], [290, 164, 324, 166], [326, 218]]); g.closePath(); fill('#1c2036'); for (let n = 0; n < 13; n++) { const [a, c] = RND[n + 33], x0 = 268 + a * 46, y0 = 160 + c * 34; rock(lerp(x0, x0 + 20 + a * 26, k), lerp(y0, 208 + c * 26, k), 7 + a * 4, n); }
      at(186, 254, 0.62 * ramp(s, 1, 3), () => { quad([[-34, -14], [34, -14], [28, 4], [-28, 4]], '#5b5f78', STONE, 1, 1.4); quad([[-28, -14], [28, -14], [24, -9], [-24, -9]], '#23406a'); }); const w = ramp(s, 1.8, 4); ell(232, 270, 40 * w, 6 * w); fill('rgba(70,120,180,0.6)');
      for (const [n, x, y] of [[0, 312, 236], [1, 330, 262]]) { const u = lerp(x - 40, x + 8, k); one(u + 32, y - 16, FOE, 7, 1, now); at(u, y, 0.12, () => ewe(0, 0, 0.86, -1)); seg(u + 6, y - 26, u + 27, y - 18, '200,170,120', 1, 1.8); if (n) prints((v) => [lerp(x, u + 40, v), y + 8], 1, FOE, 1, 0.2); } one(258, 226, FOE, 6.6, 1, now);
    },
    life({ s, now }) {
      const k = ramp(s, 0.2, 6.4); bright(0.35 + 0.6 * k, 108, GRASS(k)); sun(66, 14, 14, now, k); g.save(); path([[L, 150], [120, 156], [230, 178], [330, 172], [R, 190], [R, 206], [330, 190], [226, 196], [110, 174], [L, 166]]); g.closePath(); fill(C([26, 40, 66], [52, 136, 184], k)); ink('200,232,250', 0.8, 1.2); g.clip(); for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 20], x = L + ((a * (R - L) + now * 14) % (R - L)); seg(x, 152 + c * 46, x + 16, 154 + c * 46, '236,246,255', 0.6 * k, 1); } g.restore(); tufts(116, 160, now, 110, '170,224,140'); flowers(118, 165, k, 130); olive(352, 140, 1, now); olive(20, 146, 0.9, now); haze(200, 218, 220 * k, 90 * k, k);
      const S = [[120, 146], [252, 150], [80, 212], [150, 236], [262, 232], [320, 222], [100, 258], [226, 266], [338, 262], [-60, 224], [470, 236], [-130, 250], [560, 250]]; S.forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.28, 1.4 + n * 0.28), e = n % 2 ? 1 : -1; fade(t, () => { ewe(x, y, lerp(0.66, 1.05, cl((y - 140) / 120)), e); fade(ramp(s, 3 + n * 0.2, 4 + n * 0.2), () => ewe(x - e * 30, y + 5, 0.5, e)); }); }); shep(196, 214, now, 10);
    },
    good({ s, now }) {
      // 狼扑过来，他走到狼和羊的中间；自己的光暗成一圈，身后的羊都还亮着
      const a = ramp(s, 0.3, 2.6), c = ramp(s, 3.2, 6.6), S = [[56, 200], [92, 186], [84, 226], [36, 236], [124, 212], [110, 250], [66, 262]]; sky(1); hills(124, L, R, 0.7); ground(130, '#1a2238'); K.moon(60, 16, 0.9); tufts(140, 130, now, 80, '120,160,150'); haze(82, 220, 150 * c, 80 * c, 1.2 * c); S.forEach(([x, y], n) => { haze(x, y - 16, 32 * c, 24 * c, c); ewe(x, y, 0.92, n % 3 ? 1 : -1, c > 0.6 ? 1 : 0); });
      const x = lerp(110, 206, a), y = lerp(196, 222, a); prints((t) => [lerp(110, x, t), 236], a, GOLD, 1.2, 0.12); const run = s < 2.6; wolf(lerp(480, 356, a), 210, -0.86, run ? s * 8 + 2 : 1, run ? 1 : 0.4, -0.1); wolf(lerp(430, 300, a), 250, -1.2, run ? s * 8 : 0.6, run ? 1 : 0.4, -0.12); fade(1 - 0.5 * c, () => crook(x + 15, y, 1.1)); jesus(x, y, now, 10, 1 - 0.86 * c, 1); ring(x, y, 10, GOLD, c, 1.8); for (let n = 0; n < 7; n++) flow([x, y], [S[n][0], S[n][1] - 14], now, c, GOLD, 3, n * 0.13, 16);
    },
    hire({ s, now, p }) {
      const f = p.flee, c = p.scat; sky(1); hills(124, L, R, 0.7); ground(130, '#1c2438'); tufts(140, 130, now, 80, '120,160,150'); olive(20, 150, 0.9, now); const S = [[150, 196], [182, 184], [176, 220], [210, 206], [140, 232], [204, 240], [168, 254]], D = [[-90, -22], [-30, -34], [-104, 14], [0, 0], [-100, 30], [90, 24], [-50, 14]];
      const hx = lerp(238, -30, f), hy = lerp(208, 268, f); if (f < 0.98) one(hx, hy, HIRE, 7, 1, now); prints((t) => [lerp(238, hx, t), lerp(216, hy + 6, t)], f, HIRE, 1.2, 0.05); at(262, 262, 1.35, () => fade(f, () => crook(0, 0, 1)));
      const run = s < 3; wolf(lerp(520, lerp(384, 340, c), f), 262, -0.9, run ? s * 8 + 2 : 1.2, run ? 1 : 0.35); S.map(([x, y], n) => { const t = c * ramp(s, 0.2 + n * 0.16, 3 + n * 0.16); return [x + D[n][0] * t, y + D[n][1] * t, n, t]; }).sort((a, d) => a[1] - d[1]).forEach(([x, y, n, t]) => { const e = Math.sign(D[n][0]) || 1; if (t > 0.05 && t < 0.98 && n !== 3) for (let m = 0; m < 3; m++) seg(x - e * (24 + m * 7), y - 6 - m * 5, x - e * (36 + m * 7), y - 6 - m * 5, LAMP, 0.6, 1); ewe(x, y, 0.95, n === 3 || t <= 0.05 ? 1 : e); });
      wolf(lerp(lerp(460, 316, f), 266, c), lerp(236, 216, c), -1.25, run ? s * 8 : 0.6, run ? 1 : 0.35, 0.3 * c);
    },
    know({ s, now }) {
      // 光从上面流到他，再从他流到每一只羊；每只羊也有光流回来
      const k = ramp(s, 0.3, 3), w = ramp(s, 2.6, 6.4), J = [200, 156]; sky(0.9); haze(200, -40, 360 * k, 170 * k, 1.4 * k, HOLY); hills(150, L, R, 0.7); ground(156, C([26, 34, 54], [48, 72, 74], w)); tufts(164, 110, now, 80, '150,206,150'); for (const e of [-1, 1]) flow([200 + e * 12, e < 0 ? -70 : 144], [200 + e * 12, e < 0 ? 144 : -70], now, k, e < 0 ? HOLY : GOLD, 18);
      const S = [[52, 206], [98, 232], [144, 250], [200, 258], [256, 250], [304, 232], [350, 206], [70, 264], [332, 264]]; S.forEach(([x, y], n) => { const a = w * cl(w * 3 - n * 0.2); haze(x, y - 16, 34 * a, 26 * a, a); flow(J, [x, y - 20], now, a, GOLD, 5, n * 0.13, 9); flow([x, y - 20], J, now, a, LAMP, 5, n * 0.17, 1); ewe(x, y, 0.9, x > 200 ? -1 : 1); }); shep(J[0], J[1], now, 11);
    },
    other({ s, now }) {
      // 这个圈里的一群，和远处山那边的另外几群（背上有褐斑），听见声音都过来，成了一群
      const k = ramp(s, 1.2, 7.4); bright(0.6, 122, [64, 96, 78]); tufts(130, 150, now, 90, '150,206,140'); fold(74, 160, 0.5, { open: 1 }); for (const [x, y] of [[372, 148], [404, 156]]) olive(x, y, 0.7, now); shep(200, 226, now, 10); for (const e of [-0.5, Math.PI + 0.5]) say(200, 226, e, now, GOLD, 1 - 0.6 * k, 80, 16, 0.4); haze(200, 232, 190 * k, 70 * k, 1.1 * k);
      const out = []; for (let n = 0; n < 18; n++) { const own = n < 7, [a, c] = RND[n + 40], t = ramp(s, (own ? 0.2 : 1.2) + (n % 6) * 0.3, (own ? 3.4 : 5.4) + (n % 6) * 0.3), x0 = own ? 76 + (a - 0.5) * 70 : n < 13 ? 310 + a * 80 : 420 + a * 90, y0 = own ? 190 + c * 14 : n < 13 ? 146 + c * 22 : 226 + c * 34, q = n * 2.4, x1 = 200 + Math.cos(q) * (52 + (n % 3) * 34), y1 = 238 + Math.sin(q) * (14 + (n % 3) * 9); out.push([lerp(x0, x1, t), lerp(y0, y1, t), own, t, x0 < x1 ? 1 : -1]); } out.sort((a, c) => a[1] - c[1]).forEach(([x, y, own, t, e]) => { const z = lerp(own ? 0.6 : 0.56, 0.84, t); ewe(x, y, z, e); if (!own) for (const [u, v, r] of [[-6, -23, 5], [5, -17, 4]]) { ell(x + u * z * e, y + v * z, r * z, r * z * 0.7); fill('#8a5c44'); } }); shep(200, 222, now, 10);
    },
    takeup({ s, now }) {
      // 他把自己的光放下来，上面只剩一圈；又把它取回来
      const a = ramp(s, 0.6, 3.2), c = ramp(s, 4.8, 8), y = 182, d = a * (1 - c); sky(1 - 0.4 * c); haze(200, -40, 340, 160, 0.8 + 0.7 * c, HOLY); hills(160, L, R, 0.7); ground(166, '#1a2340'); tufts(176, 90, now, 60, '130,176,160'); for (const [x, q, e] of [[42, 214, 1], [84, 246, 1], [318, 244, -1], [360, 214, -1], [-30, 246, 1], [436, 246, -1]]) ewe(x, q, 0.86, e); const gy = lerp(y, 256, d); glow(200, y, 0.5 * c, now, 130); ring(200, y, 11, GOLD, d, 2); for (let n = 0; n < 14; n++) { const q = n / 14; if (q < d) { ell(200 + Math.sin(q * 9) * 5, lerp(y + 12, 250, q), 1.6, 1.8); fill(`rgba(${GOLD},0.75)`); } } rings(200, y, c, GOLD, 3, 18, now); haze(200, gy, 80, 50, 1); light(200, gy, lerp(11, 5.4, d) + c * 2, GOLD, 1); flow([200, -60], [200, y - 14], now, c, HOLY, 12);
    },
    crowd({ s, now, p }) {
      const e = p.split, m = p.mad, w = p.eye; day(0.45); colonnade(L, R, 150, 60, 34, 0.9); g.fillStyle = '#262c48'; g.fillRect(L, 150, R - L, 500); seg(L, 150, R, 150, STONE, 0.8, 1.2); for (let n = 0; n < 6; n++) seg(L, 164 + n * (10 + n * 2), R, 164 + n * (10 + n * 2), STONE, 0.15, 0.7); if (m > 0.02) for (let n = 0; n < 3; n++) pall(200 + (n - 1) * 30, lerp(110, 176 - (n % 2) * 14, m), 0.6, now + n, 0.8 * m); jesus(200, 188, now, 9); if (w > 0.02) haze(300, 206, 150 * w, 90 * w, 1.2 * w, BORN);
      for (let n = 0; n < 24; n++) { const [a, c, d] = RND[n + 80], left = n % 2, x = lerp(80 + a * 240, left ? 28 + a * 110 : 262 + a * 112, e * ramp(s + (m + w) * 9, 1.4, 5)), y = 210 + c * 54; one(x, y, LAMP, 4.6 + d, 1 - 0.5 * (left ? w : m), now); if (left && m > 0.05 && n % 6 === 1) say(x, y, -0.4, now, '236,140,130', m, 70, 10, 0.4); } if (w > 0.02) { blind(300, 208, now, w * (1 - ramp(s, 1.6, 4)), 7, 0.8); born(300, 208, now, 9.4, w * ramp(s, 1.6, 4)); rings(300, 208, w * ramp(s, 3.4, 5.4), BORN, 3, 15, now); }
    },
    winter({ s, now }) {
      // 冬天：天色灰蓝，树叶都落光了；圣殿前的坛上火烧起来，过节的人围过来
      const k = ramp(s, 1.2, 5.6); sky(0.5); g.fillStyle = 'rgba(120,140,186,0.24)'; g.fillRect(L, -400, R - L, 1100); hills(150, L, R, 0.8); temple(200, 176, 0.92, now, { door: 0.2, glow: 0.3 + 0.6 * k }); colonnade(L, 112, 176, 62, 30); colonnade(288, R, 176, 62, 30); g.fillStyle = '#343c58'; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, STONE, 0.8, 1.2); for (let n = 0; n < 5; n++) seg(L, 190 + n * (12 + n * 2), R, 190 + n * (12 + n * 2), STONE, 0.18, 0.7); altar(200, 240, 0.95, now, k);
      const bare = (x, y, q, m) => at(x, y, 0, () => { g.scale(q, q); shape([[-6, 0], [-3, -20, -4, -40], [3, -40], [3, -20, 7, 0]]); g.closePath(); fill('#5a4c46'); ink(STONE, 0.9, 1.2); const Q = (u, v, t, l, d) => { const a = u + Math.cos(t) * l, c = v + Math.sin(t) * l; seg(u, v, a, c, '206,190,170', 1, d * 0.9); if (d > 1) for (const z of [-0.45, 0.4]) Q(a, c, t + z + (RND[m + d][0] - 0.5) * 0.3, l * 0.68, d - 1); }; for (const t of [-2.3, -1.6, -0.9]) Q(0, -38, t, 24, 4); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + m]; ell(-34 + a * 68, 2 + c * 9, 3.4, 1.7, a * 6); fill(n % 2 ? '#7a5840' : '#5e4838'); } }); bare(48, 236, 1.05, 10); bare(358, 238, 1.1, 60); bare(-110, 236, 1.1, 90); bare(520, 236, 1.1, 120);
      for (const [a, y, z] of [[120, 252, 1], [142, 266, 1], [262, 254, -1], [286, 264, -1], [98, 268, 1], [312, 250, -1]]) { const x = a - z * 60 * (1 - k); haze(x, y, 26 * k, 18 * k, k); one(x, y, LAMP, 5, 1, now); } for (let n = 0; n < 7; n++) { const [a] = RND[n + 130], q = (now * 0.09 + a) % 1; ell(L + ((a * 900 + q * 300) % (R - L)), lerp(90, 250, q), 3, 1.6, now * 2 + n); fill('#8a6448'); }
    },
    porch({ s, now, p, B }) {
      porchBg(); const f = B.p.first, x = f ? lerp(-20, 200, ramp(s, 0, 6.4)) : 200, r = p.ring; if (f) prints((t) => [lerp(-140, x, t), 234], 1, GOLD, 1.2, 0.05); haze(x, 224, 110, 60, 1); [[-66, 26], [-32, 44], [10, 46], [48, 34], [74, 8], [-78, -4], [-52, -22], [56, -20], [2, -34]].forEach(([dx, dy], n) => { const t = r * (p.deeds > 0.02 ? 1 : ramp(s, n * 0.12, 2.6 + n * 0.2)), q = lerp(4, 1, t); one(200 + dx * q, 222 + dy, PHAR, 6, r, now); if (n % 3 === 0 && p.deeds < 0.5) say(200 + dx * q, 222 + dy, Math.atan2(-dy, -dx), now, PHAR, t, 24, 9, 0.5); }); jesus(x, 224, now, 9.4); if (p.deeds > 0.02) { g.fillStyle = `rgba(16,20,42,${0.62 * p.deeds})`; g.fillRect(L, 50, R - L, 92); deeds(now, p.deeds * ramp(s, 0, 5.4), 104); }
    },
    hear({ s, now }) {
      // 夜里他一叫，羊从黑地里一只一只走出来，走到他身边
      sky(1); hills(130, L, R, 0.7); ground(136, '#151b32'); olive(52, 162, 1, now); olive(386, 166, 1.1, now); glow(200, 176, 0.42, now, 130); haze(200, 206, 210, 90, 1); const S = [[-60, 214, 132, 214], [20, 262, 156, 244], [110, 290, 188, 262], [470, 220, 270, 212], [390, 268, 246, 244], [310, 296, 222, 268], [-150, 250, 98, 238], [540, 250, 306, 236], [30, 170, 150, 190], [380, 180, 252, 190]]; S.map(([a, c, u, v], n) => { const t = ramp(s, 0.3 + n * 0.42, 2.8 + n * 0.42); return [lerp(a, u, t), lerp(c, v, t), u < 200 ? 1 : -1, t, n]; }).sort((a, c) => a[1] - c[1]).forEach(([x, y, e, t, n]) => fade(0.25 + 0.75 * t, () => walk(x, y, 0.88, e, now * (t > 0 && t < 1 ? 1 : 0), n))); shep(200, 188, now, 10.5); for (const e of [Math.PI - 0.3, 0.3]) say(200, 188, e, now, GOLD, 1, 100, 18, 0.4);
    },
    hand({ s, now, p }) {
      // 光围着羊，红的扑上来，碰到光就退回去；再上面，更大的光把这一切都罩住
      const d = p.dad, k = p.in * ramp(s + d * 9, 0, 2.6); sky(1); haze(200, 60, 520 * d, 330 * d, 1.5 * d, HOLY); hills(140, L, R, 0.7); ground(146, C([24, 28, 48], [66, 70, 84], d)); haze(200, 214, 190 * k, 92 * k, 1.7 * k); for (let n = 0; n < 60; n++) { const t = (n / 60) * TAU + now * 0.06, q = 1 + 0.03 * Math.sin(now * 2 + n * 3); ell(200 + Math.cos(t) * 142 * q, 216 + Math.sin(t) * 54 * q, 2.3, 2.3); fill(`rgba(${GOLD},${0.95 * k})`); } if (d > 0.02) { glow(200, 20, 0.8 * d, now, 200); for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 20], q = (now * 0.13 + a) % 1; ell(200 + (c - 0.5) * lerp(60, 280, q), lerp(30, 180, q), 2, 2.6); fill(`rgba(${HOLY},${d * Math.sin(Math.PI * q)})`); } }
      for (const [x, y, e] of [[168, 194, 1], [236, 194, -1], [128, 208, 1], [276, 212, -1], [160, 236, 1], [248, 240, -1], [204, 256, 1]]) ewe(x, y, 0.88, e); shep(200, 212, now, 10); [[-1, 206], [1, 200], [-1, 250], [1, 252]].forEach(([e, y], n) => { const q = Math.abs(Math.sin(s * 0.86 + n * 0.8)), x = 200 + e * (lerp(230, 162, q) + d * 40); haze(x, y, 44, 30, 0.9, FOE); one(x, y, FOE, 6.8, 1 - 0.4 * d, now); });
    },
    one({ s, now }) {
      const k = ramp(s, 0.5, 5.4), y = lerp(210, 128, k), y1 = lerp(0, 128, k); sky(0.8); hills(168, L, R, 0.7); ground(174, C([24, 30, 52], [70, 74, 86], k)); glow(200, lerp(y1, y, 0.5), 0.3 + 0.7 * k, now, 230); haze(200, y1, 190, 120, 1.2, HOLY); light(200, y1, lerp(17, 16, k), HOLY, 1); jesus(200, y, now, lerp(9, 12, k), 1, 3); for (let n = 0; n < 9; n++) { const w = (14 + n * 9) * (0.7 + 0.3 * Math.sin(now * 1.4 + n)) * k; seg(200 - w, 194 + n * 8, 200 + w, 194 + n * 8, '255,232,176', 0.8 - n * 0.07, 1.2); }
    },
    stones({ s, now, p }) {
      porchBg(); const up = p.up * ramp(s + (p.deeds + p.high) * 9, 0.6, 4), S = [[66, 210], [96, 244], [132, 262], [268, 262], [304, 244], [336, 210], [40, 246], [362, 248]]; haze(200, 224, 120, 60, 1); if (p.high > 0.02) { haze(200, 10, 260 * p.high, 130 * p.high, 1.4 * p.high, HOLY); for (let n = 0; n < 18; n++) { const q = n / 18; if (q < p.high * ramp(s, 0.4, 3)) { ell(200 + Math.sin(q * 8 + now) * 4, lerp(206, 20, q), 2, 2.4); fill(`rgba(${GOLD},0.9)`); } } } jesus(200, 224, now, 9.4);
      S.forEach(([x, y], n) => { const e = x < 200 ? 1 : -1, t = cl(up * 1.6 - n * 0.08); one(x, y, PHAR, 6.4, 1, now); haze(x, y, 34 * t, 26 * t, 0.7 * t, FOE); rock(x + e * 15, lerp(y + 18, y - 17 - p.high * 6, t), 10, n); if (p.high > 0.1 && n % 2) say(x, y, Math.atan2(-14, 200 - x), now, '236,140,150', p.high, 50, 12, 0.36); }); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 150]; rock(20 + a * 360, 268 + c * 14, 5 + a * 3, n + 9); }
      if (p.deeds > 0.02) { g.fillStyle = `rgba(16,20,42,${0.62 * p.deeds})`; g.fillRect(L, 50, R - L, 92); deeds(now, p.deeds * ramp(s, 0, 5.4), 104); }
    },
    law({ s, now }) {
      // 经卷上写着的话，一粒粒光落到当年听见这话的人身上，他们一个个亮起来
      const k = ramp(s, 0.6, 2.6), w = ramp(s, 2.2, 6.8); sky(1); hills(166, L, R, 0.7); ground(172, '#1b2340'); haze(200, 88, 240 * k, 130 * k, 1.1 * k); scroll(200, 92, 190, 84, 1, 1, 4); for (let n = 0; n < 11; n++) { const x = 40 + n * 32, y = 224 + (n % 3) * 15, t = ramp(s, 2 + n * 0.32, 3.8 + n * 0.32); flow([110 + n * 18, 130], [x, y], now, cl(t * 3), HOLY, 5, n * 0.17); one(x, y, LAMP, 5, 1 - t, now); haze(x, y, 34 * t, 24 * t, t); one(x, y, HOLY, 6.2, t, now); } jesus(336, 188, now, 7.6); say(336, 188, Math.PI + 0.6, now, GOLD, 1 - 0.6 * w, 50, 13, 0.4);
    },
    sent({ s, now }) {
      // 从高处分出来的一点光，下到地上有人住的地方
      const k = ramp(s, 1, 6.4), X = (q) => 200 + Math.sin(q * 3) * 34 * (1 - q), x = X(k), y = lerp(-6, 208, k); sky(1); haze(200, -30, 380, 170, 1.4, HOLY); glow(200, -26, 0.7, now, 190); hills(156, L, R, 0.8); ground(162, C([22, 28, 50], [52, 60, 78], k)); village(70, 186, 0.5, 0.2 + 0.7 * k, now); village(336, 190, 0.54, 0.2 + 0.7 * k, now, 3); for (let n = 0; n < 20; n++) { const q = n / 20; if (q < k) { ell(X(q), lerp(-6, 208, q), 2, 2.4); fill(`rgba(${HOLY},${0.25 + 0.6 * q})`); } } haze(x, y, 150 * k + 30, 80 * k + 26, 1.2); crew([[120, 236], [150, 254], [250, 254], [284, 236], [96, 262], [310, 264]], LAMP, now, 5); jesus(x, y, now, 10, 1, 3);
    },
    inin({ s, now }) {
      // 上面的光进到他里面，他的光也进到那片光里：来来回回，分不开
      const k = ramp(s, 0.4, 5.6); sky(0.9); hills(172, L, R, 0.7); ground(178, C([22, 28, 50], [56, 62, 78], k)); haze(200, 40, 300, 170, 1.2, HOLY); jesus(200, 186, now, 11, 1, 2); haze(200, 186, 60 * k + 1, 60 * k + 1, 1.8 * k, HOLY); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 10], up = n % 2, q = (now * 0.14 + a) % 1, w = 58 * Math.sin(Math.PI * q) * (0.5 + c * 0.6); ell(200 + (up ? w : -w), up ? lerp(180, 34, q) : lerp(34, 180, q), 2.1 + d, 2.1 + d); fill(`rgba(${up ? GOLD : HOLY},${k * Math.sin(Math.PI * q)})`); } light(200, 30, 14, HOLY, 1); light(200, 30, 6, GOLD, k); light(200, 186, 5.4, HOLY, k); for (const [x, y, c] of [[78, 236, BORN], [112, 256, LAMP], [292, 256, LAMP], [326, 236, LAMP], [54, 262, LAMP], [350, 264, LAMP]]) { haze(x, y, 36 * k, 24 * k, k); one(x, y, c, 6, 1, now); }
    },
    slip({ s, now }) {
      // 一圈人往里抓，中间却空了；他已经走到外头去了
      const k = ramp(s, 0.2, 2.4), w = ramp(s, 1.7, 6.6), P = curve([200, 220], [250, 272], [310, 262], [356, 234]), [x, y] = P(w); porchBg(); [[-66, 26], [-30, 44], [14, 46], [-78, -4], [-52, -28], [4, -38], [52, -26], [66, 20]].forEach(([dx, dy]) => { const q = lerp(1.5, 0.5, k); one(200 + dx * q, 220 + dy * q, PHAR, 6.4, 1, now); }); ring(200, 220, 9, GOLD, w, 1.4); prints(P, w, GOLD, 1.2, 0.07, 0.1); haze(x, y, 70, 46, 1); jesus(x, y, now, 9);
    },
    cross({ s, now }) {
      const k = ramp(s, 0.2, 6.6); day(0.5); hills(124, L, R, 0.8); g.fillStyle = '#26324a'; g.fillRect(L, 130, R - L, 44); seg(L, 130, R, 130, STONE, 0.6, 1); tufts(138, 28, now, 60); olive(300, 158, 0.9, now); stream(174, 238, now); for (const x of [-300, -180, -60, 20, 60, 340, 384, 470, 590]) reeds(x, 176, 0.8, now); g.fillStyle = '#26304a'; g.fillRect(L, 238, R - L, 400); seg(L, 238, R, 238, STONE, 0.7, 1.1); for (const x of [-260, -120, 8, 360, 450, 600]) reeds(x, 246, 1.1, now); const P = (t) => [lerp(96, 236, t), lerp(262, 152, t)], IN = (v) => v > 176 && v < 236; prints((t) => [P(t)[0], P(t)[1] + 6], k, GOLD, 1.2, 0.08); fade(0.6, () => { ring(292, 206, 9, JOHN, 1, 1.4); haze(292, 206, 60, 36, 1, JOHN); wet(292, 206, now, 1.4, JOHN); });
      for (const [d, e] of [[0.1, 10], [0.17, -8], [0.25, 8]]) { const [u, v] = P(Math.max(0, k - d)); if (IN(v)) wet(u + e, v + 3, now, 0.9); one(u + e, v, LAMP, 5.2, 1, now); } const [x, y] = P(k); if (IN(y)) wet(x, y + 4, now, 1.3, GOLD); jesus(x, y, now, 8.6);
    },
    told({ s, now }) {
      // 人从两边走来；他们说起约翰：他从前站在水里指着的，就是这一位
      const k = ramp(s, 0.2, 5), w = ramp(s, 3, 6.6); day(0.45); jordan(now, 150, 208); haze(84, 176, 90 * w, 50 * w, w, JOHN); fade(w, () => { one(84, 178, JOHN, 7.6, 0.8, now); wet(84, 182, now, 1.2, JOHN); }); flow([94, 178], [240, 226], now, w, JOHN, 16, 0, 24); haze(250, 232, 110, 60, 1); jesus(250, 230, now, 9.4); for (let n = 0; n < 18; n++) { const [a, c, d] = RND[n + 100], t = ramp(s, c * 1.6, 3.4 + c * 1.6) * cl(k * 3), e = n % 2 ? 1 : -1; one(lerp(250 + e * 330, 250 + e * (36 + a * 92), t), 236 + c * 34, LAMP, 4.6 + d, 1, now); }
    },
    faith({ s, now }) {
      day(0.45); jordan(now, 146, 200); reeds(26, 210, 1.1, now); reeds(378, 210, 1.1, now); const k = ramp(s, 0.6, 6.8); haze(200, 236, 330 * k, 90 * k, 1.1 * k); jesus(200, 226, now, lerp(9.4, 11, k), 1, 3); for (let n = 0; n < 44; n++) { const [a, c, d] = RND[n + 60], x = -110 + a * 620, y = 212 + c * 62, r = Math.hypot(x - 200, (y - 226) * 1.6); if (r < 32) continue; const t = ramp(s, 0.8 + r * 0.017, 2 + r * 0.017); folk(x, y, 1 - t, 4 + d); haze(x, y, 30 * t, 20 * t, t); light(x, y, 4.4 + d, '255,220,140', t); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
