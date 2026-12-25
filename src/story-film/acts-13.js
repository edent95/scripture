// 《使徒行传》第 13 章，「讲成故事」的写法：五个人里走了两个；总督旁边的术士；会堂里讲到一半停住的点头；全城的人；脚上的尘土。
// 布景用 acts-stage.js（A.）与 bible-stage.js（S.），人物长相在 FOLK / ACTS_FOLK，本章的配角在 MINE。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换）。天使和上帝只画成光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, AUDIENCE, DECK, actsStage } from './acts-stage.js';

const START = {
  five: { cx: 200, cy: 150, z: 0.85, m: 0, glow: 0 },
  hands: { cx: 200, cy: 150, z: 1, m: 0 },
  bye: { cx: 200, cy: 150, z: 1, x: 0 },
  sail: { cx: 200, cy: 130, z: 0.8, x: 0 },
  deck: { cx: 200, cy: 150, z: 1.1 },
  isle: { cx: 200, cy: 140, z: 0.85, x: 0 },
  walkisle: { cx: 200, cy: 140, z: 1, x: 0 },
  gov: { cx: 200, cy: 150, z: 0.85, m: 0, dark: 0 },
  gov2: { cx: 170, cy: 160, z: 1.6, m: 4, dark: 1 },
  damas: { cx: 200, cy: 150, z: 1, x: 0 },
  shore: { cx: 200, cy: 140, z: 0.85, m: 0, x: 0 },
  climb: { cx: 200, cy: 140, z: 0.8, x: 0 },
  shul: { cx: 200, cy: 140, z: 0.85, m: 0 },
  shul2: { cx: 200, cy: 150, z: 1.1, m: 3 },
  shul3: { cx: 200, cy: 150, z: 1, m: 5 },
  shul4: { cx: 200, cy: 150, z: 1, m: 7 },
  exo: { cx: 200, cy: 140, z: 0.85, x: 0 },
  desert: { cx: 200, cy: 130, z: 0.85, x: 0 },
  david: { cx: 200, cy: 130, z: 0.8, l: 0 },
  jeru: { cx: 200, cy: 140, z: 0.85, m: 0 },
  tomb: { cx: 200, cy: 150, z: 0.9, m: 0, l: 0 },
  tomb2: { cx: 200, cy: 160, z: 1.2, m: 1, l: 0 },
  seen: { cx: 200, cy: 150, z: 0.9, l: 0 },
  out: { cx: 200, cy: 140, z: 0.9, m: 0, x: 0 },
  talk: { cx: 200, cy: 140, z: 0.95, x: 0 },
  full: { cx: 200, cy: 120, z: 0.75, m: 0 },
  door: { cx: 200, cy: 150, z: 1, m: 0 },
  valley: { cx: 200, cy: 120, z: 0.9, t: 0 },
  plot: { cx: 200, cy: 150, z: 1, m: 0 },
  gate: { cx: 200, cy: 140, z: 0.85, m: 0, x: 0 },
  dust: { cx: 200, cy: 150, z: 1, d: 0 },
  joy: { cx: 200, cy: 150, z: 1 },
  road: { cx: 200, cy: 140, z: 0.9, x: 0, m: 0 },
};
export const BEATS = chain(START, [
  ['带着他们的有五个人', 'five', 7, { cx: 200, cy: 166, z: 1.12 }],
  ['五个人来路都不一样', 'five', 8, { m: 1, cx: 292, cy: 166, z: 1.7 }],
  ['有一天，他们没有吃饭', 'five', 7, { m: 2, cx: 200, cy: 176, z: 1.4 }],
  ['把巴拿巴和扫罗给我分别出来', 'five', 8, { m: 3, glow: 1, cx: 200, cy: 140, z: 1.05 }],
  ['另外三个人站起来', 'hands', 8, { cx: 200, cy: 162, z: 1.6 }],
  ['就送他们走了', 'bye', 7, { x: 1, cx: 150, cy: 156, z: 1.15 }],
  ['坐上一条船，去塞浦路斯', 'sail', 8, { x: 1, cx: 220, cy: 140, z: 0.95 }],
  ['船上还有一个年轻人', 'deck', 7, { cx: 214, cy: 160, z: 1.55 }],
  ['到了岛上，他们先找会堂', 'isle', 8, { x: 1, cx: 230, cy: 158, z: 1.2 }],
  ['从岛的这一头走到那一头', 'walkisle', 8, { x: 1, cx: 220, cy: 146, z: 1 }],
  ['总督叫士求保罗', 'gov', 7, { m: 0, cx: 318, cy: 154, z: 1.7 }],
  ['总督旁边站着一个行法术的人', 'gov', 7, { m: 0, cx: 262, cy: 150, z: 2 }],
  ['巴拿巴一开口，他就插嘴', 'gov', 7, { m: 1, cx: 220, cy: 154, z: 1.2 }],
  ['扫罗一直没有作声', 'gov', 7, { m: 2, cx: 110, cy: 156, z: 2.1 }],
  ['还不住手吗？」', 'gov', 6, { m: 2, cx: 176, cy: 154, z: 1.4 }],
  ['黑暗立刻落在以吕马身上', 'gov', 8, { m: 3, dark: 1, cx: 220, cy: 156, z: 1.5 }],
  ['那种黑，他也待过', 'damas', 9, { x: 1, cx: 210, cy: 156, z: 1.35 }],
  ['总督从座位上站了起来', 'gov2', 7, { m: 4, dark: 1, cx: 250, cy: 146, z: 1.1 }],
  ['他们又坐上船，往北开', 'shore', 7, { cx: 210, cy: 130, z: 0.9 }],
  ['马可没有往前走', 'shore', 8, { m: 1, x: 1, cx: 170, cy: 156, z: 1.3 }],
  ['背起东西，往山上走', 'climb', 8, { x: 1, cx: 220, cy: 136, z: 1 }],
  ['他们翻过山，来到另一座城', 'shul', 7, { m: 0, cx: 140, cy: 160, z: 1.25 }],
  ['经书念完了', 'shul', 7, { m: 1, cx: 250, cy: 150, z: 1.15 }],
  ['保罗站起来，摆了摆手', 'shul', 7, { m: 2, cx: 170, cy: 156, z: 1.6 }],
  ['祖先在埃及寄居', 'exo', 9, { x: 1, cx: 210, cy: 136, z: 1 }],
  ['他讲耶路撒冷发生的事', 'jeru', 8, { cx: 200, cy: 130, z: 1 }],
  ['从死人中复活了', 'tomb', 8, { m: 1, l: 1, cx: 214, cy: 156, z: 1.05 }],
  ['每一个。最后一排那个人', 'shul4', 7, { m: 5, cx: -20, cy: 162, z: 1.6 }],
  ['散会了，人不肯走', 'out', 7, { m: 0, cx: 200, cy: 160, z: 1.25 }],
  ['一路跟着他们，边走边问', 'out', 7, { m: 1, x: 1, cx: 150, cy: 158, z: 1.15 }],
  ['七天里，这件事从这家', 'talk', 7, { x: 1, cx: 210, cy: 156, z: 1.2 }],
  ['几乎全城的人都聚来', 'full', 9, { cx: 150, cy: 156, z: 0.82 }],
  ['脸沉了下来', 'full', 8, { m: 1, cx: 318, cy: 152, z: 1.8 }],
  ['保罗一开口，就有人打断他', 'full', 6, { m: 2, cx: 270, cy: 160, z: 1.35 }],
  ['保罗和巴拿巴没有坐下', 'door', 7, { m: 0, cx: 266, cy: 156, z: 1.6 }],
  ['既然你们把它推开', 'door', 7, { m: 1, cx: 200, cy: 156, z: 1.15 }],
  ['站在门外的人都听见了', 'door', 6, { m: 1, cx: 70, cy: 162, z: 1.7 }],
  ['街上欢呼起来', 'door', 6, { m: 2, cx: 130, cy: 150, z: 1 }],
  ['那些日子，这话传出城门', 'valley', 9, { t: 1, cx: 200, cy: 140, z: 0.95 }],
  ['反对的人没有停手', 'plot', 8, { cx: 200, cy: 160, z: 1.4 }],
  ['保罗和巴拿巴被赶了出来', 'gate', 7, { x: 1, cx: 190, cy: 152, z: 1.05 }],
  ['跺掉脚上的尘土', 'dust', 7, { d: 1, cx: 200, cy: 190, z: 1.35 }],
  ['城里留下来的那些信的人', 'joy', 7, { cx: 200, cy: 160, z: 1.3 }],
  ['两个人又上路了', 'road', 7, { x: 1, cx: 220, cy: 144, z: 1 }],
  ['又沾满了新的土', 'road', 7, { m: 1, x: 1, cx: 306, cy: 214, z: 2 }],
]);

const MINE = {
  simeonn: { ...FOLK.ethiopian, turban: undefined, top: '#c9a24a', cloth: '#c9a24a', shade: '#a07e36', sash: '#6a3f2a' },
  lucius: { ...FOLK.man, skin: '#8a563a', top: '#7f9f6a', cloth: '#7f9f6a', shade: '#617f4e', sash: '#e9dcc0' },
  manaen: { ...FOLK.governor, hair: '#8a8078', beard: '#8a8078', top: '#8a6a9a', cloth: '#8a6a9a', shade: '#6a4f78', sash: '#f0c46a', edge: '#f0c46a' },
  sergius: { ...FOLK.governor, hair: '#8a7a66' },
  elymas: { ...FOLK.man, top: '#3a3558', cloth: '#3a3558', shade: '#282440', sash: '#d9a03f', turban: '#5a4a86', edge: '#d9a03f', beard: '#1d1518' },
  shulhead: { ...FOLK.elder, top: '#4f6f9f', cloth: '#4f6f9f', shade: '#3a547a', sash: '#f0d9a0', wrap: '#fbf5e6', band: '#4f6f9f' },
  romanfar: { ...FOLK.roman }, tguard2: { ...FOLK.roman },
  farmer2: { ...FOLK.man, top: '#8a9a58', cloth: '#8a9a58', shade: '#6a7840', sash: '#6a4a34', turban: '#d9a95a' },
  lady: { ...FOLK.woman, wrap: undefined, bun: 1, top: '#c9566a', cloth: '#c9566a', shade: '#a13f52', sash: '#f4cf7d', edge: '#f4cf7d' },
  lady2: { ...FOLK.woman, wrap: undefined, bun: 1, hair: '#5a4636', top: '#5f8fae', cloth: '#5f8fae', shade: '#456f8c', sash: '#f4cf7d', edge: '#f4cf7d' },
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
  const w3 = (now, r = 1.3) => Math.sin(now * r);
  const bag = (x, y) => { oval(x, y, 11, 9, '#8a6440'); limb([[x, y - 8], [x + 9, y - 22]], '#5a3d2c', 2.4); };
  /** 安提阿的屋子，比耶路撒冷那间朴素：白灰墙、两扇窗、一张长桌 */
  const antioch = (v, now, eve = 0) => { sky(eve ? 'dusk' : 'day', v, now, { hills: ['#8f9ab0', '#8a9678'], y: 170 }); lens(v, 0.4, () => { for (let n = -4; n < 10; n++) { const h = 24 + RN[n + 52] * 22; A.block(n * 66, 180, 56, h, { c: '#eadcc0', time: eve ? 'dusk' : 'day', seed: n + 30 }); poly([[n * 66 - 5, 178 - h], [n * 66 + 28, 164 - h], [n * 66 + 61, 178 - h]], '#c06a48'); } });
    lens(v, 1, () => { g.beginPath(); g.rect(-1600, -900, 3600, 1130); for (const x of [-420, 60, 340, 760]) g.rect(x + 32, 62, -64, 78); g.fillStyle = eve ? '#b89a88' : '#ddc8a6'; g.fill('evenodd'); for (const x of [-420, 60, 340, 760]) { box(x - 38, 56, 76, 7, '#8a5d3f'); box(x - 38, 139, 76, 8, '#a5764a'); limb([[x, 62], [x, 140]], '#8a5d3f', 4); } box(-1600, 180, 3600, 50, eve ? '#94685a' : '#b8805c'); box(-1600, -40, 3600, 34, '#8a5d3f'); for (let n = -14; n < 18; n++) box(n * 100, -40, 14, 48, '#6b452f', 2); for (let n = 0; n < 30; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 40] * 160, 18, 2.6, 'rgba(120,80,56,.16)'); box(-1600, 228, 3600, 900, '#9a6a4c'); for (let n = -12; n < 20; n++) limb([[n * 90, 231], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(60,34,34,.2)', 1.5); poly([[-20, 240], [420, 240], [470, 276], [-70, 276]], '#5f7f8a'); limb([[-26, 244], [426, 244]], '#e8d3a0', 1.8); limb([[-64, 272], [464, 272]], '#e8d3a0', 1.8); }); };
  /** 会堂：四面长凳、柱子、中间讲台、放经卷的木柜。m 0 进来坐下 1 派人来请 2 站起来 3 老人点头 4 都不动了 5 后排的外族人 */
  const shul = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; wash(['#b98f68', '#e2c79c']);
    lens(v, 0.8, () => { box(-1500, -900, 3400, 1130, '#d9bd92'); for (let r = 0; r < 9; r++) limb([[-1500, 6 + r * 26], [1900, 6 + r * 26]], 'rgba(120,80,56,.14)', 1.4); for (const x of [-300, -120, 60, 240, 420, 600]) { box(x - 15, 34, 30, 44, '#bcdcdc', 15); limb([[x - 20, 80], [x + 20, 80]], '#a8845a', 4); poly([[x - 13, 80], [x + 13, 80], [x - 30, 240], [x - 110, 240]], 'rgba(255,240,200,.13)'); } box(-1500, 96, 3400, 8, '#a8503f'); box(-1500, 106, 3400, 3, '#3f6f8f'); });
    lens(v, 1, () => {
      for (let r = 0; r < 2; r++) { box(-1500, 186 + r * 18, 3400, 60, r ? '#b8926a' : '#a27d58'); limb([[-1500, 187 + r * 18], [1900, 187 + r * 18]], '#ecd3a4', 2.4); }
      box(392, 78, 74, 128, '#8a5636', 4); box(384, 68, 90, 13, '#6b4030', 2); poly([[384, 68], [429, 44], [474, 68]], '#7a4a34'); poly([[397, 84], [461, 84], [458, 204], [400, 204]], '#3f5f9f'); for (let n = 1; n < 5; n++) limb([[397 + n * 13, 86], [398 + n * 13, 202]], '#2e477a', 2); limb([[396, 98], [462, 98]], '#f0c46a', 3); limb([[429, 24], [429, 40]], '#5a3d2c', 1.4); oil(429, 34, 0.9, now);
      const row = [['elder', 268, 208], ['councillor2', 306, 206], ['man', 344, 208]], still = m >= 4; row.forEach(([q, x, y], n) => person(q, x, y, { k: 0.94, face: -1, sit: 1, seat: 24, nod: m === 3 ? 0.1 + 0.13 * Math.max(0, Math.sin(now * 2.4 + n * 1.3)) : still ? -0.04 : 0.06, lean: still ? 0.1 : 0, breath: w3(now + n) * 0.5 }));
      const back = [['citizen', -96, 208], ['citywoman', -54, 206], ['citizen2', -12, 208], ['lucius', 30, 206]]; back.forEach(([q, x, y], n) => person(q, x, y, { k: 0.94, face: 1, sit: 1, seat: 24, lean: m === 5 ? 0.22 : 0.04, nod: m === 5 ? -0.12 : 0.02, h1: m === 5 && n % 2 ? [22, -46] : null, breath: w3(now + n) * 0.5 }));
      for (const x of [-190, 216, 560]) A.pillar(x, 238, 252, 24, '#ead9b6');
      box(-1600, 232, 3600, 900, '#c9a97e'); for (let n = -20; n < 28; n++) limb([[n * 70, 235], [(n * 70 - 200) * 1.8 + 200, 340]], 'rgba(80,50,40,.16)', 1.4); for (const y of [252, 280]) limb([[-1600, y], [1900, y]], 'rgba(80,50,40,.16)', 1.4);
      if (m === 0) { const st = wk(s, now), u = ramp(s, 0, 2.9); if (s > 2.95) box(62, 220, 110, 8, '#8a5c3c', 2); person('barnabas', lerp(-60, 92, u), 244, s < 2.95 ? { step: st } : { sit: ramp(s, 3, 3.8), seat: 26 }); person('paul', lerp(0, 146, u), 246, s < 2.95 ? { step: st } : { sit: ramp(s, 3, 3.8), seat: 26 }); person('shulhead', 300, 246, { face: -1, h1: [26, -62], h2: [22, -56] }); A.scroll(272, 184, 0.9, 1); }
      if (m === 1) { box(62, 220, 110, 8, '#8a5c3c', 2); for (const x of [68, 160]) box(x, 226, 6, 18, '#6b4030'); person('barnabas', 92, 246, { sit: 1, seat: 26, nod: -0.05 }); person('paul', 140, 248, { sit: 1, seat: 26, nod: -0.08 }); person('servant', 214, 248, { face: -1, lean: 0.24, h1: [28, -58], h2: [22, -50] }); person('shulhead', 356, 246, { face: -1, h1: [32, -70] }); A.scroll(330, 232, 0.8, 0); }
      if (m >= 2) { if (m < 5 || 1) { box(62, 220, 60, 8, '#8a5c3c', 2); for (const x of [68, 110]) box(x, 226, 6, 18, '#6b4030'); person('barnabas', 92, 246, { sit: 1, seat: 26, nod: -0.04 }); } person('paul', 158, 250, { h1: m === 2 ? [30 + w3(now, 2.4) * 4, -90] : m === 3 ? [34, -66 + w3(now, 1.8) * 4] : m === 4 ? [26, -60 + w3(now, 1.2) * 2] : [-28, -66 + w3(now, 1.6) * 3], h2: m === 3 ? [24, -54 - w3(now, 1.8) * 3] : null, breath: w3(now) * 0.6 }); if (m > 2) { person('shulhead', 424, 246, { face: -1 }); } }
    });
  };
  const street = (v, now, time = 'day', x0 = 0) => A.city(v, now, { time, temple: 0, folk: 0 });
  /** 会堂门口的街：右边是会堂的门，台阶 */
  const front = (v, now, time = 'day') => { street(v, now, time); lens(v, 1, () => { const c = '#e6d3ac', d = '#c2a67c'; box(286, 14, 330, 224, c); box(276, 4, 350, 14, d, 2); poly([[276, 4], [450, -46], [626, 4]], '#c06a48'); box(350, 92, 78, 132, d, 3); box(360, 102, 58, 122, '#4a352e', 2); glow(389, 170, 60, 0.35); for (const x of [312, 466, 560]) { box(x - 13, 60, 26, 44, '#4a352e', 13); } for (let n = 0; n < 12; n++) box(294 + RN[n] * 290, 30 + RN[n + 30] * 180, 16, 2.6, 'rgba(110,80,56,.18)'); for (const x of [340, 438]) A.pillar(x, 224, 142, 14); for (let n = 0; n < 3; n++) { box(318 - n * 12, 218 + n * 8, 142 + n * 24, 30, ['#f0e2c2', '#dfcea8', '#cbb78e'][n]); limb([[318 - n * 12, 219 + n * 8], [460 + n * 12, 219 + n * 8]], '#fbf2dc', 1.5); } }); };
  const gov = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, D = p.dark; A.audience(v, now, {});
    lens(v, 1, () => {
      const up = m === 4 ? 1 - ramp(s, 0.6, 2.4) : 1; person('sergius', AUDIENCE.seat - (1 - up) * 14, AUDIENCE.dais, { face: -1, sit: up, seat: AUDIENCE.sitH, lean: m === 1 ? 0.24 : m === 3 ? 0.1 : 0.04, nod: m === 3 ? 0.05 : 0, h1: m === 0 ? [18, -34] : m === 4 ? [22, -62] : [22, -40], h2: m === 4 ? [16, -58] : null, breath: w3(now) * 0.5 });
      guard2(456, 238); person('barnabas', 92, 246, { h1: m === 1 ? [30, -64 + w3(now, 2) * 4] : null, h2: m === 1 ? [22, -54] : null }); person('paul', 138, 250, { h1: m === 2 ? [38, -76] : null, lean: m === 2 ? 0.08 : 0, nod: m < 2 ? 0.14 : 0, breath: w3(now) * 0.5 });
      if (m === 0) person('elymas', 262, 240, { face: -1, h1: [16, -52], h2: [12, -50] }); if (m === 1) person('elymas', 228, 246, { face: 1, lean: 0.06, h1: [28, -84 + w3(now, 3) * 4], h2: [-28, -74 - w3(now, 3) * 4] }); if (m === 2) person('elymas', 236, 246, { face: -1, lean: -0.05, h1: [18, -60], h2: [14, -56] });
      if (m >= 3) { const x = 226 + w3(now, 0.9) * 12; person('elymas', x, 246, { face: -1, lean: 0.12, nod: -0.12, h1: [36, -66 + w3(now, 2.2) * 9], h2: [32, -52 - w3(now, 1.9) * 9] }); if (m === 4) person('servant', x - 62, 248, { face: 1, h1: [28, -56], lean: 0.05 }); for (let n = 0; n < 15; n++) { const t = now * 0.5 + n * 1.3; oval(x - 4 + Math.cos(t) * (15 + RN[n] * 20), 246 - 88 - RN[n + 9] * 30 + Math.sin(t * 1.2) * 8, 20, 11, `rgba(26,20,44,${0.17 * D})`); } glow(x, 160, 70, 0.7 * D, '18,14,36'); }
    });
  };
  const guard2 = (x, y) => { person('roman', x, y, { face: -1, h1: [17, -58] }); limb([[x - 17, y + 2], [x - 17, y - 122]], '#8a6a44', 3); poly([[x - 21, y - 120], [x - 17, y - 136], [x - 13, y - 120]], '#c8ccd4'); };
  const tomb = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, L = p.l; sky(m ? 'dawn' : 'dusk', v, now, { sun: null, hills: ['#6f5a80', '#5a4868'], y: 180 });
    lens(v, 1, () => {
      poly([[-1600, 1100], [-1600, 232], [40, 230], [90, 150], [150, 96], [240, 76], [330, 92], [400, 140], [470, 226], [1900, 232], [1900, 1100]], m ? '#a8887a' : '#7a6274'); poly([[240, 76], [330, 92], [400, 140], [470, 226], [330, 230], [300, 140]], m ? '#8f7068' : '#665064'); for (let n = 0; n < 12; n++) limb([[110 + RN[n] * 260, 120 + RN[n + 20] * 90], [130 + RN[n] * 260, 118 + RN[n + 20] * 90]], 'rgba(50,30,46,.2)', 2);
      box(-1600, 230, 3600, 900, m ? '#b8987c' : '#6d5866'); g.beginPath(); g.moveTo(176, 232); g.lineTo(176, 178); g.arc(212, 178, 36, Math.PI, 0); g.lineTo(248, 232); g.closePath(); g.fillStyle = mix('#1c1426', '#fff0c0', L); g.fill();
      if (L > 0.02) { glow(212, 190, 170, 0.8 * L, '255,240,196'); poly([[178, 232], [246, 232], [330, 320], [70, 320]], `rgba(255,240,190,${0.35 * L})`); for (let n = 0; n < 14; n++) { const u = (((RN[n] + now * 0.06) % 1) + 1) % 1; oval(212 + (RN[n + 30] - 0.5) * 140, 232 - u * 160, 1.6, 1.6, `rgba(255,248,220,${L * Math.sin(Math.PI * u)})`); } }
      const rx = lerp(214, 312, m ? L : 0); put(rx, 196, 1, () => { oval(0, 0, 43, 43, m ? '#9a8478' : '#8a7480'); oval(-3, -3, 37, 37, m ? '#b09a8a' : '#9a8490'); for (let n = 0; n < 6; n++) limb([[Math.cos(n * 1.05) * 30, Math.sin(n * 1.05) * 30], [Math.cos(n * 1.05 + 0.3) * 27, Math.sin(n * 1.05 + 0.3) * 27]], 'rgba(60,40,50,.3)', 2); }, (rx - 214) / 43);
      if (!m) { cast([['man', 92, 246, { nod: 0.4 }], ['woman', 56, 250, { nod: 0.42 }], ['mary', 336, 250, { face: -1, nod: 0.42, h1: [12, -58], h2: [10, -56] }]]); } bush(-10, 250, 1, '#6f7a5a'); bush(420, 256, 1.2, '#65704f'); tree(480, 236, 1, '#5f7a5a', '#4c6448');
    });
  };

  return {
    /** 五个人。m 0 坐着 1 往右看 2 禁食祷告 3 圣灵说话 */
    five({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.glow; antioch(v, now);
      const R = [['simeonn', 60, 1], ['lucius', 122, 1], ['manaen', 196, 1], ['barnabas', 272, -1], ['paul', 334, -1]];
      lens(v, 1, () => { R.forEach(([q, x, f], n) => { const o = m === 2 ? { nod: 0.42, h1: [18, -44], h2: [16, -42] } : m === 3 ? { nod: n > 2 ? -0.1 : -0.3, h1: n > 2 ? [18, -44] : [24, -52] } : { nod: 0.02, h1: n === (Math.floor(now / 2.4) % 5) ? [28, -56 + w3(now, 3) * 3] : null }; person(q, x, 250 + (n % 2) * 6, { face: f, sit: 1, seat: 22, breath: w3(now + n) * 0.5, ...o }); box(x - 16, 230 + (n % 2) * 6, 30, 22, '#7a4e36', 2); });
        A.table(204, 280, 130); jar(168, 258, 0.5); oval(204, 257, 16, 3.4, '#c4925f'); if (m < 2) { A.loaf(200, 258, 0.8); } if (m === 3) { S.above(302, 210, L, now); glow(302, 180, 110, 0.4 * L, '255,240,200'); } });
    },
    hands({ now, p }) { const v = cam(p, now); antioch(v, now); lens(v, 1, () => { glow(200, 150, 150, 0.35, '255,236,190'); person('simeonn', 118, 246, { lean: 0.12, nod: 0.2, h1: [38, -66] }); person('manaen', 200, 238, { h1: [-24, -72], h2: [26, -72], nod: 0.2 }); person('lucius', 286, 246, { face: -1, lean: 0.12, nod: 0.2, h1: [38, -66] }); kneel('barnabas', 164, 254, { nod: 0.34, h1: [18, -46], h2: [16, -44] }); kneel('paul', 240, 256, { face: -1, nod: 0.34, h1: [18, -46], h2: [16, -44] }); }); },
    bye({ s, now, p }) { const v = cam(p, now); A.city(v, now, { time: 'dawn', temple: 0, folk: 0 }); lens(v, 1, () => { A.block(300, 238, 190, 170, { time: 'dawn', seed: 9 }); box(340, 128, 56, 110, '#6b4a34', 3); box(346, 134, 44, 104, '#ffcf86', 2); glow(368, 190, 80, 0.4); cast([['simeonn', 362, 242, { face: -1, h1: [18, -98 + w3(now, 3) * 5] }], ['manaen', 326, 248, { face: -1, h1: [24, -84] }], ['lucius', 408, 248, { face: -1 }]]); const x = lerp(250, 96, p.x), st = wk(s, now); bag(x - 12, 194); person('paul', x, 250, { face: -1, step: st }); bag(x + 44, 196); person('barnabas', x + 56, 252, { face: -1, step: st }); }); },
    sail({ now, p }) { const v = cam(p, now); A.voyage(v, now, { coast: 1 }); lens(v, 1, () => { const x = lerp(60, 200, p.x); A.bigship(x, 204 + w3(now) * 2, 0.72, { now, rot: w3(now, 0.9) * 0.012, deck: () => cast([['mark', 60, 0, { k: 0.6 }], ['barnabas', 28, 0, { k: 0.6, h1: [32, -72] }], ['paul', -40, 0, { k: 0.6 }]]) }); A.swell(now); }); },
    deck({ now, p }) { const v = cam(p, now); A.deck(v, now, { coast: 0.6, crew: () => { cast([['barnabas', 176, DECK.floor, { h1: [34, -74] }], ['paul', 128, DECK.floor + 4, {}]]); person('mark', 266, DECK.floor + 4, { face: -1, lean: 0.16, h1: [24, -44], h2: [18, -40] }); box(228, 208, 30, 32, '#8a6440', 3); limb([[228, 220], [258, 220]], '#5a3d2c', 2); } }); },
    /** 岛上的会堂，一间一间 */
    isle({ s, now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [70, 16, 15], hills: null }); lens(v, 0.35, () => { box(-1500, 158, 3400, 200, '#4f93b0'); for (let n = 0; n < 24; n++) limb([[-500 + n * 60, 168 + (n % 4) * 8], [-480 + n * 60, 168 + (n % 4) * 8]], 'rgba(230,244,246,.5)', 1.4); }); lens(v, 0.6, () => { ridge(214, 26, '#a5a474', 0.01, 2); for (const n of [-80, 40, 210, 460]) tree(n, 216, 0.5, '#6f8f5a', '#587548'); });
      lens(v, 1, () => { flat(228, '#d9c398'); for (const [x, c] of [[-150, '#e6d3ac'], [90, '#efe2c4'], [330, '#e2cca0']]) { box(x, 96, 150, 140, c); box(x - 8, 88, 166, 10, '#b8946a', 2); box(x + 52, 144, 46, 92, '#8a5c3c', 23); box(x + 58, 150, 34, 86, '#4a352e', 17); glow(x + 75, 200, 40, 0.3); for (const u of [16, 118]) box(x + u, 122, 16, 28, '#4a352e', 8); box(x + 44, 232, 62, 8, '#f0e2c2'); } const x = lerp(20, 230, p.x), st = wk(s, now); person('mark', x - 92, 254, { step: st }); bag(x - 104, 200); person('barnabas', x - 44, 250, { step: st }); person('paul', x, 252, { step: st, h1: [20, -58] }); person('shulhead', 404, 240, { face: -1, h1: [28, -60] }); palm(290, 238, 1, now); }); },
    walkisle({ s, now, p }) { const v = cam(p, now), st = wk(s, now, 1, 5.4); sky('noon', v, now, { sun: [90, 14, 16], hills: ['#a9b08a', '#94a070'], y: 196 }); lens(v, 0.5, () => { poly([[250, 210], [330, 190], [1900, 176], [1900, 300], [250, 300]], '#4f93b0'); poly([[270, 208], [360, 186], [640, 182], [640, 214], [270, 216]], '#d9c9a4'); for (let n = 0; n < 6; n++) A.block(350 + n * 36, 196, 32, 18 + RN[n] * 22, { c: '#f0e6d2', seed: n }); A.shrine(440, 178, 0.45); }); lens(v, 1, () => { flat(228, '#c9b57e'); poly([[-900, 258], [250, 230], [300, 230], [900, 262], [900, 284], [-900, 296]], '#e6d3a2'); const x = lerp(30, 210, p.x); person('mark', x - 84, 256, { step: st }); person('barnabas', x - 34, 252, { step: st }); limb([[x - 16, 200], [x - 16, 252]], '#8a5a34', 3); person('paul', x + 16, 254, { step: st, h1: [32, -78] }); tree(-30, 240, 1.1, '#7a9060', '#61764a'); bush(330, 262, 1, '#8a9a5a'); rock(110, 278, 0.8); tree(520, 238, 1.2, '#7a9060', '#61764a'); }); },
    gov, gov2: gov,
    /** 从前：大马士革，被人拉着手走 */
    damas({ s, now, p }) { const v = cam(p, now), st = wk(s, now, 1, 4.6); sky('night', v, now, { sun: null, hills: ['#1c2248', '#171c3e'], y: 190 }); lens(v, 0.6, () => { box(-1500, 160, 3400, 90, '#1f2247'); for (let n = -20; n < 30; n++) box(n * 40, 148, 24, 14, '#1f2247'); box(330, 96, 90, 140, '#262a54'); box(354, 140, 44, 90, '#0e1030', 22); }); lens(v, 1, () => { flat(228, '#262748'); poly([[-900, 262], [380, 232], [410, 232], [300, 290], [-900, 320]], '#34355c'); const x = lerp(90, 200, p.x); person('man', x + 58, 250, { step: st, h1: [-26, -52] }); person('saulp', x, 252, { step: st, nod: 0.08, lean: 0.06, h1: [31, -52], h2: [30, -70 + w3(now, 1.6) * 6] }); person('man2', x - 66, 252, { step: st, nod: 0.1 }); g.fillStyle = 'rgba(10,10,34,.3)'; g.fillRect(-1600, -900, 3800, 2400); glow(x + 6, 168, 70, 0.35, '8,8,26'); }); },
    /** 大陆的岸边：马可留下，回船 */
    shore({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('day', v, now, { sun: [60, 14, 15], hills: null }); lens(v, 0.3, () => { poly([[120, 220], [230, 96], [290, 130], [380, 30], [470, 104], [560, 50], [760, 150], [1900, 90], [1900, 300], [120, 300]], '#8f93a8'); poly([[352, 62], [380, 30], [410, 56], [388, 66]], '#f1f0ea'); poly([[540, 62], [560, 50], [584, 62], [562, 72]], '#f1f0ea'); }); lens(v, 0.5, () => { box(-1500, 178, 1690, 200, '#4f93b0'); poly([[170, 240], [260, 160], [360, 172], [470, 130], [1900, 120], [1900, 300], [170, 300]], '#8a9670'); });
      lens(v, 1, () => { box(-1600, 196, 1700, 200, '#3f86a8'); S.sea(1, now, { base: 190, c: '#3f86a8' }); A.bigship(-20, 204 + w3(now) * 1.5, 0.62, { sail: m ? 0.6 : 0.1, now }); S.sea(3, now, { base: 184, c: '#2f7598' }); poly([[96, 240], [170, 226], [1900, 222], [1900, 1100], [-1600, 1100], [-1600, 262]], '#d6c090'); poly([[210, 262], [330, 232], [350, 232], [300, 290]], '#ead9ae'); box(60, 226, 100, 7, '#8a5c3c', 2); for (const u of [70, 110, 150]) limb([[u, 232], [u, 252]], '#6b4030', 4);
        if (!m) { cast([['mark', 156, 252, { nod: 0.05 }], ['barnabas', 214, 250, { h1: [34, -80] }], ['paul', 262, 254, {}]]); bag(144, 198); } else { const x = lerp(170, 98, p.x); bag(x + 12, 190); person('mark', x, 246, { face: s > 4 && s < 6.4 ? 1 : -1, step: wk(s, now, 1, 4.6), nod: 0.2 }); person('barnabas', 246, 252, { face: -1, h1: [30, -74], h2: [12, -46] }); person('paul', 296, 254, { face: s > 4 ? 1 : -1 }); } rock(360, 262, 1.2); bush(400, 256, 1, '#8a9a5a'); });
    },
    climb({ s, now, p }) { const v = cam(p, now), st = wk(s, now, 1, 4.6); sky('dusk', v, now, { sun: [80, 120, 15], hills: null }); lens(v, 0.3, () => { poly([[-900, 240], [-300, 110], [-60, 190], [90, 70], [200, 150], [330, 20], [450, 120], [600, 40], [900, 160], [1900, 90], [1900, 400], [-900, 400]], '#7a5f86'); poly([[300, 50], [330, 20], [364, 50], [334, 60]], '#f6d9c4'); poly([[70, 90], [90, 70], [112, 90], [92, 98]], '#f6d9c4'); }); lens(v, 0.6, () => poly([[-900, 300], [-900, 230], [60, 200], [240, 120], [420, 90], [1900, 60], [1900, 400]], '#6a5270')); lens(v, 1, () => { poly([[-1600, 1100], [-1600, 262], [20, 256], [200, 214], [330, 172], [480, 128], [1900, 60], [1900, 1100]], '#8f6f68'); limb([[-600, 268], [20, 262], [200, 220], [330, 178], [480, 134]], '#c49a80', 9); const gy = (x) => x < 200 ? lerp(258, 216, cl((x - 20) / 180)) : lerp(216, 174, (x - 200) / 130), a = lerp(70, 208, p.x), b = a + 60; bag(a - 14, gy(a) - 52); person('barnabas', a, gy(a), { step: st, lean: 0.2 }); limb([[a + 24, gy(a) - 46], [a + 26, gy(a + 26)]], '#8a5a34', 3); bag(b - 14, gy(b) - 52); person('paul', b, gy(b), { step: st, lean: 0.2 }); limb([[b + 24, gy(b) - 46], [b + 26, gy(b + 26)]], '#8a5a34', 3); rock(360, 176, 1.1, '#a5857a', '#82645e'); rock(40, 276, 1.3, '#a5857a', '#82645e'); tree(-70, 262, 0.9, '#6f7a5a', '#566048'); }); },
    shul, shul2: shul, shul3: shul, shul4: shul,
    /** 出埃及：长长一队人走出来，上面有光 */
    exo({ now, p }) { const v = cam(p, now), u = p.x * 60 + now * 3; sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.4, () => { for (const [x, h] of [[-120, 120], [10, 84], [110, 56]]) { poly([[x - h, 212], [x, 212 - h], [x + h, 212]], '#c98a68'); poly([[x, 212 - h], [x + h, 212], [x + h * 0.3, 212]], '#a86f58'); } box(-1500, 210, 3400, 100, '#d0986c'); }); lens(v, 1, () => { flat(226, '#e0b27c'); S.above(290, 200, 1, now); poly([[-900, 256], [420, 228], [450, 228], [420, 256], [-900, 300]], '#efcb96'); for (let q = 0; q < 34; q++) { const x = -150 + ((q * 14.3 + u) % 480), y = 262 - (x + 150) * 0.058 + (q % 3) * 7; A.little(x, y, 1.15 - (x + 150) * 0.0007, ['#8a5a6a', '#5a8a94', '#b98a4a', '#7a8f5a', '#a5653f'][q % 5], { wrap: q % 3 ? '#e6dcc4' : null }); } S.sheep(20, 280, 0.7, now); S.sheep(66, 284, 0.7, now); S.donkey(150, 282, 0.7, now, { load: 1, go: 1 }); }); },
    desert({ now, p }) { const v = cam(p, now), u = p.x * 50 + now * 2.4; sky('dusk', v, now, { sun: [320, 130, 18], hills: ['#a8705e', '#8f5c54'], y: 196 }); lens(v, 0.6, () => { ridge(214, 20, '#b8785a', 0.012, 5); for (const x of [40, 150, 270, 400]) S.tent(x, 218, 0.36, 0.7); }); lens(v, 1, () => { flat(228, '#c98a62'); for (let n = 0; n < 5; n++) limb([[-400 + n * 220, 262 + (n % 2) * 14], [-320 + n * 220, 256 + (n % 2) * 14], [-230 + n * 220, 264 + (n % 2) * 14]], '#dba57a', 3); S.tent(320, 246, 0.95, 0.6); for (let q = 0; q < 14; q++) A.little(-60 + ((q * 23 + u) % 300), 252 + (q % 4) * 8, 1.3, ['#8a5a6a', '#5a8a94', '#b98a4a', '#7a8f5a'][q % 4], { wrap: q % 2 ? '#e6dcc4' : null, arm: q % 5 === 0 ? 0.7 : 0 }); person('moses', 236, 262, { h1: [20, -62], nod: 0.1 }); S.staff(256, 262, 98); rock(20, 286, 1.1, '#a8705a', '#86564a'); S.above(236, 190, 0.45, now); }); },
    david({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [310, 118, 18], hills: ['#8f7f9f', '#76708a'], y: 190 }); lens(v, 1, () => { poly([[-1600, 1100], [-1600, 250], [40, 240], [180, 218], [300, 226], [480, 250], [1900, 252], [1900, 1100]], '#8f9a62'); for (const [x, y, f] of [[70, 246, 1], [118, 254, 1], [318, 246, -1], [366, 256, -1], [34, 266, 1], [280, 266, 1]]) S.sheep(x, y, 0.85, now, '#f2ead9', f, x % 4 ? 1 : 0); S.above(206, 180, p.l * 0.8, now); person('davidboy', 206, 222, { nod: -0.16, h1: [22, -58] }); S.staff(228, 222, 92, 1); }); },
    /** 耶路撒冷：天暗下来，城外的山上空空的木头 */
    jeru({ now, p }) { const v = cam(p, now); A.skyline(v, now, 'dusk', 0.3, 90); lens(v, 1, () => { poly([[-1600, 1100], [-1600, 236], [120, 236], [220, 196], [300, 180], [380, 192], [480, 234], [1900, 238], [1900, 1100]], '#4f3a50'); A.risen(300, 190, 0.75, now, 74); A.crowd(-60, 170, 256, 12, now, { k: 1.25, time: 'dusk', face: 1, seed: 12, arms: 0.35, spread: 24 }); person('romanfar', 196, 226, { k: 0.5 }); }); lens(v, 1, () => glow(300, 120, 110, 0.18, '255,180,140')); },
    tomb, tomb2: tomb,
    /** 路上，人们看见他：只画光 */
    seen({ s, now, p }) { const v = cam(p, now), st = wk(s, now, 1, 4.8); sky('dusk', v, now, { sun: null, hills: ['#7a6488', '#66546f'], y: 192 }); lens(v, 0.6, () => { ridge(214, 14, '#8a6a66', 0.012, 3); for (const x of [10, 330, 470]) tree(x, 216, 0.6, '#5f6f54', '#4c5a44'); }); lens(v, 1, () => { flat(228, '#a87f68'); poly([[-900, 262], [500, 236], [900, 236], [900, 282], [-900, 300]], '#c99f7e'); const x = lerp(-20, 0, p.l); A.risen(206 + x, 256, p.l, now, 100); cast([['peter', 130 + x, 254, { step: st, nod: -0.04, h1: [18, -56] }], ['john', 84 + x, 260, { step: st }], ['thomas', 290 + x, 256, { face: -1, h1: [22, -56], h2: [18, -52] }], ['mary', 332 + x, 260, { face: -1, h1: [14, -58], h2: [12, -56] }], ['andrew', 372 + x, 254, { face: -1 }]]); }); },
    /** 会堂门口。m 0 围着他们 1 跟着走 */
    out({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, st = wk(s, now, m === 1), x = m ? -130 * p.x : 0; front(v, now); lens(v, 1, () => { if (m) { cast([['citizen', 330 + x, 246, { face: -1, step: st, h1: [28, -62] }], ['woman2', 292 + x, 252, { face: -1, step: st }], ['man', 372 + x, 252, { face: -1, step: st }], ['citizen2', 410 + x, 248, { face: -1, step: st }], ['barnabas', 236 + x, 250, { face: s > 3.4 ? 1 : -1, step: st, h1: s > 3.4 ? [28, -62] : null }], ['paul', 184 + x, 252, { face: -1, step: st, h1: [30, -64 + w3(now, 2) * 4] }]]); } else cast([['citizen', 118, 246, { h1: [30, -62 + w3(now, 2.4) * 3], h2: [26, -58] }], ['citywoman', 76, 250, {}], ['man', 38, 246, { h1: [26, -70] }], ['paul', 184, 252, { face: -1, h1: [24, -58] }], ['barnabas', 226, 250, { face: 1, h1: [26, -56] }], ['woman', 280, 252, { face: -1, h1: [20, -58], h2: [18, -56] }], ['elder', 318, 246, { face: -1 }], ['man2', 392, 224, { face: -1 }]]); }); },
    talk({ s, now, p }) { const v = cam(p, now); A.city(v, now, { time: 'dusk', temple: 0, lit: 0.8, stalls: 1, folk: 1 }); lens(v, 1, () => { cast([['citizen2', lerp(20, 104, p.x), 246, { step: wk(s, now), h1: [28, -62] }], ['citywoman', 152, 248, { face: -1, h1: [14, -58] }], ['citizen', 248, 246, { h1: [28, -70 + w3(now, 2.6) * 4] }], ['farmer2', 292, 250, { face: -1, nod: 0.05 }], ['woman', 334, 252, { face: -1, h1: [16, -88] }]]); jar(180, 250, 0.9); }); },
    /** 全城的人。m 0 人山人海 1 有人脸沉下来 2 打断他 */
    full({ now, p, B }) { const v = cam(p, now), m = B.p.m; front(v, now); lens(v, 1, () => { A.crowd(-900, 290, 226, 110, now, { k: 1.2, face: 1, seed: 5, spread: 14, arms: 0.05 }); A.crowd(-900, 284, 244, 80, now, { k: 1.5, face: 1, seed: 90, spread: 14, arms: 0.05 }); const w = w3(now, 4); cast([['shulhead', 318, 226, { k: 0.94, face: -1, nod: 0.05, h1: m === 2 ? [32, -80 + w * 4] : [16, -52], h2: m === 2 ? null : [12, -50] }], ['councillor2', 356, 222, { k: 0.94, face: -1, h1: [14, -50], h2: [10, -48], nod: 0.08 }], ['man', 396, 224, { k: 0.94, face: -1, h1: m === 2 ? [28, -90 - w * 4] : [14, -52], h2: m === 2 ? [20, -84] : [10, -50] }], ['councillor', 436, 226, { k: 0.94, face: -1, nod: 0.1, h1: m === 2 ? [32, -72 + w * 3] : null }]]); if (m === 2) { person('paul', 236, 250, { h1: [26, -58] }); person('barnabas', 190, 252, {}); } A.crowd(-900, m === 2 ? 140 : 262, 268, m === 2 ? 50 : 62, now, { k: 1.9, face: 1, seed: 44, spread: 26 }); }); },
    /** 门口：里面的人、两个人、门外的外族人。m 0 说话 1 转过身 2 欢呼 */
    door({ now, p, B }) { const v = cam(p, now), m = B.p.m, w = w3(now, 5); front(v, now); lens(v, 1, () => { cast([['shulhead', 340, 224, { k: 0.94, face: m ? 1 : -1, h1: m ? null : [14, -50] }], ['councillor2', 380, 222, { k: 0.94, face: m === 0 ? -1 : 1 }], ['councillor', 424, 224, { k: 0.94, face: m ? 1 : -1 }], ['barnabas', 212, 250, { face: m ? -1 : 1, h1: m ? [32, -66] : [24, -56], h2: m ? [18, -52] : null }], ['paul', 260, 252, { face: m ? -1 : 1, h1: m ? [36, -76] : [32, -66 + w3(now, 2) * 4], h2: m ? [22, -60] : null }]]); const a = m === 2; cast([['citizen', 128, 248, { h1: a ? [14, -112 + w * 4] : [16, -58], h2: a ? [-8, -110 - w * 4] : null }], ['citywoman', 90, 252, { h1: a ? [18, -106 - w * 4] : [12, -60], h2: a ? null : [10, -58] }], ['farmer2', 48, 248, { nod: a ? -0.1 : 0, h1: a ? [12, -114 + w * 4] : null, h2: a ? [-10, -108] : null }], ['citizen2', 8, 252, { h1: a ? [20, -108 - w * 3] : null }], ['child', 72, 262, { k: 0.62, h1: a ? [10, -112 + w * 6] : null, h2: a ? [-8, -112 - w * 6] : null }]]); A.crowd(-560, -20, 244, 18, now, { k: 1.8, face: 1, arms: a ? 0.8 : 0, seed: 33, spread: 26 }); }); },
    /** 话从城门传到山谷里的村子：灯一处处亮起来 */
    valley({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a6f96', '#66648a'], y: 150 }); lens(v, 1, () => { poly([[-1600, 1100], [-1600, 170], [-300, 150], [60, 176], [260, 150], [500, 172], [1900, 150], [1900, 1100]], '#5f6a6a'); poly([[-1600, 1100], [-1600, 220], [0, 206], [200, 226], [420, 204], [1900, 214], [1900, 1100]], '#6f7a62'); const V = [[90, 262, 1], [190, 236, 0.8], [40, 214, 0.7], [292, 250, 0.85], [350, 214, 0.65], [230, 196, 0.55], [120, 186, 0.5], [400, 184, 0.45], [-60, 240, 0.8], [470, 244, 0.8]]; limb([[90, 262], [190, 238], [292, 252], [350, 216], [230, 198], [120, 188], [40, 214]], '#a89a7a', 3); limb([[350, 216], [400, 186]], '#a89a7a', 2.4); V.forEach(([x, y, k], n) => { const on = ramp(p.t * 1.2, n * 0.1, n * 0.1 + 0.16); for (let q = 0; q < 4; q++) { const X = x - 34 * k + q * 20 * k, h = (15 + RN[n * 4 + q] * 11) * k; A.block(X, y + (q % 2) * 5, 18 * k, h, { time: 'dusk', lit: on, seed: n + q }); } if (on > 0.05) { glow(x, y - 8, 44 * k, 0.8 * on, '255,206,130'); } }); cast([['citizen', 150, 286, { k: 0.5, step: now * 5 }], ['citywoman', 176, 288, { k: 0.5, step: now * 5 + 1 }]]); }); },
    /** 大户人家的廊下：反对的人来说话 */
    plot({ now, p }) { const v = cam(p, now), w = w3(now, 2.2); A.audience(v, now, { night: 0.45, chair: false }); lens(v, 1, () => { box(238, 186, 190, 28, '#a3473f', 5); box(232, 206, 202, 12, '#8a5a34', 2); cast([['lady', 268, 216, { face: -1, sit: 1, seat: 28, h1: [16, -40] }], ['lady2', 326, 216, { face: -1, sit: 1, seat: 28, nod: 0.08 }], ['citizen', 398, 216, { face: -1, h1: [14, -52] }], ['shulhead', 160, 246, { lean: 0.16, h1: [34, -66 + w * 4], h2: [26, -56 - w * 3] }], ['councillor2', 112, 248, { h1: [20, -58] }], ['man', 66, 246, {}]]); }); },
    /** 城门：被赶出来 */
    gate({ s, now, p }) { const v = cam(p, now), st = wk(s, now); sky('day', v, now, { sun: [330, 16, 15], hills: ['#a59ab0', '#93957e'], y: 186 }); lens(v, 1, () => { box(-1600, 60, 1720, 180, '#cdb28a'); for (let n = -34; n < 3; n++) box(n * 42 - 6, 46, 26, 18, '#cdb28a'); for (let r = 0; r < 7; r++) for (let n = -14; n < 3; n++) box(n * 56 + (r % 2) * 26 - 40, 70 + r * 24, 46, 18, '#c0a47c', 2); box(-60, 10, 180, 230, '#d9c09a'); for (let n = 0; n < 5; n++) box(-60 + n * 38, -6, 24, 18, '#d9c09a'); box(-8, 96, 84, 144, '#a8875f', 40); box(0, 106, 68, 134, '#5a4438', 34); flat(236, '#d3b98a'); poly([[0, 238], [68, 238], [900, 262], [900, 296], [0, 270]], '#e8d5a8'); const x = lerp(80, 262, p.x); cast([['shulhead', 22, 246, { h1: [36, -80], lean: 0.06 }], ['citizen', 62, 250, { h1: [34, -84 + w3(now, 4) * 3] }], ['tguard2', 100, 252, { h1: [32, -58], h2: [28, -50] }]]); bag(x + 48, 198); person('paul', x + 60, 254, { step: st }); person('barnabas', x, 252, { step: st }); tree(440, 240, 1.2, '#7a9060', '#61764a'); }); },
    /** 近看：跺脚，尘土掉下来 */
    dust({ now, p }) { const v = cam(p, now); sky('day', v, now, { hills: ['#a59ab0', '#93957e'], y: 150 }); lens(v, 0.5, () => { box(-300, 110, 260, 80, '#c9ae86'); for (let n = 0; n < 7; n++) box(-300 + n * 38, 98, 22, 14, '#c9ae86'); box(-120, 80, 60, 110, '#d3b98f'); }); lens(v, 1, () => { flat(186, '#d3b98a'); poly([[-900, 210], [1300, 200], [1300, 268], [-900, 290]], '#e8d5a8'); const k = 1.75, t = now * 5, up = Math.max(0, Math.sin(t)); person('barnabas', 300, 244, { k, face: -1, nod: 0.25 }); person('paul', 150, 250, { k, face: 1, nod: 0.3, step: null }); limb([[166, 222], [182, 240 - up * 14]], LOOKS.paul.skin, 11); limb([[182, 243 - up * 14], [198, 245 - up * 16]], LOOKS.paul.skin, 9); limb([[181, 247 - up * 13], [200, 249 - up * 15]], '#6b4030', 3.4); limb([[158, 196], [167, 222]], LOOKS.paul.cloth, 19); for (let n = 0; n < 26; n++) { const u = (((now * 0.7 + RN[n]) % 1) + 1) % 1, side = n % 2 ? 170 : 300; oval(side + (RN[n + 30] - 0.5) * 90 * (0.4 + u), 254 - Math.sin(u * Math.PI) * (12 + RN[n + 60] * 26), 3 + u * 6, 2 + u * 3.4, `rgba(190,150,104,${0.55 * (1 - u) * p.d})`); } for (let n = 0; n < 5; n++) rock(20 + n * 88, 276 + (n % 2) * 6, 0.25); }); },
    joy({ now, p }) { const v = cam(p, now), w = w3(now, 2.4); antioch(v, now, 1); lens(v, 1, () => { glow(200, 170, 190, 0.5, '255,214,140'); cast([['citizen', 86, 246, { h1: [26, -88 + w * 5], h2: [-10, -100] }], ['citywoman', 134, 252, { face: 1, h1: [30, -64], h2: [26, -58] }], ['farmer2', 184, 246, { face: -1, h1: [30, -66], h2: [22, -92 - w * 4] }], ['woman2', 240, 252, { h1: [20, -96 + w * 5], h2: [10, -98] }], ['citizen2', 290, 246, { face: -1, h1: [30, -80 - w * 4] }], ['child', 212, 264, { k: 0.62, h1: [8, -112 + w * 8], h2: [-8, -112 - w * 8] }], ['man2', 340, 250, { face: -1, h1: [18, -60] }]]); A.table(206, 286, 120); A.loaf(184, 264, 0.8); A.loaf(216, 264, 0.8); oil(242, 263, 0.9, now); }); },
    road({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, x = m ? 330 : lerp(60, 240, p.x), st = m ? null : wk(s, now, 1, 5.2); sky('dusk', v, now, { sun: [80, 126, 15], hills: ['#8a6f92', '#75607a'], y: 192 }); lens(v, 0.55, () => { box(300, 176, 150, 40, '#a5806e'); for (let n = 0; n < 5; n++) box(304 + n * 30, 160 - RN[n] * 20, 24, 50, '#b8907a'); for (let n = 0; n < 9; n++) box(296 + n * 18, 168, 11, 10, '#a5806e'); }); lens(v, 1, () => { flat(226, '#b58d6c'); poly([[-900, 254], [330, 228], [380, 228], [330, 262], [-900, 300]], '#d9b48c'); person('barnabas', x - 58, 250, { step: st }); person('paul', x, 252, { step: st }); limb([[x + 18, 204], [x + 18, 252]], '#8a5a34', 3); tree(-60, 236, 1, '#6f7a5a', '#566048'); A.pebbles(130, 262, 190, 14, '#b3a08e', 4); A.pebbles(120, 274, 130, 7, '#9a8a78', 60); bush(40, 256, 0.8, '#7f8458'); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
