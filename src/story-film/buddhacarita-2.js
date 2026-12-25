// 《佛所行赞》第 2 章，「讲成故事」：国王怕儿子走，就把他养在楼上，什么都给他。楼上唱着歌，楼下国王在祈祷。
// 王子不画样子，只画一团光（小时候小一点）。人物、王宫、城都在 buddhacarita-stage.js；本章自己的布景里，tower 是把宫殿剖开来看的那一幕，反复回来。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  herd: { cx: 200, cy: 150, z: 1, walk: 0 },
  farm: { cx: 200, cy: 150, z: 1, rain: 0, ripe: 0 },
  border: { cx: 200, cy: 150, z: 1.1, meet: 0 },
  well: { cx: 200, cy: 160, z: 1.1, pour: 0 },
  naming: { cx: 200, cy: 150, z: 1, lift: 0 },
  room: { cx: 200, cy: 150, z: 1.05, empty: 0, aunt: 0, dark: 0 },
  play: { cx: 200, cy: 160, z: 1.1, still: 0 },
  hall: { cx: 200, cy: 150, z: 1.05, tell: 0, think: 0, nod: 0 },
  wed: { cx: 200, cy: 150, z: 1, near: 0, king: 0 },
  tower: { cx: 200, cy: 150, z: 0.8, up: 0, music: 0, night: 0, pray: 0, look: 0 },
  white: { cx: 200, cy: 130, z: 0.95 },
  roof: { cx: 200, cy: 150, z: 1, lx: 206, dance: 1, guests: 1, dusk: 0 },
  below: { cx: 200, cy: 170, z: 1.6 },
  star: { cx: 200, cy: 120, z: 1, fire: 0 },
  court: { cx: 200, cy: 150, z: 1.05, spare: 0, follow: 0 },
  birth: { cx: 200, cy: 150, z: 1.1, hold: 0, look: 0 },
  far: { cx: 200, cy: 150, z: 1, green: 0 },
};
export const BEATS = chain(START, [
  ['好事一件接一件地来', 'naming', 6, { cx: 200, cy: 146, z: 1.1 }],
  ['雪山里的野象', 'herd', 8, { walk: 1, cx: 214, cy: 150, z: 1.12 }],
  ['雨下得正是时候', 'farm', 8, { rain: 1, ripe: 1, cx: 200, cy: 152, z: 1.12 }],
  ['他的敌人变成了中立的人', 'border', 7, { meet: 1, cx: 200, cy: 156, z: 1.55 }],
  ['路边挖了井', 'well', 6, { pour: 1, cx: 206, cy: 168, z: 1.55 }],
  ['大家都说，这是那个孩子带来的', 'naming', 6, { lift: 0.5, cx: 200, cy: 150, z: 0.86 }],
  ['国王给儿子取名', 'naming', 6, { lift: 1, cx: 200, cy: 112, z: 2 }],
  ['王后摩耶总是看着儿子', 'room', 7, { cx: 170, cy: 168, z: 1.75 }],
  ['孩子还太小，什么也不知道', 'room', 6, { empty: 1, cx: 214, cy: 156, z: 1.2 }],
  ['他的姨母瞿昙弥', 'room', 7, { empty: 1, aunt: 1, cx: 252, cy: 152, z: 1.9 }],
  ['亲友们送来各种玩具', 'play', 7, { cx: 200, cy: 172, z: 1.35 }],
  ['他玩，可是不吵', 'play', 6, { still: 1, cx: 206, cy: 194, z: 2.3 }],
  ['别人要学好多年的东西', 'hall', 6, { cx: 260, cy: 156, z: 1.5 }],
  ['老师来报喜', 'hall', 6, { tell: 1, cx: 176, cy: 152, z: 1.25 }],
  ['他想起了阿私陀的话', 'hall', 6, { tell: 0, think: 1, nod: 0.4, cx: 94, cy: 144, z: 2.3 }],
  ['国王从一个品行稳重的人家', 'wed', 7, { near: 0.5, cx: 200, cy: 150, z: 1.05 }],
  ['两个人在一起，很快乐', 'wed', 6, { near: 1, cx: 214, cy: 146, z: 2 }],
  ['国王还是不放心', 'wed', 6, { near: 1, king: 1, cx: 64, cy: 146, z: 2 }],
  ['他想出了一个办法', 'tower', 8, { up: 1, cx: 200, cy: 52, z: 0.92 }],
  ['那些楼阁白得像秋天的云', 'white', 6, { cx: 204, cy: 82, z: 2.1 }],
  ['楼上从早到晚都有音乐', 'roof', 7, { dance: 1, guests: 1, cx: 200, cy: 158, z: 1.2 }],
  ['她们陪他说话', 'roof', 6, { dance: 0.4, cx: 262, cy: 162, z: 1.9 }],
  ['没有人向他提起楼下的事', 'roof', 5, { dance: 0.4, cx: 208, cy: 160, z: 2.4 }],
  ['一次也没有下过地面', 'tower', 7, { up: 1, music: 1, cx: 206, cy: 8, z: 1.35, night: 0 }],
  ['他就到栏杆旁边站一会儿', 'roof', 6, { dance: 0, guests: 0.35, lx: 300, dusk: 0.5, cx: 278, cy: 156, z: 1.7 }],
  ['城在很远的下面', 'below', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['楼下的国王过的是另一种日子', 'tower', 8, { up: 1, music: 1, night: 0.6, cx: 176, cy: 176, z: 1.4 }],
  ['他拜天上的星', 'star', 7, { fire: 1, cx: 200, cy: 130, z: 1.25 }],
  ['有个犯了死罪的人', 'court', 7, { cx: 200, cy: 156, z: 1.25 }],
  ['他说话温和，但不说没意义的话', 'court', 6, { spare: 1, cx: 196, cy: 150, z: 1.85 }],
  ['一个跟着一个学', 'court', 6, { spare: 1, follow: 1, cx: 300, cy: 154, z: 1.15 }],
  ['夜里，他常常抬起头', 'tower', 8, { up: 1, music: 1, night: 1, look: 1, cx: 190, cy: 92, z: 0.72 }],
  ['耶输陀罗生了一个儿子', 'birth', 6, { cx: 236, cy: 158, z: 1.6 }],
  ['他叫罗睺罗', 'birth', 6, { cx: 262, cy: 170, z: 2.7 }],
  ['国王把孙子抱起来', 'birth', 6, { hold: 1, cx: 170, cy: 150, z: 1.6 }],
  ['他低头看看孙子', 'birth', 6, { hold: 1, look: 1, cx: 196, cy: 142, z: 1.95 }],
  ['儿子对他儿子的爱', 'birth', 6, { hold: 1, look: 0, cx: 142, cy: 140, z: 2.8 }],
  ['国王每天默念祷词', 'tower', 7, { up: 1, night: 1, music: 1, pray: 1, cx: 130, cy: 188, z: 1.9 }],
  ['他自己最敬重正法', 'tower', 7, { up: 1, night: 1, music: 1, pray: 1, cx: 214, cy: 0, z: 1.2 }],
  ['看过了自己儿子的脸', 'birth', 6, { hold: 0, cx: 226, cy: 156, z: 1.4 }],
  ['可是从前那些走向觉悟的人', 'far', 7, { cx: 330, cy: 130, z: 1 }],
  ['楼上，一支曲子又停了', 'roof', 6, { dance: 0, guests: 0.35, lx: 300, dusk: 0, cx: 270, cy: 152, z: 1.5 }],
  ['他从来没有去过那里', 'far', 8, { green: 1, cx: 330, cy: 160, z: 1.7 }],
]);

/** 本章的配角 */
const CAST = {
  rival: { skin: '#94603d', hair: '#1d1722', top: '#2f6b5f', edge: '#f4cf7d', cloth: '#4f8f7a', shade: '#3a7262', sash: '#e0b060', gown: 1, crown: 1, beard: '#1d1722' },
  teacher: { skin: '#a56d47', hair: '#d9d2c6', top: null, edge: '#f2ecdc', cloth: '#f2e8d2', shade: '#cfc3a6', sash: '#6a8f5a', gown: 0, beard: '#d9d2c6', bun: 1, thread: 1 },
  convict: { skin: '#a86f48', hair: '#241b20', top: null, edge: '#8a7a68', cloth: '#a89c86', shade: '#8a7f6c', sash: '#6a5f50', gown: 0, beard: '#241b20' },
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, steed, tusker, blaze, tree, cam, u1, curve, shape, flat, siddhartha, swaddle, baby, lampstand, curtain, throne, couch, parasol, drum, harp, toys, blossom, crowd, mini, dusky, vault, arch, townhouse, deer, petals, gate, wall } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const HOLD = { h1: [24, -49], h2: [15, -44] };
  /** 跳舞的女子：两手一高一低，脚下慢慢换 */
  const dancer = (who, x, y, k, now, on, o = 0, f = 1) => { const t = now * 1.9 + o, a = Math.sin(t) * on; person(who, x + a * 5, y, { k, face: f, lean: a * 0.12, nod: a * 0.14, h1: [lerp(8, 24 + a * 6, on), lerp(-42, -92 - a * 14, on)], h2: [lerp(-5, -22 + a * 5, on), lerp(-40, -74 + a * 16, on)], step: on > 0.5 ? t : null }); };
  const drummer = (who, x, y, k, now, on, f = 1) => { const b = Math.abs(Math.sin(now * 4.4)) * on, c = Math.abs(Math.cos(now * 4.4)) * on; person(who, x, y, { k, face: f, sit: 1, seat: 12, h1: [31, -33 - b * 7], h2: [26, -33 - c * 7], nod: 0.08 + Math.sin(now * 2.2) * 0.04 * on }); drum(x + 32 * k * f, y, k * 0.92); };
  const harper = (who, x, y, k, now, on, f = 1) => { person(who, x, y, { k, face: f, sit: 1, seat: 12, lean: 0.05, nod: 0.16, h1: [25 + Math.sin(now * 5) * 3 * on, -34], h2: [18, -27] }); harp(x + 17 * k * f, y - 18 * k, k * 0.86, f); };

  return {
    /** 雪山来的象走进城 */
    herd({ s, now, p }) {
      const v = cam(p, now), w = p.walk, go = w < 0.99; S.sky('day', v, now, { snow: 1, sun: [110, 24, 16] });
      lens(v, 0.7, () => { flat(206, '#a3bf86'); for (let n = -5; n < 11; n++) tree(n * 96 + RN[n + 12] * 40, 214, 0.5, '#6f9f74', '#5a8862'); });
      lens(v, 1, () => { flat(224, '#8fb274'); poly([[-1500, 236], [420, 230], [420, 252], [-1500, 268]], '#e6cc98'); wall(420, 1900, 238, 92); gate(392, 240, 0.86, { open: 1, inside: () => { box(-40, -120, 80, 120, '#f3d6a2'); townhouse(-30, 0, 44, 60, 1); } });
        [[128, 1.16, '#8a8f98'], [40, 1.0, '#9a9ca2'], [-44, 1.2, '#7d828c'], [-126, 0.66, '#a5a8ae'], [-190, 1.1, '#8a8f98']].forEach(([x, k, c], i) => { const X = lerp(x - 190, x + 82, w), y = 250 + (i % 2) * 4; put(X, y - (go ? Math.abs(Math.sin(now * 3 + i)) * 2 : 0), k, () => { for (const [u, q] of [[-20, 0], [9, Math.PI], [-9, Math.PI], [19, 0]]) limb([[u, -22], [u + (go ? Math.sin(now * 3 + q + i) * 5 : 0), -2]], c, 10); oval(0, -36, 30, 20, c); oval(28, -46, 14, 14, c); oval(20, -45, 8, 11, 'rgba(40,40,60,.2)'); curve(c, 6.4, () => { g.moveTo(38, -42); g.quadraticCurveTo(48, -28, 42 + Math.sin(now * 1.6 + i) * 4, -12); }); limb([[36, -37], [48, -36]], '#fbf6ea', 3); oval(32, -49, 1.5, 1.7, '#2a2430'); curve(c, 2.6, () => { g.moveTo(-29, -42); g.lineTo(-35, -24); }); }); });
        person('king', 318, 250, { k: 0.92, face: -1, h1: [22, -52], h2: [18, -48], nod: 0.05 }); person('man2', 454, 262, { k: 0.95, face: -1, h1: [20, -84], h2: [14, -80] }); });
    },
    /** 好雨、好庄稼 */
    farm({ now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { snow: 1 }); lens(v, 0.4, () => { for (let n = 0; n < 7; n++) { const x = -240 + n * 140 + Math.sin(now * 0.2 + n) * 9; oval(x, 34, 86, 22, 'rgba(126,146,160,.75)'); oval(x + 40, 18, 60, 20, 'rgba(150,168,178,.7)'); } });
      lens(v, 0.7, () => { flat(202, '#a9c27c'); for (let n = -4; n < 10; n++) townhouse(n * 128, 214, 40, 34, n + 8); });
      lens(v, 1, () => { flat(222, '#8d6b48'); const h = lerp(12, 46, p.ripe); for (let r = 0; r < 3; r++) for (let n = 0; n < 44; n++) { const x = -330 + n * 25 + r * 9, y = 234 + r * 17, w = Math.sin(now * 1.4 + x * 0.03) * 5 * p.ripe, c = r % 2 ? '#d8b04a' : '#e6c465'; limb([[x, y], [x + w * 0.5, y - h * 0.6], [x + w, y - h]], p.ripe > 0.6 ? c : '#7fa84f', 3); if (p.ripe > 0.5) oval(x + w + 2, y - h - 2, 3.4, 7 * p.ripe, '#f3d98a', 0.35); if (r === 0 && n === 17) person('farmer', x + 6, 236, { h1: [20, -88], h2: [-16, -84], nod: -0.2 }); if (r === 1 && n === 25) { person('woman', x + 4, 246, { k: 0.98, face: -1, h1: [22, -54], h2: [17, -48] }); limb([[x - 26, 206], [x - 8, 184]], '#e6c465', 9); } }
        for (let n = 0; n < 60; n++) { const y = u1(RN[n] + now * 0.9) * 400 - 140, x = -260 + RN[n + 90] * 920; limb([[x, y], [x - 2, y + 15]], `rgba(236,246,250,${0.75 * p.rain})`, 1.7); } });
    },
    /** 从前的敌人，把矛放下来 */
    border({ now, p }) {
      const v = cam(p, now), m = p.meet; S.sky('dawn', v, now, { snow: 1, sun: [200, 118, 20] });
      lens(v, 0.65, () => { flat(208, '#8f9f74'); for (const d of [-1, 1]) for (let r = 0; r < 2; r++) for (let n = 0; n < 12; n++) S.soldier(200 + d * (110 + n * 20 + r * 7), 216 + r * 8, 1, d < 0 ? '#8c3a44' : '#3a7262', '#a26a44'); for (const d of [-1, 1]) for (let n = 0; n < 3; n++) S.banner(200 + d * (120 + n * 74), 214, 60, d < 0 ? '#c2413c' : '#4f8f7a', now); });
      lens(v, 1, () => { flat(226, '#a3a86f'); limb([[200, 226], [196, 330]], '#c9b47c', 6); const go = m > 0.02 && m < 0.75 ? now * 5 : null, a = ramp(m, 0, 0.75), b = ramp(m, 0.7, 1);
        person('king', lerp(90, 172, a), 236, { step: go, h1: [lerp(10, 33, b), lerp(-44, -58, b)], h2: b > 0.4 ? [27, -52] : undefined }); person('rival', lerp(310, 230, a), 236, { face: -1, step: go, h1: [lerp(10, 33, b), lerp(-44, -56, b)], h2: b > 0.4 ? [27, -50] : undefined });
        for (const [x, c, r] of [[134, '#c2413c', -1], [272, '#4f8f7a', 1]]) { limb([[x - 34, 246 + r], [x + 36, 243 - r]], '#b98d5a', 3.4); poly([[x + 36 * r, 240], [x + 52 * r, 244], [x + 36 * r, 248]], '#e6e2dc'); } });
    },
    /** 路边的井和水亭 */
    well({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { snow: 1, sun: [70, 24, 16] }); lens(v, 0.7, () => { flat(206, '#a9c78a'); for (let n = -4; n < 9; n++) tree(n * 110 + 20, 214, 0.6, '#6f9f74', '#5a8862'); });
      lens(v, 1, () => { flat(224, '#dcc48e'); poly([[-1500, 224], [1900, 224], [1900, 232], [-1500, 232]], '#a9c27c');
        for (const x of [104, 262]) limb([[x, 236], [x, 128]], '#a8693c', 6); vault(90, 276, 130, 26, '#c4633f', '#9f4a30'); box(152, 210, 70, 28, '#c9b290', 4); oval(187, 210, 35, 9, '#a8927a'); oval(187, 210, 27, 6, '#3a5f78'); for (let r = 0; r < 2; r++) for (let n = 0; n < 4; n++) box(156 + n * 16 + r * 6, 219 + r * 9, 13, 7, 'rgba(90,66,48,.25)', 2);
        person('woman2', 128, 240, { h1: [36, -48], h2: [28, -44], lean: 0.12, nod: 0.14 }); put(172, 192, 0.7, () => { shape('#c2713f', () => { g.moveTo(-9, -26); g.lineTo(9, -26); g.quadraticCurveTo(20, -14, 11, 2); g.lineTo(-11, 2); g.quadraticCurveTo(-20, -14, -9, -26); }); limb([[-10, -26], [10, -26]], '#8f4a2a', 3.4); }, 0.9 * p.pour);
        if (p.pour > 0.4) for (let n = 0; n < 7; n++) { const u = u1(now * 1.2 + n / 7); oval(192 + u * 10, 190 + u * u * 20, 2, 3, 'rgba(150,214,232,.95)'); }
        person('merchant', 242, 240, { face: -1, lean: 0.22, nod: 0.2, h1: [36, -44], h2: [30, -40] }); person('farmer', 300, 242, { k: 0.98, face: -1, h1: [10, -46] }); person('child', 326, 243, { k: 0.68, face: -1, h1: [18, -56] }); limb([[354, 243], [354, 160]], '#8a5a34', 3); person('oldman', 340, 243, { k: 0.96, face: -1, lean: 0.12 }); });
    },
    /** 宫殿前的高台：国王举起孩子 */
    naming({ now, p, B }) {
      const v = cam(p, now), l = B.p.lift > 0 ? p.lift : 0; S.city(v, now, { time: 'day' });
      lens(v, 1, () => { box(-1500, 236, 3400, 500, '#ecd2a0'); box(120, 176, 160, 80, '#fdf3de', 2); box(120, 176, 160, 7, '#c4633f'); box(108, 196, 184, 60, '#e6cfa8', 2); box(108, 196, 184, 5, '#f0b451'); for (let n = 0; n < 6; n++) oval(134 + n * 26, 222, 4, 4, '#c4633f');
        parasol(184, 176, 108, 0.9, now); person('gotami', 154, 177, { k: 0.72, h1: [18, -56], h2: [14, -52] }); person('maya', 240, 177, { k: 0.72, face: -1, h1: [18, -52], h2: [14, -48] }); const h = lerp(-49, -112, l); person('king', 192, 177, { k: 0.78, nod: -0.24 * l, h1: [lerp(24, 13, l), h], h2: [lerp(15, 3, l), h + 4] }); swaddle(192 + lerp(20, 8, l), 177 + h * 0.78 - 2, 0.8, now, { bright: 1 + l * 0.6 });
        crowd(-190, 104, 252, 13, 1, now, { rows: 3, cheer: 0.3 + 0.7 * l }); crowd(296, 600, 252, 13, 1, now, { rows: 3, cheer: 0.3 + 0.7 * l, o: 17 }); });
      if (l > 0.4) lens(v, 1, () => petals(now, 1, undefined, 22));
    },
    /** 王后的房间：她看着孩子；后来床空了；姨母抱起他 */
    room({ s, now, p, B }) {
      const v = cam(p, now), gone = B.p.empty === 1; S.palace(v, now, { time: gone ? 'night' : 'dusk', lamps: gone ? 0.5 : 1 });
      lens(v, 1, () => { couch(140, 232, 1.2, '#f0b0a0', '#c56f70'); curtain(60, 40, 164, 190, now, { open: 1, c: gone ? '#7a3552' : '#d9647a', d: gone ? '#5c2540' : '#b54a60', sway: gone ? 2.4 : 1 });
        for (const u of [252, 316]) limb([[u, 232], [u, 200]], '#d8a045', 4); box(244, 199, 80, 10, '#d8a045', 4);
        if (!gone) { person('maya', 128, 194, { sit: 1, seat: 2, lean: 0.16, nod: 0.3, h1: [26, -18], h2: [21, -14], breath: Math.sin(now * 1.1) }); swaddle(156, 174, 1.05, now, { bright: 1.3 }); lampstand(222, 232, 0.86, now, 1); }
        else { poly([[94, 194], [186, 194], [182, 188], [150, 190], [120, 186], [98, 190]], '#fbe3d6'); put(170, 190, 0.8, () => { poly([[-14, 0], [14, 0], [15, -9], [8, -4], [1, -13], [-7, -4], [-14, -9]], '#f4cf7d'); oval(1, -3, 2, 2, '#c2413c'); }); const up = B.p.aunt === 1 ? ramp(p.aunt, 0.35, 0.95) : 0; if (B.p.aunt === 1) { const x = lerp(400, 306, ramp(p.aunt, 0, 0.4)); person('gotami', x, 235, { face: -1, step: p.aunt < 0.38 ? now * 6 : null, lean: 0.24 * Math.sin(Math.PI * up) + 0.03, nod: 0.3, h1: [lerp(22, 24, up), lerp(-34, -50, up)], h2: [lerp(17, 15, up), lerp(-32, -45, up)] }); } swaddle(lerp(284, 281, up), lerp(192, 182, up), 1.05, now, { bright: 0.9 }); }
      }); if (gone) dusky(0.35 * (1 - 0.7 * p.aunt));
    },
    /** 小时候的玩具 */
    play({ now, p }) {
      const v = cam(p, now); S.terrace(v, now, {});
      lens(v, 1, () => { oval(206, 244, 130, 14, '#c2413c'); oval(206, 244, 120, 11, '#d9654f'); toys(150, 246, 1.25); put(330, 246, 0.42, () => { steed(0, 0, 1, now, '#f0b451', '#d3943a'); }); deer(320, 236, 0.0001, now); siddhartha(228, 208 - Math.abs(Math.sin(now * 2.6)) * 4 * (1 - p.still), now, { r: 9 });
        person('gotami', 96, 238, { sit: 1, seat: 14, h1: [26, -34], h2: [20, -30], nod: 0.16 }); person('child', 286, 240, { k: 0.62, face: -1, sit: 1, seat: 10, legs: 'cross', h1: [24, -34 - Math.abs(Math.sin(now * 3)) * 12] }); person('merchant', 384, 238, { face: -1, h1: [30, -48], h2: [24, -44] }); put(356, 192, 0.8, () => { box(-17, -14, 34, 15, '#8c3340', 3); limb([[-17, -7], [17, -7]], '#f0b451', 2.2); }); person('lady5', 24, 236, { h1: [18, -50] }); });
    },
    /** 大厅：老师教王子；老师报喜；国王想起老人的话 */
    hall({ now, p, B }) {
      const v = cam(p, now); S.palace(v, now, { time: 'day' }); const t = B.p.tell === 1 || B.p.think === 1;
      lens(v, 1, () => { throne(92, 230, 1); person('king', 86, 208, { sit: 1, seat: 24, lean: 0.05, nod: p.nod + 0.08 * p.tell * Math.max(0, Math.sin(now * 2.4)), breath: Math.sin(now * 1.2) * 0.6, h1: p.think > 0.3 ? [15, -51] : undefined, h2: p.think > 0.3 ? [17, -30] : undefined });
        if (!t) { person('teacher', 316, 234, { face: -1, sit: 1, seat: 13, legs: 'cross', h1: [30, -48 - Math.sin(now * 2) * 4], h2: [18, -28] }); box(250, 222, 30, 5, '#a8693c', 2); for (let n = 0; n < 4; n++) box(248, 216 - n * 2.6, 34, 2, n % 2 ? '#e8d3a0' : '#f7ecc8', 1); siddhartha(222, 206, now, { r: 10 }); oval(222, 234, 24, 4.4, '#c2413c'); person('child', 372, 236, { k: 0.68, face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.5, h1: [15, -44] }); }
        else { person('teacher', lerp(330, 214, ramp(p.tell + p.think, 0, 0.9)), 234, { face: -1, step: p.tell + p.think < 0.86 ? now * 6 : null, h1: [30, -62 - Math.sin(now * 2.6) * 5], h2: [22, -56] }); siddhartha(300, 190, now, { r: 10 }); } }); if (p.think > 0.02) dusky(0.5 * p.think);
    },
    /** 婚礼 */
    wed({ now, p, B }) {
      const v = cam(p, now); S.garden(v, now, { pondAt: null, hall: 1 });
      lens(v, 1, () => { for (const x of [140, 288]) limb([[x, 234], [x, 88]], '#f0b451', 5); shape('#c2413c', () => { g.moveTo(130, 92); g.quadraticCurveTo(214, 46, 298, 92); g.quadraticCurveTo(214, 78, 130, 92); }); for (let n = 0; n <= 12; n++) { const u = n / 12; oval(lerp(140, 288, u), 94 + Math.sin(Math.PI * u) * 26, 4.4, 4.4, n % 2 ? '#fdf3de' : '#f3a33a'); }
        oval(214, 238, 90, 9, '#d9654f'); const x = lerp(330, 246, ramp(p.near, 0, 0.9)); person('yasodhara', x, 236, { face: -1, step: moving(p, B, 'near', 0.06) ? now * 4 : null, nod: 0.18, h1: [lerp(14, 27, p.near), lerp(-46, -56, p.near)], h2: [13, -46] }); siddhartha(196, 176, now, { r: 12.5, bright: 1 + 0.2 * p.near }); if (p.near > 0.6) { curve('#f3a33a', 4, () => { g.moveTo(218, 178); g.quadraticCurveTo(212, 206, 201, 190); }); for (let n = 0; n < 4; n++) oval(203 + n * 5, 192 + Math.sin(n) * 5, 3.4, 3.4, n % 2 ? '#fdf3de' : '#e8736a'); }
        person('priest', 126, 237, { k: 0.98, h1: [24, -54], h2: [20, -50] }); person('lady', 344, 237, { face: -1, h1: [20, -80], h2: [15, -76] }); person('lady2', 380, 236, { face: -1, h1: [18, -76], h2: [22, -72] });
        person('gotami', 24, 236, { h1: [16, -52], h2: [14, -50] }); person('king', 66, 238, { nod: 0.06 + 0.28 * p.king, h1: p.king > 0.3 ? [14, -66] : [16, -50], h2: [14, -48] }); });
    },
    /** 剖开来看的宫殿：底楼是国王，楼上是王子。up 那团光走楼梯上去多少 */
    tower({ now, p, B }) {
      const v = cam(p, now), nt = B.p.night, F = [230, 122, 14], rise = B.p.night > 0 || B.p.music > 0 ? 1 : p.up; S.sky(nt > 0.5 ? 'night' : nt > 0.2 ? 'dusk' : 'day', v, now, { snow: 1, sun: nt > 0.5 ? [330, 10, 15] : [60, 10, 16], hills: nt > 0.5 ? ['#2a3166', '#262a58'] : nt > 0.2 ? ['#8a5580', '#6f4872'] : ['#9ab4bc', '#7fa89a'] });
      const D = nt > 0.5, Wl = D ? '#8b83ba' : '#fffaf0', W2 = D ? '#6b639a' : '#e2d2b2', In = D ? ['#2c2150', '#3c2c60', '#54386a'] : ['#e9b98c', '#f0caa0', '#f7dcb4'];
      lens(v, 0.7, () => { flat(210, D ? '#2a2d58' : '#a3c088'); for (let n = -7; n < 13; n++) if (n < 1 || n > 5) townhouse(n * 60, 222, 48, 36 + RN[n + 9] * 20, n + 12, { night: D ? 1 : 0, lit: D && n % 2 ? 1 : 0 }); });
      lens(v, 1, () => {
        flat(230, D ? '#333a66' : '#a9c27c'); box(24, -84, 352, 314, Wl); vault(20, 380, -84, 40, D ? '#4b355e' : '#c4633f', D ? '#3a294a' : '#9f4a30');
        F.forEach((y, i) => { box(36, y - 92, 328, 92, In[i]); for (let n = 0; n < 5; n++) if (i < 2 || n) arch(76 + n * 62, y - 26, 14, 44, D ? '#141a44' : '#a9d3d2'); box(24, y - 100, 352, 9, W2); box(24, y, 352, 6, i ? (D ? '#54436c' : '#c4633f') : W2); });
        const lit = i => cl(nt * 1.4) * (i === 0 ? 0.35 : 1); [0, 2].forEach((i) => glow(200, F[i] - 40, 170, 0.42 * lit(i) + (i === 2 ? 0.2 * p.music : 0), '255,206,130'));
        // 楼梯
        for (const [x0, x1, a, b] of [[262, 340, 230, 122], [138, 60, 122, 14]]) { for (let n = 0; n < 11; n++) { const u = n / 11; box(Math.min(lerp(x0, x1, u), lerp(x0, x1, u + 1 / 11)), lerp(a, b, u + 1 / 11), Math.abs(x1 - x0) / 11 + 1, 7, D ? '#a59ccc' : '#fdf3de'); } limb([[x0, a], [x1, b]], D ? '#6b639a' : '#d9b98a', 4); }
        // 楼上：乐声和人
        if (p.music > 0.02 || rise > 0.7) { drummer('lady2', 250, 13, 0.62, now, p.music); harper('lady5', 330, 13, 0.62, now, p.music, -1); dancer('lady3', 292, 13, 0.62, now, p.music, 0); dancer('lady4', 118, 13, 0.62, now, p.music, 2, 1); person('yasodhara', 158, 13, { k: 0.64, h1: [18, -48], h2: [14, -44] }); }
        for (const x of [230, 350]) { if (x === 230) lampstand(x + 80, 230, 0.6, now, D ? 0.8 : 0.5); }
        person('lady', 214, 122, { k: 0.62, face: 1, h1: [20, -58] }); person('page', 176, 122, { k: 0.62, face: -1 });
        // 那团光上楼
        const R = [[160, 194], [262, 194], [338, 88], [140, 88], [62, -20], [196, -20]], L = [0, 0.17, 0.42, 0.68, 0.88, 1]; let i = 0; while (i < 4 && rise > L[i + 1]) i++; const u = cl((rise - L[i]) / (L[i + 1] - L[i])); siddhartha(lerp(R[i][0], R[i + 1][0], u), lerp(R[i][1], R[i + 1][1], u), now, { r: 10 });
        // 楼下的国王
        if (p.pray > 0.5 || nt > 0.2 && !p.look) { blaze(136, 226, 17, 22, now); box(124, 224, 24, 7, '#b07548', 1); person('king', 92, 230, { k: 0.66, sit: 1, seat: 12, legs: 'cross', nod: 0.24, h1: [18, -47], h2: [16, -46], breath: Math.sin(now) * 0.6 }); } else person('king', p.look > 0.02 ? 122 : 92, 230, { k: 0.66, nod: rise < 0.99 || p.look > 0.02 ? -0.34 : 0, h1: p.look > 0.02 ? [14, -48] : [18, -52] });
      });
    },
    /** 外面看，那团光住在白楼的最上面 */
    white({ now, p }) { const v = cam(p, now); S.city(v, now, { time: 'day' }); lens(v, 0.7, () => { siddhartha(204, 112, now, { r: 7 }); for (let n = 0; n < 6; n++) { const x = -260 + n * 170 + ((now * 5) % 60); oval(x, 176 + (n % 2) * 12, 74, 9, 'rgba(255,253,244,.6)'); oval(x + 26, 168 + (n % 2) * 12, 40, 9, 'rgba(255,253,244,.6)'); } }); },
    /** 楼上：歌舞；栏杆边。lx 那团光在哪 */
    roof({ now, p, B }) {
      const v = cam(p, now); S.terrace(v, now, { time: B.p.dusk > 0.3 ? 'dusk' : 'day' });
      lens(v, 1, () => { const q = B.p.guests; oval(206, 238, 150, 13, 'rgba(194,65,60,.85)'); box(168, 224, 76, 11, '#e0a040', 4); box(172, 216, 68, 10, '#e98a7a', 5); if (q > 0.1) { drummer('lady2', 62, 240, 0.98, now, p.dance); harper('lady5', 26, 236, 0.96, now, p.dance); person('lady3', 354, 240, { face: -1, sit: 1, seat: 13, h1: [lerp(24, 33, p.dance), -42 - Math.sin(now * 1.4) * 3], h2: [16, -26] }); }
        if (q > 0.6) { dancer('lady4', 128, 243, 0.98, now, cl(p.dance * 1.3), 0); dancer('lady', 292, 244, 0.98, now, cl(p.dance * 1.3), 1.7, -1); person('yasodhara', 252, 234, { face: -1, sit: 1, seat: 14, h1: [22, -40], h2: [16, -30], nod: 0.08 }); put(238, 197, 0.6, () => S.bowl(0, 0, 1, 0)); }
        siddhartha(p.lx, 178, now, { r: 12.5, bright: q > 0.6 ? 1 : 0.75 }); });
    },
    /** 从楼上往下看的城 */
    below({ now, p }) {
      const v = cam(p, now); S.wash(['#e0ba86', '#e8c794', '#efd6a6']);
      lens(v, 1, () => { for (let r = 0; r < 5; r++) box(-1500, -120 + r * 104, 3400, 26, '#f6e4ba'); for (const x of [-180, 86, 330, 600]) box(x, -900, 24, 2200, '#f6e4ba');
        for (let r = 0; r < 5; r++) for (let n = -8; n < 14; n++) { const x = n * 62 + (r % 2) * 14, y = -88 + r * 104, i = (n + 8) * 5 + r; if ([-180, 86, 330, 600].some((q) => x + 50 > q && x < q + 26)) continue; const w = 40 + RN[i] * 9, h = 32 + RN[i + 60] * 24; box(x + 5, y + 7, w, h, 'rgba(120,70,50,.25)', 3); box(x, y, w, h, ['#c4633f', '#b9763f', '#d9845a', '#a8543a'][i % 4], 3); box(x, y + h * 0.5, w, h * 0.5, 'rgba(90,40,30,.16)', 3); limb([[x + 4, y + h / 2], [x + w - 4, y + h / 2]], '#e9a878', 1.6); box(x, y + h, w, 11, ['#f7e7c8', '#f0d2a8'][i % 2]); box(x + w * 0.42, y + h + 2, 7, 9, '#7a4a42', 1); if (i % 3 === 0) tree(x + w + 5, y + h + 11, 0.24, '#5d9a62', '#4a8252'); }
        for (let n = 0; n < 46; n++) { const r = n % 5, d = n % 2 ? 1 : -1, x = -420 + u1(RN[n] + now * 0.008 * d * (0.6 + RN[n + 9])) * 1240, y = -114 + r * 104 + RN[n + 50] * 15; oval(x + 4, y + 3, 6, 2.6, 'rgba(110,70,50,.3)'); mini(x, y + 4, 0.44, n * 3 + r); } });
      lens({ ...v, z: 1 }, 1, () => { limb([[-1500, 262], [1900, 262]], '#fffaf0', 14); box(-1500, 268, 3400, 260, '#e2d2b2'); limb([[-1500, 270], [1900, 270]], '#f0b451', 3); siddhartha(210, 244, now, { r: 13, bright: 0.8 }); });
    },
    /** 国王拜那颗明亮的星 */
    star({ now, p }) {
      const v = cam(p, now); S.sky('late', v, now, { snow: 1, sun: null, hills: ['#232c60', '#1e264c'] }); lens(v, 0.2, () => { const q = 1 + 0.12 * Math.sin(now * 2.3); glow(296, 66, 60 * q, 0.9, '236,240,255'); for (const [a, b] of [[15, 1.8], [1.8, 15]]) { shape('#fdfbf0', () => { g.moveTo(296 - a * q, 66); g.quadraticCurveTo(296, 66, 296, 66 - b * q); g.quadraticCurveTo(296, 66, 296 + a * q, 66); g.quadraticCurveTo(296, 66, 296, 66 + b * q); }); } oval(296, 66, 4, 4, '#ffffff'); });
      lens(v, 1, () => { flat(222, '#3f3a66'); box(-1500, 176, 1560, 8, '#8b83ba'); box(330, 176, 1560, 8, '#8b83ba'); for (let x = -600; x < 1000; x += 17) if (x < 56 || x > 334) limb([[x, 184], [x, 222]], '#8b83ba', 5); for (let n = 0; n < 3; n++) box(208 - n * 7, 206 + n * 9, 46 + n * 14, 9, ['#c98a5a', '#b07548', '#96603c'][n]); const f = p.fire; blaze(231, 206, 34, 34 + 22 * f + 5 * Math.sin(now * 2), now); person('king', 150, 234, { lean: 0.08, nod: -0.24 + 0.1 * Math.sin(now * 0.8), h1: [38, -62], h2: [32, -58] }); limb([[182, 178], [212, 170]], '#c9975a', 4); oval(214, 170, 7, 4, '#e0b060'); person('priest', 320, 234, { face: -1, h1: [22, -66], h2: [19, -64] }); });
    },
    /** 审案：不杀 */
    court({ now, p }) {
      const v = cam(p, now), k = p.spare; S.palace(v, now, { time: 'day' });
      lens(v, 1, () => { throne(92, 230, 1); person('king', 86, 208, { sit: 1, seat: 24, lean: 0.06 + 0.08 * k, nod: 0.05, h1: [lerp(17, 34, k), lerp(-35, -56 - Math.sin(now * 1.6) * 3, k)], breath: Math.sin(now * 1.2) * 0.5 });
        const u = ramp(k, 0.1, 0.7); person('convict', 206, 235, { face: -1, sit: 1, seat: 15, lean: lerp(0.62, 0.16, u), nod: lerp(0.5, 0.02, u), h1: [lerp(22, 24, u), lerp(-14, -40, u)], h2: [lerp(18, 21, u), lerp(-12, -38, u)] }); if (k < 0.4) limb([[178, 219], [186, 224]], '#b98d5a', 4); else limb([[166, 238], [190, 240], [182, 236]], '#b98d5a', 3);
        person('guard', 256, 235, { face: -1, h1: [18, -56] }); limb([[238, 236], [238, 120]], '#d8b777', 2.8); poly([[234, 120], [238, 105], [242, 120]], '#e6e2dc');
        const w = p.follow; if (w > 0.02) { person('minister', 318, 236, { face: 1, h1: [lerp(8, 30, w), lerp(-42, -56, w)] }); person('page', 372, 236, { face: -1, h1: [lerp(8, 26, w), lerp(-42, -52, w)], nod: 0.14 }); box(341, 180, 14, 8, '#e0b060', 2); person('merchant', 424, 236, { h1: [lerp(8, 30, w), lerp(-42, -52, w)] }); person('oldman', 480, 238, { face: -1, k: 0.96, h1: [26, -52], lean: 0.1 }); } else { person('minister', 318, 236, { face: -1 }); } });
    },
    /** 罗睺罗出生。hold 国王抱着他；look 国王抬头看儿子 */
    birth({ now, p, B }) {
      const v = cam(p, now), h = B.p.hold === 1; S.palace(v, now, { time: 'night', lamps: 0.8 });
      lens(v, 1, () => { oval(200, 60, 0.01, 0.01, '#fff'); couch(272, 232, 1.05, '#f3c25a', '#c2413c'); lampstand(352, 232, 0.92, now, 1); person('yasodhara', 262, 198, { sit: 1, seat: 2, face: -1, lean: 0.08, nod: h ? 0.02 : 0.3, ...(h ? { h1: [18, -14], h2: [13, -12] } : { h1: [25, -20], h2: [19, -16] }), breath: Math.sin(now * 1.1) * 0.8 }); if (!h) put(236, 178, 1, () => baby(0, 0, 1, now), 0, -1);
        siddhartha(208, 158, now, { r: 13, bright: 0.9 }); const kx = h ? 146 : 96; person('king', kx, 235, { nod: h ? lerp(0.36, -0.06, p.look) : 0.1, lean: 0.04, step: h && p.hold < 0.9 ? now * 5 : null, ...(h ? HOLD : { h1: [16, -56], h2: [14, -54] }) }); if (h) baby(kx + 25, 186, 1, now);
        person('gotami', 40, 235, { h1: [17, -52], h2: [14, -50] }); });
    },
    /** 从楼上往远处看：城墙外面那一片绿 */
    far({ now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { snow: 1, sun: [110, 40, 16], y: 170 });
      lens(v, 0.8, () => { flat(166, '#b9c98a'); for (let n = -9; n < 18; n++) { const x = n * 40 + RN[n + 12] * 14, a = x > 180 && x < 520; if (a) (n % 2 ? blossom(x, 184 + RN[n + 30] * 8, 0.5, now, '#f7c3c0', '#e8a3a4') : tree(x, 184 + RN[n + 30] * 8, 0.52, '#4f9562', '#3a7a50')); else tree(x, 178, 0.22, '#8fb27c', '#7a9f6a'); } oval(352, 190, 40, 4, '#74bcc0'); if (p.green > 0.02) glow(350, 164, 120, 0.4 * p.green, '236,255,200'); });
      lens(v, 0.9, () => { wall(-1500, 1900, 214, 18); });
      lens(v, 1, () => { for (let n = -9; n < 16; n++) townhouse(n * 56 + RN[n + 20] * 10, 262 + (n % 2) * 8, 48, 34 + RN[n + 40] * 16, n + 12); if (p.green < 0.01) for (let n = 0; n < 9; n++) { const u = u1(now * 0.05 + n / 9); mini(lerp(-60, 330, u), 214 - u * 26, 0.42 - u * 0.16, n * 3); } });
      const z = lerp(1, 1.12, p.green); lens({ ...v, cx: 200, cy: 138, z }, 1, () => { limb([[-1500, 262], [1900, 262]], '#fffaf0', 12); for (let x = -900; x < 1300; x += 20) limb([[x, 268], [x, 300]], '#fffaf0', 7); siddhartha(200, 236, now, { r: 13, bright: 0.8 + 0.35 * p.green }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
