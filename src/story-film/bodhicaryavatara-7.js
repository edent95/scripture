// 《入菩萨行论》第 7 品（精进：为做好事打起的那股劲）的画面。没有情节，前一半吓醒懒惰的自己（猎人的网、圈里的水牛、热沙上的鱼、过河的船），
// 中间劝自己别灰心（虫子成佛、拔箭、从蔬菜给起、菩提心这辆车），后一半讲几种力量和怎么防着烦恼（狮子、刀刃上的蜂蜜、大象扑进池塘、
// 比剑、一满钵油、怀里的蛇），最后是一团跟着风走的棉絮。颂里说什么就画什么。
// 光的说法和前六品一样：寂天 = 小金光，众生 = 蓝白，烦恼 = 没有手脚的圆红团，狱卒与阎魔 = 红光，差役和拿刀的人 = 淡紫，佛 = 高处没有样子的白光，
// 他的心 = 金线的圆，做过的恶事 = 带刺的小红团，身体 = 一堆东西。小件从第 6 品拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod } from './bodhicaryavatara-kit.js';
import { props } from './bodhicaryavatara-6.js';

export const BEATS = [
  { at: '就像没有风', set: 'wind', dur: 7, p: {} },
  { at: '懒惰是这样生出来的', set: 'couch', dur: 7, p: {} },
  { at: '烦恼（贪爱、嗔恨、糊涂', set: 'net', dur: 7.5, p: {} },
  { at: '待宰的水牛', set: 'buffalo', dur: 7.5, p: {} },
  { at: '每条路都被堵死了', set: 'blocked', dur: 7.5, p: {} },
  { at: '做到一半还搁着', set: 'undone', dur: 7.5, p: {} },
  { at: '热沙上的鱼', set: 'fish', dur: 7, p: {} },
  { at: '得到了人身这条船', set: 'boat', dur: 7.5, p: {} },
  { at: '牛虻、蚊子、苍蝇和虫子', set: 'bugs', dur: 7.5, p: {} },
  { at: '身上扎了一支箭', set: 'arrow', dur: 7.5, p: {} },
  { at: '所有的医生', set: 'doctor', dur: 7.5, p: {} },
  { at: '施舍蔬菜之类', set: 'veg', dur: 8, p: {} },
  { at: '坐上了菩提心这辆车', set: 'chariot', dur: 7.5, p: {} },
  { at: '先要有四种力量', set: 'forces', dur: 7.5, p: {} },
  { at: '大海一样多的劫', set: 'ocean', dur: 7.5, p: {} },
  { at: '盛大法会', set: 'wasted', dur: 7.5, p: {} },
  { at: '这个根的根', set: 'root', dur: 7.5, p: {} },
  { at: '捧出果实来供养他', set: 'wish', dur: 7.5, p: {} },
  { at: '又清凉的莲花里', set: 'lotus', dur: 7.5, p: {} },
  { at: '烧得通红的铁地', set: 'iron', dur: 7, p: {} },
  { at: '先估量自己的条件', set: 'turn', dur: 8, p: {} },
  { at: '低下的粗活', set: 'lowly', dur: 7.5, p: {} },
  { at: '碰到一条死蛇', set: 'crow', dur: 7.5, p: {} },
  { at: '我是狮子的孩子', set: 'lion', dur: 7.5, p: {} },
  { at: '被傲慢撑得硬邦邦', set: 'pride', dur: 7, p: {} },
  { at: '胜利的果实', set: 'pride', dur: 7.5, p: { slay: 1 } },
  { at: '不怕成群的鹿', set: 'deer', dur: 7.5, p: {} },
  { at: '刀刃上的蜂蜜', set: 'honey', dur: 7.5, p: {} },
  { at: '一看到池塘就扑进去', set: 'pond', dur: 7.5, p: {} },
  { at: '力气快用完的时候', set: 'rest', dur: 8, p: {} },
  { at: '练过剑术的敌人', set: 'duel', dur: 7, p: {} },
  { at: '剑掉了，人会吓得', set: 'duel', dur: 7, p: { drop: 1 } },
  { at: '毒碰到了血', set: 'poison', dur: 7, p: {} },
  { at: '端着一满钵油', set: 'oil', dur: 7.5, p: {} },
  { at: '有蛇爬到怀里', set: 'snake', dur: 7, p: {} },
  { at: '一团棉絮', set: 'cotton', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { pride: { slay: 0 }, duel: { drop: 0 } });

const RND = (() => { const r = seeded(389); return Array.from({ length: 700 }, () => [r(), r(), r(), r()]); })();
const DARK = '#1b2646';

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, hills, horse, ink, jar, moon, palm, path, rage, ring, seg, sky, spokes } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, book, stupa, knot, bloom, dash, me, blob, fiend, orb, spear, elephant, heap, village, cot, club } = props(K);
  const base = (gy, a = 1, h = 0.45) => { sky(a); hills(gy - 2, L, R, h); ground(gy); };
  /** 从 y 往下的一片水 */
  const river = (y, now, x0 = L, x1 = R, c = '#0d1a36', w = 1.6) => { g.fillStyle = c; g.fillRect(x0, y, x1 - x0, 500); for (let k = 0; k < 9; k++) { const pts = []; for (let x = x0; x <= x1; x += 8) pts.push([x, y + k * k * 1.7 + Math.sin(x * 0.05 + now * 1.3 + k * 1.3) * w]); path(pts); ink(PALE, 0.7 - k * 0.07, k ? 0.6 : 1.2); } };
  /** 剑：剑柄在 (x, y)，剑尖朝 t */
  const sword = (x, y, t, l, c, a = 1) => { if (a <= 0.01) return; at(x, y, t, () => { path([[6, -2.6], [l - 9, -3.4], [l, 0], [l - 9, 3.4], [6, 2.6]]); g.closePath(); fill(`rgba(52,70,112,${cl(a)})`); ink(c, a, 1.3); seg(8, 0, l - 10, 0, c, 0.45 * a, 0.7); seg(5, -8, 5, 8, GOLD, a, 2); seg(-8, 0, 5, 0, GOLD, a, 3); }); };
  /** 蹲坐的狮子，头朝右，脚在 y=0 */
  const lion = (x, y, k, flip = 1, now = 0) => at(x, y, 0, () => {
    g.scale(k * flip, k); path(curve(-26, -6, -46, -2, -44, -24 + 3 * Math.sin(now * 1.6), 10)); ink(GOLD, 0.95, 2); ell(-44, -26 + 3 * Math.sin(now * 1.6), 3.4, 4.4); fill(`rgba(${GOLD},1)`);
    g.beginPath(); g.moveTo(-30, 0); g.bezierCurveTo(-34, -22, -18, -36, 4, -46); g.lineTo(18, -34); g.quadraticCurveTo(18, -14, 17, 0); g.closePath(); fill('#4a3c1a'); ink(GOLD, 1, 1.4); g.beginPath(); g.ellipse(-16, -10, 13, 11, 0, Math.PI, TAU); ink(GOLD, 0.8, 1.1); seg(-28, 0, -4, 0, GOLD, 1, 3); seg(12, -26, 13, 0, GOLD, 0.6, 1); seg(10, 0, 23, 0, GOLD, 1, 3);
    for (let m = 0; m < 22; m++) { const t = (m / 22) * TAU + 0.05 * Math.sin(now * 1.4 + m); path([[14 + Math.cos(t) * 11, -56 + Math.sin(t) * 11], [14 + Math.cos(t + 0.1) * (20 + (m % 2) * 4), -56 + Math.sin(t + 0.1) * (20 + (m % 2) * 4)]]); ink(m % 2 ? SAFF : GOLD, 1, 2.6); }
    ell(15, -56, 12, 12); fill('#4a3c1a'); ink(GOLD, 1, 1.4); ell(24, -52, 7, 5.4); fill('#4a3c1a'); ink(GOLD, 1, 1.2); ell(30, -54, 1.8, 1.4); fill(`rgba(${GOLD},1)`); for (const e of [4, 17]) { ell(e, -67, 3.4, 3.4); fill('#4a3c1a'); ink(GOLD, 1, 1.1); }
  });
  /** 鹿：站着或跑着，头朝右 */
  const deer = (x, y, k, flip, t, c = RED, a = 1) => at(x, y, 0, () => { g.scale(k * flip, k); for (const [lx, ph] of [[-11, 0], [-8, 1.4], [9, 2.8], [12, 4.2]]) { const w = Math.sin(t + ph) * 7 * (t ? 1 : 0); path([[lx, -16], [lx + w * 0.5, -8], [lx + w, 0]]); ink(c, 0.95 * a, 1.5); } ell(0, -19, 15, 6.4); fill('#2a1a28'); ink(c, a, 1.3); path([[-15, -21], [-19, -25]]); ink(c, a, 1.6); path([[11, -22], [18, -36], [23, -36], [17, -18]]); g.closePath(); fill('#2a1a28'); ink(c, a, 1.2); ell(22, -37, 6, 3.4, 0.35); fill('#2a1a28'); ink(c, a, 1.2); for (const d of [0, 4]) { path([[18 - d, -40], [15 - d, -50], [18 - d, -57]]); ink(c, a, 1.2); seg(15 - d, -49, 10 - d, -54, c, a, 1.1); } for (let m = 0; m < 4; m++) mote(-8 + m * 5, -21 + (m % 2) * 3, 0.9, c, 0.8 * a); });
  /** 小虫：0 蚊子（长嘴），1 苍蝇，2 牛虻，3 爬虫 */
  const bug = (x, y, k, kind, now, a = 1) => { if (a <= 0.01) return; at(x, y, 0, () => { g.scale(k, k); if (kind === 3) { const P = Array.from({ length: 7 }, (_, m) => [-12 + m * 4, -3 - Math.abs(Math.sin(m * 1.1 + now * 3)) * 4]); path(P); ink(LAMP, a, 5); path(P); ink('42,52,84', a, 3); return; }
    const f = Math.sin(now * 38 + kind) * 2; for (const [dx, r] of [[-3, -0.6], [3, 0.4]]) { ell(dx, -7 - f * (dx > 0 ? 1 : -1) * 0.5, 3.2, 8, r); fill(`rgba(${LAMP},${0.3 * a})`); ink(LAMP, 0.85 * a, 0.7); } const w = [2, 4, 4.4][kind]; ell(0, 0, 8, w); fill('#2a3454'); ink(LAMP, a, 1.1); for (let m = 0; m < 3; m++) seg(-4 + m * 3, -w * 0.8, -4 + m * 3, w * 0.8, kind === 2 ? GOLD : LAMP, 0.6 * a, 0.8); ell(9, 0, 3, 3); fill('#2a3454'); ink(LAMP, a, 1.1); if (!kind) seg(12, 1, 20, 4, LAMP, a, 1); for (const q of [-4, 0, 4]) { path([[q, w], [q - 3, w + 5], [q - 1, w + 9]]); ink(LAMP, 0.85 * a, 0.8); } }); };
  /** 小船，吃水线中点在 (x, y) */
  const skiff = (x, y, k, now) => at(x, y + Math.sin(now * 1.5) * 1.4, Math.sin(now * 1.1) * 0.03, () => { g.scale(k, k); g.beginPath(); g.moveTo(-50, -17); g.quadraticCurveTo(-38, 9, -8, 10); g.lineTo(16, 10); g.quadraticCurveTo(42, 8, 54, -20); g.quadraticCurveTo(20, -4, -50, -17); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.5); for (let m = 0; m < 2; m++) path(curve(-42 + m * 7, -7 + m * 6, 6, 4 + m * 5, 46 - m * 8, -9 + m * 7, 10)), ink(GOLD, 0.45, 0.8); });
  return {
    // 0：没有风，帆软塌塌垂着，船停在水上不动，岸上的树也垂着。风来了，帆鼓起来，船动了
    wind({ s, now }) {
      const w = ramp(s, 1.8, 4), go = ramp(s, 2.6, 7), wy = 214, X = lerp(132, 214, go), b = Math.sin(now * 4) * 1.5 * w;
      sky(1); hills(wy, L, R, 0.45); river(wy, now * (0.3 + w), L, R, '#0d1a36', 1 + 2 * w);
      for (let n = 0; n < 11; n++) { const y = 66 + n * 13, x0 = L + mod(now * 190 + n * 217, R - L), P = Array.from({ length: 16 }, (_, q) => [x0 + q * 9, y + Math.sin(q * 0.45 + n) * 4]); path(P); ink(LAMP, 0.75 * w * cl((R - x0) / 120), 1.2); if (n % 3 === 0) { const [ex, ey] = P[15]; path(Array.from({ length: 12 }, (_, q) => [ex + Math.sin(q * 0.5) * (9 - q * 0.6), ey - 8 + Math.cos(q * 0.5) * (8 - q * 0.5)])); ink(LAMP, 0.7 * w, 1.1); } }
      skiff(X, wy + 2, 1.35, now); seg(X, wy - 8, X, wy - 122, GOLD, 1, 2.8); seg(X - 44, wy - 114, X + 44, wy - 114, GOLD, 1, 2);
      const bel = 40 * w; g.beginPath(); g.moveTo(X - 42, wy - 113); g.lineTo(X + 42, wy - 113); if (w > 0.02 || true) { g.quadraticCurveTo(X + 42 + bel, wy - 76, X + lerp(14, 36, w), wy - 34 + b); g.quadraticCurveTo(X + bel * 0.6, wy - lerp(22, 30, w), X - lerp(14, 36, w), wy - 34 - b); g.quadraticCurveTo(X - 42 + bel, wy - 76, X - 42, wy - 113); } g.closePath(); fill('#22345c'); ink(LAMP, 0.95, 1.5); for (let m = -2; m <= 2; m++) { path(curve(X + m * 15, wy - 112, X + m * 13 + bel, wy - 74, X + m * lerp(5, 13, w), wy - 36, 8)); ink(PALE, 0.4, 0.8); }
      pt(X - 30, wy - 21, 5.6, GOLD, 1, now); glow(X - 30, wy - 21, 30, 30, GOLD, 0.35 * w); if (w > 0.1) for (let m = 0; m < 4; m++) seg(X - 74 - m * 22, wy + 8 + m * 3, X - 90 - m * 24, wy + 8 + m * 3, LAMP, 0.7 * go * (1 - m * 0.2), 1.2);
    },
    // 1：他陷在一堆软垫里舒舒服服躺着，光越来越暗，快睡着了；床底下的地已经裂开，火光从下面透上来，他没有察觉
    couch({ s, now }) {
      const gy = 226, sink = ramp(s, 0.4, 3), hell = ramp(s, 2.4, 6);
      base(gy); moon(84, 66, 0.9); village(gy, now);
      glow(200, gy + 42, 260 * hell, 50 * hell, RED, 0.7 * hell); path([[70, gy + 6], [112, gy + 17], [150, gy + 9], [192, gy + 22], [236, gy + 10], [282, gy + 19], [334, gy + 6]]); ink(RED, hell, 2.6); for (let n = 0; n < 14; n++) flame(82 + n * 18.6, gy + 44, 9, (24 + RND[n][0] * 18) * hell, n % 2 ? SAFF : RED, 0.95 * hell, now, n);
      cot(98, gy - 30, 204, gy); for (const [y, w, c] of [[-50, 44, '#3a2a4a'], [-61, 40, '#22345c'], [-72, 36, '#4a3c1a']]) { g.beginPath(); g.rect(296 - w, gy + y, w, 10); fill(c); ink(c === '#4a3c1a' ? GOLD : PALE, 0.95, 1.2); seg(296 - w, gy + y + 5, 296, gy + y + 5, PALE, 0.4, 0.7); }
      const X = 176, Y = gy - 60 + 7 * sink; glow(X, Y, 30, 30, GOLD, 0.45 * (1 - 0.7 * sink)); pt(X, Y, 6, GOLD, 1 - 0.45 * sink, now);
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.16 + n / 4, 1); ring(X + 14 + t * 34, Y - 18 - t * 52, 2.4 + t * 6, LAMP, 0.8 * sink * Math.sin(Math.PI * t), 1.1); }
    },
    // 2：一团红（猎人）拉着弓跟在后面，一张大网已经罩住了他；网口那一头是死神张开的嘴，两排尖牙
    net({ s, now }) {
      const gy = 238, drop = ramp(s, 0.4, 2.2), mouth = ramp(s, 1.8, 5), X = lerp(150, 206, mouth), Y = gy - 13, top = lerp(-60, 112, drop);
      base(gy, 0.85);
      blob(44, gy - 26, 21); { const bx = 76, by = gy - 30, pull = 8 + 3 * Math.sin(now * 2); g.beginPath(); g.arc(bx - 12, by, 30, -1.1, 1.1); ink(GOLD, 1, 2.4); path([[bx + 1.6, by - 26.7], [bx - pull, by], [bx + 1.6, by + 26.7]]); ink(LAMP, 0.95, 1); spear(bx - pull, by, 0.08, 38, RED); }
      const N = (u, v) => { const t = u * 2 - 1, y = lerp(top, gy + 4, v), w = lerp(20, 82, Math.sin((v * Math.PI) / 2)); return [188 + t * w, y + (1 - t * t) * -9 + Math.sin(now * 2 + u * 5) * 1.2]; }; for (let i = 0; i <= 10; i++) { path(Array.from({ length: 9 }, (_, k) => N(cl(i / 10 + k * 0.05 * (i < 9 ? 1 : 0)), k / 8))); ink(FOOD, 0.85, 1); path(Array.from({ length: 9 }, (_, k) => N(cl(1 - i / 10 - k * 0.05 * (i < 9 ? 1 : 0)), k / 8))); ink(FOOD, 0.85, 1); } path(Array.from({ length: 13 }, (_, k) => N(k / 12, 1))); ink(GOLD, 1, 2); for (let k = 0; k < 7; k++) { const [x, y] = N(k / 6, 1); ell(x, y + 2, 3.4, 3.4); fill('#3b3014'); ink(GOLD, 1, 1); }
      { const o = 26 + 26 * mouth, cx = 300, cy = gy - 58; glow(cx + 60, cy, 130, 100, RED, 0.55); path([[cx - 14, cy - o], [cx + 60, cy - o * 1.7], [R, cy - o * 2.2], [R, cy + o * 2.4], [cx + 60, cy + o * 1.6], [cx - 14, cy + o], [cx + 46, cy]]); g.closePath(); fill('#170a14'); path([[R, cy - o * 2.2], [cx + 60, cy - o * 1.7], [cx - 14, cy - o], [cx + 46, cy], [cx - 14, cy + o], [cx + 60, cy + o * 1.6], [R, cy + o * 2.4]]); ink(RED, 1, 2); for (let m = 0; m < 5; m++) { const u = m / 5; for (const e of [-1, 1]) { const x0 = lerp(cx - 12, cx + 40, u), y0 = cy + e * o * lerp(0.97, 0.12, u), x1 = lerp(cx - 12, cx + 40, u + 0.17), y1 = cy + e * o * lerp(0.97, 0.12, u + 0.17); path([[x0, y0], [(x0 + x1) / 2 - 9, (y0 + y1) / 2 - e * 15 * (1 - u * 0.6)], [x1, y1]]); g.closePath(); fill('#e6dcc8'); ink(RED, 0.8, 0.8); } } }
      glow(X, Y, 30, 30, GOLD, 0.45); me(X, Y, now, 1, 5.6);
    },
    // 3：栅栏里一排水牛，被一头头牵走，只剩虚线的影子；门口立着一把刀。最后那头还趴着睡
    buffalo({ s, now }) {
      const gy = 220, B = (x, y, k, a, sleep) => at(x, y, 0, () => { g.scale(k, k); const h = sleep ? 9 : 0; g.globalAlpha = 1; if (!sleep) for (const lx of [-20, -14, 13, 19]) { seg(lx, -16, lx, 0, PALE, a, 4.6); seg(lx, -16, lx, 0, '30,38,66', a, 2.6); } ell(0, -26 + h, 29, 15); fill(DARK); ink(PALE, a, 1.4); path(curve(-28, -30 + h, -36, -22 + h, -33, -8 + h, 6)); ink(PALE, a, 1.3); const hx = 34, hy = sleep ? -8 : -30; ell(hx, hy, 11, 8, 0.35); fill(DARK); ink(PALE, a, 1.4); ell(hx + 9, hy + 4, 5, 4.4); fill('#2c3858'); ink(PALE, a, 1.1); for (const e of [-1, 1]) { path(curve(hx - 3 + e * 3, hy - 7, hx - 14 + e * 14, hy - 16, hx - 9 + e * 17, hy - 25, 8)); ink(GOLD, a, 2.8); } seg(hx + 1, hy - 1, hx + 5, hy, GOLD, a, 1.1); });
      base(gy, 0.9);
      const O = [[354, 0], [282, 1], [210, 2]]; O.forEach(([x, n]) => { const q = ramp(s, 0.6 + n * 1.5, 1.8 + n * 1.5); if (q < 0.98) { g.save(); at(0, 0, 0, () => {}); B(x + q * 90, gy + 14, 1.05, 1 - q, false); g.restore(); } dash([3, 4], () => { ell(x, gy - 13, 30, 15); ink(RED, 0.75 * q, 1.1); ell(x + 34, gy - 18, 11, 8); ink(RED, 0.75 * q, 1.1); }); });
      B(104, gy + 26, 1.5, 1, true); for (let n = 0; n < 3; n++) { const t = mod(now * 0.2 + n / 3, 1); ring(166 + t * 22, gy - 4 - t * 48, 2.6 + t * 5, LAMP, 0.9 * Math.sin(Math.PI * t), 1.2); }
      for (let x = L; x < R; x += 34) { if (x > 366 && x < 420) continue; g.beginPath(); g.rect(x, gy + 6, 6, 44); fill('#3b3014'); ink(GOLD, 0.95, 1.1); } for (const y of [18, 34]) { seg(L, gy + y, 372, gy + y, GOLD, 0.95, 2.6); seg(424, gy + y, R, gy + y, GOLD, 0.95, 2.6); }
      glow(344, 116, 60, 60, RED, 0.6); at(344, 150, 0.12 * Math.sin(now * 1.4), () => { path([[-13, -6], [-15, -62], [8, -70], [13, -6]]); g.closePath(); fill('#33405f'); ink(RED, 1, 1.8); seg(13, -8, 8, -68, LAMP, 0.95, 1.4); g.beginPath(); g.rect(-4, -6, 8, 24); fill('#4a3c1a'); ink(GOLD, 1, 1.3); });
    },
    // 4：他坐在十字路口的席子上，面前有饭有床。四条路一条条被滚下来的大石头堵死；高处一大团红光（阎魔）的目光直直照在他身上
    blocked({ s, now }) {
      const X = 200, Y = 200, gy = 150, look = ramp(s, 2.8, 5);
      base(gy, 0.8); const road = (P) => { path(P); g.closePath(); fill('#1e2a4c'); path([P[0], P[3]]); ink(PALE, 0.7, 1); path([P[1], P[2]]); ink(PALE, 0.7, 1); }; road([[L, 190], [L, 214], [R, 214], [R, 190]].map(([x, y]) => [x, y])); path([[L, 190], [R, 190]]); ink(PALE, 0.75, 1.1); path([[L, 216], [R, 216]]); ink(PALE, 0.75, 1.1); road([[180, 190], [220, 190], [207, gy], [193, gy]].map(([x, y]) => [x, y])); path([[180, 190], [193, gy]]); ink(PALE, 0.75, 1.1); path([[220, 190], [207, gy]]); ink(PALE, 0.75, 1.1); path([[170, 216], [146, 300], [254, 300], [230, 216]]); g.closePath(); fill('#1e2a4c'); path([[170, 216], [146, 300]]); ink(PALE, 0.75, 1.1); path([[230, 216], [254, 300]]); ink(PALE, 0.75, 1.1);
      const rock = (x, y, r, q) => { if (q <= 0.01) return; at(x, lerp(y - 150, y, q * q), (1 - q) * 3, () => { path([[-r, r * 0.3], [-r * 0.8, -r * 0.5], [-r * 0.2, -r * 0.9], [r * 0.5, -r * 0.8], [r, -r * 0.1], [r * 0.8, r * 0.55], [0, r * 0.75]]); g.closePath(); fill('#26262f'); ink(RED, 0.95, 1.6); path([[-r * 0.2, -r * 0.9], [-r * 0.1, -r * 0.1], [-r * 0.6, r * 0.4]]); ink(PALE, 0.45, 0.9); path([[-r * 0.1, -r * 0.1], [r * 0.8, r * 0.1]]); ink(PALE, 0.45, 0.9); }); };
      rock(200, 166, 17, ramp(s, 0.4, 1.4)); rock(92, 198, 26, ramp(s, 1, 2)); rock(308, 198, 26, ramp(s, 1.6, 2.6)); 
      glow(X, Y - 4, 90, 40, RED, 0.6 * look); glow(X, 40, 110, 80, RED, 0.8 * (0.5 + 0.5 * look)); fiend(X, 40, 24, 1, now * 0.4, 0);
      ell(X, Y + 8, 36, 7); fill('#3a2a4a'); ink(GOLD, 0.9, 1.1); bowl(X + 20, Y + 4, 1.4, 1, FOOD); for (const x of [-15, -25]) jewel(X + x, Y + 5, 4, x < -20 ? PINK : AQUA, 1); glow(X, Y - 3, 24, 24, GOLD, 0.4); pt(X, Y - 3, 5.6, GOLD, 1, now); rock(200, 256, 32, ramp(s, 2.2, 3.2));
    },
    // 5：三只罐子：一只还是一团泥，一只刚盘了两圈，一只做到一半。黑影从右边一下子压过来，全都停在那里，他吓得发抖
    undone({ s, now }) {
      const gy = 230, dark = ramp(s, 2.4, 6), X = 62, Y = gy - 12;
      base(gy); 
      const coilpot = (x, n, a = 1) => { ell(x, gy + 8, 34, 7); fill(WALL); ink(PALE, 0.95, 1.2); const W = [20, 25, 29, 31, 31, 28, 23, 17, 14]; for (let m = 0; m < n; m++) { ell(x, gy + 3 - m * 9, W[m], 6.4); fill('#4a3c1a'); ink(GOLD, a, 1.4); } dash([4, 4], () => { for (const e of [-1, 1]) { path([...W.slice(Math.max(0, n - 1)).map((w, m) => [x + e * w, gy + 3 - (m + Math.max(0, n - 1)) * 9]), [x + e * 11, gy - 78], [x + e * 19, gy - 88]]); ink(LAMP, 0.9, 1.3); } ell(x, gy - 88, 19, 4.6); ink(LAMP, 0.9, 1.3); }); };
      coilpot(142, 0); ell(142, gy - 4, 18, 13); fill('#4a3c1a'); ink(GOLD, 1, 1.4); path(curve(130, gy - 8, 140, gy - 16, 152, gy - 6, 6)); ink(GOLD, 0.5, 0.9); coilpot(232, 2); coilpot(322, 5);
      if (dark > 0.01) { const e = lerp(R + 40, 372, dark); const q = g.createLinearGradient(e - 130, 0, e + 40, 0); q.addColorStop(0, 'rgba(4,4,10,0)'); q.addColorStop(1, `rgba(4,4,10,${0.86})`); g.fillStyle = q; g.fillRect(e - 130, -400, R - e + 200, 1100); fiend(e - 26, 92, 24, dark, now, 0); glow(e - 26, 92, 90, 80, RED, 0.6 * dark); }
      const sh = Math.sin(now * 14) * 1.6 * dark; glow(X, Y, 30, 30, RED, 0.6 * dark); rage(X + sh, Y, 0.9 * dark); thread(X + 6, Y - 6, 124, gy - 8, 1 - dark, GOLD, 0.8, 1.2, 14); me(X + sh, Y, now, 1, 5.6);
    },
    // 6：一条鱼被扔在晒烫的沙上，拼命乱跳；沙子底下红得发烫，更大的火还在下面
    fish({ s, now }) {
      const gy = 222, j = Math.abs(Math.sin(now * 3.6)), X = 200 + Math.sin(now * 1.8) * 9, Y = gy - 18 - 62 * j, t = Math.sin(now * 3.6 + 0.6) * 0.75, hell = ramp(s, 2.6, 6);
      sky(0.7); glow(94, 72, 150, 130, SAFF, 0.5); ell(94, 72, 24, 24); fill(`rgba(${SAFF},1)`); for (let m = 0; m < 16; m++) { const a = (m / 16) * TAU + now * 0.1; seg(94 + Math.cos(a) * 31, 72 + Math.sin(a) * 31, 94 + Math.cos(a) * (42 + (m % 2) * 9), 72 + Math.sin(a) * (42 + (m % 2) * 9), SAFF, 0.95, 1.7); }
      const S = []; for (let x = L; x <= R; x += 10) S.push([x, gy + Math.sin(x * 0.03) * 5]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#3a2e22'); path(S); ink(FOOD, 0.95, 1.5); for (let n = 0; n < 200; n++) { const a = RND[n]; mote(L + a[0] * (R - L), gy + 9 + a[1] * 66, 1, FOOD, 0.65); } glow(200, gy + 72, 460, 56, RED, 0.85 * hell); for (let n = 0; n < 40; n++) flame(L + n * 31, gy + 70, 13, (26 + RND[n][0] * 26) * hell, n % 2 ? SAFF : RED, 0.95 * hell, now, n);
      for (let m = 0; m < 12; m++) { const x = 60 + m * 26; path(Array.from({ length: 8 }, (_, q) => [x + Math.sin(q + now * 2.4 + m) * 3.4, gy - 6 - q * 6])); ink(SAFF, 0.45, 1); }
      ell(200, gy + 6, 32 - 12 * j, 5); fill('rgba(10,8,14,0.6)'); at(X, Y, t, () => { g.scale(1.25, 1.25); path([[-26, 0], [-46, -13], [-41, 0], [-46, 13]]); g.closePath(); fill('#25456a'); ink(AQUA, 1, 1.5); g.beginPath(); g.moveTo(-29, 0); g.quadraticCurveTo(-4, -21, 31, -1); g.quadraticCurveTo(-4, 21, -29, 0); g.closePath(); fill('#25456a'); ink(AQUA, 1, 1.7); path(curve(-8, -11, 0, -21, 10, -9, 6)); ink(AQUA, 1, 1.3); path(curve(12, -9, 7, 0, 12, 8, 6)); ink(AQUA, 0.9, 1.1); for (let m = 0; m < 9; m++) { g.beginPath(); g.arc(-16 + (m % 5) * 6, m > 4 ? 4 : -3, 3.4, -1.2, 1.2); ink(AQUA, 0.7, 0.8); } ell(21, -3, 1.9, 1.9); fill('rgba(255,255,255,1)'); });
      for (let m = 0; m < 8; m++) { const a = RND[m + 50], q = mod(now * 1.15 + a[2] * 0.3, 1); mote(200 + (a[0] - 0.5) * 110 * q, gy - Math.sin(Math.PI * q) * 28, 2, FOOD, 0.95 * (1 - q)); }
    },
    // 7：他上了一条船，趁着夜里横渡一条大河，往对岸亮着的地方去；水里翻着红（苦）。身后岸上还有人睡着，那里已经没有船了
    boat({ s, now }) {
      const wy = 196, go = ramp(s, 0.3, 7), X = lerp(134, 238, go);
      sky(1); hills(wy, L, R, 0.35); river(wy, now, L, R, '#1a1530', 3.4); for (let k = 0; k < 7; k++) { path(Array.from({ length: 100 }, (_, m) => { const x = L + m * 12.6; return [x, wy + 10 + k * 13 + Math.sin(x * 0.045 - now * 1.6 + k * 2) * 5]; })); ink(RED, 0.5, 1.1); }
      const bank = (P) => { path(P); g.closePath(); fill('#141c36'); path(P.slice(1, -1)); ink(PALE, 0.95, 1.5); }; bank([[L, 700], [L, 178], [46, 180], [80, 190], [92, 210], [82, 240], [66, 700]]); bank([[R, 700], [R, 170], [356, 172], [320, 184], [306, 204], [316, 236], [330, 700]]);
      glow(356, 146, 110, 80, GOLD, 0.55); for (const [x, k] of [[338, 1.1], [364, 1.5], [410, 1.2], [520, 1.3], [610, 1.1]]) palm(x, 176, 34 * k, 0.95); for (let n = 0; n < 9; n++) bloom(328 + n * 13, 178 + (n % 2) * 5, 3.4, n % 2 ? PINK : GOLD, 1, n); high(352, 108, 6, 1, now);
      cot(10, 162, 62, 180); pt(36, 154, 4.6, LAMP, 0.55, now); for (let n = 0; n < 3; n++) { const t = mod(now * 0.2 + n / 3, 1); ring(32 + t * 14, 142 - t * 34, 2 + t * 4, LAMP, 0.8 * Math.sin(Math.PI * t), 1); } for (const x of [-120, -240]) palm(x, 178, 38);
      skiff(X, wy + 14, 1.35, now); { const a = Math.sin(now * 2.4) * 0.5; seg(X - 20, wy - 14, X - 40 + a * 24, wy + 38, GOLD, 1, 2.4); seg(X - 36 + a * 20, wy + 28, X - 42 + a * 25, wy + 42, GOLD, 1, 5); } glow(X - 6, wy - 10, 36, 36, GOLD, 0.5); pt(X - 6, wy - 10, 6, GOLD, 1, now); dash([4, 5], () => { path(curve(104, wy + 26, 140, wy + 30, X - 56, wy + 24, 14)); ink(GOLD, 0.7, 1.2); });
    },
    // 8：牛虻、蚊子、苍蝇、爬虫，一只只顺着一道金色的路往上飞，越飞越亮，到了最高处都成了和佛一样的白光。他在底下抬头看
    bugs({ s, now }) {
      const gy = 240; base(gy); village(gy, now);
      [[86, 2], [158, 0], [242, 1], [318, 3]].forEach(([x, kind], n) => { const q = ramp(s, 0.8 + n * 0.55, 4.4 + n * 0.6), tx = 200 + (x - 200) * 0.86, P = curve(x, gy - 24, x + (n % 2 ? 26 : -26), 150, tx, 72, 30), i = Math.min(30, Math.round(q * 30)), [px, py] = P[i]; dash([3, 4], () => { path(P); ink(GOLD, 0.35, 1); }); path(part(P, q)); ink(GOLD, q > 0.02 ? 0.95 : 0, 2); flowing(P, now, '255,240,196', q, 1.8, 3, 0.3, n * 0.2);
        for (let m = 1; m < 5; m++) { const t = m * 0.2; if (q > t + 0.06 && q < 1) mote(P[Math.round(t * 30)][0], P[Math.round(t * 30)][1], 2.4, GOLD, 0.8); } bug(x, gy - 22, 1.35, kind, now * 0.4, 0.5); bug(px, py, 1.35, kind, now, 1 - ramp(q, 0.72, 0.96)); glow(px, py, 26 * q, 26 * q, GOLD, 0.6 * q); high(tx, 72, 7, ramp(q, 0.78, 1), now, n); });
      for (const x of [-120, -230, -340, 520, 630, 740]) { high(x, 84, 5.4, 0.9, now, x); dash([3, 4], () => seg(x, 98, x, gy - 34, GOLD, 0.6, 1)); bug(x, gy - 20, 1.1, Math.abs(x) % 3, now); }
      me(200, gy + 16, now, 1, 5.6); thread(200, gy + 8, 200, 96, ramp(s, 5, 7), GOLD, 0.5, 1, 0);
    },
    // 9：身体（一堆东西）上深深扎着一支箭，红光一阵阵往外冒。一把钳子夹住箭往外拔，那一下红得更厉害；拔出来以后，伤口合上，红就退了
    arrow({ s, now }) {
      const gy = 236, pull = ramp(s, 2, 4.4), burst = Math.sin(Math.PI * ramp(s, 1.8, 5)), heal = ramp(s, 4.6, 6.6), X = 178, Y = gy - 34, dx = 112 * pull, dy = -84 * pull, th = 0.45 + 0.15 * Math.sin(now * 4);
      base(gy); village(gy, now);
      glow(X, Y, 70 + 46 * burst, 60 + 40 * burst, RED, (th + 0.4 * burst) * (1 - heal)); glow(X, Y, 100, 80, GOLD, 0.45 * heal);
      for (let m = 0; m < 9; m++) { const a = -2.6 + m * 0.26, r = 24 + 22 * burst + 4 * Math.sin(now * 5 + m); seg(X + Math.cos(a) * 16, Y + Math.sin(a) * 16, X + Math.cos(a) * r, Y + Math.sin(a) * r, RED, (0.6 + 0.4 * burst) * (1 - heal), 1.8); }
      ell(X, gy + 6, 34, 6); fill('#1a2747'); ink(GOLD, 0.8, 1.1); pt(X, Y, 14, GOLD, 0.75 + 0.25 * heal, now); path([[X + 13, Y - 11], [X + 7, Y - 7], [X + 8, Y - 3], [X + 2, Y]]); ink('190,40,40', 1 - heal, 2.6); // 箭扎在这一点光上；拔了，裂口合上
     
      at(X + dx, Y + dy, 0, () => { seg(0, 0, 76, -57, GOLD, 1, 3); if (pull > 0.12) { path([[-7, 5], [2, -7], [9, 2]]); g.closePath(); fill(`rgba(${LAMP},1)`); ink(RED, 1, 1.2); } for (let m = 0; m < 5; m++) { const x = 54 + m * 5.4, y = -40.5 - m * 4; seg(x, y, x + 13, y - 1, LAMP, 1, 1.4); seg(x, y, x + 2, y - 13, LAMP, 1, 1.4); } });
      { const q = ramp(s, 0.6, 1.8), hx = lerp(330, X + 34, q) + dx, hy = lerp(70, Y - 25, q) + dy; for (const e of [-1, 1]) { path([[hx - 6 + e * 2, hy + 4 + e * 3], [hx + 8 + e * 5, hy + 2 + e * 8], [hx + 20, hy + 14], [hx + 46 - e * 7, hy + 36 + e * 6]]); ink(PALE, 1, 3); } ell(hx + 20, hy + 14, 3, 3); fill(`rgba(${GOLD},1)`); glow(hx + 48, hy + 40, 26, 26, GOLD, 0.45); pt(hx + 48, hy + 40, 6, GOLD, 1, now); }
    },
    // 10：左边：寻常的医生用小刀、滚烫的药碗治病，病人疼得发红。右边：最好的医生（佛的白光）只是把柔和的光一滴滴洒下来，病得最重的人也慢慢变亮
    doctor({ s, now }) {
      const gy = 234, soft = ramp(s, 1.6, 6.4); base(gy); 
      const bed = (x, c) => { cot(x, gy - 24, 118, gy); };
      bed(38); glow(54, gy - 34, 34, 34, RED, 0.6 + 0.2 * Math.sin(now * 5)); rage(54, gy - 34, 1); pt(54, gy - 34, 5, LAMP, 0.95, now); at(98, gy - 86 + 7 * Math.sin(now * 2.6), 2.2, () => { path([[4, -3], [28, -4.4], [38, 1], [4, 3]]); g.closePath(); fill('#33405f'); ink(LAMP, 1, 1.5); seg(-14, 0, 4, 0, GOLD, 1, 4); }); pt(114, gy - 100, 5.4, ORA, 1, now); bowl(148, gy - 62, 2.2, 1, SAFF); for (let m = 0; m < 3; m++) { path(Array.from({ length: 7 }, (_, q) => [140 + m * 8 + Math.sin(q + now * 2.6 + m) * 2.4, gy - 78 - q * 4])); ink(SAFF, 0.85, 1.2); } thread(118, gy - 98, 146, gy - 72, 1, ORA, 0.8, 1.2, 4);
      bed(246); const hx = 304, hy = 74; high(hx, hy, 10, 1, now); for (let n = 0; n < 16; n++) { const a = RND[n], t = mod(now * 0.2 + a[0], 1), x = hx + (a[1] - 0.5) * (30 + 84 * t), y = lerp(hy + 20, gy - 32, t); path([[x, y - 6], [x - 2.6, y], [x, y + 3], [x + 2.6, y]]); g.closePath(); fill(`rgba(${WHITE},${0.95 * Math.sin(Math.PI * t)})`); } g.fillStyle = `rgba(${WHITE},0.1)`; path([[hx - 10, hy], [hx + 10, hy], [hx + 58, gy - 28], [hx - 58, gy - 28]]); g.closePath(); g.fill();
      for (let n = 0; n < 6; n++) knot(262 + Math.cos(n) * 15, gy - 36 + Math.sin(n) * 12, 4.6 * (1 - soft * 0.6), 1 - soft, now, n); glow(262, gy - 35, 38, 38, RED, 0.8 * (1 - soft)); glow(262, gy - 35, 48, 48, GOLD, 0.65 * soft); pt(262, gy - 35, 5.4, LAMP, 0.6 + 0.4 * soft, now); if (soft > 0.5) for (let n = 0; n < 5; n++) bloom(268 + n * 22, gy - 28 - Math.sin((n / 4) * Math.PI) * 13, 3.6 * ramp(soft, 0.5, 1), n % 2 ? PINK : GOLD, 1, n);
      seg(200, gy - 128, 200, gy, PALE, 0.3, 1); palm(-90, gy, 40); palm(-250, gy, 36); palm(480, gy, 40); palm(640, gy, 36);
    },
    // 11：他沿着台阶一级级走，手上给出去的东西越来越大：先是一把青菜，再是瓜果，再是宝石；到最高一级，才是自己的身体（一堆东西）。每一样都有人接
    veg({ s, now }) {
      const gy = 246, sx = (i) => 26 + i * 90, sy = (i) => gy - 18 - i * 26, k = ramp(s, 0.4, 6.4) * 3; base(gy);
      for (let i = 0; i < 9; i++) { g.beginPath(); g.rect(sx(i), sy(Math.min(i, 3)), i >= 3 ? R : 90, 400); fill(WALL); seg(sx(i), sy(Math.min(i, 3)), i >= 3 ? R : sx(i + 1), sy(Math.min(i, 3)), GOLD, 1, 1.8); if (i) seg(sx(i), sy(i), sx(i), sy(i - 1), GOLD, 1, 1.8); if (i >= 3) break; } g.fillStyle = WALL; g.fillRect(L, gy - 6, sx(0) - L, 400); seg(L, gy - 6, sx(0), gy - 6, GOLD, 0.9, 1.4);
      const leafy = (x, y) => { for (const [d, h] of [[-13, 18], [-7, 25], [0, 29], [7, 25], [13, 18]]) { path(curve(x, y, x + d * 0.3, y - h * 0.5, x + d, y - h, 6)); ink(LEAF, 1, 1.4); ell(x + d, y - h, 5, 9, d * 0.045); fill('#1f4a3c'); ink(LEAF, 1, 1.3); } seg(x - 6, y - 5, x + 6, y - 5, GOLD, 1, 2.4); };
      const G = [(x, y) => leafy(x, y), (x, y) => { ell(x - 9, y - 11, 12, 11); fill('#5a4a1c'); ink(GOLD, 1, 1.4); for (const d of [-5, 0, 5]) { path(curve(x - 9 + d, y - 21, x - 9 + d * 2.1, y - 11, x - 9 + d, y - 1, 6)); ink(GOLD, 0.7, 0.9); } ell(x + 11, y - 8, 8, 8); fill('#6a3a2a'); ink(ORA, 1, 1.4); ell(x + 2, y - 22, 7, 7); fill('#6a3a2a'); ink(ORA, 1, 1.3); }, (x, y) => { jewel(x - 12, y - 9, 10, AQUA, 1); jewel(x + 11, y - 9, 10, PINK, 1); jewel(x, y - 24, 11, GOLD, 1); }, (x, y) => { heap(x, y, 1.15); }];
      G.forEach((f, i) => { const q = ramp(k, i - 0.1, i + 0.45), x = sx(i) + 54, y = sy(i); glow(x, y - 14, 38, 30, GOLD, 0.35 * q); if (k > i - 0.6) f(x, y); const rx = x + 14, ry = y - 74; pt(rx, ry, 4.6, LAMP, 0.6 + 0.4 * q, now + i); thread(x, y - 34, rx, ry + 8, q, GOLD, 1, 1.6, 0); ring(rx, ry, 11, GOLD, q, 1.3); });
      const i0 = Math.min(2, Math.floor(k)), t = k - i0, X = lerp(sx(i0) + 18, sx(i0 + 1) + 18, t), Y = lerp(sy(i0), sy(i0 + 1), ramp(t, 0.35, 0.85)) - 14 - Math.sin(Math.PI * ramp(t, 0.35, 0.95)) * 10; glow(X, Y, 28, 28, GOLD, 0.5); me(X, Y, now, 1, 5.6);
    },
    // 12：两匹马拉着一辆金色的车往前跑，车上是他和一颗菩提心宝石；路边一处接一处开着花，越往前越亮
    chariot({ s, now }) {
      const gy = 236, go = ramp(s, 0, 7), X = lerp(20, 134, go), t = now * 9; base(gy); glow(420, gy - 40, 280, 130, GOLD, 0.35 + 0.2 * go);
      for (let n = 0; n < 46; n++) { const x = L + mod(n * 27 - now * 46, R - L), f = n % 2; if (f) continue; seg(x, gy + 8, x, gy - 7, LEAF, 0.95, 1.2); bloom(x, gy - 10, 4.4, [PINK, AQUA, GOLD][n % 3], 1, n); }
      seg(L, gy + 16, R, gy + 16, GOLD, 0.8, 1.4); for (let n = 0; n < 24; n++) { const x = L + mod(n * 52 - now * 90, R - L); seg(x, gy + 28, x + 22, gy + 28, PALE, 0.6, 1.2); }
      seg(X + 26, gy - 26, X + 118, gy - 34, GOLD, 1, 3); horse(X + 142, gy + 8, 1.25, t + 1, 1, ['#2c3b66', LAMP, '226,104,80']); horse(X + 124, gy + 15, 1.35, t, 1, ['#3a4a78', '232,240,255', '226,104,80']);
      g.beginPath(); g.moveTo(X - 40, gy - 22); g.lineTo(X + 32, gy - 22); g.quadraticCurveTo(X + 44, gy - 48, X + 30, gy - 62); g.quadraticCurveTo(X + 28, gy - 42, X - 32, gy - 42); g.quadraticCurveTo(X - 44, gy - 40, X - 40, gy - 22); g.closePath(); fill('#4a3c1a'); ink(GOLD, 1, 1.9); for (let m = 0; m < 5; m++) bloom(X - 26 + m * 12, gy - 32, 3, m % 2 ? PINK : AQUA, 1, m); seg(X - 30, gy - 42, X - 30, gy - 132, GOLD, 1, 2.2); g.beginPath(); g.moveTo(X - 66, gy - 116); g.quadraticCurveTo(X - 28, gy - 154, X + 12, gy - 116); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.6); for (let m = -2; m <= 2; m++) seg(X - 28, gy - 134, X - 28 + m * 17, gy - 116, GOLD, 0.6, 0.9); spokes(X - 6, gy - 6, 25, now * 3.4, GOLD, 1);
      glow(X, gy - 62, 60, 60, GOLD, 0.65); jewel(X + 14, gy - 78, 11, GOLD, 1); pt(X - 6, gy - 54, 6.4, GOLD, 1, now); for (let m = 0; m < 4; m++) seg(X - 60 - m * 16, gy - 50 + m * 12, X - 86 - m * 16, gy - 50 + m * 12, GOLD, 0.8 - m * 0.15, 1.4);
    },
    // 13：四队人各跟着一面旗排好阵。第一队身子往前倾（想做）；第二队风吹不动（坚持）；第三队一跳一跳（欢喜）；第四队把担子放在地上歇着（放下）
    forces({ s, now }) {
      const gy = 214; base(gy); const C = [SAFF, GOLD, PINK, AQUA];
      for (let k = -1; k < 5; k++) { const cx = 62 + k * 92, c = C[mod(k, 4)], q = k < 0 || k > 3 ? 1 : ramp(s, 0.3 + k * 1.2, 1.5 + k * 1.2), kind = mod(k, 4); if (q <= 0.01) continue; const fy = 100, wv = kind === 1 ? 0 : Math.sin(now * 3 + k) * 4; seg(cx, gy + 6, cx, lerp(gy, fy, q), GOLD, 1, 2.4); path([[cx, fy + (1 - q) * 100], [cx + 46 * q, fy + 7 + wv + (1 - q) * 100], [cx + 38 * q, fy + 18 + wv + (1 - q) * 100], [cx + 46 * q, fy + 30 + wv + (1 - q) * 100], [cx, fy + 36 + (1 - q) * 100]]); g.closePath(); fill(`rgba(${c},0.42)`); ink(c, q, 1.7);
        for (let n = 0; n < 6; n++) { const lean = kind === 0 ? 5 + 5 * Math.sin(now * 2.4) : 0, hop = kind === 2 ? Math.abs(Math.sin(now * 4 + n)) * 13 : 0, x = cx - 26 + (n % 3) * 27 + lean, y = gy + 18 + Math.floor(n / 3) * 26 - hop; pt(x, y, 5.2, c, q, now + n); if (kind === 3) { seg(x + 6, y + 6, x + 18, y + 6, LAMP, q, 1.6); ell(x + 13, y + 1, 5, 4.6); fill('#3b3014'); ink(GOLD, q, 1.2); } else spear(x + 8 - (kind === 0 ? 9 : 0), y + 7, kind === 0 ? -0.85 : -Math.PI / 2, 27, LAMP, q); } glow(cx, gy + 28, 44, 32, c, 0.3 * q); }
      const all = ramp(s, 5, 7); for (let m = 0; m < 5; m++) seg(20 + m * 88, 80 - 8 * all, 62 + m * 88, 80 - 8 * all, GOLD, 0, 1);
    },
    // 14：他身后是堆成山的过失（带刺的红团），面前是望不到边的海。他一滴一滴往外舀，舀干一整片海，才除得掉一颗
    ocean({ s, now }) {
      const gy = 206, up = ramp(s, 0.3, 2), c = mod(now * 0.45, 1); sky(1); hills(gy, 160, R, 0.3); g.fillStyle = '#111a33'; g.fillRect(L, gy, R - L, 500); river(gy + 6, now, 176, R, '#0c2142', 4); for (let k = 0; k < 6; k++) { path(Array.from({ length: 82 }, (_, m) => { const x = 176 + m * 8; return [x, gy + 14 + k * 15 + Math.sin(x * 0.06 + now * 1.5 + k * 2) * 4]; })); ink(AQUA, 0.6, 1.1); } path([[176, 400], [184, gy + 60], [168, gy + 24], [182, gy], [L, gy], [L, 400]]); g.closePath(); fill('#141c36'); path([[184, gy + 60], [168, gy + 24], [182, gy], [L, gy]]); ink(PALE, 0.95, 1.4);
      for (let r = 0; r < 8; r++) for (let m = 0; m < 26 - r * 2; m++) { const x = 98 - m * 21 - r * 10, y = gy - 9 - r * 17, q = ramp(up * 1.5 - r * 0.07, 0, 0.5); if (x < L) continue; knot(x + (RND[m + r * 9][0] - 0.5) * 6, y, 8.4 * q, q, now, m + r); }
      const X = 150, Y = gy - 13; { const a = c < 0.5 ? c * 2 : 2 - c * 2, bx = lerp(X + 12, X + 48, a), by = lerp(Y - 28, gy + 14, a * a); thread(X + 4, Y - 4, bx, by, 1, GOLD, 1, 1.8, 10); bowl(bx, by, 1.7, c > 0.5 ? 1 : 0.02, AQUA); if (c < 0.3) for (let m = 0; m < 4; m++) mote(X - 10 - m * 4, Y - 20 + c * 80 + m * 3, 2.2, AQUA, 1 - c * 3); } glow(X, Y, 30, 30, GOLD, 0.45); me(X, Y, now, 1, 5.6);
      { const q = ramp(s, 3.4, 6.6); dash([3, 3], () => ring(118, gy - 10, 11, RED, 0.9, 1.3)); knot(118, gy - 10, 8.4, 1 - 0.3 * q, now, 2); } for (let n = 0; n < 4; n++) seg(238 + n * 58, 60 + n * 5, 256 + n * 58, 60 + n * 5, PALE, 0, 1);
    },
    // 15：远处在办供养佛的大法会，塔上灯火通明，人来人往。他独自坐在暗处，手边的灯没点；身边的穷人端着空碗，怕的人缩成一团，他都没有帮过
    wasted({ s, now }) {
      const gy = 220, on = ramp(s, 0.3, 2.4), dim = ramp(s, 2.4, 5.6); base(gy); glow(302, gy - 60, 150, 120, GOLD, 0.6 * on); stupa(302, gy, 1.35); for (let r = 0; r < 4; r++) for (let m = 0; m < 9 - r; m++) { const x = 302 + (m - (8 - r) / 2) * 15, y = gy - 2 - r * 11; flame(x, y, 2.4, 9 * on, GOLD, on, now, m + r); } for (let n = 0; n < 24; n++) { const a = RND[n], x = 218 + mod(a[0] * 620 + now * 7 * (n % 2 ? 1 : -1), 620), y = gy + 10 + a[1] * 14; pt(x, y - Math.abs(Math.sin(now * 3 + n)) * 4, 3.8, LAMP, 1, now + n); if (n % 3 === 0) bloom(x + 7, y - 9, 3.4, n % 2 ? PINK : SAFF, 1, n); } for (const x of [236, 368]) { seg(x, gy, x, gy - 104, GOLD, 1, 2); path([[x, gy - 104], [x + 28, gy - 98 + 3 * Math.sin(now * 3 + x)], [x, gy - 86]]); g.closePath(); fill(`rgba(${SAFF},0.55)`); ink(SAFF, 1, 1.4); }
      const X = 96, Y = gy + 14; const q = g.createLinearGradient(140, 0, 220, 0); q.addColorStop(0, `rgba(5,8,18,${0.55 * dim})`); q.addColorStop(1, 'rgba(5,8,18,0)'); g.fillStyle = q; g.fillRect(L, -400, 220 - L, 1100);
      for (let n = 0; n < 4; n++) { const x = 24 + n * 32 - (n > 1 ? -46 : 0), y = gy + 38 - (n % 2) * 7; pt(x, y, 4.6, LAMP, 0.75, now + n); if (n < 2) bowl(x + 13, y + 5, 1.5, 0); else { rage(x + Math.sin(now * 13) * 1.2, y, 0.7); } } for (const [x, n] of [[-60, 0], [-130, 1], [-210, 2], [-300, 3]]) { pt(x, gy + 34, 4.6, LAMP, 0.75, now + n); bowl(x + 13, gy + 39, 1.5, 0); }
      bowl(X + 24, Y - 3, 1.8, 0); seg(X + 24, Y - 3, X + 24, Y - 11, PALE, 0.95, 1.5); path(Array.from({ length: 6 }, (_, m) => [X + 24 + Math.sin(m + now * 2) * 2, Y - 13 - m * 5])); ink(PALE, 0.4, 1); glow(X, Y, 24, 24, GOLD, 0.4 * (1 - 0.6 * dim)); me(X, Y, now, 1 - 0.35 * dim, 5.6);
    },
    // 16：剖开的地里看得见根。树上的果子是善；往下是粗根，是想做的心；根再往下，连着一颗他常常想着的种子，里面已经看得见将来的果子
    root({ s, now }) {
      const gy = 138, up = ramp(s, 0, 1.4), r1 = ramp(s, 1.2, 3), r2 = ramp(s, 2.8, 4.6), see = ramp(s, 4.4, 6.4), X = 200; sky(1); hills(gy - 2, L, R, 0.45); g.fillStyle = '#1e1a20'; g.fillRect(L, gy, R - L, 500); seg(L, gy, R, gy, LEAF, 0.95, 1.8); for (let n = 0; n < 110; n++) { const a = RND[n]; ell(L + a[0] * (R - L), gy + 10 + a[1] * 150, 1 + a[2] * 2.4, 1 + a[2] * 1.6); ink(FOOD, 0.35, 0.8); } for (const x of [-140, -300, 520, 680]) palm(x, gy, 44);
      path([[X - 9, gy + 4], [X - 5, gy - 34], [X - 26, gy - 60], [X, gy - 44], [X + 26, gy - 60], [X + 6, gy - 34], [X + 9, gy + 4]]); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.4); for (let n = 0; n < 56; n++) { const a = RND[n + 200], t = a[0] * TAU, q = Math.sqrt(a[1]); at(X + Math.cos(t) * q * 72, gy - 76 + Math.sin(t) * q * 34, a[2] * 6, () => { ell(0, 0, 9, 4); fill('#1f3a3c'); ink(LEAF, 0.95, 1); }); } for (const [x, y] of [[-40, -66], [-14, -92], [20, -72], [46, -84], [2, -58]]) { glow(X + x, gy + y, 16, 16, GOLD, 0.6 * up); ell(X + x, gy + y, 6.4, 6.6); fill('#c79a45'); ink('255,232,170', 1, 1.2); }
      for (const [dx, dy, w] of [[-96, 38, 4], [-52, 58, 5], [52, 58, 5], [96, 38, 4]]) { const P = curve(X + dx * 0.05, gy + 2, X + dx * 0.4, gy + dy * 0.3, X + dx, gy + dy, 16); path(part(P, r1)); ink('110,84,40', r1 > 0.02 ? 1 : 0, w); path(part(P, r1)); ink(GOLD, r1 > 0.02 ? 1 : 0, 1.2); } { const P = Array.from({ length: 17 }, (_, m) => [X + Math.sin(m * 0.6) * 5, gy + 2 + m * 3.6]); path(part(P, r1)); ink('110,84,40', r1 > 0.02 ? 1 : 0, 9); path(part(P, r1)); ink(GOLD, r1 > 0.02 ? 1 : 0, 2.4); const P2 = Array.from({ length: 12 }, (_, m) => [X + Math.sin(9.6 + m * 0.6) * 5 * (1 - m / 12), gy + 60 + m * 2.4]); path(part(P2, r2)); ink(GOLD, r2 > 0.02 ? 1 : 0, 3.4); flowing(P.slice().reverse(), now, '255,240,196', r2, 2.4, 3, 0.4); }
      const oy = gy + 108; orb(X, oy, 24 * r2 + 0.6, now, r2); glow(X, oy, 60, 46, GOLD, 0.65 * see); ell(X, oy + 6, 6 * r2, 8 * r2); fill(`rgba(${GOLD},${0.95 * r2})`); if (see > 0.02) { path(curve(X, oy, X - 2, oy - 8, X, oy - 12 * see, 6)); ink(LEAF, 1, 1.6); ell(X, oy - 14 * see, 5.4 * see, 5.4 * see); fill('#c79a45'); ink('255,232,170', 1, 1.2); } if (r2 > 0.02) me(X - 86, oy + 4, now, r2, 5); thread(X - 78, oy + 2, X - 28, oy, r2, GOLD, 0.9, 1.4, 5);
    },
    // 17：左边：做善事的人，心愿像一道金线飘到哪里，哪里就有一只碗捧出果子迎着他。右边：做恶事的人，想要快乐的念头飘到哪里，哪里就有刀剑砍下来
    wish({ s, now }) {
      const gy = 236; base(gy); seg(200, 60, 200, gy, PALE, 0.3, 1); pt(96, gy - 12, 5.6, LAMP, 1, now); glow(96, gy - 12, 36, 36, GOLD, 0.6); pt(304, gy - 12, 5.6, LAMP, 0.85, now); glow(304, gy - 12, 34, 34, RED, 0.6); for (let n = 0; n < 4; n++) knot(278 + n * 17, gy + 8, 5, 1, now, n);
      const V = [[34, 172], [54, 104], [106, 72], [160, 126]]; V.forEach(([x, y], n) => { const q = ramp(s, 0.5 + n * 1.1, 1.7 + n * 1.1), f = ramp(q, 0.75, 1), P = curve(96, gy - 18, (96 + x) / 2 + (n % 2 ? 24 : -24), (gy + y) / 2 - 10, x, y + 22, 18); path(part(P, q)); ink(GOLD, q > 0.02 ? 1 : 0, 1.8); flowing(P, now, '255,240,196', q, 2, 2, 0.4, n * 0.2); glow(x, y, 32, 30, GOLD, 0.55 * f); if (f > 0.02) { for (const [dx, dy] of [[-7, -3], [7, -3], [0, -10]]) { ell(x + dx, y + dy, 6 * f, 6 * f); fill('#c79a45'); ink('255,232,170', f, 1.2); } bowl(x, y + 1, 2.3 * f, 0); }
        const x2 = 400 - x, P2 = curve(304, gy - 18, (304 + x2) / 2 - (n % 2 ? 24 : -24), (gy + y) / 2 - 10, x2, y + 18, 18); path(part(P2, q)); ink(RED, q > 0.02 ? 0.95 : 0, 1.6); const h = Math.max(0, Math.sin(now * 3 + n * 1.4)) * 9 * f; sword(x2 - 24, y - 34 + (1 - f) * -60 + h, 1.05, 48, RED, f); sword(x2 + 24, y - 34 + (1 - f) * -60 + h, 2.09, 48, RED, f); if (f > 0.4) for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU; seg(x2 + Math.cos(t) * 5, y + 13 + Math.sin(t) * 5, x2 + Math.cos(t) * 13, y + 13 + Math.sin(t) * 11, RED, f, 1.5); } });
      palm(-100, gy, 42); palm(-260, gy, 38); palm(500, gy, 42); palm(660, gy, 38);
    },
    // 18：清凉的池水里，大莲花本来合着。佛的光从高处照下来，花瓣一片片打开，里面升起一个个发亮的人
    lotus({ s, now }) {
      const wy = 206, open = ramp(s, 1.4, 4.4), rise = ramp(s, 3.6, 6.6); sky(1); hills(wy, L, R, 0.45); river(wy, now, L, R, '#0c2142', 1.6); high(200, 50, 11, 1, now); glow(200, wy + 14, 520, 46, WHITE, 0.42 * ramp(s, 0.4, 2)); glow(200, 110, 170, 120, WHITE, 0.2 * ramp(s, 0.4, 2)); // 水面一片柔光
      const F = [[-250, 0.95, 14], [-130, 1, 34], [-20, 0.9, 6], [80, 1.25, 34], [200, 1.7, 22], [322, 1.25, 36], [420, 0.9, 8], [530, 1, 34], [650, 0.95, 14]]; F.forEach(([x, k, dy], n) => { const y = wy + dy, q = ramp(open * 1.3 - Math.abs(x - 200) / 1400, 0, 1); for (const e of [-1, 1]) { ell(x + e * 34 * k, y + 5, 19 * k, 5 * k); fill('#1f3a3c'); ink(LEAF, 0.9, 1.1); } glow(x, y - 26 * k, 50 * k * q, 46 * k * q, GOLD, 0.5 * q);
        const petal = (t, l, w, c, f) => { const tx = x + Math.sin(t) * l, ty = y - Math.cos(t) * l, px = Math.cos(t) * w, py = Math.sin(t) * w, mx = (x + tx) / 2, my = (y + ty) / 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx - px, my - py, tx, ty); g.quadraticCurveTo(mx + px, my + py, x, y); g.closePath(); fill(f); ink(c, 1, 1.3); }; for (const m of [-3, 3, -2, 2]) petal(m * lerp(0.09, 0.4, q), (36 - Math.abs(m) * 1.4) * k, 11 * k, PINK, '#4a2c48');
        const r = ramp(rise * 1.2 - Math.abs(x - 200) / 1800, 0, 1); if (q > 0.3) { glow(x, y - (18 + 34 * r) * k, 32 * k, 32 * k, WHITE, 0.6 * q); pt(x, y - (18 + 34 * r) * k, 5.4 * k ** 0.5, GOLD, q, now + n); ring(x, y - (18 + 34 * r) * k, 12 * k, GOLD, 0.95 * r, 1.4); } for (const m of [-1, 1, 0]) petal(m * lerp(0.08, 0.42, q), lerp(36, 25, q) * k, 11 * k, PINK, '#5c3656'); });
      for (let n = 0; n < 14; n++) { const a = RND[n + 60], t = mod(now * 0.12 + a[0], 1); mote(L + a[1] * (R - L), wy - 10 - t * 90, 1.7, PINK, 0.8 * Math.sin(Math.PI * t)); }
    },
    // 19：烧得通红的铁地板，上面一道道化开的铜汁浇下来，刀和矛从两边指着；一点光落下来，弹起来，又跌下去
    iron({ s, now }) {
      const fy = 216, j = mod(now * 0.62, 1), X = 200 + 26 * Math.sin(Math.floor(now * 0.62) * 2.4), Y = fy - 9 - Math.sin(Math.PI * j) * 72, hot = 0.75 + 0.25 * Math.sin(now * 2.4); sky(0.5); const q = g.createLinearGradient(0, fy, 0, 300); q.addColorStop(0, '#d8653a'); q.addColorStop(0.5, '#7a2a22'); q.addColorStop(1, '#2a0e14'); g.fillStyle = q; g.fillRect(L, fy, R - L, 500); glow(200, fy, 620, 130, RED, 0.6 * hot); seg(L, fy, R, fy, SAFF, 1, 2.6); for (let x = L; x < R; x += 48) { seg(x, fy, x + (x - 200) * 0.45, 300, '60,16,16', 0.95, 1.8); ell(x + 12, fy + 6, 2, 1.4); fill('rgba(60,16,16,1)'); } for (const y of [fy + 18, fy + 46]) seg(L, y, R, y, '60,16,16', 0.95, 1.8);
      for (let n = 0; n < 13; n++) { const x = -370 + n * 94 + RND[n][0] * 20; if (Math.abs(x - 200) < 34) continue; const a = ramp(s, 0.3 + (n % 4) * 0.4, 1.8 + (n % 4) * 0.4); { const ty = 84 + (n % 2) * 16, S = Array.from({ length: 20 }, (_, m) => [x + Math.sin(m * 0.5 - now * 6 + n) * (0.5 + m * 0.08), lerp(ty, lerp(ty, fy, a), m / 19)]); path(S); ink(SAFF, 0.98, 6); path(S); ink('255,236,190', 0.95, 2); at(x - 16, ty - 5, 0.85, () => bowl(0, 0, 3.6, 1, SAFF)); glow(x, ty, 34, 26, SAFF, 0.5); } if (a > 0.98) for (let m = 0; m < 4; m++) { const t = mod(now * 1.6 + m / 4 + n * 0.2, 1); mote(x + (m - 1.5) * 13 * t, fy - Math.sin(Math.PI * t) * 15, 2.2, SAFF, 1 - t); } }
      const w = ramp(s, 1, 3); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { const x = 200 + e * (176 - 46 * w + m * 12), y = fy - 28 - m * 40; m === 1 ? spear(x + e * 40, y, e > 0 ? Math.PI : 0, 56, RED, 1) : sword(x + e * 34, y, (e > 0 ? Math.PI : 0) - e * 0.12, 58, RED, 1); }
      glow(X, Y, 34, 34, LAMP, 0.5); pt(X, Y, 6, LAMP, 1, now); for (let m = 1; m < 4; m++) mote(X, Y - m * 9 * (j > 0.5 ? 1 : -1), 3 - m * 0.6, LAMP, 0.5); if (j < 0.14 || j > 0.94) for (let m = 0; m < 8; m++) { const t = Math.PI + (m / 7) * Math.PI; seg(X + Math.cos(t) * 9, fy - 3 + Math.sin(t) * 6, X + Math.cos(t) * 24, fy - 3 + Math.sin(t) * 15, SAFF, 1, 1.6); }
    },
    // 20：两座一样的山。左边那个人没量就上，走到一半折回来了，脚印断在半山腰。右边，他先拿杖在山脚量过，再上，一步步走到顶，顶上亮起来
    turn({ s, now }) {
      const gy = 242; base(gy); const hill = (cx, done) => { path([[cx - 92, gy], [cx - 60, gy - 44], [cx - 44, gy - 50], [cx - 8, gy - 122], [cx + 10, gy - 126], [cx + 44, gy - 64], [cx + 60, gy - 54], [cx + 92, gy]]); g.closePath(); fill('#1c2a4e'); ink(PALE, 0.95, 1.5); for (const [a, b, c, d] of [[-4, -118, -20, -40], [8, -122, 24, -50], [-52, -46, -60, -10], [50, -56, 60, -14]]) seg(cx + a, gy + b, cx + c, gy + d, PALE, 0.35, 0.8); }; hill(104); hill(300); palm(-90, gy, 40); palm(-250, gy, 36); palm(490, gy, 40); palm(650, gy, 36);
      const P = (cx) => [[cx - 88, gy - 12], [cx - 60, gy - 54], [cx - 44, gy - 62], [cx - 26, gy - 98], [cx - 8, gy - 134], [cx + 2, gy - 138]], on = (Q, t) => { const u = cl(t) * (Q.length - 1), i = Math.min(Q.length - 2, Math.floor(u)); return [lerp(Q[i][0], Q[i + 1][0], u - i), lerp(Q[i][1], Q[i + 1][1], u - i)]; }; const steps = (cx, t, c) => { for (let m = 0; m < 17; m++) { if (m / 16 > t) break; const [x, y] = on(P(cx), m / 16); ell(x + (m % 2) * 3, y + 9, 3.4, 2); fill(`rgba(${c},1)`); } };
      const up = 0.58 * ramp(s, 0.2, 2.2), back = ramp(s, 2.6, 4.8), a = up * (1 - back); steps(104, up, PALE); { const [x, y] = on(P(104), 0.58); if (back > 0) { seg(x - 1, y - 8, x + 11, y + 6, RED, back, 2.6); seg(x + 11, y - 8, x - 1, y + 6, RED, back, 2.6); } const [ax, ay] = on(P(104), a); glow(ax - 14 * back, ay, 22, 22, RED, 0.5 * back); pt(ax - 14 * back, ay, 5.4, LAMP, 1 - 0.35 * back, now); }
      const mea = ramp(s, 0.3, 2.2), go = ramp(s, 2.6, 7), [x, y] = on(P(300), go); seg(214, gy, 214, gy - 132 * mea, GOLD, 1, 2.4); for (let m = 0; m < 9; m++) if (m / 8 <= mea) seg(209, gy - m * 16, 219, gy - m * 16, GOLD, 1, 1.5); dash([3, 4], () => seg(214, gy - 128, 302, gy - 128, GOLD, 0.9 * ramp(mea, 0.8, 1), 1.2)); steps(300, go, GOLD); glow(302, gy - 142, 80, 70, GOLD, 0.7 * ramp(go, 0.85, 1)); for (let m = 0; m < 9; m++) { const t = Math.PI + (m / 8) * Math.PI; seg(302 + Math.cos(t) * 16, gy - 140 + Math.sin(t) * 16, 302 + Math.cos(t) * 28, gy - 140 + Math.sin(t) * 28, GOLD, ramp(go, 0.9, 1), 1.6); } glow(x, y, 28, 28, GOLD, 0.5); pt(x, y, 6, GOLD, 1, now);
    },
    // 21：一队人弯着腰挑土、背石头。他起初站在一旁，身上鼓着一个大红圈（傲慢）；圈破了，他也背起一筐走进队里
    lowly({ s, now }) {
      const gy = 226, pop = ramp(s, 1.6, 2.6), join = ramp(s, 2.8, 5), w = R - L; base(gy); village(gy, now); path([[250, gy + 2], [290, gy - 26], [318, gy - 48], [346, gy - 52], [380, gy - 24], [416, gy + 2]]); g.closePath(); fill('#3b3014'); ink(FOOD, 1, 1.5); for (let n = 0; n < 26; n++) { const a = RND[n]; mote(286 + a[0] * 90, gy - 4 - a[1] * 22, 1.4, FOOD, 0.8); }
      const load = (x, y, kind, c) => { if (kind) { path([[x - 13, y - 9], [x - 9, y - 24], [x + 9, y - 25], [x + 14, y - 10]]); g.closePath(); fill('#26304c'); ink(PALE, 1, 1.4); seg(x - 9, y - 23, x + 1, y - 11, PALE, 0.5, 0.9); } else { g.beginPath(); g.moveTo(x - 15, y - 22); g.lineTo(x + 15, y - 22); g.quadraticCurveTo(x + 12, y - 7, x, y - 7); g.quadraticCurveTo(x - 12, y - 7, x - 15, y - 22); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.4); for (let m = 0; m < 4; m++) seg(x - 11 + m * 6, y - 21, x - 6 + m * 5, y - 9, GOLD, 0.55, 0.8); g.beginPath(); g.ellipse(x, y - 22, 14, 8, 0, Math.PI, TAU); fill('#5a4a30'); ink(FOOD, 1, 1.2); } pt(x, y, 5, c, 1, now + x * 0); seg(x - 5, y + 7, x + 5, y + 7, c, 0.7, 1.1); };
      const big = (x, y, kind, c) => at(x, y, 0, () => { g.scale(1.55, 1.55); load(0, 0, kind, c); });
      for (let n = 0; n < 21; n++) { const x = -396 + n * 60; if (n === 10 || (x > 262 && x < 420)) continue; big(x + Math.sin(now * 1.6 + n) * 2.5, gy + 30 - Math.abs(Math.sin(now * 3 + n)) * 4, n % 2, LAMP); }
      const X = lerp(118, 204, join), Y = lerp(gy - 62, gy + 30, ramp(join, 0.3, 1)); if (pop < 0.98) { const r = 36 + 5 * Math.sin(now * 2) + 26 * pop; dash(pop > 0.03 ? [6, 7] : [], () => ring(X, Y - 6, r, RED, 1 - pop, 2.6)); glow(X, Y - 6, r * 1.4, r * 1.4, RED, 0.45 * (1 - pop)); for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU; seg(X + Math.cos(t) * r, Y - 6 + Math.sin(t) * r, X + Math.cos(t) * (r + 13 * pop), Y - 6 + Math.sin(t) * (r + 13 * pop), RED, pop * (1 - pop) * 4, 1.8); } }
      glow(X, Y, 32, 32, GOLD, 0.5); if (join > 0.75) big(X, Y - Math.abs(Math.sin(now * 3)) * 3, 0, GOLD); else me(X, Y, now, 1, 6);
    },
    // 22：一条翻着肚皮的死蛇，乌鸦站在它身上张开翅膀逞威风；它背后的影子，大得像一只金翅鸟
    crow({ s, now }) {
      const gy = 236, puff = ramp(s, 0.8, 4), X = 196, Y = gy - 21, f = Math.sin(now * 2.4) * 2; base(gy); village(gy, now);
      dash([5, 5], () => at(X, Y - 46, 0, () => { const k = puff; if (k < 0.03) return; g.scale(k, k); glow(0, -14, 170, 100, GOLD, 0.35); for (const e of [-1, 1]) { path([[e * 12, -6], [e * 58, -66], [e * 152, -78], [e * 130, -54], [e * 138, -34], [e * 108, -26], [e * 110, -6], [e * 80, -6], [e * 72, 12], [e * 14, 16]]); g.closePath(); ink(GOLD, 0.95, 1.8); for (let m = 0; m < 4; m++) seg(e * (28 + m * 20), -24 - m * 7, e * (62 + m * 21), -6 - m * 14, GOLD, 0.55, 1); } ell(0, -46, 15, 15); ink(GOLD, 0.95, 1.8); path([[12, -50], [30, -42], [13, -38]]); ink(GOLD, 0.95, 1.8); }));
      { const S = Array.from({ length: 34 }, (_, m) => [76 + m * 7.4, gy + 7 + Math.sin(m * 0.5) * 7]); path(S); ink(LEAF, 1, 13); path(S); ink('30,54,56', 1, 10.4); for (let m = 1; m < 33; m++) { const [x, y] = S[m]; seg(x, y - 4, x, y + 4, FOOD, 0.75, 1.4); } const [hx, hy] = S[33]; ell(hx + 7, hy, 12, 8); fill('#1e3638'); ink(LEAF, 1, 1.5); for (const [a, b] of [[-3, -3], [3, 3]]) { seg(hx + 6 + a, hy - 3, hx + 6 + b, hy + 3, LAMP, 1, 1.4); seg(hx + 6 + b, hy - 3, hx + 6 + a, hy + 3, LAMP, 1, 1.4); } seg(hx + 18, hy + 2, hx + 27, hy + 7, RED, 1, 1.5); }
      at(X, Y, 0, () => { const k = 1.25 + 0.15 * puff; g.scale(k, k); for (const e of [-5, 5]) { seg(e, -10, e, 2, GOLD, 1, 1.9); seg(e - 4, 2, e + 5, 2, GOLD, 1, 1.7); } for (const e of [-1, 1]) { path([[e * 7, -28], [e * (20 + 16 * puff), -34 - 24 * puff + f], [e * (24 + 26 * puff), -20 - 20 * puff + f], [e * (19 + 22 * puff), -14 - 11 * puff], [e * (15 + 15 * puff), -8 - 4 * puff], [e * 7, -12]]); g.closePath(); fill('#10131f'); ink(PALE, 1, 1.5); } ell(0, -21, 11, 14); fill('#10131f'); ink(PALE, 1, 1.5); ell(3, -40, 8, 7.4); fill('#10131f'); ink(PALE, 1, 1.5); path([[9, -43], [24, -38], [10, -36]]); g.closePath(); fill('#2a3350'); ink(PALE, 1, 1.3); if (puff > 0.5) for (let m = 0; m < 3; m++) seg(28, -44 + m * 6, 38 + m, -48 + m * 10, PALE, 0.9 * Math.abs(Math.sin(now * 4)), 1.3); mote(5, -41, 1.7, WHITE, 1); });
      me(48, gy + 26, now, 0.8, 5);
    },
    // 23：岩石上蹲着一头大狮子，头上是佛的白光；旁边一头小狮子（他）也挺直了坐着。涌过来的一团团麻烦都不敢上来，往两边退
    lion({ s, now }) {
      const gy = 236, up = ramp(s, 0.6, 2.8), away = ramp(s, 2.8, 6); base(gy); path([[40, gy], [66, gy - 34], [112, gy - 42], [262, gy - 40], [312, gy - 28], [346, gy]]); g.closePath(); fill('#1c2a4e'); ink(PALE, 0.95, 1.6); for (const [a, b, c, d] of [[92, -38, 80, -8], [150, -42, 142, -6], [214, -42, 226, -8], [282, -34, 296, -6]]) seg(a, gy + b, c, gy + d, PALE, 0.35, 0.9); glow(166, gy - 96, 130, 110, GOLD, 0.4); high(184, 50, 6, 1, now); lion(156, gy - 42, 1.35, 1, now);
      { const k = 0.4 + 0.3 * up; glow(262, gy - 62, 60 * up, 60 * up, GOLD, 0.6 * up); lion(262, gy - 40, k, 1, now + 1); pt(262, gy - 40 - 26 * k, 4.6, GOLD, 1, now); }
      for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = 196 + e * (158 + m * 62 + 40 * away) + Math.sin(now * 1.3 + n) * 4, y = gy + 10 + (n % 3) * 12; blob(x, y, 13 - 3 * away, 1 - 0.25 * away); if (m < 3) seg(x - e * 18, y, x - e * 32, y, RED, 0.8 * (1 - away), 1.6); }
    },
    // 24–25：一团大红（傲慢）用绳子牵着几个人往坑里走，那几个人被吹得像鼓胀的皮囊。然后他一剑劈开傲慢，绳子断了，皮囊瘪了；树上的果子一颗颗分到每个人手上
    pride({ s, now, p, B }) {
      const q = p.slay, gy = 230, puff = (B.p.slay ? 1 : ramp(s, 0.4, 2.4)) * (1 - ramp(q, 0.3, 0.7)), pull = B.p.slay ? 1 : ramp(s, 1.6, 6.4); base(gy); { const h = 1 - ramp(q, 0.4, 0.9); path([[312, gy], [330, gy + 80], [R, gy + 80], [R, gy]]); g.closePath(); if (h > 0.02) { fill(`rgba(26,8,16,${h})`); glow(420, gy + 40, 150, 60, RED, 0.7 * h); for (let n = 0; n < 16; n++) flame(338 + n * 30, gy + 66, 12, 52 * h, n % 2 ? SAFF : RED, 0.95 * h, now, n); } }
      const bx = 336, by = 112, cutq = ramp(q, 0.2, 0.55); if (cutq < 0.98) { for (const e of [-1, 1]) { g.save(); g.beginPath(); g.rect(e < 0 ? bx - 100 : bx, 0, 100, 300); g.clip(); blob(bx, by, 40 + 3 * Math.sin(now * 2), 1 - cutq); g.restore(); } glow(bx, by, 80, 70, RED, 0.4 * (1 - cutq)); } if (cutq > 0.05) { seg(bx - 34, by - 46, bx + 30, by + 46, WHITE, 1 - ramp(q, 0.8, 1), 3.4); for (let m = 0; m < 12; m++) { const t = (m / 12) * TAU; seg(bx + Math.cos(t) * 40 * cutq, by + Math.sin(t) * 34 * cutq, bx + Math.cos(t) * 56 * cutq, by + Math.sin(t) * 48 * cutq, RED, 0.9 * (1 - ramp(q, 0.7, 1)), 2); } }
      const XS = [62, 128, 194, 260]; XS.forEach((x0, n) => { const x = x0 - 22 + 46 * pull * (1 - q) + 22 * q, y = gy - 4, r = 8 + 21 * puff; if (puff > 0.03) { ell(x, y - r + 8, r, r * 0.95); fill('rgba(70,26,40,0.55)'); ink(RED, puff, 1.8); g.beginPath(); g.arc(x, y - r + 8, r * 0.72, Math.PI * 1.1, Math.PI * 1.45); ink(PINK, 0.9 * puff, 1.5); for (let m = 0; m < 4; m++) seg(x - r * 0.5 + m * r * 0.33, y + 5, x - r * 0.4 + m * r * 0.27, y - 1, RED, 0.7 * puff, 1); if (cutq < 0.5) { const ty = y - 2 * r + 9; path([[x - 6, ty + 3], [x - 3, ty - 5], [x - 8, ty - 13], [x + 8, ty - 13], [x + 3, ty - 5], [x + 6, ty + 3]]); g.closePath(); fill('#4a1a28'); ink(RED, 1, 1.5); path([[x, ty - 5], [bx - 34, by + 14 - n * 7]]); ink(GOLD, 1, 2); seg(x - 5, ty - 5, x + 5, ty - 5, GOLD, 1, 3); for (let m = 0; m < 3; m++) seg(x - r - 5 - m * 3, y + 6 - m * 5, x - r - 15 - m * 3, y + 6 - m * 5, PALE, 0.7 * pull * (1 - q), 1.2); } } pt(x, y - 8 * puff, 5, LAMP, 0.65 + 0.35 * q, now + n);
        const f = ramp(q, 0.62 + n * 0.05, 0.9 + n * 0.03), fx = lerp(200, x + 15, f), fy = lerp(96, y - 6, f) - Math.sin(Math.PI * f) * 34; if (f > 0.01) { glow(fx, fy, 24, 24, GOLD, 0.6); ell(fx, fy, 8, 8.4); fill('#c79a45'); ink('255,232,170', 1, 1.4); seg(fx, fy - 8, fx + 2, fy - 13, LEAF, 1, 1.4); dash([3, 4], () => { path(curve(204, 100, (200 + x) / 2, 70, x + 15, y - 16, 12)); ink(GOLD, 0.7 * f, 1.2); }); } });
      const a = ramp(q, 0.02, 0.35); if (a > 0.01) { const X = lerp(150, 200, a), Y = 104; glow(X, Y, 60, 60, GOLD, 0.6 * a); pt(X, Y, 6.6, GOLD, a, now); sword(X + 12, Y - 2, lerp(-1.6, 0.12, cutq), 66, GOLD, a); ring(X, Y, 16, GOLD, a, 1.6); }
    },
    // 26：一头狮子稳稳蹲在中间，四面八方涌来成群的鹿（红线画的：烦恼）；冲到跟前全都掉头跑开，它周围空出一大圈
    deer({ s, now }) {
      const gy = 214, turn = ramp(s, 1.8, 3.2), run = ramp(s, 2.6, 7); base(gy); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, y = gy + 4 + (n % 3) * 19, d0 = lerp(300, 96, ramp(s, 0, 2)) + m * 56, d = d0 + run * (60 + m * 8), x = 200 + e * d, flip = turn > 0.5 ? e : -e; if (y > gy + 60) continue; deer(x, y, 1.05 + (n % 3) * 0.14, flip, now * 8 + n, RED, 1); }
      glow(200, gy - 34, 120, 100, GOLD, 0.55); lion(196, gy + 26, 1.45, 1, now); for (let m = 0; m < 3; m++) { const t = mod(now * 0.28 + m / 3, 1); ell(200, gy + 22, 60 + t * 90, 12 + t * 26); ink(GOLD, 0.8 * (1 - t) * turn, 1.6); } pt(202, gy - 14, 5.4, GOLD, 1, now);
    },
    // 27：上边一把大刀，刀刃上挂着蜂蜜；一点光凑上去舔，碰到刀刃就冒出一道红，它还是一次次再来。下边一罐甘露，喝的人越来越亮
    honey({ s, now }) {
      const gy = 238, c = mod(now * 0.32, 1), near = c < 0.5 ? ramp(c, 0, 0.42) : 1 - ramp(c, 0.56, 1), hurt = c > 0.4 ? 1 - ramp(c, 0.6, 1) : 0; base(gy); village(gy, now);
      path([[84, 74], [300, 66], [336, 88], [300, 110], [84, 110]]); g.closePath(); fill('#33405f'); ink(LAMP, 1, 1.9); seg(88, 104, 308, 104, LAMP, 0.7, 1.1); seg(84, 110, 300, 110, WHITE, 1, 2.4); g.beginPath(); g.rect(22, 78, 62, 27); fill('#4a3c1a'); ink(GOLD, 1, 1.6); for (let m = 0; m < 5; m++) seg(31 + m * 11, 80, 31 + m * 11, 103, GOLD, 0.7, 1.4);
      g.beginPath(); g.moveTo(112, 100); g.quadraticCurveTo(200, 88, 290, 100); [[290, 112], [274, 128], [262, 113], [240, 116], [226, 140], [212, 116], [190, 113], [172, 131], [156, 114], [130, 120], [112, 110]].forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); fill('rgba(236,170,60,0.92)'); ink('255,226,140', 1, 1.5); for (const [x, y] of [[274, 126], [226, 138], [172, 129]]) { const t = mod(now * 0.4 + x, 1); ell(x, y + t * 10, 4.4, 6); fill('rgba(244,184,76,1)'); ink('255,236,170', 1, 1.1); } glow(200, 110, 130, 50, GOLD, 0.4);
      const X = lerp(150, 206, near), Y = lerp(200, 128, near); dash([3, 4], () => { path(curve(150, 200, 156, 150, 206, 128, 12)); ink(LAMP, 0.6, 1); }); glow(X, Y, 34, 34, RED, 0.8 * hurt); for (let m = 0; m < 5; m++) { const t = -2.5 + m * 0.5; seg(X + Math.cos(t) * 7, Y + Math.sin(t) * 7, X + Math.cos(t) * 19, Y + Math.sin(t) * 19, RED, hurt, 2); } for (let m = 0; m < 3; m++) { ell(X - 6 + m * 6, Y + 12 + mod(now * 26 + m * 9, 26), 1.8, 3); fill(`rgba(${RED},${0.95 * hurt})`); } pt(X, Y, 5.6, LAMP, 1, now); seg(X - 5, Y + 3, X + 6, Y - 4, RED, 0.95, 1.8);
      const jx = 300, q = ramp(s, 1.4, 5); glow(jx, gy - 20, 70, 60, GOLD, 0.6 * q); jar(jx, gy + 8, 58, 1); for (let m = 0; m < 3; m++) mote(jx - 7 + m * 7, gy - 54 - mod(now * 12 + m * 7, 20), 2.2, '255,240,196', 0.95 * q); thread(jx - 14, gy - 44, 256, gy + 2, q, GOLD, 1, 3, 12); glow(250, gy + 8, 26 + 26 * q, 26 + 26 * q, GOLD, 0.65 * q); ring(250, gy + 8, 14, GOLD, q, 1.5); pt(250, gy + 8, 5.8, GOLD, 1, now);
    },
    // 28：正午的太阳晒得大象浑身冒热气，它一看见长着莲花的池塘，直冲过去扑进水里，水花四溅
    pond({ s, now }) {
      const gy = 214, run = ramp(s, 0.6, 3), dive = ramp(s, 2.8, 4), X = lerp(66, 246, run), Y = lerp(gy + 4, gy + 38, dive), cool = ramp(s, 4, 6); sky(0.55); glow(200, 26, 260, 170, SAFF, 0.5); ell(200, 30, 22, 22); fill(`rgba(${SAFF},1)`); for (let m = 0; m < 16; m++) { const a = (m / 16) * TAU + now * 0.08; seg(200 + Math.cos(a) * 29, 30 + Math.sin(a) * 29, 200 + Math.cos(a) * (40 + (m % 2) * 9), 30 + Math.sin(a) * (40 + (m % 2) * 9), SAFF, 1, 1.7); } hills(gy - 2, L, R, 0.45); g.fillStyle = '#2a2420'; g.fillRect(L, gy, R - L, 500); seg(L, gy, R, gy, FOOD, 0.95, 1.4); for (let n = 0; n < 9; n++) { const x = L + n * 62; if (x < 130) { path([[x, gy + 14], [x + 14, gy + 22], [x + 9, gy + 34], [x + 24, gy + 42]]); ink(FOOD, 0.5, 1); } }
      ell(330, gy + 54, 190, 46); fill('#0c2a4c'); ink(AQUA, 1, 1.8); for (let k = 1; k < 4; k++) { ell(330, gy + 54, 190 - k * 38, 46 - k * 10); ink(AQUA, 0.4, 1); }
      elephant(X, Y, 1.3, { mad: lerp(1, 0.55, cool), t: now * 9 * (1 - cool) }); for (let m = 0; m < 5; m++) { path(Array.from({ length: 7 }, (_, q) => [X - 36 + m * 17 + Math.sin(q + now * 3 + m) * 3, Y - 82 - q * 5])); ink(SAFF, 0.9 * (1 - ramp(s, 3, 4)), 1.4); } if (run > 0.05 && dive < 0.5) for (let m = 0; m < 5; m++) { const t = mod(now * 1.4 + m / 5, 1); ell(X - 56 - t * 36, gy + 2 - t * 10, 4 + t * 7, 3 + t * 5); ink(FOOD, 0.8 * (1 - t) * run, 1.1); }
      if (dive > 0.02) { g.save(); g.beginPath(); g.rect(140, gy + 40, 400, 200); g.clip(); ell(330, gy + 54, 190, 46); fill('rgba(12,42,76,0.94)'); g.restore(); ell(X + 4, gy + 42, 66, 9); ink(LAMP, dive, 1.8); const sp = 1 - ramp(s, 5.6, 7.5) * 0.45; for (let n = 0; n < 34; n++) { const a = RND[n + 100], e = n % 2 ? 1 : -1, t = mod(now * 0.9 + a[2], 1), x = X + e * (28 + a[0] * 26 + t * 58), y = gy + 38 - Math.sin(Math.PI * t) * (36 + a[1] * 74) * sp; path([[x, y - 5], [x - 2.4, y + 1], [x, y + 3.4], [x + 2.4, y + 1]]); g.closePath(); fill(`rgba(${AQUA},${0.95 * dive})`); } for (let m = 0; m < 3; m++) { const t = mod(now * 0.4 + m / 3, 1); ell(X, gy + 48, 58 + t * 70, 9 + t * 18); ink(LAMP, 0.8 * (1 - t) * dive, 1.4); } }
      for (const [x, y, k] of [[372, 40, 0.9], [330, 76, 1], [446, 60, 0.9], [200, 70, 0.7]]) { ell(x + 14, gy + y + 3, 17 * k, 4.4 * k); fill('#1f4a3c'); ink(LEAF, 1, 1.1); lotus(x, gy + y, k, PINK, '#4a2c48'); }
    },
    // 29：他扛着一块大石头往前走，光越来越弱；走不动了，就把它放下来坐着歇。歇亮了，再扛起来放到该放的地方，松手，去扛下一块
    rest({ s, now }) {
      const gy = 236, a = ramp(s, 0, 1.8), down = ramp(s, 1.8, 2.6), rec = ramp(s, 2.6, 4), up = ramp(s, 4, 4.6), b = ramp(s, 4.6, 6.2), put = ramp(s, 6.2, 7), X = lerp(lerp(50, 142, a), 246, b), carry = down < 0.5 ? 1 - down * 2 : put > 0.5 ? 0 : up, tired = a * (1 - rec); base(gy); village(gy, now);
      const stone = (x, y, r, c = PALE) => { path([[x - r, y], [x - r * 0.9, y - r * 0.95], [x - r * 0.2, y - r * 1.25], [x + r * 0.75, y - r * 1.1], [x + r, y - r * 0.2], [x + r * 0.9, y]]); g.closePath(); fill('#26304c'); ink(c, 1, 1.7); path([[x - r * 0.2, y - r * 1.25], [x - r * 0.1, y - r * 0.5], [x + r * 0.9, y - r * 0.4]]); ink(c, 0.5, 1); };
      for (const [x, y] of [[292, 0], [336, 0], [314, -26]]) stone(x + 14, gy + 6 + y, 20, GOLD); glow(320, gy - 14, 70, 50, GOLD, 0.35 + 0.35 * put); stone(-22, gy + 6, 20); stone(-74, gy + 6, 20); stone(8, gy + 8, 16);
      const sx = lerp(X + (1 - carry) * 30, 283, 0) , placed = put; const px = lerp(sx, 358, placed), py = lerp(lerp(gy + 6, gy - 28, carry), gy - 20, placed); stone(px, py, 21, placed > 0.9 ? GOLD : PALE);
      const Y = gy - 12 + 5 * (carry ? 1 : 0); glow(X, Y, 26 + 26 * rec, 26 + 26 * rec, GOLD, 0.5 * (1 - 0.7 * tired)); if (tired > 0.2) for (let m = 0; m < 3; m++) { ell(X - 16 - m * 7, Y - 12 + mod(now * 18 + m * 7, 20), 1.8, 3); fill(`rgba(${AQUA},${0.95 * tired})`); } if (rec > 0.1 && up < 0.5) for (let m = 0; m < 2; m++) ring(X, Y, 13 + m * 8, GOLD, 0.95 * rec, 1.4); me(X, Y, now, 1 - 0.45 * tired, 5.8); { const nx = ramp(s, 7, 8); path(curve(X - 10, gy + 20, 130, gy + 40, 24, gy + 18, 14)); dash([4, 4], () => ink(GOLD, 0.95 * nx, 1.5)); path([[34, gy + 14], [24, gy + 18], [34, gy + 26]]); ink(GOLD, nx, 1.7); }
    },
    // 30–31：他和一团拿剑的红对打，两把剑一次次架在一起。忽然他的剑脱手掉在地上，地底下的火光冒上来；他一惊，马上把剑抓回手里
    duel({ s, now, p, B }) {
      const d = B.p.drop ? 1 : 0, gy = 232, fall = d * ramp(s, 0.5, 1.4), grab = d * ramp(s, 2, 2.9), lost = fall * (1 - grab), t = now * 3.4, cl1 = Math.sin(t) * (1 - lost), hell = d * ramp(s, 0.8, 2) * (1 - 0.5 * ramp(s, 3.4, 6)); base(gy, 0.9); glow(200, gy + 46, 380 * hell, 54 * hell, RED, 0.75 * hell); for (let n = 0; n < 26; n++) flame(-190 + n * 31, gy + 60, 11, (24 + RND[n][0] * 24) * hell, n % 2 ? SAFF : RED, 0.95 * hell, now, n);
      const bx = 296 - 10 * lost, by = gy - 58, X = 108, Y = gy - 48 + 24 * lost * (1 - grab); blob(bx, by, 32 + 2 * Math.sin(now * 2)); rage(bx, by, 0.4); sword(bx - 26, by + 4, Math.PI + 0.42 + 0.38 * cl1, 98, RED);
      const gx = 164, g2 = gy - 1; if (lost > 0.01) { const k = grab > 0 ? 1 - grab : fall; sword(lerp(X + 14, gx, k), lerp(Y - 2, g2, k * k), lerp(-0.42, 0.02 + (1 - fall) * 5, k), 98, GOLD); if (grab < 0.1) { thread(X + 6, Y + 6, gx, g2 - 6, ramp(s, 1.5, 2.1), GOLD, 1, 2, 4); for (let m = 0; m < 5; m++) { const a = -2.7 + m * 0.5; seg(X + Math.cos(a) * 13, Y + Math.sin(a) * 13, X + Math.cos(a) * 24, Y + Math.sin(a) * 24, WHITE, fall, 1.8); } } } else { sword(X + 14, Y - 2, -0.42 - 0.38 * cl1, 98, GOLD); const hit = Math.max(0, Math.cos(t * 2)) ** 6; for (let m = 0; m < 9; m++) { const a = (m / 9) * TAU; seg(200 + Math.cos(a) * 5, gy - 88 + Math.sin(a) * 5, 200 + Math.cos(a) * (9 + 17 * hit), gy - 88 + Math.sin(a) * (9 + 17 * hit), WHITE, 0.45 + 0.55 * hit, 1.6); } }
      glow(X, Y, 48, 48, GOLD, 0.55); ring(X, Y, 15, GOLD, 0.95, 1.6); pt(X, Y, 6.8, GOLD, 1, now); ell(X, gy + 3, 22, 4.4); ink(GOLD, 0.7, 1);
    },
    // 32：他的心（金圆）上有一个小缺口，一滴毒从缺口滴进去，顺着血脉一样的细线越爬越远，把整颗心都染黑了一半
    poison({ s, now }) {
      const X = 200, Y = 150, r = 78, enter = ramp(s, 0.4, 1.8), sp = ramp(s, 1.6, 6.8), PC = '150,206,90'; base(246); orb(X, Y, r, now); g.save(); ell(X, Y, r - 3, r - 3); g.clip(); glow(X, Y - r, r * 2.1 * sp, r * 2.1 * sp, PC, 0.6 * sp); const branch = (x, y, a, l, d, t0) => { const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l, P = curve(x, y, (x + x1) / 2 + Math.sin(a * 3) * 7, (y + y1) / 2, x1, y1, 10); path(P); ink(RED, 0.6, 1 + d * 0.5); const q = ramp(sp, t0, t0 + 0.24); if (q > 0.01) { path(part(P, q)); ink(PC, 1, 1.6 + d * 0.9); if (q < 1) { const [ex, ey] = P[Math.min(10, Math.round(q * 10))]; mote(ex, ey, 3, PC, 1); } } if (d > 0) for (const e of [-0.5, 0.45]) branch(x1, y1, a + e, l * 0.78, d - 1, t0 + 0.19); }; branch(X, Y - r, Math.PI / 2, 42, 4, 0); g.restore();
      g.beginPath(); g.arc(X, Y, r, -Math.PI / 2 - 0.13, -Math.PI / 2 + 0.13); ink('10,14,30', 1, 6); for (const e of [-1, 1]) seg(X + e * 11, Y - r - 7, X + e * 9, Y - r + 7, RED, 1, 2.2); { const y = lerp(22, Y - r, enter); if (enter < 1) { path([[X, y - 14], [X - 7, y], [X, y + 7], [X + 7, y]]); g.closePath(); fill(`rgba(${PC},1)`); ink('214,240,160', 1, 1.4); } } for (let m = 0; m < 2; m++) { const t = mod(now * 0.5 + m / 2, 1); ell(X, 20 + t * 46, 2.4, 4.4); fill(`rgba(${PC},${0.95 * (enter >= 1 ? 1 : 0) * Math.sin(Math.PI * t)})`); } mix(X, Y, 6, GOLD, PC, 0.5 * sp, 1 - 0.3 * sp, now);
    },
    // 33：他捧着一只满到边的大油钵，一步步走过去，油面几乎不动；两边紧挨着一排拿刀的人，刀尖都朝着他
    oil({ s, now }) {
      const gy = 214, go = ramp(s, 0, 7), X = lerp(116, 204, go), Y = gy + 14 - Math.abs(Math.sin(go * Math.PI * 5)) * 2; base(gy, 0.95); for (const e of [0, 1]) for (let n = 0; n < 12; n++) { const x = L + 24 + n * 104 + e * 52, y = e ? gy + 52 : gy - 14, d = Math.abs(x - X), aim = Math.atan2(Y - 20 - y, X - x), t = d < 130 ? aim : e ? -Math.PI / 2 : -Math.PI / 2; if (e && d < 24) continue; pt(x, y, 5, VIO, 1, now + n); sword(x + Math.cos(t) * 8, y + Math.sin(t) * 8, t, d < 130 ? Math.min(46, d * 0.42 + 12) : 40, VIO); }
      dash([4, 4], () => seg(L, gy + 26, X - 14, gy + 26, GOLD, 0.8, 1.3)); glow(X, Y - 30, 74, 56, GOLD, 0.6); pt(X, Y, 6.4, GOLD, 1, now); for (const e of [-1, 1]) seg(X + e * 4, Y - 4, X + e * 17, Y - 20, GOLD, 1, 2); const by = Y - 44; g.beginPath(); g.moveTo(X - 36, by); g.bezierCurveTo(X - 34, by + 34, X + 34, by + 34, X + 36, by); g.closePath(); fill('#26304c'); ink(LAMP, 1, 2); ell(X, by, 36, 7.4 ); fill('#d9a640'); ink('255,232,160', 1, 1.8); path(curve(X - 25, by + Math.sin(now * 2) * 0.6, X, by - 2.4, X + 21, by, 8)); ink('255,246,210', 0.95, 1.3); g.beginPath(); g.ellipse(X, by, 36, 7.4, 0, 0.2, 2.9); ink('255,246,210', 1, 2.4);
      if (Math.sin(now * 0.9) > 0) ell(X + 37, by + 4, 1.8, 2.8), fill('rgba(244,196,96,1)'); 
    },
    // 34：他坐着打瞌睡，一条蛇爬上来盘在他怀里；他一下子跳得老高，蛇扑了个空
    snake({ s, now }) {
      const gy = 234, crawl = ramp(s, 0.2, 2.6), jump = ramp(s, 2.9, 3.4), X = 218, Y = lerp(gy - 14, 112 + 5 * Math.sin(now * 2), jump); base(gy); village(gy, now); ell(X, gy + 7, 54, 9); fill('#3a2a4a'); ink(GOLD, 1, 1.4); for (let m = 0; m < 6; m++) seg(X - 40 + m * 16, gy + 3, X - 43 + m * 16, gy + 11, GOLD, 0.5, 0.9);
      if (jump < 0.5) for (let n = 0; n < 3; n++) { const t = mod(now * 0.25 + n / 3, 1); ring(X + 12 + t * 22, Y - 16 - t * 44, 3 + t * 5, LAMP, 0.9 * Math.sin(Math.PI * t), 1.2); }
      { const hx = lerp(70, X - 2, crawl), S = Array.from({ length: 30 }, (_, m) => { const u = m / 29, x = hx - (1 - u) * lerp(150, 92, crawl); return [x, gy + 2 + Math.sin(m * 0.62 + now * 3 * (1 - jump * 0.7)) * 7 * (1 - u * 0.6) - (u > 0.72 ? (u - 0.72) * 122 * (0.35 + 0.65 * crawl) : 0)]; }); path(S); ink(LEAF, 1, 11); path(S); ink('24,58,52', 1, 8); for (let m = 2; m < 28; m += 2) { const [x, y] = S[m]; mote(x, y, 1.9, GOLD, 1); } const [ex, ey] = S[29]; ell(ex + 7, ey - 3, 12, 7.4, -0.3); fill('#183a34'); ink(LEAF, 1, 1.7); mote(ex + 10, ey - 6, 1.9, RED, 1); path([[ex + 18, ey - 7], [ex + 27, ey - 10]]); ink(RED, 1, 1.6); seg(ex + 27, ey - 10, ex + 33, ey - 14, RED, 1, 1.3); seg(ex + 27, ey - 10, ex + 34, ey - 8, RED, 1, 1.3); }
      if (jump > 0.02) { for (let m = -2; m <= 2; m++) seg(X + m * 11, Y + 24, X + m * 11, Y + 24 + 38 * jump, GOLD, 0.95 * jump, 2); for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU; seg(X + Math.cos(t) * 17, Y + Math.sin(t) * 17, X + Math.cos(t) * 28, Y + Math.sin(t) * 28, WHITE, 0.95 * jump, 1.9); } } glow(X, Y, 30 + 34 * jump, 30 + 34 * jump, GOLD, 0.35 + 0.35 * jump); pt(X, Y, 6.4, GOLD, 0.55 + 0.45 * jump, now);
    },
    // 35：棉花田上起了风，一团白棉絮离开棉桃，风往哪边它就往哪边，越飘越高；他也跟在同一阵风里，一路上底下的灯都亮了
    cotton({ s, now }) {
      const gy = 236, go = ramp(s, 0.8, 8), P = [...curve(56, gy - 58, 118, 40, 184, 122, 20), ...curve(184, 122, 232, 180, 306, 78, 20)], i = Math.min(41, Math.round(go * 41)), [x, y0] = P[i], y = y0 + Math.sin(now * 1.6) * 4; base(gy); glow(320, 80, 170, 110, GOLD, 0.35 * go);
      for (let n = 0; n < 26; n++) { const bx = L + 14 + n * 48 + RND[n][0] * 12, h = 36 + RND[n][1] * 18, sw = 6 + 4 * Math.sin(now * 2 + n); path(curve(bx, gy + 8, bx, gy - h * 0.5, bx + sw, gy - h, 8)); ink(LEAF, 1, 1.6); for (const [k, e] of [[0.35, -1], [0.55, 1]]) { ell(bx + sw * k + e * 7, gy - h * k, 8, 3.6, e * 0.5); fill('#1f4a3c'); ink(LEAF, 1, 1); } if (n === 10 && go > 0.02) { path([[bx + sw - 6, gy - h - 4], [bx + sw, gy - h + 3], [bx + sw + 6, gy - h - 4]]); ink(FOOD, 1, 2); } else for (const [dx, dy] of [[-5, -2], [5, -2], [0, -7]]) { ell(bx + sw + dx, gy - h + dy, 5.4, 5); fill('#e9edf8'); ink(PALE, 0.95, 0.9); } }
      for (let n = 0; n < 9; n++) { path(P.map(([a, b], m) => [a + (m - 20) * 7, b - 44 + n * 12 + Math.sin(m * 0.3 + n) * 4])); dash([26 + n * 3, 34], () => { g.lineDashOffset = -now * 95 - n * 40; ink(LAMP, 0.55, 1.2); g.lineDashOffset = 0; }); } path(P.slice(0, Math.max(2, i + 1))); ink(GOLD, 0.95, 1.8); for (let m = 0; m < 7; m++) { const lx = 40 + m * 54, q = ramp(x - lx, 0, 50); bowl(lx, gy + 18, 1.7, 0); flame(lx, gy + 17, 3.6, 15 * q, GOLD, q, now, m); glow(lx, gy + 10, 28 * q, 24 * q, GOLD, 0.6 * q); }
      glow(x, y, 46, 42, WHITE, 0.55); for (const [dx, dy, r] of [[-13, 3, 11], [13, 2, 11], [0, -9, 13], [-6, 9, 10], [8, 10, 9], [0, 1, 13]]) { ell(x + dx, y + dy, r, r * 0.92); fill('#eef1fa'); } for (const [dx, dy, r] of [[-13, 3, 11], [13, 2, 11], [0, -9, 13]]) { g.beginPath(); g.arc(x + dx, y + dy, r * 0.7, 3.6, 5.6); ink('150,164,204', 0.95, 1.1); } for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU + 0.2; path(curve(x + Math.cos(t) * 18, y + Math.sin(t) * 16, x + Math.cos(t + 0.3) * 27, y + Math.sin(t + 0.3) * 23, x + Math.cos(t + 0.2) * 33, y + Math.sin(t + 0.2) * 28, 5)); ink('238,241,250', 0.9, 1); }
      { const [mx, my] = P[Math.max(0, i - 8)]; glow(mx - 10, my + 14, 34, 34, GOLD, 0.6); pt(mx - 10, my + 14, 6.4, GOLD, 1, now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
