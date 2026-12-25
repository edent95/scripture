// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马可福音》第 15 章故事版的画面：总督府、紫袍和荆棘、各各他、正午的黑暗、裂开的幔子、岩石里的墓。
// 光的说法照第 13、14 章和路加福音第 23 章：耶稣 金，祭司长 淡紫，兵丁 红，彼拉多 紫加一条窄金额带，巴拉巴 灰褐，古利奈人西门 青，约瑟 草绿，妇女 很浅的粉。
// 受难照路加福音的克制：不画人、不画血、不画钉子。各各他只有木架的影子、一点光、布和灯；断气 = 光只剩一圈。
// 墓、圆石头、木架写在这里，第 16 章从这里拿（tombKit）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, KING, LEAF, RND, STONE, WOOD } from './luke-19.js';
import { PHAR } from './luke-22.js';
import { SUN, WOMAN, markProps } from './mark-13.js';

export const LINEN = '244,238,222', JOSEPH = '178,216,112', SIMON = '120,206,190', BARA = '190,158,122';

export const BEATS = [
  { at: '一到清早', set: 'lead', dur: 6.5, p: {} },
  { at: '你是犹太人的王吗', set: 'hall', dur: 6, p: { q: 1 } },
  { at: '祭司长告了他许多事', set: 'hall', dur: 7, p: { q: 1, many: 1, z: 1.4, cx: 172, cy: 204 } },
  { at: '彼拉多觉得很惊奇', set: 'hall', dur: 6, p: { q: 0, many: 0.25, still: 1, z: 1.7, cx: 216, cy: 196 } },
  { at: '有一个叫巴拉巴的人', set: 'prison', dur: 6.5, p: {} },
  { at: '群众上去', set: 'square', dur: 6, p: { come: 1 } },
  { at: '出于嫉妒', set: 'square', dur: 7, p: { come: 1, offer: 1, envy: 1, z: 1.35, cx: 220, cy: 150 } },
  { at: '祭司长却煽动群众', set: 'stir', dur: 7, p: {} },
  { at: '你们要我怎么处置', set: 'square', dur: 6, p: { come: 1, offer: 1, red: 1, hand: 1 } },
  { at: '他做了什么恶事', set: 'shout', dur: 7.5, p: {} },
  { at: '彼拉多想讨好群众', set: 'free', dur: 7, p: {} },
  { at: '又把全营的兵都叫来', set: 'cohort', dur: 6, p: {} },
  { at: '他们给他穿上紫袍', set: 'robe', dur: 7.5, p: {} },
  { at: '他们拿一根芦苇', set: 'reed', dur: 6.5, p: {} },
  { at: '戏弄完了', set: 'out', dur: 7, p: {} },
  { at: '有一个古利奈人西门', set: 'simon', dur: 8, p: {} },
  { at: '一个叫各各他的地方', set: 'skull', dur: 6.5, p: {} },
  { at: '没药调的酒', set: 'myrrh', dur: 6.5, p: {} },
  { at: '这时是第三时', set: 'cross', dur: 7.5, p: { up: 1 } },
  { at: '抽签分他的衣服', set: 'lots', dur: 7, p: {} },
  { at: '写着他罪状的牌子上', set: 'sign', dur: 6.5, p: {} },
  { at: '把两个强盗和他一起', set: 'cross', dur: 7, p: { up: 1, two: 1 } },
  { at: '路过的人辱骂他', set: 'cross', dur: 7.5, p: { up: 1, two: 1, pass: 1, z: 1.25, cx: 200, cy: 170 } },
  { at: '他救了别人', set: 'others', dur: 7.5, p: {} },
  { at: '全地都黑暗了', set: 'dark', dur: 8, p: {} },
  { at: '以罗伊，以罗伊', set: 'cry', dur: 8, p: {} },
  { at: '他在叫以利亚呢', set: 'elijah', dur: 7, p: {} },
  { at: '把海绵蘸满了酸酒', set: 'sponge', dur: 7, p: {} },
  { at: '就断了气', set: 'end', dur: 8, p: {} },
  { at: '圣殿里的幔子', set: 'veil', dur: 7.5, p: {} },
  { at: '这个人真是上帝的儿子', set: 'centurion', dur: 8, p: {} },
  { at: '还有一些妇女远远地看着', set: 'women', dur: 7, p: {} },
  { at: '她们就跟随他、服侍他', set: 'served', dur: 7.5, p: {} },
  { at: '那天是预备日', set: 'eve', dur: 7, p: {} },
  { at: '亚利马太的约瑟来了', set: 'joseph', dur: 7, p: {} },
  { at: '彼拉多很惊讶耶稣已经死了', set: 'asked', dur: 7, p: {} },
  { at: '约瑟买了细麻布', set: 'linen', dur: 7.5, p: {} },
  { at: '又滚过一块石头来', set: 'tomb', dur: 8, p: { shut: 1 } },
  { at: '都看见了安放他的地方', set: 'tomb', dur: 8, p: { shut: 1, watch: 1, z: 1.25, cx: 176, cy: 168 } },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), hall: { q: 0, many: 0, still: 0, ...CAM }, square: { come: 0, offer: 0, envy: 0, red: 0, hand: 0, ...CAM }, cross: { up: 0, two: 0, pass: 0, ...CAM }, tomb: { shut: 0, watch: 0, ...CAM } };

/** 墓、圆石头、木架：第 15、16 章共用 */
export const tombKit = (K, U) => {
  const { g, at, ell, fill, ink, path, seg } = K, { box, fade, haze, quad, shape } = U;
  /** 木架：一根直柱，一根横木。脚在 (x, y)，高 h；rot 往一边倒多少；sign 上面的牌子 */
  const cross = (x, y, h, { a = 1, rot = 0, sign = 0, dark = 0 } = {}) => fade(a, () => at(x, y, rot, () => { const w = h * 0.07, m = -h * 0.77, b = h * 0.32, c = dark ? '#141220' : '#4c382a', e = dark ? '120,104,110' : WOOD; box(-w / 2, -h, w, h, c, e, 1, 1.3); box(-b, m - w / 2, b * 2, w, c, e, 1, 1.3); if (!dark) for (const d of [-0.2, 0.2]) { seg(w * d, -h + 3, w * d, -4, WOOD, 0.4, 0.7); seg(-b + 3, m + w * d, b - 3, m + w * d, WOOD, 0.4, 0.7); } if (sign > 0.01) fade(sign, () => box(-h * 0.1, -h - h * 0.03, h * 0.2, h * 0.09, '#c0ab7c', '255,240,204', 1, 1)); }));
  /** 圆石头：凿平的一大块，侧立着 */
  const disc = (x, y, r, roll = 0) => { ell(x + r * 0.13, y, r, r); fill('#3a4058'); ink(STONE, 0.7, 1); ell(x, y, r, r); fill('#565970'); ink(STONE, 1, 1.6); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 9], t = a * TAU + roll, q = Math.sqrt(b) * r * 0.86, px = x + Math.cos(t) * q, py = y + Math.sin(t) * q; seg(px, py, px + 3 + c * 5, py - 2 - c * 2, STONE, 0.45, 0.8); } };
  /** 石壁上凿出来的墓：门槛中间在 (x, y)。shut 1 石头挡着，0 滚在左边 */
  const tomb = (x, y, k, { shut = 0, glow = 0, inside } = {}) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-170, 4], [-160, -52, -112, -70], [-84, -100, -40, -98], [0, -118, 48, -102], [96, -98, 118, -64], [156, -46, 170, 4]]); g.closePath(); fill('#2a3250'); ink(STONE, 1, 1.5);
    for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 50], px = -140 + a * 280, py = -8 - b * (90 - Math.abs(px) * 0.45); if (Math.abs(px) < 36 && py > -62) continue; path([[px, py], [px + 7 + c * 8, py - 5 - c * 4], [px + 17 + c * 8, py + 1]]); ink(STONE, 0.32, 0.8); }
    for (const e of [-134, -112, 104, 126]) for (const d of [-1, 0, 1]) seg(e, 0, e + d * 5, -11, LEAF, 0.8, 1);
    box(-28, -52, 56, 52, '#363d5c', STONE, 0.9, 1.3); box(-20, -45, 40, 45, '#070b17', STONE, 1, 1.5); if (glow > 0.01) { haze(0, -22, 60 * glow + 1, 48 * glow + 1, glow, HOLY); g.fillStyle = `rgba(${HOLY},${0.55 * glow})`; g.fillRect(-19, -44, 38, 44); } inside?.();
    quad([[-98, 0], [42, 0], [42, 7], [-98, 7]], '#1b2240', STONE, 0.8, 1); disc(lerp(-62, 1, shut), -25, 27, shut * 2.3);
  });
  /** 摊平在石台上的细麻布：一点不隆起 */
  const cloths = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, 4, 90, 18, 0.6, LINEN); quad([[-76, 0], [76, 0], [82, 8], [-82, 8]], '#d6cfbb', '255,250,238', 1, 1.4); for (const e of [-50, -22, 8, 36, 60]) seg(e, 1, e * 1.07, 7, '130,120,104', 0.7, 1); });
  return { cross, disc, tomb, cloths };
};

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const M = markProps(K), { box, coin, colonnade, cup, curve, dais, day, dis, fade, far, flat, foe, folk, gaze, gold, ground, haze, house, jerusalem, lamp, line, mat, moon, olive, one, peter, planks, priest, prints, quad, rings, road, room, say, shape, spear, sun, temple, tufts, wall, wom } = M;
  const { cross, disc, tomb, cloths } = tombKit(K, M);
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  const rope = (x, y, a = 1) => { ell(x + 5, y + 19, 13, 3.4); ink('222,190,140', a, 2); ell(x + 7, y + 20, 9, 2.2); ink('222,190,140', a * 0.8, 1.6); g.beginPath(); g.moveTo(x + 18, y + 19); g.quadraticCurveTo(x + 26, y + 25, x + 34, y + 19); ink('222,190,140', a, 2); }; // 松松一圈放在地上，不压在光上
  const bound = (x, y, now, r = 7.4) => { gold(x, y, now, r, 1, 1); rope(x, y); };
  const pilate = (x, y, now, r = 6.6) => M.king(x, y, r, 1, now);
  /** 总督府前面：台子、台阶、柱子 */
  const front = (now) => { day(0.35); far(120, 0.6); wall(L, 40, 1240, 118, '#2b3554', 15); box(L, 32, 1240, 9, '#4a5170', STONE, 1, 1.4); colonnade(236, 420, 158, 96, 40); box(222, 158, 210, 10, '#4a5170', STONE, 1, 1.3); for (let n = 0; n < 4; n++) box(214 - n * 9, 168 + n * 8, 226 + n * 18, 8.4, '#3c4664', STONE, 1, 1.1); ground(200, '#1d2540'); };
  const Q = 246, hillY = (x) => Q - 62 * Math.exp(-(((x - 200) / 150) ** 2));
  /** 光秃秃的石头小山 */
  const mount = (c = '#1f2846', ln = STONE) => { const P = []; for (let x = L; x <= R; x += 6) P.push([x, hillY(x) + Math.sin(x * 0.11) * 1.6]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(P); ink(ln, 0.85, 1.5); for (let n = 0; n < 46; n++) { const [a, b, d] = RND[n + 70], x = -60 + a * 520, y = hillY(x) + 9 + b * 54; path([[x, y], [x + 6 + d * 6, y - 4], [x + 15 + d * 8, y + 2]]); ink(ln, 0.32, 0.8); } };
  /** 立在山上的那一根，他是横木中间的那点光 */
  const him = (now, a = 1, h = 118, y = 186) => { cross(200, y, h, { sign: 1 }); haze(200, y - h * 0.77, 80 * a, 60 * a, a); light(200, y - h * 0.77, 6.6, GOLD, a); };
  /** 荆棘编的圈，平放在地上。w 编好多少 */
  const thorns = (x, y, r, a = 1, w = 1) => { for (let m = 0; m < 3; m++) { const P = []; for (let n = 0; n <= 40 * w; n++) { const t = (n / 40) * TAU; P.push([x + Math.cos(t) * (r + Math.sin(t * 7 + m * 2.1) * 2.6), y + Math.sin(t) * (r * 0.42 + Math.sin(t * 7 + m * 2.1) * 1.6)]); } if (P.length > 1) line(P, m ? '150,112,70' : '196,156,104', a, 2.4); } for (let n = 0; n < 20 * w; n++) { const t = (n / 20) * TAU, e = n % 2 ? 9 : 6; seg(x + Math.cos(t) * r, y + Math.sin(t) * r * 0.42, x + Math.cos(t + 0.12) * (r + e), y + Math.sin(t + 0.12) * r * 0.42 - e * 0.5, '226,196,150', a, 1.4); } };
  /** 紫袍：平平摊在地上 */
  const robeFlat = (x, y, k = 1, u = 1) => at(x, y, 0, () => { g.scale(k * lerp(0.2, 1, u), k); path([[-58, -9], [56, -10], [70, 9], [24, 12], [-18, 10], [-70, 12]]); g.closePath(); fill('#5a2a78'); ink('224,190,250', 1, 1.7); for (const e of [-38, -14, 12, 38]) seg(e, -8, e * 1.18, 9, '224,190,250', 0.5, 1.2); seg(-68, 8, 68, 5, GOLD, 0.8, 1.3); });

  return {
    lead({ s, now }) {
      day(0.12 + 0.3 * ramp(s, 0, 6)); dawn(0.5); far(140); ground(148, '#1a2240'); wall(L, 60, 560, 96, '#28324f', 14); box(L, 52, 568, 9, '#4a5170', STONE, 1, 1.3); box(46, 96, 40, 60, '#0c1224', STONE, 1, 1.6); wall(300, 40, 520, 116, '#303b5e', 14); box(292, 32, 536, 9, '#4a5170', STONE, 1, 1.4); for (const x of [326, 372, 420]) box(x, 60, 10, 96, '#46506e', STONE, 1, 1.1);
      const P = curve([66, 170], [110, 236], [220, 250], [350, 178]), t = ramp(s, 0.3, 6); road(P, 22, 18); for (let n = 0; n < 9; n++) { const q = t * 0.86 + 0.1 - n * 0.055; if (q < 0.01) continue; const [x, y] = P(Math.min(0.99, q)); if (n === 3) bound(x, y - 6, now, 7); else if (n < 6) { foe(x, y - 6 + (n % 2) * 9, 4.6); spear(x + 5, y + 6, 38, 0); } else priest(x, y - 6 + (n % 2) * 8, 5); } pilate(364, 140, now, 6);
    },
    hall({ s, now, p, B }) {
      cam(p, () => {
        room(now, { FY: 176 }); for (const x of [30, 128, 366]) box(x, 60, 13, 116, '#46506e', STONE, 1, 1.1); dais(290, 160, 1); pilate(250, 142, now, 7.6); bound(150, 214, now, 8); for (const x of [120, 180]) { foe(x, 220, 5); spear(x + (x < 150 ? -8 : 8), 232, 52, 0); }
        if (p.q > 0.02) { say(250, 142, Math.atan2(68, -96), now, KING, p.q * (1 - p.many), 76, 14, 0.35); g.setLineDash([4, 3]); ell(206, 196, 17, 5.6);  ink(GOLD, p.q * (1 - p.many) * ramp(s, 1.6, 3.2), 2); g.setLineDash([]); } // 「你是王吗」：旁边一个虚线的冠
        const E = [[40, 214], [62, 240], [92, 262], [214, 258], [250, 246], [34, 256]]; E.forEach(([x, y], n) => { priest(x, y, 5.4); if (p.many > 0.02) say(x, y, Math.atan2(214 - y, 150 - x), now * 1.3 + n * 0.7, n % 2 ? PHAR : FOE, p.many, Math.hypot(150 - x, 214 - y) - 18, 13, 0.4); });
        if (p.many > 0.02 && p.still < 0.5) say(250, 142, Math.atan2(68, -96), now, KING, p.many * ramp(s, 3.6, 5), 80, 14, 0.35);
        if (p.still > 0.02) { haze(150, 210, 90 * p.still, 66 * p.still, 1.2); for (let n = 0; n < 3; n++) ring(150, 214, 24 + n * 11, HOLY, p.still * (0.7 - n * 0.2), 1.3); gaze(244, 148, 162, 206, KING, p.still, 0.1, 0.8, 8); }
      });
    },
    prison({ s, now }) {
      g.fillStyle = '#10172c'; g.fillRect(L, -400, R - L, 1100); wall(L, -90, 1240, 330, '#222b48', 18); quad([[100, 60], [300, 60], [300, 236], [100, 236]], '#070b17', STONE, 1, 2); ground(236, '#1a2140'); haze(200, 170, 120, 70, 0.6, BARA);
      [[140, 204], [168, 214], [238, 212], [264, 200], [152, 182], [250, 178]].forEach(([x, y], n) => { one(x, y + Math.sin(now + n) * 0.7, BARA, 4.6, 0.7); g.beginPath(); g.moveTo(x, y + 6); g.quadraticCurveTo(x + (x < 200 ? -10 : 10), y + 20, x < 200 ? 106 : 294, 226); ink(STONE, 0.6, 1.4); }); one(200, 192, BARA, 8.4, 1); ring(200, 192, 14, BARA, 0.8, 1.5); rope(200, 194); // 中间最亮的那个是巴拉巴
      for (let n = 0; n < 9; n++) box(108 + n * 22.6, 60, 5.4, 176, '#4a3826', WOOD, 1, 1.1); for (const y of [92, 152, 214]) box(100, y, 200, 6, '#5a4430', WOOD, 1, 1.1); lamp(60, 116, now, 1, 1); foe(344, 214, 6); spear(356, 236, 90, 0); foe(56, 214, 6); spear(44, 236, 90, 0);
    },
    square({ s, now, p }) {
      cam(p, () => {
        front(now); dais(330, 146, 0.72); pilate(300 + p.hand * 6, 134 + p.hand * 6, now, 6.4); if (p.offer > 0.01) { bound(lerp(400, 262, p.offer), 146, now, 7); for (const e of [-20, 20]) foe(lerp(400, 262, p.offer) + e, 152, 4.4); say(300, 134, Math.PI * 0.94, now, KING, p.offer * (1 - p.hand), 26, 12, 0.4); }
        if (p.hand > 0.02) { gaze(302, 142, 274, 147, KING, p.hand, 0, 1, 4); g.setLineDash([4, 3]); ell(214, 126, 17, 5.6);  ink(GOLD, p.hand, 1.8); g.setLineDash([]); say(302, 142, Math.PI * 0.72, now, KING, p.hand, 90, 14, 0.5); }
        for (let n = 0; n < 54; n++) { const [a, b] = RND[n + 20], tx = -20 + (n % 11) * 40 + a * 24, ty = 216 + Math.floor(n / 11) * 15 + b * 6, k = cl(p.come * 1.3 - a * 0.3), x = lerp(tx - 210, tx, k), y = lerp(ty + 34, ty, k); one(x, y, a < p.red * 0.75 ? FOE : LAMP, 4, 0.95); } for (const [x, y] of [[150, 176], [176, 186], [204, 178], [128, 190]]) { priest(x, y, 5); if (p.envy > 0.02) { const P = []; for (let q = 0; q <= p.envy; q += 0.06) P.push([lerp(x, 254, q), lerp(y, 148, q) - Math.sin(q * Math.PI) * 14 + Math.sin(q * 12 + now * 1.4 + x) * 3]); if (P.length > 1) { line(P, '172,214,110', p.envy * 0.9, 1.6); } } } // 嫉妒：几条青黑的线缠过去
      });
    },
    stir({ s, now }) {
      day(0.2); ground(96, '#1b2340'); far(90, 0.5); const S = [[104, 176], [212, 150], [296, 206], [168, 236]], k = ramp(s, 0.6, 6.4); S.forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const q = (now * 0.26 + m / 3 + n * 0.2) % 1; ell(x, y, 10 + q * 70, 6 + q * 40); ink(FOE, 0.75 * (1 - q), 1.5); } }); // 祭司长走进人群里，走到哪里，哪里就红起来
      for (let n = 0; n < 130; n++) { const [a, b] = RND[n + 30], x = -200 + ((n * 0.618) % 1) * 800, y = 112 + ((n % 13) / 13) * 150 + b * 9, d = Math.min(...S.map(([u, v]) => Math.hypot(x - u, (y - v) * 1.6))), q = ramp(k, d / 260, d / 260 + 0.18); one(x, y - q * Math.abs(Math.sin(now * 4 + n)) * 4, q > 0.5 ? FOE : LAMP, 3.4 + (y - 100) * 0.01, 0.9); } S.forEach(([x, y]) => { haze(x, y, 26, 20, 1, PHAR); priest(x, y, 7); });
    },
    shout({ s, now }) {
      day(0.2 - 0.18 * ramp(s, 0, 4)); ground(150, '#1c2039'); const k = ramp(s, 2.6, 7); wall(L, 26, 1240, 126, '#262f4c', 15); // 喊声越大，墙上木架的影子就越大
      fade(k * 0.95, () => { const h = lerp(40, 118, k), w = h * 0.11; box(200 - w / 2, 150 - h, w, h, '#05070f', FOE, 0.7, 1.2); box(200 - h * 0.32, 150 - h * 0.82, h * 0.64, w, '#05070f', FOE, 0.7, 1.2); box(200 - w / 2 + 0.8, 150 - h * 0.83, w - 1.6, w + 2, '#05070f'); }); const loud = s > 4 ? 1 : 0.55; for (let n = 0; n < 66; n++) { const [a, b] = RND[n + 50], x = -30 + (n % 13) * 37 + a * 18, y = 198 + Math.floor(n / 13) * 17 + b * 5, j = Math.abs(Math.sin(now * 5 + n)) * 6 * loud; one(x, y - j, FOE, 4, 0.95); if (n % 4 === 0) for (let m = 0; m < 2; m++) { const q = (now * 0.55 + m / 2 + a) % 1; g.beginPath(); g.arc(x, y - j, 9 + q * 40 * loud, -Math.PI * 0.72, -Math.PI * 0.28); ink(FOE, 0.9 * (1 - q), 1.8); } } pilate(330, 164, now, 6.4); bound(74, 166, now, 6.6);
    },
    free({ s, now }) {
      front(now); const t = ramp(s, 0.8, 5), u = ramp(s, 2.4, 6.6); pilate(330, 146, now, 6); for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 20]; folk(-60 + (n % 9) * 30 + a * 14, 212 + Math.floor(n / 9) * 16 + b * 5, 4); } const bx = lerp(262, 142, t), by = lerp(178, 212, t); prints((q) => [lerp(262, bx + 6, q), lerp(192, by + 12, q)], t, BARA, 1, 0.12); haze(bx, by, 34, 28, 0.9, BARA); one(bx, by, BARA, 7, 1); // 他走进人群里
      box(392, 96, 44, 62, '#070b17', STONE, 1, 1.5); const gx = lerp(290, 410, u); fade(1 - 0.75 * ramp(u, 0.7, 1), () => { bound(gx, 148, now, 7); foe(gx - 20, 152, 4.6); foe(gx + 20, 152, 4.6); spear(gx - 26, 160, 44, 0); }); for (let n = 0; n < 3; n++) { const q = ramp(s, 5 + n * 0.35, 5.8 + n * 0.35); if (q > 0) { g.beginPath(); g.moveTo(376, 104 + n * 14); g.quadraticCurveTo(396, 96 + n * 14, 376 + 44 * q, 112 + n * 14); ink(FOE, 0.9 * q, 1.8); } }
    },
    cohort({ s, now }) {
      day(0.25); far(60, 0.4); wall(L, 40, 1240, 92, '#2b3554', 15); box(L, 32, 1240, 9, '#4a5170', STONE, 1, 1.4); for (const x of [-60, 60, 180, 300, 420]) { box(x, 66, 40, 66, '#0c1224', STONE, 1, 1.5); } g.fillStyle = '#1d2643'; g.fillRect(L, 132, R - L, 600); seg(L, 132, R, 132, STONE, 0.8, 1.2); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 90]; ell(L + a * 1240, 146 + b * 130, 13 + c * 10, 4); ink(STONE, 0.16, 0.8); }
      const k = ramp(s, 0.2, 5); for (let r = 0; r < 4; r++) { const N = 14 + r * 5; for (let n = 0; n < N; n++) { const t = (n / N) * TAU + r * 0.2, X = 200 + Math.cos(t) * (62 + r * 34), Y = 204 + Math.sin(t) * (26 + r * 14), q = ramp(k, r * 0.12 + (n % 5) * 0.05, 0.5 + r * 0.12 + (n % 5) * 0.05), x = lerp(X + Math.cos(t) * 330, X, q), y = lerp(150 + Math.max(0, Math.sin(t)) * 170, Y, q); foe(x, y, 3.8, q); if (Y < 206 && n % 2) spear(x + 4, y + 8, 34, 0, q); } } haze(200, 204, 60, 34, 0.9); bound(200, 204, now, 7.4);
    },
    robe({ s, now }) {
      room(now, { FY: 186 }); const k = ramp(s, 0.4, 2.4), u = ramp(s, 1.6, 3.4), w = ramp(s, 3, 5.6); haze(200, 196, 110, 76, 1); gold(200, 196, now, 11); // 紫袍摊在一边，荆棘编的圈放在另一边；他在中间，什么也没有加上去
      haze(84, 226, 80 * u + 1, 30 * u + 1, 0.8 * u, KING); robeFlat(84, 226, 0.96, u); for (const e of [-1, 1]) foe(lerp(84 + e * 14, 84 + e * 72, u) - (1 - k) * 120, 206, 5.6); haze(320, 228, 50, 26, 0.6 * w, '226,196,150'); if (w > 0.01) thorns(320, 228, 30, 1, w); { const t = w * TAU; foe(320 + Math.cos(t) * 52, 216 + Math.sin(t) * 26, 5.6); }
      for (const [a, b] of [[142, 252], [176, 258], [226, 258], [260, 252]]) { const q = ramp(s, 5, 6.2); foe(a, b, 5); say(a, b, Math.atan2(196 - b, 200 - a), now + a, FOE, q, 34, 10, 0.4); }
    },
    reed({ s, now }) {
      room(now, { FY: 186 }); g.fillStyle = 'rgba(5,7,18,0.3)'; g.fillRect(L, -400, R - L, 1100); haze(200, 176, 120, 80, 1); gold(200, 176, now, 11); robeFlat(26, 252, 0.7); thorns(376, 250, 20, 1); // 芦苇横着抽在地上；右边的红光一上一下地假拜
      const h = Math.max(0, Math.sin(s * 2.175)), a = lerp(-0.95, 0.02, h * h); foe(98, 222, 7); at(98, 222, a, () => { seg(8, 0, 142, 0, '206,214,130', 1, 3.8); shape([[142, -3], [158, -8, 172, 0], [158, 8, 142, 3]]); g.closePath(); fill('#8a6a44'); ink('226,196,150', 1, 1.1); }); if (h > 0.85) for (const [e, f] of [[-34, -6], [-18, -11], [0, -13], [18, -11], [34, -6]]) seg(214 + e * 0.8, 232 + f * 0.4, 214 + e * 1.3, 232 + f * 1.3, FOE, 1, 2.1);
      [[292, 214], [318, 232], [346, 212], [300, 250], [340, 248]].forEach(([u, v], n) => foe(u, v + Math.sin(now * 2.2 + n * 0.5) * 9, 5.6));
    },
    out({ s, now }) {
      day(0.4); far(150); ground(156, '#1e2744'); wall(L, 40, 590, 122, '#2b3554', 15); box(L, 32, 598, 9, '#4a5170', STONE, 1, 1.4); box(104, 74, 58, 88, '#0c1224', STONE, 1, 1.8); const t = ramp(s, 1.4, 6.6), P = curve([132, 172], [150, 240], [250, 232], [386, 186]); road(P, 26, 16); haze(70, 230, 60, 24, 0.7, KING); robeFlat(70, 230, 0.8); // 紫袍丢在地上；他穿回自己的衣服，被带出门
      for (let n = 0; n < 7; n++) { const q = t * 0.8 + 0.12 - n * 0.05; if (q < 0.01) continue; const [x, y] = P(q); if (n === 2) { gold(x, y - 7, now, 7.4, 1, 1); } else { foe(x, y - 5 + (n % 2) * 9, 4.6); spear(x + 5, y + 6, 40, 0); } }
    },
    simon({ s, now }) {
      day(0.5); far(116); ground(122, '#1f2947'); jerusalem(16, 150, 0.44, now, { lit: 0.5 }); house(368, 146, 0.42, now, { stair: 0, lit: 1 }); tufts(150, 110, now, 60); for (const [x, k] of [[300, 0.6], [410, 0.7], [440, 0.8]]) olive(x, 140, k, now); const P = curve([-60, 252], [120, 226], [250, 246], [372, 152]); road(P, 30, 9); const t = ramp(s, 0, 2.8), u = ramp(s, 3.6, 8); // 从乡下来的人，迎面碰上；横木换到他肩上
      const [ax, ay] = P(lerp(0.96, 0.52, t)), bx = lerp(120, 158, u), S = [lerp(ax, bx + 30, ramp(s, 2.8, 3.8)), lerp(ay - 8, 218, ramp(s, 2.8, 3.8))]; const X = s < 3.2 ? lerp(40, 118, ramp(s, 0, 2.8)) : bx, cx = lerp(X, S[0], ramp(s, 3.2, 4.2)); at(cx, 214, -0.42, () => { box(-58, -14, 116, 8, '#5a4230', WOOD, 1, 1.4); for (const d of [-11.5, -8.6]) seg(-54, d, 54, d, WOOD, 0.45, 0.7); }); gold(X, 224, now, 7.4); haze(S[0], S[1], 34, 28, 0.9, SIMON); one(S[0], S[1] + 6, SIMON, 7.2, 1); for (const [e, f] of [[-34, 8], [-52, -4], [62, 10], [78, -2]]) { foe(X + e, 226 + f, 4.6); spear(X + e + 4, 238 + f, 40, 0); }
      for (const [x, y] of [[330, 170], [344, 176]]) { one(x, y, SIMON, 3.8, 1); gaze(x, y, S[0], S[1], SIMON, ramp(s, 4, 5.4), 0.08, 0.86, 9); } // 他的两个儿子
    },
    skull({ s, now }) {
      day(0.4); far(170, 0.6); jerusalem(40, 192, 0.42, now, { lit: 0.4 }); g.fillStyle = '#1c2542'; g.fillRect(L, 196, R - L, 500); shape([[20, 214], [70, 176, 116, 142], [150, 104, 214, 96], [280, 90, 318, 124], [372, 168, 420, 214]]); g.closePath(); fill('#39415e'); ink(STONE, 1, 1.8); // 一座光秃秃的圆石坡，什么也不长
      for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 12], x = 120 + a * 200, y = 126 + b * 78; path([[x, y], [x + 7 + c * 8, y - 4], [x + 18 + c * 8, y + 2]]); ink(STONE, 0.4, 0.9); }
      const P = curve([-40, 262], [60, 262], [96, 240], [150, 214]); road(P, 24, 14); const t = ramp(s, 0, 6); for (let n = 0; n < 8; n++) { const q = t * 0.92 - n * 0.075 + 0.06; if (q < 0) continue; const [x, y] = P(q); if (n === 2) gold(x, y - 6, now, 7); else if (n === 3) { one(x, y - 6, SIMON, 6, 1); at(x, y - 14, -0.35, () => box(-30, -3, 60, 6, '#5a4230', WOOD, 1, 1.2)); } else foe(x, y - 5 + (n % 2) * 9, 4.4); }
    },
    myrrh({ s, now }) {
      day(0.3); far(150, 0.5); mount(); const t = ramp(s, 0.6, 3), u = ramp(s, 3.6, 5.6); gold(lerp(138, 122, u), 178, now, 9); const x = lerp(300, 176, t) + u * 40, y = lerp(214, 206, t) + u * 18; haze(x, y - 14, 50, 40, 0.7, '170,80,90'); foe(x + 44, y - 4, 6.6); at(x, y, u * 0.35, () => { g.scale(1.6, 1.6); cup(0, 0, 1.0); }); at(306, 236, 0, () => { for (const [a, b] of [[-12, 0], [0, -3], [11, 1], [-5, -8], [6, -9]]) { path([[a - 6, b + 4], [a - 4, b - 4], [a + 3, b - 6], [a + 7, b + 3]]); g.closePath(); fill('#a8743c'); ink('250,206,140', 1, 1); } }); if (u > 0) for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(134, 182, 24 + n * 7, 30 + n * 7, 0, -0.9, 0.9); ink(GOLD, u * (0.95 - n * 0.35), 2); } // 杯子递到跟前，他不接
    },
    cross({ s, now, p, B }) {
      cam(p, () => {
        const one3 = B.at.startsWith('这时'), up = one3 ? ramp(s, 1, 4.4) : 1; day(0.55); far(188, 0.6); if (!p.pass || p.pass < 0.5) sun(lerp(20, 72, one3 ? ramp(s, 0, 6.6) : 1), lerp(120, 74, one3 ? ramp(s, 0, 6.6) : 1), 12, now, 1 - p.pass); jerusalem(356, 206, 0.36, now, { lit: 0.3 }); mount();
        const two = p.two; for (const e of [-1, 1]) if (two > 0.01) { cross(200 + e * 88, hillY(200 + e * 88) + 4, 92, { rot: e * (1 - two) * 1.4 }); light(200 + e * 88, hillY(200 + e * 88) + 4 - 71, 5, BARA, ramp(two, 0.8, 1)); }
        cross(200, 188, 122, { rot: (1 - up) * -1.35, sign: B.at.startsWith('这时') ? 0 : 1 }); if (up > 0.97) { haze(200, 94, 64, 50, 0.9); light(200, 94, 6.6, GOLD, 1); } else gold(150, 206, now, 6.6);
        for (const [x, y] of [[158, 214], [244, 212], [262, 226]]) { foe(x, y, 4.4); spear(x + 5, y + 10, 36, 0); }
        if (p.pass > 0.01) for (let n = 0; n < 9; n++) { const x = 66 + n * 34 + Math.sin(now * 3 + n * 1.7) * 6 * p.pass, y = 252 + (n % 2) * 9; folk(lerp(x - 260, x, p.pass), y, 4.8); if (n % 2 === 0) say(x, y, Math.atan2(94 - y, 200 - x), now * 1.2 + n, FOE, p.pass, 70, 12, 0.4); } // 摇着头走过去
      });
    },
    lots({ s, now }) {
      g.fillStyle = '#232a42'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 40]; path([[L + a * 1240, b * 300], [L + a * 1240 + 9 + c * 9, b * 300 - 5], [L + a * 1240 + 24, b * 300 + 2]]); ink(STONE, 0.2, 0.9); } const W = box, k = ramp(s, 0.4, 2.6), G = [['#7a5a44', '236,196,150'], ['#8a7a5a', '240,224,180'], ['#4a5a6a', '190,212,236'], ['#6a4048', '236,176,176']], X = [[88, 96], [312, 96], [88, 214], [312, 214]]; // 四堆衣物；中间几颗石子决定谁拿哪一件
      X.forEach(([x, y], n) => { const u = lerp(200, x, k), v = lerp(154, y, k), [c, e] = G[n], win = ramp(s, 4.6 + n * 0.4, 5.4 + n * 0.4); haze(u, v, 60, 40, 0.3 + win * 0.6, e); at(u, v, 0, () => { if (n === 0) { quad([[-34, -9], [34, -9], [42, 11], [-42, 11]], c, e, 1, 1.5); for (const q of [-20, 0, 20]) seg(q, -8, q * 1.2, 10, e, 0.5, 1.1); seg(-40, 7, 40, 7, e, 0.7, 1.2); } else if (n === 1) { for (let m = 0; m < 3; m++) W(-34 + m * 2, 6 - m * 9, 68 - m * 4, 10, c, e, 1, 1.3); } else if (n === 2) { quad([[-30, -12], [30, -12], [36, 12], [-36, 12]], c, e, 1, 1.5); for (const q of [-7, -2, 6]) seg(-31, q, 33, q, e, 0.6, 1.5); seg(0, -12, 1, 12, '30,40,54', 0.8, 1.3); } else { shape([[-40, 4], [-20, -12, 0, 2], [20, 14, 40, -2]]); ink('110,60,70', 1, 9); shape([[-40, 4], [-20, -12, 0, 2], [20, 14, 40, -2]]); ink(e, 1, 1.4); } }); foe(u + (x < 200 ? -52 : 52), v, 6.4 + win); });
      for (let n = 0; n < 4; n++) { const q = ramp(s, 2.6 + n * 0.15, 4.2 + n * 0.15), t = n * 1.7 + 0.5; ell(200 + Math.cos(t) * 26 * q, 154 + Math.sin(t) * 16 * q - Math.sin(q * Math.PI) * 34, 6.4, 4.8, t); fill(['#d8d0ba', '#8a94b4', '#b8845a', '#5a6484'][n]); ink('255,250,236', 1, 1.3); }
    },
    sign({ s, now }) {
      day(0.35); const y = 66; box(178, 40, 44, 400, '#4c382a', WOOD, 1, 2); for (const e of [186, 200, 213]) seg(e, 160, e, 400, WOOD, 0.4, 1); box(L + 340, 218, 560, 40, '#5a4230', WOOD, 1, 2); for (const e of [228, 240, 250]) seg(-70, e, 470, e, WOOD, 0.4, 1); haze(200, 236, 90, 50, 0.9); light(200, 238, 12, GOLD, 1); box(94, y, 212, 92, '#c0ab7c', '255,240,204', 1, 2.4); for (const [a, b] of [[104, y + 10], [296, y + 10], [104, y + 82], [296, y + 82]]) { ell(a, b, 3, 3); fill('#4a3826'); } for (let n = 0; n < 4; n++) seg(98, y + 14 + n * 21, 302, y + 16 + n * 21, '150,124,80', 0.5, 0.9); // 牌子：只有一行行笔画，不写成哪一种字
      const N = 30; for (let i = 0; i < N; i++) { const q = cl(ramp(s, 0.4, 5) * N - i); if (q <= 0) break; const r = Math.floor(i / 10), c = i % 10; if ((i * 7) % 11 === 3) continue; const [a, b, d, e] = RND[i + 80], u = 116 + c * 17.4, v = y + 16 + r * 25, P = [[u + a * 4, v + b * 4], [u + 8 + d * 3, v + 2 + e * 6], [u + 2 + b * 7, v + 9 + a * 3], [u + 4 + e * 7, v + 15 - d * 4]]; fade(q, () => { path(P); ink('62,40,24', 1, 2.4); if (d > 0.5) seg(u + 1, v + 12, u + 10, v + 5 + a * 4, '62,40,24', 1, 2.2); }); }
    },
    others({ s, now }) {
      day(0.35); far(186, 0.5); g.save(); g.translate(-96, 0); mount(); cross(200, 188, 116, { sign: 1 }); haze(200, 98, 50, 40, 0.8); light(200, 98, 6.4, GOLD, 0.95); g.restore(); const k = ramp(s, 1.4, 5.4); // 他救过的人：睡席卷起来的、手杖丢下的、孩子、一屋子的人；他自己还在上面
      fade(k, () => { haze(282, 90, 150, 90, 0.7); [[196, 100, 0], [252, 62, 1], [306, 74, 2], [350, 116, 3]].forEach(([x, y, n]) => { light(x, y, 8, LAMP, 1); if (n === 0) mat(x, y + 26, 20, 1); if (n === 1) { seg(x - 18, y + 34, x + 24, y + 24, WOOD, 1, 4); g.beginPath(); g.arc(x + 24, y + 19, 6, -1.4, 1.4); ink(WOOD, 1, 4); } if (n === 2) { light(x + 17, y + 10, 5, WOMAN, 1); } if (n === 3) { flat(x, y + 26, 16); } gaze(112, 98, x - 8, y + 2, GOLD, 1, 0.1, 0.92, 9); }); });
      [[214, 222], [244, 212], [276, 220], [306, 210], [338, 220], [260, 240], [322, 242]].forEach(([x, y], n) => { priest(x, y, 5.6); if (n % 2 === 0) say(x, y, Math.atan2(98 - y, 104 - x), now + n * 0.6, PHAR, 1, 74, 12, 0.35); else say(x, y, 0.2, now + n, PHAR, 0.8, 22, 9, 0.5); });
    },
    dark({ s, now }) {
      const k = ramp(s, 1, 6.6); day(0.75 * (1 - k)); if (k > 0) { g.fillStyle = `rgba(4,5,12,${k})`; g.fillRect(L, -400, R - L, 1100); } sun(200, 52, 17, now, 1 - k); if (k > 0.2) { ell(200, 52, 17, 17); fill(`rgba(8,8,16,${k})`); ink('150,96,80', k * 0.9, 1.6); } // 正午，太阳在正头顶上，光没了；黑从两边盖过来
      for (const e of [-1, 1]) { const P = [], x0 = lerp(e < 0 ? L - 60 : R + 60, 200, k); for (let y = -120; y <= 320; y += 10) P.push([x0 + Math.sin(y * 0.05 + now * 0.6) * 12 - e * -20 * (1 - k), y]); path(P); g.lineTo(e < 0 ? L - 300 : R + 300, 320); g.lineTo(e < 0 ? L - 300 : R + 300, -120); g.closePath(); fill('rgba(3,4,10,0.62)'); } hills(168, L, R, 0.6); g.fillStyle = k > 0.5 ? '#0a0e1c' : '#18203c'; g.fillRect(L, 167, R - L, 500); for (const [x, y, z] of [[40, 200, 0.6], [106, 196, 0.5], [300, 198, 0.56], [366, 204, 0.64], [-60, 204, 0.6], [470, 202, 0.6], [560, 204, 0.6], [-160, 204, 0.6]]) { house(x, y, z, now, { stair: 0, lit: 0.1 + k * 0.5 }); folk(x + 34 * z, y + 8, 3.4, 0.5 + 0.5 * k); } for (const [e, h] of [[-26, 40], [0, 54], [26, 40]]) cross(200 + e, 226, h, { dark: 1 }); light(200, 226 - 41.6, 3.6, GOLD, 1); haze(200, 184, 24 + k * 14, 20 + k * 10, 0.9);
    },
    cry({ s, now }) {
      g.fillStyle = '#04050b'; g.fillRect(L, -400, R - L, 1100); mount('#0b0f1e', '110,120,150'); const y = 164, k = ramp(s, 0.8, 3); cross(200, 224, 78, { dark: 1 }); haze(200, y, 70, 54, 0.8 + 0.3 * Math.sin(now * 1.4)); light(200, y, 7, GOLD, 1); for (let n = 0; n < 6; n++) { const q = (now * 0.17 + n / 6) % 1; g.beginPath(); g.arc(200, y, 16 + q * 190, -Math.PI * 0.8, -Math.PI * 0.2); ink(q < 0.5 ? GOLD : HOLY, k * 0.9 * Math.sin(Math.PI * Math.min(1, q * 1.02)), 2.2 - q); } // 喊声一直往上去，上面什么也没有回
      for (const [x, v] of [[76, 256], [98, 262], [310, 258], [332, 252]]) folk(x, v, 3.6, 0.45);
    },
    elijah({ s, now }) {
      g.fillStyle = '#05060d'; g.fillRect(L, -400, R - L, 1100); mount('#0c1020', '110,120,150'); cross(110, 214, 104, { dark: 1 }); haze(110, 134, 50, 40, 0.8); light(110, 134, 6, GOLD, 1); const k = ramp(s, 1.6, 5.6); // 他们以为他在叫先知以利亚：想的是旋风和火车火马，可是天上只有想出来的影子
      g.setLineDash([5, 4]); fade(k * 0.85, () => { const P = []; for (let q = 0; q <= 1; q += 0.02) { const t = q * TAU * 3.4 + now * 0.5; P.push([286 + Math.cos(t) * (10 + q * 46), 150 - q * 118 + Math.sin(t) * (3 + q * 10)]); } line(P, '236,140,90', 0.9, 1.8); ring(282, 62, 15, '255,190,120', 1, 1.8); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + now * 0.4; seg(282, 62, 282 + Math.cos(t) * 15, 62 + Math.sin(t) * 15, '255,190,120', 0.8, 1.2); } path([[262, 60], [258, 36], [300, 36], [306, 60]]); ink('255,190,120', 1, 1.8); }); g.setLineDash([]); [[238, 236], [264, 226], [292, 238], [320, 228], [348, 242]].forEach(([x, y], n) => { folk(x, y, 5.6); if (n % 2 === 0) gaze(x, y, 282, 84, LAMP, k, 0.12, 0.8, 7); say(x, y, n % 2 ? Math.PI : 0, now + n, LAMP, 0.9, 20, 8, 0.5); });
    },
    sponge({ s, now }) {
      g.fillStyle = '#060811'; g.fillRect(L, -400, R - L, 1100); mount('#0e1324', '120,130,160'); cross(236, 216, 160, { dark: 1 }); haze(236, 93, 70, 56, 0.9); light(236, 93, 8, GOLD, 1); const d = ramp(s, 0.4, 1.8), u = ramp(s, 2.2, 5); shape([[30, 232], [34, 256, 64, 257], [94, 256, 98, 232]]); g.closePath(); fill('#5a4030'); ink('236,196,140', 1, 1.5); ell(64, 232, 34, 8); fill('#6a2a3a'); ink('236,170,150', 1, 1.4); const a = lerp(0.9, -0.93, u), bx = lerp(134, 126, u), by = 226, len = 136; // 蘸满酸酒，绑在芦苇上，举上去
      if (s < 2.2) { at(lerp(108, 74, Math.sin(d * Math.PI)), lerp(214, 230, Math.sin(d * Math.PI)), 0, () => { shape([[-13, 0], [-12, -12, 0, -12], [13, -11, 13, 1], [10, 12, -2, 11], [-14, 11, -13, 0]]); g.closePath(); fill('#b8905a'); ink('250,222,160', 1, 1.6); }); folk(134, 224, 6.4); } else { at(bx, by, a, () => { seg(0, 0, len, 0, '206,214,130', 1, 3.6); at(len + 8, 0, 0, () => { shape([[-12, 0], [-11, -12, 0, -12], [13, -11, 13, 1], [10, 12, -2, 11], [-13, 11, -12, 0]]); g.closePath(); fill('#a8604a'); ink('250,206,160', 1, 1.6); for (const [e, f] of [[-4, -4], [4, -3], [0, 4], [7, 4]]) { ell(e, f, 1.8, 1.4); fill('#5a2a2a'); } }); }); folk(bx, by, 6.4); const X = bx + Math.cos(a) * (len + 8), Y = by + Math.sin(a) * (len + 8); for (let n = 0; n < 3; n++) { const q = (now * 0.6 + n / 3) % 1; ell(X, Y + 13 + q * 60, 1.6, 2.8); fill(`rgba(214,120,110,${1 - q})`); } } for (const [x, y] of [[316, 246], [342, 238], [368, 250]]) { folk(x, y, 4.8, 0.8); }
    },
    end({ s, now }) {
      g.fillStyle = '#04050b'; g.fillRect(L, -400, R - L, 1100); mount('#0b0f1e', '110,120,150'); const k = ramp(s, 1.8, 6), y = 118; for (const e of [-1, 1]) cross(200 + e * 92, hillY(200 + e * 92) + 4, 72, { dark: 1 }); cross(200, 188, 91, { dark: 1 }); if (s < 3.4) for (let n = 0; n < 3; n++) { const q = cl((s - 0.3 - n * 0.35) / 2.2); if (q > 0 && q < 1) ring(200, y, 14 + q * 230, GOLD, 0.95 * (1 - q), 3); } haze(200, y, 80 * (1 - k) + 1, 60 * (1 - k) + 1, 1 - k); light(200, y, lerp(8.4, 3, k), GOLD, 1 - k); ring(200, y, 9, GOLD, k * 0.85, 1.6); // 光没了，只剩一圈
      for (const [x, v] of [[92, 250], [116, 258], [300, 254], [324, 248]]) foe(x, v, 3.8, 0.5);
    },
    veil({ s, now }) {
      g.fillStyle = '#0a0f1f'; g.fillRect(L, -400, R - L, 1100); for (const x of [-100, 56, 324, 480]) { box(x, -80, 22, 316, '#46506e', STONE, 1, 1.5); box(x - 6, 228, 34, 9, '#59607c', STONE, 1, 1.2); } box(L, -2, 1240, 14, '#8a6c38', GOLD, 1, 1.6); ground(236, '#1a2140'); const c = ramp(s, 1, 4.6) * 224, o = ramp(s, 3.4, 7.2); if (c > 2) { haze(200, 90, 80 * o + 20, 120, 0.5 + o, HOLY); const q = g.createLinearGradient(0, 12, 0, 236); q.addColorStop(0, 'rgba(255,244,214,0.95)'); q.addColorStop(1, 'rgba(250,206,130,0.85)'); g.fillStyle = q; g.fillRect(140, 12, 120, Math.min(224, c)); } // 一直从上裂到下
      const w = (y, n) => (y > c ? 0 : (7 + 34 * o) * (1 - Math.min(1, y / Math.max(1, c)) * (1 - o * 0.8)) + (n % 2 ? 3.4 : 0)); for (const e of [-1, 1]) { const E = []; for (let n = 0; n <= 16; n++) E.push([200 + e * w(n * 14, n), 12 + n * 14]); path([[200 + e * 122, 12], [200 + e * 122, 236], ...E.slice().reverse()]); g.closePath(); fill('#46306e'); ink('206,180,244', 1, 1.6); for (let n = 1; n < 6; n++) { const P = [], m = n / 6; for (let i = 0; i <= 16; i++) P.push([lerp(E[i][0], 200 + e * 122, m) + Math.sin(i * 0.7 + n + now * 0.8) * 1.4, 12 + i * 14]); line(P, n % 2 ? '120,160,230' : '214,90,96', 0.75, 2); } for (const y of [60, 130, 200]) seg(E[Math.round((y - 12) / 14)][0] + e * 4, y, 200 + e * 120, y, GOLD, 0.7, 1.6); if (c > 2) line(E.filter((q) => q[1] - 12 <= c), HOLY, 1, 2.2); } for (let n = 0; n < 10; n++) { ell(88 + n * 25, 11, 4.4, 4.4); ink(GOLD, 1, 1.6); }
    },
    centurion({ s, now }) {
      g.fillStyle = '#070912'; g.fillRect(L, -400, R - L, 1100); dawn(0.18 * ramp(s, 3, 8)); mount('#111728', '130,140,170'); cross(286, 206, 150, { dark: 1, sign: 0.5 }); ring(286, 90, 10, GOLD, 0.95, 1.8); const k = ramp(s, 2.2, 5.6), x = 124, y = 206; at(x + 30, y + 24, -1.5 * ramp(s, 1.2, 2.6) * -1, () => spear(0, 0, 84, 0, 1)); haze(x, y, 60 * k + 20, 46 * k + 16, 0.9, k > 0.4 ? GOLD : FOE); light(x, y, 9.4, FOE, 1); ring(x, y, 16, GOLD, k, 2.2); gaze(x + 8, y - 8, 276, 96, GOLD, ramp(s, 0.6, 2.6), 0.08, 0.95, 12); say(x, y, Math.atan2(90 - y, 286 - x), now, GOLD, k, 96, 16, 0.4); for (const [a, b] of [[42, 236], [64, 248], [90, 240]]) { foe(a, b, 4.4, 0.7); spear(a + 5, b + 10, 36, 0, 0.8); } // 面对面站着的那个军官：红的光，外面亮起一圈金
    },
    women({ s, now }) {
      day(0.1); dawn(0.25); far(150, 0.6); ground(156, '#131a32'); { shape([[262, 164], [300, 128, 330, 128], [366, 132, 402, 164]]); g.closePath(); fill('#1c2440'); ink(STONE, 0.8, 1.3); } for (const [e, h] of [[-22, 34], [0, 44], [22, 34]]) cross(330 + e, 132 + Math.abs(e) * 0.24, h, { dark: 1 }); ring(330, 98, 4.4, GOLD, 0.95, 1.3); shape([[L, 228], [0, 190, 90, 204], [170, 212, 240, 250], [260, 262, 280, 320], [L, 320]]); g.closePath(); fill('#222c4c'); ink(STONE, 0.9, 1.6); tufts(236, 26, now, 60); // 远远地：木架很小，她们在近处的坡上
      const k = ramp(s, 1, 5); [[64, 202, 7], [98, 210, 7], [132, 214, 7], [38, 224, 5], [76, 234, 5], [112, 236, 5]].forEach(([x, y, r], n) => { haze(x, y, 24, 18, 0.7, WOMAN); wom(x, y, r); if (n < 3) gaze(x + 6, y - 6, 322, 104, WOMAN, k, 0.05, 0.95, 16); });
    },
    served({ s, now }) {
      day(0.75); hills(108, L, R, 1); shape([[L, 128], [100, 118, 220, 130], [340, 140, R, 122], [R, 166], [300, 172, 180, 158], [60, 150, L, 166]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.5); for (let n = 0; n < 12; n++) seg(-60 + n * 44, 138 + (n % 3) * 7, -36 + n * 44, 138 + (n % 3) * 7, '176,214,252', 0.6, 1); g.fillStyle = '#22304e'; g.beginPath(); g.moveTo(L, 166); g.bezierCurveTo(60, 150, 180, 158, 300, 172); g.lineTo(R, 166); g.lineTo(R, 700); g.lineTo(L, 700); g.fill(); const P = curve([-70, 250], [90, 206], [220, 262], [470, 196]); road(P, 34, 24); const t = ramp(s, 0, 7) * 0.16; { const [x, y] = P(0.62 + t); gold(x, y - 8, now, 8.4); for (let n = 0; n < 5; n++) { const [u, v] = P(0.56 + t - n * 0.028); dis(u, v - 14 + (n % 2) * 14, 4.8); } } // 从前在加利利：她们提着水、顶着饼，一路跟着
      for (let n = 0; n < 9; n++) { const q = 0.38 + t - n * 0.05; if (q < 0.01) continue; const [x, y] = P(q), v = y - 14 + (n % 2) * 20; wom(x, v, n < 3 ? 6.6 : 5); if (n % 3 === 0) jar(x + 14, v + 13, 26, 1); if (n % 3 === 1) flat(x + 17, v + 6, 10); if (n % 3 === 2) { ell(x + 12, v + 8, 9, 5); fill('#8a6a44'); ink('240,206,150', 1, 1.1); g.beginPath(); g.arc(x + 12, v + 5, 8, Math.PI, TAU); ink('240,206,150', 1, 1.3); } }
    },
    eve({ s, now }) {
      const k = ramp(s, 0.4, 6.4); day(0.55 * (1 - k) + 0.06); dawn(0.8 * (1 - k * 0.7)); sun(306, lerp(96, 176, k), 15, now, 1); hills(152, L, R, 1); g.fillStyle = '#18203c'; g.fillRect(L, 151, R - L, 500); [[40, 196, 0.86], [130, 190, 0.78], [226, 198, 0.9], [330, 192, 0.82], [-60, 192, 0.8], [430, 198, 0.86], [530, 192, 0.8]].forEach(([x, y, z], n) => { const q = ramp(s, 1.6 + n * 0.5, 2.6 + n * 0.5); house(x, y, z, now, { stair: 0, lit: q }); }); for (const [x, y, n] of [[70, 236, 0], [160, 244, 1], [252, 238, 2], [340, 246, 3]]) { const q = ramp(s, 1 + n, 2.4 + n); wom(x, y, 5.4); lamp(x + 20, y + 4, now, q, 0.9); } // 太阳快落山了，家家赶在安息日以前把灯点好
    },
    joseph({ s, now }) {
      day(0.12); dawn(0.35); far(150, 0.5); wall(156, 34, 700, 130, '#2b3554', 15); box(148, 26, 720, 9, '#4a5170', STONE, 1, 1.4); { box(250, 70, 70, 94, '#0a0f1f'); const q = g.createLinearGradient(0, 70, 0, 164); q.addColorStop(0, 'rgba(120,84,64,0.6)'); q.addColorStop(1, 'rgba(246,196,116,0.85)'); box(250, 70, 70, 94, q, STONE, 1, 2); } for (let n = 0; n < 5; n++) box(236 - n * 9, 164 + n * 8, 98 + n * 18, 8.4, '#3c4664', STONE, 1, 1.1); ground(204, '#1a2140'); for (const x of [222, 348]) { foe(x, 154, 6); spear(x + (x < 280 ? -9 : 9), 166, 80, 0); } pilate(286, 138, now, 5.6); cross(34, 176, 30, { dark: 1 }); far(180, 0.3);
      const F = [[0, 36, 246], [2, 130, 240], [3.4, 146, 238], [6.4, 268, 186]]; let x = 36, y = 246; for (let n = 0; n < 3; n++) if (s >= F[n][0]) { const q = ramp(s, F[n][0], F[n + 1][0]); x = lerp(F[n][1], F[n + 1][1], q); y = lerp(F[n][2], F[n + 1][2], q); } const k = ramp(s, 2.4, 4); haze(x, y, 30 + 26 * k, 24 + 20 * k, 1, JOSEPH); one(x, y, JOSEPH, 6 + k * 1.8, 1); ring(x, y, 13, JOSEPH, 0.8, 1.4); for (let q = 40, n = 0; q < x - 12; q += 12, n++) { ell(q, lerp(258, 200, cl((q - 146) / 122)) + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${JOSEPH},0.6)`); } // 停了一停，还是走上去
    },
    asked({ s, now }) {
      room(now, { FY: 176, win: 60, view: () => { dawn(0.7); cross(82, 128, 24, { dark: 1 }); } }); lamp(230, 104, now, 1, 1.1); seg(214, 110, 246, 110, WOOD, 1, 3); dais(300, 164, 1); const k = ramp(s, 0.6, 2.6), a = ramp(s, 3, 4), ok = ramp(s, 5, 6.6); pilate(258, 146 - Math.sin(ramp(s, 0, 1) * Math.PI) * 9, now, 7.6); haze(210, 232, 34, 28, 0.9, JOSEPH); one(210, 226, JOSEPH, 7, 1); ring(210, 226, 13, JOSEPH, 0.8, 1.4); const x = lerp(-30, 124, k); prints((q) => [lerp(0, x - 8, q), 232], k, FOE, 1, 0.1); one(x, 214, FOE, 7.6, 1); ring(x, 214, 13.6, GOLD, 0.9, 1.8); spear(x - 14, 232, 66, 0); // 彼拉多把百夫长叫来问
      say(258, 146, Math.atan2(68, -134), now, KING, k * (1 - a), 100, 14, 0.35); say(x, 214, Math.atan2(-68, 134), now, FOE, a * (1 - ok), 100, 13, 0.35); if (a > 0) ring(300 - 96, 96, 0.1, GOLD, 0, 1); if (ok > 0) { gaze(254, 154, 216, 218, KING, ok, 0.05, 0.95, 8); haze(210, 226, 60 * ok, 44 * ok, ok, JOSEPH); }
    },
    linen({ s, now }) {
      sky(0.6); dawn(0.35 * (1 - 0.5 * ramp(s, 3, 7))); far(166, 0.5); ground(174, '#161d36'); quad([[80, 196], [320, 196], [336, 216], [64, 216]], '#4a5070', STONE, 1, 1.5); box(68, 216, 264, 30, '#39425f', STONE, 1, 1.5); for (let n = 0; n < 14; n++) seg(80 + n * 18, 222 + (n % 3) * 4, 90 + n * 18, 238, STONE, 0.22, 0.9); // 一卷细麻布，推着推着就摊平在石台上；他的光暗下去，只剩一圈
      const k = ramp(s, 0.6, 5), x = lerp(98, 302, k), r = lerp(12, 3.6, k), D = '136,124,104', d = ramp(s, 2.4, 6.4); haze(200, 206, 130 * k + 1, 24, 0.6 * k, LINEN); if (k > 0.01) { quad([[92, 199], [x, 199], [x + 5, 213], [84, 213]], '#d6cfbb', '255,250,238', 1, 1.4); for (let e = 116; e < x - 4; e += 26) seg(e, 200, e - 3 + (e - 200) * 0.05, 212, D, 0.6, 1); } if (k < 0.99) { quad([[x - r * 0.4, 199 - r], [x + r * 0.9, 199 - r], [x + r * 1.4, 213], [x - r * 0.2, 213]], '#c9c1ac', '255,250,238', 1, 1.3); ell(x + r * 0.5, 212 - r, r, r); fill('#e4dcc8'); ink('255,250,238', 1, 1.4); for (const q of [0.66, 0.34]) { ell(x + r * 0.5, 212 - r, r * q, r * q); ink(D, 0.9, 1); } }
      haze(200, 120, 90 * (1 - d) + 1, 66 * (1 - d) + 1, 1 - d); light(200, 120, 9, GOLD, 1 - d); ring(200, 120, 13, GOLD, 0.35 + 0.5 * d, 1.8); const jx = lerp(54, 344, k); haze(jx, 252, 34, 26, 0.9, JOSEPH); one(jx, 252, JOSEPH, 7.6, 1); ring(jx, 252, 14, JOSEPH, 0.8, 1.4);
    },
    tomb({ s, now, p, B }) {
      cam(p, () => { const w = p.watch; day(0.1 * (1 - w)); if (w < 1) dawn(0.4 * (1 - w)); if (w > 0.01) fade(w, () => { sky(1); moon(330, 30, 12); }); far(196, 0.5); ground(214, '#161d36'); tomb(222, 214, 1.45, { shut: B.at.startsWith('又滚') ? ramp(s, 2.6, 6.8) : 1, inside: () => { if (B.at.startsWith('又滚')) { cloths(0, -7, 0.22); lampGlow(); } } }); if (w < 0.9) fade(1 - w, () => { const q = ramp(s, 2.6, 6.8), x = lerp(76, 160, q); haze(x, 236, 34, 24, 0.9, JOSEPH); one(x, 234, JOSEPH, 7.4, 1); ring(x, 234, 13.6, JOSEPH, 0.8, 1.4); }); if (w > 0.01) { const k = ramp(s, 1, 4.6); for (const [x, y] of [[74, 238], [104, 248]]) { haze(x, y, 34, 26, w, WOMAN); wom(x, y, 7.4, w); gaze(x + 6, y - 4, 216, 184, WOMAN, w * k, 0.08, 0.9, 9); } } });
      function lampGlow() { haze(0, -14, 26, 20, 0.7, LINEN); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
