// 《加拉太书》第 2 章，「讲成故事」的写法：带一个没受割礼的人进耶路撒冷，握过的右手；安提阿那张长桌，空出来的位子，当着众人说的一句话。
// 人物长相在 bible-stage.js 与 acts-stage.js。p 里的 cx、cy、z 是镜头；cast 是这一刻在场的人，上一刻也在的人自己走过去。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, travels } from './acts-stage.js';

const V = (c, d, s, more) => ({ top: c, cloth: c, shade: d, sash: s, ...more });
const MORE = {
  ...ACTS_FOLK,
  titus: { ...FOLK.john, ...V('#e6dcc8', '#bfb39a', '#c0562f', { hair: '#7a4326', skin: '#bd8560' }) },
  scribe: { ...FOLK.john, ...V('#7f93a8', '#5f7186', '#e2c88f', { hair: '#3a2a22' }) },
  greek: { ...FOLK.man2, ...V('#d39a4a', '#a97632', '#7a3f5a', { wrap: 0, band: 0, hair: '#4a2f20', beard: undefined }) },
  jew1: { ...FOLK.man, ...V('#7a7458', '#5c5742', '#efe6d2', { wrap: '#d8ccb0', band: '#5c5742', beard: '#4a3a30' }) }, jew2: { ...FOLK.elder, ...V('#8a6a78', '#6a4f5b', '#e0c07a', { wrap: '#e6dcd0', band: '#6a4f5b' }) },
  other1: { ...FOLK.elder, ...V('#4f5a70', '#3a4356', '#d9c08a', { wrap: '#efe6d2', band: '#4f5a70', beard: '#6a625c' }) }, other2: { ...FOLK.man, ...V('#6f4a4a', '#553636', '#d9c08a', { wrap: '#e2d6bc', band: '#553636', beard: '#2a1c1a' }) },
  gala: { ...FOLK.man, ...V('#a8643f', '#82492c', '#e9dcc0', { hair: '#6a4a34', beard: '#6a4a34' }) }, gala2: { ...FOLK.man2, ...V('#6f8a5a', '#546b43', '#f0d9a0', { wrap: 0, band: 0, hair: '#5a4030' }) }, galaw: { ...FOLK.woman, ...V('#c08a4a', '#976833', '#f1ead8', { wrap: '#f0dcb4', band: '#976833' }) },
};
const fl = (w, x, f = 1, o = {}) => ({ w, x, y: 246, f, on: 'floor', ...o });
const st = (w, x, f = 1, o = {}) => ({ w, x, y: 243, f, ...o });
const W = (o = {}) => ({ w: 'scribe', x: 300, y: 243, f: -1, on: 'stool', h1: [36, -42], h2: [28, -38], nod: 0.3, ...o });
// 安提阿的长桌：人坐在桌子后面
const at = (w, x, f = 1, o = {}) => ({ w, x, y: 244, f, on: 'stool', h1: [22, -52], h2: [16, -50], ...o });
const PE = at('peter', 104), BA = at('barnabas', 240, -1), J1 = at('jew1', 286, -1), PA = at('paul', 196);
const GR = [at('romanj', 14), at('citywoman', 58), at('greek', 150, -1), at('parthian', 330, -1)];
const VIS = [st('other1', 438, -1), st('other2', 474, -1)];
// 后来：另一张桌子在右边
const FAR = [at('other1', 602, -1), at('other2', 562, -1), at('peter', 440), at('jew1', 522)];
const HALL = [fl('john', 40), fl('peter', 80), fl('jbrother', 300, -1), fl('elder', 340, -1)];

const L0 = { cx: 200, cy: 138, z: 1 };
const START = {
  study: { ...L0, lamp: 1, dawn: 0 }, study2: { ...L0, lamp: 1, dawn: 0 }, shadow: { ...L0, lamp: 1, dawn: 0 }, studyEnd: { ...L0, lamp: 0.5, dawn: 1 }, inside: { ...L0, lamp: 1, dawn: 0, on: 0 },
  trek: { ...L0, z: 0.85 }, bring: { ...L0 }, arrive: { ...L0, z: 0.85 }, hall: { ...L0, z: 0.85 }, hallLate: { ...L0 }, leave: { ...L0 }, pillars: { ...L0, z: 0.8 }, two: { ...L0, z: 0.85 }, hands: { ...L0, z: 0.9 }, bind: { ...L0 }, poor: { ...L0 },
  table: { ...L0, z: 0.85 }, days: { ...L0 }, gap: { ...L0, z: 0.9 }, fire: { ...L0, z: 0.9 }, split: { ...L0, cx: 290, z: 0.7 }, splitB: { ...L0, cx: 290, z: 0.75 }, splitC: { ...L0, cx: 380, z: 1 }, paths: { ...L0, z: 0.85 },
  wall: { ...L0 }, law: { ...L0 }, hill: { ...L0, z: 0.8 }, far: { ...L0, z: 0.85 },
};
export const BEATS = chain(START, [
  ['写字的人接着往下写', 'study', 6, { cx: 236, cy: 160, z: 1.35, cast: [st('paul', 176, 1, { h1: [32, -64], talk: 1 }), W()] }],
  ['是巴拿巴领着他进的门', 'bring', 8, { cx: 200, cy: 156, z: 1.4 }],
  ['另一个叫提多，是希腊人', 'trek', 7, { cx: 206, cy: 156, z: 1.5, cast: [st('paul', 212, 1, { walk: 0, pack: 1 }), st('barnabas', 256, 1, { walk: 1.1, pack: 1 }), st('titus', 160, 1, { walk: 2.2, pack: 1 })] }],
  ['他把提多带去了', 'arrive', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['他私下去见带头的几位', 'hall', 7, { cx: 190, cy: 152, z: 1.2, cast: [...HALL, st('paul', 176, -1, { h1: [32, -70], talk: 1 }), fl('barnabas', 224, -1), fl('titus', 260, -1)] }],
  ['溜进来窥探我们', 'hallLate', 7, { cx: 300, cy: 150, z: 1.5, cast: [...HALL, st('titus', 216, -1), st('other1', 326, -1, { from: 470, y: 238 }), st('other2', 366, -1, { from: 510, y: 238 })] }],
  ['提多站在屋子当中', 'hallLate', 8, { cx: 206, cy: 146, z: 1.15, cast: [...HALL, st('titus', 200, 1, { nod: 0.3 }), st('other1', 262, -1, { y: 240, h1: [32, -70], talk: 1 }), st('other2', 376, -1, { y: 238, h1: [30, -72], talk: 1 })] }],
  ['保罗站到了他旁边', 'hallLate', 7, { cx: 206, cy: 146, z: 2, cast: [...HALL, st('titus', 186, 1, { nod: 0.05 }), st('paul', 218, 1, { from: 120, h1: [24, -66] }), st('other1', 278, -1, { y: 240, h1: [12, -50] }), st('other2', 376, -1, { y: 238 })] }],
  ['提多怎样进的门', 'leave', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['耶路撒冷有三个人', 'pillars', 7, { cx: 200, cy: 134, z: 0.92 }],
  ['保罗不看这个', 'pillars', 7, { cx: 206, cy: 166, z: 1.7 }],
  ['在他们两个身上做工的', 'two', 8, { cx: 200, cy: 146, z: 1.02 }],
  ['向我和巴拿巴伸出右手', 'hands', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['他用这只右手捆过他们的人', 'bind', 6, { cx: 200, cy: 146, z: 1.2 }],
  ['别忘了穷人', 'poor', 7, { cx: 200, cy: 156, z: 1.35 }],
  ['彼得却在长桌边坐了下来', 'table', 8, { cx: 126, cy: 172, z: 1.75, cast: [...GR.map((a) => (a.w === 'greek' ? { ...a, h1: [30, -56], h2: [20, -54], hold: 'loaf' } : a)), { ...PE, h1: [26, -58] }, PA, BA, J1] }],
  ['他们这样一起吃了好些日子', 'days', 7, { cx: 170, cy: 150, z: 0.95, cast: [...GR.map((a) => ({ ...a, talk: 1 })), { ...PE, talk: 1 }, { ...PA, talk: 1 }, { ...BA, talk: 1 }, { ...J1, talk: 1 }] }],
  ['有一天，门口来了几个人', 'table', 7, { cx: 330, cy: 146, z: 1.15, cast: [...GR, PE, PA, { ...BA, f: 1 }, { ...J1, f: 1 }, ...VIS.map((a) => ({ ...a, from: a.x + 110 }))] }],
  ['把手里的饼放下了', 'table', 6, { cx: 112, cy: 178, z: 2.4, cast: [...GR.map((a) => ({ ...a, f: 1 })), { ...PE, h1: [22, -44], nod: 0.1 }, PA, { ...BA, f: 1 }, { ...J1, f: 1 }, ...VIS] }],
  ['长凳上，就空着那么一块', 'gap', 7, { cx: 108, cy: 170, z: 1.9, cast: [...GR.map((a) => (a.w === 'greek' ? { ...a, nod: 0.3 } : a)), { ...PA, f: -1 }, BA, J1] }],
  ['他在火堆旁边三次说不认识耶稣', 'fire', 8, { cx: 200, cy: 158, z: 1.4 }],
  ['一张桌子，变成了两张', 'split', 9, { cx: 296, cy: 146, z: 0.74, cast: [...GR, PA, { ...BA, f: 1 }, FAR[0], FAR[1], FAR[2], { ...FAR[3], from: 286 }] }],
  ['饼还剩下很多', 'split', 7, { cx: 88, cy: 172, z: 1.9, cast: [...GR.map((a) => (a.w === 'citywoman' ? { ...a, f: 1, nod: 0.1, h1: [18, -66], lean: 0.12 } : { ...a, nod: 0.22 })), PA, { ...BA, f: 1, nod: 0.3 }, ...FAR] }],
  ['巴拿巴的位子也空了', 'splitB', 7, { cx: 232, cy: 168, z: 1.8, cast: [...GR, { ...PA, h1: [18, -46] }, ...FAR, at('barnabas', 482)] }],
  ['一起走过来的', 'paths', 7, { cx: 200, cy: 146, z: 1.1, cast: [st('paul', 176, 1, { walk: 0, pack: 1, y: 241 }), st('barnabas', 222, 1, { walk: 0, pack: 1, y: 240 })] }],
  ['他没有等。事情是当着众人做的', 'splitB', 8, { cx: 330, cy: 150, z: 1.05, cast: [...GR.map((a) => ({ ...a, f: 1 })), st('paul', 392, 1, { from: 196, y: 246 }), ...FAR.map((a) => ({ ...a, f: -1 })), at('barnabas', 482, -1, { nod: 0.3 })] }],
  ['你是犹太人，尚且照外族人的样子生活', 'splitC', 9, { cx: 424, cy: 160, z: 1.95, cast: [...GR.map((a) => ({ ...a, f: 1 })), st('paul', 388, 1, { y: 246, h1: [34, -74], talk: 1, lean: 0.08 }), ...FAR.map((a) => ({ ...a, f: -1 })), at('barnabas', 482, -1, { nod: 0.4 })] }],
  ['彼得怎样回答', 'splitC', 7, { cx: 470, cy: 172, z: 2.6, cast: [...GR.map((a) => ({ ...a, f: 1 })), st('paul', 388, 1, { y: 246 }), ...FAR.map((a) => ({ ...a, f: -1, nod: a.w === 'peter' ? 0.36 : 0 })), at('barnabas', 482, -1, { nod: 0.4 })] }],
  ['守着律法长大', 'law', 7, { cx: 200, cy: 156, z: 1.35 }],
  ['人被称为义不是靠行律法', 'study2', 7, { cx: 214, cy: 160, z: 1.7, cast: [st('paul', 190, 1, { h1: [34, -56], h2: [26, -52], talk: 1 }), W()] }],
  ['想一堵墙', 'wall', 9, { cx: 200, cy: 150, z: 1.15 }],
  ['如果我把自己拆毁的东西重新建造起来', 'wall', 7, { cx: 172, cy: 164, z: 1.5 }],
  ['保罗的声音低了下来', 'study2', 7, { cx: 236, cy: 166, z: 2, cast: [st('paul', 196, 1, { nod: 0.28, h1: [14, -52] }), W({ lean: 0.24, nod: 0 })] }],
  ['钉在十字架上', 'hill', 8, { cx: 200, cy: 142, z: 1.05 }],
  ['基督活在我里面', 'inside', 7, { cx: 196, cy: 156, z: 1.8, on: 1, cast: [st('paul', 186, 1, { h1: [14, -66], nod: -0.05 }), W({ nod: 0 })] }],
  ['从前那个挨家敲门抓人的扫罗呢', 'shadow', 8, { cx: 200, cy: 142, z: 1.2, cast: [st('paul', 186, 1, { h1: [10, -46], nod: 0.1 }), W({ nod: -0.1, h1: [28, -48] })] }],
  ['最后一句，他说得很硬', 'shadow', 7, { cx: 216, cy: 164, z: 2.1, gone: 1, cast: [st('paul', 196, 1, { h1: [34, -46], lean: 0.14 }), W()] }],
  ['外面天快亮了', 'studyEnd', 7, { cx: 214, cy: 146, z: 1.05, cast: [st('paul', 150, -1, { nod: 0 }), W({ nod: 0.1, h1: [34, -48] })] }],
  ['那边说不定也有一张长桌', 'far', 9, { cx: 206, cy: 146, z: 1.02 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), A = actsStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, tree, wash, oil, blaze } = S, { mix, tone } = A;
  const T = travels(S, A, K, BEATS, { ...FOLK, ...MORE }), { play, board, road } = T;

  /** 写信的屋子（和第 1 章同一间）。lamp 桌上的灯多亮；dawn 窗外天亮了 */
  const study = (X, back) => {
    const { now, p, B } = X, v = cam(p, now), d = B.set === 'studyEnd'; T.room(v, now, { time: d ? 'dawn' : 'night', lit: 0.8, wall: '#c0a284', base: '#6f6a4f', door: 10, wins: [150, 370], shelf: null, rug: '#5a4a5f' });
    lens(v, 1, () => { back?.(); play(X); for (const x of [212, 262]) box(x, 210, 6, 33, '#4f3626'); box(204, 205, 72, 7, '#7a5438', 2); limb([[205, 206], [275, 206]], '#a87c50', 1.6); if (d) A.scroll(250, 199, 0.8, 0, 1.57); else poly([[236, 204], [268, 204], [272, 200], [240, 200]], '#f3e6c4'); oval(222, 203, 4, 2.6, '#1f161c'); glow(214, 190, 90, 0.35 * p.lamp); oil(208, 205, 0.9, now, p.lamp); });
  };
  /** 加拉太：高原上的村子 */
  const upland = (v, now, time = 'day') => { sky(time, v, now, { sun: time === 'dusk' ? [80, 118, 17] : [70, 22, 15], hills: null }); const t = (c) => tone(c, time); lens(v, 0.35, () => { poly([[-1500, 220], [-120, 160], [20, 96], [70, 118], [150, 70], [240, 128], [330, 92], [430, 150], [1900, 170], [1900, 300], [-1500, 300]], t('#a3a0b8')); for (const [x, y] of [[20, 96], [150, 70], [330, 92]]) poly([[x - 18, y + 15], [x, y], [x + 20, y + 17], [x + 6, y + 13]], t('#f3f0f0')); }); lens(v, 0.65, () => { S.ridge(200, 10, t('#b0ad72'), 0.012, 1); for (const [x, k] of [[-160, 0.8], [-90, 0.9], [400, 0.8], [470, 0.95], [540, 0.8]]) house(x, 206, k, 0, t('#d8bd92'), t('#b99b70')); }); lens(v, 1, () => { flat(222, t('#cdb680')); tree(330, 228, 1.4, t('#6f8a4f'), t('#59733f')); poly([[160, 236], [400, 232], [450, 262], [140, 262]], 'rgba(60,50,60,.14)'); for (let n = 0; n < 20; n++) oval(-200 + RN[n] * 800, 246 + RN[n + 20] * 60, 8, 2, 'rgba(110,80,50,.2)'); }); };

  const HOUSE = { time: 'day', lit: 1, wall: '#d6a878', door: null, wins: [70, 270, 500], shelf: null, rug: null };
  /** 安提阿的长桌；far 1 右边还有一张 */
  const antioch = (X, far, time = 'day') => {
    const { now, p, B } = X, v = cam(p, now); T.room(v, now, { ...HOUSE, time, door: far ? null : 440, wins: far ? [70, 270, 500] : [70, 270] }); lens(v, 1, () => box(-1600, -900, 3600, 842, time === 'night' ? '#4a3340' : '#6b452f')); const dk = time === 'night' ? 0.2 : 0;
    lens(v, 1, () => { const l = B.p.cast, was = BEATS[BEATS.indexOf(B) - 1], old = was?.set === B.set ? was.p.cast : null, up = l.filter((a) => a.on !== 'stool'), seated = l.filter((a) => a.on === 'stool');
      play(X, seated, old); board(-20, 358, now, { dk }); if (far) board(412, 628, now, { dk });
      if (B.set === 'gap') { A.loaf(98, 200, 0.9, 1); limb([[84, 224], [126, 224]], '#8a5f40', 5); } if (B.at === '把手里的饼放下了') A.loaf(128, 200, 0.9, 1); if (far) for (const x of [84, 122, 176, 268, 304]) A.loaf(x, 200 - (x % 3), 0.85);
      play(X, up, old); });
  };

  // ── 近看的手臂 ──
  const forearm = (x0, y0, x1, y1, skin, sleeve) => { const u = 0.5; limb([[x0, y0], [lerp(x0, x1, u), lerp(y0, y1, u)]], sleeve, 58); limb([[lerp(x0, x1, u - 0.03), lerp(y0, y1, u - 0.03)], [lerp(x0, x1, u + 0.02), lerp(y0, y1, u + 0.02)]], '#e8cf9a', 60); limb([[lerp(x0, x1, u + 0.05), lerp(y0, y1, u + 0.05)], [x1, y1]], skin, 32); };
  const clasp = (x, y, f, skin, back) => { oval(x, y, 27, 19, skin, 0.1 * f); if (!back) for (let n = 0; n < 4; n++) limb([[x + f * (8 + n * 2), y - 12 + n * 8], [x + f * 32, y - 11 + n * 8]], n % 2 ? mix(skin, '#5a3020', 0.12) : skin, 9); else limb([[x - f * 4, y - 14], [x + f * 18, y - 25]], skin, 11); };
  /** 一堵砖墙，在屋子当中；h 垒到多高 */
  const bricks = (h) => { const R = 9, N = Math.floor(h * R * 3); for (let n = 0; n < N; n++) { const r = Math.floor(n / 3), k = n % 3; box(182 + k * 13 - (r % 2) * 5, 232 - r * 13, 12, 12, ['#a8603f', '#b87048', '#9a5538'][(r + k) % 3], 1.5); } };

  return {
    study: (X) => study(X), study2: (X) => study(X), studyEnd: (X) => study(X),
    /** 光在他里面 */
    inside: (X) => study(X, () => glow(186, 172, 110 + Math.sin(X.now * 1.6) * 6, 0.9 * X.p.on, '255,240,196')),
    /** 墙上有一个影子：从前那个裹着头巾、抬手敲门的人；慢慢淡掉 */
    shadow: (X) => study(X, () => { if (X.B.p.gone) return; { const c = mix('#665260', '#766266', ramp(X.s, 3.4, 7)); put(90, 187, 1.4, () => { poly([[-27, 0], [-25, -20], [-17, -29], [-5, -33], [-5, -40], [6, -40], [6, -33], [17, -29], [25, -20], [27, 0]], c); oval(1, -49, 10, 12, c); poly([[9, -52], [14, -47], [9, -44]], c); poly([[-3, -42], [10, -44], [8, -32], [2, -31]], c); }); } }),
    /** 当年：别人都躲开，巴拿巴拉着保罗的手进门 */
    bring({ now, p, s }) { const v = cam(p, now); A.street(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const u = ramp(s, 0.4, 5), x = lerp(120, 236, u), o = u < 1 ? now * 5 : null; person('man', 26, 238, { face: -1, nod: 0.1 }); person('woman', 62, 239, { face: 1, lean: -0.12, h1: [16, -70] }); person('peter', 344, 214, { face: -1, k: 0.94 }); person('paul', x - 44, 244, { step: o, h1: [34, -52], nod: 0.2 }); person('barnabas', x, 244, { step: o, h1: [30, -72], h2: [-14, -50] }); }); },
    trek(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'dawn', town: 1 }); lens(v, 1, () => play(X)); },
    arrive({ now, p, s }) { const v = cam(p, now); A.street(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const u = ramp(s, 0, 4), o = u < 1 ? now * 5 : null; person('jbrother', 336, 214, { face: -1, k: 0.94, h1: [26, -60] }); for (const [w, x] of [['titus', 84], ['barnabas', 136], ['paul', 190]]) { const q = x - 130 * (1 - u); T.pack(q, 243, 1, 1); person(w, q, 243, { step: o === null ? null : o + x, h1: w === 'paul' && !o ? [28, -66] : undefined, nod: w === 'titus' ? -0.1 : 0 }); } }); },
    hall: (X) => upper(X, 'day'), hallLate: (X) => upper(X, 'dusk'),
    /** 提多走出门来 */
    leave({ now, p, s }) { const v = cam(p, now); A.street(v, now, { time: 'dusk', open: 1, lit: 1 }); lens(v, 1, () => { const u = ramp(s, 0.2, 5), o = u < 1 ? now * 5 : null, x = lerp(330, 190, u), y = (q) => lerp(243, 214, cl((q - 238) / 26)); person('paul', x + 62, y(x + 62), { face: -1, step: o }); person('titus', x, y(x), { face: -1, step: o, nod: -0.08 }); person('barnabas', x - 50, y(x - 50), { face: -1, step: o }); }); },
    /** 三个人站着，身后是三根柱子 */
    pillars({ now, p }) { const v = cam(p, now); A.portico(v, now, { time: 'day' }); lens(v, 1, () => { for (const [w, x, f] of [['jbrother', 96, 1], ['peter', 210, 1], ['john', 322, -1]]) { A.pillar(x - 4, 236, 240, 40, '#f6ecd6'); oval(x, 245, 26, 4, 'rgba(70,40,50,.2)'); person(w, x, 244, { face: f, k: 1.06, h1: [14, -50], breath: Math.sin(now * 1.3 + x) * 0.6 }); } }); },
    /** 两条路，两边的人，同一片光 */
    two({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { hills: ['#a08aa0', '#94866c'], y: 180 }); lens(v, 1, () => { flat(214, tone('#cdb083', 'dawn')); poly([[176, 330], [190, 262], [-900, 226], [-900, 240], [150, 276], [130, 330]], tone('#ecd9ae', 'dawn')); poly([[222, 330], [208, 262], [1300, 226], [1300, 240], [250, 276], [270, 330]], tone('#ecd9ae', 'dawn')); A.crowd(-70, 70, 226, 9, now, { k: 1.25, seed: 5, face: 1, spread: 8 }); A.crowd(330, 470, 226, 9, now, { k: 1.25, seed: 40, face: -1, spread: 8 }); S.above(200, 252, 0.95, now, '255,240,196'); glow(120, 190, 90, 0.4); glow(280, 190, 90, 0.4); person('peter', 128, 246, { face: -1, h1: [32, -72 + Math.sin(now * 2) * 3] }); person('paul', 272, 246, { h1: [32, -72 + Math.sin(now * 2 + 1) * 3] }); }); },
    /** 握住的右手 */
    hands({ now, p, s }) { const v = cam(p, now), u = ramp(s, 0.2, 1.8), w = Math.sin(now * 3) * 2 * u; wash(['#c9a27a', '#dcb98c', '#b98a62']); lens(v, 1, () => { glow(200, 130, 220, 0.6, '255,236,190'); box(-1600, 216, 3600, 900, '#a5764a'); limb([[-1600, 217], [1900, 217]], '#c99a66', 3); const d = 70 * (1 - u); forearm(-70 - d, 240, 172 - d, 158 + w, '#a26a44', '#8f6a3f'); clasp(182 - d, 154 + w, 1, '#a26a44', 1); forearm(480 + d, 226, 224 + d, 158 + w, '#a56b45', '#4f7fa0'); clasp(212 + d, 156 + w, -1, '#a56b45', 0); const e = ramp(s, 1.6, 3), hx = lerp(330, 214, e), hy = lerp(40, 138, e) + w; forearm(hx + 190, hy - 130, hx + 8, hy - 8, '#b57c55', '#7fa06a'); oval(hx - 4, hy, 25, 14, '#b57c55', -0.35); for (let n = 0; n < 4; n++) limb([[hx - 8 + n * 5, hy - 4 + n * 3], [hx - 32 + n * 6, hy + 8 + n * 4]], n % 2 ? '#a86f4a' : '#b57c55', 8); }); },
    /** 从前：同一只右手，拉紧一根绳子 */
    bind({ now, p, s }) { const v = cam(p, now), u = ramp(s, 0.4, 2); wash(['#1c1a30', '#3a2c40', '#54384a']); lens(v, 1, () => { glow(330, 60, 200, 0.5, '255,150,80'); box(-1600, 226, 3600, 900, '#3a2c38'); for (const [o, q] of [[-14, '#8f5a3a'], [12, '#a26a44']]) { limb([[330 + o, 330], [286 + o, 172]], q, 30); oval(283 + o, 158, 15, 18, q, -0.2); for (let n = 0; n < 3; n++) limb([[278 + o + n * 6, 148], [276 + o + n * 6, 134]], q, 6.4); } for (let n = 0; n < 4; n++) limb([[262, 190 + n * 7], [320, 184 + n * 7]], n % 2 ? '#c4a468' : '#a98a52', 6); const x = lerp(210, 172, u), y = lerp(180, 158, u); limb([[264, 200], [lerp(264, x, 0.5), lerp(200, y, 0.5) + 14 * (1 - u)], [x, y]], '#c4a468', 5); limb([[x, y], [x - 16, y + 40], [x - 6, y + 74 + Math.sin(now * 3) * 3]], '#a98a52', 5); forearm(-80, 250, x - 14, y + 4, '#a26a44', '#6f3f3f'); oval(x, y, 21, 17, '#a26a44', -0.2); for (let n = 0; n < 4; n++) limb([[x - 2, y - 11 + n * 7], [x + 15, y - 9 + n * 7]], n % 2 ? '#94603d' : '#a26a44', 7.4); }); },
    /** 巷口：把饼分给穷人 */
    poor({ now, p, s }) { const v = cam(p, now); A.street(v, now, { time: 'dusk', lit: 0.5 }); lens(v, 1, () => { const u = ramp(s, 0.5, 1.8); person('paul', 166, 244, { lean: 0.36 * u, nod: 0.1, h1: [lerp(14, 42, u), lerp(-48, -38, u)] }); A.loaf(lerp(182, 208, u), lerp(198, 210, u), 0.9); oval(146, 214, 13, 12, '#c9a970'); limb([[150, 170], [142, 206]], '#8a6a44', 3); person('widow', 238, 246, { face: -1, sit: 1, seat: 10, legs: 'cross', h1: [28, -34], h2: [22, -30], nod: -0.14 }); person('child', 276, 246, { face: -1, k: 0.7, h1: [14, -52] }); person('lame', 316, 246, { face: -1, sit: 1, seat: 10, h1: [24, -28] }); limb([[334, 244], [340, 190]], '#8a5a34', 3.4); }); },
    table: (X) => antioch(X, 0), days: (X) => antioch(X, 0, 'night'), gap: (X) => antioch(X, 0), split: (X) => antioch(X, 1), splitB: (X) => antioch(X, 1), splitC: (X) => antioch(X, 1),
    /** 许多年前的那一夜：院子里的火，彼得在烤火，有个使女认出了他 */
    fire({ now, p, s }) { const v = cam(p, now), u = ramp(s, 2, 3.4); sky('night', v, now, { sun: [320, 24, 11], hills: null }); lens(v, 0.7, () => { box(-1500, 96, 3400, 400, '#2f2c50'); for (let n = -8; n < 14; n++) A.pillar(n * 96 + 20, 214, 120, 15, '#5f5878', 'night'); box(-1500, 84, 3400, 14, '#3f3a62'); }); lens(v, 1, () => { flat(220, '#3f3850'); glow(214, 220, 190, 0.6, '255,160,80'); for (const [a, b] of [[-24, 6], [24, 6], [0, -2]]) limb([[214 + a, 246], [214 - a * 0.3, 232 + b]], '#4a3428', 7); person('tguard', 292, 242, { face: -1, h1: [26, -48], h2: [20, -44] }); person('servant', 330, 242, { face: -1, sit: 1, seat: 12, h1: [28, -34] }); blaze(214, 244, 34, 44, now); person('rhoda', 82, 243, { h1: [34, -76], lean: 0.08 }); person('peter', lerp(150, 142, u), 244, { face: 1, lean: -0.08 * u, nod: lerp(0.1, 0.3, u), h1: [lerp(34, 18, u), lerp(-50, -70, u)], h2: [lerp(28, 14, u), lerp(-46, -66, u)] }); }); },
    paths(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'dusk', coast: 1, hills: ['#8a80a0', '#96906c'] }); lens(v, 1, () => play(X)); },
    /** 两个孩子在读律法 */
    law({ now, p }) { const v = cam(p, now); A.council(v, now, { seated: 0, chair: false, lamps: 0 }); lens(v, 1, () => { box(170, 214, 74, 8, '#8a5f40', 2); for (const x of [178, 230]) box(x, 220, 7, 24, '#6b4a32'); A.scroll(207, 205, 1.4, 1); person('elder', 280, 243, { face: -1, h1: [38, -46], nod: 0.25 }); person('child', 146, 244, { k: 0.78, h1: [30, -58], h2: [24, -54], nod: 0.2 }); person('child', 108, 245, { k: 0.72, nod: 0.1 }); person('child', 70, 246, { k: 0.68 }); }); },
    /** 想一堵墙：先拆掉了，现在又一块一块垒回来 */
    wall({ now, p, s, B }) { const v = cam(p, now), late = B.at.startsWith('如果'); T.room(v, now, { time: 'day', wall: '#d6b48c', base: '#8f7a5a', door: null, wins: [70, 340], shelf: null, rug: null }); lens(v, 1, () => { const h = late ? 0.66 : 0.12 + 0.54 * ramp(s, 2.4, 9); person('greek', 306, 244, { face: -1, nod: 0.05, h1: [12, -50] }); person('citywoman', 346, 244, { face: -1 }); person('romanj', 274, 245, { face: -1, h1: late ? [22, -72] : [12, -48] }); bricks(h); for (let n = 0; n < 9 - Math.floor(h * 9); n++) box(92 + (n % 4) * 16 + (n > 3 ? 6 : 0), 236 - Math.floor(n / 4) * 13, 14, 12, n % 2 ? '#a8603f' : '#9a5538', 1.5); const c = late ? 0.4 : (Math.sin(now * 1.9) + 1) / 2, top = 232 - Math.floor(h * 9) * 13; const hy = lerp(-14, Math.max(-78, top - 250), c); person('peter', 146, 246, { lean: lerp(0.95, 0.14, c), nod: 0.1, h1: [lerp(34, 38, c), hy], h2: [lerp(28, 34, c), hy + 3] }); box(146 + lerp(30, 34, c), 246 + hy - 5, 13, 11, '#b87048', 1.5); if (late) person('paul', 62, 244, { h1: [32, -72 + Math.sin(now * 2.4) * 3] }); }); },
    /** 小山上的十字架，底下站着一个人 */
    hill({ now, p, s }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#5f4468', '#4a3558'], y: 190 }); lens(v, 1, () => { glow(206, 150, 200, 0.6, '255,206,150'); g.beginPath(); g.moveTo(-1600, 262); g.lineTo(20, 250); g.quadraticCurveTo(200, 176, 380, 250); g.lineTo(2000, 264); g.lineTo(2000, 1200); g.lineTo(-1600, 1200); g.closePath(); g.fillStyle = '#3a2840'; g.fill(); limb([[212, 220], [212, 66]], '#2a1a26', 11); limb([[166, 104], [258, 104]], '#2a1a26', 10); person('paul', 96, 233, { k: 0.72, nod: -0.16, h1: [26, -52] }); }); },
    /** 加拉太：两张桌子，端着碗的人站在中间 */
    far({ now, p }) { const v = cam(p, now); upland(v, now, 'dawn'); lens(v, 1, () => { const L = [['galaw', 16, 1], ['citizen2', 60, 1]], R = [['other2', 352, -1], ['jew2', 392, -1]]; for (const [w, x, f] of [...L, ...R]) { box(x - 14, 220, 26, 5, '#8a5f40', 2); person(w, x, 244, { face: f, sit: 1, seat: 27, h1: [22, -52], h2: [16, -50] }); } board(-30, 112, now); board(312, 454, now); const t = Math.sin(now * 0.9); person('gala', 176, 245, { face: t > 0 ? 1 : -1, h1: [18, -54], h2: [14, -52] }); oval(176 + (t > 0 ? 18 : -18), 188, 9, 4, '#b8683c'); person('gala2', 236, 246, { face: Math.sin(now * 0.7 + 2) > 0 ? 1 : -1, nod: 0.2, h1: [16, -52], h2: [12, -50] }); oval(236 + (Math.sin(now * 0.7 + 2) > 0 ? 16 : -16), 191, 9, 4, '#b8683c'); }); },
  };
  function upper(X, time) { const { now, p, B } = X, v = cam(p, now); A.upper(v, now, { time, lit: time === 'day' ? 0.2 : 1, wind: 0.05 }); lens(v, 1, () => { play(X, B.p.cast.filter((a) => a.on === 'floor')); play(X, B.p.cast.filter((a) => a.on !== 'floor')); }); }
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
