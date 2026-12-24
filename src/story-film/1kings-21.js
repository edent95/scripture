// 《列王纪上》第 21 章故事版的画面：拿伯的葡萄园。王要，他不给；耶洗别写信、盖印、找人作假见证；拿伯死了，亚哈去占园子，以利亚在园子里找到他。
// 光：拿伯 = 黄绿，亚哈 = 紫，耶洗别 = 玫红（都有窄金额带），以利亚 = 金，两个无赖 = 灰褐，亚哈的儿子 = 浅紫。
// 拿伯的死只画城外散落的石头和一圈熄掉的光；耶洗别的结局只画城墙上一点光灭了。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AHAB, BAAL, EARTH, IVORY, JEROBOAM, JEZEBEL, NABOTH, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';

const GOLDLT = '255,214,120', ROGUE = '176,160,146', SONA = '220,190,255', BAASHA = '224,122,96';
const RND = (() => { const r = seeded(21021); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '就在亚哈王宫旁边', set: 'want', dur: 7.5, p: {} },
  { at: '耶和华不许他把祖先的产业交出去', set: 'fathers', dur: 8, p: {} },
  { at: '又烦闷又恼怒地回宫', set: 'bed', dur: 7.5, p: {} },
  { at: '王后耶洗别知道了原因', set: 'cheer', dur: 7.5, p: {} },
  { at: '她用亚哈的名义写信', set: 'letter', dur: 8, p: {} },
  { at: '当众作见证', set: 'witness', dur: 7.5, p: {} },
  { at: '人们把拿伯拉到城外', set: 'stones', dur: 8, p: {} },
  { at: '去占那葡萄园', set: 'take', dur: 7.5, p: {} },
  { at: '耶和华叫以利亚去葡萄园见亚哈', set: 'sent', dur: 7.5, p: {} },
  { at: '我的仇敌啊，你找到我了吗', set: 'found', dur: 7.5, p: {} },
  { at: '灾祸要临到亚哈的家', set: 'houses', dur: 8, p: {} },
  { at: '卖了自己去作恶', set: 'sold', dur: 7.5, p: {} },
  { at: '就撕裂衣服，穿上麻布', set: 'humble', dur: 8, p: {} },
  { at: '这灾祸不会在亚哈的日子降下', set: 'later', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = divided(K), { above, crown, curve, day, eli, fade, folks, haze, idol, king, land, mantle, mat, one, out: ringOut, prints, pts, say, shape, veil, vision, who } = S;
  const ahab = (x, y, r, now, a = 1) => king(x, y, r, now, AHAB, a), jez = (x, y, r, now, a = 1) => king(x, y, r, now, JEZEBEL, a), nab = (x, y, r, now, a = 1) => who(x, y, r, now, NABOTH, a);
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.3 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  /** 一株绑在木桩上的葡萄：叶子、卷须、两串果。(x, y) 是根，k=1 高约 58；dim 0–1 变暗 */
  const stock = (x, y, k, now, seed = 0, dim = 0) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 0.7 + seed) * 1.2, leaf = dim > 0.5 ? '#26352f' : '#2f5c44', line = dim > 0.5 ? '116,136,124' : '160,214,150'; seg(0, 0, 0, -58, WOOD, 0.9, 2.6); seg(-26, -44, 26, -44, WOOD, 0.7, 1.8); shape([[2, 0], [-9, -20, 3, -32], [9, -40, 0, -47]]); ink('150,108,78', 1, 3.4); shape([[0, -46], [-14, -54, -27, -44], [-34, -38, -31, -28]]); ink('150,108,78', 1, 2); shape([[0, -46], [14, -55, 27, -44], [34, -38, 31, -28]]); ink('150,108,78', 1, 2); for (let n = 0; n < 11; n++) { const u = -30 + n * 6, v = -47 + Math.sin(n * 2.3 + seed) * 7 + Math.abs(u) * 0.22, r = 6 + RND[n + seed * 11] * 2.6; path([[u + w - r, v], [u + w - r * 0.5, v - r * 0.55], [u + w, v - r], [u + w + r * 0.55, v - r * 0.5], [u + w + r, v + r * 0.1], [u + w + r * 0.4, v + r * 0.4], [u + w, v + r * 0.95], [u + w - r * 0.45, v + r * 0.4]]); g.closePath(); fill(leaf); ink(line, 0.9, 0.9); } for (const u of [-18, 15]) for (let m = 0; m < 9; m++) { const row = m < 4 ? 0 : m < 7 ? 1 : 2, c = m - [0, 4, 7][row]; ell(u + (c - (3 - row) / 2) * 4.4 + w, -34 + row * 4.4, 2.6, 2.6); fill(dim > 0.5 ? '#3e2f48' : '#8a4c8c'); ink(dim > 0.5 ? '120,104,130' : '232,176,226', 0.9, 0.7); } });
  /** 葡萄园：三排，四周矮石墙；x0..x1 横向范围 */
  const yard = (now, x0, x1, { dim = 0, y = 186 } = {}) => { g.fillStyle = dim > 0.5 ? '#231f2a' : '#33302f'; g.fillRect(x0 - 12, y - 6, x1 - x0 + 24, 116); S.ashlar(x0 - 12, x1 + 12, y - 2, 1, 9, 2, 2.4); for (let r = 0; r < 3; r++) { const k = 0.62 + r * 0.17, st = 62 * k; let i = 0; for (let x = x0 + 14 + (r % 2) * 16; x < x1 - 8; x += st) stock(x, y + 24 + r * 34, k, now, (r * 7 + i++) % 9, dim); } };
  const palace = (x, y, k, now, lit = 1) => S.cedarHouse(x, y, k, now, { lit, win: lit });
  const silver = (x, y, a = 1) => fade(a, () => { S.sack(x, y, 0.8); for (let m = 0; m < 5; m++) { const u = x - 11 + m * 5.5, v = y + 6 - (m % 2) * 3; path([[u - 4, v + 2], [u - 3, v - 2], [u + 2, v - 3], [u + 4, v], [u + 2, v + 3]]); g.closePath(); fill('#dfe6f6'); ink('255,255,255', 1, 0.8); } });
  return {
    want({ now, s }) {
      day(0.5); land(150); palace(330, 200, 0.82, now); yard(now, -160, 220); nab(80, 270, 12, now); const t = ramp(s, 0.4, 2.8), k = ramp(s, 4.4, 6.4); ahab(lerp(330, 264, t), lerp(214, 244, t), 13, now); say(264, 244, Math.PI, now, AHAB, ramp(s, 3, 3.8), 70, 20, 0.4); for (let n = 0; n < 3; n++) silver(lerp(330, 228 - n * 26, k), 284, k);
    },
    fathers({ now, s }) {
      day(0.5); land(150); palace(340, 200, 0.76, now); yard(now, -160, 226); nab(96, 266, 13.5, now); say(96, 266, 0, now, NABOTH, ramp(s, 0.6, 1.4), 80, 20, 0.45); const b = ramp(s, 5.8, 7.4); ahab(lerp(276, 306, b), 246, 12, now, 1 - 0.35 * b); for (let n = 0; n < 3; n++) silver(lerp(236 + n * 16, 296 + n * 16, b), 286, 0.9 - 0.3 * b); vision(120, 88, 150, 58, ramp(s, 1.8, 3), () => { for (let n = 0; n < 5; n++) { const k = ramp(s, 2.6 + n * 0.6, 3.4 + n * 0.6), x = 22 + n * 48; if (k < 0.01) continue; fade(k, () => stock(x + 16, 122, 0.62, now, n)); if (n < 4) out(x - 4, 110, 4.6, NABOTH, 0.85 * k); else nab(x - 4, 108, 6.6, now, k); } }); // 一代传一代，都是同一片园子
    },
    bed({ now, s }) {
      S.ivoryHall(now, { win: 40, view: () => { sky(1); } }); const t = ramp(s, 0.2, 2), k = ramp(s, 2.4, 4.6); mat(250, 246, 170); ahab(lerp(120, 214, t) + k * 74, 232, lerp(12.5, 10.5, k), now, 1 - 0.5 * k); fade(ramp(s, 1.8, 3), () => { mat(110, 278, 100); S.cakeOn(84, 272, 13, 1, 1); S.bowl(118, 276, 1, 1, 1); S.pot(150, 278, 28); }); veil(0.2 * k);
    },
    cheer({ now, s }) {
      S.ivoryHall(now, { win: 40, view: () => { sky(1); } }); mat(250, 246, 170); const t = ramp(s, 0, 2), k = ramp(s, 4, 6); jez(lerp(-20, 172, t), 226, 13, now); ahab(lerp(288, 262, k), 230, lerp(10.5, 12.5, k), now, 0.5 + 0.5 * k); say(172, 226, 0, now, JEZEBEL, ramp(s, 2, 2.8), 60, 18, 0.4); mat(110, 278, 100); S.cakeOn(84, 272, 13, 1, 1); S.bowl(118, 276, 1, 1, 1); S.pot(150, 278, 28); vision(250, 112, 104, 46, ramp(s, 3.2, 4.6), () => { for (let n = 0; n < 4; n++) stock(190 + n * 40, 142, 0.7, now, n); });
    },
    letter({ now, s }) {
      S.ivoryHall(now, { win: 24, view: () => { sky(1); } }); jez(60, 226, 13, now); const w = ramp(s, 0.4, 3), r = ramp(s, 3.2, 4.4), p = ramp(s, 4.6, 5.4), q = ramp(s, 6.2, 8), X = lerp(210, 296, q); at(X, 160, 0, () => { const h = lerp(104, 16, r); g.fillStyle = '#cdb98e'; path([[-74, -h / 2], [74, -h / 2 - 2], [76, h / 2], [-72, h / 2 + 2]]); g.closePath(); fill('#cdb98e'); ink('255,240,206', 1, 1.6); if (r < 0.4) for (let n = 0; n < 7; n++) { const z = cl(w * 7 - n); if (z > 0) for (let m = 0; m < 14; m++) if (m / 14 < z) { const x = 62 - m * 9, y = -40 + n * 13; seg(x, y, x - 4 + (m % 3), y + 5 - (m % 2) * 7, '70,48,40', 1, 1.6); } } if (r > 0.6) { for (const e of [-5, 0, 5]) seg(-72, e, 74, e, '150,120,80', 0.6, 0.9); seg(0, -10, 0, 10, '110,72,50', 1, 3); if (p > 0.5) { ell(0, 0, 11, 9); fill('#a8553a'); ink('255,190,150', 1, 1.6); path([[-5, 2], [-2, -4], [3, -3], [5, 2]]); ink('90,34,26', 1, 1.6); } if (p < 1 || s < 5.8) at(0, lerp(-60, -14, p) - 30 * ramp(s, 5.5, 6), 0, () => { path([[-7, -16], [7, -16], [9, 4], [-9, 4]]); g.closePath(); fill('#c9963e'); ink('255,236,170', 1, 1.6); }); } }); one(lerp(300, 372, q), 232, LAMP, 8, 1, now); if (q > 0.01) prints((u) => [lerp(300, lerp(300, 372, q) - 12, u), 246], 1, LAMP, 1, 0.12);
    },
    witness({ now, s }) {
      day(0.35); S.gateway(now, { lit: 0.6 }); const k = ramp(s, 3, 5.8); folks(pts(44, 200, 270, 250, 16, 9).map(([x, y]) => [x + (x - 150) * 0.16 * k, y + 4 * k]), now, { r: 5.4 }); nab(150, 222, 13, now, 1 - 0.35 * k); const t = ramp(s, 0.4, 2); for (const [x, y] of [[262, 218], [288, 230]]) one(lerp(x + 170, x, t), y, ROGUE, 9.5, 1, now); say(262, 218, Math.PI, now, ROGUE, ramp(s, 2.2, 3), 70, 18, 0.35); say(288, 230, Math.PI, now, ROGUE, ramp(s, 3.2, 4), 40, 16, 0.3);
    },
    stones({ now, s }) {
      day(0.3 * (1 - ramp(s, 3, 6))); S.wild(150); S.hebron(84, 178, 0.62, now, { lit: 0.4, gate: 0.5 }); const t = ramp(s, 0, 2.4), k = ramp(s, 3.6, 5.8), P = curve([110, 206], [150, 246], [210, 250], [268, 240]), [x, y] = P(t); if (k < 0.98) nab(x, y, 12.5, now, 1 - k); for (let n = 0; n < 24; n++) { const q = ramp(s, 2.6 + RND[n] * 2, 3.2 + RND[n] * 2), a = RND[n + 30] * 6.283, d = 40 + RND[n + 60] * 46, X = 268 + Math.cos(a) * d * 1.3, Y = 248 + Math.sin(a) * d * 0.42; if (q > 0) fade(q, () => at(X, Y, a, () => { const r = 5 + RND[n + 90] * 6; path([[-r, r * 0.4], [-r * 0.6, -r * 0.7], [r * 0.4, -r * 0.8], [r, 0], [r * 0.5, r * 0.7]]); g.closePath(); fill('#5a6080'); ink(IVORY, 0.95, 1.1); })); } veil(0.2 * k); if (k > 0.4) out(268, 246, 10, NABOTH, (k - 0.4) * 1.6);
    },
    take({ now, s }) {
      day(0.4); land(150); palace(340, 200, 0.76, now); jez(352, 226, 10, now); say(352, 226, Math.PI, now, JEZEBEL, ramp(s, 0.4, 1.2) * (1 - ramp(s, 2.6, 3.2)), 40, 14, 0.4); yard(now, -160, 226); out(70, 270, 9.5, NABOTH, 0.9); const P = curve([300, 232], [270, 276], [220, 280], [140, 270]), t = ramp(s, 1.6, 6.6); prints((q) => { const [x, y] = P(q); return [x, y + 13]; }, t, AHAB, 1.1, 0.09); const [x, y] = P(t); ahab(x, y, 13, now); haze(60, 236, 260, 60, 0.35 * ramp(s, 5.4, 7.2), AHAB);
    },
    sent({ now, s }) {
      sky(1); land(150); above(70, ramp(s, 0, 1.6), now); mantle(60, 272, 0.6); yard(now, 236, 470, { dim: 1, y: 180 }); ahab(346, 252, 10.5, now, 0.9); const P = curve([40, 240], [90, 258], [150, 262], [214, 250]), t = ramp(s, 2.6, 7); prints((q) => { const [x, y] = P(q); return [x, y + 13]; }, t, GOLDLT, 1.1, 0.09); const [x, y] = P(t); eli(x, y, 13, now);
    },
    found({ now, s }) {
      sky(1); land(150); yard(now, -160, 470, { dim: 1, y: 176 }); const k = ramp(s, 4, 6.6); haze(110, 246, 150, 90, 0.5); eli(110, 250, 14, now); mantle(48, 284, 0.6); ahab(276, 250, 13, now, 1 - 0.45 * k); say(276, 250, Math.PI, now, AHAB, ramp(s, 0.4, 1.2) * (1 - ramp(s, 3, 3.6)), 80, 20, 0.45); say(110, 250, 0, now, GOLDLT, ramp(s, 3.8, 4.6), 90, 20, 0.45); out(212, 282, 8, NABOTH, 0.35 + 0.6 * ramp(s, 5, 6.6));
    },
    houses({ now, s }) {
      sky(1); land(166); const k = ramp(s, 1.4, 4), j = ramp(s, 5, 6.6); [[62, JEROBOAM, 1], [186, BAASHA, 1], [318, AHAB, k]].forEach(([x, c, d], n) => { S.cedarHouse(x, 210, n === 2 ? 0.7 : 0.54, now, { lit: 1 - d, win: 1 - d }); for (let m = 0; m < 6; m++) { const X = x - 38 + m * 15, Y = 226 + (m % 2) * 11, q = n < 2 ? 1 : ramp(s, 1.6 + m * 0.4, 2.4 + m * 0.4); if (q < 0.98) one(X, Y, c, 5.4, 1 - q, now); if (q > 0.5) out(X, Y, 4.4, c, (q - 0.5) * 1.6); } }); if (j < 0.98) jez(332, 103, 8.5, now, 1 - j); if (j > 0.5) out(332, 103, 7, JEZEBEL, (j - 0.5) * 1.8); eli(110, 268, 13, now); say(110, 268, -0.2, now, GOLDLT, ramp(s, 0.4, 1.2), 80, 20, 0.4); veil(0.15 * k);
    },
    sold({ now, s }) {
      S.ivoryHall(now, { win: 372, view: () => { sky(1); } }); const t = ramp(s, 1, 5.6); haze(330, 196, 90, 90, 0.4 + 0.6 * t, BAAL); S.box(284, 226, 96, 10, '#4a3a44', EARTH, 1, 1.4); idol(312, 226, 1.7, 0); idol(354, 226, 1.6, 1); jez(lerp(60, 172, t), 232, 13, now); ahab(lerp(120, 236, t), 238, 12.5, now, 1 - 0.55 * t); say(lerp(60, 172, t), 232, 0, now, JEZEBEL, ramp(s, 0.4, 1.4), 40, 16, 0.35); prints((q) => [lerp(104, lerp(110, 222, t), q), 254], 1, AHAB, 1.1, 0.12);
    },
    humble({ now, s }) {
      S.ivoryHall(now, { win: 372, view: () => { sky(1); } }); const r = ramp(s, 0.6, 2.4), c = ramp(s, 1.8, 3.2), t = ramp(s, 3.4, 8); S.rent(330, 250, 0.9, r, '#5a3c78', AHAB); if (c < 0.9) crown(lerp(118, 262, c), lerp(217, 262, c), 1.4, 1 - ramp(c, 0.7, 0.9)); fade(ramp(c, 0.7, 0.9), () => S.circlet(262, 280, 1.3)); fade(ramp(s, 2.4, 3.6), () => S.folded(60, 268, 1, '#4b3a30', '206,170,130')); who(lerp(118, 210, t), lerp(232, 244, c), lerp(12.5, 10, c), now, AHAB, 1 - 0.4 * c); prints((q) => [lerp(118, lerp(124, 200, t), q), 258], t > 0.05 ? 1 : 0, AHAB, 1, 0.14); veil(0.18 * c);
    },
    later({ now, s }) {
      sky(1); land(166); palace(250, 214, 0.9, now, 0.7); above(40, 0.8, now); eli(44, 252, 12, now); mantle(40, 284, 0.55); ahab(178, 252, 9.5, now, 0.75); who(340, 252, 8.5, now, SONA); const t = ramp(s, 1.6, 6.6); for (let n = 0; n < 3; n++) S.cloud(lerp(190, 352, t) + (n - 1) * 40, 52 + (n % 2) * 12, 110, 40, now, 0.1, 1, 24, n); haze(178, 252, 60, 46, 0.55 * ramp(s, 4, 6.6)); fade(ramp(s, 6, 7.6), () => { for (let n = 0; n < 16; n++) { const q = (((now * 0.9 + RND[n]) % 1) + 1) % 1, x = 306 + RND[n + 20] * 84, y = lerp(104, 226, q); seg(x, y, x - 3, y + 9, '150,160,196', 0.45, 1); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
