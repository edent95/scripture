// 《薄伽梵歌》第 16 章，「讲成故事」的写法：阿周那怕自己是「另一种人」。黑天讲一个只有一盏灯的女人，和她隔壁一个填不满的有钱人的一天一夜；
// 他在三道门前认出自己：怒他有，贪他也有。剩下的是两根对不上的线。人是平涂的（people.js），镜头连着走：p 里的 cx、cy、z 是镜头。
import { L, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

// 本章的配角
const WHO = {
  lad: { skin: '#b67a50', hair: '#1d1722', top: null, edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a', bun: 1 },
  young: { skin: '#a86f48', hair: '#1a151c', top: null, edge: '#e8d3a0', cloth: '#9c8a6c', shade: '#7f7056', sash: '#17766a' },
  pal: { skin: '#94603d', hair: '#1f1820', top: null, edge: '#e8d3a0', cloth: '#8a7a6a', shade: '#6e6054', sash: '#8d3f3a' },
  bro: { skin: '#a2653d', hair: '#1a151c', top: '#6d5a4a', edge: '#c9b48a', cloth: '#8a7a62', shade: '#6f624e', sash: '#4a3a34' },
  rich: { skin: '#a86f48', hair: '#1a151c', top: '#6b2a63', edge: '#ffd86a', cloth: '#e0ab3c', shade: '#b27f28', sash: '#17766a', turban: '#1c8576' },
  steward: { skin: '#94603d', hair: '#241b20', top: '#55665c', edge: '#d9cba6', cloth: '#93a08c', shade: '#75826f', sash: '#3d4a42', turban: '#cdbd90' },
  mother: { skin: '#a06a45', hair: '#1f1820', top: '#c2683a', edge: '#e8d3a0', cloth: '#d58a4c', shade: '#ad6a36', sash: '#8d5a34', veil: '#f3dfb6', bun: 1 },
  kid: { skin: '#a87048', hair: '#1f1820', top: '#7fae8c', edge: '#e8d3a0', cloth: '#7fae8c', shade: '#64917a', sash: '#c2683a' },
  walker: { skin: '#94603d', hair: '#d9d2c6', top: '#6d7a8a', edge: '#cfc6b0', cloth: '#8a95a3', shade: '#6d7888', sash: '#4c5665', beard: '#d9d2c6', bun: 1 },
  guest1: { skin: '#9a633f', hair: '#1f1820', top: '#3a5f8f', edge: '#f4cf7d', cloth: '#5f86b5', shade: '#476a94', sash: '#f0b451', turban: '#e0d2ae' },
  guest2: { skin: '#a56b45', hair: '#1f1820', top: '#cfa24e', edge: '#f4cf7d', cloth: '#7d8f52', shade: '#647441', sash: '#8d3f3a', turban: '#d9713f' },
  mason: { skin: '#94603d', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#7f9aa6', shade: '#657e8a', sash: '#c25b3a' },
  mason2: { skin: '#a26a44', hair: '#d9d2c6', top: null, edge: '#e8d3a0', cloth: '#e7d6ae', shade: '#c4b083', sash: '#5f8f7a', turban: '#5f8f7a' },
};

const START = {
  field: { ...FIELD, two: 0 },
  home: { cx: 180, cy: 150, z: 0.9, door: 0, gx: 420, wx: 150, kx: 108, give: 0, brk: 0, pray: 0, carry: 0, crouch: 0 },
  well: { cx: 150, cy: 160, z: 1.2, go: 0 },
  manor: { cx: 200, cy: 150, z: 0.8, take: 0, laugh: 0, want: 0, noon: 0 },
  pool: { cx: 60, cy: 170, z: 1.1, fill: 0 },
  store: { cx: 210, cy: 160, z: 1.1, pour: 0, lock: 0, scale: 0 },
  feast: { cx: 200, cy: 150, z: 0.8, up: 0, toss: 0, hush: 0, tap: 0, point: 0 },
  bed: { cx: 200, cy: 160, z: 1.1, net: 0, sink: 0 },
  rite: { cx: 200, cy: 150, z: 0.8, souls: 0, out: 0, look: 0 },
  births: { go: 0 },
  gates: { cx: 200, cy: 150, z: 0.75, ax: 130, away: 0, touch: 0 },
  share: { cx: 200, cy: 160, z: 1.2 },
  own: { cx: 300, cy: 140, z: 1.6 },
  count: { cx: 200, cy: 160, z: 1, want: 0 },
  // boy 小时候，老师在旁边；pull 两根线往两边扯开
  lines: { cx: 200, cy: 140, z: 1.1, boy: 0, pull: 0 },
  wall: { cx: 90, cy: 160, z: 1.3, high: 0, fall: 0, done: 0 },
};
export const BEATS = chain(START, [
  ['黑天说，人生下来就带着一份家当', 'field', 7, { cx: 212, cy: 148, z: 1.75, two: 1, tell: 1, nod: -0.1 }],
  ['二十六样，谁记得住', 'home', 7, { cx: 180, cy: 146, z: 0.9 }],
  ['天黑了，门口有人', 'home', 6, { cx: 285, cy: 168, z: 1.55, door: 1, gx: 350, wx: 262, carry: 1 }],
  ['是个赶路的老人', 'home', 6, { cx: 262, cy: 172, z: 2.3, gx: 296, wx: 226, give: 1, carry: 0 }],
  ['孩子抢着去给客人倒水', 'home', 6, { cx: 124, cy: 192, z: 2, wx: 158, crouch: 1, brk: 1, give: 2 }],
  ['第二天在井边', 'well', 7, { cx: 215, cy: 160, z: 1.15, go: 1 }],
  ['第二种家当短得多', 'field', 5, { cx: 224, cy: 134, z: 2.1, two: 2, tell: 1, nod: 0 }],
  ['虚伪、傲慢、过分骄傲', 'field', 6, { cx: 186, cy: 160, z: 1.8, two: 2, nod: 0.6, lean: 0.34 }],
  ['愤怒。这一样他认得', 'field', 6, { cx: 166, cy: 170, z: 2.8, two: 0, chest: 1, tell: 0, tangle: 0.7, dusk: 0.6 }],
  ['那我带着的是哪一份', 'field', 6, { cx: 260, cy: 142, z: 0.95, chest: 0.4, dusk: 0, tangle: 0.3 }],
  ['他松了一口气', 'field', 6, { cx: 200, cy: 156, z: 1.7, chest: 0, tangle: 0, nod: -0.12, lean: 0.05, tell: 0.3 }],
  ['那间小屋隔壁的一道高墙', 'manor', 7, { cx: 270, cy: 132, z: 0.78 }],
  ['一个种田的跪在他门口', 'manor', 8, { cx: 246, cy: 184, z: 1.55, take: 1 }],
  ['在他们嘴里', 'manor', 7, { cx: 330, cy: 124, z: 1.3, laugh: 1, take: 1 }],
  ['他想在园子里看莲花', 'pool', 6, { cx: 70, cy: 178, z: 1.15, fill: 1 }],
  ['池子满了。墙外面', 'pool', 6, { cx: 362, cy: 172, z: 1.15, fill: 1 }],
  ['阿周那一直以为，毁灭世界的人', 'pool', 6, { cx: 158, cy: 146, z: 2.5 }],
  ['有钱人的箱子也满了', 'store', 6, { cx: 84, cy: 176, z: 1.9, pour: 0, lock: 1 }],
  ['永远填不满的欲望', 'store', 6, { cx: 252, cy: 330, z: 1.1, pour: 1 }],
  ['晚上，他摆了酒席', 'feast', 6, { cx: 200, cy: 146, z: 0.78 }],
  ['今天我得到了这个', 'feast', 6, { cx: 296, cy: 176, z: 1.8, tap: 1 }],
  ['他的手往窗外一指', 'feast', 6, { cx: 236, cy: 120, z: 2.2, tap: 0, point: 1 }],
  ['桌边有一个座位空着', 'feast', 5, { cx: 118, cy: 196, z: 2.5, point: 0 }],
  ['坐在那里的人跟他分过一张饼', 'share', 8, { cx: 200, cy: 172, z: 1.6 }],
  ['他把酒喝干，声音更大了', 'feast', 6, { cx: 214, cy: 176, z: 1.5 }],
  ['他站到最高的台阶上', 'feast', 6, { cx: 372, cy: 112, z: 1.6, up: 1 }],
  ['战车上，阿周那的背凉了一下', 'field', 6, { cx: 172, cy: 152, z: 2.5, nod: -0.05, lean: -0.02, dusk: 0.5 }],
  ['他自己打赢了以后', 'own', 9, { cx: 214, cy: 150, z: 0.95 }],
  ['客人走了，有钱人躺下来', 'bed', 7, { cx: 200, cy: 142, z: 1.05, net: 1 }],
  ['他坐了起来', 'rite', 6, { cx: 190, cy: 142, z: 0.75 }],
  ['他背对着火', 'rite', 6, { cx: 226, cy: 158, z: 1.6 }],
  ['孩子趴在她肩上', 'rite', 5, { cx: 88, cy: 164, z: 2.5 }],
  ['这个「我」，是黑天自己', 'rite', 7, { cx: 130, cy: 160, z: 1.2, souls: 1 }],
  ['有钱人把人群扫了一眼', 'rite', 5, { cx: 192, cy: 142, z: 2.4, souls: 0.8, look: 1 }],
  ['火总有烧完的时候', 'births', 8, { go: 0.4 }],
  ['一世又一世都达不到我', 'births', 7, { go: 1 }],
  ['阿周那等着他往下说', 'field', 6, { cx: 250, cy: 148, z: 1.5, tell: 0, nod: -0.05, dusk: 0.5, wind: 0.2 }],
  ['像是看见了那三道门', 'gates', 6, { cx: 200, cy: 142, z: 0.72 }],
  ['中间那一道，门框是烫的', 'gates', 6, { cx: 172, cy: 162, z: 2, touch: 1 }],
  ['第三道门口撒着几枚金币', 'gates', 6, { cx: 330, cy: 172, z: 1.6, touch: 0, ax: 262 }],
  ['里面是一片林子', 'count', 7, { cx: 200, cy: 160, z: 1.05 }],
  ['别人都睡了，他就在火边数', 'count', 9, { cx: 176, cy: 176, z: 2.2 }],
  ['那些年里他想要它', 'count', 7, { cx: 200, cy: 120, z: 0.8, want: 1 }],
  ['他把手从门框上拿开', 'gates', 6, { cx: 236, cy: 156, z: 1.5, touch: 0, ax: 262, away: 0.2 }],
  ['黑天没有叫他不要担忧', 'field', 7, { cx: 236, cy: 150, z: 1.9, tell: 0.7, nod: 0, lean: 0.1 }],
  ['人摆脱了这三道黑暗之门', 'gates', 7, { cx: -150, cy: 140, z: 0.85, away: 1 }],
  ['该打，还是不该打', 'field', 6, { cx: 200, cy: 142, z: 0.7, dusk: 0, wind: 1, nod: 0.1 }],
  ['两个人在砌墙', 'wall', 8, { cx: 200, cy: 150, z: 0.95, high: 1, fall: 1 }],
  ['另一个人每放一块砖', 'wall', 7, { cx: 330, cy: 158, z: 1.6, high: 1, fall: 1, done: 0.6 }],
  ['在判定什么该做', 'field', 6, { cx: 252, cy: 150, z: 2, tell: 1, nod: 0.05 }],
  ['阿周那手里有线，而且有两根', 'lines', 7, { cx: 200, cy: 140, z: 1.25 }],
  ['两根都是老师教他的', 'lines', 7, { cx: 200, cy: 158, z: 1.05, boy: 1 }],
  ['今天，老师站在对面', 'lines', 11, { cx: 200, cy: 146, z: 0.88, boy: 0, pull: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = gitaStage(K, WHO, 0.88), { poly, limb, box, oval, glow, fade, put, wash, lens, person, heldBow, oil, tree, hut, blaze, tusker, cam, stars, ridge, flat } = S;
  const GOLDEN = '#ffd36a', mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  /** 有钱人：头巾上一颗红宝石一根白羽，胸前几圈金链 */
  const rich = (x, y, o = {}) => {
    const { k = 1.1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, step = null, a = 1 } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6;
    const hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35], n = lean * 0.55 + nod, hd = [sh[0] + Math.sin(n) * 15, sh[1] - Math.cos(n) * 15];
    fade(a, () => put(x, y, k, () => { poly([[sh[0] - 9, sh[1] - 2], [sh[0] - 15, sh[1] + 16], [hip[0] - 17, hip[1] + lerp(38, 6, sit)], [hip[0] - 2, hip[1] + lerp(40, 8, sit)], [hip[0] + 4, sh[1] + 12]], '#451a45'); limb([[sh[0] - 15, sh[1] + 16], [hip[0] - 17, hip[1] + lerp(38, 6, sit)], [hip[0] - 2, hip[1] + lerp(40, 8, sit)]], '#ffd86a', 1.8); }, 0, face));
    person('rich', x, y, { ...o, k });
    fade(a, () => put(x, y, k, () => {
      for (const [w, d] of [[7, 9], [5, 5]]) { g.beginPath(); g.moveTo(sh[0] - w + 1, sh[1]); g.quadraticCurveTo(sh[0] + 1 + Math.sin(lean) * -4, sh[1] + d * 2, sh[0] + w + 1, sh[1] + 1); g.strokeStyle = '#ffd86a'; g.lineWidth = 2; g.stroke(); }
      put(hd[0], hd[1], 1, () => { limb([[6, -12], [3, -25]], '#f6efe0', 2.6); oval(1.6, -27, 3.2, 6, '#fbf5e6', -0.3); oval(6.4, -10, 3.4, 3.4, '#ffd86a'); oval(6.4, -10, 2.1, 2.1, '#d8323c'); }, n);
    }, 0, face));
  };
  const coin = (x, y, r = 4, t = 0.4) => { oval(x, y, r, Math.max(0.8, r * Math.abs(Math.cos(t))), '#c98a2c'); oval(x, y - 0.6, r * 0.82, Math.max(0.5, r * 0.8 * Math.abs(Math.cos(t))), GOLDEN); };
  const pile = (x, y, w, h) => { poly([[x - w, y], [x - w * 0.5, y - h * 0.7], [x, y - h], [x + w * 0.5, y - h * 0.72], [x + w, y]], '#d69a34'); for (let n = 0; n < 16; n++) { const u = RN[n + 20] * 2 - 1, q = RN[n + 60]; coin(x + u * w * 0.86, y - (1 - Math.abs(u)) * h * q - 1, 3.6, RN[n + 90] * 1.2); } };
  /** 箱子：底在 (x, y)；open 盖子掀多少 */
  const chest = (x, y, w, open = 0, c = '#7a3f2c') => { const h = w * 0.52; if (open > 0.05) { poly([[x - w / 2, y - h], [x - w / 2 - 3, y - h - 22 * open], [x + w / 2 - 3, y - h - 22 * open], [x + w / 2, y - h]], '#54281f'); pile(x, y - h + 5, w * 0.42, 13); } box(x - w / 2, y - h, w, h, c, 3); if (open <= 0.05) box(x - w / 2 - 2, y - h - 7, w + 4, 10, '#91503a', 4); for (const u of [-0.33, 0.33]) box(x + u * w - 3, y - h - (open > 0.05 ? 0 : 7), 6, h + (open > 0.05 ? 0 : 7), '#d8a045'); limb([[x - w / 2, y - 2], [x + w / 2, y - 2]], '#d8a045', 2); };
  const padlock = (x, y, k) => put(x, y, k, () => { g.beginPath(); g.arc(0, -4, 4.4, Math.PI, TAU); g.strokeStyle = '#cfd3da'; g.lineWidth = 2.2; g.stroke(); box(-6.5, -4, 13, 11, '#e0b04a', 2); oval(0, 0.6, 1.6, 1.6, '#4a2a1c'); limb([[0, 1], [0, 4]], '#4a2a1c', 1.4); });
  const sack = (x, y, k) => put(x, y, k, () => { g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(-21, -22, -7, -31); g.lineTo(7, -31); g.quadraticCurveTo(21, -22, 15, 0); g.closePath(); g.fillStyle = '#d8b981'; g.fill(); limb([[-7, -30], [7, -30]], '#8a5a34', 3); poly([[-7, -31], [-10, -39], [0, -35], [10, -39], [7, -31]], '#d8b981'); limb([[-9, -8], [-6, -22]], '#b8965e', 1.6); });
  const cow = (x, y, k, f = 1, t = 0) => put(x, y, k, () => { for (const [u, q] of [[-18, 0], [-11, 2], [13, 2], [20, 0]]) limb([[u, -22], [u + Math.sin(t + q) * 4 * (t ? 1 : 0), -2]], '#b9a489', 6); oval(0, -33, 28, 14, '#efe3cf'); oval(12, -46, 9, 7, '#efe3cf'); limb([[23, -38], [33, -46]], '#efe3cf', 12); oval(37, -45, 9.5, 7.4, '#efe3cf', 0.35); limb([[31, -52], [27, -63]], '#8a6a4a', 2.8); limb([[37, -52], [41, -62]], '#8a6a4a', 2.8); limb([[-27, -36], [-33, -16]], '#d8c8ae', 2.6); limb([[27, -34], [32, -30]], '#c25b3a', 3); }, 0, f);
  /** 水罐，底在 (x, y) */
  const pot = (x, y, k, c = '#c2713f') => put(x, y, k, () => { oval(0, -11, 13, 12, c); box(-6, -27, 12, 8, c); limb([[-8, -27], [8, -27]], '#f0b451', 2.6); g.beginPath(); g.moveTo(-12, -12); g.quadraticCurveTo(0, -7, 12, -12); g.strokeStyle = '#f0c890'; g.lineWidth = 1.6; g.stroke(); });
  /** 摊开的手从 a 伸到 b 的绳子 */
  const rope = (a, b, sag, now, c = '#c99a5c', w = 2.4) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag + Math.sin(now * 1.3 + b[0]) * 1.5]; g.lineCap = 'round'; for (const [q, u] of [['#5b3a28', w + 1.6], [c, w]]) { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...m, ...b); g.strokeStyle = q; g.lineWidth = u; g.stroke(); } };
  const lotus = (x, y, k, c = '#f2a9bf') => put(x, y, k, () => { for (const a of [-1.05, 1.05, -0.55, 0.55, 0]) put(0, 0, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-7, -11, 0, -22); g.quadraticCurveTo(7, -11, 0, 0); g.fillStyle = a === 0 ? '#fbdbe4' : c; g.fill(); }, a); });
  const bread = (x, y, r, side) => { g.beginPath(); g.arc(x, y, r, side > 0 ? -1.5 : 1.64, side > 0 ? 1.64 : 4.78); g.closePath(); g.fillStyle = '#e6b86c'; g.fill(); g.strokeStyle = '#b07a38'; g.lineWidth = 1.2; g.stroke(); for (const [u, v] of [[0.4, -0.4], [0.5, 0.3], [0.25, 0]]) oval(x + side * u * r, y + v * r, 1.1, 1.1, '#a86f34'); };
  /** 一包家当：c 布色；tied 绳子捆着 */
  const bundle = (x, y, k, c, d, tied) => put(x, y, k, () => { oval(0, 0, 12, 10, c); poly([[-5, -8], [-12, -17], [0, -12], [12, -17], [5, -8]], c); limb([[-5, -8.5], [5, -8.5]], d, 2.6); if (tied) { limb([[-11, -3], [11, 4]], d, 2.2); limb([[-11, 5], [11, -4]], d, 2.2); limb([[0, -9], [0, 10]], d, 2.2); } });
  const night = (now, cs = ['#0d1030', '#1f2353', '#3f3566']) => wash(cs);

  /** 有钱人那座宅子、墙和隔壁的小屋；lit 夜里的灯 */
  const estate = (now, lit) => {
    // 宅子
    box(332, 66, 142, 170, '#c08a5a'); box(332, 66, 142, 8, '#f0c878'); box(326, 126, 154, 9, '#8f5236'); for (const x of [340, 376, 412, 448]) box(x, 74, 8, 52, '#a56f45');
    for (const x of [348, 384, 420]) box(x, 78, 28, 46, lit > 0.02 ? '#ffcf7e' : '#5a3440'); poly([[322, 66], [484, 66], [466, 50], [340, 50]], '#8f3b38'); for (const [x, r] of [[360, 11], [403, 19], [446, 11]]) { oval(x, 48, r, r * 0.86, '#d9a441'); limb([[x, 48 - r * 0.8], [x, 40 - r * 1.2]], '#f4cf7d', 2.4); }
    if (lit > 0.02) glow(403, 100, 110, 0.6 * lit);
  };
  const fence = () => { box(124, 146, 366, 88, '#a8603f'); box(118, 138, 378, 10, '#d08a55'); for (let r = 0; r < 5; r++) { limb([[126, 162 + r * 16], [488, 162 + r * 16]], '#8f4e34', 1.4); for (let n = 0; n < 15; n++) limb([[134 + n * 25 + (r % 2) * 12, 162 + r * 16], [134 + n * 25 + (r % 2) * 12, 146 + r * 16]], '#8f4e34', 1.2); } box(268, 130, 62, 104, '#7a3f2c'); g.beginPath(); g.moveTo(276, 234); g.lineTo(276, 168); g.quadraticCurveTo(299, 134, 322, 168); g.lineTo(322, 234); g.closePath(); g.fillStyle = '#2d1826'; g.fill(); box(262, 124, 74, 9, '#f0c878'); };

  return {
    field: (o) => S.field(o, { on: () => {
      const t = o.p.two; if (t <= 0.02) return; const a = cl(t), b = cl(t - 1), y = Math.sin(o.now * 1.2) * 1.6;
      fade(a, () => { glow(206, 128 + y, 40, 0.75 * (1 - b * 0.7), '255,240,200'); bundle(lerp(206, 190, b), 128 + y, 1 - 0.25 * b, '#fbf1da', '#e0a040', 0); bundle(lerp(236, 228, b), 128 - y, 1 + 0.35 * b, '#5b3a58', '#c99a5c', 1); });
    } }),

    /** 城边的小屋，墙切开看里面：一盏灯、一扇门、一张饼、一个打碎的罐子 */
    home({ s, now, p, B }) {
      const v = cam(p, now), q = B.p, walk = s < 2.4 && q.carry !== q.pray && !q.crouch ? now * 7 : null, W = p.wx, lampIn = p.carry;
      night(now); lens(v, 0.2, () => stars(0.9, now)); lens(v, 0.45, () => ridge(206, 26, '#1c1c44', 0.012, 2));
      lens(v, 1, () => {
        flat(230, '#2b2740'); tree(-58, 232, 1.2, '#23405a', '#1b3049'); limb([[300, 236], [420, 240], [700, 262]], '#3b3550', 13);
        box(28, 92, 304, 138, '#6b4636'); const lx = lampIn > 0.5 ? W + 30 : 196, ly = lampIn > 0.5 ? 172 : 206; g.save(); g.beginPath(); g.rect(28, 84, 304, 146); g.clip(); glow(lx, ly, 175, 0.8, '255,190,110'); g.restore();
        for (let n = 0; n < 6; n++) limb([[40 + n * 52, 104 + (n % 2) * 12], [58 + n * 52, 104 + (n % 2) * 12]], '#5a3a30', 2);
        box(20, 226, 320, 8, '#4a3030'); limb([[52, 116], [122, 116]], '#4a2d28', 4); pot(70, 115, 0.62, '#a5603a'); oval(104, 109, 12, 6, '#8d5a34'); // 架子
        box(20, 88, 12, 144, '#4a2f2c'); poly([[0, 94], [40, 48], [320, 48], [360, 94]], '#7d5a3c'); poly([[0, 94], [360, 94], [356, 86], [6, 86]], '#5e4030'); for (let n = 0; n < 15; n++) limb([[48 + n * 18, 52], [24 + n * 22.6, 86]], '#6a4a33', 2);
        // 门
        box(328, 88, 10, 26, '#4a2f2c'); if (p.door > 0.02) { poly([[329, 112], [329, 230], [329 - 26 * p.door, 236], [329 - 26 * p.door, 116]], '#8a5a3c'); } if (p.door < 0.98) box(327, 112, 11 * (1 - p.door * 0.8), 120, '#8a5a3c');
        // 草席与矮桌
        box(174, 214, 44, 5, '#8d5a34', 2); limb([[180, 218], [180, 229]], '#6a4030', 4); limb([[212, 218], [212, 229]], '#6a4030', 4); if (lampIn < 0.5) oil(196, 213, 1.2, now);
        if (q.pray > 0.5) { limb([[46, 226], [112, 226]], '#b98a54', 5); put(106, 219, 0.62, () => person('kid', 0, 0, { sit: 0 }), -Math.PI / 2); limb([[62, 219], [100, 219]], '#8fa3bd', 13); }
        else { const fx = p.kx; person('kid', fx, 230, { k: 0.62, face: 1, lean: p.brk * 0.1, nod: p.brk * 0.35, h1: p.brk > 0.3 ? [34, -46] : [15, -50], h2: p.brk > 0.3 ? [16, -40] : null }); }
        if (p.brk > 0.02 && !(q.pray > 0.5)) { const b = ramp(p.brk, 0, 0.4); fade(b, () => { oval(122, 232, 30 * b, 4, '#7fb0c8'); for (const [x, y, r] of [[104, 228, 0.3], [118, 231, 1.4], [132, 229, -0.6], [142, 232, 2.2], [112, 233, 2.8]]) put(x, y, 1, () => { poly([[-8, 3], [-5, -6], [4, -7], [8, 2]], '#c2713f'); limb([[-5, -6], [4, -7]], '#f0b451', 1.4); }, r); }); }
        else if (q.pray < 0.5) pot(72, 230, 0.95);
        // 门外的老人
        if (q.pray < 0.5 && p.brk < 0.5) { const gs = s < 2.4 && q.give !== 2 && q.gx < 400 ? now * 6 : null, gx = p.gx; limb([[gx - 24, 232], [gx - 21, 150]], '#a5764a', 3); person('walker', gx, 231, { k: 0.98, face: -1, lean: 0.16, nod: 0.05, step: gs, h1: p.give > 0.4 ? [27, -54] : [22, -52], h2: p.give > 0.4 ? [20, -50] : null }); }
        // 女人
        const c = p.crouch; if (q.pray > 0.5) { glow(196, 190, 60, 0.5); person('mother', W, 230, { sit: 1, seat: 10, lean: 0.12, nod: 0.3, legs: 'cross', h1: [25, -40], h2: [24, -38], breath: Math.sin(now * 1.2) * 0.5 }); }
        else {
          const right = q.crouch ? -1 : 1, hand = lampIn > 0.3 ? [28, -60] : p.give > 0.3 && p.give < 1.4 ? [31, -56] : c > 0.3 ? [28, -30] : [12, -44];
          person('mother', W, 230, { face: right, sit: c * 0.95, seat: 12, lean: c * 0.42 + (p.give < 1.4 ? p.give * 0.08 : 0), nod: 0.12 + c * 0.1, step: q.carry ? walk : null, h1: hand, h2: p.give > 0.3 && p.give < 1.4 ? [14, -50] : c > 0.3 ? [26, -24] : null });
          if (lampIn > 0.3) oil(W + 29, 168, 1.15, now);
          if (p.give > 0.3 && p.give < 1.4) { const w = ramp(s, 3, 3.8); bread(W + lerp(12, 32, w), lerp(178, 173, w), 9, 1); bread(W + lerp(32, 12, w), lerp(173, 178, w), 6, -1); }
        }
      });
    },

    /** 井边 */
    well({ s, now, p }) {
      const v = cam(p, now); wash(['#5a86b0', '#a9c0b8', '#f6d9a0']); lens(v, 0.3, () => { glow(330, 150, 150, 0.6, '255,232,170'); ridge(196, 26, '#7f9f98', 0.012, 2); });
      lens(v, 0.75, () => { box(330, 96, 260, 120, '#b8765a'); box(324, 88, 272, 10, '#d99a68'); for (const [x, r] of [[420, 13], [466, 22], [512, 13]]) oval(x, 70, r, r * 0.86, '#d9a441'); box(400, 70, 132, 24, '#c99064'); });
      lens(v, 1, () => {
        flat(226, '#b98d5c'); tree(-10, 230, 1.4, '#4f8a5f', '#3f7350'); hut(286, 228, 0.8);
        for (const [x, w, f, o] of [[58, 'woman', 1, 0], [96, 'woman2', 1, 1], [142, 'woman', -1, 2]]) person(w, x, 234, { k: 0.98, face: f, lean: 0.14 + 0.05 * Math.sin(now * 2.4 + o * 2), nod: 0.1, h1: o === 1 ? [lerp(17, 34, ramp(s, 0.8, 2)), -72 + Math.sin(now * 6) * 3] : [16, -70], h2: [18, -44] });
        pot(76, 238, 0.8); pot(122, 240, 0.8, '#a5603a');
        box(178, 206, 56, 28, '#9a8478', 4); oval(206, 206, 28, 7, '#b7a294'); oval(206, 206, 21, 4.6, '#2a3a4e'); for (let n = 0; n < 4; n++) limb([[182 + n * 14, 220], [192 + n * 14, 220]], '#7d695f', 2); limb([[182, 206], [182, 152]], '#7a4e34', 4.5); limb([[230, 206], [230, 152]], '#7a4e34', 4.5); limb([[176, 153], [236, 153]], '#7a4e34', 5); limb([[206, 153], [206, 206]], '#e0c79a', 1.8);
        const x = lerp(252, 330, ramp(s, 1.8, 6.6) * p.go), up = ramp(s, 0.5, 1.7); person('mother', x, 235, { k: 1.02, step: s > 1.8 && s < 6.6 ? now * 5.5 : null, h1: [lerp(20, 10, up), lerp(-50, -93, up)] }); const e = s > 1.8 && s < 6.6 ? Math.abs(Math.cos(now * 5.5)) * 1.6 : 0; pot(lerp(x + 22, x + 1, up), lerp(190, 126, up) - e, 0.86);
      });
    },

    /** 高墙两边：一边是小屋，一边是有钱人的宅子。早上门口有人跪着；中午他在楼上往外看，看见什么要什么 */
    manor({ s, now, p, B }) {
      const v = cam(p, now), nn = B.p.noon, up = B.p.laugh || B.p.noon;
      wash(nn > 0.5 ? ['#4f93c4', '#9cc7d0', '#f3e3b4'] : ['#46548c', '#c98a86', '#ffd49a']);
      lens(v, 0.3, () => { if (nn < 0.5) { glow(40, 150, 170, 0.9, '255,226,160'); oval(40, 150, 24, 24, '#ffedc0'); } else glow(200, -20, 200, 0.7, '255,248,214'); ridge(190, 28, nn > 0.5 ? '#7fa79c' : '#8f6680', 0.011, 1); });
      lens(v, 1, () => {
        ridge(206, 20, nn > 0.5 ? '#6f9a78' : '#7a5a74', 0.014, 3); flat(206, nn > 0.5 ? '#7fa46a' : '#8a6660');
        poly([[-1500, 214], [-60, 208], [118, 206], [118, 219], [-60, 222], [-1500, 232]], nn > 0.5 ? '#5fa6c4' : '#d8a596'); // 河
        poly([[480, 240], [540, 196], [640, 178], [900, 190], [1900, 240]], nn > 0.5 ? '#6f9a5e' : '#7d5d62'); tusker(526, 203, 0.62, '#75707e', -1);
        put(20 + Math.sin(now * 0.4) * 3, 212, 1, () => { poly([[-21, -4], [22, -5], [14, 6], [-15, 6]], '#7d4a34'); limb([[0, -4], [0, -44]], '#6a3d2c', 2.4); g.beginPath(); g.moveTo(1, -43); g.quadraticCurveTo(24, -26, 17, -10); g.lineTo(1, -10); g.closePath(); g.fillStyle = '#f6ead0'; g.fill(); });
        flat(232, nn > 0.5 ? '#b0905c' : '#9a6e54'); tree(-84, 234, 1.2, '#4f8260', '#3f6b52'); hut(76, 236, 1.05, nn > 0.5 ? 0 : 0.5); if (nn > 0.5) limb([[96, 230], [96, 206]], '#7a4e34', 2);
        estate(now, 0);
        const RX = 392;
        const hub = [RX, 92], e = cl((p.want - 0.35) / 0.65);
        if (nn > 0.5) {
          Array.from({ length: 22 }, (_, n) => { const t = lerp(-0.42, Math.PI + 0.42, (n + 0.5) / 22); return [RX + Math.cos(t) * 620, 92 + Math.sin(t) * 300 + RN[n] * 40]; }).forEach((q, n) => { const u = ramp(e * 1.4, RN[n] * 0.5, RN[n] * 0.5 + 0.5); if (u > 0.02) rope(hub, mix(hub, q, u), (18 + RN[n + 5] * 40) * u, now, n % 3 ? '#c99a5c' : '#e0b878', 1.8); });
          [[24, 176], [524, 164], [76, 186]].forEach((q, n) => { const u = p.want > 0.36 ? 1 : ramp(s, 1 + n * 1.3, 2.2 + n * 1.3); if (u > 0.02) rope(hub, mix(hub, q, u), 20 * u, now, '#f0c888', 2.6); });
        }
        if (up) { const lau = p.laugh * (nn > 0.5 ? 0 : 1), sk = lau * Math.sin(now * 13) * 1.2, w = p.want; rich(RX, 128 + sk * 0.6, { k: 0.76, face: -1, lean: -0.24 * lau + 0.1 * nn, nod: -0.34 * lau, h1: nn > 0.5 ? [lerp(28, 36, w), -66 + Math.sin(now * 2) * 2] : [20, -44], h2: lau > 0.5 ? [8, -44] : [20, -50] }); }
        if (nn > 0.5) for (let n = 0; n < 7; n++) { const u = ramp(e, 0.1 + n * 0.1, 0.25 + n * 0.1), y = 77 + n * 5.2; if (u > 0.02) for (const [c, w] of [['#5b3a28', 4], ['#e0b070', 2.6]]) limb([[RX - 10.5 * u, y + (n % 2) * 3], [RX + 10.5 * u, y + 3 - (n % 2) * 3]], c, w); }
        box(326, 112, 154, 5, '#f0c878', 2); for (let n = 0; n < 16; n++) limb([[331 + n * 9.6, 116], [331 + n * 9.6, 127]], '#d9a45c', 2.4);
        fence();
        if (!up) {
          const t = p.take, m = t > 0.02 && t < 0.98 ? now * 6 : 0; person('farmer', 196, 238, { k: 0.98, sit: 0.9, seat: 17, lean: lerp(0.75, 0.42, t), nod: lerp(0.35, 0.1, t), h1: t > 0.4 ? [34, -42] : [27, -34], h2: t > 0.4 ? [30, -36] : [24, -32] });
          fade(1 - ramp(t, 0.75, 1), () => { cow(lerp(136, 296, ramp(t, 0.15, 1)), 239, 0.8, 1, m); }); fade(1 - ramp(t, 0.35, 0.6), () => sack(lerp(228, 292, ramp(t, 0, 0.5)), 240, 0.92));
          fade(1 - ramp(t, 0.8, 1), () => person('steward', lerp(330, 312, t), 238, { k: 0.98, face: -1, h1: [lerp(8, 26, t), lerp(-44, -48, t)], lean: 0.06 }));
          rich(270, 240, { k: 1.02, face: -1, nod: 0.1, h1: s > 0.6 && t > 0.05 ? [33, -60] : [12, -46], h2: [-7, -46], breath: Math.sin(now * 1.3) * 0.5 });
        } else if (nn < 0.5) person('man', 196, 240, { k: 0.98, face: -1, nod: 0.08, h1: [28, -74], h2: [26, -71] });
      });
    },

    /** 墙里的莲花池，墙外裂开的田 */
    pool({ s, now, p, B }) {
      const v = cam(p, now), f = p.fill; wash(['#5b8fbe', '#a8c9c4', '#f6dfae']); lens(v, 0.3, () => { glow(420, 60, 170, 0.7, '255,240,190'); ridge(190, 26, '#86a79a', 0.011, 1); });
      lens(v, 1, () => {
        // 墙外：干了的河床与田
        flat(222, '#b98a58'); poly([[236, 222], [1900, 222], [1900, 900], [236, 900]], '#c0925e'); poly([[236, 232], [1900, 226], [1900, 246], [236, 252]], lerp(0, 1, f) > 0.5 ? '#9c7046' : '#6fa9bf');
        for (let r = 0; r < 4; r++) for (let n = 0; n < 22; n++) { const x = 250 + n * 32 + (r % 2) * 15 + RN[n + r * 20] * 8, y = 258 + r * 17; limb([[x, y], [x + 13, y + 5 + RN[n] * 4], [x + 9, y + 15]], '#7a5230', 2.6 * f + 0.4); limb([[x + 13, y + 5 + RN[n] * 4], [x + 28, y + 1]], '#7a5230', 2.2 * f + 0.4); }
        for (let n = 0; n < 5; n++) { const x = 262 + n * 24; limb([[x, 240], [x + 9, 244], [x + 18, 239]], '#6e4a2c', 2.4 * f); }
        for (let n = 0; n < 17; n++) { const x = 256 + n * 25; if (Math.abs(x - 362) < 20) continue; limb([[x, 224], [x + 2 + 7 * f, 224 - lerp(17, 11, f)], [x + 3 + 13 * f, 224 - lerp(24, 7, f)]], f > 0.5 ? '#a8843e' : '#7fa450', 2.8); }
        tree(520, 226, 1.1, '#9a8a50', '#857440'); person('farmer', 362, 232, { k: 1.04, face: -1, lean: 0.24, nod: 0.5, h1: [16, -36], h2: [10, -34] });
        // 墙里
        box(-1600, 222, 1816, 900, '#6f8f56'); tree(-120, 226, 1.4, '#3f8a5a', '#33744b'); tree(26, 214, 0.9, '#4a945f', '#3b7d50'); box(-74, 130, 74, 84, '#e0b67a'); poly([[-88, 132], [-37, 96], [14, 132]], '#8f3b38'); for (const x of [-68, -40, -12]) box(x, 134, 6, 80, '#b98450'); box(-84, 212, 96, 8, '#c99a5c');
        poly([[-190, 232], [128, 232], [112, 330], [-170, 330]], '#7a5a44'); box(-196, 226, 330, 8, '#d8b98a', 3); g.save(); g.beginPath(); g.moveTo(-186, 233); g.lineTo(124, 233); g.lineTo(110, 330); g.lineTo(-168, 330); g.closePath(); g.clip(); const wy = lerp(310, 236, f); box(-200, wy, 340, 200, '#3f92a8'); for (let n = 0; n < 9; n++) limb([[-180 + n * 36 + Math.sin(now + n) * 4, wy + 10 + (n % 3) * 13], [-160 + n * 36 + Math.sin(now + n) * 4, wy + 10 + (n % 3) * 13]], '#86c6d0', 2); g.restore();
        for (let n = 0; n < 8; n++) { const u = ramp(f, 0.5 + n * 0.05, 0.75 + n * 0.03), x = -140 + n * 33; if (u > 0.05) { oval(x, 240 + (n % 3) * 8 + Math.sin(now + n) * 0.8, 15 * u, 4 * u, '#3f8f5c'); if (n % 2) lotus(x + 2, 240 + (n % 3) * 8 + Math.sin(now + n) * 0.8, 0.9 * u); } }
        if (f < 0.98) { poly([[118, 226], [134, 226], [120, 236 + 70 * (1 - f)], [108, 236 + 70 * (1 - f)]], 'rgba(150,214,226,.85)'); }
        box(206, 96, 30, 136, '#a8603f'); box(200, 88, 42, 10, '#d08a55'); for (let r = 0; r < 8; r++) limb([[208, 108 + r * 15], [234, 108 + r * 15]], '#8f4e34', 1.6);
        rich(162, 230, { k: 1.06, face: -1, nod: 0.18, h1: [27, -66], h2: [-6, -46], breath: Math.sin(now * 1.2) * 0.5 }); limb([[162 - 28, 164], [162 - 31, 148]], '#4f8f5c', 2.4); lotus(162 - 31, 150, 0.98); // 手里那一朵
      });
    },

    /** 库房：没有底的罐子、锁好又回去摸的箱子、手指压着的秤 */
    store({ s, now, p, B }) {
      const v = cam(p, now); wash(['#1e1426', '#3a2434', '#573440']);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 1132, '#4a2f38'); for (let r = 0; r < 9; r++) for (let n = -10; n < 32; n++) limb([[n * 40 + (r % 2) * 20, 40 + r * 22], [n * 40 + (r % 2) * 20 + 26, 40 + r * 22]], '#553842', 2);
        glow(300, 96, 200, 0.55, '255,196,120'); poly([[276, 52], [326, 52], [326, 104], [276, 104]], '#ffe2a4'); for (const x of [288, 301, 314]) limb([[x, 52], [x, 104]], '#4a2f38', 4); poly([[276, 104], [326, 104], [250, 232], [120, 232]], 'rgba(255,220,150,.12)');
        box(-1600, 232, 3600, 900, '#33212e'); limb([[-1600, 232], [1900, 232]], '#6a4552', 3);
        limb([[10, 112], [150, 112]], '#6a4030', 6); for (let n = 0; n < 5; n++) pot(26 + n * 27, 109, 0.75, n % 2 ? '#a5603a' : '#c9843f');
        // 罐子一直通到看不见的地方
        poly([[226, 232], [280, 232], [292, 900], [214, 900]], '#150c1a'); { const q = g.createLinearGradient(0, 232, 0, 420); q.addColorStop(0, 'rgba(90,56,60,.9)'); q.addColorStop(1, 'rgba(12,6,16,0)'); g.fillStyle = q; g.fillRect(218, 232, 70, 200); }
        g.beginPath(); g.moveTo(234, 138); g.bezierCurveTo(196, 158, 204, 214, 226, 233); g.lineTo(280, 233); g.bezierCurveTo(302, 214, 310, 158, 272, 138); g.closePath(); g.fillStyle = '#b5683c'; g.fill(); box(230, 128, 46, 13, '#c9814c', 4); g.beginPath(); g.moveTo(240, 150); g.bezierCurveTo(218, 168, 220, 212, 234, 233); g.lineTo(272, 233); g.bezierCurveTo(286, 212, 288, 168, 266, 150); g.closePath(); g.fillStyle = '#150c1a'; g.fill(); limb([[212, 176], [218, 178]], '#f0c890', 2.4);
        if (p.pour > 0.05) for (let n = 0; n < 34; n++) { const u = (now * 0.42 + n / 34 + RN[n] * 0.02) % 1, y = 118 + u * u * 470; fade(p.pour * (1 - ramp(y, 330, 500)) * (y > 122 && y < 148 ? 0 : 1), () => coin(253 + (RN[n + 40] - 0.5) * (y < 124 ? 10 : 26), y, 4.4, now * 5 + n)); }
        // 箱子
        chest(66, 232, 78, 0); chest(-14, 232, 60, 1, '#6a3a4a'); chest(-86, 232, 64, 1); for (const [x, k] of [[46, 1.15], [66, 1.3], [87, 1.15]]) padlock(x, 201, k);
        const lk = B.p.lock ? 1 : 0;
        if (lk) { const lx = 87 - 21 * ramp(s, 1.6, 2.3) - 20 * ramp(s, 3, 3.7) + 20 * ramp(s, 4.6, 5.3), w = 1 - ramp(s, 0.1, 1.2); rich(lx + 48 + 54 * w, 233, { k: 1.06, face: -1, lean: 0.8 * (1 - w), nod: 0.1, step: w > 0.02 && w < 0.98 ? now * 6 : null, h1: [45, -31 + Math.sin(now * 3)], h2: [34, -36] }); oil(196, 230, 1.3, now); }
        else { const h = Math.sin(now * 1.4) * 3; rich(196, 233, { k: 1.06, lean: 0.2, nod: 0.42, h1: [40, -88 + h * 0.4], h2: [14, -50] }); pile(120, 233, 20, 14); }
      });
    },

    /** 酒席：长桌、一个空座、一扇窗，和一道往上走的台阶 */
    feast({ s, now, p, B }) {
      const v = cam(p, now), u = p.up, tos = B.p.toss ? 1 : 0;
      wash(['#4a1f2e', '#8a3f3a', '#c9743f']);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 1136, '#8f4238'); for (let n = -8; n < 24; n++) { const x = n * 92 - 30; box(x, -200, 18, 436, '#a5563f'); box(x - 5, 34, 28, 9, '#d99a55'); } for (let n = -8; n < 16; n++) { g.beginPath(); g.moveTo(n * 92 - 21, 10); g.quadraticCurveTo(n * 92 + 25, 44, n * 92 + 71, 10); g.strokeStyle = '#f0b451'; g.lineWidth = 5; g.stroke(); }
        // 窗：外面只有一盏小灯
        box(206, 78, 50, 62, '#d99a55', 3); box(211, 83, 40, 52, '#10112e'); poly([[211, 135], [211, 122], [228, 118], [251, 124], [251, 135]], '#1b1a3a'); poly([[222, 121], [231, 113], [240, 121]], '#2d2543'); box(225, 121, 12, 8, '#2d2543'); glow(231, 125, 16, 0.9); box(229, 122, 4.4, 6, '#ffdf94');
        box(-1600, 236, 3600, 900, '#5a2a30'); poly([[-60, 240], [290, 240], [330, 330], [-120, 330]], '#a5323a'); limb([[-60, 240], [290, 240]], '#f0b451', 2.4);
        // 台阶与高座
        for (let n = 0; n < 4; n++) { box(318 + n * 22, 236 - (n + 1) * 15, 500, 15.5, ['#c9843f', '#d8944a', '#e0a354', '#ecb560'][n]); limb([[318 + n * 22, 236 - (n + 1) * 15], [820, 236 - (n + 1) * 15]], '#ffe09a', 1.6); }
        box(424, 100, 46, 76, '#6b2a63', 6); limb([[424, 176], [424, 102], [447, 84], [470, 102], [470, 176]], '#ffd86a', 4);
        for (const x of [-60, 28, 176, 300, 400, 490]) { limb([[x, 34], [x, 58]], '#d99a55', 1.6); oil(x - 1, 68, 1.05, now + x, 1); }
        // 桌后的客人；空着的那一个
        const G = [['guest1', 6, 1], ['woman2', 44, 1], ['guest2', 82, 1], ['smith', 158, -1], ['guest1', 198, 1], ['woman', -34, 1]];
        const cr = tos ? ramp(s, 1.6, 3) : 0;
        if (cr < 0.98) fade(1 - cr, () => G.forEach(([w, x, f], n) => person(w, x, 226, { k: 0.92, face: B.p.hush || B.p.up || B.p.tap ? 1 : f, sit: 1, seat: 20, nod: lerp(0.02, 0.85, p.hush) + 0.04 * Math.sin(now * 1.6 + n), lean: 0.06 + 0.12 * p.hush, h1: p.hush > 0.4 ? [20, -26] : [24, -40 + Math.sin(now * 1.8 + n * 2) * (n % 2 ? 5 : 1)] })));
        oval(120, 226, 21, 6, '#3f7a80'); // 空的坐垫
        box(-60, 208, 288, 8, '#7a3f2c', 2); box(-60, 215, 288, 15, '#5e2c24'); limb([[-60, 209], [228, 209]], '#d99a55', 2); for (const x of [-26, 14, 52, 90, 166, 206]) { oval(x + 3, 206, 12, 3.4, '#e8d3a0'); oval(x + 3, 203.6, 7, 3.4, '#c9743f'); poly([[x + 18, 207], [x + 16, 197], [x + 25, 197], [x + 23, 207]], '#f4cf7d'); }
        oval(124, 206, 12, 3.4, '#d3c5a4'); poly([[136, 207], [139, 197], [146, 197], [149, 207]], '#c9a45c'); limb([[139, 197], [146, 197]], '#8a6a34', 2); 
        chest(300, 238, 46, 0, '#54333f');
        // 他
        const st = u > 0.03 && u < 0.97 ? now * 6 : null, X = lerp(258, 406, u), Y = 238 - (X > 384 ? 62 : X > 362 ? 47 : X > 340 ? 32 : X > 318 ? 17 : 0), big = B.p.up;
        const arms = big ? (tos ? { h1: [lerp(20, 37, ramp(s, 0.3, 0.9)), lerp(-60, -92, ramp(s, 0.3, 0.9))], h2: [18, -56] } : { h1: [30, -100], h2: [-24, -92] }) : p.point > 0.5 ? { h1: [38, -80], h2: [-6, -46] } : p.tap > 0.4 ? { h1: [42, -36 - Math.abs(Math.sin(now * 4)) * 9], h2: [-6, -46] } : { h1: [28, -62 + Math.sin(now * 2) * 5], h2: [-6, -46] };
        const px = big ? X : p.point > 0.5 ? 292 : 258; rich(px, big ? Y : 239, { k: 1.06, face: big || p.point > 0.5 ? -1 : 1, lean: big ? -0.06 : p.tap * 0.42, nod: big ? -0.12 : 0.02, step: big ? st : null, ...arms });
        if (tos) {
          for (let n = 0; n < 40; n++) { const t0 = 0.5 + RN[n] * 1.1, t = cl((s - t0) / 1.2), x1 = 20 + RN[n + 40] * 290, y1 = 240 + RN[n + 80] * 26; if (s > t0) coin(lerp(366, x1, t), lerp(86, y1, t * t) - Math.sin(Math.PI * t) * 22, 3.8, t < 1 ? now * 9 + n : 0.7); }
          fade(cr, () => [['guest1', 40, 1], ['woman2', 92, -1], ['guest2', 124, 1], ['smith', 216, -1], ['guest1', 254, -1], ['woman', 172, 1]].forEach(([w, x, f], n) => person(w, x, 250 + (n % 3) * 5, { k: 0.95, face: f, sit: 0.92, seat: 21, lean: 1.08, nod: 0.3, h1: [44 + Math.sin(now * 5 + n) * 4, -3], h2: [34 - Math.sin(now * 5 + n) * 4, -4] })));
        }
      });
    },

    /** 夜里：念头一个牵一个，结成一张网落下来；床底下是黑的 */
    bed({ s, now, p }) {
      const v = cam(p, now), k = p.sink, by = k * 66 + Math.sin(now * 0.8) * 1.5 * k;
      wash(k > 0.5 ? ['#0a0614', '#1c0d20', '#3a1420'] : ['#15132f', '#262048', '#3f2c50']);
      fade(1 - k, () => lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#2a2348'); for (let n = -6; n < 18; n++) box(n * 92 - 30, -200, 18, 440, '#332a55'); box(296, 62, 52, 70, '#57437a', 4); box(301, 67, 42, 60, '#141c44'); oval(326, 90, 9, 9, '#f4ecd0'); oval(330, 87, 8, 8, '#141c44'); box(-1600, 238, 3600, 900, '#1d1833'); for (const x of [46, 370]) { limb([[x, 238], [x, 190]], '#8a6a4a', 3); oil(x - 1, 190, 1, now, 0); if (s < 4) for (let n = 0; n < 5; n++) { const u = (now * 0.2 + n / 5) % 1; oval(x + 6 + Math.sin(u * 7 + n) * 4, 178 - u * 50, 1.6 + u * 4, 1.6 + u * 4, `rgba(190,180,220,${0.24 * (1 - u)})`); } } }));
      if (k > 0.02) fade(k, () => lens(v, 1, () => { for (let n = 0; n < 9; n++) { g.beginPath(); const y = 286 + n * 26; g.moveTo(-700, 900); for (let x = -700; x <= 1100; x += 24) g.lineTo(x, y + Math.sin(x * 0.019 + now * (0.5 + n * 0.07) + n * 1.7) * 11 + Math.sin(x * 0.043 - now * 0.4 + n) * 5); g.lineTo(1100, 900); g.closePath(); g.fillStyle = ['#4a1c26', '#421824', '#3a1522', '#33121f', '#2c101c', '#250d19', '#1f0b16', '#190913', '#140710'][n]; g.fill(); } for (let n = 0; n < 12; n++) { const u = (now * 0.12 + RN[n]) % 1; oval(-100 + RN[n + 30] * 600, 300 - u * 34, 5 * Math.sin(Math.PI * u), 4 * Math.sin(Math.PI * u), '#5f2830'); } }));
      lens({ ...v, cy: v.cy }, 1, () => {
        const y = by; for (const x of [98, 306]) { box(x - 4, 70 + y, 8, 168, '#7d4a34'); oval(x, 68 + y, 6, 6, '#e0b04a'); } box(92, 64 + y, 220, 7, '#7d4a34', 2); poly([[92, 71 + y], [312, 71 + y], [306, 84 + y], [98, 84 + y]], '#7a3a68');
        box(94, 208 + y, 218, 16, '#8f5236', 4); box(98, 194 + y, 210, 17, '#efe3cf', 8); oval(124, 190 + y, 24, 10, '#fbf5e6');
        const tw = Math.sin(now * 1.7) * 0.05 * (1 - k); put(262, 192 + y, 1.02, () => { person('rich', 0, 0, { sit: 0, h1: [18, -86 + Math.sin(now * 1.7) * 3], h2: [14, -48], nod: 0.12 + tw }); }, -Math.PI / 2 + tw * 0.3);
        poly([[180, 176 + y], [226, 170 + y], [290, 178 + y], [310, 210 + y], [176, 210 + y]], '#6b3f86'); limb([[180, 177 + y], [226, 171 + y], [290, 179 + y]], '#f4cf7d', 2.4);
        // 网：从床顶落到身上
        const n0 = p.net; if (n0 > 0.02) {
          const NX = 11, NY = 6, P = (i, j) => { const u = i / NX, w = j / NY, x = 84 + u * 236, top = 88 + 10 * Math.sin(u * 9 + now), drape = 150 + 34 * Math.pow(Math.abs(u * 2 - 1), 2) - 14 * Math.exp(-Math.pow((u - 0.14) * 9, 2)), y0 = lerp(top, drape, n0); return [x + Math.sin(j * 2 + now * 0.8 + i) * 1.6, y0 + w * lerp(20, 52, n0) + Math.sin(i * 1.3 + now) * 1.4 + y]; };
          fade(ramp(n0, 0, 0.3), () => { for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const a = P(i, j), b = P(i + 1, j + 1), c = P(i + 1, j), d = P(i, j + 1); limb([a, b], '#e6cfa0', 1.5); limb([c, d], '#e6cfa0', 1.5); } for (let i = 0; i <= NX; i += 1) for (let j = 0; j <= NY; j += 2) oval(...P(i, j), 2, 2, '#c99a5c'); });
          // 三个念头挂在网上：锁、管家、比他高的一堆金
          if (k < 0.6) fade((1 - k * 1.6) * ramp(n0, 0.1, 0.5), () => { const t = Math.sin(now * 1.2) * 2; for (const [x, yy] of [[142, 118], [202, 110], [262, 118]]) { oval(x, yy + t, 23, 19, '#fbf5ea'); limb([[x, yy + 18 + t], P(Math.round((x - 84) / 236 * NX), 0)], '#fbf5ea', 2); } padlock(142, 118 + t, 1.6); put(202, 125 + t, 0.31, () => { person('steward', -14, 0, { h1: [26, -60] }); sack(26, 0, 0.9); }); pile(253, 127 + t, 9, 8); pile(269, 127 + t, 10, 23); });
        }
      });
      if (k > 0.02) fade(k, () => lens(v, 1, () => { for (let n = 0; n < 4; n++) { const q = [[-900, 900]]; for (let x = -900; x <= 1300; x += 22) q.push([x, 288 + n * 17 + Math.sin(x * 0.021 - now * (0.6 + n * 0.1) + n * 2.2) * 9 + Math.sin(x * 0.05 + now * 0.5 + n) * 4]); q.push([1300, 900]); poly(q, ['#6a2832', '#57202b', '#441925', '#33121e'][n]); } }));
      if (k > 0.02) { const q = g.createRadialGradient(200, 150, 70, 200, 150, 300); q.addColorStop(0, 'rgba(8,4,14,0)'); q.addColorStop(1, `rgba(8,4,14,${0.75 * k})`); g.fillStyle = q; g.fillRect(L - 900, -700, R - L + 1800, 1700); }
    },

    /** 半夜的祭火：他背对着火，脸朝着人群；每个人身体里都有一点光 */
    rite({ s, now, p, B }) {
      const v = cam(p, now), so = p.souls; night(now, ['#0b0c28', '#241c46', '#5a2f48']); lens(v, 0.2, () => stars(0.7, now));
      lens(v, 0.8, () => { box(330, 40, 300, 190, '#3c2540'); for (const x of [360, 402, 444, 486]) box(x, 70, 22, 34, '#24162e'); box(322, 34, 316, 10, '#5a3a50'); for (const [x, r] of [[400, 13], [452, 22], [504, 13]]) oval(x, 32, r, r * 0.86, '#6d4a3a'); });
      lens(v, 1, () => {
        flat(232, '#3a2536'); glow(276, 160, 210, 0.7, '255,150,70'); g.save(); g.scale(1, 0.24); glow(250, 980, 250, 0.6, '255,170,90'); g.restore();
        for (let n = 0; n < 4; n++) box(248 - n * 8, 196 + n * 10, 60 + n * 16, 10.5, ['#b8624a', '#9c503e', '#824234', '#6a352b'][n]); blaze(278, 197, 58, 104 + Math.sin(now * 3) * 7, now); for (let n = 0; n < 16; n++) { const u = (now * (0.3 + RN[n] * 0.2) + RN[n + 9]) % 1; oval(278 + (RN[n + 50] - 0.5) * 60 + Math.sin(now * 2 + n) * 8, 130 - u * 130, 1.7, 1.7, `rgba(255,200,110,${1 - u})`); }
        for (const [x, o] of [[352, 0], [398, 2]]) person('priest', x, 236, { k: 1, face: -1, sit: 1, seat: 13, nod: 0.24 + 0.24 * Math.max(0, Math.sin(now * 0.9 + o)), lean: 0.12, h1: o ? [20, -28] : [37, -40], h2: [18, -26] }); limb([[316, 196], [292, 178]], '#c9975a', 3.6); oval(290, 177, 6, 3.6, '#e0b060');
        const heart = (x, y, sit = 0, k = 1) => { if (so > 0.03) { glow(x, y, 26 * k, so); oval(x, y, 2.6 * k, 4.4 * k, `rgba(255,244,206,${so})`); } };
        // 人群
        const C = [['guest1', -128, 1], ['smith', -98, 1], ['woman2', -66, 1], ['man', -34, 1], ['farmer', -2, 1], ['guest2', 32, 1], ['mother', 84, 1]];
        C.forEach(([w, x], n) => { const y = 238 + (n % 2) * 5, mo = w === 'mother'; if (mo) { person('mother', x, y + 1, { k: 1.02, nod: 0.02, h1: [15, -66], h2: [12, -54] }); person('kid', x + 11, y - 46, { k: 0.56, face: -1, sit: 0.35, seat: 34, lean: 0.35, nod: 0.75, h1: [16, -58] }); limb([[x + 4, y - 76], [x + 14, y - 62], [x + 21, y - 60]], '#a06a45', 6.6); heart(x - 3, y - 64); heart(x + 13, y - 74, 0, 0.7); } else { person(w, x, y, { k: 0.98, nod: 0.1 + 0.16 * Math.max(0, Math.sin(now * 0.7 + n * 1.7)), h1: n === 5 ? [16, -84] : null }); heart(x + 1, y - 66); } });
        const lk = B.p.look ? Math.sin(now * 1.5) * 0.12 : 0; rich(196, 239, { k: 1.1, face: -1, lean: -0.05, nod: -0.06 + lk, h1: B.p.look ? [30, -78] : [36, -76], h2: B.p.look ? [-8, -46] : [-34, -78] }); heart(196, 164, 0, 1.05);
      });
    },

    /** 一世接一世，一级一级往下；每一世的手都伸着 */
    births({ s, now, p }) {
      const N = 6, t = p.go * (N - 1), X = (n) => 60 + n * 120, Y = (n) => 150 + n * 52, x = X(t), y = Y(t), v = { cx: x + 26, cy: y - 34, z: 1.2 };
      wash(['#151231', '#1a1129', '#10091a']); lens(v, 0.12, () => { glow(120, 20, 200, 0.6 * (1 - p.go * 0.6), '120,175,255'); stars(0.6 * (1 - p.go), now); });
      lens(v, 1, () => {
        for (let n = -8; n < 20; n++) { const c = cl(1 - Math.max(0, n) * 0.12, 0.25); box(X(n) - 60, Y(n), 122, 900, `rgb(${Math.round(70 * c)},${Math.round(44 * c)},${Math.round(72 * c)})`); limb([[X(n) - 60, Y(n)], [X(n) + 60, Y(n)]], `rgba(180,130,130,${0.7 * c})`, 2.4); }
        ['rich', 'thug', 'guest2', 'smith', 'thug', 'man'].forEach((w, n) => {
          const d = t - n, here = cl(1 - Math.abs(d) * 1.25), a = d < 0 ? ramp(1 + d, 0.1, 0.7) : 1 - 0.72 * ramp(d, 0.15, 0.8); if (a < 0.03) return;
          const o = { k: 1.02, a, lean: 0.24, nod: 0.05, h1: [38, -68 + Math.sin(now * 2 + n) * 2.5], h2: [27, -58], breath: Math.sin(now * 1.4 + n) * 0.5 }; if (here > 0.02) glow(X(n) - 8, Y(n) - 60, 84, 0.5 * here, '255,170,90'); (w === 'rich' ? rich : (q, r, z) => person(w, q, r, z))(X(n) - 12, Y(n), o);
          fade(a, () => { glow(X(n) + 40, Y(n) - 80, 20, 0.5 * here); coin(X(n) + 40, Y(n) - 80 + Math.sin(now * 2 + n) * 2, 6.4, now * 1.6 + n); });
        });
      });
    },

    /** 很多年前：两个穷人蹲在墙根，一张饼掰成两半 */
    share({ s, now, p }) {
      const v = cam(p, now); wash(['#b9795a', '#e0a878', '#f8dca8']); lens(v, 0.4, () => ridge(204, 24, '#c08a6a', 0.012, 2));
      lens(v, 1, () => {
        flat(230, '#a87a58'); box(-300, 120, 700, 112, '#c99a72'); for (let n = 0; n < 16; n++) limb([[-280 + n * 44, 138 + (n % 3) * 26], [-262 + n * 44, 138 + (n % 3) * 26]], '#b58560', 2); box(-300, 112, 700, 10, '#a8764f');
        blaze(200, 236, 18, 18, now); const u = ramp(s, 1.6, 3);
        person('young', 146, 236, { sit: 1, seat: 12, lean: 0.24, nod: 0.12, h1: [lerp(20, 31, u), lerp(-30, -40, u)], h2: [22, -32] }); person('pal', 254, 236, { face: -1, sit: 1, seat: 12, lean: 0.22, nod: 0.1, h1: [31, lerp(-42, -40, u)], h2: [18, -30] });
        bread(lerp(212, 218, 1 - u), 192, 9, -1); bread(lerp(208, 178, u), 192, 9, 1);
      });
      const q = g.createRadialGradient(200, 150, 110, 200, 150, 300); q.addColorStop(0, 'rgba(255,236,200,0)'); q.addColorStop(1, 'rgba(255,232,196,.7)'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 阿周那早上想过的那座大殿：他坐在最高的座位上，下面一长排都空着 */
    own({ now, p }) {
      const v = cam(p, now); wash(['#1a1230', '#3a2348', '#5a3454']);
      lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const x = n * 84; box(x, -200, 24, 440, '#44294f'); box(x - 6, -52, 36, 9, '#6a4260'); box(x - 7, 206, 38, 14, '#6a4260'); poly([[x + 24, -200], [x + 84, -200], [x + 84, -44], [x + 54, -82], [x + 24, -44]], '#2c1b3c'); } });
      lens(v, 1, () => {
        flat(230, '#4a2c42'); poly([[-900, 234], [300, 234], [320, 262], [-920, 262]], '#8f3b38'); limb([[-900, 234], [300, 234]], '#e0a040', 2);
        box(292, 216, 110, 16, '#6e4860'); box(304, 202, 88, 15, '#8a5a70'); poly([[382, 202], [382, 100], [360, 76], [338, 100], [338, 202]], '#c98a3c'); poly([[376, 198], [376, 104], [360, 87], [344, 104], [344, 198]], '#8f2f3a'); glow(356, 140, 110, 0.35);
        person('arjuna', 352, 202, { face: -1, sit: 1, seat: 22, nod: 0.36, lean: 0.12, breath: Math.sin(now * 1.1) * 0.5 });
        for (let i = 0; i < 8; i++) { const x = 246 - i * 58; poly([[x - 21, 214], [x - 21, 166], [x - 2, 152], [x + 17, 166], [x + 17, 214]], '#7a4a34'); limb([[x - 21, 166], [x - 2, 152], [x + 17, 166]], '#c98a3c', 2.6); box(x - 24, 208, 46, 8, '#c98a3c', 3); box(x - 21, 201, 40, 8, '#b8433a', 4); limb([[x - 19, 216], [x - 19, 232]], '#7a4a34', 4); limb([[x + 17, 216], [x + 17, 232]], '#7a4a34', 4); box(x + 24, 221, 11, 11, '#7a4a34', 2); poly([[x + 25, 221], [x + 28, 213], [x + 31, 213], [x + 34, 221]], '#c9a45c'); }
        for (const x of [300, 404, -40]) { limb([[x, 232], [x, 172]], '#c98a3c', 3); oil(x - 1, 172, 1.1, now, 0.7); }
      });
      g.fillStyle = 'rgba(12,8,28,.28)'; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 流亡的林子：别人都睡了，他在火边扳着手指数；want 火光里浮出丢掉的那座城 */
    count({ now, p }) {
      const v = cam(p, now), W = p.want; night(now, ['#0b1026', '#16284a', '#24405a']); lens(v, 0.15, () => { stars(0.8, now); glow(300, 20, 70, 0.6, '230,236,255'); oval(300, 20, 13, 13, '#fbf4d6'); });
      lens(v, 0.6, () => { for (let n = -8; n < 14; n++) tree(n * 58 + RN[n + 20] * 24, 214, 1.5 + RN[n + 40] * 0.7, '#1a3a48', '#15303e'); });
      if (W > 0.01) lens(v, 0.5, () => fade(W * (0.7 + 0.1 * Math.sin(now * 1.4)), () => { glow(200, 60, 240, 0.55, '255,190,110'); for (const [x, w, h] of [[96, 38, 50], [140, 34, 74], [180, 46, 100], [232, 36, 78], [274, 42, 54]]) { box(x, 122 - h, w, h, '#d98a4a'); oval(x + w / 2, 122 - h, w / 2, w * 0.42, '#f0b451'); limb([[x + w / 2, 122 - h - w * 0.4], [x + w / 2, 122 - h - w * 0.4 - 13]], '#ffe08a', 2); box(x + w / 2 - 4, 122 - h + 14, 8, 13, '#7a3a30', 4); } box(76, 110, 260, 14, '#b8683a'); }));
      lens(v, 1, () => {
        flat(228, '#1f3036'); for (const [x, k] of [[-60, 2.4], [410, 2.6]]) tree(x, 240, k, '#234a4e', '#1b3c42');
        glow(214, 222, 150, 0.7, '255,160,80'); for (const r of [-0.3, 0.3]) put(214, 236, 1, () => box(-18, -4, 36, 7, '#5a3326', 3), r); blaze(214, 234, 26, 32, now);
        // 睡着的兄弟
        for (const x of [352, 462]) { put(x, 240, 0.9, () => person('bro', 0, 0, { nod: 0.05, breath: Math.sin(now * 0.8 + x), h1: [8, -46], h2: [4, -44] }), -Math.PI / 2); const b = Math.sin(now * 0.8 + x) * 0.8; g.beginPath(); g.moveTo(x - 64, 247); g.quadraticCurveTo(x - 60, 226 + b, x - 34, 228 + b); g.lineTo(x - 4, 233); g.quadraticCurveTo(x + 4, 236, x + 4, 247); g.closePath(); g.fillStyle = '#5a5a78'; g.fill(); }
        const c = Math.floor(now * 1.3) % 4; person('arjuna', 150, 240, { sit: 1, seat: 11, lean: 0.22, nod: 0.36, h1: [31, -34], h2: [27, -30 - (c % 2) * 1.5] }); for (let n = 0; n <= c; n++) limb([[150 + 31 + n * 2.2, 240 - 36], [150 + 32 + n * 3.2, 240 - 43 + Math.abs(n - 1.5)]], '#b67a50', 2.2);
      });
    },
    /** 两根吊线：从小垂在一起，今天往两边扯 */
    lines({ s, now, p }) {
      const v = cam(p, now), k = p.pull, b = p.boy; wash(['#3a3560', '#a8687a', '#f4be8c']); lens(v, 0.2, () => glow(200, 150, 220, 0.7, '255,226,180')); lens(v, 0.4, () => ridge(206, 22, '#8d5a74', 0.012, 2));
      lens(v, 1, () => {
        flat(232, '#7a4e52');
        const sw = Math.sin(now * 1.3) * 1.6 * (1 - k), tug = k * Math.sin(now * 8) * 0.8;
        for (const d of [-1, 1]) { const x = 200 + d * lerp(4, 118, k) + sw + tug * d, y = lerp(212, 176, k); limb([[200 + d * 3, -400], [200 + d * 3, 20], [x, y]], d < 0 ? '#fff6dc' : '#ffe0a8', 2.2); poly([[x - 6, y - 2], [x + 6, y - 2], [x, y + 15]], '#4d5468'); limb([[x - 6, y - 2], [x + 6, y - 2]], '#8d95a6', 2); }
        if (b > 0.02) fade(b, () => { person('drona', 128, 238, { lean: 0.16, nod: 0.1, h1: [40, -66], h2: [10, -46] }); person('lad', 254, 238, { k: 0.68, face: -1, nod: -0.16, h1: [34, -84] }); });
        fade(1 - b, () => person('arjuna', 200 - 38 * (1 - k), 240, { k: 1.02, nod: -0.05 - 0.1 * k, lean: 0.02, h1: k > 0.4 ? [22, -98] : [38, -76], h2: k > 0.4 ? [-22, -98] : [-5, -40] }));
        if (k > 0.02) fade(ramp(k, 0.4, 1), () => { person('drona', 372, 240, { k: 1.06, face: -1, h1: [28, -56], breath: Math.sin(now) * 0.4 }); heldBow(341, 180, 98, 1); });
      });
    },
    /** 三道没有上锁的门：花和酒、发烫的门框、撒在地上的金币 */
    gates({ s, now, p, B }) {
      const v = cam(p, now), aw = p.away; wash(['#120e2a', '#2a1c42', '#4a2c4a']);
      lens(v, 0.3, () => { glow(-260, 120, 330, 0.95 * (0.35 + 0.65 * aw), '170,205,255'); glow(-260, 130, 150, aw, '255,244,214'); stars(0.4, now); ridge(200, 26, '#2a2046', 0.012, 2); });
      lens(v, 1, () => {
        flat(226, '#33233f'); poly([[60, 240], [-600, 214], [-600, 226], [70, 262]], `rgba(214,206,226,${0.16 + 0.4 * aw})`);
        [[48, '#7a4a5e', '#a5677c'], [200, '#7a3428', '#d8562c'], [352, '#6e5434', '#c99a3c']].forEach(([x, c, e], n) => {
          box(x - 50, 92, 100, 138, c, 3); poly([[x - 58, 94], [x + 58, 94], [x + 46, 78], [x - 46, 78]], e); g.beginPath(); g.moveTo(x - 32, 230); g.lineTo(x - 32, 142); g.quadraticCurveTo(x, 100, x + 32, 142); g.lineTo(x + 32, 230); g.closePath(); g.fillStyle = '#08050f'; g.fill(); g.strokeStyle = e; g.lineWidth = 4; g.stroke();
          g.save(); g.clip(); for (let q = 0; q < 6; q++) { const u = (((now * 0.12 + q / 6) % 1) + 1) % 1; oval(x + Math.sin(q * 2 + now * 0.5) * 16, 226 - u * 80, 17, 6, `rgba(70,50,84,${0.4 * Math.sin(Math.PI * u)})`); } g.restore();
          // 半开的门板
          poly([[x - 32, 230], [x - 32, 142], [x - 50, 150], [x - 50, 238]], '#4a2f2c'); poly([[x + 32, 230], [x + 32, 142], [x + 50, 150], [x + 50, 238]], '#4a2f2c'); for (const d of [-1, 1]) for (const y of [166, 206]) limb([[x + d * 34, y], [x + d * 48, y + 3]], e, 2.4);
        });
        for (let n = 0; n < 15; n++) { const u = n / 14, x = 4 + u * 88, y = 108 + Math.sin(Math.PI * u) * 26; oval(x, y, 5, 5, n % 2 ? '#f2a9bf' : '#fbe3b0'); oval(x, y, 1.8, 1.8, '#c9743f'); } box(-18, 214, 28, 5, '#8d5a34', 2); limb([[-14, 218], [-14, 236]], '#6a4030', 4); limb([[6, 218], [6, 236]], '#6a4030', 4); pot(-10, 214, 0.72, '#8d4a68'); poly([[2, 214], [0, 203], [9, 203], [7, 214]], '#f4cf7d');
        { const f = 0.75 + 0.25 * Math.sin(now * 5); glow(200, 150, 100, 0.5 * f, '255,110,50'); g.beginPath(); g.moveTo(168, 230); g.lineTo(168, 142); g.quadraticCurveTo(200, 100, 232, 142); g.lineTo(232, 230); g.strokeStyle = `rgba(255,${Math.round(150 + 60 * f)},90,.95)`; g.lineWidth = 3.4; g.stroke(); for (let n = 0; n < 7; n++) { const u = (now * 0.5 + n / 7) % 1; oval(168 + (n % 2) * 64 + Math.sin(now * 2 + n) * 4, 190 - u * 110, 1.8, 1.8, `rgba(255,180,90,${1 - u})`); } }
        glow(352, 214, 60, 0.35, '255,206,110'); for (const [x, y] of [[300, 252], [318, 246], [330, 254], [338, 242], [350, 247], [346, 236], [356, 234], [366, 250]]) coin(x, y, 5, 0.75); 
        // 阿周那
        const go = ramp(aw, 0.25, 1), ax = lerp(p.ax, -190, go), walk = B.p.away === 1 && s < 3.1 ? now * 7 : null, f = B.p.away ? -1 : 1;
        person('arjuna', ax, lerp(243, 236, go), { k: 1.02, face: f, step: walk, nod: f > 0 ? 0.12 : -0.05, lean: 0.03, h1: p.touch > 0.05 ? [lerp(8, 37, p.touch), lerp(-42, -68, p.touch)] : null, rim: aw, rimC: '200,220,255' });
      });
    },

    /** 两个砌墙的人：一个把吊线扔了，一个每块砖都比一比 */
    wall({ s, now, p, B }) {
      const v = cam(p, now), hi = p.high, last = B.at.startsWith('两个人在砌墙'), fall = p.fall * (last ? ramp(s, 2.6, 3.9) : 1);
      wash(['#5f8fb8', '#aac8c0', '#f7dca4']); lens(v, 0.3, () => { glow(480, 90, 170, 0.7, '255,240,190'); ridge(192, 26, '#8aa89c', 0.012, 4); });
      const brick = (x, y, n, r = 0) => put(x, y, 1, () => { box(-14, -11, 28, 11, n % 3 === 0 ? '#c46f4a' : n % 3 === 1 ? '#b5623f' : '#cf7d55', 1.5); limb([[-13, -10], [13, -10]], '#e29a72', 1.4); }, r);
      lens(v, 1, () => {
        flat(230, '#b58d5c'); for (let n = 0; n < 9; n++) limb([[-160 + n * 80, 246 + (n % 3) * 9], [-140 + n * 80, 246 + (n % 3) * 9]], '#9c764a', 2);
        for (const x of [-46, 204, 452]) { for (let n = 0; n < 9; n++) brick(x + (n % 3) * 29 - 29 + (n > 5 ? 6 : 0), 236 - Math.floor(n / 3) * 11.6, n); }
        // 左边：越高越歪，然后倒
        const rows = Math.round(lerp(4, 11, last ? ramp(s, 0.2, 2.2) : hi)); for (let r = 0; r < rows; r++) for (let n = 0; n < 3; n++) { const i = r * 3 + n, lean = r * r * 0.62 + Math.sin(r * 2.1) * 4, x0 = 74 + n * 29 + (r % 2) * 10 + lean, y0 = 234 - r * 11.6, x1 = 74 + n * 26 + r * 9 + RN[i] * 44, y1 = 240 - RN[i + 40] * 20 * (r > 3 ? 1 : 0.4), k = r < 2 ? 0 : fall; brick(lerp(x0, x1, k), lerp(y0, y1, k * k), i, k * (RN[i + 70] - 0.3) * 5 + Math.sin(r * 1.7 + n) * 0.05); }
        if (last && s > 2.8) for (let n = 0; n < 12; n++) { const u = cl((s - 3 - RN[n] * 0.5) / 2.2); if (u > 0 && u < 1) oval(120 + (RN[n + 9] - 0.4) * 190 * (0.4 + u), 232 - u * 36 * RN[n + 20], 9 + u * 22, 7 + u * 15, `rgba(226,196,150,${0.5 * (1 - u)})`); }
        const back = last ? ramp(s, 2.5, 3.2) : fall; person('mason', 40 - back * 16, 238, { k: 1.04, face: 1, lean: lerp(0.12, -0.22, back), nod: back ? -0.05 : 0.1, h1: back > 0.4 ? [18, -84] : [33, -54 + Math.sin(now * 2) * 3], h2: back > 0.4 ? [-10, -66] : [-24, -58] }); if (back < 0.3 && !hi) { const f = ramp(s, 0.8, 1.9), x = lerp(14, -14, f), y = lerp(180, 236, f * f); limb([[x, y - 24 * (1 - f)], [x + 12 * f, y - 4 * f], [x, y]], '#f6eeda', 2); poly([[x - 4, y], [x + 4, y], [x, y + 11]], '#6f7686'); } else { limb([[-22, 243], [-10, 247], [-14, 240]], '#f6eeda', 1.8); poly([[-14, 238], [-6, 240], [-13, 248]], '#6f7686'); }
        // 右边：一根线从上垂到底，砖一块一块对着它
        const top = Math.round(lerp(5, 10, p.done)); for (let r = 0; r < top; r++) (r % 2 ? [[316, 14], [330.5, 28], [359.5, 28], [388.5, 14]] : [[316, 28], [345, 28], [374, 28]]).forEach(([x, w], n) => { const y = 223 - r * 11.6; box(x, y, w, 11, ['#c46f4a', '#b5623f', '#cf7d55'][(r * 2 + n) % 3], 1.5); limb([[x + 1, y + 1], [x + w - 1, y + 1]], '#e29a72', 1.4); });
        const y = 234 - top * 11.6, act = B.p.done === 1; person('mason2', 280, 238, { k: 1.04, nod: 0.06, lean: 0.06, h1: act ? [38, (y - 12 - 238) / 1.04 + Math.sin(now * 1.6) * 1.5] : [30, -100], h2: act ? [30, -60] : [20, -52] }); if (act) brick(326, y - 1 + Math.min(0, Math.sin(now * 1.6)) * 3, 4);
        const sw = Math.sin(now * 1.5) * 1.6 * (1 - ramp(s, 1, 4)); if (act) limb([[312, y - 12], [312, 224]], '#fffaf0', 1.8); else limb([[311.5, 134], [311.5 + sw, 222]], '#fffaf0', 1.8); poly([[307 + (act ? 0 : sw), 220], [316 + (act ? 0 : sw), 220], [311.5 + (act ? 0 : sw), 232]], '#5a6274');
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
