// 《回诤论》的画面。零件借《中论颂》的（同一位作者龙树，说法一致）：
// ・答的人（龙树）= 橙光，问的人（反对的人）= 青光，都坐草垫。别的「人」= 蓝白光。佛 = 莲花座上的金光。
// ・实线 = 大家以为它自己就立得住；虚线 = 找不到能独立的它（没有自性）。虚线不是没有了，照样起作用。
// ・一句话、一声喊 = 从光那里一道道往外走的弧线。实的弧线 = 实在的声音，虚线的弧 = 没有自性的话。
// ・依着别的才有 = 一串小金点。灯 = 认识的手段，罐子 = 被认识的对象（第 34 颂起经文自己拿火和罐子作比）。
// ・变出来的假人 = 虚线的圈，里面只有一点很淡的光。黑暗 = 一团带排线的黑。
import { ANS, GOLD, L, LAMP, OCHRE, PALE, PINK, R, RED, RND, WATER, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '就没有力量否定自性', set: 'claim', dur: 7, p: {} },
  { at: '偏偏这句话有', set: 'except', dur: 7, p: {} },
  { at: '拦住接下来要发出的声音', set: 'hush', dur: 7, p: {} },
  { at: '先说直接感知', set: 'see', dur: 7.5, p: {} },
  { at: '也是这样各有各的自性', set: 'kinds', dur: 6.5, p: {} },
  { at: '屋里没有罐子', set: 'house', dur: 7.5, p: {} },
  { at: '你用这句话否定的是什么', set: 'nopot', dur: 7, p: {} },
  { at: '错把它当成水', set: 'mirage', dur: 7.5, p: {} },
  { at: '这六样都没有', set: 'lake', dur: 7, p: {} },
  { at: '把原因和条件拆开', set: 'words', dur: 7, p: {} },
  { at: '这就叫作它们的', set: 'lean', dur: 7.5, p: {} },
  { at: '拦住另一个变出来的假人', set: 'conjure', dur: 8, p: {} },
  { at: '变出来的假女人', set: 'woman', dur: 8, p: {} },
  { at: '声音并没有实在的存在', set: 'hush2', dur: 7, p: {} },
  { at: '你说的过失就会落到我头上', set: 'thesis', dur: 7, p: {} },
  { at: '那就没完没了', set: 'regress', dur: 8, p: {} },
  { at: '罐子放在黑暗里', set: 'firepot', dur: 7, p: {} },
  { at: '把它自己烧掉', set: 'burn', dur: 7.5, p: {} },
  { at: '和火相反的黑暗', set: 'dark', dur: 7.5, p: {} },
  { at: '还碰不到黑暗', set: 'reach', dur: 7, p: {} },
  { at: '所有世界里的黑暗', set: 'worlds', dur: 7, p: {} },
  { at: '这两样你一样也成立不了', set: 'mutual', dur: 8, p: {} },
  { at: '这里是谁生谁', set: 'father', dur: 7.5, p: {} },
  { at: '分不清哪个才是儿子', set: 'father2', dur: 7, p: {} },
  { at: '一切事物都会是永远不变的', set: 'still', dur: 8, p: {} },
  { at: '话只是让人知道', set: 'known', dur: 7.5, p: {} },
  { at: '走近一看', set: 'near', dur: 8, p: {} },
  { at: '对他一切事情就都讲得通', set: 'works', dur: 8, p: {} },
  { at: '是同一个意思', set: 'bow', dur: 7, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, light, moon, ring, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, plain, pot, house, disc, logs, who, ask, ans, bank } = M;
  const { veil, hills, flood, glow, flame, enthroned, land } = T;

  /** 说出去的话：从 (x0, y0) 朝 (x1, y1) 一道道走的弧。k 走到多远，dash 虚线 */
  const talk = (x0, y0, x1, y1, k, { c = GOLD, dash = 0, a = 1, n = 6, w = 1.7 } = {}) => {
    if (k <= 0.02 || a <= 0.02) return;
    const d = Math.hypot(x1 - x0, y1 - y0), dir = Math.atan2(y1 - y0, x1 - x0);
    if (dash) g.setLineDash([2.4, 3.4]);
    for (let i = 0; i < n; i++) { const u = (i + ((T.now * 0.3) % 1)) / n; if (u > k) continue; const r = 12 + u * (d - 16), h = Math.min(0.55, 15 / r + 0.07); g.beginPath(); g.arc(x0, y0, r, dir - h, dir + h); ink(c, a * (1 - 0.3 * u) * cl((k - u) * 9 + 0.25), w); }
    g.setLineDash([]);
  };
  /** 一声喊：一大圈一大圈往右推的弧 */
  const wave = (x, y, reach, dash = 0, a = 1) => { if (reach < 4 || a <= 0.02) return; if (dash) g.setLineDash([2.6, 3.6]); for (let i = 0; i < 8; i++) { const r = 14 + ((i + ((T.now * 0.3) % 1)) / 8) * 560; if (r > reach) continue; g.beginPath(); g.arc(x, y, r, -0.5, 0.5); ink(LAMP, a * (0.95 - 0.55 * (r / 600)) * cl((reach - r) / 30 + 0.2), dash ? 1.7 : 2.8); } g.setLineDash([]); };
  /** 变出来的假人：虚线的圈 */
  const phantom = (x, y, r, c = GOLD, a = 1) => { if (a <= 0.02) return; glow(x, y, r * 1.7, c, 0.3 * a); g.setLineDash([2.6, 2.8]); ring(x, y, r * (1 + 0.04 * Math.sin(T.now * 2 + x)), c, 0.95 * a, 1.7); g.setLineDash([]); };
  /** 不在那里的罐子：深色虚线的轮廓，画在亮着的门里 */
  const ghostPot = (x, y, h, a) => { if (a <= 0.02) return; at(x, y, 0, () => { g.scale(h / 40, h / 40); g.setLineDash([3.5, 3.5]); T.sh('M-13 -38 L13 -38 L8 -30 C26 -24 26 -4 10 0 L-10 0 C-26 -4 -26 -24 -8 -30 Z'); ink('58,26,10', a, 2.8); g.setLineDash([]); }); };
  /** 朝一个方向流的小金点：从 0 流到 1，越走越大 */
  const flow = (x0, y0, x1, y1, a = 1, up = 18, n = 9, c = GOLD) => { if (a <= 0.02) return; for (let k = 0; k < n; k++) { const v = (T.now * 0.2 + k / n) % 1, e = Math.sin(Math.PI * v), r = 0.9 + v * 1.6; ell(lerp(x0, x1, v), lerp(y0, y1, v) - e * up, r, r); K.fill(`rgba(${c},${cl(a * Math.min(1, e * 2.6))})`); } };
  const dim = (a) => { if (a <= 0.01) return; g.fillStyle = `rgba(4,6,14,${cl(a)})`; g.fillRect(L, -400, R - L, 1100); };
  /** 一团黑暗：边上化开的暗，里面斜排线 */
  const murk = (x, y, rx, ry, a = 1) => { if (a <= 0.02 || rx < 1) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(1,2,6,${0.98 * a})`); q.addColorStop(0.72, `rgba(1,2,6,${0.95 * a})`); q.addColorStop(1, 'rgba(1,2,6,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); g.save(); ell(x, y, rx * 0.8, ry * 0.8); g.clip(); for (let n = -rx - ry; n < rx; n += 8) seg(x + n, y + ry, x + n + ry * 1.2, y - ry, PALE, 0.13 * a, 0.7); g.restore(); };
  /** 右边一整片黑暗：从 x 往右都是暗的 */
  const night = (x, a = 1) => { if (a <= 0.02) return; const q = g.createLinearGradient(x, 0, x + 70, 0); q.addColorStop(0, 'rgba(1,2,6,0)'); q.addColorStop(1, `rgba(1,2,6,${0.96 * a})`); g.fillStyle = q; g.fillRect(x, -400, R - x, 1100); g.save(); g.beginPath(); g.rect(x + 50, -400, R - x, 1100); g.clip(); for (let n = x - 300; n < R; n += 9) seg(n, 300, n + 330, -30, PALE, 0.12 * a, 0.7); g.restore(); };
  /** 一堆湿泥 */
  const heap = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-44, 0); g.bezierCurveTo(-34, -22, -20, -36, 0, -34); g.bezierCurveTo(22, -36, 34, -18, 46, 0); g.closePath(); M.fill('#7a4e34'); ink(OCHRE, 1, 1.4); for (const [a, b, c, d] of [[-24, -10, -8, -18], [2, -24, 16, -18], [8, -8, 28, -9]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, d - 3, c, d); ink(OCHRE, 0.5, 1); } });
  /** 石头上的一盏灯。lit 多亮，off 火苗只剩虚线 */
  const lampOn = (x, y, h, k, lit, off = 0) => { M.stand(x, y, h, lit, k); M.unlit(x + 9 * k, y - h - 6 * k, 21 * k, off); };

  // 三样东西：罐子、灯、屋子。k 变成虚线多少，own 各自里面的光（对方说的「各有各的自性」）
  const things = (k, own = [0, 0, 0]) => {
    [[108, 208], [164, 204], [222, 208]].forEach(([x, y], n) => glow(x, y, 42, GOLD, 0.85 * own[n]));
    faint(k, () => { pot(108, 236, 52); M.stand(164, 236, 18, 0, 1); house(222, 236, 0.46, [1, 0, 1, 1, 0, 1], 1 - k); });
    flame(173, 211, 19 * (1 - k), 1 - k, GOLD); M.unlit(173, 211, 19, k);
    [[108, 214], [222, 222]].forEach(([x, y], n) => light(x, y, 3.4, GOLD, own[n * 2])); if (own[1] > 0.02) ring(173, 203, 13, GOLD, 0.7 * own[1], 1);
  };
  const hall = () => plain(192, '#22282e');

  // 喊「别出声」：左边一点光喊，右边几点光正要出声
  const CROWD = [[258, 214], [300, 240], [338, 204], [376, 234], [470, 212], [566, 236], [668, 208], [760, 232]];
  const hush = (reach, dash, dots = 0) => {
    plain(188); wave(92, 216, reach, dash);
    for (const [x, y] of CROWD) { const q = 1 - cl((reach + 92 - x + 16) / 34); who(x, y, 1, 4.3); if (q > 0.03) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(x, y, 9 + n * 5 + Math.sin(T.now * 4 + x) * 1.2, Math.PI * 0.78, Math.PI * 1.22); ink(LAMP, 0.9 * q, 1.2); } }
    who(92, 216, 1, 6.6); if (dots > 0.02) { lean(100, 210, 250, 170, dots, 12, 14); lean(100, 222, 250, 262, dots, 12, -8); }
  };

  // 屋子：门在中间。lit 门里多亮，rest 其余窗子
  const DOOR = [145.5, 236];
  const hut = (lit, rest = 0) => { house(150, 236, 1.5, [rest, rest, 1, rest, rest, rest], lit); if (lit > 0.02) { g.beginPath(); g.moveTo(134, 237); g.lineTo(157, 237); g.lineTo(184, 262); g.lineTo(112, 262); g.closePath(); const q = g.createLinearGradient(0, 237, 0, 262); q.addColorStop(0, `rgba(224,156,84,${0.42 * lit})`); q.addColorStop(1, 'rgba(224,156,84,0)'); g.fillStyle = q; g.fill(); } };

  // 蜃景：远处晃动的水光。a 多浓，solid 变成实在的水
  const desert = () => { sky(1); hills(170, 0.7); flood('#3a3026', 170); seg(L, 170, R, 170, OCHRE, 0.6, 1); for (let n = 0; n < 70; n++) { const v = RND[n + 20], x = lerp(L, R, RND[n + 240]), y = 176 + v * v * 118, w = 10 + v * 26; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 2 - v * 2, x + w, y); ink(OCHRE, 0.3, 0.8); } };
  const shimmer = (a, solid = 0) => {
    if (solid > 0.02) veil(solid, () => { T.sh('M196 186 C210 176 250 180 286 178 C322 175 368 178 380 186 C372 197 330 195 296 198 C262 200 204 198 196 186 Z'); K.fill('#28588e'); ink(LAMP, 0.95, 1.3); for (let n = 0; n < 6; n++) { const X = 216 + n * 25, Y = 183 + (n % 3) * 4; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + 5, Y - 2.4 + Math.sin(T.now * 2 + n), X + 10, Y); g.quadraticCurveTo(X + 15, Y + 2.4, X + 20, Y); ink(LAMP, 0.5, 0.8); } for (let n = 0; n < 9; n++) { const x = 196 + n * 22; g.beginPath(); g.moveTo(x, 198 - Math.sin((n / 8) * Math.PI) * 2); g.quadraticCurveTo(x + 2, 190, x + 6, 185); ink('150,196,150', 0.7, 1); } });
    if (a > 0.02) { for (let n = 0; n < 22; n++) { const y = 176 + (n % 6) * 3.2, w = 16 + RND[n + 5] * 34, x = 196 + RND[n + 60] * 136 + Math.sin(T.now * 2.6 + n * 1.7) * 5; seg(x, y, x + w, y, WATER, a * (0.5 + 0.45 * Math.sin(T.now * 3.4 + n * 2.1)), 1.5); } for (let n = 0; n < 9; n++) { const x = 206 + n * 22; g.beginPath(); for (let v = 0; v <= 1.01; v += 0.1) g.lineTo(x + Math.sin(v * 7 + T.now * 2.4 + n) * 3, 174 - v * 30); ink(LAMP, 0.26 * a, 0.8); } }
  };

  // 柴和火旁边的罐子
  const hearth = (fireA, potA, ash = 0, off = 0) => {
    plain(198, '#1c2028'); veil(1 - ash, () => logs(138, 242, 1.15)); if (ash > 0.02) veil(ash, () => { ell(138, 240, 36, 7); K.fill('#3a3a40'); ink(PALE, 0.6, 0.9); for (let n = 0; n < 12; n++) { ell(112 + RND[n] * 52, 238 - RND[n + 30] * 5, 2, 1.3); K.fill('rgba(150,150,160,0.6)'); } });
    dim(0.62 * (1 - fireA)); glow(250, 206, 80, '255,160,90', 0.22 * fireA); veil(potA, () => pot(270, 242, 80));
    M.fire(138, 236, 1.15, fireA); M.unlit(138, 238, 58, off);
  };

  // 陶轮和柴：左边转轮做罐子，右边点火
  const yard = () => plain(194, '#262a30');

  const scenes = {
    // 橙光说出的话是虚线的，走不到那几样东西跟前；东西还是实的
    claim: (t) => { hall(); things(0); ask(58, 242); ans(342, 242); talk(342, 236, 118, 214, 0.36 * t(0.1, 0.7), { dash: 1, n: 9 }); },
    // 东西都成了虚线，偏偏这句话是实的
    except: (t) => { hall(); const k = t(0.12, 0.5), j = t(0.4, 0.85); things(k); ask(58, 242); ans(342, 242); glow(342, 236, 50, GOLD, 0.35 * j); talk(342, 236, 118, 214, 0.36, { dash: 1, n: 9, a: 1 - j }); talk(342, 236, 118, 214, lerp(0.36, 0.42, j), { n: 9, a: j, w: 2.6 }); },
    // 一声实实在在的喊，推过去，正要出声的都停了
    hush: (t) => hush(40 + 520 * t(0.1, 0.8), 0),
    // 灯亮，罐子看得见；灯成了虚线，罐子也暗了
    see: (t) => { plain(196, '#1c2028'); const on = t(0.02, 0.2), off = t(0.5, 0.88), lit = on * (1 - off); dim(0.42 * (1 - lit)); ans(84, 244); glow(250, 206, 76, GOLD, 0.2 * lit); veil(lerp(0.2, 1, lit), () => pot(268, 242, 80)); lampOn(150, 242, 26, 1.35, lit, off); lean(96, 236, 134, 216, lit, 6, 6); lean(168, 206, 240, 206, lit, 9, 10); },
    // 对方：每样东西里面都有它自己的一团光
    kinds: (t) => { hall(); things(0, [t(0.08, 0.36), t(0.3, 0.6), t(0.52, 0.85)]); ask(58, 242); ans(342, 242); },
    // 门里亮着，没有罐子（虚线的轮廓）；罐子在外面，是实的
    house: (t) => { plain(196); hut(t(0.04, 0.3)); ghostPot(DOOR[0], 234, 21, t(0.25, 0.5)); veil(t(0.55, 0.88), () => pot(322, 246, 60)); },
    // 世上也没有罐子：这句话朝空屋子说，否定的是什么
    nopot: (t) => { plain(196); hut(1); const a = t(0.1, 0.42), b = t(0.42, 0.92); ghostPot(DOOR[0], 234, 21, 1 - a); veil(1 - a, () => pot(322, 246, 60)); ans(246, 262, cl(b * 4)); talk(246, 256, DOOR[0] + 8, 230, b, { n: 4 }); },
    // 远处晃着像水的光；一个人把它当成水，旁边的人告诉他不是
    mirage: (t) => { desert(); shimmer(t(0.02, 0.22)); who(100, 226, 1, 5.6); lean(110, 222, 226, 184, t(0.2, 0.5), 10, 12); const b = t(0.5, 0.7); who(58, 248, b, 5.4, ANS); talk(58, 246, 100, 228, t(0.66, 0.95), { n: 3 }); },
    // 没有错认也没有否定：那片水就成了实实在在的水
    lake: (t) => { desert(); const a = t(0.08, 0.4), b = t(0.36, 0.86); shimmer(1 - b, b); veil(1 - a, () => { who(100, 226, 1, 5.6); who(58, 248, 1, 5.4, ANS); talk(58, 246, 100, 228, 1, { n: 3 }); }); lean(110, 222, 226, 184, 1 - a, 10, 12); },
    // 龙树的话：也是虚线，靠着条件才有，可是照样送到对面
    words: (t) => { hall(); const j = t(0.15, 0.6); ask(58, 242); ans(342, 242); talk(342, 236, 58, 236, 1, { n: 9, a: 1 - j, w: 2.2 }); talk(342, 236, 58, 236, 1, { n: 9, a: j, dash: 1 }); lean(334, 226, 68, 226, j, 16, 34); motes(200, 236, 120, 40, j * 0.7, 26); },
    // 罐子靠着泥、轮子和做的人：它是虚线的
    lean: (t) => { yard(); const k = t(0.3, 0.8); heap(72, 244, 0.95); disc(204, 244, 1.25, 2.4); faint(k, () => pot(204, 233, 84)); who(334, 216, 1, 5.8); const a = t(0.05, 0.3); lean(92, 222, 176, 200, a, 10, 14); lean(322, 212, 232, 196, a, 10, 12); },
    // 一个变出来的假人走在路上，另一个变出来的假人把它拦住
    conjure: (t) => { plain(190); M.road(234, 15); M.mat(50, 208, 15); who(50, 198, 1, 6); const a = t(0.06, 0.48), b = t(0.2, 0.48), c = t(0.62, 0.9), ax = lerp(92, 200, a) - 20 * c, bx = lerp(322, 244, b), by = lerp(196, 224, b); lean(58, 196, ax - 4, 224, 0.75, 8, 10); lean(60, 192, bx - 6, by - 8, 0.75 * b, 12, 26); phantom(ax, 236, 10); phantom(bx, by, 13.5, GOLD, cl(b * 3)); talk(bx, by, ax, 236, t(0.46, 0.7), { dash: 1, n: 3 }); },
    // 有人把变出来的假女人当成真的；一个变出来的假人走过来，他看清了
    woman: (t) => { plain(190); const j = t(0.58, 0.9), h = t(0.24, 0.5); who(86, 232, 1, 6); who(298, 212, 1 - j, 6.6, PINK); phantom(298, 212, 11.5, PINK, j); lean(96, 226, 286, 208, t(0.04, 0.25) * (1 - j), 14, 26); phantom(lerp(170, 132, h), lerp(292, 254, h), 9.5, GOLD, cl(h * 3)); talk(132, 252, 86, 232, t(0.46, 0.68), { dash: 1, n: 3 }); },
    // 那一声喊也是虚线的：靠条件才有
    hush2: (t) => { const j = t(0.32, 0.72); hush(560, j > 0.5 ? 1 : 0); motes(250, 250, 150, 110, j, 40); },
    // 对方说的过失一道道推过来；橙光面前没有立着什么，过失没有地方落
    thesis: (t) => { hall(); ask(60, 242); ans(268, 244); talk(60, 236, 700, 236, t(0.08, 0.8), { c: RED, n: 14, w: 1.9 }); },
    // 灯靠另一盏灯，另一盏又靠另一盏：一长串都没有点着，罐子是暗的
    regress: (t) => { plain(196, '#1c2028'); const l0 = 1 - t(0.1, 0.32); dim(0.4 * (1 - l0)); veil(lerp(0.22, 1, l0), () => pot(346, 244, 64));
      for (let i = 15; i >= 0; i--) { const s = 0.84 ** i, x = lerp(-60, 276, s), y = lerp(190, 244, s), k = 1.25 * s, a = i ? t(0.12 + i * 0.045, 0.2 + i * 0.045) : 1; veil(a, () => lampOn(x, y, 24 * s, k, i ? 0 : l0, i ? 1 : 1 - l0)); if (i && i < 9) { const z = 0.84 ** (i - 1); lean(x + 8 * s, y - 30 * s, lerp(-60, 276, z) - 8 * z, lerp(190, 244, z) - 30 * z, a * 0.9, 5, 5 * s); } } },
    // 罐子在黑暗里看不见，火一亮才看得见；火从来没有暗过
    firepot: (t) => { const f = t(0.3, 0.75); hearth(f, lerp(0.05, 1, f)); },
    // 火烧掉了柴，也把它自己烧掉：只剩灰和虚线的火苗
    burn: (t) => { const a = t(0.1, 0.5), b = t(0.5, 0.9); hearth(1 - b, lerp(1, 0.22, b), a, b); },
    // 黑暗遮住罐子，也遮住它自己：黑暗没了
    dark: (t) => { plain(198, '#20242c'); pot(200, 242, 80); const a = t(0.04, 0.38), b = t(0.55, 0.9); murk(200, 198, 104 * (1 - 0.4 * b), 84 * (1 - 0.4 * b), a * (1 - b)); if (b > 0.02) { g.setLineDash([3, 4]); ell(200, 200, 88, 70); ink(PALE, 0.8 * b, 1.3); g.setLineDash([]); } },
    // 刚生起的小火苗，光到不了那边的黑暗
    reach: (t) => { plain(198, '#20242c'); const k = t(0.1, 0.6), r = lerp(14, 78, k); glow(92, 200, r * 1.5, GOLD, 0.3 * k); g.setLineDash([2, 4]); ring(92, 204, r, GOLD, 0.55 * k, 1); g.setLineDash([]); lampOn(80, 242, 22, 1.2, lerp(0.12, 0.55, k)); night(214); },
    // 要是不用碰到也行，这一小团火就把所有世界的黑暗都除掉了
    worlds: (t) => { plain(198, '#20242c'); lampOn(80, 242, 22, 1.2, 0.55); const o = t(0, 0.16); night(214, 1 - o);
      [[176, 74, 1.1], [292, 128, 1.3], [356, 50, 0.85], [56, 104, 0.85], [-130, 90, 1.1], [520, 84, 1.2], [700, 130, 1], [-300, 120, 1]].forEach(([x, y, k]) => { const d = Math.hypot(x - 80, y - 220) / 900; veil(cl(o * 2), () => land(x, y + Math.sin(T.now * 0.6 + x) * 2, k, t(0.24 + d, 0.5 + d))); }); const w = t(0.2, 0.8); for (let n = 0; n < 3; n++) { g.setLineDash([2, 5]); ring(92, 204, 60 + ((w * 700 + n * 120) % 760), GOLD, 0.3 * Math.sin(Math.PI * cl(w)), 1); g.setLineDash([]); } },
    // 灯靠罐子、罐子靠灯：两样都成了虚线
    mutual: (t) => { plain(196, '#1c2028'); const a = t(0.03, 0.2), b = t(0.3, 0.52), c = t(0.56, 0.9), lit = a * (1 - b); dim(0.45 * (1 - lit)); glow(250, 206, 76, GOLD, 0.2 * lit); faint(c, () => pot(276, 242, 80)); lampOn(124, 242, 26, 1.35, lit, b); flow(144, 200, 250, 196, a, 26); flow(250, 236, 146, 236, b, -14); },
    // 大的生出小的；小的又回过头生大的
    father: (t) => { plain(190); const a = t(0.06, 0.4), b = t(0.5, 0.9); M.mat(128, 200, 16); veil(a, () => M.mat(272, 246, 13)); who(128, 190, 1, 8.5); who(lerp(128, 272, a), lerp(190, 238, a), cl(a * 3), 4.2 * a); flow(140, 188, 266, 230, a, 30); flow(264, 242, 132, 204, b, -22); },
    // 两个一样大了：分不清谁是父亲谁是儿子
    father2: (t) => { plain(190); const k = t(0.15, 0.7); M.mat(128, 201, lerp(16, 15, k)); M.mat(272, 249, lerp(13, 15, k)); who(128, 190, 1, lerp(8.5, 7, k)); who(272, 238, 1, lerp(4.2, 7, k)); flow(140, 188, 266, 230, 1, 30); flow(264, 242, 132, 204, 1, -22); },
    // 月亮从这头走到那头，泥还是那团泥，柴还是没点着
    still: (t) => { yard(); const u = t(0, 1), mx = lerp(64, 326, u), my = 112 - Math.sin(Math.PI * u) * 18; g.setLineDash([2, 5]); g.beginPath(); for (let v = 0; v <= u; v += 0.02) g.lineTo(lerp(64, 326, v), 112 - Math.sin(Math.PI * v) * 18); ink(PALE, 0.5, 1); g.setLineDash([]); moon(mx, my, 1);
      const a = t(0.04, 0.3); M.wheel(150, 244, 1.25, 0, 0); who(lerp(34, 84, a), 218, 1, 5.8); flow(94, 216, 128, 222, t(0.3, 0.45), 6, 5); logs(272, 246, 1.05); M.unlit(272, 240, 40, 1); const bx = lerp(384, 338, a); who(bx, 214, 1, 5.4); M.lamp(bx - 18, 232, 0.8, 1); flow(bx - 24, 228, 296, 232, t(0.3, 0.45), 6, 4); },
    // 这句话只是让人看见屋里是空的；屋子好好的，什么也没被弄没
    known: (t) => { plain(196); const k = t(0.42, 0.85); hut(k, k); ans(246, 262); talk(246, 256, DOOR[0] + 8, 230, t(0.06, 0.5), { n: 4 }); },
    // 走近去看，水光就消了：那里是干的地
    near: (t) => { desert(); const w = t(0.08, 0.8), x = lerp(100, 268, w), y = lerp(226, 190, w); for (let n = 0; n < 8; n++) { const X = 220 + n * 24, Y = 180 + (n % 3) * 5; seg(X, Y, X + 9, Y + 3, OCHRE, 0.5, 0.8); seg(X + 9, Y + 3, X + 15, Y - 1, OCHRE, 0.5, 0.8); } shimmer(1 - t(0.3, 0.78)); who(58, 248, 1, 5.4, ANS); for (let n = 0; n < 12; n++) { const v = n / 12; if (v < w) { ell(lerp(100, 268, v), lerp(226, 190, v) + 7 + (n % 2 ? 2 : -2), 3.2 * (1 - 0.3 * v), 1.6); K.fill('rgba(30,22,18,0.8)'); } } lean(x + 8, y - 4, 232, 184, (1 - t(0.25, 0.55)), 10, 10); who(x, y, 1, lerp(5.6, 4.4, w)); },
    // 靠着条件，样样都成：轮子转出罐子，柴点着了，屋里亮了
    works: (t) => { yard(); moon(326, 112, 1); const k = t(0.1, 0.72), d = t(0.72, 0.94);
      for (const [x, s] of [[224, 0.42], [-170, 0.5], [600, 0.5]]) house(x, 200, s, [k, k, k, k, k, k], 1);
      disc(150, 244, 1.25, 4 * (1 - d)); veil(1 - d, () => at(150, 233, 0, () => { g.scale(1.25, 1.25); M.lump(k); })); veil(d, () => pot(150, 233, 62)); M.turning(150, 244, 1.25, k * (1 - d)); who(84, 218, 1, 5.8); lean(94, 216, 128, 216, k, 7, 6);
      logs(272, 246, 1.05); M.unlit(272, 240, 40, 1 - cl(k * 2)); glow(272, 216, 70, '255,160,90', 0.2 * k); M.fire(272, 240, 0.95, cl(k * 1.6)); M.smoke(272, 190, 50, k); who(338, 214, 1, 5.4); M.lamp(320, 232, 0.8, 1); lean(314, 226, 292, 226, k, 6, 5); },
    // 佛：莲花座上的金光；橙光在岸边行礼
    bow: (t) => { sky(1); hills(160); const k = t(0.2, 0.9); water(0, 5, lerp(0.3, 0.015, k), 172); glow(200, 90, 150, GOLD, 0.25 * k); enthroned(200, 168, 104, 1); bank([[L, 254], [60, 244], [130, 250], [210, 264], [300, 256], [R, 250]], '#1b2a2c'); const q = t(0.3, 0.7); ans(lerp(92, 112, q), lerp(242, 252, q)); for (let n = 0; n < 6; n++) { const w = 34 - n * 4; seg(200 - w * k, 178 + n * 9, 200 + w * k, 178 + n * 9, GOLD, 0.5 * k, 1.2); } },
  };
  const Z = { claim: [1.12, 200, 212], except: [1.12, 200, 212], kinds: [1.12, 200, 212], words: [1.12, 200, 212], thesis: [1.4, 180, 232], hush: [1.15, 226, 214], hush2: [1.15, 226, 214], see: [1.3, 200, 212], mutual: [1.3, 200, 212], house: [1.1, 196, 196], nopot: [1.1, 196, 196], known: [1.1, 196, 196], mirage: [1.1, 215, 205], lake: [1.1, 215, 205], near: [1.1, 215, 205], lean: [1.2, 190, 205], conjure: [1.3, 186, 222], woman: [1.45, 192, 228], regress: [1.2, 230, 206], firepot: [1.3, 205, 208], burn: [1.3, 205, 208], dark: [1.2, 200, 196], father: [1.55, 200, 222], father2: [1.55, 200, 222], still: [1.2, 200, 200], works: [1.2, 200, 200] };
  for (const [k, [z, cx, cy]] of Object.entries(Z)) { const f = scenes[k]; scenes[k] = (t, s, B) => M.near(z, cx, cy, () => f(t, s, B)); }
  return M.stage(scenes);
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
