// 《尼希米记》第 5 章，「讲成故事」的写法：修墙的人自己喊起来了。田和女儿都归了自己的兄弟；尼希米当众说「我也借了」，抖空衣襟；后来十二年，省长的桌子他自己养。
// 人是平涂的（people.js），长相在 bible-stage.js，耶路撒冷的布景在 nehemiah-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { NEH_FOLK, nehemiahStage } from './nehemiah-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...NEH_FOLK,
  
  noble2: C(NEH_FOLK.nobleman, '#a8503f', '#83392c', { turban: '#e6d3a0', hair: '#cfc6b4', beard: '#cfc6b4' }), noble3: C(NEH_FOLK.official, '#4f5f8f', '#3a476d', { wrap: '#d3cfe0', band: '#3a476d' }),
  trader: C(FOLK.man2, '#7a3f3a', '#5c2d2a', { wrap: '#d9b060', band: '#17131a' }), lost: C(FOLK.servant, '#a89a86', '#877a68', { sash: '#6b5a48', beard: '#3a2a22' }), oldgov: C(FOLK.man, '#5f3f7f', '#472d61', { turban: '#e0a040', edge: '#f4cf7d', beard: '#5a4636', hair: '#5a4636' }), club: C(FOLK.servant, '#8f3f3a', '#6f2e2c', { turban: '#d8c79a' }),
};
const W = { cx: 200, cy: 130, z: 0.8, nx: 130, work: 1, crowd: 0, hand: 0, sack: 0, reach: 0 }, A = { cx: 200, cy: 140, z: 0.8, nx: 96, nf: 1, fill: 1, basket: 0, give: 0, priest: 0, lap: 0, up: 0, talk: 0 }, H = { cx: 230, cy: 140, z: 0.8, fist: 0 }, N = { cx: 80, cy: 150, z: 1, nx: 20, touch: 0 };
const START = {
  wall: W, out: { cx: 200, cy: 110, z: 0.75 }, field: { cx: 200, cy: 140, z: 0.8, sold: 0 }, tax: { cx: 200, cy: 150, z: 1.1, pay: 0 }, ask: { ...W, work: 0, crowd: 1, z: 1.3, cy: 150 }, taken: { cx: 200, cy: 140, z: 0.9, go: 0 }, slope: { cx: 200, cy: 130, z: 0.8 },
  angry: { ...W, work: 0, crowd: 1, cx: 150, cy: 150, z: 1.5 }, night: N, nobles: { cx: 200, cy: 150, z: 1, nx: -20 }, meet: { ...A, fill: 0, z: 0.72 }, freed: { cx: 200, cy: 150, z: 1, loose: 0 }, meetB: { ...A, nx: 200, z: 1.2 }, hills: H, meetC: { ...A, nx: 200, nf: -1, z: 1.4, cy: 150 },
  vines: { cx: 160, cy: 140, z: 0.85, wx: -40, open: 0, gx: -330 }, table: { cx: 200, cy: 140, z: 0.85, ask: 0 }, oldgov: { cx: 200, cy: 150, z: 1, give: 0 }, tableB: { cx: 260, cy: 150, z: 1.3, ask: 0 }, door: { cx: 200, cy: 145, z: 1 }, top: { cx: 200, cy: 130, z: 0.9 }, late: { cx: 160, cy: 130, z: 0.85, lift: 0 }, hillsN: H,
};
export const BEATS = chain(START, [
  ['锤子声忽然停了', 'wall', 7, { cx: 110, cy: 145, z: 1.05, work: 0 }],
  ['手先去摸刀', 'wall', 6, { cx: 136, cy: 176, z: 1.9, hand: 1 }],
  ['墙外什么也没有', 'out', 6, { cx: 230, cy: 120, z: 1 }],
  ['女人走在前面', 'ask', 7, { cx: 230, cy: 150, z: 1.05 }],
  ['我们和我们的儿女人口很多', 'ask', 7, { cx: 276, cy: 172, z: 1.75 }],
  ['掉出几粒麦子', 'ask', 6, { cx: 262, cy: 190, z: 2.3, sack: 1 }],
  ['我们得把田地', 'field', 7, { cx: 210, cy: 158, z: 1.2, sold: 1 }],
  ['为了交王的税', 'tax', 7, { cx: 214, cy: 176, z: 1.8, pay: 1 }],
  ['一直往旁边伸着', 'ask', 7, { cx: 226, cy: 186, z: 2.2, reach: 1, sack: 0 }],
  ['已经有人被强迫做了奴隶', 'taken', 8, { cx: 196, cy: 155, z: 1.1, go: 1 }],
  ['田归了谁', 'ask', 5, { cx: 180, cy: 156, z: 1.35, reach: 0 }],
  ['亮着灯的大房子', 'slope', 7, { cx: 200, cy: 126, z: 0.95 }],
  ['那里面住的不是外族人', 'slope', 7, { cx: 262, cy: 92, z: 1.9 }],
  ['「非常生气」', 'angry', 6, { cx: 134, cy: 160, z: 2.3, hand: 0 }],
  ['一个人沿着城墙走', 'night', 7, { cx: 130, cy: 145, z: 1, nx: 130 }],
  ['墙里面的事，谁来守', 'night', 7, { cx: 90, cy: 110, z: 0.72, nx: 150 }],
  ['白天刚砌上去的石头', 'night', 7, { cx: 176, cy: 170, z: 2.2, nx: 156, touch: 1 }],
  ['去见那些贵族和官员', 'nobles', 8, { cx: 215, cy: 158, z: 1.35, nx: 130 }],
  ['把全城的人都叫来了', 'meet', 7, { cx: 200, cy: 130, z: 0.8, fill: 1 }],
  ['中间空出一条路', 'meet', 6, { cx: 200, cy: 145, z: 1.0 }],
  ['先说起一件旧事', 'meet', 6, { cx: 200, cy: 158, z: 1.5, nx: 200 }],
  ['解开绳子的那一天', 'freed', 7, { cx: 200, cy: 155, z: 1.15, loose: 0 }],
  ['我们已经尽了力', 'freed', 7, { cx: 232, cy: 172, z: 1.9, loose: 1 }],
  ['他转向放债的那一边', 'meetB', 7, { cx: 256, cy: 158, z: 1.55, talk: 1 }],
  ['有一个人张了张嘴', 'meetB', 6, { cx: 338, cy: 160, z: 1.9, talk: 0 }],
  ['四围的外族人都在看着他们', 'hills', 7, { cx: 270, cy: 150, z: 1.05 }],
  ['他本来可以停下来', 'meetC', 6, { cx: 206, cy: 165, z: 2 }],
  ['他没有停', 'meetC', 7, { cx: 190, cy: 156, z: 1.45, nf: 1, talk: 1 }],
  ['一筐碎陶片', 'meetC', 7, { cx: 236, cy: 190, z: 1.9, basket: 0.6, talk: 0 }],
  ['放在放债的人都看得见的地方', 'meetC', 7, { cx: 256, cy: 200, z: 2.6, basket: 1 }],
  ['然后他才开口求他们', 'meetC', 8, { cx: 250, cy: 150, z: 1.15, talk: 1 }],
  ['把自己的陶片也倒进筐里', 'meetC', 7, { cx: 276, cy: 176, z: 1.8, give: 1, talk: 0 }],
  ['又一个。又一个。', 'meetC', 7, { cx: 290, cy: 160, z: 1.3, give: 2 }],
  ['尼希米把祭司叫来', 'meetC', 7, { cx: 220, cy: 150, z: 1.1, priest: 1 }],
  ['抓起怀里的衣襟', 'meetC', 7, { cx: 214, cy: 180, z: 2.1, lap: 0.55 }],
  ['衣襟垂下来', 'meetC', 6, { cx: 212, cy: 190, z: 2.5, lap: 1 }],
  ['全场的人一起说', 'meetC', 6, { cx: 200, cy: 140, z: 1.0, up: 1 }],
  ['推开木门', 'vines', 9, { cx: 150, cy: 158, z: 1.35, wx: 98, open: 1 }],
  ['有个女孩从那头跑了过来', 'vines', 7, { cx: 96, cy: 184, z: 1.95, gx: 64 }],
  ['连他们手下的年轻人', 'oldgov', 7, { cx: 220, cy: 160, z: 1.3, give: 1 }],
  ['他一次也没有领过', 'table', 6, { cx: 250, cy: 150, z: 1.15 }],
  ['有一百五十个人', 'table', 7, { cx: 90, cy: 150, z: 1.0 }],
  ['管家来问他', 'tableB', 7, { cx: 306, cy: 168, z: 1.8, ask: 1 }],
  ['尼希米看着门外', 'door', 8, { cx: 200, cy: 150, z: 1.12 }],
  ['也许就趁机买田了', 'top', 7, { cx: 150, cy: 120, z: 1.1 }],
  ['锤子声又响起来了', 'late', 7, { cx: 130, cy: 145, z: 1.1 }],
  ['他弯下腰', 'late', 7, { cx: 170, cy: 176, z: 1.9, lift: 1 }],
  ['也有人在听这锤子声', 'hillsN', 7, { cx: 280, cy: 150, z: 1.1, fist: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = nehemiahStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, oil } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.05; last[id] = x; return go ? x * 0.13 : null; };
  const wrap = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7;
  const CL = ['#a8705a', '#6f8f9a', '#c9a468', '#8a7a9a', '#7f9a6a', '#b98a4a', '#5f7f8f', '#c98a8a'], WR = ['#e6d8b4', '#d8d2c0', '#efe3cc', '#c9d4d8', '#dcb0ba', '#cfdcc0'];
  /** 远处或背对着我们的一个人：袍子和头巾。up 举手，bow 伏下去 */
  const mini = (x, y, k, n, up = 0, bow = 0) => put(x, y, k, () => { const c = CL[((n % 8) + 8) % 8], w = WR[((n * 5 % 6) + 6) % 6]; if (bow > 0.5) { oval(0, -13, 22, 14, c); oval(19, -8, 9, 8, w); return; } const h = lerp(62, 40, bow); if (up > 0.02) for (const e of [-1, 1]) { limb([[e * 10, -h + 4], [e * 17, -h - 16 * up], [e * 14, -h - 36 * up]], c, 7); oval(e * 14, -h - 39 * up, 4, 4.4, '#a26a44'); } poly([[-11, -h], [11, -h], [17, 0], [-17, 0]], c); oval(0, -h + 1, 12, 7, c); limb([[4, -h + 8], [7, -4]], 'rgba(40,24,34,.16)', 4); oval(0, -h - 13, 10.5, 12, w); poly([[-10, -h - 12], [10, -h - 12], [12, -h + 6], [-12, -h + 6]], w); });
  /** 搬石头的人：背压弯，石头在背上 */
  const carrier = (who, x, y, now, k = 1, face = 1, go = 1) => { person(who, x, y, { k, face, lean: 0.62, step: go ? now * 5 + x * 0.02 : null, h1: [6, -78], h2: [2, -76] }); J.stone(x + face * 2 * k, y - 80 * k, 1.35 * k); };
  /** 一堆人的背影，前后几排 */
  const back = (now, x0, x1, y, k, seed = 0, step = 27, o = {}) => { for (let x = x0, n = seed; x <= x1; x += step * k, n++) mini(x + RN[(n * 7) % 500] * 8, y + RN[(n * 3) % 500] * 6 + Math.sin(now * 1.1 + n) * 0.6, k * (0.94 + RN[n % 500] * 0.12), n, o.up ?? 0, o.bow ?? 0); };
  const cup = (x, y, k = 1, c = '#c07a45') => put(x, y, k, () => { poly([[-5, -10], [5, -10], [3.4, 0], [-3.4, 0]], c); limb([[-5, -10], [5, -10]], '#f0cf9a', 1.6); });
  /** 山头上看着城的几个仇敌；build 城墙修了几成 */
  const hillView = ({ now, p }, time = 'day', build = 0.5) => { const v = cam(p, now), t = J.tone(time); J.backdrop(v, now, time, 'out', 176); lens(v, 0.6, () => { J.ground(time, 176, '#b9a47c'); poly([[-60, 216], [0, 176], [300, 176], [380, 216]], t('#c9b288')); J.city(v, 0.6, 184, { time, ruin: 0.2, u: 0.42, temple: 0 }); J.run(v, 0.6, { foot: 200, u: 0.34, build, time, x0: -30, x1: 330 }); }); lens(v, 1, () => { poly([[-1700, 330], [60, 300], [190, 246], [300, 226], [420, 220], [2000, 200], [2000, 1200], [-1700, 1200]], t('#8f8158')); poly([[60, 300], [190, 246], [300, 226], [420, 220], [2000, 200], [2000, 214], [420, 234], [300, 242], [190, 264]], t('#a69668')); S.rock(232, 252, 0.9, t('#a08a6c'), t('#836f58')); const aw = p.away ?? 0; [['sanballat', 300, 238, 0], ['tobiah', 344, 236, 1], ['geshem', 388, 234, 2]].forEach(([w, x, y, n]) => { const q = cl(aw * 1.5 - (2 - n) * 0.25), X = x + q * 90; person(w, X, y, { face: aw > 0.12 + (2 - n) * 0.17 ? 1 : -1, nod: q > 0.05 ? 0.3 : 0.02, step: gait('h' + w, X), h1: q > 0.05 ? null : n === 0 && p.fist ? [14, -58] : n === 1 ? [13, -56] : null, breath: br(now, n) }); }); }); J.night(time); };
  const sherd = (x, y, k, n) => put(x, y, k, () => { poly([[-9, 2], [-7, -6], [2, -8], [9, -3], [6, 5], [-3, 6]], ['#c9845a', '#b8734a', '#d99a6c'][n % 3]); for (let r = 0; r < 3; r++) limb([[-5, -3 + r * 2.8], [3 - (n + r) % 3, -3.6 + r * 2.8]], 'rgba(40,24,28,.75)', 1); }, RN[n % 500] * 1.4 - 0.7);
  const sack = (x, y, k = 1, thin = 0) => put(x, y, k, () => { oval(0, -9, 12, lerp(11, 6, thin), '#c9a468'); poly([[-4, -16], [-7, -23], [7, -23], [4, -16]], '#c9a468'); limb([[-5, -16], [5, -16]], '#7a4a34', 2.4); });
  const mason = (who, x, y, now, w, n) => { const q = Math.sin(now * 6 + n * 2) * w; person(who, x, y, { h1: [24, -62 + q * 13], h2: [15, -52], lean: 0.1 }); J.hammer(x + 24, y - 62 + q * 13, 0.7 + q * 0.5); };

  /** 城墙里面，修到一半；百姓从右边来 */
  const wall = ({ now, p }) => {
    const v = cam(p, now); J.wall(v, now, { view: 'in', build: 0.5, gate: 'frame', scaffold: 1 });
    lens(v, 1, () => {
      mason('mason', 26, 190, now, p.work, 0); mason('mason2', 84, 190, now, p.work, 1); mason('youth2', -216, 190, now, p.work, 2); J.pile(-20, 246, 60, 22, undefined, 5); J.basket(58, 250, 0.9);
      const c = p.crowd, X = (x) => x + (1 - c) * 320;
      if (c > 0.01) { back(now, X(292), X(470), 234, 0.92, 3); for (const [w, x, y] of [['woman2', 336, 242], ['elder', 372, 243], ['woman', 406, 240], ['mason', 440, 244]]) person(w, X(x), y, { face: -1, step: gait(w, X(x)), nod: 0.1, h1: [14, -54], h2: [9, -52], breath: br(now, x) });
        const s = p.sack; person('man', X(292), 244, { face: -1, step: gait('m', X(292)), h1: [26, lerp(-52, -60, s)], h2: [20, lerp(-48, -54, s)], nod: 0.16 * s, breath: br(now) }); put(X(292) - 27, 244 - lerp(46, 50, s), 1, () => sack(0, 14, 0.9, 1), s * 2.7); if (s > 0.5) for (let n = 0; n < 6; n++) { const u = wrap(now * 0.35 + n / 6); if (n < 3) oval(262 + n * 4, 190 + u * 56, 1.7, 2.4, '#e6bd58'); oval(256 + n * 5, 247 + (n % 2) * 2, 2.4, 1.5, '#e6bd58'); }
        const r = p.reach; person('mother', X(236), 246, { face: -1, step: gait('mo', X(236)), nod: 0.1 + 0.16 * r, h1: r > 0.02 ? [lerp(12, 25, r), lerp(-54, -36, r) + Math.sin(now * 1.6) * 1.5 * r] : [15, -60 + Math.sin(now * 2) * 2], h2: r > 0.02 ? [-4, -50] : [10, -52], breath: br(now, 3) }); }
      person('nehemiah', p.nx, 244, { h1: p.hand > 0.02 ? [lerp(6, -5, p.hand), lerp(-40, -50, p.hand)] : null, breath: br(now, 5), nod: 0.05 }); J.scabbard(p.nx - 3, 244 - 45, 1); if (p.hand > 0.3) oval(p.nx - 7, 244 - 53, 4.4, 4.2, '#a56b45');
    });
  };
  /** 大会：借的在左，放债的在右 */
  const meet = ({ now, p }) => {
    const v = cam(p, now), f = p.fill; J.plaza(v, now, { build: 0.55, gate: 'frame' });
    lens(v, 1, () => {
      const L = (x) => x - (1 - f) * 360, R = (x) => x + (1 - f) * 360, up = p.up;
      back(now, L(-300), L(104), 226, 0.86, 2, 27, { up }); back(now, R(300), R(700), 226, 0.86, 40, 27, { up });
      if (p.priest > 0.01) { const x = lerp(-60, 150, p.priest); person('priestj', x, 238, { step: gait('pr', x), h1: [18, -76], h2: [12, -70], breath: br(now) }); person('levite', x - 32, 240, { step: gait('le', x), breath: br(now, 1) }); }
      const H2 = up > 0.02 ? { h1: [12, lerp(-50, -118, up)], h2: [2, lerp(-48, -116, up)] } : null;
      if (p.priest < 0.02) person('hanani', 128, 240, { nod: p.talk > 0.5 ? -0.1 : 0.05, breath: br(now, 4), ...H2 });
      for (const [w, x, y] of [['mason2', -44, 240], ['woman2', -12, 244], ['elder', 20, 242], ['man', 52, 244], ['mother', 84, 246]]) person(w, L(x), y, { step: gait('l' + w, L(x)), h1: [13, -53], h2: [9, -50], breath: br(now, x), ...H2 });
      const give = (n) => cl(p.give - n), G = [['official', 330, 240, 0], ['noble2', 366, 244, 1], ['noble3', 400, 242, 2], ['nobleman', 434, 245, 3], ['official', 468, 241, 4]];
      for (const [w, x, y, n] of G) { const q = n < 2 ? ramp(give(n), 0, 0.7) : 0, X = R(lerp(x, 288 + n * 26, q)), d = n < 2 ? ramp(give(n), 0.7, 1) : 0; person(w, X, y, { face: -1, step: gait('r' + x, X), nod: 0.16 + (n === 0 && p.talk < 0.1 ? 0.06 * Math.sin(now * 1.2) : 0), h1: q > 0.05 && d < 1 ? [24, -52] : n === 0 ? [12, -72 + 6 * Math.sin(now * 0.9)] : [8, -46], breath: br(now, x), ...H2 }); if (n < 2 && q > 0.05 && d < 0.98) for (let m = 0; m < 4; m++) sherd(X - 24 + (m % 2) * 7, y - 54 - (m >> 1) * 5 + d * 40, 0.7, m + n * 4); }
      const b = p.basket; if (b > 0.01) { const y = lerp(206, 252, ramp(b, 0.6, 1)); put(254, y, 1, () => { for (let n = 0; n < 9 + Math.floor(cl(p.give / 2) * 7); n++) sherd(-13 + (n % 5) * 6.6, -21 - Math.floor(n / 5) * 6, 0.85, n + 3); poly([[-20, -20], [20, -20], [15, 0], [-15, 0]], '#c39a5c'); for (const w of [-14, -7]) limb([[-18 - w * 0.1, w], [18 + w * 0.1, w]], '#94703c', 1.8); limb([[-21, -20], [21, -20]], '#94703c', 3.4); }); }
      const lp = p.lap, x = p.nx, carry = b > 0.01 && b < 0.95, face = p.nf >= 0 ? 1 : -1; const shake = lp > 0.6 ? Math.sin(now * 14) * 3 * (1 - lp) * 2.5 : 0;
      person('nehemiah', x, 246, { face, step: gait('neh', x), lean: carry ? 0.18 : 0, nod: lp > 0.8 ? 0.2 : 0.02, h1: carry ? [40, lerp(-62, -42, ramp(b, 0.6, 1))] : lp > 0.02 ? [lerp(24, 20, lp), lerp(-58, -44, lp) + shake] : p.talk > 0.02 ? [lerp(8, 30, p.talk), lerp(-42, -68, p.talk) + Math.sin(now * 2) * 2] : up > 0.02 ? null : [7, -40], h2: carry ? [34, -52] : lp > 0.02 ? [lerp(16, 14, lp), lerp(-56, -44, lp)] : null, breath: br(now, 9) });
      if (lp > 0.02) put(x, 246, 1, () => { const d = ramp(lp, 0.6, 1); poly([[3, -52], [lerp(26, 22, d), lerp(-60, -44, d) + shake], [lerp(28, 21, d), lerp(-46, -14, d) + shake], [lerp(10, 8, d), lerp(-36, -12, d)]], '#4a93a4'); limb([[lerp(26, 22, d), lerp(-60, -44, d) + shake], [lerp(28, 21, d), lerp(-46, -14, d) + shake], [lerp(10, 8, d), lerp(-36, -12, d)]], '#e9c27a', 2); oval(lerp(24, 20, lp), lerp(-58, -44, lp) + shake, 4, 4, '#a56b45'); if (lp > 0.25) for (let n = 0; n < 9; n++) { const y = lerp(-46, 2 + (n % 3) * 3, cl(ramp(lp, 0.3, 0.95) * 1.5 - n * 0.05)); (n % 3 ? oval(16 + ((n * 11) % 34), y, 2.4, 2, '#e6bd58') : box(14 + ((n * 11) % 34), y - 3, 6, 5, '#d5dde2', 1)); } }, 0, face);
    });
  };
  /** 长桌：客人坐在桌子后面 */
  const table = ({ now, p }) => {
    const v = cam(p, now); J.room(v, now, { time: 'day', build: 1, table: 0, open: 1, lamp: 0 });
    lens(v, 1, () => {
      const G = ['man', 'official', 'elder', 'trader', 'mason2', 'nobleman', 'levite', 'man2', 'noble3', 'brother']; G.forEach((w, n) => { const x = -190 + n * 47, eat = Math.max(0, Math.sin(now * 0.9 + n * 1.7)); person(w, x, 232, { k: 0.96, face: n % 2 ? -1 : 1, sit: 1, seat: 26, h1: [22, -40 - eat * 26], h2: [16, -40], breath: br(now, n) }); });
      box(-230, 204, 520, 9, '#a8744a', 2); box(-230, 211, 520, 5, '#7d5533'); for (let x = -220; x < 290; x += 84) limb([[x, 214], [x, 246]], '#7d5533', 7);
      for (const x of [-140, 30, 196]) { oval(x, 202, 30, 5, '#e6d3a8'); oval(x - 6, 195, 18, 8, '#a8603a'); oval(x + 10, 196, 9, 6, '#b8734a'); limb([[x + 14, 194], [x + 26, 189]], '#f0e2c4', 3); } for (const x of [-92, 84, 246]) { oval(x, 202, 17, 3.6, '#c98a5a'); for (const u of [-7, 0, 7]) oval(x + u, 198 - (u ? 0 : 3), 5, 4.4, '#e0b478'); } for (const x of [-54, 122]) S.jar(x, 205, 0.9); for (const x of [-180, -110, -8, 62, 150, 222, 270]) cup(x, 204, 0.9);
      person('nehemiah', 316, 240, { face: p.ask > 0.5 ? 1 : -1, sit: 1, seat: 28, h1: [22, -42], h2: [17, -40], nod: 0.08 * p.ask, breath: br(now, 9) }); box(298, 212, 38, 6, '#8a5a34', 2); for (const u of [302, 332]) limb([[u, 216], [u, 244]], '#754c2e', 4);
      const x = lerp(430, 364, p.ask); if (p.ask > 0.01) { person('youth2', x, 243, { face: -1, step: gait('st', x), nod: 0.16, h1: [20, -60], h2: [16, -56] }); put(x - 20, 243 - 64, 1, () => { sherd(0, 0, 1.5, 2); }); }
    });
  };
  const nightWall = ({ now, p }, busy) => {
    const v = cam(p, now); J.wall(v, now, { view: 'in', time: 'night', build: 0.55, gate: 'frame', scaffold: 1 });
    if (busy) { const L = p.lift; lens(v, 1, () => { J.night('night'); mason('mason', 26, 190, now, 1, 0); mason('mason2', 84, 190, now, 1, 1); for (const [x, y] of [[-40, 240], [136, 236], [312, 240]]) J.torch(x, y, now, 62); carrier('porter', -90, 246, now, 1, 1, 0); glow(170, 180, 150, 0.35); person('nehemiah', 176, 246, { lean: lerp(0, 0.95, Math.sin(Math.PI * cl(L * 0.72))) + 0.1 * L, nod: L < 0.05 ? -0.28 : 0.1, h1: L > 0.05 ? [30, lerp(-8, -46, ramp(L, 0.4, 1))] : [8, -44], h2: L > 0.05 ? [24, lerp(-8, -44, ramp(L, 0.4, 1))] : null, breath: br(now) }); J.stone(208, L > 0.05 ? 246 - lerp(0, 40, ramp(L, 0.4, 1)) : 246, 1.1); for (const x of [240, 270]) J.stone(x, 250, 1); }); return; }
    lens(v, 1, () => { for (const [x, f] of [[-160, -1], [60, 1]]) { const y = J.topAt(x, 0.55); person('youth', x, y, { face: f, k: 0.95, h1: [14, -58] }); J.spear(x + f * 14, y - 58, 104); } });
    J.night('night');
    lens(v, 1, () => { const t = p.touch; person('nehemiah', p.nx, 246, { step: gait('n', p.nx), h1: t > 0.02 ? [lerp(16, 32, t), lerp(-60, -72, t)] : [18, -62], h2: t > 0.02 ? [-10, -58] : null, nod: 0.12 + 0.1 * t, breath: br(now) }); if (t > 0.3) { fade(ramp(t, 0.3, 0.8), () => { J.stone(p.nx + 40, 246 - 58, 1.3); J.stone(p.nx + 44, 246 - 36, 1.4, '#cdb48a', '#ab9068'); J.stone(p.nx + 40, 246 - 14, 1.4, '#c2a981', '#a08660'); oval(p.nx + 31, 246 - 72, 4.6, 4, '#a56b45'); }); J.torch(p.nx - 12, 246 - 56, now, 30); } else J.torch(p.nx + 18, 246 - 60, now, 30); });
  };

  return {
    wall, ask: wall, angry: wall, meet, meetB: meet, meetC: meet, table, tableB: table,
    night: (o) => nightWall(o, 0), late: (o) => nightWall(o, 1), hills: (o) => hillView(o, 'day', 0.5), hillsN: (o) => hillView(o, 'night', 0.6),
    out({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'out', build: 0.5, gate: 'frame' }); lens(v, 1, () => { for (const x of [-130, 60, 420]) { const y = J.topAt(x, 0.5); person('youth', x, y, { face: x > 200 ? 1 : -1, k: 0.95, h1: [14, -58] }); J.spear(x + (x > 200 ? 14 : -14), y - 58, 104); } S.dust(262, now, 0.14); S.bush(120, 272, 0.7, '#8a8f5a'); }); },
    /** 把田押出去：旱过的地，递出封好的契 */
    field({ now, p }) { const v = cam(p, now); S.sky('noon', v, now, { sun: [300, 20, 16], hills: ['#c0a888', '#ab9068'] }); lens(v, 0.8, () => { S.flat(196, '#c9a86e'); S.house(330, 206, 0.9); }); lens(v, 1, () => { S.flat(222, '#b8945c'); S.wheat(-500, 120, 236, 34, now); S.wheat(300, 900, 236, 30, now); for (let n = 0; n < 14; n++) limb([[-60 + n * 40, 262 + (n % 3) * 6], [-46 + n * 40, 268 + (n % 2) * 8], [-36 + n * 40, 264]], 'rgba(90,60,40,.4)', 2); const q = p.sold; person('man', 168, 250, { h1: [30, -56], h2: [6, -42], nod: 0.24, breath: br(now) }); person('noble2', 250, 250, { face: -1, h1: [lerp(16, 34, q), lerp(-46, -58, q)], breath: br(now, 2) }); J.letter(lerp(198, 214, q), 250 - 58, 0.9, 0, 0.3); person('girl', 134, 254, { k: 0.62, h1: [20, -58] }); }); },
    tax({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'day', ruin: 0.3 }); lens(v, 1, () => { box(176, 200, 92, 8, '#9a6a42', 2); for (const u of [184, 260]) limb([[u, 206], [u, 244]], '#754c2e', 5); limb([[236, 200], [236, 158]], '#8a5a34', 3); const q = Math.sin(now * 1.2) * 2 * (1 - p.pay) + 5 * p.pay; limb([[212, 160 + q], [260, 160 - q]], '#e0a040', 3); for (const [x, y] of [[212, 160 + q], [260, 160 - q]]) { for (const e of [-9, 9]) limb([[x, y], [x + e, y + 24]], '#c9a26a', 1.2); poly([[x - 12, y + 24], [x + 12, y + 24], [x + 6, y + 30], [x - 6, y + 30]], '#e0a040'); } for (let n = 0; n < 4; n++) box(204 + n * 4, 180 + q - (n % 2) * 4, 5, 4, '#dfe6ea', 1); oval(260, 181 - q, 6, 5, '#6a6a72'); person('man2', 146, 246, { h1: [38, lerp(-74, -66, p.pay)], h2: [8, -44], nod: 0.2, breath: br(now) }); for (let n = 0; n < 2; n++) box(182 + n * 5, lerp(174, 178, p.pay) - n * 3, 5, 4, '#dfe6ea', 1); person('horseman', 304, 246, { face: -1, h1: [22, -52], breath: br(now, 2) }); S.jar(330, 250, 0.9); }); },
    /** 女儿跟着人走了：只画背影和一扇门 */
    taken({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'dusk', ruin: 0.2, lit: 0.6 }); lens(v, 1, () => { const q = p.go, x = lerp(150, 322, q); person('club', x + 34, 240, { step: gait('sv', x), h1: [8, -42] }); person('girl', x, 244, { k: 0.66, step: gait('gl', x), nod: 0.24 }); person('mother', 70, 246, { h1: [lerp(24, 34, q), lerp(-52, -64, q)], breath: br(now), lean: 0.1 * q }); person('man', 38, 247, { nod: 0.4, breath: br(now, 2) }); }); J.night('dusk'); },
    slope({ now, p }) { const v = cam(p, now), t = J.tone('dusk'); J.backdrop(v, now, 'dusk', 'out', 190); lens(v, 1, () => { poly([[-1700, 240], [-60, 214], [100, 160], [230, 118], [420, 104], [2000, 90], [2000, 1200], [-1700, 1200]], t('#b59a70')); const big = (x, y, k) => put(x, y, k, () => { box(-62, -74, 124, 80, t('#ead3a6')); box(26, -74, 36, 80, t('#c9ad7e')); box(-70, -84, 140, 12, t('#b0905f'), 1); for (const u of [-46, -2]) { box(u, -58, 32, 30, '#ffcf82', 2); g.save(); g.beginPath(); g.rect(u, -58, 32, 30); g.clip(); oval(u + 10, -42, 4, 5, '#5c3a40'); box(u + 4, -38, 12, 14, '#5c3a40', 3); limb([[u + 14, -35], [u + 21, -41 + Math.sin(now + u) * 2]], '#5c3a40', 3); oval(u + 22, -44 + Math.sin(now + u) * 2, 2, 2.6, '#8a4a34'); g.restore(); limb([[u + 0, -28], [u + 32, -28]], t('#8a6440'), 3); } box(34, -34, 20, 40, t('#6d4a34'), 1); glow(-10, -40, 110, 0.35); }); big(300, 122, 1); big(146, 152, 0.74); big(470, 114, 0.86); for (let n = 0; n < 6; n++) limb([[196 + n * 10 - (n % 2) * 22, 250 - n * 22], [192 + n * 12 + (n % 2) * 16, 232 - n * 20]], t('#d8c09a'), 9 - n); back(now, -160, 480, 272, 1.05, 11, 31); }); J.night('dusk'); },
    nobles({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'day', ruin: 0.25 }); lens(v, 1, () => { for (const [w, x, y, h] of [['nobleman', 262, 240, [10, -58]], ['noble2', 300, 244, [8, -44]], ['official', 338, 240, [14, -54]], ['noble3', 374, 244, [8, -42]]]) person(w, x, y, { face: x === 300 ? 1 : -1, h1: h, nod: 0.08, breath: br(now, x) }); person('nehemiah', p.nx, 246, { step: gait('n', p.nx), h1: p.nx > 126 ? [34, -74 + Math.sin(now * 2.4) * 3] : null, lean: p.nx > 126 ? 0.08 : 0, breath: br(now) }); }); },
    /** 从前赎人回来的那一天 */
    freed({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { hills: ['#a9a08c', '#96886e'] }); lens(v, 0.8, () => { S.flat(206, '#c9b080'); S.palm(-20, 212, 0.9, now); S.tent(360, 212, 0.8); S.camel(70, 212, 0.8, now, { load: 1 }); }); lens(v, 1, () => { S.flat(226, '#d2b88a'); const q = p.loose; person('trader', 336, 244, { face: -1, h1: [20, -52], h2: [15, -50], breath: br(now) }); for (let n = 0; n < 5; n++) box(312 + (n % 3) * 5, 187 - (n > 2 ? 4 : 0), 5, 4, '#dfe6ea', 1); person('lost', 250, 246, { face: -1, h1: [lerp(22, 30, q), lerp(-46, -72, q)], h2: [lerp(20, 26, q), lerp(-45, -66, q)], nod: lerp(0.36, 0, q), breath: br(now, 1) }); if (q < 0.55) for (let n = 0; n < 3; n++) limb([[224, 194 + n * 4], [234, 197 + n * 4]], '#a8844f', 3); const d = ramp(q, 0.4, 0.9); g.beginPath(); g.moveTo(228 - 8 * d, lerp(202, 247, d)); g.quadraticCurveTo(238, lerp(226, 238, d), 246 + 8 * d, lerp(214, 248, d)); g.strokeStyle = '#a8844f'; g.lineWidth = 3.4; g.lineCap = 'round'; g.stroke(); person('nehemiah', 192, 246, { h1: [lerp(30, 34, q), lerp(-46, -70, q)], h2: [24, -48], nod: 0.12, breath: br(now, 2) }); person('mother', 150, 248, { h1: [15, -86], h2: [11, -84], nod: 0.3, breath: br(now, 3) }); person('elder', 116, 246, { h1: [22, -62], breath: br(now, 4) }); }); },
    vines({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [330, 128, 16], hills: ['#8a5a74', '#6f4a66'] }); lens(v, 0.7, () => { S.flat(200, '#a88a5a'); }); lens(v, 1, () => { S.flat(222, '#b08a58'); const vine = (x, y, k, n) => put(x, y, k, () => { limb([[0, 0], [2, -30], [-2, -52]], '#6b4a34', 4); limb([[-24, -50], [24, -50]], '#8a6440', 3); for (const u of [-20, -7, 7, 20]) oval(u, -50 + Math.sin(now * 0.8 + u + n) * 0.8 - (Math.abs(u) < 10 ? 6 : 0), 12, 10, u > 0 ? '#5f7f4a' : '#6f8f55'); for (const u of [-14, 5, 19]) for (let m = 0; m < 6; m++) oval(u + ((m % 3) - 1) * 4 * (m < 3 ? 1 : 0.5), -40 + Math.floor(m / 3) * 5, 2.8, 2.9, m % 2 ? '#6a3f6f' : '#7f4f82'); }); for (let n = 0; n < 9; n++) vine(178 + n * 58, 226, 0.86, n); for (let n = 0; n < 8; n++) vine(204 + n * 66, 256, 1.08, n + 4);
      for (let x = -400; x < 100; x += 22) { box(x, 214, 18, 26, x % 44 ? '#a08a74' : '#8f7a66', 4); } for (let x = 164; x < 900; x += 22) if (x < 176) box(x, 214, 16, 28, '#a08a74', 4); limb([[104, 246], [104, 172]], '#754c2e', 7); limb([[160, 246], [160, 172]], '#754c2e', 7); const w = lerp(52, 12, p.open); for (let n = 0; n < 4; n++) limb([[158 - (w * n) / 3, 186 + n * p.open], [158 - (w * n) / 3, 240 + n * 1.6 * p.open]], '#a8784a', 5); for (const y of [194, 230]) limb([[158, y], [158 - w, y + 3 * p.open]], '#8a5a34', 4); const x = p.wx, r = ramp(p.open, 0.8, 1), N = ramp(p.gx, 0, 60), gs = gait('gv', p.gx); person('girl', p.gx, 250, { k: 0.66, step: gs === null ? null : now * 11, lean: gs === null ? 0 : 0.2, h1: [lerp(24, 15, N), -61], nod: -0.2, breath: br(now, 2) }); person('mother', x, 248, { nod: 0.22 * N, face: r > 0.5 ? -1 : 1, step: gait('mv', x), h1: r > 0.5 ? [lerp(13, 24, N), lerp(-84, -40, N)] : [lerp(10, 32, ramp(p.open, 0.2, 0.7)), -56], breath: br(now) }); }); J.night('dusk'); },
    oldgov({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'day', ruin: 0.75 }); lens(v, 1, () => { poly([[254, 250], [380, 250], [372, 226], [262, 226]], '#7a3436'); box(300, 196, 44, 8, '#8a5a34', 2); limb([[340, 226], [344, 148]], '#8a5a34', 7); for (const u of [304, 338]) limb([[u, 200], [u, 228]], '#754c2e', 5); person('oldgov', 322, 228, { face: -1, sit: 1, seat: 28, h1: [28, -52], breath: br(now) }); for (let n = 0; n < 4; n++) S.jar(262 + n * 13, 250 - (n % 2) * 4, 0.7); for (const [w, x, n] of [['man', 176, 0], ['woman', 132, 1], ['elder', 90, 2], ['mason2', 50, 3]]) { const X = x + 26 * p.give; person(w, X, 246, { nod: 0.32, lean: 0.12, step: gait('o' + w, X), h1: [22, -48], h2: [18, -46], breath: br(now, n) }); n % 2 ? sack(X + 23, 212, 0.9) : S.jar(X + 23, 212, 0.62); } person('club', 236, 242, { face: -1, h1: [18, -78 + Math.sin(now * 1.6) * 4], breath: br(now, 2) }); limb([[218, 172 + Math.sin(now * 1.6) * 4], [206, 126 + Math.sin(now * 1.6) * 6]], '#6b4530', 5); }); },
    /** 从门里看出去：搬石头的人一个接一个 */
    door({ now, p }) { const v = cam(p, now); J.street(v, now, { time: 'day', ruin: 0.3 }); lens(v, 1, () => { for (let n = 0; n < 6; n++) { const x = -120 + wrap(n / 6 + now * 0.025) * 660; carrier(['porter', 'mason', 'porter2'][n % 3], x, 242 + (n % 2) * 4, now, 0.98, 1); } }); box(-1700, -900, 1766, 2400, '#4a342c'); box(334, -900, 1700, 2400, '#4a342c'); box(-1700, -900, 3800, 926, '#4a342c'); box(58, 26, 9, 900, '#6d4a34'); box(333, 26, 9, 900, '#6d4a34'); box(58, 18, 284, 9, '#6d4a34'); box(-1700, 266, 3800, 900, '#3a2824'); person('nehemiah', 104, 352, { k: 1.75, breath: br(now), nod: 0.1, h1: [8, -46] }); },
    top({ now, p }) { const v = cam(p, now); J.wall(v, now, { view: 'in', build: 0.72, gate: 'frame', scaffold: 1 }); lens(v, 1, () => { mason('mason', 90, 142, now, 1, 0); person('nehemiah', 30, 142, { lean: 0.5, h1: [30, -30], h2: [25, -28], breath: br(now) }); J.stone(62, 142 - 22, 1.1); person('youth', -236, 142, { h1: [20, -50], h2: [15, -48] }); J.basket(-214, 100, 0.8); for (let n = 0; n < 4; n++) carrier(n % 2 ? 'youth' : 'youth2', -150 + wrap(n / 4 + now * 0.02) * 460, 246, now, 1, 1); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
