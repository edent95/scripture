// 《马可福音》第 13 章，「讲成故事」的写法：四个打鱼的人坐在橄榄山上，想问出一个日子，得到的是一句「要醒着」。
// 山上那一幕反复回来：夕阳、天黑、星星、灯火。耶稣只画成一团光（X.jesus），天使也只画光。
// 布景与人物在 gospel-stage.js、acts-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LIGHT, gospelStage } from './gospel-stage.js';

const HILLTOP = { cx: 200, cy: 146, z: 1, m: 0 };
const START = {
  gate: { cx: 200, cy: 130, z: 0.9 }, wall: { cx: 200, cy: 130, z: 0.8, m: 0 }, fall: { cx: 200, cy: 120, z: 0.9 }, dusk: HILLTOP, late: HILLTOP, night: HILLTOP, end: HILLTOP,
  fork: { cx: 200, cy: 146, z: 1 }, war: { cx: 200, cy: 140, z: 1.2 }, crack: { cx: 200, cy: 150, z: 1.1 }, gov: { cx: 200, cy: 146, z: 1, m: 0 }, ship: { cx: 200, cy: 140, z: 1.2 },
  roof: { cx: 220, cy: 110, z: 1 }, field: { cx: 200, cy: 146, z: 1 }, rain: { cx: 200, cy: 146, z: 1 }, shout: { cx: 200, cy: 146, z: 1 }, dark: { cx: 200, cy: 130, z: 0.9 }, cloud: { cx: 200, cy: 146, z: 1.2 }, gather: { cx: 200, cy: 130, z: 1.2 },
  twig: { cx: 200, cy: 140, z: 0.9, o: 0 }, leave: { cx: 200, cy: 146, z: 1 }, porch: { cx: 200, cy: 146, z: 1.2 }, porchB: { cx: 200, cy: 146, z: 1.2 }, porchC: { cx: 200, cy: 146, z: 1.2, open: 0 }, back: { cx: 220, cy: 146, z: 1.4 },
};
export const BEATS = chain(START, [
  ['一个门徒走几步就停下来', 'gate', 8, { cx: 200, cy: 146, z: 1.1 }],
  ['有一条渔船那么长', 'wall', 8, { cx: 210, cy: 146, z: 1.05 }],
  ['没有一块石头会留在另一块石头上', 'fall', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['那个门徒的手还贴在墙上', 'wall', 7, { m: 1, cx: 150, cy: 166, z: 2.3 }],
  ['他们出了城，走上橄榄山', 'dusk', 9, { cx: 200, cy: 140, z: 0.9 }],
  ['请告诉我们，这些事什么时候发生', 'dusk', 8, { m: 1, cx: 214, cy: 176, z: 1.6 }],
  ['彼得要的是一个日子', 'dusk', 7, { m: 2, cx: 176, cy: 184, z: 2 }],
  ['会有许多人冒他的名来', 'fork', 8, { cx: 200, cy: 152, z: 1.15 }],
  ['还会听到打仗', 'war', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['各处会有地震', 'crack', 8, { cx: 200, cy: 166, z: 1.35 }],
  ['然后他说到了他们自己', 'gov', 8, { cx: 214, cy: 146, z: 1.05 }],
  ['他只会撒网、补网', 'dusk', 6, { m: 3, cx: 138, cy: 208, z: 2.9 }],
  ['不要事先担心该说什么', 'gov', 8, { m: 1, cx: 146, cy: 146, z: 1.6 }],
  ['福音必须先传给所有的民族', 'ship', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['下面这一句最难听进去', 'late', 7, { cx: 210, cy: 164, z: 1.25 }],
  ['正好是两对亲兄弟', 'late', 9, { m: 1, cx: 112, cy: 190, z: 2.1 }],
  ['但是坚持到底的人必定得救', 'late', 6, { m: 2, cx: 216, cy: 174, z: 1.7 }],
  ['在屋顶上的，不要下来', 'roof', 8, { cx: 372, cy: 112, z: 1 }],
  ['在田里的，也不要回去拿外衣', 'field', 9, { cx: 214, cy: 158, z: 1.2 }],
  ['怀着孩子的、抱着孩子的', 'rain', 9, { cx: 200, cy: 156, z: 1.25 }],
  ['那时又会有人喊', 'shout', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['太阳落下去了', 'dark', 9, { cx: 200, cy: 136, z: 1 }],
  ['四个人都抬起头', 'night', 8, { cx: 200, cy: 110, z: 0.8 }],
  ['那时人们要看见人子', 'cloud', 8, { cx: 200, cy: 136, z: 0.9 }],
  ['他要派出天使', 'gather', 9, { cx: 200, cy: 140, z: 0.9 }],
  ['山坡上就长着无花果树', 'twig', 9, { o: 1, cx: 200, cy: 140, z: 1.25 }],
  ['这一代人还没有过去', 'night', 8, { m: 1, cx: 250, cy: 170, z: 1.6 }],
  ['彼得还在等那个日子', 'night', 6, { m: 2, cx: 164, cy: 186, z: 2.3 }],
  ['至于那日子、那时刻', 'night', 8, { m: 1, cx: 214, cy: 150, z: 1.05 }],
  ['有一个人出远门', 'leave', 9, { cx: 246, cy: 150, z: 1.05 }],
  ['看门的点上灯', 'porch', 7, { cx: 168, cy: 168, z: 1.7 }],
  ['半夜，别的窗子都黑了', 'porchB', 8, { cx: 190, cy: 160, z: 1.4 }],
  ['鸡叫了', 'porchC', 9, { open: 1, cx: 214, cy: 146, z: 1.1 }],
  ['免得他忽然回来', 'back', 7, { cx: 230, cy: 156, z: 1.15 }],
  ['山上全黑了', 'end', 8, { cx: 200, cy: 136, z: 0.85 }],
  ['彼得揉了揉眼睛', 'end', 8, { m: 1, cx: 150, cy: 190, z: 2.3 }],
]);

/** 第 11–13 章共用的姿势和小零件（每一章各带一份，不互相 import） */
const props = (K, S, X) => {
  const { g } = K, { A, tone } = X, { person, poly, limb, box, oval, put, lens, sky, glow, ridge, flat, rock } = S;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  /** 站着的人，脚下带影子 */
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  /** 盘腿坐在地上 */
  const sitting = (who, x, y, o = {}) => { oval(x, y + 1, 26 * (o.k ?? 1), 4, 'rgba(40,24,30,.2)'); person(who, x, y, { sit: 1, seat: 12, legs: 'cross', h1: [19, -22], h2: [13, -20], ...o }); };
  /** 跪着：小腿拖在后面 */
  const kneel = (who, x, y, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; oval(x - 6 * f, y + 1, 26 * k, 4, 'rgba(40,24,30,.2)'); limb([[x + 2 * f * k, y - 5 * k], [x - 21 * f * k, y - 4 * k]], o.shin ?? '#8a6a4a', 9 * k); g.save(); g.beginPath(); g.rect(x - 300, y - 400, 600, 400); g.clip(); person(who, x, y + 24 * k, { ...o, h1: o.h1 && [o.h1[0], o.h1[1] - 24], h2: o.h2 && [o.h2[0], o.h2[1] - 24] }); g.restore(); };
  /** 俯伏：d 0 坐着 → 1 脸到地 */
  const bowed = (who, x, y, d, o = {}) => { const f = o.face ?? 1; oval(x + 10 * f, y + 1, 42, 4, 'rgba(40,24,30,.2)'); if (o.robe) { limb([[x - 26 * f, y - 4], [x - 33 * f, y - 4]], '#8a5636', 6); limb([[x - 6 * f, y - 12], [x + 13 * f, y - 7], [x - 22 * f, y - 6]], o.robe, 12); } person(who, x, y, { sit: 1, seat: lerp(9, 17, d), legs: 'cross', lean: lerp(0.1, 1.5, d), nod: lerp(0.02, 0.7, d), h1: [lerp(18, 53, d), lerp(-22, -3, d)], h2: [lerp(12, 48, d), lerp(-18, -2, d)], ...o }); };
  /** 躺在床上，头在左边；up 0 躺平 → 1 坐起来；下半身盖着被子 */
  const inBed = (who, x, y, up, c, d, now, o = {}) => { person(who, x, y, { sit: 1, seat: 9, lean: lerp(-1.42, 0.02, up), nod: lerp(0.1, -0.06, up), h1: [lerp(8, 26, up), lerp(-17, -20, up)], h2: [lerp(4, 20, up), lerp(-14, -18, up)], breath: br(now) * 0.8, ...o }); const k = o.k ?? 1; put(x, y, k, () => { g.beginPath(); g.moveTo(-14, 4); g.quadraticCurveTo(-14, -19, 4, -21); g.quadraticCurveTo(24, -26, 44, -16); g.quadraticCurveTo(66, -15, 72, 4); g.closePath(); g.fillStyle = c; g.fill(); limb([[-8, -15], [5, -19]], d, 3); limb([[22, -18], [16, -2]], d, 2); limb([[46, -12], [42, -2]], d, 2); }); };
  /** 走到 to 之前脚在动，到了就停 */
  const pace = (at, to, now, v = 5) => (Math.abs(at - to) > 0.012 ? now * v : null);
  /** 一群站着看的人（大人），脸朝 face */
  const row = (list, y, now, o = {}) => list.forEach(([who, x, f = 1, q = {}], n) => P(who, x, y + (n % 2) * 3, { face: f, breath: br(now, n), ...o, ...q }));
  /** 无花果的一片叶子，叶柄在 (x, y)，朝 rot 长 */
  const leaf = (x, y, k, rot = 0, c = '#5f8f4a', d = '#3f6b38') => put(x, y, k, () => { limb([[0, 0], [0, -7]], d, 1.6); for (const [u, w, a, b] of [[-6, -11, 4.6, 7], [6, -11, 4.6, 7], [0, -17, 5.4, 10], [0, -9, 7, 5]]) oval(u, w, a, b, c, u * 0.09); limb([[0, -5], [0, -23]], d, 1); limb([[0, -8], [-7, -14]], d, 0.9); limb([[0, -8], [7, -14]], d, 0.9); }, rot);
  /** 一棵无花果树，树根在 (x, y)；dry 1 干枯，叶子卷着、掉在地上 */
  const fig = (x, y, k, now, { dry = 0, time = 'day' } = {}) => put(x, y, k, () => {
    const t = tone(dry ? '#8f8478' : '#8a7a66', time), d = tone(dry ? '#6d635a' : '#6a5c4c', time);
    for (const f of [-1, 1]) limb([[0, -4], [f * 20, 2], [f * 32, 5]], t, 6); limb([[2, 0], [-2, -30], [3, -52]], t, 15); limb([[5, 0], [2, -30], [6, -50]], d, 4);
    const B = [[-46, -84], [-26, -112], [2, -122], [30, -110], [50, -80], [-58, -58], [60, -56]]; for (const [u, w] of B) limb([[2, -44], [u * 0.45, w * 0.72], [u, w]], t, 5);
    if (!dry) for (const [u, w, r] of [[-44, -74, 27], [44, -74, 28], [-20, -100, 29], [22, -100, 29], [0, -76, 30], [0, -118, 22]]) oval(u, w, r * 1.1, r * 0.86, tone('#3f6b38', time));
    for (let n = 0; n < (dry ? 34 : 74); n++) { const b = B[n % 7], r = dry ? 9 : 25, u = b[0] * (dry ? 0.96 : 0.84) + (RN[n + 11] - 0.5) * r * 2, w = b[1] + (RN[n + 91] - 0.5) * r * 1.7 + 4, sw = Math.sin(now * 1.1 + n) * 0.08; leaf(u, w, dry ? 0.42 : 0.64 + RN[n + 171] * 0.2, dry ? 2.8 + (RN[n + 31] - 0.5) : (RN[n + 31] - 0.5) * 2 + sw, tone(dry ? (n % 2 ? '#a3815a' : '#8a6a48') : ['#5f8f4a', '#74a457', '#4f7f42'][n % 3], time), tone(dry ? '#6d5138' : '#3a6233', time)); }
    if (dry) for (let n = 0; n < 16; n++) leaf(-62 + RN[n + 210] * 130, 5 + RN[n + 230] * 10, 0.4, 1.2 + RN[n + 240], tone('#96744e', time), tone('#6d5138', time));
  });
  /** 橄榄山上：山谷对面是城和圣殿。人站 y = 246；lit 对面的灯火 */
  const mount = (v, now, { time = 'day', lit = 0, sun = [330, 16, 15], rocks = 1, tx = 200 } = {}) => {
    sky(time, v, now, { sun, hills: [tone('#a89a8c', time), tone('#96826e', time)], y: 164 });
    lens(v, 0.34, () => { box(-1500, 160, 3400, 600, tone('#bfa57c', time)); for (let n = -16; n < 24; n++) if (Math.abs(n * 54 + 25 - tx) > 180) A.block(n * 54, 168, 50, 20 + RN[n + 40] * 20, { time, lit: lit * (n % 3 ? 0.9 : 0.1), dome: n % 4 === 0, seed: n + 20 }); A.holy(tx, 160, 1.02, time); box(-1500, 160, 3400, 26, tone('#d6bf97', time)); for (let n = -46; n < 60; n++) box(n * 32, 154, 18, 8, tone('#d6bf97', time)); for (let n = -30; n < 40; n++) box(n * 48 + 6, 168 + (n % 2) * 6, 22, 2.4, tone('#b39c74', time)); if (lit > 0.02) for (const d of [-72, -30, 36, 82]) { const u = tx + d; oval(u, 151, 2, 2.6, `rgba(255,206,126,${lit})`); glow(u, 151, 16, 0.6 * lit); } });
    lens(v, 0.6, () => { box(-1500, 196, 3400, 700, tone('#9a9a62', time)); ridge(204, 10, tone('#a8a86c', time), 0.012, 3); for (const [x, k] of [[-330, 0.6], [-190, 0.5], [-60, 0.62], [40, 0.5], [352, 0.62], [460, 0.5], [600, 0.6], [760, 0.55]]) X.olive(x, 214, k, now, time); });
    lens(v, 1, () => { const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 233 + Math.sin(x * 0.013) * 3]); q.push([1900, 1300]); poly(q, tone('#b3ae6a', time)); for (let n = 0; n < 80; n++) { const x = -640 + RN[n] * 1640, y = 238 + RN[n + 100] * 56; limb([[x, y], [x + Math.sin(now * 1.2 + n) * 1.3, y - 6 - RN[n + 50] * 4]], tone(n % 2 ? '#8f9450' : '#cbc67e', time), 1.7); if (n % 5 === 0) oval(x + 4, y - 7, 2.2, 2.2, tone('#d9503f', time)); } if (rocks) { rock(-36, 250, 1.1, tone('#b0a08a', time), tone('#8f806c', time)); rock(436, 252, 1.3, tone('#b0a08a', time), tone('#8f806c', time)); } });
  };
  /** 带叶的枝子，拿的地方在 (x, y) */
  const twig = (x, y, k, rot, c = '#5f8f4a', c2 = '#7aa65c') => put(x, y, k, () => { limb([[0, 6], [0, -40]], '#7a5f3c', 2.6); for (let n = 0; n < 6; n++) for (const f of [-1, 1]) oval(f * 7, -8 - n * 6.4, 8, 3.2, n % 2 ? c : c2, f * -0.6); oval(0, -46, 3.4, 8, c); }, rot);
  /** 飞着的鸽子，头朝右 */
  const bird = (x, y, k, now, n = 0, f = 1) => put(x, y, k, () => { const w = Math.sin(now * 9 + n) * 13; poly([[-12, 0], [-25, -5], [-23, 4]], '#e6ded0'); poly([[-4, -2], [-13, -6 - w * 1.2], [-2, -10 - w * 1.6], [7, -2]], '#e0d6c4'); oval(0, 0, 13, 6, '#fffaf0'); oval(12, -4, 5, 4.4, '#fffaf0'); poly([[16, -5], [21, -3], [16, -2]], '#d99a4a'); poly([[-5, -1], [-16, -8 - w * 1.7], [-3, -12 - w * 2], [6, 0]], '#ffffff'); }, 0, f);
  return { bird, leaf, fig, mount, twig, br, P, sitting, kneel, bowed, inBed, pace, row };
};

const sets = (K) => {
  const { g } = K, dye = (from, c, d, more = {}) => ({ ...FOLK[from], ...GOSPEL_FOLK[from], top: c, cloth: c, shade: d, ...more });
  const S = bibleStage(K, { ...GOSPEL_FOLK, owner: dye('zebedee', '#3f7a6a', '#2d5d50', { sash: '#e9c27a' }), keeper: dye('bearer4', '#a8783f', '#83592c', { gown: 1, wrap: '#e6dcc4', band: '#83592c' }), falsep: dye('rich', '#d9b04a', '#b08a30', { sash: '#8f2f3f', turban: undefined }) });
  const X = gospelStage(S, K), { A, tone } = X, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, wash, blaze, oil, ridge, stars } = S;
  const { br, P, sitting, row, leaf, fig, mount } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim };
  /** 圣殿的墙：一块块大石头，四边凿过 */
  const bigWall = (now, seed = 0) => { box(-1600, -900, 3600, 1140, '#d9c49a'); for (let r = 0; r < 5; r++) for (let n = -5; n < 9; n++) { const x = n * 214 + (r % 2) * 100 - 96, y = 242 - (r + 1) * 68; box(x + 2, y + 2, 210, 64, ['#d2bb8e', '#dcc79c', '#cbb285'][((n * 3 + r + seed) % 3 + 3) % 3], 2); box(x + 11, y + 10, 192, 48, ['#dfcba2', '#e6d4ae', '#d8c195'][((n * 3 + r + seed) % 3 + 3) % 3], 2); limb([[x + 2, y + 66], [x + 212, y + 66]], '#a08a62', 2); limb([[x + 212, y + 2], [x + 212, y + 66]], '#a08a62', 2); for (let q = 0; q < 4; q++) box(x + 22 + RN[(q + n * 4 + r * 9 + 80) % 500] * 150, y + 18 + RN[(q + n * 5 + r * 7 + 180) % 500] * 32, 13, 2.2, 'rgba(120,92,56,.2)'); } };
  /** 山上坐着的五个：光在右边，四个人面对它 */
  const four = (now, o = {}) => {
    const f = o.face ?? {}; X.jesus(268, 246, now, { h: LIGHT.sit + 8, bright: o.bright ?? 1.1 });
    sitting('andrew', 88, 250, { breath: br(now, 1), ...RIM, ...f.andrew }); sitting('peter', 138, 256, { breath: br(now), ...RIM, ...f.peter }); sitting('james', 334, 254, { face: -1, breath: br(now, 2), ...RIM, ...f.james }); sitting('john', 382, 249, { face: -1, breath: br(now, 3), ...RIM, ...f.john });
  };
  /** 看门人的院子：右边大门 x = 262，里头一间屋子，窗子 lit；open 门开多少 */
  const yard = (v, now, time, lit, open) => {
    sky(time, v, now, { sun: time === 'night' ? [330, 26, 13] : time === 'day' ? [330, 16, 15] : [300, 146, 20], hills: [tone('#a89a8c', time), tone('#96826e', time)], y: 186 }); lens(v, 0.6, () => { flat(202, tone('#a8a266', time)); for (const [x, k] of [[330, 0.6], [440, 0.7], [560, 0.6]]) X.olive(x, 212, k, now, time); });
    lens(v, 1, () => { box(-420, 60, 440, 180, tone('#d8c29a', time)); box(-430, 50, 462, 13, tone('#b39c74', time), 2); for (let n = 0; n < 6; n++) { const x = -330 + n * 60; box(x, 96, 24, 32, X.mix(tone('#4a352e', time), '#ffcb78', lit), 3); if (lit > 0.1) glow(x + 12, 112, 34, 0.4 * lit); } box(20, 150, 1500, 90, tone('#cdb488', time)); box(20, 142, 1500, 11, tone('#b09a72', time), 2); for (let n = 0; n < 40; n++) box(30 + RN[n] * 900, 162 + RN[n + 40] * 66, 16, 2.4, 'rgba(100,72,46,.22)');
      g.save(); g.beginPath(); g.rect(232, 122, 60, 118); g.clip(); box(232, 122, 60, 118, time === 'night' ? '#1c2350' : time === 'dawn' ? '#f0b088' : time === 'day' ? '#a8d0d4' : '#c9685a'); box(232, 200, 60, 60, tone('#a8a266', time)); poly([[256, 200], [268, 200], [300, 244], [224, 244]], tone('#dcc294', time)); g.restore();
      const w = 60 * (1 - open * 0.86); box(232, 122, w, 118, tone('#8a5d3f', time)); for (let n = 1; n < 5; n++) limb([[232 + (w * n) / 5, 124], [232 + (w * n) / 5, 238]], tone('#64402a', time), 1.6); for (const x of [222, 292]) box(x, 112, 12, 128, tone('#e0cca4', time), 2); box(214, 104, 98, 12, tone('#b39c74', time), 2);
      flat(236, tone('#c2a87c', time)); limb([[-1600, 237], [1900, 237]], tone('#a48c60', time), 2.4); for (let n = -14; n < 22; n++) limb([[n * 80, 240], [(n * 80 - 200) * 1.7 + 200, 340]], 'rgba(80,50,40,.14)', 1.5); });
  };
  const lampOn = (x, y, now) => { box(x - 9, y - 34, 18, 34, '#8a6a50', 2); oil(x, y - 35, 1.1, now, 1); };

  return {
    gate({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur) * 40, st = s < B.dur - 0.05 ? now * 3.6 : null; A.gate(v, now, {}); lens(v, 1, () => { X.jesus(286 + u, 250, now, { lean: 0.1 }); P('peter', 334 + u, 254, { step: st, breath: br(now) }); P('john', 236 + u * 0.8, 252, { step: st && st + 1 }); P('jamesalph', 128, 254, { nod: -0.4, h1: [24, -84], breath: br(now, 1) }); P('levi', 176 + u * 0.5, 249, { step: st && st + 2 }); });
    },
    /** 大石头。m 0 旁边淡淡一条渔船比长短、1 手贴在墙上 */
    wall({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; lens(v, 1, () => { bigWall(now); A.paving(238, '#cdb58c', 'day', 90); poly([[-1600, -900], [-60, -900], [40, 238], [-1600, 238]], 'rgba(90,56,60,.14)'); if (!m) fade(0.55 * cl((s - 1.2) / 1.6), () => X.boat(226, 218, 0.7, { now })); P('jamesalph', m ? 122 : 74, 252, { h1: [28, -72], h2: m ? null : [22, -58], nod: m ? 0 : -0.24, breath: br(now), ...(m ? RIM : {}) }); if (m) X.jesus(250, 250, now, {}); });
    },
    /** 将来：一块压着一块的石头都散在地上 */
    fall({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 146, 20], hills: ['#7f6276', '#6a5066'], y: 184 }); lens(v, 0.6, () => { flat(200, '#8a6a60'); for (let n = 0; n < 26; n++) put(-420 + n * 44, 214 - RN[n] * 10, 1, () => box(-16, -14, 34, 18, n % 2 ? '#a5806a' : '#93705e', 2), (RN[n + 60] - 0.5) * 1.1); });
      lens(v, 1, () => { flat(228, '#a07c62'); for (let n = 0; n < 22; n++) { const x = -330 + n * 48 + RN[n] * 20, y = 240 + RN[n + 30] * 22 - (n % 5 === 2 ? 26 : 0); put(x, y, 0.8 + RN[n + 90] * 0.5, () => { box(-34, -30, 70, 32, n % 2 ? '#c9a582' : '#b8937a', 2); box(-26, -23, 54, 18, n % 2 ? '#d6b491' : '#c5a187', 2); box(-34, -2, 70, 4, '#7f5c50'); }, (RN[n + 60] - 0.5) * 0.9); } for (let n = 0; n < 26; n++) limb([[-300 + n * 32, 262], [-300 + n * 32 + Math.sin(now + n) * 3, 246 - (n % 3) * 5]], '#7f7a4a', 2); }); lens(v, 1, () => S.dust(222, now, 0.1));
    },
    /** 橄榄山，夕阳。m 0 坐下来、1 问、2 彼得、3 他的手 */
    dusk({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; mount(v, now, { time: 'dusk', sun: [60, 146, 20], rocks: 0 }); lens(v, 1, () => four(now, { face: m === 1 ? { peter: { lean: 0.22, h1: [30, -44] }, james: { lean: 0.2, h1: [26, -40] }, andrew: { lean: 0.1 } } : m === 2 ? { peter: { lean: 0.14, h1: [24, -30] } } : m === 3 ? { peter: { nod: 0.42, h1: [27, -34], h2: [22, -30] } } : {} }));
    },
    /** 天色暗下来。m 0 说最难的话、1 两对兄弟（镜头扫过去）、2 坚持到底 */
    late({ s, now, p, B }) {
      const m = B.p.m, v0 = cam(p, now), q = cl((s - 3.2) / 3), v = m === 1 ? { ...v0, cx: v0.cx + (q * q * (3 - 2 * q)) * 246 } : v0; mount(v, now, { time: 'dusk', sun: null, lit: 0.5, rocks: 0 }); A.dim(0.24, '30,20,60'); lens(v, 1, () => four(now, { bright: m === 2 ? 1.45 : 1, face: m < 2 ? { peter: { nod: 0.3 }, andrew: { nod: 0.26 }, james: { nod: 0.3 }, john: { nod: 0.24 } } : { peter: { nod: -0.04 } } }));
    },
    /** 天黑了。m 0 抬头看星、1 光、2 彼得等着 */
    night({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, up = { nod: -0.42 }; mount(v, now, { time: 'night', sun: null, lit: 0.8, rocks: 0 }); lens(v, 0.12, () => stars(1, now + 2)); lens(v, 1, () => four(now, { bright: m === 1 ? 1.25 : 1, face: m ? { peter: { lean: 0.16, h1: [24, -28] } } : { peter: up, andrew: up, james: up, john: up } }));
    },
    /** 最后：m 1 彼得揉眼睛，坐直 */
    end({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = cl((s - 3.6) / 1), r = Math.sin(now * 7) * 1.6; mount(v, now, { time: 'night', sun: null, lit: 1, rocks: 0 }); lens(v, 0.12, () => stars(1, now)); lens(v, 1, () => four(now, { bright: 1.15, face: m ? { peter: { lean: lerp(0.3, -0.04, u), nod: lerp(0.3, -0.06, u), h1: [lerp(24 + r, 19, u), lerp(-58, -22, u)], h2: u > 0.5 ? null : [16, -24] }, andrew: { lean: 0.16, nod: 0.3 } } : { john: { nod: 0.2 }, andrew: { nod: 0.2 } } }));
    },
    /** 岔路口，有人招手，大家跟着走 */
    fork({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur), st = s < B.dur - 0.05 ? now * 4 : null, w = Math.sin(now * 4) * 5; X.desert(v, now, { time: 'day' }); lens(v, 1, () => { poly([[120, 330], [240, 330], [214, 262], [420, 232], [410, 228], [196, 252], [30, 228], [16, 232], [150, 264]], '#ecd3a4'); box(286, 226, 62, 18, '#a5805f', 3); P('falsep', 318, 228, { face: -1, h1: [24, -96 + w], h2: [-18, -84 - w] }); ['woman', 'man2', 'bearer1', 'jairuswife', 'shepherd'].forEach((q, n) => P(q, 40 + n * 38 + u * 44, 250 + (n % 2) * 6, { step: st && st + n, h1: n === 3 ? [24, -74] : null })); P('thomas', 398, 258, { face: 1, breath: br(now) }); }); lens(v, 0.8, () => A.crowd(-240 + u * 60, 120 + u * 60, 234, 16, now, { k: 1, face: 1, seed: 21 }));
    },
    /** 远处打仗的烟，近处听见风声的人 */
    war({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6a4a62', '#573c56'], y: 176 }); lens(v, 0.34, () => { for (const x of [60, 210, 330]) { for (let n = 0; n < 20; n++) { const u = ((now * 0.07 + n / 20 + x * 0.01) % 1 + 1) % 1; oval(x + u * 50 + (RN[n + 40] - 0.5) * 30 * (0.3 + u), 168 - u * 130, 8 + u * 24, 7 + u * 15, `rgba(60,44,62,${0.24 * Math.sin(Math.PI * u)})`); } glow(x, 168, 40, 0.7, '255,140,70'); } box(-1500, 172, 3400, 400, '#5a4256'); });
      lens(v, 0.55, () => { flat(196, '#6d5258'); for (let n = 0; n < 34; n++) { const f = n < 17; S.soldier(f ? -40 + n * 11 + Math.sin(now * 2 + n) : 226 + (n - 17) * 11 + Math.sin(now * 2 + n), 202 + (n % 3) * 4, 1, f ? '#7a3a3a' : '#3f4a6a', '#8f5c3c'); } }); lens(v, 1, () => { flat(236, '#7d6256'); for (let n = 0; n < 40; n++) limb([[-500 + n * 34, 252], [-500 + n * 34 + Math.sin(now + n) * 2, 240 - (n % 3) * 4]], '#93805a', 2); P('zebedee', 92, 254, { h1: [17, -56], breath: br(now) }); P('woman', 130, 252, { h1: [12, -76], breath: br(now, 1) }); P('child', 158, 258, { k: 0.62, face: -1 }); P('man2', 316, 254, { face: -1, h1: [26, -80], breath: br(now, 2) }); });
    },
    /** 裂开的旱地，空的粮袋 */
    crack({ s, now, p }) {
      const v = cam(p, now), q = cl((s - 0.8) / 1.6), sh = s > 0.8 && s < 2.6 ? Math.sin(now * 40) * 1.6 : 0; v.cx += sh; sky('noon', v, now, { sun: [300, 20, 16], hills: ['#b89a86', '#a5805f'], y: 182 }); lens(v, 0.6, () => { flat(202, '#c9a56c'); A.block(-40, 214, 70, 46, { seed: 3, door: 1 }); A.block(320, 214, 80, 50, { seed: 8, door: 1 }); });
      lens(v, 1, () => { flat(230, '#c79f66'); for (let n = 0; n < 40; n++) { const x = -500 + RN[n] * 1400, y = 240 + RN[n + 60] * 54; limb([[x, y], [x + 12, y + 5], [x + 26, y + 2]], '#a07c4c', 1.6); } const Z = [[206, 230], [190, 242], [214, 254], [196, 270], [222, 300], [210, 340]], w = [0, 5, 9, 14, 24, 40]; poly([...Z.map(([x, y], i) => [x - w[i] * q, y]), ...Z.map(([x, y], i) => [x + w[i] * q + (i ? 1 : 0), y]).reverse()], '#3a2420'); for (let n = 0; n < 16; n++) { const x = -40 + n * 30; if (Math.abs(x - 206) < 34) continue; limb([[x, 244 + (n % 3) * 7], [x + 3, 226 + (n % 3) * 7], [x + 11, 230 + (n % 3) * 7]], '#b58f4a', 2); }
        sitting('farmer', 112, 262, { nod: 0.34, h1: [27, -20], h2: [22, -16], breath: br(now) }); poly([[144, 266], [140, 246], [152, 236], [166, 246], [168, 266]], '#b89a68'); oval(153, 239, 9, 4, '#4a3428'); P('woman2', 300, 258, { face: -1, nod: 0.2, h1: [14, -58], breath: br(now, 1) }); P('boy', 332, 262, { k: 0.62, face: -1, nod: 0.1 }); });
    },
    /** 站在总督面前。m 1 上面有光 */
    gov({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.audience(v, now, { guests: 0 }); lens(v, 1, () => { person('pilate', 330, 214, { face: -1, sit: 1, seat: 27, h1: [24, -44], breath: br(now) }); if (m) { S.above(134, 200, 1, now); glow(134, 150, 90, 0.4, '255,244,206'); } P('gsoldier', 66, 246, { breath: br(now, 1) }); limb([[82, 246], [82, 122]], '#8a6a44', 3); P('peter', 134, 248, m ? { nod: -0.1, h1: [28, -78], h2: [22, -62], breath: br(now, 2), rim: 0.6, rimC: '255,244,206' } : { nod: 0.24, h1: [17, -46], h2: [14, -44], breath: br(now, 2) }); if (!m) A.chainOf(148, 203, 152, 205, 5); P('gsoldier', 208, 250, { face: -1, breath: br(now, 3) }); });
    },
    /** 船载着好消息往远处去 */
    ship({ s, now, p, B }) { const v = cam(p, now); A.voyage(v, now, { coast: 0.7, time: 'dawn' }); lens(v, 1, () => { A.bigship(180 + cl(s / B.dur) * 30, 206, 0.92, { now, sail: 1 }); }); A.swell(now, 0, 'dawn'); },
    /** 屋顶上的人，从外面的石阶直接跑 */
    roof({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur), x = lerp(230, 484, u), y = HOUSE.step(x), st = s < B.dur - 0.05 ? now * 8 : null; X.house(v, now, { time: 'dusk', lit: 0.8 }); lens(v, 1, () => { P('bearer2', x, y, { step: st, lean: 0.2, h1: [22, -60], h2: [-10, -56] }); A.matt(170, HOUSE.roof, 0.9, 0, 'dusk'); S.jar(210, HOUSE.roof, 0.7); box(118, 214, 54, 26, '#7a5236', 3); limb([[118, 224], [172, 224]], '#c99a4a', 2.4); });
    },
    /** 田边搭着外衣，人已经跑远了 */
    field({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur), st = s < B.dur - 0.05 ? now * 8 : null; sky('dusk', v, now, { sun: [330, 146, 20], hills: ['#8a6a72', '#75566a'], y: 170 }); lens(v, 0.6, () => { ridge(196, 34, '#8f7a5e', 0.008, 2); flat(212, '#a88a54'); }); lens(v, 0.9, () => S.wheat(-560, 960, 238, 34, now, 9999)); lens(v, 1, () => { flat(240, '#b08f58'); for (let n = 0; n < 26; n++) limb([[-300 + n * 32, 250 + (n % 3) * 9], [-290 + n * 32, 250 + (n % 3) * 9]], '#94743f', 2.4);
        for (const x of [72, 142]) limb([[x, 256], [x, 194]], '#6b4a32', 5); limb([[60, 204], [154, 204]], '#7d5a3e', 4.4); const w = Math.sin(now * 1.6) * 3; poly([[84, 202], [132, 202], [136 + w, 246], [112 + w, 242], [80 + w, 248]], '#a8543a'); poly([[116, 202], [132, 202], [136 + w, 246], [120 + w, 243]], '#823d2a'); limb([[80 + w, 248], [112 + w, 242], [136 + w, 246]], '#e8cf9a', 1.8); limb([[166, 262], [206, 252]], '#6b4a32', 3.4); limb([[204, 256], [214, 246]], '#8f979e', 4);
        P('farmer', lerp(212, 350, u), 252, { step: st, lean: 0.26, h1: [22, -58], h2: [-10, -54] }); });
    },
    /** 冬天的雨里赶路 */
    rain({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur) * 50, st = s < B.dur - 0.05 ? now * 3 : null; sky('storm', v, now, { sun: null, hills: ['#38424e', '#2f3843'], y: 184 }); lens(v, 0.6, () => { flat(204, '#4a5250'); for (const x of [-120, 60, 330, 470]) X.olive(x, 214, 0.75, now, 'night'); }); lens(v, 1, () => { flat(234, '#5f5a50'); for (let n = 0; n < 9; n++) { oval(-260 + n * 100, 262 + (n % 3) * 10, 40, 5, '#7a8a94'); } const baby = (x, y, f) => { oval(x, y, 11, 7, '#d9cbb0', -0.4 * f); oval(x + 8 * f, y - 5, 4.6, 4.8, '#b57c55'); };
        P('woman', 96 + u, 252, { step: st, lean: 0.24, h1: [18, -62], h2: [14, -56] }); baby(96 + u + 17, 192, 1); P('ruth', 196 + u * 0.8, 254, { step: st && st + 1, lean: 0.12, h1: [14, -52] }); oval(196 + u * 0.8 + 9, 201, 10, 12, '#c9704a'); P('josephn', 244 + u * 0.8, 252, { step: st && st + 2, lean: 0.2, h1: [22, -58], h2: [-18, -60] }); P('child', 56 + u, 258, { k: 0.62, step: st && st + 1 }); }); S.rain(now, 0.45);
    },
    /** 街上有人喊：在这里！在那里！ */
    shout({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 5) * 4; X.town(v, now, { time: 'dusk', open: 0, lit: 0.5, lake: 0 }); lens(v, 1, () => { P('falsep', 66, 248, { face: -1, h1: [32, -84 + w], h2: [-26, -70] }); P('taxman2', 338, 248, { face: 1, h1: [32, -86 - w], h2: [-26, -72] }); P('hired2', 108, 250, { face: -1, h1: [20, -70] }); P('woman', 298, 252, { h1: [18, -74] }); P('john', 184, 254, { breath: br(now) }); P('james', 224, 252, { face: -1, breath: br(now, 1) }); });
    },
    /** 太阳变黑，星星往下掉 */
    dark({ s, now, p }) {
      const v = cam(p, now), d = cl((s - 1.4) / 2.6); sky('dusk', v, now, { sun: null, hills: null }); A.dim(0.8 * d, '8,8,24'); lens(v, 0.14, () => { glow(120, 74, 90, 0.6 * (1 - d) + 0.2, d > 0.5 ? '200,90,60' : '255,206,130'); oval(120, 74, 27, 27, d < 0.5 ? X.mix('#ffd98a', '#c8553a', d * 2) : X.mix('#c8553a', '#171428', d * 2 - 1)); oval(292, 66, 17, 17, X.mix('#f1ecd8', '#2a2748', cl(d * 1.05))); }); lens(v, 0.2, () => { for (let n = 0; n < 46; n++) oval(-240 + RN[n] * 880, -60 + RN[n + 60] * 230, 1.2, 1.2, `rgba(240,236,255,${0.8 * d * (1 - cl((s - 4.4) / 4))})`); for (let n = 0; n < 16; n++) { const u = (s - 4 - n * 0.26) / 1.3; if (u <= 0 || u >= 1) continue; const x = -40 + RN[n + 30] * 520, y = -40 + RN[n + 90] * 90, a = Math.sin(Math.PI * u); limb([[x + u * 60 - 26, y + u * 190 - 74], [x + u * 60, y + u * 190]], `rgba(255,244,214,${0.6 * a})`, 1.8); oval(x + u * 60, y + u * 190, 2.4, 2.4, `rgba(255,252,236,${a})`); } });
      lens(v, 0.4, () => ridge(206, 34, X.mix('#6a4a62', '#0f0e22', d), 0.011, 1)); lens(v, 1, () => { ridge(250, 14, X.mix('#54405a', '#0a0a1a', d), 0.02, 3); });
    },
    /** 云上来的光 */
    cloud({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 5), k = lerp(0.55, 1.25, u * u * (3 - 2 * u)); sky('night', v, now, { sun: null, hills: null }); lens(v, 0.3, () => { glow(200, 130, 320, 0.8 * u, '255,214,140'); for (let n = 0; n < 14; n++) { const t = (n / 14) * 6.283 + 0.2, r = 300; poly([[200, 130], [200 + Math.cos(t) * r, 130 + Math.sin(t) * r], [200 + Math.cos(t + 0.12) * r, 130 + Math.sin(t + 0.12) * r]], `rgba(255,232,176,${0.09 * u})`); } });
      const puff = (x, y, r, c) => { for (const [a, b, q] of [[-0.9, 0.1, 0.6], [-0.35, -0.3, 0.75], [0.35, -0.24, 0.8], [0.95, 0.12, 0.55], [0, 0.2, 1]]) oval(x + a * r, y + b * r * 0.6, q * r, q * r * 0.52, c); }; lens(v, 0.6, () => { for (let n = 0; n < 9; n++) puff(-420 + n * 150 + Math.sin(now * 0.2 + n) * 10, 226 + (n % 2) * 16, 74, '#8a83b4'); }); lens(v, 1, () => { X.jesus(200, 232, now, { h: 118 * k, bright: 1.6 }); for (let n = 0; n < 8; n++) puff(-330 + n * 150 + Math.sin(now * 0.26 + n * 2) * 9, 268 + (n % 2) * 10, 72, n % 2 ? '#e6d3c4' : '#d6c2c6'); });
    },
    /** 天使从四面八方把人聚拢来：地上一点一点的灯火往中间走 */
    gather({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 8); sky('night', v, now, { sun: null, hills: ['#2a3064', '#232852'], y: 184 }); lens(v, 0.5, () => { flat(202, '#262c52'); ridge(212, 14, '#2c3358', 0.012, 2); }); lens(v, 1, () => { flat(232, '#333a5c'); glow(200, 236, 190, 0.6 * u + 0.2, '255,214,140'); [[-40, 150, 84], [84, 118, 70], [316, 118, 70], [440, 150, 84]].forEach(([x, y, h], n) => X.angel(lerp(x, lerp(x, 200, 0.24), u), y + 40 + Math.sin(now * 0.7 + n) * 4, now + n, { h, a: 0.95, bright: 0.9 }));
        for (let n = 0; n < 44; n++) { const a = (n / 44) * 6.283, r = lerp(300 + RN[n] * 200, 34 + RN[n] * 96, u), x = 200 + Math.cos(a) * r, y = 262 + Math.sin(a) * r * 0.14, sx = x < 200 ? 1 : -1; glow(x + sx * 6, y - 14, 12, 0.7); A.little(x, y, 0.95, ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a'][n % 5], { face: sx, wrap: n % 3 ? null : '#e6dcc4' }); } });
    },
    /** 无花果的枝子冒出嫩叶 */
    twig({ now, p }) {
      const v = cam(p, now), o = p.o; wash(['#26345f', '#5a4a74', '#b8706a', '#eab07a'], -120, 260); lens(v, 0.4, () => { ridge(236, 22, '#5a4a62', 0.011, 1); }); lens(v, 1, () => { glow(250, 120, 170, 0.4, '255,214,140'); limb([[-200, 300], [40, 226], [170, 168], [280, 120], [352, 70]], '#8a7a6a', 13); limb([[170, 168], [214, 96], [222, 52]], '#8a7a6a', 8); limb([[90, 204], [150, 236], [220, 246]], '#8a7a6a', 7); limb([[330, 86], [352, 70], [360, 52]], '#a3b07a', 7); limb([[220, 74], [222, 52], [226, 36]], '#a3b07a', 6); limb([[200, 243], [220, 246], [240, 240]], '#a3b07a', 6);
        for (const [x, y, r, k, d] of [[360, 52, 0.3, 2, 0], [352, 70, 1.4, 1.6, 0.12], [330, 88, -0.7, 1.5, 0.2], [226, 36, 0, 2, 0.1], [222, 56, -1.1, 1.6, 0.2], [222, 64, 1.1, 1.4, 0.28], [240, 240, 1.2, 1.8, 0.16], [218, 246, 2.4, 1.3, 0.3], [280, 120, -0.4, 1.4, 0.34], [170, 168, -0.6, 1.3, 0.4], [96, 200, -0.4, 1.2, 0.44]]) { const u = cl((o - d) / 0.55); oval(x, y, 4.6, 6, '#7f9a5a', r); leaf(x, y, Math.max(0.25, k * u), r + Math.sin(now * 1.2 + x) * 0.05, '#a5cc6a', '#6f9a48'); } });
    },
    /** 主人出远门 */
    leave({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur) * 40, st = s < B.dur - 0.05 ? now * 4 : null; yard(v, now, 'day', 0, 1); lens(v, 1, () => { S.donkey(306 + u, 254, 1, now, { load: 1, go: st ? 1 : 0 }); P('owner', 356 + u, 256, { step: st }); P('keeper', 206, 250, { h1: [24, -76], breath: br(now) }); P('maid', 120, 248, { h1: [15, -54], breath: br(now, 1) }); S.jar(140, 250, 0.7); P('hired', 72, 250, { h1: [17, -60], breath: br(now, 2) }); limb([[90, 252], [90, 160]], '#8a5a34', 3); P('hired2', 26, 248, { breath: br(now, 3) }); box(8, 176, 30, 22, '#b08a5a', 3); });
    },
    porch({ now, p }) { const v = cam(p, now); yard(v, now, 'dusk', 0.9, 0); lens(v, 1, () => { lampOn(206, 246, now); box(136, 228, 40, 18, '#8a6a50', 3); person('keeper', 156, 246, { sit: 1, seat: 19, h1: [38, -48], breath: br(now), rim: 0.4 }); }); },
    porchB({ now, p }) { const v = cam(p, now), t = (now * 0.32) % 1, d = t < 0.72 ? Math.pow(t / 0.72, 2) : Math.max(0, 1 - (t - 0.72) / 0.06); yard(v, now, 'night', 0, 0); lens(v, 1, () => { lampOn(206, 246, now); box(136, 228, 40, 18, '#4a4262', 3); person('keeper', 156, 246, { sit: 1, seat: 19, lean: 0.05 + 0.28 * d, nod: 0.62 * d, breath: br(now), rim: 0.4 }); }); },
    porchC({ s, now, p }) { const v = cam(p, now), c = Math.max(0, Math.sin(now * 1.6)); yard(v, now, 'dawn', 0, p.open); lens(v, 1, () => { X.rooster(338, 143, 1.15, now, c); lampOn(166, 246, now); P('keeper', 214, 250, { h1: [18, -66], nod: 0.02, breath: br(now), lean: 0.06 }); }); },
    /** 忽然回来的主人，灯还亮着 */
    back({ s, now, p }) { const v = cam(p, now), u = cl(s / 5), st = u < 1 ? now * 3.6 : null; yard(v, now, 'night', 0, 1); lens(v, 1, () => { lampOn(166, 246, now); P('keeper', 200, 250, { breath: br(now), h1: [16, -54], rim: 0.4 }); g.save(); g.beginPath(); g.rect(246, 122, 46, 118); g.clip(); person('owner', lerp(306, 268, u), 240, { face: -1, step: st, k: 0.9, breath: br(now, 1), rim: 0.3 }); g.restore(); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
