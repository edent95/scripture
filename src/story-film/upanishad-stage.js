// 《奥义书》羯陀（第 3、4 章）「讲成故事」共用的人物长相、布景与道具：父亲的祭场、死神的宫门与厅堂、五匹马的车、那支凯多与死神。
// 死神阎摩画成高大、深色长袍、有礼貌的主人，不画吓人的样子。人里面那个「自我」不画人，只画 self：一小团没有烟的火光。
// 用法：
//   import { KATHA, upStage } from './upanishad-stage.js';
//   const sets = (K) => { const S = upStage(K, 本章配角), { cam, lens, person } = S; return { 布景名: ({ now, p, B }) => {
//     const v = cam(p, now); S.hall(v, now, { lamp: 1 }); lens(v, 1, () => S.talk(now, { say: p.say })); } }; };
// 整屏的布景（yard gateway hall，和从 buddhacarita-stage 借来的 wild sky forest street …）第一个参数是镜头 v，自己铺满左右，地面都在 y = 230；画完再在 lens(v, 1, …) 里放人。
//   yard     父亲家的院子：屋子在左（KATHA.door），祭火在 x = KATHA.altar。time 天色；fire 火多大；lamp 屋门口那盏灯；stuff 院里还剩多少东西
//   gateway  死神的宫门：门在 x = KATHA.gate，门槛 KATHA.sill，那支凯多坐在 x ≈ 186。open 门开多少；lit 门里的灯；day 0 深夜 → 1 天快亮
//   hall     死神的厅堂：后墙三道门在 KATHA.doors。open [0–1, 0–1, 0–1]；inside [画, 画, 画]（原点在门槛中点，门洞宽 64 高 112）；lamp 灯亮多少，0 时整屋是黑的（再盖 S.black）
//   talk     厅堂里两个人对坐，中间一张矮桌、一盏灯：say 死神说话的手势；ask 孩子伸手问；lean 死神往前弯；up 死神站起来；kid 孩子站起来；eyes 孩子低头（闭眼）；boy / death: 0 不画这个人；lamp；cup 死神手里拿着杯子
//   car5     五匹马的车（头朝右）：wild 马各走各的；doze 车夫打瞌睡；go 在跑；roll 走了多远；self 坐车的那团光有多亮
// 道具都是 (x, y, k, …)：(x, y) 是底，k 是大小（大人高约 104 × k，那支凯多用 BOY、死神用 YAMA 这个 k）。
import { TAU, cl, lerp } from './kit.js';
import { RN } from './people.js';
import { bcStage } from './buddhacarita-stage.js';

export const KATHA = { door: 40, altar: 292, gate: 232, sill: 226, doors: [78, 200, 322], boy: 128, table: 200, yama: 284 };
export const BOY = 0.72, YAMA = 1.22;
const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: more.top ?? cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const bare = { top: null, gown: 0 };
/** 同一个人两章都用同一个名字 */
export const UP_FOLK = {
  naci: P('#b57c55', '#1f1820', '#f2b14a', '#cc8d2f', '#c2473a', { ...bare, bun: 1, thread: 1 }), // 那支凯多：橘黄短裙、髻、一条白线
  father: P('#a56b45', '#4b3c3a', '#f3ead6', '#cfc2a4', '#a8503a', { ...bare, beard: '#4b3c3a', bun: 1, thread: 1 }), // 父亲
  yama: P('#6f929a', '#14121f', '#33285c', '#231a45', '#a33f50', { top: '#40336f', edge: '#e6bd63', far: '#567680', crown: 1 }), // 死神
  keeper: P('#8f6a50', '#dcd5c8', '#5f7f78', '#48645e', '#d9b27a', { top: '#6d8f87', beard: '#dcd5c8', turban: '#e6dcc4' }), // 看门的老人
  priestA: P('#ab7349', '#d9d2c6', '#f5eedd', '#d3cbb5', '#e8a23c', { ...bare, beard: '#d9d2c6', bun: 1, thread: 1 }), priestB: P('#9a623f', '#241b20', '#f0e3c6', '#cbbd9a', '#3f7f8a', { ...bare, bun: 1, thread: 1 }),
  whip: P('#94603d', '#241b20', '#e8dcc2', '#c6b694', '#3f7f8a', { top: '#3f7f8a', gown: 0, turban: '#e9b44c' }), // 车夫
};

export function upStage(K, MORE = {}) {
  const S = bcStage(K, { ...UP_FOLK, ...MORE }), { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, curve, shape, sky, flat, arch, u1 } = S;

  /** 自我：一小团没有烟的火光，(x, y) 是中心，r 大小（拇指大约 5） */
  const self = (x, y, r, now, a = 1) => { if (a <= 0.01 || r <= 0) return; const w = Math.sin(now * 1.6) * r * 0.06; glow(x, y, r * 8, 0.55 * a, '255,214,130'); glow(x, y, r * 3, 0.8 * a, '255,232,170'); for (const [q, c] of [[1.25, `rgba(250,190,86,${a})`], [0.86, `rgba(255,226,150,${a})`], [0.46, `rgba(255,252,236,${a})`]]) shape(c, () => { g.moveTo(x + w, y - r * 1.7 * q); g.bezierCurveTo(x + r * 0.3 * q, y - r * 0.7 * q, x + r * q, y - r * 0.2 * q, x + r * 0.78 * q, y + r * 0.5 * q); g.quadraticCurveTo(x + r * 0.4 * q, y + r * 1.1 * q, x, y + r * 1.1 * q); g.quadraticCurveTo(x - r * 0.4 * q, y + r * 1.1 * q, x - r * 0.78 * q, y + r * 0.5 * q); g.bezierCurveTo(x - r * q, y - r * 0.2 * q, x - r * 0.3 * q, y - r * 0.7 * q, x + w, y - r * 1.7 * q); }); };
  /** 整屋黑下来，(x, y) 旁边留一点看得见 */
  const black = (a, x = 200, y = 140, r = 60) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, r * 0.4, x, y, r * 4); q.addColorStop(0, `rgba(10,7,24,${0.62 * a})`); q.addColorStop(1, `rgba(8,5,20,${0.97 * a})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); };
  /** 老牛：有肩峰，瘦，肋骨看得见；fine 1 就是年轻漂亮的牛 */
  const cow = (x, y, k, now, { face = 1, go = 0, nod = 0, fine = 0, c = fine ? '#fbf3e2' : '#cdbfa8', d = fine ? '#d9c8a6' : '#a3937c' } = {}) => put(x, y, k, () => {
    const leg = (us, q, o) => us.forEach((u, i) => { const w = go ? Math.sin(now * 3 + i * Math.PI + o) * 6 : 0; limb([[u, -30], [u + w * 0.3 + 1, -15], [u + w, -2]], q, fine ? 6.6 : 5); limb([[u + w, -1], [u + w + 3, -1]], '#5a4a40', 4); });
    leg([-22, 17], d, 1); shape(c, () => { g.moveTo(-31, -48); g.quadraticCurveTo(-14, fine ? -56 : -50, 4, -53); g.quadraticCurveTo(12, -66, 21, -55); g.lineTo(30, -46); g.quadraticCurveTo(26, -30, 16, -26); g.quadraticCurveTo(-6, fine ? -18 : -29, -27, -27); g.quadraticCurveTo(-36, -36, -31, -48); });
    if (!fine) { for (let n = 0; n < 5; n++) curve(d, 1.8, () => { g.moveTo(-14 + n * 6, -47); g.quadraticCurveTo(-10 + n * 6, -38, -14 + n * 6, -31); }); poly([[-31, -49], [-25, -54], [-20, -48], [-25, -40]], d); }
    leg([-26, 22], c, 0); curve(d, 2.4, () => { g.moveTo(-31, -46); g.quadraticCurveTo(-39, -36, -36 + Math.sin(now * 1.4 + x) * 2, -16); }); oval(-36, -13, 2.6, 5, '#5a4a40');
    const hx = lerp(44, 40, nod), hy = lerp(-52, -20, nod) + Math.sin(now * 1.1 + x) * 0.8; limb([[24, -44], [hx - 5, hy]], c, fine ? 14 : 11); poly([[20, -38], [hx - 6, hy + 5], [30, -24]], d); poly([[hx - 9, hy - 7], [hx + 3, hy - 7], [hx + 15, hy + 8], [hx + 9, hy + 13], [hx - 6, hy + 6]], c); oval(hx + 12, hy + 10, 4.6, 4, '#8a7466'); oval(hx - 11, hy - 3, 7, 3.2, d, 0.5); curve('#6a5648', 3, () => { g.moveTo(hx - 5, hy - 7); g.quadraticCurveTo(hx - 10, hy - 18, hx - 4, hy - 25); }); curve('#6a5648', 3, () => { g.moveTo(hx + 1, hy - 7); g.quadraticCurveTo(hx + 8, hy - 16, hx + 5, hy - 25); }); limb([[hx + 1, hy - 0.5], [hx + 4, hy]], '#3a2c28', 1.6);
    if (fine) { limb([[23, -56], [30, -36]], '#c2413c', 3.6); oval(29, -33, 3, 3, '#f0b451'); }
  }, 0, face);
  const jug = (x, y, k, rot = 0) => put(x, y, k, () => { shape('#c9803a', () => { g.moveTo(-7, -30); g.quadraticCurveTo(-5, -23, -13, -15); g.quadraticCurveTo(-16, -2, -6, 0); g.lineTo(6, 0); g.quadraticCurveTo(16, -2, 13, -15); g.quadraticCurveTo(5, -23, 7, -30); }); limb([[-9, -30], [10, -30]], '#f0c070', 3); limb([[-12, -13], [12, -13]], '#f0c070', 2); }, rot);
  const cup = (x, y, k) => put(x, y, k, () => { poly([[-7, -11], [7, -11], [4.6, 0], [-4.6, 0]], '#e0a848'); limb([[-7, -11], [7, -11]], '#fff0c0', 1.8); });
  const sandals = (x, y, k) => put(x, y, k, () => { for (const u of [-9, 9]) { oval(u, 0, 7, 2.6, '#8a5a34'); limb([[u - 3, -1], [u + 1, -5], [u + 4, -1]], '#c25b3a', 1.8); } });
  /** 矮脚凳 */
  const stool = (x, y, w, h, c = '#a8703c', d = '#7d4d28') => { for (const u of [-1, 1]) limb([[x + u * (w / 2 - 6), y - h + 3], [x + u * (w / 2 - 4), y]], d, 5.4); box(x - w / 2, y - h, w, 7, c, 3); limb([[x - w / 2 + 3, y - h + 1], [x + w / 2 - 3, y - h + 1]], '#dba765', 1.6); };
  /** 死神的绳套：放着的一圈绳。knots 还剩几个结（0–5，可以是小数） */
  const noose = (x, y, k, knots = 5, tail = 1) => put(x, y, k, () => { curve('#8a5f34', 6.6, () => { g.ellipse(0, -7, 30, 9, 0, 0, TAU); if (tail) { g.moveTo(29, -5); g.bezierCurveTo(46, 4, 54, -8, 66, 0); } }); curve('#d9b27a', 3.8, () => { g.ellipse(0, -7, 30, 9, 0, 0, TAU); if (tail) { g.moveTo(29, -5); g.bezierCurveTo(46, 4, 54, -8, 66, 0); } }); for (let n = 0; n < 5; n++) { const a = cl(knots - n); if (a <= 0) continue; const t = 0.5 + n * 1.2, px = Math.cos(t) * 30, py = -7 + Math.sin(t) * 9; oval(px, py, 6 * a, 5 * a, '#8a5f34'); oval(px - 1, py - 1, 4 * a, 3.2 * a, '#e6c48e'); } });
  /** 那张床：empty 1 只剩铺盖和枕头上的印子 */
  const bed = (x, y, k) => put(x, y, k, () => { for (const u of [-58, 58]) limb([[u, 0], [u, -40]], '#7d4d28', 7); box(-64, -28, 128, 8, '#a8703c', 3); for (let n = -5; n < 6; n++) limb([[n * 11, -21], [n * 11 + 5, -16]], '#d9b27a', 1.6); box(-60, -37, 120, 10, '#f0e4c8', 4); oval(-44, -41, 17, 7, '#fbf3e0', -0.08); oval(-43, -43, 9, 3, '#d9caa6', -0.08); shape('#c98a6a', () => { g.moveTo(6, -38); g.quadraticCurveTo(26, -48, 44, -40); g.quadraticCurveTo(60, -36, 60, -24); g.lineTo(26, -26); g.quadraticCurveTo(12, -30, 6, -38); }); curve('#a86a4e', 2, () => { g.moveTo(16, -38); g.quadraticCurveTo(34, -40, 52, -28); }); });

  // ── 整屏的布景 ──
  /** 父亲家的院子 */
  function yard(v, now, { time = 'day', fire = 1, lamp = 0, stuff = 0 } = {}) {
    const n0 = time === 'night', w0 = time === 'dawn' || time === 'dusk'; sky(time, v, now, { sun: n0 ? [320, 34, 15] : time === 'day' ? [70, 26, 17] : [340, 128, 20], y: 196, hills: n0 ? ['#2a3166', '#262a58'] : w0 ? ['#a07a94', '#8a7a84'] : ['#a8c0bc', '#90b094'] });
    lens(v, 0.65, () => { flat(200, n0 ? '#26365c' : w0 ? '#a89a72' : '#b5c284'); for (let n = -5; n < 11; n++) tree(n * 92 + RN[n + 12] * 44, 208, 0.52, n0 ? '#26485a' : '#6f9f74', n0 ? '#1f3a4c' : '#5a8862'); });
    lens(v, 1, () => {
      const [w, d, t, td, gr, gd] = n0 ? ['#6a5a84', '#54476e', '#6d5a74', '#54455e', '#4a4468', '#574f78'] : w0 ? ['#d9a47c', '#bd8866', '#b98a52', '#94693c', '#c49a70', '#d3ab80'] : ['#e8c394', '#cfa676', '#c79a54', '#a27a3e', '#dcb684', '#e8c699'];
      for (let x = -900; x < 1300; x += 26) if (x < -70 || x > 432) limb([[x, 226], [x, 196]], td, 4); for (const y of [204, 216]) { limb([[-1500, y], [-66, y]], td, 3); limb([[436, y], [1900, y]], td, 3); }
      flat(222, gr); for (let n = 0; n < 24; n++) oval(-400 + RN[n + 80] * 1200, 232 + RN[n + 50] * 50, 12, 2.4, gd);
      box(-46, 138, 150, 88, w); box(76, 138, 28, 88, d); box(-46, 208, 150, 18, d); arch(KATHA.door, 226, 19, 66, lamp > 0.02 ? '#ffcf82' : '#5a3a34'); poly([[-66, 146], [-34, 92], [92, 92], [124, 146]], t); for (let n = 0; n < 12; n++) limb([[-30 + n * 11, 96], [-58 + n * 16, 144]], td, 2); limb([[-66, 146], [124, 146]], td, 5);
      if (lamp > 0.02) oil(84, 206, 0.9, now, lamp);
      // 祭坛和草棚的四根柱子
      const a = KATHA.altar; for (const x of [a - 66, a + 66]) limb([[x, 226], [x, 96]], td, 6); poly([[a - 84, 104], [a - 58, 80], [a + 58, 80], [a + 84, 104]], t); limb([[a - 84, 104], [a + 84, 104]], td, 5); if (!n0) for (let n = 0; n <= 10; n++) oval(a - 64 + n * 12.8, 108 + Math.sin((n / 10) * Math.PI) * 9, 4, 4, n % 2 ? '#f3b84a' : '#e8736a');
      for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) box(a - 40 + r * 8 + n * 16, 218 - r * 8, 15, 7.4, r % 2 ? '#b25a40' : '#a34d36', 1.5); if (fire > 0.03) blaze(a, 203, 26 + 12 * fire, 12 + 42 * fire, now);
      if (stuff > 0.02) { for (let n = 0; n < Math.round(stuff * 5); n++) jug(136 + n * 15, 228 + (n % 2) * 4, 0.8); if (stuff > 0.5) { S.cloth(122, 240, 1.1, '#c94a68', '#a23753'); S.cloth(122, 226, 1, '#3a979c', '#2b777c'); } }
    });
  }
  /** 死神的宫门。day 0 深夜 → 1 天快亮 */
  function gateway(v, now, { open = 0, lit = 1, day = 0 } = {}) {
    const m = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], day))).join(',')})`; wash([m([16, 18, 48], [58, 63, 112]), m([52, 42, 92], [160, 104, 140]), m([122, 82, 112], [243, 176, 140])]);
    lens(v, 0.12, () => S.stars(1 - day * 0.8, now)); lens(v, 0.3, () => S.ridge(196, 22, m([60, 48, 92], [138, 96, 128]), 0.012, 2)); lens(v, 0.6, () => S.ridge(214, 9, m([72, 56, 98], [150, 108, 122]), 0.02, 5));
    lens(v, 1, () => {
      const X = KATHA.gate, c = m([92, 80, 128], [150, 118, 140]), d = m([72, 62, 108], [122, 94, 124]), e = '#d9a850', gr = m([84, 66, 104], [176, 128, 124]); flat(222, gr); poly([[X - 60, 230], [X + 60, 230], [X + 40, 520], [X - 330, 520]], m([102, 80, 116], [200, 150, 136]));
      box(-1500, 92, 3400, 136, d); for (let x = -900; x < 1300; x += 30) box(x, 80, 18, 14, d, 2); for (let r = 0; r < 5; r++) for (let x = -900 + (r % 2) * 30; x < 1300; x += 60) limb([[x, 108 + r * 25], [x + 24, 108 + r * 25]], c, 2);
      // 门洞
      box(X - 50, 20, 100, 208, '#241b3c'); if (lit > 0.02) { const q = g.createLinearGradient(0, 40, 0, 228); q.addColorStop(0, `rgba(255,190,110,${0.12 * lit})`); q.addColorStop(1, `rgba(255,200,120,${0.75 * lit})`); g.fillStyle = q; g.fillRect(X - 50, 20, 100, 208); }
      if (open > 0.05) for (let n = 0; n < 4; n++) for (const s of [-1, 1]) { const u = 38 - n * 9, y = 214 - n * 11; limb([[X + s * u, y], [X + s * u, y - 26 + n * 5]], '#8a5f34', 2.6 - n * 0.4); oil(X + s * u, y - 26 + n * 5, 0.62 - n * 0.1, now, lit); }
      const leaf = 50 * (1 - 0.8 * open); for (const s of [-1, 1]) { poly([[X + s * 50, 20], [X + s * (50 - leaf), 20 + open * 10], [X + s * (50 - leaf), 228 - open * 6], [X + s * 50, 228]], '#5a3a4e'); for (let n = 0; n < 6; n++) limb([[X + s * 49, 40 + n * 34], [X + s * (51 - leaf), 41 + n * 34]], e, 2.4); if (open < 0.4) S.curve(e, 3, () => { g.ellipse(X + s * 9, 150, 4.6, 6.4, 0, 0, TAU); }); }
      if (open < 0.05 && lit > 0.02) glow(X, 226, 60, 0.6 * lit, '255,190,110');
      for (const s of [-1, 1]) { box(X + (s > 0 ? 50 : -84), 0, 34, 228, c); box(X + (s > 0 ? 74 : -60), 0, 10, 228, d); for (const y of [18, 206]) box(X + (s > 0 ? 46 : -88), y, 42, 9, e, 2); put(X + s * 67, 118, 1, () => { limb([[0, -14], [0, 0]], '#8a5f34', 3); }); oil(X + s * 67, 118, 0.9, now, 0.35 + 0.65 * lit); }
      box(X - 98, -16, 196, 26, c, 2); limb([[X - 98, 10], [X + 98, 10]], e, 4); S.vault(X - 88, X + 88, -16, 34, '#6d4a72', '#553a5e', e); for (let n = -5; n <= 5; n++) oval(X + n * 16, -3, 4, 4, e);
      box(X - 92, 226, 184, 9, m([128, 108, 150], [206, 164, 156]), 2); box(X - 104, 235, 208, 9, m([106, 88, 130], [184, 140, 140]), 2);
    });
  }
  /** 死神的厅堂 */
  function hall(v, now, { lamp = 1, open = [0, 0, 0], inside = [], shake = 0 } = {}) {
    wash(['#33244a', '#74465e', '#b0745e'], -30, 226);
    lens(v, 0.85, () => {
      box(-1500, -400, 3400, 432, '#2e2144'); box(-1500, 30, 3400, 7, '#d9a850'); for (let x = -900; x < 1300; x += 20) oval(x, 26, 3, 3, '#8f3f50');
      for (let n = -8; n < 13; n++) { const x = 17 + n * 122, d = KATHA.doors.findIndex((q) => q === x + 61); box(x - 8, 36, 16, 192, '#8a5668'); box(x + 3, 36, 5, 192, '#6e4258'); box(x - 12, 36, 24, 8, '#d9a850', 2); box(x - 12, 214, 24, 10, '#5e3750', 2);
        const X = x + 61, o = d >= 0 ? open[d] ?? 0 : 0; arch(X, 224, 41, 132, '#d9a850'); arch(X, 224, 37, 126, '#3c2540'); if (o > 0.02) { g.save(); g.beginPath(); g.moveTo(X - 32, 224); g.lineTo(X - 32, 171); g.bezierCurveTo(X - 46, 123, X - 18, 108, X, 98); g.bezierCurveTo(X + 18, 108, X + 46, 123, X + 32, 171); g.lineTo(X + 32, 224); g.clip(); put(X, 224, 1, () => inside[d]?.()); g.restore(); }
        const lf = 32 * (1 - 0.86 * o); for (const s of [-1, 1]) { poly([[X + s * 32, lerp(112, 134, o)], [X + s * (32 - lf), 104 + o * 30], [X + s * (32 - lf), 224 - o * 5], [X + s * 32, 224]], '#7a4038'); for (let q = o > 0.5 ? 1 : 0; q < 4; q++) limb([[X + s * 31, 130 + q * 24], [X + s * (33 - lf), 130 + q * 24 + o * 2]], '#b0693f', 2); if (o < 0.3) oval(X + s * 4, 172, 2.6, 2.6, '#f0b451'); } }
      const sw = Math.sin(now * 0.7) * 1.5 + shake * Math.sin(now * 23) * 1.4; for (let n = -7; n < 12; n++) shape('#8f3f50', () => { const x = 25 + n * 122; g.moveTo(x, 38); g.quadraticCurveTo(x + 53, 74 + sw, x + 106, 38); g.quadraticCurveTo(x + 53, 56, x, 38); });
    });
    lens(v, 1, () => { flat(224, '#6b4054'); limb([[-1500, 224], [1900, 224]], '#4e2d44', 4); for (let r = 0; r < 4; r++) limb([[-1500, 236 + r * r * 8 + r * 7], [1900, 236 + r * r * 8 + r * 7]], '#5c3549', 2); oval(200, 240, 178, 13, '#8f3f50'); oval(200, 240, 166, 10.4, '#a8554e'); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; oval(200 + Math.cos(t) * 158, 240 + Math.sin(t) * 9, 3, 1.4, '#f0c070'); } });
    if (lamp > 0.02) lens(v, 1, () => glow(KATHA.table, 176, 190, 0.42 * lamp, '255,206,130'));
  }
  /** 两个人对坐 */
  function talk(now, { say = 0, ask = 0, lean = 0, up = 0, kid = 0, eyes = 0, nod = 0, boy = 1, death = 1, lamp = 1, cup: held = 0, table = 1, bx = KATHA.boy, dx = KATHA.yama, chest = 0, hand, hand2, bhand, shake = 0, over } = {}) {
    const b = Math.sin(now * 1.3) * 0.5;
    if (death) { const f = 236; stool(KATHA.yama + 5, f, 66, 42 * 1, '#8a5a40', '#5e3a34'); const sit = 1 - up, t = Math.sin(now * 1.6) * 2 * say; person('yama', dx, f, { k: YAMA, face: -1, sit, seat: 34, lean: 0.03 + 0.24 * lean, nod: 0.08 + nod, breath: b, rim: 0.3, rimC: '255,206,150', h1: hand ?? (say > 0.1 || held > 0.5 ? [lerp(18, 36, Math.max(say, held)), lerp(sit > 0.5 ? -45 : -40, sit > 0.5 ? -68 : -74, Math.max(say, held)) + t] : undefined), h2: hand2 }); if (held > 0.5) cup(dx - 37 * YAMA, f - 66 * YAMA - t, 1.1); }
    if (boy) { const f = 238; stool(KATHA.boy - 4, f, 40, 20); person('naci', bx, f, { k: BOY, sit: 1 - kid, seat: 27, lean: 0.04 + 0.1 * ask, nod: 0.36 * eyes - 0.06, breath: b * 0.8, h1: bhand ?? (ask > 0.1 ? [lerp(17, 34, ask), lerp(-38, -62, ask) + Math.sin(now * 1.9) * 1.6 * ask] : undefined) }); if (chest > 0.02) self(lerp(bx - 2, bx, kid), lerp(200, 180, kid), 4.4, now, chest); }
    if (table) { stool(KATHA.table, 242, 72, 34, '#b57c46', '#7d4d28'); const w = shake * Math.sin(now * 19) * 1.2; put(KATHA.table - 2 + w, 208, 1, () => oil(0, 0, 1.15, now, lamp)); S.bowl(KATHA.table - 25, 209, 0.72); }
    over?.();
  }

  /** 五匹马的车，头朝右。地面在 y，(x, y) 是车身中点 */
  const car5 = (x, y, k, now, { go = 0, roll = 0, wild = 0, doze = 0, light = 1, calm = 0 } = {}) => put(x, y, k, () => {
    const H = [[96, -10, 0.9, '#d98a5a', '#b56c40'], [150, -8, 0, '#f4ead8', '#d3c4a6'], [122, -3, 2.2, '#8a6a5a', '#6c5044'], [176, 0, 1.3, '#e9c07a', '#c79a52'], [104, 5, 3.4, '#fbf6ea', '#d9cdb8']], rein = [];
    H.forEach(([hx, dy, o, c, d], n) => { const w = wild, X = hx + w * [20, 26, -2, 14, 10][n], Y = dy + w * [-13, -9, 0, 5, 13][n], f = w > 0.5 && (n === 0 || n === 2) ? -1 : 1, nd = w * [0, 0.2, 1, 0, 0.9][n]; S.kanthaka(X, Y, 0.8, now * (1 + w * 0.2 * n) + (go ? o : 0), { face: f, go: go * (w > 0.5 ? [0.6, 1, 0, 1, 0][n] : 1), pace: 6, saddle: 0, rein: 0, nod: nd, c, d }); rein.push([X + f * 34, Y - lerp(62, 20, nd)]); });
    limb([[46, -30], [92, -42], [150, -46]], '#8a5f34', 4);
    S.parasol(-34, -34, 118, 0.95, now); self(-26, -76, 8, now, light); box(-44, -46, 34, 12, '#a33f50', 4);
    const hy = doze ? -34 : -62; person('whip', 28, -34, { k: 0.86, sit: 1, seat: 14, lean: lerp(0.04, 0.34, doze), nod: lerp(0, 0.7, doze) + Math.sin(now * 1.1) * 0.05 * doze, breath: Math.sin(now * 1.2) * 0.6, h1: doze ? [18, -12] : [28, -32], h2: doze ? [14, -10] : [25, -28] });
    rein.forEach(([rx, ry], n) => curve('#c2413c', 1.7, () => { const sx = doze ? 44 : 52; g.moveTo(sx, hy); g.quadraticCurveTo((sx + rx) / 2, lerp(Math.min(hy, ry) - 2, -6 + n * 3, doze), rx, ry); }));
    poly([[-60, -40], [52, -40], [60, -62], [68, -60], [58, -20], [-52, -20]], '#3a7f86'); limb([[-60, -40], [52, -40], [60, -62]], '#f0c868', 3.4); for (let n = 0; n < 7; n++) oval(-44 + n * 15, -30, 3.2, 3.2, '#f0c868');
    for (const wx of [-30, 34]) { oval(wx, -23, 23, 23, '#7d4d28'); oval(wx, -23, 18.4, 18.4, '#4a3044'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + roll / 23; limb([[wx, -23], [wx + Math.cos(t) * 18, -23 + Math.sin(t) * 18]], '#d9a850', 2.8); } oval(wx, -23, 5, 5, '#f0c868'); }
  });
  return { ...S, self, black, cow, jug, cup, sandals, stool, noose, bed, yard, gateway, hall, talk, car5, u1 };
}
