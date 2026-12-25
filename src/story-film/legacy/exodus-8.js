// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 8 章故事版的画面：青蛙、蚊虫、苍蝇三场灾。
// 光的说法照第 1 章开头；法老的心变硬照第 7 章开头写的画法（king：石头围住红光），他求摩西的时候石头松开，灾一停又合上。
// 三场灾三种样子：青蛙 = 绿的，从河里上来盖满地面；蚊虫 = 尘土扬起来变成的细小亮点，人和牲畜身上都是；苍蝇 = 带翅膀的黑虫，成片压过来，到歌珊地的边上就停住。
// 蚊虫与苍蝇的画法在 swarmProps(K)，后面的章要用从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, REED, SAND, STRAW, WOOD } from './exodus-1.js';
import { plagueProps } from './exodus-7.js';

const RND = (() => { const r = seeded(9173); return Array.from({ length: 1200 }, () => r()); })();
const EGY = '226,140,110';

export function swarmProps(K) {
  const { g, at, ell, fill, ink, seg } = K;
  /** 蚊虫：一片细小的亮点，各自乱飞 */
  const gnats = (x, y, rx, ry, n0, now, a = 1, sd = 0) => { if (a <= 0.02) return; g.beginPath(); const pts = []; for (let n = 0; n < n0; n++) { const q = RND[(n + sd) % 1200] * TAU, d = RND[(n * 3 + sd + 7) % 1200], w = now * (1.2 + d * 2) + n, X = x + Math.cos(q) * rx * d + Math.sin(w * 1.7) * 5, Y = y + Math.sin(q) * ry * d + Math.cos(w * 2.3) * 4, f = Math.sin(now * 30 + n) * 0.8; pts.push([X, Y]); g.moveTo(X - 2.4, Y - 1.6 - f); g.lineTo(X, Y); g.lineTo(X + 2.4, Y - 1.6 - f); } ink('236,222,190', 0.75 * a, 0.7); g.fillStyle = `rgba(250,226,176,${a})`; for (const [X, Y] of pts) g.fillRect(X - 0.7, Y - 0.7, 1.4, 1.8); };
  /** 一只苍蝇，(x, y) 是身子中间，头朝 t */
  const fly = (x, y, k, t, now, a = 1) => at(x, y, t, () => { g.scale(k, k); const f = 0.25 * Math.sin(now * 40 + x); for (const e of [-1, 1]) { ell(-3.4, e * 3.4, 5.4, 2, e * (2.6 + f)); fill(`rgba(176,196,226,${0.4 * a})`); ink('206,220,244', 0.85 * a, 0.8 / k); } for (const e of [-1, 1]) for (const u of [-1.4, 0.8, 2.6]) seg(u, 0, u + 0.6, e * 4.2, '150,140,160', 0.9 * a, 0.7 / k); ell(-1.6, 0, 4.4, 2.5); fill(`rgba(16,12,22,${a})`); ink('168,164,190', a, 0.9 / k); ell(3.6, 0, 1.9, 2); fill(`rgba(96,44,48,${a})`); ink('200,150,150', a, 0.7 / k); });
  /** 成群的苍蝇，在 (x, y) 一带飞；clip(X) 为假的不画（歌珊地的边） */
  const flies = (x, y, rx, ry, n0, now, a = 1, sd = 0, k = 0.8, clip) => { if (a <= 0.02) return; for (let n = 0; n < n0; n++) { const q = RND[(n + sd) % 1200], d = RND[(n * 3 + sd + 7) % 1200], w = now * (0.6 + d) + n * 2.4, X = x + (q - 0.5) * 2 * rx + Math.sin(w) * 14, Y = y + (d - 0.5) * 2 * ry + Math.sin(w * 1.9) * 8; if (clip && !clip(X)) continue; fly(X, Y, k * (0.7 + RND[(n + sd + 90) % 1200] * 0.6), Math.atan2(Math.cos(w * 1.9) * 15, Math.cos(w) * 14), now, a * Math.min(1, 0.6 + q)); } };
  return { gnats, fly, flies };
}

export const BEATS = [
  { at: '伸到河流、水渠和池塘上面', set: 'reach', dur: 6.5, p: { on: 1 } },
  { at: '青蛙就上来，盖满了埃及地', set: 'flood', dur: 7.5, p: { up: 1, die: 0 } },
  { at: '宫里的术士', set: 'mages', dur: 6.5, p: { on: 1 } },
  { at: '让青蛙离开我和我的百姓', set: 'plead', dur: 7, p: { soft: 1 } },
  { at: '你要我在什么时候', set: 'when', dur: 6.5, p: { pick: 0 } },
  { at: '就照你的话办', set: 'when', dur: 6.5, p: { pick: 1 } },
  { at: '摩西就为了青蛙的事', set: 'cry', dur: 6.5, p: { on: 1 } },
  { at: '田里的青蛙都死了', set: 'flood', dur: 7, p: { up: 1, die: 1 } },
  { at: '一堆一堆地堆起来', set: 'heaps', dur: 7, p: { on: 1 } },
  { at: '法老见灾难松了', set: 'heart', dur: 6.5, p: { hard: 1 }, bg: 'heaps' },
  { at: '伸出你的手杖', set: 'dust', dur: 6, p: { on: 1 } },
  { at: '人和牲畜身上就有了蚊虫', set: 'gnats', dur: 7.5, p: { on: 1 } },
  { at: '想变出蚊虫来，却做不到', set: 'fail', dur: 7, p: { on: 1 } },
  { at: '这是上帝的手指', set: 'finger', dur: 6.5, p: { on: 1 } },
  { at: '可是法老的心硬着', set: 'heart', dur: 6.5, p: { hard: 1 }, bg: 'gnats' },
  { at: '趁法老出来到水边', set: 'morning', dur: 7, p: { on: 1 } },
  { at: '成群的苍蝇就要来', set: 'threat', dur: 7, p: { on: 1 } },
  { at: '歌珊地分别出来', set: 'goshen', dur: 7.5, p: { on: 1 } },
  { at: '密密麻麻的苍蝇进了', set: 'inside', dur: 7, p: { on: 1 } },
  { at: '就在这地向你们的上帝献祭', set: 'here', dur: 7, p: { on: 1 } },
  { at: '他们不会拿石头打死我们吗', set: 'stones', dur: 7, p: { on: 1 } },
  { at: '我们要走三天的路', set: 'three', dur: 7.5, p: { on: 1 } },
  { at: '只是不可走得太远', set: 'limit', dur: 7, p: { on: 1 } },
  { at: '只是法老不可再骗人', set: 'warn', dur: 6.5, p: { on: 1 } },
  { at: '一只也没有留下', set: 'clear', dur: 7, p: { on: 1 } },
  { at: '没有放百姓走', set: 'shut', dur: 7.5, p: { on: 1 } },
];
const START = {
  reach: { on: 0 }, flood: { up: 0, die: 0 }, mages: { on: 0 }, plead: { soft: 0 }, when: { pick: 0 }, cry: { on: 0 }, heaps: { on: 0 }, heart: { hard: 0.3 }, dust: { on: 0 }, gnats: { on: 0 }, fail: { on: 0 }, finger: { on: 0 }, morning: { on: 0 }, threat: { on: 0 }, goshen: { on: 0 }, inside: { on: 0 },
  here: { on: 0 }, stones: { on: 0 }, three: { on: 0 }, limit: { on: 0 }, warn: { on: 0 }, clear: { on: 0 }, shut: { on: 0 },
};
// 青蛙在地上的位置：彼此隔开，近大远小
const SPOTS = (() => { const r = seeded(523), out = []; for (let n = 0; n < 9000 && out.length < 210; n++) { const u = r() ** 0.85, x = L + r() * (R - L), y = 158 + u * 104, k = 0.42 + u * 0.62; if (out.every((o) => Math.hypot((o.x - x) / 1.7, (o.y - y) * 1.5) > 17 * k)) out.push({ x, y, k, u, d: r() < 0.5 ? 1 : -1, t: r() }); } return out.sort((a, b) => a.y - b.y); })();

const sets = (K) => {
  const { g, ell, fill, ink, light, moon, palm, path, seg, sky } = K;
  const P = plagueProps(K), { gnats, fly, flies } = swarmProps(K);
  const { box, boss, curve, day, desert, disc, donkey, earth, fade, far, foe, folk, frog, glow, hall, heart, holy, hopper, house, king, longTent, moses, nile, one, ox, pot, prints, pylon, quad, reeds, rod, say, seated, shape, sheep, stink, swing, throne } = P;
  const near = (x, half) => Math.abs(x - 200) < half + 40;
  const land = (now, k = 0.4) => { day(k); far(112, 0.7); earth(118, '#2f3a34', SAND, 0.5); nile(122, 144, now); pylon(54, 154, 0.5); for (const [x, y] of [[-210, 158], [-130, 156], [118, 154], [180, 158], [246, 154], [306, 158], [470, 156], [560, 158]]) house(x, y, 42, 30, 0.8); palm(376, 156, 46, 0.85); palm(-60, 156, 46, 0.8); palm(660, 158, 46, 0.8); };
  /** 石头垒的祭坛，底边中间在 (x, y)；f 火有多大 */
  const altar = (x, y, k, f, now) => { for (const [dx, dy, w] of [[-18, 0, 17], [0, 1, 18], [18, 0, 16], [-10, -10, 18], [9, -10, 19], [-16, -20, 14], [1, -20, 19], [17, -20, 13]]) { ell(x + dx * k, y + (dy - 5) * k, w * 0.58 * k, 6 * k); fill('#4a4a62'); ink(PALE, 0.95, 1.2); } if (f > 0) { glow(x, y - 40 * k, 70 * k, 0.55 * f, FIRE); for (let n = 0; n < 5; n++) P.tongue(x + (n - 2) * 6 * k, y - 24 * k, (30 - Math.abs(n - 2) * 7) * k * f, 7 * k, now * 3 + n * 2, f); } };
  /** 一堆死青蛙 */
  const heap = (x, y, k, u, sd) => { let m = 0; const all = 20 * u; [6, 5, 4, 3, 2].forEach((c, r) => { for (let n = 0; n < c; n++, m++) if (m < all) frog(x + ((n - (c - 1) / 2) * 17 + (RND[sd + m] - 0.5) * 7) * k, y - r * 9.5 * k, 0.8 * k, RND[sd + m + 30] < 0.5 ? 1 : -1, 0, 1); }); };
  const heapYard = (now, u, half) => { land(now, 0.45); for (const [x, y, k, sd] of [[-250, 206, 1, 700], [-120, 220, 1.1, 640], [476, 212, 1.05, 760], [610, 224, 1.1, 820], [90, 196, 0.85, 400], [306, 200, 0.9, 460], [40, 254, 1.2, 520], [200, 238, 1.25, 580], [362, 256, 1.15, 640]]) if (near(x, half)) { heap(x, y, k, u, sd); stink(x, y - 44 * k * u, now, u, 4); } };
  /** 往上的呼求：一朵朵小火苗升上去 */
  const plea = (x, y, now, a) => { for (let m = 0; m < 9; m++) { const q = (now * 0.2 + m / 9) % 1, X = x + (RND[m + 900] - 0.5) * 30 * (0.3 + q) + Math.sin(now * 1.4 + m) * 3; P.tongue(X, y - q * 124, 11 + RND[m + 920] * 5, 4.6, now * 4 + m, cl(a) * Math.sin(Math.PI * q)); } };

  return {
    reach({ s, now }) {
      // 亚伦把拿着杖的手伸到河上，水面冒出一个个青蛙的头
      const a = ramp(s, 0.4, 2.2), k = ramp(s, 2, 6); day(0.35); far(120, 0.7); earth(128, '#33293a', SAND, 0.55); palm(352, 140, 50, 0.85); palm(-120, 142, 50, 0.8); palm(500, 142, 50, 0.8); holy(44, 146, 0.8, now); nile(166, 330, now); reeds(-420, -60, 176, 40, 26, now, null, 0); reeds(420, 820, 176, 40, 30, now, null, 60);
      moses(128, 152, 1.7); swing(180, 152, lerp(-1.3, 0.12, a), 54); one(180, 154, AARON, 7.4, 1, now);
      for (let n = 0; n < 22; n++) { const x = -160 + ((n * 0.618) % 1) * 700, y = 192 + (n % 5) * 15 + RND[n] * 6, u = ramp(k, RND[n + 30] * 0.7, RND[n + 30] * 0.7 + 0.3); if (u <= 0) continue; for (let m = 0; m < 2; m++) { ell(x + 3, y + 1, (12 + m * 9) * u, (2.6 + m * 2) * u); ink(LAMP, 0.7 - m * 0.3, 1); } g.save(); g.beginPath(); g.rect(x - 40, y - 60, 80, 60.5); g.clip(); frog(x, y + 13 - 8 * u, 1.15, n % 2 ? 1 : -1); g.restore(); }
    },
    flood({ s, now, B, half }) {
      // 青蛙从河里一波一波上来，盖满房前屋后的地；后来一片一片翻过去，不动了
      land(now, 0.4); for (const [x, y] of [[150, 176], [262, 180], [330, 192], [70, 196], [206, 212]]) foe(x, y, 1, 4); for (const o of SPOTS) { if (!near(o.x, half)) continue; const u = B.p.die ? 1 : cl((s - 0.2 - o.u * 3.4 - o.t * 1.4) / 1.2), dead = B.p.die && s > 0.6 + (Math.abs(o.x - 60) / 600 + o.t * 0.5) * 5; if (u <= 0) continue; if (u < 1) frog(o.x, lerp(o.y - 26 * o.k, o.y, u), o.k, o.d, Math.sin(Math.PI * u), 0, Math.min(1, u * 4)); else if (dead) frog(o.x, o.y, o.k, o.d, 0, 1); else hopper(o.x, o.y, o.k, o.d, now, Math.floor(o.t * 800)); }
    },
    mages({ s, now }) {
      // 术士围着宫里的水池挥杖，池里又跳出更多青蛙，跳得他们满身都是
      const k = ramp(s, 1, 6); hall(now, { base: 180, top: 16, w: 26, lit: 0.9 }); ell(200, 222, 96, 22); fill('#3a3e54'); ink(PALE, 1, 1.8); ell(200, 221, 84, 17); fill('#28508a'); ink(LAMP, 1, 1.3); for (let n = 0; n < 4; n++) { const u = (now * 0.25 + n / 4) % 1; ell(200, 221, 16 + u * 62, 4 + u * 12); ink(LAMP, 0.6 * (1 - u), 1); }
      for (const [x, y, e] of [[84, 196, 1], [128, 184, 1], [272, 184, -1], [316, 196, -1]]) { const a = 0.35 + Math.sin(now * 2 + x) * 0.18; swing(x, y, e > 0 ? a : Math.PI - a, 44, EGY); foe(x, y, 1, 6); }
      for (let n = 0; n < 30; n++) { const u = cl((k - 0.027 * n) / 0.16), a = (n / 30) * TAU * 2.6, tx = 200 + Math.cos(a) * (112 + (n % 4) * 26), ty = 226 + Math.sin(a) * (22 + (n % 3) * 8), e = tx > 200 ? 1 : -1; if (u <= 0) continue; if (u < 1) frog(lerp(200, tx, u), lerp(220, ty, u) - Math.sin(Math.PI * u) * 34, 0.95, e, 1); else hopper(tx, ty, 0.95, e, now, n + 40); } for (const [x, y, n] of [[84, 192, 0], [272, 180, 1], [128, 180, 2], [316, 192, 3]]) { const u = ramp(s, 3 + n * 0.5, 3.8 + n * 0.5); if (u > 0) frog(x, y - 3, 0.8, n % 2 ? 1 : -1, Math.sin(Math.PI * u), 0, Math.min(1, u * 3)); }
    },
    plead({ s, now, half }) {
      // 满殿的青蛙里，法老心外面的石头松开，露出红光，朝摩西和亚伦说话
      hall(now, { lit: 0.9 }); seated(300, 206, 1.25, 1.5, lerp(1, 0.36, ramp(s, 1.8, 5)), now, 1); const k = ramp(s, 0, 2.8); one(lerp(-60, 76, k), 232, AARON, 7.2, 1, now); moses(lerp(-20, 122, k), 226, 1.8); say(206, 192, 2.75, now, EGY, ramp(s, 2.6, 3.8), 44, 14, 0.4); for (let n = 0; n < 26; n++) { const x = -260 + n * 36 + RND[n] * 12, y = 212 + ((n * 0.618) % 1) * 52; if (near(x, half) && !(x > 40 && x < 250 && y < 246) && !(x > 350 && y < 246)) hopper(x, y, 0.95, n % 2 ? 1 : -1, now, n + 200); } for (const [x, y, d, n] of [[262, 206, 1, 1], [316, 206, -1, 2], [252, 172, 1, 3], [330, 170, -1, 4]]) hopper(x, y, 0.8, d, now, n + 300);
    },
    when({ s, now, p, B }) {
      // 天上排开今天的太阳、今夜的月亮、明天的太阳：摩西让法老挑；法老挑了明天，今天和今夜就往西沉下去
      const q = p.pick, X = [112 - 90 * q, 200 - 90 * q, 288 - 80 * q], Y = [104 + 30 * q, 62 + 40 * q, 76 - 12 * q], look = Math.floor((s / 1.1) % 3), h = (n) => (B.p.pick ? lerp(0.35, n === 2 ? 1 : 0.18, q) : s >= 6.4 ? 0.6 : n === look ? 1 : 0.35); sky(0.8); K.dawn(0.28); far(160, 0.7); earth(168, '#2c2538', SAND, 0.6); pylon(-24, 182, 0.76); king(84, 200, 1.6, 0.4, now, 1); moses(292, 206, 1.9); one(338, 212, AARON, 7, 1, now); palm(420, 184, 52, 0.8); palm(-90, 184, 50, 0.8);
      fade(h(0), () => disc(X[0], Y[0])); fade(h(1), () => moon(X[1], Y[1], 1, 0)); fade(h(2), () => disc(X[2], Y[2])); glow(X[2], Y[2], 20 + 110 * q, 0.9 * q, GOLD); light(X[2], Y[2], 12 + 9 * q, GOLD, q); if (B.p.pick) say(106, 188, -0.62, now, EGY, 1 - ramp(s, 3, 4.4), 74, 18, 0.35); else say(272, 194, Math.PI + 0.1, now, GOLD, 1, 70, 16, 0.4);
      for (let n = 0; n < 11; n++) hopper(20 + n * 37, 244 + (n % 3) * 7, 0.95, n % 2 ? 1 : -1, now, n + 260, 1 - 0.75 * (B.p.pick ? ramp(s, 1.6 + n * 0.2, 4.6 + n * 0.2) : 0));
    },
    cry({ s, now, half }) {
      // 摩西走出宫来，站在青蛙中间向上呼求；高处那团光亮起来
      const k = ramp(s, 0, 2.6), w = ramp(s, 2.8, 5.6); sky(1); far(150, 0.8); earth(162, '#231f33'); pylon(24, 178, 0.72); palm(-120, 178, 50, 0.8); palm(400, 180, 54, 0.8); palm(520, 180, 50, 0.8); glow(250, 24, 200, 0.75 * w, FIRE); glow(250, 24, 70, 0.7 * w, CORE); prints((t) => [lerp(24, 236, t), lerp(186, 226, t)], k, GOLD, 1.2, 0.07); for (const o of SPOTS) if (o.y > 200 && near(o.x, half) && Math.hypot((o.x - 214) / 1.6, o.y - 216) > 30) hopper(o.x, o.y, o.k * 0.95, o.d, now, Math.floor(o.t * 800)); moses(lerp(24, 236, k), lerp(176, 212, k), 1.95); one(lerp(0, 190, k), lerp(180, 220, k), AARON, 7.2, 1, now); plea(238, 192, now, ramp(s, 2.2, 3));
    },
    heaps({ s, now, half }) {
      // 人们用筐把死青蛙倒成一堆一堆，臭气升起来
      heapYard(now, ramp(s, 0.2, 5.6), half); for (const [x, y, e] of [[146, 194, -1], [252, 198, 1], [112, 246, -1], [270, 230, -1], [-60, 216, -1], [420, 210, 1]]) { const u = s < 7 ? (now * 0.45 + RND[Math.abs(x)]) % 1 : 0.4, X = x + e * 16 * Math.sin(Math.PI * u); P.basket(X + e * 17, y + 12, 1.05, '#55584f'); frog(X + e * 17, y + 1, 0.55, e, 0, 1); foe(X, y, 1, 5.4); }
    },
    heart({ s, now, p, B, half }) {
      if (B.bg === 'heaps') heart(s, now, p.hard, 2, { talk: 1, back: () => { heapYard(now, 1, half); g.fillStyle = 'rgba(10,10,24,0.55)'; g.fillRect(L - 300, -400, R - L + 600, 1100); } });
      else { hall(now, { lit: 0.7 }); gnats(200, 140, 420, 120, 210, now, 0.8, 30); king(250, 172, 2.5, p.hard, now, 2); for (const [x, y] of [[52, 214], [92, 230], [40, 244]]) { foe(x, y, 1, 6); say(x + 12, y - 8, -0.26, now, EGY, 1, 54, 12, 0.36); } gnats(70, 220, 60, 40, 40, now, 0.9, 400); }
    },
    dust({ s, now }) {
      // 干裂的地，风吹着浮土；亚伦把杖举起来
      const a = ramp(s, 0.6, 3.6); day(0.6); far(140, 0.7); earth(150, '#5a4536', SAND, 0.8); pylon(-60, 164, 0.6); palm(372, 160, 50, 0.8); palm(520, 162, 50, 0.8); for (let n = 0; n < 60; n++) { const x = L + n * 21 + RND[n] * 14, y = 170 + RND[n + 60] * 90, w = 5 + (y - 160) * 0.14; path([[x, y], [x + w, y + 2], [x + w * 1.5, y - 1.6], [x + w * 2.4, y + 1.4]]); ink('54,38,30', 0.85, 1.2); } for (let n = 0; n < 46; n++) { const t = (now * 0.12 + RND[n + 120]) % 1; ell(L + t * (R - L), 178 + RND[n + 170] * 80, 16 + RND[n] * 16, 2.6); fill(`rgba(${SAND},${0.2 * Math.sin(Math.PI * t)})`); }
      holy(74, 196, 1.15, now); moses(142, 204, 1.9); const x = lerp(290, 226, a); swing(x, 202, lerp(0.4, -1.9, a), 62); one(x, 204, AARON, 9, 1, now);
    },
    gnats({ s, now }) {
      // 杖打在地上，尘土扬起来，越飞越高，变成一片蚊虫，落到人和牛、驴身上
      const a = ramp(s, 0, 0.5), k = ramp(s, 0.5, 5.4); day(0.5); far(140, 0.7); earth(150, '#5a4536', SAND, 0.8); house(-160, 164, 46, 32, 0.7); house(-90, 162, 42, 30, 0.7); house(470, 164, 46, 32, 0.7); palm(400, 162, 50, 0.8); moses(30, 200, 1.6); swing(74, 204, lerp(-1.6, 0.62, a), 58); one(74, 206, AARON, 8.4, 1, now);
      for (let n = 0; n < 70; n++) { const t = cl(k * 1.5 - RND[n] * 0.5), r = (6 + 18 * t) * cl(t * 5); if (r > 0.5) { ell(124 + (RND[n + 80] - 0.18) * 330 * t, 236 - t * (20 + RND[n + 160] * 120), r * 1.5, r * 0.7); fill(`rgba(${SAND},${0.2 * (1 - t * 0.75)})`); } }
      ox(236, 236, 0.84, 0); donkey(338, 232, 0.76, 0, 0, -1); for (const [x, y] of [[182, 204], [292, 200], [378, 206], [164, 244], [282, 252]]) foe(x, y, 1, 6); gnats(150, 215, 60 * k, 40 * k, 60, now, k, 0); gnats(236, 206, 74, 42, 110, now, ramp(k, 0.35, 0.75), 100); gnats(334, 206, 74, 42, 110, now, ramp(k, 0.5, 0.95), 260); gnats(200, 110, 420, 80, 190, now, ramp(k, 0.4, 1) * 0.8, 500);
    },
    fail({ s, now }) {
      // 术士一次一次把杖打在地上，扬起来的只是土，又落回去；身上反倒全是别处来的蚊虫
      day(0.35); far(140, 0.7); earth(150, '#5a4536', SAND, 0.8); pylon(330, 170, 0.76); palm(-110, 164, 50, 0.8); palm(500, 166, 50, 0.8); [[42, 206], [142, 222], [242, 208]].forEach(([x, y], n) => { const h = s < 7 ? Math.max(0, Math.sin(s * 3.1 - n * 0.9)) : 1, up = s < 7 ? cl(Math.sin(s * 3.1 - n * 0.9 - 0.5)) : 0.6; swing(x, y, lerp(-1.3, 0.72, h), 48, EGY); foe(x, y, 1, 7.4); for (let m = 0; m < 9; m++) { const q = (m / 8 - 0.5) * 2; ell(x + 42 + q * 26 * (0.5 + up), y + 38 - (1 - q * q) * 15 * up, 8, 4); fill(`rgba(${SAND},${0.34 * (0.3 + up)})`); } shape([[x + 20, y + 42], [x + 34, y + 31, x + 44, y + 32], [x + 56, y + 33, x + 68, y + 42]]); g.closePath(); fill('#7a6048'); ink(SAND, 0.9, 1.1); });
      const g0 = ramp(s, 1.6, 5); for (const [x, y, sd] of [[42, 200, 0], [142, 216, 90], [242, 202, 180]]) gnats(lerp(x + 260, x, g0), lerp(y - 90, y, g0), 40, 30, 26, now, g0, sd);
    },
    finger({ s, now }) {
      // 术士放下手里的杖，退到一边对法老说话；满天的蚊虫都被上面来的光照亮
      const k = ramp(s, 0.6, 4.4); sky(0.9); far(150, 0.8); earth(162, '#4a3a34', SAND, 0.7); pylon(-64, 176, 0.7); palm(480, 176, 50, 0.8); glow(206, -10, 260, 0.95 * k, FIRE); glow(206, -10, 110, 0.8 * k, CORE); gnats(206, 120, 150, 130, 280, now, 0.3 + 0.7 * k, 0); king(330, 190, 1.7, 0.6, now, 2);
      [[92, 206], [132, 226], [66, 238]].forEach(([x, y], n) => { const d = ramp(s, 0.4 + n * 0.4, 1.6 + n * 0.4); rod(lerp(x + 12, x + 26, d), lerp(y - 14, y + 16, d), lerp(-1.35, 0.06, d), 42, EGY); foe(x - 22 * d, y, 1, 6.8); say(x - 22 * d + 12, y - 4, -0.08, now, EGY, ramp(s, 3, 4), 60, 12, 0.3); });
    },
    morning({ s, now }) {
      // 天刚亮，太阳从水面上露出来；法老下到河边，摩西已经等在那里
      const k = ramp(s, 0, 5); sky(1 - 0.8 * k); K.dawn(0.25 + 0.55 * k); far(136, 0.7); fade(0.5 + 0.5 * k, () => disc(300, lerp(158, 112, k))); nile(142, 214, now); for (let n = 0; n < 7; n++) { const w = 26 - n * 2.4 + Math.sin(now + n) * 3; seg(300 - w, 150 + n * 8, 300 + w, 150 + n * 8, GOLD, 0.75 * k, 1.5); } P.reedBoat(340, 186, 0.8, now); reeds(-420, -40, 160, 40, 26, now, null, 0); reeds(400, 820, 160, 40, 30, now, null, 60);
      earth(214, '#33293a', SAND, 0.7); for (let n = 3; n >= 0; n--) quad([[L, 200 - n * 13], [52 - n * 19, 200 - n * 13], [66 - n * 19, 214 - n * 13], [L, 214 - n * 13]], n % 2 ? '#3d3a56' : '#33304c', GOLD, 0.8, 1.2); const at0 = (u) => [lerp(-60, 104, u), lerp(140, 226, ramp(u, 0, 0.8))]; for (let n = 0; n < 4; n++) { const [x, y] = at0(cl(k - 0.18 - n * 0.08)); foe(x - 24, y + (n % 2) * 8, 1, 4); } king(...at0(k), 1.6, 1, now, 2); moses(238, 226, 2.1); if (s > 4) say(226, 216, Math.PI + 0.06, now, GOLD, ramp(s, 4.4, 5.4), 62, 16, 0.4);
    },
    threat({ s, now }) {
      // 一大片黑压压的苍蝇从天边过来，压到城上；窗里的灯一盏盏暗了
      const k = ramp(s, 0.4, 5.8), X = lerp(660, 230, k); day(0.5); far(150, 0.7); earth(160, '#3a2f3a', SAND, 0.6); pylon(70, 186, 0.86); for (const [x, y] of [[-160, 184], [-90, 188], [150, 184], [206, 190], [264, 184], [322, 190], [470, 186], [560, 190]]) house(x, y, 46, 34, 1 - 0.8 * cl((x - X + 230) / 120)); for (let n = 0; n < 26; n++) foe(-140 + n * 26, 208 + RND[n] * 40, 1, 3.8); for (let n = 0; n < 40; n++) { const r = 34 + RND[n + 140] * 34; ell(X + (RND[n + 40] - 0.35) * 420, 60 + RND[n + 90] * 110, r * 1.5, r * 0.7); fill('rgba(12,9,20,0.3)'); } flies(X + 60, 116, 250, 74, 190, now, 1, 0, 0.95); flies(X + 20, 216, 200, 36, 50, now, k, 300, 0.9);
    },
    goshen({ s, now }) {
      // 左边埃及全是苍蝇，右边歌珊绿草、羊、亮着灯的房子，一只也没有；中间一道光，虫飞到那里就折回去
      const k = ramp(s, 0.6, 4.4), E = 196; day(0.45); far(136, 0.8); earth(146, '#33293a', SAND, 0.55); g.fillStyle = '#2c5244'; shape([[E - 6, 146], [E + 22, 200, E - 14, 300], [E - 14, 700], [R + 300, 700], [R + 300, 146]]); g.closePath(); g.fill(); for (let n = 0; n < 12; n++) { g.beginPath(); for (let x = E + 12; x <= R; x += 14) g.lineTo(x, 150 + n * n + Math.sin(x * 0.03 + n) * 1.5); ink(REED, 0.4, 0.8); }
      pylon(42, 168, 0.62); for (const [x, y] of [[-200, 170], [-120, 172], [112, 168], [-44, 176]]) house(x, y, 44, 32, 0.3); for (const [x, y] of [[226, 172], [284, 168], [342, 174], [430, 170], [510, 174], [600, 170]]) house(x, y, 44, 32, 1); palm(326, 166, 42, 0.95); palm(400, 170, 46, 0.95); for (let n = 0; n < 15; n++) foe(10 + (n % 8) * 22, 194 + Math.floor(n / 8) * 30 + RND[n] * 18, 1, 4); for (let n = 0; n < 34; n++) folk(218 + RND[n + 50] * 330, 188 + RND[n + 90] * 30, 1, 3.4); for (const [x, y, d] of [[238, 236, 1], [272, 252, -1], [314, 238, 1], [352, 254, -1], [384, 236, 1], [440, 246, 1], [500, 240, -1]]) sheep(x, y, 0.72, now, x, d);
      flies(lerp(330, 60, k) - 190, 160, 200, 100, 190, now, 1, 0, 0.95, (X) => X < E - 8); { const q = g.createLinearGradient(E - 26, 0, E + 40, 0); q.addColorStop(0, `rgba(${GOLD},0)`); q.addColorStop(0.42, `rgba(${CORE},${0.5 * k})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(E - 26, 146, 66, 400); }
    },
    inside({ s, now }) {
      // 宫里：苍蝇从柱子中间涌进来，落在宝座、饭食和人身上
      const k = ramp(s, 0.2, 5); hall(now, { lit: 1 - 0.4 * k }); seated(200, 206, 1.2, 1.1, 1, now, 2); for (let n = 0; n < 10; n++) foe(n < 5 ? -46 + n * 30 : 306 + (n - 5) * 30, 212 + (n % 2) * 6, 1, 5.2); for (const X of [66, 334]) { quad([[X - 13, 238], [X + 13, 238], [X + 20, 256], [X - 20, 256]], '#4a3426', GOLD, 1, 1.3); ell(X, 235, 44, 7); fill('#6a4a30'); ink(GOLD, 1, 1.4); for (const u of [-24, -4, 16]) { ell(X + u, 227, 9, 5.4); fill('#a87a4a'); ink(STRAW, 1, 1.1); } pot(X + 33, 232, 18); }
      flies(lerp(-330, 100, k), 130, 200, 90, 100, now, 1, 0, 1); flies(lerp(730, 300, k), 130, 200, 90, 100, now, 1, 400, 1); const c = ramp(s, 2.6, 5.4); for (let n = 0; n < 46; n++) { const [x, y] = n < 16 ? [200 + (RND[n] - 0.5) * 70, 148 + (RND[n + 50] - 0.5) * 60] : [(n % 2 ? 66 : 334) + (RND[n] - 0.5) * 74, 221 + RND[n + 50] * 10]; if (c > n / 46) fly(x, y, 0.8, RND[n + 100] * 6 + Math.sin(now + n) * 0.3, now); }
    },
    here({ s, now }) {
      // 法老（石头又松了）指着宫门旁边的一块地：就在这里垒祭坛；四面都还是埃及的房子
      const k = ramp(s, 1.4, 5); day(0.35); far(140, 0.7); earth(150, '#33293a', SAND, 0.6); pylon(64, 178, 0.82); for (const [x, y] of [[-170, 172], [-90, 174], [172, 166], [230, 170], [290, 166], [350, 170], [440, 172], [520, 170]]) house(x, y, 46, 34, 0.7); for (let n = 0; n < 12; n++) foe(-10 + n * 36, 184 + (n % 3) * 5, 1, 3.4); king(90, 200, 1.6, 0.4, now, 2); ell(214, 228, 62 * k, 17 * k); fill('rgba(226,104,80,0.2)'); fade(k, () => altar(214, 240, 1.4, 0, now)); say(112, 198, 0.34, now, EGY, ramp(s, 0.6, 1.6), 50, 16, 0.4); moses(302, 212, 1.8); one(344, 220, AARON, 7.2, 1, now); flies(200, 110, 420, 70, 90, now, 1, 0, 0.9);
    },
    stones({ s, now }) {
      // 要是就在埃及人眼前献祭：红的人从四面围过来，手里举着石头，当中的人越挤越紧
      const k = ramp(s, 0.4, 5.4); day(0.25); far(140, 0.7); earth(150, '#33293a', SAND, 0.6); pylon(-70, 172, 0.7); for (const [x, y] of [[60, 164], [330, 166], [430, 170], [520, 168]]) house(x, y, 46, 34, 0.7); altar(200, 214, 1.05, 1, now); sheep(252, 224, 1.1, now, 0, -1); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU, d = lerp(1.35, 0.95, k); if (Math.sin(a) >= -0.5) folk(200 + Math.cos(a) * 62 * d, 222 + Math.sin(a) * 18 * d, 1, 4.4); } moses(164, 218, 1.6);
      for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU + 0.1, d = lerp(2.5, 1, k) * (1 + (n % 2) * 0.24), x = 200 + Math.cos(a) * 138 * d, y = 212 + Math.sin(a) * 42 * d; if (y > 284 || y < 158) continue; foe(x, y, 1, 5); const sx = x + (x < 200 ? 6 : -6), sy = y - 11 - 4 * Math.sin(now * 3 + n); path([[sx - 5, sy + 2], [sx - 4, sy - 4], [sx + 1, sy - 6], [sx + 6, sy - 2], [sx + 4, sy + 4], [sx - 2, sy + 5]]); g.closePath(); fill('#7a7488'); ink(LAMP, 1, 1.1); }
    },
    three({ s, now }) {
      // 从埃及往旷野走：一天一处营地，走了三天，才在远处垒起祭坛；天上留着三天的太阳
      const T = cl(s / 6.4), Q = curve([20, 236], [150, 262], [250, 150], [352, 196]); sky(1); desert(150, { n: 30 }); pylon(-46, 196, 0.86); for (let n = 1; n <= 3; n++) { const t = n / 3.4, [x, y] = Q(t), a = ramp(T * 1.05, t - 0.05, t + 0.05), z = 1 - n * 0.1; fade(a, () => { glow(62 + n * 69, [0, 70, 50, 66][n], 50, 0.5, GOLD); light(62 + n * 69, [0, 70, 50, 66][n], 10, GOLD, 1); longTent(x - 14, y - 8, 0.5 * z, 0.8); longTent(x + 18, y - 14, 0.46 * z, 0.8); }); }
      prints(Q, T, GOLD, 1.3, 0.028); for (let n = 0; n < 46; n++) { const [x, y] = Q(cl(T - 0.04 - (n / 46) * 0.24)); folk(x + (RND[n + 7] - 0.5) * 12, y + (RND[n] - 0.5) * 20, 1, 3); } const [mx, my] = Q(T); moses(mx - 8, my - 2, 1.5); altar(380, 200, 0.9, ramp(s, 5.4, 6.8), now);
    },
    limit({ s, now }) {
      // 法老放他们出门，可是没走多远，前面就站了一排拿棍的红光，不让再过去；真正的旷野还在后面
      const k = ramp(s, 0.4, 4.4), b = ramp(s, 2.6, 4.6); sky(0.7); K.dawn(0.3); desert(150, { n: 26 }); pylon(28, 182, 0.8); king(62, 200, 1.45, 0.4, now, 2); for (let n = 0; n < 48; n++) { const t = cl(k * 1.35 - RND[n] * 0.35); folk(lerp(40, 122 + RND[n + 60] * 88, t), lerp(190, 200 + RND[n + 120] * 50, t), Math.min(1, t * 6), 3.4); } moses(lerp(60, 218, k), 218, 1.7); for (let n = 0; n < 5; n++) boss(266 - n * 3, lerp(300, 184 + n * 17, b), 1.35, now, -1, 0.12, b); say(80, 190, -0.1, now, EGY, ramp(s, 1, 2), 90, 16, 0.3); altar(384, 184, 0.55, 0, now); flies(120, 100, 330, 56, 70, now, 1, 0, 0.85);
    },
    warn({ s, now }) {
      // 大殿里，松开的石头散在法老脚边；摩西说完那句话，转身往外走
      const k = ramp(s, 3.4, 6.2); hall(now, { lit: 0.7 }); seated(306, 206, 1.25, 1.3, 0.3, now, 2); for (const [x, y, w, h] of [[236, 236, 26, 18], [268, 248, 20, 14], [340, 244, 28, 20], [370, 234, 18, 13]]) quad([[x - w / 2, y], [x - w * 0.4, y - h * 0.7], [x - w * 0.05, y - h], [x + w * 0.4, y - h * 0.75], [x + w / 2, y]], '#5a5668', '206,200,214', 0.95, 1.2); flies(230, 130, 330, 90, 110, now, 1, 0, 0.95); moses(lerp(168, 56, k), 224, 2); one(lerp(120, 14, k), 234, AARON, 7.6, 1, now); prints((t) => [lerp(168, 56, t), 246], k, GOLD, 1.2, 0.14); say(188, 210, -0.42, now, GOLD, 1 - ramp(s, 3, 3.8), 74, 18, 0.4);
    },
    clear({ s, now }) {
      // 摩西在田里祈求；满天的苍蝇像一阵风往外退走，天干净了
      const k = ramp(s, 1.4, 5.6); day(0.3 + 0.4 * k); far(150, 0.7); earth(160, '#2f3a34', SAND, 0.6); pylon(40, 176, 0.72); for (const [x, y] of [[-160, 172], [-80, 176], [116, 170], [330, 172], [470, 174], [560, 172]]) house(x, y, 46, 34, 0.3 + 0.7 * k); palm(280, 174, 50, 0.85); glow(200, 10, 190, 0.6 * k, CORE); for (let n = 0; n < 10; n++) foe(-20 + n * 46 + (n > 4 ? 20 : 0), 238 + (n % 3) * 7, 1, 4.4); moses(200, 216, 2); one(150, 224, AARON, 7.4, 1, now); plea(202, 194, now, 1 - ramp(s, 4, 6));
      if (k < 1) for (let n = 0; n < 150; n++) { const x0 = -200 + RND[n] * 800, y0 = 30 + RND[n + 200] * 200, u = cl(k * 1.35 - RND[n + 400] * 0.35); if (u < 1) fly(x0 + (680 + x0 * 0.4) * u * u, y0 - 170 * u * u + Math.sin(now * 2 + n) * 5, 0.85, u > 0.05 ? -0.35 : n, now, 1 - ramp(u, 0.8, 1)); }
    },
    shut({ s, now }) {
      // 天已经干净，百姓走到门口；石头又合上，挡在正中，门在他身后关了，人群只好退回去
      const h = ramp(s, 0.6, 3.6), d = ramp(s, 2.6, 4.4), b = ramp(s, 4, 6.8); day(0.6); far(190, 0.5); earth(198, '#33293a', SAND, 0.6); palm(-70, 204, 60, 0.8); palm(470, 204, 60, 0.8); pylon(200, 204, 1.12, 2 - d); glow(200, 160, 46, 0.6 * (1 - d), CORE); king(200, 204, 1.7, lerp(0.3, 1, h), now, 2); for (let n = 0; n < 60; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (54 + RND[n] * 130 + b * 46), 216 + RND[n + 60] * 42 + b * 8, 1 - 0.35 * b, 3.6); } moses(108, 226, 1.7); one(78, 238, AARON, 7, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
