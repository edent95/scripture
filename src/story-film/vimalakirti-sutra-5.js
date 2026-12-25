// 《维摩诘所说经》第 5 章（问疾品），「讲成故事」：文殊答应去探病，满城的人跟着看热闹。舍利弗打算躲在后排听，结果听见一个病人说要等所有人都好了他才好；听完腿酸了，屋里没有椅子。
// 佛、文殊、菩萨是光；维摩诘、舍利弗和别的弟子是人。园子、街、屋子、病床在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { AMRA, ROOM, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const HALL = { cx: 170, cy: 155, z: 1.1, up: 0.25, point: 0, nod: 0, look: 0, man: 176, hands: 0, tired: 0, joy: 0, hush: 0 };
const START = {
  grove: { cx: 200, cy: 150, z: 1, lift: 0, call: 0, rise: 0 },
  road: { cx: 160, cy: 160, z: 1.1, x: 40 },
  walk: { cx: 260, cy: 160, z: 1.2 },
  watch: { cx: 200, cy: 160, z: 1.1 },
  vanish: { cx: 280, cy: 160, z: 1.7, e: 0 },
  arrive: { ...HALL, cx: 60, cy: 160, z: 1.2, enter: 0 },
  hall: HALL,
  line: { cx: 60, cy: 170, z: 1.4 },
  home: { cx: 200, cy: 170, z: 1.3, well: 0 },
  toss: { cx: 186, cy: 160, z: 1.2 },
  minds: { cx: 120, cy: 150, z: 1.2 },
  serve: { cx: 200, cy: 160, z: 1.1 },
  four: { cx: 150, cy: 175, z: 1.5 },
  ward: { cx: 180, cy: 180, z: 1.4, push: 0 },
  healer: { cx: 120, cy: 170, z: 1.3, x: 60 },
  doors: { cx: 90, cy: 160, z: 1.3, x: 50 },
  jar: { cx: 200, cy: 170, z: 1.3, help: 0 },
  ropes: { cx: 160, cy: 165, z: 1.3, free: 0 },
  ford: { cx: 200, cy: 170, z: 1.05, go: 0 },
  roam: { cx: 110, cy: 160, z: 1.3, x: 40 },
  gate: { cx: 240, cy: 150, z: 1.2 },
  late: { ...HALL, up: 1 },
};
export const BEATS = chain(START, [
  ['弟子们都盯着地上的草', 'grove', 6, { cx: 96, cy: 172, z: 1.55 }],
  ['佛叫了那个还没有叫过的名字', 'grove', 8, { call: 1, cx: 300, cy: 142, z: 1.6 }],
  ['舍利弗抬起了头', 'grove', 7, { lift: 1, cx: 128, cy: 184, z: 2.6 }],
  ['可是很难应对的', 'grove', 6, { call: 1.5, cx: 246, cy: 152, z: 2 }],
  ['林子里一下子活了过来', 'grove', 7, { rise: 1, cx: 170, cy: 150, z: 1.05 }],
  ['全都站起来跟着走', 'road', 8, { x: 190, cx: 170, cy: 170, z: 1.35 }],
  ['舍利弗也跟在后面', 'walk', 8, { cx: 130, cy: 170, z: 1.7 }],
  ['卖芒果的人忘了收钱', 'watch', 8, { cx: 200, cy: 164, z: 1.45 }],
  ['已经知道他们来了', 'vanish', 6, { cx: 278, cy: 172, z: 2.2 }],
  ['椅子一张接一张', 'vanish', 7, { e: 1, cx: 200, cy: 165, z: 1.15 }],
  ['最后只剩一张床', 'vanish', 5, { cx: 220, cy: 140, z: 0.8 }],
  ['跟着的人也一个接一个走进来', 'arrive', 8, { enter: 1, cx: 90, cy: 160, z: 1.15 }],
  ['不欢迎啊', 'hall', 8, { point: 1, up: 0.5, cx: 268, cy: 168, z: 2.1 }],
  ['舍利弗愣住了', 'hall', 5, { point: 0, cx: 56, cy: 164, z: 2.5 }],
  ['文殊没有愣', 'hall', 8, { cx: 222, cy: 158, z: 1.6 }],
  ['舍利弗回头看了一眼门口', 'hall', 6, { look: 1, cx: -30, cy: 160, z: 1.35 }],
  ['日子过得下去吗', 'hall', 7, { look: 0, man: 196, nod: 0.2, up: 0.2, cx: 240, cy: 166, z: 2.1 }],
  ['你这病是从哪里起的', 'hall', 7, { nod: 0, cx: 130, cy: 155, z: 1.1 }],
  ['我的病才会平息', 'hall', 7, { point: 0.6, up: 0.4, cx: 290, cy: 164, z: 2.8 }],
  ['哪有人这样排队的', 'line', 9, { cx: 1010, cy: 172, z: 1.6 }],
  ['比如一位富商只有一个儿子', 'home', 8, { cx: 200, cy: 182, z: 1.7 }],
  ['孩子的烧退了', 'home', 8, { well: 1, cx: 214, cy: 176, z: 1.9 }],
  ['菩萨的病，就是从大悲心来的', 'hall', 8, { up: 0.5, cx: 262, cy: 162, z: 1.75 }],
  ['他第一次忘了害怕', 'hall', 6, { cx: 66, cy: 158, z: 2.4 }],
  ['也没有一个侍者', 'hall', 6, { cx: 190, cy: 128, z: 0.85 }],
  ['快得像在抛球', 'toss', 9, { cx: 186, cy: 164, z: 1.4 }],
  ['又绕回了街上那些人的心里', 'minds', 8, { cx: 250, cy: 152, z: 1.35 }],
  ['他有，而且多得很', 'serve', 8, { cx: 190, cy: 170, z: 1.45 }],
  ['舍利弗赶紧看了看自己身后', 'hall', 5, { look: 1, cx: 20, cy: 160, z: 1.9 }],
  ['看不见，也指不出来', 'hall', 7, { hush: 1, up: 0.35, cx: 280, cy: 170, z: 2 }],
  ['土、水、火、风里的哪一样', 'four', 9, { cx: 232, cy: 178, z: 1.7 }],
  ['这一回轮到病人来问', 'hall', 6, { point: 1, up: 0.7, cx: 240, cy: 160, z: 1.5 }],
  ['把自己那碗水推了过去', 'ward', 9, { push: 1, cx: 206, cy: 190, z: 1.8 }],
  ['你将成为医王', 'healer', 8, { x: 250, cx: 220, cy: 172, z: 1.45 }],
  ['举起自己的手臂', 'hall', 7, { point: 1.3, up: 0.8, cx: 270, cy: 158, z: 3 }],
  ['一间一间去找', 'doors', 9, { x: 540, cx: 500, cy: 162, z: 1.45 }],
  ['把手伸进罐子里抓果子', 'jar', 9, { cx: 206, cy: 188, z: 1.9 }],
  ['也不能丢下还在受苦的人', 'jar', 8, { help: 1, cx: 226, cy: 176, z: 1.55 }],
  ['被强盗绑在了两棵树上', 'ropes', 7, { cx: 190, cy: 166, z: 1.45 }],
  ['后来他先挣开了自己的', 'ropes', 9, { free: 1, cx: 236, cy: 168, z: 1.6 }],
  ['手腕在袖子里转了转', 'hall', 6, { hands: 1, cx: 58, cy: 172, z: 2.7 }],
  ['有位老人困在河中间的石头上', 'ford', 8, { cx: 200, cy: 176, z: 1.3 }],
  ['把老人背回来', 'ford', 9, { go: 1, cx: 140, cy: 176, z: 1.5 }],
  ['他一口气说了几十种', 'roam', 9, { x: 350, cx: 270, cy: 168, z: 1.55 }],
  ['门就在眼前', 'gate', 9, { cx: 128, cy: 160, z: 1.2 }],
  ['病人越说越有精神', 'late', 7, { point: 1, cx: 254, cy: 162, z: 1.7 }],
  ['有八千位当场下了决心', 'late', 7, { joy: 1, point: 0.4, cx: 120, cy: 100, z: 1.15 }],
  ['他的腿酸了', 'late', 6, { tired: 1, cx: 54, cy: 194, z: 2.2 }],
  ['想找个地方坐', 'late', 6, { look: 1, cx: 36, cy: 160, z: 1.7 }],
  ['屋里一张椅子也没有', 'late', 7, { look: 0, cx: 190, cy: 130, z: 0.78 }],
]);

const EXTRA = { gamblerA: { skin: '#9a623f', hair: '#1d1722', top: '#7a3f4a', cloth: '#8a6a4a', shade: '#6c5238', sash: '#e0a040', edge: '#f0b451', turban: '#d9713f' } };
const sets = (K) => {
  const { g } = K, S = vimalaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, lens, person, cam, u1, curve, shape, flat, buddha, bodhi, mango, bowl } = S;
  const lamp = (x, y, now) => { limb([[x, y - 16], [x, y - 4]], '#8a5a34', 2); S.oil(x, y + 6, 1, now, 1); };
  /** 很小的一个走路的比丘，城外全景用 */
  const tiny = (x, y, k, i, now) => { const b = Math.abs(Math.sin(now * 5 + i * 1.7)) * 1.4 * k; box(x - 4 * k, y - 22 * k - b, 8 * k, 22 * k, ['#d98a35', '#b8652f', '#e0a838', '#cf9a5c'][i % 4], 3 * k); oval(x, y - 26 * k - b, 3.6 * k, 4 * k, ['#a56b45', '#8f5b3b', '#b57c55'][i % 3]); };
  const bubble = (x, y, f = 1) => { oval(x - 20 * f, y + 30, 3, 3, '#fffaf0'); oval(x - 14 * f, y + 23, 5, 5, '#fffaf0'); for (const [u, v, a, b] of [[0, 0, 25, 17], [-15, 4, 13, 11], [16, 4, 13, 11]]) oval(x + u, y + v, a, b, '#fffaf0'); };
  /** 跟着文殊来的人：[谁, 站在哪, 多大]；舍利弗在后排 42 */
  const TEAM = [['kashyapa', 134, 1], ['mulian', 100, 1], ['subhuti', -18, 1], ['shakra', -58, 1], ['brahma', -98, 1], ['purna', -136, 1]];
  const lights = (now, joy = 0) => {
    [['rose', -112, 120], ['white', -70, 104], ['green', -28, 122], ['violet', 14, 102], ['jagat', 392, 124], ['white', 430, 106], ['rose', 470, 122]].forEach(([c, x, y]) => bodhi(x, y, now, { c, r: 7 }));
    S.devas(130, 60, 0.75, now, 9, 52);
    if (joy > 0.02) for (let n = 0; n < 9; n++) { const x = 130 + (n - 4) * 52, y = 60 + Math.abs(n - 4) * 7; glow(x, y, 34 + 14 * Math.sin(now * 2 + n), 0.9 * joy, '255,226,150'); oval(x, y, 4 + 2 * joy, 6 + 2 * joy, `rgba(255,250,226,${joy})`); }
  };
  /** 空屋子里：病床在右，文殊的光在中间，一屋子的人站在左边 */
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now), away = 1 - (p.enter ?? 1); S.room(v, now, { empty: 1, bed: 0 });
    lens(v, 1, () => {
      box(-244, 84, 70, 146, '#c4633f', 3); box(-236, 92, 54, 138, '#dff0dc'); glow(-209, 170, 90, 0.7, '255,250,220'); // 门口，外面的光
      const mv = away > 0.02 && away < 0.98 ? now * 6 : null;
      lights(now, p.joy);
      for (let n = 0; n < 5; n++) person(['bhikkhu', 'bhikkhu2', 'bhikkhu3'][n % 3], [-116, -77, -38, 82, 118][n] - away * 330, 224, { k: 0.86, step: mv === null ? null : mv + n, breath: Math.sin(now + n) * 0.5 });
      S.sickbed(ROOM.bed, 230, 1, now, { up: p.up, point: p.point, nod: p.nod * 0.5 + 0.04 * Math.sin(now * 1.7) * p.point });
      for (const [w, x, k] of TEAM) person(w, x - away * 330, 238, { k, step: mv === null ? null : mv + x, nod: 0.03 * Math.sin(now * 0.9 + x) + 0.06, breath: Math.sin(now * 1.1 + x) * 0.6 });
      const t = p.tired, w = Math.sin(now * 2.2) * t, h = p.hands;
      person('shariputra', 42 - away * 330 + w * 1.6, 240, { face: p.look > 0.5 ? -1 : 1, step: mv, lean: 0.34 * t, nod: 0.05 + 0.34 * h + 0.24 * t, h1: h > 0.5 ? [23, -58 + Math.sin(now * 1.5)] : t > 0.5 ? [13, -26 + w * 3] : undefined, h2: h > 0.5 ? [15, -52] : undefined, breath: Math.sin(now * 1.2) * 0.6 });
      const mx = p.man - away * 330; bodhi(mx, 156, now, { c: 'manjushri', r: 13 }); if (p.hush > 0) glow(300, 160, 60, 0.3 * p.hush);
    });
  };
  const own = {
    grove({ now, p }) {
      const v = cam(p, now), up = p.rise; S.amra(v, now, { folk: 0, bright: 1 + 0.25 * cl(p.call) });
      lens(v, 1, () => {
        S.sangha(-300, 60, 224, 9, 0.62, { rows: 2, bow: 1 - up });
        const sit = 1 - up, one = (w, x, y, o = {}) => person(w, x, y, { sit, seat: 11, legs: sit > 0.5 ? 'cross' : 'front', nod: lerp(0.5, 0, up), breath: Math.sin(now + x) * 0.5, ...o });
        for (const x of [30, 78, 128, 176]) if (sit > 0.5) oval(x, 241, 27, 5, '#c9b862');
        one('subhuti', 30, 240); one('kashyapa', 78, 240); one('mulian', 176, 240); one('shariputra', 128, 242, { nod: lerp(0.5, -0.12, Math.max(p.lift, up)) });
        ['rose', 'white', 'green', 'violet'].forEach((c, n) => bodhi(392 + n * 34, 190 - (n % 2) * 16 - up * 26, now, { c, r: 6.6 }));
        const q = cl(p.call), f = cl(p.call - 1) * 2; bodhi(lerp(244, 232, f), lerp(196, 164, q), now, { c: 'manjushri', r: 9 + 4 * q });
        if (q > 0.02 && p.call < 1.1) for (let n = 0; n < 7; n++) { const u = u1(now * 0.35 + n / 7); oval(lerp(284, 250, u), lerp(150, 166, u) - Math.sin(u * Math.PI) * 6, 1.8, 1.8, `rgba(255,240,190,${q * Math.sin(Math.PI * u)})`); }
        if (up > 0.02) S.devas(150, 70, up, now, 9, 48);
      });
    },
    /** 一条长队走进城门 */
    road({ now, p }) {
      const v = cam(p, now); S.vaishali(v, now, { folk: 0 });
      lens(v, 1, () => { S.devas(90, 96, 0.9, now, 9, 44); for (let n = 0; n < 26; n++) { const x = p.x - 26 - n * 15; if (x < 192) tiny(x, 250 + (n % 3) * 5, 0.9, n, now); } ['white', 'rose', 'green', 'violet', 'jagat', 'white', 'rose'].forEach((c, n) => bodhi(p.x - 40 - n * 42, 206 - (n % 2) * 12, now, { c, r: 6, seat: 0 })); bodhi(p.x, 222, now, { c: 'manjushri', r: 10 }); S.crowd(222, 330, 252, 6, 0.6, now, { cheer: 1, rows: 1 }); });
    },
    /** 走在街上，文殊在前，舍利弗在最后 */
    walk({ now, p }) {
      const v = cam(p, now); S.market(v, now, { shift: now * 24, stalls: 0 });
      lens(v, 1, () => { S.devas(200, 82, 0.8, now, 8, 50); ['white', 'green', 'rose', 'violet'].forEach((c, n) => bodhi(330 + n * 32, 140 + (n % 2) * 14, now, { c, r: 7 })); bodhi(462, 164, now, { c: 'manjushri', r: 13 }); [['mulian', 344], ['kashyapa', 296], ['subhuti', 250], ['purna', 206], ['shariputra', 134]].forEach(([w, x], n) => person(w, x, 240, { step: now * 5 + n * 1.3, nod: 0.02, lean: w === 'shariputra' ? 0.06 : 0.03 })); });
    },
    /** 街边：摊主拿着芒果看呆了，墙头一排孩子 */
    watch({ now, p }) {
      const v = cam(p, now); S.market(v, now, { shift: 60, stalls: 0 });
      lens(v, 1, () => {
        box(226, 150, 210, 76, '#e9cfa2'); box(222, 144, 218, 9, '#c4633f'); [250, 284, 322, 360].forEach((x, n) => person(n % 2 ? 'child' : 'child', x, 144, { k: 0.6, face: -1, sit: 1, seat: 2, legs: 'front', h1: n === 1 ? [22, -58 - Math.sin(now * 6) * 5] : [18, -14], nod: 0.06 * Math.sin(now * 2 + n) }));
        for (let n = 0; n < 7; n++) { const x = u1((now * 24 + n * 74) / 518) * 518 - 90; person(['shariputra', 'bhikkhu', 'mulian', 'bhikkhu2', 'kashyapa', 'bhikkhu3', 'subhuti'][n], x, 232, { k: 0.86, step: now * 5 + n }); }
        for (let n = 0; n < 4; n++) bodhi(u1((now * 24 + n * 130 + 40) / 518) * 518 - 90, 112 - (n % 2) * 12, now, { c: ['manjushri', 'white', 'rose', 'green'][n], r: n ? 7 : 11 });
        S.stall(150, 250, 1, 0); person('farmer', 106, 252, { h1: [25, -58], h2: [20, -44], nod: -0.06 }); oval(132, 191, 5, 7, '#f0b03c', 0.3);
        person('woman', 216, 254, { face: -1, nod: -0.05, h1: [30, -50], h2: [14, -44] }); for (let n = 0; n < 3; n++) oval(186, 203 - n * 2.6, 4.6, 2, '#f0c25c');
      });
    },
    /** 屋里的东西一样一样不见，看门的人也不见 */
    vanish({ now, p }) {
      const v = cam(p, now), e = p.e; S.room(v, now, { empty: 1, bed: 0 });
      lens(v, 1, () => {
        const gone = (n, f, x, y) => { const q = cl(e * 7 - n); if (q < 1) put(x, y, 1 - q, () => { g.translate(-x, -y); f(); }); if (q > 0.02 && q < 0.98) for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU; oval(x + Math.cos(t) * 40 * q, y - 22 + Math.sin(t) * 24 * q, 2.6 * (1 - q), 2.6 * (1 - q), '#fff3c4'); } };
        gone(0, () => { box(114, 200, 44, 6, '#a8693c', 2); limb([[120, 206], [116, 236]], '#8a5a34', 4); limb([[152, 206], [156, 236]], '#8a5a34', 4); oval(130, 190, 9, 10, '#3a979c'); oval(147, 197, 9, 4, '#d8a045'); }, 136, 224);
        gone(1, () => { oval(90, 246, 40, 7, '#7a5aa0'); oval(90, 245, 30, 4.6, '#f0d9a0'); }, 90, 246);
        gone(2, () => S.couch(424, 232, 0.86, '#7fb7a8', '#2f7f8f'), 424, 220); gone(3, () => S.couch(-20, 232, 0.86), -20, 220);
        gone(4, () => S.throne(176, 234, 0.6), 176, 220); gone(5, () => S.couch(-140, 232, 0.8, '#e0a040', '#a8693c'), -140, 220);
        gone(6, () => person('porter', 52, 240, { h1: [12, -78], breath: Math.sin(now) * 0.5 }), 52, 200);
        S.sickbed(ROOM.bed, 230, 1, now, { up: 0.1, nod: 0.04 });
      });
    },
    /** 看病的长队，他排在最后一个 */
    line({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [120, 26, 16] });
      lens(v, 1, () => { poly([[-900, 236], [1900, 236], [1900, 290], [-900, 290]], '#e6cfa0'); S.leafhut(20, 238, 1.2); person('asita', 72, 242, { h1: [30, -50], h2: [22, -46], nod: 0.1 }); for (let n = 0; n < 62; n++) S.mini(196 + n * 13 + RN[n] * 5, 234 + (n % 3) * 3, 0.92, n * 3); [['child', 108, 0.66], ['woman', 146, 1], ['farmer', 186, 1], ['oldman', 420, 1], ['man', 560, 1], ['poorwoman', 700, 1], ['minister', 830, 1], ['lady', 880, 1], ['smith', 926, 1], ['oldman', 968, 1]].forEach(([w, x, k], n) => person(w, x, 246, { k, face: -1, nod: 0.1 + 0.05 * Math.sin(now + n), lean: 0.04, breath: Math.sin(now + n) * 0.7 })); person('vimala', 1030, 248, { face: -1, h1: [22, -52], breath: Math.sin(now) * 0.6 }); limb([[1008, 194], [1006, 248]], '#8a5a34', 3); });
    },
    /** 商人的独子病了一夜；天亮了，他坐起来喊饿 */
    home({ now, p }) {
      const v = cam(p, now), w = p.well; S.room(v, now, { time: 'night', empty: 1, bed: 0, lamp: 0 }); if (w > 0.01) fade(w, () => S.room(v, now, { empty: 1, bed: 0 }));
      lens(v, 1, () => {
        S.lampstand(330, 232, 0.95, now, 1 - w * 0.7); S.couch(200, 236, 1.05); if (w < 0.55) { S.sleeper('child', 200, 199, 0.95, now); glow(176, 184, 40, 0.35, '255,140,110'); } else person('child', 196, 200, { k: 0.72, sit: 1, seat: 6, legs: 'cross', h1: [24, -34 - Math.sin(now * 4) * 3], h2: [20, -26], nod: 0.05 });
        person('merchant', 112, 242, { sit: 1, seat: 16, lean: lerp(0.3, 0.05, w), nod: lerp(0.4, 0, w), h1: w > 0.5 ? [15, -34] : [26, -52], h2: w > 0.5 ? [11, -31] : [22, -50] }); const j = Math.sin(now * 9) * 0.7;
        person('lady', 262, 244, { face: -1, lean: lerp(0.24, 0.14, w), nod: 0.22, h1: w > 0.5 ? [38, -52 + j] : [40, -46], h2: w > 0.5 ? [32, -50 + j] : [14, -42] }); if (w > 0.5) bowl(226, 194 + j, 0.62, 1);
        box(134, 244, 34, 5, '#a8693c', 2); bowl(144, 245, 0.62, 1); bowl(160, 245, 0.5, 1);
      });
    },
    /** 一问一答像抛球；一排人的头跟着转 */
    toss({ now, p }) {
      const v = cam(p, now), u = u1(now * 0.42) * 2, back = u > 1, q = back ? 2 - u : u, x = lerp(70, 296, q), y = lerp(150, 150, q) - Math.sin(q * Math.PI) * 74, f = back ? (q > 0.5 ? 1 : -1) : q > 0.5 ? 1 : -1; S.room(v, now, { empty: 1, bed: 0 });
      lens(v, 1, () => { S.devas(190, 40, 0.7, now, 9, 46); [['mulian', 118], ['subhuti', 152], ['purna', 222]].forEach(([w, a]) => person(w, a, 226, { k: 0.86, face: f, nod: -0.12 })); S.sickbed(300, 230, 1, now, { up: 0.6, point: back && q > 0.7 ? 1 : 0.4 }); bodhi(62, 158, now, { c: 'manjushri', r: 13 + (q < 0.15 ? 2 : 0) }); person('shariputra', 184, 242, { face: f, nod: -0.16, lean: 0.03 }); for (let n = 1; n < 6; n++) { const qq = cl(q + (back ? 1 : -1) * n * 0.035); oval(lerp(70, 296, qq), 150 - Math.sin(qq * Math.PI) * 74, 5 - n * 0.7, 5 - n * 0.7, `rgba(255,236,160,${0.5 - n * 0.08})`); } glow(x, y, 26, 0.8); oval(x, y, 6.4, 6.4, '#fff6d8'); });
    },
    /** 街上每个人心里各有各的事 */
    minds({ now, p }) {
      const v = cam(p, now); S.market(v, now, { shift: 100, stalls: 0 });
      lens(v, 1, () => { [['merchant', 70, 1, 0], ['woman', 142, 1, 1], ['child', 208, 1, 2], ['oldman', 268, -1, 3], ['licchavi2', 340, 1, 4]].forEach(([w, x, f, i]) => { const k = w === 'child' ? 0.68 : 1, by = (w === 'child' ? 144 : 104) + Math.sin(now * 1.2 + i) * 2, bx = x + 24 * f; person(w, x, 242, { k, face: f, nod: 0.05, breath: Math.sin(now + i) * 0.5, step: i === 4 ? null : null }); bubble(bx, by, f);
        if (i === 0) for (let n = 0; n < 5; n++) oval(bx - 8 + (n % 3) * 8, by + 5 - Math.floor(n / 3) * 5, 5, 2.4, n % 2 ? '#d8a045' : '#f0c25c'); else if (i === 1) S.baby(bx, by + 6, 0.62, now); else if (i === 2) { oval(bx, by + 1, 6, 8.4, '#f0b03c', 0.3); limb([[bx - 2, by - 7], [bx - 4, by - 11]], '#5d9a52', 2); } else if (i === 3) { limb([[bx - 14, by + 8], [bx + 14, by + 8]], '#a8693c', 3); poly([[bx - 9, by + 7], [bx - 9, by - 3], [bx, by - 11], [bx + 9, by - 3], [bx + 9, by + 7]], '#c98a4e'); } else S.lotus(bx, by + 9, 0.8); }); });
    },
    /** 他说的侍者：魔王端水，外道老师打扇 */
    serve({ now, p }) {
      const v = cam(p, now); S.room(v, now, { empty: 1, bed: 0, time: 'dusk', lamp: 0 });
      lens(v, 1, () => { glow(290, 160, 120, 0.5); S.sickbed(ROOM.bed, 230, 1, now, { up: 0.3, point: 0 }); person('mara', 164, 240, { lean: 0.34, nod: 0.2, h1: [38, -50], h2: [30, -48] }); bowl(203, 192, 0.8, 1); person('maradaughter', 116, 240, { lean: 0.16, nod: 0.16, h1: [28, -50], h2: [22, -46] }); box(134, 186, 26, 4, '#d8a045', 2); for (let n = 0; n < 3; n++) oval(140 + n * 7, 182, 4, 4, '#e8873c'); person('ascetic', 66, 240, { lean: 0.12, nod: 0.12, h1: [26, -56], h2: [20, -50] }); shape('#7fa0a8', () => { g.moveTo(80, 184); g.lineTo(108, 180); g.lineTo(108, 170); g.lineTo(80, 174); });
        const f = Math.sin(now * 3) * 0.3; person('ascetic2', 378, 240, { face: -1, h1: [28, -74 + f * 12], h2: [22, -60] }); put(350, 166 + f * 12, 1, () => { limb([[0, 0], [-6, -22]], '#8a5a34', 3); oval(-10, -36, 17, 20, '#6fae6a'); limb([[-6, -22], [-13, -52]], '#4f8f5a', 2); }, f); });
    },
    /** 土、水、火、风：四只碗 */
    four({ now, p }) {
      const v = cam(p, now), hot = Math.floor(u1(now * 0.12) * 4); S.room(v, now, { empty: 1, bed: 0, time: 'dusk', lamp: 0 });
      lens(v, 1, () => { box(66, 214, 274, 10, '#a8693c', 3); for (const x of [84, 322]) limb([[x, 222], [x, 250]], '#8a5a34', 7); [108, 172, 236, 300].forEach((x, n) => { glow(x, 186, 48, n === hot ? 0.85 : 0.2); if (n === 1) bowl(x, 214, 1.5, 1); else bowl(x, 214, 1.5, 0);
        if (n === 0) { oval(x, 197, 17, 8, '#7a4a2a'); limb([[x, 192], [x, 172]], '#4f8f5a', 2.6); oval(x + 6, 172, 7, 3.4, '#6fae6a', -0.5); oval(x - 6, 177, 7, 3.4, '#6fae6a', 0.5); } else if (n === 1) { oval(x, 197.5, 18, 4.4, '#7cc4d8'); for (let q = 0; q < 2; q++) { const u = u1(now * 0.5 + q / 2); g.beginPath(); g.ellipse(x, 197.5, 3 + u * 14, 0.8 + u * 3.2, 0, 0, TAU); g.strokeStyle = `rgba(255,255,255,${0.8 * (1 - u)})`; g.lineWidth = 1.2; g.stroke(); } } else if (n === 2) S.blaze(x, 199, 24, 34, now); else { for (let q = 0; q < 3; q++) curve(`rgba(244,250,255,${0.95 - q * 0.15})`, 2.6, () => { const w = Math.sin(now * 1.8 + q) * 3, y = 198 - q * 11; g.moveTo(x - 18, y); g.bezierCurveTo(x - 6, y - 7 + w, x + 4, y + 5 + w, x + 15, y - 3); g.arc(x + 14, y - 8, 5, 1.4, -1.9, true); }); put(x - 4 + Math.sin(now * 1.7) * 12, 158 + Math.cos(now * 1.3) * 4, 1, () => oval(0, 0, 6, 2.6, '#6fae6a'), Math.sin(now * 1.7)); } }); });
    },
    /** 发烧的人把水推给旁边咳嗽的人 */
    ward({ now, p }) {
      const v = cam(p, now), q = p.push; S.room(v, now, { empty: 1, bed: 0, time: 'night', lamp: 0 });
      lens(v, 1, () => { S.lampstand(350, 232, 0.9, now, 1); for (const [x, c] of [[128, '#7fa0a8'], [276, '#a8788a']]) { box(x - 60, 238, 120, 9, c, 4); box(x - 60, 236, 120, 4, '#f0d9a0', 2); } person('man', 120, 238, { sit: 1, seat: 9, legs: 'cross', lean: lerp(0.12, 0.72, q), nod: 0.24, h1: [lerp(28, 58, q), lerp(-14, -6, q)], h2: [20, -9] }); glow(134, 186, 36, 0.4, '255,140,110'); const c = Math.max(0, Math.sin(now * 5)) * (Math.sin(now * 0.9) > 0 ? 1 : 0); person('oldman', 292, 238, { face: -1, sit: 1, seat: 9, legs: 'cross', lean: 0.34 + c * 0.14, nod: 0.3 + c * 0.1, h1: [q > 0.8 ? 32 : 17, q > 0.8 ? -14 : -44], h2: [12, -14] }); bowl(lerp(156, 240, q), 242, 0.95, 1); });
    },
    /** 他好了以后，端着药一张席子一张席子地看过去 */
    healer({ now, p, B }) {
      const v = cam(p, now), mv = Math.abs(B.p.x - p.x) > 2; S.room(v, now, { empty: 1, bed: 0 });
      lens(v, 1, () => { [['woman2', 104], ['poorman', 196], ['farmer', 330], ['child', 414]].forEach(([w, x], n) => { box(x - 44, 234, 88, 8, ['#7fa0a8', '#a8788a', '#8fae8a', '#d9b070'][n], 4); person(w, x, 236, { k: w === 'child' ? 0.68 : 0.95, face: p.x > x ? 1 : -1, sit: 1, seat: 9, legs: 'cross', nod: p.x > x ? -0.04 : 0.34, breath: Math.sin(now + n) * 0.6 }); }); person('man', p.x, 250, { step: mv ? now * 5 : null, lean: mv ? 0.04 : 0.2, nod: 0.1, h1: [32, -46], h2: [26, -44] }); bowl(p.x + 32, 206, 0.9, 1); glow(p.x + 32, 190, 40, 0.7); });
    },
    /** 提着灯一间一间找，每一间都空着 */
    doors({ now, p, B }) {
      const v = cam(p, now), x = p.x, mv = Math.abs(B.p.x - x) > 2; box(-1600, -900, 3600, 2200, '#2a2148');
      lens(v, 1, () => { flat(232, '#3d2f56'); for (let n = -6; n < 16; n++) { const ax = 40 + n * 112, near = cl(1 - Math.abs(x + 26 - ax) / 105); S.arch(ax, 232, 45, 156, '#4a3a66'); S.arch(ax, 232, 37, 144, near > 0.04 ? `rgb(${Math.round(lerp(26, 240, near))},${Math.round(lerp(20, 196, near))},${Math.round(lerp(50, 128, near))})` : '#1a1432'); if (near > 0.04) { limb([[ax - 31, 214], [ax + 31, 214]], `rgba(150,96,60,${near})`, 2); box(ax - 30, 215, 60, 17, `rgba(176,120,76,${near})`); } box(ax + 49, 40, 14, 194, '#5a4a7c'); box(ax + 45, 222, 22, 11, '#6a5a90', 2); } glow(x + 27, 178, 120, 0.7); person('vimala', x, 246, { step: mv ? now * 5 : null, h1: [27, -60], nod: 0.06 }); lamp(x + 27, 196, now); });
    },
    /** 罐子里抓满果子的手，拿不出来 */
    jar({ now, p }) {
      const v = cam(p, now), h = p.help, out = ramp(h, 0.45, 1), t = Math.max(0, Math.sin(now * 2.6)) * 4 * (1 - cl(h * 3)); S.wild(v, now, { time: 'day', sun: [330, 30, 16] });
      lens(v, 1, () => { put(226 - t, 244, 1.5, () => { shape('#b8652f', () => { g.moveTo(-14, -52); g.quadraticCurveTo(-13, -45, -26, -36); g.quadraticCurveTo(-37, -14, -16, 0); g.lineTo(16, 0); g.quadraticCurveTo(37, -14, 26, -36); g.quadraticCurveTo(13, -45, 14, -52); }); oval(0, -20, 21, 15, '#5a2c1c'); for (let n = 0; n < 9; n++) oval(-14 + (n % 5) * 7, -9 - Math.floor(n / 5) * 5, 4, 3.6, n % 2 ? '#d8a045' : '#c98a4e'); limb([[-15, -52], [15, -52]], '#e0b060', 3.4); });
        person('child', 152 - t, 246, { k: 1.12, lean: 0.3 - t * 0.05, nod: 0.12, h2: [40, -58], h1: [lerp(46, 36, out), lerp(-86, -70, out)] }); const fy = lerp(212, 140, out), fx = lerp(225 - t, 212, out); limb([[170 - t, 176], [lerp(204 - t, 192, out), lerp(150, 168, out)], [lerp(222 - t, 204, out), lerp(168, 156, out)], [fx, fy - lerp(6, -4, out)]], '#a87048', 8); oval(fx, fy, lerp(9.4, 5.4, cl(h * 2.4)), lerp(8.4, 6, cl(h * 2.4)), '#a87048'); for (const [a, b] of [[-7, 5], [0, 8], [7, 5]]) oval(225 - t + a, Math.min(236, 212 + b + 16 * cl(h * 2.4)), 4.6, 4.2, '#f0c25c');
        if (h > 0.02) person('woman', 312, 246, { face: -1, lean: 0.2, nod: 0.2, h1: [42, -58], h2: [34, -40] }); limb([[204 - t, 166], [248 - t, 166]], '#e0b060', 5); });
    },
    /** 林子里两个被绑着的人；一个先挣开，再去解另一个 */
    ropes({ s, now, p, B }) {
      const v = cam(p, now), f = B.p.free > 0.5 ? s : 0, a = ramp(f, 0.4, 2), w = ramp(f, 2.2, 4), b = ramp(f, 4.4, 6); S.forest(v, now, { deep: 0.3 });
      const rope = (x, q, hang = 1) => { if (q < 0.98) fade(1 - q, () => { for (let n = 0; n < 4; n++) { const y = 172 + n * 12 + q * (54 - n * 6); limb([[x - 15 - q * 6, y + 3], [x + 15 + q * 6, y - 2]], '#e0c088', 4); limb([[x - 14 - q * 6, y + 4.4], [x + 14 + q * 6, y - 0.4]], '#a8834e', 1.2); } }); if (q > 0.6 && hang) for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + n * 5 - 5, 243 + n, 14, 4, 0, 0, TAU); g.strokeStyle = '#d8b070'; g.lineWidth = 3; g.stroke(); } };
      const trunk = (x) => shape('#7a5640', () => { g.moveTo(x - 20, 238); g.quadraticCurveTo(x - 11, 190, x - 12, -80); g.lineTo(x + 13, -80); g.quadraticCurveTo(x + 12, 190, x + 24, 238); });
      lens(v, 1, () => { trunk(122); trunk(292); for (const x of [122, 292]) for (const [u, y, r] of [[-30, 22, 40], [26, 16, 44], [0, -10, 46]]) oval(x + u, y, r * 1.2, r, '#5d9a68'); const x = lerp(128, 252, w), tug = Math.sin(now * 8) * 1.6 * (1 - a);
        person('licchavi3', 290, 242, { face: -1, nod: lerp(0.28, 0, b), h1: b > 0.5 ? [22, -56] : [2, -46], h2: b > 0.5 ? [18, -52] : [-4, -46] }); rope(290, b);
        person('man', x + tug, 242, { lean: a < 0.5 ? 0.12 + tug * 0.03 : w > 0.95 && b < 1 ? 0.14 : 0, step: w > 0.02 && w < 0.98 ? now * 7 : null, nod: a < 0.5 ? -0.05 : 0.04, h1: a < 0.5 ? [2, -46] : w > 0.95 ? [32, -52 + Math.sin(now * 7) * 3 * (1 - b)] : undefined, h2: a < 0.5 ? [-4, -46] : w > 0.95 ? [28, -44] : undefined }); rope(w > 0.02 ? 128 : x, a); });
    },
    /** 河：岸上看得清的、水里着急的，和真走得过去的 */
    ford({ s, now, p, B }) {
      const v = cam(p, now), on = B.p.go > 0.5 ? s : 0, t1 = ramp(on, 0.3, 3), t2 = ramp(on, 3.8, 7.2), x = lerp(lerp(66, 186, t1), 64, t2), dep = (q) => 232 + 34 * Math.sin(Math.PI * cl((q - 84) / 236)) * (q > 84 && q < 320 ? 1 : 0), carry = on > 3.4; S.wild(v, now, { time: 'day', sun: [320, 28, 16] });
      lens(v, 1, () => {
        box(84, 222, 240, 400, '#3f8f9f'); S.rock(214, 258, 1.5); if (!carry) person('oldman', 214, 226, { k: 0.84, face: -1, sit: 1, seat: 6, legs: 'front', h1: [18, -66 - Math.sin(now * 5) * 6], h2: [12, -20], nod: 0.1 });
        const bob = Math.sin(now * 2) * 3; person('licchavi', 286, 292 + bob, { face: -1, lean: 0.1, h1: [22, -92 + Math.sin(now * 7) * 7], h2: [-12, -90 - Math.sin(now * 7) * 7] });
        if (on > 0.2) { person('farmer', x, dep(x) + 4, { face: carry ? -1 : 1, step: (t1 > 0.02 && t1 < 0.98) || (t2 > 0.02 && t2 < 0.98) ? now * 5 : null, lean: carry ? 0.22 : 0.06, h1: carry ? [10, -58] : [28, -58], h2: carry ? [-6, -44] : undefined }); if (carry) person('oldman', x + 13, dep(x) - 40, { k: 0.8, face: -1, sit: 1, seat: 4, lean: 0.24, h1: [24, -34], h2: [20, -32] }); }
        poly([[84, 240], [324, 240], [324, 700], [84, 700]], '#4fa3b2'); for (let n = 0; n < 22; n++) { const wx = 90 + u1(RN[n] + now * 0.06) * 214, wy = 244 + RN[n + 20] * 60; limb([[wx, wy], [wx + 14, wy - 1]], '#c9ecec', 1.6); } limb([[84, 240], [324, 240]], '#d3ecdc', 2.4);
        shape('#8fb274', () => { g.moveTo(-900, 230); g.lineTo(80, 230); g.quadraticCurveTo(92, 250, 86, 300); g.lineTo(60, 700); g.lineTo(-900, 700); }); shape('#8fb274', () => { g.moveTo(1400, 230); g.lineTo(328, 230); g.quadraticCurveTo(316, 250, 322, 300); g.lineTo(350, 700); g.lineTo(1400, 700); });
        person('brahmin', 6, 238, { h1: [13, -40], h2: [11, -40], nod: 0.08 }); if (on > 0.2 && (x < 82)) { person('farmer', x, 238, { face: carry ? -1 : 1, step: t1 > 0.02 && t1 < 0.98 ? now * 5 : null, lean: carry ? 0.22 : 0.06, h1: carry ? [10, -58] : [28, -58] }); if (carry) person('oldman', x + 13, 194, { k: 0.8, face: -1, sit: 1, seat: 4, lean: 0.24, h1: [24, -34], h2: [20, -32] }); }
      });
    },
    /** 菩萨的光走过吵架的街 */
    roam({ now, p }) {
      const v = cam(p, now), x = p.x; S.market(v, now, { time: 'dusk', shift: 150, stalls: 0 });
      lens(v, 1, () => { const j = Math.sin(now * 6) * 4, near = (q) => cl(1 - Math.abs(x - q) / 90); person('gamblerA', 92, 238, { lean: lerp(0.2, 0, near(110)), h1: [lerp(32, 14, near(110)), lerp(-70 + j, -42, near(110))] }); person('merchant', 156, 238, { face: -1, lean: lerp(0.18, 0, near(130)), h1: [lerp(30, 14, near(130)), lerp(-66 - j, -42, near(130))] }); person('poorman', 236, 246, { sit: 1, seat: 12, nod: lerp(0.6, 0, near(230)), h1: [20, -30] }); person('lady3', 306, 238, { face: -1, nod: lerp(0.5, 0.05, near(290)), h1: [9, -76], h2: [14, -40] }); person('licchavi4', 392, 238, { face: -1, h1: [30, -58] }); glow(x, 156, 110, 0.55, '184,232,196'); bodhi(x, 158, now, { c: 'green', r: 12 }); });
    },
    /** 走到安静的门口，又转身回村子 */
    gate({ s, now, p }) {
      const v = cam(p, now), a = ramp(s, 0.2, 2.6), b = ramp(s, 3.8, 8), x = lerp(lerp(214, 284, a), 60, b); S.wild(v, now, { time: 'night', sun: [60, 30, 14] });
      lens(v, 1, () => { glow(330, 150, 190, 0.8, '255,240,190'); S.arch(330, 236, 58, 186, '#f0c25c'); S.arch(330, 236, 47, 170, '#fff8e0'); poly([[288, 236], [372, 236], [420, 300], [220, 300]], 'rgba(255,240,190,.3)'); for (const [hx, k] of [[-70, 1.3], [16, 1.1], [94, 0.9]]) S.hut(hx, 238, k, 1); S.mini(52, 246, 0.9, 1); S.mini(66, 248, 0.9, 5); S.mini(-22, 247, 0.9, 3); bodhi(x, 192, now, { c: 'green', r: 11 }); });
    },
  };
  for (const k of ['arrive', 'hall', 'late']) own[k] = hall;
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
