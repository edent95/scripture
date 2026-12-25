// 《撒母耳记下》第 10 章，「讲成故事」的写法：大卫派人去安慰一个刚死了父亲的王，那个王信了身边人的话；从几把被剃掉的胡子开始，打成了一场大仗，最后只剩他一个人关着城门。
// 镜头：p 里的 cx、cy、z。耶路撒冷在 david-stage.js（拉巴的城门是同一个画法换了石头的颜色），亚扪人的王宫、战场在本章。
import { lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, GATE, ROOF, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const env = (cloth, shade, sash, more = {}) => ({ ...FOLK.man, cloth, top: cloth, shade, sash, ...more });
const ENV = { env1: env('#e3e0d2', '#bdb8a4', '#3f6f9f', { hair: '#5a4636', beard: '#5a4636' }), env2: env('#a9c0cf', '#8199a9', '#b8573f'), env3: env('#cdb27a', '#a78d58', '#4f7a5a', { hair: '#6b3f28', beard: '#6b3f28' }) };
const cut = (o) => ({ ...o, gown: 0, beard: 0 });
const MORE = {
  ...DAVID_FOLK, ...ENV, cut1: cut(ENV.env1), cut2: cut(ENV.env2), cut3: cut(ENV.env3),
  hanun: { ...FOLK.man, hair: '#1d1518', beard: 0, cloth: '#b5632f', top: '#b5632f', shade: '#8f4a20', sash: '#e9c46a', crown: 1, edge: '#f4cf7d' },
  chief1: { ...FOLK.man, hair: '#8a8078', beard: '#8a8078', cloth: '#5a4a5f', top: '#5a4a5f', shade: '#443649', sash: '#c9a26a', turban: '#7a3a44' }, chief2: { ...FOLK.man, cloth: '#4f5f4a', top: '#4f5f4a', shade: '#3b4837', sash: '#c96a4c' }, chief3: { ...FOLK.man2, cloth: '#7a5a3a', top: '#7a5a3a', shade: '#5d432a', sash: '#d9b060', wrap: undefined, beard: '#3a2a22' },
  amman: { ...FOLK.soldier, cloth: '#6f7a3a', top: '#6f7a3a', shade: '#545d2a', sash: '#c96a4c', turban: '#8f5a2f', beard: '#1d1518' },
  aram: { ...FOLK.soldier, cloth: '#8a5f9a', top: '#8a5f9a', shade: '#6a4578', sash: '#e0b060', turban: '#e0b060', beard: '#241a1a' }, shobach: { ...FOLK.soldier, cloth: '#6a3f7f', top: '#6a3f7f', shade: '#502d62', sash: '#f0b451', crown: 1, turban: undefined, beard: '#241a1a', armour: 1, edge: '#f4cf7d' },
  shade: { ...FOLK.man, skin: '#6a5a6a', hair: '#1a1830', beard: '#1a1830', cloth: '#2c3150', top: '#2c3150', shade: '#1f2440', sash: '#4a4f70', wrap: '#262b48', band: '#4a4f70', edge: '#4a4f70' },
  king1: { ...FOLK.man, cloth: '#7f5f8f', top: '#7f5f8f', shade: '#61466f', crown: 1, edge: '#f4cf7d' }, king2: { ...FOLK.man2, cloth: '#5f8a7a', top: '#5f8a7a', shade: '#466a5c', crown: 1, wrap: undefined, beard: '#5a4636', edge: '#f4cf7d' }, king3: { ...FOLK.brother, cloth: '#a8743f', top: '#a8743f', shade: '#80562b', crown: 1, edge: '#f4cf7d' },
};
const NO = -900, GOLD = '#f0b451', WOOD = '#8a5a34', WOOD2 = '#6b4530', ISR = ['#4f6a86', '#5a5f6a', '#6f7f8f'], AMM = ['#6f7a3a', '#545d2a', '#7f8a4a'], ARA = ['#8a5f9a', '#a8743f', '#6a4578'];
const C = (cx, cy, z, q) => ({ cx, cy, z, ...q });
const COURT = C(200, 140, 1, { news: NO, en: NO, jo: NO, talk: 0, lean: 0, up: 0, sword: 0 });
const AMMON = C(200, 146, 1, { up: 0, near: 0, talk: 0, order: 0, nod: 0, fresh: 0 });
const BAT = C(200, 150, 1, { look: 0, clasp: 0, tell: 0, back: 0, raise: 0, ch: 0, af: 0, mf: 0, door: 0, go: 0 });
const HEL = C(200, 150, 1, { roll: 0, flee: 0, calm: 0 });
const START = {
  ammon: { ...AMMON, up: 1, fresh: 1 }, ammonB: AMMON, ammonC: { ...AMMON, near: 1 },
  court: { ...COURT, news: 30 }, courtB: { ...COURT, en: 190 }, courtC: { ...COURT, news: 176, lean: 1 }, courtD: { ...COURT, jo: 60 }, courtE: { ...COURT, news: 150 },
  meal: C(180, 150, 1.1), dress: C(200, 150, 1), road: C(160, 140, 0.95, { x: 40 }), roadB: C(200, 140, 0.9, { x: 96 }), spy: C(200, 150, 1), window: C(200, 140, 1), wait: C(200, 150, 1),
  shame: C(200, 150, 1, { held: 0, razor: 0, cut: 0, out: 0 }), left: C(200, 170, 1.3), out: C(230, 130, 0.85, { x: 0 }), meet: C(200, 150, 1, { x: 330 }), jericho: C(200, 140, 0.95),
  night: C(230, 110, 0.85, {}), silver: C(200, 160, 1.2, { n: 0 }), hire: C(200, 150, 0.9), muster: C(90, 150, 1.1),
  battle: BAT, battleB: { ...BAT, ch: 0 }, regroup: C(200, 150, 0.95), euph: C(200, 140, 0.9), shob: C(200, 150, 1), jordan: C(200, 150, 0.95),
  helam: HEL, peace: C(220, 140, 1, { b: 0 }), leave: C(200, 140, 1.2), shut: C(230, 120, 0.8, {}), spring: C(230, 130, 0.85), roof: C(200, 150, 1.3),
};
export const BEATS = chain(START, [
  ['亚扪人的王拿辖死了', 'ammon', 7, C(150, 146, 1.2, { up: 0 })],
  ['消息传到耶路撒冷', 'court', 7, C(242, 146, 1.15, { news: 176 })],
  ['大卫没有忘记', 'court', 8, C(302, 146, 2, { talk: 1 })],
  ['约拿单的瘸腿儿子就坐到了', 'meal', 6, C(150, 164, 1.7)],
  ['他派几个臣仆出门', 'courtB', 6, C(236, 146, 1.2, { talk: 1 })],
  ['他们穿上见王的长袍', 'dress', 7, C(196, 158, 1.5)],
  ['过了约旦河，再往山上走', 'road', 8, C(220, 136, 1.05, { x: 150 })],
  ['哈嫩坐在父亲坐过的椅子上', 'ammonB', 6, C(116, 158, 1.8)],
  ['首领先围了过来', 'ammonB', 6, C(170, 146, 1.1, { near: 1 })],
  ['你以为他是在尊敬你的父亲吗', 'ammonB', 7, C(166, 154, 1.9, { talk: 1 })],
  ['哈嫩摸着下巴听', 'ammonB', 5, C(110, 154, 2.5, { talk: 0, nod: 1 })],
  ['侦察它、再把它翻倒吗', 'spy', 8, C(214, 156, 1.3)],
  ['哈嫩望着窗外的城墙', 'window', 7, C(220, 128, 1.35)],
  ['门外的人，是来安慰他的', 'wait', 7, C(196, 158, 1.6)],
  ['他信了首领们的话', 'ammonC', 5, C(126, 150, 1.7, { up: 1, order: 1 })],
  ['使者们带着安慰的话走进来', 'shame', 7, C(236, 150, 1.15, { held: 1 })],
  ['有人拿来了剃刀', 'shame', 7, C(220, 142, 2.4, { razor: 1 })],
  ['长袍从中间割断', 'shame', 6, C(232, 214, 2, { cut: 1, razor: 0 })],
  ['哈嫩就这样放他们走了', 'shame', 6, C(268, 156, 1.15, { out: 1, held: 0 })],
  ['他们一只手捂着脸', 'out', 8, C(226, 158, 1.3, { x: 1 })],
  ['大卫派人到半路去迎他们', 'meet', 7, C(214, 160, 1.3, { x: 254 })],
  ['你们先住在耶利哥', 'courtC', 6, C(300, 146, 1.8, { talk: 1 })],
  ['耶利哥在河谷里', 'jericho', 8, C(200, 164, 1.4)],
  ['城里也有人在等', 'night', 7, C(230, 50, 1.4)],
  ['他派出去的人，是去雇兵的', 'silver', 6, C(204, 184, 2, { n: 1 })],
  ['他们往北走，找到了亚兰人', 'hire', 8, C(200, 156, 1.25)],
  ['玛迦的王带来一千人', 'muster', 6, C(120, 160, 1.4)],
  ['现在站着三万三千个兵', 'muster', 7, C(230, 130, 0.72)],
  ['就派统帅约押带着全军', 'courtD', 7, C(246, 146, 1.3, { jo: 190, talk: 1 })],
  ['在城门口摆好了阵势', 'battle', 7, C(420, 146, 1.05)],
  ['背后的野地里也起了尘土', 'battle', 7, C(20, 146, 1.05)],
  ['约押看看前面，又回头', 'battle', 7, C(192, 162, 1.8, { look: 1 })],
  ['他挑出一批精兵', 'battle', 6, C(140, 156, 1.3, { look: 0, back: 1 })],
  ['其余的人，他交给兄弟', 'battle', 6, C(232, 158, 1.5, { tell: 1 })],
  ['两兄弟背靠着背', 'battle', 6, C(200, 130, 0.74, { tell: 0 })],
  ['如果亚兰人比我强', 'battle', 6, C(112, 150, 1.35, { tell: 0.6 })],
  ['如果亚扪人比你强', 'battle', 5, C(286, 150, 1.35, { tell: 0.6 })],
  ['要是两边都太强呢', 'battle', 6, C(204, 136, 0.9, { tell: 0 })],
  ['你要刚强，我们都要', 'battle', 7, C(206, 176, 2.9, { clasp: 1 })],
  ['能安排的，都安排好了', 'battle', 8, C(194, 120, 1.2, { clasp: 0, raise: 0.5 })],
  ['约押举起矛，带着人往前冲', 'battle', 6, C(70, 156, 1.3, { raise: 1, ch: 1 })],
  ['亚兰人没有撑住', 'battle', 6, C(-130, 150, 0.95, { af: 0.4 })],
  ['城门口的亚扪人都看见了', 'battle', 6, C(400, 162, 1.5, { af: 1 })],
  ['挤进城里，把门关上了', 'battle', 7, C(420, 150, 1.05, { mf: 1, door: 1, go: 0.5 })],
  ['谁也没有用着去救谁', 'battleB', 6, C(206, 160, 1.9, { af: 1, mf: 1, door: 1, clasp: 0.6 })],
  ['约押看了看那扇关着的门', 'battleB', 7, C(330, 146, 0.95, { clasp: 0 })],
  ['又聚到了一起', 'regroup', 6, C(206, 158, 1.3)],
  ['他派人到大河那边', 'euph', 8, C(210, 150, 1.1)],
  ['走在最前面的叫朔法', 'shob', 7, C(220, 160, 1.45)],
  ['大卫站起来，叫人拿他的剑', 'courtE', 7, C(284, 146, 1.6, { up: 1, sword: 1 })],
  ['他召集了全以色列的人', 'jordan', 8, C(210, 160, 1.3)],
  ['战车跑起来，地都在抖', 'helam', 7, C(250, 160, 1.3, { roll: 1 })],
  ['亚兰人又逃了', 'helam', 7, C(270, 146, 0.95, { flee: 0.5 })],
  ['尘土落下来', 'helam', 8, C(250, 166, 1.35, { calm: 1 })],
  ['跟以色列人讲和', 'peace', 7, C(240, 150, 1.2, { b: 1 })],
  ['亚兰人从此不敢再救', 'leave', 6, C(200, 150, 0.85)],
  ['这一切是从哪里开始的', 'roadB', 7, C(190, 150, 1.25, { x: 130 })],
  ['那几句话，他没有听到', 'left', 6, C(236, 206, 2.1)],
  ['拉巴的城门还关着', 'shut', 7, C(230, 48, 1.4)],
  ['等到开春', 'spring', 7, C(230, 156, 1.15)],
  ['可是那一年，大卫留在', 'roof', 8, C(204, 140, 0.85)],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, put, wash, lens, person, tree, steed, blaze, banner, cam, flat, sky, bush, rock, palm, jar, soldier, tent } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5;
  const RABBA = { c: '#9fa394', d: '#7d8274' };
  const grass = (y0, now, c, n0 = 80) => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1500, y = y0 + RN[n + 90] * 60, w = Math.sin(now * 1.4 + x * 0.02) * 3; limb([[x, y], [x + w, y - 9 - RN[n + 180] * 6]], c, 1.8); } };
  const pike = (x, y, h = 128, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#7a5030', 3); poly([[-4, -h + 2], [0, -h - 16], [4, -h + 2]], '#d5dadb'); }, rot);
  const sword = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[0, 6], [0, -4]], WOOD2, 4); limb([[-7, -5], [7, -5]], GOLD, 3.4); poly([[-3, -7], [3, -7], [2.4, -46], [0, -54], [-2.4, -46]], '#d9dee2'); }, rot);
  /** 一群远处的兵：从 x0 起 n 列 r 排，走动时上下颠 */
  const troop = (x0, y, n, r, k, cols, now, go = 0, gap = 13) => { for (let q = 0; q < r; q++) for (let i = 0; i < n; i++) soldier(x0 + i * gap * k * 0.75 + (q % 2) * 5 * k, y + q * 6 * k - (go ? Math.abs(Math.sin(now * 5 + i * 1.3 + q)) * 1.6 * k : 0), k, cols[(i + q) % cols.length], '#a0653f'); };
  /** 战车，车身中点 (x, y)，马朝 face；driver 车上站的人 */
  const chariot = (x, y, k, now, { face = 1, go = 0, who, tilt = 0, horse = 1, c = '#8a4a5a' } = {}) => put(x, y, k, () => {
    if (horse) { const b = go ? Math.abs(Math.sin(now * 7)) * 3 : 0; steed(96, -b, 0.9, now * (go ? 6 : 1), '#a8744c', '#7d5434'); limb([[20, -26], [70, -38 - b]], WOOD2, 3.4); limb([[24, -46], [118, -62 - b]], '#5a3a2a', 1.4); }
    if (who) person(who, -2, -14, { k: 0.92, face: 1, lean: go ? 0.14 : 0.02, h1: [26, -56], h2: [22, -50] });
    put(0, 0, 1, () => { poly([[-24, -20], [-28, -46], [20, -50], [28, -18]], c); limb([[-28, -46], [20, -50], [28, -18]], GOLD, 2.6); oval(0, -15, 15, 15, '#4a2f24'); oval(0, -15, 11.4, 11.4, '#b58a5c'); for (let n = 0; n < 3; n++) { const t = (n / 3) * Math.PI + now * (go ? 7 : 0); limb([[Math.cos(t) * -12, -15 + Math.sin(t) * -12], [Math.cos(t) * 12, -15 + Math.sin(t) * 12]], '#4a2f24', 2.4); } oval(0, -15, 3, 3, GOLD); }, tilt);
  }, 0, face);
  /** 拉巴的城，远看：山上一圈灰石头墙，城门朝左 */
  const rabbah = (x, y, k) => put(x, y, k, () => { const g = { t: (c) => ({ '#d9c094': '#a9ac9c', '#bea277': '#85897a', '#c7ab7d': '#95998a', '#a98d63': '#747868', '#efdfbd': '#c6c9ba' }[c] ?? c) }; for (let r = 0; r < 2; r++) for (let n = 0; n < 7; n++) D.block(-90 + n * 30 + r * 14, -34 - (1 - r) * 20, 0.8, { w: 34, h: 26 + RN[n + r * 8] * 18, ...g }); box(-124, -42, 250, 60, RABBA.c); for (let n = 0; n < 13; n++) box(-124 + n * 20, -50, 11, 9, RABBA.c); for (const u of [-46, 6]) { box(u, -66, 26, 84, '#a8ac9c'); for (const q of [0, 10, 20]) box(u + q, -73, 7, 8, '#a8ac9c'); } box(-20, -34, 26, 52, '#4a3a30', 2); });

  /** 亚扪人的王宫：灰石头、铜灯、赭色的帷子；王坐在左边，朝右 */
  const ammonRoom = (v, now, fresh = 0) => lens(v, 1, () => {
    box(-1600, -900, 3600, 1140, '#8b9187'); for (let r = 0; r < 7; r++) for (let n = -16; n < 24; n++) if (RN[(n + 20) * 7 + r * 3] > 0.35) box(n * 58 + (r % 2) * 28, 30 + r * 30, 52, 25, '#969c91', 3); box(-1600, -900, 3600, 924, '#3a3634'); box(-1600, 14, 3600, 12, '#5f4a38'); box(-1600, 238, 3600, 900, '#6d6a62'); box(-1600, 238, 3600, 3, '#4f4c46'); for (let n = -10; n < 16; n++) limb([[n * 80, 241], [(n * 80 - 200) * 1.8 + 200, 360]], '#5d5a53', 1.4);
    poly([[40, 26], [156, 26], [152, 180], [44, 180]], fresh ? '#4a4550' : '#b27a35'); for (let n = 0; n < 6; n++) limb([[52 + n * 18.6, 28], [53 + n * 18, 178]], fresh ? '#3b3741' : '#94622a', 3); limb([[44, 180], [152, 180]], '#e9c46a', 3);
    for (const x of [-140, 214, 390, 560]) { box(x - 12, 26, 24, 212, '#a6aba0'); box(x + 3, 26, 9, 212, '#7d8379'); box(x - 19, 26, 38, 11, '#b7bbb0'); box(x - 19, 228, 38, 11, '#7d8379'); limb([[x - 12, 60], [x + 12, 60]], '#b5743a', 4); }
    for (const x of [266, 338]) { box(x - 20, 70, 36, 48, '#cfdcd6', 14); box(x - 20, 100, 36, 18, '#cfdcd6'); }
    for (const x of [22, 176]) { limb([[x, 238], [x, 158]], '#9a6433', 4); poly([[x - 14, 150], [x + 14, 150], [x + 7, 162], [x - 7, 162]], '#c0803f'); blaze(x, 152, 15, 22, now); }
    box(36, 226, 130, 12, '#7d8379', 1); box(68, 134, 11, 94, '#5a4030', 3); poly([[66, 136], [73, 122], [80, 136]], '#c0803f'); box(70, 196, 48, 32, '#5a4030', 3); box(68, 190, 54, 8, '#7a3a44', 3);
  });
  const hanun = (p, now) => { const u = p.up, o = p.order; person('hanun', lerp(92, 128, u), lerp(228, 238, u), { face: 1, sit: 1 - u, seat: 36, nod: 0.06 + 0.24 * p.nod, breath: br(now), lean: 0.04 + 0.08 * p.near * (1 - u), h1: o > 0.02 ? [lerp(8, 38, o), lerp(-42, -68, o)] : p.nod > 0.02 ? [lerp(17, 14, p.nod), lerp(-47, -76, p.nod)] : null }); };
  const ammon = ({ s, now, p }) => {
    const v = cam(p, now); ammonRoom(v, now, p.fresh);
    lens(v, 1, () => {
      const n = p.near, X = (a, b) => lerp(a, b, n), w = n > 0.02 && n < 0.97; hanun(p, now);
      if (p.fresh > 0.5) { person('chief3', 236, 242, { face: -1, nod: 0.3, breath: br(now, 1) }); person('chief2', 272, 242, { face: -1, nod: 0.34, breath: br(now, 2) }); return; }
      person('chief2', X(320, 238), 240, { face: -1, step: w ? now * 5 : null, breath: br(now, 2), nod: 0.1 }); person('chief3', X(352, 268), 244, { face: -1, step: w ? now * 5 + 1 : null, breath: br(now, 3), h1: n > 0.9 ? [18, -58] : null });
      person('chief1', X(290, 196), 244, { face: -1, step: w ? now * 5 + 2 : null, breath: br(now, 1), lean: 0.06 + 0.12 * n, h1: p.talk > 0.02 ? [lerp(18, 38, p.talk), lerp(-48, -64 - Math.sin(now * 2.4) * 3, p.talk)] : null });
    });
  };
  const shame = (after) => ({ s, now, p }) => {
    const v = cam(p, now); ammonRoom(v, now);
    lens(v, 1, () => {
      box(410, 96, 60, 144, '#5a4030', 3); box(418, 104, 44, 136, '#e9dfc0');
      const scraps = () => { for (const [x, c, d, r] of [[214, '#e3e0d2', '#3f6f9f', 0.05], [262, '#a9c0cf', '#b8573f', -0.08], [306, '#cdb27a', '#4f7a5a', 0.1]]) put(x, 260, 1, () => { poly([[-22, 2], [-18, -9], [-6, -6], [4, -12], [16, -8], [24, 2]], c); limb([[-20, 0], [22, 0]], '#e8cf9a', 2); poly([[2, 2], [4, -12], [10, -10], [12, 2]], d); }, r); for (let n = 0; n < 12; n++) { const x = 200 + RN[n] * 120; limb([[x, 266 + RN[n + 20] * 8], [x + 5, 263 + RN[n + 20] * 8]], n % 2 ? '#5a4636' : '#2a1c1a', 2); } };
      if (after) { hanun({ up: 0, order: 0, nod: 1, near: 0 }, now); scraps(); return; }
      hanun({ up: 1, order: Math.max(p.held * 0.6, p.out), nod: 0, near: 0 }, now); person('chief1', 168, 238, { face: 1, breath: br(now, 1), h1: [16, -50] });
      const h = p.held, c = p.cut, out = p.out, on = c > 0.5; if (c > 0.3) scraps();
      const X = [214, 262, 306], leave = out * ramp(s, 0.8, 6) * 96;
      X.forEach((x, i) => { const pull = h * Math.sin(now * 3 + i) * 1.2, gone = x + leave + pull, w = leave > 2 && s < 6; if (gone > 432) return;
        if (h > 0.4 && out < 0.3) person('amman', x + 20, 240, { face: -1, breath: br(now, i), h1: [22, -62], h2: [20, -52] });
        person((on ? 'cut' : 'env') + (i + 1), gone, 245, { face: out > 0.3 ? 1 : -1, step: w ? now * 5 + i : null, lean: out > 0.3 ? 0.2 : 0.02 - 0.1 * h, nod: on ? 0.34 : 0.04, breath: br(now, i + 1), h1: out > 0.3 ? [23, -89] : h > 0.3 ? [16, -58] : [20, -50], h2: h > 0.3 ? [-13, -58] : [16, -46] });
        if (h < 0.4 && !on && i === 0) jar(x - 24, 206, 0.5); });
      if (h > 0.4 && p.razor > 0.05) { person('amman', 178, 244, { face: 1, breath: br(now, 5), h1: [lerp(24, 27, p.razor), lerp(-60, -81 - Math.sin(now * 3) * 3, p.razor)] }); const y = 162 - Math.sin(now * 3) * 3; poly([[204, y], [219, y - 7], [221, y - 2], [206, y + 4]], '#d9dee2'); limb([[200, y + 5], [206, y + 1]], WOOD2, 4); for (let n = 0; n < 5; n++) { const u = (((now * 0.5 + n / 5) % 1) + 1) % 1; limb([[212 + n * 2, 170 + u * 76], [216 + n * 2 + Math.sin(u * 7) * 3, 168 + u * 76]], '#5a4636', 2.2); } }
    });
  };
  const court = ({ s, now, p, B }) => {
    const v = cam(p, now); D.hall(v, now, {});
    lens(v, 1, () => {
      person('guard', 412, 214, { face: -1, breath: br(now, 5) }); pike(396, 214, 112);
      const t = p.talk, u = p.up; person('davidking', HALL.seat - 34 * u, HALL.dais, { face: -1, sit: 1 - u, seat: HALL.sitH, lean: 0.04 + 0.26 * p.lean * (1 - t), nod: 0.06, breath: br(now, 1), h1: p.sword > 0.4 ? [31, -58] : t > 0.02 ? [lerp(17, 36, t), lerp(-43, -60 - Math.sin(now * 1.8) * 2, t)] : null });
      if (p.sword > 0.02) { const h = p.sword > 0.9; if (h) sword(HALL.seat - 34 - 31, HALL.dais - 58, 0.12, 1.1); person('ittai', 214, 242, { face: 1, breath: br(now, 4), nod: 0.14, h1: h ? [20, -48] : [30, -56], h2: h ? null : [26, -50] }); if (!h) sword(246, 186, 1.3, 1.1); }
      if (p.news > -800) { const w = moving(p.news, B.p.news); person('runner', p.news, 244, { face: 1, step: w ? now * 8 : null, lean: w ? 0.18 : 0.2, breath: w ? 0 : Math.sin(now * 4) * 0.8, h1: w ? null : [25, -52] }); }
      if (p.en > -800) [2, 1, 0].forEach((i) => person('env' + (i + 1), p.en - i * 42, 244 - (i % 2) * 5, { face: 1, breath: br(now, i), nod: 0.1, h1: [16, -47], h2: [14, -45] }));
      if (p.jo > -800) { const w = moving(p.jo, B.p.jo); person('abishai', p.jo - 48, 242, { face: 1, step: w ? now * 5 : null, breath: br(now, 2) }); person('joab', p.jo, 244, { face: 1, step: w ? now * 5 + 1 : null, breath: br(now, 3), h1: [18, -58] }); pike(p.jo + 18, 246); }
    });
  };
  const road = ({ now, p, B }) => {
    const v = cam(p, now); sky('dawn', v, now, { sun: [90, 96, 17], hills: ['#a8909a', '#8f8479'], y: 184 });
    lens(v, 0.8, () => { poly([[-1500, 400], [-1500, 210], [120, 204], [240, 166], [300, 140], [460, 138], [560, 168], [1900, 190], [1900, 400]], '#a09468'); rabbah(378, 146, 0.62); for (const [x, y] of [[180, 190], [206, 184], [160, 198]]) tree(x, y, 0.36, '#7a8a58', '#617048'); });
    lens(v, 1, () => { flat(222, '#b8a46c'); poly([[-1500, 250], [160, 238], [330, 214], [360, 200], [372, 200], [360, 220], [210, 262], [-1500, 282]], '#dcc794'); bush(26, 230, 0.7, '#8a9458'); rock(300, 262, 1.1); const w = moving(p.x, B.p.x); [2, 1, 0].forEach((i) => person('env' + (i + 1), p.x - i * 36, 254 + (i % 2) * 4, { k: 0.8, face: 1, step: now * 4.6 + i, h1: i === 0 ? [14, -52] : null })); jar(p.x + 12, 218, 0.36); limb([[p.x - 34, 256], [p.x - 34, 176]], WOOD, 2.6); grass(268, now, '#a39358', 50); });
  };
  const battle = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 14], hills: ['#b9ad86', '#a89c72'], y: 186 });
    lens(v, 1, () => {
      flat(206, '#c4aa74'); poly([[-1500, 236], [1900, 226], [1900, 1100], [-1500, 1100]], '#b59a64');
      // 拉巴的城墙和城门
      box(470, 80, 1500, 150, RABBA.c); for (let n = 0; n < 40; n++) box(474 + n * 24, 70, 14, 12, RABBA.c); for (let r = 0; r < 5; r++) for (let n = 0; n < 14; n++) if (RN[r * 14 + n] > 0.5) box(478 + n * 46 + (r % 2) * 20, 92 + r * 26, 38, 20, RABBA.d, 3); box(500, 128, 66, 102, '#3a322c', 2); const dr = p.door; if (dr > 0.02) for (const e of [0, 1]) { box(e ? 566 - 33 * dr : 500, 128, 33 * dr, 102, WOOD); for (const y of [148, 178, 208]) box(e ? 566 - 33 * dr : 500, y, 33 * dr, 4, '#b5743a'); } for (const x of [470, 566]) { box(x, 48, 30, 184, '#a8ac9c'); for (const q of [-2, 11, 24]) box(x + q, 38, 9, 12, '#a8ac9c'); box(x + 11, 74, 7, 20, '#4a4038'); }
      // 亚扪人在城门口，亚兰人在野地
      const mf = p.mf, af = p.af; for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x0 = 372 + i * 15 + r * 5, x = lerp(x0, 534, Math.min(1, mf * (1.2 + i * 0.12))); if (mf > 0.02 && x > 520) continue; soldier(x, 226 + r * 7 - (mf > 0.02 ? Math.abs(Math.sin(now * 8 + i)) * 2 : 0), 2.5, AMM[(i + r) % 3], '#a0653f'); }
      if (mf < 0.1) { banner(372, 230, 74, '#c96a4c', now); }
      const ax = -af * 620 - (B.at.startsWith('亚兰人没有') ? s * 9 : 0); if (af < 0.96) { for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) soldier(-160 + i * 15 + r * 6 + ax * (0.8 + RN[i + r * 12] * 0.5), 224 + r * 7 - Math.abs(Math.sin(now * (af > 0.02 ? 8 : 0.6) + i)) * (af > 0.02 ? 2.4 : 0.6), 2.5, ARA[(i + r) % 3], '#a0653f'); banner(-60 + ax, 228, 80, '#6a4578', now); banner(-130 + ax, 228, 74, '#e0b060', now); } for (let n = 0; n < 8; n++) oval(-190 + n * 34 + ax * 0.6 + Math.sin(now + n) * 6, 218 - (n % 3) * 9, 44, 12, `rgba(236,214,172,${0.32 * (1 - af * 0.6)})`);
      if (af > 0.5) for (let n = 0; n < 7; n++) limb([[-150 + n * 32, 238 + RN[n] * 20], [-116 + n * 32, 232 + RN[n + 9] * 24]], '#a8864f', 2.6);
      // 以色列人：左边一队对着亚兰人，右边一队对着城门
      const ch = p.ch * 116, go = p.ch > 0.02 && p.ch < 0.98; troop(96 - ch, 224, 6, 3, 2.5, ISR, now, go); troop(252, 224, 6, 3, 2.5, ISR, now, 0); banner(156 - ch, 228, 80, '#3f6f9f', now);
      const L = p.look, turn = L > 0.05 ? (s % 4.4 < 2.2 ? 1 : -1) : p.back > 0.5 ? -1 : 1, cl = p.clasp, tell = p.tell, jf = tell > 0.3 || cl > 0.3 ? 1 : turn, jx = 184 - ch * 1.1, up = p.raise;
      person('abishai', 228, 246, { face: cl > 0.3 || tell > 0.3 ? -1 : 1, breath: br(now, 1), nod: tell > 0.3 ? 0.14 + Math.max(0, Math.sin(now * 1.5)) * 0.08 : 0, h1: cl > 0.02 ? [lerp(8, 23, cl), lerp(-42, -54, cl)] : [20, -56] }); pike(cl > 0.3 || tell > 0.3 ? 244 : 248, 250);
      const run = go; person('joab', jx, 246, { face: jf, step: run ? now * 9 : null, lean: run ? 0.22 : 0, breath: br(now), nod: up > 0.2 && up < 0.8 ? -0.24 : 0, h1: up > 0.8 ? [28, -84] : cl > 0.02 ? [lerp(8, 23, cl), lerp(-42, -54, cl)] : tell > 0.02 ? [lerp(8, 30, tell), lerp(-42, -62, tell)] : null, h2: up > 0.8 ? null : [-14, -54] }); if (up > 0.8) put(jx - 28, 162, 1, () => { limb([[-56, 6], [56, -6]], '#7a5030', 3.2); poly([[-54, 1], [-72, 8], [-53, 10]], '#d5dadb'); }); else pike(jx - 14 * jf, 250); if (run) for (let n = 0; n < 5; n++) oval(jx + 24 + n * 18, 246 - n * 2, 11 - n, 5, `rgba(240,220,176,${0.5 - n * 0.09})`);
      grass(262, now, '#a8925a', 60);
    });
  };
  const muster = ({ now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [330, 36, 14], hills: ['#b9a88a', '#a8966f'], y: 176 });
    lens(v, 1, () => { flat(196, '#c9b07c'); poly([[-1500, 240], [1900, 232], [1900, 1100], [-1500, 1100]], '#bba06a'); for (let r = 0; r < 3; r++) troop(-180 + r * 10, 200 + r * 13, 24, 1, 1.6 + r * 0.3, [ARA[0], ARA[2]], now, 1); for (let r = 0; r < 3; r++) troop(262 + r * 10, 200 + r * 13, 16, 1, 1.6 + r * 0.3, ['#3f7f86', '#5a979c'], now, 1); for (const [x, c] of [[-120, '#6a4578'], [-20, '#6a4578'], [90, '#a8743f'], [320, '#3f7f86'], [430, '#3f7f86']]) banner(x, 224, 64, c, now);
      troop(30, 236, 11, 2, 2.5, ['#a8743f', '#c9924f'], now, 1); person('king3', 150, 254, { face: 1, step: now * 4, h1: [18, -56] }); pike(168, 256); person('aram', 214, 256, { face: 1, step: now * 4 + 1, h1: [18, -56] }); pike(232, 258); S.dust(250, now, 0.2); });
  };
  const helam = ({ s, now, p }) => {
    const v = cam(p, now), calm = p.calm; sky(calm > 0.5 ? 'dusk' : 'day', v, now, { sun: calm > 0.5 ? [120, 136, 19] : [80, 36, 14], hills: calm > 0.5 ? ['#8a5a74', '#6d4a66'] : ['#c0b08a', '#ab9a72'], y: 186 });
    lens(v, 1, () => {
      const G = calm > 0.5 ? ['#94765c', '#82664f'] : ['#cbb07a', '#bb9e66']; flat(206, G[0]); poly([[-1500, 240], [1900, 234], [1900, 1100], [-1500, 1100]], G[1]);
      if (calm > 0.5) { for (const [x, y, k, f, r] of [[90, 226, 0.6, -1, 0.1], [430, 224, 0.6, 1, -0.3], [330, 232, 0.8, 1, 0.12], [-60, 236, 0.8, 1, 0.2], [204, 248, 1.15, -1, -0.14]]) { chariot(x, y, k, 0, { face: f, tilt: r, horse: 0, c: '#7a4a5a' }); put(x, y, k, () => limb([[22, -24], [74, -2]], WOOD2, 3.4), 0, f); } for (let n = 0; n < 9; n++) limb([[40 + n * 44, 252 + RN[n] * 14], [78 + n * 44, 246 + RN[n + 9] * 16]], '#6b5038', 2.6); for (let n = 0; n < 7; n++) oval(-60 + n * 80 + Math.sin(now * 0.3 + n) * 12, 226 + (n % 3) * 9, 70, 8, 'rgba(236,190,140,.14)'); return; }
      const fl = p.flee, r = p.roll; troop(-40, 224, 8, 3, 2.4, ISR, now, 1); banner(40, 226, 84, '#3f6f9f', now); person('davidking', 90, 246, { face: 1, step: fl > 0.1 ? now * 6 : null, lean: 0.08, breath: br(now), h1: [27, -78], h2: [-10, -48] }); sword(118, 166, 0.35, 1.1);
      const f = fl > 0.12 ? 1 : -1, dx = fl > 0.12 ? fl * 180 + s * 7 : 26 - r * Math.min(s, 6) * 4; if (fl < 0.12) troop(330 + dx * 0.4, 220, 10, 2, 2.1, ARA, now, 1); else troop(330 + fl * 160, 220, 10, 2, 2.1, ARA, now, 1);
      for (const [x, y, k] of [[430, 222, 0.62], [366, 232, 0.8], [300, 248, 1]]) { chariot(x + dx * k, y, k, now, { face: f, go: 1, who: 'aram' }); for (let n = 0; n < 4; n++) oval(x + dx * k - f * (30 + n * 24) * k, y - 4 - n * 3, (18 + n * 5) * k, (7 + n * 2) * k, `rgba(244,226,184,${0.5 - n * 0.1})`); } S.dust(240, now, 0.26); for (let n = 0; n < 6; n++) oval(280 + n * 50 + Math.sin(now + n) * 8, 210 - (n % 3) * 12, 60, 18, `rgba(238,218,176,${0.2 + 0.22 * fl})`);
    });
  };
  const rgate = (time, who) => ({ now, p }) => { const v = cam(p, now); D.gate(v, now, { time, open: 0, upper: time === 'night' ? 1 : 0, ...RABBA }); lens(v, 1, () => { person('hanun', GATE.arch - 8, GATE.top, { k: 0.62, face: time === 'night' ? (Math.sin(now * 0.7) > 0 ? 1 : -1) : -1, breath: br(now), h1: [20, -60] }); person('amman', 152, 12, { k: 0.56, face: -1, breath: br(now, 1) }); person('amman', 306, 12, { k: 0.56, face: 1, breath: br(now, 2) }); if (who) for (const x of [166, 320]) { limb([[x, 12], [x, -28]], WOOD2, 2.4); blaze(x, -27, 9, 14, now); } }); };
  return {
    ammon, ammonB: ammon, ammonC: ammon, shame: shame(0), left: shame(1), court, courtB: court, courtC: court, courtD: court, courtE: court, road, roadB: road, battle, battleB: battle, muster, helam, night: rgate('night', 1), shut: rgate('dusk', 0),
    /** 上一章的桌子 */
    meal({ now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'dusk', seat: 0, rug: 0 }); lens(v, 1, () => { for (const [w, x, f] of [['mephibosheth', 118, 1], ['davidking', 200, -1], ['amnon', 286, -1]]) { D.stool(x, 242); person(w, x, 242, { face: f, sit: 1, seat: 26, breath: br(now, x), h1: w === 'mephibosheth' ? [19, -50 - Math.max(0, Math.sin(now)) * 10] : [24, -45] }); } D.table(50, 252, 290); for (const [x, r] of [[80, 0.06], [92, -0.05]]) put(x, 256, 1, () => { limb([[0, 0], [0, -62]], WOOD2, 3.4); limb([[-7, -63], [7, -61]], WOOD, 4.6); }, r); });
    },
    dress({ now, p }) {
      const v = cam(p, now); D.chamber(v, now, { time: 'dawn', bed: 0, lamp: 0 }); lens(v, 1, () => { person('env1', 206, 244, { face: 1, breath: br(now), h1: [15, -76 + Math.sin(now * 2.4) * 4] }); const y = 168 + Math.sin(now * 2.4) * 4; limb([[219, y - 6], [229, y - 4]], '#e9dcc0', 4); person('env2', 262, 244, { face: -1, breath: br(now, 1), h1: [18, -58], h2: [12, -50] }); person('env3', 142, 244, { face: 1, breath: br(now, 2), lean: 0.1, h1: [30, -52], h2: [26, -44] }); poly([[166, 192], [190, 188], [188, 236], [164, 236]], '#8f3f4a'); limb([[164, 236], [188, 236]], GOLD, 2.4); });
    },
    /** 首领说的话：夜里有人来量城墙 */
    spy({ now, p }) {
      const v = cam(p, now); wash(['#0b0f2c', '#1a2350', '#2c3260']); lens(v, 0.12, () => S.stars(0.7, now));
      lens(v, 1, () => { box(-1600, 70, 3600, 170, '#3d4460'); for (let n = -20; n < 40; n++) box(n * 34, 58, 20, 14, '#3d4460'); for (let r = 0; r < 6; r++) for (let n = -14; n < 24; n++) if (RN[(n + 14) * 6 + r] > 0.45) box(n * 52 + (r % 2) * 24, 80 + r * 26, 44, 20, '#353b56', 3); flat(238, '#20243c'); const h = Math.sin(now * 0.9) * 10; glow(236, 168, 120, 0.55, '255,180,100');
        for (const [x, f, a, b] of [[206, 1, 32, -84], [274, -1, 30, -46 + h * 0.4], [130, 1, 26, -60]]) { person('shade', x, 246, { face: f, lean: 0.12, nod: 0.05, breath: br(now, x), h1: [a, b] }); } limb([[238, 164], [238, 146]], WOOD2, 3); blaze(238, 148, 9, 16, now); limb([[284, 90], [284, 236]], '#d8c79a', 1.6); for (let n = 0; n < 8; n++) limb([[281, 98 + n * 18], [287, 98 + n * 18]], '#d8c79a', 2); });
    },
    window({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#a9ae90', '#949a78'], y: 160 });
      lens(v, 0.8, () => { box(-1600, 132, 3600, 60, RABBA.c); for (let n = -30; n < 60; n++) box(n * 22, 122, 13, 12, RABBA.c); for (const x of [222, 276]) { box(x, 104, 26, 88, '#a8ac9c'); for (const q of [0, 10, 20]) box(x + q, 96, 7, 9, '#a8ac9c'); } box(248, 146, 28, 46, '#3a322c'); poly([[-1600, 190], [2000, 190], [2000, 700], [-1600, 700]], '#c2b48c'); const u = (now * 4) % 40; ['env1', 'env2', 'env3'].forEach((w, i) => person(w, 262 - i * 15 - 14 + 0 * u, 206 + i * 3, { k: 0.34, face: -1, step: now * 4 + i })); for (const [x, q] of [[170, 1], [330, 0.9], [120, 0.8]]) D.block(x, 214, q, { t: (c) => ({ '#d9c094': '#b3b6a6', '#bea277': '#8d9182', '#efdfbd': '#cfd2c4', '#c7ab7d': '#9da192', '#a98d63': '#7d8172' }[c] ?? c) }); });
      lens(v, 1, () => { const W = '#6f746b'; box(-1600, -900, 1716, 2000, W); box(320, -900, 1700, 2000, W); box(100, -900, 240, 938, W); box(100, 206, 240, 900, W); box(104, 34, 228, 9, '#b5743a'); box(100, 200, 236, 12, '#8b9187', 2); for (let n = 0; n < 16; n++) box(n < 8 ? 10 + RN[n] * 60 : 334 + RN[n] * 60, 20 + RN[n + 30] * 200, 36, 18, '#7a8076', 3); person('hanun', 152, 252, { k: 1.06, face: 1, breath: br(now), h1: [32, -46], nod: 0.04 }); });
    },
    /** 门外：带着礼物等着的三个人 */
    wait({ now, p }) {
      const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#868c82'); for (let r = 0; r < 7; r++) for (let n = -14; n < 22; n++) if (RN[(n + 16) * 7 + r] > 0.4) box(n * 58 + (r % 2) * 28, 26 + r * 30, 52, 25, '#91978c', 3); box(-1600, 238, 3600, 900, '#66635b'); box(-1600, 238, 3600, 3, '#4f4c46'); box(56, 60, 92, 180, '#6b4a34', 3); box(64, 68, 76, 172, '#7f5a3e'); limb([[102, 68], [102, 240]], '#553a28', 3); for (const y of [92, 150, 208]) box(64, y, 76, 6, '#b5743a'); oval(96, 156, 4, 4, '#e9c46a'); oval(108, 156, 4, 4, '#e9c46a'); limb([[334, 238], [334, 158]], '#9a6433', 4); poly([[320, 150], [348, 150], [341, 162], [327, 162]], '#c0803f'); blaze(334, 152, 15, 22, now);
        person('amman', 40, 242, { face: 1, breath: br(now, 4) }); pike(54, 244); person('env1', 184, 244, { face: -1, breath: br(now), h1: [22, -54], h2: [20, -44] }); jar(162, 202, 0.7, '#c98a4a'); person('env2', 228, 242, { face: -1, breath: br(now, 1), nod: 0.12 }); person('env3', 272, 245, { face: -1, breath: br(now, 2), h1: [20, -52], h2: [18, -48] }); box(242, 190, 24, 10, '#8f3f4a', 3); limb([[242, 195], [266, 195]], GOLD, 2); });
    },
    /** 走出城门 */
    out({ s, now, p }) {
      const v = cam(p, now); D.gate(v, now, { ...RABBA }); lens(v, 1, () => { [['chief2', 96, 1], ['man', 124, 1], ['woman2', 336, -1], ['amman', 364, -1], ['man2', 392, -1]].forEach(([w, x, f], i) => person(w, x, 238, { k: 0.86, face: f, breath: br(now, i), h1: i % 2 ? [32, -64] : null })); const u = ramp(p.x, 0, 1); [0, 1, 2].forEach((i) => { const k = lerp(0.7, 1.02, u), x = lerp(230, 206, u) + (i - 1) * 30 * k; person('cut' + (i + 1), x, lerp(236, 258, u) + (i % 2) * 5, { k, face: -1, step: now * 4.4 + i * 1.4, lean: 0.22, nod: 0.34, h1: [24, -88], h2: [6, -36] }); }); });
    },
    meet({ now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [100, 138, 18], hills: ['#8a5a64', '#6d4a5a'], y: 194 });
      lens(v, 1, () => { flat(212, '#a5865c'); poly([[-1500, 244], [1900, 232], [1900, 270], [-1500, 282]], '#c4a272'); rock(352, 236, 1.3, '#8c6f58', '#705645'); bush(40, 234, 0.8, '#76703f'); const w = moving(p.x, B.p.x); [2, 1, 0].forEach((i) => person('cut' + (i + 1), p.x + i * 36, 254 - (i % 2) * 5, { face: -1, step: w ? now * 4 + i : null, lean: 0.14, nod: 0.38, breath: br(now, i), h1: [21, -89], h2: [8, -38] })); person('ittai', 168, 254, { face: 1, breath: br(now, 4), lean: 0.1, h1: [34, -62], h2: [32, -52] }); poly([[194, 190], [210, 186], [214, 236], [190, 238]], '#3f6f9f'); limb([[190, 238], [214, 236]], GOLD, 2.2); person('runner', 124, 252, { face: 1, breath: br(now, 5), h1: [24, -52], h2: [22, -46] }); box(136, 194, 28, 10, '#8f3f4a', 4); box(138, 186, 24, 9, '#cdb27a', 4); grass(270, now, '#8f7a4a', 50); });
    },
    jericho({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: ['#c9a98a', '#b58f6c'], y: 186 });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.8], [104, 1], [148, 0.8]]) D.block(x, 210, k); }); lens(v, 1, () => { flat(212, '#a9b06a'); for (const [x, k] of [[60, 1.1], [330, 1.35], [388, 1], [-40, 1.3], [480, 1.2]]) palm(x, 230, k, now); oval(300, 262, 96, 13, '#5f9db0'); for (let n = 0; n < 5; n++) limb([[230 + n * 30, 260 + (n % 2) * 4], [250 + n * 30, 260 + (n % 2) * 4]], 'rgba(240,250,250,.55)', 1.6); palm(196, 236, 1.65, now); oval(196, 244, 110, 7, 'rgba(60,70,30,.18)');
        for (const [i, x, f] of [[1, 130, 1], [2, 176, 1], [3, 246, -1]]) { rock(x - f * 4, 248, 0.8, '#b39a78', '#94805f'); person('cut' + i, x, 246, { face: f, sit: 1, seat: 17, nod: 0.22, breath: br(now, i), h1: i === 2 ? [20, -62 + Math.sin(now) * 2] : null }); } grass(256, now, '#8a9450', 60); });
    },
    /** 银子 */
    silver({ s, now, p }) {
      const v = cam(p, now); ammonRoom(v, now); lens(v, 1, () => { person('chief1', 150, 246, { face: 1, breath: br(now), lean: 0.2, h1: [34, -46], h2: [30, -40] }); person('amman', 262, 246, { face: -1, breath: br(now, 1), lean: 0.3, h1: [30, -36], h2: [27, -30] }); box(178, 222, 62, 30, WOOD, 3); box(178, 232, 62, 5, '#c0803f'); poly([[178, 222], [240, 222], [246, 200], [184, 200]], WOOD2); for (let n = 0; n < 18; n++) { const u = ramp(p.n * 18, n * 0.8, n * 0.8 + 2); if (u > 0) oval(184 + RN[n] * 50, lerp(190, 220 - RN[n + 9] * 7, u), 5.4, 3.4, n % 2 ? '#dfe5ea' : '#b9c3cb'); } for (let n = 0; n < 3; n++) { const u = (((now * 0.8 + n / 3) % 1) + 1) % 1; oval(188 + n * 6, 196 + u * 20, 4.4, 3, '#eef2f5'); } });
    },
    hire({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 36, 14], hills: ['#d5dce0', '#a8a288'], y: 176 }); lens(v, 0.8, () => { tent(330, 206, 0.8, 0, '#8a5f7a', '#6a4560'); tent(60, 204, 0.6, 0, '#a8743f', '#80562b'); });
      lens(v, 1, () => { flat(210, '#bfae78'); troop(250, 214, 12, 3, 2.2, ARA, now, 0); troop(-90, 214, 10, 3, 2.2, ARA, now, 0); poly([[-1500, 240], [1900, 234], [1900, 1100], [-1500, 1100]], '#ad9b66'); person('king1', 236, 252, { face: -1, breath: br(now), h1: [30, -48], nod: 0.18 }); person('aram', 282, 250, { face: -1, breath: br(now, 1) }); pike(270, 252); person('chief1', 156, 252, { face: 1, breath: br(now, 2), lean: 0.14, h1: [28, -54] }); person('amman', 112, 250, { face: 1, breath: br(now, 3) }); box(176, 234, 44, 24, WOOD, 3); box(176, 242, 44, 4, '#c0803f'); for (let n = 0; n < 9; n++) oval(181 + RN[n] * 34, 233 - RN[n + 5] * 4, 5, 3.2, n % 2 ? '#dfe5ea' : '#b9c3cb'); });
    },
    regroup({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 134, 18], hills: ['#7d5068', '#5f3f5c'], y: 194 }); lens(v, 1, () => { flat(212, '#83685a'); tent(70, 222, 0.8, 0.6, '#6a4560', '#503248'); tent(372, 222, 0.7, 0.6, '#6a4560', '#503248'); troop(128 - 20 * (1 - ramp(now % 60, 0, 5)), 226, 7, 2, 2.3, ARA, now, 1); troop(272, 226, 6, 2, 2.3, ARA, now, 1); banner(212, 232, 104, '#8a5f9a', now); blaze(226, 252, 24, 24, now); for (const [w, x, f] of [['aram', 164, 1], ['king1', 192, 1], ['aram', 264, -1], ['aram', 300, -1]]) person(w, x, 252, { face: f, breath: br(now, x), nod: 0.18, h1: w === 'king1' ? [22, -62] : null }); });
    },
    /** 大河那边的人蹚过来 */
    euph({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 36, 14], hills: ['#c4b48e', '#b09e74'], y: 160 }); lens(v, 1, () => { flat(176, '#c0ab74'); for (let r = 0; r < 2; r++) troop(230 + r * 8, 184 + r * 6, 16, 1, 1.5, ARA, now, 1); box(-1600, 194, 3600, 58, '#4f8fa8'); for (let n = 0; n < 34; n++) { const x = -260 + n * 26 + Math.sin(now * 0.8 + n) * 6; limb([[x, 200 + (n % 5) * 10], [x + 18, 200 + (n % 5) * 10]], 'rgba(232,246,248,.45)', 1.8); } for (const [x, y, k] of [[70, 214, 0.8], [250, 208, 0.7], [160, 236, 1]]) { const X = x - ((now * 4) % 30), b = Math.sin(now * 1.6 + x) * 1.6; troop(X - 36 * k, y - 4 + b, 6, 1, 2.2 * k, ARA, now, 0); poly([[X - 56 * k, y - 8 * k + b], [X + 46 * k, y - 8 * k + b], [X + 36 * k, y + 5 * k + b], [X - 44 * k, y + 5 * k + b]], '#8a5a3a'); limb([[X + 30 * k, y - 30 * k + b], [X + 52 * k, y + 14 * k]], WOOD2, 2.4); } poly([[-1500, 256], [1900, 248], [1900, 1100], [-1500, 1100]], '#a8935c'); troop(-20, 262, 11, 2, 2.6, ARA, now, 1); banner(96, 266, 84, '#6a4578', now); });
    },
    shob({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 40, 14], hills: ['#c4b08c', '#ab976e'], y: 180 }); lens(v, 1, () => { flat(204, '#c9b07a'); for (let r = 0; r < 2; r++) troop(-120, 214 + r * 8, 18, 1, 2, ARA, now, 1); chariot(330, 224, 0.62, now, { face: -1, go: 1, who: 'aram' }); chariot(80, 224, 0.62, now, { face: -1, go: 1, who: 'aram' }); poly([[-1500, 240], [1900, 234], [1900, 1100], [-1500, 1100]], '#b89c66'); chariot(262, 256, 1.12, now, { face: -1, go: 1, who: 'shobach', c: '#6a3f7f' }); banner(294, 214, 104, '#6a4578', now); S.dust(250, now, 0.24); });
    },
    jordan({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [320, 100, 18], hills: ['#a8909a', '#8f8479'], y: 184 }); lens(v, 1, () => { flat(206, '#a89a66'); troop(-140, 216, 20, 2, 2, ISR, now, 1); banner(20, 218, 70, '#3f6f9f', now); banner(-60, 218, 70, '#b8573f', now); box(-1600, 234, 3600, 34, '#5f9db0'); person('abishai', 128, 256, { face: 1, step: now * 4.4 + 1, h1: [18, -56] }); pike(146, 258); person('joab', 172, 260, { face: 1, step: now * 4.4 + 2, h1: [18, -56] }); pike(190, 262); person('davidking', 238, 260, { face: 1, step: now * 4.4, h1: [22, -52], h2: [-8, -46] }); sword(260, 206, 0.6); person('ittai', 84, 258, { face: 1, step: now * 4.4 + 3 }); box(-1600, 250, 3600, 20, 'rgba(95,157,176,.8)'); for (let n = 0; n < 22; n++) { const x = -200 + n * 34 + Math.sin(now + n) * 6; limb([[x, 240 + (n % 4) * 7], [x + 20, 240 + (n % 4) * 7]], 'rgba(235,248,248,.5)', 1.7); } poly([[-1500, 270], [1900, 264], [1900, 1100], [-1500, 1100]], '#968a58'); });
    },
    peace({ s, now, p }) {
      const v = cam(p, now); D.hall(v, now, {}); lens(v, 1, () => { person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), h1: [30, -52] }); person('joab', 408, 214, { face: -1, breath: br(now, 1) }); pike(392, 214, 112); [['king1', 206, 0], ['king2', 128, 1.4], ['king3', 50, 2.6]].forEach(([w, x, d], i) => { const b = p.b * ramp(s, 0.6 + d, 1.8 + d); if (b < 0.5) person(w, x, 246, { face: 1, breath: br(now, i), lean: b * 0.6, nod: b * 0.4 }); else person(w, x, 247, { face: 1, sit: 1, seat: 15, legs: 'cross', lean: lerp(0.2, 1.05, (b - 0.5) * 2), nod: 0.2, h1: [lerp(20, 44, (b - 0.5) * 2), lerp(-27, -8, (b - 0.5) * 2)], h2: [lerp(16, 41, (b - 0.5) * 2), lerp(-24, -4, (b - 0.5) * 2)] }); }); });
    },
    leave({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 134, 18], hills: ['#8a5a74', '#6d4a66'], y: 190 }); lens(v, 1, () => { flat(206, '#94765c'); poly([[-1500, 250], [120, 226], [240, 208], [262, 208], [220, 236], [60, 300], [-1500, 340]], '#b3906c'); for (let i = 0; i < 17; i++) { const u = Math.max(0, (i + RN[i] * 0.7) / 17 - ((now * 0.01) % 0.04)), x = lerp(60, 252, u), y = lerp(268, 209, Math.pow(u, 0.8)); soldier(x + RN[i + 30] * 26 * (1 - u), y - Math.abs(Math.sin(now * 4 + i)) * 1.4 * (1 - u), lerp(3, 0.7, u), ARA[i % 3], '#a0653f'); } put(300, 262, 1, () => { limb([[-60, 0], [30, -6]], '#6b5038', 3); limb([[-30, -8], [48, 4]], '#6b5038', 3); poly([[10, 4], [54, 0], [60, 8], [12, 12]], '#8a5f9a'); }); grass(262, now, '#7f6548', 50); });
    },
    spring({ now, p }) {
      const v = cam(p, now); D.gate(v, now, {}); lens(v, 1, () => { [0, 1, 2, 3, 4].forEach((i) => { const u = (((now * 0.09 + i / 5) % 1) + 1) % 1; if (u < 0.86) troop(230 - 18 - u * 150, 236 + u * 34, 4, 2, lerp(1.7, 3, u), ISR, now, 1); }); person('joab', 160, 262, { face: -1, step: now * 4.4, h1: [18, -56] }); pike(142, 264); person('abishai', 214, 264, { face: -1, step: now * 4.4 + 1, h1: [18, -56] }); pike(196, 266); for (let n = 0; n < 34; n++) { const x = -160 + RN[n] * 720, y = 250 + RN[n + 40] * 40; if (x > 60 && x < 330) continue; limb([[x, y], [x, y - 8]], '#6f8a4a', 1.6); oval(x, y - 10, 2.8, 2.8, n % 3 ? '#d9483a' : '#f3e6c0'); } });
    },
    roof({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'dusk', couch: 1 }); lens(v, 1, () => person('davidking', 214, ROOF.floor + 4, { face: 1, breath: br(now), h1: [25, -44], h2: [22, -42] })); },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
