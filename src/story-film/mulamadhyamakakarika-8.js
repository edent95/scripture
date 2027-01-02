// 《中论颂》第 8 品的画面。做事者 = 陶轮边的蓝白光，做的事 = 做一个陶罐。实线 = 被当成「早就在那里」的，虚线的意思照第 1 品。
import { GOLD, L, LAMP, OCHRE, PALE, R, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '不会去做一件真实存在的事', set: 'made', dur: 7.5, p: {} },
  { at: '没有事可做的做事者', set: 'part', dur: 7.5, p: {} },
  { at: '去做一件不真实存在的事', set: 'ghosts', dur: 7.5, p: {} },
  { at: '也没有起作用的因', set: 'tools', dur: 8, p: {} },
  { at: '由它们生出来的果报', set: 'fruit', dur: 8, p: {} },
  { at: '通往天上的路都讲不通', set: 'paths', dur: 8, p: {} },
  { at: '因为存在和不存在互相矛盾', set: 'half', dur: 7, p: {} },
  { at: '存在的做事者做不出不存在的事', set: 'cross', dur: 8, p: {} },
  { at: '把它们一一换着配', set: 'pairs', dur: 9, p: {} },
  { at: '事也依靠做事者而成立', set: 'both', dur: 8.5, p: {} },
  { at: '抓住不放', set: 'grasp', dur: 7.5, p: {} },
  { at: '其余的各种东西', set: 'rest', dur: 8.5, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, sky } = K;
  const M = mula(K), { faint, lean, motes, near, plain, pot, wheel, clod, bowl, stand, who, mat, vine, rice, sheaf, mango } = M;
  const { veil, hills, flood, glow, tree } = M.T;
  const yard = (y = 190) => plain(y, '#2a2a30');
  const man = (x, y, a = 1, r = 5.8) => { mat(x, y + 12, 16); who(x, y, a, r); };
  /** 只剩虚线的人 */
  const shade = (x, y, a = 1) => { if (a <= 0.02) return; mat(x, y + 12, 16); glow(x, y, 26, LAMP, 0.2 * a); g.setLineDash([2, 3]); ell(x, y, 7.5, 7.5); ink(LAMP, a, 1.8); g.setLineDash([]); };
  return M.stage({
    // 罐子早就好好立着；轮子空转，做的人没有什么可做
    made: (t) => { yard(); const k = t(0.1, 0.85); pot(286, 238, 96); glow(286, 196, 80, GOLD, 0.25); wheel(138, 240, 1.35, k * 5, -1); mat(62, 234, 16); { const w = t(0.12, 0.42), v = t(0.6, 0.92); who(lerp(lerp(62, 222, w), 352, v), 222 - Math.sin(Math.PI * w) * 26 + Math.sin(Math.PI * v) * 34, 1, 5.8); } },
    // 罐子留在这头，人和空轮子到了那头，中间越隔越远
    part: (t) => { yard(176); const k = t(0.12, 0.82); pot(lerp(186, 74, k), 232, 82); wheel(lerp(238, 306, k), 240, 1.1, k * 4, -1); man(lerp(282, 362, k), 222); lean(lerp(212, 104, k), 212, lerp(230, 280, k), 226, 1 - t(0.3, 0.6), 12, 12); },
    // 虚的人、虚的罐子；没有泥，没有轮子，地上什么原因也找不着
    ghosts: (t) => near(1.2, 200, 200, () => { yard(180); const a = t(0.05, 0.35); shade(116, 214, a); veil(a, () => faint(1, () => pot(262, 238, 88))); mat(262, 240, 42); motes(262, 200, 40, 80, t(0.55, 0.95), 34); motes(116, 212, 24, 24, t(0.55, 0.95), 14); }),
    // 泥、水、轮子、罐子连成一串；拿掉泥，后头一样一样松开
    tools: (t) => { yard(174); const q = [0, 1, 2, 3].map((n) => t(0.22 + n * 0.17, 0.4 + n * 0.17)); faint(q[0], () => at(50, 236, 0, () => clod(1.6))); faint(q[1], () => bowl(130, 238, 1.15)); faint(q[2], () => wheel(222, 240, 1.0, M.T.now * 0.4, 0.5)); faint(q[3], () => pot(334, 238, 78)); [[72, 104, 0], [156, 184, 1], [258, 300, 2]].forEach(([a, b, n]) => lean(a, 222, b, 222, 1 - q[n], 8, 12)); motes(50, 220, 40, 50, q[0], 22); motes(334, 200, 40, 60, q[3], 20); },
    // 给人端去一碗水，树上结了果；照那种讲法，果子先松开
    fruit: (t) => { plain(190); const a = t(0.02, 0.28), b = t(0.2, 0.42), c = t(0.55, 0.92), x = lerp(60, 128, a); tree(278, 240, 1.35); man(170, 226); who(x - 26, 220, 1, 5.4, '255,214,120'); bowl(x, 236 - 10 * Math.sin(Math.PI * a), 0.85); const F = [[226, 128], [252, 104], [284, 92], [314, 112], [330, 138], [296, 138], [262, 146]]; F.forEach(([X, y], n) => veil(cl(b * 1.6 - n * 0.08), () => faint(cl(c * 1.7 - n * 0.1), () => mango(X, y, 9)))); lean(188, 214, 236, 160, b * (1 - c), 10, 12); motes(280, 130, 70, 60, c, 34); },
    // 两条路：一条到静静的湖，一条上山顶接着天；路松成虚线，脚印停在路口
    paths: (t) => { sky(1); moon(82, 54, 0.9); hills(150); flood('#1c2a30', 154); const k = t(0.36, 0.85), Q = [[168, 300], [172, 262], [156, 240], [112, 236], [82, 220], [92, 206], [82, 195], [92, 193], [106, 206], [100, 218], [124, 226], [168, 228], [196, 244], [218, 226], [262, 224], [280, 208], [264, 190], [280, 172], [304, 158], [311, 161], [288, 178], [278, 191], [300, 210], [276, 238], [232, 240], [216, 262], [224, 300]], S = () => { g.beginPath(); g.moveTo(...Q[0]); for (let n = 1; n < Q.length - 1; n++) g.quadraticCurveTo(...Q[n], (Q[n][0] + Q[n + 1][0]) / 2, (Q[n][1] + Q[n + 1][1]) / 2); g.lineTo(...Q.at(-1)); g.closePath(); M.fill('#6a5236'); ink(OCHRE, 1, 1.5); }; ell(70, 188, 62, 9); K.fill('#25507e'); ink(LAMP, 0.8, 1); path([[196, 162], [232, 136], [252, 130], [276, 100], [294, 94], [310, 74], [322, 70], [336, 84], [350, 90], [372, 118], [398, 126], [440, 162]]); g.closePath(); K.fill('#30344c'); ink(PALE, 0.8, 1.2); glow(322, 66, 56, GOLD, 0.45); faint(k, S); motes(200, 226, 150, 60, k, 40); who(200, 262 - 14 * t(0.02, 0.3), 1, 6); },
    // 半实半虚的一个人、一个罐子：两半合不拢
    half: (t) => near(1.25, 200, 196, () => { yard(180); const d = 26 * t(0.35, 0.85); for (const s of [0, 1]) { const X = 236 + (s ? d : -d); g.save(); g.beginPath(); g.rect(s ? X : X - 90, 100, 90, 160); g.clip(); if (s) faint(1, () => pot(X, 236, 96)); else pot(X, 236, 96); g.restore(); } who(116 - d * 0.6, 214, 1, 6.5); g.setLineDash([2, 3]); ell(124 + d * 0.6, 214, 8, 8); ink(LAMP, 1, 1.9); g.setLineDash([]); mat(120, 228, 26); }),
    // 上排实的人够不着虚的罐子，下排虚的人碰不着实的罐子
    cross: (t) => { yard(130); const a = t(0.05, 0.3), b = t(0.48, 0.72); man(76, 158); faint(1, () => pot(306, 178, 58)); mat(306, 180, 30); shade(76, 232); pot(306, 256, 58); lean(94, 154, lerp(94, 268, a), 156, 1 - t(0.36, 0.5), 14, 14); motes(262, 156, 16, 20, t(0.34, 0.5), 14); lean(94, 230, lerp(94, 268, b), 232, cl(b * 5) * (1 - t(0.8, 0.95)), 14, 14); motes(262, 232, 16, 20, t(0.8, 0.95), 14); },
    // 三种人、三种罐子，一对一对地连过去，每条线都断在半路
    pairs: (t) => { yard(66); const Y = [104, 176, 248], hp = (x, y, h) => { g.save(); g.beginPath(); g.rect(x - 50, y - 70, 50, 90); g.clip(); pot(x, y, h); g.restore(); g.save(); g.beginPath(); g.rect(x, y - 70, 50, 90); g.clip(); faint(1, () => pot(x, y, h)); g.restore(); }; man(70, Y[0] - 12); shade(70, Y[1] - 12); mat(70, Y[2], 16); who(63, Y[2] - 12, 1, 5); g.setLineDash([2, 3]); ell(76, Y[2] - 12, 7, 7); ink(LAMP, 1, 1.8); g.setLineDash([]); pot(322, Y[0], 50); faint(1, () => pot(322, Y[1], 50)); hp(322, Y[2], 50); for (let n = 0; n < 9; n++) { const i = Math.floor(n / 3), j = n % 3, u = t(0.02 + n * 0.1, 0.1 + n * 0.1), v = t(0.09 + n * 0.1, 0.16 + n * 0.1), y0 = Y[i] - 14, y1 = Y[j] - 20; if (u <= 0) continue; const f = u * 0.62; lean(88, y0, lerp(88, 292, f), lerp(y0, y1, f), 1 - 0.4 * v, 12, 0); } },
    // 泥在轮子上一点点起来，人的光也一点点亮起来，谁也不先谁
    both: (t) => near(1.2, 200, 200, () => { yard(180); const k = t(0.08, 0.8), e = t(0.3, 0.9); wheel(236, 242, 1.6, k * 9, 0.08 + 0.92 * k); mat(112, 236, 20); who(112, 222, 0.22 + 0.78 * k, 4 + 3 * k); lean(126, 214, 206, 196, e, 12, 24); lean(206, 226, 126, 228, e, 12, -10); glow(180, 210, 140, GOLD, 0.24 * e); }),
    // 藤蔓一圈圈缠紧树枝，再一圈圈松开垂下来
    grasp: (t) => { sky(1); hills(214); flood('#1c2a30', 218); path([[L, 116], [40, 112], [180, 122], [330, 108], [R, 112]]); ink('84,62,48', 1, 17); path([[L, 111], [40, 107], [180, 117], [330, 103], [R, 107]]); ink('168,126,92', 0.6, 1.4); const w = t(0.0, 0.34), k = t(0.42, 0.9), F = (u) => [lerp(104, 300, u) + Math.sin(u * 37) * 5 * (1 - k), lerp(117 + Math.cos(u * 37) * 14, 122 + Math.sin(Math.PI * u) * 104, k)]; vine(F, w, { leaf: 15, w: 2.6 }); glow(200, 170, 110, GOLD, 0.25 * k); },
    // 灯和火，苗和土，两捆芦苇，树和果，都用同一个道理去看
    rest: (t) => { plain(164); const o = [0, 1, 2, 3].map((n) => t(0.02 + n * 0.18, 0.18 + n * 0.18)), e = [0, 1, 2, 3].map((n) => t(0.14 + n * 0.18, 0.3 + n * 0.18)); veil(o[0], () => stand(48, 240, 30, 1, 1.4)); veil(o[1], () => { ell(142, 238, 36, 9); K.fill('#4a3428'); ink(OCHRE, 0.8, 1); rice(142, 236, 0.9, 3.4); }); veil(o[2], () => { sheaf(212, 240, 82, 0.24, '214,224,250', '110,136,190'); sheaf(250, 240, 82, -0.24, '220,190,130', '136,104,64'); }); veil(o[3], () => tree(340, 240, 0.95, { fruit: 0.9 })); lean(38, 252, 66, 252, e[0], 5, -8); lean(120, 254, 164, 254, e[1], 6, -8); lean(206, 254, 256, 254, e[2], 7, -8); lean(316, 254, 364, 254, e[3], 7, -8); glow(200, 210, 200, GOLD, 0.15 * e[3]); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
