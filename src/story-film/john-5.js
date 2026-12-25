// 《约翰福音》第 5 章「讲成故事」的画面：池边躺了三十八年的人站起来；街上不许拿垫子；圣殿廊子里的回答。
// 规矩在 docs/told-story.md 与 docs/told-bible.md「四福音 · 共用规矩」：耶稣只画成一团光。那个人和他的旧垫子从头跟到尾。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LAKE, LIGHT, gospelStage } from './gospel-stage.js';

const FL = 240, EDGE = 300; // 走廊的地；水从 EDGE 往右
const CAST = {
  ...GOSPEL_FOLK,
  sick38: { ...FOLK.man, top: '#8fa3ad', cloth: '#8fa3ad', shade: '#6c808a', sash: '#7a5a42', hair: '#8f857a', beard: '#8f857a', edge: '#b9c4c6' },
  sickA: { ...FOLK.man2, top: '#b59a80', cloth: '#b59a80', shade: '#927860' }, sickB: { ...FOLK.woman2, top: '#9a86a0', cloth: '#9a86a0', shade: '#786680', wrap: '#cfc2d2', band: '#786680' },
  oldscroll: { ...FOLK.elder, top: '#7a4f58', cloth: '#7a4f58', shade: '#5c3a42', wrap: '#f1ead8', band: '#7a4f58', sash: '#e0c07a' }, potter: { ...FOLK.man, top: '#b8683c', cloth: '#b8683c', shade: '#8f4e2a', gown: 0, wrap: '#e6d8b4', band: '#8f4e2a' },
};

const P0 = { cx: 230, cy: 138, z: 0.72, l: 1, up: 0, mx: 160, jx: -170, ja: 1, stir: 0, roll: 0, grow: 0, point: 0, crowd: 0 };
const START = {
  pool: P0, risen: { ...P0, cx: 160, cy: 180, z: 1.3, l: 0, mx: 110, jx: 222 },
  mat: { cx: 200, cy: 150, z: 1 }, rush: { cx: 200, cy: 160, z: 0.95, u: 0, c: 0, stir: 1 }, along: { cx: 60, cy: 160, z: 1.1, u: 0 }, gone: { cx: 200, cy: 150, z: 0.9, u: 0 },
  street: { cx: 120, cy: 150, z: 0.85, u: 0, t: 0, look: 0 }, tell: { cx: 190, cy: 160, z: 1, u: 0 },
  court: { cx: 120, cy: 150, z: 0.85, u: 0, jx: 420, nod: 0.5 }, up: { cx: 200, cy: 150, z: 0.8, a: 0 },
  yard: { cx: 220, cy: 140, z: 0.74, u: 0, br: 1, dk: 0 }, talk: { cx: 200, cy: 140, z: 0.74, br: 1, hug: 0, bow: 0, knee: 0, lean: 0 },
  potter: { cx: 200, cy: 150, z: 0.95, h: 0.1, k: 0.05 }, graves: { cx: 200, cy: 130, z: 0.74, o: 0, v: 0 },
  jordan: { cx: 170, cy: 160, z: 0.9 }, lamp: { cx: 200, cy: 150, z: 0.8, u: 0 }, study: { cx: 180, cy: 160, z: 1.1, q: 0, j: 0 }, moses: { cx: 200, cy: 150, z: 0.8, j: 0 },
  home: { cx: 80, cy: 150, z: 0.85, u: 0 }, lake: { cx: 200, cy: 140, z: 0.74, u: 0 },
};
START.legs = { ...START.talk, cx: 40, cy: 200, z: 2 }; START.feet = START.legs; START.crowd2 = START.talk; START.quiet = START.talk; START.faces = { ...START.talk, cx: 160, cy: 170, z: 1.5 };

export const BEATS = chain(START, [
  ['耶路撒冷有一道羊门', 'pool', 8, { cx: 240, cy: 128, z: 0.8 }],
  ['有手脚枯干的', 'pool', 7, { cx: 20, cy: 185, z: 1.35 }],
  ['水一动，头一个下去的人', 'pool', 7, { cx: 350, cy: 200, z: 1.5, stir: 1 }],
  ['已经病了三十八年', 'pool', 6.5, { cx: 110, cy: 205, z: 1.8, stir: 0 }],
  ['他病倒的那一年', 'pool', 8, { cx: 170, cy: 180, z: 1.1, grow: 1 }],
  ['他的垫子中间磨薄了', 'mat', 7, { z: 1.35, cy: 160 }],
  ['天天看着那十几步', 'pool', 7, { cx: 205, cy: 195, z: 1.08 }],
  ['他走进了这条走廊', 'pool', 7.5, { cx: 80, cy: 140, z: 0.85, jx: -60 }],
  ['在他的垫子旁边停了下来', 'pool', 7, { cx: 150, cy: 180, z: 1.3, jx: 222 }],
  ['那个人没有走。', 'pool', 7.5, { cx: 170, cy: 175, z: 1.7, l: 0, mx: 110 }],
  ['他说的是那池水', 'pool', 8.5, { cx: 220, cy: 180, z: 1.2, point: 1 }],
  ['许多只脚，从他身边', 'rush', 8, { cx: 215, cy: 185, z: 1.25, u: 1, c: 0.35 }],
  ['「起来，拿起你的垫子走吧', 'risen', 7, { cx: 180, cy: 175, z: 1.45, ja: 1 }],
  ['膝盖已经动了', 'risen', 6.5, { cx: 135, cy: 205, z: 2.2, up: 0.45 }],
  ['一只脚踩在石板上', 'risen', 7, { cx: 145, cy: 188, z: 1.6, up: 1 }],
  ['把垫子卷好', 'risen', 7.5, { cx: 140, cy: 185, z: 1.7, roll: 1 }],
  ['他用不着下水了', 'along', 8, { cx: 240, cy: 175, z: 1.1, u: 1 }],
  ['就有人拦住他', 'street', 7, { cx: 140, cy: 160, z: 1, u: 1 }],
  ['你拿着垫子是不可以的', 'street', 8, { cx: 175, cy: 175, z: 1.5, t: 1 }],
  ['他看看那张旧垫子', 'street', 7, { cx: 112, cy: 180, z: 2.3, look: 1 }],
  ['他只有一个理由', 'street', 7.5, { cx: 160, cy: 170, z: 1.4, look: 0, t: 0 }],
  ['他们不问他的腿', 'street', 6.5, { cx: 116, cy: 222, z: 2.6 }],
  ['他忘了问名字', 'street', 6.5, { cx: 120, cy: 165, z: 2, look: -1 }],
  ['耶稣早已悄悄走开了', 'gone', 7.5, { cx: 250, cy: 150, z: 1.15, u: 1 }],
  ['他还不习惯走路', 'court', 7.5, { cx: 130, cy: 160, z: 1, u: 1 }],
  ['是耶稣找到了他', 'court', 6.5, { cx: 165, cy: 165, z: 1.15, jx: 218, nod: 0 }],
  ['不要再犯罪，免得', 'court', 7.5, { cx: 180, cy: 180, z: 1.7 }],
  ['他知道那个名字了', 'tell', 7.5, { cx: 190, cy: 165, z: 1.25, u: 1 }],
  ['那些人就去找耶稣了', 'yard', 7, { cx: 180, cy: 150, z: 0.9, u: 1 }],
  ['我父直到现在还在做事', 'yard', 7.5, { cx: 262, cy: 160, z: 1.4, br: 1.2 }],
  ['垫子的事，不再提了', 'yard', 7.5, { cx: 160, cy: 165, z: 1.6, br: 1 }],
  ['人越围越多', 'talk', 7, { cx: 120, cy: 150, z: 0.95 }],
  ['子凭着自己什么也不能做', 'talk', 8, { cx: 250, cy: 160, z: 1.3 }],
  ['做陶罐的铺子', 'potter', 8, { cx: 190, cy: 165, z: 1.25, h: 1, k: 0.4 }],
  ['因为父爱子', 'potter', 8, { cx: 270, cy: 185, z: 1.8, k: 1 }],
  ['父怎样叫死人起来', 'crowd2', 8, { cx: 262, cy: 170, z: 1.6, br: 1.2 }],
  ['审判的事，父也交给了子', 'faces', 7, { cx: 180, cy: 165, z: 1.35 }],
  ['又信那位派我来的', 'crowd2', 8, { cx: 70, cy: 165, z: 1.9, br: 1.1 }],
  ['石头封着洞口', 'graves', 7.5, { cx: 200, cy: 150, z: 0.95 }],
  ['死人要听见上帝儿子的声音', 'graves', 8, { cx: 120, cy: 160, z: 1.2, v: 1 }],
  ['摸了摸自己的膝盖', 'legs', 7, { cx: 46, cy: 195, z: 1.9, knee: 1 }],
  ['那时所有在坟墓里的人', 'graves', 8.5, { cx: 220, cy: 150, z: 0.85, o: 1, v: 1 }],
  ['谁能替你作证', 'faces', 7.5, { cx: 200, cy: 170, z: 1.6, lean: 1 }],
  ['他们派人去问过他', 'jordan', 7.5, { cx: 120, cy: 170, z: 1.2 }],
  ['约翰是一盏点着的', 'lamp', 8, { cx: 200, cy: 165, z: 1.1 }],
  ['第二个，是他做的事', 'crowd2', 8, { cx: 150, cy: 150, z: 0.85, br: 1.2 }],
  ['第三个，是派他来的父', 'up', 7.5, { cx: 200, cy: 95, z: 0.9, a: 1 }],
  ['灯油不知道用了多少', 'study', 7, { cx: 170, cy: 180, z: 1.5 }],
  ['你们查考经书', 'study', 8, { cx: 190, cy: 208, z: 2.4, q: 1 }],
  ['把怀里的书卷抱紧', 'faces', 6.5, { cx: 192, cy: 175, z: 2.1, hug: 1 }],
  ['你们互相接受荣耀', 'faces', 8, { cx: 160, cy: 160, z: 1.15, bow: 1 }],
  ['他们最敬重的人是摩西', 'moses', 7.5, { cx: 200, cy: 160, z: 1 }],
  ['控告你们的另有其人', 'moses', 7.5, { cx: 180, cy: 180, z: 1.7 }],
  ['因为他写的正是关于我的事', 'moses', 7.5, { cx: 245, cy: 180, z: 1.35, j: 1 }],
  ['把脸转开了', 'quiet', 7, { cx: 210, cy: 145, z: 0.85 }],
  ['自己推开家门', 'home', 8, { cx: 220, cy: 160, z: 1.05, u: 1 }],
  ['往北边的加利利湖去', 'lake', 8.5, { cx: 190, cy: 150, z: 0.85, u: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, CAST), X = gospelStage(S, K), { g } = K, { A, tone } = X, { person, limb, box, oval, poly, glow, fade, put, lens, jar, sky } = S, br = (now, n) => Math.sin(now * 1.2 + n) * 0.6;
  const STRAW = '#c9a86a', STRAWD = '#9c7c49';
  /** 卷好的旧垫子，中点 (x, y)；rot 竖着靠是 1.4 */
  const roll = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-24, -7, 46, 14, STRAW, 4); for (let n = 0; n < 6; n++) limb([[-19 + n * 7, -6], [-17 + n * 7, 6]], STRAWD, 1.2); for (const u of [-10, 10]) limb([[u, -7], [u, 7]], '#7a5a42', 2.2); oval(22, 0, 4.5, 7, STRAWD); oval(22, 0, 2.4, 4, STRAW); }, rot);
  const carry = (x, y, o = {}) => { const f = o.face ?? 1; X.go('sick38', o.x0 ?? x, o.x1 ?? x, o.u ?? 1, y, o.now ?? 0, { h1: [12, -58], ...o }); const px = o.x0 === undefined ? x : lerp(o.x0, o.x1, cl(o.u)); roll(px + f * 2, y - 63, 0.95, -0.08 * f); limb([[px + f * 5, y - 78], [px - f * 1, y - 64], [px + f * 13, y - 58]], CAST.sick38.cloth, 8); oval(px + f * 14, y - 57, 4.2, 4.2, CAST.sick38.skin); };
  /** 毕士大的走廊和池子。edge 水从哪里开始；stir 水动 */
  function bethesda(v, now, { edge = EDGE, stir = 0, y = FL } = {}) {
    sky('day', v, now, { sun: [330, 14, 15], hills: null });
    lens(v, 0.5, () => { box(-1500, 150, 3400, 700, '#dcc7a0'); box(-1500, 84, 3400, 22, '#e6d6b4'); box(-1500, 76, 3400, 10, '#f4e8cc'); box(-1500, 106, 3400, 92, '#a08c78'); for (let n = -18; n < 24; n++) A.pillar(n * 62 + 12, 200, 98, 12, '#f1e6cc'); for (let n = 0; n < 6; n++) A.little(-60 + n * 96, 204, 0.8, ['#8a9a8f', '#a86a7a', '#b98a4a'][n % 3], { face: n % 2 ? 1 : -1, sit: n % 2 }); });
    lens(v, 1, () => {
      box(-1600, 206, 3600, 40, '#c4ab84'); box(-1600, y - 8, edge + 1600, 900, '#cdb48c'); limb([[-1600, y - 8], [edge, y - 8]], '#e8d5ae', 2.4); for (let n = -20; n < 20; n++) { const a = n * 70; if (a < edge) limb([[a, y - 6], [(a - 200) * 1.5 + 200, y + 90]], 'rgba(90,60,50,.16)', 1.4); }
      if (edge < -1000) box(-1600, y - 8, 3600, 14, '#cdb48c'); // 沿着池边走的那一幕
      for (let n = 0; n < 3; n++) box(edge + n * 15, y - 4 + n * 9, 2200, 70, ['#d9c49c', '#bfa57c', '#a58c68'][n]);
      box(-1600, -900, 3600, 868, '#80583e'); box(-1600, -34, 3600, 20, '#a8764c'); for (let n = -22; n < 26; n++) box(n * 70, -34, 12, 28, '#63422e'); for (const x of [-420, -190, 16, 272]) if (x < edge) A.pillar(x, y - 6, 244, 26, '#efe3c8');
    });
  }
  const water = (now, { edge = EDGE, stir = 0, y = FL + 12 } = {}) => { const a = Math.max(-1600, edge + 6), P = [[1900, 1200], [a, 1200]]; for (let x = a; x <= 1900; x += x > -300 && x < 900 ? 9 : 60) P.push([x, y + Math.sin(x * 0.05 + now * 1.2) * 1.2 + stir * Math.sin(x * 0.11 - now * 5) * 4.5 * Math.exp(-(((x - 400) / 150) ** 2))]); fade(0.9, () => poly(P, '#4f97a8')); box(a, y + 24, 3400, 900, 'rgba(28,70,96,.35)'); for (let n = 0; n < 26; n++) { const x = a + 20 + RN[n] * 620, w = 8 + RN[n + 30] * 16; limb([[x + Math.sin(now * 0.7 + n) * 5, y + 7 + RN[n + 60] * 40], [x + w, y + 7 + RN[n + 60] * 40]], 'rgba(232,248,246,.55)', 1.5); } if (stir > 0.03) for (let n = 0; n < 9; n++) { const u = (((now * 0.8 + RN[n]) % 1) + 1) % 1; oval(330 + n * 17, y - 2 - Math.sin(u * Math.PI) * 13 * stir, 2.6, 2.6, `rgba(240,252,250,${stir * (1 - u)})`); } };
  /** 走廊里别的病人（远一点的一排） */
  const others = (now, n0 = 0) => { X.lying('sickB', -150, 232, { k: 0.86 }); person('blind', -72, 233, { k: 0.86, sit: 1, seat: 8, lean: -0.1, h1: [24, -44], breath: br(now, 1) }); S.staff(-51, 233, 62); person('sickA', -22, 233, { k: 0.86, sit: 1, seat: 8, lean: 0.35, nod: 0.3, breath: br(now, 2) }); person('withered', 232, 232, { k: 0.86, sit: 1, seat: 8, lean: 0.05, breath: br(now, 3) }); if (!n0) person('motherlaw', 40, 231, { k: 0.8, face: 1, sit: 1, seat: 8, lean: 0.2, breath: br(now, 4) }); };
  const matAt = (x, y = 253) => { A.matt(x, y, 1.62); oval(x, y - 7, 32, 4, 'rgba(120,88,50,.45)'); };
  /** 躺着 → 坐起 → 站起：l 1 躺平，up 1 站着 */
  const manAt = (x, y, now, { l = 0, up = 0, point = 0 }) => put(x, y, 1, () => { const sit = cl(1 - up) * (1 - l); person('sick38', 0, 0, { sit, seat: 8, lean: lerp(l > 0.5 ? 0 : -0.06, 0.85, Math.sin(Math.PI * cl(up))) * (1 - l), nod: up > 0.05 && up < 0.9 ? 0.2 : 0, breath: br(now, 0), h1: l > 0.4 ? [7, -42] : point > 0.03 ? [lerp(17, 34, point), lerp(-22, -52, point)] : up > 0.05 ? [lerp(17, 8, up), lerp(-20, -42, up)] : undefined, rim: 0.3 * (1 - l), rimC: LIGHT.rim }); }, (-Math.PI / 2) * l);
  const poolSet = ({ now, p }) => { const v = S.cam(p, now); bethesda(v, now); lens(v, 1, () => {
    others(now); if (p.ja > 0.02) X.jesus(p.jx, FL + 1, now, { lean: 0.12 });
    if (p.grow > 0.02 && p.grow < 0.995) { const u = p.grow; X.go('brother', -190, 470, u, FL - 5, now, { k: lerp(0.45, 0.98, cl(u * 1.4)) }); if (u > 0.55) X.go('child', -250, 436, u, FL - 4, now, { k: 0.5 }); }
    if (p.roll < 0.5) matAt(110); if (p.roll < 0.5) manAt(p.mx, FL, now, p); else carry(p.mx, FL, { now, rim: 0.35, rimC: LIGHT.rim });
    water(now, { stir: p.stir }); }); };
  /** 街 */
  const men = (now, x, t, dx = 1) => { person('scribe', x, 242, { face: -dx, breath: br(now, 1), h1: t > 0.05 ? [lerp(8, 33, t), lerp(-42, -58, t)] : undefined, lean: 0.08 * t }); person('scribe2', x + 36 * dx, 241, { face: -dx, breath: br(now, 2) }); person('elder', x + 74 * dx, 242, { face: -dx, breath: br(now, 3), nod: 0.08 }); };
  /** 圣殿的廊子里：光在 262，围着的人在两边 */
  const LX = 270;
  const ring = (now, p, more = 1) => {
    if (more) { person('man2', 78, 234, { k: 0.94, breath: br(now, 5) }); person('woman2', 100, 233, { k: 0.92, breath: br(now, 6) }); person('sick38', 40, 236, { k: 0.98, breath: br(now, 7), lean: 0.72 * p.knee, nod: 0.3 * p.knee, h1: p.knee > 0.05 ? [lerp(7, 13, p.knee), lerp(-40, -25, p.knee)] : undefined }); roll(18, 214, 0.95, 1.42); }
    X.jesus(LX, 242, now, { bright: p.br ?? 1 }); const o = { rim: 0.35, rimC: LIGHT.rim }, b = p.bow ?? 0, le = p.lean ?? 0;
    person('scribe2', 138, 243, { breath: br(now, 1), ...o, lean: 0.42 * b, h1: b > 0.05 ? [lerp(8, 20, b), lerp(-42, -62, b)] : undefined }); person('oldscroll', 190, 243, { breath: br(now, 2), ...o, face: b > 0.5 ? -1 : 1, lean: 0.38 * b, h1: [lerp(16, 12, p.hug), lerp(-58, -66, p.hug)], h2: [lerp(15, 10, p.hug), lerp(-48, -56, p.hug)] }); A.scroll(190 + (b > 0.5 ? -1 : 1) * lerp(19, 13, p.hug), 243 - lerp(60, 66, p.hug), 0.95, 0, 0.25);
    person('scribe', 334, 243, { face: -1, breath: br(now, 3), ...o, lean: 0.1 * le, h1: le > 0.05 ? [lerp(8, 32, le), lerp(-42, -66, le)] : undefined }); person('elder', 372, 242, { face: -1, breath: br(now, 4), ...o }); person('man', 410, 240, { face: -1, breath: br(now, 8) });
  };
  const talkSet = ({ now, p }) => { const v = S.cam(p, now); A.portico(v, now, {}); lens(v, 1, () => ring(now, p)); };
  const grave = (x, y, k, o, v, now) => put(x, y, k, () => { box(-20, -42, 40, 42, '#8d7a86', 3); g.beginPath(); g.moveTo(-14, 0); g.lineTo(-14, -24); g.arc(0, -24, 14, Math.PI, 0); g.lineTo(14, 0); g.closePath(); g.fillStyle = X.mix('#1d1a30', '#ffe2a0', o); g.fill(); if (o > 0.05) { glow(0, -18, 46, 0.7 * o); A.little(lerp(0, -6, o), lerp(0, 5, o), 0.95, '#f2e6cc', { face: -1, wrap: '#fff6e0' }); } put(32 * o, -18, 1, () => { oval(0, 0, 18.5, 18.5, '#6f6078'); oval(-1, -1, 16.5, 16.5, '#a99aa6'); limb([[-8, -5], [3, -9]], '#857689', 1.6); limb([[-4, 6], [8, 3]], '#857689', 1.6); }, o * 1.7); if (v > 0.03 && o < 0.5) limb([[-15, 1], [15, 1]], `rgba(255,220,150,${0.8 * v})`, 2); });
  const wheel = (x, y, h, now, k = 1) => put(x, y, k, () => { limb([[0, -4], [0, -26]], '#5f4230', 6); oval(0, -4, 27, 7, '#6b4a32'); oval(0, -5.5, 27, 7, '#8a6442'); const t = now * 3; limb([[Math.cos(t) * 20, -5.5 + Math.sin(t) * 5], [-Math.cos(t) * 20, -5.5 - Math.sin(t) * 5]], '#6b4a32', 2); oval(0, -26, 17, 4.6, '#6b4a32'); oval(0, -27.4, 17, 4.6, '#a37a52'); const H = lerp(9, 33, h), w = lerp(12, 9, h), wb = Math.sin(now * 7) * 0.4; g.beginPath(); g.moveTo(-w * 0.8, -28); g.bezierCurveTo(-w * lerp(1.1, 1.8, h) + wb, -28 - H * 0.3, -w * lerp(1, 1.5, h), -28 - H * 0.75, -w * lerp(0.4, 0.65, h), -28 - H); g.lineTo(w * lerp(0.4, 0.65, h), -28 - H); g.bezierCurveTo(w * lerp(1, 1.5, h), -28 - H * 0.75, w * lerp(1.1, 1.8, h) + wb, -28 - H * 0.3, w * 0.8, -28); g.closePath(); g.fillStyle = '#b0683f'; g.fill(); if (h > 0.4) { oval(0, -28 - H, w * 0.65, 2, '#6d3c22'); limb([[-w * 1.3, -28 - H * 0.55], [w * 1.3, -28 - H * 0.55]], '#cf8a5c', 1.4); } });

  return {
    pool: poolSet, risen: poolSet,
    mat: ({ now, p }) => { const v = S.cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#c4ab84'); for (let n = -10; n < 16; n++) for (let r = -3; r < 7; r++) box(n * 92 + (r % 2 ? 46 : 0), r * 66 - 20, 88, 62, r * n % 3 ? '#cbb28a' : '#bfa57e', 3); poly([[20, 72], [372, 58], [384, 236], [28, 252]], 'rgba(60,36,30,.25)'); poly([[16, 66], [370, 52], [380, 230], [24, 246]], STRAW); for (let n = 0; n < 34; n++) { const u = n / 33; limb([[16 + 354 * u, 66 - 14 * u], [24 + 356 * u, 246 - 16 * u]], n % 2 ? 'rgba(140,104,56,.55)' : 'rgba(236,212,150,.5)', 2); } for (const r of [0.08, 0.92]) limb([[17, 66 + 180 * r], [375, 52 + 178 * r]], '#8a5a3c', 4);
      // 磨薄的那一片：侧躺的身子压出来的
      fade(0.7, () => { const c = '#a5875a'; oval(86, 150, 23, 20, c); limb([[134, 150], [190, 151]], c, 60); limb([[190, 151], [236, 152]], c, 48); limb([[236, 144], [318, 140]], c, 23); limb([[236, 162], [322, 166]], c, 23); limb([[128, 176], [204, 188]], c, 15); }); for (let n = 0; n < 34; n++) { const x = 104 + RN[n] * 206, y = 130 + RN[n + 40] * 48; limb([[x, y], [x + 7, y + (RN[n + 9] - 0.5) * 9]], n % 2 ? '#7f6440' : '#d9bd84', 1.6); } for (let n = 0; n < 12; n++) limb([[24 + n * 30, 246 - n * 1.3], [22 + n * 30 + RN[n] * 8, 256 - n * 1.3]], STRAWD, 2); const u = Math.sin(now * 0.2) * 14; poly([[-300, -300], [120 + u, -300], [-60 + u, 700], [-500, 700]], 'rgba(60,40,60,.16)'); }); },
    rush: ({ s, now, p }) => { const v = S.cam(p, now); bethesda(v, now); lens(v, 1, () => {
      X.lying('sickB', -150, 232, { k: 0.86 }); matAt(70); const Q = ['bearer1', 'sickA', 'woman2', 'bearer3', 'man2', 'bearer2', 'withered']; const gone = p.c > 0.9 ? 1 : 0;
      Q.forEach((w, n) => { const u = cl(p.u * 1.5 - n * 0.075), x1 = 344 + n * 27, x = lerp(-190 - n * 62, x1, u); if (gone) return; const wade = cl((x - 296) / 40); person(w, x, FL - 4 + wade * 30 + (n % 2) * 3, { k: 0.98, lean: u < 0.98 ? 0.24 : 0, step: u > 0.01 && u < 0.98 ? now * 9 + n : null, h1: u < 0.98 ? [24, -56] : undefined, breath: br(now, n) }); });
      if (gone) [342, 376, 418].forEach((x, n) => person(Q[n * 2], x, FL + 27, { face: -1, breath: br(now, n) }));
      const c = cl(p.c), cx = lerp(108, 246, c), on = c > 0.03 && c < 0.97, q = on ? Math.sin(now * 4) : 0; // 用胳膊撑着往前爬：上身贴近地面，腿拖在后面
      put(cx, FL + 3, 1, () => { limb([[-10, -9], [-34, -7], [-60, -3]], CAST.sick38.shade, 13); limb([[-10, -11], [-32, -9 + q], [-56, -4]], CAST.sick38.cloth, 13); limb([[-58, -3], [-66, -3]], CAST.sick38.skin, 6); limb([[14, -17], [22, -6], [33 - q * 6, -2]], '#8f5c3c', 7); limb([[-10, -11], [18, -20]], CAST.sick38.cloth, 20); limb([[-9, -20], [-7, -4]], CAST.sick38.sash, 5); limb([[18, -22], [28, -28]], CAST.sick38.skin, 8); put(31, -33, 1, () => { oval(-2, -1.4, 10.6, 11.4, CAST.sick38.hair); poly([[-12, -2], [-3, 8], [-8, 16], [-15, 11]], CAST.sick38.hair); oval(2, 0.8, 8.8, 10.2, CAST.sick38.skin); poly([[-9, -3], [-5, -10.6], [4, -12], [11, -5.4], [2, -6.2], [-3, -1], [-4.4, 4]], CAST.sick38.hair); poly([[-3, 4], [10.8, 2], [9.4, 13], [4, 22], [-1, 12]], CAST.sick38.beard); }, 0.2); limb([[17, -19], [28, -8], [42 + q * 6, -2]], CAST.sick38.cloth, 8); oval(43 + q * 6, -2, 4.4, 4, CAST.sick38.skin); });
      water(now, { stir: p.stir }); }); },
    along: ({ now, p }) => { const v = S.cam(p, now); bethesda(v, now, { edge: -1500, y: 232 }); lens(v, 1, () => { person('blind', 300, 228, { k: 0.86, face: -1, sit: 1, seat: 8, breath: br(now, 1) }); person('withered', 342, 228, { k: 0.86, face: -1, sit: 1, seat: 8, breath: br(now, 2) }); const x = lerp(30, 236, p.u); carry(x, 236, { now, x0: 30, x1: 236, u: p.u }); water(now, { edge: -1600, y: 246 }); fade(0.22, () => put(0, 488, 1, () => { g.scale(1, -1); person('sick38', x, 236, { h1: [12, -58] }); roll(x + 2, 173, 0.95); })); }); },
    gone: ({ now, p }) => { const v = S.cam(p, now); bethesda(v, now); lens(v, 0.72, () => { X.jesus(lerp(210, 356, p.u), 214, now, { h: lerp(80, 58, p.u), a: lerp(1, 0.75, p.u), lean: 0.15 }); A.crowd(120, 330, 214, 9, now, { k: 1.5, seed: 8, spread: 6 }); }); lens(v, 1, () => { others(now, 1); [[60, 'man2', 1], [92, 'bearer3', -1], [130, 'woman', 1], [168, 'man', 1], [206, 'bearer2', -1], [262, 'woman2', -1]].forEach(([x, w, f], n) => person(w, x, 240 + (n % 2) * 3, { face: f, breath: br(now, n) })); water(now); }); },
    street: ({ now, p }) => { const v = S.cam(p, now); A.street(v, now, {}); lens(v, 1, () => { men(now, 172, p.t); const back = p.look < -0.3; carry(lerp(-40, 112, p.u), 243, { now, x0: -40, x1: 112, u: p.u, nod: p.look > 0 ? 0.55 * p.look : 0, ...(back ? { face: -1 } : {}) }); }); },
    tell: ({ now, p }) => { const v = S.cam(p, now); A.gate(v, now, { time: 'day' }); lens(v, 1, () => { men(now, 210, 0); carry(0, 246, { now, x0: 20, x1: 146, u: p.u }); }); },
    court: ({ now, p }) => { const v = S.cam(p, now); X.court(v, now, { crowd: 16 }); lens(v, 1, () => { X.jesus(p.jx, 245, now, { lean: p.jx > 225 ? -0.2 : 0 }); carry(0, 246, { now, x0: -20, x1: 142, u: p.u, nod: p.nod, rim: p.jx < 300 ? 0.4 : 0, rimC: LIGHT.rim }); }); },
    up: ({ now, p }) => { const v = S.cam(p, now); X.court(v, now, { crowd: 12, time: 'dusk' }); lens(v, 0.9, () => S.above(200, 150, p.a, now)); lens(v, 1, () => { [[90, 'scribe'], [132, 'oldscroll'], [272, 'scribe2'], [312, 'elder']].forEach(([x, w], n) => person(w, x, 246, { face: n > 1 ? -1 : 1, nod: -0.35 * p.a, breath: br(now, n) })); }); },
    yard: ({ now, p }) => { const v = S.cam(p, now); A.portico(v, now, {}); lens(v, 1, () => { X.jesus(LX, 242, now, { bright: p.br }); ['elder', 'scribe2', 'scribe'].forEach((w, n) => X.go(w, -190 + n * 40, 110 + n * 40, p.u, 243, now, { rim: 0.3, rimC: LIGHT.rim, h1: n === 2 && p.dk < 0.5 ? [30, -64] : undefined, ...(p.dk > 0.5 && n > 0 ? { face: -1, lean: 0.12 } : {}), ...(p.dk > 0.5 && n === 0 ? { lean: 0.14 } : {}) })); person('man2', 350, 241, { face: -1, breath: br(now, 5) }); person('woman', 386, 241, { face: -1, breath: br(now, 6) }); }); A.dim(0.2 * p.dk); },
    talk: talkSet, crowd2: talkSet, faces: talkSet, legs: talkSet, feet: talkSet, quiet: talkSet,
    potter: ({ now, p }) => { const v = S.cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#d9ad7c'); box(-1600, 196, 3600, 40, '#b87f56'); for (let n = 0; n < 26; n++) box(-500 + n * 47, 20 + RN[n + 8] * 160, 16, 2.4, 'rgba(130,80,50,.16)', 1); box(20, 60, 60, 64, '#8a5d3f', 2); box(26, 66, 48, 52, '#a9d0d2'); box(-1600, -30, 3600, 30, '#8a5d3f'); for (const [y, n0] of [[84, 0], [140, 3]]) { box(250, y, 210, 6, '#8a5d3f', 1); for (let n = 0; n < 6; n++) jar(270 + n * 34, y, 0.62 + ((n + n0) % 3) * 0.14, ['#c2713f', '#b0683f', '#d9a35c'][(n + n0) % 3]); } box(-1600, 232, 3600, 900, '#a9835c'); limb([[-1600, 233], [1900, 233]], '#cda375', 2.4); poly([[26, 120], [74, 120], [210, 300], [90, 300]], 'rgba(255,240,200,.14)'); for (let n = 0; n < 3; n++) jar(-60 + n * 30, 240, 0.9 + n * 0.1, '#a9613a');
      box(104, 216, 34, 28, '#7d5a3e', 2); box(326, 224, 26, 18, '#7d5a3e', 2); const h = p.h, k = p.k, q = Math.sin(now * 2) * 1.2; person('potter', 124, 244, { sit: 1, seat: 28, lean: 0.24, nod: 0.1, h1: [48, -36 - 24 * h + q], h2: [42, -34 - 24 * h + q], breath: br(now, 0) }); wheel(182, 246, h, now); person('child', 338, 243, { k: 0.74, face: -1, sit: 1, seat: 24, lean: 0.24, nod: k < 0.6 ? -0.1 : 0.12, h1: [47, -33 - 18 * k + q], h2: [42, -31 - 18 * k + q], breath: br(now, 1) }); wheel(292, 244, k, now + 1, 0.74); }); },
    graves: ({ now, p }) => { const v = S.cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#6f5f86', '#5d5078'], y: 150 }); lens(v, 0.8, () => { [[96, '#8a7890'], [152, '#7c6b86'], [212, '#6d5d7b']].forEach(([y, c], r) => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, y - 10 * Math.sin(x * 0.006 + r) - 4 * Math.sin(x * 0.021 + r * 2)]); q.push([1900, 1100]); poly(q, c); }); [[96, 0.72], [152, 0.9], [212, 1.1]].forEach(([y0, k], r) => { for (let n = -4; n < 9; n++) { const x = n * 92 + r * 38 - 30, y = y0 + 40 - 10 * Math.sin(x * 0.006 + r); grave(x, y, k, cl(p.o * 1.7 - RN[n + 14 + r * 13] * 0.7), p.v, now); } }); }); lens(v, 1, () => { S.flat(262, '#5a4c69'); if (p.v > 0.02) X.jesus(20, 266, now, { a: p.v, bright: 1.3 }); }); },
    jordan: ({ now, p }) => { const v = S.cam(p, now); X.jordan(v, now, { crowd: 10 }); lens(v, 1, () => { person('baptist', 96, 240, { face: -1, h1: [22, -72], breath: br(now, 0) }); person('scribe', 26, 233, { breath: br(now, 1) }); person('scribe2', -14, 233, { breath: br(now, 2) }); }); },
    lamp: ({ now, p }) => { const v = S.cam(p, now); X.desert(v, now, { time: 'night' }); lens(v, 1, () => { glow(200, 130, 210, 0.55); X.lampstand(200, 244, 84, now, 1); put(200, 158, 1.5, () => S.oil(0, 0, 1, now, 1)); [['woman', 118], ['man2', 78], ['child', 148], ['bearer1', 262], ['scribe2', 300], ['woman2', 338]].forEach(([w, x], n) => { const side = x < 200 ? 1 : -1, u = p.u; if (u > 0.985) return; const xx = lerp(x, 200 - side * 420, u), up = u < 0.03 ? 0.5 + 0.5 * Math.sin(now * 3 + n) : 0; person(w, xx, 246, { k: w === 'child' ? 0.68 : 1, face: u > 0.03 ? -side : side, step: u > 0.03 ? now * 6 + n : null, h1: u < 0.03 ? [20, -74 - 20 * up] : undefined, h2: u < 0.03 ? [12, -78 - 18 * up] : undefined, rim: 0.5 * (1 - u), rimC: LIGHT.rim }); }); }); },
    study: ({ now, p }) => { const v = S.cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#5f4c62'); box(-1600, 192, 3600, 40, '#4b3a50'); for (let n = 0; n < 26; n++) box(-500 + n * 47, 20 + RN[n + 8] * 160, 16, 2.4, 'rgba(30,16,40,.2)', 1); box(-1600, -30, 3600, 34, '#3a2c3c'); box(20, 92, 110, 6, '#3a2c3c', 1); for (let n = 0; n < 7; n++) put(30 + n * 15, 86, 0.8, () => { oval(0, 0, 7.4, 7.4, n % 2 ? '#cbb68c' : '#bda47a'); oval(0, 0, 2.6, 2.6, '#7a5a3a'); }); box(286, 98, 84, 134, '#3a2c3c', 2); box(294, 106, 68, 126, '#1b2250'); for (let n = 0; n < 6; n++) oval(300 + RN[n] * 56, 114 + RN[n + 9] * 40, 1, 1, '#dfe4ff'); box(-1600, 230, 3600, 900, '#4a3a48'); limb([[-1600, 231], [1900, 231]], '#6f5a66', 2.2); if (p.j > 0.02) { g.save(); g.beginPath(); g.rect(294, 106, 68, 128); g.clip(); X.jesus(328, 234, now, { a: p.j, bright: 1.2 }); g.restore(); fade(p.j, () => poly([[296, 233], [360, 233], [380, 320], [220, 320]], 'rgba(255,214,130,.22)')); }
      glow(120, 170, 130, 0.5); box(92, 214, 30, 28, '#3a2c3c', 2); person('oldscroll', 108, 243, { sit: 1, seat: 28, lean: 0.34, nod: 0.22, h1: [52, -41], h2: [32, -40], breath: br(now, 0), rim: 0.25, rimC: LIGHT.rim }); A.table(186, 246, 130); if (p.q > 0.02) glow(186, 214, 62, 0.6 * p.q); A.scroll(180, 214, 1.5, 1, 0); S.oil(232, 221, 1, now, 1); }); },
    moses: ({ now, p }) => { const v = S.cam(p, now); X.desert(v, now, { time: 'dawn' }); lens(v, 1, () => { S.rock(150, 246, 1.5, '#a8866c', '#86684f'); if (p.j > 0.02) X.jesus(330, 246, now, { a: p.j, bright: 1.1 }); person('mosesold', 158, 246, { sit: 1, seat: 28, lean: 0.24, nod: 0.24, h1: [42 + Math.sin(now * 3) * 3, -47], h2: [26, -40], breath: br(now, 0), rim: 0.4 * p.j, rimC: LIGHT.rim }); A.scroll(200, 208, 1.1, 1, -0.06); const hx = 200 + Math.sin(now * 3) * 3; limb([[hx, 204], [hx + 8, 184]], '#6b4a30', 2.2); S.rock(204, 247, 1.35, '#b08e72', '#8d7052'); }); },
    home: ({ now, p }) => { const v = S.cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => carry(0, 252, { now, x0: 0, x1: 236, u: p.u })); },
    lake: ({ now, p }) => { const v = S.cam(p, now); X.lake(v, now, { boat: 0, nets: 0 }); lens(v, 0.86, () => A.crowd(lerp(-420, -240, p.u), lerp(60, 170, p.u), 246, 34, now, { k: 1.25, seed: 4, spread: 18, face: 1 })); lens(v, 1, () => { X.jesus(lerp(190, 292, p.u), LAKE.floor + 6, now, { lean: 0.15 }); X.go('peter', 130, 232, p.u, LAKE.floor + 6, now); X.go('andrew', 92, 196, p.u, LAKE.floor + 7, now); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
