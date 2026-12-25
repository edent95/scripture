// 《撒母耳记下》第 21 章，「讲成故事」的写法：三年饥荒，扫罗家交出七个人；利斯巴在磐石上守着他们，赶鸟、赶野兽，从收割守到下雨；大卫听说了，去把死去的人接回家。后来他打不动了，人们说他是以色列的灯。
// 山上那几幕只画利斯巴、粗麻布、鸟、走兽和天色，不画遗体：她看着的方向在画面外面。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, ROOF, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...DAVID_FOLK,
  rizpah: { ...FOLK.naomi, hair: '#5a4a48', cloth: '#5a4a63', top: '#5a4a63', shade: '#43374c', sash: '#8d7a66', wrap: '#8f7f95', band: '#43374c' },
  gibeon: { ...FOLK.man, hair: '#4a3a30', beard: '#4a3a30', cloth: '#9a8a72', top: '#9a8a72', shade: '#776a56', sash: '#5f5344' },
  gibeonold: { ...FOLK.elder, cloth: '#8a7a68', top: '#8a7a68', shade: '#6b5e50', wrap: '#b8ab94', band: '#6b5e50' },
  son: { ...FOLK.man, hair: '#2a1a16', beard: '#2a1a16', cloth: '#7a4a5a', top: '#7a4a5a', shade: '#5c3644', sash: '#c9a26a' },
  son2: { ...FOLK.child, hair: '#33221c', cloth: '#8f7a4a', top: '#8f7a4a', shade: '#6f5e38', sash: '#5a3a4a' },
  giant: { ...FOLK.goliath },
};
const LAND = { cx: 200, cy: 150, z: 1 }, TOP = { ...LAND, x: 190, sit: 1, wave: 0, stick: 0, birds: 0, up: 0 };
const START = {
  dry: { ...LAND, yr: 0 }, ask: { ...LAND, low: 0 }, oath: { ...LAND, sword: 0 },
  hall: { ...LAND, gx: -40, tell: 0, bow: 0 }, lame: LAND, door: { ...LAND, go: 0 }, reap: { ...LAND, look: 0 },
  climb: { ...LAND, x: 60 }, rock: { ...TOP, x: 70, sit: 0 }, rockA: { ...TOP, sit: 0.9 }, rockN: { ...TOP, sit: 0 }, valley: { ...LAND, cut: 0 }, rockB: TOP, seen: { ...LAND, n: 0 }, rockR: { ...TOP, sit: 1 },
  told: { ...LAND, up: 0 }, river: { ...LAND, x: 60 }, friends: LAND, tamarisk: { ...LAND, kneel: 0 }, carry: { ...LAND, x: 0 }, gather: LAND, fold: { ...TOP, x: 190, sit: 0.9 }, tomb: LAND, green: LAND,
  fight: { ...LAND, tired: 0, gx: 520 }, brook: LAND, fightB: { ...LAND, tired: 1, gx: 300, save: 0 }, camp: { ...LAND, laid: 0 },
  gate: { ...LAND, x: 460 }, beam: { ...LAND, fall: 0 }, six: { ...LAND, open: 0 }, news: { ...LAND, say: 0, lit: 0 }, roof: LAND,
};
export const BEATS = chain(START, [
  ['第一年没有收成', 'dry', 6, { cx: 200, cy: 150, z: 0.95, yr: 0.3 }],
  ['到了第三年', 'dry', 7, { cx: 176, cy: 190, z: 1.7, yr: 1 }],
  ['他去求问耶和华', 'ask', 7, { cx: 200, cy: 146, z: 1.15, low: 1 }],
  ['因为他杀了基遍人', 'ask', 6, { cx: 206, cy: 176, z: 1.9, low: 1 }],
  ['以色列人从前向他们起过誓', 'oath', 9, { cx: 200, cy: 152, z: 1.25, sword: 1 }],
  ['召进宫', 'hall', 7, { cx: 216, cy: 150, z: 1.05, gx: 90, tell: 0.7 }],
  ['不是金银能了结的', 'hall', 6, { cx: 104, cy: 158, z: 1.9, tell: 0 }],
  ['请把他的子孙里的七个人', 'hall', 7, { cx: 150, cy: 156, z: 1.35 }],
  ['我交给你们', 'hall', 7, { cx: 318, cy: 142, z: 2.4, bow: 1 }],
  ['两只脚是瘸的', 'lame', 7, { cx: 206, cy: 160, z: 1.5 }],
  ['把她的两个儿子带走了', 'door', 7, { cx: 200, cy: 156, z: 1.2, go: 0.35 }],
  ['一直看到路上没有人', 'door', 7, { cx: 120, cy: 158, z: 1.7, go: 1 }],
  ['那时候大麦刚刚黄', 'reap', 7, { cx: 190, cy: 156, z: 1.05 }],
  ['七个人「一齐死了」', 'reap', 6, { cx: 216, cy: 128, z: 1.2, look: 1 }],
  ['又低下头去', 'reap', 6, { cx: 170, cy: 170, z: 1.6, look: 0 }],
  ['利斯巴上了山', 'climb', 8, { cx: 200, cy: 146, z: 1.1, x: 250 }],
  ['她把它铺在磐石上', 'rock', 8, { cx: 200, cy: 170, z: 1.4, x: 190, sit: 1 }],
  ['天亮了，鸟来了', 'rockA', 6, { cx: 220, cy: 120, z: 0.9, birds: 1 }],
  ['挥动手里的头巾', 'rockA', 6, { cx: 214, cy: 142, z: 1.5, sit: 0, wave: 1, birds: 0 }],
  ['她又站起来', 'rockA', 9, { cx: 224, cy: 146, z: 1.1, sit: 0.9, wave: 0 }],
  ['有东西在走动', 'rockN', 7, { cx: 120, cy: 172, z: 1.15 }],
  ['她拿着一根棍子', 'rockN', 7, { cx: 176, cy: 156, z: 1.8, stick: 1 }],
  ['夜里不让田野的走兽靠近', 'rockN', 7, { cx: 214, cy: 112, z: 0.7, stick: 1 }],
  ['田里只剩下麦茬', 'valley', 9, { cx: 200, cy: 150, z: 1.05, cut: 1 }],
  ['粗麻布晒得发白了', 'rockB', 7, { cx: 200, cy: 190, z: 2, sit: 1 }],
  ['她能赶走的，只有鸟和野兽', 'rockB', 7, { cx: 216, cy: 132, z: 1.05, sit: 0, wave: 1 }],
  ['有人上山来看她', 'seen', 7, { cx: 196, cy: 154, z: 1.2 }],
  ['一滴水落在她的手背上', 'rockR', 6, { cx: 214, cy: 202, z: 3 }],
  ['雨从天上倒下来', 'rockR', 8, { cx: 200, cy: 142, z: 1.35, sit: 0, up: 1 }],
  ['有人把她所做的事告诉了大卫', 'told', 6, { cx: 226, cy: 154, z: 1.3 }],
  ['从宝座上站了起来', 'told', 6, { cx: 304, cy: 140, z: 1.9, up: 1 }],
  ['他过了河', 'river', 8, { cx: 210, cy: 156, z: 1.2, x: 200 }],
  ['一棵树底下', 'tamarisk', 7, { cx: 210, cy: 160, z: 1.35, kneel: 1 }],
  ['最后一次见面的时候', 'friends', 7, { cx: 200, cy: 158, z: 1.7 }],
  ['骸骨接了回来', 'carry', 7, { cx: 134, cy: 156, z: 1.1, x: 60 }],
  ['也有人去收殓了', 'gather', 7, { cx: 248, cy: 158, z: 1.15 }],
  ['从磐石上收起来，下了山', 'fold', 8, { cx: 170, cy: 156, z: 1.45, sit: 0, x: 176 }],
  ['在扫罗的父亲基士的坟墓里', 'tomb', 7, { cx: 206, cy: 158, z: 1.35 }],
  ['应允了为这地所求的', 'green', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['亲自带兵下去', 'fight', 6, { cx: 190, cy: 154, z: 1.15 }],
  ['剑在他手里越来越重', 'fight', 6, { cx: 170, cy: 170, z: 2, tired: 1 }],
  ['一个身材极高的人', 'fight', 7, { cx: 236, cy: 130, z: 1.05, gx: 300 }],
  ['那时他是个少年', 'brook', 7, { cx: 190, cy: 150, z: 1.2 }],
  ['他的手抬不起来了', 'fightB', 5, { cx: 186, cy: 164, z: 1.8 }],
  ['挡在他前面', 'fightB', 7, { cx: 226, cy: 140, z: 1.15, save: 1 }],
  ['大卫的人围着他起誓', 'camp', 7, { cx: 200, cy: 156, z: 1.25 }],
  ['放在灯的旁边', 'camp', 7, { cx: 214, cy: 196, z: 2.5, laid: 1 }],
  ['大卫留在城里等消息', 'gate', 7, { cx: 270, cy: 152, z: 1.15, x: 262 }],
  ['像织布的人的机轴', 'beam', 7, { cx: 164, cy: 156, z: 1.25, fall: 1 }],
  ['每只手有六根手指', 'six', 7, { cx: 200, cy: 128, z: 1.15, open: 1 }],
  ['报信的人说出了那个名字', 'news', 6, { cx: 214, cy: 154, z: 1.35, say: 1 }],
  ['很久没有说话', 'news', 6, { cx: 318, cy: 142, z: 2.4, say: 0 }],
  ['给他点上灯', 'news', 7, { cx: 268, cy: 148, z: 1.3, lit: 1 }],
  ['墙上还挂着他的琴', 'news', 9, { cx: 222, cy: 112, z: 2.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, oil, tree, cam, flat, sky, house, bush, rock: stone, above } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, md = (x, n = 1) => ((x % n) + n) % n;
  const sword = (x, y, rot = 0, k = 1) => put(x, y, k, () => { poly([[0, -2.6], [34, -2.2], [41, 0], [34, 2.2], [0, 2.6]], '#dde3e4'); limb([[3, 0], [34, 0]], '#aeb8bc', 1); limb([[0, -6], [0, 6]], '#c9a04a', 3); limb([[-10, 0], [-1, 0]], '#5a3a2a', 4); }, rot);
  const spear = (x, y, h, rot = 0, w = 2.6) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a6038', w); poly([[-1.8 * w, -h + 2], [0, -h - 5.6 * w], [1.8 * w, -h + 2]], '#dbe0e0'); }, rot);
  const grass = (y0, now, c, n0 = 60, c2 = '#6d8449') => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1300, y = y0 + RN[n + 90] * 56, w = Math.sin(now * 1.4 + x * 0.02) * 3; limb([[x, y], [x + w, y - 8 - RN[n + 180] * 6]], n % 3 ? c : c2, 1.8); } };
  const file = (x0, y, n, gap, k, now, go = 1) => { for (let i = 0; i < n; i++) soldier(x0 + i * gap, y + (go ? -Math.abs(Math.sin(now * 5 + i * 1.7)) * 1.2 : 0), k, ['#8c3a34', '#6f5a3f', '#5a5f6a'][i % 3], '#a26a44'); };
  /** 鸟：翅膀扇着，中心 (x, y) */
  const bird = (x, y, k, f) => put(x, y, k, () => { const w = Math.sin(f) * 8; poly([[-3, 0], [-16, -4 - w], [-6, 4]], '#40363f'); poly([[3, 0], [16, -4 - w], [6, 4]], '#40363f'); oval(0, 1, 6, 3.4, '#2f2730'); poly([[5, 0], [11, 1.4], [5, 3]], '#c98a4a'); });
  /** 铺在石头上的粗麻布；pale 晒白了多少 */
  const mix = (a, b, d) => `rgb(${[0, 1, 2].map((i) => Math.round(lerp(parseInt(a.slice(1 + i * 2, 3 + i * 2), 16), parseInt(b.slice(1 + i * 2, 3 + i * 2), 16), d))).join(',')})`;
  const sack = (x, y, pale, open = 1) => { const c = mix('#6b5240', '#c9b596', pale), d = mix('#523d30', '#a8937a', pale), w = 62 * open; poly([[x - w, y + 6], [x - w * 0.8, y - 5], [x + w * 0.86, y - 6], [x + w, y + 5], [x + w * 0.5, y + 10], [x - w * 0.5, y + 11]], c); for (let n = -3; n <= 3; n++) limb([[x + n * w * 0.24, y - 4], [x + n * w * 0.26, y + 8]], d, 1.2); for (const q of [-1, 3, 7]) limb([[x - w * 0.86, y + q], [x + w * 0.88, y + q - 0.6]], d, 1); for (let n = 0; n < 9; n++) limb([[x - w * 0.5 + n * w * 0.12, y + 11], [x - w * 0.5 + n * w * 0.12, y + 14]], c, 1.4); };
  /** 一层起伏的田，从 y 填到底；h 是地上的麦子（或麦茬）多高 */
  const land = (y, a, c, e, o, h) => { const f = (x) => y - a * Math.sin(x * 0.011 + o * 2.1) - a * 0.4 * Math.sin(x * 0.027 + o), q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 34) q.push([x, f(x)]); q.push([1900, 1100]); poly(q, c); for (let k = 0; k < 2; k++) for (let n = 0; n < 60; n++) { const x = -420 + n * 21 + k * 9 + o * 5, y0 = f(x) + 8 + k * 7; limb([[x, y0], [x + 1.5, y0 - h]], e, 1.3); } };
  /** 山顶：左边是崖，底下看得见田；她朝右看。time 'day' | 'dusk' | 'night' | 'noon' | 'storm'；cut 0 麦子黄 1 只剩麦茬 2 雨后 */
  const summit = (v, now, time, cut = 0) => {
    const T = { day: ['#a9b596', '#8c9f78', '#cdb18a', '#a88e6c', '#8d7458'], dusk: ['#8a5a74', '#6d4a66', '#b98470', '#96685c', '#7a5450'], night: ['#28305a', '#20274b', '#4f5478', '#3b4062', '#2e3352'], noon: ['#cdbf98', '#b3a47c', '#dcc7a2', '#b9a27e', '#9c8566'], storm: ['#4a5662', '#3d4852', '#7f7f82', '#64656c', '#50525a'] }[time];
    sky(time, v, now, { sun: time === 'storm' ? null : time === 'night' ? [320, 30, 10] : time === 'dusk' ? [90, 120, 18] : [320, 40, time === 'noon' ? 20 : 15], hills: [T[0], T[1]], y: 186 });
    lens(v, 0.55, () => { box(-1600, 184, 3600, 900, T[1]); const F = time === 'night' ? ['#2c3458', '#272f52', '#303860'] : time === 'storm' ? ['#4a5350', '#444d4c', '#505852'] : cut > 1 ? ['#86a065', '#7a965c', '#91a96e'] : cut > 0.5 ? ['#c4b083', '#bba87a', '#cbb88c'] : ['#d3ae52', '#c5a14a', '#dbb95f'], E = time === 'night' ? '#232a4c' : time === 'storm' ? '#3b4444' : cut > 1 ? '#6a8550' : '#a58f58'; for (let r = 0; r < 4; r++) land(188 + r * 15 + r * r, 5 + r, F[r % 3], E, r, cut < 0.5 && time !== 'night' ? 7 : 3.4); for (const [x, k] of [[-70, 0.34], [-46, 0.4], [-20, 0.32]]) house(x, 218, k, time === 'night' ? 1 : 0, time === 'night' ? '#5a5f80' : '#d8bd92', time === 'night' ? '#4a4f70' : '#b99b70'); });
    lens(v, 1, () => { poly([[64, 236], [40, 262], [52, 300], [20, 380], [30, 900], [1900, 900], [1900, 232], [420, 228], [150, 233]], T[3]); poly([[64, 236], [150, 233], [420, 228], [1900, 232], [1900, 262], [430, 258], [170, 262], [74, 252]], T[2]); for (const [x, y, w] of [[120, 286, 70], [250, 300, 90], [410, 280, 80], [560, 300, 120]]) limb([[x, y], [x + w * 0.4, y + 8], [x + w, y + 3]], T[4], 2.6); stone(380, 236, 0.8, T[3], T[4]); stone(420, 238, 0.5, T[2], T[3]); for (let n = 0; n < 7; n++) { const x = 330 + n * 17; limb([[x, 238], [x + Math.sin(now + n) * 2, 226]], time === 'night' ? '#4a5a70' : '#9a9a5c', 1.8); } });
  };
  /** 她：sit 1 坐在麻布上，0 站着 */
  const her = (p, now, { x = p.x, face = 1, step = null, wet = 0 } = {}) => {
    const w = p.wave, sw = Math.sin(now * 5.2), up = p.up; person('rizpah', x, 240, { face, step, sit: p.sit, seat: 12, breath: br(now), nod: lerp(lerp(0.1, 0.3, p.sit), -0.5, up), lean: lerp(0.04, 0.16, p.sit) + w * 0.08 * sw, h1: w > 0.05 ? [lerp(8, 27 + sw * 6, w), lerp(-42, -104 + sw * 3, w)] : p.stick > 0.05 ? [lerp(8, 24, p.stick), lerp(-42, -52, p.stick)] : up > 0.05 ? [lerp(8, 22, up), lerp(-42, -56, up)] : p.sit > 0.5 ? [22, -20] : null, h2: up > 0.05 ? [lerp(-5, 14, up), lerp(-40, -58, up)] : null });
    if (w > 0.3) { const hx = x + (27 + sw * 6) * face, hy = 136 + sw * 3, a = -0.95 + 0.95 * sw, c = Math.cos(a), d = Math.sin(a), lag = Math.cos(now * 5.2) * 10; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx + c * 24 + d * lag, hy + d * 24 - c * lag - 5, hx + c * 50, hy + d * 50); g.lineTo(hx + c * 50 - d * 17, hy + d * 50 + c * 17); g.quadraticCurveTo(hx + c * 24 + d * lag - d * 12, hy + d * 24 - c * lag + 9, hx, hy + 4); g.closePath(); g.fillStyle = '#d3c4d6'; g.fill(); }
    if (p.stick > 0.3) limb([[x + 25, 240], [x + 23, 128]], '#8a5a34', 3.6);
  };
  const rock = ({ s, now, p, B }) => {
    const v = cam(p, now), set = B.set, at = B.at, rain = set === 'rockR', time = set === 'rock' ? 'dusk' : set === 'rockN' ? 'night' : set === 'rockB' ? 'noon' : rain ? 'storm' : 'day', wet = rain && !at.startsWith('一滴') ? 1 : 0;
    summit(v, now, time, set === 'rockB' || rain ? 1 : 0);
    lens(v, 1, () => {
      const w = moving(p.x, B.p.x) && s < 3.1, spread = set === 'rock' ? ramp(s, 1.6, 3) : 1;
      if (set === 'rock' && spread < 0.98) { if (spread > 0.01) sack(200, 238, 0, spread); } else sack(200, 238, set === 'rockB' || rain ? 1 : 0);
      if (set === 'rockN') { const back = at.startsWith('她拿着') ? ramp(s, 1.6, 4) : at.startsWith('夜里') ? 1 : 0; for (const [n, x0, y] of [[0, 104, 262], [1, 60, 276]]) { const x = x0 - back * 90 + Math.sin(now * 0.7 + n) * 8; put(x, y, 0.95, () => { for (const u of [-13, -8, 9, 14]) limb([[u, -13], [u + Math.sin(now * 4 + u) * 2 * back, 0]], '#1a1e3a', 3.4); oval(0, -17, 19, 7, '#1a1e3a'); limb([[-17, -18], [-31, -10]], '#1a1e3a', 5); poly([[12, -20], [22, -29], [25, -35], [28, -28], [37, -21], [27, -17], [16, -12]], '#1a1e3a'); for (const u of [27, 31]) oval(u, -24, 1.4, 1.4, '#ffe08a'); }, 0, back > 0.05 ? -1 : 1); } }
      if (rain) for (let n = 0; n < 16; n++) { const u = md(now * 1.6 + RN[n]); if (wet) { g.beginPath(); g.ellipse(90 + RN[n + 20] * 420, 242 + RN[n + 40] * 14, 9 * u, 2.6 * u, 0, 0, 7); g.strokeStyle = `rgba(224,236,244,${0.7 * (1 - u)})`; g.lineWidth = 1.3; g.stroke(); } }
      // 她又站起来：坐下、站起来，来回两次
      const again = at.startsWith('她又'), sit = again ? cl(0.5 + 1.2 * Math.cos(s * 1.5)) * 0.9 : p.sit, q = again ? { ...p, sit, wave: 1 - sit > 0.8 ? 1 : 0 } : p;
      her(q, now, { step: w ? now * 4 : null }); if (set === 'rock' && spread < 0.05) put(p.x + 18, 196, 1, () => { box(-9, -7, 20, 15, '#6b5240', 4); limb([[-7, -2], [9, -2]], '#523d30', 1.2); });
      // 鸟从右边来，飞到她头上，又被赶开
      if (set === 'rockA' || (set === 'rockB' && at.startsWith('她能'))) for (let n = 0; n < 7; n++) { const come = at.startsWith('天亮') ? 1 - ramp(s, 0.3 + n * 0.25, 4 + n * 0.25) : again ? cl(0.5 - 1.2 * Math.cos(s * 1.5 - 0.7)) : ramp(s, 0.6 + n * 0.1, 3.4 + n * 0.2), a = n * 0.9 + now * 0.5, x = 292 + Math.cos(a) * 60 + come * (300 + n * 40), y = 96 + Math.sin(a * 1.3) * 24 - come * (90 + (n % 3) * 34); bird(x, y, 0.95, now * 9 + n * 2); }
      if (at.startsWith('一滴')) { const y = lerp(80, 219, cl((s - 0.8) / 1.1)); if (y < 218.5) { oval(214, y, 1.7, 3.4, '#dcecf6'); } else { const u = cl((s - 1.9) / 1.2); for (let n = -2; n <= 2; n++) oval(213 + n * 9 * u, 219 - Math.sin(Math.PI * u) * (8 - Math.abs(n) * 2), 1.2 * (1 - u) + 0.3, 1.2 * (1 - u) + 0.3, '#dcecf6'); oval(214, 219, 3.2, 1.6, 'rgba(226,240,248,.9)'); } }
    });
    if (wet) { S.rain(now, 0.5); lens(v, 0.5, () => S.rain(now + 3, 0.25)); }
  };
  const throneMan = (p, now, more = {}) => person('davidold', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: 0.08, nod: 0.08, ...more });
  const plain = (v, now, kind = 'day') => sky(kind, v, now, { sun: kind === 'dusk' ? [80, 124, 18] : kind === 'dawn' ? [310, 120, 18] : [330, 44, 15], hills: kind === 'dusk' ? ['#8a5a74', '#6d4a66'] : ['#a9b596', '#8c9f78'], y: 198 });
  const fight = ({ s, now, p, B }) => {
    const v = cam(p, now), late = B.set === 'fightB'; plain(v, now, 'dusk'); lens(v, 1, () => {
      flat(212, '#8a7450'); file(-420, 224, 20, 26, 1.8, now, 1); for (let i = 0; i < 16; i++) soldier(330 + i * 27, 224 - Math.abs(Math.sin(now * 5 + i)) * 1.4, 1.8, '#3f4f5f', '#a0653f'); flat(236, '#a5865a'); S.dust(240, now, 0.22); for (const [x, r] of [[60, 0.3], [410, -0.2]]) put(x, 262, 1, () => { oval(0, 0, 15, 6, '#7a4a34'); oval(0, 0, 4, 1.8, '#c9a04a'); }, r);
      const t = p.tired, sv = p.save, ab = late ? ramp(sv, 0.1, 0.7) : 0, swing = (1 - t) * Math.sin(now * 3.4), gx = p.gx, gw = !late && moving(gx, B.p.gx) && s < 3.1, fallen = late && B.p.save > 0.5 ? ramp(s, 3.6, 5) : 0;
      if (fallen < 0.98 && gx < 500) { person('giant', gx + fallen * 30, 246, { k: 1.42, face: -1, step: gw ? now * 4 : null, breath: br(now, 1), lean: -0.5 * fallen, h1: [30, -62], h2: [18, -70], a: 1 - fallen }); if (fallen < 0.02) spear(gx - 42, 252, 176, -0.06, 5); }
      if (fallen > 0.1) { spear(gx - 60, 262, 170, 1.5, 5); }
      const hx = lerp(27, 22, t), hy = lerp(-74 + swing * 12, -40, t); sword(150 + hx, 246 + hy, lerp(-0.7 + swing * 0.5, 1.15, t));
      person('davidold', 150, 246, { face: 1, lean: 0.1 + 0.34 * t, nod: 0.2 * t, breath: br(now) + t * Math.sin(now * 5) * 1.1, h1: [hx, hy], h2: t > 0.5 ? [20, -38] : [18, -58] });
      if (late && ab > 0.01) { const x = lerp(40, 214, ab); person('abishai', x, 250, { face: 1, step: ab < 0.98 ? now * 9 : null, lean: 0.2, breath: br(now, 2), h1: [34, -72] }); sword(x + 34, 250 - 72, -0.35); }
    });
  };
  return {
    rock, rockA: rock, rockN: rock, rockB: rock, rockR: rock, fight, fightB: fight,
    /** 一年一年，没有收成 */
    dry({ s, now, p, B }) {
      const v = cam(p, now), late = B.at.startsWith('到了'); sky('noon', v, now, { sun: [300, 40, 19 + p.yr * 5], hills: ['#cdb98c', '#b89f70'], y: 198 }); lens(v, 0.7, () => { house(50, 212, 0.9); house(420, 212, 0.8); });
      lens(v, 1, () => { flat(210, '#cda874'); for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const x = -420 + n * 34 + r * 13, y = 222 + r * 18, h = 12 * (1 - p.yr); if (h > 1) limb([[x, y], [x + 3, y - h * 0.8], [x + 7, y - h * 0.5]], '#b09a54', 2); } for (let n = 0; n < 30; n++) { const x = -380 + RN[n] * 1200, y = 222 + RN[n + 30] * 78, k = 12 + 20 * p.yr; limb([[x, y], [x + k * 0.4, y + 4], [x + k * 0.8, y - 2], [x + k * 1.3, y + 3]], '#96724a', 2); limb([[x + k * 0.4, y + 4], [x + k * 0.5, y + 12]], '#96724a', 1.6); }
        limb([[330, 236], [334, 196], [322, 172]], '#7a5a44', 6); limb([[334, 198], [352, 170], [350, 158]], '#7a5a44', 4); limb([[329, 186], [312, 168]], '#7a5a44', 3.4); person('man', 176, 244, { sit: late ? 1 : 0, seat: 12, face: 1, nod: 0.34, lean: 0.12, breath: br(now), h1: late ? [32, -14] : [18, -50], h2: late ? [28, -12] : null }); if (late) for (let n = 0; n < 5; n++) { const u = md(now * 0.5 + n / 5); oval(208 + n * 1.6, lerp(231, 243, u), 1.4, 1.6, '#e0bd86'); } person('woman', 118, 246, { face: 1, breath: br(now, 1), nod: 0.2 }); person('child', 92, 246, { k: 0.6, face: 1, breath: br(now, 2), nod: 0.2 }); });
    },
    /** 大卫夜里求问 */
    ask({ s, now, p, B }) {
      const v = cam(p, now), told = B.at.startsWith('因为'); D.roof(v, now, { time: 'night', lit: 0.12 }); lens(v, 1, () => { above(206, 238, told ? 0.95 : 0.35 * p.low, now); const k = p.low; person('davidold', 200, 240, { face: 1, sit: k, seat: 13, lean: 0.12 * k, nod: 0.28 * k, breath: br(now), h1: [lerp(8, 24, k), lerp(-42, -38, k)], h2: [lerp(-4, 21, k), lerp(-40, -36, k)] }); });
    },
    /** 从前的誓；后来扫罗举起了矛 */
    oath({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 3.8, 5.6); wash(['#8f6a5c', '#c08f6e', '#e3bd8a']); lens(v, 0.4, () => S.ridge(200, 24, '#a87a62', 0.013, 2));
      lens(v, 1, () => { flat(216, '#b58c68'); person('joshua', 158, 242, { face: 1, breath: br(now), h1: [17, -108], h2: null }); person('elder', 126, 244, { face: 1, breath: br(now, 1) }); person('gibeonold', 226, 242, { face: -1, breath: br(now, 2), nod: 0.24, lean: 0.12, h1: [20, -50], h2: [16, -48] }); person('gibeon', 262, 244, { face: -1, breath: br(now, 3), nod: 0.2 }); person('woman', 294, 246, { face: -1, breath: br(now), nod: 0.2 });
        if (t > 0.01) { g.fillStyle = `rgba(58,20,34,${0.55 * t})`; g.fillRect(-1600, -900, 3600, 2200); const x = lerp(-60, 62, t); person('saul', x, 246, { k: 1.16, face: 1, step: t < 0.98 ? now * 5 : null, breath: br(now), h1: [34, -84] }); spear(x + 40, 262, 158, 0.1); } });
    },
    hall({ s, now, p, B }) {
      const v = cam(p, now), w = moving(p.gx, B.p.gx) && s < 3.1; D.hall(v, now, { time: 'day' });
      lens(v, 1, () => { const talk = B.at.startsWith('不是') || B.at.startsWith('请把') ? 1 : 0; person('gibeon', p.gx - 62, 246, { face: 1, step: w ? now * 4.6 : null, breath: br(now, 1), nod: 0.14 }); person('gibeon', p.gx - 30, 242, { face: 1, step: w ? now * 4.6 + 1 : null, breath: br(now, 2), nod: 0.1 }); person('gibeonold', p.gx + 8, 244, { face: 1, step: w ? now * 4.6 + 2 : null, breath: br(now), h1: talk ? [28, -58 + Math.sin(now * 1.8) * 3] : null });
        throneMan(p, now, { nod: 0.08 + p.bow * 0.42, lean: 0.08 + p.bow * 0.12, h1: p.tell > 0.05 ? [lerp(17, 34, p.tell), lerp(-43, -58, p.tell)] : null }); });
    },
    /** 米非波设坐在屋里，拐杖靠在一边；大卫的手搭在他肩上 */
    lame({ now, p }) {
      const v = cam(p, now); D.chamber(v, now, { time: 'dusk', bed: 0 }); lens(v, 1, () => { D.stool(196, 242); limb([[164, 242], [158, 172]], '#8a5a34', 3.6); limb([[153, 172], [164, 171]], '#8a5a34', 4); person('mephibosheth', 196, 243, { sit: 1, seat: 26, face: 1, breath: br(now), nod: -0.16 }); for (const x of [214, 220]) box(x, 236, 10, 6, '#e9dcc0', 2); person('davidold', 254, 244, { face: -1, breath: br(now, 1), nod: 0.26, lean: 0.08, h1: [36, -68] }); });
    },
    /** 利斯巴的门口 */
    door({ s, now, p, B }) {
      const v = cam(p, now); plain(v, now, 'dawn'); const go = p.go, w = moving(go * 400, B.p.go * 400); lens(v, 0.6, () => { for (const [x, k] of [[300, 0.8], [360, 1], [430, 0.8]]) house(x, 214, k); });
      lens(v, 1, () => { flat(218, '#cdb183'); poly([[110, 240], [1900, 226], [1900, 250], [110, 272]], '#dfc69a'); box(-1500, 62, 1650, 180, '#cfae84'); box(-1500, 54, 1660, 12, '#a3835a'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 620, 78 + RN[n + 50] * 150, 24, 5, 'rgba(110,76,46,.16)', 2); box(74, 112, 58, 130, '#4a352c', 3); box(68, 106, 70, 8, '#8a6442', 2); S.jar(40, 244, 0.9);
        const X = 190 + go * 330, k = lerp(1, 0.72, go), y = lerp(246, 240, go); if (X < 505) { person('guard', X - 34 * k, y, { k, step: w ? now * 4.4 : null, breath: br(now) }); person('son', X + 6 * k, y + 2, { k, face: go < 0.5 && !w ? -1 : 1, step: w ? now * 4.4 + 1 : null }); person('son2', X + 40 * k, y, { k: k * 0.86, step: w ? now * 4.4 + 2 : null }); person('guard', X + 76 * k, y + 1, { k, step: w ? now * 4.4 + 3 : null }); }
        person('rizpah', 110, 244, { face: 1, breath: br(now), lean: 0.06, h1: go < 0.5 ? [30, -56] : [17, -62], h2: go < 0.5 ? null : [13, -58] }); });
    },
    /** 割大麦的田，后面是那座山 */
    reap({ s, now, p, B }) {
      const v = cam(p, now), still = B.at.startsWith('七个人'), up = p.look; sky(still ? 'dusk' : 'day', v, now, { sun: still ? [80, 124, 18] : [330, 40, 15], hills: null }); lens(v, 0.5, () => { S.ridge(206, 16, still ? '#6d4a66' : '#9fae86', 0.015, 4); poly([[70, 220], [170, 92], [214, 58], [262, 62], [316, 110], [430, 220]], still ? '#5a3f58' : '#8f8d74'); poly([[236, 60], [262, 62], [316, 110], [430, 220], [290, 220]], still ? '#4a334c' : '#7a7863'); });
      lens(v, 1, () => { flat(216, still ? '#a37f44' : '#d3ab58'); S.wheat(-420, 760, 236, 38, now, 130); flat(242, still ? '#8a6a40' : '#c2a05a'); for (let n = 0; n < 40; n++) { const x = -420 + n * 14; limb([[x, 250 + (n % 3) * 7], [x + 1, 243 + (n % 3) * 7]], '#e0bd68', 2.4); }
        [['man', 96, 0], ['servant', 160, 1], ['brother2', 226, 2]].forEach(([w, x, n]) => { const c = Math.sin(now * 2.4 + n) * 5 * (1 - up); person(w, x, 248 + n * 3, { face: 1, lean: lerp(0.62, -0.02, up), nod: lerp(0.2, -0.3, up), breath: br(now, n), h1: [lerp(40 + c, 16, up), lerp(-34, -46, up)], h2: [lerp(34, -4, up), lerp(-44, -42, up)] }); const hx = x + lerp(40 + c, 16, up), hy = 248 + n * 3 - lerp(34, 46, up); g.beginPath(); g.arc(hx + 8, hy + 2, 11, -2.4, 0.9); g.strokeStyle = '#cfd6da'; g.lineWidth = 3; g.stroke(); });
        put(48, 252, 1, () => { for (let n = 0; n < 7; n++) limb([[-6 + n * 2, 0], [-14 + n * 4.6, -40]], '#e6bd58', 3); limb([[-8, -16], [8, -16]], '#a87c3a', 4); }); });
    },
    /** 一个人往山上走 */
    climb({ s, now, p, B }) {
      const v = cam(p, now), w = moving(p.x, B.p.x), y = (x) => lerp(270, 172, cl((x - 20) / 300)); sky('dusk', v, now, { sun: [70, 120, 18], hills: ['#8a5a74', '#6d4a66'], y: 196 }); lens(v, 1, () => { flat(236, '#7d5a56'); poly([[-900, 320], [-60, 290], [20, 270], [320, 172], [420, 130], [560, 116], [1900, 130], [1900, 1100], [-900, 1100]], '#96685c'); poly([[20, 282], [320, 184], [420, 142], [560, 130], [1900, 146], [1900, 1100], [-60, 1100]], '#855a52'); for (const [x, k] of [[60, 0.7], [180, 0.6], [300, 0.8], [400, 0.7]]) stone(x, y(x) + 30, k, '#a87868', '#6f4a46'); for (let n = 0; n < 12; n++) { const x = 40 + n * 30; limb([[x, y(x) + 6], [x + 2, y(x) - 4]], '#c08a62', 1.8); } person('rizpah', p.x, y(p.x) + 2, { face: 1, step: w ? now * 3.4 : null, lean: 0.24, nod: 0.1, h1: [18, -48], h2: [14, -45], breath: br(now) }); put(p.x + 20, y(p.x) - 48, 1, () => { box(-10, -7, 22, 16, '#6b5240', 4); limb([[-8, -1], [10, -1]], '#523d30', 1.2); }); });
    },
    /** 从山上往下看：麦子黄，割倒，只剩麦茬 */
    valley({ s, now, p }) {
      const v = cam(p, now), c = ramp(s, 0.6, 6.4), f = c * 5; sky('noon', v, now, { sun: [300, 34, 18], hills: ['#cdbf98', '#b3a47c'], y: 150 }); lens(v, 1, () => { flat(150, '#c2b07c'); for (let r = 0; r < 6; r++) { const cut = cl(f - r * 0.8), a = r % 2 ? '#dcb04a' : '#e6c062'; land(160 + r * 19 + r * r, 5 + r * 0.8, mix(a, r % 2 ? '#cdb98e' : '#d8c69c', cut), mix('#b98c34', '#a8905e', cut), r, lerp(12 + r, 4, cut)); if (cut > 0.05 && cut < 0.95) for (let n = 0; n < 4; n++) put(-40 + n * 140 + r * 30, 172 + r * 20 + r * r, 0.3 + r * 0.05, () => person(['man', 'servant', 'brother2', 'man2'][n], 0, 0, { lean: 0.6, h1: [38, -30 + Math.sin(now * 4 + n) * 5] })); if (cut > 0.9) for (let n = 0; n < 5; n++) put(-90 + n * 130 + r * 47, 176 + r * 20 + r * r, 0.3 + r * 0.06, () => { poly([[-14, 0], [-5, -26], [-12, -38], [12, -38], [5, -26], [14, 0]], '#e0b95a'); limb([[-6, -24], [6, -24]], '#a87c3a', 4); }); } for (const [x, k] of [[60, 0.5], [92, 0.6], [128, 0.46]]) house(x, 158, k);
        poly([[-1500, 1100], [-1500, 300], [-40, 284], [90, 268], [200, 262], [330, 270], [480, 262], [1900, 290], [1900, 1100]], '#b9a27e'); });
    },
    /** 上山来看的人，站了一会儿 */
    seen({ s, now, p }) {
      const v = cam(p, now); summit(v, now, 'dusk', 1); lens(v, 1, () => { sack(260, 238, 1); person('rizpah', 256, 240, { sit: 1, seat: 12, face: 1, nod: 0.28, lean: 0.16, breath: br(now), h1: [22, -20] }); const u = ramp(s, 4.4, 7), w = u > 0.02 && u < 0.98; person('man2', 142 - u * 120, 246 + u * 16, { face: w ? -1 : 1, step: w ? now * 4 : null, nod: 0.3, breath: br(now, 1) }); person('woman2', 108 - u * 120, 250 + u * 16, { face: w ? -1 : 1, step: w ? now * 4 + 1 : null, nod: 0.24, breath: br(now, 2), h1: [15, -62] }); });
    },
    told({ s, now, p, B }) {
      const v = cam(p, now); D.hall(v, now, { time: 'dusk' }); lens(v, 1, () => { person('runner', 206, 244, { face: 1, breath: br(now, 1), nod: 0.2, h1: p.up > 0.3 ? null : [27, -56 + Math.sin(now * 2) * 3] }); const u = p.up; person('davidold', lerp(HALL.seat, 296, u), HALL.dais, { face: -1, sit: 1 - u, seat: HALL.sitH, breath: br(now), nod: lerp(0.06, 0.16, u), h1: u > 0.05 ? [lerp(17, 15, u), lerp(-43, -62, u)] : null }); });
    },
    /** 过约旦河 */
    river({ s, now, p, B }) {
      const v = cam(p, now), w = moving(p.x, B.p.x); plain(v, now, 'dawn'); lens(v, 0.7, () => { for (const x of [-120, 30, 350, 440]) S.palm(x, 210, 0.7, now); }); lens(v, 1, () => { flat(212, '#9aa566'); poly([[-1500, 216], [1900, 216], [1900, 900], [-1500, 900]], '#5a9ab0'); for (let n = 0; n < 34; n++) { const x = -700 + n * 58 + md(now * 8, 58), y = 224 + (n % 4) * 11; limb([[x, y], [x + 24, y]], 'rgba(232,246,242,.5)', 1.8); } for (const [x0, d, wh, k] of [[0, 0, 'davidold', 1], [-52, 1, 'guard', 1], [-96, 2, 'hushai', 1], [-140, 3, 'servant', 1]]) person(wh, p.x + x0, 252 + (d % 2) * 3, { k, face: 1, step: w ? now * 3.6 + d : null, nod: d ? 0.05 : 0.02, breath: br(now, d) }); limb([[p.x + 18, 252], [p.x + 20, 154]], '#8a5a34', 3.4); poly([[-1500, 246], [1900, 246], [1900, 900], [-1500, 900]], 'rgba(90,154,176,.86)'); for (let n = 0; n < 4; n++) { const x = p.x - n * 46; g.beginPath(); g.ellipse(x, 247, 20 + Math.sin(now * 3 + n) * 3, 3.6, 0, 0, 7); g.strokeStyle = 'rgba(238,250,246,.7)'; g.lineWidth = 1.8; g.stroke(); } for (let n = 0; n < 20; n++) { const x = -500 + n * 66 + md(now * 10, 66), y = 258 + (n % 3) * 12; limb([[x, y], [x + 26, y]], 'rgba(232,246,242,.4)', 1.8); } });
    },
    /** 很久以前，田野里的两个年轻人 */
    friends({ now, p }) {
      const v = cam(p, now); wash(['#b98a5c', '#e3b878', '#f8e2ae']); lens(v, 0.3, () => { glow(90, 110, 120, 0.7, '255,236,180'); oval(90, 110, 17, 17, '#fff2cc'); }); lens(v, 0.5, () => S.ridge(204, 18, '#cf9f66', 0.013, 3)); lens(v, 1, () => { flat(214, '#c79a5c'); poly([[262, 238], [258, 196], [276, 164], [310, 152], [346, 166], [364, 204], [360, 238]], '#b98f68'); poly([[316, 238], [312, 186], [346, 166], [364, 204], [360, 238]], '#a07a58'); grass(232, now, '#e0b870', 60, '#b0843e'); person('jonathan', 178, 242, { face: 1, breath: br(now), lean: 0.12, nod: 0.26, h1: [23, -64], h2: [22, -76] }); person('david', 214, 242, { face: -1, breath: br(now, 1), lean: 0.14, nod: 0.32, h1: [24, -70], h2: [22, -58] }); });
    },
    /** 基列雅比的树下 */
    tamarisk({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dusk'); lens(v, 0.7, () => { for (const [x, k] of [[-40, 0.8], [20, 1], [440, 0.9]]) house(x, 212, k, 1, '#c79a7c', '#a87c68'); }); lens(v, 1, () => { flat(214, '#8d7a50'); tree(280, 236, 1.75, '#7d8a68', '#667254'); for (const [x, k] of [[232, 0.6], [252, 0.75], [276, 0.65], [262, 0.5]]) stone(x, 242, k, '#b8a08c', '#947e6e'); grass(244, now, '#a99a60', 40); const k = p.kneel; person('elder', 330, 246, { face: -1, breath: br(now, 1), nod: 0.2 }); person('man2', 362, 248, { face: -1, breath: br(now, 2), nod: 0.2 }); person('guard', 104, 246, { face: 1, breath: br(now, 3), nod: 0.24 }); person('davidold', 184, 246, { face: 1, sit: k, seat: 12, lean: 0.24 * k, nod: 0.3 * k, breath: br(now), h1: [lerp(8, 38, k), lerp(-42, -18, k)], h2: [lerp(-4, 16, k), lerp(-40, -26, k)] }); });
    },
    /** 抬着盖了布的箱子，走在路上 */
    carry({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dawn'); lens(v, 1, () => { flat(212, '#a7a06c'); poly([[-1500, 238], [1900, 230], [1900, 262], [-1500, 272]], '#dcc194'); const X = p.x, b = Math.abs(Math.sin(now * 3.6)) * 1.2; for (const [x, n] of [[-150, 0], [-184, 1], [-216, 2]]) person(['guard', 'servant', 'man'][n], X + x + 40, 246 + n * 2, { step: now * 3.6 + n, nod: 0.24 }); person('davidold', X - 40, 247, { step: now * 3.6, nod: 0.3 }); 
        for (const [x0, c] of [[60, '#3f6f9f'], [214, '#7a2f4a']]) { person('servant', X + x0 - 18, 246, { step: now * 3.6 + 1, h1: [14, -76] }); person('joshua', X + x0 + 92, 246, { step: now * 3.6 + 2, h1: [-10, -76] }); limb([[X + x0 - 26, 170 - b], [X + x0 + 104, 170 - b]], '#7a5030', 5); box(X + x0 + 10, 172 - b, 54, 28, '#8f5634', 3); poly([[X + x0 + 6, 170 - b], [X + x0 + 68, 170 - b], [X + x0 + 70, 190 - b], [X + x0 + 4, 190 - b]], c); limb([[X + x0 + 4, 190 - b], [X + x0 + 70, 190 - b]], '#f0c46a', 2.4); } S.dust(264, now, 0.12); });
    },
    /** 王派来的人上山收殓，她站在一边 */
    gather({ now, p }) { const v = cam(p, now); summit(v, now, 'day', 2); lens(v, 1, () => { sack(150, 239, 1); person('rizpah', 132, 241, { face: 1, breath: br(now), nod: 0.3, h1: [15, -56], h2: [11, -52] }); person('hushai', 214, 244, { face: 1, breath: br(now, 1), nod: 0.34 }); person('servant', 262, 244, { face: 1, breath: br(now, 2), nod: 0.2, h1: [20, -46] }); person('joshua', 372, 244, { face: -1, breath: br(now, 3), nod: 0.2, h1: [20, -46] }); limb([[276, 200], [356, 200]], '#7a5030', 5); box(288, 202, 56, 28, '#8f5634', 3); poly([[284, 200], [348, 200], [350, 219], [282, 219]], '#e6dcc4'); limb([[282, 219], [350, 219]], '#c9b58c', 2.4); }); },
    /** 她把粗麻布收起来，往山下走 */
    fold({ s, now, p, B }) {
      const v = cam(p, now); summit(v, now, 'day', 2); lens(v, 1, () => { const u = ramp(s, 3, 7.6), w = u > 0.01 && u < 0.99, o = 1 - ramp(s, 1.2, 2.8), x = lerp(180, 96, u); if (o > 0.04) sack(200, 238, 1, o); person('rizpah', x, 241, { face: s < 3 ? 1 : -1, step: w ? now * 3.6 : null, sit: p.sit, seat: 12, lean: o > 0.05 && o < 0.95 ? 0.4 : 0.06, nod: 0.12, breath: br(now), h1: o < 0.5 ? [18, -48] : [30, -14], h2: o < 0.5 ? [14, -45] : [26, -12] }); if (o < 0.5) put(x + (s < 3 ? 18 : -18), 194, 1, () => { box(-11, -8, 24, 17, '#c9b596', 4); limb([[-9, -2], [11, -2]], '#a8937a', 1.2); limb([[-9, 3], [11, 3]], '#a8937a', 1.2); }); });
    },
    /** 基士的坟墓：山壁上凿出来的门 */
    tomb({ now, p }) {
      const v = cam(p, now); plain(v, now, 'dusk'); lens(v, 1, () => { flat(214, '#8d7a50'); poly([[150, 242], [140, 150], [176, 96], [250, 66], [360, 60], [520, 90], [900, 100], [1900, 110], [1900, 242]], '#b38a76'); poly([[250, 66], [360, 60], [520, 90], [420, 110], [300, 92]], '#c9a08a'); box(214, 146, 66, 96, '#8f6a5c', 8); box(222, 154, 50, 88, '#2e2028', 6); oval(312, 206, 37, 37, '#a07a68'); oval(312, 206, 29, 29, '#b38a76'); flat(240, '#a5865a'); glow(247, 214, 40, 0.5); oil(247, 240, 0.9, now); person('davidold', 176, 248, { face: 1, breath: br(now), nod: 0.34, h1: [16, -56], h2: [12, -52] }); person('guard', 124, 250, { face: 1, breath: br(now, 1), nod: 0.3 }); person('hushai', 88, 249, { face: 1, breath: br(now, 2), nod: 0.3 }); person('servant', 52, 250, { face: 1, breath: br(now, 3), nod: 0.3 }); bush(390, 246, 1, '#8a8a58'); });
    },
    /** 雨后，地又绿了 */
    green({ s, now, p }) {
      const v = cam(p, now), k = ramp(s, 0.4, 5.5); sky('dawn', v, now, { sun: [310, 110, 18], hills: ['#a9b08e', '#8aa06c'], y: 196 }); lens(v, 0.7, () => { house(60, 212, 0.9); house(410, 212, 0.8); }); lens(v, 1, () => { flat(208, '#7a5a3c'); for (let r = 0; r < 5; r++) for (let n = 0; n < 40; n++) { const x = -440 + n * 28 + r * 11, y = 220 + r * 17, h = (6 + r * 5) * k * (0.8 + RN[n + r * 40] * 0.4), w = Math.sin(now * 1.3 + x * 0.03) * 2; limb([[x, y], [x + w, y - h]], '#6fa04c', 3); limb([[x, y - h * 0.3], [x + 6 + w, y - h * 0.8]], '#93c063', 2.4); } oval(150, 262, 46, 6, '#a9c6d0'); person('man', 196, 246, { face: 1, nod: 0.3, lean: 0.16, breath: br(now), h1: [28, -26] }); person('child', 236, 248, { k: 0.6, face: -1, breath: br(now, 1), h1: [18, -58] }); person('woman', 150, 246, { face: 1, breath: br(now, 2) }); });
    },
    /** 少年时的溪谷 */
    brook({ now, p }) {
      const v = cam(p, now); wash(['#b98a5c', '#e3b878', '#f8e2ae']); lens(v, 0.4, () => S.ridge(196, 30, '#cf9f66', 0.012, 1)); lens(v, 1, () => { flat(216, '#cfa468'); poly([[-1500, 262], [1900, 250], [1900, 274], [-1500, 288]], '#a9c0b4'); person('giant', 300, 240, { k: 1.55, face: -1, breath: br(now), h1: [27, -60] }); spear(256, 248, 190, -0.04, 5); person('davidboy', 128, 246, { k: 0.86, face: 1, nod: -0.34, breath: br(now, 1), h1: [18, -46] }); oval(145, 206, 4.6, 4, '#8a8078'); for (const x of [90, 110, 176, 200]) oval(x, 266, 7, 4, '#9a8a78'); });
    },
    /** 帐篷里的灯 */
    camp({ s, now, p }) {
      const v = cam(p, now); wash(['#241a30', '#3a2638', '#5a3a3e']); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#4a323c'); for (let n = -10; n < 20; n++) limb([[200 + (n - 4) * 30, -300], [200 + (n - 4) * 74, 240]], '#3d2833', 6); limb([[200, -300], [200, 60]], '#6b4530', 7); box(-1600, 238, 3600, 900, '#5f4438'); poly([[20, 246], [380, 246], [410, 266], [-10, 266]], '#7a3a44'); glow(214, 190, 190, 0.6);
        [['guard', 60, 1], ['joab', 96, 1], ['ittai', 312, -1], ['joshua', 350, -1]].forEach(([w, x, f], n) => person(w, x, 246 + (n % 2) * 3, { face: f, breath: br(now, n), nod: 0.14, h1: [15, -104] })); person('abishai', 276, 248, { face: -1, breath: br(now), nod: 0.2, h1: [20, -54] });
        const l = p.laid; D.stool(150, 246); person('davidold', 150, 247, { sit: 1, seat: 25, face: 1, breath: br(now, 1), lean: 0.1 + 0.28 * l, nod: 0.16 + 0.1 * l, h1: [lerp(24, 48, l), lerp(-34, -42, l)], h2: [lerp(20, 40, l), lerp(-32, -40, l)] }); box(188, 212, 78, 7, '#8a5a34', 2); for (const x of [194, 254]) limb([[x, 218], [x, 246]], '#6b4530', 4); oil(240, 211, 1.15, now); if (l > 0.4) sword(196, 208, 0.02, 0.8); else sword(168, 216, 0.9, 0.8); });
    },
    /** 报信的人跑进城门 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), w = moving(p.x, B.p.x) && s < 3.1; D.gate(v, now, { time: 'day' }); lens(v, 1, () => { person('guard', 160, 244, { face: 1, breath: br(now) }); spear(178, 244, 112); person('davidold', 206, 244, { face: 1, breath: br(now, 1), nod: 0.04, lean: 0.04 }); person('runner', p.x + 40, 248, { face: -1, step: w ? now * 8 : null, lean: w ? 0.22 : 0.3, breath: w ? 0 : Math.sin(now * 5) * 1.2, h1: w ? [20, -56] : [28, -58], h2: w ? [-12, -48] : [16, -34] }); });
    },
    /** 那支像织布机轴的矛倒在地上，旁边是一架织布机的影子 */
    beam({ s, now, p }) {
      const v = cam(p, now), f = ramp(s, 1.4, 2.8); plain(v, now, 'dusk'); lens(v, 1, () => { flat(212, '#8a7450'); file(-420, 224, 18, 26, 1.8, now, 0); flat(238, '#a5865a'); const a = f * 1.5; put(280, 262, 1, () => { limb([[0, 0], [0, -196]], '#7a5030', 11); for (let n = 0; n < 9; n++) limb([[-5, -20 - n * 18], [5, -26 - n * 18]], '#d8c39a', 2.4); poly([[-13, -194], [0, -236], [13, -194]], '#c3cacb'); }, -a); if (f > 0.9) S.dust(258, now, 0.3); if (f < 0.05) return; person('barak', 96 - 30, 248, { face: 1, breath: br(now), nod: 0.1, h1: [28, -46] }); sword(66 + 28, 202, 0.7); });
    },
    /** 六根手指的手，举在天上 */
    six({ s, now, p }) {
      const v = cam(p, now); wash(['#3a2438', '#8a4038', '#df8050', '#f4b968']); lens(v, 0.4, () => S.ridge(206, 24, '#6a3440', 0.013, 2)); lens(v, 1, () => { flat(236, '#4a2a34'); file(-420, 240, 40, 24, 1.3, now, 0); const o = p.open, y = lerp(150, 0, o); put(200, 150 + y + Math.sin(now * 1.6) * 2, 1, () => { limb([[4, 200], [0, 30]], '#6b3f2c', 46); limb([[-22, 72], [24, 70]], '#a8843f', 9); poly([[-40, -14], [40, -16], [36, 30], [18, 48], [-18, 48], [-38, 28]], '#7d4c34'); limb([[-34, -6], [34, -8]], '#7d4c34', 14); limb([[-28, 34], [-52, 14], [-62, -10]], '#7d4c34', 15); for (let n = 0; n < 5; n++) { const x = -34 + n * 17, h = [52, 64, 68, 60, 46][n], r = (n - 2) * 5; limb([[x, -8], [x + r, -8 - h]], '#7d4c34', 13.5); limb([[x + r * 0.45, -10 - h * 0.45], [x + r * 0.45 + 3, -10 - h * 0.45]], '#5f3826', 1.8); } limb([[-24, 12], [4, 4], [30, 10]], '#5f3826', 2); limb([[-20, 26], [2, 18], [22, 24]], '#5f3826', 2); }); });
    },
    /** 他坐着听消息，天黑了，有人点灯 */
    news({ s, now, p, B }) {
      const v = cam(p, now), lit = p.lit, last = /^(给他|墙上)/.test(B.at); D.hall(v, now, { time: last ? 'night' : 'dusk', lamps: 0 }); lens(v, 1, () => { const y = p.say; if (!last) person('runner', 200, 244, { face: 1, breath: Math.sin(now * 4) * 0.8, nod: 0.12, h1: y > 0.05 ? [lerp(8, 28, y), lerp(-42, -58, y)] : null }); throneMan(p, now, { nod: last ? 0.2 : 0.1 + (1 - y) * 0.36, h1: y < 0.5 && !last ? [15, -54] : null }); if (last) { const harp = B.at.startsWith('墙上'), on = harp ? 1 : ramp(s, 2, 3.4); D.lampstand(250, 238, 86, now, on); if (!harp) person('maid', 218, 244, { face: 1, breath: br(now, 1), h1: [28, -80], h2: [22, -72] }); glow(260, 160, 170, 0.35 * on); } });
    },
    /** 夜里的城，他站在平顶上往下看 */
    roof({ now, p }) {
      const v = cam(p, now); D.roof(v, now, { time: 'night', lit: 0.6 }); lens(v, 1, () => { person('davidold', 216, ROOF.floor, { face: 1, breath: br(now), nod: 0.14, lean: 0.12, h1: [24, -42], h2: [18, -42] }); oil(180, 197, 0.9, now); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
