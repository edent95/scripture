// 《使徒行传》第 12 章，「讲成故事」的写法：睡在两个兵中间的彼得、自己开的铁门、忘了开门的罗大、高台上的希律。
// 布景用 acts-stage.js（A.）与 bible-stage.js（S.），人物长相在 FOLK / ACTS_FOLK，本章的配角在 MINE。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换）。天使和上帝只画成光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, AUDIENCE, actsStage } from './acts-stage.js';

const START = {
  court: { cx: 230, cy: 140, z: 0.85, m: 0 },
  lake: { cx: 200, cy: 150, z: 0.9, m: 0 },
  arrest: { cx: 200, cy: 150, z: 0.95, x: 0 },
  jail: { cx: 200, cy: 140, z: 0.8, m: 0, t: 0 },
  jail2: { cx: 200, cy: 130, z: 1, m: 1, t: 0 },
  pray: { cx: 200, cy: 150, z: 0.85, m: 0, r: 0 },
  cell: { cx: 190, cy: 160, z: 0.9, m: 0, light: 0, up: 0, x: 150, open: 0 },
  walk: { cx: 60, cy: 150, z: 1.1, x: 40, open: 0, gone: 0 },
  lane: { cx: 200, cy: 140, z: 1, x: 170, m: 0 },
  street: { cx: 200, cy: 130, z: 0.9, x: 0, m: 0 },
  knock: { cx: 200, cy: 150, z: 1, m: 0, rx: 392, hand: 0 },
  open: { cx: 200, cy: 150, z: 1.2, m: 0 },
  inside: { cx: 200, cy: 150, z: 1, m: 0, r: 0 },
  tell: { cx: 200, cy: 150, z: 1, m: 0, t: 0 },
  leave: { cx: 250, cy: 150, z: 1, x: 0 },
  court2: { cx: 220, cy: 140, z: 0.85, m: 2 },
  morning: { cx: 200, cy: 150, z: 0.9, m: 0 },
  coast: { cx: 200, cy: 130, z: 0.8, x: 0 },
  harbor: { cx: 200, cy: 140, z: 0.9, m: 0 },
  stage: { cx: 200, cy: 130, z: 0.75, m: 0, sun: 0, dark: 0 },
  spread: { cx: 200, cy: 130, z: 1.1, t: 0 },
  home: { cx: 300, cy: 160, z: 1.1, m: 0, x: 0 },
  road: { cx: 200, cy: 140, z: 0.95, x: 0 },
};
export const BEATS = chain(START, [
  ['希律王动手抓人了', 'court', 7, { cx: 318, cy: 152, z: 1.35 }],
  ['用刀杀了约翰的兄弟雅各', 'court', 6, { m: 1, cx: 200, cy: 150, z: 0.95 }],
  ['从前和彼得一起在湖上打鱼', 'lake', 9, { cx: 200, cy: 158, z: 1.25 }],
  ['看了看城里人的脸色', 'arrest', 8, { x: 1, cx: 170, cy: 158, z: 1.25 }],
  ['十六个兵，分成四班', 'jail', 8, { cx: 200, cy: 164, z: 1.12 }],
  ['夜里一直亮着灯', 'pray', 8, { cx: 200, cy: 168, z: 1.15 }],
  ['一天过去了，又一天过去了', 'jail2', 9, { t: 2, cx: 200, cy: 146, z: 0.82 }],
  ['睡在两个士兵中间', 'cell', 7, { cx: 154, cy: 176, z: 1.35 }],
  ['左手连着一个兵', 'cell', 7, { cx: 118, cy: 206, z: 2.5 }],
  ['他自己睡得很沉', 'cell', 6, { cx: 154, cy: 186, z: 2.1 }],
  ['牢房里忽然有了光', 'cell', 7, { m: 1, light: 1, cx: 186, cy: 156, z: 1.1 }],
  ['天使拍了拍他的肋旁', 'cell', 5, { m: 1, light: 1.15, cx: 170, cy: 180, z: 1.8 }],
  ['他一起身，铁链', 'cell', 7, { m: 2, light: 1, up: 1, cx: 160, cy: 180, z: 1.5 }],
  ['像叫一个孩子出门', 'cell', 7, { m: 3, light: 1, up: 1, cx: 160, cy: 168, z: 2 }],
  ['披上外衣，跟着我', 'cell', 6, { m: 4, light: 1, up: 1, x: 268, open: 1, cx: 246, cy: 158, z: 1.25 }],
  ['彼得跟着那道光往外走', 'walk', 7, { x: 170, cx: 200, cy: 160, z: 1.35 }],
  ['第一道岗，过去了', 'walk', 6, { x: 380, cx: 360, cy: 160, z: 1.15 }],
  ['第二道岗，也过去了', 'walk', 6, { x: 700, cx: 690, cy: 162, z: 1.3 }],
  ['前面是通往城里的铁门', 'walk', 8, { x: 850, open: 1, cx: 930, cy: 140, z: 0.95 }],
  ['他们走过了一条街', 'lane', 7, { x: 230, cx: 230, cy: 150, z: 1.15 }],
  ['街上只有他一个人', 'lane', 6, { m: 1, x: 236, cx: 200, cy: 120, z: 0.75 }],
  ['现在我真知道了', 'lane', 7, { m: 2, x: 236, cx: 236, cy: 166, z: 1.9 }],
  ['往马利亚家走去', 'street', 8, { x: 1, cx: 240, cy: 132, z: 0.92 }],
  ['好些人还聚在里面祷告', 'inside', 6, { cx: 220, cy: 176, z: 1.55 }],
  ['彼得敲了敲大门', 'knock', 6, { hand: 1, cx: 160, cy: 164, z: 1.5 }],
  ['一个名叫罗大的使女', 'knock', 7, { rx: 270, cx: 226, cy: 156, z: 1.1 }],
  ['她的手还没碰到门闩', 'knock', 7, { m: 1, rx: 246, cx: 232, cy: 166, z: 1.9 }],
  ['是彼得！', 'knock', 4, { m: 2, rx: 246, cx: 202, cy: 164, z: 1.6 }],
  ['高兴得顾不上开门', 'knock', 6, { m: 3, rx: 400, cx: 260, cy: 156, z: 1.05 }],
  ['彼得还站在门外', 'knock', 6, { m: 4, rx: 470, cx: 140, cy: 160, z: 1.4 }],
  ['罗大冲进屋里', 'inside', 7, { m: 1, r: 1, cx: 120, cy: 158, z: 1.2 }],
  ['罗大不肯改口', 'inside', 7, { m: 1, r: 1, cx: 74, cy: 164, z: 1.8 }],
  ['他们为彼得求了这么多天', 'inside', 7, { m: 1, r: 1, cx: 210, cy: 150, z: 0.85 }],
  ['咚，咚，咚', 'knock', 6, { m: 5, rx: 470, hand: 1, cx: 172, cy: 160, z: 2.1 }],
  ['门终于开了', 'open', 8, { cx: 210, cy: 158, z: 1.4 }],
  ['大家一下子都要说话', 'tell', 6, { cx: 200, cy: 160, z: 1.3 }],
  ['他讲给他们听', 'tell', 8, { m: 1, cx: 150, cy: 160, z: 1.7 }],
  ['说完，他又走进黑夜里', 'leave', 8, { x: 1, cx: 170, cy: 140, z: 0.9 }],
  ['天亮了。铁链还在地上', 'morning', 7, { cx: 180, cy: 184, z: 1.4 }],
  ['他审问了看守的兵', 'court2', 7, { m: 2, cx: 220, cy: 152, z: 1.1 }],
  ['到海边的大城该撒利亚住下', 'coast', 8, { x: 1, cx: 220, cy: 150, z: 1 }],
  ['可是他们吃的粮食', 'harbor', 8, { cx: 180, cy: 160, z: 1.15 }],
  ['先说通了王身边的内侍', 'harbor', 7, { m: 1, cx: 266, cy: 160, z: 1.7 }],
  ['穿上王袍，坐在高台上', 'stage', 9, { sun: 1, cx: 246, cy: 130, z: 1.15 }],
  ['底下的人越喊越响', 'stage', 7, { m: 1, sun: 1, cx: 170, cy: 150, z: 0.85 }],
  ['这是神的声音，不是人的', 'stage', 6, { m: 1, sun: 1, cx: 120, cy: 200, z: 1.5 }],
  ['希律听见了。他没有叫', 'stage', 6, { m: 2, sun: 1.1, cx: 296, cy: 128, z: 2.3 }],
  ['主的天使立刻击打他', 'stage', 7, { m: 3, sun: 0.1, dark: 1, cx: 270, cy: 134, z: 1.35 }],
  ['高台上的座位，空了', 'stage', 7, { m: 4, sun: 0.2, dark: 0.4, cx: 290, cy: 150, z: 1.7 }],
  ['从一家传到另一家', 'spread', 9, { t: 1, cx: 200, cy: 140, z: 0.8 }],
  ['巴拿巴和扫罗已经把救济款', 'home', 7, { cx: 250, cy: 164, z: 1.35 }],
  ['他们带上了马利亚的儿子', 'home', 7, { m: 1, cx: 306, cy: 160, z: 1.5 }],
  ['马可出了门，回头看了一眼', 'home', 7, { m: 2, x: 1, cx: 250, cy: 150, z: 1.1 }],
]);

const MINE = {
  petercloak: { ...FOLK.peter, shade: '#8a6a48', robe: 1 },
  herodking: { ...FOLK.governor, skin: '#a26a44', hair: '#4a3024', beard: '#4a3024', top: '#7a2f5a', cloth: '#7a2f5a', shade: '#5a2042', sash: '#f0b451', edge: '#f4cf7d', crown: 1 },
  herodsilver: { ...FOLK.governor, skin: '#a26a44', hair: '#4a3024', beard: '#4a3024', top: '#dfe5ee', cloth: '#dfe5ee', shade: '#b3bccb', sash: '#f4f8ff', edge: '#ffffff', crown: 1 },
  tyrian: { ...FOLK.man, top: '#7a3f7a', cloth: '#7a3f7a', shade: '#5c2e5c', sash: '#f0c46a', turban: '#d9a24a' },
  tyrian2: { ...FOLK.man2, top: '#3f7f8a', cloth: '#3f7f8a', shade: '#2e606a', sash: '#f0d9a0', wrap: '#e6d8b4', band: '#2e606a' },
  blastus: { ...FOLK.servant, gown: 1, top: '#e9dcc0', cloth: '#e9dcc0', shade: '#c4b48f', sash: '#7a2f5a', edge: '#f0b451' },
};
const LOOKS = { ...FOLK, ...ACTS_FOLK, ...MINE };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...MINE }), A = actsStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, flat, sky, house, palm, jar, dust, blaze, oil, bush, rock, tree, ridge } = S;
  const { mix, tone } = A;
  /** 走路：镜头推过去那三秒里才迈步 */
  const wk = (s, now, on = 1, r = 6.4) => (on && s < 2.95 ? now * r : null);
  /** 跪着：袍子拖在后面 */
  const kneel = (who, x, y, o = {}) => { const c = LOOKS[who].cloth, sk = LOOKS[who].skin; put(x, y, o.k ?? 1, () => { limb([[4, -6], [-22, -5]], c, 11); oval(-30, -4, 5, 3.6, sk); }, 0, o.face ?? 1); person(who, x, y, { ...o, sit: 0.46, seat: 14 }); };
  /** 几个人一排：[名字, x, y, 其余] */
  const cast = (rows) => rows.forEach(([w, x, y, o]) => person(w, x, y, o));
  /** 天使：没有形状的一团光 */
  const angel = (x, y, a, now, r = 1) => { if (a <= 0.01) return; const w = 1 + 0.05 * Math.sin(now * 1.1); glow(x, y, 190 * r * w, 0.5 * a, '255,232,176'); glow(x, y, 92 * r * w, 0.8 * a, '255,246,214'); glow(x, y, 40 * r, 0.9 * a, '255,253,240'); for (let n = 0; n < 12; n++) { const t = now * 0.3 + n * 0.9, q = 26 + RN[n] * 52; oval(x + Math.cos(t) * q * 0.8, y + Math.sin(t * 1.3) * q * 0.7, 1.5, 1.5, `rgba(255,250,224,${0.75 * cl(a) * (0.5 + 0.5 * Math.sin(now * 2 + n * 2))})`); } };
  const PRAY = [['markmother', 214, 252, -1], ['man', 262, 258, -1], ['mark', 306, 250, -1], ['woman', 350, 260, -1], ['elder', 132, 256, 1], ['man2', 88, 250, 1], ['woman2', 46, 262, 1]];
  /** 门的轮廓敲击声：三道短线 */
  const knockMarks = (x, y, now) => { const a = cl(Math.sin(now * 7) * 1.4); for (const [u, v] of [[-10, -12], [-15, -1], [-11, 10]]) limb([[x + u, y + v], [x + u * 1.8, y + v * 1.8]], `rgba(255,232,176,${0.85 * a})`, 2.4); };
  const guard = (x, y, o = {}, spear = 1) => { person('roman', x, y, { ...o, h1: spear ? [17, -58] : o.h1 }); if (spear) { const f = o.face ?? 1; limb([[x + f * 17, y + 2], [x + f * 17, y - 122]], '#8a6a44', 3); poly([[x + f * 17 - 4, y - 120], [x + f * 17, y - 136], [x + f * 17 + 4, y - 120]], '#c8ccd4'); } };

  /** 希律的大厅。m 0 发令 1 差役带刀出去、旁边的人在看 2 审问看守 */
  const court = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.3); A.audience(v, now, { night: m === 2 ? 0 : 0.25 });
    lens(v, 1, () => {
      person('herodking', AUDIENCE.seat, AUDIENCE.dais, { face: -1, sit: 1, seat: AUDIENCE.sitH, lean: m === 1 ? 0.2 : 0.05, nod: 0.03, h1: m === 0 ? [36, -62 + w * 2] : m === 2 ? [38, -58] : [18, -34], h2: m === 1 ? [14, -52] : null, breath: w * 0.5 });
      if (m === 0) { guard(150, 242, { nod: 0.1 }); guard(104, 246, { nod: 0.05 }); cast([['councillor', 40, 240, {}], ['councillor2', 4, 246, {}]]); }
      if (m === 1) { const x = 130 - Math.min(s, 5) * 26; guard(x, 244, { face: -1, step: now * 6 }); guard(x - 44, 248, { face: -1, step: now * 6 + 1 }); cast([['councillor2', 178, 240, { face: 1, nod: 0.05, h1: [16, -54], h2: [13, -52] }], ['councillor', 220, 246, { face: -1, h1: [24, -66 + w] }]]); }
      if (m === 2) { cast([['roman', 206, 246, { nod: 0.45, lean: 0.08 }], ['roman', 164, 242, { nod: 0.5, lean: 0.06 }], ['roman', 122, 246, { nod: 0.42, lean: 0.08 }]]); guard(58, 244, {}); guard(20, 248, {}); }
    });
  };
  const jail = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, t = m ? Math.min(1, s / 8) * 1.5 : 0, d = m ? (Math.cos(t * Math.PI * 2) + 1) / 2 : 1; // 1 白天 0 夜里
    const c = (a) => mix(tone(a, 'night'), a, d);
    sky(d > 0.5 ? 'day' : 'night', v, now, { sun: null, hills: [c('#a89a8c'), c('#96826e')], y: 176 });
    if (m) { g.fillStyle = `rgba(${d > 0.5 ? '24,28,64' : '96,120,150'},${0.75 * (1 - Math.abs(d - 0.5) * 2)})`; g.fillRect(-1600, -900, 3600, 1100); }
    lens(v, 0.2, () => { const u = ((t * 2) % 1 + 1) % 1, x = m ? lerp(20, 380, u) : 90, y = m ? 60 - Math.sin(u * Math.PI) * 60 : 30; glow(x, y, 90, 0.6, d > 0.5 ? '255,226,160' : '200,215,255'); oval(x, y, 13, 13, d > 0.5 ? '#ffeebd' : '#f1ecd8'); });
    lens(v, 0.55, () => { for (let n = -14; n < 20; n++) A.block(n * 66, 214, 60, 34 + RN[n + 40] * 34, { time: d > 0.5 ? 'day' : 'night', lit: d > 0.5 ? 0 : 0.7 * (n % 3 ? 1 : 0), seed: n + 20 }); });
    lens(v, 1, () => {
      const a = c('#a8977f'), b = c('#8a7a68'); box(-60, 24, 520, 214, a); for (let n = -1; n < 13; n++) box(-56 + n * 42, 10, 26, 18, a); for (let r = 0; r < 8; r++) for (let n = 0; n < 9; n++) box(-56 + n * 60 + (r % 2) * 28, 30 + r * 25, 50, 20, r * n % 4 === 1 ? b : c('#9f8e78'), 2);
      for (const x of [-70, 440]) { box(x - 40, -30, 80, 268, b); for (let n = 0; n < 3; n++) box(x - 40 + n * 30, -46, 20, 18, b); box(x - 7, 40, 14, 30, '#241d30', 6); }
      box(154, 96, 92, 144, c('#6b5c54'), 30); box(163, 106, 74, 134, '#1c1728', 24); for (let n = 0; n < 7; n++) limb([[169 + n * 10.4, 108 + Math.abs(3 - n) * 3], [169 + n * 10.4, 238]], c('#7d7a86'), 4); for (const y of [140, 190]) limb([[164, y], [236, y]], c('#6c6876'), 5); box(196, 160, 13, 16, c('#b08a4a'), 2);
      box(-1600, 236, 3600, 900, c('#c2a47c')); for (let n = 0; n < 34; n++) oval(-500 + RN[n] * 1300, 246 + RN[n + 40] * 50, 9, 1.7, 'rgba(90,60,46,.25)');
      if (d < 0.6) for (const x of [134, 266]) A.torch(x, 168, 0.9, now, 1);
      if (!m) { for (const [x, f] of [[128, 1], [272, -1]]) { guard(x, 242, { face: f }); guard(x - f * 40, 246, { face: f }); } for (let q = 0; q < 3; q++) for (let n = 0; n < 4; n++) { const X = (q === 0 ? -40 : q === 1 ? 344 : 452) + n * 24, Y = 240 + (n % 2) * 5; person('roman', X, Y, { k: 0.8, face: q ? -1 : 1 }); } } else { guard(132, 242, { face: 1 }); guard(268, 242, { face: -1 }); }
    });
  };
  const roomOf = (v, now) => A.upper(v, now, { time: 'night', lit: 1 });
  const lampRound = (now) => { A.table(172, 262, 60, 'night'); oil(172, 238, 1.2, now); };
  const prayer = (now, skip = 0) => PRAY.forEach(([w, x, y, f], n) => { if (n >= PRAY.length - skip) return; const b = Math.sin(now * 1.1 + n) * 0.02; kneel(w, x, y, { k: 0.98, face: f, nod: 0.34 + b, lean: 0.12, h1: [18, -56], h2: [16, -54] }); });
  const pray = ({ now, p }) => { const v = cam(p, now); roomOf(v, now); lens(v, 1, () => { cast([['john', 20, 238, { nod: 0.4, h1: [16, -56], h2: [14, -54] }], ['jbrother', 392, 240, { face: -1, nod: 0.35, h1: [16, -56], h2: [14, -54] }], ['rhoda', -30, 240, { nod: 0.36, h1: [15, -54], h2: [13, -52] }]]); prayer(now); lampRound(now); }); };
  /** 罗大跑进来报信：m 0 大家在祷告 1 都转头看她 */
  const inside = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 5); roomOf(v, now);
    lens(v, 1, () => {
      if (!m) { cast([['john', 20, 238, { nod: 0.4, h1: [16, -56], h2: [14, -54] }]]); prayer(now); lampRound(now); return; }
      const x = lerp(-120, 34, p.r); person('rhoda', x, 250, { step: p.r < 0.98 ? now * 9 : null, lean: 0.1, h1: [34, -80 + w * 3], h2: [-26, -74 - w * 2] });
      cast([['man2', 112, 244, { face: -1, h1: [30, -72 + Math.sin(now * 3) * 3] }], ['elder', 156, 250, { face: -1, nod: 0.08 }]]); lampRound(now);
      for (const [q, X, Y] of [['markmother', 216, 252], ['man', 258, 258], ['mark', 300, 248], ['woman', 346, 258]]) kneel(q, X, Y, { face: -1, nod: -0.05, lean: 0.02 }); person('john', 392, 240, { face: -1, nod: 0.02 });
    });
  };
  /** 门里门外：墙从侧面切开，左边是街，右边是院子 */
  const yard = (v, now, door = 1) => {
    A.skyline(v, now, 'night', 0.35, 20);
    lens(v, 1, () => {
      A.paving(238, '#cbb088', 'night'); A.block(-190, 240, 150, 150, { time: 'night', lit: 0.1, door: 1, seed: 7 }); A.block(-60, 240, 110, 118, { time: 'night', lit: 0, seed: 22, c: '#cfae80' });
      box(212, 238, 1500, 60, '#4a3c4c'); for (let n = 0; n < 16; n++) limb([[226 + n * 40, 240], [214 + n * 44, 296]], 'rgba(20,12,30,.35)', 1.6);
      box(214, 62, 180, 178, '#5f5060'); box(214, 54, 180, 10, '#786672', 2); for (let n = 0; n < 12; n++) box(222 + RN[n + 60] * 150, 74 + RN[n + 90] * 150, 16, 3, 'rgba(20,12,30,.22)'); for (let n = 0; n < 9; n++) oval(300 + n * 9, 66 + Math.abs(Math.sin(n * 1.3)) * 22, 8, 6, n % 2 ? '#3f5a50' : '#4c6a58');
      // 里面的屋子
      box(386, 10, 420, 230, '#6a5a62'); box(378, 0, 436, 13, '#54465a', 2); for (let n = 0; n < 14; n++) box(396 + RN[n] * 300, 24 + RN[n + 30] * 190, 15, 3, 'rgba(20,12,30,.25)'); box(404, 116, 62, 124, '#8a6a52', 3); box(411, 124, 48, 116, '#ffcf86', 2); glow(434, 186, 130, 0.6, '255,196,110'); box(496, 50, 30, 38, '#ffcf86', 12); glow(510, 70, 70, 0.4, '255,196,110');
      poly([[411, 240], [459, 240], [430, 290], [330, 290]], 'rgba(255,200,120,.2)'); jar(330, 242, 1, '#8a5440'); jar(352, 246, 0.8, '#7a4a3c'); bush(296, 240, 0.9, '#3f5a50');
      // 院子后面的墙，和门这一道墙接在一起
      // 墙和门，切开来看
      box(190, 48, 26, 70, '#8a7678'); box(184, 40, 38, 10, '#a08a88', 2); for (let n = 0; n < 3; n++) limb([[190, 66 + n * 18], [216, 66 + n * 18]], 'rgba(30,18,34,.4)', 1.4); limb([[190, 118], [216, 118]], '#4a3428', 6); if (door) { box(198, 118, 11, 122, '#7a5236'); for (const y of [136, 176, 216]) box(196, y, 15, 5, '#3f3238', 1); box(209, 168, 9, 7, '#b08a4a', 2); limb([[213, 160], [213, 182]], '#d9b060', 3); } else { poly([[212, 118], [262, 126], [262, 250], [212, 240]], '#6b4730'); for (const y of [140, 190]) limb([[212, y], [262, y + 6]], '#3f3238', 4); }
    });
  };
  const knock = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, hit = Math.max(0, Math.sin(now * 7)); yard(v, now);
    lens(v, 1, () => {
      const kn = m === 5 || (m === 0 && p.hand > 0.3); const hands = kn ? [38 - hit * 5, -74] : m === 2 ? [30, -70] : null;
      if (m === 4) person('petercloak', 154, 244, { face: Math.sin(now * 0.9) > 0.2 ? 1 : -1, nod: 0.02, h1: [14, -56], h2: [10, -54] }); else person('petercloak', 158, 244, { lean: m === 5 ? 0.1 : 0.05, h1: hands });
      if (kn && m !== 1) knockMarks(192, 170, now);
      if (m < 4) { const x = p.rx, back = m === 3, run = m === 3 || (m === 0 && x < 385); const lx = x + (back ? 1 : -1) * 28, L1 = m === 2 ? 0 : 1;
        person('rhoda', x, 244, { face: back ? 1 : -1, step: run && s < 2.95 ? now * (back ? 11 : 6) : null, lean: back ? 0.22 : m === 1 ? 0.12 : m === 2 ? -0.06 : 0, nod: m === 1 ? 0.12 : m === 2 ? -0.12 : 0, h1: m === 2 ? [20, -92] : m === 3 ? [28, -66] : m === 1 ? [22, -64] : [28, -58], h2: m === 2 ? [14, -94] : m === 1 ? [25, -46] : [-14, -52] }); if (m !== 2 && m !== 3) oil(x - (m === 1 ? 25 : 28), 244 - (m === 1 ? 44 : 56), 0.9, now); else oil(272, 243, 0.9, now); }
    });
  };
  const open = ({ now, p }) => { const v = cam(p, now), w = Math.sin(now * 1.6); yard(v, now, 0); lens(v, 1, () => { glow(236, 150, 150, 0.55, '255,200,120'); person('petercloak', 160, 244, { h1: [24, -58 + w], h2: [14, -50] }); cast([['man2', 348, 240, { face: -1, h1: [18, -90], h2: [12, -92] }], ['woman', 386, 246, { face: -1, h1: [14, -88] }], ['mark', 316, 244, { face: -1, lean: -0.05, h1: [26, -78], h2: [-14, -66] }], ['markmother', 278, 250, { face: -1, h1: [16, -86], h2: [13, -88] }], ['rhoda', 236, 246, { face: -1, h1: [26, -84] }]]); oil(209, 160, 1.1, now); }); };
  /** 街：彼得走到马利亚家门前 */
  const street = ({ s, now, p }) => { const v = cam(p, now); A.street(v, now, { time: 'night', lit: 0.12 }); lens(v, 1, () => { for (const x of [288, 346, 404]) { g.beginPath(); g.moveTo(x - 13, 108); g.lineTo(x - 13, 74); g.arc(x, 74, 13, Math.PI, 0); g.lineTo(x + 13, 108); g.closePath(); g.fillStyle = '#ffcb78'; g.fill(); glow(x, 92, 54, 0.45, '255,196,110'); } person('petercloak', lerp(-30, 214, p.x), 246, { step: wk(s, now), lean: 0.06, nod: -0.05 }); }); };
  const tell = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 2); roomOf(v, now);
    lens(v, 1, () => {
      const L = [['man2', 52, 246, 1], ['elder', 14, 250, 1], ['rhoda', 92, 240, 1], ['markmother', 208, 250, -1], ['mark', 250, 244, -1], ['man', 292, 250, -1], ['woman', 334, 244, -1], ['john', 374, 250, -1]];
      L.forEach(([q, x, y, f], n) => person(q, x, y, { face: f, nod: m ? 0.03 : 0, h1: m ? (n % 3 === 0 ? [14, -60] : null) : n % 2 ? [26, -80 + Math.sin(now * 5 + n) * 5] : [22, -66 - Math.sin(now * 4 + n) * 4], h2: m ? null : n % 3 ? null : [16, -84 + w * 3] }));
      person('petercloak', 148, 252, { h1: m ? [32, -70 + w * 3] : [30, -88 + w * 3], h2: m ? [20, -52 - w * 2] : [-26, -78 - w * 2] });
    });
  };
  const leave = ({ s, now, p }) => { const v = cam(p, now); A.street(v, now, { time: 'night', lit: 0.5, open: 0.6 }); lens(v, 1, () => { person('rhoda', 352, 214, { k: 0.95, face: -1, h1: [24, -78] }); oil(329, 144, 0.8, now); person('petercloak', lerp(236, 20, p.x), 248, { face: -1, step: wk(s, now), lean: 0.06 }); }); };

  return {
    court, court2: court,
    /** 从前的湖：三个人一条船；然后少了一个 */
    lake({ s, now, p }) {
      const v = cam(p, now), late = s > 4.6, flash = cl(1 - Math.abs(s - 4.6) / 0.8), y = 206 + Math.sin(now * 1.2) * 2; sky(late ? 'dusk' : 'dawn', v, now, { sun: [300, late ? 158 : 130, 16], hills: ['#8a7a96', '#6f6a86'], y: 172 });
      const C = late ? ['#6a5a86', '#594c78', '#4a4068', '#3b345a', '#2e2a4a'] : ['#7fa3b8', '#6591aa', '#4e7f9b', '#3d6d8a', '#305b77'];
      lens(v, 0.5, () => { S.sea(0, now, { base: 178, c: C[0] }); });
      lens(v, 1, () => { S.sea(1, now, { base: 184, c: C[1] }); const jolt = Math.sin(now * 1.2) * 0.015;
        put(200, y, 1, () => { person('peter', 62, 6, { face: -1, lean: 0.2, h1: [30, -34 + Math.sin(now * 2) * 3], h2: [26, -30] }); person('john', -62, 6, { face: 1, lean: late ? 0.05 : 0.2, nod: late ? 0.3 : 0, h1: late ? null : [32, -34 + Math.sin(now * 2 + 1) * 3], h2: late ? null : [27, -30] }); if (!late) person('james', 6, 4, { face: 1, lean: 0.22, h1: [31, -34 + Math.sin(now * 2) * 3], h2: [26, -30] }); else limb([[-6, -16], [30, -64]], '#8a5a34', 4);
          g.save(); g.strokeStyle = 'rgba(240,228,196,.7)'; g.lineWidth = 1.2; for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(-30 + n * 9, -30); g.quadraticCurveTo(-24 + n * 8, -8 + (late ? 0 : 4), -34 + n * 10, 4); g.stroke(); } for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(-31, -26 + r * 8); g.quadraticCurveTo(6, -18 + r * 8, 44, -26 + r * 8); g.stroke(); } g.restore();
          poly([[-118, -28], [-96, -12], [96, -12], [120, -32], [98, 14], [74, 24], [-74, 24], [-98, 12]], '#8a5436'); limb([[-118, -28], [-96, -12], [96, -12], [120, -32]], '#e0b060', 3.4); limb([[-92, 4], [92, 4]], '#6d3f28', 2.2); }, jolt);
        S.sea(2.4, now, { base: 192, c: C[2] }); S.sea(4, now, { base: 208, c: C[3] }); });
      if (flash > 0) { g.fillStyle = `rgba(190,160,180,${0.85 * flash})`; g.fillRect(-900, -700, 2400, 1700); }
    },
    arrest({ s, now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'day' });
      lens(v, 1, () => { cast([['woman2', 40, 238, { face: 1 }], ['child', 66, 240, { k: 0.66 }], ['councillor2', 300, 216, { face: -1, h1: [16, -54], h2: [13, -52] }], ['councillor', 262, 218, { face: -1, h1: [26, -66] }]]); A.table(96, 240, 60); for (const x of [80, 98, 114]) oval(x, 216, 11, 3, '#e2c48a');
        const x = lerp(330, 150, p.x), st = wk(s, now); guard(x + 54, 252, { face: -1, step: st }); person('peter', x, 252, { face: -1, step: st, nod: 0.12, h1: [16, -42], h2: [14, -40] }); A.chainOf(x - 16, 210, x + 34, 204, 8); guard(x - 52, 252, { face: -1, step: st }); });
    },
    jail, jail2: jail, pray, inside, knock, open, street, tell, leave,
    /** 牢房。m 0 睡着 1 有光 2 铁链掉了 3 束腰带穿鞋 4 往外走 */
    cell({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.light, u = p.up; A.prison(v, now, { torch: 0.7, open: p.open });
      lens(v, 1, () => {
        const ax = m === 4 ? 330 : 238; angel(ax, 150, L, now, 1); if (L > 0.05) poly([[-200, 236], [500, 236], [600, 300], [-300, 300]], `rgba(255,236,180,${0.13 * L})`);
        const br = Math.sin(now * 1.4) * 0.7, px = p.x;
        for (const [x, f] of [[76, 1], [232, -1]]) person('roman', x, 246, { face: f, sit: 1, seat: 12, lean: -0.05, nod: 0.5, breath: br });
        const up = m >= 2;
        if (!up) { // 侧躺着睡，头朝左，天使拍他才动一动
          const a = m && L > 1.02 ? Math.min(1, (L - 1.02) * 10) : 0; box(98, 246, 122, 6, '#5a4a3e', 3);
          put(210, 234 - a * 3, 1, () => person('peter', 0, 0, { nod: 0.16, h1: [-10, -56], h2: [-14, -44], breath: br * 1.4 }), -Math.PI / 2 + a * 0.12);
          poly([[142, 249], [144, 229 + br], [166, 224 + br], [208, 230], [214, 249]], '#6a6258'); A.chainOf(92, 251, 152, 253, 3); A.chainOf(168, 251, 218, 247, 3); }
        else {
          const wh = m === 4 ? 'petercloak' : 'peter', q = Math.sin(now * 2.4);
          if (m === 2) person('peter', px, 250, { sit: 1 - u, seat: lerp(12, 24, u), nod: 0.1 + 0.2 * u, h1: [22, lerp(-20, -60, u)], h2: [16, lerp(-18, -56, u)] });
          if (m === 3) { s < 3.4 ? person('peter', px, 250, { nod: 0.36, h1: [9 + q * 4, -48], h2: [6 - q * 4, -47] }) : person('peter', px, 250, { nod: 0.3, lean: 0.95, h1: [20 + q * 2, -8], h2: [14, -8] }); }
          if (m === 4) person(wh, px, 250, { step: wk(s, now), lean: 0.05, h1: [18, -62], h2: null });
          const dy = m === 2 ? cl((s - 1) * 1.6) : 1; A.chainOf(94, 234, lerp(140, 128, dy), lerp(214, 247, dy * dy), 5); A.chainOf(lerp(170, 176, dy), lerp(210, 247, dy * dy), 214, 234, 5);
        }
      });
    },
    /** 走出去的过道：两道岗、铁门、外面的城 */
    walk({ s, now, p, B }) {
      const v = cam(p, now); wash(['#0b0f2c', '#1a2350', '#3a3f70']); lens(v, 0.12, () => S.stars(1, now));
      lens(v, 0.5, () => { for (let n = -2; n < 14; n++) A.block(420 + n * 60, 216, 56, 40 + RN[n + 40] * 44, { time: 'night', lit: n % 3 ? 0 : 0.8, seed: n + 20 }); });
      const st = wk(s, now), ax = p.x + 74;
      lens(v, 1, () => {
        box(-1600, -900, 2520, 1140, '#352c46');
        for (let r = 0; r < 11; r++) for (let n = -9; n < 15; n++) box(n * 58 + (r % 2) * 29, -40 + r * 25, 54, 21, ['#453b54', '#3f364e', '#4c425c'][(n + r * 2 + 40) % 3], 2);
        for (const x of [60, 290, 480, 640, 800]) { box(x - 9, -60, 18, 296, '#2b243a'); } box(-1600, -900, 2520, 862, '#241d32'); limb([[-1600, -36], [920, -36]], '#5a5068', 7);
        // 铁门所在的墙
        box(896, -900, 50, 1140, '#584e64'); box(1024, -120, 50, 360, '#584e64'); box(896, -900, 178, 940, '#584e64'); for (let r2 = 0; r2 < 11; r2++) { limb([[898, -20 + r2 * 24], [944, -20 + r2 * 24]], '#443a50', 2); limb([[1026, -20 + r2 * 24], [1072, -20 + r2 * 24]], '#443a50', 2); } for (let n = 0; n < 4; n++) box(946 + n * 21, 10, 16, 20, '#6a5f72', 2); limb([[942, 40], [1028, 40]], '#2b243a', 9);
        box(-1600, 236, 2560, 900, '#2c2438'); box(946, 236, 1200, 900, '#4a4664'); box(-1600, 236, 2560, 3, 'rgba(0,0,0,.4)');
        const o = p.open; for (const f of [-1, 1]) { const hx = f < 0 ? 946 : 1024, W2 = 39 * (1 - 0.62 * o); for (let n = 0; n < 5; n++) { const x = hx - f * (n / 4) * W2; limb([[x, 44], [x, 238]], '#4d4a5c', 5); } for (const y of [70, 140, 210]) limb([[hx, y], [hx - f * W2, y]], '#3a3648', 7); } if (o > 0.1) { glow(985, 150, 110, 0.35 * o, '170,190,240'); }
        for (const [x, f] of [[290, 1], [640, -1]]) { A.torch(x + 30, 120, 1, now, 1); }
        angel(ax, 150, 1, now, 0.95);
        person('petercloak', p.x, 246, { step: st, lean: 0.03, nod: -0.02, h1: s > 3 ? [22, -58] : null });
        guard(262, 250, { face: 1 }); guard(330, 250, { face: -1 }); guard(612, 250, { face: 1 }); guard(684, 250, { face: -1 });
      });
    },
    /** 一条空空的夜街 */
    lane({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.skyline(v, now, 'night', 0.2, 230);
      lens(v, 1, () => { A.paving(230, '#b9a083', 'night'); for (const [x, w, h, q] of [[-640, 190, 190, 1], [-440, 170, 150, 5], [-260, 170, 196, 9], [-80, 130, 140, 14], [300, 150, 150, 18], [460, 180, 200, 22], [650, 160, 160, 26], [820, 200, 210, 30]]) A.block(x, 236, w, h, { time: 'night', lit: 0, door: 1, seed: q, c: q % 2 ? '#cfae80' : '#dcc59c' });
        poly([[50, 236], [300, 236], [420, 300], [-60, 300]], 'rgba(150,170,230,.09)'); const a = m ? 0 : 1 - ramp(s, 3.6, 5); angel(lerp(240, 318, cl(s / 3)), 150, a, now, 0.9);
        person('petercloak', p.x, 248, { step: m ? null : wk(s, now), face: m === 1 && Math.sin(now * 0.8) < 0 ? -1 : 1, nod: m === 2 ? -0.16 : m === 1 ? 0.05 : 0, h1: m === 2 ? [16, -62] : m === 1 ? [18, -50] : null, h2: m === 2 ? [13, -60] : null, breath: Math.sin(now * 2) * 0.7 }); });
    },
    morning({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 6); A.prison(v, now, { day: 1, torch: 0, open: 1 });
      lens(v, 1, () => { A.chainOf(96, 244, 146, 250, 3); A.chainOf(160, 250, 212, 244, 3); poly([[122, 250], [170, 246], [184, 254], [128, 258]], '#a08a58'); person('roman', 70, 246, { nod: 0.4, lean: 0.25, h1: [28, -40] }); person('roman', 232, 250, { face: -1, nod: 0.3, h1: [14, -92], h2: [10, -92] }); person('jailer', 286, 244, { face: -1, h1: [30, -82 + w * 3], h2: [-26, -66 - w * 3] }); guard(20, 250, { face: 1 }); person('roman', 340, 238, { face: 1, step: now * 7, k: 0.92 }); });
    },
    /** 往海边的大城去 */
    coast({ s, now, p }) {
      const v = cam(p, now), st = wk(s, now, 1, 5.4); sky('day', v, now, { sun: [80, 20, 15], hills: null }); lens(v, 0.35, () => { box(-1500, 156, 3400, 200, '#4f93b0'); for (let n = 0; n < 26; n++) limb([[-500 + n * 58, 166 + (n % 4) * 8], [-480 + n * 58, 166 + (n % 4) * 8]], 'rgba(230,244,246,.5)', 1.4); });
      lens(v, 0.6, () => { poly([[250, 216], [300, 180], [900, 170], [1900, 170], [1900, 300], [250, 300]], '#d6c39a'); for (let n = 0; n < 12; n++) { const x = 306 + n * 46, h = 26 + RN[n + 9] * 40; A.block(x, 200, 42, h, { c: '#f0e6d2', seed: n }); poly([[x - 4, 198 - h], [x + 21, 184 - h], [x + 46, 198 - h]], '#c06a48'); } A.shrine(430, 176, 0.7); });
      lens(v, 1, () => { poly([[-1600, 226], [400, 220], [1900, 226], [1900, 1100], [-1600, 1100]], '#cdb283'); poly([[-900, 256], [260, 232], [320, 232], [1500, 262], [1500, 280], [-900, 290]], '#e2cda0'); const x = lerp(40, 250, p.x); guard(x + 96, 250, { step: st }); S.donkey(x, 256, 1.35, now, { go: s < 2.95, c: '#8a6a54' }); person('herodking', x - 4, 226, { sit: 1, seat: 12, k: 0.9, h1: [26, -30] }); guard(x - 74, 252, { step: st }); guard(x - 112, 256, { step: st }); palm(-60, 236, 1.2, now); palm(560, 240, 1.4, now); });
    },
    /** 海边：等粮食的人；说通内侍 */
    harbor({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5); sky('day', v, now, { sun: [330, 14, 14], hills: null }); lens(v, 0.45, () => { box(-1500, 160, 3400, 300, '#4f93b0'); S.sea(0, now, { base: 168, c: '#4f93b0' }); }); lens(v, 0.7, () => { A.bigship(60, 196, 0.62, { sail: 0.05, now }); S.sea(1, now, { base: 190, c: '#3f86a8' }); });
      const sk = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-19, -20, -7, -30); g.lineTo(7, -30); g.quadraticCurveTo(19, -20, 13, 0); g.closePath(); g.fillStyle = '#d2b27a'; g.fill(); limb([[-7, -29], [7, -29]], '#8a6238', 3); poly([[-8, -31], [8, -31], [5, -38], [-6, -37]], '#e0c690'); });
      lens(v, 1, () => { A.paving(228, '#d9cbb0', 'day', 84); A.pillar(440, 238, 230, 34); A.pillar(560, 238, 230, 34); box(400, -20, 1500, 20, '#e6dac0');
        for (const [x, y] of [[330, 246], [356, 250], [382, 246], [344, 220], [370, 222]]) sk(x, y, 1);
        if (!m) { guard(300, 246, { face: -1 }); cast([['cretan', 96, 246, { h1: [28, -56 + w], h2: [24, -60] }], ['tyrian', 142, 250, { lean: 0.12, h1: [34, -62 + w * 2] }], ['seaman', 50, 244, { nod: 0.2 }], ['tyrian2', 6, 248, {}]]); for (const x of [92, 118]) poly([[x - 12, 254], [x + 12, 254], [x + 15, 242], [x - 15, 242]], '#9a7048'); }
        else { person('blastus', 290, 248, { face: -1, nod: 0.12, h1: [28, -54], h2: [16, -48] }); person('tyrian', 232, 248, { lean: 0.1, h1: [32, -56 + w], h2: [26, -70] }); person('tyrian2', 190, 252, { h1: [18, -56] }); oval(262, 190, 8, 5, '#f0c46a'); limb([[256, 188], [268, 188]], '#a8722c', 2); }
      });
    },
    /** 高台。m 0 坐着 1 群众喊 2 他听着 3 天暗了 4 空座位 */
    stage({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.sun, d = p.dark, dk = (c) => mix(c, '#3a3450', 0.5 * d), w = Math.sin(now * 1.2); sky('day', v, now, { hills: null, sun: [120, 6, 17] });
      lens(v, 0.4, () => { box(-1500, 164, 3400, 200, '#4f93b0'); for (let n = 0; n < 26; n++) limb([[-500 + n * 58, 172 + (n % 4) * 7], [-480 + n * 58, 172 + (n % 4) * 7]], 'rgba(230,244,246,.5)', 1.4); }); lens(v, 0.66, () => { box(-1500, 196, 3400, 300, '#d3c19c'); for (let n = -8; n < 14; n++) A.pillar(n * 110 + 20, 214, 120, 13); box(-1500, 84, 3400, 12, '#e6dac0'); });
      if (d > 0.02) { g.fillStyle = `rgba(30,26,58,${0.5 * d})`; g.fillRect(-1600, -900, 3800, 2400); }
      lens(v, 1, () => {
        box(-1600, 236, 3600, 900, dk('#c9b48e')); for (let n = 0; n < 4; n++) { box(212 - n * 12, 178 + n * 15, 400, 80, dk(['#f3e8d4', '#e4d6bc', '#d3c3a5', '#c0ae8e'][n])); limb([[212 - n * 12, 179 + n * 15], [612, 179 + n * 15]], dk('#fffaf0'), 1.6); } box(330, 60, 6, 120, dk('#a5702c')); box(420, 60, 6, 120, dk('#a5702c')); poly([[312, 60], [444, 60], [430, 34], [326, 34]], dk('#8c2f3a')); for (let n = 0; n < 6; n++) poly([[312 + n * 22, 60], [334 + n * 22, 60], [323 + n * 22, 70]], dk(n % 2 ? '#e0b060' : '#8c2f3a'));
        A.E.chair(348, 178, 27, 0);
        if (m < 3) { const x = 348, bright = L * (0.8 + 0.2 * Math.sin(now * 2.2)); glow(x - 8, 128, 120, 0.55 * bright, '240,246,255'); person('herodsilver', x, 178, { face: -1, sit: 1, seat: 27, nod: m === 2 ? -0.1 : 0, h1: m === 0 ? [34, -66 + w * 3] : m === 1 ? [36, -72 + w * 4] : [18, -38], breath: w * 0.6 }); for (let n = 0; n < 7; n++) { const a = cl(Math.sin(now * 2.6 + n * 1.7)) * L, X = x - 26 + RN[n + 5] * 34, Y = 178 - 12 - RN[n + 15] * 60, q = 5 * a; if (a > 0.05) { limb([[X - q, Y], [X + q, Y]], `rgba(255,255,255,${cl(a)})`, 1.3); limb([[X, Y - q], [X, Y + q]], `rgba(255,255,255,${cl(a)})`, 1.3); } } }
        if (m === 3) { person('herodsilver', 348, 178, { face: -1, sit: 1, seat: 27, lean: 0.75, nod: 0.5, h1: [12, -28], h2: [8, -26] }); person('servant', 292, 178, { h1: [32, -52], lean: 0.2, step: now * 5 }); person('blastus', 396, 178, { face: -1, h1: [30, -56], lean: 0.2 }); }
        if (m === 4) { poly([[330, 152], [352, 150], [350, 178], [300, 184], [290, 180], [318, 172]], dk('#d9dde6')); limb([[296, 181], [326, 174], [340, 154]], dk('#aab2c2'), 2); }
        if (m < 3) guard(236, 180, { face: -1, k: 0.96 }); guard(470, 180, { face: -1, k: 0.96 });
        if (m === 4) A.crowd(-420, 60, 246, 8, now, { k: 1.3, face: -1, seed: 9 }); else { A.crowd(-520, 190, 240, 26, now, { k: 1.7, face: 1, arms: m === 3 ? 0 : m === 0 ? 0.2 : 0.9, seed: 20, spread: 40 }); }
        if (m === 1) cast([['tyrian', 60, 290, { h1: [18, -116 + w * 3], h2: [-8, -112] }], ['citizen2', 120, 296, { h1: [16, -114 - w * 3] }], ['cretan', 170, 292, { h1: [24, -110], h2: [6, -116 + w * 3] }]]);
      });
    },
    /** 夜里的城，窗一扇一扇亮起来 */
    spread({ now, p }) {
      const v = cam(p, now); A.skyline(v, now, 'dusk', 0.2, 200);
      lens(v, 1, () => { box(-1600, 200, 3600, 900, '#6e5060'); for (let r = 0; r < 3; r++) for (let n = -9; n < 14; n++) { const i = (n + 9) * 3 + r, on = ramp(p.t * 1.25, RN[i] * 0.9, RN[i] * 0.9 + 0.2), x = n * 86 + r * 30 - 20, y = 206 + r * 34, h = 46 + RN[i + 50] * 26; A.block(x, y, 74, h, { time: 'dusk', lit: on, door: r > 0, seed: i, c: n % 2 ? '#d6bf97' : '#c9ad82', dome: i % 5 === 0 }); if (on > 0.1 && i % 2) glow(x + 24, y - h * 0.4, 40, 0.4 * on, '255,196,110'); } box(-1600, 274, 3600, 800, '#8a6060'); cast([['man', 150, 290, { k: 0.72, h1: [28, -60] }], ['woman2', 186, 290, { k: 0.72, face: -1 }], ['rhoda', 290, 288, { k: 0.72, h1: [26, -64] }], ['man2', 324, 290, { k: 0.72, face: -1, h1: [16, -56] }]]); });
    },
    /** 清早，马利亚家门口。m 0 巴拿巴和扫罗 1 马可出来 2 走了，回头 */
    home({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = wk(s, now, m === 2, 5.6), x = p.x * -170; A.street(v, now, { time: 'dawn', open: m ? 0.9 : 0 });
      const bag = (X, Y) => { oval(X, Y, 11, 9, '#8a6440'); limb([[X, Y - 8], [X + 9, Y - 22]], '#5a3d2c', 2.4); };
      lens(v, 1, () => { if (m) person('markmother', 366, 214, { k: 0.96, face: -1, h1: m === 2 ? [22, -84 + Math.sin(now * 3) * 4] : [24, -58] });
        bag(212 + x, 196); person('paul', 224 + x, 248, { face: m === 2 ? -1 : 1, step: st, nod: 0.03, h1: m ? null : [22, -56] }); person('barnabas', 278 + x, 250, { face: m === 2 ? -1 : m ? 1 : -1, step: st, h1: m === 1 ? [30, -66] : null }); if (m === 1) { bag(322, 174); person('mark', 330, 216, { face: -1, h1: [24, -56] }); } if (m === 2) { const X = 330 + x * 0.82; bag(X - 12, 196); person('mark', X, 248, { face: s > 3.2 ? 1 : -1, step: st }); } });
    },
    road({ s, now, p }) {
      const v = cam(p, now), x = lerp(60, 210, p.x), st = wk(s, now, 1, 5.4); sky('dawn', v, now, { sun: [330, 120, 16], hills: ['#a08aa0', '#8a7a86'], y: 190 }); lens(v, 0.6, () => { ridge(210, 22, '#a88f70', 0.012, 2); for (const n of [-60, 90, 380, 520]) tree(n, 214, 0.5, '#7a8a5a', '#647548'); });
      lens(v, 1, () => { flat(226, '#c4a272'); poly([[-900, 262], [180, 236], [420, 226], [470, 226], [300, 250], [-900, 296]], '#e0c493'); cast([['mark', x - 62, 252, { step: st }], ['barnabas', x, 250, { step: st }], ['paul', x + 58, 248, { step: st }]]); S.staff(x + 18, 206, 34); limb([[x + 18, 206], [x + 18, 250]], '#8a5a34', 3); bush(-20, 262, 1.1, '#8a9058'); rock(380, 268, 0.9); palm(-130, 236, 1.2, now); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
