// 《列王纪上》第 10 章，「讲成故事」的写法：示巴女王不信商人的话，自己走远路来问；难题问完了，她喘不过气来。她走了以后，金子、船、马还一直来。
// 人物 solomon、sheba 在 bible-stage.js 的 FOLK，大殿、圣殿、城门、屋顶在 kings-stage.js（带 david-stage 的零件）。p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { COURT, KINGS_FOLK, kingsStage } from './kings-stage.js';

const ASK = { cx: 200, cy: 140, z: 0.95, qx: -60, say: 0, nod: 0, bow: 0, light: 0, gift: 0 };
const START = {
  sheba: { cx: 200, cy: 140, z: 0.9, tell: 0, up: 0, more: 0 }, tale: { cx: 200, cy: 150, z: 1.25 }, passing: { cx: 200, cy: 150, z: 1.05 }, balcony: { cx: 200, cy: 130, z: 0.95, turn: 0 },
  load: { cx: 200, cy: 150, z: 1.15, up: 0 }, desert: { cx: 200, cy: 140, z: 0.85, night: 0 }, ridge: { cx: 160, cy: 130, z: 1.4, x: -120 },
  ask: ASK, askLate: { ...ASK, qx: 146, light: 1 }, askDone: { ...ASK, qx: 146, light: 2 },
  forest: { cx: 200, cy: 150, z: 1.3, x: 40 }, table: { cx: 200, cy: 140, z: 0.85 }, temple: { cx: 200, cy: 130, z: 1.35, w: 0 }, breath: { cx: 200, cy: 150, z: 1.2 },
  answer: { ...ASK, qx: 146 }, answerB: { ...ASK, qx: 146, cx: 180, z: 1.3 }, chair: { ...ASK, qx: 146, cx: 240, z: 1.2 },
  gifts: { cx: 200, cy: 160, z: 1.0, open: 0 }, harp: { cx: 200, cy: 150, z: 1.3 }, back: { cx: 160, cy: 160, z: 1.3, x: -30 }, look: { cx: 220, cy: 130, z: 1, x: 150 },
  gold: { cx: 200, cy: 150, z: 1.4, more: 0 }, shields: { cx: 100, cy: 130, z: 1.3 }, lions: { cx: 240, cy: 200, z: 2.4, w: 0 }, cup: { cx: 200, cy: 150, z: 1.15, off: 0, x: 0 },
  sea: { cx: 200, cy: 130, z: 0.95, sail: 0 }, quay: { cx: 200, cy: 150, z: 1.05, fan: 0 },
  crowd: { cx: 240, cy: 150, z: 1.2 }, bring: { cx: 200, cy: 150, z: 1.2 }, hear: { cx: 220, cy: 150, z: 1.2 },
  cars: { cx: 200, cy: 150, z: 0.95 }, silver: { cx: 200, cy: 190, z: 1.4 }, herd: { cx: 200, cy: 150, z: 1.0 }, egypt: { cx: 200, cy: 130, z: 0.95 }, hooves: { cx: 200, cy: 170, z: 1.3 },
  roof: { cx: 220, cy: 140, z: 0.95, dark: 0, x: 200 }, roofDusk: { cx: 220, cy: 140, z: 1.1, dark: 1, x: 200 },
};
export const BEATS = chain(START, [
  ['一个走远路的商人讲完了', 'sheba', 7, { cx: 190, cy: 146, z: 1.12, tell: 1 }],
  ['北边很远的地方有一座城', 'tale', 7, { z: 0.95, cy: 136 }],
  ['女王听过很多商人讲话', 'sheba', 7, { cx: 284, cy: 142, z: 1.9 }],
  ['商队一支接一支回来', 'passing', 8, { cx: 220, cy: 140, z: 0.9 }],
  ['不信，又放不下', 'balcony', 6, { cx: 214, cy: 146, z: 1.4 }],
  ['她决定自己去', 'balcony', 7, { cx: 186, cy: 154, z: 2.1, turn: 1 }],
  ['骆驼一头接一头站起来', 'load', 7, { up: 1, cx: 200, cy: 146, z: 0.95 }],
  ['白天沙子烫脚', 'desert', 9, { night: 1, z: 1.15, cx: 124, cy: 152 }],
  ['翻过最后一道山坡', 'ridge', 7, { x: 96, cx: 200, cy: 140, z: 1.05 }],
  ['大厅里站满了人', 'ask', 7, { qx: 146, cx: 190, cy: 140, z: 0.98 }],
  ['她先不提礼物', 'ask', 7, { say: 1, cx: 154, cy: 164, z: 2 }],
  ['所罗门听完，想了想', 'ask', 7, { say: 0, nod: 1, cx: 306, cy: 142, z: 2.1 }],
  ['第三个也是', 'ask', 7, { say: 1, nod: 0, cx: 222, cy: 156, z: 1.45 }],
  ['窗外的光从这面墙', 'askLate', 8, { light: 2, cx: 200, cy: 132, z: 0.9, say: 1 }],
  ['再也没有难题了', 'askDone', 6, { cx: 150, cy: 158, z: 2.5 }],
  ['她看他造的宫殿', 'forest', 8, { x: 190, cx: 190, cy: 130, z: 0.9 }],
  ['她看他的饭桌', 'table', 8, { cx: 210, cy: 156, z: 1.15 }],
  ['有多难，她知道', 'table', 7, { cx: 74, cy: 160, z: 2 }],
  ['看见他往耶和华的殿走去', 'temple', 8, { w: 1, cx: 170, cy: 116, z: 1 }],
  ['惊讶得喘不过气来', 'breath', 7, { cx: 196, cy: 142, z: 2.1 }],
  ['女王回到所罗门面前', 'answer', 6, { cx: 214, cy: 150, z: 1.25 }],
  ['满屋子的人都听着', 'answer', 7, { say: 1, cx: 128, cy: 156, z: 1.7 }],
  ['只有这一回，他们讲小了', 'tale', 6, { z: 0.72, cy: 120 }],
  ['她转头去看站在王旁边', 'answerB', 7, { say: 1, cx: 88, cy: 160, z: 1.6 }],
  ['然后她转向王座', 'answerB', 7, { say: 2, cx: 160, cy: 142, z: 2 }],
  ['大厅里很静', 'chair', 8, { cx: 330, cy: 158, z: 1.9 }],
  ['叫人把箱子抬进来', 'gifts', 7, { cx: 200, cy: 164, z: 1.2 }],
  ['装香料的罐子一打开', 'gifts', 8, { open: 1, cx: 240, cy: 172, z: 1.75 }],
  ['给唱歌的人做了琴', 'harp', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['另外又添了礼物', 'back', 6, { x: 40, cx: 180, cy: 160, z: 1.25 }],
  ['骆驼又一头接一头站起来', 'back', 8, { x: 520, cx: 220, cy: 146, z: 0.95 }],
  ['走到山坡上，她想', 'look', 8, { cx: 176, cy: 146, z: 1.7 }],
  ['女王走了，金子还在来', 'gold', 8, { more: 1, cx: 200, cy: 134, z: 0.95 }],
  ['叫人锤成盾牌', 'shields', 7, { cx: 90, cy: 170, z: 1.6 }],
  ['它们就在那里发亮', 'shields', 6, { cx: 280, cy: 124, z: 0.95 }],
  ['象牙的大宝座', 'lions', 8, { cx: 290, cy: 134, z: 1.12 }],
  ['十二只狮子，一层一层', 'lions', 8, { w: 1, cx: 214, cy: 178, z: 1.9 }],
  ['有个仆人端上来一只银的', 'cup', 7, { x: 1, cx: 200, cy: 158, z: 1.6 }],
  ['银子算不了什么', 'cup', 6, { off: 1, cx: 146, cy: 160, z: 1.9 }],
  ['每过三年', 'sea', 8, { sail: 1, cx: 206, cy: 150, z: 1.12 }],
  ['一只猴子跳上箱子', 'quay', 8, { fan: 1, cx: 214, cy: 178, z: 1.85 }],
  ['排到了城门外面', 'crowd', 8, { cx: 180, cy: 146, z: 0.88 }],
  ['没有人空着手来', 'bring', 8, { cx: 200, cy: 164, z: 1.55 }],
  ['所罗门坐在狮子上面', 'hear', 7, { cx: 300, cy: 132, z: 1.75 }],
  ['后来他要马', 'cars', 8, { cx: 220, cy: 156, z: 1.1 }],
  ['一块银子掉在路边', 'silver', 7, { cx: 194, cy: 206, z: 1.75 }],
  ['马是王的商人从埃及买来的', 'egypt', 8, { cx: 200, cy: 150, z: 1.15 }],
  ['马群进城那天', 'hooves', 8, { cx: 210, cy: 162, z: 1.05 }],
  ['所罗门站在宫顶上往下看', 'roof', 7, { cx: 206, cy: 152, z: 1.6 }],
  ['唱的是外国话', 'roofDusk', 7, { cx: 270, cy: 142, z: 1.2 }],
  ['朝那边走过去', 'roofDusk', 7, { x: 330, cx: 316, cy: 150, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K;
  const Q = (b, m) => ({ ...FOLK[b], ...m });
  const MORE = { ...KINGS_FOLK, sheba: Q('sheba', { far: '#573320' }), trader: Q('man', { skin: '#a56b45', far: '#64402a', cloth: '#5f8a7a', top: '#5f8a7a', shade: '#48695d', sash: '#d9a24a', turban: '#e6d3a0' }), shebaman: Q('servant', { skin: '#6f4329', far: '#573320', cloth: '#e9d3a0', top: '#e9d3a0', shade: '#c4ab78', sash: '#7a2f5a', turban: '#b8433a' }), maid: Q('woman', { skin: '#a26a44', far: '#5c3723', cloth: '#b5567a', top: '#b5567a', shade: '#8f4060', sash: '#f4cf7d', wrap: '#e8b0c0', band: '#8f4060' }), singer: Q('man2', { cloth: '#d9cdb0', top: '#d9cdb0', shade: '#b3a686', sash: '#3f6f9f', wrap: '#7fa0c0', band: '#d9cdb0' }), pourer: Q('servant', { cloth: '#f1ead8', top: '#f1ead8', shade: '#cfc6ae', sash: '#7a4fa0', gown: 1 }) };
  const S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, cam, person, camel, jar } = S;
  const GOLD = '#f0b451';
  const goes = (B, p, k) => Math.abs(B.p[k] - p[k]) > 2, cyc = (x) => ((x % 1) + 1) % 1;
  const scene = (paint, act) => (q) => { const v = cam(q.p, q.now); paint(v, q.now, q.p, q); lens(v, 1, () => act({ ...q, v })); };
  /** 一只箱子，盖子开着；里面 gold 金子 / gem 宝石 */
  const chest = (x, y, k = 1, open = 1, gem = 0) => put(x, y, k, () => { if (open > 0.1) { poly([[-26, -26], [26, -26], [30, -26 - 20 * open], [-22, -26 - 20 * open]], '#6d3f27'); glow(0, -30, 46, 0.6 * open); for (let n = 0; n < 9; n++) oval(-20 + n * 5, -27 - (n % 3) * 3, 5, 4, gem ? ['#c2413c', '#3f8f8a', '#f0b451', '#5f6fc0'][n % 4] : n % 2 ? '#ffdf95' : GOLD); } else box(-28, -33, 56, 9, '#7a4a2c', 3); box(-26, -26, 52, 26, '#8f5634', 2); for (const u of [-20, 14]) box(u, -26, 6, 26, '#c98a2c'); box(-4, -20, 8, 9, GOLD, 1); });
  const shield = (x, y, r, lit = 1) => { oval(x, y, r * 0.8, r, '#c98a2c'); oval(x, y, r * 0.66, r * 0.86, lit ? '#f0b451' : '#c9993f'); limb([[x, y - r * 0.82], [x, y + r * 0.82]], '#c98a2c', r * 0.13); for (const e of [-0.36, 0.36]) limb([[x - r * 0.52, y + r * e], [x + r * 0.52, y + r * e]], '#c98a2c', r * 0.1); limb([[x - r * 0.44, y - r * 0.1], [x - r * 0.3, y - r * 0.56]], '#ffe9b4', r * 0.12); };
  /** 大厅里站着的人：左边一排 */
  const crowd = [['courtier', 24, 0.96], ['courtier2', -12, 0.98], ['kguard', -52, 1], ['courtier', -96, 0.95], ['courtier2', -138, 0.97]];
  /** 大殿；先铺一层底色，近景时远处那一层的下沿才不会露出空的 */
  const court = (v, now, o = {}) => { const t = G.tone(o.time ?? 'day'); wash([t('#5a3324'), t('#a8734a'), t('#a8734a')]); G.court(v, now, o); };
  /** 一开始的朴素宝座（狮子宝座后来才造） */
  const plain = (v, now, time = 'day') => { court(v, now, { time, throne: 0 }); lens(v, 1, () => { const t = G.tone(time); poly([[272, 24], [396, 24], [392, 172], [276, 172]], t('#6a3f7a')); for (let n = 0; n < 7; n++) limb([[282 + n * 17, 26], [283 + n * 16.8, 170]], t('#543062'), 3); limb([[276, 172], [392, 172]], t(GOLD), 3); box(266, 229, 150, 11, t('#d0b98e'), 1); box(280, 218, 136, 12, t('#e6d6b4'), 1); limb([[280, 218], [416, 218]], t(GOLD), 2); G.throne(326, 218, t); }); };
  const king = (o = {}) => person('solomon', 326, 218, { face: -1, sit: 1, seat: 32, ...o });

  const audience = (mode) => ({ s, now, p, B }) => {
    const v = cam(p, now), late = p.light > 1.4; plain(v, now, late ? 'dusk' : 'day');
    lens(v, 1, () => {
      if (p.light < 1.45) { const lx = lerp(20, 330, cl(p.light / 1.5)); poly([[lx, 24], [lx + 44, 24], [lx + 96, 238], [lx + 30, 238]], 'rgba(255,238,180,.20)'); }
      for (const [w, x, k] of crowd) person(w, x, 238, { k, breath: Math.sin(now + x) * 0.4, h1: [12, -43] }); person('kguard', 440, 238, { face: -1, k: 1 });
      person('maid', p.qx - 48, 244, { k: 0.98, step: goes(B, p, 'qx') ? now * 5 : null, h1: [16, -46] });
      king({ nod: 0.05 + 0.13 * p.nod, h1: p.nod > 0.4 ? [lerp(17, 14, p.nod), lerp(-43, -66, p.nod)] : [20, -42], breath: Math.sin(now * 1.1) * 0.4 });
      const talk = p.say > 0.5 && p.say < 1.5, up = cl(p.say - 1);
      person('sheba', p.qx, 246, { k: 1.06, face: mode === 'side' && p.say < 1.5 && s > 1 ? -1 : 1, step: goes(B, p, 'qx') ? now * 5 : null, nod: -0.05 - 0.2 * up, h1: up > 0.1 ? [lerp(26, 24, up), lerp(-54, -74, up)] : talk ? [28, -56 + Math.sin(now * 2.6) * 4] : [12, -44], h2: up > 0.1 ? [18, lerp(-46, -70, up)] : null, breath: Math.sin(now * 1.4) * 0.5 });
    });
  };
  /** 示巴的王宫：暖色厚墙、阶梯形的花边、看得见棕榈的大窗 */
  const palace = (v, now) => { wash(['#5f2f3c', '#9a4f3f', '#d08a52'], -120, 230); lens(v, 0.7, () => { for (const x of [-420, -200, 20, 236, 460, 690]) { box(x - 6, 40, 92, 122, '#7a3a34', 3); box(x, 46, 80, 116, '#f3c583'); oval(x + 56, 82, 12, 12, '#fbe7b0'); poly([[x, 162], [x, 138], [x + 30, 126], [x + 56, 138], [x + 80, 130], [x + 80, 162]], '#c98a5a'); S.palm(x + 16, 164, 0.62, now); } }); lens(v, 1, () => { box(-1600, -900, 3600, 912, '#4a2430'); for (let n = -14; n < 22; n++) poly([[n * 34, 12], [n * 34, 22], [n * 34 + 8, 22], [n * 34 + 8, 30], [n * 34 + 26, 30], [n * 34 + 26, 22], [n * 34 + 34, 22], [n * 34 + 34, 12]], n % 2 ? '#d9a24a' : '#b8733a'); for (const x of [-160, 126, 412, 640]) { box(x - 10, 26, 20, 212, '#e8cfa0'); box(x + 3, 26, 7, 212, '#c4a672'); box(x - 15, 26, 30, 9, '#d9a24a', 1); box(x - 15, 228, 30, 10, '#c4a672', 1); } box(-1600, 236, 3600, 1100, '#a8684a'); box(-1600, 236, 3600, 3, '#6d3a30'); for (let n = -16; n < 24; n++) limb([[n * 60, 239], [(n * 60 - 200) * 1.8 + 200, 360]], '#8f543c', 1.3); limb([[-1600, 268], [2000, 268]], '#8f543c', 1.3); }); };
  /** 冒烟的香炉 */
  const censer = (x, y, now) => { limb([[x - 8, y], [x, y - 34], [x + 8, y]], '#b8743a', 3); poly([[x - 11, y - 44], [x + 11, y - 44], [x + 6, y - 32], [x - 6, y - 32]], '#d9963f'); for (let n = 0; n < 5; n++) { const u = cyc(n / 5 + now * 0.09); oval(x + Math.sin(now * 0.7 + u * 6) * 7, y - 48 - u * 90, 3 + u * 9, 3 + u * 7, `rgba(250,236,214,${0.34 * (1 - u)})`); } };
  const sand = (v, now, time) => { S.sky(time, v, now, { sun: time === 'night' ? [110, 34, 11] : [300, 40, 16], hills: time === 'night' ? ['#3a3a68', '#2f2f58'] : ['#d9ae78', '#cf9c62'], y: 206 }); lens(v, 0.75, () => S.ridge(222, 20, time === 'night' ? '#46406a' : '#d9a86a', 0.01, 3)); lens(v, 1, () => { S.flat(236, time === 'night' ? '#58507c' : '#e4bb7c'); for (let n = 0; n < 24; n++) limb([[-500 + n * 62, 246 + (n % 4) * 12], [-470 + n * 62, 243 + (n % 4) * 12]], time === 'night' ? '#4a4270' : '#cfa062', 2); }); };
  /** 骑骆驼的女王：上面撑一把伞盖 */
  const queenCamel = (x, y, k, now, go, face = 1, who = 'sheba') => { camel(x, y, k, now, { load: 1, go, face }); person(who, x - 2 * face * k, y - 78 * k, { k: 0.8 * k, face, sit: 1, seat: 9, h1: [20, -22], breath: Math.sin(now * 2) * 0.6 }); };
  const jewelCity = (x, y, k, time, big = 1) => put(x, y, k, () => { const t = G.tone(time); poly([[-170, 40], [-140, 0], [150, -10], [190, 40]], t('#a89468')); for (let n = 0; n < 24; n++) G.block(-128 + (n % 12) * 23, 6 + Math.floor(n / 12) * 16, 0.52, { t, lit: time !== 'day' && n % 3 === 0 ? 1 : 0, c: ['#e0caa0', '#d3b98a'][n % 2] }); box(-150, 20, 310, 24, t('#dcc59a')); G.merlons(-150, 160, 20, 0.6, t('#dcc59a')); box(20, -62 * big, 44, 62 * big + 4, t('#efe0bd')); box(16, -66 * big, 52, 6, t(GOLD)); box(34, -40 * big, 16, 42 * big, t('#c98a2c')); box(-76, -26, 66, 28, t('#e0caa0')); for (let n = 0; n < 6; n++) box(-72 + n * 11, -22, 4, 24, t('#8f5634')); });
  const horse = (x, y, k, now, c, d, o = 0, face = 1, run = 1) => put(x, y - (run ? Math.abs(Math.sin(now * 6 + o)) * 4 : 0), k, () => { const leg = (u, q, ph) => { const a = run ? Math.sin(now * 12 + ph + o) * 0.7 : 0, kx = u + Math.sin(a) * 17, ky = -35 + Math.cos(a) * 17; limb([[u, -38], [kx, ky], [kx + Math.sin(a - 0.3 * run) * 16, Math.min(-1, ky + 17)]], q, 5.6); }; leg(-23, d, 0.6); leg(20, d, 3.4); limb([[-31, -48], [-45, run ? -50 : -36], [-53, run ? -42 : -18]], '#2f1f22', 6); oval(0, -44, 34, 13.5, c); poly([[14, -54], [36, -80], [47, -74], [33, -37]], c); limb([[40, -77], [57, -64]], c, 11.5); poly([[36, -84], [40, -94], [44, -82]], c); poly([[13, -55], [32, -84], [39, -85], [27, -60]], '#2f1f22'); leg(-18, c, 2.2); leg(26, c, 5); }, 0, face);
  const HORSES = [['#8a5438', '#6c3f2b'], ['#e9dfcf', '#c4b8a4'], ['#5a3a30', '#402822'], ['#b5743f', '#8f5830'], ['#a89a8c', '#83776b']];
  const CROWD = ['man', 'elder', 'man2', 'trader', 'woman2', 'courtier2', 'woman', 'shebaman'];
  const gift = (n, x, y) => { const k = n % 5; if (k === 0) chest(x, y + 14, 0.42, 0.7); else if (k === 1) jar(x, y + 10, 0.72, '#d9dfe4'); else if (k === 2) { box(x - 13, y - 5, 26, 7, '#a8433a', 2); box(x - 12, y - 11, 24, 7, '#3f7f9a', 2); box(x - 11, y - 17, 22, 7, '#d9a24a', 2); } else if (k === 3) { limb([[x - 2, y + 22], [x + 6, y - 46]], '#8a5a34', 3); poly([[x + 2, y - 44], [x + 7, y - 62], [x + 11, y - 44]], '#dfe6ea'); } else jar(x, y + 8, 0.66, '#c2713f'); };
  const songs = (x, y, now) => { for (let n = 0; n < 5; n++) { const u = cyc(n / 5 + now * 0.12); oval(x + u * 70 + Math.sin(u * 7 + n) * 6, y - u * 60, 2.6 * (1 - u) + 0.6, 2.6 * (1 - u) + 0.6, `rgba(255,226,160,${0.8 * (1 - u)})`); } };

  return {
    /** 示巴的王宫：女王坐着，商人站在前面比划 */
    sheba: scene((v, now) => palace(v, now), ({ now, p }) => {
      poly([[20, 246], [330, 246], [350, 262], [0, 262]], '#7a2f5a'); limb([[8, 254], [340, 254]], GOLD, 2); censer(214, 240, now);
      box(264, 204, 100, 34, '#8f4a34', 4); box(256, 196, 112, 12, '#d08a2f', 5); box(352, 150, 16, 88, '#8f4a34', 6); oval(350, 180, 9, 16, '#e0b060'); person('maid', 398, 240, { face: -1, k: 0.98, h1: [14, -48] });
      person('sheba', 306, 238, { face: -1, sit: 1, seat: 42, k: 1.06, nod: 0.03, h1: [16, -78], h2: [20, -50], breath: Math.sin(now * 1.2) * 0.5 });
      person('trader', 128, 242, { k: 1.03, lean: 0.06, h1: [30 + Math.sin(now * 1.8) * 5, -64 + Math.sin(now * 2.3) * 7], h2: [20, -58 - Math.sin(now * 2.1) * 6] }); put(82, 244, 1, () => { oval(0, -12, 17, 13, '#8a5a3a'); limb([[-6, -24], [4, -25]], '#d9b060', 3); }); person('shebaman', 40, 240, { h1: [14, -46] });
    }),
    /** 商人嘴里的那座城：夜空下亮着 */
    tale({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#6a4670', '#543a62'], y: 206 }); lens(v, 0.8, () => { glow(200, 130, 210, 0.75); jewelCity(200, 196, 1.12, 'day', 1.5); }); lens(v, 1, () => { S.flat(246, '#4a3450'); for (let n = 0; n < 6; n++) camel(-60 + n * 62 + ((now * 5) % 62), 262, 0.26, now, { load: 1, go: 1, c: '#2f2238', d: '#251a2e' }); }); },
    /** 商队一支一支从宫门前过 */
    passing: scene((v, now) => { S.sky('day', v, now, { sun: [330, 44, 15], hills: ['#c99a76', '#b98660'], y: 200 }); lens(v, 0.7, () => { for (let n = -5; n < 10; n++) S.house(n * 78, 216, 1 + (((n % 3) + 3) % 3) * 0.12, 0, '#d99a6a', '#b87a4e'); for (const x of [-130, 60, 300, 470]) S.palm(x, 218, 1.05, now); }); lens(v, 1, () => S.flat(230, '#e0b27a')); }, ({ now }) => {
      for (let n = 0; n < 5; n++) { const x = cyc((now * 26 + n * 170) / 850) * 850 - 220; camel(x, 246, 0.92, now + n, { load: 1, go: 1, c: n % 2 ? '#c99a62' : '#b98852' }); person(n % 2 ? 'trader' : 'shebaman', x + 74, 250, { k: 0.95, step: now * 5 + n, h1: [22, -52 + Math.sin(now * 3 + n) * 6] }); }
    }),
    /** 露台上，黄昏；她往北看，手里拨着一颗棋子大的石子 */
    balcony: scene((v, now) => { S.sky('dusk', v, now, { sun: [330, 150, 20], hills: ['#8a4f62', '#6f3f58'], y: 196 }); lens(v, 0.6, () => { for (let n = -5; n < 10; n++) S.house(n * 62 + 10, 218, 0.7, n % 3 === 0 ? 1 : 0, '#a8645a', '#844a4c'); for (const x of [30, 380]) S.palm(x, 220, 0.9, now); }); lens(v, 1, () => { box(-1600, 236, 3600, 1100, '#9a5a4c'); box(-1600, 206, 3600, 32, '#b8705a'); box(-1600, 200, 3600, 8, '#e0a070', 1); for (let n = -14; n < 24; n++) poly([[n * 40 + 12, 232], [n * 40 + 20, 214], [n * 40 + 28, 232]], '#8f4f48'); }); }, ({ s, now, p }) => {
      const pace = p.turn < 0.5 ? Math.sin(now * 0.5) * 16 : 0; person('sheba', 196 + pace, 244, { k: 1.08, face: p.turn < 0.5 ? (Math.cos(now * 0.5) > 0 ? 1 : -1) : 1, step: p.turn < 0.5 ? now * 3 : null, nod: lerp(0.12, -0.08, p.turn), h1: p.turn > 0.5 ? [30, -60] : [12, -68], breath: Math.sin(now * 1.3) * 0.5 }); person('maid', 120, 242, { k: 0.97, h1: [14, -46] });
    }),
    /** 装货：骆驼跪着，一头一头站起来 */
    load: scene((v, now) => { S.sky('dawn', v, now, { sun: [330, 132, 18], hills: ['#c08a82', '#a87068'], y: 200 }); lens(v, 0.7, () => { for (let n = -5; n < 10; n++) S.house(n * 80 + 20, 216, 1.05, 0, '#d9936a', '#b8744e'); for (const x of [-40, 210, 420]) S.palm(x, 220, 1.05, now); }); lens(v, 1, () => S.flat(230, '#dca872')); }, ({ now, p }) => {
      for (let n = 0; n < 4; n++) { const u = cl(p.up * 2.2 - n * 0.38), x = -6 + n * 122; g.save(); g.beginPath(); g.rect(x - 90, -200, 200, 446); g.clip(); camel(x, 244 + lerp(40, 0, u), 1, now, { load: 1 }); g.restore(); if (u < 0.98) { limb([[x - 24, 241], [x - 2, 243]], '#a87c48', 7); limb([[x + 16, 241], [x + 38, 243]], '#c99a62', 7); } person(n % 2 ? 'shebaman' : 'trader', x + 58, 250, { face: -1, k: 0.96, lean: 0.12 * (1 - u), h1: [22, lerp(-46, -66, u)] }); }
      chest(184, 262, 0.9, 1); jar(58, 262, 0.9); jar(80, 264, 0.8, '#a8744a'); chest(300, 264, 0.86, 1, 1);
    }),
    /** 沙漠：太阳落下，星星出来，队伍一直走 */
    desert({ s, now, p }) {
      const v = cam(p, now), n1 = cl(p.night * 2 - 0.9); sand(v, now, 'noon'); if (n1 > 0.01) fade(n1, () => sand(v, now, 'night'));
      lens(v, 1, () => { const step = (n, f) => f(-90 + n * 118 - 20 + ((now * 6) % 40), 250 + Math.sin(n) * 2); step(0, (x, y) => camel(x, y, 0.8, now, { load: 1, go: 1 })); step(1, (x, y) => queenCamel(x, y, 0.95, now, 1)); step(2, (x, y) => person('trader', x, y, { k: 0.86, step: now * 4, lean: 0.08 })); step(2.6, (x, y) => camel(x, y, 0.8, now + 1, { load: 1, go: 1 })); step(3.5, (x, y) => camel(x, y, 0.76, now + 2, { load: 1, go: 1 })); step(-1, (x, y) => camel(x, y, 0.76, now + 3, { load: 1, go: 1 })); });
      if (n1 > 0.01) { g.fillStyle = `rgba(20,18,58,${0.4 * n1})`; g.fillRect(-1700, -1000, 4000, 2600); } else S.dust(236, now, 0.12);
    },
    /** 山坡上，第一眼看见耶路撒冷 */
    ridge: scene((v, now) => { S.sky('day', v, now, { sun: [80, 40, 15], hills: ['#a9b596', '#97a884'], y: 184 }); lens(v, 0.6, () => jewelCity(290, 188, 0.92, 'day')); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 200], [-60, 214], [130, 236], [230, 270], [420, 330], [1900, 420], [1900, 1000]], '#b9a56c'); for (let n = 0; n < 9; n++) S.bush(-200 + n * 44, 226 + n * 3.4, 0.36 + RN[n] * 0.2, '#7f9150'); S.palm(-90, 218, 0.9, now); }); }, ({ now, p, B }) => { const go = goes(B, p, 'x') ? 1 : 0; queenCamel(p.x, 238, 1, now, go); camel(p.x - 118, 226, 0.9, now + 1, { load: 1, go }); person('maid', p.x - 66, 236, { k: 0.95, step: go ? now * 5 : null }); }),
    ask: audience(), askLate: audience(), askDone: audience(), answer: audience(), answerB: audience('side'), chair: audience(),
    /** 香柏木的柱林：她在里面走，小小一个 */
    forest: scene((v, now) => court(v, now, { time: 'day', throne: 0 }), ({ now, p, B }) => { for (let r = 0; r < 2; r++) for (let n = -6; n < 13; n++) if (r) G.column(n * 74 + 26, 240, 236, 17, (c) => c); person('maid', p.x - 60, 250, { k: 0.94, step: goes(B, p, 'x') ? now * 4 : null }); person('sheba', p.x, 252, { k: 1.04, step: goes(B, p, 'x') ? now * 4 : null, nod: -0.24, h1: goes(B, p, 'x') ? null : [26, -62] }); for (let n = -3; n < 7; n++) G.column(n * 190 + 124, 292, 330, 26, (c) => c); }),
    /** 吃饭：长桌，坐着一排臣仆，倒酒的人从后面走过 */
    table: scene((v, now) => court(v, now, { time: 'day', throne: 0 }), ({ now }) => {
      for (let n = 0; n < 4; n++) { const x = cyc((now * 22 + n * 150) / 600) * 600 - 60; person('pourer', x, 232, { k: 0.95, step: now * 5 + n, h1: [22, -62] }); put(x + 21, 172, 0.42, () => jar(0, 14, 1, GOLD)); }
      for (let n = 0; n < 6; n++) { const w = ['courtier', 'courtier2', 'man2', 'courtier', 'elder', 'courtier2'][n], x = 132 + n * 48; person(w, x, 252, { k: 0.98, sit: 1, seat: 30, face: n < 3 ? 1 : -1, h1: [22, -48 + Math.max(0, Math.sin(now * 1.4 + n * 2)) * -18] }); } person('solomon', 420, 252, { k: 1.04, sit: 1, seat: 34, face: -1, h1: [22, -52] });
      G.table(112, 264, 330); person('sheba', 66, 254, { k: 1.06, nod: 0.03, h1: [13, -47], h2: [16, -45], breath: Math.sin(now * 1.3) * 0.5 });
    }),
    /** 圣殿院子：王走向坛，烟直直升起 */
    temple: scene((v, now) => G.temple(v, now, { time: 'dawn', doors: 0, smoke: 1 }), ({ now, p }) => { const go = p.w > 0.02 && p.w < 0.98; person('courtier', lerp(330, 226, p.w), 238, { k: 0.8, face: -1, step: go ? now * 5 : null }); person('solomon', lerp(290, 176, p.w), 240, { k: 0.86, face: -1, step: go ? now * 5 : null, nod: 0.06, h1: go ? null : [20, -62], h2: go ? null : [16, -60] }); person('maid', 336, 268, { k: 1.02, face: -1 }); person('sheba', 292, 272, { k: 1.12, face: -1, nod: -0.12, breath: Math.sin(now * 1.2) * 0.5 }); }),
    /** 她停住，手按在胸口 */
    breath: scene((v, now) => G.temple(v, now, { time: 'dawn', doors: 0, smoke: 1, light: 0.4 }), ({ now }) => { person('sheba', 200, 258, { k: 1.16, face: -1, nod: -0.16, h1: [7, -70], h2: [4, -64], breath: Math.max(0, Math.sin(now * 2.2)) * 2.4 }); }),
    /** 礼物：箱子、香料罐，香气往上飘 */
    gifts: scene((v, now) => plain(v, now), ({ s, now, p }) => {
      person('courtier2', 60, 236, { k: 0.95 }); person('courtier', 26, 236, { k: 0.95 }); king({ nod: 0.1, h1: [24, -46] }); person('sheba', 150, 240, { k: 1.05, h1: [32, -58] });
      const w = 1 - ramp(s, 0, 2.4) * (p.open > 0.02 ? 1 : 1), in1 = p.open > 0.02 ? 0 : w; for (const [i, x] of [[0, 52], [1, 118]]) { const X = x - 150 * in1; person('shebaman', X - 26, 256, { step: in1 > 0.03 ? now * 6 : null, h1: in1 > 0.03 ? [26, -40] : [10, -42] }); chest(X + 14, in1 > 0.03 ? 246 : 262, 0.95, in1 > 0.03 ? 0 : 1, i); }
      for (const [i, x, c] of [[0, 206, '#d9c9a4'], [1, 238, '#c2713f'], [2, 270, '#b8d0c8']]) { jar(x, 264 + (i === 1 ? 6 : 0), 1.05, c); if (p.open > 0.05) { const lx = x + 17, ly = 266; oval(lx, ly, 8, 3.4, '#8f4a2a'); for (let n = 0; n < 5; n++) { const u = cyc(n / 5 + now * 0.1 + i * 0.13); oval(x + Math.sin(u * 6 + i * 2 + now * 0.6) * 12, 230 - u * 128, 4 + u * 15, 3 + u * 10, `rgba(${['255,214,150', '240,180,190', '206,230,196'][i]},${0.42 * p.open * (1 - u)})`); } } else oval(x, 264 + (i === 1 ? 6 : 0) - 32, 8, 4, '#8f4a2a'); }
    }),
    /** 檀香木的栏杆前，两个唱歌的人，一架琴 */
    harp: scene((v, now) => court(v, now, { time: 'dusk', throne: 0 }), ({ now }) => { for (let n = -10; n < 18; n++) { box(n * 32, 190, 7, 48, '#8a2f24', 2); oval(n * 32 + 3.5, 206, 6, 6, '#a83f2f'); } box(-1600, 184, 3600, 9, '#a83f2f', 3); box(-1600, 234, 3600, 7, '#7a281f', 2);
      G.stool(150, 252); person('singer', 150, 252, { sit: 1, seat: 24, k: 1.04, nod: 0.12, h1: [30 + Math.sin(now * 4) * 3, -58 + Math.sin(now * 2.6) * 8], h2: [18, -52] }); G.harp(184, 222, 1.15, 0.06); person('man', 250, 250, { face: -1, k: 1.02, nod: -0.14, h1: [16, -58 + Math.sin(now * 2) * 3] }); person('singer', 296, 250, { face: -1, k: 1, nod: -0.12, h1: [14, -52] }); songs(196, 170, now); songs(216, 184, now + 3); }),
    /** 出城：她的队伍往回走 */
    back: scene((v, now) => G.gate(v, now, { time: 'dawn' }), ({ now, p, B }) => { const go = goes(B, p, 'x') && p.x > 60 ? 1 : 0, X = p.x > 60 ? p.x : 40; person('solomon', 268, 240, { face: X > 300 ? 1 : -1, k: 1.02, h1: [26, -62] }); person('courtier', 306, 238, { face: X > 330 ? 1 : -1, k: 0.96 }); camel(X - 190, 254, 0.95, now + 1, { load: 1, go }); person('shebaman', X - 116, 256, { step: go ? now * 5 : null }); queenCamel(X + 40, 258, 1.06, now, go); if (X < 62) { chest(140, 270, 0.8, 1, 1); chest(188, 272, 0.8, 1); } }),
    /** 山坡上回头看 */
    look: scene((v, now) => { S.sky('dusk', v, now, { sun: [330, 146, 20], hills: ['#8a5470', '#704664'], y: 184 }); lens(v, 0.6, () => jewelCity(330, 190, 0.8, 'dusk')); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 200], [-60, 210], [140, 232], [240, 266], [420, 330], [1900, 420], [1900, 1000]], '#8a6450'); for (let n = 0; n < 7; n++) S.bush(-200 + n * 50, 224 + n * 3, 0.4, '#5f5a48'); }); }, ({ s, now, p }) => { camel(p.x - 170 - s * 3, 224, 0.86, now, { load: 1, go: 1, face: -1 }); camel(p.x, 238, 1, now, { load: 1, face: -1 }); person('sheba', p.x + 2, 160, { k: 0.86, face: s > 1.2 ? 1 : -1, sit: 1, seat: 9, h1: [18, -24], nod: -0.03 }); person('shebaman', p.x - 72, 238, { face: -1, k: 0.96, step: null }); }),
    /** 金子一直运进来，堆高 */
    gold: scene((v, now) => plain(v, now), ({ now, p }) => { const N = Math.floor(3 + p.more * 26); glow(262, 220, 170, 0.5 * (0.4 + p.more)); for (let n = 0, r = 0, c = 0; n < N; n++) { const w = 8 - r; const x = 262 + (c - (w - 1) / 2) * 25, y = 266 - r * 13; poly([[x - 13, y], [x - 9, y - 12], [x + 9, y - 12], [x + 13, y]], n % 2 ? '#f0b451' : '#e0a040'); limb([[x - 8, y - 11], [x + 8, y - 11]], '#ffe19a', 2); if (++c >= w) { c = 0; r++; } }
      for (let n = 0; n < 4; n++) { const x = cyc((now * 30 + n * 110) / 440) * 440 - 280; person(['trader', 'man', 'shebaman', 'man2'][n], x, 258, { step: now * 5 + n, k: 1.02, h1: [22, -52], h2: [18, -50] }); poly([[x + 12, 206], [x + 15, 197], [x + 31, 197], [x + 34, 206]], GOLD); } person('courtier2', 392, 262, { face: -1, h1: [22, -52] }); }),
    /** 锤盾牌；墙上一面一面挂起来 */
    shields: scene((v, now) => { court(v, now, { time: 'day', throne: 0 }); }, ({ s, now }) => { for (let r = 0; r < 2; r++) for (let n = 0; n < 15; n++) shield(-250 + n * 52 + r * 26, 82 + r * 50, 22, 1); for (let n = 0; n < 5; n++) { const x = 180 + n * 52; shield(x, 214, 27); } const sw = cyc((now * 60) / 520) * 700 - 250; g.save(); g.globalAlpha = 0.5; glow(sw, 110, 60, 0.7, '255,250,220'); g.restore();
      const hit = Math.max(0, Math.sin(now * 5)); box(68, 224, 52, 26, '#6d5a4c', 3); oval(94, 222, 28, 7, '#c98a2c'); oval(94, 220, 25, 5.6, '#ffd277'); const hx = 70 - 24, a = [54, -36 - 34 * hit]; person('man', hx - 8, 252, { lean: 0.22, k: 1.04, h1: [44, -38 - 30 * hit], h2: [30, -34] }); const mx = hx - 8 + 44 * 1.04, my = 252 + (-38 - 30 * hit) * 1.04; limb([[mx, my], [mx + 17, my + 2 - 4 * hit]], '#8a5a34', 4); box(mx + 13, my - 4 - 4 * hit, 9, 15, '#5a5f6a', 2); if (hit < 0.12) glow(98, 214, 26, 0.8); }),
    /** 狮子宝座：先近看狮子，再拉远看整张；有人一级一级往上看 */
    lions: scene((v, now) => court(v, now, { time: 'day' }), ({ now, p }) => { G.enthroned('solomon', { h1: [22, -44], nod: 0.05 }); if (p.w > 0.02) { const X = lerp(60, 168, cl(p.w)); person('man2', X, 246, { step: p.w < 0.97 ? now * 4 : null, nod: -0.2, k: 1.02 }); } }),
    /** 银杯被挥手叫走 */
    cup: scene((v, now) => court(v, now, { time: 'dusk', throne: 0 }), ({ now, p }) => { box(216, 200, 150, 8, '#8f5634', 2); for (const q of [226, 346]) box(q, 206, 8, 48, '#6d3f27'); for (let n = 0; n < 6; n++) G.cup(232 + n * 22, 201, 1.25); person('courtier2', 256, 262, { face: -1, k: 1.08, h1: p.off > 0.3 || p.x > 0.8 ? [36, -60 + Math.sin(now * 5) * 5] : [12, -44], nod: 0.08 });
      const X = p.off > 0.02 ? lerp(166, 84, p.off) : lerp(70, 166, p.x), go = p.off > 0.02 ? p.off < 0.98 : p.x < 0.98, f = p.off > 0.02 ? -1 : 1; person('pourer', X, 262, { face: f, k: 1.06, step: go ? now * 5 : null, nod: 0.16 * p.off, h1: [24, -55], h2: [20, -52] }); put(X + f * 27, 204, 1.7, () => { poly([[-5, -13], [5, -13], [3, -4], [-3, -4]], '#e2e8ec'); poly([[1, -13], [5, -13], [3, -4], [1, -4]], '#aab6c0'); limb([[0, -4], [0, -1]], '#c9d3da', 2); limb([[-4, 0], [4, 0]], '#c9d3da', 2); }); }),
    /** 海面上一排帆 */
    sea({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [80, 40, 16], hills: null }); lens(v, 0.7, () => { S.sea(0, now, { base: 176, storm: 0.02 }); for (let n = 3; n >= 0; n--) { const x = lerp(420, 190, p.sail) + n * 62, y = 186 + (3 - n) * 5; S.ship(x, y, 0.36 + (3 - n) * 0.07, { now: now + n }); } S.sea(2, now, { base: 180, storm: 0.02 }); }); lens(v, 1, () => { S.sea(4, now, { base: 176, storm: 0.02 }); poly([[-1500, 1000], [-1500, 210], [40, 222], [150, 240], [230, 270], [300, 400], [300, 1000]], '#d9b987'); person('man', 96, 244, { k: 1, h1: [16, -92], nod: -0.05 }); person('child', 132, 250, { k: 0.66, h1: [36, -84 + Math.sin(now * 6) * 5] }); person('woman2', 54, 240, { k: 0.97 }); }); },
    /** 码头：箱子、象牙、猴子和孔雀 */
    quay: scene((v, now) => { S.sky('day', v, now, { sun: [60, 40, 15], hills: null }); lens(v, 0.85, () => { S.sea(1, now, { base: 184, storm: 0.02 }); S.ship(330, 214, 1.05, { now, sail: 0.1 }); }); lens(v, 1, () => { box(-1600, 232, 3600, 1100, '#c9a878'); box(-1600, 232, 3600, 4, '#a5835a'); for (let n = -10; n < 18; n++) limb([[n * 70, 236], [n * 70 - 20, 330]], '#b08e60', 1.6); }); }, ({ s, now, p }) => {
      for (let n = 0; n < 3; n++) { const x = 380 - cyc((now * 24 + n * 150) / 450) * 560; person(['sailor', 'sailor2', 'servant'][n], x, 240, { face: -1, k: 0.96, step: now * 5 + n, h1: [14, -86], h2: [2, -86] }); if (n === 1) { g.beginPath(); g.moveTo(x - 34, 156); g.quadraticCurveTo(x, 138, x + 38, 146); g.strokeStyle = '#f6eeda'; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); } else box(x - 22, 134, 36, 20, n ? '#8a5a3a' : '#a87040', 3); }
      box(182, 214, 64, 44, '#8f5634', 2); for (const q of [188, 234]) box(q, 214, 5, 44, '#c98a2c'); // 猴子蹲在箱子上
      const j = ramp(s, 0.2, 1.1), my = 213 - Math.sin(Math.PI * j) * 26; put(lerp(270, 214, j), my, 1.25, () => { g.beginPath(); g.moveTo(-9, -4); g.bezierCurveTo(-26, 2, -26, -24, -17, -25 + Math.sin(now * 2) * 2); g.strokeStyle = '#7a5236'; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); oval(-1, -11, 9, 11, '#8a5e3e'); limb([[-4, -3], [7, -1]], '#7a5236', 5); limb([[4, -16], [10, -7 + Math.sin(now * 3)]], '#7a5236', 3.6); const h = Math.sin(now * 0.9) > 0 ? 1 : -1; oval(2, -26, 8, 7.6, '#8a5e3e'); oval(2 - 8, -27, 3, 3.4, '#d9a880'); oval(2 + 8, -27, 3, 3.4, '#d9a880'); oval(2 + h * 2.4, -24.6, 5.6, 5, '#e0b48c'); });
      person('man2', 100, 262, { nod: 0.04, k: 1.02 }); person('child', 142, 264, { k: 0.66, h1: [30, -70] });
      put(312, 262, 1.1, () => { const f = p.fan; for (let n = 0; n < 13; n++) { const a = -Math.PI / 2 + ((n - 6) / 6) * 1.35 * f - 0.9 * (1 - f), r = 62; const X = Math.cos(a) * r, Y = -16 + Math.sin(a) * r; limb([[0, -16], [X, Y]], n % 2 ? '#2f7f6a' : '#3f9a80', 7); oval(X, Y, 7, 7, '#c9a03f'); oval(X, Y, 4.4, 4.4, '#2f5fa8'); } limb([[2, -4], [2, 0]], '#5a463c', 2.4); limb([[-4, -4], [-4, 0]], '#5a463c', 2.4); oval(-1, -14, 14, 10, '#2a5fa0'); limb([[-10, -18], [-17, -36]], '#2a5fa0', 6); oval(-18, -38, 5, 4.6, '#2a5fa0'); poly([[-22, -39], [-29, -36], [-22, -35]], '#d9b060'); limb([[-17, -42], [-20, -49]], '#2a5fa0', 1.4); limb([[-16, -42], [-15, -50]], '#2a5fa0', 1.4); });
    }),
    /** 城门外排着的队伍 */
    crowd: scene((v, now) => G.gate(v, now, { time: 'day' }), ({ now }) => { for (let n = 0; n < 15; n++) { const x = 232 - n * 33 - (n ? 8 : 0), w = CROWD[n % 8]; person(w, x, 252 + (n % 2) * 7, { k: 0.96 + (n % 3) * 0.03, breath: Math.sin(now + n) * 0.5, nod: n % 4 === 1 ? -0.1 : 0.04, h1: [20, -50], step: null }); gift(n, x + 21, 252 + (n % 2) * 7 - 52); if (n === 5) S.donkey(x - 14, 268, 0.95, now, { load: 1 }); } person('kguard', 300, 246, { face: -1 }); }),
    /** 近看他们手里拿的东西 */
    bring: scene((v, now) => G.gate(v, now, { time: 'day' }), ({ s, now }) => { const m = s * 7; [['man', 0], ['trader', 1], ['elder', 2], ['shebaman', 3], ['man2', 4], ['woman2', 5]].forEach(([w, n]) => { const x = 330 - n * 62 + m - 20; person(w, x, 256, { k: 1.05, step: now * 3 + n, h1: [22, -52], h2: [18, -49] }); gift(n, x + 25, 201); }); horse(-40 + m, 262, 0.95, now * 0.35, '#8a5438', '#6c3f2b', 0, 1, 0); }),
    /** 狮子上面的王，下面一个一个来问 */
    hear: scene((v, now) => court(v, now, { time: 'day' }), ({ now }) => { G.enthroned('solomon', { nod: 0.1, h1: [26, -54 + Math.sin(now * 2) * 4], breath: Math.sin(now) * 0.4 }); for (let n = 0; n < 7; n++) person(CROWD[(n + 2) % 8], 172 - n * 40, 246 + (n % 2) * 6, { lean: n ? 0 : 0.22, nod: n ? -0.08 : 0.05, h1: n ? [12, -44] : [26, -52 + Math.sin(now * 2.4 + 2) * 4] }); }),
    /** 一排战车 */
    cars: scene((v, now) => { S.sky('day', v, now, { sun: [330, 44, 15], hills: ['#a9b596', '#8c9f78'], y: 190 }); lens(v, 0.6, () => { G.town(v, 212, { time: 'day' }); }); lens(v, 1, () => { box(-1600, 214, 3600, 1100, '#cdb07c'); }); S.dust(240, now, 0.16); }, ({ s, now }) => { const go = (row, y, k, sp, off) => { for (let n = 0; n < 4; n++) { const x = cyc((now * sp + n * 230 + off) / 920) * 920 - 260; G.chariot(x, y, k, now + n, { c: ['#7a4fa0', '#a8443a'][n % 2], horse: HORSES[(n + row) % 5][0], rider: () => person('kguard', 0, 0, { k: 0.86, h1: [26, -44], h2: [22, -42] }) }); } }; go(0, 226, 0.56, 40, 90); go(1, 262, 0.92, 62, 0); }),
    /** 街上的银子 */
    silver: scene((v, now) => G.street(v, now, { time: 'day' }), ({ now }) => { for (let n = 0; n < 6; n++) { const d = n % 2 ? -1 : 1, x = d > 0 ? cyc((now * 30 + n * 86) / 520) * 520 - 60 : 460 - cyc((now * 26 + n * 86) / 520) * 520; person(['man', 'woman', 'man2', 'woman2', 'courtier', 'elder'][n], x, 244, { face: d, step: now * 5 + n, k: 1 }); } for (let n = 0; n < 12; n++) S.rock(40 + n * 31, 268 - RN[n] * 14, 0.24 + RN[n + 9] * 0.16, '#a89478', '#8a7860'); glow(196, 250, 24, 0.6, '230,240,255'); poly([[182, 256], [187, 246], [204, 245], [210, 253], [205, 258]], '#dfe6ea'); poly([[204, 245], [210, 253], [205, 258], [200, 251]], '#a9b5be'); limb([[188, 248], [198, 247]], '#ffffff', 1.8); }),
    /** 从埃及往北，赶着马走 */
    egypt: scene((v, now) => { S.sky('noon', v, now, { sun: [80, 36, 16], hills: null }); lens(v, 0.4, () => { poly([[-60, 206], [30, 104], [120, 206]], '#d9b070'); poly([[30, 104], [120, 206], [56, 206]], '#b98f54'); poly([[90, 206], [150, 140], [210, 206]], '#d9b070'); poly([[150, 140], [210, 206], [168, 206]], '#b98f54'); box(-1600, 204, 3600, 400, '#e0bd80'); }); lens(v, 0.7, () => { box(-1600, 214, 3600, 14, '#5f9ab0'); for (let n = -6; n < 12; n++) S.palm(n * 74, 220, 0.62 + RN[Math.abs(n)] * 0.2, now); }); lens(v, 1, () => S.flat(228, '#dcb67a')); S.dust(236, now, 0.2); }, ({ now }) => { for (let n = 0; n < 6; n++) { const x = cyc((now * 34 + n * 118) / 708) * 708 - 160, h = HORSES[n % 5]; horse(x, 244 + (n % 3) * 8, 0.8, now * 0.7, h[0], h[1], n); } const mx = cyc((now * 34 + 60) / 708) * 708 - 160; person('trader', mx, 264, { step: now * 6, h1: [30, -72] }); limb([[mx + 30, 192], [mx + 62, 168]], '#8a5a34', 2.4); }),
    /** 马群进城门 */
    hooves: scene((v, now) => { G.gate(v, now, { time: 'dusk' }); S.dust(250, now, 0.2, '240,180,140'); }, ({ now }) => { person('man', 40, 244, { k: 0.95 }); person('child', 70, 246, { k: 0.64, h1: [28, -78] }); person('kguard', 322, 242, { face: -1 }); for (let n = 0; n < 5; n++) { const x = cyc((now * 60 + n * 124) / 620) * 620 - 150, h = HORSES[n]; horse(x, 262 + (n % 3) * 9, 0.98, now, h[0], h[1], n * 1.3); } S.dust(262, now + 5, 0.22, '240,190,150'); }),
    /** 宫顶：先是白天往下看，天黑后另一头院子亮灯，他走过去 */
    roof: scene((v, now) => G.roof(v, now, { time: 'day' }), ({ now, p }) => person('solomon', p.x, 246, { k: 1.08, nod: 0.12, h1: [22, -44], h2: [17, -42], breath: Math.sin(now * 1.1) * 0.5 })),
    roofDusk: scene((v, now) => { G.roof(v, now, { time: 'night', lit: 0.12 }); lens(v, 0.8, () => { box(300, 118, 560, 92, '#4a4468'); G.merlons(300, 860, 118, 0.9, '#4a4468'); for (let n = 0; n < 8; n++) { const x = 322 + n * 48, on = 0.55 + 0.45 * Math.sin(now * 1.3 + n * 2); g.beginPath(); g.moveTo(x, 200); g.lineTo(x, 154); g.quadraticCurveTo(x + 13, 132, x + 26, 154); g.lineTo(x + 26, 200); g.closePath(); g.fillStyle = '#ffcf82'; g.fill(); glow(x + 13, 168, 40, 0.28 + 0.14 * on); if (n % 2) poly([[x + 9, 200], [x + 9, 178], [x + 17, 178], [x + 19, 200]], '#a8604a'), oval(x + 13, 173, 4, 4.6, '#5a2f34'); } songs(300, 150, now); songs(330, 128, now + 4); }); lens(v, 1, () => { box(-1600, 198, 3600, 38, '#46496c'); box(-1600, 193, 3600, 7, '#5f6288', 1); }); }, ({ now, p, B }) => person('solomon', p.x, 246, { k: 1.08, step: goes(B, p, 'x') ? now * 4 : null, nod: -0.04, breath: Math.sin(now * 1.1) * 0.5 })),
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
