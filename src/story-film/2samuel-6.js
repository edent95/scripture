// 《撒母耳记下》第 6 章，「讲成故事」的写法：大卫去接约柜，第一次用车拉，乌撒伸手一扶就倒下了；三个月后改用人抬，走六步，没有人倒下，他跳起舞来；窗户后面的米甲看不起他。
// 人是平涂的（people.js），长相与布景在 bible-stage.js，约柜在 shiloh-stage.js。乌撒的死不画人：地上一根赶牛的棍子，和空出来的一块地。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { shilohStage } from './shiloh-stage.js';
import { DAVID_FOLK, HALL, davidStage } from './david-stage.js';

const lad = (cloth, shade, sash, hair = '#2a1c1a') => ({ ...FOLK.servant, cloth, top: cloth, shade, sash, hair });
const MORE = {
  uzzah: { ...FOLK.brother, cloth: '#a8693a', top: '#a8693a', shade: '#82502b', sash: '#e6d3a0', gown: 0 }, ahio: { ...lad('#6f8f6a', '#547050', '#e6d3a0'), hair: '#3a231b' },
  play1: lad('#8a6a86', '#6b5068', '#e0c890'), play2: lad('#c08a5a', '#9a6b42', '#3f5f6f'), play3: lad('#5f8fae', '#456f8c', '#f0c46a'),
  lev: { ...FOLK.servant, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#3f6aa8', turban: '#e9dcc0' }, lev2: { ...FOLK.servant, cloth: '#e2d6ba', top: '#e2d6ba', shade: '#bcae8c', sash: '#7a4a8c', turban: '#d8c9a8', hair: '#3a231c' },
  obed: { ...FOLK.man, cloth: '#7f8f4a', top: '#7f8f4a', shade: '#626f37', sash: '#c25b3a', wrap: '#e6d8b4', band: '#626f37', hair: '#5a4636', beard: '#5a4636' },
  dancer: { ...FOLK.davidking, crown: 0, cloth: '#f7f1e2', top: '#f7f1e2', shade: '#d8ceb4', sash: '#e0b060', edge: '#f4cf7d', gown: 0 },
};

const road = { cx: 200, cy: 140, z: 0.9, x: 40, joy: 1, stum: 0, hand: 0 };
const dance = { cx: 200, cy: 140, z: 0.95, x: 250, robe: 0, go: 0, mich: 0 };
const door = { cx: 200, cy: 140, z: 0.95, dx: 40, arm: 0, back: 0, dav: 0 };
const START = {
  ark: { cx: 200, cy: 150, z: 1, veil: 0 },
  want: { cx: 170, cy: 142, z: 1 }, camp: { cx: 200, cy: 140, z: 0.85 },
  road, floor: { ...road, x: 470 }, after: { ...road, x: 470, joy: 0, stum: 0.35, cx: 420, z: 0.8, back: 0, anger: 0 },
  obed: { cx: 200, cy: 140, z: 0.9, x: -60 }, obed2: { cx: 200, cy: 140, z: 0.95 },
  roof: { cx: 200, cy: 140, z: 1, m: 0 }, tell: { cx: 200, cy: 142, z: 1, x: -20 },
  steps: { cx: 150, cy: 150, z: 1, n: 0, fire: 0 }, stepsB: { cx: 250, cy: 140, z: 0.95, n: 6, fire: 1 },
  dance, street: { ...dance, x: 90, robe: 1, go: 1, mich: 1 },
  inside: { cx: 170, cy: 140, z: 1, near: 0 }, scorn: { cx: 180, cy: 136, z: 1.2, near: 1 },
  rope: { cx: 200, cy: 110, z: 1, d: 0 }, taken: { cx: 200, cy: 140, z: 1, x: 40 },
  tent: { cx: 200, cy: 138, z: 0.9, open: 1, bless: 0 }, bread: { cx: 200, cy: 145, z: 1, give: 0 }, empty: { cx: 200, cy: 140, z: 0.95, x: 60 },
  door, talk: { ...door, dx: 158, z: 1.2 }, field: { cx: 200, cy: 150, z: 1.05 },
  night: { cx: 170, cy: 136, z: 0.95 }, bed: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['那是一个包着金子的箱子', 'ark', 8, { cx: 200, cy: 172, z: 1.8 }],
  ['箱盖上有两个基路伯', 'ark', 7, { cx: 200, cy: 146, z: 3 }],
  ['它就一直放在山冈上', 'ark', 6, { cx: 200, cy: 134, z: 0.95 }],
  ['他想把约柜接来', 'want', 7, { cx: 122, cy: 146, z: 1.7 }],
  ['他挑了三万人', 'camp', 7, { cx: 215, cy: 142, z: 1.05 }],
  ['他们预备了一辆新车', 'road', 7, { cx: 60, cy: 172, z: 1.8 }],
  ['赶车的是亚比拿达的两个儿子', 'road', 7, { cx: 105, cy: 150, z: 1.25, x: 70 }],
  ['拉着车下了山冈', 'road', 7, { cx: 250, cy: 172, z: 1.8, x: 160 }],
  ['琴响了，鼓响了', 'road', 8, { cx: 126, cy: 150, z: 1.4, x: 250 }],
  ['大卫走在最热闹的地方', 'road', 7, { cx: 290, cy: 138, z: 0.85, x: 330 }],
  ['他们走到了拿艮的禾场', 'floor', 6, { cx: 480, cy: 140, z: 0.95 }],
  ['牛绊了一下', 'floor', 4, { cx: 566, cy: 178, z: 2, stum: 1 }],
  ['乌撒伸出手，扶住了它', 'floor', 5, { cx: 446, cy: 162, z: 2.3, hand: 1 }],
  ['大卫看见了那只手', 'floor', 5, { cx: 330, cy: 150, z: 2.2, joy: 0 }],
  ['乌撒倒了下去', 'after', 7, { cx: 425, cy: 184, z: 1.7 }],
  ['琴声停了，鼓声也停了', 'after', 7, { cx: 380, cy: 134, z: 0.72, back: 1 }],
  ['大卫也发怒了', 'after', 7, { cx: 318, cy: 152, z: 1.9, anger: 1 }],
  ['大卫才觉得怕', 'after', 6, { cx: 330, cy: 156, z: 2.3, anger: 0, back: 1.4 }],
  ['他就不敢再带着它往前走', 'after', 6, { cx: 385, cy: 142, z: 1.05, back: 1.4 }],
  ['车转了个弯，约柜进了', 'obed', 7, { cx: 215, cy: 142, z: 1.15, x: 150 }],
  ['大卫空着手回到城里', 'roof', 6, { cx: 190, cy: 156, z: 1.4 }],
  ['一个月，两个月，三个月', 'roof', 9, { cx: 205, cy: 140, z: 0.95, m: 1 }],
  ['小羊生下来了', 'obed2', 8, { cx: 215, cy: 148, z: 1.25 }],
  ['有人来告诉大卫', 'tell', 6, { cx: 256, cy: 150, z: 1.4, x: 212 }],
  ['这一次没有车', 'steps', 7, { cx: 130, cy: 142, z: 1.05 }],
  ['站了起来。一步', 'steps', 5, { cx: 120, cy: 214, z: 2.2, n: 1 }],
  ['两步，三步', 'steps', 6, { cx: 262, cy: 156, z: 1.8, n: 3 }],
  ['六步。没有人倒下', 'steps', 6, { cx: 180, cy: 142, z: 1, n: 6 }],
  ['烟直直地升上去', 'stepsB', 7, { cx: 330, cy: 126, z: 1.3 }],
  ['他把王袍脱在一边', 'dance', 7, { cx: 214, cy: 176, z: 1.6, robe: 1 }],
  ['他跳起舞来', 'dance', 8, { cx: 200, cy: 150, z: 1.55, go: 1 }],
  ['羊角号吹响了', 'dance', 8, { cx: 190, cy: 136, z: 0.88, go: 1 }],
  ['站着一个女人', 'inside', 7, { cx: 165, cy: 142, z: 1.35 }],
  ['也是一扇窗户', 'rope', 8, { cx: 205, cy: 146, z: 1.25, d: 1 }],
  ['父亲把她嫁给了别人', 'taken', 7, { cx: 215, cy: 142, z: 1.2, x: 190 }],
  ['现在约柜进了城', 'street', 7, { cx: 240, cy: 118, z: 1.15, x: 150 }],
  ['心里就轻看他', 'scorn', 7, { cx: 146, cy: 124, z: 2.3 }],
  ['他们把约柜抬进一座帐篷里', 'tent', 7, { cx: 200, cy: 146, z: 1.5 }],
  ['大卫献了祭', 'tent', 7, { cx: 190, cy: 138, z: 0.92, bless: 1 }],
  ['不管男的女的，每人一个饼', 'bread', 7, { cx: 200, cy: 152, z: 1.5, give: 1 }],
  ['街上慢慢空了', 'empty', 7, { cx: 220, cy: 142, z: 1.1, x: 190 }],
  ['米甲已经从门里出来了', 'door', 6, { cx: 214, cy: 150, z: 1.25, dx: 158 }],
  ['以色列的王今天多么荣耀', 'talk', 6, { cx: 244, cy: 138, z: 2, arm: 1 }],
  ['大卫脸上的汗还没有干', 'talk', 5, { cx: 156, cy: 138, z: 2.4, arm: 1 }],
  ['在他仆人的婢女们眼前', 'talk', 7, { cx: 205, cy: 140, z: 1.35, arm: 1.3 }],
  ['这是在耶和华面前啊', 'talk', 7, { cx: 178, cy: 142, z: 1.8, arm: 0, dav: 1 }],
  ['早就死在战场上了', 'field', 7, { cx: 190, cy: 178, z: 1.7 }],
  ['我还要把自己看得更下贱', 'talk', 7, { cx: 190, cy: 140, z: 1.25, dav: 0.5, back: 1 }],
  ['直到死的那一天', 'talk', 7, { cx: 262, cy: 136, z: 1.5, dav: 0, back: 1, dx: 60 }],
  ['约柜的帐篷里亮着灯', 'night', 8, { cx: 225, cy: 134, z: 1.1 }],
  ['大卫躺在香柏木的房子里', 'bed', 9, { cx: 216, cy: 146, z: 1.12 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), H = shilohStage(S), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, ridge, sky, above, sheep, jar, house, bush, rock, palm, oil, altar } = S;
  const last = {}; const gait = (id, x, q = 0.13) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * q : null; };
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0, tone = 0) => { const c = tone || COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, tone || SKINS[n % 3]); if (!tone) oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, tone = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0, tone); } };
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  /** 一面石头墙，带垛口。cracks 石缝 */
  const rampart = (x0, x1, top, bot, c = '#d3b586', d = '#b3946a') => { box(x0, top, x1 - x0, bot - top, c); for (let x = x0; x < x1 - 4; x += 26) box(x, top - 11, 15, 12, c); box(x0, top + 3, x1 - x0, 4, d); const n1 = Math.min(90, Math.round(((x1 - x0) * (bot - top)) / 700)); for (let n = 0; n < n1; n++) box(x0 + 4 + RN[n + 30] * (x1 - x0 - 30), top + 13 + RN[n + 130] * Math.max(0, bot - top - 20), 20, 2.6, 'rgba(96,68,42,.22)', 1); };
  /** 王宫门口（david-stage 的 front），整座往右挪 dx */
  const frontAt = (v, dx, now, o) => D.front({ ...v, cx: v.cx - dx }, now, o);
  /** 大卫给约柜搭的帐篷：素色细麻布，一道蓝边；wind 风有多大，lit 里面有灯，open 门帘掀开露出约柜 */
  const arkTent = (x, y, k, now, { lit = 0, wind = 0.4, open = 0, night = 0 } = {}) => put(x, y, k, () => {
    const c = night ? '#8f8aa6' : '#e9dcbe', d = night ? '#6f6a8a' : '#cbb994', w = (n) => Math.sin(now * 3.1 + n * 1.3) * 3.4 * wind; if (lit) glow(0, -40, 130, 0.55 * lit, '255,206,130');
    for (const u of [-66, 66]) limb([[u, -52], [u * 1.42, 2]], night ? '#5a4a5c' : '#a8875a', 1.6); poly([[-66, 0], [-66, -56], [0, -88], [66, -56], [66, 0]], c);
    poly([[-66, 0], [-66 + w(1), -28], [-66, -56], [-40, -69], [-42 + w(2), -30], [-40, 0]], d); poly([[40, 0], [42 + w(3), -30], [40, -69], [66, -56], [66 + w(4), -28], [66, 0]], d);
    const o = lerp(3, 22, open); poly([[-o, 0], [-o, -54], [0, -62], [o, -54], [o, 0]], lit ? '#f6c878' : night ? '#2a2444' : '#5a4440'); if (open > 0.3) H.ark(0, -4, 0.42, { shine: 0.4, pole: 50 });
    for (const f of [-1, 1]) poly([[f * o, -56], [f * (o + 9), -60], [f * (o + 11) + w(5), -26], [f * (o + 7) + w(6) * 1.4, 0], [f * o + w(6), 0]], night ? '#4a5c94' : '#4f78b4');
    limb([[-70, -54], [0, -89], [70, -54]], night ? '#56689c' : '#4f78b4', 4); for (let n = 0; n < 9; n++) { const u = -64 + n * 16, yy = -54 - (1 - Math.abs(u) / 66) * 33; if (Math.abs(u) > 1) limb([[u, yy + 3], [u + w(n) * 0.6, yy + 10]], '#e0a94c', 1.8); } limb([[0, -88], [0, -98]], '#a8742e', 3);
  });
  /** 山脊上的城，远看：k = 1 时宽 260，底在 (x, y) */
  const cityFar = (x, y, k, { lit = 0, c = '#d3b586', d = '#b3946a' } = {}) => put(x, y, k, () => {
    for (const [u, v, w, h] of [[-96, -40, 34, 26], [-62, -48, 30, 30], [-34, -44, 34, 36], [4, -50, 36, 40], [44, -44, 30, 30], [74, -40, 30, 24], [-16, -70, 28, 26], [22, -72, 24, 24]]) { box(u, v - h, w, h + 14, c); box(u - 2, v - h - 4, w + 4, 5, d); box(u + w * 0.35, v - h + 8, 7, 8, lit && RN[Math.abs(u)] > 0.35 ? '#ffd28a' : '#6a4c3a'); }
    rampart(-126, 126, -42, -4, c, d); for (const u of [-126, 0, 112]) { box(u - 4, -56, 22, 54, d); box(u - 7, -62, 28, 8, c); }
  });
  /** 牛，头朝右；q 前腿跪下去多少 */
  const ox = (x, y, k, now, go = null, q = 0, c = '#b8713f', d = '#8f5530') => put(x, y, k, () => {
    const w = (n) => (go === null ? 0 : Math.sin(go + n) * 7); for (const [u, n, f] of [[-26, 0, 0], [18, 3, 1]]) limb([[u, -28 + 9 * q * f], [u + w(n) - 3 * q * f, -15 + 7 * q * f], [u + w(n) - 14 * q * f, -2]], d, 7.4);
    put(-26, -38, 1, () => { oval(28, 0, 36, 16, c); poly([[50, -13], [70, -24], [77, -7], [58, 13]], c); limb([[74, -19], [87, -8]], c, 13); oval(89, -6, 5.4, 5.4, '#e2bb9c'); limb([[70, -26], [68, -34], [73, -39]], '#efe3c8', 3.2); limb([[76, -25], [79, -33], [85, -36]], '#efe3c8', 3.2); oval(64, -20, 7.4, 3.4, d, 0.4); oval(24, -5, 12, 7, '#e8cfae'); limb([[-6, -6], [-13, 8], [-12, 24 + Math.sin(now * 1.4) * 3]], d, 3); limb([[52, -18], [49, 10]], '#6b4530', 5); }, 0.2 * q);
    for (const [u, n, f] of [[-18, 2, 0], [26, 5, 1]]) limb([[u, -28 + 9 * q * f], [u + w(n) + 5 * q * f, -14 + 8 * q * f], [u + w(n) - 10 * q * f, -2]], c, 7.4);
  });
  /** 新车：两个实心木轮；t 歪多少；上面放着约柜 */
  const cart = (x, y, t, { shine = 0.4, load = 1 } = {}) => { const wheel = (u) => put(u, -17, 1, () => { oval(0, 0, 17, 17, '#8a5a34'); oval(0, 0, 14, 14, '#c2925c'); limb([[-13, 0], [13, 0]], '#8a5a34', 2.6); limb([[-5, -13], [-5, 13]], '#a87a48', 1.8); limb([[5, -13], [5, 13]], '#a87a48', 1.8); }, x * 0.058); put(x, y, 1, () => { wheel(32); box(-58, -36, 122, 9, '#d6a86c', 2); limb([[-57, -28], [62, -28]], '#a87a48', 2.4); for (const u of [-54, 58]) limb([[u, -36], [u, -48]], '#c2925c', 4); limb([[62, -32], [104, -40]], '#a87a48', 5); if (load) put(4 + t * 26, -36, 1, () => H.ark(0, 2, 0.86, { shine, pole: 58 }), t * 0.9); wheel(-30); }, t); };
  const drum = (x, y, k, now) => { put(x, y, k, () => { oval(0, 0, 13, 13, '#8a4a2a'); oval(0, 0, 10.5, 10.5, '#f0dfbe'); }); };
  const shofar = (x, y, f = 1) => put(x, y, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(20, 4, 30, -20); g.lineTo(39, -14); g.quadraticCurveTo(28, 14, 0, 3); g.closePath(); g.fillStyle = '#e6cf9c'; g.fill(); limb([[22, -4], [29, 1]], '#8a5a34', 2); }, 0, f);
  const loaf = (x, y, k = 1, c = '#c98a45', d = '#e6b066') => { oval(x, y, 9 * k, 4.6 * k, c); oval(x - k, y - 1.2 * k, 7 * k, 3 * k, d); };
  /** 奏乐的人：n 0 琴 1 鼓 2 钹；play 在奏 */
  const player = (n, x, y, now, st, play, f = 1) => { const q = play * Math.sin(now * 7 + n), who = ['play1', 'play2', 'play3'][n % 3]; if (n % 3 === 2) { person(who, x, y, { face: f, step: st, h1: [22 + 5 * q, -80], h2: [14 - 5 * q, -80], nod: -0.1 * play }); for (const o of [23 + 5 * q, 17 - 5 * q]) poly([[x + f * (o - 2), y - 92], [x + f * (o + 2.4), y - 92], [x + f * (o + 2.4), y - 70], [x + f * (o - 2), y - 70]], '#f0c46a'); return; }
    if (n % 3 === 0) lyre(x + 21 * f, y - 44, 0.9, now, play, 0.1 * f); else drum(x + 20 * f, y - 62, 1, now); person(who, x, y, { face: f, step: st, h1: n % 3 ? [play > 0.3 ? 12 + 6 * q : 10, -56] : [14 + 4 * q, -58], nod: 0.1 * play * Math.sin(now * 3.5) }); };
  /** 城里的街：房子、城墙；eve 傍晚 */
  const town = (v, eve = 0) => { lens(v, 1, () => { const c = ['#d8bd92', '#c9ac80', '#e2caa0'], d = ['#b99b70', '#a88b60', '#bfa276']; for (const [x, y, q] of [[-420, 214, 1.7], [-280, 214, 1.5], [-150, 214, 1.8], [-20, 214, 1.5], [96, 214, 1.7], [216, 214, 1.4], [540, 214, 1.7], [670, 214, 1.5], [800, 214, 1.8]]) house(x, y, q, eve, c[Math.abs(x) % 3], d[Math.abs(x) % 3]); }); };
  /** 王宫朝街的那面墙，楼上一扇窗；米甲站在窗里 */
  const palace = (x, now, { on = 1, lit = 0, night = 0 } = {}) => { const c = night ? '#4c4668' : '#dcc7a0', d = night ? '#3a3556' : '#bfa67c', e = night ? '#2f2238' : '#8f5634'; box(x, 20, 150, 200, c); D.merlons(x - 6, x + 158, 10, 1, c); box(x - 8, 10, 166, 13, e, 1); for (let n = 0; n < 6; n++) box(x + n * 27, 12, 11, 8, night ? '#3f3048' : '#b9774a', 1); box(x + 112, 23, 38, 197, d); for (let n = 0; n < 16; n++) box(x + 6 + RN[n] * 90, 34 + RN[n + 20] * 170, 20, 3, 'rgba(100,72,44,.2)', 1); box(x + 26, 50, 60, 66, night ? '#2c2846' : '#8a5a3c', 3); box(x + 32, 56, 48, 56, lit ? '#f6c878' : '#2a1f2c'); if (on) { g.save(); g.beginPath(); g.rect(x + 32, 40, 48, 72); g.clip(); person('michal', x + 58, 168, { k: 0.95, face: -1, nod: 0.2, h1: [16, -52] }); g.restore(); } box(x + 24, 112, 64, 7, night ? '#5c5678' : '#a87a50', 1); };
  const robeOn = (x, y, k = 1) => put(x, y, k, () => { box(-24, -26, 48, 26, '#a89078', 4); poly([[-26, -29], [22, -31], [27, -12], [19, 0], [4, -7], [-10, 1], [-28, -6]], '#3f6f9f'); poly([[-26, -29], [-14, -30], [-16, -2], [-28, -6]], '#2f557c'); limb([[-28, -6], [-10, 0], [4, -8], [19, -1]], '#f4cf7d', 2.4); poly([[-10, -30], [-12, -41], [-5, -36], [0, -44], [5, -36], [12, -41], [10, -30]], '#f4cf7d'); });
  const spinner = (x, y, now, k = 1, go = 1) => { const t = now * 3, f = Math.cos(t), face = go ? (Math.abs(f) < 0.3 ? 0.3 * Math.sign(f || 1) : f) : 1, hop = go * Math.abs(Math.sin(now * 5.2)) * 9; oval(x, y + 2, 19 - hop * 0.6, 4, 'rgba(70,40,30,.2)'); person('dancer', x, y - hop, { k, face, step: go ? now * 5.2 : null, h1: go ? [27, -100 + Math.sin(now * 5) * 7] : [12, -44], h2: go ? [-25, -98 - Math.sin(now * 5) * 7] : undefined, nod: -0.16 * go, lean: 0.1 * Math.sin(now * 2.6) * go }); };
  const smoke = (x, y, now, a = 0.4, h = 130) => { for (let n = 0; n < 9; n++) { const u = (((now * 0.11 + n / 9) % 1) + 1) % 1; oval(x + Math.sin(u * 4 + n) * 5 * u, y - u * h, 6 + u * 13, 5 + u * 10, `rgba(250,244,232,${a * (1 - u)})`); } };

  const roadSet = (after) => ({ now, p }) => {
    const v = cam(p, now); sky(after ? 'noon' : 'day', v, now, { sun: [300, 34, 14], hills: ['#a3a488', '#8f9270'] }); const x = p.x, st = gait(after ? 'ra' : 'rd', x), J = p.joy;
    lens(v, 0.7, () => { poly([[-1500, 400], [-1500, 180], [-120, 150], [40, 168], [200, 206], [1900, 212], [1900, 400]], '#a9a06c'); });
    lens(v, 1, () => { ridge(208, 5, '#b5a26c', 0.012, 2); flat(214, '#c2aa74'); poly([[-1500, 226], [1900, 226], [1900, 262], [-1500, 262]], '#dcc394');
      // 拿艮的禾场：一圈石头、麦堆、木叉
      oval(610, 240, 190, 24, '#ecd9a8'); for (let n = 0; n < 11; n++) oval(446 + n * 33, 222 + (n % 2) * 2, 9, 5, '#a89880'); for (const [u, k] of [[690, 1.2], [746, 0.9]]) { poly([[u - 42 * k, 226], [u - 24 * k, 226 - 26 * k], [u, 226 - 40 * k], [u + 24 * k, 226 - 24 * k], [u + 42 * k, 226]], '#e0b34e'); for (let n = 0; n < 8; n++) limb([[u - 26 * k + n * 7 * k, 220], [u - 20 * k + n * 6 * k, 206 - (n % 3) * 5]], '#c99634', 1.8); } limb([[720, 226], [738, 160]], '#8a5a34', 3); for (const e of [-6, 0, 6]) limb([[738, 164], [741 + e, 148]], '#8a5a34', 2);
      for (let n = 0; n < 8; n++) bush(-240 + n * 90, 214, 0.5 + RN[n] * 0.4, n % 2 ? '#7f925a' : '#93a066');
      const bk = after ? cl(p.back) * 26 : 0; crowd(x - 640, x - 60 - bk, 226, 2, now, { rows: 3, gap: 20, bob: J, up: J }); crowd(x + 226 + bk, x + 420, 226, 2, now, { rows: 2, gap: 22, bob: J, up: J }); if (!after) crowd(x - 60, x + 226, 214, 1.8, now, { rows: 1, gap: 24, bob: J, up: J });
      const s = p.stum; person('ahio', x + 214 + bk, 246, { step: st, face: s > 0.3 ? -1 : 1, h1: s > 0.3 ? [24, -72] : [15, -46], lean: after ? -0.12 : 0 });
      ox(x + 142, 240, 0.92, now, st, 0, '#9c5f36', '#7a4728'); ox(x + 132, 248, 1, now, st === null ? null : st + 1, s); limb([[x + 104, 206], [x + 168, 200]], '#6b4530', 5);
      cart(x, 248, 0.13 * s * (after ? 1 : 1), { shine: after ? 0.8 : 0.4 });
      if (after) { poly([[x - 132, 252], [x - 122, 243], [x - 100, 240], [x - 82, 244], [x - 70, 252]], '#a8693a'); poly([[x - 104, 252], [x - 92, 243], [x - 82, 244], [x - 70, 252]], '#82502b'); limb([[x - 118, 244], [x - 112, 252]], '#e6d3a0', 4); }
      if (!after) { const h = p.hand; if (h < 0.4) limb([[x - 62, 208], [x - 40, 150]], '#8a5a34', 3); person('uzzah', x - 82 + 17 * h, 250, { step: st, lean: 0.24 * h, h1: h > 0.05 ? [lerp(18, 49, h), lerp(-44, -73, h)] : [18, -44], h2: h > 0.3 ? [38, -58] : undefined }); }
      else { glow(x - 60, 236, 70, 0.4, '255,240,200'); limb([[x - 118, 258], [x - 46, 250]], '#8a5a34', 3.4); }
      const dx = after ? x - 146 - (p.back > 1 ? (p.back - 1) * 60 : 0) : x - 140; const ds = after ? gait('dd', dx) : st;
      for (const [n, o, y] of [[0, -44, 252], [1, -92, 246], [2, -136, 254], [1, -186, 248], [0, -232, 252]]) { const u = dx + o - (after ? bk * 0.6 : 0); if (after) { if (n % 3 === 0) lyre(u + 19, y - 34, 0.9, now, 0, 0.3); else if (n % 3 === 1) drum(u + 14, y - 40, 1, now); person(['play1', 'play2', 'play3'][n], u, y, { nod: 0.18, h1: [14, -42], step: null }); } else player(n, u, y, now, st, J); }
      const an = after ? p.anger : 0, fear = after ? cl(p.back - 1, 0, 0.4) / 0.4 : 0; person('davidking', dx, 252, { face: after && fear > 0.5 ? 1 : 1, step: ds, nod: after ? lerp(0.1, 0.34, fear) : J ? Math.sin(now * 3.5) * 0.1 : -0.06, lean: -0.1 * fear, h1: an > 0.1 ? [lerp(12, 30, an), lerp(-44, -72, an) + Math.sin(now * 16) * 0.6 * an] : fear > 0.1 ? [12, -78] : J > 0.3 ? [28, -84 + Math.sin(now * 5) * 6] : [14, -44], h2: J > 0.3 ? [-16, -74 - Math.sin(now * 5) * 6] : an > 0.1 ? [-14, -56] : undefined });
    });
  };

  const SETS = {
    /** 亚比拿达家里：一直放着的约柜 */
    ark({ now, p }) {
      const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1124, '#6b5145'); for (let n = 0; n < 40; n++) box(-420 + RN[n] * 1240, -60 + RN[n + 50] * 270, 28, 3, 'rgba(40,24,22,.24)', 1); box(-1600, 222, 3600, 1000, '#4f3a34');
        box(300, 40, 54, 54, '#3f2c28', 3); box(306, 46, 42, 42, '#f3d9a0'); poly([[306, 46], [348, 88], [250, 236], [120, 236]], 'rgba(255,226,160,.16)'); box(130, 206, 140, 16, '#7f6354', 3); H.ark(200, 208, 1.1, { shine: 0.55, pole: 84 });
        for (let n = 0; n < 14; n++) { const u = (((RN[n] + now * 0.03) % 1) + 1) % 1; oval(150 + RN[n + 20] * 150, 90 + u * 120, 1.3, 1.3, `rgba(255,236,190,${0.6 * Math.sin(Math.PI * u)})`); } jar(40, 222, 0.9, '#8f5a3a'); jar(72, 224, 0.7, '#7a4c34'); limb([[330, 222], [352, 130]], '#5a3f30', 4);
        for (const [x, y] of [[96, 60], [-30, 50]]) { limb([[x, 30], [x + 30, 34], [x + 44, 66]], 'rgba(220,210,200,.16)', 1.2); limb([[x + 10, 31], [x + 36, 52]], 'rgba(220,210,200,.16)', 1.2); } });
    },
    /** 大卫站在自己的房子里，窗外是一块空地 */
    want({ now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'day' });
      lens(v, 1, () => { D.outlook(g, 118, 66, 48, 56, 'day', () => { poly([[110, 122], [110, 106], [172, 106], [172, 122]], '#d0b585'); poly([[110, 106], [124, 92], [142, 86], [160, 95], [172, 100], [172, 106]], '#a9a06c'); house(143, 91, 0.2); }); person('davidking', 92, 242, { h1: [28, -72], nod: -0.1, breath: Math.sin(now * 1.3) * 0.6 }); });
    },
    /** 三万人 */
    camp({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [310, 116, 15], hills: ['#a37f8c', '#8a6a7c'] }); lens(v, 0.7, () => cityFar(330, 176, 0.62));
      lens(v, 1, () => { flat(196, '#c29a70'); for (let r = 0; r < 6; r++) crowd(-420 + r * 6, 820, 206 + r * 9, 0.95 + r * 0.2, now + r, { rows: 1, gap: 11 + r * 2.6 }); flat(262, '#b08a62'); person('davidking', 160, 262, { h1: [34, -84], nod: -0.04 }); person('joab', 108, 264, { h1: [14, -46] }); person('elder', 66, 260, { h1: [12, -44] }); });
    },
    road: roadSet(false), after: roadSet(true),
    /** 俄别以东的家门口：车拐进来 */
    obed({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 138, 15], hills: ['#7f5a80', '#6b4a70'] });
      lens(v, 1, () => { flat(212, '#b98a64'); box(214, 70, 210, 146, '#c99a72'); box(206, 60, 226, 13, '#9a7052', 1); box(238, 118, 86, 98, '#3f2a30', 3); box(350, 104, 28, 28, '#ffcf82', 2); limb([[232, 117], [330, 117]], '#7a5238', 7); for (let n = 0; n < 12; n++) box(330 + RN[n] * 76, 82 + RN[n + 20] * 124, 18, 3, 'rgba(80,44,30,.2)', 1); palm(462, 214, 1, now); flat(232, '#a87a58');
        const x = p.x; person('obed', 340, 236, { face: -1, h1: [22, -60], nod: 0.12 }); ox(x + 132, 246, 0.95, now, gait('ob', x), 0); cart(x, 246, 0, { shine: 0.6 }); person('davidking', x - 124, 246, { step: gait('od', x), nod: 0.24, h1: [12, -42] }); });
    },
    /** 三个月里，俄别以东家样样都好 */
    obed2({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 36, 13], hills: ['#9aa88e', '#869a6c'] });
      lens(v, 1, () => { flat(206, '#a5ae6c'); S.wheat(-420, 180, 216, 46, now); box(214, 70, 210, 146, '#dcc194'); box(206, 60, 226, 13, '#b5946a', 1); box(238, 118, 86, 98, '#5a3d2c', 3); glow(281, 180, 90, 0.75, '255,220,140'); H.ark(281, 212, 0.62, { shine: 0.7, pole: 40 }); limb([[232, 117], [330, 117]], '#8a6442', 7); box(350, 104, 28, 28, '#5a4030', 2); palm(462, 214, 1, now); flat(222, '#c8b078');
        for (let n = 0; n < 3; n++) { jar(350 + n * 26, 230, 0.95, n % 2 ? '#a8744a' : '#c2713f'); oval(350 + n * 26, 200, 7, 3.4, '#e6bd58'); }
        person('obed', 186, 236, { h1: [26, -56], nod: 0.1 }); sheep(134, 244, 1.2, now, '#f2ead9', 1, 0.2); for (const [x, y, f] of [[172, 252, -1], [104, 252, 1], [212, 250, 1]]) sheep(x, y - Math.abs(Math.sin(now * 3 + x)) * 3, 0.62, now + x, '#fbf5e8', f);
        const r = Math.sin(now * 0.8) * 44, f = Math.cos(now * 0.8) > 0 ? 1 : -1; person('child', 288 + r, 246, { k: 0.55, face: f, step: r * 0.24, lean: 0.12, h1: [22, -72] }); person('samuelboy', 258 + r, 250, { k: 0.6, face: f, step: r * 0.24 + 1, lean: 0.12, h1: [24, -66] }); person('woman', 326, 236, { face: -1, k: 0.96, h1: [16, -46] }); });
    },
    /** 夜里的屋顶；月亮走过一轮又一轮 */
    roof({ now, p, s }) {
      const q = p.m > 0.01 ? cl(s / 7.5) * 2.52 : 0, u = q % 1, full = Math.sin(Math.PI * cl(0.18 + u * 0.7)); const v = cam(p, now); sky('night', v, now, { hills: ['#2c3160', '#232650'] });
      lens(v, 0.14, () => { const x = lerp(110, 330, p.m > 0.01 ? u : 0.12), y = 62 - Math.sin(Math.PI * u) * 26; glow(x, y, 80, 0.5, '200,215,255'); const m = [], e = lerp(1, -1, full); for (let n = 0; n <= 20; n++) { const t = Math.PI * (0.5 + n / 20); m.push([x + Math.cos(t) * 12, y - Math.sin(t) * 12]); } for (let n = 20; n >= 0; n--) { const t = Math.PI * (0.5 + n / 20); m.push([x + Math.cos(t) * 12 * e, y - Math.sin(t) * 12]); } poly(m, '#f1ecd8'); });
      D.roof(v, now, { time: 'night', sky: 0 }); lens(v, 0.45, () => { glow(300, 158, 40, 0.8, '255,206,130'); house(300, 166, 0.36, 1, '#5a5478', '#48426a'); });
      lens(v, 1, () => person('davidking', 158, 240, { nod: -0.04, h1: [14, -46], breath: Math.sin(now * 1.2) * 0.7 }));
    },
    /** 有人跑来报信 */
    tell({ now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'day' }); lens(v, 1, () => { person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.14 * cl((p.x - 120) / 50), nod: -0.04, h1: [26, -50] }); person('servant', p.x, 242, { step: gait('te', p.x), h1: [30, -72 + Math.sin(now * 4) * 3], h2: [12, -50], breath: Math.sin(now * 6) }); });
    },
    /** 人抬着走：一步一步。n 走了几步 */
    steps({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 36, 13], hills: ['#a3a488', '#8f9270'] }); const x = 86 + p.n * 13, go = gait('stp', x) !== null, f = p.fire;
      lens(v, 1, () => { ridge(208, 5, '#b5a26c', 0.012, 2); flat(214, '#c2aa74'); poly([[-1500, 226], [1900, 226], [1900, 262], [-1500, 262]], '#dcc394'); crowd(-420, 820, 224, 1.9, now, { rows: 3, gap: 20 }); for (let n = 0; n < Math.round(p.n); n++) { oval(150 + n * 13, 258, 5, 1.8, 'rgba(110,70,40,.3)'); }
        H.carried(x, 248, now, { go: go ? 1 : 0, shine: 0.55, who: ['lev', 'lev2', 'lev2', 'lev'] });
        if (f > 0.02) { altar(352, 246, 1.05, now, 26 * f); smoke(352, 190, now, 0.6, 190); ox(424, 244, 0.95, now, null, 0, '#d8c3a2', '#b39c7a'); person('davidking', 300, 250, { h1: [30, -74], h2: [20, -64], nod: -0.1 }); } else person('davidking', 298, 252, { face: -1, lean: 0.16, nod: 0.42, h1: [14, -50], breath: Math.sin(now * 4) * 0.8 }); });
    },
    /** 进城的街上：大卫在约柜前面跳舞 */
    dance({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a58c', '#968f6c'] }); town(v);
      lens(v, 1, () => { palace(300, now, { on: p.mich > 0.5 }); flat(214, '#d0b483'); flat(228, '#dcc394'); const G = p.go; crowd(-420, 292, 222, 2, now, { rows: 2, gap: 21, bob: G, up: G }); crowd(300, 800, 226, 2, now, { rows: 2, gap: 21, bob: G, up: G });
        const m = p.mich > 0.5, ax = m ? p.x - 110 : 10, st = m ? 1 : G > 0.5 ? 1 : 0; H.carried(ax, 244, now, { k: 0.96, go: st, shine: 0.6, who: ['lev', 'lev2', 'lev2', 'lev'] });
        if (m) { spinner(p.x + 44, 250, now, 1); for (const [n, x] of [[1, p.x + 110], [2, p.x + 158]]) player(n, x, 254, now, now * 3, 1, -1); }
        else { const ro = p.robe; if (ro > 0.4) robeOn(258, 246, 0.95); if (ro < 0.4) person('davidking', 200, 250, { h1: [18, -78], h2: [-12, -76] }); else spinner(200, 250, now, 1, G);
          for (const [n, x, y, f] of [[1, 318, 250, -1], [2, 358, 246, -1], [0, 398, 252, -1]]) player(n, x, y, now, null, G, f); if (G > 0.5) for (const [x, y] of [[-132, 252], [-176, 246]]) { shofar(x + 11, y - 92); person('lev', x, y, { h1: [26, -88], h2: [16, -84], nod: -0.1 }); } } });
    },
    /** 窗户后面：屋里是暗的，外面满街是光 */
    inside({ now, p }) {
      const v = cam(p, now), W = [196, 40, 176, 132]; lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#4a2f38'); for (let x = -1580; x < 1900; x += 30) limb([[x, -300], [x, 224]], '#3f2730', 1.8); box(-1600, 222, 3600, 1000, '#352230'); box(W[0] - 12, W[1] - 12, W[2] + 24, W[3] + 24, '#6b4238', 4); g.save(); g.beginPath(); g.rect(...W); g.clip(); box(...W, '#bfe0e0'); { const q = g.createLinearGradient(0, 40, 0, 120); q.addColorStop(0, '#7fb4d0'); q.addColorStop(1, '#f3e6c0'); g.fillStyle = q; g.fillRect(...W); } for (const [x, q] of [[210, 0.62], [252, 0.7], [300, 0.64], [350, 0.72]]) house(x, 118, q); box(190, 116, 200, 70, '#dcc394'); crowd(190, 380, 128, 1.1, now, { rows: 2, gap: 12, bob: 1, up: 1 }); H.ark(232, 128, 0.36, { shine: 0.5, pole: 90 }); for (const u of [202, 264]) person('lev', u, 158, { k: 0.4, step: now * 5, h1: [4, -78] }); spinner(306, 162, now, 0.46); crowd(190, 380, 180, 1.4, now + 2, { rows: 1, gap: 16, bob: 1, up: 1 }); g.restore();
        box(W[0] - 16, 172, W[2] + 32, 10, '#8a5a44', 2); poly([[196, 182], [372, 182], [300, 330], [40, 330]], 'rgba(255,230,180,.1)'); const nr = p.near; box(94, 176, 40, 8, '#6b4238', 2); jar(20, 224, 0.9, '#7a4434'); glow(190, 110, 90, 0.18); person('michal', 160, 228, { k: 1.06, h1: nr > 0.5 ? [15, -56] : [34, -66], h2: nr > 0.5 ? [10, -60] : undefined, nod: nr > 0.5 ? -0.12 + Math.sin(now * 0.6) * 0.03 : 0.12, breath: Math.sin(now * 1.4) * 0.6 }); });
    },
    /** 很多年以前的另一扇窗：她把他放下去 */
    rope({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 40, 11], hills: ['#2c3160', '#232650'] }); const d = p.d, y = lerp(122, 214, d), sw = Math.sin(now * 1.3) * 3 * (1 - d * 0.6);
      lens(v, 1, () => { flat(222, '#2e3258'); box(206, -200, 1300, 424, '#4c4668'); for (let n = 0; n < 30; n++) box(214 + RN[n] * 280, -30 + RN[n + 30] * 240, 22, 3, 'rgba(20,16,44,.3)', 1); box(228, 22, 62, 70, '#2c2846', 3); box(234, 28, 50, 58, '#e8b468'); glow(258, 56, 60, 0.4); g.save(); g.beginPath(); g.rect(190, -10, 96, 96); g.clip(); person('michal', 256, 140, { k: 0.95, face: -1, lean: 0.3, nod: 0.34, h1: [30, -64], h2: [26, -60] }); g.restore(); box(222, 86, 74, 8, '#5f5880', 1);
        const hx = 196 + sw; limb([[232, 78], [204, 84], [hx, y - 62]], '#d8c9a8', 2.6); limb([[hx, y - 62], [hx - 2 + sw, y + 24 * (1 - d)]], '#d8c9a8', 2.2); person('david', 186 + sw * 0.6, y + 14, { k: 0.95, face: 1, h1: [11, -84], h2: [9, -72], sit: 0.3 * (1 - d), nod: -0.24 }); bush(120, 226, 1.1, '#2c3a5c'); bush(60, 232, 0.9, '#232c50'); });
    },
    /** 她被带走，又被带回来 */
    taken({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [320, 134, 15], hills: ['#7f5a80', '#6b4a70'] }); lens(v, 0.6, () => cityFar(352, 190, 0.5, { lit: 1, c: '#a87a74', d: '#8a5f62' }));
      lens(v, 1, () => { flat(214, '#a87456'); poly([[-1500, 226], [1900, 222], [1900, 258], [-1500, 262]], '#c2926c'); for (let n = 0; n < 8; n++) bush(-240 + n * 96, 216, 0.6 + RN[n] * 0.4, '#7a6a56'); const x = p.x, st = gait('tk', x); person('soldier', x + 74, 244, { step: st }); limb([[x + 88, 246], [x + 88, 138]], '#c9a26a', 3); person('michal', x + 14, 246, { step: st, nod: 0.3, h1: [12, -46] }); person('soldier', x - 44, 244, { step: st }); limb([[x - 30, 246], [x - 30, 138]], '#c9a26a', 3); });
    },
    /** 大卫为约柜搭的帐篷 */
    tent({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a58c', '#968f6c'] }); town(v);
      lens(v, 1, () => { flat(208, '#d0b483'); flat(224, '#dcc394'); above(210, 224, 0.35, now); arkTent(210, 232, 1.35, now, { open: 1, wind: 0.25, lit: 0.3 }); altar(66, 240, 1, now, 22); smoke(66, 190, now, 0.55, 170); const b = p.bless; person(b > 0.3 ? 'dancer' : 'lev', b > 0.3 ? 128 : 128, 246, { face: b > 0.3 ? 1 : 1, h1: b > 0.3 ? [30, -96] : [24, -58], h2: b > 0.3 ? [-24, -94] : undefined, nod: -0.12 }); person('lev2', 300, 246, { face: -1, h1: [12, -44], nod: 0.14 });
        if (b > 0.02) crowd(-420, 820, 292, 2.6, now, { rows: 2, gap: 27, up: b }); });
    },
    /** 分饼 */
    bread({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a58c', '#968f6c'] }); town(v);
      lens(v, 1, () => { flat(208, '#d0b483'); flat(224, '#dcc394'); crowd(-420, 820, 222, 2, now, { rows: 2, gap: 21 }); const q = p.give;
        person('dancer', 146, 238, { h1: [lerp(20, 34, q), -56], nod: 0.12 }); person('lev', 92, 238, { h1: [30, -54], nod: 0.16 }); box(66, 196, 100, 7, '#8a5f3f', 2); for (const u of [74, 158]) limb([[u, 200], [u, 246]], '#74492f', 5); for (let n = 0; n < 10; n++) loaf(80 + (n % 5) * 17, 192 - Math.floor(n / 5) * 6); for (let n = 0; n < 3; n++) loaf(88 + n * 16, 180, 0.7, '#5c3048', '#8a4f68');
        for (const [who, x, y, k] of [['woman', 220, 240, 1], ['man2', 284, 238, 1], ['woman2', 330, 242, 1], ['elder', 376, 238, 1]]) { person(who, x, y, { k, face: -1, h1: x < 230 ? [34, -58] : [16, -46], nod: 0.06 }); if (x > 230) loaf(x - 18, y - 48, 0.9); } loaf(183, 178, 1); person('child', 252, 250, { k: 0.58, face: -1, h1: [18, -58], h2: [16, -52], nod: 0.14 }); loaf(240, 218, 0.7, '#5c3048', '#8a4f68'); });
    },
    /** 傍晚的街，空了，他一个人往家走 */
    empty({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 14], hills: ['#7f5a80', '#6b4a70'] }); town(v, 1); lens(v, 1, () => { palace(320, now, { on: 0, lit: 1 }); flat(214, '#b98a68'); flat(228, '#c99c74'); for (const [n, x] of [[0, -40], [1, 20], [2, 270]]) tiny(x, 226, 2, n + 1); loaf(230, 258, 0.6); person('dancer', p.x, 248, { step: gait('em', p.x), h1: [14, -44], nod: -0.06 }); limb([[p.x - 13, 196], [p.x - 17, 218]], '#3f6f9f', 9); });
    },
    /** 家门口：米甲出来迎他 */
    door({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 128, 14], hills: ['#7f5a80', '#6b4a70'] });
      frontAt(v, 80, now, { time: 'dusk', open: 0.9 });
      lens(v, 1, () => {
        const a = p.arm, bk = p.back, mf = lerp(-1, 0.86, bk); if (bk < 0.4) for (const [x, y] of [[388, 226], [414, 230]]) person('woman2', x, y + 22, { k: 0.95, face: -1, nod: 0.24 }); const x = p.dx, w = p.dav; person('dancer', x, 250, { step: gait('dr', x), face: bk > 0.5 && x < 130 ? -1 : 1, h1: w > 0.1 ? [lerp(14, 26, w), lerp(-44, -92, w)] : [14, -44], nod: bk > 0.5 ? 0.1 : -0.02, breath: Math.sin(now * 3) });
        person('michal', 256, 244, { face: Math.abs(mf) < 0.3 ? 0.3 * Math.sign(mf || 1) : mf, h1: bk > 0.4 ? [10, -46] : a > 0.05 ? [lerp(14, 32, cl(a)), lerp(-46, -70 - 8 * (a > 1.1 ? 1 : 0), cl(a)) + Math.sin(now * 3) * 2 * a] : [14, -50], nod: bk > 0.4 ? 0.3 : -0.1 }); });
    },
    /** 从前的战场：只有地上的东西 */
    field({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 142, 15], hills: ['#6f5a86', '#5a4a6e'] }); lens(v, 1, () => { ridge(214, 22, '#6b5060', 0.008, 1.2); flat(226, '#5c4654'); for (const [x, y, r] of [[120, 236, 1.2], [250, 246, -1.3], [310, 232, 1.5], [40, 246, -1.1]]) put(x, y, 1, () => { limb([[0, 0], [0, -86]], '#a8804c', 3); poly([[-5, -86], [0, -102], [5, -86]], '#c4c8d0'); }, r); limb([[196, 236], [204, 136]], '#a8804c', 3); poly([[199, 138], [205, 120], [210, 138]], '#c4c8d0'); put(168, 240, 1, () => { oval(0, 0, 24, 9, '#7a2f4a'); limb([[-22, 0], [22, 0]], '#c9a26a', 2.6); limb([[-13, -7], [-13, 7]], '#c9a26a', 1.6); limb([[13, -7], [13, 7]], '#c9a26a', 1.6); }); S.bow(262, 238, 54, 0.12); S.bush(350, 234, 0.8, '#4a3f50'); for (let n = 0; n < 26; n++) { const x = -160 + RN[n] * 720; limb([[x, 238 + RN[n + 9] * 26], [x + 3 + Math.sin(now * 1.5 + n) * 2, 228 + RN[n + 9] * 26]], '#7d6472', 1.6); } });
    },
    /** 夜里：帐篷亮着，她的窗户是黑的 */
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [210, 26, 11], hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { flat(214, '#343a64'); for (const [x, q] of [[-260, 1.5], [-130, 1.7], [-10, 1.3], [520, 1.5], [650, 1.7]]) house(x, 214, q, 0, '#4c4668', '#3a3556'); palace(290, now, { on: 0, lit: 0, night: 1 }); arkTent(116, 236, 1.25, now, { lit: 1, night: 1, open: 0.55, wind: 0.8 }); flat(238, '#2c3158'); oval(116, 244, 120, 9, 'rgba(255,206,130,.16)'); });
    },
    /** 他躺着，听风 */
    bed({ now, p }) {
      const v = cam(p, now); D.chamber(v, now, { time: 'night', lamp: 0 });
      lens(v, 1, () => { D.outlook(g, 60, 64, 64, 68, 'night', () => { oval(112, 76, 4, 4, '#f1ecd8'); box(58, 118, 70, 16, '#2c3158'); arkTent(90, 126, 0.42, now, { lit: 1, night: 1, wind: 1.3 }); }); poly([[60, 132], [124, 132], [220, 262], [110, 262]], 'rgba(255,206,130,.07)');
        put(318, 199, 1.1, () => { oval(-34, -13, 9.6, 9.4, '#7a4530'); oval(-31, -12, 7.8, 8, '#9a6a50'); poly([[-31, -7], [-22, -9], [-17, -2], [-28, 0]], '#7a4530'); const b = Math.sin(now * 1.1) * 1.2; poly([[-24, 1], [-20, -14], [-6, -19 - b], [14, -17 - b], [40, -12], [70, -10], [74, 1]], '#3a5a8a'); limb([[-22, -3], [-19, -13], [-6, -18 - b]], '#c4ad78', 2.4); }, 0, -1); });
    },
  };
  return { ...SETS, floor: SETS.road, stepsB: SETS.steps, street: SETS.dance, scorn: SETS.inside, talk: SETS.door };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
