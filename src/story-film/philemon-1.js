// 《腓利门书》的画面：保罗在监里，为奴隶阿尼西母写信给他的主人腓利门。全信的中心是第 8–18 刻：离开、回来、「记在我的账上」。
// 光色与歌罗西书一致（从 colossians-1.js import）：保罗 橙，提摩太 淡绿，阿尼西母 青绿，腓利门 暖白稍大，亚腓亚 淡粉，亚基布 稍大的蓝白，以巴弗 淡紫，众人 蓝白。
// 阿尼西母怎样离开、腓利门后来怎样做，信里都没有写：只画他坐船去、坐船回来，门开着；不画追赶，不画结局。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { stoneWin, bigHand } from './1corinthians-1.js';
import { CLAY, FAIR, IRON, LEAF, PAUL, TIM, scatter } from './philippians-1.js';
import { APP, BRIGHT, EPH, ONE, PHM, colProps } from './colossians-1.js';

export const BEATS = [
  { at: '一封很短的私人信', set: 'write', dur: 7.5, p: {} },
  { at: '在你家里聚会的教会', set: 'house', dur: 8, p: {} },
  { at: '因为听说了你的爱和信', set: 'heard', dur: 8, p: {} },
  { at: '显出功效', set: 'share', dur: 8, p: {} },
  { at: '圣徒的心借着你得了舒畅', set: 'well', dur: 8, p: {} },
  { at: '很可以放胆吩咐你', set: 'ask', dur: 7, p: { firm: 1 } },
  { at: '却宁愿凭着爱来求你', set: 'ask', dur: 8, p: { firm: 1, soft: 1 } },
  { at: '上了年纪', set: 'old', dur: 7.5, p: {} },
  { at: '他是我在捆锁中生的', set: 'born', dur: 8, p: {} },
  { at: '他从前对你没有用处', set: 'useful', dur: 8, p: {} },
  { at: '他就是我的心肝', set: 'heart', dur: 8, p: {} },
  { at: '本来想把他留在我身边', set: 'keep', dur: 8, p: {} },
  { at: '没有得到你的同意', set: 'consent', dur: 8, p: {} },
  { at: '也许他暂时离开你', set: 'apart', dur: 8, p: {} },
  { at: '不再当作奴隶，而是高过奴隶', set: 'table', dur: 8, p: {} },
  { at: '像接纳我一样', set: 'receive', dur: 8, p: {} },
  { at: '都记在我的账上', set: 'account', dur: 8, p: {} },
  { at: '我来偿还', set: 'repay', dur: 8, p: {} },
  { at: '请你让我的心在基督里得舒畅', set: 'dew', dur: 8, p: {} },
  { at: '会超过我所说的', set: 'beyond', dur: 8, p: {} },
  { at: '请你给我预备住处', set: 'guest', dur: 8, p: {} },
  { at: '一同被囚的以巴弗', set: 'greet', dur: 8, p: {} },
  { at: '与你们的灵同在', set: 'grace', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), ask: { firm: 0, soft: 0 } };
const MARK = '168,214,250', ARI = '255,214,150', DUSK = '128,140,150';

const sets = (K0) => {
  const K = colProps(K0), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, dawn, haze, ground, scene, fade, poly, box, bowl, loaf, lamp, table, people, glory, chain, wallRing, cell, door, papyrus, inkpot, road, flow, voyage, tileHouse, room, coins, sack, basket, house, openJar, me, far, step, wall, town, prison, reed, folded, letter, water, feet } = K;
  const lit = (x, y, r, k, c = LAMP) => { light(x, y, r, c, 1 - k); light(x, y, r * 1.08, BRIGHT, k); };
  const one = (x, y, r = 9, a = 1) => { haze(x, y, r * 5.4, 0.55 * a, ONE); light(x, y, r, ONE, a); };
  const phm = (x, y, r = 11, a = 1) => { haze(x, y, r * 5, 0.45 * a, PHM); light(x, y, r, PHM, a); };
  /** 腓利门的家：两层，瓦顶，正中一扇双开的大门。底边中点 (x, y)，open 门开多少 */
  const villa = (x, y, z, open, litk = 1) => at(x, y, 0, () => { g.scale(z, z); if (litk > 0.02) haze(0, -40, 130, 0.4 * litk, '244,176,96'); box(-92, -70, 184, 70, '#1c2849', PALE, 0.95, 1.4); box(-52, -112, 104, 42, '#1c2849', PALE, 0.95, 1.4); for (const e of [-1, 1]) { poly([[e * 52, -80], [e * 96, -70], [e * 96, -65], [e * 52, -65]], '#5e382c', CLAY, 1, 1.3); for (let n = 1; n < 6; n++) seg(e * (52 + n * 7.4), -80 + n * 1.7, e * (52 + n * 7.4), -65, CLAY, 0.45, 0.8); } poly([[-58, -111], [0, -132], [58, -111]], '#26335a', CLAY, 1, 1.6); poly([[-58, -106], [-58, -112], [58, -112], [58, -106]], '#5e382c', CLAY, 1, 1.2); for (const a of [-40, 40]) { box(a - 4, -62, 8, 62, '#33426f', PALE, 1, 1.2); box(a - 6, -66, 12, 5, '#33426f', PALE, 1, 1.1); } for (const a of [-34, 0, 34]) box(a - 6, -98, 12, 14, `rgba(250,196,110,${0.15 + 0.7 * litk})`, CLAY, 1, 1.1); for (const a of [-70, 70]) box(a - 7, -48, 14, 14, `rgba(250,196,110,${0.15 + 0.7 * litk})`, CLAY, 1, 1.1); box(-26, -56, 52, 56, '#2d3c6a', PALE, 1, 1.3); box(-20, -50, 40, 50, '#0a1020', CLAY, 1, 1.2); if (open > 0.02) { haze(0, -24, 60 * open, 0.8 * open); g.fillStyle = `rgba(255,214,140,${0.85 * open})`; g.fillRect(-19, -49, 38, 49); } for (const e of [-1, 1]) { const w = 20 * lerp(1, 0.24, open), d = 5 * open; poly([[e * 20, -50], [e * (20 - w), -50 + d], [e * (20 - w), d], [e * 20, 0]], '#5a3d26', CLAY, 1, 1.3); if (open < 0.5) seg(e * 6, -26, e * 6, -20, BRIGHT, 1, 1.8); } });
  /** 双折的蜡板：木框，黑蜡，记账的划痕 */
  const tablet = (x, y, w, h, marks, c = FAIR) => { box(x - w / 2, y - h / 2, w, h, '#6b4a30', CLAY, 1, 1.8); box(x - w / 2 + 8, y - h / 2 + 8, w - 16, h - 16, '#241a18', CLAY, 0.8, 1.1); for (let n = 0; n < marks; n++) { const a = n < marks - 0.99 ? 1 : cl(marks - n), [u, v] = tick(x, y, w, h, n); seg(u, v - 7, u, v + 7, c, a, 2.2); } };
  const tick = (x, y, w, h, n) => [x - w / 2 + 22 + (n % 6) * ((w - 44) / 5), y - h / 2 + 26 + Math.floor(n / 6) * 24];
  return {
    write({ s, now, half }) {
      const H = 228, w = cl((s - 0.4) / 6.6); cell(H, { half, slit: null }); moonbeam(); wallRing(34, 134); chain(34, 146, 92, 214, 12); haze(234, 150, 150, 0.5, '244,176,96'); papyrus(236, 134, 112, 118, { write: w, cols: 1, open: ramp(s, 0, 0.8) }); if (s > 0.4) reed(236, 134, 112, 118, w, 1, PAUL); table(236, 206, 190, 34); lamp(312, 203, 0.95, now); inkpot(164, 203, 0.9); me(98, 208, 10, now); light(70, 240, 7, TIM, 1);
      function moonbeam() { box(56, 34, 46, 50, '#1d2c54', PALE, 1, 2); moon(80, 60, 0.9, 0); stoneWin(K, 79, 59, 46, 50); }
    },
    house({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 3); scene(H, 1, 0.8); haze(200, 20, 200, 0.6 * ramp(s, 3.4, 6.6)); villa(200, H, 1.36, k); road((t) => [lerp(L, R, t), 256], () => 9, { n: 50, a: 0.6 }); phm(200, 238, 11.5, k); haze(172, 242, 40, 0.5 * k, APP); light(172, 242, 9.4, APP, k); light(230, 242, 10, LAMP, k); [[70, 252], [98, 244], [124, 256], [146, 250], [256, 252], [282, 246], [310, 256], [338, 248]].forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.32, 3.4 + n * 0.32), e = n < 4 ? -1 : 1; lit(x + e * 130 * (1 - q), y - step(now + n, q < 1), 7, ramp(s, 4.4 + n * 0.2, 6 + n * 0.2)); });
    },
    heard({ s, now }) {
      // 远处那户人家的好名声传到石屋的窗里，他就往上感谢
      const H = 230, k = ramp(s, 0.4, 3.4), q = ramp(s, 3.2, 6); scene(H, 1, 0.8); villa(300, H, 0.86, 1); [[254, 244], [280, 254], [324, 252], [350, 244]].forEach(([x, y]) => light(x, y, 6.4, BRIGHT, 1)); phm(302, 240, 9); prison(12, H, 122, 138, now); for (let n = 0; n < 3; n++) flow((t) => [lerp(290, 84, t), lerp(206, 152, t) - Math.sin(Math.PI * t) * (34 + n * 16)], now, { n: 9, k, sp: 0.24, ph: n * 0.09, r: 2.3 }); haze(73, 150, 90, 0.7 * k); haze(73, -20, 150, 0.8 * q); flow((t) => [73 + Math.sin(t * 7) * 8, lerp(78, -48, t)], now, { n: 9, k: q, sp: 0.3, r: 2.4 });
    },
    share({ s, now }) {
      // 他把饼分给人，分到的人又分给下一个，屋里一处一处亮起来
      const H = 240; scene(H, 0.8, 0.5); room(200, H, 336, 170, { lit: 0.7, now, hang: false }); table(86, 200, 92, 36); at(86, 198, 0, () => { basket(0, 0, 30); }); for (const [x, y] of [[70, 178], [88, 174], [104, 179]]) loaf(x, y + 4, 1); phm(62, 226, 11.5); const P = [[62, 220], [130, 214], [172, 230], [214, 212], [256, 230], [298, 212], [338, 230]]; P.slice(1).forEach(([x, y], n) => { const t = ramp(s, 0.4 + n * 0.95, 1.5 + n * 0.95), [a, b] = P[n]; haze(x, y, 60, 0.75 * t); lit(x, y, 8.4, t); if (t > 0) loaf(lerp(a, x, t), lerp(b, y + 22, t) - Math.sin(Math.PI * t) * 26, 1.5); }); haze(200, 160, 200, 0.5 * ramp(s, 4, 7), '250,196,120');
    },
    well({ s, now }) {
      const H = 226, k = ramp(s, 0.2, 2.2); scene(H, 1, 0.7); road((t) => [lerp(L, R, t), 250], () => 11, { n: 48, a: 0.7 }); villa(330, H, 0.8, 1); box(170, 196, 70, 36, '#3a4468', LAMP, 1, 1.6); for (const y of [208, 220]) seg(170, y, 240, y, LAMP, 0.45, 1); for (const x of [186, 206, 226]) seg(x, 196, x, 208, LAMP, 0.45, 1); ell(205, 196, 35, 8); fill('#274a80'); ink(LAMP, 1, 1.5); for (const x of [172, 238]) seg(x, 196, x, 118, CLAY, 1, 4); seg(166, 118, 244, 118, CLAY, 1, 5); const b = Math.sin(cl(s / 8) * Math.PI * 4) ** 2; seg(205, 118, 205, lerp(158, 190, b), CLAY, 1, 1.8); at(205, lerp(158, 190, b), 0, () => jar(0, 26, 26, 1)); phm(262, 222, 11); // 走远路的人又累又暗，喝了水，一个个亮起来
      for (let n = 0; n < 5; n++) { const x0 = -150 + n * 34, q = ramp(s, 0.2, 2.6), x = lerp(x0, 26 + n * 31, q), y = 238 + (n % 2) * 10, d = ramp(s, 2.6 + (4 - n) * 0.8, 3.8 + (4 - n) * 0.8); if (d > 0 && s < 8) flow((t) => [lerp(200, x, t), lerp(192, y, t) - Math.sin(Math.PI * t) * 34], now, { n: 5, k: d, a: 1, sp: 0.5, c: '150,200,255', r: 2.4 }); lit(x, y - step(now + n, q < 1), 8, d, DUSK); }
    },
    ask({ s, now, p }) {
      // 保罗手边有一根发号施令的杖；他把杖放平在地上，换成把一盏灯轻轻送过去
      const H = 232, f = p.firm, k = p.soft; scene(H, 0.9, 0.6); haze(70, 200, 70 + 60 * f * (1 - k), 0.8, PAUL); { const a = lerp(lerp(0.5, 0, f), 1.5708, k), px = lerp(104, 78, k), py = lerp(H + 4, 256, k); at(px, py, a, () => { seg(0, 0, 0, -112, '92,64,44', 1, 7); seg(0, 0, 0, -112, CLAY, 1, 4); ell(0, -114, 6, 6); fill('#c79a48'); ink(BRIGHT, 1, 1.4); for (const v of [-20, -60, -96]) seg(-3, v, 3, v, BRIGHT, 1, 1.6); }); } for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; haze(lerp(124, 280, t), 204, 34, f * (1 - k) * Math.sin(Math.PI * t), PAUL); } me(66, 210, 12, now); const m = ramp(k, 0.3, 1), lx = lerp(110, 246, m), ly = 226 - Math.sin(Math.PI * m) * 12; if (k > 0.05) fade(k * 3, () => { lamp(lx, ly, 1.15, now); }); for (let n = 0; n < 9 * k; n++) { ell(112 + n * 14, 238 + Math.sin(n) * 2, 2, 2); fill(`rgba(255,226,158,${0.7 * k})`); } villa(372, H, 0.72, 0.4 + 0.6 * k); phm(296, 218, 11.5); far(now);
    },
    old({ s, now, half }) {
      // 油快烧完的灯，靠墙的一根拐杖，一条锁链；火小了，还亮着
      const H = 228, k = cl(s / 7), f = lerp(1, 0.42, k); cell(H, { half, slit: [324, 60] }); wallRing(74, 122); chain(74, 134, 168, 214, 20); box(236, 172, 64, 56, '#26335a', PALE, 1, 1.4); box(230, 165, 76, 8, '#2d3c6a', PALE, 1, 1.3); haze(234, 134, lerp(130, 80, k), 0.7, '244,176,96'); lamp(272, 165, 1.7, now, f); { g.beginPath(); g.moveTo(128, H + 4); g.lineTo(108, 118); g.quadraticCurveTo(104, 100, 90, 106); ink('92,64,44', 1, 6.5); g.beginPath(); g.moveTo(128, H + 4); g.lineTo(108, 118); g.quadraticCurveTo(104, 100, 90, 106); ink(CLAY, 1, 3.2); } folded(338, 228, 60, 24, '#4a4650', { n: 3 }); for (const [x, y] of [[180, 236], [190, 242]]) chain(x - 6, y, x + 26, y + 2, 2); haze(176, 208, 60 + 8 * Math.sin(now * 2), 0.7, PAUL); light(176, 208, 11.5, PAUL, 1);
    },
    born({ s, now, half }) {
      // 他被锁着，却点着了另一盏灯：来的人原来是暗的
      const H = 228, a = ramp(s, 0.2, 2.4), k = ramp(s, 2.8, 4.4), q = ramp(s, 4.2, 6.8); cell(H, { half, slit: [46, 58] }); wallRing(28, 128); chain(28, 140, 104, 212, 14); door(356, H, 54, 118); box(150, 190, 110, 40, '#26335a', PALE, 1, 1.4); box(144, 183, 122, 8, '#2d3c6a', PALE, 1, 1.3); lamp(180, 183, 1.05, now, 1); lamp(240, 183, 1.05, now + 1, k); if (k > 0 && k < 1) { const [x, y] = [lerp(159, 219, k), 158 - Math.sin(Math.PI * k) * 14]; haze(x, y, 30, 1); light(x, y, 4, GOLD, 1); } haze(225, 158, 120, 0.8 * k); me(112, 208, 11.5, now); const x = lerp(344, 292, a); light(x, 212 - step(now, a < 1), 9.6, DUSK, 1 - k); one(x, 212 - step(now, a < 1), 10, k); flow((t) => [lerp(124, x - 10, t), lerp(200, 206, t) - Math.sin(Math.PI * t) * 78], now, { n: 10, k: q, sp: 0.26, r: 2.4 });
    },
    useful({ s, now }) {
      // 左边是保罗的石屋，右边是腓利门的家；中间倒着的空罐子立起来，盛满水，两边都来取
      const H = 230, k = ramp(s, 1.4, 3.8), q = ramp(s, 3.8, 6.4); scene(H, 1, 0.7); prison(-6, H, 106, 118, now); villa(352, H, 0.76, 0.2 + 0.8 * q, 0.2 + 0.8 * q); haze(200, 200, 110, 0.7 * k); at(200 - 26 * (1 - k), 246, -1.35 * (1 - k), () => { openJar(0, 0, 84, k > 0.98 ? 0.94 * ramp(s, 3.4, 4.8) : 0, now, 1); }); for (const [x, y] of [[90, 176], [316, 196]]) for (let n = 0; n < 2; n++) flow((t) => [lerp(200, x, t), lerp(160, y, t) - Math.sin(Math.PI * t) * (30 + n * 16)], now, { n: 7, k: q, sp: 0.32, ph: n * 0.07, r: 2.4 }); light(252, 238, 9.6, DUSK, 1 - k); one(252, 238, 10, k); phm(310, 238, 9.6); haze(47, 162, 70, 0.7 * q);
    },
    heart({ s, now }) {
      // 他出门上路了，带走了保罗身上分出来的一点橙光
      const H = 226, a = ramp(s, 0.4, 2.2), k = ramp(s, 2.2, 7.4), x = lerp(152, 316, k), y = lerp(230, 214, k); scene(H, 1, 0.9); road((t) => [lerp(118, 520, t), lerp(244, 206, t) + Math.sin(t * 6) * 4], (t) => lerp(14, 7, t), { n: 26 }); prison(2, H, 118, 132, now); town(380, 204, 0.44, 0.7); flow((u) => [lerp(66, x - 6, u), lerp(150, y - 4, u) - Math.sin(Math.PI * u) * 22], now, { n: 12, k: a, sp: 0.2, c: '255,190,130', r: 2.4 }); one(x, y - step(now, k > 0 && k < 1), 12); haze(x - 17, y + 4, 22, 0.8 * a, PAUL); light(x - 17, y + 4 - step(now + 1, k > 0 && k < 1), 5, PAUL, a); letter(x + 20, y + 10, 24, 0, 0.8); far(now, 0.4);
    },
    keep({ s, now, half }) {
      // 他给保罗端水、送饼、添灯，忙了一趟又一趟
      const H = 230; cell(H, { half, slit: [44, 56] }); wallRing(28, 128); chain(28, 140, 96, 214, 14); door(350, H, 60, 122, { open: 0.3, glow: 0.4 }); table(182, 202, 130, 32); me(106, 210, 11.5, now); const T = (n) => ramp(s, 0.2 + n * 2.1, 1.4 + n * 2.1), B = (n) => ramp(s, 1.5 + n * 2.1, 2.3 + n * 2.1); let x = 306; for (let n = 0; n < 3; n++) if (s > 0.2 + n * 2.1) x = lerp(306, 262, T(n)) + (n < 2 ? 44 * B(n) : 0); one(x, 218 - step(now, s < 5.8), 10); [[138, () => jar(0, 0, 34, 1)], [182, () => { loaf(-8, 0, 1.4); loaf(12, 0, 1.4); }], [228, () => lamp(0, 0, 1.15, now)]].forEach(([X, f], n) => { const q = T(n); if (q > 0) at(lerp(290, X, q), lerp(222, 199, q) - Math.sin(Math.PI * q) * 20, 0, f); }); haze(180, 180, 120, 0.7 * T(2), '244,176,96'); if (s > 6) flow((t) => [lerp(118, x - 10, t), lerp(204, 210, t) - Math.sin(Math.PI * t) * 90], now, { n: 8, k: ramp(s, 6, 7.4), sp: 0.3, r: 2 });
    },
    consent({ s, now }) {
      // 门关着，没有人去推；过了一会，里面的人自己把门打开
      const H = 230, k = ramp(s, 3.2, 5.8), q = ramp(s, 5.2, 7.2); scene(H, 1, 0.7); villa(262, H, 1.36, k, 0.35 + 0.65 * k); const a = ramp(s, 0.2, 2.2); one(lerp(20, 116, a), 240 - step(now, a < 1), 10); letter(lerp(42, 140, a), 250, 28, 0, 0.95); if (s < 3.4) for (let n = 0; n < 3; n++) { ell(168 + n * 14, 244, 2, 2); fill(`rgba(${PALE},0.6)`); } phm(262 - 34 * q, lerp(212, 244, q), 12, k); flow((t) => [lerp(230, 126, t), lerp(234, 234, t) - Math.sin(Math.PI * t) * 18], now, { n: 7, k: q, sp: 0.4, r: 2.4 }); far(now, 0.4);
    },
    apart({ s, now }) {
      // 坐船走了，太阳月亮换了几回，又坐船回来；这一回家门一直开着
      const k = cl(s / 7.6), go = ramp(k, 0.04, 0.34), back = ramp(k, 0.5, 0.86), home = ramp(k, 0.84, 1); sky(1); hills(172, L, R, 0.7); { const t = cl((k - 0.1) / 0.7) * 3, i = Math.floor(t), u = t - i, x = lerp(110, 290, u), y = 104 - Math.sin(Math.PI * u) * 66; if (k < 0.8 && k > 0.1) { if (i % 2) light(x, y, 9, GOLD, Math.sin(Math.PI * u)); else moon(x, y, Math.sin(Math.PI * u) * 0.95, 0); } } water(1, 6, 0.05, 178); poly([[R, 700], [R, 206], [298, 208], [276, 228], [282, 260], [262, 300], [262, 700]], '#1d2a4c', LAMP, 1, 1.6); poly([[L, 700], [L, 206], [82, 208], [106, 226], [100, 260], [116, 300], [116, 700]], '#1d2a4c', LAMP, 1, 1.6); prison(4, 210, 64, 72, now); villa(356, 212, 0.62, home, 0.25 + 0.75 * home); haze(350, 190, 110, 0.8 * home); const X = k < 0.45 ? lerp(238, 146, go) : lerp(146, 238, back); voyage(X, 222, 0.7, now, 1, k < 0.45 ? -1 : 1); const land = ramp(k, 0, 0.05), x = k < 0.05 ? lerp(320, X, land) : home > 0 ? lerp(X, 330, home) : X, y = home > 0 ? lerp(208, 224, home) : 208; one(x, y, 8.4); phm(356, 226, 8.4);
    },
    table({ s, now }) {
      // 原来他站在墙边提着水罐伺候；现在一起坐到桌边
      const H = 240, k = ramp(s, 1.6, 5), q = ramp(s, 4.6, 7); scene(H, 0.8, 0.5); room(200, H, 340, 172, { lit: 0.8, now }); haze(230, 180, 170, 0.6 * q, '250,196,120'); table(238, 204, 176, 32); loaf(190, 201, 1.5); bowl(226, 201, 17, '178,60,70', 1); loaf(262, 201, 1.5); K.grapes(294, 186, 0.85); jar(66, 238, 46, 1); phm(162, 214, 12); haze(318, 188, 40, 0.5, APP); light(336, 212, 10, APP, 1); [[206, 236], [246, 236], [286, 236]].forEach(([x, y]) => lit(x, y, 7.6, q)); const x = lerp(92, 132, k), y = lerp(214, 224, k); one(x, y - step(now, k > 0 && k < 1), lerp(8.4, 12, k)); haze(148, 218, 90, 0.85 * q); if (q > 0) { path([[144, 220], [152, 217]]); ink(GOLD, q, 3); }
    },
    receive({ s, now }) {
      // 来的是阿尼西母，迎接他却像迎接保罗：他身边一直有一层保罗的橙光
      const H = 228, k = ramp(s, 0.2, 4), q = ramp(s, 3, 6.4); scene(H, 1, 0.8); villa(290, H, 1.24, 1); road((t) => [lerp(L, 300, t), 250], () => 11, { n: 34 }); const x = lerp(-10, 154, k), y = 240 - step(now, k < 1); haze(x, y, 80, 0.95, PAUL); haze(176, 236, 110, 0.5 * q); light(x, y, 10.5, ONE, 1); feet(x - 130, x - 20, 250, 1, 0.6, PAUL); phm(lerp(290, 194, q), lerp(222, 240, q), 12); [[252, 250], [282, 244], [312, 252], [342, 246], [368, 254]].forEach(([a, b], n) => { const j = ramp(s, 3.4 + n * 0.3, 5.4 + n * 0.3); lit(lerp(290, a, j), lerp(218, b, j), 7.4, q, LAMP); }); far(now, 0.3);
    },
    account({ s, now }) {
      // 两块记账的蜡板：左边那块上的一道道债，全移到右边保罗这块上
      const H = 246, N = 12, d = cl((s - 0.8) / 5.8) * N; scene(H, 0.7, 0.4); table(200, 214, 372, 32); const A = [123, 150, 146, 104], B = [277, 150, 146, 104]; haze(A[0], A[1], 100, 0.4, ONE); haze(B[0], B[1], 110, 0.3 + 0.6 * (d / N), PAUL); tablet(...A, 0); tablet(...B, 0); for (const y of [126, 174]) { seg(192, y, 208, y, '92,64,44', 1, 6); seg(192, y, 208, y, CLAY, 1, 3); } coins(66, 211, 3); at(352, 209, 0, () => { seg(-26, 0, 10, -3, FAIR, 1, 3); seg(10, -3, 18, -4, BRIGHT, 1, 1.4); }); for (let n = 0; n < N; n++) { const t = ease(cl(d - n)), [a, b] = tick(...A, n), [u, v] = tick(...B, n), x = lerp(a, u, t), y = lerp(b, v, t) - Math.sin(Math.PI * t) * 46; if (t > 0 && t < 1) haze(x, y, 26, 0.8); seg(x, y - 8, x, y + 8, t > 0.5 ? '255,190,130' : FAIR, 1, 2.8); } const q = ramp(s, 6.2, 7.6); one(58, 240, 9.6); haze(58, 240, 80, 0.7 * q); me(342, 240, 11, now);
    },
    repay({ s, now, half }) {
      // 他拿起笔，亲手写下几个大字；钱袋放在纸边
      const H = 240, k = cl((s - 0.6) / 4.6), o = ramp(s, 5, 7); cell(H, { half, slit: [40, 46] }); haze(196, 130, 190, 0.55, '244,176,96'); papyrus(190, 122, 210, 124, { write: 0 }); let px = 104, py = 92; for (let r = 0; r < 3; r++) if (k * 3 > r) [px, py] = bigHand(K, 104, 88 + r * 34, 166, { q: k * 3 - r, amp: 9, w: 2.9, m: r + 4 }); seg(px + 3, py - 6, px + 20, py - 40, CLAY, 1, 3.6); path([[px, py], [px + 2, py - 8], [px + 6, py - 6]]); g.closePath(); fill('#241a18'); ink(FAIR, 1, 1); me(px + 25, py - 46, 9, now); table(200, 206, 330, 34); inkpot(74, 203, 1); at(326, 203, 0, () => { haze(0, -14, 60, 0.7 * o); sack(-4, 0, 1.15); }); for (let n = 0; n < 9; n++) { const q = ramp(o, n * 0.08, n * 0.08 + 0.3); if (q <= 0) continue; ell(lerp(322, 268 + (n % 3) * 13, q), lerp(170, 202 - Math.floor(n / 3) * 4, q) - Math.sin(Math.PI * q) * 20, 6.4, 3); fill('#d9a045'); ink(BRIGHT, 1, 1.1); } wallRing(30, 120); chain(30, 132, 70, 236, 8);
    },
    dew({ s, now, half }) {
      // 窗台上一盆快枯的草，露水落下来，又抽出叶子
      const H = 232, k = ramp(s, 0.6, 3), q = ramp(s, 2.6, 6.8); cell(H, { half, slit: null }); box(130, 34, 140, 130, '#16254a', PALE, 1, 2.4); haze(200, 60, 120, 0.8 * q); for (const [x, y] of [[150, 54], [178, 46], [236, 58], [254, 88], [148, 96]]) { ell(x, y, 1.5, 1.5); fill(`rgba(${LAMP},0.9)`); } g.save(); g.beginPath(); g.rect(131, 35, 138, 128); g.clip(); for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n / 16) % 1, x = 144 + ((n * 37) % 112); seg(x, 34 + t * 128, x, 40 + t * 128, '190,220,255', k * 0.95 * Math.sin(Math.PI * t), 2); } g.restore(); stoneWin(K, 200, 99, 140, 130, { sill: 0 }); box(118, 162, 164, 10, '#2a3966', PALE, 1, 1.5); poly([[178, 130], [222, 130], [215, 163], [185, 163]], '#6b4630', CLAY, 1, 1.6); box(174, 124, 52, 8, '#8a5a3c', CLAY, 1, 1.4); for (let n = 0; n < 5; n++) { const e = (n - 2) / 2, h = lerp(26 - Math.abs(e) * 6, 74 - Math.abs(e) * 14, q), droop = 0, x1 = 200 + e * lerp(17, 40, q), y1 = 124 - h + droop, c = q > 0.4 ? LEAF : '150,130,100'; g.beginPath(); g.moveTo(200 + e * 7, 124); g.quadraticCurveTo(200 + e * 12, 124 - h * 0.9, x1, y1); ink(c, 1, 2.4); for (let m = 1; m <= 4; m++) { const t = m / 4, u = lerp(200 + e * 7, x1, t), v = lerp(124, y1, t) - Math.sin(Math.PI * t) * h * 0.24; for (const d of [-1, 1]) K.leaf(u, v, d > 0 ? lerp(1.3, -0.5, q) : lerp(1.8, Math.PI + 0.5, q), 0.75 + 0.35 * q, c, 1); } } me(200, 214, 11.5, now); haze(200, 214, 100, 0.8 * q); wallRing(66, 126); chain(66, 138, 190, 218, 18);
    },
    beyond({ s, now }) {
      // 求的只是中间那一碗；他摆出来的是一整桌
      const H = 240, k = ramp(s, 0.4, 2), T = (n) => ramp(s, 2.4 + n * 0.55, 3.5 + n * 0.55), o = ramp(s, 3, 7); scene(H, 0.8, 0.5); room(200, H, 344, 176, { lit: 0.6 + 0.4 * o, now }); haze(200, 176, 60, 0.7 * k * (1 - o * 0.5), PAUL); haze(200, 170, 190, 0.6 * o, '250,196,120'); table(200, 200, 292, 38); bowl(200, 197, 24, '196,120,70', k); [[158, () => loaf(0, 0, 1.8)], [242, () => jar(0, 0, 42, 1)], [118, () => bowl(0, 0, 21, '178,60,70', 1)], [282, () => { loaf(-8, 0, 1.4); loaf(10, 0, 1.4); loaf(1, -9, 1.4); }], [80, () => K.grapes(0, -20, 1.25)], [322, () => bowl(0, 0, 21, '238,196,104', 1)]].forEach(([x, d], n) => { const q = T(n); if (q > 0) fade(q * 2, () => at(lerp(48, x, q), 197 - Math.sin(Math.PI * q) * 24, 0, d)); }); phm(48, 214, 12); [[104, 246], [144, 254], [184, 246], [224, 254], [264, 246], [304, 254]].forEach(([x, y], n) => lit(x, y, 7.8, T(n)));
    },
    guest({ s, now }) {
      // 一间空房：席子铺开，被单叠好放在席尾，添灯，放水罐，开窗
      const H = 236, K1 = (n) => ramp(s, 0.4 + n * 1.2, 1.6 + n * 1.2); scene(H, 0.9, 0.5); room(200, H, 330, 176, { lit: 0.25, now, hang: false }); { const o = K1(4); box(166, 92, 62, 50, '#101a38', PALE, 1, 1.6); for (const [x, y] of [[180, 106], [204, 100], [216, 122]]) { ell(x, y, 1.4, 1.4); fill(`rgba(${LAMP},${o})`); } for (const e of [-1, 1]) { const c = 197 + e * 31, w2 = lerp(31, 9, o); poly([[c, 92], [c - e * w2, 92 + 4 * o], [c - e * w2, 142 + 4 * o], [c, 142]], '#5a3d26', CLAY, 1, 1.4); } } const m = K1(0), W = 150 * m; if (m > 0.02) { poly([[212, 214], [212 + W, 214], [212 + W + 6 * m, 232], [204, 232]], '#8a7448', FAIR, 1, 1.4); for (let n = 1; n < 12 * m; n++) seg(212 + n * 12.4, 214, 206 + n * 12.8, 232, FAIR, 0.4, 0.9); } if (K1(1) > 0) folded(336, 224 - 30 * (1 - K1(1)), 38, 20, '#5a6a94', { n: 3, a: K1(1) }); box(56, 172, 58, 6, '#5a4030', CLAY, 1, 1.2); for (const x of [62, 108]) seg(x, 178, x, H, CLAY, 1, 3.4); haze(74, 150, 170, 0.75 * K1(2), '244,176,96'); lamp(88, 172, 1.25, now, K1(2)); if (K1(3) > 0) fade(K1(3), () => jar(142, 234 - 24 * (1 - K1(3)), 44, 1)); phm(176, 222, 11.5); const q = ramp(s, 6, 7.8); haze(278, 190, 60, 0.45 * q, PAUL); K.road((t) => [lerp(L, 36, t), 254], () => 8, { n: 20, a: 0.6 }); flow((t) => [lerp(-150, 34, t), 250], now, { n: 9, k: q, sp: 0.2, c: '255,190,130', r: 2.4 });
    },
    greet({ s, now, half }) {
      const H = 230; cell(H, { half, slit: null }); box(214, 54, 122, 96, '#16254a', PALE, 1, 2.4); g.save(); g.beginPath(); g.rect(215, 55, 120, 94); g.clip(); hills(140, 200, 360, 1); villa(276, 146, 0.5, 1); g.restore(); stoneWin(K, 275, 102, 122, 96); wallRing(40, 126); wallRing(150, 126); chain(40, 138, 66, 208, 8); chain(150, 138, 122, 208, 8); me(72, 204, 11.5, now); haze(116, 206, 54, 0.6, EPH); light(116, 206, 10, EPH, 1); [[EPH, 116, 206], [MARK, 164, 232], [ARI, 214, 218], ['214,204,170', 264, 234], ['176,226,190', 314, 220]].forEach(([c, x, y], n) => { const a = n ? ramp(s, n * 0.5, 1.6 + n * 0.5) : 1, k = ramp(s, 1.4 + n * 0.9, 3 + n * 0.9), X = lerp(x + 120, x, a); if (n) { haze(X, y, 44, 0.6 * a, c); light(X, y - step(now + n, a < 1), 9, c, a); } flow((t) => [lerp(x, 276, t), lerp(y - 10, 134, t) - Math.sin(Math.PI * t) * 16], now, { n: 6, k, sp: 0.32, ph: n * 0.15, c, r: 2.4 }); }); haze(276, 128, 60, 0.7 * ramp(s, 5, 7.4));
    },
    grace({ s, now }) {
      // 信念到最后一行；门开着，两个人站在门前，后来怎样，信里没有说
      const H = 230, k = ramp(s, 0.4, 5.6); sky(1 - 0.5 * k); dawn(0.6 * k); hills(H, L, R, 0.8); ground(H); haze(200, 10, 260, 0.9 * k); villa(200, H, 1.4, 1); for (let n = 0; n < 9; n++) { const x = 48 + n * 38; flow((t) => [lerp(200 + (x - 200) * 0.5, x, t) + Math.sin(t * 6 + n) * 6, lerp(-46, 232, t)], now, { n: 8, k, sp: 0.16, ph: n * 0.137, r: 2 }); } phm(174, 244, 12); one(226, 244, 11.4); letter(200, 256, 32, 0, 1); [[42, 246], [74, 254], [106, 246], [138, 255], [262, 255], [294, 246], [326, 254], [358, 246]].forEach(([x, y], n) => lit(x, y, 7.4, ramp(s, 2 + n * 0.3, 4 + n * 0.3)));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
