// 《论语》第三篇的画面：二十六段话，几乎都在谈礼和乐。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、君子 = 金；学生和一般人 = 蓝白，子贡 = 青；父母、祖先 = 橙（去世的只剩一圈）；君主 = 紫；讨好 = 粉；过错、越礼 = 红。
// 礼 = 一条直的金线；孔子在看 = 一条细金线，不想看就收回来。季氏、三家、管仲越了礼：蓝白的光外面一道红圈（不画红刺，像病毒）。
// 孔子没说原因的两处（不想看禘祭、《武》没有好到极点）只画「收回去」「没到头」，不画原因。「三归」意思不明，画三个空的虚线框。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, WALL, mod, props } from './analects-kit.js';

export const BEATS = [
  { at: '庭院里用八佾', set: 'yi', dur: 8, p: {} },
  { at: '哪一点对得上', set: 'yong', dur: 8, p: {} },
  { at: '音乐对他', set: 'ren', dur: 7.5, p: {} },
  { at: '宁可节俭', set: 'spare', dur: 7, p: {} },
  { at: '宁可心里真的悲伤', set: 'grief', dur: 7, p: {} },
  { at: '还比不上', set: 'yidi', dur: 7, p: {} },
  { at: '劝阻他', set: 'tai', dur: 8, p: {} },
  { at: '上堂去射', set: 'shoot', dur: 8, p: {} },
  { at: '然后才上颜色', set: 'silk', dur: 6.5, p: { paint: 1 } },
  { at: '之后才加上去', set: 'silk', dur: 6.5, p: { paint: 1, li: 1 } },
  { at: '文字记载', set: 'proof', dur: 7.5, p: {} },
  { at: '我就不想看了', set: 'di', dur: 7.5, p: {} },
  { at: '指着自己的手掌', set: 'palm', dur: 7.5, p: {} },
  { at: '像祖先真的在面前', set: 'present', dur: 6.5, p: { here: 1 } },
  { at: '没有亲自参加', set: 'present', dur: 6.5, p: { here: 1, gone: 1 } },
  { at: '得罪了上天', set: 'stove', dur: 7.5, p: {} },
  { at: '丰富多彩', set: 'zhou', dur: 7.5, p: {} },
  { at: '这就是礼', set: 'ask', dur: 8, p: {} },
  { at: '力气大小', set: 'hide', dur: 7.5, p: {} },
  { at: '我舍不得那个礼', set: 'sheep', dur: 7.5, p: {} },
  { at: '别人却以为', set: 'flatter', dur: 7.5, p: {} },
  { at: '尽心尽力', set: 'loyal', dur: 7.5, p: {} },
  { at: '不到伤痛', set: 'guan', dur: 7, p: {} },
  { at: '怕得发抖', set: 'altar', dur: 7, p: { fear: 1 } },
  { at: '不用再追究', set: 'altar', dur: 7, p: { fear: 1, past: 1 } },
  { at: '一人只管一件事', set: 'staff', dur: 7.5, p: {} },
  { at: '管仲也立照壁', set: 'screen', dur: 7.5, p: {} },
  { at: '一齐响起来', set: 'music', dur: 8, p: {} },
  { at: '做木铎', set: 'duo', dur: 8, p: {} },
  { at: '也好到极点了', set: 'shao', dur: 7, p: {} },
  { at: '还没有好到极点', set: 'shao', dur: 7, p: { wu: 1 } },
  { at: '还有什么可看', set: 'see', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { silk: { paint: 0, li: 0 }, present: { here: 0, gone: 0 }, altar: { fear: 0, past: 0 }, shao: { wu: 0 } });

const COLD = '132,146,176', WHITE = '244,246,255', HIDE = '206,184,146', CORE = 'rgba(240,176,58,1)';
const TREES = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]];
const FAR = [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]];
/** 天下的人：散在地上的光 */
const WORLD = Array.from({ length: 120 }, (_, n) => [L + RND[n + 100][0] * (R - L), 168 + RND[n + 100][1] * 84, 2.4 + RND[n + 100][2] * 1.6]);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, bale, coil, spokes, shout } = K;
  const { glow, dim, ground, bez, part, along, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp } = props(K);
  const heart = (x, y, r, k) => { if (k <= 0.01) return; light(x, y, r, GOLD, cl(k)); };
  const person = (x, y, r, k = 0, a = 1) => { light(x, y, r, LAMP, a); if (a > 0.5) heart(x, y, r, k); };
  const stage = (now, F, trees = TREES, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  const dash = (f, d = [3, 3]) => { g.setLineDash(d); f(); g.setLineDash([]); };
  /** 越了礼的人：蓝白的光，外面一道红圈 */
  const wrong = (x, y, r, a = 1) => { light(x, y, r, LAMP, 1); ring(x, y, r + 4.5, RED, a, 1.6); };
  const ruler = (x, y, r = 7.5, a = 1) => { glow(x, y, r * 6, r * 5, KING, 0.5 * a); light(x, y, r, KING, a); };
  const diamond = (x, y, r, c, a) => { if (a <= 0.01) return; path([[x, y - r], [x + r * 0.72, y], [x, y + r], [x - r * 0.72, y]]); g.closePath(); fill(`rgba(${c},${cl(a)})`); };
  /** 鼎，脚在 (x, y) */
  const ding = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 0, 13]) seg(e, -14, e * 1.15, 0, GOLD, 1, 3.2); g.beginPath(); g.moveTo(-20, -36); g.bezierCurveTo(-21, -8, 21, -8, 20, -36); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.4); seg(-23, -36, 23, -36, GOLD, 1, 2.4); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 16 - 3, -46, 6, 10); ink(GOLD, 1, 1.4); } for (let q = -12; q <= 12; q += 8) ring(q, -27, 2, GOLD, 0.7, 0.8); });
  /** 挂钟磬的架子 */
  const rack = (x0, x1, y, F) => { for (const x of [x0, x1]) { seg(x, F, x, y - 7, GOLD, 0.9, 2.2); seg(x - 5, F, x + 5, F, GOLD, 0.9, 2); } seg(x0 - 6, y, x1 + 6, y, GOLD, 1, 2.6); };
  /** 钟：挂在 (x, y) 下面，高 h */
  const zhong = (x, y, h, lit = 0) => { const w = h * 0.36; seg(x, y, x, y + 4, GOLD, 0.9, 1.2); const t = y + 4; g.beginPath(); g.moveTo(x - w * 0.68, t); g.lineTo(x + w * 0.68, t); g.lineTo(x + w, t + h); g.quadraticCurveTo(x, t + h * 0.8, x - w, t + h); g.closePath(); fill('#26345a'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(GOLD, 0.95, 1.2); seg(x - w * 0.76, t + h * 0.3, x + w * 0.76, t + h * 0.3, GOLD, 0.5, 0.6); };
  /** 磬：一片折角的石板 */
  const qing = (x, y, w, lit = 0) => { seg(x, y, x, y + 5, GOLD, 0.9, 1); const t = y + 5; path([[x, t], [x + w, t + w * 0.62], [x + w * 0.8, t + w * 1.02], [x, t + w * 0.5], [x - w * 0.62, t + w * 0.9], [x - w * 0.82, t + w * 0.52]]); g.closePath(); fill('#2e3a5c'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(PALE, 0.95, 1.1); };
  /** 鼓，脚在 (x, F) */
  const drum = (x, F, r) => { for (const e of [-1, 1]) seg(x + e * r * 0.7, F, x + e * r * 0.36, F - r, GOLD, 1, 2.6); ell(x, F - r * 1.8, r, r); fill('#4a3034'); ink(GOLD, 1, 1.8); ring(x, F - r * 1.8, r * 0.76, GOLD, 0.55, 0.9); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; ell(x + Math.cos(t) * r * 0.88, F - r * 1.8 + Math.sin(t) * r * 0.88, 1, 1); fill(CORE); } };
  /** 瑟：一块长木板，上面一排弦 */
  const se = (x, y, w) => { path([[x - w, y - 2], [x + w, y - 9], [x + w, y - 1], [x - w, y + 6]]); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1.1); for (let n = 1; n < 6; n++) seg(x - w + 2, y - 2 + n * 1.3, x + w - 2, y - 9 + n * 1.3, PALE, 0.6, 0.5); for (let n = 0; n < 5; n++) { const bx = x - w * 0.6 + n * w * 0.3, by = lerp(y - 2, y - 9, (bx - x + w) / (2 * w)); seg(bx, by + 1, bx + 1.5, by + 6, GOLD, 0.9, 1.2); } seg(x - w + 6, y + 6, x - w + 6, y + 11, GOLD, 0.9, 2); seg(x + w - 6, y - 1, x + w - 6, y + 5, GOLD, 0.9, 2); };
  /** 一只羊，头朝右，脚在 y=0 */
  const sheep = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { for (const q of [-11, -6, 7, 12]) seg(q, -10, q, 0, PALE, 0.95, 2.2); ell(0, -17, 17, 10); fill('#2b3960'); ink(LAMP, 1, 1.3); for (let n = 0; n < 7; n++) { g.beginPath(); g.arc(-13 + n * 4.4, -24 + Math.abs(n - 3) * 0.9, 3, Math.PI, TAU); ink(LAMP, 0.8, 0.9); } ell(21, -23, 6.4, 4.6, 0.5); fill('#2b3960'); ink(LAMP, 1, 1.3); seg(17, -27, 12, -29, LAMP, 1, 1.6); g.beginPath(); g.arc(21, -28, 3.6, Math.PI * 0.9, Math.PI * 1.95); ink(GOLD, 0.9, 1.2); seg(-17, -18, -21, -14, LAMP, 1, 1.8); }); });
  /** 木头牌位：一根细长的方木桩，平顶，上面两道绳（不画宽的、圆头的，像墓碑） */
  const post = (x, y, h, c = GOLD) => { g.beginPath(); g.rect(x - 3.2, y - h, 6.4, h); fill('#4a4330'); ink(c, 0.95, 1.2); seg(x, y - 3, x, y - h + 3, PALE, 0.25, 0.6); for (const q of [0.72, 0.8]) seg(x - 4.4, y - h * q, x + 4.4, y - h * q, c, 0.9, 1.2); };
  const pine = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -18, PALE, 0.9, 2.4); for (const [w, b, t] of [[15, -12, -30], [12, -24, -41], [9, -35, -52]]) { path([[-w, b], [0, t], [w, b]]); g.closePath(); fill('#1b3548'); ink(LEAF, 0.85, 1); } });
  const cypress = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -10, PALE, 0.9, 2.4); g.beginPath(); g.moveTo(0, -58); g.quadraticCurveTo(12, -30, 7, -8); g.lineTo(-7, -8); g.quadraticCurveTo(-12, -30, 0, -58); g.closePath(); fill('#1b3548'); ink(LEAF, 0.85, 1); for (const e of [-3, 3]) { g.beginPath(); g.moveTo(e, -12); g.quadraticCurveTo(e * 1.8, -30, e * 0.3, -48); ink(LEAF, 0.4, 0.7); } });
  /** 一支箭，箭头在 (x, y)，朝 (dx, dy) 飞 */
  const arrow = (x, y, dx, dy, len = 26) => { const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, tx = x - ux * len, ty = y - uy * len; seg(tx, ty, x, y, GOLD, 1, 1.6); for (const e of [-1, 1]) { seg(x, y, x - ux * 5 - uy * 3 * e, y - uy * 5 + ux * 3 * e, GOLD, 1, 1.4); seg(tx, ty, tx - ux * 4 - uy * 3 * e, ty - uy * 4 + ux * 3 * e, PALE, 0.9, 1); } };

  return {
    yi({ s, now }) {
      const k = cl((s - 0.3) / 5) * 8, over = ramp(s, 3.4, 6.6); sky(0.95); plane(96); for (const [x, z] of FAR) tree(x, 134, z, now);
      path([[118, 112], [282, 112], [356, 262], [44, 262]]); g.closePath(); fill('#18223f'); ink(PALE, 0.8, 1.3); for (let n = 1; n < 8; n++) { const y = 112 + n * n * 2.4, w = lerp(82, 156, (y - 112) / 150); seg(200 - w, y, 200 + w, y, PALE, 0.1, 0.6); }
      hall(200, 116, 0.66); wrong(200, 94, 6, over);
      // 八行八列，六十四个人。金虚线是大夫该用的四行；过了线的四行套上红圈
      glow(200, 224, 180, 50, RED, 0.3 * over); dash(() => seg(78, 190, 322, 190, GOLD, 0.9, 1.3));
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const z = 0.6 + r * 0.075, a = cl((k - r) * 1.6 - c * 0.06), x = 200 + (c - 3.5) * 27 * z + Math.sin(now * 2.2 + r * 0.9) * 3 * z * (r % 2 ? 1 : -1), y = 132 + r * 16.5 - Math.abs(Math.sin(now * 2.2 + c * 0.7)) * 1.6; light(x, y, 3 * z + 0.8, LAMP, a); if (r > 3) ring(x, y, 5.4 * z + 1, RED, a * over, 1); }
      sage(40, 176, 8, now);
    },

    yong({ s, now }) {
      const F = 224, k = ramp(s, 0.3, 3.2), no = ramp(s, 3.6, 6.4), X = 200; stage(now, F);
      // 歌里唱的：天子在中间，诸侯在两旁助祭。往下对到堂前，只有几个空圈
      const SK = [[0, 40, 7.5, KING], [-38, 54, 5, LAMP], [38, 54, 5, LAMP], [-74, 72, 4.6, LAMP], [74, 72, 4.6, LAMP]];
      glow(X, 54, 150 * k, 56 * k, PALE, 0.35 * k);
      for (let m = 0; m < 5; m++) { const x0 = X + (m - 2) * 22, P = Array.from({ length: 21 }, (_, n) => { const q = n / 20; return [x0 + Math.sin(q * 9 + now * 2 + m) * 4 * Math.sin(Math.PI * q), lerp(136, 84, q)]; }); path(part(P, k)); ink(GOLD, 0.7, 1.1); }
      for (const [dx, y, r, c] of SK) { for (let q = y + 14; q < 128; q += 9) seg(X + dx, q, X + dx, q + 4, c, 0.5 * no, 1); }
      hall(X, F, 0.9); [[-22, 30], [0, 37], [22, 30]].forEach(([dx, h]) => wrong(X + dx, F - h, 4.6, no));
      for (const [dx, y, r, c] of SK) { light(X + dx, y, r, c, k); if (c === KING) ring(X, y, 13, GOLD, k, 1.1); dash(() => ring(X + dx * 1.15, F + 20 + Math.abs(dx) * 0.06, r + 3, c === KING ? KING : COLD, no, 1.4)); }
      // 撤祭品
      desk(60, F - 16, 26, 16); for (let n = 0; n < 3; n++) { const q = cl(k * 3 - n); dim(1 - q, () => bowl(46 + n * 14 + q * 26, F - 16 - q * 8, 6, 0.9, 0, now)); } light(104, F - 4, 4.6, LAMP, 1);
    },

    ren({ s, now }) {
      const F = 226, a = ramp(s, 0.3, 2.2), a2 = ramp(s, 2, 3.2), b = ramp(s, 3.2, 5), b2 = ramp(s, 5, 6.6), X = 196, Y = F - 16; stage(now, F);
      // 礼器摆着，钟磬挂着；这点光心里没有仁（外面一道冷圈），伸手过去，礼器不亮，钟也不响
      glow(96, F - 40, 80, 46, GOLD, 0.45 * a * (1 - a2)); desk(96, F - 24, 42, 24); for (const x of [72, 96, 120]) bowl(x, F - 24, 8, 0.8, 0, now); ding(30, F, 0.9); jar(152, F, 26, 1);
      rack(266, 374, F - 88, F); zhong(286, F - 88, 30, 0.5 * b * (1 - b2)); zhong(312, F - 88, 26, 0.5 * b * (1 - b2)); qing(340, F - 88, 12); qing(360, F - 88, 10);
      { const P = bez(X - 10, Y, 150, Y - 44, 108, F - 36), Q = bez(X + 10, Y, 250, Y - 60, 296, F - 62); path(part(P, a)); ink(COLD, 0.8, 1.3); path(part(P, a)); ink(LAMP, 0.8 * (1 - a2), 1.3); path(part(Q, b)); ink(COLD, 0.8, 1.3); path(part(Q, b)); ink(LAMP, 0.8 * (1 - b2), 1.3); }
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); dash(() => { g.beginPath(); g.arc(298, F - 66, 16 + t * 24, -0.9, 0.9); ink(COLD, 0.9 * Math.sin(Math.PI * t) * b * (1 - b2), 1.2); }, [2, 5]); }
      mat(X, F + 4, 26, PALE, 0.7); light(X, Y, 9.5, LAMP, 0.75); ring(X, Y, 16, COLD, 1, 1.5);
    },

    spare({ s, now }) {
      const F = 220, N = cl((s - 0.2) / 2.8) * 10, w = ramp(s, 3.2, 6); stage(now, F);
      // 左边铺张：一样样堆上来；右边只有一只碗。孔子宁可要右边
      dim(1 - 0.5 * w, () => { glow(104, F - 44, 120, 70, PINK, 0.3 * cl(N / 10)); desk(104, F - 30, 72, 30);
        const things = [() => bowl(50, F - 30, 9, 0.9, 1, now), () => bowl(74, F - 30, 9, 0.9, 1, now), () => bowl(98, F - 30, 9, 0.9, 1, now), () => bowl(122, F - 30, 9, 0.9, 1, now), () => jar(146, F - 30, 28, 1), () => jar(166, F - 30, 24, 1), () => lamp(14, F, 58, 1, now), () => lamp(192, F, 58, 1, now), () => ding(40, F + 30, 0.8), () => ding(80, F + 30, 0.8)];
        things.forEach((f, n) => dim(cl(N - n), f)); light(140, F + 18, 8, LAMP, 1); ring(140, F + 18, 14, PINK, cl(N / 10), 1.4); });
      glow(304, F - 16, 100 * w, 76 * w, GOLD, 0.5 * w); desk(304, F - 22, 20, 22); bowl(304, F - 22, 8, 0.8, 1, now); mat(304, F + 24, 20); person(304, F + 12, 8.5, w); ring(304, F + 12, 15, GOLD, w, 1.3);
    },

    grief({ s, now }) {
      const k = cl((s - 0.2) / 2.6), w = ramp(s, 3, 6), DX = 200, DY = 124; sky(0.9); plane(108); for (const [x, z] of FAR) tree(x, 142, z, now);
      // 中间：去世的人只剩一圈光，席子空着。左边仪式样样周全，光是冷的；右边什么也没有，只是真的难过
      mat(DX, 162, 28, ORA, 0.7); glow(DX, DY, 44, 44, ORA, 0.3 + 0.4 * w); ring(DX, DY + Math.sin(now) * 1.5, 10, ORA, 1, 1.9);
      dim(1 - 0.5 * w, () => { const N = k * 9, th = [() => lamp(34, 214, 54, 1, now), () => lamp(158, 214, 54, 1, now), () => desk(96, 172, 46, 20), () => bowl(66, 172, 7.5, 0.9, 1, now), () => bowl(86, 172, 7.5, 0.9, 1, now), () => bowl(106, 172, 7.5, 0.9, 1, now), () => bowl(126, 172, 7.5, 0.9, 1, now), () => ding(40, 246, 0.7), () => ding(76, 246, 0.7)]; th.forEach((f, n) => dim(cl(N - n), f)); light(126, 222, 8.5, LAMP, 1); ring(126, 222, 15, COLD, 1, 1.5); });
      { const x = 304 + Math.sin(now * 11) * 1.3 * w, y = 214 + 8 * w, P = bez(300, 212, 262, 150, DX + 9, DY + 4); for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(328, 228 - n * 4, 26, 4); fill('#39415a'); ink(HIDE, 0.8, 0.8); } path(part(P, w)); ink(ORA, 0.85, 1.5); flow(P, now, w, ORA, 3, 2.2); glow(x, y, 60 * w, 46 * w, GOLD, 0.45 * w); person(x, y, 8.5, w); }
    },

    yidi({ s, now }) {
      const k = ramp(s, 0.2, 3), w = ramp(s, 3, 6.2); sky(0.95); plane(104); for (const [x, z] of FAR) tree(x, 138, z, now);
      // 左：夷狄，中间有君主。右：诸夏，君主的位置空着。孔子说左边还比不上右边（只画亮和暗，不画原因）
      const folk = (X, Y, lit, a) => { for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU + RND[n + 30][0] * 0.3, far = 1 + (1 - k) * (0.5 + RND[n + 30][1]), x = X + Math.cos(t) * 70 * far, y = Y + Math.sin(t) * 30 * far; person(x, y, 4.6 + Math.sin(t), lit, a); } };
      ruler(100, 186, 7.5, 1 - 0.45 * w); folk(100, 196, 0, 1 - 0.45 * w);
      glow(300, 190, 120 * w, 70 * w, GOLD, 0.45 * w); hall(300, 190, 0.5); dash(() => ring(300, 172, 7.5, KING, 0.9, 1.4)); folk(300, 196, w, 1);
    },

    tai({ s, now }) {
      const F = 214, go = ramp(s, 0.3, 3.6), no = ramp(s, 2, 3.6), k = ramp(s, 4.2, 7); sky(0.95); hills(F - 6, L, R, 0.85);
      // 泰山。山上的神只是山顶一团光
      glow(262, 30, 60 + 60 * k, 50 + 40 * k, GOLD, 0.25 + 0.4 * k);
      path([[90, F], [150, 152], [186, 128], [214, 86], [246, 60], [262, 36], [284, 62], [318, 98], [352, 124], [398, 160], [480, F]]); g.closePath(); fill('#141f3d'); ink(PALE, 0.9, 1.4);
      for (const [a, b, c, d] of [[262, 36, 252, 120], [262, 36, 292, 128], [214, 86, 204, 150], [318, 98, 332, 160], [246, 60, 232, 112], [352, 124, 372, 176], [186, 128, 172, 176]]) seg(a, b, c, d, PALE, 0.3, 0.8);
      for (let n = 0; n < 16; n++) seg(150 + n * 15, 150 + (n % 3) * 12, 143 + n * 15, 170 + (n % 3) * 12, PALE, 0.14, 0.6);
      light(262, 30, 3 + 3 * k, GOLD, 0.5 + 0.5 * k);
      ground(F); for (const [x, z] of TREES) tree(x, F + 3, z, now);
      // 季氏带着祭品往山脚去；冉有站着没动
      desk(236, F - 12, 22, 12); for (let n = 0; n < 3; n++) dim(cl(go * 8 - 6.4 - n * 0.4), () => bowl(222 + n * 14, F - 12, 5.5, 0.9, 1, now));
      for (let x = 112; x < 196; x += 10) seg(x, lerp(F + 28, F + 10, (x - 112) / 84), x + 5, lerp(F + 28, F + 10, (x - 107) / 84), PALE, 0.4, 1);
      for (let n = 4; n >= 0; n--) { const u = cl(go - n * 0.11), x = lerp(112, 200, u), y = lerp(F + 28, F + 8, u); if (n) { light(x, y, 4.4, LAMP, 1); if (go < 0.92) bale(x, y - 6, 9, 7, 0.9); } else wrong(x, y, 7.5); }
      { const P = bez(40, F + 6, 56, F - 14, 70, F + 10); path(P); ink(GOLD, 0.7, 1.2); flow(P, now, 1, GOLD, 2, 1.8); } sage(38, F + 16, 8, now); person(74, F + 22, 6.8); ring(74, F + 22, 12, COLD, no, 1.4); dash(() => seg(84, F + 22, lerp(106, 90, no), F + 24, COLD, 0.8, 1.2));
      // 林放：问过礼的根本的那个人
      dim(k, () => { dash(() => seg(270, 44, 356, F + 8, PALE, 0.35, 0.8), [2, 5]); person(360, F + 20, 6.5, 1); ring(360, F + 20, 11.5, GOLD, 0.8, 1.1); });
    },

    shoot({ s, now }) {
      const F = 226, T = F - 38, bow = Math.sin(Math.PI * cl(s / 1.4)), up = ramp(s, 1.4, 3.2), sh = cl((s - 3.2) / 1.6), dn = ramp(s, 4.8, 6.2), dr = ramp(s, 6.2, 7.6), TX = 352, TY = F - 62; stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [490, 1.6], [620, 1.9], [750, 1.5]]);
      // 堂：台基、柱子、屋顶，右边是台阶
      g.beginPath(); g.rect(22, T, 152, 38); fill('#1a2544'); ink(PALE, 0.8, 1.1); for (let q = 30; q < 172; q += 9) seg(q, T + 3, q, F - 3, PALE, 0.18, 0.5); for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(174 + n * 9, T + n * 9.5, 9, 38 - n * 9.5); fill('#1a2544'); ink(PALE, 0.8, 1); }
      for (const x of [32, 164]) { g.beginPath(); g.rect(x - 3, T - 56, 6, 56); fill('#2a3960'); ink(PALE, 0.85, 0.9); } path([[10, T - 54], [38, T - 84], [158, T - 84], [186, T - 54]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 16; n++) seg(lerp(38, 158, n / 16), T - 83, lerp(12, 184, n / 16), T - 55, PALE, 0.3, 0.6); seg(36, T - 85, 160, T - 85, GOLD, 0.9, 2);
      // 靶子：两根杆子中间绷一块方的
      for (const e of [-1, 1]) seg(TX + e * 21, F, TX + e * 21, TY - 28, PALE, 0.9, 2); g.beginPath(); g.rect(TX - 18, TY - 18, 36, 36); fill('#3a3530'); ink(HIDE, 1, 1.4); g.beginPath(); g.rect(TX - 6, TY - 6, 12, 12); ink(GOLD, 0.9, 1.2);
      // 两位君子：先作揖，上堂射，下来喝酒
      const who = [[[222, F - 8], [202, F - 12], [176, T - 12], [124, T - 12], 8.5], [[270, F - 14], [214, F - 14], [182, T - 12], [86, T - 12], 7.5]], q = up * (1 - dn);
      dim(dr, () => { jar(246, F + 8, 26, 1); bowl(232, F + 10 - 5 * dr, 4.6, 0.8, 0, now); bowl(260, F + 6 - 5 * dr, 4.6, 0.8, 0, now); });
      who.forEach(([a, b, c, d, r], n) => { const [x, y] = along([a, b, c, d], q), t = cl(sh * 2 - n * 0.8), hx = lerp(d[0] + 10, TX - 4, t), hy = lerp(d[1], TY + (n ? 6 : -5), t) - Math.sin(Math.PI * t) * 16; if (t > 0) arrow(hx, hy, 1, t < 1 ? -Math.cos(Math.PI * t) * 0.25 : 0, 24); sage(x + (n ? -1 : 1) * bow * 3, y + bow * 5, r, now); });
    },

    silk({ now, p }) {
      const F = 226, wh = cl(p.paint * 2), co = cl(p.paint * 2 - 1), q = cl(p.li * 2), li = cl(p.li * 2 - 1), lift = ramp(p.li, 0.75, 1), x0 = 34, x1 = 184, y0 = 68, y1 = 196, ZX = 318, ZY = F - 30; stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [490, 1.6], [620, 1.9], [750, 1.5]]);
      // 架子上绷着一幅绢：先铺满白底，再一行行上颜色
      for (const x of [x0 - 7, x1 + 7]) seg(x, F, x, y0 - 14, PALE, 0.9, 2.6); seg(x0 - 13, y0 - 8, x1 + 13, y0 - 8, GOLD, 0.9, 2); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); fill('#232d4c'); ink(PALE, 0.8, 1);
      g.save(); g.beginPath(); g.rect(x0, y0, (x1 - x0) * wh, y1 - y0); g.clip(); g.fillStyle = 'rgba(236,238,244,0.94)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); for (let y = y0 + 4; y < y1; y += 4) seg(x0, y, x1, y, '150,160,190', 0.25, 0.5); g.restore();
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const a = cl(co * 5.2 - r - c * 0.12), x = x0 + 14 + c * 24.4, y = y0 + 19 + r * 30, col = ['214,96,150', '36,146,150', '204,146,36', '216,110,64'][(r + c) % 4]; diamond(x, y, 10, col, a); diamond(x, y, 4, '244,244,250', a); if (c < 5) diamond(x + 12.2, y + 15, 3.4, col, a * (r < 3 ? 1 : 0)); }
      for (const y of [y0 + 4, y1 - 4]) seg(x0 + 3, y, x0 + 3 + (x1 - x0 - 6) * co, y, '204,146,36', co, 2);
      // 子夏接着想：人也是先有好的底子（白），礼是之后加上去的（一圈金纹）
      mat(ZX, F + 4, 24, PALE, 0.7); glow(ZX, ZY, 60 * q, 60 * q, WHITE, 0.4 * q); light(ZX, ZY, 10, LAMP, 1); light(ZX, ZY, 10.5, WHITE, q);
      ring(ZX, ZY, 19, GOLD, li, 1.6); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU - 1.57; diamond(ZX + Math.cos(t) * 28, ZY + Math.sin(t) * 28, 4.6, n % 2 ? '231,191,106' : '112,214,206', cl(li * 12 - n)); }
      mat(236, F + 6, 22); if (lift > 0.01) { const P = bez(ZX - 14, ZY + 6, 276, F - 60, 240, F - 26 - 5 * lift); path(part(P, lift)); ink(GOLD, 0.9, 1.5); flow(P, now, lift, GOLD, 2, 2); } sage(236, F - 12 - 5 * lift, 8.5, now);
    },

    proof({ s, now }) {
      const F = 230, k = ramp(s, 0.3, 3), no = ramp(s, 3, 5.6), X = 200, Y = F - 14; sky(0.95); plane(110); for (const [x, z] of FAR) tree(x, 142, z, now);
      // 远处是夏、商两朝，孔子讲得出来（金线够得着）；近处是杞国、宋国：竹简的格子大半空着，懂礼的贤人也只有一个
      [[-1, [1, 6]], [1, [3, 4, 8]]].forEach(([e, have]) => { const hx = X + e * 124, sx = X + e * 122;
        glow(hx, 126, 60 * k, 44 * k, GOLD, 0.5 * k); hall(hx, 146, 0.42, 0.45 + 0.55 * k); { const P = bez(X + e * 8, Y - 6, X + e * 40, 110, hx - e * 30, 122); path(part(P, k)); ink(GOLD, 0.85, 1.4); flow(P, now, k, GOLD, 2, 2); }
        dash(() => seg(hx, 150, hx, 178, COLD, 0.8 * no, 1.2), [2, 4]);
        desk(sx, 206, 50, 22); for (let n = 0; n < 10; n++) { const x = sx - 43 + n * 9.6; if (have.includes(n)) slip(x, 195, 5.4, 22, 0.25); else dash(() => { g.beginPath(); g.rect(x - 2.7, 184, 5.4, 22); ink(COLD, 0.35 + 0.5 * no, 0.9); }, [2, 2]); }
        person(sx - e * 66, 222, 5.6); for (const [dx, dy] of [[-e * 50, 240], [-e * 82, 242]]) dash(() => ring(sx + dx, dy, 5.6, COLD, 0.35 + 0.5 * no, 1.1)); });
      mat(X, F + 6, 24); sage(X, Y, 8.5, now);
    },

    di({ s, now }) {
      const F = 218, pour = ramp(s, 0.4, 2.6), on = ramp(s, 2.8, 6.6), back = ramp(s, 3, 5.4), S = [44, F + 12], T = [236, F - 30]; stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [500, 1.6], [620, 1.9], [750, 1.5]]);
      hall(262, F - 2, 0.95); glow(262, F - 36, 60, 30, ORA, 0.4); ring(250, F - 40, 6.4, ORA, 1, 1.6); ring(276, F - 31, 4.8, ORA, 1, 1.4);
      // 灌：第一次把酒洒在地上
      ell(150, F + 14, 17 * pour, 4.4 * pour); fill(`rgba(${GOLD},0.3)`); ink(GOLD, 0.8 * pour, 1); at(140, F - 12, 1.1 * Math.sin(Math.PI * cl(pour * 1.15)), () => jar(0, 9, 18, 1)); if (pour > 0.08 && pour < 0.9) for (let n = 0; n < 5; n++) { const t = mod(now * 1.3 + n / 5, 1); ell(150 + Math.sin(n * 2.1) * 2, F - 10 + t * 22, 1.3, 1.3); fill(CORE); } light(122, F + 2, 5.6, LAMP, 1);
      // 以后的部分：捧着祭品一个个进去。孔子的目光收了回来（他没说原因）
      for (let n = 0; n < 5; n++) { const u = cl(on * 1.5 - n * 0.12), x = lerp(104 - n * 15, 242 + n * 10, u), y = lerp(F + 26, F - 4 - (n % 2) * 6, ease(u)); light(x, y, 4.4, LAMP, 1); bowl(x, y - 6, 4, 0.9, 0, now); }
      { const ex = lerp(T[0], S[0] + 34, back), ey = lerp(T[1], S[1] - 8, back); seg(S[0], S[1] - 2, ex, ey, GOLD, 0.85, 1.3); ell(ex, ey, 2.2, 2.2); fill(CORE); } mat(S[0], S[1] + 16, 20); sage(S[0], S[1], 8.5, now);
    },

    palm({ s, now }) {
      const F = 222, ask = ramp(s, 0.2, 1.8), no = ramp(s, 1.4, 3), k = ramp(s, 3.2, 6.4), A = [60, F - 10], S = [150, F - 12]; stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [520, 1.6], [640, 1.9], [760, 1.5]]);
      // 远处行禘祭的庙罩在雾里：「我不知道」
      hall(338, F, 0.6, 0.55); glow(338, F - 30, 86, 52, PALE, 0.25 + 0.3 * no); { const P = bez(S[0] + 8, S[1] - 8, 230, F - 96, 318, F - 46); dash(() => { path(part(P, ask * (1 - 0.55 * no))); ink(COLD, 0.8, 1.2); }, [3, 5]); }
      mat(A[0], F + 8, 20, PALE, 0.7); person(A[0], A[1], 7); { const P = bez(A[0] + 8, A[1] - 6, 104, F - 44, S[0] - 10, S[1] - 6); path(part(P, ask)); ink(LAMP, 0.6, 1.1); }
      // 手掌（面前一小块平台）：天下摆在上面，清清楚楚
      glow(250, F + 4, 90 * k, 46 * k, GOLD, 0.55 * k); path([[196, F + 22], [210, F + 6], [296, F + 6], [310, F + 22], [304, F + 28], [202, F + 28]]); g.closePath(); fill('#2a3350'); ink(GOLD, 0.5 + 0.5 * k, 1.3);
      dim(k, () => { tree(216, F + 14, 0.34, now); hut(232, F + 16, 0.3, 1); hall(256, F + 14, 0.2); hut(280, F + 16, 0.3, 1); tree(296, F + 14, 0.34, now); for (const x of [222, 244, 268, 288]) { ell(x, F + 21, 1.3, 1.3); fill(CORE); } });
      { const P = bez(S[0] + 9, S[1], 180, F - 26, 204, F + 8); path(part(P, k)); ink(GOLD, 1, 1.8); if (k > 0.9) { ell(204, F + 8, 2.4, 2.4); fill(CORE); } } mat(S[0], F + 8, 22); sage(S[0], S[1], 8.5, now);
    },

    present({ now, p }) {
      const F = 226, here = p.here * (1 - p.gone), gone = p.gone; stage(now, F, [[-90, 1.6], [-220, 1.9], [-350, 1.5], [500, 1.6], [630, 1.9], [760, 1.5]]); home(206, F, 142, 112); lamp(86, F, 50, 1, now);
      // 祭桌上方：祖先（橙圈）和神（一团白光）。像真的在：圈里亮起来
      desk(250, F - 30, 58, 30); for (const x of [208, 234, 266, 292]) bowl(x, F - 30, 8, 0.9, here, now); jar(326, F, 26, 1);
      glow(234, F - 86, 40, 40, ORA, 0.2 + 0.5 * here); light(234, F - 86, 8.5, ORA, here * 0.9); ring(234, F - 86 + Math.sin(now) * 1.2, 9.5, ORA, 1, 1.8);
      glow(292, F - 104, 34, 34, WHITE, 0.12 + 0.6 * here); light(292, F - 104, 5, WHITE, here * 0.85);
      // 孔子自己在：一条线接过去。他不在，别人替他祭：桌上的东西照摆，上面却空了
      mat(130, F + 2, 24); { const P = bez(134, F - 18, 170, F - 76, 222, F - 82); path(part(P, p.here)); ink(GOLD, 0.9 * (1 - gone), 1.5); if (gone < 0.5) flow(P, now, p.here, GOLD, 2, 2); }
      sage(130, F - 12, 8.5, now, 1 - gone); dash(() => ring(130, F - 12, 11, GOLD, 0.9 * gone, 1.3));
      dim(gone, () => { light(176, F - 8, 6.4, LAMP, 1); const P = bez(182, F - 12, 200, F - 50, 226, F - 66); dash(() => { path(P); ink(COLD, 0.8, 1.1); }, [2, 4]); });
    },

    stove({ s, now }) {
      const F = 228, k = ramp(s, 0.3, 2.8), up = ramp(s, 3.2, 6.4), X = 176, Y = F - 12, cut = 1 - 0.6 * up; stage(now, F, [[-90, 1.6], [-220, 1.9], [-350, 1.5], [500, 1.6], [630, 1.9], [760, 1.5]]);
      // 上天：屋顶上面一整片光
      glow(200, 70, 420 * up, 170 * up, GOLD, 0.6 * up); for (let n = 0; n < 15; n++) { const x = 200 + (n - 7) * 30; seg(x, -160, x + (n - 7) * 4, 96 + Math.abs(n - 7) * 4.6, GOLD, 0.4 * up, 0.9); }
      home(200, F, 150, 100);
      // 西南角的神位（奥）：一个小龛。灶：灶台、火、锅
      g.beginPath(); g.rect(62, F - 66, 46, 66); fill('#0f1730'); ink(GOLD, 0.8, 1.1); glow(85, F - 40, 22, 28, WHITE, 0.4); desk(85, F - 16, 16, 16); jar(85, F - 16, 16, 1);
      path([[282, F], [287, F - 38], [341, F - 38], [346, F]]); g.closePath(); fill('#3a3040'); ink(HIDE, 1, 1.4); ell(314, F, 12, 14, 0, Math.PI, TAU); fill('#080d1c'); ink(HIDE, 0.8, 1); glow(314, F - 6, 30, 24, ORA, 0.6); light(314, F - 5 + Math.sin(now * 7) * 0.6, 4, ORA, 1); bowl(314, F - 38, 14, 0.9, 1, now);
      // 讨好的话（粉线）：少往奥去，多往灶去。孔子说不是这样：得罪了上天，哪一头都接不上
      { const P = bez(X + 8, Y, 240, Y - 50, 300, F - 46), Q = bez(X - 8, Y, 140, Y - 44, 104, F - 42); path(part(P, k * cut)); ink(up > 0.5 ? COLD : PINK, 0.9, 1.6); if (up < 0.3) flow(P, now, k, PINK, 2, 2.2); path(part(Q, (1 - 0.7 * k) * cut)); ink(up > 0.5 ? COLD : PINK, 0.7, 1.3); }
      mat(X, F + 6, 22, PALE, 0.7); light(X, Y, 8, LAMP, 1); ring(X, Y, 14, PINK, 0.9 * (1 - up), 1.4); mat(236, F + 10, 22); sage(236, F - 8, 8.5, now);
    },

    zhou({ s, now }) {
      const k = ramp(s, 0.3, 3), w = ramp(s, 2.6, 6.2), go = ramp(s, 4.4, 7), ZX = 286; sky(0.95); plane(112); for (const [x, z] of FAR) tree(x, 144, z, now);
      // 夏、商两代在远处；它们的东西流到周这里，周的花样一层层多起来
      hall(40, 150, 0.36, 0.8); hall(116, 166, 0.42, 0.8);
      { const A = bez(40, 152, 80, 206, 212, 208), B = bez(116, 168, 140, 198, 212, 208); path(part(A, k)); ink(PALE, 0.8, 1.4); path(part(B, k)); ink(TEAL, 0.8, 1.4); flow(A, now, k, LAMP, 3, 2); flow(B, now, k, TEAL, 3, 2); }
      glow(ZX, 166, 150 * w, 100 * w, GOLD, 0.5 * w);
      for (let r = 0; r < 3; r++) { const n1 = 9 + r * 2; for (let n = 0; n < n1; n++) { const t = Math.PI * (1.16 + (0.68 * n) / (n1 - 1)), a = cl(w * 4.4 - r - Math.abs(n - (n1 - 1) / 2) * 0.16), rad = 86 + r * 17, x = ZX + Math.cos(t) * rad * 1.08, y = 176 + Math.sin(t) * rad * 0.78; diamond(x, y, 5.4 - r * 0.6, [GOLD, TEAL, ORA, PINK][(n + r) % 4], a); if (n < n1 - 1 && a > 0.5) { const t2 = Math.PI * (1.16 + (0.68 * (n + 0.5)) / (n1 - 1)); diamond(ZX + Math.cos(t2) * rad * 1.08, 176 + Math.sin(t2) * rad * 0.78, 1.8, GOLD, a); } } }
      hall(ZX, 216, 0.84); dim(w, () => { ding(224, 244, 0.56); bowl(252, 244, 6, 0.9, 1, now); bowl(270, 244, 6, 0.9, 1, now); rack(304, 346, 220, 244); zhong(316, 220, 15, 1); zhong(334, 220, 13, 1); jar(366, 244, 22, 1); });
      // 「我遵从周朝的」：金线一路走到周的堂前
      { const x = lerp(36, 186, go); seg(36, 252, x, 252, GOLD, 0.85, 1.8); sage(x, 240, 8, now); }
    },

    ask({ s, now }) {
      const F = 214, seq = cl((s - 0.3) / 4.6) * 5, ok = ramp(s, 5.2, 7.4), xs = [70, 134, 200, 266, 332], lit = xs.map((_, n) => cl(seq - n)), Y = F - 6; sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F);
      for (let x = 102 - 132 * 4; x < R; x += 132) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); ground(F); for (const x of [-300, -150, 540, 700]) lamp(x, F + 4, 70, 1, now);
      g.beginPath(); g.rect(30, Y, 340, 9); fill('#27324f'); ink(PALE, 0.95, 1.3);
      // 太庙里的东西一样一样摆着；他走到哪一样前面，就问哪一样
      xs.forEach((x, n) => glow(x, Y - 30, 40, 46, GOLD, 0.5 * lit[n]));
      dim(0.5 + 0.5 * lit[0], () => ding(70, Y, 1)); dim(0.5 + 0.5 * lit[1], () => { rack(116, 152, Y - 58, Y); zhong(126, Y - 58, 26, lit[1] * 0.6); zhong(143, Y - 58, 21, lit[1] * 0.6); });
      dim(0.5 + 0.5 * lit[2], () => { desk(200, Y - 22, 24, 22); bowl(190, Y - 22, 7, 0.9, lit[2], now); bowl(210, Y - 22, 7, 0.9, lit[2], now); }); dim(0.5 + 0.5 * lit[3], () => { rack(248, 284, Y - 58, Y); qing(258, Y - 58, 11, lit[3] * 0.6); qing(276, Y - 58, 9, lit[3] * 0.6); }); lamp(332, Y, 54, lit[4], now);
      const i = Math.min(4, Math.floor(seq)), f = seq >= 5 ? 1 : mod(seq, 1), x = lerp(i ? xs[i - 1] : 22, xs[i], ease(f * 1.6)), y = F + 24;
      xs.forEach((q, n) => { if (lit[n] > 0.01) { seg(q, y + 10, q, lerp(y + 10, Y + 10, lit[n]), GOLD, 0.8, 1.1); ell(q, y + 10, 2.4, 2.4); fill(CORE); } });
      // 旁边的人说他不懂礼；一路问下来的这条线，就是礼
      { const P = Array.from({ length: 16 }, (_, n) => [364 - n * 2.2, F + 16 - n * 0.4 + Math.sin(n * 1.2 + now * 3) * 2]); dash(() => { path(part(P, ramp(s, 2.4, 3.8))); ink(COLD, 0.9 * (1 - 0.5 * ok), 1.2); }, [2, 3]); light(372, F + 20, 5.6, LAMP, 0.8); }
      glow(200, y + 10, 220 * ok, 26 * ok, GOLD, 0.5 * ok); seg(22, y + 10, x, y + 10, GOLD, 0.5 + 0.5 * ok, 1.2 + 1.6 * ok); sage(x, y, 8, now); ring(x, y, 17 + Math.sin(now * 2), GOLD, ok, 1.3);
    },

    hide({ s, now }) {
      const F = 226, a = cl((s - 0.4) / 1.6), b = cl((s - 2.6) / 1.8), ok = ramp(s, 4.6, 7), HX = 284; stage(now, F);
      // 靶子是一张绷开的皮。力气大的一箭射穿了，力气小的一箭只扎在皮上：都算中
      seg(262, F + 2, 262, F - 144, PALE, 0.9, 2.4); seg(306, F + 10, 306, F - 124, PALE, 0.9, 2.4);
      path([[262, F - 132], [306, F - 114], [306, F - 22], [262, F - 40]]); g.closePath(); fill('#3a3530'); ink(HIDE, 1, 1.5); path([[276, F - 98], [292, F - 92], [292, F - 58], [276, F - 64]]); g.closePath(); ink(GOLD, 0.8, 1.1);
      [[52, F - 14, 10, HX + 34, F - 88, a], [100, F - 8, 6.4, HX + 3, F - 68, b]].forEach(([x, y, r, ex, ey, t], n) => { const hx = lerp(x + 12, ex, t), hy = lerp(y - 6, ey, t) - Math.sin(Math.PI * t) * 26; if (t > 0) arrow(hx, hy, 1, t < 1 ? -Math.cos(Math.PI * t) * 0.3 : 0, 30); glow(HX, ey, 20 * ok, 20 * ok, GOLD, 0.7 * ok); mat(x, F + 6, r * 2.2, PALE, 0.7); person(x, y, r, ok); ring(x, y, r + 6, GOLD, ok, 1.3); });
    },

    sheep({ s, now }) {
      const F = 220, k = ramp(s, 0.3, 2.6), w = ramp(s, 3, 6); stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [500, 1.6], [630, 1.9], [760, 1.5]]);
      // 祖庙里国君的位置早就空了，每月只剩这一只羊
      hall(300, F, 0.9); dash(() => ring(300, F - 30, 8, KING, 0.9, 1.4));
      // 子贡想把羊省掉（羊淡下去）；孔子舍不得的是礼：一条金线穿过羊，接到庙里
      { const P = [...bez(88, F + 16, 126, F - 22, 168, F + 2, 16), ...bez(168, F + 2, 226, F - 54, 292, F - 34, 20)]; glow(170, F + 10, 50 * w, 34 * w, GOLD, 0.5 * w); path(part(P, w)); ink(GOLD, 0.95, 1.8); flow(P, now, w, GOLD, 3, 2.2); }
      sheep(166, F + 26, 1.15, lerp(1, 0.3, k * (1 - w)));
      { const P = bez(46, F + 4, 96, F - 30, 150, F + 2); path(part(P, k)); ink(TEAL, 0.8, 1.3); } light(40, F + 10, 7.5, TEAL, 1); sage(84, F + 26, 8.5, now);
    },

    flatter({ s, now }) {
      const F = 198, go = ramp(s, 0.3, 4), k = ramp(s, 3.6, 6.6), Y = F + 20, x = lerp(40, 254, go), y = Y - 11 + Math.sin(Math.PI * mod(go * 4.999, 1)) ** 2 * 5; stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [520, 1.6], [640, 1.9], [760, 1.5]]);
      hall(322, F + 4, 0.86); ruler(322, F - 25);
      // 礼是脚下这条直线，一步一停，样样做到
      seg(30, Y, 262, Y, PALE, 0.35, 1); seg(30, Y, x, Y, GOLD, 1, 2.4); for (const q of [61.4, 104.2, 147, 189.8, 232.6]) seg(q, Y - 4, q, Y + 4, GOLD, x > q ? 1 : 0.35, 1.6);
      // 旁边看的人，看到的却是讨好（粉）
      glow(x, y + 12, 34 * k, 20 * k, PINK, 0.6 * k); [[76, 250, 5.4], [122, 244, 4.8], [170, 252, 5.6], [214, 246, 5]].forEach(([a, b, r], n) => { const P = bez(a, b - 6, (a + x) / 2, b - 22, x - 2, y + 15, 14); path(part(P, k)); ink(PINK, 0.7, 1.1); if (k > 0.3) { const [u, v] = along(P, 1 - mod(now * 0.3 + n * 0.27, 1)); ell(u, v, 2, 2); fill(`rgba(${PINK},0.95)`); } light(a, b, r, LAMP, 1); });
      g.beginPath(); g.arc(x, y, 15, 0.12 * Math.PI, 0.88 * Math.PI); ink(PINK, k, 2.6);
      sage(x, y, 8, now);
    },

    loyal({ s, now }) {
      const k = ramp(s, 0.3, 3), w = ramp(s, 3, 6.2), KX = 200, KY = 100; sky(0.95); plane(116); for (const [x, z] of FAR) tree(x, 146, z, now);
      hall(KX, 130, 0.82); glow(KX, KY, 80 * w, 50 * w, GOLD, 0.45 * w); ruler(KX, KY); ring(KX, KY, 14, GOLD, k, 1.3);
      // 往下：君主照着礼用人（直线，一格一格）。往上：臣子把整颗心交上去（整点光变金，一股粗线）
      [[76, 210, 7], [158, 238, 8], [246, 236, 8], [326, 212, 7]].forEach(([x, y, r], n) => {
        const ax = KX + (x - KX) * 0.16, ay = 134, D = Array.from({ length: 13 }, (_, m) => [lerp(ax, x, m / 12), lerp(ay, y - 13, m / 12)]), Q = part(D, k), dx = x - ax, dy = y - 13 - ay, d = Math.hypot(dx, dy);
        path(Q); ink(GOLD, 0.8, 1.1); Q.forEach(([u, v], m) => { if (m % 2 === 0 && m) seg(u - (dy / d) * 3.4, v + (dx / d) * 3.4, u + (dy / d) * 3.4, v - (dx / d) * 3.4, GOLD, 0.8, 1); });
        const e = x < KX ? -1 : 1, U = bez(x + e * 9, y - 6, (x + KX) / 2 + e * 26, (y + KY) / 2 - 4, KX + e * 11, KY + 8); path(part(U, w)); ink(GOLD, 0.25, 6); path(part(U, w)); ink(GOLD, 0.95, 2.2); flow(U, now + n * 0.9, w, GOLD, 3, 2.6);
        mat(x, y + 14, r * 2.4, PALE, 0.7); person(x, y, r, w); ring(x, y, r + 6.5, GOLD, w, 1.3); });
    },

    guan({ s, now }) {
      const F = 228, k = ramp(s, 0.3, 3), x0 = 58, x1 = 342, ys = [0, 1, 2, 3, 4, 5, 6].map((n) => 104 + n * 14), M = 146, A = 10.4 * k, w = Math.sin(now * 1.5), d = -Math.sign(w) * Math.abs(w) ** 0.35 * A; stage(now, F);
      // 一张放大的瑟：两头是岳山，每根弦下面一个弦柱。中间那根弦被拨动：往上荡（快乐）是金的，往下荡（哀愁）是蓝白的，都差一点，碰不到旁边的弦
      for (const x of [56, 344]) seg(x, 206, x, F, GOLD, 0.9, 3); path([[26, 90], [374, 90], [380, 204], [20, 204]]); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1.4); for (let q = 98; q < 204; q += 9) seg(24, q, 376, q, PALE, 0.07, 0.6);
      for (const x of [x0, x1]) { g.beginPath(); g.rect(x - 3, 96, 6, 102); fill('#5a5236'); ink(GOLD, 0.95, 1); } for (const x of [36, 364]) for (const y of ys) { ell(x, y, 1.6, 1.6); fill(CORE); }
      const bow = (dy) => Array.from({ length: 41 }, (_, n) => { const u = n / 40; return [lerp(x0, x1, u), M + dy * Math.sin(Math.PI * u)]; });
      ys.forEach((y, n) => { const bx = 118 + n * 27; if (n !== 3) seg(x0, y, x1, y, PALE, 0.85, 1); path([[bx - 4, y + 7], [bx, y], [bx + 4, y + 7]]); ink(GOLD, 0.9, 1.3); });
      glow(200, M, 150 * k, 26 * k, d < 0 ? GOLD : LAMP, 0.3 * k);
      path(bow(-A)); ink(GOLD, 0.3, 1); path(bow(A)); ink(LAMP, 0.3, 1); { const P = bow(d), c = d < 0 ? GOLD : LAMP; path(P); ink(c, 0.25, 6); path(P); ink(c, 1, 2.2); }
      sage(40, F + 16, 7.5, now);
    },

    altar({ s, now, p, B }) {
      const F = 204, seq = p.fear * 3, sh = cl(seq - 2), past = p.past, xs = [78, 196, 314]; stage(now, F, []);
      dim(1 - 0.62 * past, () => {
        // 三代的牌位：松木、柏木、栗木，后面各是那种树
        pine(xs[0] - 24, F + 2, 1.15); cypress(xs[1] - 24, F + 2, 1.1); tree(xs[2] - 28, F + 2, 1.2, now);
        xs.forEach((x, n) => { const lit = cl(seq - n), c = n === 2 ? RED : GOLD; g.beginPath(); g.rect(x - 20, F - 7, 52, 9); fill('#2a3350'); ink(PALE, 0.8, 1); glow(x + 6, F - 28, 30 * lit, 40 * lit, c, 0.55 * lit); post(x + 6, F - 7, 50, n === 2 && sh > 0.3 ? RED : GOLD); { const P = bez(70, F + 28, (70 + x) / 2 + 20, F - 76 - n * 8, x + 6, F - 52); path(part(P, lit)); ink(LAMP, 0.5, 1); } });
        // 栗木下面：百姓怕得发抖
        for (let n = 0; n < 10; n++) { const [a, b, c] = RND[n + 60], x = 264 + (n % 5) * 22 + Math.floor(n / 5) * 9 + (a - 0.5) * 9 + Math.sin(now * 19 + n * 2.3) * 2.6 * sh, y = F + 15 + Math.floor(n / 5) * 16 + (b - 0.5) * 6 + Math.cos(now * 17 + n) * 1.4 * sh; light(x, y, 4.2 + c, LAMP, 1 - 0.25 * sh); ring(x, y, 7.4 + c, RED, sh, 1.1); }
        ruler(34, F + 22, 7); person(66, F + 32, 6.2);
      });
      // 孔子听到了：三句话，每一句都伸出去又收回来，不再追
      if (B.p.past) { dim(past, () => { mat(196, F + 46, 22); for (let n = 0; n < 3; n++) { const out = ramp(s, 0.4 + n * 1.5, 1.1 + n * 1.5), back = ramp(s, 1.2 + n * 1.5, 2 + n * 1.5), len = 48 * out * (1 - back), t = -Math.PI / 2 + (n - 1) * 0.8; if (len > 0.5) seg(196 + Math.cos(t) * 17, F + 32 + Math.sin(t) * 17, 196 + Math.cos(t) * (17 + len), F + 32 + Math.sin(t) * (17 + len), GOLD, 0.9, 1.6); } sage(196, F + 32, 8.5, now); }); }
    },

    staff({ s, now }) {
      const k = cl((s - 0.3) / 5) * 9, GX = 200, GY = 112; sky(0.95); plane(100); for (const [x, z] of FAR) tree(x, 134, z, now);
      // 「三归」意思不明：三个空的虚线框
      for (const x of [58, 90, 122]) dash(() => { g.beginPath(); g.rect(x - 11, 108, 22, 22); ink(PALE, 0.8, 1.1); });
      hall(GX, 134, 0.6); light(GX, GY, 7.5, LAMP, 1);
      // 手下的人一人只管一件事：九个人，九样东西，一样对一个
      for (let n = 0; n < 9; n++) { const a = cl(k - n), x = 40 + n * 40, y = 226 + (n % 2) * 16, iy = y - 15; if (a <= 0.01) continue; dim(a, () => { path(bez(GX, GY + 26, (GX + x) / 2, 170, x, iy - 22, 12)); ink(PALE, 0.4, 0.8);
        [() => bowl(x, iy, 6.5, 0.8, 0, now), () => jar(x, iy, 17, 1), () => slips(x - 9, iy, 18, 12, 0.3), () => bale(x, iy, 15, 11, 1), () => ding(x, iy, 0.42), () => { zhong(x, iy - 20, 14, 0.4); }, () => coil(x, iy - 2, 7, 1), () => spokes(x, iy - 9, 8, 0.3, GOLD, 1), () => { desk(x, iy - 9, 8, 9); }][n]();
        seg(x, iy + 1, x, y - 6, GOLD, 0.8, 1); person(x, y, 5.4); }); }
    },

    screen({ s, now }) {
      const k = cl((s - 0.4) / 4.4) * 2, done = ramp(s, 5, 7); sky(0.95); hills(98, L, R, 0.85); g.fillStyle = LAND; g.fillRect(L, 98, R - L, 600);
      // 上面一排是国君的：大门口一道照壁，堂上一个放酒杯的土台。下面一排是管仲的：一样一样照着添上
      const row = (Y, c, a, b) => {
        dim(a, () => { g.beginPath(); g.rect(52, Y - 34, 34, 34); fill('#222d4a'); ink(c, 0.95, 1.3); for (let q = Y - 27; q < Y; q += 7) seg(53, q, 85, q, c, 0.3, 0.5); seg(48, Y - 35, 90, Y - 35, c, 1, 2.6); });
        dim(b, () => { path([[190, Y], [196, Y - 13], [228, Y - 13], [234, Y]]); g.closePath(); fill('#3a3440'); ink(c, 0.95, 1.3); for (const x of [204, 220]) bowl(x, Y - 13, 4.4, 0, 0, now); });
      };
      const base = (Y) => { seg(L, Y, R, Y, PALE, 0.5, 1); for (const x of [112, 144]) { g.beginPath(); g.rect(x - 3, Y - 42, 6, 42); fill('#2a3960'); ink(PALE, 0.85, 0.9); } g.beginPath(); g.rect(104, Y - 48, 48, 6); fill('#2a3960'); ink(PALE, 0.85, 0.9); hall(314, Y, 0.5); };
      base(150); row(150, GOLD, 1, 1); ruler(314, 133, 6);
      for (const [x, a] of [[69, cl(k)], [212, cl(k - 1)]]) dash(() => seg(x, 154, x, lerp(154, 202, a), RED, 0.8 * a, 1.1), [2, 4]);
      base(242); row(242, GOLD, cl(k), cl(k - 1)); row(242, RED, cl(k) * done, cl(k - 1) * done); glow(140, 226, 130 * done, 30 * done, RED, 0.3 * done); wrong(314, 225, 6, done);
    },

    music({ s, now }) {
      const F = 220, all = ramp(s, 0.3, 2.2), k = ramp(s, 2.8, 7.2), end = ramp(s, 7, 7.9), C = [200, 150]; stage(now, F);
      rack(28, 116, F - 72, F); [[44, 30], [64, 27], [84, 24], [102, 21]].forEach(([x, h]) => zhong(x, F - 72, h, all * 0.7)); rack(136, 204, F - 60, F); [[150, 11], [170, 10], [190, 9]].forEach(([x, w]) => qing(x, F - 60, w, all * 0.7)); drum(262, F, 17); se(332, F + 2, 44);
      // 开始：各种乐器一齐响，声音并到一处
      glow(C[0], C[1], 60 * all, 50 * all, GOLD, 0.5 * all * (1 - 0.5 * k));
      for (const [x, y] of [[74, F - 80], [170, F - 68], [262, F - 52], [332, F - 12]]) { shout(x, y, all * (1 - 0.7 * k), 30); const P = bez(x, y, (x + C[0]) / 2, y - 46, C[0], C[1], 16); path(part(P, all)); ink(GOLD, 0.7, 1.2); flow(P, now + x, all, GOLD, 2, 1.8); }
      // 放开去：一条线，纯净；一个音一个音分得清；连着不断；直到奏完
      const T = Array.from({ length: 81 }, (_, n) => { const u = n / 80; return [200 + 136 * u - Math.sin(u * TAU) * 62, 150 - 112 * u]; }), Q = part(T, k);
      path(Q); ink(GOLD, 0.22, 7); path(Q); ink(GOLD, 1, 2.2); for (let m = 0; m < 14; m++) { const u = mod(m / 14 + now * 0.04, 1); if (u < k) { const [x, y] = along(T, u); ell(x, y, 3, 3); fill('rgba(255,240,204,1)'); } }
      { const [x, y] = Q.at(-1); light(x, y, 4 + 2 * end, GOLD, k > 0 ? 1 : 0); ring(x, y, 12, GOLD, end, 1.5); }
      sage(180, F + 24, 7.5, now); person(224, F + 30, 6.2);
    },

    duo({ s, now }) {
      const H = 150, vis = ramp(s, 0.2, 2.2), k = ramp(s, 2.4, 4.4), out = cl((s - 4.2) / 3.6), X = 226, Y = 196; sky(0.5); plane(H);
      // 天下没有正道很久了：地上的光都暗着。木铎一响，一圈圈亮过去
      for (const [x, y, r] of WORLD) { const d = Math.hypot(x - X, (y - Y) * 2.4), lit = cl((out * 560 - d) / 70); if (Math.hypot(x - X, y - Y + 20) < 50 || (x > 20 && x < 190 && y > 190)) continue; light(x, y, r, LAMP, 0.28 + 0.3 * lit); heart(x, y, r, lit * 0.85); }
      if (out > 0) for (let n = 0; n < 4; n++) { const t = mod(now * 0.2 + n / 4, 1); ell(X, Y + 20, t * 420, t * 100); ink(GOLD, 0.6 * (1 - t) * cl(out * 3), 1.3); }
      // 边界：土堆上立一根木桩。管边界的小官见过了孔子，出来对学生们说话
      path([[28, 214], [40, 198], [68, 198], [80, 214]]); g.closePath(); fill('#1a2544'); ink(PALE, 0.8, 1.1); post(54, 198, 30, PALE);
      { const x = lerp(86, 132, Math.sin(Math.PI * cl(vis)) * 0.9 + 0), y = 216; person(x, y, 6); ring(x, y, 10.5, LAMP, 0.7, 1); } for (const [x, y] of [[150, 226], [172, 212], [136, 240]]) person(x, y, 4.8);
      // 上天的光落下来，罩成一口铃；孔子是铃里的那一点
      glow(X, 40, 50 * k, 190 * k, GOLD, 0.35 * k); seg(X, -260, X, Y - 70, GOLD, 0.8 * k, 1.4);
      at(X, Y - 70, Math.sin(now * 2.2) * 0.07 * k, () => { dim(k, () => { seg(0, 0, 0, 12, GOLD, 1, 3.4); g.beginPath(); g.moveTo(-13, 12); g.lineTo(13, 12); g.lineTo(24, 64); g.quadraticCurveTo(0, 55, -24, 64); g.closePath(); fill('rgba(58,53,36,0.6)'); ink(GOLD, 1, 1.9); seg(-15, 24, 15, 24, GOLD, 0.6, 0.8); seg(-18, 36, 18, 36, GOLD, 0.6, 0.8); seg(0, 30, 0, 72, GOLD, 0.8, 1.1); }); });
      sage(X, Y + 12, 7, now);
    },

    shao({ s, now, p, B }) {
      const F = 226, wu = B.p.wu ? 1 : 0, fa = wu ? ramp(s, 0, 0.9) : 1, up = ramp(s, 0.3, 3.2), good = ramp(s, 2.2, 6) * (wu ? 0.5 : 1), X = 200, Y = F - 30; stage(now, F, []);
      rack(22, 86, F - 62, F); [[36, 26], [54, 23], [72, 20]].forEach(([x, h]) => zhong(x, F - 62, h, 0.4)); rack(314, 378, F - 54, F); [[328, 10], [346, 9], [364, 8]].forEach(([x, w]) => qing(x, F - 54, w, 0.4)); drum(X, F + 2, 11);
      // 九道乐声升上去：线和线头的卷是「美」，两支曲子都卷到了头；金色是「善」，《韶》一路金到头，《武》金到半路（孔子没说差在哪里）
      glow(X, 60, 210 * ramp(good, 0.9, 1), 50, GOLD, 0.5 * ramp(good, 0.9, 1));
      for (let n = 0; n < 9; n++) { const e = n < 4 ? -1 : 1, x1 = X + (n - 4) * 38, P = bez(X + (n - 4) * 7, Y, X + (n - 4) * 24, 118, x1, 50, 24); for (let q = 1; q <= 16; q++) { const t = Math.PI + q * 0.42, r = 9.5 * (1 - q / 21); P.push([x1 + e * (9.5 + Math.cos(t) * r), 50 + Math.sin(t) * r]); } dim(fa, () => { path(part(P, up)); ink(PALE, 0.85, 1.5); if (good > 0.01) { const G = part(P, up * good); path(G); ink(GOLD, 0.3, 6); path(G); ink(GOLD, 1, 2.3); light(...G.at(-1), 2.6, GOLD, 1); } }); }
      // 跳舞的人：《韶》围成一圈，《武》排成两行
      for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.25 * (1 - p.wu), a = [X + Math.cos(t) * 78, F + 14 + Math.sin(t) * 15], b = [X + ((n % 8) - 3.5) * 21, F + 8 + Math.floor(n / 8) * 16 + Math.sin(now * 2.4 + (n % 8)) * 1.6 * p.wu]; light(lerp(a[0], b[0], p.wu), lerp(a[1], b[1], p.wu), 4.4, LAMP, 1); }
    },

    see({ s, now }) {
      const k = [0, 1, 2].map((n) => ramp(s, 0.3 + n * 1.1, 1.5 + n * 1.1)), back = [0, 1, 2].map((n) => ramp(s, 3.8 + n, 5 + n)), S = [236, 246], a = (n) => (0.3 + 0.7 * k[n]) * (1 - 0.6 * back[n]); sky(0.95); plane(110); for (const [x, z] of FAR) tree(x, 142, z, now);
      // 三件事摆在地上，一高一低：高台上的光（在上位，不宽厚）、祭桌旁的光（行礼，不恭敬）、席子旁的光（丧礼，不悲伤）。孔子的目光一条条收回来，三处都暗下去
      const T = [[66, 116], [176, 176], [330, 190]];
      dim(a(0), () => { for (const [w, y] of [[46, 186], [33, 172], [20, 158]]) { g.beginPath(); g.rect(66 - w, y - 14, w * 2, 14); fill('#1a2544'); ink(PALE, 0.8, 1); } for (let n = 0; n < 4; n++) seg(58, 146 + n * 12, 74, 146 + n * 12, GOLD, 0.5, 0.8); for (const [x, y] of [[20, 200], [38, 208], [104, 204], [122, 196]]) light(x, y, 3.8, LAMP, 0.5); light(66, 116, 9.5, LAMP, 1); ring(66, 116, 16, COLD, 1, 1.6); });
      dim(a(1), () => { desk(212, 178, 22, 18); bowl(204, 178, 6, 0.9, 0, now); bowl(220, 178, 6, 0.9, 0, now); light(176, 176, 7.5, LAMP, 1); ring(176, 176, 12.5, COLD, 1, 1.5); });
      dim(a(2), () => { mat(352, 206, 16, ORA, 0.7); ring(352, 184, 7, ORA, 1, 1.7); light(318, 206, 6.2, LAMP, 1); ring(318, 206, 10.5, COLD, 1, 1.4); });
      T.forEach(([x, y], n) => { const tx = lerp(S[0], x, 0.9), ty = lerp(S[1] - 10, y + 14, 0.9), ex = lerp(tx, S[0], back[n]), ey = lerp(ty, S[1] - 10, back[n]); seg(S[0], S[1] - 10, lerp(S[0], ex, k[n]), lerp(S[1] - 10, ey, k[n]), GOLD, 0.85 * k[n], 1.3); });
      mat(S[0], S[1] + 14, 22); sage(S[0], S[1], 8.5, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
