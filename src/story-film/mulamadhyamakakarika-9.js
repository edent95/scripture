// 《中论颂》第 9 品的画面。那个「早就住在里面的人」= 屋里的蓝白光；看、听、感受 = 屋子的窗，窗外的花树、鼓、水碗。
// 找不到他的时候，光变成一圈虚线；虚线的意思照第 1 品。
import { BODHI, GOLD, L, LAMP, OCHRE, R, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '而这个人在它们之前', set: 'inside', dur: 8, p: {} },
  { at: '怎么会有看等等', set: 'frames', dur: 7.5, p: {} },
  { at: '又是凭什么被认出来', set: 'dark', dur: 8, p: {} },
  { at: '没有它，看等等也照样', set: 'leave', dur: 7.5, p: {} },
  { at: '没有东西，哪来的人', set: 'pair', dur: 8, p: {} },
  { at: '而是在不同的时候', set: 'turns', dur: 8, p: {} },
  { at: '每一个之前存在呢', set: 'each', dur: 8, p: {} },
  { at: '那它就该在每一个活动', set: 'run', dur: 8, p: {} },
  { at: '就有许多个了', set: 'many', dur: 7.5, p: {} },
  { at: '可是在那些元素里面', set: 'elements', dur: 8.5, p: {} },
  { at: '那么这些也都不存在了', set: 'owner', dur: 8, p: {} },
  { at: '这样的想法都停下来了', set: 'rest', dur: 9, p: {} },
];

const WIN = [[-45, -18], [-27, -25], [18, -23], [34, -28], [47, -16]];
const sets = (K) => {
  const { g, at, ink, moon, path, ring, seg, sky } = K;
  const M = mula(K), { faint, lean, motes, near, plain, house, clod, bowl, logs, fire, breeze, lamp, bough, mango, who, mat } = M;
  const { veil, hills, flood, glow, tree, drum } = M.T;
  const hollow = (x, y, k, r = 7) => { if (k <= 0.02) return; glow(x, y, 26, LAMP, 0.25 * k); g.setLineDash([2, 3]); ring(x, y, r, LAMP, k, 1.8); g.setLineDash([]); };
  /** 窗的开合：o 五扇窗各开多少 → house 的六个口（第三个是门） */
  const six = (o, door = 0) => [o[0], o[1], door, o[2], o[3], o[4]];
  const wx = (x, k, n) => x + WIN[n][0] * k, wy = (y, k, n) => y + WIN[n][1] * k;
  /** 泥墙上三扇窗，上面卷着草帘；o 各开多少，draw 窗里看见什么 */
  const wall = (wins) => { g.fillStyle = '#4e3a32'; g.fillRect(L, -300, R - L, 1000); for (let n = 0; n < 60; n++) { const x = L + n * 21.3, v = 12 + ((n * 47) % 190); seg(x, v, x + 13, v + 1.5, OCHRE, 0.2, 1); } flood('#2a2226', 226); seg(L, 226, R, 226, OCHRE, 0.7, 1.3); for (const [x, v, w, h, o, draw] of wins) { const b = v - h / 2 + (1 - o) * h; g.save(); g.beginPath(); g.rect(x - w / 2, v - h / 2, w, h); g.clip(); g.fillStyle = '#0c142c'; g.fillRect(x - w / 2, v - h / 2, w, h); draw(); g.fillStyle = '#7a6238'; g.fillRect(x - w / 2, v - h / 2, w, b - v + h / 2); for (let q = v - h / 2 + 3; q < b; q += 4) seg(x - w / 2, q, x + w / 2, q + 0.5, '58,42,22', 0.75, 1.1); g.fillStyle = '#93784a'; g.fillRect(x - w / 2, b - 1, w, 7 + o * 4); g.restore(); path([[x - w / 2 - 3, v - h / 2 - 2], [x + w / 2 + 3, v - h / 2 - 3], [x + w / 2 + 2, v + h / 2 + 3], [x - w / 2 - 2, v + h / 2 + 2]]); g.closePath(); ink('112,78,54', 1, 6); ink(OCHRE, 0.7, 1); } };
  return M.stage({
    // 窗都关着，屋里先有一点光；然后窗才一扇扇打开
    inside: (t) => { plain(196); tree(64, 234, 0.9, { bloom: 1 }); const o = [0, 1, 2, 3, 4].map((n) => t(0.4 + n * 0.1, 0.54 + n * 0.1)); house(232, 240, 2, six(o), 1); const a = t(0.02, 0.2); glow(226, 200, 70, LAMP, 0.4 * a); who(226, 202, a, 7); },
    // 只有窗，没有屋：窗架子浮在空地上；青光那一方于是把屋子补上去
    frames: (t) => { plain(196); const k = t(0.42, 0.85), s = 2, X = 220, Y = 240; veil(k, () => house(X, Y, s, six([1, 1, 1, 1, 1]), 1)); veil(1 - k, () => { for (const [a, b, w, h] of [[-45, -12, 8, 12], [-27, -20, 8, 11], [18, -17, 9, 12], [34, -24, 7, 9], [47, -10, 8, 12]]) { const f = Math.sin(M.T.now * 1.4 + a) * 2; g.beginPath(); g.rect(X + (a - w / 2) * s, Y + (b - h) * s + f, w * s, h * s); K.fill('rgba(224,156,84,0.72)'); ink(GOLD, 1, 1.6); } }); mat(56, 246, 16); who(56, 234, 1, 5.4, '116,212,214'); lean(70, 230, 112, 214, t(0.25, 0.45), 8, 8); },
    // 窗全关着，外面的人提灯绕着屋子走，里面是谁，认不出来
    dark: (t) => { plain(188); const k = t(0.03, 0.95), x = lerp(30, 372, k), y = 252 - Math.sin(k * 14) * 2; glow(x, y - 20, 100, GOLD, 0.3); house(200, 232, 2, six([0, 0, 0, 0, 0]), 1); hollow(194, 196, t(0.15, 0.35), 8); who(x - 9, y - 6, 1, 5.6, '255,176,96'); lamp(x + 10, y, 0.85, 1); },
    // 光从门里走远了；窗照样开着，照样看得见花树
    leave: (t) => { plain(184); const k = t(0.08, 0.8), x = lerp(180, -10, k); tree(344, 230, 1, { bloom: 1 }); house(186, 236, 1.7, six([1, 1, 1, 1, 1], 1), 1); who(x, lerp(224, 250, k), 1 - t(0.75, 0.95), 6.2); M.feet(178, Math.max(20, x + 10), 262, cl(k * 5), 18, '226,196,140', 1.1); lean(wx(186, 1.7, 4), wy(236, 1.7, 4), 314, 160, t(0.3, 0.5), 10, 8); },
    // 花树松开，人也认不出；花树回来，人松开，花树也松开
    pair: (t) => { plain(190); const a = t(0.14, 0.34), b = t(0.44, 0.58), c = t(0.66, 0.9), q = a * (1 - b) + c; mat(96, 240, 20); who(96, 224, 1 - q, 7.5); hollow(96, 224, q, 8); faint(q, () => tree(282, 238, 1.4, { bloom: 1 })); lean(112, 216, 226, 150, 1 - q, 14, 16); motes(270, 130, 70, 70, a * (1 - b) + c, 34); },
    // 一会儿这扇窗亮，一会儿那扇窗亮，光跟着换地方
    turns: (t) => { plain(190); const u = t(0, 0.98) * 5, i = Math.min(4, Math.floor(u)), f = cl((u - i) * 3), o = [0, 1, 2, 3, 4].map((n) => (n === i ? f * (u > 4.9 ? 1 : 1 - cl((u - i - 0.85) * 6)) : 0)); house(200, 240, 2.4, six(o), 1); const j = Math.max(0, i - 1), x = lerp(wx(200, 2.4, j), wx(200, 2.4, i), f), y = lerp(wy(240, 2.4, j), wy(240, 2.4, i), f); glow(x, y, 46, GOLD, 0.45); who(x, y, 1, 6); },
    // 三扇窗，帘子一扇扇先卷起来：看见之前，里头都只是一圈虚线
    each: (t) => { const o = [0, 1, 2].map((n) => t(0.03 + n * 0.29, 0.2 + n * 0.29)), v = [0, 1, 2].map((n) => t(0.16 + n * 0.29, 0.3 + n * 0.29)); wall([0, 1, 2].map((n) => [[68, 206, 338][n], [144, 126, 150][n], [80, 96, 74][n], [84, 108, 78][n], o[n], () => { const x = [68, 206, 338][n], y = [172, 160, 176][n]; g.fillStyle = '#2c1d1c'; g.fillRect(x - 60, 40, 120, 200); g.fillStyle = '#1c1416'; g.fillRect(x - 60, y - 8, 120, 60); seg(x - 60, y - 8, x + 60, y - 8, OCHRE, 0.5, 1); mat(x, y + 5, 19); hollow(x, y - 7, v[n], 8); }])); },
    // 同一个光，得同时赶在花、鼓、水三处之前到
    run: (t) => { plain(176); tree(66, 214, 0.86, { bloom: 1 }); drum(206, 232, 0.8, 0); bowl(334, 226, 1.35); const u = t(0.02, 1) * 6, i = Math.floor(u), f = cl((u - i) * 1.4), P = [66, 206, 334], S = [0, 1, 2, 1, 0, 1, 2, 2], x = lerp(P[S[i]], P[S[i + 1]], f), y = 252 - Math.abs(Math.sin(Math.PI * f)) * 14; P.forEach((X) => { mat(X, 262, 16); if (Math.abs(X - x) > 12) hollow(X, 250, 0.9, 7); }); who(x, y - 2, 1, 6.4); for (let n = 1; n < 6; n++) who(lerp(x, P[S[i]], n * 0.09), y, 0.1, 4); },
    // 每一扇窗里各有一个人，屋里一下子有了许多个「我」
    many: (t) => { plain(190); house(200, 240, 2.4, six([1, 1, 1, 1, 1], 1), 1); WIN.forEach((_, n) => { const a = t(0.06 + n * 0.13, 0.2 + n * 0.13); who(wx(200, 2.4, n), wy(240, 2.4, n), a, 6); }); },
    // 提灯在土、水、火、风里一样样照过去，每一处都只有一圈虚线
    elements: (t) => { plain(172); const u = t(0.02, 0.96) * 4, P = [[54, 212], [146, 212], [246, 212], [346, 206]]; at(54, 214, 0, () => clod(1.7)); bowl(146, 214, 1.35); logs(246, 216, 0.75); fire(246, 212, 0.75); for (let n = 0; n < 9; n++) { const q = Math.sin(M.T.now * 2 + n) * 5; g.beginPath(); g.moveTo(322 + n * 4, 216); g.quadraticCurveTo(326 + n * 4, 186, 350 + n * 4 + q, 172 + (n % 3) * 6); ink('110,190,150', 1, 1.6); } breeze(352, 176, 44, 1); const x = lerp(54, 346, cl((u - 0.3) / 3.2)); P.forEach(([X], n) => hollow(X, 244, cl((u - n * 0.98 - 0.35) * 3), 6.5)); who(x - 8, 266, 1, 5, '255,176,96'); lamp(x + 10, 270, 0.75, 1); },
    // 屋里的人成了一圈虚线，窗和屋子也跟着松开；风照样吹过，树照样开花
    owner: (t) => { plain(190); tree(56, 232, 0.8, { bloom: 1 }); const a = t(0.08, 0.35), b = t(0.35, 0.8); faint(b, () => house(236, 240, 2, six([1, 1, 1, 1, 1], 1), 1)); who(230, 208, 1 - a, 7); hollow(230, 208, a, 8); motes(236, 190, 120, 80, b, 46); breeze(200, 150, 150, b); },
    // 枝上的芒果左边摆、右边摆，慢慢停住；下面的光也不再来回走
    rest: (t, s) => { sky(1); moon(318, 104, 0.9); hills(188); flood('#1c2a30', 192); const k = 1 - t(0.02, 0.8), w = Math.sin(s * 2.6) * k; house(320, 236, 0.9, six([1, 1, 1, 1, 1], 1), 0.8); bough(52); g.save(); at(170, 56, -w * 0.62, () => { seg(0, 0, 0, 66, '130,100,76', 1, 2.6); mango(0, 92, 25); }); g.restore(); for (const d of [-1, 1]) { g.setLineDash([2, 5]); g.beginPath(); g.arc(170, 56, 118, 1.5708 - (d > 0 ? 0.62 * k : 0), 1.5708 + (d > 0 ? 0 : 0.62 * k)); ink(BODHI, 0.6 * k, 1.2); g.setLineDash([]); } mat(170, 248, 20); who(170 + w * 56, 235, 1, 6.4); glow(170, 200, 130, GOLD, 0.24 * (1 - k)); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
