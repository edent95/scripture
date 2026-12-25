// 《出埃及记》第 17 章，「讲成故事」的写法：没有水，百姓拿起石头对着摩西；他用杖打磐石，水出来了。接着打仗，他举着的手撑不住，两个人一左一右替他托到日落。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';

const MORE = {
  hur: { ...FOLK.man, top: '#5f6f9a', cloth: '#5f6f9a', shade: '#475378', sash: '#e0b060', beard: '#8a7a6a', hair: '#8a7a6a', wrap: '#d9cdb0', band: '#475378' },
  father: FOLK.man,
  recruit: { ...FOLK.servant, top: '#d8c9a8' }, recruit2: { ...FOLK.brother2, gown: 0 }, gershom: { ...FOLK.child, top: '#8fb0a0', cloth: '#8fb0a0', shade: '#6c8c7d', sash: '#7a2f3a' }, raider: { ...FOLK.man2, top: '#4a3a4f', cloth: '#4a3a4f', shade: '#382b3d', sash: '#b8433a', wrap: '#2f2636', band: '#b8433a' },
};
const HILL = { cx: 130, cy: 170, z: 0.68, up: 0, sit: 0, hold: 0, su: 0.1, f: 0, osc: 0, stone: 0, shake: 0, walk: 0 };
const TENT = { cx: 200, cy: 150, z: 0.85, gather: 0, mx: 420, pick: 0, gone: 0 };
const START = {
  camp: { cx: 200, cy: 190, z: 1.7, dig: 0 },
  tent: TENT, tent2: { ...TENT, cx: 120, z: 1.2, gather: 1, pick: 1, gone: 1 },
  lone: { cx: 200, cy: 140, z: 0.9, beam: 0, cry: 1, night: 0 }, lone2: { cx: 200, cy: 130, z: 0.85, beam: 0, cry: 0, night: 0 }, lone3: { cx: 200, cy: 130, z: 0.85, beam: 0, cry: 0, night: 1 },
  nile: { cx: 200, cy: 150, z: 1, red: 0 },
  path: { cx: 60, cy: 150, z: 1.2, mx: 10 },
  rock: { cx: 200, cy: 150, z: 1, mx: 90, touch: 0, raise: 0, water: 0, drink: 0, beam: 0, dusk: 0 },
  pass: { cx: 200, cy: 150, z: 1.1, ride: 0 },
  muster: { cx: 100, cy: 160, z: 1.4, tell: 0 },
  climb: { cx: 200, cy: 160, z: 0.8, t: 0 },
  hill: HILL, hill2: { ...HILL, up: 1, su: 0.42, shake: 1 }, hill3: { ...HILL, up: 1, sit: 1, hold: 1, stone: 1, su: 1, f: 1 },
  battle: { cx: 170, cy: 160, z: 1.2, look: 0, dusk: 0, win: 0 },
  lamp: { cx: 200, cy: 150, z: 1.1, read: 0 },
  trace: { cx: 200, cy: 150, z: 1, gone: 0 },
  altar: { cx: 200, cy: 150, z: 1.1, put: 0, hand: 0 },
  midian: { cx: 200, cy: 150, z: 1, load: 0 },
};
export const BEATS = chain(START, [
  ['最后一滴水落在沙上', 'camp', 6, { cx: 206, cy: 196, z: 2.5 }],
  ['已经一个多月了', 'camp', 7, { cx: 200, cy: 130, z: 0.72 }],
  ['有人跪下来挖沙', 'camp', 6, { cx: 52, cy: 196, z: 2.1, dig: 1 }],
  ['已经站满了人', 'tent', 7, { cx: 190, cy: 140, z: 0.8, gather: 1 }],
  ['他的嘴唇也是裂的', 'tent', 7, { cx: 312, cy: 160, z: 1.75, mx: 330 }],
  ['那个父亲把儿子拉到身前', 'tent', 7, { cx: 256, cy: 166, z: 1.5 }],
  ['他拿不出水来', 'tent', 5, { cx: 262, cy: 184, z: 2.5 }],
  ['有人弯下腰，捡起了一块石头', 'tent', 6, { cx: -30, cy: 190, z: 1.9, pick: 1 }],
  ['摩西一个人走到营外', 'lone', 7, { cx: 210, cy: 128, z: 0.8 }],
  ['有光落下来', 'lone', 6, { cx: 200, cy: 130, z: 1.25, beam: 1, cry: 0.4 }],
  ['就是走到那些石头前面去', 'tent2', 5, { cx: 90, cy: 184, z: 1.9 }],
  ['你从前击打尼罗河的那根杖', 'lone2', 6, { cx: 214, cy: 176, z: 2.3, beam: 0.6, night: 0 }],
  ['满河都变成了血', 'nile', 7, { cx: 215, cy: 160, z: 1.05, red: 1 }],
  ['人让开了一条路', 'path', 8, { cx: 290, cy: 150, z: 1, mx: 330 }],
  ['他们走到何烈的一块磐石跟前', 'rock', 7, { cx: 230, cy: 128, z: 0.85, mx: 178, touch: 1 }],
  ['站在摩西面前', 'rock', 7, { cx: 250, cy: 96, z: 0.95, beam: 1, touch: 0 }],
  ['摩西举起杖，打了下去', 'rock', 5, { cx: 200, cy: 142, z: 1.5, raise: 1, beam: 0.5 }],
  ['先是一条湿印子', 'rock', 7, { cx: 232, cy: 178, z: 2.1, raise: 0, water: 1, beam: 0.3 }],
  ['手里的石头一块一块掉在地上', 'rock', 8, { cx: 120, cy: 170, z: 1.25, drink: 1, beam: 0 }],
  ['摩西给那地方起了两个名字', 'rock', 6, { cx: 190, cy: 154, z: 1.8, dusk: 0.6 }],
  ['耶和华到底在不在我们中间', 'rock', 7, { cx: 170, cy: 106, z: 0.72, dusk: 1 }],
  ['山口那边扬起了一片灰', 'pass', 6, { cx: 230, cy: 150, z: 1.25, ride: 0.35 }],
  ['他们是来打仗的', 'pass', 7, { cx: 330, cy: 158, z: 1.5, ride: 1 }],
  ['像握着一把泥铲', 'muster', 6, { cx: 72, cy: 164, z: 1.8 }],
  ['摩西叫来约书亚', 'muster', 6, { cx: 310, cy: 156, z: 1.5 }],
  ['约书亚等着他往下说', 'muster', 6, { cx: 330, cy: 110, z: 1.05, tell: 1 }],
  ['摩西往山上走', 'climb', 8, { cx: 200, cy: 140, z: 0.95, t: 1 }],
  ['人只有大麦粒那么大', 'hill', 7, { cx: 118, cy: 200, z: 0.78 }],
  ['杖指着天', 'hill', 6, { cx: 240, cy: 118, z: 1.5, up: 1, su: 0.15 }],
  ['又推了一步', 'hill', 6, { cx: -100, cy: 280, z: 1.5, f: 1, su: 0.2 }],
  ['只想歇一口气', 'hill', 6, { cx: 252, cy: 148, z: 1.9, up: 0, su: 0.3 }],
  ['山下喊声变了', 'hill', 6, { cx: 100, cy: 212, z: 0.86, f: -1 }],
  ['摩西赶紧又把手举起来', 'hill', 6, { cx: 220, cy: 130, z: 1.3, up: 1, f: 0 }],
  ['举起来，就往前', 'hill', 8, { cx: 120, cy: 190, z: 0.7, osc: 1 }],
  ['约书亚在灰尘里抬头看了一眼', 'battle', 7, { cx: 210, cy: 128, z: 1.05, look: 1 }],
  ['杖在抖，一点一点往下斜', 'hill2', 5, { cx: 244, cy: 112, z: 2.1, up: 0.72 }],
  ['离天黑还早', 'hill2', 5, { cx: 170, cy: 100, z: 0.8, up: 0.5 }],
  ['搬来一块石头，放在他下面', 'hill2', 7, { cx: 290, cy: 156, z: 1.45, up: 0, stone: 1, shake: 0 }],
  ['这一块，是给他坐的', 'hill2', 5, { cx: 262, cy: 172, z: 2.3, sit: 1 }],
  ['一人托住他一只手', 'hill2', 6, { cx: 255, cy: 142, z: 1.75, up: 1, hold: 1, su: 0.55 }],
  ['三个人的影子越拖越长', 'hill2', 7, { cx: 170, cy: 160, z: 0.72, f: 1, su: 0.86 }],
  ['他的手就稳住了，直到日落', 'hill2', 7, { cx: 236, cy: 120, z: 1.35, su: 1 }],
  ['约书亚用刀击败了亚玛力', 'battle', 7, { cx: 190, cy: 136, z: 0.85, dusk: 1, win: 1 }],
  ['他的手指还弯着', 'hill3', 7, { cx: 238, cy: 162, z: 2.8, up: 0 }],
  ['把这事写在书卷上作纪念', 'lone3', 6, { cx: 200, cy: 128, z: 1.1, beam: 1 }],
  ['灯下，摩西一行一行地写', 'lamp', 8, { cx: 200, cy: 164, z: 1.5, read: 1 }],
  ['从天下完全抹掉', 'trace', 8, { cx: 220, cy: 160, z: 1.2, gone: 1 }],
  ['摩西垒起一座石头的坛', 'altar', 7, { cx: 216, cy: 164, z: 1.6, put: 1 }],
  ['这座坛上没有约书亚的名字', 'altar', 6, { cx: 215, cy: 128, z: 0.78 }],
  ['有一只手举向耶和华的宝座', 'altar', 6, { cx: 180, cy: 118, z: 1.4, hand: 1 }],
  ['胳膊还在疼', 'altar', 5, { cx: 160, cy: 156, z: 2.4, hand: 0.3 }],
  ['那里有一个赶骆驼的老人', 'midian', 8, { cx: 205, cy: 156, z: 1.25, load: 0 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];

const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, tent, rock, camel, donkey, jar, oil, soldier, dust, palm, bush } = S, { g } = K;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const skies = (a, b, t, v, now, o = {}, o2 = o) => { sky(a, v, now, o); if (t > 0.01) fade(t, () => sky(b, v, now, o2)); };
  const rod = (x, y, h, rot = 0, up = 0.5) => put(x, y, 1, () => { limb([[0, h * (1 - up)], [0, -h * up]], '#7a4c2c', 3.6); limb([[0, h * (1 - up)], [0, -h * up]], '#a8713f', 1.4); oval(0, -h * up, 3.2, 3.6, '#7a4c2c'); }, rot);
  const stone = (x, y, k = 1) => put(x, y, k, () => { poly([[-6, 3], [-5, -4], [1, -6], [6, -2], [5, 4]], '#7a6a60'); poly([[-5, -4], [1, -6], [3, -2], [-3, 0]], '#9a897c'); });
  const blade = (x, y, h, rot = 0) => put(x, y, 1, () => { poly([[-2.4, -4], [-2.6, -h * 0.8], [0, -h], [2.6, -h * 0.8], [2.4, -4]], '#dcd2ba'); limb([[0, -6], [0, -h * 0.8]], '#b3a68a', 1); limb([[-6, -4], [6, -4]], '#8a5a34', 3); limb([[0, -3], [0, 6]], '#5a3a2a', 3.4); }, rot);
  /** 人群里的一个：长袍加头巾，简单几笔。arm 1 = 手里举着石头 */
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 7], q = FACE[i % 5]; put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const hy = lerp(-44, -70, arm); limb([[6, -74], [15, lerp(-58, -62, arm)], [22, hy]], c, 7); oval(23, hy, 4, 4, q); stone(26, hy - 4, 1.1); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const crack = (y) => { for (let n = 0; n < 18; n++) { const x = -360 + n * 62, t = y + 12 + RN[n] * 54; limb([[x, t], [x + 10, t + 5], [x + 22, t + 2], [x + 34, t + 8]], 'rgba(96,58,38,.4)', 1.8); limb([[x + 22, t + 2], [x + 26, t - 6]], 'rgba(96,58,38,.4)', 1.4); } };
  const skin = (x, y, k, rot, full = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -12); g.quadraticCurveTo(-15 - full * 4, 0, -8, 14); g.quadraticCurveTo(0, 18, 8, 14); g.quadraticCurveTo(15 + full * 4, 0, 3, -12); g.closePath(); g.fillStyle = '#7d5236'; g.fill(); limb([[-4, -12], [4, -12]], '#e0b060', 3); limb([[-6, 2], [1, 8]], '#5f3c26', 1.6); }, rot);
  /** 营地：后面几排帐棚 */
  const tents = (y, lit = 0) => { for (let n = 0; n < 9; n++) tent(-420 + n * 150 + RN[n] * 40, y - 10, 0.42, lit, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); for (let n = 0; n < 6; n++) tent(-360 + n * 230 + RN[n + 9] * 30, y + 4, 0.72, lit, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); };

  /** 山顶：右边是山，左边底下是打仗的平地。front：战线推到哪（1 以色列人往前） */
  const TOP = 200, MX = 255;
  const hill = ({ now, p }) => {
    const v = cam(p, now), su = p.su, wave = 0.5 + 0.5 * Math.sin(now * 1.5), up = p.osc > 0.01 ? lerp(p.up, ramp(wave, 0.2, 0.8), p.osc) : p.up, f = p.osc > 0.01 ? lerp(p.f, lerp(-1, 1, 0.5 + 0.5 * Math.sin(now * 1.5 - 0.7)), p.osc) : p.f;
    const sx = lerp(420, 85, su), sy = 178 - Math.sin(cl(su, 0, 1) * Math.PI) * 190, late = ramp(su, 0.6, 1), noon = ramp(su, 0.05, 0.3);
    const o = { sun: null, hills: ['#a58a8a', '#8d7070'], y: 262 };
    skies('dawn', 'noon', noon, v, now, o); if (late > 0.01) fade(late, () => sky('dusk', v, now, { ...o, hills: ['#6f4c70', '#573c5c'] }));
    lens(v, 0.14, () => { glow(sx, sy, 130, 0.7, late > 0.5 ? '255,180,110' : '255,236,180'); oval(sx, sy, 15, 15, late > 0.5 ? '#ffd08a' : '#fff1c4'); });
    lens(v, 1, () => {
      flat(296, mix('#d5b080', '#8d5a4e', late)); for (let n = 0; n < 26; n++) limb([[-700 + n * 60, 306 + RN[n] * 70], [-680 + n * 60, 306 + RN[n] * 70]], 'rgba(110,70,50,.25)', 2);
      // 平地上的两边
      const fx = -90 - f * 52;
      for (let r = 0; r < 4; r++) for (let n = 0; n < 13; n++) { const y = 304 + r * 11, j = Math.sin(now * 5 + n * 2 + r) * 1.4, i = r * 13 + n; soldier(fx + 8 + n * 12 + RN[i] * 6 + j, y, 0.92, i % 3 ? '#e6dcc0' : '#8fa86a', '#a0653f'); soldier(fx - 14 - n * 12 - RN[i + 60] * 6 - j, y, 0.92, i % 3 ? '#4a3a4f' : '#7a2f3a', '#6b4030'); }
      for (let n = 0; n < 12; n++) { const u = fr(now * 0.22 + n / 12); oval(fx + (RN[n] - 0.5) * 80, 338 - u * 44, 14 + u * 22, 6 + u * 9, `rgba(240,214,170,${0.34 * Math.sin(Math.PI * u)})`); }
      // 山
      const hc = mix('#b98f68', '#74485a', late), hd = mix('#a07652', '#5e3a4e', late);
      poly([[20, 420], [70, 352], [112, 300], [136, 246], [160, 212], [186, TOP], [336, TOP], [372, 214], [430, 262], [520, 318], [700, 420]], hc);
      poly([[286, TOP], [336, TOP], [372, 214], [430, 262], [520, 318], [700, 420], [420, 420], [330, 300], [300, 240]], hd); for (const [x, y, w] of [[150, 252, 40], [130, 300, 60], [206, 236, 44], [236, 282, 60], [180, 330, 70]]) limb([[x, y], [x + w * 0.4, y + 5], [x + w, y + 2]], hd, 3); bush(352, 208, 0.5, '#7f8a5a'); bush(172, 210, 0.42, '#7f8a5a');
      // 日落时往右拖的影子
      const sh = 20 + late * 90; const shade = (x) => poly([[x - 6, TOP], [x + 6, TOP], [Math.min(334, x + sh + 8), TOP + 7], [Math.min(330, x + sh), TOP + 9]], `rgba(60,30,50,${0.16 + 0.2 * late})`);
      const st = p.stone, carry = st < 0.98, sX = lerp(420, MX + 2, ramp(st, 0, 0.9)), pX = lerp(p.hold, 0, 0), aHold = p.hold;
      const aX = st <= 0.01 ? 196 : carry ? sX - 34 : 205, hX = st <= 0.01 ? 312 : carry ? sX + 34 : 299; void pX;
      for (const x of [aX, MX, hX]) shade(x);
      const big = (x, y) => { poly([[x - 22, y], [x - 20, y - 18], [x - 10, y - 25], [x + 12, y - 24], [x + 21, y - 14], [x + 22, y]], '#8c7a6a'); poly([[x - 20, y - 18], [x - 10, y - 25], [x + 12, y - 24], [x + 4, y - 18]], '#a8947f'); };
      if (st > 0.01 && !carry) big(MX + 2, TOP);
      // 摩西
      const sit = p.sit, jit = p.shake * Math.sin(now * 23) * 1.3, hy = lerp(lerp(-44, -116, up), lerp(-34, -92, up), sit) + jit, hx = lerp(lerp(15, 20, up), 22, sit), bx = lerp(lerp(-6, -18, up), lerp(16, -26, up), sit), by = lerp(lerp(-40, -112, up), lerp(-32, -92, up), sit) - jit;
      const lead = p.stone > 0.01 && carry; const mxx = lead ? MX - 6 : MX;
      rod(mxx - hx, TOP + hy, 98, (1 - up) * p.shake * -0.5 + jit * 0.03, lerp(lerp(0.55, 0.72, sit), 0.62, up)); person('mosesold', mxx, TOP, { face: -1, sit, seat: 23, nod: lerp(0.16, -0.14, up) + p.shake * 0.12, lean: p.shake * 0.05, h1: [hx, hy], h2: [bx, by], breath: Math.sin(now * 1.7) * 0.8 });
      const lift = (o) => (aHold > 0.02 ? { h1: [lerp(8, o === 'a' ? 24 : 18, aHold), lerp(-42, hy + 3, aHold)], h2: [lerp(-4, 13, aHold), lerp(-40, Math.min(-52, hy + 9), aHold)] } : o);
      const point = p.f < -0.3 && !p.osc && st <= 0.01;
      person('aaron', aX, TOP, { face: point ? -1 : 1, step: carry && st > 0.01 ? gait('a', aX) : null, lean: lead ? 0.35 : 0, nod: aHold * -0.08, ...(lead ? { h1: [24, -22], h2: [20, -20] } : (aHold > 0.02 ? lift('a') : point ? { h1: [34, -58] } : {})) });
      person('hur', hX, TOP, { face: -1, step: carry && st > 0.01 ? gait('h', hX) : null, lean: lead ? 0.35 : 0, nod: aHold * -0.08, ...(lead ? { h1: [24, -22], h2: [20, -20] } : lift({})) });
      if (lead) big(sX, TOP - 10);
    });
  };

  const lone = ({ now, p }) => {
    const v = cam(p, now); skies('dusk', 'night', p.night, v, now, { hills: ['#5f3f66', '#472f52'] });
    lens(v, 0.6, () => { flat(206, mix('#7a4d4e', '#33284a', p.night)); for (let n = 0; n < 8; n++) tent(-330 + n * 52, 210 + (n % 2) * 5, 0.26, 0.8, '#3f2f3c', '#30242f'); });
    lens(v, 1, () => { flat(228, mix('#a06a50', '#3f3350', p.night)); grit(228); rock(300, 234, 1.5, '#7d5f58', '#624a48'); rock(90, 236, 0.8, '#7d5f58', '#624a48'); above(205, 214, p.beam, now);
      const c = p.cry; person('mosesold', 200, 236, { face: 1, nod: lerp(0.1, -0.35, Math.max(c, p.beam * 0.3)), h1: [lerp(15, 26, c), lerp(-46, -108, c)], h2: [lerp(-6, 6, c), lerp(-40, -112, c)], breath: Math.sin(now * 2) * 0.7 }); if (c < 0.7) rod(216, 190, 96, 0, 0.52); else { limb([[226, 236], [262, 231]], '#7a4c2c', 3.6); } });
  };

  /** 摩西的帐棚门口，左边围满了人 */
  const front = ({ now, p }) => {
    const v = cam(p, now), G = p.gather; sky('dusk', v, now, { hills: ['#7a5070', '#613f5c'] });
    lens(v, 0.7, () => { flat(208, '#9a6450'); tents(212); });
    lens(v, 1, () => {
      flat(230, '#b57a56'); grit(230); tent(408, 236, 1.75, 0.3, '#5d4650', '#473640');
      const off = (1 - G) * 330; for (let n = 0; n < 12; n++) { const x = -190 + n * 29 + RN[n] * 9 - off; folk(x, 226 + (n % 2) * 4, 0.92, n + 2, { arm: n % 3 === 1 ? p.pick * 0.9 : 0 }); }
      if (!p.gone) { const x = p.mx; person('mosesold', x, 238, { face: -1, step: gait('m', x), h1: [22, -56], h2: [15, -47] }); rod(x - 22, 182, 98, 0, 0.44);
        person('father', 214 - off, 238, { h1: [23, -48], h2: [30, -60 + Math.sin(now * 2.6) * 3], lean: 0.06 }); person('child', 240 - off, 240, { k: 0.62, nod: -0.1 }); person('woman', 162 - off, 239, { nod: 0.06, h1: [18, -50] }); }
      else { person('father', 176, 238, { h1: [25, -62], h2: [12, -44] }); stone(203, 173, 1.2); person('man2', 126, 239, { h1: [25, -70] }); stone(153, 165, 1.3); person('brother', 76, 238, { h1: [24, -54] }); stone(102, 181, 1.3); }
      // 后面弯腰捡石头的人
      if (!p.gone) { const q = Math.sin(Math.PI * cl(p.pick)), r = cl(p.pick), x = -34 - off, low = ramp(r, 0, 0.45) * (1 - ramp(r, 0.6, 1)); person('brother2', x, 242, { lean: low * 1.25, sit: low * 0.32, seat: 36, nod: low * 0.2, h1: [lerp(lerp(8, 30, low), 24, ramp(r, 0.6, 1)), lerp(lerp(-42, -3, low), -66, ramp(r, 0.6, 1))] }); if (r < 0.5) stone(x + 30, 240, 1.4); else stone(x + lerp(30, 27, ramp(r, 0.6, 1)), 242 + lerp(-4, -71, ramp(r, 0.6, 1)), 1.4); person('man', x - 58, 243, { nod: q * 0.1 }); person('elder', x + 62, 240, {}); }
    });
  };

  return {
    camp({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 30, 15], hills: ['#c4a088', '#ad8468'] });
      lens(v, 0.6, () => { flat(206, '#d3a878'); tents(212); });
      lens(v, 1, () => {
        flat(228, '#dcb482'); crack(228); tent(350, 236, 1.2, 0, '#5d4650', '#473640');
        person('woman2', 262, 238, { sit: 1, seat: 12, nod: 0.35, face: -1 }); person('child', 196, 240, { k: 0.72, nod: -0.25, h1: [19, -74], h2: [13, -70] }); skin(211, 181 + Math.sin(now * 5) * (s < 2.4 ? 2 : 0), 0.85, Math.PI);
        const t = (s - 1.6) / 0.7; if (t > 0 && t < 1) oval(211, 194 + t * t * 44, 2, 3, '#6fb4d0'); if (t >= 1) oval(211, 240, cl(1.4 - (s - 2.3) * 0.5) * 9, cl(1.4 - (s - 2.3) * 0.5) * 2.6, '#9a6c48'); jar(232, 242, 0.7);
        const d = p.dig * Math.sin(now * 4); person('man', 40, 240, { sit: 0.62, seat: 20, lean: 0.95, nod: 0.2, h1: [36, 6 + d * 4], h2: [30, 2 - d * 4] }); oval(80, 243, 17, 5, '#8a5a3a'); poly([[92, 244], [104, 230], [120, 228], [134, 244]], '#c99a68'); for (let n = 0; n < 5; n++) { const u = fr(now * 0.8 + n / 5); oval(80 + u * 34, 238 - Math.sin(Math.PI * u) * 18, 1.6, 1.6, `rgba(170,120,80,${p.dig})`); }
        donkey(-30, 240, 1, now, { face: -1 }); person('elder', -94, 238, { sit: 1, seat: 12 }); person('woman', 470, 238, { face: -1 });
      });
    },
    tent: front, tent2: front, lone, lone2: lone, lone3: lone,
    /** 从前在尼罗河边：杖打下去，水变了颜色 */
    nile({ now, p }) {
      const v = cam(p, now), r = p.red; sky('day', v, now, { hills: ['#d8bd8c', '#c9a774'] });
      lens(v, 1, () => { flat(206, '#c9a870'); for (const [x, k] of [[-120, 1.1], [330, 1.2], [440, 0.9], [-230, 0.9]]) palm(x, 210, k, now); flat(236, mix('#3f86a8', '#8c2f35', r)); for (let n = 0; n < 26; n++) { const x = -420 + n * 46 + Math.sin(now + n) * 6, y = 248 + (n * 17) % 70; limb([[x, y], [x + 24, y]], mix('#7fb8cc', '#b85a55', ramp(r, 0, 0.8)), 2); }
        for (let n = 0; n < 4; n++) { const u = fr(now * 0.4 + n / 4); g.beginPath(); g.ellipse(196, 256, 10 + u * 90, 3 + u * 16, 0, 0, 6.283); g.strokeStyle = `rgba(240,200,180,${0.5 * (1 - u)})`; g.lineWidth = 2; g.stroke(); }
        poly([[-900, 206], [130, 206], [168, 226], [176, 240], [-900, 240]], '#d3b37c'); person('aaron', 84, 232, {}); person('mosesold', 134, 234, { lean: 0.25, h1: [32, -52], h2: [22, -46] }); rod(174, 214, 98, 0.62 + Math.PI, 0.5); person('egyptman' in FOLK ? 'egyptman' : 'servant', 292, 226, { face: -1, lean: -0.12, h1: [18, -58] }); jar(262, 238, 0.8); person('egyptwoman', 336, 224, { face: -1, h1: [14, -62] }); poly([[230, 226], [900, 206], [900, 240], [240, 240]], '#d3b37c'); });
    },
    /** 穿过人群 */
    path({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b8957e', '#a07a62'] }); lens(v, 0.7, () => { flat(206, '#cfa474'); tents(210); });
      lens(v, 1, () => { flat(224, '#dcb482'); grit(224); for (let n = 0; n < 17; n++) { const x = -140 + n * 38 + RN[n + 3] * 10, near = cl(1 - Math.abs(x - p.mx) / 90); folk(x, 222 - near * 3, 0.9, n + 1, { face: x < p.mx ? 1 : -1, arm: n % 3 === 0 ? 0.35 : 0 }); }
        const x = p.mx, st = gait('w', x); ['elder', 'hur', 'aaron'].forEach((w, i) => person(w, x - 62 - (2 - i) * 40, 244, { step: st === null ? null : st + i * 1.3 })); person('mosesold', x, 246, { k: 1.06, step: st, h1: [24, -56] }); rod(x + 26, 187, 106, 0, 0.44); });
      lens(v, 1.25, () => { for (let n = 0; n < 7; n++) { const x = -160 + n * 110 + RN[n + 20] * 24; folk(x, 372, 1.25, n + 4, { face: x < p.mx ? 1 : -1 }); } });
    },
    rock({ now, p }) {
      const v = cam(p, now), w = p.water; skies('noon', 'dusk', p.dusk, v, now, { hills: ['#b8907c', '#a07460'] }); const D = p.dusk;
      lens(v, 1, () => {
        flat(228, mix('#dcb482', '#9a6652', D)); grit(228);
        poly([[212, 250], [220, 190], [214, 150], [236, 104], [252, 62], [290, 34], [340, 26], [392, 52], [430, 98], [470, 130], [500, 190], [540, 250]], mix('#a68068', '#77505a', D)); poly([[330, 250], [344, 170], [330, 110], [352, 60], [340, 26], [392, 52], [430, 98], [470, 130], [500, 190], [540, 250]], mix('#8c6852', '#5f3f4e', D)); poly([[236, 104], [252, 62], [290, 34], [306, 40], [276, 72], [258, 112]], mix('#c09a7c', '#94656a', D)); for (const q of [[[250, 120], [262, 150], [256, 186]], [[300, 80], [292, 130], [304, 180]], [[390, 100], [402, 150], [396, 210]]]) limb(q, 'rgba(80,48,40,.3)', 2.4);
        if (p.beam > 0.01) above(300, 60, p.beam, now);
        // 裂开、出水
        if (w > 0.01) { const a = ramp(w, 0, 0.25), b = ramp(w, 0.25, 0.8); limb([[230, 176], [233, 190], [229, 204], [234, 220], [231, 236]].slice(0, 2 + Math.round(a * 3)), '#4a3230', 2 + 7 * b); if (b > 0.01) { g.beginPath(); g.moveTo(236, 172); g.quadraticCurveTo(224 - 22 * b, 178, 214 - 30 * b, 244); g.lineTo(238, 250); g.closePath(); g.fillStyle = '#6fb8d4'; g.fill(); for (let n = 0; n < 4; n++) limb([[233, 178 + n * 2], [222 - 14 * b + n * 3, 196], [204 - 18 * b + n * 7, 242]], '#d9f1f6', 1.8); oval(140, 252, 40 + 170 * b, 5 + 13 * b, '#5ba6c6'); oval(140, 250, 34 + 150 * b, 3 + 9 * b, '#8ccbe0'); for (let n = 0; n < 16; n++) { const u = fr(now * 1.1 + RN[n]); oval(214 - 26 * b - u * 40 * RN[n + 30], 240 - Math.sin(Math.PI * u) * (12 + RN[n + 60] * 26), 2, 2.4, `rgba(226,246,250,${b})`); } for (let n = 0; n < 7; n++) { const u = fr(now * 0.35 + n / 7); limb([[200 - u * 200, 252 + (n % 3) * 4], [186 - u * 200, 252 + (n % 3) * 4]], `rgba(240,252,255,${0.7 * b * Math.sin(Math.PI * u)})`, 1.8); } } }
        // 长老和人群
        const dr = p.drink; for (let n = 0; n < 7; n++) folk(-250 + n * 40, 226, 0.88, n, {}); if (dr < 0.5) { person('elder', 74 - dr * 60, 234, {}); person('hur', 34 - dr * 60, 236, {}); }
        const x = p.mx + dr * 14, rs = p.raise, hh = rs > 0 ? [lerp(24, 18, rs), lerp(-54, -104, rs)] : [24, -54];
        const swing = w > 0.01 ? 1.15 * (1 - ramp(w, 0.3, 0.8)) : 0; person('mosesold', x, 240, { step: gait('r', x), lean: swing * 0.18 - rs * 0.1, h1: p.touch > 0.3 ? [lerp(24, 36, p.touch), lerp(-54, -76, p.touch)] : hh, h2: rs > 0.1 ? [lerp(-4, 14, rs), lerp(-40, -98, rs)] : p.touch > 0.3 ? [-10, -46] : null, nod: p.beam * -0.2 + dr * 0.15 });
        if (p.touch > 0.3) rod(x - 11, 194, 98, 0, 0.5); else rod(x + hh[0], 240 + hh[1], 98, rs * -0.7 + swing, lerp(0.46, 0.7, rs + swing * 0.4));
        if (dr > 0.02) fade(ramp(dr, 0, 0.3), () => { person('child', 152, 252, { k: 0.66, face: -1, nod: -0.25, h1: [12, -88 + Math.sin(now * 3) * 3], h2: [2, -88 + Math.sin(now * 3) * 3] }); for (let n = 0; n < 9; n++) { const u = fr(now * 1.3 + n / 9); oval(147 + (n - 4) * 2.6 * (0.6 + u), 190 + u * 42, 1.6, 2.6, `rgba(214,240,248,${1 - u * 0.5})`); } for (const [q, a, k] of [['father', 76, 1], ['woman', 20, 1]]) person(q, a, 250, { k, sit: 0.75, seat: 17, lean: 1.2 + Math.sin(now * 1.5 + a) * 0.05, nod: 0.5, h1: [36, -1], h2: [30, 0] }); donkey(-48, 252, 1, now); person('man2', -100, 250, { lean: 0.1, h1: [20, -62], h2: [16, -60] }); jar(52, 262, 0.7); for (const [a, b] of [[104, 262], [146, 268], [10, 266], [-24, 262], [66, 272]]) stone(a, b, 1.2); });
      });
    },
    /** 山口：前面是歇着的人，远处的灰越来越近 */
    pass({ now, p }) {
      const v = cam(p, now), r = p.ride; sky('day', v, now, { hills: null }); lens(v, 0.35, () => { ridge(196, 26, '#b39080'); });
      lens(v, 0.6, () => { poly([[-1500, 300], [-1500, 90], [-300, 110], [40, 100], [180, 150], [262, 208], [262, 300]], '#a0765e'); poly([[1900, 300], [1900, 80], [640, 100], [500, 120], [420, 160], [372, 208], [372, 300]], '#8f6652'); flat(206, '#d6aa78'); });
      lens(v, 1, () => {
        flat(222, '#dcb482'); grit(222); const base = lerp(420, 330, r), k = lerp(0.3, 0.86, r), y = lerp(214, 236, r);
        for (let n = 0; n < 16; n++) { const u = fr(now * 0.2 + n / 16), a = 0.55 * Math.sin(Math.PI * u); oval(base + (RN[n] - 0.3) * 300 * (0.5 + r), y - 8 - u * 90 * (0.4 + r), 26 + u * 46, 14 + u * 26, `rgba(236,206,160,${a})`); }
        for (let n = 0; n < 5; n++) { const x = base + 6 + n * 104 * k, yy = y - (n % 2) * 9 * k, bob = Math.sin(now * 6 + n) * 2 * k; camel(x, yy, k, now + n, { face: -1, go: 1, c: n % 2 ? '#b98a56' : '#c99a62' }); person('raider', x + 3 * k, yy - 78 * k + bob, { k: k * 0.8, face: -1, sit: 1, seat: 6, legs: 'cross', lean: 0.15, h1: [22, -44] }); limb([[x - 15 * k, yy - 74 * k + bob], [x - 38 * k, yy - 164 * k + bob]], '#c9975a', 2.6 * k); poly([[x - 38 * k - 4 * k, yy - 162 * k + bob], [x - 41 * k, yy - 178 * k + bob], [x - 34 * k, yy - 164 * k + bob]], '#dcd2ba'); }
        oval(20, 262, 190, 13, '#5ba6c6'); oval(20, 260, 170, 9, '#8ccbe0'); person('woman2', 96, 246, { sit: 1, seat: 11, h1: [24, -30] }); person('child', 132, 248, { k: 0.66, h1: [24, -70] }); person('man', 176, 246, { lean: -0.08, h1: [20, -90] }); person('brother', 30, 246, { sit: 1, seat: 11, legs: 'cross' });
      });
      lens(v, 1, () => { if (r > 0.6) dust(262, now, 0.18); });
    },
    muster({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 150, 14], hills: ['#8a5670', '#6d4560'] });
      lens(v, 0.55, () => poly([[180, 260], [250, 180], [300, 110], [330, 92], [380, 92], [420, 120], [500, 200], [580, 260]], '#5f3f58'));
      lens(v, 1, () => { flat(228, '#a86e54'); grit(228); tent(-90, 234, 1.2, 0.4); for (let n = 0; n < 6; n++) folk(136 + n * 20, 224, 0.8, n + 1, {});
        const w = Math.sin(now * 1.8); person('recruit', 34, 240, { lean: 0.18, h1: [30, -36 + w * 4], h2: [24, -34 + w * 4], nod: 0.2 }); blade(65, 204 + w * 4, 46, 1.75 + w * 0.12); person('recruit2', 100, 240, { face: -1, h1: [22, -66], h2: [16, -60], nod: 0.1 }); blade(77, 172, 46, -0.5 + w * 0.08);
        person('joshua', 268, 240, { h1: [16, -45], nod: p.tell * -0.05 }); blade(284, 196, 50, 2.7); person('mosesold', 338, 240, { face: -1, h1: [22, -56], h2: [lerp(4, -34, p.tell), lerp(-42, -78, p.tell)], nod: -0.04 }); rod(316, 184, 98, 0, 0.45); });
    },
    climb({ now, p }) {
      const v = cam(p, now), t = p.t; sky('dawn', v, now, { sun: [60, 140, 14], hills: ['#a5798a', '#8a6276'] });
      lens(v, 1, () => { flat(236, '#c99a72'); for (let r = 0; r < 3; r++) for (let n = 0; n < 12; n++) soldier(150 - n * 15 - t * 170 + RN[n + r * 12] * 4, 246 + r * 12 + Math.abs(Math.sin(now * 5 + n)) * -1.5, 1.15, n % 3 ? '#e6dcc0' : '#8fa86a', '#a0653f'); person('joshua', 176 - t * 170, 262, { k: 0.62, face: -1, step: now * 6, h1: [26, -62] }); blade(160 - t * 170, 221, 32, -0.3);
        poly([[150, 300], [214, 236], [262, 190], [310, 130], [350, 78], [386, 60], [470, 60], [520, 96], [600, 180], [720, 300]], '#a87a62'); poly([[420, 300], [440, 180], [430, 100], [470, 60], [520, 96], [600, 180], [720, 300]], '#8d6254');
        const P = [[190, 260], [262, 190], [310, 130], [350, 78], [386, 60]], on = (u) => { const q = cl(u) * 4, i = Math.min(3, Math.floor(q)), k = q - i; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; };
        [['hur', -0.2], ['aaron', -0.1], ['mosesold', 0]].forEach(([w, o], i) => { const [x, y] = on(0.3 + t * 0.42 + o); person(w, x, y + 3, { k: 0.52, lean: 0.22, step: now * 4 + i, h1: [26, -56] }); if (w === 'mosesold') rod(x + 14, y - 26, 54, 0.05, 0.5); }); });
    },
    hill, hill2: hill, hill3: hill,
    /** 平地上：约书亚抬头看山顶 */
    battle({ now, p }) {
      const v = cam(p, now), D = p.dusk, w = p.win; skies('noon', 'dusk', D, v, now, { hills: ['#b8907c', '#a07460'] }, { sun: [60, 160, 15], hills: ['#6f4c70', '#573c5c'] });
      lens(v, 0.62, () => { poly([[190, 240], [252, 150], [282, 104], [300, 92], [352, 92], [380, 116], [470, 240]], mix('#a87e68', '#5f3f58', D)); for (const [x, c] of [[312, '#e6e0cf'], [326, '#a8543a'], [340, '#5f6f9a']]) { box(x - 3, 78, 6, 15, c, 2); oval(x, 75, 2.8, 3, '#8a563a'); } limb([[323, 80], [320, 70]], '#a8543a', 2); limb([[329, 80], [332, 70]], '#a8543a', 2); limb([[320, 74], [320, 52]], '#5a3620', 1.8); glow(322, 64, 26, 0.5 * (p.look + w)); });
      lens(v, 1, () => { flat(222, mix('#d5a878', '#8d5a4e', D)); grit(222); for (let r = 0; r < 2; r++) for (let n = 0; n < 12; n++) { const i = r * 12 + n, j = w > 0.5 ? 0 : Math.sin(now * 6 + i) * 2.5; soldier(40 + n * 26 + j + RN[i] * 8, 226 + r * 9, 1.8, i % 3 ? '#e6dcc0' : '#8fa86a', '#a0653f'); if (w < 0.98) { soldier(8 - n * 26 - j - w * 520, 226 + r * 9, 1.8, i % 3 ? '#4a3a4f' : '#7a2f3a', '#6b4030'); } }
        if (w > 0.3) fade(ramp(w, 0.3, 1), () => { for (const [x, y, a] of [[-60, 246, 0.2], [-10, 262, -0.3], [40, 256, 0.1], [310, 262, 0.25]]) put(x, y, 1, () => { limb([[-30, 0], [28, 0]], '#8a5a34', 2.6); poly([[28, -4], [42, 0], [28, 4]], '#dcd2ba'); }, a); oval(100, 264, 22, 7, '#7a2f3a'); oval(100, 262, 17, 5, '#a8543a'); });
        person('joshua', 170, 250, { k: 1.12, nod: lerp(0, -0.35, p.look) + w * 0.12, lean: p.look * -0.06, h1: w > 0.5 ? [13, -42] : [24, -62 + Math.sin(now * 2) * 2], h2: p.look > 0.3 ? [4, -48] : null }); if (w > 0.5) blade(185, 203, 50, 2.9); else blade(197, 180, 56, 0.35);
        const a = 1 - w * 0.8; for (let n = 0; n < 13; n++) { const u = fr(now * 0.16 + n / 13); oval(-160 + RN[n] * 640 + u * 40, 262 - u * 62, 50 + u * 40, 11 + u * 14, `rgba(240,212,168,${0.38 * a * Math.sin(Math.PI * u)})`); } });
    },
    lamp({ s, now, p }) {
      const v = cam(p, now); g.fillStyle = '#2a1c26'; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 1, () => { poly([[-900, 700], [-900, 40], [-160, 60], [90, -30], [310, -36], [560, 60], [1300, 40], [1300, 700]], '#4a3340'); for (let n = 0; n < 9; n++) limb([[200 + (n - 4) * 20, -40], [200 + (n - 4) * 110, 230]], 'rgba(120,82,70,.35)', 3); flat(226, '#3a2630'); poly([[20, 232], [380, 232], [430, 270], [-30, 270]], '#7a3a3c'); limb([[24, 238], [376, 238]], '#e0b060', 2); glow(200, 180, 190, 0.75, '255,196,110'); glow(206, 196, 60, 0.5);
        box(176, 214, 50, 26, '#6b4530', 3); oil(202, 214, 1.1, now); const k = ramp(s, 3, 4.2); person('mosesold', 116, 240, { sit: 1, seat: 12, legs: 'cross', nod: 0.3 - k * 0.1, lean: 0.12, h1: [lerp(27 + Math.sin(now * 5) * 2, 33, k), lerp(-31, -42, k)], h2: [21, lerp(-29, -40, k)], breath: Math.sin(now * 2) * 0.6 });
        put(144, lerp(212, 201, k), 1, () => { poly([[-15, 4], [14, -4], [18, 5], [-11, 13]], '#f0e2bd'); limb([[-15, 4], [-11, 13]], '#8a5a34', 3); limb([[14, -4], [18, 5]], '#8a5a34', 3); for (let n = 0; n < 3; n++) limb([[-9 + n * 1.2, 5 + n * 2.6], [-9 + n * 1.2 + 21 * cl(s * 0.7 - n * 0.7), 5 + n * 2.6 - 5.4 * cl(s * 0.7 - n * 0.7)]], '#6b4530', 0.9); }); if (k < 0.5) limb([[143, 209], [150, 196]], '#c9975a', 1.8);
        person('joshua', 288, 240, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.12, h1: [18, -26] }); blade(326, 236, 50, 1.5); });
    },
    /** 骆驼的脚印，风把沙吹过去，一个一个没了 */
    trace({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 15], hills: ['#8a5670', '#6d4560'] });
      lens(v, 1, () => { flat(200, '#b9785a'); poly([[-900, 232], [-200, 206], [100, 222], [420, 200], [1300, 226], [1300, 700], [-900, 700]], '#c98a62'); poly([[-900, 330], [60, 290], [500, 322], [1300, 280], [1300, 700], [-900, 700]], '#b57652');
        for (let n = 0; n < 15; n++) { const t = n / 14, x = lerp(40, 330, t) + Math.sin(t * 5) * 14, y = lerp(286, 212, Math.sqrt(t)), k = lerp(1, 0.25, t), a = 1 - ramp(p.gone * 1.35, t * 0.95, t * 0.95 + 0.35); for (const d of [-1, 1]) { oval(x + d * 9 * k, y + d * 4 * k, 7 * k, 4 * k, `rgba(104,56,44,${0.75 * a})`); } }
        fade(1 - ramp(p.gone, 0.55, 1), () => { limb([[96, 268], [150, 258]], '#7a4c2c', 3.4); poly([[150, 254], [166, 255], [151, 262]], '#dcd2ba'); }); for (let n = 0; n < 26; n++) { const u = fr(now * (0.3 + RN[n] * 0.2) + RN[n + 40]), y = 206 + RN[n + 80] * 90, x = -120 + u * 660; limb([[x, y], [x + 30 + RN[n] * 26, y - 3]], `rgba(250,216,170,${0.55 * Math.sin(Math.PI * u)})`, 2); } });
    },
    altar({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 16], hills: ['#a5798a', '#8a6276'] });
      lens(v, 0.6, () => { flat(210, '#c08a70'); tents(212); });
      lens(v, 1, () => { flat(230, '#cf9f78'); grit(230); glow(236, 170, 90, 0.35, '255,236,190');
        for (const [u, y, w, h, c] of [[-46, -15, 32, 15, '#8c7a6a'], [-12, -16, 30, 16, '#a08c78'], [20, -15, 28, 15, '#8c7a6a'], [-38, -31, 34, 15, '#a08c78'], [-2, -31, 38, 15, '#958270'], [-28, -45, 27, 13, '#a8947f']]) box(240 + u, 240 + y, w, h, c, 5);
        const t = p.put, h = p.hand, fx = lerp(182, 242, ramp(t, 0.2, 0.9)), fy = lerp(186, 195, ramp(t, 0.2, 0.9)) - Math.sin(Math.PI * ramp(t, 0.2, 0.9)) * 14; box(fx - 1, fy, 26, 13, '#b8a48e', 5); const near = ramp(t, 0.95, 1); const mx = 178;
        person('mosesold', mx, 240, { lean: (1 - near) * 0.2 * (0.4 + t), h1: h > 0.02 ? [lerp(12, 18, h), lerp(-42, -118, h)] : [lerp(lerp(8, 36, t), 12, near), lerp(-52, -42, near)], h2: near < 0.9 ? [lerp(4, 32, t), -48] : h > 0.02 && h < 0.5 ? [14, -56] : null, nod: h * -0.3 }); if (h > 0.5) above(212, 118, ramp(h, 0.5, 1) * 0.7, now); rod(134, 192, 98, 0.04, 0.5); limb([[118, 240], [150, 240]], '#8d6254', 4);
        person('joshua', 330, 240, { face: -1 }); person('aaron', 372, 240, { face: -1 }); person('hur', 410, 240, { face: -1 }); for (let n = 0; n < 5; n++) folk(20 - n * 34, 232, 0.85, n + 2, {}); });
    },
    midian({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b59a86', '#9c8068'] });
      lens(v, 1, () => { flat(226, '#d9b884'); grit(226); palm(50, 230, 1.05, now); palm(20, 232, 0.8, now + 1); tent(390, 232, 1.3, 0, '#6b5148', '#523e3c'); S.well(84, 244, 1); bush(470, 236, 1);
        const l = p.load; camel(236, 242, 1.05, now, { load: 0 }); if (l > 0.02) { const y = lerp(210, 163, ramp(l, 0, 0.7)), x = lerp(196, 232, ramp(l, 0, 0.7)); poly([[210, 170], [256, 170], [262, 196], [206, 196]], '#b8433a'); limb([[206, 196], [262, 196]], '#f0c46a', 2.4); box(x - 24, y, 20, 22, '#7a5a3a', 4); limb([[x - 24, y + 8], [x - 4, y + 8]], '#e0b060', 2); }
        const t = ramp(l, 0, 0.7); person('jethro', 166, 244, { lean: 0.12, h1: [lerp(24, 37, t), lerp(-38, -68, t)], h2: [lerp(16, 34, t), lerp(-34, -64, t)] }); person('zipporah', 330, 244, { face: -1, h1: [16, -46] }); person('gershom', 356, 246, { k: 0.72, face: -1 }); person('child', 304, 246, { k: 0.58, face: -1, h1: [22, -72] }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
