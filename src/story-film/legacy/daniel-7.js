// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《但以理书》第 7 章故事版的画面：海里上来的四只兽、火焰的宝座、跟着云来的那一位。
// 光的说法：但以理 = 金；至高者的圣者们 = 暖金的一大群小光；各族各国的人 = 几种颜色的小光；说大话的那只角 = 红；王 = 紫加小冠。
// 兽和角照字面画，不指是哪一国。那位年岁极老的、像人子的、旁边回答的那一位，都只有光，没有样子：
// 年岁极老的 = 火焰宝座上的雪白，像人子的 = 云上一团白金的光，外面一道金环。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, RND, SAND, court } from './daniel-4.js';

export { beasts };
const BAD = '232,96,78', FIRE = '255,150,70', SAINT = '255,214,140', SNOW = '244,248,255', KING = '190,150,232', IRON = '196,206,226', TRIBES = ['206,222,255', '150,206,196', '236,158,96', '226,160,190', '190,170,240', '222,200,120'];

export const BEATS = [
  { at: '但以理躺在床上，做了一个梦', set: 'bed', dur: 7, p: {} },
  { at: '天上的四股风', set: 'winds', dur: 7, p: { storm: 0.62 } },
  { at: '有四只大兽从海里上来', set: 'winds', dur: 7, p: { storm: 0.5, rise: 1 } },
  { at: '直到它的翅膀被拔掉', set: 'lion', dur: 7, p: {} },
  { at: '像人一样用两只脚站着', set: 'upright', dur: 6.5, p: {} },
  { at: '叼着三根肋骨', set: 'bear', dur: 6.5, p: {} },
  { at: '背上有鸟的四个翅膀', set: 'leopard', dur: 6.5, p: {} },
  { at: '它有很大的铁牙', set: 'fourth', dur: 7, p: {} },
  { at: '头上有十只角', set: 'horns', dur: 7.5, p: { pull: 1 } },
  { at: '还有一张嘴，说大话', set: 'horns', dur: 6.5, p: { pull: 1, near: 1 } },
  { at: '他的宝座是火焰', set: 'throne', dur: 7, p: { sit: 1 } },
  { at: '有一条火的河流', set: 'throne', dur: 7.5, p: { sit: 1, river: 1 } },
  { at: '书卷也打开了', set: 'books', dur: 6.5, p: {} },
  { at: '交给火去烧', set: 'burn', dur: 7, p: {} },
  { at: '其余的兽，权柄都被拿走了', set: 'rest', dur: 6.5, p: {} },
  { at: '跟着天上的云来了', set: 'clouds', dur: 7.5, p: { come: 1 } },
  { at: '有权柄、尊荣和王权赐给他', set: 'clouds', dur: 7.5, p: { come: 1, given: 1 } },
  { at: '他走近站在旁边的一位', set: 'ask', dur: 6.5, p: {} },
  { at: '就是有四个王要从地上兴起', set: 'four', dur: 7, p: {} },
  { at: '直到永远，直到永永远远', set: 'saints', dur: 7, p: {} },
  { at: '样子比它的同伴更大', set: 'bigger', dur: 6, p: {} },
  { at: '与圣者们打仗', set: 'war', dur: 6.5, p: { win: 1 } },
  { at: '审判归给了圣者们', set: 'war', dur: 7, p: { win: 0, judge: 1 } },
  { at: '要吞吃全地', set: 'trample', dur: 7, p: {} },
  { at: '从这个王国里兴起的十个王', set: 'kings', dur: 8, p: {} },
  { at: '改变定好的时节和律法', set: 'times', dur: 8.5, p: {} },
  { at: '人要夺去他的权柄', set: 'court', dur: 7, p: {} },
  { at: '天下所有王国的大权', set: 'people', dur: 7.5, p: {} },
  { at: '他把这件事记在心里', set: 'kept', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); Object.assign(START, { winds: { storm: 0.08, rise: 0 }, horns: { pull: 0, near: 0 }, throne: { sit: 0, river: 0 }, clouds: { come: 0, given: 0 }, war: { win: 0, judge: 0 } });

/** 四只兽和它们的头，第 7 章用 */
function beasts(K, C) {
  const { g, at, ell, fill, ink, path, seg } = K, { haze, shape } = C;
  /** 一条腿：从 (x, y) 垂到 y=0，摆 swing */
  const leg = (x, y, w, swing, c, toes = 3, E = '244,220,176') => at(x, y, swing, () => { shape([[-w * 0.6, 0], [-w * 0.55, -y * 0.5, -w * 0.4, -y * 0.86], [-w * 0.6, -y], [w * 0.7, -y], [w * 0.42, -y * 0.86], [w * 0.55, -y * 0.5, w * 0.6, 0]]); fill(c); ink(E, 1, 1.4); for (let n = 0; n < toes; n++) { g.beginPath(); g.arc(-w * 0.34 + (n * w * 0.8) / Math.max(1, toes - 1), -y - w * 0.06, w * 0.17, Math.PI, TAU); ink(E, 0.95, 1.1); } });
  const spike = (x, y, a, len, w, c = '#e9e2cc', l = '110,84,50') => at(x, y, a, () => { shape([[-w, 0], [-w * 0.5, -len * 0.6, 0, -len], [w * 0.5, -len * 0.6, w, 0]]); g.closePath(); fill(c); ink(l, 1, 1); });
  /** 弯弯的角，根在 (x, y)，朝 a 的方向，往 bend 那边弯 */
  const horn = (x, y, a, len, w, bend = 0.3, c = '#b9a27a', l = '255,236,196', al = 1) => { if (len < 1.5 || al <= 0.01) return; at(x, y, a, () => { const was = g.globalAlpha; g.globalAlpha = was * al; const tip = [bend * len, -len]; shape([[-w, 0], [-w * 0.9, -len * 0.55, ...tip], [w * 0.9 + bend * len * 0.2, -len * 0.45, w, 0]]); g.closePath(); fill(c); ink(l, 1, 1.4); for (let n = 1; n < 6; n++) { const q = n / 7, ww = w * (1 - q) * 0.95, X = bend * len * q * q; seg(X - ww, -len * q, X + ww, -len * q - w * 0.12, l, 0.5, 0.9); } g.globalAlpha = was; }); };
  /** 一只张开的翅膀，根在 (x, y)；keep 羽毛还剩几成 */
  const wing = (x, y, k, a, now, keep = 1, c = '#5a452a', l = GOLD, fan = 1.35) => at(x, y, a + Math.sin(now * 1.6) * 0.04, () => { g.scale(k, k); const N = 11; for (let n = N - 1; n >= 0; n--) { const q = n / (N - 1), t = lerp(-0.25, fan, q), len = lerp(96, 42, q); if (cl(keep * 1.5 - (1 - q) * 0.5) < 0.4) continue; at(6 + q * -4, -8 + q * 6, -t, () => { shape([[-5, 0], [-9, -len * 0.6, 0, -len], [9, -len * 0.6, 5, 0]]); g.closePath(); fill(n % 2 ? c : l === GOLD ? '#6b5232' : '#566694'); ink(l, 1, 1.2); seg(0, -4, 0, -len * 0.92, l, 0.6, 0.8); }); } if (keep > 0.3) { for (let n = 7; n >= 0; n--) { const q = n / 7; at(4, -4, -lerp(-0.2, fan - 0.05, q), () => { shape([[-5, 0], [-8, -26, 0, -40], [8, -26, 5, 0]]); g.closePath(); fill(l === GOLD ? '#7d6238' : '#7484b4'); ink(l, 1, 1); }); } } if (keep > 0.3) { ell(0, 0, 10, 8); fill(c); ink(l, 1, 1.2); } });
  const feather = (x, y, a, len) => at(x, y, a, () => { shape([[0, 0], [-6, -len * 0.5, 0, -len], [6, -len * 0.5, 0, 0]]); g.closePath(); fill('#6b5232'); ink(GOLD, 1, 1.1); seg(0, 3, 0, -len * 0.9, '255,232,190', 0.8, 0.8); });
  const TONE = { lion: ['#8a6a3a', '#6e522c', '255,226,170'], leopard: ['#9a7638', '#7c5d2a', '255,226,158'], bear: ['#5a4236', '#46332a', '232,196,164'], iron: ['#3c4258', '#2c3146', IRON] };
  /** 猫科的头，原点在脖根，朝右。mane 鬃毛，open 张嘴 */
  const cat = (type, now, { open = 0, mane = 0 } = {}) => {
    const [Y, D, E] = TONE[type];
    if (mane) for (const [r, c, m] of [[40, '#5e3f1c', 26], [30, '#7a5226', 20]]) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + 0.1, q = r + Math.sin(now * 1.2 + n) * 1.6; shape([[Math.cos(t - 0.2) * 10, Math.sin(t - 0.2) * 10], [Math.cos(t - 0.16) * q * 0.8, Math.sin(t - 0.16) * q * 0.8, Math.cos(t + 0.12) * q, Math.sin(t + 0.12) * q], [Math.cos(t + 0.26) * q * 0.7, Math.sin(t + 0.26) * q * 0.7, Math.cos(t + 0.3) * 10, Math.sin(t + 0.3) * 10]]); g.closePath(); fill(c); ink(GOLD, 0.95, 1); }
    if (open > 0.05) { path([[6, 6], [36, 4], [34, 6 + open * 22], [8, 11 + open * 10]]); g.closePath(); fill('#4a1418'); }
    at(5, 7, open * 0.6, () => { g.translate(-5, -7); shape([[2, 6], [18, 10, 33, 8], [37, 14, 30, 19], [13, 22, 0, 15]]); g.closePath(); fill(Y); ink(E, 1, 1.4); if (open > 0.15) for (const d of [21, 31]) spike(d, 9, 0, 9, 2.8, '#f6ecd2'); });
    shape([[-13, -14], [0, -24, 15, -18], [21, -11, 34, -8], [43, -2, 38, 6], [23, 11, 4, 9], [-14, 7, -13, -14]]); g.closePath(); fill(Y); ink(E, 1, 1.6); if (open > 0.15) for (const d of [22, 34]) spike(d, 5, Math.PI, 10, 2.8, '#f6ecd2');
    ell(-5, -19, 6, 6); fill(D); ink(E, 1, 1.4); shape([[32, -8], [42, -7, 38, -1]]); g.closePath(); fill('#1a1016'); path([[11, -13], [20, -9]]); ink(E, 1, 1.6); ell(16, -8.6, 2.6, 2.1); fill(`rgb(${GOLD})`); ell(16.8, -8.6, 1, 1.8); fill('#1a1016'); for (const d of [0, 3]) seg(29, 1 + d, 20, d * 2, E, 0.5, 0.7);
  };
  /** 四只脚走着的身子（狮、豹、第四只共用），蹄在 y=0，头朝右。返回后自己在 (56, -96) 画头 */
  const body = (type, now, step = 0, big = 1) => {
    const [Y, D, E] = TONE[type], w = (p) => Math.sin(now * 3 + p) * 0.2 * step;
    shape([[-58, -72], [-92, -70, -92, -96], [-90, -112 + Math.sin(now * 1.4) * 5, -104, -118 + Math.sin(now * 1.4) * 6]]); ink(E, 1, 6); shape([[-58, -72], [-92, -70, -92, -96], [-90, -112 + Math.sin(now * 1.4) * 5, -104, -118 + Math.sin(now * 1.4) * 6]]); ink(type === 'iron' ? '60,66,88' : '120,90,50', 1, 3.4);
    leg(-34, -48, 17 * big, 0.14 + w(0), D, 3); leg(34, -50, 17 * big, -0.1 + w(2), D, 3);
    const B = [[-64, -58], [-70, -88, -38, -92], [-6, -88, 32, -102], [68, -100, 64, -72], [58, -46, 32, -44], [2, -38, -28, -44], [-54, -40, -64, -58]]; shape(B); g.closePath(); fill(Y); ink(E, 1, 1.8);
    for (let n = 0; n < 7; n++) shape([[-20 + n * 10, -82 - n], [-14 + n * 10, -64, -22 + n * 10, -50]]), ink(E, 0.22, 1); shape([[-58, -62], [-42, -84, -24, -64]]); ink(E, 0.5, 1.2);
    if (type === 'leopard') for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 140], x = -56 + a * 112, y = -84 + b * 34 - Math.max(0, x) * 0.12; if (((x) / 62) ** 2 + ((y + 68) / 24) ** 2 > 1) continue; ell(x, y, 3.6, 3); ink('70,44,22', 1, 2); }
    if (type === 'iron') { for (let n = 0; n < 9; n++) spike(-54 + n * 12, -88 - Math.max(0, n - 4) * 2.6, -0.2, 15, 5, '#596180', IRON); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { g.beginPath(); g.arc(-46 + n * 12 + r * 6, -76 + r * 11, 6, 0.2, 2.9); ink(IRON, 0.5, 1); } }
    leg(-48, -50, 19 * big, -0.06 + w(3), Y, 3); leg(48, -52, 19 * big, 0.05 + w(1), Y, 3);
  };
  /** 爪子：放在脚尖 */
  const claws = (x, y, c = '#d99a56') => { for (let n = 0; n < 3; n++) spike(x + n * 6, y, 2.2, 10, 2.8, c, '255,220,170'); };
  /** 第四只兽的头：大下巴，铁牙，十只角。原点在脖根，朝右 */
  const ironHead = (now, open, { horns = 10, little = 0 } = {}) => {
    const [Y, D, E] = TONE.iron; for (let n = 0; n < 10; n++) if (n < horns) horn(-22 + n * 5.6, -20 - Math.sin((n / 9) * Math.PI) * 8, lerp(-0.85, 0.65, n / 9), 40 + (n % 3) * 7, 4.6, n < 5 ? -0.18 : 0.18); if (little) horn(2, -26, 0.02, 34 * little, 5, 0.12, '#a83a34', '255,190,160');
    path([[8, 6], [52, 4], [50, 8 + open * 30], [10, 16 + open * 12]]); g.closePath(); fill('#5a1416'); at(4, 9, open * 0.62, () => { g.translate(-4, -9); shape([[-4, 6], [26, 12, 54, 8], [62, 18, 50, 27], [20, 34, -8, 22]]); g.closePath(); fill(Y); ink(E, 1, 1.8); for (let n = 0; n < 5; n++) spike(14 + n * 9, 11, 0, 13, 4, '#dfe6f4', '70,80,110'); });
    shape([[-28, -14], [-6, -36, 22, -26], [34, -16, 54, -14], [66, -6, 60, 6], [36, 14, 6, 12], [-26, 14, -28, -14]]); g.closePath(); fill(Y); ink(E, 1, 1.9); for (let n = 0; n < 6; n++) spike(14 + n * 8.4, 9 - n * 0.6, Math.PI, 14, 4, '#dfe6f4', '70,80,110'); path([[14, -20], [34, -12]]); ink(E, 1, 2.6); ell(25, -10, 4, 3); fill(`rgb(${BAD})`); haze(25, -10, 20, 18, 0.9, BAD); ell(26, -10, 1.3, 2.6); fill('#1a1016'); ell(57, -7, 2, 1.6); fill('#10131f'); shape([[-26, -18], [-44, -26, -36, -8]]); g.closePath(); fill(D); ink(E, 1, 1.4);
  };
  const lionB = (x, y, k, now, { keep = 1, step = 1, open = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); wing(10, -94, 1.22, 0.42, now + 1, keep, '#4a3820'); body('lion', now, step); wing(-10, -90, 1.3, -0.1, now, keep); at(62, -106, 0, () => { g.scale(1.1, 1.1); cat('lion', now, { mane: 1, open }); }); });
  const bearB = (x, y, k, now, { tilt = 0, open = 0, ribs = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const [Y, D, E] = TONE.bear, up = tilt * 20; leg(-44, -44, 25, 0.1, D, 4); leg(40, -48 - up, 25, -0.08, D, 4); at(0, -40, -0.2 * tilt, () => { shape([[-78, -8], [-84, -50, -50, -62], [-14, -70, 14, -84], [52, -92, 70, -58], [76, -24, 56, -4], [20, 10, -30, 8], [-66, 12, -78, -8]]); g.closePath(); fill(Y); ink(E, 1, 1.8); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 10], xx = -66 + a * 128, yy = -52 + b * 50 - Math.max(0, xx) * 0.16; seg(xx, yy, xx - 7, yy + 6 + c * 4, E, 0.4, 1); } });
    leg(-58, -40, 27, -0.05, Y, 4); leg(56, -52 - up, 27, 0.05, Y, 4); at(82, -82 - up, -0.06, () => { g.scale(1.25, 1.25); if (open > 0.05) { path([[8, 8], [38, 6], [36, 10 + open * 16], [10, 14 + open * 8]]); g.closePath(); fill('#4a1418'); } at(4, 9, open * 0.5, () => { g.translate(-4, -9); shape([[0, 7], [18, 11, 34, 8], [38, 13, 30, 18], [12, 21, -2, 15]]); g.closePath(); fill(Y); ink(E, 1, 1.4); });
      if (ribs) for (let n = 0; n < 3; n++) { shape([[16 + n * 7, -2], [20 + n * 8, 14, 13 + n * 9, 32]]); ink('110,84,50', 1, 6); shape([[16 + n * 7, -2], [20 + n * 8, 14, 13 + n * 9, 32]]); ink('246,236,212', 1, 4); ell(13 + n * 9, 32, 2.8, 2.8); fill('#f6ecd4'); }
      ell(-14, -22, 8, 8); fill(D); ink(E, 1, 1.5); ell(4, -26, 7.4, 7.4); fill(Y); ink(E, 1, 1.5); shape([[-22, -12], [-8, -28, 12, -20], [20, -10, 34, -8], [42, -2, 37, 6], [22, 11, 4, 10], [-22, 12, -22, -12]]); g.closePath(); fill(Y); ink(E, 1, 1.7); ell(35, -4, 4.4, 3.4); fill('#1a1016'); ell(12, -9, 2.4, 2.2); fill(`rgb(${GOLD})`); ell(12.6, -9, 1, 1.4); fill('#1a1016'); for (const d of [20, 30]) spike(d, 7, Math.PI, 8, 2.4, '#f6ecd2'); });
  });
  const NECK = [[44, -100, -1.16], [54, -100, -0.62], [58, -92, -0.06], [54, -80, 0.5]];
  const leopardB = (x, y, k, now, { step = 1, spread = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); wing(28, -96, 1, 0.62, now + 1, 1, '#35426a', LAMP, 0.5); wing(-26, -86, 1, -0.34, now + 2, 1, '#35426a', LAMP, 0.5); NECK.forEach(([hx, hy, a], n) => { const A = a * spread + Math.sin(now * 1.1 + n * 1.4) * 0.05, len = 54, ex = hx + Math.cos(A) * len, ey = hy + Math.sin(A) * len; seg(hx, hy, ex, ey, TONE.leopard[2], 1, 21); seg(hx, hy, ex, ey, '154,118,56', 1, 18); for (let m = 1; m < 4; m++) ell(lerp(hx, ex, m / 4), lerp(hy, ey, m / 4) + (m % 2 ? 4 : -3), 2.8, 2.2), ink('70,44,22', 1, 1.6); }); body('leopard', now, step); wing(18, -92, 1.12, 0.16, now, 1, '#44527c', LAMP, 0.55); wing(-38, -82, 1.06, -0.86, now + 3, 1, '#44527c', LAMP, 0.55);
    NECK.forEach(([hx, hy, a], n) => { const A = a * spread + Math.sin(now * 1.1 + n * 1.4) * 0.05; at(hx + Math.cos(A) * 58, hy + Math.sin(A) * 58, A * 0.5, () => { g.scale(0.7, 0.7); cat('leopard', now, { open: n % 2 ? 0.5 : 0 }); }); }); });
  const fourthB = (x, y, k, now, { open = 0.6, step = 1, little = 0, bronze = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); body('iron', now, step, 1.25); if (bronze) for (const xx of [-50, 46]) claws(xx, -4); at(66, -108, 0, () => { g.scale(1.05, 1.05); ironHead(now, open, { little }); }); });
  return { leg, spike, horn, wing, feather, cat, lionB, bearB, leopardB, fourthB, ironHead };
}

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, foam, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K, C = court(K), { bubble, crown, day, far, folk, gold, ground, haze, king, lamp, palace, rays, rings, shaft, shape, throne, wave } = C, { bearB, cat, feather, leg, fourthB, horn, ironHead, leopardB, lionB, spike } = beasts(K, C);
  const saint = (x, y, a = 1, r = 3.2) => light(x, y, r, SAINT, a);
  const shore = (now, y = 236) => { sky(0.8); water(0, 3, 0.16, 150); g.fillStyle = '#2a2738'; const S = []; for (let x = L; x <= R; x += 12) S.push([x, y - 18 + Math.sin(x * 0.02) * 4]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fill(); path(S); ink(SAND, 0.95, 1.5); path(S.map(([x, yy]) => [x, yy - 5 + Math.sin(now + x * 0.05) * 1.4])); ink(LAMP, 0.7, 1.4); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n]; ell(L + a * (R - L), y - 6 + b * 60, 2 + c * 3, 1 + c); fill(`rgba(${SAND},0.32)`); } };
  /** 一只大眼睛 */
  /** 火苗：底在 (x, y) */
  const flame = (x, y, w, h, now, a = 1, t = 0) => { const q = Math.sin(now * 6 + t) * w * 0.25, hh = h * (0.88 + 0.12 * Math.sin(now * 7.3 + t * 2)); for (const [z, c] of [[1, `rgba(214,84,40,${0.9 * a})`], [0.66, `rgba(250,150,60,${0.95 * a})`], [0.34, `rgba(255,232,170,${a})`]]) { shape([[x - w * z, y], [x - w * 1.1 * z, y - hh * 0.45 * z, x + q * z, y - hh * z], [x + w * 1.1 * z, y - hh * 0.4 * z, x + w * z, y], [x, y + w * 0.4 * z, x - w * z, y]]); g.closePath(); fill(c); } };
  /** 烧着的轮子 */
  const wheel = (x, y, r, now, a = 1) => { const was = g.globalAlpha; g.globalAlpha = was * a; haze(x, y, r * 2, r * 2, 0.9, FIRE); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.5; at(x + Math.cos(t) * r, y + Math.sin(t) * r, t + 1.57, () => flame(0, 0, r * 0.16, r * 0.42, now, 1, n)); } ring(x, y, r, '255,196,110', 1, 4); ring(x, y, r * 0.8, FIRE, 1, 1.6); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 0.5; seg(x + Math.cos(t) * r * 0.2, y + Math.sin(t) * r * 0.2, x + Math.cos(t) * r * 0.8, y + Math.sin(t) * r * 0.8, '255,196,110', 1, 2.4); } ell(x, y, r * 0.2, r * 0.2); fill('#ffd48a'); g.globalAlpha = was; };
  /** 火焰的宝座，和坐在上面的那一位：只有一团雪白的光。(x, y) 是光的中心 */
  const ancient = (x, y, k, now, sit = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 230, 190, 0.9, FIRE); for (const e of [-1, 1]) wheel(e * 60, 62, 26, now); for (let n = 0; n < 13; n++) { const t = (n - 6) / 6; flame(t * 58, 44, 13, 128 - Math.abs(t) * 62, now, 0.95, n * 1.3); } for (let n = 0; n < 9; n++) flame(-52 + n * 13, 62, 10, 40, now, 1, n * 2.1); if (sit > 0.01) { haze(0, -12, 130 * sit, 120 * sit, 2 * sit, SNOW); haze(0, -12, 70, 66, 1.6 * sit, SNOW); light(0, -12, 21 * sit, SNOW, sit); for (let m = 0; m < 5; m++) ring(0, -12, 28 + m * 8 + Math.sin(now * 1.1 + m), SNOW, sit * (0.85 - m * 0.15), 1.5); } });
  /** 千千万万：一排排往远处站着的光 */
  const hosts = (cy, k, now, c = HOLY, n0 = 260) => { for (let n = 0; n < n0; n++) { const [a, b, u] = RND[n % 320], x = lerp(-220, 620, (a + n * 0.137) % 1), y = lerp(cy, 284, ((b + n * 0.071) % 1) ** 0.9), z = (y - cy) / (284 - cy); if (Math.abs(x - 200) < 22 + z * 44) continue; const on = cl(k * 1.6 - Math.abs(x - 200) / 600); if (on > 0.02) light(x, y, lerp(1.3, 3, z), c, on * (0.65 + 0.35 * Math.sin(now * 1.6 + n))); } };
  /** 那只大角：根在 (x, y)，有眼有嘴 */
  const bigHorn = (x, y, h, now, { a = 1, talk = 1 } = {}) => { const was = g.globalAlpha; g.globalAlpha = was * a; haze(x, y - h * 0.5, h * 0.8, h * 0.8, 0.8, BAD); const w = h * 0.24; /* 往一边弯的角；直的尖角像火箭 */ const TX = x + h * 0.42, LQ = [x - w * 1.3, y - h * 0.72], RQ = [x + w * 0.95, y - h * 0.5], bz = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c; shape([[x - w, y], [...LQ, TX, y - h], [...RQ, x + w, y]]); g.closePath(); const q = g.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, '#c4493c'); q.addColorStop(1, '#6e1e22'); fill(q); ink('255,196,160', 1, 2); for (let n = 1; n < 9; n++) { const u = n / 9; if (n > 1 && n < 5) continue; const x0 = bz(x - w, LQ[0], TX, u), y0 = bz(y, LQ[1], y - h, u), x1 = bz(x + w, RQ[0], TX, u), y1 = bz(y, RQ[1], y - h, u); shape([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + 5, x1, y1]]); ink('255,196,160', 0.5, 1.1); } /* 角上的眼：一排往下盯着的小亮点；说大话的口：一道裂开、往外冒红光的缝。不画成人脸 */ for (const [u, v, q] of [[-0.5, 0.42, 1], [-0.22, 0.5, 1.25], [0.06, 0.56, 1.5], [0.3, 0.49, 1.2], [0.52, 0.41, 0.9]]) { const X = x + (u * 0.85 + 0.12) * w, Y = y - h * v, r = h * 0.02 * q; haze(X, Y, r * 5, r * 5, 0.8, GOLD); shape([[X, Y - r * 1.7], [X + r * 0.3, Y - r * 0.3, X + r, Y], [X + r * 0.3, Y + r * 0.3, X, Y + r * 1.7], [X - r * 0.3, Y + r * 0.3, X - r, Y], [X - r * 0.3, Y - r * 0.3, X, Y - r * 1.7]]); g.closePath(); fill('#ffe6a8'); } { const o = h * (0.012 + 0.022 * talk * (0.5 + 0.5 * Math.abs(Math.sin(now * 5)))), T = [[-0.12, 0.34], [0.1, 0.28], [-0.1, 0.21], [0.12, 0.14], [-0.02, 0.05]].map(([u, v]) => [x + u * w * 1.6, y - h * v]); haze(x, y - h * 0.2, h * 0.16, h * 0.2, 0.6 + 0.4 * talk, '255,120,70'); path([...T.map(([a, b], n) => [a - o * [0.2, 1, 1.4, 1, 0.2][n], b]), ...T.map(([a, b], n) => [a + o * [0.2, 1, 1.4, 1, 0.2][n], b]).reverse()]); g.closePath(); fill('#ffb060'); ink('60,10,14', 1, 1.6); } g.globalAlpha = was; };
  const scroll = (x, y, k, open, a = 1) => at(x, y, 0, () => { const was = g.globalAlpha; g.globalAlpha = was * a; g.scale(k, k); const w = lerp(5, 38, open); haze(0, 0, 70 * open, 56 * open, open, HOLY); g.beginPath(); g.rect(-w, -24, w * 2, 48); fill('#e0cd9e'); ink('120,90,50', 1, 1.2); for (let m = 0; m < 3; m++) for (let n = 0; n < 6; n++) { const xx = -w + 6 + m * (w * 2 - 8) / 3; if (open > 0.4) seg(xx, -17 + n * 6.8, xx + (w * 2 - 20) / 3 * (0.6 + 0.4 * RND[m * 6 + n][0]), -17 + n * 6.8, '92,68,44', 0.8, 1.5); } for (const e of [-1, 1]) { const u = e * w; g.beginPath(); g.moveTo(u - 5, -25); g.lineTo(u - 5, 25); g.quadraticCurveTo(u, 29, u + 5, 25); g.lineTo(u + 5, -25); g.closePath(); fill('#c9b27c'); ink('120,90,50', 1, 1.2); seg(u - 1.6, -22, u - 1.6, 24, '120,90,50', 0.5, 0.8); ell(u, -25, 5, 2.2); fill('#e8d8ae'); ink('120,90,50', 1, 1.1); ell(u, -25, 2, 0.9); ink('120,90,50', 1, 0.8); } /* 皮卷两头自己卷起来，没有木轴 */ g.globalAlpha = was; });
  const towns = (H, list) => { for (const [x, z] of list) for (const [e, h] of [[-15, 13], [0, 20], [14, 15]]) { g.beginPath(); g.rect(x + (e - 7) * z, H(x) - h * z, 14 * z, h * z); fill('#28325c'); ink(SAND, 1, 1.1); g.beginPath(); g.rect(x + (e - 1.6) * z, H(x) - h * z + 5 * z, 3.4 * z, h * z - 5 * z); fill('#10162c'); } };
  const winds = ({ s, now, p, B }) => {
    sky(0.75); // 四股风从四面来，都刮在同一片海上
    const D = [[-90, -40, 1], [490, -40, -1], [-150, 96, 1], [550, 96, -1]]; for (let w = 0; w < 4; w++) { const [x0, y0, d] = D[w]; for (let n = 0; n < 9; n++) { const t = (now * 0.33 + n / 9 + w * 0.1) % 1, S = []; for (let q = cl(t * 1.6 - 0.5); q <= cl(t * 1.6) + 0.001; q += 0.05) S.push([lerp(x0, 200 - d * (18 + n * 5), q) + Math.sin(q * 6 + n) * 7, lerp(y0 + n * 8, 150 + n * 3, q * q) + Math.sin(q * 5 + n) * 6]); if (S.length > 1) { path(S); ink(n % 3 ? PALE : GOLD, cl(p.storm * 2) * 0.9 * Math.sin(Math.PI * t), n % 2 ? 1.1 : 1.8); const [ex, ey] = S.at(-1); if (n % 3 === 0) { g.beginPath(); for (let q = 0; q < 5; q += 0.3) g.lineTo(ex + d * Math.sin(q) * (9 - q * 1.5), ey - Math.cos(q) * (9 - q * 1.5)); ink(LAMP, 0.7 * Math.sin(Math.PI * t), 1.1); } } } }
    water(0, 2, p.storm, 176); const r = p.rise; if (r > 0.01) { // 四只兽只露出头和肩，水从身上流下来
      const U = (n) => cl(r * 1.5 - n * 0.14), Y = (n, y) => lerp(y + 130, y, ease(U(n))); lionB(48, Y(0, 246), 0.62, now, { step: 0, open: 0.5 }); bearB(118, Y(1, 236), 0.62, now, { ribs: 0 }); at(298, 0, 0, () => { g.scale(-1, 1); fourthB(0, Y(3, 246), 0.6, now, { step: 0 }); }); at(376, 0, 0, () => { g.scale(-1, 1); leopardB(0, Y(2, 238), 0.56, now, { step: 0 }); }); }
    water(3, 7, p.storm * (r > 0.5 ? 0.45 : 1), 176); foam(4, p.storm);
  };

  return {
    bed({ s, now }) {
      sky(1); moon(338, 58, 1); far(196, 0.7); palace(1, [-340, -240, -140, -40, 18, 382, 440, 540, 640, 740]); const k = ramp(s, 0.4, 2.6), w = ramp(s, 3.4, 5.6); g.beginPath(); g.rect(60, 210, 130, 22); fill('#3a4470'); ink(GOLD, 1, 1.6); shape([[58, 210], [126, 196, 192, 210]]); g.closePath(); fill('#5a6698'); ink(GOLD, 1, 1.3); for (const x of [66, 184]) seg(x, 232, x, 248, GOLD, 1, 3.6); g.beginPath(); g.roundRect(68, 193, 34, 12, 5); fill('#dfe4f4'); ink(GOLD, 1, 1.1);
      bubble(170, 88, 96 * lerp(0.4, 1, k), 56 * lerp(0.4, 1, k), GOLD, k, () => { g.fillStyle = '#101a36'; g.fillRect(60, 20, 230, 140); for (let m = 0; m < 5; m++) { const S = []; for (let x = 60; x < 280; x += 6) S.push([x, 104 + m * 9 + Math.sin(x * 0.07 + now * 2 + m) * (5 - m * 0.4)]); path(S); g.lineTo(280, 170); g.lineTo(60, 170); g.closePath(); fill(`rgb(${20 + m * 3},${34 + m * 4},${70 + m * 5})`); path(S); ink(PALE, 0.9, 1.2); if (m === 1) { lionB(108, 128, 0.23, now, { step: 0 }); bearB(148, 132, 0.23, now, { ribs: 0 }); leopardB(190, 130, 0.23, now, { step: 0 }); fourthB(232, 130, 0.23, now, { step: 0 }); } } });
      for (const [x, y, r] of [[116, 156, 5], [102, 171, 3.4]]) { ell(x, y, r * k, r * k); fill('#141b36'); ink(GOLD, k, 1.2); } gold(222, 206, 1 - w, 8); if (w > 0) { gold(lerp(222, 262, w), 206, w, 8.5); haze(lerp(222, 262, w), 206, 60, 50, w); g.beginPath(); g.rect(270, 214, 96, 8); fill('#4b3226'); ink(GOLD, 1, 1.4); for (const x of [278, 358]) seg(x, 222, x, 248, GOLD, 1, 2.6); g.save(); g.beginPath(); g.rect(240, 100, 240 * w, 150); g.clip(); scroll(320, 188, 0.72, w); g.restore(); lamp(382, 246, 60, now, 1, 0.8); }
    },
    winds,
    lion({ s, now }) {
      shore(now); const keep = 1 - ramp(s, 2.2, 5.6); haze(200, 150, 190, 120, 0.6); lionB(182, 246, 1.12, now, { keep, step: 0.3, open: 0.4 }); for (let n = 0; n < 24; n++) { const [a, b, c, d] = RND[n + 200], t = cl((s - 2.2 - (n / 24) * 3) / 1.8); if (t <= 0) continue; feather(lerp(150 + a * 60, 24 + a * 350, t) + Math.sin(t * 9 + n) * 12 * (1 - t), lerp(40 + b * 80, 250 + d * 26, t * t), n + t * 3, 26 + c * 14); }
    },
    upright({ s, now }) {
      shore(now); const k = ramp(s, 0.4, 3), h = ramp(s, 3.2, 5.4), x = 200, E = '255,226,170', Y = '#8a6a3a', D = '#6e522c'; haze(x, 130, 130, 140, 0.8); for (let n = 0; n < 10; n++) feather(20 + n * 40, 262 + (n % 3) * 8, 1.2 + n * 1.7, 26);
      shaft(x, 236, 54, 0.45 * k, now); at(x, 246, lerp(0.9, 0, k), () => { // 站直了：两条后腿撑着，两只前爪垂在胸前
        shape([[-22, -70], [-66, -62, -66, -28], [-64, -12, -80, -8]]); ink(E, 1, 6); shape([[-22, -70], [-66, -62, -66, -28], [-64, -12, -80, -8]]); ink('120,90,50', 1, 3.4); leg(12, -64, 25, -0.06, D, 3); leg(-14, -64, 27, 0.05, Y, 3); shape([[-34, -62], [-40, -110, -26, -158], [0, -172, 28, -156], [38, -112, 30, -62], [0, -44, -34, -62]]); g.closePath(); fill(Y); ink(E, 1, 1.9); shape([[-16, -150], [0, -140, 18, -150]]); ink(E, 0.5, 1.2); for (let n = 0; n < 6; n++) shape([[-12 + n * 5, -98 + n * 3], [-8 + n * 5, -82, -12 + n * 5, -66]]), ink(E, 0.25, 1);
        for (const e of [-1, 1]) { shape([[e * 27, -148], [e * 48, -124, e * 30, -98]]); ink(E, 1, 17); shape([[e * 27, -148], [e * 48, -124, e * 30, -98]]); g.strokeStyle = e > 0 ? Y : D; g.lineWidth = 14; g.stroke(); ell(e * 29, -96, 9.5, 8); fill(e > 0 ? Y : D); ink(E, 1, 1.4); for (const d of [-4, 0, 4]) seg(e * 29 + d, -92, e * 29 + d, -87, E, 0.9, 1.2); } at(0, -184, 0, () => { g.scale(1.12, 1.12); cat('lion', now, { mane: 1 }); }); });
      if (h > 0) { const y = lerp(-20, 128, h), r = 14; haze(x, y, 52, 48, 1.4 * h); shape([[x, y + r], [x - r * 1.7, y - r * 0.2, x - r * 0.6, y - r], [x, y - r, x, y - r * 0.4], [x, y - r, x + r * 0.6, y - r], [x + r * 1.7, y - r * 0.2, x, y + r]]); g.closePath(); fill('#ffe0a0'); ink('255,248,226', 1, 1.6); }
    },
    bear({ s, now }) {
      shore(now); const k = ramp(s, 0.5, 3); haze(200, 150, 190, 120, 0.5, '232,176,130'); bearB(172, 246, 1.08, now, { tilt: k, open: 0.7 }); wave(236, -40, Math.PI / 2, now, LAMP, ramp(s, 2.8, 4), 5, 90, 0.6);
    },
    leopard({ s, now }) {
      shore(now); const k = ramp(s, 0.2, 2.6); haze(200, 150, 200, 130, 0.6); leopardB(168, 248, 1.05, now, { spread: k, step: 0.3 }); const c = ramp(s, 3, 5.4); crown(172, lerp(-60, 6, c), 1.4, GOLD, c); rays(172, -7, 30, 52, 20, GOLD, 0.8 * ramp(s, 4.6, 6), 1.4); // 得了统治的权柄
    },
    fourth({ s, now }) {
      sky(0.45); hills(196, L, R, 0.5); ground(206, '#231a26'); const st = Math.abs(Math.sin(now * 2.4)); haze(230, 130, 230, 150, 0.8, BAD); const chew = 0.25 + 0.75 * Math.abs(Math.sin(now * 3)); for (const [x, k] of [[30, 0.8], [348, 1], [-120, 0.9], [500, 1]]) towns(() => 234, [[x, k]]); at(0, st * -2, 0, () => fourthB(158, 254, 1.28, now, { open: chew, step: 1.1 }));
      for (let n = 0; n < 44; n++) { const [a, b, c, d] = RND[n + 60], x = 20 + a * 380, up = Math.abs(Math.sin(now * 2.4 + n)) * 9 * c; at(x, 250 + b * 34 - up, n, () => { path([[-5 - c * 5, 3], [0, -5 - d * 4], [6 + c * 4, 4]]); g.closePath(); fill('#3b4470'); ink(SAND, 0.95, 1); }); } // 踩碎的墙砖
    },
    horns({ s, now, p, B }) {
      const z = lerp(1, 2.5, p.near), pl = B.p.near ? 1 : p.pull; sky(0.5); haze(200, 150, 260, 180, 0.6, BAD); at(200, lerp(0, 138, p.near), 0, () => { g.scale(z, z); g.translate(-200, lerp(0, -160, p.near));
        shape([[-140, 330], [-60, 196, 200, 192], [460, 196, 540, 330]]); g.closePath(); fill('#3c4258'); ink(IRON, 1, 2); for (let r = 0; r < 4; r++) for (let n = 0; n < 22; n++) { const x = -40 + n * 23 + (r % 2) * 11, y = 206 + r * 15 + ((x - 200) / 100) ** 2 * 6; g.beginPath(); g.arc(x, y, 11, 0.2, 2.9); ink(IRON, 0.45, 1); }
        // 十只角一排；中间冒出一只小的，挨着它的三只连根拔起
        for (let n = 0; n < 10; n++) { const x = 44 + n * 34.6, u = (x - 200) / 156, y = 204 + u * u * 18, gone = n >= 5 && n <= 7, t = gone ? ramp(pl, 0.45 + (n - 5) * 0.12, 0.76 + (n - 5) * 0.12) : 0; if (gone && t > 0) { ell(x, y - 2, 13, 5); fill('#161a2a'); ink(BAD, 0.9, 1.4); } const f = [[2, 118, -0.35], [48, 70, 0.4], [66, 130, 0.75]][n - 5] ?? [0, 0, 0], X = x + t * f[0], Y = y - Math.sin(t * 1.7) * f[1]; g.globalAlpha = gone ? 1 - p.near : 1; at(X, Y, u * 0.5 + t * f[2], () => { if (t > 0) for (const d of [-7, -2, 3, 8]) shape([[d, 0], [d * 1.4, 10, d * 2, 17]]), ink('196,150,110', 1, 2); horn(0, 0, 0, 92 + (n % 3) * 12, 11, u < 0 ? -0.16 : 0.16); }); g.globalAlpha = 1; }
        const h = 92 * ramp(pl, 0.1, 0.55); if (h > 2) bigHorn(200, 206, h, now, { talk: p.near }); });
      if (p.near > 0.4) for (const e of [0, Math.PI]) wave(200, 210, e, now, BAD, (p.near - 0.4) * 1.6, 6, 190, 0.6);
    },
    throne({ s, now, p }) {
      sky(0.8); const r = p.river, y = 96; ground(196, '#1b1a34'); for (const [x, k] of [[36, 0.62], [104, 0.72], [296, 0.72], [364, 0.62], [-40, 0.56], [440, 0.56]]) { haze(x, 150, 50, 60, 0.7); throne(x, 178, k, ['#5a4526', '#7a5e34']); }
      if (r > 0.01) { hosts(206, r, now); const w = (q) => lerp(16, 74, q * q), S = [], T = []; for (let q = 0; q <= r + 0.001; q += 0.04) { const x = 200 + Math.sin(q * 5 - now * 0.5) * 9 * q, yy = lerp(168, 310, q); S.push([x - w(q), yy]); T.push([x + w(q), yy]); } if (S.length > 1) { path([...S, ...T.reverse()]); g.closePath(); const q = g.createLinearGradient(0, 168, 0, 300); q.addColorStop(0, '#ffd48a'); q.addColorStop(0.5, '#ee7a36'); q.addColorStop(1, '#a8391f'); fill(q); ink('255,226,150', 1, 2); for (let n = 0; n < 22; n++) { const t = (now * 0.22 + n / 22) % 1; if (t > r) continue; const x = 200 + (RND[n][0] - 0.5) * w(t) * 1.5, yy = lerp(168, 300, t); flame(x, yy, 3 + t * 8, 9 + t * 22, now, 0.9, n); } } }
      ancient(200, y, 1, now, p.sit);
    },
    books({ s, now }) {
      sky(0.7); haze(200, -20, 320, 160, 1.6, SNOW); ground(222, '#1b1a34'); [[-10, 82], [80, 60], [320, 60], [410, 82]].forEach(([x, y]) => { throne(x, y + 32, 0.62, ['#5a4526', '#7a5e34']); light(x, y + 26, 5, HOLY, 1); }); ancient(200, 34, 0.6, now);
      [[200, 158, 1.4, 0.4], [82, 184, 0.86, 1.4], [318, 184, 0.86, 1.8], [-40, 200, 0.8, 2], [440, 200, 0.8, 2.2]].forEach(([x, y, k, t]) => scroll(x, y, k, ramp(s, t, t + 2.4))); hosts(230, 1, now, HOLY, 90);
    },
    burn({ s, now }) {
      sky(0.4); ground(236, '#241720'); const k = ramp(s, 1.6, 5.4); shaft(196, 236, 60, 0.7 * (1 - k * 0.5), now); haze(200, 170, 260, 160, 1.1 * k + 0.2, FIRE); // 兽倒下，身子慢慢化成火星
      const t = ramp(s, 0.4, 2); g.globalAlpha = 1 - ramp(s, 3.2, 6) * 0.92; at(166, 252 + t * 6, 0, () => { g.scale(1, lerp(1, 0.62, t)); fourthB(0, 0, 1.08, now * 0.2, { open: lerp(0.8, 0.1, t), step: 0, little: 1 }); }); g.globalAlpha = 1;
      if (k > 0) for (let n = 0; n < 17; n++) flame(34 + n * 20.5, 256 + (n % 3) * 7, 15, (76 + RND[n][0] * 76) * k, now, 1, n * 1.7); for (let n = 0; n < 40; n++) { const u = (now * 0.24 + RND[n][0]) % 1; ell(40 + RND[n][1] * 320 + Math.sin(u * 8 + n) * 9, lerp(230, 10, u), 1.9, 1.9); fill(`rgba(255,206,130,${k * Math.sin(Math.PI * u)})`); }
    },
    rest({ s, now }) {
      sky(0.8); hills(150, L, R, 0.7); ground(158, '#1c2138'); const k = ramp(s, 0.8, 4); [[74, 214, 0.56, lionB, { keep: 0, step: 0 }], [288, 208, 0.54, leopardB, { step: 0 }], [170, 278, 0.6, bearB, { ribs: 0 }]].forEach(([x, y, z, f, o], n) => { g.globalAlpha = lerp(1, 0.75, k); f(x, y, z, now, o); g.globalAlpha = 1; const t = ramp(s, 0.6 + n * 0.5, 3.4 + n * 0.5), cx = x + [30, 44, 48][n], cy = [y - 108, y - 104, y - 104][n]; crown(lerp(cx, 200 + (n - 1) * 44, t), lerp(cy, 20, t), lerp(0.85, 1.1, t)); }); haze(200, 0, 200, 70, 1.5 * k, SNOW);
      for (const [x, y] of [[128, 214], [362, 208], [244, 276]]) lamp(x, y, 34, now, 1, 0.8); // 寿命还延长了一段：身边的灯没有灭
    },
    clouds({ s, now, p, B }) {
      const k = p.come, v = p.given; sky(0.9); haze(200, 60, 360, 190, 0.7 + 0.6 * v); ancient(334, 72, 0.66, now); const x = lerp(-90, lerp(206, 178, v), k), y = lerp(150, lerp(96, 104, v), k);
      const cloud = (cx, cy, w, a) => { for (const [dx, dy, r] of [[-0.95, 0.2, 0.55], [0.95, 0.22, 0.5], [-0.42, -0.06, 0.7], [0.45, -0.03, 0.68], [0, 0.12, 0.85]]) { ell(cx + dx * w, cy + dy * w * 0.6, w * r, w * r * 0.52); g.globalAlpha = a; fill('#b9c6e6'); g.globalAlpha = 1; for (let n = 0; n < 3; n++) { ell(cx + dx * w, cy + dy * w * 0.6 + n * 2, w * r * (1 - n * 0.2), w * r * 0.52 * (1 - n * 0.2), 0, Math.PI, TAU); ink('255,255,255', a * (0.9 - n * 0.25), 1.3); } } };
      for (let n = 0; n < 6; n++) cloud(x - 130 + n * 44 + Math.sin(now * 0.5 + n) * 4, y + 40 + (n % 2) * 14, 36, 0.92); haze(x, y, 96, 90, 1.7, HOLY); light(x, y, 15, '255,250,232', 1); ring(x, y, 24, GOLD, 1, 2.6); ring(x, y, 31 + Math.sin(now * 1.2), HOLY, 0.7, 1.2);
      if (v > 0.01) { crown(lerp(300, x, v), lerp(50, y - 28, v), 1.35); rays(x, y, 38, 38 + 44 * v, 28, GOLD, 0.95 * v, 1.7); } ground(208, '#18203e'); for (let n = 0; n < 130; n++) { const [a, b] = RND[n], X = -160 + a * 720, Y = 218 + b * 58, t = cl(v * 1.6 - Math.abs(X - x) / 520); folk(X, Y - t * 3, lerp(0.35, 1, t), 2.2 + b, TRIBES[n % 6]); if (t > 0.5 && n % 5 === 0) { seg(X, Y - 6, lerp(X, x, 0.45), lerp(Y - 6, y + 40, 0.45), TRIBES[n % 6], 0.5 * t, 1); } }
    },
    ask({ s, now }) {
      sky(0.9); haze(334, 30, 170, 110, 0.8, SNOW); ancient(352, 44, 0.34, now); ground(204, '#18203e'); hosts(212, 0.6, now, HOLY, 80); const k = ramp(s, 0.4, 3.4), x = lerp(60, 146, k); const q = Math.sin(now * 13) * 1.3 * (1 - k); haze(x, 222, 70, 60, 1); gold(x + q, 222, 1, 11); for (let m = 0; m < 3; m++) ring(x + q, 222, 19 + m * 8, k > 0.8 ? GOLD : BAD, 0.8 - m * 0.2, 1.4);
      bubble(lerp(76, 122, k), 108, 74, 48, BAD, 1, () => { const X = lerp(76, 122, k); [[lionB, -44, 20, { keep: 1, step: 0 }], [bearB, 4, 40, { ribs: 0 }], [leopardB, 46, 14, { step: 0 }], [fourthB, -8, 0, { step: 0 }]].forEach(([f, dx, dy, o]) => f(X + dx, 122 + dy * 0.6, 0.26, now, o)); }); for (const [a, b, r] of [[x - 4, 168, 5], [x - 1, 188, 3.4]]) { ell(a, b, r, r); fill('#141b36'); ink(BAD, 0.95, 1.3); }
      haze(266, 206, 90, 90, 1.5, HOLY); light(266, 204, 13, HOLY, 1); ring(266, 204, 22, HOLY, 0.9, 1.6); ring(266, 204, 30, HOLY, 0.4, 1); wave(x, 220, 0, now, GOLD, ramp(s, 2.6, 3.8), 3, 60, 0.45); wave(266, 204, Math.PI, now, HOLY, ramp(s, 4.4, 5.6), 3, 64, 0.45);
    },
    four({ s, now }) {
      sky(0.9); hills(150, L, R, 0.7); ground(232, '#241d2e'); [[62, lionB, { keep: 1, step: 0 }, '236,190,110'], [154, bearB, { ribs: 0 }, '226,150,110'], [246, leopardB, { step: 0 }, '150,176,236'], [338, fourthB, { step: 0, open: 0.4 }, BAD]].forEach(([x, f, o, c], n) => { const t = ramp(s, 0.4 + n * 0.8, 2.6 + n * 0.8), h = 74 * t; f(x - 6, 116, 0.42, now, o); g.setLineDash([2, 5]); seg(x, 122, x, 232 - h - 34, c, 0.9 * t, 1.4); g.setLineDash([]); shape([[x - 32, 236], [x - 25, 232 - h * 0.7, x - 17, 232 - h], [x + 17, 232 - h], [x + 25, 232 - h * 0.7, x + 32, 236]]); g.closePath(); fill('#3a3044'); ink(SAND, 1, 1.4); for (let m = 1; m < 5; m++) if (h > m * 15) seg(x - 24, 232 - m * 14, x + 22, 236 - m * 14, SAND, 0.3, 1); if (t > 0.05) king(x, 232 - h - 11, KING, t, 8.5); });
    },
    saints({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 4); shaft(200, 214, 90, 0.7, now); crown(200, lerp(-60, 118, k), 3); haze(200, 100, 150, 110, 1.3 * k); rays(200, 92, 76, 130, 30, GOLD, 0.7 * k, 1.6); far(212, 0.6, '#1a2342'); g.fillStyle = '#1a2342'; g.fillRect(L, 216, R - L, 400); for (let n = 0; n < 150; n++) { const [a, b] = RND[n], x = -160 + a * 720, y = 214 + b * 62, t = cl(k * 1.7 - Math.abs(x - 200) / 560); saint(x, y, lerp(0.35, 1, t), 2.6 + b * 1.6); if (n % 4 === 0) seg(x, y - 5, lerp(x, 200 + (x - 200) * 0.2, 0.7 * t), lerp(y - 5, 128, 0.7 * t), GOLD, 0.45 * t, 1); }
      for (let n = 0; n < 5; n++) { const t = (now * 0.12 + n / 5) % 1; g.beginPath(); g.ellipse(200, 214, 60 + t * 420, 20 + t * 130, 0, Math.PI, TAU); ink(GOLD, 0.6 * Math.sin(Math.PI * t) * k, 1.4); } // 一圈一圈往外，没有尽头
    },
    bigger({ s, now }) {
      sky(0.45); haze(200, 120, 260, 170, 0.7, BAD); shape([[-140, 330], [-60, 206, 200, 200], [460, 206, 540, 330]]); g.closePath(); fill('#3c4258'); ink(IRON, 1, 2); for (let r = 0; r < 4; r++) for (let n = 0; n < 22; n++) { const x = -40 + n * 23 + (r % 2) * 11, y = 214 + r * 15 + ((x - 200) / 100) ** 2 * 6; g.beginPath(); g.arc(x, y, 11, 0.2, 2.9); ink(IRON, 0.45, 1); } const k = ramp(s, 0.4, 4.4); for (let n = 0; n < 7; n++) { const x = [34, 72, 110, 146, 266, 312, 358][n], u = (x - 200) / 156; horn(x, 212 + u * u * 16, u * 0.5, 62 + (n % 3) * 9, 10, u < 0 ? -0.16 : 0.16); } for (const x of [244, 288, 334]) { ell(x, 214 + ((x - 200) / 156) ** 2 * 16, 9, 3.4); fill('#161a2a'); ink(BAD, 0.8, 1.2); } bigHorn(200, 214, lerp(74, 208, k), now, { talk: 1 });
    },
    war({ s, now, p, B }) {
      const w = p.win, j = p.judge; sky(lerp(0.5, 0.9, j)); ground(214, '#1d1a30'); if (j > 0.01) { haze(200, 10, 340 * j, 190 * j, 1.7 * j, SNOW); ancient(262, lerp(-60, 62, j), 0.72, now, 1); } const h = lerp(120, lerp(178, 66, j), Math.max(w, j)); haze(74, 170, 130, 130, 0.8 * (1 - j * 0.8), BAD); g.globalAlpha = 1; bigHorn(74, 246, h, now, { a: lerp(1, 0.5, j), talk: 1 - j });
      if (j < 0.5) for (let n = 0; n < 9; n++) { const t = (now * 0.7 + n / 9) % 1, x = lerp(112, 390, t), y = 130 + n * 13 + t * 20; seg(x, y, x + 26, y + 3, BAD, (1 - j * 2) * Math.sin(Math.PI * t), 2.4); } wave(80, 200, 0, now, BAD, 1 - j, 5, 210, 0.5);
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 30], x0 = 158 + a * 250 + (n % 9 === 0 ? 150 : 0), y = 150 + b * 118, hit = cl(w * 1.7 - (x0 - 158) / 260 + c * 0.2 - 0.3), back = w * 26, fallen = j > 0 ? hit * 0 : hit, x = x0 + back * (1 - j), yy = lerp(y, Math.max(y, 232 + b * 40), fallen); if (fallen > 0.5) { ring(x, yy, 3.4, PALE, 0.7, 1.1); } else saint(x, yy, lerp(1, 0.45, fallen), 3 + j * 1.4); }
      if (j > 0.5) { crown(312, lerp(80, 172, ramp(j, 0.5, 1)), 1.7, GOLD, 1); rays(312, 160, 34, 58, 20, GOLD, (j - 0.5) * 2, 1.4); }
    },
    trample({ s, now }) {
      sky(0.45); const st = Math.abs(Math.sin(now * 1.7)), H = (x) => 226 + ((x - 200) / 230) ** 2 * 26, S = []; for (let x = L; x <= R; x += 10) S.push([x, H(x)]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1f2440'); ink(SAND, 1, 1.6); const k = ramp(s, 0.4, 5.6), X = lerp(-40, 150, k); haze(X + 60, 120, 230, 150, 0.8, BAD); towns(H, [[20, 1], [100, 0.9], [180, 1.1], [262, 1], [342, 1.1], [430, 1], [-70, 1], [520, 1]].filter(([x]) => x > X + 120));
      for (let n = 0; n < 60; n++) { const [a, b, c, d] = RND[n + 60], x = -80 + a * 480; if (x > X + 120) continue; at(x, H(x) + 4 + b * 22 - st * 5 * c, n, () => { path([[-6 - c * 4, 3], [0, -6 - d * 4], [7 + c * 3, 4]]); g.closePath(); fill('#3b4470'); ink(SAND, 0.9, 1); }); } at(X, H(X) - st * 4 + 8, 0, () => fourthB(0, 0, 1.35, now, { open: 0.3 + 0.7 * st, step: 1.4, bronze: 1, little: 1 })); for (let n = 0; n < 5; n++) { const x = 220 + n * 8; g.beginPath(); path([[x, H(200) + 2], [x + 14 + n * 9, H(200) + 18 + n * 6], [x + 6 + n * 14, H(200) + 40]]); ink(BAD, 0.7 * k, 1.6); }
    },
    kings({ s, now }) {
      sky(0.8); ground(226, '#1d1a30'); const T = (n) => ramp(s, 0.2 + n * 0.22, 1.4 + n * 0.22), e = ramp(s, 3, 5.2), c = KING; for (let n = 0; n < 10; n++) { const x = 34 + n * 36.8, t = T(n), fall = n >= 4 && n <= 6 ? ramp(s, 4.6 + (n - 4) * 0.5, 5.8 + (n - 4) * 0.5) : 0, h = 78 + (n % 3) * 12; if (t <= 0) continue; at(x, 232, fall * (n === 4 ? -1.45 : 1.45), () => { horn(0, 0, 0, h * t, 11, n < 5 ? -0.12 : 0.12, fall > 0.5 ? '#6b6470' : '#b9a27a'); if (fall < 0.4) king(n < 5 ? -9 * t : 9 * t, -h * t - 12, c, t * (1 - fall * 2.5), 5.4); }); if (fall > 0.5) { crown(x + (n === 4 ? -26 : 26), 264 + (n % 2) * 8, 0.7, GOLD, 0.8); } }
      if (e > 0) { bigHorn(200, 236, 150 * e, now, { talk: 1 }); crown(209, 236 - 150 * e - 3, 1.35, GOLD, e); }
    },
    times({ s, now }) {
      // 日、月和一格格的节期排成一圈；红的一搅，全乱了。底下是一个、两个、半个太阳：一载、二载、半载
      sky(0.8); const k = ramp(s, 1.4, 4.4), cx = 268, cy = 104; haze(cx, cy, 140, 130, 0.6); ring(cx, cy, 84, GOLD, 0.9 * (1 - k * 0.6), 1.8); ring(cx, cy, 56, GOLD, 0.6 * (1 - k * 0.6), 1.2); for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 90], t = (n / 12) * TAU - 1.57, r = 70 + (a - 0.5) * 54 * k, tt = t + (b - 0.5) * 1.3 * k, x = cx + Math.cos(tt) * r, y = cy + Math.sin(tt) * r; if (n % 3 === 0) { haze(x, y, 28, 28, 0.8); ell(x, y, 9, 9); fill('#ffe29e'); for (let m = 0; m < 8; m++) seg(x + Math.cos(m * 0.785) * 11, y + Math.sin(m * 0.785) * 11, x + Math.cos(m * 0.785) * 15, y + Math.sin(m * 0.785) * 15, '255,226,158', 1, 1.3); } else { ell(x, y, 8, 8); fill('#1c2648'); ink(LAMP, 1, 1.2); g.save(); ell(x, y, 8, 8); g.clip(); ell(x + (n % 3 === 1 ? 6 : -6) + k * (c - 0.5) * 14, y, 8, 8); fill('#dfe8ff'); g.restore(); } }
      ground(226, '#1d1a30'); bigHorn(86, 236, 158, now, { talk: 1 }); for (let n = 0; n < 5; n++) { const S = []; for (let q = 0; q <= k + 0.001; q += 0.05) S.push([lerp(110, cx, q) + Math.sin(q * 6 + n) * 10, lerp(150 + n * 9, cy + (n - 2) * 22, q)]); if (S.length > 1) { path(S); ink(BAD, 0.9, 1.6); } }
      wave(96, 190, -0.4, now, BAD, 1, 4, 90, 0.5); for (let n = 0; n < 16; n++) { const x = 160 + n * 15, y = 212 + (n % 3) * 5; saint(x, y, lerp(1, 0.4, k), 3); } [0, 1, 2].forEach((n) => { const t = ramp(s, 4.2 + n * 1.1, 5.4 + n * 1.1); if (t <= 0) return; const c = '255,196,120', Y = 250, sun = (u, half) => { g.save(); if (half) { g.beginPath(); g.rect(u - 20, Y - 20, 20, 40); g.clip(); } ell(u, Y, 7.5, 7.5); fill('#e8a860'); for (let m = 0; m < 10; m++) { const q = ((m + 0.5) / 10) * TAU; seg(u + Math.cos(q) * 10, Y + Math.sin(q) * 10, u + Math.cos(q) * 14, Y + Math.sin(q) * 14, c, 1, 1.4); } g.restore(); if (half) seg(u, Y - 8, u, Y + 8, c, 1, 1.4); }; g.globalAlpha = t; for (const u of [[150], [212, 246], [312]][n]) sun(u, n === 2); g.globalAlpha = 1; }); // 一个、两个、半个太阳
    },
    court({ s, now }) {
      sky(0.8); const k = ramp(s, 1.4, 5); haze(200, 0, 360, 170, 1.4, SNOW); ground(232, '#1b1a34'); ancient(200, 34, 0.55, now); for (const x of [48, 112, 288, 352, -30, 430]) { throne(x, 104, 0.5, ['#5a4526', '#7a5e34']); light(x, 98, 5, HOLY, 1); } const h = 116; g.globalAlpha = 1; if (k < 0.98) bigHorn(200, 250, h * lerp(1, 0.7, k), now, { a: 1 - k, talk: 0.3 }); shaft(200, 246, 46, 0.7 * k, now); // 角碎了，一片片散掉，什么也不剩
      for (let n = 0; n < 46; n++) { const [a, b, c, d] = RND[n + 40], t = ramp(k, a * 0.4, 0.5 + a * 0.5); if (t <= 0) continue; const x = 200 + (b - 0.5) * lerp(46, 270, t), y = lerp(250 - c * h, 256 + d * 22, t); at(x, y, n + t * 4, () => { path([[-5, 3], [0, -6], [6, 4]]); g.closePath(); g.globalAlpha = 1 - t * 0.55; fill('#a83a34'); ink('255,196,160', 1, 1); g.globalAlpha = 1; }); } const u = ramp(s, 0.6, 3.4); crown(200, lerp(134, 112, u), 1.4, GOLD, 1); rays(200, 101, 30, 48, 18, HOLY, 0.9 * u, 1.3);
    },
    people({ s, now }) {
      day(0.7); const k = ramp(s, 0.4, 4.6); haze(200, 150, 420, 230, 1.3 * k); rays(200, 160, 60, 560, 40, GOLD, 0.24 * k, 1.8); const H = (x) => 190 + ((x - 200) / 260) ** 2 * 26, S = []; for (let x = L; x <= R; x += 10) S.push([x, H(x)]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c2748'); ink(GOLD, 1, 1.8); towns(H, [[30, 1], [96, 0.8], [306, 0.8], [372, 1], [-60, 1], [460, 0.9]]); // 天下的王冠，从四面聚到这一大群人中间
      for (let n = 0; n < 8; n++) { const a = (n / 7) * Math.PI, t = ramp(s, 0.4 + (n % 4) * 0.4, 3.6 + (n % 4) * 0.4), x = lerp(200 + Math.cos(a) * 236, 200 + Math.cos(a) * 88, t), y = lerp(190 - Math.sin(a) * 190, 176 - Math.sin(a) * 96, t); crown(x, y, 1.05, GOLD, 1); } for (let n = 0; n < 220; n++) { const [a, b] = RND[n % 320], x = 200 + (a - 0.5) * lerp(200, 620, k), y = 206 + ((b + n * 0.09) % 1) * 72; saint(x, y, 1, 2.6 + (n % 3) * 0.6); } light(200, 150, 10 + 8 * k, HOLY, k); haze(200, 150, 90, 80, 1.6 * k, HOLY);
    },
    kept({ s, now }) {
      sky(1); moon(338, 56, 1); far(196, 0.7); palace(1, [-340, -240, -140, -40, 18, 382, 440, 540, 640, 740]); const k = ramp(s, 0.8, 5), x = 200, y = 206, c = [231, 191, 106].map((v, n) => Math.round(lerp([226, 226, 236][n], v, 0.35 + 0.35 * k))).join(); bubble(200, lerp(92, 172, k), lerp(120, 22, k), lerp(62, 18, k), lerp(0, 1, k) > 0.6 ? GOLD : BAD, 1 - ramp(k, 0.75, 1), () => { const z = lerp(0.34, 0.07, k), Y = lerp(124, 180, k); lionB(200 - 150 * z * 1.4, Y, z, now, { step: 0 }); bearB(200 - 40 * z, Y + 26 * z, z, now, { ribs: 0 }); fourthB(200 + 130 * z, Y, z, now, { step: 0, little: 1 }); });
      haze(x, y, 110, 90, 1); light(x - 26 * k, y, 9, c, 1); if (k > 0.6) { const a = (k - 0.6) * 2.5; scroll(x + 20, y + 14, 0.72, 0, a); g.globalAlpha = a; for (const d of [-7, 7]) seg(x + 12.5, y + 14 + d, x + 27.5, y + 14 + d, '110,60,56', 1, 2.4); g.globalAlpha = 1; } jar(96, 246, 30, 1); lamp(306, 246, 60, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
