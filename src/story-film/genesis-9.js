// 《创世记》第 9 章，「讲成故事」的写法：洪水过了，挪亚一看见云就怕；云真的又来了，云里出现一道弓。后来是葡萄、一次醉酒，和三个站开了的儿子。
// 方舟、动物、挪亚一家在 ark-stage.js。p 里的 cx、cy、z 是镜头；m 是正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ARK_FOLK, EIGHT, arkStage } from './ark-stage.js';

const START = {
  camp: { cx: 200, cy: 145, z: 0.95, m: 0, dusk: 0, puff: 0, cloud: 0, rain: 0, light: 0, split: 0, bow: 0 },
  slope: { cx: 200, cy: 160, z: 1.15, run: 0, all: 0 },
  meal: { cx: 200, cy: 160, z: 1.1, light: 0 },
  cain: { cx: 200, cy: 150, z: 1.2 },
  sea: { cx: 200, cy: 150, z: 1 },
  valley: { cx: 200, cy: 150, z: 1.1, n: 0.12, m: 0 },
  vine: { cx: 200, cy: 160, z: 1.2, grow: 0, bow: 0, m: 0 },
  night: { cx: 190, cy: 160, z: 1.1, m: 0 },
  dawn: { cx: 200, cy: 160, z: 1.1, m: 0 },
  last: { cx: 210, cy: 170, z: 1.7 },
  plain: { cx: 120, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['那朵云没有变大', 'camp', 6, { dusk: 1, puff: 1, m: 6, cx: 290, cy: 90, z: 0.95 }],
  ['第二天早上', 'camp', 6, { m: 1, dusk: 0, puff: 0, cx: 96, cy: 150, z: 1.7 }],
  ['地上没有路', 'camp', 7, { m: 2, cx: 260, cy: 140, z: 0.68 }],
  ['上帝赐福给他们', 'camp', 6, { m: 3, light: 1, cx: 220, cy: 146, z: 1.15 }],
  ['八个人往四面看', 'camp', 6, { m: 2, light: 0.2, cx: 150, cy: 158, z: 1.5 }],
  ['坡上有一只鹿', 'slope', 6, { cx: 218, cy: 168, z: 1.6 }],
  ['鹿看了看他', 'slope', 6, { run: 1, cx: 262, cy: 156, z: 1.05 }],
  ['地上一切的野兽', 'slope', 8, { run: 1, all: 1, cx: 240, cy: 140, z: 0.72 }],
  ['从这一天起', 'meal', 7, { cx: 200, cy: 158, z: 1.15 }],
  ['只有两样，不许碰', 'meal', 6, { light: 0.7, cx: 150, cy: 158, z: 1.9 }],
  ['一样是带着血的肉', 'meal', 6, { light: 0, cx: 204, cy: 196, z: 2.7 }],
  ['另一样，是人的血', 'camp', 6, { m: 3, light: 0.8, cx: 170, cy: 146, z: 1.7 }],
  ['两个弟兄走到田里', 'cain', 9, { cx: 240, z: 1 }],
  ['他转过头，看自己的三个儿子', 'camp', 6, { m: 3, light: 0, cx: 290, cy: 158, z: 2 }],
  ['凡流人血的', 'camp', 7, { light: 1, cx: 220, cy: 130, z: 0.95 }],
  ['然后上帝把头一句话', 'camp', 7, { light: 0.7, cx: 330, cy: 138, z: 0.7 }],
  ['云从山后面推过来', 'camp', 7, { m: 4, light: 0, cloud: 1, cx: 260, cy: 108, z: 0.8 }],
  ['风一下子凉了', 'camp', 6, { m: 4, cloud: 1, cx: 380, cy: 172, z: 1.6 }],
  ['第一滴雨落在挪亚', 'camp', 6, { cx: 182, cy: 186, z: 3 }],
  ['他站着没有动', 'camp', 6, { rain: 0.5, light: 0.5, cx: 180, cy: 146, z: 1.45 }],
  ['我要和你们，和你们以后', 'camp', 7, { rain: 0.8, light: 1, cx: 220, cy: 140, z: 1 }],
  ['凡从方舟里出来的，都在里面', 'camp', 7, { rain: 0.8, light: 0.5, cx: 500, cy: 160, z: 1.15 }],
  ['一切有血肉的不会再被', 'camp', 7, { light: 1, cx: 240, cy: 124, z: 0.66 }],
  ['雨还在下。挪亚的头发', 'camp', 7, { light: 0.1, rain: 1, cx: 166, cy: 156, z: 2.3 }],
  ['这是我在我和你们', 'camp', 6, { light: 1, rain: 0.7, cx: 176, cy: 134, z: 1.25 }],
  ['云裂开一条缝', 'camp', 6, { light: 0, rain: 0.4, split: 1, cx: 20, cy: 44, z: 1.15 }],
  ['我把我的弓放在云里', 'camp', 9, { m: 5, rain: 0.25, split: 1, bow: 1, cx: 220, cy: 112, z: 0.62 }],
  ['一道光从这边的山脚', 'camp', 7, { bow: 1, cx: 390, cy: 34, z: 1.5 }],
  ['云越黑，它越亮', 'camp', 7, { bow: 1, cx: 230, cy: 70, z: 0.95 }],
  ['弓在云里，我看见它', 'camp', 7, { bow: 1, light: 0.8, cx: 178, cy: 140, z: 1.7 }],
  ['方舟还漂在水上的时候', 'sea', 7, { z: 1.35 }],
  ['三个儿子仰着头', 'camp', 7, { m: 5, rain: 0.1, bow: 1, split: 1, cx: 300, cy: 146, z: 1.3 }],
  ['以后天还是会黑', 'camp', 7, { m: 7, rain: 0.5, bow: 1, split: 0.5, cx: 190, cy: 122, z: 0.85 }],
  ['日子又过起来了', 'valley', 7, { n: 0.3, cx: 190, cy: 164, z: 1.35 }],
  ['挪亚是种地的人', 'vine', 7, { m: 1, cx: 190, cy: 176, z: 1.6 }],
  ['头几年只有叶子', 'vine', 9, { m: 2, grow: 1, cx: 236, cy: 164, z: 2.1 }],
  ['有了葡萄，就有了酒', 'night', 7, { m: 0, cx: 118, cy: 170, z: 1.6 }],
  ['含看见了父亲这个样子', 'night', 7, { m: 1, cx: 250, cy: 160, z: 1.3 }],
  ['闪和雅弗没有往里看', 'night', 6, { m: 2, cx: 324, cy: 162, z: 1.9 }],
  ['他们背朝着帐篷', 'night', 8, { m: 3, cx: 160, cy: 162, z: 1.35 }],
  ['挪亚酒醒了', 'dawn', 6, { m: 0, cx: 112, cy: 154, z: 2 }],
  ['迦南要受咒诅', 'dawn', 8, { m: 1, cx: 216, cy: 158, z: 1.25 }],
  ['对另外两个，他说的是祝福', 'dawn', 7, { m: 2, cx: 190, cy: 158, z: 1.6 }],
  ['在方舟里，三兄弟', 'dawn', 9, { m: 3, cx: 230, cy: 146, z: 0.95 }],
  ['洪水过后，挪亚又活了', 'valley', 9, { n: 1, m: 1, cx: 260, cy: 130, z: 0.7 }],
  ['他活到九百五十岁', 'last', 7, { z: 1.35 }],
  ['葡萄还在坡上长', 'vine', 7, { grow: 1, bow: 1, m: 0, cx: 230, cy: 120, z: 0.8 }],
  ['他的子孙收起帐篷', 'plain', 9, { cx: 420, cy: 134, z: 0.78 }],
]);

const hx = (c) => [1, 3, 5].map((n) => parseInt(c.slice(n, n + 2), 16));
const mix = (a, b, t) => { const p = hx(a), q = hx(b), k = cl(t); return `#${p.map((v, i) => Math.round(lerp(v, q[i], k)).toString(16).padStart(2, '0')).join('')}`; };
const PAL = { day: ['#4f8fc0', '#9cc8d6', '#efe8c8'], storm: ['#232c3a', '#4a5866', '#8a958f'], dusk: ['#3a2a58', '#b0647a', '#f4b67e'], night: ['#0b0f2c', '#1a2350', '#3a3f70'], clear: ['#5c7488', '#a9bcb8', '#f2dfae'] };
const tint = (a, b, t) => a.map((c, i) => mix(c, b[i], t));
const mod = (x, n) => ((x % n) + n) % n;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, ARK_FOLK), A = arkStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, stars, ridge, flat } = S;
  const clouds = (now, a, c = '255,250,236', y = 20) => { if (a > 0.01) for (let n = 0; n < 7; n++) { const x = -500 + mod(n * 230 + now * 5, 1500), v = y + RN[n] * 60; oval(x, v, 58, 8, `rgba(${c},${0.5 * a})`); oval(x + 20, v - 8, 32, 9, `rgba(${c},${0.45 * a})`); } };
  const sunAt = (x, y, r, a = 1) => { glow(x, y, r * 7, 0.6 * a, '255,226,160'); oval(x, y, r, r, `rgba(255,238,189,${cl(a)})`); };
  /** 彩虹：从左脚长到右脚。圆心 (x, y) 在地平线下面，所以只看见一道拱 */
  const rainbow = (x, y, r, k, a = 1) => { if (k <= 0.01) return; const t0 = Math.PI * 1.02, t1 = lerp(t0, Math.PI * 1.98, k); fade(a, () => ['#d4574e', '#e68a44', '#f0cd5c', '#74b56c', '#5593c4', '#8468ae'].forEach((c, i) => { g.beginPath(); g.arc(x, y, r - i * r * 0.026, t0, t1); g.strokeStyle = c; g.lineWidth = r * 0.028; g.lineCap = 'butt'; g.stroke(); })); };
  const grass = (x0, n, step, y, c, c2) => { for (let i = 0; i < n; i++) { const x = x0 + i * step, v = y + (i % 5) * 13; limb([[x, v], [x - 3, v - 7]], c, 2); limb([[x, v], [x + 3, v - 8]], c2, 2); } };
  const wife = (w) => (/wife/.test(w) ? 0.94 : 1);
  /** 一株葡萄：u 长到多大，fruit 果子多熟 */
  const grape = (x, y, k, u, fruit, now) => put(x, y, k, () => {
    limb([[0, 0], [0, -46]], '#8a6442', 3.4); limb([[0, 0], [-3, -14 * cl(u * 3)], [3, -34 * cl(u * 2)], [0, -44 * cl(u * 1.6)]], '#5d4030', 3.6); const w = 34 * cl(u * 1.4); if (u < 0.05) return; limb([[-w, -42], [0, -46], [w, -42]], '#5d4030', 2.6);
    for (let n = 0; n < 9; n++) { const q = cl(u * 9 - n); if (q <= 0) continue; const lx = (n - 4) * 8.4 * cl(u * 1.4), ly = -46 + (n % 3) * 7 + Math.sin(now + n + x) * 0.8; put(lx, ly, q, () => { poly([[-8, -2], [-6, -8], [0, -6], [6, -9], [8, -1], [4, 6], [0, 9], [-5, 5]], n % 2 ? '#7fa04e' : '#64893f'); }); }
    if (fruit > 0.02) for (const [bx, by] of [[-22, -34], [-2, -30], [20, -34]]) for (const [a, b] of [[-4, 0], [0, -1], [4, 0], [-2, 4], [2, 4], [-3, 8], [1, 8], [0, 12]]) oval(bx + a, by + b, 2.9 * fruit, 2.9 * fruit, (a + b) % 3 ? '#5a2d5c' : '#74407a');
  });
  /** 大帐棚，门口在 x + 13k 到 x + 80k 之间 */
  const bigTent = (x, y, lit) => { S.tent(x, y, 2.1, lit, '#5a4650', '#40323c'); };
  const jug = (x, y, k, rot = 0) => put(x, y, k, () => { box(-5, -30, 10, 10, '#a85c34', 2); limb([[-6, -30], [6, -30]], '#8f4a2a', 3.4); oval(0, -11, 12, 12, '#c2713f'); limb([[-11, -14], [0, -11], [11, -14]], '#e9b478', 1.8); }, rot);
  const cup = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-5, -8], [5, -8], [3, 0], [-3, 0]], '#c98a5a'); limb([[-5, -8], [5, -8]], '#7a2f4a', 2); }, rot);

  return {
    /** 山坡上的营地。m: 1 出帐棚 2 八个人看四面 3 三个儿子在面前 4 云来了 5 看弓 6 傍晚火边 7 后来，挪亚一个人 */
    camp({ s, now, p, B }) {
      const m = B.p.m; if (m === 5 || m === 7) { p.cloud = 1; p.split = B.p.split; if (!B.at.startsWith('我把')) p.bow = B.p.bow; } else if (m === 4 && !B.at.startsWith('云从')) p.cloud = 1;
      const v = cam(p, now), C = p.cloud, sp = p.split, dark = C * (1 - sp * 0.35); wash(tint(tint(tint(PAL.day, PAL.dusk, p.dusk), PAL.storm, C), PAL.clear, sp * 0.45), -140, 190);
      const w = (c) => mix(mix(c, '#3a4650', dark * 0.42), '#6a4060', p.dusk * 0.35);
      lens(v, 0.14, () => { if (C < 0.95) sunAt(p.dusk > 0.5 ? 60 : 330, p.dusk > 0.5 ? 140 : 26, 14, 1 - C); if (sp > 0.02) { sunAt(40, 60, 17, sp); } });
      lens(v, 0.2, () => { clouds(now, 1 - C); if (p.puff > 0.01 || B.at.startsWith('那朵')) { const u = B.at.startsWith('那朵') ? 1 - ramp(s, 1, 5.4) : 0; fade(u, () => { for (const [x, y, a, b] of [[312, 74, 38, 8], [296, 66, 19, 11], [320, 61, 22, 14], [340, 69, 15, 9]]) oval(x + (1 - u) * (x - 314) * 0.9 + now * 0.5, y, a, b * (0.5 + 0.5 * u), '#a48fae'); }); }
        if (C > 0.01) for (let n = 0; n < 17; n++) { const x0 = -520 + (n % 9) * 150 + (n > 8 ? 70 : 0), y0 = n > 8 ? -36 : 14, rise = (1 - C) * 210, gap = sp * cl(1 - Math.abs(x0 - 20) / 190) * 130, side = x0 < 20 ? -1 : 1; const x = x0 + Math.sin(now * 0.2 + n) * 8 + gap * side, a = cl(C * 2.2 - (n % 5) * 0.2); fade(a, () => { oval(x, y0 + rise + 8, 108, 32, n % 2 ? '#3c4757' : '#465264'); oval(x - 38, y0 + rise - 8, 54, 28, '#54606f'); oval(x + 34, y0 + rise - 12, 60, 32, '#4d596a'); }); } });
      if (sp > 0.02) lens(v, 0.25, () => { for (let n = 0; n < 5; n++) poly([[30 + n * 7, 40], [42 + n * 7, 40], [60 + n * 74, 260], [6 + n * 66, 260]], `rgba(255,232,180,${0.1 * sp})`); });
      lens(v, 0.35, () => { ridge(182, 34, w('#8fa8a0'), 0.011, 1); rainbow(230, 232, 196, p.bow, 0.8); }); lens(v, 0.5, () => { ridge(204, 24, w('#8ea472'), 0.013, 3); });
      lens(v, 0.6, () => { poly([[-900, 700], [-260, 222], [-130, 176], [-40, 172], [60, 200], [240, 700]], w('#93a35f')); A.ark(-82, 176, 0.2, { lit: 0.12, door: 1, ramp: 1, cover: 0.4 }); });
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 240], [-300, 232], [200, 230], [700, 232], [1900, 244], [1900, 900]], w('#9aa663')); grass(-460, 54, 25, 244, w('#6f8f4a'), w('#a5c065'));
        for (const [x, y, k] of [[-190, 250, 0.9], [760, 262, 0.8], [640, 246, 1]]) S.rock(x, y, k, w('#9a8068'), w('#7d6652'));
        S.tent(-40, 234, 1.15, 0.5 * dark + p.dusk * 0.6); S.tent(-176, 238, 0.95, 0.4 * dark + p.dusk * 0.5);
        if (p.light > 0.01) S.above(200, 200, p.light, now);
        const wet = p.rain > 0.3;
        if (m === 6) { S.altar(228, 234, 0.9, now, 9); EIGHT.forEach((q, i) => person(q, i < 4 ? 170 - i * 33 : 290 + (i - 4) * 33, 239, { k: wife(q), face: i < 4 ? 1 : -1, nod: q === 'noah' ? -0.3 : 0.08 })); }
        if (m === 1) { const u = cl(s / 1.6); person('noah', lerp(2, 60, u), 239, { step: u < 1 ? now * 5 : null, nod: s > 3.6 ? 0.25 : u < 1 ? 0 : -0.42, h1: u >= 1 && s < 3.6 ? [18, -92] : undefined }); person('noahwife', 128, 240, { k: 0.94, face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, h1: [24, -20] }); S.jar(158, 240, 0.7); }
        if (m === 2) { const L = [['noah', 150, 1], ['noahwife', 122, -1], ['shem', 190, 1], ['shemwife', 214, 1], ['ham', 88, -1], ['hamwife', 60, -1], ['japheth', 250, 1], ['japhethwife', 276, -1]]; L.reverse().forEach(([q, x, f], i) => person(q, x, 239 + (i % 2) * 4, { k: wife(q), face: Math.sin(s * 0.8 + i * 2) > 0.3 ? -f : f, nod: -0.05, h1: q === 'japheth' ? [18, -90] : undefined })); }
        if (m === 3) { const turn = B.at.startsWith('他转过头'); person('noah', 160, 239, { nod: p.light > 0.4 ? -0.36 : 0.02, h1: turn ? undefined : [22, -52], h2: turn ? undefined : [16, -48] }); person('noahwife', 104, 240, { k: 0.94, nod: -0.1 }); [['shem', 256], ['ham', 290], ['japheth', 324]].reverse().forEach(([q, x]) => person(q, x, 239, { face: -1, nod: p.light > 0.4 ? -0.28 : 0, breath: Math.sin(now * 1.2 + x) * 0.6 })); }
        if (m === 4 || m === 5 || m === 7) {
          const cold = m === 4 && C > 0.6 && p.light < 0.3, up = m === 5 ? -0.38 : p.light > 0.4 ? -0.32 : -0.12;
          if (m !== 7) { [['noahwife', 116, 1], ['shem', 256, m === 5 ? 1 : -1], ['shemwife', 222, m === 5 ? 1 : -1], ['ham', 292, m === 5 ? 1 : -1], ['japheth', 328, m === 5 ? 1 : -1]].reverse().forEach(([q, x, f]) => person(q, x, 239, { k: wife(q), face: B.at.startsWith('风一下子') && q === 'ham' ? -1 : f, nod: up, lean: cold ? 0.08 : 0, h1: cold ? [9, -58] : q === 'japheth' && m === 5 ? [30, -74] : undefined, h2: cold ? [6, -54] : undefined, breath: Math.sin(now * 1.3 + x) * 0.5 })); }
          else { S.staff(196, 240, 74, 1); }
          const hand = B.at.startsWith('第一滴'); person('noah', 164, 240, { nod: m === 7 ? -0.36 : hand ? 0.3 : m === 5 ? -0.4 : wet ? -0.28 : -0.2, h1: hand ? [31, -56] : m === 7 ? [28, -58] : p.light > 0.4 ? [24, -60] : undefined, h2: p.light > 0.4 ? [18, -54] : undefined });
          if (hand) { const u = mod(s, 2.4) / 1.1; if (u < 1) limb([[195, lerp(90, 174, u)], [194, lerp(97, 181, u)]], '#d6e8f2', 2.4); else { const q = cl((u - 1) * 3); if (q < 1) for (const d of [-1, 0, 1]) limb([[195 + d * (3 + q * 5), 179 - q * 5], [195 + d * (5 + q * 7), 176 - q * 7]], `rgba(214,232,242,${0.9 * (1 - q)})`, 1.4); } oval(195, 181, 3, 1.4, 'rgba(214,232,242,.85)'); }
          if (wet) for (let n = 0; n < 3; n++) { const u = mod(now * 0.6 + n / 3, 1); oval(170 + n * 3, 158 + u * 34, 1, 1.8, `rgba(220,236,244,${0.9 * (1 - u)})`); }
          const q = m === 4 ? cl(C) : 0.1; for (let n = 0; n < 6; n++) S.sheep(lerp(370 + n * 44, 392 + (n % 3) * 26, q), 240 + (n % 2) * 9, 1.15, now + n, undefined, m === 4 ? (n % 2 ? 1 : -1) : n % 2 ? 1 : -1, m === 4 ? 0 : 1);
          if (m !== 7) { A.beast('ox', 510, 240, 0.8, now); A.beast('deer', 590, 238, 0.8, now, { face: -1 }); A.beast('lion', 740, 244, 0.8, now, { face: -1, rest: 1 }); A.beast('camel', 560, 226, 0.7, now, { face: -1 }); A.beast('hare', 470, 252, 1.1, now); for (let n = 0; n < 3; n++) A.bird(626 + n * 16, 219 + n * 2, 0.7, now, { fly: 0, face: -1, kind: ['dove', 'swift', 'gold'][n] }); }
        }
      });
      if (p.rain > 0.02) S.rain(now, 0.5 * p.rain);
    },
    /** 鹿不认他了。run 跑出去；all 别的动物也都走远 */
    slope({ s, now, p, B }) {
      const v = cam(p, now), r = B.p.run, all = B.p.all; wash(PAL.day, -140, 190); lens(v, 0.14, () => sunAt(80, 30, 14)); lens(v, 0.2, () => clouds(now, 1)); lens(v, 0.35, () => ridge(182, 34, '#8fa8a0', 0.011, 2)); lens(v, 0.55, () => ridge(206, 24, '#8ea472', 0.013, 5));
      lens(v, 1, () => {
        const gy = (x) => (x < 200 ? 238 : 238 - (x - 200) * 0.09); poly([[-1500, 900], [-1500, 246], [-200, 240], [200, 238], [700, 193], [1900, 170], [1900, 900]], '#9aa663'); for (let n = 0; n < 60; n++) { const x = -420 + n * 26, y = gy(x) + 10 + (n % 5) * 13; limb([[x, y], [x - 3, y - 7]], '#6f8f4a', 2); limb([[x, y], [x + 3, y - 8]], '#a5c065', 2); }
        S.bush(30, 240, 1.1); S.rock(420, 226, 0.8);
        if (all) { const L = [['doe', 250, 0.7], ['sheep', 200, 0.8], ['ox', 330, 0.75], ['goat', 470, 0.8], ['lion', 420, 0.75], ['hare', 300, 1.2], ['wolf', 500, 0.8], ['camel', 560, 0.7]]; for (const [q, x, k] of L) { const u = x + 20 + s * 17; A.beast(q, u, gy(u) + 4, k, now * 1.6 + x, { go: 1 }); } for (let n = 0; n < 9; n++) A.bird(200 + n * 34 + s * 16, 120 - (n % 4) * 20 - s * 7, 0.6, now + n, { kind: ['dove', 'swift', 'red', 'gold', 'raven'][n % 5] }); }
        const jump = r ? ramp(s, 0.8, 1.2) : 0, dx = r ? (all ? 200 + s * 24 : Math.max(0, s - 1.3) * 30) : 0, x = 292 + dx; const f = r && s > 1.1 ? 1 : r ? -1 : -1; if (x < 900) put(0, dx > 0 && !all ? -Math.abs(Math.sin(s * 5)) * 11 : 0, 1, () => A.beast('deer', x, gy(x) + 2, 0.95, now * 2, { face: all ? 1 : f, go: dx > 0 ? 1 : 0 }));
        const away = jump > 0.5 || all; person('noah', 176, 240, { lean: away ? 0.04 : 0.16, nod: away ? -0.02 : 0.05, h1: [38, away ? -48 : -56] }); for (let n = 0; n < 6; n++) { const hx0 = 176 + 40, hy0 = 240 - (away ? 48 : 56); limb([[hx0 - 1, hy0], [hx0 + 6 + n * 2.6, hy0 - 13 + n * 2.6 + (away ? 6 : 0)]], n % 2 ? '#7fa04e' : '#a5c065', 2.2); }
      });
    },
    /** 第一顿有肉的饭 */
    meal({ now, p }) {
      const v = cam(p, now); wash(PAL.dusk, -140, 190); lens(v, 0.14, () => stars(0.4, now)); lens(v, 0.35, () => ridge(188, 30, '#6d4a70', 0.011, 1)); lens(v, 0.5, () => ridge(208, 22, '#5c4562', 0.013, 3));
      lens(v, 1, () => {
        flat(232, '#5f5a44'); grass(-460, 54, 25, 246, '#4f6440', '#7f8a4c'); S.tent(-60, 234, 1.2, 0.7); S.tent(480, 236, 1.1, 0.6); if (p.light > 0.01) S.above(150, 200, p.light, now);
        for (const [q, x, f] of [['noahwife', 66, 1], ['shemwife', 28, 1], ['shem', 306, -1], ['ham', 344, -1], ['hamwife', 384, -1]]) person(q, x, 238, { k: wife(q), face: f, sit: 1, seat: 12, legs: 'cross', nod: 0.12, h1: [25, -26], h2: [20, -24] });
        glow(204, 210, 170, 0.5, '255,180,100'); person('noah', 118, 240, { sit: 1, seat: 12, legs: 'cross', nod: p.light > 0.3 ? -0.32 : 0.12, h1: [26, -30], h2: [20, -26] });
        for (const x of [166, 242]) { limb([[x, 240], [x, 178]], '#6b4a34', 4); limb([[x - 6, 170], [x, 178], [x + 6, 170]], '#6b4a34', 3.4); } for (const [a, b] of [[-20, 4], [16, -4]]) limb([[204 + a, 236 + b * 0.4], [204 - a, 240]], '#5a3a2a', 7); S.blaze(204, 238, 34, 26, now);
        limb([[156, 176], [252, 176]], '#8a5f45', 3); limb([[204, 176], [204, 188]], '#3a3034', 2); // 锅
        poly([[180, 190], [228, 190], [224, 210], [214, 217], [194, 217], [184, 210]], '#3f3438'); oval(204, 190, 24, 5, '#5a4a4c'); oval(204, 190, 20, 3.6, '#a8643c'); for (const x of [196, 206, 214]) oval(x, 189 + Math.sin(now * 3 + x) * 0.8, 4, 2.2, '#8a4a2e'); for (let n = 0; n < 7; n++) { const u = mod(now * 0.2 + n / 7, 1); oval(204 + Math.sin(u * 8 + n) * 8, 184 - u * 60, 4 + u * 8, 4 + u * 7, `rgba(246,232,220,${0.26 * (1 - u)})`); }
        for (const [x, y] of [[92, 238], [276, 238]]) { oval(x, y, 11, 3.6, '#8a5a3a'); oval(x, y - 1.4, 8, 2, '#c98a5a'); }
      });
    },
    /** 很老的故事：两个人走进田里，一个人回来 */
    cain({ s, now, p, B }) {
      const v = cam(p, now), back = ramp(s, B.dur * 0.42, B.dur * 0.56); wash(tint(['#c98a58', '#e8b878', '#f8e2ae'], ['#33284e', '#7a4a66', '#c8785c'], back), -140, 190); lens(v, 0.14, () => sunAt(300, lerp(70, 168, back), 18)); lens(v, 0.4, () => ridge(200, 24, mix('#b08a5e', '#5a3f5a', back), 0.012, 2));
      lens(v, 1, () => {
        flat(232, mix('#b98a4c', '#6a4a4a', back)); const gone = back > 0.5, x = gone ? lerp(300, 130, cl((s - B.dur * 0.52) / (B.dur * 0.42))) : lerp(80, 330, cl(s / (B.dur * 0.46)));
        const W = (x0, y, h) => { for (let u = x0; u < 900; u += 9) { const i = Math.round(u / 9), hh = h * (0.85 + RN[i] * 0.3), sw = Math.sin(now * 1.3 + u * 0.03) * 5, yy = y + RN[i + 50] * 6; limb([[u, yy], [u + sw * 0.4, yy - hh * 0.5], [u + sw, yy - hh]], mix(i % 2 ? '#d8a83e' : '#e6bd58', '#6a4552', back), 2.6); oval(u + sw, yy - hh - 4, 2.6, 6, mix('#f0cf74', '#8a5a58', back), 0.2); } }; const F = () => W(250, 238, 62); if (gone) F();
        const st = s < B.dur * 0.94 ? now * 5 : null; if (gone) person('cain', x, 240, { face: -1, step: st, nod: 0.38, lean: 0.12 }); else { person('abel', x + 34, 240, { step: now * 5 + 1 }); person('cain', x - 8, 240, { step: now * 5 }); } if (!gone) F();
        W(260, 262, 50); S.rock(40, 246, 0.8);
      });
    },
    /** 方舟还漂着的时候 */
    sea({ now, p }) {
      const v = cam(p, now); wash(PAL.clear, -140, 180); lens(v, 0.2, () => clouds(now, 0.8)); lens(v, 0.3, () => { const q = [[-1500, 900], [-1500, 162], [1900, 162], [1900, 900]]; poly(q, '#6f9fb0'); });
      const wat = (y, c, a, o) => { const f = (x) => y + Math.sin(x * 0.021 + now * 0.9 + o) * a + Math.sin(x * 0.05 - now * 1.2 + o * 2) * a * 0.4, q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, f(x)]); q.push([1900, 1100]); poly(q, c); for (let x = -1480 + o * 23; x < 1900; x += 86) limb([[x - 11, f(x - 11) + 6], [x, f(x) + 5], [x + 11, f(x + 11) + 6]], 'rgba(232,244,244,.25)', 2); };
      lens(v, 0.7, () => wat(182, '#4f8ba3', 2, 1)); lens(v, 1, () => { S.above(200, 200, 0.9, now); A.ark(200, 207 + Math.sin(now * 0.9) * 2, 0.42, { rot: Math.sin(now * 0.7) * 0.012, lit: 0.9 }); wat(202, '#3f86a8', 3, 0); wat(222, '#34769a', 3.4, 2); wat(250, '#2b678b', 4, 4); });
    },
    /** 山谷里的帐棚越来越多。n 有多少 */
    valley({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; wash(PAL.day, -140, 190); lens(v, 0.14, () => sunAt(320, 30, 14)); lens(v, 0.2, () => clouds(now, 1)); lens(v, 0.35, () => ridge(176, 34, '#8fa8a0', 0.011, 1)); lens(v, 0.55, () => ridge(196, 22, '#8ea472', 0.013, 3));
      lens(v, 1, () => {
        flat(208, '#9aa663'); poly([[-1500, 262], [-300, 246], [120, 238], [420, 214], [700, 206], [1900, 204], [1900, 214], [720, 216], [470, 226], [200, 256], [-240, 272], [-1500, 294]], m ? '#5b94a8' : '#9aa663'); grass(-460, 54, 25, m ? 274 : 246, '#6f8f4a', '#a5c065');
        const T = []; for (let n = 0; n < 46; n++) { const row = n % 4, x = -330 + RN[n + 7] * 1000, y = 212 + row * 7 + RN[n + 50] * 5; T.push([x, y, 0.2 + row * 0.06, n]); } T.sort((a, b) => a[1] - b[1]);
        if (m) for (const [x, y, k, n] of T) { const u = cl(p.n * 50 - n - 2); if (u <= 0) continue; S.tent(x, y, k * u, 0, ['#4a3a40', '#6a4f42', '#5a4a58'][n % 3], '#352a32'); if (n % 5 === 0) for (let q = 0; q < 4; q++) { const t = mod(now * 0.12 + q / 4, 1); oval(x + 8 * Math.sin(t * 5), y - 16 - t * 40, 2 + t * 4, 2 + t * 4, `rgba(240,240,236,${0.35 * (1 - t)})`); } if (n % 2) A.speck(x + 24, y + 4, 9 + k * 14, ['#c9b48a', '#a86a7a', '#5a8a94'][n % 3]); }
        if (m) { S.tent(20, 296, 1, 0); person('noah', 118, 300, { sit: 1, seat: 16, nod: -0.05, face: 1, h1: [24, -34] }); box(98, 286, 34, 14, '#8a6442', 3); person('elder', 178, 302, { face: -1, k: 0.96 }); person('child', 206, 304, { k: 0.62, face: -1 }); person('child', 232, 306, { k: 0.5, face: -1 }); } else {
          S.tent(-60, 236, 1.2, 0.2); S.tent(470, 236, 1.1, 0.2); person('noah', 72, 239, { sit: 1, seat: 12, legs: 'cross', h1: [25, -24] }); person('ham', 226, 240, { h1: [24, -56], h2: [18, -54], lean: 0.1, nod: 0.1 }); person('child', 252, 240, { k: 0.6, face: -1, h1: [6, -76] }); person('hamwife', 292, 240, { k: 0.94, face: -1 }); person('shem', 346, 240, { face: -1 }); person('shemwife', 376, 240, { k: 0.94, face: -1 }); person('japheth', 8, 240, { face: 1 });
          const t = now * 1.7; for (let n = 0; n < 2; n++) { const x = 146 + Math.sin(t * 0.5 + n * 1.2) * 40; person('child', x, 246, { k: 0.52, face: Math.cos(t * 0.5 + n * 1.2) > 0 ? 1 : -1, step: t * 4 + n }); } }
      });
    },
    /** 葡萄园。m: 1 挖坑插枝 2 看着它长 */
    vine({ s, now, p, B }) {
      const m = B.p.m, bw = B.p.bow; if (!m) p.grow = 1; const v = cam(p, now); wash(bw ? tint(PAL.clear, PAL.storm, 0.4) : PAL.day, -140, 190); lens(v, 0.14, () => sunAt(bw ? 40 : 90, bw ? 60 : 34, 14)); lens(v, 0.2, () => { clouds(now, 1); if (bw) for (let n = 0; n < 8; n++) { oval(150 + n * 90, 14 + (n % 3) * 16, 96, 30, n % 2 ? '#667384' : '#5b6879'); } });
      lens(v, 0.35, () => { ridge(180, 34, '#8fa8a0', 0.011, 4); if (bw) rainbow(260, 230, 180, ramp(s, 0.4, 3.4), 0.8); }); lens(v, 0.5, () => ridge(204, 24, '#8ea472', 0.013, 1));
      lens(v, 1, () => {
        const gy = (x) => 236 - Math.sin(cl((x + 200) / 900) * Math.PI) * 14; { const q = [[-1500, 900], [-1500, 236]]; for (let x = -200; x <= 700; x += 20) q.push([x, gy(x)]); q.push([1900, 236], [1900, 900]); poly(q, '#a8824f'); } for (let r = 0; r < 4; r++) limb([[-600, 256 + r * 20], [200, 244 + r * 20], [1100, 256 + r * 20]], '#8f6c40', 3);
        const fruit = m === 2 ? ramp(s, 4.4, 7) : m ? 0 : 1, u = m === 1 ? 0 : m === 2 ? ramp(s, 0.4, 4.6) : 1;
        if (m === 1) { for (let n = 0; n < 7; n++) { const x = -80 + n * 44; if (x > 200) break; oval(x, gy(x) + 8, 11, 3.6, '#6e4c30'); limb([[x, gy(x) + 8], [x + 1, gy(x) - 20]], '#5d4030', 3); limb([[x, gy(x) - 10], [x + 6, gy(x) - 18]], '#7fa04e', 2.4); } const w = Math.sin(now * 2.4) * 0.5 + 0.5; person('noah', 206, 236, { lean: 0.5 + w * 0.12, nod: 0.2, h1: [34, lerp(-34, -20, w)], h2: [28, lerp(-30, -16, w)] }); const X = 206 + 34, Y = 236 + lerp(-34, -20, w); limb([[X - 14, Y - 20], [X + 14, Y + 22]], '#8a5a34', 3.4); poly([[X + 10, Y + 16], [X + 20, Y + 18], [X + 16, Y + 30], [X + 6, Y + 25]], '#6a6468'); oval(256, 238, 14, 4.4, '#6e4c30'); for (let n = 0; n < 5; n++) oval(276 + n * 5, 236 - (n % 2) * 4, 5, 4, '#7a5636'); limb([[150, 236], [186, 230]], '#5d4030', 3); limb([[148, 232], [188, 234]], '#6b4a34', 3); person('noahwife', 330, 236, { k: 0.94, face: -1, h1: [20, -40] }); S.jar(364, 238, 0.8); }
        else { for (let r = 0; r < 2; r++) for (let n = 0; n < 13; n++) { const x = -250 + n * 78 + r * 36, y = gy(x) + 4 + r * 36; grape(x, y, 1.05 + r * 0.35, u, fruit, now + n); if (r === 0 && n === 6 && m === 2) person('noah', 262, 240, { face: -1, nod: 0.05, h1: [26, -48] }); } }
        if (bw) for (let n = 0; n < 9; n++) { const q = mod(now * 0.5 + RN[n], 1); oval(-60 + n * 62, 200 + q * q * 60, 1.4, 2.6, `rgba(226,240,246,${0.9 * (1 - q)})`); }
      });
    },
    /** 夜里，帐棚外面。m: 0 只有帐棚和酒罐 1 含出来告诉兄弟 2 拿外衣 3 倒退着走进去 */
    night({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; wash(PAL.night, -140, 190); lens(v, 0.12, () => { stars(1, now); glow(330, 30, 90, 0.5, '200,215,255'); oval(330, 30, 13, 13, '#f1ecd8'); }); lens(v, 0.4, () => ridge(200, 26, '#2a2f56', 0.012, 2));
      lens(v, 1, () => {
        flat(232, '#3a3f4e'); grass(-460, 54, 25, 248, '#3c5048', '#55684f'); bigTent(70, 236, 0.75); jug(182, 240, 0.9); jug(28, 246, 0.8, 1.5); cup(206, 242, 0.9, 1.7); poly([[212, 243], [226, 241], [232, 244], [220, 246]], '#6a2f4a');
        for (const [a, b] of [[-14, 2], [14, 0]]) limb([[400 + a, 240 + b], [400 - a, 240]], '#5a3a2a', 6); S.blaze(400, 238, 26, 26, now); glow(400, 210, 150, 0.4, '255,180,100');
        const drape = (xa, xb, y, k, sw) => { const X = (u) => xa + u * k, Y = (u) => y - u * k; g.beginPath(); g.moveTo(xb, Y(84)); g.quadraticCurveTo(X(4), Y(90), X(-10), Y(84)); g.quadraticCurveTo(X(-20), Y(56), X(-34) + sw, Y(16)); g.quadraticCurveTo(X(-20) + sw, Y(9), X(-8) + sw, Y(15)); g.quadraticCurveTo(X(8) + sw, Y(8), xb - 4, Y(17)); g.closePath(); g.fillStyle = '#b8505f'; g.fill(); for (const u of [-22, -9, 6]) limb([[X(u * 0.4), Y(78)], [X(u * 0.8), Y(48)], [X(u) + sw, Y(17)]], '#9a3f50', 2.2); limb([[X(-33) + sw, Y(18)], [X(-20) + sw, Y(12)], [X(-8) + sw, Y(17)], [X(8) + sw, Y(11)], [xb - 5, Y(19)]], '#f0c46a', 2.6); }; // 外衣垂在背后
        const collar = (xa, xb, y, k) => { limb([[xa - 11 * k, y - 78 * k], [xa - 2 * k, y - 87 * k], [xa + 9 * k, y - 82 * k], [(xa + xb) / 2, y - 79 * k], [xb - 5 * k, y - 86 * k], [xb + 8 * k, y - 82 * k]], '#c95f6e', 8 * k); }; // 搭在两个人肩上的那一段
        if (m === 1) { const u = cl(s / 3); person('ham', lerp(150, 292, u), 240, { k: 0.86, step: u < 1 ? now * 5 : null, nod: 0.02, h1: u >= 1 ? [28 + Math.sin(now * 2) * 3, -56] : undefined, h2: u >= 1 ? [-22, -58] : undefined }); person('shem', 340, 240, { k: 0.86, face: -1 }); person('japheth', 366, 242, { k: 0.86, face: -1 }); }
        if (m === 2) { const u = ramp(s, 1.6, 3.4); person('ham', 262, 240, { k: 0.86, nod: 0.05 }); const f = s > 1.4 ? 1 : -1; if (u > 0.01) fade(u, () => drape(324, 350, 242, 0.86, Math.sin(now) * 1.5)); person('japheth', 350, 240, { k: 0.86, face: f, nod: 0.04, h1: [14, -74] }); person('shem', 324, 242, { k: 0.86, face: f, nod: 0.04, h1: [14, -74] }); if (u > 0.01) fade(u, () => collar(324, 350, 242, 0.86)); }
        if (m === 3) { const u = cl(s / 6.6), x = lerp(300, 104, u), st = u < 1 ? -now * 4.4 : null, k = 0.8; person('ham', 372, 240, { k: 0.86, face: -1, nod: 0.25 }); drape(x, x + 24, 240, k, u < 1 ? Math.sin(now * 4) * 2 : 0); person('japheth', x + 24, 238, { k, step: st, nod: 0.02, h1: [14, -74] }); person('shem', x, 240, { k, step: st === null ? null : st + 1.4, nod: 0.02, h1: [14, -74] }); collar(x, x + 24, 240, k); }
      });
    },
    /** 早上，父亲和三个儿子。最后一刻先回到方舟里那盏灯，再看现在 */
    dawn({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now);
      if (m === 3 && s < 3) { const q = { cx: 110, cy: 146, z: lerp(1.5, 1.7, s / 3) }; wash(['#0d090b', '#1a1112', '#2b1c18']); lens(q, 1, () => { A.hold(232, { now, lamp: 0.95, sway: 0.8 }); for (const [w, x, f, d] of [['shem', 78, 1, 0.1], ['japheth', 142, -1, 0.1], ['ham', 110, 1, 0.05]]) person(w, x, 235, { k: 0.8, face: f, sit: 1, seat: 11, legs: 'cross', nod: d, h1: [22, -26] }); }); if (s > 2.6) { g.fillStyle = `rgba(7,12,28,${cl((s - 2.6) / 0.4)})`; g.fillRect(-1600, -900, 3600, 2200); } return; }
      wash(['#6d7fa8', '#c9a0a0', '#f6d6a4'], -140, 190); lens(v, 0.14, () => sunAt(360, 150, 16)); lens(v, 0.2, () => clouds(now, 0.8)); lens(v, 0.35, () => ridge(186, 30, '#9a8a9c', 0.011, 2)); lens(v, 0.5, () => ridge(206, 22, '#8f8a74', 0.013, 4));
      lens(v, 1, () => {
        flat(232, '#9a9a62'); grass(-460, 54, 25, 248, '#6f8f4a', '#b5bd6c'); bigTent(30, 236, 0); S.rock(470, 246, 0.9); jug(-6, 246, 0.8, 1.5);
        const wake = B.at.startsWith('挪亚酒醒'); person('noah', 104, 240, { nod: wake ? 0.32 : 0, h1: wake ? [12, -88] : m === 1 ? [36, -58] : m === 2 ? [34, -78] : undefined, h2: m === 2 ? [30, -76] : undefined });
        if (m === 1) { person('ham', 262, 240, { face: -1, nod: 0.32 }); person('child', 294, 241, { k: 0.72, face: -1, nod: 0.1, h1: [16, -50] }); person('shem', 392, 240, { face: -1, nod: 0.1 }); person('japheth', 424, 240, { face: -1, nod: 0.1 }); }
        if (m === 2) { person('shem', 200, 240, { face: -1, nod: 0.3 }); person('japheth', 234, 240, { face: -1, nod: 0.3 }); }
        if (m === 3) { person('shem', 190, 240, { face: -1, nod: 0.1 }); person('japheth', 222, 240, { face: -1, nod: 0.1 }); person('ham', 372, 240, { face: 1, nod: 0.22 }); person('child', 402, 241, { k: 0.72, face: -1 }); }
      });
    },
    /** 他不在了：帐棚门口的手杖、灯 */
    last({ s, now, p }) {
      const v = cam(p, now); wash(PAL.dusk, -140, 190); lens(v, 0.14, () => { stars(0.5, now); sunAt(330, 156, 18); }); lens(v, 0.4, () => ridge(200, 26, '#6d4a70', 0.012, 2));
      lens(v, 1, () => { flat(232, '#6a6048'); grass(-460, 54, 25, 248, '#56683f', '#8a8a50'); bigTent(80, 236, 0.5 * (1 - ramp(s, 2, 5.5))); box(206, 222, 40, 6, '#8a6442', 2); for (const x of [211, 240]) box(x, 226, 5, 14, '#6b4a30'); put(196, 240, 1, () => S.staff(0, 0, 82, 1), -0.2); poly([[208, 222], [230, 220], [242, 222], [238, 233], [212, 234]], '#c9a878'); limb([[210, 232], [238, 231]], '#6b4a30', 2.6); grape(330, 242, 1.3, 1, 1, now); grape(410, 244, 1.3, 1, 1, now + 2); S.oil(272, 240, 0.9, now, 1 - ramp(s, 3, 5.5)); });
    },
    /** 往平原去 */
    plain({ s, now, p }) {
      const v = cam(p, now); wash(['#5f8fb8', '#c3c8b8', '#f8dca0'], -140, 190); lens(v, 0.14, () => sunAt(300, 120, 20)); lens(v, 0.2, () => clouds(now, 0.8)); lens(v, 0.4, () => { poly([[-1500, 900], [-1500, 170], [-200, 176], [60, 196], [1900, 198], [1900, 900]], '#b5a878'); poly([[300, 206], [900, 200], [900, 204], [420, 212], [260, 232], [160, 232]], '#8fb8bc'); });
      lens(v, 1, () => {
        const gy = (x) => (x < 100 ? 226 : 226 + cl((x - 100) / 300) * 14); poly([[-1500, 900], [-1500, 222], [100, 226], [400, 240], [1900, 242], [1900, 900]], '#c3a868'); poly([[-1500, 236], [100, 240], [400, 254], [1900, 256], [1900, 276], [400, 280], [60, 262], [-1500, 256]], '#d8c088'); grass(-460, 54, 28, 268, '#8f9a56', '#b9bd72');
        const L = ['man', 'woman', 'donkey', 'man2', 'child', 'camel', 'woman2', 'man', 'sheep', 'sheep', 'elder', 'woman', 'camel', 'man2', 'child', 'woman2', 'donkey', 'man', 'woman', 'man2', 'camel', 'man']; let o = 330 + s * 24; // 走在最前面的人
        const row = L.map((q) => { const x = o; o -= q === 'camel' ? 84 : q === 'donkey' ? 66 : q === 'sheep' ? 34 : 38; return [q, x]; }); for (const [q, x] of row.reverse()) { const y = gy(x) + 20; if (q === 'camel') S.camel(x - 20, y, 0.85, now, { load: 1, go: 1 }); else if (q === 'donkey') S.donkey(x - 14, y, 0.9, now, { load: 1, go: 1 }); else if (q === 'sheep') S.sheep(x, y, 0.9, now); else { person(q, x, y, { k: q === 'child' ? 0.55 : 0.84, step: now * 4.6 + x * 0.05, h1: q === 'man' ? [20, -56] : undefined }); if (q === 'man') limb([[x + 17, y - 74], [x + 17, y]], '#8a5a34', 2.6); } }
        S.dust(262, now, 0.12);
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
