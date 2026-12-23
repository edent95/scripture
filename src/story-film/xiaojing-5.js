// 《孝经》第 5 章的画面：士怎样把侍奉父亲的爱和敬，用到母亲、君主身上，又怎样带去做官，守住祖先的祭祀。没有情节，只画经文说的关系。
// 士 = 蓝光，外面绕着父母给的橙线；父亲 = 橙，母亲 = 浅桃（旁边一架织机），祖先 = 橙；君主 = 紫；比他官位高、年纪大的人 = 嫩绿；百姓 = 蓝白。
// 爱 = 从他身上流过去的一束金线；敬 = 他低下来，对方上面立起一层层金弧（和第 2 章一样）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, ORA, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '这一等人是士', set: 'steps', dur: 6.5, p: {} },
  { at: '那份爱是一样的', set: 'love', dur: 7.5, p: {} },
  { at: '那份敬是一样的', set: 'bow', dur: 8, p: {} },
  { at: '对君主，用的是那份敬', set: 'split', dur: 7.5, p: {} },
  { at: '爱和敬两样都有的', set: 'both', dur: 7, p: {} },
  { at: '就是忠诚', set: 'loyal', dur: 8, p: {} },
  { at: '就是顺从', set: 'follow', dur: 8, p: {} },
  { at: '忠诚和顺从都不丢掉', set: 'climb', dur: 8, p: {} },
  { at: '才能保住自己的俸禄和官位', set: 'pay', dur: 7.5, p: {} },
  { at: '守住对祖先的祭祀', set: 'rite', dur: 8, p: {} },
  { at: '早起晚睡', set: 'day', dur: 8, p: {} },
  { at: '不要让生你的父母蒙羞', set: 'honour', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const SHI = '92,150,255', MOM = '255,204,186', MIN = '168,232,96', LORD = '84,214,206', WOOD = '#4a3d3a', WOODLINE = '222,184,146';
const RND = (() => { const r = seeded(521); return Array.from({ length: 400 }, () => r()); })();
const TREES = [[-50, 1.7], [-140, 1.4], [-250, 1.8], [-370, 1.4], [452, 1.7], [544, 1.4], [652, 1.8], [772, 1.5]];

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat } = props(K);
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const plain = (H) => { g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.4, R, H + n * n * 2.4, PALE, 0.13, 0.6); };
  /** 士：蓝光，外面一层父母给的橙线。gold 心里那份孝有多亮 */
  const who = (x, y, r, now, a = 1, gold = 0) => { light(x, y, r * 1.5, SHI, a); if (gold > 0.01) light(x, y, r * 0.6, GOLD, gold * a); const N = r > 4 ? 5 : 2; for (let n = 0; n < N; n++) { ell(x, y, r * 2.25, r * (0.55 + 0.5 * (n % 3)), (n * Math.PI) / N + now * 0.12); ink(ORA, 0.85 * a, r > 4 ? 1.1 : 0.7); } };
  /** 沿着一串点流过去的光 */
  const flow = (P, k, now, a = 0.85, w = 1.3, c = GOLD) => { if (k <= 0.03 || a <= 0.01) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const [x, y] = P[Math.floor((((now * 0.25 + P[0][0] * 0.013 + P[12][1] * 0.02) % 1) + 1) % 1 * (P.length - 1))]; light(x, y, 1.6, c, 0.95 * a); } };
  /** 爱：四道金线从 (x0,y0) 流到 (x1,y1) */
  const love = (x0, y0, x1, y1, k, now, a = 1, z = 1) => { for (let n = 0; n < 4; n++) { const e = Math.sign(x1 - x0) || 1; flow(bez(x0 + e * 5, y0 - 6, (x0 + x1) / 2 - e * 10 * z, Math.min(y0, y1) - (26 + n * 20) * z, x1 + e * (n * 3 - 4), y1 - 8, 26), k, now, a * (0.95 - n * 0.12), 1.5); } };
  /** 敬：对方上面立起来的三层金弧 */
  const dome = (x, y, k, r = 24, a = 1) => { for (let n = 0; n < 3; n++) { const q = cl(k * 3 - n * 0.7); if (q <= 0.02) continue; g.beginPath(); g.arc(x, y, r + n * r * 0.36, -Math.PI / 2 - 1.25 * q, -Math.PI / 2 + 1.25 * q); ink(GOLD, a * (1 - n * 0.24), 2 - n * 0.4); } };
  /** 他低下来的时候，脚下的一圈 */
  const low = (x, y, a) => { ell(x, y, 21, 5); ink(GOLD, 0.95 * a, 1.5); };
  const roof = (x, y, w, h) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.76, y - h * 0.24, x - w * 0.6, y - h); g.lineTo(x + w * 0.6, y - h); g.quadraticCurveTo(x + w * 0.76, y - h * 0.24, x + w, y); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); const N = Math.round(w / 6); for (let n = 1; n < N; n++) seg(lerp(x - w * 0.6, x + w * 0.6, n / N), y - h + 1, lerp(x - w * 0.97, x + w * 0.97, n / N), y - 1, PALE, 0.26, 0.6); seg(x - w * 0.62, y - h, x + w * 0.62, y - h, WOODLINE, 0.9, 2.2); };
  const lamp = (x, y, now, a = 1, h = 44) => { seg(x, y, x, y - h, GOLD, 0.95, 2); ell(x, y + 1, 10, 3.2); fill('#3a3524'); ink(GOLD, 0.9, 1); ell(x, y - h - 1, 9, 2.8); fill('#3a3524'); ink(GOLD, 0.95, 1); if (a > 0.02) { glow(x, y - h - 8, 60, 50, ORA, 0.5 * a); light(x, y - h - 8 + Math.sin(now * 7) * 0.4, 2.6, ORA, 0.95 * a); } };
  /** 织机：斜斜的架子，绷着经线，下面一截织好的布。底边中点在 (x, y) */
  const loom = (x, y, k = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    for (const e of [-1, 1]) { seg(e * 24, 0, e * 24, -62, WOODLINE, 1, 3); seg(e * 24, -30, e * 34, 0, WOODLINE, 0.9, 2); }
    for (let n = -9; n <= 9; n++) seg(n * 2.2, -58, n * 2.2, -24, LAMP, 0.55, 0.6); g.beginPath(); g.rect(-20, -26, 40, 18); fill('#6d4a52'); ink(MOM, 0.95, 1); for (let n = 0; n < 5; n++) { path([[-20 + n * 8, -13], [-16 + n * 8, -20], [-12 + n * 8, -13]]); ink(MOM, 0.8, 0.8); }
    for (const [q, w] of [[-60, 3.6], [-40, 2], [-7, 3.6]]) seg(-29, q, 29, q, WOODLINE, 1, w); });
  });
  /** 矮桌，上面几卷竹简 */
  const desk = (x, y, w = 60) => { rect(x - w / 2, y - 16, w, 4.5, WOOD, WOODLINE, 0.95, 1.1); for (const e of [-1, 1]) seg(x + e * (w / 2 - 5), y - 11, x + e * (w / 2 - 5), y, WOODLINE, 0.95, 2.4); for (const [dx, dy] of [[-10, 0], [10, 0], [0, -7]]) { g.beginPath(); g.roundRect(x + dx - 9, y - 23 + dy, 18, 7, 3); fill('#4a4330'); ink(GOLD, 0.95, 1); seg(x + dx - 4, y - 23 + dy, x + dx - 4, y - 16 + dy, GOLD, 0.7, 0.8); seg(x + dx + 4, y - 23 + dy, x + dx + 4, y - 16 + dy, GOLD, 0.7, 0.8); } };
  /** 一只敞口的大筐，里面的粮食堆到 k */
  const grain = (x, y, k, z = 1) => at(x, y, 0, () => { g.scale(z, z);
    if (k > 0.02) { g.beginPath(); g.moveTo(-21, -26); g.quadraticCurveTo(0, -26 - 38 * k, 21, -26); g.closePath(); fill('#8a6a2c'); ink(GOLD, 1, 1.3); for (let n = 0; n < 40; n++) { const px = (RND[n] - 0.5) * 38, top = 19 * k * (1 - (px / 21) ** 2), py = -26 - top * RND[n + 50] * 0.94; ell(px, py, 1.5, 1); fill('rgba(255,226,158,0.9)'); } }
    path([[-24, -27], [24, -27], [18, 0], [-18, 0]]); g.closePath(); fill('#2e2c3c'); ink(WOODLINE, 1, 1.4); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) { const w = 23 - r * 1.6, q = -w + (n * 2 * w) / 7, y0 = -23 + r * 6; seg(q + 1, y0 + (n + r) % 2 * 3, q + (2 * w) / 7 - 1, y0 + (n + r) % 2 * 3, WOODLINE, 0.6, 1.2); } });
  /** 祖先的木牌 */
  const tablet = (x, y, r, on) => { g.beginPath(); g.moveTo(x - r * 1.3, y); g.lineTo(x - r * 1.3, y - r * 2.8); g.quadraticCurveTo(x, y - r * 4.2, x + r * 1.3, y - r * 2.8); g.lineTo(x + r * 1.3, y); g.closePath(); fill('#5a4238'); ink(WOODLINE, 0.95, 1); light(x, y - r * 1.8, r * 0.8, ORA, 0.12 + 0.88 * on); };
  /** 士的家：剖开的一间木屋，比前几章的宫室矮小 */
  const home = (now, F = 226, warm = 0.3) => {
    sky(0.95); hills(F - 8, L, R, 0.9); ground(F); for (const [x, k] of TREES) tree(x, F + 4, k, now); for (const [x, k] of [[-196, 1.2], [600, 1.2], [-310, 1], [712, 1]]) hut(x, F + 4, k, 0.7);
    rect(22, 82, 356, F - 82, '#161f3a', PALE, 0.4, 0.8); glow(200, 170, 200, 100, ORA, warm); for (let y = 96; y < F; y += 13) seg(24, y, 376, y, PALE, 0.07, 0.6);
    rect(176, 98, 48, 40, '#0b1226', PALE, 0.7, 1); for (let n = 1; n < 6; n++) seg(176 + n * 8, 98, 176 + n * 8, 138, PALE, 0.5, 1);
    for (const x of [22, 378]) rect(x - 4, 82, 8, F - 82, WOOD, WOODLINE, 0.9, 1.1); rect(12, 76, 376, 8, WOOD, WOODLINE, 0.9, 1.1); roof(200, 76, 218, 46);
    path([[16, F], [384, F], [414, 266], [-14, 266]]); g.closePath(); fill('#18223f'); ink(PALE, 0.6, 1); for (let n = 1; n < 12; n++) seg(lerp(16, 384, n / 12), F, lerp(-14, 414, n / 12), 266, PALE, 0.18, 0.6);
  };

  return {
    steps({ s, now }) {
      const F = 226, on = (n) => ramp(s, 0.2 + n * 0.8, 1.2 + n * 0.8), me = ramp(s, 3, 4.6); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, k] of [[-50, 1.7], [-140, 1.4], [-250, 1.8], [-370, 1.4]]) tree(x, F + 4, k, now);
      // 前面讲过的三等人在左边，一级比一级低；第四级就是士，再往下是平地上的百姓
      [[10, 66, 92, KING, 0.33], [66, 122, 124, LORD, 0.32], [122, 178, 156, MIN, 0.3], [178, 262, 190, SHI, 0]].forEach(([x0, x1, y, c, k], n) => {
        const mine = n === 3, X = (x0 + x1) / 2; rect(x0, y, x1 - x0, F + 8 - y, ['#2a2850', '#203252', '#243650', '#22325f'][n], mine && me > 0.05 ? GOLD : PALE, 0.9, 1.3 + (mine ? me : 0)); for (let q = y + 9, m = 0; q < F + 6; q += 9, m++) { seg(x0 + 1, q, x1 - 1, q, PALE, 0.18, 0.6); for (let z = x0 + 6 + (m % 2) * 8; z < x1 - 2; z += 16) seg(z, q - 9, z, q, PALE, 0.13, 0.6); }
        if (!mine) { glow(X, y - 14, 46, 36, c, 0.5 * on(n)); hall(X, y, k); light(X, y - 13, 3.8, c, 0.3 + 0.7 * on(n)); } });
      for (const [x, k] of [[304, 0.95], [372, 1.05], [446, 1], [520, 1.1], [600, 1], [684, 1.1], [770, 1]]) hut(x, F + 4, k, 0.6); for (let n = 0; n < 26; n++) { const x = 282 + n * 21 + RND[n] * 9, y = 243 + RND[n + 30] * 15; light(x, y, 3.2, LAMP, 0.85); }
      glow(220, 166, 80, 64, GOLD, 0.7 * me); hut(243, 191, 0.7, me); mat(207, 186, 13); who(207, 168, 6.2, now, 0.35 + 0.65 * me); for (let n = 0; n < 2; n++) ring(207, 168, 19 + n * 5 + (1 - me) * 24, GOLD, me * (0.95 - n * 0.5), 1.6);
    },

    love({ s, now }) {
      home(now, 226, 0.3); const a = ramp(s, 0.2, 2.4), b = ramp(s, 2.8, 5.8), X = 200, Y = 240;
      desk(60, 224, 48); loom(330, 226, 0.95); mat(104, 232, 26); mat(280, 232, 26);
      glow(104, 208, 66, 50, ORA, 0.5); light(104, 210, 8, ORA, 1); glow(280, 208, 66, 50, GOLD, 0.6 * b); light(280, 210, 7.4, MOM, 0.6 + 0.4 * b);
      // 先是对父亲的那一束；同样的一束从父亲那边摆过去，落到母亲身上，不多不少还是四道
      love(X, Y, 104, 210, a, now); if (b > 0.01) { const t = Math.PI * (1 - b), x = 192 + Math.cos(t) * 88, y = 210 - Math.sin(t) * 74; if (b < 0.99) for (let n = 0; n < 4; n++) flow(bez(X, Y - 6, lerp(x, X, 0.5) + (n - 1.5) * 5, lerp(y, Y, 0.5) - 12 - n * 13, x + (n - 1.5) * 6, y, 26), 1, now, 0.95 - n * 0.12, 1.5); else love(X, Y, 280, 210, 1, now); }
      who(X, Y, 7.4, now, 1, 0.4 + 0.3 * b); mat(X, 262, 24);
    },

    bow({ s, now }) {
      const F = 208, a = ramp(s, 0.3, 1.8), go = ramp(s, 2.6, 5.4), b = ramp(s, 5.2, 7.2); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, k] of [[-60, 1.7], ...TREES.slice(1)]) tree(x, F + 2, k, now);
      // 左边是家，父亲坐在席上；右边是君主的朝廷
      rect(14, 130, 124, F - 130, '#141c36', PALE, 0.4, 0.8); glow(72, 178, 80, 54, ORA, 0.55); for (const x of [14, 138]) rect(x - 3, 130, 6, F - 130, WOOD, WOODLINE, 0.95, 1); roof(76, 130, 80, 32); mat(64, F - 5, 26); light(64, F - 26, 7.6, ORA, 1); dome(64, F - 24, a, 16);
      glow(322, 168, 90, 70, KING, 0.55); hall(322, F + 4, 0.92); light(322, F - 34, 7.6, KING, 1); dome(322, F - 32, b, 16);
      // 他低到同一条线上：在家是这么低，在朝廷也是这么低
      const x = lerp(110, 262, go), up = Math.sin(Math.PI * go), y0 = 246, y = lerp(lerp(206, y0, a), y0 - 34, up);
      path([[-10, 258], [410, 258]]); g.setLineDash?.([4, 5]); ink(GOLD, 0.35 + 0.35 * b, 1.1); g.setLineDash?.([]);
      low(110, 258, a); if (go > 0.1) { who(110, y0, 6.8, now, 0.32); for (let n = 1; n < 14; n++) { const t = n / 14; if (t < go) { ell(lerp(110, 262, t), y0 - 34 * Math.sin(Math.PI * t), 1.5, 1.5); fill(`rgba(${SHI},0.9)`); } } }
      low(262, 258, b); who(x, y, 7, now, 1, 0.5);
    },

    split({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 1.8), a = ramp(s, 1.8, 4), b = ramp(s, 3.6, 6), X = 200, Y = 238; sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of TREES) tree(x, F + 4, q, now);
      loom(40, F + 4, 0.95); mat(92, F + 12, 26); glow(92, 198, 66, 50, GOLD, 0.6 * a); light(92, F - 10, 7.6, MOM, 0.55 + 0.45 * a);
      glow(322, 172, 86, 66, KING, 0.5); hall(322, F + 4, 0.9); light(322, F - 34, 7.6, KING, 0.55 + 0.45 * b);
      // 他心里：侍奉父亲的那份心，爱和敬都在里面。爱分去左边，敬分去右边
      glow(X, 92, 74, 66, GOLD, 0.4 * k); for (let n = 0; n < 3; n++) { ell(X + (n - 1) * 1.5, 158 + n * 17, 3.4 - n * 0.7, 3.4 - n * 0.7); ink(GOLD, 0.8 * k, 1.2); } g.setLineDash?.([4, 5]); ring(X, 92, 54, GOLD, 0.95 * k, 1.5); g.setLineDash?.([]); light(X + 16, 100, 8.4, ORA, k); dome(X + 16, 102, k, 18); for (let n = 0; n < 3; n++) flow(bez(X - 30, 114, X - 14, 92 - n * 9, X + 6, 94, 26), k, now, 0.95 - n * 0.15, 1.4); light(X - 32, 118, 3.6, SHI, k);
      for (let n = 0; n < 4; n++) flow(bez(X - 48, 108, 118 - n * 5, 96 + n * 12, 92 + (n - 1.5) * 5, F - 20, 30), a, now, 0.95 - n * 0.1, 1.5);
      if (b > 0.01) { const t = ramp(b, 0, 0.75); if (t < 0.98) dome(lerp(X + 14, 322, t), lerp(100, F - 32, t) - 26 * Math.sin(Math.PI * t), 1, lerp(14, 16, t)); else dome(322, F - 32, 1, 16); for (let n = 0; n < 4; n++) flow(bez(X + 50, 98 - n * 4, 292 + n * 5, 84 + n * 7, 322 + (n - 1.5) * 9, F - 62 + Math.abs(n - 1.5) * 3, 30), ramp(b, 0, 0.8), now, 0.95 - n * 0.1, 1.5); }
      mat(X, Y + 20, 24); who(X, Y, 7.2, now, 1, 0.5);
    },

    both({ s, now }) {
      home(now, 226, 0.35); const a = ramp(s, 0.2, 2.8), b = ramp(s, 2.8, 5.2), c = ramp(s, 5, 6.6), X = 200, y = lerp(236, 250, b);
      glow(X, 178, 150, 96, GOLD, 0.25 * a + 0.3 * b + 0.25 * c); for (const [w, q, h] of [[78, 226, 12], [62, 214, 12]]) { rect(X - w, q - h, w * 2, h, '#26345a', GOLD, 0.85, 1.2); for (let z = -w + 8; z < w; z += 12) seg(X + z, q - h + 3, X + z, q - 2, PALE, 0.25, 0.6); } mat(X, 196, 40); desk(66, 228, 54); lamp(336, 234, now);
      light(X, 174, 9.6, ORA, 1); dome(X, 176, b, 27);
      // 爱从两边流上去，敬在上面立起来，两样都给了父亲
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) flow(bez(X + e * 8, y - 4, X + e * (104 + n * 17), y - 18 - n * 4, X + e * 12, 176 - n * 3, 28), a, now, 0.98 - n * 0.16, 1.7);
      if (b > 0.02) low(X, 265, b); who(X, y, 7.6, now, 1, 0.5 + 0.4 * c);
    },

    loyal({ s, now }) {
      const H = 124, k = ramp(s, 0.6, 6), on = ramp(s, 5.6, 7.4); sky(1); hills(H, L, R, 1); plain(H);
      for (const [x, y, z] of [[150, 140, 0.7], [362, 206, 1.4], [388, 146, 0.7], [30, 146, 0.8], [-60, 176, 1.3], [-170, 148, 0.9], [-290, 190, 1.6], [470, 200, 1.6], [580, 150, 1], [690, 190, 1.6], [790, 150, 1]]) tree(x, y, z, now);
      const P = [...bez(104, 246, 214, 258, 244, 208, 30), ...bez(244, 208, 262, 176, 262, 134, 30).slice(1)], w = (y) => lerp(4, 17, (y - 134) / 116);
      g.beginPath(); P.forEach(([x, y], n) => (n ? g.lineTo(x - w(y), y - w(y) * 0.3) : g.moveTo(x - w(y), y - w(y) * 0.6))); for (let n = P.length - 1; n >= 0; n--) g.lineTo(P[n][0] + w(P[n][1]), P[n][1] + w(P[n][1]) * 0.5); g.closePath(); fill('#26325c'); ink(PALE, 0.6, 1);
      glow(262, 104, 90 + 20 * on, 60 + 14 * on, KING, 0.55); glow(262, 104, 80, 56, GOLD, 0.5 * on); hall(262, 136, 0.84); light(262, 101, 6.6, KING, 1);
      // 左前方是家，父母坐在里面。那份孝心是一根金线，从家里一路牵到君主跟前，没有断过
      glow(64, 214, 90, 60, ORA, 0.6); rect(18, 186, 92, 60, '#141c36', PALE, 0.4, 0.8); for (const x of [18, 110]) rect(x - 3, 186, 6, 62, WOOD, WOODLINE, 0.95, 1.1); roof(64, 186, 64, 30); mat(60, 242, 26); light(48, 222, 7, ORA, 1); light(72, 223, 6.4, MOM, 1);
      const m = Math.max(1, Math.round(k * (P.length - 1))), [x, y] = P[m], z = lerp(0.55, 1, (y - 134) / 112); path([[60, 214], [84, 226], ...P.slice(0, m + 1)]); ink(GOLD, 1, 2.2); if (on > 0.02) seg(262, 134, 262, lerp(134, 101, on), GOLD, 1, 2.2);
      for (let n = 0; n < 5; n++) { const q = Math.floor(((now * 0.09 + n / 5) % 1) * m); light(...P[q], 1.8, GOLD, 0.95); }
      if (on > 0.02) ring(262, 101, 14, GOLD, on, 1.5); glow(x, y - 9, 44 * z, 36 * z, GOLD, 0.6); who(x, y - 9 * z, 7.4 * z, now, 1, 0.9);
    },

    follow({ s, now }) {
      const Y = (x) => 232 - 0.2 * (x - 60) - 7 * Math.sin((x - 40) * 0.016), go = ramp(s, 2.4, 6.4), a = ramp(s, 0.2, 1.8), b = ramp(s, 5, 7.4); sky(1); hills(150, L, R, 1); g.fillStyle = LAND; g.fillRect(L, 150, R - L, 500); for (let n = 1; n < 8; n++) seg(L, 150 + n * n * 2.6, R, 150 + n * n * 2.6, PALE, 0.13, 0.6);
      for (const [x, y, z] of [[176, 158, 1], [236, 154, 0.8], [-60, 190, 1.5], [-170, 180, 1.3], [-300, 200, 1.6], [452, 156, 1], [560, 150, 0.8], [690, 156, 1]]) tree(x, y, z, now);
      const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, Y(x) + 10]); path(pts); ink(PALE, 0.6, 27); path(pts); ink('38,50,92', 1, 24.5);
      // 在家：走在哥哥后面。出门：走在官位高、年纪大的人后面，踩着同一条路
      hall(322, 158, 0.72); hut(44, 190, 1.5, 1); const bx = 104, me = lerp(58, 188, go), lead = (n) => 246 + n * 55 + Math.min(0, (go - 1) * 60);
      glow(bx, Y(bx) - 6, 40, 34, GOLD, 0.35 * a); light(bx, Y(bx) - 7, 8.4, '176,208,255', 1); for (let n = 0; n < 5; n++) { ell(bx, Y(bx) - 7, 15, 15 * (0.25 + 0.22 * (n % 3)), (n * Math.PI) / 5 + now * 0.12); ink(ORA, 0.85, 1); } dome(bx, Y(bx) - 6, a, 19, 0.95);
      path(pts.filter(([x]) => x > 58 && x < lead(2) - 6)); g.setLineDash?.([2, 6]); ink(GOLD, 0.8 * ramp(s, 1.8, 3), 2); g.setLineDash?.([]);
      for (let n = 0; n < 3; n++) { const x = lead(n), y = Y(x) - 9 - n * 2; glow(x, y, 44, 36, GOLD, 0.5 * b); light(x, y, 7.6 + n * 0.9, MIN, 0.95); dome(x, y + 1, cl(b * 2 - n * 0.4), 15 + n * 1.6, 0.95); }
      const hop = Math.sin(Math.PI * go) * 26; who(me, Y(me) + 4 + (go > 0 && go < 1 ? hop * 0.7 : 0), 6.8, now, 1, 0.5); low(me, Y(me) + 17 + hop * 0.7, 0.5 + 0.5 * b);
    },

    climb({ s, now }) {
      const N = 9, k = cl((s - 0.4) / 6), top = 146, X = (n) => 18 + n * 22, YY = (n) => 250 - ((250 - top) * n) / N, i = Math.min(N, Math.floor(k * N)), f = ease(k * N - i), x = i >= N ? 226 : lerp(X(i) + 4, X(i + 1) + 4, f), y = (i >= N ? top : lerp(YY(i), YY(i + 1), f)) - 17 - (i >= N ? 0 : Math.sin(Math.PI * f) * 5); sky(1); hills(232, L, R, 1); ground(250);
      for (const [q, z] of TREES.slice(0, 4)) tree(q, 254, z, now); glow(334, top - 32, 96, 74, KING, 0.6); hall(334, top + 2, 0.86); for (const [q, z] of [[442, 1.4], [540, 1.7], [650, 1.4], [760, 1.6]]) tree(q, top + 2, z, now); light(334, top - 33, 7, KING, 1);
      const P = [[X(0) + 12, 250]]; for (let n = 1; n <= N; n++) P.push([X(n) - 8, YY(n - 1)], [X(n) - 8, YY(n)]); path([...P, [R, top], [R, 250], [X(0) + 12, 250]]); g.closePath(); fill('#1c2850'); path([...P, [R, top]]); ink(PALE, 0.95, 1.5); for (let n = 1; n <= N; n++) { for (let q = YY(n) + 11; q < 250; q += 11) seg(X(n) - 8, q, n === N ? R : X(n + 1) - 8, q, PALE, 0.13, 0.6); if (n <= i) { seg(X(n) - 7, YY(n), n === N ? 242 : X(n + 1) - 8, YY(n), GOLD, 0.95, 2.2); } }
      // 忠诚（圆圈）和顺从（一层层的弧）一左一右跟着他；中途飘开过，橙线牵着，又回来了，一样都没掉
      const slip = Math.sin(Math.PI * ramp(s, 1.4, 4.6)), A = [x - 24 - slip * 20, y - 24 + slip * 16 + Math.sin(now * 1.6) * 1.5], B = [x + 22 + slip * 6, y - 26 - slip * 24 + Math.sin(now * 1.6 + 1.4) * 1.5];
      for (const [q, z] of [A, B]) { glow(q, z, 40, 36, GOLD, 0.7); const C = bez(x, y - 4, (x + q) / 2, lerp(y, z, 0.5) + 9, q, z, 16); path(C); ink(GOLD, 1, 1.8); light(q, z, 5.6, GOLD, 1); } ring(...A, 11, GOLD, 1, 1.7); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(B[0], B[1] + 2, 11 + n * 5, -Math.PI * 0.88, -Math.PI * 0.12); ink(GOLD, 1 - n * 0.3, 1.7); }
      who(x, y, 7.6, now, 1, 0.35);
    },

    pay({ s, now }) {
      const F = 218, k = ramp(s, 0.2, 3.6), a = ramp(s, 2.4, 4.2), c = ramp(s, 4, 6.8); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of TREES) tree(x, F + 4, q, now);
      // 左边是俸禄：一筐筐粮食倒满；右边是官位：衙署里他坐的那个位子
      // 一道金圈贴着地合拢，把两样都围在里面：后半圈在屋子后面，前半圈在前面
      const loop = (a0, a1) => { for (let n = 0; n < 2; n++) { if (c < 0.02) return; const lo = Math.max(0, Math.PI / 2 - Math.PI * c), hi = Math.min(a1, Math.PI / 2 + Math.PI * c); g.beginPath(); if (a0) { const q = cl(c * 2 - 1) * (Math.PI / 2); if (q <= 0) return; g.ellipse(200, 232, 190 + n * 7, 34 + n * 4, 0, Math.PI, Math.PI + q); g.moveTo(390 + n * 7, 232); g.ellipse(200, 232, 190 + n * 7, 34 + n * 4, 0, 0, -q, true); } else g.ellipse(200, 232, 190 + n * 7, 34 + n * 4, 0, lo, hi); ink(GOLD, 0.95 - n * 0.5, 2.6 - n * 1.2); } };
      loop(Math.PI, TAU); glow(104, 190, 100, 70, GOLD, 0.2 + 0.4 * k); [[62, F + 2, 0], [104, F + 2, 0.24], [146, F + 2, 0.48], [82, F + 26, 0.12], [126, F + 26, 0.36]].forEach(([x, y, d], n) => { const q = ramp(k, d, d + 0.5); if (q > 0.01 && q < 0.99) for (let m = 0; m < 16; m++) { const v = (now * 1.1 + RND[n * 16 + m]) % 1; ell(x + (RND[m + n * 7] - 0.5) * 9, lerp(96, y - 30, v), 1.5, 2); fill(`rgba(255,226,158,${0.9 * Math.sin(Math.PI * v)})`); } grain(x, y, q, n > 2 ? 0.95 : 0.86); });
      rect(216, 118, 144, F - 118, '#141c36', PALE, 0.4, 0.8); glow(288, 180, 90, 60, GOLD, 0.2 + 0.4 * a); for (let n = 0; n < 9; n++) rect(228 + n * 13.6, 130, 11, 26, '#4a4330', GOLD, 0.55, 0.8); for (const x of [216, 360]) rect(x - 4, 118, 8, F - 118, '#2a3960', PALE, 0.95, 1.1); rect(204, F - 2, 168, 9, '#26345a', PALE, 0.95, 1.1); roof(288, 118, 96, 38); lamp(344, F - 2, now, 1, 36); mat(284, F - 7, 26); desk(284, F + 14, 62);
      who(284, F - 27 - (1 - a) * 6, 7.4, now, 0.35 + 0.65 * a, 0.5);
loop(0, Math.PI);
    },

    rite({ s, now }) {
      const F = 226, put = ramp(s, 0.4, 2.8), up = ramp(s, 2.6, 7.2); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of [[34, 1.5], [366, 1.5], ...TREES]) tree(x, F + 4, q, now);
      rect(92, 148, 216, F - 148, '#161d36', PALE, 0.4, 0.8); glow(200, 190, 120, 70, ORA, 0.25 + 0.4 * up); for (const x of [92, 308]) rect(x - 4, 148, 8, F - 148, WOOD, WOODLINE, 0.95, 1.1); rect(80, F - 2, 240, 8, '#26345a', PALE, 0.95, 1.1); roof(200, 148, 134, 38);
      // 一筐俸禄粮食变成供桌上的饭，热气往上走，一代一代的祖先都亮了
      grain(122, F - 2, 0.9 - 0.25 * put, 0.72); rect(156, 206, 104, 5, WOOD, GOLD, 0.95, 1.2); for (const x of [162, 254]) seg(x, 211, x, F - 2, GOLD, 0.95, 2.4); lamp(288, F - 2, now, 1, 34); [180, 208, 236].forEach((x, n) => tablet(x, 188, 5, ramp(s, 2.6 + n * 0.3, 3.6 + n * 0.3))); rect(168, 188, 80, 4, WOOD, WOODLINE, 0.95, 1); for (const x of [174, 242]) seg(x, 192, x, 206, WOODLINE, 0.9, 2);
      { const x = lerp(128, 208, put), y = lerp(198, 206, put) - Math.sin(Math.PI * put) * 22; seg(x, y - 5, x, y, GOLD, 1, 4); g.beginPath(); g.moveTo(x - 11, y - 11); g.quadraticCurveTo(x, y - 24, x + 11, y - 11); g.closePath(); fill('#8a6a2c'); ink(GOLD, 1, 1); g.beginPath(); g.moveTo(x - 14, y - 11); g.quadraticCurveTo(x - 9, y - 3, x, y - 3); g.quadraticCurveTo(x + 9, y - 3, x + 14, y - 11); g.closePath(); fill('#3a5148'); ink(GOLD, 1, 1.3); }
[[88, 3, 46, 5], [60, 4, 42, 4.2], [34, 5, 38, 3.4]].forEach(([y, m, gap, r], row) => { const on = cl(up * 3.6 - row - 0.4); glow(200, y, m * gap * 0.62, 26, ORA, 0.32 * on); for (let n = 0; n < m; n++) { const x = 200 + (n - (m - 1) / 2) * gap; if (row) for (const e of [-1, 1]) { const b = n + (e - 1) / 2; if (b >= 0 && b < m - 1) seg(x, y, 200 + (b - (m - 2) / 2) * (gap + 4), y + (row === 1 ? 28 : 26), ORA, 0.12 + 0.5 * on, 1); } light(x, y, r, ORA, 0.3 + 0.7 * on); } });
      for (const e of [-1, 0, 1]) { const M = []; for (let q = 0; q < 20; q++) M.push([208 + e * 4 + Math.sin(q * 0.7 + now * 2 + e) * 2.2, 184 - q * 1.9]); path(part(M, ramp(s, 2.6, 4))); ink(LAMP, 0.55 * ramp(s, 2.6, 3.4), 1); }
      const low0 = ramp(s, 2.6, 4); glow(200, 252, 70, 40, GOLD, 0.6 * up); low(200, 265, low0); who(200, lerp(242, 252, low0), 7.2, now, 1, 0.5);
    },

    day({ s, now }) {
      const F = 214, t = cl(s / 7.4), dy = Math.sin(Math.PI * cl((t - 0.16) / 0.52)), sun = cl((t - 0.16) / 0.52), night = ramp(t, 0.68, 0.8), up = ramp(t, 0.24, 0.32) * (1 - ramp(t, 0.6, 0.68)), eve = ramp(t, 0.6, 0.66) * (1 - ramp(t, 0.8, 0.9)); sky(cl(1 - dy * 0.95)); dawn(0.9 * dy);
      // 天没亮，全村只有他的灯先亮；白天大家都出来；夜深了家家熄灯，他的灯还亮着
      if (sun > 0 && sun < 1) { const a = Math.PI * (1.03 + sun * 0.94), x = 200 + Math.cos(a) * 172, y = 214 + Math.sin(a) * 172; glow(x, y, 90, 90, ORA, 0.7); ell(x, y, 14, 14); fill('#ffd79a'); ink(GOLD, 1, 1.4); for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU + now * 0.1; seg(x + Math.cos(q) * 19, y + Math.sin(q) * 19, x + Math.cos(q) * 26, y + Math.sin(q) * 26, GOLD, 0.9, 1.4); } }
      moon(74, lerp(86, 48, night), night); hills(F - 10, L, R, 1); ground(F); for (const [x, y, k] of [[8, 0, 1.3], [392, 0, 1.3], ...TREES.map(([x, k]) => [x, 0, k])]) tree(x, F + y, k, now);
      const lit = 0.9 * eve; for (const [x, y, k] of [[56, F + 4, 1], [344, F + 4, 1], [40, 262, 1.15], [360, 262, 1.15], [-94, 240, 1.2], [494, 240, 1.2], [-190, 222, 1], [600, 222, 1], [-300, 250, 1.2], [704, 250, 1.2], [-390, 222, 1], [800, 222, 1]]) { hut(x, y, k, lit); if (up > 0.02) for (const e of [-1, 1]) light(x + e * 38 * k, y + 4, 3.2, LAMP, 0.9 * up); }
      const on = 1 - 0.55 * dy; glow(200, 180, 150, 96, ORA, 0.6 * on); rect(118, 132, 164, 92, '#17203c', PALE, 0.5, 0.9); g.save(); g.beginPath(); g.rect(118, 132, 164, 92); g.clip(); glow(236, 178, 150, 90, GOLD, 0.95 * on); g.restore(); for (const x of [118, 282]) rect(x - 4, 132, 8, 92, WOOD, WOODLINE, 0.95, 1.1); rect(106, 224, 188, 8, '#26345a', PALE, 0.95, 1.1); roof(200, 132, 108, 38);
      rect(130, 206, 36, 10, '#3a3a5c', PALE, 0.9, 1); rect(130, 201, 11, 6, '#5a4a5c', MOM, 0.8, 0.9); for (const x of [133, 163]) seg(x, 216, x, 224, WOODLINE, 0.9, 2); lamp(262, 223, now, 0.4 + 0.6 * on, 46); desk(216, 224, 58);
      const rise = ramp(s, 0.1, 1); who(lerp(150, 214, rise) + Math.sin(now * 3) * 1.4 * rise, lerp(196, 190, rise) - Math.sin(Math.PI * rise) * 8, 7, now, 1, 0.3);
    },

    honour({ s, now }) {
      const F = 176, k = ramp(s, 2.6, 6), sh = ramp(s, 0, 2) * (1 - k); sky(1); hills(F - 10, L, R, 1); plain(F); for (const [x, q] of [[52, 1.6], [348, 1.6], ...TREES]) tree(x, F + 4, q, now); for (const [x, q] of [[-96, 1.1], [500, 1.1], [-310, 1.1], [712, 1.1]]) hut(x, F + 4, q, 0.6);
      // 生他的父母坐在家门里；他走在外面的路上，橙线从父母那里一直连到他身上
      path([[186, F + 8], [214, F + 8], [262, 320], [138, 320]]); g.closePath(); fill('#26325c'); ink(PALE, 0.6, 1);
      rect(116, 96, 168, F - 96, '#161d36', PALE, 0.4, 0.8); glow(200, 142, 130, 80, GOLD, 0.7 * k); for (const x of [116, 284]) rect(x - 4, 96, 8, F - 96, WOOD, WOODLINE, 0.95, 1.1); rect(104, F - 2, 192, 9, '#26345a', PALE, 0.95, 1.1); roof(200, 96, 112, 38); mat(200, F - 8, 44);
      const lum = 1 - 0.72 * sh; light(180, 146, 9, ORA, lum); light(221, 147, 8.4, MOM, lum); if (k > 0.02) for (const [x, y] of [[180, 146], [221, 147]]) for (let n = 0; n < 14; n++) { const q = (n / 14) * TAU + now * 0.08; seg(x + Math.cos(q) * 14, y + Math.sin(q) * 14, x + Math.cos(q) * (14 + 6 * k), y + Math.sin(q) * (14 + 6 * k), GOLD, k, 1.4); }
      const Y = 246; for (const [x, e] of [[180, -1], [221, 1]]) for (let n = 0; n < 3; n++) { const C = bez(x, 156, 200 + e * (34 + n * 13), 200, 200 + e * 5, Y - 5, 26); path(C); ink(ORA, 0.85 - n * 0.15, 1.4); if (k > 0.02) { const v = (now * 0.22 + n / 3) % 1, [a, b] = C[Math.floor((1 - v) * 26)]; light(a, b, 2, GOLD, k); } }
      // 丢脸的事像一片灰影，罩到父母身上；他把事做好，影子就散到两边去
      if (sh > 0.01) for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (RND[n] * 78 + k * 120) + Math.sin(now * 0.5 + n) * 5, y = 116 + RND[n + 40] * 46; glow(x, y, 48, 26, '70,72,88', 0.75 * sh); ell(x, y, 26, 8 + RND[n + 9] * 5, 0, Math.PI, TAU); ink('150,154,176', 0.4 * sh, 1); }
      glow(200, Y, 80, 54, GOLD, 0.2 + 0.6 * k); who(200, Y, 8, now, 1, 0.1 + 0.9 * k); if (k > 0.02) low(200, Y + 17, k);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
