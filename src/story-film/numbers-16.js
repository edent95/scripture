// 《民数记》第 16 章，「讲成故事」的写法：可拉带着二百五十个首领来反对摩西；香炉、荣光、那一圈空地；地合上了，满地的香炉还在冒烟。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、shiloh-stage.js；上帝只用光。地裂只画裂缝、灰尘和合上以后的空地，不画人掉下去；二百五十个人只画一下强光和留下的香炉。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { wildStage } from './numbers-stage.js';
import { exodusStage } from './exodus-stage.js';

const MORE = {
  dathan: { ...FOLK.reuben, top: '#8a4a3a', cloth: '#8a4a3a', shade: '#6a362a', sash: '#d8c79a', beard: '#2a1c1a', hair: '#2a1c1a' }, abiram: { ...FOLK.reuben, top: '#7a6a3a', cloth: '#7a6a3a', shade: '#5e5029', sash: '#8a4a3a' },
  levite: { ...FOLK.brother, top: '#7a8f86', cloth: '#7a8f86', shade: '#5d6f67', sash: '#e9c27a', wrap: '#dfe6d8', band: '#5d6f67' }, slave: { ...FOLK.servant, top: '#b5a27c', cloth: '#c9b48a', shade: '#a6916a' }, overseer: FOLK.taskmaster,
};
const FRONT = { cx: 200, cy: 150, z: 0.8, mx: 338, ax: 376, kx: 214, bow: 0, nod: 0, arm: 0, karm: 0, point: 0, leave: 0 };
const GATE = { cx: 200, cy: 140, z: 0.8, come: 1, smoke: 1, crowd: 1, glory: 0, bow: 0, men: 1, flash: 0, mx: 292, down: 0 };
const RT = { cx: 170, cy: 150, z: 0.9, mx: 110, out: 0, start: 0 };
const RING = { cx: 200, cy: 150, z: 0.8, back: 0, jar: 0, out: 0, flap: 0, crack: 0, dust: 0, gone: 0, jolt: 0, call: 0 };
const START = {
  front: { ...FRONT, mx: 392, ax: 520 }, front2: FRONT,
  bush: { cx: 200, cy: 150, z: 1, no: 0 }, coals: { cx: 200, cy: 150, z: 1.2, put: 0 }, sons: { cx: 200, cy: 150, z: 1, look: 0 }, carry: { cx: 200, cy: 150, z: 0.8, x: 60 },
  rt: { ...RT, mx: 10 }, rt2: { ...RT, start: 1 }, brick: { cx: 200, cy: 150, z: 0.9 }, grapes: { cx: 200, cy: 150, z: 1, x: 90 },
  don: { cx: 190, cy: 150, z: 0.9, look: 0 },
  gate: { ...GATE, come: 0, smoke: 0, crowd: 0 }, gate1: { ...GATE, crowd: 0 }, hands: { cx: 160, cy: 160, z: 1 }, gate2: { ...GATE, glory: 0.5, mx: -400, crowd: 0 },
  way: { cx: 200, cy: 150, z: 1.1 }, ring: RING, ring2: { ...RING, back: 1, jar: 1, dust: 1, gone: 1, jolt: 1, crack: 1 }, peg: { cx: 200, cy: 170, z: 1, snap: 0 }, flee: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['摩西掀开门帘', 'front', 6, { cx: 330, cy: 164, z: 1.6, mx: 338 }],
  ['平常来找他的', 'front', 8, { cx: 110, cy: 146, z: 0.72 }],
  ['带头的叫可拉', 'front', 7, { cx: 214, cy: 168, z: 1.9 }],
  ['可拉旁边是两兄弟', 'front', 6, { cx: 150, cy: 166, z: 1.75 }],
  ['亚伦听见声音', 'front', 7, { cx: 338, cy: 166, z: 1.6, ax: 376 }],
  ['可拉往前走了一步', 'front', 5, { cx: 268, cy: 160, z: 1.45, kx: 246 }],
  ['压在耶和华的会众上面', 'front', 8, { cx: 170, cy: 140, z: 0.95, karm: 1 }],
  ['等他回嘴', 'front', 5, { cx: 92, cy: 160, z: 1.6, karm: 0 }],
  ['摩西想起那丛烧不坏的荆棘', 'bush', 8, { cx: 210, cy: 156, z: 1.25, no: 1 }],
  ['额头贴着沙子', 'front2', 6, { cx: 312, cy: 196, z: 2.1, bow: 1, kx: 246 }],
  ['脸上还沾着沙', 'front2', 7, { cx: 292, cy: 160, z: 1.5, bow: 0 }],
  ['放上火，撒上香', 'coals', 7, { cx: 206, cy: 160, z: 1.5, put: 1 }],
  ['亚伦低下了头', 'sons', 7, { cx: 200, cy: 172, z: 1.35, look: 1 }],
  ['摩西把这句话还给了他', 'front2', 6, { cx: 286, cy: 158, z: 1.25, kx: 246, arm: 1 }],
  ['由可拉这一家扛在肩上走', 'carry', 9, { cx: 230, cy: 150, z: 1.05, x: 250 }],
  ['让你们走近他', 'front2', 6, { cx: 330, cy: 156, z: 2, kx: 246, arm: 0.5 }],
  ['谋求祭司的职位', 'front2', 5, { cx: 246, cy: 152, z: 2.5, arm: 0 }],
  ['摩西指了指身边的哥哥', 'front2', 7, { cx: 340, cy: 158, z: 1.7, point: 1 }],
  ['可拉转过身', 'front2', 7, { cx: 150, cy: 150, z: 0.85, point: 0, leave: 1 }],
  ['摩西派人去叫他们', 'rt', 6, { cx: 170, cy: 150, z: 0.85, mx: 110 }],
  ['里面的人不肯出来', 'rt', 5, { cx: 190, cy: 166, z: 1.45 }],
  ['这还是小事吗？」', 'rt', 7, { cx: 262, cy: 178, z: 2.2 }],
  ['派去的人愣住了', 'rt', 6, { cx: 112, cy: 160, z: 1.9, start: 1 }],
  ['在埃及，他们是奴隶', 'brick', 7, { cx: 190, cy: 158, z: 1.2 }],
  ['探子抬回来过一大挂', 'grapes', 8, { cx: 215, cy: 156, z: 1.3, x: 215 }],
  ['眼睛挖出来', 'rt2', 6, { cx: 200, cy: 160, z: 1.35, out: 1 }],
  ['话带回来了', 'don', 6, { cx: 170, cy: 150, z: 0.85 }],
  ['我没有拿过他们一头驴', 'don', 7, { cx: 176, cy: 160, z: 1.6, look: 1 }],
  ['拴在那里的驴抬起头', 'don', 5, { cx: 268, cy: 188, z: 2.3 }],
  ['第二天天刚亮', 'gate', 7, { cx: 110, cy: 140, z: 0.7, come: 1 }],
  ['二百五十缕烟', 'gate', 7, { cx: 70, cy: 130, z: 1.05, smoke: 1 }],
  ['炭在铜盘里轻轻地响', 'hands', 6, { cx: 215, cy: 160, z: 1.15 }],
  ['两个老人，对着', 'gate1', 7, { cx: 286, cy: 160, z: 1.6 }],
  ['可拉还不放心', 'gate1', 7, { cx: 0, cy: 150, z: 0.66, crowd: 1 }],
  ['烟的后面亮了起来', 'gate1', 8, { cx: 220, cy: 96, z: 0.9, glory: 1 }],
  ['在一瞬间灭掉他们', 'gate1', 7, { cx: 292, cy: 124, z: 1.35 }],
  ['摩西只要往旁边走开', 'gate1', 6, { cx: 10, cy: 156, z: 1.2 }],
  ['他没有走开', 'gate1', 6, { cx: 296, cy: 192, z: 1.9, bow: 1 }],
  ['一个人犯罪，你就要向全体会众发怒吗', 'gate1', 7, { cx: 230, cy: 130, z: 0.95 }],
  ['摩西爬起来，往那几顶帐篷走', 'way', 7, { cx: 215, cy: 158, z: 1.4 }],
  ['他对住在周围的人喊', 'ring', 7, { cx: 20, cy: 156, z: 1.25, call: 1 }],
  ['正抱着一只水罐', 'ring', 8, { cx: 396, cy: 196, z: 1.75, jar: 1, back: 0.35 }],
  ['留下一大圈空地', 'ring', 7, { cx: 200, cy: 150, z: 0.62, back: 1, call: 0 }],
  ['站在自己的帐篷门口', 'ring', 7, { cx: 212, cy: 164, z: 1.35, out: 1 }],
  ['隔着那一圈空地', 'ring', 7, { cx: -20, cy: 160, z: 1.7, call: 0.6 }],
  ['把他们活活吞下去', 'ring', 7, { cx: 120, cy: 156, z: 0.85, call: 1 }],
  ['风把帐篷的门帘掀起来', 'ring', 5, { cx: 212, cy: 184, z: 1.9, flap: 1, call: 0 }],
  ['他们脚下的地就裂开了', 'ring', 5, { cx: 200, cy: 206, z: 1.35, crack: 1, dust: 0.8 }],
  ['绳子一根一根绷断', 'peg', 6, { cx: 200, cy: 176, z: 1.25, snap: 1 }],
  ['只听见一声喊', 'ring2', 5, { cx: 20, cy: 160, z: 1.15 }],
  ['地在他们上面合上', 'ring2', 6, { cx: 212, cy: 196, z: 1.1, dust: 0.4, crack: 0 }],
  ['是一片平地', 'ring2', 8, { cx: 212, cy: 170, z: 0.85, dust: 0 }],
  ['人都往外逃', 'flee', 7, { cx: 215, cy: 160, z: 1.25 }],
  ['还端着香炉站着', 'gate2', 6, { cx: 80, cy: 146, z: 0.95, glory: 0.7 }],
  ['只是一下，很亮', 'gate2', 5, { cx: 190, cy: 110, z: 0.8, flash: 1 }],
  ['烧掉了那献香的', 'gate2', 6, { cx: 40, cy: 206, z: 1.15, men: 0, glory: 0.2 }],
  ['冒着一缕细细的烟', 'gate2', 6, { cx: 318, cy: 158, z: 2 }],
  ['摩西走回来，停住了', 'gate2', 8, { cx: 60, cy: 170, z: 0.85, mx: -96 }],
  ['没有一个人敢去捡', 'gate2', 7, { cx: 96, cy: 238, z: 2.5 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];

/** 这几章共用的小件（人群、香炉、伏地、帐篷） */
const common = (S) => {
  const { poly, limb, box, oval, glow, fade, put, lens, person, sky, tent } = S, last = {};
  /** 位置在变就走路，停了就站好 */
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const rod = (x, y, h, rot = 0, up = 0.5) => put(x, y, 1, () => { limb([[0, h * (1 - up)], [0, -h * up]], '#7a4c2c', 3.6); limb([[0, h * (1 - up)], [0, -h * up]], '#a8713f', 1.4); oval(0, -h * up, 3.2, 3.6, '#7a4c2c'); }, rot);
  /** 香炉：手握的地方在 (x, y)，铜盘在前面；lit 炭有多红 */
  const pan = (x, y, k = 1, { lit = 1, rot = 0, face = 1 } = {}) => put(x, y, k, () => { limb([[-3, 1], [15, 0]], '#8a5228', 3.6); limb([[-3, 0], [15, -1]], '#cf8f50', 1.4); poly([[13, -5], [38, -5], [34, 5], [17, 5]], '#b0713a'); poly([[28, -5], [38, -5], [34, 5], [27, 5]], '#8f5829'); limb([[13, -5], [38, -5]], '#e0a868', 2); for (let n = 0; n < 5; n++) oval(16.6 + n * 4.4, -6.4 - (n % 2) * 1.6, 2.7, 2.2, lit > 0.2 ? (n % 2 ? '#ffb45c' : '#e2582e') : '#4a3a38'); if (lit > 0.05) glow(26, -7, 24, 0.55 * lit, '255,140,70'); }, rot, face);
  /** 一缕烟，底在 (x, y)，升 h 高 */
  const wisp = (x, y, h, now, a = 1, w = 1, n = 6, c = '246,238,226') => { if (a <= 0.02) return; const at = (t) => x + (Math.sin(t * 6 - now * 1.1 + x) * 9 * t + Math.sin(t * 11 - now * 0.7) * 3 * t + t * t * 14) * w; for (const [e, q, o] of [[1, 11, 0.12], [0.85, 7, 0.15], [0.68, 4, 0.2], [0.5, 2.4, 0.26]]) { const l = [], r = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * e, k = (0.8 + t * q) * Math.min(1, (1 - i / 12) * 3) * w; l.push([at(t) - k, y - t * h]); r.push([at(t) + k, y - t * h]); } poly([...l, ...r.reverse()], `rgba(${c},${o * a})`); } };
  /** 人群里的一个：长袍加头巾。arm 手抬起来；hold 1 端着香炉；bend 弯腰 */
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0, hold = 0, lit = 1, shake = 0, now = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5], j = shake * Math.sin(now * 19 + i) * 1.1; put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (hold) { pan(23, -58 + j, 0.86, { lit }); limb([[6, -74], [14, -60 + j * 0.4], [23, -58 + j]], c, 7); oval(24, -58 + j, 4, 4, q); } else if (arm > 0) { const hy = lerp(-44, -88, arm); limb([[6, -74], [16, lerp(-58, -72, arm)], [24, hy]], c, 7); oval(25, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  /** 营地：后面几排帐篷 */
  const tents = (y, lit = 0, o = 0) => { for (let n = 0; n < 11; n++) tent(-520 + n * 150 + RN[n] * 40 - o, y - 10, 0.42, lit, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); for (let n = 0; n < 8; n++) tent(-560 + n * 230 + RN[n + 9] * 30 - o, y + 4, 0.72, lit, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); };
  /** 脸伏在地上。b 0 站着 → 1 伏着 */
  const bowing = (who, x, y, b = 1, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 13, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  const skies = (a, b, t, v, now, o = {}, o2 = o) => { sky(a, v, now, o); if (t > 0.01) fade(t, () => sky(b, v, now, o2)); };
  /** 一团团的灰，盖住 x0–x1、从 y 往上 h */
  const pall = (x0, x1, y, h, now, a, c = '214,178,132') => { if (a <= 0.02) return; for (let n = 0; n < 34; n++) { const u = RN[n + 140], r = 26 + RN[n + 180] * 26; oval(lerp(x0, x1, RN[n + 100]) + Math.sin(now * 0.5 + n) * 8, y - u * h * a, r * 1.5, r, `rgba(${c},${cl(a * 0.62)})`); } };
  return { gait, rod, pan, wisp, folk, grit, tents, bowing, skies, pall };
};

const sets = (K) => {
  const S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), X = exodusStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, tent, bush, rock, donkey, jar, blaze, dust } = S;
  const { gait, rod, pan, wisp, folk, grit, tents, bowing, skies, pall } = common(S);
  const br = (now, i = 0) => Math.sin(now * 1.6 + i) * 0.7;

  /** 摩西的帐篷门口，左边是二百五十个首领 */
  const front = ({ now, p }) => {
    const v = cam(p, now), off = p.leave * 620; sky('day', v, now, { sun: [86, 40, 15], hills: ['#a9988c', '#8f7f74'] });
    lens(v, 0.7, () => { flat(208, '#c49f70'); tents(212); });
    lens(v, 1, () => {
      flat(228, '#d6b07e'); grit(228); tent(414, 236, 1.75, 0.2, '#5d4650', '#473640');
      Z.crowd(now, { x0: -760 - off, x1: 150 - off, y: 230, rows: 4, n: 42, k: 2.6, gap: 5 });
      const f = p.leave > 0.02 ? -1 : 1; for (let n = 0; n < 13; n++) { const x = -232 + n * 27 + RN[n] * 9 - off; folk(x, 231 + (n % 2) * 4 + (p.leave > 0.02 && p.leave < 0.98 ? Math.abs(Math.sin(now * 6 + n)) * -1.6 : 0), 0.96, n * 3 + 1, { face: f }); }
      person('abiram', 138 - off, 239, { face: f, step: gait('ab', -off), h1: [15, -42], breath: br(now, 1) }); person('dathan', 176 - off, 240, { face: f, step: gait('da', -off), h1: [18, -50], h2: [12, -46], nod: -0.05, breath: br(now, 2) });
      const kx = p.kx - off * 0.9, ka = p.karm; person('korah', kx, 242, { k: 1.03, face: f, step: gait('ko', kx), nod: -0.08, h1: [lerp(16, 30, ka), lerp(-46, -84, ka)], h2: [lerp(6, -24, ka), lerp(-42, -72, ka)], breath: br(now) });
      person('aaron', p.ax, 238, { face: -1, step: gait('aa', p.ax), nod: 0.08 + p.nod * 0.4, breath: br(now, 3) });
      const mx = p.mx, st = gait('mo', mx); if (p.bow > 0.04) { limb([[mx + 6, 243], [mx - 84, 249]], '#7a4c2c', 3.6); bowing('mosesold', mx, 241, p.bow, { face: -1 }); }
      else { const a = p.arm, q = p.point; rod(mx - 20, 184, 98, 0, 0.46); person('mosesold', mx, 241, { face: -1, step: st, nod: 0.03, h1: [20, -57], h2: [lerp(lerp(-5, 34, a), -30, q), lerp(lerp(-40, -72, a), -64, q)], breath: br(now, 4) }); }
    });
  };

  /** 会幕门口：左边端香炉的人，右边摩西和亚伦 */
  const gate = ({ now, p, sunk = 0 }) => {
    const v = cam(p, now), G = p.glory, off = (1 - p.come) * 420; H.court(v, now, { kind: p.mx < 0 || G > 0.5 ? 'day' : 'dawn', sun: [40, 60, 14], altar: false, chair: false, lit: 0.4 + G * 0.6 });
    lens(v, 1, () => {
      Z.cloudBank(250, -8, 250, 62, now, 1, mix('#f1e6da', '#ffe9b0', G), mix('#cdbfb8', '#f2c979', G), 10);
      if (G > 0.01) { glow(250, 20, 260, 0.75 * G, '255,232,168'); glow(250, 130, 190, 0.6 * G, '255,240,200'); }
      if (p.crowd > 0.02) Z.crowd(now, { x0: -900, x1: 60, y: 236, rows: 4, n: 40, k: 2.4 * 1, gap: 6, back: 0 });
      const alive = p.men > 0.5 && p.flash < 0.5;
      if (alive) for (let r = 0; r < 2; r++) for (let n = 0; n < 10; n++) { const i = r * 10 + n, x = -196 + n * 37 + r * 16 + RN[i] * 9 - off - (r ? 0 : 6), y = 238 + r * 14 + (p.come < 0.98 ? Math.abs(Math.sin(now * 5 + i)) * -1.8 : 0); folk(x, y, 0.94 + r * 0.06, i * 3 + 2, { hold: 1, shake: i % 4 === 3 ? 1 : 0, now }); if (p.smoke > 0.02) wisp(x + 44, y - 62, 120, now, p.smoke * 0.9, 1, 5); }
      if (alive && !sunk) { person('korah', 204 - off, 247, { k: 1.03, nod: -0.06, h1: [23, -56], h2: [16, -50], step: gait('ko', -off), breath: br(now) }); pan(228 - off, 189, 0.9); wisp(252 - off, 182, 130, now, p.smoke, 1.1); }
      if (p.smoke > 0.02 && alive) for (let n = 0; n < 9; n++) oval(-260 + n * 62 + Math.sin(now * 0.3 + n) * 14, 92 + RN[n] * 26, 62, 15, `rgba(250,240,228,${0.26 * p.smoke})`);
      if (!alive) for (let n = 0; n < 26; n++) { const x = -330 + n * 21 + RN[n] * 14, y = 240 + RN[n + 30] * 52; put(x, y, 0.86 + RN[n + 9] * 0.2, () => pan(-20, 0, 1, { lit: RN[n + 60] > 0.45 ? 0.6 + 0.3 * Math.sin(now * 2 + n) : 0 }), (RN[n + 70] - 0.5) * 0.5, n % 2 ? 1 : -1); if (n % 2 === 0) wisp(x, y - 6, 60, now, 0.7, 0.7, 4, '236,228,220'); }
      const ax = 332; if (p.bow > 0.04) { pan(ax - 62, 236, 0.86, { face: -1 }); wisp(ax - 84, 230, 90, now, 0.8); bowing('aaron', ax + 14, 240, p.bow, { face: -1 }); } else { person('aaron', ax, 240, { face: -1, h1: [22, -57], h2: [15, -52], nod: 0.12, breath: br(now, 2) }); pan(ax - 23, 183, 0.86, { face: -1 }); wisp(ax - 46, 176, 110, now, 1, 0.8); }
      const mx = p.mx, back = mx < 200; if (p.bow > 0.04) bowing('mosesold', mx - 12, 250, p.bow, { face: -1 }); else if (mx > -390) { rod(mx + (back ? 20 : -20), 192, 98, 0, 0.46); person('mosesold', mx, 250, { face: back ? 1 : -1, step: gait('mo', mx), h1: [20, -57], nod: back ? 0.25 : 0, breath: br(now, 4) }); }
    });
    if (p.flash > 0.01) { const a = Math.sin(Math.PI * cl(p.flash * 0.9)) * p.men; lens(v, 1, () => { glow(40, 180, 460, a, '255,226,150'); glow(40, 190, 300, a, '255,246,220'); }); box(-1600, -900, 3800, 2400, `rgba(255,240,205,${0.8 * a})`); }
  };

  /** 大坍、亚比兰家的帐篷门口，傍晚 */
  const rt = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a5070', '#613f5c'] });
    lens(v, 0.7, () => { flat(208, '#9a6450'); tents(212, 0.4); });
    lens(v, 1, () => {
      flat(230, '#b57a56'); grit(230); tent(300, 240, 2.1, 0.55, '#5a3f44', '#432f38');
      // 门洞里的两个人：暗影
      const o = p.out; g2(() => { person('abiram', 372, 236, { k: 0.92, face: -1, sit: 1, seat: 12, legs: 'cross', h1: [18, -26], breath: br(now) }); });
      person('dathan', lerp(336, 316, o), 239, { k: 0.98, face: -1, nod: -0.05, h1: [lerp(15, 36, o), lerp(-46, -76 + Math.sin(now * 3) * 3, o)], breath: br(now, 1) });
      const s = p.start; person('servant', p.mx, 242, { step: gait('sv', p.mx), lean: -0.1 * s, nod: 0.05 + 0.1 * s, h1: [lerp(14, 20, s), lerp(-42, -50, s)], breath: br(now, 2) }); jar(196, 246, 0.7); jar(178, 249, 0.55, '#a85a34');
    });
  };
  const g2 = (f) => f();

  /** 三顶帐篷外面一圈空地 */
  const TENTS = [[126, 226, 1.05, '#5a4448', '#43333c'], [318, 226, 1.05, '#4f3e48', '#3a2c36'], [222, 236, 1.25, '#5d4038', '#45302c']];
  const ring = ({ now, p }) => {
    const v = cam(p, now), q = p.back, jx = p.crack > 0.02 && p.crack < 0.999 ? Math.sin(now * 31) * 1.6 : 0; sky('noon', v, now, { hills: ['#b3a08e', '#9c8874'] });
    lens(v, 0.7, () => { flat(206, '#c9a272'); tents(200, 0); });
    lens(v, 1, () => put(jx, 0, 1, () => {
      flat(207, '#dbb682'); grit(224); oval(212, 262, 270, 46, 'rgba(255,240,206,.22)');
      // 圈子后面的人
      for (let n = 0; n < 14; n++) { const u = n / 13, x = lerp(lerp(40, 400, u), u < 0.5 ? lerp(-190, 8, u * 2) : lerp(412, 600, u * 2 - 1), q); folk(x, 219 - (1 - Math.abs(u - 0.5) * 2) * 8 * q, 0.6, n + 3, { face: x < 212 ? 1 : -1, bend: p.jolt * -0.12 }); }
      if (p.gone < 0.5) {
        for (const [i, [x, y, k, c, d]] of TENTS.entries()) { tent(x, y, k, 0, c, d); const w = Math.sin(now * 2.2 + i) * 5 * p.flap; put(x + 17 * k, y, k, () => poly([[-13, -39], [13, -40], [19 + w, -2], [-2 + w * 1.6, -2 - p.flap * 7]], '#7d5f58')); }
        const o = p.out, here = 1 - cl((p.crack - 0.02) * 3.6); if (o > 0.05 && here > 0.01) fade(here, () => { const st = o < 0.98 ? now * 5 : null; const A = (w, x, y, op) => person(w, x + (1 - o) * 12, y, { step: st, breath: br(now, x), ...op }); A('dathan', 236, 246, { face: -1, h1: [16, -48] }); A('woman2', 266, 245, { face: -1, k: 0.95, h1: [14, -40] }); A('child', 252, 249, { face: -1, k: 0.56 }); A('abiram', 142, 240, { face: -1, k: 0.95, h1: [16, -48] }); A('woman', 168, 239, { face: -1, k: 0.9 }); A('child', 184, 243, { face: -1, k: 0.5 }); });
      } else { limb([[36, 252], [80, 247], [120, 253], [164, 246], [214, 252], [262, 246], [312, 253], [356, 248], [398, 252]], '#b88f60', 3); for (let n = 0; n < 20; n++) oval(40 + n * 18, 251 + (RN[n] - 0.5) * 12, 6 + RN[n + 20] * 6, 2.4, n % 2 ? '#c69c6a' : '#e6c594'); }
      // 隔壁的女人和水罐
      const w = p.jar, wx = lerp(384, 436, cl(w * 1.7 - 0.7)), gone = q > 0.9; if (p.gone < 0.5 && w > 0.42) jar(366, 262, 0.72); if (!gone) { const low = Math.sin(Math.PI * cl(w * 1.6)), away = w > 0.62; person('woman', wx, 262, { face: away ? 1 : -1, step: gait('nb', wx), lean: low * 0.75, h1: away ? [15, -36] : [18, lerp(-52, -26, low)], h2: away ? null : [16, lerp(-44, -20, low)] }); person('child', wx + 30, 263, { k: 0.6, face: away ? 1 : -1, step: gait('nc', wx) }); if (w <= 0.42) jar(wx - 20, lerp(222, 262, low), 0.72); }
      // 前面两边的人
      for (let n = 0; n < 6; n++) { const x = lerp(-150 + n * 34, -232 + n * 27, q); if (n < 5) folk(x, 254 + (n % 2) * 5, 1, n + 1, { bend: p.jolt * -0.16 }); } for (let n = 0; n < 5; n++) folk(lerp(500, 530, q) + n * 32, 256 + (n % 2) * 5, 1, n + 4, { face: -1, bend: p.jolt * -0.16 });
      person('elder', -76, 258, { breath: br(now), lean: p.jolt * -0.2 }); const c = p.call; rod(-6, 206, 98, 0, 0.46); person('mosesold', -26, 260, { h1: [20, -54], h2: [lerp(6, 36, c), lerp(-42, -80, c)], nod: -0.04, lean: p.jolt * -0.12, breath: br(now, 2) });
      pall(70, 370, 250, 150, now, p.dust); if (p.dust > 0.02) oval(212, 250, 210, 26, `rgba(214,178,132,${0.7 * cl(p.dust)})`);
      if (p.crack > 0.01) { const P = [[40, 258], [70, 250], [92, 254], [112, 246], [150, 257], [168, 249], [204, 258], [232, 250], [252, 256], [286, 247], [318, 257], [346, 250], [384, 256]], e = p.gone > 0.5 ? 390 : 40 + p.crack * 350, Q = P.filter(([x]) => x <= e); if (Q.length > 1) { const w = (i) => Math.sin((Math.PI * (i + 0.4)) / Q.length) * 8 * p.crack + 0.6; for (const [o, c] of [[2.6, '#8f6a48'], [0, '#1d1014']]) { poly([...Q.map(([x, y], i) => [x, y - w(i) * 0.55 - o]), ...Q.map(([x, y], i) => [x + 3, y + w(i) + o]).reverse()], c); for (let i = 1; i < Q.length - 1; i++) { const [x, y] = Q[i], d = i % 2 ? -1 : 1; poly([[x - 3 - o, y], [x + 5 + o, y], [x + 16 * (i % 3 ? 1 : -1), y + d * (15 + o)]], c); } } } }
    }));
  };

  return {
    front, front2: front, rt, rt2: rt, ring, ring2: ring, gate, gate1: gate, gate2: (a) => gate({ ...a, sunk: 1 }),
    bush({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7f5268', '#5f3c58'] });
      lens(v, 1, () => { flat(226, '#8f5a50'); grit(226); rock(390, 236, 1.4, '#7d5a58', '#5f424c'); rock(10, 240, 1, '#7d5a58', '#5f424c'); glow(286, 180, 170, 0.8, '255,190,100'); for (const [x, h] of [[262, 34], [284, 48], [306, 38]]) limb([[284, 238], [x, 238 - h], [x + (x - 284) * 0.5, 224 - h]], '#4a5a3a', 4); bush(284, 236, 2, '#5f7f4a'); blaze(284, 230, 76, 96, now, 0.88); bush(268, 238, 0.9, '#6f8f55'); bush(302, 239, 0.8, '#6f8f55');
        const n = p.no; person('moses', 146, 240, { lean: -0.16 * n, nod: 0.12 * n, h1: [lerp(12, 34, n), lerp(-42, -66 + Math.sin(now * 2.4) * 2, n)], h2: [lerp(0, 30, n), lerp(-42, -56 + Math.sin(now * 2.4 + 1) * 2, n)], breath: br(now) }); limb([[84, 244], [174, 249]], '#7a4c2c', 3.6); });
    },
    coals({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a5070', '#613f5c'] });
      lens(v, 1, () => { flat(236, '#a86e54'); const u = p.put; pan(82, 200, 4.6, { lit: 1 }); limb([[-20, 238], [40, 214], [98, 200]], '#4f6f5f', 34); limb([[62, 208], [100, 200]], '#a26a44', 24); for (const y of [192, 200, 208]) limb([[98, y - 1], [116, y + 1]], '#a26a44', 8.4);
        const hy = lerp(86, 112, Math.sin(Math.PI * cl(u)) + u * 0.4); limb([[330, 20], [268, 66], [222, hy]], '#4f6f5f', 28); limb([[246, hy - 22], [216, hy + 2]], '#a26a44', 19); for (const o of [-6, 0, 6]) limb([[216 + o, hy + 2], [208 + o * 1.4, hy + 18]], '#a26a44', 7); for (let n = 0; n < 14; n++) { const t = fr(now * 0.9 + n / 14); oval(200 + (RN[n] - 0.5) * 32, lerp(hy + 22, 168, t), 1.9, 1.9, `rgba(240,214,150,${u * 0.95})`); }
        for (const x of [170, 200, 230]) wisp(x, 166, 150, now + x, 0.3 + u * 0.7, 2, 7); });
    },
    /** 三只手，三个香炉；中间那只在抖 */
    hands({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 70, 14], hills: ['#a5798a', '#8a6276'] });
      lens(v, 1, () => { flat(232, '#c99a72'); for (const [i, [x, y, c, q]] of [[-30, 128, '#7a5f8a', '#a26a44'], [96, 168, '#5a8a94', '#94603d'], [222, 214, '#a08358', '#b07850']].entries()) { const j = i === 1 ? Math.sin(now * 21) * 2 : 0, Y = y + j; wisp(x + 76, Y - 24, 170, now + i * 3, 1, 2); pan(x + 10, Y, 2.5, { lit: 1, rot: j * 0.012 }); limb([[x - 160, y + 74], [x - 60, y + 26], [x - 8, Y + 4]], c, 30); limb([[x - 26, Y + 12], [x + 2, Y + 2]], q, 17); for (const o of [-6, 1, 8]) limb([[x + 2, Y + o], [x + 15, Y + o]], q, 7); } });
    },
    sons({ now, p }) {
      const v = cam(p, now); sky('dark', v, now, { hills: null });
      lens(v, 1, () => { flat(226, '#2f2434'); glow(200, 210, 230, 0.4, '200,150,120'); oval(210, 248, 150, 15, 'rgba(230,190,140,.12)'); for (let n = -6; n < 14; n++) limb([[n * 48 - 40, -80], [n * 48 - 40 + Math.sin(now * 0.6 + n) * 3, 226]], '#241b2b', 16); person('aaron', 116, 244, { nod: 0.12 + 0.4 * p.look, lean: 0.1 * p.look, h1: [12, -44], h2: [8, -41], breath: br(now) }); put(212, 246, 1, () => pan(0, 0, 1.2, { lit: 0.3 }), 0.08); put(300, 254, 1, () => pan(0, 0, 1.2, { lit: 0.2 }), -0.1, -1); wisp(243, 238, 120, now, 0.8, 0.9); wisp(270, 246, 110, now + 3, 0.7, 0.9); });
    },
    carry({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.05) * 230; sky('dawn', v, now, { sun: [330, 80, 14], hills: ['#a5798a', '#8a6276'] });
      lens(v, 1, () => { flat(222, '#c99a72'); grit(224); for (let n = -3; n < 9; n++) rock(n * 115 - o + 60, 226, 0.5 + RN[n + 5] * 0.3, '#a87f68', '#8a6454');
        const x = p.x; const st = now * 5.4, b = Math.abs(Math.sin(st)) * 1.2; person('levite', x - 58, 242, { step: st + 2, h1: [4, -78] }); person('korah', x + 58, 244, { step: st + 3, h1: [4, -78] }); limb([[x - 76, 166 - b], [x + 78, 166 - b]], '#d99a3e', 5);
        put(x, 164 - b, 1, () => { poly([[-22, 12], [-26, -22], [-15, -38], [0, -28], [15, -38], [26, -22], [22, 12]], '#3f6aa8'); limb([[-11, -28], [-8, 9]], '#31558a', 2); limb([[9, -28], [7, 9]], '#31558a', 2); limb([[-22, 11], [22, 11]], '#e0a94c', 2.4); });
        person('levite', x - 190, 246, { step: now * 5.4, h1: [16, -68] }); person('levite', x - 262, 246, { step: now * 5.4 + 1, h1: [4, -74] }); limb([[x - 276, 172], [x - 170, 174]], '#d99a3e', 4); poly([[x - 252, 176], [x - 240, 130], [x - 206, 130], [x - 194, 176]], '#3f6aa8'); limb([[x - 250, 172], [x - 196, 172]], '#e0a94c', 2.4);
        person('aaron', x + 170, 246, { step: now * 5.4 + 2, h1: [12, -44] }); dust(252, now, 0.14); });
    },
    brick({ now, p }) { const v = cam(p, now); X.brickyard(v, now, { straw: 0.4, work: 1, rows: 3 }); lens(v, 1, () => { const w = Math.sin(now * 2.2); person('slave', 130, 246, { lean: 0.8, sit: 0.25, seat: 36, nod: 0.2, h1: [34, -8 + w * 4], h2: [28, -8 - w * 3] }); X.mould(166, 246, 1, 1); person('slave', 206, 250, { lean: 0.42, step: now * 3, h1: [18, -58], h2: [14, -54] }); X.stack(212, 194, 3, 2, 0.6); person('overseer', 292, 244, { face: -1, h1: [22, -76], nod: 0.1 }); X.rod(270, 168, 46, -0.5); }); },
    grapes({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a5a07c', '#8f8a62'] });
      lens(v, 0.7, () => { flat(208, '#c9a272'); tents(212); });
      lens(v, 1, () => { flat(228, '#dbb682'); grit(228); const x = p.x, st = gait('gr', x), b = st === null ? 0 : Math.sin(now * 5) * 1.6; person('brother2', x - 78, 243, { step: st, h1: [6, -78] }); person('joshua', x + 74, 243, { step: st, h1: [6, -78] }); limb([[x - 104, 164], [x + 112, 164]], '#7a4c2c', 5); limb([[x, 164], [x + b, 176]], '#5f7f3a', 4); poly([[x - 30, 172], [x - 6, 160], [x + 24, 170], [x + 8, 182]], '#6f9a48'); for (let r = 0; r < 7; r++) for (let n = 0; n < 6 - Math.floor(r * 0.8); n++) { const m = 6 - Math.floor(r * 0.8); oval(x + b + (n - (m - 1) / 2) * 11, 180 + r * 8.4, 6.6, 6.6, (n + r) % 3 ? '#6a3f7f' : '#8a5a9f'); }
        for (let n = 0; n < 5; n++) { folk(-70 + n * 30, 236, 0.9, n + 2, {}); folk(352 + n * 34, 236, 0.9, n + 5, { face: -1, arm: n % 2 ? 0.6 : 0 }); } });
    },
    don({ now, p }) {
      const v = cam(p, now); skies('dusk', 'night', 0.6, v, now, { hills: ['#5f3f66', '#472f52'] }); lens(v, 0.65, () => { flat(208, '#5d4358'); tents(210, 0.6); });
      lens(v, 1, () => { flat(228, '#7a5454'); grit(228); tent(30, 238, 1.7, 0.4, '#4d3a48', '#3a2b38'); limb([[322, 244], [322, 204]], '#7a5a3a', 4); limb([[322, 212], [300, 210]], '#caa86a', 1.8); donkey(268, 246, 1.15, now, { face: 1 }); const q = p.look; if (q < 0.4) fade(1 - q * 2.5, () => person('servant', lerp(104, 60, q), 244, { h1: [18, -50 + Math.sin(now * 3) * 4], step: null }));
        person('mosesold', 172, 244, { face: q > 0.3 ? 1 : -1, nod: -0.24 * q, h1: [lerp(16, 28, q), lerp(-46, -82, q)], h2: [lerp(6, 22, q), lerp(-42, -78, q)], breath: Math.sin(now * 2.6) * 1.1 }); });
    },
    way({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.09) * 460; sky('noon', v, now, { hills: ['#b3a08e', '#9c8874'] });
      lens(v, 1, () => { flat(216, '#d3ab78'); for (let n = -3; n < 6; n++) tent(n * 230 - o * 0.5 + 60, 224, 0.95, 0, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); flat(232, '#dbb682'); for (let n = 0; n < 30; n++) { const x = -420 + fr(RN[n] - o / 920) * 1240; limb([[x, 240 + RN[n + 50] * 60], [x + 12, 240 + RN[n + 50] * 60]], 'rgba(90,60,40,.2)', 1.8); }
        const st = now * 5.6; person('elder', 40, 244, { step: st + 1, lean: 0.08 }); person('man2', 90, 246, { step: st + 2.4, lean: 0.08 }); person('elder', 142, 244, { step: st + 4, lean: 0.08, k: 0.97 }); rod(264, 192, 98, 0.08, 0.46); person('mosesold', 240, 246, { k: 1.04, step: st, lean: 0.14, h1: [23, -56] }); });
    },
    peg({ now, p }) {
      const v = cam(p, now), u = p.snap, j = Math.sin(now * 34) * 2 * Math.sin(Math.PI * cl(u)); sky('noon', v, now, { hills: ['#b3a08e', '#9c8874'] });
      lens(v, 1, () => put(j, 0, 1, () => { flat(212, '#dbb682'); poly([[-300, -200], [60, -200], [128, 40], [170, 214], [-300, 214]], '#5d4038'); poly([[60, -200], [128, 40], [170, 214], [120, 214], [70, 20]], '#45302c'); for (let n = 0; n < 4; n++) { const s = cl(u * 5 - n), y = 40 + n * 38, x = 128 + n * 11, ex = 300 + n * 16, ey = 222 + n * 13; limb([[ex + 6, ey + 14], [ex - 4, ey - 16]], '#7a5a3a', 7); if (s < 0.5) limb([[x, y], [ex - 2, ey - 10]], '#d8be96', 3.4); else { const w = Math.sin(now * 4 + n) * 5; limb([[x, y], [x + 26, y + 34 + w], [x + 14, y + 74]], '#d8be96', 3.4); limb([[ex - 2, ey - 10], [ex - 26, ey + 2], [ex - 44, ey - 2 + w * 0.3]], '#d8be96', 3.4); } }
        limb([[-60, 262], [40, 252], [110, 266], [190, 254], [250, 270], [330, 262]], '#3a2620', 9 * cl(u * 2)); limb([[-60, 262], [40, 252], [110, 266], [190, 254], [250, 270], [330, 262]], '#150c10', 5 * cl(u * 2)); pall(-140, 260, 262, 120, now, 0.2 + u * 0.45); }));
    },
    flee({ now, p }) {
      const v = cam(p, now), o = fr(now * 0.16) * 460; sky('noon', v, now, { hills: ['#b3a08e', '#9c8874'] });
      lens(v, 1, () => { flat(216, '#d3ab78'); for (let n = -3; n < 6; n++) tent(n * 230 - o * 0.5 + 40, 224, 0.95, 0, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); flat(230, '#dbb682'); pall(-420, -120, 262, 160, now, 0.8); const st = now * 9;
        for (const [w, x, y, k] of [['man2', -40, 238, 0.92], ['brother', 40, 236, 0.92], ['woman2', 112, 238, 0.92], ['man', 330, 238, 0.94], ['brother2', 396, 240, 0.94], ['servant', -110, 240, 0.94]]) person(w, x, y, { k, step: st + x, lean: 0.34, h1: [24, -62], h2: [-14, -58] });
        person('woman', 222, 250, { k: 1.08, step: st, lean: 0.24, nod: 0.05, h1: [22, -56], h2: [18, -44] }); person('child', 246, 224, { k: 0.52, face: -1, sit: 1, seat: 10, h1: [22, -52], nod: 0.2 }); limb([[232, 178], [246, 200], [256, 196]], '#a86a7a', 7); oval(257, 196, 4, 4, '#ad7449'); person('man', 306, 254, { step: st + 2, lean: 0.36, h1: [26, -64], h2: [-14, -56] });
        for (let n = 0; n < 10; n++) { const u = fr(now * 0.7 + n / 10); oval(lerp(300, -80, u) + RN[n] * 60, 256 - u * 12, 12 + u * 16, 4 + u * 7, `rgba(236,208,164,${0.4 * (1 - u)})`); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
