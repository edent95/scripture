// 《法句经》第 17 章（忿怒品）十四首偈的画面。一点光 = 一颗心：未定蓝白，发怒 红，管住了 = 金；天神白光。
// 怒气从头到尾是同一圈火舌；最后三首身、口、意各有一件东西：棍子、带刺的话、滚开的锅，第 14 首三件一起静下来。小件从第 14 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FOOD, ORA, RED, RND, WHITE, dp, mod } from './dhammapada-14.js';

export const BEATS = [
  { at: '放下愤怒，抛开傲慢', set: 'drop', dur: 7.5, p: {} },
  { at: '苦就落不到他身上', set: 'rain', dur: 7, p: {} },
  { at: '像拦住一辆失控的车', set: 'rein', dur: 7.5, p: {} },
  { at: '只是手里握着缰绳罢了', set: 'drift', dur: 7, p: {} },
  { at: '用不发怒去胜过愤怒', set: 'gentle', dur: 7, p: {} },
  { at: '用布施去胜过吝啬', set: 'miser', dur: 7.5, p: {} },
  { at: '哪怕自己只有一点也给他', set: 'share', dur: 7, p: {} },
  { at: '到天神那里去', set: 'climb', dur: 7, p: {} },
  { at: '不会再坠落的地方', set: 'muni', dur: 7.5, p: {} },
  { at: '日夜都在学习', set: 'wake', dur: 8, p: {} },
  { at: '人们指责沉默坐着的', set: 'blame', dur: 8, p: {} },
  { at: '完全只被称赞', set: 'both', dur: 7, p: {} },
  { at: '日复一日仔细观察', set: 'watch', dur: 7.5, p: {} },
  { at: '金子铸成的', set: 'coin', dur: 7.5, p: {} },
  { at: '用身体去做善行', set: 'body', dur: 7, p: {} },
  { at: '用言语去做善行', set: 'word', dur: 7, p: {} },
  { at: '用心念去做善行', set: 'mind', dur: 7, p: {} },
  { at: '处处都管住了', set: 'all', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const D = dp(K), { g, along, at, bird, bowl, burr, coin, cord, curve, deer, deva, dim, ell, field, fill, flame, flames, flower, glow, grass, ground, hills, horse, hut, ink, jar, lamp, lane, light, mat, mind, moon, mote, part, path, ring, sack, say, seg, shape, sky, smoke, spokes, steps, tree } = D;
  /** 两匹马拉的双轮车，车轮着地点在 (x, y)；站在车上的那颗心另外画。t 马步，slack 缰绳垂下多少 */
  const car = (x, y, k, t, slack = 0) => { for (const [dx, dy] of [[88, -8], [94, 3]]) horse(x + dx * k, y + dy * k, k * 1.05, t + dx, 1, ['#8f9fc8', WHITE, '240,190,96']); at(x, y, 0, () => { g.scale(k, k); seg(0, -22, 92, -30, GOLD, 1, 3); shape([[-30, -20], [22, -20], [27, -46], [18, -56, 10, -48], [-24, -44], [-34, -46, -30, -20]]); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.7); for (let n = 0; n < 5; n++) { ell(-20 + n * 9, -32, 2.6, 2.6); ink(GOLD, 0.95, 1); } for (const e of [0, 5]) { shape([[6, -62], [60, -58 + 34 * slack + e, 122, -56 + e]]); ink('255,226,158', 1, 1.5); } }); spokes(x - 3 * k, y - 17 * k, 17 * k, t * 0.6); };

  return {
    drop({ s, now }) {
      field(224); const q = ramp(s, 1.4, 5.4), f = ramp(s, 1, 2.6), fall = ramp(s, 2.6, 4.4);
      // 高台、华盖，坐在上面发怒的人；他放下火，走下来
      for (const x of [84, 104, 172, 192]) { seg(x, 156, x, 240, '196,140,84', 1, x === 104 || x === 172 ? 2.4 : 4.4); if (x === 84 || x === 192) for (const y of [176, 196, 216]) { ell(x, y, 6, 4.4); fill('#5a3a2c'); ink(ORA, 1, 1.1); } } seg(84, 222, 192, 222, '196,140,84', 1, 2.4); g.beginPath(); g.roundRect(74, 148, 128, 11, 3); fill('#5a3a2c'); ink(ORA, 1, 1.5); g.beginPath(); g.roundRect(82, 137, 112, 12, 6); fill('#6a3440'); ink(GOLD, 1, 1.4); for (let n = 1; n < 9; n++) mote(82 + n * 12.4, 143, 1.6, GOLD, 1); for (const [y, w] of [[192, 34], [216, 60]]) { g.beginPath(); g.rect(200, y, w, 242 - y); fill('#4a332a'); ink(ORA, 0.9, 1.2); }
      at(120, 146, -1.75 * fall, () => { g.scale(0.84, 0.84); seg(0, 0, 0, -84, GOLD, 1, 2.4); shape([[-40, -74], [-34, -102, 0, -104], [34, -102, 40, -74], [0, -84, -40, -74]]); g.closePath(); fill('#6a3440'); ink(GOLD, 1, 1.6); for (let n = -3; n <= 3; n++) mote(n * 12, -74 - (9 - n * n) * 0.8, 2.4, GOLD, 1); });
      const way = [...curve(146, 132, 178, 128, 190, 158, 10), ...curve(190, 158, 206, 160, 214, 184, 10), ...curve(214, 184, 230, 190, 242, 226, 10), ...curve(242, 226, 270, 232, 326, 226, 14)], [x, y] = along(way, q);
      const ax = lerp(146, 50, f), ay = lerp(132, 238, f ** 2); flames(q > 0 ? ax : x, ay, 7, lerp(18, 9, f), lerp(1, 0.7, f), now); if (f > 0.9) smoke(ax, ay - 10, 0.8, now, 0, 40); glow(x, y, 70, 56, GOLD, 0.5 * q); mind(x, y, 8.4, now, { red: 1 - ramp(s, 1, 2.6), gold: ramp(q, 0.3, 1) }); if (q > 0.5) steps([[242, 240], [x, 238]], 1, GOLD, 0.8, 10);
    },
    rain({ s, now }) {
      field(220, { clear: 0.6 }); const q = ramp(s, 0.3, 4), X = 200, Y = 212;
      // 别人抱着一堆东西，黑石头一样的苦往下砸；他一无所有，落到他那里的都化开了
      const P = [[52, 226], [106, 238], [310, 236], [356, 224], [-70, 230], [-180, 236], [480, 232], [600, 228]]; P.forEach(([x, y], n) => { sack(x - 13, y + 10, 0.9, n % 2 ? ORA : GOLD); if (n % 2) jar(x + 15, y + 10, 22, 0.9); mind(x + Math.sin(now * 13 + n) * 1.2, y - 2, 5.4, now + n, { a: lerp(1, 0.65, q) }); });
      for (let n = 0; n < 58; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), end = Math.abs(x - X) < 58 ? 96 + (Math.abs(x - X) / 58) ** 2 * 90 : 232 + c * 16, y = -60 + mod(b * 330 + now * (120 + c * 50), 330); if (y < end) at(x, y, c * 6 + now, () => { g.scale(1.6, 1.6); path([[-6, -3], [-1, -7], [6, -3], [5, 4], [-3, 6]]); g.closePath(); fill('#2a1a26'); ink('196,96,88', 1, 1.2); }); else if (end < 220 && y < end + 34) for (let m = 0; m < 4; m++) mote(x + (m - 1.5) * 6, y, 1.2, GOLD, 1 - (y - end) / 34); }
      glow(X, Y - 26, 90, 96, GOLD, 0.5); mind(X, Y, 9, now, { gold: 1 });
    },
    rein({ s, now }) {
      const hold = ramp(s, 2.6, 5), run = Math.min(s, 2.6) + (hold > 0 ? (1 - (1 - hold) ** 2) * 1.2 : 0), v = 1 - hold; sky(0.8); hills(196, 0.9); ground(198); const D0 = run * 190; for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], x = L + mod(a * 1240 - D0 * (0.5 + b * 0.6), R - L), y = 206 + b * 62; ell(x, y, 5 + c * 5, 3); fill('#24335a'); ink(PALE, 0.6, 0.9); }
      for (let n = 0; n < 16; n++) { const t = mod(now * 1.1 + n / 16, 1); ell(96 - t * 120, 240 - t * 22 * RND[n][0], 5 + t * 12, 3 + t * 7); fill(`rgba(190,170,140,${0.28 * (1 - t) * v})`); } if (v > 0.05) for (let n = 0; n < 12; n++) seg(-20 - n * 24, 110 + (n % 6) * 18, 60 - n * 24, 110 + (n % 6) * 18, LAMP, 0.6 * v, 1.4);
      const x = 106 + 6 * hold; at(0, 0, 0, () => car(x, 246 + Math.sin(now * 16) * 2.4 * v, 1.12, run * 8.267, 0)); const [mx, my] = [x - 4, 170 + Math.sin(now * 16) * 2.4 * v]; flames(mx, my, 9, 24 * v, v, now); glow(mx, my, 80, 64, GOLD, 0.6 * hold); mind(mx, my, 9, now, { red: v, gold: hold }); ring(mx, my, 16, GOLD, 0.8 * hold, 1.2);
    },
    drift({ s, now }) {
      sky(0.8); hills(180, 0.9); ground(182); const q = ramp(s, 0, 6.6);
      path([[L, 222], [120, 214], [260, 196], [420, 184], [R, 183], [R, 188], [440, 196], [300, 214], [160, 250], [40, 300], [L, 300]]); g.closePath(); fill('rgba(74,66,56,0.7)'); ink(GOLD, 0.4, 1);
      for (const [x, y, k] of [[322, 246, 1.25], [352, 254, 1.7], [284, 262, 0.9], [430, 244, 1.4]]) at(x, y, 0, () => { g.scale(k, k); path([[-24, 8], [-20, -3], [-11, -6], [-7, -19], [3, -14], [9, -16], [14, -4], [23, 8]]); g.closePath(); fill('#2c3a60'); ink(LAMP, 0.95, 1.2); path([[-7, -19], [-3, -8], [-9, 2]]); ink(PALE, 0.7, 0.9); path([[-3, -8], [8, -5], [12, 6]]); ink(PALE, 0.7, 0.9); });
      const x = lerp(-20, 176, q), y = lerp(212, 252, q), j = Math.sin(now * 14) * 1.8; { const pts = []; for (let i = 0; i <= 20; i++) { const u = (i / 20) * q; pts.push([lerp(-60, 176, u), lerp(212, 254, u)]); } for (const e of [-5, 5]) { path(pts.map(([a, b]) => [a, b + e])); ink(FOOD, 0.6, 1.4); } } const tip = ramp(s, 5, 6.4); at(x, y, 0.2 * tip, () => car(0, j * 0.5, 0.84, now * 8, 1)); mind(x - 8 + 22 * tip, y - 58 + j - 4 * tip, 6.4, now, { a: 0.9 }); for (let n = 0; n < 5; n++) seg(x - 24, y - 66 + n * 5, x - 34 - (n % 2) * 5, y - 68 + n * 6, LAMP, 0.7, 1.2);
    },
    gentle({ s, now }) {
      field(220); const come = ramp(s, 0, 1.8), calm = ramp(s, 2.8, 5.8), x = lerp(380, 268, come), y = 212, X = 132; tree(52, 228, 1.4, now, 1); mat(X, 226, 22);
      flames(x, y, 9, 34 * (1 - calm), 1 - calm, now); glow(x, y, 90, 70, RED, 0.45 * (1 - calm)); say(x, y, Math.PI, 0.95 * (1 - calm), 90, RED, now, 0.45); mind(x, y, 8.4, now, { red: 1 - calm }); glow(X, y, 80 + 90 * calm, 60 + 30 * calm, GOLD, 0.5); for (let n = 0; n < 3; n++) { const t = mod(now * 0.15 + n / 3, 1); g.beginPath(); g.arc(X, y, 20 + t * 130, -0.4, 0.4); ink(GOLD, 0.8 * Math.sin(Math.PI * t) * calm, 1.4); }
      // 递过去一碗水
      const b = ramp(s, 2.2, 4.4), bx = lerp(X + 20, x - 24, b); bowl(bx, y + 12 - Math.sin(Math.PI * b) * 10, 1.15, 0); ell(bx, y + 2 - Math.sin(Math.PI * b) * 10, 13, 2.6); fill('#6f9be0'); mind(X, y, 9, now, { gold: 1 });
    },
    miser({ s, now }) {
      field(204); const give = ramp(s, 0.4, 4), open = ramp(s, 4, 6.2); hut(326, 216, 92, 92, 0.2 + 0.8 * open, now);
      // 右边的人抱着封了口的罐子；左边的人把自己的分出去
      const J = [[270, 242, 40], [300, 250, 34], [334, 246, 42], [366, 250, 32]]; J.forEach(([x, y, h], n) => { jar(x, y, h, 1); const k = ramp(open, n * 0.1, 0.5 + n * 0.1); shape([[x - 7, y - h + 2], [x, y - h + 6, x + 7, y - h + 2], [x + 6, y - h - 6, x, y - h - 6], [x - 6, y - h - 6, x - 7, y - h + 2]]); g.closePath(); fill(`rgba(230,210,150,${k})`); at(x + 12 * k, y - h - 10 * k, 0.9 * k, () => { shape([[-9, 0], [0, -9, 9, 0]]); g.closePath(); fill('#5a3140'); ink(ORA, 1, 1.4); seg(-9, 3, 9, 3, ORA, 1 - k, 1.6); }); });
      const mx = lerp(312, 246, open), my = lerp(212, 226, open); flames(mx, my, 6, 9, 0.8 * (1 - open), now); mind(mx, my, 7.4, now, { red: 0.7 * (1 - open), gold: 0.8 * open });
      glow(112, 214, 90, 66, GOLD, 0.5); mind(112, 208, 8.6, now, { gold: 1 }); sack(88, 246, 1.35); [[34, 224], [52, 248], [128, 252], [162, 244], [176, 222]].forEach(([x, y], n) => { const k = ramp(give, n * 0.12, 0.4 + n * 0.12); mind(x, y, lerp(4.4, 6, k), now + n, { a: lerp(0.6, 1, k), gold: 0.6 * k }); const bx = lerp(100, x + 13, k), by = lerp(224, y + 6, k) - Math.sin(Math.PI * k) * 16; if (k > 0.02) bowl(bx, by, 0.72, 1); }); if (open > 0) for (let n = 0; n < 6; n++) { const t = mod(now * 0.25 + n / 6, 1); mote(lerp(290, 200, t), 226 - Math.sin(Math.PI * t) * 26, 2, FOOD, open * Math.sin(Math.PI * t)); }
    },
    share({ s, now }) {
      sky(1); hills(196, 0.8); ground(198); grass(208, 264, 40); hut(88, 214, 104, 102, 0.6, now); const come = ramp(s, 0, 2), q = ramp(s, 2.4, 4.6);
      jar(40, 240, 34, 0.9); at(20, 246, -1.3, () => jar(0, 0, 26, 0.8)); // 家里的罐子都快空了
      const x = lerp(400, 268, come), y = 226; steps([[430, 240], [x, 240]], 1, LAMP, 0.7, 11); mind(x, y, lerp(5, 7, q), now, { a: lerp(0.65, 1, q), gold: 0.6 * q }); mind(156, 226, 8.4, now, { gold: 1 }); glow(156, 226, 70 + 40 * q, 54 + 20 * q, GOLD, 0.35 + 0.25 * q);
      // 只有小半碗，分一半过去
      const pour = (cx, cy, k, f) => bowl(cx, cy, k, f); pour(184, 246, 1.5, lerp(0.5, 0.24, q)); pour(x - 26, 246, 1.5, 0.26 * q); for (let n = 0; n < 14; n++) { const t = mod(now * 0.6 + n / 14, 1); if (q > 0.02 && q < 0.98) mote(lerp(186, x - 28, t), 230 - Math.sin(Math.PI * t) * 34, 1.9, FOOD, 1); }
    },
    climb({ s, now }) {
      sky(1); hills(238, 0.8); ground(240); const q = s / 7, hop = (n) => ramp(s, 0.5 + n * 1.7, 1.9 + n * 1.7);
      { const E = [[62, 242], [66, 226], [74, 218], [77, 206], [156, 206], [159, 192], [167, 184], [166, 172], [171, 166], [238, 166], [243, 152], [240, 142], [250, 132], [251, 124], [R, 124]]; path([...E, [R, 420], [62, 420]]); g.closePath(); fill('#22304f'); path(E); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 70; n++) { const [a, b] = RND[n], x = 84 + a * 720, top = x < 164 ? 212 : x < 246 ? 172 : 130, y = lerp(top + 6, 280, b); path([[x, y], [x + 8, y - 2], [x + 11, y + 5]]); ink(PALE, 0.35, 0.9); } tree(420, 126, 1.1, now, 1); tree(560, 126, 1.2, now, 1, 1); }
      const S = [[118, 206, 80], [204, 166, 68], [288, 124, 74]]; S.forEach(([x, y, w], n) => { glow(x, y, 60, 26, GOLD, 0.6 * hop(n)); seg(x - w / 2, y, x + w / 2, y, GOLD, hop(n), 2.4); });
      // 三级：说真话（直直的声音）、不发怒（熄了的火）、给出去（一碗饭）
      dim(hop(0), () => say(134, 190, 0, 1, 34, GOLD, now, 0.4)); dim(hop(1), () => { for (const e of [-7, 7]) at(222, 160, e * 0.06, () => { g.beginPath(); g.roundRect(-12, -3, 24, 5, 2); fill('#3a3038'); ink(PALE, 0.8, 0.9); }); smoke(222, 154, 1, now, 0, 26); }); dim(hop(2), () => bowl(304, 116, 1, 1));
      [[292, 34], [346, 52], [388, 92], [236, 42], [470, 60], [560, 90]].forEach(([x, y], n) => deva(x, y + Math.sin(now + n) * 2, now + n, 0.95, 0.5 + 0.5 * q));
      let x = 40, y = 226; [[104, 192], [190, 150], [272, 108]].forEach(([a, b], n) => { const k = hop(n), px = x, py = y; if (k > 0) { x = lerp(px, a, k); y = lerp(py, b, k) - Math.sin(Math.PI * k) * 22; } }); glow(x, y, 70, 56, GOLD, 0.5); mind(x, y, 8.4, now, { gold: 1 });
    },
    muni({ s, now }) {
      sky(1); hills(216, 0.8); ground(218); grass(226, 268, 40); const q = ramp(s, 0.2, 6);
      // 高处一大片平平的地，走上去就不会再掉下来
      shape([[150, 218], [180, 206, 196, 176], [214, 140, 250, 134], [R, 134], [R, 420], [150, 420]]); g.closePath(); fill('#1f2c4d'); shape([[150, 218], [180, 206, 196, 176], [214, 140, 250, 134], [R, 134]]); ink(GOLD, 0.9, 1.6); for (let n = 1; n < 6; n++) { shape([[166 + n * 14, 224 + n * 4], [200 + n * 12, 200 + n * 6, 222 + n * 12, 160 + n * 12], [250 + n * 8, 146 + n * 12, R, 146 + n * 14]]); ink(PALE, 0.28, 0.8); }
      deer(60, 246, 0.85, 0.5, 1); deer(116, 238, 0.75, 0.7, 0); deer(22, 232, 0.6, 0.3, 0); for (const [x, y] of [[84, 172], [130, 160], [40, 152]]) bird(x + Math.sin(now * 0.6 + y) * 6, y, 0.8, now + x, 1); for (const [x, k, m] of [[344, 1, 0], [470, 1.2, 1], [600, 1.1, 0]]) tree(x, 138, k, now, 1, m);
      const way = [...curve(20, 224, 100, 226, 152, 212, 14), ...curve(152, 212, 190, 200, 206, 158, 12), ...curve(206, 158, 220, 126, 290, 124, 14)], [x, y] = along(way, q); steps(way.map(([a, b]) => [a, b + 10]), q, GOLD, 0.85, 11); const e = ramp(s, 5.4, 7); glow(x, y, 70 + 60 * e, 56 + 30 * e, GOLD, 0.5); mind(x, y, 8.4, now, { gold: 1 }); ring(x, y, 16, GOLD, 0.75 * e, 1.1);
    },
    wake({ s, now }) {
      const u = (s / 8) * 2, night = 0.5 + 0.5 * Math.cos(u * TAU); sky(0.4 + 0.6 * night); D.dawn(0.5 * (1 - night)); hills(212, 0.9); ground(214);
      // 太阳和月亮轮流过去，他一直醒着
      const day = u < 1 ? u : u - 1, arc = (v) => [lerp(-10, 410, v), 200 - 160 * Math.sin(Math.PI * v)]; { const [mx, my] = arc(mod(day + 0.5, 1)), [sx, sy] = arc(day); if (night > 0.25) moon(mx, my, cl((night - 0.25) * 2)); if (night < 0.8) { glow(sx, sy, 90, 90, GOLD, 0.5 * (1 - night)); ell(sx, sy, 15, 15); fill(`rgba(255,226,158,${cl((0.8 - night) * 2)})`); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(sx + Math.cos(t) * 19, sy + Math.sin(t) * 19, sx + Math.cos(t) * 26, sy + Math.sin(t) * 26, GOLD, cl((0.8 - night) * 2), 1.4); } } }
      hut(64, 224, 88, 88, 0.3, now); mat(188, 240, 24); lamp(222, 246, 0.9, now, 1); glow(188, 228, 80, 56, GOLD, 0.45); mind(188, 228, 8.8, now, { gold: 1 });
      // 旁边一只裂了的罐子，漏得越来越慢，最后不漏了
      const dry = ramp(s, 1.5, 7); for (const x of [286, 346]) seg(x, 200, x + (x < 300 ? -5 : 5), 248, '196,140,84', 1, 4); seg(280, 201, 352, 201, '196,140,84', 1, 5); jar(316, 200, 56, 1); path([[308, 160], [314, 170], [308, 180], [313, 194]]); ink(RED, lerp(1, 0.25, dry), 1.6); for (let n = 0; n < 8; n++) { if (n / 8 < dry * 1.05) continue; const t = mod(now * 0.9 + n / 8, 1); ell(313, 203 + t * t * 40, 2, 3.2); fill(`rgba(${RED},0.95)`); } ell(314, 248, lerp(22, 5, dry), lerp(4.4, 1, dry)); fill('rgba(150,56,50,0.8)');
    },
    blame({ s, now }) {
      field(190); const F = [[84, 214, 0], [200, 206, 1], [316, 214, 2]]; const crowd = []; for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 70]; crowd.push([L + 20 + n * 55 + a * 24, 246 + b * 9, n]); }
      F.forEach(([x, y, n]) => { mat(x, y + 11, 20); mind(x, y, 9, now + n, { gold: 0.6 }); for (let m = 0; m < [0, 26, 4][n]; m++) { const [q, w] = RND[m + 20], t = mod(now * 0.22 + q, 1), b = -Math.PI * (n === 1 ? w * 1.1 - 0.05 : 0.35 + w * 0.3), d = 14 + t * (n === 1 ? 46 : 18); ell(x + Math.cos(b) * d, y + Math.sin(b) * d, 1.9, 1.9); fill(`rgba(${LAMP},${0.95 * Math.sin(Math.PI * t) ** 0.6})`); } });
      // 不说话的、话多的、说得刚好的，三个人都挨骂
      const at0 = (n) => ramp(s, 0.4 + n * 2, 2 + n * 2); crowd.forEach(([x, y, n]) => { flames(x, y, 4, 6, 0.8, now + n, RED, 8); light(x, y, 4.4, RED, 1); F.forEach(([fx, fy], m) => { const k = at0(m); if (k <= 0 || Math.abs(x - fx) > 74) return; const u = mod(now * 0.45 + RND[n][1], 1), px = lerp(x, fx, u * 0.84), py = lerp(y - 6, fy + 4, u * 0.84), t = Math.atan2(fy - y, fx - x); for (const e of [-1, 0, 1]) { const u1 = px - Math.sin(t) * e * 6 - Math.cos(t) * Math.abs(e) * 5, v1 = py + Math.cos(t) * e * 6 - Math.sin(t) * Math.abs(e) * 5, r = t + e * 0.5; seg(u1, v1, u1 + Math.cos(r) * 6, v1 + Math.sin(r) * 6, RED, k * Math.sin(Math.PI * u), 2); } }); }); F.forEach(([x, y], m) => glow(x, y + 6, 50, 34, RED, 0.18 * at0(m)));
    },
    both({ s, now }) {
      field(214); const q = ramp(s, 0, 6.6), x = lerp(60, 226, q), y = 226; lane(228, 28);
      // 走到哪里都一样：有人抛花，有人扔土块
      for (let n = 0; n < 12; n++) { const a = L + 60 + n * 104 + RND[n][0] * 30, red = n % 2; if (red) flames(a, 206, 4.6, 7, 0.9, now + n, RED, 9); mind(a, 206, 5, now + n, { red: red ? 1 : 0, gold: red ? 0 : 0.7 }); }
      for (let n = 0; n < 20; n++) { const t = ramp(s, n * 0.26, 1 + n * 0.26), [a, b] = RND[n + 9]; if (t <= 0) continue; const ex = lerp(60, 226, cl((n * 0.26 + 0.7) / 6.6)) + (a - 0.5) * 60, sx = ex + (n % 2 ? 60 : -60), px = lerp(sx, ex, t), py = lerp(206, 250 + b * 8, t) - Math.sin(Math.PI * t) * 56; if (n % 2) at(px, py, n, () => { g.scale(1.5, 1.5); path([[-6, -2], [-2, -5], [5, -3], [6, 2], [0, 5], [-5, 3]]); g.closePath(); fill('#4c3f38'); ink('214,160,130', 1, 1.1); }); else flower(px, py, 9, '255,206,170'); }
      glow(x, y, 80, 56, GOLD, 0.45); mind(x, y + 4, 8.6, now, { gold: 1 });
    },
    watch({ s, now }) {
      const u = (s / 7.5) * 3, night = 0.5 + 0.5 * Math.cos(u * TAU + Math.PI * 0.2); sky(0.5 + 0.5 * night); D.dawn(0.3 * (1 - night)); hills(196, 0.9); ground(198); grass(206, 262, 30);
      // 几天几夜：他每天打水、扫地、照顾病人；有见识的人在树下看着
      hut(330, 212, 86, 86, 0.6, now); tree(62, 214, 1.4, now, 1); [[36, 232], [66, 240], [96, 230]].forEach(([x, y], n) => { mat(x, y + 9, 14); mind(x, y, 6, now + n, { gold: ramp(s, 2 + n * 0.7, 6.4) }); });
      const way = [...curve(196, 226, 240, 222, 300, 232, 20)], v = 0.5 - 0.5 * Math.cos(u * Math.PI), [x, y] = along(way, v); g.beginPath(); g.rect(140, 232, 56, 20); fill('#2c3a60'); ink(PALE, 0.95, 1.3); for (let n = 0; n < 3; n++) for (let m = 0; m < 5; m++) seg(140 + m * 12 + (n % 2) * 6, 233 + n * 7, 140 + m * 12 + (n % 2) * 6, 239 + n * 7, PALE, 0.5, 0.8); seg(140, 240, 196, 240, PALE, 0.5, 0.8); seg(140, 246, 196, 246, PALE, 0.5, 0.8); ell(168, 232, 30, 6); fill('#0c1530'); ink(LAMP, 1, 1.4); ell(168, 234, 20, 3); fill('#3f6fb0'); for (let n = 0; n < 1 + Math.floor(u + 0.1); n++) jar(272 + n * 20, 254 - (n % 2) * 3, 26, 1); jar(x + 14, y + 8, 20, 1); glow(x, y, 64, 48, GOLD, 0.5); mind(x, y, 8.2, now, { gold: 1 });
      const k = ramp(s, 4.6, 7); for (const [a, b] of [[36, 232], [66, 240], [96, 230]]) say(a, b, 0, 0.8 * k, 60, GOLD, now + a, 0.35);
    },
    coin({ s, now }) {
      sky(1); hills(226, 0.8); ground(228); const q = ramp(s, 0.2, 2.4), pr = ramp(s, 3.6, 6.4), X = 200, Y = lerp(214, 152, q);
      // 一条河，河底的沙是金子；从里面捞出来的一块金币，扔过来的都碰不脏它
      g.fillStyle = '#1b3158'; g.fillRect(L, 236, R - L, 200); seg(L, 236, R, 236, LAMP, 0.8, 1.2); for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n], x = L + mod(a * 1240 + now * 8, R - L); mote(x, 242 + b * 34, 1 + c * 1.4, '255,226,158', 0.6 + 0.4 * Math.sin(now * 2 + n)); }
      glow(X, Y, 130, 110, GOLD, 0.4 + 0.25 * pr); at(X, Y, 0.06 * Math.sin(now * 0.8), () => { const r = lerp(12, 50, q); g.scale(r * lerp(0.4, 1, q), r); g.beginPath(); for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU; g.lineTo(Math.cos(t) * (1 + 0.035 * Math.sin(t * 3 + 1) + 0.02 * Math.sin(t * 7)), Math.sin(t) * (0.96 + 0.035 * Math.sin(t * 3 + 1))); } g.closePath(); fill('#a87834'); ink('255,232,170', 1, 0.05); const m = (f) => { f(); ink('72,44,16', 0.95, 0.055); }; m(() => { g.beginPath(); g.arc(-0.36, -0.36, 0.13, 0, TAU); }); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; seg(-0.36 + Math.cos(t) * 0.18, -0.36 + Math.sin(t) * 0.18, -0.36 + Math.cos(t) * 0.29, -0.36 + Math.sin(t) * 0.29, '72,44,16', 0.95, 0.05); } for (const [a, b] of [[0.18, -0.2], [0.42, -0.2], [0.3, -0.42]]) m(() => { g.beginPath(); g.arc(a, b, 0.13, Math.PI, TAU); g.closePath(); }); m(() => path([[-0.4, 0.62], [-0.4, 0.1]])); for (const [a, b] of [[-0.62, 0.02], [-0.18, 0.02], [-0.6, 0.24], [-0.2, 0.24]]) seg(-0.4, b + 0.18, a, b, '72,44,16', 0.95, 0.055); m(() => path([[-0.62, 0.62], [-0.18, 0.62]])); m(() => { g.beginPath(); for (let n = 0; n <= 16; n++) g.lineTo(0.08 + n * 0.035, 0.36 + 0.09 * Math.sin(n * 0.8)); }); }); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, t = mod(now * 0.32 + n / 10, 1), h = 1 - pr * 0.75; const x = X + e * lerp(210, 58, Math.min(1, t * 1.5)) + (t > 0.67 ? e * (t - 0.67) * 90 : 0), y = Y - 30 + (n % 5) * 16 + (t > 0.67 ? (t - 0.67) * 210 : 0); at(x, y, n, () => { path([[-5, -2], [-1, -5], [5, -2], [4, 3], [-3, 4]]); g.closePath(); fill(`rgba(90,40,44,${h})`); ink(RED, h * (1 - Math.max(0, t - 0.8) * 5), 1.1); }); }
      [[78, 62], [142, 34], [262, 34], [326, 62], [-60, 60], [470, 64]].forEach(([x, y], n) => { deva(x, lerp(-40, y, pr) + Math.sin(now + n) * 2, now + n, 0.9); }); deva(200, lerp(-60, 40, pr), now, 1.5);
    },
    body({ s, now }) {
      field(212); const f = ramp(s, 0.8, 2.6), q = ramp(s, 2.8, 6); tree(60, 226, 1.3, now, 1);
      // 举起来的棍子放到地上；同一双手去把摔倒的人扶起来
      const X = lerp(132, 262, q), Y = 218; at(lerp(142, 124, f), lerp(206, 250, f), lerp(-1.1, 0.04, f), () => { g.beginPath(); g.roundRect(-6, -4, 74, 7, 3); fill('#5a3a2c'); ink(ORA, 1, 1.4); }); flames(X, Y, 8, 22 * (1 - f), 1 - f, now); steps([[132, 236], [X, 236]], 1, GOLD, 0.8, 11);
      const up = ramp(s, 5, 6.8); jar(324, 246, 28, 1); at(346, 248, lerp(1.4, 0, up), () => jar(0, 0, 20, 1)); mind(294, lerp(246, 222, up), lerp(5, 7, up), now, { a: lerp(0.6, 1, up), gold: 0.5 * up }); cord(X + 6, Y + 2, 280, 246, 290, lerp(246, 224, up), ramp(s, 4.8, 5.4), GOLD, 0.9, 2); glow(X, Y, 70, 54, GOLD, 0.5 * f); mind(X, Y, 8.6, now, { red: 1 - f, gold: f });
    },
    word({ s, now }) {
      field(212); const c = ramp(s, 2.4, 4.6), X = 112, Y = 206; hut(-60, 222, 80, 80, 0.6, now); tree(350, 224, 1.35, now, 1, 1);
      // 带刺的话飞过去，对面的人往后躲；话变软了，他又走近
      const x = lerp(lerp(236, 300, ramp(s, 0, 1.8)), 218, c); for (let n = 0; n < 8; n++) { const t = mod(now * 0.3 + n / 8, 1), px = lerp(X + 14, x - 14, t), py = Y + Math.sin(n * 2.4) * 22 * Math.sin(Math.PI * t); if (c < 0.5) burr(px, py, 4.6, Math.sin(Math.PI * t) * (1 - c * 2) * 1.4, now, n); else flower(px, py, 6, '255,214,170', Math.sin(Math.PI * t) * (c * 2 - 1)); }
      say(X, Y, 0, 0.95 * (1 - c), 60, RED, now, 0.5); say(X, Y, 0, 0.9 * c, 80, GOLD, now, 0.45); flames(X, Y, 8, 14 * (1 - c), 1 - c, now); glow(X, Y, 80, 60, GOLD, 0.5 * c); mind(X, Y, 8.6, now, { red: 1 - c, gold: c }); mind(x + (1 - c) * Math.sin(now * 12), Y + 2, 7.2, now, { gold: 0.65 * c, a: lerp(0.75, 1, c) });
    },
    mind({ s, now }) {
      field(226, { tufts: 20 }); const out = ramp(s, 1.6, 3.6), c = ramp(s, 2.6, 5.6), X = 206;
      // 一口锅架在火上，水滚着往外溅；抽掉柴，水慢慢静下来，照得出星星
      for (const e of [-1, 1]) { shape([[X + e * 40, 246], [X + e * 40, 216, X + e * 62, 212], [X + e * 88, 214, X + e * 88, 246]]); g.closePath(); fill('#2c3a60'); ink(PALE, 0.95, 1.4); } for (const [a, d] of [[-0.25, -14], [0.25, 14], [0, 0]]) at(X + d + 130 * out, 244, a * (1 - out), () => { g.beginPath(); g.roundRect(-30, -4, 60, 8, 4); fill('#4a3630'); ink(ORA, 0.9, 1.1); }); for (const [d, h] of [[-30, 44], [-10, 58], [12, 54], [32, 40]]) flame(X + d, 242, h * (1 - out), now, d); glow(X, 226, 110, 60, RED, 0.5 * (1 - out)); if (out > 0.6) smoke(X + 140, 236, 1, now, 0, 40);
      const P = () => shape([[X - 60, 126], [X - 50, 136, X - 54, 144], [X - 112, 160, X - 92, 196], [X - 70, 224, X, 224], [X + 70, 224, X + 92, 196], [X + 112, 160, X + 54, 144], [X + 50, 136, X + 60, 126]]); P(); g.closePath(); fill('#22304f'); ink(GOLD, 1, 2); for (const y of [160, 168]) { shape([[X - 88, y + 6], [X, y + 20, X + 88, y + 6]]); ink(GOLD, 0.5, 1); } ell(X, 126, 60, 12); fill('#1d3660'); ink(GOLD, 1, 1.8); const b = 1 - c; for (let n = 0; n < 16; n++) { const [a, d] = RND[n], t = mod(now * (0.8 + d * 0.6) + a, 1), x = X - 46 + a * 92; ell(x, 126 + (d - 0.5) * 11, 7 * t * b, 3.4 * t * b); ink(LAMP, b * (1 - t * 0.6), 1.3); if (n % 2) mote(x + (a - 0.5) * 40 * t, 122 - Math.sin(Math.PI * t) * 42 * b, 2.2, LAMP, b); } for (let n = 0; n < 3; n++) smoke(X - 30 + n * 30, 104, 0.8 * b, now, n, 60);
      for (let n = 0; n < 9; n++) { const [a, d] = RND[n + 30]; mote(X - 44 + a * 88, 121 + d * 10, 1.4, LAMP, c); } glow(X, 118, 100, 60, GOLD, 0.55 * c); mind(X, 104, 8.6, now, { red: b, gold: c }); flames(X, 104, 8, 20 * b, b, now);
    },
    all({ s, now }) {
      field(214); const q = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 1.4, 1.8 + n * 1.4)), e = ramp(s, 4.6, 6.6), X = 200, Y = 170; tree(200, 226, 1.9, now, 1); mat(X, 224, 40, GOLD);
      // 左：放在地上的棍子；右：轻轻的话；前面：一碗静水
      at(70, 240, 0.05, () => { g.beginPath(); g.roundRect(-34, -4, 72, 7, 3); fill('#5a3a2c'); ink(ORA, 1, 1.4); }); glow(72, 240, 54, 24, GOLD, 0.6 * q[0]); dim(q[1], () => { for (const [n, x] of [292, 316, 340].entries()) flower(x, 236 - (n % 2) * 9, 8, '255,214,170'); say(276, 230, 0, 0.9, 60, GOLD, now, 0.4); }); bowl(200, 254, 1.7, 0); ell(200, 239, 21, 4.4); fill('#6f9be0'); ink(WHITE, 0.9, 1); glow(200, 240, 50, 22, GOLD, 0.6 * q[2]);
      const y = 206; cord(72, 236, 110, 190, X - 14, y, q[0], GOLD, 0.8, 1.6); cord(300, 230, 280, 190, X + 14, y, q[1], GOLD, 0.8, 1.6); cord(200, 236, 200, 228, X, y + 12, q[2], GOLD, 0.8, 1.6); glow(X, y, 90 + 110 * e, 70 + 60 * e, GOLD, 0.45 + 0.2 * e); mind(X, y, lerp(7.6, 10.5, e), now, { gold: lerp(0.4, 1, (q[0] + q[1] + q[2]) / 3) }); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; seg(X + Math.cos(t) * 17, y + Math.sin(t) * 17, X + Math.cos(t) * (17 + 13 * e), y + Math.sin(t) * (17 + 13 * e), GOLD, 0.85 * e, 1.2); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
