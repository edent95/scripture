// 《马可福音》第 11 章，「讲成故事」的写法：驴驹和铺了一路的枝子；只有叶子的树；翻倒的桌子；一句谁也不敢回答的反问。
// 耶稣只画成一团光（X.jesus）。布景与人物在 gospel-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { COURT, GOSPEL_FOLK, JORDAN, LIGHT, gospelStage } from './gospel-stage.js';

const START = {
  hill: { cx: 200, cy: 140, z: 0.85, m: 0 },
  village: { cx: 200, cy: 146, z: 1, m: 0 },
  saddle: { cx: 200, cy: 146, z: 1, m: 0 },
  ride: { cx: 200, cy: 146, z: 1, m: 0 },
  look: { cx: 200, cy: 140, z: 0.9, m: 0 },
  back: { cx: 200, cy: 150, z: 1, m: 0 },
  fig: { cx: 200, cy: 140, z: 0.9, m: 0 },
  leaves: { cx: 200, cy: 140, z: 1, part: 0 },
  temple: { cx: 200, cy: 146, z: 1, m: 0, tip: 0 },
  coin: { cx: 200, cy: 140, z: 1 },
  pillars: { cx: 200, cy: 146, z: 1, m: 0 },
  dry: { cx: 200, cy: 140, z: 0.9, m: 0 },
  view: { cx: 200, cy: 146, z: 1.2, m: 0 },
  peak: { cx: 200, cy: 70, z: 2.6 },
  walk: { cx: 200, cy: 146, z: 1.1, m: 0, g: 0 },
  ask: { cx: 200, cy: 146, z: 1, m: 0 },
  john: { cx: 200, cy: 146, z: 1 },
};
export const BEATS = chain(START, [
  ['走了好些天', 'hill', 8, { cx: 200, cy: 136, z: 0.95 }],
  ['他叫过来两个门徒', 'hill', 8, { m: 1, cx: 186, cy: 160, z: 1.6 }],
  ['两个人对看了一眼', 'hill', 5, { m: 2, cx: 118, cy: 164, z: 2.1 }],
  ['真的拴着一匹驴驹', 'village', 8, { cx: 206, cy: 156, z: 1.2 }],
  ['一个人弯下腰去解绳子', 'village', 7, { m: 1, cx: 292, cy: 170, z: 1.55 }],
  ['那几个人听完', 'village', 7, { m: 2, cx: 170, cy: 156, z: 1.15 }],
  ['没有鞍子', 'saddle', 8, { cx: 206, cy: 168, z: 1.6 }],
  ['路边也有人脱下外衣', 'ride', 8, { cx: 236, cy: 170, z: 1.35 }],
  ['走在前面的人喊', 'ride', 8, { m: 1, cx: 200, cy: 146, z: 1 }],
  ['我们祖先大卫', 'ride', 7, { m: 2, cx: 226, cy: 132, z: 0.8 }],
  ['嗓子都喊哑了', 'ride', 7, { m: 3, cx: 156, cy: 164, z: 2 }],
  ['耶稣一直走到圣殿里', 'look', 7, { cx: 200, cy: 132, z: 0.8 }],
  ['他站在院子里', 'look', 9, { m: 1, cx: 224, cy: 176, z: 1.5 }],
  ['耶稣没有说话', 'back', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['都踩烂了', 'back', 8, { m: 1, cx: 214, cy: 214, z: 2.1 }],
  ['老远就看见一棵无花果树', 'fig', 7, { cx: 214, cy: 142, z: 1 }],
  ['他在枝子中间找', 'leaves', 8, { part: 1, cx: 214, cy: 140, z: 1.2 }],
  ['耶稣对那棵树说', 'fig', 7, { m: 1, cx: 244, cy: 158, z: 1.5 }],
  ['彼得回头看了好几次', 'fig', 8, { m: 2, cx: 128, cy: 160, z: 1.6 }],
  ['吵得像集市', 'temple', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['一张桌子掀翻了', 'temple', 6, { m: 1, tip: 1, cx: 272, cy: 172, z: 1.35 }],
  ['一个笼子摔开', 'temple', 7, { m: 5, tip: 1, cx: 214, cy: 128, z: 1.15 }],
  ['有人扛着东西', 'temple', 7, { m: 2, tip: 1, cx: 156, cy: 160, z: 1.6 }],
  ['我的殿要称为', 'temple', 9, { m: 3, tip: 1, cx: 200, cy: 146, z: 0.95 }],
  ['一个钱还在石板上转', 'coin', 6, { cx: 200, cy: 150, z: 1.3 }],
  ['彼得忽然明白了一点', 'temple', 7, { m: 4, tip: 1, cx: 116, cy: 160, z: 2 }],
  ['众人围上来听耶稣讲', 'pillars', 8, { cx: 196, cy: 146, z: 1 }],
  ['他们想办法要除掉他', 'pillars', 7, { m: 1, cx: 316, cy: 162, z: 1.8 }],
  ['清早，还是那条路', 'dry', 7, { cx: 206, cy: 144, z: 1 }],
  ['昨天满树的绿叶子', 'dry', 8, { m: 1, cx: 288, cy: 200, z: 1.9 }],
  ['拉比，你看', 'dry', 7, { m: 2, cx: 180, cy: 160, z: 1.5 }],
  ['他等着听耶稣讲这棵树', 'view', 6, { cx: 214, cy: 160, z: 1.5 }],
  ['谁对这座山说', 'view', 8, { m: 1, cx: 200, cy: 150, z: 1.1 }],
  ['彼得低头看看脚底下', 'peak', 8, { cx: 200, cy: 150, z: 0.82 }],
  ['如果跟谁有什么过不去的', 'view', 8, { m: 3, cx: 230, cy: 156, z: 1.7 }],
  ['挪山的事', 'walk', 9, { cx: 200, cy: 150, z: 1.2 }],
  ['他解下自己的水袋', 'walk', 7, { m: 1, g: 1, cx: 192, cy: 174, z: 2.5 }],
  ['这一回，有人等着他', 'ask', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['你凭什么权柄做这些事', 'ask', 7, { m: 1, cx: 268, cy: 160, z: 1.6 }],
  ['彼得站得直直的', 'ask', 5, { m: 1, cx: 72, cy: 170, z: 2.3 }],
  ['约翰的洗礼', 'john', 8, { cx: 200, cy: 158, z: 1.3 }],
  ['几个人退开几步', 'ask', 7, { m: 2, cx: 306, cy: 158, z: 2 }],
  ['他们回头看了一眼', 'ask', 7, { m: 3, cx: 250, cy: 156, z: 0.85 }],
  ['商量了半天', 'ask', 6, { m: 4, cx: 290, cy: 158, z: 1.7 }],
  ['那我也不告诉你们', 'ask', 7, { m: 4, cx: 190, cy: 158, z: 1.6 }],
  ['没有人走开', 'ask', 8, { m: 5, cx: 200, cy: 138, z: 0.8 }],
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
  const S = bibleStage(K, { ...GOSPEL_FOLK, porter: { ...GOSPEL_FOLK.hired2, turban: '#d9cba6' }, trader: { ...FOLK.man, top: '#a5503f', cloth: '#a5503f', shade: '#803b2e', sash: '#f0c46a', turban: '#e6c77a' }, trader2: { ...FOLK.man2, top: '#4f7f86', cloth: '#4f7f86', shade: '#3a6167', wrap: undefined, turban: '#c98a4a' } });
  const X = gospelStage(S, K), { A, tone } = X, { person, poly, limb, box, oval, glow, put, lens, cam, donkey, palm, wash, sky, flat } = S;
  const { bird, br, P, row, fig, leaf, mount, twig } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim };
  const colt = (x, y, now, o = {}) => donkey(x, y, 0.98, now, { c: '#a89a92', ...o });
  /** 搭在驴背上的外衣 */
  const cloths = (x, y) => { poly([[x - 17, y - 43], [x + 12, y - 43], [x + 17, y - 22], [x - 21, y - 24]], '#a8683f'); poly([[x - 9, y - 44], [x + 14, y - 44], [x + 10, y - 28], [x - 8, y - 26]], '#c98f6a'); limb([[x - 21, y - 24], [x + 17, y - 22]], '#e8cf9a', 1.8); };
  /** 路上铺的外衣和枝子；crushed 踩烂了 */
  const carpet = (x0, x1, crushed = 0, time = 'day') => { for (let n = 0; n < 26; n++) { const x = lerp(x0, x1, (n + RN[n]) / 26), y = 243 + RN[n + 40] * 20; if (n % 4 === 1 && !crushed) X.cloak(x, y + 4, 0.8, ['#a86a4a', '#5f8f86', '#a86a7a', '#c9a04a'][n % 3], ['#834e34', '#477068', '#86505f', '#9f7c34'][n % 3]); else twig(x, y, crushed ? 0.62 : 0.8, 1.3 + RN[n + 80] * 0.7, tone(crushed ? '#8a7f4e' : '#5f8f4a', time), crushed ? '#6b5f42' : undefined); } };
  const wave = (now, n) => Math.sin(now * 4 + n * 1.9);
  /** 挥着枝子欢呼的人 */
  const cheer = (who, x, y, f, now, n, o = {}) => { const w = wave(now, n), k = o.k ?? 1; twig(x + f * 19 * k, y + (-95 + w * 3) * k, 0.95 * k, f * (0.25 + w * 0.22)); P(who, x, y, { face: f, h1: [18, -92 + w * 3], h2: n % 2 ? [10, -88 - w * 3] : null, nod: -0.12, breath: br(now, n), ...o }); };

  const priests = (now, m) => {
    if (m === 2 || m === 3) { const b = m === 3; P('highpriest', 290, 243, { face: 1, nod: 0.18, lean: 0.12, breath: br(now) }); P('elder', 344, 245, { face: -1, nod: 0.2, lean: 0.14, h1: [18, -62], breath: br(now, 1) }); P('scribe', 316, 250, { face: b ? -1 : 1, nod: 0.12, lean: 0.08, h1: b ? null : [12, -66], breath: br(now, 2) }); return; }
    const a = m === 1; P('scribe', 352, 242, { face: -1, breath: br(now, 2) }); P('elder', 318, 246, { face: -1, breath: br(now, 1), h1: m >= 4 ? null : [17, -54] }); P('highpriest', 278, 244, { face: -1, h1: a ? [36, -72] : m === 4 ? [14, -48] : null, nod: m === 4 ? 0.2 : 0, breath: br(now), ...RIM });
  };

  return {
    /** 橄榄山上。m 0 一行人走来、1 吩咐两个人、2 两个人对看 */
    hill({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; mount(v, now, {});
      lens(v, 1, () => {
        if (m === 0) { const u = (1 - cl(s / 6)) * 80, st = s < 5.95 ? now * 4.6 : null; X.jesus(236 - u, 246, now, { lean: st ? 0.14 : 0 }); [['peter', 184], ['john', 148], ['thaddaeus', 112], ['philipg', 78], ['james', 42]].forEach(([w, x], n) => P(w, x - u, 246 + (n % 2) * 4, { step: st && st + n, breath: br(now, n) })); return; }
        X.jesus(236, 246, now, { bright: 1.1 }); P('peter', 296, 248, { face: -1, breath: br(now), ...RIM }); P('john', 332, 246, { face: -1, breath: br(now, 3) });
        P('thaddaeus', 142, 247, { breath: br(now, 1), nod: m === 2 ? -0.04 : 0, face: m === 2 ? -1 : 1, h1: m === 2 ? [15, -50] : null, ...RIM }); P('philipg', 100, 246, { breath: br(now, 2), h1: m === 2 ? [16, -58] : null, ...RIM });
      });
    },
    /** 村里的街，门外拴着驴驹。m 0 两个人走来、1 解绳子、2 牵走 */
    village({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('day', v, now, { sun: [70, 14, 15], hills: ['#a89a8c', '#96826e'], y: 184 });
      lens(v, 0.6, () => { flat(200, '#b3a870'); for (const [x, k] of [[-120, 0.8], [30, 0.7], [130, 0.6], [560, 0.8]]) X.olive(x, 210, k, now); });
      lens(v, 1, () => {
        A.block(-190, 236, 150, 96, { seed: 3, dome: 1 }); box(214, 62, 210, 174, '#dcc59c'); box(372, 62, 52, 174, '#bfa57c'); box(206, 54, 226, 12, '#bfa57c', 2); for (let n = 0; n < 16; n++) box(224 + RN[n] * 180, 76 + RN[n + 30] * 140, 14, 2.6, 'rgba(110,76,50,.22)'); box(292, 128, 52, 108, '#8a5d3f', 2); box(298, 134, 40, 102, '#6b452f'); for (const u of [310, 324]) limb([[u, 136], [u, 234]], '#54362a', 1.4); box(244, 92, 20, 26, '#4a352e', 3); box(438, 96, 190, 140, '#d1b98e'); box(432, 88, 202, 11, '#b39c74', 2);
        flat(234, '#cfb384'); limb([[-1600, 235], [1900, 235]], '#b1935f', 2.4); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1600, 242 + RN[n + 60] * 50, 5 + RN[n + 90] * 8, 2, n % 2 ? '#b99b6a' : '#e0c898');
        box(276, 188, 6, 52, '#6b4a32', 2); palm(-20, 236, 1.1, now);
        const u = m === 2 ? cl(s / B.dur) * 96 : 0, go = m === 2 && s < B.dur - 0.05, bx = 232 - u, st = go ? now * 4.4 : null;
        P('woman2', m === 1 ? 418 : 384, 244, { face: -1, breath: br(now, 5) }); P('zebedee', m === 1 ? 378 : 348, 246, { face: -1, h1: m === 1 ? [26, -72] : m === 2 ? [15, -46] : null, breath: br(now, 4) });
        colt(bx, 248, now, { face: m === 2 ? -1 : 1, go: go ? 1 : 0 });
        if (m < 2) { const w = m === 1 ? Math.sin(now * 5) * 1.6 : 0; limb([[bx + 38, 206], [bx + 42, 214 + w], [279, 204]], '#b08a5a', 2.6); limb([[276, 200], [283, 206]], '#8a6438', 4); }
        else limb([[bx - 38, 205], [bx - 50, 214], [bx - 62, 202]], '#b08a5a', 2.6);
        if (m === 0) { const x = cl(s / 5) * 66, w = s < 4.95 ? now * 5 : null; P('thaddaeus', 96 + x, 252, { step: w }); P('philipg', 54 + x, 247, { step: w && w + 1 }); }
        else if (m === 1) { P('thaddaeus', 318, 254, { face: -1, lean: 0.55, nod: 0.12, h1: [36 + Math.sin(now * 5) * 1.6, -50], h2: [33, -44], breath: br(now) }); P('philipg', 168, 250, { h1: [16, -56], breath: br(now, 1) }); }
        else { P('thaddaeus', bx - 78, 251, { face: -1, step: st, h2: [-14, -48] }); P('philipg', bx + 44, 249, { face: -1, step: st && st + 1 }); }
      });
    },
    /** 外衣搭上驴背，光坐上去 */
    saddle({ s, now, p }) {
      const v = cam(p, now), u = cl((s - 3) / 2), q = u * u * (3 - 2 * u); mount(v, now, {});
      lens(v, 1, () => { colt(206, 250, now); cloths(206, 250); X.jesus(lerp(150, 203, q), lerp(248, 211, q), now, { h: lerp(LIGHT.stand, LIGHT.sit, q) }); P('peter', 288, 250, { face: -1, h1: [30, -48], breath: br(now), ...RIM }); P('james', 326, 247, { face: -1, breath: br(now, 1) }); P('philipg', 96, 248, { h1: [17, -58], breath: br(now, 2) }); });
    },
    /** 铺满枝子的路。m 0 铺、1 欢呼、2 远景、3 彼得 */
    ride({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.road(v, now, { city: 1 });
      lens(v, 0.8, () => A.crowd(-420, 760, 230, m ? 34 : 18, now, { k: 1.15, seed: 12, arms: m ? 0.7 : 0.2, spread: 6 }));
      lens(v, 1, () => {
        if (m === 0) { const e = (Math.sin(now * 1.5) + 1) / 2; carpet(-60, 210); X.cloak(262, 252, 1, '#5f8f86', '#477068'); P('taxman2', 208, 250, { lean: lerp(0.7, 0.95, e), nod: 0.1, h1: [46, lerp(-22, -12, e)], h2: [38, lerp(-20, -10, e)] }); P('woman', 330, 248, { face: -1, lean: 0.5, h1: [34, -40], h2: [26, -38] }); twig(302, 218, 1, -0.9); twig(300, 224, 1, -1.4); P('shepherd', 150, 246, { h1: [17, -66], h2: [22, -62] }); twig(164, 186, 1, 0.5); twig(170, 190, 1, 0.9); P('child', 372, 252, { k: 0.62, face: -1, h1: [18, -88] }); twig(361, 196, 0.6, -0.3); return; }
        carpet(-420, 620); const go = s < B.dur - 0.05, off = m === 2 ? 44 : 0, x = 196 + off + (cl(s / B.dur) - 0.5) * (m === 3 ? 20 : 60), st = go ? now * 4.6 : null;
        cheer('woman2', x + 150, 238, -1, now, 0); cheer('man2', x - 150, 238, 1, now, 1); cheer('bearer2', x + 92, 238, 1, now, 2, { step: st }); 
        colt(x, 252, now, { go: go ? 1 : 0 }); cloths(x, 252); X.jesus(x - 3, 213, now, { h: LIGHT.sit, bright: 1.15 });
        P('peter', x - 52, 256, { step: st, h1: [18 , -92 + wave(now, 3) * 3], h2: [12, -86], nod: -0.14, ...RIM }); P('john', x - 92, 253, { step: st && st + 1, h1: [22, -76 + wave(now, 5) * 3] });
        cheer('farmer', x + 194, 254, -1, now, 4); cheer('child', x + 118, 260, -1, now, 5, { k: 0.62 }); cheer('jairuswife', x - 196, 254, 1, now, 6);
      });
    },
    /** 天快黑了的圣殿院子。m 0 走进来、1 看一圈（镜头扫过） */
    look({ s, now, p, B }) {
      const v0 = cam(p, now), m = B.p.m, v = m ? { ...v0, cx: v0.cx + Math.sin((cl(s / 9) - 0.5) * 3.1) * 70 } : v0; X.court(v, now, { time: 'dusk', stalls: 1, crowd: 20 });
      lens(v, 1, () => { P('trader', 26, 244, { h1: [30, -44], breath: br(now, 4) }); P('trader2', 372, 244, { face: -1, h1: [30, -44], breath: br(now, 5) }); X.jesus(226, COURT.floor + 2, now, { bright: 1.05 }); P('peter', 176, 250, { breath: br(now), nod: -0.05, ...RIM }); P('john', 282, 250, { face: -1, breath: br(now, 1) }); if (!m) P('levi', 132, 247, { breath: br(now, 2) }); });
    },
    /** 出城的路，天黑下来。m 1 脚底下踩烂的枝子 */
    back({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = cl(s / B.dur) * 80, st = s < B.dur - 0.05 ? now * 4 : null; X.road(v, now, { time: 'dusk', city: 1 });
      lens(v, 1, () => { carpet(-420, 620, 1, 'dusk'); if (!m) { X.jesus(120 + u, 246, now, { lean: 0.12 }); [['john', 70], ['levi', 34], ['james', -2], ['peter', -46], ['andrew', 340 - 300 - 120]].forEach(([w, x], n) => P(w, x + u, 248 + (n % 2) * 5, { step: st && st + n })); } else { const x = 180 + u * 0.7; P('peter', x, 254, { step: st && now * 3, nod: 0.34, breath: br(now) }); } });
    },
    /** 路边那棵树。m 0 走过去、1 对它说话、2 彼得回头 */
    fig({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; mount(v, now, { sun: [150, 16, 15], rocks: 0, tx: 20 });
      lens(v, 1, () => { fig(300, 244, 1.12, now); if (m < 2) { const u = m ? 1 : cl(s / 5.5), st = m || u >= 1 ? null : now * 4.4; X.jesus(lerp(60, 216, u), 248, now, { lean: st ? 0.14 : 0, bright: m ? 1.25 : 1 }); [['peter', 142], ['andrew', 104], ['john', 66]].forEach(([w, x], n) => P(w, x - (1 - u) * 60, 250 + (n % 2) * 4, { step: st && st + n, breath: br(now, n), ...(m ? RIM : {}) })); }
        else { const u = cl(s / B.dur) * 46, st = s < B.dur - 0.05 ? now * 4 : null, tb = Math.sin(s * 1.5) > -0.2; X.jesus(66 - u, 248, now, { lean: st ? -0.14 : 0 }); P('andrew', 112 - u, 250, { face: -1, step: st }); P('peter', 172 - u * 0.7, 253, { face: tb ? 1 : -1, step: tb ? null : st, nod: 0.02, breath: br(now) }); } });
    },
    /** 近看枝叶：光伸进来，拨开叶子，后面还是叶子 */
    leaves({ now, p }) {
      const v = cam(p, now); wash(['#8fc0d4', '#cfe0d0', '#e6e6c8']); lens(v, 0.7, () => { for (let n = 0; n < 90; n++) leaf(-420 + RN[n] * 1240, -40 + RN[n + 100] * 380, 2.1, (RN[n + 200] - 0.5) * 3, n % 2 ? '#3f6b38' : '#4a7a40', '#2f5530'); });
      lens(v, 1, () => { limb([[-600, 236], [-60, 214], [130, 176], [300, 116], [520, 60], [900, 30]], '#8a7a66', 15); limb([[130, 176], [190, 96], [214, 30]], '#8a7a66', 9); limb([[240, 138], [300, 176], [356, 206]], '#8a7a66', 7);
        glow(216, 140, 150, 0.6 * p.part, '255,226,152');
        for (let n = 0; n < 60; n++) { const a = RN[n + 300], x = -240 + (n / 60) * 900 + RN[n + 20] * 30, y = 20 + a * 240, d = Math.hypot(x - 214, y - 140) || 1, push = Math.max(0, 74 - d) * p.part, u = x + ((x - 214) / d) * push, w = y + ((y - 140) / d) * push; leaf(u, w, 2.2 + RN[n + 60] * 0.7, (RN[n + 120] - 0.5) * 2.2 + (push / 74) * Math.sign(x - 214) + Math.sin(now + n) * 0.05, ['#5f8f4a', '#74a457', '#568648'][n % 3], '#3a6233'); }
        X.jesus(-60, 330, now, { h: 210, to: [208, 146], grip: p.part }); });
    },
    /** 圣殿院子。m 0 买卖、1 掀翻、2 拦住扛东西的、3 说话、4 彼得 */
    temple({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, t = p.tip; X.court(v, now, { stalls: 1, tipped: t, crowd: 26 });
      lens(v, 1, () => {
        if (m === 0) { const u = cl(s / 5), st = u < 1 ? now * 4.4 : null; P('trader', 22, 243, { h1: [32, -46 + wave(now, 0) * 4] }); P('trader2', 374, 243, { face: -1, h1: [32, -46 + wave(now, 1) * 4] }); P('woman', 282, 248, { h1: [24, -46] }); P('shepherd', 102, 249, { face: -1, h1: [24, -48] }); P('rich', 168, 246, { face: -1, h1: [22, -62 + wave(now, 2) * 5] }); X.jesus(lerp(330, 236, 0) - 20 * u, 251, now, { bright: 1 }); }
        else if (m === 5) { X.jesus(230, 250, now, { bright: 1.2 }); P('andrew', 296, 252, { face: 1, nod: -0.24, h1: [22, -84], breath: br(now), ...RIM }); P('peter', 176, 250, { face: -1, nod: -0.24, breath: br(now, 1), ...RIM }); for (let n = 0; n < 7; n++) { const u = ((s * 0.26 + n / 7) % 1 + 1) % 1, f = n % 2 ? 1 : -1; bird((n % 2 ? 350 : 128) + f * (u * 120 - 40), 208 - u * 200 + Math.sin(u * 7 + n) * 8, 0.62 + 0.3 * Math.sin(Math.PI * u), now, n, f); } }
        else if (m === 1) { const u = cl(s / 3), st = u < 1 ? now * 8 : null; X.jesus(230, 250, now, { lean: 0.22, bright: 1.3, to: [292, 200], grip: 1 - 0.6 * cl(s / 4) }); P('trader2', lerp(384, 452, u), 246, { step: st, lean: 0.24, h1: [26, -68] }); P('trader', lerp(20, -80, u), 246, { face: -1, step: st, lean: 0.24, h1: [24, -66] }); P('woman', lerp(180, 90, u), 250, { face: -1, step: st, lean: 0.16 }); }
        else { X.jesus(212, 248, now, { bright: m === 3 ? 1.35 : 1.15, to: m === 2 ? [166, 186] : null, grip: 0.8 });
          if (m === 2) { const x = lerp(60, 132, cl(s / 2.5)), st = s < 2.45 ? now * 5 : null; box(x - 20, 124, 34, 26, '#8a6a40', 3); limb([[x - 20, 132], [x + 14, 132]], '#c49a5c', 2); limb([[x - 3, 124], [x - 3, 150]], '#c49a5c', 2); P('porter', x, 250, { step: st, h1: [12, -98], h2: [2, -98], lean: st ? 0.1 : -0.08 }); P('andrew', 284, 250, { face: -1, breath: br(now), ...RIM }); }
          else { P('peter', 116, 252, { breath: br(now), nod: m === 4 ? 0.08 : 0, ...RIM }); P('john', 78, 248, { breath: br(now, 1) }); if (m === 3) { row([['woman', 282, -1], ['man', 318, -1], ['taxman2', 356, -1], ['zebedee', 36, 1]], 249, now); } } }
      });
    },
    /** 石板上打转的一个钱 */
    coin({ s, now, p }) {
      const v = cam(p, now); lens(v, 1, () => { flat(-900, '#d6c096'); for (let n = -9; n < 14; n++) { limb([[n * 120, -300], [n * 120 - 90, 600]], '#b9a077', 3); limb([[-1500, n * 74 + 20], [1900, n * 74 + 20]], '#b9a077', 3); } poly([[-1500, -300], [1900, -300], [1900, 60], [-1500, 40]], 'rgba(120,90,60,.12)');
        for (const [x, y, c] of [[70, 92, 0], [116, 208, 1], [318, 84, 1], [336, 196, 0], [290, 226, 0], [40, 170, 1], [-60, 120, 0], [480, 150, 1], [560, 90, 0], [-170, 210, 0]]) { oval(x + 2, y + 3, 17, 10, 'rgba(70,44,34,.3)'); oval(x, y, 17, 10, c ? '#d5d9dc' : '#e3c069'); oval(x, y, 12, 6.6, c ? '#bcc2c8' : '#cda64e'); }
        const q = cl((s - 3.2) / 1.6), w = Math.abs(Math.cos(now * lerp(9, 4, q))), h = lerp(30, 15, q * q); oval(204, 172, 34, 9, 'rgba(70,44,34,.32)'); if (q < 1) { put(200, 170 - h, 1, () => { oval(0, 0, Math.max(3.4, 29 * w), h, '#b98c3a'); oval(1.5, -1, Math.max(2, 26 * w), h * 0.9, '#efce78'); if (w > 0.4) oval(1.5, -1, 19 * w, h * 0.64, '#d9b254'); }, Math.sin(now * 5) * 0.14 * q); } else { oval(200, 170, 29, 16, '#b98c3a'); oval(200, 167, 29, 16, '#efce78'); oval(200, 167, 20, 10.6, '#d9b254'); } });
    },
    /** 柱子后面的人。m 1 近看 */
    pillars({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.court(v, now, { crowd: 20, stalls: 0 });
      lens(v, 1, () => { X.jesus(110, 244, now, { bright: 1.2 }); row([['woman', 38, 1], ['bearer2', 4, 1], ['zebedee', 166, -1], ['shepherd', 200, -1], ['taxman2', 234, -1]], 247, now, RIM); P('child', 72, 252, { k: 0.62, ...RIM });
        A.pillar(272, 262, 330, 30, '#f1e6cc'); A.pillar(392, 262, 330, 30, '#f1e6cc'); A.pillar(512, 262, 330, 30, '#f1e6cc'); A.pillar(-60, 262, 330, 30, '#f1e6cc'); poly([[288, -100], [376, -100], [376, 262], [288, 262]], 'rgba(60,36,54,.2)');
        P('highpriest', 312, 258, { face: m ? 1 : -1, nod: m ? 0.12 : 0, h1: m ? [16, -62] : null, breath: br(now) }); P('scribe', 350, 260, { face: -1, nod: m ? 0.12 : 0, h1: m ? [14, -60] : [15, -50], breath: br(now, 1) }); });
    },
    /** 清早，树枯了。m 1 近看根和掉下来的叶子、2 彼得指给他看 */
    dry({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; mount(v, now, { time: 'dawn', sun: [180, 140, 20], rocks: 0, tx: 20 });
      lens(v, 1, () => { fig(300, 244, 1.12, now, { dry: 1, time: 'dawn' }); if (m === 1) for (let n = 0; n < 5; n++) { const u = ((now * 0.24 + n / 5) % 1 + 1) % 1; leaf(262 + n * 18 + Math.sin(now * 2 + n) * 9, 150 + u * 96, 0.42, now + n, '#a3815a', '#6d5138'); }
        const u = m ? 1 : cl(s / 4), st = u < 1 ? now * 4.2 : null; X.jesus(108 - (1 - u) * 60, 248, now, { lean: st ? 0.12 : 0 }); P('andrew', 58 - (1 - u) * 60, 249, { step: st, breath: br(now, 1) }); P('peter', 206 - (1 - u) * 90, 253, m === 2 ? { face: -1, h1: [20, -62], h2: [-32, -74], breath: br(now) } : { step: st, nod: m ? 0.1 : -0.05, h1: m ? [24, -52] : null, breath: br(now) }); });
    },
    /** 山上说话。m 0 等他讲、1 这座山、2 低头看脚下（拉远）、3 饶恕 */
    view({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; mount(v, now, { time: 'dawn', sun: [60, 140, 20] });
      lens(v, 1, () => { X.jesus(250, 248, now, { bright: m === 1 ? 1.3 : 1.1 }); P('peter', 180, 252, { nod: m === 2 ? 0.4 : -0.04, breath: br(now), ...RIM }); P('andrew', 142, 248, { breath: br(now, 1), ...RIM }); P('james', 306, 251, { face: -1, breath: br(now, 2), ...RIM }); P('john', 342, 247, { face: -1, breath: br(now, 3), ...RIM }); });
    },
    /** 从远处看这座山：山顶上一点光，几个小小的人 */
    peak({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 140, 20], hills: ['#a08a94', '#8f7a80'], y: 196 }); lens(v, 0.6, () => { flat(214, tone('#9a9a62', 'dawn')); for (const [x, k] of [[-260, 0.5], [-120, 0.45], [560, 0.5], [700, 0.45]]) X.olive(x, 224, k, now, 'dawn'); });
      lens(v, 1, () => { const top = (x) => 78 + Math.pow(Math.abs(x - 200) / 330, 1.35) * 190 + Math.sin(x * 0.05) * 3, q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Math.min(286, top(x))]); q.push([1900, 1300]); poly(q, tone('#a39a62', 'dawn')); const r = [[216, 78]]; for (let x = 220; x <= 540; x += 20) r.push([x, Math.min(286, top(x))]); r.push([540, 700], [280, 700], [250, 220], [262, 150]); poly(r, tone('#847c52', 'dawn'));
        for (let n = 0; n < 34; n++) { const x = -60 + RN[n] * 520, y = top(x) + 24 + RN[n + 40] * 150; if (n % 3) S.bush(x, y, 0.3 + RN[n + 80] * 0.3, tone(n % 2 ? '#6f7d4c' : '#7f8a55', 'dawn')); else X.olive(x, y, 0.2 + (y - 60) * 0.0012, now, 'dawn'); }
        limb([[214, 82], [190, 112], [226, 146], [176, 188], [214, 236], [150, 300]], tone('#d6c094', 'dawn'), 4); glow(212, 68, 44, 0.8, LIGHT.rim); X.jesus(212, 80, now, { h: 25 }); [['#4f7fa0', 197, '#8a8078'], ['#6f8f5a', 187, null], ['#a8683f', 226, null], ['#7fa06a', 235, null]].forEach(([c, x, w], n) => A.little(x, 81 + (n % 2), 0.7, c, { face: x < 212 ? 1 : -1, wrap: w })); });
    },
    /** 下山的路上。m 1 递水袋 */
    walk({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = !m && s < B.dur - 0.05 ? now * 4.2 : null; X.road(v, now, { city: 1 });
      lens(v, 1, () => { X.jesus(m ? 330 : 318, 248, now, { lean: st ? 0.12 : 0 }); P('james', 214, 251, { face: m ? -1 : 1, step: st, h1: m ? [lerp(8, 23, p.g), lerp(-44, -56, p.g)] : null, breath: br(now, 1) }); P('john', 250, 248, { face: m ? -1 : 1, step: st && st + 1, breath: br(now, 2) }); P('peter', 160, 254, { step: st && st + 2, nod: m ? 0.06 : 0.02, h1: m ? [lerp(12, 27, p.g), lerp(-44, -56, p.g)] : null, breath: br(now) });
        const x = 160 + (m ? lerp(12, 29, p.g) : -11), y = 254 + (m ? lerp(-40, -50, p.g) : -44); if (m) limb([[x - 4, y - 5], [x + 2, y - 11], [x + 6, y - 4]], '#7a5636', 2); put(x, y, 1, () => { poly([[-7, -4], [4, -7], [10, 2], [8, 14], [-4, 16], [-11, 7]], '#a8743f'); poly([[2, -6], [4, -7], [10, 2], [8, 14], [2, 15]], '#855a2e'); limb([[3, -7], [7, -12]], '#5a3a24', 4); }); });
    },
    /** 院子里的质问。m 0 走来、1 问、2 凑到一起、3 回头看众人、4 不知道、5 讲故事 */
    ask({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.court(v, now, { crowd: m === 3 || m === 5 ? 44 : 22 });
      lens(v, 1, () => { X.jesus(178, 247, now, { bright: m >= 4 ? 1.25 : 1.05 }); P('john', 40, 246, { breath: br(now, 6), ...RIM }); P('peter', 82, 251, { breath: br(now), nod: m === 1 ? 0.12 : 0, h1: m === 1 ? [16, -46] : null, h2: m === 1 ? [13, -44] : null, ...RIM });
        if (m === 3) row([['woman', 408, -1], ['man', 446, -1], ['bearer2', 484, -1], ['farmer', 120, 1]], 246, now); if (m === 5) row([['woman', 398, -1], ['man', 434, -1], ['taxman2', -4, 1], ['jairuswife', -38, 1]], 247, now);
        if (m === 0) put((1 - cl(s / 3.5)) * 90, 0, 1, () => { const st = s < 3.45 ? now * 4 : null; P('scribe', 352, 242, { face: -1, step: st }); P('elder', 318, 246, { face: -1, step: st && st + 1 }); P('highpriest', 278, 244, { face: -1, step: st && st + 2 }); }); else priests(now, m); });
    },
    /** 约旦河里的约翰 */
    john({ now, p }) {
      const v = cam(p, now), e = (Math.sin(now * 1.1) + 1) / 2; X.jordan(v, now, { crowd: 16, wade: () => { person('baptist', 168, JORDAN.bed, { h1: [38, lerp(-78, -70, e)], h2: [30, -60], breath: br(now) }); person('taxman2', 222, JORDAN.bed + lerp(4, 10, e), { face: -1, nod: 0.3, breath: br(now, 1) }); } });
      lens(v, 1, () => { P('woman', 60, 232, { breath: br(now, 2) }); P('hired2', 22, 232, { breath: br(now, 3) }); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
