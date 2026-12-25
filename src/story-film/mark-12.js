// 《马可福音》第 12 章，「讲成故事」的写法：葡萄园的儿子；一个银币；七盏灭掉的灯；一个离得不远的文士；两个小钱。
// 那个寡妇从头到尾都站在人群后面，手里攥着钱，到最后一幕才走上来。耶稣只画成一团光（X.jesus）。
// 布景与人物在 gospel-stage.js、acts-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const HALL = { cx: 200, cy: 146, z: 1, m: 0 };
const START = {
  hall: HALL, sad: HALL, talk: HALL, vine: { cx: 200, cy: 140, z: 0.9, m: 0 }, home: { cx: 250, cy: 146, z: 1, m: 0 }, build: { cx: 200, cy: 146, z: 1 },
  tax: HALL, guard: { cx: 200, cy: 140, z: 0.9 }, denar: { cx: 200, cy: 140, z: 0.8 }, seven: { cx: 200, cy: 146, z: 0.95 }, lamps: { cx: 200, cy: 146, z: 1 }, angels: { cx: 200, cy: 140, z: 0.9 }, bush: { cx: 200, cy: 146, z: 1 },
  scribe: HALL, neigh: { cx: 200, cy: 146, z: 1 }, robes: { cx: 200, cy: 146, z: 1 }, devour: { cx: 200, cy: 146, z: 1 },
  chest: { cx: 200, cy: 146, z: 0.9, m: 0 }, hand: { cx: 200, cy: 140, z: 1, o: 0 }, mouth: { cx: 200, cy: 140, z: 1.05 }, palm: { cx: 200, cy: 140, z: 1.5, o: 1 }, gate: { cx: 200, cy: 140, z: 1.1 }, away: { cx: 200, cy: 146, z: 1.3 },
};
export const BEATS = chain(START, [
  ['祭司长、文士和长老把耶稣围在中间', 'hall', 8, { cx: 200, cy: 142, z: 0.95 }],
  ['人群最后面站着一个女人', 'hall', 8, { m: 1, cx: -40, cy: 164, z: 2 }],
  ['有一个人开辟了一个葡萄园', 'vine', 9, { cx: 226, cy: 146, z: 1.05 }],
  ['葡萄熟了', 'vine', 7, { m: 1, cx: 146, cy: 164, z: 1.6 }],
  ['回来的时候头上包着布', 'home', 8, { cx: 288, cy: 160, z: 1.5 }],
  ['园主身边只剩下一个人', 'home', 7, { m: 1, cx: 330, cy: 140, z: 2 }],
  ['佃户在楼上看见年轻人走过来', 'vine', 8, { m: 2, cx: 210, cy: 112, z: 0.95 }],
  ['他们杀了他', 'vine', 7, { m: 3, cx: 86, cy: 190, z: 1.7 }],
  ['讲到这里', 'hall', 8, { m: 2, cx: 196, cy: 158, z: 1.6 }],
  ['他又念了一句经上的话', 'build', 9, { cx: 216, cy: 138, z: 1.02 }],
  ['祭司长他们听懂了', 'hall', 6, { m: 3, cx: 300, cy: 156, z: 2 }],
  ['他们恨不得当场抓住他', 'hall', 7, { m: 4, cx: 226, cy: 146, z: 1 }],
  ['这一批走了，他们又派了一批', 'tax', 7, { cx: 210, cy: 146, z: 1.05 }],
  ['好话说完，钩子才露出来', 'tax', 7, { m: 1, cx: 262, cy: 160, z: 1.75 }],
  ['说可以，百姓会恨他', 'guard', 8, { cx: 200, cy: 150, z: 1.15 }],
  ['拿一个银币来给我看', 'tax', 6, { m: 2, cx: 214, cy: 164, z: 1.6 }],
  ['有人从钱袋里掏出一个', 'denar', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['凯撒的东西还给凯撒', 'tax', 7, { m: 3, cx: 176, cy: 156, z: 1.4 }],
  ['拿着银币的人站在那里', 'tax', 7, { m: 4, cx: 262, cy: 164, z: 2.2 }],
  ['第三批人是撒都该人', 'sad', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['从前有兄弟七个', 'seven', 9, { cx: 200, cy: 152, z: 1.05 }],
  ['一个接一个，七个都死了', 'lamps', 9, { cx: 200, cy: 150, z: 1.2 }],
  ['问的人差一点笑出来', 'sad', 7, { m: 1, cx: 284, cy: 156, z: 2 }],
  ['像天上的天使一样', 'angels', 8, { cx: 200, cy: 130, z: 1.1 }],
  ['他说起摩西在荒野里见过的', 'bush', 9, { cx: 214, cy: 164, z: 1.4 }],
  ['他不是死人的上帝', 'sad', 7, { m: 2, cx: 220, cy: 156, z: 1.4 }],
  ['旁边有一个文士，一直在听', 'scribe', 8, { cx: 212, cy: 150, z: 1.15 }],
  ['爱主你的上帝', 'scribe', 8, { m: 1, cx: 170, cy: 156, z: 1.8 }],
  ['第二条是', 'neigh', 8, { cx: 200, cy: 164, z: 1.5 }],
  ['祭坛上的烟正往上升', 'scribe', 9, { m: 2, cx: 260, cy: 140, z: 1.05 }],
  ['他是头一个点头的', 'scribe', 5, { m: 3, cx: 244, cy: 156, z: 2.1 }],
  ['那还差几步', 'scribe', 8, { m: 4, cx: 200, cy: 160, z: 1.3 }],
  ['没有人问他了', 'talk', 8, { cx: 200, cy: 140, z: 0.85 }],
  ['他们喜欢穿着长袍走来走去', 'robes', 9, { cx: 190, cy: 154, z: 1.2 }],
  ['他们吞掉寡妇的家产', 'devour', 9, { cx: 206, cy: 158, z: 1.25 }],
  ['那个穿寡妇衣服的女人没有走', 'talk', 6, { m: 1, cx: -40, cy: 152, z: 2.4 }],
  ['耶稣走到奉献箱对面', 'chest', 8, { cx: 190, cy: 146, z: 1 }],
  ['有钱人一个一个走过来', 'chest', 8, { m: 1, cx: 250, cy: 164, z: 1.5 }],
  ['响声停了', 'chest', 8, { m: 2, cx: 226, cy: 156, z: 1.2 }],
  ['她攥了那么久的手', 'hand', 9, { o: 1, cx: 200, cy: 140, z: 1.15 }],
  ['她本来可以留下一个', 'hand', 5, { o: 1, cx: 214, cy: 142, z: 1.9 }],
  ['她松开手', 'mouth', 7, { cx: 200, cy: 148, z: 1.2 }],
  ['没有人转过头来', 'chest', 8, { m: 3, cx: 306, cy: 156, z: 1.25 }],
  ['耶稣把门徒叫过来', 'chest', 8, { m: 4, cx: 112, cy: 164, z: 1.6 }],
  ['彼得看看那只箱子', 'chest', 7, { m: 5, cx: 262, cy: 176, z: 2.3 }],
  ['她却是从自己的缺乏里', 'palm', 8, { o: 1, cx: 206, cy: 142, z: 1.1 }],
  ['彼得转过头去找她', 'gate', 9, { cx: 208, cy: 156, z: 1.35 }],
  ['她不知道有人看见了', 'away', 9, { cx: 200, cy: 140, z: 0.85 }],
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
  const S = bibleStage(K, { ...GOSPEL_FOLK, owner: dye('zebedee', '#3f7a6a', '#2d5d50', { sash: '#e9c27a' }), heir: dye('rich', '#f1e6cc', '#cdbf9f', { sash: '#c2413c', turban: undefined }), hurt: { ...GOSPEL_FOLK.hired2, turban: '#efe6d2' }, sadd: dye('rich', '#8f3f4f', '#6d2e3a', { beard: '#8a8078', hair: '#8a8078' }), sadd2: dye('magus1', '#4f6f8f', '#3a546d', { turban: '#e6dcc4', beard: '#3a2a22', hair: '#3a2a22' }), bride: { ...FOLK.woman2, top: '#b8433a', cloth: '#b8433a', shade: '#8f322b', wrap: '#f0c9a0', band: '#f0b451' },
    b1: dye('man', '#5f7f8f', '#48626f'), b2: dye('bearer3', '#a8683f', '#83502f', { gown: 1 }), b3: dye('taxman2', '#8a7aa0', '#6a5d7d'), b4: dye('withered', '#7f8f4a', '#616e36'), b5: dye('deaf', '#c08a4a', '#986a34'), b6: dye('jamesalph', '#4f7a72', '#3a5d56'), b7: dye('john', '#a85a5a', '#824444') });
  const X = gospelStage(S, K), { A, tone } = X, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, wash, blaze, oil, jar, bush, banner } = S;
  const { br, P, sitting, kneel, row, leaf } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, WS = '#a8714a', WD = '#8a5838';
  const smoke = (x, y, now, h = 150, c = '120,110,120') => { for (let n = 0; n < 26; n++) { const u = ((now * 0.09 + n / 26) % 1 + 1) % 1; oval(x + Math.sin(u * 6 + now * 0.5) * 9 * u + u * 30 + (RN[n] - 0.5) * 26 * (0.3 + u), y - u * h, 7 + u * 20, 6 + u * 13, `rgba(${c},${0.2 * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.06))})`); } };
  /** 寡妇：手攥在胸前 */
  const widow = (x, y, now, o = {}) => P('widowp', x, y, { h1: [13, -62], h2: [11, -58], nod: 0.16, breath: br(now, 7), ...o });
  const back = (now) => { P('zebedee', -4, 243, { breath: br(now, 8) }); P('bearer3', 30, 247, { breath: br(now, 9) }); P('woman', 62, 243, { breath: br(now, 10) }); };

  // ── 葡萄园 ──
  const vineAt = (x, y, k, now, time) => put(x, y, k, () => { limb([[0, 0], [0, -62]], tone('#7a5a3c', time), 4); limb([[0, -30], [-26, -48], [-40, -46]], tone('#6b4a32', time), 4.4); limb([[0, -34], [26, -50], [42, -46]], tone('#6b4a32', time), 4.4); for (let n = 0; n < 13; n++) leaf(-40 + n * 6.6, -40 - (n % 3) * 8, 0.62, (RN[n + 7] - 0.5) * 2.6 + Math.sin(now + n) * 0.06, tone(n % 2 ? '#6f9a4a' : '#5a843e', time), tone('#3f6334', time)); for (const [u, w] of [[-28, -36], [2, -34], [30, -36]]) for (let n = 0; n < 9; n++) oval(u - 5 + (n % 3) * 5 + Math.floor(n / 3) * 1.6 * (n % 3 === 0 ? 1 : n % 3 === 2 ? -1 : 0), w + Math.floor(n / 3) * 5, 3.3, 3.3, tone(n % 2 ? '#6f3f7a' : '#5a2f66', time)); });
  const vineyard = (v, now, time, shut) => {
    sky(time, v, now, { sun: time === 'dusk' ? [90, 146, 20] : [90, 14, 15], hills: [tone('#a5a08c', time), tone('#8f9468', time)], y: 180 });
    lens(v, 0.6, () => { flat(196, tone('#a8a866', time)); for (let n = -9; n < 18; n++) vineAt(n * 58 + 20, 222, 0.5, now, time); });
    lens(v, 1, () => { flat(226, tone('#b9a068', time)); box(-1600, 236, 3600, 40, tone('#cdb27e', time));
      for (let n = 0; n < 34; n++) { const x = 128 + n * 26; for (let r = 0; r < 2; r++) box(x + (r % 2) * 12, 214 - r * 12, 25, 12, tone(['#b39c80', '#a18b70', '#bfa98c'][(n + r) % 3], time), 3); }
      const T = 306; box(T, 92, 76, 140, tone('#d2b88c', time)); box(T + 54, 92, 22, 140, tone('#b39a70', time)); box(T - 8, 86, 92, 10, tone('#b39a70', time), 2); for (let n = 0; n < 10; n++) box(T + 6 + RN[n] * 56, 104 + RN[n + 20] * 110, 14, 2.6, 'rgba(100,70,46,.25)'); box(T + 24, 180, 26, 52, tone('#5a4032', time), 3); box(T + 26, 122, 16, 20, tone('#4a352c', time), 2);
      for (const u of [T - 6, T + 78]) limb([[u, 88], [u, -26]], tone('#7a5a3c', time), 4); poly([[T - 18, -22], [T + 36, -46], [T + 92, -22]], tone('#a9854c', time));
      for (const x of [218, 440, 520, 600]) vineAt(x, 240, 1, now, time); poly([[232, 246], [298, 246], [290, 262], [240, 262]], tone('#a08a70', time)); oval(265, 246, 33, 6, tone('#c2ab8c', time)); oval(265, 246, 27, 4, tone('#6d2f4a', time));
      for (const x of [94, 146]) { box(x - 7, 158, 14, 84, tone('#a88f70', time), 2); box(x - 10, 152, 20, 9, tone('#c9b08c', time), 2); } if (shut) { box(100, 170, 40, 70, tone('#7a5236', time)); for (const u of [110, 120, 130]) limb([[u, 172], [u, 238]], tone('#573722', time), 1.6); limb([[100, 186], [140, 224]], tone('#573722', time), 3); } });
  };
  /** 园子里的佃户站在楼上 */
  const tenants = (now, y, f = -1) => { P('hired', 324, y, { face: f, breath: br(now) }); P('bearer1', 358, y, { face: f, h1: [22, -76], breath: br(now, 1) }); };

  // ── 奉献箱 ──
  const chestAt = (x, y, k, now, heap = 0) => put(x, y, k, () => { box(-26, -40, 52, 40, '#8a5d3a', 3); box(12, -40, 14, 40, '#704828', 3); for (const u of [-34, -10]) box(-27, u, 54, 4.6, '#c99a4a'); for (const u of [-20, 18]) oval(u, -20, 2, 2, '#e9c27a'); poly([[-7, -40], [7, -40], [24, -72], [-24, -72]], '#c98f3f'); poly([[2, -40], [7, -40], [24, -72], [8, -72]], '#a5702c'); oval(0, -72, 24, 6, '#efc878'); oval(0, -72, 20, 4.4, '#5a3a24'); if (heap > 0.02) for (let n = 0; n < 16; n++) { const u = (RN[n + 5] - 0.5) * 32; oval(u, -72 - (1 - Math.abs(u) / 17) * 8 * heap * RN[n + 40], 5, 2.6, n % 3 ? '#e9c869' : '#dfe3e6'); } });
  const treasury = (v, now) => {
    wash(['#d8c49c', '#d8c49c']); lens(v, 0.7, () => { box(-1500, -400, 3400, 640, '#d9c6a0'); for (let r = 0; r < 12; r++) { limb([[-1500, -60 + r * 24], [1900, -60 + r * 24]], 'rgba(120,90,60,.16)', 1.4); for (let n = -24; n < 32; n++) limb([[n * 60 + (r % 2) * 30, -60 + r * 24], [n * 60 + (r % 2) * 30, -36 + r * 24]], 'rgba(120,90,60,.13)', 1.4); } for (let n = -5; n < 9; n++) { const x = n * 190 + 100; g.beginPath(); g.moveTo(x - 30, 210); g.lineTo(x - 30, 92); g.arc(x, 92, 30, Math.PI, 0); g.lineTo(x + 30, 210); g.closePath(); g.fillStyle = '#a5d0d8'; g.fill(); box(x - 30, 176, 60, 36, '#e6d5ae'); box(x - 36, 92, 6, 120, '#efe2c4'); box(x + 30, 92, 6, 120, '#c9b48a'); } A.crowd(-300, 700, 212, 18, now, { k: 0.8, seed: 61, spread: 4 }); });
    lens(v, 1, () => { A.paving(226, '#cdb58c', 'day', 76); for (const x of [-60, 176, 412, 648]) A.pillar(x, 232, 250, 30, '#f1e6cc'); poly([[20, 226], [150, 226], [60, 330], [-120, 330]], 'rgba(255,244,206,.22)'); });
  };
  /** 近看的一只手，手心朝上。o 0 攥着 → 1 张开；n 手心里几个钱 */
  const bigHand = (x, y, o, n, k = 1, rot = 0) => put(x, y, k, () => {
    poly([[-330, 10], [-150, -34], [-104, -26], [-96, 46], [-150, 74], [-330, 150]], '#8a8494'); poly([[-330, 90], [-150, 40], [-98, 26], [-96, 46], [-150, 74], [-330, 150]], '#6b6675'); limb([[-106, -28], [-98, 46]], '#a9a4b4', 5);
    limb([[-104, 12], [-34, 6]], WS, 42); limb([[-100, 28], [-30, 22]], WD, 9); oval(8, 6, 54, 34, WS, -0.06); oval(6, 14, 40, 20, '#b98256', -0.06);
    for (let q = 0; q < n; q++) { const [u, w] = q ? [22, 2] : [-8, 10]; oval(u + 1, w + 2, 11, 7, 'rgba(60,34,26,.4)'); oval(u, w, 11, 7, '#a8632f'); oval(u - 0.6, w - 1, 9, 5.4, '#c98348'); limb([[u - 4, w - 2], [u + 3, w - 2.4]], '#e3ac72', 1.3); }
    for (let q = 0; q < 4; q++) { const y0 = -20 + q * 14, len = [46, 54, 52, 40][q], e = [lerp(-6 + q * 2, 48 + len, o), lerp(y0 + 5, y0 - 2 + q * 1.5, o)]; limb([[46 - Math.abs(q - 1.5) * 3, y0], [lerp(54, 48 + len * 0.5, o), y0 + 1], e], q % 2 ? '#a26b45' : WS, 14); if (o < 0.6) limb([[e[0] - 2, e[1] - 3], [e[0] - 2, e[1] + 3]], '#d0a27a', 2.4); else oval(e[0] + 2, e[1] - 1, 4, 3, '#d0a27a'); }
    limb([[-22, -20], [lerp(16, 6, o), lerp(-24, -38, o)], [lerp(40, 34, o), lerp(-14, -52, o)]], '#a26b45', 15);
  }, rot);

  const hall = (now, m) => {
    X.jesus(200, 246, now, { bright: m === 2 ? 1.3 : 1.08 }); P('peter', 142, 249, { breath: br(now), ...RIM }); P('john', 106, 246, { breath: br(now, 1), ...RIM }); back(now); widow(-44, 249, now, { nod: m === 1 ? 0.3 : 0.16 });
    if (m === 4) return; const a = m >= 2; P('elder', 376, 243, { face: -1, nod: a ? 0.12 : 0, breath: br(now, 2) }); P('scribe', 336, 247, { face: m === 3 ? -1 : -1, nod: a ? 0.14 : 0, h1: m === 3 ? [18, -56] : null, breath: br(now, 3), ...RIM }); P('highpriest', 294, 245, { face: m === 3 ? 1 : -1, nod: a ? 0.16 : 0, h1: m === 0 || m === 1 ? [22, -58] : m === 3 ? [16, -60] : null, breath: br(now, 4), ...RIM });
  };

  return {
    /** 廊子底下。m 0 围着他、1 后面的寡妇、2 他问、3 听懂了、4 走了 */
    hall({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.portico(v, now, {}); lens(v, 1, () => { hall(now, m); if (m === 4) { const u = cl(s / B.dur) * 120, st = s < B.dur - 0.05 ? now * 4.6 : null; P('elder', 366 + u, 243, { step: st }); P('scribe', 322 + u, 247, { step: st && st + 1 }); P('highpriest', 276 + u * 0.9, 245, { step: st && st + 2 }); row([['farmer', 262, -1]], 250, now); } });
    },
    /** 葡萄园。m 0 园主租出去、1 仆人空手回去、2 儿子走来、3 门关上，门外一件外衣 */
    vine({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, time = m === 3 ? 'dusk' : 'day'; vineyard(v, now, time, m === 3);
      lens(v, 1, () => {
        if (m === 0) { P('owner', 186, 250, { h1: [30, -72], breath: br(now) }); P('bearer1', 250, 256, { face: -1, breath: br(now, 1) }); P('hired', 290, 252, { face: -1, breath: br(now, 2) }); put(66, 252, 1, () => S.donkey(0, 0, 1, now, { face: -1, load: 1 })); }
        else if (m === 1) { const u = cl(s / B.dur) * 74, st = s < B.dur - 0.05 ? now * 3 : null; P('bearer1', 186, 252, { face: -1, h1: [30, -80], breath: br(now) }); limb([[156, 172], [152, 120]], '#6b4a32', 5); P('hired', 224, 250, { face: -1, h1: [16, -50], breath: br(now, 1) }); P('hired2', 116 - u, 253, { face: -1, step: st, lean: 0.4, nod: 0.24, h1: [20, -44], h2: [4, -40] }); }
        else if (m === 2) { const x = lerp(-20, 62, cl(s / 6.5)), st = s < 6.45 ? now * 4.2 : null; tenants(now, 88); P('heir', x, 252, { step: st, nod: -0.06, breath: br(now) }); P('farmer', 262, 252, { face: -1, h1: [16, -56], breath: br(now, 3) }); }
        else { X.cloak(44, 254, 0.95, tone('#f1e6cc', time), tone('#cdbf9f', time)); limb([[64, 260], [92, 252]], tone('#8a5a34', time), 3); tenants(now, 88, 1); }
      });
    },
    /** 园主家门口。m 0 头上包着布的仆人、1 园主和儿子 */
    home({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.street(v, now, { time: 'dusk', lit: 0.8, open: 1 });
      lens(v, 1, () => { P('owner', 318, 214, { face: m ? 1 : -1, h1: m ? [30, -76] : [18, -58], nod: m ? 0.02 : 0.16, breath: br(now) }); if (m) P('heir', 366, 214, { face: -1, breath: br(now, 1) }); if (!m) { person('hurt', 244, 246, { lean: 0.24, nod: 0.2, h1: [20, -78], breath: br(now, 2) }); P('hired2', 202, 250, { lean: 0.3, nod: 0.26, h1: [18, -44], breath: br(now, 3) }); } });
    },
    /** 盖房子的人扔掉的石头，最后放进了墙角 */
    build({ s, now, p }) {
      const v = cam(p, now), q = cl((s - 3.4) / 2.2), u = q * q * (3 - 2 * q); sky('day', v, now, { sun: [90, 14, 15], hills: ['#a89a8c', '#96826e'], y: 180 }); lens(v, 0.6, () => { flat(200, '#b3a870'); for (const [x, k] of [[-140, 0.8], [20, 0.7], [110, 0.6]]) X.olive(x, 210, k, now); });
      lens(v, 1, () => { flat(230, '#cdb27e'); for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) { if (r === 0 && n === 0) continue; if (r === 4 && n < 3) continue; box(232 + n * 46 - (r % 2 && n ? 20 : 0), 218 - r * 26, r % 2 && !n ? 25 : 45, 25, ['#d8c39a', '#ccb589', '#e2d0aa'][(n + r * 2) % 3], 2); }
        for (const x of [250, 344]) limb([[x, 244], [x, 60]], '#7a5a3c', 4); limb([[240, 112], [420, 112]], '#8a6a44', 5); P('hired', 322, 110, { face: -1, lean: 0.3, h1: [24, -36], h2: [20, -34], breath: br(now) }); P('bearer1', 168, 250, { face: u > 0.05 ? 1 : 1, h1: [22, -56], breath: br(now, 1) });
        for (let n = 0; n < 12; n++) limb([[44 + n * 7, 254], [40 + n * 7 + Math.sin(now + n) * 2, 232 - (n % 3) * 5]], n % 2 ? '#8f9450' : '#a9a860', 2); const x = lerp(82, 232, u), y = lerp(240, 244, u) - Math.sin(Math.PI * u) * 46; if (u > 0.02) glow(x + 22, y - 13, 60, 0.6 * u, '255,226,152'); put(x, y, 1, () => { poly([[0, 0], [1, -25], [44, -26], [46, 0]], '#c98f5f'); poly([[32, 0], [33, -26], [44, -26], [46, 0]], '#a8714a'); limb([[2, -25], [44, -26]], '#ecc394', 2); }, lerp(0.22, 0, u)); });
    },
    /** 院子里问交税。m 0 走来、1 客气地问、2 拿银币、3 他回答、4 举着银币发愣 */
    tax({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.court(v, now, { crowd: 26 });
      lens(v, 1, () => { X.jesus(150, 247, now, { bright: m === 3 ? 1.3 : 1.08 }); P('james', 92, 249, { breath: br(now), ...RIM }); P('andrew', 54, 246, { breath: br(now, 1), ...RIM }); if (m === 3 || m === 0) widow(-20, 248, now);
        const d = m ? 0 : (1 - cl(s / 3.5)) * 110, st = !m && s < 3.45 ? now * 4.4 : null; P('taxman', 366 + d, 243, { face: -1, step: st, breath: br(now, 3) }); P('pharisee', 326 + d, 247, { face: -1, step: st && st + 1, nod: m === 1 ? 0.16 : 0, h1: m === 1 ? [14, -60] : null, breath: br(now, 4), ...RIM });
        const h = m === 2 ? [28, -66] : m === 3 ? [20, -62] : m === 4 ? [21, -74] : m === 1 ? [30, -58] : null; P('herodian', 268 + d, 248, { face: -1, step: st && st + 2, lean: m === 1 ? 0.3 : 0, nod: m === 1 ? 0.14 : m === 4 ? 0.12 : 0, h1: h, h2: m === 1 ? [22, -52] : null, breath: br(now, 2), ...RIM }); if (m >= 2) { const x = 268 - h[0] - 3, y = 248 + h[1] - 5; glow(x, y, 15, 0.7, '240,246,255'); oval(x, y, 4.6, 5, '#eef2f4'); oval(x, y, 3, 3.4, '#c3cad0'); } });
    },
    /** 街上走过的罗马兵，路边的人让开 */
    guard({ s, now, p, B }) {
      const v = cam(p, now); A.street(v, now, {}); const st = s < B.dur - 0.05 ? now * 4.8 : null, u = cl(s / B.dur) * 90;
      lens(v, 1, () => { for (let n = 0; n < 4; n++) { const x = 30 + n * 50 + u; limb([[x + 15, 256], [x + 15, 134]], '#8a6a44', 3); poly([[x + 11, 136], [x + 15, 120], [x + 19, 136]], '#d5dade'); P('gsoldier', x, 248, { step: st, h1: [15, -62] }); put(x - 3, 208, 1, () => { oval(0, 0, 12, 21, '#8f2f2c'); oval(0, 0, 9, 17, '#b8433a'); oval(0, 0, 3.4, 4.4, '#e9c27a'); }); } P('woman', 380, 252, { face: -1, nod: 0.1, breath: br(now) }); P('zebedee', 418, 250, { face: -1, nod: 0.16, breath: br(now, 1) }); P('child', 354, 256, { k: 0.62, face: -1 }); });
    },
    /** 近看银币：一个人的侧脸，边上一圈小点 */
    denar({ now, p }) {
      const v = cam(p, now); X.court(v, now, { crowd: 0 }); fade(0.55, () => wash(['#e6d8b4', '#d8c49c']));
      lens(v, 1, () => { glow(200, 130, 190, 0.5, '255,250,230'); limb([[330, 420], [286, 250], [262, 206]], '#a26b45', 50); oval(202, 136, 78, 80, '#8f979e'); oval(198, 132, 78, 80, '#dfe4e7'); oval(198, 132, 69, 71, '#c9d0d5'); for (let n = 0; n < 40; n++) { const t = (n / 40) * 6.283; oval(198 + Math.cos(t) * 73, 132 + Math.sin(t) * 75, 1.8, 1.8, '#a5adb4'); }
        const c = '#eef1f3', d = '#9aa3ab'; put(198, 134, 1, () => { poly([[-26, 58], [-20, 26], [-34, 8], [-34, -20], [-20, -42], [4, -48], [24, -38], [30, -20], [28, -12], [38, 4], [30, 8], [31, 18], [26, 30], [10, 32], [12, 46], [26, 58], [0, 64]], d); put(-2, -2, 1, () => poly([[-26, 58], [-20, 26], [-34, 8], [-34, -20], [-20, -42], [4, -48], [24, -38], [30, -20], [28, -12], [38, 4], [30, 8], [31, 18], [26, 30], [10, 32], [12, 46], [26, 58], [0, 64]], c)); for (let n = 0; n < 8; n++) oval(-34 + n * 8, -14 - Math.sin(n / 7 * 3.1) * 14, 6.4, 3, '#aab2b9', -0.7 + n * 0.16); limb([[-34, -8], [-44, 8]], '#aab2b9', 3); limb([[-34, -8], [-46, -4]], '#aab2b9', 3); });
        limb([[60, 420], [104, 280], [138, 226], [146, 196]], WS, 28); limb([[290, 232], [262, 214], [244, 192]], WS, 28); oval(243, 188, 8, 6, '#d0a27a', -0.8); const u = ((now * 0.22) % 1 + 1) % 1; if (u < 0.4) limb([[150 + u * 200, 90], [140 + u * 200, 120]], `rgba(255,255,255,${0.7 * Math.sin((u / 0.4) * Math.PI)})`, 5); });
    },
    /** 撒都该人。m 0 走来、1 笑着问、2 他回答，没有人笑了 */
    sad({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.portico(v, now, {}); const j = m === 1 ? Math.abs(Math.sin(now * 5)) * 1.6 : 0;
      lens(v, 1, () => { X.jesus(150, 246, now, { bright: m === 2 ? 1.35 : 1.08 }); P('levi', 92, 249, { breath: br(now), ...RIM }); P('thomas', 54, 246, { breath: br(now, 1), ...RIM }); const d = m ? 0 : (1 - cl(s / 3.4)) * 110, st = !m && s < 3.35 ? now * 4.2 : null;
        P('elder', 350 + d, 243, { face: -1, step: st, breath: br(now, 2) }); P('sadd2', 312 + d, 247 - j, { face: m === 1 ? -1 : -1, step: st && st + 1, h1: m === 1 ? [10, -74] : null, nod: m === 2 ? 0.18 : 0, breath: br(now, 3), ...RIM }); P('sadd', 262 + d, 248 - j * 0.6, { face: -1, step: st && st + 2, h1: m === 1 ? [30, -74] : null, h2: m === 1 ? [24, -60] : null, nod: m === 2 ? 0.2 : -0.04, breath: br(now, 4), ...RIM }); });
    },
    /** 七个兄弟，排成一排，新娘站在老大旁边 */
    seven({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 146, 20], hills: ['#8a6a72', '#75566a'], y: 184 }); lens(v, 0.66, () => { flat(204, tone('#c2a878', 'dusk')); for (let n = -7; n < 12; n++) A.block(n * 84 - 20, 212, 70, 54 + RN[n + 30] * 40, { time: 'dusk', lit: 0.8, door: 1, seed: n + 20, dome: n % 3 === 0 }); });
      lens(v, 1, () => { flat(232, tone('#cdb27e', 'dusk')); for (const x of [-10, 412]) limb([[x, 240], [x, 92]], '#6b4530', 5); g.beginPath(); g.moveTo(-10, 96); g.quadraticCurveTo(200, 150, 412, 96); g.strokeStyle = '#8a6a3c'; g.lineWidth = 2; g.stroke(); for (let n = 0; n < 9; n++) { const u = (n + 0.5) / 9, x = lerp(-10, 412, u), y = 96 + 54 * 2 * u * (1 - u) + 2; oil(x, y + 12, 0.5, now, 1); }
        ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'].forEach((w, n) => P(w, 298 - n * 43, 249 - (n % 2) * 3, { k: 1 - n * 0.05, breath: br(now, n), h1: n ? null : [20, -56] })); P('bride', 346, 250, { face: -1, h1: [20, -56], nod: 0.14, breath: br(now, 8) }); });
    },
    /** 七盏灯，一盏一盏灭了，只剩她一个人 */
    lamps({ s, now, p }) {
      const v = cam(p, now), left = cl(1 - (s - 0.8) / 6.6), dk = lerp(0.62, 0.12, left), dm = (c) => X.mix(c, '#171634', dk); wash([dm('#a9805f'), dm('#a9805f')]);
      lens(v, 1, () => { box(-1600, -900, 3600, 1130, dm('#b98f6a')); box(-1600, 196, 3600, 36, dm('#94694a')); for (let n = 0; n < 30; n++) box(-700 + n * 50, 10 + RN[n + 8] * 170, 16, 2.4, 'rgba(60,34,40,.16)'); box(-1600, 230, 3600, 900, dm('#8f6a50')); limb([[-1600, 231], [1900, 231]], dm('#b08a68'), 2.4); box(44, 122, 312, 8, dm('#7a5236'), 2); for (const u of [70, 330]) limb([[u, 130], [u + (u < 200 ? 12 : -12), 146]], dm('#5a3a28'), 4);
        for (let n = 0; n < 7; n++) { const on = cl(1 - (s - 0.8 - n * 0.95) / 0.5); oil(74 + n * 42, 121, 1.15, now, on); if (on < 0.98) { const q = s - 1.1 - n * 0.95; if (q > 0 && q < 2.6) for (let r = 0; r < 4; r++) oval(82 + n * 42 + Math.sin(q * 3 + r) * 3, 104 - q * 12 - r * 6, 3 + q, 2.6 + q, `rgba(210,200,220,${0.3 * (1 - q / 2.6)})`); } }
        poly([[110, 240], [290, 240], [312, 262], [88, 262]], dm('#6a4a6a')); fade(1, () => sitting('widowp', 200, 250, { face: 1, nod: lerp(0.34, 0.1, left), breath: br(now) })); }); A.dim(0.12 * (1 - left), '14,14,40');
    },
    /** 夜空里的天使：几道偏白的光 */
    angels({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null }); lens(v, 0.5, () => { for (let n = 0; n < 9; n++) oval(-300 + n * 120 + Math.sin(now * 0.2 + n) * 12, 236 + (n % 3) * 14, 110, 26, 'rgba(120,130,190,.22)'); }); lens(v, 1, () => { [[60, 214, 84], [134, 190, 100], [212, 206, 112], [296, 186, 98], [364, 216, 82], [-40, 200, 74], [470, 196, 78]].forEach(([x, y, h], n) => X.angel(x, y + Math.sin(now * 0.6 + n * 1.7) * 4, now + n, { h, a: 0.92, bright: 0.85 })); for (let n = 0; n < 8; n++) oval(-160 + n * 110, 262 + (n % 2) * 12, 100, 24, 'rgba(150,160,214,.34)'); });
    },
    /** 摩西和烧着的荆棘 */
    bush({ now, p }) {
      const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { S.above(300, 200, 0.7, now); blaze(300, 242, 120, 104, now); for (let n = 0; n < 13; n++) { const x0 = 284 + (n % 5) * 8, lean = (n - 6) * 8 + (RN[n] - 0.5) * 12, h = 52 + RN[n + 9] * 34 - Math.abs(n - 6) * 3, pt = (q) => [x0 + lean * q * q + Math.sin(now * 1.4 + n) * q, 246 - h * q]; limb([pt(0), pt(0.35), pt(0.7), pt(1)], '#5a3d2c', 3); for (let q = 0; q < 6; q++) { const [x, y] = pt(0.36 + q * 0.128); oval(x + (q % 2 ? 5 : -5), y, 6, 3, (n + q) % 2 ? '#5f8a4a' : '#79a35a', q % 2 ? -0.5 : 0.5); } } blaze(276, 250, 26, 34, now + 1); blaze(322, 250, 28, 40, now + 2); kneel('moses', 176, 252, { nod: 0.3, h1: [20, -70], h2: [16, -66], shin: '#823d2a', breath: br(now), ...RIM }); limb([[120, 258], [70, 252]], '#8a5a34', 3.4); S.sheep(40, 246, 0.9, now); S.sheep(6, 250, 1, now, '#f2ead9', -1, 1); });
    },
    /** 问诫命的文士。m 0 走上前、1 第一条、2 望着祭坛的烟、3 点头、4 只差几步 */
    scribe({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.court(v, now, { crowd: 18, time: 'day' });
      lens(v, 0.8, () => { S.altar(372, 236, 1.5, now, 26); smoke(372, 160, now, 190); });
      lens(v, 1, () => { X.jesus(150, 247, now, { bright: m === 1 ? 1.4 : m === 4 ? 1.2 : 1.08 }); P('peter', 92, 249, { breath: br(now), ...RIM }); P('john', 54, 246, { breath: br(now, 1), ...RIM }); const u = m ? 1 : cl(s / 3), st = !m && u < 1 ? now * 4 : null, nd = m === 3 ? 0.14 + 0.16 * Math.max(0, Math.sin(now * 3)) : m === 4 ? 0.12 : 0;
        P('scribe2', lerp(330, 244, u), 249, { face: m === 2 ? 1 : -1, step: st, nod: m === 2 ? -0.12 : nd, h1: m === 0 && u === 1 ? [22, -58] : m === 2 ? [30, -74] : null, breath: br(now, 2), ...RIM }); if (m === 4) for (let n = 0; n < 3; n++) oval(218 - n * 17, 255 + (n % 2) * 5, 6.4, 2.6, 'rgba(255,240,190,.75)'); });
    },
    /** 矮墙两边的邻居：递过去一个饼 */
    neigh({ s, now, p }) {
      const v = cam(p, now), u = cl((s - 0.8) / 1.8); sky('dawn', v, now, { sun: [200, 146, 20], hills: ['#a08a94', '#8f7a80'], y: 180 }); lens(v, 0.6, () => { flat(202, tone('#a8a866', 'dawn')); for (const x of [120, 250, 330]) X.olive(x, 212, 0.65, now, 'dawn'); });
      lens(v, 1, () => { A.block(-120, 238, 190, 134, { time: 'dawn', seed: 4, lit: 0.6 }); A.block(330, 238, 190, 126, { time: 'dawn', seed: 9, lit: 0.6, c: '#d1b98e' }); flat(236, tone('#cdb27e', 'dawn')); const hx = lerp(168, 200, u); P('woman2', 152, 250, { h1: [lerp(18, 40, u), -66], h2: [lerp(14, 34, u), -62], lean: 0.08 * u, breath: br(now) }); P('motherlaw', 248, 250, { face: -1, h1: [lerp(16, 38, u), -64], h2: [lerp(12, 32, u), -60], nod: 0.06, breath: br(now, 1) }); A.loaf(lerp(176, 200, u), 185, 1.1); glow(200, 180, 50, 0.4 * u, '255,226,152'); for (let r = 0; r < 2; r++) for (let n = 0; n < 3 - r; n++) box(181 + n * 15 + r * 7 - 3, 244 - r * 14, 15, 14, tone(['#b39c80', '#a18b70', '#bfa98c'][(n + r) % 3], 'dawn'), 3); });
    },
    /** 众人听他说话。m 1 近看寡妇抬头 */
    talk({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.portico(v, now, {}); lens(v, 1, () => { X.jesus(200, 246, now, { bright: 1.25 }); P('peter', 142, 249, { breath: br(now), ...RIM }); P('john', 106, 246, { breath: br(now, 1), ...RIM }); back(now); widow(-44, 249, now, { nod: m ? -0.3 : 0.2 }); row([['shepherd', 268, -1], ['jairuswife', 304, -1], ['b2', 340, -1], ['taxman2', 376, -1], ['bearer1', 416, -1]], 247, now, RIM); P('child', 246, 254, { k: 0.62, face: -1, ...RIM }); });
    },
    /** 街上的长袍，大家弯腰问安 */
    robes({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur), st = s < B.dur - 0.05 ? now * 2.8 : null, x = lerp(110, 200, u); A.street(v, now, {});
      lens(v, 1, () => { const trail = (q, c, d) => { poly([[q - 8, 196], [q + 4, 196], [q + 2, 252], [q - 44, 254], [q - 34, 246]], c); limb([[q - 44, 254], [q + 2, 252]], d, 2.4); }; trail(x - 52, '#4a6058', '#e8cf9a'); P('scribe2', x - 52, 250, { step: st, nod: -0.12, h1: [16, -52] }); trail(x, '#5a4a6f', '#e8cf9a'); P('scribe', x, 252, { step: st && st + 1, nod: -0.16, h1: [20, -60] }); P('hired2', 286, 250, { face: -1, lean: 0.62, nod: 0.3, breath: br(now) }); P('bearer1', 330, 248, { face: -1, lean: 0.5, nod: 0.24, breath: br(now, 1) }); P('b3', 8, 248, { lean: 0.5, nod: 0.26, breath: br(now, 2) }); });
    },
    /** 前面在祷告，后面有人把寡妇家的东西搬走 */
    devour({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur) * 70, st = s < B.dur - 0.05 ? now * 3.8 : null; sky('dusk', v, now, { sun: [60, 146, 20], hills: ['#8a6a72', '#75566a'], y: 184 }); lens(v, 0.6, () => { flat(204, tone('#c2a878', 'dusk')); for (let n = -7; n < 5; n++) A.block(n * 84 - 90, 210, 70, 50 + RN[n + 30] * 34, { time: 'dusk', lit: 0.6, door: 1, seed: n + 20 }); });
      lens(v, 1, () => { box(258, 76, 230, 162, tone('#c9ad82', 'dusk')); box(250, 68, 246, 12, tone('#a88c62', 'dusk'), 2); for (let n = 0; n < 12; n++) box(266 + RN[n] * 190, 88 + RN[n + 30] * 130, 14, 2.6, 'rgba(90,56,50,.25)'); box(306, 136, 50, 102, '#3a2830', 2); flat(236, tone('#c2a474', 'dusk')); P('woman2', 342, 242, { face: -1, k: 0.96, nod: 0.16, breath: br(now, 7), h1: [16, -50], h2: [12, -48] });
        for (const [x, d, w] of [[246, 0, 'bearer1'], [196, 1.5, 'hired']]) { const q = x - u; if (d) { put(q - 6, 146, 1, () => jar(0, 14, 1.05, '#a85c34')); } else { box(q - 22, 122, 40, 24, '#7a5236', 2); limb([[q - 22, 130], [q + 18, 130]], '#c99a4a', 2); } P(w, q, 246, { face: -1, step: st && st + d, h1: [12, -98], h2: [-2, -98] }); }
        P('scribe', 92, 262, { k: 1.16, face: -1, nod: -0.3, h1: [20, -96 + Math.sin(now) * 2], h2: [12, -98 + Math.sin(now) * 2], breath: br(now) }); poly([[90, 198], [106, 198], [140, 264], [84, 264]], '#433654'); limb([[84, 264], [140, 264]], '#e8cf9a', 2.4); });
    },
    /** 奉献箱。m 0 坐下来看、1 有钱人、2 她走上来、3 她走开、4 叫门徒过来、5 近看箱子 */
    chest({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, h = m === 0 ? 0.35 : 1; treasury(v, now);
      lens(v, 1, () => { box(20, 226, 92, 22, '#e2d0a8', 2); limb([[20, 227], [112, 227]], '#f6ead0', 2); X.jesus(66, 230, now, { h: LIGHT.sit, bright: 1.15 }); chestAt(396, 246, 1, now, 0.8); chestAt(300, 250, 1.12, now, h);
        if (m === 4 || m === 5) { P(m === 5 ? 'james' : 'peter', 128, 251, { face: m === 5 ? 1 : -1, breath: br(now), ...RIM }); P('andrew', 166, 248, { face: m === 5 ? 1 : -1, breath: br(now, 1), ...RIM }); P('john', 8, 249, { breath: br(now, 2), ...RIM }); if (m === 5) P('peter', 214, 252, { nod: 0.24, h1: [16, -50], breath: br(now, 3) }); return; }
        if (m < 2) { P('sadd', 366, 253, { face: -1, breath: br(now, 2) }); const pour = m === 1; P('rich', 244, 254, { h1: pour ? [36, -98] : [16, -56], h2: pour ? [30, -92] : null, breath: br(now) }); if (pour) { for (let n = 0; n < 18; n++) { const u = ((now * 1.7 + n / 18) % 1 + 1) % 1; oval(286 + n % 5 * 5 + (RN[n] - 0.5) * 8, 160 + u * 14 - Math.sin(u * 3.1) * 8, 4, 3, n % 3 ? '#efcf74' : '#e6eaec'); } } P('sadd2', 196, 250, { breath: br(now, 1), nod: 0.02 }); P('bearer1', 158, 246, { h1: [15, -54], breath: br(now, 3) }); }
        else if (m === 2) { const u = cl(s / 6), st = u < 1 ? now * 3.2 : null; widow(lerp(140, 248, u), 254, now, { step: st }); P('rich', 372, 254, { breath: br(now) }); P('sadd2', 420, 250, { face: -1, h1: [16, -58], breath: br(now, 1) }); }
        else { const u = cl(s / B.dur), st = s < B.dur - 0.05 ? now * 3.2 : null; P('rich', 214, 252, { face: -1, breath: br(now) }); P('sadd2', 172, 250, { h1: [18, -60], breath: br(now, 1) }); widow(lerp(276, 372, u), 258, now, { step: st, nod: 0.08, h1: [10, -46], h2: [6, -44] }); } });
    },
    /** 她的手，慢慢张开：两个小钱 */
    hand({ now, p }) { const v = cam(p, now); wash(['#6f5a58', '#8a6f5e', '#a5876a']); lens(v, 0.5, () => { glow(300, 60, 260, 0.35, '255,220,160'); for (let n = 0; n < 6; n++) box(-260 + n * 170, -100, 40, 460, 'rgba(255,236,200,.06)'); }); lens(v, 1, () => { glow(210, 150, 130, 0.34 * p.o, '255,214,140'); bigHand(196, 150 + Math.sin(now * 1.3) * 1.2, p.o, 2, 1.12, -0.04); }); },
    /** 空了的手，光照在手心上 */
    palm({ now, p }) { const v = cam(p, now); wash(['#6f5a58', '#8a6f5e', '#a5876a']); lens(v, 1, () => { glow(210, 120, 210, 0.7, '255,226,152'); poly([[150, -160], [260, -160], [330, 190], [110, 190]], 'rgba(255,240,196,.2)'); bigHand(196, 156 + Math.sin(now * 1.3) * 1.2, 1, 0, 1.12, -0.04); glow(206, 160, 74, 0.6, '255,244,206'); }); },
    /** 喇叭口的箱子，两个小钱先后落进去 */
    mouth({ s, now, p }) {
      const v = cam(p, now); wash(['#8a6f5e', '#a5876a', '#b99a78']); lens(v, 0.5, () => { for (let n = 0; n < 6; n++) box(-260 + n * 170, -100, 40, 460, 'rgba(255,236,200,.07)'); });
      lens(v, 1, () => { poly([[60, 200], [340, 200], [250, 420], [150, 420]], '#c98f3f'); poly([[230, 200], [340, 200], [250, 420], [214, 420]], '#a5702c'); oval(200, 200, 142, 36, '#efc878'); oval(200, 201, 126, 29, '#4a2e22'); g.save(); g.beginPath(); g.ellipse(200, 201, 126, 29, 0, 0, 6.283); g.clip(); for (let n = 0; n < 46; n++) { const x = 90 + RN[n] * 220, y = 206 + RN[n + 50] * 24 - (1 - Math.abs(x - 200) / 120) * 8; oval(x, y + 1.6, 15, 8, '#8a6630'); oval(x, y, 15, 7.6, n % 3 ? '#e3c069' : '#d5dade'); oval(x, y, 10, 4.6, n % 3 ? '#cfa94e' : '#bcc4ca'); }
        for (const t0 of [0.9, 3.4]) { const u = (s - t0) / 0.8; if (u >= 1) { const x = t0 < 2 ? 188 : 220; oval(x, 207, 9, 5, '#8a4a22'); oval(x, 205.6, 9, 5, '#d08a4c'); if (u < 2.2) for (let q = 0; q < 5; q++) { const a = -2.6 + q * 0.52, r = 14 + (u - 1) * 12; limb([[x + Math.cos(a) * r, 202 + Math.sin(a) * r], [x + Math.cos(a) * (r + 7), 202 + Math.sin(a) * (r + 7)]], `rgba(255,244,206,${1 - (u - 1) / 1.2})`, 1.8); } } } g.restore();
        bigHand(108, 84 + Math.sin(now * 1.3), 1, s < 0.9 ? 2 : s < 3.4 ? 1 : 0, 0.72, lerp(0.1, 0.42, cl(s / 0.8))); for (const t0 of [0.9, 3.4]) { const u = (s - t0) / 0.8; if (u >= 0 && u < 1) { const x = t0 < 2 ? 188 : 220; put(lerp(172, x, u), lerp(116, 206, u * u), 1, () => { oval(0, 0, 9, Math.max(1.6, Math.abs(Math.cos(u * 9)) * 6), '#d08a4c'); }); } } });
    },
    /** 殿门口：她的背影混进来往的人里 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / 7), st = u < 1 ? now * 3 : null; A.gate(v, now, { time: 'day' }); lens(v, 1, () => { P('widowp', 214 + u * 8, lerp(246, 218, u), { k: lerp(0.98, 0.74, u), step: st, a: 1 }); const go = s < B.dur - 0.05, w = cl(s / B.dur); P('b3', lerp(20, 176, w), 252, { step: go ? now * 4 : null }); P('woman', lerp(410, 262, w), 256, { face: -1, step: go ? now * 4 + 1 : null }); P('hired2', lerp(-60, 96, w), 250, { step: go ? now * 4 + 2 : null }); P('bearer3', lerp(460, 322, w), 250, { face: -1, step: go ? now * 4 + 3 : null }); });
    },
    /** 街上，她一个人走远。远远的廊子口还有一点光 */
    away({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur), st = s < B.dur - 0.05 ? now * 3.2 : null; A.street(v, now, { time: 'dusk', lit: 0.5 }); lens(v, 0.34, () => { glow(20, 150, 70, 0.8, LIGHT.rim); glow(20, 160, 18, 1, '255,244,206'); }); lens(v, 1, () => { widow(lerp(130, 214, u), 252, now, { step: st, nod: 0.04, h1: [8, -44], h2: [-6, -42] }); poly([[lerp(130, 214, u) - 6, 256], [lerp(130, 214, u) + 8, 256], [lerp(130, 214, u) + 92, 280], [lerp(130, 214, u) + 58, 282]], 'rgba(50,24,50,.2)'); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
