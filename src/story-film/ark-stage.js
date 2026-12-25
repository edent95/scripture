// 创世记 6–9 章共用：方舟、方舟的门与船舱、挪亚一家、一对一对的动物。
// 用法：const S = bibleStage(K, ARK_FOLK), A = arkStage(S); 之后 A.ark(…)、A.family(…)、A.beast('lion', …)；人照旧用 S.person('shem', …)。
//
// 尺寸照经文：长 300 肘、宽 50 肘、高 30 肘，长是高的十倍，是一只长方形的大木箱：没有船头、没有桅杆、没有帆、没有桨和舵。
//   ark      整只方舟的外观。k = 1 时长 600、高 60（一肘 = 2），旁边的人应该只有 0.067 * k 那么大（画人用 person(…, { k: 0.067 * k })，或 A.speck）。
//   arkWall  站在门口看：墙往上伸出画面，人用 k = 0.62。
//   hold     船舱里面，人用 k = 0.8 左右。
import { TAU, cl, lerp } from './kit.js';
import { RN } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
/** 挪亚在 bible-stage 的 FOLK 里（noah）。这里是他的妻子、三个儿子（闪、含、雅弗）和三个儿媳妇 */
export const ARK_FOLK = {
  noahwife: P('#ad7449', '#e0d8cc', '#8a6f94', '#6b5475', '#e9dcc0', { wrap: '#cdbfd4', band: '#8a6f94' }),
  shem: P('#a26a44', '#2f211c', '#4f7f8a', '#3b626c', '#e0c07a', { beard: '#2f211c' }),
  ham: P('#9a623f', '#1d1518', '#a8543a', '#833f2b', '#e0b060', { beard: '#1d1518' }),
  japheth: P('#b07850', '#5a3a26', '#8a9a54', '#6b793e', '#e9dcc0'),
  shemwife: P('#b57c55', '#2a1a18', '#c98a5a', '#a56c40', '#4f7f8a', { wrap: '#efd0a4', band: '#c98a5a' }),
  hamwife: P('#96603c', '#1d1518', '#4f8a78', '#3b6a5c', '#f0c46a', { wrap: '#b4d6c6', band: '#4f8a78' }),
  japhethwife: P('#b57c55', '#3a221c', '#b8607a', '#92485f', '#f0d9a0', { wrap: '#ecc0c8', band: '#b8607a' }),
};
/** 一家八口，从走在最前面的排起 */
export const EIGHT = ['noah', 'noahwife', 'shem', 'shemwife', 'ham', 'hamwife', 'japheth', 'japhethwife'];

const hex = (c) => [1, 3, 5].map((n) => parseInt(c.slice(n, n + 2), 16));
export const mix = (a, b, t) => { const p = hex(a), q = hex(b), k = cl(t); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k))).join(',')})`; };
const mod = (x, n) => ((x % n) + n) % n;

export function arkStage(S) {
  const { poly, limb, box, oval, glow, fade, put, person } = S;

  /**
   * 整只方舟。(x, y) 是箱底正中；rot 歪多少（漂在水上、搁在山上）。
   * build 0 空地 → 1 造好（0.1–0.45 立肋骨，0.4–0.88 上木板，0.85–1 盖顶）；pitch 0 新木头 → 1 涂满沥青，从左往右涂；
   * door 门开多少、ramp 斜板放下多少（门在侧面 x = 40 处）；win 窗开多少（x = 200）；lit 顶下透光口里的灯光；
   * cut 0 → 1 从左到右剖开，看见三层、一间一间的隔舱（隔舱里的灯跟着 lit）；cover 0 时没有顶盖（8 章 13 节掀开顶盖）
   */
  const ark = (x, y, k, { rot = 0, build = 1, pitch = 1, door = 0, ramp = 0, win = 0, lit = 0, cut = 0, cover = 1 } = {}) => put(x, y, k, () => {
    const up = cl((build - 0.4) / 0.48), top = cl((build - 0.85) / 0.15) * cover, W0 = '#b98556', D0 = '#93663f', W1 = '#5a4034', D1 = '#3f2c26';
    const wood = mix(W0, W1, pitch), dark = mix(D0, D1, pitch), line = mix('#8a5f3b', '#37261f', pitch);
    if (build < 1) for (let n = 0; n < 31; n++) box(-302 + n * 20, 0, 6, 3, '#6b4a34'); // 垫在下面的木头
    if (build > 0.01) box(-300, -3, 600 * cl(build / 0.12), 4, D0);
    // 肋骨，一根一根从左边立起来
    if (build > 0.08 && up < 1) for (let n = 0; n <= 30; n++) { const h = 60 * cl((build - 0.08) / 0.36 * 2 - (n / 30)); if (h < 1) continue; const u = -300 + n * 20; limb([[u + 34, -12], [u + 34, -12 - h]], '#7d5638', 1.6); limb([[u, 0], [u, -h]], '#a87648', 2.4); if (h > 58) limb([[u, -60], [u + 34, -72]], '#a87648', 1.8); }
    if (up > 0) {
      const rows = up * 12, r0 = Math.floor(rows), h = r0 * 5;
      if (r0 > 0) {
        poly([[300, 0], [334, -12], [334, -12 - h], [300, -h]], dark); box(-300, -h, 600, h, mix(W0, W0, 0));
        // 沥青从左往右涂过去
        if (pitch > 0.01) box(-300, -h, 600 * cl(pitch * 1.02), h, W1);
        const seam = pitch > 0.5 ? '#6f5243' : line;
        for (let r = 1; r <= r0; r++) { limb([[-300, -r * 5], [300, -r * 5]], r % 4 ? line : '#2e201b', r % 4 ? 0.5 : 0.9); limb([[300, -r * 5], [334, -12 - r * 5]], '#2e201b', 0.4); for (let n = 0; n < 8; n++) { const u = -290 + ((n * 79 + r * 33) % 584); limb([[u, -r * 5 + 0.6], [u, -r * 5 + 4.4]], seam, 0.5); } }
        limb([[-300, 0], [-300, -h]], '#2e201b', 1); limb([[300, 0], [300, -h]], '#2e201b', 1);
      }
      if (r0 < 12) box(-300, -h - 5, 600 * (rows - r0), 5, W0); // 正在钉的那一排
    }
    // 剖开：三层，一间一间
    if (cut > 0.01) for (let r = 0; r < 3; r++) for (let n = 0; n < 20; n++) { const a = cl(cut * 24 - n), u = -299 + n * 30, v = -19.4 - r * 20; if (a <= 0) continue; fade(a, () => { box(u, v, 28.6, 18.6, ['#5b3a2a', '#6b4630', '#7a5236'][r]); const on = lit * (RN[n * 3 + r] > 0.35 ? 1 : 0.35); if (on > 0.02) { box(u, v, 28.6, 18.6, `rgba(255,190,104,${0.5 * on})`); oval(u + 14, v + 6, 1.3, 1.6, `rgba(255,240,196,${on})`); } if (RN[n + r * 20 + 90] > 0.5) box(u + 3, v + 12, 8, 6.6, '#4a3024'); else limb([[u + 2, v + 12], [u + 16, v + 12]], '#a8794f', 1); }); }
    if (up >= 1) {
      if (cut < 0.5) { // 门：第一层，开在侧面
        box(32, -20, 16, 17, '#17100f'); if (door > 0.02 && lit) box(32, -20, 16, 17, `rgba(255,184,100,${0.75 * lit * door})`);
        if (door < 0.98) { const w = 16 * (1 - door); box(48 - w, -20, w, 17, mix('#a8784c', '#6b4c3c', pitch)); limb([[48 - w, -15], [48, -15]], '#2e201b', 0.6); limb([[48 - w, -8], [48, -8]], '#2e201b', 0.6); } limb([[32, -3], [32, -20], [48, -20], [48, -3]], '#a37a55', 0.9);
        if (ramp > 0.02) poly([[32, -3.6], [48, -3.6], [lerp(48, 12, ramp), 0.6 + 3 * ramp], [lerp(32, -16, ramp), 0.6 + 3 * ramp]], '#a87c52');
        box(196, -52, 8, 7, '#17100f'); if (win > 0.02) box(196, -52, 8, 7, `rgba(255,206,130,${win})`); else box(196, -52, 8, 7, mix('#a8784c', '#6b4c3c', pitch)); limb([[196, -45], [196, -52], [204, -52], [204, -45], [196, -45]], '#a37a55', 0.7);
      }
      // 顶下面留出一肘，透光
      box(-298, -62, 596, 3, '#17100f'); if (lit > 0.02) box(-298, -61.6, 596, 2.2, `rgba(255,206,130,${0.85 * lit})`); for (let n = 0; n <= 40; n++) box(-300 + n * 14.9, -62.4, 1.6, 3.6, dark);
      if (top > 0.01) { const r = 600 * top; poly([[-304, -66], [-304 + r + 8, -66], [Math.min(338, -270 + r + 8), -78], [-268, -78]], mix('#caa070', '#735443', pitch)); box(-304, -66, r + 8, 4, mix('#a87c52', '#8a6650', pitch)); if (top >= 1) { poly([[304, -62], [338, -74], [338, -78], [304, -66]], dark); limb([[-286, -72], [320, -72]], mix('#a87c52', '#5a4034', pitch), 0.7); } }
      else if (cover < 1) poly([[-300, -62], [300, -62], [334, -74], [-266, -74]], '#2a1c18');
    }
  }, rot);

  /** 很远很小的人，(x, y) 脚底，h 身高 */
  const speck = (x, y, h, c = '#e0c79a', skin = '#8f5c3c') => { poly([[x - h * 0.14, y - h * 0.76], [x + h * 0.14, y - h * 0.76], [x + h * 0.2, y], [x - h * 0.2, y]], c); oval(x, y - h * 0.87, h * 0.12, h * 0.13, skin); };

  /**
   * 门口的墙，近看。(x, y)：门的正中、地面。墙高 540，往上伸出画面。门宽 96，门槛离地 34；斜板从左边 x - 330 上来（人和动物走 rampY(ux) 的高度）。
   * door 1 全开（门板贴在右边的墙上）→ 0 关上；lit 门里的灯；ramp 0 时没有斜板；pitch 0 新木头 → 1 沥青。人用 k = 0.62
   */
  const rampY = (ux, x, y) => (ux < x - 330 ? y : ux > x - 52 ? y - 34 : lerp(y, y - 34, (ux - (x - 330)) / 278));
  const arkWall = (x, y, { door = 1, lit = 0, ramp = 1, pitch = 1, x0 = -1500, x1 = 1900 } = {}) => {
    const wood = mix('#b98556', '#54392e', pitch), alt = mix('#ae7a4c', '#4b332a', pitch), line = mix('#875c39', '#33231e', pitch);
    box(x0, y - 540, x1 - x0, 546, wood);
    for (let r = 0; r < 20; r++) { const v = y - 27 * (r + 1) + 6; if (r % 2) box(x0, v, x1 - x0, 27, alt); limb([[x0, v], [x1, v]], line, 2); for (let n = 0; n < 16; n++) { const u = x0 + mod(n * 223 + r * 97, x1 - x0); limb([[u, v + 2], [u, v + 25]], line, 2); oval(u - 6, v + 8, 1.5, 1.5, line); oval(u + 6, v + 8, 1.5, 1.5, line); } }
    const d = y - 34, L = x - 48, R = x + 48, T = d - 138;
    box(L, T, 96, 138, '#140d0e'); if (lit > 0.02) { box(L, T, 96, 138, `rgba(214,130,66,${0.62 * lit})`); glow(x, d - 70, 110, 0.6 * lit, '255,196,110'); for (let n = 0; n < 3; n++) box(L + 10 + n * 32, T + 20, 5, 118, 'rgba(60,34,24,.55)'); }
    for (const q of [[L - 9, T - 9, 9, 150], [R, T - 9, 9, 150], [L - 9, T - 10, 114, 11]]) box(...q, mix('#caa070', '#80604a', pitch));
    if (ramp > 0.02) { poly([[x - 334, y + 2], [L - 6, d], [R + 14, d], [R + 14, d + 9], [L - 6, d + 9], [x - 330, y + 9]], '#a87c52'); limb([[x - 334, y + 2], [L - 6, d], [R + 14, d]], '#d0a878', 2.4); for (let n = 0; n < 9; n++) { const u = x - 300 + n * 32; limb([[u, rampY(u, x, y)], [u, rampY(u, x, y) + 7]], '#7d5638', 2.4); } for (const u of [x - 190, x - 70, x + 50]) limb([[u, rampY(u, x, y) + 8], [u, y + 5]], '#7d5638', 6); }
  };
  /** 门板，画在走进门里的人之后。参数同 arkWall */
  const arkDoor = (x, y, { door = 1, pitch = 1 } = {}) => { const d = y - 34, R = x + 48, T = d - 138, t = Math.PI * (1 - cl(door)), e = R + 96 * Math.cos(t), sk = 20 * Math.sin(t), c = mix('#c08e5e', '#6d4f3e', pitch), l = mix('#7d5638', '#33231e', pitch); poly([[R, T], [e, T - sk], [e, d + sk * 0.5], [R, d]], c); for (let n = 1; n < 4; n++) limb([[lerp(R, e, n / 4), lerp(T, T - sk, n / 4) + 2], [lerp(R, e, n / 4), lerp(d, d + sk * 0.5, n / 4) - 2]], l, 1.8); for (const u of [0.2, 0.8]) limb([[R, lerp(T, d, u)], [e, lerp(T - sk, d + sk * 0.5, u)]], l, 6); limb([[e, T - sk], [e, d + sk * 0.5]], l, 2.4); };

  /**
   * 船舱里面。y 是地板；lamp 灯有多亮；柱子在 x = 20 + 180n，灯挂在两根柱子中间（x = 110 + 180n）；sway 灯和梁跟着水晃。
   * slit 顶上透光口里的天色（颜色字符串，不写就是黑的）；win 0–1 窗开多少（窗正中在 (246, y - 108)，宽 56 高 50；hasWin 1 才有窗），winC 窗外的天色
   */
  const hold = (y, { now = 0, lamp = 1, sway = 1, slit, win = 0, winC = '#b9cfd8', hasWin = 0 } = {}) => {
    const T = y - 178, wall = mix('#241a1c', '#6a4632', lamp * 0.85), alt = mix('#20171a', '#5f3e2c', lamp * 0.85), post = mix('#1a1214', '#4a2f24', lamp);
    box(-1500, T - 700, 3400, 702, mix('#120c0e', '#2e1e1a', lamp)); box(-1500, T, 3400, 180, wall); for (let r = 0; r < 7; r++) { if (r % 2) box(-1500, T + r * 26, 3400, 26, alt); limb([[-1500, T + r * 26], [1900, T + r * 26]], 'rgba(20,12,12,.45)', 1.4); }
    if (slit) { box(-1500, T + 4, 3400, 11, slit); for (let n = 0; n < 48; n++) box(-1480 + n * 72, T + 2, 9, 15, post); }
    if (hasWin) { box(212, y - 139, 68, 62, post); box(218, y - 133, 56, 50, '#0f0b10'); if (win > 0.01) { box(218, y - 133, 56, 50, winC); glow(246, y - 108, 120, 0.5 * win, '225,236,240'); } const w = 56 * (1 - win); if (w > 1) { box(218, y - 133, w, 50, mix('#2e2020', '#80573c', lamp)); limb([[218, y - 121], [218 + w, y - 121]], post, 3); limb([[218, y - 95], [218 + w, y - 95]], post, 3); } else box(206, y - 133, 6, 50, mix('#2e2020', '#80573c', lamp)); }
    box(-1500, y, 3400, 900, mix('#1a1214', '#4f3427', lamp)); for (let n = 0; n < 4; n++) limb([[-1500, y + 14 + n * n * 7], [1900, y + 14 + n * n * 7]], 'rgba(20,12,12,.4)', 2); limb([[-1500, y], [1900, y]], post, 3);
    for (let n = -8; n < 11; n++) { const u = 20 + n * 180; box(u - 7, T, 14, 179, post); poly([[u - 7, T + 34], [u - 34, T + 4], [u - 24, T + 4], [u - 7, T + 20]], post); poly([[u + 7, T + 34], [u + 34, T + 4], [u + 24, T + 4], [u + 7, T + 20]], post); }
    box(-1500, T - 12, 3400, 16, post);
    for (let n = -2; n < 4; n++) { const u = 110 + n * 180, a = Math.sin(now * 0.9) * 0.14 * sway, lx = u + Math.sin(a) * 40, ly = T + Math.cos(a) * 40; if (lamp > 0.03) glow(lx, ly + 6, 120, 0.62 * lamp, '255,186,100'); limb([[u, T], [lx, ly - 6]], '#a8794f', 1.4); poly([[lx - 8, ly], [lx + 8, ly], [lx + 5, ly + 7], [lx - 5, ly + 7]], '#b9713f'); if (lamp > 0.03) oval(lx, ly - 4, 2.8, 5 + Math.sin(now * 8 + n), `rgba(255,228,160,${cl(lamp * 1.4)})`); }
  };
  /** 隔舱前面的栏杆，画在动物之后；从 x0 到 x1 */
  const rails = (x0, x1, y, h = 40, c = '#7a5238') => { for (let u = x0; u <= x1 + 1; u += 60) box(u - 4, y - h, 8, h, c, 1); for (const v of [0.9, 0.5]) box(x0 - 4, y - h * v, x1 - x0 + 8, 6, v > 0.6 ? '#946849' : c, 2); };
  /** 干草堆 */
  const hay = (x, y, k = 1) => put(x, y, k, () => { poly([[-34, 0], [-24, -17], [-4, -25], [16, -20], [34, 0]], '#c9a24c'); for (let n = 0; n < 12; n++) limb([[-26 + n * 5, -2 - RN[n] * 8], [-24 + n * 4.2, -10 - RN[n + 20] * 12]], n % 2 ? '#e6c878' : '#a88238', 1.5); });

  // —— 动物：头都朝右，脚底在 (x, y)，和 k = 1 的人（身高 104）一个比例 ——
  const B4 = { // 腿的位置、腿长、腿粗、身子、颜色、深色
    ox: [[-25, 20], 34, 7, [31, 16], '#a0623c', '#7c4a2d'], cow: [[-25, 20], 34, 7, [31, 16], '#e4d3b4', '#b89f7c'], lion: [[-24, 20], 28, 7, [29, 12.5], '#d29a4c', '#aa7734'], lioness: [[-24, 20], 28, 6.4, [29, 12], '#d6a562', '#ae8044'], bear: [[-22, 18], 22, 11, [30, 19], '#6b4836', '#523527'], wolf: [[-18, 15], 25, 4.6, [22, 9], '#8b8a8c', '#6a686c'], deer: [[-19, 16], 38, 4.2, [23, 10.5], '#b5763f', '#8f5a2e'], doe: [[-18, 15], 35, 4, [22, 10], '#c08650', '#976638'], goat: [[-15, 12], 21, 4, [19, 10], '#6f5a4c', '#54433a'], elephant: [[-42, 34], 48, 17, [54, 32], '#8f8b93', '#716d77'], giraffe: [[-21, 19], 62, 6, [27, 14], '#dca75a', '#b17f3c'], leopard: [[-22, 18], 24, 5.6, [27, 10], '#dcae5c', '#b18740'], hare: [[-6, 5], 6, 3, [9, 6], '#a68a70', '#84694f'],
  };
  const beast = (kind, x, y, k = 1, now = 0, { face = 1, go = 0, rest = 0 } = {}) => {
    if (kind === 'sheep') return S.sheep(x, y, k * 1.4, now, undefined, face); if (kind === 'donkey') return S.donkey(x, y, k * 1.25, now, { face, go }); if (kind === 'camel') return S.camel(x, y, k * 1.15, now, { face, go });
    if (kind === 'tortoise') return put(x, y, k, () => { for (const u of [-9, 9]) limb([[u, -5], [u + (go ? Math.sin(now * 3 + u) * 2 : 0), -1]], '#6f7a4c', 5); limb([[13, -8], [20, -11]], '#7f8a58', 6); oval(0, -9, 15, 10, '#6a5a38'); box(-16, -8, 32, 4, '#8f7d4f', 2); for (const u of [-7, 0, 7]) oval(u, -12, 2.6, 3, '#8f7d4f'); }, 0, face);
    if (kind === 'snake') return put(x, y, k, () => { const q = []; for (let n = 0; n <= 16; n++) q.push([-26 + n * 3.2, -3 - (n > 13 ? (n - 13) * 3 : 0) + Math.sin(n * 0.9 - now * (go ? 5 : 1)) * 3 * (n > 13 ? 0.3 : 1)]); limb(q, '#5f7a45', 4.6); limb(q.slice(2, 13), '#a7b76a', 1.4); oval(q[16][0] + 2, q[16][1], 4, 2.8, '#5f7a45'); }, 0, face);
    if (kind === 'lizard') return put(x, y, k, () => { for (const [u, d] of [[-6, -1], [6, 1]]) limb([[u, -4], [u + (go ? Math.sin(now * 7 + u) * 3 : d * 2), -0.5]], '#5a7a58', 2.4); limb([[-24, -1.4], [-12, -3], [0, -5], [10, -5.4]], '#6c9468', 4.4); oval(0, -5, 9, 3.6, '#6c9468'); oval(12, -6, 5, 3, '#6c9468'); }, 0, face);
    const [us, leg, w, [rx, ry], c, d] = B4[kind], drop = rest ? leg * 0.78 : 0;
    put(x, y, k, () => put(0, drop, 1, () => {
      const cy = -leg - ry * 0.62, t = Math.sin(now * 1.1 + x) * 1.2, H = (px, py, r1, r2, q = c, rot = 0) => oval(px, py + t, r1, r2, q, rot);
      us.flatMap((u, i) => [[u - 5, d, i], [u + 4, c, i + 2]]).sort((p, q) => (p[1] === d ? -1 : 1) - (q[1] === d ? -1 : 1)).forEach(([u, q, i]) => { if (rest) { limb([[u, -leg], [u + 9, -leg + 2 + leg * 0.12]], q, w); return; } const s0 = go ? Math.sin(now * 5 + i * 1.7) * leg * 0.24 : 0, lift = go ? Math.max(0, Math.cos(now * 5 + i * 1.7)) * leg * 0.08 : 0; limb([[u, -leg - 3], [u + s0 * 0.3, -leg * 0.5], [u + s0, -w * 0.4 - lift]], q, w); });
      if (kind === 'elephant') { limb([[-52, cy], [-58, cy + 30]], d, 3.6); oval(0, cy, rx, ry, c); H(58, cy - 12, 22, 23); limb([[74, cy - 6 + t], [84, cy + 18 + t], [80, cy + 44], [87, cy + 54]], c, 11); limb([[70, cy + 4 + t], [88, cy + 12 + t]], '#f3ead6', 4); H(46, cy - 10, 14, 21, d, 0.12); return; }
      oval(0, cy, rx, ry, c); oval(us[0] + 1, cy + 1, ry * 0.95, ry * 0.98, c); oval(us[1], cy - 1, ry * 0.98, ry * 1.02, c);
      if (kind === 'ox' || kind === 'cow') { limb([[-31, cy - 6], [-37, cy + 8], [-35, cy + 26]], d, 2.6); oval(-35, cy + 28, 3, 5, d); limb([[24, cy - 5], [40, cy - 9 + t]], c, 18); H(47, cy - 9, 11, 8.4, c, 0.35); H(54, cy - 4, 6, 5.4, d); limb([[40, cy - 16 + t], [43, cy - 27 + t], [51, cy - 29 + t]], '#efe4cc', 3.4); H(37, cy - 13, 6, 3, d, 0.5); if (kind === 'cow') { oval(-8, cy - 3, 10, 7, '#a0623c'); oval(14, cy + 4, 6, 5, '#a0623c'); } }
      else if (kind === 'lion' || kind === 'lioness' || kind === 'leopard') { limb([[-28, cy - 3], [-40, cy + 6], [-44, cy - 8]], c, 3); oval(-44, cy - 10, 3.4, 4.6, kind === 'lion' ? '#7a4522' : d); limb([[22, cy - 3], [33, cy - 14 + t]], c, 15); if (kind === 'lion') { H(33, cy - 15, 18, 19, '#8a4f28'); H(36, cy - 15, 13, 14, '#a5622f'); } H(39, cy - 17, 10, 9.4); H(47, cy - 13, 6, 4.8, '#ecd0a0'); H(50.6, cy - 15, 2.2, 1.8, '#4a2a22'); H(33, cy - 26, 3.4, 3.6, d); if (kind === 'leopard') for (let n = 0; n < 12; n++) oval(-24 + n * 4.4, cy - 5 + (n % 3) * 5, 2, 1.7, '#6b4a26'); }
      else if (kind === 'bear') { limb([[20, cy - 3], [34, cy - 5 + t]], c, 23); H(40, cy - 7, 13, 11.6); H(51, cy - 3, 7, 5.4, '#9a7258'); H(56, cy - 5, 2.4, 2, '#231816'); H(33, cy - 18, 4.4, 4.4, d); }
      else if (kind === 'wolf') { limb([[-20, cy], [-34, cy + 9]], d, 6.4); limb([[16, cy - 2], [26, cy - 11 + t]], c, 9.4); H(29, cy - 13, 8, 6.4); limb([[33, cy - 11 + t], [40, cy - 9 + t]], c, 5); poly([[23, cy - 17 + t], [24, cy - 26 + t], [30, cy - 18 + t]], d); }
      else if (kind === 'deer' || kind === 'doe') { limb([[-22, cy - 3], [-27, cy + 4]], '#f1e4cc', 4.6); limb([[17, cy - 4], [29, cy - 26 + t]], c, 8.6); H(33, cy - 29, 7.6, 5, c, 0.3); limb([[36, cy - 27 + t], [42, cy - 24 + t]], c, 4.4); H(26, cy - 32, 5.4, 2.4, d, -0.7); if (kind === 'deer') for (const o of [0, 6]) { limb([[29 + o, cy - 33 + t], [25 + o, cy - 46 + t], [31 + o, cy - 60 + t]], '#e2cfa8', 2.4); limb([[26 + o, cy - 46 + t], [35 + o, cy - 51 + t]], '#e2cfa8', 2); limb([[27 + o, cy - 53 + t], [20 + o, cy - 61 + t]], '#e2cfa8', 2); } }
      else if (kind === 'goat') { limb([[-18, cy - 4], [-23, cy - 11]], d, 4); limb([[13, cy - 3], [21, cy - 13 + t]], c, 8.6); H(24, cy - 16, 6.8, 5, c, 0.3); limb([[27, cy - 13 + t], [26, cy - 4 + t]], '#efe4cc', 2.4); limb([[22, cy - 20 + t], [18, cy - 31 + t], [10, cy - 32 + t]], '#dccaa4', 3); }
      else if (kind === 'giraffe') { limb([[-26, cy - 3], [-32, cy + 18]], d, 2.4); limb([[18, cy - 4], [38, cy - 72 + t]], c, 11); H(43, cy - 77, 10, 6, c, 0.25); for (const o of [0, 5]) limb([[36 + o, cy - 81 + t], [35 + o, cy - 90 + t]], '#7a5128', 2.2); for (let n = 0; n < 10; n++) oval(-20 + (n % 5) * 9, cy - 6 + Math.floor(n / 5) * 9, 3.6, 3, '#9a6130'); for (let n = 0; n < 5; n++) oval(21 + n * 3.8, cy - 16 - n * 12, 3, 3.6, '#9a6130'); }
      else if (kind === 'hare') { oval(-9, cy, 2.8, 2.8, '#f1e8d8'); H(8, cy - 5, 4.6, 4); limb([[6, cy - 8 + t], [3, cy - 17 + t]], d, 2.4); limb([[8, cy - 8 + t], [7, cy - 18 + t]], c, 2.4); }
    }), 0, face);
  };
  /** 一只鸟，(x, y) 身子正中。fly 1 在飞 / 0 站着；kind: dove 白鸽、raven 乌鸦、swift 小鸟；leaf 1 嘴里叼着橄榄叶 */
  const BIRD = { dove: ['#f6f1e6', '#d8d2c6', '#e09a7a'], raven: ['#24222c', '#3a3846', '#4a4652'], swift: ['#5f7f94', '#48647a', '#e0b060'], red: ['#c06048', '#9a4836', '#e0b060'], gold: ['#e0b050', '#b98a34', '#8a5a34'] };
  const bird = (x, y, k = 1, now = 0, { kind = 'dove', face = 1, fly = 1, leaf = 0 } = {}) => put(x, y, k, () => {
    const [c, d, b] = BIRD[kind], f = Math.sin(now * 9 + x * 0.05) * 0.8;
    if (fly) poly([[-4, -2], [3, -2], [-7, -5 - 17 * f], [-13, -4 - 15 * f]], d);
    poly([[-9, 0], [-22, -3], [-22, 4], [-8, 3]], d); oval(0, 0, 11, 5.6, c, fly ? -0.12 : -0.35); oval(10, fly ? -4 : -7, 4.6, 4.3, c); poly([[14, fly ? -5.4 : -8.4], [20, fly ? -3.4 : -6.4], [14, fly ? -2.4 : -5.4]], b);
    if (fly) poly([[-5, -1], [5, -1], [-2, -6 - 20 * f], [-10, -4 - 18 * f]], c); else { poly([[4, -3], [-14, 2], [-6, 5]], d); limb([[0, 5], [0, 10]], b, 1.4); limb([[3, 5], [3, 10]], b, 1.4); }
    if (leaf) { const v = fly ? -3 : -6; limb([[18, v], [32, v + 5]], '#6f7a3c', 1.4); for (const [u, w, r] of [[23, v - 1, -0.5], [26, v + 6, 1], [31, v + 2, -0.2], [34, v + 7, 0.7]]) oval(u, w, 5, 2, '#8fae52', r); }
  }, 0, face);
  /** 一对一对走成一队：names 从最前面排起，每种两只；x 是最前面那只的位置，at(ux) 返回那一处地面的 y，far 越过这个 x 就看不见（走进门里） */
  const pairs = (names, x, at, k, now, { gap = 1, face = 1, go = 1, far = Infinity } = {}) => { const WID = { elephant: 150, giraffe: 96, camel: 104, ox: 104, cow: 104, bear: 96, lion: 98, lioness: 98, hare: 34, tortoise: 48, lizard: 44, snake: 56, goat: 62, sheep: 62, wolf: 74 }; const mate = { lion: 'lioness', deer: 'doe', ox: 'cow' }; const out = []; let o = 0; for (const n of names) { for (const q of [n, mate[n] ?? n]) { out.push([q, x - o * face]); o += (WID[n] ?? 84) * k * gap; } o += 16 * k; } for (const [q, u] of out.reverse()) { const f = face * (far - u); if (far !== Infinity && f < 0) continue; if (u < -900 || u > 1300) continue; fade(far === Infinity ? 1 : cl(f / (30 * k + 8)), () => beast(q, u, at(u), k * (['hare', 'tortoise', 'lizard', 'snake'].includes(q) ? 1.3 : 1), now + u * 0.01, { face, go })); } };
  /** 一家八口排成一队走或站：x 是挪亚（最前面）的位置，at 是地面的 y（数字或函数） */
  const family = (x, at, { k = 0.8, gap = 38, face = 1, go = 0, now = 0, who = EIGHT, pose = {} } = {}) => { for (let n = who.length - 1; n >= 0; n--) { const u = x - n * gap * k * face; person(who[n], u, typeof at === 'function' ? at(u) : at, { k: k * (who[n] === 'noah' ? 1 : /wife/.test(who[n]) ? 0.94 : 1.02), face, step: go ? now * 5.4 + n * 1.3 : null, ...pose[who[n]] }); } };

  return { ark, speck, arkWall, arkDoor, rampY, hold, rails, hay, beast, bird, pairs, family, mix, TAU };
}
