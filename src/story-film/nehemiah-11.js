// 《尼希米记》第 11 章故事版的画面：十个人里挑一个搬进耶路撒冷，城里一处处有了人，南北的村庄也亮起来。人物颜色与布景见 nehemiah-1.js。
import { LAMP, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, PRIEST, RND, walls } from './legacy/nehemiah-1.js';

export const BEATS = [
  { at: '要十个人里挑一个', set: 'lots', dur: 8, p: {} },
  { at: '抽中的人家搬进城里', set: 'move', dur: 7.5, p: {} },
  { at: '也有人自己愿意去住', set: 'willing', dur: 7, p: {} },
  { at: '名册上记着搬进来的人家', set: 'fill', dur: 8, p: {} },
  { at: '祭司有一千多人', set: 'serve', dur: 7.5, p: {} },
  { at: '守门的有一百七十二人', set: 'gates', dur: 7, p: {} },
  { at: '每天有每天的份', set: 'singers', dur: 7.5, p: {} },
  { at: '从别是巴直到欣嫩谷', set: 'south', dur: 8, p: {} },
  { at: '便雅悯人住在北边', set: 'north', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, sky } = K;
  const W = walls(K), { U, above, circuit, curve, day, fade, haze, land, one, portal, prints, run, sack, say, shape } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], ROSE = '250,216,226', KID = '255,236,196';
  const city = (now, o) => circuit(now, { h: () => 1, gate: () => 1, houses: 0.7, lit: 1, ...o });
  const family = (x, y, k, now, a = 1) => { one(x - 9 * k, y, LAMP, 6 * k, a, now); one(x + 5 * k, y + 2 * k, ROSE, 5.4 * k, a, now); one(x + 16 * k, y + 5 * k, KID, 3.8 * k, a, now); };
  return {
    lots({ now, s }) {
      // 碗里的签抽出来，每十点里有一点变成金的，升起来
      const t = ramp(s, 1.6, 7); sky(0.85); land(130); for (const [x, y] of [[-60, 172], [40, 166], [330, 166], [430, 172]]) U.house(x, y, 54, 38, 0.7); at(200, 178, 0, () => { g.scale(1.5, 1.5); shape([[-22, -18], [-18, 0, 0, 2], [18, 0, 22, -18]]); g.closePath(); fill('#6a4632'); ink('236,190,130', 1, 1.2); ell(0, -18, 22, 5); fill('#2a1c18'); ink('236,190,130', 1, 1); for (let n = 0; n < 7; n++) { const a = ramp(s, 0.2 + n * 0.24, 1.2 + n * 0.24), x = -15 + n * 5, y = -18 - (8 + 34 * rnd(n * 3 + 1)) * a; shape([[x - 2.6, y - 4], [x + 2.4, y - 5], [x + 2.8, y + 3], [x - 2, y + 4]]); g.closePath(); fill('#c8b48c'); ink('255,236,196', 1, 0.8); } }); for (let c = 0; c < 7; c++) { const cx = [-70, 14, 98, 200, 302, 386, 470][c], cy = [226, 244, 222, 244, 222, 244, 226][c], a = ramp(t, c * 0.08, c * 0.08 + 0.4); for (let n = 0; n < 10; n++) { const b = n * 2.4 + c, d = Math.sqrt((n + 0.5) / 10) * 28, x = cx + Math.cos(b) * d * 1.2, y = cy + Math.sin(b) * d * 0.62; n === 4 ? (haze(x, y - 16 * a, 30, 24, 1.1 * a), one(x, y - 16 * a, a > 0.1 ? '255,214,130' : LAMP, lerp(5, 7.5, a), 1, now)) : one(x, y, LAMP, 5, lerp(1, 0.6, a), now); } }
    },
    move({ now, s }) {
      const t = cl(s / 7.2); day(0.5); land(116); W.mount(330, 92, 240, 150); city(now, { cx: 320, cy: 118, rx: 82, ry: 32, H: 16, houses: 0.5, lit: t }); for (const [x, y] of [[-60, 190], [10, 176], [70, 190]]) U.house(x, y, 48, 34, lerp(0.8, 0.3, t)); const P = curve([40, 214], [120, 268], [250, 250], [306, 158]); prints(P, 1, '236,210,160', 0.8, 0.035); for (let n = 4; n >= 0; n--) { const q = cl(t * 1.35 - n * 0.13), [x, y] = P(q), k = lerp(1, 0.42, q); if (q >= 1) continue; W.donkey(x + 6 * k, y + 10 * k, 0.85 * k, 1, now, { walk: 1 }); at(x + 4 * k, y - 13 * k, 0, () => { g.scale(k, k); sack(-7, 0, 0.5); jar(8, 1, 15); }); family(x - 30 * k, y + 6 * k, k, now); }
    },
    willing({ now, s }) {
      // 三家自己走出来，路两旁的人给他们祝福，光落在他们身上
      const t = ramp(s, 0.3, 6.4); sky(0.8); above(lerp(120, 236, t), t, now); land(140); run(-420, 820, 180, 74, 1, { seed: 4 }); portal(316, 184, 1.1, { built: 1, doors: 1, open: 1, lit: 1 }); for (let n = 0; n < 3; n++) { const x = lerp(-60, 196, t) + n * 48, y = 226 + (n % 2) * 6; haze(x, y, 40, 30, t); family(x, y, 1.15, now); } for (let n = 0; n < 26; n++) { const x = -90 + n * 17 + 10 * rnd(n), y = n % 2 ? 196 + 8 * rnd(n + 20) : 254 + 12 * rnd(n + 20), near = cl(1 - Math.abs(x - lerp(20, 240, t)) / 120); one(x, y, n % 3 === 1 ? ROSE : LAMP, 5.2, lerp(0.5, 1, near), now); if (near > 0.3) say(x, y, n % 2 ? 1.57 : -1.57, now + n, KID, near * 0.8, 20, 7, 0.4); }
    },
    fill({ now, s }) {
      // 空荡荡的大城里，一座座屋子立起来，灯一盏盏亮
      const t = ramp(s, 0.2, 7), o = { cy: 146, rx: 176, ry: 80, H: 26 }; sky(1); land(60); city(now, { ...o, houses: 0, lit: lerp(0.6, 1, t) }); const H = []; for (let n = 0; H.length < 28 && n < 400; n++) { const a = rnd(n) * 6.28, d = Math.sqrt(rnd(n + 400)) * 0.68, x = 200 + Math.cos(a) * o.rx * d, y = 150 + Math.sin(a) * o.ry * d; if (Math.hypot(x - 200, (y - 138) * 0.9) < 46 || H.some(([u, v]) => Math.abs(u - x) < 27 && Math.abs(v - y) < 15)) continue; H.push([x, y]); } H.sort((a, b) => a[1] - b[1]).forEach(([x, y], n) => { const a = ramp(t, rnd(n + 7) * 0.75, rnd(n + 7) * 0.75 + 0.2); if (a <= 0) return; fade(a, () => U.house(x, y, 20, 14 * a, a)); one(x + 13, y + 1, n % 2 ? LAMP : '214,226,160', 3.6, a, now); });
    },
    serve({ now, s }) {
      const t = ramp(s, 0.2, 5.6); sky(0.8); above(200, 0.8 * t, now); land(130); W.shrine(200, 186, 1.2, now, { fire: 1 }); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, d = 52 + Math.floor(n / 2) * 15 + 8 * rnd(n), k = ramp(t, rnd(n) * 0.4, rnd(n) * 0.4 + 0.6); one(200 + e * lerp(d + 160, d, k), 210 + 34 * rnd(n + 40), PRIEST, 5.6, 1, now); } for (let n = 0; n < 12; n++) { const k = ramp(t, 0.2 + n * 0.03, 0.6 + n * 0.03), x = [-40, 34, 64, 92, 122, 160, 240, 278, 306, 338, 368, 440][n]; one(x, lerp(300, 256 + 9 * rnd(n), k), LEVI, 6.4, 1, now); } one(200, 238, LEVI, 10, 1, now); say(200, 238, -Math.PI / 2, now, LEVI, ramp(s, 2, 3.4), 44, 16, 0.6); for (const x of [150, 252]) W.lyre(x, 270, 0.5, now, t);
    },
    gates({ now, s }) {
      const t = ramp(s, 0.2, 6), o = { cy: 144, rx: 164, ry: 72, H: 26 }; sky(1); moon(60, 36, 0.8, 0); land(62); city(now, { ...o, lit: lerp(0.3, 1, t) }); W.UG.forEach((u, n) => { const [x, y] = W.P(u, o), X = 200 + (x - 200) * 1.13, Y = 144 + (y - 144) * 1.13 + 6, a = ramp(t, n * 0.07, n * 0.07 + 0.3); haze(X, Y, 34, 24, 0.9 * a); for (let m = 0; m < 4; m++) one(X - 13 + m * 9, Y + 4 * (m % 2), LAMP, 4.6, a, now); W.spear(X - 20, Y + 10, 26, a, 0); W.spear(X + 21, Y + 10, 26, a, 0); });
    },
    singers({ now, s }) {
      // 太阳一天天过去，每天有一份粮和酒送到歌唱的人面前
      const d = cl(s / 7.2) * 3.93, a = d % 1, th = Math.PI * (1 - a); day(0.2 + 0.7 * Math.sin(th)); { const x = 200 + Math.cos(th) * 190, y = 104 - Math.sin(th) * 78; haze(x, y, 60, 54, 1); ell(x, y, 10, 10); fill('#f8dc94'); } land(136); for (const [x, y, k] of [[250, 196, 1.15], [306, 214, 1.2], [360, 196, 1.15]]) W.lyre(x, y, k, now, 1); for (let n = 0; n < 7; n++) { const x = 226 + n * 26, y = 222 + 14 * rnd(n); one(x, y, '186,226,255', 7, 1, now); say(x, y, -Math.PI / 2, now + n * 0.5, '186,226,255', 0.8, 52, 14, 0.4); } for (let n = 0; n <= 3; n++) { const q = cl((d - n) * 1.7), x = lerp(-50, 232 + n * 36, q), y = 266 - 6 * Math.sin(q * Math.PI); if (q <= 0) continue; sack(x, y, 0.8); jar(x + 17, y, 25); if (q < 1) one(x - 18, y - 12, '236,190,140', 6.4, 1, now); }
    },
    south({ now, s }) {
      // 从南边旷野旁的井，一个村子接一个村子，亮到城边的山谷
      const t = cl(s / 7.4); sky(1); land(82); W.mount(320, 66, 220, 112); city(now, { cx: 318, cy: 92, rx: 58, ry: 22, H: 12 }); const P = curve([20, 250], [180, 262], [130, 150], [288, 132]); prints(P, t, '255,226,170', 0.9, 0.03); for (let n = 0; n < 9; n++) { const q = n / 8.4, [x, y] = P(q), a = ramp(t, q * 0.9, q * 0.9 + 0.12), k = lerp(1.1, 0.6, q), e = n % 2 ? 26 : -26; haze(x + e * k, y, 56 * k, 34 * k, 0.9 * a); for (const [u, v] of [[-18, -3], [6, 5], [28, -4]]) U.house(x + (e + u) * k, y + v * k, 23 * k, 16 * k, a); for (let m = 0; m < 4; m++) one(x + (e - 14 + m * 11) * k, y + 15 * k, m % 2 ? ROSE : LAMP, 4.2 * k, a, now); } W.palm(-34, 262, 44); W.palm(-60, 256, 36); [[300, 214], [372, 236], [340, 190], [250, 240], [450, 210], [520, 240], [-120, 236]].forEach(([x, y], n) => { const a = ramp(t, 0.3 + n * 0.07, 0.5 + n * 0.07); U.house(x, y, 24, 17, a); U.house(x + 22, y + 5, 20, 14, a); one(x + 4, y + 13, LAMP, 4.4, a, now); });
    },
    north({ now, s }) {
      const t = cl(s / 7.4); day(0.55 * t); land(96); W.mount(80, 70, 230, 150, '#2c4438', '150,206,150'); W.mount(230, 60, 220, 150, '#27402f', '150,206,150'); city(now, { cx: 82, cy: 250, rx: 74, ry: 26, H: 13 }); for (let n = 0; n < 5; n++) W.olive(290 + n * 48, 168 + 8 * (n % 2), 0.6, now); [[150, 214], [120, 176], [170, 150], [232, 178], [252, 128], [296, 214], [352, 200], [322, 250], [388, 240], [460, 214], [500, 250], [-60, 170]].forEach(([x, y], n) => { const a = ramp(t, n * 0.06, n * 0.06 + 0.3); W.stones(x - 6, y + 2, 16, 1, n * 9); fade(a, () => { U.house(x, y, 28, 20, a); U.house(x + 25, y + 5, 22, 15, a); }); haze(x + 10, y + 8, 40, 24, 0.7 * a); for (let m = 0; m < 3; m++) one(lerp(80 + m * 9, x - 6 + m * 13, a), lerp(236, y + 15, a), [LAMP, ROSE, KID][m], m === 2 ? 3.6 : 4.8, a > 0 ? 1 : 0, now); }); W.sheep(246, 268, 0.42, now); W.sheep(268, 274, 0.42, now + 1); W.vine(210, 262, 0.8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
