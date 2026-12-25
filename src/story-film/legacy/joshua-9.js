// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 9 章故事版的画面：基遍人用旧皮袋、破鞋、干硬的饼装成远方来的人，骗得立约。
// 光照 joshua-1.js：约书亚 金，以色列人 蓝白，首领 稍大的蓝白，迦南各王 暗红加环，基遍人 GIBEON 橄榄绿。上帝只是从上面来的金光。方向：西在左、东在右（基遍在吉甲的西边，从左边来）。
// 后面几章共用的布景也在这里：nineProps(K) 给出旧皮袋、旧口袋、补过的鞋、干饼、叠好的旧衣服、劈柴、井、斧头、基遍城、会幕、一队人马……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, GIBEON, MUD, STONE, WOOD, joshuaProps } from './joshua-1.js';
import { roughStones } from './joshua-4.js';

const RND = (() => { const r = seeded(9091); return Array.from({ length: 900 }, () => r()); })();
const HIDE = '232,170,140', BREAD = '250,222,168', CLOTH = '206,190,160';

export function nineProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const J = joshuaProps(K), { T, box, fade, foe, haze, quad, shape, spear, tell } = J;
  const gib = (x, y, r = 4.6, a = 1) => light(x, y, r, GIBEON, a);
  /** 缝在皮子、布上的补丁：四边有粗针脚 */
  const patch = (x, y, w, h, rot, c, line) => at(x, y, rot, () => { box(-w / 2, -h / 2, w, h, c, line, 0.9, 0.9); for (let n = 0; n < 4; n++) { const e = -w / 2 + ((n + 0.5) * w) / 4; for (const v of [-h / 2, h / 2]) seg(e, v - 2, e + 0.6, v + 2, '255,236,204', 0.95, 0.9); } });
  /** 盛酒的皮袋：立着的扁囊，上面一个扎紧的袋口，底下两角是扎短的皮结（k=1 约 66 宽）。old 旧了几成（补丁、裂口），full 鼓不鼓，leak 酒漏出来几成 */
  const wineskin = (x, y, k, { old = 1, full = 1, leak = 0, now = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(38, 70, full), w = lerp(1.12, 1, full);
    for (const e of [-1, 1]) { seg(e * 21 * w, -4, e * 31 * w, 1, HIDE, 1, 7); seg(e * 21 * w, -4, e * 31 * w, 1, '92,58,50', 1, 4.6); seg(e * 27 * w - 1, -5, e * 27 * w + 1, 3, '236,206,150', 1, 1.6); }
    g.save(); g.scale(w, 1); shape([[-22, 0], [-37, -h * 0.26, -29, -h * 0.58], [-22, -h * 0.84, -6, -h * 0.88], [-5, -h * 0.97], [-10, -h * 1.1], [9, -h * 1.12], [5, -h * 0.98], [6, -h * 0.88], [23, -h * 0.82, 29, -h * 0.54], [36, -h * 0.22, 22, 0], [0, 4, -22, 0]]); g.closePath(); fill(old > 0.5 ? '#573a34' : '#7a4638'); g.restore(); ink(HIDE, 1, 1.6);
    seg(-7, -h * 0.93, 7, -h * 0.94, GOLD, 1, 3.4); shape([[6, -h * 0.93], [15, -h * 0.9, 12, -h * 0.74]]); ink(GOLD, 0.9, 1.4); // 袋口的绳
    for (const e of [-14, -5, 6, 15]) { shape([[e * 0.3, -h * 0.84], [e * 1.1, -h * 0.6, e * 1.2, -h * 0.3]]); ink(HIDE, 0.22 + 0.25 * old, 0.9); } shape([[-25, -h * 0.13], [0, -h * 0.05, 25, -h * 0.13]]); ink(HIDE, 0.6, 1); for (let n = 0; n < 8; n++) seg(-21 + n * 6, -h * 0.13 - 1, -20 + n * 6, -h * 0.13 + 5, HIDE, 0.6, 0.9);
    fade(old, () => { patch(-13, -h * 0.38, 16, 12, 0.2, '#7a5a46', HIDE); path([[14, -h * 0.66], [18, -h * 0.52], [14, -h * 0.44], [19, -h * 0.26], [11, -h * 0.4], [14, -h * 0.5]]); g.closePath(); fill('#0c0a14'); ink('255,206,170', 1, 1.1); });
    if (leak > 0.01) { for (const [e, v, r] of [[42, 5, 3.4], [50, 2, 2.2], [47, 9, 2.6]]) { ell(e, v, r * leak, r * 0.45 * leak); fill('rgba(150,90,176,0.95)'); } for (let n = 0; n < 3; n++) { const q = (now * 0.5 + n / 3) % 1; ell(20 + q * 24, -h * 0.3 + (h * 0.3 + 3) * q * q, 1.6, 2.3); fill(`rgba(186,124,210,${leak * (1 - q * 0.3)})`); } } });
  /** 旧口袋：粗布，磨破的洞和补丁 */
  const oldSack = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-22, 0], [-32, -20, -20, -32], [-10, -38, -5, -39], [-9, -44, -8, -49], [0, -51, 9, -48], [8, -43, 5, -39], [12, -37, 20, -31], [31, -20, 22, 0], [0, 4, -22, 0]]); g.closePath(); fill('#7d6f58'); ink(CLOTH, 1, 1.4); seg(-6, -39.5, 6, -39.5, '236,196,140', 1, 3); for (let n = -3; n <= 3; n++) seg(n * 4, -34, n * 6, -3, CLOTH, 0.25, 0.8); for (let n = 0; n < 5; n++) seg(-19 + n, -8 - n * 6, 20 - n, -8 - n * 6, CLOTH, 0.16, 0.8); patch(-8, -16, 14, 12, 0.15, '#94835f', CLOTH); ell(12, -22, 4.4, 5.6, 0.3); fill('#17131c'); ink(CLOTH, 1, 1); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; seg(12 + Math.cos(t) * 4.4, -22 + Math.sin(t) * 5.4, 12 + Math.cos(t) * 7, -22 + Math.sin(t) * 8, CLOTH, 0.7, 0.8); } });
  /** 一只皮凉鞋：平的鞋底，斜看着放在地上，细皮带；old 磨穿的洞、补丁、断掉的带子 */
  const sandal = (x, y, k, rot = 0, old = 1) => at(x, y, rot, () => { g.scale(k, k); const sole = (d) => { shape([[-30, d], [-32, -10 + d, -18, -10 + d], [2, -8 + d, 14, -12 + d], [32, -13 + d, 34, -1 + d], [32, 10 + d, 14, 9 + d], [-2, 6 + d, -16, 8 + d], [-30, 9 + d, -30, d]]); g.closePath(); }; sole(3.4); fill('#3a2820'); ink(WOOD, 0.8, 1); sole(0); fill('#7d5a3a'); ink(BREAD, 1, 1.4); for (let n = 0; n < 9; n++) seg(-26 + n * 7, (n % 2) * 2 - 1, -23 + n * 7, (n % 2) * 2 - 1, BREAD, 0.3, 0.8);
    if (old) { ell(17, -2, 5.6, 4); fill('#120e16'); ink(BREAD, 0.9, 1); patch(-14, 0, 13, 9, 0.1, '#a07c50', BREAD); }
    shape([[14, -11], [20, -19, 24, -4]]); ink(WOOD, 1, 2.6); shape([[14, 8], [22, -8, 26, -4]]); ink(WOOD, 1, 2.6); shape([[-18, -10], [-12, -24, 0, -18], [10, -14, 15, -11]]); ink(WOOD, 1, 2.4); if (old) { shape([[-14, 8], [-20, 16, -30, 14]]); ink(WOOD, 1, 2.2); } else { shape([[-14, 8], [-6, -10, 0, -18]]); ink(WOOD, 1, 2.4); } });
  /** 一张圆饼：dry 干了几成（裂开、发霉的斑、掉渣），(x, y) 是饼的中间 */
  const flat = (x, y, k, dry = 0, i = 0) => at(x, y, 0, () => { g.scale(k, k); const mix = (a, b) => Math.round(lerp(a, b, dry)), gap = 5 * ease(cl(dry * 1.5 - 0.5)); const half = (e) => { const P = [], Q = [[0, -10], [3, -5], [-3, 0], [2, 5], [-1, 10]]; for (let t = 0; t <= 1.001; t += 0.1) { const a = -Math.PI / 2 + e * Math.PI * t; P.push([Math.cos(a) * 25 * 1, Math.sin(a) * 10]); } at(e * gap, gap ? e * 1.4 : 0, e * gap * 0.02, () => { path([...P, ...Q.reverse()]); g.closePath(); fill(`rgb(${mix(204, 128)},${mix(148, 112)},${mix(80, 84)})`); ink(BREAD, 1, 1.2); for (let n = 0; n < 5; n++) { const X = e * (5 + RND[n + i * 7] * 15), Y = (RND[n + i * 7 + 30] - 0.5) * 11; ell(X, Y, 2.2, 1.2); fill(`rgba(${mix(120, 80)},${mix(72, 62)},${mix(36, 40)},0.9)`); } if (dry > 0.3) for (let n = 0; n < 4; n++) { const X = e * (6 + RND[n + i * 5 + 60] * 13), Y = (RND[n + i * 5 + 90] - 0.5) * 10; ell(X, Y, 3, 1.9); fill(`rgba(120,164,138,${0.95 * dry})`); } }); }; half(1); half(-1);
    if (dry > 0.5) for (let n = 0; n < 12; n++) { const a = RND[n + i * 3 + 120] * TAU, r = 27 + RND[n + 140] * 10; ell(Math.cos(a) * r, Math.sin(a) * r * 0.45 + 2, 1.8, 1.3, n); fill(`rgba(216,186,130,${(dry - 0.5) * 2})`); } });
  /** 平放在地上、叠好的一叠旧衣服 */
  const rags = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); [['#5a5468', 0], ['#6e6250', -9], ['#574a50', -18]].forEach(([c, v], n) => { shape([[-38 + n * 2, v], [-41 + n * 2, v - 5, -37 + n * 2, v - 9], [36 - n * 2, v - 10], [41 - n * 3, v - 5, 37 - n * 2, v]]); g.closePath(); fill(c); ink(CLOTH, 0.95, 1.1); seg(-30, v - 4, 26, v - 5, CLOTH, 0.3, 0.8); }); patch(-14, -23, 14, 7, -0.03, '#8a7a58', CLOTH); patch(16, -13, 12, 6, 0.05, '#7a5a50', CLOTH); for (let n = 0; n < 9; n++) seg(-34 + n * 8, 0, -35 + n * 8, 4 + (n % 3) * 2, CLOTH, 0.8, 0.9); });
  /** 一根劈开的木柴，露出浅色的切面 */
  const billet = (x, y, k, rot = 0, i = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-25, 0], [-22, -7, -16, -5], [4, -8, 21, -6], [26, -3, 24, 2], [6, 0, -24, 3]]); g.closePath(); fill(i % 2 ? '#a97c4e' : '#bb8e5c'); ink('255,226,180', 1, 1); shape([[-24, 3], [6, 0, 24, 2], [25, 8, 14, 7], [0, 10, -20, 8], [-27, 7, -24, 3]]); g.closePath(); fill('#4e3828'); ink(WOOD, 1, 0.9); if (i % 3 === 0) { shape([[8, 8], [12, 11, 17, 10]]); ink(WOOD, 1, 2); } for (const v of [-3, -0.6]) seg(-20, v, 18, v - 0.6, '140,96,56', 0.8, 0.8); });
  /** 码好的一堆柴，n 根 */
  const woodpile = (x, y, k, n) => { for (let m = 0, r = 0, c = 0, w = 5; m < n; m++) { billet(x + (c - (w - 1) / 2) * 30 * k, y - r * 11 * k, k * 0.72, (RND[m + 200] - 0.5) * 0.26, m); if (++c >= w) { c = 0; r++; w--; if (w < 1) break; } } };
  const axe = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); seg(0, 0, 0, -56, '92,64,40', 1, 5); seg(0, 0, 0, -56, '226,186,130', 1, 2.4); shape([[-4, -54], [10, -56, 24, -64], [29, -48, 24, -34], [10, -42, -4, -42]]); g.closePath(); fill('#8a5c36'); ink('240,170,110', 1, 1.4); }); // 铜斧
  /** 石头围的井口 */
  const well = (x, y, k, water = 0.9) => at(x, y, 0, () => { g.scale(k, k); shape([[-46, 0], [-48, 20, -40, 28], [0, 42, 40, 28], [48, 20, 46, 0]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.5); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) { const u = -38 + n * 14 + r * 5; g.beginPath(); g.roundRect(u, 13 + r * 10 - Math.abs(u) * 0.08, 12, 8, 3); fill('#59627e'); ink(STONE, 0.7, 1); } ell(0, 0, 46, 14); fill('#59627e'); ink(STONE, 1, 1.5); ell(0, 0, 34, 9.5); fill('#070b18'); ink(STONE, 0.9, 1.2); ell(0, 3, 24, 4.6); fill(`rgba(80,150,210,${water})`); });
  /** 基遍：窗里是橄榄绿的灯 */
  const gibeon = (x, y, k, now, o = {}) => tell(x, y, k, now, { lit: 0.9, windows: ['214,224,140', '236,216,140'], ...o });
  /** 驮着旧口袋和旧酒袋的驴；(x, y) 蹄子在地上；load 0–1 */
  const pack = (x, y, k, dir, now, walk = 0, load = 1) => { J.donkey(x, y, k, dir, now, walk); fade(load, () => { oldSack(x - 16 * k * dir, y - 30 * k, 0.52 * k, 0.1); wineskin(x + 6 * k * dir, y - 38 * k, 0.4 * k); }); };
  /** 会幕和外面一圈白麻帷幔的院子，(x, y) 是院子中间，宽约 44k */
  const shrine = (x, y, k, now) => { haze(x, y - 5 * k, 26 * k, 14 * k, 0.8); const V = T.courtView({ x, y, k: k * 0.44 }); T.court(V, now, { inner: () => T.shrine(V.shift(18, 20), now, { screen: 1 }) }); };
  /** 一片天：q 走 0→n 天，太阳月亮轮流过去 */
  const days = (q, now, y = 60) => { const d = q % 1, sunUp = d < 0.5, u = (sunUp ? d : d - 0.5) * 2, k = sunUp ? Math.sin(Math.PI * u) : 0; J.day(0.12 + 0.6 * k); const X = lerp(430, -30, u), Y = y + 70 * (1 - Math.sin(Math.PI * u)); if (sunUp) J.sun(X, Y, 14, now, 1); else K.moon(X, Y, 1, 0); };
  return { ...J, axe, billet, days, flat, gib, gibeon, oldSack, pack, patch, rags, sandal, shrine, well, wineskin, woodpile };
}

export const BEATS = [
  { at: '从山地、低地，一直到大海', set: 'news', dur: 7.5, p: {} },
  { at: '现在却聚集到一起', set: 'gather', dur: 7, p: {} },
  { at: '不打算打仗', set: 'plot', dur: 7, p: {} },
  { at: '他们挑出旧口袋', set: 'load', dur: 7.5, p: {} },
  { at: '脚上穿着补过的旧鞋', set: 'shoes', dur: 7, p: {} },
  { at: '他们来到吉甲', set: 'arrive', dur: 7, p: {} },
  { at: '以色列人起了疑心', set: 'doubt', dur: 7, p: {} },
  { at: '约书亚追问', set: 'ask', dur: 6.5, p: {} },
  { at: '他们听见了耶和华', set: 'egypt', dur: 7.5, p: {} },
  { at: '两个亚摩利王的下场', set: 'two', dur: 7, p: {} },
  { at: '把东西一样一样拿出来', set: 'bread', dur: 8, p: {} },
  { at: '我们装酒的时候还是新的', set: 'skins', dur: 7.5, p: {} },
  { at: '以色列人拿了他们的一些食物', set: 'noask', dur: 7.5, p: {} },
  { at: '约书亚就和他们讲和', set: 'oath', dur: 7, p: {} },
  { at: '过了三天，真相来了', set: 'near', dur: 8, p: {} },
  { at: '那是四座城', set: 'four', dur: 7.5, p: {} },
  { at: '可是谁也没有动手', set: 'line', dur: 7, p: { hold: 0 } },
  { at: '首领们回答', set: 'line', dur: 7, p: { hold: 1 } },
  { at: '劈柴打水的人', set: 'work', dur: 8, p: {} },
  { at: '约书亚把他们叫来', set: 'why', dur: 7, p: {} },
  { at: '一代又一代', set: 'ages', dur: 8, p: {} },
  { at: '他们说出了实话', set: 'fear', dur: 7.5, p: {} },
  { at: '约书亚救他们脱离以色列人的手', set: 'saved', dur: 7.5, p: {} },
  { at: '也为耶和华的坛', set: 'altar', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.line = { hold: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const J = roughStones(K, nineProps(K)), { T, above, axe, billet, box, camp, chief, curve, datePalm, day, days, elder, fade, fire, flat, foe, folk, gib, gibeon, gilgal, goatTent, haze, joshua, knoll, land, motes, olive, one, out, pack, plain, prints, quad, rags, ridge, sandal, say, shape, shield, shrine, smoke, spear, tell, tufts, well, wineskin, woodpile, oldSack } = J;
  /** 地上铺开的一大块旧毯子 */
  const rug = (y0, y1, x0 = 40, x1 = 360) => { quad([[x0 - 18, y1], [x0 + 12, y0], [x1 - 12, y0], [x1 + 18, y1]], '#40364a', CLOTH, 0.9, 1.3); for (let n = 1; n < 7; n++) { const q = n / 7; seg(lerp(x0 - 18, x0 + 12, 1 - q) + 4, lerp(y0, y1, q), lerp(x1 + 18, x1 - 12, 1 - q) - 4, lerp(y0, y1, q), n % 2 ? '190,110,90' : CLOTH, 0.35, 1.3); } for (let n = 0; n < 24; n++) { const X = lerp(x0 - 18, x1 + 18, n / 23); seg(X, y1, X - 1, y1 + 6, CLOTH, 0.7, 1); } };
  return {
    news({ s, now }) {
      // 右边两座城冒着烟；消息一路往西跑，一座座城的窗亮成红的，王一个个亮起来
      day(0.16); land(142, 0.7); g.fillStyle = '#1c3f70'; g.fillRect(L, 152, 150 - L - 90, 300); const E = (y) => 34 - (y - 150) * 0.12 + Math.sin(y * 0.07) * 8; { const P = [[R, 150]]; for (let y = 150; y <= 330; y += 6) P.push([E(y), y]); P.push([R, 330]); path(P); g.closePath(); fill('#26343c'); path(P.slice(1, -1)); ink('255,232,190', 0.95, 1.8); } for (let n = 0; n < 26; n++) { const y = 158 + RND[n] * 130, x = E(y) - 14 - RND[n + 40] * 260; shape([[x - 9, y], [x, y - 3 + Math.sin(now + n), x + 9, y]]); ink(LAMP, 0.45, 1); }
      knoll(196, 108, 120, 178, { terr: 4 }); knoll(110, 128, 90, 176, { terr: 3, c: '#273c50' });
      for (const [x, y, k] of [[340, 214, 0.5], [308, 252, 0.4]]) { tell(x, y, k, now, { lit: 0, ruin: 1 }); smoke(x - 16, y - 20 * k, 92, now + x, 0.8, 0.8); smoke(x + 18, y - 18 * k, 70, now + y, 0.6, 0.7); }
      [[196, 132, 0.36], [112, 156, 0.32], [84, 214, 0.4], [178, 232, 0.44], [262, 176, 0.32]].forEach(([x, y, k], n) => { const P = curve([326, 224], [280, 190 - n * 8], [x + 50, y + 26], [x + 4, y + 10]), t = ramp(s, 0.4 + n * 0.75, 2.2 + n * 0.75), on = ramp(s, 2 + n * 0.75, 2.7 + n * 0.75); tell(x, y, k, now, { lit: on > 0.1 ? 1 : 0, windows: ['240,110,84'] }); haze(x, y - 30 * k, 80 * k, 46 * k, on, FOE); for (let m = 0; m < 5; m++) { const q = t - m * 0.05; if (q > 0 && q < 0.98) { const [a, b] = P(q); ell(a, b, 2, 2); fill('rgba(255,214,180,0.95)'); } } if (on > 0.01) chief(x + 4, y + 12, 5.4, now, on); });
    },
    gather({ s, now }) {
      // 几路人马，从山上、海边、平原来，并成一支，朝右边去
      const t = ramp(s, 0.2, 5.4); day(0.22); land(140, 0.7); knoll(-40, 84, 210, 184, { terr: 5 }); knoll(150, 112, 130, 176, { terr: 4, c: '#273c50' }); J.ground(176, '#26303a'); for (const [x, y, k] of [[-70, 206, 0.7], [20, 200, 0.6]]) goatTent(x, y, k, now, { lit: 0.6 });
      const S0 = [[-120, 160], [60, 128], [150, 150], [-60, 290], [150, 320], [290, 150]]; S0.forEach(([a, b], n) => { const bx = 236 + (n % 3) * 34, by = 214 + Math.floor(n / 3) * 26; for (let m = 0; m < 13; m++) { const q = cl(t * 1.25 - RND[m + n * 13] * 0.25), x = lerp(a + (RND[m + n * 13 + 80] - 0.5) * 70, bx + (RND[m + n * 13 + 160] - 0.5) * 40, q), y = lerp(b + (RND[m + n * 13 + 240] - 0.5) * 30, by + (RND[m + n * 13 + 320] - 0.5) * 22, q); if (m % 4 === 0) spear(x + 6, y + 8, 27, 0.9, 0.12, '214,130,100'); foe(x, y, 3.8); } const q = cl(t * 1.25 - 0.1); chief(lerp(a, 330 - (n % 2) * 12, q), lerp(b, 194 + n * 14, q), 6.4, now); }); haze(280, 226, 130, 60, 0.7 * ramp(s, 4, 6), FOE);
    },
    plot({ s, now }) {
      // 山上的大城：城里的光从门里出来，在城外的空地上聚成一小团，商量；远处别的城的队伍往右走
      const t = ramp(s, 0.4, 4.4); day(0.14); land(146, 0.7); knoll(170, 126, 240, 214, { terr: 5 }); J.ground(212, '#26353a'); gibeon(150, 190, 0.98, now, { open: 1 }); for (let n = 0; n < 16; n++) { const x = 250 + ((n * 23 + now * 9) % 240); foe(x, 158 + (n % 3) * 4, 2.2, 0.8); if (n % 4 === 0) spear(x + 3, 162, 11, 0.7, 0.1, '214,130,100'); }
      const P = curve([150, 184], [156, 214], [220, 226], [252, 240]); for (let n = 0; n < 9; n++) { const q = cl(t * 1.6 - n * 0.07), [x, y] = P(q), a = (n / 9) * TAU; gib(x + Math.cos(a) * 34 * q, y + Math.sin(a) * 13 * q, 5, cl(q * 8)); } haze(252, 240, 90, 40, 0.8 * ramp(s, 3.6, 5.4), GIBEON); motes(252, 240, 6, 44, 0, TAU, now, ramp(s, 4, 5.6), { n: 18, flow: 0.12, c: GIBEON }); olive(350, 232, 0.9, now); olive(30, 240, 0.9, now);
    },
    load({ s, now }) {
      // 地上的旧口袋、破酒袋，一件件搬到驴背上
      day(0.24); land(146, 0.6); J.ground(166, '#2c3038'); gibeon(-70, 180, 0.6, now, { open: 1 }); gibeon(488, 184, 0.44, now); J.donkey(232, 248, 2, 1, now, 0); quad([[186, 160], [246, 156], [252, 186], [184, 190]], '#5a4a52', CLOTH, 1, 1.2); const mv = (n, x0, y0, x1, y1, f) => { const q = ramp(s, 0.6 + n * 1.35, 1.9 + n * 1.35); f(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * 34); };
      mv(0, 60, 252, 196, 194, (x, y) => oldSack(x, y, 0.94, 0.04)); mv(1, 112, 262, 236, 192, (x, y) => oldSack(x, y, 0.8, -0.06)); mv(2, 74, 280, 216, 164, (x, y) => wineskin(x, y, 0.72, { full: 0.5 })); mv(3, 130, 284, 236, 172, (x, y) => wineskin(x, y, 0.5, { full: 0.4 })); seg(184, 178, 252, 176, WOOD, ramp(s, 5.8, 6.6), 2); for (const [x, y] of [[160, 262], [308, 256], [326, 238], [150, 236]]) gib(x, y, 6);
    },
    shoes({ s, now }) {
      // 近看地上：破了又补的鞋、旧衣服、碎了的饼，灯光从左到右照过去
      const t = ramp(s, 0.2, 5); sky(0.9); T.earth(118, '#2e2834', PALE, 0.5); J.lamp(lerp(20, 214, t), 134, now, 1, 1.2); haze(lerp(60, 210, t), 210, 230, 110, 1.1, '255,206,130'); rug(156, 270); [[84, 196, 1.18, -0.12], [104, 240, 1.18, 0.06]].forEach(([x, y, k, r]) => sandal(x, y, k, r)); fade(0.25 + 0.75 * ramp(s, 1.4, 2.8), () => J.rags(212, 244, 1.4)); fade(0.25 + 0.75 * ramp(s, 2.8, 4.2), () => { flat(302, 246, 1, 1, 1); flat(318, 222, 0.95, 1, 2); flat(296, 203, 0.86, 1, 3); }); for (const [x, y] of [[-20, 210], [-44, 246], [420, 220], [444, 250]]) gib(x, y, 7);
    },
    arrive({ s, now }) {
      // 从左边（西）来的一小队：驴、旧口袋、橄榄绿的光，一步步走近吉甲的营地
      const t = ramp(s, 0, 5.6), x = lerp(-60, 118, t), wk = t < 1 ? 1 : 0; day(0.3); gilgal(now, { jer: 0, lit: 0.7 }); prints((q) => [lerp(-300, x - 20, q), 262], 1, MUD, 1.1, 0.05); pack(x, 262, 0.95, 1, now, wk); pack(x - 82, 266, 0.9, 1, now + 1, wk); for (const [a, b] of [[44, -10], [58, 4], [-38, -4], [-46, 10], [30, 8]]) gib(x + a, 254 + b, 5.6); joshua(286, 246, 9, now); for (const [a, b] of [[312, 236], [316, 254], [336, 244], [340, 262], [358, 250]]) elder(a, b); for (let n = 0; n < 12; n++) folk(366 + RND[n] * 80, 236 + RND[n + 20] * 34, 3.6); say(x + 58, 254, 0, now, GIBEON, ramp(s, 5.2, 6.2), 40, 12);
    },
    doubt({ s, now }) {
      // 以色列人围成半圈打量；近处那座山后面，其实就有一座城的灯
      const k = 0; day(0.2); land(140, 0.6); gibeon(84, 142, 0.34, now, { lit: 0.4 + 0.5 * ramp(s, 2, 5) }); haze(84, 128, 46, 22, 0.8 * ramp(s, 2, 5) * (1 - k * 0.4), GIBEON); knoll(70, 138, 180, 188, { terr: 4 }); J.ground(186, '#27343c'); pack(66, 250, 0.9, -1, now); for (const [a, b] of [[118, 224], [138, 238], [120, 252], [146, 256], [152, 226]]) gib(a, b + k * 6, lerp(6, 5, k)); const near = ramp(s, 0.4, 3) * (1 - k) + k; for (let n = 0; n < 24; n++) { const a = -1.35 + (n / 23) * 2.7, r = lerp(196, 142, near) + (n % 3) * 15, X = 170 + Math.cos(a) * r, Y = 238 + Math.sin(a) * 50 * (r / 150); if (n % 4 === 0) spear(X + 7, Y + 9, 32, 1, 0, PALE); n % 5 === 2 ? elder(X, Y, 5.8) : folk(X, Y, 4); if (k < 0.5 && n % 6 === 2) say(X, Y, Math.PI, now + n, LAMP, 1 - k * 2, 26, 8); }
      const x = lerp(300, 214, k); joshua(x, 238, 9, now); say(x, 238, Math.PI, now, GOLD, k, 36, 13);
    },
    ask({ s, now }) {
      // 走近看：基遍人的光低低地贴着地，旧口袋放在脚边；约书亚一步步走到跟前，问话的声音朝他们去
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.6, 4); day(0.24); ridge(130, 54, { seed: 1.2 }); T.earth(134, '#2a2c3a', PALE, 0.45); camp(now, [[330, 164, 0.8], [440, 170, 0.9], [-70, 166, 0.8]], { lit: 0.7 }); oldSack(38, 236, 1.1, -0.04); wineskin(72, 262, 0.8, { full: 0.5 }); for (const [x, y, r] of [[128, 226, 9], [104, 204, 7], [150, 250, 8], [116, 268, 8]]) { haze(x, y + 12, 34, 10, 0.8, '8,12,24'); gib(x, y + 10 * t, lerp(r, r * 0.8, t)); } const x = lerp(392, 262, t); prints((q) => [lerp(430, x + 14, q), 246], 1, GOLD, 1.6, 0.12); joshua(x, 224, 13, now); say(x, 224, Math.PI, now, GOLD, k, 60, 18); for (const [a, b] of [[356, 212], [382, 236], [350, 258]]) { spear(a + 10, b + 14, 50, 1, 0, PALE); elder(a, b, 7); }
    },
    egypt({ s, now }) {
      // 他们说起的事：大海从中间分开，一长串光从干地上走过去，上面是金光
      const t = ramp(s, 0.2, 3), w = ramp(s, 1.4, 7); sky(0.8); above(200, t, now, -110); g.fillStyle = '#17386e'; g.fillRect(L, 150, R - L, 400); for (let n = 0; n < 40; n++) { const y = 156 + RND[n] * 130, x = L + RND[n + 50] * (R - L); shape([[x - 12, y], [x, y - 3 + Math.sin(now + n), x + 12, y]]); ink(LAMP, 0.35, 1); }
      const top = lerp(150, 92, t), W0 = 3 + 24 * t, W1 = 8 + 104 * t; quad([[200 - W0, 146], [200 + W0, 146], [200 + W1, 320], [200 - W1, 320]], '#6a5648', MUD, 0.9, 1.2); for (let n = 0; n < 40; n++) { const q = RND[n + 100], y = 152 + q * 150, h = lerp(W0, W1, q); ell(200 + (RND[n + 150] - 0.5) * 1.8 * h, y, 1.4 + q * 2, 0.9 + q); fill('rgba(214,166,124,0.45)'); }
      for (const e of [-1, 1]) { const q = g.createLinearGradient(0, top, 0, 300); q.addColorStop(0, '#5e9ae0'); q.addColorStop(0.45, '#2c62aa'); q.addColorStop(1, '#173a72'); const C = []; for (let m = 0; m <= 16; m++) C.push([200 + e * lerp(W0 + 4, 640, (m / 16) ** 1.7), lerp(top + 20, top - 10, m / 16) + Math.sin(m * 1.3 + now * 1.6) * 3]); path([...C, [200 + e * 640, 340], [200 + e * W1, 320], [200 + e * W0, 146]]); g.closePath(); g.fillStyle = q; g.fill(); path(C); ink('240,248,255', 0.95, 2.2); path([[200 + e * W0, 146], [200 + e * W1, 320]]); ink('200,226,255', 0.9, 1.6); for (let n = 0; n < 16; n++) { const x0 = lerp(W0 + 6, 360, (n / 16) ** 1.4), P = []; for (let m = 0; m <= 8; m++) { const v = m / 8; P.push([200 + e * (x0 + v * (W1 - W0) * (1 - n / 20) + Math.sin(v * 7 + now * 2 + n) * 2), lerp(top + 22, 300, v)]); } path(P); ink(n % 3 ? '150,196,246' : '232,244,255', 0.55, 1); } }
      for (let n = 0; n < 34; n++) { const q = cl(w * 1.5 - n * 0.026) * 0.92, y = lerp(306, 154, q), h = lerp(W1, W0, q) * 0.6; if (q > 0.01) folk(200 + (RND[n + 60] - 0.5) * 2 * h, y, lerp(5, 2, q)); }
    },
    two({ s, now }) {
      // 河东边两座城，两个大王的光一个接一个灭了
      day(0.22); T.far(140, 0.6); J.ground(144, '#2c3a38'); knoll(420, 78, 200, 186, { terr: 3, c: '#28443c' }); J.river(now, 240, 264, { reeds: 1 }); [[108, 196, 0.72, 1], [292, 186, 0.8, 3.4]].forEach(([x, y, k, t0], n) => { const d = ramp(s, t0, t0 + 1.4); tell(x, y, k, now, { lit: 1 - d, windows: ['240,110,84'], open: d }); haze(x, y - 50 * k, 120 * k, 70 * k, 0.8 * (1 - d), FOE); chief(x, y + 10, n ? 11 : 9, now, 1 - d); const c = ramp(s, t0 - 1.2, t0 + 0.2); for (let m = 0; m < 14; m++) { const X = x + (n ? 1 : -1) * 150 * (1 - c) - 52 + m * 8, Y = y + 20 + (m % 3) * 5; if (m % 3 === 0) spear(X + 4, Y + 5, 24, c, 0, PALE); folk(X, Y, 3.6, c); } }); T.earth(266, '#23293a', PALE, 0.4);
    },
    bread({ s, now }) {
      // 一叠刚出炉、冒着热气的饼；热气散了，饼干了、裂了、长了霉斑、掉渣
      const d = ramp(s, 2.6, 6.4); day(0.18); T.earth(120, '#2e2834', PALE, 0.5); haze(200, 200, 210, 120, 1.1 - 0.5 * d, '255,190,110'); rug(160, 268, 64, 336); fade(1 - d, () => { for (let n = 0; n < 6; n++) { const P = []; for (let q = 0; q <= 1.001; q += 0.07) P.push([132 + n * 28 + Math.sin(q * 7 - now * 1.6 + n) * (3 + q * 9), 178 - q * 74]); for (let m = 0; m < P.length - 1; m++) seg(...P[m], ...P[m + 1], '244,240,232', 0.75 * (1 - m / P.length), 2); } }); [[142, 238, 1.5], [258, 240, 1.5], [200, 250, 1.6], [168, 212, 1.4], [234, 212, 1.4], [200, 190, 1.3]].forEach(([x, y, k], n) => flat(x, y, k, cl(d * 1.4 - n * 0.06), n)); for (const [x, y] of [[20, 214], [34, 246], [6, 266]]) gib(x, y, 7); for (const [x, y] of [[372, 210], [384, 240], [364, 262]]) elder(x, y, 6.4);
    },
    skins({ s, now }) {
      // 左边是装满新酒的袋子，一路往右走，袋子瘪了、裂了，酒漏了
      const t = ramp(s, 0.4, 6.4); day(0.18); T.earth(130, '#2e2834', PALE, 0.5); knoll(-20, 84, 200, 166, { terr: 0, c: '#28364a' }); knoll(430, 92, 210, 166, { terr: 0, c: '#28364a' }); T.earth(166, '#2e2834', PALE, 0.4); const P = curve([-30, 176], [90, 206], [210, 168], [430, 190]); prints(P, t, MUD, 1.2, 0.03); haze(lerp(100, 270, t), 220, 170, 80, 1, '255,206,130'); const N = 3; for (let n = 0; n < N; n++) { const x = [70, 178, 288][n], v = n === 0 ? 1 : ramp(s, n * 1.9 - 0.6, n * 1.9 + 0.8); if (v > 0.01) fade(v, () => wineskin(x, 252 - (1 - v) * 10, 1.25, { old: n === 0 ? 0 : cl(ramp(s, n * 1.9, n * 1.9 + 1.4)), full: [1, 0.62, 0.3][n], leak: n === 2 ? ramp(s, 4.8, 6.6) : 0, now })); } sandal(376, 224, 0.62, 0.1); sandal(384, 204, 0.62, -0.1); for (const [x, y] of [[36, 268], [140, 272], [262, 274]]) gib(x, y, 6);
    },
    noask({ s, now }) {
      // 一群人围着那几块干饼看；背后的会幕亮着，通往那里的路上一个脚印也没有
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.8, 6); sky(0.9); above(300, 0.35 + 0.75 * k, now); T.far(146, 0.6); T.earth(150, '#2a2838', PALE, 0.4); camp(now, [[-60, 176, 0.62], [40, 172, 0.55], [450, 178, 0.6]], { lit: 0.5 }); shrine(300, 172, 3.1, now); { const P = curve([296, 184], [286, 206], [240, 214], [196, 236]); J.road(P, 12, 24, 0.8); } haze(296, 180, 60, 40, k); quad([[74, 256], [88, 232], [166, 232], [180, 256]], '#40364a', CLOTH, 1, 1.2); flat(110, 244, 0.72, 1, 1); flat(144, 246, 0.72, 1, 3); for (let n = 0; n < 15; n++) { const a = (n / 15) * TAU + 0.2, r = lerp(1.9, 1, t); elder(127 + Math.cos(a) * 78 * r, 244 + Math.sin(a) * 29 * r, 5.2); } for (const [x, y] of [[20, 232], [12, 250], [30, 268]]) gib(x, y, 5.6); joshua(212, 262, 8.4, now);
    },
    oath({ s, now }) {
      // 两边的人走到一起；上面的金光作证，一粒粒金光落在他们中间
      const t = ramp(s, 0.2, 3.6), k = ramp(s, 2.6, 6); sky(0.8); ridge(150, 56, { seed: 1.2 }); T.earth(152, '#2a2c3a', PALE, 0.45); camp(now, [[-80, 178, 0.62], [36, 174, 0.55], [366, 176, 0.55], [474, 180, 0.62]], { lit: 0.6 }); above(200, k, now); haze(200, 220, 150, 60, 1.1 * k); for (let n = 0; n < 9; n++) gib(lerp(30, 158, t) - (n % 3) * 15, 218 + Math.floor(n / 3) * 14 + (n % 2) * 4, 5.4); for (let n = 0; n < 12; n++) elder(lerp(372, 244, t) + (n % 4) * 15, 214 + Math.floor(n / 4) * 15 + (n % 2) * 4, 5.4); joshua(lerp(340, 214, t), 232, 9, now); one(lerp(56, 184, t), 234, GIBEON, 7, 1, now); for (let n = 0; n < 40; n++) folk(260 + RND[n] * 240, 256 + RND[n + 40] * 26, 3.4, 0.9); if (k > 0.02) for (let n = 0; n < 16; n++) { const q = (now * 0.22 + RND[n + 90]) % 1; ell(199 + (RND[n + 110] - 0.5) * 34, lerp(150, 234, q), 2, 2); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * q)})`); }
    },
    near({ s, now }) {
      // 太阳落下三次；挡在中间的雾散开，那座城就在营地隔壁的山上
      const t = ramp(s, 0, 5), k = ramp(s, 4.4, 6.6), q = Math.min(2.86, t * 2.86); days(q, now, 26); land(150, 0.7); knoll(116, 122, 190, 208, { terr: 5 }); J.ground(206, '#26343a'); gibeon(112, 176, 0.72, now, { lit: k, open: k }); for (let n = 0; n < 9; n++) gib(76 + n * 9, 190 + (n % 2) * 6, 3.8, k); haze(112, 140, 130, 70, 0.9 * k, GIBEON); if (k < 0.99) for (let n = 0; n < 16; n++) haze(-10 + (n % 8) * 36 + Math.sin(now * 0.4 + n) * 8 - k * (n % 2 ? 60 : -30), 118 + Math.floor(n / 8) * 44, 84, 40, 2 * (1 - k), n % 2 ? '58,70,100' : '40,50,78'); camp(now, [[300, 224, 0.62], [372, 218, 0.58], [346, 256, 0.84], [452, 246, 0.8]], { lit: 0.8 }); prints((u) => [lerp(272, 176, u), lerp(242, 206, u)], k, LAMP, 1.2, 0.12); for (let n = 0; n < 14; n++) folk(256 + RND[n] * 90, 252 + RND[n + 30] * 26, 4); joshua(262, 238, 8, now);
    },
    four({ s, now }) {
      // 队伍顺着路走过去，四座城一座座从山后亮出来
      const t = ramp(s, 0, 6.6); day(0.4); land(134, 0.7); knoll(60, 92, 170, 176, { terr: 5 }); knoll(230, 104, 130, 170, { terr: 4, c: '#273c50' }); knoll(420, 88, 180, 176, { terr: 5 }); J.ground(174, '#27353a'); [[322, 158, 0.42], [230, 140, 0.4], [70, 136, 0.46], [120, 214, 0.74]].forEach(([x, y, k], n) => { const v = ramp(s, 0.6 + n * 1.5, 1.8 + n * 1.5); fade(0.18 + 0.82 * v, () => gibeon(x, y, k, now, { lit: v, open: n === 3 ? v : 0 })); haze(x, y - 36 * k, 90 * k, 50 * k, v, GIBEON); }); const P = curve([470, 244], [360, 224], [300, 268], [196, 244]); J.road(P, 24, 28, 0.8); for (let n = 0; n < 40; n++) { const [x, y] = P(cl(t * 1.0 - n * 0.02, 0.001, 1)); if (t * 1 - n * 0.02 > 0) { if (n % 5 === 0) spear(x + 5, y + 6, 27, 1, -0.08, PALE); folk(x, y - 8 + (n % 4) * 5, 3.8); } } const [x, y] = P(cl(t)); joshua(x - 14, y, 8.4, now); for (const [a, b, k] of [[16, 250, 0.9], [368, 190, 0.7]]) olive(a, b, k, now);
    },
    line({ s, now, p }) {
      // 军队到了城门前；首领挡在中间，众人埋怨。之后一道金光横在城和矛之间，矛放下了
      const k = p.hold, t = k > 0.02 ? 1 : ramp(s, 0, 2.6); day(0.34); land(140, 0.6); J.ground(168, '#29353a'); gibeon(62, 210, 0.92, now, { lit: 0.7, open: 0 }); for (let n = 0; n < 8; n++) gib(-22 + n * 24, 143 - (n % 2) * 3, 3.6); above(166, k, now); if (k > 0.02) { haze(170, 226, 40, 84, 1.3 * k); for (let n = 0; n < 26; n++) { const q = (n + 0.5) / 26; ell(166 + Math.sin(q * 9) * 3, lerp(174, 290, q), 2.4 * k, 2 * k); fill('rgba(255,232,170,0.95)'); } }
      for (let n = 0; n < 6; n++) elder(200 + (n % 2) * 9, 190 + n * 17, 6.6); joshua(222, 232, 9, now); for (let n = 0; n < 44; n++) { const x = lerp(420, 258, t) + RND[n] * 190, y = 188 + RND[n + 50] * 92; if (n % 3 === 0) { const r = lerp(-0.42, -1.5, k); spear(x + 8, y + 9, 34, 1, r, PALE); } folk(x, y, 4); if (n % 7 === 0) say(x, y, Math.PI, now + n, '255,170,140', ramp(s, 2.4, 3.8) * (1 - k), 34, 9); }
    },
    work({ s, now }) {
      // 左边劈柴，柴越堆越高；右边从井里打水，水罐一个个排好
      const t = ramp(s, 0.2, 7.2); day(0.42); T.far(146, 0.6); J.ground(152, '#2a383a'); camp(now, [[-90, 180, 0.62], [200, 170, 0.5], [496, 180, 0.62]], { lit: 0.5 }); olive(14, 196, 1, now); ell(66, 244, 26, 9); fill('#5a4230'); box(40, 244, 52, 16, '#4a3628', WOOD, 1, 1.1); ell(66, 244, 26, 8); fill('#b98a58'); ink('255,226,180', 1, 1.2); for (const r of [0.66, 0.34]) { ell(66, 244, 26 * r, 8 * r); ink('140,96,56', 0.8, 0.9); } const c = Math.sin(now * 2.4), up = s < 7.4 ? 0.5 + 0.5 * c : 0; billet(66, 236, 0.7, 0.2); axe(24, 250, 0.96, lerp(1.0, -0.2, up)); woodpile(146, 258, 1, 3 + Math.floor(t * 12)); for (const [x, y] of [[14, 228], [100, 226]]) gib(x, y, 6.4);
      well(274, 226, 0.82); const b = (s * 0.42) % 1, by = lerp(222, 188, Math.sin(Math.PI * b)); seg(274, by, 306, 192, CLOTH, 1, 1.4); jar(274, by + 12, 22); gib(312, 190, 6.4); gib(244, 254, 6); for (let n = 0; n < 5; n++) { const v = ramp(t, n * 0.18, n * 0.18 + 0.14); if (v > 0.01) fade(v, () => jar(326 + (n % 3) * 26 - Math.floor(n / 3) * 12, 246 + Math.floor(n / 3) * 24 - (1 - v) * 10, 30)); }
    },
    why({ s, now }) {
      // 地上摆着那只旧鞋和破酒袋，隔在约书亚和基遍人中间；后面就是那座近在眼前的城
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.6, 5.4); day(0.3); land(146, 0.7); knoll(150, 122, 230, 190, { terr: 4 }); gibeon(130, 172, 0.7, now, { lit: 0.3 + 0.7 * k, open: k }); haze(130, 132, 110, 60, k, GIBEON); J.ground(190, '#29333a'); wineskin(176, 262, 0.8, { full: 0.3 }); sandal(228, 254, 0.86, 0.1); prints((q) => [lerp(212, 140, q), lerp(238, 184, q)], k, GOLD, 1.3, 0.12); joshua(lerp(360, 294, t), 238, 9.4, now); say(lerp(360, 294, t), 238, Math.PI, now, GOLD, k, 44, 14); for (const [x, y] of [[104, 226], [92, 244], [116, 256], [70, 232], [78, 258]]) gib(x + 10 * (1 - t), y, lerp(6.4, 5, k)); for (const [x, y] of [[330, 224], [342, 246], [364, 232], [372, 256]]) elder(x, y);
    },
    ages({ s, now }) {
      // 日子一天天过去：太阳月亮轮着走，扛柴提水的光一个接一个往会幕去，走在前头的灭了，后头的接上
      const q = 2.75 * ramp(s, 0, 7.6); days(q, now, 34); T.far(150, 0.6); T.earth(158, '#2c2c36', PALE, 0.4); shrine(318, 190, 3.8, now); const P = curve([-70, 268], [70, 272], [170, 256], [262, 206]); J.road(P, 32, 16, 0.8); for (let n = 0; n < 9; n++) { const u = lerp(-0.02, 0.32, ramp(s, 0, 7.6)) + n * 0.105; if (u < 0.01 || u > 1) continue; const [x, y] = P(u), k = lerp(1.2, 0.72, u), d = ramp(u, 0.82, 0.98); gib(x, y - 4 * k, 6 * k, 1 - d); out(x, y - 4 * k, 6 * k, GIBEON, d); fade(1 - d * 0.6, () => { if (n % 2) jar(x + 17 * k, y + 8 * k, 26 * k); else for (let m = 0; m < 3; m++) billet(x + 20 * k, y + 5 * k - m * 6 * k, 0.5 * k, -0.06, m); }); }
    },
    fear({ s, now }) {
      // 夜里，山那边一片火光越来越近；城里的灯一盏盏暗下去，几点光缩在墙根下
      const t = ramp(s, 0.2, 6); sky(0.8); land(146, 0.7); haze(420, 150, 260, 90, 1.2 * t, '255,150,80'); knoll(410, 96, 230, 200, { terr: 4 }); J.ground(196, '#22303a'); for (let n = 0; n < 90; n++) { const x = lerp(520, 224, t) + RND[n] * 330, h = 200 - 104 * 0.5 * (1 + Math.cos(Math.PI * cl((x - 410) / 230, -1, 1))), y = Math.max(h, 0) + 6 + RND[n + 100] * 70; ell(x, y, 2.4, 2.6); fill(n % 3 ? 'rgba(255,190,110,0.95)' : `rgba(${LAMP},0.95)`); if (n % 3 === 0) { haze(x, y, 20, 16, 0.7, '255,170,90'); spear(x + 4, y + 7, 22, 1, -0.1, PALE); } } gibeon(104, 220, 1.02, now, { lit: 1 - 0.85 * t }); for (let n = 0; n < 9; n++) { const j = Math.sin(now * 17 + n * 2) * 1.3 * t, a = (n / 9) * TAU; gib(lerp(110 + (n - 4) * 26, 62 + Math.cos(a) * 15, t) + j, lerp(250, 246 + Math.sin(a) * 9, t), lerp(6, 4, t)); }
    },
    saved({ s, now }) {
      // 左右两边：左边以色列人的白光散成一片，矛都指着右边；右边基遍人挤在自己城门前。约书亚从左边走到中间站住，矛一支支放平在地上
      const t = ramp(s, 0.3, 3.2), k = ramp(s, 2.8, 6.4); day(0.34); T.far(140, 0.6); J.ground(148, '#28343c'); camp(now, [[-110, 170, 0.7], [-10, 164, 0.62], [74, 168, 0.6]], { lit: 0.6 }); gibeon(338, 206, 0.98, now, { lit: 1, open: 1 }); haze(330, 236, 84, 34, 0.5 + 0.7 * k, GIBEON);
      for (let n = 0; n < 34; n++) { const r = n % 4, x = 142 - Math.floor(n / 4) * 31 - r * 9 + (RND[n] - 0.5) * 17, y = 196 + r * 22 + (RND[n + 50] - 0.5) * 12, v = ramp(k, RND[n + 90] * 0.55, RND[n + 90] * 0.55 + 0.4); if (n % 2 === 0) spear(x + 3, y + 3 + v * 7, 40, 1, lerp(1.02, 1.55 + (RND[n + 130] - 0.5) * 0.16, v), PALE); folk(x, y, 4.4); }
      for (let n = 0; n < 13; n++) { const j = (1 - k) * Math.sin(now * 17 + n * 2) * 1.1; gib(lerp(312, 300, k) + (n % 5) * lerp(11, 16, k) + (n > 4 ? 5 : 0) + j, 226 + Math.floor(n / 5) * 14 + (RND[n + 20] - 0.5) * 6, lerp(4, 5.4, k)); }
      joshua(lerp(20, 226, t), lerp(262, 236, t), 10, now);
    },
    altar({ s, now }) {
      // 坛上点着火；一捆捆柴、一罐罐水送到坛边，天亮到天黑
      const t = ramp(s, 0.2, 7), k = ramp(s, 4.6, 7.6); day(0.5 * (1 - k) + 0.1); if (k > 0.02) moon(68, 34, k, 0); T.far(146, 0.6); T.earth(152, '#2c2d38', PALE, 0.4); shrine(330, 176, 3, now); J.stoneAltar(196, 250, 1.5, now, { fire: 1, smoke: 0.8 }); above(196, 0.6, now); woodpile(82, 262, 0.92, 2 + Math.floor(t * 13)); for (let n = 0; n < 5; n++) { const v = ramp(t, n * 0.17, n * 0.17 + 0.16); if (v > 0.01) fade(v, () => jar(288 + (n % 3) * 27 + Math.floor(n / 3) * 13, 250 + Math.floor(n / 3) * 22, 32)); } for (let n = 0; n < 6; n++) { const u = (s * 0.16 + n / 6) % 1, e = n % 2 ? 1 : -1; gib(196 + e * lerp(230, 128, u), 268 - u * 34, 5.8, Math.sin(Math.PI * u) ** 0.5); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
