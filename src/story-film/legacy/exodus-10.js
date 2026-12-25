// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 10 章故事版的画面：蝗灾和三天的黑暗。
// 光的说法照第 1 章开头；法老的心照第 7 章开头的画法，包三层石头；臣仆外面的小石头、折断的树、冰块从第 9 章来。
// 蝗虫：近处一只只看得清（黄褐色、长后腿、直翅），远处成片的只画身子和翅膀；画法在 locustProps(K)。东在右、西在左：东风从右往左吹，西风从左往右吹进海里。
// 黑暗：不是夜空（夜空有星），是一层层浓得看不穿的黑，从上面压下来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, MUD, REED, SAND, STRAW, WOOD } from './exodus-1.js';
import { hailProps } from './exodus-9.js';
import { swarmProps } from './exodus-8.js';

const RND = (() => { const r = seeded(6607); return Array.from({ length: 1600 }, () => r()); })();
const EGY = '226,140,110', LOC = '232,196,120';
// 趴在地上的蝗虫：彼此隔开，近大远小
const PERCH = (() => { const r = seeded(1207), out = []; for (let n = 0; n < 9000 && out.length < 330; n++) { const u = r() ** 0.8, x = L + r() * (R - L), y = 162 + u * 104, k = 0.34 + u * 0.5; if (out.every((o) => Math.hypot((o.x - x) / 1.7, (o.y - y) * 1.6) > 14.5 * k)) out.push({ x, y, k, u, d: r() < 0.6 ? -1 : 1, t: r() }); } return out.sort((a, b) => a.y - b.y); })();

export function locustProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, P = hailProps(K), { fade, shape } = P;
  /** 一只蝗虫，侧面，脚在 y，头朝 dir；up 1 = 在飞 */
  const locust = (x, y, k, dir = 1, now = 0, up = 0, a = 1) => fade(a, () => at(x, y, up ? -0.16 * dir : 0, () => {
    g.scale(k * dir, k); const c = `${LOC}`;
    if (up) { const f = Math.sin(now * 34 + x) * 5; for (const e of [0, 4]) { shape([[4 - e, -10], [-4 - e, -24 - f, -22 - e, -25 - f], [-22 - e, -16 - f * 0.4, -6 - e, -8]]); g.closePath(); fill('rgba(226,206,160,0.34)'); ink(c, 0.9, 0.9); } path([[-4, -6], [-16, -1], [-26, -3]]); ink(c, 1, 1.7); }
    else { path([[-3, -5], [-13, -17], [-19, 0], [-23, 0]]); ink(c, 1, 1.5); shape([[-3, -4], [-6, -13, -13, -17], [-10, -9, -3, -4]]); g.closePath(); fill('#a07a40'); ink(c, 1, 0.9); for (const [u, v] of [[1, -1], [8, 5]]) { path([[u, -4], [u + v * 0.8, -2.5], [u + v, 0]]); ink(c, 0.95, 1.1); } }
    shape([[12, -9], [6, -12, -8, -9], [-20, -7, -27, -5], [-14, -2, 0, -3], [10, -3, 12, -9]]); g.closePath(); fill('#8a6636'); ink(c, 1, 1); if (!up) { shape([[6, -11], [-10, -12, -29, -7], [-12, -4.6, 4, -6]]); g.closePath(); fill('#a88a54'); ink(c, 0.95, 0.9); for (const v of [0, 3]) seg(2, -9.4 + v, -18, -8.2 + v * 0.6, c, 0.5, 0.6); }
    shape([[10, -10], [13, -13.5, 17, -10], [18.5, -5, 14, -3], [11, -3.4, 10, -10]]); g.closePath(); fill('#9a7440'); ink(c, 1, 1); ell(15, -9, 1.4, 1.7); fill('#1c1016'); path([[15, -12], [20, -18], [26, -19]]); ink(c, 0.9, 0.8);
  }));
  /** 远处成片在飞的蝗虫：往 dir 那边去；clip(x, y) 为假的不画 */
  const swarm = (x, y, rx, ry, n0, now, a = 1, { sd = 0, k = 1, dir = -1, clip } = {}) => { if (a <= 0.02) return; const B = [], W = []; for (let n = 0; n < n0; n++) { const u = RND[(n + sd) % 1600] + RND[(n * 7 + sd + 3) % 1600] - 1, v = RND[(n * 3 + sd + 9) % 1600] - 0.5, w = now * (1 + RND[(n + sd + 40) % 1600]) + n * 2.1, X = x + u * rx + Math.sin(w) * 9, Y = y + v * 2 * ry * (1 - 0.5 * Math.abs(u)) + Math.sin(w * 1.7) * 6, z = k * (0.7 + RND[(n + sd + 90) % 1600] * 0.8), f = Math.sin(now * 26 + n) * 2; if (clip && !clip(X, Y)) continue; B.push([X, Y, z]); W.push([X, Y, z, f]); }
    g.beginPath(); for (const [X, Y, z, f] of W) { g.moveTo(X, Y); g.lineTo(X - dir * 4 * z, Y - (5 + f) * z); g.lineTo(X - dir * 7 * z, Y - (3 + f) * z); g.moveTo(X, Y); g.lineTo(X - dir * 2 * z, Y + (3.4 + f * 0.4) * z); } ink('240,220,172', 0.6 * a, 0.9); g.beginPath(); for (const [X, Y, z] of B) { g.moveTo(X + dir * 4.4 * z, Y); g.lineTo(X - dir * 6 * z, Y + 0.8 * z); } ink('206,160,90', a, 2.1 * k); };
  /** 地上趴满蝗虫：k 盖了几成（从右边先到） */
  const carpet = (k, half, now, { y0 = 0, a = 1, all = 0 } = {}) => { for (const o of PERCH) { if (o.y < y0 || Math.abs(o.x - 200) > half + 30) continue; const u = all ? 1 : cl((k * 1.7 - (R - o.x) / (R - L) * 0.55 - o.t * 0.6) * 5); if (u <= 0) continue; if (u < 1) locust(o.x + (1 - u) * 60, o.y - (1 - u) * 90, o.k, o.d, now, 1, a); else { const j = (now * 0.22 + o.t * 7) % 1; locust(o.x, o.y - (j < 0.06 ? Math.sin((j / 0.06) * Math.PI) * 9 : 0), o.k, o.d, now, 0, a); } } };
  /** 风：长长的弯线，dir -1 往左吹（东风），1 往右吹（西风） */
  const gale = (now, a, dir, { n = 26, y0 = 20, y1 = 230 } = {}) => { if (a <= 0.02) return; for (let m = 0; m < n; m++) { const t = (now * (0.26 + RND[m] * 0.16) + RND[m + 50]) % 1, w = 90 + RND[m + 100] * 90, x = dir > 0 ? lerp(L - 100, R, t) : lerp(R + 100, L, t), y = lerp(y0, y1, RND[m + 150]); g.beginPath(); for (let q = 0; q <= 1.001; q += 0.1) g.lineTo(x - dir * w * q, y + Math.sin(q * 5 + m) * 5); ink(m % 3 ? LAMP : GOLD, a * 0.55 * Math.sin(Math.PI * t), 1.2); } };
  /** 被吃光的树：只剩干和枝 */
  const bare = (x, y, h, a = 0.9) => { seg(x, y, x + h * 0.06, y - h, WOOD, a, 2.6); for (const [t, d, l] of [[0.45, -1, 0.3], [0.6, 1, 0.34], [0.74, -1, 0.26], [0.86, 1, 0.22]]) { const X = x + h * 0.06 * t, Y = y - h * t; path([[X, Y], [X + d * h * l * 0.6, Y - h * l * 0.5], [X + d * h * l, Y - h * l * 0.62]]); ink(WOOD, a, 1.6); seg(X + d * h * l * 0.6, Y - h * l * 0.5, X + d * h * l * 0.7, Y - h * l * 0.95, WOOD, a, 1.1); } };
  /** 浓黑：从上往下压到 y；一层层褶子，边上翻卷 */
  const murk = (y, now, a = 1, x0 = L - 300, x1 = R + 300) => { if (a <= 0.01) return; g.save(); g.beginPath(); g.rect(x0, -500, x1 - x0, 1300); g.clip(); for (let m = 0; m < 4; m++) { const Y = y - m * 26; g.beginPath(); g.moveTo(L - 300, -500); for (let x = L - 300; x <= R + 300; x += 16) g.lineTo(x, Y + Math.sin(x * 0.021 + m * 2 + now * 0.35) * 12 + Math.sin(x * 0.053 - now * 0.28 + m) * 7); g.lineTo(R + 300, -500); g.closePath(); fill(`rgba(${3 + m},${3 + m},${8 + m * 2},${(m ? 0.5 : 0.62) * a})`); ink('92,84,120', 0.3 * a, 1.2); } g.restore(); };
  return { ...P, bare, carpet, gale, locust, murk, swarm };
}

export const BEATS = [
  { at: '是我让他的心和他臣仆的心硬起来', set: 'signs', dur: 7.5, p: { on: 1 } },
  { at: '讲给你儿子和你孙子听', set: 'story', dur: 7.5, p: { on: 1 } },
  { at: '你不肯在我面前低头', set: 'bow', dur: 7, p: { on: 1 } },
  { at: '蝗虫要盖满地面', set: 'cover', dur: 7, p: { on: 1 } },
  { at: '都要被蝗虫占满', set: 'houses', dur: 7.5, p: { on: 1 } },
  { at: '埃及已经毁了', set: 'ruined', dur: 7, p: { on: 1 } },
  { at: '可是要去的都是谁和谁', set: 'who', dur: 7, p: { on: 1 } },
  { at: '我们要带着年轻的和年老的去', set: 'all', dur: 7.5, p: { on: 1 } },
  { at: '你们男人去事奉耶和华吧', set: 'men', dur: 7.5, p: { on: 1 } },
  { at: '就被人从法老面前赶了出去', set: 'driven', dur: 6.5, p: { on: 1 } },
  { at: '摩西就向埃及地伸出他的杖', set: 'reach', dur: 6.5, p: { on: 1 } },
  { at: '东风把蝗虫带来了', set: 'east', dur: 8, p: { on: 1 } },
  { at: '它们盖满了整个地面', set: 'dark', dur: 7.5, p: { on: 1 } },
  { at: '它们吃光了冰雹剩下的草', set: 'eaten', dur: 8, p: { on: 1 } },
  { at: '法老急忙把摩西和亚伦叫来', set: 'hurry', dur: 7, p: { on: 1 } },
  { at: '向耶和华祈求', set: 'plea', dur: 6.5, p: { on: 1 } },
  { at: '刮起极强的西风', set: 'west', dur: 8, p: { on: 1 } },
  { at: '他不放以色列人走', set: 'heart', dur: 6.5, p: { hard: 1 } },
  { at: '那黑暗浓得摸得着', set: 'fall', dur: 7.5, p: { on: 1 } },
  { at: '人和人彼此看不见', set: 'black', dur: 8, p: { on: 1 } },
  { at: '所有以色列人住的地方都有光', set: 'lamps', dur: 7, p: { on: 1 } },
  { at: '只是你们的羊群牛群要留下', set: 'pen', dur: 7, p: { on: 1 } },
  { at: '一只蹄子也不留下', set: 'hoof', dur: 7.5, p: { on: 1 } },
  { at: '他不肯放他们走', set: 'shut', dur: 6.5, p: { on: 1 } },
  { at: '给我走开', set: 'away', dur: 6.5, p: { on: 1 } },
  { at: '我不会再见你的面了', set: 'gone', dur: 7.5, p: { on: 1 } },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }])), heart: { hard: 0.3 } };

const sets = (K) => {
  const { g, dawn, ell, fill, ink, moon, path, seg, sky } = K, light = K.light;
  const P = locustProps(K), { gnats, fly } = swarmProps(K);
  const { aaron, bare, bed, beast, boss, box, carpet, column, crop, crust, curve, day, desert, disc, down, drift, earth, fade, far, foe, folk, frog, gale, glow, hall, heart, holy, house, king, lamp, locust, lump, moses, murk, nile, one, pot, prints, pylon, quad, reeds, rock, rod, say, seated, serpent, shape, snapPalm, staff, swarm, throne, tongue } = P;
  const near = (x, half, m = 60) => Math.abs(x - 200) < half + m;
  /** 冰雹过后的田：断树、一点剩下的绿 */
  const after = (k, now, half, green = 1) => { day(k); far(140, 0.7); earth(150, '#3a3a34', SAND, 0.55); for (const [x, y, h, d] of [[-150, 170, 60, 1], [120, 168, 56, -1], [470, 172, 60, 1]]) if (near(x, half, 90)) snapPalm(x, y, h, 1, d); if (green > 0) for (let n = 0; n < 90; n++) { const x = L + n * 14 + RND[n] * 9, y = 172 + RND[n + 100] * 90; if (!near(x, half, 10)) continue; for (let m = -1; m <= 1; m++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + m * 3, y - 7, x + m * 6 + Math.sin(now + n), y - 11 - RND[n + 200] * 6); ink('140,206,130', green, 1.4); } } };
  const plea = (x, y, now, a) => { for (let m = 0; m < 9; m++) { const q = (now * 0.2 + m / 9) % 1; tongue(x + (RND[m + 900] - 0.5) * 34 * (0.3 + q), y - q * 130, 13, 5, now * 4 + m, cl(a) * Math.sin(Math.PI * q)); } };

  return {
    signs({ s, now }) {
      // 法老和臣仆裹在石头里；在他们四周，先前那几件神迹一件一件显出来：大蛇、青蛙、苍蝇、冰和火
      sky(1); far(146, 0.8); earth(158, '#231f33'); holy(330, 104, 1.25, now); moses(330, 226, 1.8); K.palm(-90, 174, 52, 0.8); K.palm(480, 176, 54, 0.8); pylon(-150, 182, 0.7); king(168, 176, 1.55, 1, now, 3, 1, [286, 214]); for (const [x, y] of [[92, 206], [120, 226], [216, 226], [244, 206]]) crust(x, y, 1.4, 1);
      const S = [[36, 120], [94, 76], [168, 58], [244, 78]]; S.forEach(([x, y], n) => { const u = ramp(s, 0.6 + n * 1.3, 1.8 + n * 1.3); if (u <= 0) return; fade(u, () => { glow(x, y, 46, 0.55, n === 3 ? FIRE : GOLD); if (n === 0) serpent((t) => [x - 32 + t * 60, y + Math.sin(t * 9 + now * 1.4) * 9], 9, AARON, now, 0, 1, '#5a3420'); else if (n === 1) { frog(x - 12, y + 10, 1, -1); frog(x + 12, y + 14, 1.05, 1, Math.max(0, Math.sin(now * 2)) * 0.5); } else if (n === 2) { for (let m = 0; m < 6; m++) fly(x + Math.cos(m * 2.2 + now * 0.5) * 24, y + Math.sin(m * 1.7 + now * 0.6) * 14, 1.25, m + now * 0.3, now); } else { P.bolt(x - 4, y - 34, y + 22, 3, 0.5, now, 0.62); for (const [a, b, r] of [[-20, -8, 5], [18, -14, 6], [22, 12, 5], [-16, 14, 6]]) lump(x + a, y + b + Math.sin(now * 2 + a) * 2, r, a); } }); });
    },
    story({ s, now }) {
      // 很多年以后的一个晚上，帐篷前：老人守着火讲，儿子和孙子们凑过来听；火光里浮出他讲的那些事
      const k = ramp(s, 0.2, 3); sky(1); moon(332, 48, 1, 0); desert(166, { n: 18 }); P.longTent(96, 214, 1.7, 0.7); P.longTent(-120, 200, 1.1, 0.7); P.longTent(500, 204, 1.2, 0.7); glow(226, 226, 130, 0.6, FIRE); for (let n = 0; n < 5; n++) seg(208 + n * 9, 240 - (n % 2) * 6, 220 + n * 5, 232 + (n % 2) * 6, WOOD, 1, 3); for (let n = 0; n < 5; n++) tongue(214 + n * 6, 236, 26 - Math.abs(n - 2) * 6 + Math.sin(now * 5 + n) * 2, 7, now * 4 + n, 1);
      const old = [168, 226]; staff(old[0] - 26, old[1] + 6, 1.3, -0.1); one(old[0], old[1], GOLD, 7.4, 1, now); one(lerp(330, 278, k), 226, LAMP, 6.4, 1, now); [[256, 252], [286, 250], [214, 262], [312, 244]].forEach(([x, y], n) => folk(lerp(x + 90, x, ramp(s, 0.4 + n * 0.4, 2.6 + n * 0.4)), y, 1, 4.4)); say(180, 220, -0.06, now, GOLD, 1, 70, 14, 0.4);
      const q = ramp(s, 2.6, 6); fade(q, () => { glow(226, 116, 92, 0.42, GOLD); frog(176, 130 - 6 * q, 1, 1); fly(212, 88, 1.3, 0.4, now); lump(238, 112, 6.5, 0.4); lump(256, 90, 5.4, 1.6); locust(292, 124, 0.95, -1, now, 1); serpent((t) => [196 + t * 58, 146 + Math.sin(t * 9 + now) * 6], 6.5, AARON, now, 0, 1, '#5a3420'); });
    },
    bow({ s, now }) {
      // 光照进大殿，臣仆一个个低下去；只有法老的石头越垒越高，不低头
      const k = ramp(s, 1, 5.4); hall(now, { lit: 0.8 }); glow(70, 60, 240, 0.55 * k, CORE); king(276, lerp(180, 136, k), 1.2, 1, now, 3, 1, [296, 254]); for (let n = 0; n < 4; n++) { const u = ramp(k, n * 0.2, n * 0.2 + 0.4); if (u > 0) box(276 - 44 - n * 5, 206 - n * 0 - (3 - n) * 11 - 11 * u + (1 - u) * 6, 88 + n * 10, 11, n % 2 ? '#3a3e62' : '#444968', GOLD, 0.95 * u, 1.2); } [[176, 200], [198, 216], [356, 200], [378, 216], [340, 232], [212, 234]].forEach(([x, y], n) => foe(x, y + 26 * ramp(s, 1.4 + n * 0.3, 3.4 + n * 0.3), 1, 5.6)); moses(84, 224, 2.1); aaron(36, 234, 1.8, now); say(98, 212, -0.42, now, GOLD, 1, 74, 18, 0.4);
    },
    cover({ s, now, half }) {
      // 近看地面：冰雹剩下的几棵青苗，被一只只落下来的大蝗虫盖住，看不见地了
      const k = ramp(s, 0.2, 6); day(0.4); far(86, 0.7); earth(96, '#5a4536', SAND, 0.7); for (let n = 0; n < 34; n++) { const x = L + n * 38 + RND[n] * 20, y = 136 + RND[n + 60] * 130; if (!near(x, half)) continue; for (let m = -2; m <= 2; m++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + m * 5, y - 16, x + m * 10 + Math.sin(now + n) * 2, y - 24 + Math.abs(m) * 5); ink('140,206,130', 1, 2.2); } } for (let n = 0; n < 26; n++) { const x = L + n * 50 + RND[n + 20] * 30, y = 130 + RND[n + 90] * 130; if (near(x, half)) lump(x, y, 4 + RND[n] * 4, n); }
      const rows = []; for (let r = 0; r < 8; r++) for (let n = 0; n < 34; n++) rows.push([L + n * 38 + (r % 2) * 19 + (RND[n + r * 40] - 0.5) * 16, 122 + r * 20 + (RND[n + r * 40 + 400] - 0.5) * 22, 0.8 + r * 0.1 + RND[n + r * 31 + 500] * 0.25, RND[n + r * 40 + 800], n + r]); for (const [x, y, z, t, n] of rows) { if (!near(x, half)) continue; const u = cl((k * 1.25 - t) * 5); if (u > 0) K.at(x + (1 - u) * 80, y - (1 - u) * 110, u < 1 ? 0 : (t * 7 % 1 - 0.5) * 1.1, () => locust(0, 0, z, (n + Math.round(t * 10)) % 2 ? -1 : 1, now, u < 1 ? 1 : 0)); }
    },
    houses({ s, now }) {
      // 剖开看三间屋：法老的宫、臣仆的家、普通人的家；蝗虫一间一间地挤进去，爬满墙和器物
      g.fillStyle = '#0d1124'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let y = -60, m = 0; y < 330; y += 14, m++) for (let x = L + (m % 2) * 18; x < R; x += 36) if (RND[(m * 37 + Math.round((x - L) / 36) * 13) % 900] < 0.3) { const u = x + RND[(m * 53 + 7) % 900] * 20; seg(u, y, u + 12, y + 2, MUD, 0.25, 0.8); }
      const X = [[-2, 128], [138, 128], [278, 124]]; const back = ['#262a4c', '#33293a', '#3c2e30']; X.forEach(([x, w], n) => { box(x, 62, w, 172, back[n], n ? SAND : GOLD, 1, 2); glow(x + w / 2, 140, 90, 0.35, GOLD); seg(x, 214, x + w, 214, SAND, 0.9, 1.2); }); for (const x of [16, 110]) column(x, 214, 138, 17); throne(44, 206, 0.7); king(94, 206, 0.6, 1, now, 3, 1, [30, 226]); g.save(); g.beginPath(); g.rect(138, 62, 128, 172); g.clip(); bed(202, 214, 0.56); lamp(246, 128, 0.7, now); box(234, 132, 26, 4, '#5a4030', WOOD, 1, 1); g.restore(); foe(160, 206, 1, 5); pot(300, 214, 34); pot(330, 214, 26); P.trough(368, 196, 0.6); foe(352, 208, 1, 5); foe(384, 226, 1, 4.4);
      for (let n = 0; n < 72; n++) { const h = n % 3, [x, w] = X[h], t0 = 0.3 + h * 1.5 + RND[n] * 2.4, u = cl((s - t0) / 0.9), floor = RND[n + 80] < 0.45, tx = x + 14 + RND[n + 160] * (w - 28), ty = floor ? 216 + RND[n + 240] * 16 : 78 + RND[n + 240] * 128; if (u <= 0) continue; locust(lerp(x + w - 8, tx, u), lerp(66, ty, u), 0.62, n % 2 ? 1 : -1, now, u < 1 ? 1 : 0); }
    },
    ruined({ s, now, half }) {
      // 臣仆围到法老跟前，指着外面：断了的树、倒平的庄稼、伏在地上的牲畜
      day(0.5); far(120, 0.7); earth(130, '#3a3630', SAND, 0.55); for (const [x, y, h, d] of [[70, 156, 56, -1], [180, 150, 48, 1], [290, 158, 58, 1], [370, 150, 46, -1], [-90, 156, 56, 1], [500, 156, 56, -1]]) if (near(x, half, 90)) snapPalm(x, y, h, 1, d); for (let n = 0; n < 80; n++) { const x = L + n * 16 + RND[n] * 8; if (near(x, half)) crop('barley', x, 172 + RND[n + 70] * 12, 20, now, 0.9, n % 2 ? 1 : -1, 0.8); } down('ox', 240, 176, 0.5); down('sheep', 130, 178, 0.5); house(-20, 154, 44, 30, 0.3); house(410, 152, 44, 30, 0.3);
      g.fillStyle = '#25223a'; g.fillRect(L - 300, 204, R - L + 600, 600); box(L - 300, 194, R - L + 600, 13, '#33385c', GOLD, 1, 1.4); for (let n = 1; n < 6; n++) seg(L, 207 + n * n * 3.4, R, 207 + n * n * 3.4, GOLD, 0.2, 0.7); king(304, 196, 1.7, 1, now, 3); [[60, 226], [104, 246], [146, 224], [188, 246], [220, 228]].forEach(([x, y], n) => { const u = ramp(s, n * 0.5, 2 + n * 0.5), X = lerp(x - 260, x, u); foe(X, y, 1, 7); if (u > 0.96) say(X + 10, y - 6, -0.24, now + n * 0.8, EGY, 0.9, 36, 10, 0.36); });
    },
    who({ s, now }) {
      // 摩西和亚伦被带回大殿；法老的石头松了一点，朝他们问话；两人身后，要去的人远远地还看不清
      const k = ramp(s, 0.2, 3.2), q = ramp(s, 3.4, 6); hall(now, { shift: 42, lit: 1 }); seated(84, 206, 1.15, 1.15, lerp(1, 0.42, ramp(s, 1.6, 4)), now, 3); const x = lerp(470, 266, k); prints((t) => [lerp(500, x, t), 248], k, GOLD, 1.2, 0.08); moses(x, 226, 2.1); one(x + 48, 236, AARON, 7.6, 1, now); for (const d of [-26, 78]) boss(x + d, 244, 1.3, now, d < 0 ? -1 : 1, 0.1); say(180, 190, 0.32, now, EGY, ramp(s, 3, 4), 40, 18, 0.36); for (let n = 0; n < 30; n++) folk(300 + RND[n] * 210, 90 + RND[n + 40] * 70, 0.34 * q * (0.6 + 0.4 * Math.sin(now * 2 + n)), 2 + (n % 3));
    },
    all({ s, now, half }) {
      // 摩西说的那一队：拄拐的老人、大人、一串小孩，后面跟着羊群和牛群，全往旷野走
      const k = s / 7.5, X = (x) => x - 230 + 230 * k; sky(0.7); dawn(0.4); desert(146, { n: 26 }); disc(330, 112); for (let n = 0; n < 26; n++) { const x = X(120 + RND[n] * 210), y = 178 + RND[n + 40] * 22; folk(x, y, 1, 4.6); } for (let n = 0; n < 5; n++) { const x = X(170 + n * 38), y = 212 + (n % 2) * 9; one(x, y, LAMP, 6, 1, now); seg(x + 9, y - 12, x + 8 + Math.sin(now * 3 + n) * 1.5, y + 10, STRAW, 1, 2); } for (let n = 0; n < 14; n++) folk(X(214 + n * 12), 240 + (n % 3) * 6 - Math.abs(Math.sin(now * 4 + n)) * 4, 1, 3); moses(X(372), 214, 1.9); one(X(398), 230, AARON, 7, 1, now);
      for (const [n, x, y, z] of [['ox', 52, 206, 0.74], ['ox', -40, 212, 0.78], ['sheep', 100, 236, 0.8], ['sheep', 142, 250, 0.84], ['sheep', 34, 246, 0.82], ['sheep', 78, 262, 0.88], ['ox', -140, 220, 0.8], ['sheep', -60, 254, 0.84], ['sheep', -10, 264, 0.86], ['ox', -240, 214, 0.76], ['sheep', -190, 256, 0.84]]) if (near(X(x), half)) beast(n, X(x), y, z, 1, now * 3 + x); for (let n = 0; n < 24; n++) if (near(420 + n * 18, half)) folk(X(420 + n * 17), 190 + RND[n + 80] * 50, 1, 4);
    },
    men({ s, now }) {
      // 门口：大人的光走得出去，小的光和牛羊被一排棍子拦在里面
      const k = ramp(s, 0.4, 5.6); day(0.35); far(166, 0.7); earth(174, '#33293a', SAND, 0.6); pylon(132, 194, 0.98, 2); king(42, 214, 1.4, 0.5, now, 3); K.palm(420, 188, 56, 0.8); for (let n = 0; n < 16; n++) { const u = cl(k * 1.6 - n * 0.04), x = lerp(96 + RND[n] * 60, 266 + RND[n + 20] * 130, u); folk(x, lerp(208 + RND[n + 40] * 12, 196 + RND[n + 40] * 34, u), 1, 5.6); } for (let n = 0; n < 5; n++) boss(214 + n * 3, 216 + n * 13, 1.35, now, 1, 0.12); for (let n = 0; n < 30; n++) { const push = Math.max(0, Math.sin(now * 1.6 + n)) * 6 * k; folk(100 + RND[n + 60] * 92 + push, 228 + RND[n + 90] * 36, 1, n % 3 ? 2.7 : 4); } beast('sheep', 76, 262, 0.7, 1, now); beast('sheep', 40, 256, 0.66, 1, now + 2);
      for (let n = 0; n < 4; n++) folk(286 + n * 18, 252 + (n % 2) * 5, 0, 3); prints((t) => [lerp(140, 330, t), 206], k, LAMP, 1.1, 0.08);
    },
    driven({ s, now }) {
      // 拿棍的人从塔门里把摩西和亚伦赶出来，一直赶到台阶下
      const k = ramp(s, 0.3, 4.6), Q = curve([200, 188], [190, 214], [150, 214], [92, 238]); sky(0.8); far(170, 0.6); earth(178, '#33293a', SAND, 0.6); pylon(222, 190, 1.06, 2); glow(222, 150, 50, 0.6, '226,104,80'); for (let n = 0; n < 3; n++) quad([[178 - n * 12, 190 + n * 8], [266 + n * 12, 190 + n * 8], [272 + n * 12, 198 + n * 8], [172 - n * 12, 198 + n * 8]], n % 2 ? '#3d3a56' : '#33304c', GOLD, 0.9, 1.1); K.palm(-60, 190, 56, 0.8); K.palm(430, 190, 56, 0.8); prints((t) => { const [x, y] = Q(t); return [x, y + 14]; }, k, GOLD, 1.3, 0.09); for (let n = 0; n < 5; n++) { const [x, y] = Q(cl(k - 0.22 - n * 0.05)); boss(x + 22 + n * 9, y + (n % 2) * 14 - 2, 1.4, now * 2, -1, 0.35, cl(k * 5 - 0.6 - n * 0.3)); } const [ax, ay] = Q(k), [bx, by] = Q(cl(k - 0.1)); one(bx + 14, by + 16, AARON, 7, 1, now); moses(ax, ay, 2);
    },
    reach({ s, now, half }) {
      // 摩西站在高处，把杖平平地伸向整个埃及地；远处的树开始往左歪
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.6, 6); day(0.4); far(112, 0.8); earth(120, '#36403a', SAND, 0.5); nile(126, 142, now); pylon(120, 158, 0.42); for (const [x, y] of [[20, 156], [66, 160], [180, 158], [226, 154], [-90, 158], [-160, 160], [430, 158], [520, 156]]) house(x, y, 36, 26, 0.7); for (let n = 0; n < 70; n++) { const x = L + n * 18 + RND[n] * 10; if (near(x, half)) seg(x, 172 + RND[n + 40] * 14, x - 3 * w, 164 + RND[n + 40] * 14, '140,206,130', 0.9, 1.3); }
      shape([[212, 330], [230, 250, 262, 226], [310, 214, 420, 216], [R + 300, 226], [R + 300, 700], [212, 700]]); g.closePath(); fill('#2b2536'); ink(SAND, 0.9, 1.5); for (let n = 0; n < 6; n++) seg(262 + n * 26, 236 + n * 5, 284 + n * 26, 252 + n * 6, SAND, 0.3, 1); K.at(296, 192, 0, () => staff(-22, -2, 3, lerp(0.05, -1.42, k))); one(296, 198, GOLD, 12, 1, now); one(352, 204, AARON, 9, 1, now); gale(now, w, -1, { n: 18, y0: 50, y1: 190 });
    },
    east({ s, now, half }) {
      // 东风（从右往左）刮了一个白天，又刮了一夜；天亮时，右边天边涌来一大片黑压压的东西
      const T = cl(s / 7.4), a = cl(T / 0.34), b = cl((T - 0.32) / 0.34), c = cl((T - 0.66) / 0.34), lit = Math.max(1 - a, c); sky(1 - 0.7 * lit); dawn(0.75 * lit); fade(1 - ramp(a, 0.7, 1), () => disc(lerp(210, 40, a), lerp(52, 152, a))); if (b > 0 && b < 1) moon(lerp(320, 70, b), 100 - Math.sin(Math.PI * b) * 50, Math.sin(Math.PI * b), 0); fade(ramp(c, 0, 0.4), () => disc(330, lerp(158, 112, c))); far(150, 0.9); earth(158, '#36403a', SAND, 0.6); pylon(70, 178, 0.6); for (const x of [-170, -90, 150, 210]) house(x, 178, 44, 32, 1 - lit * 0.7);
      for (const [x, y, h] of [[30, 206, 74], [180, 226, 88], [300, 206, 74], [-80, 214, 80], [450, 214, 80], [560, 206, 70]]) if (near(x, half, 90)) K.at(x, y, -0.2 - 0.07 * Math.sin(now * 3 + x), () => K.palm(0, 0, h, 0.95)); gale(now, 1 - 0.4 * c, -1, { n: 34 }); if (c > 0) { swarm(lerp(620, 390, c), 92, 230, 58, 420, now, cl(c * 3), { k: 1.1 }); swarm(lerp(700, 460, c), 150, 200, 40, 160, now, cl(c * 3), { sd: 500, k: 1.3 }); }
    },
    dark({ s, now, half }) {
      // 蝗虫铺天盖地落下来，太阳被遮住，地面一点点看不见，天色越来越暗
      const k = ramp(s, 0.2, 6.4); after(0.7 - 0.5 * k, now, half); fade(1 - 0.75 * k, () => disc(210, 62)); pylon(56, 170, 0.6); house(230, 168, 44, 32, 0.7); house(300, 172, 44, 32, 0.7); g.fillStyle = `rgba(20,14,20,${0.42 * k})`; g.fillRect(L - 300, -400, R - L + 600, 1100); swarm(lerp(560, 200, k), 80, 420, 90, 620, now, 1, { k: 1.15 }); carpet(k, half, now);
    },
    eaten({ s, now }) {
      // 近看一枝果树：叶子和果子一片片少下去，满枝是蝗虫；最后只剩光秃秃的枝子
      const k = ramp(s, 0.6, 7); day(0.4); far(206, 0.6); earth(214, '#4a3a34', SAND, 0.6); const B = [[-20, 236, 60, 150, 150, 118, 250, 84], [150, 118, 210, 130, 280, 124, 356, 142], [96, 150, 120, 110, 126, 80, 118, 46], [210, 98, 240, 60, 290, 46, 338, 48], [-20, 236, -120, 150, -200, 120, -300, 126], [420, 236, 470, 150, 540, 110, 640, 100]]; B.forEach((b, n) => { g.beginPath(); g.moveTo(b[0], b[1]); g.bezierCurveTo(...b.slice(2)); ink('70,46,40', 1, n === 0 || n > 3 ? 13 : 8); g.beginPath(); g.moveTo(b[0], b[1]); g.bezierCurveTo(...b.slice(2)); ink(WOOD, 1, n === 0 || n > 3 ? 8 : 4.4); });
      const pt = (b, t) => curve([b[0], b[1]], [b[2], b[3]], [b[4], b[5]], [b[6], b[7]])(t); B.forEach((b, m) => { for (let n = 0; n < 15; n++) { const i = m * 15 + n, t = 0.2 + (n / 14) * 0.8, [x, y] = pt(b, t), e = n % 2 ? 1 : -1, left = 1 - cl((k * 1.25 - RND[i] * 0.9) * 5), an = e * 1 - 0.4 + RND[i + 100] * 0.7; seg(x, y, x + Math.cos(an) * 9, y + Math.sin(an) * 9, WOOD, 1, 1.4); if (left > 0) K.at(x + Math.cos(an) * 8, y + Math.sin(an) * 8, an + Math.sin(now * 1.4 + i) * 0.08, () => { const l = 26 * (0.35 + 0.65 * left); shape([[0, 0], [l * 0.4, -10 * left, l, 0], [l * 0.4, 10 * left, 0, 0]]); g.closePath(); fill('#3c7a50'); ink('160,226,160', 1, 1.2); seg(1, 0, l * 0.9, 0, '160,226,160', 0.8, 0.8); }); if (n % 5 === 2 && left > 0.4) { ell(x + 2, y + 15, 7.5, 8.5); fill('#a8503c'); ink('250,186,140', 1, 1.2); } } });
      B.forEach((b, m) => { for (let n = 0; n < 6; n++) { const i = m * 6 + n, u = ramp(s, 0.2 + RND[i + 300] * 3, 1.4 + RND[i + 300] * 3), v = i % 3 === 0 ? 0 : ramp(s, 6 + RND[i + 340], 7.4 + RND[i + 340] * 0.6), q = 0.2 + n * 0.14 + RND[i + 380] * 0.05, [x, y] = pt(b, q), [x2, y2] = pt(b, q + 0.02), d = i % 2 ? 1 : -1; if (u <= 0 || v >= 1) continue; if (u < 1) locust(lerp(x + 120, x, u), lerp(y - 110, y - 3, u), 1.1, d, now, 1); else if (v > 0) locust(x - v * 130, y - v * 120, 1.1, -1, now, 1, 1 - v); else K.at(x, y - 1, Math.atan2(y2 - y, x2 - x), () => locust(0, -2 + Math.sin(now * 6 + i) * 0.7, 1.1, d, now)); } });
    },
    hurry({ s, now }) {
      // 大殿里也爬满蝗虫；法老从宝座上下来，石头松开，急急地凑到摩西跟前
      const k = ramp(s, 0.6, 4); hall(now, { lit: 0.8 }); throne(326, 206, 1.3); moses(76, 224, 2.1); aaron(28, 236, 1.8, now); king(lerp(232, 186, k), lerp(194, 200, k), 1.2, lerp(1, 0.3, k), now, 3, 1, [262, 228]); say(lerp(210, 164, k), 200, 2.95, now, EGY, ramp(s, 3.6, 4.6), 54, 16, 0.4); for (let n = 0; n < 46; n++) { const f = n % 3, x = -240 + ((n * 0.618) % 1) * 880, y = f ? 216 + RND[n] * 48 : 60 + RND[n] * 130; if (x > 20 && x < 220 && y > 180 && y < 250) continue; locust(x, y - Math.max(0, Math.sin(now * 1.3 + n * 2) - 0.95) * 90, f ? 0.72 : 0.58, n % 2 ? 1 : -1, now); }
    },
    plea({ s, now, half }) {
      // 摩西走到城外，四面全是蝗虫和吃光的树；他向上祈求，火苗一样的呼求升上去
      const w = ramp(s, 0, 2.6), k = ramp(s, 2.6, 5.8); day(0.12); far(146, 0.7); earth(156, '#3c3230', SAND, 0.6); pylon(20, 176, 0.72); for (const [x, y, h] of [[120, 178, 60], [330, 182, 70], [400, 176, 56], [-90, 178, 60], [520, 180, 66]]) bare(x, y, h); glow(236, 14, 220, 0.7 * k, CORE); swarm(200, 90, 480, 70, 170, now, 0.8, { sd: 700 }); const mx = lerp(20, 230, w); for (const o of [0]) carpet(1, half, now, { all: 1, y0: 190 + o, a: 0.9 }); ell(mx + 4, 226, 42, 13); fill('rgba(60,50,48,0.92)'); moses(mx, 214, 2.2); plea(mx + 4, 188, now, ramp(s, 2.4, 3.2));
    },
    west({ s, now, half }) {
      // 西风（从左往右）把整群蝗虫从地上卷起来，吹过芦苇，落进右边的海里；地上一只不剩
      const k = ramp(s, 0.4, 7); day(0.5); far(130, 0.8); earth(140, '#4a3e38', SAND, 0.6); pylon(-70, 160, 0.6); for (const [x, y, h] of [[20, 170, 60], [96, 186, 70], [-150, 178, 60]]) bare(x, y, h); const sh = (y) => 214 + (y - 140) * -0.5; g.save(); path([[sh(140), 140], [R + 300, 140], [R + 300, 700], [sh(330), 700], [sh(330), 330]]); g.closePath(); g.clip(); nile(140, 330, now, ['#2a5a92', '#12305c']); g.restore(); path([[sh(140), 140], [sh(330), 330]]); ink(LAMP, 0.9, 1.8); for (let n = 0; n < 9; n++) { const y = 152 + n * 14, x = sh(y); K.at(x - 4, y + 4, 0.22 + 0.06 * Math.sin(now * 4 + n), () => P.papyrus(0, 0, 34 + (n % 3) * 9, now, 1, 0.1)); }
      gale(now, 1, 1, { n: 40, y0: 20, y1: 250 }); carpetOut(k, half, now); const x = lerp(20, 420, k); swarm(x, lerp(112, 150, k), 300, 74, 520, now, 1 - ramp(k, 0.86, 1), { dir: 1, k: 1.15, clip: (X, Y) => X < 240 || Y < 170 + RND[Math.abs(Math.round(X * 3)) % 900] * 80 }); for (let n = 0; n < 46; n++) { const X = 214 + RND[n + 30] * 330, Y = 168 + RND[n + 90] * 92, u = cl((k * 1.35 - RND[n + 160] * 0.6 - 0.3) * 4); if (u <= 0 || X < sh(Y) + 14) continue; for (let m = 0; m < 2; m++) { ell(X, Y, (5 + m * 8) * u, (1.6 + m * 2.2) * u); ink(LAMP, 0.7 - m * 0.3, 1); } locust(X, Y + 3, 0.5, n % 2 ? 1 : -1, now, 0, u * 0.9); }
      function carpetOut(q, h, t) { for (let n = 0; n < 60; n++) { const x0 = -240 + RND[n + 400] * 440, y0 = 176 + RND[n + 480] * 84, u = cl((q * 1.6 - (x0 + 240) / 800 - RND[n + 560] * 0.35) * 2.4); if (u >= 1 || x0 > sh(y0) - 16 || !near(x0, h)) continue; locust(x0 + u * u * 260, y0 - u * 90, 0.62, 1, t, u > 0 ? 1 : 0, 1 - ramp(u, 0.7, 1)); } }
    },
    heart({ s, now, p, half }) { heart(s, now, p.hard, 3, { back: () => { day(0.6); far(150, 0.7); earth(160, '#4a3e38', SAND, 0.6); pylon(-60, 184, 0.8); for (const [x, y, h] of [[70, 178, 66], [152, 184, 74], [352, 180, 70], [470, 184, 76], [-150, 180, 60], [560, 178, 60]]) if (near(x, half, 60)) bare(x, y, h); } }); },
    fall({ s, now }) {
      // 摩西的杖指着天；浓得像布一样的黑从上面一层层垂下来，星星、窗里的灯都被盖掉
      const k = ramp(s, 1, 6.8), Y = lerp(-70, 200, k); sky(1); far(150, 0.8); earth(160, '#2a2436', SAND, 0.5); pylon(300, 186, 0.78); for (const [x, y] of [[-150, 180], [-70, 184], [20, 180], [392, 186], [470, 182]]) house(x, y, 48, 34, 1 - ramp(Y, 110, 170)); murk(Y, now); glow(130, 212, 80, 0.4, GOLD); staff(118, 200, 2.5, 0.06); one(118, 212, GOLD, 11, 1, now); one(70, 230, AARON, 8, 1, now);
    },
    black({ s, now }) {
      // 三天：太阳在黑后面一次次走过，只剩一小块灰影；地上的红光各在各的地方，暗得几乎看不见，谁也不动
      const T = Math.min(2.99, s / 2.5), d = T - Math.floor(T), u = s >= 7.5 ? 0.72 : d, go = 1 - ramp(s, 1.2, 4.4); g.fillStyle = '#05060c'; g.fillRect(L - 300, -500, R - L + 600, 1300); glow(lerp(360, 40, u), 110 - Math.sin(Math.PI * u) * 56, 46, 0.5 * Math.sin(Math.PI * u), '150,140,150'); fade(0.16, () => { pylon(70, 180, 0.7); for (const [x, y] of [[-150, 182], [150, 180], [220, 186], [296, 180], [440, 184]]) house(x, y, 48, 34, 0); }); for (const [x, y] of [[-150, 182], [150, 180], [220, 186], [296, 180], [440, 184]]) glow(x + 24, y - 10, 34, 0.7 * go, GOLD); for (let m = 0; m < 9; m++) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, 26 + m * 28 + Math.sin(x * 0.02 + m * 1.7 + now * 0.3) * 11 + Math.sin(x * 0.047 - now * 0.22 + m) * 6); ink('110,100,140', 0.07, 16); } [[44, 214], [118, 240], [176, 206], [246, 236], [312, 210], [364, 244], [-60, 226], [-150, 210], [440, 222], [540, 236]].forEach(([x, y], n) => { const f = 0.62 + 0.08 * Math.sin(now * 1.1 + n * 2) + 0.38 * go; light(x + Math.sin(s * 2.2 + n * 2) * 16 * go, y, 5.4, go > 0.5 ? '226,104,80' : '176,80,68', f); });
    },
    lamps({ s, now, half }) {
      // 黑到歌珊的边上就停了：这边每一家的门窗都亮着，人、羊都看得清清楚楚
      const k = ramp(s, 0.3, 5), E = 122; sky(1); far(150, 0.8); earth(160, '#25483f', REED, 0.5); for (const [x, y, w] of [[150, 186, 56], [226, 178, 50], [296, 188, 58], [370, 180, 50], [450, 186, 56], [540, 180, 50]]) { const u = ramp(k, (x - 130) / 700, (x - 130) / 700 + 0.4); glow(x + w / 2, y - 14, 90, 0.8 * u, GOLD); house(x, y, w, 40, 0.15 + 1.6 * u); } K.palm(212, 184, 54, 0.95); K.palm(434, 188, 56, 0.95); for (let n = 0; n < 34; n++) folk(150 + RND[n] * 400, 202 + RND[n + 40] * 44, 0.35 + 0.65 * k, 4.2); for (const [x, y, d] of [[196, 256, 1], [268, 262, -1], [336, 254, 1], [470, 256, -1]]) beast('sheep', x, y, 0.84, d, now * 0.4 + x, 0.4 + 0.6 * k); lamp(238, 226, 1.3, now); g.fillStyle = 'rgba(5,6,12,0.97)'; g.beginPath(); g.moveTo(L - 300, -500); for (let y = -120; y <= 340; y += 10) g.lineTo(E - 24 * k + Math.sin(y * 0.045 + now * 0.4) * 10 + Math.sin(y * 0.1 - now * 0.3) * 5, y); g.lineTo(L - 300, 700); g.closePath(); g.fill(); for (let m = 0; m < 6; m++) { g.beginPath(); for (let y = -120; y <= 340; y += 10) g.lineTo(E - 24 * k - m * 24 + Math.sin(y * 0.045 + now * 0.4 + m * 0.4) * 10 + Math.sin(y * 0.1 - now * 0.3 + m) * 5, y); ink('110,100,140', m ? 0.09 : 0.45, m ? 14 : 1.6); } [[30, 214], [62, 246], [-60, 226]].forEach(([x, y]) => light(x, y, 4.4, '150,70,62', 0.4));
    },
    pen({ s, now }) {
      // 法老放人，却把牛羊关进石头围的圈里：大人小孩往右走，牲畜在圈里望着他们
      const k = ramp(s, 0.4, 5.6); day(0.35); far(140, 0.7); earth(150, '#3a343a', SAND, 0.6); K.palm(420, 166, 52, 0.8); pylon(-90, 172, 0.7); king(52, 176, 1.35, 0.42, now, 3); for (const [n, x, y, z, d] of [['ox', 142, 216, 0.72, 1], ['ox', 212, 212, 0.7, 1], ['sheep', 110, 236, 0.76, 1], ['sheep', 172, 240, 0.78, 1], ['sheep', 230, 236, 0.76, 1], ['donkey', 66, 226, 0.7, 1]]) beast(n, x, y, z, d, now * 0.5 + x); for (let r = 0; r < 2; r++) for (let n = 0; n < 17; n++) { const x = 26 + n * 14.6 + (r ? 7 : 0), y = 256 - r * 9 + Math.sin(n * 1.9) * 1.6; P.rock(x, y, 17 + (n % 3) * 2, 11, n % 2 ? '#4c4c66' : '#5a5870'); } for (let n = 0; n < 6; n++) P.rock(272 + n * 2, 250 - n * 9, 17, 11, n % 2 ? '#4c4c66' : '#5a5870'); boss(292, 222, 1.4, now, -1, 0.12); boss(298, 252, 1.4, now, -1, 0.12); for (let n = 0; n < 34; n++) { const u = cl(k * 1.4 - RND[n] * 0.4); folk(lerp(262, 318 + RND[n + 40] * 150, u), lerp(186, 180 + RND[n + 80] * 60, u), Math.min(1, u * 6), n % 3 ? 4.6 : 2.8); } say(76, 172, 0.1, now, EGY, 1, 80, 20, 0.35);
    },
    hoof({ s, now, half }) {
      // 摩西说的：每一头都跟着走，地上留下一串串蹄印；最后一只小羊羔也赶上来
      const k = s / 7.5, D = lerp(-260, 40, k); sky(0.7); dawn(0.45); desert(132, { n: 20 }); for (const [n, x, y, z] of [['ox', 60, 190, 0.86], ['ox', 176, 184, 0.84], ['donkey', 262, 188, 0.84], ['ox', -60, 192, 0.86], ['camel', 0, 1, 0], ['sheep', 20, 238, 0.98], ['sheep', 90, 246, 1], ['sheep', 160, 238, 0.98], ['sheep', 226, 248, 1], ['sheep', -56, 244, 1], ['ox', -170, 190, 0.86], ['ox', 420, 190, 0.86], ['sheep', 400, 246, 1], ['sheep', 470, 238, 1]]) if (z && near(x + D + 60, half, 80)) { for (let m = 1; m < 12; m++) { const X = x + D + 60 - 20 - m * 17; ell(X, y + (m % 2) * 5 + 2, 3, 1.6); fill(`rgba(${SAND},${0.75 - m * 0.05})`); ell(X + 4.4, y + (m % 2) * 5 + 2, 1.4, 1.3); fill(`rgba(20,14,24,${0.7 - m * 0.05})`); } } for (const [n, x, y, z] of [['ox', 60, 190, 0.86], ['ox', 176, 184, 0.84], ['donkey', 262, 188, 0.84], ['ox', -60, 192, 0.86], ['ox', -170, 190, 0.86], ['ox', 420, 190, 0.86], ['sheep', 20, 238, 0.98], ['sheep', 160, 238, 0.98], ['sheep', 470, 238, 1], ['sheep', 90, 246, 1], ['sheep', 226, 248, 1], ['sheep', -56, 244, 1], ['sheep', 400, 246, 1]]) if (near(x + D + 60, half, 80)) beast(n, x + D + 60, y, z, 1, now * 3.4 + x); beast('sheep', lerp(-90, 52, ramp(s, 2, 7)), 268, 0.55, 1, now * 6); moses(lerp(120, 366, k), 212, 2); for (const [x, y] of [[96, 214], [206, 216], [-20, 216], [330, 226]]) folk(x + D * 0.9 + 60, y, 1, 5);
    },
    shut({ s, now }) {
      // 夜里，宫门关上，石头合拢；门外的人和牛羊停在原地
      const h = ramp(s, 0.6, 3.6), d = ramp(s, 2.4, 4.6); sky(0.9); far(180, 0.6); earth(188, '#2a2636', SAND, 0.6); K.at(0, 0, 0, () => { bare(-70, 200, 66); bare(480, 200, 66); }); pylon(290, 196, 1.12, 2 - d); glow(290, 150, 46, 0.6 * (1 - d), CORE); king(290, 198, 1.75, lerp(0.35, 1, h), now, 3); for (let n = 0; n < 36; n++) folk(-60 + RND[n] * 250 - 24 * d, 206 + RND[n + 40] * 26, 1 - 0.3 * d, n % 3 ? 4.2 : 2.8); beast('ox', 60 - 14 * d, 252, 0.74, 1, now * 0.4); beast('sheep', 134 - 14 * d, 256, 0.8, 1, now * 0.4); beast('sheep', -20, 258, 0.8, 1, now * 0.4 + 2); moses(182, 226, 1.9);
    },
    away({ s, now }) {
      // 只点着一盏灯的大殿：法老朝摩西喊，红光涨满半个殿，两排拿棍的人逼上前
      const k = ramp(s, 0.4, 3.4); hall(now, { lit: 0.35, shift: 42 }); glow(300, 150, 260, 0.6 * k, '226,104,80'); seated(318, 206, 1.15, 1.15, 1, now, 3); for (let n = 0; n < 4; n++) boss(lerp(300, 150 + n * 12, k), 206 + n * 16, 1.5, now, -1, 0.12); say(196, 186, 2.74, now, '246,130,100', 1, 74, 24, 0.42); moses(lerp(206, 78, k), 224, 2.2); lamp(30, 140, 1, now); box(12, 146, 40, 5, '#5a4030', WOOD, 1, 1.1);
    },
    gone({ s, now }) {
      // 摩西一个人走出宫门，越走越远，一串脚印；身后的门合上了，再没有回头的脚印
      const k = ramp(s, 0.3, 7), Q = curve([92, 196], [150, 230], [240, 216], [338, 246]), d = ramp(s, 2.4, 5); sky(1); far(168, 0.7); earth(176, '#2a2636', SAND, 0.6); pylon(92, 192, 1.06, 2 - d); fade(1 - d, () => king(92, 190, 0.66, 1, now, 3)); bare(-90, 190, 60); bare(420, 196, 66); bare(250, 184, 46); K.moon(330, 56, 1, 0); prints(Q, k, GOLD, 1.5, 0.045); const [x, y] = Q(k); glow(x, y, 90, 0.35, GOLD); moses(x, y - 14, lerp(1.3, 2.2, k));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
