// 《士师记》第 6 章，「讲成故事」的写法：一个躲在坑里打麦子的人，被叫作大能的勇士。他怕，也做了；做了，还是怕。
// 耶和华的使者不画人形，只画橡树下的一团光和一根杖。镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加先知、约阿施、米甸人。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  prophet: { ...FOLK.elder, top: '#7f8f9a', cloth: '#7f8f9a', shade: '#62717c', sash: '#c9a26a', wrap: '#e6dcc6', band: '#62717c' },
  joash: { ...FOLK.elder, hair: '#8a8078', beard: '#8a8078', top: '#7f4a3a', cloth: '#7f4a3a', shade: '#61372b', sash: '#d9b060', wrap: '#d9c49a', band: '#61372b' },
  foe: { ...FOLK.man, skin: '#a0653f', hair: '#1d1518', beard: '#1d1518', top: '#7a2f3a', cloth: '#7a2f3a', shade: '#5b2230', sash: '#e0a850', turban: '#c98a3c' },
  foe2: { ...FOLK.man, skin: '#94603d', hair: '#1d1518', beard: '#1d1518', top: '#54446a', cloth: '#54446a', shade: '#403352', sash: '#e0a850', turban: '#a5485a' },
};
const PRESS = { cx: 150, cy: 180, z: 1, gx: 104, out: 0, beat: 1, turn: 1, light: 0, hands: 0, talk: 0, staff: 0, food: 0, wet: 0, fire: 0, altar: 0, bow: 0, up: 0 };
const BAAL = { cx: 200, cy: 150, z: 0.9, pull: 0, fall: 0, dawn: 0, crowd: 0, name: 0 };
const FLOOR = { cx: 210, cy: 150, z: 1, n: 1, d: 0, gx: 150, wool: 1, dew: 0, bowl: 0, carry: 0, sit: 0, bend: 0, men: 0, turn: 1 };
const DOOR = { cx: 270, cy: 150, z: 0.9, jx: 78, crowd: 0, hold: 0, quiet: 0 };
const START = {
  valley: { cx: 200, cy: 140, z: 1, come: 0, bare: 0 }, raid: { cx: 260, cy: 140, z: 0.9 }, camp: { cx: 200, cy: 150, z: 0.9 },
  empty: { cx: 200, cy: 130, z: 1.3, come: 0, bare: 1 },
  cave: { cx: 160, cy: 150, z: 1, px: 460, talk: 0, kneel: 0 }, caveT: { cx: 220, cy: 150, z: 1.2, px: 292, talk: 1, kneel: 0 }, exodus: { cx: 160, cy: 130, z: 0.9 },
  press: PRESS, rock: { ...PRESS, gx: 246, out: 1, beat: 0, light: 1, cx: 290, z: 1.2 }, rockB: { ...PRESS, gx: 210, out: 1, beat: 0, light: 1, cx: 290, z: 1.1 }, rockC: { ...PRESS, gx: 232, out: 1, beat: 0, cx: 260, z: 1.3 },
  bake: { cx: 200, cy: 150, z: 1.1, sack: 0 }, stall: { cx: 200, cy: 150, z: 1.1 },
  baal: BAAL, baalD: { ...BAAL, fall: 1, dawn: 1, crowd: 1 }, baalN: { ...BAAL, fall: 1, dawn: 1, name: 1 }, hill: { cx: 200, cy: 150, z: 1.2, d: 0 },
  door: DOOR, horn: { cx: 220, cy: 140, z: 0.8, near: 0, men: 0, light: 0, blow: 0, n: 0 },
  floor: FLOOR, floor2: { ...FLOOR, n: 0, d: 1, gx: 120, dew: 0 }, floor3: { ...FLOOR, sit: 1, gx: 40 }, floor4: { ...FLOOR, n: 0, d: 1, gx: 96, dew: 1 }, wring: { cx: 200, cy: 140, z: 0.9, fill: 0 },
};
export const BEATS = chain(START, [
  ['田里的人直起腰来', 'valley', 7, { cx: 250, cy: 136, z: 1.25, come: 1 }],
  ['是米甸人，住在旷野里的', 'raid', 7, { cx: 150, cy: 138, z: 1.05 }],
  ['他们在田边搭起帐篷', 'camp', 8, { cx: 240, cy: 160, z: 1.2 }],
  ['一年这样，两年这样', 'empty', 7, { cx: 200, cy: 120, z: 0.8 }],
  ['人们搬到山里去住', 'cave', 8, { cx: 150, cy: 156, z: 1.25 }],
  ['他们就向耶和华呼求', 'cave', 6, { cx: 146, cy: 180, z: 1.8, kneel: 1 }],
  ['先来的是一个人，一位先知', 'cave', 7, { cx: 220, cy: 150, z: 1.15, px: 292, kneel: 0 }],
  ['他站在洞口，把上帝的话', 'exodus', 8, { cx: 230, cy: 140, z: 1.05 }],
  ['先知说到这里就停了', 'caveT', 6, { cx: 250, cy: 156, z: 1.75, talk: 0 }],
  ['有一个年轻人，叫基甸', 'press', 6, { cx: 200, cy: 150, z: 0.85 }],
  ['所以他躲在酒榨里打', 'press', 7, { cx: 118, cy: 184, z: 1.9 }],
  ['他打几下，就停下来', 'press', 6, { cx: 108, cy: 176, z: 2.4, beat: 0, up: 1 }],
  ['耶和华的使者（天使）来了', 'press', 7, { cx: 330, cy: 154, z: 1.25, light: 1, beat: 1, up: 0 }],
  ['大能的勇士啊', 'press', 7, { cx: 230, cy: 160, z: 1.05, beat: 0, up: 1 }],
  ['基甸手里还抓着打麦子的棍子', 'press', 6, { cx: 106, cy: 182, z: 2.3, turn: -1, up: 0.3 }],
  ['七年的话，一下子', 'press', 7, { cx: 180, cy: 168, z: 1.5, turn: 1, up: 1, talk: 1 }],
  ['他说完了，自己也吓了一跳', 'press', 5, { cx: 124, cy: 166, z: 2.2, talk: 0, bow: 0.25 }],
  ['耶和华转过身来看着他', 'press', 7, { cx: 270, cy: 150, z: 1.15, light: 1.5, bow: 0 }],
  ['他一个人，躲在坑里', 'press', 6, { cx: 122, cy: 198, z: 3.4, hands: 1, bow: 0.35, up: 0.7 }],
  ['我拿什么救以色列呢', 'press', 7, { cx: 170, cy: 176, z: 1.6, hands: 0.8, bow: 0.05, talk: 0.6, up: 1 }],
  ['他等着听一句', 'press', 7, { cx: 240, cy: 130, z: 0.8, hands: 0, talk: 0, light: 1.8 }],
  ['真的是他吗？基甸拿不准', 'rock', 6, { cx: 290, cy: 158, z: 1.55, talk: 1 }],
  ['基甸跑回家', 'bake', 7, { cx: 216, cy: 164, z: 1.4 }],
  ['他端着筐，提着罐子往回走', 'rockB', 7, { gx: 206, cx: 270, cy: 150, z: 1.05, food: 0.5, light: 1 }],
  ['把肉和无酵饼拿来', 'rock', 7, { cx: 286, cy: 190, z: 2.2, food: 1, wet: 1 }],
  ['使者伸出手里的杖', 'rock', 6, { cx: 304, cy: 182, z: 2.5, staff: 1 }],
  ['火从石头里上来了', 'rock', 6, { cx: 280, cy: 160, z: 1.6, fire: 1, staff: 0.3 }],
  ['火一灭，树下空了', 'rock', 7, { cx: 310, cy: 140, z: 1, fire: 0, food: 0, light: 0, staff: 0, wet: 0 }],
  ['这时候他才真的怕起来', 'rock', 6, { cx: 236, cy: 184, z: 2, bow: 1 }],
  ['你平安，不要怕', 'rock', 7, { cx: 250, cy: 136, z: 1.15, bow: 0.5, up: 2 }],
  ['基甸搬来石头', 'rockC', 7, { cx: 268, cy: 170, z: 1.6, light: 0, altar: 1, gx: 218, food: 0 }],
  ['耶和华就给了他头一件事', 'baal', 7, { cx: 270, cy: 140, z: 1.2 }],
  ['那是他父亲的公牛', 'stall', 7, { cx: 200, cy: 168, z: 1.45 }],
  ['绳子套上去，十一个人往后拉', 'baal', 8, { cx: 90, cy: 160, z: 1.05, pull: 1 }],
  ['城里静静的。坛塌了', 'baal', 6, { cx: 250, cy: 156, z: 1.25, fall: 1 }],
  ['他怕了一整夜，也做了一整夜', 'hill', 8, { cx: 216, cy: 150, z: 1.05, d: 0.6 }],
  ['城里的人清早起来，一看', 'baalD', 7, { cx: 220, cy: 150, z: 1.05 }],
  ['他们围到约阿施的门口', 'door', 7, { cx: 330, cy: 150, z: 1.05, crowd: 1 }],
  ['基甸在门里听着', 'door', 6, { cx: 144, cy: 164, z: 2 }],
  ['约阿施走出来，站在门口', 'door', 7, { cx: 280, cy: 154, z: 1.4, jx: 262, hold: 1 }],
  ['他如果是个神', 'door', 7, { cx: 276, cy: 146, z: 2.1, hold: 0.4 }],
  ['谁也接不上话', 'door', 6, { cx: 330, cy: 140, z: 0.95, hold: 0, quiet: 1 }],
  ['从那天起，基甸多了一个名字', 'baalN', 7, { cx: 200, cy: 140, z: 0.95 }],
  ['亚玛力人和东方的人', 'horn', 7, { cx: 330, cy: 170, z: 1.5 }],
  ['耶和华的灵穿在基甸身上', 'horn', 7, { cx: 130, cy: 124, z: 1.7, light: 1 }],
  ['那个在坑里打几下就要停下来听的人', 'horn', 7, { cx: 170, cy: 120, z: 1.35, blow: 1, light: 0.5 }],
  ['先来的是他自己的族人', 'horn', 6, { cx: 110, cy: 146, z: 1.15, men: 0.35, light: 0.2, blow: 0 }],
  ['然后玛拿西的人来了', 'horn', 8, { cx: 130, cy: 150, z: 0.7, men: 1, n: 1, light: 0 }],
  ['这么多人，都看着他一个', 'floor', 7, { cx: 180, cy: 156, z: 1.3, wool: 1, men: 1, gx: 150, bend: 1 }],
  ['他把羊毛摊开放好', 'floor', 6, { cx: 214, cy: 206, z: 2.4, bend: 0.8 }],
  ['第二天清早，他光着脚走过去', 'wring', 8, { cx: 200, cy: 150, z: 1.05, fill: 1 }],
  ['他端着那碗水', 'floor2', 7, { cx: 142, cy: 164, z: 2, bowl: 1, gx: 128 }],
  ['求你不要向我发怒', 'floor2', 7, { cx: 180, cy: 130, z: 1, n: 0.9, d: 0, bowl: 0 }],
  ['那一夜，他听着外面', 'floor3', 7, { cx: 130, cy: 136, z: 1 }],
  ['天亮了，满地都是亮晶晶的水珠', 'floor4', 7, { cx: 196, cy: 206, z: 1.9, gx: 134 }],
  ['基甸把羊毛抱起来', 'floor4', 7, { cx: 260, cy: 150, z: 1.05, carry: 1, wool: 0, gx: 196 }],
  ['他不再问了', 'floor4', 8, { cx: 170, cy: 140, z: 0.75, men: 1, turn: -1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, stars, ridge, flat, sky, tent, house, tree, bush, rock, sheep, camel, wheat, altar, soldier, staff } = S;
  const dim = (a, c = '12,14,46') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 4000, 2600); } };
  const frac = (x) => ((x % 1) + 1) % 1;
  /** 两种天色叠着变：n 夜，d 天亮 */
  const mixSky = (v, now, n, d, o, day = 'dusk') => { if (n < 0.99 && d < 0.99) sky(day, v, now, o); if (d > 0.01) fade(n > 0.01 || d < 0.99 ? d : 1, () => sky('dawn', v, now, { ...o, sun: [330, 150, 15] })); if (n > 0.01) fade(n, () => sky('night', v, now, { ...o, hills: ['#3d3a66', '#332f58'] })); };
  /** 树下的使者：一团竖着的光，没有手脚也没有脸 */
  const messenger = (x, y, a, now) => { if (a < 0.02) return; const q = Math.min(a, 1), w = 1 + 0.04 * Math.sin(now * 1.1); glow(x, y - 50, 130 * w, 0.5 * a, '255,236,180'); g.save(); g.translate(x, y - 48); g.scale(0.42 * w, 1); glow(0, 0, 76, 0.95 * q, '255,250,226'); glow(0, 0, 60, 0.9 * q, '255,252,238'); g.restore(); for (let n = 0; n < 12; n++) { const u = frac(RN[n] + now * 0.09); oval(x + (RN[n + 30] - 0.5) * 66, y - u * 118, 1.5, 1.5, `rgba(255,248,216,${0.8 * q * Math.sin(Math.PI * u)})`); } };
  const oak = (x, y, k) => put(x, y, k, () => { poly([[-13, 2], [-7, -30], [-9, -62], [9, -62], [8, -30], [15, 2]], '#5d4034'); limb([[-4, -52], [-30, -78]], '#5d4034', 8); limb([[4, -54], [32, -80]], '#5d4034', 8); for (const [u, v, r, c] of [[-46, -82, 24, '#3f6a4a'], [46, -84, 25, '#3f6a4a'], [-24, -102, 27, '#4a7a54'], [24, -104, 28, '#467450'], [0, -118, 26, '#548660'], [0, -88, 28, '#4a7a54']]) oval(u, v, r * 1.15, r * 0.92, c); });
  /** 平原上的营：一排排帐篷，越远越小。lit 夜里的火 */
  const host = (y, h, lit, now, dark = 0) => { for (let r = 0; r < 6; r++) { const k = 0.1 + r * 0.032, yy = y + h * Math.pow(r / 5, 1.5), gap = 150 * k + 7; for (let x = -640 + (r % 2) * gap * 0.5, i = 0; x < 1060; x += gap, i++) { const q = RN[(i * 7 + r * 41) % 600]; if (q > 0.86) continue; const w = 72 * k, c = dark ? ['#2c2744', '#352d4e'][i % 2] : ['#5b4450', '#6e4a4c', '#4c4058'][i % 3]; poly([[x - w, yy], [x - w * 0.5, yy - 42 * k], [x + w * 0.4, yy - 48 * k], [x + w, yy]], c); if (lit > 0.02 && q < 0.2) oval(x + w * 1.2, yy - 2, 1.3 + k * 3, 1.6 + k * 4, `rgba(255,176,92,${lit * (0.75 + 0.25 * Math.sin(now * 5 + i))})`); } } };
  const fleece = (x, y, k, wet = 0) => put(x, y, k, () => { const c = wet > 0.5 ? '#d8dbe0' : '#f6efdf'; for (const [u, v, r] of [[-24, -5, 9], [-13, -9, 10], [0, -11, 11], [13, -9, 10], [24, -5, 9], [0, -4, 13], [-12, -3, 9], [12, -3, 9]]) oval(u, v, r * 1.15, r * 0.75, c); for (const [u, v] of [[-18, -8], [-4, -12], [9, -8], [20, -6], [-9, -4], [4, -4]]) { g.beginPath(); g.arc(u, v, 4, 0.4, 2.8); g.strokeStyle = 'rgba(160,146,120,.55)'; g.lineWidth = 1.2; g.stroke(); } });
  const dewy = (a, now, x0, x1, y0, y1, gap) => { for (let n = 0; n < 90; n++) { const x = x0 + RN[n + 100] * (x1 - x0), y = y0 + RN[n + 200] * (y1 - y0); if (gap && Math.abs(x - gap) < 40 && y < 252) continue; const t = 0.55 + 0.45 * Math.sin(now * 2.2 + n * 1.7); oval(x, y, 1.6, 1.3, `rgba(236,250,255,${a * t})`); if (n % 9 === 0) { limb([[x - 4 * t, y], [x + 4 * t, y]], `rgba(255,255,255,${a * t})`, 0.8); limb([[x, y - 4 * t], [x, y + 4 * t]], `rgba(255,255,255,${a * t})`, 0.8); } } };
  const bull = (x, y, k, now, face = 1) => put(x, y, k, () => { for (const [u, c] of [[-26, '#5a3a2c'], [20, '#5a3a2c'], [-20, '#7a4e38'], [27, '#7a4e38']]) { limb([[u, -30], [u, -2]], c, 9); limb([[u, -1], [u + 2, -1]], '#2c1e1a', 8); } limb([[-36, -48], [-43, -34], [-41, -14 + Math.sin(now * 1.6) * 3]], '#5a3a2c', 3); oval(-41, -12 + Math.sin(now * 1.6) * 3, 3.4, 5, '#2c1e1a'); oval(0, -46, 38, 18, '#7a4e38'); oval(22, -56, 19, 15, '#7a4e38'); oval(46, -54, 13, 11, '#7a4e38'); oval(56, -48, 7.6, 7, '#a87a5c'); g.beginPath(); g.moveTo(44, -63); g.quadraticCurveTo(48, -78, 62, -76); g.quadraticCurveTo(53, -72, 52, -62); g.closePath(); g.fillStyle = '#efe3c8'; g.fill(); oval(36, -61, 7, 3.4, '#5a3a2c', -0.4); oval(48, -57, 1.7, 1.7, '#1d1518'); }, 0, face);
  const stick = (x0, y0, x1, y1, c = '#8a5a34') => limb([[x0, y0], [x1, y1]], c, 3.6);
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.6;

  const field = ({ s, now, p }) => {
    const v = cam(p, now); sky(p.bare > 0.5 ? 'dusk' : 'day', v, now, { sun: p.bare > 0.5 ? null : [90, 34, 15], hills: p.bare > 0.5 ? ['#7a5068', '#5f4058'] : ['#a3b598', '#8ea680'], y: 200 });
    lens(v, 0.6, () => { flat(206, p.bare > 0.5 ? '#80604f' : '#c0b56e'); if (p.come > 0.02) { const x0 = lerp(620, 330, p.come); for (let n = 0; n < 9; n++) oval(x0 + 20 + n * 26, 196 - RN[n] * 14, 34, 15 + RN[n + 9] * 9, `rgba(226,188,136,${0.4 * p.come})`); for (let n = 0; n < 9; n++) camel(x0 + n * 25, 208 + (n % 2) * 2, 0.23, now + n, { face: -1, load: n % 2, go: 1, c: '#7a5244', d: '#64443c' }); } });
    lens(v, 1, () => {
      flat(224, p.bare > 0.5 ? '#6f5044' : '#c9a052');
      if (p.bare < 0.5) wheat(-420, 900, 232, 46, now); else { for (let x = -420; x < 900; x += 13) limb([[x, 240 + RN[Math.abs(x) % 300] * 26], [x + 2, 233 + RN[Math.abs(x) % 300] * 26]], '#a5805a', 2); for (const [x, r] of [[60, 0.1], [310, -0.08], [470, 0.05]]) put(x, 246, 1, () => { oval(0, 0, 26, 5, '#4a3532');  }, r); limb([[330, 240], [352, 226], [372, 238]], '#8f6a4c', 3); }
      if (p.bare < 0.5) { for (const [w, x, o] of [['man', 150, 0], ['woman', 214, 1], ['man2', 268, 2]]) { const u = ramp(s, 1 + o * 0.5, 2.2 + o * 0.5); person(w, x, 246, { face: 1, lean: lerp(0.8, 0, u), nod: lerp(0.1, -0.12, u), h1: [lerp(34, w === 'woman' ? 22 : 12, u), lerp(-22, w === 'woman' ? -84 : -46, u)], breath: br(now, o) }); } } else { person('man', 176, 248, { face: 1, nod: 0.45, breath: br(now) }); person('woman', 222, 250, { face: -1, nod: 0.4, h1: [12, -54], breath: br(now, 1) }); person('child', 246, 251, { k: 0.62, face: -1, nod: 0.2 }); }
    });
  };
  const caves = ({ now, p }) => {
    const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: 210 });
    lens(v, 0.8, () => { poly([[-1500, 260], [-1500, -200], [-120, -170], [20, -60], [110, -20], [220, 60], [300, 96], [340, 190], [420, 240]], '#6a5058'); poly([[-1500, 260], [-1500, -60], [-160, -40], [-60, 40], [40, 60], [60, 260]], '#5c454f'); for (const [x, y, w, h] of [[-90, 60, 26, 20], [60, 40, 24, 18], [176, 104, 20, 16], [-180, 0, 24, 18]]) { oval(x, y, w, h, '#241a26'); box(x - w, y + h * 0.3, w * 2, h, '#5f4851'); person(['woman2', 'man', 'child', 'man2'][Math.abs(x) % 4], x, y + h * 0.4, { k: 0.26, sit: 1, seat: 12 }); } });
    lens(v, 1, () => {
      flat(236, '#5a4448'); poly([[-1500, 240], [-1500, 60], [-40, 66], [40, 46], [170, 44], [244, 96], [262, 240]], '#7c5e60'); g.beginPath(); g.moveTo(18, 242); g.bezierCurveTo(8, 130, 60, 92, 124, 92); g.bezierCurveTo(196, 92, 230, 150, 226, 242); g.closePath(); g.fillStyle = '#231927'; g.fill(); glow(130, 250, 120, 0.12);
      for (const [x, y, w] of [[-60, 110, 40], [-110, 170, 60], [210, 90, 18], [-20, 200, 26]]) limb([[x, y], [x + w, y + 5]], 'rgba(40,24,34,.3)', 3);
      const k = p.kneel; for (const [w, x, f, q] of [['elder', 66, 1, 1], ['woman', 104, 1, 1], ['man', 188, -1, 1]]) person(w, x, 240, { face: f, k: q, sit: 1, seat: 14, legs: 'cross', nod: lerp(0.28, 0.6, k), h1: k > 0.05 ? [lerp(17, 15, k), lerp(-25, -46, k)] : null, h2: k > 0.05 ? [lerp(12, 13, k), lerp(-22, -44, k)] : null, breath: br(now, x) }); person('child', 138, 241, { k: 0.66, sit: 1, seat: 14, legs: 'cross', nod: 0.2 });
      poly([[-1500, 240], [18, 240], [226, 240], [1900, 240], [1900, 1200], [-1500, 1200]], '#5a4448'); rock(-16, 246, 0.9, '#7c5e60', '#644b50'); rock(252, 244, 0.6, '#7c5e60', '#644b50');
      if (p.px < 455) { const go = Math.abs(p.px - 292) > 3; person('prophet', p.px, 246, { face: -1, step: go ? now * 5 : null, h1: p.talk > 0.05 ? [lerp(14, 28, p.talk), lerp(-46, -72, p.talk)] : [18, -56], nod: p.talk > 0.05 ? 0 : 0.18, breath: br(now) }); staff(p.px + 12, 246, 88, 0); }
      dim(0.12);
    });
  };
  /** 酒榨、岩石、橡树：基甸在坑里（out 0），或者走出来站在岩石旁边（out 1） */
  const press = ({ s, now, p, B }) => {
    const v = cam(p, now), food = B.p.food > 0.3 ? p.food : 0; sky('day', v, now, { sun: null, hills: ['#a3b598', '#8ea680'], y: 196 });
    lens(v, 0.6, () => { flat(204, '#a9ab70'); for (const [x, k] of [[-190, 0.8], [-120, 0.65], [470, 0.7], [540, 0.8]]) house(x, 212, k); });
    lens(v, 1, () => {
      flat(238, '#b99f68'); for (let n = 0; n < 34; n++) { const x = -420 + RN[n + 44] * 1240, y = 246 + RN[n + 90] * 40; limb([[x, y], [x + 3, y - 6]], '#93a062', 2); }
      oak(384, 240, 1.35);
      // 坑的后壁
      poly([[20, 158], [190, 160], [190, 262], [20, 262]], '#8a705e'); for (const [x, y] of [[44, 204], [120, 198], [150, 222], [70, 232]]) limb([[x, y], [x + 18, y + 2]], 'rgba(60,40,34,.3)', 2);
      box(20, 254, 172, 14, '#c9a052'); for (let n = 0; n < 40; n++) { const x = 26 + RN[n] * 158; limb([[x, 256 - RN[n + 40] * 4], [x + 8, 253 - RN[n + 60] * 6]], n % 2 ? '#e6c878' : '#d8b04e', 2); }
      const look = p.up, gy = lerp(258, 262, 0);
      if (p.out < 0.5) {
        const t = now * 3.2, hit = (Math.sin(t) * 0.5 + 0.5) * p.beat, busy = p.beat, lean = lerp(lerp(0.32, 0.62, hit), lerp(0.42, 0.02, look), 1 - busy), hd = p.hands;
        const h1 = [lerp(lerp(26, 34, hit), lerp(20, 27, hd), 1 - busy), lerp(lerp(-82, -26, hit), lerp(-42, -54, hd), 1 - busy)], tk = p.talk, hh = [lerp(h1[0], 32, tk), lerp(h1[1], -74, tk)];
        const X = p.gx, f = p.turn < 0 ? -1 : 1;
        if (hd < 0.3) { const a = lerp(lerp(-0.9, 0.35, hit), 1.35, 1 - busy), sx = X + f * (tk > 0.3 ? 12 : hh[0]), sy = gy + (tk > 0.3 ? -36 : hh[1]); limb([[sx - f * Math.cos(a) * 12, sy - Math.sin(a) * 12], [sx + f * Math.cos(a) * 44, sy + Math.sin(a) * 40]], '#6f4a2c', 4.4); }
        person('gideon', X, gy, { face: f, lean, nod: p.bow + (look > 0.5 && !p.bow ? -0.1 : 0.05), h1: hh, h2: hd > 0.3 ? [21, -50] : busy > 0.5 ? [hh[0] - 7, hh[1] + 5] : tk > 0.3 ? [12, -36] : null, breath: br(now) });
        for (const [u, w] of [[-7, -100], [3, -108], [8, -97], [-2, -88], [6, -84], [-9, -76]]) oval(X + f * (u + Math.sin(lean) * -w * 0.45), gy + w * lerp(1, Math.cos(lean), 0.8) + 4, 1.4, 1, '#f3dc9a');
        if (hd > 0.1) for (let n = 0; n < 12; n++) oval(X + 20 + RN[n] * 11, gy - 58 + RN[n + 20] * 9, 1.4, 0.8, `rgba(246,224,160,${hd})`, RN[n] * 3);
        if (busy > 0.05) for (let n = 0; n < 34; n++) { const u = frac(RN[n] + now * 0.32); oval(X + f * 34 + (RN[n + 70] - 0.5) * 110, gy - 8 - Math.sin(u * Math.PI) * (30 + RN[n + 9] * 60), 1.8, 1.1, `rgba(246,224,160,${busy * 0.9})`, n); }
      }
      // 坑的前沿和两边的石头
      poly([[-1500, 238], [-1500, 160], [-80, 158], [8, 152], [24, 158], [22, 262], [190, 262], [188, 164], [204, 158], [222, 184], [244, 240], [1900, 240], [1900, 1200], [-1500, 1200]], '#a58c74'); poly([[232, 238], [1900, 238], [1900, 1200], [180, 1200], [190, 262]], '#b99f68'); poly([[188, 164], [204, 158], [222, 184], [244, 240], [206, 258], [190, 262]], '#8f7762'); limb([[-1500, 160], [-80, 158], [8, 152], [24, 158]], '#c4ac90', 4); for (const [x, y] of [[-70, 206], [-30, 236], [-120, 226], [60, 280], [130, 276]]) limb([[x, y], [x + 26, y + 3]], 'rgba(70,48,38,.25)', 3);
      // 岩石和供物
      const rx = 296; poly([[rx - 44, 246], [rx - 38, 216], [rx - 10, 208], [rx + 26, 211], [rx + 42, 232], [rx + 44, 246]], '#a08a7a'); poly([[rx + 8, 246], [rx + 12, 210], [rx + 26, 211], [rx + 42, 232], [rx + 44, 246]], '#846f62'); if (p.wet > 0.05) { fade(p.wet * 0.7, () => { poly([[rx - 32, 214], [rx - 8, 208], [rx + 12, 210], [rx + 8, 226], [rx - 4, 236], [rx - 16, 224], [rx - 28, 232]], '#6a5548'); }); }
      if (food > 0.9 && p.fire < 0.6) { const a = 1 - ramp(p.fire, 0.2, 0.55); fade(a, () => { for (const [u, w, c] of [[-22, 15, '#e6cf9a'], [-19, 13, '#d9bd80']]) oval(rx + u, 209 - (c === '#d9bd80' ? 5 : 0), w, 3.6, c); oval(rx + 6, 205, 13, 6, '#9a5c40'); oval(rx + 12, 202, 7, 4, '#b0704e'); }); }
      if (p.fire > 0.02) blaze(rx - 6, 212, 52, 84 * p.fire, now);
      if (p.altar > 0.02) { altar(rx - 2, 214, 1.05 * p.altar, now, 0); }
      messenger(346, 240, p.light, now);
      if (p.staff > 0.02) { const q = p.staff; limb([[348, 168], [lerp(346, 308, q), lerp(226, 203, q)]], '#8a5a34', 4); glow(lerp(346, 308, q), lerp(226, 203, q), 26, 0.8 * q); }
      if (p.out > 0.5) {
        const X = p.gx, go = s < 2.8 && food > 0.3 && food < 0.7, kn = cl(p.bow), wet = food > 0.9 && p.wet > 0.02 && p.wet < 0.98, al = p.altar > 0.02;
        const Y = 246, d = p.up > 1.2 ? -0.25 : 0.05;
        person('gideon', X, Y, { face: 1, sit: kn > 0.5 ? cl((kn - 0.3) * 2) : 0, seat: 12, legs: 'cross', step: go ? now * 7 : null, lean: kn > 0.7 ? 0.5 : p.fire > 0.3 ? -0.18 : al ? 0.35 : food > 0.9 ? 0.2 : 0.02, nod: kn > 0.7 ? 0.55 : d, h1: food > 0.3 && food < 0.7 ? [22, -50] : kn > 0.7 ? [15, -44] : p.fire > 0.3 ? [16, -84] : al ? [36, -42] : food > 0.9 ? [32, -56] : [lerp(12, 28, p.talk), lerp(-44, -62, p.talk)], h2: food > 0.3 && food < 0.7 ? [-12, -42] : kn > 0.7 ? [12, -42] : al ? [32, -36] : food > 0.9 ? [27, -50] : null, breath: br(now) });
        if (food > 0.3 && food < 0.7) { put(X + 22, Y - 40, 0.8, () => { poly([[-18, -13], [18, -13], [13, 6], [-13, 6]], '#a8743f'); oval(0, -14, 15, 5, '#e6cf9a'); oval(5, -17, 8, 4, '#9a5c40'); limb([[-18, -13], [18, -13]], '#d3a363', 3); }); S.jar(X - 12, Y - 12, 0.75); }
        if (food > 0.9 && p.fire < 0.05 && p.staff < 0.05) { S.jar(X + 40, Y - 42, 0.6); if (wet || s < 4) for (let n = 0; n < 14; n++) { const u = frac(now * 1.5 + n / 14); oval(X + 46 + u * 8 + (n % 3), 196 + u * 14, 1.8, 2.8, '#c98a4c'); } }
      }
    });
  };
  /** 巴力的坛和木柱：pull 拉绳子，fall 塌下来，dawn 早上，crowd 城里的人，name 基甸一个人站在石头中间 */
  const baal = ({ s, now, p }) => {
    const v = cam(p, now), d = p.dawn, F = cl(p.fall); mixSky(v, now, 1 - d, d, { hills: ['#8a6a8a', '#6d5878'], y: 206 });
    lens(v, 0.5, () => { poly([[250, 214], [330, 150], [400, 128], [470, 146], [600, 214]], d > 0.5 ? '#7a6478' : '#2e2a50'); if (d > 0.5) for (let n = 0; n < 9; n++) { const u = frac(now * 0.08 + n / 9); oval(402 + u * 40 + Math.sin(now + n) * 4, 124 - u * 100, 5 + u * 16, 5 + u * 10, `rgba(90,80,96,${0.45 * (1 - u)})`); } if (d > 0.5) { box(392, 120, 20, 10, '#5f5060'); } });
    lens(v, 0.7, () => { for (const [x, k] of [[-190, 1], [-130, 0.8], [560, 1], [500, 0.8], [630, 0.9]]) house(x, 222, k, 0, d > 0.5 ? '#cfae88' : '#5d5672', d > 0.5 ? '#a98a6a' : '#4a445e'); });
    lens(v, 1, () => {
      flat(228, d > 0.5 ? '#a5875f' : '#4a4668'); oval(240, 250, 330, 20, d > 0.5 ? '#b99a6e' : '#565075');
      const C1 = d > 0.5 ? '#b9a58c' : '#8a83a0', C2 = d > 0.5 ? '#9a8670' : '#706a8a', drop = F < 0.98 ? ramp(s, 0.4, 2.2) * (p.fall > 0.02 ? 1 : 0) : 1, f = p.fall > 0.98 ? Math.max(F, drop) : F;
      // 凿得整整齐齐的石头，四层
      const B = [[-62, 0], [-31, 0], [0, 0], [31, 0], [-46, 1], [-15, 1], [16, 1], [-46, 2], [-15, 2], [16, 2], [-30, 3], [0, 3]];
      B.forEach(([u, r], n) => { const x0 = 226 + u, y0 = 226 - r * 24, dx = -90 + RN[n + 5] * 150 - 10, y1 = 238 + RN[n + 15] * 14, e = f * f, x = lerp(x0, x0 + (r ? dx : dx * 0.2), e), y = r ? lerp(y0 + 10, y1, e) : y0 + 10; put(x + 15, y, 1, () => { box(-15, -12, 30, 24, n % 2 ? C1 : C2, 2); limb([[-13, -10], [13, -10]], 'rgba(255,240,214,.25)', 2); }, r ? e * (RN[n + 25] - 0.5) * 2.4 : 0); });
      if (f < 0.4) for (const x of [198, 254]) poly([[x - 6, 153 + f * 30], [x, 138 + f * 30], [x + 6, 153 + f * 30]], C1);
      put(330, 250, 1, () => { box(-7, -128, 14, 128, '#7a4e34', 3); for (let n = 0; n < 5; n++) box(-8, -116 + n * 21, 16, 5, n % 2 ? '#c98a4a' : '#b8433a'); oval(0, -132, 13, 10, '#8f5f3e'); limb([[-9, -138], [0, -146], [9, -138]], '#c98a4a', 4); }, f * 1.46);
      if (f > 0.02 && f < 0.98) for (let n = 0; n < 10; n++) oval(160 + RN[n] * 150, 236 - RN[n + 9] * 50 * f, 24, 12, `rgba(200,186,190,${0.4 * Math.sin(Math.PI * f)})`);
      if (d < 0.5 && p.pull > 0.02) { const t = Math.sin(now * 1.5) * 3 * (1 - f), L = -0.3 * p.pull * (1 - f * 0.7) - Math.abs(t) * 0.02, X = t - f * 14;
        if (f < 0.3) { limb([[196, 150], [116 + X, 196], [-150 + X, 202]], '#d9c08a', 2.6); limb([[190, 172], [196, 150], [262, 150]], '#d9c08a', 2.6); }
        ['gideon', 'servant', 'man2', 'servant', 'man', 'servant'].forEach((w, n) => person(w, 86 - n * 42 + X, 246 + (n % 2) * 5, { face: 1, lean: L, nod: f > 0.5 ? -0.05 : 0.1, h1: f > 0.5 ? [12, -46] : [32, -50], h2: f > 0.5 ? null : [24, -48], breath: br(now, n) })); }
      if (d < 0.5 && p.pull <= 0.02) person('gideon', 92, 250, { face: 1, h1: [8, -58], breath: br(now) });
      if (p.crowd > 0.5) { [['man', 96, 1, 0], ['woman', 130, 1, 1], ['man2', 292, -1, 2], ['elder', 380, -1, 3], ['woman2', 60, 1, 4]].forEach(([w, x, q, n]) => person(w, x, 254, { face: q, h1: n === 0 ? [36, -62] : n === 1 ? [12, -84] : n === 2 ? [30, -44] : null, nod: n === 2 ? 0.35 : 0, breath: br(now, n) })); }
      if (p.name > 0.5) { person('gideon', 236, 262, { face: -1, nod: 0.12, breath: br(now) }); [['man', 40, 1], ['woman', 12, 1], ['man2', 404, -1], ['elder', 436, -1]].forEach(([w, x, q], n) => person(w, x, 246, { face: q, k: 0.94, h1: n % 2 ? null : [34, -66], breath: br(now, n) })); }
      dim(0.1 * (1 - d));
    });
  };
  const floor = ({ s, now, p, B }) => {
    const v = cam(p, now), n = p.n, d = p.d, lit = n; mixSky(v, now, n, d, { hills: ['#8a6a8a', '#6d5878'], y: 176 });
    lens(v, 0.5, () => { flat(176, n > 0.5 ? '#2f2c52' : '#a08a72'); host(182, 34, lit, now, n > 0.5 ? 1 : 0); });
    lens(v, 1, () => {
      const G1 = n > 0.5 ? '#454168' : '#96875a', G2 = n > 0.5 ? '#6f688a' : '#cdb283'; poly([[-1500, 226], [-300, 214], [140, 222], [500, 226], [1900, 214], [1900, 1200], [-1500, 1200]], G1); oval(214, 250, 220, 26, n > 0.5 ? '#5d577c' : '#b59a6c'); oval(214, 248, 212, 23, G2);
      for (let k = 0; k < 30; k++) { const a = RN[k] * 6.28, r = Math.sqrt(RN[k + 30]); limb([[214 + Math.cos(a) * r * 190, 248 + Math.sin(a) * r * 18], [222 + Math.cos(a) * r * 190, 247 + Math.sin(a) * r * 18]], n > 0.5 ? '#8a82a0' : '#e6cd96', 1.6); }
      if (p.men > 0.02) { for (let r = 0; r < 3; r++) for (let k = 0; k < 26; k++) { const x = 20 - k * 21 - r * 9, y = 236 + r * 15 + RN[k + r * 30] * 5; if (x > -520) soldier(x - (1 - p.men) * 200, y, 1.5 + r * 0.25, ['#6a7a5a', '#8a6a4a', '#5a7a8a', '#9a8a6a'][(k + r) % 4], '#8f5c3c'); } if (n > 0.5) for (const x of [-60, -170, -290]) blaze(x, 238, 11, 13, now); }
      if (p.dew > 0.02) dewy(p.dew, now, -200, 620, 232, 282, p.wool > 0.5 ? 214 : 0);
      if (p.wool > 0.5) { if (n > 0.5) glow(214, 240, 60, 0.18, '210,220,255'); fleece(214, 250, 1.05); }
      const X = p.gx, go = Math.abs(X - B.p.gx) > 3, sit = p.sit, bend = p.bend;
      if (sit > 0.5) { box(X - 26, 226, 44, 16, n > 0.5 ? '#6a6284' : '#a08a7a', 5); person('gideon', X, 242, { face: 1, sit: 1, seat: 17, nod: 0.02, h1: [16, -70], h2: [18, -30], breath: br(now) }); }
      else { const c = p.carry, b = p.bowl; person('gideon', X, 252, { face: p.turn < 0 ? -1 : 1, step: go ? now * 5 : null, lean: bend * 0.75, nod: b > 0.5 ? 0.4 : p.dew > 0.5 && c < 0.5 ? 0.35 : p.n > 0.5 && !bend ? -0.3 : 0, h1: c > 0.5 ? [20, -58] : b > 0.5 ? [24, -58] : bend > 0.1 ? [lerp(10, 42, bend), lerp(-40, -14, bend)] : null, h2: c > 0.5 ? [16, -50] : b > 0.5 ? [19, -56] : bend > 0.1 ? [lerp(5, 33, bend), lerp(-40, -12, bend)] : null, breath: br(now) }); if (c > 0.5) fleece(X + (p.turn < 0 ? -18 : 18), 206, 0.72); if (b > 0.5) { g.beginPath(); g.moveTo(X + 13, 190); g.quadraticCurveTo(X + 17, 203, X + 25, 203); g.quadraticCurveTo(X + 34, 203, X + 38, 190); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); oval(X + 25.5, 190, 12.5, 3, '#cfe6f0'); oval(X + 28, 189.6, 5, 1, '#ffffff'); } }
      dim(0.14 * n);
    });
  };
  return {
    valley: field, empty: field, cave: caves, caveT: caves, press, rock: press, rockB: press, rockC: press, baal, baalD: baal, baalN: baal, floor, floor2: floor, floor3: floor, floor4: floor,
    /** 骆驼队，骑着人，往左边走 */
    raid({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [150, 150, 20], hills: ['#a05a5a', '#7d4452'], y: 200 });
      lens(v, 0.6, () => { flat(206, '#a5644c'); for (let n = 0; n < 16; n++) camel(-180 + n * 44 - ((now * 5) % 44), 216, 0.4, now + n, { face: -1, load: n % 2, go: 1, c: '#6f4038', d: '#5b3432' }); });
      lens(v, 1, () => { flat(228, '#8f5444'); S.dust(222, now, 0.2, '240,190,140'); [-30, 96, 222, 348, 474].forEach((x, n) => { const y = 250 + (n % 2) * 8, X = x - now * 3 + 14, b = Math.sin(now * 2.5 + n) * 1.6; person(n % 2 ? 'foe2' : 'foe', X + 4, y - 72 + b, { face: -1, sit: 1, seat: 12, k: 0.86, h1: [20, -34], h2: [16, -30] }); camel(X, y, 1.08, now + n * 1.3, { face: -1, load: n % 2, go: 1, c: n % 2 ? '#c99a62' : '#b8854f' }); limb([[X - 13, y - 101 + b], [X - 47, y - 88]], '#5a2a2a', 1.6); }); for (let n = 0; n < 10; n++) oval(-120 + ((n * 83 + 900 - now * 12) % 800), 254 + RN[n] * 12, 46, 9, 'rgba(236,186,140,.28)'); });
    },
    /** 他们的帐篷搭在田边，牲口在吃，人在搬 */
    camp({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 30, 14], hills: ['#a3b598', '#8ea680'], y: 198 });
      lens(v, 0.6, () => { flat(206, '#b8a262'); host(208, 14, 0, now); });
      lens(v, 1, () => { flat(224, '#b48f50'); wheat(-420, 130, 232, 40, now, 60); wheat(290, 330, 230, 30, now); tent(350, 232, 0.95, 0, '#5a3f48', '#432f3a'); tent(500, 236, 1.1, 0, '#4a3a50', '#372b3e'); tent(-140, 236, 1, 0, '#5a3f48', '#432f3a');
        camel(-34, 250, 0.95, now, { face: 1 }); sheep(238, 246, 0.9, now, '#f2ead9', -1, 1); sheep(272, 254, 0.95, now + 1, '#e6d8bc', 1, 1); for (let n = 0; n < 24; n++) { const x = 60 + RN[n] * 260, y = 240 + RN[n + 20] * 30; limb([[x, y], [x + 6, y - 2]], '#e6c878', 2); }
        [[130, 'foe', 0], [196, 'foe2', 1.6]].forEach(([x, w, o]) => { const X = x + ((now * 9) % 60); person(w, X, 254, { face: 1, step: now * 4 + o, lean: 0.24, h1: [16, -80], h2: [8, -76] }); put(X + 2, 156, 1, () => { oval(0, 0, 21, 14, '#c9b07e'); limb([[12, -9], [20, -14]], '#a98f5e', 5); limb([[-12, 4], [10, 6]], 'rgba(120,90,50,.4)', 2); }, 0.2); });
      });
    },
    /** 很久以前，从埃及走出来的那一夜 */
    exodus({ now, p }) {
      const v = cam(p, now); wash(['#1a1c44', '#4a3f74', '#b8708a', '#f3c08a']); lens(v, 0.12, () => stars(0.5, now)); lens(v, 0.3, () => { ridge(196, 26, '#6f4a70', 0.011, 1); for (const [x, k] of [[-90, 1], [-10, 0.7]]) poly([[x - 60 * k, 200], [x, 200 - 78 * k], [x + 60 * k, 200]], '#5c3f66'); });
      lens(v, 1, () => { flat(222, '#a5705c'); poly([[-1500, 236], [1900, 230], [1900, 262], [-1500, 268]], '#c08a6c'); g.save(); g.translate(420, 120); g.scale(0.5, 1.5); glow(0, 0, 130, 0.9, '255,236,190'); g.restore();
        const X = (now * 5) % 30; ['elder', 'woman', 'man', 'child', 'woman2', 'man2', 'child', 'man', 'woman', 'elder', 'man2', 'woman2'].forEach((w, n) => { const x = 330 - n * 42 + X, y = 252 + (n % 3) * 7, k = w === 'child' ? 0.44 : 0.7; person(w, x, y, { k, face: 1, step: now * 4.4 + n * 1.3, h1: n % 4 === 2 ? [10, -78] : null }); if (n % 4 === 2) oval(x, y - 78, 12, 8, '#d9c49a'); if (n % 5 === 0) staff(x + 10, y, 62, 1); }); sheep(258 + X, 268, 0.6, now); sheep(232 + X, 272, 0.6, now + 1); S.donkey(120 + X, 266, 0.7, now, { load: 1, go: 1 }); });
    },
    /** 家里：灶、锅、面 */
    bake({ now, p }) {
      const v = cam(p, now); wash(['#6b4a3a', '#8a6248', '#a5785a']);
      lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#9a7050'); box(-1600, 34, 3600, 12, '#5f4130'); for (const x of [-60, 150, 380]) box(x, -900, 16, 940, '#5f4130'); box(-1600, 228, 3600, 1200, '#6f4d3a'); box(300, 96, 58, 132, '#3a2820', 3); box(306, 102, 46, 126, '#f3d9a0', 2); glow(330, 150, 90, 0.4); for (const [x, y] of [[30, 90], [230, 74], [410, 120], [90, 130]]) limb([[x, y], [x + 22, y + 2]], 'rgba(70,44,30,.3)', 4);
        // 灶
        poly([[96, 240], [102, 196], [122, 186], [152, 186], [172, 196], [178, 240]], '#7d5a48'); box(122, 214, 30, 26, '#2a1a18', 8); blaze(137, 240, 22, 22, now); g.beginPath(); g.moveTo(114, 170); g.quadraticCurveTo(114, 192, 137, 192); g.quadraticCurveTo(160, 192, 160, 170); g.closePath(); g.fillStyle = '#4a3a3c'; g.fill(); limb([[110, 170], [164, 170]], '#6b5658', 4); for (let n = 0; n < 5; n++) { const u = frac(now * 0.22 + n / 5); oval(137 + Math.sin(now + n * 2) * 9, 164 - u * 70, 5 + u * 9, 5 + u * 8, `rgba(244,232,214,${0.35 * (1 - u)})`); }
        // 桌子、面、饼
        box(222, 206, 104, 7, '#5f3f2c', 2); box(230, 212, 7, 34, '#52352a'); box(312, 212, 7, 34, '#52352a'); const q = Math.sin(now * 4); oval(262 + q * 2, 201, 18 - q * 2, 6 + q, '#f0dfb4'); for (let n = 0; n < 4; n++) oval(303, 204 - n * 4, 15, 3, n % 2 ? '#e6cf9a' : '#d3b276');
        person('gideon', 206, 246, { face: 1, lean: 0.36 + q * 0.04, nod: 0.12, h1: [48 + q * 4, -47], h2: [40 + q * 4, -46] }); put(74, 246, 1, () => { poly([[-20, 0], [-24, -30], [-12, -44], [12, -44], [24, -28], [20, 0]], '#d9c49a'); oval(0, -44, 13, 5, '#fbf5e6'); limb([[-14, -40], [14, -40]], '#a98f5e', 3); }); for (let n = 0; n < 14; n++) { const u = frac(now * 0.3 + RN[n]); oval(250 + RN[n + 40] * 40, 198 - Math.sin(u * 3.14) * 26, 1.2, 1.2, `rgba(255,248,230,${0.6 * (1 - u)})`); } });
    },
    /** 夜里的牛棚 */
    stall({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 204 });
      lens(v, 1, () => { flat(226, '#453f5e'); house(480, 230, 1.7, 0, '#5d5672', '#4a445e'); box(-60, 96, 12, 146, '#5a4444'); box(330, 96, 12, 146, '#5a4444'); poly([[-90, 100], [-60, 74], [340, 74], [372, 100]], '#6f5648'); for (let n = 0; n < 9; n++) limb([[-70 + n * 50, 98], [-54 + n * 46, 76]], '#8a6c56', 3); box(-60, 190, 90, 7, '#5a4444'); box(-60, 214, 90, 7, '#5a4444'); for (let n = 0; n < 40; n++) limb([[-40 + RN[n] * 360, 246 + RN[n + 9] * 14], [-30 + RN[n] * 360, 243 + RN[n + 9] * 14]], '#9a8a5a', 2);
        bull(176, 250, 1.25, now); limb([[238, 188], [262, 206], [270, 196]], '#d9c08a', 2.4); person('gideon', 296, 252, { face: -1, h1: [32, -68], h2: [26, -54], nod: 0.15, breath: br(now) }); oil(342, 92, 0.9, now, 1); glow(300, 150, 150, 0.35); dim(0.12); });
    },
    /** 山顶上新筑的坛，天快亮了 */
    hill({ now, p }) {
      const v = cam(p, now), d = p.d; sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 220 }); fade(d, () => sky('dawn', v, now, { hills: ['#6a5270', '#54425f'], y: 220 }));
      lens(v, 0.6, () => { for (const [x, k] of [[-160, 0.5], [-120, 0.4], [-86, 0.46], [450, 0.45], [490, 0.5]]) house(x, 236, k, 0, '#6a6080', '#544c6a'); });
      lens(v, 1, () => { poly([[-1500, 520], [-200, 300], [20, 244], [330, 240], [600, 300], [1900, 560], [1900, 1200], [-1500, 1200]], '#4f4460'); poly([[20, 246], [330, 242], [420, 262], [-60, 268]], '#66587a'); altar(230, 252, 1.45, now, 74); for (let n = 0; n < 12; n++) { const u = frac(now * 0.14 + n / 12); oval(230 + u * 50 + Math.sin(now + n) * 5, 130 - u * 170, 6 + u * 18, 6 + u * 13, `rgba(160,146,160,${0.32 * (1 - u)})`); }
        person('gideon', 142, 254, { face: 1, h1: [10, -52], nod: -0.05, breath: br(now) }); person('servant', 66, 258, { sit: 1, seat: 14, legs: 'cross', nod: 0.35, breath: br(now, 1) }); person('man2', 26, 256, { nod: 0.1, breath: br(now, 2) }); person('servant', 312, 256, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: 0.3, breath: br(now, 3) }); });
    },
    /** 左边是屋里，右边是门外 */
    door({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#a87a86', '#8a6478'], y: 200 });
      lens(v, 1, () => { flat(228, '#b18c62'); for (const [x, k] of [[620, 1.2], [700, 1.4]]) house(x, 232, k);
        if (p.crowd > 0.3) ['man', 'man2', 'elder', 'man', 'man2', 'man'].forEach((w, n) => { const x = lerp(470, 352, p.crowd) + n * 31 + p.quiet * 26, up = n % 2 ? 0 : 1, q = p.quiet, W = 1 - q, y = 250 + (n % 3) * 5 - 4; const sh = Math.sin(now * 5 + n) * W; if (up) limb([[x - lerp(27, 9, q), y - lerp(92, 40, q) + sh * 4], [x - lerp(38, 16, q), y - lerp(134, 4, q) + sh * 6]], '#6f4a2c', 4.6); person(w, x, y, { face: -1, nod: 0.3 * q, h1: up ? [lerp(27, 8, q), lerp(-90, -40, q) + sh * 4] : [lerp(32, 7, q), lerp(-62, -40, q)], breath: br(now, n) }); });
        box(-1600, 70, 1800, 160, '#6d4d3c'); box(-1600, 228, 1812, 1000, '#543a2e'); box(-1600, 52, 1836, 20, '#a8855e'); box(-1600, 44, 1846, 10, '#8a6a48'); for (const x of [-40, 70]) box(x, 72, 10, 156, '#573b2d'); box(30, 200, 42, 28, '#4a3026', 3); limb([[96, 110], [120, 112]], 'rgba(40,24,18,.4)', 4); oil(50, 198, 0.9, now, 1);
        const jx = p.jx, go = Math.abs(jx - B.p.jx) > 3;
        person('joash', jx, 248, { face: 1, step: go ? now * 5 : null, h1: p.hold > 0.05 ? [lerp(12, 33, p.hold), lerp(-46, -76, p.hold)] : null, h2: p.hold > 0.05 ? [lerp(-5, -32, p.hold), lerp(-40, -62, p.hold)] : null, breath: br(now) });
        box(200, 72, 30, 36, '#c4a077'); box(214, 72, 16, 158, '#c4a077'); box(200, 108, 14, 122, '#5a3a28'); box(202, 112, 5, 114, '#6f4a34'); box(200, 226, 34, 8, '#8a6a48');
        person('gideon', 150, 246, { face: 1, lean: 0.12, nod: 0.12, h1: [18, -66], h2: [12, -60], breath: br(now) }); });
    },
    /** 山坡，下面是平原上的营：吹号，人从四处来 */
    horn({ s, now, p }) {
      const v = cam(p, now), n = p.n; sky('dusk', v, now, { sun: [330, 128, 17], hills: ['#a0586a', '#7a4460'], y: 170 }); if (n > 0.01) fade(n, () => sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 170 }));
      lens(v, 0.5, () => { flat(170, n > 0.5 ? '#2f2c52' : '#8a5458'); host(178, 44, 0.4 + n * 0.6, now, n > 0.5 ? 1 : 0); });
      lens(v, 1, () => { const C = n > 0.5 ? '#3f3a60' : '#6a4a50'; poly([[-1500, 170], [-300, 168], [60, 186], [170, 196], [260, 232], [360, 300], [1900, 700], [1900, 1300], [-1500, 1300]], C); limb([[-1500, 170], [-300, 168], [60, 186], [170, 196], [260, 232]], n > 0.5 ? '#5a5480' : '#8f646a', 3);
        if (p.men > 0.02) { for (let r = 0; r < 6; r++) for (let k = 0; k < 24; k++) { const u = RN[(k * 5 + r * 31) % 600], on = r * 0.12 + u * 0.35, a = ramp(p.men, on, on + 0.25); if (a < 0.02) continue; const x = 120 - k * 25 - (r % 2) * 12 - (1 - a) * 160 - r * 6, y = 206 + r * 17 + u * 6; soldier(x, y, 1.15 + r * 0.16, ['#7a8a62', '#a07a52', '#5f8090', '#b09a72', '#8a5a6a'][(k + r * 2) % 5], '#8f5c3c'); } if (n > 0.3) for (let k = 0; k < 9; k++) blaze(70 - k * 62, 232 + (k % 3) * 24, 10, 13 * n, now); }
        const X = 150, Y = 197, b = p.blow; if (p.light > 0.02) { S.above(X, Y, p.light, now); }
        person('gideon', X, Y, { face: 1, lean: -0.1 * b, nod: -0.16 * b, h1: b > 0.05 ? [lerp(10, 27, b), lerp(-44, -92, b)] : null, h2: b > 0.05 ? [lerp(-4, 20, b), lerp(-40, -88, b)] : null, rim: p.light * 0.8, rimC: '255,226,150', breath: br(now) });
        if (b > 0.4) { const hx = X + 9, hy = Y - 91; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx + 22, hy + 6, hx + 34, hy - 18); g.lineTo(hx + 46, hy - 15); g.quadraticCurveTo(hx + 32, hy + 18, hx, hy + 5); g.closePath(); g.fillStyle = '#e6cf9a'; g.fill(); oval(hx + 40, hy - 17, 6.4, 3, '#8a6a44', 0.25); limb([[hx + 14, hy + 3], [hx + 14, hy + 9]], '#a97f4a', 2); oval(X + 24, Y - 86, 4.4, 4.4, FOLK.gideon.skin); }
        if (b < 0.4 && p.light < 0.6 && p.men > 0.02) put(X + 7, Y - 38, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(12, 14, 26, 4); g.lineTo(31, 11); g.quadraticCurveTo(12, 26, -3, 4); g.closePath(); g.fillStyle = '#e6cf9a'; g.fill(); oval(29, 7.4, 2.6, 5, '#8a6a44', -0.6); }); if (b < 0.1 && p.men > 0.02) oval(X + 7, Y - 39, 4, 4, FOLK.gideon.skin);
        dim(0.12 * n); });
    },
    /** 近看：两只手拧羊毛，水流进碗里 */
    wring({ s, now, p }) {
      const v = cam(p, now); wash(['#5a6a94', '#c08a8c', '#f3c79a']); lens(v, 0.4, () => { flat(196, '#b59a6c'); host(196, 0.1, 0, now); });
      lens(v, 1, () => { flat(220, '#cdb283'); oval(200, 292, 300, 40, '#c0a273'); const t = Math.sin(now * 1.6) * 0.12, f = ramp(s, 0.6, 5.6) * p.fill;
        // 碗
        oval(200, 270, 74, 10, 'rgba(70,44,30,.25)'); g.beginPath(); g.moveTo(134, 214); g.quadraticCurveTo(140, 268, 200, 268); g.quadraticCurveTo(260, 268, 266, 214); g.closePath(); g.fillStyle = '#b8683a'; g.fill(); oval(200, 214, 66, 12, '#7a4026'); if (f > 0.02) oval(200, 226 - f * 11, 50 + f * 14, 7 + f * 4, '#bfe0ee'); if (f > 0.3) oval(214, 225 - f * 11, 22, 2.4, 'rgba(255,255,255,.75)'); limb([[148, 240], [200, 250], [252, 240]], '#e9b478', 3);
        for (let n = 0; n < 26; n++) { const u = frac(now * 1.3 + RN[n]); oval(200 + (RN[n + 30] - 0.5) * 34, 142 + u * u * 74, 2, 4.4, `rgba(206,236,250,${0.95 * (1 - ramp(s, 6.4, 8))})`); } limb([[196, 142], [198, 212]], 'rgba(206,236,250,.75)', 4); limb([[206, 142], [205, 212]], 'rgba(206,236,250,.6)', 2.6);
        const arm = (d) => { const a = [200 + d * 250, 50], h = [200 + d * 66, 112 + d * t * 60]; limb([a, h], d < 0 ? FOLK.gideon.skin : '#8f5c3c', 27); limb([a, [lerp(a[0], h[0], 0.5), lerp(a[1], h[1], 0.5)]], d < 0 ? FOLK.gideon.cloth : FOLK.gideon.shade, 40); };
        arm(1); arm(-1); put(200, 116, 1, () => { g.beginPath(); g.moveTo(-68, -16); g.bezierCurveTo(-30, -30, -20, 6, 0, -8); g.bezierCurveTo(24, -26, 34, 2, 68, -18); g.lineTo(68, 16); g.bezierCurveTo(30, 34, 22, 8, 0, 24); g.bezierCurveTo(-24, 34, -34, 10, -68, 18); g.closePath(); g.fillStyle = '#eef0ee'; g.fill(); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(n * 17 - 8, -14); g.quadraticCurveTo(n * 17 + 10, 2, n * 17 + 2, 20); g.strokeStyle = 'rgba(140,150,164,.55)'; g.lineWidth = 3; g.stroke(); } }, t * 0.6);
        for (const d of [-1, 1]) { const x = 200 + d * 70, y = 114 + d * t * 60, c = d < 0 ? FOLK.gideon.skin : '#8f5c3c'; oval(x, y, 19, 21, c); for (let n = 0; n < 4; n++) limb([[x - d * 4, y - 14 + n * 9], [x - d * 20, y - 12 + n * 8.6]], c, 8.4); } });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
