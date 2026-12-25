// 《约翰福音》第 8 章「讲成故事」的画面：站在中间的女人、写在地上的字、一块块放下的石头；世界的光；石头又被捡起来。
// 规矩在 docs/told-story.md 与 docs/told-bible.md「四福音 · 共用规矩」：耶稣只画成一团光。写的是什么不知道，所以地上只有几道弯线，认不出字。
// 从头到尾跟着的是石头：清早放在院子里，傍晚还在那里。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const FL = 244;
const CAST = {
  ...GOSPEL_FOLK,
  blind: { ...GOSPEL_FOLK.man, skin: '#ad7449', far: '#96613c', hair: '#2f211c', top: '#6f93a6', cloth: '#6f93a6', shade: '#55748a', sash: '#c2643f', edge: '#d9cba6', wrap: undefined, band: undefined, beard: undefined } /* 和第 9 章同一个人 */,
  taken: { ...FOLK.woman, top: '#c98a78', cloth: '#c98a78', shade: '#a3685a', sash: '#7a4a48', edge: '#e6c3a4', wrap: undefined, bun: 0, hair: '#2a1a18' },
  heir: { ...FOLK.john, top: '#b8563f', cloth: '#b8563f', shade: '#8f4030', sash: '#e9c27a', hair: '#3a2418' },
  youth: { ...FOLK.john, top: '#d9a04a', cloth: '#d9a04a', shade: '#b07c32', sash: '#5a4030', hair: '#1d1518', beard: undefined },
};
const MID = { cx: 200, cy: 140, z: 0.8, st: 0, br: 1, d: 0, pt: 0, nod: 0.5, look: 0 };
const TALK = { cx: 200, cy: 140, z: 0.74, br: 1, ab: 0, y: 0, hands: 0, arm: 0, mut: 0, dk: 0 };
const START = {
  olives: { cx: 200, cy: 130, z: 0.8 }, teach: { cx: 200, cy: 140, z: 0.8, u: 0 }, mid: MID, ground: { cx: 200, cy: 150, z: 1, w: 0.1, e: 0 }, wind: { cx: 200, cy: 150, z: 1.2, w: 1, e: 0 }, last: { ...MID, d: 5, cx: 150, k: 0 }, alone: { ...MID, d: 6 }, exit: { ...MID, d: 6, u: 0, nod: 0 },
  talk: TALK, lamps: { cx: 200, cy: 100, z: 0.72, on: 0 }, boxes: { cx: 160, cy: 180, z: 1.3 }, away: { cx: 200, cy: 150, z: 0.9, u: 0 }, talk2: { ...TALK, y: 1 }, home: { cx: 200, cy: 150, z: 0.85, u: 0 }, argue: { ...TALK, y: 1, dk: 1 },
  abr: { cx: 200, cy: 110, z: 0.8 }, abrDay: { cx: 170, cy: 150, z: 0.85 }, bush: { cx: 200, cy: 150, z: 0.9 }, stones: { cx: 200, cy: 160, z: 1, h: 0, y: 0 }, final: { cx: 200, cy: 150, z: 0.9, up: 0, dn: 1, u: 0 }, road: { cx: 200, cy: 150, z: 0.85, u: 0 },
};

export const BEATS = chain(START, [
  ['耶稣去了橄榄山', 'olives', 7.5, { cx: 230, cy: 150, z: 1.05 }],
  ['清早，他又来到圣殿', 'teach', 7, { cx: 215, cy: 155, z: 1 }],
  ['人群被推开了', 'teach', 7, { cx: 110, cy: 160, z: 1.1, u: 1 }],
  ['叫她站在中间', 'mid', 7.5, { cx: 190, cy: 150, z: 0.95 }],
  ['脚上只有一只鞋', 'mid', 7, { cx: 170, cy: 226, z: 4 }],
  ['当场被捉住的', 'mid', 6.5, { cx: 125, cy: 165, z: 1.6, pt: 1 }],
  ['站在这里的，只有她一个', 'mid', 7, { cx: 175, cy: 172, z: 1.9, pt: 0 }],
  ['这样的女人要用石头打死', 'mid', 7.5, { cx: 200, cy: 150, z: 0.9 }],
  ['挑的是最大的一块', 'mid', 7, { cx: 96, cy: 175, z: 2.2 }],
  ['都看着耶稣', 'mid', 7.5, { cx: 290, cy: 160, z: 1.35 }],
  ['她只是拿来用一用', 'mid', 7, { cx: 172, cy: 160, z: 2.3, look: 1 }],
  ['用指头在地上写字', 'mid', 7, { cx: 230, cy: 190, z: 1.6, st: 1 }],
  ['灰土里多了几道弯弯的线', 'ground', 7.5, { cx: 200, cy: 155, z: 1.15, w: 0.55 }],
  ['谁就先拿石头打她', 'mid', 8, { cx: 235, cy: 155, z: 1.25, st: 0, br: 1.2, look: 0 }],
  ['等着第一块石头', 'mid', 6.5, { cx: 166, cy: 165, z: 2.5, nod: 0.75, st: 1 }],
  ['咚的一声', 'mid', 6, { cx: 338, cy: 228, z: 2.4, d: 0.25, st: 1 }],
  ['年纪最老的那个人已经转过身', 'mid', 7.5, { cx: 320, cy: 160, z: 1.15, d: 1, nod: 0.1, st: 1 }],
  ['从年老的开始，一个接一个', 'mid', 8.5, { cx: 200, cy: 145, z: 0.8, d: 5, st: 1 }],
  ['最后剩下最年轻的那个', 'last', 7.5, { cx: 120, cy: 190, z: 1.8, k: 1 }],
  ['地上是几行字，几块石头', 'alone', 7, { cx: 200, cy: 140, z: 0.75, nod: 0.4, st: 1 }],
  ['那些控告你的人在哪里', 'alone', 7, { cx: 215, cy: 160, z: 1.35, st: 0 }],
  ['头一次抬起头', 'alone', 7, { cx: 165, cy: 155, z: 2.2, nod: -0.12 }],
  ['我也不定你的罪', 'alone', 7.5, { cx: 255, cy: 155, z: 1.7, br: 1.2 }],
  ['她绕过那些石头', 'exit', 8, { cx: 90, cy: 160, z: 1, u: 1 }],
  ['风吹过院子', 'wind', 8, { cx: 200, cy: 150, z: 0.95, e: 1 }],
  ['放下大石头的那个年轻人也回来了', 'talk', 7.5, { cx: 60, cy: 160, z: 1.3 }],
  ['「我是世界的光', 'talk', 8, { cx: 250, cy: 155, z: 1.3, br: 1.2 }],
  ['圣殿的院子会点起几座很高的灯', 'lamps', 8.5, { cx: 200, cy: 125, z: 0.9, on: 1 }],
  ['你的见证不是真的', 'talk', 7, { cx: 180, cy: 165, z: 1.6, arm: 1, br: 1 }],
  ['派我来的父也给我作见证', 'talk', 8, { cx: 262, cy: 135, z: 1, ab: 1, arm: 0 }],
  ['铜钱叮叮当当掉进去', 'boxes', 8, { cx: 190, cy: 190, z: 1.7 }],
  ['我去的地方，你们不能去', 'away', 7.5, { cx: 230, cy: 150, z: 1.05, u: 1 }],
  ['围着他的人小声议论', 'talk', 7, { cx: 350, cy: 165, z: 1.6, mut: 1 }],
  ['你们是从下面来的', 'talk', 7, { cx: 258, cy: 120, z: 1.15, mut: 0, ab: 0.6 }],
  ['终于有人问了那个', 'talk', 6.5, { cx: 200, cy: 165, z: 1.9, ab: 0, arm: 0.6 }],
  ['我就对世界说出来', 'talk', 7, { cx: 270, cy: 165, z: 2, arm: 0, br: 1.2 }],
  ['你们把人子举起来以后', 'talk', 8, { cx: 200, cy: 135, z: 0.8, br: 1 }],
  ['年轻人从柱子后面走了出来', 'talk', 7.5, { cx: 80, cy: 160, z: 1.4, y: 1, ab: 0 }],
  ['真理会让你们自由', 'talk2', 8, { cx: 190, cy: 155, z: 1.2, br: 1.2 }],
  ['他又不是奴隶', 'talk2', 6, { cx: 100, cy: 160, z: 2.2, br: 1 }],
  ['从来没有做过谁的奴隶', 'talk2', 7, { cx: 165, cy: 165, z: 1.6, arm: 0.7 }],
  ['一点也没有怀疑过自己', 'talk2', 7.5, { cx: 104, cy: 175, z: 2.5, hands: 1, arm: 0 }],
  ['想一户人家', 'home', 9, { cx: 190, cy: 165, z: 1.05, u: 1 }],
  ['你们就真的自由了', 'talk2', 7.5, { cx: 200, cy: 160, z: 1.35, hands: 0, br: 1.2 }],
  ['可是现在你们想要杀我', 'argue', 7.5, { cx: 262, cy: 160, z: 1.5, arm: 0.2 }],
  ['我们只有一位父', 'argue', 6.5, { cx: 345, cy: 165, z: 1.7, arm: 1 }],
  ['接下来的话非常重', 'argue', 8, { cx: 215, cy: 140, z: 0.85, arm: 0.5 }],
  ['他们骂了回来', 'argue', 7, { cx: 150, cy: 155, z: 1.15, arm: 1, br: 1 }],
  ['永远不会见到死', 'argue', 7, { cx: 285, cy: 155, z: 1.2, arm: 0.2, br: 1.2 }],
  ['这一下，他们觉得抓住他了', 'argue', 8, { cx: 190, cy: 165, z: 1.75, arm: 0.8, br: 1 }],
  ['欢欢喜喜地盼望看见我的日子', 'abrDay', 8, { cx: 230, cy: 150, z: 1.15 }],
  ['数天上的星', 'abr', 8.5, { cx: 200, cy: 130, z: 1.05 }],
  ['有人笑了出来', 'argue', 6.5, { cx: 350, cy: 165, z: 1.9, mut: 1 }],
  ['还没有亚伯拉罕，我就是', 'argue', 8, { cx: 270, cy: 155, z: 1.7, br: 1.2, mut: 0 }],
  ['在着火的荆棘前面', 'bush', 7.5, { cx: 200, cy: 165, z: 1.2 }],
  ['早上的石头还在那里', 'stones', 6.5, { cx: 200, cy: 175, z: 1.3 }],
  ['是他自己放下的那一块', 'stones', 7, { cx: 96, cy: 190, z: 2, y: 1, h: 1 }],
  ['他的手停在那里', 'final', 6.5, { cx: 118, cy: 185, z: 1.9 }],
  ['别人举起石头的时候', 'final', 8.5, { cx: 230, cy: 145, z: 0.9, up: 1, u: 1 }],
  ['坐着一个讨饭的人', 'road', 8.5, { cx: 210, cy: 165, z: 1.1, u: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, CAST), X = gospelStage(S, K), { g } = K, { A, tone, mix } = X, { person, limb, box, oval, poly, glow, fade, put, lens, sky } = S, br = (now, n) => Math.sin(now * 1.2 + n) * 0.6;
  const lit = (o = {}) => ({ rim: 0.35, rimC: LIGHT.rim, ...o });
  const stone = (x, y, k = 1, c = '#9a8a78', d = '#766656', held = 0) => put(x, y, k, () => { if (!held) oval(1, 0, 13, 2.6, 'rgba(50,30,34,.22)'); poly([[-11, 0], [-12, -7], [-6, -13], [4, -14], [11, -8], [12, -1], [7, 1]], c); poly([[3, 1], [5, -13], [11, -8], [12, -1], [7, 1]], d); limb([[-7, -9], [-1, -11]], '#b8a892', 1.8); });
  // 拿石头的人，按年纪排：最老的先走。[谁, 站哪, 朝哪, 石头多大]
  const ACC = [['elder', 336, -1, 0.8], ['scribe', 62, 1, 0.7], ['zebedee', 376, -1, 0.75], ['scribe2', 24, 1, 0.7], ['bearer2', 416, -1, 0.8], ['youth', 100, 1, 1.25]];
  const falls = (q) => { const t = cl(q / 0.22); return t * t; };
  /** 地上的弯线（侧面看去只是几道浅痕） */
  const marks = (a) => fade(a, () => { for (let n = 0; n < 5; n++) { const o = (n % 3) * 7; limb(Array.from({ length: 12 }, (_, i) => [188 + o + i * (3.6 + (n % 2)), 247 + n * 2.4 + Math.sin(i * 1.1 + n) * 0.9]), '#a68d68', 1.1); }; });
  const LX = 262;
  const holder = (n, now, d, k = 0, pt = 0) => {
    const [w, x, f, sz] = ACC[n], q = cl(d - n), big = w === 'youth', out = f > 0 ? -330 : 700, go = cl((q - 0.3) / 0.7), t = falls(q);
    if (k > 0.02 && big) { person(w, x, FL, { face: f, lean: 1.0 * k, nod: 0.1, sit: 0.34 * k, seat: 26, h1: [lerp(20, 34, k), lerp(-46, -10, k)], h2: [lerp(17, 30, k), lerp(-44, -8, k)], breath: br(now, n) }); stone(x + f * lerp(21, 35, k), FL + lerp(-42, 3, k), sz, undefined, undefined, k < 0.95); return; }
    if (go < 0.985) { if (go > 0.015) X.go(w, x, out, go, FL, now, { nod: 0.32 }); else { const h = 1 - t; person(w, x, FL, { face: f, breath: br(now, n), nod: t * 0.2, h1: pt && n === 1 ? [34, -66] : [lerp(8, 20, h), lerp(-41, -47, h)], h2: big ? [lerp(-4, 16, h), lerp(-40, -45, h)] : undefined }); } }
    stone(x + f * 21, lerp(FL - 43, FL + 4, t), sz, undefined, undefined, t < 0.95);
  };
  const courtDawn = (v, now, time = 'day', cr = 8) => { X.court(v, now, { time, crowd: cr }); lens(v, 0.4, () => glow(60, 60, 330, 0.55, '255,232,190')); }; // 清早：浅亮的晨光，和傍晚分开
  const woman = (x, now, p, o = {}) => { person('taken', x, FL, lit({ breath: br(now, 9), nod: p.nod, h1: [10, -50], h2: [8, -48], rim: 0.25, ...o })); const f = o.face ?? 1; if (o.step === undefined) { limb([[x + f * 1, FL + 2.6], [x + f * 13, FL + 2.6]], '#4a2f22', 3); limb([[x + f * 6, FL - 4], [x + f * 9, FL + 1.6]], '#4a2f22', 2); } limb([[x - 9 * f, 164], [x - 13 * f, 186], [x - 10 * f, 205]], '#e6c3a4', 8); limb([[x - 9 * f, 164], [x + 5 * f, 166]], '#e6c3a4', 6); };
  const midSet = ({ now, p }) => { const v = S.cam(p, now); courtDawn(v, now); lens(v, 1, () => {
    marks(p.d > 5.5 ? 1 : p.st > 0.02 || p.d > 0.02 ? 0.9 : 0);
    X.jesus(LX, FL + 1, now, { h: lerp(LIGHT.stand, LIGHT.kneel + 6, p.st), lean: -0.55 * p.st, bright: p.br, to: [216 + Math.sin(now * 2.4) * 9, 249 + Math.cos(now * 3.1) * 2], grip: p.st });
    if (p.d < 5.9) for (let n = 0; n < 5; n++) if (p.d - n < 0.99) holder(n, now, p.d, 0, p.pt > 0.3); else stone(ACC[n][1] + ACC[n][2] * 21, FL + 4, ACC[n][3]);
    if (p.d > 5.9) ACC.forEach(([, x, f, sz]) => stone(x + f * (sz > 1 ? 35 : 21), FL + 4, sz)); else holder(5, now, p.d, p.k ?? 0);
    if (p.u === undefined) woman(168, now, p, p.look > 0.5 ? { h1: [12, -62] } : {});
    else { const u = cl(p.u), x = lerp(168, -36, u), y = FL + 15 * Math.sin(Math.PI * cl(u * 1.3)); person('taken', x, y, { face: -1, step: u > 0.01 && u < 0.985 ? now * 5 : null, h1: [10, -50], h2: [8, -48], breath: br(now, 9) }); limb([[x + 9, y - 80], [x + 13, y - 58], [x + 10, y - 39]], '#e6c3a4', 8); limb([[x + 9, y - 80], [x - 5, y - 78]], '#e6c3a4', 6); } }); };
  // ── 俯看地面：几道弯线 ──
  const LINES = Array.from({ length: 5 }, (_, r) => Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [90 + u * (r === 4 ? 120 : 210 - (r % 2) * 26), 92 + r * 27 + Math.sin(u * (13 + r * 2.3) + r * 1.9) * (6 + RN[r * 7 + (i >> 3)] * 5) + Math.sin(u * 5 + r) * 3]; }));
  const groundSet = ({ now, p }) => { const v = S.cam(p, now); lens(v, 1, () => {
    box(-1600, -900, 3600, 2200, '#cdb68c'); for (const [a, b] of [[-260, 26], [38, 352], [364, 700]]) for (const [c, d] of [[-300, 46], [56, 252], [262, 520]]) box(a, c, b - a, d - c, (a + c) % 3 ? '#dcc8a0' : '#d5bf95', 4); poly([[44, 62], [346, 60], [348, 246], [42, 248]], '#e3d1ab'); for (let n = 0; n < 90; n++) oval(46 + RN[n] * 298, 64 + RN[n + 90] * 180, 1.4 + RN[n + 9], 1, n % 2 ? '#c2a87c' : '#f0e2c2');
    const tot = LINES.length, e = cl(p.e); LINES.forEach((L, r) => { const u = cl(p.w * tot - r), m = Math.round(u * 29); if (m < 1) return; fade(cl(1.25 - e * (1.25 + r * 0.08)), () => { const Q = L.slice(0, m + 1).map(([x, y]) => [x + e * 26, y + e * 3]); limb(Q.map(([x, y]) => [x + 1.4, y + 2.2]), '#f5e9cd', 5); limb(Q, '#a98c62', 4.4); limb(Q, '#8d7049', 2); }); });
    if (p.w < 0.995 || e < 0.01) { const r = Math.min(tot - 1, Math.floor(p.w * tot)), i = p.w >= 0.995 ? 29 : Math.round(cl(p.w * tot - r) * 29), [x, y] = LINES[r][i]; glow(x, y, 46, 0.95, '255,244,206'); glow(x + 30, y - 26, 90, 0.5, LIGHT.rim); for (const [w, a] of [[30, 0.22], [18, 0.4], [8, 0.8]]) limb([[x, y], [x + 46, y - 42], [x + 150, y - 190]], `rgba(255,240,196,${a})`, w); }
    if (e > 0.02) { for (let n = 0; n < 26; n++) { const u = (((now * 0.5 + RN[n]) % 1) + 1) % 1, y = 60 + RN[n + 30] * 190; limb([[-60 + u * 520, y], [-30 + u * 520, y - 3]], `rgba(250,240,214,${0.7 * Math.sin(Math.PI * u)})`, 2); } for (const [x, y, k] of [[66, 224, 1.5], [330, 96, 1.3], [350, 236, 1.7]]) stone(x, y, k); } else for (const [x, y, k] of [[26, 266, 1.7], [366, 70, 1.4]]) stone(x, y, k); }); };
  // ── 廊子里的问答 ──
  const talkSet = ({ now, p }) => { const v = S.cam(p, now), time = p.dk > 0.5 ? 'dusk' : 'day'; A.portico(v, now, { time }); lens(v, 1, () => {
    const a = p.arm, m = p.mut, wave = (n) => Math.sin(now * 2.6 + n * 1.7) * 4 * a; if (p.ab > 0.02) S.above(270, 150, p.ab, now); X.jesus(270, 243, now, { bright: p.br });
    const hid = p.y < 0.03; person('woman2', 34, 236, { k: 0.95, breath: br(now, 1) }); if (hid) person('youth', 2, 238, { k: 0.97, breath: br(now, 2), lean: 0.12, h1: [12, -66] });
    if (hid) A.pillar(-26, 234, 236, 32, tone('#f1e6cc', time), 'day');
    if (!hid) X.go('youth', 2, 104, p.y, 244, now, lit({ nod: 0.42 * p.hands, h1: p.hands > 0.05 ? [lerp(8, 21, p.hands), lerp(-41, -53, p.hands)] : undefined, h2: p.hands > 0.05 ? [lerp(-4, 16, p.hands), lerp(-40, -50, p.hands)] : undefined }));
    person('scribe2', 152, 243, lit({ breath: br(now, 3), lean: 0.06 * a, h1: a > 0.05 ? [lerp(8, 30, a), lerp(-41, -78 + wave(1), a)] : undefined })); person('scribe', 196, 243, lit({ breath: br(now, 4), lean: 0.12 * a, h1: a > 0.05 ? [lerp(8, 36, a), lerp(-41, -62 + wave(2), a)] : undefined }));
    person('zebedee', 332, 243, lit({ face: m > 0.4 ? 1 : -1, breath: br(now, 5), lean: 0.1 * m, h1: a > 0.05 ? [lerp(8, 34, a), lerp(-41, -66 + wave(3), a)] : undefined })); person('man2', 370, 242, { face: -1, breath: br(now, 6) + 0.6 * m * Math.sin(now * 7), lean: m > 0.4 ? 0.16 * m : 0, nod: -0.14 * m, h1: m > 0.05 ? [lerp(8, 12, m), lerp(-41, -74, m)] : a > 0.6 ? [22, -92 + wave(4)] : undefined });
    if (p.dk > 0.5) { person('peter', 432, 243, { face: -1, breath: br(now, 7) }); person('john', 466, 243, { face: -1, breath: br(now, 8) }); person('andrew', 498, 242, { face: -1, breath: br(now, 9) }); } }); };
  /** 奉献箱：开口像喇叭 */
  const chest = (x, y, now, n) => { box(x - 22, y - 36, 44, 36, '#8a6442', 2); box(x - 22, y - 36, 44, 5, '#b98a5a', 1); limb([[x - 22, y - 14], [x + 22, y - 14]], '#d9a03f', 2.4); poly([[x - 5, y - 36], [x - 4, y - 52], [x - 16, y - 68], [x + 16, y - 68], [x + 4, y - 52], [x + 5, y - 36]], '#d0a24e'); oval(x, y - 68, 16, 3.6, '#8a6428'); const u = (((now * 0.6 + n * 0.37) % 1) + 1) % 1; if (u < 0.8) oval(x + (RN[n + 5] - 0.5) * 8, y - 102 + u * 44, 4, 2 + Math.abs(Math.sin(now * 9 + n)) * 1.8, '#e3c069'); };
  const SK = CAST.youth;
  /** 从画面上边伸下来捡石头的一只手 */
  const armDown = (x, u, c, sh, skin, sx, y0, sz, stop = 0) => { if (u <= 0.01) return; const r = stop ? cl(u) : cl(u * 2.2), l = stop ? 0 : cl((u - 0.5) * 2), hy = lerp(-60, y0 - 15 * sz, r) - l * 46, ex = x + sx * 0.5; limb([[x + sx, hy - 190], [ex, hy - 78], [x, hy]], sh, 34); limb([[x + sx, hy - 190], [ex, hy - 78], [lerp(ex, x, 0.45), hy - 43]], c, 38); limb([[lerp(ex, x, 0.45), hy - 43], [x, hy]], skin, 17); oval(x, hy + 1, 13, 10, skin); for (let n = -1; n < 3; n++) limb([[x - 7 + n * 6, hy + 4], [x - 11 + n * 8, hy + 15]], skin, 6); };
  return {
    olives: ({ now, p }) => { const v = S.cam(p, now); X.garden(v, now, {}); lens(v, 1, () => X.jesus(236, 244, now, { h: LIGHT.sit + 8 })); },
    teach: ({ now, p }) => { const v = S.cam(p, now); courtDawn(v, now, 'day', 12); lens(v, 1, () => { X.jesus(290, FL, now, { h: LIGHT.sit + 8 }); ['woman2', 'man', 'child', 'elder', 'brother', 'motherlaw'].forEach((w, n) => { const push = n < 3 ? p.u : 0; person(w, [120, 168, 206, 236, 344, 384][n] + push * ([58, 37, 20][n] ?? 0), FL + (push > 0.3 ? -8 : 0), { k: w === 'child' ? 0.64 : 0.95, sit: 1, seat: 8, legs: 'cross', face: n > 3 || (p.u > 0.35 && n < 4) ? -1 : 1, breath: br(now, n) }); });
      const u = p.u; if (u > 0.01) { const go = u < 0.985 ? now * 7 : null; [['youth', -96], ['scribe2', -52], ['taken', 0], ['scribe', 40]].forEach(([w, dx], n) => { const x = lerp(-300, 92, u) + dx; person(w, x, FL + 3, { step: go === null ? null : go + n, breath: br(now, n), nod: w === 'taken' ? 0.5 : 0, lean: w === 'taken' ? -0.12 : 0.12, h1: w === 'scribe' ? [-22, -56] : w === 'taken' ? [18, -56] : undefined }); }); } }); },
    mid: midSet, last: midSet, alone: midSet, exit: midSet, ground: groundSet, wind: groundSet, talk: talkSet, talk2: talkSet, argue: talkSet,
    lamps: ({ now, p }) => { const v = S.cam(p, now); X.court(v, now, { time: 'night', crowd: 0 }); lens(v, 0.8, () => { for (const x of [-60, 92, 308, 460]) { glow(x, 40, 190, 0.6 * p.on); limb([[x, 226], [x, 52]], '#a8803c', 8); box(x - 20, 218, 40, 10, '#8a6a3c', 2); limb([[x - 26, 54], [x + 26, 54]], '#c49a4a', 6); for (const u of [-24, 0, 24]) { oval(x + u, 48, 11, 5, '#d9b060'); if (p.on > 0.03) S.blaze(x + u, 45, 13, 26 * p.on, now + u, p.on); } } A.crowd(-160, 560, 228, 34, now, { k: 1.1, seed: 7, spread: 14, arms: 0.4 * p.on, time: 'dusk' }); }); lens(v, 1, () => fade(p.on, () => poly([[-1600, 236], [1900, 236], [1900, 600], [-1600, 600]], 'rgba(255,196,110,.16)'))); },
    boxes: ({ now, p }) => { const v = S.cam(p, now); A.portico(v, now, {}); lens(v, 1, () => { X.jesus(286, 243, now, {}); [60, 128, 196].forEach((x, n) => chest(x, 242, now, n)); person('widowp', 20, 243, { breath: br(now, 1), h1: [34, -78], lean: 0.1 }); person('tguard', 356, 243, { face: -1, breath: br(now, 2) }); person('tguard', 398, 242, { face: -1, breath: br(now, 3) }); }); },
    away: ({ now, p }) => { const v = S.cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => { X.jesus(lerp(200, 372, p.u), 252, now, { h: lerp(106, 92, p.u), lean: 0.18 }); [['man2', 30], ['scribe', 72], ['youth', 112]].forEach(([w, x], n) => person(w, x, 253, { breath: br(now, n), h1: n === 1 ? [28, -66] : undefined })); }); },
    home: ({ now, p }) => { const v = S.cam(p, now); sky('night', v, now, { sun: [70, 20, 13], hills: ['#262c5c', '#1f2450'], y: 200 }); lens(v, 1, () => { S.flat(232, '#3a3d62'); box(190, 70, 260, 166, '#c99a6c'); box(182, 58, 276, 16, '#7d6a72', 2); box(182, 70, 14, 166, '#7d6a72'); box(444, 70, 14, 166, '#7d6a72'); glow(330, 150, 170, 0.6); box(190, 206, 260, 30, '#a8764c'); box(196, 234, 250, 8, '#8a5f40'); A.table(330, 240, 96); S.oil(336, 216, 1.2, now, 1); A.loaf(308, 217, 0.8); person('heir', 268, 239, { sit: 1, seat: 22, h1: [32, -36], breath: br(now, 1), rim: 0.4, rimC: LIGHT.rim }); person('elder', 396, 239, { face: -1, sit: 1, seat: 22, breath: br(now, 2), rim: 0.4, rimC: LIGHT.rim });
      box(60, 150, 16, 86, '#565a80'); box(-400, 170, 460, 66, '#4d5176'); box(-404, 162, 468, 10, '#666a92', 2); poly([[190, 236], [184, 236], [90, 300], [230, 300]], 'rgba(255,206,130,.18)');
      const x = lerp(166, 24, p.u); X.go('hired', 166, 24, p.u, 250, now, { lean: 0.2, nod: 0.12, h1: [2, -76] }); oval(x + 14, 178, 15, 13, '#8a6a4a'); limb([[x + 6, 170], [x - 1, 176]], '#5f4630', 3); }); },
    abr: ({ now, p }) => { const v = S.cam(p, now); sky('night', v, now, { sun: null, hills: ['#262c5c', '#1f2450'], y: 206 }); lens(v, 0.2, () => { for (let n = 0; n < 70; n++) { const r = 0.7 + RN[n + 200] * 1.8; oval(-160 + RN[n + 300] * 720, -120 + RN[n + 400] * 290, r, r, `rgba(255,248,222,${0.55 + 0.45 * Math.sin(now * 1.6 + n * 2)})`); } }); lens(v, 1, () => { S.flat(230, '#454468'); S.tent(80, 240, 1.4, 1); person('abraham', 232, 246, { breath: br(now, 1), nod: -0.42, h1: [22 + Math.sin(now * 1.1) * 5, -112 + Math.cos(now * 1.1) * 3], rim: 0.25, rimC: '210,220,255' }); S.staff(218, 246, 70); }); },
    abrDay: ({ now, p }) => { const v = S.cam(p, now); X.desert(v, now, { time: 'dawn' }); lens(v, 0.4, () => { glow(300, 170, 190, 0.85, '255,236,190'); }); lens(v, 1, () => { S.tent(66, 246, 1.4, 0); person('sarah', 150, 246, { breath: br(now, 2) }); person('abraham', 226, 248, { breath: br(now, 1), nod: -0.12, h1: [32, -88 + Math.sin(now * 1.4) * 2], h2: [26, -80], rim: 0.6, rimC: LIGHT.rim }); }); },
    bush: ({ now, p }) => { const v = S.cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { glow(262, 200, 170, 0.7, '255,190,110'); S.bush(262, 246, 1.9, '#6f7f4a'); S.blaze(262, 238, 62, 84, now, 0.92); S.bush(262, 247, 1.1, '#5f7040'); person('moses', 140, 248, { lean: 0.24, h1: [26, -78], breath: br(now, 0), rim: 0.6, rimC: '255,190,110' }); }); },
    stones: ({ now, p }) => { const v = S.cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#c9a27e'); for (let n = -10; n < 16; n++) limb([[n * 90, 40], [(n * 90 - 200) * 2.1 + 200, 420]], 'rgba(90,50,50,.18)', 2); for (const y of [40, 96, 170, 262]) limb([[-1600, y], [1900, y]], 'rgba(90,50,50,.18)', 2); poly([[-400, 420], [-300, -200], [-200, -200], [-120, 420]], 'rgba(90,40,70,.12)');
      const Q = [[214, 150, 2, 'scribe', 60, 0.05], [300, 196, 2.4, 'zebedee', 90, 0.3], [352, 128, 1.7, 'scribe2', 40, 0.2]]; for (const [x, y, k, , , d] of Q) { const u = cl((p.h - d) / 0.65), l = cl((u - 0.5) * 2); stone(x, y - l * 46, k, '#a58c78', '#7d6658', l > 0.05); } stone(96, 226, 3, '#a58c78', '#7d6658'); for (const [x, y, k, w, sx, d] of Q) { const c = S; void c; const F = CAST[w]; armDown(x, cl((p.h - d) / 0.65), F.cloth, F.shade, F.skin, sx, y, k); } armDown(96, p.y, SK.cloth, SK.shade, SK.skin, -70, 222, 3, 1); }); },
    final: ({ now, p }) => { const v = S.cam(p, now); X.court(v, now, { time: 'dusk', crowd: 0 }); lens(v, 0.62, () => { if (p.u > 0.02) X.jesus(lerp(316, 288, p.u), 211, now, { h: lerp(66, 50, p.u), a: p.u * (1 - 0.25 * p.u) }); }); lens(v, 1, () => { marks(0); const k = p.dn; person('youth', 100, FL, { lean: 1.0 * k, nod: 0.1, sit: 0.34 * k, seat: 26, h1: [34, -26], h2: [6, -34], breath: br(now, 0) }); stone(136, FL + 4, 1.25);
      [['scribe', 178, 1], ['scribe2', 40, 1], ['zebedee', 356, -1], ['man2', 398, -1]].forEach(([w, x, f], n) => { const h = p.up; person(w, x, FL + (n % 2) * 2, { face: f, breath: br(now, n + 1), lean: -0.1 * h, h1: [lerp(20, 6, h), lerp(-48, -112, h)] }); stone(x + f * lerp(21, 5, h), FL + lerp(-43, -112, h), 0.75, undefined, undefined, 1); }); }); },
    road: ({ now, p }) => { const v = S.cam(p, now); A.street(v, now, {}); lens(v, 1, () => { person('blind', 268, 246, { face: -1, sit: 1, seat: 8, legs: 'cross', breath: br(now, 0), h1: [22, -26], nod: -0.05 }); put(240, 247, 1, () => { poly([[-13, -9], [13, -9], [8, 0], [-8, 0]], '#8a5f40'); oval(0, -9, 13, 3, '#5a3c28'); }); const x = lerp(-120, 170, p.u), go = p.u < 0.985; X.jesus(x, 247, now, { lean: 0.15 }); ['peter', 'john', 'andrew', 'james'].forEach((w, n) => person(w, x - 44 - n * 32, 246 + (n % 2) * 3, { step: go ? now * 6 + n : null, breath: br(now, n) })); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
