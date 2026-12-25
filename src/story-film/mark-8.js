// 《马可福音》第 8 章，「讲成故事」的写法：彼得数得清剩下几筐饼，却听不懂；瞎子先看见像树的人；彼得认出了他，转头又去拦他。
// 耶稣只画成一团光（X.jesus）。布景与人物在 gospel-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

const START = {
  wild: { cx: 200, cy: 145, z: 1, m: 0, g: 0 },
  share: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  sign: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  boat: { cx: 200, cy: 145, z: 1, m: 0 },
  count: { cx: 200, cy: 160, z: 1.2, m: 0 },
  village: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  out: { cx: 200, cy: 145, z: 1.1, m: 0, grip: 0 },
  eyes: { cx: 200, cy: 145, z: 1, q: 0, dark: 1 },
  healed: { cx: 200, cy: 145, z: 1.1, m: 0, x: 0 },
  north: { cx: 200, cy: 130, z: 0.9, m: 0, x: 0 },
  aside: { cx: 200, cy: 150, z: 1.1, m: 0, x: 0, L: 1, b: 0 },
  call: { cx: 200, cy: 145, z: 1, m: 0 },
  beam: { cx: 200, cy: 145, z: 1 },
  rich: { cx: 200, cy: 150, z: 1, on: 1, m: 0 },
  ahead: { cx: 200, cy: 145, z: 1, x: 0, glory: 0, m: 0 },
};
START.out2 = { ...START.out, m: 2, cx: 200, cy: 146, z: 1.8 };
START.eyes2 = { ...START.eyes, dark: 0, cx: 200, cy: 150, z: 1.1 };
export const BEATS = chain(START, [
  ['在野地里待到了第三天', 'wild', 7, { cx: 170, cy: 158, z: 1.5 }],
  ['口袋都翻空了', 'wild', 7, { m: 1, cx: 60, cy: 142, z: 0.95 }],
  ['我可怜这些人', 'wild', 7, { m: 2, cx: 232, cy: 156, z: 1.5 }],
  ['只有石头和干草', 'wild', 7, { m: 3, cx: 268, cy: 146, z: 1.1 }],
  ['你们有多少饼', 'wild', 5, { m: 4, cx: 262, cy: 186, z: 2.4 }],
  ['耶稣叫众人坐在地上', 'share', 9, { m: 0, x: 1, cx: 196, cy: 162, z: 1.45 }],
  ['还有几条小鱼', 'share', 8, { m: 1, x: 1, cx: 92, cy: 180, z: 1.7 }],
  ['装满了七个大筐', 'share', 8, { m: 2, x: 1, cx: 200, cy: 146, z: 0.95 }],
  ['来到大玛努他', 'sign', 7, { x: 1, cx: 220, cy: 146, z: 1 }],
  ['他们不问那些饼的事', 'sign', 7, { m: 1, x: 1, cx: 150, cy: 158, z: 1.6 }],
  ['耶稣从心底深深叹了一口气', 'sign', 6, { m: 2, x: 1, cx: 252, cy: 160, z: 1.7 }],
  ['看着什么也没有的天', 'sign', 9, { m: 3, x: 1, cx: 110, cy: 94, z: 0.9 }],
  ['船走到湖中间', 'boat', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['偏偏这时候耶稣开口了', 'boat', 7, { m: 1, cx: 142, cy: 162, z: 1.6 }],
  ['压低了声音', 'boat', 7, { m: 2, cx: 272, cy: 162, z: 1.9 }],
  ['有耳朵却听不见吗', 'boat', 7, { m: 3, cx: 186, cy: 156, z: 1.25 }],
  ['我掰开五个饼分给五千人的时候', 'count', 8, { cx: 200, cy: 176, z: 1.25 }],
  ['掰开七个饼分给四千人的时候', 'count', 8, { m: 1, cx: 200, cy: 172, z: 1.25 }],
  ['那些筐是彼得自己抬的', 'boat', 6, { m: 4, cx: 236, cy: 152, z: 2.1 }],
  ['那一个饼放在船板上', 'boat', 8, { m: 5, cx: 214, cy: 190, z: 2.7 }],
  ['船在伯赛大靠了岸', 'village', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['耶稣拉起他的手', 'village', 9, { m: 1, x: 1, cx: 120, cy: 160, z: 1.5 }],
  ['到了村子外面', 'out', 7, { m: 1, grip: 1, cx: 206, cy: 146, z: 2.1 }],
  ['还有一根一根高高的东西', 'eyes', 7, { dark: 0, q: 0, cx: 200, cy: 150, z: 1.05 }],
  ['我看见人了', 'eyes', 8, { dark: 0, q: 0.12, cx: 216, cy: 156, z: 1.25 }],
  ['耶稣又把手按在他眼睛上', 'out2', 5, { m: 2, grip: 1, cx: 204, cy: 142, z: 2.5 }],
  ['树有了肩膀，有了胳膊', 'eyes2', 9, { dark: 0, q: 1, cx: 206, cy: 156, z: 1.3 }],
  ['耶稣打发他回家', 'healed', 8, { x: 1, cx: 190, cy: 144, z: 1.05 }],
  ['他们往北走', 'north', 8, { x: 0.4, cx: 210, cy: 118, z: 0.88 }],
  ['耶稣忽然问', 'north', 6, { m: 1, x: 0.7, cx: 230, cy: 150, z: 1.3 }],
  ['大家抢着说', 'north', 7, { m: 2, x: 0.7, cx: 150, cy: 158, z: 1.7 }],
  ['那你们呢，你们说我是谁', 'north', 6, { m: 3, x: 0.7, cx: 262, cy: 152, z: 1.7 }],
  ['只听见脚踩在石子上', 'north', 6, { m: 4, x: 0.95, cx: 190, cy: 232, z: 2.6 }],
  ['彼得站住了', 'north', 8, { m: 5, x: 0.95, cx: 244, cy: 154, z: 2 }],
  ['然后，耶稣说起了将来的事', 'aside', 8, { cx: 200, cy: 146, z: 1 }],
  ['彼得只听见', 'aside', 7, { m: 1, cx: 162, cy: 146, z: 2.3 }],
  ['他把耶稣拉到一边', 'aside', 8, { m: 2, x: 1, cx: 268, cy: 160, z: 1.7 }],
  ['耶稣转过身来，看着后面的门徒', 'aside', 7, { m: 3, x: 1, L: 1.5, cx: 226, cy: 146, z: 1.1 }],
  ['彼得松开了手', 'aside', 6, { m: 4, x: 1, L: 1.2, cx: 262, cy: 170, z: 2.3 }],
  ['他退到后面去', 'aside', 7, { m: 5, x: 1, b: 1, L: 1, cx: 190, cy: 150, z: 1.15 }],
  ['耶稣把众人和门徒一起叫过来', 'call', 7, { cx: 206, cy: 146, z: 1 }],
  ['罗马人叫犯人自己背着木头', 'beam', 9, { cx: 200, cy: 150, z: 1.15 }],
  ['谁想保住自己的性命', 'call', 7, { m: 1, cx: 268, cy: 146, z: 1.6 }],
  ['仓里堆满了，柜里堆满了', 'rich', 9, { m: 0, on: 1, cx: 200, cy: 150, z: 1.05 }],
  ['却赔上自己的性命', 'rich', 7, { m: 1, on: 0, cx: 190, cy: 176, z: 1.7 }],
  ['等人子在父亲的荣耀里', 'ahead', 8, { glory: 1, cx: 220, cy: 120, z: 0.9 }],
  ['彼得站在人群里', 'ahead', 9, { m: 1, glory: 0, x: 1, cx: 176, cy: 150, z: 1.3 }],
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
    blindb: { ...GOSPEL_FOLK.blind, top: '#8a7fa0', cloth: '#8a7fa0', shade: '#6a607f', wrap: undefined, hair: '#3a2a22', beard: '#3a2a22', sash: '#c9a86a' },
    owner: { ...GOSPEL_FOLK.rich, top: '#8f6a2f', cloth: '#8f6a2f', shade: '#6d4f20', sash: '#b8433a', turban: '#e9dcc0', beard: '#2a1c1a' },
    convict: { ...GOSPEL_FOLK.barabbas, top: '#a08f7a', cloth: '#a08f7a', shade: '#7f705d', sash: '#6b5a48' },
  });
  const X = gospelStage(S, K), { A } = X, { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, jar, oil, flat, bush, rock } = S;
  const { br, P, sitting, kneel, pace, row } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, mod = (x, n) => ((x % n) + n) % n;
  /** 北边的路：雪山，岩壁上的外族城 */
  const northland = (v, now, time = 'day') => {
    const t = (c) => A.tone(c, time); sky(time, v, now, { sun: time === 'dusk' ? null : [60, 14, 14], hills: null });
    lens(v, 0.2, () => { poly([[-300, 190], [-120, 120], [40, 60], [130, 18], [190, 2], [250, 26], [340, 74], [470, 110], [760, 190]], t('#8f93a8')); poly([[40, 60], [130, 18], [190, 2], [250, 26], [340, 74], [300, 70], [272, 84], [236, 62], [206, 86], [170, 58], [134, 80], [100, 58], [70, 74]], t('#f4f2ea')); poly([[190, 2], [250, 26], [340, 74], [300, 70], [272, 84], [236, 62], [220, 72]], t('#d5d8e2')); });
    lens(v, 0.42, () => { S.ridge(196, 26, t('#7f9470'), 0.012, 3); poly([[268, 206], [276, 130], [300, 112], [420, 104], [560, 116], [640, 206]], t('#b58f72')); poly([[420, 104], [560, 116], [640, 206], [450, 206]], t('#96735a')); for (let n = 0; n < 5; n++) limb([[290 + n * 28, 124 + (n % 2) * 10], [286 + n * 28, 190]], 'rgba(90,60,46,.25)', 2); for (let n = 0; n < 6; n++) A.pillar(316 + n * 17, 106, 34, 7, '#f1e6cc', time); poly([[304, 72], [360, 52], [414, 72]], t('#e2cfa6')); box(304, 71, 110, 5, t('#efe2c6')); });
    lens(v, 0.7, () => { flat(208, t('#9aa566')); for (const [x, k] of [[-190, 0.8], [-70, 0.9], [30, 0.7], [450, 0.9], [600, 0.8]]) X.olive(x, 216, k, now, time); });
    lens(v, 1, () => { flat(232, t('#a9aa66')); box(-1600, 236, 3600, 36, t('#d9c39a')); limb([[-1600, 236], [1900, 236]], t('#97935c'), 2.4); for (let n = 0; n < 70; n++) oval(-700 + RN[n] * 1800, 241 + RN[n + 60] * 27, 3 + RN[n + 90] * 7, 1.6 + RN[n + 90] * 1.4, t(n % 2 ? '#b89f76' : '#ebdcb8')); });
  };
  const wildFolk = (now, sit, m) => A.crowd(-420, 150, 214, 60, now, { k: 1.02, seed: 8, spread: 24, face: 1, sit });

  const F = {
    /** 野地第三天。m 0 彼得、1 人群、2 耶稣说、3 门徒四面看、4 手里的七个饼 */
    wild({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.3); X.desert(v, now, {}); lens(v, 0.86, () => wildFolk(now, 1));
      lens(v, 1, () => {
        if (m < 2) { sitting('woman', 30, 252, { nod: 0.34 }); sitting('child', 62, 254, { k: 0.66, nod: 0.3 }); sitting('zebedee', -40, 250, { nod: 0.28 }); if (m === 1) { const sx = 92; sitting('man', sx, 252, { h1: [30, -34], h2: [26, -46], nod: 0.24 }); put(sx + 30, 224, 1, () => { poly([[-8, -12], [8, -12], [11 + w, 8], [-10 + w, 8]], '#a88a5e'); limb([[-8, -12], [8, -12]], '#6b4a32', 2.4); }); } }
        X.jesus(m >= 2 ? 222 : 268, 245, now, {});
        if (m < 2) P('peter', 176, 246, { face: -1, nod: 0.12, breath: br(now), ...RIM }); else P('peter', 282, 246, { face: m === 3 ? 1 : -1, nod: m === 3 ? -0.08 : 0, h1: m === 4 ? [22, -50] : m === 3 ? [26, -58] : null, h2: m === 4 ? [18, -48] : null, breath: br(now), ...RIM });
        P('andrew', 326, 244, { face: m === 3 ? 1 : -1, nod: m === 3 ? 0.1 : 0, breath: br(now, 1) }); P('philipg', 366, 246, { face: m === 3 ? 1 : -1, h1: m === 3 ? [30, -76] : null, breath: br(now, 2) });
        if (m === 4) { poly([[236, 194], [276, 192], [272, 206], [240, 207]], '#e6dcc4'); [[242, 194], [254, 195], [266, 193], [247, 189], [259, 189], [271, 189], [254, 184]].forEach(([x, y]) => A.loaf(x, y, 0.62)); }
      });
    },
    /** 分饼。m 0 掰开、递过来；1 一排人在吃；2 七个大筐 */
    share({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, e = (n) => (Math.sin(now * 1.3 + n * 2) + 1) / 2; X.desert(v, now, {}); lens(v, 0.86, () => wildFolk(now, 1));
      lens(v, 1, () => {
        X.jesus(262, 245, now, { bright: 1.15, to: [232, 188], grip: m === 0 ? 0.65 + 0.35 * e(0) : 0 });
        if (m < 2) for (const [n, [who, x]] of [['zebedee', -20], ['woman', 24], ['shepherd', 66], ['mother', 108]].map((r, i) => [i, r])) { const u = m ? e(n) : 0.2 + 0.2 * e(n), f = 1; sitting(who === 'mother' ? 'motherlaw' : who, x, 252, { face: f, h1: [lerp(24, 15, u), lerp(-24, -46, u)], breath: br(now, n) }); A.loaf(x + lerp(27, 18, u), 252 + lerp(-24, -46, u) + 2, 0.5, 1); }
        if (m === 0) { const u = e(0); P('peter', 200, 246, { face: u > 0.5 ? 1 : -1, h1: [30, -56], h2: [26, -52], lean: 0.08, ...RIM }); A.loaf(200 + (u > 0.5 ? 33 : -33), 190, 0.8, 1); A.loaf(230, 188, 0.7, 1); P('andrew', 330, 246, { face: -1, h1: [24, -50], h2: [20, -48] }); A.loaf(306, 198, 0.7); }
        if (m === 1) { sitting('child', 134, 254, { k: 0.66, nod: -0.16, h1: [30, -48], h2: [26, -44] }); X.fish(118, 243, 0.7, 0.1); X.fish(52, 249, 0.7, -0.1); P('peter', 196, 246, { face: -1, lean: 0.36, h1: [38, -30], h2: [34, -34], ...RIM }); X.fish(152, 215, 0.75, -0.2); }
        if (m === 2) { for (let n = 0; n < 7; n++) X.basket(20 + n * 34, 250 + (n % 2) * 5, 0.92, { loaf: 6 }); P('peter', 226 + 92, 246, { face: -1, h1: [12, -60], h2: [8, -62], ...RIM }); P('andrew', 360, 246, { face: -1 }); }
      });
    },
    /** 大玛努他的湖边。m 0 上岸、1 他们来争、2 叹气、3 光回到船上，岸上的人看天 */
    sign({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = m === 0 ? cl(s / 5) : 1; X.lake(v, now, { nets: 0 });
      lens(v, 1, () => {
        const jx = m === 3 ? lerp(240, 316, cl(s / 4)) : lerp(330, 240, u); if (m === 3 && s > 3.9) X.jesus(372, 210, now, { h: 92, a: cl((s - 3.9) / 0.8) }); if (m !== 3 || s < 4.6) X.jesus(jx, LAKE.floor, now, { lean: m === 3 ? 0.15 : m === 2 ? -0.06 : 0, a: m === 3 ? 1 - cl((s - 3.8) / 0.8) : 1, bright: m === 2 ? 0.85 + 0.15 * Math.sin(now * 1.2) : 1 });
        if (m < 3) P('peter', 300, 247, { face: -1, ...RIM });
        const up = m === 3 ? -0.42 : m === 1 ? -0.05 : 0; P('scribe', 60, 245, { nod: up, h1: m === 1 ? [26, -72] : null, breath: br(now) }); P('pharisee', 110, 247, { nod: up, h1: m === 1 ? [18, -104 + Math.sin(now * 3) * 3] : m === 3 ? [16, -80] : null, breath: br(now, 1) }); P('scribe2', 158, 245, { nod: up, h1: m === 1 ? [32, -64 + Math.sin(now * 4) * 4] : null, h2: m === 1 ? [26, -58] : null, breath: br(now, 2) });
      });
    },
    /** 船上。m 0 翻袋子、1 耶稣说、2 小声议论、3 问、4 彼得答、5 那一个饼 */
    boat({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.6), y = BOAT.floor, k = BOAT.k;
      X.afloat(v, now, { sail: 0.15, oars: 1, coast: 0, crew: () => {
        X.jesus(-92, -30, now, { h: 70, bright: 1.1 }); const Q = (who, x, o = {}) => person(who, x, y, { k, breath: br(now, x), ...o });
        Q('james', -48, { face: 1, h1: [18, -34 + w * 4], lean: 0.12 });
        if (m === 0) { Q('andrew', -8, { face: 1, lean: 0.36, nod: 0.2, h1: [32, -46], h2: [26, -44] }); put(24, -46, 1, () => { poly([[-9, -8], [9, -8], [12, 14], [-12, 14]], '#a88a5e'); limb([[-9, -8], [9, -8]], '#6b4a32', 2.6); }); } else Q('andrew', -8, { face: m === 2 ? 1 : -1, h1: m === 2 ? [18, -62] : null, nod: 0.05 });
        Q('peter', 46, { face: m === 0 ? -1 : m === 2 ? 1 : -1, h1: m === 4 ? [22, -64] : m === 0 ? [14, -52] : m === 2 ? [16, -58] : null, h2: m === 4 ? [16, -70] : null, nod: m === 5 ? 0.34 : 0 }); Q('john', 78, { face: -1, h1: m === 2 ? [14, -78] : null, nod: m === 5 ? 0.3 : 0.04 }); Q('thomas', 110, { face: -1, lean: m === 2 ? 0.16 : 0, h1: [18, -36 - w * 4] });
        box(-4, -22, 44, 5, '#b98a5a', 1); A.loaf(18, -22, m === 5 ? 1 : 0.95);
      } });
    },
    /** 地上摆着的筐：m 0 十二篮，1 七大筐 */
    count({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; if (m) X.desert(v, now, { time: 'dusk' }); else X.hillside(v, now, { time: 'dusk', crowd: 26, flowers: 0 });
      lens(v, 1, () => { const n = m ? 7 : 12; if (!m) poly([[-1500, 236], [1900, 236], [1900, 1300], [-1500, 1300]], A.tone('#b9b768', 'dusk')); for (let i = 0; i < n; i++) { const r = m ? 0 : i < 6 ? 0 : 1, c = m ? 7 : 6, x = m ? 38 + i * 54 : 56 + (i % 6) * 56 + r * 12, y = m ? 246 : 236 + r * 22, u = cl((s - 0.4 - i * (m ? 0.4 : 0.26)) / 0.4); if (u > 0.01) X.basket(x, y - 26 * (1 - u) * (1 - u), (m ? 1.25 : 0.92) * lerp(0.7, 1, u), { loaf: 6, time: 'dusk' }); if (c < 0) break; } });
    },
    /** 伯赛大的街。m 0 有人领他来、1 光拉着他的手往村外走 */
    village({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.town(v, now, { crowd: m ? 0 : 10 });
      lens(v, 1, () => {
        if (m === 0) { X.jesus(292, 243, now, {}); P('peter', 344, 245, { face: -1 }); P('man2', 128, 243, { h2: [26, -56], h1: [36, -66] }); P('blindb', 176, 246, { nod: -0.12, h1: [28, -46], h2: [22, -42], breath: br(now), ...RIM }); P('woman', 84, 245, { h1: [24, -62] }); }
        else { const u = cl(s / (B.dur - 0.4)), x = lerp(216, 66, u), go = u < 1; P('woman', 300, 243, { face: -1, breath: br(now) }); P('man2', 342, 245, { face: -1 }); X.jesus(x - 48, 244, now, { lean: -0.16, to: [x - 26, 190], grip: 1 }); P('blindb', x, 246, { face: -1, step: go ? now * 3.4 : null, nod: -0.14, h1: [26, -56], h2: [30, -36 + Math.sin(now * 2) * 5], lean: 0.06, ...RIM }); }
      });
    },
    /** 村外的坡上，手按在他眼睛上 */
    out({ now, p, B }) {
      const v = cam(p, now); X.hillside(v, now, { crowd: 0 });
      lens(v, 1, () => { const y = HILL.y(200) + 6; X.jesus(242, HILL.y(242) + 4, now, { bright: B.p.m === 2 ? 1.35 : 1.1, to: [203, y - 98], grip: p.grip, to2: [204, y - 78], grip2: p.grip * 0.8 }); P('blindb', 190, y, { nod: -0.1, breath: br(now), ...RIM }); P('peter', 322, HILL.y(322) + 5, { face: -1, ...RIM }); P('john', 360, HILL.y(360) + 5, { face: -1 }); });
    },
    out2: (o) => F.out(o),
    /** 他眼睛里看见的：q 0 像树在晃 → 1 清清楚楚的人；dark 1 什么也看不见 */
    eyes({ now, p }) {
      const v = cam(p, now), q = p.q, b = 1 - q; X.hillside(v, now, { crowd: 0 });
      lens(v, 1, () => {
        [['james', 86, 1, '#a5653f'], ['peter', 154, 1, '#4f7fa0'], ['woman', 226, -1, '#a86a7a'], ['philipg', 300, -1, '#c7a04e']].forEach(([who, x0, f, c], n) => {
          const x = x0 + Math.sin(now * 0.5 + n * 1.9) * 15, y = HILL.y(x0) + 5, st = Math.cos(now * 0.5 + n * 1.9) * f > 0 ? now * 3.4 + n : now * 3.4 + n, face = Math.cos(now * 0.5 + n * 1.9) > 0 ? 1 : -1;
          fade(cl((q - 0.3) / 0.5), () => P(who, x, y, { face, step: st, h1: n === 1 ? [16, -84] : null }));
          // 树一样的影子：一根粗干、几根枝、一团头；边是糊的
          fade(cl((0.85 - q) / 0.55), () => { const sw = Math.sin(now * 0.9 + n) * 6; for (const [e, a] of [[20, 0.07], [16, 0.08], [12, 0.1], [8, 0.13], [4, 0.17], [0, 0.22], [-4, 0.3]]) { const col = (h, al) => { const i = parseInt(h.slice(1), 16); return `rgba(${(i >> 16) & 255},${(i >> 8) & 255},${i & 255},${al})`; }; limb([[x, y - 4], [x + sw * 0.3, y - 52], [x + sw * 0.7, y - 78]], col(c, a), 17 + e); limb([[x + sw * 0.4, y - 60], [x - 27 + sw, y - 92 + sw * 0.5]], col(c, a), 7 + e * 0.7); limb([[x + sw * 0.4, y - 58], [x + 26 + sw, y - 88 - sw * 0.5]], col(c, a), 7 + e * 0.7); oval(x + sw, y - 106, 23 + e, 21 + e, col('#4f5a48', a)); oval(x - 15 + sw, y - 94, 15 + e, 13 + e, col('#5f6a52', a)); oval(x + 17 + sw, y - 95, 16 + e, 14 + e, col('#5f6a52', a)); } });
        });
      });
      // 没看清时像隔着一层亮雾
      if (b > 0.02) { g.fillStyle = `rgba(255,246,222,${0.3 * b})`; g.fillRect(-900, -900, 2400, 2000); for (let n = 0; n < 7; n++) glow(-40 + n * 80 + Math.sin(now * 0.4 + n) * 20, 90 + (n % 3) * 60, 90, 0.34 * b, '255,248,226'); }
      if (p.dark > 0.01) { g.fillStyle = `rgba(16,12,24,${cl(p.dark)})`; g.fillRect(-900, -900, 2400, 2000); }
    },
    eyes2: (o) => F.eyes(o),
    /** 看得见了，自己走回家 */
    healed({ now, p, B }) {
      const v = cam(p, now), x = lerp(210, 116, p.x), st = pace(p.x, B.p.x, now, 4.4); X.hillside(v, now, { crowd: 0 });
      lens(v, 1, () => { X.jesus(280, HILL.y(280) + 4, now, {}); P('peter', 330, HILL.y(330) + 5, { face: -1 }); P('blindb', x, HILL.y(x) + 6, { face: -1, step: st, h1: st ? null : [18, -84], nod: st ? 0 : -0.1, breath: br(now) }); });
    },
    /** 往北的路上。m 0 走、1 问、2 抢着答、3 再问、4 脚、5 彼得站住 */
    north({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = pace(p.x, B.p.x, now, 4.6), d = p.x * 90 - 60, w = (n) => Math.sin(now * 4 + n * 2) * 4; northland(v, now);
      const f = m === 4 ? now * 3.6 : st; lens(v, 1, () => {
        X.jesus(272 + d, 250, now, { lean: st ? 0.15 : m === 3 || m === 1 ? -0.1 : 0, bright: m === 5 ? 1.25 : 1 });
        P('thomas', 60 + d, 250, { step: f && f + 2, h1: m === 2 ? [24, -70 + w(2)] : null }); P('john', 104 + d, 252, { step: f && f + 1, h1: m === 2 ? [20, -78 + w(1)] : null, h2: m === 2 ? [26, -58] : null }); P('andrew', 150 + d, 250, { step: f, h1: m === 2 ? [28, -66 + w(0)] : null });
        P('peter', 202 + d, 253, { step: m === 5 ? null : f && f + 3, h1: m === 5 ? [24, -60] : null, h2: m === 5 ? [10, -56] : null, nod: m === 5 ? -0.08 : 0, breath: br(now), ...RIM });
      });
    },
    /** 彼得去拦。m 0 耶稣讲、1 彼得愣住、2 拉到一边、3 转过来、4 松手、5 退到后面 */
    aside({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, jx = lerp(232, 296, p.x), px = lerp(lerp(172, 256, p.x), 104, p.b), st = pace(p.x, B.p.x, now, 4) ?? pace(p.b, B.p.b, now, 4); northland(v, now, 'dusk');
      lens(v, 1, () => {
        const hold = m === 2 ? 1 : 0; X.jesus(jx, 250, now, { bright: p.L, lean: m === 3 ? -0.18 : 0, h: m === 3 ? 114 : 106 });
        P('james', 28, 250, { breath: br(now, 1), nod: m === 5 ? 0.12 : 0 }); P('john', 70, 252, { breath: br(now, 2) }); P('andrew', m === 5 ? 138 : 120, 250, { breath: br(now, 3), nod: m >= 3 ? 0.14 : 0 });
        P('peter', px, 253, { face: m === 5 && st ? -1 : 1, step: st, lean: hold * 0.1, nod: m >= 4 ? 0.36 : m === 1 ? 0.12 : 0, h1: hold ? [34, -62] : m === 4 ? [18, -46] : m === 0 ? null : m === 3 ? [28, -56] : null, h2: hold ? [20, -84 + Math.sin(now * 4) * 5] : null, breath: br(now), rim: 0.6, rimC: LIGHT.rim });
      });
    },
    /** 叫众人来听 */
    call({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.hillside(v, now, { time: 'dusk', crowd: 44, lake: 0 });
      lens(v, 1, () => { X.jesus(300, HILL.y(300) + 3, now, { bright: m ? 1.3 : 1.1 }); [['woman', 40], ['man2', 82], ['shepherd', 124], ['john', 172], ['peter', 216]].forEach(([w, x], n) => P(w, x, HILL.y(x) + 7, { breath: br(now, n), nod: n > 3 ? 0.1 : -0.05, ...RIM })); P('levi', 360, HILL.y(360) + 5, { face: -1, ...RIM }); });
    },
    /** 罗马兵押着一个背木头的人出城；路边的人让开。只有背影和木头 */
    beam({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / B.dur), go = u < 0.995, x = lerp(90, 214, u), st = go ? now * 3 : null; A.city(v, now, { time: 'dusk', temple: 0, folk: 0 });
      lens(v, 1, () => { [['woman2', 24], ['man', 334], ['widowp', 376]].forEach(([w, q], n) => P(w, q, 232, { k: 0.92, face: q < x ? 1 : -1, nod: 0.24, breath: br(now, n) }));
        P('convict', x, 248, { step: st, lean: 0.42, nod: 0.12, h1: [18, -78], h2: [-6, -72] }); put(x + 6, 166, 1, () => { box(-74, -8, 142, 13, '#6b4a34', 2); limb([[-70, -5], [64, -5]], '#8a6446', 2); }, -0.1);
        P('gsoldier', x - 84, 246, { step: st && st + 1 }); limb([[x - 70, 246], [x - 70, 130]], '#8a6a44', 3); poly([[x - 74, 132], [x - 70, 116], [x - 66, 132]], '#c9ccd2'); });
    },
    /** 什么都有的人。on 灯 */
    rich({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, on = cl(p.on), t = (a, b) => A.mix(b, a, on); wash([t('#6a4a44', '#14101f'), t('#8a6250', '#1c1629')]);
      lens(v, 1, () => {
        box(-1600, 232, 3600, 900, t('#7d5540', '#1a1424')); for (let n = -6; n < 14; n++) box(n * 74 - 30, -40, 12, 272, t('#5f4038', '#120e1b'));
        for (const [x, r] of [[20, 4], [330, 5], [430, 4], [-90, 5]]) for (let q = 0; q < r; q++) for (let n = 0; n < r - q; n++) { const sx = x + n * 30 + q * 15 - r * 12, sy = 234 - q * 24; oval(sx, sy - 13, 17, 14, t(q % 2 ? '#cfae78' : '#c09c64', '#2b2436')); limb([[sx - 5, sy - 26], [sx + 5, sy - 26]], t('#8a6a3a', '#1d1828'), 4); }
        for (const [x, k] of [[120, 1], [262, 1.1]]) put(x, 246, k, () => { box(-28, -26, 56, 26, t('#7a4a30', '#251d2c'), 3); poly([[-28, -26], [-24, -46], [32, -46], [28, -26]], t('#8f5a3a', '#2c2332')); for (let n = 0; n < 9; n++) oval(-22 + n * 5.5, -27 - (n % 3) * 3, 5, 3.4, t(n % 2 ? '#f0c45a' : '#dca63c', '#3a3042')); }); for (const [x, k] of [[-10, 1], [220, 0.7], [308, 0.9]]) jar(x, 250, k, t('#b8683c', '#2a2030'));
        person('owner', 184, 248, m ? { sit: 1, seat: 13, legs: 'cross', nod: 0.2, h1: [34 + Math.sin(now * 1.2) * 5, -20], h2: [24, -14], face: 1 } : { h1: [28, -62], h2: [-20, -58], nod: -0.08, breath: br(now) }); X.lampstand(334, 250, 74, now, on);
      });
      A.dim(0.6 * (1 - on), '10,8,24');
    },
    /** 前面那条路。glory 将来的荣耀，只有天上的光；x 光走远 */
    ahead({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = pace(p.x, B.p.x, now, 4); X.road(v, now, { time: 'dusk' });
      if (p.glory > 0.02) lens(v, 0.3, () => { glow(250, 10, 260, 0.9 * p.glory, '255,236,190'); for (let n = 0; n < 7; n++) { const a = -0.62 + n * 0.21 + Math.sin(now * 0.3 + n) * 0.02, q = g.createLinearGradient(250, -140, 250 + Math.sin(a) * 420, -140 + Math.cos(a) * 420); q.addColorStop(0, `rgba(255,244,214,${0.42 * cl(p.glory)})`); q.addColorStop(1, 'rgba(255,244,214,0)'); poly([[250, -150], [250 + Math.sin(a - 0.05) * 440, -150 + Math.cos(a - 0.05) * 440], [250 + Math.sin(a + 0.05) * 440, -150 + Math.cos(a + 0.05) * 440]], q); } });
      lens(v, 1, () => { const x = lerp(226, 316, p.x); X.jesus(x, lerp(250, 243, p.x), now, { h: lerp(106, 92, p.x), lean: st ? 0.16 : 0 }); for (const [n, [w, q]] of [['woman', 10], ['man2', 50], ['james', 92], ['peter', 146]].entries()) P(w, q, 250 + (n % 2) * 3, { breath: br(now, n), nod: n === 3 && m ? 0.1 : -0.04, ...(n === 3 ? RIM : {}) }); });
    },
  };
  return F;
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
