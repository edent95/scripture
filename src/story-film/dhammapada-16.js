// 《法句经》第 16 章（喜爱品）十二首偈的画面。一点光 = 一颗心：未定蓝白，抓着不放的那只手 = 红绳，放开、做到了 = 金。
// 「从……生出忧愁，生出恐惧」同一句话说了五遍：每一遍换一样心爱的东西（花环、亲人、宴席、果子、藤），看它怎样离开。小件从第 14 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FOOD, LEAF, ORA, RED, RND, dp, mod } from './dhammapada-14.js';
import { props } from './genesis-kit.js';

export const BEATS = [
  { at: '该投入的事却不去做', set: 'stray', dur: 7, p: {} },
  { at: '羡慕那些专心修练自己的人', set: 'stray', dur: 6.5, p: { late: 1 } },
  { at: '见不到喜欢的人是苦', set: 'part', dur: 7, p: {} },
  { at: '见到不喜欢的人也是苦', set: 'stuck', dur: 6.5, p: {} },
  { at: '因为失去心爱的东西是件坏事', set: 'ties', dur: 7, p: {} },
  { at: '就没有束缚', set: 'ties', dur: 6.5, p: { cut: 1 } },
  { at: '从心爱的东西生出忧愁', set: 'garland', dur: 7, p: {} },
  { at: '哪里还有恐惧', set: 'garland', dur: 7, p: { free: 1 } },
  { at: '从亲情爱恋生出忧愁', set: 'family', dur: 7, p: {} },
  { at: '从喜好享乐生出忧愁', set: 'feast', dur: 7, p: {} },
  { at: '从欲乐生出忧愁', set: 'fruit', dur: 7, p: {} },
  { at: '从渴爱生出忧愁', set: 'vine', dur: 8, p: {} },
  { at: '大家都喜爱他', set: 'dear', dur: 7, p: {} },
  { at: '逆流而上的人', set: 'up', dur: 7.5, p: {} },
  { at: '从远方平安回来', set: 'back', dur: 7, p: {} },
  { at: '他的善业会迎接他', set: 'next', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { stray: { late: 0 }, ties: { cut: 0 }, garland: { free: 0 } });

/** 花环：一圈花，中心 (x, y)。第 17 章也用 */
export const garlandOf = ({ flower, ring }) => (x, y, r, k = 1, c = '255,206,150') => { ring(x, y, r, LEAF, 0.9 * k, 1.2); for (let n = 0; n < 12; n++) if (n / 12 < k) { const t = (n / 12) * TAU - 1.57; flower(x + Math.cos(t) * r, y + Math.sin(t) * r * 0.94, r * 0.24, n % 3 ? c : '255,170,150'); } };

const sets = (K) => {
  const D = dp(K), { g, along, at, bowl, cord, curve, dim, ell, field, fill, flower, glow, grass, ground, gust, hills, hut, ink, jar, lamp, mind, moon, mote, part, path, ring, seg, shape, sky, smoke, steps, tree } = D;
  const { ox } = props(K), wreath = garlandOf(D);
  /** 一条大河：远岸在 y0，水往 v 的方向流（v 正 = 往右） */
  const river = (y0, now, v = 1) => { const q = g.createLinearGradient(0, y0, 0, 300); q.addColorStop(0, '#1b3158'); q.addColorStop(1, '#14264a'); g.fillStyle = q; g.fillRect(L, y0, R - L, 500); seg(L, y0, R, y0, LAMP, 0.7, 1.2); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 120], y = y0 + 6 + b * b * 110, x = L + mod(a * 1300 + now * v * (16 + 40 * b), R - L), w = 14 + c * 34; path([[x - w, y], [x - w * 0.4, y - 1.6], [x + w * 0.3, y + 1.4], [x + w, y]]); ink(LAMP, 0.18 + 0.3 * b, 0.9); } };
  /** 独木船：吃水线中点在 (x, y)，w 半长 */
  const boat = (x, y, w, now) => at(x, y + Math.sin(now * 1.3) * 1.2, Math.sin(now * 0.9) * 0.015, () => { shape([[-w, -13], [-w * 0.8, 9, -w * 0.5, 10], [w * 0.5, 10], [w * 0.8, 9, w, -13], [w * 0.6, -3, 0, -3], [-w * 0.6, -3, -w, -13]]); g.closePath(); fill('#3b2d2c'); ink(ORA, 1, 1.4); shape([[-w * 0.8, -1], [0, 6, w * 0.8, -1]]); ink(ORA, 0.5, 0.8); });
  /** 忧愁：一颗心往下滴的几道 */
  const grief = (x, y, a, now) => { for (let n = 0; n < 5; n++) { const t = mod(now * 0.35 + n / 5, 1); seg(x - 9 + n * 4.5, y + 10 + t * 16, x - 9 + n * 4.5, y + 14 + t * 16, LAMP, 0.8 * (1 - t) * a, 1.2); } };

  return {
    stray({ s, now, p }) {
      const late = p.late; field(206, { tufts: 40 });
      // 右边一座山，山上有光；路在脚前分开
      path([[190, 214], [226, 170], [246, 158], [268, 112], [290, 98], [312, 62], [334, 84], [352, 126], [386, 150], [430, 214]]); g.closePath(); fill('#1f2c4d'); ink(LAMP, 0.95, 1.5); for (const l of [[[312, 62], [304, 110], [322, 160], [312, 214]], [[268, 112], [276, 160], [262, 214]], [[352, 126], [346, 170], [362, 214]]]) { path(l); ink(PALE, 0.55, 1); }
      const up = [...curve(200, 238, 250, 230, 262, 196, 12), ...curve(262, 196, 270, 168, 318, 158, 12), ...curve(318, 158, 270, 134, 296, 104, 12), ...curve(296, 104, 304, 84, 312, 66, 10)]; path(up); ink(GOLD, 0.8, 2); glow(312, 58, 60 + 40 * late, 50 + 30 * late, GOLD, 0.5);
      for (let n = 0; n < 4; n++) { const [x, y] = along(up, lerp(cl(ramp(s, 0, 7) * 0.4 + n * 0.13), 0.8 + n * 0.066, late)); mind(x, y - 6, 5, now + n, { gold: 1 }); }
      tree(74, 218, 1.35, now, 1); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n], x = 34 + a * 82, y = 84 + b * 64, f = ease(late * 1.5 - c * 0.5); flower(lerp(x, x + (c - 0.5) * 20, f), lerp(y, 238 + b * 14, f), lerp(6, 4, f), f > 0.5 ? '150,126,120' : '255,190,170', lerp(1, 0.7, f)); }
      const q = late > 0 ? 1 : ramp(s, 0.3, 4.6), x = lerp(212, 112, q), y = 228; steps([[212, 240], [x, 240]], 1, ORA, 0.8 * (1 - late), 11); for (let n = 0; n < 5; n++) flower(x - 14 + n * 7, y + 12 - (n % 2) * 5, 5 * ramp(q, 0.6, 1), late > 0.5 ? '150,126,120' : '255,190,170');
      mind(x, y, lerp(7.6, 6, late), now, { red: 0.45 * q * (1 - late), a: lerp(1, 0.8, late) }); if (late > 0.1) { for (let n = 0; n < 12; n++) { const u = n / 12; if (u < late) mote(lerp(126, 300, u), lerp(220, 70, u), 1.4, LAMP, 0.75); } grief(x, y, late, now); }
    },
    part({ s, now }) {
      sky(1); hills(150, 0.9); river(152, now, 1); moon(326, 48, 1); const q = ramp(s, 0.3, 6.4);
      shape([[L, 214], [40, 210, 110, 226], [130, 244, 96, 300], [L, 420]]); g.closePath(); fill('#16223f'); ink(LAMP, 0.9, 1.4); tree(30, 226, 1.2, now, 1);
      const bx = lerp(150, 306, q), by = lerp(224, 178, q), k = lerp(1, 0.5, q); boat(bx, by, 40 * k, now); mind(bx, by - 14 * k, 8 * k, now, { gold: 0.6 });
      mind(92, 218, 7.8, now, {}); cord(100, 214, (bx + 100) / 2, by - 34 * k, bx - 8 * k, by - 14 * k, 1, RED, lerp(0.95, 0.35, q), lerp(1.8, 0.7, q)); grief(92, 218, q, now);
    },
    stuck({ s, now }) {
      sky(1); hills(150, 0.9); river(152, now, 1); const q = ramp(s, 0.2, 3), x = lerp(116, 210, ramp(s, 1.8, 6.2)); shape([[L, 182], [10, 180, 46, 190], [62, 214, 30, 300], [L, 420]]); g.closePath(); fill('#16223f'); ink(LAMP, 0.9, 1.4); tree(-14, 192, 1.1, now, 1); boat(x, 216, 62, now);
      // 一条小船，偏偏和他坐在一起
      const on = ramp(s, 0.8, 2.2), fx = lerp(24, x - 20, on), fy = lerp(178, 198, on) - Math.sin(Math.PI * on) * 26; D.flames(fx, fy, 8, 14, 1, now); D.say(fx, fy, 0, 0.9 * q, 50, RED, now, 0.5); mind(fx, fy, 8, now, { red: 1 }); mind(x + lerp(6, 48, on), 198 + Math.sin(now * 8) * 0.8, lerp(8, 6.6, on), now);
    },
    ties({ s, now, p }) {
      const c = p.cut, X = 200, Y = lerp(188, 176, c); field(222, { tufts: 40 }); hut(338, 232, 74, 74, 0.8, now); const drop = c > 0 ? 1 : ramp(s, 1.6, 2.8);
      ox(44, 246, 0.6, 0.5); tree(92, 230, 1.35, now, 1); seg(120, 128, 120, 144, LEAF, 0.95, 1.4); wreath(120, 157, 13); D.sack(290, 238, 1.2); jar(268, 240, 26, 1);
      // 罐子从架子上掉下来，碎了，绳子跟着一扯
      seg(130, 172, 178, 172, PALE, 0.95, 3); seg(136, 172, 136, 238, PALE, 0.8, 2); seg(173, 172, 173, 238, PALE, 0.8, 2); if (drop < 0.98) at(154, lerp(170, 244, drop ** 2), drop * 1.2, () => jar(0, 0, 32, 1)); else for (let n = 0; n < 7; n++) { const [a, b] = RND[n]; at(132 + n * 8 + a * 4, 246 + b * 5, a * 3, () => { path([[-6, 3], [-3, -5], [5, -4], [6, 3]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.1); }); }
      const jolt = drop >= 1 && c <= 0 ? Math.sin(now * 8) * 2 : 0, tie = (x, y, n) => { const f = ease(c * 1.5 - n * 0.12); if (f < 0.98) { path(curve(lerp(X, lerp(X, x, 0.35), f), lerp(Y, 246, f), (X + x) / 2, lerp((Y + y) / 2 + 12, 262, f), x, lerp(y, 246, f))); ink(RED, lerp(0.95, 0.6, f), 1.8); } };
      [[58, 220], [126, 166], [284, 216], [322, 206], [154, lerp(150, 242, drop)]].forEach(([x, y], n) => tie(x, y, n)); glow(X, Y, 90, 70, GOLD, 0.55 * c); mind(X + jolt, Y + (c > 0 ? 0 : 6 * drop), 8.6, now, { gold: c }); if (c <= 0) grief(X, Y + 6, drop, now); for (let n = 0; n < 3; n++) { const t = mod(now * 0.14 + n / 3, 1); ring(X, Y, 14 + t * 60, GOLD, 0.6 * Math.sin(Math.PI * t) * c, 1.1); }
    },
    garland({ s, now, p }) {
      const f = p.free; field(196); gust(now, 0.55 * (1 - f), 20, 180); const k = f > 0 ? 0.34 : 1 - 0.66 * ramp(s, 1.4, 6);
      g.fillStyle = '#1d3660'; g.fillRect(L, 232, R - L, 34); for (let n = 0; n < 40; n++) { const [a, b] = RND[n], x = L + mod(a * 1300 + now * 26, R - L); seg(x, 236 + b * 26, x + 26, 236 + b * 26, LAMP, 0.4, 0.9); } seg(L, 232, R, 232, LAMP, 0.7, 1); seg(L, 266, R, 266, LAMP, 0.5, 1);
      const X = 158, Y = 192, wx = lerp(218, 250, f), wy = lerp(140, 240, f ** 1.3), dr = f > 0.95 ? 14 * Math.sin(now * 0.4) : 0; at(wx + dr, wy, 0, () => { g.scale(1, lerp(1, 0.32, f)); wreath(0, 0, 30, k); });
      // 花瓣一片片吹走；手里的红绳抓得更紧
      for (let n = 0; n < 16; n++) { const t = mod(now * 0.2 + n / 16, 1); if (f < 0.5) { ell(wx + 20 + t * 210, wy - 20 + RND[n][0] * 50 + Math.sin(t * 8 + n) * 10, 4, 2.2, now * 2 + n); fill(`rgba(255,196,160,${(1 - t) * (1 - f)})`); } else flower(L + mod(n * 80 + now * 20, R - L), 242 + RND[n][1] * 16, 4, '255,206,170', f); }
      cord(X, Y, 180, 150, wx - 24, wy + 8, 1, RED, 0.95 * (1 - f * 1.4), 2.2); glow(X, Y, 100, 74, GOLD, 0.55 * f); const sh = (1 - f) * Math.sin(now * 14) * 1.2; mind(X + sh, Y, 8.6, now, { gold: f, red: 0.25 * (1 - f) }); grief(X, Y, 1 - f, now); ring(X, Y, 16, GOLD, 0.75 * f, 1.1);
    },
    family({ s, now }) {
      sky(1); hills(176, 0.9); ground(178); grass(190, 262, 50); hut(76, 212, 116, 112, 1, now); const q = ramp(s, 0.6, 6.2), way = [...curve(140, 232, 230, 244, 250, 212, 18), ...curve(250, 212, 268, 184, 340, 180, 18)], k = lerp(1, 0.34, q);
      path(way); ink(FOOD, 0.35, 5); path(way); ink(FOOD, 0.3, 1); const [x, y] = along(way, q); steps(way, q, LAMP, 0.7, 10); mind(x, y - 8 * k, 6 * k, now, { gold: 0.4 });
      cord(130, 210, (x + 130) / 2, y - 46 * k, x, y - 9 * k, 1, RED, lerp(0.95, 0.4, q), lerp(1.9, 0.8, q)); mind(124, 214, 8.6, now); grief(124, 214, q, now); lamp(148, 240, 1, now, 1);
    },
    feast({ s, now }) {
      field(204, { tufts: 10 }); const q = ramp(s, 1, 6);
      // 灯、鼓、花、满碗的甜食；灯一盏一盏熄掉
      for (const [x, m] of [[2, 0], [398, 1]]) tree(x, 214, 1.4, now, 1, m); const top = curve(20, 104, 200, 158, 380, 104, 40); path(top); ink(LEAF, 0.95, 1.6); for (let n = 1; n < 20; n++) { const [x, y] = along(top, n / 20); flower(x, y + 5, 6, n % 2 ? '255,196,150' : '255,160,150', lerp(1, 0.3, q)); }
      for (let n = 0; n < 7; n++) { const x = 44 + n * 52, o = 0.1 + ((n * 3) % 7) * 0.11, out = ramp(q, o, o + 0.1), y = 210; lamp(x, y, 1.05, now, 1 - out); if (out > 0.5) smoke(x + 9, y - 8, out * 0.8, now, n, 30); }
      g.beginPath(); g.rect(22, 210, 356, 9); fill('#22304f'); ink(PALE, 0.8, 1.1); for (let n = 1; n < 15; n++) seg(22 + n * 24, 210, 22 + n * 24, 219, PALE, 0.4, 0.8);
      const loud = 1 - q; at(92, 242, 0, () => { g.scale(1.25, 0.7); shape([[-24, -14], [0, -24, 24, -14], [24, 12], [0, 22, -24, 12]]); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.4); for (const e of [-1, 1]) { ell(e * 24, -1, 6, 13); fill('#c9b48c'); ink(GOLD, 1, 1.2); } for (let n = -3; n < 3; n++) { path([[n * 7, -18], [n * 7 + 3.5, 17], [n * 7 + 7, -18]]); ink(GOLD, 0.7, 0.9); } }); for (let n = 0; n < 3; n++) { const t = mod(now * 0.7 + n / 3, 1); g.beginPath(); g.arc(116, 241, 12 + t * 22, -0.7, 0.7); ink(ORA, 0.9 * (1 - t) * loud, 1.4); }
      bowl(300, 250, 1.9, lerp(1, 0, q)); mind(200, 240, 8, now, { red: 0.35 * loud, a: lerp(1, 0.75, q) }); glow(200, 230, 170, 80, ORA, 0.35 * loud); grief(200, 238, q, now);
    },
    fruit({ s, now }) {
      field(222); const bend = ramp(s, 0.4, 3.6), snap = ramp(s, 4, 5), tip = [lerp(292, 276, bend), lerp(84, 146, bend)]; tree(70, 236, 1.9, now, 1);
      const hang = (x, y, k) => { for (const [a, b] of [[-22, 4], [-4, 14], [14, 6]]) { const fx = x + a * (1 + k), fy = Math.min(248, y + 16 + b); if (k < 0.5) seg(x + a * 0.5, y, fx, fy - 9, LEAF, 0.9, 1.2); ell(fx, fy, 7.4, 9.4, 0.2); fill(k > 0.9 ? '#7a4a30' : '#d08a3c'); ink('255,214,150', 1, 1.2); at(fx + 4, fy - 12, 0.6, () => { ell(6, 0, 9, 3); fill('#2f5a48'); ink(LEAF, 1, 1); }); } };
      const bough = (pts) => { path(pts); ink(PALE, 1, 6.4); path(pts); ink('58,50,56', 1, 4); for (let n = 3; n < pts.length; n += 3) at(...pts[n], n, () => { ell(8, 0, 9, 3.2); fill('#2f5a48'); ink(LEAF, 1, 1); }); };
      if (snap < 0.02) { bough(curve(96, 116, 200, lerp(64, 78, bend), ...tip, 24)); hang(...tip, 0); } else { bough([[96, 116], [128, 104], [150, 99]]); path([[150, 94], [160, 92], [153, 99], [163, 102], [152, 104]]); ink(ORA, 1, 1.5); at(0, 92 * snap ** 2, 0, () => bough(curve(180, 128, 230, 128, 290, 152, 16))); hang(284, 146 + 90 * snap ** 2, snap); }
      // 伸手去拉的那一位，跟着一起摔下来
      const x = lerp(250, 232, bend), y = lerp(lerp(206, 192, bend), 238, snap ** 2); if (snap < 0.1) cord(x, y, x + 24, y - 26, tip[0] - 2, tip[1] + 6, ramp(s, 0, 0.8), RED, 1, 2.2); mind(x, y, 8, now, { red: 0.8 * (1 - snap * 0.8), a: lerp(1, 0.75, snap) }); grief(x, y - 2, ramp(s, 5, 6), now);
    },
    vine({ s, now }) {
      field(224); const grow = ramp(s, 0, 3), cut = ramp(s, 3.6, 4.4), fall = ramp(s, 4, 6.2), X = 200, Y = 150; tree(346, 232, 1.2, now, 1, 1); tree(40, 232, 1, now, 1);
      // 藤从地里长出来，一圈圈缠上去；从根上一割，全都枯了落下来
      for (let v = 0; v < 5; v++) { const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * 9 + v * 1.25, r = u < 0.35 ? lerp(70 - v * 6, 34, u / 0.35) : 34 - (u - 0.35) * 16 + v * 2, f = ease(fall * 1.5 - (v / 5) * 0.4); const x = X + Math.cos(a) * r * (u < 0.35 ? 0.6 + 0.4 * u : 1) + (v - 2) * 22 * (1 - u) ** 2, y = u < 0.35 ? lerp(238, Y + 26, u / 0.35) : Y + Math.sin(a) * r * 0.72; pts.push([lerp(x, X + (v - 2) * 34 + (u - 0.5) * 60, f), lerp(y, 242 + Math.sin(u * 14 + v) * 4, f * f)]); } const show = part(pts, grow), dry = fall > 0.5; path(show); ink(dry ? '150,96,84' : RED, 0.95, 2.4); for (let i = 5; i < show.length; i += 6) { const [x, y] = show[i]; at(x, y, i + v, () => { shape([[0, 0], [5, -6, 11, 0], [5, 6, 0, 0]]); g.closePath(); fill(dry ? '#4a3a34' : '#7a3a34'); ink(dry ? '150,110,96' : '255,150,120', 1, 0.9); }); } }
      if (cut > 0 && cut < 1) seg(lerp(110, 290, cut) - 60, 226, lerp(110, 290, cut), 222, '255,255,240', 1, 3); glow(X, Y, 110, 90, GOLD, 0.6 * fall); mind(X, Y, lerp(6.4, 10, fall), now, { gold: fall, red: 0.4 * grow * (1 - fall) }); if (fall < 0.3) grief(X, Y + 6, grow, now); for (let n = 0; n < 3; n++) { const t = mod(now * 0.13 + n / 3, 1); ring(X, Y, 16 + t * 80, GOLD, 0.65 * Math.sin(Math.PI * t) * fall, 1.2); }
    },
    dear({ s, now }) {
      sky(1); hills(176, 0.9); ground(178); const q = ramp(s, 0.2, 5.4), x = lerp(70, 190, q); for (const [hx, w] of [[-70, 70], [470, 78], [620, 70], [-230, 80]]) hut(hx, 192, w, w, 0.8, now, hx);
      // 他耕自己的田，一垄一垄翻得直直的
      for (let r = 0; r < 5; r++) { const y = 208 + r * 13, e = r < 2 ? R : x - 14; seg(L, y, e, y, '190,150,110', 0.75, 2.2); seg(L, y + 4, e, y + 4, '60,44,40', 0.9, 2.4); }
      ox(x + 66, 242, 0.9, now * 2.4 * (q < 1 ? 1 : 0) + 0.6); seg(x + 6, 230, x + 60, 210, GOLD, 1, 2.6); path([[x - 6, 210], [x + 8, 232], [x - 4, 244]]); ink(GOLD, 1, 3); path([[x - 4, 244], [x + 8, 240], [x + 4, 248]]); g.closePath(); fill('#5a688e'); ink(LAMP, 1, 1); glow(x - 14, 216, 80, 60, GOLD, 0.5); mind(x - 14, 216, 8.6, now, { gold: 1 });
      const c = ramp(s, 2.6, 6.4); [[60, 186, 0], [98, 182, 1], [146, 182, 2], [196, 182, 3], [262, 182, 4], [330, 186, 5]].forEach(([a, b, n]) => { const k = ramp(c, n * 0.09, 0.5 + n * 0.09), px = lerp(a < 180 ? a - 120 : a + 160, a, k), py = b + 6 - Math.abs(Math.sin(now * 2 + n)) * 3; mind(px, py, 5.4, now + n, { gold: 0.6 * k }); if (n % 2) wreath(px + 17, py - 1, 10); else bowl(px + 14, py + 4, 0.75, 1); });
    },
    up({ s, now }) {
      sky(1); hills(126, 0.9); river(128, now, 2.1); for (const [x, m] of [[20, 0], [120, 1], [250, 0], [352, 1], [-120, 1], [-260, 0], [480, 1], [620, 0]]) tree(x, 132, 0.62, now, 1, m);
      // 别的都顺着水往下漂：叶子、花、一点点光
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 40], x = L + mod(a * 1240 + now * (52 + b * 40), R - L), y = 150 + b * 104; if (Math.abs(y - 202) < 13) continue; if (n % 3 === 0) { mind(x, y, 4.6, now, { a: 0.85 }); seg(x - 10, y, x - 24, y, LAMP, 0.5, 1); } else if (n % 3 === 1) flower(x, y, 6, '255,196,160'); else { ell(x, y, 12, 3.4, 0.1); fill('#3f6a62'); ink(LEAF, 0.9, 0.9); } }
      const x = lerp(322, 150, ramp(s, 0.2, 7)), y = 202; glow(x, y, 100, 56, GOLD, 0.55); for (let n = 0; n < 6; n++) { const w = 12 + n * 10; path(curve(x + n * 9, y - w * 0.62, x - 24 + n * 4, y, x + n * 9, y + w * 0.62, 14)); ink(n ? LAMP : '255,240,206', 0.95 - n * 0.14, 1.7 - n * 0.15); } mind(x, y, 9, now, { gold: 1 });
    },
    back({ s, now }) {
      sky(1); hills(182, 0.9); ground(184); grass(196, 262, 40); const q = ramp(s, 0.2, 5), k = lerp(0.35, 1, q), way = [...curve(420, 190, 350, 188, 320, 206, 16), ...curve(320, 206, 296, 226, 232, 236, 16)];
      path(way); ink(FOOD, 0.35, 8); tree(286, 194, 1, now, 1); tree(500, 196, 1.2, now, 1); hut(88, 216, 118, 114, 1, now); hut(-60, 206, 84, 84, 0.8, now, 1); hut(-200, 206, 80, 80, 0.8, now, 2); const [x, y] = along(way, q); steps(way, q, GOLD, 0.8, 10); glow(x, y - 8, 60 * k, 46 * k, GOLD, 0.4); D.sack(x + 15 * k, y - 1, 0.75 * k); mind(x, y - 8 * k, 8 * k, now, { gold: 1 });
      // 家里人提着灯跑出来
      const r = ramp(s, 2, 5.6); [[150, 238, 0], [176, 228, 1], [194, 248, 2], [128, 250, 3], [166, 254, 4]].forEach(([a, b, n]) => { const e = ramp(r, n * 0.08, 0.6 + n * 0.08), px = lerp(82, a, e), py = lerp(214, b, e) - Math.abs(Math.sin(now * 3 + n)) * 4 * e; dim(cl(e * 4), () => { mind(px, py - 6, n > 2 ? 4.6 : 6.6, now + n, { gold: 0.8 }); if (n < 3) lamp(px + 12, py + 4, 0.55, now, 1); }); });
    },
    next({ s, now }) {
      sky(1); const go = ramp(s, 0.2, 4.6), meet = ramp(s, 2.6, 6.6); { const q = g.createLinearGradient(200, 0, 440, 0); q.addColorStop(0, 'rgba(96,82,60,0.3)'); q.addColorStop(1, 'rgba(110,92,62,0.8)'); g.fillStyle = q; g.fillRect(200, -400, R - 200, 1100); } hills(200, 0.7); ground(202); g.fillStyle = 'rgba(110,92,62,0.35)'; g.fillRect(200, 202, R, 500); hut(40, 216, 72, 72, 0.6, now); hut(-90, 216, 80, 80, 0.6, now, 1);
      glow(200, 120, 34, 210, LAMP, 0.22);
      const x = lerp(96, 258, go), y = 222; steps([[96, 236], [x, 236]], 1, GOLD, 0.8, 11);
      // 生前做过的好事先到了那边：一碗饭、一盏灯、一罐水、一棵种下的树，都来接他
      [[300, 208], [330, 230], [296, 246], [352, 208]].forEach(([a, b], n) => { const k = ramp(meet, n * 0.1, 0.55 + n * 0.1), px = lerp(a + 110, a, k), py = b - Math.abs(Math.sin(now * 2 + n)) * 3; glow(px, py, 40, 32, GOLD, 0.5 * k); mind(px, py, 6.4, now + n, { gold: 1, a: k }); dim(k, () => { if (n === 0) bowl(px + 16, py + 6, 0.8, 1); if (n === 1) lamp(px + 15, py + 9, 0.6, now, 1); if (n === 2) jar(px + 16, py + 10, 20, 1); if (n === 3) tree(px + 26, py + 8, 0.6, now, 1); }); });
      glow(x, y, 80, 60, GOLD, 0.35 + 0.25 * meet); mind(x, y, 8.4, now, { gold: 1 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
