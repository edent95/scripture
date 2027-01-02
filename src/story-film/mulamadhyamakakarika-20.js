// 《中论颂》第 20 品（观因果品）的画面。零件照第 1 品的 mula。
// 因 = 稻种，条件 = 土块、一碗水，果 = 芽；讲「先后」「裹住」「接触」时果画成树上的芒果，因是它的种子。
import { BODHI, GOLD, JADE, L, LAMP, OCHRE, PALE, R, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '果是从聚合里生出来的', set: 'gather', dur: 7, p: {} },
  { at: '要是果早就在聚合里了', set: 'already', dur: 7, p: {} },
  { at: '果并不在聚合里', set: 'absent', dur: 7, p: {} },
  { at: '可是在聚合里看不到它', set: 'look', dur: 8, p: {} },
  { at: '那么因和条件就和', set: 'stones', dur: 7, p: {} },
  { at: '因把自己交给了果', set: 'give', dur: 7.5, p: {} },
  { at: '什么都没交就灭了', set: 'nogive', dur: 7, p: {} },
  { at: '也许两边同时出现', set: 'together', dur: 6.5, p: {} },
  { at: '也许果在先', set: 'before', dur: 7, p: {} },
  { at: '因一灭，就变成了果', set: 'move', dur: 8, p: {} },
  { at: '因已经灭了，消失了', set: 'gone', dur: 7, p: {} },
  { at: '被果整个裹住', set: 'wrap', dur: 7, p: {} },
  { at: '要是没有裹住', set: 'which', dur: 7.5, p: {} },
  { at: '一对一对排下来', set: 'meet', dur: 9, p: {} },
  { at: '就算有接触', set: 'touch', dur: 7.5, p: {} },
  { at: '因里面没有果', set: 'vessel', dur: 7, p: {} },
  { at: '再看果。', set: 'stone', dur: 8, p: {} },
  { at: '果是空的呢', set: 'hollow', dur: 7, p: {} },
  { at: '说因和果是同一个', set: 'one', dur: 7, p: {} },
  { at: '各是各的', set: 'other', dur: 7.5, p: {} },
  { at: '果如果凭自性就已经存在', set: 'need', dur: 7.5, p: {} },
  { at: '不在生东西的', set: 'idle', dur: 7, p: {} },
  { at: '最后看聚合', set: 'heap', dur: 7.5, p: {} },
  { at: '没有果，哪里还有条件的聚合', set: 'field', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, seg, sky } = K;
  const M = mula(K), { T, faint, lean, motes, soil, grain, rice, smoke, lamp, clod, bowl, boulder, logs, wheel, disc, mango, plain, furrows, unlit, who, pot } = M, { veil, hills, flood, glow, tree } = T;
  const night = (y, c = '#26282c') => { sky(1); hills(y); flood(c, y); seg(L, y, R, y, PALE, 0.55, 1); for (let n = 0; n < 60; n++) { const v = RND[n + 60]; ell(lerp(L, R, RND[n]), y + 8 + v * v * 100, 1.6 + v * 2, 0.8 + v); K.fill('rgba(190,170,150,0.22)'); } };
  /** 三样东西。d 离开中间多远（0 聚在一起，1 散开） */
  const three = (x, y, d, k = 1) => { ell(x, y + 14 * k, 62 * k * (1 - d * 0.5), 15 * k * (1 - d * 0.5)); K.fill('#4a3428'); ink(OCHRE, 0.8 * (1 - d) + 0.1, 1.1); at(x + d * 118, y - 2, 0, () => clod(1.35 * k)); bowl(x + (24 + d * -24) * k, y + 14 * k + d * 26, 1.05 * k); grain(x - 26 * k - d * 92, y + 4 * k, 2.5 * k); };
  const lampRock = (x, y, k, lit) => { boulder(x, y, k, '#3e4460'); lamp(x - 4, y - 29 * k, k * 1.35, lit); };
  const FX = 9, flameAt = (x, y, k) => [x - 4 + FX * k * 1.35, y - 29 * k - 7 * k * 1.35];
  const scenes = {
    // 种子、土、水聚到一处，芽出来
    gather: (t) => { night(160); const k = t(0.05, 0.5); three(200, 216, 1 - k, 1.15); rice(196, 206, 1.7, 1.7 * t(0.5, 0.95)); },
    // 芽早就在里面了；还要再生一次：旁边又冒一株虚的
    already: (t) => { night(160); three(200, 216, 0, 1.15); rice(196, 206, 1.7, 1.9); const k = t(0.2, 0.8); veil(cl(k * 2), () => faint(1, () => rice(lerp(196, 290, k), 206 - 40 * Math.sin(Math.PI * k) + 6 * k, 1.7, lerp(0.8, 1.9, k)), 0.95)); lean(206, 150, 286, 156, t(0.7, 0.9), 12, 20); },
    // 不在里面：东西摊开，中间只有一株虚的芽
    absent: (t) => { night(160); const k = t(0.1, 0.55); three(200, 216, k, 1.15); veil(t(0.5, 0.75), () => faint(1, () => rice(200, 212, 1.8, 1.8), 0.95)); motes(200, 206, 24, 80, t(0.7, 1), 30); },
    // 提着灯一样样照：照到哪一样，哪一样亮，里面都没有芽
    look: (t) => { night(160); const X = [84, 200, 318], u = 2 * t(0.08, 0.9), x = u < 1 ? lerp(X[0], X[1], cl(u * 1.6 - 0.3)) : lerp(X[1], X[2], cl((u - 1) * 1.6 - 0.3)); glow(x, 190, 90, GOLD, 0.5); grain(84, 222, 3.8, { rot: -0.2 }); at(318, 222, 0, () => clod(1.9)); bowl(200, 240, 1.7); lamp(x, 150, 1.7, 1); who(x + 34, 138, 1, 6); },
    // 左边种子、土、水，右边石头、木炭、碎瓦：里面一样没有芽，长出来的也一样是虚的
    stones: (t) => { night(160); three(106, 218, 0, 0.95); const k = t(0.05, 0.4); boulder(284, 226, 0.95); logs(lerp(380, 326, k), 234, 0.85, '#1c1a1e'); pot(256, 240, 34, '#5a3a2c'); const a = t(0.35, 0.8); veil(a, () => { faint(1, () => rice(104, 204, 1.6, 1.8 * a), 0.95); faint(1, () => rice(292, 194, 1.6, 1.8 * a), 0.95); }); },
    // 火从这一盏过到那一盏，这一盏灭了：交出去的一个，灭掉的一个
    give: (t) => { night(176, '#22263a'); const a = t(0.15, 0.5), off = t(0.6, 0.75); lampRock(104, 240, 1.35, 1 - off); lampRock(300, 240, 1.35, t(0.45, 0.55)); const [x0, y0] = flameAt(104, 240, 1.35), [x1, y1] = flameAt(300, 240, 1.35); if (a > 0 && a < 1) T.flame(lerp(x0, x1, a), lerp(y0, y1, a) - Math.sin(Math.PI * a) * 40, 30, 1, GOLD); lean(x0, y0 - 14, x1, y1 - 14, t(0.2, 0.4) * (1 - 0.7 * off), 16, 34); smoke(x0, y0 - 16, 60, off); unlit(x0, y0, 36, off); },
    // 先灭了，什么也没递过去；那边的火没有来处，只能是虚的
    nogive: (t) => { night(176, '#22263a'); const off = t(0.1, 0.28), up = t(0.5, 0.8); lampRock(104, 240, 1.35, 1 - off); lampRock(300, 240, 1.35, 0); const [x0, y0] = flameAt(104, 240, 1.35), [x1, y1] = flameAt(300, 240, 1.35); smoke(x0, y0 - 10, 80, off); unlit(x1, y1, 50 * up, up); motes(x1, y1, 16, 60, t(0.75, 1), 22); },
    // 树和果子同一刻从平地上长出来
    together: (t) => { plain(190); const k = t(0.08, 0.7); tree(200, 236, 0.15 + 1.45 * k); for (const [x, y] of [[-46, -96], [-14, -76], [22, -88], [52, -104], [6, -122], [-26, -122]]) mango(200 + x * 1.15, 232 + y * 1.15, 11 * k, cl(k * 3)); },
    // 果子先挂在空中，树后来才有：现在只是虚线
    before: (t) => { plain(190); const P = [[-46, -96], [-14, -76], [22, -88], [52, -104], [6, -122], [-26, -122]]; P.forEach(([x, y], n) => mango(200 + x * 1.15, lerp(256, 232, t(0, 0.2)) + y * 1.15 + Math.sin(T.now * 1.2 + n) * 1.5, 11, t(0, 0.12))); const k = t(0.35, 0.85); veil(k, () => faint(1, () => { path([[196, 236], [199, 190], [184, 160], [199, 190], [218, 156]]); ink(OCHRE, 1, 1.6); g.beginPath(); const N = 11; for (let n = 0; n <= N; n++) { const q = (n / N) * Math.PI * 2 + 0.3, X = 200 + Math.cos(q) * 76, Y = 126 + Math.sin(q) * 40, m = q - Math.PI / N; if (!n) g.moveTo(X, Y); else g.quadraticCurveTo(200 + Math.cos(m) * 106, 126 + Math.sin(m) * 62, X, Y); } ink(JADE, 1, 1.6); for (const [x, y] of [[170, 112], [226, 104], [204, 138]]) { g.beginPath(); g.arc(x, y, 20, 3.4, 5.9); ink(JADE, 0.9, 1.3); } path([[206, 236], [208, 196]]); ink(OCHRE, 1, 1.6); }, 0.95)); },
    // 种子从土里搬过去，变成芽；原来的地方又生出一粒种子
    move: (t) => { sky(1); hills(140); soil(160); const a = t(0.05, 0.5), b = t(0.65, 0.9), x = lerp(92, 270, a); lean(110, 208, 256, 208, t(0.1, 0.3), 16, -14); grain(x, 206 + 16 * Math.sin(Math.PI * a), 2.6, { fade: 0.75 * t(0.45, 0.65) }); const u = t(0.45, 0.7); M.roots(270, 206, 1.3, u); if (u > 0) { seg(270, 204, 270, lerp(204, 160, cl(u * 2)), JADE, 0.95, 3); rice(270, 160, 1.5, 1.8 * cl(u * 2 - 1)); } veil(1 - b, () => grain(92, 206, 2.6, { ghost: 0.9 })); veil(b, () => grain(92, 206, 2.6)); },
    // 种子烂掉、散掉了：土里只剩一个空窝，上面的芽是虚的
    gone: (t) => { sky(1); hills(140); soil(160); const k = t(0.08, 0.55); ell(200, 206, 34, 16, -0.3); K.fill('#1e1512'); ink(OCHRE, 0.7, 1); grain(200, 206, 2.6, { fade: k }); motes(200, 200, 34, 20, k * (1 - 0.5 * t(0.8, 1)), 26); veil(t(0.55, 0.8), () => faint(1, () => { seg(200, 188, 200, 160, JADE, 1, 1.4); rice(200, 160, 1.7, 1.8); }, 0.95)); },
    // 种子还在，可是果把它整个裹住了
    wrap: (t) => { night(196); const k = t(0.12, 0.6); at(200, 0, 0, () => { grain(0, 168, 2.8, { rot: -0.4 }); veil(0.35 + 0.35 * k, () => mango(0, 158, 74 * k, 1)); veil(1 - 0.35 * k, () => grain(0, 168, 2.8, { rot: -0.4 })); }); for (const [x, y] of [[84, 236], [322, 240]]) { mango(x, y - 12, 13); } },
    // 没裹住：这么多还没影子的果，它生哪一个？灯照着也好，不照也好
    which: (t) => { night(196); const lit = 1 - t(0.55, 0.72); grain(200, 236, 3, { rot: -0.2 }); lamp(286, 246, 1.6, lit); if (lit > 0) glow(230, 170, 150, GOLD, 0.22 * lit); smoke(300, 228, 46, t(0.6, 0.72)); [[60, 120], [120, 84], [186, 66], [254, 80], [318, 112], [-60, 110], [450, 104]].forEach(([x, y], n) => { const a = t(0.05 + n * 0.05, 0.2 + n * 0.05); veil(a, () => faint(1, () => mango(x, y, 19), 0.95)); lean(200, 224, x, y + 22, a * (1 - t(0.5, 0.8)) * 0.8, 9, 4); }); },
    // 三个果在上，三粒因在下，一对一对去碰，都断在中间
    meet: (t) => { sky(1); hills(120); flood('#26282c', 124); seg(L, 124, R, 124, PALE, 0.5, 1); const X = [82, 200, 318]; g.beginPath(); g.moveTo(L, 158); g.bezierCurveTo(60, 172, 200, 150, R, 164); g.lineTo(R, 190); g.bezierCurveTo(260, 178, 120, 200, L, 188); g.closePath(); K.fill('#1c4468'); ink(LAMP, 0.7, 1);
      mango(82, 128, 17, 0.3); for (let n = 0; n < 8; n++) { ell(68 + n * 4, 144 + (n % 3) * 2, 1.6, 1.1); K.fill('rgba(216,144,60,0.9)'); } mango(200, 126, 17); faint(1, () => mango(318, 126, 17), 0.95);
      grain(82, 232, 2.3, { fade: 0.75 }); grain(200, 232, 2.3); grain(318, 232, 2.3, { ghost: 1 });
      const u = 9 * t(0.04, 0.96); for (let n = 0; n < 9; n++) { const v = cl(u - n), a = v > 0 && v < 1 ? Math.sin(Math.PI * v) : 0, x0 = X[n % 3], x1 = X[(n / 3) | 0]; if (a > 0 || n === 8) { const w = n === 8 ? Math.max(a, v) : a; for (let q = 0; q < 6; q++) { const z = (q / 6) * 0.42; ell(lerp(x0, x1, z), lerp(216, 148, z), 1.8, 1.8); K.fill(`rgba(${GOLD},${w})`); ell(lerp(x1, x0, z), lerp(148, 216, z), 1.8, 1.8); K.fill(`rgba(${GOLD},${w})`); } } } },
    // 左边隔得远，碰不到；右边紧紧挨着，也没有多生出什么来
    touch: (t) => { night(170); const k = t(0.1, 0.5); g.beginPath(); g.moveTo(96, 170); g.bezierCurveTo(70, 200, 130, 230, 90, 300); g.lineTo(128, 300); g.bezierCurveTo(166, 230, 104, 200, 124, 170); g.closePath(); K.fill('#1c4468'); ink(LAMP, 0.8, 1); grain(46, 222, 2.2); mango(172, 216, 16); mango(330, 216, 20); grain(lerp(230, 296, k), 224, 2.6); veil(t(0.6, 0.8), () => faint(1, () => { mango(306, 158, 14); rice(270, 200, 0.9, 1.7); }, 0.85)); motes(290, 190, 40, 50, t(0.75, 1), 20); },
    // 剖开的两只罐子：一只里面什么也没有，一只里面早就长着芽
    vessel: (t) => { night(190); const k = t(0.1, 0.45); for (const [x, full] of [[104, 0], [296, 1]]) { pot(x, 246, 120); veil(k, () => { g.save(); g.translate(x, 246); g.scale(3, 3); T.sh('M-3 -34 C-13 -28 -16 -12 -8 -3 L10 -3 C18 -10 16 -26 8 -32 Z'); K.fill('#150f10'); ink(BODHI, 1, 0.5); g.restore(); if (full) { ell(x + 2, 236, 22, 5); K.fill('#5a4030'); rice(x + 2, 236, 1.6, 1.9); } }); } veil(t(0.6, 0.85), () => faint(1, () => rice(106, 236, 1.6, 1.9), 0.95)); motes(106, 226, 18, 60, t(0.8, 1), 20); },
    // 一颗石头似的果子：旁边的稻子长了又黄，它一动不动
    stone: (t) => { furrows(166); const u = t(0.03, 0.55), d = t(0.6, 0.9), st = 0.6 + 8.4 * u; const m = t(0, 1); moon(lerp(40, 232, m), 84 - Math.sin(Math.PI * m) * 34, 1); for (const [x, y, k] of [[84, 226, 0.95], [122, 236, 1], [284, 234, 1], [326, 226, 0.95], [-60, 226, 0.9], [-190, 232, 0.95], [-320, 226, 0.9], [470, 228, 0.9], [590, 234, 0.95], [720, 226, 0.9]]) rice(x, y, k, st, { dry: d, tilt: d * (x < 200 ? -0.35 : 0.35) }); ell(202, 246, 42, 9); K.fill('#1e1816'); mango(200, 206, 34); },
    // 空的果子：只有轮廓，水里的影子也只有轮廓，谈不上生，也谈不上灭
    hollow: (t) => { sky(1); hills(150); flood('#143050', 154); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, 164 + n * 13 + Math.sin(x * 0.03 + n + T.now) * 2); ink(PALE, 0.4, 0.9); } M.bough(34); const k = t(0.15, 0.6), one = () => { seg(200, 40, 200, 62, OCHRE, 1, 2); mango(200, 98, 30); }; faint(k, one, 1); veil(0.75, () => { g.save(); g.translate(0, 322); g.scale(1, -1); faint(k, () => mango(200, 98, 30), 1); g.restore(); }); lean(200, 140, 200, 190, t(0.5, 0.8), 9, 0); },
    // 做罐子的那点光走进罐子里，成了罐子：谁做谁就分不开了
    one: (t) => { night(190, '#2a2a30'); const k = t(0.2, 0.65); wheel(200, 238, 1.35, 4 * (1 - k), lerp(0.55, 1, t(0, 0.2))); who(lerp(296, 200, k), lerp(190, 200, k), 1, 7); glow(200, 200, 70, LAMP, 0.55 * t(0.6, 0.9)); lean(286, 180, 222, 186, 1 - t(0.1, 0.4), 9, 8); pot(56, 240, 40); pot(84, 248, 32); },
    // 一道沟把两边隔开：这边种子慢慢变得和石头、木炭一样，对那边的芽都没有分别
    other: (t) => { night(166); const w = 22 + 26 * t(0.05, 0.4), k = t(0.45, 0.85); g.beginPath(); g.moveTo(222 - w * 0.7, 166); g.bezierCurveTo(200 - w, 210, 236 - w, 250, 206 - w, 310); g.lineTo(230 + w, 310); g.bezierCurveTo(250 + w, 250, 216 + w, 210, 230 + w * 0.7, 166); g.closePath(); K.fill('#2c1e18'); ink(OCHRE, 0.9, 1.3); g.save(); g.clip(); for (let n = 0; n < 9; n++) { for (const d of [-1, 1]) { g.beginPath(); g.moveTo(226 + d * w * 1.6, 172 + n * 15); g.quadraticCurveTo(222 + d * w * 0.8, 178 + n * 15, 220 + d * w * 0.42, 188 + n * 15); ink(OCHRE, 0.5, 1); } } g.beginPath(); g.moveTo(222, 166); g.bezierCurveTo(206, 210, 236, 250, 202, 310); g.lineTo(240, 310); g.bezierCurveTo(258, 250, 226, 210, 230, 166); g.closePath(); K.fill('#1c4468'); ink(LAMP, 0.8, 1); g.restore(); boulder(56, 214, 0.85); logs(66, 262, 0.95, '#1c1a1e'); grain(138, 226, 2.6, { c: k > 0.5 ? '#5a5a6e' : '#c79a48' }); if (k > 0 && k <= 0.5) veil(k * 2, () => grain(138, 226, 2.6, { c: '#5a5a6e' })); M.roots(320, 226, 1, 1); rice(320, 226, 1.7, 1.9); lean(156, 214, 304, 204, 1 - t(0.1, 0.4), 14, 20); },
    // 左：罐子早做好了，泥没处放；右：轮上什么也没有，泥也没得加
    need: (t) => { night(190, '#2a2a30'); wheel(104, 232, 1.15, 0, 1); disc(300, 232, 1.15, 0); veil(t(0.5, 0.7), () => faint(1, () => at(300, 222, 0, () => { g.scale(1.15, 1.15); M.lump(1); }), 0.95)); const a = t(0.05, 0.4), b = t(0.5, 0.85), x = lerp(lerp(200, 104, a), 300, b), y = 142 - 14 * Math.sin(Math.PI * a) - 26 * Math.sin(Math.PI * b); at(x, y, 0, () => clod(1)); who(x, y - 26, 1, 6); },
    // 种子躺在石头上，什么也没有生；连着芽的金点断了，芽也跟着变虚
    idle: (t) => { night(186); boulder(118, 244, 2, '#444a66'); grain(114, 168, 2.8, { rot: -0.15 }); const k = t(0.25, 0.6), m = t(0.55, 0.9); lean(142, 164, 280, 180, 1 - k, 14, 26); M.roots(296, 226, 1, 1 - m); faint(m, () => rice(296, 226, 1.8, 1.9), 0.95); },
    // 一堆散开来：离了种子、水、土，没有「聚合」这样东西
    heap: (t) => { night(160); const k = t(0.3, 0.75); three(200, 216, k, 1.15); veil(cl(k * 1.6 - 0.4), () => { g.setLineDash([2, 3.4]); ell(200, 232, 71, 17); ink(OCHRE, 1, 1.6); g.setLineDash([]); }); if (k > 0.5) { lean(116, 212, 190, 214, t(0.75, 0.95), 9, 18); lean(214, 214, 300, 206, t(0.75, 0.95), 9, 18); } },
    // 水田：种子、水、稻子互相依着，整片都长着
    field: (t) => { sky(1); hills(140); moon(326, 58, 1); flood('#17344e', 144); const k = t(0.05, 0.7); for (let r = 0; r < 4; r++) { const y0 = 158 + r * r * 7 + r * 12; seg(L, y0 + 5, R, y0 + 5, LAMP, 0.22, 1); g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, y0 + 14 + r * 3 + Math.sin(x * 0.02 + r) * 2); ink('120,92,62', 1, 4 + r * 1.5); for (let n = 0; n < 19; n++) { const x = L + 12 + n * 66 + r * 25 + RND[n + r * 20] * 14; rice(x, y0 + 4, 0.34 + r * 0.14, lerp(1, 7.6 + 1.4 * RND[n + r * 9], k)); } } const a = t(0.6, 0.95); lean(70, 240, 160, 214, a, 14, 14); lean(160, 214, 250, 244, a, 14, 14); lean(250, 244, 340, 212, a, 14, 14); lean(326, 78, 300, 170, a, 12, 0); },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
