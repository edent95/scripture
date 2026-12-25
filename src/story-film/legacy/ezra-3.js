// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《以斯拉记》第 3 章故事版的画面：先有坛，再有根基；欢呼的金色火星往上，年老的人的泪往下，混在一起传到远处。
// 光：所罗巴伯 = 橙；耶书亚 = 薄荷绿；祭司、利未人 = 暖白；众人 = 蓝白；年老的人 = 暗一点的琥珀；周围的民族 = 红。布景从 ezra-1.js 的 persia(K) 拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, JESHUA, PRIEST, STONE, WARM, WOOD, ZERUB, persia, rnd } from './ezra-1.js';

export const OLD = '238,176,104';
export const BEATS = [
  { at: '像一个人一样', set: 'gather', dur: 7.5, p: {} },
  { at: '安在它原来的底座上', set: 'build', dur: 8, p: {} },
  { at: '他们这样做，是', set: 'fear', dur: 7, p: {} },
  { at: '早晨一次，晚上一次', set: 'twice', dur: 8, p: {} },
  { at: '守住棚节', set: 'booths', dur: 7.5, p: {} },
  { at: '殿的根基还没有立', set: 'empty', dur: 7.5, p: {} },
  { at: '雇石匠和木匠', set: 'masons', dur: 7, p: {} },
  { at: '把吃的、喝的和油给', set: 'cedar', dur: 8, p: {} },
  { at: '运到约帕的海边', set: 'raft', dur: 8, p: {} },
  { at: '第二年二月，工程开始了', set: 'work', dur: 7.5, p: {} },
  { at: '匠人立殿的根基的时候', set: 'found', dur: 8, p: {} },
  { at: '他们轮流唱着', set: 'song', dur: 8, p: {} },
  { at: '百姓大声欢呼，赞美耶和华', set: 'joy', dur: 7.5, p: {} },
  { at: '从前见过那座被毁的殿', set: 'weep', dur: 8, p: {} },
  { at: '百姓分辨不出', set: 'both', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 坛、根基、棚子、号与钹、所罗门的殿：第 3 章起要用的 */
export function site(K) {
  const { g, at, ell, fill, ink, path, seg } = K, S = persia(K), { box, fade, haze, shape } = S;
  /** 殿的根基：一圈大石头，俯看一点；t 铺到几成 */
  const STN = (() => { const out = []; for (let r = 0; r < 2; r++) for (let n = 0; n < 13; n++) out.push([0, r, n]); return out; })();
  const footing = (x, y, k = 1, t = 1, glow = 0) => at(x, y, 0, () => { g.scale(k, k); if (glow) haze(0, -10, 170, 50, glow, WARM); path([[-120, -30], [120, -30], [142, 0], [-142, 0]]); g.closePath(); fill('#202a4a'); ink(STONE, 0.5, 1); STN.forEach(([, r, n], i) => { const q = cl(t * STN.length - i); if (q <= 0) return; const w = 284 / 13, y0 = r ? 0 : 0; if (r === 0) { const u = -120 + n * (240 / 13); box(u, -40 - (1 - q) * 24, 240 / 13 - 0.6, 10, ['#46506e', '#515b7c'][n % 2], STONE, q, 0.9); } else { const u = -142 + n * w; box(u, y0 - 14 - (1 - q) * 30, w - 0.6, 15, ['#59648a', '#4d5778', '#626d92'][n % 3], '255,236,196', q, 1.2); } }); if (t > 0.98) for (const e of [-1, 1]) { path([[e * 120, -40], [e * 142, -14], [e * 142, 0], [e * 120, -30]]); g.closePath(); fill('#3a4466'); ink(STONE, 1, 1); } });
  /** 所罗门建的第一座殿，只在年老的人记忆里：细金线，门前两根铜柱 */
  const first = (x, gy, k = 1, a = 1) => fade(a, () => at(x, gy, 0, () => { g.scale(k, k); const c = '255,220,150', b = (u, v, w, h, f = 'rgba(255,210,130,0.10)') => box(u, v, w, h, f, c, 1, 1.3); b(-100, -10, 200, 10); b(-92, -66, 34, 56); b(58, -66, 34, 56); b(-58, -124, 116, 114); b(-64, -132, 128, 8); b(-18, -86, 36, 76, 'rgba(255,220,140,0.45)'); for (let v = -112; v < -90; v += 11) seg(-58, v, 58, v, c, 0.4, 0.8); for (const e of [-1, 1]) { b(e * 36 - 5, -84, 10, 74, 'rgba(230,150,80,0.5)'); shape([[e * 36 - 5, -84], [e * 36 - 6, -91, e * 36 - 12, -96], [e * 36 + 12, -96], [e * 36 + 6, -91, e * 36 + 5, -84]]); g.closePath(); fill('rgba(230,150,80,0.55)'); ink(c, 1, 1.2); for (let n = -2; n <= 2; n++) { ell(e * 36 + n * 3.4, -83, 1.4, 1.4); fill(`rgba(${c},1)`); } } }));
  /** 直的银号：一头是喇叭口。朝 rot */
  const trumpet = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[0, -1.6], [42, -2.4], [52, -3, 58, -5.6], [58, 5.6], [52, 3, 42, 2.4], [0, 1.6]]); g.closePath(); fill('#a9b5d6'); ink('244,248,255', 1, 1.1); for (const u of [10, 30]) seg(u, -3, u, 3, GOLD, 1, 1.6); ell(58, 0, 1.7, 5.6); fill('#5c688e'); ink('244,248,255', 1, 1); });
  /** 铜钹：上下两面相对的圆铜盘，中间鼓起一个帽，系着短绳；open 分开多少 */
  const cymbals = (x, y, k, open) => at(x, y, -0.3, () => { g.scale(k, k); for (const e of [1, -1]) at(0, e * (6 + open * 6), 0, () => { ell(0, 1.6, 16, 7.4); fill('#6e4622'); ink('255,222,160', 1, 1); ell(0, 0, 16, 7.4); fill(e > 0 ? '#c8924e' : '#a8743e'); ink('255,222,160', 1, 1.4); ell(0, 0, 11, 4.8); ink('255,222,160', 0.45, 0.8); if (e > 0) { ell(0, 0.4, 5, 2.4); fill('#b5803f'); } else { shape([[-5.4, 0], [-5, -6, 0, -6], [5, -6, 5.4, 0], [0, 3, -5.4, 0]]); g.closePath(); fill('#c8924e'); ink('255,222,160', 1, 1.1); shape([[-1, -6], [-5, -12, 0, -12.4], [5, -12, 1, -6]]); ink('224,150,110', 1, 1.3); } }); });
  /** 往外散的声音：一粒粒细光，朝 dir 张开 wide */
  const spray = (x, y, now, { dir = -Math.PI / 2, wide = 1.2, far = 60, n = 18, c = '255,232,176', a = 1, r0 = 8, seed = 0 } = {}) => { for (let m = 0; m < n; m++) { const t = (now * 0.42 + rnd(m + seed)) % 1, q = dir + (rnd(m + seed + 40) - 0.5) * wide; ell(x + Math.cos(q) * (r0 + t * far), y + Math.sin(q) * (r0 + t * far), 1.7, 1.7); fill(`rgba(${c},${a * Math.sin(Math.PI * Math.min(1, t + 0.15))})`); } };
  /** 树枝搭的棚子 */
  const booth = (x, y, k = 1, now = 0, lit = 1) => at(x, y, 0, () => { g.scale(k, k); box(-26, -34, 52, 34, `rgba(${Math.round(lerp(26, 190, lit))},${Math.round(lerp(30, 130, lit))},${Math.round(lerp(50, 70, lit))},0.9)`); for (const [u, v] of [[-28, -40], [-1, -37], [28, -42]]) { shape([[u, 1], [u + 2, v * 0.5, u, v]]); ink(WOOD, 1, 3); } seg(-34, -34, 33, -37, WOOD, 1, 2.4); for (let n = 0; n < 22; n++) { const u = -31 + rnd(n + 11) * 62, v = -36 - rnd(n + 33) * 7, d = rnd(n + 55) > 0.5 ? 1 : -1, w = Math.sin(now * 0.9 + n) * 0.7, len = 11 + rnd(n + 77) * 8; shape([[u, v], [u + d * len * 0.6, v - 3, u + d * len + w, v + 7 + rnd(n + 99) * 7], [u + d * len * 0.45, v + 4, u, v + 3]]); g.closePath(); fill(['#2f6d4e', '#3d8058', '#28604a'][n % 3]); ink('150,210,160', 0.9, 0.7); } for (let n = 0; n < 5; n++) { const u = -27 + n * 2.4; shape([[u, -32], [u - 3, -20, u - 1, -6 - (n % 2) * 7]]); ink('160,220,170', 0.9, 1.4); } for (const [u, v] of [[-10, -26], [9, -25], [18, -28]]) { ell(u, v, 2.4, 2.9); fill('#d98a4a'); } });
  /** 香柏：平平的枝层 */
  const cedar = (x, y, k = 1, a = 1, fall = 0) => fade(a, () => at(x, y, fall, () => { g.scale(k, k); shape([[-5, 0], [-3, -50, -2, -104], [2, -104], [3, -50, 5, 0]]); g.closePath(); fill('#7a5636'); ink(WOOD, 1, 1.1); for (const [v, w] of [[-36, 34], [-58, 46], [-78, 42], [-94, 36], [-106, 27]]) { const o = (v % 4) * 3; shape([[-w + o, v + 1], [-w * 0.8, v - 7, -w * 0.3, v - 6], [0, v - 9, w * 0.4, v - 6], [w * 0.9, v - 7, w + o, v], [w * 0.5, v + 4, 0, v + 2], [-w * 0.5, v + 5, -w + o, v + 1]]); g.closePath(); fill('#27594e'); ink('140,214,178', 1, 1); for (let n = -3; n <= 3; n++) seg((n * w) / 4, v - 1, (n * w) / 4 + 3, v - 6, '140,214,178', 0.5, 0.8); } }));
  /** 削好的长木头，横放，中心 (x, y) */
  const log = (x, y, len, w = 7, rot = 0) => at(x, y, rot, () => { box(-len / 2, -w / 2, len, w, '#8a5e38', '250,206,150', 1, 1.1); for (const v of [-0.18, 0.2]) seg(-len / 2 + 3, v * w, len / 2 - 5, v * w, '70,42,24', 0.7, 0.8); ell(len / 2, 0, w * 0.32, w / 2); fill('#c99a64'); ink('250,206,150', 1, 1); });
  return { ...S, booth, cedar, cymbals, first, footing, log, spray, trumpet };
}

const sets = (K) => {
  const { g, at, ell, fill, foam, ink, palm, path, seg, sky, dawn, water } = K;
  const S = site(K), { altar, bale, blocks, booth, box, cedar, curve, cymbals, first, folk, footing, grace, haze, house, jeru, log, night, one, plain, quad, road, ruin, shape, smoke, spray, steps, trumpet } = S;
  void night; void blocks;
  /** 根基上的场面：地、坛、铺好的石头；x 中间 */
  const ground3 = (now, t = 1, glow = 0) => { plain(150, 0.35); jeru(-150, 160, 0.4, now, { homes: 0.3, temple: 0 }); jeru(560, 160, 0.4, now, { homes: 0.3, temple: 0 }); footing(200, 206, 1.02, t, glow); };
  return {
    gather({ now, s }) {
      plain(120); jeru(200, 146, 0.8, now, { homes: 0.35, temple: 0 }); const F = [[-160, 210], [-60, 300], [90, 340], [310, 340], [460, 300], [560, 210]].map(([x, y]) => curve([x, y], [lerp(x, 200, 0.4), y - 20], [200 + (x - 200) * 0.12, 250], [200, 168])); F.forEach((f) => road(f, 12, 10, 0.8)); // 六条路合成一条
      F.forEach((f, i) => { for (let n = 0; n < 16; n++) { const q = cl((s - 0.1 - n * 0.1) / 5.6) * (1 - n * 0.022), [x, y] = f(q); if (q > 0.01) one(x + (rnd(n + i * 20) - 0.5) * 9, y + (rnd(n + i * 30) - 0.5) * 7, LAMP, 3.4); } });
    },
    build({ now, s }) {
      plain(150); ruin(360, 172, 0.7, now); ruin(-90, 180, 0.8, now); const t = cl((s - 0.4) / 6); box(130, 224, 152, 12, '#39425f', STONE, 1, 1.3); for (let u = 150; u < 280; u += 20) seg(u, 224, u, 236, STONE, 0.6, 0.9); haze(200, 200, 120, 70, 0.5, WARM); altar(208, 224, 1.24, now, { built: t, fire: 0 }); // 一块一块垒在旧底座上
      one(70, 246, JESHUA, 9); one(334, 246, ZERUB, 9); folk(9, 20, 130, 262, 276, now, { c: PRIEST, r: 4.4 }); folk(9, 270, 390, 262, 276, now, { r: 4.4, s: 30 });
    },
    fear({ now, s }) {
      plain(170); const t = ramp(s, 1.6, 4.6); shape([[L, 178], [-60, 120, 40, 132], [90, 140, 130, 178]]); g.closePath(); fill('#141b36'); ink(PALE, 0.5, 1); shape([[270, 178], [320, 134, 380, 126], [520, 118, R, 178]]); g.closePath(); fill('#141b36'); ink(PALE, 0.5, 1); // 山上四处是别族的火
      for (let n = 0; n < 34; n++) { const e = n % 2, x = e ? 288 + rnd(n) * 300 : 112 - rnd(n) * 300, y = 172 - rnd(n + 9) * 30, a = ramp(s, 0.1 + rnd(n) * 2, 1 + rnd(n) * 2); haze(x, y, 14, 12, 0.7 * a, FOE); S.flame(x, y + 3, 7 * a, now); } altar(204, 232, 0.94, now, { fire: t }); const c = 1 - t * 0.5; for (let n = 0; n < 40; n++) { const q = n * 2.39996, r = 62 + (n % 5) * 14 * c; one(204 + Math.cos(q) * r * 1.35 * c, 240 + Math.sin(q) * 26 * c + 8, LAMP, 3.2); } one(166, 262, JESHUA, 7); one(242, 262, ZERUB, 7);
    },
    twice({ now, s }) {
      const q = 0.93 * cl((s - 0.3) / 7), day = Math.sin(Math.PI * q); sky(1 - 0.85 * day); dawn(0.95 * day); const a = Math.PI * (1 - q); S.sun(200 - Math.cos(a) * -170 * -1, 176 - Math.sin(a) * 130, 13, now); K.hills(178, L - 80, R + 80, 0.9); S.ground(178, '#1b2444'); // 太阳从东（右）升到西（左）落；坛上两次火
      const f = Math.max(1 - ramp(s, 1.8, 3.2), ramp(s, 5, 6.8)); altar(200, 240, 1.15, now, { fire: 0.12 + 0.88 * f }); smoke(200, 160, 170, now, 2.6 * (0.4 + 0.6 * f)); folk(18, 40, 360, 256, 280, now, { c: PRIEST, r: 4 });
    },
    booths({ now, s }) {
      plain(120); jeru(200, 126, 0.42, now, { homes: 0.5, temple: 0 }); const P = [[60, 176, 0.86], [152, 168, 0.8], [250, 170, 0.8], [344, 178, 0.88], [16, 236, 1.2], [118, 228, 1.15], [222, 234, 1.2], [326, 236, 1.2], [-90, 190, 0.9], [-120, 240, 1.2], [490, 190, 0.9], [520, 240, 1.2], [-220, 236, 1.2], [620, 236, 1.2]]; P.forEach(([x, y, k], n) => { const t = ramp(s, 0.2 + n % 8 * 0.45, 1.4 + n % 8 * 0.45); S.fade(t, () => booth(x, y, k, now, ramp(s, 1 + n % 8 * 0.45, 2.6 + n % 8 * 0.45))); if (t > 0.6) { one(x - 9 * k, y - 8 * k, LAMP, 3.6 * k); one(x + 9 * k, y - 7 * k, '255,226,180', 3.2 * k); } });
    },
    empty({ now, s }) {
      plain(160); const t = ramp(s, 0.3, 4); { const x = 316, y = 34; ell(x, y, 14, 14); fill('#e9d7a6'); ell(x - 6, y - 3, 13, 13); fill('#111a34'); } altar(108, 230, 1.05, now, { fire: 1 }); smoke(108, 160, 150, now, 1.6); // 坛后面：地上只量出殿的四边，几根木桩和一条绳
      const Q = [[206, 238], [226, 196], [370, 196], [396, 238]]; quad(Q, 'rgba(20,28,54,0.9)'); const seg4 = (n) => { const [a, b] = [Q[n % 4], Q[(n + 1) % 4]], q = cl(t * 4 - n); if (q > 0) seg(a[0], a[1] - 6, lerp(a[0], b[0], q), lerp(a[1], b[1], q) - 6, '236,214,170', 1, 1.3); }; for (let n = 0; n < 4; n++) seg4(n); for (const [x, y] of Q) { box(x - 2, y - 13, 4, 14, '#7a5636', WOOD, 1, 1); } for (let n = 0; n < 24; n++) { const x = 220 + rnd(n) * 160, y = 202 + rnd(n + 20) * 32; for (const d of [-1, 0, 1]) seg(x, y, x + d * 3, y - 6, '140,190,160', 0.6, 0.9); } folk(14, 40, 190, 250, 278, now, { c: PRIEST, r: 4 });
    },
    masons({ now, s }) {
      plain(150, 0.4); shape([[230, 262], [236, 176, 262, 118], [330, 104, 400, 96], [R, 90], [R, 262]]); g.closePath(); fill('#3a4466'); ink(STONE, 1, 1.4); for (let n = 0; n < 5; n++) seg(244, 146 + n * 25, R, 138 + n * 25, STONE, 0.4, 1); for (let n = 0; n < 9; n++) seg(270 + n * 40, 112, 266 + n * 40, 262, STONE, 0.25, 0.9); // 左边木匠的架子，右边石匠凿下来的方石
      for (let n = 0; n < 5; n++) { const t = ramp(s, 0.6 + n * 1, 2 + n * 1), x = lerp(262, 214 - n * 6 + (n % 2) * 30, t), y = lerp(150 + n * 20, 262 - Math.floor(n / 2) * 20, t); if (t > 0) box(x - 17, y - 19, 34, 19, '#59648a', '255,236,196', 1, 1.2); } for (const [x, y] of [[282, 158], [328, 186], [292, 224], [366, 150]]) { one(x, y, '236,206,170', 5.4); const h = Math.abs(Math.sin(now * 4 + x)); for (let m = 0; m < 4; m++) { const q = (now * 1.2 + m * 0.25 + rnd(m + x)) % 1; ell(x - 7 - q * (8 + m * 5), y + 4 + q * q * 26 - q * 5, 1.5, 1.2); fill(`rgba(255,236,190,${1 - q})`); } void h; }
      for (const u of [40, 130]) { seg(u - 10, 250, u, 214, WOOD, 1, 3.4); seg(u + 10, 250, u, 214, WOOD, 1, 3.4); } log(88, 209, 150, 11); const sw = Math.sin(now * 4) * 8; at(84, 196, -0.5 + sw * 0.05, () => { seg(0, 0, 40, -16, '90,60,36', 1, 5); seg(0, 0, 40, -16, WOOD, 1, 2.6); shape([[-4, -4], [4, -3], [5, 10], [-7, 14], [-9, 11]]); g.closePath(); fill('#a9b5d4'); ink('240,246,255', 1, 1); }); for (let n = 0; n < 12; n++) { ell(88 + (rnd(n) - 0.5) * 50, 250 - rnd(n + 9) * 8 * ramp(s, 0, 6), 3, 1.4); fill('#c99a64'); } one(46, 188, '236,206,170', 5.4); one(126, 188, '236,206,170', 5.4); { ell(88, 274, 34, 7); fill('#6a4a2e'); ink(WOOD, 1, 1.1); for (let n = 0; n < 13; n++) { ell(66 + (n % 7) * 7 + (n > 6 ? 4 : 0), 272 - (n > 6 ? 4 : 0) - rnd(n) * 2, 3 + rnd(n + 5) * 1.6, 2.4); fill('#a9b5d6'); ink('240,246,255', 1, 0.8); } }
    },
    cedar({ now, s }) {
      sky(0.7); dawn(0.35); shape([[L, 220], [-60, 60, 60, 70], [130, 30, 200, 90], [300, 160, R, 214], [R, 700], [L, 700]]); g.closePath(); fill('#1d2a4c'); ink(STONE, 0.7, 1.3); shape([[-20, 96], [40, 62, 62, 71], [116, 40, 138, 58], [120, 76, 90, 82], [30, 92, -20, 96]]); g.closePath(); fill('rgba(226,234,255,0.35)'); g.fillStyle = '#1d3a68'; g.fillRect(L, 238, R - L, 400); K.water(0, 3, 0.02, 246); // 黎巴嫩山坡：砍下来的木头滑到海边；底下堆着送去的粮、酒、油
      for (const [x, y, k] of [[-40, 170, 0.9], [20, 150, 0.8], [66, 176, 0.95], [116, 146, 0.78], [160, 186, 0.9], [-110, 190, 1], [-190, 190, 1.05], [212, 170, 0.7]]) cedar(x, y, k); const t = ramp(s, 0.6, 2.6); cedar(252, 200, 0.92, 1 - ramp(s, 2.8, 3.4), 1.35 * t); for (let n = 0; n < 4; n++) { const q = ramp(s, 2.4 + n * 1, 4.6 + n * 1); if (q > 0) log(lerp(236, 300 + n * 8, q), lerp(196, 246 + n * 7, q), 84, 8, lerp(0.42, 0.03, q)); } for (let n = 0; n < 4; n++) bale(40 + n * 26, 240, 24, 18); for (let n = 0; n < 4; n++) K.jar(152 + n * 17, 241, 26, 1); one(120, 214, ZERUB, 6); one(214, 214, '150,214,226', 6); one(236, 224, '150,214,226', 5);
    },
    raft({ now, s }) {
      sky(0.8); dawn(0.3); K.hills(140, L - 80, R + 80, 0.7); K.water(0, 2, 0.05, 146); const d = lerp(-110, 116, ramp(s, 0, 7.2)); // 一排排捆好的香柏木顺着海岸下来，前面一条桨帆船拖着
      seg(d + 40, 186, d + 104, 178, '236,214,170', 1, 1.4); at(d + 150, 176 + Math.sin(now * 1.4) * 1.4, 0, () => { g.scale(0.8, 0.8); K.ship({ sail: 1 }); }); for (let r = 0; r < 2; r++) { const x = d - 18 - r * 118, y = 190 + r * 5 + Math.sin(now * 1.6 + r) * 1.4; for (let n = 0; n < 5; n++) log(x + n * 3, y + n * 5.4, 104, 6); for (const u of [-32, 30]) seg(x + u, y - 3, x + u + 12, y + 25, '236,214,170', 1, 2); one(x + 6, y - 10, '150,214,226', 4.6); } K.water(6, 9, 0.05, 168);
      shape([[290, 300], [318, 246, 352, 226], [380, 210, 430, 206], [R, 200], [R, 400], [280, 400]]); g.closePath(); fill('#2a3254'); ink(STONE, 0.9, 1.4); for (const [x, y, w, h] of [[364, 220, 32, 26], [398, 214, 34, 34], [434, 212, 36, 28], [480, 210, 40, 36]]) house(x, y, w, h, 1); folk(6, 330, 392, 236, 262, now, { r: 4 });
    },
    work({ now, s }) {
      plain(140, 0.4); jeru(-130, 150, 0.4, now, { homes: 0.3, temple: 0 }); const t = ramp(s, 0.2, 6.6); footing(200, 206, 1.02, 0.08 + 0.34 * t); const x = lerp(-60, 96, t); // 木橇拖着大石头，绳子拉直；利未人站成一排看着
      path([[x - 34, 262], [x + 36, 262], [x + 44, 254], [x - 36, 254]]); g.closePath(); fill('#7a5636'); ink(WOOD, 1, 1.2); quad([[x - 31, 254], [x - 29, 233], [x - 20, 226], [x + 22, 224], [x + 30, 231], [x + 31, 254]], '#59648a', '255,236,196', 1, 1.4); quad([[x - 29, 233], [x - 20, 226], [x + 22, 224], [x + 30, 231]], '#737ea4', '255,236,196', 0.8, 1); for (let n = 0; n < 9; n++) seg(x - 24 + n * 6, 238 + (n % 3) * 5, x - 21 + n * 6, 242 + (n % 3) * 5, '255,236,196', 0.6, 1); for (const v of [0, 1]) { seg(x + 42, 257 + v * 3, x + 150, 252 + v * 12, '236,214,170', 1, 1.2); for (let n = 0; n < 7; n++) one(x + 60 + n * 15, 250 + v * 16 + (n % 2) * 2, LAMP, 4.2); } for (let n = 0; n < 5; n++) log(300 + n * 4, 250 + n * 6, 110, 7); for (let n = 0; n < 10; n++) one(110 + n * 20, 154 + (n % 2) * 4, PRIEST, 4.6, ramp(s, 0.3 + n * 0.15, 1.2 + n * 0.15)); one(90, 158, JESHUA, 7.4);
    },
    found({ now, s }) {
      ground3(now, 0.42 + 0.58 * ramp(s, 0.2, 4.6), ramp(s, 4, 6.6) * 0.8); const u = ramp(s, 1.6, 3.6); for (let n = 0; n < 5; n++) { const x = 30 + n * 25, y = 246 + (n % 2) * 12; trumpet(x + 6, y - 10, 0.62, -0.62); one(x, y, PRIEST, 5.4); spray(x + 34, y - 32, now, { dir: -0.7, wide: 0.9, far: 46, n: 8, a: u, seed: n * 9 }); } for (let n = 0; n < 3; n++) { const x = 258 + n * 46, y = 250 + (n % 2) * 12, o = Math.abs(Math.sin(now * 3 + n)); cymbals(x + 11, y - 21, 1.05, o * u + 0.1); one(x - 2, y + 4, '236,226,190', 5.2); spray(x + 11, y - 20, now, { wide: 2.4, far: 34, n: 6, a: u, seed: n * 13 + 70 }); }
      folk(46, -200, 600, 152, 160, now, { r: 3 });
    },
    song({ now, s }) {
      ground3(now, 1, 0.6); const q = (now * 0.42) % 2, A = Math.sin(Math.PI * cl(q)), B = Math.sin(Math.PI * cl(q - 1)); // 两边对唱：一边亮起来，另一边接上
      for (const [e, a] of [[-1, A], [1, B]]) { haze(200 + e * 116, 250, 96, 50, 0.9 * a, WARM); for (let n = 0; n < 24; n++) { const x = 200 + e * (54 + (n % 8) * 17 + (Math.floor(n / 8) % 2) * 8), y = 238 + Math.floor(n / 8) * 16; one(x, y - a * 3, e < 0 ? PRIEST : '226,226,255', 3.8 + a * 1.2, 0.6 + 0.4 * a); } for (let n = 0; n < 30; n++) { const t = cl((e < 0 ? q : q - 1) * 1.05 - rnd(n) * 0.2), w = Math.sin(Math.PI * t); if (t > 0 && t < 1) { ell(200 + e * lerp(110 + (rnd(n + 9) - 0.5) * 120, -70 + (rnd(n + 50) - 0.5) * 60, t), 232 - w * (70 + rnd(n + 70) * 50), 1.9, 1.9); fill(`rgba(${e < 0 ? '255,232,176' : '206,216,255'},${w})`); } } } grace(200, 160, 0.5 * ramp(s, 1, 4), now, 70);
    },
    joy({ now, s }) {
      ground3(now, 1, 1); const t = ramp(s, 0.4, 3); haze(200, 200, 300, 130, 0.7 * t); for (let n = 0; n < 120; n++) { const u = (n * 0.618034) % 1, x = -160 + u * 720, y = 226 + rnd(n) * 56, j = Math.max(0, Math.sin(now * 5 + n * 1.7)) * 7 * t; one(x, y - j, n % 6 === 0 ? PRIEST : LAMP, 3.2 + t * 0.8); } for (let n = 0; n < 110; n++) { const q = (now * 0.4 + rnd(n)) % 1, x = -160 + rnd(n + 200) * 720; ell(x + Math.sin(q * 6 + n) * 5, lerp(236, 236 - 200 * (0.5 + rnd(n + 300) * 0.5), q), 1.9, 2.8); fill(`rgba(255,220,140,${t * Math.sin(Math.PI * q)})`); } one(176, 214, ZERUB, 7.4); one(224, 214, JESHUA, 7.4); // 欢呼：金色的火星一片往上
    },
    weep({ now, s }) {
      plain(150); footing(200, 206, 1.02, 1, 0.3); first(200, 192, 1.2, 0.85 * ramp(s, 0.6, 4)); // 年老的人眼里，根基上还站着从前那座殿
      for (let n = 0; n < 11; n++) { const [x, y] = [68 + n * 26 + (rnd(n) - 0.5) * 8, 246 + (n % 3) * 11]; one(x, y, OLD, 6, 0.95); for (let m = 0; m < 4; m++) { const q = (now * 0.5 + m * 0.25 + n * 0.17) % 1; ell(x + (m % 2 ? 5 : -5), lerp(y + 5, y + 32, q * q), 1.5, 2.4); fill(`rgba(170,206,255,${ramp(s, 2, 4) * Math.sin(Math.PI * Math.min(1, q + 0.12))})`); } } for (const e of [-1, 1]) folk(22, 200 + e * 180, 200 + e * 560, 232, 280, now, { a: 0.55, r: 3.2, s: e > 0 ? 0 : 90 });
    },
    both({ now, s }) {
      plain(196); const t = ramp(s, 0.2, 6); shape([[L, 212], [-120, 196, 40, 176], [200, 150, 360, 176], [520, 196, R, 212], [R, 400], [L, 400]]); g.closePath(); fill('#1c2645'); ink(STONE, 0.6, 1.2); footing(200, 186, 0.52, 1, 0.9); for (let n = 0; n < 70; n++) { const q = n * 2.39996, r = Math.sqrt((n + 1) / 70), x = 200 + Math.cos(q) * r * 120, y = 212 + Math.sin(q) * r * 20; one(x, y, n % 3 === 0 ? OLD : LAMP, 3); } // 金色往上，蓝色往下，搅成一团，一路传到远山
      for (let n = 0; n < 640; n++) { const up = n % 2, a = rnd(n * 2) * TAU, far = (90 + rnd(n * 2 + 1) * 330) * t, ph = (now * 0.16 + rnd(n + 400)) % 1, r = Math.sqrt(rnd(n + 700)) * far, x = 200 + Math.cos(a) * r * 1.25, y0 = 168 - Math.abs(Math.sin(a)) * r * 0.55, y = y0 + (up ? -1 : 1) * (ph - 0.5) * 44; if (y > 200) continue; ell(x, y, up ? 2.1 : 1.7, up ? 2.1 : 3.2); fill(`rgba(${up ? '255,216,130' : '150,196,255'},${Math.sin(Math.PI * ph) * cl(1.15 - r / 460)})`); }
      for (const [x, y] of [[-20, 262], [70, 274], [330, 274], [420, 260], [-150, 266], [540, 268]]) { house(x, y, 34, 22, 1); house(x + 28, y + 2, 26, 18, 1); } for (const [x, y] of [[104, 270], [300, 268], [22, 262]]) one(x, y, '230,206,190', 4.4);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
