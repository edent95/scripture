// 《加拉太书》第 1 章，「讲成故事」的写法：保罗生着气口述一封信，说到自己从前敲过的门、路上的光、彼得家的十五天，最后是一群没见过他的人。
// 人物长相在 bible-stage.js 与 acts-stage.js。p 里的 cx、cy、z 是镜头；cast 是这一刻在场的人，上一刻也在的人自己走过去。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, travels } from './acts-stage.js';

const V = (c, d, s, more) => ({ top: c, cloth: c, shade: d, sash: s, ...more });
const MORE = {
  ...ACTS_FOLK,
  scribe: { ...FOLK.john, ...V('#7f93a8', '#5f7186', '#e2c88f', { hair: '#3a2a22' }) },
  gala: { ...FOLK.man, ...V('#a8643f', '#82492c', '#e9dcc0', { hair: '#6a4a34', beard: '#6a4a34' }) }, gala2: { ...FOLK.man2, ...V('#6f8a5a', '#546b43', '#f0d9a0', { wrap: 0, band: 0, hair: '#5a4030' }) }, galaw: { ...FOLK.woman, ...V('#c08a4a', '#976833', '#f1ead8', { wrap: '#f0dcb4', band: '#976833' }) },
  other1: { ...FOLK.elder, ...V('#4f5a70', '#3a4356', '#d9c08a', { wrap: '#efe6d2', band: '#4f5a70', beard: '#6a625c' }) }, other2: { ...FOLK.man, ...V('#6f4a4a', '#553636', '#d9c08a', { wrap: '#e2d6bc', band: '#553636', beard: '#2a1c1a' }) },
  helper: { ...FOLK.man, ...V('#5a5048', '#443c36', '#8a6a44') }, millw: { ...FOLK.woman, ...V('#7a8a9a', '#5c6b7a', '#f0d9a0', { wrap: '#d5dce2', band: '#5c6b7a' }) },
};
// 写信的屋子：保罗站着来回走，写字的人坐在桌边
const W = (o = {}) => ({ w: 'scribe', x: 300, y: 243, f: -1, on: 'stool', h1: [36, -42], h2: [28, -38], nod: 0.3, ...o });
const P = (x, o = {}) => ({ w: 'paul', x, y: 243, ...o });
const fl = (w, x, f = 1, o = {}) => ({ w, x, y: 246, f, on: 'floor', ...o });
const GAL = [fl('gala', 226, -1), fl('galaw', 264, -1), fl('gala2', 300, -1), fl('citywoman', 336, -1)];

const L0 = { cx: 200, cy: 138, z: 1 };
const START = {
  news: { ...L0, z: 0.85, lamp: 1 }, study: { ...L0, lamp: 1 }, studyA: { ...L0, lamp: 1 }, studyB: { ...L0, lamp: 1 }, studyC: { ...L0, lamp: 1 }, studyEnd: { ...L0, lamp: 0.25 },
  hills: { ...L0, z: 0.8 }, others: { ...L0 }, gossip: { ...L0 }, page: { ...L0, n: 0, hard: 0 }, pageHard: { ...L0, n: 5, hard: 0 }, cross: { ...L0, z: 0.8, dawn: 0 }, school: { ...L0 }, knock: { ...L0, z: 0.8 }, leaving: { ...L0 }, above: { ...L0, z: 0.85 }, jail: { ...L0 },
  empty: { ...L0 }, road: { ...L0, L: 0, down: 0 }, roadDown: { ...L0, L: 0.9, down: 1 }, one: { ...L0, n: 6, hard: 0 }, brothers: { ...L0 }, fork: { ...L0, z: 0.8 }, desert: { ...L0, z: 0.75 }, sky: { ...L0 }, gate: { ...L0, z: 0.8 },
  door: { ...L0, z: 0.9, open: 0 }, days: { ...L0 }, daysTwo: { ...L0 }, james: { ...L0 }, north: { ...L0, z: 0.8 }, outside: { ...L0, z: 0.8 }, call: { ...L0 }, mill: { ...L0 }, meet: { ...L0, z: 0.85 },
};
export const BEATS = chain(START, [
  ['保罗听完，饭也不吃了', 'news', 7, { cx: 196, cy: 152, z: 1.25, cast: [{ w: 'gala', x: 96, y: 243, from: -30, pack: 1, h1: [28, -66], talk: 1 }, P(196, { f: -1, h1: [12, -48] }), W({ nod: 0, h1: [20, -44] })] }],
  ['他曾经走到那里', 'hills', 8, { cx: 206, cy: 146, z: 1.05, cast: [P(136, { y: 240, h1: [32, -76], talk: 1 }), ...GAL, { w: 'gala2', id: 'far', x: 380, y: 240, f: -1 }] }],
  ['又来了别的人', 'others', 8, { cx: 200, cy: 152, z: 1.25, cast: [{ w: 'other1', x: 146, y: 240, from: -40, h1: [32, -72], talk: 1 }, { w: 'other2', x: 104, y: 241, from: -84, h1: [12, -50] }, ...GAL.map((a) => ({ ...a, nod: 0.05 }))] }],
  ['从他的回话往回猜', 'gossip', 7, { cx: 210, cy: 152, z: 1.9, cast: [{ w: 'other2', x: 168, y: 242, h1: [26, -76], lean: 0.18, talk: 1 }, { w: 'gala', x: 222, y: 242, f: -1, nod: 0.12, h1: [10, -52] }, { w: 'galaw', x: 262, y: 243, f: -1, nod: 0.25 }] }],
  ['保罗叫人拿纸来', 'study', 6, { cx: 236, cy: 164, z: 1.6, cast: [P(170, { h1: [36, -62] }), W()] }],
  ['第一句就顶了回去', 'page', 8, { cx: 196, cy: 116, z: 1.5, n: 2 }],
  ['为我们的罪献出了自己', 'cross', 8, { cx: 200, cy: 140, z: 1.05, dawn: 1 }],
  ['替他写字的人蘸好了墨', 'studyA', 7, { cx: 268, cy: 178, z: 2.2, cast: [P(150, { f: -1 }), W({ h1: [30, -52], nod: 0.04 })] }],
  ['你们这么快就离开了那位', 'leaving', 8, { cx: 214, cy: 148, z: 1.2 }],
  ['保罗在屋里走来走去', 'studyB', 7, { cx: 160, cy: 152, z: 1.2, cast: [P(66, { from: 210, h1: [20, -60] }), W()] }],
  ['或是从天上来的天使', 'above', 7, { cx: 200, cy: 132, z: 1.05 }],
  ['写字的人以为他会收回去', 'studyC', 6, { cx: 262, cy: 166, z: 2, cast: [P(196, { h1: [12, -46] }), W({ h1: [28, -54], nod: -0.1 })] }],
  ['保罗真的又说了一遍', 'studyC', 7, { cx: 236, cy: 176, z: 2.35, cast: [P(212, { h1: [38, -40], h2: [32, -38], lean: 0.34, nod: 0 }), W({ h1: [36, -42], nod: 0.34 })] }],
  ['他把自己也算了进去', 'pageHard', 7, { cx: 196, cy: 178, z: 1.7, n: 5, hard: 1 }],
  ['也没有人教过我', 'outside', 7, { cx: 214, cy: 140, z: 1.15 }],
  ['大家叫他扫罗', 'school', 7, { cx: 200, cy: 164, z: 1.5 }],
  ['一家一家地敲门', 'knock', 8, { cx: 206, cy: 146, z: 1.15 }],
  ['桌上的饭还冒着热气', 'empty', 8, { cx: 200, cy: 172, z: 1.5 }],
  ['写字的人写得很慢', 'jail', 7, { cx: 200, cy: 158, z: 1.4 }],
  ['扫罗往大马士革去', 'road', 6, { cx: 200, cy: 146, z: 1.1 }],
  ['一道光照着他', 'roadDown', 8, { cx: 206, cy: 146, z: 1.15, L: 1.1, down: 1 }],
  ['保罗只用了一句话', 'one', 8, { cx: 190, cy: 186, z: 1.8, n: 7 }],
  ['现在成了他的弟兄', 'brothers', 7, { cx: 200, cy: 156, z: 1.5, cast: [P(186, { h1: [32, -66] }), { w: 'ananiasd', x: 244, y: 243, f: -1, h1: [32, -66], h2: [26, -60] }, { w: 'woman', x: 292, y: 243, f: -1, h1: [14, -52] }, { w: 'man', x: 126, y: 243, h1: [34, -68] }, { w: 'child', x: 324, y: 245, f: -1, k: 0.7 }] }],
  ['会马上赶去耶路撒冷', 'fork', 6, { cx: 206, cy: 140, z: 1.05 }],
  ['他去了亚拉伯', 'desert', 9, { cx: 200, cy: 140, z: 0.92 }],
  ['然后他走回大马士革', 'gate', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['两个人隔着一道门槛', 'door', 8, { cx: 208, cy: 158, z: 1.55, open: 1 }],
  ['保罗「在他那里住了十五天」', 'days', 8, { cx: 200, cy: 146, z: 1.25 }],
  ['不够教出一个使徒', 'daysTwo', 7, { cx: 200, cy: 176, z: 1.9 }],
  ['别的使徒他一个也没见到', 'james', 7, { cx: 210, cy: 154, z: 1.5 }],
  ['保罗在桌边站住了', 'studyC', 7, { cx: 214, cy: 160, z: 1.9, cast: [P(206, { h1: [30, -42], lean: 0.12 }), W({ nod: 0 })] }],
  ['后来他往北走', 'north', 7, { cx: 206, cy: 140, z: 1.05, cast: [P(180, { y: 240, pack: 1, walk: 0 })] }],
  ['做母亲的就把孩子叫进屋里去', 'call', 7, { cx: 214, cy: 152, z: 1.3 }],
  ['过路的人带来一句话', 'mill', 7, { cx: 200, cy: 152, z: 1.25, m: 0 }],
  ['有个女人停下了手里的磨', 'mill', 8, { cx: 262, cy: 182, z: 2, m: 1 }],
  ['那天晚上，他们聚在一起', 'meet', 8, { cx: 200, cy: 142, z: 1.05 }],
  ['灯油快干了', 'studyEnd', 7, { cx: 222, cy: 150, z: 1.15, cast: [P(180, { nod: 0.2, h1: [12, -46] }), W({ nod: 0.1 })] }],
  ['保罗叫写字的人添上油', 'studyEnd', 7, { cx: 250, cy: 178, z: 2.1, lamp: 1, cast: [P(186, { h1: [34, -58], nod: 0.1 }), W({ nod: 0.1, h1: [44, -44], h2: [28, -38], lean: 0.16 })] }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), A = actsStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, tree, wash, oil } = S, { mix, tone } = A;
  const T = travels(S, A, K, BEATS, { ...FOLK, ...MORE }), { play, road, wrapN } = T;

  /** 写信的屋子，夜里。lamp 桌上的灯多亮 */
  const study = (X) => {
    const { now, p } = X, v = cam(p, now); T.room(v, now, { time: 'night', lit: 0.8, wall: '#c0a284', base: '#6f6a4f', door: 10, wins: [150, 370], shelf: null, rug: '#5a4a5f' });
    lens(v, 1, () => { play(X); for (const x of [212, 262]) box(x, 210, 6, 33, '#4f3626'); box(204, 205, 72, 7, '#7a5438', 2); limb([[205, 206], [275, 206]], '#a87c50', 1.6); poly([[236, 204], [268, 204], [272, 200], [240, 200]], '#f3e6c4'); oval(222, 203, 4, 2.6, '#1f161c'); glow(214, 190, 90, 0.35 * p.lamp); oil(208, 205, 0.9, now, p.lamp); if (X.B.at.startsWith('保罗听完')) { const y = 205; oval(228, y - 1, 10, 3.4, '#b8683c'); A.loaf(246, y, 0.6); } });
  };

  const scrawl = (x0, y, seed, w, col = 'rgba(74,48,40,.82)', lw = 1.7) => { for (let x = x0, n = 0; x < x0 + w; n++) { const l = 9 + RN[(n * 3 + seed * 17) % 590] * 16; g.beginPath(); g.moveTo(x, y); for (let q = 0; q <= l; q += 3) g.lineTo(x + q, y + Math.sin(q * 1.4 + n * 2 + seed) * 2.4 * (0.5 + RN[(n + q) % 300])); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); x += l + 6; } };
  const LINES = [150, 172, 168, 176, 160, 172, 176, 96];
  /** 信纸近看。n 写到第几行；hard 第五行写得又重又黑，墨溅开 */
  const page = ({ now, p, s, B }) => {
    const v = cam(p, now); wash(['#241a2c', '#4a3038']); lens(v, 1, () => {
      box(-1600, -900, 3600, 2100, '#6f4a34'); for (let n = -12; n < 18; n++) limb([[-1600, 74 + n * 27], [1900, 70 + n * 28]], '#5f3d2a', 2); glow(60, 60, 330, 0.75, '255,204,120'); oil(54, 92, 1.9, now);
      poly([[94, 62], [306, 62], [310, 262], [90, 262]], 'rgba(40,22,26,.3)'); box(92, 56, 210, 202, '#f3e6c4', 2); box(92, 56, 210, 6, '#e2d0a2');
      for (let n = 0; n < 8; n++) { const y = 80 + n * 21, h = n === 4 ? p.hard : 0, q = cl((n === 6 ? ramp(s, 0.3, 6) * (p.n > 6 ? 1 : 0) + (p.n > 7 ? 1 : 0) : p.n - n)); if (q <= 0) continue; g.save(); g.beginPath(); g.rect(100, y - 10, LINES[n] * q + 4, 20); g.clip(); if (n === 6) glow(180, y, 100, 0.55, '255,214,120'); scrawl(106, y, n + 2, LINES[n] - 8, h > 0.02 ? mix('#4a3028', '#1a0f10', h) : 'rgba(74,48,40,.82)', 1.7 + 2 * h); g.restore(); if (h > 0.4) for (let u = 0; u < 7; u++) oval(130 + RN[u] * 140, y + 9 + RN[u + 9] * 7, 1.4 + RN[u + 20] * 1.6, 1.2 + RN[u + 20], '#2a1a18'); }
      const L = B.set === 'one', nn = Math.min(6, Math.floor(p.n)), k = L ? ramp(s, 0.3, 6) : p.n - nn, row = L ? 6 : nn, wr = s < B.dur - 0.5, x = B.set === 'pageHard' ? 272 : 112 + k * 156, y = B.set === 'pageHard' ? 176 : 80 + row * 21, w = wr ? Math.sin(now * 9) * 2.4 : 0, sk = '#b57c55'; limb([[x + 2, y + w], [x + 26, y - 34 + w]], '#5a3d2c', 3.4); limb([[x + 126, y + 100], [x + 56, y + 38 + w * 0.5]], '#7f93a8', 38); limb([[x + 66, y + 46], [x + 38, y + 12 + w]], sk, 19); oval(x + 26, y + 2 + w, 15, 11, sk, 0.7); limb([[x + 24, y - 4 + w], [x + 12, y - 14 + w]], sk, 7);
      put(350, 92, 1, () => { oval(0, 0, 17, 7, '#4a3a3a'); oval(0, -4, 14, 5, '#1a1420'); });
    });
  };
  /** 加拉太：高原上的村子 */
  const upland = (v, now, time = 'day') => { sky(time, v, now, { sun: time === 'dusk' ? [80, 118, 17] : [70, 22, 15], hills: null }); const t = (c) => tone(c, time); lens(v, 0.35, () => { poly([[-1500, 220], [-120, 160], [20, 96], [70, 118], [150, 70], [240, 128], [330, 92], [430, 150], [1900, 170], [1900, 300], [-1500, 300]], t('#a3a0b8')); for (const [x, y] of [[20, 96], [150, 70], [330, 92]]) poly([[x - 18, y + 15], [x, y], [x + 20, y + 17], [x + 6, y + 13]], t('#f3f0f0')); }); lens(v, 0.65, () => { S.ridge(200, 10, t('#b0ad72'), 0.012, 1); for (const [x, k] of [[-160, 0.8], [-90, 0.9], [400, 0.8], [470, 0.95], [540, 0.8]]) house(x, 206, k, 0, t('#d8bd92'), t('#b99b70')); }); lens(v, 1, () => { flat(222, t('#cdb680')); tree(330, 228, 1.4, t('#6f8a4f'), t('#59733f')); poly([[160, 236], [400, 232], [450, 262], [140, 262]], 'rgba(60,50,60,.14)'); for (let n = 0; n < 20; n++) oval(-200 + RN[n] * 800, 246 + RN[n + 20] * 60, 8, 2, 'rgba(110,80,50,.2)'); }); };
  /** 小巷子里的一扇门。lit 门里的光 */
  const alley = (v, now, time, open, warm = 1) => { sky(time, v, now, { sun: time === 'night' ? [60, 22, 12] : [60, 26, 15], hills: null }); const t = (c) => tone(c, time); lens(v, 0.6, () => { box(-1500, 206, 3400, 900, t('#b09874')); for (let n = -8; n < 14; n++) A.block(n * 66, 214, 60, 60 + RN[n + 40] * 50, { time, lit: n % 3 ? 0 : 0.8, seed: n + 90 }); }); lens(v, 1, () => { flat(226, t('#b8a07c')); for (let n = -14; n < 22; n++) limb([[n * 70, 230], [(n * 70 - 200) * 1.8 + 200, 340]], 'rgba(70,50,50,.18)', 1.4); box(236, 36, 900, 198, t('#d8bf98')); box(228, 26, 916, 13, t('#b09468'), 2); for (let n = 0; n < 24; n++) box(250 + RN[n + 14] * 700, 50 + RN[n + 44] * 170, 16, 3, 'rgba(110,80,56,.2)'); box(258, 122, 72, 112, t('#a98a64'), 2); box(266, 130, 56, 104, mix(t('#43302c'), '#ffcb78', warm * open)); const w = 56 * (1 - open); if (w > 2) { box(266, 130, w, 104, t('#7a5236')); for (let n = 1; n < 4; n++) if (n * 14 < w) limb([[266 + n * 14, 132], [266 + n * 14, 232]], t('#5f3e28'), 1.6); } else poly([[266, 130], [254, 124], [254, 242], [266, 234]], t('#7a5236')); box(362, 92, 30, 28, warm ? '#ffcb78' : t('#43302c'), 2); limb([[377, 92], [377, 120]], t('#7a5236'), 2.4); if (open > 0.1) { glow(294, 184, 100, 0.45 * open * warm); fade(0.3 * open * warm, () => poly([[266, 234], [322, 234], [290, 330], [180, 330]], '#ffcb78')); } box(-900, 60, 960, 174, t('#cbae84')); box(-900, 50, 968, 12, t('#a5895f'), 1); box(-16, 146, 44, 88, t('#5a4030'), 2); }); };

  const floorTalk = ({ now, p, s }, near) => {
    // 日夜在窗外轮流；两个人坐着说话
    const v = cam(p, now), u = near ? 0.9 : (s * 0.55) % 1, nt = near || u > 0.5; A.upper(v, now, { time: nt ? 'night' : 'day', lit: nt ? 1 : 0.1, wind: 0.08 }); lens(v, 1, () => {
      const a = Math.sin(now * 2.1), b = Math.sin(now * 1.7 + 2); person('peter', 146, 246, { sit: 1, seat: 11, legs: 'cross', h1: [30, -46 + a * 5], h2: [14, -30], nod: 0.05 + a * 0.04, lean: 0.08 }); person('paul', 262, 246, { face: -1, sit: 1, seat: 11, legs: 'cross', h1: [26, -36 + b * 4], h2: [16, -26], nod: 0.1, lean: 0.1 }); A.matt(204, 252, 0.9); A.loaf(190, 249, 0.9, 1); jar(222, 251, 0.7); if (nt) oil(205, 250, 0.9, now);
      const n = near ? 15 : Math.min(15, Math.floor(s * 2) + 1); for (let q = 0; q < n; q++) limb([[184 + (q % 5) * 8, 112 + Math.floor(q / 5) * 18], [183 + (q % 5) * 8, 124 + Math.floor(q / 5) * 18]], '#5a3a30', 2.4);
    });
  };
  const farm = (v, now, time) => { sky(time, v, now, { sun: time === 'dusk' ? [330, 116, 17] : [70, 22, 15], hills: ['#a59a8a', '#a3a070'].map((c) => tone(c, time)), y: 186 }); const t = (c) => tone(c, time); lens(v, 0.7, () => { flat(208, t('#c9b27c')); for (let r = 0; r < 3; r++) S.ridge(206 + r * 4, 6, t(['#a9a868', '#b5ad6c', '#c0b274'][r]), 0.014, r); for (const x of [-180, -110, 150, 215, 280]) tree(x, 212, 0.55, t('#7d8f63'), t('#66784f')); for (const [x, k] of [[-40, 0.8], [40, 0.7]]) house(x, 212, k, time === 'dusk' ? 0.8 : 0, t('#d8bd92'), t('#b99b70')); }); lens(v, 1, () => { flat(224, t('#d1b98a')); box(286, 78, 180, 154, t('#dcc49c')); box(278, 68, 200, 12, t('#b4966c'), 1); for (let n = 0; n < 12; n++) box(292 + RN[n + 3] * 150, 90 + RN[n + 33] * 120, 15, 3, 'rgba(110,80,56,.2)'); box(318, 136, 48, 96, time === 'dusk' ? '#ffcb78' : t('#4a352c'), 2); box(404, 108, 24, 24, time === 'dusk' ? '#ffcb78' : t('#4a352c'), 2); for (let n = 0; n < 18; n++) oval(-200 + RN[n] * 800, 246 + RN[n + 20] * 60, 8, 2, 'rgba(110,80,50,.2)'); }); };

  return {
    news: study, study, studyA: study, studyB: study, studyC: study, studyEnd: study, page, pageHard: page, one: page,
    hills(X) { const { now, p } = X, v = cam(p, now); upland(v, now); lens(v, 1, () => play(X)); },
    others(X) { const { now, p } = X, v = cam(p, now); upland(v, now, 'dusk'); lens(v, 1, () => play(X)); },
    gossip(X) { const { now, p } = X, v = cam(p, now); upland(v, now, 'dusk'); lens(v, 1, () => play(X)); },
    /** 加拉太人跟着后来的人走了，越走越远 */
    leaving({ now, p, s }) { const v = cam(p, now); upland(v, now, 'dusk'); lens(v, 1, () => { const d = s * 9; for (const [w, x, y, q] of [['citywoman', 60, 240, 3], ['gala2', 104, 242, 2], ['galaw', 150, 241, 1], ['gala', 194, 243, 0], ['other1', 250, 242, 4]]) person(w, x + d, y, { step: now * 5 + q, nod: 0.06 }); }); },
    /** 夜里的村子，天上照下来一道光，村里人抬头看 */
    above({ now, p, s }) { const v = cam(p, now), k = ramp(s, 0.4, 2.6); upland(v, now, 'night'); lens(v, 1, () => { g.save(); S.above(204, 240, k * 0.8, now, '255,250,224'); glow(204, 90, 150, 0.3 * k, '255,250,226'); g.restore(); for (const [w, x, f] of [['galaw', 92, 1], ['gala', 134, 1], ['gala2', 272, -1], ['citywoman', 316, -1]]) person(w, x, 244, { face: f, nod: -0.16 * k, lean: -0.05 * k, h1: [16, -52 - 34 * k] }); }); },
    /** 牢里：铁栏后面坐着被抓来的人，男的女的都有 */
    jail({ now, p }) { const v = cam(p, now); T.room(v, now, { time: 'night', lit: 0.25, wall: '#6f6474', base: '#4a4252', door: null, wins: [], shelf: null, rug: null }); lens(v, 1, () => { glow(200, 96, 150, 0.28, '190,200,255'); for (const [w, x, f, n] of [['man2', 110, 1, 0.3], ['woman', 160, 1, 0.14], ['woman2', 226, -1, 0.32], ['man', 284, -1, 0.2]]) person(w, x, 246, { face: f, sit: 1, seat: 11, legs: 'cross', nod: n + Math.sin(now * 0.7 + x) * 0.03, h1: [18, -34], h2: [12, -30] }); for (let n = -14; n < 24; n++) box(n * 30 - 2, -300, 5, 580, '#2a2430'); for (const y of [92, 200]) box(-900, y, 2200, 6, '#2a2430'); }); },
    /** 远处小山上空着的十字架，天亮起来 */
    cross({ now, p }) { const v = cam(p, now), d = p.dawn; wash([mix('#141a38', '#4a5a94', d), mix('#3a3560', '#c08a9a', d), mix('#5f4a6a', '#f9d3a0', d)], -120, 210); lens(v, 0.12, () => { fade(1 - d, () => S.stars(1, now)); glow(210, 160, 230 * d + 20, 0.75 * d, '255,232,176'); }); lens(v, 0.4, () => S.ridge(196, 18, mix('#2c2c50', '#8a6f8a', d), 0.012, 2)); lens(v, 1, () => { g.beginPath(); g.moveTo(-1600, 260); g.lineTo(40, 246); g.quadraticCurveTo(200, 156, 360, 246); g.lineTo(2000, 262); g.lineTo(2000, 1200); g.lineTo(-1600, 1200); g.closePath(); g.fillStyle = mix('#1f1d38', '#5f4a58', d); g.fill(); const c = mix('#2a2030', '#4a3030', d); limb([[202, 206], [202, 96]], c, 8); limb([[168, 124], [236, 124]], c, 7); for (const [x, y] of [[90, 236], [320, 238]]) bush(x, y, 0.8, mix('#1a1a30', '#5a5a4a', d)); }); },
    /** 年轻的扫罗坐在一群读书人里，书卷堆得最高 */
    school({ now, p }) { const v = cam(p, now); A.council(v, now, { seated: 0, chair: false, lamps: 0 }); lens(v, 1, () => { person('gamaliel', 330, 242, { face: -1, sit: 1, seat: 27, h1: [26, -56 + Math.sin(now * 2) * 3] }); box(316, 216, 28, 5, '#6b4a32', 2); for (const x of [319, 337]) box(x, 220, 4, 22, '#5a3d2c'); for (const [w, x] of [['man2', 60], ['man', 106], ['citizen2', 256]]) person(w, x, 246, { face: 1, sit: 1, seat: 11, legs: 'cross', nod: 0.3 + Math.sin(now * 0.8 + x) * 0.05 }); person('saulp', 180, 246, { sit: 1, seat: 11, legs: 'cross', nod: 0.12, h1: [28, -44], h2: [22, -40] }); A.scroll(210, 204, 0.8, 1, 0.05); for (let n = 0; n < 6; n++) { const y = 246 - Math.floor(n / 2) * 8 - (n > 3 ? 1 : 0); box(134 + (n % 2) * 18 + Math.floor(n / 2) * 3, y - 8, 17, 7, n % 3 ? '#eedfb8' : '#dcc694', 3); } }); },
    /** 夜里，扫罗带着人敲门 */
    knock({ now, p, s }) { const v = cam(p, now); alley(v, now, 'night', 0, 1); lens(v, 1, () => { const u = ramp(s, 0, 2), go = u < 1 ? now * 5.5 : null, k = u === 1 ? Math.abs(Math.sin(now * 7)) * (Math.sin(now * 1.4) > -0.2 ? 1 : 0) * 7 : 0; person('helper', lerp(20, 116, u), 243, { step: go, h1: [22, -72] }); A.torch(lerp(20, 116, u) + 22, 176, 1, now); person('tguard', lerp(66, 160, u), 243, { step: go }); person('saulp', lerp(130, 232, u), 243, { step: go, h1: u === 1 ? [36 + k * 0.4, -78] : undefined }); }); },
    /** 人已经不在了：热气，倒了的凳子，开着的门 */
    empty({ now, p }) { const v = cam(p, now); T.room(v, now, { time: 'night', lit: 0.9, wall: '#c9a07c', base: '#8a5f48', door: 60, wins: [300], shelf: 'jar', rug: null }); lens(v, 1, () => { for (const x of [160, 246]) box(x, 212, 7, 32, '#5f412c'); box(148, 206, 118, 8, '#8a5f40', 2); for (const x of [176, 238]) { oval(x, 204, 14, 4, '#a5562f'); oval(x, 202.6, 11, 2.8, '#d9a35c'); for (let n = 0; n < 4; n++) { const u = wrapN(now * 0.28 + n / 4 + x * 0.01, 1); oval(x - 5 + n * 3 + Math.sin(now * 1.6 + n * 2) * 4, 198 - u * 34, 3 + u * 5, 3 + u * 5, `rgba(255,246,228,${0.13 * Math.sin(Math.PI * u)})`); } } A.loaf(208, 205, 0.9, 1); oil(258, 206, 0.8, now); put(300, 246, 1, () => { box(-4, -24, 6, 26, '#8a5f40', 2); limb([[0, -20], [24, -17]], '#6b4a32', 4); limb([[0, 0], [24, -3]], '#6b4a32', 4); }); put(118, 250, 1, () => { poly([[-22, 0], [-12, -7], [8, -5], [20, -8], [26, 0], [10, 4], [-8, 3]], '#c98a9a'); limb([[-16, -2], [4, -2], [16, -4]], '#a36778', 1.6); }); }); },
    /** 从街上看：满街都黑了，只有一扇窗亮着，窗里只有保罗一个人的影子 */
    outside({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [60, 24, 12], hills: ['#2c3160', '#232650'] }); lens(v, 0.6, () => { box(-1500, 206, 3400, 900, '#34345c'); for (let n = -8; n < 14; n++) A.block(n * 66, 214, 60, 44 + RN[n + 40] * 50, { time: 'night', seed: n + 90 }); }); lens(v, 1, () => { flat(230, '#3f3a58'); box(150, 30, 900, 204, '#655668'); box(142, 20, 916, 13, '#52445a', 2); for (let n = 0; n < 20; n++) box(160 + RN[n + 14] * 500, 50 + RN[n + 44] * 170, 16, 3, 'rgba(30,20,50,.22)'); box(356, 134, 54, 100, '#3a2a38', 2); glow(252, 136, 130, 0.5, '255,190,100'); box(196, 84, 116, 92, '#4a3240', 3); box(202, 90, 104, 80, '#ffcf82', 2); g.save(); g.beginPath(); g.rect(202, 90, 104, 80); g.clip(); const sh = '#5a3038', q = Math.sin(now * 2.4), x = 232 + Math.sin(now * 0.7) * 8; poly([[x - 13, 176], [x - 11, 134], [x + 11, 134], [x + 13, 176]], sh); oval(x, 120, 9, 11, sh); poly([[x + 1, 124], [x + 9, 122], [x + 6, 136]], sh); limb([[x + 6, 138], [x + 17, 144], [x + 24, 128 - q * 5]], sh, 6); g.restore(); limb([[254, 90], [254, 170]], '#4a3240', 3); box(190, 174, 128, 6, '#52445a'); poly([[200, 234], [308, 234], [270, 330], [130, 330]], 'rgba(255,196,110,.14)'); }); },
    road: (X) => damascus(X, 0), roadDown: (X) => damascus(X, 1),
    brothers(X) { const { now, p } = X, v = cam(p, now); T.room(v, now, { time: 'day', wall: '#c9a98a', base: '#7a8a6a', door: 370, wins: [70, 220], shelf: null }); lens(v, 1, () => play(X)); },
    /** 两条路：一条往耶路撒冷，一条往荒野 */
    fork({ now, p, s }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 112, 17], hills: null }); lens(v, 0.4, () => { S.ridge(186, 22, '#a88a96', 0.01, 2); A.holy(40, 172, 0.34, 'dawn'); for (let n = 0; n < 9; n++) A.block(-40 + n * 20, 182, 18, 9 + RN[n] * 9, { time: 'dawn', seed: n }); }); lens(v, 1, () => { flat(204, tone('#cfae78', 'dawn')); const c = tone('#ecd9ae', 'dawn'); poly([[150, 330], [180, 262], [90, 226], [52, 206], [66, 206], [112, 222], [204, 254], [250, 330]], c); poly([[170, 330], [196, 256], [290, 228], [380, 206], [396, 206], [310, 234], [236, 262], [250, 330]], c); for (const [x, y, k] of [[30, 250, 0.9], [360, 256, 1.1], [420, 226, 0.7]]) rock(x, y, k); const u = ramp(s, 0.5, 6); person('paul', lerp(212, 312, u), lerp(256, 229, u), { k: lerp(0.62, 0.42, u), step: u < 1 ? now * 5 : null }); }); },
    desert({ now, p, s }) { const v = cam(p, now); sky('night', v, now, { sun: [90, 24, 12], hills: null }); lens(v, 0.1, () => S.stars(1, now * 1.2)); lens(v, 0.4, () => { poly([[-1500, 220], [-200, 170], [-60, 150], [20, 86], [70, 80], [110, 140], [210, 176], [300, 120], [350, 66], [420, 60], [470, 130], [1900, 170], [1900, 300], [-1500, 300]], '#3a3560'); }); lens(v, 1, () => { flat(212, '#6a5a72'); S.ridge(226, 9, '#7a677a', 0.011, 3); for (const [x, y, k] of [[60, 250, 1.4], [330, 246, 1.8], [370, 256, 1]]) rock(x, y, k, '#5f5070', '#4a3f5c'); S.dust(258, now, 0.08, '220,210,240'); const u = ramp(s, 0, 9), x = lerp(120, 260, s / 9); person('paul', Math.min(x, 262), 242, { step: s < 9 ? now * 4.2 : null, nod: lerp(0.2, -0.1, u) }); }); },
    gate({ now, p, s }) { const v = cam(p, now), t = (c) => tone(c, 'dawn'); sky('dawn', v, now, { sun: [60, 116, 17], hills: ['#8f7f98', '#94866c'] }); lens(v, 1, () => { flat(222, t('#d1b488')); box(150, 84, 1500, 150, t('#d6b98c')); for (let n = 0; n < 24; n++) box(152 + n * 30, 70, 20, 16, t('#d6b98c')); for (const x of [212, 330]) { box(x - 26, 36, 52, 198, t('#e2c89c')); for (let q = 0; q < 3; q++) box(x - 26 + q * 19, 24, 14, 14, t('#e2c89c')); } box(238, 66, 66, 168, t('#e2c89c')); g.beginPath(); g.moveTo(244, 234); g.lineTo(244, 136); g.arc(271, 136, 27, Math.PI, 0); g.lineTo(298, 234); g.closePath(); g.fillStyle = '#ffdc9a'; g.fill(); A.crowd(248, 294, 230, 4, now, { k: 0.9, seed: 14, spread: 3, time: 'dawn' }); poly([[-900, 330], [120, 250], [244, 234], [298, 234], [260, 262], [120, 330]], t('#ecd8ac')); person('paul', lerp(70, 206, ramp(s, 0, 5)), 246, { step: s < 5 ? now * 5 : null }); }); },
    door({ now, p, s }) { const v = cam(p, now), o = p.open; alley(v, now, 'dusk', o, 1); lens(v, 1, () => { if (o > 0.3) fade(ramp(o, 0.3, 0.8), () => person('peter', 292, 236, { face: -1, h1: [14, -54], nod: 0.04 })); person('paul', 206, 244, { h1: [lerp(34, 10, o), lerp(-72, -44, o)], nod: 0.22 * o }); }); },
    days: (X) => floorTalk(X, 0), daysTwo: (X) => floorTalk(X, 1),
    james({ now, p, s }) { const v = cam(p, now); A.upper(v, now, { time: 'day', lit: 0, wind: 0.1 }); lens(v, 1, () => { const u = ramp(s, 0, 2.6); person('jbrother', lerp(60, 164, u), 243, { step: u < 1 ? now * 5 : null, h1: [30, -62] }); person('paul', 226, 243, { face: -1, h1: [30, -62] }); person('peter', 288, 243, { face: -1 }); }); },
    north(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'day', hills: ['#93a0b5', '#8f9a7c'], coast: 1, ground: '#cdb688' }); lens(v, 1, () => play(X)); },
    /** 从前：天快黑，母亲把孩子叫进屋 */
    call({ now, p, s }) { const v = cam(p, now); farm(v, now, 'dusk'); lens(v, 1, () => { const u = ramp(s, 0.8, 4.4); person('woman2', 334, 238, { face: -1, h1: [32, -72 + Math.sin(now * 5) * 4], lean: 0.1 }); for (const [w, x, k] of [['child', 130, 0.7], ['child', 92, 0.6]]) { const q = lerp(x, x + 150, u); person(w, q, 244 + (k < 0.65 ? 4 : 0), { k, step: u < 1 ? now * 8 + x : null }); } oval(168, 246, 7, 7, '#c0562f'); limb([[162, 244], [174, 247]], '#f0d9a0', 1.6); }); },
    /** 推磨的女人，过路的人 */
    mill({ now, p, s, B }) { const v = cam(p, now), m = B.p.m; farm(v, now, 'day'); lens(v, 1, () => { const u = m ? 1 : ramp(s, 0, 2.4), stop = m ? ramp(s, 0.4, 1) : 0, x = lerp(20, 146, u); T.pack(x, 243, 1, 1); person('man2', x, 243, { step: u < 1 ? now * 5 : null, h1: [30, -68 + Math.sin(now * 3) * 4 * u] }); person('woman', 196, 243, { face: -1, h1: [12, -54] });
        const a = m ? 0.6 : now * 2.2, hx = 270 + Math.cos(a) * 15, hy = 210 + Math.sin(a) * 4; const tx = 306, f = -1; box(244, 224, 52, 18, '#8c8078', 4); oval(270, 224, 26, 7, '#a89c92'); box(249, 212, 42, 10, '#9a8e84', 3); oval(270, 212, 21, 5.4, '#b8aca0'); oval(270, 212, 4, 1.4, '#4a3a34'); limb([[hx, hy + 3], [hx, hy - 9]], '#6b4a32', 3.4); for (let n = 0; n < 12; n++) oval(246 + RN[n] * 50, 242 + RN[n + 9] * 4, 2.4, 1, '#f3e6c4');
        person('millw', tx, 245, { face: f, sit: 0.46, seat: 14, lean: lerp(0.35, 0.05, stop), nod: lerp(0.2, -0.08, stop), h1: [lerp(tx - hx, 14, stop), lerp(hy - 8 - 245, -58, stop)], h2: [tx - hx - 4, hy - 6 - 245] }); limb([[tx - 4, 239], [tx + 22, 240]], '#5c6b7a', 11); oval(tx + 30, 241, 5, 3.6, '#7a4c30'); }); },
    /** 晚上聚在一起 */
    meet({ now, p }) { const v = cam(p, now); T.room(v, now, { time: 'night', lit: 1, wall: '#cda880', base: '#8a6a4a', door: 20, wins: [200], shelf: null, rug: '#8f4a3c' }); lens(v, 1, () => { glow(200, 170, 200, 0.4); A.crowd(-60, 460, 232, 14, now, { k: 1.7, arms: 0.7, seed: 33, spread: 4, time: 'day' }); const w = (n) => Math.sin(now * 1.8 + n) * 4; person('woman', 90, 244, { h1: [18, -98 + w(0)], h2: [6, -100 + w(1)], nod: -0.12 }); person('man', 148, 244, { h1: [16, -96 + w(2)], nod: -0.1 }); person('millw', 206, 245, { h1: [22, -58], h2: [18, -56], nod: 0.25 }); person('elder', 262, 244, { face: -1, h1: [20, -98 + w(3)], h2: [6, -102 + w(4)], nod: -0.12 }); person('man2', 318, 244, { face: -1, h1: [14, -94 + w(5)], nod: -0.1 }); oil(236, 246, 1, now); }); },
  };
  /** 大马士革路上：扫罗带着人走；光来了，他倒在地上 */
  function damascus({ now, p, s }, hit) {
    const v = cam(p, now); road(v, hit ? 0 : now, { time: 'noon', ground: '#d6bd8e', hills: ['#b3a5b0', '#a99d7c'] }); lens(v, 0.6, () => { for (let n = 0; n < 7; n++) A.block(330 + n * 24, 214, 24, 18 + RN[n + 5] * 22, { time: 'day', seed: n + 40 }); }); lens(v, 1, () => { if (!hit) { person('helper', 110, 241, { step: now * 5.4 + 2 }); person('tguard', 156, 241, { step: now * 5.4 + 1 }); person('saulp', 222, 243, { step: now * 5.6, h1: [16, -50] }); } else { const u = ramp(s, 0.2, 1.2), k = p.L * ramp(s, 0, 0.8); person('helper', 92, 241, { h1: [14, -92], h2: [10, -88], lean: -0.14 }); person('tguard', 136, 241, { h1: [16, -92], lean: -0.12 }); if (u < 0.5) person('saulp', 222, 243, { lean: 0.5 * u, h1: [16, -92] }); else A.bowing('saulp', 222, 243, 1, { face: 1 }); g.save(); S.above(226, 240, k * 0.72, now, '255,250,224'); glow(226, 120, 150, 0.35 * k, '255,250,226'); g.restore(); } });
  }
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
