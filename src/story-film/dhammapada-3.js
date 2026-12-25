// 《法句经》第 3 章（心品）十一首偈的画面。说法照第 1、2 章：一点光 = 一颗心，未定蓝白，恶、贪、魔的地盘 红，清净 金；佛陀不画，魔只画成一片散开的黑烟。
// 这一品的比喻：扳直的箭杆、扔上岸的鱼、藏在洞里的心、陶罐、一座城、地上的一截木头。器物用第 2 章的 shelf。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LAND, LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part, shelf } from './dhammapada-2.js';

export const BEATS = [
  { at: '心晃动不定、浮躁', set: 'restless', dur: 6.5, p: {} },
  { at: '就像造箭的工匠把箭杆扳直', set: 'shaft', dur: 7, p: {} },
  { at: '就像一条鱼', set: 'fish', dur: 6, p: {} },
  { at: '这颗心就这样扑腾挣扎', set: 'realm', dur: 7, p: {} },
  { at: '心难以制伏、轻快', set: 'hop', dur: 7.5, p: {} },
  { at: '调伏了的心带来快乐', set: 'settle', dur: 6.5, p: {} },
  { at: '心极难看清', set: 'speck', dur: 6.5, p: {} },
  { at: '守护好的心带来快乐', set: 'niche', dur: 7, p: {} },
  { at: '独自游荡', set: 'cave', dur: 7, p: { out: 1 } },
  { at: '谁就从魔的捆绑中解脱', set: 'cave', dur: 7, p: { out: 0, free: 1 } },
  { at: '信心摇摆不定的人', set: 'boat', dur: 7, p: {} },
  { at: '心不被贪欲浸湿', set: 'leaf', dur: 7, p: {} },
  { at: '没有什么好怕的', set: 'nofear', dur: 7, p: {} },
  { at: '知道这身体脆得像陶罐', set: 'jar', dur: 6.5, p: {} },
  { at: '把这颗心守得像一座城', set: 'city', dur: 6.5, p: { close: 1 } },
  { at: '拿智慧当武器', set: 'city', dur: 7, p: { close: 1, war: 1 } },
  { at: '守住打下来的胜利', set: 'city', dur: 6.5, p: { close: 1, war: 1, won: 1 } },
  { at: '这身体就要躺在地上', set: 'bier', dur: 7, p: {} },
  { at: '就像一截没用的木头', set: 'log', dur: 6.5, p: {} },
  { at: '仇人对仇人、冤家对冤家', set: 'foe', dur: 6.5, p: {} },
  { at: '都比不上一颗走错方向的心', set: 'own', dur: 7, p: {} },
  { at: '母亲、父亲，或者其他亲人', set: 'kin', dur: 7, p: { give: 1 } },
  { at: '都比不上一颗方向正确的心', set: 'kin', dur: 7.5, p: { give: 1, right: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { cave: { out: 0, free: 0 }, city: { close: 0, war: 0, won: 0 }, kin: { give: 0, right: 0 } });

/** 魔：一片横着飘的黑烟，边上几缕红。不画成圆球、顶上不竖须（那样像长头发的头） */
export const murk = ({ glow, ink, path }) => (x, y, r, now, a = 1) => {
  if (a <= 0.01) return;
  glow(x, y, r * 2.6, r * 1.5, RED, 0.34 * a);
  for (let n = 0; n < 13; n++) { const [q, w, e] = RND[n + 40], d = Math.sin(now * 0.5 + n * 1.9); glow(x + (q - 0.5) * r * 3 + d * 5, y + (w - 0.5) * r * 1.5 + d * 2, r * (0.45 + 0.4 * e), r * (0.2 + 0.2 * e), '20,4,10', 0.9 * a); }
  for (let n = 0; n < 8; n++) { const [q, w, e] = RND[n + 60], x0 = x + (q - 0.75) * r * 2.4, y0 = y + (n / 7 - 0.5) * r * 1.5, len = r * (0.7 + e), pts = []; for (let k = 0; k <= 1.001; k += 0.06) pts.push([x0 + k * len, y0 + Math.sin(k * 5 + n * 2.1 - now * 0.9) * r * 0.1 * (0.4 + k) - k * r * 0.12 * (w - 0.3)]); path(pts); ink(n % 2 ? RED : '120,34,38', 0.55 * a, n % 2 ? 1.2 : 2.6); }
};

const sets = (K) => {
  const { g, at, ell, fill, foam, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const S = shelf(K), { arrow, boat, bowl, calm, cloth, cloud, dim, fire, fish, flame, flower, glow, ground, gust, hall, hut, lamp, lotus, mind, night, ox, pad, pond, pot, prints, rope, shape, smoke, stem, tree, tuft, tufts, woods } = S; const mara = murk({ ...K, glow });
  /** 从里面剖开看的砖土墙 */
  const wall = (c = '#1a2442') => { g.fillStyle = c; g.fillRect(L, -400, R - L, 1100); for (let y = -80, m = 0; y < 230; y += 17, m++) { seg(L, y, R, y, PALE, 0.13, 0.7); for (let x = L + (m % 2) * 19; x < R; x += 38) seg(x, y, x, y + 17, PALE, 0.1, 0.7); } };
  const cityWall = (x0, x1, y, h, gate = 0) => { g.beginPath(); g.rect(x0, y - h, x1 - x0, h); fill('#3a2a2c'); ink(ORA, 0.95, 1.4); for (let r = 1; r < h / 8; r++) { seg(x0, y - r * 8, x1, y - r * 8, ORA, 0.28, 0.6); for (let x = x0 + (r % 2) * 8 + 6; x < x1; x += 16) seg(x, y - r * 8, x, y - r * 8 + 8, ORA, 0.24, 0.6); } for (let x = x0 + 3; x < x1; x += 11) seg(x, y - h, x, y - h - 12, STRAW, 0.95, 2); for (const d of [3.5, 7.5, 11.5]) seg(x0, y - h - d, x1, y - h - d, STRAW, 0.85, 1.2); /* 墙头一圈木栏杆 */ };

  return {
    // 光在竹篱笆里乱窜，怎么拦都拦不住
    restless({ s, now }) {
      night(210, { clear: 0.9 }); tufts(224, 262, 22); const t = s * 1.7 + (now - s) * 0.45, X = (q) => 200 + Math.sin(q * 2.3) * 88 + Math.sin(q * 5.1 + 1) * 44, Y = (q) => 138 + Math.sin(q * 3.1 + 0.7) * 56 + Math.cos(q * 6.3) * 20;
      for (let n = 0; n < 15; n++) { const a = Math.PI * (0.02 + (n / 14) * 0.96), x = 200 + Math.cos(a) * 108, y = 224 + Math.sin(a) * 26; seg(x, y, x + Math.sin(now * 2 + n) * 1.5, y - 40, STRAW, 0.95, 3); } for (const d of [12, 28]) { g.beginPath(); g.ellipse(200, 224 - d, 108, 26, 0, 0.02 * Math.PI, 0.98 * Math.PI); ink(STRAW, 0.85, 1.6); }
      const pts = []; for (let q = 0; q <= 1; q += 0.02) pts.push([X(t - 2.6 * (1 - q)), Y(t - 2.6 * (1 - q))]); for (let n = 1; n < pts.length; n++) seg(...pts[n - 1], ...pts[n], LAMP, 0.85 * (n / pts.length) ** 1.6, 1 + 1.6 * (n / pts.length));
      glow(X(t), Y(t), 60, 60, LAMP, 0.4); mind(X(t), Y(t), 8.5, now);
    },
    // 弯的箭杆在炭火上烤，压在槽木上扳直
    shaft({ s, now }) {
      night(222, { clear: 0.8 }); hut(356, 222, 0.9, now); const k = ramp(s, 1.2, 5.4), b = (1 - k) * 30, y = 138, P = (u) => [62 + u * 276, y + Math.sin(u * Math.PI * 2) * b + Math.sin(u * Math.PI * 3) * b * 0.35];
      { ell(200, 240, 62, 13); fill('#3a2a26'); ink(ORA, 0.9, 1.4); for (let n = 0; n < 17; n++) { const [q, w] = RND[n], x = 152 + q * 96; ell(x, 236 + w * 8, 5, 3.4); fill(n % 3 ? '#7a2f22' : '#2a2026'); ink(RED, 0.6 + 0.3 * Math.sin(now * 3 + n), 0.9); } for (const x of [170, 188, 205, 224]) flame(x, 238, 26 + (x % 7) * 2, now, 0.85 * (1 - k * 0.5), x); glow(200, 226, 110, 60, RED, 0.45); }
      for (const x of [104, 296]) { path([[x - 9, 244], [x - 4, y + 12], [x - 7, y + 3], [x, y + 9], [x + 7, y + 3], [x + 4, y + 12], [x + 9, 244]]); g.closePath(); fill('#2f3b60'); ink(LAMP, 0.95, 1.3); } // 两根带叉口的木桩，架着箭杆
      const pts = Array.from({ length: 49 }, (_, n) => P(n / 48)); path(pts); ink(STRAW, 1, 6.4); path(pts); ink('110,84,54', 1, 2); for (const u of [0.18, 0.36, 0.54, 0.72]) { const [x, yy] = P(u); seg(x, yy - 4, x, yy + 4, '110,84,54', 0.9, 1.2); }
      for (const [u, e] of [[0.1, 1], [0.17, -1], [0.24, 1]]) { const [x, yy] = P(u); path([[x, yy], [x - 8, yy - e * 9], [x - 24, yy - e * 9], [x - 14, yy]]); g.closePath(); if (k > 0.92) { fill('#33426b'); ink(LAMP, 1, 1); } }
      if (k > 0.92) { const [x, yy] = P(1); path([[x + 20, yy], [x - 2, yy - 7], [x + 3, yy], [x - 2, yy + 7]]); g.closePath(); fill('#dfe7fb'); ink(LAMP, 1, 1.2); }
      // 一点光沿着箭杆慢慢压过去，压到哪里直到哪里
      const u = 0.12 + 0.76 * (k < 1 ? k : 1), [hx, hy] = P(u); glow(hx, hy - 15, 80, 60, GOLD, 0.5); mind(hx, hy - 15, 9, now, { gold: 1 }); if (k > 0.95) for (const e of [-1, 1]) seg(62, y + e * 14, 338, y + e * 14, GOLD, 0.35, 0.8);
    },
    // 渔线把鱼从水里拖出来，甩到岸上
    fish({ s, now }) {
      sky(0.9); moon(66, 48, 0.9); hills(176, L, R, 0.7); pond(178, now); const bank = [[186, 300], [196, 244], [214, 214], [240, 198], [300, 190], [R, 186], [R, 700], [186, 700]]; path(bank); g.closePath(); fill('#2a2638'); path(bank.slice(0, 6)); ink(STRAW, 0.85, 1.4); for (let n = 0; n < 26; n++) { const [q, w] = RND[n], x = 236 + q * 560; seg(x, 206 + w * 60, x + 9, 206 + w * 60, STRAW, 0.35, 0.8); } for (const x of [330, 420, 530, 660]) tuft(x, 200, 0.9);
      const k = ramp(s, 0.3, 2.4), fl = Math.max(0, k - 0.98) * 50, hop = Math.abs(Math.sin(now * 5)) * 13 * fl, x = lerp(110, 276, k), y = lerp(214, 220, k) - Math.sin(Math.PI * k) * 96 - hop, a = lerp(-0.9, 0, k) + fl * Math.sin(now * 10) * 0.32;
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); ell(110, 206, 12 + t * 40, 3 + t * 9); ink(LAMP, 0.8 * (1 - t), 1.2); } for (let n = 0; n < 12; n++) { const [q, w] = RND[n + 30], t = mod(now * 1.1 + q, 1); ell(x - 22 + w * 44, y + 6 + t * 22 - (1 - t) * 8, 1.8, 2.4); fill(`rgba(${LAMP},${0.9 * (1 - t)})`); }
      if (k > 0.9) { ell(276, 236, 46, 6); fill('rgba(5,8,18,0.6)'); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(276 + e * 50, 224, 7 + n * 6, e > 0 ? -0.7 : Math.PI - 0.7, e > 0 ? 0.7 : Math.PI + 0.7); ink(LAMP, 0, 1.3); } }
      glow(x, y, 80, 60, GOLD, 0.22); fish(x, y, 1.05, now * (k > 0.98 ? 3 : 1), a);
    },
    // 魔的地盘：红黑的地，一圈木桩；那点光往外蹦，亮处就在栏外
    realm({ s, now }) {
      sky(0.7); hills(170, L, R, 0.6); ground(172); g.fillStyle = 'rgba(66,16,26,0.75)'; g.fillRect(L, 172, 276 - L, 500); const e = g.createLinearGradient(276, 0, 420, 0); e.addColorStop(0, 'rgba(231,191,106,0.05)'); e.addColorStop(1, 'rgba(231,191,106,0.3)'); g.fillStyle = e; g.fillRect(276, 172, R - 276, 500); glow(420, 176, 190, 120, GOLD, 0.35);
      mara(66, 146, 50, now); mara(-120, 150, 56, now + 4, 0.9); mara(-290, 146, 50, now + 8, 0.9); for (const x of [340, 430, 540, 660, 770]) tree(x, 178, 0.55, now);
      for (let n = 0; n < 9; n++) { const y = 176 + n * n * 1.5 + n * 3, h = 34 + n * 5, x = 276 - n * 3.4; path([[x - 4, y], [x - 3.4, y - h], [x, y - h - 8], [x + 3.4, y - h], [x + 4, y]]); g.closePath(); fill('#3a2430'); ink(RED, 0.95, 1.2); }
      const k = s * 0.62, hops = [40, 76, 112, 150, 190, 230, 252], n = Math.min(6, Math.floor(k * 1.7)), u = n >= 6 ? mod(now * 1.1, 1) : k * 1.7 - n, x = n >= 6 ? 252 + Math.sin(now * 2) * 5 : lerp(hops[n], hops[n + 1], u), y = 228 - Math.sin(Math.PI * u) * (n >= 6 ? 70 : 42); for (let m = 0; m <= n && m < 6; m++) { path(curve(hops[m], 228, (hops[m] + hops[m + 1]) / 2, 150, hops[m + 1], 228)); g.save(); g.setLineDash([2, 5]); ink(LAMP, 0.5, 1.1); g.restore(); ell(hops[m], 231, 7, 2.4); ink(RED, 0.7, 1); }
      for (let m = 0; m < 4; m++) seg(x - 12 - m * 3, y - 8 + m * 6, x - 22 - m * 4, y - 8 + m * 6, LAMP, 0.7, 1.2); glow(x, y, 60, 50, LAMP, 0.4); mind(x, y, 8.5, now, { red: 0.2 });
    },
    // 一会儿停在花上，一会儿停在屋顶、牛背、月亮边
    hop({ s, now }) {
      night(204, { clear: 1 }); moon(312, 58, 1); hut(316, 212, 1.15, now); ox(196, 252, 0.86, 0.8); stem(66, 246, 62, 17, PINK, now, 0, 7); stem(92, 252, 40, 12, ORA, now, 2, 6); tree(110, 206, 0.92, now); pot(356, 254, 34);
      const spot = [[66, 172], [196, 196], [316, 136], [110, 96], [356, 212], [312, 34], [196, 196], [66, 172]], q = Math.min(6.999, s * 0.95), n = Math.floor(q), u = ease(cl((q - n) * 1.7)), a = spot[n], b = spot[n + 1], pts = (i) => curve(spot[i][0], spot[i][1], (spot[i][0] + spot[i + 1][0]) / 2, Math.min(spot[i][1], spot[i + 1][1]) - 46, spot[i + 1][0], spot[i + 1][1]);
      for (let i = Math.max(0, n - 3); i < n; i++) { path(pts(i)); g.save(); g.setLineDash([3, 5]); ink(LAMP, 0.65 - (n - i) * 0.13, 1.3); g.restore(); } const now0 = pts(n), [x, y] = now0[Math.round(u * 24)]; path(part(now0, u)); g.save(); g.setLineDash([3, 5]); ink(LAMP, 0.75, 1.3); g.restore(); void a; void b;
      glow(x, y - 7, 56, 56, LAMP, 0.45); mind(x, y - 7, 8, now);
    },
    // 乱飞的光慢慢落下来，落在灯嘴上，成了一朵稳稳的火
    settle({ s, now }) {
      wall('#151e39'); g.fillStyle = LAND; g.fillRect(L, 226, R - L, 500); seg(L, 226, R, 226, PALE, 0.7, 1.2); const k = ramp(s, 0.2, 4), a = (1 - k) * 9, x = 218 + Math.cos(a) * 130 * (1 - k), y = lerp(84, 166, k) + Math.sin(a) * 40 * (1 - k), on = ramp(k, 0.96, 1);
      glow(218, 160, 70 + 230 * on, 60 + 130 * on, GOLD, 0.15 + 0.5 * on); for (const [a, b] of [[168, 209], [201, 209], [184, 192]]) { g.beginPath(); g.rect(a, b, 32, 16); fill('#4a3028'); ink(ORA, 0.9, 1.2); } // 几块砖垒的灯座
       lamp(200, 192, 2.1, now, 0);
      const tr = []; for (let q = 0; q <= 1; q += 0.05) { const kk = Math.max(0, k - 0.3 * (1 - q)), aa = (1 - kk) * 9; tr.push([218 + Math.cos(aa) * 130 * (1 - kk), lerp(84, 166, kk) + Math.sin(aa) * 40 * (1 - kk)]); } path(tr); ink(LAMP, 0.6 * (1 - on), 1.4); if (on > 0) flame(230, 174, 34 * on, now * 0.35, on); mind(x + 12 * on, y - 2 * on, lerp(8, 7, on), now, { gold: k }); calm(228, 160, now, on, 170, 0.62);
    },
    // 一屋子浮尘里，心是其中最小的一粒：找来找去才看见
    speck({ s, now }) {
      wall('#141c36'); path([[42, 36], [66, 32], [94, 38], [97, 62], [86, 78], [58, 80], [41, 66]]); g.closePath(); fill('#5a76b4'); ink(LAMP, 1, 2); // 墙上破开的一个洞
       g.fillStyle = LAND; g.fillRect(L, 240, R - L, 500); seg(L, 240, R, 240, PALE, 0.7, 1.2);
      path([[44, 70], [92, 40], [372, 240], [232, 240]]); g.closePath(); const q = g.createLinearGradient(60, 50, 310, 240); q.addColorStop(0, 'rgba(190,208,246,0.34)'); q.addColorStop(1, 'rgba(190,208,246,0.06)'); g.fillStyle = q; g.fill();
      const k = ramp(s, 1.4, 5.4); for (let n = 0; n < 150; n++) { const [u, w, e] = RND[n], t = u, xm = lerp(68, 302, t), ym = lerp(56, 240, t), d = (w - 0.5) * lerp(52, 118, t); if (ym - d * 0.72 > 234) continue; ell(xm + d * 0.66 + Math.sin(now * 0.5 + n) * 5, ym - d * 0.72 + Math.cos(now * 0.4 + n) * 5, 0.8 + e * 1.3, 0.8 + e * 1.3); fill(`rgba(${LAMP},${(0.35 + e * 0.4) * (1 - k * 0.45)})`); }
      const X = 196 + Math.sin(now * 0.8) * 20 + Math.sin(now * 2.1) * 8, Y = 146 + Math.cos(now * 0.9) * 14; light(X, Y, lerp(1.4, 4.2, k), GOLD, 1); glow(X, Y, 60, 60, GOLD, 0.45 * k); for (const r of [13, 21]) ring(X, Y, r + (1 - k) * 60, GOLD, 0.75 * k, 1.1);
      const sx = lerp(330, X + 34, k), sy = lerp(206, Y + 26, k); mind(sx, sy, 7, now);
    },
    // 风大，把灯放进墙上的灯龛，火就稳了
    niche({ s, now }) {
      wall('#1a2442'); g.fillStyle = LAND; g.fillRect(L, 246, R - L, 500); seg(L, 246, R, 246, PALE, 0.7, 1.2); const k = ramp(s, 1, 4.2), on = ramp(s, 4, 6.6);
      g.beginPath(); g.rect(206, 74, 118, 104); fill('#0b1124'); ink(STRAW, 1, 2.2); g.beginPath(); g.rect(196, 178, 138, 9); fill('#4a3028'); ink(ORA, 0.9, 1.2); glow(266, 134, 30 + 150 * on, 30 + 110 * on, GOLD, 0.2 + 0.45 * on);
      g.save(); g.beginPath(); g.rect(L, -400, R - L, 1100); g.rect(332, 66, -134, 120); g.clip('evenodd'); gust(now, 0.75, { y0: 20, y1: 236, m: 26 }); g.restore();
      const x = lerp(76, 256, k), y = lerp(214, 172, k) - Math.sin(Math.PI * k) * 26, w = 1 - ramp(k, 0.75, 1); lamp(x, y, 1.8, now, 0); at(x + 23, y - 14, 0.95 * w + Math.sin(now * 14) * 0.16 * w, () => flame(0, 0, lerp(22, 32, on), now * lerp(1.6, 0.35, 1 - w), 1)); mind(x + 23 + 12 * w, y - 22 + 6 * w, 6, now, { gold: 1 });
    },
    // 山洞是身体，心从洞里出来，一个人走很远；再收回来，红绳就掉了
    cave({ s, now, p }) {
      sky(1); moon(332, 44, 0.9); hills(196, L, R, 0.8); ground(198); const M = [[-90, 198], [-40, 128], [-4, 96], [30, 60], [64, 46], [98, 62], [124, 92], [150, 118], [176, 150], [206, 198]]; path([...M, [216, 210], [198, 230], [150, 246], [60, 254], [-40, 248], [-92, 226]]); g.closePath(); fill('#1d2947'); path(M); ink(LAMP, 1, 1.6); for (let n = 0; n < 34; n++) { const [q, w] = RND[n], x = -60 + q * 230, y = 110 + w * 86; if (y < 50 + Math.abs(x - 64) * 0.95 + 16) continue; seg(x, y, x + 12, y + 7, PALE, 0.32, 0.8); }
      const C = [[34, 236], [30, 190], [44, 156], [72, 144], [98, 152], [114, 182], [118, 236]]; path(C); g.closePath(); fill('#060a16'); ink(STRAW, 0.95, 1.8); for (const [x, k] of [[250, 0.5], [312, 0.42], [440, 0.5], [600, 0.45]]) hut(x, 200, k, now); tree(372, 202, 0.62, now); for (const x of [-140, -260, -370]) tree(x, 202, 0.7, now);
      const way = [...curve(76, 208, 190, 60, 250, 158, 14), ...curve(250, 158, 300, 96, 352, 128, 10), ...curve(352, 128, 420, 20, 268, 70, 14)], o = p.free > 0.01 ? p.out : ramp(s, 0.4, 6.4), i = Math.min(way.length - 1, o * (way.length - 1)), m = Math.floor(i), nx = way[Math.min(way.length - 1, m + 1)], x = lerp(way[m][0], nx[0], i - m), y = lerp(way[m][1], nx[1], i - m);
      if (m > 0) { path([...way.slice(0, m + 1), [x, y]]); g.save(); g.setLineDash([3, 5]); ink(LAMP, 0.7, 1.3); g.restore(); } glow(76, 208, 20 + 90 * p.free, 20 + 56 * p.free, GOLD, 0.6 * p.free);
      // 魔的红绳：绑在洞口，心收回来管住了，绳就断开掉在地上
      const f = p.free * ramp(s, 3, 5.4), rp = p.free > 0.01 ? 1 : 1; for (const [a, b, c, d] of [[30, 172, 122, 206], [28, 206, 118, 168], [30, 226, 122, 226]]) { if (f < 0.1) rope(curve(a, b, (a + c) / 2, (b + d) / 2 + 8, c, d), RED, 0.95 * rp, 3.4); else { rope(curve(a, b, a - 3, lerp(d, 246, f), lerp((a + c) / 2, a + 20, f), lerp((b + d) / 2, 244, f)), RED, 0.8, 2.8); rope(curve(c, d, c + 5, lerp(b, 246, f), lerp((a + c) / 2, c + 24, f), lerp((b + d) / 2, 248, f)), RED, 0.8, 2.8); } }
      mind(x, y, lerp(7.5, 10, p.free * (1 - p.out)), now, { gold: p.free * (1 - p.out) }); if (f > 0.5) calm(76, 208, now, f, 90, 0.7);
    },
    // 船在浪上摇，罐里的水一直泼出去，怎么也装不满
    boat({ s, now }) {
      sky(0.7); moon(70, 46, 0.9); hills(172, L, R, 0.6); water(0, 2, 0.24, 188); const t = Math.sin(now * 1.5), a = 0.2 * t, y = 186 + Math.sin(now * 1.5 + 1) * 7, lv = lerp(0.62, 0.34, ramp(s, 0.5, 6));
      at(200, y, a, () => { boat(0, 0, 1.75); at(34, -10, 0, () => { const h = 62; pot(0, 0, h); g.beginPath(); g.ellipse(0, -h * lv, h * 0.42, h * 0.08, -a, 0, TAU); fill(`rgba(${GOLD},0.75)`); ink('255,240,200', 0.9, 1); g.save(); shape([[-h * 0.13, -h * 0.86], [-h * 0.62, -h * 0.72, -h * 0.58, -h * 0.2, -h * 0.16, 0], [h * 0.16, 0], [h * 0.58, -h * 0.2, h * 0.62, -h * 0.72, h * 0.13, -h * 0.86]]); g.closePath(); g.clip(); g.fillStyle = `rgba(${GOLD},0.5)`; g.fillRect(-60, -h * lv, 120, 80); g.restore(); }); mind(-36, -26, 8.5, now); });
      const e = t > 0 ? 1 : -1; for (let n = 0; n < 9; n++) { const q = mod(now * 0.9 + n / 9, 1), x = 238 + e * (12 + q * 42), yy = y - 66 - Math.sin(Math.PI * q) * 12 + q * q * 74; ell(x, yy, 3.4, 4.8); fill(`rgba(${GOLD},${cl(1.4 * (1 - q * 0.5) * Math.abs(t))})`); }
      water(3, 6, 0.2, 186);
    },
    // 荷叶上的心：红的雨点落下来，滚走了，一点也不沾
    leaf({ s, now }) {
      sky(0.7); hills(166, L, R, 0.6); pond(170, now, '#122445'); for (const [x, y, w] of [[-30, 196, 52], [60, 184, 30], [346, 188, 40], [440, 214, 60], [-170, 214, 60], [580, 196, 50], [-320, 192, 50], [720, 216, 60]]) pad(x, y, w); lotus(332, 184, 0.9); lotus(52, 182, 0.7, { open: 0.3 });
      const k = ramp(s, 0.4, 5), X = lerp(168, 200, k); ell(200, 226, 112, 29); fill('#205654'); ink(LEAF, 1, 1.8); for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU + 0.2; path(curve(200, 224, 200 + Math.cos(t) * 60, 221 + Math.sin(t) * 13, 200 + Math.cos(t) * 104, 226 + Math.sin(t) * 26)); ink(LEAF, 0.45, 0.8); }
      for (let n = 0; n < 60; n++) { const [q, w] = RND[n + 80], x = L + ((n + q) / 60) * (R - L), end = Math.abs(x - 200) < 108 ? 216 : 262, y = mod(w * 330 + now * 190, 330) - 70; if (y < end) seg(x, y, x - 1, y + 11, RED, 0.75, 1.6); }
      for (let n = 0; n < 10; n++) { const t = mod(now * 0.34 + n / 10, 1), e = n % 2 ? 1 : -1, x = 200 + e * (18 + t * 100), y = 214 + t * 16 + (t > 0.9 ? (t - 0.9) * 120 : 0); ell(x, y, 4.4, 3.3); fill(`rgba(${RED},0.85)`); ink('255,190,170', 0.9, 0.8); }
      glow(X, 200, 100, 70, GOLD, 0.5); mind(X, 202, 9.5, now, { gold: 1 }); for (const r of [16, 25]) ring(X, 202, r, GOLD, 0.6 * k, 1);
    },
    // 夜里走进林子：黑影围过来，他照样走，影子往两边退
    nofear({ s, now }) {
      night(196, { clear: 0.5, far: 0.5 }); const x = lerp(44, 214, ramp(s, 0.2, 6)); g.beginPath(); g.moveTo(L, 226); g.quadraticCurveTo(200, 214, R, 226); g.lineTo(R, 252); g.quadraticCurveTo(200, 244, L, 252); g.closePath(); fill('rgba(74,66,56,0.5)'); ink(GOLD, 0.4, 1);
      for (const [n, a] of [-390, -300, -214, -130, -40, 34, 118, 206, 292, 366, 450, 540, 640, 740].entries()) tree(a, 212, 0.95 + RND[n][0] * 0.45, now, { bare: n % 3 === 1 ? 1 : 0, c: '#122b36' });
      for (const [n, a, y] of [[0, 96, 180], [1, 178, 172], [2, 262, 178], [3, 334, 170], [4, 20, 172], [5, 430, 178], [6, -80, 176], [7, 540, 172]]) { const near = 1 - cl(Math.abs(a - x) / 130), away = (a < x ? -1 : 1) * 36 * near; glow(a + away, y - 26 * near, 44, 56, '3,4,10', 0.95 * (1 - near * 0.65)); smoke(a + away, y + 20, 70, now + n, 0.55 * (1 - near * 0.8), '150,90,110'); }
      prints(Array.from({ length: 12 }, (_, n) => [x - 18 - n * 17, 238]), GOLD, 0.7, 0.8); glow(x, 218, 130, 90, GOLD, 0.6); mind(x, 220, 9.5, now, { gold: 1 }); for (const r of [16, 24]) ring(x, 220, r, GOLD, 0.6, 1);
    },
    // 一口陶罐，里面亮着一点光；一块小石子碰上来就裂
    jar({ s, now }) {
      wall('#151e39'); g.fillStyle = LAND; g.fillRect(L, 244, R - L, 500); seg(L, 244, R, 244, PALE, 0.7, 1.2); const k = ramp(s, 2, 2.3), c = ramp(s, 2.2, 5); for (const [x, h] of [[-40, 90], [-150, 70], [-270, 96], [450, 90], [560, 66], [690, 96]]) pot(x, 252, h, 0.6);
      glow(200, 176, 120, 110, ORA, 0.4); pot(200, 250, 172); glow(200, 176, 60, 56, GOLD, 0.55); mind(200, 176, 10, now, { gold: 0.4 });
      const sx = lerp(400, 292, ramp(s, 1.2, 2.1)) + 30 * ramp(s, 2.1, 2.8), sy = lerp(116, 160, ramp(s, 1.2, 2.1)) + 86 * ramp(s, 2.1, 2.8) ** 2; ell(sx, sy, 7, 5.4); fill('#5a688e'); ink(LAMP, 1, 1.2);
      const cr = [[[284, 160], [262, 150], [250, 168], [226, 156], [210, 132]], [[262, 150], [252, 126], [232, 118]], [[250, 168], [246, 194], [222, 212], [226, 234]], [[246, 194], [264, 204]], [[226, 156], [206, 192], [180, 204]]]; for (const q of cr) { const m = part(q.flatMap((a, n) => (n ? Array.from({ length: 6 }, (_, j) => [lerp(q[n - 1][0], a[0], (j + 1) / 6), lerp(q[n - 1][1], a[1], (j + 1) / 6)]) : [a])), c); if (c > 0.01) { path(m); ink('12,8,10', 1, 3.4); path(m); ink('255,226,158', 0.95, 1.2); } }
      if (k > 0) for (const [n, x, y] of [[0, 292, 246], [1, 306, 250], [2, 280, 253]]) { const f = ramp(s, 2.3 + n * 0.3, 3.2 + n * 0.3); path([[lerp(276, x, f) - 6, lerp(158, y, f * f)], [lerp(276, x, f) + 4, lerp(158, y, f * f) - 5], [lerp(276, x, f) + 7, lerp(158, y, f * f) + 3]]); g.closePath(); dim(f * 3, () => { fill('#5a3d2c'); ink(ORA, 1, 1); }); }
    },
    // 一座古印度的城：砖墙、壕沟、方门楼。心在城里，城门关上；魔来攻；赢了以后，它不在功劳上坐下，照样上城墙巡夜
    city({ s, now, p }) {
      sky(0.8 - 0.2 * p.war); hills(178, L, R, 0.6); ground(214); const w = p.war * (1 - p.won), hit = p.won > 0 ? 1 : ramp(s, 2, 6) * p.war;
      for (const [x, ww, fl] of [[176, 50, 2], [232, 60, 1], [284, 44, 2], [130, 44, 1]]) hall(x, 214, ww, 28, fl, { lit: 0.6, now }); glow(204, 170, 130, 80, GOLD, 0.3 + 0.2 * p.close);
      cityWall(92, 316, 226, 46); g.beginPath(); g.rect(176, 150, 56, 76); fill('#3a2a2c'); ink(ORA, 1, 1.5); for (let x = 182; x < 232; x += 7) seg(x, 152, x, 178, STRAW, 0.5, 0.9); for (const x of [178, 230]) { g.beginPath(); g.rect(x - 4, 150, 8, 76); fill('#5a4326'); ink(STRAW, 0.95, 1.2); } g.beginPath(); g.moveTo(168, 150); g.quadraticCurveTo(170, 130, 184, 130); g.lineTo(224, 130); g.quadraticCurveTo(238, 130, 240, 150); g.closePath(); fill('#3c3626'); ink(STRAW, 1, 1.4); for (const x of [190, 204, 218]) { seg(x, 130, x, 123, STRAW, 1, 1.2); ell(x, 126, 1.9, 2.3); fill(`rgb(${GOLD})`); }
      g.beginPath(); g.rect(186, 184, 36, 42); fill('#2a2418'); ink(STRAW, 0.9, 1.2); glow(204, 206, 26, 26, GOLD, 0.8 * (1 - p.close)); for (const e of [-1, 1]) { const ww = 18 * p.close; g.beginPath(); g.rect(e > 0 ? 222 - ww : 186, 184, ww, 42); fill('#5a4326'); ink(GOLD, 0.95, 1.2); if (p.close > 0.8) for (const q of [5, 9, 13]) seg(e > 0 ? 222 - q : 186 + q, 186, e > 0 ? 222 - q : 186 + q, 225, STRAW, 0.5, 0.8); } if (p.close > 0.8) seg(184, 206, 224, 206, STRAW, 1, 4); /* 门闩 */
      g.beginPath(); g.rect(L, 232, R - L, 20); fill('#16305a'); seg(L, 232, R, 232, LAMP, 0.8, 1.2); seg(L, 252, R, 252, LAMP, 0.5, 1); for (let n = 0; n < 34; n++) { const x = L + n * 37 + Math.sin(now + n) * 5; seg(x, 238 + (n % 3) * 4, x + 15, 238 + (n % 3) * 4, LAMP, 0.4, 0.8); }
      // 魔的军队从两边压上来，箭是红的；城里射出去的是金的
      for (const e of [-1, 1]) { const back = hit * 74 + p.won * 160; for (const [n, d] of [0, 74, 150, 230, 310].entries()) mara(204 + e * (176 + d + back), 188 - (n % 2) * 12, 40, now + n * 3 + e, p.war * (1 - p.won * 0.85)); if (w > 0.05) for (let n = 0; n < 5; n++) { const t = mod(now * 0.55 + n / 5 + (e > 0 ? 0.1 : 0), 1), a = 204 + e * (150 + hit * 50), x = lerp(a, 204 + e * 112, t); arrow(x, 176 - Math.sin(Math.PI * t) * 34 + n * 5, e > 0 ? Math.PI + 0.3 : -0.3, 36, RED, w * 0.95); const q = mod(now * 0.62 + n / 5, 1); arrow(lerp(204 + e * 60, a + e * 34, q), 158 - Math.sin(Math.PI * q) * 40 + n * 4, e > 0 ? lerp(-0.5, 0.5, q) : Math.PI - lerp(-0.5, 0.5, q), 38, GOLD, w); } }
      const px = p.won > 0.01 ? lerp(204, 128, ramp(p.won, 0.3, 1)) + Math.sin(now * 0.5) * 12 * p.won : 204, py = lerp(lerp(206, 112, ease(Math.min(1, p.close * 1.2))), 162, p.won); if (p.won > 0.3) prints(Array.from({ length: 5 }, (_, n) => [px + 18 + n * 13, 176]).filter(([x]) => x < 170), GOLD, 0.8, 0.6); glow(px, py, 70, 54, GOLD, 0.6); mind(px, py, 9, now, { gold: 1 }); if (w > 0.1 || p.close < 1) ring(px, py, 15, GOLD, 0.6, 1);
      if (p.won > 0.2) { dim(p.won, () => { for (let n = 0; n < 12; n++) { const [q, w] = RND[n + 30], x = n % 2 ? 330 + q * 70 : 8 + q * 74, y = 219 + w * 9; seg(x - 12, y - 4 + q * 7, x + 12, y + 4 - q * 7, RED, 0.9, 1.7); } }); } // 断了的红箭散在城外
    },
    // 林边的地上铺着一块布，光一点点暗下去，只剩一圈
    bier({ s, now }) {
      night(188, { clear: 0.8 }); woods(190, L, R, 0.42, now); tufts(204, 262, 26); const k = ramp(s, 1.4, 5.4); path([[96, 246], [126, 222], [312, 222], [290, 246]]); g.closePath(); fill('#4a4468'); ink(PALE, 0.95, 1.4); for (let n = 1; n < 9; n++) seg(96 + n * 21.6, 246, 126 + n * 20.6, 222, PALE, 0.28, 0.8); for (let n = 0; n < 15; n++) seg(98 + n * 13.6, 247, 96 + n * 13.6, 252, PALE, 0.8, 0.9);
      const y = lerp(206, 228, ramp(s, 0.2, 2)); glow(200, y, 90, 50, LAMP, 0.45 * (1 - k)); light(200, y, 9, LAMP, 1 - k); ring(200, y, 10, PALE, 0.95 * k, 1.8); smoke(200, y - 10, 70, now, k * (1 - ramp(s, 6, 7) * 0.4)); for (let n = 0; n < 9; n++) { const [q, w] = RND[n + 9], t = cl(ramp(s, 1 + n * 0.5, 4 + n * 0.5)), x = 70 + q * 270 + Math.sin(t * 7 + n) * 10; at(x, lerp(90, 226 + w * 30, t), t * 5 + n, () => { ell(0, 0, 5, 2.2); fill('#6a5236'); ink(STRAW, 0.9, 0.8); }); }
    },
    // 同一块地上只有一截木头：没人捡，草从旁边长起来
    log({ s, now }) {
      night(188, { clear: 0.8 }); woods(190, L, R, 0.42, now); const k = ramp(s, 0.4, 5.4); g.fillStyle = 'rgba(74,66,56,0.45)'; g.fillRect(L, 254, R - L, 34); seg(L, 254, R, 254, STRAW, 0.5, 1);
      at(204, 222, -0.05, () => { path([[-104, -15], [100, -17], [104, 15], [-102, 17]]); g.closePath(); fill('#3b3040'); ink('198,150,116', 1, 1.8); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-92, -10 + n * 4.4); g.bezierCurveTo(-40, -14 + n * 5, 30, -6 + n * 4, 92, -11 + n * 4.8); ink('198,150,116', 0.45, 0.9); } path([[-20, -16], [-28, -42], [-16, -46], [-6, -17]]); g.closePath(); fill('#3b3040'); ink('198,150,116', 1, 1.5); ell(-22, -44, 6.4, 2.8, -0.2); fill('#5c4a48'); ink('198,150,116', 1, 1); ell(103, -1, 9, 16.4); fill('#5c4a48'); ink('198,150,116', 1, 1.6); for (const r of [0.66, 0.34]) { ell(103, -1, 9 * r, 16.4 * r); ink('198,150,116', 0.8, 0.9); } });
      for (let n = 0; n < 22; n++) { const [q, w] = RND[n + 50]; tuft(92 + n * 11 + q * 6, 242 + w * 7, (0.6 + w * 1.3) * (0.15 + 1.5 * k)); } for (const [n, x] of [-60, 384, -200, 520, 660].entries()) tuft(x, 236, 1 + n * 0.1);
      // 路上的人一个个走过去，没有人停下来捡
      for (let n = 0; n < 5; n++) { const x = L + mod(n * 250 + 140 + s * 34 + now * 6, R - L), y = 262 - Math.abs(Math.sin(now * 2.6 + n)) * 3; light(x, y, 5.6, LAMP, 0.95); }
    },
    // 仇人之间：你射我，我射你，墙上扎了几支箭
    foe({ s, now }) {
      night(208, { clear: 0.8 }); hut(116, 220, 1.35, now); hut(296, 220, 1.35, now + 3, 1); const k = ramp(s, 0, 6); glow(66, 196, 60, 50, RED, 0.5); glow(346, 196, 60, 50, RED, 0.5);
      for (let n = 0; n < 6; n++) { const d = n % 2, t = mod(now * 0.36 + n / 6, 1), x = d ? lerp(330, 142, t) : lerp(82, 268, t); arrow(x, 186 - Math.sin(Math.PI * t) * 96 + n * 3, d ? Math.PI + lerp(0.8, -0.8, t) : lerp(-0.8, 0.8, t), 40, RED, 0.95); } for (let n = 0; n < 4; n++) { dim(ramp(k, n * 0.2, n * 0.2 + 0.15), () => { arrow(146 - (n % 2) * 9, 190 - n * 9, Math.PI + 0.4, 24, RED); arrow(266 + (n % 2) * 9, 188 - n * 9, -0.4 + Math.PI * 2, 24, RED); }); }
      mind(66, 200, 8.5, now, { red: 0.95 }); mind(346, 200, 8.5, now, { red: 0.95 });
    },
    // 一个仇人也没有，火是从自己屋里起的，整间屋烧掉
    own({ s, now }) {
      night(222, { clear: 0.7 }); const k = ramp(s, 0.8, 6), X = 200; glow(X, 170, 90 + 120 * k, 80 + 80 * k, RED, 0.25 + 0.5 * k);
      const roof = [[-92, -78], [-52, -146, 0, -152], [52, -146, 92, -78]]; g.beginPath(); g.rect(X - 68, 144, 136, 80); fill(k > 0.5 ? '#2a1a24' : '#17233f'); ink(PALE, 0.9, 1.6); at(X, 224, 0, () => { shape(roof); g.closePath(); dim(1 - k * 0.55, () => { fill('#1f2c4d'); }); ink(k > 0.6 ? RED : PALE, 0.95, 1.6); for (let n = -7; n <= 7; n++) if (n % 3 || k < 0.6) seg(n * 4, -148, n * 12, -80, k > 0.5 ? ORA : PALE, 0.35, 0.8); });
      g.beginPath(); g.rect(X - 24, 160, 48, 64); fill('#0b1020'); ink(PALE, 0.9, 1.3); const y = 200; for (const [n, d, h] of [[0, -14, 34], [1, 14, 38], [2, 0, 46]]) flame(X + d, 222, h * (0.35 + 0.8 * k), now, 1, n); mind(X, y, 9, now, { red: 0.95 });
      for (const [n, dx, dy, h] of [[0, -58, -84, 50], [1, -28, -128, 62], [2, 4, -140, 66], [3, 34, -122, 60], [4, 62, -84, 50], [5, -66, 0, 40], [6, 66, 0, 40], [7, -44, -40, 30], [8, 46, -40, 32]]) flame(X + dx, 222 + dy, h * ramp(k, 0.18 + n * 0.07, 0.55 + n * 0.05), now, 1, n * 2); for (let n = 0; n < 16; n++) { const t = mod(now * 0.5 + n / 16, 1); ell(X - 70 + RND[n][0] * 140 + Math.sin(t * 6) * 8, 110 - t * 130, 1.5, 1.5); fill(`rgba(${ORA},${(1 - t) * k})`); }
    },
    // 父母亲人把东西送到面前；心走对了方向，整片地都亮起来开了花
    kin({ s, now, p }) {
      night(196, { clear: 1 }); moon(60, 46, 0.9); hut(200, 200, 1.1, now, 1, GOLD); for (const [x, k] of [[-70, 0.7], [-200, 0.6], [470, 0.7], [620, 0.6]]) hut(x, 202, k, now); const r = p.right, gv = p.give;
      glow(200, 226, 60 + 380 * r, 44 + 90 * r, GOLD, 0.2 + 0.42 * r); for (let n = 0; n < 84; n++) { const [q, w, e] = RND[n + 120], x = L + ((n + q) / 84) * (R - L), y = 212 + w * 50, on = ramp(r, 0.15 + Math.abs(x - 200) / 900, 0.4 + Math.abs(x - 200) / 900); if (Math.hypot(x - 200, (y - 232) * 2) < 40) continue; if (on > 0.02) stem(x, y, (16 + e * 12) * on, (5 + e * 3) * on, [PINK, ORA, LAMP][n % 3], now, n, 5); else tuft(x, y, 0.5); }
      const a = 1 - r * 0.6, m = lerp(210, 78, r > 0.01 ? 1 : ramp(s, 0.4, 5) * gv); for (const [n, e, c, y] of [[0, -1, ORA, 222], [1, 1, '240,200,210', 222], [2, -1, LAMP, 250], [3, 1, LAMP, 250]]) { const x = 200 + e * (m + (n > 1 ? 16 : 0)); light(x, y, n > 1 ? 6.4 : 9, c, 0.95); dim(1, () => { const ix = 200 + e * (m - 26 + (n > 1 ? 8 : 0)); if (n === 0) { bowl(ix, y + 12, 34); for (const d of [-8, 0, 8]) { ell(ix + d, y - 4, 6, 5); fill('#d8c79a'); ink(STRAW, 1, 0.9); } } if (n === 1) pot(ix, y + 12, 36); if (n === 2) { cloth(ix, y + 9, 32, 2); } if (n === 3) for (const d of [-6, 0, 6]) { ell(ix + d * 1.3, y + 5 - (d ? 0 : 8), 6, 6); fill('#c77a3a'); ink(ORA, 1, 0.9); } }); } void a;
      calm(200, 236, now, r, 300, 0.2); mind(200, 232, lerp(7.5, 11, r), now, { gold: r });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
