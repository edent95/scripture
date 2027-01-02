// 《中论颂》第 3 品的画面。看 = 从窗里的蓝白光到外面东西的一串小光点（gaze）；六种感官 = 一间屋子的六个门窗，外面各有各的东西：
// 看 开花的树，听 鼓，闻 花，尝 芒果，触 一碗水，心 屋里的灯。不画眼睛。虚线的意思照第 1 品。
import { BODHI, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, TAU, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '它们各管各的范围', set: 'six', dur: 8, p: {} },
  { at: '并不能看见它自己', set: 'turn', dur: 7.5, p: {} },
  { at: '有人拿火来比喻', set: 'burn', dur: 8, p: {} },
  { at: '根本就没有看这回事', set: 'shut', dur: 7, p: {} },
  { at: '看，不在看', set: 'windows', dur: 7, p: {} },
  { at: '离开了看，没有看的人', set: 'seer', dur: 7.5, p: {} },
  { at: '孩子是靠父母才出生', set: 'child', dur: 7.5, p: {} },
  { at: '意识等四样就不存在', set: 'chain', dur: 8, p: {} },
  { at: '都可以照看的道理说明', set: 'rest', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, ell, ink, light, path, ring, seg } = K;
  const M = mula(K), { T, faint, lean, motes, plain, who, house, boulder, bowl, logs, fire, unlit, smoke, stand, mango, vine, drop, mat, waterlily } = M;
  const { veil, flood, glow, tree, blossom, drum } = T;
  /** 看过去的那一串：f(u) 是走的线，从 0 走到 k */
  const gaze = (f, k, a = 1) => { if (a <= 0.02) return; for (let n = 0; n < 26; n++) { const v = (T.now * 0.14 + n / 26) % 1; if (v > k) continue; const [x, y] = f(v); ell(x, y, 1.7, 1.7); K.fill(`rgba(${LAMP},${cl(a * Math.min(1, v * 8))})`); } };
  const line = (x0, y0, x1, y1, up = 14) => (u) => [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(Math.PI * u) * up];
  /** 看的人只剩一圈虚线 */
  const hollow = (x, y, k, r = 7) => { if (k <= 0.02) return; glow(x, y, 28, LAMP, 0.3 * k); g.setLineDash([2, 3]); ring(x, y, r, LAMP, k, 1.7); g.setLineDash([]); };
  /** 开花的一枝：代表闻 */
  const spray = (x, y, k = 1) => { g.beginPath(); g.moveTo(x - 20 * k, y + 20 * k); g.quadraticCurveTo(x, y + 10 * k, x + 14 * k, y - 16 * k); ink('130,100,76', 1, 2.6); for (const [a, b] of [[-10, 13], [2, 4], [12, -12], [-2, -8], [14, 6]]) blossom(x + a * k, y + b * k, 7.5 * k, a, PINK); };
  /** 屋里近看的一面泥墙。wins：[x, y, 宽, 高, 开多少, 外面的景]，上面卷着一张草帘，放下来就挡住 */
  const wall = (y, wins) => { g.fillStyle = '#4e3a32'; g.fillRect(L, -300, R - L, y + 300); for (let n = 0; n < 60; n++) { const x = L + n * 21.3, v = 12 + ((n * 47) % 190); seg(x, v, x + 13, v + 1.5, OCHRE, 0.2, 1); } flood('#2a2226', y); seg(L, y, R, y, OCHRE, 0.7, 1.3); for (const [x, v, w, h, o, draw] of wins) { g.save(); g.beginPath(); g.rect(x - w / 2, v - h / 2, w, h); g.clip(); g.fillStyle = '#0c142c'; g.fillRect(x - w / 2, v - h / 2, w, h); draw?.(); { const b = v - h / 2 + (1 - o) * h; if (o < 0.99) { g.fillStyle = '#7a6238'; g.fillRect(x - w / 2, v - h / 2, w, b - v + h / 2); for (let q = v - h / 2 + 3; q < b; q += 4) seg(x - w / 2, q, x + w / 2, q + Math.sin(q) * 0.8, '58,42,22', 0.75, 1.1); for (const q of [-0.32, 0.02, 0.34]) for (let e = v - h / 2; e < b - 3; e += 8) seg(x + q * w, e, x + q * w + 3, e + 5, BODHI, 0.55, 1.1); } g.fillStyle = '#93784a'; g.fillRect(x - w / 2, b - 1, w, 7 + o * 5); seg(x - w / 2, b + 3, x + w / 2, b + 3, '58,42,22', 0.8, 1); } g.restore(); path([[x - w / 2 - 5, v - h / 2 - 6], [x + w / 2 + 5, v - h / 2 - 4], [x + w / 2 + 6, v + h / 2 + 6], [x - w / 2 - 6, v + h / 2 + 5]]); g.closePath(); ink('112,78,52', 1, 8); ink(OCHRE, 0.7, 1); } };
  return M.stage({
    // 六个门窗一个个打开，外面各有各的东西
    six: (t) => {
      plain(186); const o = Array.from({ length: 6 }, (_, n) => t(0.04 + n * 0.13, 0.18 + n * 0.13)), H = [[153, 207], [173, 197], [218, 200], [234, 192], [247, 206]], E = [[56, 168], [114, 244], [300, 248], [346, 152], [352, 212]];
      house(200, 220, 1.05, [o[0], o[1], 1, o[2], o[3], o[4]]); light(197, 208, 4.5 * (0.4 + 0.6 * o[5]), GOLD, 0.3 + 0.7 * o[5]); glow(197, 208, 70, GOLD, 0.4 * o[5]);
      veil(o[0], () => tree(44, 216, 0.72, { bloom: 0.7 })); veil(o[1], () => drum(112, 270, 0.55, 0)); veil(o[2], () => spray(300, 264, 0.95)); veil(o[3], () => { vine((u) => [356 + u * 60, 120 - Math.sin(u * 3) * 10], 1, { leaf: 5 }); mango(352, 150, 13); }); veil(o[4], () => bowl(362, 226, 0.9));
      H.forEach(([x, y], n) => gaze(line(x, y, ...E[n], 10), 1, t(0.12 + n * 0.13, 0.24 + n * 0.13)));
    },
    // 看得见树，回过头来却看不见自己
    turn: (t) => {
      plain(190); house(96, 224, 1.25, [0, 0, 1, 1, 1, 1]); who(120, 200, 1, 5); tree(320, 226, 1.15, { bloom: 0.8 });
      const b = t(0.35, 0.75); gaze(line(130, 196, 296, 150, 20), t(0.03, 0.25), 1 - 0.55 * t(0.6, 0.9));
      gaze((u) => { const v = u * 0.93; return [290 - 235 * Math.sin(v * 1.5) - 10 * v, 146 - Math.sin(v * 2.8) * 104 + v * 22]; }, b * 0.8, 1 - 0.2 * t(0.85, 1)); motes(74, 70, 16, 34, t(0.74, 0.95), 26);
    },
    // 火和柴：烧过的灰、正在烧的、还没烧的，和路上的三段一样
    burn: (t) => {
      plain(178, '#26242a'); const k = t(0.08, 0.35), j = t(0.45, 0.9);
      for (const x of [84, 200, 316]) { ell(x, 236, 46, 11); K.fill('#1c181c'); }
      for (let n = 0; n < 24; n++) { ell(84 + Math.sin(n * 2.4) * 34, 234 + Math.cos(n * 1.7) * 6, 5, 2.4); K.fill('rgba(150,146,158,0.65)'); } smoke(84, 230, 50, 0.7); logs(200, 238, 1.2, '#3a2420'); logs(316, 238, 1.2);
      fire(200, 232, 1.25 * lerp(0.5, 1, k), 1 - 0.6 * j); unlit(200, 226, 74, j); unlit(84, 232, 50, j * 0.8); unlit(316, 222, 50, j * 0.8);
    },
    // 草帘放下来：花还在外面，看却停了
    shut: (t) => { const k = t(0.25, 0.75); wall(238, [[200, 128, 176, 140, 1 - k, () => { glow(250, 80, 90, GOLD, 0.25); waterlily(222, 210, 88, 1.8); for (let n = 0; n < 4; n++) seg(110, 190 + n * 6, 300, 190 + n * 6, PALE, 0.35, 0.8); }]]); mat(84, 262, 17); who(84, 249, 1, 6); gaze(line(98, 242, 206, 122, 10), 1, 1 - t(0.25, 0.6)); },
    // 开着的窗、关着的窗，都没有在看；窗边的人也只剩一圈轮廓
    windows: (t) => { const a = t(0.05, 0.3), b = t(0.45, 0.9); wall(232, [[104, 118, 116, 112, a, () => { glow(104, 150, 60, LAMP, 0.18); tree(116, 186, 0.75, { bloom: 0.6 }); }], [296, 118, 116, 112, 0, null]]); mat(200, 258, 17); who(200, 245, 1 - b, 6); hollow(200, 245, b); g.setLineDash([2, 4]); for (const [x, v] of [[118, 160], [284, 176]]) { path([[lerp(200, x, 0.12), lerp(245, v, 0.12)], [x, v]]); ink(LAMP, 0.8 * t(0.3, 0.45) * (1 - 0.4 * b), 1.5); } g.setLineDash([]); },
    // 看的人、看、被看的树，拿开一样，三样一起松开
    seer: (t) => { plain(190); const k = t(0.35, 0.62), j = t(0.5, 0.8), m = t(0.62, 0.95); boulder(84, 226, 1.25); who(84, 180, 1 - k, 6.4); hollow(84, 180, k); gaze(line(98, 176, 268, 150, 22), 1, 1 - j); motes(184, 150, 60, 30, j, 24); faint(m, () => tree(306, 226, 1.3, { bloom: 0.9 })); },
    // 父亲、母亲和孩子；眼（窗）、形色（花）和意识
    child: (t) => { plain(184); const a = t(0.04, 0.35), b = t(0.45, 0.85); mat(60, 214, 15); mat(142, 214, 15); who(lerp(52, 62, a), 202, 1, 6); who(lerp(150, 140, a), 202, 1, 5.6, PINK); lean(66, 208, 101, 232, a, 9, 4); lean(136, 208, 101, 232, a, 9, 4); veil(a, () => mat(101, 242, 10)); who(101, 234, a, 3.6);
      veil(t(0.38, 0.5), () => { house(262, 220, 0.72, [0, 0, 0, 0, 1, 1]); waterlily(364, 224, 42, 1.05); }); lean(294, 202, 330, 244, b, 9, 4); lean(368, 186, 330, 244, b, 9, 4); veil(b, () => mat(330, 260, 10)); who(330, 252, b, 3.8); },
    // 意识、接触、感受、贪爱，还有抓住不放：一样样跟着松开
    chain: (t) => { plain(180); const q = [0, 1, 2, 3, 4].map((n) => t(0.3 + n * 0.11, 0.46 + n * 0.11)), a = t(0, 0.2), X = [46, 114, 184, 256, 340];
      who(46, 206, 1 - q[0], 6); hollow(46, 206, q[0]); faint(q[1], () => { bowl(114, 238, 1.05); drop(114, 206, 5); }); faint(q[2], () => { seg(170, 238, 170, 208, JADE, 1, 2); blossom(170, 202, 11, 0.2, PINK); M.thorn(200, 238, 0.85); });
      faint(q[3], () => { mango(270, 178, 12); vine((u) => [234 + u * 30 + Math.sin(u * 6) * 4, 238 - u * 46], 1, { leaf: 6 }); }); faint(q[4], () => { mango(350, 184, 14); vine((u) => [330 + u * 14, 240 - u * 34], 1, { leaf: 3 }); vine((u) => [350 + Math.cos(u * 2.5 * TAU + 2) * 17, 206 - u * 40 + Math.sin(u * 2.5 * TAU + 2) * 5], 1, { leaf: 5, w: 2.4 }); });
      for (let n = 0; n < 4; n++) lean(X[n] + 12, 214, X[n + 1] - 14, 218, a * (1 - q[n]), 8, 10); },
    // 鼓声、花香、果子、水、心里的灯：和听的、闻的人互相依着
    rest: (t) => { plain(158); const P = [[58, 196], [140, 178], [222, 164], [304, 184], [362, 214]], o = P.map((_, n) => t(0.04 + n * 0.15, 0.2 + n * 0.15)); glow(200, 210, 210, GOLD, 0.14 * t(0.7, 1));
      drum(58, 214, 0.62, 0); spray(140, 182, 0.9); vine((u) => [190 + u * 60, 132 - Math.sin(u * 3) * 10], 1, { leaf: 5 }); mango(222, 160, 13); bowl(304, 196, 0.95); stand(362, 236, 16, 1, 1.1);
      for (const [n, [x, y]] of [[96, 254], [150, 244], [206, 250], [262, 244], [318, 258]].entries()) { veil(0.25 + 0.75 * o[n], () => mat(x, y + 9, 12)); who(x, y, o[n], 4.8); lean(x, y - 6, P[n][0], P[n][1], o[n], 11, 8); } },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
