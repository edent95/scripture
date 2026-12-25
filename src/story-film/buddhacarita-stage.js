// 《佛所行赞》「讲成故事」共用的人物长相、布景与道具：王宫、宫顶、迦毘罗城、街、城门、园子、林子、菩提树、白马犍陟、金车、太子那团光。14 章都用这一份。
// 太子（佛）不画人形：只画 siddhartha 那团光，停在他该在的位置；别人对着它看、对着它说话。动作用东西讲：掀开的帘子、空了的马鞍、割下的头发。
// 用法：const sets = (K) => { const S = bcStage(K, 本章配角), { lens, person, siddhartha, … } = S; return { 布景名: ({ s, now, p, B }) => {
//   const v = S.cam(p, now); S.palace(v, now, { time: 'night' }); lens(v, 1, () => { person('king', 150, 230); siddhartha(260, 170, now, { r: 12 }); }); } }; };
// 整屏的布景（palace terrace city street garden forest wild）第一个参数是镜头 v，自己带远近几层，地面都在 y = 230；画完再在 lens(v, 1, …) 里放人。
// 道具都是 (x, y, k, …)：(x, y) 是底，k 是大小（人高约 104 × k）。
import { TAU, cl, lerp } from './kit.js';
import { RN, cast } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: more.top ?? cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const bare = { top: null, gown: 0 }; // 光着上身、短裙：印度男子平常的样子
/** 同一个人每一章都用同一个名字 */
export const BC_FOLK = {
  // 王家
  king: P('#a56b45', '#8d857f', '#8c3340', '#6c2632', '#f0b451', { top: '#a8404a', crown: 1, beard: '#8d857f' }), // 净饭王
  maya: P('#b57c55', '#231a20', '#e58f8a', '#c56f70', '#f7d98c', { top: '#f0b0a0', crown: 1, veil: '#f7d9c4' }), // 摩耶王后（只在第 1、2 章）
  gotami: P('#ad7449', '#4a3a3c', '#5f8f86', '#467069', '#f0c46a', { top: '#76a79b', veil: '#cfe0cf', bun: 1 }), // 姨母瞿昙弥，养大太子的人
  yasodhara: P('#b57c55', '#1f1820', '#f1e3c6', '#d2bf9a', '#c2413c', { top: '#c2413c', veil: '#f3c25a', bun: 1 }), // 耶输陀罗
  chandaka: P('#94603d', '#1d1722', '#e8dcc2', '#c6b694', '#3f7f8a', { top: '#3f7f8a', gown: 0, turban: '#e9b44c' }), // 车匿，牵马的人（第 5、6、8 章）
  driver: P('#9a623f', '#241b20', '#efe2c4', '#cdbd98', '#a8402f', { top: '#a8402f', gown: 0, turban: '#f3ead9' }), // 第 3 章驾金车的车夫
  driver2: P('#a56b45', '#241b20', '#e3d3ae', '#bfae86', '#4f6f3f', { top: '#4f6f3f', gown: 0, turban: '#d9a24a' }), // 第 3 章第三次换上的车夫
  udayin: P('#a8714a', '#241b20', '#d9a24a', '#b5822f', '#7a3f6a', { top: '#7a3f6a', gown: 0, crown: 1 }), // 优陀夷，祭司的儿子、太子的朋友（第 4 章）
  minister: P('#a26a44', '#6a6262', '#4f6f9a', '#3a5578', '#f0b451', { beard: '#6a6262', turban: '#f3ead9' }), // 大臣（第 8、9 章）
  priest: P('#ab7349', '#d9d2c6', '#f5eedd', '#d3cbb5', '#e8a23c', { ...bare, beard: '#d9d2c6', bun: 1, thread: 1 }), // 国师（第 1、8、9 章）
  brahmin: P('#a56b45', '#3a2e2e', '#f2e8d2', '#cfc3a6', '#c9803a', { ...bare, bun: 1, thread: 1 }),
  // 宫里
  nurse: P('#a26a44', '#33262a', '#a9b06a', '#868c4c', '#f0d9a0', { top: '#8a9150', veil: '#e6e2b8', bun: 1 }), // 乳母
  lady: P('#ad7449', '#1f1820', '#d9647a', '#b54a60', '#f4cf7d', { top: '#e98a94', bun: 1 }), lady2: P('#a26a44', '#1f1820', '#3a979c', '#2b777c', '#f4cf7d', { top: '#5ab5b2', bun: 1 }),
  lady3: P('#b57c55', '#2a1c20', '#e9a53f', '#c4842a', '#a8404a', { top: '#f3c060', bun: 1 }), lady4: P('#9a633f', '#1f1820', '#8a62a8', '#6c4a88', '#f4cf7d', { top: '#ab84c4', bun: 1 }), lady5: P('#b07850', '#241a1e', '#6f9f5a', '#547d42', '#f4cf7d', { top: '#93bd78', bun: 1 }),
  guard: P('#a26a44', '#1d1722', '#a8543a', '#823d2a', '#f0b451', { gown: 0, armour: 1, turban: '#6a3a4a' }), page: P('#9a623f', '#241b20', '#e8dcc2', '#c6b694', '#c25b3a', { ...bare }),
  // 城里和路上
  man: P('#a26a44', '#241b20', '#e8dcc2', '#c9ba98', '#5f8f7a', { ...bare }), man2: P('#94603d', '#241b20', '#e7d6ae', '#c4b083', '#c25b3a', { ...bare, turban: '#d9713f' }), merchant: P('#a8714a', '#4a3a36', '#c98a4a', '#a56c34', '#7a2f3a', { turban: '#f0d9a0', beard: '#4a3a36' }),
  woman: P('#a87048', '#1f1820', '#c94a68', '#a23753', '#f0b451', { veil: '#e8909e', bun: 1 }), woman2: P('#9a633f', '#1f1820', '#4a86a8', '#366a88', '#f0b451', { veil: '#a9cbd8', bun: 1 }), child: P('#a87048', '#1f1820', '#e9b357', '#c9913d', '#5f8f7a', { ...bare }), farmer: P('#a26a44', '#241b20', '#dccba0', '#b8a678', '#8a5a34', { ...bare, turban: '#e7d6ae' }),
  oldman: P('#9c7257', '#eeeae2', '#c9bda6', '#a89c86', '#8a7a68', { ...bare, beard: 1 }), // 天神变出来的老人
  sickman: P('#b59a7c', '#4a4040', '#cfc8b4', '#aca590', '#8f8a76', { ...bare }), // 天神变出来的病人（坐着，靠着别人）
  mourner: P('#94603d', '#241b20', '#efe9dc', '#cdc6b6', '#cdc6b6', { ...bare }), mourner2: P('#9a633f', '#1f1820', '#f0ebe0', '#cfc8ba', '#cfc8ba', { veil: '#f7f3ea', bun: 1 }), // 送葬的人，穿白
  hunter: P('#a56b45', '#1d1722', '#c9702f', '#a35620', '#5a3a2a', { ...bare, robe: 1 }), // 第 6 章和太子换衣服的猎人
  milkmaid: P('#a87048', '#1f1820', '#3f5f8a', '#2f4a6e', '#f3ead9', { top: '#54779f', bun: 1 }), // 难陀波罗，端乳粥来的牧女（第 12 章）
  // 山林里的修行人
  asita: P('#a56d47', '#f3efe6', '#d98a4a', '#b56a30', '#efe0bf', { ...bare, robe: 1, beard: 1, bun: 1 }), // 阿私陀仙人
  ascetic: P('#96603c', '#5a4a42', '#b8743f', '#94582a', '#e0c48a', { ...bare, beard: '#5a4a42', bun: 1 }), ascetic2: P('#a56b45', '#cfc6b8', '#a8875a', '#866a42', '#c9b48a', { ...bare, robe: 1, beard: '#cfc6b8', bun: 1 }), ascetic3: P('#a56b45', '#2f2422', '#7f8a56', '#636c3e', '#cbbf8a', { ...bare, bun: 1 }),
  arada: P('#a56d47', '#e6dfd2', '#c9a24a', '#a57f30', '#f3e6c0', { ...bare, robe: 1, beard: '#e6dfd2', bun: 1 }), udraka: P('#94603d', '#a89c90', '#9a5a3a', '#784228', '#e0c48a', { ...bare, robe: 1, beard: '#a89c90', bun: 1 }), // 两位老师：阿罗蓝、郁陀伽
  // 摩揭陀国
  bimbisara: P('#a26a44', '#241a1e', '#2f6b8f', '#22506e', '#f0b451', { top: '#3f86ab', crown: 1, armour: 0 }), // 频婆娑罗王，年轻的王
  // 第 13 章
  mara: P('#7a5a72', '#17101f', '#4a2350', '#351839', '#e0607a', { top: '#5f2f63', edge: '#f2a0a8', crown: 1, far: '#644860' }), maradaughter: P('#8d6880', '#1f1428', '#8f3f7a', '#6c2c5c', '#f2a0a8', { top: '#ab5a94', bun: 1, far: '#74546a' }), maradaughter2: P('#8d6880', '#1f1428', '#a8485a', '#823443', '#f2c0a8', { top: '#c56a78', bun: 1, far: '#74546a' }), maradaughter3: P('#8d6880', '#1f1428', '#5a4a9a', '#443678', '#d0b0f0', { top: '#7a6abb', bun: 1, far: '#74546a' }),
};
/** 天色：从上到下 */
export const BC_SKIES = { dawn: ['#3a3f70', '#a0688c', '#f3a884', '#fbdca6'], day: ['#5aa3c4', '#a3d2d0', '#f2e6bf'], dusk: ['#3a2a5e', '#94517a', '#e88a66', '#f8c882'], night: ['#0a0e2c', '#182052', '#3a3c74'], late: ['#07091f', '#0f1540', '#232a5c'], pale: ['#8fb0ae', '#cfd8bc', '#f1e6c4'], green: ['#2a5650', '#5a8f74', '#c4d79a'], dark: ['#0a0718', '#1a1030', '#33203f'] };
/** 宫里墙、柱、地的颜色 */
const HALL = {
  day: { wall: ['#d98f63', '#efc08a', '#f7dcae'], pil: '#fdf3de', pil2: '#e6cfa8', trim: '#c9603f', floor: '#a8553f', tile: '#bd6a4e', win: ['#7fc0cc', '#d9e8cf'], cloth: '#c2413c' },
  dusk: { wall: ['#5a3058', '#a14f5f', '#e08c64'], pil: '#eeb58c', pil2: '#c98667', trim: '#8f3b48', floor: '#6d3345', tile: '#7f4150', win: ['#8a4c78', '#f6bb78'], cloth: '#a8354a' },
  night: { wall: ['#16122f', '#2c2050', '#4d3260'], pil: '#5d4880', pil2: '#443363', trim: '#a8693c', floor: '#33234a', tile: '#3d2b56', win: ['#0c1236', '#27336b'], cloth: '#6e2a4c' },
};

export function bcStage(K, MORE = {}) {
  const { g } = K, FOLK = { ...BC_FOLK, ...MORE }, C = cast(K, FOLK), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree } = C;
  const u1 = (x) => ((x % 1) + 1) % 1; // 取余，负数也落在 0–1
  const grad = (y0, y1, cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
  const curve = (c, w, f) => { g.beginPath(); f(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  const shape = (c, f) => { g.beginPath(); f(); g.closePath(); g.fillStyle = c; g.fill(); };
  const cam = (p, now) => ({ cx: p.cx + Math.sin(now * 0.5) * 0.9, cy: p.cy + Math.sin(now * 0.37) * 0.6, z: p.z });
  const stars = (a, now) => { for (let n = 0; n < 80; n++) oval(-280 + RN[n] * 960, -120 + RN[n + 80] * 260, 0.5 + RN[n + 160] * 0.9, 0.5 + RN[n + 160] * 0.9, `rgba(240,236,255,${a * (0.45 + 0.35 * Math.sin(now * 1.4 + n))})`); };
  const ridge = (y, h, c, f = 0.013, o = 0) => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y - h * (0.6 + 0.4 * Math.sin(x * f + o) + 0.22 * Math.sin(x * f * 2.7 + o * 2))]); q.push([1900, 1100]); poly(q, c); };
  const flat = (y, c) => box(-1600, y, 3600, 1300, c);
  /** 天 + 日月星云 + 远山（雪山）。sun: [x, y, 半径]；hills: [远, 近] 或 null；snow 1 最远一层是雪山 */
  function sky(kind, v, now, { sun, hills = ['#8a8fb0', '#6f8a86'], y = 206, snow = 0 } = {}) {
    const dark = kind === 'night' || kind === 'late' || kind === 'dark'; wash(BC_SKIES[kind]);
    if (dark || kind === 'dusk') lens(v, 0.12, () => stars(dark ? 1 : 0.35, now));
    if (sun) lens(v, 0.14, () => { const [x, sy, r] = sun; glow(x, sy, r * 7, 0.55, dark ? '200,215,255' : '255,232,176'); oval(x, sy, r, r, dark ? '#f3eedb' : '#fff0c4'); });
    if (kind === 'day' || kind === 'dawn' || kind === 'pale') lens(v, 0.18, () => { for (let n = 0; n < 6; n++) { const x = -360 + u1((n * 210 + now * 3) / 1260) * 1260, cy = 14 + RN[n] * 76; oval(x, cy, 46, 6, 'rgba(255,252,240,.5)'); oval(x + 18, cy - 6, 26, 7, 'rgba(255,252,240,.45)'); } });
    if (snow) lens(v, 0.2, () => { for (let n = -4; n < 10; n++) { const x = n * 88 + RN[n + 20] * 30, h = 62 + RN[n + 40] * 46; poly([[x - 78, y + 4], [x, y - h], [x + 84, y + 4]], dark ? '#2c376c' : '#a9bccb'); poly([[x - 26, y - h * 0.67], [x, y - h], [x + 27, y - h * 0.68], [x + 11, y - h * 0.6], [x + 2, y - h * 0.72], [x - 9, y - h * 0.58]], dark ? '#7f8fc4' : '#f7f5ec'); } });
    if (hills) { lens(v, 0.28, () => ridge(y - 8, 28, hills[0], 0.011, 1)); lens(v, 0.45, () => ridge(y + 2, 16, hills[1], 0.017, 4)); }
  }

  // ── 太子的那团光 ──
  /** (x, y) 光的中心。r 大小（婴儿 6–7，小孩 9，成人 12–14，证道后 18+）；a 浓淡；bright 照得多亮（低落 0.45，平常 1，13–14 章 1.4–2）；shake 受震动时抖；cool 1 素净一些（第 6 章起） */
  const siddhartha = (x, y, now, { r = 13, a = 1, bright = 1, shake = 0, cool = 0 } = {}) => {
    if (a <= 0.01 || r <= 0) return; const q = 1 + 0.05 * Math.sin(now * 1.7), dx = shake * Math.sin(now * 17) * 1.6, c = cool ? '255,232,178' : '255,202,112'; x += dx; y += Math.sin(now * 1.1) * 0.9;
    glow(x, y, r * 6.6 * q * (0.7 + 0.3 * bright), 0.5 * a * Math.min(1.6, bright), c); glow(x, y, r * 2.9 * q, 0.95 * a * (0.45 + 0.55 * Math.min(1, bright)), c);
    const w = r * 1.55, z = g.createRadialGradient(x, y, 0, x, y, w), d = cl(bright, 0.3, 1); z.addColorStop(0, `rgba(255,252,236,${a})`); z.addColorStop(0.42, `rgba(255,${Math.round(lerp(214, 240, d))},${Math.round(lerp(140, 184, d))},${a})`); z.addColorStop(0.68, `rgba(${cool ? '255,218,138' : '252,186,78'},${0.85 * a})`); z.addColorStop(1, `rgba(${c},0)`); g.fillStyle = z; g.fillRect(x - w, y - w, w * 2, w * 2);
    for (let n = 0; n < 6; n++) { const u = u1(RN[n + 60] + now * (0.14 + RN[n] * 0.1)), t = RN[n + 30] * TAU; oval(x + Math.cos(t + now * 0.3) * r * (1.1 + u), y + Math.sin(t) * r * 0.8 - u * r * 2.4, 1.1, 1.1, `rgba(255,236,180,${a * 0.85 * bright * Math.sin(Math.PI * u)})`); }
  };
  /** 婴儿时：襁褓里的一团光（配合抱着的手放在 (x, y)） */
  const swaddle = (x, y, k, now, { bright = 1, c = '#fdf3e0', d = '#e6d2ae' } = {}) => { siddhartha(x, y - 8 * k, now, { r: 6.4 * k, bright }); put(x, y, k, () => { shape(c, () => { g.moveTo(-17, -9); g.quadraticCurveTo(-15, 9, 2, 10); g.quadraticCurveTo(18, 8, 19, -7); g.quadraticCurveTo(8, 2, -2, 0); g.quadraticCurveTo(-11, -1, -17, -9); }); curve(d, 1.8, () => { g.moveTo(-12, -1); g.quadraticCurveTo(0, 7, 15, -1); }); }); };
  /** 普通人家的婴儿（罗睺罗）：襁褓里露一个小脑袋 */
  const baby = (x, y, k, now = 0, c = '#f3c25a', d = '#d39c38') => put(x, y + Math.sin(now * 1.4) * 0.4, k, () => { oval(12, -8, 6, 6.4, '#1f1820'); oval(12.8, -6.8, 5.2, 5.6, '#b57c55'); shape(c, () => { g.moveTo(-18, -5); g.quadraticCurveTo(-14, -13, 0, -12); g.quadraticCurveTo(10, -10, 17, -2); g.quadraticCurveTo(12, 9, -2, 9); g.quadraticCurveTo(-16, 7, -18, -5); }); curve(d, 1.8, () => { g.moveTo(-12, 1); g.quadraticCurveTo(0, 5, 12, 0); }); });
  /** 天上的神：只画云边一排淡淡的光（经文说他们隐着身形） */
  const devas = (x, y, a, now, m = 5, w = 46) => { if (a <= 0.01) return; for (let n = 0; n < m; n++) { const px = x + (n - (m - 1) / 2) * w + Math.sin(now * 0.4 + n * 2) * 4, py = y + Math.abs(n - (m - 1) / 2) * 7 + Math.sin(now * 0.7 + n) * 3; glow(px, py, 30, 0.7 * a, '214,232,255'); oval(px, py, 3.6, 5.6, `rgba(250,252,255,${0.95 * a})`); oval(px - 4, py + 15, 26, 5.4, `rgba(236,242,255,${0.4 * a})`); oval(px + 9, py + 11, 15, 5, `rgba(236,242,255,${0.4 * a})`); } };

  // ── 房子 ──
  /** 印度古时的马蹄形拱：底边中点 (x, y)，半宽 w，高 h */
  const arch = (x, y, w, h, c) => shape(c, () => { g.moveTo(x - w * 0.86, y); g.lineTo(x - w * 0.86, y - h * 0.42); g.bezierCurveTo(x - w * 1.25, y - h * 0.8, x - w * 0.5, y - h * 0.92, x, y - h); g.bezierCurveTo(x + w * 0.5, y - h * 0.92, x + w * 1.25, y - h * 0.8, x + w * 0.86, y - h * 0.42); g.lineTo(x + w * 0.86, y); });
  /** 筒形屋顶：左右两边 x0 x1，檐在 y，高 h */
  const vault = (x0, x1, y, h, c, d, gold = '#f0b451') => { shape(c, () => { g.moveTo(x0 - 5, y); g.bezierCurveTo(x0 - 2, y - h * 0.9, x0 + 10, y - h, x0 + 18, y - h); g.lineTo(x1 - 18, y - h); g.bezierCurveTo(x1 - 10, y - h, x1 + 2, y - h * 0.9, x1 + 5, y); }); for (let x = x0 + 12; x < x1 - 6; x += 11) limb([[x, y - 3], [x, y - h * 0.82]], d, 1.4); limb([[x0 - 6, y], [x1 + 6, y]], d, 3); const m = Math.max(1, Math.floor((x1 - x0) / 34)); for (let n = 0; n <= m; n++) { const x = lerp(x0 + 18, x1 - 18, n / m); limb([[x, y - h], [x, y - h - 7]], gold, 2); oval(x, y - h - 3.5, 2.6, 2.2, gold); } };
  /** 高楼（像秋云一样白的宫殿），底边中点 (x, y)，高约 150×k。lit 窗里亮多少；night 1 夜里的颜色 */
  const mansion = (x, y, k, { lit = 0, night = 0, floors = 3 } = {}) => put(x, y, k, () => {
    const [w, d, r, rd, hole] = night ? ['#7a78a8', '#5f5c8c', '#5a3f6e', '#442f56', '#1b1a40'] : ['#fdf6e6', '#e2d2b2', '#c4633f', '#9f4a30', '#6d4a48']; const on = lit > 0.05 ? `rgb(${Math.round(lerp(60, 255, lit))},${Math.round(lerp(40, 208, lit))},${Math.round(lerp(60, 128, lit))})` : hole;
    if (lit > 0.05) glow(0, -70, 130, 0.35 * lit);
    for (let f = 0; f < floors; f++) { const hw = 66 - f * 15, y0 = -f * 40, m = 5 - f; box(-hw, y0 - 40, hw * 2, 40, w); box(hw * 0.45, y0 - 40, hw * 0.55, 40, d); for (let n = 0; n < m; n++) { const ax = lerp(-hw + 13, hw - 13, m > 1 ? n / (m - 1) : 0.5); arch(ax, y0 - 5, 6.6, 24, f === 0 && n === (m >> 1) ? hole : on); } if (f) { box(-hw - 9, y0 - 3, hw * 2 + 18, 4, rd); for (let q = -hw - 6; q <= hw + 6; q += 7) limb([[q, y0 - 3], [q, y0 - 9]], d, 1.4); limb([[-hw - 9, y0 - 10], [hw + 9, y0 - 10]], '#e0a855', 1.8); } }
    const hw = 66 - (floors - 1) * 15; vault(-hw, hw, -floors * 40, 22, r, rd);
  });
  /** 街上的房子：底左角 (x, y)，宽 w 高 h；上层窗口的底边在 y - h × 0.52 */
  const townhouse = (x, y, w, h, i = 0, { night = 0, lit = 0 } = {}) => { const [c, d] = (night ? [['#5d5688', '#4a4472'], ['#6a5684', '#54436c'], ['#54608a', '#434c70']] : [['#f7e7c8', '#dcc49a'], ['#f0c79a', '#d2a273'], ['#e9d9b8', '#cbb68e'], ['#eeb79a', '#cc9073']])[i % (night ? 3 : 4)], hole = lit > 0.05 ? '#ffcf82' : night ? '#1f1c42' : '#7a4a42'; box(x, y - h, w, h, c); box(x + w * 0.78, y - h, w * 0.22, h, d); vault(x, x + w, y - h, 17, night ? '#4b355e' : ['#c4633f', '#a8543a', '#b9763f'][i % 3], night ? '#3a294a' : '#8f4530', night ? '#a8804a' : '#f0b451'); const m = w > 90 ? 2 : 1; for (let n = 0; n < m; n++) arch(x + w * (m === 1 ? 0.42 : 0.24 + n * 0.36), y - h * 0.52, 12, 30, hole); box(x + w * 0.05, y - h * 0.52, w * 0.72, 4, night ? '#3a294a' : '#a8543a'); arch(x + w * 0.4, y, 13, h * 0.36, night ? '#1f1c42' : '#5f3a38'); if (i % 2) { poly([[x + w * 0.1, y - h * 0.42], [x + w * 0.72, y - h * 0.42], [x + w * 0.8, y - h * 0.32], [x + w * 0.02, y - h * 0.32]], night ? '#5a3a66' : ['#3a979c', '#d9647a'][(i >> 1) % 2]); } };
  /** 阳台：站在里面的人由 who() 画（原点是阳台地板的中点），栏杆盖在前面。w 半宽 */
  const balcony = (x, y, k, w, who, { night = 0, h = 78, drape = '#c2413c' } = {}) => put(x, y, k, () => { box(-w - 8, -h - 12, w * 2 + 16, h + 26, night ? '#6a5a90' : '#f7e7c8'); box(-w, -h, w * 2, h, night ? '#241c48' : '#7d4a48'); g.save(); g.beginPath(); g.rect(-w, -h, w * 2, h); g.clip(); who?.(); g.restore(); for (const d of [-1, 1]) shape(drape, () => { g.moveTo(d * w, -h); g.lineTo(d * (w - 16), -h); g.quadraticCurveTo(d * (w - 14), -h * 0.62, d * w, -h * 0.5); }); box(-w - 8, -28, w * 2 + 16, 5, night ? '#8a6a9a' : '#c4633f'); for (let q = -w - 4; q <= w + 4; q += 9) limb([[q, -24], [q, -2]], night ? '#8f80b4' : '#fdf3de', 3); box(-w - 12, -4, w * 2 + 24, 8, night ? '#54436c' : '#c4633f'); box(-w - 12, 4, w * 2 + 24, 5, night ? '#443363' : '#9f4a30'); vault(-w - 6, w + 6, -h - 12, 18, night ? '#4b355e' : '#c4633f', night ? '#3a294a' : '#9f4a30'); });
  /** 城门：底边中点 (x, y)，宽约 170×k 高约 190×k，open 0 关 → 1 开。门洞里 inside() 画看得见的外面（原点在门槛中点） */
  const gate = (x, y, k, { open = 0, night = 0, inside } = {}) => put(x, y, k, () => {
    const [c, d, r, w, e] = night ? ['#5f5788', '#48416c', '#4b355e', '#4a3350', '#a8804a'] : ['#e9cfa2', '#c9a877', '#c4633f', '#8a4a34', '#f0b451'];
    g.save(); g.beginPath(); g.rect(-36, -112, 72, 112); g.clip(); box(-36, -112, 72, 112, night ? '#182052' : '#f6dda8'); inside?.(); g.restore();
    const leaf = 36 * (1 - open * 0.86); for (const s of [-1, 1]) { poly([[s * 36, -112], [s * (36 - leaf), -112 + open * 9], [s * (36 - leaf), -open * 5], [s * 36, 0]], w); for (let n = 0; n < 4; n++) limb([[s * 35, -98 + n * 28], [s * (37 - leaf), -97 + n * 28 + open * 3]], e, 2); if (open < 0.4) oval(s * 5, -52, 3, 3, e); }
    for (const s of [-1, 1]) { box(s > 0 ? 36 : -84, -140, 48, 140, c); box(s > 0 ? 68 : -52, -140, 16, 140, d); for (let n = 0; n < 5; n++) limb([[(s > 0 ? 40 : -80) + (n % 2) * 14, -24 - n * 24], [(s > 0 ? 54 : -66) + (n % 2) * 14, -24 - n * 24]], d, 2); arch(s * 60, -96, 9, 28, night ? '#1f1c42' : '#7a4a42'); vault(s > 0 ? 34 : -86, s > 0 ? 86 : -34, -140, 22, r, night ? '#3a294a' : '#9f4a30', e); }
    box(-40, -132, 80, 22, c); limb([[-40, -111], [40, -111]], e, 3); for (let n = -3; n <= 3; n++) oval(n * 11, -121, 3.2, 3.2, e);
  });
  /** 城墙，从 x0 到 x1，顶在 y - h */
  const wall = (x0, x1, y, h, night = 0) => { const [c, d] = night ? ['#524a7a', '#40395f'] : ['#dcbd8c', '#bf9b69']; box(x0, y - h, x1 - x0, h, c); for (let x = x0; x < x1; x += 20) box(x, y - h - 9, 12, 10, c, 2); limb([[x0, y - h + 8], [x1, y - h + 8]], d, 3); for (let x = x0 + 14, i = 0; x < x1; x += 34, i++) limb([[x, y - h * (0.3 + 0.4 * RN[i % 200])], [x + 13, y - h * (0.3 + 0.4 * RN[i % 200])]], d, 2); };

  // ── 摆设 ──
  /** 高脚灯，底在 (x, y) */
  const lampstand = (x, y, k, now, on = 1) => { put(x, y, k, () => { limb([[-9, 0], [9, 0]], '#a8693c', 4); limb([[0, 0], [0, -62]], '#d8a045', 3.4); oval(0, -34, 4, 5, '#f0b451'); }); oil(x - 1 * k, y - 62 * k, 1.05 * k, now, on); };
  /** 帷幔：从 (x, y) 挂下来，宽 w 高 h；open 0 垂着 → 1 收到两边 */
  const curtain = (x, y, w, h, now, { open = 0, c = '#c2413c', d = '#9a3034', sway = 1 } = {}) => { for (const s of [-1, 1]) { const x0 = s < 0 ? x : x + w, half = (w / 2) * lerp(1.02, 0.24, open), q = Math.sin(now * 0.9 + x) * 2.4 * sway; shape(c, () => { g.moveTo(x0, y); g.lineTo(x0 - s * half, y); g.bezierCurveTo(x0 - s * half * lerp(1, 1.5, open) + q, y + h * 0.4, x0 - s * half * lerp(1, 0.5, open), y + h * 0.6, x0 - s * half * lerp(1, 0.9, open) + q, y + h); g.lineTo(x0, y + h); }); for (let n = 1; n < 4; n++) curve(d, 2, () => { const t = n / 4; g.moveTo(x0 - s * half * t, y + 4); g.quadraticCurveTo(x0 - s * half * t * lerp(1, 1.3, open), y + h * 0.4, x0 - s * half * t + q * t, y + h - 3); }); limb([[x0, y + h], [x0 - s * half * lerp(1, 0.9, open) + q, y + h]], '#f0b451', 2.6); } limb([[x - 4, y], [x + w + 4, y]], '#d8a045', 4); };
  /** 宝座：底边中点 (x, y)，坐处离地 46×k，座板宽 60×k；坐的人放在 (x - 8, y - 22 × k) seat 24，太子的光放在 (x, y - 74 × k) */
  const throne = (x, y, k, face = 1) => put(x, y, k, () => { box(-52, -10, 104, 10, '#a8693c', 2); box(-42, -22, 84, 13, '#c98a3c', 2); poly([[-32, -22], [-34, -104], [-20, -122], [-6, -106], [-6, -22]], '#9a3034'); limb([[-34, -22], [-34, -104], [-20, -122], [-6, -106]], '#f4cf7d', 4); box(-34, -48, 64, 9, '#e0a040', 3); box(-32, -40, 60, 18, '#8c3340'); for (const u of [-22, -2, 18]) oval(u, -31, 3, 3, '#f0b451'); limb([[28, -46], [28, -62], [6, -62]], '#e0a040', 4); }, 0, face);
  /** 卧榻：底边中点 (x, y)，榻面离地 30×k，长 130×k */
  const couch = (x, y, k, c = '#e98a7a', d = '#c4633f') => put(x, y, k, () => { for (const u of [-54, 54]) { limb([[u, 0], [u, -22]], '#d8a045', 6); oval(u, -10, 5, 5, '#5fb0a8'); } box(-64, -28, 128, 12, '#d8a045', 3); box(-61, -36, 122, 11, c, 5); shape(d, () => { g.moveTo(-60, -28); g.quadraticCurveTo(-30, -14, 0, -27); g.quadraticCurveTo(30, -14, 60, -28); g.lineTo(60, -31); g.lineTo(-60, -31); }); oval(-50, -42, 15, 8, '#fdf3de', -0.2); });
  /** 白伞：柄底在 (x, y)，高 h */
  const parasol = (x, y, h, k = 1, now = 0) => { const q = Math.sin(now * 1.1 + x) * 1.2; limb([[x, y], [x + q, y - h]], '#d8a045', 2.6 * k); put(x + q, y - h, k, () => { shape('#fdf6e6', () => { g.moveTo(-36, 6); g.quadraticCurveTo(-28, -17, 0, -20); g.quadraticCurveTo(28, -17, 36, 6); }); for (let n = -3; n <= 3; n++) limb([[n * 11, 6], [n * 11, 11 + (n % 2) * 2]], '#f0b451', 2.4); limb([[-36, 6], [36, 6]], '#e6cfa0', 2.4); limb([[0, -20], [0, -27]], '#f0b451', 3); }); };
  /** 象牙轿子：吊杆在 y - 62×k，轿底在 y - 14×k；里面坐的人用 inside() 画（原点在轿底中点）。(x, y) 是地面 */
  const palanquin = (x, y, k, now, inside) => put(x, y + Math.sin(now * 5) * 0.8, k, () => { box(-40, -96, 80, 82, '#7d3a48', 6); inside && put(0, -20, 1, inside); for (const s of [-1, 1]) shape('#f3b2a0', () => { g.moveTo(s * 41, -96); g.lineTo(s * 24, -96); g.quadraticCurveTo(s * 24, -60, s * 41, -46); }); box(-46, -26, 92, 14, '#fdf3de', 4); for (let n = -3; n <= 3; n++) oval(n * 12, -19, 3.2, 3.2, n % 2 ? '#e58f8a' : '#f0b451'); for (const u of [-41, 41]) limb([[u, -20], [u, -98]], '#fdf3de', 5); shape('#fdf3de', () => { g.moveTo(-52, -96); g.quadraticCurveTo(-34, -126, 0, -130); g.quadraticCurveTo(34, -126, 52, -96); }); limb([[-52, -96], [52, -96]], '#f0b451', 3); limb([[0, -130], [0, -139]], '#f0b451', 3); for (let n = 0; n < 9; n++) oval(-48 + n * 12, -91 + Math.sin((n / 8) * Math.PI * 4) * 3, 3, 3, '#ffffff'); limb([[-112, -62], [-44, -62]], '#a8693c', 5); limb([[44, -62], [112, -62]], '#a8693c', 5); });
  /** 立着的鼓；手鼓 */
  const drum = (x, y, k, c = '#b8433a') => put(x, y, k, () => { shape(c, () => { g.moveTo(-15, -30); g.quadraticCurveTo(-21, -12, -10, 0); g.lineTo(10, 0); g.quadraticCurveTo(21, -12, 15, -30); }); oval(0, -30, 15, 5, '#f7e7c8'); limb([[-15, -27], [-17, -14], [-10, -2]], '#f0b451', 1.8); limb([[15, -27], [17, -14], [10, -2]], '#f0b451', 1.8); limb([[0, -25], [0, -2]], '#f0b451', 1.6); });
  /** 弓形琴（古印度的琴）：坐着弹的人抱在身前，(x, y) 是琴身底 */
  const harp = (x, y, k, f = 1) => put(x, y, k, () => { curve('#8a4a2a', 5, () => { g.moveTo(-14, -4); g.quadraticCurveTo(26, 4, 27, -40); }); oval(-6, -5, 15, 7, '#c9803a'); for (let n = 0; n < 5; n++) limb([[-12 + n * 5, -9], [16 + n * 2.6, -9 - n * 6]], '#fdf3de', 1); oval(27, -41, 3, 3, '#f0b451'); }, 0, f);
  /** 送葬的担架：白布幔盖着，两头各要两个人抬；杆离地 h */
const bier = (x, y, k, h = 62) => put(x, y, k, () => { limb([[-86, -h], [86, -h]], '#8a5a34', 5); shape('#e4d9c4', () => { g.moveTo(-62, -h); g.lineTo(62, -h); g.quadraticCurveTo(48, -h + 15, 32, -h + 8); g.quadraticCurveTo(10, -h + 16, -10, -h + 8); g.quadraticCurveTo(-32, -h + 16, -62, -h); });
    shape('#fbf7ee', () => { g.moveTo(-60, -h + 1); g.bezierCurveTo(-60, -h - 24, -36, -h - 25, -34, -h - 9); g.bezierCurveTo(-28, -h - 22, -8, -h - 24, 4, -h - 16); g.quadraticCurveTo(24, -h - 11, 40, -h - 11); g.bezierCurveTo(44, -h - 25, 58, -h - 24, 60, -h + 1); }); curve('#d9cdb6', 1.8, () => { g.moveTo(-6, -h - 8); g.quadraticCurveTo(16, -h - 4, 38, -h - 5); }); limb([[-26, -h - 9], [-14, -h - 11], [-4, -h - 8]], '#e6dcc8', 5);
    curve('#f0b451', 2.6, () => { g.moveTo(-33, -h - 11); g.quadraticCurveTo(-27, -h - 3, -20, -h - 17); }); oval(-27, -h - 6, 3, 3, '#c2413c'); curve('#f0b451', 2.6, () => { g.moveTo(-59, -h - 9); g.quadraticCurveTo(-49, -h - 14, -38, -h - 12); }); for (let n = 0; n < 5; n++) oval(6 + n * 7, -h - 13 + n * 0.8, 3.2, 2.8, n % 2 ? '#e8736a' : '#f3b84a'); });
  /** 躺着睡的人：头在左（face 1），who 查长相；(x, y) 是身子底下那条线的中点 */
  const sleeper = (who, x, y, k, now, face = 1) => { const c = FOLK[who]; put(x, y, k, () => { const b = Math.sin(now * 1.1 + x) * 0.8; limb([[-30, -7], [-48, -3]], c.skin, 6); shape(c.cloth, () => { g.moveTo(-28, 0); g.quadraticCurveTo(-30, -19 - b, -8, -17 - b); g.quadraticCurveTo(12, -25 - b, 30, -14); g.quadraticCurveTo(48, -10, 54, 0); }); curve(c.shade, 2, () => { g.moveTo(-8, -12); g.quadraticCurveTo(14, -16, 40, -5); }); limb([[52, -2], [59, -2]], c.skin, 5); if (c.top) shape(c.top, () => { g.moveTo(-31, 0); g.quadraticCurveTo(-32, -18 - b, -12, -17 - b); g.lineTo(-10, 0); }); oval(-42, -11, 10.4, 10, c.hair); oval(-39, -8.4, 8, 8, c.skin); if (c.bun) oval(-52, -14, 5, 5, c.hair); limb([[-22, -12], [-28, -2], [-40, -1]], c.skin, 5.4); }, 0, face); };
  /** 小玩具：金象、鹿车 */
  const toys = (x, y, k) => put(x, y, k, () => { put(0, 0, 0.3, () => C.tusker(0, 0, 1, '#f0b451')); oval(39, -3, 3.4, 3.4, '#8a4a2a'); oval(54, -3, 3.4, 3.4, '#8a4a2a'); box(34, -12, 25, 7, '#e0a040', 2); limb([[59, -9], [69, -9]], '#8a4a2a', 1.6); oval(75, -12, 8, 4.4, '#c9803a'); for (const u of [70, 79]) limb([[u, -10], [u, 0]], '#c9803a', 2.2); limb([[81, -14], [85, -20]], '#c9803a', 3); limb([[85, -21], [84, -28]], '#8a5a34', 1.3); limb([[86, -21], [90, -27]], '#8a5a34', 1.3); });
  /** 脱下来的东西（第 5、6 章）：剑、割下的头发、首饰、叠好的衣服 */
  const sword = (x, y, h, rot = 0) => put(x, y, h / 60, () => { poly([[-3.4, -12], [3.4, -12], [2.6, -54], [0, -60], [-2.6, -54]], '#e9eef0'); limb([[0, -14], [0, -52]], '#b9c4ca', 1.2); limb([[-9, -12], [9, -12]], '#f0b451', 4); limb([[0, -10], [0, 0]], '#8c3340', 5); oval(0, 1, 3.6, 3.6, '#f0b451'); }, rot);
  const locks = (x, y, k) => put(x, y, k, () => { for (let n = 0; n < 7; n++) curve(n % 2 ? '#1f1820' : '#34262e', 3.4, () => { g.moveTo(-18 + n * 5, -2); g.bezierCurveTo(-14 + n * 6, -14 - RN[n] * 6, -4 + n * 5, 4, 2 + n * 5, -7 - RN[n + 9] * 5); }); limb([[-6, -9], [2, -2]], '#f0b451', 3); });
  const jewels = (x, y, k) => { put(x, y, k, () => { curve('#f0b451', 3.4, () => { g.ellipse(0, -4, 18, 5.4, 0, 0, TAU); }); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; oval(Math.cos(t) * 18, -4 + Math.sin(t) * 5.4, 3, 3, n % 2 ? '#c2413c' : '#fdf3de'); } poly([[20, 0], [20, -12], [25, -7], [30, -15], [35, -7], [40, -12], [40, 0]], '#f0b451'); oval(30, -4, 2.6, 2.6, '#3a979c'); }); };
  const cloth = (x, y, k, c = '#f3ead9', d = '#d3c4a4') => put(x, y, k, () => { box(-22, -7, 44, 7, d, 3); box(-20, -14, 40, 8, c, 3); limb([[-18, -7], [18, -7]], '#f0b451', 1.4); });
  /** 一串脚印，从 (x0, y) 到 x1，出现到第 n 个 */
  const footprints = (x0, x1, y, n = 9, c = 'rgba(90,60,50,.4)') => { const m = Math.max(1, Math.round(Math.abs(x1 - x0) / 17)); for (let i = 0; i < Math.min(n, m + 1); i++) { const x = lerp(x0, x1, i / m), yy = y + (i % 2 ? 4 : -2); oval(x, yy, 4.6, 1.9, c); oval(x + Math.sign(x1 - x0) * 5.4, yy, 1.6, 1.4, c); } };
  const bowl = (x, y, k, full = 1) => put(x, y, k, () => { shape('#b8743f', () => { g.moveTo(-13, -11); g.quadraticCurveTo(-11, 0, 0, 0); g.quadraticCurveTo(11, 0, 13, -11); }); oval(0, -11, 13, 3.4, full ? '#fffaf0' : '#7a4a2a'); limb([[-13, -11], [13, -11]], '#e0b060', 1.2); });

  // ── 马与车 ──
  /** 白马犍陟：头朝右（face -1 朝左），背高约 76×k，k 用 1–1.15。go 0 站 → 1 跑（步子快慢 pace）；nod 0 昂头 → 1 头垂到地；saddle 1 有鞍；rein 1 有缰绳，牵马的手在 hand（以马蹄线原点为准，朝前为正）；rider() 画鞍上的东西（原点在鞍上）。空鞍就不给 rider */
  const kanthaka = (x, y, k, now, { face = 1, go = 0, pace = 9, nod = 0, saddle = 1, rein = 1, hand, rider, night = 0, c = night ? '#dfe0f2' : '#fbf6ea', d = night ? '#aeb0d4' : '#d9cdb8' } = {}) => put(x, y, k, () => {
    const t = now * pace, bob = go * Math.abs(Math.sin(t)) * 4, by = -58 - bob, m = '#c7a877';
    const leg = (ux, ph, col, back) => { const q = Math.sin(t + ph) * go, lift = Math.max(0, Math.cos(t + ph)) * go, kx = ux + q * 13 + (back ? -3 : 2) * (1 - go), ky = -29 - bob * 0.5 - lift * 5, fx = ux + q * 25 - (back ? -1 : 0), fy = -2 - lift * 13; limb([[ux, by + 8], [kx, ky]], col, 9); limb([[kx, ky], [fx, fy]], col, 5.6); limb([[fx, fy], [fx + 4, fy]], '#6a5a52', 5); };
    leg(-25, 2.4, d, 1); leg(24, 0.6, d, 0);
    curve(m, 6, () => { const w = Math.sin(now * 1.6) * 3; g.moveTo(-37, by - 6); g.bezierCurveTo(-52 - go * 14, by - 8, -50 - go * 18, by + 16 - go * 10, -47 - go * 24 + w, by + 34 - go * 22); });
    oval(0, by, 38, 16.5, c); oval(-24, by - 2, 16, 16, c); oval(24, by - 1, 15, 16, c);
    const an = lerp(-1.02, 0.78, nod) + Math.sin(now * 0.9) * 0.02 + go * 0.22, nx = 29, ny = by - 7, hx = nx + Math.cos(an) * 35, hy = ny + Math.sin(an) * 35, ca = Math.cos(an), sa = Math.sin(an);
    poly([[nx - 15, ny + 0], [nx + 6, ny + 14], [hx - sa * 6, hy + ca * 6], [hx + sa * 7 - ca * 3, hy - ca * 7 - sa * 3]], c); limb([[nx - 6, ny + 2], [hx, hy]], c, 13);
    curve(m, 5, () => { g.moveTo(nx - 14, ny - 1); g.quadraticCurveTo((nx + hx) / 2 + sa * 12, (ny + hy) / 2 - ca * 12, hx + sa * 7, hy - ca * 7); });
    const ha = lerp(0.62, 1.25, nod) , mx = hx + Math.cos(ha) * 23, my = hy + Math.sin(ha) * 23; limb([[hx, hy], [lerp(hx, mx, 0.5), lerp(hy, my, 0.5)]], c, 13); limb([[hx, hy], [mx, my]], c, 9.4); poly([[hx - 5 + sa * 4, hy - 5], [hx - 2 + sa * 7, hy - 16], [hx + 4, hy - 5]], c); oval(hx + Math.cos(ha) * 8 + 2, hy + Math.sin(ha) * 8 - 2, 1.5, 1.7, '#3a2a2a');
    leg(-19, 0, c, 1); leg(29, 3.6, c, 0);
    if (saddle) { shape('#b8433a', () => { g.moveTo(-15, by - 16); g.lineTo(15, by - 16); g.lineTo(19, by + 9); g.quadraticCurveTo(2, by + 15, -19, by + 9); }); limb([[-19, by + 9], [0, by + 13], [19, by + 9]], '#f0b451', 2.6); limb([[-14, by - 17], [-6, by - 14], [8, by - 14], [15, by - 19]], '#8a4a2a', 6); }
    limb([[31, by - 12], [38, by + 6]], '#d8a045', 2.6);
    if (rein) { const bx = lerp(hx, mx, 0.72), byy = lerp(hy, my, 0.72); limb([[bx - 5, byy + 5], [bx + 4, byy - 6]], '#c2413c', 2.2); const [ex, ey] = hand ?? [8, by - 18]; curve('#c2413c', 1.8, () => { g.moveTo(bx, byy + 3); g.quadraticCurveTo((bx + ex) / 2, Math.max(byy, ey) + 7, ex, ey); }); }
    if (rider) put(0, by - 20, 1, rider);
  }, 0, face);
  /** 太子的金车（第 3 章），头朝右：地面在 y，车板离地 34×k，后面撑白伞。light 太子的光有多亮（0 不画）；roll 车走了多远（轮子按它转）；go 马在跑；driver 驾车人；over() 画在车板上（原点在车板中点） */
  const goldcar = (x, y, k, now, { go = 0, roll = 0, light = 1, shake = 0, driver = 'driver', turnHead = 0, tell = 0, over } = {}) => put(x, y, k, () => {
    for (const [hx, dy, o] of [[128, -7, 0.9], [150, -5, 0], [122, 0, 2.2], [144, 2, 1.3]]) kanthaka(hx, dy, 0.92, now + o, { go, pace: 6, saddle: 0, rein: 0, c: dy < -3 ? '#efe6d2' : '#fbf6ea', d: dy < -3 ? '#cdbfa4' : '#d9cdb8' });
    limb([[52, -30], [96, -44], [150, -48]], '#c98a3c', 4); parasol(-36, -34, 128, 1.05, now);
    if (light) siddhartha(-16, -88, now, { r: 13, bright: light, shake });
    poly([[-58, -34], [-60, -74], [-48, -82], [-38, -70], [-38, -34]], '#e0a040'); limb([[-60, -74], [-48, -82], [-38, -70]], '#fff0c0', 3);
    person(driver, 32, -34, { k: 0.86, face: turnHead > 0.5 ? -1 : 1, sit: 1, seat: 14, lean: 0.06, breath: Math.sin(now * 1.4) * 0.5, h1: turnHead > 0.5 ? [lerp(17, 32, tell), lerp(-25, -46 - Math.sin(now * 1.8) * 2, tell)] : [29, -34], h2: turnHead > 0.5 ? [12, -22] : [26, -30] });
    limb([[turnHead > 0.5 ? 22 : 57, turnHead > 0.5 ? -53 : -63], [100, -76], [156, -84]], '#c2413c', 1.8); limb([[turnHead > 0.5 ? 22 : 57, turnHead > 0.5 ? -53 : -63], [98, -70], [150, -78]], '#c2413c', 1.8);
    over && put(0, -34, 1, over);
    poly([[-66, -40], [58, -40], [66, -60], [74, -58], [64, -20], [-56, -20]], '#e9b044'); limb([[-66, -40], [58, -40], [66, -60]], '#fff0c0', 3.4); for (let n = 0; n < 8; n++) oval(-50 + n * 14.5, -30, 3.2, 3.2, n % 2 ? '#c2413c' : '#3a979c');
    for (const wx of [-32, 36]) { oval(wx, -23, 23, 23, '#8a4a2a'); oval(wx, -23, 18.6, 18.6, '#e9b044'); oval(wx, -23, 15.4, 15.4, '#7a3f34'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + roll / 23; limb([[wx, -23], [wx + Math.cos(t) * 17, -23 + Math.sin(t) * 17]], '#f0c868', 2.6); } oval(wx, -23, 5, 5, '#fff0c0'); }
  });

  // ── 草木 ──
  const petals = (now, a = 1, c = ['#f7b7c0', '#fdf3de', '#f3b84a'], m = 26) => { for (let n = 0; n < m; n++) { const u = u1(RN[n + 11] + now * (0.05 + RN[n] * 0.05)); put(-160 + RN[n + 70] * 720 + Math.sin(now * 0.8 + n) * 14, -30 + u * 290, 1, () => oval(0, 0, 3.6, 1.9, c[n % c.length]), now * 0.8 + n); } };
  /** 开满花的树 */
  const blossom = (x, y, k, now = 0, c = '#f2a7b0', d = '#d98090') => put(x, y, k, () => { curve('#6d4a3c', 9, () => { g.moveTo(0, 0); g.quadraticCurveTo(-7, -30, 2, -56); }); limb([[0, -42], [-22, -70]], '#6d4a3c', 5); limb([[1, -48], [25, -72]], '#6d4a3c', 5); const w = Math.sin(now * 0.7 + x) * 1.5; for (const [u, v, r, q] of [[-28, -76, 22, d], [30, -78, 22, d], [2, -98, 28, c], [-16, -84, 21, c], [18, -86, 21, c]]) oval(u + w, v, r * 1.15, r, q); for (let n = 0; n < 12; n++) oval(-36 + RN[n + 5] * 72 + w, -112 + RN[n + 25] * 52, 2.8, 2.8, n % 2 ? '#fff4e6' : '#fbd3d4'); });
  const palm = (x, y, k, now = 0, c = '#4f9a62', d = '#3a7a4e') => put(x, y, k, () => { shape('#9a7048', () => { g.moveTo(-5, 0); g.quadraticCurveTo(0, -50, 10, -94); g.lineTo(15, -93); g.quadraticCurveTo(8, -48, 6, 0); }); for (let n = 0; n < 9; n++) { const t = Math.PI + (n / 8) * Math.PI, w = Math.sin(now * 0.9 + n) * 2; shape(n % 2 ? c : d, () => { g.moveTo(12, -94); g.quadraticCurveTo(12 + Math.cos(t) * 24, -110 + Math.sin(t) * 16, 12 + Math.cos(t) * 46 + w, -94 + Math.sin(t) * 20 + Math.abs(Math.cos(t)) * 24); g.quadraticCurveTo(12 + Math.cos(t) * 22, -96 + Math.sin(t) * 6, 12, -94); }); } });
  const bush = (x, y, k, c = '#5d9a62', f = 0) => put(x, y, k, () => { for (const [u, v, r] of [[-13, -8, 11], [12, -8, 12], [0, -15, 13]]) oval(u, v, r, r * 0.9, c); if (f) for (let n = 0; n < 6; n++) oval(-18 + RN[n + 3] * 36, -22 + RN[n + 13] * 17, 2.6, 2.6, n % 2 ? '#f7b7c0' : '#fdf3de'); });
  const lotus = (x, y, k, c = '#f09aac', d = '#fbd3da') => put(x, y, k, () => { for (const [a, q] of [[-1.05, c], [1.05, c], [-0.55, d], [0.55, d], [0, '#fdeaec']]) put(0, 0, 1, () => shape(q, () => { g.moveTo(0, 0); g.quadraticCurveTo(-7, -10, 0, -21); g.quadraticCurveTo(7, -10, 0, 0); }), a); });
  /** 莲池：中点 (x, y)，半宽 w 半高 h */
  const pond = (x, y, w, h, now, night = 0) => { oval(x, y, w + 7, h + 3.4, night ? '#4a3f66' : '#e6cfa0'); oval(x, y, w, h, night ? '#1f2f66' : '#4fa3ae'); oval(x - w * 0.16, y - h * 0.2, w * 0.7, h * 0.5, night ? '#2b4080' : '#74bcc0'); for (let n = 0; n < 7; n++) { const px = x + (RN[n + 31] - 0.5) * w * 1.5, py = y + (RN[n + 41] - 0.5) * h * 1.1; oval(px, py, 10, 3.2, night ? '#2f5a66' : '#4f9a62'); if (n % 2 === 0) lotus(px + 3, py - 1 + Math.sin(now + n) * 0.5, 0.62); } };
  /** 菩提树：(x, y) 是树根中点，高约 230×k。a 树身亮起来多少（那一夜）；leaves 落叶；night 1 夜里的颜色 */
  const bodhi = (x, y, k, now, { a = 0, leaves = 1, night = 0 } = {}) => {
    const [c1, c2, c3, tr, td] = night ? ['#2f5a5e', '#26494f', '#3f7470', '#4a3a4e', '#382c3e'] : ['#4f9562', '#3a7a50', '#74b272', '#8a6448', '#6d4c38'], w = Math.sin(now * 0.6) * 1.6;
    if (a) glow(x, y - 130 * k, 210 * k, 0.5 * a, '255,226,160');
    put(x, y, k, () => {
      for (const [u, v, r] of [[-92, -138, 38], [94, -142, 40], [-50, -178, 44], [54, -182, 45], [0, -204, 46]]) oval(u + w * 0.6, v, r * 1.2, r, c2);
      shape(tr, () => { g.moveTo(-42, 3); g.quadraticCurveTo(-20, -8, -19, -58); g.quadraticCurveTo(-22, -96, -40, -126); g.lineTo(-28, -130); g.quadraticCurveTo(-10, -104, -3, -100); g.lineTo(-5, -150); g.lineTo(8, -150); g.lineTo(9, -100); g.quadraticCurveTo(20, -104, 36, -134); g.lineTo(47, -128); g.quadraticCurveTo(24, -92, 21, -56); g.quadraticCurveTo(22, -8, 46, 3); }); for (const [q, e] of [[-10, -26], [0, 2], [9, 26]]) curve(td, 2.6, () => { g.moveTo(q, -92); g.quadraticCurveTo(q * 0.7, -40, e, -2); });
      for (const [u, v, r, q] of [[-74, -128, 30, c1], [76, -132, 31, c1], [-32, -158, 37, c1], [36, -160, 37, c1], [0, -190, 39, c1], [-60, -166, 24, c3], [18, -200, 26, c3], [64, -164, 22, c3]]) oval(u + w, v, r * 1.25, r, q);
      // 心形的叶子，尖尾
      const leaf = (c) => { limb([[0, -9], [0, -3]], tr, 1); shape(c, () => { g.moveTo(0, -5); g.bezierCurveTo(-5, -7, -8, -2, -5, 2); g.quadraticCurveTo(-1.4, 6, 0, 14); g.quadraticCurveTo(1.4, 6, 5, 2); g.bezierCurveTo(8, -2, 5, -7, 0, -5); }); };
      for (let n = 0; n < 40; n++) { const t = RN[n + 100] * TAU, r = 0.35 + RN[n + 140] * 0.65, px = Math.cos(t) * 116 * r + w, py = -158 + Math.sin(t) * 58 * r; put(px, py, 0.82, () => leaf(a && n % 3 === 0 ? '#e9d48e' : n % 2 ? c3 : night ? '#4f8a80' : '#8cc282'), Math.sin(now * 1.1 + n) * 0.22 + (RN[n] - 0.5) * 0.7); }
      if (leaves) for (let n = 0; n < 6; n++) { const q = u1(RN[n + 9] + now * 0.07), px = -96 + RN[n + 19] * 192 + Math.sin(now + n) * 13; put(px, -128 + q * 130, 0.72, () => leaf(night ? '#4f8a80' : '#8cc282'), Math.sin(now * 1.3 + n) * 1.2); }
    });
  };
  /** 草垫：树下坐的那一堆草 */
  const grass = (x, y, k, c = '#c9b862', d = '#a5964a') => put(x, y, k, () => { oval(0, -4, 34, 7, d); for (let n = 0; n < 16; n++) limb([[-28 + n * 3.8, -3], [-34 + n * 4.6, -11 - RN[n] * 4]], n % 2 ? c : d, 2.6); oval(0, -7, 27, 4.6, c); });
  const deer = (x, y, k, now = 0, face = 1, graze = 0) => put(x, y, k, () => { for (const u of [-12, -8, 9, 13]) limb([[u, -20], [u, 0]], u % 3 ? '#a8703c' : '#c98a4e', 3); oval(0, -26, 18, 8.4, '#c98a4e'); const hx = lerp(25, 29, graze), hy = lerp(-49, -8, graze) + Math.sin(now * 1.1 + x) * 0.8; limb([[13, -29], [hx - 3, hy + 4]], '#c98a4e', 6.4); limb([[hx - 3, hy], [hx + 7, hy + 3]], '#c98a4e', 6); limb([[hx - 4, hy - 3], [hx - 8, hy - 7]], '#a8703c', 3); if (graze < 0.5) { limb([[hx - 1, hy - 3], [hx - 3, hy - 17], [hx + 3, hy - 22]], '#8a5a34', 1.7); limb([[hx - 2, hy - 12], [hx - 9, hy - 18]], '#8a5a34', 1.7); } for (let n = 0; n < 5; n++) oval(-10 + n * 5, -29 + (n % 2) * 4, 1.4, 1.4, '#fbe9cc'); limb([[-17, -29], [-21, -25]], '#fbe9cc', 3); }, 0, face);
  /** 修行人的叶子小屋，门口朝前 */
  const leafhut = (x, y, k, lit = 0) => put(x, y, k, () => { shape('#a8874e', () => { g.moveTo(-40, 0); g.quadraticCurveTo(-38, -50, 0, -66); g.quadraticCurveTo(38, -50, 40, 0); }); for (let n = 0; n < 5; n++) curve('#86693a', 2.2, () => { g.moveTo(-37 + n * 2, -8 - n * 11); g.quadraticCurveTo(0, -18 - n * 12, 37 - n * 2, -8 - n * 11); }); arch(0, 0, 13, 34, lit ? '#ffcf82' : '#4f3a2c'); if (lit) glow(0, -14, 46, 0.5 * lit); });
  const rock = (x, y, k, c = '#a59483', d = '#857465') => put(x, y, k, () => { poly([[-22, 0], [-18, -15], [-4, -22], [13, -18], [23, -5], [24, 0]], c); poly([[2, 0], [6, -20], [13, -18], [23, -5], [24, 0]], d); });
  /** 一条横过去的河：从 y 到 y + h */
  const river = (y, h, now, night = 0) => { box(-1600, y, 3600, h, night ? '#22356e' : '#5aa6b4'); limb([[-1600, y], [1900, y]], night ? '#6f86c8' : '#d3ecdc', 2); for (let n = 0; n < 34; n++) { const x = -500 + u1(RN[n] + now * (0.012 + RN[n + 9] * 0.012)) * 1400, yy = y + 5 + RN[n + 50] * (h - 8); limb([[x, yy], [x + 14 + RN[n + 80] * 22, yy]], night ? 'rgba(150,176,240,.5)' : 'rgba(236,250,240,.6)', 1.8); } };
  /** 远处的一个个小人，i 换颜色；crowd 一片，cheer 举手 */
  const mini = (x, y, k, i = 0, up = 0) => { const c = ['#c94a68', '#3a979c', '#e9a53f', '#f3ead9', '#8a62a8', '#6f9f5a', '#d9713f', '#5b86b4'][((i % 8) + 8) % 8], q = ['#a26a44', '#b07850', '#8f5a3a'][((i % 3) + 3) % 3]; if (up > 0.02) { limb([[x - 4 * k, y - 21 * k], [x - 7 * k, y - lerp(16, 33, up) * k]], q, 2.2 * k); limb([[x + 4 * k, y - 21 * k], [x + 7 * k, y - lerp(16, 33, up) * k]], q, 2.2 * k); } box(x - 5 * k, y - 23 * k, 10 * k, 23 * k, c, 4 * k); oval(x, y - 28 * k, 4 * k, 4.6 * k, q); oval(x - 0.6 * k, y - 30.4 * k, 4.2 * k, 3.4 * k, (((i * 7 + 3) % 11) + 11) % 11 < 2 ? '#f3ead9' : '#241b20'); };
  const crowd = (x0, x1, y, m, k, now, { cheer = 0, rows = 2, o = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let n = 0; n < m; n++) { const i = r * m + n + o; mini(lerp(x0, x1, (n + 0.5 + (RN[(i + 60) % 400] - 0.5) * 0.7) / m), y + r * 7 * k - Math.abs(Math.sin(now * 4 + i * 1.7)) * 3 * cheer, k * (1 + r * 0.1), i * 5 + r, cheer * (0.5 + 0.5 * Math.sin(now * 5 + i))); } };
  /** 魔王的军队（第 13 章）：暗影、长矛、象和兽，a 浓淡；从 x0 到 x1 */
  const host = (x0, x1, y, now, a = 1, c = '#24132f', d = '#38203f') => fade(a, () => { const w = x1 - x0; for (let n = 0; n < 5; n++) put(x0 + w * (n + 0.5) / 5, y + 2, n % 2 ? 1.2 : 1.35, () => {
    if (n % 2) { for (const u of [-24, -16, 12, 20]) limb([[u, -20], [u + 2, 0]], d, 6); oval(0, -28, 30, 11, d); oval(31, -38, 11, 10, d); limb([[24, -46], [22, -51]], d, 4); limb([[35, -47], [37, -51]], d, 4); curve(d, 4, () => { g.moveTo(-28, -30); g.quadraticCurveTo(-48, -30, -42, -52 + Math.sin(now * 2 + n) * 4); }); oval(35, -39, 1.8, 1.2, '#e0607a'); }
    else { for (const u of [-18, -7, 10, 19]) limb([[u, -20], [u, -3]], d, 9); oval(0, -34, 29, 20, d); oval(27, -44, 14, 14, d); limb([[37, -42], [46, -28], [48 + Math.sin(now * 1.5 + n) * 3, -10]], d, 6); limb([[36, -34], [48, -34]], '#c9b8c4', 2.6); oval(31, -46, 1.8, 1.2, '#e0607a'); }
  }, 0, x0 < 200 ? 1 : -1); for (let r = 0; r < 3; r++) for (let n = 0; n < 16; n++) { const i = r * 16 + n; C.soldier(x0 + w * (n + RN[i]) / 16, y + 6 + r * 9 + Math.sin(now * 2 + i) * 1.2, 1.5 + r * 0.2, r % 2 ? c : d, c); } for (let n = 0; n < 5; n++) C.banner(x0 + w * (n + 0.3) / 5, y + 4, 88 + RN[n] * 24, '#7a2f4f', now); });

  // ── 整屏的布景（地面 y = 230）──
  /** 王宫大厅。time day / dusk / night；lamps 灯亮多少；x0 左右错开柱子。画完自己放 throne、couch、人 */
  function palace(v, now, { time = 'day', lamps = time === 'day' ? 0 : 1, x0 = 0, drapes = 1 } = {}) {
    const c = HALL[time]; wash(c.wall, -60, 230);
    lens(v, 0.5, () => { for (let n = -9; n < 14; n++) { const x = x0 + 40 + n * 110; arch(x, 176, 29, 112, c.pil2); g.save(); g.beginPath(); g.rect(x - 28, 60, 56, 111); g.clip(); arch(x, 171, 24, 100, grad(70, 171, c.win)); if (time === 'night') for (let q = 0; q < 5; q++) oval(x - 15 + RN[(n + 9) * 5 + q] * 30, 88 + RN[(n + 9) * 5 + q + 50] * 60, 0.9, 0.9, '#f0ecff'); else oval(x + 2, 178, 30, 17, time === 'day' ? '#7fb08a' : '#7a4a62'); g.restore(); limb([[x - 25, 172], [x + 25, 172]], c.trim, 5); } });
    lens(v, 0.72, () => { box(-1500, -400, 3400, 420, c.wall[0]); box(-1500, 14, 3400, 9, c.trim); for (let x = -900; x < 1300; x += 22) oval(x, 18.5, 3.4, 3.4, '#f0b451'); for (let n = -7; n < 11; n++) { const x = x0 - 14 + n * 130; if (drapes) shape(c.cloth, () => { g.moveTo(x + 15, 22); g.quadraticCurveTo(x + 72, 66 + Math.sin(now * 0.7 + n) * 1.5, x + 130, 22); g.quadraticCurveTo(x + 72, 46, x + 15, 22); }); box(x, 22, 28, 220, c.pil); box(x + 19, 22, 9, 220, c.pil2); box(x - 6, 22, 40, 9, c.trim, 2); box(x - 3, 31, 34, 7, '#f0b451', 2); box(x - 5, 206, 38, 12, c.trim, 2); } });
    lens(v, 1, () => { flat(222, c.floor); limb([[-1500, 222], [1900, 222]], c.trim, 3); for (let r = 0; r < 5; r++) { const y = 229 + r * r * 6 + r * 9; limb([[-1500, y], [1900, y]], c.tile, 1.8); } for (let n = -16; n < 24; n++) limb([[200 + (n - 4) * 46, 224], [200 + (n - 4) * 86, 420]], c.tile, 1.8); if (time === 'day') for (let n = -4; n < 8; n++) poly([[x0 + 40 + n * 150, 226], [x0 + 88 + n * 150, 226], [x0 + 52 + n * 150, 300], [x0 - 16 + n * 150, 300]], 'rgba(255,236,190,.2)'); if (lamps > 0.02) for (const x of [-190, -40, 470, 620]) lampstand(x, 228, 1, now, lamps); });
  }
  /** 宫殿顶楼（他住的地方，不下地）：白栏杆，底下是城和园子。time 同上 */
  function terrace(v, now, { time = 'day', lamps = time === 'day' ? 0 : 1, roof = 1 } = {}) {
    const n0 = time === 'night' ? 1 : 0; sky(time === 'night' ? 'night' : time, v, now, { sun: time === 'night' ? [310, 40, 15] : time === 'dusk' ? [300, 140, 20] : [330, 24, 17], hills: n0 ? ['#2a3166', '#262a58'] : time === 'dusk' ? ['#8a5580', '#6f4872'] : ['#9ab4bc', '#7fa89a'], snow: 1, y: 176 });
    lens(v, 0.5, () => { flat(178, n0 ? '#2a2d58' : time === 'dusk' ? '#7a5a6a' : '#94b886'); for (let n = -8; n < 16; n++) { const x = n * 58 + RN[n + 10] * 20; if (n % 3) townhouse(x, 206 + RN[n + 30] * 8, 34, 24 + RN[n + 50] * 18, n + 12, { night: n0, lit: n0 && n % 2 }); else tree(x + 16, 206, 0.42, n0 ? '#26485a' : '#5d9a62', n0 ? '#1f3a4c' : '#4a8252'); } });
    const [f, t, w, w2] = n0 ? ['#4a3f70', '#574b80', '#8b83ba', '#6b639a'] : time === 'dusk' ? ['#c98a78', '#d99c86', '#fbdcc0', '#dcae98'] : ['#ecd6ae', '#dfc597', '#fffaf0', '#e2d2b2'];
    lens(v, 1, () => { flat(210, f); box(-1500, 172, 3400, 8, w); for (let x = -900; x < 1300; x += 17) { shape(w, () => { g.moveTo(x - 3, 180); g.quadraticCurveTo(x - 7, 192, x - 3, 204); g.lineTo(x + 3, 204); g.quadraticCurveTo(x + 7, 192, x + 3, 180); }); } box(-1500, 203, 3400, 9, w2); for (let r = 0; r < 4; r++) limb([[-1500, 224 + r * r * 8 + r * 8], [1900, 224 + r * r * 8 + r * 8]], t, 2);
      if (roof) { for (const x of [-330, -46, 418, 702]) { box(x, -60, 22, 284, w); box(x + 15, -60, 7, 284, w2); box(x - 6, 212, 34, 14, w2, 2); box(x - 6, 6, 34, 8, '#f0b451', 2); } box(-1500, -400, 3400, 408, n0 ? '#33285a' : time === 'dusk' ? '#a8604f' : '#c4633f'); limb([[-1500, 8], [1900, 8]], '#f0b451', 4); for (let n = -6; n < 10; n++) shape(n0 ? '#6e2a4c' : '#e98a7a', () => { g.moveTo(-46 + n * 116, 9); g.quadraticCurveTo(12 + n * 116, 42 + Math.sin(now + n) * 2, 70 + n * 116, 9); g.quadraticCurveTo(12 + n * 116, 26, -46 + n * 116, 9); }); }
      if (lamps > 0.02) for (const x of [-80, 446]) lampstand(x, 230, 1, now, lamps); });
  }
  /** 迦毘罗城全景：雪山下的白城，城墙、中间高楼。time 天色；gateOpen 不为 null 时中间画城门 */
  function city(v, now, { time = 'day', lit = time === 'night' ? 1 : 0, gateOpen = null, folk = 0 } = {}) {
    const n0 = time === 'night' || time === 'late' ? 1 : 0; sky(time, v, now, { sun: n0 ? [330, 34, 15] : time === 'day' ? [70, 24, 17] : [80, 120, 20], snow: 1, hills: n0 ? ['#232c60', '#20264f'] : ['#93a9b8', '#7fa08c'], y: 196 });
    lens(v, 0.7, () => { flat(200, n0 ? '#23294f' : '#8fb27c'); for (let n = -9; n < 17; n++) townhouse(n * 50 + RN[n + 20] * 16, 214, 44, 36 + RN[n + 60] * 30, n + 12, { night: n0, lit: lit && n % 3 ? 1 : 0 }); mansion(118, 214, 0.74, { night: n0, lit }); mansion(292, 214, 0.8, { night: n0, lit }); mansion(204, 214, 1.12, { night: n0, lit }); });
    lens(v, 1, () => { wall(-1500, 1900, 236, 34, n0); if (gateOpen !== null) gate(204, 238, 0.72, { open: gateOpen, night: n0 }); flat(236, n0 ? '#2f3460' : '#b9c07e'); poly([[178, 236], [230, 236], [330, 520], [60, 520]], n0 ? '#4a4672' : '#ecd2a0'); for (const [x, k] of [[-90, 1.1], [44, 0.8], [372, 0.9], [500, 1.2]]) tree(x, 248, k, n0 ? '#26485a' : '#5d9a62', n0 ? '#1f3a4c' : '#4a8252'); if (folk) { crowd(110, 170, 246, 5, 0.6, now, { cheer: folk, rows: 1 }); crowd(240, 300, 246, 5, 0.6, now, { cheer: folk, rows: 1, o: 9 }); } });
  }
  /** 王家大道：两边是人家，装扮好了挂花环和旗。deck 0 平常 → 1 装扮好；shift 房子往左移多少（车往前走时用它，背景连续不断）；far(v) 画在房子前、路后面 */
  function street(v, now, { time = 'day', deck = 1, shift = 0, lit = time === 'night' ? 1 : 0, far } = {}) {
    const n0 = time === 'night' || time === 'late' ? 1 : 0; sky(time, v, now, { sun: n0 ? [300, 30, 14] : null, hills: null, snow: 0 });
    lens(v, 0.55, () => { flat(200, n0 ? '#2a2a56' : '#e0c090'); for (let n = -7; n < 13; n++) { const i = n + Math.floor((shift * 0.35) / 74); townhouse(n * 74 - (((shift * 0.35) % 74) + 74) % 74, 216, 66, 96 + RN[((i % 90) + 90) % 90] * 46, ((i % 24) + 24) % 24, { night: 1 && n0, lit: 0 }); } if (!n0) box(-1600, -100, 3600, 330, 'rgba(250,226,180,.38)'); });
    lens(v, 0.85, () => { const w = 124, j = Math.floor(shift / w), r = (((shift % w) + w) % w); for (let n = -6; n < 11; n++) { const i = (((n + j) % 60) + 60) % 60; townhouse(n * w - r, 226, w - 8, 116 + RN[i + 7] * 34, i, { night: n0, lit: lit && i % 2 }); }
      if (deck > 0.02) fade(deck, () => { for (let n = -6; n < 11; n++) { const x = n * w - r, i = (((n + j) % 60) + 60) % 60; curve('#5d9a62', 3, () => { g.moveTo(x, 92); g.quadraticCurveTo(x + w / 2, 128 + Math.sin(now + i) * 1.5, x + w, 92); }); for (let q = 0; q <= 8; q++) { const u = q / 8, yy = 92 + 2 * u * (1 - u) * 36; oval(x + u * w, yy, 4, 4, q % 2 ? '#f3b84a' : '#e8736a'); } } }); });
    lens(v, 1, () => { flat(222, n0 ? '#48406e' : '#e6c491'); limb([[-1500, 222], [1900, 222]], n0 ? '#5d5488' : '#c9a06a', 4); if (deck > 0.02) for (let n = 0; n < 90; n++) { const x = -700 + ((((n * 53.7 - shift) % 1700) + 1700) % 1700); oval(x, 228 + RN[n + 100] * 66, 3.6, 1.7, `rgba(${['240,140,150', '255,250,235', '243,184,74'][n % 3]},${0.9 * deck})`); } if (deck > 0.02) fade(deck, () => { for (let n = -4; n < 8; n++) C.banner(n * 190 - ((((shift) % 190) + 190) % 190), 224, 122, ['#c2413c', '#3a979c', '#e9a53f'][(((n + Math.floor(shift / 190)) % 3) + 3) % 3], now); }); far?.(v); });
  }
  /** 城外的林苑：花树、莲池、亭子。time；pondAt 莲池中点 x（null 不画）；hall 1 有亭子 */
  function garden(v, now, { time = 'day', pondAt = 330, hall = 1, fall = 1 } = {}) {
    const n0 = time === 'night' ? 1 : 0, G = n0 ? ['#2f4a60', '#27405a', '#2f5560'] : time === 'dusk' ? ['#8f8f6a', '#7f8a5e', '#8a9a62'] : ['#9cc48a', '#86b577', '#8fbf72']; sky(time, v, now, { sun: n0 ? [300, 34, 15] : time === 'dusk' ? [310, 130, 20] : [320, 26, 17], hills: n0 ? ['#2a3a66', '#27385a'] : ['#a8c4b8', '#8fb79a'], y: 190 });
    lens(v, 0.55, () => { flat(192, G[0]); for (let n = -7; n < 13; n++) { const x = n * 66 + RN[n + 9] * 26; if (n % 2) blossom(x, 206, 0.72, now, n0 ? '#8a6a94' : time === 'dusk' ? ['#e8a08c', '#eab878', '#d98a88'][(n + 9) % 3] : ['#f7c3c0', '#f9dc9a', '#f2a7b0'][(n + 9) % 3], n0 ? '#6f5480' : time === 'dusk' ? ['#c97a74', '#cf9458', '#b56a72'][(n + 9) % 3] : ['#e8a3a4', '#e9bf70', '#d98090'][(n + 9) % 3]); else tree(x, 206, 0.7, n0 ? '#2f5a5e' : time === 'dusk' ? '#7f8f62' : '#6fae72', n0 ? '#26494f' : time === 'dusk' ? '#6a7a56' : '#589a62'); } if (hall) mansion(66, 210, 0.62, { floors: 2, night: n0, lit: n0 }); });
    lens(v, 1, () => { flat(222, G[1]); oval(200, 250, 420, 30, G[2]); if (pondAt !== null) pond(pondAt, 246, 92, 15, now, n0); for (const [x, k, q] of [[-120, 1.3, 0], [452, 1.35, 1], [-260, 1.5, 2], [600, 1.5, 0]]) q === 2 ? palm(x, 232, k, now) : blossom(x, 232, k, now, q ? '#f9dc9a' : '#f2a7b0', q ? '#e9bf70' : '#d98090'); for (let n = 0; n < 22; n++) { const x = -420 + RN[n + 44] * 1240, y = 236 + RN[n + 64] * 50; limb([[x, y], [x + 2, y - 6]], n0 ? '#3f6a66' : '#5d9a52', 2); oval(x + 2, y - 7, 2.4, 2.4, ['#fff4e6', '#f7b7c0', '#f3b84a'][n % 3]); } });
    if (fall) lens(v, 1, () => petals(now));
  }
  /** 林子。time：day（绿）/ dawn / dusk / night；deep 0 林边 → 1 深林；ground 地面颜色 */
  function forest(v, now, { time = 'day', deep = 0.5, ground } = {}) {
    const n0 = time === 'night' || time === 'late' ? 1 : 0, T = n0 ? ['#1b2f56', '#20385a', '#26455c', '#1f2a4c'] : time === 'dusk' ? ['#8a6a78', '#7a6470', '#5f6a5c', '#5a4450'] : time === 'dawn' ? ['#b99a98', '#9a9486', '#6f8f74', '#7a5f58'] : ['#a9cf9c', '#86b985', '#5d9a68', '#7d6048'];
    sky(n0 ? time : time === 'day' ? 'green' : time, v, now, { sun: n0 ? [260, 36, 15] : null, hills: null });
    lens(v, 0.35, () => { for (let n = -9; n < 16; n++) { const x = n * 50 + RN[n + 15] * 24; box(x, -60, 7 + RN[n + 35] * 5, 300, T[0]); oval(x + 4, 10 + RN[n + 55] * 26, 40, 30, T[0]); } flat(204, T[0]); });
    lens(v, 0.6, () => { flat(212, T[1]); for (let n = -6; n < 11; n++) { const x = n * 92 + RN[n + 25] * 36, w = 13 + RN[n + 45] * 7; box(x, -90, w, 308, T[1]); oval(x + 6, 6 + RN[n + 65] * 22, 62, 40, T[2]); oval(x + 40, 28, 40, 24, T[2]); } });
    lens(v, 1, () => { flat(222, ground ?? (n0 ? '#26385a' : time === 'dusk' ? '#6a6252' : '#7fa66a')); if (deep > 0.2) for (const x of [-150, 420, 610, -330]) { shape(T[3], () => { g.moveTo(x - 24, 234); g.quadraticCurveTo(x - 12, 200, x - 12, 60); g.lineTo(x - 14, -200); g.lineTo(x + 16, -200); g.lineTo(x + 13, 60); g.quadraticCurveTo(x + 14, 206, x + 28, 234); }); } if (deep > 0.5) for (let n = 0; n < 6; n++) oval(-260 + n * 180, -26 + RN[n] * 14, 118, 42, T[2]); for (let n = 0; n < 34; n++) { const x = -420 + RN[n + 14] * 1240, y = 230 + RN[n + 94] * 56; limb([[x, y], [x - 3, y - 7]], n0 ? '#3f6a7a' : '#5d8f52', 2); limb([[x, y], [x + 3, y - 8]], n0 ? '#3f6a7a' : '#6fa35e', 2); } });
    if (!n0 && time === 'day') lens(v, 0.8, () => { for (let n = 0; n < 5; n++) poly([[-60 + n * 120, -140], [-28 + n * 120, -140], [-90 + n * 120, 250], [-150 + n * 120, 250]], `rgba(255,248,206,${0.09 + 0.03 * Math.sin(now * 0.5 + n)})`); });
  }
  /** 空旷的野外（送别、过河、苦行、菩提树下）：time 天色；water 1 前面有河；树另外放 bodhi / tree / blossom */
  function wild(v, now, { time = 'dawn', water = 0, sun, ground } = {}) {
    const n0 = time === 'night' || time === 'late' || time === 'dark' ? 1 : 0; sky(time, v, now, { sun: sun ?? (n0 ? [300, 36, 16] : [300, 132, 20]), snow: 1, hills: n0 ? ['#232c60', '#22305a'] : time === 'day' || time === 'pale' ? ['#9ab4bc', '#7fa892'] : ['#8a6a94', '#6f7480'], y: 200 });
    lens(v, 0.7, () => { flat(208, n0 ? '#26365c' : time === 'day' || time === 'pale' ? '#a3bf86' : '#8f8f74'); for (let n = -5; n < 11; n++) tree(n * 104 + RN[n + 12] * 50, 214, 0.44, n0 ? '#26485a' : '#6f9f74', n0 ? '#1f3a4c' : '#5a8862'); });
    lens(v, 1, () => { flat(222, ground ?? (n0 ? '#2c3f62' : time === 'day' || time === 'pale' ? '#8fb274' : '#8a8a66')); if (water) river(252, 60, now, n0); for (let n = 0; n < 30; n++) { const x = -420 + RN[n + 14] * 1240, y = 230 + RN[n + 94] * (water ? 18 : 56); limb([[x, y], [x + 3, y - 8]], n0 ? '#46688a' : '#6f9a58', 2); } });
  }
  /** 四周暗下来 */
  const dusky = (a, c = '14,8,34') => { if (a <= 0.01) return; const q = g.createRadialGradient(200, 140, 70, 200, 140, 340); q.addColorStop(0, `rgba(${c},${0.2 * a})`); q.addColorStop(1, `rgba(${c},${0.86 * a})`); g.fillStyle = q; g.fillRect(-1400, -800, 3200, 1900); };

  return { ...C, cam, u1, curve, shape, stars, ridge, flat, sky, siddhartha, swaddle, baby, devas, arch, vault, mansion, townhouse, balcony, gate, wall, lampstand, curtain, throne, couch, parasol, palanquin, drum, harp, bier, sleeper, toys, sword, locks, jewels, cloth, footprints, bowl, kanthaka, goldcar, petals, blossom, palm, bush, lotus, pond, bodhi, grass, deer, leafhut, rock, river, mini, crowd, host, palace, terrace, city, street, garden, forest, wild, dusky };
}
