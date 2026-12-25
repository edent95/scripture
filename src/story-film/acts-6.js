// 《使徒行传》第 6 章，「讲成故事」的写法：一只空着的碗，挑出了七个人；第一个是司提反。他把碗盛满，走上街头，没有人辩得过他，于是有人编了一句话，把他推到公会中间。
// 布景在 acts-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK, COUNCIL, STREET, UPPER, actsStage } from './acts-stage.js';
import { RN, chain } from './people.js';

// ── 这几章共用的小零件（人群里轻一点的大人、饼和篮子、特写的手、长凳上的长老）──
const TONES = { day: null, dawn: [0.98, 0.84, 0.82], dusk: [0.93, 0.72, 0.66], night: [0.34, 0.37, 0.62] };
const ROBES = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#d8b060', '#9a8f7a', '#7f9fb8', '#c98a4a', '#7a8f5a', '#d8c9a8'], WRAPS = ['#e6dcc4', '#b4c8d0', '#d8c0a8', '#c8d0b4', '#dcb8b4', '#efe6d2'], SKINS = ['#a26a44', '#94603d', '#b07850'];
const wrapN = (n, m) => ((n % m) + m) % m;
const extras = (S, K) => {
  const { poly, limb, box, oval, glow, put, lens, person } = S;
  const tone = (time) => { const m = TONES[time]; return (hex) => (m ? `rgb(${m.map((k, i) => Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * k)).join(',')})` : hex); };
  /** 人群里的一个人（比 person 轻）：脚底 (x, y)，站着约 104k 高。sit 只露上身；arm 举手 0–1；point 往前指 0–1；nod 低头 */
  const folk = (x, y, k, i, { face = 1, arm = 0, point = 0, nod = 0, t = (c) => c, white = 0, sway = 0, load = 0 } = {}) => put(x, y, k, () => {
    const c = t(white ? '#f4eee0' : ROBES[wrapN(i, 10)]), d = t(white ? '#cfc8b4' : '#6a5444'), s = t(SKINS[wrapN(i, 3)]), w = t(white ? '#fbf7ec' : WRAPS[wrapN(i * 5 + 2, 6)]), h = t('#2a1c1a'), bare = !white && wrapN(i * 3, 4) === 0;
    if (load) { oval(-15, -66, 13, 17, t('#a8845a')); limb([[-24, -72], [-6, -60]], t('#7a5a3a'), 2); }
    poly([[-12, -2], [-9, -46], [-13, -74], [-7, -80], [7, -80], [13, -74], [9, -46], [13, -2]], c); poly([[-12, -2], [-9, -46], [-12, -72], [-5, -60], [-3, -2]], 'rgba(40,24,40,.16)'); limb([[-9, -46], [9, -46]], d, 4); limb([[-5, -1], [-1, -1]], s, 4); limb([[5, -1], [10, -1]], s, 4);
    limb([[0, -80], [nod * 6, -88]], s, 7);
    put(nod * 9, -94 + nod * 3, 1, () => { oval(-1.6, -1, 10.4, 11.2, bare ? h : w); if (!bare) poly([[-12, -2], [-4, 2], [-5, 20], [-14, 17]], w); oval(2.2, 1, 8.4, 9.6, s); poly([[-8, -4], [-4, -11], [5, -11.6], [10.4, -5], [2, -6]], bare ? h : w); if (wrapN(i, 3)) poly([[-2, 4], [10, 2], [8.6, 12], [4, 19], [0, 11]], t(wrapN(i, 5) === 1 ? '#d9d2c4' : '#3a2a22')); }, nod * 0.5);
    const q = Math.max(arm, point), hx = lerp(8, arm > point ? 14 : 36, q), hy = lerp(-42, arm > point ? -112 - sway * 5 : -78 + sway * 3, q); limb([[8, -73], [lerp(12, 20, q), lerp(-56, arm > point ? -88 : -70, q)], [hx, hy]], c, 7.4); oval(hx, hy, 3.8, 3.8, s);
  }, 0, face);
  /** 饼 */
  const bread = (x, y, k = 1, c = '#d9a45c') => put(x, y, k, () => { oval(0, -3, 9, 4.6, '#a8703c'); oval(0, -4.4, 8.6, 4, c); limb([[-4, -5.4], [3, -6]], '#f0cf90', 1.4); });
  /** 篮子，底在 (x, y)；n 里面几个饼 */
  const basket = (x, y, k = 1, n = 4, rot = 0) => put(x, y, k, () => { for (let i = 0; i < n; i++) bread(-10 + i * 7, -15 - (i % 2) * 3, 0.9); poly([[-19, -15], [19, -15], [14, 1], [-14, 1]], '#a87842'); for (const u of [-10, -5]) limb([[-17 - u * 0.1, u], [17 + u * 0.1, u]], '#7f5629', 1.6); for (let i = -3; i < 4; i++) limb([[i * 5, -14], [i * 4, 0]], '#c69558', 1.6); limb([[-20, -15], [20, -15]], '#d9ab6a', 3.4); }, rot);
  const bowl = (x, y, k = 1, full = 0) => put(x, y, k, () => { if (full > 0.02) { oval(0, -10, 12, 6 * full + 2, '#e6c98c'); bread(-3, -11 - full * 3, 0.8 * full); } poly([[-15, -10], [15, -10], [8, 1], [-8, 1]], '#9a5a3a'); oval(0, -10, 15, 3, full > 0.02 ? '#e6c98c' : '#5d3322'); limb([[-15, -10], [15, -10]], '#c98a5a', 1.8); if (full > 0.02) bread(2, -9 - full * 4, 0.8 * full); });
  /** 特写用的手臂：从 (x0, y0) 伸到手 (x, y)，手心向下 */
  const hand = (x0, y0, x, y, sleeve, skin, k = 1) => { const a = Math.atan2(y - y0, x - x0); limb([[x0, y0], [lerp(x0, x, 0.72), lerp(y0, y, 0.72)]], sleeve, 44 * k); limb([[lerp(x0, x, 0.6), lerp(y0, y, 0.6)], [x, y]], skin, 20 * k); put(x, y, k, () => { oval(4, 0, 17, 12, skin); for (let n = 0; n < 4; n++) limb([[12, -7 + n * 5], [32 - Math.abs(n - 1.4) * 3, -7 + n * 5.6]], skin, 6.4); for (let n = 0; n < 3; n++) limb([[18, -4.4 + n * 5.4], [29, -4.4 + n * 5.6]], 'rgba(70,36,26,.35)', 1); limb([[2, 8], [16, 17]], skin, 7); }, a); };
  /** 公会后面长凳上的长老：up 0 坐着 → 1 站起来；nod 点头；fury 发怒；look 都朝 x 看；from 只画第几个以后 */
  const bench = (v, now, { up = 0, nod = 0, fury = 0, look = 150 } = {}) => lens(v, 0.92, () => { for (let n = 0; n < 8; n++) { const x = -34 + n * 44 + (n % 2) * 4, j = fury * Math.sin(now * 8 + n * 2) * 1.5; person(n % 2 ? 'councillor2' : 'councillor', x + j, 199 + (n % 2) * 4 + up * 8, { k: lerp(0.72, 0.78, up), face: x < look ? 1 : -1, sit: 1 - up, seat: 24, breath: Math.sin(now * 1.2 + n) * 0.6, lean: 0.24 * fury, nod: 0.05 * (n % 3) + nod * 0.4 * Math.max(0, Math.sin(now * 2.4 + n * 1.7)), h1: fury > 0.3 ? [lerp(8, 30 - (n % 2) * 14, fury), lerp(-40, n % 2 ? -104 + Math.sin(now * 7 + n) * 5 : -70, fury)] : undefined }); } });
  return { tone, folk, bread, basket, bowl, hand, bench };
};
const TABLE = { cx: 200, cy: 160, z: 1, bk: -170, n: 7, st: -420, sad: 1, give: 0 };
const STAIR = { cx: 200, cy: 150, z: 1, out: 0, say: 0, crowd: 0, a: 0, b: 0, talk: 0 };
const DEBATE = { cx: 200, cy: 150, z: 1, op: 0, say: 0, late: 0, drop: 0, go: 0 };
const HALL = { cx: 200, cy: 150, z: 1, w1: -90, w2: -150, pt: 0, light: 0, hp: 0, dark: 0, alone: 0 };
const START = {
  table: { ...TABLE, cx: 230, cy: 150, z: 1.1 }, table2: { ...TABLE, cx: 60, cy: 160, z: 1.1, st: -40, bk: -20, n: 7 },
  bowlEmpty: { fill: 0, z: 1 }, bowlFull: { fill: 0, z: 1 },
  mutter: { ...STAIR, cx: 90, cy: 160, z: 1.1 }, twelve: { ...STAIR, cx: 280, cy: 150, z: 1.2, crowd: 0.3 }, pick: { ...STAIR, out: 1, crowd: 1, cx: 200, cy: 150, z: 0.9 },
  hands: { cx: 200, cy: 150, z: 1, px: 0 }, priests: { cx: 260, cy: 150, z: 1, x: 0 },
  teach: { cx: 130, cy: 160, z: 1.2, more: 0, far: 0 }, sea: { x: 0 },
  debate: DEBATE, debate2: { ...DEBATE, late: 0.6, op: 2 },
  alley: { cx: 200, cy: 150, z: 1, say: 0 }, rumor: { cx: 40, cy: 160, z: 1.3 }, seize: { cx: 150, cy: 150, z: 1.1, grab: 0, fall: 0 },
  hall: HALL, hallWit: { ...HALL, w1: 60, cx: 120, cy: 160, z: 1.3 }, hallAlone: { ...HALL, w1: -110, w2: -160, alone: 1, cx: 150, cy: 150, z: 1.4 }, outside: { z: 0.9, cy: 140 },
};
export const BEATS = chain(START, [
  ['寡妇坐在长桌最末的一头', 'table', 7, { cx: 330, cy: 176, z: 1.9 }],
  ['耶路撒冷信耶稣的人越来越多', 'table', 8, { cx: 90, cy: 140, z: 0.8 }],
  ['篮子从桌子那一头传过来', 'table', 7, { cx: 290, cy: 168, z: 1.45, bk: 296, n: 0 }],
  ['她说的是希腊话', 'bowlEmpty', 7, { z: 1.25 }],
  ['起先只是小声说', 'mutter', 6, { cx: 96, cy: 172, z: 1.55, talk: 1 }],
  ['话传到了那十二个使徒', 'twelve', 7, { out: 1, crowd: 1, cx: 250, cy: 152, z: 1.05 }],
  ['要我们丢下上帝的话', 'twelve', 6, { cx: 318, cy: 142, z: 2, say: 1 }],
  ['可是碗也不能空着', 'twelve', 7, { cx: 176, cy: 140, z: 0.82, say: 1 }],
  ['大家都说好', 'pick', 6, { a: 1, cx: 190, cy: 160, z: 1.35 }],
  ['认识他的人都说得出理由', 'pick', 5, { cx: 204, cy: 156, z: 2.3 }],
  ['第二个叫腓利', 'pick', 7, { b: 1, cx: 130, cy: 150, z: 1.1 }],
  ['七个人站成一排', 'hands', 8, { px: 1, cx: 250, cy: 156, z: 1.35 }],
  ['下一次开饭', 'table2', 7, { st: 268, bk: 290, n: 7, cx: 290, cy: 160, z: 1.35 }],
  ['那只碗满了', 'bowlFull', 6, { fill: 1, z: 1.3 }],
  ['后来，耶路撒冷信的人', 'priests', 7, { x: 1, cx: 170, cy: 150, z: 0.95 }],
  ['司提反没有一直待在饭桌旁边', 'teach', 6, { cx: 150, cy: 158, z: 1.6 }],
  ['他走到哪里，哪里就围上来', 'teach', 6, { more: 1, cx: 150, cy: 140, z: 0.8 }],
  ['有几个人听着，皱起了眉头', 'debate', 7, { cx: 70, cy: 160, z: 1.7 }],
  ['他们的老家在很远的地方', 'sea', 6, { x: 1 }],
  ['一个说完了，换一个', 'debate2', 7, { op: 0, late: 0, say: 1, cx: 170, cy: 150, z: 1.05 }],
  ['司提反站在原地', 'debate2', 6, { op: 1, late: 0.5, cx: 262, cy: 154, z: 2.1 }],
  ['最后一个人张了张嘴', 'debate2', 6, { op: 2, late: 1, say: 0, drop: 1, cx: 130, cy: 156, z: 1.8 }],
  ['辩不过他，他们换了一个办法', 'debate2', 6, { go: 1, cx: 120, cy: 145, z: 0.95 }],
  ['天黑以后，巷子里有人凑在一起', 'alley', 8, { say: 1, cx: 200, cy: 166, z: 1.7 }],
  ['一张嘴传给另一张嘴', 'rumor', 7, { cx: 400, cy: 160, z: 1.3 }],
  ['篮子掉在地上，饼滚了一地', 'seize', 7, { grab: 1, fall: 1, cx: 176, cy: 176, z: 1.5 }],
  ['公会坐满了人', 'hall', 7, { cx: 190, cy: 146, z: 0.9 }],
  ['安排好的假证人站了出来', 'hall', 7, { w1: 62, pt: 1, cx: 116, cy: 162, z: 1.6 }],
  ['另一个接着说，', 'hallWit', 8, { w1: 62, w2: 14, pt: 2, cx: 96, cy: 160, z: 1.5 }],
  ['圣殿就在外面', 'outside', 7, { z: 1.15, cy: 120 }],
  ['司提反一个人站着', 'hallAlone', 6, { dark: 0.6, cx: 170, cy: 140, z: 0.8 }],
  ['被带到这里的人', 'hallAlone', 6, { dark: 0, cx: 220, cy: 160, z: 1.9 }],
  ['他们看见的，', 'hallAlone', 7, { light: 1, cx: 156, cy: 148, z: 3 }],
  ['坐在正中的大祭司开口了', 'hallAlone', 7, { light: 0.5, hp: 1, cx: 300, cy: 154, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, five3: { ...ACTS_FOLK.justus, sash: '#7a3f3a' }, five5: { ...ACTS_FOLK.cretan } }), A = actsStage(S, K), X = extras(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, jar } = S, { folk, bread, basket, bowl, hand } = X;
  const br = (now, n, k = 0.6) => Math.sin(now * 1.3 + n * 1.7) * k;

  /** 院子里的长桌：人坐在桌子后面，右边是最末一头 */
  const EAT = [['man', -236, 1], ['woman2', -176, 1], ['elder', -112, -1], ['jbrother', -50, 1], ['woman', 12, -1], ['man2', 76, 1], ['rhoda', 138, -1], ['elder', 200, 1], ['woman2', 262, 1]];
  const table = ({ now, p }) => {
    const v = cam(p, now); A.skyline(v, now, 'dusk', 0.7, 120); lens(v, 0.8, () => { A.block(-420, 226, 190, 120, { time: 'dusk', lit: 0.9, door: 1, seed: 4 }); A.block(430, 226, 210, 128, { time: 'dusk', lit: 0.9, door: 1, seed: 24 }); });
    lens(v, 1, () => {
      A.paving(226, '#c3a37c', 'dusk'); S.palm(-300, 232, 1.05, now); limb([[-330, 96], [430, 88]], '#5d4038', 2); for (let n = 0; n < 6; n++) { limb([[-240 + n * 116, 95 - n], [-240 + n * 116, 106 - n]], '#5d4038', 1.4); S.oil(-240 + n * 116, 116 - n, 0.8, now, 1); }
      const near = (x) => 1 - cl(Math.abs(p.bk - x) / 44);
      if (p.st > -400) { const go = p.st > -30 && p.st < 262; person('stephen', p.st, 238, { face: 1, step: go ? now * 6 : null, lean: p.st > 262 ? 0.16 : 0.03, nod: 0.12, h1: [24, -56], h2: [18, -54] }); }
      EAT.forEach(([w, x, f], n) => { const q = p.st > -400 ? 0 : near(x); person(w, x, 243, { k: 0.95, face: q > 0.1 ? (p.bk > x ? 1 : -1) : f, sit: 1, seat: 28, nod: 0.12, breath: br(now, n), h1: [lerp(22, 30, q), lerp(-34, -46, q)], h2: [18, -34] }); });
      person('widow', 350, 243, { k: 0.95, face: -1, sit: 1, seat: 28, nod: p.st > 200 ? -0.05 : 0.38, lean: 0.12, breath: br(now, 9, 0.4), h1: [22, -36], h2: [18, -35] });
      box(-290, 203, 676, 8, '#a8744c', 2); limb([[-290, 204], [386, 204]], '#d9a874', 1.8); poly([[-286, 210], [382, 210], [382, 226], [-286, 224]], '#e6d3ae'); for (let n = 0; n < 23; n++) limb([[-276 + n * 29, 211], [-276 + n * 29, 223]], '#cbb58d', 1.4); for (let n = 0; n < 8; n++) box(-272 + n * 90, 224, 8, 22, '#6b4a34');
      EAT.forEach(([, x], n) => { bowl(x + (n % 2 ? 24 : -22), 202, 0.62, p.st > -400 ? 1 : 1); }); for (const x of [-140, 44, 168]) jar(x, 203, 0.62, '#b8683c');
      bowl(326, 202, 0.72, 0);
      if (p.st > -400) basket(p.st + 30, lerp(186, 196, cl((p.st - 220) / 48)), 0.9, 7); else basket(p.bk, 203, 0.9, Math.max(0, Math.round(p.n)));
    });
  };
  /** 特写：一只碗。fill 0 空着，两只手扶着 → 1 盛满 */
  const bowlSet = (full) => ({ now, p, s }) => {
    const v = { cx: 200, cy: 146, z: p.z }; wash(full ? ['#6a4a5a', '#b8765a', '#e0a468'] : ['#3d3450', '#6d5264', '#97705f']); lens(v, 0.5, () => { for (const [x, y, r] of [[40, 60, 40], [330, 40, 56], [240, 90, 26], [-120, 70, 60], [520, 80, 60]]) glow(x, y, r * 2, full ? 0.5 : 0.24, '255,206,130'); });
    lens(v, 1, () => {
      box(-1600, 204, 3600, 900, '#a8744c'); limb([[-1600, 205], [1900, 205]], '#d9a874', 4); for (let n = 0; n < 5; n++) limb([[-1600, 224 + n * 16], [1900, 226 + n * 16]], 'rgba(90,50,34,.25)', 2);
      const f = full ? p.fill : 0, on = cl(f * 1.4 - 0.4);
      glow(200, 170, 130, 0.35 * on); oval(200, 218, 84, 8, 'rgba(70,36,30,.35)'); oval(200, 150, 74, 17, '#5d3322');
      if (on > 0.02) { const up = lerp(16, 0, on); g.save(); g.beginPath(); g.rect(60, -60, 280, 212); g.ellipse(200, 150, 72, 16, 0, 0, Math.PI); g.clip(); oval(200, 152 + up, 68, 24, '#e6c98c'); for (const [x, y, r] of [[168, 142, 0.2], [226, 140, -0.2], [198, 132, 0]]) put(x, y + up * 2, 1, () => { oval(0, 0, 30, 15, '#a8703c'); oval(0, -4, 29, 13, '#d9a45c'); limb([[-14, -8], [10, -10]], '#f0cf90', 3); }, r); g.restore(); }
      poly([[126, 150], [274, 150], [236, 216], [164, 216]], '#9a5a3a'); poly([[236, 150], [274, 150], [236, 216], [220, 216]], '#7d4530'); g.beginPath(); g.ellipse(200, 150, 74, 17, 0, 0, Math.PI); g.lineTo(126, 150); g.fillStyle = '#9a5a3a'; if (on < 0.02) { limb([[127, 153], [158, 164], [200, 167.5], [242, 164], [273, 153]], '#c98a5a', 3.4); } else limb([[127, 153], [158, 164], [200, 167.5], [242, 164], [273, 153]], '#c98a5a', 3.4);
      limb([[140, 184], [260, 184]], '#c98a5a', 2.4);
      // 寡妇的手扶着碗边；司提反的手放下饼
      const q = br(now, 1, 1); limb([[430, 250], [330, 214 + q]], '#8a8494', 44); limb([[346, 219 + q], [286, 190 + q]], '#a8714a', 20); for (let n = 0; n < 4; n++) limb([[290, 184 + n * 6 + q], [262 - n * 2, 178 + n * 7 + q]], '#a8714a', 7);
      if (full) { const h = ramp(s, 2.2, 4.4), b = lerp(0, 1, ramp(s, 0.2, 1.8)); const x = lerp(lerp(40, 178, b), 20, h), y = lerp(lerp(30, 116, b), 30, h); if (h < 0.98) { if (on < 0.6) put(x + 30, y + 14, 1, () => { oval(0, 0, 30, 15, '#a8703c'); oval(0, -4, 29, 13, '#d9a45c'); }); hand(x - 130, y - 50, x, y, '#f1ead8', '#b07850', 0.95); } }
    });
  };
  /** 有楼的房子门前：使徒站在台阶上，人站在街上 */
  const RING = [['widow', 26, 1], ['cretan', 62, 1], ['woman', 96, 1], ['egyptj', 142, -1], ['man2', 176, -1]];
  const SEVEN = [['stephen', 208], ['philip', 170], ['five3', 134], ['timothy', 98], ['aquila', 62], ['matthew', 26], ['five5', -12]];
  const stair = (mode) => ({ now, p }) => {
    const v = cam(p, now), time = mode === 'mutter' ? 'dusk' : 'day'; A.street(v, now, { time, lit: mode === 'mutter' ? 0.8 : 0, open: p.out });
    if (mode !== 'mutter') lens(v, 0.9, () => A.crowd(-240, 236, 232, Math.round(30 * p.crowd), now, { k: 1.9, face: 1, spread: 5, seed: 12 }));
    lens(v, 1, () => {
      if (mode === 'mutter') { RING.forEach(([w, x, f], n) => { const u = p.talk * Math.max(0, Math.sin(now * 2 + n * 1.9)); person(w, x, 241 + (n % 2) * 6, { face: f, lean: 0.12, breath: br(now, n), h1: n % 2 ? [lerp(10, 27, u), lerp(-42, -62, u)] : undefined, nod: 0.06 }); }); return; }
      const u = p.out, D = [['peter', 316], ['john', 352], ['andrew', 386], ['james', 414]]; D.forEach(([w, x], n) => { const q = cl(u * 1.6 - n * 0.2); if (q < 0.02) return; person(w, lerp(346, x, q), STREET.step, { face: -1, step: q < 0.98 ? now * 7 : null, breath: br(now, n), h1: n === 0 && p.say > 0.02 ? [lerp(10, 30, p.say), lerp(-42, -64 + Math.sin(now * 2) * 3, p.say)] : undefined, h2: n === 0 ? [lerp(-4, 22, p.say), lerp(-40, -52, p.say)] : undefined }); });
      if (mode === 'twelve') { for (const [w, x, n] of [['widow', 214, 0], ['cretan', 176, 1], ['egyptj', 136, 2], ['stephen', 84, 3], ['woman', 40, 4], ['philip', -4, 5]]) person(w, x, 246 + (n % 2) * 4, { face: 1, nod: -0.12, breath: br(now, n) }); return; }
      SEVEN.slice().reverse().forEach(([w, x], r) => { const n = 6 - r, q = n === 0 ? p.a : cl(p.b * 2.2 - (n - 1) * 0.22), x0 = x - 70; person(w, lerp(x0, x, q), lerp(238, 248, q), { face: 1, step: q > 0.03 && q < 0.97 ? now * 7 : null, breath: br(now, n), nod: n === 0 && q > 0.9 ? 0.16 : 0, h1: n === 0 && p.a > 0.7 && p.b < 0.3 ? [12, -58] : undefined }); });
    });
  };
  /** 楼上的屋子：七个人排成一排，彼得一个一个把手按下去 */
  const handsSet = ({ now, p }) => {
    const v = cam(p, now); A.upper(v, now, { time: 'dusk', lit: 1 });
    lens(v, 1, () => {
      const x = lerp(96, 276, p.px), u = (x - 60) / 44, on = 1 - cl(Math.abs(u - Math.round(u)) * 1.4);
      ['john', 'andrew', 'thomas', 'philipA'].forEach((w, n) => person(w, -70 + n * 38, 236, { k: 0.96, face: 1, nod: 0.24, breath: br(now, n), h1: [16, -56], h2: [14, -55] }));
      const Q = ['five5', 'matthew', 'aquila', 'timothy', 'five3', 'philip', 'stephen']; glow(x + 40, 150, 60, 0.6, '255,232,180'); person('peter', x, 233, { k: 1.08, face: 1, step: p.px > 0.02 && p.px < 0.98 ? now * 4 : null, nod: 0.2, h1: [38, -92], h2: [32, -88] });
      Q.forEach((w, n) => person(w, 98 + n * 38, 246, { k: 0.96, face: -1, nod: 0.5, lean: 0.06, breath: br(now, n, 0.3), h1: [14, -50], h2: [11, -49] }));
      limb([[x + 17, 157], [x + 36, 142]], '#4f7fa0', 9); limb([[x + 32, 144], [x + 42, 137]], '#a56b45', 6.5); oval(x + 45, 136, 6, 3.4, '#a56b45', 0.2);
    });
  };
  const sky2 = (v, now, a) => { if (a > 0.02) { g.fillStyle = `rgba(214,96,48,${0.26 * a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  /** 圣殿的廊子里辩论：左边三个人轮着来，司提反站在右边不动 */
  const debate = ({ now, p }) => {
    const v = cam(p, now); A.portico(v, now, { time: 'day' });
    lens(v, 0.9, () => A.crowd(320, 620, 226, 9, now, { k: 1.9, face: -1, spread: 5, seed: 5 }));
    lens(v, 1, () => {
      const M = [['africanj', 60], ['egyptj', 22], ['cretan', -18]];
      M.slice().reverse().forEach(([w, x], r) => { const n = 2 - r, on = p.say * (1 - cl(Math.abs(p.op - n) * 1.6)), fwd = cl(1 - Math.abs(p.op - n)) * (p.late > 0 || p.say > 0 ? 132 - x : 0), go = p.go * 260, fin = n === 2 ? p.drop : 0, hx = lerp(8, 34, on), hy = lerp(-42, -76 + Math.sin(now * 4) * 6, on); const X0 = x + fwd - go * (0.9 + n * 0.05); person(w, X0, 244 - n * 2, { face: p.go > 0.06 ? -1 : 1, step: p.go > 0.04 && p.go < 0.97 ? now * 6 + n : null, lean: 0.12 * on - 0.05 * fin, nod: fin * 0.3, h1: fin > 0.3 && p.go < 0.1 ? [16, lerp(-42, -50, fin)] : on > 0.02 ? [hx, hy] : p.say < 0.02 && p.late < 0.1 ? [9, -58] : undefined, h2: p.say < 0.02 && p.late < 0.1 ? [14, -56] : undefined, breath: br(now, n) }); });
      person('stephen', 262, 244, { face: -1, breath: br(now, 7, 0.4), h1: p.op > 0.5 && p.op < 1.6 && p.say > 0.4 ? [26, -58 + Math.sin(now * 1.8) * 3] : undefined, nod: 0.03 });
    });
    sky2(v, now, p.late);
  };
  /** 公会中间 */
  const hall = ({ now, p }) => {
    const v = cam(p, now); A.council(v, now, { seated: 0, lamps: 1 }); X.bench(v, now, {}); A.dim(p.dark, '24,14,34');
    lens(v, 1, () => {
      person('highpriest', COUNCIL.seat, COUNCIL.dais, { face: -1, sit: 1, seat: COUNCIL.sitH, lean: 0.34 * p.hp, nod: -0.1 * p.hp, breath: br(now, 2), h1: p.hp > 0.05 ? [lerp(17, 30, p.hp), lerp(-38, -46, p.hp)] : undefined });
      for (const [x, f] of [[-22, 1], [p.alone > 0.5 ? -58 : 214, p.alone > 0.5 ? 1 : -1]]) { limb([[x + f * 13, 244], [x + f * 13, 116]], '#7a5236', 2.6); person('tguard', x, 242, { face: f, h1: [13, -62], breath: br(now, x) }); }
      if (p.dark > 0.02) glow(152, 190, 120, 0.5 * p.dark, '255,226,170');
      if (p.light > 0.02) { glow(156, 150, 150, 0.7 * p.light, '255,240,200'); glow(156, 148, 60, 0.7 * p.light, '255,250,230'); }
      person('stephen', 152, 243, { face: 1, breath: br(now, 5, 0.4), nod: -0.05 });
      if (p.light > 0.02) glow(158, 148, 30, 0.24 * p.light, '255,246,214');
      for (const [w, x, n] of [['man2', p.w2, 2], ['man', p.w1, 1]]) if (x > -84) { const on = cl(1 - Math.abs(p.pt - n)); person(w, x, 246, { face: 1, step: null, lean: 0.1 * on, h1: on > 0.03 ? [lerp(8, 38, on), lerp(-42, -72, on)] : undefined, breath: br(now, n) }); }
    });
  };
  return {
    table, table2: table, bowlEmpty: bowlSet(0), bowlFull: bowlSet(1), mutter: stair('mutter'), twelve: stair('twelve'), pick: stair('pick'), hands: handsSet, debate, debate2: debate, hall, hallWit: hall, hallAlone: hall,
    /** 信的人越来越多，连穿白衣的祭司也从圣殿那边走过来 */
    priests({ now, p, s }) {
      const v = cam(p, now); A.gate(v, now, { time: 'day', open: 1 });
      lens(v, 1, () => { for (let n = 0; n < 5; n++) person(['peter', 'woman', 'philip', 'rhoda', 'jbrother'][n], 4 + n * 27, 250 + (n % 2) * 4, { k: 1, face: 1, breath: br(now, n) }); for (let n = 11; n >= 0; n--) { const x = lerp(230, 168, p.x) + n * 33 - s * 2, on = x > 128 && x < 312, y = on ? 217 : x >= 312 ? lerp(217, 242, cl((x - 312) / 26)) : 242; folk(x, y + (n % 2) * 2 - Math.abs(Math.sin(now * 5 + n)) * 1.6, 0.92, n, { face: -1, white: 1, }); } });
    },
    /** 街上：司提反站在人中间 */
    teach({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'day' });
      lens(v, 0.9, () => A.crowd(-260, 420, 230, Math.round(10 + 34 * p.more), now, { k: 1.9, spread: 5, seed: 40 }));
      lens(v, 1, () => { for (const [x, f, i] of [[92, 1, 2], [208, -1, 5], [58, 1, 8], [240, -1, 1]]) folk(x, 241, 0.94, i, { face: f }); const w = Math.sin(now * 1.6) * 3; person('stephen', 150, 243, { face: 1, breath: br(now, 1), h1: [30, -62 + w], h2: [-20, -56 - w] }); const m = p.more; for (let n = 0; n < 8; n++) { const l = n < 4, x = l ? 24 - (n % 4) * 44 : 270 + (n % 4) * 44; folk(lerp(x + (l ? -160 : 160), x, m), 254 + (n % 2) * 6, 1.02, n * 3 + 1, { face: l ? 1 : -1, arm: (n % 3 === 1 ? 1 : 0) * m, sway: Math.sin(now * 3 + n) }); } });
    },
    /** 隔着一片海 */
    sea({ now, p, s }) {
      const v = { cx: 200, cy: 146, z: lerp(1.25, 0.95, p.x) }; A.voyage(v, now, { time: 'day', coast: 1 }); lens(v, 1, () => { A.bigship(lerp(60, 190, p.x) + s * 4, 206, 0.86, { now, rot: Math.sin(now * 0.9) * 0.02 }); A.swell(now, 0, 'day'); });
    },
    /** 夜里的巷子：三个人教另外两个人说一句话 */
    alley({ now, p }) {
      const v = cam(p, now); wash(['#0b0f2c', '#1a2350', '#2f3566'], -120, 220); lens(v, 0.2, () => S.stars(0.9, now)); lens(v, 0.5, () => { for (let n = -4; n < 10; n++) A.block(n * 66, 214, 62, 60 + RN[n + 50] * 40, { time: 'night', lit: n % 3 ? 0 : 0.6, seed: n + 30 }); });
      lens(v, 1, () => {
        box(-1600, 232, 3600, 900, '#34324f'); poly([[-1600, -900], [62, -900], [62, 236], [-1600, 236]], '#4a4668'); poly([[330, -900], [2000, -900], [2000, 236], [330, 236]], '#3d3a5a'); for (let n = 0; n < 60; n++) { const l = n % 2; box(l ? -260 + RN[n] * 300 : 338 + RN[n] * 300, -60 + RN[n + 40] * 280, 20, 3, 'rgba(20,18,44,.3)', 1); } box(352, 132, 52, 102, '#25223c', 2);
        glow(196, 178, 170, 0.62, '255,176,90'); poly([[90, 238], [310, 238], [360, 270], [40, 270]], 'rgba(255,176,90,.12)');
        const u = 0.5 + 0.5 * Math.sin(now * 1.7);
        person('man', 262, 242, { face: -1, lean: 0.16, nod: 0.1 + 0.12 * p.say * u }); person('man2', 300, 240, { face: -1, lean: 0.1, nod: 0.12 });
        person('egyptj', 100, 240, { face: 1, breath: br(now, 1) }); person('africanj', 142, 242, { face: 1, lean: 0.2, h1: [lerp(14, 34, p.say), lerp(-48, -66 + u * 5, p.say)] }); person('cretan', 196, 236, { face: 1, nod: 0.1, h1: [16, -52] }); S.oil(214, 188, 0.9, now, 1);
      });
    },
    /** 一句话从左边传到右边：一对一对的人凑着耳朵 */
    rumor({ now, p }) {
      const v = cam(p, now); A.street({ ...v, cx: v.cx - 230 }, now, { time: 'day' });
      lens(v, 1, () => { box(-1600, 236, 3600, 900, '#cbb088'); const P2 = [['man', 'citizen2'], ['rhoda', 'woman2'], ['aquila', 'elder'], ['councillor', 'councillor2'], ['gamaliel', 'philosopher']]; P2.forEach(([a, b], n) => { const x = -10 + n * 112, u = Math.max(0, Math.sin(now * 1.6 - n * 0.9)); person(a, x, 244, { face: 1, lean: 0.12 + 0.12 * u, h1: [22, -80], breath: br(now, n) }); person(b, x + 40, 246, { face: u > 0.75 ? -1 : -1, lean: 0.06, nod: 0.1 * u, breath: br(now, n + 5) }); }); });
    },
    /** 街上：突然被抓住，篮子掉了，饼滚开 */
    seize({ now, p, s }) {
      const v = cam(p, now); A.street(v, now, { time: 'day' }); const q = p.grab, f = ramp(s, 0.7, 1.5);
      lens(v, 0.9, () => A.crowd(-260, 60, 230, 14, now, { k: 1.9, spread: 5, seed: 70 }));
      lens(v, 1, () => {
        person('man', lerp(-60, 112, q), 241, { face: 1, step: q < 0.96 ? now * 9 : null, lean: 0.2, h1: [34, -66], h2: [30, -54] }); person('stephen', 154, 244, { face: 1, lean: -0.14 * q, h1: q > 0.4 ? [-12, -48] : [24, -52], h2: q > 0.4 ? [16, -44] : [18, -50], nod: 0 }); person('tguard', lerp(400, 196, q), 242, { face: -1, step: q < 0.96 ? now * 9 : null, lean: 0.16, h1: [32, -62], h2: [28, -50] }); person('tguard', lerp(460, 238, q), 246, { face: -1, step: q < 0.96 ? now * 9 : null, h1: [10, -64] });
        basket(lerp(178, 186, f), lerp(196, 262, f * f), 1, f < 0.5 ? 5 : 1, f * 1.5); if (f > 0.4) for (let n = 0; n < 5; n++) { const r = ramp(s, 1.2, 3.4 + n * 0.3), x = 176 + (n - 2) * (12 + 34 * r); put(x, 260 + (n % 2) * 9, 1, () => { oval(0, -1, 13, 6, 'rgba(70,40,30,.25)'); oval(0, -5, 13, 7, '#a8703c'); oval(0, -7, 12.6, 6, '#d9a45c'); limb([[-6, -9], [4, -10]], '#f0cf90', 1.8); }, (1 - r) * n); }
      });
    },
    outside({ now, p }) { const v = cam({ cx: 212, cy: p.cy, z: p.z }, now); A.gate(v, now, { time: 'noon', open: 1 }); lens(v, 0.92, () => { A.crowd(-240, 110, 236, 12, now, { k: 1.7, face: 1, spread: 6, seed: 22 }); A.crowd(330, 680, 236, 12, now, { k: 1.7, face: -1, spread: 6, seed: 90 }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
