// 《瑜伽经》第 3 章（神通品）的画面。说法照第 1、2 章：心 = 一汪水，观者 = 不动的金光，念头 = 蓝白波纹，烦恼 = 红，修行的人 = 蓝白光加草垫。
// 先是八支的后三支，再是心的三种转变；中间那些能力只照经文画它说的东西，不渲染；然后是「它们是障碍」「连这个也放下」。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part } from './dhammapada-2.js';
import { more } from './yoga-sutras-2.js';

export const BEATS = [
  { at: '第六支是专注', set: 'tie', dur: 6.5 },
  { at: '第七支是冥想', set: 'pour', dur: 7 },
  { at: '第八支是三昧', set: 'only', dur: 6.5 },
  { at: '三样合在同一个对象上', set: 'joined', dur: 7 },
  { at: '总制要一层一层地用上去', set: 'steps', dur: 7 },
  { at: '这三支更靠里面', set: 'within', dur: 7.5 },
  { at: '心往外散的印记被压下去', set: 'press', dur: 7 },
  { at: '心就能一直平静地流', set: 'glide', dur: 7 },
  { at: '慢慢只剩下一样', set: 'oneleft', dur: 7 },
  { at: '刚过去的念头和刚升起的念头', set: 'alike', dur: 7 },
  { at: '外面的东西也这样变', set: 'clay', dur: 8 },
  { at: '就能知道过去和未来', set: 'times', dur: 7.5 },
  { at: '就能听懂一切众生的声音', set: 'cries', dur: 7.5 },
  { at: '直接看见心底留下的印记', set: 'before', dur: 7 },
  { at: '对着别人的心念', set: 'other', dur: 7 },
  { at: '对着身体的形色', set: 'unseen', dur: 7 },
  { at: '业有熟得快的', set: 'burn', dur: 7.5 },
  { at: '就得到大象那样的力气', set: 'might', dur: 7 },
  { at: '把里面的光投过去', set: 'reach', dur: 7.5 },
  { at: '对着太阳', set: 'heavens', dur: 9 },
  { at: '对着肚脐那里的轮', set: 'wheel', dur: 7 },
  { at: '对着喉咙的凹处', set: 'thirst', dur: 7 },
  { at: '对着头顶的光', set: 'crown', dur: 7.5 },
  { at: '对着心脏', set: 'heart', dur: 7 },
  { at: '心再干净，也不是观者', set: 'tell', dur: 7 },
  { at: '平常感觉不到的东西', set: 'five', dur: 7.5 },
  { at: '对三昧来说，这些是障碍', set: 'wall', dur: 7.5 },
  { at: '心就能进到别人的身体里', set: 'enter', dur: 7 },
  { at: '水、泥、荆棘都沾不上他', set: 'over', dur: 7.5 },
  { at: '身体就发出光来', set: 'blaze', dur: 6.5 },
  { at: '心里想着棉絮的轻', set: 'fluff', dur: 7.5 },
  { at: '心真的到了身体外面', set: 'outside', dur: 7 },
  { at: '对着地、水、火、风、空', set: 'five5', dur: 8.5 },
  { at: '看透了感官', set: 'swift', dur: 7.5 },
  { at: '只要看清了最干净的心', set: 'master', dur: 7.5 },
  { at: '连这个也不抓着', set: 'roast', dur: 7.5 },
  { at: '天上的住客来邀请你', set: 'invite', dur: 7.5 },
  { at: '一个个刹那', set: 'drops', dur: 7 },
  { at: '两样东西，种类、特征', set: 'twins', dur: 7.5 },
  { at: '这种知识能把人渡过去', set: 'across', dur: 7.5 },
  { at: '心和原人一样干净的时候', set: 'equal', dur: 7.5 },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, seg, sky } = K;
  const Y = more(K), { bank, bird, boat, bowl, braid, cloud, crystal, cut, dash, deer, dim, dust, fire, flame, flower, glow, ground, gust, hall, hoard, hut, lake, lamp, lion, lotus, mangoes, mat, mind, mirror, night, open, orb, ox, pad, peak, pot, prints, reeds, rope, roots, seed, seer, shape, shore, sit, smoke, soil, stem, swan, thorn, tree, tufts, vine, words } = Y;
  const HIDE = '#4a567c', FAR = '#333e62';
  const hatch = Y.hatch;
  // 大象、乌龟：照《慈经》那一章的画法
  const leg = (x, y, w, swing, c = HIDE, toes = 3, a = 1) => at(x, y, swing, () => { shape([[-w * 0.6, 0], [-w * 0.55, -y * 0.5, -w * 0.42, -y * 0.86], [-w * 0.6, -y], [w * 0.6, -y], [w * 0.42, -y * 0.86], [w * 0.55, -y * 0.5, w * 0.6, 0]]); fill(c); ink(LAMP, a, 1.2); for (let n = 0; n < toes; n++) { g.beginPath(); g.arc(-w * 0.38 + (n * w * 0.76) / Math.max(1, toes - 1), -y, w * 0.15, Math.PI, TAU); ink(GOLD, 0.8 * a, 0.8); } });
  const EL = [[-54, -34], [-66, -66, -46, -86], [-22, -100, 6, -88], [18, -82, 26, -92], [38, -106, 54, -92], [64, -82, 64, -64], [66, -42, 68, -26], [70, -12, 80, -12], [86, -14, 84, -20], [92, -14, 84, -5], [66, 2, 58, -18], [54, -32, 50, -44], [44, -40, 38, -44], [32, -30, 18, -28], [-10, -20, -34, -26], [-48, -26, -54, -34]];
  const elephant = (x, y, k, t, { mark = 0, a = 1, now = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const was = g.globalAlpha; g.globalAlpha = was * a; const w = (n) => Math.sin(t + n) * 0.17;
    leg(-30, -36, 19, w(0), FAR); leg(24, -36, 18, w(3.3), FAR); shape([[-56, -70], [-68, -56, -64, -36]]); ink(LAMP, 0.9, 1.5); seg(-64, -37, -66, -29, LAMP, 0.8, 2);
    leg(-42, -38, 21, w(2.7)); leg(10, -38, 20, w(5.7));
    shape(EL); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.6); hatch(EL, -80, 90, -54, -18, 0.22);
    for (let n = 0; n < 8; n++) { const q = n / 8; seg(lerp(57, 59, q), lerp(-52, -14, q), lerp(65, 67, q), lerp(-54, -16, q), LAMP, 0.45, 0.8); }
    shape([[50, -48], [62, -34, 76, -42], [64, -42, 56, -54]]); g.closePath(); fill('#d9cfae'); ink('255,244,214', 1, 1);
    const f = Math.sin(now * 1.1) * 2; shape([[32, -84], [10 - f, -92, 2 - f, -66], [2 - f, -44, 18, -36], [32, -44, 36, -64], [38, -76, 32, -84]]); g.closePath(); fill('#2c3d69'); ink(LAMP, 1, 1.3); for (let n = 1; n < 4; n++) { shape([[30 - n * 2, -78 + n * 3], [14 - f + n * 3, -76 + n * 3, 13 + n * 2, -46 + n]]); ink(LAMP, 0.3, 0.7); }
    ell(50, -70, 1.7, 1.7); fill(`rgba(${GOLD},1)`); shape([[45, -73], [50, -77, 55, -72]]); ink(LAMP, 0.8, 0.9);
    if (mark > 0.01) for (const [fx, fy, r] of [[-38, -72, 7], [-20, -80, 6], [-24, -58, 7.5], [-6, -70, 7], [-44, -50, 6], [44, -88, 5], [57, -80, 4]]) flower(fx, fy, r, mark);
    g.globalAlpha = was;
  });
  const tortoise = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 9]) { g.beginPath(); g.roundRect(e, -7, 7, 7, 2); fill(FAR); ink(LAMP, 1, 1); } shape([[17, -9], [27, -18, 32, -11], [32, -5, 17, -4]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.1); ell(28, -11, 0.9, 0.9); fill(`rgba(${GOLD},1)`); shape([[-20, -5], [-17, -25, 1, -25], [18, -24, 21, -5]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); shape([[-9, -5], [-9, -17, 1, -18], [11, -17, 11, -5]]); ink(LAMP, 0.7, 0.9); seg(1, -18, 1, -25, LAMP, 0.7, 0.9); seg(-9, -13, -17, -15, LAMP, 0.7, 0.9); seg(11, -13, 18, -15, LAMP, 0.7, 0.9); });
  const grass = () => tufts(236, 268, 20);

  return {
    // 小船在水上乱漂；一根绳子把它系在木桩上，它就停住了
    tie({ s, now }) {
      const k = ramp(s, 1.4, 4.6); shore(140, now, 0.8 * (1 - k) + 0.05); bank(232); const w = 1 - k, x = 214 + Math.sin(now * 1.5) * 74 * w, y = 188 + Math.cos(now * 2.1) * 15 * w; path([[78, 250], [80, 168], [94, 166], [96, 250]]); g.closePath(); fill('#5a4034'); ink(ORA, 1, 1.6); ell(87, 167, 7, 2.6); fill('#7a5a46'); ink(ORA, 1, 1.1); const P = curve(94, 184, (94 + x) / 2, 206 - 16 * k, x - 54, y - 8, 22); if (k > 0.02) { Y.rope(part(P, ramp(s, 1.2, 2.4)), '206,170,116', 1, 4); for (const d of [0, 5]) seg(77, 182 + d, 97, 180 + d, '206,170,116', 1, 3); } boat(x, y, 1.12, Math.sin(now * 2) * 0.14 * w); glow(x, y - 20, 56, 46, k > 0.6 ? GOLD : LAMP, 0.5); mind(x, y - 18, 9.6, now, { gold: 0.5 * k });
    },
    // 一罐油倒进灯里，一条线不断；灯火越来越稳、越来越高
    pour({ s, now }) {
      night(238); const k = ramp(s, 0.4, 5.6); glow(214, 190, 80 + 130 * k, 60 + 100 * k, ORA, 0.35 + 0.4 * k); at(96, 62, 1.15, () => pot(0, 34, 78)); const P = curve(132, 80, 178, 92, 186, 226, 40); path(part(P, ramp(s, 0.1, 1.5))); ink('150,96,40', 1, 7); path(part(P, ramp(s, 0.1, 1.5))); ink('255,214,130', 1, 4.4); for (let n = 0; n < 5; n++) { const [x, y] = P[Math.floor(mod(now * 0.45 + n / 5, 1) * 40)]; if (s > 1.4) { ell(x, y, 1.6, 4); fill('rgba(255,248,220,0.95)'); } } at(196, 252, 0, () => { shape([[-74, -30], [-68, 0, -20, 4], [40, 4], [74, 0, 96, -36], [60, -22, 0, -24], [-40, -24, -74, -30]]); g.closePath(); fill('#5a3a28'); ink(ORA, 1, 1.8); }); ell(190, 226, 54, 5.5); fill('#b98338'); ink('255,226,158', 1, 1.2); flame(286, 218, 36 + 40 * k, now * (1 - 0.6 * k), 1); sit(48, 262, now, { gold: 0.6 * k });
    },
    // 只有那朵莲花在发亮；看花的人和垫子都淡得快没有了
    only({ s, now }) {
      const k = ramp(s, 0.5, 5); shore(168, now, 0.12 * (1 - k)); glow(214, 150, 60 + 160 * k, 50 + 110 * k, PINK, 0.25 + 0.35 * k); pad(152, 214, 30); pad(286, 212, 34); lotus(214, 204, 1.5 + 1.8 * k); dim(1 - 0.88 * k, () => sit(84, 256, now, { k: 1.35 }));
    },
    // 三股光从三边来，合进同一盏灯，灯一下子亮满
    joined({ s, now }) {
      night(230); const k = ramp(s, 0.3, 3.4), f = ramp(s, 3.2, 6); glow(206, 180, 60 + 260 * f, 50 + 170 * f, GOLD, 0.25 + 0.6 * f); [[24, 150, LAMP], [96, 44, '190,220,255'], [350, 34, '255,226,158']].forEach(([x, y, c], n) => { const P = curve(x, y, [110, 150, 290][n], [140, 90, 120][n], 208, 196, 34); path(part(P, k)); ink(c, 0.95 * (1 - f), 4); for (let m = 0; m < 5; m++) { const [a, b] = P[Math.floor(Math.min(k, mod(now * 0.3 + m / 5, 1)) * 34)]; light(a, b, 2.6, c, 0.9 * (1 - f)); } light(x, y, 7, c, 1 - f); }); lamp(180, 244, 2.5, now, 0.35 + 0.65 * f); if (f > 0.02) flame(212, 224, 66 * f, now, f); sit(66, 262, now, { gold: f });
    },
    // 石阶一级一级走下水里去，越往下越亮
    steps({ s, now }) {
      sky(1); hills(110, L, R, 0.7); ground(116, '#17213c'); const X = [30, 104, 178, 252, 326], T = [128, 152, 176, 200, 224]; const q = ramp(s, 0.4, 6.4) * 4, i = Math.min(3, Math.floor(q)), u = ease(q - i); X.forEach((x, n) => { const x0 = n ? x - 38 : L, x1 = n < 4 ? x + 36 : R, on = q >= n - 0.2; g.fillStyle = '#26305a'; g.fillRect(x0, T[n], x1 - x0 + 1, 600); g.fillStyle = on ? '#6b5a38' : '#3a4874'; g.fillRect(x0, T[n], x1 - x0, 7); if (n < 4) seg(x1, T[n], x1, T[n + 1], PALE, 0.9, 1.5); seg(x0, T[n], x1, T[n], on ? GOLD : PALE, 1, 2); for (let m = 0; m < 9; m++) seg(x0 + 6 + ((m * 31) % 60), T[n] + 18 + m * 9, x0 + 20 + ((m * 31) % 60), T[n] + 18 + m * 9, PALE, 0.16, 1); for (let m = 0; m < 3; m++) seg(x - 26 + m * 20, T[n] + 8, x - 14 + m * 20, T[n] + 9, on ? GOLD : PALE, 0.4, 1); }); path([[214, 194], [R, 194], [R, 700], [288, 700], [288, 224], [214, 200]]); g.closePath(); fill('rgba(40,96,170,0.42)'); for (let n = 0; n < 4; n++) { const pts = []; for (let x = 214; x <= R; x += 7) pts.push([x, 194 + n * 14 + Math.sin(x * 0.05 + now * 1.4 + n) * 1.6]); path(pts); ink(LAMP, 0.85 - n * 0.2, 1.3); } glow(340, 210, 120, 80, GOLD, 0.6 * ramp(q, 2.4, 4)); const x = lerp(X[i], X[i + 1], u), y = lerp(T[i], T[i + 1], u) - 14 - Math.sin(Math.PI * u) * 12; glow(x, y, 56, 46, LAMP, 0.5); mind(x, y, 9.4, now, { gold: q / 5 });
    },
    // 走进篱笆，走进屋里；屋后水上还有一点更远的金光
    within({ s, now }) {
      shore(128, now, 0.02, { m: 7 }); seer(352, 62, 9 + 5 * ramp(s, 4.6, 7)); mirror(352, 154, 7, 0.05, now); bank(172); const k = ramp(s, 0.4, 4.4); glow(214, 200, 110, 70, ORA, 0.55 * k); at(214, 244, 0, () => { g.beginPath(); g.rect(-70, -76, 140, 76); fill('#1b2748'); ink(PALE, 1, 1.8); g.beginPath(); g.moveTo(-92, -70); g.quadraticCurveTo(-56, -126, 0, -130); g.quadraticCurveTo(56, -126, 92, -70); g.closePath(); fill('#3c3626'); ink(STRAW, 1, 1.8); for (let n = -7; n <= 7; n++) seg(n * 5, -128, n * 12, -72, STRAW, 0.4, 0.9); g.beginPath(); g.rect(-40, -58, 80, 58); fill('#3a2c2c'); ink(ORA, 1, 1.5); }); for (let n = 0; n < 34; n++) { const x = -200 + n * 19; if (x > 60 && x < 128) continue; if (x > 330) break; seg(x, 266, x, 236, STRAW, 0.95, 3.4); } for (const y of [244, 256]) { seg(-420, y, 60, y, STRAW, 0.8, 2); seg(128, y, 330, y, STRAW, 0.8, 2); } const P = curve(20, 280, 90, 262, 214, 226, 30), [x, y] = P[Math.round(k * 30)]; glow(x, y - 6, 52, 44, LAMP, 0.5); mind(x, y - 6, 9.6, now, { gold: 0.4 * k }); const t = ramp(s, 4.6, 6.6); path(part(curve(224, 214, 290, 190, 344, 76, 26), t)); dash(() => ink(GOLD, 0.95 * (t > 0 ? 1 : 0), 1.8), [3, 5]);
    },
    // 剖开看的水：红的泡沉下去，金的沙升上来，水面停住了
    press({ s, now }) {
      sky(1); hills(74, L, R, 0.6); const k = ramp(s, 0.6, 5.6); cut(84, 226, now, 0.9 * (1 - k) + 0.01, 0.5); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 60], x = L + ((n + u) / 30) * (R - L), y = lerp(104 + v * 60, 236 + v * 16, k); glow(x, y, 20, 16, RED, 0.35 * (1 - k)); for (let m = 0; m < 7; m++) { const [a, b] = RND[n * 7 + m]; ell(x + (a - 0.5) * 42 + Math.sin(now * 2 + n) * 5 * (1 - k), y + (b - 0.5) * 22 * (1.2 - k), 1.8 + w, 1.4 + w * 0.6); fill(`rgba(${RED},0.9)`); } } for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 120], x = L + ((n + u) / 34) * (R - L), y = lerp(250, 118 + v * 70, k); glow(x, y, 26, 20, GOLD, 0.6 * k); light(x, y, 2.4 + w * 1.6, GOLD, 1); }
    },
    // 一条平平的大河，小船和花灯跟着它稳稳地往前流
    glide({ s, now }) {
      sky(1); hills(112, L, R, 0.8); bank(120); path([[L, 150], [R, 142], [R, 246], [L, 254]]); g.closePath(); fill('#1c4078'); path([[L, 150], [R, 142]]); ink(LAMP, 0.95, 1.5); path([[L, 254], [R, 246]]); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 44; n++) { const [u, v, w] = RND[n + 30], x = L + mod(u * 1240 + now * 34, 1240), y = 156 + v * 86; seg(x, y, x + 30 + w * 50, y - 0.6, LAMP, 0.5, 1.2); } const X = lerp(40, 280, ramp(s, 0, 7)); [[-150, 172, 0], [118, 176, 1], [-90, 228, 1], [96, 232, 0]].forEach(([d, y, f]) => { flower(X + d, y, 11, f ? PINK : ORA, 7); glow(X + d, y, 22, 14, ORA, 0.4); }); boat(X, 206, 1.15, 0); glow(X, 188, 64, 50, GOLD, 0.5); mind(X, 187, 10, now, { gold: 0.6 }); tree(-60, 128, 0.8, now); tree(350, 126, 0.7, now);
    },
    // 水上漂着许多灯，一盏一盏熄了，只留一盏越来越亮
    oneleft({ s, now }) {
      const k = ramp(s, 0.6, 6); shore(120, now, 0.7 * (1 - k) + 0.02); const P = [[50, 150], [118, 172], [300, 148], [352, 182], [66, 212], [146, 240], [270, 232], [340, 246], [236, 158], [20, 250]]; P.forEach(([x, y], n) => { const t = 1 - ramp(k, n * 0.085, n * 0.085 + 0.12), X = x + Math.sin(now * 1.2 + n) * 5 * (1 - k); dim(0.25 + 0.75 * t, () => lamp(X - 8, y, 1.15, now + n, t)); if (t < 0.4) smoke(X + 6, y - 12, 26, now + n, 0.7 * t + 0.25 * (1 - k)); }); glow(212, 196, 60 + 150 * k, 50 + 90 * k, ORA, 0.4 + 0.4 * k); lamp(188, 214, 1.4 + 1.5 * k, now, 1);
    },
    // 先前高高低低的浪，后来一道和一道一模一样
    alike({ s, now }) {
      sky(1); hills(120, L, R, 0.7); const k = ramp(s, 0.6, 5.4); g.fillStyle = '#12264a'; g.fillRect(L, 176, R - L, 500); for (let m = 0; m < 4; m++) { const pts = []; for (let x = L; x <= R; x += 5) { const c = (x + now * 16) / 100, n = Math.floor(c), h = lerp(8 + RND[mod(n * 7, 300)][0] * 52, 34, k), z = Math.sin(Math.PI * (c - n)); pts.push([x, 190 + m * 24 - h * z * z * (1 - m * 0.12)]); } path([...pts, [R, 700], [L, 700]]); g.closePath(); fill(['#1f4a84', '#1a3f74', '#163463', '#122a52'][m]); path(pts); ink(m ? PALE : LAMP, 0.95 - m * 0.2, m ? 1.1 : 2.4); } seer(200, 62, 9 + 3 * k); const c = now * 16; for (let n = -4; n < 9; n++) { const x = n * 100 + 50 - mod(c, 100); light(x, 146 - 2, 4.6, k > 0.7 ? GOLD : LAMP, k); }
    },
    // 一团泥 → 罐子 → 旧了裂了 → 碎片回到土里，一条金线从头穿到尾
    clay({ s, now }) {
      sky(0.9); hills(170, L, R, 0.6); soil(214); const T = (n) => ramp(s, n * 1.7 - 0.9, 0.4 + n * 1.7), M = '#7a5240'; dim(T(0), () => { path([[24, 214], [22, 188], [38, 174], [62, 172], [80, 186], [84, 214]]); g.closePath(); fill(M); ink(ORA, 1, 1.6); for (let n = 0; n < 4; n++) { path(curve(32 + n * 10, 200 - n * 4, 40 + n * 10, 194 - n * 4, 50 + n * 9, 200 - n * 3, 6)); ink(ORA, 0.5, 1.1); } }); dim(T(1), () => pot(152, 214, 72, 1, M)); dim(T(2), () => { pot(250, 214, 72, 1, '#4c4040', '176,150,140'); path([[238, 150], [246, 170], [240, 184], [250, 204]]); ink('20,14,18', 1, 2.4); path([[246, 170], [264, 180], [262, 194]]); ink('20,14,18', 1, 2); path(curve(228, 214, 232, 200, 226, 190, 8)); ink(LEAF, 1, 1.8); }); dim(T(3), () => { for (const [x, y, r, a] of [[318, 222, 13, 0.3], [342, 232, 15, 1.2], [364, 220, 11, 2.2], [336, 248, 10, 0.8], [370, 244, 12, 1.8]]) at(x, y, a, () => { path([[-r, 4], [-r * 0.4, -r * 0.7], [r * 0.8, -r * 0.5], [r, 5]]); g.closePath(); fill(M); ink(ORA, 0.95, 1.3); }); }); const x = lerp(40, 400, cl(s / 7)); path([[-420, 194], [x, 194]].concat(x > 316 ? [] : [])); ink(GOLD, 0.95, 3); glow(x, 194, 40, 34, GOLD, 0.7); light(x, 194, 5, GOLD, 1);
    },
    // 眼前一棵树；左边雾里显出它从前的种子和小苗，右边显出它以后的枯木
    times({ s, now }) {
      sky(1); hills(190, L, R, 0.6); ground(204, '#1a2440'); const k = ramp(s, 1, 5.6); tree(200, 212, 1.15, now); for (const e of [-1, 1]) for (let n = 0; n < 7; n++) glow(200 + e * (90 + n * 22), 170 + (n % 3) * 22, 60, 34, '150,166,204', 0.4 * (1 - k) + 0.1); dim(k, () => { seed(30, 236, 1.8, 0); seed(82, 236, 1.7, 1, STRAW, now); for (const [x, w] of [[30, 20], [82, 26]]) { ell(x, 246, w, 5); ink(STRAW, 0.7, 1.3); } }); dim(ramp(s, 2.6, 6.8), () => { tree(306, 212, 0.95, now, { bare: 1 }); path([[340, 244], [342, 230], [384, 226], [392, 240]]); g.closePath(); fill('#4a4048'); ink(PALE, 1, 1.4); ell(343, 237, 4, 7); fill('#7a6a5c'); ink(PALE, 1, 1.1); }); glow(200, 246, 60, 44, GOLD, 0.5 * k); sit(200, 262, now, { gold: 0.6 * k });
    },
    // 鸟、鹿、狮子、牛一起叫；乱成一团的声音分成一条一条，送到他耳边
    cries({ s, now }) {
      sky(1); hills(150, L, R, 0.6); ground(160, '#172340'); tufts(176, 262, 28); bird(74, 66, 1.7, now * 6); bird(304, 48, 1.6, now * 6 + 2); at(56, 214, 0, () => lion(0, 0, 0.8, now)); g.save(); g.translate(352, 212); g.scale(-1, 1); deer(0, 0, 0.8, now); g.restore(); const k = ramp(s, 1.6, 5.4), P = [[90, 70], [288, 52], [92, 176], [322, 170]]; P.forEach(([x, y], n) => { const c = [LAMP, '190,240,220', '255,206,128', PINK][n]; for (let m = 0; m < 16; m++) { const u = mod(m / 16 + now * 0.08, 1), a = 1 - u, w = 1 - k, X = a * x + u * 200 + Math.sin(m * 5 + n * 3 + now) * 40 * w * Math.sin(Math.PI * u), Z = a * y + u * 222 + Math.cos(m * 7 + n + now) * 34 * w * Math.sin(Math.PI * u); ell(X, Z, 2.7, 2.7); fill(`rgba(${k > 0.5 ? c : cloudy},0.95)`); } }); glow(200, 226, 60 + 30 * k, 50 + 20 * k, GOLD, 0.5 * k); sit(200, 252, now, { k: 1.2, gold: 0.6 * k });
    },
    // 水清见底：沙底的纹路里浮出一间间从前住过的小屋和灯
    before({ s, now }) {
      sky(1); hills(80, L, R, 0.6); const k = ramp(s, 0.6, 6); cut(92, 236, now, 0.5 * (1 - k) + 0.02, 1); [[46, 0.8], [126, 0.95], [214, 0.85], [294, 0.95], [366, 0.8], [-70, 0.9], [470, 0.9]].forEach(([x, z], n) => { const t = ramp(k * 3, 1.9 - (n % 5) * 0.42, 2.9 - (n % 5) * 0.42); dim(0.85 * t, () => { n % 2 ? tree(x + 30, 234, z * 0.5, now) : 0; hut(x, 234, z, now, 1); }); glow(x, 218, 46, 34, ORA, 0.4 * t); }); boat(200, 90, 1, 0); glow(200, 70, 54, 44, LAMP, 0.5); mind(200, 72, 9.4, now, { gold: 0.4 * k }); dash(() => { path([[200, 98], [200, lerp(98, 200, k)]]); ink(LAMP, 0.7, 1.5); }, [3, 5]);
    },
    // 看见了对面那人心里的一汪水，水里却看不出他想的是什么：那东西还在雾里
    other({ s, now }) {
      night(196); grass(); const k = ramp(s, 0.6, 4.6); sit(66, 250, now, { k: 1.3, gold: 0.4 * k }); mat(224, 252, 1.7); glow(224, 206, 74, 60, ORA, 0.4 * k); open(224, 252, 78, 92, () => { g.fillStyle = '#1d4a86'; g.fillRect(-60, -60, 120, 60); for (let n = 0; n < 6; n++) { const pts = []; for (let x = -56; x <= 56; x += 4) pts.push([x, -58 + n * 10 + Math.sin(x * 0.14 + now * 2.6 + n) * 3.4]); path(pts); ink(LAMP, 0.9, 1.5); } g.fillStyle = `rgba(14,20,40,${0.92 * (1 - k)})`; g.fillRect(-60, -92, 120, 92); light(-12, -30, 6.5, ORA, 1); }); dash(() => { path([[82, 226], [lerp(82, 188, k), lerp(226, 212, k)]]); ink(LAMP, 0.95, 1.8); }, [3, 5]); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 15]; glow(340 + (u - 0.5) * 70, 130 + (v - 0.5) * 70, 62, 44, '132,146,186', 0.5); } path(curve(254, 190, 290, 168, 316, 148, 16)); dash(() => ink(ORA, 0.85, 1.6), [3, 5]);
    },
    // 两个人的眼光望过来，到他跟前就断了；垫子上看不见他了
    unseen({ s, now }) {
      night(196); grass(); const k = ramp(s, 1.6, 5); tree(364, 204, 1, now); for (const x of [44, 356]) { mat(x, 252, 1); light(x, 234, 8.4, ORA, 1); glow(x, 234, 40, 34, ORA, 0.4); } for (const [x, e] of [[44, 1], [356, -1]]) dash(() => { path([[x + e * 14, 232], [lerp(200 - e * 16, x + e * 78, k), 228]]); ink(ORA, 0.95, 2); }, [4, 6]); mat(200, 250, 1.4); dim(1 - k, () => { glow(200, 230, 70, 56, LAMP, 0.5); mind(200, 228, 11, now); }); dash(() => { ell(200, 228, 11, 11); ink(LAMP, 0.55 * k, 1.1); }, [2, 6]);
    },
    // 两盏灯，油一多一少：一盏已经烧完了，一盏还早
    burn({ s, now }) {
      sky(0.8); hills(196, L, R, 0.6); ground(210); const k = ramp(s, 0.4, 5.6); tree(356, 214, 0.9, now, { bare: 1 }); bird(350, 104, 1.8, now * 1.5, 1, '150,140,170'); for (const [x, y, z, f0, f1] of [[86, 218, 0.62, 0.4, 0], [214, 252, 1.12, 1, 0.78]]) at(x, y, 0, () => { g.scale(z, z); const f = lerp(f0, f1, k); glow(38, -66, 80, 70, ORA, 0.55 * (f > 0.03 ? 1 : 0)); open(0, 0, 92, 72, () => { g.fillStyle = '#b98338'; g.fillRect(-70, -58 * f, 140, 60); seg(-70, -58 * f, 70, -58 * f, '255,226,158', f > 0.02 ? 1 : 0, 2); path(curve(0, -72, -6, -40, 8, -6, 12)); ink('236,226,206', 1, 2.6); }); if (f > 0.03) flame(0, -72, 40 * (0.45 + 0.55 * cl(f * 2.4)), now, 1, x); else smoke(0, -76, 54, now, 1); }); sit(338, 258, now, { k: 0.95 });
    },
    // 大象拖动了大树干；他身边的光也一样有力
    might({ s, now }) {
      night(200); grass(); const k = ramp(s, 0.6, 6.4), x = lerp(146, 296, k); path([[x - 210, 250], [x - 204, 226], [x - 84, 224], [x - 80, 250]]); g.closePath(); fill('#5a4034'); ink(ORA, 1, 1.8); ell(x - 82, 237, 6, 13); fill('#8a6a50'); ink(ORA, 1, 1.4); for (let n = 0; n < 4; n++) seg(x - 196 + n * 6, 231 + n * 5, x - 96, 230 + n * 5, ORA, 0.35, 1); rope(curve(x - 90, 232, x - 60, 214, x - 36, 196, 12), '206,170,116', 1, 4); elephant(x, 254, 1.12, now * 2.6, { now }); glow(64, 116, 40 + 40 * k, 36 + 34 * k, GOLD, 0.65); sit(64, 134, now, { k: 1.1, gold: k }); path([[-420, 142], [110, 142], [126, 154], [112, 168], [-420, 170]]); g.closePath(); fill('#26324f'); path([[-420, 142], [110, 142], [126, 154], [112, 168]]); ink(PALE, 1, 1.5); mat(64, 136, 1.1); mind(64, 119, 8.4, now, { gold: k });
    },
    // 光走到哪里，哪里就看得见：沙里的小种子、墙后的罐子、远山上的小屋
    reach({ s, now }) {
      sky(0.6); hills(150, L, R, 0.5); ground(156, '#121a31'); const T = (n) => ramp(s, 0.6 + n * 2, 2.2 + n * 2); dim(0.45 + 0.55 * T(2), () => { peak(320, 158, 120, 96); hut(318, 84, 0.72, now, T(2)); }); dim(0.4 + 0.6 * T(0), () => { for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 11]; ell(104 + u * 72, 244 + v * 18, 1.6, 1.3); fill(`rgba(${STRAW},0.8)`); } seed(140, 250, 1, 0); }); pot(248, 246, 46, T(1)); dim(0.95 - 0.6 * T(1), () => { path([[202, 250], [206, 184], [222, 176], [248, 180], [276, 174], [292, 184], [298, 250]]); g.closePath(); fill('#5a4038'); ink(ORA, 0.9, 1.6); for (let m = 0; m < 9; m++) { const [u, v] = RND[m + 70]; seg(212 + u * 66, 190 + v * 52, 220 + u * 66, 191 + v * 52, ORA, 0.45, 1.1); } }); for (const [n, x, y] of [[0, 140, 248], [1, 248, 222], [2, 318, 76]]) { glow(x, y, 60, 48, GOLD, 0.7 * T(n)); path(part(curve(52, 214, (52 + x) / 2, Math.min(214, y) - 26, x, y - 8, 26), T(n))); dash(() => ink(GOLD, 0.9 * Math.min(1, T(n) * 8), 1.8), [3, 5]); } sit(44, 240, now, { k: 1.25, gold: 1 });
    },
    // 太阳照出一层层的世界 → 月亮和排好的星 → 北极星，星星绕着它走
    heavens({ s, now }) {
      const q = Math.min(2.999, s / 3), i = Math.floor(q), u = q - i, a = ramp(u, 0, 0.16) * (i === 2 ? 1 : 1 - ramp(u, 0.88, 1)); if (i === 0) { sky(0.3); dawn(0.8); orb(200, 66, 21); for (let n = 0; n < 5; n++) { const t = ramp(u, 0.1 + n * 0.1, 0.32 + n * 0.1), y = 128 + n * 27; const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y - 9 * Math.abs(Math.sin(x * 0.014 + n * 1.7)) - 5 * Math.sin(x * 0.03 + n)]); dim(t, () => { path([...pts, [R, 700], [L, 700]]); g.closePath(); fill(['#6a5868', '#52507a', '#3c4a78', '#2a3a66', '#1c2a50'][n]); path(pts); ink('255,226,158', 0.9, 1.5); }); } }
      if (i === 1) { sky(1); hills(236, L, R, 0.8); ground(240); moon(200, 78, 1); const G = [[[56, 60], [86, 44], [112, 62], [104, 92], [70, 96]], [[292, 40], [318, 62], [346, 52], [366, 78]], [[60, 156], [96, 142], [126, 160], [158, 148]], [[262, 150], [292, 134], [318, 158], [298, 184], [268, 178]]]; G.forEach((p, m) => { const t = ramp(u, 0.12 + m * 0.14, 0.34 + m * 0.14); for (let n = 1; n < p.length; n++) seg(...p[n - 1], ...p[n], LAMP, 0.45 * t, 1.1); for (const [x, y] of p) light(x, y, 3.2, LAMP, 0.35 + 0.65 * t); }); }
      if (i === 2) { sky(0.25); for (let n = 0; n < 60; n++) { const [r0, t0, w] = RND[n + 200], r = 26 + r0 * 260, t = t0 * TAU, e = Math.min(1, u * 1.6) * 0.42; g.beginPath(); g.arc(200, 92, r, t, t + e); ink(LAMP, 0.35 + 0.35 * w, 1.1); light(200 + Math.cos(t + e) * r, 92 + Math.sin(t + e) * r, 1.6 + w * 1.4, LAMP, 1); } light(200, 92, 6, '255,250,230', 1); for (const e of [0, 1]) seg(200 - (e ? 0 : 20), 92 - (e ? 20 : 0), 200 + (e ? 0 : 20), 92 + (e ? 20 : 0), LAMP, 0.9, 1.3); peak(20, 244, 130, 74); peak(390, 244, 130, 60); ground(242); } g.fillStyle = `rgba(7,12,28,${1 - a})`; g.fillRect(L, -400, R - L, 1200); sit(200, 264, now, { k: 0.95, gold: 0.4 });
    },
    // 十瓣的花轮，一瓣瓣亮起，细细的脉络从它那里通到各处
    wheel({ s, now }) {
      sky(0.7); const k = ramp(s, 1.2, 6.2); for (let n = 0; n < 10; n++) { const a = ((n + 0.5) / 10) * TAU, r = 56, w = 0.9; const P = curve(200 + Math.cos(a) * r, 144 + Math.sin(a) * r, 200 + Math.cos(a + w * 0.15) * 150, 144 + Math.sin(a + w * 0.15) * 130, 200 + Math.cos(a + w) * 230, 144 + Math.sin(a + w) * 170, 30); path(part(P, k)); ink(LAMP, 0.6 * Math.min(1, k * 5), 5); path(part(P, k)); ink('30,64,120', Math.min(1, k * 5), 2.6); for (let m = 0; m < 3; m++) { const [x, y] = P[Math.floor(mod(now * 0.12 + m / 3, 1) * 30 * k)]; light(x, y, 2.4, GOLD, k); } } glow(200, 144, 110, 96, ORA, 0.5); for (let n = 0; n < 10; n++) at(200, 144, (n / 10) * TAU, () => { const t = ramp(s, 0.1 + n * 0.16, 0.8 + n * 0.16); g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(-21, -34, -15, -54, 0, -66); g.bezierCurveTo(15, -54, 21, -34, 0, -18); fill(t > 0.5 ? '#a8642e' : '#3a2a3a'); ink(t > 0.5 ? '255,226,158' : PALE, 1, 1.6); seg(0, -24, 0, -52, '255,226,158', 0.5 * t, 1); }); ell(200, 144, 18, 18); fill('#e9b954'); ink('255,240,200', 1, 1.6); 
    },
    // 水罐和饭放在一边不动了；浪拍过来，石头上的乌龟和他一样稳
    thirst({ s, now }) {
      const k = ramp(s, 0.6, 4.4); shore(136, now, 0.75); path([[210, 300], [218, 218], [246, 196], [330, 192], [372, 210], [388, 300]]); g.closePath(); fill('#35416a'); ink(PALE, 1, 1.8); for (let n = 0; n < 5; n++) seg(236 + n * 26, 212 + (n % 2) * 9, 250 + n * 26, 222 + (n % 2) * 9, PALE, 0.4, 1.1); tortoise(300, 194, 1.9); for (let n = 0; n < 5; n++) { const t = mod(now * 0.5 + n / 5, 1); path(curve(206 + n * 3, 236, 192 - t * 14, 214 - t * 14, 180 - t * 22, 236, 8)); ink(LAMP, 0.7 * (1 - t), 1.4); } path([[L, 222], [120, 222], [160, 240], [176, 300], [176, 700], [L, 700]]); g.closePath(); fill('#17223e'); path([[L, 222], [120, 222], [160, 240], [176, 300]]); ink(LAMP, 0.9, 1.5); const d = lerp(0, 1, k); pot(lerp(86, 22, d), lerp(262, 250, d), 58); bowl(lerp(150, 62, d), 264, 40); glow(lerp(24, 120, k), 226, 60, 50, GOLD, 0.5 * k); sit(lerp(24, 120, k), 254, now, { k: 1.25, red: 0.35 * (1 - k), gold: 0.6 * k });
    },
    // 高处的光里，显出一位位修成的人；一道闪光过来，四野全亮了
    crown({ s, now }) {
      const f = ramp(s, 5, 6.6); sky(1); g.fillStyle = `rgba(120,130,170,${0.3 * f})`; g.fillRect(L, -400, R - L, 1200); peak(66, 226, 130, 84 , f > 0.3 ? '#3c4c80' : '#1c2a50'); peak(336, 226, 140, 100, f > 0.3 ? '#3c4c80' : '#1c2a50'); ground(226, f > 0.3 ? '#2a3860' : '#141d38'); dim(0.25 + 0.75 * f, () => { hut(40, 236, 0.7, now, f); hut(352, 238, 0.8, now, f); tree(300, 234, 0.6, now); tree(98, 236, 0.55, now); }); glow(200, 84, 190, 70, '255,236,196', 0.55 * ramp(s, 0.3, 2.4)); for (let n = 0; n < 9; n++) { const t = ramp(s, 0.6 + Math.abs(n - 4) * 0.55, 1.8 + Math.abs(n - 4) * 0.55), x = 200 + (n - 4) * 36, y = 66 + Math.abs(n - 4) ** 1.6 * 4.4 + Math.sin(now + n) * 1.5; mat(x, y + 15, 0.55, t); glow(x, y, 30, 26, GOLD, 0.6 * t); light(x, y, 5.4, '255,240,206', t); } sit(200, 256, now, { k: 1.25, gold: ramp(s, 1, 4) }); glow(200, 236, 60 + 260 * f, 50 + 150 * f, GOLD, 0.45 * f);
    },
    // 一朵大莲花，花心里盛着一汪水，水里的波纹清清楚楚
    heart({ s, now }) {
      sky(0.7); const k = ramp(s, 0.4, 4.4), Z = 178; glow(200, 170, 220, 130, PINK, 0.3 + 0.2 * k); for (const [e, x, len] of [[-1, 40, 118], [1, 40, 118], [-1, 74, 104], [1, 74, 104]]) at(200 + e * x, 226, e * lerp(0.15, 0.78, k) * (x > 60 ? 1.35 : 0.8), () => { shape([[0, 10], [-44, -len * 0.42, 0, -len], [44, -len * 0.42, 0, 10]]); g.closePath(); fill('#5a3550'); ink(PINK, 1, 1.8); seg(0, 0, 0, -len * 0.7, PINK, 0.35, 1); }); ell(200, Z, 104, 27); fill('#2a62a8'); g.save(); ell(200, Z, 104, 27); g.clip(); for (let n = 0; n < 8; n++) { const pts = []; for (let x = 90; x <= 310; x += 6) pts.push([x, 156 + n * 7 + Math.sin(x * 0.07 + now * 2 + n) * lerp(1, 3, k)]); path(pts); ink(LAMP, 0.75, 1.3); } g.restore(); ell(200, Z, 104, 27); ink(PINK, 1, 2.2); for (const [x, w] of [[132, 48], [200, 58], [268, 48]]) { shape([[x - w, 188], [x - w * 0.7, 262, x, 272], [x + w * 0.7, 262, x + w, 188], [x, 214, x - w, 188]]); g.closePath(); fill('#7a4668'); ink(PINK, 1, 1.8); } const y = lerp(56, 146, k); glow(200, y, 60, 50, LAMP, 0.5); mind(200, y, 9.6, now, { gold: 0.4 * k });
    },
    // 发亮的水晶：金光从它背后移开，水晶暗下来，原来亮的不是它
    tell({ s, now }) {
      shore(160, now, 0.02); bank(222); const k = ramp(s, 1, 5.2), x = lerp(150, 318, k), y = lerp(158, 74, k) - Math.sin(Math.PI * k) * 16; glow(150, 180, 130 * (1 - k) + 1, 110 * (1 - k) + 1, GOLD, 0.6 * (1 - k)); seer(x, y, 12 + 4 * k); crystal(150, 246, 1.9, k < 0.5 ? '255,206,128' : '110,136,196', lerp(1, 0.25, k)); sit(262, 262, now, { gold: 0.6 * k }); dash(() => { path([[268, 236], [lerp(268, x - 6, k), lerp(236, y + 18, k)]]); ink(GOLD, 0.8 * k, 1.6); }, [3, 5]);
    },
    // 山那边很远的鸟声、清风、莲花、果子和花香，都到了他这里
    five({ s, now }) {
      sky(1); peak(60, 150, 120, 72, '#1c2a50'); peak(200, 150, 130, 88, '#22305a'); peak(344, 150, 120, 74, '#1c2a50'); ground(150, '#17213c'); const T = (n) => ramp(s, 0.3 + n * 1.1, 2 + n * 1.1), P = [[36, 62], [116, 40], [200, 34], [284, 42], [364, 66]]; dim(0.3 + 0.7 * T(0), () => bird(36, 56, 1.5, now * 6)); dim(0.3 + 0.7 * T(1), () => { for (let n = 0; n < 4; n++) { path(curve(90, 30 + n * 8, 116, 20 + n * 8, 144, 32 + n * 8, 10)); ink(LAMP, 0.95, 1.7); } }); dim(0.3 + 0.7 * T(2), () => lotus(200, 50, 1)); dim(0.3 + 0.7 * T(3), () => mangoes(284, 52, 0.8)); dim(0.3 + 0.7 * T(4), () => flower(364, 62, 15, PINK, 7)); P.forEach(([x, y], n) => { for (let m = 0; m < 15; m++) { const u = m / 14; if (u > T(n)) break; const v = mod(u + now * 0.05, 1); ell(lerp(x, 200, v) + Math.sin(v * 9 + n + now) * 5, lerp(y + 20, 216, v), 2.2, 2.2); fill(`rgba(${GOLD},0.9)`); } glow(x, y, 34, 28, GOLD, 0.4 * T(n)); }); glow(200, 226, 60 + 40 * T(4), 50 + 30 * T(4), GOLD, 0.6 * T(2)); sit(200, 254, now, { k: 1.35, gold: 0.6 * T(3) });
    },
    // 这些好东西一样样堆到路上，把他和水上的金光隔开
    wall({ s, now }) {
      shore(132, now, 0.35 * ramp(s, 2, 6)); const seen = 1 - 0.75 * ramp(s, 4.6, 7); seer(352, 74, 13, seen); bank(188); const T = (n) => cl((s - 0.3 - n * 0.8) / 0.9), D = (n, y, f) => { const t = T(n); if (t) at(0, lerp(-240, 0, t * t), 0, f); }; D(0, 0, () => hoard(226, 262, 68, 1, now)); D(1, 0, () => mangoes(288, 262, 1.25)); D(2, 0, () => pot(182, 262, 56)); D(3, 0, () => crystal(262, 216, 0.9, '206,222,255', 0.6)); D(4, 0, () => { lotus(208, 208, 1.15); }); D(5, 0, () => at(242, 152, 0, () => swan(0, 0, 1, now))); D(6, 0, () => { hoard(284, 220, 36, 1, now); }); const x = lerp(20, 116, ramp(s, 0.2, 3.4)); prints(Array.from({ length: Math.floor(x / 20) }, (_, n) => [12 + n * 20, 256]), LAMP, 0.7, 0.9); glow(x, 238, 50, 42, LAMP, 0.45); mind(x, 238, 9.6, now, { red: 0.35 * ramp(s, 4, 6.6) }); glow(230, 200, 110, 90, RED, 0.3 * ramp(s, 4.4, 7));
    },
    // 系着他的绳子松开，光沿着一条细路走到另一张垫子上去
    enter({ s, now }) {
      night(196); grass(); const k = ramp(s, 1.8, 5.8); mat(76, 246, 1.5); mat(322, 246, 1.5); light(322, 224, 10, ORA, 1 - 0.3 * k); glow(322, 224, 60, 50, ORA, 0.4); const o = ramp(s, 0.3, 1.8); for (const e of [-1, 1]) rope(curve(76 + e * 40, 252, 76 + e * lerp(26, 52, o), lerp(216, 250, o), 76 + e * lerp(4, 30, o), lerp(210, 262, o), 14), '206,170,116', 1, 4); const P = curve(76, 222, 200, 90, 322, 216, 40); path(P); dash(() => ink(LAMP, 0.6 * o, 1.5), [2, 6]); const [x, y] = P[Math.round(k * 40)]; if (k < 0.99) { glow(x, y, 54, 46, LAMP, 0.55); mind(x, y, 9.6, now); } else { glow(322, 220, 70, 56, LAMP, 0.6); mind(322, 222, 7, now); }
    },
    // 他从水、泥、荆棘上面走过去，一滴一根都没沾上
    over({ s, now }) {
      sky(1); hills(150, L, R, 0.6); ground(214, '#1a2440'); path([[-420, 214], [120, 214], [126, 230], [120, 700], [-420, 700]]); g.closePath(); fill('#1d4a86'); for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= 120; x += 6) pts.push([x, 216 + n * 11 + Math.sin(x * 0.06 + now * 2 + n) * 2.6]); path(pts); ink(LAMP, 0.9 - n * 0.14, 1.4); } path([[124, 214], [262, 214], [256, 700], [126, 700]]); g.closePath(); fill('#4a3630'); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 14]; ell(136 + u * 112, 222 + v * 40, 11, 3.6); fill('#33241f'); ink('150,112,88', 0.9, 1.2); } for (let n = 0; n < 13; n++) { const x = 272 + n * 26; thorn(curve(x, 262, x + (n % 2 ? 12 : -12), 236, x + (n % 3) * 8 - 8, 206 - (n % 2) * 12, 14), 1, RED, 2); } const k = ramp(s, 0.3, 6.8), x = lerp(16, 372, k), y = 168 - Math.sin(k * Math.PI * 3) ** 2 * 10; path(Array.from({ length: 30 }, (_, n) => { const u = (n / 29) * k; return [lerp(16, 372, u), 168 - Math.sin(u * Math.PI * 3) ** 2 * 10]; })); dash(() => ink(GOLD, 0.8, 1.6), [3, 5]); glow(x, y, 70, 58, GOLD, 0.6); mind(x, y, 11, now, { gold: 0.8 });
    },
    // 像一堆火被扇旺，坐着的光亮成一片
    blaze({ s, now }) {
      night(216); const k = ramp(s, 0.6, 5); grass(); hut(48, 218, 0.85, now, 0.4); tree(352, 216, 1, now); glow(200, 200, 60 + 240 * k, 50 + 190 * k, ORA, 0.3 + 0.55 * k); mat(200, 250, 1.6); dim(k, () => { for (const [d, h] of [[-17, 48], [17, 52], [0, 82]]) flame(200 + d, 246, h * k, now, 0.8, d); }); mind(200, 224, 11, now, { gold: k });
    },
    // 棉桃裂开，棉絮飘起来；他跟着棉絮越飘越高
    fluff({ s, now }) {
      sky(1); hills(214, L, R, 0.9); ground(226); hut(330, 232, 0.6, now); tree(372, 232, 0.5, now); for (const [x, h] of [[30, 66], [66, 92], [104, 74]]) { path(curve(x, 262, x - 6, 262 - h * 0.5, x + 3, 262 - h, 12)); ink(LEAF, 1, 2.2); for (const [d, e] of [[0.4, -1], [0.62, 1]]) { ell(x + e * 9, 262 - h * d, 9, 4, e * -0.5); fill('#2f6a5c'); ink(LEAF, 1, 1); } for (let n = 0; n < 4; n++) { const a = -0.5 + n * 0.9; ell(x + 3 + Math.cos(a * 1.6) * 7, 258 - h + Math.sin(a * 2) * 5, 8, 7); fill('#e6ecfa'); ink('255,255,255', 1, 1); } for (const e of [-1, 0, 1]) seg(x + 3, 268 - h, x + 3 + e * 9, 263 - h, '150,112,92', 1, 2); } const k = ramp(s, 0.6, 7); for (let n = 0; n < 22; n++) { const [u, v, w] = RND[n + 44], t = cl(k * 1.4 - v * 0.4), x = lerp(60 + u * 50, 80 + u * 330, t), y = lerp(190, 20 + w * 120, t) + Math.sin(now + n) * 5; if (t < 0.03) continue; for (const [a, b] of [[-3, 0], [3, 1], [0, -3]]) { ell(x + a, y + b, 3.6, 3); fill('rgba(236,242,255,0.8)'); } for (let m = 0; m < 4; m++) seg(x, y, x + Math.cos(m * 1.6 + n) * 9, y + Math.sin(m * 1.6 + n) * 8, '236,242,255', 0.5, 0.8); } const x = lerp(152, 246, k), y = lerp(238, 74, k) + Math.sin(now) * 3; mat(152, 256, 1.2); glow(x, y, 58, 48, LAMP, 0.5); mind(x, y, 10, now, { gold: 0.4 * k });
    },
    // 光出了屋子，到了天底下；遮着金光的云散开了
    outside({ s, now }) {
      sky(1); hills(198, L, R, 0.7); ground(206); const k = ramp(s, 0.6, 5.2), c = ramp(s, 2.6, 6.4); seer(256, 70, 15); cloud(236 - 150 * c, 66, 150, 0.98 - 0.4 * c); cloud(286 + 150 * c, 84, 160, 0.98 - 0.4 * c); hut(92, 246, 1.9, now, 0.35); mat(92, 252, 0.7, 0.6); const P = curve(92, 232, 170, 226, 222, 158, 30), [x, y] = P[Math.round(k * 30)]; path(part(P, k)); dash(() => ink(LAMP, 0.8, 1.6), [3, 5]); glow(x, y, 56 + 20 * c, 46 + 16 * c, k > 0.6 ? GOLD : LAMP, 0.55); mind(x, y, 10, now, { gold: c });
    },
    // 地、水、火、风、空，他一样一样看过去，最后站在坚硬的金刚石上，变得极小
    five5({ s, now }) {
      sky(1); ground(196, '#17213c'); const X = [44, 122, 200, 278, 356], q = cl((s - 0.2) / 6.4) * 4, i = Math.min(3, Math.floor(q)), T = (n) => ramp(q, n - 0.5, n + 0.3); X.forEach((x, n) => glow(x, 160, 50, 50, GOLD, 0.45 * T(n))); dim(0.35 + 0.65 * T(0), () => peak(44, 198, 42, 74)); dim(0.35 + 0.65 * T(1), () => { ell(122, 190, 36, 12); fill('#2a62a8'); ink(LAMP, 1, 1.4); for (let n = 0; n < 3; n++) { const p = []; for (let x = 96 + n * 5; x <= 148 - n * 5; x += 4) p.push([x, 185 + n * 5 + Math.sin(x * 0.14 + now * 2 + n) * 1.5]); path(p); ink(LAMP, 0.9, 1.1); } }); dim(0.35 + 0.65 * T(2), () => fire(200, 196, 28, 60, now)); dim(0.35 + 0.65 * T(3), () => { for (let n = 0; n < 6; n++) { path(curve(246, 134 + n * 11, 280, 122 + n * 11, 312, 138 + n * 11, 12)); ink(LAMP, 0.9, 1.7); } }); dim(0.35 + 0.65 * T(4), () => { ell(356, 158, 33, 33); fill('#050914'); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 90]; ell(332 + u * 48, 134 + v * 48, 1.4, 1.4); fill(`rgba(${LAMP},0.95)`); } }); const e = ramp(s, 6.4, 8), x = lerp(lerp(X[i], X[i + 1], ease(q - i)), 200, e), y = lerp(222, 219, e); if (e > 0) { dim(e, () => { path([[176, 262], [166, 244], [178, 228], [222, 226], [236, 242], [224, 262]]); g.closePath(); fill('#8fb4e8'); ink('255,255,255', 1, 1.8); path([[166, 244], [200, 246], [236, 242]]); ink('255,255,255', 0.8, 1.1); path([[178, 228], [200, 246], [222, 226]]); ink('255,255,255', 0.8, 1.1); }); } glow(x, y, 48, 40, GOLD, 0.55); mind(x, y, lerp(9.6, 4, e), now, { gold: 0.5 + 0.5 * e });
    },
    // 一闪一闪，念头到哪里他就到哪里；最后落到万物的根上
    swift({ s, now }) {
      sky(1); peak(52, 196, 90, 100, '#1c2a50'); peak(346, 196, 96, 116, '#1c2a50'); soil(204); tree(200, 206, 1.35, now); const f = ramp(s, 5.2, 7); roots(200, 208, 56, 1, f > 0.3 ? GOLD : '150,120,110'); const P = [[52, 90], [346, 74], [120, 188], [300, 150], [30, 30], [372, 176], [214, 44], [200, 236]], q = Math.min(6.999, s * 1.16), n = Math.floor(q), u = ramp(q - n, 0.5, 0.75); for (let m = 0; m <= n; m++) { const v = m === n ? u : 1; seg(...P[m], lerp(P[m][0], P[m + 1][0], v), lerp(P[m][1], P[m + 1][1], v), LAMP, m === n ? 0.8 * (1 - f) : m === n - 1 ? 0.35 * (1 - u) : 0, 1.6); } const x = lerp(P[n][0], P[n + 1][0], u), y = lerp(P[n][1], P[n + 1][1], u); glow(x, y, 50 + 50 * f, 42 + 30 * f, f > 0.3 ? GOLD : LAMP, 0.6); mind(x, y, 9, now, { gold: f });
    },
    // 站在最高的山顶：水归水，金光归金光；底下的村子、湖、树全看得见
    master({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 6); lake(196, now, 0.03); path([[L, 206], [80, 206], [120, 262], [L, 300]]); g.closePath(); fill('#17223e'); path([[R, 200], [320, 204], [280, 270], [R, 300]]); g.closePath(); fill('#17223e'); peak(200, 268, 150, 150); for (const [x, y, z, n] of [[24, 222, 0.62, 0], [66, 236, 0.55, 1], [348, 220, 0.6, 2], [380, 238, 0.66, 3], [-60, 226, 0.7, 1], [470, 224, 0.7, 2]]) { const t = ramp(k, 0.2 + n * 0.16, 0.4 + n * 0.16); hut(x, y, z, now, t); glow(x, y - 10, 40, 28, ORA, 0.5 * t); } for (const [x, y] of [[-4, 240], [96, 226], [322, 238], [420, 236]]) tree(x, y, 0.42, now); seer(200, 34, 9 + 6 * k); mirror(46, 206 + 0, 0.1, 0, now, 0); glow(200, 102, 90, 60, GOLD, 0.5 * k); mind(200, 108, 10, now, { gold: k * 0.8 });
    },
    // 种子放在陶片上用火一烤，全黑了，撒进土里再也不发芽
    roast({ s, now }) {
      sky(0.9); hills(150, L, R, 0.6); soil(170); const k = ramp(s, 0.6, 3.8), d = ramp(s, 4, 5.4); fire(126, 176, 64, 66, now, 1 - 0.7 * d); for (const [x, w, h] of [[74, 20, 34], [180, 22, 36]]) { shape([[x - w, 172], [x - w * 1.1, 172 - h, x, 172 - h], [x + w * 1.1, 172 - h, x + w, 172]]); g.closePath(); fill('#46527a'); ink(PALE, 1, 1.4); seg(x - 6, 172 - h * 0.6, x + 4, 172 - h * 0.45, PALE, 0.5, 1); } at(126, 122, 0.5 * d * (1 - ramp(s, 5.6, 6.6)), () => { shape([[-62, -9], [-52, 17, -18, 18], [18, 18], [52, 17, 62, -9]]); g.closePath(); fill('#5a3a2c'); ink(ORA, 1, 1.6); ell(0, -9, 62, 8); fill('#2a1c1c'); ink(ORA, 1, 1.4); }); for (let n = 0; n < 9; n++) { const t = cl(d * 1.6 - n * 0.07), x = lerp(90 + n * 9, 216 + n * 21, t), y = lerp(113 - (n % 2) * 4, 200 + (n % 3) * 14, t) - Math.sin(Math.PI * t) * 34; at(x, y, 0, () => seed(0, 0, 1.25, 0, k > 0.55 ? '150,130,130' : STRAW)); if (k < 0.99) glow(x, y, 14, 12, RED, 0.5 * Math.sin(Math.PI * k)); } for (let n = 0; n < 12; n++) { const [u, v] = RND[n]; seg(206 + u * 190, 60 + 100 * mod(v + now * 1.2, 1), 205 + u * 190, 70 + 100 * mod(v + now * 1.2, 1), LAMP, 0.8 * ramp(s, 5.4, 6.4), 1.4); } sit(36, 172, now, { k: 0.95, gold: d });
    },
    // 天上的楼阁放下花环和光路来请他；他坐着没有动，花环又收回去
    invite({ s, now }) {
      sky(1); hills(224, L, R, 0.6); ground(232); cloud(286, 100, 210); hall(286, 90, 150, 40, 1, { lit: 1, now }); cloud(330, 106, 130, 0.95); const k = ramp(s, 0.1, 1.9) * (1 - 0.55 * ramp(s, 4, 6.8)); const P = curve(236, 100, 160, 110, 108, 212, 40), n = Math.floor(k * 40); path(part(P, k)); ink(LEAF, 0.95, 2.6); for (let m = 2; m <= n; m += 4) flower(P[m][0], P[m][1], 9, m % 8 === 2 ? PINK : ORA, 6, m); glow(286, 76, 130, 60, GOLD, 0.45); const c = ramp(s, 3.4, 6); glow(84, 232, 60 + 50 * c, 50 + 36 * c, GOLD, 0.65 * c); sit(84, 256, now, { k: 1.5, gold: 0.3 + 0.7 * c });
    },
    // 水一滴接一滴从罐口落下来，每一滴都看得清
    drops({ s, now }) {
      shore(212, now, 0.05); at(262, 34, -1.2, () => pot(0, 30, 74)); const k = ramp(s, 1.4, 5.6), ph = s * 0.5; for (let n = 0; n < 7; n++) { const u = mod(n / 7 + ph * 0.6 + now * 0.02, 1), y = 50 + u * 152; if (k < 0.5 && !n) seg(222, 44, 222, 210, '110,160,226', 1 - k * 2, 13); if (k < 0.5) seg(222, y - 26 * (1 - k * 2), 222, y, '150,190,240', 0.9, 9); glow(222, y, 22, 20, LAMP, 0.6 * k); shape([[222, y - 13], [231, y, 222, y + 6], [213, y, 222, y - 13]]); g.closePath(); fill('#6aa4ea'); ink('255,255,255', 0.5 + 0.5 * k, 1.5); seg(218, y - 2, 218, y + 2, '255,255,255', k, 1.4); } for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); ell(222, 226, 10 + t * 50, 3 + t * 11); ink(LAMP, 0.8 * (1 - t), 1.4); } bank(246); glow(96, 224, 60, 50, GOLD, 0.5 * k); sit(96, 258, now, { k: 1.4, gold: 0.6 * k });
    },
    // 两朵一模一样的花换来换去；他还是认得出哪一朵是先前那朵
    twins({ s, now }) {
      night(206); grass(); const q = Math.min(3, s * 0.72), n = Math.floor(Math.min(2.999, q)), u = ease(q - n), th = Math.PI * (n + u), A = [200 + Math.cos(th) * -84, 150 + Math.sin(th) * 34], B = [200 + Math.cos(th) * 84, 150 - Math.sin(th) * 34], k = ramp(s, 4.6, 6.4); for (const [x, y] of B[1] < A[1] ? [B, A] : [A, B]) { path(curve(x, y + 14, x - 3, y + 36, x + 2, y + 58, 10)); ink(LEAF, 1, 2.4); flower(x, y, 32, PINK, 7, 0.1); } glow(A[0], A[1], 90, 76, GOLD, 0.7 * k); path(curve(200, 226, (200 + A[0]) / 2 - 6, 210, A[0], A[1] + 24, 20)); dash(() => ink(GOLD, 0.95 * k, 1.9), [3, 5]); glow(200, 238, 50, 42, LAMP, 0.4); sit(200, 258, now, { k: 1.2, gold: 0.7 * k });
    },
    // 船到了对岸；岸上的山、树、屋一下子全亮了
    across({ s, now }) {
      const k = ramp(s, 0.3, 5), f = ramp(s, 4.8, 5.7); sky(1); dawn(0.55 * f); hills(116, L, R, 0.8); path([[L, 116], [R, 116], [R, 146], [L, 150]]); g.closePath(); fill(f > 0.3 ? '#3a4468' : '#131c36'); dim(0.2 + 0.8 * f, () => { peak(56, 126, 70, 58, '#2b3a68'); for (const [x, z] of [[20, 0.6], [112, 0.55], [292, 0.6], [372, 0.62], [-90, 0.7], [480, 0.7], [600, 0.6]]) tree(x, 140, z, now); for (const [x, z] of [[72, 0.72], [156, 0.64], [246, 0.7], [334, 0.72], [-30, 0.7], [430, 0.7]]) hut(x, 142, z, now, f); }); if (f > 0) for (const x of [72, 156, 246, 334]) glow(x, 128, 46, 36, ORA, 0.6 * f); lake(148, now, 0.22); const x = lerp(70, 206, k), y = lerp(252, 172, k), z = lerp(1.25, 0.72, k); for (let n = 0; n < 3; n++) seg(x - 50 * z - n * 12, y + 10 + n * 5, x + 50 * z - n * 16, y + 10 + n * 5, LAMP, 0.5, 1.2); boat(x, y, z, Math.sin(now * 1.4) * 0.03); glow(x, y - 18 * z, 54 * z, 46 * z, GOLD, 0.55); mind(x, y - 17 * z, 10 * z, now, { gold: 0.5 + 0.5 * f });
    },
    // 天和水分不出界线，上面一轮光，下面一轮光，一样干净
    equal({ s, now }) {
      const k = ramp(s, 0.4, 6); sky(1); g.save(); g.beginPath(); g.rect(L, 146, R - L, 600); g.clip(); lake(146, now, 0.5 * (1 - k)); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 180]; ell(L + u * (R - L), 156 + v * 130, 0.8 + w, 0.8 + w); fill(`rgba(${LAMP},${0.7 * k})`); } g.restore(); hills(146, L, R, 0.8); seg(L, 146, R, 146, LAMP, 0.9, 1.3); reeds(250); const y0 = lerp(60, 90, k), y1 = lerp(222, 202, k), r = lerp(10, 17, k); glow(200, 146, 230 * k + 1, 150 * k + 1, GOLD, 0.16 * k); seer(200, y0, r); if (k < 0.93) mirror(200, y1, r, 0.8 * (1 - k), now, 0.6 + 0.4 * k); else seer(200, y1, r);
    },
  };
};
const cloudy = '178,192,226';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS.map((b) => ({ p: {}, ...b })), start: START, sets }, opt);
