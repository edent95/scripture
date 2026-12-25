// 《妙法莲华经》第 7 章（授记品），「讲成故事」：佛只叫了大迦叶的名字，旁边还跪着三个人。他们等得发抖，说自己像饭已经拿在手里、却不许吃的人。佛一个一个叫过去，四个老弟子都轮到了。
// 佛只画光；四个人将来成的佛也只画光。他们各自的国土：青色宝石地、高楼、宝塔、香气。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { LOTUS_FOLK, PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 230, cy: 150, z: 1.1, who: 0, shake: 0, bow: 0, up: 0 };
const START = {
  hill: HILL, hillThree: { ...HILL, who: 1, z: 1.4 }, hillCall: { ...HILL, who: 1, shake: 1, z: 1.3 }, hillKat: { ...HILL, who: 2, z: 1.4, cx: 190 }, hillMau: { ...HILL, who: 3, z: 1.4, cx: 170 }, hillAll: { ...HILL, who: 4, bow: 0.4, z: 1.4, cx: 200 },
  beryl: { cx: 200, cy: 150, z: 0.9, mara: 0 }, hungry: { cx: 160, cy: 150, z: 1.1, x: 40 }, bowl: { cx: 200, cy: 160, z: 1.3, give: 0, stop: 0 }, kids: { cx: 200, cy: 180, z: 1.3 },
  towers: { cx: 200, cy: 170, z: 1, rise: 0 }, stupas: { cx: 200, cy: 190, z: 1.3 }, clean: { cx: 200, cy: 150, z: 1 }, buddhas: { cx: 60, cy: 150, z: 1.1, x: 20 }, scent: { cx: 200, cy: 150, z: 1.2, on: 0 }, feast: { cx: 200, cy: 180, z: 1.2 }, olden: { cx: 200, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['佛对着满山的人说', 'hill', 6, { cx: 200, cy: 146, z: 0.85 }],
  ['大家都坐直了', 'hill', 5, { cx: 120, cy: 186, z: 1.8 }],
  ['这位长老迦叶', 'hill', 7, { who: 1, cx: 258, cy: 172, z: 2.2 }],
  ['他会叫「光明」', 'beryl', 8, { cx: 220, cy: 160, z: 1.1 }],
  ['连专门捣乱的魔王', 'beryl', 7, { mara: 1, cx: 130, cy: 190, z: 1.9 }],
  ['大迦叶胡子都白了', 'hillThree', 6, { bow: 0.3, cx: 246, cy: 182, z: 2.9 }],
  ['可是他旁边还跪着三个人', 'hillThree', 6, { bow: 0, cx: 176, cy: 178, z: 1.9 }],
  ['现在，只有大迦叶的名字被叫到了', 'hillThree', 6, { cx: 224, cy: 156, z: 1.25 }],
  ['身体颤抖', 'hillThree', 7, { shake: 1, cx: 160, cy: 176, z: 2.6 }],
  ['佛没有马上说话', 'hillThree', 5, { cx: 312, cy: 142, z: 2 }],
  ['三个人忍不住了', 'hillThree', 7, { up: 1, cx: 190, cy: 160, z: 1.5 }],
  ['一个人从闹饥荒的地方走来', 'hungry', 8, { x: 250, cx: 220, cy: 164, z: 1.3 }],
  ['有人给了他一碗热饭', 'bowl', 8, { give: 1, stop: 1, cx: 200, cy: 170, z: 1.6 }],
  ['闻得到，摸得到', 'bowl', 7, { cx: 172, cy: 178, z: 3 }],
  ['英雄啊，我们就是这样焦急', 'hillCall', 6, { cx: 200, cy: 164, z: 1.7 }],
  ['像三个等着开饭的孩子', 'kids', 7, { cx: 184, cy: 186, z: 1.38 }],
  ['佛知道他们在想什么', 'hillCall', 5, { shake: 0.3, cx: 290, cy: 146, z: 1.6 }],
  ['这位长老须菩提', 'hillCall', 6, { who: 2, shake: 0, cx: 216, cy: 176, z: 2.3 }],
  ['他还是把手掌合得更紧了', 'hillCall', 6, { bow: 0.2, cx: 214, cy: 190, z: 3.2 }],
  ['他会叫「月幢」', 'towers', 7, { cx: 210, cy: 150, z: 1.05 }],
  ['他不坐在座位上讲', 'towers', 8, { rise: 1, cx: 200, cy: 90, z: 1.2 }],
  ['还有两个人在等', 'hillKat', 5, { cx: 146, cy: 178, z: 2.2 }],
  ['这位长老迦旃延', 'hillKat', 6, { who: 3, cx: 170, cy: 176, z: 2.4 }],
  ['他都会造一座塔', 'stupas', 9, { cx: 200, cy: 84, z: 0.8 }],
  ['名叫「阎浮金光」', 'clean', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['这一次，他什么也没有解释', 'hillKat', 6, { bow: 0.3, cx: 166, cy: 184, z: 3 }],
  ['只剩下目犍连了', 'hillMau', 6, { cx: 112, cy: 180, z: 2.6 }],
  ['他只能跪在这里等', 'hillMau', 6, { shake: 0.8, cx: 160, cy: 160, z: 1.3 }],
  ['这位目犍连族的人', 'hillMau', 6, { who: 4, shake: 0, cx: 124, cy: 176, z: 2.2 }],
  ['他会见到两万八千位佛', 'buddhas', 9, { x: 420, cx: 400, cy: 156, z: 1.2 }],
  ['多摩罗树的叶子和檀香的香气', 'scent', 8, { on: 1, cx: 200, cy: 150, z: 1.1 }],
  ['四碗饭，都可以吃了', 'feast', 7, { cx: 205, cy: 186, z: 1.3 }],
  ['怕一看就要笑出来', 'hillAll', 6, { bow: 0.3, cx: 186, cy: 180, z: 2 }],
  ['山上还有许多弟子', 'hillAll', 6, { cx: 60, cy: 176, z: 1.7 }],
  ['这些人是从什么时候开始跟着他的', 'hillAll', 6, { cx: 200, cy: 140, z: 0.8 }],
  ['从一个坐在树下', 'olden', 8, { cx: 200, cy: 156, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, { poor: { ...LOTUS_FOLK.poor, edge: 'rgba(0,0,0,0)' }, mara: { skin: '#6a4a5a', hair: '#1a1424', top: '#4a3560', edge: '#c9a0e0', cloth: '#5a4270', shade: '#43305a', sash: '#c2413c', crown: 1, gown: 1 }, imp: { skin: '#74505a', hair: '#1a1424', top: null, edge: '#c9a0e0', cloth: '#5f4a72', shade: '#48365a', sash: '#8a5aa0' } }),
    { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, listeners, seat, cam, flat, curve, shape, u1, tree, stars, stupa, bowl } = S;
  const ELD = ['kashyapa', 'subhuti', 'katyayana', 'maudgalyayana'], moving = (B, p, k) => Math.abs((B.p[k] ?? p[k]) - p[k]) > 2;
  /** who：叫到了几个人的名字（叫到的人身边有一圈淡淡的光）；shake 没叫到的人发抖；up 他们往前探身 */
  const hill = ({ now, p }) => { const v = cam(p, now); S.peak(v, now, { time: 'day' }); lens(v, 1, () => { listeners(-620, 236, 203, 30, 3, 0.5, now); listeners(400, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90 }); seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now); monk('shariputra', 56, 238, { now, nod: 0.04 }); monk('ananda', 398, 244, { now, face: -1 }); for (let n = 3; n >= 0; n--) { const on = cl(p.who - n), sh = p.shake * (1 - on) * (n ? 1 : 0), x = 250 - n * 45 + Math.sin(now * 23 + n) * 0.9 * sh; if (on > 0.02) glow(x, 200, 66, 0.55 * on, '255,240,190'); monk(ELD[n], x, 246 + (n % 2) * 5, { now: now + n, kneel: 1, palm: 1, bow: on > 0.5 ? 0.06 + p.bow * 0.6 : 0.04 + (n ? p.up * 0.45 : 0), nod: n && on < 0.5 ? -0.1 - p.up * 0.1 : 0 }); } }); S.flowers(now, 0.4, 8); };
  const steam = (x, y, k, now, m = 5) => { for (let n = 0; n < m; n++) { const u = u1(now * 0.3 + n / m); oval(x + Math.sin(u * 5 + n * 2) * 4 * k, y - u * 26 * k, (2 + u * 4) * k, (2 + u * 4) * k, `rgba(255,252,240,${0.5 * Math.sin(Math.PI * u)})`); } };
  const rice = (x, y, k, now) => { bowl(x, y, k, 1); oval(x, y - 12.5 * k, 11 * k, 5 * k, '#fffaf0'); steam(x, y - 18 * k, k, now); };
  return {
    hill, hillThree: hill, hillCall: hill, hillKat: hill, hillMau: hill, hillAll: hill,
    /** 青色宝石的地，金绳划成一格一格，每格一棵开花的树 */
    beryl({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#c08aa0', '#8f7aa8'], y: 176 }); lens(v, 1, () => { flat(176, '#3f8fb0'); const Y = [176, 184, 196, 214, 240, 280, 340, 440], cx = 200, X = (n, y) => cx + n * (18 + (y - 176) * 1.15); for (let r = 0; r < 7; r++) for (let n = -16; n < 16; n++) if ((r + n) % 2) poly([[X(n, Y[r]), Y[r]], [X(n + 1, Y[r]), Y[r]], [X(n + 1, Y[r + 1]), Y[r + 1]], [X(n, Y[r + 1]), Y[r + 1]]], '#54a6c2'); for (const y of Y.slice(1)) limb([[-1600, y], [1900, y]], '#f4cf7d', 0.8 + (y - 176) * 0.02); for (let n = -16; n <= 16; n++) limb([[X(n, 176), 176], [X(n, 440), 440]], '#f4cf7d', 1.4);
        buddha(200, 110, now, { r: 19 }); for (let r = 0; r < 4; r++) for (let n = -7; n < 7; n++) { const y = (Y[r + 1] + Y[r + 2]) / 2, x = X(n + 0.5, y), k = 0.16 + (y - 176) * 0.0052; if (Math.abs(x - 200) < 12 * r || x < -420 || x > 820) continue; S.blossom(x, y, k * 1.15, now + n, ['#f2a7b0', '#f7d58a', '#b8e0c0'][(n + r + 9) % 3], ['#d98090', '#dcae58', '#86bd96'][(n + r + 9) % 3]); } });
      if (p.mara > 0.02) lens(v, 1, () => { S.blossom(158, 256, 0.62, now); const x = lerp(-80, 100, p.mara), w = p.mara < 0.97; person('mara', x, 262, { k: 0.8, step: w ? x / 6 : null, h1: [26, -48], h2: [22, -45] }); S.bowl(x + 23, 222, 0.8, 0); if (!w) for (let n = 0; n < 7; n++) { const u = u1(now * 0.9 + n / 7); oval(x + 32 + u * 12, 222 + u * u * 38, 1.6, 2.4, 'rgba(200,232,248,.9)'); } for (const [d, i] of [[-34, 0], [-62, 1]]) { person('imp', x + d, 266, { k: 0.62, step: w ? x / 5 + i : null, h1: [21, -54] }); S.broom(x + d + 14, 268, 0.62, 0.12 + Math.sin(now * 3 + i) * 0.12); } });
    },
    hungry({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); S.wildroad(v, now, { time: 'day', harsh: 1 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const x = -120 + n * 56; limb([[x, 256], [x + 10, 262], [x + 6, 272]], 'rgba(110,70,50,.6)', 1.6); } person('poor', p.x, 250, { step: go ? p.x / 6 : null, lean: 0.26, nod: 0.24, h1: [9, -36], h2: [22, -44] }); limb([[p.x + 23, 250], [p.x + 22, 196]], '#8a6a4a', 3); const a = p.x; S.footprints(a - 160, a - 14, 252, 9); }); },
    /** 一碗热饭递到手里，另一只手却竖起来：等一等 */
    bowl({ s, now, p }) { const v = cam(p, now), w = p.stop > 0.6 ? ramp(p.stop, 0.6, 1) : 0; S.street(v, now, { deck: 0 }); lens(v, 1, () => { const bx = lerp(222, 172, p.give); person('poor', 140, 250, { lean: 0.16, nod: 0.3, h1: [31, -52], h2: [27, -48] }); person('laywoman', 262, 248, { face: -1, lean: 0.05, h1: w > 0.05 ? [lerp(36, 34, w), lerp(-54, -78, w)] : [lerp(38, 40, p.give), -54], h2: [14, -42] }); if (w > 0.4) limb([[229, 172], [229, 162]], '#a87048', 6); rice(bx, 201, 1.05, now); }); },
    kids({ now, p }) { const v = cam(p, now); wash(['#5a3a40', '#a8694c', '#dba06a']); lens(v, 0.7, () => { box(290, 60, 70, 66, '#ffe0a0'); limb([[288, 58], [362, 58]], '#6a4434', 5); limb([[288, 128], [362, 128]], '#6a4434', 5); for (let n = -9; n < 16; n++) box(n * 84, -300, 5, 530, 'rgba(60,34,34,.2)'); }); lens(v, 1, () => { flat(222, '#9a6648'); poly([[40, 236], [252, 236], [270, 268], [24, 268]], '#c98a4e'); limb([[40, 236], [252, 236]], '#e9b870', 2.4); const h = Math.sin(now * 5) * 1.5; [['boy', 70, 0], ['girl', 126, 1], ['boy3', 182, 2]].forEach(([w, x, i]) => { person(w, x, 256, { k: 0.64, sit: 1, seat: 9, legs: 'cross', nod: -0.08 + (i === 1 ? -0.08 : 0), lean: 0.12, h1: [26, -34 + (i % 2 ? h : -h)], h2: [21, -30] }); S.bowl(x + 18, 243, 0.7, 0); }); person('laywoman', 300, 252, { face: -1, lean: 0.24, nod: 0.18, h1: [22, -48 + Math.sin(now * 1.6) * 3], h2: [16, -50] }); limb([[278, 204 + Math.sin(now * 1.6) * 3], [264, 226]], '#7a5034', 3.4); S.flames(258, 256, 24, 18, now); shape('#5d463c', () => { g.moveTo(240, 220); g.quadraticCurveTo(236, 244, 258, 244); g.quadraticCurveTo(280, 244, 276, 220); }); oval(258, 220, 18, 4.4, '#fdf3de'); steam(258, 214, 1.3, now, 7); }); },
    /** 须菩提的国土：高高的楼阁，他站在空中讲 */
    towers({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: [330, 10, 22], hills: ['#2f3a78', '#2a3468'], y: 196 }); lens(v, 0.6, () => { flat(200, '#3d4f8c'); for (let n = -5; n < 10; n++) S.mansion(n * 92 + 20, 214, 0.78 + RN[n + 8] * 0.3, { night: 1, lit: 1 }); }); lens(v, 1, () => { flat(226, '#6a86b8'); for (let n = 0; n < 12; n++) limb([[-500 + n * 110, 226], [-640 + n * 134, 330]], 'rgba(220,236,255,.3)', 1.6); S.mansion(40, 232, 1.35, { night: 1, lit: 1 }); S.mansion(366, 232, 1.35, { night: 1, lit: 1 }); const y = lerp(186, 72, p.rise); if (p.rise > 0.3) fade(p.rise, () => { for (const [u, w, r] of [[-24, 34, 9], [0, 46, 12], [26, 34, 9]]) oval(200 + u, y + 44, w, r, 'rgba(226,232,255,.7)'); }); buddha(200, y, now, { r: 18 }); S.crowd(100, 306, 244, 9, 0.9, now, { rows: 2 }); }); },
    /** 迦旃延造的塔，高得看不见顶 */
    stupas({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [60, 20, 18], hills: ['#8fb4b8', '#7faa86'], y: 200 }); lens(v, 0.6, () => { flat(206, '#a9c482'); for (const [x, k] of [[-190, 0.7], [-60, 0.55], [80, 0.62], [330, 0.62], [470, 0.7], [620, 0.55]]) stupa(x, 214, k, now, { shine: 0 }); }); lens(v, 1, () => { flat(228, '#b9cf90'); put(206, 238, 1, () => { const C = [['#f4cf7d', '#d9a84e'], ['#eef2f4', '#c6d0d8'], ['#9fdce0', '#6fb6c0']]; for (let n = 0; n < 6; n++) { const w = 86 - n * 10, y = -n * 62, [a, b] = C[n % 3]; box(-w, y - 62, w * 2, 62, a); box(w * 0.5, y - 62, w * 0.5, 62, b); for (const u of [-0.62, 0, 0.62]) S.arch(u * w, y - 8, 9, 38, '#a8543a'); poly([[-w - 12, y - 58], [-w + 4, y - 70], [w - 4, y - 70], [w + 12, y - 58]], '#c2413c'); limb([[-w - 12, y - 58], [w + 12, y - 58]], '#f0b451', 3); } }); monk('katyayana', 70, 250, { now, stand: 1, palm: 1, bow: 0.25 }); for (let n = 0; n < 12; n++) S.lotus(98 + n * 20, 252 + (n % 2) * 6, 0.56); for (const x of [92, 330]) { box(x - 9, 236, 18, 12, '#a8693c', 3); for (let n = 0; n < 6; n++) { const u = u1(now * 0.16 + n / 6); oval(x + Math.sin(u * 7 + n) * 8 * u, 232 - u * 90, 3 + u * 7, 3 + u * 7, `rgba(240,240,248,${0.32 * Math.sin(Math.PI * u)})`); } } }); },
    clean({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'dawn', pondAt: 330, hall: 0 }); lens(v, 1, () => { seat(200, 236, 0.85); buddha(200, 162, now, { r: 18 }); for (const [w, x, f] of [['laywoman', 104, 1], ['child', 72, 1], ['layman', 40, 1], ['merchant', 300, -1]]) person(w, x, 246, { k: w === 'child' ? 0.6 : 0.9, face: f, h1: [15, -56], h2: [13, -54], nod: -0.06 }); person('friend', 346, 250, { face: -1, k: 0.9, h1: [15, -56], h2: [13, -54] }); }); },
    /** 目犍连一位佛一位佛地供养过去 */
    buddhas({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); S.space(v, now, { cs: ['#1f2458', '#5a4a80', '#d98f74'], clouds: 1 }); lens(v, 0.55, () => { for (let n = 0; n < 16; n++) buddha(-260 + n * 62, 104 - (n % 2) * 18, now + n, { r: 6, halo: 0, still: 1, a: 0.75 }); }); lens(v, 1, () => { flat(238, '#8a6f94'); limb([[-1500, 238], [1900, 238]], '#b493b4', 3); for (let n = 0; n < 8; n++) { const x = 60 + n * 104, on = p.x > x - 50; seat(x, 238, 0.6, 1); buddha(x, 186, now + n, { r: 12 }); if (on) { S.lotus(x - 34, 250, 0.7); S.lotus(x + 34, 250, 0.7); limb([[x + 44, 238], [x + 44, 150]], '#d8b777', 2); poly([[x + 44, 150], [x + 66, 156 + Math.sin(now * 3 + n) * 2], [x + 44, 166]], ['#c2413c', '#3a979c', '#e9a53f'][n % 3]); } } person('maudgalyayana', p.x, 256, { step: go ? p.x / 7 : null, h1: [22, -54], h2: [18, -51], lean: 0.08 }); S.lotus(p.x + 23, 204, 0.6); }); },
    /** 他的名字是一阵香气：叶子和檀香 */
    scent({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [310, 120, 20], hills: ['#a0607c', '#7f5a78'], y: 200 }); lens(v, 1, () => { flat(220, '#c98a70'); for (const x of [30, 370]) { S.tree(x, 230, 1.35, '#3f7f5e', '#2f644a'); } seat(200, 238, 0.85); buddha(200, 160, now, { r: 18 }); for (let r = 0; r < 4; r++) for (const s of [-1, 1]) { const o = p.on; if (o > 0.03) curve(`rgba(255,236,206,${0.3 * o})`, 5, () => { g.moveTo(200 + s * 26, 168 - r * 16); g.bezierCurveTo(200 + s * 90 * o, 150 - r * 20 + Math.sin(now + r) * 8, 200 + s * 150 * o, 190 - r * 30 - Math.sin(now + r) * 8, 200 + s * 240 * o, 150 - r * 24); }); } for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 0.05), s = n % 2 ? 1 : -1, x = 200 + s * (24 + u * 250), y = 150 - RN[n + 30] * 60 + Math.sin(u * 7 + n) * 18; put(x, y, p.on, () => { shape(n % 3 ? '#6fb07a' : '#f0d9a0', () => { g.moveTo(-8, 0); g.quadraticCurveTo(0, -6, 9, 0); g.quadraticCurveTo(0, 6, -8, 0); }); limb([[-7, 0], [6, 0]], 'rgba(40,80,60,.4)', 1); }, now * 0.7 + n); } }); },
    /** 四个人都吃上了 */
    feast({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.2 }); lens(v, 1, () => { ELD.forEach((w, n) => { const x = [98, 162, 248, 312][n], f = n < 2 ? 1 : -1, eat = cl(Math.sin(now * 1.5 + n * 1.4)); person(w, x, 250, { face: f, sit: 1, seat: 9, legs: 'cross', nod: 0.12 + eat * 0.08, h1: [22, lerp(-26, -46, eat)], h2: [22, -20] }); rice(x + f * 22, 236, 0.95, now + n); }); }); },
    /** 很久以前：一棵树，一团还没有亮起来的光 */
    olden({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: [80, 20, 13], hills: ['#26306a', '#222a58'], y: 200 }); lens(v, 1, () => { flat(222, '#2f3862'); S.bodhi(200, 232, 1.05, now, { night: 1, leaves: 1 }); S.grass(200, 240, 0.9, '#7f8a6a', '#646e56'); buddha(200, 206, now, { r: 11, bright: 0.45, still: 1, halo: 0, a: 0.75 }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
