// 《出埃及记》第 12 章，「讲成故事」的写法：逾越节那一夜，跟着一户人家和他们头生的儿子，从墙角的小羊看到走出埃及的路。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、exodus-stage.js；上帝只用上面来的光。门上的记号画成颜色，长子之死只画灭掉的灯。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EXODUS_FOLK, HUTS, PALACE, exodusStage } from './exodus-stage.js';

const MORE = {
  ...EXODUS_FOLK,
  father: { ...FOLK.man, top: '#7f8f5a', cloth: '#7f8f5a', shade: '#626f42', sash: '#d9b060' }, mother: FOLK.woman2, first: { ...FOLK.child, top: '#6f93b8', cloth: '#6f93b8', shade: '#50708f', sash: '#e0b060' },
  sister: { ...FOLK.child, top: '#c9788a', cloth: '#c9788a', shade: '#a45b6d', sash: '#f0d9a0', bun: 1 }, oldman: FOLK.elder, oldwoman: { ...FOLK.naomi },
  egyptman: { ...FOLK.pharaoh, wrap: undefined, edge: '#d8c39a', top: '#d9c8a2', cloth: '#ead9b4', shade: '#c8b48a', sash: '#a8683f', skin: '#a26a44', gown: 0 },
  guest: { ...FOLK.man, skin: '#9a623f', top: '#7a5a9a', cloth: '#7a5a9a', shade: '#5d437a', sash: '#e0b060', turban: '#e6d8b4' },
};

const START = {
  tell: { cx: 200, cy: 130, z: 0.9, beam: 0.6 },
  lead: { cx: 200, cy: 150, z: 1, x: 250, near: 0 },
  room: { cx: 130, cy: 160, z: 1.3, lamb: 1, night: 0, bx: 100, grass: 1 },
  idols: { cx: 200, cy: 140, z: 1 },
  doors: { cx: 60, cy: 150, z: 1.3 },
  marks: { cx: 200, cy: 140, z: 1, mark: 0 },
  after: { cx: 200, cy: 160, z: 1.15, find: 0 },
  elders: { cx: 200, cy: 150, z: 1, bow: 0 },
  door: { cx: 200, cy: 160, z: 1.3, m: 0, look: 0 },
  door2: { cx: 214, cy: 156, z: 1.5, m: 1, look: 1 },
  every: { cx: 200, cy: 150, z: 1.4 },
  meal: { cx: 200, cy: 160, z: 1.2, eat: 1, hush: 0, low: 0 },
  lane: { cx: 200, cy: 130, z: 0.9 },
  city0: { cx: 200, cy: 134, z: 0.95, cry: 0, out: 0 }, city: { cx: 200, cy: 130, z: 1, cry: 0, out: 1 },
  lamp: { cx: 220, cy: 160, z: 1.2, out: 0 },
  cell: { cx: 200, cy: 160, z: 1.2, out: 0 },
  run: { cx: 40, cy: 150, z: 1, x: -230 },
  court: { cx: 200, cy: 140, z: 1, up: 1, hand: 0 },
  knock: { cx: 200, cy: 150, z: 1 },
  dough: { cx: 200, cy: 160, z: 1.4, wrap: 0 },
  load: { cx: 200, cy: 160, z: 1.3 },
  leave: { cx: 200, cy: 150, z: 1.3, out: 0 },
  road: { cx: 200, cy: 130, z: 0.8, mixed: 0, sun: 0 },
  rest: { cx: 200, cy: 170, z: 1.3, bite: 0 },
  back: { cx: 200, cy: 140, z: 1.1 },
  watch: { cx: 200, cy: 140, z: 1 },
  table: { cx: 200, cy: 160, z: 1.1, come: 0 },
};
export const BEATS = chain(START, [
  ['这一回，先从日子讲起', 'tell', 7, { cx: 200, cy: 140, z: 1.15, beam: 1 }],
  ['有一户人家牵回来一只小羊', 'lead', 8, { cx: 150, cy: 158, z: 1.3, x: 118 }],
  ['又扳开它的嘴看', 'lead', 6, { cx: 158, cy: 196, z: 2.2, near: 1 }],
  ['小羊在墙角住了四天', 'room', 7, { cx: 84, cy: 182, z: 1.85 }],
  ['他会数日子', 'room', 6, { cx: 92, cy: 188, z: 2.1, night: 1, bx: 112, grass: 0 }],
  ['墙角空了，绳子还挂在木桩上', 'room', 7, { cx: 76, cy: 164, z: 1.75, lamb: 0, night: 0.35, bx: 122, grass: 1 }],
  ['先是门', 'door', 8, { cx: 192, cy: 160, z: 1.35, m: 0.3 }],
  ['像一家人，马上就要出门', 'meal', 6, { cx: 206, cy: 162, z: 1.12, eat: 0 }],
  ['这是耶和华的逾越节', 'tell', 6, { cx: 160, cy: 150, z: 1.7, beam: 1 }],
  ['那一夜我要走遍埃及地', 'idols', 8, { cx: 200, cy: 146, z: 1.15 }],
  ['那些一模一样的门', 'doors', 6, { cx: 240, cy: 150, z: 1.25 }],
  ['它们会不一样', 'marks', 9, { cx: 200, cy: 146, z: 1.15, mark: 1 }],
  ['耶和华已经讲到以后的年月了', 'tell', 6, { cx: 214, cy: 124, z: 1.05, beam: 1 }],
  ['母亲端着灯照每一个角落', 'after', 8, { cx: 200, cy: 170, z: 1.35 }],
  ['这条规矩很严', 'after', 6, { cx: 254, cy: 206, z: 2.5, find: 1 }],
  ['他们一步也还没有走出去', 'lane', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['摩西早就告诉了各家的长老', 'elders', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['再拿一把牛膝草', 'elders', 6, { cx: 134, cy: 164, z: 2.1 }],
  ['父亲在门口抹左边，抹右边', 'door', 9, { cx: 200, cy: 166, z: 1.55, m: 0.66 }],
  ['最后是门楣', 'door', 9, { cx: 214, cy: 146, z: 1.9, m: 1 }],
  ['家家门口都站着这样一个人', 'every', 7, { cx: 200, cy: 140, z: 0.98 }],
  ['谁也不可走出自己的家门', 'elders', 6, { cx: 150, cy: 154, z: 1.6 }],
  ['他还说到以后', 'elders', 6, { cx: 290, cy: 160, z: 1.7 }],
  ['听的人都低下了头', 'elders', 7, { cx: 220, cy: 166, z: 1.2, bow: 1 }],
  ['大儿子看着门上的颜色', 'door2', 7, { cx: 226, cy: 164, z: 2, m: 1, look: 1 }],
  ['屋里点着一盏灯', 'meal', 7, { cx: 214, cy: 166, z: 1.3, eat: 0.4 }],
  ['饼很平，菜很苦', 'meal', 6, { cx: 226, cy: 186, z: 2.5, eat: 1 }],
  ['她的手放在他肩上', 'meal', 7, { cx: 162, cy: 168, z: 2.4, eat: 0, hush: 1 }],
  ['狗趴在巷子里，没有叫', 'lane', 7, { cx: 206, cy: 182, z: 1.6 }],
  ['到了半夜，耶和华击杀了', 'city0', 7, { cx: 200, cy: 140, z: 1.15, out: 1 }],
  ['王宫里的一盏灯灭了', 'lamp', 6, { cx: 226, cy: 166, z: 1.5, out: 1 }],
  ['牢房里的一盏灯也灭了', 'cell', 7, { cx: 204, cy: 160, z: 1.4, out: 1 }],
  ['有人喊了一声', 'city', 6, { cx: 250, cy: 150, z: 1.6, cry: 0.12 }],
  ['后来分不清是几个人', 'city', 8, { cx: 200, cy: 140, z: 0.78, cry: 1 }],
  ['灯芯烧得很短了', 'meal', 6, { cx: 220, cy: 180, z: 2.7, eat: 0, hush: 1, low: 1 }],
  ['大儿子听见自己的心在跳', 'meal', 7, { cx: 166, cy: 172, z: 2.7 }],
  ['王宫的人跑来找摩西和亚伦', 'run', 7, { cx: 110, cy: 158, z: 1.25, x: 86 }],
  ['起来，从我的百姓中间出去', 'court', 7, { cx: 220, cy: 146, z: 1.25, hand: 1 }],
  ['从前他总要扣下一样', 'court', 6, { cx: 126, cy: 160, z: 1.9 }],
  ['他又加了一句', 'court', 6, { cx: 292, cy: 136, z: 2.1, hand: 0 }],
  ['那个位置是空的', 'court', 7, { cx: 296, cy: 158, z: 1.6, up: 0 }],
  ['巷子里响起了敲门声', 'knock', 7, { cx: 200, cy: 154, z: 1.2 }],
  ['她把面盆包进衣服', 'dough', 7, { cx: 204, cy: 172, z: 1.75, wrap: 1 }],
  ['也都装上了驴背', 'load', 7, { cx: 204, cy: 178, z: 1.7 }],
  ['走过那道门槛的时候', 'leave', 8, { cx: 216, cy: 160, z: 1.85, out: 1 }],
  ['大儿子才看见有多少人', 'road', 8, { cx: 200, cy: 146, z: 1.0 }],
  ['他们从兰塞动身', 'road', 7, { cx: 200, cy: 150, z: 0.68 }],
  ['人群里也有别的面孔', 'road', 7, { cx: 200, cy: 172, z: 1.55, mixed: 1 }],
  ['半路上歇脚', 'rest', 8, { cx: 204, cy: 188, z: 1.8 }],
  ['大儿子咬了一口', 'rest', 6, { cx: 262, cy: 194, z: 2.5, bite: 1 }],
  ['他爷爷的爷爷', 'back', 7, { cx: 206, cy: 138, z: 1.2 }],
  ['这是耶和华守望的一夜', 'watch', 8, { cx: 200, cy: 158, z: 1.35 }],
  ['谁可以坐到桌边来', 'table', 6, { cx: 200, cy: 168, z: 1.3 }],
  ['可是有人从外族来', 'table', 7, { cx: 320, cy: 158, z: 1.6 }],
  ['都是同一条规矩', 'table', 7, { cx: 226, cy: 168, z: 1.3, come: 1 }],
  ['按着他们的队伍从埃及地领了出来', 'road', 7, { cx: 200, cy: 146, z: 0.75, sun: 1 }],
  ['大儿子走在父亲和母亲中间', 'road', 6, { cx: 206, cy: 184, z: 1.9, sun: 1 }],
  ['母亲握着他的手', 'road', 7, { cx: 196, cy: 204, z: 3, sun: 1 }],
]);

const mod = (x, m) => ((x % m) + m) % m;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = exodusStage(S, K), E = X.E, { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, above, palm, jar, sheep, donkey } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const moses = (x, y, o = {}) => { const { k = 1, face = 1 } = o, st = o.step != null ? Math.sin(o.step) * 5 : 0; person('mosesold', x, y, { h2: [19, -50], ...o }); limb([[x + face * 19 * k, y - 92 * k], [x + face * (20 + st) * k, y]], '#8a5a34', 3 * k); oval(x + face * 19 * k, y - 50 * k, 4 * k, 4 * k, FOLK.moses.skin); };
  const breathe = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.6;
  /** 无酵饼：扁扁的一张 */
  const flatbread = (x, y, k = 1) => { oval(x, y, 11 * k, 3 * k, '#c99a5c'); oval(x - 0.6 * k, y - 0.8 * k, 9.6 * k, 2.2 * k, '#ecd09a'); for (const u of [-4, 1, 5]) oval(x + u * k, y - 0.8 * k, 1.1 * k, 0.6 * k, '#a8743c'); };
  const herbs = (x, y, k = 1) => put(x, y, k, () => { for (let n = 0; n < 7; n++) limb([[0, 0], [(n - 3) * 3.4, -9 - (n % 3) * 3]], n % 2 ? '#5f8a4a' : '#7aa35c', 2.2); poly([[-13, -3], [13, -3], [8, 5], [-8, 5]], '#b8683c'); });
  /** 趴着的黄狗，头朝右；up 抬头 */
  const dog = (x, y, k, now, up) => put(x, y, k, () => { const c = '#b98a52', d = '#94693a', b = Math.sin(now * 1.6) * 0.7; limb([[-26, -6], [-38, -3], [-44, -7]], d, 4); oval(-8, -11 - b * 0.4, 23, 11 + b * 0.5, c); oval(-20, -8, 11, 8, d); limb([[8, -3], [28, -2]], d, 5); limb([[6, -3], [24, -1.6]], c, 5); const hx = lerp(26, 22, up), hy = lerp(-9, -27, up); limb([[8, -14], [hx - 3, hy + 2]], c, 11); oval(hx, hy, 8.4, 7, c); limb([[hx + 5, hy + 2], [hx + 13, hy + 4]], c, 6.4); oval(hx + 15.4, hy + 2.6, 2, 1.8, '#3a2620'); poly([[hx - 6, hy - 5], [hx - 9, hy + 6 - up * 14], [hx + 1, hy - 5]], d); });
  /** 土屋里面：墙角有木桩，右边是门。sky 窗外的颜色；lit 灯光把墙照亮多少 */
  const inside = (win, { peg = 1, shut = 1, c = '#94694a', dark = 0 } = {}) => {
    box(-1500, -500, 3400, 736, X.mix(c, '#2a2038', dark)); for (let n = 0; n < 60; n++) box(-620 + (n % 15) * 116 + (Math.floor(n / 15) % 2) * 56, 34 + Math.floor(n / 15) * 48, 74, 3, 'rgba(56,32,28,.22)', 1); for (let n = -9; n < 16; n++) box(n * 92, 4, 14, 14, X.mix('#5f402c', '#1c1630', dark), 2); box(-1500, -2, 3400, 8, X.mix('#6d4a34', '#201a34', dark));
    box(206, 52, 40, 44, win, 2); if (dark > 0.4) for (let n = 0; n < 5; n++) oval(211 + RN[n] * 30, 57 + RN[n + 5] * 32, 1.1, 1.1, '#f0ecff'); box(200, 95, 52, 6, X.mix('#5f402c', '#1c1630', dark), 1);
    flat(230, X.mix('#6b4a36', '#1f1930', dark)); box(-1600, 230, 3600, 3, 'rgba(40,22,24,.4)'); const wood = X.mix('#5f402c', '#1c1630', dark); box(392, 122, 60, 110, wood); box(386, 114, 72, 11, wood, 1); box(400, 128, 44, 102, shut > 0.5 ? X.mix('#8a6040', '#2c2440', dark) : '#e8b878'); if (shut > 0.5) { for (let n = 1; n < 4; n++) limb([[400 + n * 11, 130], [400 + n * 11, 229]], wood, 1.6); limb([[398, 180], [446, 180]], wood, 5); }
    if (peg) { limb([[14, 150], [28, 146]], wood, 6); } jar(-40, 234, 1); jar(-14, 235, 0.8, '#a85a34');
  };
  /** 大路上的人群：小人影一层一层 */
  const crowd = (now, x0, x1, y, n, k, seed) => { for (let q = 0; q < n; q++) { const x = x0 + mod(RN[(q * 3 + seed) % 400] * (x1 - x0) + now * 13 * k, x1 - x0); if (q % 9 === 4) { if (q % 2) sheep(x, y + (q / n) * 10, 0.62 * k, now); else donkey(x, y + (q / n) * 10, 0.66 * k, now, { load: 1, go: 1 }); } else X.mite(x, y + (q / n) * 10, k * (0.9 + RN[q + seed] * 0.25), ['#c2ab84', '#7f8f5a', '#5a8a94', '#a86a7a', '#e0b060', '#8d8296', '#d8c9a8'][q % 7], now * 0.8 + q, q % 3 === 0 ? 1 : 0, 1); } };
  /** 衣服包着的揉面盆，扛在肩上 */
  const bundle = (x, y) => put(x, y, 1, () => { oval(0, 0, 15, 11, '#a99a86'); poly([[-13, -4], [0, -16], [10, -10], [14, 2]], '#c2b39c'); limb([[-12, -3], [2, -14]], '#8a7b68', 1.6); }, -0.2);
  /** 一家人往右走；x 是大儿子站的地方 */
  const family = (x, y, now) => {
    const q = now * 4.6; donkey(x - 142, y - 2, 1.05, now, { load: 1, go: 1 }); person('father', x + 58, y, { step: q, nod: 0.05, h1: [21, -56] }); limb([[x + 79, y - 96], [x + 80 + Math.sin(q) * 5, y]], '#8a5a34', 3);
    person('sister', x - 76, y + 2, { k: 0.52, step: q * 1.4, h1: [14, -66] });
    person('mother', x - 35, y, { step: q + 1, h2: [-9, -96], h1: [22, -45] }); bundle(x - 47, y - 96);
    person('first', x, y + 1, { k: 0.66, step: q * 1.3, h2: [-20, -67], nod: -0.1 });
  };

  const SETS = {
    /** 光里的摩西和亚伦 */
    tell({ now, p }) { const v = cam(p, now); X.slavehuts(v, now, { time: 'dawn', shut: 1 }); lens(v, 1, () => { above(178, 240, p.beam, now); person('aaron', 210, 246, { face: -1, nod: 0.24, breath: breathe(now) }); moses(158, 248, { nod: -0.14, breath: breathe(now, 1), h1: [15, -56] }); }); },
    /** 牵着小羊回家 */
    lead({ now, p }) {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'day' });
      lens(v, 1, () => {
        const st = gait('f', p.x), n = p.near, lx = p.x + lerp(44, 62, n); person('mother', 50, 240, { nod: 0.1, breath: breathe(now) }); person('sister', 76, 243, { k: 0.52, h1: [20, -58] });
        if (n <= 0.5) sheep(lx, 246, 1.05, now, '#f6efe0', -1); person('father', p.x, 246, { face: st !== null ? -1 : 1, step: st, lean: 0.62 * n, nod: 0.3 * n, sit: 0.5 * n, seat: 26, h1: n > 0.3 ? [lerp(18, 38, n), lerp(-44, -32, n)] : [-14, -42], h2: n > 0.3 ? [33, -13] : null }); if (n > 0.5) sheep(lx, 246, 1.05, now, '#f6efe0', -1); if (n < 0.5) limb([[p.x + 12, 206], [lx - 15, 230]], '#c9a46a', 2);
        const bx = p.x + lerp(82, 100, n); person('first', bx, 246, { k: 0.66, face: -1, step: gait('b', bx), nod: 0.2 * n, h1: n > 0.5 ? [26, -44] : null });
      });
    },
    /** 屋角：小羊和大儿子 */
    room({ now, p }) {
      const v = cam(p, now), dk = p.night; wash(['#3a2a30', '#5a4038']);
      lens(v, 1, () => {
        inside(X.mix('#a8d0dc', '#1f2858', dk), { dark: dk * 0.62 }); for (let n = 0; n < 26; n++) limb([[-6 + RN[n] * 84, 238 + RN[n + 30] * 10], [4 + RN[n] * 84, 235 + RN[n + 30] * 12]], n % 2 ? '#d6b45e' : '#b99244', 2);
        if (p.lamb > 0.02) fade(ramp(p.lamb, 0, 0.5), () => { limb([[24, 148], [30, 190], [42, 222]], '#c9a46a', 2); sheep(34, 242, 1.1, now, '#f6efe0', 1, 0.35 + 0.25 * Math.sin(now * 3)); }); else { limb([[24, 148], [22, 176], [26, 196], [19, 206 + Math.sin(now * 1.1) * 1.4]], '#c9a46a', 2.4); }
        const wake = dk > 0.6; const give = p.lamb > 0.5 && !wake;
        if (wake) { box(84, 238, 92, 7, '#7a5a6a', 3); person('first', p.bx, 240, { k: 0.66, face: -1, sit: 1, seat: 10, lean: 0.24, nod: 0.2, breath: breathe(now) }); poly([[84, 238], [92, 224], [116, 222], [124, 240]], '#a8866a'); } else person('first', p.bx, 244, { k: 0.66, face: -1, step: gait('r', p.bx), nod: give ? 0.24 : 0.34, lean: give ? 0.3 : 0.05, h1: give ? [36, -36] : [17, -56], h2: give ? [32, -34] : [13, -54] });
        if (p.grass > 0.5 && !wake) { const gx = p.bx - (give ? 25 : 11), gy = 244 - (give ? 24 : 38); for (let n = 0; n < 9; n++) limb([[gx + (n - 4) * 1.4, gy + 7], [gx + (n - 4) * 3.2, gy - 9 - (n % 3) * 3]], n % 2 ? '#7aa35c' : '#94b968', 2.2); }
      });
      if (dk > 0.3) lens(v, 1, () => glow(150, 160, 170, 0.22 * dk, '150,180,240'));
    },
    /** 埃及的神像，立在暗下去的殿里 */
    idols({ s, now, p }) {
      const v = cam(p, now), dk = ramp(s, 2.5, 7); wash(['#1b1a3a', '#33305a', '#4a3f62']);
      lens(v, 0.6, () => { for (let n = -8; n < 14; n++) E.column(n * 128 + 8, 236, 320, 34, '#8f6a6a', '#6f5058'); });
      lens(v, 1, () => { flat(228, '#4f3a4e'); for (const [n, x] of [[1, -210], [0, 40], [1, 200], [2, 360], [0, 610]]) { const c = '#a98a6a', d = '#7f6552'; box(x - 34, 206, 68, 26, d, 1); box(x - 34, 206, 68, 4, '#c9a46a'); box(x - 24, 150, 44, 56, c, 3); poly([[x - 24, 150], [x - 20, 98], [x + 16, 98], [x + 20, 150]], c); box(x + 6, 100, 12, 106, d); limb([[x - 16, 110], [x - 20, 142], [x - 4, 150]], d, 8); box(x - 18, 118, 32, 4, '#2f7f8a'); if (n === 0) { oval(x - 2, 82, 15, 17, c); poly([[x - 14, 78], [x - 27, 87], [x - 13, 90]], d); } else if (n === 1) { oval(x, 84, 13, 15, c); poly([[x - 8, 78], [x - 34, 90], [x - 8, 95]], c); poly([[x - 4, 74], [x, 50], [x + 5, 73]], d); poly([[x + 5, 76], [x + 11, 53], [x + 13, 80]], d); } else { oval(x, 84, 15, 17, c); limb([[x - 11, 72], [x - 19, 56], [x - 12, 46]], d, 4.4); limb([[x + 11, 72], [x + 19, 56], [x + 12, 46]], d, 4.4); oval(x, 54, 10, 10, '#c98a3c'); } }
        for (const x of [120, 280]) { limb([[x, 236], [x, 196]], '#6f4a34', 4); oil(x, 194, 1.2, now, 1 - ramp(s, x < 200 ? 2.6 : 4, x < 200 ? 3.4 : 4.8)); } }); X.dim(0.5 * dk, '8,8,30');
    },
    /** 巷子里一样的门，镜头横着走过去 */
    doors({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [260, 60, 14], hills: null }); lens(v, 0.6, () => { for (let n = -9; n < 15; n++) { const h = 150 + RN[n + 30] * 46; box(n * 96, 232 - h, 90, h, X.tone(n % 2 ? '#c9a273' : '#b98f62', 'dusk')); } }); lens(v, 1, () => { for (let n = -7; n < 9; n++) X.home(n * 186 + 14, 234, 0.98 + (mod(n, 3) - 1) * 0.04, { shut: 1, time: 'dusk' }); flat(233, X.tone('#c49a68', 'dusk')); for (let n = -16; n < 30; n++) oval(n * 48, 246 + RN[n + 20] * 34, 12, 2.4, 'rgba(100,64,44,.25)'); }); },
    /** 记号一扇门一扇门地出现 */
    marks({ now, p }) { const v = cam(p, now); X.slavehuts(v, now, { time: 'dusk', shut: 1, mark: p.mark, lit: 0.6 }); },
    /** 以后的人家：点灯找面渣 */
    after({ now, p }) {
      const v = cam(p, now); wash(['#3a2a30', '#5a4038']); const lx = 150 + Math.sin(now * 0.7) * 10 * (1 - p.find);
      lens(v, 1, () => { inside('#1f2858', { peg: 0, dark: 0.3, c: '#a07a58' }); box(-10, 172, 74, 8, '#5f402c', 1); jar(8, 172, 0.7); jar(36, 172, 0.6, '#d28a52'); person('woman', lx - 26, 238, { lean: 0.42, nod: 0.3, h1: [36, -48], h2: [32, -44] }); oil(lx + 12, 190, 1.2, now); glow(lx + 40, 226, 90, 0.4);
        const crawl = (w, x, y, f, k, ph) => person(w, x, y, { k, face: f, sit: 0.98, seat: 12, lean: 1.1, nod: -0.2, h1: [38 + Math.sin(now * 2 + ph) * 4, -3], h2: [32 - Math.sin(now * 2 + ph) * 4, -2] }); crawl('child', 218, 244, 1, 0.72, 0); crawl('sister', 306, 242, -1, 0.62, 2); for (const [x, y] of [[262, 243], [268, 245], [259, 246]]) oval(x, y, 2, 1.4, '#efd49a'); });
    },
    /** 夜里的巷子：门都关着，记号在门上，狗趴着 */
    lane({ now, p }) { const v = cam(p, now), c = mod(now, 7); X.slavehuts(v, now, { time: 'night', lit: 1, shut: 0.76, mark: 1 }); lens(v, 1, () => { oval(206, 247, 46, 4, 'rgba(16,14,40,.5)'); dog(206, 246, 1.05, now, ramp(c, 1, 2) - ramp(c, 4, 5)); }); },
    /** 摩西对长老说话 */
    elders({ now, p }) {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'day' });
      lens(v, 1, () => { const b = p.bow; [['slaveold', 356, 238], ['foreman2', 318, 240], ['foreman3', 278, 240], ['elder', 344, 250], ['foreman', 296, 252], ['man', 244, 250]].forEach(([w, x, y], n) => { if (b < 0.04) person(w, x, y, { face: -1, nod: 0.06 + 0.08 * Math.sin(now * 0.7 + n), breath: breathe(now, n) }); else person(w, x, y, { face: -1, lean: 0.62 * b, nod: 0.5 * b, h1: [lerp(8, 24, b), lerp(-41, -40, b)], h2: [lerp(4, 20, b), lerp(-41, -38, b)] }); });
        moses(118, 250, { face: 1, h1: [27, -70 + Math.sin(now * 1.6) * 3], breath: breathe(now) }); put(148, 178 + Math.sin(now * 1.6) * 3, 1, () => { if (b > 0.5) return; for (let n = 0; n < 9; n++) { const u = (n - 4) * 0.17; limb([[0, 4], [Math.sin(u) * 25, -Math.cos(u) * 25]], '#6a7a46', 1.8); for (let q = 1; q < 4; q++) oval(Math.sin(u) * (9 + q * 6) + (q % 2 ? 2 : -2), -Math.cos(u) * (9 + q * 6), 2.6, 1.8, n % 2 ? '#8aa35c' : '#6f8a4a'); } limb([[-3, 1], [3, 1]], '#c9a46a', 3); }, 0.3); });
    },
    /** 自己家门口：父亲抹记号，大儿子端盆。m 0–0.33 左、–0.66 右、–1 门楣 */
    door({ s, now, p, B }) {
      const v = cam(p, now), look = p.look > 0.5, top = B.at === '最后是门楣' && !look, m = top ? 0.67 + 0.33 * ramp(s, 3.4, 7) : p.m; // 门楣那一刻：孩子先踮脚试，父亲再抹
      X.slavehuts(v, now, { time: 'dusk', lit: 0.35 });
      lens(v, 1, () => {
        X.home(200, 236, 1.02, { time: 'dusk', lit: 0.55, mark: m, shut: 0 }); flat(238, X.tone('#9c6e4a', 'dusk'));
        const a = cl(m * 3), b = cl(m * 3 - 1), c = cl(m * 3 - 2), dab = Math.sin(now * 5) * 3 * (look ? 0 : 1); const fx = m < 0.36 ? 144 : m <= 0.67 && !top ? lerp(144, 200, ramp(m, 0.36, 0.42)) : lerp(148, 204, c), tx = m < 0.36 ? 171 : m <= 0.67 && !top ? 229 : lerp(170, 232, c), ty = m < 0.36 ? lerp(134, 206, a) : m <= 0.67 && !top ? lerp(134, 206, b) : 121, ln = m <= 0.67 && !top ? ramp(ty, 160, 210) * 0.6 : -0.04;
        if (look) { person('father', 176, 243, { nod: 0.1, h1: [26, -52] }); person('first', 226, 246, { k: 0.66, face: -1, nod: -0.42, lean: -0.1, h1: [22, -76], breath: breathe(now) }); } else {
          const tip = top && s < 3.2, wait = tip ? 1 : 0, hx = wait ? 14 : tx - fx - 7, hy = wait ? -52 : ty + dab - 244 + 9; person('father', fx, 244, { step: gait('d', fx), lean: ln, nod: ln ? 0.2 : -0.3, h1: [hx, hy] });
          put(wait ? fx + 21 : tx, wait ? 183 : ty + dab, 1, () => { limb([[-7, 9], [0, 0]], '#6a7a46', 4); for (let n = -2; n <= 2; n++) limb([[-3, 4], [n * 2.4 + 3, -6]], n % 2 ? '#8aa35c' : '#6f8a4a', 2.4); });
          const bx = m < 0.36 ? 112 : tip ? 246 : 262; person('first', bx, tip ? 243 : 246, { k: 0.66, face: bx < 200 ? 1 : -1, nod: tip ? -0.4 : 0, h1: tip ? [15, -122] : [22, -58], h2: [18, -56] }); const d = bx < 200 ? 1 : -1; put(bx + d * 15, 246 - 38, 1, () => { poly([[-13, -5], [13, -5], [8, 6], [-8, 6]], '#8a5a3c'); oval(0, -5, 13, 3, '#a8322c'); });
        }
      });
    },
    /** 整条巷子，家家门口都有人在抹 */
    every({ now, p }) { const v = cam(p, now); X.slavehuts(v, now, { time: 'dusk', lit: 0.7, mark: 1 }); lens(v, 0.72, () => { for (const [x, k, w] of [[196, 0.52, 'foreman'], [-150, 0.6, 'man'], [560, 0.6, 'man2']]) person(w, x + 26 * k, 216, { k: k * 0.98, face: 1, nod: -0.3, h1: [14 + Math.sin(now * 2.2 + x) * 8, -118] }); }); lens(v, 1, () => { for (const [x, w, c, f] of [[HUTS.a, 'father', 'first', 1], [HUTS.b, 'foreman2', 'child', -1], [-270, 'elder', 'child', 1]]) { const q = Math.sin(now * 1.8 + x); person(w, x + q * 9, 242, { face: f, nod: -0.3, h1: [15, -120] }); limb([[x + q * 9 + f * 9, 116], [x + q * 9 + f * 13, 124]], '#6f8a4a', 6); person(c, x + f * 54, 246, { k: 0.64, face: -f, h1: [20, -58], h2: [17, -56] }); poly([[x + f * 41 - 11, 204], [x + f * 41 + 11, 204], [x + f * 41 + 7, 213], [x + f * 41 - 7, 213]], '#8a5a3c'); } }); },
    /** 那一夜的饭：都站着 */
    meal({ now, p }) {
      const v = cam(p, now), low = p.low, e = p.eat, hu = p.hush; wash(['#2a1f2c', '#4a3436']);
      lens(v, 1, () => {
        inside('#171d46', { peg: 1, dark: 0.36 + 0.12 * low }); limb([[24, 148], [22, 176], [26, 196], [19, 206]], '#c9a46a', 2.4);
        glow(226, 170, 210, 0.5 - 0.2 * low, '255,190,110');
        const chew = (n) => (e > 0.6 ? Math.max(0, Math.sin(now * 1.5 + n)) : 0), hand = (n) => [lerp(19, 14, chew(n)), lerp(-48, -76, chew(n))];
        person('oldman', 334, 238, { face: -1, nod: 0.16 + 0.12 * hu, h1: [20, -50] }); limb([[314, 150], [314, 238]], '#8a5a34', 3); person('oldwoman', 104, 238, { nod: 0.16 + 0.12 * hu, h1: hand(2) });
        person('father', 292, 242, { face: -1, nod: 0.08, h1: hand(0), h2: [21, -54], breath: breathe(now, 2) }); limb([[271, 142], [271, 242]], '#8a5a34', 3);
        person('mother', 146, 242, { nod: 0.2, h1: [20, -46], breath: breathe(now) });
        box(190, 192, 72, 7, '#8a5a3a', 2); for (const u of [196, 252]) box(u, 198, 6, 44, '#6b452c'); flatbread(210, 189); flatbread(214, 186); if (e > 0.7) flatbread(207, 191.5, 0.8); herbs(246, 186, 0.8); oil(228, 190, 1.25, now, lerp(1, 0.45, low));
        person('sister', 272, 246, { k: 0.54, face: -1, nod: 0.12, h1: [20, -60] }); person('first', 175, 247, { k: 0.66, nod: hu ? 0.1 : 0.04, h1: hu > 0.5 ? null : hand(1), breath: hu ? Math.sin(now * 4.4) * 1 : 0.2 }); limb([[163, 196], [169, 197]], MORE.mother.skin, 6);
        if (e > 0.6 && chew(1) > 0.1) flatbread(175 + 12, 247 - 0.66 * lerp(50, 76, chew(1)), 0.45);
      });
    },
    /** 夜里的城：cry 灯一盏一盏亮起来，人都起来了 */
    city({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 34, 15], hills: null }); lens(v, 0.3, () => { for (const [x, w, h] of [[250, 90, 78], [350, 60, 52]]) { poly([[x - w, 210], [x, 210 - h], [x + w, 210]], '#2d3059'); poly([[x + w * 0.16, 210], [x, 210 - h], [x + w, 210]], '#232649'); } });
      [[0.5, 176, 44, '#2b2c55'], [0.72, 204, 58, '#25264b'], [1, 244, 76, '#1d1d3e']].forEach(([d, y, w, c], r) => lens(v, d, () => { for (let n = -9; n < 17; n++) { const h = w * (0.7 + RN[mod(n * 3 + r * 17, 200)] * 0.8), x = n * (w + 3); box(x, y - h, w, 700, c); box(x - 2, y - h - 4, w + 4, 5, '#383963'); const i = mod(n * 7 + r * 31, 180), hero = r === 2 && n === 3; if (RN[i] > 0.24 || hero) { const q = hero ? 0 : 0.14 + RN[i + 60] * 0.7, on = Math.max(ramp(p.cry, q, q + 0.1), (1 - p.out) * (RN[i + 90] > 0.45 ? 1 : 0)), wx = x + w * (0.25 + RN[i + 100] * 0.4), wy = y - h + 13, k = 1 + r * 0.35; box(wx - 3.4 * k, wy, 6.8 * k, 9 * k, on > 0.5 ? '#ffb45e' : '#14132c'); if (on > 0.02 && x > -60 && x < 460 && r > 0) glow(wx, wy + 4, 28 * k, 0.5 * on * (0.85 + 0.15 * Math.sin(now * 7 + n)), '255,170,90'); } } }));
    },
    /** 王宫里，一盏灯灭了 */
    lamp({ s, now, p }) { const v = cam(p, now), on = 1 - ramp(s, 2.4, 3.6) * (p.out > 0 ? 1 : 0); X.palace(v, now, { night: 1, dark: lerp(0.45, 0.72, 1 - on), lamps: 0 }); lens(v, 1, () => { limb([[222, 236], [222, 172]], '#7a4a30', 4); limb([[210, 236], [222, 222], [234, 236]], '#7a4a30', 3.4); oil(222, 172, 1.7, now, on); if (on < 0.4) for (let n = 0; n < 4; n++) { const u = mod(now * 0.22 + n / 4, 1); oval(230 + Math.sin(u * 7 + n) * 6, 160 - u * 60, 2 + u * 5, 2 + u * 5, `rgba(200,200,220,${0.3 * (1 - u)})`); } }); },
    /** 牢房：石墙、高处的小窗、一盏灯 */
    cell({ s, now, p }) { const v = cam(p, now), on = 1 - ramp(s, 2.4, 3.6) * (p.out > 0 ? 1 : 0); wash(['#1a1a2c', '#2b2a3e']); lens(v, 1, () => { box(-1500, -400, 3400, 636, X.mix('#2b2b42', '#5a5058', on)); for (let r = 0; r < 9; r++) for (let n = -9; n < 14; n++) box(n * 78 + (r % 2) * 39, -20 + r * 28, 74, 24, X.mix('#24243a', ['#6a5c5e', '#625458', '#716264'][mod(n + r, 3)], on * 0.9), 2); box(270, 40, 50, 44, '#26326a', 2); for (const x of [281, 295, 309]) limb([[x, 40], [x, 84]], '#17162a', 4); poly([[272, 84], [318, 84], [230, 240], [120, 240]], 'rgba(150,180,240,.10)'); flat(232, X.mix('#1c1b2e', '#4a3e44', on)); box(120, 172, 46, 8, X.mix('#2f2e46', '#7c6c68', on), 1); oil(142, 171, 1.5, now, on); limb([[232, 150], [232, 176], [238, 188], [230, 204], [240, 216], [256, 224]], '#0f0f1e', 4); oval(262, 225, 8, 4, '#0f0f1e'); if (on < 0.4) for (let n = 0; n < 4; n++) { const u = mod(now * 0.22 + n / 4, 1); oval(150 + Math.sin(u * 7 + n) * 6, 158 - u * 60, 2 + u * 5, 2 + u * 5, `rgba(200,200,220,${0.28 * (1 - u)})`); } }); },
    /** 王宫的人举着火把跑来 */
    run({ now, p }) { const v = cam(p, now); X.slavehuts(v, now, { time: 'night', lit: 1, mark: 1, shut: 0.5 }); lens(v, 1, () => { for (const [d, w] of [[0, 'xguard'], [-52, 'official']]) { const x = p.x + d, st = gait('u' + d, x); person(w, x, 246, { step: st === null ? null : now * 9 + d, lean: st === null ? 0.1 : 0.24, h1: [22, -84], breath: Math.sin(now * 4) * 1.2 }); limb([[x + 22, 170], [x + 26, 144]], '#7a5236', 4); blaze(x + 26, 145, 14, 22, now + d); } const o = ramp(p.x, 20, 80); moses(lerp(186, 154, o), 248, { face: -1, breath: breathe(now) }); person('aaron', 200, 246, { face: -1 }); }); },
    /** 夜里的大殿：王站起来说话，后来坐回去，旁边空着 */
    court({ now, p }) { const v = cam(p, now); X.palace(v, now, { night: 1, dark: 0.42, lamps: 0.55 }); lens(v, 1, () => { const u = p.up, h = p.hand; put(262, PALACE.dais, 0.62, () => X.E.chair(0, 0, 27, 0)); person('pharaoh', lerp(PALACE.seat, 300, u), PALACE.dais, { face: -1, sit: 1 - u, seat: PALACE.sitH, lean: lerp(0.3, 0.12, u), nod: lerp(0.55, 0.2 - 0.1 * h, u), h1: u > 0.5 ? [lerp(8, 33, h), lerp(-42, -70, h)] : null, breath: Math.sin(now * 1.8) * 1 }); person('aaron', 88, 242, { nod: 0.1, breath: breathe(now) }); moses(136, 244, { nod: 0.04, breath: breathe(now, 1) }); person('xguard', 20, 240, { nod: 0.3 }); }); },
    /** 天快亮的巷子：埃及人一家一家敲门 */
    knock({ now, p }) { const v = cam(p, now); X.slavehuts(v, now, { time: 'night', lit: 1, mark: 1, shut: 0.6 }); lens(v, 0.72, () => { for (const [x, w] of [[210, 'egyptman'], [-130, 'official']]) person(w, x, 218, { k: 0.54, face: -1, h1: [24 + Math.max(0, Math.sin(now * 7)) * 5, -72] }); }); lens(v, 1, () => { const k = Math.max(0, Math.sin(now * 8)) * 6, k2 = Math.max(0, Math.sin(now * 7 + 2)) * 6; person('egyptman', 28, 244, { lean: 0.14, h1: [24 + k, -72], h2: [20, -60] }); person('father', 66, 240, { face: -1, nod: 0.05 }); person('egyptwoman', 380, 244, { face: -1, lean: 0.14, h1: [22 + k2, -72] }); person('foreman2', 338, 240, { nod: 0.05 }); const x = 210 + Math.sin(now * 0.7) * 26; person('egyptman', x, 256, { face: Math.cos(now * 0.7) > 0 ? 1 : -1, step: now * 7, lean: 0.16, h1: [24, -78] }); limb([[x + (Math.cos(now * 0.7) > 0 ? 24 : -24), 180], [x + (Math.cos(now * 0.7) > 0 ? 28 : -28), 156]], '#7a5236', 4); blaze(x + (Math.cos(now * 0.7) > 0 ? 28 : -28), 157, 13, 20, now); }); },
    /** 把没发的面包起来 */
    dough({ now, p }) {
      const v = cam(p, now), w = ramp(p.wrap, 0.15, 0.55), up = ramp(p.wrap, 0.6, 1); wash(['#2a1f2c', '#4a3436']);
      lens(v, 1, () => { inside('#3a4a80', { peg: 1, shut: 0, dark: 0.22 }); glow(260, 160, 180, 0.4, '255,190,110'); box(170, 196, 96, 7, '#8a5a3a', 2); for (const u of [178, 252]) box(u, 202, 7, 40, '#6b452c'); oil(254, 195, 1.2, now); person('first', 296, 246, { k: 0.66, face: -1, h1: [21, -60], nod: 0.06 }); person('sister', 110, 246, { k: 0.54 });
        const bx = lerp(204, 160, up), by = lerp(195, 155, up), bk = lerp(1, 0.7, up); if (up < 0.5) person('mother', 166, 242, { lean: 0.22 * (1 - up), nod: 0.24, h1: [lerp(35, 18, up), lerp(-52, -74, up)], h2: [lerp(30, 6, up), lerp(-50, -88, up)] });
        if (up >= 0.5) person('mother', 172, 242, { nod: 0.05, h2: [-9, -96] });
        put(bx, by, bk, () => { fade(1 - w, () => { poly([[-24, -14], [24, -14], [17, 0], [-17, 0]], '#8a5a3c'); oval(0, -14, 24, 6, '#6b452c'); oval(0, -15, 20, 5.4, '#f0dfb8'); oval(-4, -16.4, 9, 2.4, '#fbf0d4'); }); fade(w, () => { oval(0, -10, 24, 13, '#a99a86'); poly([[-22, -12], [-6, -27], [4, -22], [12, -29], [22, -10]], '#c2b39c'); limb([[-7, -25], [12, -26]], '#8a7b68', 2.4); }); }, -0.12 * up);
      });
    },
    /** 银器、金器装上驴背 */
    load({ now, p }) { const v = cam(p, now); X.slavehuts(v, now, { time: 'night', lit: 1, mark: 1, shut: 0 }); lens(v, 1, () => { donkey(214, 248, 1.5, now, { load: 1 }); const pot = (x, y, k, c, d) => { glow(x, y - 7, 20 * k, 0.32, '255,236,190'); put(x, y, k, () => { poly([[-9, -14], [9, -14], [6, 0], [-6, 0]], c); poly([[2, -14], [9, -14], [6, 0], [2, 0]], d); oval(0, -14, 9, 2.4, d); }); }; box(188, 178, 52, 10, '#6b4a34', 3); pot(198, 180, 1, '#dfe8f0', '#aebccd'); pot(214, 179, 1.15, '#ffd277', '#d8963a'); pot(230, 180, 0.95, '#dfe8f0', '#aebccd'); poly([[190, 190], [184, 214], [206, 216], [208, 190]], '#c9566a'); poly([[212, 190], [212, 214], [232, 212], [236, 190]], '#3f8f8a'); person('father', 150, 246, { h1: [34, -66 + Math.sin(now * 1.6) * 3], h2: [30, -58], lean: 0.12 }); person('mother', 292, 246, { face: -1, h1: [lerp(24, 34, 0.5 + 0.5 * Math.sin(now * 1.2)), -62], h2: [24, -58] }); pot(292 - lerp(24, 34, 0.5 + 0.5 * Math.sin(now * 1.2)), 186, 0.8, '#ffd277', '#d8963a'); }); },
    /** 出门：大儿子抬头看门楣 */
    leave({ now, p }) { const v = cam(p, now), o = p.out; X.slavehuts(v, now, { time: 'night', lit: 1, mark: 1, shut: 0.4 }); lens(v, 1, () => { X.home(200, 236, 1.02, { time: 'night', lit: 1, mark: 1 }); flat(238, X.tone('#9c6e4a', 'night')); glow(200, 236, 70, 0.3); const fx = lerp(204, 292, o), bx = lerp(190, 240, o), st = gait('l', bx); person('mother', 178, 240, { nod: 0.1, h2: [-9, -96] }); bundle(166, 144); person('father', fx, 245, { step: gait('lf', fx), h1: [21, -56] }); limb([[fx + 21, 149], [fx + 21, 245]], '#8a5a34', 3); person('first', bx, 246, { k: 0.66, step: st, face: st === null ? -1 : 1, nod: st === null ? -0.46 : 0, lean: st === null ? -0.08 : 0 }); }); },
    /** 出埃及的大路 */
    road({ now, p }) {
      const v = cam(p, now); sky(p.sun > 0.5 ? 'day' : 'dawn', v, now, { sun: p.sun > 0.5 ? [300, 40, 17] : [300, 150, 18], hills: null }); E.skyline(v, now, 176, { river: 0 });
      lens(v, 0.55, () => { flat(186, '#c4a06c'); crowd(now, -500, 900, 188, 96, 0.44, 10); crowd(now, -500, 900, 198, 80, 0.58, 200); }); lens(v, 0.75, () => { flat(206, '#cba774'); crowd(now, -420, 820, 210, 70, 0.84, 120); });
      lens(v, 1, () => { flat(230, '#d6b27e'); for (let n = 0; n < 34; n++) { const x = mod(n * 53 - now * 30, 1700) - 650; oval(x, 240 + (n % 4) * 14, 6 + RN[n] * 6, 2, n % 2 ? '#b98f5e' : '#ecd4a6'); } family(200, 250, now); if (p.mixed > 0.5) { person('guest', 322, 252, { step: now * 4.6 + 2, h1: [20, -54] }); person('egyptwoman', 92, 256, { step: now * 4.6 + 3 }); } else person('oldman', 320, 252, { step: now * 4.2, lean: 0.1, h1: [18, -50] }); for (const [x, o] of [[372, 0], [404, 1], [-20, 2]]) sheep(x, 256, 0.95, now + o); S.dust(262, now, 0.14); });
    },
    /** 半路歇脚：热石头上烤饼 */
    rest({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 15], hills: null }); E.skyline(v, now, 170, { river: 0 }); lens(v, 0.7, () => { flat(198, '#cba774'); crowd(now * 0.05, -420, 820, 206, 26, 0.8, 60); }); lens(v, 1, () => { flat(228, '#d6b27e'); person('father', 330, 244, { face: -1, sit: 1, seat: 16, nod: 0.2 }); S.rock(326, 246, 0.9); blaze(206, 246, 34, 14, now); poly([[176, 236], [184, 227], [228, 226], [238, 235], [230, 241], [184, 242]], '#7d7470'); poly([[176, 236], [184, 227], [228, 226], [238, 235], [206, 238]], '#978d86'); flatbread(196, 232, 1); flatbread(220, 231, 1); const w = Math.sin(now * 1.6) * 3; person('mother', 144, 246, { sit: 0.98, seat: 12, lean: 0.5, nod: 0.24, h1: [50 + w, -20], h2: [44, -16] }); put(104, 246, 1, () => { poly([[-24, -14], [24, -14], [17, 0], [-17, 0]], '#8a5a3c'); oval(0, -14, 24, 6, '#6b452c'); oval(0, -14.4, 19, 4.6, '#f0dfb8'); poly([[-34, 2], [-22, -5], [-14, 2]], '#c2b39c'); }); const b = p.bite > 0.3 ? 0.5 + 0.5 * Math.sin(now * 1.7) : 0; const hx = lerp(22, 14, b), hy = lerp(-52, -74, b); person('first', 266, 248, { k: 0.7, face: -1, sit: 1, seat: 12, h1: [hx, hy + 32], h2: [hx - 4, hy + 34], nod: 0.06 }); flatbread(266 - hx * 0.7 - 2, 248 + (hy + 32) * 0.7 - 2, 0.62); }); },
    /** 回头看住了四百三十年的地方 */
    back({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [130, 120, 18], hills: null }); E.skyline(v, now, 176); lens(v, 0.75, () => { for (let n = -7; n < 14; n++) { const h = 14 + RN[n + 40] * 14, x = n * 46; box(x, 214 - h, 38, h + 40, n % 2 ? '#9c6a58' : '#8a5a50'); } }); lens(v, 1, () => { poly([[-1500, 1100], [-1500, 262], [20, 256], [130, 238], [300, 232], [1900, 226], [1900, 1100]], '#7d5448'); person('father', 256, 242, { face: -1, nod: 0.06, h1: [20, -56] }); limb([[236, 146], [236, 244]], '#5f3f2a', 3); person('first', 214, 243, { k: 0.66, face: -1, breath: breathe(now) }); person('mother', 298, 240, { face: -1, breath: breathe(now, 1) }); S.dust(250, now, 0.06); }); },
    /** 以后每一年：醒着看守的一夜 */
    watch({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [310, 30, 17], hills: ['#262a55', '#1f2248'] }); lens(v, 0.7, () => { for (let n = -9; n < 16; n++) { const h = 30 + RN[n + 60] * 34, x = n * 66; box(x, 236 - h, 58, h + 300, n % 2 ? '#2b2b52' : '#262648'); box(x + 20, 246 - h, 9, 11, '#ffcf82'); if (n > -2 && n < 8) glow(x + 24, 251 - h, 24, 0.35); } }); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#3a3150'); box(-1600, 230, 3600, 8, '#51456a'); glow(204, 214, 130, 0.45, '255,190,110'); person('man2', 128, 238, { sit: 1, seat: 12, nod: -0.14, legs: 'cross', breath: breathe(now) }); person('woman', 282, 238, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.08 }); person('child', 166, 240, { k: 0.66, sit: 1, seat: 12, legs: 'cross', nod: -0.3 }); person('elder', 326, 238, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.1 }); oil(206, 236, 1.5, now); }); },
    /** 同一张桌子：外族来的人走进来，坐到桌边 */
    table({ now, p }) { const v = cam(p, now), c = p.come; wash(['#3a2a30', '#5a4038']); lens(v, 1, () => { inside('#1f2858', { peg: 0, shut: 0, dark: 0.18, c: '#a07a58' }); glow(206, 170, 190, 0.45, '255,190,110'); const gx = lerp(404, 274, c), st = gait('g', gx); person('elder', 128, 240, { nod: 0.08, breath: breathe(now) }); person('woman', 96, 238, { nod: 0.1 }); person('man2', lerp(286, 318, c), 238, { face: c > 0.02 && c < 0.7 ? 1 : -1, h1: c < 0.7 && c > 0.02 ? [24, -62] : null }); person('guest', gx, 243, { face: -1, step: st, nod: 0.12, breath: breathe(now, 2) }); box(160, 194, 88, 7, '#8a5a3a', 2); for (const u of [166, 236]) box(u, 200, 7, 42, '#6b452c'); flatbread(182, 191); flatbread(186, 188); herbs(228, 188, 0.8); oil(206, 192, 1.2, now); person('child', 148, 247, { k: 0.62, h1: [20, -58] }); }); },
  };
  return { ...SETS, city0: SETS.city, door2: SETS.door }; // 半夜以前灯还亮着的那一次；门上三道都抹好以后
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
