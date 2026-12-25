// 《约书亚记》「讲成故事」共用的布景：约旦河、耶利哥城墙和墙上那间屋子（屋里、房顶）、吉甲的营地、迦南的山坡和城。1–10、14、20、22–24 章用。
// 用法：import { JOSHUA_FOLK, JORDAN, JERICHO, ROOM, ROOF, GILGAL, HILLS, joshuaStage } from './joshua-stage.js'；
//   const S = bibleStage(K, { ...JOSHUA_FOLK, 自己的配角 }), J = joshuaStage(S, K)；（K 就是 sets 收到的那个，一定要传）
//   const v = S.cam(p, now); J.jordan(v, now, { time: 'dawn' }); S.lens(v, 1, () => { S.person('joshua', 90, JORDAN.floor, …) });
// jordan / jericho / room / roof / gilgal / hills 都画满整个背景（自己盖满，不用另画天）；人由你在 lens(v, 1, …) 里画。time：'dawn' | 'day' | 'noon' | 'dusk' | 'night'。
//
// 约旦河 J.jordan(v, now, { time, dry, heap, near, city, flood, plants })：河从远处流过来，左边是东岸（以色列人来的那边），右边是西岸（迦南）。人往右走 = 过河。
//   站的地方：东岸 x < JORDAN.east，西岸 x > JORDAN.west，脚底 y = JORDAN.floor；走在河床里把脚底放到 J.bed(x)（会往下陷一点）。
//   dry 0 满河的水 → 1 河床露出来（水从上游断开、往下游流走）；heap 0–1 上游立起来的那堆水有多高，near 0 在很远 → 1 就在眼前；flood 1 涨过两岸；city 1 西岸远处看得见耶利哥；plants false 西岸不画芦苇和棕榈（镜头推近看耶利哥时用）。
//   人站在水里：先画人，再叫 J.wade(x, now, { time, w })，水会盖住小腿。
// 耶利哥城墙外面 J.jericho(v, now, { time, gate, lit, cord, open, men, fall })：墙从左到右占满，人在墙外 y = JERICHO.floor 一带。城门在 x = JERICHO.gate；喇合的窗户中心 (JERICHO.window, JERICHO.sill)，墙脚在它正下方。
//   gate 0 关 1 开；cord 0–1 窗上的朱红线绳；lit 窗里亮灯；open 窗板开没开；men 墙头几个守兵；fall 0–1 墙塌下去（窗户那一段不塌）。
// 屋里 J.room(v, now, { time, lamp, cord, door, sash })：门在左 x = ROOM.door，上房顶的梯子 x = ROOM.ladder，窗在右边墙上 (ROOM.window, ROOM.sill)；door 0 关 1 开，sash 窗板开多少。
// 房顶 J.roof(v, now, { time, flax })：亚麻秆堆在 x = ROOF.flax（flax false 自己画，用 J.flax(x, y, k, open) 盖在躲着的人上面），梯子口 x = ROOF.hatch。
// 吉甲 J.gilgal(v, now, { time, stones, tents, fires, city })：stones 0–12 从河里抬来的石头立了几块，在 x = GILGAL.stones 一带；大帐棚 x = GILGAL.tent；fires 营火多亮。
// 山坡 J.hills(v, now, { time, town, smoke, fall, sun })：town 山上那座城画不画，在 HILLS.town 一带；smoke 0–1 冒烟，fall 0–1 墙塌了。单独一座城用 J.town(x, y, k, {…})。
// 抬约柜 J.arkTeam(x, y, now, { face, go, k, cover, shine })：四个祭司抬着走；去掉人只画柜用 J.H.ark（shiloh-stage.js 的 H 从这里带出去）。
// 群众 J.folk(x0, x1, y, n, now, { k, walk, face, spears, time })：小人影，不要一个个画大人；k 1 只有大人的三成高，站在大人附近至少用 1.8，脚底越低越大（y 246 用 2.8 左右）。J.horn(x, y, face) 羊角号，吹的人手放 h1: [22, -88]。
// 从别处切回来时参数会从 START 重走一遍：给回来的那次用别名和自己的 START（见本书 1、2 章）。
import { cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { shilohStage } from './shiloh-stage.js';

export const JORDAN = { floor: 240, east: 116, west: 292, horizon: 198 };
export const JERICHO = { floor: 246, gate: 20, window: 262, sill: 54, top: -4 };
export const ROOM = { floor: 240, door: 6, ladder: 118, window: 330, sill: 158 };
export const ROOF = { floor: 240, flax: 92, hatch: 306 };
export const GILGAL = { floor: 240, stones: 306, tent: 44 };
export const HILLS = { floor: 240, town: [286, 163] };
const lead = (cloth, shade, sash, wrap, beard) => ({ ...FOLK.man, top: cloth, cloth, shade, sash, wrap, band: sash, beard, hair: beard });
const pr = (skin, hair) => ({ ...FOLK.man, skin, hair, beard: hair, cloth: '#f1ead8', top: '#f1ead8', shade: '#cdc3a8', sash: '#4f6f9f', edge: '#e0b860', turban: '#fbf5e6', wrap: undefined });
/** 约书亚用 FOLK.joshua，分地以后头发花白用 joshuagray（14、20、22 章），老了用 joshuaold（23–24 章）；喇合 FOLK.rahab；迦勒 FOLK.caleb */
export const JOSHUA_FOLK = {
  // 23–24 章的年轻首领（young）和坐在他旁边的几位（l1–l5）
  young: { ...FOLK.man, skin: '#b07850', hair: '#2a1a16', beard: undefined, top: '#cc6f48', cloth: '#cc6f48', shade: '#a45434', sash: '#3f6f8f', edge: '#e8cf9a' },
  l1: lead('#6f7fa0', '#54627f', '#e0c890', '#d9dce4', '#efe9dd'), l2: lead('#b08a4a', '#8c6c36', '#5a3a2a', '#ead9b8', '#8a8078'), l3: lead('#8f5a6a', '#6f4351', '#e8cf9a', '#ecd6d0', '#1d1518'), l4: lead('#5f8a72', '#476a57', '#e0c890', '#d8e2cc', '#efe9dd'), l5: lead('#a8694a', '#845036', '#e6d3a0', '#eed8bc', '#cfc6b4'),
  calebyoung: { ...FOLK.caleb, hair: '#2f211c', beard: '#2f211c' },
  joshuagray: { ...FOLK.joshua, hair: '#8b847c', beard: '#8b847c' },
  joshuaold: { ...FOLK.joshua, skin: '#a56d47', hair: '#efe9dd', beard: 1, gown: 1 },
  spy1: { ...FOLK.man, skin: '#a86f48', hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#8f7350', top: '#8f7350', shade: '#6f5839', sash: '#3f5f6f', gown: 0 }, spy2: { ...FOLK.man, skin: '#b57c55', hair: '#4a3024', beard: undefined, cloth: '#5f7a86', top: '#5f7a86', shade: '#465e69', sash: '#d9b060', gown: 0 },
  officer: { ...FOLK.man, cloth: '#b98a4a', top: '#b98a4a', shade: '#936b34', sash: '#5a3a2a', wrap: '#e6d8b4', band: '#8a5a34', gown: 0 }, eastman: { ...FOLK.brother, cloth: '#8c4f3a', top: '#8c4f3a', shade: '#6c3a29', sash: '#d9c08a', gown: 0 }, eastman2: { ...FOLK.elder, cloth: '#6f7f5a', top: '#6f7f5a', shade: '#546243', sash: '#e6d3a0', wrap: '#dcd6bc', band: '#546243' },
  jericho: { ...FOLK.pharaoh, skin: '#96603c', hair: '#17131a', beard: '#17131a', cloth: '#6a3f7a', top: '#6a3f7a', shade: '#4f2d5d', sash: '#e0a040', edge: '#f4cf7d', crown: 1, wrap: undefined }, cguard: { ...FOLK.soldier, cloth: '#55607a', top: '#55607a', shade: '#3f485e', sash: '#d08a3c', turban: '#c9813c', edge: '#e0b060', armour: 1 },
  priest1: pr('#a56b45', '#2a1c1a'), priest2: pr('#94603d', '#8a8078'), priest3: pr('#b07850', '#4a3024'), priest4: pr('#9a623f', '#1d1518'), eleazar: { ...pr('#a56d47', '#8a8078'), top: '#4f6f9f', sash: '#e0a040' },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** 两个 #rrggbb 之间，t 0 → 1 */
export const mix = (a, b, t) => { const q = hex(b); return `#${hex(a).map((v, i) => Math.round(lerp(v, q[i], cl(t))).toString(16).padStart(2, '0')).join('')}`; };

export function joshuaStage(S, K) {
  if (!K?.g) throw new Error('joshuaStage(S, K)：K 是 sets 收到的那个，要一起传');
  const { g } = K, H = shilohStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, palm, bush, rock, sky, flat, tent, house, jar, blaze, banner } = S;
  const RED = '#c5322b', ov = (x) => ((x % 1) + 1) % 1;
  /** 按时辰把颜色压一压 */
  const tone = (c, time) => (time === 'night' ? mix(c, '#1c2148', 0.6) : time === 'dusk' ? mix(c, '#6e3450', 0.28) : time === 'dawn' ? mix(c, '#7a5070', 0.2) : c);
  const SUN = { dawn: [300, 128, 19], day: [90, 34, 16], noon: [200, 0, 16], dusk: [330, 140, 21], night: [306, 22, 14] };
  const RIDGE = { dawn: ['#a87f92', '#8a6478'], day: ['#a7a892', '#8f9478'], noon: ['#b3b096', '#99987a'], dusk: ['#7f5a80', '#64456a'], night: ['#2c3160', '#232650'] };
  const air = (v, now, time, o = {}) => sky(time, v, now, { sun: SUN[time], hills: RIDGE[time], ...o });

  // ── 小人影与道具 ──
  const DYE = ['#c9b48a', '#a8543a', '#5a8a94', '#8f9a5a', '#a86a7a', '#8a6a4a', '#d8c9a8', '#6f7fa0'];
  /** 远处一个人，k 1 时约 30 高；spear 拿枪 */
  const wee = (x, y, k = 1, c = DYE[0], now = 0, { walk = 0, face = 1, spear = 0, time = 'day', robe = 1, load = 0 } = {}) => put(x, y, k, () => { const w = walk ? Math.sin(now * 5.4 + x * 0.7) * 3.4 : 0, skin = tone('#8f5c3c', time); c = tone(c, time); limb([[0, -11], [-2.4 - w, 0]], skin, 2.6); limb([[0, -11], [2.4 + w, 0]], skin, 2.6); poly([[-3.6, -22], [3.6, -22], [robe ? 5.4 : 4, robe ? -3 : -9], [robe ? -5.4 : -4, robe ? -3 : -9]], c); oval(0, -25.6, 3.4, 3.8, tone('#2f211c', time)); oval(1.1, -25, 2.5, 3, skin); if (load) oval(-1, -31.5, 6, 3.4, tone('#a8743f', time)); if (spear) { limb([[6, 0], [6, -36]], tone('#8a5a34', time), 1.3); poly([[4.4, -35], [6, -41], [7.6, -35]], tone('#d3d8da', time)); limb([[2, -19], [6, -16]], skin, 2); } }, 0, face);
  /** 一群小人：x0–x1 之间 n 个，脚在 y 一带；walk 1 原地迈步（要往前走就自己挪 x0、x1）；spears 0–1 几成的人拿枪 */
  const folk = (x0, x1, y, n, now, { k = 1, walk = 0, face = 1, spears = 0, time = 'day', spread = 14, seed = 0 } = {}) => { for (let q = 0; q < n; q++) { const r = RN[(q * 7 + seed) % 500], sp = RN[(q * 5 + seed + 3) % 500] < spears; wee(lerp(x0, x1, (q + r * 0.7) / n), y + ((q * 5 + seed) % 4) * (spread / 4) + (q / n) * 1.5, k * (0.9 + RN[(q + seed) % 500] * 0.18), DYE[(q * 3 + seed) % 8], now + r * 3, { walk, face, spear: sp, time, robe: !sp, load: !sp && spears === 0 && walk && q % 4 === 0 }); } };
  /** 羊角号，嘴口在 (x, y)；描深边，墙前面也看得清（照第 6 章）；rot 往上抬 -0.3 */
  const horn = (x, y, face = 1, k = 1, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(0, -2.4); g.quadraticCurveTo(24, 5, 38, -22); g.lineTo(49, -16); g.quadraticCurveTo(32, 19, 0, 3); g.closePath(); g.fillStyle = '#f7e9c4'; g.fill(); g.strokeStyle = '#6b4426'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke(); oval(43.5, -19, 6.4, 3, '#6b4426', 0.5); limb([[14, 1], [14, 8]], '#8a5a34', 2.4); }, rot, face);
  const reeds = (x, y, k = 1, now = 0, time = 'day') => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const u = (n - 4) * 5, h = 40 + RN[n + 60] * 26, w = Math.sin(now * 1.1 + n + x) * 3; limb([[u, 0], [u * 1.2 + w * 0.4, -h * 0.6], [u * 1.5 + w, -h]], tone(n % 2 ? '#6f8f55' : '#58784a', time), 2.6); if (n % 2) oval(u * 1.5 + w, -h - 3, 2.4, 7, tone('#8a6442', time)); } });
  const olive = (x, y, k = 1, time = 'day') => S.tree(x, y, k, tone('#7d9468', time), tone('#647a53', time));
  /** 抬约柜的四个祭司 */
  const arkTeam = (x, y, now, o = {}) => H.carried(x, y, now, { who: ['priest1', 'priest2', 'priest3', 'priest4'], ...o });
  /** 亚麻秆：一大堆横着的长秆，底边中点 (x, y)，约 150 宽 50 高；open 0 盖得严严的 → 1 上面掀开一角 */
  const flax = (x, y, k = 1, open = 0, time = 'night') => put(x, y, k, () => { const h = 50, tone = (c, t) => (t === 'night' ? mix(c, '#2a2850', 0.4) : t === 'dusk' || t === 'dawn' ? mix(c, '#6e3450', 0.18) : c); poly([[-78, 0], [-70, -30], [-46, -h], [lerp(46, -4, open), -h], [lerp(70, 26, open), lerp(-30, -20, open)], [78, 0]], tone('#b9a468', time)); for (let n = 0; n < 40; n++) { const r = RN[n + 11], yy = -3 - (n % 10) * 4.8, half = 78 + yy * 0.62, cut = open * (yy < -18 ? 44 : 0), a = -half + r * 14 - 8, b = half - RN[n + 70] * 14 + 8 - cut; limb([[a, yy + (r - 0.5) * 4], [b, yy + (RN[n + 40] - 0.5) * 6]], tone(['#d6c07c', '#c4ad68', '#e6d59a', '#a8935a'][n % 4], time), 2.4); if (n % 3 === 0) oval(b + 2, yy, 3, 2.4, tone('#8f7a4a', time)); } for (const u of [-34, lerp(30, 6, open)]) limb([[u, -h + 3], [u + 3, -2]], tone('#8a6a44', time), 3); });

  // ── 约旦河 ──
  /** 河的两条边在 y 处的 x；y 240 时正好是 JORDAN.east / west */
  const edge = (y, flood = 0) => { const t = Math.max(0, (y - JORDAN.horizon) / 42), w = 4 + 84 * Math.pow(t, 1.15) * (1 + 0.16 * flood), c = 204 + 26 * Math.sin((t - 1) * 1.5) * Math.max(0, 1 - t) * 2; return [c - w, c + w]; };
  const reach = (y0, y1, c, flood, grow = 0) => { if (y1 <= y0) return; const a = [], b = []; for (let n = 0; n <= 16; n++) { const y = lerp(y0, y1, (n / 16) ** 1.4), [l, r] = edge(y, flood); a.push([l - grow * (y - 190) * 0.05, y]); b.unshift([r + grow * (y - 190) * 0.05, y]); } poly([...a, ...b], c); };
  /** 踩在河床上时脚底的 y */
  const bed = (x) => { const m = (JORDAN.east + JORDAN.west) / 2, h = (JORDAN.west - JORDAN.east) / 2, u = Math.abs(x - m) / h; return JORDAN.floor + 14 * cl((1.05 - u) * 4); };
  const WATER = { dawn: ['#7f8fae', '#b98f98'], day: ['#4f97ae', '#377a98'], noon: ['#5aa3b4', '#3f869c'], dusk: ['#8a6a8a', '#5f4a74'], night: ['#2f4474', '#22335c'] };
  function jordan(v, now, { time = 'day', dry = 0, heap = 0, near = 0, city = 1, flood = 0, sun, plants = true } = {}) {
    air(v, now, time, sun !== undefined ? { sun } : {}); const [w1, w2] = WATER[time], foam = time === 'night' ? '190,206,240' : '240,248,246';
    if (city) lens(v, 0.5, () => { box(-1500, 196, 3400, 300, tone('#c4b27c', time)); farJericho(372, 199, 0.62, time, { lit: time === 'night' ? 1 : 0 }); for (let n = 0; n < 9; n++) palm(300 + n * 19, 201, 0.17 + (n % 3) * 0.03, now); });
    lens(v, 1, () => {
      flat(JORDAN.horizon, tone('#c9ae78', time)); for (let n = 0; n < 34; n++) oval(-700 + RN[n] * 1800, 206 + RN[n + 50] * 120, 14 + RN[n + 90] * 24, 2.4, 'rgba(112,82,46,.16)');
      reach(JORDAN.horizon, 560, tone('#8fa062', time), flood, 1.6); reach(JORDAN.horizon, 560, tone('#8a6a48', time), flood, 0.5);
      if (dry > 0.01) { reach(JORDAN.horizon, 560, tone('#a08058', time), flood); for (let n = 0; n < 46; n++) { const y = 206 + RN[n + 4] * 130, [l, r] = edge(y), q = (y - 190) / 60; oval(lerp(l + 6, r - 6, RN[n + 34]), y, 5 * q + 1, 2 * q + 0.6, tone(n % 3 ? '#8a6c4a' : '#b79a70', time)); } for (let n = 0; n < 5; n++) { const y = 224 + n * 21, [l, r] = edge(y); oval(lerp(l, r, 0.25 + RN[n + 9] * 0.5), y, 15, 2.6, tone('#6f9aa4', time)); } }
      const hy = lerp(207, 226, near), top = dry > 0 ? lerp(hy, 470, dry) : JORDAN.horizon;
      if (dry > 0) reach(JORDAN.horizon, hy, w1, flood);
      if (dry < 0.995) { const q = g.createLinearGradient(0, 204, 0, 330); q.addColorStop(0, w1); q.addColorStop(1, w2); reach(top, 560, q, flood); for (let n = 0; n < 34; n++) { const u = ov(RN[n] + now * 0.045), y = 202 + u * u * 140; if (y < top + 3) continue; const [l, r] = edge(y), q = (y - 190) / 50, x = lerp(l + 5 * q, r - 14 * q, RN[n + 60]); limb([[x, y], [x + 9 * q, y + 0.6 * q]], `rgba(${foam},${0.5 * Math.sin(Math.PI * u)})`, 0.8 + q * 0.7); } if (dry > 0.01) { const [l, r] = edge(top); limb([[l, top], [lerp(l, r, 0.3), top + 4], [lerp(l, r, 0.7), top + 1], [r, top + 4]], `rgba(${foam},.8)`, 3); } }
      if (heap > 0.01) { const [l, r] = edge(hy), w = r - l, h = heap * (34 + near * 96), q = [[l - w * 0.12, hy + 1]]; for (let n = 0; n <= 14; n++) { const u = n / 14; q.push([lerp(l - w * 0.1, r + w * 0.1, u), hy - h * (0.72 + 0.28 * Math.sin(Math.PI * u)) + Math.sin(now * 1.6 + n * 1.3) * (1 + near * 1.6)]); } q.push([r + w * 0.12, hy + 1]); poly(q, w1); for (let n = 1; n < 12; n++) { const x = lerp(l, r, n / 12), yy = hy - h * 0.72; limb([[x, yy + 4], [x + Math.sin(now * 0.8 + n) * 1.6, hy - 2]], n % 2 ? w2 : `rgba(${foam},.34)`, 1.4 + near * 2.4); } limb(q.slice(1, -1), `rgba(${foam},.95)`, 2 + near * 2.6); limb([[l - w * 0.1, hy], [r + w * 0.1, hy]], `rgba(${foam},.7)`, 2 + near); }
      for (const [x, y, k] of [[62, 220, 0.52], [-60, 226, 0.8], [-150, 222, 0.7], [312, 218, 0.5], [392, 226, 0.8], [470, 222, 0.7], [600, 226, 0.8], [-300, 226, 0.9]]) if (plants || x < 300) reeds(x, y, k, now, time);
      for (const [x, y, k] of [[-230, 228, 0.9], [440, 226, 0.86], [530, 230, 1], [-420, 230, 1]]) if (plants || x < 300) palm(x, y, k, now);
    });
  }
  /** 盖住站在水里那个人的小腿 */
  const wade = (x, now, { time = 'day', w = 26, y = 254 } = {}) => { const [w1, w2] = WATER[time]; oval(x, y + 3, w, 11, w2); oval(x, y - 3, w * 0.86, 4.6, w1); for (const f of [-1, 1]) limb([[x + f * w * 0.95, y - 1 + Math.sin(now * 2 + f) * 1], [x + f * w * 0.4, y - 7], [x + f * w * 0.1, y - 7.6]], 'rgba(240,248,246,.75)', 1.8); };

  // ── 城 ──
  /** 远处看见的耶利哥：一圈高墙，底边中点 (x, y)，k 1 时宽 200 */
  const farJericho = (x, y, k, time = 'day', { fall = 0, lit = 0, smoke = 0, now = 0 } = {}) => put(x, y, k, () => { const c = tone('#c9995f', time), d = tone('#a2774a', time), h = 46 * (1 - fall * 0.8); poly([[-116, 0], [-98, -12], [98, -12], [116, 0]], d); for (let n = 0; n < 8; n++) { const a = -80 + n * 21, t = (58 + (n % 3) * 9) * (1 - fall * (n === 5 ? 0.45 : 0.86)); box(a, -10 - t, 19, t, n % 2 ? d : c); } box(-98, -12 - h, 196, h, c); for (const u of [-98, -40, 22, 80]) { box(u, -20 - h + fall * 10, 18, h + 8 - fall * 10, d); if (fall < 0.5) for (let n = 0; n < 3; n++) box(u + n * 7, -24 - h, 4, 5, d); } if (fall < 0.3) for (let n = 0; n < 24; n++) box(-97 + n * 8.2, -15 - h, 5, 4, c); if (fall > 0.2) for (let n = 0; n < 20; n++) rock(-110 + n * 11.5, 2, 0.24 + RN[n] * 0.3, c, d); box(-6, -26, 13, 15, tone('#4a342a', time)); if (lit) { for (let n = 0; n < 8; n++) if (n % 3 !== 1) { box(-73 + n * 21, -64 - (n % 3) * 9, 5, 7, '#ffcf82'); } for (const u of [-70, -22, 48]) box(u, -44, 4, 6, '#ffcf82'); glow(0, -50, 110, 0.4 * lit); } if (smoke) plume(0, -30, 1.3, now, smoke); });
  /** 烟，从 (x, y) 往上 */
  const plume = (x, y, k = 1, now = 0, a = 1) => { for (let n = 0; n < 9; n++) { const u = ov(n / 9 + now * 0.05); oval(x + Math.sin(u * 5 + n) * 8 * k + u * 34 * k, y - u * 120 * k, (6 + u * 22) * k, (5 + u * 15) * k, `rgba(70,60,72,${0.5 * a * (1 - u)})`); } };
  /** 山上一座有墙的城，底边中点 (x, y)，k 1 时宽 160 */
  const town = (x, y, k = 1, { time = 'day', fall = 0, smoke = 0, lit = 0, now = 0, c = '#d2b283', d = '#aa8a62' } = {}) => put(x, y, k, () => { c = tone(c, time); d = tone(d, time); for (let n = 0; n < 7; n++) { const u = -58 + n * 17, t = (34 + (n * 3 % 4) * 8) * (1 - fall * 0.6); box(u, -8 - t, 17, t, n % 2 ? c : d); box(u - 1, -10 - t, 19, 3, d); if (lit) box(u + 6, -2 - t, 5, 7, '#ffcf82'); } const h = 30 * (1 - fall * 0.7); box(-76, -h, 152, h + 4, c); for (const u of [-80, -14, 58]) { box(u, -h - 9, 22, h + 13, d); for (let n = 0; n < 3; n++) box(u + n * 8, -h - 14, 6, 6, d); } for (let n = 0; n < 18; n++) limb([[-72 + RN[n + 3] * 140, -4 - RN[n + 23] * (h - 6)], [-64 + RN[n + 3] * 140, -4 - RN[n + 23] * (h - 6)]], 'rgba(80,54,36,.2)', 1.4); box(-9, -18, 12, 20, fall > 0.5 ? c : tone('#4a342a', time)); if (fall > 0.2) for (let n = 0; n < 12; n++) rock(-76 + n * 14, 6, 0.34 + RN[n] * 0.3, c, d); if (smoke) for (const u of [-34, 20]) plume(u, -30, 1, now + u, smoke); });

  /** 耶利哥城墙外面。墙高约 250：下面是石头斜坡，上面是土砖 */
  function jericho(v, now, { time = 'day', gate = 0, lit = 0, cord = 0, open = 1, men = 3, fall = 0, roofFolk = 0 } = {}) {
    air(v, now, time); const c = tone('#c9995f', time), d = tone('#a87b4d', time), e = tone('#8a6340', time), st = tone('#a8967e', time), sd = tone('#887762', time), X = JERICHO.window, T = JERICHO.top;
    lens(v, 0.72, () => { box(-1500, 210, 3400, 700, tone('#b5945f', time)); for (let n = -7; n < 13; n++) house(n * 96 + 30, 214 - RN[n + 20] * 10 - (1 - fall) * 26, 1.5 + RN[n + 40] * 0.7, time === 'night' && n % 3 ? 0.8 : 0, tone('#c69c6a', time), tone('#a37c50', time)); });
    lens(v, 1, () => {
      const seg = (x0, x1, drop, keep) => { const y = T + drop * 210, brick = (n) => RN[(n * 7 + Math.abs(x0)) % 500]; if (drop < 0.96) { box(x0, y, x1 - x0, 236 - y, c); for (let r = 0; r < 12; r++) { const by = y + 14 + r * 15; if (by > 178) break; for (let q = 0; q < (x1 - x0) / 34; q++) if (brick(r * 9 + q) > 0.45) limb([[x0 + q * 34 + (r % 2) * 14 + 4, by], [x0 + q * 34 + (r % 2) * 14 + 22, by]], 'rgba(96,58,34,.22)', 2); } for (let q = 0; q < (x1 - x0) / 22 - 0.3; q++) box(x0 + 3 + q * 22, y - 13 + (drop > 0.05 ? brick(q) * 9 : 0), 14, 14, c); limb([[x0, y + 3], [x1, y + 3]], e, 3); } };
      // 塌的时候一段一段下去，先后不同；喇合那一段留着
      const drops = [[-1500, -900], [-900, -560], [-560, -320], [-320, -110], [-110, 150], [X - 62, X + 62], [X + 62, 470], [470, 760], [760, 1200], [1200, 1900]];
      drops.forEach(([a, b], n) => { const keep = n === 5; seg(keep ? a : a, b, keep ? 0 : cl(fall * 1.7 - RN[n + 3] * 0.6) ** 1.6, keep); }); seg(150, X - 62, cl(fall * 1.7 - 0.3) ** 1.6);
      for (const u of [-260, 116, 420, 700, -620]) { const q = cl(fall * 1.7 - 0.2) ** 1.6; if (q > 0.9) continue; const y = T - 28 + q * 220; box(u - 26, y, 52, 236 - y, d); box(u - 31, y - 8, 62, 12, c, 1); for (let n = 0; n < 4; n++) box(u - 31 + n * 16.6, y - 20, 12, 13, c); box(u - 4, y + 26, 8, 22, e, 1); }
      // 墙脚的石头斜坡
      if (fall < 0.98) { poly([[-1600, 236], [-1600, 184], [2000, 184], [2000, 236]], st); limb([[-1600, 184], [2000, 184]], sd, 3); for (let n = 0; n < 90; n++) box(-760 + n * 21 + (n % 3) * 4, 190 + (n % 3) * 15, 17, 11, n % 4 ? sd : tone('#b8a78e', time), 4); }
      // 城门
      const G = JERICHO.gate, q = cl(fall * 1.7 - 0.2); if (q < 0.7) { box(G - 62, 28 + q * 200, 124, 210, d); box(G - 68, 20 + q * 200, 136, 13, c, 1); { g.save(); g.translate(0, q * 200); g.beginPath(); g.moveTo(G - 36, 238); g.lineTo(G - 36, 112); g.quadraticCurveTo(G, 74, G + 36, 112); g.lineTo(G + 36, 238); g.closePath(); g.fillStyle = tone('#3a2a26', time); g.fill(); if (gate > 0.02 && time === 'night') glow(G, 190, 90, 0.6 * gate); const w = 36 * (1 - gate * 0.78); for (const f of [-1, 1]) { const a = f < 0 ? G - 36 : G + 36 - w; box(a, 116, w, 122, tone('#7a5236', time)); for (const y of [136, 176, 214]) box(a, y, w, 6, tone('#b07a3c', time)); if (w > 18) limb([[a + w / 2, 118], [a + w / 2, 238]], tone('#5f3f2a', time), 2); } g.restore(); } }
      // 喇合家的窗和露在墙头上面的屋子
      box(X - 46, T - 50, 92, 54, tone('#d2a874', time)); box(X - 52, T - 57, 104, 10, d, 1); box(X + 20, T - 38, 13, 16, lit ? '#ffcf82' : tone('#4a342a', time), 1); if (roofFolk) wee(X - 14, T - 57, 1.1, '#b8433a', now, { time });
      const sy = JERICHO.sill; box(X - 21, sy - 46, 42, 48, e, 2); box(X - 16, sy - 41, 32, 40, lit > 0.02 ? mix(tone('#33241f', time), '#ffcf82', lit) : tone('#33241f', time), 1); if (lit > 0.02) glow(X, sy - 20, 74, 0.55 * lit); if (open < 0.98) for (const f of [-1, 1]) box(f < 0 ? X - 16 : X + 16 - 16 * (1 - open), sy - 41, 16 * (1 - open), 40, tone('#7a5236', time)); box(X - 25, sy - 1, 50, 7, d, 1);
      if (cord > 0.02) redCord(X + 7, sy - 40, 34 + 60 * cord, now);
      for (let n = 0; n < men; n++) { const x = [-40, 176, 356, -170, 500, 640, -330][n % 7]; if (fall < 0.05) wee(x + Math.sin(now * 0.2 + n) * 14, T - 3, 1.15, '#55607a', now, { spear: 1, time, walk: 1, robe: 0, face: Math.cos(now * 0.2 + n) > 0 ? 1 : -1 }); }
      flat(234, tone('#c4a068', time)); for (let n = 0; n < 34; n++) oval(-700 + RN[n + 6] * 1800, 242 + RN[n + 70] * 80, 14 + RN[n + 90] * 20, 2.2, 'rgba(110,74,42,.18)');
      if (fall > 0.05) { const a = cl(fall * 1.4 - 0.3); for (let n = 0; n < 64; n++) { const x = -760 + n * 28 + RN[n] * 14; if (Math.abs(x - X) < 70) continue; rock(x, 238 + RN[n + 5] * 12, (0.7 + RN[n + 9] * 1.2) * a, n % 3 ? c : st, n % 3 ? d : sd); } }
      if (fall > 0.02 && fall < 0.99) S.dust(214, now * 3, 0.5 * Math.sin(Math.PI * fall)); 
      poly([[G - 34, 236], [G + 34, 236], [G + 150, 420], [G - 60, 420]], 'rgba(255,236,190,.16)');
    });
  }
  /** 朱红色的线绳，从 (x, y) 挂下来 len 长 */
  const redCord = (x, y, len, now = 0, w = 3) => { const q = []; for (let n = 0; n <= 10; n++) { const u = n / 10; q.push([x + Math.sin(now * 1.2 + u * 4) * 3.4 * u, y + len * u]); } limb(q, '#7d1a1a', w + 1.6); limb(q, RED, w); const [ex, ey] = q[10]; for (const f of [-1, 0, 1]) limb([[ex, ey], [ex + f * 2.4, ey + 9]], RED, 1.6); oval(x, y, w + 1, w + 1, RED); };

  /** 喇合的屋子里面 */
  function room(v, now, { time = 'night', lamp = 1, cord = 0, door = 0, sash = 1, things = true } = {}) {
    const dk = time === 'night' ? 1 : time === 'day' || time === 'noon' ? 0 : 0.5, m = (a, b) => mix(a, b, dk), SK = { night: '#26346a', dawn: '#f0b088', dusk: '#e08a5c', day: '#9fcbd6', noon: '#9fcbd6' }[time], W = ROOM.window, sy = ROOM.sill;
    S.wash([m('#b98e64', '#3a2a48'), m('#d3a878', '#6a4650')], -120, 230);
    lens(v, 1, () => {
      box(-1500, -700, 3400, 930, m('#cfa474', '#5a3f4e')); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1500, -40 + RN[n + 60] * 250, 24, 3, 'rgba(70,40,34,.14)', 1); if (lamp) glow(214, 128, 260, 0.42 * lamp * (0.95 + 0.05 * Math.sin(now * 6)), '255,184,106');
      box(-1500, -200, 3400, 214, m('#8a6242', '#2f2238')); for (let n = -14; n < 20; n++) oval(n * 92 + 20, 12, 9, 9, m('#a87a50', '#54394a'));
      // 城墙那一面：窗特别深
      box(W - 60, 14, 900, 220, m('#bb8f60', '#4d3546')); for (let r = 0; r < 6; r++) for (let n = 0; n < 5; n++) if ((r + n) % 2) box(W - 52 + n * 58, 30 + r * 34, 44, 3, 'rgba(50,28,34,.18)', 1);
      box(W - 33, sy - 72, 66, 78, m('#8a6242', '#33243a'), 2); box(W - 25, sy - 64, 50, 64, SK, 1); if (time === 'night') for (let n = 0; n < 7; n++) oval(W - 21 + RN[n + 12] * 42, sy - 60 + RN[n + 32] * 40, 1, 1, 'rgba(255,250,230,.8)'); else glow(W, sy - 34, 110, 0.36, '255,236,190'); poly([[W - 25, sy], [W - 25, sy - 12], [W - 6, sy - 18], [W + 12, sy - 11], [W + 25, sy - 15], [W + 25, sy]], time === 'night' ? '#1b2450' : '#8d7f7a'); for (const f of [-1, 1]) { const w = lerp(25, 6, sash); box(f < 0 ? W - 25 : W + 25 - w, sy - 64, w, 64, m('#8a5a3a', '#5a3b36')); } box(W - 38, sy - 1, 76, 8, m('#e0b98a', '#8a6458'), 1);
      if (cord > 0.02) { limb([[W - 34, sy - 60], [W + 34, sy - 60]], '#7a5236', 3.4); redCord(W + 8, sy - 60, 46 + 40 * cord, now, 3.4); }
      // 地
      flat(228, m('#a87850', '#46303e')); limb([[-1500, 229], [1900, 229]], 'rgba(30,16,26,.35)', 2); if (lamp) oval(214, 246, 150, 12, `rgba(255,196,120,${0.16 * lamp})`);
      // 门
      const D = ROOM.door; box(D - 38, 92, 76, 138, m('#7a5236', '#33243a'), 2); box(D - 30, 100, 60, 130, time === 'night' ? '#1c2348' : '#d8bd92'); const w = 60 * (1 - door * 0.82); box(D - 30, 100, w, 130, m('#9a6a42', '#6d4838')); for (const y of [116, 162, 206]) box(D - 30, y, w, 6, m('#7a5236', '#4a3034')); if (w > 40) oval(D + 18, 170, 3.4, 3.4, '#e0b060');
      // 上房顶的梯子
      const L = ROOM.ladder; box(L - 26, -10, 52, 26, time === 'night' ? '#18204a' : SK, 1); for (const f of [-1, 1]) limb([[L + f * 15 - 4, 238], [L + f * 13 + 6, -20]], m('#8a5a34', '#7a4f38'), 5); for (let n = 0; n < 9; n++) { const u = n / 9; limb([[lerp(L - 18, L - 8, u), 222 - n * 26], [lerp(L + 10, L + 18, u), 222 - n * 26]], m('#a8743f', '#93613f'), 4); }
      // 织机边上的线、架子上的罐子、矮桌和油灯
      if (things) { box(172, 88, 92, 6, m('#8a5a34', '#6d4838')); for (const [u, k, c] of [[184, 0.7, '#c2713f'], [206, 0.55, '#8f9a5a'], [226, 0.8, '#a8543a'], [250, 0.6, '#c9a05a']]) jar(u, 88, k, m(c, mix(c, '#3a2440', 0.35))); for (let n = 0; n < 4; n++) limb([[70 - n * 8, 60], [70 - n * 8, 96 + (n % 2) * 8]], n % 2 ? RED : '#e9dcc0', 4); limb([[36, 59], [76, 59]], m('#7a5236', '#5a3b36'), 4); box(190, 212, 60, 6, m('#9a6a42', '#7a4f38'), 1); for (const u of [196, 242]) box(u, 218, 5, 18, m('#7a5236', '#5a3b36')); S.oil(220, 211, 1.1, now, lamp); jar(390, 240, 1.1); jar(416, 244, 0.9, '#a8543a'); }
    });
  }

  /** 喇合家的房顶：矮墙后面是全城的屋顶和城墙，再远是山 */
  function roof(v, now, { time = 'night', flax: heap = true, open = 0, lit = 0.8 } = {}) {
    air(v, now, time, { hills: null }); lens(v, 0.3, () => { S.ridge(206, 66, RIDGE[time][0], 0.009, 2); S.ridge(214, 34, RIDGE[time][1], 0.014, 5); });
    lens(v, 0.6, () => { for (let n = -9; n < 15; n++) { const h = 26 + RN[n + 30] * 34, x = n * 70, a = tone(n % 2 ? '#c69c6a' : '#ad8458', time); box(x, 212 - h, 60, h + 20, a); box(x - 3, 208 - h, 66, 5, tone('#8a6340', time)); if (n % 3) box(x + 22, 222 - h, 9, 11, time === 'night' ? mix('#2a2030', '#ffcf82', lit) : tone('#4a342a', time)); } box(-1500, 206, 3400, 400, tone('#a87b4d', time)); for (let n = -60; n < 80; n++) box(n * 24, 198, 15, 10, tone('#a87b4d', time)); });
    lens(v, 1, () => {
      box(-1500, 204, 3400, 34, tone('#c9995f', time)); box(-1500, 198, 3400, 8, tone('#dcb27c', time), 2); for (let n = 0; n < 50; n++) box(-700 + n * 36, 212 + (n % 2) * 9, 18, 2.4, 'rgba(80,48,34,.2)', 1);
      flat(226, tone('#b78c5c', time)); limb([[-1500, 227], [1900, 227]], 'rgba(40,22,30,.3)', 2); for (let n = 0; n < 26; n++) limb([[-600 + RN[n] * 1600, 236 + RN[n + 30] * 80], [-590 + RN[n] * 1600, 235 + RN[n + 30] * 80]], tone('#d6c07c', time), 1.6);
      const h = ROOF.hatch; poly([[h - 34, 236], [h - 26, 229], [h + 30, 229], [h + 38, 236]], time === 'night' ? mix('#241a2c', '#ffbf72', lit * 0.7) : '#4a342a'); limb([[h - 34, 236], [h - 26, 229], [h + 30, 229], [h + 38, 236], [h - 34, 236]], tone('#7a5236', time), 3.4); for (const f of [-1, 1]) limb([[h + f * 12, 234], [h + f * 12 + 5, 200]], tone('#8a5a34', time), 4.4); for (const y of [226, 212]) limb([[h - 10, y], [h + 17, y]], tone('#a8743f', time), 3.4); if (time === 'night') glow(h, 226, 60, 0.45 * lit);
      for (const [x, k] of [[-60, 0.8], [-190, 1], [500, 0.9], [640, 1]]) flax(x, 236, k, 0, time); if (heap) flax(ROOF.flax, 244, 1, open, time);
    });
  }

  /** 吉甲：耶利哥东边平原上的营地。stones 立了几块石头 */
  function gilgal(v, now, { time = 'day', stones = 12, tents = 1, fires = 1, city = 1, fall = 0 } = {}) {
    air(v, now, time); const n8 = time === 'night' || time === 'dusk';
    lens(v, 0.5, () => { box(-1500, 196, 3400, 500, tone('#bda770', time)); if (city) farJericho(296, 200, 0.6, time, { fall, lit: time === 'night' && fall < 0.5 ? 1 : 0 }); for (let n = -8; n < 14; n++) palm(n * 92 + 20 + RN[n + 30] * 40, 204, 0.3 + RN[n + 50] * 0.1, now); });
    lens(v, 0.75, () => { box(-1500, 208, 3400, 700, tone('#c4a76e', time)); if (tents) for (let n = -7; n < 13; n++) tent(n * 104 + 10, 217 + (n % 2) * 3, 0.44, n8 ? 0.8 : 0, tone(['#6a5058', '#8a6a52', '#4f4450'][((n % 3) + 3) % 3], time), tone('#3f3440', time)); });
    lens(v, 1, () => {
      flat(224, tone('#cdae74', time)); for (let n = 0; n < 36; n++) oval(-700 + RN[n + 2] * 1800, 234 + RN[n + 60] * 90, 14 + RN[n + 90] * 22, 2.4, 'rgba(118,84,46,.17)'); for (let n = 0; n < 16; n++) { const x = -600 + RN[n + 8] * 1600, y = 230 + RN[n + 28] * 8; for (const u of [-3, 0, 3]) limb([[x + u, y], [x + u * 1.8, y - 8]], tone('#8f9a5a', time), 1.6); }
      if (tents) { tent(GILGAL.tent, 232, 1.22, n8 ? 1 : 0, tone('#6a4a4a', time), tone('#4c3438', time)); tent(-190, 232, 1.05, n8 ? 0.8 : 0, tone('#54485a', time), tone('#3c3344', time)); tent(560, 232, 1.1, n8 ? 0.8 : 0, tone('#7a5a48', time), tone('#594034', time)); tent(780, 230, 1, n8 ? 0.8 : 0); }
      // 十二块石头：后排先立，前排后立，各块形状不同
      for (let n = 0; n < Math.min(12, stones); n++) { const back = n < 6, x = GILGAL.stones + (back ? (n - 2.5) * 23 : (n - 8.5) * 25 + 6), y = back ? 232 : 243, a = cl(stones - n), h = 24 + RN[n + 14] * 20; put(x, y, a, () => { poly([[-10, 0], [-11, -h * 0.6], [-6, -h], [5, -h + 2], [11, -h * 0.55], [11, 0]], tone(['#9a948a', '#aaa094', '#8a8890'][n % 3], time)); poly([[3, 0], [4, -h * 0.7], [5, -h + 2], [11, -h * 0.55], [11, 0]], tone('#77726e', time)); limb([[-7, -h * 0.55], [-2, -h * 0.5]], 'rgba(255,255,255,.25)', 2); }, (RN[n + 40] - 0.5) * 0.12); }
      if (n8 && fires) for (const x of [150, -90, 460]) { limb([[x - 14, 238], [x + 14, 234]], '#5a3a28', 4); limb([[x - 14, 234], [x + 14, 238]], '#5a3a28', 4); blaze(x, 236, 24, 24 * fires, now); }
    });
  }

  /** 迦南的山坡：一层层石头梯田、橄榄树、一条上山的路 */
  function hills(v, now, { time = 'day', town: city = 1, smoke = 0, fall = 0, lit = 0, sun, road = 1 } = {}) {
    air(v, now, time, sun !== undefined ? { sun } : {}); const a = tone('#9fa86a', time), b = tone('#8b965a', time), w = tone('#c9b894', time), [tx, ty] = HILLS.town;
    lens(v, 0.55, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 194 - 44 * Math.exp(-(((x - tx) / 120) ** 2)) - 13 * Math.sin(x * 0.012 + 1)]); q.push([1900, 900]); poly(q, b); for (let r = 1; r < 4; r++) { const t = []; for (let x = -700; x <= 1100; x += 20) t.push([x, 194 + r * 11 - 44 * (1 - r * 0.22) * Math.exp(-(((x - tx) / 120) ** 2)) - 13 * Math.sin(x * 0.012 + 1)]); limb(t, w, 2); } if (road) limb([[190, 236], [250, 208], [226, 190], [268, 172], [tx - 6, ty + 2]], tone('#dcc596', time), 5); if (city) town(tx, ty + 3, 0.74, { time, fall, smoke, lit, now }); for (let n = -7; n < 12; n++) { const x = n * 84 + 20; if (Math.abs(x - tx) > 70) olive(x, 204 - 13 * Math.sin(x * 0.012 + 1), 0.24, time); } });
    lens(v, 1, () => { const top = (x) => 222 + 7 * Math.sin(x * 0.011 + 2) * cl(Math.abs(x - 200) / 260), q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, top(x)]); q.push([1900, 900]); poly(q, a); if (road) poly([[150, 224], [196, 224], [300, 420], [-60, 420]], tone('#dcc596', time)); for (const [x0, x1] of [[-700, -50], [290, 1000]]) for (let x = x0; x < x1; x += 15) box(x, top(x) + 1 + RN[Math.abs(x) % 300] * 2, 13, 8, tone(x % 2 ? '#c9b894' : '#b3a27f', time), 3); for (const [x, k] of [[-130, 1], [-280, 1.15], [430, 1.05], [600, 1.2], [-470, 1.1]]) olive(x, top(x) + 8, k, time); for (const [x, k] of [[18, 0.6], [352, 0.7], [700, 1]]) rock(x, top(x) + 14, k, tone('#b3a58c', time), tone('#93866f', time)); });
  }

  return { H, tone, mix, wee, folk, horn, reeds, olive, arkTeam, flax, jordan, bed, edge, wade, farJericho, plume, town, jericho, redCord, room, roof, gilgal, hills, air };
}
