// 《马可福音》第 4 章，「讲成故事」：彼得听了一整天听不太懂的故事，夜里风暴来了，讲故事的人在船尾睡着。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HOUSE, LAKE, LIGHT, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 }, SEA = { ...C, storm: 0, wet: 0 };
const START = {
  shore: { ...C, out: 0, px: 120, hold: 0, still: 0 }, tale: { ...C, out: 1, px: 142, hold: 0, still: 1 },
  field: { ...C, x: -60, bird: 0, rock: 0, burn: 0, thorn: 0, good: 0 }, ears: { ...C, bird: 0, joy: 0, gone: 0, thorn: 0, good: 0 },
  ring: { ...C, ask: 0, nod: 0 }, ringTalk: { ...C, ask: 0, nod: 0 }, ringLate: { ...C, ask: 0, nod: 1 },
  lamp: { ...C, cover: 0, reach: 0 }, measure: { ...C, pour: 0, more: 0 },
  sleep: { ...C, day: 1, grow: 0, bed: 0, x: 250, cut: 0 }, palmHand: { ...C, blow: 0 }, mustard: { ...C, grow: 0, bird: 0 },
  leave: { ...SEA, x: 60, sail: 0 }, night: { ...SEA, sleep: 0, cloud: 0 }, squall: { ...SEA, storm: 0.35, sleep: 1, rain: 0, bail: 0, oar: 1, look: 0, wake: 0 },
  hush: { ...SEA, storm: 1, rain: 1, up: 0 }, calm: { ...SEA, up: 1, fear: 0, row: 0 },
};
export const BEATS = chain(START, [
  ['湖边站满了人', 'shore', 7, { cx: 190, cy: 150, z: 0.85 }],
  ['彼得早把一条船备好了', 'shore', 6, { hold: 1, cx: 110, cy: 170, z: 1.5 }],
  ['耶稣就上了一条船', 'shore', 7, { hold: 0, out: 1, px: 142, cx: 220, cy: 160, z: 1.25 }],
  ['水在船底下', 'shore', 6, { still: 1, cx: 200, cy: 142, z: 0.82 }],
  ['彼得也在等', 'shore', 6, { cx: 150, cy: 168, z: 2.1 }],
  ['有一个撒种的人出去撒种', 'shore', 6, { cx: 270, cy: 158, z: 1.7 }],
  ['彼得愣了一下', 'shore', 6, { cx: 56, cy: 160, z: 1.95 }],
  ['那个人挎着一袋种子', 'field', 8, { x: 60, bird: 1, cx: 60, cy: 166, z: 1.35 }],
  ['有的落在石头上', 'field', 7, { x: 230, rock: 1, cx: 214, cy: 190, z: 1.7 }],
  ['太阳一出来', 'field', 7, { x: 330, burn: 1, cx: 206, cy: 208, z: 2.3 }],
  ['有的落在荆棘丛里', 'field', 7, { x: 450, thorn: 1, cx: 388, cy: 194, z: 1.8 }],
  ['还有的落在好土里', 'field', 8, { x: 640, good: 1, cx: 600, cy: 160, z: 1.1 }],
  ['他提高了声音', 'tale', 6, { cx: 190, cy: 140, z: 0.9 }],
  ['彼得等着下半句', 'tale', 6, { cx: 158, cy: 160, z: 2.2 }],
  ['后来有一回', 'ring', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['他们你看我，我看你', 'ring', 6, { ask: 1, cx: 130, cy: 176, z: 1.9 }],
  ['的奥秘已经给了你们', 'ring', 7, { ask: 0, cx: 212, cy: 168, z: 1.6 }],
  ['这话很重', 'ring', 6, { nod: 1, cx: 268, cy: 180, z: 2.6 }],
  ['然后他从头讲给他们听', 'ears', 7, { cx: 330, cy: 140, z: 0.72 }],
  ['第一种像路边', 'ears', 7, { bird: 1, cx: 60, cy: 172, z: 1.7 }],
  ['第二种像石头地', 'ears', 8, { joy: 1, gone: 1, cx: 236, cy: 172, z: 1.55 }],
  ['第三种，荆棘长在心里', 'ears', 8, { thorn: 1, cx: 404, cy: 178, z: 1.8 }],
  ['第四种像好土', 'ears', 7, { good: 1, cx: 590, cy: 168, z: 1.5 }],
  ['彼得在心里把四块地走了一遍', 'ringTalk', 7, { nod: 1, cx: 262, cy: 172, z: 2.1 }],
  ['夜里的屋子', 'lamp', 7, { cover: 1, cx: 200, cy: 172, z: 1.5 }],
  ['谁会这样做呢', 'lamp', 8, { cover: 0, cx: 206, cy: 160, z: 1.15 }],
  ['为了要显露出来的', 'lamp', 6, { reach: 1, cx: 214, cy: 158, z: 2.2 }],
  ['他又叫他们留心听', 'measure', 7, { pour: 1, cx: 200, cy: 172, z: 1.5 }],
  ['而且还要多给你们', 'measure', 7, { more: 1, cx: 214, cy: 196, z: 2.5 }],
  ['最后这一句', 'ringLate', 6, { cx: 250, cy: 164, z: 1.8 }],
  ['好比一个人把种子撒在地上', 'sleep', 6, { x: 180, cx: 190, cy: 160, z: 1.3 }],
  ['撒完了，天黑了', 'sleep', 6, { x: 318, day: 0, cx: 270, cy: 150, z: 1.1 }],
  ['他翻个身，还在睡', 'sleep', 7, { bed: 1, grow: 0.12, cx: 316, cy: 198, z: 2.1 }],
  ['早上他推开门', 'sleep', 7, { bed: 0, day: 1, grow: 0.35, cx: 240, cy: 164, z: 1.35 }],
  ['先是苗，然后是穗', 'sleep', 8, { grow: 1, cx: 120, cy: 190, z: 1.9 }],
  ['庄稼一熟', 'sleep', 7, { x: 170, cut: 1, cx: 170, cy: 160, z: 1.25 }],
  ['那么小，放在手心里', 'palmHand', 7, { blow: 1, z: 1.15 }],
  ['可是种下去，它就长', 'mustard', 9, { grow: 1, bird: 1, cx: 204, cy: 136, z: 1 }],
  ['他就这样一个故事接一个故事', 'tale', 6, { cx: 300, cy: 156, z: 1.5 }],
  ['一切都解释了', 'ringLate', 6, { cx: 256, cy: 166, z: 2.6 }],
  ['到了傍晚，耶稣对门徒说', 'leave', 6, { x: 120, cx: 170, cy: 160, z: 1.3 }],
  ['他本来就在船上', 'leave', 7, { x: 230, sail: 1, cx: 220, cy: 124, z: 0.82 }],
  ['讲了一整天的话', 'night', 7, { sleep: 1, cx: 126, cy: 180, z: 2.1 }],
  ['彼得摇着桨', 'night', 7, { cx: 236, cy: 166, z: 1.5 }],
  ['帆忽然抽了一下', 'night', 6, { cloud: 1, storm: 0.25, cx: 210, cy: 92, z: 1 }],
  ['然后风就到了', 'squall', 5, { storm: 1, rain: 1, cx: 200, cy: 146, z: 0.8 }],
  ['浪打进船里', 'squall', 7, { bail: 1, wet: 0.5, cx: 262, cy: 172, z: 1.7 }],
  ['桨从彼得手里跳出去', 'squall', 6, { oar: 0, wet: 1, cx: 220, cy: 182, z: 2 }],
  ['他在这湖上过了半辈子', 'squall', 6, { cx: 200, cy: 130, z: 0.72 }],
  ['他回头看。船尾那里', 'squall', 7, { look: 1, cx: 124, cy: 178, z: 2 }],
  ['他们抓着船帮', 'squall', 7, { wake: 1, cx: 146, cy: 168, z: 1.6 }],
  ['耶稣醒过来', 'hush', 7, { up: 1, cx: 170, cy: 146, z: 1.1 }],
  ['风停了。', 'hush', 7, { storm: 0, rain: 0, cx: 200, cy: 140, z: 0.8 }],
  ['安得烈的瓢还举在半空', 'calm', 7, { cx: 278, cy: 160, z: 2.1 }],
  ['你们为什么这样胆小', 'calm', 6, { cx: 170, cy: 158, z: 1.35 }],
  ['没有人回答', 'calm', 6, { fear: 1, cx: 250, cy: 172, z: 1.8 }],
  ['他们挤在船的这一头', 'calm', 7, { cx: 252, cy: 158, z: 2.4 }],
  ['彼得把桨捡起来', 'calm', 9, { row: 1, fear: 0.3, cx: 270, cy: 128, z: 0.85 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, sower: { ...GOSPEL_FOLK.farmer } }), X = gospelStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, bush, rock } = S, { tone, crowd, little } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const veil = (a, c = '14,16,52') => X.dim(a, c);
  /** 平躺着的人：头朝左，盖着毯子。(x, y) 是地面上身子的中间 */
  const lying = (who, x, y, now, { k = 1, turn = 0, c = '#7f5a6a', d = '#c99a8a' } = {}) => { box(x - 58 * k, y - 5, 116 * k, 6, '#c4a166', 2); put(x + 48 * k, y - 13 * k, k, () => person(who, 0, 0, { breath: Math.sin(now * 1.1) }), -Math.PI / 2, 1); const h = 24 + Math.sin(now * 1.1) * 1.4 + 5 * Math.sin(Math.PI * turn); poly([[x - 16 * k, y], [x - 18 * k, y - (h - 1) * k], [x + 4 * k, y - (h + 3) * k], [x + 32 * k, y - (h - 2) * k], [x + 56 * k, y - (h - 6) * k], [x + 60 * k, y]], c); limb([[x - 16 * k, y - 1], [x - 17 * k, y - (h - 2) * k]], d, 4 * k); };
  /** 镜头前面的一排后背：听的人，脸朝着湖 */
  const BACKS = ['#6f5a48', '#7f6a8a', '#8a5a4a', '#5a7478', '#9a8258', '#6a7a58', '#a07a5a'], CAPS = ['#2a1c1a', '#d8ccb0', '#3a2a22', '#c2a878', '#8a8078', '#241a1a', '#b4beb8'];
  const backs = (x0, x1, y, now, seed = 0) => { for (let x = x0, n = seed; x < x1; x += 31, n++) { const i = (n * 7) % 190, c = BACKS[i % 7], h = CAPS[(i * 3) % 7]; put(x + (RN[i] - 0.5) * 9, y + RN[i + 7] * 9 + Math.sin(now * 1.1 + i) * 0.6, 1, () => { poly([[-17, 90], [-15, 10], [-8, 1], [8, 1], [15, 10], [17, 90]], c); poly([[3, 1], [8, 1], [15, 10], [17, 90], [6, 90]], X.mix(c, '#2a1c2a', 0.2)); oval(0, -8, 9, 10.6, h); if (i % 2) poly([[-8.6, -7], [8.6, -7], [11, 12], [-11, 12]], h); }); } };

  /** 湖边：船推出去几步，彼得站在浅水里拉着缆绳，人都在岸上 */
  function shore({ now, p, B }) {
    const v = cam(p, now); X.lake(v, now, { boat: 0, nets: 0, far: 2 }); const bx = lerp(196, 288, p.out), by = 206 + Math.sin(now * 0.9) * 1.6, mv = 1 - p.still;
    lens(v, 0.9, () => { crowd(-330, 60, 226, 22, now, { k: 1.25, seed: 4, spread: 8, face: 1, arms: 0.25 * mv }); crowd(420, 720, 226, 16, now, { k: 1.25, seed: 31, spread: 8, face: -1, arms: 0.2 * mv }); });
    lens(v, 1, () => {
      X.boat(bx, by, 0.86, { now, rot: Math.sin(now * 0.7) * 0.012, crew: () => { X.jesus(-8, BOAT.floor - 6, now, { h: 84 }); } });
      const px = p.px, wade = cl(p.out), hx = px + 24, st = go(p, B, 'px', now); if (wade > 0.05) limb([[hx, 200 + wade * 6], [(hx + bx - 122) / 2 + 4, 214], [bx - 122, by - 36]], '#8a6a48', 2.4);
      const wob = Math.sin(now * 2.6) * 3 * p.hold;
      for (const [w, x, f] of [['man2', -34, 1], ['woman2', 0, 1], ['farmer', 34, 1]]) person(w, x + wob + (1 - p.still) * Math.sin(now * 1.4 + x) * 2, 248, { face: f, breath: br(now, x), nod: 0.04, h1: p.still < 0.4 ? [22, -58 + Math.sin(now * 2 + x) * 3] : null, lean: 0.06 * (1 - p.still) });
      person('peter', px, 250 - 4 * wade, { face: p.hold > 0.5 ? -1 : 1, step: st, lean: p.hold > 0.5 ? -0.05 : 0.08 * wade * (1 - p.still), breath: br(now), h1: p.hold > 0.4 ? [31, -70] : wade > 0.1 ? [24, -48] : null, h2: p.hold > 0.4 ? [-30, -66] : wade > 0.1 ? [19, -46] : null, nod: p.still * -0.05, ...RIM });
      if (wade > 0.05) fade(wade, () => { oval(px + 2, 249, 25, 5, '#4f8ea2'); for (let n = 0; n < 2; n++) { const u = W1(now * 0.3 + n * 0.5); g.beginPath(); g.ellipse(px + 2, 249, 16 + u * 20, 4 + u * 4, 0, 0, 6.283); g.strokeStyle = `rgba(236,248,248,${0.5 * (1 - u)})`; g.lineWidth = 1.4; g.stroke(); } });
      for (const [w, x] of [['woman', 372], ['boy', 400], ['man', 430]]) person(w, x, 250, { face: -1, k: w === 'boy' ? 0.72 : 1, breath: br(now, x), nod: 0.03 });
      backs(-520, 900, 288, now);
    });
  }

  // 比喻里的地：路 x -20–110、石头 160–270、荆棘 330–450、好土 500 往右
  const FY = 238;
  const stalk = (x, y, h, now, { ear = 0, c = '#6f9a4a', c2 = '#e6bd58' } = {}) => { if (h < 0.6) return; const w = Math.sin(now * 1.2 + x * 0.05) * h * 0.08; limb([[x, y], [x + w * 0.4, y - h * 0.5], [x + w, y - h]], ear > 0.5 ? c2 : c, 2.2); if (h > 7) for (const f of [-1, 1]) limb([[x + w * 0.3, y - h * 0.35], [x + w * 0.4 + f * Math.min(7, h * 0.35), y - h * 0.6]], ear > 0.5 ? '#c99a3e' : c, 1.7); if (ear > 0.05) { oval(x + w, y - h - 4 * ear, 2.8 * ear, 6.6 * ear, '#f0cf74', 0.15); limb([[x + w, y - h - 8 * ear], [x + w + 2, y - h - 15 * ear]], '#e6bd58', 1); } };
  const thornBush = (x, y, k, now) => { if (k < 0.03) return; put(x, y, k, () => { for (let n = 0; n < 7; n++) { const t = (n - 3) / 3, w = Math.sin(now * 0.8 + n) * 1.4, P = [[t * 6, 0], [t * 20, -26 - RN[n] * 8], [t * 30 + w, -50 - RN[n + 9] * 14 + Math.abs(t) * 16], [t * 42 + w, -46 + Math.abs(t) * 20]]; limb(P, n % 2 ? '#6a5a3c' : '#57693c', 3); for (let m = 1; m < 4; m++) { const [a, b] = P[m]; limb([[a, b], [a + 6, b - 5]], '#4a4030', 1.6); limb([[a, b], [a - 5, b - 6]], '#4a4030', 1.6); } } }); };
  const crow = (x, y, k, now, fly = 1, c = '#3a3344') => put(x, y, k, () => { const f = Math.sin(now * 10 + x * 0.1) * 9 * fly; if (fly > 0.3) for (const s of [-1, 1]) poly([[-3, -4], [s * 8 - 2, -16 - f], [s * 18 - 4, -13 - f * 1.3], [5, -2]], s < 0 ? '#2a2434' : c); oval(0, -3, 9, 4.6, c, -0.1); poly([[-7, -4], [-18, -7], [-17, -1]], c); oval(8, -7, 4.2, 4, c); poly([[11, -8], [17, -6], [11, -5]], '#d9a03f'); if (fly < 0.3) { limb([[-1, 1], [-1, 6]], '#8a6a34', 1.2); limb([[3, 1], [3, 6]], '#8a6a34', 1.2); } });
  function ground(v, now, { time = 'day', hot = 0 } = {}) {
    sky(time, v, now, { sun: [250, lerp(40, 8, hot), 15 + 5 * hot], hills: [tone('#a5a08c', time), tone('#94936a', time)], y: 178 }); if (hot > 0.02) lens(v, 0.14, () => glow(250, 8, 260, 0.6 * hot, '255,232,150'));
    lens(v, 0.55, () => { flat(192, tone('#b9b374', time)); for (let n = 0; n < 8; n++) X.olive(-300 + n * 190, 202, 0.55 + RN[n] * 0.15, now, time); });
    lens(v, 1, () => {
      flat(226, tone('#a57a4e', time)); for (let n = 0; n < 40; n++) limb([[470 + n * 26, 230], [470 + n * 26 - 60, 330]], 'rgba(90,54,34,.28)', 3);
      for (let r = 0; r < 4; r++) limb([[-1500, 234 + r * r * 5 + r * 5], [1900, 234 + r * r * 5 + r * 5]], 'rgba(90,54,34,.14)', 2);
      poly([[-20, 226], [104, 226], [84, 330], [-90, 330]], tone('#dcc294', time)); for (const u of [6, 60]) limb([[u + 8, 228], [u - 26, 330]], 'rgba(130,92,56,.35)', 3); for (let n = 0; n < 14; n++) oval(-30 + RN[n] * 110, 234 + RN[n + 40] * 50, 4 + RN[n] * 4, 1.6, '#c4a878');
      poly([[150, 228], [286, 228], [292, 330], [130, 330]], tone('#b89a78', time)); for (let n = 0; n < 11; n++) rock(158 + n * 12.4, 238 + (n % 3) * 9, 0.42 + RN[n + 3] * 0.4, tone('#b3a592', time), tone('#8f8272', time));
      for (let n = 0; n < 5; n++) bush(-300 + n * 56, 230, 0.5, tone('#7f9058', time));
    });
  }
  const seedBag = (x, y, f = 1) => put(x, y, 1, () => { limb([[f * -6, -78], [f * 12, -46]], '#7a5a3a', 2.4); poly([[f * 2, -52], [f * 20, -52], [f * 23, -34], [f * 12, -29], [f, -34]], '#d9c08a'); limb([[f * 3, -51], [f * 19, -51]], '#a8854a', 2); });
  function field({ now, p, B }) {
    const v = cam(p, now); ground(v, now, { hot: p.burn * (1 - p.thorn) }); const st = go(p, B, 'x', now), x = p.x, sw = Math.sin(now * 2.4);
    lens(v, 1, () => {
      for (let n = 0; n < 9; n++) { const a = 162 + n * 13, h = p.rock * (15 + RN[n] * 9), dead = p.burn; put(a, FY - 1, 1, () => { if (h > 1) { const droop = dead * 9; limb([[0, 0], [droop * 0.2, -h * 0.6 * (1 - dead * 0.3)], [droop, -h * (1 - dead * 0.55)]], X.mix('#6fae4a', '#a5763a', dead), 2.2); for (const f of [-1, 1]) limb([[droop * 0.4, -h * 0.55 * (1 - dead * 0.4)], [f * 6 + droop * 0.6, -h * 0.78 * (1 - dead * 0.7)]], X.mix('#83c258', '#b98a4a', dead), 2.4); } }); }
      if (p.burn > 0.05) for (let n = 0; n < 5; n++) { const u = W1(now * 0.24 + n * 0.2); limb([[166 + n * 25, 226 - u * 40], [170 + n * 25 + Math.sin(now * 2 + n) * 4, 216 - u * 40]], `rgba(255,240,200,${0.45 * p.burn * Math.sin(Math.PI * u)})`, 2); }
      for (let n = 0; n < 9; n++) stalk(334 + n * 14, FY, p.thorn * (16 + RN[n] * 8) * (1 - 0.25 * p.thorn), now, { c: X.mix('#7fb055', '#a8a060', p.thorn) }); for (let n = 0; n < 5; n++) thornBush(334 + n * 29, FY + 4 + (n % 2) * 5, lerp(0.3, 1.02, p.thorn) + RN[n] * 0.12, now);
      for (let r = 0; r < 2; r++) for (let n = 0; n < 34; n++) stalk(506 + n * 12 + r * 6, FY - 6 + r * 16, p.good * (44 + RN[n + r * 20] * 14), now, { ear: cl(p.good * 2 - 1) });
    });
    lens(v, 1, () => {
      person('sower', x, FY + 12, { step: st, h1: [lerp(16, 36, 0.5 + sw * 0.5), lerp(-44, -70, 0.5 + sw * 0.5)], h2: [14, -42], breath: br(now), nod: 0.08 }); seedBag(x, FY + 12); if (p.good < 0.5 || st) for (let n = 0; n < 11; n++) { const u = W1(now * 0.75 + n * 0.09); oval(x + 32 + u * (26 + RN[n] * 34), FY + 12 - 68 - Math.sin(u * 2.2) * 14 + u * u * 74, 1.7, 1.5, `rgba(248,222,140,${1 - u * 0.4})`); }
      if (p.bird > 0.02) { for (let n = 0; n < 9; n++) if (n / 9 > p.bird * 0.7) oval(6 + n * 9, FY + 6 + (n % 3) * 5, 2, 1.6, '#f3d98a'); for (let n = 0; n < 4; n++) { const k = cl(p.bird * 1.4 - n * 0.12), tx = [16, 44, 70, 92][n], pk = k > 0.98 ? Math.max(0, Math.sin(now * 5 + n)) * 4 : 0; crow(lerp(tx + 190, tx, k), lerp(20, FY + 2 + (n % 2) * 8, k) + pk, 1, now + n, k > 0.98 ? 0 : 1); } }
    });
  }
  /** 四种听的人站在四块地上：话像金色的种子落进手里 */
  function ears({ now, p }) {
    const v = cam(p, now); ground(v, now, { time: 'dusk' });
    const grain = (x, y, a = 1) => { if (a < 0.02) return; glow(x, y, 20, 0.8 * a, '255,220,130'); oval(x, y, 3.4, 4.6, `rgba(255,240,190,${a})`, 0.3); };
    lens(v, 1, () => {
      for (let n = 0; n < 26; n++) { const u = W1(now * 0.12 + RN[n]), x = -40 + RN[n + 40] * 720; oval(x, u * 210 - 20, 1.7, 2.2, `rgba(255,232,160,${0.7 * Math.sin(Math.PI * u)})`); }
      { const b = p.bird, hit = cl(b * 2.2), off = cl(b * 2.2 - 1.2), bx = lerp(lerp(230, 82, hit), -190, off), by = lerp(lerp(40, 176, hit), 30, off); person('man2', 56, FY + 8, { h1: [22, -58 - 16 * off], h2: [17, -56], lean: -0.08 * off, nod: -0.25 * off, breath: br(now) }); if (off <= 0.01) grain(80, 180, 1); if (b > 0.02 && b < 0.995) { crow(bx, by, 1.5, now, 1, '#2a2030'); if (off > 0.01) grain(bx + 24 * (off > 0 ? -1 : 1), by - 6, 1); } }
      { const q = p.joy, gone = ramp(p.gone, 0.72, 1), x = 214 + gone * 34, up = q * (1 - gone); grain(236 - gone * 18, FY - lerp(60, 0, ramp(p.gone, 0.6, 0.8)), 1 - gone * 0.7); person('bearer3', x, FY + 8, { face: 1, h1: [lerp(18, 20, up), lerp(-54, -100, up)], h2: [lerp(14, -14, up), lerp(-50, -102, up)], lean: 0.3 * gone, nod: 0.2 * gone, breath: up * Math.abs(Math.sin(now * 5)) * 2 }); if (gone > 0.02) for (let n = 0; n < 12; n++) { const u = W1(now * 0.9 + n / 12); limb([[120 + u * 260, 130 + n * 9], [146 + u * 260, 128 + n * 9]], `rgba(240,214,170,${0.4 * gone * Math.sin(Math.PI * u)})`, 2); } }
      { const t = p.thorn; person('rich', 398, FY + 6, { sit: 1, seat: 24, h1: [24, -34 + Math.sin(now * 3) * 2], h2: [18, -32], nod: 0.25, lean: 0.14, breath: br(now, 3) }); box(384, FY - 12, 22, 18, '#7d5a3e', 2); for (let n = 0; n < 4; n++) for (let m = 0; m < 3 + n; m++) oval(426 + n * 11, FY - 16 - m * 2.6, 5, 2, m % 2 ? '#e3c069' : '#c49a44'); box(416, FY - 14, 52, 5, '#a87c50', 1); for (const u of [420, 460]) box(u, FY - 10, 4, 18, '#6b4a32'); grain(404, FY - 88 + t * 10, lerp(1, 0.25, t)); for (let n = 0; n < 6; n++) thornBush(344 + n * 23, FY + 10 + (n % 2) * 4, t * (n > 0 && n < 5 ? 0.5 : 1.2) + 0.1, now); }
      { const q = p.good; for (let n = 0; n < 24; n++) stalk(516 + n * 9, FY - 4, q * (52 + RN[n] * 16), now, { ear: cl(q * 2 - 1) }); person('woman2', 592, FY + 10, { h1: [15, -62], h2: [12, -60], nod: 0.14, breath: br(now, 2), ...RIM }); grain(607, FY - 54, 1); for (let n = 0; n < 24; n++) if (Math.abs(n - 8) > 1) stalk(510 + n * 9.4, FY + 18, q * (38 + RN[n + 30] * 14), now, { ear: cl(q * 2 - 1) }); }
    });
  }
  /** 人散了：门徒围着他坐在船旁边。ask 有人开口，nod 彼得低头想 */
  function ring({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'day', nets: 1 }); const f = LAKE.floor;
    lens(v, 1, () => {
      const seat = (w, x, y, face, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', face, breath: br(now, x), k: 0.96, ...RIM, ...o });
      for (const [w, x, y, d] of [['philipg', 70, 246, 1], ['thomas', 104, 243, 1], ['levi', 300, 243, -1], ['bartholomew', 334, 246, -1]]) seat(w, x, y, d, { k: 0.9 });
      X.jesus(200, f + 6, now, { h: LIGHT.sit + 6 });
      seat('andrew', 84, 262, 1, { nod: 0.05, face: p.ask > 0.5 ? 1 : 1 }); seat('james', 132, 268, p.ask > 0.4 && Math.sin(now * 0.8) > 0 ? -1 : 1, { h1: p.ask > 0.5 ? [30, -44] : null }); seat('john', 324, 266, -1, { nod: 0.06 });
      seat('peter', 268, 268, -1, { nod: 0.06 + 0.26 * p.nod, h1: p.nod > 0.4 ? [18, -44] : null, lean: 0.12 * p.nod });
      seat('woman', 372, 260, -1, { k: 0.92 });
    });
  }
  /** 夜里的屋子：木桶扣住灯 */
  function lamp({ now, p }) {
    const v = cam(p, now), on = 1 - p.cover, lx = 208, top = 172; X.house(v, now, { time: 'night', lit: 0 });
    lens(v, 1, () => { box(lx - 16, 236, 32, 5, '#6b4a32', 1); limb([[lx, 238], [lx, top + 4]], '#8a6442', 6); box(lx - 17, top, 34, 5, '#a5764a', 1); person('zebedee', 332, 244, { sit: 1, seat: 14, legs: 'cross', face: -1, breath: br(now, 4) }); person('girl', 104, 246, { sit: 1, seat: 10, legs: 'cross', k: 0.74, face: 1, breath: br(now, 2) }); S.oil(lx - 2, top - 1, 1.1, now, on); });
    veil(lerp(0, 0.66, p.cover), '8,8,30'); lens(v, 1, () => { if (on > 0.05) { glow(lx, top - 12, 210, 0.46 * on, '255,200,110'); glow(lx, top - 12, 90, 0.5 * on, '255,226,160'); }
      const by = lerp(96, top, ramp(p.cover, 0, 0.8)), away = 1 - p.cover, bx = lx - 46 * ramp(away, 0.3, 1), yy = lerp(by, 214, ramp(away, 0.5, 1)); person('woman2', 148, 244, { h1: [lerp(56, 26, ramp(away, 0.3, 1)), Math.min(-40, yy - 246)], h2: [lerp(48, 18, ramp(away, 0.3, 1)), Math.min(-38, yy - 240)], nod: 0.08, breath: br(now), rim: 0.7 * on }); put(bx, yy, 1, () => { poly([[-20, -34], [20, -34], [25, 0], [-25, 0]], X.mix('#a5764a', '#1a1430', p.cover * 0.55)); for (const u of [-6, -26]) limb([[-24 + (u < -20 ? 3 : 0), u], [24 - (u < -20 ? 3 : 0), u]], X.mix('#d9ae6c', '#1a1430', p.cover * 0.5), 2.6); for (const u of [-10, 4]) limb([[u, -33], [u * 1.2, -1]], 'rgba(60,34,26,.35)', 1.4); }); if (p.cover > 0.7) glow(lx, top + 2, 34, 0.35 * p.cover, '255,180,90'); });
  }
  /** 量粮食：斗里倒出来的，堆得冒尖 */
  function measure({ now, p }) {
    const v = cam(p, now); X.town(v, now, { crowd: 8 }); const q = p.pour, m = p.more;
    lens(v, 1, () => {
      for (const [x, k, c] of [[92, 1.1, '#c9a86a'], [60, 0.9, '#b8925a']]) put(x, 250, k, () => { poly([[-20, 0], [-23, -22], [-15, -36], [15, -36], [23, -22], [20, 0]], c); oval(0, -36, 15, 5, '#e6bd58'); });
      person('farmer', 136, 246, { h1: [46, -72], h2: [38, -66], lean: 0.12, nod: 0.12, breath: br(now) }); person('woman', 292, 246, { face: -1, h1: [40, -34], h2: [34, -34], lean: 0.1, nod: 0.22, breath: br(now, 2) });
      const by = 214; X.basket(232, by + 32, 1.45); const pile = (6 + 12 * q + 16 * m); g.beginPath(); g.moveTo(202, by + 4); g.quadraticCurveTo(232, by + 4 - pile * 1.7, 262, by + 4); g.closePath(); g.fillStyle = '#e6bd58'; g.fill(); for (let n = 0; n < 26; n++) { const u = RN[n + 3] * 2 - 1; oval(232 + u * 26, by + 2 - (1 - u * u) * pile * 0.8 * RN[n + 40], 1.8, 1.2, n % 2 ? '#f6dc8a' : '#c99a3e', 0.4); }
      put(190, 168, 1, () => { poly([[-16, -12], [14, -18], [20, 4], [-10, 12]], '#a5764a'); limb([[-15, -9], [15, -15]], '#d9ae6c', 2.4); }, 0.75 * q); if (q > 0.1) { const end = by + 2 - pile * 0.8; for (let n = 0; n < 44; n++) { const u = W1(now * 1.5 + n / 44); oval(206 + u * 24 + (RN[n] - 0.5) * 8, lerp(172, end, u * u), 1.8, 1.5, n % 2 ? '#f6dc8a' : '#e6bd58'); } if (m > 0.05) for (let n = 0; n < 12; n++) { const u = W1(now * 0.8 + n / 12), f = n % 2 ? 1 : -1; oval(232 + f * (24 + u * 12), by - 4 + u * u * 44, 1.8, 1.4, `rgba(246,220,138,${m})`); } }
    });
  }
  /** 他睡了，地里在长 */
  function sleep({ now, p, B }) {
    const v = cam(p, now), nt = 1 - p.day, st = go(p, B, 'x', now); sky('day', v, now, { sun: [120, 14, 15], hills: ['#a5a08c', '#94936a'], y: 178 }); fade(nt, () => sky('night', v, now, { sun: [150, 18, 13], hills: ['#262c5c', '#1f2450'], y: 178 }));
    lens(v, 0.55, () => { flat(192, X.mix('#b9b374', '#232a4c', nt * 0.85)); for (let n = 0; n < 6; n++) X.olive(-260 + n * 150, 202, 0.55, now, nt > 0.5 ? 'night' : 'day'); });
    const gk = p.grow, sz = gk < 0.15 ? gk * 60 : lerp(9, 66, cl((gk - 0.15) / 0.75)), ear = cl((gk - 0.62) / 0.3);
    lens(v, 1, () => {
      flat(226, '#a57a4e'); for (let r = 0; r < 5; r++) limb([[-1500, 236 + r * 12], [262, 236 + r * 12]], 'rgba(80,48,34,.28)', 3);
      // 屋子剖开看：里面一张席子
      box(272, 120, 168, 114, '#cda579'); box(272, 200, 168, 34, '#a97c56'); poly([[260, 122], [276, 104], [440, 104], [452, 122]], '#b98f5f'); limb([[262, 122], [450, 122]], '#7d5a3e', 4); box(432, 120, 12, 116, '#8f7a68'); box(268, 120, 10, 26, '#8f7a68'); box(356, 142, 26, 24, '#8a6442', 2); box(360, 146, 18, 16, nt > 0.5 ? '#1c2a5c' : '#a9d3dc'); S.jar(414, 234, 0.9); box(262, 233, 190, 10, '#8f6a48');
      for (let n = 0; n < 24; n++) if (300 - n * 17 < 256) stalk(256 - n * 17, 232, p.cut > 0.02 && 256 - n * 17 > 170 ? Math.min(sz, 9) : sz, now, { ear });
      if (p.bed < 0.06 || Math.abs(p.x - 318) > 4) person('sower', p.x, 246, { face: B.p.cut ? -1 : p.x > 250 && B.p.day ? -1 : p.grow > 0.2 ? -1 : p.x < 200 ? -1 : 1, step: st, h1: p.cut > 0.1 ? [30 + Math.sin(now * 2.6) * 8, -40] : p.grow < 0.05 && p.day > 0.7 ? [30 + Math.sin(now * 2.4) * 7, -62] : null, lean: p.cut * 0.3, breath: br(now) }); 
      if (p.cut > 0.1) { const a = p.x - 30 - Math.sin(now * 2.6) * 8, b = 206 + 6; g.beginPath(); g.arc(a - 8, b, 13, -0.4, 3.3); g.strokeStyle = '#c9ced6'; g.lineWidth = 3.4; g.stroke(); for (let n = 0; n < 3; n++) put(208 + n * 26, 246, 1, () => { for (let m = 0; m < 7; m++) { limb([[(m - 3) * 2, 0], [(m - 3) * 4.4, -38]], '#d8a83e', 2.4); oval((m - 3) * 4.6, -42, 2.6, 6, '#f0cf74', (m - 3) * 0.1); } limb([[-8, -18], [8, -18]], '#a5764a', 3); }); }
      if (p.grow < 0.05 && p.day > 0.7) { seedBag(p.x, 246, -1); for (let n = 0; n < 10; n++) { const u = W1(now * 0.75 + n * 0.1); oval(p.x - 32 - u * 44, 184 - Math.sin(u * 2.2) * 12 + u * u * 56, 1.7, 1.5, '#f8de8c'); } }
      for (let n = 0; n < 26; n++) stalk(262 - n * 18, 254, sz * 0.94, now + 1, { ear });
    });
    veil(nt * 0.46, '14,18,60'); lens(v, 1, () => { if (nt > 0.4) { glow(150, 238, 150, 0.2 * nt, '200,220,255'); if (p.bed > 0.06) { poly([[361, 162], [377, 162], [392, 233], [312, 233]], `rgba(200,216,255,${0.2 * nt})`); glow(338, 218, 70, 0.4 * nt, '200,216,255'); } }
      if (p.bed > 0.06 && Math.abs(p.x - 318) < 4) lying('sower', 356, 233, now, { turn: 0.5 + 0.5 * Math.sin(now * 0.7), c: X.mix('#a8707f', '#1a1c48', 0.35 * nt), d: '#d9a99a' });
      if (nt > 0.3 && gk > 0.02) for (let n = 0; n < 6; n++) { const x = 256 - n * 17; glow(x, 230, 11, 0.5 * nt, '190,240,170'); stalk(x, 232, sz, now, { c: '#9fd07a' }); } });
  }
  /** 手心里的一粒芥菜种子 */
  function palmHand({ now, p }) {
    const v = cam(p, now); ground(v, now, {}); g.fillStyle = 'rgba(60,44,30,.25)'; g.fillRect(-1600, -900, 3800, 2400);
    lens(v, 1, () => { const s = '#a56b45', d = '#8a5536', y = 176; limb([[470, 330], [330, 232]], '#4f7fa0', 74); limb([[372, 262], [290, 206]], s, 46); for (const [a, b, w, e, f] of [[118, 168, 19, 84, 158], [112, 184, 20, 70, 180], [120, 201, 19, 80, 202], [136, 216, 17, 100, 221]]) limb([[230, 194], [a, b], [e, f]], d, w + 3), limb([[230, 192], [a, b - 1], [e, f - 1]], s, w); oval(226, 194, 84, 36, s, 0.12); oval(214, 190, 60, 21, '#b98058', 0.1); limb([[262, 172], [226, 150], [196, 152]], s, 20); limb([[160, 186], [200, 196], [246, 190]], 'rgba(110,60,40,.5)', 2); limb([[176, 200], [216, 206]], 'rgba(110,60,40,.4)', 1.8);
      const u = ramp(p.blow, 0.75, 1), a = lerp(204, 60, u), b = y + 8 - Math.sin(u * 2.4) * 60; glow(a, b, 20, 0.8, '255,232,160'); oval(a, b, 2.5, 2.3, '#4a2f1c'); oval(a - 0.7, b - 0.8, 0.8, 0.7, '#e6c79a'); if (u > 0.01 && u < 0.99) for (let n = 0; n < 5; n++) limb([[a + 30 + n * 16, b + (n - 2) * 9], [a + 62 + n * 16, b + (n - 2) * 9]], 'rgba(255,250,232,.5)', 2); });
  }
  /** 长成一大棵，鸟在荫下搭窝 */
  function mustard({ now, p }) {
    const v = cam(p, now); ground(v, now, {}); const k = p.grow, X0 = 208;
    lens(v, 1, () => {
      for (let n = 0; n < 9; n++) { const x = 60 + n * 34; if (Math.abs(x - X0) > 26) { bush(x, 240, 0.42, n % 2 ? '#8fae5a' : '#6f8f4a'); } }
      if (k > 0.02) put(X0, 244, Math.max(0.02, k), () => { limb([[0, 0], [-2, -50], [4, -104]], '#6f7f3f', 11); const B1 = [[-2, -44, -74, -84], [0, -56, 76, -92], [2, -78, -56, -132], [3, -88, 58, -140], [4, -100, 6, -164]]; for (const [a, b, c, d] of B1) limb([[a, b], [(a + c) / 2, (b + d) / 2 - 8], [c, d]], '#7f8f4a', 6); for (const [x, y, r, c] of [[-78, -92, 29, '#5f8a42'], [80, -98, 30, '#5f8a42'], [-40, -112, 28, '#74a04e'], [44, -118, 30, '#6a9648'], [-56, -140, 27, '#7fae56'], [60, -146, 26, '#7fae56'], [4, -138, 30, '#74a04e'], [6, -168, 25, '#8aba5e']]) oval(x + Math.sin(now * 0.8 + x) * 1.6, y, r * 1.12, r * 0.86, c); for (let n = 0; n < 46; n++) { const t = RN[n + 7] * 6.283, r = Math.sqrt(RN[n + 60]); oval(2 + Math.cos(t) * r * 100 + Math.sin(now * 0.8 + n) * 1.6, -126 + Math.sin(t) * r * 58, 2.6, 2.6, n % 3 ? '#f4d24a' : '#ffe98a'); } });
      if (p.bird > 0.5) { const q = ramp(p.bird, 0.5, 0.95); [[-190, 40, 132, 158, 1], [430, 20, 286, 152, -1], [330, -30, 214, 116, -1]].forEach(([a, b, c, d, f], n) => { const u = cl(q * 1.25 - n * 0.12); put(lerp(a, c, u), lerp(b, d, u), 1, () => crow(0, 0, 0.95, now + n, u > 0.98 ? 0 : 1, ['#4f7fa0', '#a8503f', '#7a6a5a'][n]), 0, f); }); fade(q, () => { for (const [x, y] of [[156, 166], [262, 158]]) { for (let n = 0; n < 7; n++) limb([[x - 12 + n * 2, y - 2 + (n % 2) * 3], [x + 2 + n * 2, y + 3 - (n % 3)]], n % 2 ? '#8a6a3c' : '#a8844c', 1.8); oval(x - 3, y - 3, 3, 3.6, '#e6ecea'); oval(x + 4, y - 3, 3, 3.6, '#e6ecea'); } }); }
      person('girl', 96, 250, { k: 0.72, face: 1, h1: [24, -92], nod: -0.3, breath: br(now) }); person('sower', 66, 250, { face: 1, nod: -0.25, breath: br(now, 2) });
    });
  }

  // ── 船上 ──
  const BF = BOAT.floor, [SX, SY] = BOAT.stern, KP = BOAT.k;
  /** 坐在横板上摇桨的人 */
  const rower = (w, x, now, on = 1, o = {}) => { const q = Math.sin(now * 2.2) * on; person(w, x, BF, { k: KP, sit: 1, seat: 20, face: -1, lean: 0.12 + q * 0.18, h1: [30 + q * 5, -38 + q * 3], h2: [26 + q * 5, -36 + q * 3], ...o }); };
  const pillow = () => { oval(SX - 14, SY - 3, 17, 7, '#c9705a'); limb([[SX - 28, SY - 2], [SX, SY - 2]], '#f0d9a0', 1.6); };
  const others = (now, time, a = 1) => fade(a, () => { for (const [x, y, k] of [[-40, 186, 0.36], [520, 188, 0.4], [430, 180, 0.24]]) X.boat(x + Math.sin(now * 0.2 + x) * 5, y + Math.sin(now + x) * 1.5, k, { sail: 0.9, now, time, rot: Math.sin(now * 0.8 + x) * 0.02, crew: () => { for (const u of [-50, 20, 70]) little(u, -4, 2.2, tone('#8a7a68', time), {}); } }); });
  function leave({ now, p }) {
    const v = cam(p, now); X.afloat(v, now, { time: 'dusk', sail: p.sail, oars: 1, coast: 0, x: p.x + 30, crew: () => { X.jesus(-84, BF - 14, now, { h: 78 }); person('john', -22, BF, { k: KP, face: 1, h1: [24, -84], h2: [18, -76], nod: -0.15 }); rower('peter', 62, now); rower('andrew', 104, now); person('james', 24, BF, { k: KP, face: -1, breath: br(now, 1), ...RIM }); }, walk: () => others(now, 'dusk') });
  }
  const crew = (now, p) => { pillow(); X.jesus(SX + 18, SY + 6, now, { h: 92, sleep: p.sleep }); };
  function night({ now, p }) {
    const v = cam(p, now); X.afloat(v, now, { time: 'night', storm: p.storm, sail: 1, oars: 1, crew: () => { crew(now, p); rower('peter', 52, now, 1, { nod: p.cloud ? -0.3 * p.cloud : 0 }); rower('andrew', 96, now, 1, { face: -1 }); person('james', 126, BF - 4, { k: KP * 0.96, sit: 1, seat: 18, face: -1, nod: 0.2, breath: br(now, 2) }); person('john', -28, BF, { k: KP, sit: 1, seat: 18, face: 1, nod: 0.18, breath: br(now, 3) }); }, walk: () => others(now, 'night', 1 - p.cloud * 0.6) });
    if (p.cloud > 0.02) lens(v, 0.3, () => { for (let n = 0; n < 9; n++) oval(lerp(900, 330, p.cloud) + (n % 5) * 74 - n * 12, -46 + (n % 3) * 34, 110, 32, `rgba(16,18,34,${0.8 * p.cloud})`); });
  }
  const spray = (now, a) => { for (let n = 0; n < 26; n++) { const u = W1(now * 0.9 + RN[n]), f = n % 3 ? 1 : -1; oval(200 + f * 142 - f * u * (70 + RN[n + 9] * 90), 190 - Math.sin(u * Math.PI) * (50 + RN[n + 30] * 66), 3.4 * (1 - u) + 0.8, 3 * (1 - u) + 0.8, `rgba(226,240,246,${0.85 * a * (1 - u)})`); } };
  const flood = (now, k) => { if (k < 0.03) return; const y = lerp(-8, -27, k); poly([[-122, y], ...Array.from({ length: 13 }, (_, n) => [-122 + n * 20, y + Math.sin(now * 3 + n) * 2]), [122, y], [118, 4], [-118, 4]], 'rgba(70,110,134,.92)'); limb(Array.from({ length: 13 }, (_, n) => [-122 + n * 20, y + Math.sin(now * 3 + n) * 2]), 'rgba(220,236,242,.8)', 1.8); };
  const scoop = (x, y, rot = 0) => put(x, y, 1, () => { oval(0, 0, 9, 7, '#a5764a'); oval(0, -2.4, 7.4, 3.4, '#6b4a32'); limb([[-7, 0], [-19, 3]], '#8a6442', 3); }, rot);
  function squall({ now, p }) {
    const v = cam(p, now), b = p.bail, w = p.wake; X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0.12, oars: p.oar * 0.6, crew: () => {
      crew(now, p); const sw = Math.sin(now * 4);
      if (w > 0.02) { person('john', lerp(-28, -48, w), BF, { k: KP, face: -1, lean: 0.55 * w, h1: [38, -34], h2: [30, -56], breath: br(now, 3) }); person('peter', lerp(40, -4, w), BF, { k: KP, face: -1, step: w < 0.95 ? now * 6 : null, lean: 0.3, h1: [34, -60 + sw * 2], h2: [10, -96], nod: 0.05 }); }
      else { person('john', -28, BF, { k: KP, sit: 1, seat: 18, face: 1, lean: 0.35, h1: [40, -40], h2: [36, -58], nod: 0.2 }); if (p.oar > 0.5) rower('peter', 48, now * 1.4); else person('peter', 48, BF, { k: KP, face: -1, lean: p.look > 0.4 ? 0.05 : 0.2 + sw * 0.05, h1: p.look > 0.4 ? [20, -58] : [34, -52], h2: [-22, -56 + sw * 4], nod: 0.05 }); }
      const t = b > 0.3 ? 0.5 + 0.5 * Math.sin(now * 3.4) : 0, hx = lerp(26, 34, t), hy = lerp(-22, -76, t); person('andrew', 88, BF, { k: KP, face: 1, lean: lerp(0.62, 0.1, t), h1: [hx, hy], h2: [hx - 8, hy + 3], nod: 0.1 }); if (b > 0.3) { scoop(88 + (hx + 8) * KP, BF + hy * KP, -0.3 - t * 0.8); if (Math.cos(now * 3.4) < 0 && t > 0.2) for (let n = 0; n < 8; n++) oval(126 + n * 7 + (1 - t) * 40, BF - 70 + n * n * 0.9 + (1 - t) * 40, 2.6, 2.6, 'rgba(210,232,240,.85)'); }
      person('james', 14, BF, { k: KP, face: 1, h1: [14, -92], h2: [10, -76], lean: 0.1 + sw * 0.04, nod: 0.15 }); flood(now, p.wet);
      if (p.oar < 0.5) put(24, -34 + Math.sin(now * 3) * 3, 1, () => { limb([[-60, 0], [44, 0]], '#b98a5a', 3.6); poly([[44, -4], [66, -6], [68, 5], [44, 4]], '#b98a5a'); }, -0.2 + Math.sin(now * 2) * 0.08);
    } }); lens(v, 1, () => spray(now, p.storm)); S.rain(now, 0.5 * p.rain); const fl = Math.pow(Math.max(0, Math.sin(now * 0.9)), 40); if (fl > 0.02) veil(0.22 * fl, '210,224,255');
  }
  function hush({ now, p }) {
    const v = cam(p, now), up = cl(p.up); X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0.12, crew: () => {
      pillow(); X.jesus(lerp(SX + 18, -84, up), lerp(SY + 6, BF - 12, up), now, { h: lerp(92, 118, up), sleep: 1 - up, bright: lerp(1, 1.35, up) });
      person('john', -34, BF, { k: KP, face: -1, sit: 1, seat: 16, lean: 0.2, h1: [22, -30], ...RIM }); person('peter', 4, BF, { k: KP, face: -1, h2: [8, -92], h1: [18, -56], lean: 0.12 * p.storm, ...RIM }); person('james', 40, BF, { k: KP, face: -1, lean: 0.1 * p.storm, ...RIM }); person('andrew', 92, BF, { k: KP, face: 1, h1: [32, -74], h2: [24, -70], ...RIM }); scoop(92 + 40 * KP, BF - 76 * KP, -0.6); flood(now, 0.7);
    } }); lens(v, 1, () => spray(now, cl(p.storm * 1.5 - 0.5))); S.rain(now, 0.5 * p.rain);
  }
  function calm({ now, p }) {
    const v = cam(p, now), F = p.fear, R = p.row; X.afloat(v, now, { time: 'night', storm: 0, oars: R, coast: R, crew: () => {
      pillow(); X.jesus(-84, BF - 12, now, { h: 108, bright: 1.1 });
      const L = (x, k) => lerp(x, k, F); person('john', L(-26, 26), BF, { k: KP, face: -1, lean: -0.1 * F, h1: [16, -58], nod: 0.06, ...RIM }); person('james', L(28, 56), BF, { k: KP, face: F > 0.5 ? 1 : -1, h1: F > 0.5 ? [18, -78] : null, nod: 0.1 * F, ...RIM });
      if (R > 0.4) rower('peter', 84, now * 0.6, R, RIM); else person('peter', L(60, 84), BF, { k: KP, face: -1, h1: [18, -56], h2: [14, -50], nod: 0.04, ...RIM });
      person('andrew', 112, BF - 2, { k: KP, face: F > 0.3 ? -1 : 1, h1: F > 0.3 ? [16, -46] : [32, -74], h2: F > 0.3 ? null : [24, -70], ...RIM }); if (F < 0.3) { scoop(112 + 40 * KP, BF - 78 * KP, -0.5); for (let n = 0; n < 3; n++) { const u = W1(now * 0.5 + n / 3); oval(112 + 38 * KP, BF - 58 + u * u * 70, 1.7, 2.6, `rgba(206,232,244,${1 - u * 0.5})`); } }
    } });
    lens(v, 1, () => { for (let n = 0; n < 40; n++) { const x = -420 + RN[n] * 1300, y = 240 + RN[n + 50] * 70; oval(x, y, 1.5, 0.9, `rgba(238,240,255,${0.4 + 0.35 * Math.sin(now * 1.2 + n)})`); } });
  }
  return { shore, tale: shore, field, ears, ring, ringTalk: ring, ringLate: ring, lamp, measure, sleep, palmHand, mustard, leave, night, squall, hush, calm };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
