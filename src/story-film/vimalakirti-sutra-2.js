// 《维摩诘所说经》第 2 章（佛国品），「讲成故事」：舍利弗坐在一块有石头、有刺、有泥的地上听佛讲「干净的世界」，越听越想不通；佛用脚趾按了一下地，地变了，又变回来。
// 佛和菩萨只画光。人物、芒果园、城、宅子都在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { AMRA, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const G = { cx: 200, cy: 146, z: 1, sit: 1, pull: 0, nod: 0.05, lean: 0.05, look: 1, touch: 0, jewel: 0, hand: 0, brahma: 0, rat: 0, rx: 214, kneel: 0, sing: 0, bright: 1, dusk: 0, stone: 0 };
const START = {
  open: { ...G, sit: 0, cx: 150, cy: 172, z: 1.5 },
  grove: G,
  march: { cx: 200, cy: 150, z: 1.1, x: -40 },
  offer: { cx: 280, cy: 140, z: 1, up: 0, merge: 0, turn: 1 },
  canopy: { cx: 200, cy: 120, z: 1.1, voice: 0 },
  song: { ...G, rat: 1, kneel: 1, cx: 240, cy: 160, z: 1.5 },
  seed: { cx: 200, cy: 170, z: 1.3, grow: 0 },
  jar: { cx: 264, cy: 170, z: 1.7 },
  alike: { cx: 200, cy: 150, z: 1.1, warm: 0.2 },
  tongues: { cx: 90, cy: 160, z: 1.4 },
  lotus: { cx: 200, cy: 170, z: 1.2 },
  ask: { ...G, rat: 1, kneel: 1, cx: 236, cy: 160, z: 1.6 },
  build: { cx: 200, cy: 140, z: 1.1, n: 0, gone: 0 },
  hear: { ...G, rat: 1, rx: 222, cx: 230, cy: 150, z: 1.2 },
  oil: { cx: 200, cy: 170, z: 1.3, pour: 0, off: 0 },
  shawl: { cx: 200, cy: 165, z: 1.3, give: 0, on: 0 },
  four: { cx: 40, cy: 172, z: 1.8 },
  pot: { cx: 200, cy: 172, z: 1.4, point: 1, help: 0 },
  peace: { cx: 200, cy: 170, z: 1.2, mid: 0, drink: 0 },
  links: { cx: 200, cy: 60, z: 1.2 },
  mind: { cx: 200, cy: 160, z: 1.2, pure: 0 },
  doubt: { ...G, cx: 160, cy: 170, z: 1.5 },
  blind: { cx: 200, cy: 130, z: 1.1 },
  talk: { ...G, brahma: 0, cx: 200, cy: 140, z: 1.2 },
  toe: { ...G, brahma: 1, cx: 262, cy: 170, z: 1.6 },
  jewels: { ...G, brahma: 1, jewel: 1, cx: 200, cy: 150, z: 1.1 },
  bowl: { cx: 200, cy: 160, z: 1.2 },
  back: { ...G, brahma: 1, jewel: 1, rat: 1, rx: 232, cx: 230, cy: 150, z: 1.3 },
  after: { ...G, cx: 160, cy: 170, z: 1.4 },
  late: { ...G, dusk: 1, cx: 170, cy: 170, z: 1.4 },
  city: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['先拨开了脚边的一丛刺', 'open', 6, { pull: 1, cx: 150, cy: 186, z: 2.1 }],
  ['毗舍离城外的一片芒果林', 'grove', 8, { cx: 200, cy: 146, z: 1 }],
  ['大家都说他智慧第一', 'grove', 6, { cx: 146, cy: 184, z: 2.3 }],
  ['那天来的人多得坐不下', 'grove', 7, { cx: 20, cy: 168, z: 1.35 }],
  ['像大海中央耸起的一座山', 'grove', 8, { bright: 1.4, cx: 292, cy: 130, z: 1.5 }],
  ['脚底下硌着一块石头', 'grove', 5, { bright: 1, cx: 172, cy: 222, z: 3 }],
  ['五百个年轻人走了出来', 'march', 7, { x: 60, cx: 210, cy: 168, z: 1.25 }],
  ['带头的还是那个戴金冠的年轻人', 'march', 6, { x: 110, cx: 262, cy: 164, z: 2 }],
  ['绕着佛走了七圈', 'offer', 8, { up: 1, cx: 260, cy: 134, z: 0.98 }],
  ['合成了一把', 'offer', 8, { merge: 1, turn: 0, cx: 250, cy: 104, z: 1 }],
  ['那把伞大得没有边', 'canopy', 9, { cx: 150, cy: 92, z: 1.45 }],
  ['那些声音全从这把伞里传出来', 'canopy', 7, { voice: 1, cx: 236, cy: 104, z: 1.3 }],
  ['也舍不得眨眼', 'canopy', 5, { cx: 200, cy: 134, z: 1.02 }],
  ['右膝跪在地上', 'song', 7, { sing: 1, cx: 254, cy: 164, z: 1.9 }],
  ['一颗种子，要有土', 'seed', 8, { grow: 1, cx: 200, cy: 172, z: 1.6 }],
  ['无论善业还是恶业', 'jar', 6, { cx: 264, cy: 184, z: 2.2 }],
  ['他唱佛待人的样子', 'alike', 7, { warm: 1, cx: 200, cy: 156, z: 1.35 }],
  ['都觉得那是自己家乡的话', 'tongues', 9, { cx: 300, cy: 160, z: 1.5 }],
  ['生在水中的莲花', 'lotus', 6, { cx: 204, cy: 160, z: 1.9 }],
  ['诗唱完了', 'ask', 6, { cx: 214, cy: 176, z: 2.3 }],
  ['菩萨的佛土清净是什么', 'ask', 6, { cx: 250, cy: 146, z: 1.3 }],
  ['好好记在心里', 'ask', 5, { bright: 1.3, cx: 290, cy: 146, z: 1.9 }],
  ['众生的国土就是菩萨的佛土', 'ask', 8, { bright: 1, cx: 60, cy: 176, z: 1.5 }],
  ['好比有人想在虚空里营造什么', 'build', 8, { n: 2, cx: 190, cy: 142, z: 1.3 }],
  ['砌墙，盖顶，挂上灯', 'build', 7, { n: 5, cx: 206, cy: 128, z: 0.98 }],
  ['天空还是那片天空', 'build', 6, { gone: 1, cx: 200, cy: 118, z: 1 }],
  ['佛一样一样地数下去', 'hear', 5, { nod: 0.05, cx: 258, cy: 152, z: 1.6 }],
  ['宝积想到市场上卖油的老人', 'oil', 8, { pour: 1, cx: 206, cy: 176, z: 1.75 }],
  ['一个人把披肩给了发抖的人', 'shawl', 8, { give: 1, cx: 206, cy: 168, z: 1.6 }],
  ['忍耐、用功、静心、智慧', 'four', 9, { cx: 372, cy: 172, z: 1.55 }],
  ['不去指责别人的过犯', 'pot', 8, { point: 0, help: 1, cx: 200, cy: 184, z: 1.75 }],
  ['两个吵了架的人', 'peace', 9, { mid: 1, drink: 1, cx: 200, cy: 176, z: 1.6 }],
  ['佛的话像一条链子', 'links', 8, { cx: 200, cy: 96, z: 1.25 }],
  ['最后一环，是自己的心', 'links', 7, { cx: 200, cy: 206, z: 2 }],
  ['菩萨的心清净到什么程度', 'mind', 8, { pure: 1, cx: 200, cy: 150, z: 1.1 }],
  ['舍利弗的眉头皱了起来', 'doubt', 5, { nod: 0.2, cx: 146, cy: 182, z: 2.4 }],
  ['他低头看了看自己坐的地方', 'doubt', 6, { nod: 0.5, cx: 172, cy: 224, z: 2.5 }],
  ['一个念头冒了出来', 'doubt', 8, { nod: 0.24, hand: 0.6, cx: 160, cy: 176, z: 1.9 }],
  ['佛却转向了他', 'doubt', 5, { nod: -0.05, hand: 0, bright: 1.35, cx: 226, cy: 160, z: 1.35 }],
  ['天生的盲人看不见日月', 'blind', 8, { cx: 200, cy: 160, z: 1.5 }],
  ['那是天生盲人的过失', 'doubt', 5, { nod: 0.05, hand: 0.4, bright: 1, cx: 150, cy: 180, z: 2.2 }],
  ['只是你们看不见它', 'doubt', 6, { hand: 0, cx: 280, cy: 148, z: 1.7 }],
  ['头发高高地盘着', 'talk', 7, { brahma: 1, cx: 214, cy: 152, z: 1.5 }],
  ['舍利弗又看了一遍', 'talk', 8, { look: 0, nod: 0.35, hand: 1, cx: 110, cy: 206, z: 1.8 }],
  ['大德舍利弗的心高低不平', 'talk', 5, { look: 1, nod: -0.1, hand: 0, cx: 198, cy: 160, z: 2 }],
  ['舍利弗没有话说了', 'talk', 5, { cx: 230, cy: 156, z: 1.4 }],
  ['他用脚趾，在地上按了一下', 'toe', 6, { touch: 1, cx: 264, cy: 206, z: 2.6 }],
  ['亮光往四面跑开', 'toe', 7, { jewel: 1, cx: 214, cy: 170, z: 1.3 }],
  ['一直铺到天边', 'toe', 7, { cx: 190, cy: 138, z: 0.94 }],
  ['舍利弗发现身子底下是一朵莲花', 'jewels', 7, { nod: 0.42, cx: 140, cy: 198, z: 2.4 }],
  ['你看见这些佛土功德的庄严了吗', 'jewels', 6, { nod: 0, cx: 286, cy: 146, z: 1.6 }],
  ['这些从未见过、从未听过', 'jewels', 7, { look: 0, nod: -0.12, hand: 0.5, cx: 96, cy: 164, z: 1.5 }],
  ['我的佛土一直就是这样的', 'jewels', 6, { look: 1, bright: 1.4, cx: 220, cy: 150, z: 1.15 }],
  ['手停在了半空', 'jewels', 5, { hand: 1, bright: 1, cx: 166, cy: 196, z: 2.8 }],
  ['好比天神们围着同一个宝碗吃饭', 'bowl', 9, { cx: 200, cy: 172, z: 1.7 }],
  ['他们心里认了', 'back', 7, { cx: 236, cy: 160, z: 1.6 }],
  ['佛把神通收了回去', 'back', 8, { jewel: 0, cx: 206, cy: 160, z: 1.15 }],
  ['许多人看着它消失', 'after', 6, { cx: 40, cy: 180, z: 1.7 }],
  ['石头在，刺在，泥也在', 'after', 6, { nod: 0.4, cx: 150, cy: 200, z: 1.8 }],
  ['他把它捡起来', 'late', 7, { stone: 1, nod: 0.45, cx: 150, cy: 194, z: 2.6 }],
  ['傍晚，年轻人回城去了', 'city', 9, { cx: 236, cy: 150, z: 1.4 }],
]);

/** 本章的配角：天生看不见的人，眼上蒙着布 */
const EXTRA = { blindman: { skin: '#9a633f', hair: '#4a3a36', top: '#8fa07a', cloth: '#d9cda8', shade: '#b8ab84', sash: '#6b5644', edge: '#cbbf8a', gown: 1, wrap: '#efe6d0', band: '#efe6d0', beard: '#4a3a36' } };
const sets = (K) => {
  const { g } = K, S = vimalaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, lens, person, cam, u1, curve, shape, flat, sky, buddha, bodhi, mininun, sangha, seated, mango, lionseat, lotus, rock } = S;
  // ── 地上的东西 ──
  const thorn = (x, y, k, bend = 0) => put(x, y, k, () => { for (const [a, h] of [[-0.75, 26], [-0.35, 34], [0.05, 30], [0.42, 35], [0.8, 25]]) { const t = a + bend * 0.55, ex = Math.sin(t) * h, ey = -Math.cos(t) * h; curve('#6f5a3a', 2.2, () => { g.moveTo(0, 0); g.quadraticCurveTo(ex * 0.3, ey * 0.7, ex, ey); }); for (let n = 1; n < 5; n++) { const u = n / 5, px = ex * u * u * 0.6 + ex * u * 0.4, py = ey * u; limb([[px - 4, py - 3], [px, py], [px + 4, py - 4]], '#8a7048', 1.4); } } });
  const mud = (x, y, w, h) => { oval(x, y, w + 4, h + 2, '#7f9a5c'); oval(x, y, w, h, '#6b5238'); oval(x - w * 0.2, y - h * 0.15, w * 0.55, h * 0.45, '#8a6c4a'); };
  const rough = (p) => { mud(56, 252, 40, 7); mud(236, 262, 50, 8); mud(420, 250, 36, 6); for (const [x, y, k] of [[96, 246, 0.5], [214, 246, 0.42], [-40, 250, 0.8], [370, 262, 0.7], [270, 274, 0.8], [-150, 256, 0.9], [520, 258, 0.9]]) rock(x, y, k); if (p.stone < 0.3) rock(178, 243, 0.4, '#8f8478', '#6f655c'); for (const [x, y, k] of [[22, 246, 0.8], [250, 246, 0.6], [340, 254, 0.8], [120, 270, 0.9], [-110, 250, 1], [470, 252, 1]]) thorn(x, y, k); thorn(188 + p.pull * 6, 238, 0.95, p.pull); };
  const gemmy = (now) => { for (const [x, y, k, c] of [[56, 252, 1, 0], [22, 246, 0.8, 1], [96, 246, 0.6, 2], [214, 248, 0.6, 3], [250, 250, 0.8, 1], [340, 256, 1, 2], [178, 252, 0.5, 0], [-110, 254, 1.1, 3], [470, 254, 1.1, 0]]) put(x, y, k, () => { const q = ['#7fd6e0', '#f2a0b4', '#fff0b8', '#c3a0ec'][c]; glow(0, -10, 26, 0.5 + 0.2 * Math.sin(now * 2 + x), '255,250,230'); poly([[-13, 0], [-17, -12], [-8, -22], [8, -22], [17, -12], [13, 0]], q); poly([[-8, -22], [0, -12], [8, -22]], 'rgba(255,255,255,.65)'); poly([[-17, -12], [0, -12], [-13, 0]], 'rgba(255,255,255,.3)'); }); };
  const bigLotus = (x, y, k) => put(x, y, k, () => { for (const [a, c] of [[-1.25, '#e98a9e'], [1.25, '#e98a9e'], [-0.85, '#f3a9b8'], [0.85, '#f3a9b8'], [-0.42, '#f9cbd3'], [0.42, '#f9cbd3'], [0, '#fff0f0']]) put(0, 0, 1, () => shape(c, () => { g.moveTo(0, 3); g.quadraticCurveTo(-13, -14, 0, -36); g.quadraticCurveTo(13, -14, 0, 3); }), a); });
  const layer = (p, now, v, J) => { S.amra(v, now, { jewel: J, bright: p.bright, time: p.dusk > 0.5 ? 'dusk' : 'day' }); lens(v, 1, () => { if (J < 0.5) rough(p); else gemmy(now); }); };
  /** 芒果园：jewel 从佛的脚边一圈推开去 */
  const garden = ({ s, now, p }) => {
    const v = cam(p, now), J = p.jewel; if (J < 0.01) layer(p, now, v, 0); else if (J > 0.99) layer(p, now, v, 1); else { layer(p, now, v, 0); g.save(); const k = 1 + (v.z - 1), px = 200 + (264 - v.cx) * k, py = 138 + (240 - v.cy) * k, R = 20 + J * J * 1300; g.beginPath(); g.ellipse(px, py, R, R * 0.72, 0, 0, TAU); g.clip(); layer(p, now, v, 1); g.restore(); g.beginPath(); g.ellipse(px, py, R, R * 0.72, 0, 0, TAU); g.strokeStyle = `rgba(255,252,226,${0.9 * (1 - J)})`; g.lineWidth = 7; g.stroke(); }
    lens(v, 1, () => {
      if (p.touch > 0.02 && J < 0.4) { const y = lerp(196, 239, p.touch); glow(264, y, 40, 0.9 * (1 - J), '255,240,190'); oval(264, y, 7, 4.4, `rgba(255,253,236,${1 - J})`); }
      if (p.brahma > 0.02) { const by = lerp(40, 214, p.brahma); fade(cl(p.brahma * 1.6), () => { glow(232, by - 40, 80, 0.6, '255,240,206'); for (const [u, w] of [[-20, 20], [16, 22], [0, 28]]) oval(232 + u, by + 5, w, 7, 'rgba(255,252,244,.94)'); person('brahma', 232, by, { k: 0.84, face: -1, breath: Math.sin(now) * 0.5, h1: [22, -46 - 5 * Math.sin(now * 1.4)] }); }); }
      if (p.rat) { const kn = p.kneel, sg = p.sing * Math.sin(now * 2.2) * 0.03; person('ratnakara', p.rx, 238, { sit: kn, seat: 17, lean: 0.06 + sg, nod: -0.06 + sg, breath: Math.sin(now * 1.3) * 0.7, h1: [21, lerp(-66, -50, kn)], h2: [20, lerp(-64, -48, kn)] }); if (!kn) for (const [x, w] of [[186, 'licchavi'], [262, 'licchavi2']]) person(w, x, 232, { k: 0.92, h1: [20, -64], h2: [19, -62], breath: Math.sin(now + x) * 0.5 }); }
      const f = p.look > 0.5 ? 1 : -1, si = p.sit, x = 140;
      if (J > 0.5) bigLotus(x, 246, 1.15); else if (si > 0.4) { oval(x, 239, 32, 5, '#b7a75a'); oval(x, 238, 26, 3.4, '#cdbd70'); }
      const h = p.hand, hs = p.stone; person('shariputra', x, J > 0.5 ? 231 : 236, { face: f, sit: si, seat: lerp(14, 9, si), legs: si > 0.5 ? 'cross' : 'front', lean: lerp(0.85 * p.pull, 0.05, si) + p.lean * 0.4, nod: p.nod + 0.2 * p.pull * (1 - si), breath: Math.sin(now * 1.2) * 0.6, h1: si < 0.5 ? [lerp(8, 44, p.pull), lerp(-40, -16, p.pull)] : hs > 0.05 ? [lerp(34, 24, hs), lerp(-4, -28, hs)] : h > 0.02 ? [lerp(16, 38, h), lerp(-18, -22, h) - Math.sin(now * 1.5)] : [16, -16], h2: hs > 0.05 ? [21, -24] : undefined });
      if (hs > 0.05) rock(x + lerp(34, 25, hs) * f, lerp(236, 209, hs), 0.36, '#a59a8c', '#81776b');
      if (J > 0.5) put(x, 247, 1.15, () => { for (const [a, c] of [[-0.95, '#f3a9b8'], [0.95, '#f3a9b8'], [0, '#fbd6dc']]) put(0, 0, 1, () => shape(c, () => { g.moveTo(0, 3); g.quadraticCurveTo(-11, -6, 0, -17); g.quadraticCurveTo(11, -6, 0, 3); }), a); });
    });
  };
  // ── 伞 ──
  const CC = [['#c2413c', '#f0c25c'], ['#3a979c', '#fdf3de'], ['#8a62a8', '#f7d98c'], ['#e0a040', '#c2413c'], ['#4a76b0', '#f0c25c'], ['#5f9a68', '#fdf3de']];
  const shade = (x, y, k, i, now, pole = 60) => { const [c, d] = CC[((i % 6) + 6) % 6]; limb([[x, y + pole], [x, y]], '#d8a045', 2.4); put(x, y, k, () => { shape(c, () => { g.moveTo(-34, 5); g.quadraticCurveTo(-26, -19, 0, -21); g.quadraticCurveTo(26, -19, 34, 5); }); curve(d, 1.8, () => { g.moveTo(-12, 5); g.quadraticCurveTo(-9, -14, 0, -21); g.moveTo(12, 5); g.quadraticCurveTo(9, -14, 0, -21); }); limb([[-34, 5], [34, 5]], d, 3); for (let n = -3; n <= 3; n++) { const w = Math.sin(now * 2 + n + x) * 0.8; limb([[n * 10.5, 6], [n * 10.5 + w, 11]], '#f7e2a8', 1); oval(n * 10.5 + w, 13, 2.4, 2.8, ['#7fd6e0', '#fff4d8', '#f2a0b4'][(n + 3) % 3]); } oval(0, -24, 3, 4, '#ffe9a6'); }); };
  const youths = ['ratnakara', 'licchavi', 'licchavi2', 'licchavi4', 'licchavi3', 'guangyan'];
  /** 很远很小的一座城：几间屋子挤在一起 */
  const hamlet = (x, y, k, o = 0, night = 0) => { for (let n = 0; n < 5; n++) { const w = 11 * k, h = (11 + RN[n + o] * 13) * k, X = x + (n - 2.5) * 12 * k; box(X, y - h, w, h, (night ? ['#8f87b8', '#7a74a6'] : ['#fbf0d6', '#f0cfa0'])[n % 2]); poly([[X - 1.5 * k, y - h], [X + w / 2, y - h - 7 * k], [X + w + 1.5 * k, y - h]], night ? '#5a3f6e' : '#c4633f'); box(X + w * 0.36, y - h * 0.62, w * 0.28, h * 0.3, night ? '#ffd68a' : '#7a4a42'); } };
  /** 站在云上的小房子 */
  const cloud = (x, y, k, a = 0.95) => put(x, y, k, () => { const c = `rgba(255,252,244,${a})`; oval(0, 0, 46, 10, c); oval(-16, -7, 20, 11, c); oval(12, -9, 24, 14, c); oval(30, -2, 17, 8, c); });
  const plain = (v, now, time = 'day', far) => { sky(time, v, now, { sun: [330, 30, 16], hills: ['#a8c4b8', '#8fb79a'], y: 196 }); lens(v, 0.6, () => { flat(204, '#a5c48a'); for (let n = -7; n < 14; n++) mango(n * 78 + RN[n + 9] * 30, 212, 0.4 + RN[n + 40] * 0.12, now, { c: '#86bb86', d: '#74aa79', e: '#9ac994', fruit: 0 }); far?.(); }); lens(v, 1, () => { flat(224, '#8cb873'); for (let n = 0; n < 26; n++) { const x = -420 + RN[n + 14] * 1240, y = 234 + RN[n + 94] * 50; limb([[x, y], [x + 3, y - 7]], '#6f9a58', 2); } }); };
  const own = {
    march({ now, p }) {
      const v = cam(p, now); S.vaishali(v, now, { folk: 0 });
      lens(v, 1, () => { for (let n = 0; n < 22; n++) { const x = p.x - 250 + n * 17 + RN[n] * 8, y = 236 + (n % 3) * 4; S.mini(x, y, 0.7, n * 3 + 1); shade(x + 4, y - 40, 0.42, n, now, 24); } youths.slice(0, 5).forEach((w, i) => { const x = p.x + 152 - i * 46; person(w, x, 252, { step: now * 5.4 + i * 1.3, h1: [15, -62], h2: [12, -54] }); shade(x + 16, 252 - 132 + Math.abs(Math.cos(now * 5.4 + i)) * 2, 0.92, i, now, 78); }); });
    },
    offer({ now, p }) {
      const v = cam(p, now), m = p.merge, T = [310, 250]; S.amra(v, now, { seat: 0, bodhis: 0 });
      lens(v, 1, () => {
        const P = youths.concat(youths).slice(0, 10).map((w, i) => { const a = (i / 10) * TAU + (m > 0 ? 0.35 : now * 0.42), sn = Math.sin(a); return { w, i, x: T[0] + Math.cos(a) * 172, y: 232 + sn * 22, k: 0.8 + sn * 0.12, f: -Math.sign(sn) || 1, sn }; }).sort((a, b) => a.sn - b.sn);
        const one = (q) => { person(q.w, q.x, q.y, { k: q.k, face: m > 0.02 ? (q.x < T[0] ? 1 : -1) : q.f, step: m > 0.02 ? null : now * 5 + q.i, nod: -0.25 * m, h1: m > 0.4 ? [20, -64] : [13, lerp(-62, -78, p.up)], h2: m > 0.4 ? [19, -62] : [9, -54] }); };
        const par = (q) => { const x0 = q.x + q.f * 11, y0 = q.y - 138 * q.k; shade(lerp(x0, T[0] - 50, m), lerp(y0, 36, m), lerp(0.7, 1.3, m), q.i, now, lerp(76 * q.k, 0, cl(m * 3))); };
        mango(T[0], 228, 1.75, now); P.filter((q) => q.sn < 0).forEach((q) => { one(q); if (m < 0.03) par(q); }); lionseat(T[0], 230, 1); buddha(T[0], 146, now); P.filter((q) => q.sn >= 0).forEach((q) => { one(q); if (m < 0.03) par(q); });
        if (m >= 0.03) { const big = ramp(m, 0.72, 1); if (big < 1) fade(1 - big, () => P.forEach(par)); if (big > 0.01) fade(big, () => { glow(T[0] - 50, 40, 200, 0.7, '255,240,200'); shade(T[0] - 50, 58, lerp(1.5, 5.2, big), 0, now, 0); }); }
      });
    },
    canopy({ now, p }) {
      const v = cam(p, now); sky('pale', v, now, { hills: ['#a8c4b8', '#8fb79a'], y: 220 });
      lens(v, 1, () => {
        const rim = (f) => { g.beginPath(); g.moveTo(-190, 170); g.bezierCurveTo(-150, -30, 60, -96, 200, -98); g.bezierCurveTo(340, -96, 550, -30, 590, 170); f && g.quadraticCurveTo(200, 128, -190, 170); };
        g.save(); rim(1); g.closePath(); g.clip(); const q = g.createLinearGradient(-190, 0, 590, 0); q.addColorStop(0, '#f6c98a'); q.addColorStop(0.4, '#8fc7d6'); q.addColorStop(0.72, '#3f5aa0'); q.addColorStop(1, '#1d2558'); g.fillStyle = q; g.fillRect(-200, -110, 800, 300);
        glow(20, 24, 90, 0.8, '255,236,180'); oval(20, 24, 13, 13, '#fff3c8'); oval(412, 14, 11, 11, '#f7f2df'); oval(417, 11, 9.4, 9.4, '#3a5298'); for (let n = 0; n < 34; n++) oval(330 + RN[n] * 230, -60 + RN[n + 40] * 150, 1, 1, 'rgba(250,248,255,.9)');
        for (let n = 0; n < 9; n++) { const x = 60 + n * 34, h = 46 + RN[n + 4] * 40; poly([[x - 42, 118], [x, 112 - h], [x + 42, 118]], n % 2 ? '#8ea6c4' : '#7b95b8'); poly([[x - 15, 112 - h * 0.62], [x, 112 - h], [x + 15, 112 - h * 0.62], [x + 4, 112 - h * 0.7], [x - 4, 112 - h * 0.58]], '#fbfaf2'); }
        shape('#86b574', () => { g.moveTo(-200, 108); g.quadraticCurveTo(60, 88, 260, 114); g.quadraticCurveTo(420, 96, 600, 116); g.lineTo(600, 200); g.lineTo(-200, 200); }); shape('#3f93ac', () => { g.moveTo(-200, 134); g.quadraticCurveTo(-20, 116, 70, 134); g.quadraticCurveTo(150, 146, 120, 190); g.lineTo(-200, 190); }); curve('#5fb2c4', 6, () => { g.moveTo(206, 102); g.quadraticCurveTo(186, 118, 160, 124); g.quadraticCurveTo(120, 132, 92, 140); }); for (let n = 0; n < 5; n++) { const x = -120 + u1(n / 5 + now * 0.01) * 190; limb([[x, 136 + n * 3], [x + 14, 136 + n * 3]], '#cfeaea', 1.6); }
        for (const [x, y, k, i] of [[224, 128, 0.3, 0], [262, 134, 0.34, 1], [322, 126, 0.3, 2], [372, 132, 0.36, 3], [442, 126, 0.3, 1]]) hamlet(x, y, k * 2.7, i * 5, x > 340);
        if (p.voice > 0.02) for (let n = 0; n < 7; n++) { const x = 30 + n * 60, y = 52 - Math.sin((n / 6) * Math.PI) * 74 + 20; buddha(x, y, now + n, { r: 6, a: p.voice }); }
        g.restore(); rim(0); curve('#e0b050', 7, () => { g.moveTo(-190, 170); g.bezierCurveTo(-150, -30, 60, -96, 200, -98); g.bezierCurveTo(340, -96, 550, -30, 590, 170); }); curve('#c2413c', 10, () => { g.moveTo(-190, 170); g.quadraticCurveTo(200, 128, 590, 170); }); curve('#f0c25c', 3, () => { g.moveTo(-190, 175); g.quadraticCurveTo(200, 133, 590, 175); }); for (let n = 0; n <= 34; n++) { const u = n / 34, x = lerp(-190, 590, u), y = 170 - 2 * u * (1 - u) * 42 + 10, w = Math.sin(now * 1.6 + n) * 1.2; limb([[x, y - 4], [x + w, y + 7]], '#f7e2a8', 1.2); oval(x + w, y + 10, 3, 3.6, ['#7fd6e0', '#fff4d8', '#f2a0b4'][n % 3]); }
        if (p.voice > 0.02) for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 0.12); oval(20 + RN[n + 30] * 380 + Math.sin(now + n) * 7, 150 + u * 74, 1.8, 1.8, `rgba(255,244,196,${p.voice * Math.sin(Math.PI * u)})`); }
        flat(238, '#8cb873'); for (const [w, x, f] of [['shariputra', 150, 1], ['ratnakara', 214, 1], ['licchavi2', 262, -1], ['licchavi3', 90, 1], ['licchavi4', 318, -1]]) person(w, x, 254, { k: 0.86, face: f, nod: -0.55, lean: -0.05, breath: Math.sin(now + x) * 0.5, h1: x === 214 ? [19, -62] : undefined, h2: x === 214 ? [18, -60] : undefined }); sangha(-200, 60, 252, 7, 0.8, { rows: 1 }); sangha(350, 620, 252, 7, 0.8, { rows: 1, face: -1 });
      });
    },
    /** 种子：雨、太阳，发芽，开花 */
    seed({ s, now, p }) {
      const v = cam(p, now), gr = ramp(s, 1.4, 7); plain(v, now);
      lens(v, 1, () => { box(-1600, 214, 3600, 300, '#8a6646'); box(-1600, 210, 3600, 9, '#7fa866'); for (let n = 0; n < 24; n++) oval(-120 + RN[n] * 640, 226 + RN[n + 30] * 50, 3, 2, '#6f4f36'); const rain = ramp(s, 0.3, 1) * (1 - ramp(s, 3.2, 4)); if (rain > 0.02) { cloudy(160, 60, 1.3, rain); for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 1.1); limb([[110 + RN[n + 9] * 130, 80 + u * 126], [109 + RN[n + 9] * 130, 88 + u * 126]], `rgba(120,170,205,${0.9 * rain})`, 1.6); } } const h = 92 * gr, by = 211;
        for (const d of [-1, 0, 1]) curve('#d9c39a', 1.8, () => { g.moveTo(200, 230); g.quadraticCurveTo(200 + d * 9 * gr, 238, 200 + d * 19 * gr, 232 + 24 * gr); }); oval(200, 229, 6, 4.4, '#5a3d2a'); if (gr > 0.03) { curve('#5f9a52', 4, () => { g.moveTo(200, 228); g.quadraticCurveTo(195, by - h * 0.5, 201, by - h); }); for (const [u, d] of [[0.3, 1], [0.5, -1], [0.7, 1]]) if (gr > u * 0.8) put(199, by - h * u, cl((gr - u * 0.8) * 3), () => shape('#6fae5c', () => { g.moveTo(0, 0); g.quadraticCurveTo(d * 12, -15, d * 28, -9); g.quadraticCurveTo(d * 14, 3, 0, 0); })); const f = ramp(gr, 0.75, 1); if (f > 0.02) { glow(201, by - h, 34 * f, 0.6); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; oval(201 + Math.cos(t) * 9 * f, by - h + Math.sin(t) * 9 * f, 6.4 * f, 6.4 * f, '#f2a7b0'); } oval(201, by - h, 5 * f, 5 * f, '#f7d98c'); } } });
    },
    /** 一滴一滴落进罐子 */
    jar({ s, now, p }) {
      const v = cam(p, now); S.room(v, now, { bed: 0, empty: 1, time: 'dusk' });
      lens(v, 1, () => put(64, 0, 1, () => { const u = u1(now * 0.55), lv = lerp(16, 34, cl(s / 6)); box(150, 214, 100, 7, '#8a5a34', 2); for (const x of [158, 242]) limb([[x, 220], [x, 240]], '#8a5a34', 5); shape('#b8703f', () => { g.moveTo(172, 170); g.bezierCurveTo(156, 186, 166, 214, 184, 214); g.lineTo(216, 214); g.bezierCurveTo(234, 214, 244, 186, 228, 170); }); shape('#5fb0c0', () => { g.moveTo(170, 213 - lv); g.lineTo(230, 213 - lv); g.bezierCurveTo(233, 200, 226, 211, 215, 211); g.lineTo(185, 211); g.bezierCurveTo(174, 211, 167, 200, 170, 213 - lv); }); oval(200, 213 - lv, 30, 4, '#8fd3dc'); oval(200, 213 - lv, 12 * u1(now * 0.55 + 0.35), 2, 'rgba(255,255,255,.35)'); limb([[168, 168], [232, 168]], '#d98f58', 5); limb([[196, 92], [196, 108], [204, 108]], '#8a5a34', 6); if (u < 0.75) { const y = lerp(112, 213 - lv, (u / 0.75) ** 2); oval(204, y, 3.6, 5.6, '#4fa8bc'); glow(204, y, 14, 0.5, '200,240,255'); } }));
    },
    /** 光照着犯了戒的人，也照着守戒的人 */
    alike({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { time: 'dusk', deep: 0.3 });
      lens(v, 1, () => { for (const x of [104, 296]) { poly([[196, 96], [204, 96], [x + 42, 236], [x - 42, 236]], `rgba(255,236,176,${0.38 * p.warm})`); g.save(); g.translate(x, 236); g.scale(1, 0.24); glow(0, 0, 60, 0.9 * p.warm); g.restore(); } buddha(200, 92, now, { bright: 0.8 + 0.6 * p.warm }); person('poorman', 104, 236, { face: 1, sit: 1, seat: 12, lean: 0.55 - 0.3 * p.warm, nod: 0.55 - 0.5 * p.warm, h1: [22, -20], h2: [20, -18] }); person('bhikkhu', 296, 236, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: -0.05, h1: [18, -38], h2: [17, -36] }); });
    },
    /** 同一句话，三个人听成三种家乡话 */
    tongues({ now, p }) {
      const v = cam(p, now); S.amra(v, now, { seat: 0, folk: 0 });
      lens(v, 1, () => { buddha(200, 66, now, { r: 18, bright: 1.2 }); [['farmer', 70, '240,200,110', 0], ['woman', 200, '244,150,170', 1], ['brahma', 330, '180,220,250', 2]].forEach(([w, x, c, n]) => { for (let q = 0; q < 9; q++) { const u = u1(q / 9 + now * 0.16), px = lerp(200, x, u) + Math.sin(u * 7 + n) * 5, py = lerp(84, 146, u * u); if (n === 0) limb([[px - 4, py], [px, py - 4], [px + 4, py]], `rgba(${c},${0.95 * Math.sin(Math.PI * u)})`, 2.4); else if (n === 1) oval(px, py, 3.6, 2.4, `rgba(${c},${Math.sin(Math.PI * u)})`, u * 6); else poly([[px, py - 4], [px + 3, py], [px, py + 4], [px - 3, py]], `rgba(${c},${Math.sin(Math.PI * u)})`); } glow(x, 160, 60, 0.35, c); if (n === 2) for (const u of [-18, 0, 18]) oval(x + u, 236, 24, 7, 'rgba(255,252,244,.94)'); person(w, x, 234, { face: x > 200 ? -1 : 1, nod: -0.28, breath: Math.sin(now + n) * 0.6, h1: n === 1 ? [10, -70] : [14, -58], h2: n === 1 ? undefined : [12, -55] }); }); });
    },
    lotus({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 120, 18], y: 176 });
      lens(v, 1, () => { box(-1600, 178, 3600, 600, '#4f95a4'); limb([[-1600, 178], [1900, 178]], '#d3ecdc', 2); for (let n = 0; n < 20; n++) { const x = -300 + RN[n] * 1000, y = 186 + RN[n + 20] * 80; limb([[x, y], [x + 26, y]], 'rgba(230,248,246,.5)', 1.8); } for (const [x, y, k] of [[96, 214, 1], [300, 200, 0.8], [356, 236, 1.2], [20, 240, 1.2]]) { oval(x, y, 34 * k, 9 * k, '#4f9a62'); oval(x - 4, y - 2, 24 * k, 5 * k, '#6fb274'); } oval(204, 226, 62, 14, '#3f8a58'); oval(200, 223, 50, 9, '#5fa868'); const b = Math.sin(now * 1.1) * 1.2; put(204, 214 + b, 1.9, () => lotus(0, 0, 1.25)); glow(204, 176 + b, 70, 0.4, '255,226,230');
        for (let n = 0; n < 5; n++) { const u = u1(now * 0.22 + n / 5), d = n % 2 ? 1 : -1, x = 204 + d * (6 + u * 50), y = 176 + u * u * 46 + b; if (u < 0.92) { oval(x, y, 3, 3.4, '#e4f8fb'); oval(x - 0.8, y - 1, 1, 1, '#ffffff'); } } });
    },
    build({ now, p }) {
      const v = cam(p, now), H = [[204, 176, 1], [92, 120, 0.8], [318, 126, 0.85], [150, 58, 0.62], [270, 46, 0.6]]; sky('day', v, now, { sun: [44, 30, 15], hills: null }); lens(v, 0.3, () => { for (let n = 0; n < 9; n++) cloud(-260 + n * 116, 262 + (n % 2) * 14, 1.7, 0.7); });
      lens(v, 1, () => { fade(1 - p.gone, () => { H.forEach(([x, y, k], n) => { const a = cl(p.n - n); if (a < 0.02) return; cloud(x, y + 10, 1.25 * k); const w = 62 * k, h = 58 * k * cl(a * 1.6); box(x - w / 2, y - h, w, h, ['#f7e7c8', '#f0c79a', '#e9d9b8'][n % 3]); for (let r = 1; r < h / 11; r++) limb([[x - w / 2, y - r * 11], [x + w / 2, y - r * 11]], 'rgba(170,120,80,.35)', 1); if (a > 0.6) { S.vault(x - w / 2, x + w / 2, y - h, 18 * k, '#c4633f', '#9f4a30'); S.arch(x, y, 9 * k, 30 * k, '#6d4a48'); } if (a > 0.9) { glow(x + w * 0.32, y - h * 0.6, 24, 0.9); oval(x + w * 0.32, y - h * 0.6, 3.4, 4.6, '#ffe3a0'); } }); const f = Math.sin(now * 3.4); cloud(140, 214, 1.1); person('servant', 140, 208, { lean: 0.18, h1: [34, -56 + f * 9], h2: [26, -44 + f * 4] }); box(166, 208 - 62 + f * 9, 15, 8, '#e0a06a', 1); }); });
    },
    /** 卖油的老人又添一勺 */
    oil({ s, now, p }) {
      const v = cam(p, now), t = p.pour; S.market(v, now, { stalls: 0 });
      lens(v, 1, () => { box(124, 192, 96, 8, '#a8693c', 2); box(128, 200, 88, 36, '#c98a4e'); for (const [x, k] of [[140, 1], [170, 1.15]]) { oval(x, 178, 11 * k, 14 * k, '#b8652f'); box(x - 5, 158, 10, 9, '#92481c', 2); } const sc = ramp(s, 1, 2.2) * (1 - ramp(s, 5.4, 6.4)); person('oldman', 108, 236, { lean: 0.14 + sc * 0.2, h1: [lerp(30, 74, sc), lerp(-56, -74, sc)], h2: [24, -50] }); const hx = 108 + lerp(30, 74, sc) , hy = 236 + lerp(-56, -74, sc); limb([[hx, hy], [hx + 20, hy + 1]], '#8a5a34', 2.6); oval(hx + 24, hy + 3, 7, 5, '#d8a045');
        person('householder', 262, 238, { face: -1, lean: -0.02, nod: 0.18, h1: [30, -47], h2: [22, -45] }); put(232, 194, 1, () => { oval(0, 0, 10, 12, '#3a979c'); box(-5, -17, 10, 8, '#2b777c', 2); }); if (sc > 0.8) { curve('#f0c040', 2.6, () => { g.moveTo(hx + 28, hy + 5); g.quadraticCurveTo(231, hy + 6, 231, 178); }); glow(231, 178, 18, 0.7, '255,220,120'); } });
    },
    /** 披肩：给了发抖的人，后来那个人又给了别人 */
    shawl({ s, now, p }) {
      const v = cam(p, now); S.market(v, now, { time: 'dusk', poor: 1 }); const a = ramp(s, 1, 2.6), b = ramp(s, 4.6, 6.4), cl2 = (x, y, w = 1) => put(x, y, w, () => { shape('#c94a68', () => { g.moveTo(-13, -16); g.quadraticCurveTo(0, -23, 13, -16); g.lineTo(17, 16); g.quadraticCurveTo(0, 21, -17, 16); }); limb([[-17, 15], [0, 19], [17, 15]], '#f0c25c', 2.4); }); const sh = (q) => Math.sin(now * 22) * 1.1 * (1 - q);
      lens(v, 1, () => { person('man', 96, 238, { lean: a > 0 && a < 1 ? 0.2 : 0, h1: a > 0 && a < 1 ? [34, -56] : undefined, h2: a > 0 && a < 1 ? [30, -52] : undefined }); person('poorman', 190 + sh(a), 238, { face: b > 0.02 ? 1 : -1, lean: lerp(0.24, 0.06, a), h1: b > 0 && b < 1 ? [36, -56] : [12, -52], h2: b > 0 && b < 1 ? [30, -52] : [8, -50] }); person('child', 278 + sh(b), 238, { k: 0.72, face: -1, lean: lerp(0.24, 0, b), h1: [11, -52], h2: [8, -50] }); const x = lerp(lerp(96, 190, a), 278, b), y = lerp(180, lerp(180, 200, b), 1) - Math.sin(Math.PI * a) * 12 - Math.sin(Math.PI * b) * 8; cl2(x, y, lerp(1, 0.8, b)); for (let n = 0; n < 7; n++) { const u = u1(RN[n] + now * 0.32); limb([[-60 + u * 560, 100 + RN[n + 9] * 110], [-30 + u * 560, 98 + RN[n + 9] * 110]], `rgba(255,240,220,${0.45 * Math.sin(Math.PI * u)})`, 1.8); } });
    },
    /** 忍耐、用功、静心、智慧：一路摇过去 */
    four({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dawn');
      lens(v, 1, () => { cloudy(40, 100, 1.05, 1, '#8f96ac'); for (let n = 0; n < 18; n++) { const u = u1(RN[n] + now * 1.2); limb([[-4 + RN[n + 9] * 88, 112 + u * 122], [-6 + RN[n + 9] * 88, 121 + u * 122]], 'rgba(120,150,190,.85)', 1.6); } person('man', 40, 238, { nod: 0.12, h1: [10, -44], h2: [6, -42] });
        const w = Math.sin(now * 3) * 0.5 + 0.5; person('farmer', 142, 238, { lean: 0.42 - w * 0.3, h1: [34, -30 - w * 46], h2: [28, -26 - w * 40] }); const hx = 176, hy = 208 - w * 46; limb([[hx - 14, hy + 12], [hx + 12, hy - 14]], '#8a5a34', 3.4); poly([[hx + 8, hy - 18], [hx + 18, hy - 12], [hx + 20, hy + 2]], '#9aa4a8'); for (let n = 0; n < 5; n++) oval(168 + n * 9, 239, 6, 3, '#7a5a3c');
        mango(262, 234, 0.95, now); seated('bhikkhu2', 262, 240, { h1: [13, -14], h2: [10, -13] }); person('oldman', 372, 238, { face: -1, h1: [28, -66], h2: undefined }); glow(344, 166, 70, 0.8); S.oil(344, 172, 1.2, now, 1); });
    },
    /** 打破了罐子：抬起来要指的手放下了，蹲下去一起捡 */
    pot({ s, now, p }) {
      const v = cam(p, now), h = ramp(s, 2.4, 4.4), pt = 1 - ramp(s, 1.4, 2.4); S.manor(v, now);
      lens(v, 1, () => { for (const [x, y, r, q] of [[196, 243, 0.2, 11], [212, 246, 1.4, 8], [182, 247, 2.4, 8], [204, 251, 3, 6]]) put(x, y, 1, () => shape('#b8652f', () => { g.moveTo(-q, 0); g.quadraticCurveTo(0, -q, q, -2); g.lineTo(q * 0.3, 3); }), r); oval(200, 249, 34, 4, 'rgba(90,150,170,.55)'); person('servant', 246, 244, { face: -1, sit: 1, seat: 12, lean: 0.5, nod: 0.45 - 0.3 * h, h1: [30, -6], h2: [22, -8] }); person('householder2', 146, 244, { sit: h, seat: 13, lean: 0.06 + h * 0.5, nod: 0.12, h1: [lerp(lerp(14, 40, pt), 34, h), lerp(lerp(-40, -58, pt), -6, h)], h2: h > 0.3 ? [26, -8] : undefined }); });
    },
    /** 吵架的两个人，中间坐下来一个 */
    peace({ s, now, p }) {
      const v = cam(p, now), m = ramp(s, 0.6, 2.8), d = ramp(s, 4, 5.6); plain(v, now);
      lens(v, 1, () => { mango(200, 232, 1.5, now); person('man2', 116, 240, { face: d > 0.4 ? 1 : -1, sit: 1, seat: 13, lean: d > 0.4 ? 0.08 : 0.1, nod: d > 0.4 ? 0.05 : 0.28, h1: d > 0.5 ? [30, -34] : [17, -24], h2: d > 0.5 ? [24, -30] : [12, -28] }); person('farmer', 286, 240, { face: d > 0.4 ? -1 : 1, sit: 1, seat: 13, lean: 0.08, nod: d > 0.4 ? 0.05 : 0.28, h1: d > 0.5 ? [30, -34] : [17, -24], h2: d > 0.5 ? [24, -30] : [12, -28] }); const x = lerp(330, 206, m), si = ramp(s, 2.6, 3.4); person('oldman', x, 236, { face: -1, step: m < 1 && m > 0 ? now * 6 : null, sit: si, seat: 13, h1: [24, lerp(-46, -32, si)], h2: [18, lerp(-44, -30, si)] }); put(x - 26, 236 - lerp(38, 22, si), 1, () => { oval(0, 0, 9, 10, '#b8652f'); box(-4, -14, 8, 7, '#92481c', 1); }); if (d > 0.4) for (const [q] of [[148], [254]]) S.bowl(q, 212, 0.62, 1); });
    },
    /** 链子：一块国土挂在最上面，一环一环下来，最底下是一个人心口的光 */
    links({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null });
      lens(v, 1, () => { put(200, 0, 1, () => { shape('#7a5a48', () => { g.moveTo(-96, 4); g.quadraticCurveTo(-50, 44, 0, 48); g.quadraticCurveTo(50, 44, 96, 4); }); oval(0, 2, 98, 13, '#8cb873'); hamlet(-28, 6, 1.7, 2); hamlet(30, 6, 1.5, 9); mango(-80, 6, 0.32, now); mango(80, 6, 0.32, now); }); const y0 = 50; for (let n = 0; n < 9; n++) { const y = y0 + n * 15, w = Math.sin(now * 0.9 + n * 0.3) * (n * 0.35); g.beginPath(); g.ellipse(200 + w, y + 8, n % 2 ? 3 : 7, 11, 0, 0, TAU); g.strokeStyle = n % 2 ? '#c98a3c' : '#f0c25c'; g.lineWidth = 3.6; g.stroke(); } flat(262, '#4a3050'); glow(200, 212, 80, 0.9); person('bhikkhu3', 190, 264, { sit: 1, seat: 9, legs: 'cross', nod: 0.2, h1: [16, -40], h2: [15, -38] }); glow(203, 217, 26, 1, '255,240,190'); oval(203, 217, 5.4, 5.4, '#fffbe8'); });
    },
    /** 心亮了，脚下的地跟着干净了 */
    mind({ s, now, p }) {
      const q = ramp(s, 1.6, 6), v = cam(p, now); S.wild(v, now, { time: 'pale', ground: '#9a8a68' });
      if (q > 0.01) { g.save(); const R = q * 760, px = 200 + (200 - v.cx) * v.z, py = 138 + (238 - v.cy) * v.z; g.beginPath(); g.ellipse(px, py, R, R * 0.8, 0, 0, TAU); g.clip(); S.garden(v, now, { pondAt: 330 }); g.restore(); }
      lens(v, 1, () => { if (q < 0.9) for (const [x, k] of [[60, 0.8], [330, 0.9], [270, 0.6], [110, 0.6], [410, 1]]) fade(1 - q, () => (x % 3 ? thorn(x, 244, k) : rock(x, 246, k))); seated('bhikkhu', 200, 238, { nod: 0.12, h1: [16, -36], h2: [15, -34], breath: Math.sin(now) * 0.7 }); glow(206, 196, 20 + 60 * q, 0.95, '255,240,190'); oval(206, 196, 4 + 2 * q, 4 + 2 * q, '#fffbe8'); });
    },
    blind({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [-900, 0, 1] });
      lens(v, 0.4, () => { glow(96, 60, 150, 0.8, '255,232,170'); oval(96, 60, 22, 22, '#fff3c8'); glow(312, 62, 100, 0.6, '236,240,255'); oval(312, 62, 18, 18, '#fbf8ec'); oval(306, 58, 4, 3, '#e6e0d0'); oval(317, 68, 3, 2.4, '#e6e0d0'); });
      lens(v, 1, () => { const t = Math.sin(now * 1.8); person('blindman', 196, 238, { nod: -0.05, lean: 0.05, h1: [28, -46], h2: [18, -58] }); limb([[224, 190], [244 + t * 9, 240]], '#8a5a34', 3); });
    },
    bowl({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: null }); lens(v, 0.4, () => { for (let n = 0; n < 8; n++) cloud(-240 + n * 120, 210 + (n % 2) * 16, 1.6, 0.8); });
      lens(v, 1, () => { for (let n = 0; n < 7; n++) cloud(-120 + n * 104, 252 + (n % 2) * 8, 1.5, 0.96); [['shakra', 96, 1], ['nymph', 142, 1], ['brahma', 306, -1], ['nymph3', 258, -1]].forEach(([w, x, f], n) => person(w, x, 246, { face: f, sit: 1, seat: 12, lean: 0.14, h1: [34, -36 - Math.max(0, Math.sin(now * 1.2 + n * 1.6)) * 14], h2: [20, -24] })); glow(200, 204, 80, 0.7); put(200, 240, 1, () => { shape('#e0a83c', () => { g.moveTo(-34, -34); g.quadraticCurveTo(-30, -6, -9, -5); g.lineTo(-12, 2); g.lineTo(12, 2); g.lineTo(9, -5); g.quadraticCurveTo(30, -6, 34, -34); }); oval(0, -34, 34, 7, '#fff2c4'); for (const [x, c] of [[-22, '#fffdf4'], [-8, '#f2c25a'], [8, '#e9a07a'], [21, '#a9b98a']]) oval(x, -36, 8.4, 5.4, c); for (let n = -2; n <= 2; n++) oval(n * 11, -20, 2.8, 2.8, n % 2 ? '#c2413c' : '#7fd6e0'); limb([[-34, -34], [34, -34]], '#fbe09a', 2); }); [['255,253,244', 142], ['242,194,90', 172], ['233,160,122', 226], ['169,185,138', 258]].forEach(([c, x], n) => { const u = Math.max(0, Math.sin(now * 1.2 + n * 1.6)); oval(lerp(200, x, 0.7), 200 - u * 14, 5, 3.6, `rgb(${c})`); }); });
    },
    city({ now, p }) {
      const v = cam(p, now), x = 40 + ((now * 9) % 300); S.manor(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { ['ratnakara', 'licchavi', 'licchavi2', 'licchavi3'].forEach((w, i) => person(w, x - i * 42 - 60, 252, { step: now * 5 + i * 1.4 })); });
    },
  };
  const cloudy = (x, y, k, a = 1, c = '#9aa2b8') => fade(a, () => put(x, y, k, () => { oval(0, 0, 46, 11, c); oval(-15, -8, 21, 13, c); oval(11, -11, 24, 16, c); oval(29, -3, 17, 9, c); }));
  for (const k of ['open', 'grove', 'song', 'ask', 'hear', 'doubt', 'talk', 'toe', 'jewels', 'back', 'after', 'late']) own[k] = garden;
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
