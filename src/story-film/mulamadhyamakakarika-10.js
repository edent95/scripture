// 《中论颂》第 10 品的画面：火和柴。零件与光色照第 1 品（mula）。
// 这一品的说法：实的火苗、实的柴 = 大家以为它自己就立得住；虚线的火苗、虚线的柴 = 离开了另一样就找不到。
// 火和柴一起烧、中间有金点来回走 = 依着另一样才有。hearth 是后面几品也能用的零件。
import { ASK, BODHI, FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RND, TAU, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '好比构成身心的那些东西', set: 'same', dur: 7, p: {} },
  { at: '那么没有柴也该有火', set: 'other', dur: 7, p: {} },
  { at: '火就会一直烧着', set: 'forever', dur: 8, p: {} },
  { at: '再去点火的努力', set: 'again', dur: 7, p: {} },
  { at: '正在烧着的才叫柴', set: 'only', dur: 7.5, p: {} },
  { at: '火就碰不到柴', set: 'river', dur: 7, p: {} },
  { at: '就像女人碰到男人', set: 'meet', dur: 7, p: {} },
  { at: '各在一边', set: 'apart', dur: 7.5, p: {} },
  { at: '那么是哪一个先成立', set: 'first', dur: 8, p: {} },
  { at: '在成全一个已经成立了的火', set: 'pot', dur: 7.5, p: {} },
  { at: '它怎么去依靠', set: 'yet', dur: 8, p: {} },
  { at: '也不是不依靠柴', set: 'both', dur: 8.5, p: {} },
  { at: '火也不在柴里面', set: 'split', dur: 7.5, p: {} },
  { at: '火并不拥有柴', set: 'none', dur: 8, p: {} },
  { at: '连同瓶子、布等等东西', set: 'all', dur: 7.5, p: {} },
  { at: '各种东西也各自分开', set: 'close', dur: 8, p: {} },
];

/** 火和柴的零件 */
export const hearth = (K, M) => {
  const { g, at, ell, path, seg } = K, { veil, glow, flame, tree } = M.T;
  /** 火：q 从 1（烧着）到 0（只剩虚线的火苗）；柴同理 */
  const fire = (x, y, k, q = 1, a = 1) => { veil(a, () => { if (q > 0.01) veil(q, () => M.fire(x, y, k, 1)); if (q < 0.99) { M.unlit(x - 13 * k, y - 6 * k, 34 * k, 1 - q); M.unlit(x + 13 * k, y - 6 * k, 30 * k, 1 - q); M.unlit(x, y - 8 * k, 54 * k, 1 - q); } }); };
  const wood = (x, y, k, q = 1, c = '#6a4a34') => M.faint(1 - q, () => M.logs(x, y, k, c));
  /** 一根细柴，头上点着火 */
  const twig = (x, y, len, rot, lit = 1) => { const X = x + Math.cos(rot) * len, Y = y + Math.sin(rot) * len; seg(x, y, X, Y, '120,84,58', 1, 5); seg(x, y, X, Y, OCHRE, 0.7, 1); if (lit > 0.02) { glow(X, Y - 6, 34, FIRE, 0.4 * lit); flame(X, Y + 2, 22 * lit, lit); } };
  /** 石头围的一圈火塘 */
  const stones = (x, y, k) => { for (const [u, v, w] of [[-40, 4, 13], [-22, 10, 12], [0, 12, 14], [23, 10, 12], [41, 4, 13]]) { path([[x + (u - w) * k, y + (v + 5) * k], [x + (u - w * 0.8) * k, y + (v - w * 0.45) * k], [x + (u - w * 0.1) * k, y + (v - w * 0.72) * k], [x + (u + w * 0.75) * k, y + (v - w * 0.4) * k], [x + (u + w) * k, y + (v + 5) * k], [x + u * k, y + (v + 8) * k]]); g.closePath(); K.fill('#55525a'); K.ink(PALE, 0.8, 1.1); } };
  const trees = (y, xs) => { for (const [x, k] of xs) tree(x, y, k); };
  /** 一块扁平的大石板，露出厚度和裂纹 */
  const slab = (x, y) => at(x, y, 0, () => { path([[-68, 2], [-52, -9], [-14, -12], [30, -10], [58, -6], [70, 3], [66, 14], [34, 20], [-20, 21], [-60, 14]]); g.closePath(); K.fill('#3c3a40'); K.ink(PALE, 0.8, 1.2); path([[-68, 2], [-52, -9], [-14, -12], [30, -10], [58, -6], [70, 3], [36, 9], [-22, 10]]); g.closePath(); K.fill('#55525a'); K.ink(PALE, 0.7, 1); path([[34, -9], [42, 0], [36, 9], [40, 19]]); K.ink('20,20,28', 0.8, 1.2); seg(-40, 6, -46, 16, '20,20,28', 0.7, 1.1); });
  return { fire, wood, twig, stones, trees, slab };
};

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky, water, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, plain, furrows, soil, who, ask, ans, bank, pot, cloth, house, feet, road, wheel, breeze, smoke } = M;
  const { veil, hills, flood, glow, tree, hut } = T, H = hearth(K, M), { fire, wood, twig, stones, trees, slab } = H;
  const sides = [[-250, 0.9], [-130, 0.7], [500, 0.8], [640, 0.95]];
  const scenes = {
    // 左边柴化进火里，成了一团；右边做罐子的人走进罐子里，也成了一个
    same: (t) => {
      plain(196); trees(204, sides); const k = t(0.25, 0.9);
      wood(112, 226, 1.35, 1); fire(112, 218, 1.35 + 0.25 * k, 1); veil(k, () => M.logs(112, 226, 1.35, '#f0a24c'));
      wheel(290, 232, 0.95, 5 * (1 - k), 1); const u = t(0.3, 0.75); veil(k, () => { glow(290, 206, 62, LAMP, 0.8); at(290, 223, 0, () => { g.scale(0.95, 0.95); M.faint(0, () => M.lump(1)); }); glow(290, 206, 26, LAMP, 0.7); }); who(lerp(366, 290, u), lerp(212, 206, u), 1 - t(0.62, 0.78), 5.4);
    },
    // 柴在一边是冷的，火自己站在空空的石板上烧
    other: (t) => {
      plain(192); trees(200, sides); const u = t(0.12, 0.7); wood(104, 232, 1.5); 
      slab(288, 230); fire(lerp(104, 288, u), lerp(222, 230, u) - Math.sin(Math.PI * u) * 46, 1.45); smoke(104, 208, 60, u * 0.9);
    },
    // 月亮走过去，小树长成大树，没有柴的火照样烧着
    forever: (t) => {
      const u = t(0, 1); plain(190); moon(lerp(40, 366, u), 74 - Math.sin(Math.PI * u) * 44, 1); trees(198, [[-250, 0.9], [560, 0.9]]);
      tree(76, 204, lerp(0.12, 1.02, t(0.05, 0.95))); slab(236, 234); fire(236, 234, 1.6);
    },
    // 拿着点着的细柴来点火，火早就烧着；用过的细柴丢了一地
    again: (t) => {
      sky(1); hills(182); flood('#2a2622', 186); seg(L, 186, R, 186, OCHRE, 0.6, 1); T.grass(196, 290, 80);
      fire(150, 232, 1.75); const n0 = 4; for (let n = 0; n < n0; n++) { const q = t(0.02 + n * 0.2, 0.1 + n * 0.2); if (q > 0.02) { const X = 262 + n * 34, Y = 262 - (n % 2) * 12; veil(q, () => { twig(X, Y, 40, 0.16 - n * 0.09, 0); smoke(X + 40, Y, 26, 0.7); }); } }
      const v = (cl(t(0, 1)) * 2.0) % 1, w = t(0, 1) > 0.99 ? 0.75 : Math.sin(Math.PI * v); const X = lerp(330, 252, w); twig(X, 196, 44, Math.PI + 0.22, 1); who(X + 10, 188, 1, 5.4);
    },
    // 只有正在烧的那一堆才算柴，别的都成了虚线；那么点着它的火又在哪里
    only: (t) => {
      plain(188, '#26282c'); trees(196, sides); const k = t(0.1, 0.45), b = t(0.55, 0.92);
      wood(72, 222, 1.05, 1 - k); wood(326, 220, 1.05, 1 - k); wood(200, 238, 1.5); fire(200, 230, 1.45);
      veil(b, () => faint(1, () => { path([[352, 128], [278, 158], [280, 164], [354, 136]]); g.closePath(); K.ink(BODHI, 1, 1.5); }, 1)); if (b > 0.01) { M.unlit(278, 160, 52, b); motes(278, 150, 16, 50, b, 18); }
      ask(118, 256, t(0, 0.12));
    },
    // 火在这边岸上，柴在那边岸上：风吹着火苗，也够不着
    river: (t) => {
      sky(1); hills(166); water(0, 5, 0.03, 180); bank([[L, 214], [40, 206], [130, 208], [156, 226], [150, 300]], '#2a2c2a'); bank([[262, 300], [256, 232], [282, 212], [360, 208], [R, 214]], '#2a2c2a');
      trees(212, [[-260, 1], [-140, 0.8], [520, 0.9], [660, 1]]); const k = t(0.1, 0.55), r = 0.24 * t(0.3, 0.8); wood(330, 224, 1.25); at(96, 224, r, () => fire(0, 0, 1.4 + 0.2 * k)); breeze(206, 160, 90, t(0.2, 0.4));
      for (let n = 0; n < 9; n++) { const v = (T.now * 0.22 + n / 9) % 1; ell(124 + v * 86, 172 - Math.sin(Math.PI * v) * 26 + v * 46 + (n % 3) * 5, 1.8, 1.8); K.fill(`rgba(${FIRE},${k * 0.95 * (1 - v)})`); }
    },
    // 两个人各从一头走来，在树下碰面
    meet: (t) => {
      sky(1); hills(172); flood('#22302e', 176); road(232, 20); hut(20, 200, 0.95); hut(388, 200, 0.9); trees(202, [[-230, 0.9], [600, 0.9]]); tree(200, 206, 1.15, { bloom: 0.2 }); const u = t(0.02, 0.85);
      const a = lerp(46, 184, u), b = lerp(366, 216, u); feet(40, a - 12, 234, 1); feet(372, b + 12, 230, 1); light(a, 224, 5.6, PINK, 1); light(b, 222, 5.6, LAMP, 1); glow(200, 222, 60, GOLD, 0.3 * t(0.75, 1));
    },
    // 离开柴、自己等在一边的火：走近了看，只剩一圈虚线。柴还是冷的
    apart: (t) => {
      sky(1); hills(150); flood('#24262e', 196); g.beginPath(); g.moveTo(L, 240); g.bezierCurveTo(-100, 236, 20, 188, 130, 192); g.bezierCurveTo(230, 196, 300, 236, 420, 238); g.lineTo(R, 236); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); K.fill('#2c2e34'); K.ink(PALE, 0.7, 1.2); trees(238, [[-240, 0.8], [560, 0.9]]);
      const k = t(0.4, 0.9); fire(118, 192, 1.45, 1 - k); motes(118, 180, 30, 60, k * 0.8, 20); wood(318, 238, 1.4); const u = t(0.05, 0.6); who(lerp(262, 196, u), lerp(216, 192, u), 1, 5.2); feet(258, lerp(258, 206, u), 212 - 8 * u, 0.6);
    },
    // 左边：柴在等火；右边：火在等柴。谁也先不了
    first: (t) => {
      plain(186, '#26282c'); trees(194, sides); const a = t(0.04, 0.3), b = t(0.5, 0.78);
      wood(106, 236, 1.4); veil(a, () => fire(106, 226, 1.35, 0)); veil(b, () => { wood(296, 236, 1.4, 0); fire(296, 226, 1.35, 1); });
      who(lerp(106, 201, t(0.3, 0.55)), 252, 1, 4.6);
    },
    // 火早就烧着、锅里的水早就开了；再送来的柴搁在一边，成了没有火的柴
    pot: (t) => {
      plain(194, '#2a2826'); hut(-70, 206, 1.3); trees(204, [[-220, 0.8], [560, 0.9]]); const u = t(0.05, 0.6);
      wood(128, 240, 1.2); fire(128, 232, 1.15); stones(128, 234, 1.35); pot(128, 192, 56); smoke(128, 134, 60, 1);
      const x = lerp(400, 300, u), y = lerp(226, 238, t(0.55, 0.7)); feet(400, x + 40, 256, 0.6); wood(x, y, 1.25); who(lerp(x + 6, 372, t(0.7, 0.95)), lerp(200, 226, t(0.7, 0.95)), 1, 5.2);
    },
    // 还没有的火，伸不出手去依靠；已经烧着的火，不用再依靠
    yet: (t) => {
      plain(190); trees(198, sides); const a = t(0.05, 0.25), c = t(0.25, 0.42), b = t(0.5, 0.75);
      wood(292, 234, 1.4); fire(112, 232, 1.5, b); lean(140, 200, 262, 214, a * (1 - c), 14, 26); motes(200, 200, 60, 30, c * (1 - b), 30);
      if (b > 0.02) glow(112, 190, 120, FIRE, 0.12 * b); ans(216, 256, t(0, 0.12));
    },
    // 抽走柴，火矮下去；放回柴，火又起来
    both: (t) => {
      sky(1); hills(186); flood('#2a2622', 190); seg(L, 190, R, 190, OCHRE, 0.6, 1); T.grass(200, 290, 70); trees(198, sides); const o = t(0.08, 0.32) * (1 - t(0.5, 0.76)), f = 1 - 0.82 * t(0.14, 0.38) * (1 - t(0.56, 0.86)), z = t(0.84, 1);
      const X = 196 + 118 * o, Y = 238 - Math.sin(Math.PI * o) * 14; stones(196, 240, 1.6); wood(X, Y, 1.5); fire(196, 230, 1.6 * f, cl((f - 0.1) * 1.6)); lean(160, 236, 188, 150, z, 10, 14); lean(232, 236, 204, 150, z, 10, -14); who(X + 70, Y - 26, 1, 5.2);
    },
    // 一段木头劈成两半：里面只有年轮和木纹，虚线的火苗淡掉；远处也没有火走过来
    split: (t) => {
      sky(1); hills(182); flood('#26282a', 188); seg(L, 188, R, 188, PALE, 0.5, 1); T.grass(196, 290, 80); trees(196, sides); const o = t(0.12, 0.42), gone = t(0.62, 0.95);
      for (const d of [-1, 1]) at(200 + d * o * 62, 232 + o * 6, d * o * 0.1, () => {
        const arc = (y, w, h, q0, q1) => { for (let n = 0; n <= 14; n++) { const a = lerp(q0, q1, n / 14); g.lineTo(Math.cos(a) * w * d, y + Math.sin(a) * h); } };
        g.beginPath(); g.moveTo(0, -88); arc(-76, 40, 12, -Math.PI / 2, 0); g.lineTo(42 * d, 4); arc(4, 42, 13, 0, Math.PI / 2); g.closePath(); K.fill('#5e4230'); K.ink(OCHRE, 1, 1.5);
        for (let n = 0; n < 26; n++) { const u = 4 + RND[n + 20] * 34, v = lerp(-58, 8, RND[n + 60]), q = 5 + RND[n + 90] * 9; g.beginPath(); g.moveTo(u * d, v); g.quadraticCurveTo((u + 3) * d, v + q / 2, (u - 1) * d, v + q); K.ink('30,20,16', 0.8, 1.3); } if (d > 0) { path([[36, -40], [58, -58], [64, -52], [41, -26]]); g.closePath(); K.fill('#5e4230'); K.ink(OCHRE, 1, 1.3); }
        g.beginPath(); g.moveTo(0, -88); arc(-76, 40, 12, -Math.PI / 2, Math.PI / 2); g.closePath(); K.fill('#c89a64'); K.ink(BODHI, 1, 1.2); for (const q of [0.3, 0.55, 0.8]) { g.beginPath(); arc(-76, 40 * q, 12 * q, -Math.PI / 2, Math.PI / 2); K.ink('120,78,46', 0.9, 1); }
        if (o > 0.05) { const w = 26 * o; path([[0, -88], [-d * w, -72], [-d * w, 28], [0, 17]]); g.closePath(); K.fill('#dcb47e'); K.ink(BODHI, 1, 1.3); for (let n = 1; n < 6; n++) seg(-d * w * n / 6, -87 + n * 2.6, -d * w * n / 6, 16 + n * 1.8, '150,104,64', 0.8, 0.9); } });
      M.unlit(200, 226, 74, o * (1 - gone)); motes(200, 210, 22, 60, gone, 30); const u = t(0.3, 0.9); M.unlit(lerp(430, 330, u), 190, 34, 0.95 * (1 - t(0.75, 1)) * t(0.25, 0.4));
    },
    // 三样都找一遍：火堆里没有另外一根柴；柴里没有火；火也不是把柴拿在手里的主人
    none: (t) => {
      plain(170, '#26282c'); trees(178, sides); const a = t(0.02, 0.2), b = t(0.32, 0.5), c = t(0.62, 0.8);
      fire(70, 236, 1.3); veil(a, () => faint(1, () => M.logs(70, 246, 1.25, '#6a4a34'), 1));
      wood(200, 250, 1.35, 1, '#6a4a34'); M.unlit(200, 226, 50, b); motes(200, 220, 26, 40, t(0.5, 0.65), 18);
      veil(1, () => { wood(334, 238, 1.05); fire(334, 230, 0.95); }); lean(302, 238, 330, 176, c, 9, 14); lean(366, 238, 338, 176, c, 9, -14);
    },
    // 屋里的灯光是「我」，屋子是身心；罐子、布、火和柴，都用一串金点连着
    all: (t) => {
      sky(1); hills(186); flood('#2a2826', 190); seg(L, 190, R, 190, OCHRE, 0.6, 1); T.grass(200, 290, 60); trees(198, [[-250, 0.9], [560, 0.9], [680, 0.8]]); const a = t(0.05, 0.3), k = t(0.2, 0.8);
      house(204, 218, 0.95, [1, 1, 1, 1, 1, 1].map((v, n) => cl(k * 3 - n * 0.3)), 1); who(202, 206, k, 4.6);
      wood(66, 250, 1.05); fire(66, 243, 0.95); pot(300, 266, 46); tree(336, 214, 0.98); tree(470, 214, 1.05); g.beginPath(); g.moveTo(340, 146); g.quadraticCurveTo(405, 158, 470, 146); K.ink(OCHRE, 1, 1.8); cloth(384, 150, 62, 62, 0);
      const z = t(0.5, 0.9); lean(92, 236, 150, 210, z, 10, 14); lean(262, 214, 292, 236, z, 8, 10); lean(316, 238, 352, 208, z, 9, 10);
    },
    // 各自分开、各有实体的火、柴、罐子，散成虚线；问的人和答的人坐在同一堆火边
    close: (t) => {
      dawnland(t(0.35, 1)); const k = t(0.15, 0.6);
      M.unlit(64, 182, 56, k); veil(1 - k, () => M.fire(64, 184, 0.95)); wood(200, 162, 0.95, 1 - k); faint(k, () => pot(336, 182, 46));
      const q = t(0.45, 0.85); stones(200, 254, 1.05); wood(200, 254, 1.1); fire(200, 247, 0.9 * lerp(0.35, 1, q)); lean(178, 252, 196, 206, q, 7, 10); lean(222, 252, 204, 206, q, 7, -10); ask(98, 244); ans(302, 244);
    },
  };
  function dawnland(a) { sky(1); dawn(0.5 * a); hills(160); flood('#2a2a2c', 164); seg(L, 164, R, 164, OCHRE, 0.7, 1); T.grass(180, 290, 90); trees(178, [[-240, 1], [-110, 0.75], [520, 0.8], [650, 1]]); }
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
