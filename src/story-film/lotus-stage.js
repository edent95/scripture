// 《妙法莲华经》「讲成故事」共用的人物长相、布景与道具：灵鹫山的法会、佛的光、菩萨的光、听众阵列、着火的房子、长者的宅院、旷野的路、宝塔、海与船。2–28 章都用这一份。
// 佛、菩萨不画人形，只画光：buddha() 是最大最稳的暖金色，bodhisattva() 小一些、各有颜色（BODHI 里查）。别人对着光看、对着光说话。出家的弟子、在家人、长者、孩子画成人。
// 用法：const sets = (K) => { const S = lotusStage(K, 本章配角), { lens, person, buddha, … } = S; return { hill: ({ s, now, p, B }) => {
//   const v = S.cam(p, now); S.peak(v, now, { time: 'day' }); lens(v, 1, () => { S.seat(PEAK.seat, 230, 1); buddha(PEAK.seat, PEAK.light, now); S.listeners(-300, 200, 214, 14, 2, 0.5, now); S.monk('shariputra', 150, 232, { palm: 1 }); }); } }; };
// 里面带着 buddhacarita-stage.js 的全部零件（S 里直接拿）：sky ridge flat cam u1 curve shape stars、mansion townhouse gate wall arch vault、throne couch curtain lampstand parasol drum harp jewels cloth bowl、
//   tree blossom palm bush lotus pond bodhi（这是菩提树！菩萨的光叫 bodhisattva）deer rock river leafhut、mini crowd、整屏 palace terrace city street garden forest wild，还有 king lady child merchant farmer 这些长相（BC_FOLK）。
// 整屏的布景（peak oldhall manor manorgate wildroad ocean space）第一个参数是镜头 v，自己带远近几层，左右铺满，地面都在 y = 230（海面 196）；画完再在 lens(v, 1, …) 里放人。
// 道具都是 (x, y, k, …)：(x, y) 是底边中点，k 是大小（人高约 104 × k）。会动的参数一律 0 → 1。
// 位置：灵鹫山 佛座 x = PEAK.seat、光 y = PEAK.light，听的人在左边 x < 220，朝右；老房子里面 门在 x = HALL.door（右边，门外是亮的），火从左边和屋顶来；
//   长者宅院 座位 x = MANOR.seat 朝左、来的人从左边进；宅院外面 大门 x = MANOR.gate、草屋 x = MANOR.hut。
import { TAU, cl, lerp } from './kit.js';
import { RN } from './people.js';
import { bcStage } from './buddhacarita-stage.js';

export const PEAK = { seat: 316, light: 142, floor: 230 };
export const HALL = { door: 372, floor: 230 };
export const MANOR = { seat: 318, gate: 262, hut: 20, floor: 230 };
/** 菩萨的光各是什么颜色 */
export const BODHI = { manjushri: '255,176,86', maitreya: '255,138,170', avalokiteshvara: '200,226,255', samantabhadra: '178,236,206', bhaishajyaraja: '140,222,176', gadgadasvara: '214,186,255', akshayamati: '160,196,255', pratibhana: '255,190,190', earth: '255,214,130', vasudhara: '236,196,150' };

// 出家人：剃了头（stubble 是头皮的颜色，只比皮肤深一点），袈裟盖到脚踝
/** 出家人和穷人不戴金耳环、金手镯 */
const NONE = 'rgba(0,0,0,0)';
const M = (skin, stubble, cloth, shade, more = {}) => ({ skin, hair: 'rgba(0,0,0,0)', stubble, top: cloth, edge: NONE, cloth, shade, sash: shade, gown: 1, robe: 1, bun: 0, shaved: 1, ...more });
const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const bare = { top: null, gown: 0 };
/** 同一个人每一章都用同一个名字 */
export const LOTUS_FOLK = {
  // 佛的弟子（每人袈裟差一个色）
  shariputra: M('#a56c45', '#865536', '#e08a35', '#b96a22'), // 舍利弗：橙黄，中年，稳
  maudgalyayana: M('#7d5038', '#623c2a', '#b4532f', '#8d3d20'), // 目犍连：深赭红，肤色深
  kashyapa: M('#94664a', '#b9aea2', '#a8743c', '#825628', { beard: '#d8d0c4' }), // 摩诃迦叶：最老，灰白胡子，旧褐色
  subhuti: M('#b07a52', '#8f6040', '#d9a441', '#b0802c'), // 须菩提：明黄
  katyayana: M('#a0683f', '#7f4f2f', '#c46a4a', '#9c4e33', { beard: '#4a3a34' }), // 迦旃延：砖粉色，短黑胡子
  purna: M('#8f5d3d', '#70462d', '#cf7a2a', '#a65d1a'), // 富楼那
  kaundinya: M('#9a6b4e', '#c4bab0', '#c08a4a', '#976a33'), // 憍陈如：最早的弟子，老
  ananda: M('#b98058', '#9a6644', '#f0a64a', '#c9822e'), // 阿难：年轻，浅橙
  rahula: M('#b57c55', '#956242', '#e7913f', '#c0702a'), // 罗睺罗：佛的儿子，更年轻（k 用 0.92）
  monk: M('#a26a44', '#825236', '#cb7434', '#a35822'), monk2: M('#a56b45', '#6c412a', '#d9963f', '#b0752b'), monk3: M('#b07850', '#8f5e3c', '#b8653a', '#924c28'), monk4: M('#96603c', '#77492c', '#dba24f', '#b48036'),
  proud: M('#a8714a', '#87573a', '#a55a3a', '#7f4128'), proud2: M('#a0653f', '#70452c', '#b07038', '#875326'), // 起身离开的人、挑衅的比丘
  gotami: M('#a8714a', '#8d8078', '#b98a5a', '#916a42'), // 摩诃波阇波提：佛的姨母，出家了，年长
  yashodhara: M('#b57c55', '#96664a', '#d98f5e', '#b16e42'), // 耶输陀罗，出家后
  // 佛的前生：成佛以前画成人，成佛以后才画光
  pastking: P('#a8714a', '#241b20', '#8a5a2f', '#6c4422', '#c2413c', { edge: NONE, top: '#c98a42', gown: 1 }), // 第 12 章：放下王位去做奴仆的国王（王冠另外画）
  strider: P('#a8714a', '#241b20', '#c98a42', '#a06a2c', '#8a4a2a', { edge: NONE, top: '#dba860', gown: 0 }), hearer: P('#b98058', '#241b20', '#7f94a0', '#61747f', '#f0b451', { top: '#93a8b4', gown: 0 }), // 第 10 章：同一天出发的两个人，精进的（佛）和爱听的（阿难）
  neverscorn: M('#a8714a', '#87573a', '#d8b06a', '#b08a4a'), // 第 20 章：常不轻
  nun: M('#ad7449', '#8d5c3a', '#c98a56', '#a16a3c'), nun2: M('#9a633f', '#7b4d30', '#b87a4a', '#925c34'),
  layman: P('#a26a44', '#241b20', '#f3ead9', '#d3c6aa', '#5f8f7a', { turban: '#e9d9b0' }), laywoman: P('#a87048', '#1f1820', '#5f97a8', '#477888', '#f0b451', { veil: '#bfdce0', bun: 1 }),
  // 比喻里的人
  richman: P('#a8714a', '#d9d2c6', '#8a3f5a', '#692c43', '#f0b451', { top: '#a55070', beard: '#e4ddd0', turban: '#f3dca0' }), // 大富长者（着火的房子、走失的儿子都用他）
  richman2: P('#a07255', '#efeae2', '#8a3f5a', '#692c43', '#f0b451', { top: '#a55070', beard: 1, turban: '#f3dca0' }), // 同一个长者，五十年后，全白了
  dirtyman: P('#a07255', '#efeae2', '#8f8068', '#6f6350', '#5a4a3a', { edge: NONE, ...bare, top: '#9c8c72', beard: 1 }), // 长者换上脏衣服去找儿子
  boy: P('#a87048', '#1f1820', '#e9b357', '#c9913d', '#c2413c', { ...bare }), boy2: P('#b57c55', '#241a1e', '#5fa8a0', '#478880', '#f0d9a0', { ...bare }), boy3: P('#96603c', '#1d1722', '#d9647a', '#b54a60', '#f4cf7d', { ...bare }), girl: P('#ad7449', '#1f1820', '#d97a9a', '#b55c7c', '#f4cf7d', { top: '#eda0b8', bun: 1 }), // 孩子，k 用 0.55–0.68
  lostson: P('#a56b45', '#2a2022', '#9a8a70', '#786a54', '#5a4a3a', { edge: NONE, ...bare }), // 走失的儿子：破布短裙
  lostson2: P('#a56b45', '#5a5050', '#e8dcc2', '#c6b694', '#7a5a3a', { edge: NONE, top: '#e8dcc2', gown: 0 }), // 做了管家以后，有点灰发
  heir: P('#a0653f', '#5a5050', '#4f7f8a', '#3a626c', '#f0b451', { top: '#6a9da8', turban: '#f3dca0' }), // 认了父亲以后
  steward: P('#a26a44', '#3a3030', '#5f7f56', '#486442', '#f0d9a0', { turban: '#e9d9b0', beard: '#3a3030' }), runner: P('#a86f48', '#1d1722', '#d8c9a4', '#b3a47e', '#b8433a', { edge: NONE, ...bare, turban: '#b8433a' }), runner2: P('#9a623f', '#241b20', '#cdbb92', '#a8976f', '#3f7f8a', { edge: NONE, ...bare, turban: '#3f7f8a' }), // 长者派去的人
  poor: P('#94603d', '#2a2022', '#8f8a7a', '#6f6a5c', '#6a4a3a', { edge: NONE, ...bare, robe: 1 }), friend: P('#b07850', '#241b20', '#3f8a80', '#2f6a62', '#f0b451', { top: '#58a598', turban: '#f0d9a0' }), // 衣服里缝珠子的穷人和他的朋友
  guide: P('#96603c', '#2a1f1c', '#c9803a', '#a0622a', '#f0d9a0', { top: '#dba04e', gown: 0, turban: '#fdf3de', beard: '#2a1f1c' }), traveller: P('#a26a44', '#241b20', '#b58f6a', '#92704e', '#5f8f7a', { edge: NONE, ...bare, turban: '#d8c49a' }), traveller2: P('#a56b45', '#241b20', '#7f94a0', '#61747f', '#c25b3a', { edge: NONE, top: '#93a8b4', gown: 0 }), traveller3: P('#a87048', '#1f1820', '#c97a6a', '#a35d50', '#f0b451', { veil: '#ecb8a8', bun: 1 }), // 找宝藏的一队人
  doctor: P('#a56d47', '#cfc6b8', '#e9dfc4', '#c7bb98', '#4f8a5f', { top: '#6fa57a', beard: '#cfc6b8', turban: '#f3ead9' }), son: P('#a87048', '#1f1820', '#d98a4a', '#b56a30', '#f0d9a0', { ...bare }), son2: P('#9a633f', '#241b20', '#7a9a5a', '#5f7b44', '#f0d9a0', { edge: NONE, ...bare }),
  dragongirl: P('#c08a68', '#20303a', '#4fb0b0', '#378c90', '#f6d98c', { top: '#8fe0d4', edge: '#fff0c0', bun: 1, crown: 1 }), // 八岁的龙女，k 用 0.66
  digger: P('#a56b45', '#1d1722', '#cdb98a', '#a89668', '#8a5a34', { edge: NONE, ...bare, turban: '#e7d6ae' }), sailor: P('#94603d', '#241b20', '#d8c49a', '#b3a074', '#3f7f8a', { edge: NONE, ...bare, turban: '#3f7f8a' }), prisoner: P('#96603c', '#2a2022', '#a89c88', '#867b68', '#867b68', { edge: NONE, ...bare }),
  prince: P('#b57c55', '#241a1e', '#4f8fa8', '#3a7088', '#f4cf7d', { top: '#74b0c4', crown: 1, gown: 0 }), prince2: P('#a87048', '#1f1820', '#d9824a', '#b3642f', '#f4cf7d', { top: '#eda46c', crown: 1, gown: 0 }), wonderking: P('#9a623f', '#3a2e2e', '#5a4a8f', '#43366f', '#f0b451', { top: '#7262aa', crown: 1, beard: '#3a2e2e' }), queen: P('#b57c55', '#231a20', '#d9739a', '#b4557c', '#f7d98c', { top: '#eb9ab6', crown: 1, veil: '#f7d9e0' }),
};
const SKY = { day: ['#2c6f8c', '#66aeb4', '#cfe0b8', '#f4e2b0'], dawn: ['#3a3f70', '#a0688c', '#f3a884', '#fbdca6'], dusk: ['#33285e', '#86497a', '#d97a66', '#f3b878'], night: ['#0a0e2c', '#182052', '#3a3c74'] };

export function lotusStage(K, MORE = {}) {
  const { g } = K, B = bcStage(K, { ...LOTUS_FOLK, ...MORE }), { poly, limb, box, oval, glow, fade, put, wash, lens, cam, u1, curve, shape, stars, ridge, flat, tree, bodhi: figtree, lotus, rock, bush, mansion, gate, wall, vault, arch, palm, parasol, deer, leafhut } = B;
  const nightly = (t) => t === 'night', FOLK = { ...LOTUS_FOLK, ...MORE };
  /** 同 people.js 的 person；出家人（shaved）先画一个剃过的头，再画人 */
  const person = (who, x, y, o = {}) => {
    const c = FOLK[who]; if (!c?.shaved) return B.person(who, x, y, o);
    const { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, step = null, a = 1, breath = 0 } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hx = lerp(0, -4, sit), hy = lerp(-47, -seat, sit) - bob, t = lean * 0.55 + nod, sx = hx + Math.sin(lean) * 35, sy = hy - Math.cos(lean) * 35 - breath;
    fade(a, () => put(x, y, k, () => put(sx + Math.sin(t) * 15, sy - Math.cos(t) * 15, 1, () => { oval(-1.4, -1.2, 10.4, 11, c.stubble); }, t), 0, face)); B.person(who, x, y, o);
  };
  /** 火舌，没有光晕（光晕自己另外给一个 glow，几处火共用一个，免得一片白） */
  const flames = (x, y, w, h, now) => { if (h < 1) return; for (const [q, c] of [[1, '#e2542a'], [0.72, '#f59a3a'], [0.42, '#ffe19a']]) shape(c, () => { g.moveTo(x - (w / 2) * q, y); for (let n = 0; n <= 4; n++) { const u = (n - 2) / 2, t = h * q * (1 - Math.abs(u) * 0.5) * (0.82 + 0.18 * Math.sin(now * (5 + n) + n * 2 + x)), px = x + u * (w / 2) * q * 0.8; g.quadraticCurveTo(px - w * 0.1 * q, y - t * 0.35, px + Math.sin(now * 4 + n) * 1.5, y - t); g.quadraticCurveTo(px + w * 0.1 * q, y - t * 0.3, px + w * 0.12 * q, y - (n === 4 ? 0 : t * 0.2)); } }); };

  // ── 光 ──
  /** 佛的光，中心 (x, y)。r 大小（法会上 20–24，远景 12）；bright 0.5–1.6；still 1 入定（不冒光点）；halo 0 不画身后的长圆光 */
  const buddha = (x, y, now, { r = 21, a = 1, bright = 1, still = 0, halo = 1 } = {}) => {
    if (a <= 0.01 || r <= 0) return; const q = 1 + 0.025 * Math.sin(now * 1.1);
    glow(x, y, r * 7.2 * q, 0.5 * a * bright, '255,206,120');
    if (halo) put(x, y, 1, () => { g.save(); g.scale(1, 1.42); const z = g.createRadialGradient(0, 0, 0, 0, 0, r * 2.3); z.addColorStop(0, `rgba(255,232,170,${0.75 * a})`); z.addColorStop(0.62, `rgba(255,208,122,${0.4 * a})`); z.addColorStop(1, 'rgba(255,196,104,0)'); g.fillStyle = z; g.fillRect(-r * 2.3, -r * 2.3, r * 4.6, r * 4.6); g.restore(); });
    const w = r * 1.5, z = g.createRadialGradient(x, y, 0, x, y, w); z.addColorStop(0, `rgba(255,253,242,${a})`); z.addColorStop(0.5, `rgba(255,240,190,${a})`); z.addColorStop(0.74, `rgba(255,212,128,${0.7 * a})`); z.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = z; g.fillRect(x - w, y - w, w * 2, w * 2);
    if (!still) for (let n = 0; n < 8; n++) { const u = u1(RN[n + 60] + now * (0.08 + RN[n] * 0.06)), t = RN[n + 30] * TAU; oval(x + Math.cos(t + now * 0.2) * r * (1.3 + u), y + Math.sin(t) * r - u * r * 2.2, 1.2, 1.2, `rgba(255,240,196,${a * 0.8 * Math.sin(Math.PI * u)})`); }
  };
  /** 菩萨的光，中心 (x, y)。who 查 BODHI 的颜色（也可以直接给 '255,200,120'）；r 8–12；seat 1 下面托一朵小莲花 */
  const bodhisattva = (who, x, y, now, { r = 10, a = 1, bright = 1, seat = 1 } = {}) => {
    if (a <= 0.01 || r <= 0) return; const c = BODHI[who] ?? who, yy = y + Math.sin(now * 0.9 + x * 0.05) * 1.1;
    if (seat) fade(a, () => lotus(x, yy + r * 2.1, r * 0.082, '#f0a6b4', '#fbdce0'));
    glow(x, yy, r * 5.4, 0.55 * a * bright, c); glow(x, yy, r * 2.4, 0.95 * a, c); const w = r * 1.4, z = g.createRadialGradient(x, yy, 0, x, yy, w); z.addColorStop(0, `rgba(255,255,250,${a})`); z.addColorStop(0.5, `rgba(${c},${a})`); z.addColorStop(1, `rgba(${c},0)`); g.fillStyle = z; g.fillRect(x - w, yy - w, w * 2, w * 2);
  };
  /** 一大片菩萨的光（远处的、从地里涌出来的）：m 个一排 rows 排，rise 0 还没出来 → 1 都浮起来（up 浮多高）；很省 */
  const lights = (x0, x1, y, m, rows, now, { rise = 1, up = 0, k = 1, a = 1, c = '255,220,146', o = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let n = 0; n < m; n++) { const i = r * m + n + o, t = cl(rise * 1.7 - RN[(i * 7) % 500] * 0.7); if (t <= 0.01) continue; const x = lerp(x0, x1, (n + 0.5 + (RN[(i + 90) % 500] - 0.5) * 0.7) / m), yy = y + r * 11 * k - up * t * (0.7 + RN[(i + 33) % 500] * 0.6) + Math.sin(now * 0.8 + i) * 1.4, q = (3.4 + r * 0.7) * k * t; oval(x, yy, q * 2.2, q * 2.6, `rgba(${c},${0.26 * a})`); oval(x, yy + q * 0.2, q, q * 1.3, `rgba(255,248,222,${0.95 * a})`); } };
  /** 一束光，从 (x, y) 往 ang 方向（弧度，0 朝右、Math.PI 朝左），长 len，远端宽 w；on 0 → 1 伸出去 */
  const beam = (x, y, ang, len, w, on = 1, c = '255,240,196', a = 0.7) => { if (on <= 0.01) return; put(x, y, 1, () => { const l = len * on, z = g.createLinearGradient(0, 0, l, 0); z.addColorStop(0, `rgba(${c},${a})`); z.addColorStop(0.7, `rgba(${c},${a * 0.45})`); z.addColorStop(1, `rgba(${c},0)`); poly([[0, -2], [l, -w / 2 * on], [l, w / 2 * on], [0, 2]], z); poly([[0, -1], [l, -w / 6 * on], [l, w / 6 * on], [0, 1]], z); }, ang); };
  /** 天上落下来的曼陀罗花 */
  const flowers = (now, a = 1, m = 26) => { if (a > 0.02) fade(a, () => { for (let n = 0; n < m; n++) { const u = u1(RN[n + 11] + now * (0.05 + RN[n] * 0.05)), x = -220 + RN[n + 70] * 840 + Math.sin(now * 0.8 + n) * 12, y = -40 + u * 290; put(x, y, 0.7 + RN[n + 5] * 0.5, () => { for (let q = 0; q < 4; q++) { const t = (q / 4) * TAU; oval(Math.cos(t) * 2.7, Math.sin(t) * 2.7, 2.6, 2, ['#fff6ec', '#fbd3da', '#ffe2a6'][n % 3], t); } oval(0, 0, 1.4, 1.4, '#f0b451'); }, now * 0.7 + n); } }); };

  // ── 听的人 ──
  const ROBES = [['#d9833a', '#b0642a'], ['#c46a34', '#9c5024'], ['#e0a04a', '#b87c32'], ['#b55a34', '#8f4326'], ['#cf9250', '#a87038']], LAY = [['#c94a68', '#a23753'], ['#3f8f94', '#2d7276'], ['#f3ead9', '#cfc2a6'], ['#8a62a8', '#6c4a88'], ['#6f9f5a', '#547d42'], ['#5b86b4', '#456a92']], SKIN = ['#a26a44', '#b07850', '#8a563a', '#98623f'];
  const D = (a, i) => a[((i % a.length) + a.length) % a.length];
  /** 远处盘腿坐着的一个人（高约 40×k）。i 换颜色；lay 1 在家人；bow 0–1 低头 */
  const sitter = (x, y, k, i = 0, { lay = 0, face = 1, bow = 0, dark = 0 } = {}) => { const [c, d] = dark ? ['#3a3358', '#2c2748'] : D(lay ? LAY : ROBES, i), s = dark ? '#4f466c' : D(SKIN, i), h = lay && !dark ? '#241b20' : dark ? '#3f3860' : '#7f5238', hx = x + face * (1 + bow * 7) * k, hy = y - (33 - bow * 7) * k; oval(x, y - 4 * k, 15 * k, 5 * k, d); g.beginPath(); g.moveTo(x - 13 * k, y - 2 * k); g.quadraticCurveTo(x - 10 * k, y - 25 * k, x + face * bow * 4 * k, y - 26 * k); g.quadraticCurveTo(x + 10 * k, y - 25 * k, x + 13 * k, y - 2 * k); g.closePath(); g.fillStyle = c; g.fill(); limb([[x - face * 6 * k, y - 22 * k], [x + face * 7 * k, y - 7 * k]], d, 2.6 * k); oval(hx, hy, 5.2 * k, 6 * k, s); oval(hx - face * 1 * k, hy - 2.4 * k, 5.3 * k, 4.4 * k, h); if (lay && i % 3 === 0) oval(hx, hy - 5.6 * k, 2.6 * k, 2.4 * k, h); };
  /** 站着 / 走着的小个子出家人（高约 60×k）；step 走路的相位，不写就站着 */
  const walker = (x, y, k, i = 0, { lay = 0, face = 1, step = null } = {}) => { const [c, d] = D(lay ? LAY : ROBES, i), s = D(SKIN, i), w = step === null ? 0 : Math.sin(step), b = step === null ? 0 : Math.abs(Math.cos(step)) * 1.4 * k; limb([[x - 3 * k, y - 12 * k], [x - (3 - w * 6) * k, y]], s, 3 * k); limb([[x + 3 * k, y - 12 * k], [x + (3 - w * 6) * k, y]], s, 3 * k); poly([[x - 6 * k, y - 44 * k - b], [x + 6 * k, y - 44 * k - b], [x + (9 + Math.abs(w) * 2) * k, y - 7 * k], [x - (9 + Math.abs(w) * 2) * k, y - 7 * k]], c); limb([[x - 5 * k, y - 43 * k - b], [x + 5 * k, y - 43 * k - b]], c, 5 * k); limb([[x - face * 5 * k, y - 43 * k - b], [x + face * 6 * k, y - 16 * k]], d, 3.2 * k); oval(x + face * 1 * k, y - 53 * k - b, 5.4 * k, 6.2 * k, s); oval(x, y - 55.4 * k - b, 5.4 * k, 4.6 * k, lay ? '#241b20' : '#7f5238'); };
  /** 一大片坐着听的人：从 x0 到 x1，y 是最远一排，m 个一排、rows 排，越近越大。lay 0 全是出家人 → 1 全是在家人；gone 0 → 1 走空多少（空出地方，不画走的人）；face 朝哪 */
  const listeners = (x0, x1, y, m, rows, k, now, { lay = 0.3, gone = 0, face = 1, bow = 0, o = 0, dark = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let n = 0; n < m; n++) { const i = r * m + n + o; if (RN[(i * 3 + 41) % 500] < gone) continue; const x = lerp(x0, x1, (n + (r % 2) * 0.5 + 0.25 + (RN[(i + 60) % 500] - 0.5) * 0.3) / m); sitter(x, y + r * 13 * k + Math.sin(now * 1.2 + i) * 0.25, k * (1 + r * 0.13), i * 3 + r, { lay: RN[(i + 17) % 500] < lay ? 1 : 0, face, bow, dark }); } };
  /** 近处的弟子。stand 0 盘腿坐 → 1 站着；kneel 1 直着身子跪着；palm 0 → 1 合掌；bow 往前弯。其余照 person 的参数 */
  const monk = (who, x, y, { palm = 0, stand = 0, kneel = 0, bow = 0, k = 1, face = 1, now = 0, h1, h2, nod = 0, step = null, ...o } = {}) => {
    const c = FOLK[who], sit = kneel ? 1 : 1 - stand, seat = kneel ? 25 : 9, lean = 0.04 + bow * 0.55, hip = lerp(-47, -seat, sit), sx = lerp(0, -4, sit) + Math.sin(lean) * 35, sy = hip - Math.cos(lean) * 35;
    const hand = [sx + lerp(13, 17, palm), lerp(sy + (sit > 0.5 ? 26 : 32), sy + 9, palm)];
    if (kneel) fade(o.a ?? 1, () => put(x, y, k, () => { limb([[-22, -3], [-29, -2]], c.skin, 5); shape(c.shade, () => { g.moveTo(-16, -27); g.lineTo(-27, -1); g.lineTo(0, -1); g.lineTo(6, -20); }); shape(c.cloth, () => { g.moveTo(-15, -30); g.lineTo(10, -28); g.quadraticCurveTo(24, -14, 17, -1); g.lineTo(-20, -1); g.quadraticCurveTo(-8, -12, -15, -30); }); limb([[-26, -1], [17, -1]], c.edge, 1.8); }, 0, face));
    person(who, x, y, { k, face, sit, seat, lean, nod: nod + bow * 0.25, legs: kneel ? 'none' : sit > 0.95 ? 'cross' : 'front', breath: Math.sin(now * 1.3 + x) * 0.5, h1: h1 ?? (palm > 0.02 || sit > 0.95 ? hand : undefined), h2: h2 ?? (palm > 0.02 || sit > 0.95 ? [hand[0] - 1, hand[1] + 2] : undefined), step, ...o });
  };

  // ── 半空中的法会（第 12 章佛开了塔门以后，到第 28 章塔门关上以前，全在这里）──
  /** 半空的天：远处的山尖从云里露出来。dusk 1 傍晚 */
  const airSky = (v, now, dusk = 0) => { wash(dusk ? ['#4a3a72', '#a0688c', '#f3b08a', '#fbe0b0'] : ['#3b7fa0', '#7fbcc0', '#dce6c4', '#f8e6bc'], -140, 214); lens(v, 0.14, () => { glow(70, 30, 100, 0.5, '255,236,186'); oval(70, 30, 15, 15, '#fff2cc'); }); lens(v, 0.3, () => { ridge(222, 34, dusk ? '#7a5a88' : '#8fb2b0', 0.017, 1); }); lens(v, 0.45, () => ridge(234, 26, dusk ? '#6a4f78' : '#6f9c94', 0.022, 5)); };
  /** 半空的地：脚下是云 */
  const airFloor = (v, now, dusk = 0) => { const [a, b, c] = dusk ? ['#e8bfb0', '#f2d3c0', '#fbe6d2'] : ['#dfe3dc', '#efe9dc', '#fcf3e2']; lens(v, 0.6, () => { flat(232, a); for (let n = -14; n < 24; n++) oval(n * 62 + Math.sin(now * 0.25 + n) * 5, 230, 44 + RN[n + 20] * 16, 12 + RN[n + 50] * 9, a); }); lens(v, 1, () => { flat(236, b); for (let n = -20; n < 34; n++) oval(n * 54 + Math.sin(now * 0.3 + n * 2) * 4, 236, 38 + RN[n + 30] * 14, 9 + RN[n + 70] * 7, b); for (let n = 0; n < 34; n++) oval(-620 + RN[n + 12] * 1600 + Math.sin(now * 0.2 + n) * 5, 252 + RN[n + 92] * 110, 34 + RN[n] * 24, 5 + RN[n + 5] * 5, c); }); };
  /** 宝塔开着，两位佛并排坐在里面，两团一样大的光。x 塔的中线，k 大小，br 佛光多亮；one 1 只剩多宝佛（释迦牟尼佛站出来了，自己另外画）。塔门的中点在 (x, 246 - 78 * k) */
  const tower = (now, br = 1, { x = PEAK.seat, k = 1.1, one = 0 } = {}) => { const u = k / 1.1, Y = 246 - 86 * u; glow(x, Y - 6 * u, 150 * u, 0.5 * br, '255,222,140'); stupa(x, 246, k, now, { open: 1, air: 1, shine: 0.6, inside: () => { arch(0, 42, 24, 92, '#8a4a4e'); glow(0, -2, 46, 0.8 * br, '255,206,120'); box(-24, 25, 48, 12, '#e2cfa6'); for (let n = 0; n < 6; n++) oval(-19 + n * 7.6, 23, 5.4, 7, n % 2 ? '#e58a9c' : '#f6b9c2'); } }); if (!one) buddha(x - 11 * u, Y + 3 * u, now, { r: 8 * u, bright: br * 0.6 }); buddha(x + 11 * u, Y + 3 * u, now, { r: 8 * u, bright: br * 0.6, still: 1 }); };
  /** 半空的整屏：天、远处一片金色的菩萨（从地里来的）、云地。塔和人画在后面的 lens 里 */
  function skyhall(v, now, { gold = 1, dusk = 1 } = {}) { airSky(v, now, dusk); if (gold) lens(v, 0.6, () => { for (let r = 0; r < 6; r++) for (let n = 0; n < 30; n++) { const i = r * 30 + n, q = 1.7 + r * 0.35, x = -420 + n * 44 + (r % 2) * 20, y = 34 + r * 27 + Math.sin(now * 0.8 + i) * 2; oval(x, y, q * 2.3, q * 2.7, 'rgba(255,206,104,.34)'); oval(x, y, q, q * 1.3, '#fffae2'); } }); airFloor(v, now, dusk); }
  /** 半空里坐在云上听的人：左右两大片，让出宝塔的位置 */
  const skycrowd = (now, o = {}) => { listeners(-620, 110, 214, 26, 2, 0.52, now, o); listeners(430, 1000, 214, 19, 2, 0.52, now, { ...o, face: -1, o: 90 }); };
  // ── 灵鹫山 ──
  /** 山顶的平台。time day / dawn / dusk / night；fig 1 佛座后面有一棵大树（光在它前面才看得清）；crag 1 左边远处那块像鹫的岩石 */
  function peak(v, now, { time = 'day', fig = 1, crag = 1, y = 206 } = {}) {
    const n0 = nightly(time), C = n0 ? ['#2a3166', '#232a58', '#3a3a62', '#4a4870', '#3b3a5e'] : time === 'dusk' ? ['#8a5580', '#6a4a72', '#8a5f62', '#b98068', '#9a6658'] : time === 'dawn' ? ['#9a7a9c', '#7d6c8a', '#a87f70', '#d3a680', '#b58868'] : ['#7fa9ae', '#5f918c', '#a98f70', '#d0b487', '#b0926a'];
    wash(SKY[time], -140, 200); if (n0) lens(v, 0.12, () => stars(1, now)); lens(v, 0.14, () => { const [x, sy, r] = n0 ? [70, 32, 14] : time === 'day' ? [60, 14, 16] : [70, 124, 20]; glow(x, sy, r * 6, 0.5, n0 ? '200,215,255' : '255,232,176'); oval(x, sy, r, r, n0 ? '#f3eedb' : '#fff0c4'); });
    if (!n0) lens(v, 0.18, () => { for (let n = 0; n < 6; n++) { const x = -360 + u1((n * 210 + now * 3) / 1260) * 1260, cy = 24 + RN[n] * 66; oval(x, cy, 46, 5, 'rgba(255,250,236,.4)'); oval(x + 18, cy - 5, 26, 6, 'rgba(255,250,236,.36)'); } });
    lens(v, 0.25, () => ridge(y - 14, 34, C[0], 0.012, 1)); lens(v, 0.4, () => ridge(y + 2, 20, C[1], 0.017, 4));
    if (crag) lens(v, 0.5, () => { poly([[-130, 240], [-104, 176], [-92, 122], [-74, 92], [-40, 78], [-10, 84], [6, 98], [30, 108], [8, 112], [-6, 120], [2, 160], [20, 196], [44, 240]], C[2]); poly([[-40, 78], [-10, 84], [6, 98], [-14, 104], [-26, 140], [-10, 240], [44, 240], [20, 196], [2, 160], [-6, 120], [8, 112], [30, 108], [6, 98], [-10, 84]], n0 ? '#30305a' : 'rgba(80,50,60,.22)'); oval(-18, 95, 2.6, 2.2, n0 ? '#232a58' : 'rgba(60,40,50,.5)'); });
    lens(v, 0.62, () => { for (const [x, k] of [[-330, 0.7], [-210, 0.55], [118, 0.42], [470, 0.62], [600, 0.8], [-470, 0.8], [760, 0.7]]) tree(x, 222, k, n0 ? '#2f5a5e' : time === 'day' ? '#4f8a5e' : '#6f7a5e', n0 ? '#26494f' : time === 'day' ? '#3d734c' : '#5a644e'); });
    lens(v, 1, () => { flat(216, C[3]); poly([[-1600, 216], [-900, 211], [-300, 217], [100, 212], [520, 217], [1100, 210], [1900, 216], [1900, 224], [-1600, 224]], C[3]); for (let n = 0; n < 26; n++) { const x = -700 + RN[n + 44] * 1800, q = 226 + RN[n + 64] * 90, w = 14 + RN[n + 14] * 34; limb([[x, q], [x + w * 0.4, q + 3], [x + w, q + 1]], C[4], 1.8); } for (let n = 0; n < 22; n++) { const x = -420 + RN[n + 34] * 1240, q = 232 + RN[n + 74] * 60; limb([[x, q], [x - 3, q - 6]], n0 ? '#3f6a66' : '#7f9a5e', 2); limb([[x, q], [x + 3, q - 7]], n0 ? '#3f6a66' : '#6a8a50', 2); }
      if (fig) figtree(PEAK.seat, 224, 1.02, now, { night: n0, leaves: 0 }); });
  }
  /** 佛座：石台加莲花瓣，座面离地约 44×k。光放在座面上方 40–50 */
  const seat = (x, y, k = 1, night = 0) => put(x, y, k, () => { const [c, d, e] = night ? ['#6f6a96', '#565280', '#8a84b0'] : ['#e2cfa6', '#bfa679', '#f3e6c6']; box(-50, -9, 100, 9, d, 2); box(-42, -20, 84, 12, c, 2); limb([[-42, -19], [42, -19]], e, 2); for (let n = 0; n < 7; n++) oval(-33 + n * 11, -13, 3, 2.4, d); for (const [m, w, h, q, o] of [[6, 40, 24, '#e58a9c', 0.5], [7, 46, 19, '#f6b9c2', 0]]) for (let n = 0; n < m; n++) { const u = (n + o * 0 - (m - 1) / 2) / ((m - 1) / 2), px = u * (w - 6); shape(q, () => { g.moveTo(px - 8, -19); g.quadraticCurveTo(px - 11 + u * 5, -19 - h * 0.7, px + u * 8, -19 - h); g.quadraticCurveTo(px + 11 + u * 5, -19 - h * 0.7, px + 8, -19); }); } oval(0, -40, 30, 4.4, '#ffe9b8'); });
  /** 星空里的一片空处（光、塔、别的世界浮在里面）：c 天的颜色 */
  function space(v, now, { cs = ['#0a0e2c', '#1c2258', '#4a3f7a'], clouds = 1, a = 1 } = {}) { wash(cs); lens(v, 0.14, () => stars(a, now)); if (clouds) lens(v, 0.5, () => { for (let n = 0; n < 9; n++) { const x = -620 + n * 190 + Math.sin(now * 0.2 + n) * 8, y = 226 + RN[n] * 26; for (const [u, w, r] of [[-34, 40, 13], [0, 52, 19], [38, 40, 14]]) oval(x + u, y - (r - 13), w, r, 'rgba(196,190,236,.3)'); } }); }

  // ── 着火的房子（第 4 章）──
  /** 老房子外面，底边中点 (x, y)，宽约 300×k 高约 170×k；门在 x + 58×k（宽 40 高 66）。fire 0 → 1 烧起来；inside() 画在门洞里（原点在门槛中点） */
  const oldhouse = (x, y, k, now, { fire = 0, inside, night = 0 } = {}) => {
    glow(x, y - 90 * k, 280 * k, 0.55 * fire, '255,140,60');
    put(x, y, k, () => {
      const [c, d, e, r, rd] = night ? ['#5f5478', '#4b4262', '#3a3350', '#4a3a50', '#382c40'] : ['#c9a276', '#a9825a', '#8a6646', '#7a5444', '#5f3f36'];
      poly([[-142, 0], [-138, -92], [140, -98], [144, 0]], c); poly([[96, 0], [98, -97], [140, -98], [144, 0]], d);
      for (const [a, b, w, h] of [[-120, -30, 34, 22], [-52, -66, 26, 14], [4, -30, 20, 26], [110, -46, 20, 30]]) poly([[a, b], [a + w * 0.6, b - 4], [a + w, b + h * 0.5], [a + w * 0.7, b + h], [a + 3, b + h * 0.8]], d);
      for (const q of [[[-96, -92], [-90, -70], [-98, -52], [-88, -30]], [[24, -94], [18, -74], [26, -58]], [[124, -90], [118, -66], [126, -44]]]) limb(q, e, 2);
      for (const [a, t] of [[-140, 4], [-66, -5], [10, 3], [96, -3], [142, -4]]) limb([[a, 0], [a + t, -96]], e, 7); // 歪了的柱子
      for (const a of [-104, -34]) { box(a - 14, -66, 28, 30, fire > 0.05 ? `rgb(${Math.round(lerp(60, 255, fire))},${Math.round(lerp(40, 150, fire))},50)` : '#3a2a30'); limb([[a - 15, -66], [a + 15, -66]], e, 4); limb([[a - 15, -36], [a + 15, -36]], e, 4); limb([[a, -66], [a - 3, -36]], e, 3); }
      g.save(); g.beginPath(); g.rect(38, -66, 40, 66); g.clip(); box(38, -66, 40, 66, fire > 0.05 ? '#8a3a24' : '#2a1f28'); if (fire > 0.05) glow(58, -20, 60, 0.7 * fire, '255,150,60'); if (inside) put(58, 0, 1, inside); g.restore(); limb([[37, 0], [38, -68], [79, -68], [79, 0]], e, 5);
      // 塌了一半的屋顶
      poly([[-166, -86], [-120, -142], [-58, -148], [-46, -128], [-20, -150], [66, -152], [84, -134], [104, -146], [126, -140], [168, -90]], r); poly([[-166, -86], [168, -90], [166, -83], [-164, -79]], rd); poly([[-58, -148], [-46, -128], [-20, -150], [-26, -116], [-52, -114]], '#2a1c22'); poly([[66, -152], [84, -134], [104, -146], [98, -120], [76, -118]], '#2a1c22');
      for (let n = 0; n < 15; n++) { const a = -146 + n * 21; if ((a > -66 && a < -14) || (a > 58 && a < 112)) continue; limb([[a, -92], [a * 0.86, -142]], rd, 2); } for (let n = 0; n < 9; n++) limb([[-150 + n * 37, -83], [-154 + n * 37, -70 - RN[n] * 6]], r, 3.4);
    });
    if (fire > 0.02) { glow(x, y - 130 * k, 170 * k, 0.5 * fire, '255,150,60'); const f = (a, b, w, h, o) => { const q = cl(fire * 1.6 - o); if (q > 0.03) flames(x + a * k, y + b * k, w * k * (0.5 + 0.5 * q), h * k * q, now + a); }; f(-40, -120, 40, 62, 0); f(88, -124, 38, 66, 0.12); f(-104, -46, 30, 44, 0.25); f(-34, -46, 28, 40, 0.35); f(-122, -112, 46, 50, 0.4); f(20, -146, 60, 72, 0.5); f(138, -92, 34, 52, 0.55); smoke(x, y - 150 * k, k, now, fire); }
  };
  /** 往上冒的烟 */
  const smoke = (x, y, k, now, a = 1, c = '70,54,66') => { for (let n = 0; n < 18; n++) { const u = u1(n / 18 + now * 0.06), q = (12 + u * 40) * k; oval(x + (RN[n] - 0.5) * 190 * k + u * 46 * k, y + 20 * k - u * 150 * k, q, q * 0.72, `rgba(${c},${0.3 * a * Math.sin(Math.PI * cl(u * 0.92 + 0.06))})`); } };
  /** 老房子里面，整屏。fire 0 → 1 烧到多近；门在 x = HALL.door，open 0 → 1 门外的光（人从那里跑出去） */
  function oldhall(v, now, { fire = 0.4, open = 1 } = {}) {
    wash(fire > 0.3 ? ['#2a1420', '#6a2a26', '#a8482a'] : ['#2e2230', '#54383a', '#7a5444'], -80, 230);
    lens(v, 0.55, () => { for (let n = -9; n < 14; n++) { const x = 10 + n * 104; box(x, 70, 46, 66, '#1e1420'); g.save(); g.beginPath(); g.rect(x, 70, 46, 66); g.clip(); if (fire > 0.05) { box(x, 70, 46, 66, `rgba(240,130,50,${0.75 * cl(fire * 1.4)})`); for (let q = 0; q < 3; q++) { const h = (26 + RN[n + 20 + q] * 26) * cl(fire * 1.5) * (0.85 + 0.15 * Math.sin(now * 7 + q * 2 + n)); poly([[x + q * 16 - 4, 138], [x + q * 16 + 8 + Math.sin(now * 4 + q) * 2, 138 - h], [x + q * 16 + 21, 138]], q % 2 ? '#ffd98a' : '#f7a545'); } } else oval(x + 30, 84, 6, 6, '#8a86b0'); g.restore(); limb([[x - 2, 70], [x + 48, 70]], '#4a2f30', 5); limb([[x + 23, 70], [x + 20, 136]], '#4a2f30', 3.4); limb([[x + 58, 60], [x + 66, 96], [x + 56, 130]], '#4a2c2e', 2); } });
    lens(v, 0.75, () => { box(-1500, -500, 3400, 506, '#2a1a20'); limb([[-1500, 10], [1900, 4]], '#5a3a32', 12); for (let n = -8; n < 13; n++) { const x = n * 118 - 20, t = (RN[n + 30] - 0.5) * 12; limb([[x, 236], [x + t, 8]], '#5f3d34', 13); limb([[x + 4, 236], [x + t + 4, 8]], '#4a2e2a', 4); limb([[x + t - 34, 40], [x + t, 14]], '#5f3d34', 6); } });
    lens(v, 1, () => { flat(222, '#6d4434'); limb([[-1500, 222], [1900, 222]], '#4f2f28', 4); for (let r = 0; r < 4; r++) limb([[-1500, 232 + r * 14 + r * r * 3], [1900, 232 + r * 14 + r * r * 3]], '#5c382c', 1.8); for (const [x, q] of [[-90, 240], [34, 252], [290, 262], [470, 244]]) poly([[x, q], [x + 26, q - 3], [x + 34, q + 2], [x + 10, q + 5]], '#4f2f28');
      box(HALL.door - 27, 118, 54, 106, '#3a2420'); if (open > 0.02) { box(HALL.door - 22, 123, 44, 100, `rgba(255,240,196,${cl(open)})`); glow(HALL.door, 180, 96, 0.55 * open, '255,240,196'); poly([[HALL.door - 22, 223], [HALL.door + 22, 223], [HALL.door - 10, 300], [HALL.door - 92, 300]], `rgba(255,236,186,${0.3 * open})`); } limb([[HALL.door - 25, 224], [HALL.door - 25, 120], [HALL.door + 25, 120], [HALL.door + 25, 224]], '#7a4c38', 6);
      if (fire > 0.02) { const f = (x, y, w, h, o) => { const q = cl(fire * 1.7 - o); if (q > 0.03) flames(x, y, w * (0.5 + 0.5 * q), h * q, now + x); }; glow(-110, 160, 210, 0.6 * fire, '255,140,60'); glow(510, 170, 180, 0.5 * fire, '255,140,60'); f(-150, 228, 70, 120, 0); f(-70, 226, 54, 84, 0.45); f(500, 228, 80, 130, 0.3); f(-20, 226, 34, 50, 0.8); } });
    if (fire > 0.05) lens(v, 0.75, () => { for (let n = 0; n < 18; n++) { const q = cl(fire * 1.6 - RN[n + 3] * 0.9); if (q > 0.03) flames(-420 + n * 62 + RN[n + 50] * 30, 17, 26 + RN[n + 30] * 34, (24 + RN[n + 9] * 46) * q, now + n); } }); // 梁上的火
    lens(v, 1, () => { for (let n = 0; n < 26; n++) { const u = u1(RN[n] + now * (0.1 + RN[n + 9] * 0.12)); oval(-200 + RN[n + 40] * 800 + Math.sin(now * 2 + n) * 8, u * 230, 1.6, 1.6, `rgba(255,${Math.round(150 + RN[n] * 90)},90,${fire * Math.sin(Math.PI * u)})`); } });
  }

  // ── 牲口与车 ──
  const legs4 = (xs, h, w, go, now, c, d) => xs.forEach((u, i) => { const q = Math.sin(now * 6 + i * 2.2) * go; limb([[u, -h], [u + q * 4, -h * 0.5], [u + q * 9, -Math.max(0, Math.cos(now * 6 + i * 2.2)) * 4 * go]], i % 2 ? d : c, w); });
  /** 牛（有肩峰的印度牛），头朝右，背高约 56×k。go 0 站 → 1 走；c 身上的颜色，默认白牛 */
  const ox = (x, y, k, now, { go = 0, face = 1, c = '#fbf6ea', d = '#dccfb8', horn = '#c9a26a', garland = 0 } = {}) => put(x, y, k, () => { legs4([-24, -17, 17, 24], 26, 8, go, now, c, d); curve(d, 3, () => { g.moveTo(-32, -44); g.quadraticCurveTo(-41, -34, -38 + Math.sin(now * 1.7) * 3, -14); }); limb([[-38, -15], [-38, -9]], '#5a4640', 5); oval(0, -38, 34, 17, c); oval(17, -52, 12, 10, c); poly([[20, -52], [42, -58], [46, -44], [26, -22]], c); shape(d, () => { g.moveTo(28, -34); g.quadraticCurveTo(36, -14, 44, -40); }); oval(47, -52, 9, 9, c); limb([[48, -50], [59, -41]], c, 11); oval(62, -39, 3.6, 3.2, '#e0a8a0'); oval(51, -53, 1.7, 1.9, '#3a2a2a'); limb([[38, -55], [31, -51]], d, 5); curve(horn, 4, () => { g.moveTo(44, -60); g.quadraticCurveTo(38, -74, 47, -80); }); curve(horn, 4, () => { g.moveTo(50, -60); g.quadraticCurveTo(58, -72, 52, -80); }); if (garland) for (let n = 0; n < 7; n++) oval(27 + n * 3.2, -52 + n * 4.6 - n * n * 0.1, 3.4, 3.4, n % 2 ? '#e8736a' : '#f3b84a'); }, 0, face);
  const goat = (x, y, k, now, { go = 0, face = 1, c = '#f1e6d2', d = '#cbb795' } = {}) => put(x, y, k, () => { legs4([-15, -10, 10, 15], 18, 4.4, go, now, c, d); oval(0, -26, 21, 11, c); limb([[-20, -31], [-26, -36]], c, 5); limb([[15, -31], [24, -44]], c, 9); limb([[25, -45], [33, -39]], c, 8); poly([[31, -36], [34, -36], [31, -27]], d); limb([[22, -45], [16, -41]], d, 4); curve('#8a7058', 3.2, () => { g.moveTo(24, -50); g.quadraticCurveTo(16, -62, 9, -55); }); oval(28, -45, 1.4, 1.5, '#3a2a2a'); }, 0, face);
  const wheel = (x, y, r, roll, c = '#8a4a2a', e = '#f0b451') => { oval(x, y, r, r, c); oval(x, y, r * 0.8, r * 0.8, e); oval(x, y, r * 0.66, r * 0.66, '#6d3a2c'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + roll / r; limb([[x, y], [x + Math.cos(t) * r * 0.74, y + Math.sin(t) * r * 0.74]], e, r * 0.11); } oval(x, y, r * 0.22, r * 0.22, '#fff0c0'); };
  /** 孩子坐的小车，头朝右。kind goat / deer / ox；over() 画坐在上面的孩子（原点在车板中点，k 用 0.55–0.6） */
  const kidcart = (x, y, k, now, { kind = 'goat', roll = 0, go = 0, over, face = 1 } = {}) => put(x, y, k, () => { const c = { goat: '#c2413c', deer: '#3a979c', ox: '#e0a040' }[kind]; if (kind === 'goat') goat(62, 0, 1, now, { go }); else if (kind === 'deer') deer(62, 0, 1.1, now); else ox(66, 0, 0.82, now, { go, c: '#c98a5a', d: '#a56c42' }); limb([[8, -22], [54, -26]], '#8a5a34', 3); over && put(-10, -26, 1, over); box(-34, -34, 48, 13, c, 3); limb([[-34, -34], [14, -34]], '#fff0c0', 2.4); for (let n = 0; n < 4; n++) oval(-27 + n * 11.5, -27, 2.6, 2.6, '#fff0c0'); wheel(-12, -13, 13, roll); limb([[-32, -34], [-32, -72]], '#d8a045', 2.4); C2(-32, -72, c, now); }, 0, face);
  const C2 = (x, y, c, now) => { const q = Math.sin(now * 3 + x) * 2; poly([[x, y], [x - 20, y + 5 + q], [x, y + 12]], c); };
  /** 那辆大车：白牛拉的，高大，有栏杆、华盖、铃铛、花环、垫子。over() 画坐在车上的孩子（原点在车板中点）。宽约 230×k 高约 170×k */
  const greatcart = (x, y, k, now, { roll = 0, go = 0, over, face = 1, shine = 1 } = {}) => put(x, y, k, () => {
    if (shine) glow(0, -90, 150, 0.4 * shine, '255,226,150'); ox(104, 0, 1.35, now, { go, garland: 1 }); limb([[30, -36], [86, -48], [120, -62]], '#d8a045', 5);
    for (const u of [-56, 44]) limb([[u, -40], [u, -132]], '#e0a040', 4.6); box(-62, -56, 112, 16, '#c2413c', 4); for (let n = 0; n < 5; n++) oval(-48 + n * 21, -58, 12, 5, n % 2 ? '#f7e7c8' : '#e98a7a'); over && put(-6, -58, 1, over);
    for (let q = -58; q <= 46; q += 10) limb([[q, -62], [q, -42]], '#fdf3de', 2.6); limb([[-60, -64], [48, -64]], '#f0b451', 3.6); box(-66, -44, 120, 14, '#e9b044', 4); for (let n = 0; n < 9; n++) oval(-56 + n * 12.4, -37, 3.4, 3.4, ['#c2413c', '#3a979c', '#fdf3de'][n % 3]);
    shape('#fdf3de', () => { g.moveTo(-74, -130); g.quadraticCurveTo(-44, -164, -6, -168); g.quadraticCurveTo(34, -164, 62, -130); }); shape('#e98a7a', () => { g.moveTo(-28, -130); g.quadraticCurveTo(-20, -160, -6, -168); g.quadraticCurveTo(8, -160, 16, -130); }); limb([[-74, -130], [62, -130]], '#f0b451', 4); limb([[-6, -168], [-6, -178]], '#f0b451', 4); for (let n = 0; n < 9; n++) { const a = -70 + n * 16, q = Math.sin(now * 2.6 + n) * 1.6; limb([[a, -128], [a + q, -118]], '#d8a045', 1.4); poly([[a + q - 3.6, -112], [a + q, -119], [a + q + 3.6, -112]], '#f0b451'); } curve('#5d9a62', 2.4, () => { g.moveTo(-56, -126); g.quadraticCurveTo(-6, -92, 44, -126); }); for (let n = 0; n <= 8; n++) { const u = n / 8; oval(-56 + u * 100, -126 + 2 * u * (1 - u) * 34, 4, 4, n % 2 ? '#f3b84a' : '#e8736a'); }
    wheel(-34, -24, 25, roll); wheel(26, -24, 25, roll);
  }, 0, face);
  /** 孩子的玩具，散在地上：木牛、球、陀螺、小车 */
  const toys = (x, y, k = 1) => put(x, y, k, () => { put(0, 0, 0.3, () => ox(0, 0, 1, 0, { c: '#e0a040', d: '#b87c2a', horn: '#8a4a2a' })); oval(34, -7, 7, 7, '#c2413c'); limb([[28, -9], [40, -5]], '#fdf3de', 2.2); poly([[50, -12], [64, -12], [57, 0]], '#3a979c'); limb([[57, -12], [57, -18]], '#8a5a34', 2); });

  // ── 长者的宅院（第 4、5 章）──
  /** 院子里：右边是敞开的厅，长者的座位在 MANOR.seat；左边大门进来。rich 1 地上摆着箱子和珍宝 */
  function manor(v, now, { time = 'day', rich = 1 } = {}) {
    const n0 = nightly(time); B.sky(time, v, now, { sun: n0 ? [70, 34, 15] : [70, 26, 17], hills: n0 ? ['#2a3166', '#262a58'] : ['#a3b8b4', '#8caf9a'], y: 190 });
    lens(v, 0.55, () => { flat(196, n0 ? '#2f3a5c' : '#b7c290'); mansion(-70, 212, 0.86, { night: n0, lit: n0 }); mansion(330, 212, 1.02, { night: n0, lit: n0 }); mansion(560, 212, 0.8, { night: n0, lit: n0 }); mansion(-330, 212, 0.8, { night: n0, lit: n0 }); for (const x of [30, 128, 214, 460, -190, 700]) palm(x, 214, 0.8, now, n0 ? '#2f5a5e' : '#5d9a62', n0 ? '#26494f' : '#47804e'); });
    lens(v, 1, () => { wall(-1500, 196, 222, 40, n0); flat(220, n0 ? '#4a4266' : '#e2c79a'); limb([[-1500, 220], [1900, 220]], n0 ? '#3a3456' : '#c0a070', 3); for (let r = 0; r < 4; r++) limb([[-1500, 232 + r * 15 + r * r * 3], [1900, 232 + r * 15 + r * r * 3]], n0 ? '#403a5c' : '#d0b384', 1.8);
      const [w, d, r, rd] = n0 ? ['#7a74a4', '#5f5a88', '#4b355e', '#3a294a'] : ['#f7e7c8', '#dcc49a', '#c4633f', '#9f4a30']; box(206, 60, 1700, 160, n0 ? '#33294e' : '#a8604a'); for (let n = 0; n < 9; n++) arch(262 + n * 112, 218, 24, 104, n0 ? '#241c48' : '#7d4a48'); box(196, 210, 1710, 14, w); box(188, 220, 1720, 10, d); for (let n = 0; n < 9; n++) { const x = 206 + n * 190; box(x, 40, 16, 172, w); box(x + 11, 40, 5, 172, d); box(x - 5, 44, 26, 8, '#f0b451', 2); box(x - 5, 202, 26, 10, d, 2); } vault(188, 1900, 46, 30, r, rd); limb([[188, 48], [1900, 48]], '#f0b451', 4);
      if (rich) for (const [x, q] of [[236, 0], [414, 1]]) chest(x, 212, 0.62, q); });
  }
  /** 一箱珍宝 */
  const chest = (x, y, k, i = 0, open = 1) => put(x, y, k, () => { if (open) { poly([[-26, -24], [-22, -46], [26, -46], [28, -24]], '#8a4a2a'); for (let n = 0; n < 11; n++) oval(-20 + n * 4.2, -26 - RN[n + i * 11] * 8, 4.4, 4, ['#f4cf7d', '#e0a040', '#fff0c0', '#c2413c', '#3a979c'][(n + i) % 5]); } box(-28, -26, 58, 26, '#a5643a', 3); limb([[-28, -13], [30, -13]], '#f0b451', 2.4); for (const u of [-14, 16]) limb([[u, -25], [u, -2]], '#f0b451', 3); if (!open) box(-30, -34, 62, 10, '#8a4a2a', 4); oval(1, -13, 4, 4, '#fff0c0'); });
  /** 狮子座：带脚的宽座，坐处离地 40×k，脚凳在前面；坐的人放在 (x - 4, y - 14×k) seat 27 */
  const lionseat = (x, y, k, now = 0, face = 1) => put(x, y, k, () => { for (const u of [-30, 26]) { limb([[u, 0], [u, -30]], '#d8a045', 8); oval(u + 4, -2, 7, 4, '#d8a045'); oval(u, -24, 7, 8, '#f0b451'); } poly([[-36, -40], [-40, -104], [-26, -116], [-14, -104], [-14, -40]], '#8a3f5a'); limb([[-36, -40], [-40, -104], [-26, -116], [-14, -104]], '#f4cf7d', 4); box(-40, -42, 76, 11, '#e98a7a', 4); limb([[-38, -31], [34, -31]], '#f0b451', 3.4); box(36, -10, 30, 10, '#d8a045', 3); }, 0, face);
  /** 宅院外面：长长的白墙、大门 MANOR.gate、门边的草屋 MANOR.hut（huts 0 不画）。open 门开多少；inside() 画门洞里的人 */
  function manorgate(v, now, { time = 'day', open = 1, huts = 1, lit = 0, inside } = {}) {
    const n0 = nightly(time); B.sky(time, v, now, { sun: n0 ? [90, 34, 15] : time === 'day' ? [80, 24, 17] : [70, 120, 20], hills: n0 ? ['#2a3166', '#262a58'] : ['#a3b8b4', '#8caf9a'], y: 188 });
    lens(v, 0.6, () => { flat(196, n0 ? '#2f3a5c' : '#b7c290'); mansion(300, 214, 1.05, { night: n0, lit: n0 }); mansion(470, 214, 0.86, { night: n0, lit: n0 }); for (const x of [-300, -160, -60, 60, 160, 620]) tree(x, 212, 0.62, n0 ? '#2f5a5e' : '#6fa06a', n0 ? '#26494f' : '#588a56'); });
    lens(v, 1, () => { wall(112, 1900, 226, 74, n0); gate(MANOR.gate, 230, 0.78, { open, night: n0, inside }); flat(228, n0 ? '#4a4266' : '#dcc08c'); limb([[-1500, 228], [1900, 228]], n0 ? '#3a3456' : '#bd9d68', 3); poly([[228, 229], [296, 229], [400, 520], [60, 520]], n0 ? '#564d74' : '#ecd6a6'); if (huts) leafhut(MANOR.hut, 236, 1.15, lit); });
  }
  const broom = (x, y, k, rot = 0) => put(x, y, k, () => { limb([[0, -78], [0, -18]], '#a8743c', 3); shape('#d9b45c', () => { g.moveTo(-4, -22); g.lineTo(-13, 0); g.lineTo(13, 0); g.lineTo(4, -22); }); for (let n = -2; n <= 2; n++) limb([[n, -20], [n * 5, -1]], '#a8843c', 1.4); limb([[-5, -20], [5, -20]], '#8a4a2a', 3); }, rot);
  /** 簸箕 / 筐；full 里面装着粪土 */
  const basket = (x, y, k, full = 0) => put(x, y, k, () => { if (full) shape('#6d4c38', () => { g.moveTo(-17, -15); g.quadraticCurveTo(0, -34, 17, -15); }); poly([[-19, -17], [19, -17], [13, 0], [-13, 0]], '#c9985a'); for (let n = 0; n < 3; n++) limb([[-17 + n * 2, -12 + n * 4], [17 - n * 2, -12 + n * 4]], '#a5773e', 1.8); limb([[-19, -17], [19, -17]], '#e0b878', 3); });
  const dungheap = (x, y, k) => put(x, y, k, () => { shape('#6d4c38', () => { g.moveTo(-46, 0); g.quadraticCurveTo(-34, -26, -8, -34); g.quadraticCurveTo(22, -34, 48, 0); }); shape('#84604a', () => { g.moveTo(-26, -8); g.quadraticCurveTo(-14, -26, 6, -27); g.quadraticCurveTo(-2, -14, 4, -6); }); for (let n = 0; n < 7; n++) limb([[-30 + n * 10, -6 - RN[n] * 14], [-23 + n * 10, -9 - RN[n] * 14]], '#c9a85c', 1.8); });

  // ── 旷野的路（第 5、8、9 章）──
  /** 荒凉的长路。shift 走了多远（景往左退，走的人留在画面中间）；harsh 0 普通乡下 → 1 又干又险 */
  function wildroad(v, now, { time = 'day', shift = 0, harsh = 1 } = {}) {
    const n0 = nightly(time), h = harsh > 0.5, C = n0 ? ['#232c60', '#2c2f5c', '#3f3a62', '#524b74'] : time === 'day' ? h ? ['#b89a8a', '#a07a64', '#c79a68', '#e2bd86'] : ['#93b0a8', '#7fa67e', '#a6bd7c', '#e2c892'] : ['#8a5a78', '#744a60', '#a06a58', '#cf9468'];
    B.sky(time, v, now, { sun: n0 ? [300, 34, 15] : time === 'day' ? [310, 26, 19] : [300, 128, 20], hills: null });
    const jag = (d, y, m, hh, c, o) => lens(v, d, () => { const s = shift * d, w = 120, j = Math.floor(s / w), r = s - j * w, q = [[-1500, 900]]; for (let n = -12; n < 17; n++) { const i = (((n + j + o) % 97) + 97) % 97, x = n * w - r; q.push([x, y], [x + 34 + RN[i] * 20, y - hh * (0.4 + RN[i + 100] * 0.7)], [x + 66, y - hh * (0.2 + RN[i + 200] * 0.3)], [x + 88, y - hh * (0.3 + RN[i + 300] * 0.5)]); } q.push([1950, 900]); poly(q, c); });
    jag(0.25, 200, 0, h ? 96 : 50, C[0], 3); jag(0.45, 212, 0, h ? 56 : 26, C[1], 40);
    lens(v, 1, () => { flat(214, C[2]); poly([[-1600, 226], [1900, 226], [1900, 262], [-1600, 262]], C[3]); limb([[-1600, 226], [1900, 226]], 'rgba(90,60,50,.25)', 2); const w = 96, j = Math.floor(shift / w), r = shift - j * w; for (let n = -9; n < 13; n++) { const i = (((n + j) % 89) + 89) % 89, x = n * w - r + RN[i] * 50, t = RN[i + 120]; if (h ? t < 0.4 : t < 0.12) rock(x, 224, 0.6 + RN[i + 40] * 0.8, n0 ? '#57507a' : '#b08a6e', n0 ? '#443f66' : '#8d6a54'); else if (t < 0.7) h ? thorn(x, 224, 0.7 + RN[i + 60] * 0.5, n0) : tree(x, 224, 0.6 + RN[i + 60] * 0.3, n0 ? '#2f5a5e' : '#6f9f62', n0 ? '#26494f' : '#588650'); else if (!h) bush(x, 224, 0.8, n0 ? '#2f5a5e' : '#7fa65e'); limb([[x + 20, 240 + t * 14], [x + 34, 241 + t * 14]], 'rgba(120,80,56,.35)', 2); if (h && t > 0.86) rock(x, 280, 1.3, n0 ? '#4a446c' : '#a27a5e', n0 ? '#3a355a' : '#7f5c48'); } });
  }
  /** 枯树、荆棘 */
  const thorn = (x, y, k, night = 0) => put(x, y, k, () => { const c = night ? '#3a3352' : '#7a5642'; for (const q of [[[0, 0], [-3, -30], [-18, -52], [-20, -68]], [[-3, -30], [10, -50], [24, -58]], [[-12, -44], [-30, -50]], [[10, -50], [12, -70]]]) limb(q, c, 4); for (const [a, b] of [[-20, -68], [24, -58], [-30, -50], [12, -70]]) limb([[a, b], [a + 5, b - 9]], c, 2); });
  /** 路上变出来的城（第 8 章）：底边中点 (x, y)，宽约 330×k。show 0 没有 → 1 整座都在（从上往下散成光点） */
  const mirage = (x, y, k, now, show = 1) => { if (show <= 0.01) return; glow(x, y - 70 * k, 220 * k, 0.45 * show, '255,232,170'); const top = y - 230 * k * show; g.save(); g.beginPath(); g.rect(x - 1000, top, 2000, y - top + 60); g.clip(); put(x, y, k, () => { mansion(-84, -4, 0.8); mansion(86, -4, 0.86); mansion(4, -6, 1.16); wall(-170, 170, 2, 42); gate(0, 2, 0.5, { open: 1 }); palm(-140, 4, 0.7, now); palm(148, 4, 0.7, now); }); g.restore(); if (show < 0.98) for (let n = 0; n < 40; n++) { const u = u1(RN[n] + now * 0.2); oval(x + (RN[n + 50] - 0.5) * 330 * k, top - u * 46 + 6, 1.8, 1.8, `rgba(255,240,196,${0.9 * (1 - u)})`); } };
  /** 一片雨云和它的雨（第 6 章）：云在 y，宽 w，rain 0 → 1，雨落到 ground */
  const raincloud = (x, y, w, now, { rain = 0, ground = 230, c = '#6f7f94', d = '#56657c' } = {}) => { if (rain > 0.02) for (let n = 0; n < 70; n++) { const u = u1(RN[n] + now * (1.1 + RN[n + 9] * 0.4)), px = x + (RN[n + 70] - 0.5) * w * 0.94 - u * 10, py = lerp(y + 6, ground, u); limb([[px, py], [px - 2, py + 11]], `rgba(214,234,248,${0.75 * rain})`, 1.5); } for (let n = 0; n < 11; n++) { const u = (n / 10 - 0.5) * w, r = (18 + RN[n + 5] * 16) * (1.2 - Math.abs(n / 5 - 1) * 0.5); oval(x + u, y - 2, r * 1.7, r, n % 2 ? c : d); } oval(x, y + 2, w * 0.5, 15, d); };

  // ── 宝塔（第 12 章起）──
  /** 七宝塔：底边中点 (x, y)，高约 250×k。门在塔身上，open 0 关 → 1 开，里面是光；inside() 自己画里面（原点在门洞中间）；air 1 浮在空中时下面托一层云 */
  const stupa = (x, y, k, now, { open = 0, inside, air = 0, shine = 1 } = {}) => {
    if (shine) glow(x, y - 110 * k, 210 * k, 0.45 * shine, '255,226,150');
    put(x, y, k, () => {
      if (air) for (const [u, w, r] of [[-60, 50, 12], [0, 72, 16], [62, 50, 12], [-24, 50, 11], [32, 50, 12]]) oval(u + Math.sin(now * 0.5 + u) * 3, 6, w, r, 'rgba(255,248,236,.7)');
      const G = '#f0b451', W = '#fdf3de', S1 = '#e0a040', R1 = '#c2413c', T1 = '#3a979c';
      box(-92, -14, 184, 14, '#c98a3c', 2); box(-84, -26, 168, 13, '#e9c27a', 2); for (let q = -80; q <= 80; q += 10) limb([[q, -42], [q, -27]], W, 3); limb([[-84, -44], [84, -44]], G, 4); limb([[-84, -34], [84, -34]], G, 2);
      box(-60, -76, 120, 42, W, 3); box(26, -76, 34, 42, '#e6cfa0', 3); limb([[-62, -77], [62, -77]], S1, 5); shape(W, () => { g.moveTo(-58, -78); g.bezierCurveTo(-72, -150, -34, -168, 0, -168); g.bezierCurveTo(34, -168, 72, -150, 58, -78); }); shape('#ecd6aa', () => { g.moveTo(24, -78); g.bezierCurveTo(40, -130, 26, -160, 8, -168); g.bezierCurveTo(38, -166, 72, -148, 58, -78); });
      for (let n = 0; n <= 10; n++) { const u = n / 10; oval(-60 + u * 120, -140 + Math.sin(u * Math.PI) * 13 + (Math.abs(u - 0.5) * 12), 4, 4, [R1, T1, G][n % 3]); }
      g.save(); g.beginPath(); g.rect(-24, -130, 48, 94); g.clip(); arch(0, -36, 24, 92, '#7a4030'); if (open > 0.02) { arch(0, -36, 24, 92, `rgba(255,238,184,${cl(open * 1.4)})`); inside && put(0, -78, 1, inside); } const lf = 22 * (1 - open * 0.84); for (const s of [-1, 1]) if (open < 0.99) { poly([[s * 22, -130], [s * (22 - lf), -130], [s * (22 - lf), -36], [s * 22, -36]], '#a8543a'); for (let n = 0; n < 4; n++) limb([[s * 21, -52 - n * 20], [s * (23 - lf), -52 - n * 20]], G, 2); if (open < 0.4) oval(s * 4, -80, 2.6, 2.6, G); } g.restore(); curve(G, 4, () => { g.moveTo(-21, -36); g.lineTo(-21, -76); g.bezierCurveTo(-30, -112, -12, -122, 0, -130); g.bezierCurveTo(12, -122, 30, -112, 21, -76); g.lineTo(21, -36); });
      box(-17, -184, 34, 17, S1, 2); limb([[-20, -185], [20, -185]], G, 4); limb([[0, -184], [0, -252]], G, 4); for (let n = 0; n < 7; n++) { const w = 30 - n * 3.6; shape(n % 2 ? '#e98a7a' : W, () => { g.moveTo(-w, -190 - n * 8.4); g.quadraticCurveTo(0, -203 - n * 8.4, w, -190 - n * 8.4); }); limb([[-w, -190 - n * 8.4], [w, -190 - n * 8.4]], G, 1.8); } oval(0, -255, 4, 5, '#fff0c0');
      for (const s of [-1, 1]) { limb([[s * 78, -44], [s * 78, -140]], G, 2.4); const q = Math.sin(now * 1.6 + s) * 4; shape(s > 0 ? T1 : R1, () => { g.moveTo(s * 78, -140); g.quadraticCurveTo(s * 92 + q, -120, s * 84, -100); g.quadraticCurveTo(s * 98 + q, -86, s * 88 + q, -64); g.lineTo(s * 78, -70); }); for (let n = 0; n < 4; n++) { const a = s * (30 + n * 9), b = -184 + n * 17 + n * n; poly([[a - 3, b + 9], [a, b + 2], [a + 3, b + 9]], G); } }
    });
  };
  /** 地面裂开的一道口子（第 12、15 章）：中点 (x, y)，宽 w，open 0 → 1；里面透出光 */
  const rift = (x, y, w, open, c = '255,220,146') => { if (open <= 0.01) return; const h = 17 * open, q = [], b = []; for (let n = 0; n <= 14; n++) { const u = n / 14, e = Math.sin(u * Math.PI); q.push([x + (u - 0.5) * w * (0.3 + 0.7 * open), y - h * e * (0.55 + RN[n + 7] * 0.6)]); b.unshift([x + (u - 0.5) * w * (0.3 + 0.7 * open) + (RN[n + 80] - 0.5) * 8, y + h * e * (0.5 + RN[n + 27] * 0.6)]); } poly([...q, ...b], '#5a3430'); put(x, y + 3 * open, 1, () => { g.scale(0.9, 0.62); poly([...q, ...b].map(([a, d]) => [a - x, d - y]), `rgba(${c},.95)`); }); glow(x, y - 10, w * 0.55, 0.5 * open, c); };

  // ── 海与船（第 12、25 章）──
  /** 整屏的海，海面约在 y = 196。storm 0 平 → 1 大浪；on(w) 画在前后两层浪中间，w(x) 给这一处的水面高度，w.tilt(x) 给船该歪多少 */
  function ocean(v, now, { time = 'day', storm = 0, on } = {}) {
    const n0 = nightly(time) || storm > 0.5, base = (x, k) => 188 + k * 13 + Math.sin(x * (0.017 + storm * 0.004) + now * (1 + storm * 0.9) + k * 1.4) * (3 + storm * 19) + Math.sin(x * 0.043 - now * 1.3 + k) * (1.6 + storm * 5);
    wash(storm > 0.5 ? ['#10142e', '#28305a', '#4f5a80'] : SKY[time], -140, 190); if (nightly(time)) lens(v, 0.12, () => stars(1 - storm, now)); if (storm < 0.5) lens(v, 0.14, () => { glow(310, nightly(time) ? 36 : 40, 110, 0.6, nightly(time) ? '200,215,255' : '255,232,176'); oval(310, nightly(time) ? 36 : 40, 16, 16, '#fff0c4'); }); else lens(v, 0.3, () => { for (let n = 0; n < 12; n++) oval(-420 + n * 110 + Math.sin(now * 0.4 + n) * 16, 6 + RN[n] * 34, 96, 27, n % 2 ? '#1c2244' : '#2c3560'); });
    const C = n0 ? ['#2f4274', '#263766', '#1e2d58', '#172349', '#121c3c'] : time === 'day' ? ['#7cc0c4', '#58a8b4', '#4594a6', '#357f94', '#2b6d84'] : ['#8a6a8e', '#6a5a86', '#54507c', '#43446e', '#363a60'];
    const layer = (k, c) => { const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 14) q.push([x, base(x, k)]); q.push([1900, 1200]); poly(q, c); for (let n = 0; n < 16; n++) { const x = -420 + u1(RN[n + k * 9] + now * 0.012) * 1240, y = base(x, k) + 5; limb([[x, y], [x + 18, base(x + 18, k) + 5]], n0 ? 'rgba(170,196,240,.35)' : 'rgba(240,252,246,.5)', 2); } };
    lens(v, 0.5, () => layer(0, C[0])); lens(v, 0.75, () => layer(1, C[1])); lens(v, 1, () => { layer(2, C[2]); const w = (x) => base(x, 2.4); w.tilt = (x) => (base(x + 40, 2.4) - base(x - 40, 2.4)) / 100; on?.(w); layer(3, C[3]); layer(5, C[4]); });
  }
  /** 木船：吃水线中点 (x, y)，长约 170×k；rot 用 w.tilt(x)。over() 画船上的人（原点在船板中点，坐着 seat 8）；sail 0 收着 → 1 张开 */
  const ship = (x, y, k, now, { rot = 0, sail = 1, over, face = 1 } = {}) => put(x, y, k, () => { limb([[4, -8], [4, -122]], '#8a5a34', 5); if (sail > 0.05) { const h = 78 * sail, q = 13 + Math.sin(now * 1.4) * 3; shape('#fdf0d6', () => { g.moveTo(-40, -116); g.lineTo(46, -116); g.quadraticCurveTo(46 + q, -116 + h / 2, 42, -116 + h); g.quadraticCurveTo(2 + q, -108 + h, -36, -116 + h); g.quadraticCurveTo(-36 + q, -116 + h / 2, -40, -116); }); for (const u of [-14, 18]) curve('#e58a6a', 5, () => { g.moveTo(u, -115); g.quadraticCurveTo(u + q, -116 + h / 2, u - 1, -115 + h); }); } else for (let n = 0; n < 7; n++) oval(-32 + n * 12, -112, 7, 5, '#fdf0d6'); limb([[-44, -117], [50, -117]], '#8a5a34', 4); over && put(0, -14, 1, over); shape('#8a4f35', () => { g.moveTo(-88, -30); g.quadraticCurveTo(-60, -12, 0, -12); g.quadraticCurveTo(62, -12, 92, -36); g.quadraticCurveTo(78, 12, 44, 17); g.lineTo(-44, 17); g.quadraticCurveTo(-76, 10, -88, -30); }); curve('#f0b451', 3.4, () => { g.moveTo(-88, -30); g.quadraticCurveTo(-60, -12, 0, -12); g.quadraticCurveTo(62, -12, 92, -36); }); curve('#6d3a2a', 2, () => { g.moveTo(-78, -9); g.quadraticCurveTo(0, 8, 78, -11); }); }, rot, face);

  return { airSky, airFloor, tower, skyhall, skycrowd, ...B, person, flames, figtree, buddha, bodhisattva, lights, beam, flowers, sitter, walker, listeners, monk, peak, seat, space, oldhouse, oldhall, smoke, ox, goat, wheel, kidcart, greatcart, toys, manor, manorgate, chest, lionseat, broom, basket, dungheap, wildroad, thorn, mirage, raincloud, stupa, rift, ocean, ship };
}
