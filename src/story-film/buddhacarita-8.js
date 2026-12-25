// 《佛所行赞》第 8 章，「讲成故事」：三个一起出去，只回来两个。空着鞍子的白马走进王宫，耶输陀罗问它为什么不叫一声，净饭王求它把儿子带回来。
// 王子不画人形，回忆里只画那团光；这一章的主角是那副空鞍子。人物、王宫、城都在 buddhacarita-stage.js。
import { TAU, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

// n：这个布景演到第几件事（见 sets 里的 T）；同一布景隔了别的画面再回来，做过的事不会重演
const C0 = { cx: 200, cy: 150, z: 1 };
const START = {
  road: { ...C0, x: 60 }, dusk: { ...C0 }, ride: { ...C0, cx: 180 }, town: { ...C0, cy: 130, z: 0.85 }, street: { ...C0, shift: 0 }, shout: { ...C0 }, left: { ...C0 }, enter: { ...C0, cy: 130, z: 0.8 },
  windows: { ...C0, cy: 130 }, temple: { ...C0 }, yard: { ...C0, cx: 260 }, rooms: { ...C0 }, ask: { ...C0, cx: 150 }, asleep: { ...C0 }, fetch: { ...C0 }, gate: { ...C0, cy: 130 }, tell: { ...C0, cx: 170 },
  soil: { ...C0, cy: 190, z: 1.4, hair: 0 }, rain: { ...C0 }, alms: { ...C0 }, sit: { ...C0, cx: 160 }, couple: { ...C0 }, quarrel: { ...C0 }, king: { ...C0, cx: 160 }, war: { ...C0 }, garland: { ...C0 }, asita: { ...C0 }, go: { ...C0 }, last: { ...C0, cx: 300 },
};
export const BEATS = chain(START, [
  ['车匿牵着白马，往回走', 'road', 7, { x: 170, cx: 200, cy: 146, z: 0.95 }],
  ['这条路只走了一夜', 'ride', 6, { n: 0, cx: 215, cy: 146, z: 1.05 }],
  ['只是鞍上没有人', 'road', 6, { x: 200, cx: 152, cy: 160, z: 2.3 }],
  ['朝着林子长长地叫一声', 'dusk', 7, { n: 0, cx: 190, cy: 150, z: 1.2 }],
  ['车匿也跟着回头', 'dusk', 6, { n: 1, cx: 244, cy: 148, z: 2.4 }],
  ['第八天，看得见城了', 'town', 7, { cx: 200, cy: 158, z: 1 }],
  ['街上的人看见他们了', 'street', 6, { n: 0, shift: 60, cx: 190, cy: 150, z: 1.05 }],
  ['满街的人跟在他后面', 'street', 7, { n: 1, shift: 320, cx: 170, cy: 146, z: 0.85 }],
  ['是你把他拐走了', 'shout', 6, { n: 0, cx: 128, cy: 152, z: 1.6 }],
  ['是他自己把什么都放下的', 'left', 7, { cx: 215, cy: 168, z: 1.45 }],
  ['前面就是宫门', 'enter', 6, { cx: 200, cy: 166, z: 1.25 }],
  ['楼上的女人听见马蹄声', 'windows', 6, { n: 0, cx: 200, cy: 130, z: 1.15 }],
  ['马背上是空的', 'windows', 6, { n: 1, cx: 230, cy: 122, z: 1.6 }],
  ['国王没有听见', 'temple', 7, { n: 0, cx: 196, cy: 154, z: 1.4 }],
  ['犍陟四处张望', 'yard', 7, { n: 0, cx: 262, cy: 146, z: 1.3 }],
  ['檐下的鸟跟着叫', 'yard', 6, { n: 1, cx: -30, cy: 126, z: 1.35 }],
  ['屋里的人一听', 'rooms', 5, { cx: 214, cy: 156, z: 1.2 }],
  ['女人们从屋里跑出来', 'yard', 6, { n: 2, cx: 130, cy: 146, z: 1.02 }],
  ['只有车匿，和一匹空着鞍子的马', 'yard', 6, { n: 3, cx: 268, cy: 160, z: 2.4 }],
  ['王后瞿昙弥伸着两只手', 'ask', 6, { n: 0, cx: 88, cy: 168, z: 1.7 }],
  ['有的女人捶着胸口哭', 'ask', 6, { n: 1, cx: -16, cy: 156, z: 1.75 }],
  ['有一个人没有倒下', 'ask', 6, { n: 2, cx: 140, cy: 152, z: 1.25 }],
  ['她的眼睛是红的', 'ask', 6, { n: 3, cx: 148, cy: 146, z: 2.5 }],
  ['那天夜里她睡着了', 'asleep', 7, { n: 0, cx: 205, cy: 160, z: 1.35 }],
  ['车匿只是哭', 'ask', 6, { n: 3, cx: 164, cy: 150, z: 1.8 }],
  ['还是他坐过的那副鞍子', 'ask', 7, { n: 4, cx: 268, cy: 152, z: 2.7 }],
  ['偷珠宝的贼', 'asleep', 6, { n: 1, cx: 250, cy: 146, z: 1.6 }],
  ['只要它的蹄子在地上踏响一下', 'ask', 6, { n: 6, cx: 296, cy: 204, z: 2.5 }],
  ['合起手掌', 'tell', 6, { n: 0, cx: 196, cy: 150, z: 2.3 }],
  ['国王不许放王子走', 'fetch', 7, { cx: 205, cy: 154, z: 1.3 }],
  ['犍陟跑起来', 'ride', 6, { n: 1, cx: 200, cy: 196, z: 2.1 }],
  ['到了城门口', 'gate', 7, { n: 0, cx: 200, cy: 142, z: 1.15 }],
  ['耶输陀罗没有说话', 'tell', 6, { n: 1, cx: 126, cy: 146, z: 2.7 }],
  ['他是由众神护送着走的', 'ride', 7, { n: 2, cx: 200, cy: 116, z: 0.98 }],
  ['女人们听得出了神', 'tell', 6, { n: 2, cx: 90, cy: 150, z: 1.15 }],
  ['瞿昙弥醒过来了', 'sit', 6, { n: 0, cx: 50, cy: 168, z: 2 }],
  ['他的头发又黑又软', 'soil', 6, { hair: 1, cx: 110, cy: 228, z: 2.4 }],
  ['他的脚嫩得像莲花', 'soil', 6, { hair: 0, cx: 262, cy: 196, z: 1.55 }],
  ['林子里冷了呢', 'rain', 7, { n: 0, cx: 200, cy: 146, z: 1.1 }],
  ['睡在只隔着一块布的地上', 'rain', 6, { n: 1, cx: 200, cy: 196, z: 1.9 }],
  ['耶输陀罗站不住了', 'sit', 6, { n: 2, cx: 170, cy: 170, z: 1.5 }],
  ['从前的国王到林子里去', 'couple', 7, { cx: 214, cy: 152, z: 1.3 }],
  ['是不是因为她爱吃醋', 'quarrel', 7, { cx: 208, cy: 152, z: 1.55 }],
  ['我并不贪图天界的快乐', 'sit', 7, { n: 3, cx: 166, cy: 178, z: 2.3 }],
  ['乳母抱着一个孩子', 'sit', 6, { n: 4, cx: 208, cy: 156, z: 1.65 }],
  ['孩子伸出手', 'sit', 6, { n: 5, cx: 260, cy: 164, z: 3 }],
  ['她平时最沉得住气', 'sit', 5, { n: 7, cx: 150, cy: 136, z: 0.9 }],
  ['把最后一份供品投进火里', 'temple', 6, { n: 1, cx: 170, cy: 150, z: 1.2 }],
  ['看见了那副空鞍子', 'king', 6, { n: 0, cx: 196, cy: 154, z: 1.1 }],
  ['车匿把明珠递上去', 'king', 7, { n: 0.4, cx: 300, cy: 156, z: 2 }],
  ['车匿说到这里，说不下去了', 'king', 6, { n: 0.6, cx: 210, cy: 154, z: 1.15 }],
  ['还有一句，他没有说', 'king', 5, { n: 0.8, cx: 330, cy: 140, z: 2.6 }],
  ['儿子铁了心', 'king', 6, { n: 1, cx: 100, cy: 168, z: 1.7 }],
  ['左右的人把他扶起来', 'king', 6, { n: 2, cx: 158, cy: 172, z: 1.9 }],
  ['你在战场上为我做过许多好事', 'war', 7, { cx: 205, cy: 146, z: 1.2 }],
  ['他又求车匿', 'king', 7, { n: 4, cx: 190, cy: 140, z: 0.92 }],
  ['有两个人走到他跟前', 'go', 6, { n: 0, cx: 150, cy: 154, z: 1.35 }],
  ['像扔掉一个压坏的花环', 'garland', 7, { cx: 206, cy: 168, z: 1.35 }],
  ['国王记得', 'asita', 7, { cx: 208, cy: 152, z: 1.7 }],
  ['国王抬起了头', 'go', 6, { n: 1, cx: 118, cy: 172, z: 2.3 }],
  ['两个人上了车', 'go', 7, { n: 2, cx: 420, cy: 156, z: 0.95 }],
  ['耶输陀罗亲手解开带子', 'last', 7, { n: 0, cx: 268, cy: 160, z: 2.1 }],
  ['车轮扬起的灰还没有落下去', 'last', 8, { n: 1, cx: 376, cy: 150, z: 1.35 }],
]);

const sets = (K) => {
  const { g } = K, S = bcStage(K), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, tree, cam, u1, curve, shape, flat, siddhartha, baby, devas, lampstand, curtain, throne, couch, sleeper, crowd, mini, dusky, arch, vault, mansion, townhouse } = S;
  /** 第 k 件事做到哪了：还没轮到 0，正在演 0→1，演过了 1 */
  const T = (B, s, k, a = 0.2, b = 2.6) => (B.p.n > k ? 1 : B.p.n === k ? ramp(s, a, b) : 0);
  const walks = (t, now, sp = 6) => (t > 0.01 && t < 0.98 ? now * sp : null);
  const WEEP = { nod: 0.42, h1: [13, -87], h2: [10, -84] }, sob = (now, x) => Math.sin(now * 3 + x) * 0.8;
  /** 坐倒在地上 */
  const DOWN = { sit: 1, seat: 11, lean: 0.4, nod: 0.45, h1: [30, -3], h2: [24, -3] };
  const tear = (x, y, now, a = 1, k = 1) => { const u = u1(now * 0.35); oval(x, y, 1.5 * k, 2 * k, `rgba(206,238,255,${a})`); oval(x, y + u * u * 26, 1.3 * k, 2.1 * k, `rgba(206,238,255,${a * (1 - u)})`); };

  // ── 空鞍子 ──
  /** 鞍子的边上垂着四个金穗子；原点同 kanthaka。lift 有人在碰最前面那个 */
  const tassels = (now, lift = 0) => { for (let n = 0; n < 4; n++) { const x = -16 + n * 11, q = Math.sin(now * 1.5 + n) * 1.2 + (n === 1 ? lift * 5 : 0), y = -48 + (n === 1 || n === 2 ? 3 : 0); limb([[x, y], [x + q, y + 7]], '#f0b451', 1.6); limb([[x + q, y + 7], [x + q * 1.5, y + 14]], '#ffe3a0', 3.4); } };
  /** 犍陟：白马，空鞍子。o 同 S.kanthaka */
  const horse = (x, y, now, o = {}) => { const k = o.k ?? 1.1; S.kanthaka(x, y, k, now, { ...o }); if (o.saddle !== 0) put(x, y - (o.go ? o.go * Math.abs(Math.sin(now * (o.pace ?? 9))) * 4 * k : 0), k, () => tassels(now, o.lift ?? 0), 0, o.face ?? 1); };
  /** 卸下来的鞍子，抱在手里 */
  const saddleOff = (x, y, k, now) => put(x, y, k, () => { shape('#b8433a', () => { g.moveTo(-15, -14); g.lineTo(15, -14); g.lineTo(19, 11); g.quadraticCurveTo(2, 17, -19, 11); }); limb([[-19, 11], [0, 15], [19, 11]], '#f0b451', 2.6); limb([[-14, -15], [-6, -12], [8, -12], [15, -17]], '#8a4a2a', 6); for (let n = 0; n < 4; n++) { const px = -16 + n * 11, q = Math.sin(now * 1.5 + n) * 1.2; limb([[px, 13], [px + q, 20]], '#f0b451', 1.6); limb([[px + q, 20], [px + q * 1.5, 27]], '#ffe3a0', 3.4); } });

  // ── 王宫的院子：左边是屋子和马厩，右边 x = 452 是宫门（侧面看），门外是路 ──
  const YARD = {
    day: { sky: 'day', w: '#f9ebcd', d: '#dfc79c', hole: '#7d4a44', roof: '#c4633f', rd: '#9f4a30', floor: '#e6c998', tile: '#d3b27f', out: '#a9c088', road: '#ecd2a0', n: 0 },
    dusk: { sky: 'dusk', w: '#e6b290', d: '#c78d72', hole: '#5a3048', roof: '#a14d3e', rd: '#7e3730', floor: '#bd8b70', tile: '#a5745d', out: '#87805e', road: '#cf9f7c', n: 0 },
    night: { sky: 'night', w: '#6a6296', d: '#524a7c', hole: '#1f1a42', roof: '#4b355e', rd: '#3a294a', floor: '#48406e', tile: '#3c3560', out: '#2a3358', road: '#4a4472', n: 1 },
  };
  function yard(v, now, kind = 'day', { flap = 0, stable = 1 } = {}) {
    const c = YARD[kind]; S.sky(c.sky, v, now, { sun: kind === 'day' ? [330, 26, 16] : kind === 'dusk' ? [330, 118, 20] : [330, 34, 14], snow: 1, hills: c.n ? ['#2a3166', '#262a58'] : kind === 'dusk' ? ['#8a5580', '#6f4872'] : ['#9ab4bc', '#7fa89a'], y: 190 });
    lens(v, 0.6, () => { flat(200, c.out); for (const [x, k] of [[-190, 1], [-30, 1.15], [130, 1.25], [286, 1]]) mansion(x, 200, k, { night: c.n, lit: c.n ? 1 : 0 }); for (let n = 0; n < 6; n++) tree(430 + n * 60, 212, 0.5, c.n ? '#26485a' : '#6f9f74', c.n ? '#1f3a4c' : '#5a8862'); });
    lens(v, 1, () => {
      flat(222, c.floor); for (let r = 0; r < 5; r++) limb([[-1500, 229 + r * r * 5 + r * 8], [452, 229 + r * r * 5 + r * 8]], c.tile, 1.8); for (let n = -20; n < 8; n++) limb([[200 + (n - 4) * 50, 223], [200 + (n - 4) * 88, 420]], c.tile, 1.8);
      poly([[452, 222], [1900, 222], [1900, 900], [560, 900]], c.out); poly([[452, 232], [1900, 232], [1900, 262], [470, 262]], c.road);
      box(-1500, 96, 1944, 126, c.w); limb([[-1500, 221], [444, 221]], c.d, 5); for (let x = -1100; x < 430; x += 62) { if (stable && x > -110 && x < 20) continue; arch(x, 220, 21, 92, c.d); arch(x, 220, 17, 84, c.hole); }
      if (stable) { box(-96, 122, 118, 99, c.hole); for (const [x, o] of [[-66, 0], [-10, 2]]) S.kanthaka(x - 14, 226, 0.92, now + o, { saddle: 0, rein: 0, nod: flap ? 0 : 0.5, c: ['#c98a5a', '#8f6a58'][o >> 1], d: ['#a56c42', '#6f5044'][o >> 1] }); limb([[-98, 186], [24, 186]], c.rd, 5); limb([[-98, 206], [24, 206]], c.rd, 5); for (const x of [-97, -37, 23]) box(x - 4, 118, 8, 104, c.rd); }
      vault(-1500, 446, 98, 22, c.roof, c.rd); limb([[-1500, 100], [446, 100]], '#f0b451', 2);
      for (let n = 0; n < 9; n++) { const x = -150 + n * 60 + RN[n] * 24, h = flap ? Math.abs(Math.sin(now * 2.2 + n)) * 22 * flap : 0, y = 72 - h, w = Math.sin(now * (flap ? 17 : 1) + n) * (flap ? 6 : 0.4); oval(x, y, 5.4, 3.4, '#f7f2e6'); oval(x + 5, y - 3, 2.6, 2.6, '#f7f2e6'); limb([[x + 7, y - 3], [x + 9.4, y - 2.4]], '#e0873c', 1.4); limb([[x - 4, y], [x - 10, y + 1.4]], '#d8cfba', 2.4); if (flap) limb([[x - 1, y - 1], [x - 5, y - 6 - w]], '#e6dcc6', 3); }
      box(466, 66, 18, 158, c.d); // 宫门靠里的那根柱子
    });
  }
  /** 宫门靠外的柱子和门楼，盖在走过的人前面 */
  const portal = (v, kind = 'day') => { const c = YARD[kind]; lens(v, 1, () => { box(436, 66, 26, 178, c.w); box(454, 66, 8, 178, c.d); box(430, 236, 38, 12, c.roof, 2); box(428, 58, 66, 14, c.rd, 2); vault(424, 498, 60, 24, c.roof, c.rd); }); };
  /** 大臣和国师坐的车，一匹马，头朝右；over() 画车上的人，原点在车板中点 */
  const cart = (x, y, k, now, { go = 1, over } = {}) => put(x, y, k, () => {
    S.kanthaka(96, -2, 0.95, now, { go, pace: 7, saddle: 0, rein: 0, c: '#c98a5a', d: '#a56c42', night: 0 }); limb([[34, -30], [70, -48], [112, -50]], '#8a5a34', 4);
    put(0, -30 - go * Math.abs(Math.sin(now * 7)) * 1.4, 1, () => over?.()); poly([[-42, -36], [40, -36], [46, -52], [52, -50], [44, -18], [-38, -18]], '#4f6f9a'); limb([[-42, -36], [40, -36], [46, -52]], '#f0b451', 3); for (let n = 0; n < 5; n++) oval(-30 + n * 14, -27, 2.8, 2.8, '#f0b451');
    oval(2, -20, 20, 20, '#6a4430'); oval(2, -20, 16, 16, '#d8a045'); oval(2, -20, 13, 13, '#5a3a34'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 5 * go; limb([[2, -20], [2 + Math.cos(t) * 15, -20 + Math.sin(t) * 15]], '#e0b060', 2.4); } oval(2, -20, 4, 4, '#f7e0a8');
  });
  const dust = (x, y, w, now, a = 1, c = '236,212,170') => { for (let n = 0; n < 11; n++) { const u = u1(RN[n] + now * 0.13); oval(x + RN[n + 20] * w, y - u * 34, 9 + u * 17, 6 + u * 10, `rgba(${c},${0.55 * a * Math.sin(Math.PI * u)})`); } };
  /** 院子里的女人们：低头哭、抱在一起 */
  const women = (now, x0 = 0, o = {}) => {
    person('lady4', x0 - 92, 230, { ...WEEP, breath: sob(now, 1), k: 0.97 }); person('lady', x0 - 62, 235, { ...WEEP, breath: sob(now, 2) });
    person('lady2', x0 - 22, 230, { k: 0.98, nod: o.look ? -0.02 : 0.2, h1: [6, -40], h2: [-5, -40] }); person('lady3', x0 + 8, 236, o.look ? { nod: 0, h1: [16, -62], h2: [12, -58] } : { ...WEEP, breath: sob(now, 3) });
  };
  /** 瞿昙弥坐在地上，有人扶着 */
  const gotamiDown = (x, now, up = 0) => person('gotami', x, 238, { ...DOWN, lean: lerp(0.5, 0.12, up), nod: lerp(0.5, 0.16, up), h1: up > 0.5 ? [25, -34] : [30, -3], h2: up > 0.5 ? [18, -30] : [24, -3], breath: sob(now, 5) });

  return {
    /** 回城的路，白天：车匿走在前面，马跟着 */
    road({ s, now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dawn' });
      lens(v, 1, () => { box(-1600, 232, 3600, 30, '#c9a884'); for (let n = 0; n < 26; n++) oval(-500 + n * 52 + RN[n] * 20, 238 + RN[n + 9] * 18, 7, 2, '#b8946f'); const go = s < B.dur - 0.1 || true; horse(p.x - 28, 244, now, { go: 0.34, pace: 3.4, nod: 0.42, hand: [83, -48] }); person('chandaka', p.x + 78, 246, { step: go ? now * 3.4 : null, lean: 0.12, nod: 0.3, h2: [-14, -50] }); });
    },
    /** 傍晚：马回头叫，车匿也回头。林子在左边 */
    dusk({ s, now, p, B }) {
      const v = cam(p, now), t = T(B, s, 1, 0.3, 1.8); S.wild(v, now, { time: 'dusk', sun: [60, 128, 20] });
      lens(v, 0.8, () => { for (let n = 0; n < 9; n++) tree(-250 + n * 34 + RN[n] * 14, 222, 1 + RN[n + 9] * 0.5, '#54706a', '#43595a'); });
      lens(v, 1, () => { box(-1600, 232, 3600, 30, '#a87f72'); for (let n = 0; n < 14; n++) { const x = 104 + n * 5.6; limb([[x, 262], [x - 3, 246 - RN[n] * 8]], n % 2 ? '#9ab56a' : '#7f9a56', 3); } S.pond(346, 262, 62, 8, now, 0); const cry = B.p.n === 0 ? Math.max(0, Math.sin(now * 1.5)) : 0; horse(180, 244, now, { face: -1, nod: 0.02 - 0.12 * cry, hand: [-46, -56] }); if (cry > 0.1) for (let n = 0; n < 3; n++) curve(`rgba(255,240,214,${0.6 * cry})`, 2, () => { const r = 9 + n * 8; g.arc(96, 144, r, Math.PI * 0.86, Math.PI * 1.14); });
        person('chandaka', 246, 246, { face: t > 0.5 ? -1 : 1, nod: lerp(0.34, 0.02, t), lean: 0.05, h1: t > 0.5 ? [16, -58] : [6, -40], h2: t > 0.5 ? [9, -44] : [-15, -52] }); if (t > 0.6) tear(236, 154, now); });
    },
    /** 那天夜里。n 0 跑过去；1 蹄子不沾地；2 众神护送 */
    ride({ now, p, B }) {
      const v = cam(p, now), n0 = B.p.n; S.wild(v, now, { time: 'night' });
      lens(v, 1, () => { box(-1600, 232, 3600, 30, '#46507a'); for (let n = 0; n < 16; n++) { const x = 760 - u1(RN[n] + now * 0.55) * 1300; limb([[x, 214 + RN[n + 9] * 46], [x + 50, 214 + RN[n + 9] * 46]], 'rgba(196,208,250,.28)', 2); } for (let n = 0; n < 9; n++) { const x = 800 - u1(n / 9 + now * 0.4) * 1400; S.bush(x, 270, 1.1, '#26485a'); }
        const h = n0 ? 11 + Math.sin(now * 2) * 2 : 0; if (n0) for (let n = 0; n < 5; n++) { oval(140 + n * 30, 246 + Math.sin(now * 3 + n) * 2, 19, 5, 'rgba(236,242,255,.5)'); glow(140 + n * 30, 244, 26, 0.45, '214,232,255'); }
        S.kanthaka(200, 240 - h, 1.15, now, { go: 1, pace: 9, night: 1, hand: [12, -78], rider: () => siddhartha(0, -26, now, { r: 13, bright: 1.2 }) }); person('chandaka', 128, 240 - h * 0.6, { step: now * 10, lean: 0.3, h1: [24, -62], h2: [-14, -52] }); if (n0 === 2) { devas(210, 52, 1, now, 7, 52); devas(210, 96, 0.55, now + 3, 4, 118); } });
    },
    /** 迦毘罗城，花都开着 */
    town({ s, now, p }) {
      const v = cam(p, now); S.city(v, now, { time: 'pale', gateOpen: 0.8 }); lens(v, 0.4, () => box(-1600, -900, 3600, 1000, 'rgba(120,128,140,.2)'));
      lens(v, 1, () => { S.pond(70, 268, 84, 13, now); S.blossom(-20, 262, 0.9, now); S.blossom(356, 264, 1.05, now); const x = lerp(330, 246, ramp(s, 0, 6)); horse(x + 34, 268, now, { k: 0.5, face: -1, go: 0.3, pace: 3.4, nod: 0.45, hand: [72, -44] }); person('chandaka', x - 14, 268, { k: 0.48, face: -1, step: now * 3.4, nod: 0.3 }); });
    },
    /** 街上：车匿牵马往右走；n 0 两边的人看着，1 人跟在后面 */
    street({ s, now, p, B }) {
      const v = cam(p, now); S.street(v, now, { time: 'pale', deck: 0, shift: p.shift });
      lens(v, 1, () => { crowd(-300, 620, 226, 26, 0.86, now, { rows: 1 }); horse(170, 240, now, { go: 0.3, pace: 3.4, nod: 0.45, hand: [80, -48] }); person('chandaka', 272, 242, { step: now * 3.4, nod: 0.38, lean: 0.1, h2: [-14, -50] });
        if (B.p.n === 0) { const o = 60 - p.shift; for (const [who, x, y, f] of [['woman', 330, 236, -1], ['merchant', 366, 240, -1], ['woman2', 398, 236, -1], ['child', 424, 244, -1]]) person(who, x + o * 0.3, y, { face: f, k: who === 'child' ? 0.7 : 1, ...(who === 'child' ? { nod: 0.1 } : WEEP), breath: sob(now, x) }); }
        else { const w = [['man', 84], ['woman', 50], ['merchant', 14], ['man2', -22], ['woman2', -58], ['farmer', -96]]; w.forEach(([who, x], n) => person(who, x, 242 + (n % 2) * 6, { step: now * 4 + n, lean: 0.1, nod: 0.12, h1: n % 3 === 0 ? [30, -74] : [16, -56] })); } });
    },
    /** 车匿转过身，对着跟来的人。n 1 大家都要去林子 */
    shout({ s, now, p, B }) {
      const v = cam(p, now), t = T(B, s, 1, 0.3, 1.6); S.street(v, now, { time: 'pale', deck: 0 });
      lens(v, 1, () => { crowd(-300, 120, 226, 16, 0.86, now, { rows: 1, cheer: t * 0.6 }); horse(300, 240, now, { nod: 0.35, hand: [-52, -60] }); person('chandaka', 226, 244, { face: -1, nod: 0.24, lean: 0.03, h1: [lerp(13, 14, t), -58 - Math.sin(now * 1.6) * 2], h2: [-15, -52] }); tear(219, 157, now, 0.9);
        [['man', 126], ['woman', 92], ['merchant', 58], ['woman2', 24], ['man2', -10], ['farmer', -44]].forEach(([who, x], n) => person(who, x, 242 + (n % 2) * 6, { lean: n === 0 ? 0.14 : 0.05, nod: t ? -0.08 : 0.06, h1: t > 0.1 ? [lerp(18, 26, t), lerp(-60, -92, t) + Math.sin(now * 3 + n) * 3] : n === 0 ? [36, -76 + Math.sin(now * 5) * 2] : n === 2 ? [32, -70] : [14, -50], h2: [10, -44] })); });
    },
    /** 林子边上：衣服、首饰放在地上，光自己走远了 */
    left({ s, now, p }) {
      const v = cam(p, now); S.forest(v, now, { time: 'dusk', deep: 0.6 }); const t = ramp(s, 0.4, 6); lens(v, 1, () => { poly([[120, 222], [330, 222], [350, 262], [60, 262]], '#8a7c62'); siddhartha(lerp(214, 292, t), lerp(176, 168, t), now, { r: lerp(13, 8, t), cool: 1 }); S.footprints(150, lerp(170, 280, t), 236, 9); S.rock(116, 246, 1.5); S.cloth(116, 217, 1.2); S.jewels(148, 250, 1); S.sword(190, 254, 52, 1.45); });
    },
    /** 宫门正面，车匿和马的背影一样小 */
    enter({ s, now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { snow: 1, hills: ['#93a9b8', '#7fa08c'], y: 190 }); lens(v, 0.7, () => { flat(205, '#a9b88c'); mansion(80, 212, 1.1); mansion(320, 212, 1.1); mansion(200, 200, 1.4); }); lens(v, 1, () => { flat(228, '#e6c998'); S.wall(-1500, 1900, 232, 96); S.gate(200, 234, 1.05, { open: 0.92, inside: () => { box(-36, -112, 72, 112, '#f9ebcd'); arch(0, -8, 20, 70, '#7d4a44'); } }); const x = lerp(20, 150, ramp(s, 0, 5.5)); person('guard', 92, 240, { h1: [16, -56], nod: 0.2 }); limb([[108, 242], [108, 132]], '#d8b777', 2.6); person('guard', 310, 240, { face: -1, h1: [16, -56], nod: 0.2 }); limb([[294, 242], [294, 132]], '#d8b777', 2.6); horse(x - 52, 262, now, { k: 0.95, go: s < 5.3 ? 0.3 : 0, pace: 3.4, nod: 0.5, hand: [82, -48] }); person('chandaka', x + 44, 264, { k: 0.92, step: s < 5.3 ? now * 3.4 : null, nod: 0.36, h2: [-13, -50] }); });
    },
    /** 楼上一排窗子。n 1 看见是空的，一扇一扇关上 */
    windows({ s, now, p, B }) {
      const v = cam(p, now); S.sky('day', v, now, { snow: 0, hills: null }); lens(v, 1, () => {
        box(-1500, -30, 3400, 262, '#f9ebcd'); box(-1500, 176, 3400, 6, '#c4633f'); vault(-1500, 1900, -28, 26, '#c4633f', '#9f4a30'); flat(230, '#e6c998');
        for (let n = -5; n < 10; n++) { const x = 40 + n * 80, i = n + 5, op = B.p.n ? 1 - ramp(s, 0.7 + (i % 5) * 0.55, 1.4 + (i % 5) * 0.55) : ramp(s, 0.2 + (i % 4) * 0.2, 1.1 + (i % 4) * 0.2);
          g.save(); g.beginPath(); g.rect(x - 26, 52, 52, 96); g.clip(); arch(x, 150, 28, 100, '#7d4a44'); const lady = ['lady', 'lady2', 'lady3', 'lady4', 'lady5'][i % 5], e = B.p.n ? 1 : op; if (op > 0.02) { person(lady, x - 11, 196 + (1 - e) * 14, { k: 0.88, nod: B.p.n ? 0.42 : 0.12, lean: 0.12, h1: B.p.n ? [13, -87] : [22, -72], h2: B.p.n ? [10, -84] : [18, -66], face: i % 2 ? 1 : -1 }); if (i % 2) person(['nurse', 'lady5', 'lady2'][i % 3], x + 13, 194 + (1 - e) * 14, { k: 0.86, face: -1, nod: 0.2 }); }
          g.restore(); for (const d of [-1, 1]) { const w = 28 * (1 - op * 0.8); poly([[x + d * 28, 50], [x + d * (28 - w), 50 + op * 6], [x + d * (28 - w), 150 - op * 4], [x + d * 28, 150]], '#3a979c'); for (let q = 0; q < 6; q++) limb([[x + d * 26, 62 + q * 15], [x + d * (30 - w), 63 + q * 15]], '#2b777c', 2); } box(x - 34, 148, 68, 8, '#c4633f', 2); limb([[x - 30, 48], [x + 30, 48]], '#c4633f', 5); }
        horse(lerp(300, 236, B.p.n ? 1 : ramp(s, 0, 5)), 248, now, { k: 0.72, face: -1, go: B.p.n ? 0 : 0.3, pace: 3.4, nod: 0.4, hand: [80, -48] }); person('chandaka', lerp(300, 236, B.p.n ? 1 : ramp(s, 0, 5)) - 68, 249, { k: 0.72, face: -1, nod: 0.4, step: B.p.n ? null : now * 3.4 }); });
    },
    /** 神庙：国王对着火念祷词；n 1 投进最后一份，听见哭声转过身 */
    temple({ s, now, p, B }) {
      const v = cam(p, now), t = T(B, s, 1, 2.6, 4); S.palace(v, now, { time: 'dusk', lamps: 1, drapes: 0, x0: 40 }); dusky(0.5);
      lens(v, 1, () => { for (let n = 0; n < 3; n++) box(222 - n * 10, 206 + n * 9, 76 + n * 20, 10, ['#c98a5a', '#b07548', '#96603c'][n]); blaze(260, 207, 42, 50 + (B.p.n ? 22 * ramp(s, 1, 1.6) * (1 - ramp(s, 2.4, 3.6)) : 0), now); for (let n = 0; n < 8; n++) { const u = u1(RN[n] + now * 0.2); oval(260 + Math.sin(now + n) * 12 * u, 160 - u * 150, 8 + u * 14, 6 + u * 9, `rgba(230,200,190,${0.2 * (1 - u)})`); }
        person('brahmin', 338, 234, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, h1: [20, -38], h2: [16, -36] }); person('brahmin', 384, 236, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, h1: [20, -38], h2: [16, -36] }); S.bowl(214, 238, 1); 
        if (B.p.n === 0) person('king', 160, 234, { sit: 1, seat: 14, lean: 0.12, nod: 0.24 + 0.04 * Math.sin(now * 1.4), h1: [23, -56], h2: [22, -54], breath: Math.sin(now * 1.3) });
        else person('king', 172 - 46 * ramp(s, 3.6, 5.6), 234, { face: t > 0.5 ? -1 : 1, lean: t > 0.5 ? 0.06 : 0.14, nod: t > 0.5 ? -0.05 : 0.12, step: s > 3.6 && s < 5.5 ? now * 6 : null, h1: t < 0.5 ? [lerp(20, 42, ramp(s, 0.3, 1.2)), -56] : [10, -46], h2: t < 0.5 ? [16, -50] : undefined }); });
    },
    /** 院子：马进来了，叫；鸟和马厩里的马应它；女人们跑出来。车匿停在 186，马停在 270 */
    yard({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, t = T(B, s, 0, 0, 3.2), run = T(B, s, 2, 0.1, 2.6); yard(v, now, 'day', { flap: n0 === 1 ? 1 : 0 });
      lens(v, 1, () => { const o = (1 - t) * 190, go = t > 0.01 && t < 0.98, cry = (n0 === 0 && s > 3.4) || n0 === 1 ? 0.5 + 0.5 * Math.sin(now * 2) : 0; horse(270 + o, 240, now, { face: -1, go: go ? 0.32 : 0, pace: 3.8, nod: go || n0 > 1 ? 0.3 : 0.02 - 0.12 * cry, hand: [70, -50] }); if (cry > 0.1) for (let n = 0; n < 3; n++) curve(`rgba(255,250,232,${0.75 * cry})`, 2.4, () => { g.arc(186, 126, 10 + n * 9, Math.PI * 0.84, Math.PI * 1.14); });
        person('chandaka', 186 + o, 243, { face: -1, step: go ? now * 3.8 : null, nod: 0.36, h1: [5, -40], h2: [-8, -48] });
        if (n0 >= 2) [['lady', 92, 238], ['lady3', 58, 232], ['nurse', 26, 238], ['lady2', -8, 232], ['lady4', -40, 238], ['gotami', 118, 233]].forEach(([who, x, y], n) => { const q = n0 > 2 ? 1 : ramp(s, 0.1 + n * 0.12, 2.3 + n * 0.16), mv = q < 0.98; person(who, x - (1 - q) * 210, y, { step: mv ? now * 9 + n : null, lean: mv ? 0.2 : 0.02, nod: mv ? -0.08 : 0.1, h1: mv ? [30, -72] : [17, -62], h2: mv ? [24, -66] : [12, -56] }); }); });
      portal(v);
    },
    /** 屋里：听见马叫，都站起来往外跑 */
    rooms({ s, now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { couch(90, 232, 1.05); [['lady2', 74, 214, 1.4], ['lady', 150, 236, 0.8], ['lady5', 214, 238, 1.1], ['lady3', 268, 234, 0.6]].forEach(([who, x, y, a], n) => { const u = ramp(s, a, a + 0.7), r = ramp(s, a + 0.9, a + 3.4); person(who, x + r * 330, lerp(y, 236, u), { sit: 1 - u, seat: n ? 12 : 20, nod: lerp(0.5, -0.08, ramp(s, 0.3, a)), step: r > 0.01 ? now * 9 + n : null, lean: r > 0.01 ? 0.18 : 0.04, h1: r > 0.01 ? [30, -70] : undefined }); }); });
    },
    /** 院子里：瞿昙弥倒下，耶输陀罗走出来对着车匿、对着马。n 4 她把手放在鞍子上 */
    ask({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, fall = T(B, s, 0, 0.6, 1.8), out = T(B, s, 2, 0.2, 3), over = n0 >= 4 ? (n0 === 4 ? ramp(s, 0, 1.4) : 1) : 0; yard(v, now);
      lens(v, 1, () => {
        women(now, 0); person('nurse', 40, 230, { nod: 0.2, h1: [17, -58], h2: [13, -54] }); if (fall < 0.4) person('gotami', 78, 237, { lean: 0.1 + fall * 0.6, h1: [36, -78], h2: [30, -84], nod: -0.05 }); else { const q = ramp(fall, 0.4, 1); person('gotami', 78, 238, { ...DOWN, sit: q, seat: lerp(30, 11, q), lean: lerp(0.3, 0.5, q), h1: [lerp(36, 32, q), lerp(-60, -3, q)], h2: [lerp(30, 26, q), lerp(-60, -3, q)], breath: sob(now, 5) }); }
        horse(270, 240, now, { face: -1, nod: n0 >= 5 ? 0.62 : 0.34, hand: [64, -50], lift: 0 });
        const cx = lerp(186, 176, over); person('chandaka', cx, 243, { face: over > 0.5 ? 1 : -1, ...(n0 >= 3 ? WEEP : { nod: 0.4 }), breath: sob(now, 7) });
        if (n0 >= 2) { const x = over > 0 ? lerp(128, 232, over) : lerp(-30, 128, out), mv = (out > 0.01 && out < 0.97) || (over > 0.01 && over < 0.97), up = Math.sin(now * 2.2) * 2; person('yasodhara', x, 240, { step: mv ? now * 5 : null, lean: n0 === 3 ? 0.08 : 0.02, nod: over > 0.5 ? 0.12 : 0.02, h1: over > 0.6 ? (n0 === 4 ? [33, -84] : n0 === 5 ? [21, -92 + up] : [28, -62]) : n0 === 3 ? [28, -62 + up] : [10, -44], h2: n0 === 3 ? [14, -48] : undefined, breath: Math.sin(now * 2.4) * 1.1 }); if (n0 === 3) { tear(140, 146, now, 0.95); } }
        if (n0 === 4) siddhartha(270, 128, now, { r: 12, a: 0.75 * (1 - ramp(s, 0.6, 2.8)), bright: 0.8 }); // 他坐过的地方，暗下去
      }); portal(v);
    },
    /** 那天夜里她的屋子。n 0 光从门外过去；1 一个贼抱着宝盒翻窗 */
    asleep({ s, now, p, B }) {
      const v = cam(p, now), th = B.p.n === 1; S.palace(v, now, { time: 'night', lamps: 0, x0: 10 }); 
      lens(v, 1, () => { const wx = 300; arch(wx, 212, 40, 142, '#443363'); arch(wx, 208, 34, 130, th ? '#4a5fa6' : '#1b2858'); if (th) glow(wx, 140, 70, 0.7, '190,206,250'); for (let n = 0; n < 8; n++) oval(wx - 22 + RN[n + 4] * 44, 100 + RN[n + 14] * 60, 1, 1, '#f0ecff');
        if (!th) { const x = lerp(wx - 30, wx + 60, ramp(s, 1.4, 6)); g.save(); g.beginPath(); g.rect(wx - 30, 80, 58, 128); g.clip(); siddhartha(x, 160, now, { r: 11, bright: 0.9 }); g.restore(); } else { const u = ramp(s, 0.4, 4.4); g.save(); g.beginPath(); g.rect(60, 60, 320, 220); g.clip(); person('thug', lerp(226, 290, u), lerp(238, 206, ramp(u, 0.4, 0.8)), { step: u < 0.98 ? now * 4 : null, lean: 0.24, nod: 0.12, h1: [26, -58], h2: [22, -50] }); const bx = lerp(226, 290, u) + 29, by = lerp(238, 206, ramp(u, 0.4, 0.8)) - 58; box(bx - 13, by - 9, 28, 17, '#a8693c', 2); limb([[bx - 13, by - 3], [bx + 15, by - 3]], '#f4cf7d', 2.4); glow(bx, by - 10, 24, 0.8); g.restore(); }
        box(wx - 42, 206, 84, 10, '#a8693c', 2); couch(150, 232, 1.2, '#8a5a78', '#6e2a4c'); sleeper('yasodhara', 150, 190, 1.02, now); lampstand(56, 234, 1, now, th ? 0.25 : 0.5); }); dusky(0.35);
    },
    /** 夜里：车匿把马牵到光的跟前 */
    fetch({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0, 4.2), x = lerp(-30, 128, t); yard(v, now, 'night', { stable: 1 }); lens(v, 1, () => { siddhartha(282, 160, now, { r: 13, bright: 1.1 }); S.kanthaka(x - 24, 240, 1.1, now, { go: t < 0.98 ? 0.32 : 0, pace: 4, night: 1, nod: 0.12, hand: [80, -52] }); person('chandaka', x + 76, 243, { step: t < 0.98 ? now * 4 : null, lean: 0.14, nod: 0.1, h1: [18, -56], h2: [-14, -54] }); for (let n = 0; n < 6; n++) { const u = u1(now * 0.4 + n / 6); limb([[x - 110 + u * 60, 170 + n * 9], [x - 84 + u * 60, 170 + n * 9]], `rgba(214,232,255,${0.5 * Math.sin(Math.PI * u) * (t < 0.98 ? 1 : 0)})`, 2); } }); portal(v, 'night');
    },
    /** 城门自己开了；守夜的人都睡着 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), o = T(B, s, 0, 1, 4.4); S.sky('night', v, now, { sun: [330, 20, 14], snow: 1, hills: ['#232c60', '#20264f'], y: 190 }); lens(v, 1, () => { flat(228, '#3b3a62'); S.wall(-1500, 1900, 232, 116, 1); if (o > 0.02) { glow(200, 170, 190, 0.8 * o, '255,226,160'); } S.gate(200, 234, 1.2, { open: o, night: 1, inside: () => { box(-40, -120, 80, 120, '#f3c98a'); oval(0, -14, 60, 22, '#c99a6a'); poly([[-12, 0], [12, 0], [4, -26], [-3, -26]], '#ecd2a0'); glow(0, -50, 60, 0.9 * o, '255,240,196'); } });
        if (o > 0.05) poly([[158, 236], [242, 236], [300, 330], [100, 330]], `rgba(255,226,160,${0.34 * o})`);
        for (const [x, f, k] of [[332, -1, 1], [370, -1, 0.98], [72, 1, 1], [34, 1, 0.98]]) { person('guard', x, 244, { face: f, k, sit: 1, seat: 13, lean: 0.24, nod: 0.62 + Math.sin(now * 1.1 + x) * 0.03, h1: [24, -18], h2: [18, -14], breath: Math.sin(now * 1.1 + x) }); limb([[x + f * 26, 246], [x + f * 6, 136]], '#c9a86a', 2.6); }
        S.kanthaka(196, 262, 0.92, now, { night: 1, nod: 0.05, go: B.p.n ? 0 : 0, hand: [10, -76], rider: () => siddhartha(0, -24, now, { r: 13, bright: 1.2 }) }); person('chandaka', 134, 264, { k: 0.9, nod: -0.1, h1: [22, -72], h2: [14, -50] }); });
    },
    /** 车匿讲那天夜里的事。n 1 耶输陀罗低下头；2 女人们都在听 */
    tell({ s, now, p, B }) {
      const v = cam(p, now), t = T(B, s, 1, 0.8, 3); yard(v, now); lens(v, 1, () => { women(now, 6, { look: 1 }); person('nurse', 48, 229, { nod: 0.04, h1: [17, -62], h2: [13, -56] }); gotamiDown(74, now, 0.2); horse(276, 240, now, { face: -1, nod: 0.4, hand: [64, -50] }); person('chandaka', 204, 243, { face: -1, nod: B.p.n ? 0.1 : 0.36, h1: B.p.n === 2 ? [28, -72 - Math.sin(now * 1.6) * 3] : [20, -66], h2: B.p.n === 2 ? [14, -50] : [18, -64], breath: sob(now, 2) * 0.6 }); person('yasodhara', 126, 240, { nod: lerp(0, 0.36, t), h1: [lerp(18, 9, t), lerp(-52, -42, t)], h2: [lerp(12, 5, t), lerp(-48, -41, t)], breath: Math.sin(now * 1.4) }); }); portal(v);
    },
    /** 林子的地：hair 是瞿昙弥想象的样子：割下的卷发和头冠散在泥地里；石头、荆棘和一串脚印 */
    soil({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.4, ground: '#a8936e' }); lens(v, 1, () => { if (p.hair > 0.02) fade(p.hair, () => { oval(134, 254, 66, 11, '#7d6547');
        // 割下的长发散了一地：一缕一缕分开，梢上打着卷
        [[106, 247, -0.42, 1], [118, 261, 0.2, -1], [134, 244, 0.12, 1], [146, 262, -0.16, 1], [160, 249, 0.34, -1], [172, 259, -0.3, 1]].forEach(([x, y, r, d], n) => put(x, y, 0.95 + RN[n] * 0.25, () => { for (let m = 0; m < 9; m++) { const q = m / 8 - 0.5, L = 24 + RN[n * 9 + m] * 14; curve(m % 4 === 2 ? '#5b4754' : ['#1c1620', '#2a2029', '#30242e'][(n + m) % 3], m % 4 === 2 ? 1 : 1.9, () => { g.moveTo(-22, q * 3); g.bezierCurveTo(-10, (q * 8 - 8) * d, 2, (q * 10 + 8) * d, L * 0.55, q * 13 * d); g.quadraticCurveTo(L * 0.8, (q * 16 - 6) * d, L, (q * 20 + 1) * d); }); } }, r));
        put(62, 250, 0.8, () => { oval(0, 6, 25, 4, '#6b553b'); poly([[-20, 4], [20, 4], [24, -17], [11, -6], [0, -24], [-11, -6], [-24, -17]], '#f0b451'); limb([[-20, 2], [20, 2]], '#c98a35', 4); for (const x of [-24, 0, 24]) oval(x, x ? -18 : -25, 2.6, 2.6, '#fdf0c8'); oval(0, -5, 3.4, 3.4, '#c2413c'); }, -0.35); }); S.rock(-6, 236, 1.2); S.rock(214, 262, 0.7); S.rock(322, 238, 1); S.rock(262, 268, 0.9); S.footprints(190, 300, 246, 8, 'rgba(110,62,50,.7)'); for (const x of [214, 248, 296, 340, 386]) for (const [a, b] of [[-14, -18], [-3, -26], [9, -20], [16, -9]]) { limb([[x, 250], [x + a, 250 + b]], '#6d5238', 2.4); limb([[x + a * 0.6, 250 + b * 0.6], [x + a * 0.6 + 5, 250 + b * 0.6 - 4]], '#6d5238', 1.8); limb([[x + a * 0.8, 250 + b * 0.8], [x + a * 0.8 - 4, 250 + b * 0.8 - 4]], '#6d5238', 1.8); } siddhartha(318, 178, now, { r: 12, cool: 1 }); });
    },
    /** 林子里的雨夜；n 1 地上只铺着一块布 */
    rain({ now, p, B }) {
      const v = cam(p, now), n1 = B.p.n === 1; S.forest(v, now, { time: 'night', deep: 0.7 }); lens(v, 1, () => { if (n1) { shape('#b9a078', () => { g.moveTo(132, 240); g.lineTo(262, 236); g.lineTo(280, 250); g.lineTo(140, 256); }); curve('#8f7a58', 1.8, () => { g.moveTo(150, 248); g.quadraticCurveTo(200, 242, 262, 245); }); siddhartha(200, 232, now, { r: 12, bright: 0.7, cool: 1 }); for (let n = 0; n < 7; n++) S.rock(96 + n * 38, 268 + (n % 2) * 8, 0.36, '#5f6a90', '#4a5478'); } else { siddhartha(200, 192, now, { r: 13, bright: 0.8, cool: 1 }); for (let n = 0; n < 70; n++) { const y = u1(RN[n] + now * 1.3) * 420 - 140, x = -260 + RN[n + 90] * 920 - y * 0.16; limb([[x, y], [x - 3, y + 17]], 'rgba(190,214,250,.55)', 1.7); } for (let n = 0; n < 12; n++) { const u = u1(RN[n + 3] + now * 1.1); oval(-60 + RN[n + 33] * 520, 240 + RN[n + 53] * 26, 9 * u, 2.6 * u, `rgba(190,214,250,${0.4 * (1 - u)})`); } } }); dusky(0.4);
    },
    /** 人家门口，一只空碗 */
    alms({ now, p }) {
      const v = cam(p, now); S.street(v, now, { time: 'pale', deck: 0 }); lens(v, 1, () => { box(236, 84, 150, 144, '#f0c79a'); box(356, 84, 30, 144, '#d2a273'); vault(236, 386, 86, 20, '#c4633f', '#9f4a30'); arch(296, 228, 30, 106, '#5f3a38'); person('woman2', 294, 230, { face: -1, nod: 0.14, h1: [10, -46], h2: [6, -44] }); box(256, 226, 82, 10, '#c9a06a', 2); siddhartha(176, 182, now, { r: 13, bright: 0.8, cool: 1 }); S.bowl(222, 246, 1.5, 0); });
    },
    /** 院子的傍晚：瞿昙弥坐起来，耶输陀罗倒在地上，孩子去抓马鞍上的穗子 */
    sit({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, sink = T(B, s, 2, 0.4, 2), come = T(B, s, 4, 0, 2), grab = n0 === 5 ? ramp(s, 0.4, 2) : 0; yard(v, now, 'dusk');
      lens(v, 1, () => {
        // 抱在一起的两对
        person('lady4', -86, 231, { ...WEEP, breath: sob(now, 1) }); person('lady', -56, 234, { face: -1, nod: 0.5, lean: 0.16, h1: [26, -62], h2: [24, -70], breath: sob(now, 2) }); person('lady2', -20, 231, { nod: 0.46, lean: 0.14, h1: [25, -64], h2: [24, -72], breath: sob(now, 3) }); person('lady3', 10, 234, { face: -1, ...WEEP, breath: sob(now, 4) });
        gotamiDown(52, now, 0.85); if (n0 < 4) person('nurse', 30, 236, { nod: 0.36, lean: 0.24, h1: [26, -52], h2: [22, -46] });
        horse(270, 240, now, { face: -1, nod: 0.5, hand: [-40, -66], lift: grab }); person('chandaka', 330, 243, { face: -1, ...WEEP, breath: sob(now, 7) });
        const yx = 138; if (sink < 0.35) person('yasodhara', yx, 240, { lean: sink * 0.5, nod: 0.2 + sink, h1: [12, -50], h2: [8, -48] }); else { const q = ramp(sink, 0.35, 1), up = n0 === 3 || n0 === 5 ? 1 : 0, away = n0 === 6 || n0 === 7; person('yasodhara', yx, 242, { face: away ? -1 : 1, sit: q, seat: lerp(32, 11, q), lean: up ? 0.08 : 0.34, nod: up ? -0.04 : 0.42, h1: n0 >= 6 ? [22, -53] : up ? [22, -48] : [lerp(20, 28, q), lerp(-50, -5, q)], h2: n0 >= 6 ? [19, -50] : up ? [19, -45] : [lerp(12, 20, q), lerp(-50, -6, q)], breath: sob(now, 9) * (n0 === 7 ? 1.8 : 1) }); if (n0 === 3) tear(145, 180, now, 0.9); }
        if (n0 >= 4) { const x = lerp(30, 199, come), mv = come > 0.01 && come < 0.98; person('nurse', x, 238, { step: mv ? now * 5 : null, nod: 0.14, h1: [24, -57], h2: [15, -52] }); baby(x + 25, 177, 0.96, now); if (n0 >= 5) { const hx = lerp(x + 40, 251, grab), hy = lerp(170, 184, grab); limb([[x + 33, 173], [(x + 33 + hx) / 2, (173 + hy) / 2 - 3], [hx, hy]], '#a86c46', 4.4); oval(hx, hy, 3.4, 3.4, '#c98d63'); for (const a of [-0.2, 0.5, 1.2]) limb([[hx, hy], [hx + 5 * Math.cos(a), hy + 5 * Math.sin(a)]], '#c98d63', 1.7); } }
      }); portal(v, 'dusk');
    },
    /** 从前的国王带着妻子一起走进林子 */
    couple({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0, 6.6); S.forest(v, now, { time: 'day', deep: 0.4 }); lens(v, 1, () => { poly([[-600, 232], [1200, 232], [1200, 258], [-600, 258]], '#c9b585'); S.leafhut(352, 234, 1.1); S.deer(420, 240, 0.9, now, -1); const x = lerp(90, 218, t); person('lady5', x - 40, 246, { step: t < 0.98 ? now * 4 + 1 : null, h1: [32, -46], h2: [8, -42], nod: 0.03 }); person('bimbisara', x, 247, { step: t < 0.98 ? now * 4 : null, h1: [20, -62], h2: [-10, -45] }); limb([[x + 20, 248], [x + 20, 160]], '#8a5a34', 3.2); });
    },
    /** 从前吵嘴的一个傍晚：她背对着那团光 */
    quarrel({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 2.6, 5); S.terrace(v, now, { time: 'dusk' }); lens(v, 1, () => { person('yasodhara', 156, 236, { face: -1, nod: -0.06 + t * 0.12, h1: [17, -58], h2: [-1, -57], lean: -0.04 }); siddhartha(lerp(262, 222, t), 160, now, { r: 13 }); S.jewels(300, 244, 0.9); });
    },
    /** 国王从左边走进院子，看见空鞍子，倒下去。n 4 求车匿 */
    king({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, come = T(B, s, 0, 0, 3), fall = T(B, s, 1, 0.5, 1.9), hold = T(B, s, 2, 0.2, 1.6); yard(v, now, 'dusk');
      lens(v, 1, () => {
        person('lady4', -92, 231, { ...WEEP, breath: sob(now, 1) }); person('lady', -62, 234, { ...WEEP, breath: sob(now, 2) }); person('gotami', -30, 231, { ...WEEP, breath: sob(now, 3) }); horse(268, 240, now, { face: -1, nod: n0 >= 2 ? 0.8 : 0.45, hand: [-40, -66] }); person('chandaka', 330, 243, { face: -1, ...(n0 < 0.5 ? { nod: n0 ? 0.2 : 0.34, h1: [27, -50 - (n0 ? 8 : 0)], h2: [23, -46 - (n0 ? 8 : 0)] } : n0 < 1 ? { nod: n0 > 0.7 ? 0.5 : 0.4, h1: [27, -50], h2: [23, -46] } : n0 === 4 ? { nod: 0.42, h1: [18, -62], h2: [16, -60] } : WEEP), breath: sob(now, 7) }); if (n0 < 1) { const jy = n0 === 0.4 ? 176 : 184; glow(302, jy, 40, 0.8, '255,246,214'); oval(302, jy, 5.4, 5.4, '#fffdf2'); } person('yasodhara', 368, 236, { face: -1, ...WEEP, breath: sob(now, 9) });
        const x = lerp(-10, 108, come), mv = come > 0.01 && come < 0.98; for (const [who, dx] of [['page', -34], ['brahmin', 34]]) person(who, n0 >= 1 ? 108 + dx - (dx > 0 ? 8 : 0) : x - 44 + dx * 0.4, 232, { step: mv ? now * 5 + dx : null, face: dx > 0 && n0 >= 1 ? -1 : 1, lean: hold * 0.34, nod: 0.2 + hold * 0.2, h1: [lerp(12, 25, hold), lerp(-46, -40, hold)], h2: [lerp(8, 21, hold), lerp(-44, -36, hold)] });
        if (fall < 0.3) person('king', x, 238, { step: mv ? now * 5 : null, nod: 0, lean: 0.06 - fall * 0.3, h1: n0 >= 1 ? [26, -70] : [14, -52] }); else { const q = ramp(fall, 0.3, 1), up = hold; person('king', 108, 242, { sit: q, seat: lerp(34, 11, q), lean: lerp(0.4, 0.14, up), nod: lerp(0.42, n0 === 3 ? 0.02 : 0.1, up), h1: up > 0.5 ? [n0 === 4 ? 40 : 34, (n0 === 4 ? -62 : -44) + Math.sin(now * 2) * 2] : [32, -8], h2: up > 0.5 ? [22, -34] : [-14, -6], breath: sob(now, 6) }); if (up > 0.5) tear(120, 186, now, 0.9); }
      }); portal(v, 'dusk');
    },
    /** 从前在战场上：国王骑着犍陟 */
    war({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { sun: [310, 110, 20], hills: ['#a06a80', '#8a5a6a'], y: 196 }); lens(v, 0.7, () => { flat(206, '#b98a68'); for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) S.soldier(-300 + n * 30 + r * 9, 212 + r * 8, 1.5, r % 2 ? '#8c3340' : '#a8543a', '#5a3040'); for (let n = 0; n < 7; n++) S.banner(-240 + n * 130, 214, 62, n % 2 ? '#c2413c' : '#e9a53f', now); }); lens(v, 1, () => { flat(228, '#c99a70'); dust(40, 254, 180, now, 1); S.kanthaka(200, 244, 1.3, now, { go: 1, pace: 8, hand: [20, -92], rider: () => { person('king', -3, 14, { k: 0.86, sit: 1, seat: 24, lean: 0.1, h1: [30, -78], h2: [22, -46] }); limb([[24, -53], [58, -76]], '#e9eef0', 3.4); limb([[20, -58], [28, -48]], '#f0b451', 4); } }); });
    },
    /** 从前的国王丢下王位：椅子空着，压坏的花环在地上，人往林子走 */
    garland({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.4, 6.4); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { throne(110, 232, 1.05); g.save(); arch(330, 226, 46, 156, '#c9603f'); g.beginPath(); g.rect(288, 70, 84, 156); g.clip(); arch(330, 226, 40, 146, '#c4d79a'); for (let n = 0; n < 4; n++) tree(298 + n * 24, 222, 0.8, '#5d9a68', '#4a8252'); g.restore(); person('bimbisara', lerp(190, 306, t), 238, { step: t < 0.98 ? now * 4 : null, nod: 0.02, h1: [18, -50] }); put(176, 256, 1.1, () => { curve('#5d9a62', 3, () => { g.moveTo(-26, 0); g.bezierCurveTo(-20, -12, 6, 6, 24, -5); g.bezierCurveTo(30, 5, -4, 10, -26, 0); }); for (const [x, y, c] of [[-26, 0, '#e8736a'], [-15, -5, '#f3b84a'], [-3, -2, '#e8736a'], [9, 0, '#fdf3de'], [23, -5, '#f3b84a'], [18, 5, '#e8736a'], [2, 7, '#f3b84a'], [-12, 5, '#fdf3de'], [40, 6, '#e8736a'], [-42, 7, '#f3b84a']]) oval(x, y, 5, 3, c); }); });
    },
    /** 王子出生那年：国王抱着孩子，阿私陀在说话 */
    asita({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { box(262, 218, 52, 14, '#c98a3c', 3); person('asita', 292, 219, { face: -1, sit: 1, seat: 18, lean: 0.14, nod: 0.12, h1: [33, -52 - Math.sin(now * 1.7) * 3], h2: [13, -26] }); limb([[326, 232], [332, 150]], '#8a5a34', 3.4); person('king', 188, 234, { nod: 0.3, h1: [24, -49], h2: [15, -44], breath: Math.sin(now) }); S.swaddle(213, 181, 1, now); }); dusky(0.3, '90,50,20');
    },
    /** 大臣和国师。n 1 国王抬头；2 上车出宫门；3 国王站起来，和女人们走开 */
    go({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, come = T(B, s, 0, 0, 2.6), drive = n0 === 2 ? ramp(s, 0.8, 7) : n0 > 2 ? 1 : 0, rise = T(B, s, 3, 0.2, 1.6), away = n0 === 3 ? ramp(s, 2, 5.6) : 0; yard(v, now, 'dusk');
      lens(v, 1, () => {
        horse(286, 238, now, { face: -1, nod: 0.6, rein: 0 }); if (n0 === 2) { const x = lerp(404, 560, drive); cart(x, 262, 0.92, now, { go: drive > 0.02 && drive < 0.98 ? 1 : 0, over: () => { person('minister', -8, 8, { k: 0.94, sit: 1, seat: 14, lean: 0.12, h1: [28, -46], h2: [24, -42] }); person('priest', -30, 8, { k: 0.92, sit: 1, seat: 14, lean: 0.1 }); } }); if (drive > 0.05) dust(x - 190, 262, 150, now, 1); }
        const wx = -away * 60; person('lady', -56 + wx, 233, { face: away ? -1 : 1, ...WEEP, step: away > 0.02 && away < 0.98 ? now * 4 : null }); person('gotami', -20 + wx, 236, { face: away ? -1 : 1, nod: 0.3, step: away > 0.02 && away < 0.98 ? now * 4 + 1 : null, h1: [15, -56], h2: [11, -52] }); person('yasodhara', 28 + wx * 0.3, 234, { nod: 0.3, h1: [9, -44], h2: [5, -42] });
        const kx = 84; if (rise < 0.9) person('king', kx, 242, { sit: 1 - rise, seat: lerp(11, 34, rise), lean: lerp(0.24, 0.1, n0 ? 1 : 0), nod: n0 ? -0.08 : 0.34, h1: n0 === 1 ? [36, -52 + Math.sin(now * 2) * 3] : [24, -20], h2: [18, -17], breath: sob(now, 6) }); else person('king', kx + wx, 240, { face: away > 0.01 ? -1 : 1, step: away > 0.02 && away < 0.98 ? now * 4 : null, nod: 0.2, lean: 0.08 });
        if (n0 < 2) { const o = (1 - come) * 200, mv = come > 0.01 && come < 0.98; person('priest', 150 + o, 240, { face: -1, step: mv ? now * 5 : null, nod: 0.24, lean: 0.12, h1: [n0 ? 12 : 24, -52], h2: [10, -46] }); person('minister', 190 + o, 235, { face: -1, step: mv ? now * 5 + 1 : null, nod: 0.18, h1: n0 ? [18, -62] : [14, -50], h2: n0 ? [16, -60] : [10, -47] }); }
      }); portal(v, 'dusk');
    },
    /** 最后：耶输陀罗卸下空鞍子，抱着它看宫门外 */
    last({ s, now, p, B }) {
      const v = cam(p, now), n0 = B.p.n, off = n0 ? 1 : ramp(s, 2.4, 3.6), w = n0 ? ramp(s, 0, 3.4) : 0; yard(v, now, 'dusk');
      lens(v, 1, () => { dust(480, 256, 300, now, n0 ? 1 - 0.4 * ramp(s, 3, 8) : 0.8, '246,206,164'); horse(280, 238, now, { face: -1, nod: 0.45, rein: 0, saddle: off > 0.5 ? 0 : 1 }); const x = lerp(236, 392, w), mv = w > 0.01 && w < 0.98, hy = off > 0.5 ? lerp(-82, -58, ramp(off, 0.5, 1)) : -78; person('yasodhara', x, 244, { step: mv ? now * 4 : null, nod: n0 && !mv ? -0.04 : 0.24, lean: 0.03, h1: off > 0.5 ? [32, hy + 10] : [36, -66 + Math.sin(now * 5) * 3], h2: off > 0.5 ? [16, hy + 12] : [30, -58] }); if (off > 0.5) { saddleOff(x + 24, 244 + hy + 1, 0.92, now); limb([[x + 10, 244 + hy + 15], [x + 33, 244 + hy + 12]], '#b57c55', 6.4); } }); portal(v, 'dusk');
    },
  };
};
export const createFilm = (g, o = {}) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
