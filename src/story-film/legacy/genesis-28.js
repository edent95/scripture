// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 28 章故事版的画面：以撒送雅各走、以扫又娶了以实玛利的女儿、石头枕头、立在地上通到天的阶梯、醒来立石浇油、许愿。
// 光的说法照第 27 章（jacobHouse）：雅各 金，以撒 蓝白发糊，利百加 淡粉，以扫 红，拉班 橙，利亚 淡紫，拉结 偏玫红的粉；以实玛利 橙加两道光圈，玛哈拉 杏色，迦南与赫人的女子 青绿。
// 阶梯照古代两河流域的宽阶坡道画：泥砖砌的，两边有矮墙；天使只是上下的光点；上帝只是一团没有轮廓的金光。
// 第 35 章会回到伯特利：bethel(K) 里有 stairs(k, now, 浓淡) 阶梯、rock(x, y, k, 立起几成, 油) 枕过又立起来的那块石头、hilltop(now, { day, y }) 石头多的山冈、road(F, 起点半宽, 终点半宽) 路、trek(x, y, now, 远近) 拿着杖走路的雅各。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from '../kit.js';
import { WOODC } from '../genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC, HAGAR, ISAAC } from './genesis-17.js';
import { ESAU, JACOB, REBEKAH, jacobHouse } from './genesis-27.js';

const RND = (() => { const q = seeded(2828); return Array.from({ length: 600 }, q); })();
const HETH = '132,214,176', MAHAL = '255,206,150', ANGEL = '255,246,220';
/** 山冈上散着的石头 [x, y, 大小, 形状] */
const ROCKS = (() => { const q = seeded(281), out = []; for (let n = 0; n < 2000 && out.length < 46; n++) { const x = L + q() * (R - L), y = 196 + q() * 86; if ((x > 84 && x < 366 && y > 200) || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 2) < 34)) continue; out.push([x, y, 6 + q() * 9 + (y - 196) * 0.07, q()]); } return out.sort((a, b) => a[1] - b[1]); })();

export function bethel(K) {
  const J = jacobHouse(K), { g, at, dawn, ell, fill, hills, ink, path, seg, sky } = K, { ground, haze, jac, see, shape } = J;
  /** 通天的阶梯：u 从地面 0 到顶上 1，回传 [y, 半宽] */
  const CX = 172, S = (u) => { const e = 1 - (1 - u) ** 1.45; return [lerp(246, 26, e), lerp(88, 17, e)]; };
  const stairs = (k, now, a = 1) => see(a, () => {
    const N = 20, top = Math.floor(N * cl(k)); if (top < 1) return; haze(CX, 150, 170, 170, 0.55);
    for (let n = 0; n < top; n++) { const [y0, w0] = S(n / N), [y1, w1] = S((n + 1) / N), h = y0 - y1, ym = y1 + h * 0.36, m = 0.08 + 0.5 * (n / N), c = (q, d) => `rgb(${Math.round(lerp(q[0], 255, m) * d)},${Math.round(lerp(q[1], 226, m) * d)},${Math.round(lerp(q[2], 158, m) * d)})`;
      path([[CX - w0, y0], [CX + w0, y0], [CX + w0, ym], [CX - w0, ym]]); g.closePath(); fill(c([104, 78, 58], 0.74)); path([[CX - w0, ym], [CX + w0, ym], [CX + w1, y1], [CX - w1, y1]]); g.closePath(); fill(c([150, 116, 84], 1)); seg(CX - w0, ym, CX + w0, ym, '255,232,176', 0.75, 0.9);
      if (n < 14) for (let q = (n % 2) * 0.5; q < 7; q++) { const X = CX - w0 + (q / 7) * 2 * w0; if (q > 0) seg(X, y0, X, ym, '40,26,24', 0.45, 0.8); }
      for (const e of [-1, 1]) { path([[CX + e * w0, y0], [CX + e * w0 * 1.24, y0], [CX + e * w0 * 1.24, ym - h * 0.7], [CX + e * w0, ym - h * 0.7]]); g.closePath(); fill(c([126, 96, 70], 0.86)); ink('255,232,176', 0.55, 0.8); if (n < 12) { const q = e * w0 * (n % 2 ? 1.08 : 1.16); seg(CX + q, y0, CX + q, ym, '40,26,24', 0.45, 0.8); } } }
  });
  /** 石头，底在 (x, y)：up 从 0 平放到 1 立着；oil 顶上流下来的油 */
  const rock = (x, y, k, up = 0, oil = 0) => at(x, y, 0, () => {
    g.scale(k, k); if (oil > 0.02) haze(0, -34, 70, 56, 0.8 * oil, '255,214,130'); const chock = (P) => { if (up > 0.5) for (const [u, v, w, h] of P) { path([[u - w, v], [u - w * 0.8, v - h * 0.7], [u - w * 0.1, v - h], [u + w * 0.7, v - h * 0.8], [u + w, v]]); g.closePath(); see(cl(up * 4 - 3), () => { fill('#4b475c'); ink('196,200,222', 0.9, 1); }); } }; chock([[-14, 1, 7, 7], [13, 0, 8, 6]]);
    g.save(); g.translate(lerp(-26, 0, up), lerp(-14, 0, up)); g.rotate(lerp(Math.PI / 2, 0, up)); const B = () => { path([[-17, 2], [-20, -7], [-18, -18], [-19, -28], [-16, -38], [-14, -48], [-7, -55], [3, -57], [9, -52], [13, -41], [12, -32], [17, -22], [18, -10], [20, 2]])/* 底宽顶窄，不收腰：收了腰像没头的身子 */; g.closePath(); }; B(); fill('#5f5b70'); g.save(); B(); g.clip();
    path([[4, -58], [2, -45], [8, -35], [3, -24], [7, -12], [2, 4], [30, 4], [30, -60]]); g.closePath(); fill('rgba(28,26,42,0.42)'); for (const P of [[[-21, -39], [-11, -36], [2, -45]], [[-16, -24], [-6, -27], [3, -24]], [[8, -35], [19, -34]], [[-9, -15], [0, -13], [7, -12]]]) { path(P); ink('30,28,44', 0.75, 1.4); path(P.map(([u, v]) => [u, v + 1.4])); ink('214,218,238', 0.35, 0.8); } for (const [u, v] of [[-13, -45], [-4, -40], [12, -46], [-9, -30], [10, -26], [-3, -19], [-5, -6], [15, -40], [4, -5]]) { ell(u, v, 1.5, 0.9, u); fill('rgba(24,22,36,0.6)'); }
    if (oil > 0.02) { for (const [w, c] of [[7, 'rgba(176,122,46,0.95)'], [4.4, 'rgba(236,190,98,0.95)']]) { const S = 58 * oil; g.save(); g.beginPath(); g.rect(-40, -60, 80, S + 3); g.clip(); path([[-2, -55], [-9, -51], [-15, -45], [-16, -38], [-11, -31], [-11, -22], [-6, -14], [-8, -5], [-5, 4]]); g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); path([[-14, -40], [-18, -34], [-14, -26]]); g.lineWidth = w * 0.5; g.stroke(); g.restore(); } } g.restore(); B(); ink('214,218,238', 1, 1.5); g.restore(); chock([[-3, 4, 9, 6], [22, 4, 5, 4]]);
  });
  /** 石头多的山冈，夜里有星；day 天亮几成 */
  const hilltop = (now, { day = 0, y = 188 } = {}) => { sky(1 - 0.75 * day); dawn(day); hills(y, L, R, 1); ground(y, day > 0.4 ? '#3a3a40' : '#22252f'); for (const [x, Y, w, q] of ROCKS) { shape([[x - w, Y], [x - w * 1.02, Y - w * 0.7, x - w * 0.2, Y - w * (0.6 + q * 0.4)], [x + w * 0.9, Y - w * 0.8, x + w, Y], [x, Y + w * 0.2, x - w, Y]]); g.closePath(); fill(q > 0.5 ? '#4a485c' : '#54506a'); ink('190,196,222', 0.75, 1); } };
  const road = (F, w0, w1, c = '#5c4e40') => { const side = (e) => Array.from({ length: 41 }, (_, n) => { const u = n / 40, [x, y] = F(u); return [x + e * lerp(w0, w1, u), y]; }); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill(c); for (const e of [-1, 1]) { path(side(e)); ink(CLAY, 0.85, 1); } };
  /** 出门的雅各：一根杖靠在光旁边。z 远近 */
  const trek = (x, y, now, z = 1, a = 1) => { see(a, () => seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z)); jac(x, y, now, a, 7.6 * z); };
  return { ...J, hilltop, road, rock, stairs, trek, stairAt: S, stairX: CX };
}

export const BEATS = [
  { at: '你不要娶迦南的女子作妻子', set: 'charge', dur: 7, p: { on: 1 } },
  { at: '在舅舅拉班的女儿中', set: 'uncle', dur: 7.5, p: { on: 1 } },
  { at: '成为一大群民族', set: 'many', dur: 7, p: { on: 1 } },
  { at: '愿他把亚伯拉罕的福赐给你', set: 'land', dur: 7.5, p: { on: 1 } },
  { at: '以撒就送雅各走', set: 'send', dur: 7, p: { on: 1 } },
  { at: '这些以扫都看见了', set: 'watch', dur: 7, p: { on: 1 } },
  { at: '他就到以实玛利那里去', set: 'ishmael', dur: 7.5, p: { on: 1 } },
  { at: '雅各离开别是巴', set: 'north', dur: 8, p: { on: 1 } },
  { at: '因为太阳落了', set: 'night', dur: 7.5, p: { set: 1 } },
  { at: '放在头边，就躺下睡了', set: 'night', dur: 7.5, p: { set: 1, lie: 1 } },
  { at: '他做了一个梦', set: 'dream', dur: 8, p: { rise: 1 } },
  { at: '上帝的使者们在上面', set: 'dream', dur: 8, p: { rise: 1, angels: 1 } },
  { at: '耶和华站在上面，说', set: 'dream', dur: 7.5, p: { rise: 1, angels: 0.35, god: 1 } },
  { at: '你躺着的这块地', set: 'soil', dur: 7, p: { on: 1 } },
  { at: '像地上的尘土那样多', set: 'dust', dur: 8, p: { on: 1 } },
  { at: '地上所有的家族都要', set: 'families', dur: 7.5, p: { on: 1 } },
  { at: '我与你同在；无论你', set: 'keep', dur: 8, p: { on: 1 } },
  { at: '我竟不知道', set: 'wake', dur: 7, p: { on: 1 } },
  { at: '是天的门', set: 'gate', dur: 7, p: { on: 1 } },
  { at: '在顶上浇了油', set: 'pillar', dur: 8, p: { on: 1 } },
  { at: '起名叫伯特利', set: 'name', dur: 7, p: { on: 1 } },
  { at: '给我饭吃，给我衣服穿', set: 'needs', dur: 7.5, p: { on: 1 } },
  { at: '平平安安回到我父亲的家', set: 'home', dur: 7.5, p: { on: 1 } },
  { at: '我一定把十分之一献给你', set: 'tenth', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.night = { set: 0, lie: 0 }; START.dream = { rise: 0, angels: 0, god: 0 };
/** 从他出去的后代：[角度, 远近, 大小] */
const MANY = Array.from({ length: 70 }, (_, n) => [n * 2.39996, 0.3 + 0.7 * Math.sqrt((n + 1) / 70), 1.8 + RND[n] * 1.5]);
/** 地上的家：[x, y, 大小, 帐篷还是房子] */
const LANDS = (() => { const q = seeded(2806), out = []; for (let n = 0; n < 900 && out.length < 44; n++) { const u = q(), x = L + q() * (R - L), y = 156 + u * 114; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.8) < 42 + u * 14) || Math.hypot(x - 200, (y - 226) * 1.6) < 62) continue; out.push([x, y, 0.42 + u * 0.4, q()]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, ring, seg, voice } = K;
  const B = bethel(K), { air, arcs, bless, blind, bowed, bread, camp, esau, folk, glory, ground, haze, hilltop, house, jac, laban, leah, longTent, plant, rachel, rebekah, road, robe, rock, see, shape, sheep, stairAt, stairX, stairs, sun, tent, town, trek, urn, walk, who } = B;
  const asleep = (x, y, now) => bowed(x, y, now, 1, JACOB, 7);

  return {
    charge({ now, p }) {
      // 帐前父亲对他说话；左边迦南人的村子里几点青绿的光，通那边的脚印淡掉
      const k = ease(p.on); camp(now, { day: 0.5 }); [[34, 190, 30, 20], [70, 184, 26, 18], [104, 192, 30, 22], [52, 208, 34, 22], [94, 212, 30, 20]].forEach(([x, y, w, h]) => house(x, y, w, h, 0.7)); for (const [x, y] of [[44, 226], [78, 232], [112, 224]]) who(HETH, x, y, now, lerp(1, 0.5, k), 5, 1); longTent(306, 212, 158, { door: 0.1 }); blind(318, 236, now, 1, 8); see(1 - 0.85 * k, () => walk(236, 256, 134, 246, 1)); jac(lerp(178, 238, k), 238, now, 1, 7.6); arcs(318, 236, Math.PI, now, ISAAC, 1, 66);
    },
    uncle({ now, p }) {
      // 远远的北方：山那边一处泥砖的家，灯亮起来，门口橙色的舅舅和两点女孩子的光
      const k = p.on, m = ease(cl(k * 1.8)), F = (u) => [lerp(44, 262, u) + Math.sin(u * 7) * 26, lerp(282, 206, u ** 0.75)], [x, y] = F(0.3 * ease(k)); air(0.32, 170); hills(150, L, R, 1); ground(150, '#2f3338'); road(F, 15, 4); haze(276, 178, 130, 50, 1.1 * m); [[236, 182, 40, 26], [282, 178, 50, 32], [328, 184, 40, 26], [258, 196, 40, 24], [308, 198, 46, 28]].forEach(([a, b, w, h]) => house(a, b, w, h, 0.15 + 0.7 * m)); for (const [a, b] of [[176, 180], [372, 188], [-70, 190], [520, 186]]) plant('round', a, b, 0.9, now, a); see(m, () => { laban(262, 212, now, 1, 6.6); leah(292, 214, now, 1, 5.8); rachel(320, 214, now, 1, 5.8); }); trek(x, y - 12, now, 1.1);
    },
    many({ now, p }) {
      // 蓝白的祝福流到金光上，金光周围生出越来越多的小光，一群一群
      const k = p.on; camp(now, { day: 0.2, far: 0, soil: '#282f36' }); blind(62, 190, now, 1, 8); MANY.forEach(([t, q, r], n) => { const a = ease(cl(k * 2.6 - 0.4 - q * 1.3)); if (a > 0.01) folk(216 + Math.cos(t) * q * 158 * lerp(0.2, 1, a), 224 + Math.sin(t) * q * 44 * lerp(0.2, 1, a), now, a, r, n % 3 ? '255,226,158' : FOLKC); }); bless([[72, 186], [112, 150], [172, 150], [210, 206]], ease(cl(k * 2)), 11, now, 0.95); jac(216, 222, now, 1, 9);
    },
    land({ now, p }) {
      // 三代人：亚伯拉罕、以撒、雅各。祝福从左边一站一站传过来，传到了，他脚下的地就亮起来
      const k = p.on, m = ease(cl(k * 2 - 0.9)); air(0.3, 170); hills(150, L, R, 1); ground(150, '#2b3532'); for (let n = 0; n < 5; n++) { const t = cl(m * 1.5 - n * 0.12), r = 20 + t * (130 + n * 110); ell(334, 226, r, r * 0.22); fill(`rgba(${GOLD},${0.075 * t})`); ink('255,232,176', 0.6 * t * (1 - n * 0.15), 1.2); } for (let n = 0; n < 12; n++) { const x = -34 + n * 42; plant('wheat', x, 266 + (n % 2) * 9, 1.15 * ease(cl(m * 2.2 - Math.abs(x - 334) / 330)), now, n); }
      tent(52, 190, 1.2); tent(186, 190, 1.2); tent(330, 190, 1.2, 1, m > 0.4); who('255,232,176', 62, 214, now, 0.72, 7.6, 2); blind(196, 214, now, 1, 8); bless([[70, 206], [102, 172], [150, 172], [190, 206]], ease(cl(k * 2.6)), 8, now, 0.9); bless([[204, 206], [240, 172], [290, 172], [328, 206]], ease(cl(k * 2.6 - 0.9)), 8, now, 0.9); jac(334, 214, now, 1, lerp(7, 9, m));
    },
    send({ now, p }) {
      // 帐前父亲和母亲的光留着，他拿着杖一个人走远
      const k = ease(p.on); camp(now, { day: 0.6, y: 172, soil: '#3a3c3a' }); longTent(84, 222, 156, { door: 0.1 }); blind(74, 244, now, 1, 7.4); rebekah(112, 246, now, 1, 7.4); arcs(112, 246, -0.2, now, REBEKAH, 0.6, 44); walk(150, 262, 338, 200, k); trek(lerp(154, 344, k), lerp(246, 190, k), now, lerp(1, 0.5, k));
    },
    watch({ now, p }) {
      // 以扫站在一边：前面金光往右走远，身后他两个妻子的光暗下去
      const k = ease(p.on); camp(now, { day: 0.36 }); longTent(70, 214, 130, { door: 0.1 }); for (const [x, y] of [[44, 238], [82, 244]]) who(HETH, x, y, now, lerp(1, 0.4, k), 6, 1); longTent(262, 190, 92, { door: 0 }); blind(258, 200, now, 1, 4.6); walk(280, 208, 366, 184, k, JACOB, 0.8); trek(lerp(284, 366, k), lerp(200, 174, k), now, lerp(0.7, 0.42, k)); esau(170, 236, now, 1, 9); for (let n = 0; n < 9; n++) { const u = (n + ((now * 0.5) % 1)) / 9; ell(lerp(184, lerp(276, 356, k), u), lerp(230, lerp(200, 176, k), u), 1.5, 1.5); fill(`rgba(${ESAU},${0.85 * Math.sin(Math.PI * u)})`); }
    },
    ishmael({ now, p }) {
      // 旷野里以实玛利的帐篷，椰枣树；以扫走过来，一点杏色的光从帐里出来到他身边
      const k = p.on, m = ease(cl(k * 1.6)), e = ease(cl(k * 2 - 0.9)); air(0.62, 190); hills(170, L, R, 0.8); ground(170, '#5a4a3a'); for (let n = 0; n < 16; n++) { const y = 186 + n * 6.5; shape([[L, y], [L + 300, y - 7, 160, y + 1], [420, y + 8, R, y - 3]]); ink(CLAY, 0.24, 0.8); } for (const [x, y, h] of [[340, 190, 70], [368, 200, 56], [214, 182, 44], [-90, 196, 64], [540, 194, 66]]) palm(x, y, h, 0.95); longTent(280, 222, 170, { door: -0.2 }); who(HAGAR, 318, 244, now, 1, 7.6, 2); walk(20, 256, 128, 252, m, ESAU); esau(lerp(24, 140, m), 238, now, 1, 8.4); who(MAHAL, lerp(268, 190, e), lerp(212, 238, e), now, 1, lerp(4.6, 7.4, e), 1); haze(165, 262, 100, 34, 0.45 * cl(e * 3 - 2), MAHAL);
    },
    north({ now, p }) {
      // 一重一重的山，一条路从近处的别是巴一直绕到北边；太阳偏西，他走在路上
      const k = ease(p.on), RG = [[146, '#26364a', 13, 0.021, 1], [174, '#2c3c44', 11, 0.017, 3], [206, '#33413e', 9, 0.014, 5]], P = [[96, 264], [170, 252], [246, 236], [300, 214], [262, 198], [206, 184], [236, 170], [310, 158], [344, 146]], F = (u) => { const v = cl(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(v)); return [lerp(P[i][0], P[i + 1][0], v - i), lerp(P[i][1], P[i + 1][1], v - i)]; }; air(0.55, 200); sun(64, lerp(60, 112, k), 12, now); hills(132, L, R, 1); for (const [b, c, h, f, t] of RG) { const pts = []; for (let x = L - 300; x <= R + 300; x += 8) pts.push([x, b - h * Math.sin(x * f + t)]); path([...pts, [R + 300, 800], [L - 300, 800]]); g.closePath(); fill(c); for (let m = 0; m < 4; m++) { path(pts.map(([x, y]) => [x, y + m * 6])); ink(PALE, m ? 0.13 : 0.75, m ? 0.6 : 1.2); } }
      [[30, 246, 40, 24], [70, 240, 34, 22], [52, 262, 44, 26]].forEach(([x, y, w, h]) => house(x, y, w, h, 0.6)); for (let n = 0; n < 70; n++) { const u = n / 69, [x, y] = F(u), z = lerp(1, 0.35, u); ell(x, y, 3.4 * z, 1.5 * z); fill(`rgba(${u < k * 0.86 ? GOLD : CLAY},0.85)`); } const [x, y] = F(k * 0.86); trek(x, y - 11 * lerp(1, 0.5, k), now, lerp(1.05, 0.5, k));
    },
    night({ now, p }) {
      // 太阳落到山后，星星出来；他在石头多的山冈上，把一块石头搬到头边，躺下
      const k = ease(p.set), l = ease(p.lie), m = ease(cl(p.lie * 1.7)), x = lerp(lerp(96, 176, k), 226, l); hilltop(now, { day: 0.62 * (1 - k) }); if (k < 0.99) { g.save(); g.beginPath(); g.rect(L, -400, R - L, 578); g.clip(); sun(82, lerp(140, 204, k), 13, now, 1); g.restore(); } ell(210, 250, 86, 13); fill('rgba(70,72,92,0.6)'); rock(lerp(318, 276, m), lerp(238, 254, m) - Math.sin(Math.PI * m) * 16, 0.95, 0); if (l > 0.02) bowed(x, lerp(230, 240, l), now, l, JACOB, 7.4); else { walk(70, 262, 170, 246, k); trek(x, lerp(244, 230, k), now); } seg(140, 252, 190, 258, WOODC, cl(l * 2 - 1), 2.2);
    },
    dream({ now, p }) {
      // 从他身边的地上，一级一级的宽阶立起来，一直通到天上的光；光点上上下下；上面的光越来越大
      const r = ease(p.rise), a = p.angels, q = ease(p.god); hilltop(now); haze(stairX, 10, 200, 110, 0.5 * r + 0.8 * q); stairs(r, now, 1); if (r > 0.9) glory(stairX, 14, (r - 0.9) * 10, now, lerp(34, 84, q)); if (a > 0.01) for (let n = 0; n < 13; n++) { const t = (now * 0.055 + n / 13) % 1, up = n % 2, u = up ? t : 1 - t, [y, w] = stairAt(u), z = lerp(1, 0.32, 1 - (1 - u) ** 1.45), x = stairX + (up ? -1 : 1) * w * (0.28 + 0.34 * RND[n]), f = a * cl(Math.sin(Math.PI * t) * 4); haze(x, y - 9 * z, 26 * z, 26 * z, 1.5 * f, ANGEL); light(x, y - 9 * z, 5.4 * z, ANGEL, f); for (let m = 1; m < 4; m++) { const [yy] = stairAt(cl(u - (up ? 1 : -1) * m * 0.022)); ell(x, yy - 9 * z, 2.6 * z * (1 - m * 0.2), 2.6 * z * (1 - m * 0.2)); fill(`rgba(${ANGEL},${f * (0.5 - m * 0.12)})`); } }
      rock(350, 264, 0.72, 0); asleep(312, 250, now); if (q > 0.01) voice(312, 236, q);
    },
    soil({ now, p }) {
      // 他躺着的那一块地先亮起来，亮光往四面铺开，长出青草和麦子
      const k = ease(p.on); hilltop(now); stairs(1, now, 0.22 * (1 - 0.5 * k)); glory(stairX, 6, 0.8, now, 60); for (let n = 0; n < 6; n++) { const t = cl(k * 1.5 - n * 0.1), r = 20 + t * (120 + n * 74); ell(200, 252, r, r * 0.24); fill(`rgba(${GOLD},${0.085 * t})`); ink('255,232,176', 0.75 * t * (1 - n * 0.12), 1.3); } for (const [x, y, z] of [[60, 226, 1], [96, 262, 1.3], [326, 224, 1], [366, 256, 1.3], [-60, 240, 1.2], [470, 236, 1.2], [140, 212, 0.8], [276, 208, 0.8]]) plant(z > 1.1 ? 'wheat' : 'grass', x, y, z * 1.4 * ease(cl(k * 2.4 - Math.abs(x - 200) / 190)), now, x); rock(242, 264, 0.72, 0); asleep(200, 250, now);
    },
    dust({ now, p }) {
      // 地上的尘土扬起来，一粒一粒变成光，往西、往东、往北、往南铺开
      const f = ease(p.on); hilltop(now); glory(200, 0, 0.8, now, 60); for (let n = 0; n < 260; n++) { const d = n % 4, a = cl(f * 1.7 - RND[n] * 0.7), far = RND[n + 240] ** 0.8, sp = RND[n + 120] - 0.5, [dx, dy] = [[-1, 0], [1, 0], [0, -1], [0, 1]][d], x0 = 200 + (RND[n + 50] - 0.5) * 90, y0 = 246 + (RND[n + 300] - 0.5) * 16, x = x0 + a * (dx * (40 + far * 330) + (dx ? 0 : sp * (dy < 0 ? 46 : 150))), y = y0 + a * (dy * (dy < 0 ? 8 + far * 42 : 6 + far * 24) + (dx ? sp * 34 * (0.3 + far) : 0)) - Math.sin(Math.PI * a) * 26; ell(x, y, 1.5 + 0.9 * a, 1.2 + 1.2 * a); fill(a < 0.4 ? `rgba(${CLAY},0.85)` : `rgba(255,226,158,${0.7 + 0.3 * Math.sin(now * 2 + n)})`); if (n % 5 === 0 && a > 0.4) haze(x, y, 11, 9, a, GOLD); } rock(242, 262, 0.7, 0); asleep(200, 248, now);
    },
    families({ now, p }) {
      // 金光一圈圈漫开，满地暗着的帐篷和房子一家家亮起来
      const f = ease(p.on); air(0.14, 170); hills(144, L, R, 0.9); ground(144, '#272d37'); glory(200, 30, 0.8, now, 60); for (let n = 0; n < 4; n++) { const t = (now * 0.1 + n / 4) % 1; ell(200, 230, 30 + t * 420, 11 + t * 130); ink(GOLD, 0.6 * (1 - t) * f, 1.3); } for (const [x, y, z, q] of LANDS) { const m = ease(cl(f * 2.4 - Math.hypot(x - 200, (y - 226) * 2) / 260)); haze(x, y - 6, 44 * z, 30 * z, 1.1 * m); if (q > 0.5) tent(x, y, z * 1.15, 1, m > 0.5); else { house(x - 9 * z, y - 3, 22 * z, 17 * z, m); house(x + 14 * z, y, 20 * z, 14 * z, m); } for (let n = 0; n < 3; n++) folk(x + (n - 1) * 11 * z, y + 7 * z, now, 0.25 + 0.75 * m, 2.5 * z + 0.6, m > 0.5 ? '255,226,158' : '120,134,176'); } rock(238, 242, 0.6, 0); asleep(200, 230, now);
    },
    keep({ now, p }) {
      // 一条路从石头这里绕出去很远，又绕回来；他走到哪里，那团没有轮廓的金光都罩着他
      const k = ease(p.on), T = (u) => { const t = Math.PI / 2 + u * TAU * 0.97; const o = Math.sin(u * Math.PI); return [204 + Math.cos(t) * (150 + 22 * Math.sin(u * 17) * o), 214 + Math.sin(t) * (44 + 7 * Math.sin(u * 23) * o)]; }, [x, y] = T(0.02 + 0.97 * k), z = lerp(0.55, 1, (y - 170) / 90); air(0.12, 170); hills(150, L, R, 1); ground(150, '#262d36'); for (let n = 0; n < 72; n++) { const u = n / 71, [a, b] = T(u), q = lerp(0.55, 1, (b - 170) / 90); ell(a, b, 4.2 * q, 1.8 * q); fill(`rgba(${u < k ? GOLD : CLAY},${u < k ? 0.95 : 0.6})`); } [[70, 176, 30, 20], [96, 180, 26, 18], [330, 178, 32, 20]].forEach(([a, b, w, h]) => house(a, b, w * 0.8, h * 0.8, 0.6)); plant('round', 200, 164, 0.7, now, 2); rock(238, 276, 0.8, 0); glory(x, y - 58 * z, 1, now, 34 * z + 6); haze(x, y - 20, 70 * z, 60 * z, 1); trek(x, y - 9 * z, now, z);
    },
    wake({ now, p }) {
      // 天边发白，阶梯散成一点点光；他从石头旁边一下子起来
      const k = ease(p.on), j = ease(cl(p.on * 2.4)); hilltop(now, { day: 0.34 * k }); stairs(1, now, 0.9 * (1 - k)); for (let n = 0; n < 60; n++) { const [y, w] = stairAt(RND[n]), t = cl(k * 1.4 - RND[n + 60] * 0.4), x = stairX + (RND[n + 120] - 0.5) * 2 * w; ell(x + Math.sin(now + n) * 4, y - t * 26, 1.7, 1.7); fill(`rgba(${ANGEL},${0.95 * t * (0.55 + 0.45 * Math.sin(now * 1.7 + n))})`); } rock(350, 264, 0.72, 0); if (j < 0.98) bowed(lerp(312, 296, j), lerp(250, 226, j), now, 1 - j, JACOB, 7.4); else jac(296, 226, now, 1, 8.2); arcs(296, 226, Math.PI * 1.2, now, JACOB, cl(k * 3 - 1.6), 50);
    },
    gate({ now, p }) {
      // 夜空里一道门的亮光：两根泥砖方柱一根横梁，光从里面一点点落到地上；他伏在地上发颤
      const k = ease(p.on), T = k * 2.2, w = lerp(20, 34, k); hilltop(now, { day: 0.2 }); haze(200, 96, 190, 130, 1.1 * k); glory(200, 92, 0.7 * k, now, 70); see(k, () => { g.beginPath(); g.rect(200 - w, 40, 2 * w, 116); fill('rgba(255,244,214,0.9)'); for (const e of [-1, 1]) { path([[200 + e * w, 40], [200 + e * (w + 17), 40], [200 + e * (w + 17), 160], [200 + e * w, 160]]); g.closePath(); fill('rgb(126,96,70)'); ink('255,232,176', 1, 1.5); for (let n = 0; n < 11; n++) { const q = 200 + e * (w + 6 + (n % 2) * 6); seg(200 + e * w, 50 + n * 10, 200 + e * (w + 17), 50 + n * 10, '255,232,176', 0.5, 0.8); seg(q, 50 + n * 10, q, 60 + n * 10, '255,232,176', 0.4, 0.8); } } g.beginPath(); g.rect(200 - w - 17, 22, 2 * w + 34, 18); fill('rgb(146,112,80)'); ink('255,232,176', 1, 1.6); for (const d of [5, 10]) { path([[200 - w - 17 - d, 160], [200 - w - 17 - d, 22 - d], [200 + w + 17 + d, 22 - d], [200 + w + 17 + d, 160]]); ink('214,170,110', 0.8, 2.4); } for (let n = 1; n < 9; n++) seg(200 - w - 17 + n * (2 * w + 34) / 9, 22, 200 - w - 17 + n * (2 * w + 34) / 9, 40, '255,232,176', 0.4, 0.8); haze(200, 236, 120, 34, 0.9, '255,232,176'); for (let n = 0; n < 24; n++) { const u = (now * 0.1 + n / 24) % 1; ell(200 + ((n * 7) % 5 - 2) * 10 + Math.sin(u * 5 + n) * 3, lerp(162, 236, u), 1.4, 1.4); fill(`rgba(255,240,204,${0.9 * Math.sin(Math.PI * u)})`); } });
      rock(290, 264, 0.76, 0); bowed(200 + Math.sin(now * 29) * T, 244 + Math.sin(now * 23) * T * 0.4, now, k, JACOB, 8);
    },
    pillar({ now, p }) {
      // 清早，石头从平放转到立起来；陶瓶里的油浇在顶上，一道道流下来
      const k = p.on, up = ease(cl(k * 2.2)), o = ease(cl(k * 2.2 - 1.05)), j = ease(cl(k * 2.4 - 0.9)); hilltop(now, { day: 0.85 }); sun(76, lerp(172, 128, ease(k)), 14, now); hills(188, L, R, 0.6); ell(206, 262, 70, 11); fill('rgba(20,22,34,0.5)'); rock(206, 262, 2.05, up, o); see(cl(j * 3), () => at(lerp(292, 262, j), lerp(146, 120, j), lerp(-0.1, -1.35, j), () => urn(0, 18, 38))); if (o > 0.02) for (const [c, w] of [['255,206,96', 4], ['255,244,200', 1.2]]) { shape([[241, 119], [222, 122, 211, 150]]); ink(c, 1, w); } jac(312, 226, now, 1, 9);
    },
    name({ now, p }) {
      // 近处是浇过油的石头，越来越亮；远处是那座起先叫路斯的城
      const k = ease(p.on); hilltop(now, { day: 0.7 }); town(76, 202, 0.36, now, { lit: lerp(0.7, 0.25, k) }); rock(258, 262, 1.75, 1, 1); haze(258, 214, 130 * k + 20, 90 * k + 14, 1.1 * k); for (let n = 0; n < 3; n++) { const t = (now * 0.18 + n / 3) % 1; ell(258, 262, 30 + t * 110, 7 + t * 20); ink(GOLD, k * (1 - t), 1.4); } jac(330, lerp(244, 232, k), now, 1, 8.4); arcs(330, 232, Math.PI, now, JACOB, k, 44);
    },
    needs({ now, p }) {
      // 他要走的路上，一处放着饼和水罐，一处放着衣服；没有轮廓的光罩在路的前头
      const k = p.on, q = (n) => ease(cl(k * 2.6 - n)), F = (u) => [lerp(30, 250, u) + Math.sin(u * 5) * 14, lerp(286, 192, u)], [x, y] = F(lerp(0.1, 0.5, ease(k))); hilltop(now, { day: 0.55 }); road(F, 26, 6); glory(250, 110, 0.8 * ease(k), now, 56); rock(40, 226, 1.1, 1, 1); see(q(0.3), () => { bread(222, 270, 20, 2); urn(266, 272, 40); }); see(q(1.1), () => robe(330, 238, 0.95, 0.1, ['#7a3a34', '240,200,160'])); trek(x, y - 14, now, 1.05);
    },
    home({ now, p }) {
      // 从远处回来的路：尽头是父亲的帐篷，灯亮着，以撒和利百加的光在门口
      const k = ease(p.on), F = (u) => [lerp(368, 150, u) + Math.sin(u * 6) * 18, lerp(182, 256, u)], u = lerp(0.02, 0.9, k), [x, y] = F(u), z = lerp(0.45, 1.05, u); camp(now, { day: 0.18, night: 1, soil: '#272c35' }); road(F, 5, 17); longTent(82, 226, 164, { door: 0.1 }); blind(74, 250, now, 1, 7); rebekah(106, 252, now, 1, 7); haze(x, y - 8, 60 * z, 40 * z, 0.9); trek(x, y - 11 * z, now, z); haze(84, 210, 120, 50, 0.8 * k);
    },
    tenth({ now, p }) {
      // 十只羊排在面前，一只走出来，到了石头那边，亮起来
      const k = p.on, m = ease(cl(k * 1.7)), go = m > 0.02 && m < 0.98 ? now * 7 : 0, x = lerp(222, 288, m), y = lerp(252, 266, m); hilltop(now, { day: 0.72 }); rock(338, 250, 1.6, 1, 1); for (let n = 0; n < 9; n++) sheep(24 + (n % 5) * 43 + (n > 4 ? 20 : 0), n > 4 ? 270 : 236, 0.82, 0, n % 3 === 1 ? 1 : 0); haze(x, y - 16, 56, 40, 1.4 * m); sheep(x, y, 0.95, go); ring(x, y - 20, 30, GOLD, cl(m * 3 - 2), 1.6); jac(254, 198, now, 1, 8.4); arcs(254, 198, 0.2, now, JACOB, 1 - 0.5 * k, 60); glory(338, 118, 0.8 * ease(k), now, 50);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
