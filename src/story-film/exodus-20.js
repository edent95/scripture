// 《出埃及记》第 20 章，「讲成故事」的写法：上帝对着每一个人说话；一句话落在一个小场面里；百姓往后退，摩西一个人走进黑云。
// 山、营地、山顶在 sinai-stage.js；埃及的庙借 egypt-stage.js；人物长相在 bible-stage.js。山在右，百姓在左。上帝只有云、火、光。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const MID = { cx: 200, cy: 155, z: 1.1 };
const FOOT = { cx: 190, cy: 150, z: 1.05, voice: 0, hold: 0, wrist: 0, cover: 0, back: 0, ask: 0, talk: 0, go: 0, glint: 0 };
const START = {
  foot: FOOT, footCat: { ...FOOT, hold: 1 }, footScar: { ...FOOT, wrist: 1 }, footFear: FOOT, footFar: { ...FOOT, back: 1, go: 1 },
  leave: MID, catnight: MID, carve: MID, temple: { ...MID, moses: 0 }, templeSeen: { ...MID, moses: 1 }, gens: { cx: 200, cy: 180, z: 1.5, out: 0 },
  grain: { ...MID, swear: 0 }, bricks: MID, rest: { ...MID, work: 1 }, made: { ...MID, z: 1 }, camp: MID,
  road: { ...MID, up: 0 }, well: { ...MID, drop: 0 }, tents: { ...MID, home: 0 }, steal: { ...MID, r: 0 }, judge: { ...MID, say: 0 }, covet: { ...MID, n: 0 },
  dark: { ...MID, u: 0 }, inside: { ...MID, light: 0.5, bow: 0 }, gods: { ...MID, dim: 0 }, mound: { ...MID, n: 0.1, light: 0 }, moundLit: { ...MID, n: 1, light: 0 }, stones: { ...MID, cut: 0 },
};
export const BEATS = chain(START, [
  ['山还在冒烟。摩西站在百姓中间', 'foot', 7, { z: 0.8, cx: 210, cy: 132 }],
  ['上帝开口了', 'foot', 5, { voice: 1, z: 1.25, cx: 280, cy: 92 }],
  ['从为奴的家领出来的', 'leave', 7, { z: 0.92, cx: 220 }],
  ['听见的是一个「你」字', 'foot', 7, { voice: 0.5, z: 1.7, cx: 30, cy: 190 }],
  ['手腕上还有一圈印子', 'footScar', 6, { z: 2.7, cx: 102, cy: 202, wrist: 1 }],
  ['声音接着往下说', 'foot', 6, { voice: 1, z: 0.72, cx: 250, cy: 120 }],
  ['除我以外', 'footCat', 6, { hold: 1, z: 2.2, cx: 66, cy: 206 }],
  ['包底下有一只小木猫', 'catnight', 8, { z: 1.9, cx: 200, cy: 196 }],
  ['天上飞的，地上走的', 'carve', 7, { z: 1.25, cx: 236, cy: 180 }],
  ['有长着鹰头的', 'temple', 7, { z: 0.86, cy: 132 }],
  ['他不容自己的百姓', 'foot', 6, { voice: 1, z: 1.4, cx: 130, cy: 176 }],
  ['直到第三代、第四代', 'gens', 6, { z: 1.7, cy: 196 }],
  ['直到千代', 'gens', 7, { out: 0.6, z: 1, cy: 160 }],
  ['千代，谁也数不过来', 'gens', 7, { out: 1, z: 0.72, cy: 130 }],
  ['慢慢离开了布包', 'footCat', 6, { hold: 0, z: 2.9, cx: 72, cy: 220 }],
  ['拿他的名去起假誓', 'grain', 6, { z: 0.98 }],
  ['他的量斗底下垫高了一截', 'grain', 7, { swear: 0.5, z: 2.1, cx: 180, cy: 212 }],
  ['手举在半空', 'grain', 6, { swear: 1, z: 2, cx: 130, cy: 160 }],
  ['要记住安息日', 'foot', 6, { voice: 1, z: 1.1, cx: 70, cy: 150 }],
  ['换来的是更重的活', 'bricks', 7, { z: 1.25, cx: 190, cy: 176 }],
  ['六天你要劳作', 'rest', 7, { z: 0.92, cy: 150 }],
  ['磨不响了', 'rest', 7, { work: 0, z: 1.7, cx: 108, cy: 200 }],
  ['主人坐下了', 'rest', 7, { z: 1.45, cx: 292, cy: 188 }],
  ['耶和华造了天、地、海', 'made', 8, { z: 0.84 }],
  ['捂住了腕上的印子', 'footScar', 7, { wrist: 1, cover: 1, z: 2.4, cx: 100, cy: 190 }],
  ['说到了家里人和邻居', 'camp', 6, { z: 0.85, cy: 140 }],
  ['要尊敬你的父亲', 'road', 8, { up: 1, z: 1.45, cx: 210, cy: 190 }],
  ['不可杀人', 'well', 7, { drop: 1, z: 1.55, cx: 206, cy: 188 }],
  ['不可通奸', 'tents', 8, { home: 1, z: 1.05, cx: 220, cy: 168 }],
  ['不可偷盗', 'steal', 7, { r: 1, z: 1.7, cx: 214, cy: 196 }],
  ['一个人跪在长老面前', 'judge', 8, { say: 1, z: 1.35, cx: 220, cy: 180 }],
  ['别人看不见的地方', 'covet', 6, { z: 0.92, cy: 150 }],
  ['数着隔壁的牛', 'covet', 7, { n: 1, z: 2.1, cx: 92, cy: 190 }],
  ['邻人的妻子，奴仆', 'covet', 6, { z: 1.4, cx: 300, cy: 176 }],
  ['雷还在响，角声也还在响', 'footFear', 6, { z: 1.2, cx: 300, cy: 84 }],
  ['大家在往后退', 'footFear', 7, { back: 1, z: 1.1, cx: 60, cy: 166 }],
  ['现在离他们很远了', 'footFear', 7, { z: 0.8, cx: 160, cy: 136 }],
  ['他们找到摩西', 'footFear', 7, { ask: 1, z: 1.6, cx: 66, cy: 182 }],
  ['他们求他站到中间去', 'footFear', 6, { z: 2.3, cx: 96, cy: 174 }],
  ['是要试验你们', 'footFear', 6, { talk: 1, z: 1.6, cx: 80, cy: 178 }],
  ['怕，会让人逃走', 'footFear', 6, { talk: 0, z: 1.3, cx: -30, cy: 172 }],
  ['没有人往前走', 'footFear', 5, { ask: 0, z: 2, cx: -10, cy: 184 }],
  ['一个人朝山走去', 'footFear', 9, { go: 1, z: 0.95, cx: 200, cy: 150 }],
  ['走近上帝所在的那片浓黑的云', 'dark', 9, { u: 1, z: 0.96, cy: 148 }],
  ['云里很黑', 'inside', 6, { light: 0.45, z: 1.35, cx: 176, cy: 168 }],
  ['我是从天上同你们说话的', 'inside', 6, { light: 1, z: 0.9, cx: 220, cy: 138 }],
  ['银的神、金的神', 'gods', 7, { dim: 1, z: 1.7, cy: 186 }],
  ['摩西在埃及见过大神庙', 'templeSeen', 7, { moses: 1, z: 1.15, cx: 170, cy: 170 }],
  ['你要为我造一座土的坛', 'mound', 6, { n: 0.45, z: 1.4, cy: 190 }],
  ['捧起来，堆高，拍实', 'mound', 7, { n: 1, z: 2, cx: 214, cy: 212 }],
  ['不可用凿过的石头来砌', 'stones', 7, { cut: 1, z: 1.6, cx: 214, cy: 196 }],
  ['也不要修台阶', 'stones', 6, { z: 1, cx: 200, cy: 160 }],
  ['一堆土，就可以了吗', 'inside', 5, { bow: 1, light: 0.6, z: 2.1, cx: 166, cy: 176 }],
  ['我都要到你那里去', 'moundLit', 8, { light: 1, z: 1, cy: 148 }],
  ['摩西还在云里', 'inside', 6, { bow: 0, light: 0.7, z: 0.84, cx: 230, cy: 130 }],
  ['有人耳朵上的金环', 'footFar', 7, { glint: 1, z: 2.4, cx: 14, cy: 170 }],
]);

const F = FOLK, MORE = {
  scar: F.man,
  elder2: { ...F.elder, cloth: '#6f7f8f', top: '#6f7f8f', shade: '#54626f', wrap: '#cfd4d2', band: '#54626f' },
  elder3: { ...F.elder, cloth: '#9c6f52', top: '#9c6f52', shade: '#79533c', wrap: '#e6d2ae', band: '#79533c' },
  seller: { ...F.man, cloth: '#7a4f7f', top: '#7a4f7f', shade: '#5c3a60', sash: '#d9b060', turban: '#d9a24a' },
  son: { ...F.man, cloth: '#5f86a0', top: '#5f86a0', shade: '#476a82', sash: '#e6d3a0' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), E = egyptStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, tent, sheep, blaze, dust, rock, jar, tree } = S, C = Z.SINAI;
  const hills = (t) => [C[t].shade, C[t].face], specks = (c, n = 22) => { for (let i = 0; i < n; i++) oval(-300 + RN[i] * 1100, 240 + RN[i + 30] * 84, 12, 2.6, c); };
  /** 小木猫，坐着，朝右 */
  const cat = (x, y, k, c = '#a8743e', d = '#7d5229') => put(x, y, k, () => { poly([[-9, 0], [-10, -12], [-5, -22], [3, -25], [7, -16], [8, 0]], c); poly([[-9, 0], [-10, -12], [-5, -22], [-3, -10], [-2, 0]], d); limb([[-9, -2], [-15, -4], [-16, -11]], d, 2.6); oval(4, -28, 6.4, 5.6, c); poly([[-1, -31], [-1.6, -39], [3.4, -33]], c); poly([[5, -33], [8.6, -39], [9.8, -30]], c); limb([[-1.4, -22], [7, -20]], '#e0b060', 2); box(-12, 0, 24, 3.4, d, 1); });
  /** 牛，头朝右；down 1 卧着 */
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', down = 0, face = 1, graze = 0 } = {}) => put(x, y, k, () => { const b = down ? 17 : 0; if (!down) for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); else { limb([[-20, -4], [2, -3]], d, 7); limb([[12, -5], [30, -3]], d, 7); } put(0, b, 1, () => { oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = lerp(-46, -18, graze) + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); limb([[33, h - 1], [26, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }); }, 0, face);
  /** 山脚：往后退、求摩西、摩西走开都在这里 */
  const footSet = ({ s, now, p, B }) => {
    const v = cam(p, now), far = B?.set === 'footFar'; sky('storm', v, now, { hills: hills('storm') }); Z.flashSky(now);
    lens(v, 0.6, () => Z.mount(now, { x: 310, y: 218, k: 1.12, tone: 'storm', cloud: 1, smoke: 1, fire: 1, flash: 1, shake: 1 }));
    lens(v, 1, () => { flat(222, C.storm.ground); specks(C.storm.edge, 26); glow(330, 226, 170, 0.4, '255,130,70'); if (p.voice > 0.02) S.above(330, 190, p.voice * 0.8, now, '255,226,170');
      const w = p.back, dx = -132 * w, mv = B?.set === 'footFear' && w > 0.02 && w < 0.98, st = (o) => (mv ? -now * 5 + o : null), T = (i) => Math.sin(now * 19 + i) * 0.018, back = -0.09 * (mv ? 1 : 0);
      Z.crowd(now, { x0: -560 + dx, x1: 236 + dx, y: 246, rows: 3, n: 56, k: 1.05, tremble: 1 }); Z.boundsTo(262, 226, 340, 330);
      const ask = p.ask, pl = (x, y) => (ask > 0.05 ? { h1: [lerp(8, x, ask), lerp(-42, y, ask)], h2: [lerp(4, x - 6, ask), lerp(-42, y + 8, ask)] } : {});
      for (const [who, x, y, i, o] of [['elder', -30, 262, 0, {}], ['man2', 0, 270, 1, pl(26, -56)], ['elder2', 34, 262, 2, pl(28, -60)]]) person(who, x + dx, y, { k: 0.93, step: st(i), lean: T(i) + back, nod: -0.05 + T(i + 3), ...o });
      // 布包里有小木猫的女人
      person('woman2', 62 + dx, 270, { k: 0.93, step: st(3), lean: T(3) + back, nod: 0.1 + 0.16 * p.hold, h1: [lerp(24, 15, p.hold), lerp(-52, -36, p.hold)], h2: [lerp(12, 11, p.hold), -34] }); if (B?.set === 'footCat') { const bx = 62 + dx + 13, by = 237; limb([[62 + dx - 6, 196], [bx, by - 8]], '#6b4a34', 2.6); oval(bx + 1, by + 2, 9, 10, '#c79a5c'); poly([[bx - 8, by - 5], [bx + 10, by - 5], [bx + 7, by + 3], [bx - 5, by + 3]], '#a67c44'); const hx = lerp(84, 73, p.hold) + dx + Math.sin(now * 8) * 0.5 * (1 - p.hold), hy = lerp(224, 235, p.hold); limb([[62 + dx + 14, 214], [hx, hy]], '#a26a44', 6); oval(hx, hy, 4.2, 4.2, '#a26a44'); }
      // 腕上有印子的人
      const wr = p.wrist, cv = p.cover, sx = 94 + dx; person('scar', sx, 264, { k: 0.93, step: st(4), lean: T(4) + back + 0.05 * wr, nod: lerp(-0.05, 0.34, wr), h1: wr > 0.05 ? [lerp(8, 25, wr), lerp(-42, -56, wr)] : undefined, h2: cv > 0.05 ? [lerp(6, 21, cv), lerp(-42, -55, cv)] : undefined }); if (wr > 0.3) { fade(1 - cv, () => { limb([[sx + 16, 215], [sx + 18, 210]], '#5f2f22', 2.2); limb([[sx + 13.6, 215.6], [sx + 15.6, 210.4]], '#5f2f22', 1.6); }); if (cv > 0.3) { oval(sx + 17, 212.6, 5.4, 4.6, '#8f5c3c'); for (let n = 0; n < 3; n++) limb([[sx + 14 + n * 2.6, 210], [sx + 14.6 + n * 2.6, 215]], '#a26a44', 2); } }
      person('woman', 136 + dx, 270, { k: 0.93, step: st(5), lean: T(7) + back, nod: -0.04, h1: [16, -44], h2: [16, -40] }); person('child', 158 + dx, 272, { k: 0.56, step: st(6), face: w > 0.5 ? -1 : 1, nod: 0.2 * w, lean: T(9) + 0.12 * w, h1: w > 0.5 ? [16, -60] : undefined }); if (p.glint > 0.02) { const e = Math.pow(cl(Math.sin(now * 1.7)), 6) * p.glint, ex = 136 + dx - 5.5, ey = 184; oval(ex, ey + 2, 2.9, 3.4, '#ffd277'); oval(ex, ey + 1.6, 1.2, 1.6, '#a8743e'); glow(ex, ey, 11, 0.25 + 0.6 * e, '255,226,140'); limb([[ex - 8 * e, ey], [ex + 8 * e, ey]], `rgba(255,250,220,${e})`, 1.2); limb([[ex, ey - 8 * e], [ex, ey + 8 * e]], `rgba(255,250,220,${e})`, 1.2); }
      if (!far) { const go = p.go, u = go > 0.01 ? Math.max(go * 0.2, cl(s / 8)) : 0, x0 = lerp(200, 96, w), x = lerp(x0, 350, u), y = lerp(267, 226, u), k = lerp(0.94, 0.26, u), stp = go > 0.01 && u < 0.99 ? now * 5.2 : w > 0.02 && w < 0.98 && B?.set === 'footFear' ? now * 5 : null; person('mosesold', x, y, { k, face: w > 0.5 && go < 0.05 ? -1 : 1, step: stp, nod: p.voice > 0.3 ? -0.16 : 0.04, h1: p.talk > 0.05 ? [lerp(8, 28, p.talk), lerp(-42, -62, p.talk)] : undefined, h2: p.talk > 0.05 ? [lerp(4, 18, p.talk), lerp(-42, -54, p.talk)] : undefined }); }
    });
  };
  const templeSet = ({ now, p }) => { const v = cam(p, now); E.hall(v, now, { royal: 1, seat: false }); lens(v, 1, () => {
    box(0, 0, 0, 0, '#000'); // 台上：鹰头的神坐着；左边一头牛的像
    put(330, 222, 1, () => { box(-34, -14, 68, 14, '#8a5a3a'); poly([[-20, -14], [-20, -52], [14, -52], [14, -92], [-14, -92], [-20, -74], [-28, -58], [-32, -14]], '#c9984a'); poly([[-32, -14], [-28, -58], [-6, -58], [-8, -14]], '#e0b060'); box(8, -92, 14, 78, '#8a5a3a', 2); oval(-2, -84, 15, 12, '#e0b060'); limb([[-12, -80], [-24, -60]], '#e0b060', 7); oval(-4, -106, 12, 11, '#2f7f8a'); poly([[-12, -110], [-27, -102], [-13, -99]], '#f0b451'); oval(-7, -107, 2.4, 2.4, '#fdf3d0'); poly([[-6, -98], [8, -100], [16, -76], [2, -80]], '#246470'); oval(0, -124, 10, 10, '#e8602c'); });
    put(86, 236, 1, () => { box(-48, -20, 96, 20, '#8a5a3a', 1); box(-48, -22, 96, 5, '#f0b451'); }); ox(82, 216, 0.98, 0, { c: '#d8a848', d: '#a87c30' }); oval(124, 156, 8, 8, '#f7d271'); if (p.moses) person('mosesold', 196, 262, { face: 1, nod: -0.2 }); }); };
  const moundSet = ({ now, p }) => {
    const v = cam(p, now), l = p.light; sky('dawn', v, now, { sun: [80, 130, 20], hills: hills('dawn') }); lens(v, 0.6, () => Z.mount(now, { x: 330, tone: 'dawn', cloud: 0.6, light: 0.3 * l })); lens(v, 1, () => { flat(222, C.dawn.ground); specks(C.dawn.edge); if (l > 0.02) S.above(200, 210, l, now); const n = p.n, h = 50 * n, w = 26 + 34 * n;
      g.beginPath(); g.moveTo(200 - w - 10, 252); g.quadraticCurveTo(200 - w, 252 - h * 0.7, 200 - w * 0.62, 252 - h); g.lineTo(200 + w * 0.62, 252 - h); g.quadraticCurveTo(200 + w, 252 - h * 0.7, 200 + w + 10, 252); g.closePath(); g.fillStyle = '#8f5f42'; g.fill(); poly([[200 + w * 0.2, 252 - h], [200 + w * 0.62, 252 - h], [200 + w, 252 - h * 0.4], [200 + w + 10, 252], [200 + w * 0.5, 252]], '#74492f'); for (let i = 0; i < 12; i++) oval(200 + (RN[i] - 0.5) * w * 1.6, 250 - RN[i + 20] * h * 0.8, 3.4, 2, '#a87654');
      if (l > 0.3) { for (const [a, b] of [[178, 218], [222, 184]]) limb([[a, 252 - h - 3], [b, 252 - h - 8]], '#6b4530', 5); blaze(200, 252 - h - 6, 34, 40 * l, now); const q = ((now * 0.06) % 1 + 1) % 1; for (let i = 0; i < 6; i++) { const u = (q + i / 6) % 1; oval(200 + Math.sin(u * 5 + i) * 9, 252 - h - 44 - u * 130, 7 + u * 13, 6 + u * 10, `rgba(240,226,214,${0.3 * Math.sin(Math.PI * u)})`); } person('scar', 96, 264, { nod: 0.2 }); person('woman', 66, 270, { nod: 0.2 }); person('child', 118, 268, { k: 0.56 }); sheep(320, 262, 1.1, now, '#f2ead9', -1); }
      else { const t = Math.sin(now * 3); person('scar', 116, 262, { sit: 1, seat: 16, lean: 0.4, nod: 0.24, h1: [44, -32 - t * 5], h2: [40, -28 - t * 5] }); oval(162, 262 - 36 - t * 5, 9, 5, '#8f5f42'); person('child', 278, 262, { k: 0.62, face: -1, lean: 0.26, h1: [34, -48 + t * 7], h2: [30, -44 - t * 7] }); oval(320, 264, 24, 5, '#74492f'); } });
  };
  return {
    foot: footSet, footCat: footSet, footScar: footSet, footFear: footSet, footFar: footSet,
    /** 离开埃及：大门在左边，人往右走出来 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 22], hills: ['#c99a80', '#b8846c'] }); lens(v, 0.4, () => { for (const [x, w, h] of [[-90, 80, 66], [-190, 60, 50]]) { poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#d2a888'); poly([[x + w * 0.16, 206], [x, 206 - h], [x + w, 206]], '#b98a72'); } });
      lens(v, 1, () => { flat(222, '#d2a878'); specks('#b98c5e'); for (const [a, b] of [[-60, 46], [96, 46]]) { poly([[a - 6, 236], [a + 4, 66], [a + b + 4, 66], [a + b + 12, 236]], '#c79a66'); poly([[a + b - 12, 236], [a + b - 8, 66], [a + b + 4, 66], [a + b + 12, 236]], '#a87c4c'); box(a - 4, 56, b + 16, 12, '#e0bd86', 1); for (let n = 0; n < 3; n++) limb([[a + 14, 100 + n * 36], [a + b - 16, 100 + n * 36]], 'rgba(120,76,44,.35)', 3); } box(-20, 96, 120, 26, '#b98d58'); box(-6, 122, 98, 114, '#8a5f45');
        for (let n = 0; n < 26; n++) { const u = (((n / 26 + now * 0.018) % 1) + 1) % 1; Z.tiny(20 + u * 460, 238 + (n % 3) * 5, 1.15 + (n % 3) * 0.1, n); } for (const [w, x, o] of [['scar', 170, 0], ['woman2', 214, 1.5], ['woman', 262, 2.6]]) person(w, x, 266, { step: now * 4.6 + o }); person('child', 290, 268, { k: 0.56, step: now * 6 }); limb([[178, 234], [186, 244], [181, 254]], '#b98d5a', 2.4); person('mosesold', 346, 262, { step: now * 4.6 + 1, h1: [22, -56] }); limb([[368, 206], [370, 264]], '#8a5a34', 3); dust(258, now, 0.18, '250,220,180'); });
    },
    /** 夜里的帐棚：女人摸着小木猫 */
    catnight({ now, p }) {
      const v = cam(p, now); S.wash(['#2a2036', '#4a3340', '#5a3c3c']); lens(v, 0.8, () => { for (let n = -9; n < 18; n++) limb([[n * 60, -120], [n * 60 + 30, 230]], 'rgba(20,12,26,.25)', 6); poly([[300, 226], [316, 70], [372, 60], [392, 226]], '#151c40'); for (let n = 0; n < 8; n++) oval(326 + RN[n] * 44, 80 + RN[n + 9] * 100, 1.1, 1.1, '#f0ecd8'); }); lens(v, 1, () => { flat(226, '#6b4438'); poly([[60, 240], [340, 240], [372, 272], [28, 272]], '#8c3f4a'); for (let n = 0; n < 9; n++) limb([[72 + n * 32, 242], [54 + n * 37, 270]], '#c98a5a', 2); S.oil(262, 250, 1.2, now); person('woman2', 158, 254, { sit: 1, seat: 12, legs: 'cross', lean: 0.2, nod: 0.3, h1: [48, -26 + Math.sin(now * 1.5) * 1.5], h2: [34, -16] }); cat(214, 254, 1.05); limb([[203, 229], [210 + Math.sin(now * 1.5) * 2, 227]], '#a26a44', 5); oval(96, 250, 17, 13, '#c79a5c'); limb([[84, 242], [106, 240]], '#8a6a34', 2.4); });
    },
    /** 雕像的台子：鸟、牛、鱼 */
    carve({ now, p }) {
      const v = cam(p, now); S.wash(['#4f3834', '#75504a']); lens(v, 0.7, () => { box(244, 40, 92, 96, '#f1d79c', 3); glow(290, 90, 150, 0.45); for (const x of [40, 90, 140]) limb([[x - 22, 104], [x + 22, 104]], '#6f4a34', 4); cat(44, 101, 0.7, '#8f8478', '#6c635a'); jar(92, 103, 0.7); cat(140, 101, 0.6, '#c9984a', '#a0742e'); }); lens(v, 1, () => { flat(236, '#7d5640'); box(120, 212, 190, 10, '#a8744a', 2); for (const x of [134, 288]) box(x, 220, 9, 40, '#7d5236');
        put(160, 212, 1, () => { box(-11, -4, 22, 4, '#7d5229'); poly([[-6, -4], [-14, -26], [0, -40], [10, -30], [6, -4]], '#b98a5e'); poly([[-14, -26], [-24, -6], [-4, -10]], '#94683e'); oval(5, -40, 7, 6, '#b98a5e'); poly([[10, -42], [18, -38], [10, -36]], '#e0b060'); }); ox(214, 212, 0.72, 0, { c: '#b98a5e', d: '#94683e' });
        put(276, 212, 1, () => { box(-14, -4, 28, 4, '#7d5229'); box(-2, -12, 4, 9, '#7d5229'); oval(0, -20, 19, 9, '#b98a5e'); poly([[-16, -20], [-29, -30], [-27, -9]], '#94683e'); limb([[6, -26], [9, -20], [6, -14]], '#94683e', 2); oval(12, -22, 1.6, 1.6, '#5a3b26'); });
        const t = Math.max(0, Math.sin(now * 4)); person('man', 356, 262, { face: -1, lean: 0.16, nod: 0.2, h1: [58, -52], h2: [48 - t * 7, -66 - t * 8] }); limb([[298, 210], [288, 200]], '#8f9aa6', 3); limb([[306 + t * 7, 194 - t * 8], [294 + t * 9, 203 - t * 14]], '#6b4530', 7); for (let n = 0; n < 9; n++) oval(236 + n * 9, 210 + (n % 2), 2.6, 1.2, '#e2b98a'); });
    },
    temple: templeSet, templeSeen: templeSet,
    /** 一顶帐棚里的三四代人；镜头拉开，后面的人没有尽头 */
    gens({ now, p }) {
      const v = cam(p, now), o = p.out; S.wash(['#3a2c52', '#a0607a', '#f0ac78', '#f6d09a'], -140, 180); lens(v, 0.12, () => { glow(200, 118, 200, 0.7, '255,232,180'); oval(200, 118, 20, 20, '#fff0c4'); });
      lens(v, 1, () => { box(-1600, 134, 3600, 900, '#b8826a'); if (o > 0.02) for (let r = 0; r < 9; r++) { const y = 138 + r * r * 1.5, k = 0.16 + r * 0.115, n = 60 - r * 3; fade(ramp(o, 0.75 - r * 0.08, 0.95 - r * 0.08), () => { for (let i = 0; i < n; i++) Z.tiny(200 + (i - n / 2 + (r % 2) * 0.5) * 17 * (0.55 + k), y + RN[i] * 2, k, r * 13 + i); }); }
        fade(1 - ramp(o, 0, 0.45), () => { box(-1600, -900, 3600, 2400, '#4a3340'); glow(200, 200, 230, 0.7, '255,190,110'); box(-1600, 236, 3600, 900, '#7a4a3c'); poly([[40, 246], [360, 246], [396, 276], [4, 276]], '#a8504a'); }); person('elder', 124, 262, { sit: 1, seat: 12, legs: 'cross', nod: 0.05 }); person('man', 176, 262, { sit: 1, seat: 12, legs: 'cross' }); person('son', 236, 262, { sit: 1, seat: 12, legs: 'cross', face: -1 }); person('child', 278, 262, { k: 0.66, face: -1 }); });
    },
    /** 卖粮食的人和他的量斗 */
    grain({ now, p }) {
      const v = cam(p, now), w = p.swear; sky('noon', v, now, { sun: null, hills: ['#cda88a', '#b98f70'] }); lens(v, 1, () => { flat(222, '#d4ae7a'); specks('#b98d5c'); limb([[30, 90], [30, 250]], '#6b4530', 5); limb([[250, 90], [250, 250]], '#6b4530', 5); poly([[10, 74], [270, 74], [288, 100], [-6, 100]], '#b8433a'); for (let n = 0; n < 7; n++) poly([[-6 + n * 42, 100], [36 + n * 42, 100], [15 + n * 42, 112]], n % 2 ? '#b8433a' : '#ecdcb8'); for (const [x, k] of [[52, 1], [84, 0.86]]) put(x, 254, k, () => { oval(0, -14, 18, 17, '#b8925e'); poly([[-13, -26], [13, -26], [9, -20], [-9, -20]], '#987445'); oval(0, -27, 12, 4.4, '#e2b95c'); });
        person('seller', 124, 254, { nod: 0.04, h1: [lerp(34, 27, w), lerp(-44, -90, w)], h2: [32, -40] }); box(150, 236, 96, 7, '#a8744a', 2); for (const x of [158, 232]) box(x, 242, 6, 22, '#7d5236');
        put(190, 236, 1, () => { box(-17, -30, 34, 30, '#8a5a3a', 1); box(-13, -28, 26, 27, '#5a3826'); box(-13, -10, 26, 9, '#d8c6a8'); limb([[-13, -10], [13, -10]], '#f4e9cf', 2); box(-13, -25, 26, 15, '#e2b95c'); oval(0, -29, 14, 5, '#f0cf74'); limb([[-17, -30], [-17, 0], [17, 0], [17, -30]], '#a8744a', 3); }); person('woman2', 296, 256, { face: -1, lean: 0.14, nod: 0.22, h1: [30, -48], h2: [20, -40] }); });
    },
    /** 埃及：更重的活 */
    bricks({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [306, 40, 24], hills: ['#d9b98c', '#c9a470'] }); lens(v, 0.5, () => { for (const [x, w, h] of [[60, 80, 66], [150, 50, 42]]) { poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#d9b98c'); poly([[x + w * 0.16, 206], [x, 206 - h], [x + w, 206]], '#bd9870'); } });
      lens(v, 1, () => { flat(218, '#d2ab70'); specks('#b98d5a'); for (let r = 0; r < 6; r++) for (let n = 0; n < 9 - r; n++) box(300 + n * 17 + r * 8, 240 - r * 9, 15, 8, n % 2 ? '#a87850' : '#b98a5e', 1); [['servant', 62, 0], ['scar', 142, 1.8], ['servant', 218, 3.4]].forEach(([w, x, o]) => { person(w, x, 256, { step: now * 3.2 + o, lean: 0.62, nod: 0.24, h1: [22, -72], h2: [16, -66] }); put(x + 4, 256 - 78 - Math.abs(Math.cos(now * 3.2 + o)) * 1.6, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 2; n++) box(-20 + n * 18, -8 - r * 9, 16, 8, (r + n) % 2 ? '#a87850' : '#b98a5e', 1); limb([[-20, 1], [16, 1]], '#6b4530', 4); }, 0.3); }); person('taskmaster', 278, 244, { face: -1, k: 0.9, h1: [30, -70] }); });
    },
    /** 六天和第七天：左边的磨与牛，右边树下的人 */
    rest({ now, p }) {
      const v = cam(p, now), w = p.work, on = w > 0.4; sky('dawn', v, now, { sun: [90, 116, 20], hills: ['#a8887e', '#94776a'] }); lens(v, 0.75, () => { S.wheat(-600, 1000, 222, 22, now); }); lens(v, 1, () => { flat(222, '#c79f66'); specks('#a98250'); S.house(26, 238, 1.7); tree(300, 246, 1.7, '#5f8a52', '#4b7043');
        limb([[62, 246], [76, 176]], '#8a5a34', 4); if (!on) { limb([[52, 214], [84, 160]], '#a87440', 3.6); for (const [x, y] of [[54, 236]]) box(x, y, 14, 12, '#7a5a3a', 2); }
        put(118, 254, 1, () => { oval(0, -4, 30, 9, '#8c7a6a'); oval(0, -14, 26, 8, '#a89684'); box(-26, -14, 52, 9, '#a08c78'); oval(0, -15, 25, 7.4, '#b8a690'); oval(0, -15, 5, 2, '#5a463c'); const a = on ? now * 2.4 : 0.5; limb([[Math.cos(a) * 18, -15 + Math.sin(a) * 5], [Math.cos(a) * 18, -32 + Math.sin(a) * 5]], '#6b4530', 4); }); if (on) person('servant', 154, 258, { face: -1, lean: 0.3, nod: 0.2, h1: [22 + Math.cos(now * 2.4) * 12, -34], h2: [18 + Math.cos(now * 2.4) * 12, -30] }); ox(on ? 206 : 182, 268, 0.95, now, { down: on ? 0 : 1, graze: on ? 0 : 0.1 });
        if (on) { person('son', 262, 258, { step: now * 4, lean: 0.24, h1: [18, -70] }); limb([[232, 178], [300, 176]], '#a87440', 3.6); for (const x of [234, 298]) { limb([[x, 178], [x, 206]], '#6b4a34', 1.6); box(x - 9, 204, 18, 16, '#7a5a3a', 3); } person('man', 340, 258, { h1: [28, -60] }); person('woman2', 380, 260, { face: -1, lean: 0.4, h1: [30, -30] }); } else { const N = (i) => Math.sin(now + i) * 0.04; for (const [who, x, f] of [['man', 250, 1], ['servant', 292, -1], ['woman2', 334, -1], ['elder3', 372, -1]]) person(who, x, 262, { sit: 1, seat: 12, legs: 'cross', face: f, nod: 0.05 + N(x) }); person('child', 398, 266, { k: 0.56, sit: 1, seat: 12, legs: 'cross', face: -1 }); for (const x of [270, 312, 352]) { oval(x, 268, 10, 4, '#c98f4a'); oval(x, 266.6, 8, 2.8, '#e2b06a'); } } });
    },
    /** 天、地、海和其中的一切 */
    made({ s, now }) {
      const u = (a) => ramp(s, a, a + 1.4), v = { cx: 200, cy: 140, z: lerp(1.2, 0.92, cl(s / 7)) }; S.wash(['#0f1a40', '#4a78a8', '#f3d9a4']); lens(v, 0.12, () => { S.stars(0.7, now); glow(280, 90, 160, 0.7 * u(0.2), '255,236,180'); oval(280, 90, 22 * u(0.2), 22 * u(0.2), '#fff0c4'); oval(90, 30, 12 * u(0.6), 12 * u(0.6), '#e6ecf4'); }); lens(v, 0.8, () => S.sea(0, now, { base: 176 })); lens(v, 0.9, () => S.sea(1, now, { base: 176 }));
      lens(v, 1, () => { fade(u(1.4), () => { g.beginPath(); g.moveTo(-1500, 900); g.lineTo(-1500, 190); g.bezierCurveTo(-300, 176, 60, 176, 190, 232); g.bezierCurveTo(240, 256, 300, 290, 330, 900); g.closePath(); g.fillStyle = '#7f9a56'; g.fill(); }); const a = u(2.2); if (a > 0) { tree(40, 214, 0.9 * a, '#4f8a5a', '#3d7049'); S.palm(118, 216, 0.8 * a, now); S.bush(-20, 226, 1.1 * a); } const b = u(3); if (b > 0) { sheep(94, 244, 1 * b, now, '#f2ead9', 1, 0.8); ox(28, 262, 0.8 * b, now, { graze: 0.9 }); } for (let n = 0; n < 6; n++) { const x = lerp(-120, 190 + n * 26, u(2.4 + n * 0.1)), y = 74 + n * 9 - (n % 2) * 18 + Math.sin(now + n) * 3, f = Math.sin(now * 6 + n) * 5; limb([[x - 9, y - f], [x, y], [x + 9, y - f]], '#f4ead2', 2.4); } const t = ((now * 0.32) % 1 + 1) % 1; put(330 + t * 50, 224 - Math.sin(t * Math.PI) * 40, u(3), () => { oval(0, 0, 13, 5.6, '#cfe0e8'); poly([[-10, 0], [-20, -7], [-19, 7]], '#a9c2d0'); }, lerp(-0.8, 0.8, t)); });
    },
    camp({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [40, 150, 20], hills: hills('dusk') }); lens(v, 0.6, () => Z.mount(now, { x: 330, tone: 'dusk', cloud: 0.9, light: 0.3 })); lens(v, 1, () => { flat(222, C.dusk.ground); Z.camp(now, { y: 262, rows: 4, k: 1.15, lit: 0.9, people: 0.8, smoke: 1 }); person('woman', 116, 290, { k: 0.8, h1: [24, -50] }); jar(140, 252, 0.5); person('child', 170, 292, { k: 0.5, face: -1 }); person('man2', 262, 290, { k: 0.8, face: -1 }); }); },
    /** 路上：儿子回来把背给父亲 */
    road({ s, now, p }) {
      const v = cam(p, now), t = cl(s / 7.4), a = ramp(t, 0, 0.3), b = ramp(t, 0.34, 0.5), c = ramp(t, 0.6, 0.74); sky('day', v, now, { sun: [70, 40, 17], hills: ['#a5a48c', '#98936f'] }); lens(v, 1, () => { flat(222, '#c9a870'); poly([[-1600, 244], [2000, 244], [2000, 278], [-1600, 278]], '#e2c694'); tree(20, 230, 0.9); tree(400, 232, 1.1); rock(110, 236, 0.7);
        if (c < 0.5) { person('elder', lerp(130, 158, t), 264, { step: a < 1 ? now * 2.6 : null, lean: 0.3, nod: 0.2, h1: [22, -46] }); limb([[lerp(152, 180, t), 218], [lerp(153, 181, t), 266]], '#7a4f34', 3); const x = lerp(290, 204, a); person('son', x, 264, { face: a < 0.95 ? -1 : 1, step: a < 0.95 ? now * 4.6 : null, sit: b, seat: 24, lean: 0.4 * b, nod: 0.1, h2: b > 0.5 ? [-16, -36] : undefined }); }
        else { const x = lerp(206, 236, ramp(t, 0.74, 1)), st = t > 0.75 ? now * 3.6 : null, q = st === null ? 0 : Math.abs(Math.cos(st)) * 1.6; person('elder', x - 15, 243 - q, { k: 0.95, lean: 0.34, nod: 0.12, sit: 1, seat: 34, h1: [32, -52], h2: [30, -48] }); person('son', x, 264, { step: st, lean: 0.36, nod: -0.06, h1: [-3, -38], h2: [-7, -36] }); limb([[x - 14, 212 - q], [x + 6, 218 - q]], '#9a8f7a', 11); limb([[x + 6, 218 - q], [x + 9, 234 - q]], '#a8714a', 5); limb([[x + 9, 235 - q], [x + 15, 235 - q]], '#a8714a', 4.4); limb([[x - 8, 226 - q], [x + 6, 222 - q]], '#a26a44', 6); } });
    },
    /** 井边吵架的两个人 */
    well({ s, now, p }) {
      const v = cam(p, now), d = ramp(s, 3.2, 4.4), fall = ramp(s, 3.2, 3.6), y0 = 262 - 96, t = Math.sin(now * 9) * 2 * (1 - d); sky('noon', v, now, { sun: [330, 36, 20], hills: ['#cda88a', '#b98f70'] }); lens(v, 1, () => { flat(222, '#d2a96e'); specks('#b98d5c'); S.palm(60, 232, 1.1, now); S.well(206, 250, 1.15); jar(170, 262, 0.8); person('man', 140, 262, { lean: lerp(0.14, 0.02, d), nod: 0.3 * d, h1: [lerp(16, 12, d), lerp(-98 + t, -44, d)], h2: [26, -46 + t] }); person('man2', 280, 262, { face: -1, lean: lerp(0.1, 0, d), nod: 0.1 * d, h1: [lerp(30, 12, d), lerp(-66 - t, -46, d)] }); const sx = 160, sy = fall <= 0 ? y0 - 6 + t : lerp(y0, 262, fall * fall); oval(sx, sy, 10, 7.6, '#8f7c6a'); oval(sx - 2, sy - 2, 6, 3.6, '#a8947c'); if (fall > 0.95) for (let n = 0; n < 6; n++) oval(148 + n * 6, 262 - ramp(s, 3.6, 4.2) * 9 * Math.sin(n + 1), 5, 3, `rgba(236,208,160,${0.5 * (1 - ramp(s, 3.8, 5.4))})`); });
    },
    /** 夜里的两顶帐棚：他从别人家门口转身，走向自己家的灯 */
    tents({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 2.2, 7.4); sky('night', v, now, { sun: [120, 40, 13], hills: hills('night') }); lens(v, 0.6, () => Z.camp(now, { y: 226, rows: 2, k: 0.6, lit: 0.2, people: 0 })); lens(v, 1, () => { flat(222, C.night.ground); specks(C.night.edge); tent(48, 256, 1.35, 0); tent(376, 252, 1.4, 1, '#5e4a4a', '#43363f'); glow(400, 238, 120, 0.4, '255,190,100'); person('woman', 432, 262, { face: -1, k: 0.95, h1: [20, -56] }); S.oil(410, 207, 0.8, now); const w = s < 2.2, x = lerp(136, 306, u); person('son', x, 266, { face: w ? -1 : 1, step: !w && u < 0.99 ? now * 4.8 : null, nod: w ? 0.24 : 0 }); });
    },
    /** 毯子上的银镯子 */
    steal({ s, now, p }) {
      const v = cam(p, now), r = ramp(s, 0.6, 2.4) * (1 - ramp(s, 2.9, 4.2)), took = s > 2.7, gone = ramp(s, 4.2, 5), hx = lerp(16, 60, r), hy = lerp(-46, -20, r); S.wash(['#6d4c46', '#a8765a']); lens(v, 0.8, () => { poly([[214, 226], [232, 50], [330, 44], [352, 226]], '#f3dca4'); glow(284, 130, 160, 0.4); for (const x of [60, 110]) { limb([[x - 20, 112], [x + 20, 112]], '#5a3b32', 4); jar(x, 111, 0.7); } }); lens(v, 1, () => { flat(222, '#8a5c46'); poly([[150, 236], [360, 236], [386, 270], [128, 270]], '#3f6f8f'); for (let n = 0; n < 8; n++) limb([[164 + n * 28, 238], [146 + n * 33, 268]], '#e0c07a', 2.2); const bx = took ? lerp(268, 178 + hx + 6, ramp(s, 2.7, 3)) : 268, by = took ? lerp(247, 262 + hy, ramp(s, 2.7, 3)) : 247; g.save(); g.globalAlpha *= 1 - gone; glow(bx, by, 34, 0.45, '230,240,252'); g.beginPath(); g.ellipse(bx, by, 14, 7, 0, 0, TAU); g.strokeStyle = '#8496aa'; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#eef4fa'; g.lineWidth = 2.6; g.stroke(); g.restore(); person('man2', 178, 258, { sit: 1, seat: 24, lean: lerp(0.1, 0.62, r), nod: 0.2, h1: [hx, hy], h2: [14, -40] }); });
    },
    /** 长老断案：跪着的人，和要开口的人 */
    judge({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#b9a08a', '#a58a72'] }); lens(v, 1, () => { flat(222, '#cda672'); specks('#b08a58'); poly([[-10, 86], [190, 78], [204, 92], [-24, 100]], '#8a5f45'); for (const x of [-6, 184]) limb([[x, 92], [x, 246]], '#6b4530', 5); box(-6, 238, 170, 12, '#a08c78', 3); ['elder', 'elder2', 'elder3'].forEach((w, i) => person(w, 24 + i * 50, 262, { sit: 1, seat: 26, nod: 0.06 + Math.sin(now + i) * 0.03, h1: i === 1 ? [20, -52] : undefined })); person('scar', 226, 266, { face: -1, sit: 1, seat: 17, nod: 0.34, lean: 0.16, h1: [14, -36], h2: [12, -32] }); person('man2', 320, 264, { face: -1, nod: 0.05, h1: [lerp(8, 31, p.say), lerp(-42, -70, p.say) + Math.sin(now * 2) * 1.5] }); for (const [w, x] of [['woman', 372], ['man', 408], ['woman2', 444]]) person(w, x, 258, { face: -1, k: 0.92 }); });
    },
    /** 数着隔壁的牛 */
    covet({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 146, 20], hills: ['#8a5f78', '#7a5268'] }); lens(v, 1, () => { flat(222, '#a8784f'); specks('#8a5f3e'); tent(10, 246, 1.25); S.house(452, 236, 1.8, 1); limb([[186, 226], [420, 226]], '#6b4530', 3.4); limb([[186, 238], [420, 238]], '#6b4530', 3.4); for (let n = 0; n < 7; n++) limb([[188 + n * 38, 214], [188 + n * 38, 252]], '#7d5236', 4.4); ox(230, 246, 0.92, now, { graze: 0.8 }); ox(302, 252, 1, now + 2, { c: '#c9a27c', d: '#a27c58' }); ox(372, 246, 0.9, now + 4, { c: '#6b4636', d: '#523327', face: -1 }); S.donkey(420, 262, 0.95, now, { face: -1 }); person('woman', 500, 262, { face: -1 }); person('servant', 470, 266, { face: -1, k: 0.95 });
        person('man', 98, 264, { lean: -0.06, nod: 0.02, h1: [26, -72 + Math.sin(now * 2.2) * 3], h2: [24, -46] }); oval(125, 217, 10, 4.6, '#c98f4a'); oval(125, 215.6, 8, 3.2, '#e2b06a'); poly([[131, 213], [137, 214], [133, 219]], '#a8784f'); });
    },
    /** 一面黑云的墙，摩西走进去 */
    dark({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 8.4), x = lerp(96, 262, u); sky('storm', v, now, { hills: hills('storm') }); Z.flashSky(now, 0.7); lens(v, 1, () => { flat(222, C.storm.ground); specks(C.storm.edge); glow(330, 170, 210, 0.45, '255,140,70'); const wall = (dx, c, n0) => { for (let r = 0; r < 6; r++) for (let n = 0; n < 7; n++) oval(330 + dx + n * 74 + Math.sin(now * 0.4 + n + r) * 5 - (r % 2) * 18, 262 - r * 60, 66 + RN[n + r * 7 + n0] * 18, 46, c); box(420 + dx, -400, 1500, 900, c); }; wall(-20, '#3a3444', 0); wall(16, '#2a2634', 60); const k = lerp(0.98, 0.72, u); person('mosesold', x, lerp(266, 254, u), { k, step: u < 1 ? now * 4.4 : null }); wall(lerp(80, 26, u), '#1d1a27', 120); for (let n = 0; n < 6; n++) { const q = (((n / 6 + now * 0.05) % 1) + 1) % 1; oval(300 - q * 260, 262 + (n % 3) * 8, 40 * (1 - q * 0.4), 8, `rgba(42,38,52,${0.5 * (1 - q)})`); } });
    },
    inside({ now, p }) { const v = cam(p, now); Z.summit(v, now, { dark: 1, light: p.light, lx: 296, ly: 84 }); lens(v, 1, () => person('mosesold', 150, 240, { nod: lerp(-0.12, 0.34, p.bow), lean: 0.1 * p.bow, h1: [10, lerp(-42, -50, p.bow)], h2: [6, -44] })); },
    /** 银的、金的小神像，一样一样暗下去 */
    gods({ now, p }) {
      const v = cam(p, now), d = p.dim; S.wash(['#231c34', '#4a3446']); lens(v, 1, () => { flat(232, '#3a2834'); box(90, 224, 220, 10, '#7d5236', 2); glow(200, 190, 170, 0.6 * (1 - d), '255,214,130'); const G = d > 0.5 ? ['#7a6440', '#5c4a30'] : ['#e8b84e', '#b98a30'], V = d > 0.5 ? ['#767c88', '#575c68'] : ['#dfe8f0', '#a4b2c2']; ox(136, 224, 0.8, 0, { c: G[0], d: G[1] }); cat(200, 220, 1.3, ...V); put(262, 224, 1, () => { box(-14, -5, 28, 5, G[1]); poly([[-9, -5], [-7, -32], [7, -32], [9, -5]], G[0]); limb([[-7, -29], [-13, -14]], G[0], 4.4); limb([[7, -29], [16, -44]], G[0], 4.4); oval(0, -40, 7, 7.6, G[0]); poly([[-7, -44], [-4, -56], [0, -46], [4, -56], [7, -44]], G[1]); }); for (let n = 0; n < 5; n++) { const u = (((RN[n] + now * 0.05) % 1) + 1) % 1; oval(90 + n * 50, 60 + u * 150, 1.2, 1.2, `rgba(255,230,180,${0.4 * (1 - d)})`); } });
    },
    mound: moundSet, moundLit: moundSet,
    /** 没凿过的石头砌的坛；凿子放在地上 */
    stones({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 130, 20], hills: hills('dawn') }); lens(v, 0.6, () => Z.mount(now, { x: 330, tone: 'dawn', cloud: 0.6 })); lens(v, 1, () => { flat(222, C.dawn.ground); specks(C.dawn.edge); S.altar(214, 252, 1.5, now, 0); person('scar', 122, 262, { lean: 0.24, nod: 0.2, h1: [36, -58], h2: [34, -50] }); rock(166, 212, 0.62, '#b8a48c', '#94816a'); for (const [x, y, k] of [[300, 262, 0.8], [330, 254, 0.6], [286, 274, 0.5]]) rock(x, y, k, '#a8947c', '#887460');
        put(352, 274, 1, () => { box(-24, -14, 34, 14, '#c9bba4', 0); poly([[-24, -14], [-18, -20], [16, -20], [10, -14]], '#ddd0ba'); poly([[10, -14], [16, -20], [16, -6], [10, 0]], '#a89a84'); limb([[-14, -24], [8, -30]], '#8f9aa6', 3.4); limb([[24, 0], [44, -4]], '#6b4530', 4); box(40, -11, 10, 14, '#8f9aa6', 2); }); person('man2', 400, 262, { face: -1, nod: 0.24 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
