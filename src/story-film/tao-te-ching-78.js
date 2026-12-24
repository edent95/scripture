// 《道德经》第 78 章的画面：人走进水里，水让开又合上；海浪把悬崖的脚掏空，上面的石头塌下来；撬不动的木杠、砍缺的斧头和被水磨圆的大石；大风里折断的树和又站起来的芦苇；看着水都点了头的人；独木桥上谁也不让的两个人；替全国挨泥巴的王；把伞盖让给百姓、自己晒着的王；插在水里看着是弯的、拿出来是直的竹竿。没有情节，只画经文说的关系。
// 和第 1 到 54 章同一套说法：看得见的东西 = 蓝白线；照着道做事的人（和说话的「我」）= 金光点，别人 = 蓝白光点；硬来的、争的 = 橙色，拿兵器的 = 红色（第 30 章）；王 = 紫光，平时坐在伞盖下（第 17、26 章）；最柔的 = 水，最硬的 = 石头（第 43 章）。
// 这一章自己的说法：屈辱 = 扔过来的泥（原文「垢」就是污泥）；社稷 = 一座方方的土坛，上面一棵树。gear(K) 是第 78 到 81 章共用的布景。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK, taoProps } from './tao-te-ching-42.js';
import { props } from './tao-te-ching-54.js';

export const BEATS = [
  { at: '天下没有比水更柔弱的东西', set: 'wade', dur: 7, p: {} },
  { at: '攻击坚硬强大的东西', set: 'cliff', dur: 8, p: {} },
  { at: '因为没有什么能代替它', set: 'tools', dur: 8, p: {} },
  { at: '弱能胜强', set: 'gale', dur: 8, p: {} },
  { at: '天下没有人不知道', set: 'know', dur: 7, p: {} },
  { at: '却没有人能做到', set: 'log', dur: 8, p: {} },
  { at: '能承受全国的屈辱', set: 'mud', dur: 8, p: {} },
  { at: '能承受全国的灾祸', set: 'shade', dur: 8, p: {} },
  { at: '正面的话', set: 'pole', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const { LEAF, FRESH, CLAY, WARM, HOT, RED, STRAW, KING } = INK, ROCK = '#26335a', ROCK2 = '#1a2546';

/** 第 78 到 81 章共用的布景：第 54 章和第 42 章的零件合在一起，再加几样 */
export const gear = (K) => {
  const A = props(K), T = { ...A, ...taoProps(K), tree: A.tree }, { g, at, ell, fill, ink, path, seg } = K, { shape } = T;
  /** 一条剖开来看的水：top(x) 是水面 */
  const pool = (top, x0 = L, x1 = R, c0 = '#3f6fb4', c1 = '#122447', y0 = 150) => { const pts = []; for (let x = x0; x <= x1; x += 4) pts.push([x, top(x)]); path(pts); g.lineTo(x1, 700); g.lineTo(x0, 700); g.closePath(); const q = g.createLinearGradient(0, y0, 0, y0 + 150); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fill(); path(pts); ink(LAMP, 1, 1.8); };
  /** 一丛芦苇或高草，bend 被风吹得多弯（0 直，1 贴地） */
  const reed = (x, y, h, bend, now) => { const w = Math.sin(now * (1.2 + bend * 5) + x) * (0.03 + bend * 0.04), t = bend * 1.25 + w, tx = x + Math.sin(t) * h, ty = y - Math.cos(t) * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + h * 0.08 * bend, y - h * 0.62 * (1 - bend * 0.35), tx, ty); ink(FRESH, 1, 1.6); at(tx, ty, t, () => { ell(0, -6, 2.6, 9); fill(`rgba(${STRAW},1)`); }); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + h * 0.2, y - h * 0.3 * (1 - bend * 0.6), x + h * (0.34 + bend * 0.3), y - h * 0.42 * (1 - bend * 0.7)); ink(LEAF, 0.9, 1.4); };
  /** 溅起来的水珠 */
  const splash = (x, y, now, a = 1, w = 40, h = 30) => { if (a <= 0.01) return; for (let n = 0; n < 12; n++) { const t = (now * 0.9 + n * 0.381) % 1, d = ((n % 6) - 2.5) / 2.5; ell(x + d * w * t, y - Math.sin(Math.PI * t) * h * (0.5 + (n % 3) * 0.25), 2.4 * (1 - t * 0.5), 2.4 * (1 - t * 0.5)); fill(`rgba(${LAMP},${a * (1 - t)})`); } };
  return { ...T, pool, reed, splash };
};

const REEDS = (() => { const q = seeded(7801); return Array.from({ length: 46 }, (_, n) => [n < 24 ? 34 + n * 6 + q() * 5 : L + q() * 420, 228 + q() * 34, 40 + q() * 26, q()]).sort((a, b) => a[1] - b[1]); })();
const CRACKS = (() => { const q = seeded(7807), out = []; for (let n = 0; n < 60; n++) { let x = L + q() * (R - L), y = 222 + q() * 70; const l = [[x, y]]; let t = q() * TAU; for (let m = 0; m < 4; m++) { t += (q() - 0.5) * 1.6; x += Math.cos(t) * 13; y += Math.sin(t) * 5; l.push([x, Math.max(218, y)]); } out.push(l); } return out; })();
const EDGE = [[-1, 0.35], [-0.9, -0.5], [-0.5, -0.72], [-0.3, -1.12], [0.24, -1.04], [0.5, -0.62], [0.92, -0.56], [1.02, 0.2], [0.8, 0.5], [-0.8, 0.52]];
const FOLK = [[56, 232], [92, 246], [132, 256], [268, 256], [308, 246], [344, 232], [74, 264], [326, 264], [200, 268], [-30, 240], [-90, 252], [-170, 238], [440, 240], [510, 254], [590, 238]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, path, seg, sky, dawn, moon, light } = K;
  const { haze, ground, tufts, man, sage, shape, sides, sun, house, bush, tree, pool, reed, splash } = gear(K);
  /** 溪里的大石头：wear 0 有棱有角，1 磨小磨圆 */
  const boulder = (x, y, r, wear) => { const pts = []; for (let n = 0; n < 60; n++) { const t = (n / 60) * EDGE.length, i = Math.floor(t), a = EDGE[i % EDGE.length], b = EDGE[(i + 1) % EDGE.length], k = t - i, px = lerp(a[0], b[0], k), py = lerp(a[1], b[1], k), ang = Math.atan2(py + 0.2, px); pts.push([x + r * lerp(px, Math.cos(ang) * (0.74 + 0.07 * Math.sin(ang * 2 + 0.6)), wear), y + r * lerp(py, Math.sin(ang) * (ang < 0 ? 0.58 : 0.4) + 0.08, wear)]); } shape(pts, ROCK, LAMP, 1, 1.8); g.save(); path(pts); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) seg(x + r * (-0.7 + n * 0.2), y - r * 1.1, x + r * (-0.9 + n * 0.2), y + r * 0.7, PALE, 0.26, 0.9); if (wear < 0.7) { path([[x - r * 0.3, y - r * 1.12], [x - r * 0.12, y - r * 0.3], [x - r * 0.4, y + r * 0.5]]); ink(PALE, 0.6 * (1 - wear), 1.2); path([[x + r * 0.5, y - r * 0.62], [x - r * 0.12, y - r * 0.3]]); ink(PALE, 0.6 * (1 - wear), 1.2); } g.restore(); };
  /** 流过去的溪水，y0 到 y1；碰到 bx 处的石头会分开 */
  const brook = (y0, y1, now, half, bx = 200, br = 50) => { g.fillStyle = '#2b5290'; g.fillRect(L, y0, R - L, y1 - y0); seg(L, y0, R, y0, LAMP, 1, 1.5); seg(L, y1, R, y1, LAMP, 0.9, 1.4); for (let n = 0; n < 7; n++) { const v = (n + 0.7) / 7.4, y = lerp(y0, y1, v); for (let m = 0; m < 20; m++) { const x = L + ((m * 62 + n * 37 + now * (38 + n * 3)) % (R - L)); if (Math.abs(x - 200) > half + 40 || Math.abs(x + 12 - bx) < br + 12) continue; seg(x, y, x + 24, y, LAMP, 0.6, 1.2); } } };
  return {
    // 人往水里走，水让出一个窝；人过去了，水又合上，一点痕迹也没有
    wade: ({ s, now, half }) => {
      sky(); moon(330, 40, 1); hills(150, L, R, 0.9); const X = lerp(46, 306, ramp(s, 0.2, 6.6)), dent = (x) => Math.exp(-(((x - X) / 27) ** 2)), top = (x) => 150 + 62 * dent(x) - 11 * (Math.exp(-(((x - X - 50) / 15) ** 2)) + Math.exp(-(((x - X + 50) / 15) ** 2))) + Math.sin(x * 0.09 + now * 2) * 1.5 + 4 * Math.exp(-(((x - X + 100) / 40) ** 2)) * Math.sin(x * 0.2 + now * 5);
      pool(top);
      for (let n = 1; n < 7; n++) { const pts = []; for (let x = 200 - Math.ceil(half / 6 + 2) * 6; x <= 200 + half + 12; x += 6) pts.push([x, 150 + n * 15 + (top(x) - 150) * Math.exp(-n * 0.42)]); path(pts); ink(LAMP, 0.42 - n * 0.05, 1); }
      for (let n = 0; n < 9; n++) { const bx = 40 + n * 41, d = bx - X, x = bx + 46 * Math.sign(d || 1) * Math.exp(-((d / 60) ** 2)), y = 236 + (n % 3) * 15, f = Math.sign(d || 1); at(x + Math.sin(now + n) * 3, y, 0, () => { g.scale(f, 1); ell(0, 0, 9, 3.6); fill('#7f9fd4'); shape([[-8, 0], [-15, -4], [-15, 4]], '#7f9fd4', LAMP, 0.7, 0.8); ell(0, 0, 9, 3.6); ink(LAMP, 0.9, 1); }); }
      splash(X, 150, now, 0.7 * (1 - ramp(s, 6, 7)), 56, 24); haze(X, 196, 44, 0.45, LAMP); man(X, 194, 8.5);
    },
    // 浪一下一下掏空了崖脚，上面的石头自己塌下来
    cliff: ({ s, now }) => {
      sky(); const wave = (x, k) => 212 - 15 * (1 - 2 * Math.abs(Math.sin(x * 0.026 - now * 1.1 + k))) * 0.7 - 3 * Math.sin(x * 0.06 + now * 2 + k), d = 74 * ramp(s, 0.4, 4.6), fall = cl((s - 4.9) / 1.5) ** 2, gone = s > 4.9;
      pool((x) => wave(x, 0) - 10, L, R, '#2f5796', '#14264a', 190);
      const face = gone ? [[296, 50], [304, 96], [298, 140], [304, 176]] : [[212, 50], [220, 86], [214, 120], [222, 158], [222 + d * 0.8, 166]];
      shape([[R, 34], [430, 40], ...(gone ? [] : [[300, 48]]), ...face, [222 + Math.max(d, 4), 196], [222 + d * 0.96, 222], [224, 300], [R, 300]], ROCK, LAMP, 1, 1.9);
      for (let n = 0; n < 34; n++) { const x = (gone ? 312 : 236) + n * 19, y = 58 + ((n * 47) % 110); if (x < R) seg(x, y, x - 7, y + 24, PALE, 0.34, 1); } for (const y of [92, 134]) { const pts = []; for (let x = gone ? 302 : 220; x < R; x += 30) pts.push([x, y + Math.sin(x * 0.05) * 5]); path(pts); ink(PALE, 0.35, 1); }
      for (const x of [340, 372, 470, 560, 680]) for (const e of [-0.5, 0, 0.5]) seg(x, 42, x + e * 10, 31, LEAF, 0.9, 1.2);
      if (gone) for (const [x0, y0, x1, y1, r, t] of [[250, 80, 176, 204, 38, 0.5], [268, 128, 244, 208, 30, -0.4], [232, 142, 128, 220, 21, 1.2]]) at(lerp(x0, x1, fall), lerp(y0, y1, fall), t * fall, () => shape([[-r, r * 0.3], [-r * 0.8, -r * 0.7], [-r * 0.1, -r], [r * 0.8, -r * 0.7], [r, r * 0.2], [r * 0.4, r * 0.9], [-r * 0.5, r * 0.8]], ROCK, LAMP, 1, 1.7));
      if (!gone) splash(224 + d * 0.7, 196, now, 1, 40, 38); else splash(190, 206, now, 1, 90, 76 * (1 - 0.5 * ramp(s, 6.4, 8)));
      pool((x) => wave(x, 1.6) + 6, L, R, '#3f6fb4', '#122447', 200); for (let n = 1; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 7) pts.push([x, wave(x, 1.6 + n * 0.5) + 6 + n * 17]); path(pts); ink(LAMP, 0.5 - n * 0.08, 1.1); }
    },
    // 木杠撬断了，斧头砍缺了；水只是流，石头自己小了、圆了
    tools: ({ s, now, half }) => {
      sky(); const wear = ramp(s, 3.2, 7.6); hills(178, L, R, 0.9); ground(178); sides(184, 1.1); tufts(256, 292, half); brook(192, 244, now, half, 200, 62);
      ell(200, 230, lerp(70, 50, wear), 9); fill('rgba(8,16,40,0.5)'); boulder(200, 204, 62, wear); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(130 - n * 8, 226 + e * (4 + n * 3)); g.quadraticCurveTo(200, 226 + e * (18 + n * 5), 278 + n * 10, 226 + e * (3 + n * 3)); if (e > 0) ink(LAMP, 0.8 - n * 0.2, 1.4); }
      for (let n = 0; n < 16; n++) { const t = (now * 0.3 + n * 0.381) % 1; ell(250 + t * 130, 214 + (n % 5) * 6, 2, 1.6); fill(`rgba(${STRAW},${wear > 0.02 && wear < 0.99 ? 0.9 * (1 - t) : 0})`); }
      const b1 = ramp(s, 1.4, 1.9), b2 = ramp(s, 2.5, 3), hit = Math.max(0, Math.sin(now * 5)) * (1 - b2);
      // 左边：木杠
      if (b1 < 0.5) { seg(66, 150 + 6 * Math.sin(now * 6), 148, 196, CLAY, 1, 6); } else { seg(52, 252, 92, 246, CLAY, 1, 6); seg(102, 256, 138, 262, CLAY, 1, 6); for (const [x, y] of [[92, 246], [102, 256]]) for (const e of [-3, 0, 3]) seg(x, y + e * 0.6, x + (x < 100 ? 6 : -6), y + e, CLAY, 1, 1.3); }
      const lx = lerp(66, 46, b1), ly = lerp(150, 172, b1); haze(lx, ly, 26, 0.5, HOT); man(lx, ly, 6.5, 1, HOT);
      // 右边：青铜斧
      const rx = lerp(318, 346, b2), ry = lerp(140, 172, b2); if (b2 < 0.5) at(rx, ry, lerp(-0.4, -1.2, hit) + 0.2, () => axe(0)); else at(290, 258, 1.45, () => axe(1));
      haze(rx, ry, 26, 0.5, HOT); man(rx, ry, 6.5, 1, HOT); if (hit > 0.85) for (let n = 0; n < 5; n++) seg(262, 164, 262 + 14 * Math.cos(-n * 0.6), 164 - 14 * Math.sin(n * 0.6), WARM, 1, 1.5);
      function axe(broken) { seg(0, 0, -6, -50, CLAY, 1, 4.4); shape(broken ? [[-2, -56], [-26, -60], [-23, -53], [-28, -50], [-21, -45], [-27, -38], [-2, -44]] : [[-2, -56], [-26, -62], [-30, -50], [-27, -38], [-2, -44]], '#5f8f7c', LEAF, 1, 1.5); }
    },
    // 大风里：硬挺的树断了，弯下腰的芦苇又站起来
    gale: ({ s, now, half }) => {
      const blow = ramp(s, 0.4, 1.6) * (1 - ramp(s, 5, 6.6)), snap = cl((s - 3) / 1.3) ** 2; sky(1 - 0.4 * blow); hills(214, L, R, 0.9); ground(214); tufts(232, 292, half); sides(222, 1.1);
      for (let n = 0; n < 18; n++) { const t = (now * 0.62 + n * 0.381) % 1, x = -160 + t * 620, y = 40 + ((n * 53) % 190); const pts = []; for (let u = 0; u <= 1; u += 0.1) pts.push([x + u * 86, y + Math.sin(u * 5 + n) * 5]); path(pts); ink(LAMP, 0.6 * blow * Math.sin(Math.PI * t), n % 2 ? 1 : 1.7); }
      const X = 268, Y = 236, B = 26; ell(X, Y + 1, 34, 6); fill('rgba(4,8,20,0.5)');
      at(X, Y - B, 1.42 * snap, () => tree(0, 4, 1.32, now, { lean: 4 * blow * (1 - snap), full: 1 - 0.35 * snap }));
      shape([[X - 7, Y], [X - 5.5, Y - B + 3], [X - 3, Y - B - 5 * snap], [X, Y - B + 2], [X + 3, Y - B - 7 * snap], [X + 5.5, Y - B + 2], [X + 7, Y]], '#8a6a58', CLAY, 1, 1.2);
      for (const [x, y, h, d] of REEDS) if (Math.abs(x - 200) < half + 40) reed(x, y, h, blow * (0.82 + d * 0.16), now);
    },
    // 岸上的人都看见了：水流着，石头圆了。一个一个点头
    know: ({ s, now, half }) => {
      sky(); moon(66, 40, 1); hills(140, L, R, 0.9); ground(140); sides(146, 1); brook(152, 206, now, half, 200, 56); ell(200, 192, 50, 8); fill('rgba(8,16,40,0.5)'); boulder(200, 170, 62, 1); tufts(222, 292, half, 0.25);
      for (const [n, [x, y]] of FOLK.entries()) { const k = ramp(s, 0.5 + (n % 9) * 0.55, 1.3 + (n % 9) * 0.55), nod = Math.sin(cl((s - 0.5 - (n % 9) * 0.55) / 1.1) * TAU * 1.5) ; man(x, y + Math.max(0, nod) * 6 * (k < 1 || s < 6 ? 1 : 0), 6.5, 0.55 + 0.45 * k); if (k > 0.02) { const Y = y - 21, r = 5.4 * k; haze(x, Y, 17, 0.5 * k, LAMP); g.beginPath(); g.moveTo(x, Y - r * 1.9); g.quadraticCurveTo(x + r * 1.1, Y - r * 0.4, x + r, Y + r * 0.2); g.arc(x, Y + r * 0.2, r, 0, Math.PI); g.quadraticCurveTo(x - r * 1.1, Y - r * 0.4, x, Y - r * 1.9); g.closePath(); fill('#7db2f2'); ink(LAMP, 1, 1.2); } }
    },
    // 独木桥上谁也不肯退一步，两个人都掉进水里
    log: ({ s, now, half }) => {
      sky(); hills(128, L, R, 0.9); pool((x) => 220 + Math.sin(x * 0.08 + now * 2) * 2, 50, 350, '#3f6fb4', '#122447', 220);
      for (const e of [-1, 1]) { const X = (v) => 200 + e * v; shape([[X(640), 146], [X(150), 146], [X(132), 150], [X(126), 172], [X(134), 196], [X(118), 224], [X(124), 420], [X(640), 420]], ROCK2, LAMP, 0.95, 1.7); for (let n = 0; n < 24; n++) seg(X(140 + n * 20), 164 + (n % 4) * 22, X(136 + n * 20), 180 + (n % 4) * 22, PALE, 0.28, 0.9); bush(X(190), 146, 0.9); house(X(300), 146, 1.1); }
      const meet = ramp(s, 0.2, 2.4), push = s > 2.4 && s < 4.8 ? Math.sin(now * 9) * 3 : 0, off = cl((s - 4.8) / 1), roll = s > 2.4 ? Math.sin(now * 7) * 0.02 * (1 - off) : 0;
      at(200, 146, roll, () => { path([[-156, -5], [-90, -8], [-20, -6], [60, -9], [150, -6], [157, 0], [150, 7], [70, 5], [-10, 8], [-100, 5], [-152, 7]]); g.closePath(); fill('#6a4f3e'); ink(CLAY, 1, 1.7); for (let n = 0; n < 12; n++) seg(-138 + n * 24, -2 + (n % 3) * 3, -120 + n * 24, -1 + (n % 3) * 3, CLAY, 0.6, 1); for (const [x, y, t] of [[-64, -7, -2.2], [88, -8, -0.9]]) { seg(x, y, x + Math.cos(t) * 9, y + Math.sin(t) * 9, CLAY, 1, 3.4); } });
      for (const e of [-1, 1]) for (const [x, y] of [[166, 158], [184, 164]]) man(200 + e * x, y, 5); // 岸上看着的人
      const basket = (x, y, r) => at(x, y, r, () => { g.beginPath(); g.moveTo(-13, -9); g.quadraticCurveTo(-12, 9, 0, 9); g.quadraticCurveTo(12, 9, 13, -9); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.4); for (const q of [-3, 3]) seg(-12, q, 12, q, STRAW, 0.6, 0.9); ell(0, -9, 13, 3.4); fill('#7a6238'); ink(STRAW, 1, 1.2); });
      for (const e of [-1, 1]) { const t = off, x = 200 + e * (lerp(128, 46, meet) + 14 * t) + push, y = 122 + 99 * t * t; haze(x, y, 38, 0.65, HOT);
        if (t < 0.99) at(x, y, e * 0.9 * t, () => { g.beginPath(); g.moveTo(-32, -10); g.quadraticCurveTo(0, -20, 32, -10); ink(CLAY, 1, 3); for (const d of [-31, 31]) { seg(d, -11, d - 11, 1, CLAY, 1, 1.1); seg(d, -11, d + 11, 1, CLAY, 1, 1.1); basket(d, 9, 0); } });
        else { basket(x + e * 30, 224 + Math.sin(now * 2) * 1.5, e * 0.7); seg(x - 26, 238, x + 14, 233, CLAY, 1, 3); for (let n = 1; n < 4; n++) { ell(x, y + 5, 14 * n, 3.4 * n); ink(LAMP, 0.9 / n, 1.3); } }
        man(x, y - 3, 8.5, 1, HOT); }
      if (s > 2.5 && off <= 0) for (let n = 0; n < 6; n++) { const a = -0.5 - n * 0.42; seg(200 + Math.cos(a) * 8, 106 + Math.sin(a) * 8, 200 + Math.cos(a) * 18, 106 + Math.sin(a) * 18, HOT, 0.9, 1.8); }
      if (off > 0.9) for (const x of [140, 260]) splash(x, 220, now, 1 - 0.45 * ramp(s, 6.4, 8), 42, 44);
    },
    // 别国的人扔来的泥，全落在王一个人身上；身后的土坛和人家都干干净净
    mud: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.9); ground(206); tufts(248, 292, half); const go = ramp(s, 0.2, 1.8), KX = lerp(262, 168, go), KY = 214;
      for (const [x, y, z] of [[262, 214, 0.8], [372, 212, 0.86], [430, 220, 1], [500, 212, 0.9], [590, 218, 1.1], [690, 212, 1]]) house(x, y, z, 1);
      haze(318, 190, 70, 0.75 * ramp(s, 5.6, 7.6)); for (const [x0, x1, y0, y1, c] of [[266, 370, 240, 214, '#5a4634'], [286, 350, 215, 200, '#6d5540']]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 5, y1 + 3, x0 + 13, y1); g.quadraticCurveTo((x0 + x1) / 2, y1 - 2.5, x1 - 13, y1 + 0.5); g.quadraticCurveTo(x1 - 4, y1 + 4, x1, y0); g.closePath(); fill(c); ink(CLAY, 1, 1.5); for (let n = 0; n < 26; n++) { ell(x0 + 12 + ((n * 37) % (x1 - x0 - 24)), y1 + 5 + ((n * 11) % (y0 - y1 - 7)), 1.3, 0.8); fill(`rgba(${CLAY},0.55)`); } for (let n = 0; n < 5; n++) { const x = x0 + 4 + n * (x1 - x0 - 8) / 4; for (const d of [-3, 0, 3]) seg(x, y0, x + d, y0 - 6, LEAF, 0.8, 1); } } tree(318, 201, 0.62, now); // 社稷坛
      for (const [x, y] of [[246, 250], [276, 260], [306, 254], [338, 262], [372, 252], [230, 266], [450, 250], [520, 258]]) man(x, y, 5.4);
      for (const [x, y] of [[24, 208], [48, 222], [10, 236], [40, 248], [70, 240], [-30, 216], [-60, 240], [-110, 224], [-150, 246], [-210, 230]]) { seg(x + 7, y + 12, x + 7, y - 44, '150,116,96', 1, 2); shape([[x + 4, y - 44], [x + 7, y - 58], [x + 10, y - 44]], '#aebbc0', LAMP, 1, 1); haze(x, y, 20, 0.4, RED); man(x, y, 5.8, 1, RED); }
      const N = 13; for (let n = 0; n < N; n++) { const t = cl((s - 1.2 - n * 0.36) / 0.75), a = n * 2.4, ex = KX + Math.cos(a) * (9 + (n % 3) * 4), ey = KY + Math.sin(a) * (8 + (n % 3) * 3), sx = 60 - (n % 3) * 22, sy = 220 + (n % 4) * 7; if (t <= 0) continue; if (n > 9 && t >= 1) { ell(KX - 30 + (n - 9) * 12, KY + 25, 9, 2.4); fill('#6b4e37'); continue; } const x = lerp(sx, ex, t), y = lerp(sy, ey, t) - Math.sin(Math.PI * t) * 58, r = 4.6 + (n % 3); if (t >= 1) continue; shape([[x - r, y], [x - r * 0.4, y - r], [x + r * 0.8, y - r * 0.7], [x + r, y + r * 0.5], [x, y + r]], '#7a5a40', CLAY, 1, 1.2); }
      haze(KX, KY, 46, 0.75, KING); light(KX, KY, 14, KING, 1); for (let n = 0; n < 7; n++) { if (s < 1.95 + n * 0.36) continue; const [dx, dy, r, d] = [[-11, -4, 4.4, 9], [-6, 7, 3.4, 8], [-13, 5, 3.2, 12], [-3, -9, 3.6, 5], [3, 4, 2.8, 12], [-9, -11, 2.8, 3], [7, -5, 2.6, 7]][n], x = KX + dx, y = KY + dy, q = d * ramp(s, 1.95 + n * 0.36, 4.6 + n * 0.36); g.beginPath(); g.moveTo(x - r, y); g.quadraticCurveTo(x - r, y - r, x, y - r * 0.9); g.quadraticCurveTo(x + r * 1.3, y - r * 0.8, x + r, y + r * 0.4); g.quadraticCurveTo(x + r * 0.4, y + r * 0.7, x + r * 0.3, y + q); g.quadraticCurveTo(x, y + q + 2.4, x - r * 0.3, y + q); g.quadraticCurveTo(x - r * 0.3, y + r * 0.8, x - r, y); g.closePath(); fill('#5e4430'); }
    },
    // 大旱：王把自己头上的伞盖移到百姓头上，自己站在太阳底下
    shade: ({ s, now, half }) => {
      sky(0.2); dawn(1); sun(200, 44, 19); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + now * 0.05; seg(200 + Math.cos(a) * 30, 44 + Math.sin(a) * 30, 200 + Math.cos(a) * (40 + (n % 2) * 7), 44 + Math.sin(a) * (40 + (n % 2) * 7), WARM, 0.9, 1.8); }
      hills(206, L, R, 1); g.fillStyle = '#4a3630'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, CLAY, 1, 1.5); for (const l of CRACKS) { path(l); ink('24,16,20', 0.9, 1.8); }
      for (const x of [-300, -180, -60, 372, 470, 580, 700]) { seg(x, 212, x + 2, 168, CLAY, 1, 3); for (const [a, b, c, d] of [[2, 180, 18, 160], [1, 188, -15, 168], [2, 168, -8, 150], [2, 168, 10, 148]]) seg(x + a, b, x + c, d, CLAY, 1, 1.8); }
      for (let n = 0; n < 9; n++) { const x = 28 + n * 43; if (x > 70 && x < 330) continue; g.beginPath(); g.moveTo(x, 226); g.quadraticCurveTo(x + 2, 208, x + 13, 216); ink(STRAW, 1, 1.6); }
      const go = ramp(s, 1.6, 4.4), X = lerp(294, 146, go), W = lerp(36, 78, go), Y = 214, P = [[98, 226], [122, 236], [146, 224], [170, 238], [194, 226], [112, 252], [152, 254], [184, 252]];
      g.save(); g.globalAlpha = 0.55; shape([[X - W * 0.92, 130], [X + W * 0.92, 130], [X + W * 1.02, 262], [X - W * 1.02, 262]], '#141a35', '20,26,53', 0); g.restore();
      for (const [n, [x, y]] of P.entries()) { const k = ramp(s, 3 + n * 0.18, 4.4 + n * 0.18); man(x, y, 5.8, 0.4 + 0.6 * k); }
      seg(X, 104, X, 246, CLAY, 1, 3); g.beginPath(); g.moveTo(X - W, 134); g.quadraticCurveTo(X - W * 0.55, 116, X, 113); g.quadraticCurveTo(X + W * 0.55, 116, X + W, 134); g.quadraticCurveTo(X, 129, X - W, 134); g.closePath(); fill('#4a3a72'); ink(KING, 1, 2); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(X, 114); g.quadraticCurveTo(X + n * W * 0.17, 118, X + n * W * 0.29, 131); ink(KING, 0.55, 1.1); }
      const kx = 294, hot = ramp(s, 2.4, 5); for (let n = 0; n < 4; n++) seg(222 + n * 11 + 8, 74 + n * 9, kx - 34 + n * 13, Y - 34 + n * 3, WARM, 0.55 * hot, 1.6); haze(kx, Y, 56, 0.55 * hot, HOT); haze(kx, Y, 40, 0.8, KING); light(kx, Y, 11, KING, 1);
      for (let n = 0; n < 4; n++) if (s > 4.6) { const t = (now * 0.5 + n / 4) % 1; ell(kx - 12 + n * 8, Y + 12 + t * 20, 1.6, 2.4); fill(`rgba(${LAMP},${1 - t})`); }
    },
    // 直的竹竿插进水里，看着是弯的；拿出来，还是直的
    pole: ({ s, now, half }) => {
      sky(); moon(330, 42, 1); hills(168, L, R, 0.9); const S = 168; pool((x) => S + Math.sin(x * 0.07 + now * 1.6) * 1.4, 20, R, '#35609f', '#0f1d3c', S); for (let n = 1; n < 7; n++) for (let m = 0; m < 14; m++) { const x = 80 + ((m * 57 + n * 31 + now * 6) % 740); if (x < 200 + half + 30) seg(x, S + n * 16, x + 20, S + n * 16, LAMP, 0.28, 1); }
      shape([[L, 128], [40, 128], [78, 136], [90, 160], [84, 190], [104, 300], [L, 300]], ROCK2, LAMP, 1, 1.7); for (let n = 0; n < 22; n++) seg(70 - n * 22, 146 + (n % 4) * 18, 64 - n * 22, 164 + (n % 4) * 18, PALE, 0.28, 0.9); bush(20, 128, 0.8); for (const x of [-60, -190, -320]) house(x, 128, 1);
      const t = lerp(0.98, 0.06, ramp(s, 3.2, 5.8)), hx = 82, hy = 112, N = 212, dx = Math.cos(t), dy = Math.sin(t), cut = dy > 0.02 ? Math.min(N, (S - hy) / dy) : N, pt = (u) => u <= cut ? [hx + dx * u, hy + dy * u] : [hx + dx * cut + dx * (u - cut) * 1.24, S + dy * (u - cut) * 0.5];
      const wet = cut < N, line = (a, b, c, w, al = 1) => { path([pt(a), pt(b)]); ink(c, al, w); };
      for (const [a, b, al] of [[0, Math.min(cut, N), 1], ...(wet ? [[cut + 0.01, N, 0.9]] : [])]) { line(a, b, '40,70,54', 9, al); line(a, b, FRESH, 6, al); } for (let u = 24; u < N; u += 27) { const [x, y] = pt(u), [x2, y2] = pt(u + 0.5), a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2; seg(x - Math.cos(a) * 5, y - Math.sin(a) * 5, x + Math.cos(a) * 5, y + Math.sin(a) * 5, '40,70,54', 1, 2); }
      if (wet) for (let n = 1; n < 4; n++) { ell(hx + dx * cut, S, 8 * n + Math.sin(now * 2 + n) * 2, 2 * n); ink(LAMP, 0.8 / n, 1.2); } else for (let n = 0; n < 5; n++) { const u = (now * 0.8 + n / 5) % 1, [x, y] = pt(110 + n * 24); ell(x, lerp(y + 5, S, u * u), 1.7, 2.5); fill(`rgba(${LAMP},${1 - u * 0.5})`); }
      if (!wet) haze(190, 118, 60, 0.5 * ramp(s, 5.6, 7.4), GOLD, 2); sage(hx - 8, hy - 2, 8.5, now);
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
