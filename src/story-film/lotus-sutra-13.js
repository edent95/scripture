// 《妙法莲华经》第 13 章，「讲成故事」：谁敢留在这个世界讲经？弟子们说愿意，不过是在别的世界；姨母乔答弥和耶输陀罗站着不说话，佛说出了她们的名字；最后菩萨们答应了，知道会挨骂也去。
// 佛、菩萨只画光；小时候的佛也只是姨母怀里的一团光。sky 是半空中的法会（和第 12 章同一座塔）。以后去讲经的人画成出家人，胸前有一点光。
import { TAU, cl, lerp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const SKY = { cx: 200, cy: 150, z: 0.9, two: 0, men: 0, women: 0, look: 0, name: 0, both: 0, host: 0, wen: 0, happy: 0 };
const START = {
  sky: SKY, skyMen: { ...SKY, two: 1, cx: 120, cy: 180, z: 1.5 }, skyAunt: { ...SKY, women: 0, cx: 160, cy: 170, z: 1.2 }, skyName: { ...SKY, women: 1, look: 1, cx: 150, cy: 180, z: 1.8 }, skyWife: { ...SKY, women: 1, both: 1, cx: 110, cy: 180, z: 1.8 }, skyGlad: { ...SKY, women: 1, both: 1, name: 1, cx: 130, cy: 176, z: 1.5 }, skyHost: { ...SKY, host: 0.12, cx: 260, cy: 150, z: 1.3 }, skyVow: { ...SKY, host: 1, cx: 220, cy: 120, z: 0.8 }, skyEnd: { ...SKY, host: 1, wen: 1, cx: 200, cy: 150, z: 0.8 },
  skyMind: { ...SKY, two: 1, men: 1, cx: 90, cy: 184, z: 1.8 }, skySix: { ...SKY, women: 1, cx: 130, cy: 176, z: 1.7 },
  other: { cx: 140, cy: 150, z: 1.1, go: 0 }, cradle: { cx: 200, cy: 150, z: 1.1, rock: 0 }, delight: { cx: 200, cy: 150, z: 1.1, on: 0 }, leave: { cx: 200, cy: 150, z: 1.1, go: 0 }, good: { cx: 200, cy: 150, z: 1.1, on: 0 }, ten: { cx: 200, cy: 150, z: 1.2, on: 0 },
  stick: { cx: 200, cy: 150, z: 1.1, up: 0 }, rags: { cx: 200, cy: 150, z: 1.1, coin: 0 }, court: { cx: 200, cy: 150, z: 1.1, say: 0 }, laugh: { cx: 200, cy: 150, z: 1.1, on: 0 }, belt: { cx: 200, cy: 150, z: 1.1, tie: 0 }, out: { cx: 200, cy: 150, z: 1.1, x: 262, shut: 0 }, road: { cx: 200, cy: 150, z: 1.1, shift: 0 }, door: { cx: 200, cy: 150, z: 1.1, open: 0, give: 0 },
};
export const BEATS = chain(START, [
  ['塔停在半空中', 'sky', 7, { cx: 208, cy: 140, z: 0.98 }],
  ['先开口的是两位菩萨', 'sky', 7, { two: 1, cx: 200, cy: 156, z: 1.5 }],
  ['他们知道那时候的人', 'sky', 7, { cx: 204, cy: 150, z: 2.1 }],
  ['接着，五百个比丘也站了起来', 'skyMen', 7, { men: 1, cx: 100, cy: 190, z: 1.8 }],
  ['又有八千个比丘合起手掌', 'other', 8, { go: 1, cx: 214, cy: 146, z: 1.1 }],
  ['心里常常怀着恶意', 'skyMind', 6, { cx: 62, cy: 184, z: 2.4 }],
  ['女弟子那边有人站了起来', 'skyAunt', 7, { women: 1, cx: 146, cy: 186, z: 1.9 }],
  ['是这位姨母把他抱大的', 'cradle', 9, { rock: 1, cx: 196, cy: 166, z: 1.6 }],
  ['她身后站着六千个比丘尼', 'skySix', 7, { cx: 96, cy: 180, z: 1.35 }],
  ['佛看见了', 'skySix', 7, { look: 1, cx: 214, cy: 160, z: 1.4 }],
  ['没有听到自己的', 'skyName', 6, { cx: 162, cy: 186, z: 2.9 }],
  ['佛说，他早就说过了', 'skyName', 7, { name: 0.5, cx: 236, cy: 164, z: 1.8 }],
  ['她以后会成佛', 'delight', 9, { on: 1, cx: 200, cy: 154, z: 1.3 }],
  ['一个都没有落下', 'skyName', 7, { name: 1, cx: 80, cy: 186, z: 1.5 }],
  ['还有一个人站在那里', 'skyWife', 6, { cx: 100, cy: 188, z: 2.6 }],
  ['那天夜里他离开王宫', 'leave', 9, { go: 1, cx: 204, cy: 156, z: 1.25 }],
  ['这时她心里想', 'skyWife', 6, { cx: 106, cy: 180, z: 3 }],
  ['她没有说出来，佛却知道了', 'skyWife', 7, { name: 1, cx: 206, cy: 164, z: 1.5 }],
  ['她也会成佛', 'good', 8, { on: 1, cx: 200, cy: 150, z: 1.25 }],
  ['姨母和妻子站在一起', 'skyGlad', 7, { happy: 1, cx: 136, cy: 186, z: 2.3 }],
  ['她们也愿意去讲这部经', 'skyGlad', 6, { cx: 120, cy: 170, z: 1.1 }],
  ['还是没有人说要留在这个世界', 'skyHost', 7, { look: 1, cx: 220, cy: 130, z: 1.05 }],
  ['他们全都站了起来', 'skyHost', 8, { host: 1, cx: 210, cy: 110, z: 0.8 }],
  ['他们心里一震', 'skyVow', 6, { cx: 90, cy: 80, z: 1.6 }],
  ['然后，他们一起回答了', 'ten', 9, { on: 1, cx: 200, cy: 150, z: 0.9 }],
  ['他们知道会遇上什么', 'skyVow', 6, { cx: 250, cy: 130, z: 1.3 }],
  ['举起棍棒要打', 'stick', 8, { up: 1, cx: 204, cy: 164, z: 1.4 }],
  ['会有人披着破布衣', 'rags', 8, { coin: 1, cx: 200, cy: 170, z: 1.5 }],
  ['这些人会到国王面前', 'court', 8, { say: 1, cx: 186, cy: 160, z: 1.2 }],
  ['还会有人笑他们', 'laugh', 7, { on: 1, cx: 204, cy: 166, z: 1.5 }],
  ['系紧忍耐的腰带', 'belt', 8, { tie: 1, cx: 200, cy: 172, z: 1.9 }],
  ['会有人皱着眉头看他们', 'out', 8, { x: 120, shut: 1, cx: 190, cy: 166, z: 1.35 }],
  ['我们不在乎身体和性命', 'out', 6, { x: 96, cx: 110, cy: 176, z: 2 }],
  ['就往下一个地方走', 'road', 9, { shift: 300, cx: 214, cy: 156, z: 1.25 }],
  ['有人开了门', 'door', 9, { open: 1, give: 1, cx: 210, cy: 170, z: 1.6 }],
  ['我们会做您的使者', 'skyVow', 7, { cx: 224, cy: 150, z: 1.05 }],
  ['这一回，没有一个人说', 'skyVow', 6, { cx: 120, cy: 100, z: 0.78 }],
  ['文殊，也听见了', 'skyEnd', 8, { wen: 1, cx: 186, cy: 156, z: 1.9 }],
]);

const MORE = {
  aunt: { skin: '#a8714a', hair: '#2a2026', top: '#4f9a8c', edge: '#f6d98c', cloth: '#4f9a8c', shade: '#3a7a70', sash: '#f0b451', gown: 1, bun: 1 },
  wife: { skin: '#b57c55', hair: '#241a22', top: '#c9566a', edge: '#f6d98c', cloth: '#c9566a', shade: '#a03f54', sash: '#f0b451', gown: 1, bun: 1 },
  envoy: { skin: '#a8704a', hair: 'rgba(0,0,0,0)', stubble: '#865536', top: '#e08a45', edge: 'rgba(0,0,0,0)', cloth: '#e08a45', shade: '#b86a2c', sash: '#b86a2c', gown: 1, robe: 1, shaved: 1 },
  ragged: { skin: '#9a6644', hair: '#5a4a44', top: '#8a7a68', edge: '#a89884', cloth: '#8a7a68', shade: '#6c5e50', sash: '#5a4a3a', beard: '#5a4a44', gown: 1 },
};
const sets = (K) => {
  const { g } = K, S = lotusStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, seat, cam, flat, curve, shape, u1, tree, beam } = S;
  const br = (now, i = 0) => Math.sin(now * 1.3 + i) * 0.5;
  const cloud = (x, y, k, a = 0.9, c = '255,250,240') => { for (const [u, w, h] of [[-44, 42, 12], [-14, 48, 18], [24, 46, 16], [54, 34, 11]]) oval(x + u * k, y - (h - 12) * k, w * k, h * k, `rgba(${c},${a})`); };
  const word = (x0, y0, x1, y1, now, a = 1, m = 7, c = '255,250,214') => { for (let n = 0; n < m; n++) { const u = u1(n / m + now * 0.18); oval(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 12, 2, 2, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  const book = (x, y, k, rot = 0) => put(x, y, k, () => { box(-24, -7, 48, 14, '#8a4a2a', 2); for (let n = 0; n < 4; n++) limb([[-22, -4 + n * 2.8], [22, -4 + n * 2.8]], '#f0dcae', 1.7); for (const u of [-10, 10]) limb([[u, -8], [u, 8]], '#c2413c', 2.4); }, rot);
  /** 以后去讲经的人：抱着经，胸前一点光 */
  const envoy = (x, y, now, o = {}) => { glow(x + 6, y - 60, 46, 0.5, '255,226,150'); person('envoy', x, y, { breath: br(now), h1: [20, -58], h2: [16, -50], ...o }); };
  const CS = ['255,176,86', '200,226,255', '178,236,206', '214,186,255', '255,190,190', '240,226,140'];
  const orb = (x, y, r, c, a = 1) => { oval(x, y, r * 2.3, r * 2.3, `rgba(${c},${0.22 * a})`); oval(x, y, r * 1.45, r * 1.45, `rgba(${c},${0.45 * a})`); oval(x, y, r * 0.72, r * 0.72, `rgba(255,253,240,${a})`); };
  const TS = 318;
  const sky = ({ now, p }) => {
    const v = cam(p, now); wash(['#2f6f9c', '#74b4c6', '#d8e4c8', '#f7e2b4'], -160, 240); lens(v, 0.14, () => { glow(60, 14, 100, 0.5, '255,232,176'); oval(60, 14, 16, 16, '#fff0c4'); }); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) cloud(-520 + n * 170 + Math.sin(now * 0.2 + n) * 6, 190 + RN[n] * 40, 1.1, 0.5); });
    lens(v, 1, () => {
      if (p.host > 0.01) for (let r = 0; r < 6; r++) for (let n = 0; n < 34; n++) { const i = r * 34 + n, on = cl(p.host * 1.5 - RN[i % 500] * 0.5), k = 0.55 + r * 0.13, x = -470 + n * 38 + (r % 2) * 19 + RN[(i + 70) % 500] * 14, y = -70 + r * 34 + (1 - on) * 26 + Math.sin(now + i) * 1.6; if (on < 0.03 || (Math.abs(x - TS) < 94 && y > -62)) continue; S.lotus(x, y + 11 * k, 0.5 * k, '#f3b3c0', '#fbdbe0'); orb(x, y, 7 * k, CS[i % 6], on); }
      for (let n = -8; n < 14; n++) cloud(n * 124, 262 + (n % 2) * 6, 1.5, 0.95, '246,236,224'); box(-1600, 262, 3600, 700, '#f0e4d6');
      S.tower(now, 1 + p.look * 0.2, { x: TS, k: 0.86 });
      const w = p.women, L = w > 0.02 ? -20 : 40; listeners(-620, L, 222, 24, 3, 0.5, now, { lay: 0.4 }); listeners(420, 1000, 222, 19, 3, 0.5, now, { face: -1, o: 90 });
      if (p.two > 0.02) { bodhisattva('bhaishajyaraja', 184, lerp(190, 164, p.two), now, { r: 10, a: cl(p.two * 2) }); bodhisattva('pratibhana', 226, lerp(186, 154, p.two), now, { r: 10, a: cl(p.two * 2) }); }
      if (p.wen > 0.02) bodhisattva('manjushri', 196, 166, now, { r: 13, a: p.wen });
      if (w > 0.02 || p.women > 0) {
        for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) fade(cl(w * 3 - n * 0.2), () => person(n % 2 ? 'nun' : 'nun2', -70 + n * 24 + r * 12, 246 + r * 9, { k: 0.76, breath: br(now, n + r * 3), nod: -0.08, h1: [16, -62], h2: [15, -60] }));
        const st = cl(w * 1.6), sit = 1 - st; if (p.both > 0.02) person('yashodhara', 106, 260, { breath: br(now, 2), nod: p.name > 0.5 ? -0.16 : 0.16, h1: [18, -66], h2: [17, -63] });
        person('gotami', 158, 262, { sit, seat: 9, legs: sit > 0.95 ? 'cross' : 'front', breath: br(now), nod: p.name > 0.4 || p.happy > 0.4 ? -0.18 : 0.08, h1: [18, -66 + sit * 26], h2: [17, -63 + sit * 26] });
        if (p.name > 0.02) { const x = p.both > 0.5 && p.happy < 0.1 ? 106 : 158; word(TS - 26, 180, x + 14, 176, now, p.name, 9); glow(x, 190, 70, 0.5 * p.name); } if (p.happy > 0.1) glow(106, 190, 70, 0.5 * p.happy);
      } else { const m = p.men, sit = 1 - cl(m * 1.4); [['monk3', 30, 254, 0.94], ['monk', 66, 258, 1], ['monk2', 104, 262, 1], ['monk4', -8, 256, 0.94]].forEach(([q, x, y, k], i) => person(q, x, y, { k, sit, seat: 9, legs: sit > 0.95 ? 'cross' : 'front', breath: br(now, i), nod: 0.06 + (m > 0.9 ? 0.12 : 0), h1: [18, -64 + sit * 24], h2: [17, -61 + sit * 24] })); }
    });
  };
  const isle = (x, y, k, i, now, body) => put(x, y + Math.sin(now * 0.7 + i) * 2, k, () => { glow(0, -20, 96, 0.55, '255,226,150'); poly([[-60, 0], [60, 0], [38, 18], [10, 36], [-16, 28], [-42, 14]], '#7fb0c4'); oval(0, 0, 61, 9, '#bfe4ea'); tree(-34, 1, 0.42, '#8fc08a', '#6a9f70'); tree(38, 1, 0.34, '#e6bd5c', '#c4953a'); body?.(); });
  const alms = (now, o) => S.street(o, now, { deck: 0 });
  return {
    ...Object.fromEntries(['sky', 'skyMen', 'skyMind', 'skySix', 'skyAunt', 'skyName', 'skyWife', 'skyGlad', 'skyHost', 'skyVow', 'skyEnd'].map((k) => [k, sky])),
    /** 别的世界：远处几座安安静静的小岛；这个世界在底下，暗暗的 */
    other({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#1a2358', '#4a4a8a', '#b08898'] }); lens(v, 1, () => { isle(292, 96, 1, 1, now, () => { for (let n = 0; n < 4; n++) sitter(-14 + n * 12, 3, 0.4, n); }); isle(150, 60, 0.6, 2, now); isle(400, 170, 0.7, 3, now); isle(30, 110, 0.5, 4, now); shape('#3a2f4e', () => { g.moveTo(-900, 262); g.quadraticCurveTo(200, 226, 1300, 262); g.lineTo(1300, 700); g.lineTo(-900, 700); }); for (let n = 0; n < 14; n++) S.hut(-200 + n * 62, 252 + (n % 2) * 8, 0.42, 1); for (let n = 0; n < 7; n++) { const u = cl(p.go * 1.5 - n * 0.08); person(['monk3', 'monk', 'monk2', 'monk4', 'monk', 'monk', 'monk3'][n], lerp(40 + n * 22, 60 + n * 24, u), 272 + (n % 2) * 6, { k: 0.72, breath: br(now, n), nod: -0.2, h1: [18, -64], h2: [17, -61] }); word(56 + n * 24, 214, 270 + n * 4, 92, now + n, 0.6 * u, 3); } }); },
    /** 姨母抱着还是婴孩的佛：只是布里的一团光 */
    cradle({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'dusk' }); lens(v, 1, () => { const q = Math.sin(now * 1.2) * 0.05 * p.rock; S.couch(266, 246, 0.9, '#b08a5a', '#8a6638'); S.lampstand?.(96, 246, 1, now); person('aunt', 192, 246, { lean: q, nod: 0.24, h1: [24, -56], h2: [15, -50], breath: br(now) }); const x = 211 + q * 60, y = 184; glow(x, y - 6, 70, 0.7, '255,226,150'); shape('#fbf3e2', () => { g.moveTo(x - 20, y - 6); g.quadraticCurveTo(x - 4, y + 18, x + 20, y - 2); g.quadraticCurveTo(x + 6, y - 12, x - 20, y - 6); }); buddha(x + 3, y - 6, now, { r: 7, halo: 0, still: 1 }); shape('#e8d6b4', () => { g.moveTo(x - 21, y - 5); g.quadraticCurveTo(x - 12, y + 16, x + 6, y + 12); g.quadraticCurveTo(x + 18, y + 8, x + 21, y - 3); g.quadraticCurveTo(x + 2, y + 7, x - 21, y - 5); }); limb([[x - 14, y + 9], [x + 4, y + 11]], '#a8714a', 5.4); oval(x + 6, y + 11, 4, 3.6, '#a8714a'); }); },
    delight({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { hills: ['#8fb4a0', '#74a08c'], y: 206 }); lens(v, 1, () => { flat(218, '#8fbf86'); for (let n = 0; n < 9; n++) S.blossom?.(-160 + n * 92, 222, 0.7, now + n); S.bodhi(200, 232, 0.95, now, { a: 0.5 * p.on, leaves: 1 }); seat(200, 240, 0.9); fade(cl(p.on * 2), () => buddha(200, 160, now, { r: 21 })); const F = [['child', 90, 0.66], ['farmer', 62, 0.94], ['laywoman', 30, 0.92], ['layman', -4, 0.94], ['child', 306, 0.62], ['merchant', 334, 0.94], ['laywoman', 368, 0.92]]; F.forEach(([w, x, k], i) => { const f = x < 200 ? 1 : -1; person(w, x + f * p.on * 18, 256 + (i % 2) * 5 - Math.abs(Math.sin(now * 3 + i)) * (w === 'child' ? 5 : 0), { k, face: f, breath: br(now, i), nod: -0.12, h1: w === 'child' ? [22, -92] : [20, -62], h2: [15, -56] }); }); }); S.flowers(now, p.on); },
    /** 耶输陀罗的那一夜：床上的婴孩，一团光从门口出去，越走越远 */
    leave({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'night' }); lens(v, 1, () => { S.couch(130, 246, 1.05, '#b08a5a', '#8a6638'); S.sleeper('wife', 124, 213, 1, now, 1); S.baby(160, 209, 0.7, now); const u = p.go; for (let n = 0; n < 9; n++) { const q = u * n / 9; oval(lerp(232, 420, q), 176 - q * 34, 2, 2, `rgba(255,240,196,${0.2 + n * 0.06})`); } buddha(lerp(232, 318, u), 176 - u * 20, now, { r: lerp(13, 9, u), a: 1 - u * 0.15, halo: 0 }); }); },
    good({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#26407c', '#6f86b8', '#f0c8a8'] }); lens(v, 1, () => { for (let n = 0; n < 16; n++) beam(200, 128, n / 16 * TAU + now * 0.04, 640, 40, cl(p.on * 1.4), '255,240,190', 0.34); isle(200, 214, 1.7, 1, now, () => { for (let n = 0; n < 4; n++) sitter(-30 + n * 8 + (n > 1 ? 36 : 0), 5, 0.36, n, { face: n > 1 ? -1 : 1 }); }); seat(200, 212, 0.62); fade(cl(p.on * 2), () => buddha(200, 142, now, { r: 18 })); for (const s of [-1, 1]) { limb([[200 + s * 72, 214], [200 + s * 72, 92]], '#f0b451', 3); S.banner(200 + s * 72, 96, 30, s > 0 ? '#e98a7a' : '#8fe0d4', now); } }); },
    /** 答应的那一声：各色的光往四面八方去 */
    ten({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#141a48', '#3a3a78', '#a8788e'], clouds: 0 }); lens(v, 1, () => { const o = p.on; glow(200, 150, 330, 0.4 * o, '255,226,150'); for (let n = 0; n < 110; n++) { const t = n / 110 * TAU * 7, d = (24 + RN[n] * 60) + cl(o * 1.4 - RN[n + 120] * 0.3) * (60 + RN[n + 240] * 330), x = 200 + Math.cos(t) * d, y = 150 + Math.sin(t) * d * 0.8; limb([[200 + Math.cos(t) * d * 0.84, 150 + Math.sin(t) * d * 0.67], [x, y]], `rgba(${CS[n % 6]},.4)`, 2); orb(x, y, 4 + RN[n + 9] * 3.4, CS[n % 6]); } buddha(200, 150, now, { r: 17 }); }); },
    stick({ now, p }) { const v = cam(p, now); alms(now, v); lens(v, 1, () => { const u = p.up; envoy(142, 250, now, { nod: 0.14 }); book(158, 194, 0.7, 0.1); person('thug', 236, 252, { face: -1, lean: 0.1 * u, h1: [lerp(16, 10, u), lerp(-50, -112, u)], h2: [28, -70] }); const hx = 236 - lerp(16, 10, u), hy = 252 - lerp(50, 112, u); limb([[hx + 6, hy + 12], [hx - 18 * (1 - u) + 24 * u, hy - 44]], '#7a5236', 6); person('merchant', 288, 250, { face: -1, h1: [36, -80 + Math.sin(now * 5) * 3], h2: [12, -46] }); person('layman', 330, 248, { face: -1, h1: [26, -94 + Math.sin(now * 6) * 3] }); for (let n = 0; n < 3; n++) { const y = 156 + n * 11; limb([[206 - n * 4, y], [192 - n * 4, y + 3]], `rgba(120,50,50,${0.5 * u * (0.5 + 0.5 * Math.sin(now * 5 + n))})`, 2.6); } }); },
    /** 样子清苦的人，心里想着家产：头顶飘着的是房子和钱箱 */
    rags({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.3 }); lens(v, 1, () => { S.leafhut(110, 244, 1.1, 0); person('ragged', 204, 252, { sit: 1, seat: 9, legs: 'cross', breath: br(now), nod: 0.08, h1: [15, -40], h2: [14, -38] }); const a = p.coin; fade(a * 0.95, () => { for (const [x, y, r] of [[222, 160, 3.4], [234, 148, 5]]) oval(x, y, r, r, '#fff8ea'); cloud(282, 126, 0.95, 1, '255,248,234'); oval(282, 112, 60, 36, '#fff8ea'); S.townhouse(248, 134, 34, 42, 1); S.chest(306, 134, 0.62, 1); for (let n = 0; n < 6; n++) oval(292 + n * 5, 136 - (n % 2) * 3, 3, 3, '#f0b451'); }); }); },
    court({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { S.throne(306, 238, 1); person('king', 300, 236, { face: -1, sit: 1, seat: 40, h1: [26, -56], nod: 0.06 }); person('steward', 356, 246, { face: -1, breath: br(now) }); person('ragged', 208, 250, { lean: 0.08, h1: [34, -76 + Math.sin(now * 4) * 3], h2: [-20, -66], breath: br(now) }); person('ragged', 166, 248, { k: 0.94, h1: [18, -58], breath: br(now, 2) }); word(232, 164, 278, 160, now, p.say, 6, '120,60,70'); fade(cl(p.say * 2), () => envoy(66, 252, now, { nod: 0.16 })); book(82, 196, 0.7, 0.1); }); },
    laugh({ now, p }) { const v = cam(p, now); alms(now, v); lens(v, 1, () => { envoy(130, 252, now, { nod: 0.06 }); book(146, 196, 0.7, 0.1); [['merchant', 216, 1], ['farmer', 256, 1], ['laywoman', 298, 0.94], ['layman', 338, 1]].forEach(([w, x, k], i) => { const q = Math.abs(Math.sin(now * 6 + i)) * p.on; person(w, x, 252 - q * 2, { k, face: -1, lean: (i % 2 ? -0.12 : 0.05) * p.on, nod: -0.16 * q, h1: i === 0 ? [40, -78] : [12, -50], h2: [10, -46] }); }); person('child', 180, 256, { k: 0.66, breath: br(now), nod: -0.1 }); }); },
    /** 天还没亮，他把腰带系紧 */
    belt({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { flat(224, '#b98f70'); const t = p.tie, w = lerp(34, 20, t); glow(200, 190, 80, 0.5); person('envoy', 196, 254, { breath: br(now), nod: 0.2, h1: [lerp(30, 15, t), -48], h2: [lerp(-16, 9, t), -46] }); const X = 199, Y = 206; curve('#f0b451', 7, () => { g.moveTo(X - 16, Y); g.quadraticCurveTo(X, Y + 4, X + 14, Y); }); curve('#f0b451', 5, () => { g.moveTo(X + 8, Y + 1); g.quadraticCurveTo(X + w, Y + 8, X + w - 6, Y + 26); }); curve('#e0a040', 5, () => { g.moveTo(X + 8, Y + 1); g.quadraticCurveTo(X + w * 0.5, Y + 12, X + w * 0.3, Y + 28); }); oval(X + 8, Y + 1, 5 + t, 5 + t, '#f6cf7a'); put(262, 250, 1, () => { box(-30, -12, 60, 12, '#a58a76', 4); }); book(262, 231, 1); }); },
    /** 寺院的门在他背后关上 */
    out({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { flat(224, '#a8785e'); S.wall(236, 900, 234, 84); box(270, 120, 76, 114, '#e8cf9c', 3); poly([[256, 122], [360, 122], [342, 98], [274, 98]], '#a8543a'); box(280, 140, 56, 94, '#5a3428'); const o = 1 - p.shut; if (o > 0.02) glow(308, 190, 60, 0.7 * o); if (p.shut < 0.9) monk('monk4', 312, 236, { stand: 1, now, face: -1, k: 0.86, h1: [32, -72], h2: [10, -46] }); for (const s of [-1, 1]) { const w = 28 * p.shut + 3; poly([[308 + s * 28, 140], [308 + s * (28 - w), 140], [308 + s * (28 - w), 234], [308 + s * 28, 234]], '#8a4a34'); if (p.shut > 0.5) limb([[308 + s * 14 - 11, 168], [308 + s * 14 + 11, 168]], '#f0b451', 3); } const go = p.x > 124; envoy(p.x, 254, now, { face: -1, step: go ? p.x / 6 : null, nod: 0.12 }); book(p.x - 16, 198, 0.7, -0.1); }); },
    road({ now, p }) { const v = cam(p, now), go = p.shift < 294; S.wildroad(v, now, { time: 'dawn', shift: p.shift, harsh: 0 }); lens(v, 1, () => { for (let n = 0; n < 7; n++) { const x = 330 + n * 170 - p.shift; S.hut(x, 226, 0.8, 1); S.hut(x + 44, 228, 0.66, 1); S.mini(x + 78, 232, 1, n); } envoy(170, 248, now, { step: go ? p.shift / 6 : null, lean: 0.06 }); book(187, 192, 0.7, 0.1); }); },
    door({ now, p }) { const v = cam(p, now); wash(['#232a62', '#5a4a86', '#d98a72'], -120, 230); lens(v, 0.14, () => S.stars(0.7, now)); lens(v, 0.5, () => { S.ridge?.(210, 40, '#4a3f70', 3); }); lens(v, 1, () => { flat(232, '#6f5468'); for (let n = 0; n < 5; n++) S.hut(-260 + n * 78, 236, 0.9, 0); box(236, 118, 190, 118, '#c99a6e', 3); poly([[218, 122], [444, 122], [416, 74], [246, 74]], '#8a5a3a'); for (let n = 0; n < 10; n++) limb([[230 + n * 22, 122], [252 + n * 17, 76]], '#a87048', 3); const o = p.open; box(254, 146, 52, 90, '#3a2430'); if (o > 0.02) { box(254, 146, 52, 90, `rgba(255,214,130,${o})`); poly([[254, 236], [306, 236], [250, 290], [120, 290]], `rgba(255,220,140,${0.4 * o})`); glow(280, 190, 90, 0.6 * o); person('laywoman', 276, 240, { k: 0.92, face: -1, nod: 0.12, breath: br(now), h1: [lerp(18, 32, p.give), -58], h2: [lerp(14, 28, p.give), -54] }); person('child', 298, 240, { k: 0.56, face: -1, breath: br(now, 2) }); } poly([[306, 146], [306 - 52 * (1 - o) - 4, 146], [306 - 52 * (1 - o) - 4, 236], [306, 236]], '#8a5236'); box(360, 156, 34, 30, '#f6c97a', 2); limb([[377, 156], [377, 186]], '#8a5a3a', 3); envoy(204, 246, now, { h1: [lerp(20, 34, p.give), -60], h2: [lerp(16, 30, p.give), -55], nod: 0.1 }); book(lerp(221, 243, p.give), 184, 0.66, 0.04); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
