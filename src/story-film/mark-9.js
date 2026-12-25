// 《马可福音》第 9 章，「讲成故事」的写法：山上的光，山下一个抓着儿子袖子的父亲；「我信，求你帮助我的不信」；争谁最大的十二个人中间站着一个孩子。
// 耶稣只画成一团光（X.jesus），云里的声音只画云和光。布景与人物在 gospel-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

const START = {
  told: { cx: 200, cy: 145, z: 1, m: 0 },
  climb: { cx: 200, cy: 140, z: 0.9, x: 0 },
  summit: { cx: 200, cy: 145, z: 1, m: 0, b: 1, two: 0, cloud: 0 },
  after: { cx: 200, cy: 145, z: 1.1, m: 0, cloud: 1 },
  down: { cx: 200, cy: 140, z: 1, m: 0, x: 0 },
  foot: { cx: 200, cy: 145, z: 1, m: 0, L: 0 },
  fit: { cx: 200, cy: 160, z: 1.2, m: 0, k: 0, shake: 0 },
  hearth: { cx: 220, cy: 150, z: 1.1, x: 0 },
  river: { cx: 200, cy: 150, z: 1, x: 0 },
  rise: { cx: 200, cy: 160, z: 1.3, m: 0, up: 0, shake: 0, L: 1.1 },
  brush: { cx: 200, cy: 160, z: 1.3, m: 0 },
  inside: { cx: 200, cy: 150, z: 1, m: 0 },
  way: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  twelve: { cx: 200, cy: 150, z: 1, m: 0, c: 0, L: 1 },
  other: { cx: 200, cy: 145, z: 1, x: 0 },
  cup: { cx: 200, cy: 150, z: 1.2 },
  stone: { cx: 200, cy: 150, z: 1 },
  fire: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  salt: { cx: 200, cy: 160, z: 1.2, m: 0, give: 0 },
  held: { cx: 214, cy: 160, z: 1.2 },
  south: { cx: 200, cy: 145, z: 1.1, x: 0 },
};
export const BEATS = chain(START, [
  ['有些人在尝到死的滋味以前', 'told', 7, { cx: 210, cy: 146, z: 1.1 }],
  ['他说的是谁', 'told', 5, { m: 1, cx: 116, cy: 156, z: 1.9 }],
  ['上了一座高山', 'climb', 8, { x: 1, cx: 214, cy: 126, z: 0.95 }],
  ['忽然眯起了眼睛', 'summit', 6, { b: 1.3, cx: 132, cy: 160, z: 1.8 }],
  ['耶稣在他们面前变了样子', 'summit', 8, { m: 1, b: 1.6, cx: 226, cy: 138, z: 1.05 }],
  ['光里还有两个人在同他说话', 'summit', 8, { m: 1, b: 1.6, two: 1, cx: 262, cy: 152, z: 1.6 }],
  ['三个人都吓坏了', 'summit', 6, { m: 2, b: 1.6, two: 1, cx: 116, cy: 172, z: 2 }],
  ['让我们搭三座棚子', 'summit', 8, { m: 3, b: 1.6, two: 1, cx: 200, cy: 150, z: 1.1 }],
  ['一朵云过来', 'summit', 7, { m: 4, b: 1.6, two: 1, cloud: 1, cx: 200, cy: 132, z: 0.95 }],
  ['这是我亲爱的儿子', 'summit', 8, { m: 4, b: 1.6, two: 1, cloud: 1.4, cx: 150, cy: 150, z: 1.5 }],
  ['云散了', 'after', 7, { cloud: 0, cx: 200, cy: 148, z: 1.05 }],
  ['下山的时候，耶稣嘱咐他们', 'down', 7, { x: 0.5, cx: 214, cy: 140, z: 1.05 }],
  ['三个人落在后面', 'down', 7, { m: 1, x: 0.8, cx: 146, cy: 152, z: 1.8 }],
  ['以利亚已经来过了', 'down', 7, { m: 2, x: 0.8, cx: 240, cy: 150, z: 1.5 }],
  ['山下传来吵架的声音', 'down', 5, { m: 3, x: 1, cx: 290, cy: 156, z: 0.95 }],
  ['山下围着一大群人', 'foot', 7, { cx: 200, cy: 140, z: 0.95 }],
  ['手紧紧抓着儿子的袖子', 'foot', 7, { m: 1, cx: 196, cy: 178, z: 2.3 }],
  ['你们在同他们争论什么', 'foot', 7, { m: 2, L: 1, cx: 226, cy: 148, z: 1.1 }],
  ['开口的是那个父亲', 'foot', 8, { m: 3, L: 1, cx: 232, cy: 164, z: 1.8 }],
  ['身体僵得像木头', 'fit', 7, { m: 0, cx: 196, cy: 196, z: 1.6 }],
  ['他们却办不到', 'foot', 6, { m: 4, L: 1, cx: 326, cy: 158, z: 1.9 }],
  ['唉，不信的世代啊', 'foot', 7, { m: 4, L: 1.2, cx: 214, cy: 140, z: 0.95 }],
  ['周围的人往后退', 'fit', 8, { m: 1, shake: 1, cx: 200, cy: 164, z: 1.05 }],
  ['用手垫住孩子的头', 'fit', 8, { m: 1, shake: 0.4, k: 1, cx: 160, cy: 206, z: 2.3 }],
  ['从小就这样', 'fit', 5, { m: 2, shake: 0.2, k: 1, cx: 196, cy: 172, z: 1.5 }],
  ['家里生了火，他要守着', 'hearth', 8, { x: 1, cx: 300, cy: 176, z: 1.5 }],
  ['他找过不少人', 'river', 9, { x: 1, cx: 150, cy: 152, z: 1.1 }],
  ['耶稣把这几个字还给他', 'fit', 7, { m: 2, shake: 0, k: 1, cx: 218, cy: 166, z: 1.45 }],
  ['信？他当然信', 'fit', 8, { m: 2, shake: 0, k: 1, cx: 142, cy: 184, z: 2.6 }],
  ['求你帮助我的不信', 'fit', 9, { m: 3, shake: 0, k: 1, cx: 170, cy: 170, z: 1.9 }],
  ['两句话撞在一起', 'fit', 6, { m: 3, shake: 0, k: 1, cx: 196, cy: 142, z: 0.92 }],
  ['人群又跑着聚拢过来', 'rise', 7, { shake: 1, L: 1.6, cx: 214, cy: 152, z: 1.15 }],
  ['太静了', 'rise', 6, { m: 1, shake: 0, L: 1, cx: 200, cy: 196, z: 1.9 }],
  ['一动也不敢动', 'rise', 5, { m: 1, shake: 0, L: 1, cx: 146, cy: 178, z: 2.7 }],
  ['耶稣拉着孩子的手', 'rise', 9, { m: 2, up: 1, L: 1.3, cx: 222, cy: 164, z: 1.6 }],
  ['把他身上的土一点一点拍掉', 'brush', 9, { cx: 196, cy: 176, z: 2.1 }],
  ['为什么我们没能把它赶出去呢', 'inside', 8, { cx: 204, cy: 156, z: 1.25 }],
  ['耶稣又说了一遍', 'way', 7, { x: 0.5, cx: 236, cy: 148, z: 1.05 }],
  ['后面争了起来', 'way', 8, { m: 1, x: 0.8, cx: 128, cy: 156, z: 1.5 }],
  ['十二个人都不出声了', 'twelve', 8, { m: 0, cx: 200, cy: 150, z: 1 }],
  ['谁想做第一', 'twelve', 7, { m: 0, L: 1.2, cx: 236, cy: 176, z: 1.6 }],
  ['让他站在中间', 'twelve', 8, { m: 1, c: 1, cx: 200, cy: 152, z: 1.15 }],
  ['耶稣把他抱在怀里', 'twelve', 8, { m: 2, c: 1, L: 1.25, cx: 222, cy: 194, z: 2.3 }],
  ['约翰想起了一件事', 'other', 8, { x: 1, cx: 190, cy: 154, z: 1.25 }],
  ['有人在路边递给他们一杯水', 'cup', 8, { cx: 196, cy: 180, z: 2.1 }],
  ['拴一块大磨石', 'stone', 8, { cx: 200, cy: 206, z: 1.8 }],
  ['那个孩子还靠在耶稣怀里', 'held', 6, { cx: 210, cy: 170, z: 1.5 }],
  ['耶稣的话越说越重', 'fire', 7, { cx: 180, cy: 140, z: 0.95 }],
  ['残废着进入生命', 'fire', 9, { m: 1, x: 1, cx: 246, cy: 152, z: 1.3 }],
  ['彼得的两只手搁在膝上', 'salt', 6, { m: 0, cx: 108, cy: 186, z: 2.5 }],
  ['桌上有一小碟盐', 'salt', 7, { m: 1, cx: 206, cy: 214, z: 2.8 }],
  ['路上争过的那几个人', 'salt', 9, { m: 2, give: 1, cx: 250, cy: 176, z: 1.7 }],
  ['再上路的时候，他们往南走', 'south', 9, { x: 1, cx: 216, cy: 142, z: 0.95 }],
]);

/** 几章马可共用的姿势和小零件（每一章各带一份，不互相 import） */
const props = (K, S, X) => {
  const { g } = K, { person, poly, limb, box, oval, put } = S;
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
  return { br, P, sitting, kneel, bowed, inBed, pace, row };
};

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...GOSPEL_FOLK,
    lad: { ...GOSPEL_FOLK.boy, top: '#d9b26a', cloth: '#d9b26a', shade: '#b8914c', sash: '#7a5a3a', hair: '#3a2a22' },
    kid: { ...GOSPEL_FOLK.girl, top: '#7fa3c8', cloth: '#7fa3c8', shade: '#5f82a6', sash: '#e9c27a' },
    healer: { ...GOSPEL_FOLK.bearer3, gown: 1 },
  });
  const X = gospelStage(S, K), { A } = X, { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, jar, oil, flat, bush, rock, staff } = S;
  const { br, P, sitting, kneel, pace, row } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, mod = (x, n) => ((x % n) + n) % n;
  /** 大山脚下 */
  const footland = (v, now, time = 'day') => {
    const t = (c) => A.tone(c, time); sky(time, v, now, { sun: time === 'day' ? [330, 20, 14] : null, hills: null });
    lens(v, 0.26, () => { poly([[-420, 260], [-240, 96], [-90, 40], [20, -34], [88, -58], [150, -28], [250, 50], [380, 110], [620, 200], [900, 260]], t('#8f93a8')); poly([[-90, 40], [20, -34], [88, -58], [150, -28], [250, 50], [206, 40], [178, 60], [140, 30], [108, 58], [70, 24], [34, 54], [-6, 22], [-40, 50]], t('#f4f2ea')); poly([[88, -58], [150, -28], [250, 50], [206, 40], [178, 60], [140, 30], [122, 44]], t('#d5d8e2')); });
    lens(v, 0.5, () => { S.ridge(204, 30, t('#8a9a70'), 0.012, 2); }); lens(v, 0.72, () => { flat(208, t('#9fa866')); for (const [x, k] of [[-220, 0.8], [-110, 0.7], [470, 0.9], [610, 0.8]]) X.olive(x, 214, k, now, time); });
    lens(v, 1, () => { flat(230, t('#b9ac74')); for (let n = 0; n < 80; n++) { const x = -640 + RN[n] * 1640, y = 238 + RN[n + 100] * 66; if (n % 3) limb([[x, y], [x + Math.sin(now + n) * 1.3, y - 7]], t(n % 2 ? '#8f9450' : '#cfc68a'), 1.8); else oval(x, y, 6 + RN[n + 50] * 8, 2, t('#a3935f')); } });
  };
  /** 山顶：脚下是云 */
  const top = (v, now) => {
    wash(['#3f7fb8', '#86b8d4', '#dfe6d6']); lens(v, 0.14, () => { glow(60, 30, 120, 0.6, '255,236,190'); oval(60, 30, 13, 13, '#fff0c6'); });
    lens(v, 0.3, () => { S.ridge(214, 22, '#9aa6bc', 0.012, 1); for (let n = 0; n < 26; n++) oval(-520 + n * 56 + Math.sin(now * 0.12 + n) * 10, 214 + (n % 3) * 7, 50, 15, n % 2 ? '#f3f3ec' : '#e2e8ea'); });
    lens(v, 0.7, () => { poly([[-1500, 1100], [-1500, 262], [-300, 250], [-120, 214], [-30, 222], [90, 206], [260, 212], [330, 192], [430, 206], [540, 246], [1900, 262], [1900, 1100]], '#a39a8c'); });
    lens(v, 1, () => { poly([[-1500, 1300], [-1500, 300], [-420, 288], [-200, 250], [-60, 238], [120, 236], [300, 234], [470, 240], [640, 276], [1900, 300], [1900, 1300]], '#b8ad98'); for (let n = 0; n < 34; n++) oval(-160 + RN[n] * 720, 246 + RN[n + 60] * 50, 8 + RN[n + 90] * 12, 2.4, n % 2 ? '#a0947f' : '#cfc5b0'); for (const [x, k] of [[-40, 1.4], [386, 1.6], [430, 1], [-110, 1]]) rock(x, 246, k, '#a0968a', '#7f766c'); for (let n = 0; n < 26; n++) { const x = -60 + RN[n + 12] * 480; limb([[x, 250 + (n % 5) * 8], [x + 3 + Math.sin(now * 2 + n) * 2, 242 + (n % 5) * 8]], '#8f9a5c', 1.8); } });
  };
  /** 直挺挺躺在地上的孩子：脚在 x，头朝左；up 0 躺着 → 1 站起来 */
  const lying = (x, y, up, sh, now, o = {}) => { const j = Math.sin(now * 23) * 0.05 * sh, q = cl(up); oval(x - 38 * (1 - q), y + 2, lerp(48, 16, q), 4, 'rgba(40,24,30,.22)'); put(x, lerp(y - 9, y, q), 1, () => person('lad', 0, 0, { k: 0.8, h1: sh > 0.1 ? [17, -58 + Math.sin(now * 19) * 5] : [6, -38], h2: sh > 0.1 ? [-10, -62 + Math.cos(now * 21) * 5] : null, nod: sh * 0.12 * Math.sin(now * 17), ...o }), -Math.PI / 2 * (1 - q) + j); };
  const puffs = (x, y, now, a, w = 120) => { for (let n = 0; n < 9; n++) { const u = mod(now * 0.55 + n / 9, 1); oval(x + (RN[n + 7] - 0.5) * w, y - u * 26, 6 + u * 9, 3 + u * 6, `rgba(214,190,140,${0.5 * a * (1 - u)})`); } };
  const gang = ['peter', 'andrew', 'james', 'john', 'philipg', 'bartholomew', 'levi', 'thomas', 'jamesalph', 'thaddaeus', 'simonz', 'judas'];

  const F = {
    /** 上一章那条路上。m 1 门徒互相看 */
    told({ now, p, B }) { const v = cam(p, now), m = B.p.m; X.road(v, now, { time: 'day' }); lens(v, 1, () => { X.jesus(296, 251, now, {}); [['thomas', 30, 1], ['james', 76, 1], ['peter', 122, m ? -1 : 1], ['john', 168, m ? -1 : 1], ['levi', 366, -1]].forEach(([w, x, f], n) => P(w, x, 250 + (n % 2) * 3, { face: f, breath: br(now, n), nod: m ? 0.06 : 0, h1: m && n === 2 ? [14, -54] : null })); }); },
    /** 上山：四个影子一路往上 */
    climb({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / (B.dur - 0.3)), st = u < 1 ? now * 4 : null; sky('day', v, now, { sun: [60, 24, 14], hills: ['#a9a8b8', '#93998f'], y: 214 });
      lens(v, 0.5, () => { poly([[120, 1100], [170, 220], [300, 90], [420, -30], [520, -90], [700, 40], [1000, 260], [1900, 300], [1900, 1100]], '#a49c98'); poly([[420, -30], [520, -90], [700, 40], [610, 20], [560, 44], [510, 4], [470, 30]], '#f2f0e8'); });
      const yy = (x) => 262 - 0.36 * (x - 20) + Math.sin(x * 0.05) * 2;
      lens(v, 1, () => { const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, yy(cl(x, -300, 900))]); q.push([1900, 1300]); poly(q, '#b5a88c'); for (let n = 0; n < 70; n++) { const x = -280 + RN[n] * 1100, y = yy(x) + 12 + RN[n + 80] * 120; if (n % 3) oval(x, y, 7 + RN[n + 9] * 14, 3, n % 2 ? '#9a8d72' : '#cabda0'); else rock(x, y + 6, 0.4 + RN[n + 5] * 0.5, '#a0968a', '#82796e'); } limb(Array.from({ length: 60 }, (_, n) => [-280 + n * 20, yy(-280 + n * 20) + 4]), '#d8ccb0', 9);
        const d = u * 84; X.jesus(236 + d, yy(236 + d) + 4, now, { lean: st ? 0.2 : 0 }); ['peter', 'james', 'john'].forEach((w, n) => { const x = 176 - n * 48 + d; P(w, x, yy(x) + 5, { step: st && st + n * 1.3, lean: 0.24, h1: [16, -40], breath: br(now, n) }); }); });
      lens(v, 1.1, () => { for (let n = 0; n < 9; n++) { const x = mod(n * 130 + now * 120, 1200) - 400, y = 40 + RN[n + 3] * 170; limb([[x, y], [x + 40, y - 6]], 'rgba(255,255,255,.35)', 1.6); } });
    },
    /** 山顶。b 光有多亮，two 1 那两位出现，cloud 云罩下来；m 0 眯眼、1 看、2 吓坏、3 说搭棚子、4 云 */
    summit({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5), c = cl(p.cloud), ex = cl((p.b - 1) / 0.6); top(v, now);
      lens(v, 1, () => {
        glow(286, 170, 230 * (0.4 + 0.6 * ex), 0.95 * ex, '255,252,240'); if (p.two > 0.45) { P('elijah', 236, 246, { rim: 1, rimC: '255,255,255', h1: [22, -58 + w * 2], breath: br(now) }); P('mosesold', 340, 246, { face: -1, rim: 1, rimC: '255,255,255', h1: [22, -56 - w * 2], breath: br(now, 1) }); }
        X.jesus(288, 246, now, { bright: p.b, h: 106 + 8 * ex }); glow(288, 190, 150, 1.2 * Math.max(0, 1 - Math.abs(p.two - 0.45) * 3) * (B.p.two ? 1 : 0), '255,255,255');
        const shade = [[15, -101], [15, -100]]; const hide = m === 0 || m === 1; P('john', 40, 250, { lean: -0.12, h1: hide ? shade[0] : m === 4 ? [15, -101] : null, nod: 0.1, breath: br(now, 2), ...RIM }); P('james', 84, 248, { lean: m === 4 ? -0.2 : -0.08, h1: hide || m === 4 ? shade[1] : null, nod: 0.08, breath: br(now, 3), ...RIM });
        if (m === 2) kneel('peter', 132, 252, { lean: -0.08, h1: [16, -66], h2: [12, -70], breath: br(now) * 2, shin: '#3a617d', ...RIM }); else P('peter', 132, 252, { lean: m === 3 ? 0.06 : -0.06, h1: m === 0 || m === 1 ? [15, -101] : m === 3 ? [32, -74 + w * 6] : [15, -100], h2: m === 3 ? [26, -90 - w * 6] : null, breath: br(now), ...RIM });
      });
      if (c > 0.01) { lens(v, 1.1, () => { for (let n = 0; n < 26; n++) { const x = -260 + (n % 9) * 118 + Math.sin(now * 0.25 + n) * 16, y = -60 + Math.floor(n / 9) * 74 - (1 - c) * 240 + (n % 2) * 24; oval(x, y, 96, 46, `rgba(${n % 2 ? '244,244,240' : '226,232,238'},${0.62 * c})`); } }); g.fillStyle = `rgba(246,246,240,${0.34 * c})`; g.fillRect(-900, -900, 2400, 2000); if (p.cloud > 1) lens(v, 0.8, () => S.above(230, 200, (p.cloud - 1) * 2.6, now, '255,246,214')); }
    },
    /** 云散了，只剩耶稣 */
    after({ now, p }) {
      const v = cam(p, now), c = cl(p.cloud); top(v, now);
      lens(v, 1, () => { X.jesus(270, 246, now, {}); P('john', 60, 250, { face: -1, breath: br(now, 2) }); P('james', 108, 248, { nod: -0.12, breath: br(now, 3) }); P('peter', 164, 252, { breath: br(now), h1: [14, -50], ...RIM }); });
      if (c > 0.01) { lens(v, 1.1, () => { for (let n = 0; n < 18; n++) oval(-260 + (n % 9) * 118 + (n % 2 ? 1 : -1) * (1 - c) * 300, 20 + Math.floor(n / 9) * 90 - (1 - c) * 120, 96, 46, `rgba(240,242,240,${0.7 * c})`); }); g.fillStyle = `rgba(246,246,240,${0.4 * c})`; g.fillRect(-900, -900, 2400, 2000); }
    },
    /** 下山。m 1 小声议论、2 回答、3 听见吵架 */
    down({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = pace(p.x, B.p.x, now, 4.4), d = p.x * 80 - 60, yy = (x) => 226 + 0.12 * (cl(x, -200, 500) - 100); sky('day', v, now, { sun: [330, 20, 14], hills: null }); lens(v, 0.26, () => { /* 刚下来的那座雪山，在他们身后 */ poly([[-500, 260], [-330, 80], [-200, -10], [-90, -70], [-30, -44], [40, 20], [130, 90], [260, 160], [420, 210], [620, 260]], '#8f93a8'); poly([[-200, -10], [-90, -70], [-30, -44], [40, 20], [84, 56], [40, 52], [14, 76], [-24, 44], [-56, 72], [-96, 36], [-130, 64], [-170, 30], [-214, 40]], '#f4f2ea'); poly([[-90, -70], [-30, -44], [40, 20], [84, 56], [40, 52], [14, 76], [-24, 44], [-50, 62]], '#d5d8e2'); }); lens(v, 0.4, () => S.ridge(206, 16, '#93998f', 0.013, 3));
      lens(v, 0.6, () => { flat(222, '#a8ad74'); A.crowd(330, 470, 226, 26, now, { k: 0.7, seed: 20, spread: 10, arms: m === 3 ? 0.4 : 0 }); });
      lens(v, 1, () => { const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, yy(x)]); q.push([1900, 1300]); poly(q, '#b9ac8a'); limb(Array.from({ length: 40 }, (_, n) => [-280 + n * 22, yy(-280 + n * 22) + 12]), '#dccfae', 13); for (let n = 0; n < 40; n++) { const x = -260 + RN[n] * 800; rock(x, yy(x) + 34 + RN[n + 80] * 60, 0.3 + RN[n + 5] * 0.4, '#a0968a', '#82796e'); }
        const jx = 276 + d; X.jesus(jx, yy(jx) + 10, now, { lean: st ? 0.14 : m === 2 ? -0.1 : 0, bright: m === 2 ? 1.15 : 1 });
        [['john', 92, 1], ['james', 140, m === 1 ? 1 : 1], ['peter', 186, m === 1 ? -1 : 1]].forEach(([w, x0, f], n) => { const x = x0 + d; P(w, x, yy(x) + 12, { face: f, step: st && st + n, lean: m === 1 ? 0.12 : 0, h1: m === 1 ? [18, -58] : m === 2 && n === 2 ? [24, -62] : null, nod: m === 1 ? 0.12 : m === 3 ? -0.1 : 0, breath: br(now, n), ...RIM }); }); });
    },
    /** 山脚。m 0 争论、1 父亲抓着袖子、2 耶稣问、3 父亲开口、4 门徒低头 */
    foot({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = (n) => Math.sin(now * 4 + n * 2) * 4, on = m >= 2; footland(v, now);
      lens(v, 0.84, () => A.crowd(-220, 620, 222, 46, now, { k: 1.25, seed: 5, spread: 12, face: 0 }));
      lens(v, 1, () => {
        P('scribe2', 46, 242, { h1: on ? null : [30, -74 + w(1)], breath: br(now, 1) }); P('scribe', 96, 244, { h1: on ? null : [34, -66 + w(0)], h2: on ? null : [28, -84 - w(0)], breath: br(now) });
        P('thomas', 312, 242, { face: on ? -1 : -1, h1: on ? null : [30, -70 + w(2)], nod: m === 4 ? 0.36 : 0, breath: br(now, 2) }); P('andrew', 352, 245, { face: -1, h1: on ? null : [24, -80 - w(3)], nod: m === 4 ? 0.4 : 0, breath: br(now, 3) }); if (m !== 1) P('bartholomew', 392, 242, { face: -1, nod: m === 4 ? 0.3 : 0 });
        if (p.L > 0.02) X.jesus(268, 245, now, { bright: p.L, a: cl(p.L * 1.4) });
        P('lad', 206, 249, { k: 0.8, nod: 0.26, breath: br(now, 4), h2: [-9, -52], ...(on ? RIM : {}) }); P('fatherb', 172, 248, { nod: m === 1 ? 0.2 : 0, h1: [27, -46], h2: m === 3 ? [36, -72 + w(0) * 0.5] : null, lean: m === 3 ? 0.08 : 0, breath: br(now, 5), ...(on ? RIM : {}) });
      });
    },
    /** 孩子倒在地上。m 0 说从前的样子、1 抽搐、2 父亲跪着答话、3 他喊出来 */
    fit({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, kn = m > 0, sh = p.shake; footland(v, now, m === 0 ? 'dusk' : 'day');
      if (m > 0) lens(v, 0.84, () => { A.crowd(-330, -20, 222, 24, now, { k: 1.25, seed: 5, spread: 12, face: 1 }); A.crowd(360, 700, 222, 24, now, { k: 1.25, seed: 15, spread: 12, face: -1 }); });
      lens(v, 1, () => {
        if (m > 0) { X.jesus(292, 246, now, { bright: m === 2 && !sh ? 1.2 : 1.1, lean: m >= 2 ? -0.1 : 0 }); P('scribe', 20, 243, { lean: -0.1 }); P('andrew', 366, 244, { face: -1, lean: -0.06, nod: 0.14 }); }
        if (sh > 0.05) puffs(200, 252, now, sh); lying(m ? 236 : 250, 252, 0, m ? sh : 0, now, { ...(m ? RIM : {}) });
        if (kn) { const cry = m === 3; kneel('fatherb', 128, 254, { lean: cry ? 0.02 : 0.4, nod: cry ? -0.4 : p.shake > 0.1 ? 0.3 : m === 2 ? -0.1 : 0.2, h1: [cry ? 32 : 34, cry ? -20 : -9], h2: cry ? [32, -74 + Math.sin(now * 5) * 2] : [28, -12], shin: '#476143', breath: br(now) * (cry ? 2 : 1), ...RIM }); } else P('fatherb', 124, 250, { lean: 0.36, h1: [34, -34], h2: [28, -40], step: null });
      });
    },
    /** 家里的火：父亲把孩子拦住 */
    hearth({ now, p, B }) {
      const v = cam(p, now), x = lerp(262, 312, p.x), st = pace(p.x, B.p.x, now, 4); X.bethany(v, now, { time: 'night', fire: 1, lit: 0.3 });
      lens(v, 1, () => { glow(368, 220, 150, 0.4, '255,150,70'); P('lad', x, 246, { k: 0.8, step: st, lean: 0.2, h1: [22, -56], rim: 0.5, rimC: '255,170,90' }); P('fatherb', x - 50, 246, { step: st, lean: 0.26, h1: [44, -44], h2: [40, -58], rim: 0.3, rimC: '255,170,90', breath: br(now) }); });
    },
    /** 河边：两个人走远路，去找一个又一个人 */
    river({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / (B.dur - 0.4)), st = u < 1 ? now * 3.8 : null, x = lerp(-60, 62, u); X.jordan(v, now, { time: 'dusk', crowd: 0 });
      lens(v, 1, () => { P('lad', x + 6, 238, { k: 0.8, step: st, h2: [-14, -44], nod: 0.14 }); P('fatherb', x - 34, 241, { step: st && st + 1, h1: [27, -42], lean: 0.1, nod: 0.1 }); limb([[x - 48, 172], [x - 38, 196]], '#8a6438', 2.6); oval(x - 49, 190, 9, 11, '#a8845a'); });
    },
    /** 赶出去。m 0 斥责、1 不动了、2 拉他起来 */
    rise({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; footland(v, now); lens(v, 0.84, () => { A.crowd(-300, 40, 222, 26, now, { k: 1.25, seed: 5, spread: 12, face: 1 }); A.crowd(330, 700, 222, 26, now, { k: 1.25, seed: 15, spread: 12, face: -1 }); });
      lens(v, 1, () => { if (m === 0) glow(200, 240, 150, 0.6 * p.L, '255,244,210'); X.jesus(282, 246, now, { bright: p.L, lean: m ? -0.24 : -0.08, h: 108, to: [lerp(214, 246, p.up), lerp(232, 200, p.up)], grip: m === 2 ? 1 : 0 }); P('andrew', 366, 244, { face: -1, nod: 0.14 }); P('scribe', 20, 243, { nod: 0.1 });
        if (p.shake > 0.05) puffs(200, 252, now, p.shake); lying(236, 252, p.up, p.shake, now, m === 2 ? { h1: [lerp(16, 14, p.up), lerp(-62, -64, p.up)], ...RIM } : RIM);
        kneel('fatherb', 128, 254, { lean: lerp(0.3, 0.04, p.up), nod: lerp(0.3, -0.2, p.up), h1: [lerp(32, 26, p.up), lerp(-14, -44, p.up)], h2: [lerp(26, 22, p.up), lerp(-16, -48, p.up)], shin: '#476143', breath: m === 1 ? 0 : br(now), ...RIM }); });
    },
    /** 替他拍土 */
    brush({ now, p }) {
      const v = cam(p, now), u = Math.sin(now * 3.2); footland(v, now); lens(v, 0.84, () => A.crowd(-300, 620, 222, 40, now, { k: 1.25, seed: 5, spread: 12 }));
      lens(v, 1, () => { X.jesus(300, 246, now, {}); P('lad', 218, 252, { k: 0.8, face: -1, breath: br(now, 1), h1: [15, -52], ...RIM }); kneel('fatherb', 170, 254, { lean: 0.1, nod: 0.02, h1: [38, -58 + u * 9], h2: [34, -44], shin: '#476143', breath: br(now), ...RIM }); for (let n = 0; n < 8; n++) { const q = mod(now * 0.5 + n / 8, 1); oval(208 + (RN[n] - 0.5) * 22 - q * 12, 204 + q * 38, 2.6 + q * 3, 1.8 + q * 2, `rgba(206,182,134,${0.8 * (1 - q)})`); } });
    },
    /** 进了屋子，私下问 */
    inside({ now, p }) { const v = cam(p, now); X.house(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { X.jesus(250, HOUSE.floor, now, { h: LIGHT.sit }); sitting('thomas', 106, 242, { nod: 0.2, breath: br(now), ...RIM }); sitting('andrew', 172, 247, { lean: 0.12, h1: [30, -42 + Math.sin(now * 2) * 2], h2: [24, -36], breath: br(now, 1), ...RIM }); sitting('bartholomew', 320, 243, { face: -1, nod: 0.14, breath: br(now, 2), ...RIM }); }); },
    /** 回加利利的路。m 0 耶稣说、1 后面争起来 */
    way({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = pace(p.x, B.p.x, now, 4.6), d = p.x * 70 - 50, w = (n) => Math.sin(now * 5 + n * 2) * 6; X.road(v, now, { time: 'day' });
      lens(v, 1, () => { X.jesus(316 + d, 249, now, { lean: st ? 0.16 : 0 }); const f = m ? [1, -1, 1, -1, 1] : [1, 1, 1, 1, 1]; [['simonz', 14], ['james', 60], ['john', 106], ['peter', 154], ['levi', 204]].forEach(([q, x], n) => P(q, x + d, 249 + (n % 2) * 4, { face: f[n], step: st && !m ? st + n : null, h1: m && n < 4 ? [n % 2 ? 26 : 30, -72 + w(n)] : null, h2: m && n < 4 ? [22, -88 - w(n + 2)] : null, lean: m ? 0.1 : 0, breath: br(now, n) })); });
    },
    /** 迦百农的屋里，十二个人。m 1 孩子站在中间、2 抱在怀里 */
    twelve({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.house(v, now, { time: 'dusk', lit: 1 });
      lens(v, 1, () => {
        [78, 118, 158, 292, 330, 368].forEach((x, n) => person(gang[n + 6], x, 235, { k: 0.94, face: n < 3 ? 1 : -1, nod: m ? 0.12 : 0.26, breath: br(now, n) }));
        X.jesus(238, HOUSE.floor, now, { h: LIGHT.sit + 4, bright: p.L, lean: m === 2 ? -0.05 : 0, to: [212, 214], grip: m === 1 ? cl(p.c) : 0 });
        if (m === 2) X.jesus(238, 246, now, { h: 54, bright: 0.5, w: 0.3 });
        [58, 104, 150, 300, 344, 386].forEach((x, n) => sitting(gang[n], x, 250 - (n === 2 || n === 3 ? 0 : 3), { face: n < 3 ? 1 : -1, nod: m ? 0.06 : 0.3, breath: br(now, n + 6), ...RIM }));
        if (m === 1) { const x = lerp(150, 206, p.c), st = pace(p.c, B.p.c, now, 6); P('kid', x, 251, { k: 0.6, face: 1, step: st, breath: br(now), ...RIM }); }
        if (m === 2) { person('kid', 230, 250, { k: 0.6, sit: 1, seat: 12, legs: 'cross', face: -1, h1: [17, -26], h2: [12, -24], breath: br(now), ...RIM }); glow(232, 218, 46, 0.5, '255,240,200'); }
      });
    },
    held: (o) => F.twelve({ ...o, B: { ...o.B, p: { ...o.B.p, m: 2 } }, p: { ...o.p, L: 1.1, c: 1 } }),
    /** 约翰拦住过的那个人 */
    other({ now, p, B }) {
      const v = cam(p, now), x = lerp(70, 128, p.x), st = pace(p.x, B.p.x, now); X.town(v, now, { crowd: 10 });
      lens(v, 1, () => { box(262, 230, 44, 14, '#857a76', 3); person('woman2', 284, 244, { sit: 1, seat: 16, face: -1, nod: 0.1, breath: br(now) }); P('healer', 222, 245, { face: st ? 1 : -1, h1: st ? [40, -66] : [22, -52], h2: st ? [36, -72] : [16, -48], breath: br(now, 1) }); P('john', x, 246, { step: st, h1: [34, -74], h2: st ? null : [28, -60], lean: 0.08 }); P('james', x - 48, 244, { step: st, h1: st ? null : [26, -58] }); });
    },
    /** 一杯水 */
    cup({ now, p }) { const v = cam(p, now); X.road(v, now, {}); lens(v, 1, () => { P('motherlaw', 156, 250, { lean: 0.08, h1: [36, -60], h2: [32, -54], breath: br(now) }); jar(128, 254, 0.9); P('philipg', 244, 251, { face: -1, h1: [38, -58], h2: [33, -53], breath: br(now, 1) }); X.cup(200, 198, 1, 0); oval(200, 181, 6, 1.7, '#8fc3d4'); P('levi', 300, 249, { face: -1 }); }); },
    /** 磨石：没有人，只有石头、绳子和海 */
    stone({ now, p }) {
      const v = cam(p, now); X.lake(v, now, { time: 'dusk', boat: 0, nets: 0, far: 1 });
      lens(v, 1, () => { oval(186, 252, 62, 7, 'rgba(40,20,40,.3)'); put(190, 214, 1, () => { box(-52, 6, 104, 32, '#6f5d5e', 9); oval(0, 34, 52, 12, '#5d4c50'); oval(0, 6, 52, 17, '#b09a90'); for (let n = 0; n < 12; n++) { const a = n * 0.524; limb([[Math.cos(a) * 17, 6 + Math.sin(a) * 5.6], [Math.cos(a + 0.2) * 47, 6 + Math.sin(a + 0.2) * 15]], '#8d776f', 2); } oval(0, 6, 12, 4.4, '#33262f'); for (let n = 0; n < 7; n++) limb([[-44 + n * 14, 20 + (n % 2) * 6], [-38 + n * 14, 22 + (n % 2) * 6]], '#84706d', 2); limb([[2, 6], [0, -3], [20, 6], [44, 18], [47, 36], [58, 43], [84, 38], [104, 44], [86, 52], [66, 47]], '#c9a46a', 4.4); limb([[-3, 7], [-12, 0], [-34, 8], [-51, 18], [-50, 36], [-40, 44], [0, 48], [44, 42]], '#b08a50', 4.4); }); });
    },
    /** 夜里的山谷：谷底是火，坡上有人拄着拐，朝亮的地方走 */
    fire({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, x = lerp(150, 262, p.x), st = pace(p.x, B.p.x, now, 3.2), yy = (q) => 244 - 0.16 * (cl(q, 40, 460) - 40); sky('night', v, now, { sun: null, hills: ['#2a2750', '#221f42'], y: 196 });
      lens(v, 0.6, () => { flat(206, '#1b1836'); for (let n = 0; n < 5; n++) S.blaze(-88 + n * 44, 224 + (n % 3) * 4, 40, 52 + (n % 3) * 20, now, 0.72); });
      lens(v, 1, () => { const q = [[-1500, 1300]]; for (let u = -1500; u <= 1900; u += 20) q.push([u, yy(u)]); q.push([1900, 1300]); poly(q, '#3a3458'); limb(Array.from({ length: 30 }, (_, n) => [n * 24 - 60, yy(n * 24 - 60) + 8]), '#5d5478', 12); glow(392, 130, 190, 0.85, '255,232,170'); glow(392, 130, 80, 0.8, '255,250,226');
        if (m) { staff(x + 17, yy(x) + 8, 70); limb([[x + 11, yy(x) - 62], [x + 23, yy(x) - 62]], '#8a5a34', 4); P('hired', x, yy(x) + 9, { step: st, lean: 0.16, h1: [17, -56], nod: -0.1, rim: 0.6, rimC: LIGHT.rim }); } });
    },
    /** 桌边。m 0 彼得看手、1 一碟盐、2 约翰把饼先给别人 */
    salt({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.house(v, now, { time: 'dusk', lit: 1 });
      lens(v, 1, () => { X.jesus(206, 234, now, { h: LIGHT.sit + 8, bright: 1.1 }); sitting('peter', 104, 236, { nod: m === 2 ? -0.05 : 0.4, h1: [27, -36], h2: [22, -33], breath: br(now), ...RIM }); sitting('andrew', 152, 234, { nod: 0.08, breath: br(now, 1), ...RIM });
        const q = p.give; sitting('john', 268, 236, { face: 1, h1: [lerp(16, 36, q), lerp(-34, -38, q)], h2: [15, -30], breath: br(now, 2), ...RIM }); sitting('james', 328, 236, { face: -1, h1: [lerp(18, 25, q), lerp(-22, -36, q)], nod: 0.04, breath: br(now, 3), ...RIM });
        A.table(216, 257, 280); A.loaf(150, 235, 0.85); oval(208, 234, 15, 4.4, '#b8743f'); oval(208, 232.6, 12, 3, '#8a5530'); poly([[197, 233], [203, 226], [209, 224], [215, 227], [219, 233]], '#fbf8f0'); for (let n = 0; n < 9; n++) oval(200 + n * 2.1, 230 - (n % 3) * 1.6, 0.9, 0.9, '#d9dee4'); X.cup(240, 235, 0.7); X.cup(180, 235, 0.7);
        if (m < 2 && q < 0.02) A.loaf(286, 235, 0.85); else { A.loaf(268 + lerp(18, 40, q), 236 + lerp(-34, -38, q), 0.55, 1); A.loaf(288, 235, 0.55, 1); } });
    },
    /** 往南走 */
    south({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / (B.dur - 0.3)), st = u < 1 ? now * 4.4 : null, d = u * 80 - 30; X.road(v, now, { time: 'dusk' });
      lens(v, 1, () => { X.jesus(290 + d, 249, now, { lean: st ? 0.16 : 0 }); [['levi', 30], ['james', 78], ['john', 124], ['peter', 172]].forEach(([w, x], n) => P(w, x + d, 249 + (n % 2) * 4, { step: st && st + n * 1.4, breath: br(now, n) })); });
    },
  };
  return F;
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
