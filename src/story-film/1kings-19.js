// 《列王纪上》第 19 章，「讲成故事」的写法：一个人对着四百五十个人都没退的以利亚，被一句话吓得逃进旷野；有人叫他起来吃饼；风、地震、火都过去以后，有一个轻微的声音；下山的路上多了一个人。
// 镜头：p 里的 cx、cy、z。上帝和使者都只画光。人物长相在 bible-stage.js 的 FOLK；送信的人、以利亚的仆人写在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  baalman: { ...FOLK.man, top: '#f1e6d6', cloth: '#f1e6d6', shade: '#cdbda8', sash: '#c2413c', turban: '#c2413c', edge: '#f0b451' },
  courier: { ...FOLK.servant, top: '#7c2148', cloth: '#d8c9a8', shade: '#b5a582', sash: '#f4cf7d', beard: '#1d1518' },
  lad: { ...FOLK.servant, top: '#8fa07a', cloth: '#d2bf95', shade: '#a99a72', sash: '#5a4632' },
  hazael: { ...FOLK.man, skin: '#a0653f', top: '#2f6f7f', cloth: '#2f6f7f', shade: '#225260', sash: '#e0a040', edge: '#f4cf7d', turban: '#d9a24a' },
};
const CLOAK = '#54402e', CLOAK2 = '#3d2d20', WOOD = '#8a5a34', WOOD2 = '#6b4530';
const C0 = { cx: 200, cy: 150, z: 1 };
const BROOM = { ...C0, pose: 0, ang: 0, touch: 0, food: 0, night: 0 };
const CAVE = { ...C0, ex: 140, sit: 1, voice: 0, wind: 0, quake: 0, fire: 0, still: 0, up: 0 };
const FIELD = { ...C0, ax: -30, thrown: 0, stop: 0 };
const START = {
  court: { ...C0, tell: 0, order: 0 }, baal: { ...C0, z: 0.85 }, msg: { ...C0, mx: 330 }, carmel: { ...C0, z: 0.8, fire: 0 }, carmelB: { ...C0, z: 0.9, fire: 0 },
  run: { ...C0, z: 0.95 }, beer: { ...C0, z: 0.8, x: 40 }, beerB: { ...C0, x: 210 }, desert: { ...C0, z: 0.75, x: 40 },
  broom: { ...BROOM, z: 0.8 }, broomB: { ...BROOM, pose: 1, night: 1 }, broomC: { ...BROOM, pose: 1, night: 1, food: 1 }, food: { ...C0, take: 0 },
  trek: { ...C0, z: 0.8 }, horeb: { ...C0, z: 0.8, x: 60 },
  cave: CAVE, caveB: { ...CAVE, sit: 0, ex: 190 }, storm: { ...C0, z: 0.85 }, slide: { ...C0, z: 0.85 }, caveC: { ...CAVE, sit: 0, ex: 206 }, hush: { ...C0, z: 0.8 },
  mouth: { ...C0, out: 0, voice: 0, wrap: 1 }, mouthB: { ...C0, out: 1, voice: 1, wrap: 0.4 }, north: { ...C0, z: 0.85 }, anoint: { ...C0 }, heir: { ...C0, z: 0.9 }, swords: { ...C0 }, seven: { ...C0, z: 1.4, on: 0 },
  down: { ...C0, z: 0.8, x: 90 }, field: { ...FIELD, z: 0.8 }, chase: { ...C0, x: 40, turn: 0, plead: 0 }, chaseB: { ...C0, x: 214, turn: 1, plead: 0 }, meal: { ...C0, z: 0.9 }, ash: { ...C0 }, two: { ...C0, z: 1.2, x: -20 }, siege: { ...C0, z: 0.8 },
};
export const BEATS = chain(START, [
  ['山上那场火灭了', 'court', 7, { cx: 214, cy: 152, z: 1.1, tell: 1 }],
  ['拜的是巴力', 'baal', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['叫来一个送信的人', 'court', 6, { cx: 262, cy: 154, z: 1.6, tell: 0, order: 1 }],
  ['那人找到以利亚', 'msg', 8, { cx: 200, cy: 156, z: 1.4, mx: 246 }],
  ['一个人对着四百五十个人', 'carmel', 7, { cx: 190, cy: 150, z: 1.05 }],
  ['他起身就跑', 'run', 5, { cx: 200, cy: 162, z: 1.5 }],
  ['他带着仆人一直往南', 'beer', 8, { cx: 214, cy: 152, z: 1.05, x: 200 }],
  ['他把仆人留在那里', 'beerB', 8, { cx: 262, cy: 154, z: 1.2, x: 372 }],
  ['他走了一整天', 'desert', 7, { cx: 200, cy: 146, z: 0.95, x: 220 }],
  ['他看见一棵罗腾树', 'broom', 7, { cx: 206, cy: 162, z: 1.15 }],
  ['他累到了头', 'broom', 7, { cx: 186, cy: 186, z: 1.7 }],
  ['说完，他躺下', 'broomB', 7, { cx: 200, cy: 158, z: 1.0 }],
  ['有人轻轻碰了碰他', 'broomB', 6, { cx: 164, cy: 194, z: 1.8, ang: 1, touch: 1 }],
  ['叫他的是上帝的一位使者', 'broomB', 6, { cx: 172, cy: 168, z: 1.25, food: 1 }],
  ['他睁开眼睛。头旁边', 'food', 7, { cx: 206, cy: 158, z: 1.3 }],
  ['以利亚坐起来，吃了', 'broomC', 7, { cx: 176, cy: 188, z: 1.9, pose: 2, ang: 0.35 }],
  ['使者让他睡', 'broomC', 7, { cx: 196, cy: 148, z: 0.95, pose: 1, ang: 0.6, touch: 0 }],
  ['过了一阵，又有人碰了碰他', 'broomC', 6, { cx: 150, cy: 188, z: 2.1, ang: 1, touch: 1 }],
  ['原来有人知道他走不动了', 'broomC', 6, { cx: 184, cy: 178, z: 1.5, pose: 2, touch: 0, ang: 0.8 }],
  ['没有再躺下', 'broomC', 6, { cx: 190, cy: 160, z: 1.2, pose: 3, ang: 0.5, night: 0.4 }],
  ['他走了四十个白天', 'trek', 9, { cx: 200, cy: 152, z: 1.1 }],
  ['第四十天，前面立着一座山', 'horeb', 8, { cx: 216, cy: 126, z: 1.0, x: 130 }],
  ['山上有一个洞', 'cave', 7, { cx: 214, cy: 156, z: 1.15 }],
  ['有耶和华的话对他说', 'cave', 6, { cx: 186, cy: 170, z: 1.6, voice: 1, up: 1 }],
  ['这些话，他在路上憋了四十天', 'cave', 6, { cx: 152, cy: 188, z: 2.3, voice: 0.7 }],
  ['数到最后，只剩下一个', 'cave', 7, { cx: 220, cy: 150, z: 0.95, up: 0.2, voice: 0.4 }],
  ['以利亚还没走到洞口', 'caveB', 6, { cx: 240, cy: 160, z: 1.45, wind: 1 }],
  ['那阵风把山岭撕开', 'storm', 8, { cx: 200, cy: 142, z: 1.05 }],
  ['风停了，地动了起来', 'slide', 8, { cx: 210, cy: 146, z: 1.05 }],
  ['洞口外面全红了', 'caveC', 6, { cx: 226, cy: 156, z: 1.15, fire: 1 }],
  ['上帝是降下火来回答他的', 'carmelB', 7, { cx: 214, cy: 146, z: 1.15, fire: 1 }],
  ['火过去了', 'hush', 7, { cx: 200, cy: 144, z: 0.95 }],
  ['然后，有「一个轻微', 'caveC', 8, { cx: 220, cy: 164, z: 1.8, fire: 0, still: 1 }],
  ['他拉起外衣，蒙住脸', 'mouth', 8, { cx: 206, cy: 160, z: 1.4, out: 1, voice: 0.4 }],
  ['有声音问他', 'mouth', 6, { cx: 200, cy: 170, z: 2.2, voice: 0.8 }],
  ['说到最后，还是停在', 'mouthB', 7, { cx: 214, cy: 140, z: 0.95, voice: 0.7 }],
  ['耶和华对他说', 'north', 7, { cx: 214, cy: 146, z: 1.05 }],
  ['他要膏立哈薛作亚兰的王', 'anoint', 8, { cx: 200, cy: 154, z: 1.2 }],
  ['还有第三个人，叫以利沙', 'heir', 6, { cx: 216, cy: 160, z: 1.3 }],
  ['逃过哈薛的刀的', 'swords', 6, { cx: 200, cy: 164, z: 1.3 }],
  ['最后，耶和华说到一个数目', 'seven', 6, { cx: 200, cy: 172, z: 1.2, on: 0.4 }],
  ['七千个人，膝盖没有', 'seven', 8, { cx: 200, cy: 140, z: 0.8, on: 1 }],
  ['以利亚数来数去', 'mouthB', 7, { cx: 206, cy: 164, z: 2.0, voice: 1, wrap: 0 }],
  ['他下了山，顺着来的路', 'down', 7, { cx: 200, cy: 146, z: 1.0, x: 230 }],
  ['路过一片田', 'field', 7, { cx: 246, cy: 158, z: 1.05, ax: 20 }],
  ['以利亚走过他身边', 'field', 7, { cx: 176, cy: 160, z: 1.6, ax: 232, thrown: 1 }],
  ['以利沙站住了', 'field', 6, { cx: 150, cy: 162, z: 2.2, ax: 380, stop: 1 }],
  ['他丢下牛，追了上去', 'chase', 7, { cx: 232, cy: 160, z: 1.4, x: 214, plead: 1 }],
  ['「你回去吧，」以利亚说', 'chaseB', 6, { cx: 252, cy: 158, z: 1.9 }],
  ['以利沙回去了。他把', 'meal', 8, { cx: 200, cy: 160, z: 1.2 }],
  ['牛没有了，套牛的木头', 'ash', 7, { cx: 200, cy: 176, z: 1.4 }],
  ['以利亚听见身后有脚步声', 'two', 9, { cx: 214, cy: 154, z: 1.05, x: 128 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, cam, flat, sky, above, jar, bush, rock, ridge, house, dust, soldier, altar } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 以利亚的外衣：披在背后（先画它，再画人） */
  const cape = (x, y, f = 1, k = 1, sway = 0) => put(x, y, k, () => { poly([[8, -88], [-11, -88], [-17, -66], [-20 - sway, -18], [-6 - sway * 0.6, -14], [4, -40]], CLOAK); poly([[-11, -88], [-17, -66], [-20 - sway, -18], [-14 - sway, -16], [-10, -64]], CLOAK2); for (let n = 0; n < 5; n++) limb([[-16 - sway + n * 3, -16], [-16.5 - sway + n * 3, -11]], CLOAK2, 1.6); }, 0, f);
  const collar = (x, y, f = 1, k = 1) => put(x, y, k, () => limb([[-11, -84], [0, -78], [11, -83]], CLOAK, 6), 0, f);
  const elijah = (x, y, o = {}) => { const { k = 1, face = 1, step = null, cloak = 1, sit = 0, ...r } = o; if (cloak && sit < 0.5) cape(x, y - (step === null ? 0 : Math.abs(Math.cos(step))), face, k, step === null ? 0 : 5 + Math.sin(step) * 3 + (r.wind ?? 0)); person('elijah', x, y, { k, face, step, sit, ...r }); if (cloak && sit < 0.5 && !r.lean) collar(x, y, face, k); };
  const ground = (y0, now, c, d, n0 = 70) => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1400, y = y0 + RN[n + 90] * 60; box(x, y, 6 + RN[n + 180] * 12, 2, n % 3 ? c : d, 1); } };
  /** 罗腾树：一丛细枝，影子稀 */
  const broomTree = (x, y, k, now, dark = 0) => put(x, y, k, () => { const c = dark > 0.5 ? ['#4f6a5c', '#3f5850'] : ['#8a9a5c', '#70824a'], w = dark > 0.5 ? '#4a3c3e' : '#7a5f48'; for (const [u, v] of [[-30, -52], [-10, -64], [14, -66], [36, -50]]) limb([[0, 0], [u * 0.3, -26], [u, v]], w, 5); for (let n = 0; n < 46; n++) { const t = Math.PI * (1.03 + 0.94 * (n / 45)), b = 34 + RN[n] * 16, r = 74 + RN[n + 50] * 40, s = Math.sin(now * 1.1 + n) * 2.4; limb([[Math.cos(t) * b * 0.8, -18 + Math.sin(t) * b * 0.9], [Math.cos(t) * r * 0.9 + s, -22 + Math.sin(t) * r * 0.86]], c[n % 2], 2.2); } });
  /** 烤饼 */
  const cake = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 16, 6.4, '#a9692f'); oval(0, -2, 15, 5.4, '#dda356'); for (const [u, v] of [[-7, -2], [0, -4], [7, -2], [1, 0]]) oval(u, v, 2.6, 1.1, '#b8743a'); });
  /** 使者：一片站着的光，没有人形；touch 有一道伸过来 */
  const visitor = (x, y, a, touch, now, tx, ty) => { if (a < 0.02) return; g.save(); g.translate(x, y - 48); g.scale(0.5, 1.15); glow(0, 0, 84, 0.9 * a, '255,240,196'); g.restore(); glow(x, y - 40, 130, 0.35 * a, '255,226,160'); glow(x, y, 70, 0.35 * a, '255,226,160'); if (touch > 0.02) for (let n = 1; n < 6; n++) { const u = (n / 5) * touch; glow(lerp(x, tx, u), lerp(y - 52, ty, u), 17 - n, 0.6 * a, '255,244,210'); } for (let n = 0; n < 9; n++) { const u = ov(RN[n] + now * 0.07); oval(x + (RN[n + 20] - 0.5) * 44, y - 6 - u * 96, 1.4, 1.4, `rgba(255,246,214,${0.8 * a * Math.sin(Math.PI * u)})`); } };
  const ox = (x, y, k, now, go = 0, c = '#a8704a', d = '#865536') => put(x, y, k, () => { for (const [u, q, i] of [[-20, d, 0], [15, d, 1], [-14, c, 2], [21, c, 3]]) { const w = go ? Math.sin(now * 3.4 + i * 1.7) * 5 : 0; limb([[u, -24], [u + w, -2]], q, 6); limb([[u + w, -1], [u + w + 2, -1]], '#3f2a22', 4.6); } oval(-2, -35, 29, 14, c); oval(14, -40, 14, 12, c); poly([[14, -51], [30, -46], [38, -36], [30, -26], [14, -27]], c); poly([[12, -28], [28, -27], [22, -17]], d); const h = go ? Math.sin(now * 3.4) : 0; put(36, -38 + h, 1, () => { limb([[-1, -7], [2, -17], [9, -20]], '#f3e9d2', 3); limb([[-5, -5], [-12, -7]], d, 4.4); poly([[-8, -8], [3, -9], [18, 4], [18, 12], [9, 14], [-6, 7]], c); poly([[13, 1], [19, 4], [19, 12], [10, 14]], '#d3a582'); oval(4, -2, 1.4, 1.4, '#2a1a18'); }); limb([[-28, -40], [-33, -20]], d, 2.4); });
  /** 一对牛，脖子上架着木轭 */
  const pair = (x, y, k, now, go, n = 0) => { ox(x + 6 * k, y - 8 * k, k, now + n, go, '#8f5f42', '#724932'); ox(x, y, k, now + n + 0.7, go, n % 2 ? '#b27a50' : '#a0683f', '#865536'); limb([[x + 16 * k, y - 45 * k], [x + 28 * k, y - 62 * k]], WOOD2, 5 * k); };
  const plow = (x, y, k = 1) => put(x, y, k, () => { limb([[-12, -44], [2, -4], [16, 1]], WOOD2, 5); limb([[2, -8], [54, -30]], WOOD, 4.6); poly([[8, -4], [26, 5], [10, 6]], '#8f8a8a'); limb([[-17, -44], [-8, -45]], WOOD, 5); });
  /** 山洞外的石壁 */
  const crag = (x, y, k, c, d, e) => put(x, y, k, () => { poly([[-190, 0], [-160, -70], [-120, -96], [-96, -150], [-50, -176], [-22, -232], [20, -262], [58, -214], [92, -196], [120, -128], [166, -92], [200, 0]], c); poly([[20, -262], [58, -214], [92, -196], [120, -128], [166, -92], [200, 0], [70, 0], [46, -90], [58, -150]], d); for (const q of [[[-96, -150], [-80, -90], [-100, -40]], [[-22, -232], [-8, -160], [-30, -100], [-16, -40]], [[-150, -60], [-130, -30]]]) limb(q, e, 3); });
  const carmel = ({ s, now, p }) => {
    const v = cam(p, now), f = p.fire; sky('storm', v, now, { hills: ['#4a5260', '#3f4650'], y: 206 });
    lens(v, 0.8, () => { flat(216, '#6a6656'); for (let n = 0; n < 20; n++) { const r = Math.floor(n / 10); person('baalman', 246 + (n % 10) * 34 + (1 - r) * 17, 226 + r * 14, { k: 0.86 + r * 0.08, face: -1, breath: br(now, n), h1: (n * 7) % 3 ? null : [16, -58] }); } });
    lens(v, 1, () => { poly([[-1600, 1300], [-1600, 236], [190, 232], [320, 252], [1900, 256], [1900, 1300]], '#7a705a'); ground(250, now, '#8c826a', '#62583f'); altar(168, 246, 1.05, now, f > 0.1 ? 40 * f : 0); if (f > 0.02) { const y = lerp(-240, 206, ramp(f, 0, 0.4)); poly([[150, -400], [188, -400], [180, y], [158, y]], 'rgba(255,214,130,.75)'); poly([[161, -400], [177, -400], [172, y], [166, y]], '#fff3cf'); glow(168, 190, 210, 0.7 * f, '255,180,90'); }
      elijah(96, 248, { face: 1, breath: br(now), h1: f > 0.3 ? [22, -98] : [25, -58], h2: f > 0.3 ? [12, -99] : null }); if (!f) limb([[121, 252], [121, 150]], WOOD, 3.2); });
  };
  const beer = ({ now, p, B }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [330, 120, 19], hills: ['#a5706a', '#8a5a58'], y: 204 });
    lens(v, 1, () => { flat(222, '#c49a68'); for (const [x, k] of [[-190, 1.4], [-96, 1.7], [6, 1.5]]) house(x, 232, k, 0.5, '#c9a274', '#a37f56'); S.palm(74, 234, 1.05, now); S.well(140, 246, 0.85); poly([[-900, 262], [200, 246], [900, 226], [900, 232], [220, 262], [-900, 290]], '#dcb884'); for (const [x, k] of [[330, 0.7], [440, 0.9], [520, 0.6]]) rock(x, 244, k);
      const w = moving(p.x, B.p.x), late = B.set === 'beerB'; person('lad', late ? 172 : p.x - 46, 252, { face: 1, step: !late && w ? now * 5 + 1 : null, breath: br(now, 1), h1: late ? [20, -72] : null, nod: 0.06 }); elijah(p.x, 254, { face: 1, step: w ? now * (late ? 4.4 : 5.4) : null, lean: 0.08, nod: 0.16, breath: br(now) }); });
  };
  const broom = ({ s, now, p, B }) => {
    const v = cam(p, now), N = p.night, dk = N > 0.5; sky(dk ? 'night' : N > 0.1 ? 'dawn' : 'dusk', v, now, { sun: dk ? [330, 34, 10] : N > 0.1 ? [330, 130, 17] : [70, 130, 18], hills: dk ? ['#28305a', '#222a4c'] : ['#a8747a', '#8a5f66'], y: 206 });
    lens(v, 1, () => {
      flat(222, dk ? '#4a4560' : '#c49a6c'); ground(236, now, dk ? '#575170' : '#d6b082', dk ? '#3b3650' : '#a57f56'); rock(24, 240, 0.8, dk ? '#4c465e' : undefined, dk ? '#3a354c' : undefined); rock(372, 252, 0.6, dk ? '#4c465e' : undefined, dk ? '#3a354c' : undefined);
      oval(238, 246, 84, 8, 'rgba(40,24,40,.22)'); broomTree(256, 244, 1.18, now, dk);
      if (p.ang > 0.01) visitor(84, 252, p.ang, p.touch, now, 150, 226);
      const P = p.pose; if (p.food > 0.3) { glow(116, 246, 40, 0.35, '255,190,110'); if (P < 1.5 || P > 2.5) cake(114, 248, 0.75); jar(P > 1.6 ? 134 : 92, 252, 0.72); }
      if (P < 0.4) elijah(196, 250, { face: -1, sit: 1, seat: 12, lean: 0.34, nod: 0.5, breath: br(now), h1: [24, -26], h2: [20, -24], cloak: 1 });
      else if (P < 1.5) { put(216, 245, 1, () => person('elijah', 0, 0, { sit: 0.62, seat: 22, nod: 0.1, breath: br(now) * 1.4, h1: [6, -46], h2: [10, -50] }), -1.5); const b = br(now) * 1.6; g.beginPath(); g.moveTo(143, 252); g.quadraticCurveTo(140, 230 - b, 152, 226 - b); g.quadraticCurveTo(176, 219 - b, 190, 219 - b); g.quadraticCurveTo(204, 208, 215, 217); g.quadraticCurveTo(228, 236, 236, 252); g.closePath(); g.fillStyle = CLOAK; g.fill(); limb([[192, 221 - b], [198, 236], [194, 250]], CLOAK2, 3); limb([[166, 226 - b], [170, 250]], CLOAK2, 2.4); for (let n = 0; n < 8; n++) limb([[150 + n * 11, 251], [149 + n * 11, 256]], CLOAK2, 1.8); }
      else if (P < 2.5) { const bite = Math.sin(now * 1.7) * 0.5 + 0.5, eat = B.at.startsWith('以利亚坐'), hy = eat ? lerp(-44, -64, bite) : -38; poly([[176, 226], [190, 214], [206, 222], [220, 250], [170, 252]], CLOAK); person('elijah', 188, 250, { face: -1, sit: 1, seat: 12, lean: eat ? 0.18 : 0.02, nod: eat ? 0.2 : -0.12, breath: br(now), h1: [21, hy], h2: [18, -30] }); cake(188 - 23, 250 + hy - 3, 0.62); }
      else elijah(188, 250, { face: 1, breath: br(now), nod: -0.04, h1: [21, -56] }), limb([[209, 252], [209, 150]], WOOD, 3.2);
    });
  };
  /** 洞里往外看；洞口在右边 */
  const cave = ({ s, now, p, B }) => {
    const sh = p.wind * Math.sin(now * 23) * 0.8 + p.fire * Math.sin(now * 17) * 0.4, v = cam(p, now); v.cx += sh; const F = p.fire, Q = p.still;
    wash(F > 0.4 ? ['#5a1a18', '#c24a24', '#f7a848'] : p.wind > 0.3 ? ['#1a2030', '#3a4452', '#596470'] : Q > 0.3 ? ['#2a3560', '#6a6f98', '#d9b8a0'] : ['#0b0f2c', '#1a2350', '#3a3f70']);
    lens(v, 0.5, () => { if (F < 0.4 && p.wind < 0.3) S.stars(Q > 0.3 ? 0.3 : 0.9, now); ridge(206, 34, F > 0.4 ? '#4a1518' : Q > 0.3 ? '#5a5f84' : '#1a2044', 0.02, 2); });
    lens(v, 1, () => {
      if (F > 0.02) { for (let n = 0; n < 7; n++) blaze(256 + n * 22, 262, 46, (66 + RN[n] * 74) * F, now + n * 0.7); }
      if (p.wind > 0.02) { for (let n = 0; n < 26; n++) { const u = ov(RN[n] + now * (1.2 + RN[n + 40])), x = 420 - u * 220, y = 80 + RN[n + 60] * 160 + u * 14; limb([[x, y], [x + 26, y - 3]], `rgba(214,206,196,${0.55 * p.wind})`, 1.6); } for (let n = 0; n < 6; n++) { const u = ov(RN[n + 9] + now * 0.8), x = 410 - u * 170; put(x, 110 + RN[n + 70] * 110 + u * 24, 0.32, () => poly([[-20, 6], [-8, -16], [14, -12], [20, 8], [2, 16]], '#6a6260'), now * 5 + n); } }
      if (Q > 0.02) { glow(326, 160, 120, 0.7 * Q, '255,238,200'); glow(326, 190, 60, 0.5 * Q, '255,248,226'); }
      const lit = F > 0.4 ? ['#5a3028', '#7a4030', '#8f4a34'] : Q > 0.3 ? ['#3a3242', '#51465a', '#5a4d5c'] : ['#241f30', '#322b40', '#3b334a'];
      poly([[-1600, -900], [319, -900], [319, 76], [284, 96], [262, 140], [254, 200], [262, 260], [-1600, 260]], lit[0]); poly([[317, -900], [2000, -900], [2000, 260], [378, 260], [384, 190], [376, 134], [352, 92], [318, 76]], lit[0]);
      poly([[318, 76], [284, 96], [262, 140], [254, 200], [262, 260], [236, 260], [230, 196], [240, 130], [270, 78], [318, 56]], lit[2]); poly([[318, 76], [352, 92], [376, 134], [384, 190], [378, 260], [398, 260], [404, 186], [394, 122], [362, 72], [318, 56]], lit[1]);
      for (const q of [[[60, 10], [84, 60], [66, 120], [90, 170]], [[170, -20], [186, 40], [168, 92]], [[-20, 60], [-4, 130], [-30, 190]], [[460, 40], [440, 110], [462, 180]]]) limb(q, lit[1], 4);
      poly([[-1600, 1300], [-1600, 246], [60, 238], [200, 242], [420, 240], [2000, 250], [2000, 1300]], lit[1]); poly([[262, 242], [380, 241], [330, 300], [90, 300]], F > 0.4 ? 'rgba(255,170,90,.4)' : `rgba(200,214,255,${0.1 + 0.2 * Q})`); for (const [x, k] of [[36, 0.8], [430, 1]]) rock(x, 250, k, lit[2], lit[0]);
      if (p.voice > 0.02) { above(196, 236, p.voice * 0.85, now, '255,236,196'); }
      if (p.wind > 0.02) for (let n = 0; n < 12; n++) { const u = ov(RN[n + 30] + now * 0.7); oval(262 - u * 150, 170 + RN[n + 100] * 60, 12 + u * 16, 3, `rgba(210,196,180,${0.22 * p.wind * (1 - u)})`); }
      if (p.sit > 0.5) { poly([[p.ex - 26, 250], [p.ex - 18, 206], [p.ex - 2, 186], [p.ex + 6, 210], [p.ex + 2, 252]], CLOAK); person('elijah', p.ex, 250, { face: 1, sit: 1, seat: 12, lean: lerp(0.3, 0.02, p.up), nod: lerp(0.42, -0.2, p.up), breath: br(now), h1: B.at.startsWith('这些话') ? [31, -44 + Math.sin(now * 2) * 3] : [22, -30], h2: [18, -27] }); }
      else { const hide = Math.max(p.wind, F * 0.8); elijah(p.ex, 248, { face: 1, wind: 8 * p.wind, lean: -0.1 * hide, nod: Q > 0.3 ? 0.08 : 0, breath: br(now), h1: hide > 0.3 ? [21, -92] : [8, -42] }); }
      if (F > 0.02) glow(300, 200, 190, 0.35 * F, '255,150,70');
    });
  };
  /** 蒙住脸：把外衣拉到头上 */
  const hood = (x, y, a) => fade(a, () => { poly([[x - 16, y - 84], [x - 13, y - 104], [x - 2, y - 114], [x + 11, y - 107], [x + 14, y - 92], [x + 15, y - 76], [x + 2, y - 72]], CLOAK); poly([[x - 16, y - 84], [x - 13, y - 104], [x - 6, y - 111], [x - 7, y - 76]], CLOAK2); });
  const mouth = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('dawn', v, now, { hills: ['#8f7f9c', '#75688a'], y: 210 });
    lens(v, 1, () => {
      poly([[60, 1300], [70, 240], [84, 150], [64, 96], [104, 30], [96, -40], [150, -120], [160, -900], [2000, -900], [2000, 1300]], '#8a6f72'); poly([[300, -900], [2000, -900], [2000, 1300], [330, 1300], [340, 120], [312, 20]], '#75596a'); for (const q of [[[104, 30], [132, 80], [118, 150]], [[210, -120], [196, -30], [222, 30]], [[420, 20], [400, 100], [430, 190]], [[300, 60], [316, 120]]]) limb(q, '#6a5062', 4);
      poly([[150, 244], [146, 176], [164, 124], [206, 98], [246, 118], [266, 172], [262, 244]], '#1d1726'); limb([[150, 244], [146, 176], [164, 124], [206, 98], [246, 118], [266, 172], [262, 244]], '#a58a86', 5);
      poly([[-300, 1300], [-20, 262], [60, 244], [330, 240], [2000, 236], [2000, 1300]], '#a08482'); poly([[-300, 1300], [-20, 262], [60, 244], [330, 240], [2000, 236], [2000, 246], [330, 252], [70, 256]], '#b89c92'); rock(112, 250, 0.8, '#93787a', '#785f68'); rock(330, 254, 1.1, '#93787a', '#785f68');
      above(190, 240, p.voice, now); const w = moving(p.out * 40, B.p.out * 40), x = lerp(236, 196, p.out);
      cape(x, 250, -1, 1, w ? 5 : 0); person('elijah', x, 250, { face: -1, step: w ? now * 4 : null, breath: br(now), nod: 0.12 * p.wrap, h1: p.wrap > 0.6 ? [13, -84] : [lerp(20, 13, p.wrap), lerp(-48, -76, p.wrap)] }); put(x, 250, 1, () => hood(0, 0, 1), 0, -1);
      if (p.wrap < 0.6) { put(x, 250, 1, () => { oval(3.2, -95.4, 7.6, 9, FOLK.elijah.skin); poly([[-1, -91], [10.6, -93], [9.4, -82], [4, -73], [-1, -83]], FOLK.elijah.beard); }, 0, -1); }
    });
  };
  const field = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 50, 15], hills: ['#a9b595', '#8fa276'], y: 200 }); const go = p.stop < 0.5 && !(p.thrown > 0.6);
    lens(v, 1, () => { flat(212, '#8a6242'); for (let n = 0; n < 9; n++) limb([[-1500, 222 + n * n * 1.3 + n * 5], [1900, 214 + n * n * 1.1 + n * 4]], n % 2 ? '#75502f' : '#9c7350', 3); tree(-60, 216, 0.8); tree(420, 208, 0.5);
      let x = 236, k = 0.98, y = 246; const row = []; for (let n = 0; n < 12; n++) { row.push([x, y, k, n]); x += 74 * k; k *= 0.915; y -= 3.4 * k; } for (const [a, b, c, n] of row.reverse()) { pair(a, b, c, now, go ? 1 : 0, n); if (n % 3 === 0 && n) person(n % 2 ? 'man2' : 'servant', a - 34 * c, b + 2, { k: c * 0.86, face: 1, step: go ? now * 3 + n : null, h1: [26, -62] }); }
      plow(166, 252, 1); limb([[214, 224], [256, 206]], WOOD, 4); const T = p.thrown, on = ramp(T, 0.55, 0.9); if (on > 0.3) cape(146, 250, 1, 1, 2); person('elisha', 146, 250, { face: p.stop > 0.5 ? 1 : 1, step: go ? now * 3 : null, lean: go ? 0.14 : 0, nod: p.stop > 0.5 ? 0 : 0.12, breath: br(now), h1: p.stop > 0.5 ? [12, -80] : [16, -52], h2: p.stop > 0.5 ? null : [12, -50] }); if (on > 0.3) collar(146, 250);
      if (T > 0.3 && on <= 0.3) { const u = ramp(T, 0.3, 0.66), ex = lerp(p.ax - 8, 142, u), ey = lerp(196, 172, u) - Math.sin(Math.PI * u) * 34; put(ex, ey, 1, () => { const f = Math.sin(now * 9) * 3; g.beginPath(); g.moveTo(-24, -10); g.quadraticCurveTo(-4, -20, 18, -9); g.quadraticCurveTo(30, 2 + f, 36, 24 + f); g.quadraticCurveTo(24, 14, 17, 12); g.quadraticCurveTo(10, 14, 4, 27 - f); g.quadraticCurveTo(-3, 13, -11, 12); g.quadraticCurveTo(-20, 15, -30, 29 + f); g.quadraticCurveTo(-32, 6, -24, -10); g.fillStyle = CLOAK; g.fill(); limb([[-12, -11], [-14, 0], [-20, 14]], CLOAK2, 2.6); limb([[4, -13], [6, 0], [4, 15]], CLOAK2, 2.6); limb([[17, -7], [22, 4], [27, 14]], CLOAK2, 2.6); }, -0.4 + u * 0.8); }
      const w = moving(p.ax, B.p.ax); elijah(p.ax, 268, { k: 1.04, face: 1, step: w ? now * 4.6 : null, breath: br(now), cloak: T < 0.3 ? 1 : 0, h1: T > 0.12 && T < 0.6 ? [-16, -84] : [18, -56] }); if (!(T > 0.12 && T < 0.6)) limb([[p.ax + 19, 270], [p.ax + 19, 166]], WOOD, 3.2); });
  };
  const chase = ({ now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 50, 15], hills: ['#a9b595', '#8fa276'], y: 200 });
    lens(v, 0.8, () => { flat(214, '#97704c'); pair(-10, 232, 0.6, now, 0); pair(40, 230, 0.55, now, 0, 1); limb([[-60, 234], [-30, 220]], WOOD, 3); });
    lens(v, 1, () => { flat(230, '#b9a06a'); poly([[-900, 262], [900, 240], [1900, 238], [1900, 270], [-900, 300]], '#dcc697'); bush(380, 238, 0.9); bush(110, 240, 0.7); const w = moving(p.x, B.p.x), T = p.turn; cape(p.x, 254, 1, 1, w ? 12 : 0); person('elisha', p.x, 254, { face: 1, step: w ? now * 8 : null, lean: w ? 0.2 : 0.06, breath: br(now), h1: p.plead > 0.3 && !w ? [30, -64 - Math.sin(now * 2) * 2] : w ? [20, -58] : [14, -48] }); if (!w) collar(p.x, 254); const aw = T < 0.5 && w; elijah(T > 0.5 ? 284 : lerp(270, 284, p.plead), 256, { cloak: 0, face: T > 0.5 || !aw ? -1 : 1, step: aw ? now * 4 : null, breath: br(now, 2), h1: T > 0.5 ? [28, -56 - Math.sin(now * 1.8) * 2] : [15, -50] }); });
  };
  return {
    carmel, carmelB: carmel, beer, beerB: beer, broom, broomB: broom, broomC: broom, cave, caveB: cave, caveC: cave, mouth, mouthB: mouth, field, chase, chaseB: chase,
    court({ s, now, p, B }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'dusk' });
      lens(v, 1, () => { const O = p.order, t = p.tell * (0.6 + 0.4 * Math.sin(now * 1.7)), cx = lerp(420, 268, ramp(s, 0.4, 2.6)), call = B.at.startsWith('叫来'); person('ahab', 134, 246, { face: 1, breath: br(now), h1: [lerp(10, 33, p.tell), lerp(-42, -60, p.tell) - t * 5], h2: p.tell > 0.4 ? [24, -48 - t * 3] : null }); person('jezebel', call ? 206 : 212, 246, { face: call ? 1 : -1, breath: br(now, 1), nod: -0.03, h1: O > 0.05 ? [lerp(12, 34, O), lerp(-44, -66, O)] : [14, -50], h2: [12, -48] }); if (call) person('courier', cx, 248, { face: -1, step: s < 2.6 ? now * 5 : null, breath: br(now, 2), lean: s < 2.6 ? 0.05 : 0.3, nod: s < 2.6 ? 0 : 0.2 }); });
    },
    /** 巴力的庙：拿着雷的石像，像前的供桌空着 */
    baal({ now, p }) {
      const v = cam(p, now); wash(['#1d1626', '#3a2a3a', '#5f4348']);
      lens(v, 1, () => { box(-1600, 236, 3600, 900, '#4a3438'); for (let n = -6; n < 14; n++) if (n < 2 || n > 4) { box(n * 78 - 36, 20, 24, 218, '#6a4c4c'); box(n * 78 - 42, 14, 36, 9, '#80605a'); box(n * 78 - 42, 230, 36, 8, '#80605a'); } box(-1600, -200, 3600, 216, '#2f2230'); box(138, 208, 124, 30, '#80605a', 2); box(150, 194, 100, 16, '#94706a', 2);
        put(200, 196, 1.1, () => { limb([[-8, 0], [-6, -42]], '#8f8078', 11); limb([[10, 0], [6, -42]], '#7a6c66', 11); poly([[-14, -38], [14, -38], [17, -78], [-17, -78]], '#8f8078'); poly([[2, -38], [14, -38], [17, -78], [4, -78]], '#7a6c66'); poly([[-15, -30], [15, -30], [13, -46], [-13, -46]], '#a08f84'); limb([[-15, -74], [-34, -92], [-28, -114]], '#8f8078', 8); limb([[15, -74], [34, -62], [40, -44]], '#7a6c66', 8); oval(0, -90, 10, 12, '#8f8078'); poly([[-10, -96], [0, -122], [10, -96]], '#a08f84'); limb([[-9, -98], [-17, -106]], '#a08f84', 4); limb([[9, -98], [17, -106]], '#a08f84', 4); limb([[-28, -132], [-22, -118], [-32, -110], [-26, -92]], '#c9a04a', 4); });
        for (const x of [120, 280]) { box(x - 5, 212, 10, 26, '#80605a'); oval(x, 211, 14, 4, '#94706a'); for (let n = 0; n < 3; n++) { const u = ov(now * 0.14 + n / 3); oval(x + Math.sin(u * 7) * 5, 206 - u * 60, 4 + u * 7, 5 + u * 6, `rgba(190,170,180,${0.22 * Math.sin(Math.PI * u)})`); } } for (const [x, r] of [[60, 0.3], [326, -1.2], [350, 0.8]]) put(x, 246, 1, () => { limb([[-16, 0], [16, 0]], '#c9b48a', 3); oval(18, 0, 5, 3, '#a83f4a'); }, r * 0.2); person('jezebel', 72, 250, { face: 1, breath: br(now), nod: -0.06 }); });
    },
    /** 雨后的早上，送信的人来了 */
    msg({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 110, 16], hills: ['#8f8a9c', '#7c7a86'], y: 204 });
      lens(v, 1, () => { flat(222, '#a5865f'); house(-30, 232, 1.8, 0, '#c9a97e', '#a58860'); house(66, 232, 1.5, 0, '#c9a97e', '#a58860'); tree(400, 230, 1); poly([[-900, 268], [900, 244], [900, 274], [-900, 300]], '#c2a176'); for (const [x, w] of [[110, 30], [300, 40], [200, 22]]) { oval(x, 262, w, 4.6, '#8fa0b8'); oval(x - 5, 261, w * 0.5, 1.5, '#e6d8d8'); } const w = moving(p.mx, B.p.mx); elijah(152, 254, { face: 1, breath: br(now), h1: [8, -42] }); person('courier', p.mx, 254, { face: -1, step: w ? now * 5 : null, breath: br(now, 2), h1: w ? null : [34, -72 + Math.sin(now * 2.2) * 2], lean: w ? 0.08 : 0.03 }); });
    },
    run({ now, p }) {
      const v = cam(p, now), D = now * 74; sky('dusk', v, now, { sun: [320, 130, 20], hills: ['#8a5f6c', '#70505f'], y: 206 });
      lens(v, 1, () => { flat(224, '#a87e58'); for (let n = 0; n < 10; n++) { const x = ov((n * 170 - D) / 1700) * 1700 - 660; (n % 3 ? bush : rock)(x, 238 + (n % 2) * 42, 0.7 + (n % 3) * 0.2, n % 3 ? '#74744c' : undefined); } dust(258, now, 0.15); const f = Math.abs(Math.sin(now * 9)) * 2; person('lad', 126, 250, { face: 1, step: now * 9 + 1.4, lean: 0.22, h1: [18, -58], h2: [-10, -48] }); cape(214, 254 - f, 1, 1, 24 + Math.sin(now * 9) * 5); person('elijah', 214, 254 - f, { face: 1, step: now * 9, lean: 0.24, nod: 0.02, h1: [21, -60], h2: [-12, -50] }); for (let n = 0; n < 5; n++) oval(190 - n * 16, 254 - n * 2, 9 - n, 4, `rgba(240,214,170,${0.45 - n * 0.08})`); });
    },
    desert({ now, p, B }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [210, 26, 19], hills: ['#d9b98c', '#cfa874'], y: 208 });
      lens(v, 1, () => { flat(220, '#dcb67e'); ridge(238, 8, '#d3a86c', 0.02, 1); ridge(262, 9, '#c99b60', 0.016, 3); for (let n = 0; n < 24; n++) if (p.x - 12 - n * 13 > -160) oval(p.x - 12 - n * 13, 249 + (n % 2) * 4, 4, 1.4, '#a87d48'); rock(330, 246, 0.6); rock(40, 256, 0.45); for (let n = 0; n < 4; n++) limb([[-60 + n * 150, 212 + Math.sin(now * 2 + n) * 1.4], [30 + n * 150, 212 + Math.sin(now * 2 + n + 1) * 1.4]], 'rgba(255,248,220,.4)', 1.6); const w = moving(p.x, B.p.x); oval(p.x, 252, 18, 3, 'rgba(90,60,30,.3)'); elijah(p.x, 252, { k: 0.72, face: 1, step: w ? now * 3.4 : null, lean: 0.16, nod: 0.3, h1: [18, -54] }); limb([[p.x + 13.6, 254], [p.x + 13.6, 178]], WOOD, 2.4); });
    },
    /** 头旁边的饼和水 */
    food({ s, now, p }) {
      const v = cam(p, now); wash(['#161a38', '#2c2c50', '#4a4060']);
      lens(v, 1, () => { flat(196, '#544a5e'); ground(210, now, '#625770', '#433b50', 50); glow(200, 196, 190, 0.62, '255,214,140'); for (const [x, y, k] of [[118, 232, 1.2], [168, 240, 1.35], [214, 238, 1.25], [146, 250, 1]]) rock(x, y, k, '#7a5a50', '#5f4440'); for (let n = 0; n < 12; n++) oval(112 + RN[n] * 120, 228 + RN[n + 20] * 16, 2.6, 1.8, `rgba(255,${120 + Math.round(60 * RN[n + 40])},60,${0.5 + 0.4 * Math.sin(now * 3 + n)})`); cake(166, 212, 3.1); jar(290, 244, 2.3); limb([[272, 180], [276, 206]], 'rgba(255,240,210,.5)', 3); for (let n = 0; n < 4; n++) { const u = ov(now * 0.2 + n / 4); oval(142 + n * 16 + Math.sin(u * 6 + n) * 6, 188 - u * 76, 5 + u * 8, 7 + u * 8, `rgba(255,244,222,${0.24 * Math.sin(Math.PI * u)})`); } });
    },
    /** 四十昼夜：天一会儿亮一会儿黑，他一直在走 */
    trek({ s, now, p }) {
      const v = cam(p, now), u = ov(s / 3), day = cl(0.5 + 0.9 * Math.sin(u * Math.PI * 2)), D = now * 34; wash(SKYMIX(day)); if (day < 0.6) lens(v, 0.12, () => S.stars(1 - day, now)); const t = u * Math.PI * 2, sun = u < 0.5; lens(v, 0.14, () => { const a = ((u * 2) % 1) * Math.PI, x = 200 - Math.cos(a) * 190, y = 170 - Math.sin(a) * 140; glow(x, y, 80, 0.5, sun ? '255,226,160' : '200,215,255'); oval(x, y, sun ? 14 : 10, sun ? 14 : 10, sun ? '#ffeebd' : '#f1ecd8'); });
      const m = (a, b) => { const A = parseInt(a.slice(1), 16), Z = parseInt(b.slice(1), 16), q = (k) => Math.round(lerp((A >> k) & 255, (Z >> k) & 255, day)); return `rgb(${q(16)},${q(8)},${q(0)})`; };
      lens(v, 0.4, () => { g.save(); g.translate(-(D * 0.2) % 570, 0); ridge(210, 34, m('#2a2f55', '#b98a72'), 0.01102, 1); g.restore(); }); lens(v, 1, () => { flat(226, m('#4a4560', '#d3a670')); for (let n = 0; n < 9; n++) { const x = ov((n * 170 - D) / 1530) * 1530 - 560; rock(x, 240 + (n % 2) * 40, 0.5 + (n % 3) * 0.25, m('#565068', '#a98a68'), m('#3f3a52', '#8a6c50')); } elijah(200, 254, { face: 1, step: now * 4.4, lean: 0.1, nod: 0.06, h1: [18, -56] }); limb([[219 + Math.sin(now * 4.4) * 3, 256], [218, 152]], WOOD, 3.2); });
    },
    horeb({ now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 140, 18], hills: ['#a5706c', '#94605e'], y: 214 });
      lens(v, 0.7, () => { crag(262, 236, 1.05, '#8a5a58', '#6a4250', '#5c3848'); oval(252, 130, 8, 11, '#2a1a28'); }); lens(v, 1, () => { flat(232, '#b5845c'); ground(244, now, '#c69a70', '#96694a'); rock(300, 250, 0.9); rock(20, 252, 0.7); const w = moving(p.x, B.p.x); elijah(p.x, 254, { k: 0.62, face: 1, step: w ? now * 3.6 : null, nod: w ? 0.04 : -0.2, h1: [18, -56] }); limb([[p.x + 11.6, 255], [p.x + 11.6, 190]], WOOD, 2.2); });
    },
    /** 风：把山撕开 */
    storm({ s, now, p }) {
      const v = cam(p, now); v.cx += Math.sin(now * 29) * 1.2; sky('storm', v, now, { hills: ['#3a4452', '#323a48'], y: 214 }); const o = ramp(s, 0.8, 3.6);
      lens(v, 1, () => { flat(234, '#4a4648'); put(-6 * o - 6, 0, 1, () => { crag(150, 246, 1.0, '#6a6064', '#544a52', '#433a44'); }); put(20 * o, 0, 1, () => crag(318, 250, 0.82, '#5f565c', '#4a4149', '#3b333d')); poly([[158, -20], [168 + 8 * o, 30], [150 + 6 * o, 90], [176 + 14 * o, 150], [160, 240], [146, 150], [138, 92], [152, 36]], '#231d28');
        for (let n = 0; n < 22; n++) { const u = ov(RN[n] + now * (0.42 + 0.3 * RN[n + 30])), x = 470 - u * 560, y = 20 + RN[n + 60] * 190 + Math.sin(u * 5) * 20 + u * 26; put(x, y, 0.3 + RN[n + 90] * 0.55, () => { poly([[-20, 6], [-8, -16], [14, -12], [20, 8], [2, 16]], '#857a78'); poly([[2, 16], [4, -13], [14, -12], [20, 8]], '#665c60'); }, now * 4 + n); } for (let n = 0; n < 40; n++) { const u = ov(RN[n + 100] + now * (1 + RN[n + 140])), x = 560 - u * 760, y = -40 + RN[n + 180] * 300; limb([[x, y], [x + 54, y - 7]], 'rgba(216,216,220,.34)', 1.6); } });
    },
    /** 地震：石头往下滚，地裂开 */
    slide({ s, now, p }) {
      const q = Math.sin(now * 31) * 2.4, v = cam(p, now); v.cx += q; v.cy += Math.cos(now * 27) * 1.8; sky('dusk', v, now, { hills: ['#6a4a5c', '#59405a'], y: 214 });
      lens(v, 1, () => { crag(292, 250, 1.12, '#83646a', '#664a58', '#523a4a'); flat(238, '#7a5c5a'); poly([[-60, 252], [30, 244], [96, 262], [170, 246], [240, 268], [330, 252], [330, 260], [240, 282], [170, 258], [94, 276], [28, 252]], '#1f1722'); for (let n = 0; n < 13; n++) { const u = ov(RN[n] + now * (0.24 + 0.14 * RN[n + 30])), x = lerp(268 - RN[n + 60] * 50, 40 - RN[n + 70] * 130, u), y = lerp(20 + RN[n + 80] * 90, 250, Math.pow(u, 1.25)) - Math.abs(Math.sin(u * 14)) * 15 * (1 - u); put(x, y, 0.45 + RN[n + 90] * 0.75, () => { poly([[-20, 6], [-8, -16], [14, -12], [20, 8], [2, 16]], '#9a7c7c'); poly([[2, 16], [4, -13], [14, -12], [20, 8]], '#755a62'); }, -now * 4 - n); } for (let n = 0; n < 8; n++) { const u = ov(now * 0.3 + RN[n + 5]); oval(20 + n * 44, 250 - u * 34, 18 + u * 22, 6 + u * 9, `rgba(214,190,180,${0.3 * (1 - u)})`); } });
    },
    /** 火过去以后：山静下来，烟散，星星出来 */
    hush({ now, p }) {
      const v = cam(p, now); wash(['#141a3a', '#3a4070', '#8f7f9a']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 0.4, () => ridge(208, 30, '#3a3f66', 0.014, 2));
      lens(v, 1, () => { crag(214, 250, 1.05, '#4f4a66', '#3d3854', '#2f2b44'); oval(196, 176, 13, 19, '#15121f'); flat(240, '#3f3a50'); for (let n = 0; n < 6; n++) { const u = ov(now * 0.07 + n / 6); oval(70 + n * 54 + Math.sin(u * 5 + n) * 8, 234 - u * 90, 12 + u * 18, 7 + u * 10, `rgba(170,166,190,${0.16 * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 12; n++) oval(20 + RN[n] * 360, 246 + RN[n + 20] * 18, 1.8, 1.3, `rgba(255,140,80,${0.25 + 0.25 * Math.sin(now * 1.4 + n)})`); });
    },
    /** 往北的路 */
    north({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 110, 16], hills: ['#a89aa6', '#94888e'], y: 200 });
      lens(v, 0.8, () => { flat(208, '#c0a07a'); for (let n = 0; n < 7; n++) house(236 + (n % 4) * 17, 208 + Math.floor(n / 4) * 5, 0.26, 0); }); lens(v, 1, () => { ridge(236, 10, '#ad8a64', 0.014, 1); poly([[20, 340], [150, 340], [190, 280], [150, 246], [224, 226], [262, 210], [256, 210], [206, 224], [110, 246], [118, 280]], '#e6cda0'); above(196, 262, 0.55, now); elijah(116, 268, { k: 1.05, face: 1, breath: br(now), h1: [18, -56] }); limb([[135, 270], [135, 162]], WOOD, 3.2); });
    },
    /** 一只油瓶。后面三个人的影子，一个接一个 */
    anoint({ s, now, p }) {
      const v = cam(p, now); wash(['#221c38', '#4a3850', '#7a5a58']);
      lens(v, 0.8, () => { flat(214, '#5a4348'); [[92, 0.6, 'crown'], [200, 2.2, 'crown'], [308, 3.8, 'ox']].forEach(([x, t0, w], i) => { const u = ramp(s, t0, t0 + 1.6), c = '#2c2138'; glow(x, 140, 84, 0.5 * u, '255,214,150'); fade(0.25 + 0.75 * u, () => put(x, 214, 0.98, () => {
        poly([[-17, 0], [-12, -52], [-16, -84], [-7, -91], [7, -91], [16, -84], [12, -52], [18, 0]], c); limb([[0, -90], [0, -100]], c, 9); oval(0, -108, 11, 12.6, c); poly([[-12, -112], [-14, -92], [14, -92], [12, -112]], c); limb([[-13, -82], [-17, -58], [-12, -40]], c, 7);
        if (w === 'crown') { limb([[13, -82], [20, -60], [22, -40]], c, 7); poly([[-11, -117], [-13, -130], [-6, -123], [0, -133], [6, -123], [13, -130], [11, -117]], c); limb([[22, -20 - i], [22, -132]], c, 3.4); poly([[17, -128], [22, -146], [27, -128]], c); } else { limb([[13, -82], [24, -62], [34, -44]], c, 7); limb([[36, -48], [24, 0], [48, -2]], c, 5); limb([[28, -8], [70, -30]], c, 5); }
      }, 0, 1)); }); });
      lens(v, 1, () => { glow(200, 226, 90, 0.5, '255,206,130'); poly([[-1600, 246], [2000, 246], [2000, 1200], [-1600, 1200]], '#3a2a30'); box(-1600, 243, 3600, 4, '#7a5a4c'); put(200, 246, 1.1, () => { poly([[-5, -44], [5, -44], [5, -34], [17, -22], [17, -8], [9, 0], [-9, 0], [-17, -8], [-17, -22], [-5, -34]], '#c07a45'); poly([[5, -34], [17, -22], [17, -8], [9, 0], [3, 0], [8, -14]], '#96592f'); limb([[-7, -45], [7, -45]], '#e0a872', 4); limb([[-15, -20], [15, -20]], '#e8b878', 2); const q = 0.5 + 0.5 * Math.sin(now * 1.4); oval(-7, -12, 2.6, 5, `rgba(255,232,180,${0.35 + 0.3 * q})`); }); });
    },
    /** 远处田里的以利沙，他还不知道 */
    heir({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 46, 15], hills: ['#a9b595', '#8fa276'], y: 200 });
      lens(v, 1, () => { flat(216, '#8a6242'); for (let n = 0; n < 8; n++) limb([[-1500, 226 + n * n * 1.3 + n * 5], [1900, 220 + n * n * 1.2 + n * 4]], n % 2 ? '#75502f' : '#9c7350', 3); tree(60, 220, 0.9); pair(286, 250, 0.95, now, 1); plow(212, 254, 1); limb([[262, 226], [300, 210]], WOOD, 4); person('elisha', 190, 252, { face: 1, step: now * 3, lean: 0.12, nod: 0.1, h1: [16, -52], h2: [12, -50] }); above(190, 250, 0.4, now); });
    },
    /** 插在地上的刀 */
    swords({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { hills: ['#6d2c30', '#4f2028'], y: 210 });
      lens(v, 1, () => { flat(228, '#4a2a2c'); for (const [x, y, k, r] of [[96, 252, 1, 0.12], [200, 260, 1.25, -0.08], [306, 252, 1.05, 0.2]]) put(x, y, k, () => { poly([[-5, 4], [-6, -72], [6, -72], [5, 4]], '#b8bcc4'); poly([[0, 4], [0, -72], [6, -72], [5, 4]], '#8c919c'); box(-17, -79, 34, 7, '#c9943c', 2); box(-3.5, -100, 7, 22, '#5a3a2a', 2); oval(0, -102, 5, 5, '#c9943c'); }, r); for (let n = 0; n < 8; n++) limb([[-40 + n * 66, 226], [-34 + n * 66, 196 - RN[n] * 14]], '#33191f', 2); dust(246, now, 0.1, '230,150,110'); });
    },
    /** 七千人：夜里一个一个站起来的灯 */
    seven({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#28305a', '#222a4c'], y: 176 });
      lens(v, 1, () => { flat(182, '#2f2f50'); for (let r = 0; r < 9; r++) { const k = 0.7 + r * 0.17, y = 188 + r * r * 1.5 + r * 5, d = 15 * k; for (let x = 200 - Math.ceil(420 / d) * d, n = 0; x < 620; x += d * 1.35, n++) { const i = (r * 37 + n * 13) % 400, dist = Math.hypot((x - 200) / 420, (y - 240) / 110), a = ramp(p.on, dist * 0.7, dist * 0.7 + 0.22); if (a < 0.03) continue; fade(a, () => { const q = x + (RN[i] - 0.5) * 7 * k; box(q - 3 * k, y - 15 * k, 6 * k, 15 * k, ['#c9a878', '#8fa07a', '#a86a7a', '#7f9fb8', '#b98a5a'][i % 5], 2 * k); oval(q, y - 18 * k, 2.9 * k, 3.2 * k, '#8f5a3a'); oval(q + 4 * k, y - 11 * k, 1.5 * k, 1.9 * k, '#ffe3a0'); }); } } for (let n = 0; n < 9; n++) glow(-60 + n * 66, 226 + (n % 2) * 26, 92, 0.24 * p.on, '255,206,130'); });
    },
    down({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 44, 15], hills: ['#b0a596', '#9c8f7c'], y: 210 });
      lens(v, 0.8, () => crag(40, 244, 1.05, '#a5867a', '#876a66', '#75595a')); lens(v, 1, () => { flat(234, '#c9a878'); poly([[-900, 290], [60, 246], [900, 236], [900, 256], [80, 268], [-900, 340]], '#e6cda0'); bush(340, 240, 0.8); rock(300, 262, 0.6); const w = moving(p.x, B.p.x); elijah(p.x, 258, { k: 0.86, face: 1, step: w ? now * 4.6 : null, nod: -0.02, h1: [18, -56] }); limb([[p.x + 16, 260], [p.x + 16, 172]], WOOD, 2.8); });
    },
    /** 煮肉请大家吃 */
    meal({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 18], hills: ['#8f6a68', '#75565c'], y: 204 });
      lens(v, 1, () => { flat(224, '#8f6a48'); house(-50, 232, 1.7, 0.6, '#c9a274', '#a37f56'); house(440, 232, 1.6, 0.6, '#c9a274', '#a37f56'); for (const [w, x, f] of [['elder', 40, 1], ['woman', 76, 1], ['man', 330, -1], ['woman2', 368, -1]]) person(w, x, 240, { face: f, sit: 1, seat: 14, breath: br(now, x), h1: [23, -46 - 9 * Math.abs(Math.sin(now * 1.2 + x))] }); for (const [a, b, c, d] of [[168, 252, 230, 244], [172, 243, 232, 254], [184, 250, 222, 238]]) limb([[a, b], [c, d]], WOOD2, 6); put(200, 247, 1, () => { g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-26, 12, -14, 2); g.moveTo(34, 0); g.quadraticCurveTo(26, 12, 14, 2); g.strokeStyle = WOOD; g.lineWidth = 5; g.stroke(); limb([[-38, 0], [38, 0]], WOOD, 5.6); }); blaze(200, 246, 52, 34, now); limb([[164, 250], [200, 150]], WOOD2, 3.4); limb([[236, 250], [200, 150]], WOOD2, 3.4); limb([[200, 150], [200, 186]], '#3f3434', 2); g.beginPath(); g.moveTo(174, 186); g.quadraticCurveTo(170, 218, 200, 220); g.quadraticCurveTo(230, 218, 226, 186); g.closePath(); g.fillStyle = '#4a3a3c'; g.fill(); oval(200, 186, 26, 5, '#a8603c'); for (let n = 0; n < 4; n++) { const u = ov(now * 0.24 + n / 4); oval(188 + n * 8, 178 - u * 56, 5 + u * 9, 6 + u * 8, `rgba(255,240,220,${0.24 * Math.sin(Math.PI * u)})`); } cape(260, 250, -1, 1, 0); person('elisha', 260, 250, { face: -1, breath: br(now), lean: 0.1, h1: [34, -66 + Math.sin(now * 1.6) * 3] }); limb([[226, 184], [222, 170]], WOOD, 3); for (const [w, x, f] of [['child', 130, 1], ['man2', 104, 1]]) person(w, x, 258, { k: w === 'child' ? 0.6 : 1, face: f, breath: br(now, x), h1: [26, -56] }); });
    },
    /** 灰里的木轭，空了的犁，没有牛的田 */
    ash({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 116, 15], hills: ['#a5929c', '#8c7f86'], y: 200 });
      lens(v, 1, () => { flat(212, '#7f5b40'); for (let n = 0; n < 8; n++) limb([[-1500, 222 + n * n * 1.3 + n * 5], [1900, 216 + n * n * 1.2 + n * 4]], n % 2 ? '#6b4a30' : '#92694a', 3); tree(320, 214, 0.8); plow(258, 232, 0.9); oval(168, 256, 66, 11, '#4a3f40'); oval(168, 254, 52, 7.6, '#8f8686'); for (const [a, b, c, d] of [[130, 256, 176, 246], [160, 250, 206, 258], [150, 260, 190, 252]]) limb([[a, b], [c, d]], '#2a2022', 6); for (let n = 0; n < 9; n++) oval(130 + RN[n] * 78, 250 + RN[n + 20] * 9, 2.4, 1.6, `rgba(255,130,60,${0.4 + 0.4 * Math.sin(now * 2 + n)})`); for (let n = 0; n < 4; n++) { const u = ov(now * 0.1 + n / 4); oval(168 + Math.sin(u * 6) * 14, 246 - u * 110, 6 + u * 14, 8 + u * 10, `rgba(226,214,214,${0.24 * Math.sin(Math.PI * u)})`); } });
    },
    /** 路上有两个人了 */
    two({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [320, 130, 21], hills: ['#a5706a', '#8a5a5c'], y: 204 });
      lens(v, 1, () => { flat(222, '#b08a5c'); poly([[-900, 270], [900, 238], [1900, 236], [1900, 262], [-900, 312]], '#e0c290'); bush(60, 236, 0.9); bush(352, 236, 0.7); rock(400, 262, 0.7); const w = moving(p.x, B.p.x), ex = 236 + ramp(s, 5.6, 9) * 26; cape(p.x + ramp(s, 5.6, 9) * 26, 258, 1, 1, w ? 10 : 2); person('elisha', p.x + ramp(s, 5.6, 9) * 26, 258, { face: 1, step: w ? now * 7 : s > 5.6 ? now * 4.4 : null, lean: w ? 0.14 : 0, breath: br(now), h1: w ? [18, -56] : null }); if (!w) collar(p.x + ramp(s, 5.6, 9) * 26, 258); const back = s > 1.4 && s < 5.6; elijah(ex, 258, { cloak: 0, face: back ? -1 : 1, step: back ? null : now * 4.4, breath: br(now, 1), h1: [18, -56] }); limb([[ex + (back ? -19 : 19), 260], [ex + (back ? -19 : 19), 156]], WOOD, 3.2); });
    },
    /** 下一章：亚兰的军队围城 */
    siege({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#4a5260', '#434a56'], y: 206 });
      lens(v, 0.8, () => { poly([[60, 260], [120, 200], [168, 172], [250, 172], [296, 200], [360, 260]], '#6f6658'); box(150, 142, 118, 34, '#a8957a'); for (let n = 0; n < 9; n++) box(150 + n * 13.4, 135, 8, 8, '#a8957a'); for (const [x, h] of [[144, 48], [198, 56], [262, 48]]) { box(x, 176 - h, 18, h, '#b8a588'); box(x + 5, 176 - h + 10, 6, 9, '#ffcf82'); } });
      lens(v, 1, () => { flat(232, '#5a5448'); for (let r = 0; r < 4; r++) for (let n = 0; n < 26; n++) soldier(-120 + n * 25 + (r % 2) * 12, 236 + r * 13, 1.2 + r * 0.22, n % 4 ? '#2f6f7f' : '#8a6a3a', '#a0653f'); for (let n = 0; n < 6; n++) S.banner(-20 + n * 88, 262, 74, n % 2 ? '#e0a040' : '#2f6f7f', now, 1); });
    },
  };
};
/** 白天和夜里之间的天色 */
const SKYMIX = (d) => { const A = [[11, 15, 44], [26, 35, 80], [58, 63, 112]], Z = [[90, 154, 200], [181, 211, 208], [243, 227, 184]]; return A.map((a, i) => `rgb(${a.map((q, k) => Math.round(lerp(q, Z[i][k], d))).join(',')})`); };
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
