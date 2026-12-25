// 《使徒行传》第 19 章「讲成故事」：十二个人、借来的讲堂、七个念咒的兄弟、一堆烧掉的书、敲银子的街，和喊了两个小时的剧场。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';

const bro = (cloth, shade, beard) => ({ ...FOLK.man, skin: '#a26a44', hair: '#1d1518', top: cloth, cloth, shade, sash: '#e0b060', beard: beard ? '#1d1518' : 0, turban: '#5c4a7f' });
const EXTRA = {
  ...ACTS_FOLK,
  demetrius: { ...ACTS_FOLK.silversmith, edge: '#dfe5ea', hair: '#3a2a22', beard: '#3a2a22' },
  smith2: { ...FOLK.servant, top: '#7d6a58', cloth: '#7d6a58', shade: '#5f4f40', sash: '#c9a26a', beard: '#241a1a' }, smith3: { ...FOLK.servant, skin: '#a56b45', hair: '#6a4a34', top: '#5f7a80', cloth: '#5f7a80', shade: '#475d62', sash: '#c25b3a' },
  sceva1: bro('#4f3f6f', '#3a2d54', 1), sceva2: bro('#6f3f5f', '#542d47', 0), sceva3: bro('#3f4f6f', '#2d3a54', 1), bare: { ...FOLK.sailor, cloth: '#d8c9a8' },
  tormented: { ...FOLK.servant, top: '#8a7f78', cloth: '#8a7f78', shade: '#6a605a', hair: '#1d1518', beard: '#1d1518' },
  gaius: { ...FOLK.man, hair: '#5a3a2a', beard: 0, top: '#6f9a8a', cloth: '#6f9a8a', shade: '#527568', sash: '#e9dcc0' },
  alexander: { ...FOLK.elder, hair: '#8a8078', beard: '#8a8078', top: '#5f6f9a', cloth: '#5f6f9a', shade: '#475476', wrap: '#e9e2d0', band: '#475476' },
  clerk: { ...FOLK.governor, hair: '#a89c90', beard: '#a89c90', top: '#f1ead8', sash: '#3f7f8f', edge: '#3f7f8f' },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b), k = cl(t); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k))).join(',')})`; };
const mod = (x, m) => ((x % m) + m) % m;

/** 希腊、罗马城里共用的东西 */
const greek = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, person } = S;
  /** 正在走：这个参数还没走到，就给走路的相位 */
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * 7 : null);
  const heading = (p, B, key, rest) => { const d = (B.p[key] ?? p[key]) - p[key]; return Math.abs(d) > 1.2 ? Math.sign(d) : rest; };
  const column = (x, y, h, w = 16, c = '#eadfca', d = '#c9b999') => { box(x - w / 2, y - h, w, h, c); box(x + w * 0.14, y - h, w * 0.36, h, d); for (const u of [-0.24, 0]) limb([[x + w * u, y - h + 4], [x + w * u, y - 4]], d, 1); box(x - w * 0.72, y - h - 6, w * 1.44, 7, c, 1); box(x - w * 0.72, y - 6, w * 1.44, 7, d, 1); };
  const temple = (x, y, k, c = '#efe4cd', d = '#cdbb98') => put(x, y, k, () => { for (let n = 0; n < 3; n++) box(-74 + n * 5, -5 - n * 5, 148 - n * 10, 5, n % 2 ? d : c); box(-54, -64, 108, 50, '#8f7c68'); box(-12, -56, 24, 42, '#5b4a44'); for (let n = 0; n < 6; n++) column(-55 + n * 22, -15, 50, 9, c, d); box(-64, -78, 128, 9, c); poly([[-68, -78], [0, -102], [68, -78]], d); poly([[-52, -80], [0, -98], [52, -80]], '#b8785a'); });
  /** 红瓦白墙的房子一排一排：y 地面，k 大小，t 夜色，lit 多少窗亮着 */
  const town = (y, k, t = 0, lit = 0, seed = 0, x0 = -1500, x1 = 1900) => { const w = 62 * k; for (let n = 0; n * w + x0 < x1; n++) { const i = (n * 7 + seed) % 180, x = x0 + n * w, h = (32 + RN[i] * 40) * k; box(x, y - h, w + 1, h + 30, mix(['#eedfc3', '#e0c9a4', '#f2e8d4', '#d8b98e'][i % 4], ['#2b3158', '#242a4e', '#323862'][i % 3], t)); poly([[x - 4 * k, y - h], [x + w / 2, y - h - (11 + RN[i + 9] * 9) * k], [x + w + 4 * k, y - h]], mix(i % 2 ? '#c8704c' : '#b8603f', i % 2 ? '#3d2f58' : '#352a50', t)); for (const u of [0.22, 0.6]) { const on = RN[i + (u > 0.5 ? 200 : 260)] < lit; box(x + w * u, y - h * 0.62, 9 * k, 12 * k, on ? '#ffcf82' : mix('#86604a', '#171a38', t), 1); if (on && k > 0.5) glow(x + w * u + 4 * k, y - h * 0.62 + 6 * k, 22 * k, 0.35); } } };
  /** 哥林多城后面的大石山 */
  const crag = (x, y, k, c = '#a98f7c', d = '#8b7466') => { poly([[x - 230 * k, y], [x - 150 * k, y - 62 * k], [x - 96 * k, y - 122 * k], [x - 58 * k, y - 128 * k], [x - 20 * k, y - 146 * k], [x + 44 * k, y - 138 * k], [x + 78 * k, y - 110 * k], [x + 130 * k, y - 60 * k], [x + 230 * k, y]], c); poly([[x + 6 * k, y], [x + 22 * k, y - 80 * k], [x - 4 * k, y - 142 * k], [x + 44 * k, y - 138 * k], [x + 78 * k, y - 110 * k], [x + 130 * k, y - 60 * k], [x + 230 * k, y]], d); for (let n = 0; n < 5; n++) box(x + (-20 + n * 13) * k, y - (149 - n * 1.6) * k, 8 * k, 7 * k, d); };
  /** 远处的小人：脚在 (x, y)，高约 62；up 举手 */
  const COAT = ['#c96f4c', '#4f8a8f', '#e2c27a', '#8a6a9f', '#7f9f6a', '#d8c9a8', '#a8503f', '#5f7fa8'];
  const mini = (x, y, k, i, face = 1, up = 0, dim = 0) => put(x, y, k, () => { const c = mix(COAT[mod(i, 8)], '#232849', dim), sk = mix(['#a56b45', '#94603d', '#b57c55'][mod(i, 3)], '#232849', dim), hr = mix(['#2a1c1a', '#4a3024', '#8a8078'][mod(i * 5, 3)], '#171a38', dim); limb([[-3, -2], [-3, -12]], sk, 3.4); limb([[4, -2], [4, -12]], sk, 3.4); poly([[-6, -46], [6, -46], [10, -6], [-9, -6]], c); limb([[-5, -44], [5, -44]], c, 5); limb([[4, -42], [lerp(8, 13, up), lerp(-30, -50, up)], [lerp(9, 11, up), lerp(-22, -64, up)]], sk, 3.6); oval(0, -55, 6, 7, hr); oval(1.6, -54, 5, 6, sk); }, 0, face);
  const stool = (x, y, h = 22) => { for (const u of [-11, 9]) limb([[x + u, y], [x + u * 0.8, y - h]], '#6b4530', 4); box(x - 16, y - h - 3, 31, 6, '#9a6a44', 2); };
  /** 卷起来的帐棚布 */
  const roll = (x, y, w, r, c = '#b08a5c', d = '#8a6440') => { box(x - w / 2, y - r * 2, w, r * 2, c, r * 0.6); for (const u of [-0.28, 0.24]) box(x + w * u - 2, y - r * 2, 4, r * 2, d); oval(x + w / 2 - 2, y - r, r * 0.6, r, d); oval(x + w / 2 - 2, y - r, r * 0.3, r * 0.5, c); };
  const loaf = (x, y, k = 1) => { oval(x, y - 4 * k, 12 * k, 5.4 * k, '#c98a48'); oval(x - 1.5 * k, y - 5.4 * k, 9 * k, 3.2 * k, '#e0aa66'); for (const u of [-5, 0, 5]) limb([[x + (u - 1) * k, y - 7 * k], [x + (u + 1) * k, y - 3.6 * k]], '#a86c34', 1.1 * k); };
  /** 摊开的书卷，中点 (x, y) */
  const scroll = (x, y, k = 1, w = 34) => put(x, y, k, () => { box(-w / 2, -9, w, 18, '#f3e6c4'); for (let n = 0; n < 4; n++) limb([[-w / 2 + 5, -5 + n * 3.4], [w / 2 - 5 - (n % 2) * 6, -5 + n * 3.4]], '#a8906a', 0.8); for (const u of [-w / 2, w / 2]) { box(u - 2.6, -12, 5.2, 24, '#e2cd9c', 2); limb([[u, -15], [u, 15]], '#7a5236', 1.8); } });
  /** 背着的小包袱，挂在手杖头上 */
  const pack = (x, y, f = 1) => { limb([[x + 16 * f, y + 20], [x - 22 * f, y - 10]], '#7a5236', 3); oval(x - 24 * f, y, 11, 13, '#c9a878'); poly([[x - 30 * f, y - 10], [x - 18 * f, y - 10], [x - 24 * f, y - 3]], '#a68555'); };
  const veil = (c, a) => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3600, 2200); };
  const paving = (y, c, d) => { S.flat(y, c); for (let n = -14; n < 24; n++) limb([[n * 70 - (n - 3) * 6, y + 2], [n * 70 + (n - 3) * 60, y + 260]], d, 1.6); for (const h of [14, 36, 70, 120]) limb([[-1500, y + h], [1900, y + h]], d, 1.4); };
  return { ...S, go, heading, column, temple, town, crag, mini, stool, roll, loaf, scroll, pack, veil, paving, mix };
};
const DAYC = { cx: 200, cy: 140, z: 1 };
const THEA = { ...DAYC, roar: 0, sun: 0, empty: 0, ax: 520, clx: 560, hush: 0, tell: 0, held: 1, mix: 0 };
const START = {
  arrive: { ...DAYC, px: -30 },
  twelve: { ...DAYC, talk: 0, look: 0, tell: 0 },
  pool: { ...DAYC, dip: 0, hand: 0, on: 0 },
  synfar: { ...DAYC, px: 200, tell: 1, up: 0, rage: 0, shake: 0, off: 0 },
  hall: { ...DAYC, full: 0.25, tell: 0, days: 0 },
  spread: { ...DAYC, on: 0 },
  sick: { ...DAYC, cloth: 0, rise: 0 },
  boys: { ...DAYC, walk: 0 },
  dark: { ...DAYC, near: 0, chant: 0, head: 0, leap: 0 },
  flee: { ...DAYC, run: 0 },
  confess: { ...DAYC, open: 0 },
  fire: { ...DAYC, bring: 0, h: 0, more: 0, count: 0, day: 0 },
  forge: { ...DAYC, work: 1, tell: 0, hands: 0, shout: 0, dx: 200 },
  march: { ...DAYC, go: 0, take: 0 },
  door: { ...DAYC, px: 150, hold: 0, run: 0 },
  doorlate: { ...DAYC, px: 280, hold: 0, run: 1 },
  theatre: THEA, theatre2: { ...THEA, roar: 1, sun: 1, hush: 0 },
  out: { ...DAYC, open: 0 },
};
export const BEATS = chain(START, [
  ['保罗从山里下来', 'arrive', 7, { px: 96, cx: 180, z: 0.95 }],
  ['老远就看得见', 'arrive', 6, { px: 120, cx: 276, cy: 112, z: 1.7 }],
  ['他先遇见的是几个信的人', 'twelve', 6, { cx: 200, cy: 144, z: 1.02 }],
  ['领受了圣灵没有', 'twelve', 6, { cx: 214, cy: 166, z: 1.8, tell: 1 }],
  ['几个人都摇头', 'twelve', 6, { cx: 296, cy: 176, z: 1.9, look: 1, tell: 0 }],
  ['约翰施的是', 'twelve', 6, { cx: 180, cy: 160, z: 1.35, tell: 1, look: 0 }],
  ['他们就下到水里', 'pool', 8, { cx: 200, cy: 146, z: 1.2, hand: 1, on: 1 }],
  ['保罗又进了会堂', 'synfar', 6, { cx: 200, cy: 146, z: 1.05 }],
  ['有些人越听，脸越硬', 'synfar', 6, { cx: 300, cy: 164, z: 1.5, tell: 0.4, up: 1, rage: 1 }],
  ['保罗没有跟他们吵', 'synfar', 6, { cx: 120, cy: 146, z: 1.1, px: -60, tell: 0 }],
  ['一个叫推喇奴的人', 'hall', 7, { cx: 200, cy: 140, z: 0.92, tell: 1, full: 0.35 }],
  ['谁都可以进来坐下', 'hall', 8, { cx: 250, cy: 156, z: 1.3, full: 1, days: 1 }],
  ['听过的人回家', 'spread', 8, { on: 1, z: 0.95 }],
  ['还有不寻常的事', 'sick', 8, { cx: 206, cy: 160, z: 1.4, cloth: 1, rise: 1 }],
  ['有七个兄弟', 'boys', 7, { cx: 220, cy: 150, z: 1.15, walk: 1 }],
  ['屋里很暗，坐着一个', 'dark', 7, { cx: 200, cy: 150, z: 1.1, near: 1, chant: 1 }],
  ['那个人慢慢坐直了', 'dark', 6, { cx: 216, cy: 176, z: 2.2, chant: 0, head: 1 }],
  ['七个人都答不上来', 'dark', 5, { cx: 116, cy: 160, z: 1.7 }],
  ['那人扑了过来', 'flee', 7, { cx: 190, cy: 150, z: 1.15, run: 1 }],
  ['许多人来找保罗', 'confess', 6, { cx: 214, cy: 160, z: 1.5 }],
  ['他们家里还藏着法术书', 'confess', 6, { cx: 338, cy: 188, z: 1.9, open: 1 }],
  ['一个人把书卷抱到空地上', 'fire', 6, { cx: 186, cy: 164, z: 1.4, bring: 1, h: 0.3 }],
  ['火越堆越高', 'fire', 7, { cx: 200, cy: 140, z: 0.95, more: 1, h: 1 }],
  ['有人算了算', 'fire', 6, { cx: 312, cy: 172, z: 1.9, count: 1 }],
  ['保罗站在火边', 'fire', 7, { cx: 92, cy: 156, z: 1.6, count: 0, h: 0.6 }],
  ['有一条敲银子的街', 'forge', 6, { cx: 200, cy: 146, z: 0.98 }],
  ['打成一座座小庙', 'forge', 6, { cx: 298, cy: 104, z: 2.4 }],
  ['把所有的工匠叫到一起', 'forge', 6, { cx: 200, cy: 158, z: 1.45, tell: 1 }],
  ['锤子都停了', 'forge', 5, { cx: 116, cy: 190, z: 2.3, work: 0, tell: 0.3 }],
  ['架子上还摆着一排', 'forge', 6, { cx: 286, cy: 170, z: 1.9, hands: 1 }],
  ['他先说了生意', 'forge', 6, { cx: 214, cy: 146, z: 1.6, hands: 0, tell: 1 }],
  ['有人把锤子往桌上一砸', 'forge', 6, { cx: 200, cy: 150, z: 1.15, shout: 1 }],
  ['喊声拐出了那条街', 'march', 6, { cx: 200, cy: 146, z: 1, go: 0.5 }],
  ['他们抓住了保罗的两个旅伴', 'march', 7, { cx: 226, cy: 162, z: 1.6, go: 1, take: 1 }],
  ['站起来就往外走', 'door', 6, { cx: 220, cy: 150, z: 1.2, px: 262 }],
  ['门口的人一把拉住了他', 'door', 6, { cx: 262, cy: 160, z: 1.9, px: 280, hold: 1 }],
  ['也派人跑来传话', 'door', 6, { cx: 316, cy: 152, z: 1.4, run: 1 }],
  ['保罗站在门里', 'doorlate', 6, { cx: 290, cy: 146, z: 1.7 }],
  ['有喊这个的', 'theatre', 7, { cx: 200, cy: 128, z: 0.82, roar: 0.6, mix: 1 }],
  ['有人问旁边的人', 'theatre', 6, { cx: 96, cy: 108, z: 2.2, roar: 0.35 }],
  ['推出一个人来', 'theatre', 6, { cx: 236, cy: 186, z: 1.7, ax: 262, roar: 0.2, mix: 0 }],
  ['全场又喊了起来', 'theatre', 7, { cx: 200, cy: 132, z: 0.86, roar: 1 }],
  ['大约两个小时', 'theatre', 8, { cx: 200, cy: 116, z: 1.15, sun: 1 }],
  ['等他们的嗓子哑了', 'theatre2', 7, { cx: 260, cy: 166, z: 1.35, clx: 300, roar: 0, hush: 1 }],
  ['他指了指那两个', 'theatre2', 6, { cx: 214, cy: 184, z: 1.6, tell: 1 }],
  ['然后他说了一句最要紧的', 'theatre2', 6, { cx: 300, cy: 172, z: 2.4, tell: 0.4 }],
  ['上面几排的人先站起来', 'theatre2', 7, { cx: 200, cy: 116, z: 1.05, tell: 0, empty: 0.55 }],
  ['石头座位全空了', 'theatre2', 7, { cx: 190, cy: 142, z: 0.9, empty: 1, held: 0, clx: 560 }],
  ['保罗的门开了', 'out', 7, { cx: 206, cy: 150, z: 1.25, open: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = greek(K), { poly, limb, box, oval, glow, fade, put, lens, person, flat, go, heading, column, temple, town, mini, stool, loaf, scroll, pack, veil, paving } = S;
  const speak = (now, t, o = 0) => [lerp(8, 30, t), lerp(-40, -60 + Math.sin(now * 2.2 + o) * 5, t)];
  /** 会堂里面。up 右边的人站起来，rage 伸手骂，shake 抖衣服，off 走出去 */
  const syn = ({ now, p, B, s }, kind) => {
    const v = S.cam(p, now), far = kind !== 'cor', w0 = far ? '#c9b8c0' : '#dccaa4', w1 = far ? '#b09fae' : '#c9b38a';
    S.wash([w1, w0, w0]);
    lens(v, 0.8, () => { box(-1500, 30, 3400, 10, w1); for (let n = -7; n < 10; n++) { const x = n * 104 + 44; box(x - 13, 52, 26, 38, '#8f7c68', 13); box(x - 10, 55, 20, 34, '#cfeaf0', 10); } for (let n = -6; n < 9; n++) column(n * 104 - 8, 218, 176, 18, far ? '#eadfe4' : '#f0e4c8', far ? '#c8b8c4' : '#d3bf98'); poly([[140, 60], [172, 60], [250, 250], [150, 250]], 'rgba(255,246,210,.22)'); poly([[244, 60], [276, 60], [360, 250], [262, 250]], 'rgba(255,246,210,.16)');
      box(170, 128, 60, 90, '#7a5236', 3); box(175, 134, 50, 84, far ? '#4f6f9f' : '#8c3f4a'); limb([[200, 134], [200, 218]], '#f0c46a', 2); });
    lens(v, 1, () => {
      flat(216, far ? '#b8a088' : '#c4a578'); for (let n = -12; n < 20; n++) limb([[n * 64, 217], [n * 64 + (n - 3) * 30, 340]], far ? '#a58d76' : '#b09064', 1.4);
      for (const e of [-1, 1]) { box(e < 0 ? -1400 : 286, 196, 1514, 12, '#a98c68'); box(e < 0 ? -1400 : 280, 226, 1526, 14, '#c0a37c'); box(e < 0 ? -1400 : 280, 238, 1526, 10, '#927656'); }
      const ap = kind === 'ap', gone = p.gone ?? 0, up = p.up ?? 0;
      const L = ap ? [['aquila', 88], ['priscilla', 46], ['man', -6], ['elder', -54]] : [['elder', 88], ['man2', 40], ['man', -10], ['brother', -60]];
      const Rr = [['man', 312], ['elder', 360], ['brother2', 406], ['man2', 452]];
      for (const [x, i] of [[-30, 1], [20, 4], [70, 6], [318, 3], [366, 0], [420, 5]]) if (gone < 0.4) mini(x, 222, 0.8, i, x < 200 ? 1 : -1);
      const guest = (w, x, i, f) => { const nodd = Math.sin(now * 2 + i * 2) * 0.1, ang = p.rage > 0.3 && f < 0; person(w, x + (ang ? -10 : 0) * p.rage, 246, { face: f, sit: f < 0 ? 1 - up : kind === 'far' ? 1 - up * (i % 2) : 1, seat: 24, h1: ang ? [lerp(17, 34, p.rage), lerp(-40, -72 + Math.sin(now * 6 + i) * 5, p.rage)] : up > 0.4 && kind === 'far' ? [26, -50] : undefined, nod: i % 2 ? nodd : -0.04 }); };
      if (ap) {
        if (gone < 0.35) { fade(1 - gone * 3, () => { for (const i of [2, 3]) person(L[i][0], L[i][1], 246, { sit: 1, seat: 24 }); Rr.forEach(([w, x], i) => person(w, x, 246, { face: -1, sit: 1, seat: 24, nod: -0.05 })); }); }
        const wx = gone * 42; person('priscilla', 46 + wx * 1.45, 248, { sit: 1 - ramp(gone, 0, 0.4), seat: 24, step: gone > 0.05 && gone < 0.95 ? now * 7 : null, nod: 0.05 * p.glance, h1: gone > 0.8 ? [26, -48] : undefined }); person('aquila', 88 + wx, 244, { face: p.glance > 0.35 ? -1 : 1, sit: 1 - ramp(gone, 0, 0.4), seat: 24, step: gone > 0.05 && gone < 0.95 ? now * 7 : null, nod: 0.05 });
      } else { L.forEach(([w, x], i) => guest(w, x, i, 1)); Rr.forEach(([w, x], i) => guest(w, x, i, -1)); }
      const t = p.tell, wv = Math.sin(now * 2.3) * 5, sh = p.shake ?? 0, jig = sh > 0.5 ? Math.sin(now * 13) * 5 * (s < 4 ? 1 : 0) : 0, off = heading(p, B, 'px', ap && gone > 0.3 ? -1 : kind === 'far' ? 1 : (p.up ?? 0) > 0.3 || t > 0.1 ? 1 : -1);
      const hs = sh > 0.05 ? [[lerp(8, 22, sh), lerp(-40, -34 + jig, sh)], [lerp(0, 16, sh), lerp(-40, -30 - jig, sh)]] : t > 0.05 ? [[lerp(8, 30, t), lerp(-40, -60 + wv, t)], [lerp(4, 18, t), lerp(-40, -46 - wv * 0.5, t)]] : [undefined, undefined];
      person(ap ? 'apollos' : 'paul', p.px, 250, { k: 1.06, face: off, step: go(p, B, 'px', now), h1: hs[0], h2: hs[1], nod: 0.22 * sh + (kind === 'far' && up > 0.5 ? Math.sin(now * 3) * 0.08 : 0), lean: 0.06 * sh });
      if (sh > 0.05) { const f = off; poly([[p.px + 4 * f, 214], [p.px + 23 * f, 213 + jig], [p.px + 27 * f, 232 + jig * 1.4], [p.px + 9 * f, 240]], '#8f6a3f'); limb([[p.px + 27 * f, 232 + jig * 1.4], [p.px + 9 * f, 240]], '#e8cf9a', 1.8); for (let n = 0; n < 34; n++) { const u = mod(now * 0.16 + RN[n], 1); oval(p.px + (RN[n + 40] - 0.3) * 70 * f, 200 + u * 54, 1.1 + RN[n + 80], 1 + RN[n + 80], `rgba(255,240,200,${0.75 * sh * (1 - u)})`); } }
      if (ap && gone < 0.5) { box(222, 196, 40, 5, '#7a5236'); limb([[242, 200], [242, 250]], '#7a5236', 5); limb([[228, 252], [256, 252]], '#7a5236', 4); scroll(242, 188, 0.9, 32); }
    });
  };

  const ephesus = (v, now, time = 'day', t = 0) => { S.sky(time, v, now, { hills: null, sun: time === 'day' ? [70, 20, 15] : time === 'dusk' ? [330, 110, 16] : [330, 20, 12] }); lens(v, 0.3, () => { S.ridge(206, 40, S.mix('#9fb0a4', '#33385f', t), 0.011, 2); }); lens(v, 0.5, () => town(214, 0.62, t, t > 0.5 ? 0.3 : 0, 61)); };
  /** 卷着的书卷 */
  const book = (x, y, r, c = '#ecdcb4') => put(x, y, 1, () => { box(-15, -4, 30, 8, c, 3); for (const u of [-15, 15]) limb([[u - 3, 0], [u + 3, 0]], '#7a5236', 3); limb([[0, -4], [0, 4]], '#a8433a', 2.4); }, r);
  /** 银子做的小庙，里面一个小像 */
  const shrine = (x, y, k = 1, now = 0) => put(x, y, k, () => { box(-15, -4, 30, 4, '#b9c2cb'); box(-13, -7, 26, 3, '#e8edf1'); box(-11, -27, 22, 20, '#79838e'); oval(0, -21, 3, 3.4, '#f4f7f9'); poly([[-4, -18], [4, -18], [5.4, -7], [-5.4, -7]], '#f4f7f9'); for (const u of [-11, 11]) { box(u - 1.8, -27, 3.6, 20, '#e8edf1'); } box(-14, -30, 28, 3.4, '#cfd7de'); poly([[-15, -30], [0, -39], [15, -30]], '#e8edf1'); const u = mod(now * 0.4 + x * 0.013, 3); if (u < 1) oval(9, -34, 2.4 * Math.sin(u * 3.14), 2.4 * Math.sin(u * 3.14), '#ffffff'); });
  const hammer = (x, y, r) => put(x, y, 1, () => { limb([[0, 0], [0, -20]], '#8a5a34', 3); box(-8, -27, 16, 8, '#5f6872', 2); }, r);
  const forge = ({ now, p, s }) => {
    const v = S.cam(p, now); S.wash(['#54404a', '#7f5a50', '#96685a']);
    lens(v, 0.9, () => { box(-1500, 30, 3400, 9, '#3f2f38'); for (let n = -8; n < 14; n++) box(n * 96, 18, 14, 12, '#3f2f38'); for (let n = 0; n < 24; n++) box(-380 + RN[n] * 1100, 52 + RN[n + 30] * 120, 18, 2.6, 'rgba(60,40,44,.3)', 1);
      box(-1500, 182, 3400, 60, '#6f4c48');
      // 炉子
      poly([[-6, 222], [2, 130], [16, 118], [16, 0], [40, 0], [40, 118], [56, 130], [64, 222]], '#5a4248'); oval(29, 184, 21, 20, '#2a1a20'); S.blaze(29, 200, 28, 24 + Math.sin(now * 3) * 3, now); glow(29, 186, 150, 0.4, '255,150,80');
      box(236, 104, 134, 6, '#4a3030'); box(236, 150, 134, 6, '#4a3030'); for (let n = 0; n < 4; n++) { shrine(256 + n * 31, 104, 0.82, now); shrine(254 + n * 32, 150, 0.7, now + 1); }
      box(420, 70, 70, 156, '#3f2f38'); box(427, 78, 56, 148, '#bfdcd6'); });
    lens(v, 1, () => {
      flat(222, '#5c4040'); for (let n = -10; n < 20; n++) limb([[n * 60, 223], [n * 60 + (n - 3) * 26, 330]], '#4c3436', 1.6);
      const wk = p.work, sh = p.shout, hit = (o) => Math.max(0, Math.sin(now * 5 + o)) * wk;
      const W = [['smith2', 84, 238, 1, 0], ['smith3', 336, 238, -1, 1.4], ['man2', 384, 246, -1, 2.6], ['smith2', 30, 250, 1, 3.6]];
      // 背后的工匠
      if (p.tell > 0.05 || !p.work) for (const [x, i] of [[-20, 1], [128, 4], [270, 6], [410, 3]]) mini(x, 226, 1.15, i, x < 200 ? 1 : -1, sh * (0.6 + 0.4 * Math.sin(now * 7 + i)));
      W.forEach(([w, x, y, f, o], i) => { const h = hit(o), hd = p.hands; const h1 = sh > 0.1 ? [lerp(24, 22, sh), lerp(-50, -96 + Math.sin(now * 7 + i) * 8, sh)] : hd > 0.05 ? [lerp(22, 24, hd), lerp(-46, -56, hd)] : [25, -48 - h * 26]; person(w, x, y, { face: f, h1, h2: hd > 0.05 ? [18, -50] : [18, -46], nod: 0.2 * wk + 0.42 * hd - 0.1 * sh, lean: 0.08 * wk }); if (hd < 0.3) hammer(x + h1[0] * f, y + h1[1] + 2, f * (sh > 0.1 ? 0.3 : 1.1 - h * 0.9)); });
      for (const [x, y] of [[126, 240], [294, 240]]) { box(x - 25, y - 38, 50, 7, '#8a5f3f', 2); for (const u of [-19, 19]) limb([[x + u, y - 31], [x + u, y]], '#6b4530', 5); shrine(x, y - 38, 0.7, now); if (hd0(p) && wk > 0.5) for (let n = 0; n < 4; n++) { const u = mod(now * 1.6 + n / 4 + x, 1); oval(x + (n - 1.5) * 12 * u, y - 46 - u * 16, 1.2, 1.2, `rgba(255,240,200,${1 - u})`); } }
      person('demetrius', p.dx, 244, { k: 1.06, face: p.tell > 0.9 && Math.sin(now * 0.7) > 0 ? -1 : 1, h1: sh > 0.1 ? [20, -98 + Math.sin(now * 7) * 6] : speak(now, p.tell), h2: [lerp(4, 18, p.tell), lerp(-40, -48, p.tell)], nod: -0.05 });
    });
  };
  const hd0 = (p) => p.hands < 0.2;

  // 剧场的座位：一层一层，先算好每个人坐哪
  const SEATS = (() => { const out = []; for (let t = 0; t < 10; t++) { const r = 128 + t * 22, n = Math.floor((Math.PI * r) / 12); for (let i = 0; i < n; i++) { const a = Math.PI + ((i + 0.5 + (t % 2) * 0.3) / n) * Math.PI, st = Math.abs(((a - Math.PI) / Math.PI) * 6 - Math.round(((a - Math.PI) / Math.PI) * 6)); if (st < 0.055 || (a > Math.PI * 2 - 0.05)) continue; const k = out.length; out.push([200 + Math.cos(a) * r, 232 + Math.sin(a) * r * 0.66, t, RN[k % 600], Math.cos(a) < 0 ? 1 : -1]); } } return out; })();
  const TINT = ['#c96f4c', '#4f8a8f', '#e2c27a', '#8a6a9f', '#7f9f6a', '#efe4cd'];
  const theatre = ({ now, p, B }) => {
    const v = S.cam(p, now), dusk = ramp(p.empty, 0.4, 1); S.sky(p.empty > 0.4 || B.p.empty === 1 ? 'dusk' : 'day', v, now, { hills: null, sun: [lerp(40, 350, p.sun), lerp(24, -4, Math.sin(p.sun * 3.14)) + 40 * dusk, 15] }); lens(v, 0.5, () => { S.ridge(150, 50, '#93a48c', 0.008, 2); }); lens(v, 0.7, () => { town(214, 0.62, 0, 0, 61); });
    lens(v, 1, () => {
      flat(226, '#d6c29a');
      const arc = (r, c) => { g.beginPath(); g.ellipse(200, 232, r, r * 0.66, 0, Math.PI, Math.PI * 2); g.closePath(); g.fillStyle = c; g.fill(); };
      arc(356, '#a89878'); for (let t = 9; t >= 0; t--) { arc(143 + t * 22, t % 2 ? '#e9ddc2' : '#e2d4b4'); arc(136 + t * 22, '#cdbd9a'); } arc(118, '#f0e6cf'); arc(112, '#dccba4');
      for (let i = 0; i <= 6; i++) { const a = Math.PI + (i / 6) * Math.PI; limb([[200 + Math.cos(a) * 122, 232 + Math.sin(a) * 122 * 0.66], [200 + Math.cos(a) * 346, 232 + Math.sin(a) * 346 * 0.66]], '#bcab88', 4); }
      // 座位上的人：同一种颜色一笔画完
      const E = p.empty, rr = p.roar;
      const spot = ([x, y, t, q, f], i) => { const gone = ramp(E, (9 - t) * 0.06 + q * 0.3, (9 - t) * 0.06 + q * 0.3 + 0.12); if (gone >= 1) return null; const j = rr * Math.abs(Math.sin(now * (p.mix > 0.5 ? 3 + q * 4 : 5) + (p.mix > 0.5 ? q * 20 : 0))) * 3; return [x + gone * f * -14, y - 3 - j - gone * 10, q, f, i]; };
      const here = SEATS.map(spot).filter(Boolean); const wide = p.z < 1.9;
      TINT.forEach((c, n) => { g.beginPath(); for (const [x, y, q, , i] of here) if (i % 6 === n) g.rect(x - 3.4, y - 7, 6.8, 9); g.fillStyle = c; g.fill(); });
      g.beginPath(); for (const [x, y] of here) { g.moveTo(x + 2.8, y - 10); g.arc(x, y - 10, 2.8, 0, 6.29); } g.fillStyle = '#9a6442'; g.fill();
      g.beginPath(); for (const [x, y, q] of here) { g.moveTo(x + 2.9, y - 11); g.arc(x, y - 11, 2.9, Math.PI, 6.29); } g.fillStyle = '#33241f'; g.fill();
      if (rr > 0.05) { g.beginPath(); for (const [x, y, q, f] of here) if (q < rr) { const h = 5 + 6 * rr * Math.abs(Math.sin(now * 5 + (p.mix > 0.5 ? q * 20 : 0))); g.moveTo(x + 3 * f, y - 5); g.lineTo(x + 5 * f, y - 5 - h); } g.strokeStyle = '#9a6442'; g.lineWidth = 1.8; g.lineCap = 'round'; g.stroke(); }
      veil('226,210,178', 0.62 * ramp(p.z, 1.15, 1.7) * (1 - E));
      if (!wide && E < 0.1) { const q = ramp(p.z, 1.6, 2.2); for (const [x, y, f, o] of [[74, 106, 1, 0], [118, 106, -1, 1.5]]) fade(q, () => put(x, y + 34, 0.7, () => person(o ? 'man2' : 'man', 0, 0, { face: f, h1: [28, -56 + Math.sin(now * 3 + o) * 8], h2: [20, -40], nod: Math.sin(now * 2.4 + o) * 0.08 }))); }
      // 台前
      box(-1500, 246, 3400, 200, '#c9b58c'); for (let n = -10; n < 20; n++) limb([[n * 62, 247], [n * 62 + (n - 3) * 26, 340]], '#b5a078', 1.4); for (const x of [-60, 460]) { column(x, 252, 130, 18); box(x - 18, 114, 36, 8, '#eadfca'); }
      const free = p.held < 0.5; person('gaius', 146, 256, { face: 1, nod: free ? -0.1 : 0.16, h1: free ? undefined : [10, -46] }); person('aristarchus', 188, 260, { face: free ? -1 : 1, nod: free ? 0 : 0.1, h1: free ? [28, -58] : [12, -44] });
      { const q = (1 - p.held) * 420, w = p.held < 0.98 ? now * 7 : null, hh = w === null ? { h1: [34, -62], h2: [28, -54] } : {}; if (q < 410) { person('smith2', 112 - q, 258, { face: w === null ? 1 : -1, step: w, ...hh }); person('smith3', 222 + q, 264, { face: w === null ? -1 : 1, step: w, ...hh }); } }
      if (p.ax < 500) { person('alexander', p.ax, 262, { face: heading(p, B, 'ax', -1), step: go(p, B, 'ax', now), h1: rr > 0.7 ? [20, -46] : [26, -84 + Math.sin(now * 5) * 8] }); person('man', p.ax + 46, 264, { face: -1, step: go(p, B, 'ax', now), h1: [30, -60] }); }
      if (p.clx < 540) { person('clerk', p.clx, 260, { k: 1.05, face: heading(p, B, 'clx', -1), step: go(p, B, 'clx', now), h1: p.tell > 0.05 ? [lerp(8, 34, p.tell), lerp(-40, -60 + Math.sin(now * 1.8) * 3, p.tell)] : p.hush > 0.3 ? [26, -80] : undefined, h2: [12, -44] }); scroll(p.clx - 10, 218, 0.55); }
      if (dusk > 0) veil('40,20,60', 0.2 * dusk);
    });
  };
  /** 屋里往外的门：hold 门徒拉住他，run 传话的人跑来 */
  const door = ({ now, p, B }, late) => {
    const v = S.cam(p, now); S.wash(['#8a6858', '#b08a70', '#c09a7c']);
    lens(v, 0.95, () => { box(-1500, 34, 3400, 8, '#6b4a3c'); box(-1500, 184, 3400, 50, '#96705a'); box(70, 80, 52, 48, '#6b4a3c', 3); box(75, 85, 42, 38, '#a9d3dc'); box(20, 190, 100, 8, '#7a5236'); S.jar(40, 190, 0.7); S.loaf(80, 190, 1);
      box(300, 66, 92, 164, '#6b4a3c'); box(308, 74, 76, 156, '#b9dcdc'); g.save(); g.beginPath(); g.rect(308, 74, 76, 156); g.clip(); town(196, 0.5, 0, 0, 61, 280, 420); box(290, 194, 120, 60, '#dcc8a2'); g.restore(); poly([[308, 74], [292, 66], [292, 240], [308, 230]], '#8a5c3c'); });
    lens(v, 1, () => { flat(228, '#a07a5e'); for (let n = -10; n < 20; n++) limb([[n * 60, 229], [n * 60 + (n - 3) * 26, 330]], '#8b6850', 1.6); poly([[308, 230], [384, 230], [420, 330], [270, 330]], 'rgba(255,244,210,.25)');
      if (p.run > 0 && !late) { const x = lerp(520, 356, p.run); person('servant', x, 240, { face: -1, step: p.run < 0.97 ? now * 9 : null, lean: 0.12, h1: [28, -58 + Math.sin(now * 3) * 4] }); if (p.run > 0.4 && !late) person('man2', x + 48, 244, { face: -1, step: p.run < 0.97 ? now * 8 : null, h1: [24, -54] }); }
      person('woman2', 60, 242, { h1: [16, -48] });
      const st = go(p, B, 'px', now); person('paul', p.px, 242, { k: 1.04, step: st, lean: late ? 0 : 0.12, nod: late ? 0.14 : 0, h1: late ? [36, -64] : [32, -58] });
      const x1 = lerp(120, p.px - 36, p.hold), x2 = lerp(396, p.px + 42, p.hold); if (!late) { person('timothy', x1, 246, { step: p.hold > 0.03 && p.hold < 0.95 ? now * 8 : null, h1: [lerp(10, 36, p.hold), lerp(-42, -60, p.hold)], h2: [lerp(4, 30, p.hold), lerp(-42, -50, p.hold)], lean: -0.1 * p.hold }); person('aquila', p.hold > 0.02 ? x2 : 176, 248, { face: -1, h1: [lerp(16, 38, p.hold), -62], h2: [lerp(12, 34, p.hold), -50] }); } else { person('timothy', 196, 246, { nod: 0.1 }); person('aquila', 150, 248, {}); }
      if (late) for (let n = 0; n < 4; n++) { const u = mod(now * 0.22 + n / 4, 1); mini(312 + u * 66, 226, 0.42, n, 1, 0.5 + 0.5 * Math.sin(now * 6 + n)); }
    });
  };
  return {
    arrive({ now, p, B }) {
      const v = S.cam(p, now); S.sky('day', v, now, { hills: null, sun: [70, 16, 15] }); lens(v, 0.3, () => { box(-1600, 150, 3600, 300, '#5f9db4'); S.ridge(176, 26, '#8fa596', 0.012, 5); }); lens(v, 0.55, () => { town(196, 0.5, 0, 0, 61, -1500, 1900); town(214, 0.62, 0, 0, 23, -1500, 230); oval(300, 214, 150, 12, '#8fae7a'); temple(292, 210, 1.32); });
      lens(v, 1, () => { const q = [[-1500, 1000]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 232 + 12 * Math.sin((x - 20) * 0.007)]); q.push([1900, 1000]); poly(q, '#b5986c'); const gy = (x) => 232 + 12 * Math.sin((x - 20) * 0.007); poly([[-300, 262], [120, 262], [230, 246], [210, 262], [160, 300], [-300, 300]], '#cbb084'); for (let n = -6; n < 12; n++) S.bush(n * 91 + 10, gy(n * 91) + 6, 0.55, '#7f9a62'); S.tree(6, 238, 1.1, '#6f8f64', '#5d7a55'); for (const [x, i] of [[330, 2], [352, 5], [250, 0]]) mini(x, 250, 0.8, i, -1); person('paul', p.px, gy(p.px) + 14, { step: go(p, B, 'px', now), h1: [20, -52], nod: -0.05 }); pack(p.px - 4, gy(p.px) - 52); limb([[p.px + 20, gy(p.px) - 62], [p.px + 23, gy(p.px) + 14]], '#8a5a34', 3); });
    },
    /** 树下十二个人 */
    twelve({ now, p }) {
      const v = S.cam(p, now); ephesus(v, now); lens(v, 1, () => { paving(220, '#dcc8a2', '#c8b187'); S.tree(306, 226, 1.9, '#6f9a6a', '#587f58'); oval(300, 262, 190, 20, 'rgba(90,80,50,.16)');
        [[250, 0], [282, 3], [314, 5], [348, 1], [60, 2], [92, 6]].forEach(([x, i]) => mini(x, 230, 1, i, x > 200 ? -1 : 1, 0));
        [['man', 246, 246, 0], ['man2', 292, 250, 1], ['brother', 340, 246, 2], ['elder', 384, 252, 3], ['brother2', 26, 246, 4], ['servant', 74, 252, 5]].forEach(([w, x, y, i]) => { stool(x, y, 18); const lk = p.look > 0.4 && i % 2; person(w, x, y, { face: x < 150 ? 1 : lk ? 1 : -1, sit: 1, seat: 22, nod: p.look * 0.08 * Math.sin(now * 2 + i), h1: i === 1 && p.look > 0.4 ? [28, -46] : undefined }); });
        stool(160, 250, 18); person('paul', 160, 250, { sit: 1, seat: 22, h1: [lerp(20, 32, p.tell), lerp(-32, -52 + Math.sin(now * 2) * 5, p.tell)], lean: 0.08 }); });
    },
    /** 水边：保罗把手按在他们头上，光落下来 */
    pool({ now, p }) {
      const v = S.cam(p, now); S.sky('dusk', v, now, { sun: [330, 118, 15], hills: ['#7f6a92', '#6a5a80'], y: 190 }); lens(v, 0.6, () => { for (let n = -5; n < 11; n++) S.tree(n * 74, 208, 0.5, '#4f6a64', '#425a56'); });
      lens(v, 1, () => { flat(206, '#8f8a68'); for (let n = 0; n < 7; n++) mini(228 + n * 26, 224, 0.95, n, -1, 0, 0.2); S.above(246, 230, 0.9 * p.on, now); box(-1500, 222, 3400, 300, '#4f86a0'); for (let n = 0; n < 16; n++) { const x = -200 + n * 56, w = 10 + Math.sin(now * 1.5 + n) * 5; limb([[x, 232 + (n % 4) * 14], [x + w + 12, 232 + (n % 4) * 14]], 'rgba(230,236,230,.45)', 1.8); }
        const M = [['man', 214, 270], ['man2', 258, 262], ['brother', 300, 272], ['servant', 342, 264], ['elder', 384, 274]]; M.forEach(([w, x, y], i) => person(w, x, y, { face: -1, nod: lerp(0.3, -0.12, ramp(p.on, i * 0.15, i * 0.15 + 0.3)), h1: [lerp(12, 20, p.on), lerp(-48, -70, ramp(p.on, i * 0.15, i * 0.15 + 0.3))], h2: [lerp(8, 14, p.on), lerp(-48, -66, p.on)], rim: 0.4 * p.on, rimC: '255,232,180' })); person('paul', 166, 268, { k: 1.04, h1: [lerp(10, 36, p.hand), lerp(-44, -92, p.hand)], h2: [20, -56] });
        box(-1500, 244, 3400, 300, 'rgba(70,128,154,.93)'); for (const [, x] of [...M, [0, 166]]) { g.beginPath(); g.ellipse(x, 245, 19 + Math.sin(now * 2 + x) * 2, 3.4, 0, 0, 6.29); g.strokeStyle = 'rgba(236,244,240,.75)'; g.lineWidth = 1.6; g.stroke(); } for (let n = 0; n < 14; n++) limb([[-160 + n * 60, 256 + (n % 3) * 12], [-140 + n * 60, 256 + (n % 3) * 12]], 'rgba(230,240,236,.5)', 1.8); });
    },
    synfar: (o) => syn(o, 'far'),
    /** 推喇奴的讲堂。full 坐满多少，days 日子过去 */
    hall({ now, p, s }) {
      const v = S.cam(p, now), sw = p.days > 0.01 && p.days < 1 ? mod(s * 0.5, 1) : 0.4; S.wash(['#a8b8b0', '#cfd4c0', '#d8d4ba']);
      lens(v, 0.85, () => { box(-1500, 30, 3400, 10, '#8f9a8c'); for (let n = -6; n < 9; n++) { box(n * 110 + 20, 56, 46, 74, '#8f9a8c', 2); box(n * 110 + 25, 61, 36, 64, S.mix('#bfe2e8', '#f3b878', Math.abs(sw - 0.4) * 1.6), 1); } for (let n = -6; n < 9; n++) column(n * 110 - 12, 220, 180, 17, '#f0ecda', '#cfcbb2'); poly([[60 + sw * 90, 60], [100 + sw * 90, 60], [180 + sw * 160, 250], [100 + sw * 160, 250]], 'rgba(255,246,200,.25)'); });
      lens(v, 1, () => { flat(218, '#b9a98a'); for (let n = -10; n < 20; n++) limb([[n * 64, 219], [n * 64 + (n - 3) * 28, 330]], '#a5957a', 1.4); box(24, 226, 130, 26, '#a07a54', 3); box(20, 222, 138, 8, '#c49a6c', 3); person('paul', 92, 224, { k: 1.06, h1: speak(now, p.tell), h2: [lerp(4, 18, p.tell), -46], nod: 0.03 }); box(114, 176, 34, 5, '#7a5236'); limb([[131, 180], [131, 222]], '#7a5236', 5); scroll(131, 170, 0.8);
        for (let r = 0; r < 2; r++) for (let n = 0; n < 7; n++) { const k = (r * 7 + n) / 14; if (k < p.full) mini(204 + n * 34 + r * 12, 222 + r * 5, 0.95, n + r * 3, -1); }
        [['man', 212], ['woman2', 258], ['sailor2', 304], ['farmer1', 350], ['elder', 396]].forEach(([w, x], i) => { const a = ramp(p.full, i * 0.17, i * 0.17 + 0.2); if (a > 0.02) { const xx = x + (1 - a) * 260; stool(x, 256, 18); person(w === 'farmer1' ? 'brother' : w, xx, 256, { face: -1, sit: a > 0.97 ? 1 : 0, seat: 22, step: a > 0.97 ? null : now * 7, nod: 0.03 * Math.sin(now * 1.7 + i) }); } }); });
    },
    /** 一个镇传到下一个镇：夜里的灯一处处亮起来 */
    spread({ now, p, s }) {
      const v = S.cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#6a5a86', '#574a74'], y: 120 }); lens(v, 1, () => { flat(128, '#5f5a6a'); poly([[-1500, 170], [1900, 150], [1900, 600], [-1500, 600]], '#6a6058'); const P = [[60, 236, 1.15], [186, 206, 0.8], [330, 222, 0.95], [118, 166, 0.55], [268, 162, 0.5], [392, 158, 0.46], [214, 138, 0.34], [20, 142, 0.36], [340, 134, 0.3]]; const link = [[0, 1], [0, 3], [1, 2], [1, 4], [2, 5], [4, 6], [3, 7], [5, 8]]; link.forEach(([a, b]) => limb([[P[a][0], P[a][1] + 6], [(P[a][0] + P[b][0]) / 2 + 12, (P[a][1] + P[b][1]) / 2 + 5], [P[b][0], P[b][1] + 4]], '#a8906e', 3 + P[b][2] * 2));
        P.map((q, i) => [q, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, k], i]) => { const on = ramp(p.on, i * 0.09, i * 0.09 + 0.18); glow(x, y - 8, 74 * k + 20, 0.6 * on); for (let n = 0; n < 5; n++) { const u = (n - 2) * 24 * k, h = (18 + RN[i * 5 + n] * 12) * k; box(x + u - 11 * k, y - h, 22 * k, h + 6 * k, S.mix('#5a5068', '#d8b98e', on * 0.8)); poly([[x + u - 13 * k, y - h], [x + u, y - h - 9 * k], [x + u + 13 * k, y - h]], S.mix('#4a3f5c', '#b8603f', on * 0.8)); box(x + u - 3 * k, y - h * 0.6, 6 * k, 8 * k, on > 0.4 ? '#ffd98c' : '#352f4a'); } });
        link.forEach(([a, b], i) => { const t = mod(now * 0.13 + i * 0.27, 1), m = [(P[a][0] + P[b][0]) / 2 + 12, (P[a][1] + P[b][1]) / 2 + 5], q0 = t < 0.5 ? [lerp(P[a][0], m[0], t * 2), lerp(P[a][1] + 6, m[1], t * 2)] : [lerp(m[0], P[b][0], t * 2 - 1), lerp(m[1], P[b][1] + 4, t * 2 - 1)]; mini(q0[0], q0[1], 0.22 + 0.2 * P[b][2], i, P[b][0] > P[a][0] ? 1 : -1); }); });
    },
    /** 病人的床：一条手巾 */
    sick({ now, p }) {
      const v = S.cam(p, now), r = ramp(p.rise, 0.55, 1); S.wash(['#8f8094', '#b8a09c', '#c9b09c']); lens(v, 0.92, () => { box(-1500, 34, 3400, 8, '#6f6078'); box(-1500, 186, 3400, 50, '#a08a88'); box(120, 66, 64, 62, '#6f6078', 3); box(126, 72, 52, 50, '#f6d9a4'); box(370, 80, 70, 152, '#6f6078'); box(377, 88, 56, 144, '#f3d3a0'); poly([[126, 72], [178, 72], [300, 250], [200, 250]], 'rgba(255,240,200,.22)'); });
      lens(v, 1, () => { flat(226, '#a88a78'); box(122, 214, 168, 10, '#7a5236', 2); for (const x of [130, 282]) limb([[x, 222], [x, 246]], '#6b4530', 6); box(124, 204, 164, 12, '#efe4cc', 5); person('child', 66, 246, { k: 0.72, h1: [18, -50] });
        const an = lerp(-1.5, 0, r); put(172, 214, 1, () => { put(0, 0, 1, () => person('servant', 0, 8, { k: 0.95, sit: 1, seat: 18, h1: r > 0.8 ? [28, -44] : [18, -26], nod: lerp(0, -0.05, r) }), an); }); poly([[166, 214], [172, 196], [214, 190], [270, 198], [284, 216]], '#7f8fae'); limb([[172, 197], [214, 191], [270, 199]], '#a9b6cf', 2.4);
        const cx = lerp(292, 196, p.cloth), cy = lerp(176, 184, p.cloth); person('woman', 318, 244, { face: -1, lean: 0.22 * p.cloth, h1: [lerp(24, 42, p.cloth), lerp(-60, -52, p.cloth)], h2: [lerp(20, 38, p.cloth), -50], nod: 0.15 }); const hx = lerp(cx, 240, r); poly([[hx + 40, cy - 2], [hx + 62, cy - 4], [hx + 66, cy + 14], [hx + 36, cy + 14]], '#fbf5e6'); limb([[hx + 37, cy + 11], [hx + 65, cy + 11]], '#8f6a3f', 2); glow(210, 170, 90, 0.35 * r, '255,240,200'); });
    },
    /** 七个兄弟走过来 */
    boys({ now, p }) {
      const v = S.cam(p, now); ephesus(v, now); lens(v, 1, () => { paving(216, '#dcc8a2', '#c8b187'); for (const x of [-60, 60, 180, 300, 420]) column(x, 218, 150, 16); box(-1500, 56, 3400, 13, '#eadfca'); const w = p.walk, st = w < 0.98 ? now * 7 : null; for (const [x, i] of [[330, 2], [364, 5], [410, 0]]) mini(x, 224, 1, i, -1); ['sceva2', 'sceva1', 'sceva3', 'sceva2', 'sceva1', 'sceva3', 'sceva1'].forEach((q, i) => { const x = lerp(-260, 58, w) + i * 40; person(q, x, 242 + (i % 2) * 9, { k: 0.95 + (i % 3) * 0.03, step: st === null ? null : st + i * 1.3, h1: i === 6 ? [30, -62] : [14, -50 + (i % 2) * 6], h2: [10, -48] }); if (i === 6) { S.oil(x + 31, 180, 0.7, now); } else if (i % 2) scroll(x + 14, 190, 0.42); }); });
    },
    /** 黑屋子。near 围上去，chant 念咒，head 那人抬头 */
    dark({ now, p }) {
      const v = S.cam(p, now); S.wash(['#17132a', '#2a2140', '#3a2c4a']); lens(v, 0.92, () => { box(-1500, 34, 3400, 8, '#100d1f'); box(-1500, 186, 3400, 50, '#2f2540'); box(-70, 84, 60, 148, '#100d1f'); box(-64, 90, 48, 142, '#4a4a78'); for (let n = 0; n < 18; n++) box(-300 + RN[n] * 1000, 60 + RN[n + 30] * 110, 18, 2.6, 'rgba(10,8,20,.4)', 1); });
      lens(v, 1, () => { flat(226, '#2a2036'); oval(262, 250, 130, 18, 'rgba(8,6,18,.5)'); const nr = p.near; [['sceva2', 160, 236], ['sceva3', 124, 238], ['sceva1', 88, 240], ['sceva2', 54, 238], ['sceva1', 350, 240], ['sceva3', 384, 242], ['sceva1', 178, 252]].forEach(([w, x, y], i) => { const f = x < 250 ? 1 : -1, back = p.head * 14 * (i % 2 ? 1 : 0.6); person(w, x - f * ((1 - nr) * 70 + back), y, { face: f, step: nr > 0.03 && nr < 0.96 ? now * 6 + i : null, lean: -0.12 * p.head, h1: [lerp(14, 30, p.chant), lerp(-46, -76 + Math.sin(now * 3 + i) * 5, p.chant)], h2: p.head > 0.4 ? [14, -56] : [lerp(8, 24, p.chant), lerp(-44, -66 + Math.sin(now * 3 + i + 1) * 5, p.chant)] }); }); S.oil(210, 252, 0.9, now); glow(210, 238, 150, 0.35);
        stool(268, 250, 18); person('tormented', 268, 250, { k: 1.04, face: -1, sit: 1, seat: 22, lean: lerp(0.5, 0.05, p.head), nod: lerp(0.5, -0.12, p.head), h1: [lerp(16, 24, p.head), lerp(-14, -26, p.head)], h2: [14, -20] }); for (let n = 0; n < 3; n++) { const a = 0.22 + 0.1 * Math.sin(now * 2 + n); glow(280 + n * 8, 170 - n * 16, 52 - n * 6, a, '6,4,16'); } });
    },
    /** 门外：七个人逃出来，外衣丢在地上 */
    flee({ now, p, s }) {
      const v = S.cam(p, now); ephesus(v, now, 'dusk', 0.45); lens(v, 1, () => { paving(214, '#a88f8a', '#94797a'); box(236, 82, 1500, 136, '#7a6272'); poly([[222, 84], [240, 58], [1700, 58], [1700, 84]], '#7f4640'); box(284, 122, 58, 98, '#3a2a3c'); box(290, 128, 46, 92, '#120e1e'); poly([[290, 128], [262, 136], [262, 232], [290, 220]], '#5a3d38'); box(380, 126, 34, 30, '#2a2036', 2);
        for (const [x, y, c, d, r] of [[262, 246, '#4f3f6f', '#3a2d54', 0.1], [206, 256, '#6f3f5f', '#542d47', -0.2], [316, 252, '#3f4f6f', '#2d3a54', 0.3]]) put(x, y, 1, () => { poly([[-24, 4], [-16, -7], [2, -4], [16, -9], [25, 3], [8, 8], [-8, 6]], c); limb([[-14, 0], [2, 1], [16, -3]], d, 2.4); }, r); oval(240, 262, 11, 6, '#5c4a7f');
        for (let i = 0; i < 7; i++) { const u = ramp(p.run, i * 0.08, 0.5 + i * 0.08), x = lerp(312, -34 + i * 33, u), y = lerp(224, 238 + (i % 3) * 7, u); if (u > 0.02) { person('bare', x, y, { k: 0.86, face: -1, step: now * 10 + i * 1.4, lean: 0.26, h1: [22, -58 + Math.sin(now * 9 + i) * 10], h2: [6, -52] }); } } S.dust(252, now, 0.12); person('woman2', -76, 246, { h1: [14, -76] }); mini(-110, 236, 1.1, 2, 1); });
    },
    /** 说出藏着的事，柜子里的书 */
    confess({ now, p }) {
      const v = S.cam(p, now); S.wash(['#6f4f58', '#a87a68', '#c0957a']); lens(v, 0.95, () => { box(-1500, 34, 3400, 8, '#523a44'); box(-1500, 186, 3400, 50, '#8f6660'); box(80, 72, 56, 56, '#523a44', 3); box(86, 78, 44, 44, '#3a3f70'); const o = p.open; box(300, 128, 84, 98, '#5f4038', 2); box(306, 134, 72, 86, '#2f2028'); box(306, 176, 72, 4, '#5f4038'); for (let n = 0; n < 10; n++) { const row = n < 5 ? 0 : 1, m = n % 5; put(m < 3 ? 324 + m * 18 : 333 + (m - 3) * 18, (row ? 214 : 170) - (m < 3 ? 0 : 9), 0.62, () => book(0, 0, 0, ['#ecdcb4', '#d8c090', '#e6cfa0'][n % 3])); } if (o < 0.98) { box(306, 134, 36 * (1 - o), 86, '#7a5244'); box(378 - 36 * (1 - o), 134, 36 * (1 - o), 86, '#7a5244'); } poly([[306, 134], [306 - 26 * o, 128], [306 - 26 * o, 232], [306, 220]], '#7a5244'); poly([[378, 134], [378 + 26 * o, 128], [378 + 26 * o, 232], [378, 220]], '#6b463a'); });
      lens(v, 1, () => { flat(226, '#8a6456'); person('paul', 134, 244, { h1: [22, -50], nod: 0.06 }); person('man2', 212, 246, { face: -1, nod: 0.34, lean: 0.08, h1: [14, -58], h2: [10, -56] }); person('woman', 252, 248, { face: -1, nod: 0.28, h1: [14, -50], h2: [10, -48] }); person('brother2', 78, 248, { k: 0.98 }); S.oil(170, 236, 0.9, now); glow(170, 220, 150, 0.35); });
    },
    /** 空地上的火。bring 第一个人，more 越来越多人，h 火多高，count 有人在算 */
    fire({ now, p }) {
      const v = S.cam(p, now); ephesus(v, now, 'night', 1); lens(v, 1, () => { paving(220, '#5a4c5e', '#4a3e52'); const H = p.h; glow(206, 210, 260, 0.35 + 0.25 * H, '255,150,80');
        for (let n = 0; n < 12; n++) { const a = ramp(p.more, n / 16, n / 16 + 0.2); if (a > 0.02) mini(lerp(n % 2 ? 560 : -160, 20 + n * 33, a), 226, 1.05, n, n < 6 ? 1 : -1, 0, 0.25); }
        const pile = lerp(4, 16, p.more); for (let n = 0; n < pile; n++) book(206 + (RN[n] - 0.5) * 72, 250 - Math.floor(n / 6) * 8 - RN[n + 9] * 3, (RN[n + 40] - 0.5) * 0.9, n % 3 ? '#ecdcb4' : '#d8c090'); S.blaze(206, 248, 34 + 50 * H, 22 + 84 * H, now, ramp(p.bring, 0.4, 0.9)); for (let n = 0; n < 12; n++) { const u = mod(now * 0.3 + n / 12, 1); oval(206 + Math.sin(n * 2.4 + u * 5) * 30, 220 - u * 160 * (0.4 + H), 1.5, 1.5, `rgba(255,200,120,${1 - u})`); }
        const b = p.bring; person('man2', lerp(300, 262, b), 250, { face: -1, step: b > 0.03 && b < 0.96 ? now * 7 : null, lean: 0.16 * b, nod: 0.1, h1: [30, lerp(-52, -36, b)], h2: [24, lerp(-46, -32, b)] }); if (b < 0.85) for (let n = 0; n < 3; n++) book(lerp(276, 238, b), 200 - n * 8 + b * 30, 0.1);
        [['woman', 332, -1], ['brother', 372, -1], ['elder', 412, -1], ['brother2', 26, 1], ['woman2', -14, 1]].forEach(([w, x, f], i) => { const a = ramp(p.more, i * 0.14, i * 0.14 + 0.3); if (a < 0.02) return; const cnt = i < 2 && p.count > 0.05; person(w, lerp(x + f * -260, x, a), 252 + (i % 2) * 6, { face: cnt && i === 0 ? 1 : f, step: a < 0.97 ? now * 7 + i : null, h1: cnt ? [24, -58 + Math.sin(now * 4 + i) * 5] : a < 0.97 || i === 2 ? [28, -48] : [14, -46] }); if (a < 0.97 || i === 2) book(lerp(x + f * -260, x, a) + 28 * f, 202, 0.1); });
        if (p.count > 0.05) fade(p.count, () => { for (let n = 0; n < 9; n++) { oval(341 + (n % 3) * 9, 247 - Math.floor(n / 3) * 3.4 - (n % 3), 5, 2.4, '#8f98a2'); oval(341 + (n % 3) * 9, 246 - Math.floor(n / 3) * 3.4 - (n % 3), 5, 2.2, '#dfe5ea'); } });
        person('paul', 86, 254, { k: 1.04, h1: [14, -50], h2: [10, -48], nod: 0.04, rim: 0.3, rimC: '255,170,100' }); });
    },
    forge,
    /** 街上的人群：go 往前涌，take 拖着两个人 */
    march({ now, p, B }) {
      const v = S.cam(p, now); ephesus(v, now); lens(v, 0.85, () => { for (let n = -9; n < 14; n++) column(n * 74 + 10, 214, 126, 14); box(-1500, 76, 3400, 13, '#eadfca'); poly([[-1500, 76], [1900, 76], [1900, 62], [-1500, 62]], '#c06c48'); });
      lens(v, 1, () => { paving(212, '#dcc8a2', '#c8b187'); const G = p.go, step = now * 8; for (let n = 0; n < 26; n++) { const x = mod(n * 27 + now * 30, 700) - 160; mini(x, 220 + (n % 3) * 5 - Math.abs(Math.sin(step + n)) * 2, 1, n, 1, 0.5 + 0.5 * Math.sin(now * 5 + n * 1.7)); }
        const M = [['demetrius', 330], ['smith3', 284], ['smith2', 30], ['man', -14], ['brother', -58], ['brother2', -100]]; M.forEach(([w, x], i) => person(w, lerp(x - 260, x, ramp(G, 0, 0.55)), 246 + (i % 2) * 8, { step: step + i, lean: 0.12, h1: [22, -92 + Math.sin(now * 6 + i) * 10] }));
        if (p.take > 0.02) { const X = lerp(-240, 0, p.take); person('smith2', 138 + X, 250, { step, h1: [32, -60], lean: 0.1 }); person('gaius', 176 + X, 252, { step: step + 1, lean: -0.16, h1: [18, -50], h2: [-10, -50] }); person('aristarchus', 216 + X, 256, { step: step + 2, lean: -0.18, h1: [20, -56] }); person('man2', 256 + X, 252, { face: 1, step: step + 3, h1: [16, -88 + Math.sin(now * 6) * 8], h2: [-34, -60], lean: 0.1 }); }
        S.dust(256, now, 0.14); });
    },
    door: (o) => door(o), doorlate: (o) => door(o, 1),
    theatre, theatre2: theatre,
    /** 傍晚，保罗的门开了 */
    out({ now, p }) {
      const v = S.cam(p, now), o = p.open; ephesus(v, now, 'dusk', 0.4); lens(v, 0.5, () => temple(44, 206, 0.8, '#ecd2b8', '#bf9f90')); lens(v, 1, () => { paving(216, '#c0a08c', '#a98a7c'); box(170, 84, 178, 136, '#d3a98a'); poly([[158, 86], [176, 62], [342, 62], [360, 86]], '#a8583f'); box(234, 122, 54, 98, '#6b4530', 2); box(239, 127, 44, 93, '#ffd48c'); glow(261, 180, 40 + 60 * o, 0.6 * o); const w = 44 * (1 - o); if (w > 1) box(239, 127, w, 93, '#7a5038'); poly([[239, 127], [239 - 26 * o, 134], [239 - 26 * o, 230], [239, 220]], '#7a5038'); for (const x of [192, 308]) box(x, 120, 22, 26, '#ffcf82', 2); box(228, 218, 66, 6, '#c9a98e');
        if (o > 0.3) person('paul', lerp(262, 236, ramp(o, 0.3, 1)), lerp(222, 242, ramp(o, 0.3, 1)), { face: -1, step: o < 0.97 ? now * 6 : null, nod: -0.04 }); S.palm(-8, 226, 1, now); poly([[60, 256], [78, 250], [92, 257], [76, 262]], '#c96f4c'); hammer(120, 262, 1.4); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
