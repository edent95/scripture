// 《撒母耳记上》第 29 章，「讲成故事」的写法：大卫跟着敌人的军队去打自己的人，一步一步走近；最后是敌人不要他，把他打发回家。
// 镜头：p 里的 cx、cy、z。亚吉（青绿袍、王冠）和非利士兵（蓝灰衣、红头巾）照第 27、28 章；亚比筛照第 26 章。
import { lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';
import { RN, chain } from './people.js';

/** 非利士兵：和第 27、28 章一样，蓝灰衣、红头巾 */
const PHIL = { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' }, PHILS = { phil: PHIL, phil2: { ...PHIL, skin: '#a56b45' }, phil3: { ...PHIL, skin: '#9a623f', hair: '#2a1c1a' } };
/** 这几章共用的小零件（每章各抄一份，不互相 import） */
const extras = (S) => {
  const { poly, limb, box, oval, glow, fade, put, person } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 腰上的刀 */
  const sword = (x, y, f = 1, k = 1) => put(x, y, k, () => { limb([[7, -51], [-15, -20]], '#5a3a2a', 5); limb([[7, -51], [11, -57]], '#e8cf9a', 3.4); limb([[3, -54], [12, -48]], '#e8cf9a', 2.6); }, 0, f);
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a87a48', 2.6); poly([[-3.4, -h + 1], [0, -h - 13], [3.4, -h + 1]], '#dfe3e2'); }, rot);
  /** 扫罗的矛：杆子中间有一段金色，每一章都一样 */
  const kspear = (x, y, h = 112, rot = 0) => { spear(x, y, h, rot); put(x, y, 1, () => limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.2), rot); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'], GREY = ['#5f7590', '#56698a', '#6a7f98', '#4f627c'];
  /** 远处的小人。kind 0 百姓、1 以色列兵、2 非利士兵（红头巾） */
  const mini = (x, y, k, i, kind = 0, lean = 0) => { const c = kind === 2 ? GREY[i % 4] : ROBE[i % 7]; poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); const h = x + lean * 1.2; oval(h, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); if (kind === 2) oval(h, y - 18.2 * k, 3.2 * k, 2 * k, '#c4573f'); else oval(h - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (kind && i % 2 === 0) limb([[x + 4.8 * k, y], [x + 5.4 * k, y - 26 * k]], '#a87a48', 0.9 * k); };
  /** 一群小人；go 往哪边走（每秒几格），走出右边从左边回来 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, kind = 0, go = 0, o = 0, lean = 0 } = {}) => { const w = Math.ceil((x1 - x0) / gap) * gap; for (let r = 0; r < rows; r++) for (let n = 0; n * gap < w; n++) { const i = (r * 37 + n * 11 + o) % 300, u = n * gap + (r % 2) * gap * 0.5 + (RN[i] - 0.5) * gap * 0.6 + now * go; mini(x0 + (((u % w) + w) % w), y + r * step + RN[i + 200] * 3 - (go ? Math.abs(Math.sin(now * 5 + i)) * 1.4 : 0), k * (1 + r * 0.09), i, kind, lean); } };
  const shade = (a, c = '8,10,34') => { if (a > 0.01) S.g0(`rgba(${c},${a})`); };
  /** 倒在地上的盾牌 */
  const shield = (x, y, k, c = '#8a5a34') => put(x, y, k, () => { oval(0, 2, 26, 8, 'rgba(40,20,20,.25)'); oval(0, 0, 24, 9, c); oval(0, -1, 19, 6.6, '#b07a46'); oval(0, -2, 5, 2.6, '#e8cf9a'); });
  return { br, ov, sword, spear, kspear, mini, throng, shade, shield };
};
/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const MORE = {
  ...PHILS,
  achish: { ...FOLK.man, skin: '#a0653f', hair: '#3a2a22', beard: '#3a2a22', top: '#2f7a74', cloth: '#2f7a74', shade: '#225c58', sash: '#e0a040', edge: '#f4cf7d', crown: 1 },
  abishai: { ...FOLK.joab, armour: 0, cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#3f6f8f', beard: '#3f2a1f', hair: '#3f2a1f' },
  lord1: { ...FOLK.man, skin: '#a86f48', hair: '#1d1518', top: '#8f3f3a', cloth: '#8f3f3a', shade: '#6d2e2c', sash: '#e0b060', edge: '#f4cf7d', beard: '#1d1518', turban: '#e0b060' }, lord2: { ...FOLK.man, skin: '#a26a44', hair: '#5a4a40', top: '#5f7a5a', cloth: '#5f7a5a', shade: '#486045', sash: '#e0b060', edge: '#f4cf7d', beard: '#5a4a40', turban: '#d9b36a' }, lord3: { ...FOLK.man, skin: '#9a623f', hair: '#1d1518', top: '#6a4f7c', cloth: '#6a4f7c', shade: '#503a60', sash: '#e0b060', edge: '#f4cf7d', beard: '#1d1518', turban: '#c98a4a' },
  d1: { ...FOLK.brother, gown: 0 }, d2: { ...FOLK.man2, gown: 0 }, d3: { ...FOLK.sailor2, beard: '#33221c' }, d4: { ...FOLK.man, gown: 0, cloth: '#a87858', top: '#a87858', shade: '#865c42' },
};
const HALT = { cx: 200, cy: 146, z: 0.8, fwd: 0, ang: 0, pt: 0, nod: 0, mute: 0 };
const ASIDE = { cx: 200, cy: 150, z: 1, oath: 0, dn: 0.1, an: 0, go: 0, beg: 0, touch: 0, late: 0 };
const START = {
  march: { cx: 420, cy: 140, z: 0.66, hilt: 0 }, spring: { cx: 200, cy: 140, z: 0.7 }, halt: HALT, haltB: { ...HALT, fwd: 1, ang: 1, nod: 1 }, haltC: { ...HALT, fwd: 1, ang: 1, nod: 1, pt: 1 },
  fear: { cx: 200, cy: 150, z: 0.8, go: 0 }, song: { cx: 200, cy: 150, z: 1 }, fallen: { cx: 200, cy: 170, z: 1.1 }, aside: ASIDE,
  night: { cx: 200, cy: 150, z: 1 }, split: { cx: 200, cy: 140, z: 1, go: 0 }, look: { cx: 200, cy: 150, z: 1.1, back: 0 },
};
export const BEATS = chain(START, [
  ['这是开战前几天的事', 'march', 8, { cx: 660, cy: 142, z: 0.8 }],
  ['走在最后面的那一队', 'march', 6, { cx: 110, cy: 156, z: 1.1 }],
  ['领头的人叫大卫', 'march', 7, { cx: 176, cy: 160, z: 2 }],
  ['旁边是亚吉', 'march', 6, { cx: 226, cy: 156, z: 1.55 }],
  ['要去打谁', 'spring', 7, { cx: 200, cy: 146, z: 0.82 }],
  ['扫罗在那里。约拿单也在那里', 'spring', 7, { cx: 184, cy: 170, z: 1.7 }],
  ['大卫跟着队伍走', 'march', 6, { cx: 172, cy: 214, z: 2.3 }],
  ['他的刀要朝哪一边', 'march', 6, { cx: 184, cy: 186, z: 3, hilt: 1 }],
  ['队伍停住了', 'halt', 6, { cx: 214, cy: 146, z: 0.78 }],
  ['这些希伯来人在这里干什么', 'halt', 6, { cx: 296, cy: 160, z: 1.8, ang: 0.45 }],
  ['亚吉走上前去', 'halt', 6, { cx: 226, cy: 160, z: 1.35, fwd: 1, ang: 0.2 }],
  ['大卫站在后面，低着头', 'halt', 8, { cx: 96, cy: 158, z: 2, fwd: 1, nod: 1 }],
  ['首领们发怒了', 'halt', 6, { cx: 268, cy: 160, z: 1.65, ang: 1 }],
  ['他们想的是开战以后的事', 'fear', 8, { go: 1, cx: 216, cy: 164, z: 1.12 }],
  ['一个首领指着自己的兵', 'haltB', 7, { cx: 336, cy: 156, z: 1.4, pt: 1 }],
  ['他们还记得一首歌', 'song', 8, { cx: 190, cy: 158, z: 1.3 }],
  ['那时候倒下的', 'fallen', 6, { cx: 206, cy: 190, z: 1.7 }],
  ['亚吉张了张嘴', 'haltC', 5, { cx: 212, cy: 146, z: 2.1, mute: 1, pt: 0, ang: 0.5 }],
  ['亚吉把大卫叫到一边', 'aside', 6, { cx: 196, cy: 152, z: 1.15 }],
  ['我指着活着的耶和华起誓', 'aside', 7, { cx: 226, cy: 144, z: 1.9, oath: 1 }],
  ['从你来到我这里的那天', 'aside', 6, { cx: 158, cy: 150, z: 2.3, oath: 0, dn: 0.5 }],
  ['亚吉停了一下', 'aside', 6, { cx: 236, cy: 146, z: 2.3, an: 0.35 }],
  ['现在你回去吧', 'aside', 6, { cx: 190, cy: 156, z: 1.3, go: 1, an: 0 }],
  ['回去。这一仗', 'aside', 6, { cx: 156, cy: 160, z: 1.9, go: 0, dn: 0.2, late: 0.5 }],
  ['「我做了什么？」他说', 'aside', 5, { cx: 176, cy: 160, z: 1.6, beg: 1, dn: -0.05, late: 0.6 }],
  ['说的是亚吉，还是扫罗', 'aside', 7, { cx: 150, cy: 132, z: 3, beg: 0.2, late: 1 }],
  ['亚吉没有追问', 'aside', 6, { cx: 196, cy: 152, z: 1.8, touch: 1, beg: 0 }],
  ['首领们已经把话说死了', 'aside', 6, { cx: 392, cy: 156, z: 1.35, touch: 0 }],
  ['那一夜，大卫坐在火边', 'night', 8, { cx: 210, cy: 160, z: 1.35 }],
  ['天刚亮，大卫的人背起东西', 'split', 7, { cx: 200, cy: 156, z: 1.15, go: 0.35 }],
  ['两边背对着背', 'split', 7, { cx: 200, cy: 136, z: 0.62, go: 1 }],
  ['他不用选了', 'look', 7, { cx: 214, cy: 146, z: 1.9, back: 1 }],
  ['走在前面的人加快了脚步', 'look', 8, { cx: 60, cy: 150, z: 0.85, back: 0 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(feathered(bibleStage(K, MORE), ['phil', 'phil2', 'phil3'])), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, tree, cam, flat, sky, tent, rock, dust } = S;
  S.g0 = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  const { br, ov, sword, spear, kspear, throng, shade, shield } = extras(S);
  const at = (B, t) => B.at.startsWith(t);
  const ground = (now, v, c = '#cdb07c', road = '#dfc692') => { flat(214, c); poly([[-1500, 238], [1900, 230], [1900, 276], [-1500, 284]], road); for (let n = 0; n < 40; n++) { const x = -600 + ((((n * 53 - now * v) % 1500) + 1500) % 1500); if (n % 3) oval(x, 228 + RN[n] * 60, 3 + RN[n + 9] * 3, 1.6, 'rgba(120,90,56,.45)'); else { const y = 220 + RN[n] * 10; for (const q of [-3, 0, 3]) limb([[x, y], [x + q, y - 7]], '#8f8a4c', 1.8); } } };
  const pack = (x, y, k = 1, c = '#8a5f42') => put(x, y, k, () => { oval(0, 0, 11, 14, c); limb([[-9, -5], [9, -5]], 'rgba(50,30,20,.45)', 2); limb([[-10, 5], [10, 5]], 'rgba(50,30,20,.45)', 2); });
  const haltSet = ({ now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 44, 14], hills: ['#a8a484', '#94906a'], y: 196 });
    lens(v, 0.75, () => throng(210, 1000, 206, 4, 12, now, { k: 1, kind: 2 }));
    lens(v, 1, () => {
      ground(now, 0); throng(330, 900, 226, 3, 17, now, { k: 1.25, kind: 2, o: 5 });
      ['d4', 'd2', 'd3', 'abishai'].forEach((w, n) => person(w, -40 + n * 34, 236 + (n % 2) * 5, { k: 0.97, face: 1, nod: 0.1, breath: br(now, n), h1: [15, -56] })); [-40, 28].forEach((x) => spear(x + 15, 240, 98));
      person('david', 104, 244, { k: 1, face: 1, nod: 0.46 * p.nod, breath: br(now, 2) }); sword(104, 244);
      const f = p.fwd, ax = lerp(148, 206, f), wk = Math.abs(ax - 148) > 2 && f < 0.97;
      person('achish', ax, 244, { k: 1.02, face: 1, step: wk ? now * 6 : null, breath: br(now), nod: 0.26 * p.mute, h1: p.mute > 0.02 ? [lerp(30, 10, p.mute), lerp(-62, -48, p.mute)] : [lerp(8, 30, f), lerp(-42, -62 - Math.sin(now * 1.8) * 3, f)], h2: at(B, '大卫站') ? [-26, -60] : null });
      const A = p.ang, P = p.pt; [['lord2', 352, 240], ['lord3', 318, 238], ['lord1', 280, 244]].forEach(([w, x, y], n) => { const turn = n === 2 && P > 0.5; person(w, x, y, { k: 1.02, face: turn ? 1 : -1, lean: turn ? 0.02 : 0.16 * A, breath: br(now, n + 4) * (1 + A), h1: n === 2 ? (turn ? [36, -74 + Math.sin(now * 2) * 2] : [lerp(9, 37, A), lerp(-42, -76 + Math.sin(now * 3) * 3, A)]) : n === 1 ? [lerp(9, 20, A), lerp(-42, -90 + Math.sin(now * 4) * 4, A)] : [13, -54], h2: n === 0 ? [15, -50] : null }); });
    });
  };
  return {
    /** 行军：队伍往右走，大卫和他的人在最后面 */
    march({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [300, 46, 14], hills: ['#a8a484', '#94906a'], y: 196 });
      lens(v, 0.72, () => { throng(-200, 1300, 204, 4, 11, now, { k: 0.95, kind: 2, go: 14 }); for (let n = 0; n < 7; n++) S.banner(60 + ((n * 210 + now * 14) % 1480) - 200, 214, 52, n % 2 ? '#c2413c' : '#e0a040', now); }); dust(208, now, 0.24);
      lens(v, 1, () => {
        ground(now, 26);
        throng(620, 1500, 226, 4, 17, now, { k: 1.3, kind: 2, o: 3, go: 0 });
        ['phil', 'phil2', 'phil3', 'phil', 'phil2', 'phil3', 'phil2'].forEach((w, n) => { const x = 316 + n * 42, y = 240 + (n % 2) * 8, st = now * 4.6 + n; person(w, x, y, { k: 1, face: 1, step: st, h1: [18, -56], breath: 0 }); spear(x + 18, y - 2, 106); });
        ['d4', 'd1', 'd3', 'd2', 'd4', 'abishai'].forEach((w, n) => { const x = -80 + n * 38, y = 238 + (n % 2) * 7; pack(x - 12, y - 66, 0.9, n % 2 ? '#8a5f42' : '#6f6a58'); person(w, x, y, { k: 0.97, face: 1, step: now * 4.6 + n * 1.3, nod: 0.14, h1: [16, -56] }); if (n % 2) spear(x + 16, y - 2, 100); });
        person('achish', 250, 242, { k: 1.03, face: 1, step: now * 4.6 + 2, nod: -0.05 });
        const h = p.hilt; person('david', 178, 246, { k: 1.03, face: 1, step: now * 4.6, nod: 0.24 + 0.1 * h, h1: h > 0.02 ? [lerp(8, 13, h), lerp(-42, -57, h)] : null }); sword(178, 246, 1, 1.03); if (h > 0.3) oval(178 + 12.5, 246 - 58, 4.6, 4.4, FOLK.david.skin);
      }); dust(262, now, 0.13);
    },
    /** 以色列的营，在泉水边 */
    spring({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 50, 14], hills: ['#93a586', '#7a8c66'], y: 186 });
      lens(v, 0.7, () => { for (let n = 0; n < 15; n++) put(-240 + n * 62, 204 + (n % 3) * 5, 0.55, () => { poly([[-40, 0], [0, -44], [40, 0]], n % 2 ? '#d8c9a8' : '#b9a27c'); poly([[0, -44], [40, 0], [14, 0]], '#97815e'); }); throng(-300, 760, 214, 2, 17, now, { k: 1, kind: 1 }); });
      lens(v, 1, () => { flat(222, '#9fa668'); rock(286, 236, 2, '#a39480', '#857662'); rock(330, 238, 1.6, '#958672', '#776954'); oval(300, 258, 96, 17, '#5f93a8'); oval(300, 256, 84, 12, '#7fb2c2'); for (let n = 0; n < 6; n++) { const u = ov(now * 0.3 + n / 6); limb([[262 + n * 14, 254 + (n % 3) * 4], [272 + n * 14, 253 + (n % 3) * 4]], `rgba(240,250,250,${0.7 * Math.sin(Math.PI * u)})`, 1.8); } limb([[288, 226], [290, 250]], '#cfe6ea', 5);
        tent(40, 234, 1.05, 0, '#7a4a5a', '#5a3442'); person('saul', 122, 244, { k: 1.16, face: 1, breath: br(now), h1: [14, -56] }); kspear(122 + 16, 244, 128);
        person('jonathan', 212, 246, { k: 1, face: 1, breath: br(now, 2), nod: -0.04, h1: [16, -60] }); S.heldBow(229, 186, 74); person('servant', 392, 250, { k: 0.95, face: -1, lean: 0.7, h1: [30, -14] }); });
    },
    halt: haltSet, haltB: haltSet, haltC: haltSet,
    /** 首领们担心的事：打起来以后，背后那一小队转过身 */
    fear({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { hills: ['#7a3a38', '#5c2a30'], y: 190 });
      lens(v, 0.8, () => throng(420, 1200, 206, 3, 13, now, { k: 1, kind: 1, lean: -1.4 }));
      lens(v, 1, () => { flat(218, '#6d3a34'); throng(196, 336, 224, 5, 15, now, { k: 1.3, kind: 2, lean: 1.8, step: 11 }); throng(352, 900, 224, 5, 15, now, { k: 1.3, kind: 1, lean: -1.8, step: 11, o: 4 }); const q = p.go, X = lerp(-40, 118, q);
        ['d1', 'd2', 'd3'].forEach((w, n) => { const x = X - 42 - n * 32; person(w, x, 244 + n * 6, { k: 0.86, face: 1, lean: 0.22, step: q < 0.97 ? now * 7 + n : null, h1: [22, -62] }); spear(x + 14, 240 + n * 6, 82, 0.5); });
        person('david', X, 250, { k: 0.95, face: 1, lean: 0.14, step: q < 0.97 ? now * 7 : null, h1: [27, -86] }); limb([[X + 26, 168], [X + 44, 128]], '#e6ebea', 4); limb([[X + 19, 164], [X + 32, 170]], '#e8cf9a', 3); }); shade(0.2, '40,8,16');
    },
    /** 女人们跳着舞唱歌 */
    song({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 44, 14], hills: ['#b0a986', '#97906c'], y: 196 });
      lens(v, 1, () => { flat(222, '#d6b884'); S.house(-70, 224, 1.4); S.house(20, 222, 1.1, 0, '#cfae84', '#a98a62'); throng(270, 760, 224, 3, 16, now, { k: 1.15, kind: 1, go: -12 });
        [['woman', 74], ['woman2', 132], ['woman', 190], ['woman2', 246]].forEach(([w, x], n) => { const h = Math.abs(Math.sin(now * 3 + n * 0.8)) * 7, f = n % 2 ? -1 : 1, t = Math.sin(now * 3 + n) * 0.16, y = 250 + (n % 2) * 6 - h; oval(x, 252 + (n % 2) * 6, 20, 4, 'rgba(90,60,30,.25)'); person(w, x, y, { k: 0.98, face: f, lean: t, step: now * 3 + n, h1: [13, -110], h2: [-18, -98] }); put(x + f * 13, y - 110, 1, () => { oval(0, 0, 11, 11, '#8a4f2c'); oval(0, 0, 8.4, 8.4, '#f0ddb4'); for (let q = 0; q < 6; q++) oval(Math.cos(q * 1.05 + now) * 10, Math.sin(q * 1.05 + now) * 10, 1.8, 1.8, '#f4cf7d'); }); });
        person('david', 330, 252, { k: 1, face: -1, step: now * 4, nod: 0.05 }); });
    },
    fallen({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 150, 16], hills: ['#8a5668', '#6a4458'], y: 196 });
      lens(v, 1, () => { flat(216, '#8a6250'); for (let n = 0; n < 30; n++) { const x = -260 + n * 30, w = Math.sin(now * 1.2 + n) * 2; for (const q of [-4, 0, 4]) limb([[x, 226 + (n % 5) * 13], [x + q + w, 214 + (n % 5) * 13]], '#a98a52', 1.8); }
        for (const [x, y, r] of [[90, 236, 1.5], [330, 232, 1.45], [230, 262, 1.62], [430, 254, 1.5]]) put(x, y, 1, () => { limb([[-54, 4], [44, -4]], '#a87a48', 3); poly([[43, -8], [60, -5], [44, 0]], '#dfe3e2'); }, r - 1.5);
        shield(150, 234, 1.2); shield(292, 254, 1.4, '#7a4a30'); shield(60, 262, 1.3); shield(396, 236, 1.1); // 红头巾散在草里
        for (const [x, y, f] of [[222, 238, 1], [350, 264, -1]]) put(x, y, 1.5, () => { const w = Math.sin(now * 1.6 + x) * 1.6; poly([[6, -3], [22, -5 + w], [36, 0 - w], [30, 4], [16, 2], [4, 3]], '#a84632'); oval(0, -3, 13, 6.4, '#c4573f', -0.12); oval(-2, -6, 9, 4.6, '#d56a50', -0.2); oval(1, -3.4, 6, 2.2, '#8f3a2a'); }, 0, f); });
    },
    /** 亚吉的帐篷旁边，两个人 */
    aside({ now, p, B }) {
      const v = cam(p, now), L = p.late; sky('day', v, now, { sun: [66, lerp(60, 150, L), 15], hills: ['#a8a484', '#94906a'], y: 196 });
      if (L > 0.01) fade(L, () => sky('dusk', v, now, { sun: [66, lerp(60, 150, L), 16], hills: ['#a0626a', '#7c4c5c'], y: 196 }));
      lens(v, 0.75, () => throng(300, 900, 208, 3, 15, now, { k: 1, kind: 2 }));
      lens(v, 1, () => { flat(218, L > 0.5 ? '#b08a68' : '#cdb07c'); tent(330, 226, 1.3, 0.25 * L, '#a03c36', '#762b2b'); S.banner(376, 226, 112, '#e0a040', now);
        [['lord1', 404], ['lord3', 440], ['lord2', 474]].forEach(([w, x], n) => person(w, x, 242 + (n % 2) * 5, { k: 1, face: n === 2 ? -1 : 1, breath: br(now, n), nod: 0.05, h1: n === 1 ? [22, -58 + Math.sin(now * 2) * 3] : [13, -52], h2: [12, -48] }));
        const T = p.touch, G = p.go, O = p.oath, b = p.beg; person('david', 154, 246, { k: 1.02, face: 1, nod: p.dn, breath: br(now, 2) * (1 + b), h1: b > 0.02 ? [lerp(8, 30, b), lerp(-42, -56, b)] : null, h2: b > 0.02 ? [lerp(-5, 22, b), lerp(-40, -50, b)] : null }); sword(154, 246);
        person('achish', lerp(232, 206, T), 246, { k: 1.03, face: -1, nod: p.an + 0.04, breath: br(now), h1: O > 0.02 ? [lerp(8, 27, O), lerp(-42, -109, O)] : G > 0.02 ? [lerp(8, 37, G), lerp(-42, -70, G)] : T > 0.02 ? [lerp(8, 38, T), lerp(-42, -74, T)] : [9, -44] }); }); if (L > 0) shade(0.1 * L, '60,20,40');
    },
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 34, 11], hills: ['#2a3158', '#1c2244'], y: 186 });
      lens(v, 0.6, () => S.ridge(204, 26, '#171c3a', 0.012, 2));
      lens(v, 1, () => { flat(222, '#2b2a44'); glow(222, 246, 150, 0.4, '255,150,70');
        for (const [x, y, c] of [[40, 250, '#5a4a4c'], [96, 262, '#46506a'], [372, 264, '#5a5244'], [392, 248, '#4a4664'], [-20, 268, '#5a4a4c']]) { oval(x, y, 34, 9, c); oval(x - 30, y - 5, 7, 7, '#2a1c1a'); oval(x + 6, y - 5, 22, 7, c); }
        S.poly([[196, 258], [250, 254], [252, 260], [198, 264]], '#4a342c'); blaze(224, 258, 24, 32, now); person('david', 160, 258, { k: 1.08, face: 1, sit: 1, seat: 12, nod: -0.1, lean: 0.1, breath: br(now), h1: [22, -26], h2: [18, -24], rim: 0.35, rimC: '255,170,90' }); person('abishai', 292, 258, { k: 1, face: -1, sit: 1, seat: 12, lean: 0.34, nod: 0.5, breath: br(now, 3) }); });
    },
    /** 天亮：两支队伍背对着背 */
    split({ now, p }) {
      const v = cam(p, now), q = p.go; sky('dawn', v, now, { sun: [360, 150, 17], hills: ['#a87a7a', '#8a6464'], y: 192 });
      lens(v, 1, () => { flat(212, '#c09a72'); poly([[-1500, 238], [1900, 232], [1900, 276], [-1500, 282]], '#d8b78c'); const R0 = 232 + q * 120, L1 = 168 - q * 120;
        throng(R0 + 150, R0 + 900, 222, 5, 15, now, { k: 1.15, kind: 2 }); ['phil', 'phil3', 'phil2', 'phil'].forEach((w, n) => { const x = R0 + 24 + n * 40, y = 242 + (n % 2) * 8; person(w, x, y, { face: 1, step: now * 4.6 + n, h1: [18, -56] }); spear(x + 18, y - 2, 104); });
        ['david', 'abishai', 'd1', 'd3', 'd4', 'd2', 'd1'].forEach((w, n) => { const x = L1 - 24 - n * 38, y = 246 - (n % 2) * 8; if (n) pack(x + 12, y - 66, 0.9, n % 2 ? '#8a5f42' : '#6f6a58'); person(w, x, y, { k: n ? 0.97 : 1.02, face: -1, step: now * 4.6 + n * 1.2, nod: 0.08, h1: [16, -56] }); if (n % 2) spear(x - 16, y - 2, 98); }); throng(L1 - 620, L1 - 270, 228, 3, 17, now, { k: 1.15, kind: 1 }); });
    },
    look({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [400, 120, 17], hills: ['#a87a7a', '#8a6464'], y: 192 });
      lens(v, 0.6, () => { throng(330, 760, 204, 3, 10, now, { k: 0.6, kind: 2, go: 5, step: 5 }); dust(200, now, 0.16); });
      lens(v, 1, () => { flat(220, '#b8926c'); poly([[-1500, 250], [1900, 228], [1900, 296], [-1500, 300]], '#d8b78c'); tree(300, 228, 0.9, '#6f7a50', '#58623e'); rock(356, 240, 1.3);
        const b = p.back > 0.5 || at(B, '大卫回头'), hurry = at(B, '走在前面'); ['abishai', 'd3', 'd2', 'd4', 'd1', 'd3'].forEach((w, n) => { const x = 150 - n * 42, y = 250 + (n % 2) * 7; pack(x + 12, y - 66, 0.9, n % 2 ? '#8a5f42' : '#6f6a58'); person(w, x, y, { k: 0.98, face: -1, step: now * (hurry ? 7 : 4.6) + n * 1.2, lean: hurry ? 0.14 : 0.02, h1: [16, -56] }); if (n % 2) spear(x - 16, y - 2, 98); });
        throng(-560, -130, 240, 3, 17, now, { k: 1.2, kind: 1 }); person('david', 222, 254, { k: 1.06, face: b ? 1 : -1, step: b ? null : now * 5, nod: -0.04, breath: br(now) }); sword(222, 254, b ? 1 : -1, 1.06); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
