// 《维摩诘所说经》第 8 章（佛道品），「讲成故事」：一辈子躲着泥巴走的老弟子大迦叶，听见文殊说莲花不长在干燥的高地上，站起来说：我却不能了。
// 佛和菩萨只画光。人物、屋子都在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { ROOM, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const G = { cx: 200, cy: 140, z: 1, rose: 0, up: 0.1, point: 0, vnod: 0, mj: 0.3, nod: 0.05, hand: 0, bowl: 0, face: 1, dusk: 0 };
const START = {
  open: { ...G, cx: 60, cy: 150, z: 1.5 }, house: G, down: { ...G, stand: 0, cx: 110, cy: 150, z: 1.4 }, later: G, last: { ...G, up: 0.6, cx: 200, cy: 150, z: 1.2 },
  around: { cx: 200, cy: 160, z: 1.1 }, cave: { cx: 120, cy: 110, z: 1.1 }, quarrel: { cx: 200, cy: 160, z: 1.2 }, poor: { cx: 200, cy: 160, z: 1.2 }, mud: { cx: 200, cy: 165, z: 1.15, go: 0 },
  high: { cx: 40, cy: 160, z: 1.2, grow: 0 }, seeds: { cx: 200, cy: 80, z: 1.2 }, dive: { cx: 200, cy: 90, z: 1.1 }, feast: { cx: 200, cy: 160, z: 1.1 }, crowd: { cx: 200, cy: 160, z: 1.2 },
  kin: { ...G, n: 0, cx: 200, cy: 150, z: 1.05 }, ride: { cx: 160, cy: 150, z: 1 }, orbs: { cx: 200, cy: 110, z: 1 }, plague: { cx: 200, cy: 170, z: 1.3, well: 0 }, famine: { cx: 200, cy: 170, z: 1.2, full: 0 },
  armies: { cx: 200, cy: 160, z: 0.95, calm: 0 }, night: { cx: 170, cy: 160, z: 1.2 }, fire: { cx: 200, cy: 160, z: 1.2, bloom: 0 },
};
export const BEATS = chain(START, [
  ['把那只旧碗放在身边', 'open', 7, { bowl: 1, nod: 0.3, cx: 34, cy: 146, z: 2.3 }],
  ['才算在佛走过的那条路上', 'house', 7, { mj: 1, cx: 214, cy: 148, z: 1.5 }],
  ['大迦叶坐直了', 'house', 5, { nod: -0.06, mj: 0.4, cx: 50, cy: 140, z: 2 }],
  ['维摩诘的回答很短', 'house', 7, { point: 1, up: 0.5, cx: 262, cy: 150, z: 2 }],
  ['他从来都是绕着走的', 'around', 8, { cx: 172, cy: 172, z: 1.35 }],
  ['文殊接着往下问', 'house', 5, { mj: 1.2, point: 0, cx: 190, cy: 150, z: 1.8 }],
  ['他走进地狱的去处', 'cave', 8, { cx: 220, cy: 160, z: 1.4 }],
  ['他走到吵架的人中间去', 'quarrel', 8, { cx: 200, cy: 172, z: 1.75 }],
  ['手里却总拿得出东西来', 'poor', 7, { cx: 208, cy: 172, z: 1.4 }],
  ['床上的病人动了动枕头', 'house', 7, { mj: 0.4, up: 0.5, vnod: -0.14, cx: 290, cy: 156, z: 2.4 }],
  ['有个孩子陷在里面', 'mud', 6, { cx: 230, cy: 180, z: 1.6 }],
  ['有一个人走了下去', 'mud', 8, { go: 1, cx: 136, cy: 164, z: 1.4 }],
  ['什么是如来的种姓', 'house', 6, { hand: 0, nod: 0.05, point: 1, up: 0.5, cx: 236, cy: 142, z: 1.6 }],
  ['大家等着听一个高贵的姓氏', 'house', 7, { point: 0, mj: 1.3, cx: 168, cy: 160, z: 2.3 }],
  ['弟子们你看我，我看你', 'house', 5, { mj: 0.4, cx: 130, cy: 130, z: 0.96 }],
  ['文殊说起了莲花', 'high', 9, { grow: 1, cx: 330, cy: 166, z: 1.35 }],
  ['种子在空中不会发芽', 'seeds', 8, { cx: 200, cy: 190, z: 1.35 }],
  ['取出无价的宝珠', 'dive', 8, { cx: 208, cy: 186, z: 1.5 }],
  ['他想，那说的就是我', 'house', 6, { nod: 0.3, bowl: 0.4, cx: 44, cy: 144, z: 2.7 }],
  ['他从座位上下来', 'down', 7, { stand: 1, cx: 124, cy: 166, z: 1.7 }],
  ['好啊，好啊，文殊师利', 'down', 6, { hand: 1, mj: 1, cx: 146, cy: 156, z: 2 }],
  ['后面的话，他说得很慢', 'down', 6, { hand: 0, nod: 0.2, cx: 136, cy: 166, z: 2.3 }],
  ['犯过最重的罪的人', 'down', 5, { nod: 0.42, mj: 0.3, cx: 150, cy: 150, z: 1.25 }],
  ['好饭好菜摆在他面前', 'feast', 8, { cx: 214, cy: 170, z: 1.6 }],
  ['会哭会闹的普通人', 'crowd', 8, { cx: 210, cy: 172, z: 1.55 }],
  ['走回去坐下。碗还在', 'later', 6, { nod: 0.26, cx: 60, cy: 150, z: 1.7 }],
  ['你的父母、婢女奴仆', 'later', 7, { nod: 0.2, rose: 1, cx: 330, cy: 134, z: 1.25 }],
  ['维摩诘念起诗来', 'kin', 7, { n: 2, up: 0.8, point: 0.6, cx: 170, cy: 158, z: 1.35 }],
  ['妻子呢，是听见好道理', 'kin', 8, { n: 7, cx: 150, cy: 154, z: 1.2 }],
  ['有花园，有莲池，有车', 'ride', 8, { cx: 220, cy: 160, z: 1.15 }],
  ['大迦叶听着听着，抬起了头', 'later', 6, { nod: -0.12, up: 0.8, rose: 0, cx: 46, cy: 142, z: 2.3 }],
  ['诗越念越长', 'orbs', 7, { cx: 200, cy: 120, z: 1.2 }],
  ['闹瘟疫的年头', 'plague', 8, { well: 1, cx: 206, cy: 176, z: 1.35 }],
  ['闹饥荒的年头', 'famine', 8, { full: 1, cx: 202, cy: 176, z: 1.4 }],
  ['两边的军队要打起来了', 'armies', 9, { calm: 1, cx: 200, cy: 170, z: 1.3 }],
  ['走夜路的人只要看见', 'night', 8, { cx: 220, cy: 172, z: 1.5 }],
  ['就像火中生出莲花', 'fire', 7, { bloom: 1, cx: 200, cy: 168, z: 1.7 }],
  ['大迦叶又听见了莲花', 'last', 6, { nod: -0.1, cx: 44, cy: 144, z: 2.4 }],
  ['诗念到了末尾', 'last', 7, { up: 1, point: 1, cx: 280, cy: 146, z: 1.9 }],
  ['他把碗抱到怀里', 'last', 7, { point: 0, bowl: -1, nod: 0.16, cx: 40, cy: 150, z: 2.7 }],
  ['维摩诘往四面看了一圈', 'last', 8, { bowl: -1, mj: 0.8, cx: 190, cy: 124, z: 0.86 }],
]);

const sets = (K) => {
  const { g } = K, S = vimalaStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, u1, curve, shape, flat, bodhi } = S;
  // ── 维摩诘那间变大了的屋子：右边病床，文殊的光在床前，大座椅上坐着弟子和菩萨 ──
  const mote = (x, y, r, c = '255,236,190', a = 1) => { glow(x, y, r * 5, 0.7 * a, c); oval(x, y, r, r, `rgba(255,252,238,${a})`); };
  /** 坐在大座椅上的人：座椅底边中点 (x, 230) */
  const chair = (who, x, now, i = 0, o = {}, k = 0.6) => { S.highseat(x, 230, k, now, i); if (who) person(who, x + 2, 230 - 97 * k, { k: 0.84, sit: 1, seat: 8, legs: 'cross', breath: Math.sin(now * 1.1 + x) * 0.5, ...o }); };
  /** 屋里的大座椅连人一起架高 LIFT；镜头凑近左边那两张椅子时跟着抬上去 */
  const LIFT = 40, near = (p) => cl((150 - p.cx) / 40) * cl((p.z - 1) / 0.6), hcam = (p, now) => cam({ ...p, cy: p.cy - LIFT * near(p) }, now);
  const seats = (list, f) => { for (const [x, i] of list) S.plinth(x, 230, 0.6, i, LIFT); put(0, -LIFT, 1, f); };
  const house = (now, p, { back = 1, front } = {}) => {
    const v = p.stand === undefined ? hcam(p, now) : cam(p, now); S.room(v, now, { empty: 1, big: 0.85, bed: 0, time: p.dusk > 0.5 ? 'dusk' : 'day' });
    lens(v, 0.82, () => { if (back) [[-262, 1, 'rose'], [-176, 2, 'green'], [-92, 0, 'violet'], [410, 1, 'white'], [492, 2, 'rose'], [574, 0, 'green']].forEach(([x, i, c]) => { S.plinth(x, 222, 0.62, i, LIFT); S.highseat(x, 222 - LIFT, 0.62, now, i); bodhi(x, 222 - LIFT - 84, now, { c, r: 7.4, seat: 0 }); }); });
    lens(v, 1, () => { front?.(); S.sickbed(ROOM.bed, 230, 1, now, { up: p.up ?? 0, point: p.point ?? 0, nod: p.vnod ?? 0 }); if (p.mj > 0.01) bodhi(168, 168, now, { c: 'manjushri', r: 11 + 3 * p.mj, a: 1 }); });
    return v;
  };
  /** 大迦叶的座椅在 x = 40，舍利弗在 x = 110 */
  const kash = (now, p) => { S.highseat(40, 230, 0.6, now, 1); const hug = cl(-(p.bowl ?? 0)), b = cl(p.bowl ?? 0), h = p.hand; if (hug < 0.02) S.bowl(66, 173, 0.62, 0); person('kashyapa', 40, 172, { k: 0.86, sit: 1, seat: 8, legs: 'cross', nod: p.nod, lean: 0.04 + 0.1 * b, breath: Math.sin(now * 1.1) * 0.6, h1: hug > 0.02 ? [14, -25] : h > 0.02 ? [lerp(16, 27, h), lerp(-16, -30, h)] : b > 0.02 ? [lerp(16, 29, b), lerp(-16, -9, b)] : [16, -16], h2: hug > 0.02 ? [15, -20] : h > 0.02 ? [lerp(12, 22, h), lerp(-14, -26, h)] : undefined }); if (hug > 0.02) S.bowl(51, 154, 0.62, 0); };
  const people = (now, p, shNod = 0.02) => { chair('shariputra', 108, now, 2, { nod: shNod }); kash(now, p); };
  const inHouse = ({ now, p }) => house(now, p, { front: () => seats([[108, 2], [40, 1]], () => people(now, p)) });
  const cloud = (x, y, k, c = 'rgba(255,252,244,.95)') => put(x, y, k, () => { oval(0, 0, 46, 10, c); oval(-16, -7, 20, 11, c); oval(12, -9, 24, 14, c); oval(30, -2, 17, 8, c); });
  const lotusUp = (x, y, h, k, c = '#f09aac', d = '#fbd3da') => { if (h < 1) return; curve('#4f8a52', 3 * k, () => { g.moveTo(x, y); g.quadraticCurveTo(x - 5, y - h * 0.5, x, y - h); }); S.lotus(x, y - h + 3, 1.25 * k, c, d); };
  return {
    open: inHouse, house: inHouse, last: inHouse,
    later({ now, p }) { const v = inHouse({ now, p }); if (p.rose > 0.02) lens(v, 0.82, () => { glow(410, 98, 90 * p.rose, 0.8, '255,250,240'); }); },
    down({ now, p }) { house(now, p, { front: () => seats([[8, 2], [-66, 1]], () => { chair('shariputra', 108 - 100, now, 2, { nod: 0.1 }); S.highseat(-66, 230, 0.6, now, 1); S.bowl(-40, 173, 0.62, 0); }) }); const v = cam(p, now); lens(v, 1, () => { const mv = p.stand < 0.985; person('kashyapa', lerp(-20, 112, p.stand), 246, { step: mv ? now * 5 : null, nod: p.nod, lean: 0.07, breath: Math.sin(now * 1.1) * 0.7, h1: p.hand > 0.02 ? [lerp(10, 22, p.hand), lerp(-44, -64, p.hand)] : [13, -44], h2: p.hand > 0.02 ? [lerp(8, 21, p.hand), lerp(-42, -62, p.hand)] : [11, -42] }); }); },
    /** 酒馆门口：他走到那里，掉头绕开 */
    around({ s, now, p }) {
      const v = cam(p, now); S.market(v, now, { time: 'dusk', stalls: 0 }); const a = ramp(s, 0, 2.8), b = ramp(s, 3.6, 6.8);
      lens(v, 1, () => { box(236, 128, 128, 102, '#8a5148'); box(248, 140, 104, 90, '#ffcf82'); glow(300, 180, 130, 0.7); poly([[226, 128], [374, 128], [390, 148], [210, 148]], '#c2413c'); for (let n = 0; n < 5; n++) poly([[214 + n * 36, 148], [232 + n * 36, 148], [230 + n * 36, 158], [216 + n * 36, 158]], '#f0c25c'); box(262, 196, 76, 7, '#8a5a34', 2); box(268, 203, 6, 28, '#8a5a34'); box(326, 203, 6, 28, '#8a5a34'); for (const x of [282, 306, 322]) { oval(x, 190, 6, 6.6, '#a8502f'); box(x - 3, 181, 6, 5, '#82391f', 1); }
        person('licchavi2', 252, 234, { k: 0.92, nod: -0.2 + 0.1 * Math.sin(now * 2), h1: [24, -66 - 8 * Math.abs(Math.sin(now * 2))], breath: 1 }); person('householder2', 350, 234, { k: 0.92, face: -1, lean: 0.14 * Math.sin(now * 1.6), h1: [26, -58], h2: [18, -44] }); const x = lerp(lerp(-40, 176, a), 76, b), walk = (a < 0.98 || b > 0.01) && b < 0.98; person('kashyapa', x, 254, { face: b > 0.01 ? -1 : 1, step: walk ? now * 5.6 : null, nod: b > 0.01 ? 0.1 : 0.02, h1: [15, -44], h2: [13, -42] }); S.bowl(x + (b > 0.01 ? -15 : 15), 214, 0.62, 0); });
    },
    /** 往下走的光：灰尘绕着它转，沾不上去 */
    cave({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.4, 5); wash(['#160d20', '#3a1a2e', '#7a2f2c'], -60, 240);
      lens(v, 0.6, () => { for (let n = -6; n < 13; n++) { const x = n * 66 + RN[n + 9] * 30, h = 60 + RN[n + 30] * 80; poly([[x - 30, -400], [x + 30, -400], [x + 22, 0], [x, h], [x - 20, 0]], '#2a1426'); } flat(214, '#4f1f2a'); glow(200, 236, 260, 0.45, '240,110,60'); });
      lens(v, 1, () => { flat(236, '#24121f'); for (let n = 0; n < 8; n++) box(-1500, 116 + n * 15, 1500 + 28 + n * 16, 200, n % 2 ? '#3a2030' : '#452637'); const x = lerp(20, 214, t), y = lerp(74, 168, t); for (const [w, X, f, n] of [['poorman', 268, -1, 0], ['poorwoman', 306, -1, 1], ['man', 164, 1, 2]]) person(w, X, 240, { k: 0.9, face: f, sit: 1, seat: 12, lean: lerp(0.62, 0.14, ramp(s, 3 + n * 0.4, 6)), nod: lerp(0.6, -0.25, ramp(s, 3 + n * 0.4, 6)), h1: [22, -20], h2: [19, -17] }); for (let n = 0; n < 24; n++) { const q = now * 0.6 + n * 0.9, R = 42 + (n % 5) * 7; oval(x + Math.cos(q) * R, y + Math.sin(q) * R * 0.7, 2, 2, 'rgba(210,140,110,.6)'); } bodhi(x, y, now, { c: 'white', r: 15 }); });
    },
    quarrel({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 1.6, 4), c = ramp(s, 3.6, 6), j = (1 - c) * Math.sin(now * 9); S.market(v, now, { shift: 60 });
      lens(v, 1, () => { person('man2', 128, 238, { lean: 0.18 * (1 - c), nod: 0.06 * j, h1: [lerp(36, 12, c), lerp(-70 + j * 7, -40, c)], h2: [lerp(20, 8, c), lerp(-60, -40, c)] }); person('merchant', 272, 238, { face: -1, lean: 0.2 * (1 - c), nod: -0.06 * j, h1: [lerp(38, 12, c), lerp(-64 - j * 7, -40, c)], h2: [lerp(24, 8, c), lerp(-52, -40, c)] }); for (let n = 0; n < 4; n++) if (c < 0.9) { const y = 128 + n * 9; limb([[176 - n * 2 + j * 2, y], [186 - n * 2 + j * 3, y - 3]], `rgba(194,65,60,${0.9 * (1 - c)})`, 3); limb([[224 + n * 2 - j * 2, y], [214 + n * 2 - j * 3, y - 3]], `rgba(194,65,60,${0.9 * (1 - c)})`, 3); } S.mini(20, 236, 1.4, 3); S.mini(364, 236, 1.4, 6); S.mini(392, 238, 1.4, 1); bodhi(200, lerp(20, 160, t), now, { c: 'rose', r: 15 }); });
    },
    poor({ s, now, p }) {
      const v = cam(p, now); S.market(v, now, { poor: 1 });
      lens(v, 1, () => { [['poorman', 96, 1], ['child', 142, 1], ['poorwoman', 282, -1], ['oldman', 322, -1]].forEach(([w, x, f], n) => { const q = ramp(s, 1.2 + n * 0.8, 2.6 + n * 0.8); person(w, x, 240, { k: w === 'child' ? 0.72 : 0.95, face: f, nod: lerp(0.3, -0.05, q), h1: [22, -52], h2: [20, -49] }); const k = w === 'child' ? 0.72 : 0.95, X = lerp(210, x + f * 24 * k, q), Y = lerp(150, 240 - 53 * k, q) - Math.sin(Math.PI * q) * 26; if (q > 0.01) put(X, Y, k, () => { if (n % 2) { oval(0, -5, 12, 7, '#e9b85c'); oval(-2, -7, 8, 3.4, '#f7d98c'); } else S.bowl(0, 2, 0.95, 1); }); }); bodhi(210, 156, now, { c: 'gold', r: 15 }); });
    },
    /** 泥塘：岸上的人怕脏，一个人走下去把孩子举回来 */
    mud({ s, now, p, B }) {
      const v = cam(p, now), t = B.p.go ? ramp(s, 0.2, 6.8) : 0; S.wild(v, now, { time: 'day', sun: [70, 34, 16] });
      lens(v, 1, () => {
        S.crowd(-30, 60, 236, 4, 1.35, now, { rows: 1, o: 2 }); oval(262, 252, 160, 26, '#6f8a4c'); oval(262, 252, 152, 22, '#5e4632'); oval(230, 246, 90, 9, '#7a5c42'); for (let n = 0; n < 9; n++) limb([[330 + n * 10, 246 + (n % 3) * 4], [332 + n * 10 + Math.sin(now + n) * 2, 212 + (n % 4) * 5]], '#6f8a4c', 2.4);
        const out = t < 0.5 ? t * 2 : (1 - t) * 2, x = lerp(96, 246, out), back = t > 0.5, sink = 20 * cl((x - 118) / 40), moving = t > 0.01 && t < 0.99;
        if (!back) { person('child', 278, 272, { k: 0.72, face: -1, h1: [20, -74 - 4 * Math.sin(now * 5)], h2: [14, -72 + 4 * Math.sin(now * 5)] }); }
        person('farmer', x, 238 + sink * 0.9 + 4, { face: back ? -1 : 1, step: moving ? now * 4.4 : null, lean: 0.05, h1: back ? [14, -92] : [22, -50], h2: back ? [6, -92] : [14, -44] }); if (back) person('child', x - 8, 238 + sink * 0.9 - 88, { k: 0.66, face: -1, sit: 1, seat: 8, h1: [16, -26], h2: [14, -24] });
        const y = 252; if (sink > 2 || !back) { shape('#5e4632', () => { g.moveTo(112, y); g.quadraticCurveTo(200, y - 8, 412, y); g.quadraticCurveTo(380, 274, 262, 275); g.quadraticCurveTo(140, 274, 112, y); }); oval(230, 260, 70, 5, '#7a5c42'); }
        if (t > 0.97) for (const [u, w] of [[-6, 0], [5, 1]]) limb([[x + u, 234], [x + u, 240]], '#5e4632', 9); });
    },
    /** 左边干裂的高地，右边长满莲花的泥塘 */
    high({ s, now, p }) {
      const v = cam(p, now), t = p.grow; S.sky('day', v, now, { sun: [80, 30, 17], hills: ['#a8c4b8', '#8fb79a'], y: 200 });
      lens(v, 1, () => { flat(230, '#86a866'); poly([[-1500, 176], [120, 176], [178, 196], [204, 236], [204, 600], [-1500, 600]], '#d8b07a'); poly([[120, 176], [178, 196], [204, 236], [204, 600], [150, 600]], '#b98f5c'); for (let n = 0; n < 12; n++) { const x = -160 + n * 26; limb([[x, 180], [x + 7, 194], [x + 1, 208], [x + 9, 226]], '#a87f50', 1.8); limb([[x + 7, 194], [x + 19, 199]], '#a87f50', 1.6); } curve('#8f7a4c', 3, () => { g.moveTo(44, 177); g.quadraticCurveTo(46, 150, 60, 152); g.quadraticCurveTo(68, 154, 68, 162); }); put(68, 162, 0.9, () => S.lotus(0, 0, 0.9, '#b58a78', '#cba894'), 2.9); limb([[92, 178], [104, 171]], '#8f7a4c', 2.4);
        oval(352, 250, 158, 26, '#6f8a4c'); oval(352, 250, 150, 22, '#5e4632'); oval(330, 246, 90, 8, '#7a5c42'); [[262, 246, 66, 1, 0], [300, 252, 96, 1.2, 1], [340, 246, 74, 1, 2], [378, 254, 104, 1.3, 0], [420, 248, 72, 1, 1], [462, 250, 88, 1.1, 2]].forEach(([x, y, h, k, c], n) => { oval(x + 13, y + 3, 17 * cl(t * 2), 4.4 * cl(t * 2), '#5f9a5a'); lotusUp(x, y, h * ramp(t, n * 0.09, 0.5 + n * 0.09), k, ['#e98a9e', '#7fa3dc', '#f3ead9'][c], ['#fbd3da', '#c3d6f4', '#fffdf6'][c]); }); });
    },
    seeds({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 3, 7); S.sky('day', v, now, { sun: [330, 24, 16], hills: ['#a8c4b8', '#8fb79a'], y: 204 });
      lens(v, 1, () => { cloud(120, 74, 1); cloud(286, 92, 1.1); for (let n = 0; n < 9; n++) { const x = 90 + n * 28 + Math.sin(now * 0.8 + n) * 9, y = 40 + (n % 3) * 18 + Math.sin(now * 1.1 + n * 2) * 6; put(x, y, 1, () => { oval(0, 0, 5, 3.4, '#6f4a30'); oval(-1, -1, 2, 1, '#a87c54'); }, now * 0.7 + n); } box(-1600, 214, 3600, 400, '#8a6646'); box(-1600, 210, 3600, 9, '#7fa866'); for (let n = 0; n < 7; n++) { const x = 92 + n * 36, q = ramp(t, n * 0.07, 0.55 + n * 0.07), h = 40 * q; oval(x, 230, 5.4, 4, '#5a3d2a'); if (q > 0.02) { for (const d of [-1, 1]) curve('#d9c39a', 1.6, () => { g.moveTo(x, 232); g.quadraticCurveTo(x + d * 3, 238, x + d * 9 * q, 234 + 12 * q); }); curve('#5f9a52', 3.4, () => { g.moveTo(x, 228); g.quadraticCurveTo(x - 3, 212 - h * 0.4, x, 212 - h); }); for (const d of [-1, 1]) shape('#6fae5c', () => { g.moveTo(x, 212 - h); g.quadraticCurveTo(x + d * 8 * q, 200 - h, x + d * 19 * q, 206 - h); g.quadraticCurveTo(x + d * 9 * q, 215 - h, x, 212 - h); }); } } });
    },
    dive({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.3, 4.4); wash(['#bfe0d8', '#5fb0bc', '#22688a', '#123a62'], -40, 280);
      lens(v, 1, () => { flat(56, 'rgba(47,130,158,.55)'); for (let n = 0; n < 26; n++) { const x = -400 + n * 50; curve('#e6f6f0', 2.4, () => { g.moveTo(x, 56); g.quadraticCurveTo(x + 13, 50 + Math.sin(now * 1.6 + n) * 3, x + 26, 56); }); } for (let n = 0; n < 5; n++) poly([[70 + n * 60, 56], [92 + n * 60, 56], [60 + n * 70, 300], [10 + n * 70, 300]], 'rgba(230,250,244,.1)'); shape('#c9b184', () => { g.moveTo(-1500, 246); for (let n = 0; n < 30; n++) g.quadraticCurveTo(-1450 + n * 116, 236, -1400 + n * 116, 246); g.lineTo(2000, 600); g.lineTo(-1500, 600); }); for (const [x, k, c] of [[80, 1, '#d9647a'], [330, 1.2, '#e9a53f'], [20, 1.3, '#8a62a8'], [390, 0.9, '#d9647a']]) for (let q = -2; q <= 2; q++) curve(c, 5 * k, () => { g.moveTo(x, 246); g.quadraticCurveTo(x + q * 6 * k, 220, x + q * 11 * k + Math.sin(now + q) * 2, 246 - (38 - Math.abs(q) * 7) * k); }); for (let n = 0; n < 6; n++) { const x = u1(RN[n] + now * 0.03) * 700 - 150, y = 100 + RN[n + 9] * 90; oval(x, y, 9, 4.4, ['#f3b84a', '#f2a0b4'][n % 2]); poly([[x - 8, y], [x - 15, y - 5], [x - 15, y + 5]], ['#f3b84a', '#f2a0b4'][n % 2]); }
        put(236, 240, 1.2, () => { shape('#e9dcc8', () => { g.moveTo(-22, 0); g.quadraticCurveTo(-24, -26, 2, -30); g.quadraticCurveTo(26, -26, 24, 0); }); for (let n = -2; n <= 2; n++) limb([[0, -2], [n * 8, -25 + Math.abs(n) * 3]], '#cdb898', 1.6); oval(1, 0, 24, 7, '#f7eedb'); }); glow(238, 232, 60, 0.95, '255,248,225'); oval(238, 231, 8, 8, '#fffdf2'); oval(236, 228, 2.6, 2.6, '#ffffff');
        const x = lerp(110, 190, t), y = lerp(80, 196, t), r = 2.35; put(x, y, 0.95, () => person('servant', 0, 46, { step: now * 5, h1: [12, -112], h2: [2, -110] }), r); for (let n = 0; n < 6; n++) { const u = u1(n / 6 + now * 0.25); oval(x + 12 + Math.sin(now * 2 + n) * 4, y - u * (y - 58), 2 + n % 3, 2 + n % 3, 'rgba(230,250,248,.75)'); } });
    },
    /** 酒席摆在他面前，他听不见也尝不出 */
    feast({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk' });
      lens(v, 1, () => { S.couch(200, 232, 1.1); person('householder', 194, 232, { sit: 1, seat: 40, nod: 0.24, lean: 0.1, breath: Math.sin(now) * 0.5 }); box(240, 204, 84, 7, '#a8693c', 2); limb([[250, 210], [246, 236]], '#8a5a34', 5); limb([[314, 210], [318, 236]], '#8a5a34', 5); S.bowl(258, 204, 1, 1); oval(286, 199, 14, 6, '#d8a045'); for (let n = 0; n < 5; n++) oval(277 + n * 4.6, 194 - (n % 2) * 4, 4, 4, ['#e8873c', '#c94a68', '#f0b03c'][n % 3]); S.bowl(310, 204, 0.8, 1); for (let n = 0; n < 3; n++) { const u = u1(now * 0.3 + n / 3); oval(258 + Math.sin(u * 6) * 3, 190 - u * 26, 3.4, 5, `rgba(255,250,236,${0.4 * (1 - u)})`); } S.seated('lady2', 100, 246, { h1: [22, -26 - 3 * Math.sin(now * 5)], h2: [15, -20] }); S.harp(116, 236, 0.95); for (let n = 0; n < 5; n++) { const u = u1(n / 5 + now * 0.16), x = lerp(130, 178, u), y = 200 - u * 60 + Math.sin(now * 2 + n) * 4; oval(x, y, 3, 3.6, `rgba(255,226,150,${Math.sin(Math.PI * u)})`); } person('lady3', 362, 238, { face: -1, h1: [26, -58], h2: [20, -54] }); });
    },
    crowd({ now, p }) {
      const v = cam(p, now), q = Math.sin(now * 5); S.market(v, now, { shift: -40 });
      lens(v, 1, () => { person('woman2', 96, 236, { nod: 0.4, h1: [11, -76], h2: [9, -70], breath: q * 0.8 }); person('woman', 164, 240, { h1: [26, -54], h2: [20, -50] }); person('child', 200, 240, { k: 0.66, face: -1, nod: -0.4, h1: [12, -84 + q * 3], h2: [6, -86 - q * 3] }); person('man2', 268, 238, { lean: 0.1, h1: [34, -66 + q * 6], h2: [18, -50] }); person('merchant', 330, 238, { face: -1, lean: 0.08, h1: [30, -60 - q * 6], h2: [16, -46] }); S.mini(20, 236, 1.4, 6); S.mini(390, 236, 1.4, 2); });
    },
    /** 一家人一个个走进空屋子 */
    kin({ now, p }) {
      house(now, p, { back: 0 }); const v = cam(p, now), F = [['lady3', 150, 236, 1], ['householder2', 118, 236, 1], ['yasodhara', 84, 240, 1], ['lady4', 52, 236, 0.86], ['lady', 26, 240, 0.86], ['licchavi3', -4, 236, 0.86], ['licchavi4', -32, 240, 0.86]];
      lens(v, 1, () => { glow(70, 170, 170, 0.5, '255,236,190'); F.forEach(([w, x, y, k], n) => { const q = cl(p.n - n), X = lerp(-300 - n * 20, x, ramp(cl(p.n / (n < 2 ? 2 : 7) * 1.5 - (n < 2 ? n : n - 2) * 0.1), 0, 1)); if (X > -298) person(w, X, y + 8, { k, step: X < x - 2 ? now * 5 + n : null, breath: Math.sin(now + n) * 0.5, h1: n === 0 ? [22, -58] : undefined }); }); });
    },
    ride({ s, now, p }) {
      const v = cam({ ...p }, now), x = lerp(-60, 150, ramp(s, 0, 8)); S.garden(v, now, { pondAt: 290, hall: 1 });
      lens(v, 1, () => { box(-1600, 262, 3600, 400, '#ecd2a0'); for (let n = 0; n < 8; n++) S.lotus(-20 + n * 62, 268, 0.6); S.goldcar(x, 266, 0.86, now, { go: 1, roll: s * 60, light: 0, driver: 'driver2', over: () => bodhi(-18, -58, now, { c: 'gold', r: 14, seat: 0 }) }); });
    },
    orbs({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.6, 4.4); wash(['#101438', '#4a4a86', '#f0a884', '#fbdca6'], -80, 210); lens(v, 0.12, () => S.stars(0.7, now));
      lens(v, 0.4, () => { S.ridge(200, 34, '#6a6a94', 0.011, 1); S.ridge(214, 20, '#54688a', 0.017, 3); }); lens(v, 1, () => { S.river(226, 260, now, 0); for (const [x, y, sun] of [[lerp(200, 292, t), lerp(150, 92, t), 1], [lerp(200, 108, t), lerp(150, 84, t), 0]]) { glow(x, y, 130, 0.75, sun ? '255,214,130' : '214,226,255'); oval(x, y, 24, 24, sun ? '#ffeab0' : '#f7f5ea'); if (!sun) for (const [u, w, r] of [[-7, -5, 4], [6, 4, 5.4], [4, -10, 3]]) oval(x + u, y + w, r, r, '#e0dccb'); for (let n = 0; n < 6; n++) limb([[x - 16 + n * 2, 234 + n * 8], [x + 16 - n * 2, 234 + n * 8]], sun ? 'rgba(255,226,150,.7)' : 'rgba(240,244,255,.6)', 2.4); } S.crowd(130, 270, 228, 8, 0.8, now, { rows: 1 }); });
    },
    plague({ s, now, p }) {
      const v = cam(p, now), w = p.well; S.market(v, now, { time: 'dusk', poor: 1 });
      lens(v, 1, () => { [['sickman', 96, 1], ['poorwoman', 132, 1], ['poorman', 290, -1], ['farmer', 330, -1]].forEach(([k, x, f], n) => { const q = ramp(w, 0.3 + n * 0.1, 0.7 + n * 0.1); person(k, x, 242, { face: f, sit: 1 - q, seat: lerp(12, 14, q), lean: lerp(0.5, 0, q), nod: lerp(0.5, -0.05, q), h1: q > 0.5 ? [16, -54] : [20, -18] }); }); limb([[182, 238], [200, 212], [218, 238]], '#5d3d33', 5); S.blaze(200, 240, 24, 16, now); shape('#b8652f', () => { g.moveTo(176, 200); g.bezierCurveTo(166, 226, 190, 230, 200, 230); g.bezierCurveTo(210, 230, 234, 226, 224, 200); }); oval(200, 200, 25, 6, '#7fb06a'); limb([[175, 200], [225, 200]], '#d98f58', 2.4); const t = ramp(s, 0.2, 2.8), y = lerp(80, 194, t); if (t < 0.99) bodhi(200, y, now, { c: 'green', r: 13 * (1 - 0.4 * t) , seat: 0 }); glow(200, 194, 80 * t, 0.8, '200,240,190'); for (let n = 0; n < 5; n++) { const u = u1(now * 0.28 + n / 5); oval(188 + n * 6 + Math.sin(u * 7) * 5, 190 - u * 60, 5, 6, `rgba(224,246,206,${0.5 * t * (1 - u)})`); } });
    },
    famine({ s, now, p }) {
      const v = cam(p, now), t = p.full; S.sky('pale', v, now, { sun: [310, 34, 19], hills: ['#c9b48a', '#b99f70'], y: 200 });
      lens(v, 1, () => { flat(224, '#d3b07a'); for (let n = 0; n < 18; n++) { const x = -260 + n * 52; limb([[x, 230 + (n % 3) * 12], [x + 12, 238 + (n % 3) * 12], [x + 6, 250 + (n % 3) * 12]], '#b08c58', 2); } limb([[-20, 226], [-14, 160], [-34, 130]], '#8a6a4c', 6); limb([[-14, 170], [8, 140]], '#8a6a4c', 4); limb([[424, 226], [418, 150], [440, 122]], '#8a6a4c', 6); [['oldman', 80, 1], ['poorwoman', 146, 1], ['child', 200, 1], ['farmer', 262, -1], ['woman2', 326, -1]].forEach(([w, x, f], n) => { const k = w === 'child' ? 0.74 : 0.95, q = ramp(t, 0.2 + n * 0.1, 0.55 + n * 0.1); person(w, x, 244, { k, face: f, sit: 1, seat: 12, lean: 0.22, nod: lerp(0.42, 0.1, q), h1: [27, -29], h2: [23, -27] }); const X = x + f * 27 * k, Y = 244 - 26 * k; S.bowl(X, Y, 0.9 * k, q > 0.4); if (q > 0.02 && q < 0.98) mote(lerp(200, X, q), lerp(30, Y - 8, q), 4, '255,230,170'); if (q > 0.6) for (let m = 0; m < 2; m++) { const u = u1(now * 0.3 + m / 2 + n * 0.2); oval(X, Y - 14 - u * 18, 3, 4, `rgba(255,252,240,${0.55 * (1 - u)})`); } }); if (t < 0.9) bodhi(200, 34, now, { c: 'gold', r: 13, a: 1 - t }); });
    },
    armies({ s, now, p }) {
      const v = cam(p, now), c = p.calm; S.wild(v, now, { time: 'dusk' });
      lens(v, 1, () => { for (const f of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const x = 200 + f * (62 + 26 * ramp(c, 0.5, 1) + n * 17 + RN[n + r * 11] * 8), y = 232 + r * 11, k = 2 + r * 0.2, [a, b] = f < 0 ? ['#a8404a', '#8f5a3a'] : ['#2f6b8f', '#94603d'], tilt = ramp(c, 0.45 + RN[n + r] * 0.2, 0.95); box(x - 2.6 * k, y - 13 * k, 5.2 * k, 13 * k, a, 2 * k); oval(x, y - 15.6 * k, 2.6 * k, 2.8 * k, b); const an = -Math.PI / 2 - f * lerp(0.5, 0, tilt), hx = x - f * 3 * k, hy = y - 8 * k, L = lerp(18, 11, tilt) * k; limb([[hx - Math.cos(an) * 6 * k, hy - Math.sin(an) * 6 * k], [hx + Math.cos(an) * L, hy + Math.sin(an) * L]], '#e0c080', 1.6); } for (const x of [40, -30, 360, 430]) S.banner(x, 234, 96, x < 200 ? '#c2413c' : '#3a86ab', now); bodhi(200, lerp(60, 176, ramp(c, 0, 0.5)), now, { c: 'avalokita', r: 18 }); });
    },
    night({ s, now, p }) {
      const v = cam({ ...p, cx: p.cx + s * 6 }, now), x = 110 + s * 12; S.forest(v, now, { time: 'night', deep: 0.6 });
      lens(v, 1, () => { poly([[-600, 262], [1000, 262], [1000, 246], [-600, 246]], '#3a4a70'); bodhi(x + 122, 176, now, { c: 'white', r: 13, seat: 0 }); g.save(); g.translate(x + 110, 252); g.scale(1, 0.2); glow(0, 0, 130, 0.8, '255,240,206'); g.restore(); const st = s < 7.9 ? now * 5 : null; person('woman', x, 254, { step: st, h1: [20, -48], lean: 0.05 }); person('child', x + 42, 256, { k: 0.66, step: st === null ? null : now * 6, h2: [-14, -66] }); });
    },
    fire({ now, p }) {
      const v = cam(p, now), t = p.bloom; wash(['#1a1030', '#4a1f3c', '#a8432c'], -40, 240);
      lens(v, 1, () => { flat(232, '#2a1524'); for (let n = 0; n < 9; n++) limb([[120 + n * 18, 238 - (n % 2) * 6], [152 + n * 16, 230]], '#4a2a24', 7); S.blaze(132, 234, 60, 74, now); S.blaze(268, 234, 60, 80, now + 2); S.blaze(200, 236, 96, 104, now + 1); const y = lerp(210, 158, t); curve('#7fa866', 4, () => { g.moveTo(200, 232); g.quadraticCurveTo(195, (232 + y) / 2, 200, y); }); glow(200, y - 20, 80 * t, 0.7, '255,240,236'); put(200, y + Math.sin(now * 1.2), 0.4 + 2 * t, () => S.lotus(0, 0, 1)); S.blaze(166, 240, 40, 38, now + 3); S.blaze(236, 240, 40, 36, now + 4); });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
