// 《民数记》第 10 章，「讲成故事」的写法。号：长的集合，短的拔营；一支支派走过去，最后才轮到但支派的男孩；何巴手搭在驴背上；约柜走在前面。
// 长相在 bible-stage.js，山和营地在 sinai-stage.js，会幕与约柜在 shiloh-stage.js；上帝只有云和光。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { FAMILY, wildStage } from './numbers-stage.js';

const START = {
  high: { cx: 200, cy: 120, z: 0.8 }, forge: { cx: 200, cy: 180, z: 1.3, form: 0 }, yard: { cx: 200, cy: 140, z: 0.9, a: 0, b: 0, come: 0, chiefs: 0, short: 0 },
  farEnd: { cx: 200, cy: 170, z: 1.1, look: 0 }, boy: { cx: 200, cy: 170, z: 1.1 }, dawn: { cx: 230, cy: 130, z: 0.95, rise: 0 }, alarm: { cx: 200, cy: 150, z: 1 },
  strike: { cx: 200, cy: 150, z: 0.9, down: 0 }, march: { cx: 200, cy: 150, z: 0.9 }, count: { cx: 200, cy: 130, z: 0.8 }, take: { cx: 210, cy: 140, z: 0.9, off: 0 }, up: { cx: 210, cy: 140, z: 0.9, up: 0 },
  wait: { cx: 200, cy: 170, z: 1.1, stand: 0 }, empty: { cx: 200, cy: 130, z: 0.8, go: 0 }, hobab: { cx: 200, cy: 150, z: 1 }, arkgo: { cx: 200, cy: 140, z: 0.85, arms: 0 }, arkrest: { cx: 200, cy: 150, z: 1 },
  watch: { cx: 200, cy: 150, z: 1 }, asleep: { cx: 200, cy: 180, z: 1.3 }, horns: { cx: 200, cy: 150, z: 1 }, holy: { cx: 200, cy: 160, z: 1.1 }, lamps: { cx: 200, cy: 120, z: 0.8, lit: 0 }, edge: { cx: 200, cy: 180, z: 1.2 },
};
export const BEATS = chain(START, [
  ['一眼望不到边', 'high', 7, { cx: 250, cy: 112, z: 0.7 }],
  ['他是带他们出来的人', 'high', 7, { cx: 110, cy: 178, z: 1.7 }],
  ['连他的影子都看不见', 'high', 7, { cx: 330, cy: 178, z: 1.6 }],
  ['用银子锤出来', 'forge', 6, { cx: 196, cy: 186, z: 1.5, form: 0.2 }],
  ['银子烧软了', 'forge', 7, { cx: 214, cy: 204, z: 2.5, form: 1 }],
  ['卷成的管子又长又直', 'forge', 7, { cx: 252, cy: 208, z: 2, form: 2 }],
  ['吹号是祭司的事', 'yard', 7, { cx: 146, cy: 172, z: 1.7, a: 1 }],
  ['近处的人掀开帐篷门', 'farEnd', 7, { cx: 200, cy: 176, z: 1.15, look: 1 }],
  ['两枝一起吹', 'yard', 8, { cx: 190, cy: 130, z: 0.78, a: 1, b: 1, come: 1 }],
  ['还有一种吹法', 'alarm', 6, { cx: 176, cy: 160, z: 1.5 }],
  ['头一遍急号', 'strike', 7, { cx: 210, cy: 150, z: 0.95, down: 0.55 }],
  ['营地最北边', 'boy', 7, { cx: 180, cy: 180, z: 1.6, m: 'hear' }],
  ['他自己练', 'boy', 7, { cx: 216, cy: 200, z: 2, m: 'roll' }],
  ['这两枝号', 'horns', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['男孩只想知道', 'boy', 6, { cx: 184, cy: 196, z: 2.6, m: 'hear' }],
  ['会幕上面一直停着', 'dawn', 7, { cx: 236, cy: 124, z: 0.95 }],
  ['一个打水的女人', 'dawn', 6, { cx: 96, cy: 172, z: 1.8, rise: 0.15 }],
  ['云在往上升', 'dawn', 7, { cx: 236, cy: 70, z: 0.9, rise: 1 }],
  ['然后，号响了', 'alarm', 6, { cx: 158, cy: 146, z: 1.9 }],
  ['照着吩咐拔营起行', 'watch', 7, { cx: 164, cy: 184, z: 2 }],
  ['东边先动', 'strike', 7, { cx: 226, cy: 170, z: 1.25, down: 1 }],
  ['犹大支派的旗号', 'march', 7, { cx: 224, cy: 156, z: 1.15, m: 'judah' }],
  ['一队接一队，都跟得上', 'count', 7, { cx: 196, cy: 160, z: 1.15 }],
  ['会幕也拆了', 'take', 8, { cx: 210, cy: 150, z: 1, off: 1 }],
  ['又是一遍急号', 'march', 6, { cx: 236, cy: 176, z: 1.6, m: 'reuben' }],
  ['接着是哥辖家的人', 'holy', 8, { cx: 210, cy: 176, z: 1.4 }],
  ['慢也不要紧', 'up', 7, { cx: 220, cy: 146, z: 1, up: 1 }],
  ['男孩坐在捆好的铺盖上', 'wait', 7, { cx: 190, cy: 180, z: 1.6 }],
  ['以法莲的旗号过去了', 'wait', 7, { cx: 250, cy: 130, z: 0.85 }],
  ['他问父亲', 'wait', 6, { cx: 170, cy: 184, z: 2 }],
  ['号又响了。男孩', 'wait', 6, { cx: 196, cy: 172, z: 1.4, stand: 1 }],
  ['山谷空了', 'empty', 7, { cx: 200, cy: 130, z: 0.8, go: 0.35 }],
  ['他回头看了一眼', 'empty', 7, { cx: 290, cy: 170, z: 1.5, go: 1, m: 'back' }],
  ['那人叫何巴', 'hobab', 7, { cx: 220, cy: 160, z: 1.15 }],
  ['你和我们一起走吧', 'hobab', 6, { cx: 156, cy: 172, z: 1.8, m: 'ask' }],
  ['何巴的驴已经备好了', 'hobab', 6, { cx: 292, cy: 184, z: 1.7, m: 'no' }],
  ['摩西没有走开', 'hobab', 6, { cx: 160, cy: 110, z: 0.85 }],
  ['请你不要离开我们', 'hobab', 8, { cx: 196, cy: 168, z: 1.75, m: 'ask' }],
  ['何巴怎么回答', 'hobab', 7, { cx: 282, cy: 178, z: 2.4, m: 'hand' }],
  ['走在最前面的是约柜', 'arkgo', 8, { cx: 214, cy: 170, z: 1.35 }],
  ['它走在前头', 'arkgo', 7, { cx: 190, cy: 104, z: 0.7 }],
  ['每次约柜抬起来', 'arkgo', 7, { cx: 160, cy: 160, z: 1.25, arms: 1 }],
  ['整条队伍就动了', 'march', 7, { cx: 200, cy: 130, z: 0.75, m: 'all' }],
  ['约柜停下来', 'arkrest', 8, { cx: 190, cy: 162, z: 1.35 }],
  ['他一坐下就睡着了', 'asleep', 7, { cx: 196, cy: 208, z: 1.9 }],
  ['灯火一片一片亮起来', 'lamps', 8, { cx: 250, cy: 124, z: 0.8, lit: 1 }],
  ['他松了一口气', 'edge', 8, { cx: 200, cy: 188, z: 1.5 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const un = (t) => ((t % 1) + 1) % 1;
const CREW = {
  cohen: { ...FOLK.eleazar }, cohen2: { ...FOLK.eleazar, hair: '#5a4636', beard: '#5a4636', sash: '#a8543a' },
  levi1: { ...FOLK.man, cloth: '#e0d4b4', top: '#e0d4b4', shade: '#b9ab88', sash: '#3f6f8f' }, levi2: { ...FOLK.man2, cloth: '#d2c49c', top: '#d2c49c', shade: '#a99c78', sash: '#8f5a3a', wrap: '#efe6d0', band: '#8f5a3a' },
  oldwife: { ...FOLK.woman2, cloth: '#8a7a96', top: '#8a7a96', shade: '#6a5c76', wrap: '#cbbfd4', band: '#6a5c76' },
};
/** 三章共用的零件：地、会幕与云、小人影、帐棚倒下来、号 */
const desert = (K, S, Z, H) => {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person } = S;
  const GROUND = { day: ['#d8b286', '#cba375', '#b48d60'], dawn: ['#c9977a', '#b98768', '#97694f'], dusk: ['#ad7560', '#9c6654', '#7c4d44'], night: ['#363a64', '#2e3158', '#24264a'] };
  /** 天和地。mt 远处有没有西奈山；far 远山的颜色 */
  const land = (v, now, time = 'day', { mt = 0, y = 226, go = 0, sun, cloud = 0 } = {}) => {
    const G = GROUND[time], sky = { day: 'day', dawn: 'dawn', dusk: 'dusk', night: 'night' }[time], hills = { day: ['#b9927f', '#a67d68'], dawn: ['#a87a80', '#8f6468'], dusk: ['#7d5272', '#67425c'], night: ['#2b2f5c', '#23264c'] }[time];
    S.sky(sky, v, now, { sun: sun === undefined ? { day: [330, 0, 13], dawn: [330, 150, 14], dusk: [60, 150, 15], night: [320, 14, 12] }[time] : sun, hills, y: y - 18 });
    if (mt) lens(v, 0.5, () => Z.mount(now, { x: 200, y: y - 4, k: mt, tone: time, cloud }));
    lens(v, 1, () => { S.flat(y - 8, G[0]); S.flat(y + 20, G[1]); for (let n = 0; n < 36; n++) { const x = -640 + ((((n * 53 - go) % 1760) + 1760) % 1760), yy = y + 2 + RN[n + 11] * 66; if (n % 6 === 0) S.rock(x, yy, 0.3 + RN[n + 9] * 0.3, G[2], G[1]); else oval(x, yy, 7, 1.6, G[2]); } });
  };
  /** 一根小人影，约 30 高 */
  const mini = (x, y, k, i, now, { walk = 0, load = 0, face = 1, sit = 0 } = {}) => { const c = ['#a8543a', '#5f7f8f', '#c9b48a', '#a86a7a', '#7a8f5a', '#c98a4a', '#8a7a96', '#e0cfa4'][((i % 8) + 8) % 8], st = walk ? now * 6 + i * 1.7 : 0, b = walk ? Math.abs(Math.sin(st)) * 1.2 : 0, w = walk ? Math.sin(st) * 2 : 0; put(x, y - b * k, k, () => { if (sit) { poly([[-6, 0], [-4, -14], [4, -14], [9, -1]], c); oval(1, -18, 3.8, 4.4, '#e0d2b2'); oval(2.2, -17.4, 2.6, 3.2, '#a26a44'); return; } limb([[-2, -8], [-2 - w, 0]], '#6b4a38', 2.2); limb([[2, -8], [2 + w, 0]], '#6b4a38', 2.2); poly([[-4, -24], [4, -24], [6 + w * 0.5, -4], [-6 + w * 0.5, -4]], c); oval(0, -28, 4, 4.8, i % 3 ? '#e0d2b2' : '#3a2a22'); oval(1.2, -27.4, 2.8, 3.6, '#a26a44'); if (load) oval(-5, -21, 5, 7, '#8a6a4a'); }, 0, face); };
  /** 一队小人影，前后错开；x 是带头的，往左排 */
  const file = (x, y, n, now, { k = 0.8, gap = 15, walk = 1, load = 1, o = 0, face = 1 } = {}) => { for (let i = n - 1; i >= 0; i--) mini(x - face * i * gap, y + ((i * 5) % 3) * 4, k * (0.9 + RN[i + o] * 0.2), i + o, now, { walk, load: load && i % 2 === 0, face }); };
  /** 帐棚；down 0 立着 → 1 塌成一堆 */
  const tent = (x, y, k, { lit = 0, down = 0, flip = 1, c = '#5a4448', d = '#40313a' } = {}) => { g.save(); g.translate(x, y); g.scale(flip * lerp(1, 0.86, down), lerp(1, 0.16, down)); S.tent(0, 0, k, lit, c, d); g.restore(); };
  /** 会幕，(x, y) 门口的地；cl0 云有多浓，rise 云升起来多少 */
  const meeting = (v, now, { x = 230, y = 226, k = 0.62, night = 0, lit = 0.4, cloud = 1, rise = 0, pillar = 0, shine = 0, fence = 1 } = {}) => {
    if (fence) { for (let u = -330; u <= 330; u += 34) { if (Math.abs(u) < 20) continue; } H.fence(x - 420 * k, x + 420 * k, y - 2, night); }
    H.tabernacle(x, y, k, { now, open: 1, lit, night });
    const c = night > 0.5 ? '#6a7098' : '#f6f0e2', d = night > 0.5 ? '#454a74' : '#d3cdc2';
    if (cloud > 0.02) { const cy = y - 218 * k - rise * 130; if (shine) glow(x, cy, 170, 0.8 * shine, '255,236,180'); Z.cloudBank(x + rise * 40, cy, 250 * k * (1 + rise * 0.5), 58 * k, now, cloud, c, d); }
    if (pillar > 0.02) { const h = 218 * k; glow(x, y - h * 0.5, 130, 0.8 * pillar, '255,240,200'); const top = y - h * 1.02, bot = lerp(top + 10, y - 2, pillar), L1 = [], R1 = []; for (let n = 0; n <= 10; n++) { const u = n / 10, w = 25 + 1.6 * Math.sin(n * 0.9 + now * 0.9) + (1 - u) * 16; L1.push([x - w, lerp(top, bot, u)]); R1.unshift([x + w, lerp(top, bot, u)]); } poly([...L1, ...R1], 'rgba(255,250,236,.8)'); poly([...L1.map(([q, r]) => [q + 16, r]), ...R1.map(([q, r]) => [q - 16, r])], 'rgba(255,255,250,.7)'); for (let n = 0; n < 6; n++) oval(x + (n - 2.5) * 13, bot, 13, 7, 'rgba(250,244,228,.85)'); glow(x, y - 50, 70, 0.6 * pillar, '255,250,226'); }
  };
  /** 一枝长号，嘴口在 (x, y)，朝 rot 的方向；long / short 吹出来的声音：长的是一条条长线，短的是一段段短线 */
  const horn = (x, y, k, rot, now, { long = 0, short = 0, face = 1 } = {}) => put(x, y, k, () => {
    limb([[0, 0], [50, 0]], '#8f98a6', 5); limb([[0, -0.8], [50, -0.8]], '#e6ebf0', 3); poly([[46, -2], [58, -9], [62, -10], [62, 10], [58, 9], [46, 2]], '#c5ccd6'); poly([[46, -2], [58, -9], [62, -10], [62, -2]], '#f3f6f8'); oval(62, 0, 2.6, 10, '#7a8492'); oval(0, 0, 2.4, 3.4, '#d9dee4'); for (const u of [16, 33]) box(u, -3.4, 3, 6.8, '#aab3c0', 1);
    if (long > 0.02) for (const u of [-11, 0, 11]) { const p = []; for (let n = 0; n <= 14; n++) p.push([74 + n * 11 * long, u * (1 + n * 0.12) + Math.sin(n * 0.7 - now * 5 + u) * 2.4]); limb(p, `rgba(255,248,220,${0.8 * long})`, 2.6); }
    if (short > 0.02) for (const u of [-11, 0, 11]) for (let n = 0; n < 5; n++) { const q = un(n / 5 + now * 0.9), x0 = 72 + q * 165; limb([[x0, u * (1 + q * 1.8)], [x0 + 15, u * (1 + q * 1.8 + 0.12)]], `rgba(255,214,120,${short * Math.min(1, (1 - q) * 2.4)})`, 3.4); }
  }, rot * face, face);
  /** 吹号的祭司；up 0 号垂在身边 → 1 举起来吹 */
  const blower = (who, x, y, k, face, now, { up = 1, long = 0, short = 0 } = {}) => { const o = [lerp(20, 32, up), lerp(-48, -99, up)]; person(who, x, y, { k, face, nod: -0.12 * up, h1: o, h2: [lerp(12, 20, up), lerp(-44, -93, up)], breath: Math.sin(now * (short ? 9 : 2)) * 0.8 }); horn(x + face * k * lerp(16, 12, up), y + k * lerp(-66, -93, up), 0.86 * k, lerp(1.25, -0.16, up), now, { long, short, face }); };
  /** 竖着拿的旗：没有字，只有颜色 */
  const flag = (x, y, h, c, d, now) => { limb([[x, y], [x, y - h]], '#8a5a34', 3.2); const w = (u) => Math.sin(now * 3.4 - u * 0.09) * 3.4 * (u / 46); const top = [], bot = []; for (let u = 0; u <= 46; u += 6) { top.push([x - u, y - h + 3 + w(u)]); bot.unshift([x - u, y - h + 34 + w(u)]); } poly([...top, ...bot], c); limb(top, d, 3); limb(bot, d, 3); oval(x, y - h - 2, 3.4, 3.4, '#f0c46a'); };
  const bundle = (x, y, k = 1, c = '#8a5f4a', d = '#6b463a') => put(x, y, k, () => { box(-24, -18, 48, 18, c, 9); oval(23, -9, 5, 9, d); oval(23, -9, 2.4, 5, c); for (const u of [-12, 9]) limb([[u, -18], [u, 0]], '#e0c48a', 2.4); });
  return { land, mini, file, tent, meeting, horn, blower, flag, bundle, GROUND };
};
const MORE = { ...CREW,
  smith1: { ...FOLK.man, cloth: '#6a5a50', top: '#6a5a50', shade: '#4d413a', sash: '#c25b3a', gown: 0, wrap: '#c9a26a', band: '#6b4a30' },
  hobab: { ...FOLK.jethro, hair: '#3a2a22', beard: '#3a2a22', cloth: '#4f7f7a', top: '#4f7f7a', shade: '#3a615d', sash: '#e0b060', wrap: '#ecd9b0', band: '#7a4f7f' },
  dad: FAMILY.father, mum: FAMILY.mother, lad: { ...FOLK.child }, nahshon: { ...FOLK.judah }, chief: { ...FOLK.elder },
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), D = desert(K, S, Z, H);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, above, donkey, sheep, staff, blaze, oil, jar } = S, { land, mini, file, tent, meeting, horn, blower, flag, bundle } = D;
  const TRIBE = { judah: ['#5f8f4a', '#e0c46a'], iss: ['#3f5f9f', '#cfd8ea'], zeb: ['#ece4d0', '#a8433f'], reu: ['#b8433a', '#f0c46a'], sim: ['#4f8f7a', '#e8dcae'], gad: ['#8a8f9a', '#f1ead8'], eph: ['#3a3a5a', '#d9b060'], man: ['#6a5a8f', '#e0cfa0'], ben: ['#c98a3c', '#f6e6b0'], dan: ['#2f7f8a', '#f4d98a'] };
  /** 高处：前面一块岩石，下面是整片营地 */
  const overlook = (time) => ({ now, p }) => {
    const v = cam(p, now), nt = time === 'night'; land(v, now, time, { mt: nt ? 0 : 1.1, y: 176 });
    lens(v, 0.8, () => { if (nt) { box(-1600, 168, 3600, 900, '#2e3158'); for (let q = 0; q < 4; q++) { const x = [430, 250, 60, 250][q], y = [206, 236, 200, 178][q], a = cl(p.lit * 5 - q); Z.camp(now, { x0: x - 110, x1: x + 120, y, rows: 3, k: 0.6, lit: a, people: 0.3, c: '#454160', d: '#312f50' }); } } else for (let q = 0; q < 8; q++) Z.camp(now, { x0: -900 - q * 9, x1: 1500, y: 180 + q * 12, rows: 1, k: 0.24 + q * 0.035, people: 0.6, smoke: q % 2, c: '#6b5250', d: '#4d3a42' }); if (!nt) { H.tabernacle(300, 226, 0.13, { now, open: 1 }); } });
    lens(v, 1, () => { const c = nt ? '#22244a' : '#8f6650', e = nt ? '#34376a' : '#c08e6c'; poly([[-1500, 1200], [-1500, 214], [-60, 226], [60, 238], [146, 242], [176, 258], [190, 300], [260, 1200]], c); poly([[-1500, 214], [-60, 226], [60, 238], [146, 242], [176, 258], [120, 254], [-60, 240], [-1500, 230]], e); person('mosesold', 104, 244, { k: 1, nod: 0.12, h1: [20, -50], breath: Math.sin(now * 1.4) }); staff(124, 244, 88); });
  };
  /** 会幕前面：两个祭司，百姓聚过来。kind 见 p */
  const front = (time) => ({ now, p }) => {
    const v = cam(p, now); land(v, now, time, { mt: 1 }); lens(v, 1, () => {
      meeting(v, now, { x: 300, y: 226, k: 0.72 });
      const c = p.come ?? 0, e = c * c * (3 - 2 * c); for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) { const i = r * 15 + n, x = lerp(-420 - n * 40, 82 - n * 17, e) - r * 6; if (e > 0.01) mini(x, 224 + r * 13, 1.15, i, now, { walk: c < 0.98 ? 1 : 0 }); if (e > 0.01) mini(lerp(820 + n * 30, 408 + n * 17, e), 230 + r * 12, 1.15, i + 3, now, { walk: c < 0.98 ? 1 : 0, face: -1 }); }
      blower('cohen2', 226, 240, 1, -1, now, { up: p.b ?? 0, long: p.b ?? 0 }); blower('cohen', 152, 248, 1, -1, now, { up: p.a ?? 0, long: p.a ?? 0 });
    });
  };
  /** 一队人往右走：旗在前面 */
  const tribe = (x, y, k, now, [c, d], o, { who = null, n = 9 } = {}) => { file(x - 58 * k, y, n, now, { k: k * 0.95, o, gap: 17 * k }); donkey(x - 40 * k, y + 2, 0.72 * k, now, { load: 1, go: 1 }); put(x, y, k, () => flag(20, -34, 92, c, d, now)); if (who) person(who, x, y, { k, step: now * 5, h1: [20, -56] }); else mini(x + 6 * k, y, 1.5 * k, o, now, { walk: 1 }); };
  const kid = (x, y, now, o = {}) => person('lad', x, y, { k: 0.66, ...o });

  return {
    high: overlook('day'), lamps: overlook('night'), yard: front('day'),
    /** 打银号：form 0 一块 → 1 敲成片 → 2 卷成号，做好两枝 */
    forge({ now, p }) {
      const v = cam(p, now), f = p.form, hit = Math.max(0, Math.sin(now * 5)), on = f < 1.6 ? 1 : 0; land(v, now, 'dusk', { mt: 1 }); lens(v, 0.8, () => { tent(-40, 226, 1.1); tent(430, 226, 1.2, { flip: -1 }); });
      lens(v, 1, () => {
        for (const x of [78, 330]) limb([[x, 236], [x, 92]], '#6b4530', 6); poly([[58, 96], [350, 92], [372, 108], [40, 114]], '#7a4a44'); limb([[40, 114], [372, 108]], '#a86a54', 3);
        for (const u of [-18, 0, 18]) S.rock(104 + u, 246, 0.6, '#6d5a50', '#54443e'); blaze(104, 240, 34, 30, now); limb([[92, 238], [118, 240]], '#ffb060', 4);
        person('smith1', 164, 250, { sit: 1, seat: 22, lean: 0.24, nod: 0.24, h1: on ? [44, lerp(-36, -66, hit)] : [40, -30], h2: [36, -28] });
        put(214, 250, 1, () => { poly([[-20, 0], [-16, -20], [18, -20], [24, 0]], '#857468'); box(-20, -24, 42, 6, '#a5948a', 2); });
        if (on) { const w = lerp(9, 26, cl(f)), h = lerp(8, 2.6, cl(f)); if (f < 0.7) glow(214, 222, 36, 0.6 * (1 - f), '255,180,110'); oval(215, 225 - h * 0.5, w, h, mix('#ffd0a0', '#dfe5ec', cl(f * 1.6))); oval(212, 224 - h * 0.7, w * 0.6, h * 0.4, '#ffffff'); const hx = 164 + 46, hy = 250 + lerp(-36, -66, hit); limb([[hx - 4, hy + 2], [hx + 9, hy - 6]], '#8a5a34', 3.4); put(hx + 8, hy - 4, 1, () => box(-6, -5, 12, 16, '#4a4a55', 2)); if (hit < 0.25) for (let n = 0; n < 5; n++) limb([[215 + (n - 2) * 9, 214], [215 + (n - 2) * 14, 207 - (n % 2) * 4]], '#ffe6b0', 1.6); }
        const t = cl(f - 1); box(244, 238, 96, 5, '#5c3a30', 2); poly([[246, 239], [336, 239], [342, 248], [240, 248]], '#a8483c'); if (t > 0.3) fade(t, () => horn(256, 233, 1.05, 0, now)); if (t > 0.02) fade(t, () => put(0, 0, 1, () => horn(212 - 24, 222, 0.86, -0.06, now)));
        if (t <= 0.02) { limb([[270, 236], [300, 236]], '#8a5a34', 3); box(300, 230, 10, 9, '#4a4a55', 2); }
      });
    },
    /** 营地的另一头：帐棚里探出头来 */
    farEnd({ now, p }) {
      const v = cam(p, now), q = p.look; land(v, now, 'day', { mt: 0.8 }); lens(v, 0.8, () => Z.camp(now, { x0: -700, x1: 1100, y: 226, rows: 2, k: 0.8, c: '#6b5250', d: '#4d3a42', people: 0.2 }));
      lens(v, 1, () => { const T = [[62, 238, 1.15], [214, 234, 1.1], [364, 240, 1.2]]; for (const [x, y, k] of T) tent(x, y, k); T.forEach(([x, y, k], i) => { const a = cl(q * 3 - i * 0.8); if (a > 0.02) { g.save(); g.beginPath(); g.rect(x + 2, y - 120, 200, 160); g.clip(); person(['woman', 'man2', 'elder'][i], x + lerp(-12, 24, a), y + 3, { face: i === 2 ? -1 : -1, k: 0.86, nod: -0.16 * a, h1: [16, -46] }); g.restore(); } }); person('woman2', 130, 252, { face: -1, sit: 1, seat: 18, nod: lerp(0.3, -0.14, q), h1: [28, -26], h2: [24, -24] }); oval(100, 246, 15, 4, '#7a4a30'); oval(100, 244, 12, 3, '#efe2be'); kid(290, 252, now, { face: -1, nod: -0.2 * q }); });
    },
    /** 急号：两个祭司并排吹 */
    alarm({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', { mt: 1 }); lens(v, 1, () => { H.fence(-900, 1300, 224); blower('cohen2', 176, 240, 1, 1, now, { short: 1 }); blower('cohen', 84, 250, 1, 1, now + 0.4, { short: 1 }); }); },
    /** 帐棚一顶顶塌下来 */
    strike({ now, p }) {
      const v = cam(p, now); land(v, now, 'dawn', { mt: 0.9 }); lens(v, 0.75, () => Z.camp(now, { x0: -800, x1: 180, y: 226, rows: 2, k: 0.75, c: '#6b5250', d: '#4d3a42' }));
      lens(v, 1, () => { [[-150, 232], [40, 236], [226, 232], [410, 238], [590, 234]].forEach(([x, y], i) => { const a = cl(p.down * 4.4 - (4 - i) * 0.8); tent(x, y - 4, 1.5, { down: a * a }); if (a > 0.05 && a < 0.98) S.dust(y, now, 0.12); }); person('man', 100, 256, { face: 1, lean: 0.35, h1: [36, -60 + Math.sin(now * 3) * 4], h2: [30, -50] }); person('woman', 262, 252, { sit: 1, seat: 22, lean: 0.5, nod: 0.2, h1: [40, -14 + Math.sin(now * 3) * 4], h2: [32, -12] }); bundle(306, 252, 0.9); donkey(396, 256, 1.15, now, { load: p.down > 0.5 }); kid(222, 256, now, { step: now * 6, h1: [20, -60] }); });
    },
    /** 营地北边的男孩。m：hear 竖着耳朵 · roll 卷铺盖 */
    boy({ now, p, B }) {
      const v = cam(p, now), roll = B.p.m === 'roll', t = 0.5 + 0.5 * Math.sin(now * 1.3); land(v, now, 'day', { mt: 0.8 }); lens(v, 0.8, () => Z.camp(now, { x0: -700, x1: 1100, y: 226, rows: 2, k: 0.8, c: '#6b5250', d: '#4d3a42' }));
      lens(v, 1, () => { tent(310, 240, 1.35, { flip: -1 }); person('dad', 72, 250, { sit: 1, seat: 18, nod: 0.24, h1: [28, -28 + Math.sin(now * 3) * 3], h2: [24, -26] }); if (roll) { poly([[214, 253], [lerp(262, 232, t), 251], [lerp(262, 232, t), 256], [210, 257]], '#8a5f4a'); oval(214 - 4, 247, 9 + t * 3, 8 + t * 2, '#6b463a'); oval(210, 247, 5, 4.4, '#8a5f4a'); kid(182, 254, now, { sit: 1, seat: 22, lean: 0.55, nod: 0.24, h1: [42 - t * 4, -14], h2: [38 - t * 4, -10] }); } else { kid(184, 252, now, { nod: -0.12, h1: [13, -92], h2: [-4, -42], breath: Math.sin(now * 2) }); bundle(232, 254, 0.7); } });
    },
    /** 三种用处：打仗、节期、每月初一 */
    horns({ now, p }) {
      const v = cam(p, now); land(v, now, 'dusk', { mt: 0 }); lens(v, 1, () => { oval(200, 60, 26, 26, 'rgba(240,226,190,.16)'); g.beginPath(); g.arc(200, 60, 24, -1.2, 1.9); g.quadraticCurveTo(214, 64, 208.7, 37.6); g.closePath(); g.fillStyle = '#f6ecca'; g.fill(); S.altar(200, 238, 1.15, now, 34); blower('cohen', 112, 246, 1.05, -1, now, { long: 1 }); blower('cohen2', 288, 246, 1.05, 1, now, { short: 1 }); });
    },
    /** 早晨：会幕上的云。rise 升起来 */
    dawn({ now, p }) { const v = cam(p, now); land(v, now, 'dawn', { mt: 1 }); lens(v, 1, () => { meeting(v, now, { x: 260, y: 226, k: 0.7, rise: p.rise, shine: 0.5 }); person('woman', 90, 248, { nod: -0.24 * cl(p.rise * 6 + 0.2), h2: [2, -46], h1: [18, -96] }); jar(100, 158, 0.8); mini(150, 236, 1.2, 2, now); mini(400, 240, 1.2, 5, now, { face: -1 }); }); },
    watch({ now, p }) { const v = cam(p, now), r = Math.sin(now * 1.6); land(v, now, 'dawn', { mt: 1 }); lens(v, 0.8, () => Z.camp(now, { x0: -800, x1: 1200, y: 232, rows: 3, k: 0.7, people: 1, c: '#6b5250', d: '#4d3a42' })); lens(v, 1, () => { person('mosesold', 160, 250, { nod: 0.3, h1: [28, -52 + r], h2: [24, -46 - r] }); person('aaron', 222, 250, { face: -1, h1: [14, -46] }); }); },
    /** 队伍侧着走过去 */
    march({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; land(v, now, 'day', { mt: m === 'all' ? 0 : 1, go: now * 26 }); lens(v, 1, () => {
        if (m === 'judah') { tribe(262, 244, 1, now, TRIBE.judah, 0, { who: 'nahshon', n: 16 }); tribe(20, 232, 0.8, now, TRIBE.iss, 20, { n: 14 }); }
        else if (m === 'reuben') { file(560, 226, 12, now, { k: 1, o: 9 }); tribe(286, 250, 1.1, now, TRIBE.reu, 5, { who: 'chief', n: 16 }); tribe(40, 236, 0.9, now, TRIBE.sim, 25, { n: 11 }); }
        else { ['judah', 'iss', 'zeb', 'reu', 'sim', 'gad', 'eph'].forEach((q, i) => tribe(470 - i * 104, 208 + i * 7, 0.6 + i * 0.06, now, TRIBE[q], i * 13, { n: 7 })); S.dust(232, now, 0.3); S.dust(252, now + 5, 0.26); }
        S.dust(262, now, 0.2);
      });
    },
    /** 摩西在高处数旗 */
    count({ now, p }) {
      const v = cam(p, now); land(v, now, 'day', { mt: 1, y: 176 }); lens(v, 0.85, () => { ['judah', 'iss', 'zeb'].forEach((q, i) => { S.dust(196 + i * 24, now + i * 3, 0.16); tribe(410 - i * 74 + ((now * 5) % 60), 196 + i * 24, 0.62 + i * 0.1, now, TRIBE[q], i * 17, { n: 16 }); }); });
      lens(v, 1, () => { poly([[-1500, 1200], [-1500, 220], [-40, 232], [100, 244], [138, 262], [170, 1200]], '#8f6650'); poly([[-1500, 220], [-40, 232], [100, 244], [138, 262], [80, 256], [-1500, 236]], '#c08e6c'); person('mosesold', 84, 250, { h1: [36, -72 + Math.sin(now * 2.2) * 4], h2: [-2, -44] }); });
    },
    /** 拆会幕：布幔先下来，再放木板 */
    take({ now, p }) {
      const v = cam(p, now), o = p.off; land(v, now, 'day', { mt: 1 }); lens(v, 1, () => {
        const top = lerp(-215, 4, cl(o * 1.05)); g.save(); g.beginPath(); g.rect(-300, 226 + top * 0.8, 1200, 400); g.clip(); H.tabernacle(230, 226, 0.8, { now, open: 1, lit: 0 }); g.restore(); for (const u of [-1, 1]) limb([[230 + u * 122, 228], [230 + u * 122, 126]], '#a8742e', 5); 
        for (let n = 0; n < 5; n++) box(296 + n * 3, 240 - n * 5, 88, 4.6, n % 2 ? '#a87842' : '#c08f55', 1); person('levi1', 96, 250, { step: now * 4, h1: [6, -80], h2: [-4, -82] }); person('levi2', 18, 250, { step: now * 4 + 1, h1: [6, -80], h2: [-4, -82] }); box(4, 158, 116, 9, '#3f6aa8', 4); box(4, 164, 116, 6, '#7a4a8c', 3); person('levi2', 172, 250, { h1: [26, -92 + Math.sin(now * 2) * 3], h2: [18, -88] }); person('levi1', 286, 250, { face: 1, lean: 0.4, h1: [38, -40], h2: [34, -34] }); 
      });
    },
    /** 新营地：会幕先立好，圣物还在路上 */
    up({ now, p }) {
      const v = cam(p, now), u = p.up; land(v, now, 'day', {}); lens(v, 1, () => { g.save(); g.beginPath(); g.rect(-300, 226 - 180 * cl(u * 1.1), 1200, 400); g.clip(); H.tabernacle(270, 226, 0.8, { now, open: 1, lit: 0 }); g.restore(); person('levi1', 150, 250, { h1: [28, -88], h2: [20, -80] }); person('levi2', 366, 250, { face: -1, h1: [28, -88], h2: [20, -80] }); limb([[180, 162], [218, 120]], '#d9c49a', 1.8); for (let n = 0; n < 4; n++) mini(-40 + n * 20 + u * 26, 232, 1, n, now, { walk: 1 }); box(-50 + u * 26, 200, 74, 9, '#3f6aa8', 3); });
    },
    /** 抬圣物的人 */
    holy({ now, p }) {
      const v = cam(p, now); land(v, now, 'day', { mt: 1, go: now * 16 }); lens(v, 1, () => {
        const st = now * 3.4, b = Math.abs(Math.sin(st)) * 1.2, pair = (x, y, load, o) => { person('levi2', x - 48, y - 5, { step: st + 1 + o, h1: [4, -78] }); person('levi1', x + 52, y - 5, { step: st + 2 + o, h1: [4, -78] }); limb([[x - 62, y - 76 - b], [x + 66, y - 76 - b]], '#a8742e', 5); put(x, y - 78 - b, 1, load); };
        pair(300, 248, () => { poly([[-26, 8], [-24, -14], [24, -14], [26, 8]], '#3f6aa8'); poly([[-24, 8], [-8, 8], [-9, -14], [-24, -14]], '#31558a'); limb([[-26, 7], [26, 7]], '#f0c46a', 2); }, 0);
        pair(120, 250, () => { poly([[-20, 8], [-24, -20], [-14, -34], [0, -25], [14, -34], [24, -20], [20, 8]], '#3f6aa8'); limb([[-10, -26], [-7, 6]], '#31558a', 2); limb([[8, -26], [6, 6]], '#31558a', 2); limb([[-20, 7], [20, 7]], '#f0c46a', 2); }, 2); file(-30, 238, 8, now, { load: 0, k: 1 }); S.dust(262, now, 0.18);
      });
    },
    /** 男孩和父亲等着；后面一队队走过去 */
    wait({ now, p }) {
      const v = cam(p, now), u = p.stand; land(v, now, 'day', { mt: 0.9 }); lens(v, 0.7, () => { ['eph', 'man', 'ben'].forEach((q, i) => tribe(110 + un(now * 0.022 + i * 0.33) * 620 - 120, 222, 0.72, now, TRIBE[q], i * 17, { n: 9 })); S.dust(228, now, 0.22); });
      lens(v, 1, () => { person('dad', 120, 250, { h1: [18, -48], nod: 0.16, h2: [-6, -42] }); limb([[139, 252], [139, 160]], '#8a5a34', 3); if (u < 0.5) { bundle(196, 252, 1.05); kid(192, 252, now, { sit: 1, seat: 28, nod: -0.05, h1: [18, -44], h2: [14, -40], face: -1 }); } else { kid(206, 252, now, { h1: [2, -78], h2: [-8, -76], breath: Math.sin(now * 5) * 1.5, step: now * 6 }); put(192, 208, 1, () => bundle(0, 9, 0.62)); } person('mum', 306, 252, { face: -1, lean: 0.3, h1: [30, -40], h2: [26, -36] }); bundle(268, 254, 0.8, '#6f7f8f', '#55636f'); donkey(372, 256, 1.05, now, { face: -1, load: 1 }); });
    },
    /** 空了的山谷 */
    empty({ now, p, B }) {
      const v = cam(p, now), back = B.p.m === 'back'; land(v, now, 'day', { mt: 1.15 }); lens(v, 1, () => { for (let n = 0; n < 15; n++) { const x = -260 + (n % 8) * 104 + (n > 7 ? 50 : 0), y = n > 7 ? 256 : 232; oval(x, y, 30, 5, '#e6c79c'); oval(x + 48, y + 3, 9, 3, '#6d625c'); oval(x + 47, y + 2, 5, 1.6, '#a59a90'); } const x = 190 + p.go * 110; person('dad', x + 62, 246, { step: now * 5, h2: [-10, -60] }); kid(x, 250, now, { face: back && p.go > 0.9 ? -1 : 1, step: back && p.go > 0.9 ? null : now * 6, h1: [2, -78], h2: [-8, -76], nod: -0.05 }); bundle(x - (back && p.go > 0.9 ? -10 : 10), 217, 0.6); S.dust(236, now, 0.12); });
    },
    /** 何巴：驴头朝着另一边。m：ask 摩西伸手 · no 他摇头 · hand 手搭在驴背上 */
    hobab({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; land(v, now, 'dusk', { mt: 1 }); lens(v, 0.75, () => Z.camp(now, { x0: -800, x1: 170, y: 228, rows: 3, k: 0.7, smoke: 1, lit: 0.6 })); lens(v, 0.6, () => { if (p.z < 1) Z.cloudBank(60, 60, 190, 44, now, 1, '#f0c8a8', '#b98a98'); });
      lens(v, 1, () => { donkey(320, 254, 1.5, now, { load: 1 }); person('mosesold', 146, 250, { h1: m === 'ask' ? [36, -66 + Math.sin(now * 1.6) * 2] : [18, -50], h2: m === 'ask' ? [28, -56] : null, breath: Math.sin(now * 1.5) }); person('hobab', 274, 252, m === 'hand' ? { face: 1, nod: 0.26, lean: 0.1, h1: [40, -68], h2: [32, -64] } : { face: -1, nod: m === 'no' ? Math.sin(now * 2.4) * 0.05 : 0.06, h2: [-30, -70], h1: m === 'no' ? [22, -58] : [8, -42] }); });
    },
    /** 约柜走在前面。arms 摩西举手 */
    arkgo({ now, p }) {
      const v = cam(p, now), a = p.arms; land(v, now, 'day', { go: now * 22 }); lens(v, 0.6, () => { glow(230, 40, 170, 0.5, '255,240,200'); Z.cloudBank(220, 44, 420, 62, now, 1, '#f8f2e4', '#d8d2c6'); });
      lens(v, 1, () => { file(-60, 232, 16, now, { k: 1 }); H.carried(260, 248, now, { who: ['cohen', 'cohen2', 'levi1', 'levi2'], cover: 0, shine: 0.5 }); person('mosesold', 92, 252, { step: a > 0.5 ? null : now * 5.4, nod: -0.2 * a, h1: [lerp(18, 26, a), lerp(-50, -104, a)], h2: [lerp(-4, 16, a), lerp(-42, -106, a)] }); S.dust(260, now, 0.18); });
    },
    /** 停下来了，傍晚 */
    arkrest({ now, p }) { const v = cam(p, now); land(v, now, 'dusk', {}); lens(v, 0.6, () => { glow(260, 40, 150, 0.5, '255,220,170'); Z.cloudBank(260, 50, 300, 56, now, 1, '#f2cfb4', '#b98a98'); }); lens(v, 0.8, () => Z.camp(now, { x0: -800, x1: 1200, y: 226, rows: 1, k: 0.7, lit: 0.7, people: 1 })); lens(v, 1, () => { H.ark(272, 250, 1.05, { cover: 0, shine: 0.6 }); person('mosesold', 124, 252, { nod: 0.1, h1: [34, -62], h2: [28, -54], breath: Math.sin(now * 1.3) }); person('cohen', 382, 246, { face: -1, nod: 0.2 }); }); },
    /** 男孩倒头就睡 */
    asleep({ now, p }) { const v = cam(p, now); land(v, now, 'night', {}); lens(v, 0.8, () => Z.camp(now, { x0: -800, x1: 1200, y: 226, rows: 2, k: 0.7, lit: 0.8 })); lens(v, 1, () => { tent(276, 240, 1.35, { lit: 0.8, c: '#454160', d: '#312f50' }); H.sleeper(176, 252, 0.8, now, { skin: '#b57c55', hair: '#2a1a18', blanket: '#e0b060', edge: '#f4dca0' }); poly([[218, 246], [230, 245], [233, 252], [218, 252]], '#7a5236'); bundle(112, 253, 0.8); person('dad', 92, 250, { sit: 1, seat: 18, nod: 0.3, h1: [24, -26], h2: [20, -24] }); oil(222, 222, 0.001, now, 0); glow(180, 230, 90, 0.35, '255,200,130'); }); },
    /** 营地的边上，几个人凑在火旁 */
    edge({ now, p }) { const v = cam(p, now); land(v, now, 'night', {}); lens(v, 0.7, () => Z.camp(now, { x0: 60, x1: 1200, y: 226, rows: 3, k: 0.6, lit: 0.8, people: 0 })); lens(v, 1, () => { blaze(200, 248, 26, 22, now); limb([[186, 250], [214, 248]], '#5a3a2c', 5); person('man2', 142, 254, { sit: 1, seat: 16, lean: 0.24, nod: 0.12, h1: [30, -62 + Math.sin(now * 2.4) * 3], h2: [22, -26] }); person('brother', 262, 254, { face: -1, sit: 1, seat: 16, lean: 0.26, nod: 0.1, h1: [24, -26], h2: [20, -26] }); person('woman', 310, 252, { face: -1, lean: 0.2, nod: 0.16, h1: [24, -66], h2: [10, -44] }); person('elder', 92, 252, { lean: 0.16, nod: 0.1, h1: [16, -46] }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
