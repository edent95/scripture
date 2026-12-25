// 《申命记》第 10 章，「讲成故事」的写法：两块新石版放进木柜；亚伦死了，儿子接着做；摩西问上帝要的是什么；最后坐在人群边上的外族人得了一个看得见的位子。
// 讲话的摩西、听的人、河东的平地，和第 1–3、5、9 章同一套；外族人一直带着他的旧包袱。上帝只有上面来的光；约柜走在路上时盖着蓝布。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { FAMILY } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const MORE = {
  ...JOSHUA_FOLK, ...FAMILY,
  son: { ...FOLK.child, top: '#5f9f8f', cloth: '#5f9f8f', shade: '#47796d', sash: '#e9dcc0' },
  young: { ...FOLK.man, hair: '#2a1c1a', beard: undefined, top: '#b8673f', cloth: '#b8673f', shade: '#91502f', sash: '#f0d9a0', gown: 0 },
  alien: { ...FOLK.servant, skin: FOLK.man.skin, top: '#a8926a', cloth: '#b5a582', shade: '#948566', sash: '#7a5a3a', turban: '#8a5a48' },
};
const at = (cx, cy, z, o) => ({ cx, cy, z, ...o }), C0 = at(200, 150, 0.95);
const HEAR = { ...C0, say: 0, open: 0, look: 0, foot: 0, side: 0, nod: 0, kn: -0.1, back: 0, bow: 0, come: 0 }, EDGE = { ...HEAR, cx: 80, cy: 186, z: 1.4 };
/** 这一章用到的零件 */
const parts = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), Z = sinaiStage(S), last = {}, { poly, limb, box, oval, put, lens, person, sky, flat, cam } = S;
  const ov = (x) => ((x % 1) + 1) % 1;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const rod = (x, y, h = 98) => S.staff(x, y, h, 0);
  const moses = (x, y, now, { face = -1, say = 0, open = 0, ...o } = {}) => { const w = Math.sin(now * 2.2) * 3; rod(x + 17 * face, y + 2); man('mosesold', x, y, now, { face, h2: [17, -54], h1: open > 0.02 ? [lerp(8, 33, open), lerp(-42, -84 + w, open)] : say > 0.02 ? [lerp(8, 30, say), lerp(-42, -66 + w, say)] : [8, -42], ...o }); };
  const kid = (x, y, now, k = 0.56, f = 1, o = {}) => person(o.who ?? 'child', x, y, { k, face: f, sit: 1, seat: 11, legs: 'cross', breath: br(now, x), ...o });
  /** 往事：四周压暗一圈 */
  const past = (c = '84,40,26', a = 0.5) => { const q = g.createRadialGradient(200, 126, 130, 200, 126, 430); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${a})`); box(-1600, -900, 3800, 2400, `rgba(${c},.07)`); g.fillStyle = q; g.fillRect(-1600, -900, 3800, 2400); };
  /** 往西看：河在中间，对岸是山；和第 31 章同一个地方 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 118, 21] : [330, 30, 16], hills: d ? ['#7f6a80', '#6f7058'] : ['#8fa8b2', '#7f9a78'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) oval(-500 + n * 44 + RN[n] * 20, 176 + RN[n + 7] * 12, 7, 5, d ? '#5a6a48' : '#5f8a48'); flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ov((q * 61 + now * 5) / 1300) * 1300, 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(224, near)); };
  const mound = (x, w = 112) => { poly([[x - w * 0.52, 254], [x - w * 0.45, 240], [x + w * 0.45, 240], [x + w * 0.55, 254]], '#b0906a'); poly([[x - w * 0.45, 240], [x + w * 0.45, 240], [x + w * 0.38, 236], [x - w * 0.36, 236]], '#cbaa80'); };
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', young = 0, face = 1 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = -46 + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); if (!young) { limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); } limb([[33, h - 1], [25, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }, 0, face);
  const loaf = (x, y, k = 1, c = '#d9a35c') => put(x, y, k, () => { oval(0, 0, 11, 3.8, '#a8713a'); oval(0, -1.2, 11, 3.4, c); for (let n = 0; n < 3; n++) oval(-5 + n * 5, -1.6, 1.1, 0.7, '#8f5a30'); });
  const log = (x, y, len, r = 0, mark = 0) => put(x, y, 1, () => { box(-len / 2, -7, len, 14, '#a8743f', 6); box(-len / 2, 1, len, 6, '#8a5a30', 4); oval(len / 2, 0, 4.4, 7, '#dcb47c'); if (mark) limb([[-6, -5], [2, 3]], '#f0d6a4', 2.2); }, r);
  const SIT = { sit: 1, seat: 12, legs: 'cross' };
  /** 申命记的现在：河东平地上，摩西在土台上讲，花白头发的男人抱着小儿子坐在下面 */
  const hear = (now, p, { alien = 0, eleazar = 0, solo = 0 } = {}) => { const v = cam(p, now); west(v, now); lens(v, 1, () => {
    Z.camp(now, { x0: -1000, x1: 60, y: 232, rows: 2, k: 0.7, people: 0.2 }); Z.crowd(now, { x0: -900, x1: 160, y: 240, rows: 4, n: 50, k: 1.25 });
    if (alien) for (const [w, x, y] of [['man2', 56, 6], ['woman2', 26, 0], ['woman', -2, 8]]) person(w, x, 246 + y, { ...SIT, face: 1, nod: -0.04, breath: br(now, x) }); else if (!solo) for (const [w, x, y] of [['woman2', 20, -4], ['man2', 52, 2], ['woman', 86, -4]]) man(w, x, 244 + y, now, { face: 1, nod: -0.04 + 0.3 * (p.bow ?? 0) });
    man('joshua', 338, 244, now, { k: 1.04, face: -1 }); if (eleazar) man('eleazar', 372, 246, now, { face: -1 }); mound(288); if (!solo && (!alien || eleazar)) man('caleb', 226, 246, now, { face: 1, nod: -0.05 + 0.25 * (p.bow ?? 0) }); moses(286, 240, now, { say: p.say, open: p.open, nod: 0.05 });
    if (alien) person('young', 186, 256, { ...SIT, face: 1, nod: -0.04, breath: br(now, 4) }); else if (!solo) man('young', 186, 250, now, { face: p.look > 0.25 && p.look < 0.75 ? -1 : 1, nod: 0.3 * (p.bow ?? 0) });
    const s = p.side ?? 0; oval(122, 264, 30, 4, 'rgba(50,30,34,.2)'); person('kidman', 118, 262, { ...SIT, face: 1, nod: p.nod ?? 0, breath: br(now), h1: [24, -26], h2: s > 0.02 ? [lerp(16, -30, s), lerp(-24, -54 + Math.sin(now * 3) * 3, s)] : [18, -20] }); const f = p.foot ?? 0; person('son', lerp(138, 134, s), 254, { k: 0.56, ...SIT, face: p.back ? -1 : 1, nod: p.kn ?? -0.1, breath: br(now, 2), h1: [18, -30] }); if (f > 0.02) { limb([[146, 249], [lerp(150, 166, f), lerp(252, 246, f)]], '#b57c55', 6); oval(lerp(152, 169, f), lerp(252, 243, f), 4, 6.4, '#b57c55', 0.2); }
    if (alien) { const u = p.come ?? 0, x = lerp(-46, 84, u), st = gait('al', x), B = u > 0.97 ? 58 : u > 0.03 ? x - 16 : -70; oval(B, u > 0.03 && u < 0.97 ? 216 : 268, 13, 9, '#a08358'); limb([[B - 6, u > 0.03 && u < 0.97 ? 210 : 262], [B + 6, u > 0.03 && u < 0.97 ? 210 : 262]], '#6d5030', 2.4); if (u > 0.97) person('alien', x, 264, { ...SIT, face: 1, nod: -0.06, breath: br(now, 5) }); else if (st === null) person('alien', x, 266, { sit: 0.9, seat: 16, face: 1, nod: -0.1 + 0.1 * Math.sin(now * 1.5), breath: br(now, 5) }); else man('alien', x, 264, now, { face: 1, step: st }); }
    else if (!solo) kid(206, 268, now, 0.54, 1, { nod: -0.2 });
  }); };
  /** 西奈山下：山在远处，左右帐篷 */
  const foot = (v, now, kind = 'day', { fire = 0, x = 300, light = 0, camp = 1, people = 0.3, cloud = 0.8 } = {}) => { const d = kind === 'dusk', n = kind === 'night'; sky(kind, v, now, { sun: n ? [70, 20, 13] : d ? [70, 118, 19] : [70, 34, 15], hills: null }); lens(v, 0.6, () => Z.mount(now, { x, y: 216, k: 0.86, tone: n ? 'night' : d ? 'dusk' : 'day', cloud, fire, smoke: fire * 0.6, light })); lens(v, 1, () => { flat(222, n ? '#34345a' : d ? '#9a6a56' : '#cda06c'); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); if (camp) Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 2, k: 0.8, people: n ? 0 : people, lit: n || d ? 0.5 : 0 }); }); };
  /** 平常的旷野 */
  const wild = (v, now, kind = 'day', { land, hills, sun } = {}) => { const d = kind === 'dusk', n = kind === 'night', w = kind === 'dawn'; sky(kind, v, now, { sun: sun === undefined ? (n ? [80, 20, 13] : d ? [320, 126, 19] : w ? [80, 100, 18] : [80, 28, 16]) : sun, hills: hills ?? (n ? ['#2c3160', '#232650'] : d ? ['#7f5a80', '#64456a'] : ['#b9a08a', '#a98c70']) }); lens(v, 1, () => { flat(222, land ?? (n ? '#34345a' : d ? '#9a6a56' : '#d2aa78')); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); }); };
  /** 在埃及做砖 */
  const bricks = (now, p) => { const v = cam(p, now); sky('noon', v, now, { sun: [320, 6, 16], hills: ['#d3ab78', '#c69863'] }); lens(v, 1, () => { flat(220, '#c99c63'); for (let r = 0; r < 7; r++) for (let n = 0; n < 9 - (r % 2); n++) box(262 + n * 26 + (r % 2) * 13, 226 - r * 14, 24, 12, (n + r) % 3 ? '#a87850' : '#94683f', 1); for (const [w, x, o] of [['servant', 74, 0], ['man', 138, 2], ['man2', 202, 1]]) { man(w, x, 254, now, { face: 1, step: now * 2.4 + o, lean: 0.34, nod: 0.3, h1: [16, -72], h2: [10, -70] }); for (let n = 0; n < 3; n++) box(x - 2, 166 - n * 10, 24, 9, n % 2 ? '#a87850' : '#94683f', 1); } const u = Math.sin(now * 1.6); man('taskmaster', 22, 256, now, { face: 1, h1: [28, -92 + u * 6] }); limb([[50, 164 + u * 6], [68, 148 + u * 10], [92, 156 + u * 4], [106, 176 - u * 6]], '#4a3028', 2.2); }); past(undefined, 0.35); };
  return { S, J, Z, ov, br, man, moses, kid, past, west, ox, loaf, log, SIT, hear, foot, wild, bricks };
};
const START = {
  hear: HEAR, hew: { ...C0, u: 0 }, chest: C0, climb: { ...C0, u: 0 }, whole: { ...C0, u: 0 }, put: { ...C0, u: 0 }, turn: { ...HEAR, look: 0 }, lead: { ...C0, x: 0 }, hor: C0, robe: { ...HEAR, cx: 330, cy: 160, z: 1.5 }, brooks: C0, levi: { ...C0, x: 0 }, plead: { ...C0, light: 0 }, arise: { ...C0, light: 0 }, river: { ...C0, x: 0 },
  what: { ...HEAR, cx: 270, cy: 160, z: 1.4 }, gifts: { ...C0, u: 0 }, whole2: { ...HEAR, cx: 180 }, sky2: C0, chose: { ...C0, u: 0 }, heart: { ...C0, u: 0 }, judge: C0, bread: { ...C0, u: 0 }, exile: { ...C0, x: 0 }, edge: EDGE, egypt: C0, beckon: EDGE, sit: { ...EDGE, side: 1 }, near: { ...HEAR, come: 1, cx: 190, cy: 160, z: 1.1 }, mats: C0, stars: C0, count: C0,
};
export const BEATS = chain(START, [
  ['摩西讲过他怎样摔碎石版', 'hear', 7, at(206, 150, 1.08, { say: 0.8 })],
  ['耶和华对他说：「你要凿', 'hew', 8, at(200, 176, 1.45, { u: 1 })],
  ['还要做一个木柜', 'chest', 7, at(200, 186, 1.6)],
  ['他抱着两块空石版上了山', 'climb', 9, at(200, 150, 1.12, { u: 1 })],
  ['头两块碎了', 'whole', 8, at(204, 186, 1.7, { u: 1 })],
  ['把石版放进柜里', 'put', 8, at(200, 190, 1.7, { u: 1 })],
  ['柜子在幔子后面', 'lead', 9, at(200, 156, 1.2, { x: 1 })],
  ['亚伦是他的哥哥', 'hor', 8, at(196, 176, 1.45)],
  ['站在前排的以利亚撒', 'robe', 7, at(326, 172, 2.1)],
  ['有溪流的地方', 'brooks', 7, at(200, 160, 1.2)],
  ['抬约柜的是利未人', 'levi', 8, at(200, 164, 1.3, { x: 1 })],
  ['他在山上求了四十天', 'plead', 8, at(196, 170, 1.4, { light: 0.8 })],
  ['起来，走在百姓前面', 'arise', 7, at(180, 150, 1.25, { light: 1 })],
  ['一直走到今天这条河边', 'river', 8, at(210, 150, 1.15, { x: 1 })],
  ['过去的事讲完了', 'what', 7, at(272, 164, 1.8, { say: 1 })],
  ['有人想到牛羊', 'gifts', 7, at(200, 170, 1.35, { u: 1 })],
  ['末了还有半句', 'whole2', 7, at(200, 156, 1.15, { say: 0.8, open: 1 })],
  ['天和天上的天', 'sky2', 8, at(200, 110, 0.86)],
  ['却只恋慕你的祖先', 'chose', 8, at(200, 160, 1.3, { u: 1 })],
  ['割去心上的包皮', 'heart', 8, at(200, 170, 1.5, { u: 1 })],
  ['也不收贿赂', 'judge', 7, at(200, 176, 1.6)],
  ['他为孤儿和寡妇', 'bread', 8, at(200, 176, 1.45, { u: 1 })],
  ['寄居的人，就是离开本乡', 'exile', 8, at(200, 160, 1.2, { x: 1 })],
  ['人群边上就蹲着一个', 'edge', 7, at(30, 200, 1.7)],
  ['所以你们要爱寄居的人', 'egypt', 7, at(170, 170, 1.3)],
  ['他朝那个人招了招手', 'beckon', 8, at(48, 200, 1.6, { side: 1, back: 1 })],
  ['走过来坐下了', 'sit', 9, at(130, 200, 1.7, { come: 1, side: 0.2 })],
  ['你要紧紧跟着他', 'near', 7, at(206, 152, 1.08, { say: 0.8 })],
  ['几张席子就够了', 'mats', 8, at(200, 170, 1.2)],
  ['使你像天上的星', 'stars', 9, at(200, 120, 0.95)],
  ['小儿子躺在帐篷外面', 'count', 9, at(196, 186, 1.5)],
  ['数着数着就睡着了', 'count', 8, at(196, 200, 1.9)],
]);
const sets = (K) => {
  const { g } = K, { S, J, Z, ov, br, man, moses, kid, past, west, ox, loaf, log, SIT, hear, foot, wild, bricks } = parts(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, sky, flat, wash, tent, above, cam } = S;
  const hearing = (o) => ({ now, p }) => hear(now, p, o), BLUE = '#3f6aa8';
  /** 约柜盖着蓝布，两根杠；c 蓝布还是露出来的木头 */
  const box1 = (x, y, k = 1, cover = 1, lid = 1) => put(x, y, k, () => { limb([[-62, -10], [62, -10]], '#c98a4a', 4); if (cover) { poly([[-32, -34], [32, -34], [35, 0], [-35, 0]], BLUE); poly([[-32, -34], [32, -34], [28, -40], [-28, -40]], '#6d94cc'); limb([[-34, -6], [34, -6]], '#9fbce0', 2); } else { box(-30, -30, 60, 30, '#b07a44', 2); for (const u of [-14, 0, 14]) limb([[u, -29], [u, -1]], '#8f5f33', 1.4); if (lid) box(-33, -36, 66, 7, '#c48c52', 2); else box(-30, -32, 60, 4, '#4a2f24', 1); } });
  /** 四个利未人抬着它走 */
  const bear = (x, y, now) => { for (const [d, w, o] of [[-66, 'priest1', 0], [66, 'priest2', 1.6]]) man(w, x + d, y - 5, now, { face: 1, step: now * 3.4 + o, h1: [4, -70] }); box1(x, y - 52, 1, 1); for (const [d, w, o] of [[-76, 'priest3', 2.4], [56, 'priest4', 0.8]]) man(w, x + d, y + 4, now, { face: 1, step: now * 3.4 + o, h1: [6, -66] }); };
  const night = ({ now, p, B }) => { const v = cam(p, now), sl = B.at.startsWith('数着') ? 1 : 0; sky('night', v, now, { sun: null, hills: ['#2c3160', '#232650'], stars: 1 }); lens(v, 0.4, () => { for (let n = 0; n < 90; n++) oval(-240 + RN[n] * 880, -60 + RN[n + 90] * 240, 0.9 + RN[n + 40] * 1.3, 0.9 + RN[n + 40] * 1.3, `rgba(255,248,220,${0.45 + 0.4 * Math.sin(now * (0.6 + RN[n]) + n)})`); }); lens(v, 1, () => { flat(226, '#34345a'); tent(338, 250, 1.7, 0.7, '#4a4058', '#3a3248'); poly([[116, 262], [252, 262], [264, 272], [104, 272]], '#7a4a5a'); person('kidman', 262, 264, { ...SIT, face: -1, nod: sl ? 0.26 : -0.12, breath: br(now), h1: [28, -22] }); put(196, 260, 0.62, () => { limb([[34, -8], [66, -6]], '#5f9f8f', 15); limb([[66, -6], [92, -4]], '#b57c55', 7); limb([[4, -9], [36, -8]], '#5f9f8f', 18); oval(-14, -11, 13, 12, '#b57c55'); oval(-19, -13, 10, 12, '#4a2f28'); if (sl) limb([[12, -12], [30, -14]], '#b57c55', 6); else { const u = Math.sin(now * 1.8) * 4; limb([[8, -14], [2 + u, -34], [6 + u * 2, -54]], '#b57c55', 6); } }, 0, 1); }); };
  return {
    hear: hearing({ eleazar: 1 }), robe: hearing({ eleazar: 1 }), what: hearing({ eleazar: 1 }), whole2: hearing({ eleazar: 1 }), edge: hearing({ alien: 1 }), beckon: hearing({ alien: 1 }), sit: hearing({ alien: 1 }), near: hearing({ alien: 1, eleazar: 1 }), count: night,
    /** 摩西自己凿石版 */
    hew({ now, p }) { const v = cam(p, now), h = Math.abs(Math.sin(now * 2.6)); foot(v, now, 'day', { x: 320 }); lens(v, 1, () => { box(196, 232, 92, 26, '#9a8068', 4); Z.tablets(242, 232, 1.5, { c: '#d9cdb8' }); man('mosesold', 160, 258, now, { face: 1, nod: 0.24, lean: 0.12, h1: [36, -48 - h * 20], h2: [38, -38] }); limb([[196, 210 - h * 20], [210, 216 - h * 18]], '#7a5236', 3.4); box(206, 207 - h * 18, 12, 11, '#7a7a84', 2); for (const [x, y] of [[190, 262], [212, 264], [276, 262], [300, 264]]) S.rock(x, y, 0.2, '#d9cdb8', '#b3a48c'); }); past(undefined, 0.35); },
    chest({ now, p }) { const v = cam(p, now), u = Math.sin(now * 2.2) * 12; foot(v, now, 'day', { x: 90 }); lens(v, 1, () => { box1(214, 256, 1.5, 0, 0); log(318, 262, 74); log(312, 249, 60); man('mosesold', 138, 260, now, { face: 1, nod: 0.24, lean: 0.14, h1: [38 + u * 0.5, -50], h2: [30 + u * 0.5, -48] }); box(172 + u * 0.5, 202, 22, 7, '#8a5a34', 2); }); past(undefined, 0.35); },
    climb({ now, p }) { const v = cam(p, now); Z.trail(v, now, {}); lens(v, 1, () => { const q = Z.trailAt(0.2 + 0.5 * p.u); person('mosesold', q.x, q.y, { k: q.k ?? 0.5, face: q.face ?? 1, step: p.u > 0.02 && p.u < 0.98 ? now * 3.4 : null, breath: br(now), h1: [16, -54], h2: [12, -50] }); Z.tablets(q.x + 14 * (q.k ?? 0.5) * (q.face ?? 1), q.y - 44 * (q.k ?? 0.5), 0.72 * (q.k ?? 0.5), {}); }); past(undefined, 0.35); },
    /** 碎了的在下面，新的在上面，字一行一行出来 */
    whole({ now, p }) { const v = cam(p, now); Z.summit(v, now, { light: 0.7, lx: 200, ly: 60 }); lens(v, 1, () => { above(206, 240, 0.8 * p.u, now); Z.tablets(206, 222, 2.1, { glowing: 0.6 * p.u, c: '#e6dcc8' }); for (const [x, y, k, r] of [[120, 254, 0.5, 0.2], [146, 260, 0.36, 0], [276, 256, 0.46, 0], [300, 262, 0.34, 0], [254, 262, 0.28, 0]]) { S.rock(x, y, k, '#b3a48c', '#8f8068'); limb([[x - 7 * k, y - 8 * k], [x + 6 * k, y - 10 * k]], '#6d5f4c', 1.6); } }); past('60,30,20', 0.3); },
    put({ now, p }) { const v = cam(p, now), u = p.u; foot(v, now, 'day', { x: 330 }); lens(v, 1, () => { Z.tablets(222, lerp(196, 246, u), 1.05, { glowing: 0.3 }); man('mosesold', 156, 260, now, { face: 1, nod: 0.26, lean: 0.16 * u, h1: [lerp(34, 44, u), lerp(-58, -40, u)], h2: [lerp(30, 38, u), lerp(-54, -38, u)] }); box1(222, 260, 1.6, 0, 0); }); past(undefined, 0.35); },
    /** 拔营的时候，约柜走在前面 */
    lead({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: [330, 100, 18] }); lens(v, 1, () => { J.folk(-620, 60, 244, 44, now, { k: 1.4, walk: 1, spread: 16, time: 'dawn' }); bear(214 + p.x * 14, 258, now); S.dust(268, now, 0.16); }); past(undefined, 0.35); },
    /** 山顶只有一堆石头，和站着的两个人 */
    hor({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { sun: [310, 110, 20], hills: ['#7f5a80', '#64456a'] }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 330], [-100, 290], [60, 236], [150, 222], [260, 222], [350, 244], [480, 296], [1900, 340], [1900, 900]], '#94606a'); for (const [x, y, r] of [[176, 224, 11], [196, 224, 12], [216, 224, 11], [186, 211, 11], [206, 211, 11], [196, 199, 10]]) oval(x, y - 4, r, r * 0.72, '#b59a8e'); man('mosesold', 124, 230, now, { face: 1, nod: 0.34 }); man('eleazar', 268, 226, now, { face: -1, nod: 0.36, h1: [14, -48], h2: [10, -46] }); }); past('50,16,40', 0.4); },
    brooks({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#a9b06c', hills: ['#94ad62', '#7f9a58'] }); lens(v, 1, () => { for (const [a, b, c] of [[70, 150, 40], [200, 210, 220], [330, 280, 380]]) { poly([[a - 4, 222], [a + 6, 222], [b + 14, 262], [c + 34, 420], [c - 34, 420], [b - 12, 262]], '#6fa6b8'); for (let n = 0; n < 4; n++) { const t = ov(now * 0.3 + n / 4); limb([[lerp(a, b, t) - 4, 224 + t * 38], [lerp(a, b, t) + 5, 224 + t * 38]], 'rgba(255,250,230,.6)', 1.6); } } for (const [x, y, k] of [[112, 238, 1], [262, 236, 1.1], [30, 246, 1.2], [376, 244, 1.2]]) S.palm(x, y, k * 0.9, now); person('kid', 176, 262, { k: 0.8, ...SIT, face: 1, nod: 0.2, breath: br(now), h1: [34, -8] }); S.sheep(298, 258, 1, now, '#f2ead9', -1, 0.9); S.sheep(134, 264, 0.9, now + 1, '#c9b9a4', 1, 0.9); }); past(undefined, 0.35); },
    levi({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#b7b06c', hills: ['#9fae66', '#8a9a5a'] }); lens(v, 1, () => { S.wheat(-300, 700, 238, 22, now); flat(238, '#cda772'); bear(196 + p.x * 14, 260, now); }); },
    plead({ now, p }) { const v = cam(p, now); Z.summit(v, now, { light: 0.3 + 0.6 * p.light, lx: 240, ly: 60 }); lens(v, 1, () => { above(200, 244, p.light, now); person('mosesold', 190, 244, { sit: 0.8, seat: 16, face: 1, lean: 0.4, nod: 0.36, breath: br(now), h1: [36, -24], h2: [30, -22] }); }); past('60,30,20', 0.35); },
    arise({ now, p }) { const v = cam(p, now); foot(v, now, 'dawn', { x: 90, camp: 0 }); lens(v, 1, () => { above(170, 252, p.light, now); moses(170, 252, now, { face: 1, nod: -0.12 }); J.folk(-560, 110, 244, 34, now, { k: 1.4, spread: 16, time: 'dawn' }); for (const x of [236, 262, 290]) { box(x, 250 - (x % 5), 20, 12, '#d8c6a4', 5); } S.donkey(330, 260, 1.2, now, { load: 1, face: 1 }); }); past(undefined, 0.35); },
    river({ now, p }) { const v = cam(p, now); west(v, now, 'dusk'); lens(v, 1, () => { J.folk(-500, 120 + p.x * 60, 248, 50, now, { k: 1.5, walk: 1, spread: 18, time: 'dusk' }); moses(210 + p.x * 40, 256, now, { face: 1, step: p.x > 0.02 && p.x < 0.98 ? now * 3 : null }); }); },
    gifts({ now, p }) { const v = cam(p, now); west(v, now); lens(v, 1, () => { ox(104, 258, 1.1, now); S.sheep(168, 260, 1.2, now); S.sheep(196, 264, 1.1, now + 1, '#efe2c8', -1); fade(p.u, () => { for (let n = 0; n < 9; n++) limb([[272 + n * 3.4, 258], [264 + n * 6, 204 + Math.abs(n - 4) * 2]], '#e0b04a', 2.4); limb([[268, 234], [302, 234]], '#a8713a', 5); for (let n = 0; n < 9; n++) oval(264 + n * 6, 200 + Math.abs(n - 4) * 2, 2.6, 6, '#f0c860'); }); }); },
    /** 天上还有天 */
    sky2({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#2c3160', '#232650'], stars: 1 }); lens(v, 0.5, () => { for (const [r, a] of [[330, 0.16], [250, 0.2], [170, 0.26]]) { const q = []; for (let n = 0; n <= 40; n++) { const t = Math.PI + (n / 40) * Math.PI; q.push([200 + Math.cos(t) * r, 226 + Math.sin(t) * r * 0.86]); } limb(q, `rgba(240,212,140,${a + 0.14})`, 2); } for (let n = 0; n < 60; n++) oval(-200 + RN[n] * 800, -110 + RN[n + 70] * 280, 1.4, 1.4, `rgba(255,248,220,${0.5 + 0.4 * Math.sin(now + n)})`); }); lens(v, 1, () => { flat(226, '#34345a'); Z.camp(now, { x0: -900, x1: 1300, y: 240, rows: 2, k: 0.7, people: 0, lit: 0.8 }); }); },
    /** 从一顶帐棚，到坐在这里的人 */
    chose({ now, p }) { const v = cam(p, now), u = p.u; wild(v, now, 'dusk', { land: '#a87858' }); lens(v, 1, () => { tent(76, 246, 1.5, 0.6); man('abraham', 118, 254, now, { face: 1, nod: -0.02 }); man('sarah', 150, 258, now, { face: 1 }); for (let n = 0; n < 26; n++) fade(cl(u * 30 - n), () => J.wee(190 + (n % 9) * 24 + (n > 8 ? 9 : 0), 240 + Math.floor(n / 9) * 12, 1.7, ROBE[n % 8][0], now + n, { time: 'dusk' })); }); past('70,30,30', 0.35); },
    /** 心：外面一层硬壳裂开 */
    heart({ now, p }) { const v = cam(p, now), u = p.u; wash(['#3a2440', '#6a3a4a', '#a8685a']); lens(v, 1, () => { const H1 = (k, c) => put(200, 170, k, () => { g.beginPath(); g.moveTo(0, 44); g.bezierCurveTo(-60, 6, -52, -44, -22, -44); g.bezierCurveTo(-8, -44, 0, -32, 0, -24); g.bezierCurveTo(0, -32, 8, -44, 22, -44); g.bezierCurveTo(52, -44, 60, 6, 0, 44); g.closePath(); g.fillStyle = c; g.fill(); }); glow(200, 166, 150, 0.2 + 0.5 * u, '255,200,140'); H1(1 + 0.02 * Math.sin(now * 3), '#a85248'); fade(1 - cl(u * 1.4 - 0.4), () => { for (const f of [-1, 1]) put(200 + f * u * 34, 170 + u * 16, 1.14, () => { g.beginPath(); g.moveTo(0, 44); g.bezierCurveTo(f * 60, 6, f * 52, -44, f * 22, -44); g.bezierCurveTo(f * 8, -44, 0, -32, 0, -24); g.closePath(); g.fillStyle = f < 0 ? '#8a7a70' : '#74655e'; g.fill(); }, f * u * 0.3); }); }); },
    /** 递过来的银子，没有人收 */
    judge({ now, p }) { const v = cam(p, now); west(v, now); lens(v, 0.4, () => box(-1600, -900, 3600, 2600, 'rgba(150,110,86,.55)')); lens(v, 1, () => { box(156, 222, 96, 40, '#9a7a62', 4); box(148, 214, 112, 10, '#b8977a', 3); limb([[204, 214], [204, 140]], '#8a5a34', 4); limb([[160, 148], [248, 148]], '#8a5a34', 3.4); for (const x of [160, 248]) { limb([[x, 148], [x - 14, 184]], '#c9b088', 1.4); limb([[x, 148], [x + 14, 184]], '#c9b088', 1.4); poly([[x - 18, 184], [x + 18, 184], [x + 10, 193], [x - 10, 193]], '#d99c4a'); } poly([[272, 262], [276, 240], [288, 234], [302, 240], [308, 262]], '#8a5a48'); limb([[278, 240], [300, 240]], '#e0c890', 2.6); for (const x of [316, 324]) oval(x, 262, 5, 2.6, '#dfe4ea'); }); },
    bread({ now, p }) { const v = cam(p, now), u = p.u; wild(v, now, 'dusk'); lens(v, 1, () => { tent(340, 248, 1.6, 0.7); above(178, 256, 0.6, now); person('naomi', 226, 262, { ...SIT, face: -1, nod: 0.1, breath: br(now), h1: [24, -34] }); person('child', 180, 264, { k: 0.62, ...SIT, face: 1, nod: 0.06, breath: br(now, 1), h1: [24, -38] }); person('alien', 122, 264, { ...SIT, face: 1, nod: 0.04, breath: br(now, 2), h1: [26, -30] }); for (const x of [204, 196, 150]) fade(u, () => loaf(x, 234 + (x === 150 ? 2 : 0), 0.8)); poly([[256, 262], [258, 250], [292, 248], [298, 262]], '#5a6f94'); limb([[258, 252], [292, 250]], '#c5d6e4', 2); }); },
    exile({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: [80, 100, 18] }); lens(v, 1, () => { for (const [x, k] of [[330, 1.1], [384, 1.3]]) tent(x, 238, k, 0.3); man('alien', 130 + p.x * 40, 256, now, { face: 1, step: now * 3, h1: [6, -72] }); oval(112 + p.x * 40, 190, 15, 12, '#a08358'); J.folk(200, 300, 242, 12, now, { k: 1.4, walk: 1, time: 'dawn' }); S.dust(266, now, 0.14); }); past(undefined, 0.35); },
    egypt({ now, p }) { bricks(now, p); },
    /** 七十个人坐下来吃饭 */
    mats({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { land: '#a87858' }); lens(v, 1, () => { for (const [x, y, w] of [[110, 248, 92], [240, 246, 92], [174, 270, 110], [310, 270, 92]]) { poly([[x - w / 2, y - 6], [x + w / 2, y - 6], [x + w / 2 + 8, y + 6], [x - w / 2 - 8, y + 6]], '#c9a86a'); for (let n = 0; n < 5; n++) loaf(x - w * 0.36 + n * w * 0.18, y, 0.45); for (let n = 0; n < (x === 110 ? 15 : 18); n++) J.wee(x - w * 0.48 + (n % 9) * w * 0.12, y - 9 + (n > 8 ? 13 : 0), 1.1, ROBE[(n * 3 + (x % 5)) % 8][0], now + n, { time: 'dusk', face: n % 9 < 4 ? 1 : -1 }); } man('jacobold', 56, 260, now, { face: 1 }); }); past('70,30,30', 0.3); },
    stars({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#2c3160', '#232650'], stars: 1 }); lens(v, 0.4, () => { for (let n = 0; n < 200; n++) oval(-300 + RN[n] * 1000, -140 + RN[(n * 3 + 11) % 400] * 340, 0.8 + RN[(n + 40) % 400] * 1.6, 0.8 + RN[(n + 40) % 400] * 1.6, `rgba(255,248,220,${0.5 + 0.4 * Math.sin(now * (0.5 + RN[n]) + n)})`); }); lens(v, 1, () => { flat(226, '#34345a'); Z.crowd(now, { x0: -700, x1: 1100, y: 238, rows: 5, n: 130, k: 1.2 }); box(-1600, 200, 3600, 900, 'rgba(24,22,60,.4)'); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
