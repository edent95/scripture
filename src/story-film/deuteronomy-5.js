// 《申命记》第 5 章，「讲成故事」的写法：摩西把那座山和十条诫命讲给四十年后的人听。真正站在山下过的，只剩当年骑在父亲肩上的孩子，就是现在花白头发的那个男人。
// 讲话的摩西、听的人、河东的平地，和第 1–3、9 章同一套；山下那天的父亲和骑在他肩上的孩子，和第 1 章同一对。上帝只有山上的火和上面来的光；诫命一带而过，不逐条演。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { FAMILY } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...JOSHUA_FOLK, ...FAMILY,
  son: { ...FOLK.child, top: '#5f9f8f', cloth: '#5f9f8f', shade: '#47796d', sash: '#e9dcc0' },
  young: { ...FOLK.man, hair: '#2a1c1a', beard: undefined, top: '#b8673f', cloth: '#b8673f', shade: '#91502f', sash: '#f0d9a0', gown: 0 },
};
const at = (cx, cy, z, o) => ({ cx, cy, z, ...o }), C0 = at(200, 150, 0.95);
const HEAR = { ...C0, say: 0, open: 0, look: 0, foot: 0, side: 0, nod: 0, kn: -0.1, back: 0, bow: 0 }, FIRE = { ...C0, fire: 0.6 };
/** 这一章用到的零件 */
const parts = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), Z = sinaiStage(S), last = {}, { poly, limb, box, oval, glow, put, lens, person, sky, flat, wash, cam } = S;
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
  /** 抱孩子：arm 0 骑在肩上 → 1 抱在怀里。o 给大人 */
  const carry = (who, kidWho, x, y, now, { face = 1, arm = 0, k = 1, step = null, nod = 0, kn = 0 } = {}) => { const f = face, inArm = arm > 0.5, W = S.LOOK?.[who]; oval(x, y + 2, 18 * k, 3.4, 'rgba(50,30,34,.2)'); S.put(x, y, k, () => { const bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6; if (!inArm) { const e = arm * 2; person(kidWho, lerp(-7, 12, e), lerp(-78, -62, e) - bob, { k: 0.58, face: 1, sit: 1, seat: 30, nod: kn, breath: br(now), h1: [18, -44] }); person(who, 0, 0, { face: 1, step, nod, breath: br(now), h1: [15, -57], h2: [9, -54] }); if (e < 0.5) { limb([[2, -80 - bob], [12, -72 - bob], [13, -57 - bob]], '#b57c55', 5); } } else { const e = (arm - 0.5) * 2; person(who, 0, 0, { face: 1, step, nod, breath: br(now), h2: [20, -58] }); person(kidWho, lerp(18, 17, e), lerp(-54, -45, e) - bob, { k: 0.56, face: -1, sit: 1, seat: 13, lean: 0.24, nod: 0.3 + kn, breath: br(now), h1: [16, -46] }); limb([[5, -77 - bob], [12, -58 - bob], [27, -56 - bob]], C1[who] ?? '#c9b48a', 8.5); oval(28, -56 - bob, 4, 4, '#a26a44'); } }, 0, f); };
  const C1 = Object.fromEntries(Object.entries({ ...FOLK, ...MORE }).map(([n, c]) => [n, c.top ?? c.cloth]));
  /** 帐棚里 */
  const room = (v, now, lamp = 1) => { wash(['#1f1a30', '#352638', '#4a3238']); lens(v, 0.9, () => { for (let n = -10; n < 18; n++) limb([[200 + n * 30, -260], [200 + n * 96, 232]], 'rgba(220,190,150,.07)', 3); }); lens(v, 1, () => { for (const x of [-40, 380]) limb([[x, 240], [x, -300]], '#6b4530', 6); box(-1600, 226, 3600, 900, '#4a323a'); glow(280, 196, 200, 0.55 * lamp); }); };
  const ground = (y, c, d = 'rgba(110,70,40,.16)') => { flat(y, c); for (let n = 0; n < 34; n++) oval(-500 + RN[n + 3] * 1400, y + 12 + RN[n + 70] * 80, 12 + RN[n + 90] * 14, 2, d); };
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', young = 0, face = 1 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = -46 + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); if (!young) { limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); } limb([[33, h - 1], [25, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }, 0, face);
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
  return { S, J, Z, br, man, moses, kid, past, west, carry, room, ground, gait, ox, SIT, hear, foot, wild, bricks };
};
const START = {
  hear: HEAR, listen: { ...HEAR, cx: 260, cy: 160, z: 1.4 }, vow: { ...C0, u: 0 }, puzzled: { ...HEAR, cx: 180, cy: 180, z: 1.4 }, mount: FIRE, ride: { ...FIRE, cx: 170, cy: 176, z: 1.4 }, sea: { ...C0, x: 0 }, idol: { ...C0, u: 0 }, rest: C0, bricks: C0, sleep: { ...C0, u: 0 }, home: C0, short: C0, field: { ...C0, u: 0 },
  slabs: { ...C0, light: 0 }, back: { ...FIRE, u: 0 }, elders: { ...C0, u: 0 }, fear: { ...FIRE, u: 0 }, beg: { ...C0, u: 1 }, said: { ...C0, light: 0 }, wish: { ...C0, light: 0.4 }, calf: C0, part: { ...FIRE, u: 0 }, still: HEAR, donkey: { ...C0, x: 60 },
};
export const BEATS = chain(START, [
  ['坐到了帐篷边上', 'hear', 7, at(190, 150, 1.05, { say: 0.6 })],
  ['以色列啊，你要听我今天', 'listen', 7, at(270, 160, 1.7, { say: 1, open: 0.7 })],
  ['耶和华和他们立了约', 'vow', 8, at(200, 150, 1.12, { u: 1 })],
  ['前面的年轻人听糊涂了', 'puzzled', 7, at(186, 186, 2, { look: 1 })],
  ['从火里面对面地', 'mount', 8, at(210, 140, 1.15, { fire: 1 })],
  ['骑在父亲肩上', 'ride', 8, at(166, 170, 1.9, { fire: 1 })],
  ['头一句是耶和华说自己是谁', 'sea', 8, at(200, 156, 1.15, { x: 1 })],
  ['不可造像来拜', 'idol', 7, at(200, 176, 1.5, { u: 1 })],
  ['第七天，什么工也不做', 'rest', 8, at(200, 170, 1.25)],
  ['你在埃及地作过奴仆', 'bricks', 8, at(170, 170, 1.3)],
  ['想起父亲睡着的样子', 'sleep', 8, at(200, 196, 1.7, { u: 1 })],
  ['下面几句，都很短', 'home', 7, at(200, 176, 1.45)],
  ['你不可杀人', 'short', 7, at(200, 172, 1.3)],
  ['最后一句管的是心里', 'field', 8, at(180, 166, 1.35, { u: 1 })],
  ['写在两块石版上', 'slabs', 8, at(206, 170, 1.4, { light: 1 })],
  ['父亲在往后退', 'back', 8, at(190, 166, 1.35, { u: 1 })],
  ['后来头领和长老都来找', 'elders', 7, at(200, 166, 1.35, { u: 1 })],
  ['他们却更怕了', 'fear', 7, at(236, 128, 1.4, { fire: 1, u: 1 })],
  ['你自己近前去', 'beg', 7, at(250, 170, 1.8, { u: 1 })],
  ['耶和华也听见了', 'said', 7, at(210, 150, 1.25, { light: 0.6 })],
  ['但愿他们常有这样的心', 'wish', 9, at(200, 160, 1.2, { light: 1 })],
  ['他们就围着一头金牛犊', 'calf', 6, at(200, 166, 1.25)],
  ['只有他往火那边走', 'part', 9, at(190, 156, 1.35, { u: 1 })],
  ['摩西还是站在中间', 'still', 7, at(210, 150, 1.1, { say: 1, open: 0.5 })],
  ['跑去找自己家的驴', 'donkey', 9, at(206, 196, 1.9, { x: 186 })],
]);
const sets = (K) => {
  const { S, J, Z, br, man, moses, kid, past, west, carry, room, ground, gait, ox, SIT, hear, foot, wild, bricks } = parts(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, sky, flat, tent, above, cam } = S;
  const hearing = ({ now, p }) => hear(now, p);
  /** 山下那天的父子：孩子骑在肩上 */
  const pair = (x, y, now, o) => carry('father', 'kid', x, y, now, o);
  /** 山上着火的那一天 */
  const burn = (v, now, f) => { sky('night', v, now, { sun: null, hills: null, stars: 0 }); lens(v, 0.6, () => { flat(206, '#6d4650'); Z.mount(now, { x: 270, y: 216, k: 1.05, tone: 'dusk', cloud: 0.9, fire: f, smoke: 0.7 }); }); lens(v, 1, () => { ground(224, '#6d4650'); glow(290, 190, 220, 0.35 * f, '255,150,70'); }); };
  const fire2 = ({ now, p }) => { const v = cam(p, now), u = p.u ?? 0; burn(v, now, p.fire); lens(v, 1, () => { Z.crowd(now, { x0: -700, x1: 90, y: 240, rows: 4, n: 44, k: 1.3 }); man('elder', 112, 250, now, { face: 1, nod: -0.1 }); pair(166, 256, now, { nod: -0.08, kn: -0.14 }); man('woman2', 214, 252, now, { face: 1, nod: -0.1, h1: [16, -100 - 4 * u] }); }); past('60,16,24', 0.35); };
  /** 散开那天：别人回帐棚，摩西往火那边走 */
  const part = ({ now, p }) => { const v = cam(p, now), u = p.u; burn(v, now, 1); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 30, y: 240, rows: 2, k: 0.9, people: 0, lit: 0.6 }); J.folk(-300 - u * 40, 70 - u * 40, 246, 22, now, { k: 1.5, walk: 1, face: -1, time: 'dusk' }); moses(230 + u * 60, 246 - u * 8, now, { face: 1, k: 1 - u * 0.12, step: now * 3 }); const x = 170 - u * 40, f = -1; carry('father', 'kid', x, 258, now, { face: f, step: now * 4.6, kn: 0.05 }); }); past('60,16,24', 0.35); };
  const plead = ({ now, p }) => { const v = cam(p, now), u = p.u; foot(v, now, 'dusk', { x: 330, fire: 0.6 }); lens(v, 1, () => { [['elder', 62, 250], ['jethro', 106, 256], ['man2', 150, 250]].forEach(([w, x, y], n) => man(w, x + u * 22, y, now, { face: 1, step: u > 0.03 && u < 0.97 ? now * 3 + n : null, nod: 0.12, h1: n === 1 ? [26, -66] : undefined, h2: n === 1 ? [22, -62] : undefined })); moses(268, 254, now, { face: -1, nod: 0.08 }); }); past('60,16,24', 0.35); };
  return {
    hear: hearing, listen: hearing, puzzled: hearing, still: hearing, mount: fire2, ride: fire2, fear: fire2, elders: plead, beg: plead, part,
    /** 立约：坛、十二根柱子，百姓站在一边 */
    vow({ now, p }) { const v = cam(p, now); foot(v, now, 'day', { x: 320, camp: 0, light: 0.6 * p.u }); lens(v, 1, () => { S.altar(236, 250, 1.1, now, 0.7); for (let n = 0; n < 6; n++) box(284 + n * 17, 206 + (n % 2) * 4, 9, 40, n % 2 ? '#c2a88c' : '#a88c74', 3); moses(196, 254, now, { face: 1, nod: 0.06 }); J.folk(-500, 140, 246, 36, now, { k: 1.6, spread: 16 }); }); past(); },
    sea({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 96, 18], hills: null }); lens(v, 1, () => { flat(214, '#d8b98a'); for (const f of [-1, 1]) { const x = f < 0 ? 58 : 342; poly([[x - f * 0, 214], [x + f * 900, 214], [x + f * 900, 60], [x + f * 20, 70], [x - f * 36, 104], [x - f * 26, 170]], '#3f8fa0'); poly([[x + f * 20, 70], [x - f * 36, 104], [x - f * 26, 170], [x - f * 4, 170], [x - f * 10, 112]], '#9fd0d4'); } J.folk(80 + p.x * 14, 306 + p.x * 14, 246, 30, now, { k: 1.4, walk: 1, spread: 26, time: 'dawn' }); }); past(undefined, 0.35); },
    /** 不造像：凿子放下了，石头还是石头 */
    idol({ now, p }) { const v = cam(p, now); foot(v, now, 'day', { x: 320 }); lens(v, 1, () => { poly([[196, 258], [200, 196], [214, 172], [240, 170], [252, 200], [254, 258]], '#a8917c'); poly([[240, 170], [252, 200], [254, 258], [232, 258], [230, 204]], '#8a7562'); man('man2', 158, 258, now, { face: 1, nod: lerp(0.06, 0.24, p.u), h1: [lerp(32, 14, p.u), lerp(-66, -46, p.u)], h2: [lerp(28, 10, p.u), lerp(-60, -44, p.u)] }); const x = lerp(190, 180, p.u), y = lerp(192, 262, cl(p.u * 1.6)); limb([[x, y], [x + 18, y]], '#7a7a84', 3.4); }); },
    /** 第七天：主人、婢女、外族人、牛和驴，都歇着 */
    rest({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#b7b06c', hills: ['#9fae66', '#8a9a5a'] }); lens(v, 1, () => { S.tree(206, 246, 1.35, '#7d9468', '#647a53'); S.donkey(66, 256, 1.1, now, { face: 1 }); ox(334, 256, 1, now, { face: -1 }); person('elder', 150, 264, { ...SIT, face: 1, nod: 0.06, breath: br(now), h1: [20, -22] }); person('servant', 196, 266, { ...SIT, face: -1, nod: 0.02, breath: br(now, 1), h1: [20, -24] }); person('woman', 248, 264, { ...SIT, face: -1, nod: 0.08, breath: br(now, 2), h1: [18, -26] }); box(286, 262, 34, 5, '#8a5a34', 2); }); },
    bricks({ now, p }) { bricks(now, p); },
    /** 天还没亮，父亲忽然坐起来；孩子躺在旁边看他 */
    sleep({ now, p }) { const v = cam(p, now), u = cl(p.u * 2.6 - 0.7), e = u * u * (3 - 2 * u); room(v, now, 0.35); lens(v, 1, () => { box(-1600, 240, 3600, 900, '#4a3238'); poly([[92, 250], [330, 250], [346, 274], [76, 274]], '#6b4650');
      if (e < 0.04) put(208, 260, 1, () => { limb([[14, -9], [60, -8]], '#7a5478', 19); limb([[60, -7], [92, -5]], '#5c3e5b', 13); oval(-8, -11, 13, 11, '#b57c55'); oval(-13, -14, 12, 11, '#2f2226'); }); else person('father', 214, 264, { sit: 1, seat: 10, face: 1, lean: lerp(-0.9, 0.12, e), nod: lerp(-0.2, 0.02, e), breath: br(now) * 2, h1: [lerp(10, 26, e), -22], h2: [-14, -14] });
      put(122, 268, 0.62, () => { limb([[14, -9], [48, -8]], '#e0b04a', 17); limb([[48, -7], [76, -5]], '#b57c55', 8); oval(-8, -13, 13, 12, '#b57c55'); oval(-13, -16, 11, 11, '#3a2620'); oval(-2, -14, 1.5, 1.5, '#2a1c1a'); }); }); past('20,14,34', 0.4); },
    /** 尊敬父母：儿子给年老的父母端水 */
    home({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { tent(330, 248, 1.8, 0.7); person('elder', 236, 262, { ...SIT, face: -1, nod: 0.08, breath: br(now), h1: [26, -36] }); person('woman2', 278, 264, { ...SIT, face: -1, nod: 0.04, breath: br(now, 1) }); person('man', 172, 262, { sit: 0.7, seat: 22, face: 1, nod: 0.2, breath: br(now, 2), h1: [32, -40], h2: [28, -38] }); poly([[200, 220], [214, 220], [211, 230], [203, 230]], '#b8693a'); }); },
    /** 营里平常的一晚：门开着，东西放在外面 */
    short({ now, p }) { const v = cam(p, now); wild(v, now, 'night'); lens(v, 1, () => { for (const [x, k] of [[60, 1.4], [200, 1.6], [344, 1.4]]) tent(x, 246, k, 0.8, '#4a4058', '#3a3248'); S.jar(128, 262, 0.9); S.jar(146, 264, 0.7, '#8a5a6a'); box(258, 246, 30, 18, '#d8c6a4', 6); S.sheep(290, 268, 0.9, now); S.sheep(100, 270, 0.8, now + 2); }); },
    field({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#b7b06c', hills: ['#9fae66', '#8a9a5a'] }); lens(v, 1, () => { S.house(310, 238, 1.2, 0); S.wheat(196, 270, 244, 26, now); ox(356, 262, 0.9, now, { face: -1 }); for (let n = 0; n < 7; n++) S.rock(176 + (n % 2) * 4, 234 + n * 6, 0.42); man('young', 116, 256, now, { face: p.u > 0.62 ? -1 : 1, nod: p.u > 0.62 ? 0.16 : -0.02 }); }); },
    slabs({ now, p }) { const v = cam(p, now); Z.summit(v, now, { light: 0.4 + 0.5 * p.light, lx: 230, ly: 60, fire: 0.3 }); lens(v, 1, () => { above(222, 240, p.light, now); person('mosesold', 160, 240, { face: 1, nod: 0.02, breath: br(now), h1: [38, -56], h2: [34, -50] }); Z.tablets(206, 202, 1.1, { glowing: p.light }); }); past('60,30,20', 0.35); },
    back({ now, p }) { const v = cam(p, now), u = p.u; burn(v, now, 1); lens(v, 1, () => { Z.crowd(now, { x0: -700, x1: 60 - u * 14, y: 240, rows: 4, n: 40, k: 1.3 }); man('man2', 96, 252, now, { face: 1, lean: -0.14 * u, nod: -0.1, h1: [18, -78] }); man('woman', 236 - u * 12, 250, now, { face: 1, nod: -0.04, lean: -0.1 * u, h1: [16, -100] }); pair(190 - u * 62, 258, now, { step: u > 0.03 && u < 0.96 ? -now * 4 : null, nod: -0.1, kn: 0.1 }); }); past('60,16,24', 0.35); },
    said({ now, p }) { const v = cam(p, now); foot(v, now, 'dusk', { x: 270, fire: 0.6, camp: 0 }); lens(v, 1, () => { above(200, 252, p.light, now); moses(200, 252, now, { face: 1, nod: 0.18 }); }); past('60,16,24', 0.3); },
    /** 光照着整片营地 */
    wish({ now, p }) { const v = cam(p, now); foot(v, now, 'night', { x: 200, camp: 0, light: p.light }); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 3, k: 1.1, people: 0.5, lit: 0.8 }); above(200, 250, p.light * 0.9, now); glow(200, 230, 260, 0.36 * p.light, '255,226,160'); }); fade(0.5, () => past('20,14,44', 0.3)); },
    calf({ now, p }) { const v = cam(p, now); foot(v, now, 'dusk', { x: 330 }); lens(v, 1, () => { box(172, 226, 62, 30, '#a08872', 3); glow(204, 200, 90, 0.5, '255,210,110'); put(202, 228, 0.86, () => { for (const x of [-16, -8, 12, 20]) limb([[x, -20], [x, 0]], '#d99c34', 5); oval(2, -26, 25, 12, '#edbb4c'); limb([[20, -30], [30, -44]], '#edbb4c', 9); oval(34, -46, 9, 6.4, '#f4cf6a', 0.3); limb([[28, -51], [24, -58]], '#fbe29a', 2.4); limb([[34, -52], [37, -59]], '#fbe29a', 2.4); limb([[-22, -30], [-30, -16]], '#d99c34', 2.4); }); for (const [w, x, f, o] of [['man2', 100, 1, 0], ['woman', 142, 1, 1], ['servant', 270, -1, 2], ['woman2', 314, -1, 3]]) { const s = Math.sin(now * 5 + o); man(w, x, 258 - Math.abs(s) * 4, now, { face: f, h1: [20 + s * 4, -104], h2: [-14, -92], nod: s * 0.08 }); } }); past('70,24,24', 0.35); },
    /** 散会以后，孩子趴在驴耳朵边上 */
    donkey({ now, p }) { const v = cam(p, now), x = p.x, st = gait('dk', x); west(v, now, 'dusk'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 60, y: 234, rows: 2, k: 0.8, people: 0.2, lit: 0.5 }); S.donkey(238, 262, 1.25, now, { face: -1 }); person('son', x, 262, { k: 0.62, face: 1, step: st === null ? null : st * 2, breath: br(now), h1: [st === null ? 26 : 16, st === null ? -72 : -50], nod: -0.1 }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
