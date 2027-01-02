// 《孝经》第 15 章的画面：什么都听父亲的，算不算孝？不算。看到不对就要当面劝住。没有情节，只画经文说的关系。
// 孔子 = 金；曾子、做儿女的 = 蓝白；父亲 = 橙；天子 = 紫；诸侯 = 青；大夫与臣子 = 嫩绿；士 = 蓝；朋友、家臣 = 蓝白。
// 不义的事 = 地上一个暗红的坑；父亲的命令 = 橙色的直线；劝阻的话 = 一道道金弧。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RED } from './classic-of-filial-piety-kit.js';
import { LORD, MIN, RND, TREES, WOOD, WOODLINE, tools } from './classic-of-filial-piety-14.js';

export const BEATS = [
  { at: '这些道理，我已经听您讲过了', set: 'class', dur: 7, p: { four: 1 } },
  { at: '一切都听从父亲的命令', set: 'class', dur: 8, p: { ask: 1 } },
  { at: '这是什么话！这是什么话', set: 'class', dur: 6.5, p: { ask: 1, no: 1 } },
  { at: '天子身边有七个敢直言劝阻的臣子', set: 'seven', dur: 7.5, p: {} },
  { at: '也不会丢掉天下', set: 'chariot', dur: 8, p: {} },
  { at: '也不会丢掉国家', set: 'city', dur: 8, p: {} },
  { at: '也不会丢掉家业', set: 'estate', dur: 8, p: {} },
  { at: '他就不会失去好名声', set: 'friend', dur: 8, p: {} },
  { at: '他就不会陷进不义的事里', set: 'father', dur: 8, p: {} },
  { at: '儿女不可以不劝阻父亲', set: 'son', dur: 7.5, p: {} },
  { at: '臣子不可以不劝阻君主', set: 'court', dur: 7.5, p: {} },
  { at: '所以，碰到不义的事就要劝阻', set: 'all', dur: 8, p: {} },
  { at: '又怎么能算孝呢', set: 'two', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { class: { four: 0, ask: 0, no: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, light, path, ring, seg, sky, spokes } = K;
  const { glow, ground, dim, bez, tree, hut, hall, mat, rect, plain, who, king, elders, flow, care, dome, low, open, room, lamp, dais, roll, steps, say, grain, wrong } = tools(K);
  const dad = (x, y, r, a = 1) => { glow(x, y, r * 6, r * 5, ORA, 0.35 * a); light(x, y, r, ORA, a); };
  /** 父亲的命令：从他身上直直伸到孩子身上的橙线 */
  const order = (x0, y0, x1, y1, a, now) => { if (a <= 0.02) return; for (let n = -1; n <= 1; n++) { seg(x0, y0 + n * 4, x1, y1 + n * 4, ORA, 0.9 * a, 1.3); const q = (now * 0.5 + n * 0.3 + 1) % 1; light(lerp(x0, x1, q), lerp(y0, y1, q) + n * 4, 1.6, ORA, a); } };
  /** 名声：头上的一圈金光 */
  const fame = (x, y, r, a, now) => { if (a <= 0.02) return; glow(x, y, r * 3.4, r * 3, GOLD, 0.55 * a); ring(x, y, r, GOLD, a, 2); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + now * 0.08; seg(x + Math.cos(t) * r * 1.35, y + Math.sin(t) * r * 1.35, x + Math.cos(t) * r * (1.7 + (n % 2) * 0.25), y + Math.sin(t) * r * (1.7 + (n % 2) * 0.25), GOLD, 0.9 * a, 1.3); } };
  /** 马车：两匹马、车厢、伞盖、大轮子。原点在车轮着地处 */
  const chariot = (x, y, k, turn, now, run, gold) => at(x, y, 0, () => { const f = Math.abs(turn) < 0.12 ? 0.12 * (turn < 0 ? -1 : 1) : turn; g.scale(k * f, k); const t = now * 6 * run + 0.6;
    seg(8, -22, 78, -30, WOODLINE, 1, 2.6); horse(98, -3, 0.78, t + 1.1, 0.75, ['#1d2947', PALE, '226,104,80']); horse(90, 1, 0.82, t, 1);
    path([[-22, -44], [16, -44], [20, -20], [-24, -20]]); g.closePath(); fill('#352c44'); ink(GOLD, 1, 1.5); for (let n = -14; n < 16; n += 7) seg(n, -42, n, -22, GOLD, 0.5, 0.8); seg(-3, -44, -3, -92, WOODLINE, 1, 2); g.beginPath(); g.moveTo(-34, -86); g.quadraticCurveTo(-3, -108, 28, -86); g.closePath(); fill('#3a2f66'); ink(KING, 1, 1.4); for (let n = -2; n <= 2; n++) seg(-3, -96, -3 + n * 13, -86, KING, 0.6, 0.8);
    spokes(-2, -17, 17, now * 3 * run); g.scale(Math.sign(f), 1); king(Math.sign(f) * -3, -60, 8, now, gold); });

  return {
    class({ s, now, p, B }) {
      const F = 214, shake = B.p.no ? Math.sin(now * 26) * 2.2 * (1 - ramp(s, 1.6, 3)) * ramp(s, 0, 0.3) : 0; room(now, { win: false, warm: 0.3 }); lamp(356, F + 4, now, 1, 46); at(shake, 0, 0, () => { roll(300, F + 8, 1.1); roll(326, F + 9, 1.1); roll(313, F + 1, 1.1); });
      mat(116, 244, 26); mat(262, 244, 28);
      // 已经听过的四样：爱、敬、安心、扬名
      dim(p.four * (1 - p.ask), () => [76, 158, 240, 322].forEach((x, n) => { const q = B.p.ask ? 1 : ramp(s, 0.3 + n * 1.2, 1.5 + n * 1.2), y = 136; if (q <= 0.02) return; g.save(); dim(q, () => { glow(x, y, 50, 46, GOLD, 0.3); g.translate(x, y); g.scale(1.18, 1.18); g.translate(-x, -y); ring(x, y, 33, GOLD, 0.9, 1.4); if (n === 0) { care(x - 14, y + 11, x + 13, y + 10, 1, now, 16, 3, 1, 1.3); who(x - 16, y + 11, 4.6, now); elders(x + 13, y + 11, 4, 1, 2.6); } if (n === 1) { dome(x, y + 1, 1, 12); dad(x, y + 2, 5); low(x, y + 20, 1, 9); who(x, y + 15, 4.2, now); } if (n === 2) { hut(x, y + 13, 0.72, 1); elders(x, y + 21, 3.6, 1, 2.8); } if (n === 3) { fame(x, y - 4, 7, 1, now); who(x, y - 4, 3.6, now, { gold: 1 }); for (const e of [-18, -9, 0, 9, 18]) light(x + e, y + 20 - Math.abs(e) * 0.2, 2.2, LAMP, 0.9); } }); g.restore(); }));
      // 他问的那件事：父亲指哪里，孩子就跟到哪里，前面是个坑也跟
      const ask = B.p.no ? 1 : ramp(s, 0, 1.2) * p.ask, crack = B.p.no ? ramp(s, 0.5, 3.6) : 0; if (p.ask > 0.02) {
        const u = B.p.no ? 1 : ramp(s, 1, 6.8), X = 190, Y = 134, pos = (v) => [X - 62 + 88 * cl(v), Y + 4 + Math.sin(cl(v) * 9) * 13]; const draw = () => { ell(X, Y, 98, 43); fill('#0e1630'); ink(LAMP, 0.95 * ask, 1.6); wrong(X + 62, Y + 14, 19, now, ask); const [ax, ay] = pos(u), [bx, by] = pos(u - 0.42), P = []; for (let n = 0; n <= 30; n++) P.push(pos((u - 0.42) * (n / 30))); steps(P, u > 0.45 ? 1 : 0, 0.8, ORA); order(ax, ay, bx, by, ask, now); dad(ax, ay, 6.4, ask); who(bx, by, 5.4, now, { a: ask }); };
        if (crack <= 0.01) { dim(ask, draw); for (const [x, y, r] of [[122, 214, 2.4], [130, 200, 3.4], [140, 186, 4.6]]) { ell(x, y, r, r); ink(LAMP, ask, 1.2); } }
        else for (const [dx, dy, r, cx0, cy0, cx1, cy1] of [[-34, 14, -0.2, 60, 60, 160, 260], [-2, -26, 0.09, 160, 60, 226, 134], [6, 22, -0.1, 160, 134, 226, 260], [40, 6, 0.22, 226, 60, 330, 260]]) { g.save(); const mx = (cx0 + cx1) / 2; g.translate(mx + dx * crack, Y + dy * crack); g.rotate(r * crack); g.translate(-mx, -Y); g.beginPath(); g.rect(cx0, cy0, cx1 - cx0, cy1 - cy0); g.clip(); dim(1 - 0.72 * crack, draw); g.restore(); } }
      // 连说两遍：两阵金光从老师身上冲出去
      if (B.p.no) for (const [t0, r1] of [[0.1, 124], [1.5, 84]]) { const q = ramp(s, t0, t0 + 2.2); if (q > 0.01) for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(262, 226, Math.max(1, r1 * q - n * 7), Math.PI * 1.02, Math.PI * 1.98); ink(GOLD, 0.95 - n * 0.22, 2.4 - n * 0.4); } }
      who(116, 230, 7.6, now, { gold: 0.2 }); low(116, 247, p.no, 20); const big = B.p.no ? 1 + 0.35 * ramp(s, 0, 0.6) : 1; glow(262, 228, 70, 60, GOLD, 0.5); light(262, 228, 9 * big, GOLD, 1); if (!B.p.no) say(116, 230, -0.5, B.p.ask ? 0.8 : 0.5, now, 40, LAMP);
    },

    seven({ s, now }) {
      const F = 214; room(now, { wood: false, win: false, warm: 0.15 }); glow(200, 140, 120, 80, KING, 0.5); dais(200, 160, 44, 5, 11, 12); mat(200, 156, 26);
      // 天子坐在最高处，下面七个臣子，一个接一个抬头说话
      const k = (n) => ramp(s, 0.6 + n * 0.62, 1.8 + n * 0.62); [[56, 226], [92, 246], [142, 256], [200, 258], [258, 256], [308, 246], [344, 226]].forEach(([x, y], n) => { const q = k(n); mat(x, y + 10, 13); flow(bez(x, y - 7, lerp(x, 200, 0.4), Math.min(y, 168) - 26 + Math.abs(x - 200) * 0.05, 200 + (x - 200) * 0.13, 150 - Math.abs(n - 3) * 2, 26), q, now, 0.95, 1.9); glow(x, y, 36, 30, MIN, 0.35 * q); light(x, y, 7, MIN, 0.4 + 0.6 * q); if (q > 0.4) ring(x, y, 13, GOLD, q, 1.4); });
      king(200, 141, 10, now, ramp(s, 3, 6));
    },

    chariot({ s, now }) {
      const F = 196, H = 146, go = ramp(s, 0, 2.8), turn = lerp(1, -1, ramp(s, 3.8, 5)), back = ramp(s, 4.8, 7.6), block = ramp(s, 1.8, 3.4); sky(1); hills(H, L, R, 1); plain(H);
      // 远处是天下：一座座亮着的村镇
      for (let n = 0; n < 24; n++) { const x = L + 24 + n * 52 + RND[n] * 14; hut(x, H + 14 + (n % 2) * 12, 0.42, 1); hut(x + 22, H + 17 + (n % 3) * 7, 0.34, 1); }
      rect(L, F + 18, R - L, 40, '#26325a', PALE, 0.7, 1.1); wrong(352, F + 40, 38, now);
      // 车往坑里冲，七个臣子站到前面拦下来，车掉头回到正路上
      const x = lerp(60, 156, go) - 26 * back, y = F + 46; glow(130, y - 8, 200, 30, GOLD, 0.55 * back); if (back > 0.02) for (let q = 0; q < 2; q++) seg(L, y + 4 + q * 5, lerp(L, x + 60, back), y + 4 + q * 5, GOLD, 0.8 * back, 1.5);
      chariot(x + (turn < 0 ? 26 : 0), y, 0.98, turn, now, s < 2.8 ? 1 : back > 0.02 && back < 1 ? 0.7 : 0.05, back);
      for (let n = 0; n < 7; n++) { const X = lerp(316 + (n % 4) * 20, 296 - Math.abs(n - 3) * 5, block), Y = lerp(176 + n * 5, F - 8 + n * 11, block); say(X, Y, Math.PI, n % 2 ? 0 : block, now, 34); light(X, Y, 5.4, MIN, 0.3 + 0.7 * block); }
    },

    city({ s, now }) {
      const W = 150, bad = ramp(s, 0.2, 1.6) * (1 - ramp(s, 4, 6)), good = ramp(s, 4.4, 7); sky(1); hills(W - 6, L, R, 1); g.fillStyle = '#121b35'; g.fillRect(L, W, R - L, 600);
      // 一座国都：夯土的城墙，正中一座城楼。君主一发出暗红的光，城里的窗就灭；五个臣子一劝，又亮回来
      rect(L, W, R - L, 40, '#3a3340', WOODLINE, 0.9, 1.3); for (let y = W + 6; y < W + 40; y += 6) seg(L, y, R, y, WOODLINE, 0.2, 0.6); rect(182, W + 8, 36, 32, '#0b1020', WOODLINE, 0.95, 1.4); hall(200, W, 0.86);
      const [X, Y] = [200, W - 28]; glow(X, Y, 90, 56, bad > good ? RED : GOLD, 0.7 * Math.max(bad, good)); const Q = []; for (let n = -8; n <= 8; n++) if (n) Q.push([200 + n * 56 + Math.sign(n) * 6, 246 + (n % 2 ? 0 : 5)]);
      for (const [x, y] of Q) { const P = bez(X, Y, (x + X) / 2, W - 40 - Math.abs(x - X) * 0.04, x, y - 40, 24); if (bad > 0.02) { path(P); ink(RED, 0.7 * bad, 1.5); } flow(P, good, now, 0.75, 1.4); hut(x, y, 1.02, cl(1 - bad * 1.2)); light(x + (x < 200 ? 14 : -14), y + 8, 3.6, LAMP, 1 - 0.65 * bad); }
      path([[184, W + 40], [216, W + 40], [236, 300], [164, 300]]); g.closePath(); fill('#26325a'); ink(PALE, 0.6, 1);
      for (let n = 0; n < 5; n++) { const x = [104, 134, 0, 266, 296][n], gx = n === 2 ? 200 : x, gy = n === 2 ? W + 14 : W - 9, q = ramp(s, 1.8 + n * 0.25, 2.8 + n * 0.25); flow(bez(gx, gy, (gx + X) / 2, gy - 26, X + (gx - X) * 0.12, Y + 4, 18), q, now, 0.95, 1.7); glow(gx, gy, 24, 20, MIN, 0.5); light(gx, gy, 5.6, MIN, 0.6 + 0.4 * q); }
      who(X, Y, 8, now, { c: LORD }); if (bad > 0.05) for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.2; seg(X + Math.cos(t) * 18, Y + Math.sin(t) * 18, X + Math.cos(t) * 27, Y + Math.sin(t) * 27, RED, bad, 1.7); }
      ring(X, Y, 22, GOLD, good, 1.7);
    },

    estate({ s, now }) {
      const F = 212, out = ramp(s, 0.2, 2.4), stop = ramp(s, 1.8, 3.2), back = ramp(s, 4, 7); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of [[262, 1.3], ...TREES]) tree(x, F + 3, q, now);
      // 他的家业：堂屋、灯、粮食。他往坑那边走，三个家臣在路上拦住他，他转身回家
      open(112, F, 92, 82, { warm: 0.35 + 0.25 * back }); grain(50, F - 3, 1, 0.78); grain(88, F - 3, 1, 0.78); lamp(182, F - 3, now, 1, 40); mat(140, F - 6, 22); elders(140, F - 20, 5.6, 1, 3); wrong(338, 256, 44, now);
      const P = bez(150, 226, 190, 262, 300, 250, 40), x1 = lerp(0, 0.52, out), u = lerp(x1, 0.02, back), [x, y] = P[Math.round(u * 40)]; path(P); ink('48,62,104', 1, 17); steps(P.slice(0, Math.max(2, Math.round(x1 * 40))), 1, 1.05, RED, 0.85); if (back > 0.02) steps(P.slice(Math.round(u * 40), 22).reverse().map(([a, b]) => [a, b + 12]), 1, 1.05);
      for (let n = 0; n < 3; n++) { const X = lerp(190, 268 + (n === 1 ? 6 : 0), stop), Y = lerp(222, 236 + n * 13, stop); say(X, Y, Math.PI, n === 1 ? stop * (1 - 0.4 * back) : 0, now, 44); light(X, Y, 6.8, LAMP, 0.4 + 0.6 * stop); }
      glow(x, y - 8, 50, 40, GOLD, 0.6 * back); who(x, y - 8, 8.4, now, { c: MIN, gold: back });
    },

    friend({ s, now }) {
      const H = 190, off = ramp(s, 0.6, 3) - ramp(s, 4, 6.4), call = ramp(s, 2.6, 3.8); sky(1); hills(H, L, R, 1); plain(H); for (const [x, q] of [[36, 1.4], [372, 1.4], ...TREES]) tree(x, H + 6, q, now);
      // 他走偏了，头上那一圈好名声就跟不上他；朋友叫他，他回来，名声又在他头上
      rect(L, 214, R - L, 24, '#2a3862', PALE, 0.7, 1.1); wrong(262, 272, 34, now);
      const x = 172 + 46 * off, y = 220 + 34 * off, a = 1 - 0.75 * cl(off); const T = bez(186, 226, 214, 230, 222, 256, 16); if (s > 0.8) steps(T, cl(s < 4 ? off * 1.05 : 1), 0.95, RED, 0.8); steps([[L, 226], [152, 226]], 1, 0.95, GOLD, 0.7);
      fame(172 + 4 * off, 164, 13, a, now); if (off < 0.98) for (let q = 0.12; q < 0.8; q += 0.14) { ell(lerp(172, x, q), lerp(182, y - 14, q), 1.7, 1.7); fill(`rgba(${GOLD},${a * 0.95})`); }
      say(118, 220, off > 0.3 ? 0.5 : 0, call, now, 60); light(118, 219, 8, LAMP, 1); glow(172, 215, 70, 46, GOLD, 0.5 * (1 - cl(off))); who(x, y, 8, now, { c: '92,150,255', gold: 1 - cl(off) });
    },

    father({ s, now }) {
      const F = 206, sink = ramp(s, 0.2, 2.6), up = ramp(s, 3.8, 6.8), k = ramp(s, 2.4, 3.8); sky(1); hills(F - 20, L, R, 1); plain(F - 20); hut(56, F - 4, 1.35, 1); for (const x of TREES) tree(x[0], F - 14, x[1], now);
      // 父亲踩进坑里往下沉；孩子的话变成一根根金线，把他拉回平地上
      wrong(276, 240, 74, now); const x = lerp(lerp(214, 276, sink), 192, up), y = lerp(lerp(214, 244, sink), 218, up) - Math.sin(Math.PI * up) * 34, cx = lerp(132, 92, up);
      g.save(); g.beginPath(); if (sink > 0.5 && up < 0.35) g.rect(L, -300, R - L, 300 + 247); else g.rect(L, -300, R - L, 900); g.clip(); dad(x, y, 11); g.restore(); if (sink > 0.5 && up < 0.35) for (let n = 0; n < 3; n++) { ell(x, 248, 15 + n * 8, 4 + n * 2.4, 0, 0, Math.PI); ink(RED, 0.95 - n * 0.2, 1.5); }
      say(cx, 218, 0.1, k * (1 - up), now, 70); for (let n = 0; n < 5; n++) flow(bez(cx, 216 + n * 2, (cx + x) / 2, 196 - n * 5 + 20 * (1 - up), x - 5, y - 6 + n * 3, 24), k, now, 0.95 - n * 0.08, 1.7);
      glow(lerp(cx, x, 0.5), 222, 110, 50, GOLD, 0.6 * up); who(cx, 220, 9, now, { gold: 0.3 + 0.7 * k }); if (up > 0.9) low(x, 233, (up - 0.9) * 10, 17);
    },

    son({ s, now }) {
      const F = 214, send = ramp(s, 0.3, 2.2), k = ramp(s, 2.4, 4), turn = ramp(s, 4, 6.6); room(now, { win: true, warm: 0.3 }); lamp(48, F + 4, now, 1, 50); dais(290, 206, 46, 2, 12, 12); mat(290, 202, 32);
      // 父亲递下来一道暗红的命令；孩子没有接过去照做，跪下来把话说清楚，命令上的红色退掉
      glow(288, 184, 70, 50, ORA, 0.5); light(290, 184, 11, ORA, 1); const x = lerp(262, 190, send), y = lerp(180, 176, send), c = turn > 0.5 ? GOLD : RED; order(278, 184, x + 30, y, (1 - turn) * send, now); glow(x, y, 60, 48, c, 0.75 * Math.abs(1 - 2 * turn)); at(x, y, -0.1, () => { for (let n = -4; n <= 4; n++) { rect(n * 7 - 3, -22, 6, 44, turn > 0.5 ? '#8a744e' : '#4a1822', c, 1, 1.2); for (let q = 0; q < 4; q++) seg(n * 7, -16 + q * 9, n * 7, -12 + q * 9 + RND[n + q + 9] * 3, turn > 0.5 ? '40,34,40' : RED, 0.95, 1.5); } });
      low(112, 256, 1, 24); say(112, 238, -0.55, k, now, 84, GOLD, 0.7); who(112, 238, 9.4, now, { gold: 0.3 + 0.7 * k }); care(112, 236, 288, 180, turn, now, 50, 3, 0.95, 1.6);
    },

    court({ s, now }) {
      const run = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 4), turn = ramp(s, 4, 7), T = 112; sky(1); hills(170, L, R, 1); plain(170); for (const [x, q] of TREES) tree(x, 178, q, now); hall(200, T, 1.02);
      // 长长的台阶。暗红的东西从君主那里顺着台阶流下来，臣子一个人站在下面顶住，一级一级变回金色
      const N = 11, w = (n) => 34 + n * 7; for (let n = 0; n < N; n++) { const y = T + n * 11; rect(200 - w(n), y, w(n) * 2, 11, '#2a2f58', PALE, 0.8, 1.1); const r = cl(run * 9 - n), q = cl(turn * 9.4 - (8 - n)); if (n < 9 && r > 0) { rect(200 - w(n) * 0.6, y + 1, w(n) * 1.2 * r, 9, q > 0.5 ? '#b08a3a' : '#7a2030', q > 0.5 ? GOLD : RED, 1, 1.1); } }
      const good = ramp(turn, 0.8, 1); glow(200, T - 28, 70, 44, good > 0.5 ? GOLD : RED, 0.75); king(200, T - 28, 8.4, now, good); if (good > 0.02) ring(200, T - 28, 22, GOLD, good, 1.7);
      say(200, 226, -Math.PI / 2, k, now, 70, GOLD, 0.8); low(200, 242, 1, 23); glow(200, 226, 60, 40, MIN, 0.5); light(200, 226, 10, MIN, 1);
    },

    all({ s, now }) {
      const H = 128; sky(1); hills(H, L, R, 1); plain(H); hall(200, H + 6, 0.62); for (const x of [68, 118, 282, 332, 12, 388, -50, 450, -110, 510, -170, 570, -230, 630, -290, 690, -350, 750, -400, 800]) hut(x, H + 8, 0.52, 1);
      // 家家户户、朝廷上下：哪里有一个红坑，哪里就有一个人开口，坑合上，变成平地
      const S = [[200, 186, 1.1, 1], [92, 178, 0.9, 0], [308, 178, 0.9, 0], [40, 232, 1.15, 0], [150, 244, 1.2, 0], [262, 244, 1.2, 0], [364, 232, 1.15, 0]]; for (let n = 0; n < 8; n++) { S.push([-24 - n * 52, n % 2 ? 186 : 240, n % 2 ? 0.95 : 1.15, 0], [428 + n * 52, n % 2 ? 186 : 240, n % 2 ? 0.95 : 1.15, 0]); }
      S.sort((a, b) => a[1] - b[1]).forEach(([x, y, z, c], n) => { const t = 0.6 + RND[n + 200] * 3, k = ramp(s, t, t + 1.4), q = ramp(s, t + 1.2, t + 3); wrong(x, y + 6 * z, 24 * z, now + n, 1 - q); if (q > 0.02) { glow(x, y, 50 * z, 26 * z, GOLD, 0.55 * q); ell(x, y + 6 * z, 24 * z, 7 * z); ink(GOLD, 0.8 * q, 1.4); } care(x - 19 * z, y - 4, x + 19 * z, y - 6, q, now, 18 * z, 2, 0.95, 1.5); say(x - 20 * z, y - 4, 0, k * (1 - q), now, 26 * z); who(x - 21 * z, y - 3, 5.2 * z, now, { c: c ? MIN : LAMP, gold: k }); if (c) king(x + 21 * z, y - 5, 5.6 * z, now, q); else light(x + 21 * z, y - 5, 5.6 * z, ORA, 1); });
    },

    two({ s, now }) {
      const F = 196, u = ramp(s, 0.4, 5), k = ramp(s, 1.6, 3.4), back = ramp(s, 3.4, 6); sky(1); hills(F - 8, L, R, 1); plain(F - 8);
      // 左边：什么都听，一声不响跟着走，父子一起掉进坑里。右边：开口劝，父子一起回到亮着灯的家
      hut(38, F, 1.05, 0.12); hut(-70, F, 1.05, 0.12); tree(-150, F, 1.4, now); hut(-300, F, 1, 0.12); tree(-230, F, 1.7, now); tree(-370, F, 1.4, now); wrong(132, 240, 46, now); { const x = lerp(48, 146, u), y = lerp(222, 242, u), X = lerp(6, 114, u), Y = lerp(222, 240, u); steps(bez(-30, 236, 30, 236, 92, 248, 20), u, 1, ORA, 0.7); order(x - 8, y, X + 8, Y, 1, now); g.save(); g.beginPath(); g.rect(L, -300, R - L, 300 + (u > 0.7 ? 245 : 900)); g.clip(); light(x, y, 9.4, ORA, 0.95); who(X, Y, 7.6, now, { a: 0.8 }); g.restore(); if (u > 0.7) for (const q of [X, x]) { ell(q, 246, 14, 4, 0, 0, Math.PI); ink(RED, 0.95, 1.6); } }
      for (let y = 150; y < 296; y += 9) seg(200, y, 200, y + 4, PALE, 0.8, 1.4);
      glow(300, 214, 110, 64, GOLD, 0.65 * back); hut(330, F + 2, 1.7, back); for (const [x, q] of [[452, 1.7], [544, 1.4], [652, 1.8], [772, 1.5]]) tree(x, F, q, now); wrong(236, 256, 26, now, 1 - 0.75 * back); { const x = lerp(262, 334, back), X = lerp(300, 288, back); say(X, 226, Math.PI, k * (1 - back), now, 40); care(X, 226, x, 226, back, now, 30, 4, 1, 1.7); light(x, 228, 9.4, ORA, 1); who(X, 228, 7.8, now, { gold: k }); low(X, 243, k, 17); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
