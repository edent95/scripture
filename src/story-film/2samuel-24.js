// 《撒母耳记下》第 24 章，「讲成故事」的写法：老了的大卫想知道自己有多少人，数完才知道错；灯一盏一盏灭了，他求上帝把手落在自己身上；最后他花钱买下一块禾场筑坛，灯又亮起来，这一次他没有数。
// 天使只画成一道光，不画人形。镜头：p 里的 cx、cy、z。王宫在 david-stage.js，人物长相在 bible-stage.js 的 FOLK，这里只加迦得、亚劳拿。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, ROOF, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...DAVID_FOLK,
  gad: { ...FOLK.elder, hair: '#8f8478', beard: '#8f8478', cloth: '#8c5a3f', top: '#8c5a3f', shade: '#6d442f', sash: '#d9c49a', wrap: '#e8dcc0', band: '#8c5a3f' },
  araunah: { ...FOLK.elder, hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#b8893c', top: '#b8893c', shade: '#90692a', sash: '#5a4a6a', wrap: undefined, turban: '#7a5a8a' },
};
const LAND = { cx: 200, cy: 150, z: 1 };
const SEAT = { ...LAND, jx: -40, tell: 0, ask: 0, bow: 0 }, NIGHT = { ...LAND, kneel: 0, open: 0 };
const START = {
  roof: { ...LAND, n: 0, red: 0 }, hall: SEAT, hallB: { ...SEAT, jx: 200 },
  trek: { ...LAND, x: 0 }, count: { ...LAND, n: 0 }, doors: LAND, coast: { ...LAND, x: 60 }, desert: { ...LAND, x: 60 }, moons: { ...LAND, m: 0 }, wait: LAND, bag: { ...SEAT, put: 0 }, shards: { ...LAND, n: 0 },
  room: NIGHT, roomB: { ...NIGHT, kneel: 1 }, gad: { ...LAND, gx: 40, three: 0, open: 0, down: 0 }, famine: LAND, flee: { ...LAND, x: 60 }, sick: LAND, gadB: { ...LAND, gx: 150, three: 0, open: 0, down: 0 },
  wells: LAND, dark: { ...LAND, out: 0 }, mourn: LAND, light: { ...LAND, reach: 0 }, lightB: { ...LAND, reach: 1 }, plea: { ...LAND, kneel: 0, open: 0 }, sheep: { ...LAND, x: 60 }, pleaB: { ...LAND, kneel: 1, open: 1 },
  climb: { ...LAND, x: 40 }, floor: { ...LAND, dx: -40, bow: 0, give: 0, no: 0, pay: 0, ask: 0 }, floorB: { ...LAND, dx: 150, bow: 0, give: 0, no: 0, pay: 0, ask: 0 }, build: { ...LAND, n: 0, fire: 0 }, buildB: { ...LAND, n: 1, fire: 0 }, lamps: { ...LAND, on: 0 },
};
export const BEATS = chain(START, [
  ['晚上，大卫站在王宫的平顶上', 'roof', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['耶和华的怒气又向以色列', 'roof', 7, { cx: 206, cy: 100, z: 0.75, red: 1 }],
  ['每盏灯下面，是一家人', 'roof', 8, { cx: 244, cy: 164, z: 1.7, red: 0, n: 1 }],
  ['他叫来元帅约押', 'hall', 6, { cx: 216, cy: 152, z: 1.1, jx: 200 }],
  ['从但到别是巴，去点数百姓', 'hall', 7, { cx: 306, cy: 148, z: 2, tell: 1 }],
  ['他问了一句为什么', 'hall', 6, { cx: 196, cy: 154, z: 2, tell: 0, ask: 1 }],
  ['大卫没有说为什么', 'hall', 6, { cx: 258, cy: 150, z: 1.45, ask: 0 }],
  ['约押低下头，出去了', 'hall', 7, { cx: 130, cy: 154, z: 1.2, jx: -150, bow: 1 }],
  ['他们过了约旦河', 'trek', 7, { cx: 200, cy: 146, z: 1, x: 110 }],
  ['男人就在井边站成一排', 'count', 8, { cx: 204, cy: 158, z: 1.2, n: 0.5 }],
  ['母亲们站在门口看着', 'doors', 6, { cx: 200, cy: 158, z: 1.5 }],
  ['沿着海往南', 'coast', 7, { cx: 200, cy: 146, z: 1.05, x: 150 }],
  ['旷野边上的别是巴', 'desert', 7, { cx: 200, cy: 144, z: 0.9, x: 150 }],
  ['走完全地，他们用了', 'moons', 8, { cx: 200, cy: 138, z: 1, m: 1 }],
  ['大卫在王宫里等着那个数目', 'wait', 6, { cx: 240, cy: 146, z: 0.95 }],
  ['把一袋陶片放在他脚前', 'bag', 7, { cx: 254, cy: 178, z: 1.8, jx: 206, put: 1 }],
  ['以色列有八十万拿刀的勇士', 'shards', 8, { cx: 200, cy: 146, z: 1.2, n: 1 }],
  ['大卫终于知道了', 'bag', 5, { cx: 316, cy: 138, z: 2.6, jx: 206, put: 1 }],
  ['那天晚上，他睡不着', 'room', 6, { cx: 236, cy: 148, z: 1.05 }],
  ['他的心就责备他', 'room', 6, { cx: 230, cy: 156, z: 2 }],
  ['他跪了下来', 'room', 7, { cx: 226, cy: 176, z: 1.6, kneel: 1 }],
  ['因为我做得太愚蠢了', 'roomB', 7, { cx: 216, cy: 166, z: 2.3, open: 1 }],
  ['先知迦得来了', 'gad', 7, { cx: 200, cy: 152, z: 1.15, gx: 150 }],
  ['有三样，大卫要自己选一样', 'gad', 6, { cx: 152, cy: 150, z: 2, three: 1 }],
  ['有七年的饥荒', 'famine', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['面前逃跑三个月', 'flee', 7, { cx: 214, cy: 156, z: 1.2, x: 190 }],
  ['有三天的瘟疫', 'sick', 7, { cx: 200, cy: 156, z: 1.3 }],
  ['迦得站在那里，等他的回话', 'gadB', 5, { cx: 206, cy: 150, z: 1.25, down: 1 }],
  ['让我们落在耶和华手里吧', 'gadB', 8, { cx: 262, cy: 156, z: 2.1, open: 1, down: 0 }],
  ['耶和华把瘟疫降在以色列', 'wells', 6, { cx: 200, cy: 140, z: 0.85 }],
  ['井边没有人了', 'wells', 7, { cx: 206, cy: 180, z: 1.9 }],
  ['城外的灯，一盏一盏灭了', 'dark', 9, { cx: 206, cy: 150, z: 1.15, out: 1 }],
  ['百姓死了七万人', 'mourn', 7, { cx: 200, cy: 158, z: 1.35 }],
  ['伸出手，要毁灭它', 'light', 8, { cx: 210, cy: 128, z: 0.8, reach: 1 }],
  ['现在住手吧', 'lightB', 7, { cx: 270, cy: 120, z: 1.1, reach: 0 }],
  ['大卫看见了。', 'plea', 5, { cx: 214, cy: 146, z: 1.6 }],
  ['他从前是个放羊的孩子', 'sheep', 8, { cx: 190, cy: 158, z: 1.4, x: 150 }],
  ['这些羊做了什么呢', 'plea', 7, { cx: 206, cy: 168, z: 1.9, kneel: 1, open: 0.6 }],
  ['我父亲的全家身上', 'pleaB', 6, { cx: 226, cy: 130, z: 0.95, open: 1 }],
  ['大卫就上去了', 'climb', 7, { cx: 200, cy: 146, z: 1.1, x: 210 }],
  ['禾场的主人叫亚劳拿', 'floor', 7, { cx: 220, cy: 158, z: 1.15 }],
  ['看见王走上山来', 'floor', 7, { cx: 190, cy: 164, z: 1.3, dx: 120, bow: 1 }],
  ['为什么到仆人这里来', 'floorB', 5, { cx: 190, cy: 156, z: 1.7 }],
  ['好使瘟疫从百姓身上止住', 'floorB', 7, { cx: 164, cy: 150, z: 2.1, ask: 1 }],
  ['打谷的器具可以当柴', 'floorB', 7, { cx: 290, cy: 166, z: 1.5, ask: 0, give: 1 }],
  ['摇了摇头', 'floorB', 6, { cx: 176, cy: 146, z: 2, give: 0.3, no: 1 }],
  ['我不拿白得来的东西', 'floorB', 7, { cx: 200, cy: 152, z: 1.45, no: 0.6, give: 0 }],
  ['他称了五十舍客勒银子', 'floorB', 7, { cx: 188, cy: 182, z: 2.9, no: 0, pay: 1 }],
  ['搬起第一块石头', 'build', 7, { cx: 180, cy: 172, z: 1.6, n: 0.3 }],
  ['坛筑好了，祭也献上了', 'buildB', 8, { cx: 216, cy: 128, z: 1.05, fire: 1 }],
  ['瘟疫就从以色列身上止住了', 'buildB', 7, { cx: 180, cy: 116, z: 0.75, fire: 1 }],
  ['一盏一盏又亮起来', 'lamps', 9, { cx: 214, cy: 156, z: 1.15, on: 1 }],
  ['这一次，大卫没有数', 'lamps', 8, { cx: 186, cy: 150, z: 1.8, on: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, oil, tree, cam, flat, sky, house, jar, bush, rock: stone, above } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, md = (x, n = 1) => ((x % n) + n) % n;
  const plain = (v, now, kind = 'day', y = 198) => sky(kind, v, now, { sun: kind === 'dusk' ? [80, 124, 18] : kind === 'dawn' ? [310, 120, 18] : kind === 'night' ? [330, 26, 10] : [330, 44, 15], hills: kind === 'dusk' ? ['#8a5a74', '#6d4a66'] : kind === 'night' ? ['#28305a', '#20274b'] : ['#a9b596', '#8c9f78'], y });
  /** 陶片，上面一道一道的划痕（不是字） */
  const SHARDS = [[[-20, -6], [-9, -15], [14, -12], [22, 4], [6, 14], [-13, 9]], [[-17, -13], [6, -16], [21, -2], [12, 13], [-8, 12], [-22, 1]], [[-22, 6], [-12, -14], [9, -11], [18, -15], [20, 9], [-2, 15]]], CLAY = ['#c9835a', '#d29a6c', '#b87450', '#c48f74'];
  const shard = (x, y, k, rot, n = 8, seed = 0) => put(x, y, k, () => { const q = SHARDS[seed % 3], c = CLAY[seed % 4]; poly(q.map(([a, b]) => [a + 1.6, b + 2.4]), '#7d4632'); poly(q, c); for (let i = 0; i < n; i++) { const w = i % 5, l = Math.floor(i / 5); limb([[-11 + w * 4 + l * 2, -7 + l * 9 + RN[seed + i] * 1.4], [-11.4 + w * 4 + l * 2 + RN[seed + i + 40] * 1.4, -2 + l * 9 + RN[seed + i + 20] * 1.6]], '#3f221c', 1); } }, rot);
  const ox = (x, y, k, now, face = 1, c = '#b98a5c', yoke = 1) => put(x, y, k, () => { const d = '#94693f'; for (const [u, q] of [[-24, d], [17, d], [-17, c], [24, c]]) { limb([[u, -26], [u, -4]], q, 7); limb([[u, -2], [u + 2, -2]], '#4a3a3a', 5); } oval(0, -38, 34, 16, c); oval(18, -46, 16, 12, c); limb([[-32, -44], [-39, -22 + Math.sin(now * 1.4) * 3]], d, 3); const hy = Math.sin(now * 0.9) * 1.6; oval(42, -42 + hy, 11, 9, c); oval(50, -37 + hy, 6, 5, '#d8b48c'); limb([[36, -50 + hy], [32, -62 + hy], [38, -68 + hy]], '#efe2c8', 3.4); limb([[43, -51 + hy], [48, -62 + hy], [44, -69 + hy]], '#efe2c8', 3.4); if (yoke) { box(18, -62, 9, 20, '#7a5030', 2); limb([[14, -60], [32, -60]], '#7a5030', 6); } }, 0, face);
  /** 天使：一道从天上立到地上的光，没有形状；reach 光往左铺向城 */
  const beam = (x, y, a, now, reach = 0) => { const w = 1 + 0.06 * Math.sin(now * 1.1); g.save(); g.translate(x, y - 150); g.scale(0.34 * w, 1.7); glow(0, 0, 150, 0.95 * a, '226,238,255'); g.restore(); g.save(); g.translate(x, y - 130); g.scale(0.12, 1.5); glow(0, 0, 140, a, '255,255,255'); g.restore(); glow(x, y, 90, 0.7 * a, '226,238,255'); if (reach > 0.01) { g.save(); g.translate(x - 104 * reach, y - 128 + 70 * reach); g.rotate(-0.6); g.scale(1.1 * reach, 0.2); glow(0, 0, 130, 0.95 * a, '236,240,255'); g.restore(); } for (let n = 0; n < 18; n++) { const u = md(now * 0.12 + RN[n]); oval(x + (RN[n + 20] - 0.5) * 60, y - 280 + u * 270, 1.3, 1.3, `rgba(240,246,255,${0.8 * a * Math.sin(Math.PI * u)})`); } };
  /** 远处一片灯：lit(n) 返回第 n 盏亮多少 */
  const LAMPS = Array.from({ length: 46 }, (_, n) => [-330 + RN[n + 11] * 1060, 152 + RN[n + 71] * 34, 0.5 + RN[n + 131] * 0.5]);
  const lampsFar = (lit) => LAMPS.forEach(([x, y, k], n) => { box(x - 12 * k, y - 13 * k, 24 * k, 16 * k, '#2a325a', 1); box(x - 13.5 * k, y - 15 * k, 27 * k, 3 * k, '#3a4370', 1); const a = lit(n); if (a > 0.02) { if (n < 16) glow(x, y - 5 * k, 30 * k, 0.6 * a, '255,196,110'); box(x - 3.6 * k, y - 10 * k, 7.2 * k, 9 * k, `rgba(255,214,140,${a})`, 1); } });
  /** 平顶，墙外是城外的山坡和村子的灯 */
  const nightRoof = (v, now, lit, kind = 'night') => { sky(kind, v, now, { sun: [330, 26, 10], hills: ['#28305a', '#20274b'], y: 150 }); lens(v, 0.6, () => { S.ridge(166, 12, '#1c2344', 0.014, 2); box(-1600, 174, 3600, 900, '#181e3c'); lampsFar(lit); }); lens(v, 1, () => { box(-1600, 234, 3600, 1100, '#424a6e'); limb([[-1600, 262], [2000, 262]], '#363d5e', 1.4); for (let n = -9; n < 20; n++) { limb([[n * 96, 236], [(n * 96 - 200) * 1.7 + 200, 340]], '#363d5e', 1.4); box(n * 40 + 4, 208 + (((n % 2) + 2) % 2) * 10, 24, 5, '#3a4166', 2); } box(-1600, 198, 3600, 38, '#4a527a'); box(-1600, 193, 3600, 7, '#5c6590', 1); for (let n = -9; n < 24; n++) box(n * 40 + 4, 208 + (((n % 2) + 2) % 2) * 10, 24, 5, '#3f4669', 2); }); };
  const king = (now, more = {}) => person('davidold', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: 0.08, nod: 0.08, ...more });
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now), w = moving(p.jx, B.p.jx) && s < 3.1, out = B.p.jx < p.jx - 2 || (B.at.startsWith('约押低') && s > 0.1); D.hall(v, now, { time: 'day' });
    lens(v, 1, () => { person('ittai', 96, 241, { face: 1, breath: br(now, 2), h1: B.at.startsWith('大卫没有说') ? [24, -54] : null }); person('abishai', 62, 243, { face: 1, breath: br(now, 3) }); person('joab', p.jx, 244, { face: out ? -1 : 1, step: w ? now * 5 : null, breath: br(now, 1), nod: 0.06 + p.bow * 0.34, h1: p.ask > 0.05 ? [lerp(8, 32, p.ask), lerp(-42, -56 + Math.sin(now * 1.8) * 2, p.ask)] : null, h2: p.ask > 0.05 ? [lerp(-5, 24, p.ask), lerp(-40, -48, p.ask)] : null }); king(now, { h1: p.tell > 0.05 ? [lerp(17, 37, p.tell), lerp(-43, -64 - Math.sin(now * 1.8) * 2, p.tell)] : null, lean: 0.06 + p.tell * 0.1 }); });
  };
  const bag = ({ s, now, p, B }) => {
    const v = cam(p, now), first = B.at.startsWith('把一袋'), u = first ? ramp(s, 2.6, 4) : 1, w = first && s < 3; D.hall(v, now, { time: 'day' });
    lens(v, 1, () => { const x = p.jx, bend = first ? Math.sin(Math.PI * cl((s - 2.4) / 2.4)) : 0; person('joab', x, 244, { face: 1, step: w ? now * 4.6 : null, breath: br(now, 1), lean: 0.06 + bend * 0.7, nod: 0.16, h1: u < 1 ? [lerp(24, 42, u), lerp(-46, -20, u)] : null, h2: u < 1 ? [lerp(18, 36, u), lerp(-42, -16, u)] : null }); put(lerp(x + 24, 250, u), lerp(210, 243, u), 1, () => { poly([[-20, 0], [-22, -20], [-8, -32], [8, -32], [22, -18], [20, 0]], '#a98658'); limb([[-9, -30], [9, -30]], '#6b4a30', 4); limb([[-12, -4], [-8, -22]], '#8a6a44', 2); limb([[6, -4], [6, -24]], '#8a6a44', 2); }); if (u > 0.95) { shard(278, 240, 0.44, 0.2, 9); shard(224, 247, 0.4, -0.3, 7, 20); } king(now, { nod: 0.34, lean: 0.14 }); });
  };
  const room = ({ s, now, p, B }) => {
    const v = cam(p, now); D.chamber(v, now, { time: 'night' }); lens(v, 1, () => { const k = p.kneel, o = p.open; box(110, 206, 66, 6, '#6b4030', 2); for (const x of [116, 166]) limb([[x, 212], [x, 240]], '#54302a', 4); for (const [x, y, r, q] of [[126, 203, 0.1, 0], [146, 202, -0.2, 9], [163, 204, 0.15, 20], [138, 196, 0.05, 31]]) shard(x, y, 0.44, r, 11, q); glow(150, 196, 50, 0.3);
      if (k < 0.4) person('davidold', 232, 238, { face: -1, sit: 1 - k, seat: 33, breath: br(now), lean: 0.16, nod: 0.3, h1: [15, -58], h2: [22, -42] }); else person('davidold', 222, 244, { face: -1, sit: k, seat: 12, breath: br(now) + 0.4 * Math.sin(now * 3), lean: 0.3 - o * 0.16, nod: 0.42 - o * 0.4, h1: [lerp(26, 34, o), lerp(-30, -52, o)], h2: [lerp(24, 26, o), lerp(-28, -56, o)] }); });
  };
  const gad = ({ s, now, p, B }) => {
    const v = cam(p, now), w = moving(p.gx, B.p.gx) && s < 3.1; D.chamber(v, now, { time: 'dawn', lamp: 0 }); lens(v, 1, () => { const o = p.open, h = p.three; person('gad', p.gx, 244, { face: 1, step: w ? now * 4.4 : null, breath: br(now), h1: h > 0.05 ? [lerp(8, 26, h), lerp(-42, -76, h)] : [16, -48], h2: h > 0.05 ? null : [12, -46] }); if (h > 0.6) for (let n = 0; n < 3; n++) limb([[p.gx + 26, 244 - 77], [p.gx + 24 + n * 5, 244 - 90 + Math.abs(n - 1) * 1.6]], '#a8714a', 3); limb([[p.gx - 14, 246], [p.gx - 12, 142]], '#8a5a34', 3.4); person('davidold', 272, 244, { face: -1, breath: br(now, 1), nod: 0.14 + p.down * 0.36 - o * 0.2, lean: 0.06 + p.down * 0.06, h1: o > 0.05 ? [lerp(10, 34, o), lerp(-44, -56, o)] : p.down > 0.05 ? [14, -60] : null, h2: o > 0.05 ? [lerp(-5, 24, o), lerp(-40, -62, o)] : null }); });
  };
  /** 夜里的城和城外山顶那块禾场；一道光立在那里 */
  const light = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('night', v, now, { hills: ['#28305a', '#20274b'], y: 190 }); lens(v, 1, () => { poly([[190, 300], [250, 214], [318, 176], [368, 168], [430, 172], [560, 230], [700, 300]], '#2b3359'); poly([[318, 176], [368, 168], [430, 172], [404, 184], [340, 186]], '#5a628c'); box(-1600, 238, 3600, 900, '#1b2142'); beam(372, 176, 1, now, p.reach); });
    lens(v, 1, () => { put(0, 0, 1, () => { D.town(v, 262, { time: 'night', lit: 0.3, d: 0 }); }); }); lens(v, 1, () => { box(-1600, 268, 3600, 40, '#39406a'); D.merlons(-900, 1200, 268, 1.2, '#39406a'); });
  };
  const plea = ({ s, now, p, B }) => {
    const v = cam(p, now); nightRoof(v, now, (n) => (n % 9 === 8 ? 0.7 : 0)); lens(v, 0.6, () => { poly([[250, 176], [300, 128], [330, 116], [366, 118], [410, 140], [450, 176]], '#2b3359'); beam(346, 122, 0.95, now, 0); }); lens(v, 1, () => { box(-1600, 198, 3600, 38, '#4a527a'); box(-1600, 193, 3600, 7, '#5c6590', 1); const k = p.kneel, o = p.open; if (k < 0.3) person('davidold', 190, ROOF.floor, { face: 1, breath: br(now), nod: -0.2, h1: [16, -56], h2: [-8, -44] }); else person('davidold', 190, 242, { face: 1, sit: k, seat: 12, breath: br(now) + 0.4 * Math.sin(now * 3), lean: 0.1 - o * 0.12, nod: -0.1 - o * 0.2, h1: [lerp(24, 34, o), lerp(-34, -66, o)], h2: [lerp(20, 16, o), lerp(-32, -72, o)] }); });
  };
  /** 山顶的禾场：左边低处是城，右边是牛和麦堆 */
  const hilltop = (v, now, kind) => { const dk = kind === 'dusk'; plain(v, now, kind, 186); lens(v, 0.6, () => { D.town(v, 214, { time: dk ? 'dusk' : 'day' }); }); lens(v, 1, () => { poly([[-1500, 250], [-60, 244], [40, 226], [1900, 224], [1900, 1100], [-1500, 1100]], dk ? '#9a7458' : '#c4a474'); oval(250, 250, 236, 20, dk ? '#b88f6c' : '#dcc496'); for (let n = 0; n < 12; n++) { const a = n * 0.56; stone(250 + Math.cos(a) * 240, 250 + Math.sin(a) * 20 + 3, 0.26, dk ? '#a8846a' : '#b8a184', dk ? '#7f624e' : '#93806a'); } for (let n = 0; n < 40; n++) { const x = 60 + RN[n] * 380, y = 240 + RN[n + 40] * 20; limb([[x, y], [x + 7, y - 1.6]], dk ? '#d9b06a' : '#ecce7c', 1.6); } }); };
  const heap = (x, y, k) => put(x, y, k, () => { poly([[-52, 0], [-34, -20], [-10, -36], [8, -38], [30, -24], [52, 0]], '#e0b852'); poly([[8, -38], [30, -24], [52, 0], [14, 0]], '#c89c3e'); for (let n = 0; n < 12; n++) limb([[-36 + n * 6, -6 - (n % 4) * 6], [-31 + n * 6, -9 - (n % 4) * 6]], '#f0d47e', 1.6); });
  const sledge = (x, y, k = 1) => put(x, y, k, () => { poly([[-34, 0], [-30, -8], [30, -8], [42, -18], [46, -14], [34, 0]], '#8a5a38'); limb([[-26, -4], [30, -4]], '#6b4530', 1.6); for (let n = 0; n < 7; n++) limb([[-28 + n * 9, 0], [-28 + n * 9, 3]], '#4a4a52', 3); });
  const floor = ({ s, now, p, B }) => {
    const v = cam(p, now); hilltop(v, now, 'dawn'); lens(v, 1, () => {
      const first = B.at.startsWith('禾场的'), run = B.at.startsWith('看见王'), late = B.set === 'floorB', bw = run ? ramp(s, 2.6, 4) : 0, ax = late ? 226 : run ? lerp(262, 222, ramp(s, 0.8, 2.4)) : 262, dw = moving(p.dx, B.p.dx) && s < 3.1;
      heap(430, 240, 1.1); ox(352, 244, 0.95, now + 2, -1, '#8f6a50'); ox(326, 254, 1, now, -1); sledge(404, 262, 0.9);
      const gv = p.give;
      if (!first) { person('hushai', p.dx - 74, 246, { face: 1, step: dw ? now * 4.6 + 1 : null, breath: br(now, 2) }); person('guard', p.dx - 40, 248, { face: 1, step: dw ? now * 4.6 + 2 : null, breath: br(now, 3) }); }
      if (bw > 0.1) person('araunah', ax + 10, 252, { face: -1, sit: 1, seat: lerp(24, 11, bw), lean: 1.4 * bw, nod: 0.2 * bw, h1: [lerp(20, 50, bw), lerp(-40, -4, bw)], h2: [lerp(16, 45, bw), lerp(-38, -4, bw)] }); else person('araunah', ax, 252, { face: gv > 0.4 ? 1 : first ? 1 : -1, step: run && s > 0.8 && s < 2.4 ? now * 7 : null, breath: br(now, 1), nod: late ? 0.18 : 0.04, h1: first ? [30, -50 + Math.sin(now * 1.4) * 3] : gv > 0.05 ? [lerp(10, 37, gv), lerp(-44, -62, gv)] : p.pay > 0.05 ? [lerp(10, 24, p.pay), lerp(-44, -50, p.pay)] : [18, -46], h2: gv > 0.05 ? [lerp(6, -30, gv), lerp(-42, -58, gv)] : p.pay > 0.05 ? [lerp(6, 20, p.pay), lerp(-42, -47, p.pay)] : late ? [14, -44] : null }); if (first) limb([[293, 214], [312, 188]], '#8a5a34', 2.6);
      if (!first) { const no = p.no, sh = no * Math.sin(now * 4.4) * 0.07 * (B.at.startsWith('摇了') ? 1 : 0), py = p.pay; person('davidold', p.dx, 250, { face: 1, step: dw ? now * 4.6 : null, breath: br(now), nod: 0.05 + sh, h1: py > 0.05 ? [lerp(10, 34, py), lerp(-44, -60, py)] : no > 0.05 ? [lerp(8, 27, no), lerp(-42, -62, no)] : p.ask > 0.05 ? [lerp(8, 34, p.ask), lerp(-42, -56, p.ask)] : null, h2: py > 0.05 ? [lerp(4, 30, py), lerp(-40, -55, py)] : null }); if (py > 0.5) { put(p.dx + 36, 189, 1, () => { poly([[-9, 1], [-8, -11], [4, -13], [9, -6], [8, 2]], '#8a4a3a'); limb([[6, -9], [10, -1]], '#6b3a2e', 3); }); for (let n = 0; n < 7; n++) { const u = md(now * 0.9 + n / 7); oval(p.dx + 46 + u * 5 + (n % 3) * 1.6, 189 + u * u * 13, 2.3, 1.7, n % 2 ? '#eef2f4' : '#c8d0d6'); } oval(ax - 24, 202, 7, 2.6, '#dfe5e8'); } }
    });
  };
  const build = ({ s, now, p, B }) => {
    const v = cam(p, now), up = B.set === 'buildB'; hilltop(v, now, up ? 'dusk' : 'dawn'); lens(v, 1, () => {
      const f = p.fire; heap(440, 240, 1); if (up) { if (f > 0.05) for (let n = 0; n < 16; n++) { const u = md(now * 0.09 + n / 16); oval(240 + Math.sin(u * 7 + n) * (3 + u * 13), 190 - u * 250, 8 + u * 20, 9 + u * 18, `rgba(240,232,222,${0.42 * f * (1 - u)})`); } S.altar(240, 252, 1.25, now, 34 * f); person('davidold', 164, 252, { face: 1, breath: br(now), nod: -0.12, h1: [24, -66], h2: [16, -70] }); person('gad', 116, 252, { face: 1, breath: br(now, 1), nod: 0.1 }); person('hushai', 82, 250, { face: 1, breath: br(now, 2), nod: 0.1 }); person('araunah', 322, 254, { face: -1, breath: br(now, 3), nod: 0.14, h1: [15, -56], h2: [11, -52] }); } else {
        const u = ramp(s, 1, 2.2), lift = ramp(s, 2.6, 4.2), go = ramp(s, 4.2, 6); for (const [x, y, w, h, c] of [[214, 236, 26, 16, '#8c7a6a'], [242, 235, 24, 17, '#a08c78'], [268, 237, 24, 15, '#8c7a6a']]) box(x, y, w, h, c, 4); for (const [x, k] of [[92, 0.6], [70, 0.8], [116, 0.4]]) stone(x, 254, k, '#a08c78', '#7d6c5c'); const bend = u * (1 - lift), X = lerp(132, 178, go), hx = lerp(30, 27, lift), hy = lerp(-12, -50, lift); person('davidold', X, 252, { face: 1, step: go > 0 && go < 1 ? now * 4 : null, breath: br(now), lean: 0.08 + bend * 1.0, nod: 0.16, h1: [lerp(8, hx + bend * 14, u), lerp(-42, hy, u)], h2: [lerp(-4, hx - 5 + bend * 14, u), lerp(-40, hy + 3, u)] }); stone(X + (u > 0.9 ? hx + bend * 14 : 44) + 4, 252 + (u > 0.9 ? hy + 9 : 0), 0.52, '#b39d86', '#8c7a68'); person('araunah', 330, 252, { face: -1, breath: br(now, 1), nod: 0.12 }); ox(400, 252, 1, now, -1); } });
  };
  return {
    hall, hallB: hall, bag, room, roomB: room, gad, gadB: gad, light, lightB: light, plea, pleaB: plea, floor, floorB: floor, build, buildB: build,
    /** 平顶上看全城的灯；n 1 时一盏一盏数过去 */
    roof({ s, now, p }) {
      const v = cam(p, now); nightRoof(v, now, (n) => (p.n > 0.2 && s > 0.8 ? (n < (s - 0.8) * 7 ? 1 : 0.4) : 0.85)); if (p.red > 0.02) { g.fillStyle = `rgba(120,26,30,${0.3 * p.red})`; g.fillRect(-1600, -900, 3600, 2200); glow(200, -40, 340, 0.5 * p.red, '230,90,60'); }
      lens(v, 1, () => { const c = p.n > 0.2 ? Math.sin(now * 1.6) * 5 : 0; person('davidold', 196, ROOF.floor, { face: 1, breath: br(now), nod: 0.1, lean: 0.08, h1: p.n > 0.05 ? [lerp(16, 35 + c * 0.3, p.n), lerp(-44, -58 + c, p.n)] : [20, -42], h2: [15, -41] }); });
    },
    /** 数人的队伍出发 */
    trek({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dawn'); lens(v, 0.8, () => { box(-1600, 210, 3600, 18, '#5a9ab0'); for (let n = 0; n < 20; n++) limb([[-500 + n * 60 + md(now * 6, 60), 216 + (n % 2) * 6], [-480 + n * 60 + md(now * 6, 60), 216 + (n % 2) * 6]], 'rgba(236,246,242,.5)', 1.6); }); lens(v, 1, () => { flat(228, '#a7a06c'); poly([[-1500, 242], [1900, 236], [1900, 266], [-1500, 274]], '#dcc194'); const X = p.x; person('joab', X + 160, 248, { step: now * 4.6 }); person('elder', X + 112, 249, { step: now * 4.6 + 1 }); put(X + 122, 206, 1, () => box(-8, -6, 18, 13, '#c9835a', 2)); person('ittai', X + 66, 248, { step: now * 4.6 + 2 }); S.donkey(X + 6, 250, 1.1, now, { go: 1, load: 1 }); person('servant', X - 46, 249, { step: now * 4.6 + 3 }); person('guard', X - 88, 248, { step: now * 4.6 + 4 }); S.dust(266, now, 0.14); });
    },
    /** 井边排成一排的男人 */
    count({ s, now, p }) {
      const v = cam(p, now), k = Math.min(7, Math.floor(s / 0.95)); plain(v, now, 'day'); lens(v, 0.7, () => { for (const [x, q] of [[-60, 0.9], [10, 1.1], [90, 0.9], [330, 1], [400, 0.85]]) house(x, 212, q); }); lens(v, 1, () => { flat(214, '#cdb183'); S.well(70, 242, 1); [['man', 172], ['brother2', 200], ['simeon', 228], ['servant', 256], ['man2', 284], ['elder', 312], ['son', 340]].forEach(([w, x], n) => person(w === 'son' ? 'joshua' : w, x, 246, { face: -1, breath: br(now, n), nod: n < k ? 0.18 : 0 })); person('hushai', 124, 248, { face: 1, breath: br(now), nod: 0.24, h1: [28, -52 + Math.sin(now * 4) * 2], h2: [22, -46] }); shard(150, 194, 0.62, 0.1, Math.max(1, k * 2), 5); person('joab', 30, 246, { face: 1, breath: br(now, 1) }); });
    },
    doors({ now, p }) {
      const v = cam(p, now); plain(v, now, 'day'); lens(v, 1, () => { flat(214, '#cdb183'); for (const [x, c, d] of [[110, '#d8bd92', '#b99b70'], [270, '#cfae84', '#ac8c62']]) { box(x - 66, 90, 132, 154, c); box(x - 72, 82, 144, 12, d); box(x - 24, 130, 50, 114, '#4a352c', 3); box(x + 38, 122, 18, 20, '#4a352c', 2); } person('woman', 118, 246, { face: 1, breath: br(now), h1: [24, -34] }); person('child', 142, 248, { k: 0.58, face: 1, breath: br(now, 1), h1: [-14, -58] }); person('woman2', 276, 246, { face: 1, breath: br(now, 2), h1: [17, -58], h2: [13, -54] }); jar(200, 246, 0.9); });
    },
    /** 海边的推罗 */
    coast({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 118, 19], hills: null }); lens(v, 0.5, () => { box(-1600, 168, 3600, 900, '#5a6f9a'); for (let n = 0; n < 40; n++) limb([[-600 + n * 36 + md(now * 5, 36), 174 + (n % 6) * 6], [-584 + n * 36 + md(now * 5, 36), 174 + (n % 6) * 6]], 'rgba(255,214,170,.5)', 1.6); put(320, 178, 0.9, () => { poly([[-80, 6], [-66, -8], [70, -8], [86, 6]], '#6b5668'); for (const [u, w, h] of [[-50, 32, 40], [-14, 36, 62], [26, 32, 48], [56, 22, 34]]) { box(u - w / 2, -h, w, h - 4, '#a0788a'); D.merlons(u - w / 2, u + w / 2, -h, 0.6, '#a0788a'); box(u - 3, -h + 12, 6, 9, '#ffcf82'); } }); });
      lens(v, 1, () => { poly([[-1500, 226], [-200, 222], [100, 230], [420, 220], [1900, 226], [1900, 1100], [-1500, 1100]], '#d0a47c'); for (let n = 0; n < 24; n++) limb([[-500 + n * 60, 226], [-484 + n * 60, 224]], '#f4dcc0', 2.4); person('joab', p.x + 70, 250, { face: -1, step: now * 4.4 }); person('elder', p.x + 116, 251, { face: -1, step: now * 4.4 + 1 }); S.donkey(p.x + 170, 252, 1.05, now, { face: -1, go: 1, load: 1 }); person('servant', p.x + 224, 251, { face: -1, step: now * 4.4 + 2 }); });
    },
    /** 别是巴：旷野的边上 */
    desert({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 34, 19], hills: ['#d9bf8c', '#c9a872'], y: 206 }); lens(v, 0.8, () => { for (const [x, k] of [[-40, 0.9], [20, 0.75], [80, 0.85]]) house(x, 216, k, 0, '#dcbf90', '#bf9d6c'); S.palm(120, 216, 0.7, now); }); lens(v, 1, () => { flat(218, '#dbb878'); poly([[-1500, 262], [200, 240], [900, 252], [1900, 236], [1900, 1100], [-1500, 1100]], '#cfa968'); person('joab', p.x + 86, 246, { face: 1, breath: br(now), h1: [13, -90] }); person('elder', p.x + 46, 247, { face: 1, breath: br(now, 1), nod: 0.2 }); S.donkey(p.x - 6, 248, 1.05, now, { load: 1 }); S.dust(262, now, 0.2); });
    },
    /** 九个多月：月亮一次次圆了又缺 */
    moons({ s, now, p }) {
      const v = cam(p, now), m = ramp(s, 0.3, 7); wash(['#0b0f2c', '#1a2350', '#3a3f70']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 1, () => { for (let n = 0; n < 10; n++) { const x = 34 + n * 37, y = 112 - Math.sin((n / 9) * Math.PI) * 62, a = cl(m * 10.6 - n), r = 11.5; if (a <= 0.02) continue; fade(a, () => { glow(x, y, 34, 0.4, '200,215,255'); if (n < 9) oval(x, y, r, r, '#f1ecd8'); else { g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2); g.ellipse(x, y, r * 0.3, r, 0, Math.PI / 2, -Math.PI / 2, true); g.fillStyle = '#f1ecd8'; g.fill(); } }); } }); lens(v, 0.6, () => S.ridge(206, 22, '#262c54', 0.012, 2)); lens(v, 1, () => { flat(226, '#1d2344'); const x = lerp(-10, 300, m); person('joab', x + 60, 252, { k: 0.9, step: now * 4.8 }); person('elder', x + 20, 252, { k: 0.9, step: now * 4.8 + 1 }); S.donkey(x - 28, 253, 0.95, now, { go: 1, load: 1 }); });
    },
    wait({ s, now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'dusk' }); lens(v, 1, () => king(now, { nod: 0.2, h1: [30 + Math.max(0, Math.sin(now * 5)) * 2, -40], h2: [16, -56] }));
    },
    /** 一片一片的划痕，多到铺满 */
    shards({ s, now, p }) {
      const v = cam(p, now); wash(['#5a3a30', '#7a5040', '#94664e']); lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#7a5040'); for (let n = -7; n < 14; n++) limb([[n * 90, -900], [n * 90, 1300]], '#6b4436', 2); const c = ramp(s, 0.2, 6.4) * 74; for (let n = 0; n < 74; n++) { const a = cl(c - n); if (a <= 0.02) continue; const i = (n * 29) % 74, x = -190 + (i % 12) * 70 + (RN[i] - 0.5) * 22, y = -16 + Math.floor(i / 12) * 52 + (RN[i + 80] - 0.5) * 16 - (1 - a) * 40; fade(a, () => { oval(x + 3, y + 12, 24, 7, 'rgba(40,20,16,.25)'); shard(x, y, 1.2, (RN[i + 160] - 0.5) * 0.9, 12, i); }); } });
    },
    famine({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 40, 23], hills: ['#cdb98c', '#b89f70'], y: 198 }); lens(v, 1, () => { flat(210, '#cda874'); for (let n = 0; n < 30; n++) { const x = -380 + RN[n] * 1200, y = 222 + RN[n + 30] * 78; limb([[x, y], [x + 12, y + 4], [x + 24, y - 2], [x + 38, y + 3]], '#96724a', 2); } limb([[310, 240], [314, 190], [298, 160]], '#7a5a44', 7); limb([[314, 194], [338, 160], [334, 144]], '#7a5a44', 5); limb([[308, 180], [286, 156]], '#7a5a44', 4); jar(232, 244, 1); person('woman', 184, 246, { face: 1, sit: 1, seat: 12, lean: 0.2, nod: 0.4, breath: br(now), h1: [34, -26] }); person('child', 148, 246, { k: 0.6, face: 1, sit: 1, seat: 12, nod: 0.4, breath: br(now, 1) }); person('man', 110, 246, { face: 1, breath: br(now, 2), nod: 0.36 }); });
    },
    flee({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dusk'); lens(v, 0.8, () => { for (let i = 0; i < 24; i++) { const x = -330 + i * 19 + md(now * 14, 19); soldier(x, 216 - Math.abs(Math.sin(now * 6 + i)) * 2, 1.7, '#3f3a50', '#6b4a44'); } S.dust(212, now, 0.3); }); lens(v, 1, () => { flat(218, '#8a6a4c'); poly([[-1500, 244], [1900, 236], [1900, 262], [-1500, 274]], '#b8906a'); person('davidold', p.x + 60, 250, { step: now * 7.4, lean: 0.26, nod: 0.06, h1: [22, -54], h2: [-14, -46] }); person('hushai', p.x + 4, 251, { step: now * 7.4 + 1, lean: 0.24, h1: [22, -54] }); person('guard', p.x - 44, 250, { step: now * 7.4 + 2, lean: 0.24, h1: [22, -54] }); S.dust(266, now, 0.24); });
    },
    /** 瘟疫：屋里的榻边，一盏快灭的灯 */
    sick({ now, p }) {
      const v = cam(p, now); wash(['#2a2230', '#3a2d38', '#4a3840']); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#4a3a42'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1400, -40 + RN[n + 40] * 240, 28, 5, 'rgba(24,16,22,.3)', 2); box(-1600, 238, 3600, 900, '#33262e'); box(66, 70, 46, 48, '#1c2654', 3); for (let n = 0; n < 5; n++) oval(72 + RN[n] * 34, 76 + RN[n + 9] * 30, 1, 1, '#f1ecd8'); box(188, 210, 150, 9, '#6b4530', 2); for (const x of [196, 326]) limb([[x, 219], [x, 244]], '#54362a', 5); box(186, 200, 154, 12, '#cbb89a', 4); box(304, 190, 32, 13, '#e4d8c0', 6); poly([[190, 204], [306, 204], [304, 224], [192, 224]], '#6a7f98'); limb([[191, 223], [304, 223]], '#e8cf9a', 2); box(120, 204, 34, 5, '#6b4530', 2); limb([[137, 208], [137, 244]], '#54362a', 4); oil(137, 204, 0.95, now, 0.45 + 0.2 * Math.sin(now * 3)); person('woman', 236, 250, { face: 1, sit: 1, seat: 14, lean: 0.4, nod: 0.5, breath: br(now), h1: [38, -52], h2: [30, -50] }); });
    },
    /** 早晨，井边没有人 */
    wells({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [310, 124, 17], hills: ['#a8909a', '#8c7f7c'], y: 198 }); lens(v, 0.7, () => { for (const [x, q] of [[-60, 0.9], [10, 1.1], [90, 0.9], [330, 1], [400, 0.85]]) house(x, 212, q, 0, '#c9a88a', '#a88a70'); }); lens(v, 1, () => { flat(214, '#b89a78'); S.well(200, 244, 1.15); put(258, 246, 1, () => jar(0, 0, 0.9), 1.3); jar(152, 246, 0.9); for (let n = 0; n < 5; n++) { const x = -200 + md(n * 190 + now * 26, 900), y = 250 + (n % 3) * 8; oval(x, y - Math.abs(Math.sin(now * 3 + n)) * 5, 4, 3, '#8a7450'); } S.dust(258, now, 0.16); });
    },
    /** 灯一盏一盏灭了 */
    dark({ s, now, p }) {
      const v = cam(p, now), c = ramp(s, 0.8, 8.4) * 48; nightRoof(v, now, (n) => (n % 9 === 8 ? 1 : 1 - cl(c - n * 1.02))); lens(v, 1, () => person('davidold', 190, ROOF.floor, { face: 1, breath: br(now), nod: 0.2 * cl(c / 40), lean: 0.12, h1: [24, -42], h2: [18, -42] }));
    },
    mourn({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6a4a66', '#54405c'], y: 196 }); lens(v, 0.7, () => { for (const [x, q] of [[-100, 1], [-20, 1.2], [70, 1], [330, 1.1], [410, 0.9]]) house(x, 214, q, 0, '#8f6f74', '#745a62'); }); lens(v, 1, () => { flat(218, '#7a5f5c'); [['woman', 116, 1], ['elder', 156, 1], ['woman2', 252, -1], ['man', 292, -1]].forEach(([w, x, f], n) => person(w, x, 248, { sit: 1, seat: 12, face: f, lean: 0.24, nod: 0.46, breath: br(now, n) + 0.4 * Math.sin(now * 2.6 + n), h1: n % 2 ? [24, -16] : [17, -56], h2: n % 2 ? null : [14, -52] })); person('child', 204, 250, { k: 0.6, face: -1, sit: 1, seat: 10, nod: 0.4, breath: br(now, 5) }); });
    },
    /** 很久以前：放羊的少年从狮子那里夺回一只羊 */
    sheep({ s, now, p, B }) {
      const v = cam(p, now); wash(['#b98a5c', '#e3b878', '#f8e2ae']); lens(v, 0.5, () => S.ridge(204, 20, '#cf9f66', 0.013, 3)); lens(v, 1, () => { flat(214, '#c79a5c'); for (let n = 0; n < 50; n++) { const x = -420 + RN[n] * 1300, y = 226 + RN[n + 90] * 56; limb([[x, y], [x + 2, y - 9]], '#e0b870', 1.8); } for (const [x, f] of [[34, 1], [66, 1], [2, 1]]) S.sheep(x, 246, 0.95, now + x, '#f2ead9', f, 0.6); const u = ramp(s, 3.6, 7.6), L = 300 + u * 190; put(L, 246, 1, () => { const c = '#c98f3f', d = '#8a5426', q = u > 0.02 && u < 0.98 ? Math.sin(now * 8) * 7 : 0; for (const [a, b] of [[-26, q], [-18, -q], [20, -q], [28, q]]) limb([[a, -24], [a + b, -2]], c, 7); oval(0, -32, 34, 12, c); limb([[-32, -34], [-50, -26], [-56, -40]], c, 4); oval(-56, -42, 4, 4, d); oval(30, -42, 18, 18, d); oval(36, -40, 11, 10.5, c); oval(45, -36, 6, 5, '#deb06a'); }, 0, u > 0.02 ? 1 : -1); person('davidboy', p.x, 248, { k: 0.88, face: u > 0.5 ? -1 : 1, step: s < 2.8 ? now * 7 : null, lean: s < 2.8 ? 0.2 : 0.04, breath: br(now), h1: [18, -56], h2: [12, -52] }); if (s > 2.4) S.sheep(p.x + (u > 0.5 ? -10 : 10), 208, 0.62, now, '#f7f0e0', u > 0.5 ? -1 : 1); else S.sheep(250, 248, 0.62, now); });
    },
    /** 他走上山去 */
    climb({ now, p, B }) {
      const v = cam(p, now), w = moving(p.x, B.p.x), y = (x) => lerp(272, 178, cl((x - 20) / 320)); plain(v, now, 'dawn', 214); lens(v, 0.6, () => D.town(v, 236, { time: 'dawn' })); lens(v, 1, () => { poly([[-900, 330], [-60, 292], [20, 272], [340, 178], [420, 150], [1900, 140], [1900, 1100], [-900, 1100]], '#a98a66'); poly([[-60, 306], [20, 284], [340, 190], [420, 162], [1900, 152], [1900, 1100], [-60, 1100]], '#957854'); for (const x of [90, 270, 390]) bush(x, y(x) + 22, 0.6, '#8a9a5c'); [['davidold', 0], ['hushai', -44], ['guard', -86]].forEach(([k, d], n) => person(k, p.x + d, y(p.x + d) + 2, { face: 1, step: w ? now * 3.6 + n : null, lean: 0.2, nod: 0.06, breath: br(now, n) })); limb([[p.x + 20, y(p.x + 20) + 2], [p.x + 18, y(p.x) - 72]], '#8a5a34', 3.2); });
    },
    /** 灯又一盏一盏亮起来 */
    lamps({ s, now, p, B }) {
      const last = B.at.startsWith('这一次'), v = cam(p, now), c = last ? 99 : ramp(s, 0.6, 8) * 50; nightRoof(v, now, (n) => cl(c - n)); lens(v, 1, () => { person('davidold', 190, ROOF.floor, { face: 1, breath: br(now), nod: last ? -0.24 : 0.04, lean: last ? -0.02 : 0.08, h1: last ? [18, -42] : [22, -42], h2: last ? [12, -42] : [16, -42] }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
