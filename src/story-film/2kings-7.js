// 《列王纪下》第 7 章，「讲成故事」的写法：饿死人的围城里，以利沙说明天粮食就便宜；四个得皮肤病的人走进敌人的营，里面一个人也没有；一个不信的军官看见了，却吃不到。
// 上帝不画，亚兰人听见的声音也不画成军队，只画黑下来的天边和回头看的人。军官的死只画落在地上的头巾。布景多用 kings-stage.js、david-stage.js 的城门。
import { cl, ease, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';

const L = (base, top, shade, sash, wrap, band) => ({ ...FOLK[base], top, cloth: top, shade, sash, wrap, band });
const MORE = {
  ...KINGS_FOLK,
  king: { ...FOLK.man, hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, // 以色列王约兰，和第 6 章同一个长相
  officer: { ...FOLK.naaman, hair: '#4a2a1c', beard: '#4a2a1c', top: '#a83f3a', cloth: '#a83f3a', shade: '#7f2d2a', sash: '#e0b060', turban: '#3f7f9a' }, // 王扶着他手的那个军官
  l1: L('man', '#9a8f86', '#756b63', '#5a4c44', '#c9c0b4', '#756b63'), l2: L('man', '#7f8f94', '#5f6d72', '#4a5458', '#b9c4c6', '#5f6d72'), l3: L('elder', '#a08a6e', '#7c6a52', '#5a4a3a', '#d3c5ac', '#7c6a52'), l4: L('gehazi', '#8d7f92', '#6b5f70', '#4f4654', '#c4bac8', '#6b5f70'),
  aram: { ...FOLK.soldier, top: '#b0692f', cloth: '#b0692f', shade: '#8a4f1e', sash: '#3f8f8a', turban: '#d8c9a4', beard: '#1d1518' }, aram2: { ...FOLK.soldier, top: '#a5583a', cloth: '#a5583a', shade: '#7f4029', sash: '#d9b060', turban: '#7f9a94', beard: '#1d1518' },
  lad: { ...FOLK.gehazi, skin: '#b57c55', hair: '#2a1a18', top: '#d9a24e', cloth: '#d9a24e', shade: '#b07f34', sash: '#5f7f8f' },
  boy: { ...FOLK.child, top: '#e9b357', cloth: '#e9b357', shade: '#c9913d', sash: '#5a8fa0' },
};
const BASE = { eve: {}, eve2: {}, gate: {}, plain: { go: 0 }, edge: {}, hear: { run: 0 }, inside: { chest: 0 }, dig: {}, far: {}, back: {}, gate2: {}, relay: { u: 0 }, palace: {}, fear: {}, ride: {}, jordan: {}, litter: {}, pour: {}, haul: {}, market: {}, flour: {}, crush: { full: 0 }, after: {}, smoke: {}, way: {} };
const SIT = { sit: 1, seat: 14, legs: 'cross' }, N = null;
const EVE = { king: { x: 116, y: 246, f: 1 }, officer: { x: 74, y: 242, f: 1, h1: [36, -50] }, e1: { w: 'elder', x: 200, y: 240, f: 1 }, elisha: { x: 270, y: 246, f: -1, sit: 1, seat: 26 }, e3: { w: 'courtier2', x: 336, y: 250, f: -1, ...SIT } };
const FOUR = (x, st, o = {}) => ({ l1: { x, y: 246, f: 1, ...o }, l2: { x: x - st, y: 250, f: 1, ...o }, l3: { x: x - st * 2, y: 244, f: 1, ...o }, l4: { x: x - st * 3, y: 252, f: 1, ...o } });
const { BEATS, START, paint } = storyboard(BASE, [
  ['王站在以利沙的屋里', 'eve', 6, { cx: 176, cy: 160, z: 1.05, cast: EVE }],
  ['以利沙说的是粮价', 'eve', 8, { cx: 270, cy: 160, z: 1.95, cast: { elisha: { h1: [28, -60] } } }],
  ['长老们以为自己听错了', 'eve', 5, { cx: 270, cy: 162, z: 1.45, cast: { e1: { f: 1, nod: -0.05, h1: [18, -56] }, e3: { h1: [20, -40] }, elisha: { h1: N } } }],
  ['王的手扶在一个军官的手臂上', 'eve', 6, { cx: 104, cy: 152, z: 2.15, cast: { king: { h2: [-22, -50] } } }],
  ['就算耶和华在天上开了窗户', 'eve', 6, { cx: 92, cy: 148, z: 2.6, cast: { officer: { nod: -0.14 } } }],
  ['以利沙看着他', 'eve', 7, { cx: 206, cy: 158, z: 1.4, cast: { elisha: { nod: -0.1, h1: [32, -56] }, officer: { nod: 0 }, e1: { x: 210 } } }],

  ['城门外的墙脚下，坐着四个人', 'gate', 7, { cx: 150, cy: 150, z: 0.95, cast: { l1: { x: 128, y: 252, f: -1, ...SIT }, l2: { x: 88, y: 256, f: 1, ...SIT, nod: 0.3 }, l3: { x: 42, y: 250, f: 1, ...SIT, nod: 0.35 }, l4: { x: 4, y: 256, f: 1, ...SIT, nod: 0.2 } } }],
  ['我们为什么坐在这里', 'gate', 6, { cx: 100, cy: 196, z: 2, cast: { l1: { h1: [26, -36] }, l2: { nod: 0 } } }],
  ['他抬头看着远处的火光', 'gate', 6, { cx: 132, cy: 190, z: 1.7, cast: { l1: { f: 1, nod: -0.1, h1: [36, -48] }, l3: { nod: 0 } } }],
  ['四个人互相扶着，站了起来', 'gate', 6, { cx: 90, cy: 178, z: 1.45, cast: { l1: { f: -1, sit: 0, x: 130, h1: [34, -40], y: 250 }, l2: { sit: 0.35, lean: 0.2, h1: [22, -46], x: 84 }, l3: { sit: 0, x: 44, f: 1, h1: [24, -36] }, l4: { sit: 0.1, x: 8, nod: 0.1 } } }],
  ['他们朝着火光走', 'plain', 7, { cx: 206, cy: 156, z: 0.95, cast: { ...FOUR(190, 38), l1: { x: 210, y: 246, from: 120, go: 1, pace: 3.6, t: 7 }, l2: { x: 172, y: 250, from: 82, go: 1, pace: 3.4, t: 7 }, l3: { x: 136, y: 244, from: 46, go: 1, pace: 3.3, t: 7 }, l4: { x: 98, y: 252, from: 8, go: 1, pace: 3.1, t: 7 } } }],
  ['没有人喊。', 'plain', 5, { cx: 218, cy: 164, z: 1.7, cast: { l1: { go: 0, nod: 0.1 }, l2: { go: 0 }, l3: { go: 0 }, l4: { go: 0 } } }],
  ['到了营边第一顶帐篷跟前', 'edge', 7, { cx: 190, cy: 160, z: 1.05, cast: { l1: { from: 60, x: 126, y: 248, f: 1, h1: [20, -60] }, l2: { from: 20, x: 88, y: 252, f: 1 }, l3: { from: -20, x: 52, y: 246, f: 1 }, l4: { from: -60, x: 14, y: 254, f: 1 } } }],

  ['亚兰人去哪里了', 'hear', 6, { cx: 200, cy: 164, z: 1.1, cast: { s1: { w: 'aram', x: 96, y: 250, f: -1, ...SIT }, s2: { w: 'aram2', x: 40, y: 250, f: 1, ...SIT }, s3: { w: 'aram', x: 262, y: 246, f: 1, h1: [24, -52] }, s4: { w: 'aram2', x: 316, y: 250, f: -1 } } }],
  ['战车的声音，马的声音', 'hear', 7, { cx: 90, cy: 158, z: 1.7, cast: { s1: { f: 1, nod: -0.2, h1: [20, -56] }, s2: { f: 1, nod: -0.25 }, s3: { f: 1 }, s4: { f: 1 } } }],
  ['朝黑暗里看', 'hear', 6, { cx: 272, cy: 150, z: 1.55, cast: { s1: { sit: 0, legs: 'front', x: 120, h1: N }, s2: { sit: 0, legs: 'front', x: 74 }, s3: { x: 272, h1: [16, -90] }, s4: { x: 322, f: 1, nod: -0.1 } } }],
  ['是以色列王雇了赫人的王', 'hear', 5, { cx: 296, cy: 148, z: 2.2, cast: { s3: { f: 1, h1: [28, -66], x: 266 }, s4: { f: -1, nod: 0.1, h1: [20, -84] } } }],
  ['一个人跑，大家都跑', 'hear', 7, { cx: 190, cy: 164, z: 0.85, run: 1, cast: { s1: { x: -260, y: 252, t: 4.4, pace: 12, lean: 0.3 }, s2: { x: -330, y: 248, t: 4.4, pace: 12, lean: 0.3 }, s3: { x: -150, y: 246, t: 4.8, pace: 12, lean: 0.3 }, s4: { x: -110, y: 254, t: 4.8, pace: 12, lean: 0.3 } } }],
  ['他们掀开帐篷的门', 'inside', 6, { cx: 150, cy: 160, z: 1.2, cast: { l1: { from: 40, x: 92, y: 246, f: 1, h1: [20, -70] }, l2: { from: 0, x: 54, y: 250, f: 1 } } }],
  ['他们用手抓着吃', 'inside', 7, { cx: 180, cy: 180, z: 1.6, cast: { l1: { x: 136, y: 252, f: 1, ...SIT, h1: [16, -54], nod: 0.2 }, l2: { x: 96, y: 256, f: 1, ...SIT, h1: [16, -52], h2: [22, -30], nod: 0.25 }, l3: { x: 238, y: 252, f: -1, ...SIT, h1: [16, -54], nod: 0.25 }, l4: { x: 280, y: 256, f: -1, ...SIT, h1: [24, -34], nod: 0.2 } } }],
  ['吃饱了，才看见旁边的东西', 'inside', 6, { cx: 322, cy: 196, z: 1.9, chest: 1, cast: { l4: { f: 1, h1: [30, -30], nod: 0.15 }, l3: { f: 1, h1: N, nod: 0 } } }],
  ['找个地方藏起来', 'dig', 7, { cx: 190, cy: 170, z: 1.15, cast: { l1: { x: 150, y: 250, f: 1, sit: 0.6, seat: 24, lean: 0.7, h1: [40, -14], h2: [34, -12] }, l2: { from: 20, x: 104, y: 246, f: 1, h1: [22, -56], h2: [14, -48], load: 1, carry: 1 }, l3: { from: -40, x: 56, y: 252, f: 1, h1: [22, -56], h2: [14, -48], load: 2, carry: 1 }, l4: { x: 262, y: 250, f: -1, nod: 0.2 } } }],

  ['有一个人停下来了', 'far', 6, { cx: 230, cy: 160, z: 1.5, cast: { l1: { x: 250, y: 248, f: 1, h1: [20, -54], h2: [12, -46], load: 3 }, l2: { x: 330, y: 252, f: 1, load: 2, h1: [22, -56], h2: [14, -48] } } }],
  ['他看着远处那座城', 'far', 7, { cx: 168, cy: 128, z: 0.95, cast: { l1: { f: -1, nod: -0.05 } } }],
  ['我们这样做不对', 'far', 6, { cx: 280, cy: 156, z: 2.1, cast: { l2: { f: -1, x: 312 }, l1: { x: 262, f: 1 } } }],
  ['也有跟他们刚才一样饿的人', 'far', 6, { cx: 104, cy: 118, z: 1.9 }],
  ['袍子放下了', 'back', 8, { cx: 190, cy: 160, z: 1, cast: { l1: { w: 'l1', from: 330, x: 60, y: 246, f: -1, t: 8, pace: 9, go: 1, lean: 0.2 }, l2: { from: 374, x: 104, y: 250, f: -1, t: 8, pace: 9, go: 1, lean: 0.2 }, l3: { from: 418, x: 150, y: 244, f: -1, t: 8, pace: 8.4, go: 1, lean: 0.2 }, l4: { from: 460, x: 192, y: 252, f: -1, t: 8, pace: 9, go: 1, lean: 0.2 } } }],
  ['他们在城门底下喊', 'gate2', 6, { cx: 200, cy: 136, z: 0.9, cast: { l1: { x: 150, y: 250, f: 1, nod: -0.4, h1: [24, -88], h2: [14, -90] }, l2: { x: 112, y: 254, f: 1, nod: -0.35 }, l3: { x: 76, y: 248, f: 1, nod: -0.35 }, l4: { x: 184, y: 254, f: 1, nod: -0.4 } } }],
  ['那里没有一个人，也没有人的声音', 'gate2', 7, { cx: 146, cy: 184, z: 1.8, cast: { l1: { h1: [30, -76], h2: N } } }],
  ['一站一站，传进了王宫', 'relay', 7, { cx: 200, cy: 156, z: 1, u: 1 }],

  ['王在夜里起来', 'palace', 6, { cx: 214, cy: 160, z: 1.3, cast: { king: { x: 284, y: 246, f: -1 }, c1: { w: 'courtier', x: 164, y: 246, f: 1, h1: [26, -56] }, c2: { w: 'obadiah', x: 108, y: 250, f: 1 } } }],
  ['我来告诉你们亚兰人对我们做了什么', 'palace', 6, { cx: 266, cy: 150, z: 2.1, cast: { king: { h1: [30, -68] }, c1: { h1: N } } }],
  ['城里的人一出去，就会被活捉', 'fear', 7, { cx: 200, cy: 158, z: 1 }],
  ['有一个臣仆说', 'palace', 6, { cx: 196, cy: 156, z: 1.6, cast: { king: { x: 284, y: 246, f: -1 }, c1: { w: 'courtier', x: 142, y: 246, f: 1, nod: 0.1 }, c2: { w: 'obadiah', from: 108, x: 186, y: 250, f: 1, h1: [28, -58] } } }, true],
  ['两辆战车出了城门', 'ride', 7, { cx: 150, cy: 160, z: 1.15 }],
  ['他站在城墙上，看着车走远', 'gate2', 6, { cx: 226, cy: 26, z: 1.25, cast: { king: { w: 'king', x: 230, y: 30, f: 1, top: 1, h1: [28, -58] } } }],
  ['没有埋伏', 'jordan', 7, { cx: 200, cy: 156, z: 0.9 }],
  ['整条路上满是衣服和器具', 'litter', 7, { cx: 200, cy: 200, z: 1.6 }],
  ['赶车的人掉转马头', 'ride', 6, { cx: 200, cy: 160, z: 1.0, home: 1 }, { home: 1 }],

  ['城门开了。饿了那么久的人', 'pour', 7, { cx: 210, cy: 150, z: 0.95 }],
  ['扛回来一袋一袋的粮食', 'haul', 7, { cx: 200, cy: 160, z: 1.05 }],
  ['城门口又有人做买卖了', 'market', 7, { cx: 130, cy: 176, z: 1.35, cast: { sell: { w: 'man', x: 84, y: 246, f: 1, sit: 1, seat: 14, legs: 'cross', h1: [28, -26] }, b1: { w: 'woman', x: 176, y: 252, f: -1, h1: [24, -44], h2: [18, -40] }, b2: { w: 'man2', x: 214, y: 248, f: -1 }, officer: { x: 300, y: 246, f: -1, h1: [14, -58] } } }],
  ['看守城门的，是那个军官', 'market', 6, { cx: 292, cy: 160, z: 1.8, cast: { b2: { from: 214, x: 238, f: 1 } } }],
  ['袋口漏着，白白的', 'flour', 6, { cx: 226, cy: 200, z: 1.9 }],
  ['他举起手，叫人慢一点', 'crush', 6, { cx: 230, cy: 156, z: 1.45, full: 1 }],
  ['把他踩倒，他就死了', 'after', 7, { cx: 230, cy: 222, z: 2.1 }],
  ['昨天，以利沙对他说过', 'eve2', 6, { cx: 96, cy: 148, z: 2.4, cast: { ...EVE, officer: { ...EVE.officer, nod: -0.14 } } }],
  ['一座城的屋顶都冒起了烟', 'smoke', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['从前还有一个女人，听了', 'way', 8, { cx: 200, cy: 160, z: 1.1, cast: { shunammite: { from: 330, x: 190, y: 246, f: -1, go: 1, t: 8, pace: 4 }, boy: { from: 370, x: 232, y: 250, f: -1, go: 1, t: 8, pace: 4.4, k: 0.86 } } }],
]);
export { BEATS };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, soldier, tent, rock, bush, jar } = S, { tone } = G;
  const frac = (x) => ((x % 1) + 1) % 1, span = (x0, x1, st, f) => { for (let x = x0, n = 0; x <= x1; x += st, n++) f(x, n); };
  const night = (a, c = '12,16,48') => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 4000, 2600); };
  const sack = (x, y, k, c = '#d9c08c', leak = 0) => put(x, y, k, () => { poly([[-13, 0], [-16, -15], [-9, -27], [9, -27], [16, -15], [13, 0]], c); poly([[-6, -27], [-10, -34], [10, -34], [6, -27]], c); limb([[-7, -27], [7, -27]], '#8a5a34', 2.4); limb([[5, -22], [9, -5]], 'rgba(120,90,50,.35)', 2); if (leak) oval(13, -4, 4, 3, '#fbf5e6'); });
  /** 抱着的东西：1 银盘和杯子，2 包袱，3 一件袍子 */
  const after = (id, x, y, f, k, c) => {
    if (c.load === 1) { oval(x + f * 2, y - 2, 13, 5, '#dfe6ea'); poly([[x - 5, y - 16], [x + 5, y - 16], [x + 2, y - 5], [x - 2, y - 5]], '#f0b451'); oval(x + f * 9, y - 7, 5, 4, '#f0b451'); }
    if (c.load === 2) { oval(x + f * 2, y - 2, 15, 12, '#3f7f8a'); limb([[x - 9, y - 9], [x + 11, y + 4]], '#f0c46a', 2.4); oval(x + f * 2, y - 13, 4, 4, '#2f616a'); }
    if (c.load === 3) { poly([[x - 11, y - 8], [x + 11, y - 9], [x + 14, y + 26], [x + 4, y + 30], [x - 12, y + 26]], '#b8433a'); limb([[x - 11, y + 24], [x + 4, y + 28], [x + 14, y + 24]], '#f0c46a', 2.6); limb([[x, y - 8], [x + 2, y + 27]], '#8f2f2a', 2); }
    if (c.load === 4) sack(x - f * 14, y - 4, 1);
  };
  const room = ({ s, now, p, B }) => { const v = cam(p, now); G.cottage(v, now, { time: 'dusk', fire: 0, lamp: 0.85 + 0.12 * Math.sin(now * 5) }); lens(v, 1, () => { limb([[268, 246], [268, 226]], '#6d3f27', 5); box(252, 218, 36, 6, '#8a6040', 2); G.players(B.p, s, now); }); };

  const FIRES = (y, h, now, t, on = 1, smoke = 0) => { for (let r = 0; r < 6; r++) span(-640 + (r % 2) * 20, 1080, 34 + r * 9, (x, n) => { const i = (n * 7 + r * 31) % 500; if (RN[i] > 0.86) return; const k = 0.17 + r * 0.05, yy = y + h * Math.pow(r / 5, 1.3), w = 74 * k; poly([[x - w, yy], [x - w * 0.5, yy - 42 * k], [x + w * 0.4, yy - 48 * k], [x + w, yy]], t(['#6e4a4c', '#5b4450', '#7a5a4c'][i % 3])); if (on && RN[i + 40] < 0.3) { oval(x + w * 1.2, yy - 3, 2 + r * 0.4, 3 + r * 0.6 + Math.sin(now * 6 + i), '#ffb45c'); oval(x + w * 1.2, yy - 2, 1 + r * 0.2, 1.6 + r * 0.3, '#ffe9a8'); } }); };
  const gate = ({ s, now, p, B }) => { const v = cam(p, now), n = B.set.startsWith('gate2'); G.gate(v, now, { time: n ? 'night' : 'dusk', open: 0 }); const hi = Object.entries(B.p.cast).filter(([, c]) => c.top).map(([k]) => k);
    lens(v, 1, () => { if (n) { for (const x of [150, 306]) { limb([[x + 4, 150], [x + 4, 128]], '#5a3d2c', 3); blaze(x + 4, 130, 9, 18, now); } for (const [x, f] of [[206, -1], [262, 1]]) if (!hi.length) person('northguard', x, 40, { k: 0.62, face: f < 0 ? -1 : -1, nod: 0.45, lean: 0.35 }); G.players(B.p, s, now, { only: hi }); if (!hi.length || hi.length) { box(170, 26, 120, 7, tone('night')('#bfa67c')); G.merlons(172, 288, 28, 1, tone('night')('#dcc7a0')); } } G.players(B.p, s, now, { skip: hi, after }); }); };
  const plain = ({ s, now, p, B }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#5a3f68', '#4a3558'], y: 178 }); const t = tone('dusk'); lens(v, 0.6, () => { box(-1600, 180, 3600, 900, '#6e4c50'); FIRES(188, 26, now, (c) => '#3a2a44', 1); glow(330, 190, 180, 0.35, '255,160,90'); }); lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#5c4350'); for (let n = 0; n < 40; n++) limb([[-600 + n * 40, 240 + RN[n] * 40], [-596 + n * 40, 233 + RN[n] * 40]], '#7a5a5c', 1.8); G.players(B.p, s, now); night(0.1); }); };

  /** 营边第一顶帐篷：门开着，里面亮着，没有人 */
  const edge = ({ s, now, p, B }) => { const v = cam(p, now); S.sky('night', v, now, { sun: [80, 40, 10], hills: ['#28305a', '#20274b'], y: 178 }); lens(v, 0.6, () => { box(-1600, 182, 3600, 900, '#2f2e52'); FIRES(190, 24, now, () => '#231f3c', 1); }); lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#45405e'); tent(268, 246, 1.5, 0.9, '#5a4450', '#40323c'); glow(280, 220, 90, 0.4); S.donkey(420, 250, 1, now, { face: -1, c: '#6f6672' }); limb([[398, 250], [398, 220]], '#7a5a3a', 3); limb([[398, 226], [408, 214]], '#c9a26a', 1.4); jar(196, 252, 0.7, '#9a5a3a'); limb([[352, 254], [390, 248]], '#8a6a4a', 3); poly([[386, 243], [398, 247], [387, 253]], '#b8c0c8'); G.players(B.p, s, now); night(0.12); }); };

  const hear = ({ s, now, p, B }) => {
    const v = cam(p, now), r = p.run; S.sky('dusk', v, now, { sun: null, hills: ['#4a3560', '#3a2a4c'], y: 174 });
    lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(420 + n * 60 - 40 * Math.sin(now * 0.3 + n), 168 - RN[n] * 30, 90, 22 + RN[n + 9] * 14, 'rgba(34,24,52,.4)'); }); // 右边天边黑压压的，什么也看不清
    lens(v, 0.7, () => { box(-1600, 186, 3600, 900, '#7a5048'); FIRES(194, 20, now, (c) => '#4f3440', 1); if (r > 0.02) for (let n = 0; n < 70; n++) { const x = lerp(500, -420, frac(RN[n] + s * 0.09)) + RN[n + 70] * 40, y = 200 + RN[n + 140] * 28; box(x - 2.4, y - 14, 4.8, 12, n % 2 ? '#8a4f2c' : '#7a3f2c', 2); oval(x, y - 17, 2.6, 2.8, '#6a4434'); limb([[x - 1, y - 3], [x - 5 * Math.sin(now * 12 + n), y]], '#4a3030', 1.8); } });
    lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#8a5a4a'); tent(196, 236, 1.2, 0.8, '#5a4048', '#432f38'); tent(420, 238, 1.1, 0.6, '#64464a', '#4a343c'); tent(-110, 238, 1.1, 0.5, '#64464a', '#4a343c');
      limb([[56, 254], [84, 248]], '#4a3024', 5); limb([[58, 248], [84, 255]], '#4a3024', 5); blaze(70, 252, 20, 24, now); oval(70, 226, 13, 5, '#3a2c30'); poly([[57, 226], [83, 226], [79, 238], [61, 238]], '#4a3a3c'); limb([[52, 254], [60, 214], [80, 214], [88, 254]], '#6b4a34', 2.4);
      S.donkey(360, 246, 0.9, now, { c: '#7f7278' }); limb([[388, 246], [388, 216]], '#6b4a34', 3); G.players(B.p, s, now);
      if (r > 0.05) { S.dust(238, now, 0.16 * r); for (const [x, y, q] of [[150, 262, 0.2], [250, 258, -0.1], [20, 264, 0.1]]) fade(r, () => put(x, y, 1, () => { limb([[-24, 0], [24, -2]], '#c9a878', 3); poly([[22, -6], [36, -2], [22, 3]], '#c8d0d6'); }, q)); }
    });
  };

  const inside = ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => {
    box(-1600, -900, 3600, 2200, '#6a4244'); for (let n = -14; n < 24; n++) poly([[n * 70, -200], [n * 70 + 34, -200], [200 + (n * 70 - 200) * 1.3 + 40, 240], [200 + (n * 70 - 200) * 1.3, 240]], '#734a4a'); poly([[-1600, -900], [2000, -900], [2000, 20], [210, 60], [-1600, 20]], '#54343a'); limb([[206, 40], [206, 240]], '#8a5a3a', 7);
    poly([[0, 240], [16, 96], [66, 96], [84, 240]], '#1f2450'); for (let n = 0; n < 6; n++) oval(24 + RN[n] * 44, 108 + RN[n + 9] * 60, 1, 1, '#f1ecd8'); poly([[84, 240], [66, 96], [84, 96], [104, 240]], '#8a5a54');
    box(-1600, 236, 3600, 1100, '#7a4f44'); poly([[96, 244], [340, 244], [366, 280], [70, 280]], '#a83f3a'); for (const y of [250, 273]) limb([[92, y], [348, y]], '#f0b451', 2); glow(188, 220, 190, 0.5);
    G.players(B.p, s, now, { only: ['l3'] }); limb([[172, 258], [206, 252]], '#3a2420', 6); limb([[174, 250], [206, 259]], '#3a2420', 6); blaze(189, 256, 24, 22, now); limb([[164, 262], [176, 204], [202, 204], [214, 262]], '#5a3a2a', 3); poly([[172, 214], [206, 214], [202, 234], [176, 234]], '#3f3236'); oval(189, 214, 17, 5, '#8a5a34'); for (let n = 0; n < 3; n++) { const u = frac(now * 0.3 + n / 3); oval(189 + Math.sin(now + n) * 5, 208 - u * 40, 5 + u * 6, 4 + u * 5, `rgba(240,226,210,${0.35 * (1 - u)})`); }
    // 箱子：银子、金子、衣服
    box(306, 214, 56, 34, '#7a4a2c', 3); box(306, 226, 56, 4, '#c9a04a'); poly([[304, 214], [312, 186], [366, 186], [364, 214]], '#8f5a36'); glow(336, 208, 70, 0.5 * p.chest); for (let n = 0; n < 9; n++) oval(314 + n * 5, 212 - (n % 3) * 3, 5, 3.4, n % 2 ? '#f0b451' : '#e2e8ec'); poly([[322, 206], [320, 192], [332, 192], [330, 206]], '#f0b451'); poly([[366, 250], [370, 226], [404, 224], [410, 250]], '#3f7f8a'); limb([[368, 240], [408, 238]], '#f0c46a', 2.4); poly([[370, 228], [374, 214], [400, 212], [404, 226]], '#a83f5f');
    G.players(B.p, s, now, { skip: ['l3'], after: (id, x, y, f, k, c) => { if (c.sit && c.h1 && c.h1[0] < 20) oval(x + f * 2, y - 2, 5, 3.6, '#e0b478'); } });
  }); };
  const nightfield = (v, now) => { S.sky('night', v, now, { sun: [90, 36, 11], hills: ['#28305a', '#20274b'], y: 178 }); };
  const dig = ({ s, now, p, B }) => { const v = cam(p, now); nightfield(v, now); lens(v, 0.6, () => { box(-1600, 182, 3600, 900, '#2f2e52'); FIRES(188, 14, now, () => '#231f3c', 1); }); lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#4a4560'); S.tree(330, 236, 1.3, '#3a5a5a', '#2e484c'); for (const [x, k] of [[290, 0.9], [238, 0.6]]) rock(x, 244, k, '#6a6480', '#554f6c'); oval(196, 256, 34, 8, '#1f1b34'); limb([[164, 254], [180, 247], [214, 247], [230, 254]], '#6b6480', 5); for (let n = 0; n < 5; n++) oval(180 + n * 8, 252, 5, 3, n % 2 ? '#f0b451' : '#dfe6ea'); poly([[190, 254], [198, 242], [214, 250], [208, 257]], '#3f7f8a'); G.players(B.p, s, now, { after }); night(0.06); }); };
  /** 从营边回头看那座黑的城 */
  const far = ({ s, now, p, B }) => { const v = cam(p, now); nightfield(v, now); lens(v, 0.55, () => { poly([[-40, 200], [30, 120], [170, 116], [250, 200]], '#2a2c50'); box(30, 88, 142, 36, '#3a3c62'); G.merlons(28, 174, 88, 0.6, '#3a3c62'); for (const x of [28, 92, 156]) { box(x, 76, 20, 46, '#444670'); G.merlons(x - 1, x + 22, 76, 0.5, '#444670'); } for (let n = 0; n < 7; n++) box(40 + n * 18, 82 - (n % 2) * 4, 12, 10, '#33355a'); box(96, 104, 13, 18, '#1a1b38'); box(-1600, 196, 3600, 900, '#2f2e52'); }); lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#4a4560'); tent(372, 240, 1.1, 0.8, '#5a4450', '#40323c'); G.players(B.p, s, now, { after }); night(0.04); }); };
  const back = ({ s, now, p, B }) => { const v = cam(p, now); nightfield(v, now); lens(v, 0.55, () => { poly([[-140, 200], [-80, 128], [80, 122], [150, 200]], '#2a2c50'); box(-76, 96, 142, 34, '#3a3c62'); G.merlons(-78, 68, 96, 0.6, '#3a3c62'); for (const x of [-78, -14, 50]) box(x, 84, 20, 46, '#444670'); box(-1600, 194, 3600, 900, '#2f2e52'); }); lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#4a4560'); poly([[-1600, 236], [2000, 232], [2000, 262], [-1600, 266]], '#5a5470'); tent(420, 240, 1.0, 0.8, '#5a4450', '#40323c'); poly([[336, 262], [350, 254], [376, 258], [382, 266], [352, 268]], '#a83f3a'); limb([[338, 263], [380, 266]], '#f0c46a', 2); G.players(B.p, s, now); night(0.04); }); };

  /** 消息从城门一家一家传到王宫：灯一盏一盏亮 */
  const relay = ({ s, now, p }) => { const v = cam(p, now), t = tone('night'); S.sky('night', v, now, { sun: [80, 34, 10], hills: ['#28305a', '#20274b'], y: 150 }); lens(v, 1, () => {
    box(-1600, 170, 3600, 1100, t('#a98f68')); for (let r = 0; r < 4; r++) for (let n = -6; n < 14; n++) { const x = n * 58 + (r % 2) * 26, y = 184 + r * 30, near = Math.hypot(x - (40 + r * 0), 0); const d = cl((x + 60) / 420); G.block(x, y, 1 + r * 0.16, { w: 44, h: 32, t, lit: RN[r * 20 + n + 6] > 0.35 && p.u * 1.15 > d + (3 - r) * 0.04 ? 1 : 0 }); }
    box(296, 78, 120, 96, t('#dcc7a0')); G.merlons(292, 420, 78, 0.9, t('#dcc7a0')); for (const x of [312, 346, 380]) { box(x, 100, 16, 26, p.u > 0.96 ? '#ffcf82' : t('#5a4334'), 1); if (p.u > 0.96) glow(x + 8, 112, 32, 0.5); } box(344, 142, 22, 32, t('#5a4334'));
    for (const [x, y, d] of [[24, 214, 0], [130, 182, 0.33], [234, 176, 0.62]]) { const on = p.u > d; person(d ? 'man' : 'northguard', x, y - 2, { k: 0.62, face: 1, h1: on ? [18, -84] : N, h2: on ? [10, -86] : N, nod: -0.1 }); if (on) glow(x, y - 40, 40, 0.3); }
  }); };
  const palace = ({ s, now, p, B }) => { const v = cam(p, now); G.ivory(v, now, { time: 'night', seat: 'bed' }); lens(v, 1, () => { glow(236, 140, 210, 0.3, '255,190,110'); G.players(B.p, s, now); }); };
  /** 王心里想的：城门一开，草里全是兵 */
  const fear = ({ now, p }) => { const v = cam(p, now); nightfield(v, now); lens(v, 0.6, () => { box(-1600, 182, 3600, 900, '#2b2c50'); box(150, 96, 120, 90, '#3f416c'); G.merlons(146, 274, 96, 0.8, '#3f416c'); for (const x of [136, 250]) { box(x, 78, 34, 108, '#4a4c78'); G.merlons(x - 2, x + 38, 78, 0.8, '#4a4c78'); } box(190, 126, 40, 60, '#ffcf82'); glow(210, 156, 80, 0.5); for (let n = 0; n < 7; n++) { const x = 192 + n * 6, y = 190 + (n % 3) * 4; box(x - 2, y - 11, 4, 11, '#d8c9a8', 2); oval(x, y - 13, 2.4, 2.6, '#a87048'); } });
    lens(v, 1, () => { box(-1600, 226, 3600, 1100, '#3a3858'); for (let n = 0; n < 7; n++) { const x = [40, 86, 300, 346, -20, 396, 140][n], f = x < 200 ? 1 : -1; person(n % 2 ? 'aram' : 'aram2', x, 262 + (n % 3) * 6, { face: f, sit: 1, seat: 24, lean: 0.5, nod: -0.3, h1: [26, -44] }); limb([[x + f * 26, 218 + (n % 3) * 6 + 40], [x + f * 30, 170 + (n % 3) * 6]], '#c9b48a', 2.4); poly([[x + f * 30 - 4, 172 + (n % 3) * 6], [x + f * 30, 158 + (n % 3) * 6], [x + f * 30 + 4, 172 + (n % 3) * 6]], '#c8d0d6'); } for (let n = 0; n < 40; n++) bush(-160 + n * 19, 284 + RN[n] * 10, 0.8, n % 2 ? '#2f4a50' : '#37545a'); night(0.12); }); };

  const DEB = (t, x0, x1, y, dens = 60, k = 1) => span(x0, x1, dens, (x, n) => put(x + RN[n + 20] * 20, y + RN[n + 50] * 14, k, () => { const q = n % 5; if (q === 0) { poly([[-18, 2], [-10, -7], [8, -6], [20, 3], [4, 6]], t('#b8433a')); limb([[-14, 2], [14, 4]], t('#f0c46a'), 1.6); } else if (q === 1) { limb([[-24, 0], [22, -3]], t('#8a6442'), 3); poly([[20, -7], [34, -4], [21, 1]], t('#c8d0d6')); } else if (q === 2) { oval(0, 0, 15, 6, t('#8a5a34')); oval(0, -1.5, 11, 4, t('#c98a4a')); oval(0, -2, 3, 1.6, t('#f0b451')); } else if (q === 3) { poly([[-13, 3], [-8, -8], [10, -7], [13, 3]], t('#3f7f8a')); } else { S.bow(0, 0, 44, 0.12); } }));
  const ride = ({ s, now, p, B }) => {
    const hm = B.p.home, v = cam(p, now), tm = hm ? 'day' : 'night', t = tone(tm), f = hm ? -1 : 1, X = hm ? lerp(330, 130, s / 6) : lerp(-10, 230, s / 7); G.hills(v, now, { time: hm ? 'dawn' : 'night', village: 0 });
    lens(v, 1, () => { const tt = tone(hm ? 'dawn' : 'night'); poly([[-1600, 226], [2000, 226], [2000, 256], [-1600, 256]], tt('#dcc393')); if (!hm) { box(-240, 60, 170, 180, tt('#dcc7a0')); G.merlons(-244, -66, 60, 1.1, tt('#dcc7a0')); box(-136, 128, 50, 112, '#ffcf82'); glow(-110, 190, 80, 0.5); }
      for (const [dx, dy] of [[-96, -8], [0, 6]]) { const x = X + dx * f; G.chariot(x, 242 + dy, 0.74, now, { face: f, c: '#7c4a8c', horse: hm ? '#8a6a54' : '#5d5468', rider: () => person('northguard', 0, 0, { k: 0.95, h1: [24, -42] }) }); put(x, 242 + dy, 0.74, () => { for (let n = 0; n < 4; n++) limb([[70 + n * 7, -46], [71 + n * 7, -34]], 'rgba(30,20,24,.45)', 1.5); }, 0, f); } // 瘦马的肋骨
      if (hm) DEB(tt, -400, 800, 262, 74); S.dust(250, now, 0.12); });
  };
  const jordan = ({ s, now, p }) => { const v = cam(p, now), t = tone('dawn'); S.sky('dawn', v, now, { sun: [310, 122, 16], hills: ['#a8909a', '#8c7f7c'], y: 172 }); lens(v, 0.8, () => { box(-1600, 178, 3600, 900, t('#93a765')); poly([[250, 190], [1900, 184], [1900, 240], [216, 236]], '#7fa8b8'); for (let n = 0; n < 14; n++) limb([[300 + n * 40, 194 + (n % 4) * 9], [326 + n * 40, 194 + (n % 4) * 9]], 'rgba(255,240,220,.6)', 1.8); span(-600, 230, 40, (x, n) => bush(x + RN[n] * 14, 188, 0.6, t('#6b8a54'))); span(260, 1000, 40, (x, n) => bush(x, 186, 0.5, t('#6b8a54'))); });
    lens(v, 1, () => { box(-1600, 234, 3600, 1100, t('#b5a46c')); poly([[-1600, 238], [210, 236], [250, 252], [200, 270], [-1600, 276]], t('#dcc393')); const e = cl(s / 3), x = lerp(-40, 130, ease(e)); G.chariot(x - 110, 246, 0.72, now, { go: e < 1 ? 1 : 0, c: '#7c4a8c', horse: '#8a6a54', rider: () => person('northguard', 0, 0, { k: 0.95, h1: [24, -42] }) }); G.chariot(x, 256, 0.78, now, { go: e < 1 ? 1 : 0, c: '#7c4a8c', horse: '#8a6a54', rider: () => person('northguard', 0, 0, { k: 0.95, h1: [18, -92] }) }); DEB(t, -420, 260, 270, 66); DEB(t, 300, 420, 252, 60, 0.8); }); };
  const litter = ({ s, now, p }) => { const v = cam({ ...p, cx: p.cx - 60 + s * 16 }, now); G.hills(v, now, { time: 'dawn', village: 0 }); const t = tone('dawn'); lens(v, 1, () => { poly([[-1600, 212], [2000, 208], [2000, 300], [-1600, 310]], t('#dcc393')); for (let n = 0; n < 26; n++) box(-400 + n * 42, 226 + RN[n] * 60, 14, 2.4, t('#c0a572'), 1);
      poly([[96, 246], [116, 218], [150, 214], [186, 224], [204, 244], [176, 254], [150, 246], [128, 256]], '#b8433a'); poly([[116, 218], [150, 214], [160, 228], [128, 234]], '#cf5a4c'); limb([[98, 246], [128, 255], [150, 245], [176, 253], [203, 243]], '#f0c46a', 3); S.bow(250, 244, 78, -0.16); put(318, 246, 1, () => { oval(0, 0, 17, 6, '#7a4a2c'); oval(1, -3, 12, 4, '#4a2c1c'); limb([[-8, -2], [2, -13], [12, -3]], '#a8703c', 3.4); }, 0.1); DEB(t, -420, 40, 236, 90, 1.2); DEB(t, 380, 900, 236, 90, 1.2); }); };

  const folk = ['man', 'woman', 'servant', 'woman2', 'man2', 'elder', 'brother', 'child', 'orpah', 'brother2'];
  const pour = ({ s, now, p }) => { const v = cam(p, now); G.gate(v, now, { time: 'dawn', open: 1 }); lens(v, 1, () => { for (let n = 0; n < 16; n++) { const u = frac(n / 16 + now * 0.075), side = n % 2 ? 1 : -1, x = 230 + side * u * u * 330 + (RN[n] - 0.5) * 40 * (1 - u), y = 236 + u * 34; person(folk[n % 10], x, y, { k: 0.72 + u * 0.42, face: side, step: now * 9 + n, lean: 0.18, h1: n % 3 ? null : [28, -66], a: 1 }); } }); };
  const haul = ({ s, now, p }) => { const v = cam(p, now); S.sky('dawn', v, now, { sun: [320, 100, 16], hills: ['#a8909a', '#8c7f7c'], y: 178 }); const t = tone('dawn'); lens(v, 0.65, () => { box(-1600, 182, 3600, 900, t('#b89c68')); FIRES(192, 24, now, t, 0); for (let n = 0; n < 40; n++) { const x = -260 + n * 20 + Math.sin(now * 0.8 + n) * 8, y = 200 + RN[n] * 24; box(x - 2, y - 11, 4, 11, ['#d8c9a8', '#a86a7a', '#5a8a94'][n % 3], 2); oval(x, y - 13, 2.4, 2.6, '#8f5c3c'); } }); lens(v, 1, () => { box(-1600, 232, 3600, 1100, t('#c8ac7c')); tent(330, 240, 1.2, 0, '#5a4450', '#40323c'); sack(262, 246, 1); sack(284, 250, 1.05, '#cdb37c'); for (let n = 0; n < 6; n++) { const x = 440 - frac(n / 6 + now * 0.05) * 620, y = 252 + (n % 2) * 8; person(folk[(n * 3) % 10], x, y, { face: -1, step: now * 5 + n, lean: 0.25, h1: [6, -88], h2: [-2, -86] }); sack(x + 12, y - 74, 1, n % 2 ? '#d9c08c' : '#cdb37c'); } }); };
  const market = ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { for (let n = 0; n < 5; n++) person(folk[(n * 3 + 1) % 10], 200 + n * 15, 238, { k: 0.8, face: n % 2 ? 1 : -1, step: now * 4 + n }); G.players(B.p, s, now, { only: ['sell', 'officer'] }); limb([[330, 246], [330, 134]], '#8a5a34', 3.4); poly([[325, 136], [330, 118], [335, 136]], '#c8d0d6');
      for (const [x, c] of [[118, '#fbf5e6'], [152, '#e0b85c']]) { oval(x, 258, 18, 5, '#8a5a34'); poly([[x - 18, 248], [x + 18, 248], [x + 14, 260], [x - 14, 260]], '#b58a56'); poly([[x - 16, 249], [x, 232], [x + 16, 249]], c); } sack(38, 250, 1.1); sack(14, 254, 1, '#cdb37c'); limb([[134, 226], [134, 202]], '#8a6a3a', 3); limb([[116, 206], [152, 200]], '#a8843f', 3); for (const [x, y] of [[116, 206], [152, 200]]) { limb([[x - 7, y + 14], [x, y], [x + 7, y + 14]], '#a8843f', 1.2); oval(x, y + 15, 9, 2.6, '#a8843f'); } oval(152, 213, 3.4, 2.2, '#eef3f6'); poly([[108, 220], [116, 212], [124, 220]], '#fbf5e6');
      G.players(B.p, s, now, { skip: ['sell', 'officer'] }); }); };
  const flour = ({ s, now, p }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { person('officer', 268, 246, { face: -1, nod: 0.4 }); limb([[292, 248], [292, 134]], '#8a5a34', 3.4); const x = lerp(90, 210, ease(cl(s / 5))); person('man', x, 252, { face: -1 * -1, step: s < 5 ? now * 4 : null, lean: 0.2, h1: [6, -88], h2: [-2, -86] }); sack(x - 13, 252 - 74, 1.15, '#d9c08c'); oval(x - 27, 179, 4, 3, '#fffaf0'); const n = Math.floor(cl(s / 5) * 22); for (let q = 0; q < n; q++) oval(56 + q * 6 + RN[q] * 4, 254 + RN[q + 30] * 5, 5 + RN[q + 9] * 4, 2.2, '#fffaf0'); for (let q = 0; q < 6; q++) { const u = frac(now * 1.4 + q / 6); oval(x - 28 + RN[q] * 3, 178 + u * 76, 1.8, 2.4, '#fffaf0'); } if (s > 3.6) for (let q = 0; q < 5; q++) oval(214 + q * 7, 251 + RN[q] * 4, 6 * ramp(s, 3.6, 5), 2.2, '#fffaf0'); }); };
  const crush = ({ s, now, p }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const C = []; for (let n = 0; n < 17; n++) { const r = Math.floor(n / 6), x = 140 + (n % 6) * 34 + (r % 2) * 14, y = 234 + r * 13; C.push([x + Math.sin(now * 2 + n) * 3 + (x < 230 ? 1 : -1) * p.full * 5, y, n]); } let done = 0; for (const [x, y, n] of C) { if (!done && y > 245) { done = 1; person('officer', 232, 243, { face: -1, k: 1.06, h1: [26, -98 + Math.sin(now * 5) * 3], h2: [-20, -96 + Math.sin(now * 5 + 1) * 3], nod: -0.1 }); } person(folk[n % 10], x + (Math.abs(x - 232) < 16 && y > 245 ? 26 : 0), y + 4, { k: 0.9, face: n % 3 ? 1 : -1, step: now * 5 + n, h1: n % 4 === 1 ? [6, -88] : null }); if (n % 4 === 1) sack(x - (n % 3 ? 11 : -11), y - 62, 0.9); } }); };
  const after2 = ({ s, now, p }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { for (let q = 0; q < 40; q++) oval(140 + RN[q] * 180, 246 + RN[q + 50] * 26, 6 + RN[q + 9] * 7, 2.6, '#fffaf0'); limb([[172, 262], [282, 250]], '#8a5a34', 3.6); poly([[280, 245], [298, 248], [281, 255]], '#c8d0d6'); put(228, 262, 1.25, () => { oval(4, 3, 26, 4, 'rgba(80,60,40,.3)'); oval(0, -5, 17, 8, '#3f7f9a', -0.12); oval(-4, -10, 11, 6, '#5a9ab4', -0.2); poly([[12, -4], [36, 0], [40, 6], [16, 3]], '#3f7f9a'); limb([[-13, -4], [14, -8]], '#e0b060', 2.4); }); for (let n = 0; n < 7; n++) put(120 + n * 37, 272 + (n % 2) * 6, 1, () => { oval(0, 0, 5, 2.4, 'rgba(120,90,60,.4)'); oval(8, -4, 5, 2.4, 'rgba(120,90,60,.4)'); }); }); };
  const smoke = ({ now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 120, 18], hills: ['#7f4d68', '#64405f'], y: 150 }); const t = tone('dusk'); lens(v, 1, () => { box(-1600, 168, 3600, 1100, t('#a98f68')); for (let r = 0; r < 4; r++) for (let n = -7; n < 15; n++) { const x = n * 58 + (r % 2) * 26, y = 184 + r * 32, i = r * 22 + n + 7; if (RN[i] > 0.3) for (let q = 0; q < 5; q++) { const a = y - 40 - q * 15, w = (u) => Math.sin(now * 0.9 + i + u * 1.1) * (2 + u * 1.6) + u * 4; limb([[x + 6 + w(q), a], [x + 6 + w(q + 0.5), a - 8], [x + 6 + w(q + 1), a - 15]], `rgba(250,232,220,${0.55 - q * 0.1})`, 5 + q * 2.2); } G.block(x, y, 1 + r * 0.17, { w: 44, h: 32, t, lit: RN[i + 90] > 0.3 ? 1 : 0 }); } }); };
  const way = ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 1, dry: 0.4 }); const t = tone('dawn'); lens(v, 1, () => { poly([[-1600, 232], [2000, 232], [2000, 262], [-1600, 262]], t('#dcc393')); const x = lerp(400, 270, cl(s / 8)); S.donkey(x + 40, 250, 1.05, now, { face: -1, load: 1, go: s < 8 ? 1 : 0 }); G.players(B.p, s, now); }); };

  return paint({ eve: room, eve2: room, gate, plain, edge, hear, inside, dig, far, back, gate2: gate, relay, palace, fear, ride, jordan, litter, pour, haul, market, flour, crush, after: after2, smoke, way });
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
