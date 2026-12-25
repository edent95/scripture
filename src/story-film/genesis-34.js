// 《创世记》第 34 章，「讲成故事」的写法：底拿出去了，父亲没有作声，哥哥们拿起了刀。底拿受辱只画倒在地上的篮子和关着的门；屠城只画夜里的城门和灭掉的灯。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const HOMES = [[-108, -72, 34], [-74, -88, 30], [-52, -70, 24], [56, -82, 30], [86, -96, 32], [112, -70, 28], [0, -102, 38], [-24, -84, 22], [28, -78, 24]];
/** 示剑城：土墙、城门、墙后露出来的房子。(x, y) 是城门脚下；lit 亮着几成的灯（一盏一盏来）；open 门开多大 */
const town = (S, x, y, k, { lit = 0, open = 1, night = 0 } = {}) => S.put(x, y, k, () => {
  const { box, poly, limb, glow } = S, c = night ? ['#4a4766', '#3b3857', '#5a5674', '#2c2a47'] : ['#d3b78c', '#b7986d', '#e0c79e', '#9c7f58'];
  HOMES.forEach(([u, t, w], i) => { box(u - w / 2, t, w, -t, i % 2 ? c[0] : c[2]); box(u + w / 2 - w * 0.3, t, w * 0.3, -t, c[1]); box(u - w / 2 - 2, t - 4, w + 4, 5, c[3], 1); });
  HOMES.forEach(([u, t], i) => { const a = cl(lit * HOMES.length - ((i * 4) % 9)); box(u - 6, t + 7, 6, 8, `rgb(${Math.round(lerp(night ? 30 : 84, 255, a))},${Math.round(lerp(night ? 28 : 62, 212, a))},${Math.round(lerp(night ? 50 : 46, 132, a))})`, 1); if (a > 0.02) glow(u - 3, t + 11, 21, 0.6 * a); });
  box(-134, -54, 268, 54, c[0]); box(-134, -12, 268, 12, c[1]); for (let n = 0; n < 19; n++) box(-134 + n * 14.4, -60, 8, 7, c[0]);
  for (let n = 0; n < 16; n++) box(-126 + RN[n] * 240, -48 + RN[n + 40] * 32, 9, 2.4, 'rgba(70,48,40,.22)', 1);
  for (const u of [-39, 21]) { box(u, -72, 18, 72, c[2]); box(u + 12, -72, 6, 72, c[1]); for (let n = 0; n < 2; n++) box(u + 1 + n * 10, -78, 6, 7, c[2]); }
  box(-21, -62, 42, 18, c[2]); box(-21, -48, 42, 4, '#6a4a34'); box(-21, -44, 42, 44, night ? '#171632' : '#3a2a28');
  if (open > 0.4 && !night) poly([[-15, 0], [-10, -34], [10, -34], [15, 0]], '#e9d3a6');
  for (const d of [-1, 1]) { const w = lerp(20.5, 4, open); box(d < 0 ? -21 : 21 - w, -44, w, 44, night ? '#3d2f3c' : '#8a5f3f'); limb([[d * 20 - (d > 0 ? w - 2 : 0), -14], [d * 20 + (d < 0 ? w - 2 : 0), -14]], night ? '#29202f' : '#5f3f2c', 2); limb([[d * 20 - (d > 0 ? w - 2 : 0), -31], [d * 20 + (d < 0 ? w - 2 : 0), -31]], night ? '#29202f' : '#5f3f2c', 2); }
});
/** 天色往下压：画完一层再盖一层夜 */
const night = (S, a, c = '16,18,52') => { if (a > 0.01) S.box(-1700, -1000, 3800, 2600, `rgba(${c},${a})`); };
/** 短刀，握在 (x, y)，朝 t 的方向 */
const blade = (S, x, y, t, k = 1) => S.put(x, y, k, () => { S.poly([[4, -3], [26, -2.4], [34, 0], [26, 2.4], [4, 3]], '#dfe4ea'); S.limb([[4, 0], [29, 0]], '#a9b2c0', 1); S.limb([[-5, 0], [3, 0]], '#6b4530', 4); S.limb([[3.5, -5], [3.5, 5]], '#c9a26a', 2.6); }, t);
/** 柳条篮子，底在 (x, y) */
const basket = (S, x, y, k = 1, rot = 0) => S.put(x, y, k, () => { const { g } = S; g.beginPath(); g.arc(0, -12, 11, Math.PI, TAU); g.strokeStyle = '#8a5f34'; g.lineWidth = 2.2; g.stroke(); S.poly([[-14, -13], [14, -13], [10, 0], [-10, 0]], '#c9954f'); S.limb([[-14, -13], [14, -13]], '#e8c07a', 3); S.limb([[-12, -7], [12, -7]], '#9c6f38', 1.4); }, rot);
/** 帐篷里面：布墙、木杆、毯子；dim 里面多暗 */
const inside = (S, v, now, lampX = null) => {
  const { box, poly, limb, lens, wash } = S; wash(['#3a2630', '#6b4438', '#96634a']);
  lens(v, 0.7, () => { for (let n = -9; n < 14; n++) poly([[n * 74, -400], [n * 74 + 37, -400], [n * 74 + 40, 232], [n * 74 - 3, 232]], n % 2 ? 'rgba(48,28,36,.28)' : 'rgba(240,190,130,.08)'); for (let n = -7; n < 10; n++) { S.g.beginPath(); S.g.moveTo(n * 120, 8); S.g.quadraticCurveTo(n * 120 + 60, 30, n * 120 + 120, 8); S.g.strokeStyle = 'rgba(38,22,30,.4)'; S.g.lineWidth = 3; S.g.stroke(); } });
  lens(v, 1, () => { for (const x of [-190, 26, 384, 600]) limb([[x, -300], [x, 226]], '#5a3a2c', 7); box(-1600, 218, 3600, 900, '#5b3a34'); poly([[-240, 226], [640, 226], [760, 330], [-360, 330]], '#a8483f'); for (let n = 0; n < 15; n++) limb([[-226 + n * 61, 227], [-330 + n * 76, 330]], '#c9745a', 2); limb([[-244, 230], [644, 230]], '#e8b56e', 2.6); limb([[-262, 246], [664, 246]], '#7a3034', 3); });
  if (lampX !== null) lens(v, 1, () => S.glow(lampX, 190, 230, 0.42, '255,190,110'));
};
const LOOKS = {
  dinah: { skin: '#b57c55', hair: '#2a1a18', top: '#efe3c8', edge: '#e8cf9a', cloth: '#efe3c8', shade: '#cdbd9a', sash: '#7a8f5a', gown: 1, wrap: '#fbf3df', band: '#7a8f5a' },
  hamor: { skin: '#96603c', hair: '#8f8578', top: '#6a3f7a', edge: '#f4cf7d', cloth: '#6a3f7a', shade: '#50305e', sash: '#e0a040', gown: 1, beard: '#8f8578', wrap: '#e0c48a', band: '#6a3f7a' },
  shechem: { skin: '#a26a44', hair: '#17131a', top: '#b5483f', edge: '#f4cf7d', cloth: '#b5483f', shade: '#8d342f', sash: '#f0b451', gown: 1, crown: 1 },
  levi: { skin: '#9a623f', hair: '#1d1518', top: '#6b6470', edge: '#e8cf9a', cloth: '#6b6470', shade: '#524c57', sash: '#b89a68', gown: 1, beard: '#1d1518' },
  jacobesau: { skin: '#b07850', hair: '#2a1c1a', top: '#a8542f', edge: '#e8cf9a', cloth: '#a8542f', shade: '#823e22', sash: '#4a2a1c', gown: 1 },
  esauold: { skin: '#9a5a36', hair: '#d9cbbd', top: '#a8542f', edge: '#e8cf9a', cloth: '#a8542f', shade: '#823e22', sash: '#4a2a1c', gown: 1, beard: '#e2d6c8' },
};

const CAMP = { cx: 215, cy: 150, z: 1, ham: 0, sons: 0, lit: 0, msg: 0, nod: 0, gone: 0 };
const START = {
  camp: CAMP, campNews: { ...CAMP, cx: 190 }, campDusk: { ...CAMP, cx: 200, nod: 0.3 }, campMeet: { ...CAMP, cx: 240 }, campLate: { ...CAMP, ham: 1, sons: 1, cx: 260, z: 1.1 },
  road: { cx: 20, cy: 160, z: 1.5, u: 0 }, street: { cx: 200, cy: 150, z: 1.1 }, dropped: { cx: 200, cy: 165, z: 1.25 },
  miss: { cx: 150, cy: 155, z: 1.3 }, house: { cx: 200, cy: 155, z: 1.15, two: 1 }, houseFar: { cx: 200, cy: 150, z: 1, two: 0 },
  meet: { cx: 200, cy: 160, z: 1.05, hTalk: 0, sTalk: 0, mTalk: 0, nod: 0, yes: 0, guests: 1 }, meetAfter: { cx: 120, cy: 165, z: 1.3, hTalk: 0, sTalk: 0, mTalk: 0, nod: 0, yes: 0, guests: 0 },
  land: { cx: 200, cy: 140, z: 1.1 }, flocks: { cx: 200, cy: 150, z: 1.1 },
  gate: { cx: 200, cy: 150, z: 1.05, go: 0, talk: 0 },
  third: { cx: 200, cy: 130, z: 1.15, lit: 1 }, knives: { cx: 200, cy: 160, z: 1.4, up: 0 }, slip: { cx: 200, cy: 150, z: 1.1, u: 0 }, dark: { cx: 200, cy: 130, z: 1.05, lit: 1 }, seat: { cx: 200, cy: 160, z: 1.2 },
  out: { cx: 200, cy: 155, z: 1.25, u: 0 }, back: { cx: 60, cy: 155, z: 1.4, u: 0 },
  loot: { cx: 220, cy: 150, z: 1.1 }, captives: { cx: 200, cy: 155, z: 1.25 }, wellDry: { cx: 200, cy: 165, z: 1.2 },
  morn: { cx: 200, cy: 155, z: 1.1, talk: 0, ask: 0, turn: 0 }, few: { cx: 200, cy: 150, z: 1.3 },
};
export const BEATS = chain(START, [
  ['雅各在示剑城对面住下来了', 'camp', 7, { z: 0.84, cy: 148 }],
  ['他走了大半辈子的路', 'camp', 6, { cx: 152, cy: 182, z: 1.9 }],
  ['女儿里面，留下名字的', 'road', 6, { cx: 26, cy: 168, z: 1.85 }],
  ['那天，底拿出去了', 'road', 7, { u: 0.5, cx: 262, cy: 160, z: 1.35 }],
  ['她提着一只篮子', 'road', 8, { u: 1, cx: 520, cy: 146, z: 1.02 }],
  ['当地的首领叫哈抹', 'street', 7, { cx: 216, cy: 158, z: 1.22 }],
  ['他把她抓去', 'dropped', 7, { cx: 156, cy: 196, z: 2.1 }],
  ['天黑了，底拿没有回来', 'miss', 7, { cx: 170, cy: 150, z: 1.05 }],
  ['哈抹的儿子恋着她', 'house', 7, { cx: 262, cy: 172, z: 1.7 }],
  ['消息传到了雅各那里', 'campNews', 6, { msg: 1, cx: 186, cy: 168, z: 1.45 }],
  ['没有作声，等他们回来', 'campNews', 6, { msg: 1, nod: 0.4, cx: 154, cy: 180, z: 2.4 }],
  ['灯一盏一盏亮起来', 'campDusk', 8, { lit: 1, cx: 262, cy: 156, z: 1.12 }],
  ['他这一家人', 'campDusk', 7, { lit: 1, cx: 70, cy: 152, z: 0.95 }],
  ['先到的是哈抹', 'campMeet', 7, { ham: 1, cx: 250, cy: 164, z: 1.35 }],
  ['儿子们也赶回来了', 'campMeet', 7, { ham: 1, sons: 1, cx: 90, cy: 160, z: 1.15 }],
  ['这样的事是不该做的', 'campMeet', 6, { ham: 1, sons: 1, cx: 74, cy: 162, z: 2 }],
  ['帐篷里坐满了人', 'meet', 6, { z: 0.92, cy: 152 }],
  ['哈抹先开口', 'meet', 7, { cx: 290, cy: 172, z: 1.75, hTalk: 1 }],
  ['两家的儿女可以互相嫁娶', 'land', 7, { z: 0.86, cx: 215 }],
  ['雅各走了那么多年', 'meet', 7, { hTalk: 0, cx: 140, cy: 176, z: 2.1, nod: 0.2 }],
  ['聘金和礼物', 'meet', 7, { sTalk: 1, cx: 282, cy: 182, z: 1.8, nod: 0 }],
  ['他做过的事，他不提', 'meet', 6, { sTalk: 0.3, cx: 226, cy: 206, z: 2.7 }],
  ['哥哥们互相看了一眼', 'meet', 6, { sTalk: 0, cx: 74, cy: 172, z: 1.7, nod: 0.3 }],
  ['底拿还在这个人的家里', 'houseFar', 6, { cx: 185, cy: 146, z: 1.4 }],
  ['回答的是儿子们', 'meet', 6, { mTalk: 1, cx: 104, cy: 172, z: 1.55 }],
  ['把我们的妹妹嫁给没有受割礼', 'meet', 7, { mTalk: 1, cx: 60, cy: 170, z: 2.2 }],
  ['只有一个条件', 'meet', 6, { mTalk: 1, cx: 200, cy: 156, z: 1.02 }],
  ['哈抹父子听了', 'meet', 6, { mTalk: 0, yes: 1, cx: 316, cy: 172, z: 1.8 }],
  ['客人走了', 'meetAfter', 7, { cx: 50, cy: 176, z: 2 }],
  ['儿子们心里打的是什么主意', 'meetAfter', 6, { cx: 146, cy: 174, z: 1.6, nod: 0.3 }],
  ['哈抹的儿子没有耽搁', 'campLate', 6, { gone: 1, cx: 330, cy: 158, z: 1.2 }],
  ['父子俩来到城门口', 'gate', 6, { z: 0.88, cy: 146 }],
  ['这些人同我们和睦', 'gate', 7, { talk: 1, cx: 212, cy: 142, z: 1.75 }],
  ['人群里静了一下', 'gate', 6, { talk: 0, cx: 78, cy: 176, z: 1.7 }],
  ['他们的牲畜、财产', 'flocks', 7, { cx: 150, cy: 156, z: 0.95 }],
  ['这句话，他们在雅各的帐篷里', 'flocks', 6, { cx: 322, cy: 152, z: 1.9 }],
  ['大家都听了他们的话', 'gate', 7, { go: 1, cx: 200, cy: 150, z: 1.1 }],
  ['第三天，城里很静', 'third', 7, { cy: 146, z: 0.9 }],
  ['西缅和利未各拿起', 'knives', 6, { up: 1, cx: 202, cy: 182, z: 1.85 }],
  ['趁城里没有防备', 'slip', 7, { u: 1, z: 1.25, cx: 205, cy: 160 }],
  ['灯一盏一盏灭了', 'dark', 8, { lit: 0, z: 1.3, cy: 118 }],
  ['把城里的男人全杀了', 'seat', 7, { cx: 206, cy: 186, z: 1.9 }],
  ['把底拿从那个人家里带出来', 'out', 7, { u: 1, cx: 224, cy: 162, z: 1.4 }],
  ['她走在两个哥哥中间', 'back', 8, { u: 1, cx: -40, cy: 160, z: 1.6 }],
  ['雅各的儿子们又来到城里', 'loot', 7, { cx: 180, z: 0.92 }],
  ['城里的女人和孩子', 'captives', 7, { cx: 180, cy: 160, z: 1.1 }],
  ['底拿那天出去，想看的', 'wellDry', 7, { cx: 196, cy: 188, z: 1.75 }],
  ['天亮了。西缅和利未', 'morn', 6, { z: 0.95, cy: 150 }],
  ['从消息传来的那一天起', 'morn', 6, { cx: 172, cy: 160, z: 1.9 }],
  ['你们给我惹了大祸', 'morn', 7, { talk: 1, cx: 214, cy: 162, z: 1.45 }],
  ['我人数很少', 'few', 7, { z: 0.8, cy: 146 }],
  ['他说到了名声', 'morn', 6, { talk: 0, cx: 82, cy: 172, z: 1.8 }],
  ['两个儿子只回了一句', 'morn', 7, { ask: 1, cx: 266, cy: 158, z: 1.9 }],
  ['没有人再说话', 'morn', 6, { ask: 0, cx: 206, cy: 146, z: 0.88 }],
  ['底拿的帐篷放下了帘子', 'morn', 7, { cx: 84, cy: 196, z: 2.4 }],
  ['雅各望着外面的路', 'morn', 7, { turn: 1, cx: 60, cy: 152, z: 0.92 }],
]);

const sets = (K) => {
  const { g } = K, S = { g, ...bibleStage(K, LOOKS) }, { person, poly, limb, box, oval, glow, fade, put, lens, wash, cam, sky, tent, bush, rock, sheep, donkey, well, jar, staff, flat, ridge, tree, oil, blaze } = S;
  const nod = (t, i, a = 0.05) => Math.sin(t * 1.3 + i * 2) * a;
  /** 示剑对面的营地：帐篷在左，雅各坐在门口，城在右边远处 */
  const camp = (kind) => ({ s, now, p, B }) => {
    const v = cam(p, now), dusk = kind === 'dusk'; sky(dusk ? 'dusk' : kind === 'late' ? 'noon' : 'day', v, now, { sun: dusk ? null : [90, 40, 13], hills: dusk ? ['#5a4470', '#4a3862'] : ['#8fa694', '#7c9479'] });
    lens(v, 0.62, () => { poly([[-1500, 1100], [-1500, 214], [40, 212], [190, 196], [330, 186], [520, 192], [800, 210], [1900, 214], [1900, 1100]], dusk ? '#4d4568' : '#a9a870'); town(S, 330, 196, 0.62, { lit: p.lit, night: dusk ? 1 : 0 }); poly([[322, 196], [338, 196], [300, 300], [236, 300]], dusk ? '#6a5f7c' : '#d9c493'); });
    lens(v, 1, () => {
      flat(220, dusk ? '#4b3d56' : '#c2a86c'); poly([[-1600, 236], [600, 236], [1900, 250], [1900, 1100], [-1600, 1100]], dusk ? '#40334b' : '#b3965c');
      const wall = dusk ? ['#4a3a4e', '#33283c'] : ['#6a5048', '#503a38'];
      tent(-150, 226, 1.1, dusk ? 0.6 : 0, ...wall); tent(-30, 229, 1.2, dusk ? 0.5 : 0, ...wall); tent(86, 232, 1.45, dusk ? 0.8 : 0, ...wall);
      if (!dusk) { for (const [x, y, f] of [[-60, 252, 1], [-104, 258, -1], [20, 262, 1]]) if (p.sons < 0.5 || x < -80) sheep(x, y, 0.8, now, '#f2ead9', f, 0.8); bush(268, 236, 0.9); rock(330, 246, 0.7); }
      const run = p.sons > 0.02 && p.sons < 0.97 ? now * 9 : null;
      [['brother2', 6], ['judah', 34], ['reuben', 58], ['levi', 84], ['simeon', 112]].forEach(([w, x], i) => { if (p.sons < 0.02) return; const X = lerp(-330 - i * 12, x, p.sons); person(w, X, 240 + (i % 2) * 6, { k: 0.96, step: run && run + i, lean: run ? 0.16 : 0.05, nod: run ? 0 : 0.08, h1: i > 2 ? [17, -56] : undefined, h2: i > 2 ? [20, -54] : undefined }); if (i === 1) staff(X + 21, 240, 88, 1); if (i === 1) oval(X + 21, 194, 4, 4, '#a26a44'); });
      if (p.ham <= 0.6) rock(150, 236, 0.75, '#a08c78', '#86735f');
      person('jacobold', 156, 234, { k: 1, sit: p.ham > 0.6 ? 0 : 1, seat: 13, nod: p.nod + nod(now, 0, 0.02), h1: p.ham > 0.6 ? undefined : [22, -24], breath: Math.sin(now * 1.4) * 0.5 });
      if (p.msg > 0.02) person('servant', lerp(300, 212, p.msg), 236, { k: 0.95, face: -1, lean: 0.24, h1: [22, -50], step: p.msg < 0.96 ? now * 8 : null });
      if (p.ham > 0.02) { const w = p.gone > 0.02 && p.gone < 0.98, X = lerp(470, 236, p.ham) + p.gone * 170, st = (p.ham < 0.97 || w) ? now * 7 : null; person('hamor', X, 238, { face: p.gone > 0.02 ? 1 : -1, step: st, h1: [20, -46] }); staff(X + (p.gone > 0.02 ? 20 : -20), 238, 84); if (kind === 'late') person('shechem', X + 52, 240, { face: 1, step: st && st + 1, lean: 0.12 }); }
    });
  };
  /** 示剑的家：夜里，一扇亮着的窗 */
  const house = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [330, 26, 10], hills: null }); lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const h = 60 + RN[n + 12] * 50; box(n * 66, 226 - h, 60, h + 90, n % 2 ? '#262a50' : '#2d315a'); box(n * 66 - 3, 222 - h, 66, 6, '#20244a'); } });
    lens(v, 1, () => {
      flat(224, '#3a3654'); poly([[-1600, 240], [1900, 240], [1900, 1100], [-1600, 1100]], '#322e4b');
      box(70, 66, 176, 160, '#5d5878'); box(200, 66, 46, 160, '#4d4868'); box(62, 58, 192, 11, '#444060', 2); for (let n = 0; n < 14; n++) box(78 + RN[n + 5] * 150, 80 + RN[n + 25] * 130, 13, 2.6, 'rgba(24,22,48,.35)', 1);
      glow(172, 142, 96, 0.55, '255,196,110'); box(150, 116, 44, 50, '#3a2c3c', 2); box(154, 120, 36, 42, '#ffce82', 1); poly([[154, 120], [168, 120], [160, 162], [154, 162]], '#e09a5a'); poly([[190, 120], [177, 120], [184, 162], [190, 162]], '#e09a5a'); limb([[172, 120], [172, 162]], '#7a4f3c', 2);
      box(92, 150, 36, 76, '#3b2c3c', 2); box(96, 154, 28, 72, '#6a4a40'); limb([[110, 154], [110, 226]], '#4a3230', 2); oval(119, 192, 2, 2, '#e0b060'); poly([[150, 226], [198, 226], [236, 262], [142, 262]], 'rgba(255,200,120,.12)');
      jar(224, 232, 0.9, '#7a4c4a');
      if (p.two > 0.02) fade(p.two, () => { person('hamor', 330, 236, { face: -1, h1: [18, -44], nod: 0.08 }); person('shechem', 278, 236, { face: 1, lean: 0.12, h1: [30, -56 + Math.sin(now * 2) * 2], h2: [24, -48] }); });
    });
  };
  /** 帐篷里谈亲事。左边是雅各一家，右边是客人 */
  const meet = ({ now, p }) => {
    const v = cam(p, now); inside(S, v, now, 210);
    lens(v, 1, () => {
      const sit = (w, x, y, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', k: 1.02, breath: Math.sin(now * 1.3 + x) * 0.5, ...o }), m = p.mTalk, q = Math.sin(now * 2.2) * 3;
      sit('brother2', -34, 226); sit('reuben', 6, 230); sit('judah', 114, 224, { nod: p.nod * 0.6 });
      sit('levi', 44, 240, { face: p.nod > 0.15 && p.nod < 0.4 && p.guests ? 1 : 1, nod: p.guests ? 0.06 : 0.3 }); sit('simeon', 84, 242, { face: p.nod > 0.25 && p.guests > 0.5 ? -1 : 1, nod: p.guests ? 0.06 : 0.32, lean: 0.1 * m, h1: m > 0.05 ? [lerp(17, 34, m), lerp(-22, -46, m) + q * m] : undefined });
      sit('jacobold', 152, 236, { nod: p.nod + 0.05 });
      oil(212, 238, 1.2, now); 
      if (p.guests > 0.5) {
        // 摆出来的礼物
        poly([[218, 240], [262, 240], [268, 252], [212, 252]], '#3f6f8f'); limb([[212, 252], [268, 252]], '#e8cf9a', 2); for (const [x, y, r] of [[226, 243, 5], [236, 246, 6], [231, 238, 5]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0, 0, TAU); g.strokeStyle = '#ffd06a'; g.lineWidth = 2.2; g.stroke(); } jar(253, 249, 0.62, '#d9a24a');
        sit('shechem', 296, 240, { face: -1, nod: p.yes * 0.16, lean: 0.14 * p.sTalk, h1: p.sTalk > 0.02 ? [lerp(17, 33, p.sTalk), lerp(-22, -38, p.sTalk) + q * p.sTalk] : undefined, h2: p.sTalk > 0.02 ? [lerp(12, 28, p.sTalk), lerp(-19, -32, p.sTalk) + q * p.sTalk] : undefined });
        sit('hamor', 344, 234, { face: -1, nod: p.yes * 0.2, h1: p.hTalk > 0.02 ? [lerp(17, 32, p.hTalk), lerp(-22, -48, p.hTalk) + q * p.hTalk] : undefined });
      } else for (const x of [296, 344]) { oval(x, 236, 28, 6, '#7a3034'); oval(x, 233, 26, 5.4, '#d98a5a'); }
    });
    if (p.guests < 0.5) night(S, 0.22, '20,12,30');
  };
  /** 夜里或灰亮的时候看城：正面 */
  const wall = (kind) => ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [320, 18, 11], hills: ['#262b58', '#20244c'] });
    lens(v, 1, () => { flat(226, '#2f2c4c'); town(S, 200, 228, 1.25, { lit: p.lit, night: 1, open: kind === 'dark' ? 0.75 : 0.35 }); poly([[186, 228], [214, 228], [300, 420], [90, 420]], '#3d3a5e'); for (const [x, k] of [[-20, 1], [420, 1.1]]) bush(x, 236, k, '#28294a'); tree(-120, 240, 1.2, '#24304a', '#1d273f'); tree(540, 240, 1.3, '#24304a', '#1d273f'); });
  };
  return {
    camp: camp('day'), campNews: camp('day'), campDusk: camp('dusk'), campMeet: camp('day'), campLate: camp('late'),
    /** 底拿从帐篷走到城边的井 */
    road({ now, p }) {
      const v = cam(p, now), x = lerp(44, 436, p.u), go = p.u > 0.01 && p.u < 0.985 && Math.abs(p.u - 0.5) > 0.008; sky('day', v, now, { sun: [120, 34, 13], hills: ['#8fa694', '#7c9479'] });
      lens(v, 0.8, () => { poly([[-1500, 1100], [-1500, 212], [0, 210], [400, 204], [900, 212], [1900, 212], [1900, 1100]], '#a9b06e'); });
      lens(v, 1, () => {
        flat(222, '#c2a86c'); S.wheat(110, 400, 226, 40, now); poly([[-400, 240], [1000, 234], [1000, 252], [-400, 262]], '#dcc48e');
        town(S, 610, 236, 1.2, { open: 1 }); tent(-60, 234, 1.5, 0, '#6a5048', '#503a38');
        person('leah', 2, 240, { h1: [22, -44], face: 1 });
        well(512, 246, 1); person('woman', 556, 244, { face: -1, k: 0.95, lean: 0.2, h1: [28, -42], h2: [22, -40] }); person('woman2', 478, 238, { face: 1, k: 0.95, h1: [22, -56] }); jar(586, 250, 0.9);
        person('dinah', x, 246, { step: go ? now * 6 : null, h1: [15, -44] }); basket(S, x + 15, 218, 0.8);
        bush(330, 262, 0.9); rock(200, 268, 0.6);
      });
    },
    /** 他看见了她 */
    street({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: null }); lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const h = 70 + RN[n + 12] * 60; box(n * 70, 226 - h, 64, h + 90, n % 2 ? '#dcc297' : '#cfb288'); box(n * 70 - 3, 222 - h, 70, 6, '#b0925f'); } });
      lens(v, 1, () => { flat(222, '#d3b883'); S.house(20, 230, 2, 0); S.house(400, 230, 2.2, 0, '#cfb083', '#ad8d60'); person('woman2', 84, 226, { k: 0.86, face: 1, h1: [20, -50] }); person('dinah', 140, 236, { face: -1, k: 0.96, h1: [15, -44] }); basket(S, 126, 210, 0.78); person('servant', 340, 238, { face: -1, k: 0.98 }); person('shechem', 296, 242, { face: -1, k: 1.08, nod: 0.02 }); });
    },
    /** 街上没有人了，篮子倒在地上，门关着 */
    dropped({ now, s, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const h = 70 + RN[n + 12] * 60; box(n * 70, 226 - h, 64, h + 90, n % 2 ? '#8a5f6c' : '#7c5464'); box(n * 70 - 3, 222 - h, 70, 6, '#5f3f55'); } });
      lens(v, 1, () => { flat(222, '#8f6658'); S.house(20, 230, 2, 0, '#a87868', '#8a5f58'); S.house(400, 230, 2.2, 0, '#a07064', '#825854'); poly([[-1600, 236], [1900, 236], [1900, 1100], [-1600, 1100]], '#7d574f'); oval(150, 241, 32, 4, 'rgba(40,20,36,.35)'); basket(S, 146, 236, 1.15, 1.45); for (const [x, y, c] of [[176, 238, '#e9c46a'], [186, 243, '#e07a5f'], [196, 239, '#e9c46a'], [170, 246, '#e07a5f']]) { limb([[x - 6, y + 2], [x, y]], '#6f8a5a', 1.6); oval(x + 2, y, 3.6, 2.8, c); } });
      night(S, 0.25 * ramp(s, 0.5, 4));
    },
    /** 利亚站在帐篷外面等 */
    miss({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 30, 11], hills: ['#262b58', '#20244c'] }); lens(v, 0.62, () => { poly([[-1500, 1100], [-1500, 214], [190, 200], [340, 190], [800, 210], [1900, 214], [1900, 1100]], '#2b2c52'); town(S, 340, 200, 0.55, { lit: 0.7, night: 1 }); });
      lens(v, 1, () => { flat(224, '#322e4b'); tent(40, 232, 1.5, 0.8, '#3f4a4a', '#2d3638'); tent(-130, 230, 1.2, 0, '#403753', '#2e2742'); person('leah', 136, 238, { h1: [27, -52], nod: -0.04 }); oil(163, 185, 1, now); poly([[180, 238], [230, 236], [420, 262], [330, 262]], 'rgba(150,140,190,.16)'); });
    },
    house, houseFar: house, meet, meetAfter: meet,
    /** 地就在你们面前 */
    land({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 34, 14], hills: ['#93a884', '#7f9a70'] });
      lens(v, 0.7, () => { ridge(196, 12, '#9db06e', 0.014, 2); town(S, 70, 196, 0.5, {}); }); lens(v, 0.85, () => { poly([[-1500, 1100], [-1500, 208], [200, 214], [600, 200], [1900, 208], [1900, 1100]], '#b4bb74'); for (let n = 0; n < 5; n++) tent(280 + n * 46, 212 + (n % 2) * 8, 0.36, 0, '#6a5048', '#503a38'); });
      lens(v, 1, () => { flat(232, '#c9b56e'); poly([[180, 226], [214, 226], [330, 420], [40, 420]], '#e0cc94'); for (let n = 0; n < 9; n++) sheep(236 + (n % 5) * 30 + RN[n] * 10, 240 + Math.floor(n / 5) * 16, 0.62, now + n, '#f2ead9', n % 2 ? 1 : -1, 0.8); person('man2', 110, 246, { k: 0.62, h1: [22, -40] }); person('brother2', 150, 246, { k: 0.62, face: -1, h1: [22, -40] }); donkey(76, 248, 0.7, now, { load: 1 }); person('woman', 34, 250, { k: 0.6 }); person('child', 52, 250, { k: 0.42 }); });
    },
    /** 城门口议事：父子站在石阶上 */
    gate({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#b7b08a', '#a89c72'] });
      lens(v, 1, () => {
        flat(222, '#d3b883'); town(S, 212, 224, 2.3, { open: 1 }); box(150, 208, 124, 17, '#c2a478', 2); box(136, 222, 152, 14, '#b39468', 2);
        const t = Math.sin(now * 2) * 3 * p.talk; person('hamor', 188, 210, { k: 0.98, face: -1, h1: [lerp(16, 34, p.talk), lerp(-42, -62, p.talk) + t] }); person('shechem', 238, 210, { k: 0.98, face: -1, h1: [lerp(8, 26, p.talk), lerp(-40, -48, p.talk) - t] });
        const M = ['man', 'man2', 'elder', 'servant', 'man', 'sailor2', 'man2', 'elder']; [-46, -8, 28, 62, 96, 128].forEach((x, i) => { const X = x + p.go * 22 * (i + 1) * 0.4; person(M[i], X, 240 + (i % 3) * 7, { k: 0.98, face: 1, nod: -0.06 + (p.go > 0.5 ? 0.16 : 0) + nod(now, i, 0.03), step: p.go > 0.03 && p.go < 0.97 ? now * 5 + i : null, h1: i === 2 ? [12, -62] : undefined }); });
        [318, 354, 392, 430].forEach((x, i) => person(M[i + 3], x - p.go * 14, 242 + (i % 2) * 7, { k: 0.98, face: -1, nod: -0.05 + (p.go > 0.5 ? 0.16 : 0) + nod(now, i + 5, 0.03) }));
      });
    },
    /** 他们看着雅各的牲畜 */
    flocks({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 36, 13], hills: ['#8fa694', '#7c9479'] });
      lens(v, 1, () => { flat(214, '#b4b06a'); tent(400, 222, 1.2, 0, '#6a5048', '#503a38'); tent(500, 220, 1, 0, '#6a5048', '#503a38'); poly([[-1600, 226], [1900, 222], [1900, 1100], [-1600, 1100]], '#c2ae66'); for (let n = 0; n < 17; n++) sheep(-60 + (n % 6) * 52 + RN[n] * 20, 232 + Math.floor(n / 6) * 15, 0.85, now + n, n % 5 === 0 ? '#8a6a50' : '#f2ead9', n % 3 ? 1 : -1, 0.8); S.camel(40, 226, 0.95, now); donkey(180, 226, 0.95, now); person('jacobold', 322, 238, { face: -1, h1: [20, -48] }); staff(302, 238, 84, 1); });
    },
    third: wall('third'), dark: wall('dark'),
    knives({ now, p }) {
      const v = cam(p, now), u = p.up; sky('night', v, now, { sun: [110, 34, 11], hills: ['#262b58', '#20244c'] });
      lens(v, 1, () => { flat(226, '#322e4b'); tent(20, 230, 1.4, 0, '#403753', '#2e2742'); const y = lerp(-30, -52, u); person('simeon', 146, 240, { h1: [26, y], nod: 0.3 }); blade(S, 172, 240 + y, lerp(0.6, -0.35, u)); person('levi', 258, 240, { face: -1, h1: [26, y + 6], nod: 0.3 }); blade(S, 232, 246 + y, Math.PI - lerp(0.6, -0.3, u)); });
      night(S, 0.16);
    },
    slip({ now, p }) {
      const v = cam(p, now), u = p.u; sky('night', v, now, { sun: [330, 18, 11], hills: null });
      lens(v, 1, () => { flat(224, '#2f2c4c'); town(S, 230, 226, 2.2, { lit: 0.8, night: 1, open: 0.7 }); poly([[196, 226], [264, 226], [380, 420], [80, 420]], '#3d3a5e'); [['levi', -40, 130], ['simeon', 10, 182]].forEach(([w, a, b], i) => { const x = lerp(a, b, u); person(w, x, 244 - i * 5, { step: u < 0.98 ? now * 4 + i : null, lean: 0.24, h1: [16, -40] }); blade(S, x + 16, 204 - i * 5, 0.9, 0.85); }); });
      night(S, 0.14);
    },
    /** 首领说话的地方空了，手杖倒着 */
    seat({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null, sun: [80, 20, 10] });
      lens(v, 1, () => { flat(222, '#2f2c4c'); town(S, 212, 224, 2.3, { night: 1, open: 0.8 }); box(150, 208, 124, 17, '#58547a', 2); box(136, 222, 152, 14, '#4a4668', 2); poly([[120, 190], [300, 190], [360, 270], [70, 270]], 'rgba(190,200,255,.08)'); limb([[172, 203], [252, 206]], '#a57a4a', 3.4); put(258, 206, 1, () => { g.beginPath(); g.ellipse(0, -3, 11, 4, 0, 0, TAU); g.strokeStyle = '#e0b860'; g.lineWidth = 3; g.stroke(); }); oil(158, 236, 1, now, 0); for (let n = 0; n < 5; n++) { const u = (((now * 0.12 + n / 5) % 1) + 1) % 1; oval(165 + Math.sin(u * 6 + n) * 4, 228 - u * 40, 1.5 + u * 3, 1.5 + u * 3, `rgba(200,196,226,${0.22 * (1 - u)})`); } });
    },
    /** 从那扇门里出来 */
    out({ now, p }) {
      const v = cam(p, now), u = p.u; sky('night', v, now, { sun: [330, 26, 10], hills: null }); lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const h = 60 + RN[n + 12] * 50; box(n * 66, 226 - h, 60, h + 90, n % 2 ? '#20244a' : '#262a52'); } });
      lens(v, 1, () => { flat(224, '#322e4b'); box(40, 60, 190, 166, '#4a4668'); box(184, 60, 46, 166, '#3d395a'); box(32, 52, 206, 11, '#353252', 2); box(150, 100, 30, 36, '#1b1a36', 2); box(76, 112, 50, 114, '#14132c', 2); poly([[76, 112], [60, 118], [60, 232], [76, 226]], '#6a4a48');
        const st = u < 0.98 ? now * 5 : null; person('levi', lerp(104, 188, u), 240, { step: st, lean: 0.06 }); person('dinah', lerp(104, 236, u), 242, { step: st && st + 1, nod: 0.24, h1: [11, -52], h2: [10, -50] }); person('simeon', lerp(130, 286, u), 240, { step: st && st + 2, lean: 0.06 }); });
    },
    /** 三个人走回来，城在身后 */
    back({ now, p }) {
      const v = cam(p, now), x = lerp(70, -40, p.u), st = now * 4.6; sky('night', v, now, { sun: [120, 26, 11], hills: ['#262b58', '#20244c'] }); lens(v, 0.5, () => town(S, 200, 214, 0.5, { night: 1, lit: 0 }));
      lens(v, 1, () => { flat(222, '#322e4b'); poly([[-1600, 238], [1900, 238], [1900, 262], [-1600, 262]], '#45406a'); for (const u of [-230, 150, 330]) bush(u, 236, 1, '#28294a'); person('simeon', x - 48, 252, { face: -1, step: st, lean: 0.05 }); person('dinah', x, 254, { face: -1, step: st + 1.2, nod: 0.24, h1: [11, -52], h2: [10, -50] }); person('levi', x + 48, 252, { face: -1, step: st + 2.4, lean: 0.05 }); });
    },
    /** 灰亮的天，赶着牲畜出城 */
    loot({ now, p }) {
      const v = cam(p, now); wash(['#3a4058', '#6a6a80', '#a89a94']); lens(v, 0.3, () => ridge(196, 26, '#5a5a74', 0.012, 1));
      lens(v, 1, () => { flat(222, '#77695f'); town(S, 330, 226, 1.3, { open: 1 }); night(S, 0.3, '50,50,80'); poly([[-1600, 240], [1900, 240], [1900, 1100], [-1600, 1100]], '#6b5d56'); for (let n = 0; n < 8; n++) sheep(-10 + n * 27 - ((now * 5) % 6), 250 + (n % 3) * 9, 0.85, now * 2 + n, n % 3 ? '#cfc6ba' : '#7d6658', -1); donkey(236, 246, 1, now, { face: -1, load: 1, go: 1 }); person('reuben', -44, 246, { face: -1, step: now * 4 }); person('judah', 186, 242, { face: -1, step: now * 4 + 1, h1: [24, -56] }); person('brother2', 288, 248, { face: -1, step: now * 4 + 2, lean: 0.2 }); put(306, 178, 1, () => { oval(0, 0, 17, 14, '#8a7a5a'); limb([[-8, -12], [2, -17]], '#5f5038', 3); }); S.dust(262, now, 0.12, '200,180,170'); });
    },
    captives({ now, p }) {
      const v = cam(p, now); wash(['#3a4058', '#6a6a80', '#a89a94']); lens(v, 0.3, () => ridge(196, 26, '#5a5a74', 0.012, 1)); lens(v, 0.6, () => town(S, 340, 212, 0.62, { open: 1, night: 1 }));
      lens(v, 1, () => { flat(222, '#6b5d56'); const st = now * 3.4; person('brother', 60, 244, { face: -1, step: st }); [['woman2', 116, 1], ['child', 146, 0.62], ['woman', 178, 1], ['egyptwoman', 222, 0.98], ['child', 252, 0.56], ['woman2', 284, 0.96]].forEach(([w, x, k], i) => person(w, x, 246 + (i % 2) * 6, { k, face: -1, step: st + i * 1.3, nod: 0.3, h1: i === 0 || i === 2 ? [-2, -30] : [10, -48] })); person('brother2', 334, 244, { face: -1, step: st + 2 }); S.dust(262, now, 0.12, '200,180,170'); });
      night(S, 0.16);
    },
    /** 那口井边，水罐还放着，没有人 */
    wellDry({ now, p }) {
      const v = cam(p, now); wash(['#4a5068', '#80788a', '#c0a89a']); lens(v, 0.3, () => ridge(196, 26, '#6a667e', 0.012, 1));
      lens(v, 1, () => { flat(222, '#8a7868'); town(S, 330, 228, 1.2, { open: 1 }); night(S, 0.26, '60,56,86'); poly([[-1600, 240], [1900, 240], [1900, 1100], [-1600, 1100]], '#7d6c60'); well(196, 252, 1.25); jar(138, 258, 1.05, '#a8674a'); jar(116, 252, 0.85, '#8f5a48'); put(250, 256, 1, () => jar(0, 0, 1, '#a8674a'), 1.45); oval(290, 257, 20, 3, 'rgba(110,130,160,.5)'); });
    },
    /** 天亮，父亲和两个儿子；底拿的帐篷在左边，帘子放着 */
    morn({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 128, 14], hills: ['#8a6f8e', '#74607f'] }); lens(v, 0.62, () => { poly([[-1500, 1100], [-1500, 214], [190, 200], [340, 190], [800, 210], [1900, 214], [1900, 1100]], '#a08a7c'); town(S, 420, 200, 0.5, {}); });
      lens(v, 1, () => {
        flat(222, '#b99a72'); poly([[-330, 222], [-318, 222], [-262, 236], [-250, 246], [20, 258], [1900, 266], [1900, 288], [0, 280], [-290, 256], [-312, 240]], '#d9c092'); tent(-110, 228, 1.2, 0, '#6a5048', '#503a38'); tent(60, 234, 1.6, 0, '#56604a', '#3f4836'); put(60, 234, 1.6, () => { poly([[-5, 1], [3, -39], [31, -41], [39, 1]], '#a8745a'); for (let n = 0; n < 4; n++) limb([[7 + n * 6.4, -38], [3 + n * 10, 0]], '#8a5a48', 1.6); limb([[-3, -5], [37, -5]], '#e0b878', 2); });
        const t = p.talk, f = p.turn > 0.5 ? -1 : 1; person('jacobold', 172, 240, { face: f, lean: 0.1 * t, nod: 0.06, h1: [lerp(9, 33, t), lerp(-40, -56, t) + Math.sin(now * 2.4) * 3 * t], h2: t > 0.05 ? [lerp(5, 26, t), lerp(-40, -44, t)] : undefined });
        person('simeon', 262, 242, { face: -1, lean: 0.12 * p.ask, h1: [lerp(10, 30, p.ask), lerp(-41, -50, p.ask) + Math.sin(now * 2) * 2 * p.ask] }); person('levi', 304, 240, { face: -1, nod: 0.05 });
      });
    },
    /** 几顶帐篷，四面山上都是别人的城 */
    few({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.4, () => ridge(176, 40, '#5f4672', 0.012, 2)); lens(v, 0.6, () => { ridge(196, 26, '#4f3d66', 0.014, 5); for (const [x, y] of [[-40, 176], [120, 168], [292, 172], [440, 178]]) town(S, x, y, 0.3, { lit: 0.7, night: 1 }); });
      lens(v, 1, () => { flat(212, '#4a3a58'); oval(200, 236, 200, 26, '#5c4866'); for (const [x, y] of [[160, 232], [206, 226], [246, 236]]) tent(x, y, 0.42, 0.7, '#3f3350', '#2f263f'); person('jacobold', 200, 250, { k: 0.4 }); for (const [x, f] of [[-70, 1], [-46, 1], [-24, 1], [424, -1], [446, -1], [470, -1]]) { S.soldier(x, 246, 1.5, '#33284a', '#2a213d'); oval(x + f * 6, 206, 2, 3, '#ffb45a'); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
