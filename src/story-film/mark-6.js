// 《马可福音》第 6 章，「讲成故事」：人人都在说他是谁：木匠、先知、复活的约翰、鬼；五个饼分不完，夜里水面上走来一团光。耶稣只画成光；约翰的死只画停在门外的空盘子。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, LIGHT, SYN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 }, G = GOSPEL_FOLK, SEA = { ...C, storm: 0 };
/** 本章自己的：herodias 希罗底、dancer 她的女儿、noble 宾客、sick1 sick2 街上的病人 */
const MORE = { herodias: { ...FOLK.woman, top: '#5f2f6f', cloth: '#5f2f6f', shade: '#472254', sash: '#f0b451', edge: '#f4cf7d', wrap: undefined, crown: 1, hair: '#1d1518' }, dancer: { ...FOLK.woman, top: '#e08a5a', cloth: '#e08a5a', shade: '#b9683f', sash: '#f4dca0', edge: '#f4cf7d', wrap: undefined, hair: '#2a1a18' }, noble1: { ...FOLK.man, top: '#3f6f7f', cloth: '#3f6f7f', shade: '#2d525f', sash: '#e0b060', edge: '#f4cf7d', turban: '#d9c08a' }, noble2: { ...FOLK.governor }, noble3: { ...FOLK.elder, top: '#6f7f3f', cloth: '#6f7f3f', shade: '#54612e', sash: '#e0b060' }, sick1: { ...FOLK.man, top: '#b8a888', cloth: '#b8a888', shade: '#93856a' }, sick2: { ...FOLK.woman, top: '#8a93a8', cloth: '#8a93a8', shade: '#697186', wrap: '#c9cfda', band: '#697186' } };
const START = {
  walk: { ...C, x: -40 }, syn: { ...C, buzz: 0, turn: 0 }, table: { ...C, rub: 0 }, heal: { ...C, up: 0 }, leaveT: { ...C, x: 380 },
  send: { ...C, pile: 0, one: 0 }, door: { ...C, open: 0, x: 60 }, shut: { ...C, open: 0, x: 150, dust: 0 }, oil: { ...C, up: 0 },
  court: { ...C, news: 0, pale: 0 }, blame: { ...C, point: 0 }, cell: { ...C, listen: 0 }, feast: { ...C, dance: 0, oath: 0, still: 0, gx: 150 }, hall: { ...C, near: 0 }, feastLate: { ...C, dance: 0, oath: 0, still: 1, gx: 90 }, dish: { ...C, on: 0 }, grave: { ...C, x: 60 },
  back: { ...C, stir: 0, busy: 0 }, nap: { ...SEA, doze: 0 }, race: { ...C, x: -120 }, land: { ...C, light: 0 },
  ask: { ...C, sun: 0, t: 0 }, five: { ...C, put: 0 }, field: { ...C, sit: 0, eve: 0, px: 300 }, breakb: { ...C, open: 0 }, deal: { ...C, px: 268, trip: 0 }, asleep: { ...C, nod: 0 }, twelve: { ...C, fill: 0, lift: 0 },
  mount: { ...C, away: 0 }, row: { ...SEA, storm: 0.35, lx: 620, see: 0, cry: 0, near: 0 }, aboard: { ...SEA, storm: 0.3, look: 0 },
  shoreG: { ...C, x: 200, run: 0 }, market: { ...C, x: -60, reach: 0 }, rolled: { ...C, x: 0 }, market2: { ...C, x: 0 }, watch: { ...C, lean: 0 },
};
export const BEATS = chain(START, [
  ['耶稣回老家了', 'walk', 7, { x: 90, cx: 200, cy: 146, z: 0.95 }],
  ['彼得心里还搁着', 'walk', 6, { x: 130, cx: 90, cy: 160, z: 1.9 }],
  ['到了安息日，会堂里', 'syn', 7, { cx: 210, cy: 150, z: 1 }],
  ['听着听着，后排有人', 'syn', 6, { buzz: 1, cx: 60, cy: 166, z: 2 }],
  ['这不就是那个木匠吗', 'syn', 6, { cx: 104, cy: 170, z: 2.4 }],
  ['他家的门朝哪边开', 'table', 7, { rub: 1, cx: 200, cy: 180, z: 1.6 }],
  ['他们就是不能接受他', 'syn', 6, { turn: 1, buzz: 1, cx: 190, cy: 150, z: 0.95 }],
  ['他在那里不能行什么神迹', 'heal', 7, { up: 1, cx: 190, cy: 176, z: 1.6 }],
  ['彼得跟着他走出村子', 'leaveT', 7, { x: 200, cx: 200, cy: 146, z: 1 }],
  ['他把十二个门徒叫来', 'send', 7, { cx: 200, cy: 148, z: 0.95 }],
  ['干粮，不带', 'send', 7, { pile: 0.6, cx: 250, cy: 184, z: 1.9 }],
  ['彼得脚边的东西越堆越高', 'send', 6, { pile: 1, one: 1, cx: 262, cy: 172, z: 1.45 }],
  ['进了一户人家，就住在那里', 'door', 7, { open: 1, x: 150, cx: 190, cy: 160, z: 1.25 }],
  ['要是没有人接待', 'shut', 7, { x: 70, dust: 1, cx: 116, cy: 176, z: 1.6 }],
  ['他们就上路了，叫人悔改', 'oil', 7, { up: 1, cx: 200, cy: 172, z: 1.5 }],
  ['彼得低头看自己的手', 'oil', 6, { cx: 158, cy: 172, z: 2.9 }],
  ['耶稣的名声越传越远', 'court', 7, { news: 1, cx: 220, cy: 146, z: 1 }],
  ['希律的脸白了', 'court', 6, { pale: 1, cx: 322, cy: 150, z: 2.3 }],
  ['约翰就是在约旦河边给人', 'blame', 7, { point: 1, cx: 220, cy: 156, z: 1.3 }],
  ['希律把他锁进了监牢', 'cell', 8, { listen: 1, cx: 236, cy: 166, z: 1.5 }],
  ['后来到了希律的生日', 'feast', 7, { dance: 1, cx: 200, cy: 146, z: 0.95 }],
  ['希律向她发誓', 'feast', 6, { dance: 0, oath: 1, gx: 232, cx: 292, cy: 154, z: 1.8 }],
  ['女孩出去问她母亲', 'hall', 7, { near: 1, cx: 200, cy: 162, z: 1.6 }],
  ['女孩急忙回来', 'feastLate', 6, { gx: 238, cx: 210, cy: 148, z: 1.05 }],
  ['王非常难过', 'feastLate', 6, { cx: 326, cy: 150, z: 2.4 }],
  ['约翰就这样死在监牢里', 'dish', 8, { on: 1, cx: 200, cy: 190, z: 1.5 }],
  ['约翰的门徒来把他领走', 'grave', 7, { x: 150, cx: 200, cy: 156, z: 1.1 }],
  ['出去的十二个人都回来了', 'back', 7, { stir: 1, cx: 200, cy: 156, z: 1.15 }],
  ['来找他们的人进进出出', 'back', 6, { busy: 1, cx: 196, cy: 172, z: 1.7 }],
  ['他们坐上船走了', 'nap', 7, { doze: 1, cx: 250, cy: 166, z: 1.6 }],
  ['可是岸上有人认出了', 'race', 7, { x: 60, cx: 200, cy: 150, z: 1 }],
  ['那个没有人的地方，站满了人', 'land', 6, { cx: 190, cy: 140, z: 0.8 }],
  ['耶稣下了船，看着他们', 'land', 7, { light: 1, cx: 262, cy: 156, z: 1.3 }],
  ['太阳偏西了', 'field', 6, { cx: 200, cy: 130, z: 0.85 }],
  ['门徒走到他跟前', 'ask', 6, { t: 1, cx: 270, cy: 150, z: 1.6 }],
  ['彼得看了看那片人', 'field', 6, { px: 290, cx: 180, cy: 142, z: 1.05 }],
  ['他们去看了，回来说', 'five', 7, { put: 1, cx: 200, cy: 200, z: 2 }],
  ['耶稣叫大家坐在青草地上', 'field', 8, { sit: 1, cx: 110, cy: 160, z: 1.1 }],
  ['他拿起饼和鱼', 'breakb', 8, { open: 1, z: 1.15 }],
  ['彼得两只手捧着几块饼', 'deal', 7, { px: 128, trip: 0.4, cx: 160, cy: 168, z: 1.45 }],
  ['他又捧了一捧', 'deal', 7, { px: 250, trip: 1, cx: 210, cy: 158, z: 1.15 }],
  ['天快黑的时候', 'asleep', 7, { nod: 1, cx: 196, cy: 192, z: 2 }],
  ['门徒把剩下的碎饼和鱼', 'twelve', 7, { fill: 1, cx: 200, cy: 150, z: 0.95 }],
  ['彼得抱着一个篮子', 'twelve', 7, { lift: 1, cx: 176, cy: 164, z: 2.1 }],
  ['耶稣立刻催他们上船', 'mount', 7, { away: 0.6, cx: 250, cy: 140, z: 1.15 }],
  ['到了晚上，船在湖中央', 'mount', 7, { away: 1, cx: 170, cy: 130, z: 0.9 }],
  ['风迎面吹来', 'row', 7, { cx: 206, cy: 168, z: 1.6 }],
  ['耶稣看见他们摇得很辛苦', 'row', 7, { lx: 480, cx: 260, cy: 140, z: 0.75 }],
  ['最先看见的是安得烈', 'row', 7, { lx: 420, see: 1, cx: 310, cy: 158, z: 1.2 }],
  ['字不知道是谁先喊出来的', 'row', 6, { cry: 1, cx: 214, cy: 164, z: 1.7 }],
  ['放心，是我，不要怕', 'row', 7, { lx: 384, near: 1, cry: 0.3, cx: 318, cy: 156, z: 1.35 }],
  ['他上了船，到他们那里', 'aboard', 7, { storm: 0, cx: 200, cy: 142, z: 0.9 }],
  ['这些日子，人人都在说', 'aboard', 7, { cx: 264, cy: 152, z: 2 }],
  ['他们坐在那里，惊奇极了', 'aboard', 8, { look: 1, cx: 140, cy: 184, z: 2.1 }],
  ['天亮了，船在革尼撒勒', 'shoreG', 7, { run: 0.4, cx: 230, cy: 150, z: 1.05 }],
  ['那个人转身就跑', 'rolled', 7, { x: 1, cx: 200, cy: 156, z: 1.1 }],
  ['街市两边都放满了垫子', 'market', 7, { x: 90, cx: 170, cy: 160, z: 1.05 }],
  ['一只手伸出来，又一只手', 'market', 8, { x: 200, reach: 1, cx: 200, cy: 186, z: 1.75 }],
  ['垫子卷起来，扛在肩上', 'market2', 7, { x: 1, cx: 200, cy: 156, z: 1.15 }],
  ['人群后面站着几个从', 'watch', 8, { lean: 1, cx: 214, cy: 156, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, bush, rock } = S, { tone, crowd, little, loaf, matt } = X.A, mix = X.mix;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1, LOOK = { ...FOLK, ...G, ...MORE };
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null), veil = (a, c = '14,16,52') => X.dim(a, c);
  const kneel = (who, x, y, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1; limb([[x - 3 * f * k, y - 4 * k], [x - 21 * f * k, y - 3 * k]], LOOK[who].shade, 8 * k); g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 600); g.clip(); person(who, x, y + 25 * k, o); g.restore(); };
  /** 躺在垫子上的人，头朝左，盖着毯子 */
  const lying = (who, x, y, now, { k = 0.9, c = '#8a93a8', mat = 1 } = {}) => { if (mat) matt(x, y + 3, 1.55 * k); put(x + 46 * k, y - 13 * k, k, () => person(who, 0, 0, { breath: Math.sin(now * 1.1) }), -Math.PI / 2); poly([[x - 12 * k, y], [x - 14 * k, y - 22 * k], [x + 6 * k, y - 26 * k], [x + 56 * k, y - 17 * k], [x + 60 * k, y]], c); limb([[x - 12 * k, y - 1], [x - 13 * k, y - 21 * k]], '#efe6d2', 3.4 * k); };
  const staffAt = (x, y, f = 1) => limb([[x + f * 22, y], [x + f * 22, y - 82]], '#8a5a34', 3.2);

  function walkSet({ now, p, B }, face) {
    const v = cam(p, now), st = go(p, B, 'x', now) ?? null, x = p.x; X.road(v, now, { city: 1 });
    lens(v, 1, () => { X.jesus(x + face * 100, 262, now, { h: 108, lean: 0.12 * face }); for (const [w, d, y, n] of [['peter', 30, 262, 0], ['james', -20, 256, 1], ['john', -58, 264, 2], ['andrew', -98, 257, 3], ['levi', -138, 263, 4]]) person(w, x + face * d, y, { face, step: st === null ? null : st + n, nod: n === 0 ? 0.16 : 0.03, h1: n === 0 ? [14, -44] : null, breath: br(now, n), ...(n < 2 ? RIM : {}) }); });
  }
  const walk = (a) => walkSet(a, 1), leaveT = (a) => walkSet(a, -1);
  /** 会堂：后排的人交头接耳 */
  function syn({ now, p }) {
    const v = cam(p, now), b = p.buzz, t = p.turn; X.synagogue(v, now, { seated: 7 });
    lens(v, 1, () => { X.jesus(SYN.stand - 4, 246, now, { h: 108, to: [SYN.stand + 34, 186], grip: 0.9 }); person('peter', 392, 252, { face: -1, breath: br(now), ...RIM }); person('john', 420, 256, { face: -1, breath: br(now, 1) });
      const seat = (w, x, y, f, n, o = {}) => { box(x - 22, y - 16, 40, 5, '#7d5a3e', 1); for (const u of [-18, 12]) box(x + u, y - 12, 4, 13, '#6b4a32'); person(w, x, y, { sit: 1, seat: 18, face: t > 0.5 && n % 2 ? -1 : f, breath: br(now, n), k: 0.98, ...o }); };
      seat('bearer1', 20, 254, 1, 0, { lean: 0.18 * b, nod: 0.05 * b, h1: b > 0.4 ? [31, -46 + Math.sin(now * 3) * 2] : null }); seat('farmer', 70, 256, b > 0.4 ? -1 : 1, 1, { lean: 0.1 * b, h1: b > 0.4 ? [16, -66] : null }); seat('man2', 122, 254, b > 0.4 ? -1 : 1, 2, { h1: b > 0.4 ? [-24, -62] : null, h2: b > 0.4 ? [14, -58] : null, nod: 0.05 * Math.sin(now * 2) * b }); seat('elder', 172, 258, 1, 3, { nod: t * 0.2, h1: t > 0.4 ? [13, -44] : null, h2: t > 0.4 ? [18, -40] : null, lean: -0.08 * t }); seat('hired2', -30, 256, 1, 4, { lean: 0.14 * b }); });
  }
  /** 哪一家还用着他做的桌子 */
  function tableSet({ now, p }) {
    const v = cam(p, now), r = Math.sin(now * 1.6) * 16 * p.rub; X.bethany(v, now, { fire: 0.6, open: 0.4 });
    lens(v, 1, () => { person('woman', 312, 252, { face: -1, h1: [36, -48], h2: [28, -46], nod: 0.15, breath: br(now, 1) }); person('boy', 252, 258, { k: 0.72, sit: 1, seat: 26, face: -1, h1: [26, -52], breath: br(now, 2) }); box(116, 214, 164, 8, '#b98450', 2); limb([[118, 215], [278, 215]], '#dcae72', 2); for (const u of [124, 262]) { box(u, 222, 9, 36, '#8a5f3a'); } limb([[132, 238], [262, 238]], '#8a5f3a', 5); for (const u of [146, 190, 236]) { limb([[u - 12, 218], [u + 10, 218.6]], 'rgba(110,68,38,.45)', 1.2); } for (const u of [128, 266]) { oval(u, 218, 2.2, 2.2, '#6b4528'); }
      person('elder', 92, 258, { sit: 1, seat: 24, face: 1, lean: 0.16, nod: 0.2, h1: [44 + r * 0.3, -43], h2: [28, -40], breath: br(now) }); box(72, 234, 34, 6, '#7d5a3e', 2); for (const u of [76, 99]) box(u, 240, 5, 18, '#6b4a32'); loaf(218, 214, 0.9); X.cup(244, 214, 0.8, 0); put(176, 214, 0.9, () => { poly([[-14, -10], [14, -10], [8, 0], [-8, 0]], '#b8683c'); oval(0, -10, 14, 3.4, '#8a6a3a'); }); });
  }
  function heal({ now, p }) {
    const v = cam(p, now), u = p.up; X.town(v, now, { time: 'dusk' });
    lens(v, 1, () => { X.jesus(150, 254, now, { h: 104, lean: 0.3 * (1 - u * 0.5), to: [204, lerp(236, 192, u)], grip: 1 }); person('peter', 88, 254, { breath: br(now), ...RIM }); person('john', 56, 258, { breath: br(now, 1) }); if (u < 0.45) { lying('sick1', 226, 256, now, { c: '#8a7a6a' }); } else { matt(236, 262, 1.4); kneel('sick1', 222, 256, { face: -1, h1: [22, -56], h2: [16, -52], nod: -0.1, breath: br(now), ...RIM }); } person('sick2', 296, 254, { sit: 1, seat: 12, legs: 'cross', face: -1, h1: [22, -36], breath: br(now, 2), ...RIM }); person('woman2', 336, 252, { face: -1, breath: br(now, 3) }); });
  }
  /** 两个两个地派出去：脚边一堆不带的东西 */
  function send({ now, p }) {
    const v = cam(p, now), q = p.pile; X.road(v, now, {}); const one = p.one;
    lens(v, 1, () => { [['thomas', 40], ['philipg', 72], ['levi', -8], ['judas', -40], ['simonz', 372], ['jamesalph', 404], ['thaddaeus', 440], ['bartholomew', 472]].forEach(([w, x], n) => person(w, x, 248 + (n % 2) * 4, { k: 0.95, face: x < 150 ? 1 : -1, breath: br(now, n) })); X.jesus(152, 262, now, { h: 108, lean: 0.06 }); person('james', 104, 262, { breath: br(now, 1), ...RIM }); person('john', 330, 262, { face: -1, breath: br(now, 2), ...RIM });
      const down = q > 0.02 && q < 0.96; staffAt(254, 264, -1); person('andrew', 296, 264, { face: -1, breath: br(now, 4), ...RIM, h1: [24, -56] }); staffAt(296, 264, -1); person('peter', 254, 264, { face: -1, h1: [22, -56], h2: down ? [-22 + Math.sin(now * 2) * 5, -32] : [-4, -40], nod: 0.22 * (1 - one * 0.5), breath: br(now), ...RIM });
      const it = (n, x, y, f) => { const u = cl(q * 5 - n); if (u > 0.01) put(x, lerp(y - 46, y, u * u), 1, f); }; it(0, 196, 268, () => { poly([[-22, 0], [-24, -18], [-12, -27], [12, -27], [22, -16], [20, 0]], '#8a6442'); limb([[-12, -26], [0, -36], [12, -26]], '#6b4a32', 3); limb([[-22, -13], [21, -12]], '#b98a5a', 2.2); }); it(1, 222, 272, () => { loaf(0, 0, 1); loaf(-12, 1, 0.9); }); it(2, 176, 274, () => { poly([[-22, 0], [-18, -9], [14, -10], [22, 0]], '#4f7fa0'); limb([[-20, -4], [20, -4]], '#e9dcc0', 1.6); }); it(3, 210, 279, () => X.coins(0, 0, 7, 0.9, 40)); it(4, 196, 246, () => { loaf(0, -4, 0.9); }); });
  }
  /** 敲门：有人开门，有人不开 */
  function doorSet({ now, p, B }, shut) {
    const v = cam(p, now), st = go(p, B, 'x', now), x = p.x, d = shut ? p.dust : 0; X.town(v, now, { time: 'dusk', open: shut ? 0 : p.open, lit: shut ? 0.15 : 0.8 }); const f = shut ? -1 : 1;
    lens(v, 1, () => { if (!shut) { person('zebedee', 240, 246, { face: -1, a: 1, h1: [34, -56], h2: [-20, -52], breath: br(now, 2) }); person('boy', 262, 250, { k: 0.7, face: -1, breath: br(now, 3) }); }
      const kick = shut && !st && d > 0.5 ? Math.max(0, Math.sin(now * 4)) : 0; staffAt(x, 262, f); person('andrew', x - f * 46, 258, { face: f, step: st, h1: [22, -56], breath: br(now, 1) }); staffAt(x - f * 46, 258, f); person('peter', x, 262 - kick * 3, { face: f, step: st ?? (kick > 0.02 ? now * 4 : null), h1: [22, -56], nod: shut ? 0.2 : 0, breath: br(now) });
      if (d > 0.3) for (let n = 0; n < 14; n++) { const u = W1(now * 0.64 + n / 14); oval(x + (RN[n] - 0.5) * 50 * (0.5 + u), 264 - u * 18, 5 + u * 8, 3 + u * 5, `rgba(226,200,150,${0.6 * d * (1 - u)})`); } });
  }
  const door = (a) => doorSet(a, false), shut = (a) => doorSet(a, true);
  function oil({ now, p }) {
    const v = cam(p, now), u = p.up; X.bethany(v, now, { time: 'dusk', lit: 0.7, open: 1 });
    lens(v, 1, () => { X.couch(246, 250, 118); if (u < 0.5) lying('sick1', 246, 230, now, { k: 0.86, c: '#a88a7a', mat: 0 }); else person('sick1', 232, 262, { sit: 1, seat: 36, face: -1, h1: [22, -50], h2: [16, -46], breath: br(now, 2) }); person('woman2', 326, 256, { face: -1, h1: [12, -72], breath: br(now, 3) }); const a = 1 - cl(u * 2 - 0.9); kneel('andrew', 114, 258, { breath: br(now, 1), h1: [20, -40] }); S.jar(136, 260, 0.6, '#c2713f'); person('peter', 160, 260, { lean: 0.34 * a, nod: lerp(0.3, 0.08, a), h1: [lerp(39, 36, a), lerp(-66, -46, a)], h2: [lerp(35, 30, a), lerp(-52, -44, a)], breath: br(now) }); if (a < 0.4) { glow(182, 204, 26, 0.4, '255,214,140'); } });
  }

  // ── 王宫 ──
  const HX = 330, HY = 214;
  const herod = (now, o = {}) => person('herod', HX, HY, { sit: 1, seat: 27, face: -1, breath: br(now), ...o });
  function court({ now, p }) {
    const v = cam(p, now), q = p.news, a = p.pale; X.A.audience(v, now, {}); lens(v, 1, () => { ['noble1', 'noble3', 'noble2'].forEach((w, n) => person(w, lerp(-60, 210, q) - n * 52, 252 + (n % 2) * 6, { face: n === 1 && q > 0.95 && Math.sin(now * 1.1) > 0 ? -1 : 1, step: q < 0.96 && q > 0.01 ? now * 7 : null, h1: n === 0 ? [30, -62 + Math.sin(now * 2.4) * 4] : n === 2 ? [24, -72] : null, breath: br(now, n) })); person('gsoldier', 440, 226, { face: -1 }); herod(now, { lean: lerp(0.08, -0.12, a), nod: -0.12 * a, h1: [lerp(24, 13, a), lerp(-40, -62, a)], h2: a > 0.4 ? [-6, -34] : null }); }); veil(0.22 * a, '20,18,60');
  }
  function blame({ now, p }) {
    const v = cam(p, now), q = p.point; X.A.audience(v, now, {}); lens(v, 1, () => { person('gsoldier', 60, 246, {}); person('gsoldier', 24, 250, {}); person('herodias', 384, HY, { sit: 1, seat: 27, face: -1, lean: -0.05, h1: [13, -44], h2: [17, -40], breath: br(now, 1) }); person('baptist', 176, 254, { h1: [lerp(14, 38, q), lerp(-46, -74 + Math.sin(now * 2.2) * 2, q)], h2: [9, -42], lean: 0.06, breath: br(now, 2) }); herod(now, { lean: -0.05, nod: 0.1, h1: [16, -46] }); });
  }
  /** 牢里：约翰坐着讲，希律在门外听 */
  function cell({ now, p }) {
    const v = cam(p, now), q = p.listen; X.A.prison(v, now, {}); lens(v, 1, () => { person('baptist', 150, 248, { sit: 1, seat: 14, legs: 'cross', face: 1, h1: [26, -44 + Math.sin(now * 1.7) * 3], h2: [16, -28], breath: br(now, 1), rim: 0.35, rimC: '255,190,110' }); X.A.chainOf(70, 158, 132, 226, 18); g.save(); g.beginPath(); g.rect(293, 86, 74, 146); g.clip(); person('herod', lerp(420, 334, q), 236, { face: -1, step: q < 0.95 ? now * 6 : null, lean: 0.1 * q, nod: 0.1, h1: [24, -62], h2: [12, -60], breath: br(now), rim: 0.6, rimC: '255,190,110' }); g.restore(); for (let n = 0; n < 8; n++) limb([[296 + n * 9.7, 88], [296 + n * 9.7, 230]], '#8a8590', 3); for (const u of [94, 222]) limb([[293, u], [367, u]], '#6c6876', 5); });
  }
  /** 生日宴 */
  function feast({ now, p, B }) {
    const v = cam(p, now), d = p.dance, st = go(p, B, 'gx', now); X.A.audience(v, now, { night: 1 });
    lens(v, 1, () => { [['noble1', -30, 1], ['noble3', 22, 1], ['noble2', 74, 1], ['centurion', 126, 1]].forEach(([w, x, f], n) => { person(LOOK[w] ? w : 'noble1', x, 236, { sit: 1, seat: 20, face: f, h1: p.still > 0.5 ? null : n % 2 ? [26, -58] : [20, -48 + Math.sin(now * 5 + n) * 2 * d], h2: p.still > 0.5 ? null : [22, -46], nod: p.still * 0.12, breath: br(now, n) }); }); box(-60, 216, 214, 7, '#a5764a', 2); box(-60, 223, 214, 20, '#efe4cc'); limb([[-60, 238], [154, 238]], '#a83f5f', 2); for (let n = 0; n < 6; n++) { if (n % 2) X.cup(-40 + n * 36, 217, 0.8); else { oval(-40 + n * 36, 214, 13, 3.4, '#c9ced6'); oval(-46 + n * 36, 210, 5, 4.6, '#7a3f5a'); oval(-37 + n * 36, 210, 5, 4.6, '#c98a3a'); } }
      person('noble3', 450, 232, { face: -1, sit: 0, breath: br(now, 5) }); person('gsoldier', 490, 238, { face: -1 }); herod(now, { lean: p.oath * 0.16 - p.still * 0.02, nod: p.still * 0.42, h1: p.still > 0.5 ? [13, -46] : p.oath > 0.4 ? [32, -76] : [22, -48], h2: p.still > 0.5 ? [8, -44] : null });
      const w = Math.sin(now * 2.4), gx = p.gx + w * 16 * d; if (d > 0.1) { for (const s of [-1, 1]) limb(Array.from({ length: 9 }, (_, n) => [gx + s * (20 + n * 7), 190 - 26 * Math.sin(now * 2.4 + n * 0.5 * s) - n * 2]), s > 0 ? '#f4dca0' : '#f0b98a', 4.4 * d); } person('dancer', gx, 256, { face: d > 0.1 ? (Math.cos(now * 1.2) > 0 ? 1 : -1) : 1, step: d > 0.1 ? now * 4 : st, lean: 0.14 * w * d, h1: d > 0.1 ? [24, -98 + w * 6] : p.still > 0.5 ? [22, -60] : null, h2: d > 0.1 ? [-22, -96 - w * 6] : null, breath: br(now, 6) }); });
    veil(p.still * 0.18, '16,12,44');
  }
  /** 宴席门外的过道 */
  const corridor = (v, now, lit = 1) => { S.wash(['#231a38', '#33264a', '#453352'], -120, 220); lens(v, 1, () => { for (let r = 0; r < 9; r++) for (let n = -20; n < 28; n++) box(n * 64 + (r % 2) * 32, 10 + r * 24, 61, 21, ['#4a3b58', '#443552', '#50405e'][(n * 5 + r * 3 + 90) % 3], 1); box(-1600, 226, 3600, 900, '#3a2c48'); limb([[-1600, 227], [1900, 227]], '#6a5470', 2); for (let n = -10; n < 20; n++) limb([[n * 70, 230], [(n * 70 - 200) * 1.6 + 200, 330]], 'rgba(20,10,34,.35)', 1.6); box(318, 74, 86, 154, '#6a5470', 3); box(328, 84, 66, 144, mix('#3a2436', '#ffc878', lit)); glow(361, 150, 170, 0.6 * lit, '255,190,110'); poly([[328, 228], [394, 228], [330, 330], [60, 330]], `rgba(255,196,120,${0.24 * lit})`); }); };
  function hall({ now, p }) {
    const v = cam(p, now), q = p.near; corridor(v, now); lens(v, 1, () => { person('herodias', 148, 254, { face: 1, lean: 0.12 * q, nod: 0.06, h1: [lerp(12, 28, q), -70], h2: [12, -44], breath: br(now, 1), rim: 0.4, rimC: '255,190,110' }); person('dancer', lerp(310, 204, q), 256, { face: -1, step: q < 0.96 ? now * 7 : null, lean: 0.1, h1: [18, -54], breath: br(now), rim: 0.4, rimC: '255,190,110' }); });
  }
  /** 空盘子，一盏灯，停在地上的影子 */
  function dish({ now, p }) {
    const v = cam(p, now), f = Math.sin(now * 7) * 0.03 + Math.sin(now * 3.1) * 0.02; corridor(v, now, 0.25); lens(v, 1, () => { box(236, 178, 26, 6, '#7d5a3e', 1); poly([[242, 184], [256, 184], [249, 198]], '#6b4a32'); S.oil(248, 177, 1.1, now, 1); glow(248, 166, 190, 0.4, '255,196,110');
      const y = 242; fade(0.7, () => { g.save(); g.translate(196, y + 5); g.transform(1 + f, 0, 0.0, 1, 0, 0); poly([[34, -6], [-20, -7], [-150, 6], [-176, 14], [-150, 22], [-20, 12], [34, 8]], '#150d24'); g.restore(); }); oval(200, y, 44, 10, '#8f949c'); oval(200, y - 2, 43, 9, '#d3d7dc'); oval(200, y - 1.6, 32, 6, '#aab0b8'); g.beginPath(); g.ellipse(200, y - 2, 41, 8, 0, 3.6, 5.6); g.strokeStyle = '#fff4d8'; g.lineWidth = 2; g.stroke(); limb([[180, y - 3], [206, y - 4]], 'rgba(255,240,206,.7)', 1.6); }); veil(0.12 * p.on, '10,8,30');
  }
  function grave({ now, p, B }) {
    const v = cam(p, now), st = go(p, B, 'x', now); X.tomb(v, now, { time: 'dusk', open: 1, flowers: 0 }); lens(v, 1, () => { for (const [w, d, n] of [['brother2', 36, 0], ['man', 0, 1], ['bearer2', -40, 2]]) person(w, p.x + d, 256 + (n % 2) * 6, { step: st === null ? null : st + n, nod: 0.36, lean: 0.06, h1: [13, -44], h2: [9, -42], breath: br(now, n) }); });
  }

  // ── 五个饼 ──
  function back({ now, p }) {
    const v = cam(p, now), b = p.busy; X.lake(v, now, { nets: 1 }); lens(v, 0.92, () => { if (b > 0.02) crowd(-300, 720, 236, Math.round(26 * b), now * 1.5, { k: 1.45, seed: 17, spread: 5, arms: 0.2 }); });
    lens(v, 1, () => { [['philipg', 62, 1], ['levi', 96, 1], ['thomas', 306, -1], ['simonz', 340, -1], ['judas', 372, -1]].forEach(([w, x, f], n) => person(w, x, 248, { face: f, breath: br(now, n), h1: n % 2 ? [28, -66 + Math.sin(now * 3 + n) * 5] : null, k: 0.95 })); X.jesus(200, 256, now, { h: 108 }); [['james', 136, 1], ['peter', 252, -1], ['andrew', 284, -1], ['john', 106, 1]].forEach(([w, x, f], n) => person(w, x, 262 + (n % 2) * 4, { face: f, lean: 0.08, breath: br(now, n), h1: [30, -70 + Math.sin(now * 3.4 + n * 2) * 7], h2: n === 1 ? [-18, -62 - Math.sin(now * 3) * 5] : null, ...RIM }));
      if (b > 0.02) { const wk = (w, x0, s, y, n) => { const u = W1(now * 0.055 * Math.abs(s) + RN[n]), x = s > 0 ? lerp(-140, 540, u) : lerp(540, -140, u); person(w, x, y, { face: s > 0 ? 1 : -1, step: now * 6 + n, a: 1, h1: [18, -58] }); }; wk('woman', 0, 1, 276, 3); wk('man2', 0, -1.2, 280, 8); } });
  }
  function nap({ now, p }) {
    const v = cam(p, now), d = p.doze; X.afloat(v, now, { time: 'day', sail: 0.9, oars: 0, coast: 0.8, crew: () => { X.jesus(-88, BOAT.floor - 12, now, { h: 90 }); person('john', -30, -4, { k: 0.86, sit: 1, seat: 18, nod: 0.3 * d, breath: br(now, 1), ...RIM }); person('james', 24, -4, { k: 0.86, sit: 1, seat: 18, face: -1, nod: 0.45 * d, h1: [16, -30], breath: br(now, 2) }); person('peter', 88, -4, { k: 0.86, sit: 1, seat: 18, face: -1, lean: -0.28 * d, nod: lerp(0, 0.75, d) + Math.sin(now * 0.8) * 0.03, h1: [14, -26], h2: [11, -24], breath: Math.sin(now * 0.9) * 1.4 }); person('andrew', 116, -8, { k: 0.82, sit: 1, seat: 18, face: 1, lean: 0.12, breath: br(now, 3) }); } });
  }
  function race({ now, p }) {
    const v = cam(p, now), x = p.x; X.lake(v, now, { boat: 0, nets: 0, far: 0 }); lens(v, 0.7, () => X.boat(250 + p.x * 0.1, 206, 0.34, { sail: 0.9, now, crew: () => { X.jesus(-80, -10, now, { h: 90 }); for (const u of [0, 50]) little(u, -4, 2.4, '#7a8a94', {}); } })); lens(v, 0.94, () => { for (let n = 0; n < 24; n++) { const u = x * 1.3 - 260 + n * 25; little(u, 242 + (n % 3) * 3 - Math.abs(Math.sin(now * 7 + n)) * 3, 1.5, tone(['#b8763f', '#8a9a8f', '#a86a7a', '#c9b48a', '#5a8a94'][n % 5], 'day'), { wrap: n % 2 ? '#e6dcc4' : null, arm: n % 4 === 0 ? 1 : 0 }); } });
    lens(v, 1, () => { [['bearer1', 150, 0.8], ['farmer', 100, 0], ['woman2', 54, 2], ['boy', 24, 3], ['man', -14, 1], ['bearer4', -62, 2.4], ['woman', -108, 0.6]].forEach(([w, d, n]) => person(w, x + d + 60, 262 + (n * 5) % 9, { k: w === 'boy' ? 0.7 : 1, step: now * 10 + n, lean: 0.26, h1: [28, -64 + Math.sin(now * 5 + n) * 8], h2: [-10, -52] })); });
  }
  function land({ now, p }) {
    const v = cam(p, now), L = p.light; X.lake(v, now, { boat: 1, nets: 0 }); lens(v, 0.9, () => { crowd(-460, 190, 236, 44, now, { k: 1.4, seed: 23, spread: 14, face: 1, arms: 0.25 }); }); lens(v, 1, () => { [['woman', 30, 0], ['man2', 66, 1], ['bearer3', 102, 2], ['elder', -8, 3], ['woman2', 136, 4], ['farmer', -46, 5]].forEach(([w, x, n]) => person(w, x, 254 + (n % 2) * 7, { breath: br(now, n), h1: n % 3 === 0 ? [28, -62] : null, ...(L > 0.5 ? RIM : {}) })); person('girl', 160, 262, { k: 0.72, h1: [22, -60], breath: br(now, 6) }); X.jesus(lerp(312, 236, L), lerp(236, 256, L), now, { h: 108, lean: -0.16 * L }); person('peter', 322, 252, { face: -1, breath: br(now), lean: -0.04, h1: [8, -40] }); person('andrew', 360, 250, { face: -1, breath: br(now, 1) }); });
  }
  /** 草地上一片一片的人：sit 0 挤成一堆站着 → 1 一块一块坐开 */
  const plots = (v, now, sit, time) => lens(v, 0.86, () => { for (let q = 0; q < 10; q++) { const row = q % 2, cx = -330 + Math.floor(q / 2) * 122 + row * 58, y = 224 + row * 26 - Math.max(0, (cx - 60) * 0.16); if (sit > 0.4) { oval(cx, y + 4, 52, 10, tone('#8fa04a', time)); } for (let n = 0; n < 11; n++) { const r = Math.floor(n / 6), x = lerp(-380 + W1(q * 0.137 + n * 0.0909) * 620, cx - 37 + (n % 6) * 15 + r * 8, sit), yy = lerp(218 + n * 2.6 + RN[q * 11 + n] * 4, y - 5 + r * 9, sit), c = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#7a6fa0', '#d8c9a8'][(q * 3 + n * 5) % 7]; little(x, yy + Math.sin(now * 1.5 + n + q) * 0.3, 1.22, tone(c, time), { face: 1, sit: sit > 0.55 ? 1 : 0, wrap: (n + q) % 3 ? tone('#e6dcc4', time) : null, skin: tone('#94603d', time) }); } } });
  /** 太阳偏西：整幅罩一层暖光 */
  const late = () => { g.fillStyle = 'rgba(244,150,70,.17)'; g.fillRect(-1600, -900, 3800, 2400); };
  function field({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', sunX: 70, sunY: 96, crowd: 0 }); if (p.sit < 0.3) lens(v, 0.7, () => crowd(-500, 210, 216, 46, now, { k: 0.85, seed: 70, spread: 8, face: 1 })); plots(v, now, p.sit, 'day'); lens(v, 1, () => { X.jesus(324, HILL.y(324) + 4, now, { h: 108 }); person('peter', p.px, HILL.y(p.px) + 8, { face: -1, h1: p.sit > 0.4 ? [32, -66] : [15, -88], breath: br(now), ...RIM }); person('john', 362, HILL.y(362) + 6, { face: -1, breath: br(now, 1), ...RIM }); }); late();
  }
  function ask({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', sunX: 70, sunY: 96, crowd: 46, sit: 0 }); lens(v, 1, () => { X.jesus(322, HILL.y(322) + 4, now, { h: 108, lean: -0.08 }); for (const [w, x, n] of [['philipg', 176, 3], ['peter', 268, 0], ['andrew', 232, 1], ['john', 206, 2]]) person(w, x - (1 - p.t) * 70, HILL.y(x - (1 - p.t) * 70) + 8, { step: p.t < 0.95 ? now * 7 + n : null, lean: n === 0 ? 0.14 : 0.05, h1: n === 0 ? [30, -64] : n === 1 ? [-28, -64] : null, breath: br(now, n), ...RIM }); }); late();
  }
  /** 五个饼、两条鱼，放进篮子里还空着一半 */
  function five({ now, p }) {
    const v = cam(p, now), q = p.put; X.hillside(v, now, { time: 'day', sunX: 70, sunY: 96, crowd: 36 }); lens(v, 1, () => { const X0 = 200, y = 262, top = y - 40; const drop = (n) => cl(q * 7.6 - n); X.basket(X0, y, 2); oval(X0, top, 42, 13, '#5a3f26'); g.beginPath(); g.ellipse(X0, top, 42, 13, 0, 0, 6.283); g.strokeStyle = '#d9ae6c'; g.lineWidth = 5; g.stroke(); limb([[X0 + 4, top - 7], [X0 + 30, top - 5]], '#7a5836', 2); limb([[X0 + 2, top + 5], [X0 + 32, top + 4]], '#7a5836', 2);
      [[-22, -3, 0], [-6, -5, 1], [-26, 4, 2], [-10, 4, 3], [-17, 0, 4]].forEach(([a, b, n]) => { const u = drop(n); if (u > 0) loaf(X0 + a, lerp(top - 24, top + b + 3, u * u), 0.92); }); [[12, 0, 5], [16, 6, 6]].forEach(([a, b, n]) => { const u = drop(n); if (u > 0) X.fish(X0 + a, lerp(top - 24, top + b, u * u), 0.95, -0.2 + (n - 5) * 0.3); }); person('andrew', 124, 266, { h1: [36, -56], h2: [30, -52], lean: 0.2, nod: 0.25, breath: br(now, 1) }); person('peter', 280, 266, { face: -1, h1: [36, -54], h2: [15, -50], lean: 0.16, nod: 0.28, breath: br(now) }); }); late();
  }
  /** 近看：两道光掰开一个饼，掰下来的一直有 */
  function breakb({ now, p }) {
    const v = cam(p, now), q = p.open; X.hillside(v, now, { time: 'day', sunX: 70, sunY: 96, crowd: 30 }); g.fillStyle = 'rgba(70,46,34,.28)'; g.fillRect(-1600, -900, 3800, 2400);
    lens(v, 1, () => { glow(200, 130, 200, 0.7, '255,214,130'); const gap = 5 + 17 * q; for (const f of [-1, 1]) { const hx = 200 + f * (40 + gap); for (const [w, a, c] of [[96, 0.1, '255,214,130'], [66, 0.12, '255,226,152'], [38, 0.16, '255,240,196']]) poly([[200 + f * 34 - w * 0.5, -160], [200 + f * 34 + w * 0.5, -160], [hx + w * 0.8, 150], [hx - w * 0.8, 150]], `rgba(${c},${a})`); glow(hx, 150, 62, 0.55, '255,240,196'); }
      for (const f of [-1, 1]) put(200 + f * gap, 150, 0.62, () => { g.beginPath(); g.ellipse(0, 0, 50, 31, 0, f > 0 ? -1.57 : 1.57, f > 0 ? 1.57 : 4.71); g.closePath(); g.fillStyle = '#c98a48'; g.fill(); g.beginPath(); g.ellipse(f * -0.5, -4, 45, 25, 0, f > 0 ? -1.57 : 1.57, f > 0 ? 1.57 : 4.71); g.closePath(); g.fillStyle = '#e0ab66'; g.fill(); limb([[0, -29], [f * 5, -17], [f * -2, -6], [f * 6, 6], [f * -1, 17], [f * 3, 29]], '#fbeccb', 8); limb([[f * 20, -18], [f * 30, -6]], '#b0763a', 2.4); limb([[f * 16, 2], [f * 28, 14]], '#b0763a', 2.4); }, f * 0.2 * q);
      if (q > 0.3) for (let n = 0; n < 9; n++) { const u = W1(now * 0.22 + n / 9), a = 200 + (RN[n] - 0.5) * 60, b = 172 + u * u * 96; fade(Math.min(1, u * 6), () => put(a + (RN[n + 9] - 0.5) * 60 * u, b, 0.72, () => { poly([[-11, 3], [-7, -7], [5, -9], [12, -1], [7, 7], [-5, 8]], '#d9a35c'); poly([[-7, -7], [5, -9], [3, -2], [-5, 0]], '#fbeccb'); }, n + u * 2)); } for (const [x, k] of [[128, 1.5], [272, 1.5], [200, 1.7]]) X.basket(x, 282, k, { loaf: 5 }); });
  }
  function deal({ now, p, B }) {
    const v = cam(p, now), st = go(p, B, 'px', now), out = B.p.trip < 0.5, face = out ? -1 : 1; X.hillside(v, now, { time: 'dusk', crowd: 0 }); plots(v, now, 1, 'dusk'); lens(v, 1, () => { X.jesus(324, HILL.y(324) + 4, now, { h: 108, to: [288, HILL.y(290) - 50], grip: out ? 0.2 : 1 }); if (!out) { loaf(288, HILL.y(290) - 46, 0.95); loaf(280, HILL.y(290) - 40, 0.8); } person('john', 372, HILL.y(372) + 6, { face: -1, breath: br(now, 1), h1: [28, -56], ...RIM });
      const has = [1, 1, 1, 0]; [['woman', 16], ['farmer', 52], ['bearer3', 88], ['elder', -24]].forEach(([w, x], n) => { person(w, x, 264 + (n % 2) * 5, { sit: 1, seat: 12, legs: 'cross', h1: n === 2 && out ? [30, -50] : [19, -46 + Math.sin(now * 2 + n) * 5], breath: br(now, n) }); if (has[n] && !(n === 2 && out && st)) loaf(x + (n === 2 && out ? 31 : 20), 264 + (n % 2) * 5 - 43 + (n === 2 && out ? -5 : Math.sin(now * 2 + n) * 5), 0.55); });
      const px = p.px, y = HILL.y(px) + 10; person('peter', px, y, { face, step: st, lean: out && !st ? 0.3 : 0.06, h1: [28, -52], h2: [22, -50], nod: 0.1, breath: br(now), ...RIM }); if (out) { const ly = y - 54 + (st ? 0 : 8), n = st ? 3 : 1; for (let q = 0; q < n; q++) loaf(px + face * (24 + (q % 2) * 9), ly - Math.floor(q / 2) * 7, 0.72); } person('andrew', 196, HILL.y(196) + 26, { face: -1, step: now * 5, h1: [26, -52], h2: [20, -50] }); loaf(172, HILL.y(196) + 26 - 52, 0.72); });
  }
  function asleep({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'dusk', crowd: 34 }); lens(v, 1, () => { person('man', 276, 262, { sit: 1, seat: 12, legs: 'cross', face: -1, lean: -0.12, h1: [10, -30], breath: br(now, 2) }); person('woman', 172, 264, { sit: 1, seat: 12, legs: 'cross', face: 1, nod: 0.3, h1: [30, -30], h2: [24, -26], breath: br(now) }); put(214, 262, 0.7, () => person('boy', 0, 0, { sit: 1, seat: 12, legs: 'cross', face: -1, lean: 0.55, nod: 0.5 * p.nod + 0.1, h1: [15, -20], h2: [6, -16], breath: Math.sin(now * 1.1) * 1.2 })); loaf(205, 254, 0.62, 0); limb([[199, 247], [204, 250]], '#fbeccb', 3); loaf(236, 270, 0.7); });
  }
  function twelve({ now, p }) {
    const v = cam(p, now), f = p.fill, L = p.lift; X.hillside(v, now, { time: 'dusk', crowd: 40 }); lens(v, 1, () => { X.jesus(346, HILL.y(346) + 6, now, { h: 108 }); [['john', 48, 1], ['levi', 276, -1], ['thomas', 306, -1], ['philipg', 14, 1]].forEach(([w, x, d], n) => person(w, x, HILL.y(x) + 8, { face: d, lean: 0.24, nod: 0.2, h1: [30, -38 + Math.sin(now * 3 + n) * 5], h2: [24, -36], breath: br(now, n) })); for (let n = 0; n < 12; n++) { const x = 20 + (n % 6) * 46 + (n > 5 ? 22 : 0), y = (n > 5 ? 274 : 256) - (n > 5 ? 0 : Math.max(0, 250 - HILL.y(x))); if (L > 0.05 && [2, 3, 4, 9].includes(n)) continue; X.basket(x, y, 0.95, { loaf: Math.round(cl(f * 12 - n) * 5), fish: f * 12 > n + 1 && n % 3 === 0 ? 2 : 0 }); }
      const y = 268 + 4; if (L > 0.05) X.basket(lerp(188, 193, L), lerp(256, y - 30, L), 1.15, { loaf: 6, fish: 1 }); person('peter', 160, y, { lean: lerp(0.4, -0.08, L), nod: 0.25, h1: [lerp(30, 36, L), lerp(-26, -46, L)], h2: [lerp(24, 22, L), lerp(-22, -38, L)], breath: br(now), ...RIM }); });
  }

  // ── 夜里的湖 ──
  function mount({ now, p }) {
    const v = cam(p, now), a = p.away; X.hillside(v, now, { time: 'night', crowd: 0, flowers: 0 }); lens(v, 0.5, () => { const x = lerp(170, 60, a), y = lerp(202, 186, a); glow(x + 6, y - 6, 18, 0.5, '255,206,130'); X.boat(x, y, lerp(0.34, 0.2, a), { now, time: 'night', oars: 1, crew: () => { for (const u of [-60, -20, 30, 76]) little(u, -4, 2.2, '#4a4a6a', {}); } }); }); lens(v, 1, () => { const q = ramp(a, 0.6, 0.95); X.jesus(lerp(236, 330, a), HILL.y(lerp(236, 330, a)) + 5, now, { h: lerp(108, LIGHT.kneel + 14, q), bright: 1.05 }); if (q < 0.5) for (let n = 0; n < 7; n++) little(-40 - n * 22 - a * 60, 254 + (n % 2) * 6, 1.6, '#3f3f5e', { face: -1, wrap: n % 2 ? '#7a7a94' : null, skin: '#6a4638' }); });
  }
  const crewRow = (now, p) => { const c = p.cry ?? 0, s = p.see ?? 0, hard = Math.sin(now * 1.7), r = (w, x, y, n) => person(w, x, y, { k: 0.86, sit: 1, seat: 20, face: s > 0.5 ? 1 : -1, lean: s > 0.5 ? -0.1 - 0.12 * c : 0.1 + hard * 0.28, nod: s > 0.5 ? 0 : 0.15, h1: s > 0.5 ? (c > 0.5 ? [22, -78 + Math.sin(now * 9 + n) * 3] : [26, -44]) : [32 + hard * 5, -38], h2: s > 0.5 ? (c > 0.5 ? [16, -74] : [22, -42]) : [28 + hard * 5, -36], breath: br(now, n) }); r('john', -78, -6, 1); r('james', -34, -4, 2); r('peter', 40, -4, 3); person('andrew', 98, -4, { k: 0.86, sit: s > 0.5 ? 0 : 1, seat: 20, face: s > 0.5 ? 1 : -1, lean: s > 0.5 ? -0.14 * c : 0.1 + hard * 0.28, h1: s > 0.5 ? [36, -72] : [32 + hard * 5, -38], h2: s > 0.5 ? [10, -56] : [28 + hard * 5, -36], breath: br(now, 4) }); };
  const wind = (now, a) => { for (let n = 0; n < 12; n++) { const u = W1(now * 0.7 + n / 12), y = 60 + RN[n + 4] * 130; limb([[lerp(620, -220, u), y], [lerp(620, -220, u) + 50, y - 2]], `rgba(206,220,244,${0.35 * a * Math.sin(Math.PI * u)})`, 1.8); } };
  /** 水上走来的光，脚下的水是亮的 */
  const onWater = (x, now, h = 92) => { const y = 226 + Math.sin(now * 1.1) * 2; for (let n = 0; n < 7; n++) { const w = 14 + n * 7 + 3 * Math.sin(now * 2 + n * 2); limb([[x - w, y + 4 + n * 6], [x + w, y + 4 + n * 6]], `rgba(255,232,170,${0.75 - n * 0.09})`, 2.6); } for (let n = 0; n < 2; n++) { const u = W1(now * 0.35 + n * 0.5); g.beginPath(); g.ellipse(x, y + 1, 12 + u * 34, 3 + u * 7, 0, 0, 6.283); g.strokeStyle = `rgba(255,240,200,${0.7 * (1 - u)})`; g.lineWidth = 1.8; g.stroke(); } X.jesus(x, y, now, { h, lean: -0.1 }); };
  function row({ now, p }) {
    const v = cam(p, now); X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0, oars: p.see > 0.5 ? 0.3 : 1, x: 178, crew: () => { baskets(now); crewRow(now, p); } }); lens(v, 1, () => { onWater(p.lx, now, 100); wind(now, 1); });
  }
  const baskets = () => { for (const [x, k] of [[-108, 0.8], [6, 0.72], [66, 0.66]]) X.basket(x, x < -100 ? -26 : -12, k, { loaf: 5 }); };
  function aboard({ now, p }) {
    const v = cam(p, now), k = p.look; X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0, x: 200, crew: () => { X.jesus(92, BOAT.floor - 6, now, { h: 108 }); for (const [x, y, s] of [[-104, -26, 0.95], [-70, -10, 0.95], [-6, -10, 0.85]]) X.basket(x, y, s, { loaf: 6, fish: x === -104 ? 2 : 0 }); person('john', -40, -4, { k: 0.86, sit: 1, seat: 24, face: 1, breath: br(now, 1), ...RIM }); person('james', 22, -4, { k: 0.86, sit: 1, seat: 20, face: 1, h1: [16, -62], breath: br(now, 2), ...RIM }); person('andrew', 50, -4, { k: 0.86, sit: 1, seat: 20, face: 1, h1: [12, -66], breath: br(now, 3), ...RIM }); person('peter', -78, -4, { k: 0.9, sit: 1, seat: 26, face: k > 0.5 ? -1 : 1, nod: 0.4 * k, lean: 0.12 * k, h1: k > 0.5 ? [22, -30] : [14, -40], breath: br(now), ...RIM }); } }); lens(v, 1, () => { wind(now, p.storm * 2.4 - 0.1 > 0 ? p.storm * 2.4 - 0.1 : 0); for (let n = 0; n < 34; n++) oval(-420 + RN[n] * 1300, 242 + RN[n + 50] * 66, 1.5, 0.9, `rgba(238,240,255,${(1 - p.storm * 3 > 0 ? 1 - p.storm * 3 : 0) * (0.4 + 0.35 * Math.sin(now * 1.2 + n))})`); });
  }

  // ── 革尼撒勒 ──
  function shoreG({ now, p }) {
    const v = cam(p, now), r = p.run; X.lake(v, now, { time: 'day', nets: 0 }); lens(v, 1, () => { X.jesus(250, 256, now, { h: 108 }); person('peter', 296, 256, { face: -1, breath: br(now), ...RIM }); person('james', 330, 252, { face: -1, breath: br(now, 1) }); person('andrew', 362, 256, { face: -1, breath: br(now, 2) }); person('hired', 168 - r * 30, 262, { face: 1, h1: [36, -78], h2: [-18, -70], lean: -0.06, breath: br(now, 3), ...RIM }); person('woman2', 96, 256, { h1: [13, -72], breath: br(now, 4) }); person('man2', 60, 260, { breath: br(now, 5) }); });
  }
  const bearers = (x, y, now, a, b, who, n) => { const s = Math.abs(Math.sin(now * 7 + n)) * 1.5; person(a, x + 62, y, { step: now * 7 + n, lean: 0.1, h1: [2, -40], h2: [-6, -40] }); limb([[x - 62, y - 40 - s], [x + 64, y - 40 - s]], '#7d5a3e', 3.6); poly([[x - 48, y - 42 - s], [x + 48, y - 42 - s], [x + 40, y - 32 - s], [x - 40, y - 32 - s]], '#c4a166'); put(x + 38, y - 52 - s, 0.74, () => person(who, 0, 0, {}), -Math.PI / 2); poly([[x - 10, y - 42 - s], [x - 12, y - 60 - s], [x + 44, y - 56 - s], [x + 48, y - 42 - s]], n % 2 ? '#8a7f9a' : '#7f8f6a'); person(b, x - 62, y + 2, { step: now * 7 + n + 1.6, lean: 0.12, h1: [6, -40], h2: [0, -40] }); };
  function rolled({ now, p }) {
    const v = cam(p, now), x = lerp(-120, 60, p.x); X.road(v, now, { city: 1 }); lens(v, 0.8, () => { for (let n = 0; n < 10; n++) little(x * 1.1 - 120 + n * 50, 226 - Math.abs(Math.sin(now * 7 + n)) * 2, 1.5, ['#b8763f', '#8a9a8f', '#a86a7a', '#5a8a94'][n % 4], { wrap: n % 2 ? '#e6dcc4' : null }); }); lens(v, 1, () => { person('hired', x + 330, 254, { step: now * 10, lean: 0.24, h1: [30, -80], h2: [-12, -56] }); bearers(x + 200, 256, now, 'bearer1', 'bearer2', 'sick2', 0); bearers(x + 14, 268, now, 'bearer3', 'bearer4', 'sick1', 3); });
  }
  const marketFolk = (now, q) => { const R = [['sick2', 78, '#8a93a8'], ['sick1', 268, '#a88a7a']]; R.forEach(([w, x, c]) => { lying(w, x, 262, now, { k: 0.8, c }); if (q > 0.05) { limb([[x - 6, 246], [x + 8 * (x < 200 ? 1 : -1), 246 - 26 * q]], '#ad7449', 5.4); oval(x + 8 * (x < 200 ? 1 : -1), 246 - 27 * q, 4, 4, '#ad7449'); } }); };
  function market({ now, p, B }) {
    const v = cam(p, now), q = p.reach, st = go(p, B, 'x', now); X.town(v, now, { crowd: 14 }); lens(v, 0.9, () => { for (const [x, w] of [[-60, 1], [300, 0], [380, 1]]) matt(x, 244, 1.1); });
    lens(v, 1, () => { person('elder', -34, 246, { sit: 1, seat: 12, legs: 'cross', h1: [28, -44], breath: br(now, 1) }); person('jairuswife', 24, 246, { h1: [26, -58], h2: [20, -54], lean: 0.12, breath: br(now, 2) }); person('fatherb', 344, 248, { face: -1, h1: [30, -56], h2: [24, -52], lean: 0.12, breath: br(now, 3) }); X.jesus(p.x, 252, now, { h: 108, lean: 0.06 }); person('peter', p.x - 56, 252, { step: st, breath: br(now), ...RIM }); person('john', p.x - 92, 256, { step: st, breath: br(now, 4) }); marketFolk(now, q);
      if (q > 0.02) { kneel('sick2', 158, 272, { h1: [lerp(16, 40, q), lerp(-46, -58, q)], h2: [14, -44], lean: 0.2, nod: -0.1, breath: br(now, 5), ...RIM }); kneel('leper', 246, 274, { face: -1, h1: [lerp(16, 38, q), lerp(-46, -56, q)], lean: 0.16, nod: -0.1, breath: br(now, 6), ...RIM }); if (q > 0.8) for (const x of [198, 208]) glow(x, 246 - 6, 24 + 3 * Math.sin(now * 2 + x), 0.8, '255,240,196'); } });
  }
  function market2({ now, p }) {
    const v = cam(p, now), x = p.x * 90; X.town(v, now, { crowd: 12, time: 'dusk' }); lens(v, 1, () => { X.jesus(336, 250, now, { h: 108 }); [['sick1', 40, 0], ['sick2', 118, 1], ['leperwell', 196, 2], ['fatherb', -34, 3]].forEach(([w, d, n]) => { const X1 = d + 110 - x, y = 258 + (n % 2) * 8; person(w, X1, y, { face: -1, step: now * 6 + n, h1: [6, -86], nod: -0.05 }); put(X1 + 4, y - 88, 1, () => { box(-26, -7, 50, 14, '#c4a166', 6); oval(24, 0, 4, 7, '#9c7c49'); for (const u of [-14, 6]) limb([[u, -7], [u, 7]], '#8a6a3a', 2); }, 0.12); }); });
  }
  /** 从耶路撒冷来的人，在后面看着 */
  function watch({ now, p }) {
    const v = cam(p, now), q = p.lean; X.town(v, now, { time: 'dusk', crowd: 6 }); lens(v, 1, () => { X.jesus(20, 246, now, { h: 104 }); person('andrew', 74, 250, { sit: 1, seat: 12, legs: 'cross', face: 1, h1: [18, -44 + Math.sin(now * 2) * 5], breath: br(now, 1) }); person('peter', 122, 254, { sit: 1, seat: 12, legs: 'cross', face: -1, h1: [18, -46 + Math.sin(now * 2 + 1) * 5], breath: br(now) }); loaf(92, 250 - 43 + Math.sin(now * 2) * 5, 0.6); loaf(104, 254 - 45 + Math.sin(now * 2 + 1) * 5, 0.6); [['pharisee', 252, 0], ['scribe', 294, 1], ['scribe2', 334, 2]].forEach(([w, x, n]) => person(w, x, 256 + (n % 2) * 6, { face: n === 1 && Math.sin(now * 0.9) > 0.4 ? 1 : -1, lean: 0.1 * q * (n === 0 ? 1.4 : 0.5), nod: 0.14, h1: n === 0 ? [12, -44] : n === 1 ? [15, -70] : null, h2: n === 0 ? [16, -42] : null, breath: br(now, n) })); });
  }
  return { walk, syn, table: tableSet, heal, leaveT, send, door, shut, oil, court, blame, cell, feast, hall, feastLate: feast, dish, grave, back, nap, race, land, ask, five, field, breakb, deal, asleep, twelve, mount, row, aboard, shoreG, rolled, market, market2, watch };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
