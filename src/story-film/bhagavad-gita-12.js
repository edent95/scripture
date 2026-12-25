// 《薄伽梵歌》第 12 章，「讲成故事」的写法：看过那个可怕的形相以后，阿周那怕自己够不着；黑天一级一级往下讲，讲到他脚边；他攥着的拳头松开了一半。
// 反复回来的两样东西：通到水里的石阶（黑天每讲一级就走下来一级），和阿周那的那只手。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const STAIR = { cx: 215, cy: 150, z: 1, k: 4, foot: 0, up: 1, rank: 0 };
const HAND = { cx: 200, cy: 138, z: 1, one: 0, open: 0, shake: 0.3 };
const START = {
  field: { ...FIELD, blaze: 0, shake: 0 }, fieldA: { ...FIELD, blaze: 1, shake: 1 },
  mist: { f: 1 }, night: { cx: -150, cy: 150, z: 1.4, a: -250, b: 700, help: 0, fog: 1 },
  sea: { cx: 200, cy: 140, z: 0.8, near: 0, up: 0 }, moths: { on: 0 },
  stair: STAIR, stairB: { ...STAIR, k: 3, up: 0.6 }, stairC: { ...STAIR, k: 2, up: 0.4 }, stairD: { ...STAIR, k: 1, foot: 1, up: 0 },
  calf: { on: 0 }, work: { on: 0 }, river: { cx: 150, cy: 180, z: 1.7, d: 0 },
  hand: HAND, handB: { ...HAND, one: 1, z: 1.05 }, heroes: { on: 0 }, lines: { on: 0 },
  walk: { cx: 130, cy: 160, z: 1.2, x: 20, dog: 0, pour: 0, sit: 0 },
  walk2: { cx: 130, cy: 160, z: 1.2, x: 30, gar: 0, mud: 0, eat: 0, push: 0, sleep: 0 },
};
export const BEATS = chain(START, [
  ['那个大得没有边的样子收起来了', 'fieldA', 7, { cx: 205, cy: 140, z: 0.74, blaze: 0, lean: 0.34, nod: 0.5 }],
  ['战车上又只有两个人', 'fieldA', 7, { cx: 208, cy: 164, z: 1.45, lean: 0.3 }],
  ['他先看黑天的手', 'fieldA', 5, { cx: 236, cy: 186, z: 2.9, nod: 0.3 }],
  ['还是那张脸', 'fieldA', 5, { cx: 244, cy: 154, z: 2.9, nod: 0.05, lean: 0.14 }],
  ['他静了一会儿，才敢开口', 'fieldA', 8, { cx: 196, cy: 164, z: 1.75, palm: 0.7, nod: -0.02 }],
  ['还有半句他没说出口', 'fieldA', 6, { cx: 178, cy: 170, z: 2.5, palm: 0, chest: 1, nod: 0.42, lean: 0.2 }],
  ['黑天答得很直接', 'fieldA', 7, { cx: 232, cy: 158, z: 1.85, chest: 0, tell: 1, nod: -0.02, lean: 0.1 }],
  ['他们敬奉的那一位', 'field', 7, { cx: 215, cy: 62, z: 0.92, tell: 1, nod: -0.4, lean: 0 }],
  ['阿周那试着去想', 'mist', 7, { f: 0 }],
  ['一个人远远看见一扇亮着的窗', 'night', 7, { cx: 0, cy: 150, z: 1.05, a: -50 }],
  ['另一个人也在走', 'night', 7, { cx: 565, cy: 170, z: 1.5, b: 600 }],
  ['路上有人摔倒了', 'night', 7, { cx: 540, cy: 184, z: 1.95, b: 566, help: 1 }],
  ['两个人都会到', 'night', 7, { cx: 205, cy: 128, z: 0.82, a: 92, b: 318, fog: 0.25, help: 0 }],
  ['只是，心执着于不显现者的人更加辛苦', 'field', 7, { cx: 246, cy: 156, z: 2.1, tell: 1 }],
  ['阿周那看了看自己', 'field', 6, { cx: 184, cy: 180, z: 2.7, palm: 1, nod: 0.5, lean: 0.2, shake: 1, tell: 0 }],
  ['他说到了一片海', 'sea', 6, { z: 0.62, cy: 120 }],
  ['浪把他托起来', 'sea', 8, { z: 1.7, cy: 168 }],
  ['有一只手伸下来', 'sea', 6, { z: 2, cx: 226, cy: 166, near: 1 }],
  ['对这些心专注于我的人', 'sea', 8, { z: 1.15, cx: 250, cy: 150, up: 1 }],
  ['阿周那听见了那两个字', 'field', 5, { cx: 172, cy: 160, z: 2.3, nod: -0.08, lean: 0.06 }],
  ['就在刚才，他看见两边的人', 'moths', 8, { on: 1 }],
  ['那要怎么做', 'field', 7, { cx: 215, cy: 156, z: 1.45, tell: 1, nod: 0 }],
  ['对面有一匹马叫了一声', 'field', 8, { cx: 365, cy: 134, z: 0.88, tell: 0, nod: 0.12 }],
  ['想一道通到水里的石阶', 'stair', 7, { z: 0.96 }],
  ['黑天往下讲了一级', 'stair', 7, { k: 3, z: 1.12, cx: 222, cy: 122, up: 0.6 }],
  ['像教一头小牛走路', 'calf', 8, { on: 1 }],
  ['要是连这个我也做不到呢', 'stairB', 5, { cx: 118, cy: 176, z: 2.2, up: 0.1 }],
  ['黑天又往下讲了一级', 'stairB', 7, { cx: 205, cy: 156, z: 1.35, k: 2, up: 0.5 }],
  ['有人扫地，有人打水', 'work', 9, { on: 1 }],
  ['要是还不行呢', 'field', 5, { cx: 170, cy: 172, z: 2.4, nod: 0.6, lean: 0.36 }],
  ['黑天替他说了出来', 'stairC', 8, { cx: 170, cy: 162, z: 1.55, k: 1, up: 0.3 }],
  ['最下面那一级，已经在水里了', 'stairC', 6, { cx: 172, cy: 188, z: 1.95, foot: 1, up: 0 }],
  ['黑天却这样排', 'stairD', 9, { rank: 1, z: 0.98 }],
  ['傍晚的河边', 'river', 7, { d: 0.12 }],
  ['灯漂走了', 'river', 8, { d: 0.72, cx: 300, cy: 176, z: 1.45 }],
  ['平静随即到来', 'river', 7, { d: 1, cx: 250, cy: 140, z: 0.8 }],
  ['他松开了一根手指', 'hand', 7, { one: 1, z: 1.12 }],
  ['他喜爱的是什么样的人', 'field', 6, { cx: 214, cy: 142, z: 1.05, tell: 1, near: 1, nod: 0 }],
  ['阿周那先想到国王', 'heroes', 7, { on: 1 }],
  ['这个人背着一个布包', 'walk', 7, { x: 130, cx: 160, z: 1.15 }],
  ['一条狗冲着他叫', 'walk', 7, { x: 232, cx: 250, cy: 184, z: 2, dog: 1 }],
  ['一个孩子打翻了水罐', 'walk', 7, { x: 432, cx: 456, cy: 176, z: 1.85, pour: 1, dog: 0 }],
  ['后来他在树下坐着', 'walk', 7, { x: 690, cx: 705, cy: 162, z: 1.5, sit: 1, pour: 0 }],
  ['连欢喜也在里面', 'field', 6, { cx: 204, cy: 160, z: 1.7, palm: 0.8, nod: -0.1 }],
  ['他只说：', 'field', 5, { cx: 250, cy: 156, z: 2.3, palm: 0, aura: 0.4 }],
  ['有人给他挂上花环', 'walk2', 7, { x: 122, cx: 146, cy: 172, z: 1.7, gar: 1 }],
  ['有人骂他是骗子', 'walk2', 7, { x: 392, cx: 440, cy: 166, z: 1.4, mud: 1 }],
  ['花环，路上被一头牛吃掉了', 'walk2', 7, { x: 640, cx: 676, cy: 172, z: 1.75, eat: 1, gar: 0 }],
  ['对敌人和朋友一样，对荣誉和羞辱一样', 'walk2', 7, { x: 930, cx: 930, cy: 156, z: 1.2, mud: 0 }],
  ['有一辆牛车陷在泥里', 'walk2', 8, { x: 1196, cx: 1290, cy: 168, z: 1.25, push: 1 }],
  ['太阳晒着他', 'walk2', 9, { x: 1860, cx: 1860, cy: 156, z: 1.25 }],
  ['晚上他睡在树下', 'walk2', 7, { x: 2150, cx: 2150, cy: 160, z: 1.3, sleep: 1 }],
  ['看左边，是他的兄弟', 'lines', 9, { on: 1 }],
  ['他做不到。', 'field', 6, { cx: 205, cy: 146, z: 0.8, nod: 0.45, lean: 0.24 }],
  ['黑天给这番话起了个名字', 'field', 7, { cx: 246, cy: 158, z: 2.1, tell: 1, aura: 0.6, nod: 0, lean: 0.1 }],
  ['在心里把那道石阶又数了一遍', 'stairD', 7, { z: 1.18, cx: 238, cy: 142, rank: 1 }],
  ['他看了一眼脚边的弓', 'field', 6, { cx: 214, cy: 198, z: 2.8, nod: 0.4 }],
  ['最下面那一级，是放下输赢', 'handB', 7, { open: 0.66, z: 1.15 }],
  ['张开了一半', 'handB', 5, { shake: 1, z: 1.45, cy: 124 }],
  ['他盯着这只手', 'field', 7, { cx: 184, cy: 172, z: 2.3, palm: 1, nod: 0.5, lean: 0.18, shake: 1 }],
]);

const EXTRA = {
  walker: { skin: '#9c6440', hair: '#2a2024', top: null, edge: '#efe2c0', cloth: '#ecd9a8', shade: '#c9b27e', sash: '#7d8f5a', bun: 1, robe: 1 },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, heldBow, blaze, oil, tree, hut, soldier, banner, tusker, cam, stars, ridge, flat } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], cl(k)))).join(',')})`;

  /** 战车：刚收起来的光（blaze）、发抖的手（shake）、跑出去的心（那一刻才有） */
  const field = (o) => {
    const { s, now, p, B } = o, j = p.shake * Math.sin(now * 23) * 0.05, away = B.at.startsWith('对面有一匹马');
    const q = { ...p, palm: p.palm > 0.2 ? p.palm + j : p.palm, chest: p.chest > 0.2 ? p.chest + j * 0.5 : p.chest };
    S.field({ ...o, p: q }, { on: () => {
      if (p.blaze > 0.02) {
        glow(262, 160, 420, p.blaze, '255,244,214'); glow(262, 160, 170, p.blaze, '255,255,250');
        for (let n = 0; n < 34; n++) { const t = RN[n] * TAU, r = 30 + (1 - p.blaze) * (120 + RN[n + 40] * 260); oval(262 + Math.cos(t) * r, 160 + Math.sin(t) * r * 0.8, 2, 2, `rgba(255,250,226,${p.blaze})`); }
      }
      if (away) {
        // 叫起来的马，和站在对面的老师；一点光跑过去，拉回来，又跑过去
        const cry = ramp(s, 0.5, 0.9) * (1 - ramp(s, 2, 2.6));
        put(478, 222, 0.92, () => steed(0, 0, 1, now * (1 + cry * 6), '#6d4038', '#55302c'), -0.1 * cry, -1);
        for (let n = 0; n < 3; n++) limb([[420 - n * 7, 142 - n * 5], [412 - n * 9, 136 - n * 7]], `rgba(255,236,190,${cry})`, 2.4);
        box(534, 222, 44, 9, '#5a2f28', 2); person('drona', 556, 222, { k: 0.86, face: -1 }); banner(578, 222, 118, '#e07a62', now, p.wind);
        const a = [176, 182], h = [436, 160], d = [552, 160], out = ramp(s, 0.9, 1.9) - ramp(s, 2.7, 3.8), two = ramp(s, 4.3, 5.7);
        const at = (u, w) => { const to = two > 0 ? d : h, k = two > 0 ? cl(two - w) : cl(out - w * Math.sign(out)); return [lerp(a[0], to[0], k), lerp(a[1], to[1], k) - Math.sin(k * Math.PI) * 62]; };
        for (let n = 9; n >= 0; n--) { const [x, y] = at(0, n * 0.022); oval(x, y, 5 - n * 0.4, 5 - n * 0.4, `rgba(255,238,180,${1 - n * 0.09})`); if (!n) glow(x, y, 34, 0.9); }
      }
    } });
  };

  /** 石阶：第 4 级在最上面，第 1 级在水里 */
  const STEP = [null, [170, 206], [243, 160], [296, 122], [352, 84]];
  const stair = ({ s, now, p }) => {
    const v = cam(p, now), W = 198;
    wash(['#33306a', '#8a5f8e', '#eaa67e', '#ffe0ac']);
    lens(v, 0.15, () => { glow(372, 60, 210, 0.9, '255,236,190'); }); lens(v, 0.3, () => ridge(192, 26, '#8b6590', 0.011, 2));
    lens(v, 0.55, () => { for (const [x, k] of [[-60, 1], [40, 0.7], [-190, 1.2], [-330, 0.9]]) put(x, 198, k, () => { poly([[-24, 0], [-22, -34], [-12, -62], [0, -78], [12, -62], [22, -34], [24, 0]], '#7a5384'); limb([[0, -78], [0, -90]], '#7a5384', 3); }); });
    lens(v, 1, () => {
      box(-1700, W, 3800, 900, '#3f7195');
      // 石阶（背面先铺一整块，再一级一级）
      const T = [[322, 1900, 84, '#d9b48c'], [270, 322, 122, '#cda47e'], [216, 270, 160, '#bf9371'], [120, 216, 206, '#a58370']];
      T.forEach(([x0, x1, y, c], i) => { box(x0, y, x1 - x0 + 1, 900, c); box(x0, y, x1 - x0 + 1, 6, ['#f3dbb0', '#ecd0a4', '#e2c296', '#cfb090'][i]); for (let n = 1; n < 7; n++) limb([[x0 + 5, y + 6 + n * 17], [Math.min(x1, x0 + 400) - 4, y + 6 + n * 17]], 'rgba(90,50,60,.16)', 1.6); });
      for (let n = 0; n < 4; n++) { const L4 = 4 - n, [x0, x1, y] = T[n]; let a = Math.max(0, 1 - Math.abs(p.k - L4) * 1.6) * 0.9; if (p.rank > 0.01) a = ramp(s, 1 + n * 1.35, 2 + n * 1.35) * (0.25 + n * 0.25) + (n === 3 ? 0.15 * Math.sin(now * 2) * ramp(s, 5.5, 6) : 0); if (a > 0.02) { const e = Math.min(x1, x0 + 130); box(x0, y, x1 - x0 + 1, 6, `rgba(255,246,206,${cl(a)})`); glow((x0 + e) / 2, y, 62, a * 0.85, '255,240,180'); } }
      // 黑天：讲一级，走下来一级
      const f = Math.floor(p.k), k = cl(p.k - f), A = STEP[cl(f, 1, 4)], B = STEP[cl(f + 1, 1, 4)], kx = lerp(A[0], B[0], k) + (p.k < 1.5 ? (1 - cl(p.k - 1, 0, 0.5) * 2) * 22 : 0), ky = lerp(A[1], B[1], ramp(k, 0.25, 0.75)), mv = k > 0.03 && k < 0.97;
      person('krishna', kx, ky, { k: 0.86, face: -1, lean: 0.08 + 0.12 * (4 - p.k) / 3, nod: 0.16, step: mv ? k * 6.3 : null, h1: [lerp(24, 34, (4 - p.k) / 3), -50], breath: Math.sin(now * 1.4) * 0.5, rim: 0.75 });
      // 水里的人
      const m = ramp(p.foot, 0.1, 0.9), ax = lerp(96, 148, m), ay = lerp(250, 206, m) + (1 - m) * Math.sin(now * 1.3) * 1.2;
      for (let n = 0; n < 3; n++) { const u = mod(now * 0.25 + n / 3); g.beginPath(); g.ellipse(ax, W + 2, 14 + u * 42, 2.5 + u * 5, 0, 0, TAU); g.strokeStyle = `rgba(226,240,246,${0.5 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); }
      person('arjuna', ax, ay, { k: 0.9, lean: 0.04 + 0.1 * p.up, nod: lerp(0.32, -0.42, p.up) * (1 - m * 0.6), step: m > 0.03 && m < 0.97 ? m * 6 : null, h1: p.up > 0.05 ? [lerp(9, 34, p.up), lerp(-46, -108, p.up)] : null, breath: Math.sin(now * 1.5) * 0.6 });
      poly([[-1700, W], [216, W], [216, 1100], [-1700, 1100]], 'rgba(52,104,146,.56)'); limb([[-1700, W], [216, W]], 'rgba(230,240,240,.5)', 1.6);
      for (let n = 0; n < 26; n++) { const x = -420 + RN[n] * 610 + Math.sin(now * 0.7 + n) * 6, y = 206 + RN[n + 30] * 90; limb([[x, y], [x + 12 + RN[n + 60] * 22, y]], `rgba(255,222,176,${0.16 + 0.2 * RN[n + 9]})`, 1.7); }
    });
  };

  /** 走路的人：背上一个布包 */
  const bundle = (x, y) => { oval(x, y, 14, 10.5, '#8a527c'); oval(x - 1, y + 2, 11, 7, '#9a6189'); limb([[x - 11, y - 9], [x, y - 10], [x + 10, y - 8]], '#6d3f63', 4.6); oval(x, y - 10, 4.4, 3.8, '#55304e'); };
  const walker = (x, y, o = {}, who = 'walker', pack = 1) => { const f = o.face ?? 1, sit = o.sit ?? 0; if (pack) { const by = y - lerp(72, 38, sit), bx = x - f * lerp(13, 16, sit); limb([[bx, by - 10], [x + f * 7, by - 6]], '#6d3f63', 3.4); bundle(bx, by); } person(who, x, y, { k: 1, ...o }); };
  const cow = (x, y, k, now, f, c, d, dip = 0) => put(x, y, k, () => { for (const [u, q] of [[-20, d], [16, d], [-14, c], [22, c]]) limb([[u, -22], [u, -2]], q, 7); limb([[-29, -40], [-35, -26], [-34 + Math.sin(now * 2) * 3, -12]], d, 3); oval(-2, -36, 31, 15, c); oval(-10, -48, 9, 6, c); const hx = 36, hy = -44 + dip * 10; limb([[22, -40], [hx, hy]], c, 12); oval(hx + 3, hy, 11, 8, c, 0.35); oval(hx + 11, hy + 4 + Math.sin(now * 6) * dip, 5, 4.4, '#d9a48e'); limb([[hx - 2, hy - 7], [hx - 7, hy - 17]], '#7a5a40', 3); limb([[hx + 4, hy - 7], [hx + 6, hy - 18]], '#7a5a40', 3); oval(hx - 6, hy - 2, 5, 2.6, d, 0.5); }, 0, f);
  const pot = (x, y, k, c = '#c2713f', rot = 0) => put(x, y, k, () => { oval(0, -10, 11, 10, c); box(-5, -23, 10, 6, c); limb([[-7, -23], [7, -23]], '#f0b451', 2.4); limb([[-9, -12], [9, -12]], '#8f4a2c', 1.6); }, rot);
  const land = (now, v, sky, hill, ground, x0 = -1700, w = 4000) => { wash(sky); lens(v, 0.12, () => { for (const [x, y, q] of [[60, 60, 56], [250, 84, 44], [420, 52, 66], [-70, 92, 50]]) { oval(x + Math.sin(now * 0.05 + x) * 12, y, q, 6, 'rgba(255,250,236,.4)'); oval(x + 18, y + 6, q * 0.6, 4, 'rgba(255,250,236,.4)'); } }); lens(v, 0.3, () => ridge(194, 28, hill, 0.012, 2)); lens(v, 1, () => { box(x0, 226, w, 900, ground); }); };

  return {
    field, fieldA: field, stair, stairB: stair, stairC: stair, stairD: stair,
    /** 他试着去想没有样子的那一位：先是雾，雾也散了，只剩他自己坐着 */
    mist({ now, p }) {
      const v = { cx: 200, cy: 150, z: lerp(2, 1.3, 1 - p.f) }; wash(['#5f6590', '#9a9cbc', '#d3cbd4', '#e9ddd6']);
      lens(v, 1, () => { oval(200, 232, 74, 9, 'rgba(90,84,120,.3)'); person('arjuna', 200, 230, { sit: 1, seat: 11, legs: 'cross', nod: -0.1 - 0.2 * (1 - p.f), breath: Math.sin(now * 1.3) * 0.7, h1: [22, -26], h2: [15, -23] }); });
      lens(v, 1.25, () => { for (let n = 0; n < 16; n++) { const x = -160 + ((n * 97 + now * 9) % 720), y = 70 + RN[n] * 170; glow(x + (x - 200) * (1 - p.f) * 0.8, y, 100 + RN[n + 20] * 60, 0.12 + 0.75 * p.f, '246,244,250'); } for (let n = 0; n < 9; n++) { const x = -200 + ((n * 131 + now * 12) % 800); oval(x, 150 + (n % 5) * 22, 60 + RN[n] * 50, 3.4, 'rgba(255,255,255,.34)'); } });
    },
    /** 夜里两个人往同一座房子走：左边的看得见窗，右边的在雾里 */
    night({ now, p }) {
      const v = cam(p, now), Y = (x) => 232 - 46 * Math.exp(-(((x - 205) / 150) ** 2));
      wash(['#0f1236', '#232a5c', '#4a4a80']); lens(v, 0.15, () => stars(0.9, now)); lens(v, 0.35, () => ridge(206, 34, '#1f2450', 0.012, 3));
      lens(v, 1, () => {
        const q = [[-1700, 1000]]; for (let x = -1700; x <= 2100; x += 20) q.push([x, Y(x)]); q.push([2100, 1000]); poly(q, '#2a3358'); const r = []; for (let x = -1700; x <= 2100; x += 20) r.push([x, Y(x) + 7]); limb(r, '#4d5480', 7);
        for (const [x, k] of [[-330, 1.2], [-160, 0.9], [340, 0.8], [470, 1.3], [720, 1.1], [860, 1.4]]) tree(x, Y(x) + 3, k, '#26405a', '#1e3350');
        // 房子和窗
        glow(205, 152, 150, 0.85, '255,206,120'); put(205, Y(205) + 2, 1.2, () => { box(-30, -36, 60, 38, '#7a5048'); poly([[-40, -34], [0, -66], [40, -34]], '#4a3040'); box(-20, -27, 15, 15, '#ffe19a'); limb([[-12.5, -27], [-12.5, -12]], '#7a5048', 2); limb([[-20, -19.5], [-5, -19.5]], '#7a5048', 2); box(8, -25, 14, 27, '#ffcf80'); });
        const mist = (n0, n1, a) => { for (let n = n0; n < n1; n++) { const x = 400 + ((n * 83 + now * 7) % 760); glow(x, 120 + RN[n] * 110, 92 + RN[n + 12] * 50, p.fog * a * ramp(x, 390, 490), '196,202,226'); } }; mist(0, 12, 0.5);
        person('farmer', p.a, Y(p.a) + 6, { k: 0.95, step: p.a * 0.11, h1: [18, -44], rim: 0.25, rimC: '255,214,140' });
        const h = p.help;
        // 摔倒的人被扶起来
        person('woman', lerp(530, 526, h), Y(530) + 6, { k: 0.9, face: 1, sit: 1 - ramp(h, 0.45, 1), seat: lerp(8, 12, h), lean: lerp(0.5, 0.12, h), nod: lerp(0.3, 0, h), h1: [lerp(24, 27, h), lerp(-14, -50, h)] });
        person('monk', p.b, Y(p.b) + 6, { k: 0.98, face: -1, step: h > 0.05 ? null : p.b * 0.11, lean: 0.5 * Math.sin(Math.PI * cl(h * 0.8)), h1: h > 0.05 ? [lerp(16, 30, ramp(h, 0, 0.4)), lerp(-40, -48, h)] : null });
        mist(12, 17, 0.22);
      });
    },
    /** 看不见岸的海；一条小船过来，一只手伸下来 */
    sea({ now, p }) {
      const v = cam(p, now), w = (u, k) => 196 + k * 17 + Math.sin(u * 0.022 + now * 1.3 + k * 1.7) * lerp(15, 5, p.near) + Math.sin(u * 0.051 - now * 1.0 + k) * lerp(6, 2.5, p.near);
      const wave = (k, c, e) => { const q = []; for (let u = -1500; u <= 1900; u += 14) q.push([u, w(u, k)]); poly([[-1500, 1100], ...q, [1900, 1100]], c); limb(q, e, 2); };
      wash(['#0a0d26', '#1c2350', '#41406f']); lens(v, 0.12, () => { for (let n = 0; n < 9; n++) { const x = -260 + n * 120 + Math.sin(now * 0.1 + n) * 20; oval(x, 40 + (n % 3) * 22, 90, 17, n % 2 ? '#262a56' : '#2e3160'); } glow(330, 100, 190, 0.5 * p.near, '255,222,160'); });
      lens(v, 0.5, () => { wave(-1.4, '#1d2a58', '#33437a'); });
      lens(v, 1, () => {
        wave(0, '#23386d', '#4c68a4');
        const mx = 205, my = w(mx, 1.2) - 8 * p.near, n = p.near, up = ramp(p.up, 0.25, 0.95), bx = lerp(640, 300, n), by = w(bx, 1.2) - 5, tx = bx + 28, ty = by + 2;
        const x = lerp(mx, tx, up), y = lerp(my + 70, ty, up) - Math.sin(up * Math.PI) * 26, wave2 = Math.sin(now * 3.2);
        const boat = () => { limb([[bx + 58, by - 14], [bx + 58, by - 66]], '#d8a045', 3); oil(bx + 55, by - 64, 1.3, now); poly([[bx - 66, by - 17], [bx + 66, by - 17], [bx + 46, by + 16], [bx - 44, by + 16]], '#8a4f35'); limb([[bx - 66, by - 17], [bx + 66, by - 17]], '#f4cf7d', 3.4); limb([[bx - 55, by - 2], [bx + 55, by - 2]], '#6f3c2a', 2.4); };
        const kx = bx - 36, le = lerp(0.82, 0.08, up), kr = () => person('krishna', kx, by, { k: 0.92, face: -1, sit: 1, seat: 16, lean: le, nod: 0.12, h1: [lerp(44, 22, up), lerp(-26, -34, up)], h2: [16, -30], rim: 0.45 });
        const man = () => person('man', x, y, { k: 0.95, face: up > 0.6 ? -1 : 1, sit: ramp(up, 0.5, 0.95), seat: 14, lean: lerp(0.1, 0.2, up), nod: lerp(-0.35, 0.1, up), h1: n > 0.6 && up < 0.5 ? [(kx - 40 - x) / 0.95, (by - 24 - y) / 0.95] : up > 0.5 ? null : [lerp(26, 20, n), -92 - wave2 * 12], h2: up > 0.5 ? null : [-20, -86 + wave2 * 12] });
        if (up > 0.45) { kr(); man(); boat(); } else { if (n > 0.02) { boat(); kr(); } man(); }
        if (n > 0.5 && up < 0.3) glow(kx - 40, by - 24, 26, 0.5 * n, '255,240,200');
        wave(1.2, 'rgba(28,48,98,.93)', '#6c88c0'); wave(2.6, '#17274f', '#3d558c'); wave(4.2, '#101c3d', '#2c4070');
        for (let m = 0; m < 14; m++) { const u = mod(now * 0.6 + RN[m]), a = 205 + (RN[m + 20] - 0.5) * 120; oval(a, w(a, 1.2) - Math.sin(Math.PI * u) * 16, 1.8, 1.8, `rgba(214,230,250,${0.7 * (1 - u) * (1 - up)})`); }
      });
    },
    /** 他刚才看见的：两边的人像飞蛾一样往火里去 */
    moths({ s, now }) {
      const v = { cx: 200, cy: 146, z: lerp(1.25, 0.86, ramp(s, 0, 6)) }; wash(['#12081c', '#3a1426', '#7a2c28']);
      lens(v, 0.4, () => ridge(206, 30, '#2a1022', 0.012, 1));
      lens(v, 1, () => {
        flat(226, '#2a1420'); glow(200, 150, 330, 0.5, '255,120,60');
        for (const e of [-1, 1]) for (let n = 0; n < 22; n++) { const u = mod(now * 0.075 + n / 22 + RN[n] * 0.02), x = 200 + e * lerp(560, 66, u), r = n % 3; soldier(x, 236 + r * 9 - Math.abs(Math.sin(now * 7 + n)) * 3, 2.5, e < 0 ? '#35507f' : '#7d3340', '#c69a74'); }
        for (const [q, c] of [[1, '#c8401f'], [0.8, '#ea6a26'], [0.58, '#f7a040'], [0.34, '#ffe09a']]) for (let n = 0; n < 7; n++) { const e = n - 3, x = 200 + e * 27 * (0.6 + q * 0.4), h = (182 - Math.abs(e) * 34) * q * (0.86 + 0.14 * Math.sin(now * (3 + n * 0.4) + n * 2)), b = 30 * (0.5 + q * 0.5), m = Math.sin(now * 2.6 + n) * 9 * q; g.beginPath(); g.moveTo(x - b, 252); g.bezierCurveTo(x - b * 1.25, 252 - h * 0.4, x - b * 0.1 + m, 252 - h * 0.55, x + m, 252 - h); g.bezierCurveTo(x + b * 0.5 + m, 252 - h * 0.6, x + b * 1.3, 252 - h * 0.35, x + b, 252); g.closePath(); g.fillStyle = c; g.fill(); }
        for (let n = 0; n < 24; n++) { const u = mod(now * 0.13 + RN[n]), t = RN[n + 30] * TAU + u * 5, r = lerp(210, 14, u), x = 200 + Math.cos(t) * r, y = 128 + Math.sin(t) * r * 0.55, f = Math.abs(Math.sin(now * 16 + n)); fade(1 - ramp(u, 0.86, 1), () => { oval(x - 3.4, y, 4.4, 1 + f * 3.4, '#f1d9b0', 0.5); oval(x + 3.4, y, 4.4, 1 + f * 3.4, '#f1d9b0', -0.5); oval(x, y, 1.3, 3, '#6a4630'); }); }
      });
    },
    /** 小牛跑开，牵回来，又跑开，又牵回来 */
    calf({ s, now }) {
      const v = { cx: 206, cy: 168, z: lerp(1.6, 1.35, ramp(s, 0, 3)) }, run = ramp(s, 0.7, 1.7) - ramp(s, 2.1, 3.5) + ramp(s, 4.1, 5) - ramp(s, 5.4, 6.9), d = ramp(s + 0.12, 0.7, 1.7) - ramp(s + 0.12, 2.1, 3.5) + ramp(s + 0.12, 4.1, 5) - ramp(s + 0.12, 5.4, 6.9) - run, on = Math.abs(d) > 0.004;
      land(now, v, ['#5f93b8', '#a9cfc4', '#f6e3b2'], '#86ab94', '#7d9f5c');
      lens(v, 1, () => {
        for (let n = 0; n < 60; n++) { const x = -300 + RN[n] * 1000, y = 234 + RN[n + 60] * 70; limb([[x, y], [x + 2, y - 7]], '#96b86c', 2); } tree(60, 230, 1.4, '#4f8a58', '#3e7448'); hut(400, 230, 1);
        const x = 236 + run * 74, hop = on ? Math.abs(Math.sin(now * 11)) * 5 : 0, pull = d < -0.004 ? 1 : 0; oval(x, 236, 30, 4, 'rgba(50,70,40,.3)'); oval(152, 236, 24, 4, 'rgba(50,70,40,.3)');
        const px = 152 + 31, py = 236 - 47; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo((px + x) / 2, py + 34 - run * 32, x + 14, 236 - 31 - hop); g.strokeStyle = '#8a5a34'; g.lineWidth = 2.6; g.stroke();
        person('farmer', 152, 236, { lean: 0.04 - 0.24 * pull + 0.22 * run * (1 - pull), h1: [31, -47], h2: [26, -43], nod: 0.12 });
        cow(x, 236 - hop, 0.72, now, d > 0.004 || run > 0.6 && !pull ? 1 : -1, '#e8d8c0', '#cbb698');
      });
    },
    /** 扫地、打水、点灯：平常的活，镜头一个一个看过去 */
    work({ s, now }) {
      const v = { cx: lerp(80, 560, ramp(s, 0.8, 7.6)), cy: 164, z: 1.4 }; wash(['#4a4a80', '#b07a8c', '#f3b98a', '#ffe2b4']); lens(v, 0.3, () => ridge(196, 26, '#9a6f86', 0.012, 3));
      lens(v, 1, () => {
        box(-1700, 226, 4000, 900, '#a87a5c'); for (let n = -14; n < 30; n++) limb([[n * 60, 228], [n * 60 - 30, 330]], '#97694f', 2); box(-1700, 176, 4000, 50, '#c08e6a'); box(-1700, 172, 4000, 7, '#dcb084'); for (let n = -14; n < 30; n++) box(n * 70, 190, 44, 26, '#b28060', 3);
        // 扫地
        const w = Math.sin(now * 2.6); person('woman', 78, 236, { lean: 0.34, nod: 0.25, h1: [36 + w * 4, -36], h2: [30 + w * 3, -44] }); limb([[106 + w * 3, 184], [124 + w * 12, 226]], '#a0703f', 3.4); poly([[119 + w * 11, 218], [128 + w * 12, 216], [138 + w * 16, 236], [112 + w * 16, 236]], '#dcb35c'); for (let n = 0; n < 7; n++) { const u = mod(now * 0.6 + n / 7); oval(140 + u * 46, 234 - Math.sin(Math.PI * u) * 10 + (n % 2) * 3, 3, 1.7, `rgba(150,92,50,${1 - u})`); }
        // 打水
        box(306, 206, 66, 30, '#8a6a68', 3); box(300, 200, 78, 9, '#a98680', 3); limb([[308, 202], [308, 134]], '#7a4c34', 5); limb([[370, 202], [370, 134]], '#7a4c34', 5); limb([[302, 136], [376, 136]], '#7a4c34', 6); const b = 0.5 + 0.5 * Math.sin(now * 1.5); limb([[339, 138], [339, 176 + b * 20]], '#e8d3a0', 2); if (b < 0.9) { g.save(); g.beginPath(); g.rect(290, 60, 100, 141); g.clip(); pot(339, 200 + b * 24, 0.8); g.restore(); } limb([[339, 138], [298, 172 + b * 10]], '#e8d3a0', 2); person('man', 268, 236, { lean: -0.06 + b * 0.16, h1: [30, -62 + b * 10], h2: [26, -52 + b * 8] }); pot(228, 236, 1.1, '#b5613a');
        // 点灯
        put(612, 236, 1, () => { box(-34, -78, 68, 78, '#d9b48c'); poly([[-40, -76], [-24, -112], [0, -134], [24, -112], [40, -76]], '#c0896a'); limb([[0, -134], [0, -146]], '#f4cf7d', 3); box(-20, -58, 40, 58, '#6a3f48', 16); glow(0, -30, 60, 0.95 * ramp(s, 6.2, 7.4) + 0.12); box(-40, -8, 80, 8, '#e8c79a'); });
        const lit = ramp(s, 6, 6.8); oil(598, 226, 1.25, now, lit); person('priest', 556, 236, { lean: 0.26, nod: 0.12, h1: [36, -38], h2: [14, -40] }); if (lit < 1) { limb([[590, 199], [602, 210]], '#c9975a', 2.4); oval(603, 208, 2.6, 4, '#ffdf90'); }
      });
    },
    /** 傍晚的河：一个女人把灯推出去，灯自己漂走 */
    river({ now, p }) {
      const v = cam(p, now), W = 226, d = p.d, lx = lerp(158, 440, d), ly = W + 3 + Math.sin(now * 1.2) * (1.4 - d);
      wash(['#1b1d4a', '#5b3f78', '#c9707a', '#f3b083'], -140, 210); lens(v, 0.15, () => stars(0.5, now)); lens(v, 0.4, () => { ridge(206, 22, '#4a3666', 0.012, 4); }); lens(v, 0.6, () => { for (let n = 0; n < 12; n++) tree(-420 + n * 108 + RN[n] * 40, 212, 0.45 + RN[n + 9] * 0.25, '#3c3058', '#332850'); });
      lens(v, 1, () => {
        const q = g.createLinearGradient(0, W - 14, 0, 360); q.addColorStop(0, '#c98088'); q.addColorStop(0.35, '#7a5686'); q.addColorStop(1, '#2c2a5c'); g.fillStyle = q; g.fillRect(-1700, W - 14, 3800, 900);
        for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1150 + Math.sin(now * 0.4 + n) * 5, y = 222 + RN[n + 40] * 90; limb([[x, y], [x + 14 + RN[n + 80] * 28, y]], `rgba(255,214,190,${0.1 + 0.16 * RN[n + 11]})`, 1.6); }
        for (const [x, y, k] of [[520, 220, 0.55], [600, 224, 0.6], [360, 217, 0.4], [700, 219, 0.5]]) oil(x + Math.sin(now * 0.2 + x) * 5, y, k, now + x);
        for (let n = 0; n < 6; n++) { const w = (11 - n) * (0.8 + 0.2 * Math.sin(now * 2 + n)); limb([[lx - w, ly + 9 + n * 6], [lx + w, ly + 9 + n * 6]], `rgba(255,220,140,${0.6 - n * 0.09})`, 2); }
        oval(lx, ly + 1, 17, 4, '#3f7d57'); limb([[lx - 17, ly + 1], [lx + 20, ly]], '#6cb07c', 1.4); oil(lx, ly, 1.05, now);
        // 河边的石阶和她
        box(-1700, 214, 1816, 900, '#6e4f6c'); box(-1700, 214, 1816, 5, '#a97c86'); box(110, 230, 26, 800, '#5d4262'); box(110, 230, 26, 4, '#94697c');
        const push = 1 - ramp(d, 0.1, 0.22); person('woman2', 96, 214, { sit: 1, seat: 10, legs: 'cross', lean: lerp(0.08, 0.62, push), nod: lerp(0.05, 0.2, push), h1: [lerp(27, 47, push), lerp(-15, -7, push)], h2: [lerp(20, 42, push), lerp(-15, -6, push)], breath: Math.sin(now * 1.1) * 0.6, rim: 0.35 * push, rimC: '255,206,130' });
      });
    },
    /** 那只手，掌心朝着自己：四根手指一根一根松开。one 食指松开，open 全都松开多少 */
    hand: (o) => hand(o), handB: (o) => hand(o),
    /** 他先想到的：骑象的国王、打胜仗的人，走过去了 */
    heroes({ s, now }) {
      const v = { cx: 200, cy: 150, z: 1.12 }, x = lerp(-10, 150, s / 7); land(now, v, ['#7a5a92', '#d98a86', '#ffd9a0'], '#a87490', '#b98660');
      lens(v, 1, () => {
        for (let n = 0; n < 5; n++) banner(-150 + n * 100, 226, 120, n % 2 ? '#d9583b' : '#e0a040', now); 
        put(x + 40, 236 - Math.abs(Math.sin(now * 2)) * 2, 1.75, () => { tusker(0, 0, 1, '#6d6a86', 1); }); person('king2', x + 36, 142 - Math.abs(Math.sin(now * 2)) * 2, { k: 0.95, sit: 1, seat: 12, h1: [28, -40] });
        const wx = x + 190; person('king', wx, 240, { k: 1.08, step: now * 5, h1: [26, -56] }); heldBow(wx + 28, 180, 92); person('smith', x - 60, 240, { step: now * 5 + 1, h1: [22, -58] }); limb([[x - 38, 250], [x - 38, 108]], '#d8b777', 3); poly([[x - 43, 110], [x - 38, 92], [x - 33, 110]], '#dfe6ee');
        for (let n = 0; n < 8; n++) { const u = mod(now * 0.4 + n / 8); oval(x - 90 + n * 44, 243 - u * 10, 10 + u * 12, 4 + u * 4, `rgba(236,196,150,${0.35 * (1 - u)})`); }
      });
    },
    /** 走路的人的一天：狗、孩子、树下的鸟 */
    walk({ s, now, p, B }) {
      const v = cam(p, now); land(now, v, ['#6d9fc4', '#b9d6cc', '#f8e6bd'], '#8fb0a2', '#b99a6c');
      lens(v, 1, () => {
        for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1300, y = 238 + RN[n + 60] * 60; limb([[x, y], [x + 10, y]], '#a78758', 2); }
        hut(20, 228, 1.4); hut(330, 228, 1.5); hut(540, 228, 1.3); tree(180, 230, 1); tree(-90, 230, 1.3); tree(740, 232, 2, '#4f8a58', '#3e7448'); hut(930, 228, 1.4);
        const X = p.x, d = p.dog, near = ramp(X, 180, 228), act = p.pour, st = p.sit > 0.05 || d > 0.93 || act > 0.93 ? null : X * 0.1;
        // 狗：先是叫，后来凑过来闻
        { const calm = ramp(s, 2.8, 4) * (B.at.startsWith('一条狗') ? 1 : 0) + (X > 260 ? 1 : 0), bark = (1 - cl(calm)) * near * Math.max(0, Math.sin(now * 9)), x = 296 - 8 * cl(calm); put(x, 236, 1, () => { for (const u of [-13, -8, 9, 14]) limb([[u, -13], [u, -1]], u % 2 ? '#8a5a3a' : '#a56e46', 4); oval(0, -18, 17, 8, '#a56e46'); limb([[-15, -21], [-24, -30 + Math.sin(now * 12 * cl(calm)) * 5]], '#a56e46', 4); const hy = -30 - bark * 4 + cl(calm) * 3; limb([[12, -20], [18, hy]], '#a56e46', 8); oval(20, hy, 8, 6.6, '#a56e46'); oval(27, hy + 2, 5, 3.4 + bark * 1.6, '#c58f64'); oval(31, hy + 1, 1.6, 1.6, '#2a1c1c'); poly([[14, hy - 4], [16, hy - 13], [21, hy - 5]], '#7d4f34'); for (let n = 0; n < 3; n++) limb([[35 + n * 5, hy - 5 + n * 5], [41 + n * 5, hy - 7 + n * 6]], `rgba(120,60,40,${bark})`, 2); }, 0, -1); }
        // 孩子和打翻的水罐
        { person('child', 492, 236, { k: 0.72, face: -1, nod: lerp(0.5, 0.1, act), h1: act > 0.7 ? [16, -44] : [9, -80], h2: act > 0.7 ? null : [6, -80] }); const f = ramp(act, 0.2, 0.55); oval(506, 242, 34, 5, 'rgba(110,130,140,.55)'); pot(lerp(516, 472, f), 238, 0.85, '#b5613a', lerp(1.45, 0, f)); }
        // 树下的鸟
        if (X > 520) for (let n = 0; n < 7; n++) { const a = ramp(p.sit, 0.4 + n * 0.05, 0.75 + n * 0.03), x = 716 + (n * 37) % 92 - (n % 2) * 74, y = 240 + (n % 3) * 7, k = Math.max(0, Math.sin(now * 4 + n * 2)), f = n % 2 ? 1 : -1; put(x + (1 - a) * 160 * f, y - (1 - a) * 120, 0.95, () => { oval(0, -6, 7, 4.4, ['#5f7fa8', '#c97f5a', '#7d8f5a'][n % 3], -0.2); const hy = lerp(-12, -3, k * a); oval(7, hy, 3.4, 3.2, ['#5f7fa8', '#c97f5a', '#7d8f5a'][n % 3]); limb([[10, hy], [13, hy + 1]], '#e8a23c', 1.8); limb([[-6, -6], [-13, -8]], '#3d3a4a', 3); limb([[0, -2], [0, 1]], '#8a5a34', 1.4); if (a < 0.95) oval(0, -10, 8, 3 + 4 * Math.abs(Math.sin(now * 18 + n)), '#e8dcc2', -0.6); }, 0, f); }
        // 他
        const sit = Math.max(ramp(d, 0.7, 1) * 0.8, p.sit);
        walker(X, 238, { step: st, sit: p.sit > 0.3 ? ramp(p.sit, 0.6, 1) : sit, seat: d > 0.3 ? 20 : 10, legs: p.sit > 0.8 ? 'cross' : 'front', lean: d > 0.3 ? 0.42 * d : act * 0.26, nod: d > 0.3 ? 0.1 : act * 0.2, h1: d > 0.7 ? [45, -30] : act > 0.7 ? [32, -50] : null, h2: act > 0.7 ? [27, -46] : null, breath: Math.sin(now * 1.2) * 0.5 }, 'walker', p.sit < 0.8 ? 1 : 0); if (p.sit >= 0.8) { bundle(X - 32, 231); }
        if (act > 0.7) { const a = ramp(act, 0.7, 0.95); put(X + 34, 194, 0.8, () => { oval(0, -4, 11, 10, '#5f7f86'); box(8, -12, 7, 9, '#5f7f86', 2); limb([[15, -13], [15, -3]], '#f0b451', 2.2); }, 0.65 * a); if (B.at.startsWith('一个孩子') && a > 0.9) for (let n = 0; n < 10; n++) { const u = mod(now * 1.3 + n / 10); oval(X + 44 + u * (472 - X - 44) * 1, 194 + u * u * 22, 1.8, 2.8, 'rgba(206,236,248,.95)'); } }
      });
    },
    /** 走路的人接着走：花环、泥巴、牛、河、牛车、太阳和雪、夜里的树下 */
    walk2({ s, now, p, B }) {
      const trek = B.at.startsWith('太阳晒着他'), X = trek ? lerp(1470, 1860, cl(s / 7.4)) : p.x, v = cam(trek ? { ...p, cx: X } : p, now);
      const snow = ramp(X, 1640, 1730) * (1 - ramp(X, 1930, 2040)), hot = ramp(X, 1380, 1480) * (1 - ramp(X, 1600, 1690)), dark = ramp(X, 1960, 2100);
      const tone = (a, b, c, e) => mix(a.map((x, i) => lerp(lerp(x, b[i], hot), c[i], snow)), e, dark);
      land(now, v, [tone([112, 150, 190], [236, 170, 90], [120, 136, 168], [14, 18, 52]), tone([190, 206, 200], [250, 206, 130], [178, 190, 210], [40, 44, 96]), tone([250, 226, 184], [255, 236, 180], [222, 226, 236], [96, 82, 128])], tone([150, 160, 150], [214, 160, 104], [168, 180, 204], [32, 36, 78]), tone([176, 144, 100], [222, 178, 112], [232, 236, 244], [48, 54, 84]), -1700, 6000);
      if (dark > 0.02) lens(v, 0.1, () => stars(dark, now));
      if (hot > 0.02) { glow(300, 40, 210, hot, '255,240,180'); oval(300, 40, 30, 30, `rgba(255,250,220,${hot})`); }
      lens(v, 1, () => {
        hut(-40, 228, 1.4); hut(230, 228, 1.5); tree(300, 230, 1.2); hut(360, 228, 1.3); hut(560, 228, 1.5); tree(-150, 230, 1.4); tree(770, 230, 1.3); tree(1080, 230, 1.4); tree(1420, 230, 1.1);
        // 挂花环的人
        const got = ramp(p.gar, 0.6, 0.9), hang = p.gar < 0.6 && X < 200; person('woman', 172, 238, { face: -1, lean: 0.12, h1: X < 200 && got < 1 ? [32, -78] : [22, -52], h2: X < 200 && got < 1 ? [30, -72] : [18, -52] }); person('man', 208, 236, { k: 0.98, face: -1, h1: [20, -58], h2: [18, -58] }); if (hang) { g.beginPath(); g.ellipse(142, 172, 9, 16, 0, 0, TAU); g.strokeStyle = '#e8736a'; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#f3e6c0'; g.lineWidth = 1.6; g.stroke(); }
        // 扔泥巴的人
        { const T0 = B.at.startsWith('有人骂他') ? s : 9, a = ramp(T0, 1.5, 2.3); person('thug', 492, 238, { face: -1, lean: lerp(-0.2, 0.28, a), h1: [lerp(4, 36, a), lerp(-104, -62, a)] }); person('smith', 528, 236, { face: -1, h1: [34, -66], nod: 0.05 }); for (let n = 0; n < 5; n++) { const u = cl((T0 - 1.95 - n * 0.05) / 0.75); if (u > 0 && u < 1) oval(lerp(462, X + 8, u), lerp(168, 172 + n * 7, u) - Math.sin(Math.PI * u) * 22, 5.4 - n * 0.5, 4.4 - n * 0.4, '#5a3a2a'); } }
        // 牛
        cow(724, 238, 1.25, now, -1, '#efe4d2', '#d3c3aa', p.eat); if (p.eat > 0.5 && p.eat < 1.01 && X < 800) { const m = 1 - ramp(s, 3, 5.4) * (B.at.startsWith('花环') ? 1 : 0); for (let n = 0; n < 7; n++) if (n / 7 < m) oval(664 - Math.sin(n) * 4, 200 + n * 5, 3.6, 3.2, n % 2 ? '#e8736a' : '#f3e6c0'); }
        // 河
        poly([[874, 226], [986, 226], [1040, 262], [1110, 330], [1500, 1000], [400, 1000], [750, 330], [820, 262]], '#d2b683'); poly([[880, 226], [980, 226], [1030, 262], [1096, 330], [1480, 1000], [420, 1000], [764, 330], [830, 262]], '#5f93ae'); for (let n = 0; n < 18; n++) { const y = 232 + RN[n] * 80, x = 930 + (RN[n + 20] - 0.5) * (y - 160) * 1.3 + Math.sin(now + n) * 4; limb([[x, y], [x + 16, y]], 'rgba(226,240,246,.4)', 1.7); }
        // 陷住的车
        const go = ramp(p.push, 0.75, 1) * (B.at.startsWith('有一辆') ? ramp(s, 3.4, 5.6) : p.push > 0.9 ? 1 : 0), cx = 1256 + go * 34, tilt = lerp(-0.13, 0, go), strain = p.push > 0.7 && go < 1 ? Math.sin(now * 9) * 1.2 : 0; oval(1252, 242, 46, 8, '#6a4a36');
        cow(cx + 92, 240, 1.2, now, 1, '#d9c4a6', '#bda684'); put(cx + strain, 238, 1, () => { limb([[34, -26], [92, -34]], '#7a4c34', 5); poly([[-44, -30], [40, -30], [40, -22], [-44, -22]], '#8a5636'); for (let n = 0; n < 4; n++) oval(-30 + n * 19, -38, 13, 10, n % 2 ? '#d8b777' : '#c9a25e'); const wy = lerp(-10, -20, go); oval(0, wy, 21, 21, '#5a3a2a'); oval(0, wy, 16, 16, '#b9824e'); for (let n = 0; n < 6; n++) { const t = (n / 6) * Math.PI + go * 1.7; limb([[-Math.cos(t) * 18, wy - Math.sin(t) * 18], [Math.cos(t) * 18, wy + Math.sin(t) * 18]], '#5a3a2a', 3); } }, tilt); if (go < 0.9) oval(1254, 243, 30, 6, '#5a3d2d'); person('farmer', cx + 176, 240, { k: 0.98, face: -1, lean: -0.18, h1: [32, -46], h2: [27, -42] });
        if (X < 1300 && p.push > 0.3) bundle(1160, 238);
        // 雪地里的枯树、夜里的大树
        for (const x of [1700, 1800, 1930]) { limb([[x, 230], [x + 2, 160]], '#5d4a52', 7); limb([[x + 1, 190], [x - 22, 150]], '#5d4a52', 4); limb([[x + 1, 180], [x + 24, 138]], '#5d4a52', 4); limb([[x + 2, 162], [x - 8, 128]], '#5d4a52', 3.4); }
        tree(2230, 236, 2.1, '#2d5060', '#22404f');
        // 他
        const push = p.push > 0.5 && X > 1100 && X < 1300 ? ramp(p.push, 0.7, 1) : 0, lie = ramp(p.sleep, 0.8, 1), wade = X > 850 && X < 1015, still = B.p.x === undefined || Math.abs(X - B.p.x) < 0.6;
        const wear = X < 160 ? got : ramp(p.gar, 0.05, 0.3), y = 238 + (wade ? 20 : 0), wx = X + push * go * 34;
        if (lie < 1) fade(1 - lie, () => { walker(wx, y, { step: still ? null : X * 0.1, lean: push * 0.62 + snow * 0.16 + (p.eat > 0.7 && X < 700 ? 0.08 : 0), nod: hot * 0.12 + snow * 0.16, h1: push > 0.3 ? [46, -54] : wade ? [14, -62 + Math.sin(now * 3) * 6] : p.eat > 0.7 && X > 600 && X < 700 ? [22, -50] : null, h2: push > 0.3 ? [42, -46] : null, breath: Math.sin(now * 1.2) * 0.5 }, 'walker', push > 0.3 ? 0 : 1); fade(wear, () => { for (let n = 0; n <= 12; n++) { const u = (n / 12) * Math.PI; oval(X + 1.5 - Math.cos(u) * 10.5, y - 82 + Math.sin(u) * 31, 4, 3.8, n % 2 ? '#e8736a' : '#fbeec4'); } }); if (p.mud > 0.6 || (p.mud > 0.03 && X > 420)) fade(ramp(p.mud, X > 420 ? 0 : 0.6, X > 420 ? 0.9 : 0.8), () => { for (const [u, w, r] of [[6, 74, 6], [-4, 62, 4.6], [9, 58, 3.6], [2, 50, 5]]) oval(X + u, y - w, r, r * 0.8, '#5a3a2a'); }); });
        if (wade) { for (let n = 0; n < 3; n++) { const u = mod(now * 0.4 + n / 3); g.beginPath(); g.ellipse(X, 238, 14 + u * 34, 3 + u * 5, 0, 0, TAU); g.strokeStyle = `rgba(226,240,246,${0.6 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); } box(X - 34, 240, 68, 26, 'rgba(95,147,174,.82)', 8); }
        if (lie > 0) fade(lie, () => { oval(2150, 242, 62, 5, 'rgba(12,16,40,.4)'); put(2104, 234, 1, () => { bundle(-4, -5); }); put(2204, 234, 1, () => person('walker', 0, 0, { nod: 0.05, breath: Math.sin(now * 1) * 0.8, h1: [9, -58], h2: [5, -40] }), -Math.PI / 2); });
      });
      if (snow > 0.02) for (let n = 0; n < 90; n++) { const y = ((RN[n] * 420 + now * (26 + RN[n + 9] * 24)) % 420) - 120; oval(-280 + RN[n + 100] * 980 + Math.sin(now + n) * 9, y, 1.4 + RN[n + 200] * 1.6, 1.4 + RN[n + 200] * 1.6, `rgba(255,255,255,${0.9 * snow})`); }
    },
    /** 左边是兄弟，右边是来杀他的人 */
    lines({ s, now }) {
      const v = { cx: lerp(60, 600, ramp(s, 2.2, 6)), cy: 156, z: 1.35 }; wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']); lens(v, 0.15, () => glow(300, 138, 190, 0.8, '255,220,150')); lens(v, 0.3, () => ridge(188, 24, '#8d4c68', 0.011, 1));
      lens(v, 1, () => {
        flat(214, '#935847'); flat(234, '#74433f');
        for (const [X, e, c1, c2, f] of [[60, -1, '#35507f', '#2a406a', '#7fa6dc'], [600, 1, '#7d3340', '#652836', '#e07a62']]) { for (let n = 0; n < 5; n++) banner(X - 150 + n * 74, 216, 118, f, now); for (let r = 0; r < 2; r++) for (let n = 0; n < 16; n++) soldier(X + e * (n * 26 - 170 + r * 12), 216 + r * 9, 2, r ? c1 : c2, '#c69a74'); }
        person('yudhishthira', 24, 246, { k: 1.06, breath: Math.sin(now) * 0.5, h1: [20, -50] }); person('bhima', 92, 248, { k: 1.16, breath: Math.sin(now + 1) * 0.5 }); limb([[118, 250], [122, 176]], '#8a5636', 6); oval(122, 166, 13, 14, '#c9843f'); limb([[111, 162], [133, 162]], '#f4cf7d', 3);
        person('bhishma', 536, 246, { k: 1.08, face: -1, h1: [24, -54] }); heldBow(510, 188, 100, 1); person('duryodhana', 606, 248, { k: 1.12, face: -1, h1: [30, -56] }); limb([[573, 250], [573, 130]], '#d8b777', 3.4); poly([[566, 134], [573, 108], [580, 134]], '#e6ecf2'); person('drona', 674, 246, { k: 1.04, face: -1, h1: [22, -52] }); 
      });
    },
  };

  function hand({ now, p }) {
    const v = cam(p, now), j = Math.sin(now * 23) * 1.3 * p.shake;
    wash(['#4a2436', '#7a3a3c', '#a5563f']);
    lens(v, 0.5, () => { glow(330, 40, 240, 0.7, '255,196,130'); for (let n = 0; n < 9; n++) limb([[-900, 210 + n * 22], [1500, 150 + n * 22]], 'rgba(60,24,36,.28)', 3); });
    lens(v, 1, () => put(196 + j, 176, 1.22, () => {
      const C = '#b67a50', D = '#955f3d', E = '#d39a6c', o = (n) => Math.max(n === 0 ? p.one * 0.62 : 0, p.open * (1 - n * 0.07));
      // 前臂、金护腕、手掌
      limb([[0, 190], [0, 34]], C, 46); limb([[-15, 190], [-15, 86]], D, 8); box(-29, 44, 58, 30, '#c98a3c', 6); box(-29, 47, 58, 5, '#f4cf7d'); box(-29, 66, 58, 5, '#f4cf7d'); oval(0, 59, 6, 6, '#c2413c');
      poly([[-25, 40], [-37, 6], [-38, -30], [-28, -39], [32, -39], [39, -26], [35, 10], [24, 40]], C); limb([[-25, 38], [-35, 6], [-35, -30], [30, -34], [35, -24], [31, 10], [22, 38]], C, 9);
      const w = p.open; fade(w, () => { limb([[-22, 24], [-6, 4], [-10, -22]], D, 2.2); limb([[-26, -10], [0, -14], [30, -24]], D, 2.2); limb([[-28, 4], [2, 0], [24, 8]], D, 2); });
      // 四根手指：th 从 0（伸直）到 π（折进掌心），画的是正面看过去的长短
      const F = [[-28, 60, -0.13], [-9, 68, -0.03], [10, 63, 0.05], [28, 49, 0.15]];
      const finger = ([x, l, a], n) => { const t1 = (1 - o(n)) * 1.9, t2 = (1 - o(n)) * Math.PI, y0 = -36, a1 = l * 0.5, m = [x + Math.sin(a) * a1 * Math.cos(t1), y0 - a1 * Math.cos(t1) - (1 - Math.abs(Math.cos(t1))) * 7], e = [m[0] + Math.sin(a) * a1 * Math.cos(t2), m[1] - a1 * Math.cos(t2) * 0.98]; limb([[x, y0 + 4], m, e], D, 19.5); limb([[x, y0 + 4], m, e], C, 16.4); oval(m[0], m[1], 6.4, 5, E); limb([[e[0] - 4, e[1] + (t2 > 1.6 ? 4 : -4)], [e[0] + 4, e[1] + (t2 > 1.6 ? 4 : -4)]], E, 3); };
      for (let n = 3; n >= 0; n--) finger(F[n], n);
      // 拇指：攥着时压在手指上
      const t = Math.max(p.open * 1.3, p.one * 0.25), q = [[-30, 22], [lerp(-40, -58, cl(t)), lerp(0, -4, cl(t))], [lerp(-8, -72, cl(t)), lerp(-8, -34, cl(t))]]; limb(q, D, 22); limb(q, C, 19); oval(q[2][0], q[2][1] - 1, 6, 5, E);
    }, 0.3));
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
