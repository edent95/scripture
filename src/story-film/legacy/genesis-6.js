// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 6 章故事版的画面：人多起来、变坏，上帝后悔；挪亚照吩咐造方舟。洪水在这一章只是上帝说的话，还没有来。
// 光的说法（全书一致，见 genesis-kit.js）：上帝 = 没有轮廓的金光；人 = 金色光点，挪亚大一点、带光圈；变坏了的人 = 红光；
// 「上帝的儿子们」经文没说是谁，画成淡紫的光点，从地面上走过来（不画成从天上下来）；动物用蓝白线。
// 方舟照经文画：一只长方的箱子，没有船头、桨和舵；长宽高 300 : 50 : 30；透光的口在最上面一条，门在侧面，里面三层。没写下雨，所以没有雨。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FRUIT, RED, props } from '../genesis-kit.js';

export const BEATS = [
  { at: '开始多起来', set: 'many', dur: 6, p: { n: 1 } },
  { at: '从中随意挑选', set: 'many', dur: 6.5, p: { n: 1, take: 1 } },
  { at: '我的灵不会永远', set: 'breath', dur: 7.5, p: {} },
  { at: '拿非林人', set: 'giants', dur: 6, p: { on: 1 } },
  { at: '罪恶很大', set: 'evil', dur: 6.5, p: { bad: 1 } },
  { at: '每一个念头', set: 'heart', dur: 7.5, p: {} },
  { at: '心里难过', set: 'grief', dur: 6.5, p: { dim: 1 } },
  { at: '从地面上抹掉', set: 'wipe', dur: 7.5, p: {} },
  { at: '只有挪亚', set: 'favor', dur: 6, p: { on: 1 } },
  { at: '和上帝同行', set: 'walk', dur: 7, p: { go: 1 } },
  { at: '三个儿子', set: 'walk', dur: 5, p: { go: 1, sons: 1, zoom: 1.9, zx: 155, zy: 206 } },
  { at: '大地在上帝面前败坏了', set: 'ruin', dur: 6, p: { on: 1 } },
  { at: '所走的路', set: 'ways', dur: 7.5, p: {} },
  { at: '结局已经到了我面前', set: 'speak', dur: 6.5, p: { on: 1 } },
  { at: '歌斐木是一种木料', set: 'yard', dur: 6.5, p: { frame: 1 } },
  { at: '一间一间的隔舱', set: 'yard', dur: 6, p: { frame: 1, rooms: 1 } },
  { at: '涂上沥青', set: 'yard', dur: 7, p: { frame: 1, rooms: 1, pitch: 1 } },
  { at: '长三百肘', set: 'size', dur: 8, p: {} },
  { at: '透光的口', set: 'ark', dur: 6.5, p: { open: 1 } },
  { at: '下、中、上三层', set: 'ark', dur: 6.5, p: { open: 1, decks: 1 } },
  { at: '洪水漫到地上', set: 'flood', dur: 7.5, p: { rise: 1 } },
  { at: '立我的约', set: 'pact', dur: 6.5, p: { on: 1 } },
  { at: '你的儿媳妇', set: 'door', dur: 6.5, p: { fam: 1 } },
  { at: '每样要带两个', set: 'door', dur: 6.5, p: { fam: 1, pairs: 1 } },
  { at: '各照各的种类', set: 'door', dur: 7, p: { fam: 1, pairs: 1, kinds: 1 } },
  { at: '可以吃的食物', set: 'door', dur: 6.5, p: { fam: 1, pairs: 1, kinds: 1, food: 1 } },
  { at: '都照样做了', set: 'done', dur: 7, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  many: { n: 0.12, take: 0 }, breath: { x: 0 }, giants: { on: 0 }, evil: { bad: 0.06 }, heart: { x: 0 }, grief: { dim: 0 }, wipe: { x: 0 }, favor: { on: 0 },
  walk: { go: 0, sons: 0, ...FULL }, ruin: { on: 0 }, ways: { x: 0 }, speak: { on: 0 }, yard: { frame: 0, rooms: 0, pitch: 0 }, size: { x: 0 }, ark: { open: 0, decks: 0 },
  flood: { rise: 0 }, pact: { on: 0 }, door: { fam: 0, pairs: 0, kinds: 0, food: 0 }, done: { on: 0 },
};

const SONS = '206,190,236', WOODC = '214,170,110';
// 地上的人：固定的种子撒开；d 决定先后（中间的先出现）
const FOLK = (() => { const q = seeded(613), out = []; for (let n = 0; n < 6000 && out.length < 120; n++) { const u = q(), x = L + q() * (R - L); if (out.some((o) => Math.hypot(o.x - x, (o.u - u) * 150) < 24)) continue; out.push({ x, u, t: q() * 9, girl: q() < 0.5, d: Math.min(1, Math.hypot(x - 200, (u - 0.45) * 150) / 250) * 0.8 + q() * 0.2 }); } return out; })();
const ROW = (() => { const q = seeded(907), out = []; for (let x = L + 12; x < R; x += 22 + q() * 16) out.push({ x, y: q() * 22, t: q() * 9, r: 2.2 + q() * 1.4 }); return out; })();
const FIGHTS = (() => { const q = seeded(331), out = []; for (let n = 0; n < 4000 && out.length < 30; n++) { const x = L + q() * (R - L), u = q(); if (out.some((o) => Math.hypot(o.x - x, (o.u - u) * 130) < 62)) continue; out.push({ x, u, t: q() * 9, d: Math.min(1, Math.hypot(x - 200, (u - 0.5) * 130) / 260) }); } return out; })();
const CRACKS = (() => { const q = seeded(58), out = []; for (let n = 0; n < 22; n++) { let x = L + q() * (R - L), y = 156 + q() * 120; const pts = [[x, y]]; for (let m = 0; m < 6; m++) { x += 9 + q() * 13; y += (q() - 0.5) * 15; pts.push([x, y]); } out.push(pts); } return out; })();
// 各走各的路：[起先的高低, 弯法, 弯多大, 谁]
const WAYS = [[112, 5.7, 26, 'deer'], [144, 5.6, 34, 'man'], [176, 3.82, 30, 'ox'], [208, 0.82, 32, 'lizard'], [238, 2.48, 24, 'sheep']];
const wayAt = ([y0, ph, A], q) => { const x = lerp(-440, 306, q), w = Math.max(0, (x - 36) / 270); return [x + 20 * Math.sin(w * 13 + ph) * w, y0 + A * Math.sin(w * 10 + ph) * Math.min(1, w * 1.6), w]; };
// 方舟的透视：近处是窄的一头（宽 50 肘），长的一面往右后方退
const AX = 36, AW = 110, AY = 216, AH = 66, VP = [462, 118];
const P = (t, u, w) => { const q = 1 - 1 / (1 + 2.2 * t); return [lerp(AX + AW * u, VP[0], q), lerp(AY - AH * w, VP[1], q)]; };
const TREES = [[-330, 196, 1.5], [-236, 222, 1.9], [-128, 192, 1.5], [-40, 210, 1.7], [428, 186, 1.3], [496, 224, 1.9], [584, 194, 1.5], [704, 214, 1.8]];

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, bale, ell, fill, hills, ink, jar, light, palm, path, ring, seg, sky, voice, water } = K;
  const { air, beetle, bird, deer, garden, ground, haze, lion, lizard, ox, person, plant, sheep, snake, stork, sun } = props(K);
  const veil = (c, a) => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(L - 300, -500, R - L + 600, 1300); };
  const see = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const quad = (pts, c) => { path(pts); g.closePath(); if (c) fill(c); };
  const line = (a, b, c, al, w) => seg(a[0], a[1], b[0], b[1], c, al, w);
  /** 上帝：没有样子、没有圆面的一团金光 */
  const glory = (x, y, k, now, r = 100) => { if (k <= 0.01) return; haze(x, y, r * 2.7, r * 1.3, 1.5 * k); haze(x, y, r * 0.9, r * 0.6, 1.5 * k, '255,240,204'); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = r * 0.34 + 4 * Math.sin(now + n * 1.7), b = r * (n % 2 ? 0.78 : 1.04) + 4 * Math.sin(now * 0.8 + n); seg(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, x + Math.cos(a) * b, y + Math.sin(a) * b * 0.8, '255,232,176', 0.5 * k, 0.9); } };
  /** 地上的人：n 来了几成，bad 变坏了几成（金变红） */
  /** 发狠的念头：红光上面冒两缕暗红的烟（不画尖刺） */
  const rage = (x, y, k) => { if (k <= 0.02) return; for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q <= 1.01; q += 0.1) g.lineTo(x + e * (2 + q * 3) + Math.sin(q * 6 + e + x) * 2, y - 5 - q * 13 * k); ink('176,58,46', 0.8 * k, 1.5); } };
  const crowd = (y0, H, n, bad, now, skip) => { for (const o of FOLK) { const k = cl((n * 1.3 - o.d) * 4); if (k <= 0.01 || skip?.(o)) continue; const x = o.x, y = y0 + 12 + o.u * H, r = (2.1 + o.u * 2.2) * k, b = cl((bad * 1.4 - o.d) * 3.5); light(x, y, r, GOLD, k * (1 - b)); light(x, y, r, RED, k * b * 0.95); if (b > 0.9 && o.t > 6.4) rage(x, y, 0.7); } };
  const stump = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-7, -9, 14, 9); fill('#3a2d1e'); ink(WOODC, 0.9, 1); ell(0, -9, 7, 2.6); fill('#6a5234'); ink(WOODC, 1, 1); ell(0, -9, 3.6, 1.3); ink(WOODC, 0.6, 0.6); });
  const log = (x, y, len, k = 1) => at(x, y, -0.1, () => { g.beginPath(); g.rect(0, -5 * k, len, 10 * k); fill('#4a3826'); ink(WOODC, 0.95, 1); seg(5, -1.5 * k, len - 4, -1.5 * k, WOODC, 0.35, 0.6); seg(5, 2 * k, len - 9, 2 * k, WOODC, 0.25, 0.6); ell(0, 0, 3.2 * k, 5 * k); fill('#6a5234'); ink(WOODC, 1, 1); ell(0, 0, 1.4 * k, 2.3 * k); ink(WOODC, 0.6, 0.6); });
  /** 两边的树；cut 砍过了的只剩树桩 */
  const grove = (now, cut = 0) => TREES.forEach(([x, y, k], n) => { if (cut && n % 2) { stump(x, y, k * 1.1); stump(x + 26 * k, y + 8, k * 0.8); } else plant('round', x, y, k, now, n); });
  const basket = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b] of [[-8, -3], [0, -6], [8, -3], [-4, -1], [5, -1]]) { ell(a, b, 4, 4); fill(`rgb(${FRUIT})`); ink('255,226,190', 0.8, 0.6); } g.beginPath(); g.ellipse(0, 0, 15, 11, 0, 0, Math.PI); g.closePath(); fill('#4a3826'); ink(WOODC, 1, 1.1); for (const d of [3.5, 7]) { g.beginPath(); g.ellipse(0, 0, 15 - d * 0.5, 11 - d, 0, 0.1, Math.PI - 0.1); ink(WOODC, 0.45, 0.6); } });

  /** 方舟。frame 骨架，rooms 隔舱，skin 钉上木板，pitch 沥青涂到哪，open 透光的口，door 门，decks 剖开看三层 */
  const tevah = ({ frame = 1, rooms = 1, skin = 1, pitch = 1, open = 0, door = 0, decks = 0 }) => {
    const N = 12, side = [P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)], end = [P(0, 0, 1), P(0, 1, 1), P(0, 1, 0), P(0, 0, 0)], top = [P(0, 0, 1), P(0, 1, 1), P(1, 1, 1), P(1, 0, 1)];
    see(0.45 * cl(frame * 2), () => quad([P(0, -0.06, -0.02), P(0, 1.12, -0.08), P(1, 1.3, -0.12), P(1, 0, 0)], '#060a16'));
    if (skin < 0.99) {
      see(cl(frame * 4), () => { quad([P(0, 0, 0), P(0, 1, 0), P(1, 1, 0), P(1, 0, 0)], '#2c2418'); ink(WOODC, 0.95, 1.4); });
      for (let i = 0; i <= N; i++) { const t = i / N, k = ease(cl(frame * 2.6 - 0.4 - i * 0.1)); if (k <= 0) continue; for (const u of [0, 1]) line(P(t, u, 0), P(t, u, k), WOODC, u ? 0.95 : 0.6, u ? 1.6 : 1); if (k > 0.98) line(P(t, 0, 1), P(t, 1, 1), WOODC, 0.5, 0.8); }
      const rail = ease(cl(frame * 3 - 2)); if (rail > 0.01) for (const u of [0, 1]) line(P(0, u, 1), P(rail, u, 1), WOODC, 0.95, 1.5);
      if (rooms > 0.01) {
        for (let i = 0; i <= N; i++) { const t = i / N, r = ease(cl(rooms * 2.4 - i * 0.1)); if (r <= 0) continue; for (const w of [1 / 3, 2 / 3]) { const a = P(t, 0, w), b = P(t, 1, w); line(a, [lerp(a[0], b[0], r), lerp(a[1], b[1], r)], GOLD, 0.95, 1.3); } line(P(t, 0.5, 0), P(t, 0.5, r), GOLD, 0.85, 1.2); }
        { const r = ease(cl(rooms * 2)); for (const u of [0.25, 0.5, 0.75]) line(P(0, u, 0), P(0, u, r), '255,226,158', 1, 1.8); for (const w of [1 / 3, 2 / 3]) { const a = P(0, 0, w), b = P(0, 1, w); line(a, [lerp(a[0], b[0], r), a[1]], '255,226,158', 1, 1.8); } for (let c = 0; c < 12; c++) { const ua = (c % 4) / 4 + 0.03, wa = Math.floor(c / 4) / 3 + 0.04; quad([P(0, ua, wa + 0.26), P(0, ua + 0.19, wa + 0.26), P(0, ua + 0.19, wa), P(0, ua, wa)], `rgba(${GOLD},${0.22 * ease(cl(rooms * 3 - 1 - c * 0.12))})`); } }
        const far = ease(cl(rooms * 1.5)); for (const w of [1 / 3, 2 / 3]) for (const u of [0, 0.5, 1]) line(P(0, u, w), P(far, u, w), GOLD, u === 1 ? 0.9 : 0.5, u === 1 ? 1.2 : 0.8);
      }
    }
    if (skin > 0.01) see(skin, () => {
      quad(top, '#3a2d1e'); ink(WOODC, 0.9, 1.1); quad(side, '#4a3826'); ink(WOODC, 1, 1.4); quad(end, '#58432b'); ink(WOODC, 1, 1.5);
      for (let k = 1; k < 9; k++) { line(P(0, 1, k / 9), P(1, 1, k / 9), WOODC, 0.42, 0.7); line(P(0, 0, k / 9), P(0, 1, k / 9), WOODC, 0.45, 0.7); }
      for (let i = 1; i < N; i++) line(P(i / N, 1, 0), P(i / N, 1, 1), WOODC, 0.3, 0.6);
    });
    if (pitch > 0.01) {
      const tp = pitch, e = cl(pitch * 5);
      see(e, () => { quad(end, '#0b0f1a'); ink(GOLD, 0.95, 1.5); for (let k = 1; k < 9; k++) line(P(0, 0, k / 9), P(0, 1, k / 9), k % 3 ? PALE : LAMP, k % 3 ? 0.2 : 0.36, 0.7); });
      quad([P(0, 0, 1), P(0, 1, 1), P(tp, 1, 1), P(tp, 0, 1)], '#141b2e'); quad([P(0, 1, 1), P(tp, 1, 1), P(tp, 1, 0), P(0, 1, 0)], '#0b0f1a');
      for (let k = 1; k < 9; k++) line(P(0, 1, k / 9), P(tp, 1, k / 9), k % 3 ? PALE : LAMP, k % 3 ? 0.2 : 0.36, 0.7);
      for (let i = 1; i < N; i++) if (i / N < tp) line(P(i / N, 1, 0), P(i / N, 1, 1), PALE, 0.18, 0.6);
      path([P(0, 1, 0), P(tp, 1, 0)]); ink(GOLD, 0.95, 1.5); path([P(0, 0, 1), P(0, 1, 1), P(tp, 1, 1)]); ink(GOLD, 0.95, 1.5); path([P(0, 0, 1), P(tp, 0, 1)]); ink(GOLD, 0.7, 1);
      if (tp > 0.995) { path([P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)]); ink(GOLD, 0.95, 1.3); } else { line(P(tp, 1, -0.02), P(tp, 1, 1.02), LAMP, 0.95, 2.2); for (let k = 0; k < 5; k++) { const a = P(tp, 1, 0.1 + k * 0.2); seg(a[0], a[1], a[0] + 5, a[1] + 7, LAMP, 0.7, 1.1); } }
    }
    if (open > 0.01) { // 透光的口：贴着顶的一条
      const [hx, hy] = P(0.3, 1, 0.92); haze(hx, hy, 210, 30, 0.7 * open);
      for (let i = 0; i < N; i++) { const a = i / N + 0.014, b = (i + 1) / N - 0.014; quad([P(a, 1, 0.955), P(b, 1, 0.955), P(b, 1, 0.875), P(a, 1, 0.875)], `rgba(255,226,158,${0.95 * open})`); }
      for (let n = 0; n < 4; n++) { const a = 0.05 + n * 0.235, b = a + 0.2; quad([P(0, a, 0.955), P(0, b, 0.955), P(0, b, 0.875), P(0, a, 0.875)], `rgba(255,226,158,${0.95 * open})`); }
    }
    if (decks > 0.01) { // 剖开侧面：下、中、上三层，一层一层亮
      const a = 0.31, b = 0.97; see(cl(decks * 4), () => { quad([P(a, 1, 0.86), P(b, 1, 0.86), P(b, 1, 0.03), P(a, 1, 0.03)], '#1a2440'); ink(GOLD, 0.95, 1.2); quad([P(0, 0.05, 0.86), P(0, 0.95, 0.86), P(0, 0.95, 0.03), P(0, 0.05, 0.03)], '#1a2440'); ink(GOLD, 0.95, 1.2); });
      for (let lv = 0; lv < 3; lv++) { const k = ease(cl(decks * 3.2 - lv * 0.9 - 0.3)), w0 = 0.03 + lv * 0.2767, w1 = w0 + 0.2767; if (k <= 0) continue; for (let c = 0; c < 8; c++) { const ta = lerp(a, b, c / 8), tb = lerp(a, b, (c + 1) / 8); quad([P(ta, 1, w1 - 0.025), P(tb, 1, w1 - 0.025), P(tb, 1, w0 + 0.025), P(ta, 1, w0 + 0.025)], `rgba(${GOLD},${k * ((c + lv) % 2 ? 0.55 : 0.3)})`); ink(GOLD, 0.75 * k, 0.8); } for (let c = 0; c < 4; c++) { const ua = lerp(0.05, 0.95, c / 4) + 0.012, ub = lerp(0.05, 0.95, (c + 1) / 4) - 0.012; quad([P(0, ua, w1 - 0.03), P(0, ub, w1 - 0.03), P(0, ub, w0 + 0.03), P(0, ua, w0 + 0.03)], `rgba(${GOLD},${k * ((c + lv) % 2 ? 0.3 : 0.55)})`); ink(GOLD, 0.8 * k, 0.9); } line(P(0, 0.05, w0), P(0, 0.95, w0), '255,226,158', k, 2); line(P(a, 1, w0), P(b, 1, w0), '255,226,158', k, 1.8); }
    }
    if (door > 0.01) see(door, () => { // 门开在旁边，一块跳板搭到地上
      const a = 0.115, b = 0.2, h = 0.44, A = P(a, 1, 0), B = P(b, 1, 0);
      quad([A, B, [B[0] + 30, B[1] + 27], [A[0] + 16, A[1] + 30]], '#4a3826'); ink(WOODC, 1, 1.2); for (let n = 1; n < 6; n++) { const q = n / 6; seg(lerp(A[0], A[0] + 16, q), lerp(A[1], A[1] + 30, q), lerp(B[0], B[0] + 30, q), lerp(B[1], B[1] + 27, q), WOODC, 0.6, 0.8); }
      quad([P(a, 1, h), P(b, 1, h), B, A], '#05070e'); ink(GOLD, 1, 1.6); quad([P(a + 0.012, 1, h - 0.05), P(b - 0.012, 1, h - 0.05), P(b - 0.012, 1, 0.02), P(a + 0.012, 1, 0.02)], `rgba(${GOLD},0.42)`);
    });
  };

  return {
    many({ now, p }) {
      air(0.4, 180); hills(132, L, R, 0.8); ground(132, '#1c2942'); garden(132, 150, 1, now, (x, u) => FOLK.some((o) => Math.hypot(o.x - x, (o.u - u ** 1.2) * 150) < 13), 0.5);
      crowd(132, 140, p.n, 0, now);
      // 淡紫的光点从旁边走到挑中的女儿身边，两点并在一起
      if (p.take > 0.01) for (const o of FOLK) { if (!o.girl || o.t > 5.2 || o.u > 0.76) continue; const e = o.t < 2.3 ? -1 : 1, k = ease(cl(p.take * 1.7 - o.d * 0.7)), y = 132 + 12 + o.u * 140, r = 2.3 + o.u * 2.4, x = o.x + e * lerp(74, r * 2 + 2.5, k); if (k <= 0.01) continue; light(x, y, r * 1.35, SONS, cl(k * 3)); ring(x, y, r * 2.1, SONS, 0.7 * cl(k * 3), 0.9); if (k > 0.85) { ell(o.x + e * (r + 1.2), y, r * 4, r * 2.6); ink(SONS, (k - 0.85) * 6, 1.3); } }
    },
    breath({ s, now }) {
      // 一个人，下面石板上 120 道刻痕一道道数完；里面的气息（灵）往上离开，光只剩一圈
      air(0.12, 250); hills(246, L, R, 0.6); ground(246, '#141d38'); for (const o of ROW) if (Math.abs(o.x - 200) > 104) light(o.x, 256 + o.y, o.r, GOLD, 0.7);
      const k = ramp(s, 0.5, 4.5), up = ramp(s, 4.3, 7), cx = 200, cy = 140, N = 120; haze(cx, cy, 130, 120, 0.45);
      // 一年一道刻痕，十道一组，刻在下面两块长石板上
      for (const e of [0, 1]) { const y0 = 212 + e * 20; g.beginPath(); g.rect(46, y0 - 8, 308, 17); fill('#20284a'); ink(PALE, 0.5, 1); for (let n = 0; n < 60; n++) { const m = e * 60 + n, on = m < k * N, x = 58 + n * 4.6 + Math.floor(n / 10) * 3.4; seg(x, y0 - 4.6, x + 0.6, y0 + 5, on ? GOLD : PALE, on ? 0.95 : 0.24, on ? 1.5 : 0.8); } }
      const by = cy - up * 118;
      if (up > 0.02) for (let m = 1; m < 12; m++) { const q = m / 12; if (q < up) { ell(cx + Math.sin(q * 9 + now) * 3, cy - q * 124, 1.2, 1.2); fill(`rgba(255,226,158,${0.5 * (1 - (up - q))})`); } }
      for (let n = 0; n < 8; n++) { const rx = 9 + n * 5, ry = 4 + n * 2, t0 = now * (1.1 - n * 0.04) + n * 2.45, pts = []; for (let q = 0; q <= 1.001; q += 0.05) { const t = t0 + q * 3.6; pts.push([cx + Math.cos(t) * rx, by - n * 0.8 + Math.sin(t) * ry]); } path(pts); ink(n % 3 ? '255,226,158' : LAMP, 0.9 - n * 0.06, n % 2 ? 0.9 : 1.5); }
      light(cx, cy, 8, GOLD, 1 - 0.86 * up); ring(cx, cy, 8, GOLD, 0.95, 1.3); if (up > 0.5) ring(cx, cy, 13, GOLD, (up - 0.5) * 0.9, 0.8);
    },
    giants({ now, p }) {
      // 普通人是小光点；拿非林人高出一大截，名声一圈圈传出去
      air(0.32, 200); hills(176, L, R, 0.8); ground(176, '#1c2942'); garden(176, 110, 1, now, (x, u) => u > 0.12, 0.5);
      const big = [[92, 232, 10.5], [204, 226, 14], [312, 234, 11], [-150, 232, 11.5], [-320, 236, 10], [520, 232, 12], [680, 236, 10]], k = ease(p.on);
      for (const o of ROW) if (!big.some(([x]) => Math.abs(x - o.x) < 26)) light(o.x, 232 + o.y, o.r + 0.6, GOLD, 0.95);
      for (const [x, y, r] of big) { const q = lerp(3, r, k), cy = y - q; haze(x, cy, q * 5.5, q * 5.5, 0.8 * k); for (let n = 0; n < 3; n++) { const t = (now * 0.22 + n / 3) % 1; ring(x, cy, q * 1.7 + t * q * 3, GOLD, 0.65 * (1 - t) * k, 1.1); } light(x, cy, q, GOLD, 1); ring(x, cy, q * 1.45, GOLD, 0.8 * k, 1.2); }
    },
    evil({ now, p }) {
      air(0.3, 180); hills(132, L, R, 0.8); ground(132, '#1c2338'); garden(132, 150, 1, now, null, lerp(0.5, 0.3, p.bad)); veil('86,18,14', 0.2 * p.bad); haze(200, 216, 380 * p.bad, 120 * p.bad, 0.5 * p.bad, RED);
      crowd(132, 140, 1, p.bad, now);
    },
    heart({ s, now }) {
      // 一个人心里：念头一个接一个冒出来，个个是红的；太阳从这头走到那头（整天）
      air(0.16, 250); const day = ramp(s, 0.3, 6.8) * 0.93, a = Math.PI * (1 - day), sx = 200 + Math.cos(a) * 160, sy = 240 - Math.sin(a) * 214;
      for (let n = 0; n <= 24; n++) { const t = Math.PI * (1 - n / 24); ell(200 + Math.cos(t) * 160, 240 - Math.sin(t) * 214, 1.5, 1.5); fill(`rgba(${n / 24 <= day ? '255,226,158' : PALE},${n / 24 <= day ? 0.85 : 0.3})`); }
      sun(sx, sy, 14, now, 1); hills(240, L, R, 0.7); ground(240, '#141d38'); for (const o of ROW) if (Math.abs(o.x - 200) > 130) light(o.x, 252 + o.y, o.r, RED, 0.7);
      const cx = 200, cy = 204; haze(cx, cy, 96, 80, 0.55, RED);
      for (let n = 0; n < 9; n++) { const k = ramp(s, 0.3 + n * 0.62, 1.6 + n * 0.62); if (k <= 0) continue; const an = Math.PI * (1.08 + 0.84 * (((n * 4) % 9) / 8)), len = n % 2 ? 104 : 62, ex = cx + Math.cos(an) * len, ey = cy + Math.sin(an) * len * 0.92, pts = [];
        for (let q = 0; q <= k + 0.001; q += 0.06) pts.push([lerp(cx, ex, q) + Math.sin(q * Math.PI) * Math.cos(an + 1.57) * 12, lerp(cy, ey, q) + Math.sin(q * Math.PI) * Math.sin(an + 1.57) * 12]); if (pts.length > 1) { path(pts); ink(RED, 0.55, 1); const [hx, hy] = pts.at(-1); if (k < 0.7) light(hx, hy, 2.6, GOLD, 1); }
        if (k > 0.7) { const c = (k - 0.7) / 0.3; light(ex, ey, 4.2, RED, c); rage(ex, ey, c); } }
      light(cx, cy, 9, GOLD, 1); ring(cx, cy, 14, RED, 0.9, 1.4); ring(cx, cy, 19 + Math.sin(now * 1.6), RED, 0.5, 1);
    },
    grief({ now, p }) {
      // 上面的金光暗下来，一道道光往下垂；地上一片红
      const d = p.dim, x = 200, y = 92; air(0.14, 230);
      haze(x, y, lerp(270, 170, d), lerp(130, 96, d), lerp(1.5, 0.8, d)); haze(x, y, 90, 60, lerp(1.5, 0.85, d), '255,240,204');
      for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = 34 + 4 * Math.sin(now + n * 1.7), b = lerp(n % 2 ? 78 : 104, n % 2 ? 60 : 84, d) + 4 * Math.sin(now * 0.8 + n), x0 = x + Math.cos(a) * q, y0 = y + Math.sin(a) * q * 0.8, x1 = x + Math.cos(a) * b, y1 = y + Math.sin(a) * b * 0.8, sag = d * (16 + 46 * Math.abs(Math.cos(a))); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y1, x1 - Math.cos(a) * 8 * d, y1 + sag); ink('255,232,176', lerp(0.5, 0.42, d), 0.9); }
      hills(222, L, R, 0.7); ground(222, '#1a2036'); veil('86,18,14', 0.1); for (const o of ROW) { light(o.x, 234 + o.y, o.r, RED, 0.9); if (o.t > 7) rage(o.x, 234 + o.y, 0.6); }
    },
    wipe({ s, now }) {
      // 照他说的次序：人、牲畜、爬行的动物、飞鸟，一样一样被抹淡
      air(0.3, 190); hills(170, L, R, 0.8); ground(170, '#1c2942');
      const gone = (n) => ramp(s, 0.9 + n * 1.3, 2.3 + n * 1.3), keep = (n) => 1 - 0.74 * gone(n);
      const smear = (x, y, w, h, n) => { const k = gone(n); if (k <= 0.01) return; for (let m = 0; m < 6; m++) { const yy = y - h + (m * h * 2) / 5, e = cl(k * 1.5 - m * 0.08); seg(x - w, yy, x - w + 2 * w * e, yy + 2, PALE, 0.34, 2.4); } };
      for (const [x, y, r] of [[84, 226, 6.5], [108, 236, 5.4], [-120, 232, 6], [-260, 228, 5.6], [640, 230, 6]]) { light(x, y, r, GOLD, 1 - 0.9 * gone(0)); ring(x, y, r, GOLD, 0.25 + 0.6 * gone(0), 1); }
      smear(96, 231, 36, 18, 0);
      see(keep(1), () => { ox(192, 250, 0.74, 0.8); sheep(244, 254, 0.86, 0); ox(500, 250, 0.74, 0.8); sheep(-180, 256, 0.9, 0); }); smear(214, 232, 62, 26, 1);
      see(keep(2), () => { lizard(322, 242, 0.62, now); beetle(302, 266, 0.7, now, 0.1); lizard(-60, 262, 0.7, now); beetle(580, 262, 0.8, now); }); snake(318, 352, 272, now, keep(2)); smear(330, 256, 48, 22, 2);
      see(keep(3), () => { bird(128, 92, 1.15, now * 5); bird(294, 84, 1.2, now * 5 + 2); stork(212, 128, 0.95, now * 2.4); bird(-90, 100, 1.1, now * 5 + 1); bird(500, 96, 1.1, now * 5 + 3); stork(-250, 120, 1, now * 2.4 + 2); stork(650, 126, 1, now * 2.4 + 1); }); smear(210, 104, 128, 34, 3);
    },
    favor({ now, p }) {
      // 一片红里只有一点金；上面的光照着他
      const k = p.on, x = 200, y = 214; air(0.22, 180); hills(132, L, R, 0.8); ground(132, '#1c2338'); garden(132, 150, 1, now, null, 0.3); veil('86,18,14', 0.2);
      crowd(132, 140, 1, 1, now, (o) => Math.hypot(o.x - x, 132 + 12 + o.u * 140 - y) < 30);
      glory(x, 34, k, now, 84);
      haze(x, y, 64, 46, k); person(x, y, now, 1, 5.6, k);
    },
    walk({ now, p }) {
      // 一条路，挪亚的光和那团没有样子的光并排走；后来身边多了三个小光点
      zoomIn(p);
      const road = (x) => 212 - 12 * Math.sin((x - 60) * 0.011), x = lerp(-70, 178, p.go), y = road(x) - 3, gx = x + 44, gy = road(gx) - 22;
      air(0.5, 190); hills(150, L, R, 0.8); ground(150, '#22304a'); garden(150, 120, 1, now, (px, u) => Math.abs(153 + 120 * u ** 1.2 - road(px)) < 20, 0.7);
      for (const d of [-9, 10]) { const pts = []; for (let px = L; px <= R; px += 12) pts.push([px, road(px) + d]); path(pts); ink(PALE, 0.34, 0.8); }
      for (let px = L; px < x - 8; px += 13) { ell(px, road(px) + 1 + Math.sin(px) * 2, 1.6, 1); fill(`rgba(${GOLD},0.6)`); ell(px + 44, road(px + 44) - 8, 4.5, 2.2); fill('rgba(255,232,176,0.16)'); }
      haze(gx, gy, 50, 62, 1.4); haze(gx, gy, 22, 28, 1.3, '255,240,204'); for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU, q = 12 + 2 * Math.sin(now + n * 1.7), b = (n % 2 ? 24 : 33) + 2 * Math.sin(now * 0.8 + n); seg(gx + Math.cos(a) * q, gy + Math.sin(a) * q * 1.2, gx + Math.cos(a) * b, gy + Math.sin(a) * b * 1.2, '255,232,176', 0.5, 0.9); }
      [[-36, 12], [-62, -6], [-90, 11]].forEach(([dx, dy], n) => { const k = ease(cl(p.sons * 2.4 - n * 0.6)); if (k > 0.01) { haze(x + dx, road(x + dx) + dy, 26 * k, 20 * k, 0.8); light(x + dx, road(x + dx) + dy, 4.8 * k, GOLD, k); ring(x + dx, road(x + dx) + dy, 9.5, GOLD, 0.75 * k, 1); } });
      person(x, y, now, 1, 5.8);
      g.restore();
    },
    ruin({ now, p }) {
      // 地裂开、草木暗下去；红光一对一对撞在一起
      air(0.2, 180); hills(140, L, R, 0.8); ground(140, '#1e2034'); garden(140, 140, 1, now, null, lerp(0.6, 0.26, p.on)); veil('86,18,14', 0.24 * p.on);
      CRACKS.forEach((pts, n) => { const k = cl(p.on * 2 - (n % 5) * 0.2); if (k > 0.01) { path(pts.slice(0, 2 + Math.round(k * 5))); ink('150,60,52', 0.85, 1.3); } });
      for (const o of FIGHTS) { const k = cl((p.on * 1.5 - o.d) * 4); if (k <= 0.01) continue; const y = 164 + o.u * 116, r = 3 + o.u * 2.6, hit = Math.abs(Math.sin(now * 1.5 + o.t)), d = r * 0.6 + 15 * hit, an = o.t * 0.7, dx = Math.cos(an) * d, dy = Math.sin(an) * d * 0.6; seg(o.x - dx * 2, y - dy * 2, o.x - dx, y - dy, RED, 0.5 * k, 0.9); seg(o.x + dx * 2, y + dy * 2, o.x + dx, y + dy, RED, 0.5 * k, 0.9); light(o.x - dx, y - dy, r * 1.25, RED, k); light(o.x + dx, y + dy, r * 0.8, '255,170,120', k); rage(o.x, y, k * (1 - 0.6 * hit)); }
    },
    ways({ s, now }) {
      // 人和动物各走各的路：起先是直的，走着走着都歪了、缠在一起
      air(0.3, 110); hills(92, L, R, 0.7); ground(92, '#1f2a40'); const k = lerp(0.64, 1, ramp(s, 0.2, 6.2));
      const head = (kind, x, y) => { if (kind === 'man') { light(x, y, 5, GOLD, 1); ring(x, y, 8.5, RED, 0.8, 1.1); } else if (kind === 'deer') deer(x, y + 4, 0.46, now * 3 * (k < 1)); else if (kind === 'ox') ox(x, y + 5, 0.38, now * 3 * (k < 1)); else if (kind === 'sheep') sheep(x, y + 5, 0.66, now * 3 * (k < 1)); else lizard(x + 14, y - 15, 0.46, now); };
      for (const mirror of [0, 1]) { g.save(); if (mirror) { g.translate(830, 0); g.scale(-1, 1); } WAYS.forEach((w, n) => { for (let q = 0.02; q < k; q += 0.0085) { const [x, y, bend] = wayAt(w, q), c = cl(bend * 3.2); ell(x, y, 1.6, 1.2); fill(`rgba(${Math.round(lerp(231, 226, c))},${Math.round(lerp(191, 104, c))},${Math.round(lerp(106, 84, c))},0.9)`); } }); WAYS.forEach((w) => { const [x, y] = wayAt(w, k); head(w[3], x, y); }); g.restore(); }
    },
    speak({ now, p }) {
      // 声音从上面落到挪亚这里；远处那一排红光暗下去，只剩一圈
      const k = p.on; air(0.16, 220); glory(200, 44, 1, now, 84); hills(206, L, R, 0.7); ground(206, '#1a2036');
      for (const o of ROW) { const far = Math.abs(o.x - 200) > 34; if (!far) continue; light(o.x, 216 + o.y * 0.6, o.r + 1.2, RED, lerp(1, 0.08, k)); if (k < 0.5 && o.t > 5) rage(o.x, 216 + o.y * 0.6, 0.8 * (1 - k * 2)); ring(o.x, 216 + o.y * 0.6, o.r + 0.4, RED, 0.75 * k, 0.9); }
      { const q = g.createLinearGradient(0, 196, 0, 250); q.addColorStop(0, `rgba(5,8,19,0)`); q.addColorStop(1, `rgba(5,8,19,${0.7 * k})`); g.fillStyle = q; g.fillRect(L - 300, 196, R - L + 600, 400); }
      voice(200, 196, k); haze(200, 238, 70, 40, 0.9); person(200, 240, now, 1, 6);
    },
    yard({ now, p }) {
      // 砍下来的木头，先搭骨架，再隔出一间一间，最后钉上板、里外涂黑
      air(0.55, 170); hills(150, L, R, 0.8); ground(150, '#263248'); grove(now, 1);
      tevah({ frame: p.frame, rooms: p.rooms, skin: ease(cl(p.pitch * 3.2)), pitch: cl(p.pitch * 1.55 - 0.5) });
      log(250, 252, 74); log(266, 242, 70); log(258, 232, 62, 0.9); log(30, 250, 56, 0.9); stump(360, 240, 1.2); stump(12, 232, 1); log(-180, 250, 70); log(520, 254, 76); log(534, 244, 66);
      if (p.pitch > 0.02) { jar(206, 252, 24, 0.95); ell(206, 229, 3.6, 1.2); fill('#05070e'); } // 装沥青的罐子
      person(166, 242, now, 1, 5.4);
    },
    size({ s, now }) {
      // 量一量：一格是十肘。长 30 格、宽 5 格、高 3 格；旁边一棵椰枣树、一个人，比一比
      air(0.3, 150); hills(118, L, R, 0.7); ground(118, '#1e2a44'); grove(now);
      const O = [40, 180], D = [22, -15], W = 300, H = 30, a = ramp(s, 0.5, 3.7) * 30, b = ramp(s, 4, 5.2) * 5, c = ramp(s, 5.4, 6.6) * 3;
      quad([[O[0] - 4, O[1] + 3], [O[0] + W + 4, O[1] + 3], [O[0] + W + D[0] + 10, O[1] + D[1] + 4], [O[0] + D[0], O[1] + D[1]]], 'rgba(4,7,16,0.45)');
      quad([[O[0], O[1] - H], [O[0] + W, O[1] - H], [O[0] + W + D[0], O[1] - H + D[1]], [O[0] + D[0], O[1] - H + D[1]]], '#18203a'); ink(GOLD, 0.9, 1.2);
      quad([[O[0] + W, O[1]], [O[0] + W + D[0], O[1] + D[1]], [O[0] + W + D[0], O[1] - H + D[1]], [O[0] + W, O[1] - H]], '#10162a'); ink(GOLD, 0.9, 1.2);
      quad([[O[0], O[1]], [O[0] + W, O[1]], [O[0] + W, O[1] - H], [O[0], O[1] - H]], '#161d33'); ink(GOLD, 1, 1.6);
      for (let n = 1; n < 6; n++) seg(O[0] + 1, O[1] - n * 5, O[0] + W - 1, O[1] - n * 5, n % 2 ? PALE : LAMP, 0.22, 0.6); for (let n = 0; n < 15; n++) { g.beginPath(); g.rect(O[0] + 5 + n * 19.6, O[1] - H + 2.2, 15, 2.2); fill('rgba(255,226,158,0.9)'); } g.beginPath(); g.rect(O[0] + 52, O[1] - 11, 8, 11); fill('#05070e'); ink(GOLD, 1, 0.9);
      // 长
      seg(O[0], O[1] + 13, O[0] + W, O[1] + 13, PALE, 0.5, 0.8); for (let n = 0; n <= 30; n++) { const on = n <= a + 0.001 && a > 0.01, tall = n % 10 === 0; seg(O[0] + n * 10, O[1] + 13, O[0] + n * 10, O[1] + 13 + (tall ? 12 : 6), on ? GOLD : PALE, on ? 1 : 0.3, on ? (tall ? 2 : 1.3) : 0.8); }
      if (a > 0.01) { seg(O[0], O[1], O[0] + a * 10, O[1], '255,226,158', 1, 2.4); if (a < 30) light(O[0] + a * 10, O[1] + 13, 2.4, GOLD, 1); }
      // 宽
      { const x0 = O[0] + W + 9, y0 = O[1] + 5; seg(x0, y0, x0 + D[0], y0 + D[1], PALE, 0.5, 0.8); for (let n = 0; n <= 5; n++) { const on = n <= b + 0.001 && b > 0.01, px = x0 + (D[0] * n) / 5, py = y0 + (D[1] * n) / 5; seg(px, py, px + 8, py + 4, on ? GOLD : PALE, on ? 1 : 0.3, on ? 1.5 : 0.8); } if (b > 0.01) seg(O[0] + W, O[1], O[0] + W + (D[0] * b) / 5, O[1] + (D[1] * b) / 5, '255,226,158', 1, 2.4); }
      // 高
      { const x0 = O[0] - 9; seg(x0, O[1], x0, O[1] - H, PALE, 0.5, 0.8); for (let n = 0; n <= 3; n++) { const on = n <= c + 0.001 && c > 0.01; seg(x0, O[1] - n * 10, x0 - 8, O[1] - n * 10, on ? GOLD : PALE, on ? 1 : 0.3, on ? 1.5 : 0.8); } if (c > 0.01) seg(O[0], O[1], O[0], O[1] - c * 10, '255,226,158', 1, 2.4); }
      light(14, 222, 2.2, GOLD, 1); ring(14, 222, 5, GOLD, 0.8, 0.9);
    },
    ark({ now, p }) {
      air(0.34, 170); hills(150, L, R, 0.8); ground(150, '#1e2a44'); grove(now, 1);
      tevah({ open: ease(cl(p.open * 2)), door: ease(cl(p.open * 2 - 1)), decks: p.decks }); stump(360, 240, 1.2); log(30, 250, 56, 0.9); person(150, 246, now, 1, 5.4);
    },
    flood({ now, p }) {
      // 他说要来的洪水：水从地上漫起来，草木、人、山头一样一样没进去
      air(0.2, 180); hills(150, L, R, 0.8); ground(150, '#1c2338'); garden(150, 120, 1, now, null, 0.6); grove(now); crowd(150, 120, 1, 1, now);
      water(0, 9, 0.13, lerp(312, 112, p.rise));
    },
    pact({ now, p }) {
      // 约：一条光带从上面的光一直铺到挪亚这里，再把他围住
      const k = p.on, y0 = 78, y1 = 228; air(0.2, 230); hills(222, L, R, 0.7); ground(222, '#18223c'); garden(222, 60, 1, now, (x) => Math.abs(x - 200) < 60, 0.45);
      glory(200, 44, 1, now, 80); const q = cl(k * 1.7), w = cl(k * 2.4 - 1.4), end = lerp(y0, y1 - 14, q), X = (y) => 200 + Math.sin((y - y0) * 0.028) * 16 * (1 - (y - y0) / (y1 - y0));
      for (const [d, c, lw] of [[0, 'rgba(255,214,130,0.3)', 11], [-5.5, 'rgba(255,240,204,0.95)', 1.6], [5.5, 'rgba(255,240,204,0.95)', 1.6]]) { const pts = []; for (let y = y0; y <= end; y += 3) pts.push([X(y) + d, y]); if (pts.length > 1) { path(pts); g.strokeStyle = c; g.lineWidth = lw; g.stroke(); } } for (let n = 0; n < 9; n++) { const t = (now * 0.2 + n / 9) % 1, y = lerp(y0, y1 - 14, t); if (y < end) { ell(X(y), y, 1.9, 1.9); fill(`rgba(255,248,224,${Math.sin(Math.PI * t)})`); } }
      if (w > 0.01) for (const r of [20, 31]) { g.beginPath(); g.ellipse(200, 238, r * 1.5, r * 0.62, 0, -Math.PI / 2 - Math.PI * w, -Math.PI / 2 + Math.PI * w); ink('255,240,204', 0.95, 1.6); }
      haze(200, 238, 70, 40, 0.5 + 0.5 * k); person(200, 238, now, 1, 6.2, 0.4 + 0.6 * k);
    },
    door({ now, p }) {
      // 方舟侧面的门，近看：涂黑的板墙、门洞、跳板。一家八口，然后一对一对的活物，最后是吃的
      const DX = 236, DY = 166, IN = [DX + 30, DY - 8];
      g.fillStyle = '#0d1220'; g.fillRect(L - 300, -500, R - L + 600, 500 + DY);
      for (let y = DY - 285, m = 0; y < DY; y += 15, m++) { seg(L, y, R, y, m % 3 ? PALE : LAMP, m % 3 ? 0.3 : 0.46, 0.7); for (let x = L + (m % 2) * 45; x < R; x += 90) { seg(x, y, x, y + 15, PALE, 0.28, 0.6); ell(x + 4, y + 7.5, 0.8, 0.8); fill(`rgba(${GOLD},0.6)`); } }
      ground(DY, '#1e2a44'); seg(L, DY, R, DY, GOLD, 0.8, 1.4);
      const inside = 0.3 + 0.7 * cl(p.pairs + p.fam * 0.2);
      { const q = g.createLinearGradient(0, DY - 94, 0, DY); q.addColorStop(0, '#0a0c14'); q.addColorStop(1, `rgba(120,86,40,${inside})`); g.fillStyle = '#05070e'; g.fillRect(DX, DY - 94, 60, 94); g.fillStyle = q; g.fillRect(DX, DY - 94, 60, 94); }
      haze(DX + 30, DY - 14, 44, 30, 0.8 * inside); g.beginPath(); g.rect(DX, DY - 94, 60, 94); ink(GOLD, 1, 1.8); g.beginPath(); g.rect(DX - 6, DY - 102, 72, 8); fill('#1a2036'); ink(GOLD, 0.9, 1.1);
      quad([[DX + 60, DY - 94], [DX + 96, DY - 86], [DX + 96, DY + 6], [DX + 60, DY]], '#141a2c'); ink(GOLD, 0.8, 1.1); for (let n = 1; n < 6; n++) seg(DX + 60, DY - 94 + n * 15.6, DX + 96, DY - 86 + n * 15.3, PALE, 0.25, 0.6); // 开着的门板
      quad([[DX, DY], [DX + 60, DY], [DX + 34, DY + 58], [DX - 46, DY + 58]], '#4a3826'); ink(WOODC, 1, 1.3); for (let n = 1; n < 7; n++) { const q = n / 7; seg(lerp(DX, DX - 46, q), DY + 58 * q, lerp(DX + 60, DX + 34, q), DY + 58 * q, WOODC, 0.55, 0.8); }
      // 一家八口：挪亚、三个儿子、妻子、三个儿媳妇
      for (let i = 7; i >= 0; i--) { const a = ease(cl(p.fam * 1.7 - i * 0.09)), t = ease(cl(p.pairs * 2.6 - i * 0.14)); if (a <= 0.01) continue; const px = i ? DX - 34 - (i - 1) * 27 : DX + 8, py = i ? DY + 66 + Math.sin(i * 2.3) * 5 : DY + 34, x = lerp(px - (1 - a) * 340, IN[0], t), y = lerp(py, IN[1], t), r = (i ? (i === 4 ? 4.6 : i < 4 ? 4 : 3.6) : 5.6) * lerp(1, 0.6, t);
        if (t > 0.01) light(DX + 9 + (i % 4) * 14, DY - 62 + Math.floor(i / 4) * 18, 2.1, GOLD, t * 0.95); if (t < 0.99) { if (i) light(x, y, r, GOLD, 1 - t); else person(x, y, now, 1 - t, r, 1); } }
      // 每样两个，一公一母：鹿、牛、羊、狮子
      const two = (f, x, y, k, t, al) => see(al, () => { f(x - 27 * (k / 0.5), y - 5, k * 0.92, t + 1.4); f(x, y, k, t); });
      [[deer, DX - 30, DY + 72, 0.46], [ox, DX - 100, DY + 76, 0.4], [sheep, DX - 172, DY + 72, 0.52], [lion, DX - 300, DY + 78, 0.42], [deer, DX - 390, DY + 74, 0.52], [sheep, DX - 480, DY + 72, 0.74], [ox, DX - 580, DY + 76, 0.5]].forEach(([f, px, py, k], j) => { const a = ease(cl(p.pairs * 1.9 - 0.25 - j * 0.1)), t = ease(cl(p.kinds * 2.6 - j * 0.16)); if (a <= 0.01 || t > 0.99) return; const x = lerp(px - (1 - a) * 360, DX + 8, t), y = lerp(py, DY + 34, t), moving = a < 0.99 || t > 0.01; two(f === lion ? (x1, y1, k1) => lion(x1, y1, k1, now) : f, x, y, k * lerp(1, 0.8, t), moving ? now * 4 : 0.6, 1 - t); });
      // 各照各的种类：飞鸟、牲畜、地上爬的
      const kind = (j, px, py, f) => { const a = ease(cl(p.kinds * 1.9 - 0.3 - j * 0.1)), t = ease(cl(p.food * 2.8 - j * 0.12)); if (a <= 0.01 || t > 0.99) return; see(1 - t, () => f(lerp(px - (1 - a) * 380, IN[0] - 10, t), lerp(py, py < DY ? DY - 40 : DY + 34, t))); };
      kind(0, DX - 50, 112, (x, y) => { bird(x - 34, y + 15, 0.9, now * 5 + 2); bird(x, y, 0.95, now * 5); }); kind(1, DX - 150, 70, (x, y) => { stork(x - 40, y + 22, 0.62, now * 2.4 + 2); stork(x, y, 0.68, now * 2.4); });
      kind(1, DX - 44, DY + 72, (x, y) => two(sheep, x, y, 0.56, 0.4, 1)); kind(2, DX - 128, DY + 62, (x, y) => { lizard(x - 16, y + 17, 0.42, now + 2); lizard(x, y, 0.46, now); }); kind(3, DX - 192, DY + 62, (x, y) => { beetle(x - 22, y + 15, 0.56, now + 1, 0.1); beetle(x, y, 0.6, now, -0.1); });
      kind(4, DX - 300, DY + 68, (x, y) => { snake(x - 40, x, y, now); snake(x - 62, x - 22, y + 13, now + 2); }); kind(4, DX - 400, 110, (x, y) => { bird(x - 24, y + 13, 1, now * 5 + 1); bird(x, y, 1.1, now * 5 + 3); }); kind(5, DX - 480, DY + 74, (x, y) => two(ox, x, y, 0.5, 0.8, 1));
      // 吃的：罐子、货包、成捆的穗子、果子
      const stock = [() => jar(232, 268, 30, 0.95), () => jar(212, 262, 25, 0.95), () => bale(176, 270, 30, 19, 0.95), () => bale(170, 251, 24, 15, 0.95), () => basket(132, 258, 1.05), () => jar(194, 274, 22, 0.95), () => basket(100, 268, 0.9), () => { plant('wheat', 62, 272, 1.5, now, 1); seg(52, 262, 72, 262, WOODC, 1, 1.6); }, () => { plant('wheat', 34, 266, 1.3, now, 3); seg(26, 257, 43, 257, WOODC, 1, 1.4); }, () => bale(-20, 270, 30, 19, 0.95), () => jar(-56, 268, 28, 0.95), () => basket(-110, 262, 1), () => jar(470, 262, 28, 0.95), () => bale(510, 268, 30, 19, 0.95), () => basket(560, 262, 1)];
      at(DX - 246, DY - 190, 0, () => stock.forEach((f, n) => see(ease(cl(p.food * 2.4 - 0.3 - Math.min(n, 9) * 0.11)), f)));
      if (p.food > 0.01) { see(ease(cl(p.food * 2 - 1)), () => { jar(DX + 18, DY - 6, 20, 0.9); jar(DX + 42, DY - 4, 22, 0.9); bale(DX + 30, DY - 22, 20, 12, 0.8); }); person(lerp(DX - 100, DX + 6, ease(p.food)), lerp(DY + 66, DY + 36, ease(p.food)), now, cl(p.food * 3), 5.6, 1); }
    },
    done({ now, p }) {
      // 都照着做了：方舟立在地上，口里透着光，门开着。还没有水
      sky(1); hills(150, L, R, 0.8); ground(150, '#16203a'); grove(now, 1); const k = p.on;
      glory(200, 30, 0.85 * k, now, 66); tevah({ open: k, door: 1 });
      if (k > 0.01) { path([P(0, 0, 0), P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0), P(0, 0, 0)]); ink('255,226,158', 0.9 * k, 2); path([P(0, 0, 1), P(0, 1, 1), P(1, 1, 1)]); ink('255,226,158', 0.6 * k, 1.2); line(P(0, 1, 1), P(0, 1, 0), '255,226,158', 0.6 * k, 1.2); }
      stump(360, 240, 1.2); stump(12, 232, 1); log(30, 250, 56, 0.9); { const x = lerp(232, 166, k), y = lerp(214, 246, k); haze(x, y, 50, 32, 0.6 * k); person(x, y, now, 1, 5.8, k); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
