// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 3 章故事版的画面：蛇来说话、吃了果子、躲起来、三段宣判、皮衣、出了伊甸园。
// 光的说法照第 2 章：上帝 = 没有轮廓的金光；那人 = 金光带光圈，女人（夏娃）= 偏桃色的金光；都不画身体。衣服只画叶子和皮子本身。
// 蛇：受罚之前立着走（照第 14 节倒推，受罚之后才用肚子爬），受罚的那一刻倒下去。经文没说它是别的什么，所以只是一条蛇。
// 果子一半亮一半暗，不是苹果。基路伯只画两双光的翅膀，不画脸和身子。伊甸园的门在东边，所以出园子往右走。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { LEAF, RED, WOODC } from '../genesis-kit.js';
import { CLAY, EVE, crackle, eden } from './genesis-2.js';

export const BEATS = [
  { at: '蛇最狡猾', set: 'sly', dur: 6.5, p: { on: 1 } },
  { at: '任何一棵树上的果子吗', set: 'talk', dur: 6.5, p: { ask: 1, may: 0 } },
  { at: '园子里树上的果子，我们可以吃', set: 'talk', dur: 6, p: { may: 1 } },
  { at: '也不可以摸', set: 'talk', dur: 6.5, p: { may: 0.25, ring: 1, zoom: 1.35, zx: 196, zy: 178 } },
  { at: '决不会死', set: 'talk', dur: 6.5, p: { may: 0.25, ring: 1, deny: 1, zoom: 1.8, zx: 268, zy: 212 } },
  { at: '眼睛就会睁开', set: 'fruit', dur: 7, p: { on: 1 } },
  { at: '看着也悦目', set: 'pick', dur: 6.5, p: { near: 1 } },
  { at: '她就摘下果子吃了', set: 'pick', dur: 7.5, p: { near: 1, eat: 1, zoom: 1.8, zx: 120, zy: 205 } },
  { at: '才知道自己光着身子', set: 'bare', dur: 6.5, p: { on: 1 } },
  { at: '无花果树的叶子缝起来', set: 'sew', dur: 7, p: { on: 1 } },
  { at: '天起凉风的时候', set: 'hide', dur: 7, p: { wind: 1 } },
  { at: '躲进园子的树木中间', set: 'hide', dur: 6.5, p: { wind: 0.7, hide: 1 } },
  { at: '「你在哪里？」', set: 'hide', dur: 7, p: { wind: 0.4, hide: 1, call: 1 } },
  { at: '就害怕，因为', set: 'peek', dur: 6.5, p: { on: 1 } },
  { at: '谁告诉你', set: 'missing', dur: 7, p: { on: 1 } },
  { at: '让她和我在一起', set: 'blame', dur: 6.5, p: { a: 1 } },
  { at: '是蛇哄骗了我', set: 'blame', dur: 6.5, p: { a: 1, b: 1, zoom: 1.6, zx: 272, zy: 205 } },
  { at: '用肚子爬行', set: 'crawl', dur: 7, p: { lie: 1 } },
  { at: '彼此为仇', set: 'feud', dur: 6.5, p: { on: 1 } },
  { at: '打伤他的脚跟', set: 'heel', dur: 7, p: { on: 1 } },
  { at: '生孩子要受苦', set: 'birth', dur: 7.5, p: { on: 1 } },
  { at: '恋慕你的丈夫', set: 'rule', dur: 6.5, p: { on: 1 } },
  { at: '因你的缘故受咒诅', set: 'field', dur: 7, p: { curse: 1 } },
  { at: '荆棘和蒺藜', set: 'field', dur: 6.5, p: { curse: 1, thorn: 1 } },
  { at: '汗流满面', set: 'toil', dur: 8, p: { on: 1 } },
  { at: '回到尘土里去', set: 'back', dur: 7.5, p: { on: 1 } },
  { at: '起名叫夏娃', set: 'eve', dur: 7, p: { on: 1 } },
  { at: '做了皮衣', set: 'skins', dur: 7, p: { on: 1 } },
  { at: '像我们当中的一个', set: 'reach', dur: 7, p: { on: 1 } },
  { at: '打发出伊甸园', set: 'gate', dur: 7.5, p: { go: 1 } },
  { at: '安置了基路伯', set: 'gate', dur: 7, p: { go: 1, wing: 1 } },
  { at: '发出火焰的剑', set: 'sword', dur: 7.5, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  sly: { on: 0 }, talk: { ask: 0, may: 1, ring: 0, deny: 0, ...FULL }, fruit: { on: 0 }, pick: { near: 0, eat: 0, ...FULL }, bare: { on: 0 }, sew: { on: 0 }, hide: { wind: 0, hide: 0, call: 0 }, peek: { on: 0 }, missing: { on: 0 },
  blame: { a: 0, b: 0, ...FULL }, crawl: { lie: 0 }, feud: { on: 0 }, heel: { on: 0 }, birth: { on: 0 }, rule: { on: 0 }, field: { curse: 0, thorn: 0 }, toil: { on: 0 }, back: { on: 0 }, eve: { on: 0 }, skins: { on: 0 }, reach: { on: 0 }, gate: { go: 0, wing: 0 }, sword: { on: 0 },
};

const SPLIT = crackle(311, 46, 176, 292);
const GUST = (() => { const q = seeded(41), out = []; for (let n = 0; n < 60; n++) out.push([q(), 60 + q() * 200, q() * TAU, 0.6 + q() * 0.6]); return out; })();
// 从夏娃分出来的一代一代：[x, y, 从哪一点来, 第几代]
const KIN = (() => { const q = seeded(203), out = [[200, 238, -1, 0]]; let prev = [0]; for (let gen = 1; gen < 6; gen++) { const next = [], cnt = [0, 3, 7, 13, 22, 34][gen], w = [0, 70, 150, 260, 420, 600][gen]; for (let n = 0; n < cnt; n++) { const x = 200 + ((n + 0.5) / cnt - 0.5) * 2 * w + (q() - 0.5) * 12, y = 238 - gen * 38 + (q() - 0.5) * 12; let best = prev[0]; for (const m of prev) { const tx = 200 + (x - 200) * ([0, 0, 70, 150, 260, 420][gen] / w); if (Math.abs(out[m][0] - tx) < Math.abs(out[best][0] - tx)) best = m; } next.push(out.length); out.push([x, y, best, gen]); } prev = next; } return out; })();

/** 这一章自己的东西，第 4 章也用得上：蛇、荆棘、蒺藜、皮子、翅膀 */
export function fall(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, { shape, haze } = eden(K);
  /** 蛇。lie 0 立着、1 趴在地上；d 头朝哪边（1 右）；h 身子多长 */
  const serpent = (x, y, h, lie, now, d = 1, k = 1) => {
    const pts = [], N = 44; for (let n = 0; n <= N; n++) { const t = n / N, ux = Math.sin(t * 7.6 + now * 1.1) * 11 * (1 - 0.35 * t) * Math.min(1, t * 5) * d - (t < 0.14 ? (0.14 - t) * 130 * d : 0), uy = -h * Math.max(0, t - 0.06), lx = (t - 0.5) * h * 1.15 * d, ly = -3 - Math.sin(t * 13 - now * 1.6) * 5 * Math.sin(Math.PI * Math.min(1, t * 1.15)); const m = ease(cl(lie * 1.5 - (1 - t) * 0.5)); pts.push([x + lerp(ux, lx, m) * k, y + lerp(uy, ly, m) * k]); }
    for (const [c, w] of [[LAMP, 10], ['44,74,116', 7.4]]) for (let n = 1; n <= N; n++) seg(...pts[n - 1], ...pts[n], c, 1, Math.max(0.8, w * k * Math.min(1, 0.22 + n / N * 2.2)) - (c === LAMP ? 0 : 0.4));
    for (let n = 5; n < N - 1; n += 2) { ell(pts[n][0], pts[n][1], 1.7 * k, 1.7 * k); fill(`rgba(${GOLD},0.95)`); }
    const [hx, hy] = pts[N]; at(hx, hy, 0, () => { g.scale(d * k, k); shape([[-7, -4], [0, -10, 12, -5], [19, -1, 12, 3], [2, 7, -7, 4]]); g.closePath(); fill('#2c4a74'); ink(LAMP, 1, 1.4); ell(5, -3, 1.5, 1.5); fill(`rgba(${GOLD},1)`); const f = 0.6 + 0.4 * Math.sin(now * 5); seg(15, 0, 15 + 8 * f, 0, RED, 1, 1.2); seg(15 + 8 * f, 0, 15 + 12 * f, -3, RED, 1, 1); seg(15 + 8 * f, 0, 15 + 12 * f, 3, RED, 1, 1); });
    return [hx, hy];
  };
  /** 荆棘：弯下来的长枝，两边是尖刺 */
  const bramble = (x, y, k, now, t = 0) => { if (k > 0.02) at(x, y, 0, () => { g.scale(k, k); for (const [ex, ey, cx, cy] of [[-40, -16, -26, -52], [36, -22, 22, -60], [-10, -50, -14, -30], [20, -44, 4, -26]]) { const w = Math.sin(now * 0.7 + t) * 1.4, P = (q) => [2 * q * (1 - q) * cx + q * q * (ex + w), 2 * q * (1 - q) * cy + q * q * ey]; shape([[0, 0], [cx, cy, ex + w, ey]]); ink('176,132,96', 1, 2.6); for (let n = 1; n < 9; n++) { const q = n / 9, [px, py] = P(q), [ax, ay] = P(q + 0.03), a = Math.atan2(ay - py, ax - px) + (n % 2 ? -1.25 : 1.25); path([[px + Math.cos(a + 1.5) * 1.6, py + Math.sin(a + 1.5) * 1.6], [px + Math.cos(a) * 8.5, py + Math.sin(a) * 8.5], [px - Math.cos(a + 1.5) * 1.6, py - Math.sin(a + 1.5) * 1.6]]); g.closePath(); fill('rgb(224,184,140)'); } } }); };
  /** 蒺藜：带刺的叶子，顶上一个毛球 */
  const thistle = (x, y, k, now, t = 0) => { if (k > 0.02) at(x, y, Math.sin(now * 0.8 + t) * 0.03, () => { g.scale(k, k); seg(0, 0, 0, -40, LEAF, 1, 2.2); for (const [ly, e] of [[-6, -1], [-10, 1], [-19, -1], [-24, 1]]) { path([[0, ly], [e * 6, ly - 7], [e * 8, ly - 3], [e * 13, ly - 11], [e * 14, ly - 5], [e * 21, ly - 11], [e * 15, ly], [e * 13, ly + 3], [e * 8, ly + 1], [e * 5, ly + 5], [0, ly + 2]]); g.closePath(); fill('#285452'); ink(LEAF, 1, 1); } for (let n = -4; n <= 4; n++) seg(0, -46, n * 2.6, -60 + Math.abs(n) * 1.2, '216,150,206', 1, 1.4); ell(0, -45, 7, 6.5); fill('#38605a'); ink(LEAF, 1, 1.2); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU; seg(Math.cos(a) * 6, -45 + Math.sin(a) * 6, Math.cos(a) * 11, -45 + Math.sin(a) * 10, LEAF, 1, 1); } }); };
  /** 一双光的翅膀，中间只有一点光。open 张开几成 */
  const wings = (x, y, k, now, open = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -20, 96 * open, 62 * open, 1.1 * open, '255,240,204'); const fl = Math.sin(now * 0.9) * 0.04;
    for (const e of [-1, 1]) at(0, -8, 0, () => { g.scale(e, 1); g.rotate((1 - open) * 1.1 + fl); const edge = (q) => [4 + 74 * q, -34 * Math.sin(q * 2.3) + 4 * q]; // 翅膀的上沿：从中间往上拱，再伸平
      for (const [len, cnt, c, c2] of [[46, 13, '#6b5836', 5.4], [27, 12, '#9a8250', 5], [13, 11, '#d8bd7c', 4.4]]) for (let n = 0; n < cnt; n++) { const q = (n + 0.5) / cnt, [ex, ey] = edge(q), a = lerp(1.75, 0.42, q ** 1.3), l = len * lerp(0.75, 1.15, q); at(ex, ey, a, () => { shape([[0, -c2 * 0.5], [l * 0.6, -c2, l, -c2 * 0.4], [l + 3, 0, l, c2 * 0.5], [l * 0.6, c2, 0, c2 * 0.5]]); g.closePath(); fill(c); ink('255,232,176', 0.95, 1); seg(2, 0, l * 0.9, 0, '255,232,176', 0.4, 0.6); }); }
      const top = []; for (let n = 0; n <= 14; n++) top.push(edge(n / 14)); path(top); ink('255,244,214', 1, 4); }); light(0, -10, 6, '255,240,204', open); });
  /** 一张皮子，摊开的样子；fold 往上包起来 */
  const pelt = (x, y, k, fold, c = '#7d5c3e') => at(x, y, 0, () => { g.scale(k * (1 - 0.32 * fold), k); const up = -16 * fold; shape([[-46, -4 + up * 1.6], [-30, -14 + up, -22, -12], [-12, -20 * (1 - fold), 0, -14 * (1 - fold) + 4 * fold], [12, -20 * (1 - fold), 22, -12], [30, -14 + up, 46, -4 + up * 1.6], [44, 2, 34, 4], [38, 16, 46, 20], [30, 24, 22, 14], [0, 20, -22, 14], [-30, 24, -46, 20], [-38, 16, -34, 4], [-44, 2, -46, -4 + up * 1.6]]); g.closePath(); fill(c); ink('240,206,160', 1, 1.5); for (let n = 0; n < 34; n++) { const a = -32 + ((n * 19) % 64), b = -4 + ((n * 7) % 17); seg(a, b, a + 2, b + 4, '240,206,160', 0.6, 0.8); } });
  return { serpent, bramble, thistle, wings, pelt };
}

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, light, path, rage, ring, seg, voice } = K;
  const E = eden(K), { air, backdrop, cracks, deer, dust, flip, garden, glory, ground, half, haze, him, lion, plant, see, shape, she, sheep, steps, sun, tree, veil } = E;
  const { serpent, bramble, thistle, wings, pelt } = fall(K);
  const TREES = [[30, 192, 1.7, 'fruit'], [92, 178, 1.3, 'palm'], [352, 190, 1.7, 'fruit'], [-70, 200, 1.8, 'round'], [-180, 206, 1.9, 'fruit'], [470, 202, 1.8, 'palm'], [570, 196, 1.8, 'fruit'], [690, 204, 1.9, 'round']];
  /** 说话：从嘴边一圈圈往外的短弧，d 朝哪边 */
  const say = (x, y, d, now, a, c = GOLD, far = 90) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const t = (now * 0.32 + n / 4) % 1; g.beginPath(); g.arc(x, y, 12 + t * far, d > 0 ? -0.5 : Math.PI - 0.5, d > 0 ? 0.5 : Math.PI + 0.5); ink(c, 0.95 * Math.sin(Math.PI * Math.min(1, t * 1.1)) * a, 1.6); } };
  const mid = (now, day = 0.5, y = 146) => backdrop(now, { day, y, skip: (x, u, kind) => x > -10 && x < 410 && (u > 0.16 || kind === 'round' || kind === 'fruit' || kind === 'palm'), bright: 0.75 });
  /** 近看的大树干 */
  const trunk = (x, w, now, y = 262) => { shape([[x - w * 0.75, y], [x - w * 0.5, y - 60, x - w * 0.46, -150], [x + w * 0.46, -150], [x + w * 0.5, y - 60, x + w * 0.8, y], [x, y + 9, x - w * 0.75, y]]); g.closePath(); fill('#33281f'); ink(WOODC, 1, 1.6); for (let n = 0; n < 5; n++) { const q = (n + 0.7) / 5.4 - 0.5; for (let m = 0; m < 4; m++) seg(x + q * w * 0.9, 30 + m * 58 + n * 9, x + q * w * 0.96 + 1, 62 + m * 58 + n * 9, WOODC, 0.5, 0.9); } };

  return {
    sly({ now, p }) {
      // 各样野兽当中，一条蛇从草里立起来，比它们都引人注意
      const k = p.on; mid(now, 0.5); for (const [x, y, z, kind] of TREES) plant(kind, x, y, z, now, x);
      deer(82, 216, 0.7, 0.6); flip(330, 214, -1, () => lion(0, 0, 0.62, now)); sheep(70, 256, 0.9, 0); flip(338, 258, -1, () => sheep(0, 0, 0.9, 0)); veil('5,8,19', 0.28 * k); haze(200, 170, 110, 110, 0.7 * k, '170,214,190');
      serpent(204, 262, lerp(26, 150, k), 0, now, 1, 1.15); for (let n = -7; n <= 7; n++) plant('grass', 204 + n * 13, 270 + (Math.abs(n) % 3) * 3, 0.95, now, n);
    },
    talk({ now, p }) {
      // 左边女人（那人在她旁边），中间那棵树，右边立着的蛇。蛇一问，所有的树都暗下来；她一答，又亮了；只有中间那棵围着一圈；蛇一句话，圈就碎了
      zoomIn(p);
      mid(now, 0.46); const dim = p.ask, lit = p.may; for (const [x, y, z, kind] of TREES) { haze(x, y - 34 * z, 56, 50, 1.1 * lit); see(1 - 0.74 * dim, () => plant(kind, x, y, z, now, x)); if (dim > 0.02) { ell(x, y, 25 * z * 0.8, 6); ink('190,180,214', 0.9 * dim, 1.5); } }
      ell(208, 238, 56, 9); fill('rgba(8,14,26,0.5)'); see(1 - 0.5 * dim, () => tree('know', 208, 236, 176, now, { glow: 1 + p.ring * 0.6 })); if (dim > 0.02) { ell(208, 238, 66, 15); ink('190,180,214', 0.9 * dim, 1.6); }
      if (p.ring > 0.01) for (let n = 0; n < 40; n++) { const t = -Math.PI / 2 + (n / 40) * TAU, t2 = t + (TAU / 40) * 0.92; if (n / 40 > p.ring * 1.04) break; const d = ease(cl(p.deny * 1.3)), q = ((n * 7) % 11) / 11, r = 1 + d * (0.16 + q * 0.4), dy = d * (6 + q * 18); at(208 + Math.cos(t) * 76 * r, 240 + Math.sin(t) * 18 * r + dy, d * (q - 0.5) * 3, () => seg(0, 0, (Math.cos(t2) - Math.cos(t)) * 76, (Math.sin(t2) - Math.sin(t)) * 18, '255,190,130', 1 - 0.55 * d, 2.6)); }
      him(48, 248, now, 1, 5.6); she(92, 244, now, 1, 6.2);
      const [hx, hy] = serpent(330, 258, 108, 0, now, -1, 1); say(hx - 14, hy, -1, now, Math.max(dim, p.deny), RED, 86); say(104, 240, 1, now, Math.max(lit * (1 - p.ring), p.ring * (1 - p.deny)), EVE, 80);
      g.restore();
    },
    fruit({ now, p }) {
      // 蛇说的那番话：那颗果子越来越亮，从中间打开，里面一片光
      const k = p.on, o = ease(cl(k * 1.5 - 0.5)), x = 196, y = 140; air(0.2, 260); haze(x, y, 330 * k + 60, 230 * k + 50, 0.9, '236,180,214'); garden(254, 40, 1, now, null, 0.5); ground(272, '#101a30', 0.4);
      shape([[-420, 10], [40, 44, 190, 34], [420, 22, 820, 40]]); ink(WOODC, 1, 11); shape([[-420, 10], [40, 44, 190, 34], [420, 22, 820, 40]]); ink('58,44,32', 1, 7); for (let n = 0; n < 34; n++) { const lx = L + 16 + n * 37, e = n % 2 ? 1 : -1; at(lx, 34, e * 0.9 + Math.sin(now * 0.8 + n) * 0.05, () => { shape([[0, 0], [16, -11, 38, 0], [16, 11, 0, 0]]); g.closePath(); fill('#1f4f50'); ink(LEAF, 1, 1.2); seg(0, 0, 32, 0, LEAF, 0.5, 0.8); }); }
      seg(x, 38, x, 78, WOODC, 1, 4);
      if (o > 0.01) { haze(x, y + 6, 120 * o, 110 * o, 1.6 * o, '255,246,214'); for (let n = 0; n < 36; n++) { const a = (n / 36) * TAU, q = 46 + 4 * Math.sin(now * 1.4 + n * 2); seg(x + Math.cos(a) * q, y + 6 + Math.sin(a) * q, x + Math.cos(a) * (q + (n % 2 ? 26 : 52) * o), y + 6 + Math.sin(a) * (q + (n % 2 ? 26 : 52) * o), '255,232,176', 0.8 * o, 1.2); } haze(x, y + 6, 34 * o, 60 * o, 1.6 * o, '255,250,232'); }
      for (const e of [-1, 1]) at(x + e * 17 * o, y, e * 0.14 * o, () => { g.save(); g.beginPath(); g.rect(e < 0 ? -90 : 0, -61, 90, 180); g.clip(); half(0, 0, lerp(26, 40, k)); g.restore(); });
      const [hx, hy] = serpent(356, 292, 132, 0, now, -1, 1.25); say(hx - 16, hy, -1, now, 1, RED, 70); she(60, 238, now, 1, 7);
    },
    pick({ now, p }) {
      // 女人的光走到树下，一根枝子垂下来；果子落进她的光里，另一颗再给了那人
      zoomIn(p);
      const n0 = p.near, e = p.eat; mid(now, 0.4); for (const [x, y, z, kind] of TREES) if (x < 0 || x > 300) plant(kind, x, y, z, now, x); ell(224, 240, 64, 10); fill('rgba(8,14,26,0.5)'); tree('know', 224, 238, 212, now, { glow: 1 + 0.7 * n0, gone: e > 0.03 ? 2 : 0 }); serpent(352, 262, 100, 0, now, -1, 0.95);
      const sx = lerp(40, 132, n0), sy = 226, mx = lerp(14, 74, n0), my = 238; shape([[164, 116], [146, 134, 136, lerp(140, 164, n0)]]); ink(WOODC, 1, 2.4); const bx = 136, by = lerp(148, 176, n0);
      haze(bx, by, 40, 40, 1.3 * n0, '244,196,214'); haze(sx, sy, 60, 44, 1, EVE); haze(mx, my, 50, 40, 0.8);
      const a = ease(cl(e * 2.6)), b = ease(cl(e * 2.4 - 0.9)), shrink = (q) => 1 - ease(cl(q * 3 - 2)); if (a < 1) half(lerp(bx, sx, a), lerp(by, sy - 4, a), 9 * shrink(a)); else if (b > 0) { const q = b; if (q < 1) half(lerp(sx, mx, q), lerp(sy, my, q) - 26 * Math.sin(Math.PI * q), 8.5 * shrink(q)); }
      she(sx, sy, now, 1, 7.4); him(mx, my, now, 1, 7); // 吃了以后，各人身边剩下半个果子
      for (const [x, y, r, k] of [[sx, sy, 7.4, ease(cl(a * 3 - 2))], [mx, my, 7, ease(cl(b * 3 - 2))]]) if (k > 0.01) { g.save(); g.beginPath(); g.rect(x + r + 6, y - 30, 16, 70); g.clip(); see(k, () => half(x + r + 22, y + 8, 14)); g.restore(); }
      g.restore();
    },
    bare({ s, now, p }) {
      // 一下子亮得刺眼，什么都看得清清楚楚；两点光缩小、各退一步，身上柔和的光圈没有了
      const k = p.on, f = Math.max(0, 1 - Math.abs(s - 1.1) / 1.1); mid(now, lerp(0.35, 0.85, k)); for (const [x, y, z, kind] of TREES) plant(kind, x, y, z, now, x); tree('know', 236, 214, 150, now, { glow: 0.4, gone: 2 });
      const xs = [lerp(150, 76, k), lerp(180, 172, k)]; [[xs[0], GOLD], [xs[1], EVE]].forEach(([x, c], n) => { const y = 250; ell(x, y + 10, lerp(6, 34, k), lerp(2, 6, k)); fill(`rgba(4,7,16,${0.75 * k})`); haze(x, y, 56 * (1 - k), 44 * (1 - k), 1 - k, c); light(x, y, lerp(7.4, 4.8, k), c, 1); for (let m = 0; m < 3; m++) ring(x, y, lerp(14 + m * 8, 11, k), c, (1 - k) * 0.8, 1); for (let m = 0; m < 16; m++) { const a = (m / 16) * TAU, sh = Math.sin(now * 9 + m + n) * 1.2; seg(x + Math.cos(a) * (24 + sh), y + Math.sin(a) * (20 + sh), x + Math.cos(a) * 17, y + Math.sin(a) * 14, LAMP, 0.95 * k, 1.5); } });
      if (f > 0.01) { g.fillStyle = `rgba(255,250,232,${0.55 * f})`; g.fillRect(L - 300, -500, R - L + 600, 1300); }
    },
    sew({ now, p }) {
      // 一片一片无花果叶排成一条，骨针带着线把它们连起来；两点光躲在后面
      const k = p.on, N = 7, need = lerp(-0.4, N - 0.5, ease(cl(k * 1.05))); air(0.34, 260); ground(214, '#22334a'); garden(214, 80, 1, now, null, 0.4); plant('round', -80, 220, 2.2, now, 1); plant('round', 480, 220, 2.2, now, 2);
      haze(150, 128, 90, 70, 0.9); light(150, 128, 8, GOLD, 1); haze(252, 128, 90, 70, 0.9, EVE); light(252, 128, 7.6, EVE, 1);
      const X = (n) => 44 + n * 52, Y = (n) => 176 + 16 * Math.sin((n / (N - 1)) * Math.PI); for (let n = 0; n < N; n++) { const m = ease(cl(k * 3 - n * 0.28)); if (m > 0.01) E.figLeaf(lerp(X(n) + (n % 2 ? 60 : -60), X(n), m), lerp(70, Y(n), m), 1.95, Math.PI * 1 + (n % 2 ? 0.12 : -0.1) + (1 - m) * 2, m); }
      for (let n = 0; n < N * 4; n++) { const q = n / 4 - 0.4; if (q > need) break; seg(X(q), Y(q) - 8 + (n % 2) * 3, X(q + 0.14), Y(q + 0.14) - 8 + (n % 2) * 3, '255,236,190', 1, 2.4); }
      const nx = X(need + 0.1), ny = Y(need) - 8; if (need < N - 0.6) at(nx, ny, -0.35 + Math.sin(now * 5) * 0.12, () => { path([[0, -2.4], [34, 0], [0, 2.4]]); g.closePath(); fill('#f4ead0'); ink(WOODC, 1, 0.9); }); else { shape([[X(N - 0.6), Y(N - 1) - 8], [X(N - 0.6) + 10, Y(N) + 8, X(N - 0.6) + 2, Y(N) + 30]]); ink('255,236,190', 1, 2); shape([[X(-0.4), Y(0) - 8], [X(-0.4) - 10, Y(0) + 10, X(-0.4) - 4, Y(0) + 32]]); ink('255,236,190', 1, 2); }
    },
    hide({ now, p }) {
      // 傍晚的风把枝叶吹向一边，远处一团没有样子的光在树之间走近；两点光躲到树干后面；然后声音一圈圈找过来
      const w = p.wind, h = ease(p.hide), c = p.call; air(0.36, 220); haze(200, 150, 520, 80, 0.6, '240,170,110'); hills(150, L, R, 0.8); ground(150, '#1f2d40'); garden(150, 90, 1, now * (1 + w), (x, u) => u > 0.35, 0.6);
      const gx = lerp(lerp(470, 262, cl(w * 1.2)), 200, c), gy = lerp(150, 116, c), gr = lerp(46, 82, Math.max(c, h * 0.3)); glory(gx, gy, 0.95, now, gr);
      if (c > 0.01) { for (let n = 0; n < 5; n++) { const t = (now * 0.2 + n / 5) % 1; ell(200, gy + 10, 40 + t * 260, 22 + t * 150, 0, 0.15, Math.PI - 0.15); ink('255,226,158', 0.95 * Math.sin(Math.PI * t) * c, 1.8); } }
      const hx = lerp(150, 84, h), sx = lerp(186, 316, h), y = 242, tr = h * Math.sin(now * 13) * 0.8; haze(hx, y, lerp(40, 58, h), 40, lerp(1, 1.3, h)); haze(sx, y, lerp(40, 58, h), 40, lerp(1, 1.3, h), EVE); light(hx + tr, y, lerp(6.4, 4.6, h), GOLD, 1); light(sx + tr, y, lerp(6, 4.4, h), EVE, 1);
      for (const x of [-330, -200, -60, 84, 316, 460, 590, 730]) trunk(x, 36, now, 262); // 树干在前面，把光遮住
      if (h > 0.4) for (const [x, col] of [[84, GOLD], [316, EVE]]) for (const e of [-1, 1]) { shape([[x + e * 25, 256], [x + e * 21, 236, x + e * 18, 216]]); ink(col, (h - 0.4) * 1.5, 2.4); }
      for (let r = 0; r < 4; r++) for (let n = 0; n < 66; n++) { const x = L + n * 19 + r * 9, a = Math.sin(now * 1.6 + n + r) * 0.1 + w * 0.75, y0 = -86 + r * 30 + ((n * 17) % 23); at(x, y0, 1.5 + ((n * 7) % 5 - 2) * 0.16 + a, () => { shape([[0, 0], [16, -13, 42, 0], [16, 13, 0, 0]]); g.closePath(); fill((n + r) % 3 ? '#1b4648' : '#235654'); ink(LEAF, 0.55 + r * 0.13, 1.1); seg(0, 0, 34, 0, LEAF, 0.4, 0.8); }); }
      if (w > 0.02) for (const [q, gy2, t, z] of GUST) { const u = (q + now * 0.09 * z) % 1, x = lerp(R, L, u), y2 = gy2 + Math.sin(now * 2 + t) * 8; if (z > 1) { const pts = []; for (let m = 0; m <= 1.001; m += 0.1) pts.push([x + m * 64, y2 + Math.sin(m * 5 + t) * 4]); path(pts); ink(PALE, 0.7 * w, 1.1); } else at(x, y2, now * 2 + t, () => { shape([[0, 0], [5, -4, 11, 0], [5, 4, 0, 0]]); g.closePath(); fill(`rgba(${LEAF},${0.9 * w})`); }); }
      for (let n = 0; n < 50; n++) plant('grass', L + n * 25, 272 + (n % 3) * 8, 1.05, now * (1 + w), n);
    },
    peek({ now, p }) {
      // 一棵大树干，后面一点光缩得小小的、发着抖，慢慢探出来一点
      const k = p.on, x = lerp(200, 254, k) + Math.sin(now * 15) * 1.1, y = 206; air(0.24, 230); ground(196, '#1b2840'); garden(196, 80, 1, now, (px) => Math.abs(px - 200) < 120, 0.5); haze(420, 90, 260, 160, 1.1, '255,232,176'); for (let n = 0; n < 9; n++) seg(420, 90, 330 - n * 22, 120 + n * 22, '255,232,176', 0.3 * k, 1);
      haze(x, y, 44, 38, 1); light(x, y, lerp(5, 7, k), GOLD, 1); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU; seg(x + Math.cos(a) * 13, y + Math.sin(a) * 13, x + Math.cos(a) * (17 + 2 * Math.sin(now * 17 + n)), y + Math.sin(a) * (17 + 2 * Math.sin(now * 17 + n)), PALE, k, 1.4); }
      for (const [tx, w] of [[-250, 80], [-60, 60], [180, 86], [470, 70], [640, 80]]) trunk(tx, w, now, 258); for (const [lx, ly, r] of [[150, 246, 0.5], [172, 254, -0.4], [204, 256, 0.3], [232, 250, -0.6]]) E.figLeaf(lx, ly, 0.9, r); for (let n = 0; n < 46; n++) plant('grass', L + n * 27, 274 + (n % 3) * 6, 1.2, now, n);
    },
    missing({ now, p }) {
      // 一道光照到那棵树上：少了两颗果子，枝上只剩空的梗；地上剩下一块果皮
      const k = p.on; mid(now, 0.26); veil('5,8,19', 0.25); ell(200, 242, 62, 10); fill('rgba(4,7,16,0.6)'); glory(200, -14, k, now, 70);
      voice(200, 176, 0.8 * k);
      tree('know', 200, 240, 196, now, { glow: 1, gone: 3 }); for (const [x, y] of [[118, 170], [290, 176]]) { shape([[x, y - 34], [x + 3, y - 20, x, y - 10]]); ink(WOODC, 1, 2.4); haze(x, y, 34 * k, 34 * k, 0.8 * k, '244,196,214'); see(0.26 * k, () => half(x, y + 6, 10)); }
      for (const [x, y, rot] of [[262, 250, 1.9], [286, 258, -1.2]]) { ell(x, y + 6, 12, 3); fill('rgba(4,7,16,0.7)'); at(x, y, rot, () => { g.save(); path([[-20, -12], [-6, -4], [0, -8], [6, -3], [20, -10], [20, 20], [-20, 20]]); g.closePath(); g.clip(); half(0, 0, 11); g.restore(); path([[-9, -5], [-6, -4], [0, -8], [6, -3], [9, -5]]); ink('244,196,214', 1, 1.6); }); } him(40, 252, now, 1, 4.6, 0.4); she(66, 256, now, 1, 4.4, 0.6);
    },
    blame({ now, p }) {
      // 那人往女人那里一推，女人往蛇那里一推
      zoomIn(p);
      mid(now, 0.3); for (const [x, y, z, kind] of TREES) plant(kind, x, y, z, now, x); glory(200, 8, 0.85, now, 62);
      const H = [70, 236], W = [198, 238]; const [sx, sy] = serpent(330, 258, 96, 0, now, -1, 1);
      const push = (a, b, k, c) => { if (k <= 0.01) return; const pt = (q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q) - 44 * Math.sin(Math.PI * q)], end = ease(k) * 0.88; for (let q = 0.1; q <= end; q += 0.045) { const [x, y] = pt(q); ell(x, y, 2.4 + q * 2, 2.2 + q * 1.8); fill(`rgba(${c},0.95)`); } const [x, y] = pt(end); haze(x, y, 24, 24, 1, c); ell(x, y, 6, 6); fill(`rgba(${c},1)`); };
      him(...H, now, 1, 6.4, 0.6); she(...W, now, 1, 6.4, 0.8); const hot = p.b > 0.02 ? 1 - p.b : p.a; if (hot > 0.02) ring(...W, 20, RED, hot, 2); push(H, W, p.a, GOLD); push(W, [sx, sy], p.b, EVE); if (p.b > 0.4) ring(sx - 4, sy, 24, RED, (p.b - 0.4) * 1.6, 2);
      g.restore();
    },
    crawl({ now, p }) {
      // 立着的蛇一节一节倒下去，贴在地上，嘴边是尘土；后面留下一条爬过的痕迹
      const k = p.lie; air(0.26, 200); hills(166, L, R, 0.8); ground(166, '#473a38'); cracks(SPLIT.slice(0, 26), 0.8, '24,16,18', 1.4); glory(200, 6, 1, now, 74); voice(200, 170, 0.8 * (1 - k * 0.4));
      if (k > 0.5) { const pts = []; for (let x = L; x < 128; x += 6) pts.push([x, 250 + Math.sin(x * 0.07) * 6]); for (const d of [-4, 4]) { path(pts.map(([x, y]) => [x, y + d])); ink(CLAY, (k - 0.5) * 1.6, 1.4); } }
      const [hx, hy] = serpent(lerp(200, 206, k), 252, 144, k, now, 1, 1.15); if (k > 0.6) for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n / 16) % 1, a = -0.2 - (n % 7) * 0.22; ell(hx + 16 + Math.cos(a) * t * 26, hy + 5 + Math.sin(a) * t * 20, 2.2 * (1 - t * 0.5), 1.8 * (1 - t * 0.5)); fill(`rgba(${CLAY},${(1 - t) * (k - 0.6) * 2.4})`); }
    },
    feud({ now, p }) {
      // 女人和她的后代在左，蛇和它的后代在右；中间地裂开，两边退开
      const k = p.on, d = lerp(0, 30, k); air(0.24, 180); hills(150, L, R, 0.8); ground(150, '#3a3236');
      { // 一条曲折的地缝：两边跟着同一道折线走，越近越宽
        const C = [[0, 0], [13, 12], [-9, 27], [17, 45], [-13, 66], [18, 90], [-8, 118], [12, 150]], wd = (yy) => 1 + (yy / 150) * d * 0.9; for (const [m, e] of [[2, -1], [3, 1], [5, 1]]) { const [a, b] = C[m], x = 200 + a + e * wd(b); path([[x, 150 + b], [x + e * d * 0.55, 158 + b], [x + e * d * 0.8, 154 + b]]); ink('10,12,24', k, 2.6); }
        path([...C.map(([a, b]) => [200 + a - wd(b), 150 + b]), ...[...C].reverse().map(([a, b]) => [200 + a + wd(b), 153 + b])]); g.closePath(); fill('#0a0c18'); ink(RED, 0.4 + 0.6 * k, 2); } haze(200, 236, 60, 60, 0.9 * k, RED);
      haze(130 - d, 222, 60, 50, 1, EVE); she(130 - d, 222, now, 1, 8); for (let n = 0; n < 14; n++) { const m = ease(cl(k * 2.4 - n * 0.09)), x = 112 - d - (n % 5) * 24 - Math.floor(n / 5) * 9 - (n > 9 ? 40 : 0), y = 190 + Math.floor(n / 5) * 34 + (n % 2) * 8; light(x, y, 3.8 * m, n % 2 ? GOLD : EVE, m); if (m > 0.5) ring(x, y, 8, n % 2 ? GOLD : EVE, 0.7 * m, 1); }
      serpent(290 + d, 228, 80, 1, now, -1, 1); for (let n = 0; n < 7; n++) { const m = ease(cl(k * 2.4 - n * 0.16)); if (m > 0.02) see(m, () => serpent(276 + d + (n % 3) * 46 + Math.floor(n / 3) * 12, 184 + Math.floor(n / 3) * 38 + (n % 2) * 12 + (n > 2 ? 26 : 0), 58, 1, now + n * 2, -1, 0.8)); }
      for (let n = 0; n < 10; n++) { const a = -Math.PI / 2 + ((n % 5) - 2) * 0.4, t = (now * 0.6 + n * 0.1) % 1; seg(200 + Math.cos(a) * 12 * t, 200 + n * 7 + Math.sin(a) * 16 * t, 200 + Math.cos(a) * (12 * t + 7), 200 + n * 7 + Math.sin(a) * (16 * t + 7), RED, k * (1 - t), 1.6); }
    },
    heel({ now, p }) {
      // 近看地上一行大脚印（只画成一个个浅坑）：蛇咬在脚跟上，脚印也踩在蛇头上，两处都亮出红的伤
      const k = p.on; air(0.24, 100); hills(76, L, R, 0.6); ground(76, '#5a4738'); cracks(crackDust, 1, '40,28,26', 1.4);
      const sole = (x, y, r, z, e, a) => at(x, y, r, () => { g.scale(z, z * e); ell(0, 0, 44, 15); fill(`rgba(34,23,24,${a})`); ink('232,196,150', a, 1.6); g.beginPath(); g.ellipse(2, 3, 36, 9.5, 0, 0.3, Math.PI - 0.3); ink('232,196,150', 0.35 * a, 1); });
      sole(-150, 150, 0.12, 1, 1, 1); sole(-20, 214, 0.12, 1, -1, 1); sole(560, 230, 0.12, 1.1, -1, 1); sole(94, 146, 0.12, 1.02, 1, 1); const t = ease(cl(k * 2.2 - 0.2)); sole(lerp(170, 236, t), lerp(170, 206, t), 0.12, lerp(1.1, 1.3, t), -1, cl(t * 2));
      // 蛇从左下爬上来，头正到脚跟
      const bx = lerp(-90, 104, ease(cl(k * 1.6))), by = 252, [hx, hy] = serpent(bx, by, 136, 1, now * 0.6, 1, 1.45);
      const hit = ease(cl(k * 3 - 2)); if (hit > 0.01) { const cx = hx + 14, cy = hy - 22; haze(cx, cy, 44, 34, 1.5 * hit, RED); for (const d of [-5, 5]) { ell(cx + d, cy, 3, 3.6); fill(`rgba(${RED},${hit})`); } for (let n = 0; n < 7; n++) { const a = Math.PI + 0.35 + (n / 6) * (Math.PI - 0.7); seg(cx + Math.cos(a) * 15, cy + Math.sin(a) * 11, cx + Math.cos(a) * 23, cy + Math.sin(a) * 18, RED, hit, 2.4); } for (let n = 0; n < 5; n++) { const a = 0.5 + n * 0.5; seg(hx + Math.cos(a) * 16, hy + Math.sin(a) * 12, hx + Math.cos(a) * 25, hy + Math.sin(a) * 19, RED, hit, 2.4); } }
    },
    birth({ s, now, p }) {
      // 女人的光里有一点小小的光，一阵一阵的红圈往里收紧；最后小光出来了，她的光也暗了些
      const k = p.on, out = ramp(s, 4.6, 7), x = 200, y = 176; air(0.14, 230); hills(224, L, R, 0.7); ground(224, '#1b2438'); garden(224, 60, 1, now, null, 0.4); haze(x, y, 130, 110, 1, EVE);
      for (let n = 0; n < 6; n++) { const t = (now * 0.34 + n / 6) % 1, r = lerp(112, 30, t); for (let m = 0; m < 26; m++) { const a = (m / 26) * TAU + n, j = Math.sin(m * 5 + n) * 5; g.beginPath(); g.arc(x, y, Math.max(1, r + j), a, a + 0.17); ink(RED, 0.95 * Math.sin(Math.PI * t) * k * (1 - 0.75 * out), 2.4); } }
      haze(x, y, 44, 40, 1.2 - 0.4 * out, EVE); light(lerp(x + 10, x + 72, out), lerp(y + 6, y + 26, out), lerp(4, 6, out), GOLD, 1); if (out > 0.02) for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; seg(x + 72 + Math.cos(a) * 13, y + 26 + Math.sin(a) * 13, x + 72 + Math.cos(a) * 20, y + 26 + Math.sin(a) * 20, '255,232,176', out, 1.4); } light(x - 9, y - 3, 9 * (1 - 0.3 * out), EVE, 1 - 0.3 * out);
    },
    rule({ now, p }) {
      // 她的光朝他靠过去；他的光升高、变大，影子压在她上面
      const k = p.on, hx = 236, hy = lerp(222, 150, k), hr = lerp(6.6, 13, k), wx = lerp(110, 176, k), wy = lerp(222, 236, k); air(0.2, 220); hills(200, L, R, 0.8); ground(200, '#1b2438'); garden(200, 70, 1, now, (x, u) => u > 0.2 && Math.abs(x - 200) < 140, 0.5);
      for (let n = 0; n < 24; n++) { const q = (n / 24 + now * 0.05) % 1; ell(lerp(wx, hx, q), lerp(wy, hy, q) + 16 * Math.sin(Math.PI * q), 1.8, 1.8); fill(`rgba(${EVE},${0.95 * Math.sin(Math.PI * q)})`); }
      haze(hx, hy, 60 + 70 * k, 50 + 50 * k, 1.1); him(hx, hy, now, 1, hr); ell(wx, wy + 6, 58 * k, 22 * k); fill(`rgba(4,7,18,${0.42 * k})`); haze(wx, wy, 46, 34, 0.8, EVE); she(wx, wy, now, 1, lerp(6.6, 5, k));
    },
    field({ now, p }) {
      // 长得好好的地，从中间往外裂开、枯下去；接着荆棘和蒺藜一丛一丛冒出来
      const k = p.curse, t = p.thorn; air(lerp(0.6, 0.3, k), 190); hills(150, L, R, 0.8); ground(150, '#24384a'); g.fillStyle = `rgba(78,60,50,${0.92 * k})`; g.fillRect(L - 300, 151, R - L + 600, 600); cracks(SPLIT, k, '20,13,16', 2); if (1 - k > 0.02) garden(150, 128, 1 - 0.75 * k, now, (x, u) => Math.abs(x - 200) < 34 && u > 0.4, 1 - k);
      if (k > 0.02) for (let n = 0; n < 40; n++) { const x = L + n * 32, y = 176 + ((n * 37) % 100); see(k * (1 - t * 0.6), () => { shape([[x, y], [x + 3, y - 12, x + 12, y - 12]]); ink('176,146,110', 1, 1.6); }); }
      const q = (n) => ease(cl(t * 2.2 - n * 0.13)); [[60, 226, 1.15], [140, 204, 0.8], [306, 212, 0.95], [352, 254, 1.3], [250, 190, 0.6], [-60, 236, 1.3], [-190, 212, 1.1], [470, 226, 1.2], [600, 246, 1.3], [96, 276, 1.35], [728, 220, 1.1]].forEach(([x, y, z], n) => bramble(x, y, z * q(n % 6), now, n)); [[24, 256, 1], [112, 246, 0.95], [184, 206, 0.7], [284, 256, 1.1], [336, 206, 0.75], [-120, 250, 1.1], [-280, 236, 1.1], [420, 256, 1.1], [540, 220, 0.9], [680, 256, 1.1]].forEach(([x, y, z], n) => thistle(x, y, z * q((n + 2) % 6), now, n));
      him(200, 238, now, 1, 5.8, 1 - 0.6 * k);
    },
    toil({ s, now, p }) {
      // 太阳从这头走到那头，那人的光在带刺的地里一垄一垄翻土，汗珠落下；收下来不过一小捆麦、一张饼
      const k = ramp(s, 0.2, 7), a = Math.PI * (1 - k * 0.92), sx = 200 + Math.cos(a) * 176, sy = 176 - Math.sin(a) * 150; air(0.4 + 0.3 * Math.sin(a), 180); haze(sx, sy, 200, 120, 0.5, '240,160,96'); sun(sx, sy, 15, now, 1); hills(166, L, R, 0.9); ground(166, '#4e3c34');
      const X = lerp(56, 300, k), Y = [196, 222, 250]; Y.forEach((y, r) => { const z = 0.8 + r * 0.2; for (let n = 0; n < 62; n++) { const x = L + n * 20 + r * 6; if (x > X && x < 420) { seg(x, y, x + 8, y - 2, CLAY, 0.6, 1); continue; } g.beginPath(); g.arc(x, y + 3, 8 * z, Math.PI, TAU); fill('#6b5040'); ink(CLAY, 0.95, 1.1); } for (let n = 0; n < 6; n++) { const x = 24 + n * 52 + r * 17, m = ease(cl((X - x - 30) / 70)); if (m > 0.02 && x < 300) plant('wheat', x, y, 0.62 * m * z, now, n); } });
      for (const [x, y, z] of [[356, 214, 0.8], [330, 192, 0.55], [382, 252, 1], [-40, 262, 1], [520, 240, 1.1], [640, 220, 1], [-200, 240, 1.1]]) bramble(x, y, z, now, x); thistle(388, 210, 0.7, now); thistle(-100, 226, 0.9, now);
      const hoe = Math.sin(now * 3.2) * 0.4; at(X + 12, 226, hoe, () => { seg(0, 6, 16, -34, WOODC, 1, 3.2); path([[0, 6], [-4, 18], [6, 16]]); g.closePath(); fill('#8b93a8'); ink(LAMP, 1, 1); }); haze(X, 214, 50, 40, 1); him(X, 214, now, 1, 6.4, 0.7);
      for (let n = 0; n < 8; n++) { const t = (now * 0.7 + n / 8) % 1, dx = ((n * 5) % 8 - 3.5) * 4; at(X + dx * (1 + t * 0.6), 222 + t * 34, 0, () => { shape([[0, -5], [3.4, 0, 0, 3], [-3.4, 0, 0, -5]]); g.closePath(); fill(`rgba(190,222,255,${1 - t * 0.5})`); }); }
      const e = ramp(s, 5.6, 7.4); if (e > 0.01) see(e, () => { haze(110, 266, 60, 24, 0.9); at(92, 276, 0, () => { for (let n = -3; n <= 3; n++) { seg(n * 1.6, 0, n * 4.4, -26, GOLD, 1, 1.8); ell(n * 4.8, -29, 2.2, 4.6, n * 0.15); fill(`rgb(${GOLD})`); } seg(-7, -10, 7, -10, WOODC, 1, 2.6); }); ell(130, 270, 17, 7); fill('#b9824a'); ink('255,226,180', 1, 1.5); for (const d of [-7, 0, 7]) { ell(130 + d, 269, 1.8, 1); fill('#7a4e28'); } });
    },
    back({ now, p }) {
      // 和第 2 章捏人的那一幕倒过来：里面的光熄下去，那一团散开，落回地上
      const k = p.on, x = 200, y = 206; air(0.16, 210); hills(226, L, R, 0.7); ground(226, '#4a3d38'); cracks(SPLIT.slice(0, 22).map((c) => c.map(([a, b]) => [a, b + 34])), 0.8, '24,16,18', 1.4); glory(200, 14, 0.6, now, 60);
      ell(x, 238, 74, 11); fill('rgba(14,10,18,0.5)'); const life = 1 - ease(cl(k * 1.9)), g0 = 1 - 0.93 * ease(cl(k * 1.7 - 0.6)); light(x, y, 9 * life + 0.01, GOLD, life); see(1 - 0.85 * ease(cl(k * 2 - 1)), () => dust(x, y + (1 - g0) * 12, 30, g0, life, now)); if (k > 0.4) { shape([[118, 238], [160, 216, 200, 215], [240, 216, 282, 238]]); g.closePath(); see((k - 0.4) * 1.6, () => { fill('#7a5f4a'); ink(CLAY, 1, 1.4); for (let n = 0; n < 40; n++) { const q = ((n * 0.618) % 1) * 2 - 1; ell(200 + q * 70, 236 - (1 - q * q) * ((n * 7) % 17), 1.7, 1.3); fill(`rgba(${CLAY},0.95)`); } }); }
    },
    eve({ now, p }) {
      // 从她一点光往上分枝，一代一代的人都从这里来
      const k = p.on; air(0.24, 240); hills(256, L, R, 0.6); ground(256, '#1b2840'); garden(256, 40, 1, now, (x) => Math.abs(x - 200) < 30, 0.6); haze(200, 200, 300 * k, 200 * k, 0.5, EVE);
      const on = (gen) => ease(cl(k * 5.6 - gen + 0.4)); for (const [x, y, from, gen] of KIN) { if (from < 0) continue; const m = on(gen); if (m <= 0.01) continue; const [fx, fy] = KIN[from]; shape([[fx, fy], [lerp(fx, x, 0.75), lerp(fy, y, 0.3), x, y]]); ink('214,176,140', 0.8 * m, 4.4 - gen * 0.66); } for (const [x, y, from, gen] of KIN) if (from >= 0) { const m = on(gen); light(x, y, (4.6 - gen * 0.32) * m, (gen + from) % 2 ? GOLD : EVE, m); } haze(200, 238, 70, 46, 1.2, EVE); she(200, 238, now, 1, 9);
    },
    skins({ now, p }) {
      // 上面的光里落下两张皮子，放到两点光旁边；旧的叶子掉在地上
      const k = p.on, a = ease(cl(k * 1.7)), f = ease(cl(k * 2.4 - 1.4)); air(0.24, 210); hills(190, L, R, 0.8); ground(190, '#1f2d42'); garden(190, 80, 1, now, (x, u) => Math.abs(x - 200) < 130, 0.6); glory(200, 14, 1, now, 80); for (const [x, y, r] of [[96, 268, 0.6], [128, 276, -0.8], [258, 276, 0.4], [300, 268, 2]]) E.figLeaf(x, y, 0.72 * cl(k * 3), r, 0.9);
      [[134, GOLD, '#7d5c3e'], [266, EVE, '#94744f']].forEach(([x, c, hide], n) => { const y = 214; haze(x, y, 80, 60, 1, c); light(x, y, 9.5, c, 1); ring(x, y, 17, c, 0.8, 1.2); if (a > 0.01) see(cl(k * 4), () => pelt(lerp(200 + (n ? 40 : -40), x + (n ? 66 : -66), a), lerp(92, y + 22, a), lerp(0.7, 1.05, a), 0.42 * f, hide)); });
    },
    reach({ now, p }) {
      // 生命树在右边亮着，那人的光朝它挪过去；一道光拦在中间
      const k = p.on, x = lerp(60, 132, ease(cl(k * 1.6))), w = ease(cl(k * 2.4 - 1.3)); mid(now, 0.36); ell(292, 242, 58, 9); fill('rgba(8,14,26,0.5)'); tree('life', 292, 240, 200, now, { glow: 1.3 }); glory(176, -2, 1, now, 70); she(40, 252, now, 1, 5.6); him(x, 246, now, 1, 7);
      for (let q = 0; q < 1; q += 0.09) { const m = cl(k * 3 - q * 2) * (1 - w * 0.8); ell(lerp(x + 12, 236, q), lerp(238, 176, q), 2, 2); fill(`rgba(${GOLD},${m})`); }
      if (w > 0.01) { haze(192, 170, 34, 150, 1.6 * w, '255,240,204'); haze(192, 170, 90, 170, 0.7 * w, '255,240,204'); }
    },
    gate({ now, p }) {
      // 左边是园子，右边（东边）是要去耕种的荒地；两点光一路走出去。后来园子口立起两双光的翅膀
      const k = ease(p.go), w = p.wing; air(0.34, 190); haze(-40, 150, 380, 120, 0.8, '255,232,176'); hills(150, L, R, 0.9); ground(150, '#22384a'); { const q = g.createLinearGradient(130, 0, 230, 0); q.addColorStop(0, 'rgba(78,60,50,0)'); q.addColorStop(1, 'rgba(78,60,50,1)'); g.fillStyle = q; g.fillRect(130, 151, R - 130 + 300, 600); } cracks(SPLIT.filter((c) => c[0][0] > 200), 1, '24,16,18', 1.6);
      garden(150, 128, 1, now, (x) => x > 128, 1); tree('life', 34, 206, 150, now, { glow: 1.1 }); for (const [x, y, z, kind] of [[96, 184, 1.4, 'round'], [118, 216, 1.7, 'fruit'], [-60, 206, 1.9, 'fruit'], [-160, 214, 2, 'palm'], [-270, 208, 2, 'fruit'], [-370, 216, 2, 'round']]) plant(kind, x, y, z, now, x);
      for (const [x, y, z] of [[352, 206, 0.8], [300, 186, 0.55], [480, 230, 1.1], [600, 210, 1], [720, 240, 1.2]]) bramble(x, y, z, now, x); thistle(268, 200, 0.6, now); thistle(420, 256, 1, now);
      const road = (x) => 250 + 8 * Math.sin(x * 0.02), hx = lerp(70, 330, k), sx = hx - 34, st = []; for (let x = 60; x < 330; x += 13) st.push([x, road(x)]); steps(st, (sx - 60) / 270); him(hx, road(hx) - 6, now, 1, 6.4, 0.6); she(sx, road(sx) - 3, now, 1, 6, 0.8);
      if (w > 0.01) { const o = ease(w); wings(128, 188, 0.86 * lerp(0.5, 1, o), now, o); wings(196, 236, 1.05 * lerp(0.5, 1, o), now + 2, o); }
    },
    sword({ now, p }) {
      // 园子口：一把发出火焰的剑四面转；后面一条路通到生命树，走不进去了
      const k = p.on, x = 200, y = 194, a = now * 1.1 - 0.6; air(0.2, 180); hills(140, L, R, 0.8); ground(140, '#1e3040'); garden(140, 130, 1, now, (px, u) => Math.abs(px - 200) < 30 + 130 * u || (Math.abs(px - 200) < 130 && u < 0.2), 0.75); path([[192, 150], [208, 150], [300, 310], [100, 310]]); g.closePath(); fill('#5a4a3e'); ink(CLAY, 0.9, 1.4); tree('life', 200, 154, 124, now, { glow: 1.4 }); veil('5,8,19', 0.25 * k);
      wings(40, 226, 1, now, ease(cl(k * 2 + 0.4))); wings(360, 226, 1, now + 2, ease(cl(k * 2 + 0.4))); wings(-140, 226, 1, now, 1); wings(540, 226, 1, now, 1);
      const L0 = 74 * ease(cl(k * 1.6)); haze(x, y, 150, 130, 1.4 * k, '255,160,80'); for (let n = 1; n < 26; n++) { const t = a - n * 0.105; for (const r of [0.96, 0.72]) { g.beginPath(); g.arc(x, y, Math.max(0.1, L0 * r), t, t + 0.12); ink(n < 9 ? '255,220,140' : '240,130,70', (1 - n / 26) * k * (r > 0.9 ? 1 : 0.6), r > 0.9 ? 5 : 3); } }
      if (L0 > 2) at(x, y, a, () => { for (let n = 0; n < 13; n++) { const q = n / 13, fx = 16 + q * (L0 - 14), h = (15 - q * 5) * (0.7 + 0.3 * Math.sin(now * 9 + n * 2)); for (const e of [-1, 1]) { shape([[fx - 5, e * 4], [fx - 8, e * (4 + h * 0.6), fx - 10, e * (5 + h)], [fx + 3, e * (4 + h * 0.4), fx + 6, e * 4]]); g.closePath(); fill(n % 2 ? 'rgba(255,196,96,0.95)' : 'rgba(240,120,60,0.95)'); } } shape([[10, -5], [L0 * 0.35, -3, L0 * 0.6, -9], [L0 * 0.85, -9, L0 + 4, 0], [L0 * 0.85, 9, L0 * 0.6, 9], [L0 * 0.35, 3, 10, 5]]); g.closePath(); fill('#ffe9bd'); ink('255,250,232', 1, 1.6); seg(14, 0, L0 - 4, 0, '190,120,60', 0.9, 1.4); path([[10, -8], [10, 8]]); ink('214,150,80', 1, 4); seg(-10, 0, 9, 0, '150,100,60', 1, 6); shape([[-10, -7], [-17, 0, -10, 7]]); g.closePath(); fill('#d69650'); ink('255,232,176', 1, 1.2); });
    },
  };
};
const crackDust = crackle(9, 40, 96, 294);

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
