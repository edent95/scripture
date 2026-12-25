// 《出埃及记》第 16 章，「讲成故事」的写法：粮袋空了，百姓埋怨；云里的光；晚上鹌鹑，早晨地上白白一层；一个父亲藏起半碗，长了虫；第六天双份，第七天歇下来；一罐吗哪，四十年。
// 主角是一个没有名字的父亲（和第 15 章里第一个跑去喝苦水的是同一个人），还有他的妻子和孩子。长相与布景在 bible-stage.js；上帝只用光。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { egyptStage } from './egypt-stage.js';

const START = {
  march: { cx: 200, cy: 150, z: 0.85 },
  inside: { cx: 200, cy: 160, z: 1.1, night: 0, lamp: 0 },
  camp: { cx: 180, cy: 140, z: 0.85, night: 0, dusk: 0, dawn: 0, white: 0, dew: 0, fire: 0, quail: 0, beam: 0 },
  egypt: { cx: 130, cy: 160, z: 1.2 },
  meet: { cx: 200, cy: 150, z: 0.95, turn: 0, glory: 0, shout: 0, calm: 0 },
  rise: { cx: 200, cy: 150, z: 1, beam: 0, bow: 0 },
  ground: { cx: 200, cy: 170, z: 1.2, melt: 0 },
  gather: { cx: 200, cy: 150, z: 0.95, two: 0, moses: 0 },
  measure: { cx: 200, cy: 170, z: 1.3 },
  field: { cx: 200, cy: 150, z: 0.85 },
  jar: { cx: 200, cy: 160, z: 1.1, put: 0, beam: 0 },
  years: { cx: 200, cy: 140, z: 0.8 },
  dry: { cx: 200, cy: 150, z: 0.85 },
};
export const BEATS = chain(START, [
  ['离开埃及，整整一个月', 'march', 6, { cx: 190, cy: 128, z: 0.68 }],
  ['他们走进了汛的旷野', 'march', 7, { cx: 262, cy: 176, z: 1.4 }],
  ['背上有鞭痕的那个男人，把粮袋翻过来', 'inside', 7, { cx: 206, cy: 176, z: 2, m: 'shake' }],
  ['他把空袋子叠好', 'inside', 6, { cx: 226, cy: 190, z: 2.4, m: 'fold' }],
  ['孩子饿得睡不着', 'inside', 7, { cx: 226, cy: 184, z: 1.6, night: 1, m: 'awake' }],
  ['怨言从这一顶帐篷', 'camp', 7, { cx: 250, cy: 168, z: 1.15, m: 'talk' }],
  ['那时我们坐在肉锅旁边', 'egypt', 7, { cx: 122, cy: 172, z: 1.5 }],
  ['没有人提那些砖', 'egypt', 8, { cx: 470, cy: 160, z: 1.05 }],
  ['他也在人群里', 'meet', 7, { cx: 196, cy: 164, z: 1.9, shout: 1 }],
  ['我要从天上给你们降下粮食', 'rise', 8, { cx: 200, cy: 118, z: 0.95, beam: 1, bow: 1 }],
  ['百姓要出去，每天', 'rise', 6, { cx: 190, cy: 170, z: 2, beam: 0.8, bow: 0.4 }],
  ['摩西出来见大家', 'meet', 7, { cx: 260, cy: 160, z: 1.4, calm: 1 }],
  ['哪里来的肉', 'meet', 6, { cx: 130, cy: 174, z: 1.7, shout: 0, m: 'murmur' }],
  ['有人转过头', 'meet', 6, { cx: 240, cy: 160, z: 1.2, calm: 0.4, turn: 0.4, m: '' }],
  ['全都转过去了', 'meet', 8, { cx: 90, cy: 116, z: 0.8, turn: 1, glory: 1 }],
  ['我听见了以色列人的怨言', 'meet', 6, { cx: 40, cy: 92, z: 1.15, turn: 1, glory: 1 }],
  ['父亲望着那片光', 'meet', 7, { cx: 192, cy: 160, z: 2.4, turn: 1, glory: 1 }],
  ['一阵扑扑的声音', 'camp', 6, { cx: 230, cy: 110, z: 0.8, dusk: 1, quail: 0.5, m: 'look' }],
  ['盖满了营地', 'camp', 7, { cx: 220, cy: 150, z: 0.95, dusk: 1, quail: 1, m: 'look' }],
  ['它们落在帐篷顶上', 'camp', 7, { cx: 268, cy: 200, z: 2.1, dusk: 1, quail: 1 }],
  ['家家门口都有火光', 'camp', 8, { cx: 256, cy: 182, z: 1.7, dusk: 0, night: 1, quail: 0, fire: 1, m: 'feast' }],
  ['地上湿漉漉的', 'camp', 6, { cx: 200, cy: 178, z: 1.5, night: 0, dawn: 1, dew: 1, fire: 0, m: 'door' }],
  ['太阳出来，露水散了', 'camp', 7, { cx: 260, cy: 140, z: 0.75, dawn: 0.4, dew: 0, white: 1, m: 'door' }],
  ['用手指碰了碰', 'ground', 6, { cx: 236, cy: 186, z: 1.7 }],
  ['整个营地的人', 'gather', 7, { cx: 200, cy: 160, z: 1.05, m: 'ask' }],
  ['这就是耶和华给你们吃的粮食', 'gather', 6, { cx: 300, cy: 156, z: 1.7, moses: 1 }],
  ['各人要按自己的饭量捡', 'gather', 7, { cx: 160, cy: 166, z: 1.1, m: 'pick', moses: 0 }],
  ['有个老人弯不下腰', 'gather', 6, { cx: 66, cy: 178, z: 2.1 }],
  ['捡得多的没有剩', 'measure', 8, { cx: 200, cy: 190, z: 1.75 }],
  ['谁也不可把它留到早晨', 'gather', 6, { cx: 330, cy: 146, z: 2.2, moses: 1, m: 'ask' }],
  ['碗里还剩下半碗', 'inside', 8, { cx: 200, cy: 172, z: 1.6, night: 1, lamp: 1, m: 'half' }],
  ['他还记得那只空袋子', 'inside', 7, { cx: 190, cy: 176, z: 3, night: 1, lamp: 1 }],
  ['他把碗藏在毯子底下', 'inside', 6, { cx: 170, cy: 196, z: 2.1, night: 1, lamp: 0.4, m: 'hide' }],
  ['他是被臭味熏醒的', 'inside', 7, { cx: 184, cy: 218, z: 2.7, night: 0, lamp: 0, m: 'worm' }],
  ['摩西知道了', 'camp', 6, { cx: 330, cy: 166, z: 1.6, dawn: 0.5, white: 0.6, m: 'angry' }],
  ['父亲端着碗出去倒掉', 'camp', 8, { cx: 240, cy: 160, z: 1.2, dawn: 0.5, white: 1, m: 'tip' }],
  ['太阳一热', 'ground', 7, { cx: 190, cy: 200, z: 2, melt: 1 }],
  ['家家都捡了双份', 'gather', 7, { cx: 250, cy: 160, z: 1.15, two: 1, moses: 1, m: 'tell' }],
  ['明天是完全歇息的日子', 'gather', 6, { cx: 318, cy: 156, z: 2, two: 1, moses: 1 }],
  ['你们要烤的就烤', 'camp', 7, { cx: 280, cy: 170, z: 1.3, dusk: 0.8, fire: 1, m: 'cook' }],
  ['父亲手里的勺子停住了', 'camp', 6, { cx: 256, cy: 186, z: 2.7, m: 'stop' }],
  ['放在枕头边', 'inside', 8, { cx: 190, cy: 186, z: 1.8, night: 1, lamp: 0.25, m: 'lid' }],
  ['他揭开盖子', 'inside', 7, { cx: 186, cy: 204, z: 2.8, night: 0, lamp: 0, m: 'open' }],
  ['今天你们吃这个吧', 'inside', 7, { cx: 204, cy: 172, z: 1.4, m: 'eat' }],
  ['还是有人提着篮子出去了', 'camp', 6, { cx: 330, cy: 160, z: 1, m: 'leave' }],
  ['他的手也搭在篮子上', 'camp', 6, { cx: 196, cy: 186, z: 2.5, m: 'tempt' }],
  ['连石头都翻开看了', 'field', 7, { cx: 200, cy: 170, z: 1.15 }],
  ['要到几时呢', 'rise', 7, { cx: 196, cy: 140, z: 1.4, beam: 1, bow: 0.2 }],
  ['耶和华把安息日赐给了你们', 'camp', 7, { cx: 260, cy: 110, z: 0.7, beam: 0.8, m: 'rest' }],
  ['提着空篮子的人回来了', 'camp', 7, { cx: 330, cy: 172, z: 1.3, beam: 0, m: 'back' }],
  ['父亲在孩子旁边坐下', 'camp', 8, { cx: 222, cy: 198, z: 1.9, m: 'rest' }],
  ['给它起了个名字', 'ground', 6, { cx: 150, cy: 196, z: 1.9, bowl: 1 }],
  ['孩子把手指也舔干净了', 'inside', 6, { cx: 256, cy: 186, z: 2.4, m: 'lick' }],
  ['你拿一个罐子', 'jar', 7, { cx: 200, cy: 166, z: 1.35 }],
  ['让以后的人也看见', 'jar', 7, { cx: 246, cy: 180, z: 2.3, put: 1, beam: 1 }],
  ['吃吗哪吃了四十年', 'years', 9, { cx: 200, cy: 130, z: 0.72, m: 'time' }],
  ['孩子长大了', 'years', 7, { cx: 206, cy: 188, z: 1.7, m: 'grown' }],
  ['再也没有藏过碗', 'years', 7, { cx: 122, cy: 194, z: 1.9, m: 'old' }],
  ['帐篷收起来', 'march', 6, { cx: 210, cy: 150, z: 1 }],
  ['而下一个扎营的地方', 'dry', 8, { cx: 220, cy: 176, z: 1.4 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const WHO = ['man2', 'woman', 'elder', 'woman2', 'brother', 'brother2', 'reuben', 'leah', 'gideon', 'hannah'].map((n) => FOLK[n]);
const MORE = { oldman: { ...FOLK.man, hair: '#e6dfd2', beard: 1 }, grown: { ...FOLK.child, gown: 1, hair: '#2a1a18' }, kid2: { ...FOLK.child, top: '#6f9f8a', cloth: '#6f9f8a', shade: '#527d6a', sash: '#e8cf9a' } };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = egyptStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, sheep, donkey, wash, rock, bush, tent, staff, blaze, oil, jar } = S;
  const flick = (now, n) => 0.9 + 0.1 * Math.sin(now * 7 + n * 2);
  /** 远处的一个人 */
  const mini = (x, y, k, i, { arms = 0, face = 1, step = null, bag = 0 } = {}) => { const c = WHO[((i % 10) + 10) % 10], b = step === null ? 0 : Math.abs(Math.sin(step)) * 3; put(x, y - b * k, k, () => { const w = step === null ? 0 : Math.sin(step) * 5; if (arms <= 0.05) for (const e of [-1, 1]) limb([[e * 8, -72], [e * 14, -54], [e * (11 - w * 0.6), -38]], c.shade, 6); else for (const e of [-1, 1]) limb([[e * 8, -72], [e * (14 + arms * 2), lerp(-50, -92, arms)], [e * lerp(12, 11, arms), lerp(-44, -112, arms)]], c.cloth, 7); poly([[-9, -78], [9, -78], [15 + w, 0], [-15 + w, 0]], c.cloth); poly([[-9, -78], [-2, -78], [-6 + w, 0], [-15 + w, 0]], c.shade); limb([[-10, -48], [11, -48]], c.sash, 5); oval(0, -90, 10, 12, c.wrap ?? c.hair); oval(3, -89, 7.6, 9, c.skin); if (bag) basket(18, -26, 0.7, bag - 1); }, 0, face); };
  /** 编的篮子，底在 (x, y)；f 里面装了多少 */
  const basket = (x, y, k = 1, f = 0) => put(x, y, k, () => { g.beginPath(); g.arc(0, -20, 17, Math.PI, 0); g.strokeStyle = '#8a5a34'; g.lineWidth = 3; g.stroke(); oval(0, -20, 19, 5, '#5f4028'); if (f > 0.02) { oval(0, -20 - f * 3, 17, 4 + f * 7, '#f7f2e4'); for (let n = 0; n < 8; n++) oval(-12 + n * 3.4, -21 - f * (4 + 5 * Math.sin((n / 7) * Math.PI)), 2.4, 1.5, n % 2 ? '#fffdf4' : '#dfd8c2'); } poly([[-19, -20], [19, -20], [14, 0], [-14, 0]], '#c08a4c'); for (const v of [-15, -8]) limb([[-17.4 - v * 0.1, v], [17.4 + v * 0.1, v]], '#93622f', 2); for (let n = -2; n <= 2; n++) limb([[n * 7, -19], [n * 5.4, -1]], 'rgba(110,70,34,.5)', 1.6); limb([[-19, -20], [19, -20]], '#dcae6c', 3); });
  /** 碗；f 装了多少，worm 生虫，lid 盖着一只反扣的盘子 */
  const bowl = (x, y, k = 1, { f = 0, worm = 0, lid = 0, now = 0 } = {}) => put(x, y, k, () => { oval(0, -11, 15, 4.4, '#6d3f28'); if (f > 0.02) { oval(0, -11 - f * 1.6, 13.4, 3.4 + f * 3, mix('#f7f2e4', '#b9b27c', worm)); for (let n = 0; n < 9; n++) oval(-10 + n * 2.5, -11.6 - f * (1.6 + 2.6 * Math.sin((n / 8) * Math.PI)), 1.8, 1.1, mix(n % 2 ? '#ffffff' : '#ded6be', n % 2 ? '#cfc88e' : '#8f8a58', worm)); } if (worm > 0.05) for (let n = 0; n < 5; n++) { const q = []; for (let m = 0; m < 6; m++) q.push([-9 + n * 4.4 + m * 1.1 - 2, -14 - (n % 2) * 1.6 + Math.sin(now * 4 + n * 2 + m * 1.2) * 1]); limb(q, n % 2 ? '#e8d6a8' : '#d9a888', 1.7); } g.beginPath(); g.moveTo(-15, -11); g.quadraticCurveTo(-12, 0, -5, 0); g.lineTo(5, 0); g.quadraticCurveTo(12, 0, 15, -11); g.quadraticCurveTo(0, -5.4, -15, -11); g.closePath(); g.fillStyle = '#b8683c'; g.fill(); limb([[-12.6, -6], [0, -2.6], [12.6, -6]], '#e0a468', 1.6); if (lid > 0.02) { oval(0, -13, 16, 4, '#8f4f2c'); oval(0, -14.4, 14, 3.4, '#a85f36'); box(-4, -19, 8, 4, '#8f4f2c', 2); } });
  const quail = (x, y, k, now, fly, i = 0) => put(x, y, k, () => { if (fly) { const w = Math.sin(now * 17 + i * 2); oval(0, 0, 9, 5.6, '#a87a4c'); oval(9, -3, 4, 3.6, '#8a5f3a'); poly([[12, -3], [16, -2], [12, -1]], '#4a3328'); poly([[-4, -2], [4, -2], [-3, -4 - 14 * w], [-9, -3 - 11 * w]], '#7d5636'); poly([[-8, 0], [-14, -1], [-9, 3]], '#7d5636'); } else { const q = Math.max(0, Math.sin(now * 1.7 + i * 2.1)); limb([[-1, -3], [-1, 0]], '#c98a4a', 1.4); limb([[3, -3], [3, 0]], '#c98a4a', 1.4); oval(0, -8, 9.6, 6.8, '#a87a4c'); oval(-3, -9, 6.4, 4.4, '#7d5636'); oval(3, -6, 5, 4, '#d9b27c'); const hy = lerp(-15, -5, q * q); oval(9, hy, 3.9, 3.7, '#8a5f3a'); limb([[8, hy - 1.6], [12, hy - 1]], '#f0e0bc', 1.2); poly([[12, hy], [15.6, hy + 1], [12, hy + 1.8]], '#4a3328'); } }, 0, i % 2 ? -1 : 1);
  /** 地上白白一层：w 有多少。从 y0 往下铺 */
  const frost = (y0, w, k = 1) => { if (w <= 0.01) return; fade(w, () => { for (let n = 0; n < 60; n++) { const r = RN[n + 120], y = y0 + r * r * 90; oval(-620 + ((n * 97) % 1640), y, (26 + r * 60) * k, (2.4 + r * 5) * k, n % 3 ? 'rgba(252,248,236,.75)' : 'rgba(240,234,216,.8)'); } for (let n = 0; n < 130; n++) { const r = RN[n + 200], y = y0 + r * r * 86; oval(-300 + RN[n + 330] * 1000, y, 1.4 + r * 2, 0.9 + r, n % 2 ? '#ffffff' : '#e3dcc6'); } }); };
  /** 荒地：石头山，沙 */
  const waste = (v, now, { dusk = 0, night = 0, dawn = 0, hot = 0, go = 0, y = 226 } = {}) => {
    sky('day', v, now, { hills: null }); fade(hot, () => { wash(['#cf9250', '#eab96c', '#f8e2a8']); lens(v, 0.14, () => { glow(290, 20, 170, 0.9, '255,244,200'); oval(290, 20, 20, 20, '#fffbe6'); }); }); fade(dawn, () => sky('dawn', v, now, { hills: null, sun: [330, 150, 15] })); fade(dusk, () => sky('dusk', v, now, { hills: null, sun: [330, 140, 16] })); fade(night, () => sky('night', v, now, { hills: null, sun: [320, 26, 12] }));
    const N = (c, d) => mix(c, d, Math.max(night, dusk * 0.45));
    lens(v, 0.28, () => { g.save(); g.translate(-((go * 5) % 560), 0); poly([[-2000, 1100], ...Array.from({ length: 60 }, (_, n) => [-1500 + n * 70, 190 - [10, 46, 58, 26, 40, 66, 30, 8][n % 8]]), [2700, 1100]], N('#b48a78', '#2b2a52')); g.restore(); }); lens(v, 0.45, () => { g.save(); g.translate(-((go * 10) % 480), 0); poly([[-2000, 1100], ...Array.from({ length: 60 }, (_, n) => [-1500 + n * 80, 208 - [6, 24, 34, 12, 28, 10][n % 6]]), [3300, 1100]], N('#a07660', '#24234a')); g.restore(); });
    lens(v, 1, () => { flat(y - 10, N('#d8b488', '#3b3762')); flat(y + 18, N('#caa274', '#322f58')); for (let n = 0; n < 40; n++) { const x = -700 + ((((n * 47 - go * 22) % 1880) + 1880) % 1880), yy = y + RN[n] * 62; if (n % 7 === 0) rock(x, yy, 0.35 + RN[n + 9] * 0.35, N('#a98468', '#454070'), N('#8a694f', '#343058')); else oval(x, yy, 6, 1.5, N('#b58f64', '#2a284c')); } });
  };
  /** 跪着往地上捡 */
  const stoop = (who, x, y, now, n = 0, o = {}) => { const q = Math.sin(now * 3 + n * 1.9); person(who, x, y, { sit: 1, seat: 22, lean: 0.72 + q * 0.06, nod: 0.3, h1: [45 + q * 4, -7 - Math.max(0, q) * 9], h2: [36 - q * 4, -8 - Math.max(0, -q) * 8], ...o }); };

  return {
    /** 走进旷野；最后又上路 */
    march({ now, p }) {
      const v = cam(p, now); waste(v, now, { go: now, hot: 0.25 }); lens(v, 1, () => { const st = now * 5; for (let n = 0; n < 20; n++) mini(-60 - n * 24, 226 + (n % 3) * 7, 0.6 + (n % 3) * 0.07, n, { step: st + n }); sheep(212, 226, 0.8, now); sheep(236, 228, 0.8, now + 2, '#dccfb8'); person('man', 40, 242, { step: st + 1, lean: 0.12, h2: [-10, -70] }); put(24, 176, 1, () => { oval(0, 0, 13, 17, '#a87c4c'); limb([[2, -15], [10, -19]], '#6b4a30', 3); }); donkey(118, 240, 1.2, now, { load: 1, go: 1 }); person('woman', 176, 246, { step: st, h1: [20, -44] }); person('child', 198, 247, { k: 0.62, step: st + 1, h2: [-18, -66] }); person('aaron', 256, 240, { step: st + 3 }); person('mosesold', 312, 244, { step: st + 2, h1: [18, -58] }); staff(330, 244, 96); });
    },
    /** 帐棚里面。m：shake 抖空袋子 · fold 叠起来 · awake 睡不着 · half 半碗 · hide 藏 · worm 长虫 · lid 盖好放枕边 · open 揭开 · eat 一起吃 · lick 舔手指 */
    inside({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, nt = p.night, D = (a, b) => mix(a, b, nt * (1 - p.lamp * 0.35)); wash([D('#5a4238', '#17152c'), D('#7a5a48', '#221d38'), D('#8f6c54', '#2b2440')]);
      lens(v, 0.8, () => { for (let n = -9; n < 15; n++) { const x = n * 46; poly([[200 + (x - 200) * 0.35, -120], [200 + (x - 180) * 0.35, -120], [x + 24, 232], [x, 232]], D('#6b4e40', '#1d1a32')); } limb([[-1500, 60], [1900, 60]], D('#a37a56', '#3a3048'), 2); 
        // 门：外面的天
        poly([[318, 232], [330, 96], [388, 84], [410, 232]], nt > 0.5 ? '#2a3364' : '#f3d9a4'); poly([[318, 232], [326, 200], [402, 200], [410, 232]], nt > 0.5 ? '#2f2d56' : '#e2bd88'); if (nt > 0.5) for (let n = 0; n < 8; n++) oval(338 + RN[n] * 50, 104 + RN[n + 9] * 70, 0.9, 0.9, '#f0ecff'); poly([[318, 232], [330, 96], [342, 92], [334, 232]], D('#8a6448', '#2b2540')); poly([[410, 232], [388, 84], [398, 82], [430, 232]], D('#8a6448', '#2b2540')); });
      if (nt < 0.5) lens(v, 1, () => poly([[330, 232], [424, 232], [330, 292], [190, 292]], `rgba(255,232,180,${0.2 * (1 - nt)})`));
      lens(v, 1, () => {
        flat(228, D('#8a6a4c', '#28233e')); poly([[60, 236], [330, 236], [372, 290], [20, 290]], D('#a8483c', '#43284a')); for (const y of [244, 262, 280]) limb([[56 - (y - 236) * 0.7, y], [334 + (y - 236) * 0.7, y]], D('#e0b060', '#6a5168'), 2); limb([[92, 232], [92, -160]], D('#7d5a3c', '#2f2740'), 7);
        jar(48, 236, 1, D('#b8683c', '#4a3048')); basket(20, 240, 1, 0); const lamp = p.lamp; if (lamp > 0.05) { limb([[120, 236], [120, 214]], '#5a3d2c', 5); box(108, 210, 24, 5, '#7d5a3c', 2); oil(120, 209, 0.9, now, lamp); glow(170, 180, 170, 0.35 * lamp * flick(now, 1), '255,190,110'); }
        // 挂着的空袋子
        const sackAt = m !== 'shake' && m !== 'fold'; if (sackAt) { limb([[78, 112], [106, 112]], D('#5a3d2c', '#231d34'), 3); poly([[82, 113], [103, 113], [101, 146], [84, 146]], D('#b8925e', '#5c4a5a')); limb([[83, 130], [102, 130]], D('#987445', '#4a3c50'), 2); }
        const lying = (x, y, c, h, turn, k = 1, skin = '#b57c55') => put(x, y, k, () => { const q = Math.sin(turn) * 3; oval(-38, -7, 17, 7, D('#e6d8b8', '#6a6480')); oval(-34, -14, 10.5, 9.6, h); oval(-31 + q, -13, 7.6, 8, skin); g.beginPath(); g.moveTo(-24, 0); g.quadraticCurveTo(-26, -19, -8, -19 + q * 0.6); g.quadraticCurveTo(16, -24 - q, 34, -15); g.quadraticCurveTo(52, -10, 54, 0); g.closePath(); g.fillStyle = c; g.fill(); limb([[-6, -16], [6, -2]], 'rgba(0,0,0,.14)', 2.4); limb([[20, -17 - q * 0.5], [30, -2]], 'rgba(0,0,0,.14)', 2.4); }), blanket = D('#4f7f8a', '#33506e');
        if (m === 'shake') { const j = Math.sin(now * 9) * 3 * ramp(s, 0.4, 1) * (1 - ramp(s, 4.6, 5.6)); person('man', 170, 252, { nod: 0.42, lean: 0.08, h1: [36, -72 + j], h2: [26, -78 + j] }); poly([[192, 172 + j], [212, 174 + j], [218, 218 + j * 1.6], [190, 220 + j * 1.6]], '#b8925e'); poly([[205, 173 + j], [212, 174 + j], [218, 218 + j * 1.6], [208, 219 + j * 1.6]], '#987445'); limb([[190, 220 + j * 1.6], [204, 217 + j * 1.6], [218, 218 + j * 1.6]], '#d8b484', 3); for (let n = 0; n < 16; n++) { const q = (((now * 0.6 + RN[n]) % 1) + 1) % 1; oval(192 + RN[n + 20] * 24 + Math.sin(q * 4 + n) * 5, 221 + q * 32, 1.4 + q * 2, 1 + q, `rgba(236,220,190,${0.8 * (1 - q)})`); } person('child', 252, 254, { k: 0.66, face: -1, nod: 0.05, h1: [14, -44], h2: [8, -46] }); person('woman', 296, 246, { face: -1, sit: 1, seat: 20, nod: 0.2 }); }
        if (m === 'fold') { person('man', 190, 256, { sit: 1, seat: 22, lean: 0.24, nod: 0.45, h1: [36, -34], h2: [30, -28] }); poly([[208, 226], [238, 224], [240, 233], [209, 235]], '#b8925e'); limb([[209, 230], [239, 228]], '#987445', 2); person('child', 262, 256, { k: 0.68, face: -1, sit: 1, seat: 14, nod: -0.1, h1: [18, -24], h2: [13, -22] }); }
        if (m === 'awake') { lying(258, 262, blanket, '#2a1a18', now * 1.6, 0.8); lying(306, 246, D('#a86a7a', '#5a4468'), '#dcb0ba', 0, 1); person('man', 150, 262, { sit: 1, seat: 10, lean: 0.1, nod: 0.3 + Math.sin(now * 0.7) * 0.04, h1: [24, -22], h2: [18, -20] }); }
        if (m === 'half') { lying(276, 264, blanket, '#2a1a18', 0, 0.8); lying(318, 246, D('#a86a7a', '#5a4468'), '#dcb0ba', 0, 1); person('man', 168, 262, { sit: 1, seat: 12, lean: 0.16, nod: 0.4, h1: [31, -50], h2: [27, -48], breath: Math.sin(now * 1.2) }); bowl(201, 212, 1, { f: 0.55 }); }
        if (m === 'hide') { const u = ramp(s, 0.8, 2.8), c = ramp(s, 2.6, 4); lying(276, 264, blanket, '#2a1a18', 0, 0.8); lying(318, 246, D('#a86a7a', '#5a4468'), '#dcb0ba', 0, 1); person('man', 140, 262, { sit: 1, seat: 14, lean: 0.2 + 0.36 * u, nod: 0.34, h1: [lerp(31, 48, u), lerp(-48, -18, u)], h2: [lerp(27, 42, u), lerp(-46, -14, u)] }); bowl(lerp(173, 192, u), lerp(214, 262, u), 1, { f: 0.55 }); g.beginPath(); g.moveTo(230, 266); g.quadraticCurveTo(lerp(226, 196, c), lerp(252, 234, c), lerp(222, 172, c), lerp(258, 250, c)); g.quadraticCurveTo(lerp(222, 164, c), 262, lerp(220, 168, c), 266); g.closePath(); g.fillStyle = D('#8f7a4c', '#5c5468'); g.fill(); }
        if (m === 'worm') { person('man', 150, 262, { sit: 1, seat: 14, lean: -0.06, nod: 0.3, h1: [15, -66], h2: [34, -26] }); poly([[150, 266], [178, 250], [196, 264], [190, 268]], '#8f7a4c'); bowl(212, 262, 1.25, { f: 0.6, worm: 1, now }); for (let n = 0; n < 3; n++) { const q = []; for (let k = 0; k < 9; k++) q.push([203 + n * 9 + Math.sin(k * 0.9 + now * 2 + n) * 3, 238 - k * 4]); limb(q, 'rgba(150,160,90,.5)', 2.2); } lying(290, 262, blanket, '#2a1a18', 0, 0.8); }
        if (m === 'lid') { const w = ramp(Math.sin(now * 0.75), 0.1, 0.8); lying(286, 264, blanket, '#2a1a18', 0, 0.8); lying(322, 246, D('#a86a7a', '#5a4468'), '#dcb0ba', 0, 1); person('man', 148, 264, { sit: 1, seat: 12, lean: 0.2 + 0.5 * w, nod: 0.3 + 0.2 * w, h1: [lerp(24, 42, w), lerp(-20, -18, w)], h2: [18, -16] }); oval(204, 263, 24, 6, D('#e6d8b8', '#6a6480')); bowl(204, 259, 1.1, { f: 0.7, lid: 1 }); }
        if (m === 'open') { const u = ramp(s, 0.6, 2); person('man', 150, 262, { sit: 1, seat: 14, lean: 0.34, nod: 0.4, h1: [lerp(44, 40, u), lerp(-24, -46, u)], h2: [34, -16] }); glow(206, 246, 46, 0.4 * u, '255,250,224'); oval(206, 264, 24, 6, '#e6d8b8'); bowl(206, 260, 1.2, { f: 0.75 }); const lx = lerp(206, 194, u), ly = lerp(258, 226, u); put(lx, ly, 1.2, () => { oval(0, -13, 16, 4, '#8f4f2c'); oval(0, -14.4, 14, 3.4, '#a85f36'); }, -0.5 * u); lying(290, 262, blanket, '#2a1a18', 0, 0.8); }
        if (m === 'eat') { const q = Math.sin(now * 1.5); person('man', 140, 258, { sit: 1, seat: 14, lean: 0.12, nod: 0.14, h1: [lerp(34, 18, ramp(q, 0, 1)), lerp(-22, -58, ramp(q, 0, 1))], h2: [24, -20] }); person('woman', 282, 254, { face: -1, sit: 1, seat: 14, lean: 0.1, nod: 0.12, h1: [lerp(36, 18, ramp(-q, 0, 1)), lerp(-22, -58, ramp(-q, 0, 1))], h2: [22, -20] }); person('child', 210, 250, { k: 0.66, sit: 1, seat: 14, nod: 0.1, h1: [lerp(24, 16, ramp(Math.sin(now * 2.3), 0, 1)), lerp(-20, -58, ramp(Math.sin(now * 2.3), 0, 1))], h2: [20, -20] }); bowl(196, 270, 1.3, { f: 0.8 }); bowl(236, 270, 1.1, { f: 0.5 }); }
        if (m === 'lick') { const q = Math.sin(now * 2.4) * 2; person('child', 250, 262, { k: 1, sit: 1, seat: 14, nod: 0.05, h1: [15, -59 + q], h2: [24, -22] }); bowl(276, 246, 1, { f: 0 }); person('man', 176, 258, { sit: 1, seat: 14, lean: 0.08, nod: 0.12, h1: [24, -24] }); }
      });
      if (nt > 0.02) fade(nt * (0.32 - p.lamp * 0.24), () => { g.fillStyle = '#0c0c2c'; g.fillRect(-1600, -900, 3800, 2400); });
    },
    /** 营地，自家帐棚在左边 */
    camp({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, nt = p.night, dk = Math.max(nt, p.dusk * 0.4); waste(v, now, { night: nt, dusk: p.dusk, dawn: p.dawn });
      if (p.beam) lens(v, 1, () => above(250, 190, p.beam, now));
      lens(v, 0.75, () => { [[-330, 1], [-190, 0], [360, 0], [480, 1], [600, 0], [720, 1], [250, 1]].forEach(([x, c], n) => { tent(x, 222, 1.05, nt * 0.8, c ? '#5a463e' : '#4a3a40', c ? '#42322e' : '#352a32'); if (p.fire > 0.05) blaze(x + 100, 228, 12 * p.fire, 20 * p.fire, now + n); }); });
      lens(v, 1, () => {
        frost(222, p.white); if (p.dew > 0.02) fade(p.dew, () => { for (let n = 0; n < 60; n++) { const r = RN[n + 80], q = 0.5 + 0.5 * Math.sin(now * 2 + n); oval(-160 + RN[n + 160] * 760, 226 + r * 62, 26 * r + 8, 2 + r * 2, 'rgba(196,224,232,.35)'); oval(-160 + RN[n + 240] * 760, 226 + r * 62, 1.6, 1.6, `rgba(255,255,255,${0.4 + 0.6 * q})`); } });
        tent(84, 238, 2.3, Math.max(nt * 0.7, 0));
        // 火和锅
        if (p.fire > 0.03 || m === 'talk' || m === 'look') { for (const u of [-13, 0, 13]) rock(306 + u, 250, 0.32, '#8a7462', '#6d5a4c'); if (p.fire > 0.03) blaze(306, 246, 24 * p.fire, 30 * p.fire, now); if (m !== 'cook' && m !== 'stop') { limb([[288, 250], [300, 208]], '#5a3d2c', 3); limb([[324, 250], [312, 208]], '#5a3d2c', 3); oval(306, 222, 13, 9, '#4a3a38'); oval(306, 215, 12, 3, m === 'feast' ? '#8a5a34' : '#2a2226'); } }
        // 鹌鹑
        const Q = p.quail; if (Q > 0.02) { for (let n = 0; n < 46; n++) { const tx = -170 + RN[n] * 720, onTent = n % 5 === 0, ty = onTent ? 238 - (tx > 0 && tx < 200 ? 108 - Math.abs(tx - 80) * 0.36 : 0) : 230 + RN[n + 50] * 52, X = onTent && !(tx > 0 && tx < 200) ? 30 + RN[n + 7] * 110 : tx, Y = onTent ? 238 - 2.3 * (44 + (X < 84 ? -(33 - X) * 0 : 0)) + Math.abs(X - 60) * 0.12 : ty, land = ramp(Q, 0.5 + RN[n + 100] * 0.3, 0.72 + RN[n + 100] * 0.28); if (land >= 0.99) quail(X, Y, 0.9, now, 0, n); else { const w = now * 0.16 + RN[n + 150], fx = 560 - (((w % 1) + 1) % 1) * 760, fy = 40 + RN[n + 200] * 110 + Math.sin(now * 2 + n) * 5; quail(lerp(fx, X, land), lerp(fy, Y - 5, land), 0.85, now, 1, 1); } } }
        const F = (x, y, o = {}) => person('man', x, y, o), C = (x, y, o = {}) => person('child', x, y, { k: 0.64, ...o });
        if (m === 'talk') { const t = Math.sin(now * 2.4); person('man2', 224, 250, { h1: [28, -62 + t * 5], h2: [16, -52] }); F(270, 246, { face: -1, h1: [22, -56 - t * 4], nod: 0.08 }); person('woman2', 366, 250, { h1: [26, -66 - t * 5] }); person('brother', 408, 246, { face: -1, h1: [24, -58 + t * 5], h2: [18, -70] }); person('elder', 452, 252, { face: -1, nod: 0.15 }); for (let n = 0; n < 9; n++) mini(180 + n * 44, 224, 0.5, n, { face: n % 2 ? 1 : -1 }); }
        if (m === 'look') { F(230, 252, { nod: -0.4, h1: [20, -104] }); C(268, 256, { nod: -0.45, h1: [20, -104 + Math.sin(now * 3) * 4], h2: [8, -100] }); person('woman', 350, 250, { nod: -0.35, face: -1, h1: [16, -56] }); for (let n = 0; n < 8; n++) mini(390 + n * 34, 230 + (n % 2) * 8, 0.6, n, { arms: n % 3 ? 0 : 0.8 }); }
        if (m === 'feast') { F(236, 258, { sit: 1, seat: 14, lean: -0.05, nod: 0.28, h1: [28, -34], h2: [14, -20], breath: Math.sin(now * 1.1) }); put(268, 260, 1, () => { person('child', 0, 0, { k: 0.66, face: -1, sit: 1, seat: 12, lean: 0.42, nod: 0.5, h1: [18, -12], h2: [14, -10], breath: Math.sin(now * 0.9) * 0.8 }); }); person('woman', 372, 256, { face: -1, sit: 1, seat: 14, h1: [lerp(36, 20, 0.5 + 0.5 * Math.sin(now * 1.4)), lerp(-30, -58, 0.5 + 0.5 * Math.sin(now * 1.4))] }); for (let n = 0; n < 3; n++) { limb([[330 + n * 5, 252], [318 + n * 3, 224 - n * 2]], '#6d4a34', 2); oval(319 + n * 3, 226 - n * 2, 5, 3.6, '#a8623a'); } for (let n = 0; n < 7; n++) mini(420 + n * 34, 232, 0.6, n, { face: -1 }); }
        if (m === 'door') { F(202, 250, { nod: 0.4, lean: 0.14, h1: [22, -48], h2: [-16, -62] }); if (p.white > 0.3) C(256, 254, { nod: 0.4, lean: 0.2, h1: [22, -36] }); }
        if (m === 'angry') { const t = Math.sin(now * 5) * 4; person('mosesold', 372, 252, { face: -1, lean: 0.12, h1: [36, -82 + t], h2: [20, -50] }); person('man2', 300, 250, { nod: 0.5, h1: [32, -46], h2: [26, -44] }); bowl(330, 209, 0.9, { f: 0.5, worm: 1, now }); person('woman2', 262, 246, { nod: 0.4 }); F(222, 254, { nod: 0.5, h1: [31, -46], h2: [26, -44] }); bowl(252, 213, 0.9, { f: 0.5, worm: 1, now }); person('brother2', 440, 246, { face: -1, nod: 0.3 }); }
        if (m === 'tip') { const u = ramp(s, 0.6, 1.8), l = ramp(s, 3.4, 5); F(232, 254, { lean: 0.2 * u * (1 - l), nod: lerp(0.42 * u, -0.12, l), h1: [35, lerp(-50, -44, u)], h2: [28, -48] }); put(268, lerp(212, 214, u), 1, () => bowl(0, 0, 1, { f: 0.5 * (1 - u), worm: 1, now }), 1.9 * u); if (u > 0.3 && l < 0.4) for (let n = 0; n < 12; n++) { const q = (((s * 1.3 + n / 12) % 1) + 1) % 1; oval(282 + Math.sin(n) * 5, 216 + q * 38, 2.6, 1.8, `rgba(150,144,92,${1 - q * 0.6})`); } fade(u, () => oval(284, 257, 14 * u, 3 * u, '#8f8a58')); C(190, 256, { nod: 0.05 }); }
        if (m === 'cook' || m === 'stop') { const st = m === 'stop'; box(286, 232, 40, 5, '#3a2f2e', 2); limb([[290, 252], [290, 234]], '#3a2f2e', 3); limb([[322, 252], [322, 234]], '#3a2f2e', 3); g.beginPath(); g.moveTo(290, 216); g.quadraticCurveTo(290, 233, 299, 233); g.lineTo(313, 233); g.quadraticCurveTo(322, 233, 322, 216); g.closePath(); g.fillStyle = '#8f4f2c'; g.fill(); oval(306, 216, 16, 4.4, '#f1ead6'); const a = st ? 0 : now * 2.4, hx = 296 + Math.cos(a) * 5, hy = 194 + Math.sin(a) * 2; limb([[hx, hy], [306 + Math.cos(a) * 8, 217]], '#8a5a34', 3.4); F(252, 258, { sit: 0, lean: 0.24, nod: st ? -0.12 : 0.34, h1: [hx - 254, hy - 258] }); C(212, 258, { nod: st ? 0 : 0.1 }); person('woman', 382, 256, { face: -1, sit: 1, seat: 20, lean: 0.5, nod: 0.3, h1: [44 + Math.sin(now * 4) * 3, -20], h2: [36, -18] }); oval(342, 244, 17, 5, '#8a7462'); oval(342, 241, 13, 3.6, '#f3e6c4'); for (let n = 0; n < 5; n++) { const q = (((now * 0.35 + n / 5) % 1) + 1) % 1; oval(306 + Math.sin(q * 6 + n) * 6, 210 - q * 50, 4 + q * 6, 4 + q * 5, `rgba(255,250,236,${0.35 * (1 - q)})`); } }
        if (m === 'leave') { [['man2', 0], ['brother2', 1], ['woman2', 2]].forEach(([w, n]) => { const x = 300 + n * 52 + Math.min(s, 6) * 16; person(w, x, 250 - n * 3, { step: now * 5 + n, h1: [20, -40] }); basket(x + 20, 250 - n * 3 - 18, 0.8, 0); }); F(200, 252, { h1: [18, -44] }); basket(226, 254, 1, 0); C(160, 256, {}); }
        if (m === 'tempt') { const u = ramp(s, 3.6, 5); F(184, 252, { nod: lerp(0.32, 0.02, u), lean: 0.1 * (1 - u), h1: [lerp(30, 8, u), lerp(-43, -40, u)] }); basket(218, 254, 1.4, 0); C(146, 256, { nod: -0.15 }); }
        if (m === 'back') { [['man2', 0], ['brother2', 1], ['woman2', 2]].forEach(([w, n]) => { const x = 350 + n * 54 + Math.max(0, 5 - s) * 14, st = s < 5 ? now * 4 + n : null; person(w, x, 250 - n * 3, { face: -1, step: st, nod: 0.36, h1: [18, -40] }); basket(x - 20, 250 - n * 3 - 18, 0.8, 0); }); F(214, 256, { sit: 1, seat: 14, h1: [24, -24] }); sheep(282, 262, 1.15, now, '#f2ead9', 1, 0.8 + 0.2 * Math.sin(now * 3)); sheep(318, 272, 1.1, now + 2, '#dccfb8', -1, 0.8 + 0.2 * Math.sin(now * 3 + 1)); }
        if (m === 'rest') { F(204, 258, { sit: 1, seat: 14, lean: -0.1, nod: -0.04, h1: [24, -24], h2: [-20, -8], breath: Math.sin(now * 1.1) * 1.5 }); C(246, 260, { sit: 1, seat: 12, h1: [26, -20 + Math.sin(now * 2) * 3], h2: [22, -14] }); for (let n = 0; n < 3; n++) rock(268 + n * 7, 262, 0.18, '#d8c0a0', '#b89a78'); person('woman', 336, 254, { face: -1, sit: 1, seat: 14, nod: 0.1 }); sheep(396, 254, 1, now, '#f2ead9', 1, 0.8); sheep(432, 262, 1, now + 2, '#dccfb8', -1, 0.7); for (let n = 0; n < 6; n++) sheep(500 + n * 30, 236 + (n % 2) * 8, 0.7, now + n, '#f2ead9', n % 2 ? 1 : -1, 0.8); }
      });
    },
    /** 埃及：先看见肉锅，再往右摇，是砖 */
    egypt({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null, sun: [120, 120, 18] }); E.skyline(v, now, 196);
      lens(v, 1, () => {
        flat(224, '#c79a66'); flat(256, '#b5854f'); box(-300, 128, 250, 100, '#a87a52'); 
        // 锅
        for (const u of [-24, 0, 24]) rock(120 + u, 252, 0.5, '#8a7462', '#6d5a4c'); blaze(120, 248, 46, 34, now); g.beginPath(); g.moveTo(86, 196); g.bezierCurveTo(74, 236, 100, 240, 120, 240); g.bezierCurveTo(140, 240, 166, 236, 154, 196); g.closePath(); g.fillStyle = '#5a4440'; g.fill(); oval(120, 196, 35, 8, '#3a2a28'); oval(120, 197, 30, 5.6, '#a8643a'); for (const [x, r] of [[104, 6], [120, 7.4], [136, 6]]) oval(x, 194 + Math.sin(now * 3 + x) * 1.2, r, r * 0.7, '#c98452'); for (let n = 0; n < 7; n++) { const q = (((now * 0.3 + n / 7) % 1) + 1) % 1; oval(120 + Math.sin(q * 6 + n * 2) * 12, 186 - q * 80, 6 + q * 12, 6 + q * 9, `rgba(255,244,226,${0.32 * (1 - q)})`); }
        person('man', 44, 254, { sit: 1, seat: 16, lean: 0.1, h1: [36, -44 + Math.sin(now * 1.4) * 4], h2: [22, -24] }); oval(82, 208 + Math.sin(now * 1.4) * 4, 7, 4, '#f0d7a0'); person('man2', 200, 254, { face: -1, sit: 1, seat: 16, h1: [lerp(34, 18, 0.5 + 0.5 * Math.sin(now * 1.7)), lerp(-30, -58, 0.5 + 0.5 * Math.sin(now * 1.7))], h2: [22, -24] });
        // 砖
        const pile = (x, y, w, h) => { for (let r = 0; r < h; r++) for (let n = 0; n < w - (r % 2 ? 1 : 0) - Math.floor(r / 3); n++) { const X = x + n * 23 + (r % 2) * 11 + Math.floor(r / 3) * 10; box(X, y - 11 - r * 11.6, 21.6, 10.4, (n + r) % 3 ? '#a8784c' : '#98693f', 1); } }; pile(560, 246, 9, 11); pile(318, 230, 5, 5); poly([[470, 262], [540, 258], [560, 270], [452, 274]], '#6d4c34'); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) box(300 + n * 28 + r * 9, 262 + r * 12, 23, 8, '#93683f', 1);
        person('brother', 440 + Math.sin(now * 0.5) * 8, 252, { step: now * 2.6, lean: 0.62, nod: 0.2, h1: [22, -52], h2: [6, -58] }); { const x = 440 + Math.sin(now * 0.5) * 8; for (let n = 0; n < 3; n++) for (let r = 0; r < 2; r++) box(x - 14 + n * 15, 158 - r * 9 + n * 4, 14, 8, '#a8784c', 1); }
        person('elder', 500, 262, { sit: 1, seat: 22, lean: 0.7, nod: 0.3, h1: [44, -8 + Math.sin(now * 3) * 3], h2: [36, -6 - Math.sin(now * 3) * 3] }); person('taskmaster', 392, 246, { h1: [26, -58] }); limb([[418, 188], [420, 246]], '#6d4530', 3); for (let n = 0; n < 6; n++) mini(610 + n * 30, 262, 0.7, n + 3, { step: now * 3 + n, face: -1 });
      });
    },
    /** 百姓对着摩西、亚伦；后来全都转过去看云 */
    meet({ now, p, B }) {
      const v = cam(p, now), tn = p.turn, gl = p.glory, sh = p.shout; waste(v, now, { dusk: 0.25 * gl });
      lens(v, 0.4, () => { const x = 100, y = 84, d = Math.sin(now * 0.3) * 4; if (gl > 0.02) { glow(x, y, 250, 0.9 * gl, '255,226,150'); glow(x, y, 120, gl, '255,246,214'); } const c1 = mix('#dfe2de', '#ffe9b4', gl), c2 = mix('#c9cfd0', '#f0c98a', gl); for (const [u, w, r, c] of [[-92, 14, 34, c2], [96, 16, 36, c2], [-50, 2, 44, c1], [50, 4, 46, c1], [0, -14, 54, c1], [-20, 24, 40, c2], [30, 26, 40, c2]]) oval(x + u + d, y + w, r * 1.3, r * 0.62, c); if (gl > 0.02) { for (let n = 0; n < 9; n++) { const a = 0.25 + (n / 8) * (Math.PI - 0.5), r = 210 + 18 * Math.sin(now + n); poly([[x + d, y], [x + d + Math.cos(a - 0.05) * r, y + Math.sin(a - 0.05) * r], [x + d + Math.cos(a + 0.05) * r, y + Math.sin(a + 0.05) * r]], `rgba(255,240,190,${0.2 * gl})`); } glow(x + d, y + 4, 90, gl, '255,252,234'); } });
      lens(v, 1, () => {
        poly([[250, 244], [290, 226], [460, 222], [560, 240], [600, 262], [220, 262]], '#b98f68'); const T = (n) => (tn > 0.2 + RN[n + 3] * 0.7 ? -1 : 1), t = Math.sin(now * 5);
        for (let n = 0; n < 34; n++) mini(-380 + (n % 17) * 34 + (n > 16 ? 15 : 0), 222 + (n > 16 ? 10 : 0), 0.62, n, { face: T(n), arms: sh > 0.5 && n % 3 === 0 ? 0.8 + 0.2 * Math.sin(now * 5 + n) : 0 });
        const mur = B.p.m === 'murmur'; person('elder', 24, 248, { face: T(40) }); person('brother', 66, 250, { face: mur ? 1 : T(41), nod: mur ? 0.05 : 0, h1: sh > 0.2 ? [30, -90 + t * 5] : [18, -46] }); person('man2', 112, 252, { face: mur ? -1 : T(42), h1: mur ? [24, -62 + Math.sin(now * 2) * 4] : null }); person('woman', 150, 250, { face: mur ? 1 : T(43), h1: sh > 0.2 ? [28, -78 - t * 5] : null });
        const f = tn > 0.7 ? -1 : 1; person('man', 192, 254, { face: f, lean: 0.12 * sh, nod: tn > 0.7 ? -0.18 : -0.05, h1: sh > 0.1 ? [lerp(8, 36, sh), lerp(-42, -88 + t * 5, sh)] : tn > 0.7 ? [15, -52] : null, h2: sh > 0.1 ? [lerp(-4, 26, sh), lerp(-42, -60, sh)] : null, breath: Math.sin(now * 1.6) }); person('child', 222, 256, { k: 0.64, face: f, nod: tn > 0.7 ? -0.25 : 0.2, h1: [-8, -50] });
        const c = p.calm, mf = -1; person('mosesold', 320, 232, { face: mf, h1: [lerp(10, 32, c), lerp(-44, -66 + Math.sin(now * 1.8) * 3, c)], h2: [lerp(-5, 24, c), lerp(-40, -58, c)] }); person('aaron', 372, 230, { face: mf, h1: tn > 0.05 && tn < 0.9 ? [34, -84] : [16, -48] });
      });
      if (gl > 0.02) fade(gl * 0.12, () => { g.fillStyle = '#ffe9b0'; g.fillRect(-1600, -900, 3800, 2400); });
    },
    /** 摩西一个人在高处，光从上面来 */
    rise({ now, p }) {
      const v = cam(p, now); waste(v, now, { dusk: 0.3 }); lens(v, 0.7, () => { rock(20, 238, 4, '#a98468', '#8a694f'); rock(420, 240, 3.4, '#a98468', '#8a694f'); }); lens(v, 1, () => above(200, 226, p.beam, now)); lens(v, 1, () => { poly([[60, 262], [120, 240], [280, 238], [350, 262]], '#b98f68'); const b = p.bow; person('mosesold', 190, 244, { sit: b > 0.5 ? 1 : 0, seat: 22, nod: lerp(-0.3, -0.42, b), lean: 0.05, h1: b > 0.5 ? [28, -56] : [26, -66], h2: b > 0.5 ? [22, -58] : [18, -62], breath: Math.sin(now * 1.4) }); limb([[134, 246], [230, 254]], '#8a5a34', 3); });
    },
    /** 近看地面：一片一片的，孩子伸出一根手指；太阳一热就化 */
    ground({ now, p, B }) {
      const v = cam(p, now), me = p.melt, bo = B.p.bowl; waste(v, now, { dawn: 0.6 * (1 - me), hot: me * 0.8, y: 200 });
      lens(v, 1, () => {
        for (let n = 0; n < 230; n++) { const r = RN[n], y = 204 + r * r * 90, x = -260 + RN[n + 230] * 900, k = (0.35 + r * 0.8) * (1 - me * (0.55 + 0.45 * RN[n + 300])), q = RN[n + 60]; if (k < 0.05) continue; put(x, y, k, () => { poly([[-7, 0], [-4, -3.4], [2, -4], [7, -1], [4, 2], [-3, 2.4]], n % 3 ? '#fbf8ee' : '#ece5d2'); limb([[-4, -1], [2, -2.4]], '#ffffff', 1.2); }, q - 0.5); if (me > 0.1) oval(x, y + 2, 11 * r * me + 3, 2.4 * me, 'rgba(150,120,84,.35)'); }
        if (me > 0.1) for (let n = 0; n < 9; n++) { const q = (((now * 0.25 + n / 9) % 1) + 1) % 1, x = 60 + n * 34; limb([[x + Math.sin(q * 5) * 5, 246 - q * 60], [x + Math.sin(q * 5 + 1) * 5, 234 - q * 60], [x + Math.sin(q * 5 + 2) * 5, 222 - q * 60]], `rgba(255,246,214,${0.5 * me * Math.sin(Math.PI * q)})`, 2.4); }
        if (bo) { oval(152, 250, 50, 7, 'rgba(110,80,52,.35)'); bowl(150, 250, 3.2, { f: 1 }); for (const [x, y] of [[92, 246], [212, 252], [226, 238]]) put(x, y, 2, () => { poly([[-7, 0], [-4, -3.4], [2, -4], [7, -1], [4, 2], [-3, 2.4]], '#fffdf4'); }); }
        else if (me < 0.05) { const q = Math.sin(now * 1.8) * 2; person('child', 300, 262, { k: 1.2, face: -1, sit: 1, seat: 24, lean: 0.62, nod: 0.26, h1: [47, -14 + q], h2: [22, -30] }); limb([[245.6, 245 + q * 1.2], [238, 250 + q * 1.2]], '#b57c55', 3.4); }
      });
    },
    /** 一地的白，大家在捡 */
    gather({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, two = p.two > 0.5; waste(v, now, { dawn: 0.35 }); lens(v, 0.75, () => { for (const [x, c] of [[-300, 1], [-170, 0], [-30, 1], [110, 0], [420, 1], [560, 0], [690, 1]]) tent(x, 216, 0.95, 0, c ? '#5a463e' : '#4a3a40', c ? '#42322e' : '#352a32'); });
      lens(v, 1, () => {
        frost(218, 1);
        if (m === 'ask') { const t = Math.sin(now * 2.2); person('man2', 60, 250, { nod: 0.45, lean: 0.12, h1: [26, -52], h2: [-10, -46] }); person('woman', 108, 246, { face: -1, h1: [24, -64 + t * 4], h2: [14, -50] }); person('man', 170, 254, { nod: 0.35, h1: [28, -56 + t * 3], h2: [20, -60] }); oval(200, 196 + t * 3, 5, 2.6, '#ffffff'); person('child', 208, 256, { k: 0.64, face: -1, nod: -0.35, h1: [26, -80] }); person('brother', 262, 246, { face: 1, h1: [24, -64 - t * 4], nod: 0.1 }); if (p.moses < 0.5) person('woman2', 306, 250, { face: -1, nod: 0.35, h1: [22, -54] }); for (let n = 0; n < 12; n++) mini(-250 + n * 58, 224, 0.55, n, { face: n % 2 ? 1 : -1 }); }
        if (m === 'pick') { stoop('man', 214, 258, now, 1); basket(276, 262, 1.1, 0.9); person('child', 306, 258, { k: 0.64, face: -1, sit: 1, seat: 24, lean: 0.7, nod: 0.3, h1: [46, -8 + Math.sin(now * 4) * 5] }); stoop('brother2', 146, 246, now, 2, { face: -1 }); basket(94 + 26, 254, 1, 1); stoop('woman2', 366, 246, now, 3, { face: -1 }); basket(400, 250, 1, 0.7); person('elder', 42, 254, { lean: 0.5, nod: 0.28, h1: [40, -36 + Math.sin(now * 1.5) * 3], h2: [22, -52] }); staff(64, 254, 54); basket(20, 258, 0.8, 0.12); for (let n = 0; n < 12; n++) mini(-250 + n * 58, 224, 0.55, n, { bag: n % 2 ? 1.6 : 0 }); }
        if (m === 'tell') { [['elder', 206, 0], ['brother', 246, 1], ['brother2', 164, 2]].forEach(([w, x, n]) => person(w, x, 248 + n * 2, { step: null, lean: 0.12, h1: [32, -74 + Math.sin(now * 3 + n * 2) * 6], h2: [22, -56] })); for (const x of [90, 128]) basket(x, 262, 1.2, 1); person('man', 58, 252, { h1: [28, -44], nod: 0.2 }); basket(290, 264, 1.1, 1); for (let n = 0; n < 12; n++) mini(-250 + n * 58, 224, 0.55, n, { bag: 1.9 }); }
        if (p.moses > 0.5) { person('mosesold', 346, 250, { face: -1, h1: [30, -72 + Math.sin(now * 1.8) * 4], h2: [16, -50], nod: two ? 0.1 : 0 }); person('aaron', 396, 246, { face: -1 }); if (m === 'pick') oval(0, 0, 0, 0, '#fff'); }
      });
    },
    /** 一量：多的不多，少的不少 */
    measure({ s, now, p }) {
      const v = cam(p, now); waste(v, now, { dawn: 0.2 }); lens(v, 1, () => {
        frost(220, 0.6); const u = ramp(s, 0.8, 4.4); person('brother2', 92, 254, { sit: 1, seat: 22, lean: 0.3, nod: 0.3, h1: [42, -40], h2: [34, -34] }); person('elder', 312, 254, { face: -1, sit: 1, seat: 22, lean: 0.24, nod: 0.3, h1: [40, -40], h2: [32, -34] });
        poly([[126, 262], [274, 262], [288, 274], [112, 274]], '#a8483c'); limb([[120, 268], [280, 268]], '#e0b060', 1.6);
        // 左边一大筐，右边一点点
        basket(126, 254, 1.35, lerp(1.5, 0.02, u)); basket(276, 254, 1.05, lerp(0.16, 0.02, u));
        for (const x of [174, 226]) { put(x, 262, 1, () => { const f = u; oval(0, -38, 17, 5, '#5f3a26'); if (f > 0.7) { oval(0, -38 - (f - 0.7) * 6, 15, 3 + (f - 0.7) * 14, '#f7f2e4'); for (let n = 0; n < 7; n++) oval(-10 + n * 3.4, -39 - (f - 0.7) * 14 * Math.sin(((n + 0.5) / 7) * Math.PI), 2.2, 1.4, n % 2 ? '#ffffff' : '#dcd4bc'); } g.beginPath(); g.moveTo(-17, -38); g.quadraticCurveTo(-20, -4, -12, 0); g.lineTo(12, 0); g.quadraticCurveTo(20, -4, 17, -38); g.quadraticCurveTo(0, -29, -17, -38); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); limb([[-17, -26], [0, -20], [17, -26]], '#efc48a', 2.4); limb([[-17, -14], [0, -9], [16, -14]], '#8f4a2a', 2); }); }
        if (u > 0.03 && u < 0.97) for (const [x0, x1] of [[140, 172], [266, 228]]) for (let n = 0; n < 9; n++) { const q = (((now * 1.1 + n / 9) % 1) + 1) % 1; oval(lerp(x0, x1, q), 226 - Math.sin(q * Math.PI) * 22 + q * 2, 2.4, 1.6, '#fffdf2'); }
      });
    },
    /** 第七天：地上什么也没有 */
    field({ now, p }) {
      const v = cam(p, now); waste(v, now, { hot: 0.35 }); lens(v, 0.7, () => { rock(-60, 236, 2.6, '#a98468', '#8a694f'); rock(460, 236, 3, '#a98468', '#8a694f'); }); lens(v, 1, () => {
        stoop('man2', 110, 256, now, 1); rock(170, 262, 0.95, '#a98468', '#8a694f'); oval(150, 262, 17, 4, '#8a6a4c'); basket(76, 262, 1, 0); person('brother2', 246 + Math.sin(now * 0.5) * 12, 246, { face: Math.cos(now * 0.5) > 0 ? 1 : -1, step: now * 2.6, nod: 0.45, lean: 0.16, h1: [20, -40] }); person('woman2', 340, 258, { nod: 0.45, h1: [30, -44], h2: [24, -42] }); put(370, 214, 1, () => basket(0, 0, 1, 0), 2.3); mini(420, 226, 0.6, 3, { step: now * 3 }); mini(20, 224, 0.55, 5, { face: -1, step: now * 3 });
      });
    },
    /** 亚伦把一罐吗哪放好 */
    jar({ s, now, p }) {
      const v = cam(p, now); waste(v, now, { dusk: 0.7 }); lens(v, 0.8, () => { tent(-40, 232, 1.8, 0.5); tent(470, 232, 1.6, 0.4, '#5a463e', '#42322e'); }); if (p.beam) lens(v, 1, () => above(262, 200, p.beam, now)); lens(v, 1, () => {
        const u = p.put; box(230, 222, 66, 34, '#a08c78', 4); box(224, 214, 78, 11, '#b8a48e', 3); box(276, 226, 20, 30, 'rgba(70,52,44,.2)', 3); const J = (x, y) => { put(x, y, 1, () => { g.beginPath(); g.moveTo(-9, -34); g.lineTo(9, -34); g.quadraticCurveTo(21, -22, 13, 0); g.lineTo(-13, 0); g.quadraticCurveTo(-21, -22, -9, -34); g.fillStyle = '#c2713f'; g.fill(); oval(0, -34, 9.4, 3, '#5f3a26'); oval(0, -35, 8.4, 3.6, '#f9f5e8'); for (let n = 0; n < 5; n++) oval(-5 + n * 2.6, -37 + Math.abs(n - 2) * 0.6, 1.7, 1.1, n % 2 ? '#ffffff' : '#e0d8c0'); limb([[-15, -20], [15, -20]], '#efc48a', 2.4); limb([[-15, -13], [15, -13]], '#8f4a2a', 1.8); }); };
        const jx = lerp(214, 262, u), jy = lerp(212, 214, u) - Math.sin(u * Math.PI) * 8; person('aaron', lerp(180, 206, u), 254, { lean: 0.1 + 0.08 * u, nod: 0.26, h1: [jx - lerp(180, 206, u) - (u > 0.9 ? 18 : 10), jy - 254 + 12], h2: [jx - lerp(180, 206, u) - 14, jy - 254 + 18] }); if (u > 0.3) glow(jx, jy - 16, 60, 0.6 * p.beam, '255,244,206'); J(jx, jy);
        person('mosesold', 116, 252, { h1: [30, -64], h2: [12, -50] }); person('child', 344, 256, { k: 0.64, face: -1, nod: -0.05 }); person('man', 376, 252, { face: -1, h1: [18, -48] });
      });
    },
    /** 四十年：日子一天一天过；孩子长大；父亲老了 */
    years({ now, p, B }) {
      const m = B.p.m, v = cam(p, now), t = m === 'time' ? now * 1.5 : 1.2, day = 0.5 + 0.5 * Math.sin(t); waste(v, now, m === 'time' ? { night: ramp(1 - day, 0.45, 0.8), dawn: 0.5 * ramp(day, 0.2, 0.6) } : { dawn: 0.5 }); 
      lens(v, 0.75, () => { const h = m === 'time' ? Math.floor((t + Math.PI / 2) / TAU) : 0; for (let n = 0; n < 9; n++) { const x = -340 + n * 128 + (((h * 47 + n * 13) % 60) - 30); tent(x, 220 + ((h + n) % 3) * 3, 0.95 + ((n + h) % 3) * 0.08, m === 'time' ? ramp(1 - day, 0.5, 0.8) : 0, (n + h) % 2 ? '#5a463e' : '#4a3a40', (n + h) % 2 ? '#42322e' : '#352a32'); } });
      lens(v, 1, () => {
        frost(222, m === 'time' ? ramp(day, 0.35, 0.7) : 1); if (m === 'time') { for (let n = 0; n < 16; n++) { const w = ramp(day, 0.45, 0.75); fade(w, () => mini(-160 + n * 46, 236 + (n % 3) * 10, 0.62, n, { bag: 1.7, face: n % 2 ? 1 : -1 })); } }
        else { stoop('grown', 172, 258, now, 1); person('kid2', 282, 258, { k: 0.64, face: -1, sit: 1, seat: 24, lean: 0.7, nod: 0.28, h1: [46, -8 + Math.sin(now * 4) * 5] }); basket(236, 266, 1, 0.7); rock(78, 256, 1.3, '#a98468', '#8a694f'); person('oldman', 80, 254, { sit: 1, seat: 24, nod: 0.05, h1: [26, -36], h2: [14, -34], breath: Math.sin(now * 1.1) * 1.4 }); put(126, 250, 1.1, () => bowl(0, 0, 1, { f: 0 }), Math.PI); for (let n = 0; n < 9; n++) if (n !== 3 && n !== 4) mini(-200 + n * 74, 226, 0.52, n, { bag: 1.6 }); }
      });
    },
    /** 下一个地方：石头，没有水 */
    dry({ now, p }) {
      const v = cam(p, now); waste(v, now, { hot: 0.95 }); lens(v, 0.8, () => { poly([[300, 236], [318, 120], [350, 80], [400, 96], [440, 60], [520, 90], [1900, 70], [1900, 236]], '#a06f52'); poly([[350, 80], [372, 150], [360, 236], [440, 236], [452, 140], [440, 60], [400, 96]], '#8a5c44'); limb([[330, 140], [342, 180], [334, 224]], 'rgba(80,46,36,.4)', 3); limb([[480, 110], [470, 160], [484, 210]], 'rgba(80,46,36,.4)', 3); });
      lens(v, 1, () => { poly([[60, 252], [170, 244], [300, 250], [360, 262], [200, 274], [90, 268]], '#b98a5c'); for (let n = 0; n < 13; n++) { const x = 90 + n * 20, y = 252 + (n % 3) * 6; limb([[x, y], [x + 8, y + 5], [x + 5, y + 11]], '#8f6640', 1.8); limb([[x + 8, y + 5], [x + 18, y + 3]], '#8f6640', 1.8); } person('man', 176, 258, { sit: 1, seat: 22, lean: 0.5, nod: 0.4, h1: [40, -8], h2: [32, -10] }); put(236, 262, 1, () => jar(0, 0, 1), 1.45); person('mosesold', 306, 248, { nod: 0.2, h1: [18, -58] }); staff(324, 248, 96); person('child', 130, 256, { k: 0.64, nod: 0.25 }); for (let n = 0; n < 9; n++) mini(70 - n * 26, 230 + (n % 3) * 5, 0.6, n); }); S.dust(250, now, 0.1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
