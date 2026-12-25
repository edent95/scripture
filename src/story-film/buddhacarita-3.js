// 《佛所行赞》第 3 章，「讲成故事」：王子三次出门，看见老、病、死；前两次车子掉了头，第三次没有。
// 王子不画样子，只画车上的一团光，受了震动就抖、就暗。人物、金车、大路、林苑都在 buddhacarita-stage.js；ride（金车走在大路上）反复回来。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  roof: { cx: 200, cy: 150, z: 1.05, lx: 210, low: 0 },
  dream: { cx: 200, cy: 150, z: 1 },
  hall: { cx: 200, cy: 150, z: 1.05, order: 0 },
  clear: { cx: 200, cy: 150, z: 1.05, lead: 0, deck: 0 },
  bye: { cx: 200, cy: 150, z: 1.1, near: 0, go: 0 },
  wait: { cx: 200, cy: 150, z: 1, roll: 0 },
  // 大路：roll 车走了多远；ox 老人在哪；look 车夫转过头、tell 抬手讲；light 光多亮；shake 抖；back 1 掉了头；who 对面来的是 1 老人 2 病人 3 抬着的人；hush 四周暗下去
  ride: { cx: 200, cy: 150, z: 0.9, roll: 0, ox: 520, look: 0, tell: 0, light: 1, shake: 0, back: 0, who: 0, hush: 0, second: 0 },
  windows: { cx: 200, cy: 150, z: 1, pass: -160 },
  gods: { cx: 200, cy: 130, z: 1, make: 0 },
  life: { cx: 60, cy: 160, z: 1.3, t: 0 },
  empty: { cx: 200, cy: 150, z: 1, hush: 0 },
  water: { cx: 200, cy: 150, z: 1.1 },
  scold: { cx: 200, cy: 150, z: 1.1, angry: 0, alone: 0 },
  grove: { cx: 200, cy: 150, z: 1, x: -330, light: 1, turn: 0 },
};
export const BEATS = chain(START, [
  ['楼上的女人们唱了一支新歌', 'roof', 6, { cx: 190, cy: 160, z: 1.35 }],
  ['像一头被关在屋里的大象', 'dream', 7, { cx: 214, cy: 156, z: 1.15 }],
  ['国王答应了', 'hall', 6, { order: 1, cx: 186, cy: 154, z: 1.3 }],
  ['王子心地柔嫩', 'hall', 6, { order: 0.4, cx: 100, cy: 144, z: 2.2 }],
  ['都被好言好语地请走了', 'clear', 9, { lead: 1, deck: 1, cx: 200, cy: 152, z: 1.12 }],
  ['国王眼里有泪', 'bye', 7, { near: 1, cx: 188, cy: 150, z: 1.8 }],
  ['心里却没有放他走', 'bye', 6, { go: 1, cx: 214, cy: 152, z: 1.45 }],
  ['四匹马拉着一辆金车', 'wait', 6, { cx: 214, cy: 176, z: 1.2 }],
  ['车子慢慢走上大路', 'ride', 8, { roll: 210, cx: 190, cy: 156, z: 1.02 }],
  ['楼上的女人们也听说了', 'windows', 7, { pass: -20, cx: 168, cy: 140, z: 1.25 }],
  ['窗子太小，脸挤着脸', 'windows', 6, { pass: 60, cx: 176, cy: 146, z: 2 }],
  ['做他的妻子真有福气', 'windows', 7, { pass: 240, cx: 236, cy: 172, z: 1.15 }],
  ['王子从来没有见过这么多人', 'ride', 6, { roll: 180, light: 1.2, cx: 150, cy: 150, z: 1.75 }],
  ['天上的神看见这座城', 'gods', 8, { make: 1, cx: 214, cy: 142, z: 1.12 }],
  ['手拄着拐杖，一步一步挪过来', 'ride', 7, { roll: 60, who: 1, ox: 372, cx: 340, cy: 172, z: 1.9 }],
  ['走过来的这个人是谁', 'ride', 6, { cx: 158, cy: 160, z: 1.8 }],
  ['这是一种变故', 'ride', 6, { cx: 236, cy: 156, z: 0.98 }],
  ['他就照实说了', 'ride', 6, { look: 1, tell: 1, cx: 146, cy: 156, z: 2.1 }],
  ['他小时候也吃过奶', 'life', 9, { t: 1, cx: 352, cy: 166, z: 1.35 }],
  ['我也会有这个毛病吗', 'ride', 5, { roll: 60, who: 1, ox: 372, look: 1, tell: 0, light: 0.8, cx: 122, cy: 156, z: 2.7 }],
  ['像牛听见近处打了一声雷', 'ride', 5, { light: 0.55, shake: 1, hush: 0.7, cx: 130, cy: 160, z: 1.7 }],
  ['又看看路边高高兴兴的人群', 'ride', 7, { shake: 0.2, hush: 0.2, look: 0, cx: 226, cy: 152, z: 1.08 }],
  ['把马掉回头吧', 'ride', 7, { back: 1, from: 60, roll: 230, shake: 0, light: 0.6, who: 0, ox: 700, cx: 104, cy: 156, z: 1.12 }],
  ['宫殿还是那座宫殿', 'empty', 7, { hush: 0.3, cx: 206, cy: 146, z: 0.95 }],
  ['楼上照样唱着歌', 'roof', 6, { low: 1, lx: 330, cx: 282, cy: 158, z: 1.6 }],
  ['他又坐上了那辆车', 'ride', 6, { back: 0, roll: 230, who: 0, light: 0.85, cx: 200, cy: 152, z: 1.1 }],
  ['天神变出了一个病人', 'ride', 7, { roll: 250, who: 2, ox: 380, cx: 372, cy: 184, z: 2 }],
  ['王子问：「这个人是谁', 'ride', 5, { cx: 236, cy: 160, z: 1.05 }],
  ['车夫说，这是一种大祸', 'ride', 6, { look: 1, tell: 1, cx: 152, cy: 154, z: 1.9 }],
  ['这毛病人人都有', 'ride', 6, { tell: 0.4, light: 0.6, shake: 0.5, cx: 216, cy: 148, z: 0.84 }],
  ['水波里的月亮也是这样抖的', 'water', 7, { cx: 200, cy: 172, z: 1.45 }],
  ['竟然还笑得出来', 'ride', 6, { roll: 250, who: 2, ox: 380, light: 0.6, hush: 0.45, cx: 180, cy: 146, z: 1.4 }],
  ['车子又掉了头', 'ride', 6, { back: 1, from: 250, roll: 470, who: 0, ox: 760, light: 0.5, hush: 0.3, cx: 84, cy: 152, z: 0.96 }],
  ['国王派人问清了原因', 'scold', 6, { angry: 1, cx: 196, cy: 154, z: 1.35 }],
  ['他又往楼上送去更多的歌', 'roof', 7, { low: 1, lx: 330, cx: 210, cy: 152, z: 1.02 }],
  ['换个口味，也许会好些', 'scold', 6, { alone: 1, cx: 100, cy: 146, z: 2 }],
  ['车夫也换了', 'ride', 7, { second: 1, roll: 240, light: 0.75, who: 0, cx: 196, cy: 152, z: 1.05 }],
  ['前面来了四个人', 'ride', 8, { roll: 260, who: 3, ox: 420, hush: 0.35, cx: 366, cy: 166, z: 1.35 }],
  ['后面跟着的人都在哭', 'ride', 6, { cx: 470, cy: 166, z: 1.5 }],
  ['看得见的，只有王子和车夫', 'ride', 7, { cx: 262, cy: 146, z: 0.78 }],
  ['四个人抬着的这是谁', 'ride', 5, { cx: 144, cy: 156, z: 2.2 }],
  ['可是天神控制了他的心', 'ride', 6, { look: 1, tell: 1, cx: 156, cy: 158, z: 1.7 }],
  ['现在要抛下他了', 'ride', 7, { ox: 396, tell: 0.4, cx: 392, cy: 154, z: 1.9 }],
  ['还是所有众生都会这样结束', 'ride', 6, { light: 0.6, tell: 0, shake: 0.5, cx: 126, cy: 158, z: 2.7 }],
  ['这是所有众生最后的结局', 'ride', 7, { light: 0.45, tell: 0.5, hush: 0.8, cx: 226, cy: 144, z: 0.8 }],
  ['王子靠在车辕上', 'ride', 6, { who: 0, ox: 800, light: 0.36, look: 0, tell: 0, shake: 0, hush: 0.8, cx: 116, cy: 164, z: 2.5 }],
  ['走在这条路上，还这么自在', 'ride', 6, { light: 0.6, hush: 0.4, cx: 188, cy: 150, z: 1.2 }],
  ['把我们的车掉回头吧', 'ride', 5, { look: 1, light: 0.7, cx: 148, cy: 156, z: 2.1 }],
  ['车没有掉头', 'ride', 5, { look: 0, roll: 300, hush: 0.2, cx: 250, cy: 178, z: 1.7 }],
  ['车夫握紧缰绳', 'ride', 7, { roll: 560, hush: 0.1, light: 0.6, cx: 186, cy: 152, z: 1.35 }],
  ['林苑到了，正是歌里唱的样子', 'grove', 7, { x: 20, light: 0.7, cx: 214, cy: 148, z: 0.96 }],
  ['树下站满了美丽的女子', 'grove', 7, { x: 20, turn: 1, cx: 300, cy: 156, z: 1.3 }],
  ['现在他只想回去', 'grove', 7, { x: 20, turn: 1, light: 0.5, cx: 60, cy: 158, z: 2 }],
]);

/** 本章的配角 */
const CAST = {
  helper: { skin: '#94603d', hair: '#241b20', top: '#8a7a5a', edge: '#e8d3a0', cloth: '#cbbf9c', shade: '#a99d7c', sash: '#6a5a40', gown: 0 },
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, tusker, tree, cam, u1, curve, shape, flat, siddhartha, devas, lampstand, curtain, throne, parasol, drum, harp, bier, blossom, mini, dusky, balcony, goldcar, lotus, pond } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const wrap = (x, a, w) => a + (((x - a) % w) + w) % w;
  const harper = (who, x, y, k, now, on, f = 1) => { person(who, x, y, { k, face: f, sit: 1, seat: 12, lean: 0.05, nod: 0.1 + Math.sin(now * 1.2) * 0.05, h1: [25 + Math.sin(now * 5) * 3 * on, -34], h2: [18, -27] }); harp(x + 17 * k * f, y - 18 * k, k * 0.86, f); };
  const dancer = (who, x, y, k, now, o = 0, f = 1) => { const t = now * 1.9 + o, a = Math.sin(t); person(who, x + a * 5, y, { k, face: f, lean: a * 0.12, nod: a * 0.14, h1: [24 + a * 6, -92 - a * 14], h2: [-22 + a * 5, -74 + a * 16], step: t }); };
  /** 路边的人：跟着大路往后退；cheer 高兴 */
  const WHO = ['woman', 'man', 'child', 'merchant', 'woman2', 'farmer', 'lady5', 'man2'];
  const folk = (shift, now, cheer = 1) => { for (let r = 0; r < 2; r++) for (let n = 0; n < 30; n++) { const i = r * 30 + n; mini(wrap(n * 40 + RN[i] * 22 - shift, -420, 1200), 229 + r * 5 - Math.abs(Math.sin(now * 3.4 + i)) * 2 * cheer, 0.92 + r * 0.08, i * 5, cheer * (0.4 + 0.5 * Math.sin(now * 3 + i))); } for (let n = 0; n < 8; n++) { const x = wrap(n * 232 + 136 - shift, -500, 1856), c = WHO[n]; person(c, x, 240, { k: c === 'child' ? 0.56 : 0.8, face: x > 120 ? -1 : 1, h1: n % 3 ? [18, -78 - Math.sin(now * 3 + n) * 6 * cheer] : [18, -56], h2: n % 3 ? [12, -52] : [15, -54], nod: n % 3 ? -0.06 : 0.14 }); } };

  return {
    /** 楼上：唱歌。low 1 时他心不在焉，光在栏杆边 */
    roof({ now, p, B }) {
      const v = cam(p, now), low = B.p.low; S.terrace(v, now, { time: low ? 'dusk' : 'day' });
      lens(v, 1, () => { oval(190, 240, 160, 13, 'rgba(194,65,60,.85)'); if (low) { dancer('lady4', 80, 243, 0.98, now); dancer('lady', 158, 244, 0.98, now, 2, 1); harper('lady5', 6, 238, 0.98, now, 1); person('lady2', 226, 240, { sit: 1, seat: 12, h1: [31, -33 - Math.abs(Math.sin(now * 4)) * 7], h2: [26, -33 - Math.abs(Math.cos(now * 4)) * 7] }); drum(257, 240, 0.92); siddhartha(p.lx, 180, now, { r: 12.5, bright: 0.5 }); }
        else { harper('lady5', 112, 240, 1, now, 1); person('lady3', 70, 240, { sit: 1, seat: 13, h1: [28, -52 - Math.sin(now * 1.3) * 5], h2: [16, -26], nod: -0.14 }); person('lady', 292, 240, { face: -1, sit: 1, seat: 13, h1: [28, -50 - Math.sin(now * 1.3 + 1) * 5], h2: [16, -28], nod: -0.1 }); person('yasodhara', 252, 237, { face: -1, sit: 1, seat: 13, h1: [18, -30] }); box(182, 226, 56, 11, '#e98a7a', 5); siddhartha(p.lx, 186, now, { r: 12.5 }); } });
    },
    /** 屋里关着的大象；窗外是歌里唱的林苑 */
    dream({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 0.7) * 5; S.wash(['#4a3352', '#6d4a5e', '#8a5f60']);
      lens(v, 1, () => { box(-1500, -500, 3400, 736, '#6d4a5e'); for (let r = 0; r < 9; r++) for (let n = -14; n < 22; n++) if ((r + n) % 3 === 0) box(n * 52 + (r % 2) * 26, -90 + r * 36, 40, 4, '#5d3f52', 2);
        g.save(); g.beginPath(); g.rect(222, 62, 130, 116); g.clip(); box(222, 62, 130, 116, '#a3d2d0'); oval(330, 84, 12, 12, '#fff0c4'); box(222, 146, 130, 40, '#9cc48a'); oval(296, 164, 44, 8, '#4fa3ae'); lotus(284, 164, 0.5); lotus(312, 166, 0.5); blossom(248, 154, 0.62, now); blossom(340, 150, 0.56, now, '#f9dc9a', '#e9bf70'); for (let n = 0; n < 3; n++) { const x = 232 + u1(now * 0.06 + n / 3) * 130, y = 92 + n * 9 + Math.sin(now * 2 + n) * 4, w = Math.sin(now * 8 + n) * 3; limb([[x - 6, y - w], [x, y], [x + 6, y - w]], '#3a2a3a', 2); } g.restore();
        curve('#c98a5a', 8, () => g.rect(222, 62, 130, 116)); for (let n = 1; n < 4; n++) limb([[222 + n * 32.5, 62], [222 + n * 32.5, 178]], '#8a5a44', 5); poly([[226, 236], [348, 236], [300, 330], [140, 330]], 'rgba(255,236,190,.16)'); flat(236, '#5a3d4c'); for (let n = 0; n < 16; n++) limb([[-60 + n * 26, 246 + RN[n] * 20], [-44 + n * 26, 243 + RN[n] * 20]], '#c9a75a', 2.6);
        put(126 + t * 0.6, 246, 1.75, () => { const c = '#9a9ca6', d = '#82858f'; for (const [u, q] of [[-18, d], [12, d], [-8, c], [21, c]]) limb([[u, -22], [u, -2]], q, 10); oval(0, -37, 30, 20, c); oval(28, -47, 14, 14, c); oval(19, -46, 8, 12, d); curve(c, 6.4, () => { g.moveTo(39, -44); g.quadraticCurveTo(56, -40, 60, -56 - t * 0.6); }); limb([[36, -38], [49, -39]], '#fbf6ea', 3); oval(32, -51, 1.5, 1.8, '#2a2430'); curve(c, 2.6, () => { g.moveTo(-29, -43); g.quadraticCurveTo(-37, -36, -35, -24 + t); }); });
        limb([[92, 246], [60, 252]], '#c9a26a', 4); box(50, 240, 9, 16, '#8a5a44', 2); });
    },
    /** 国王下命令 */
    hall({ now, p }) {
      const v = cam(p, now); S.palace(v, now); lens(v, 1, () => { throne(92, 230, 1); const o = p.order; person('king', 86, 208, { sit: 1, seat: 24, lean: 0.06 + 0.06 * o, nod: lerp(0.24, 0.02, o), h1: o > 0.7 ? [34, -58 - Math.sin(now * 2) * 3] : [lerp(15, 30, o), lerp(-52, -50, o)], h2: [17, -30], breath: Math.sin(now * 1.2) * 0.6 }); person('minister', 224, 235, { face: -1, nod: 0.16, h1: [14, -48], h2: [12, -46] }); person('guard', 276, 235, { face: -1, h1: [16, -56] }); limb([[260, 236], [260, 122]], '#d8b777', 2.8); person('guard', 326, 235, { face: -1, h1: [16, -56] }); limb([[310, 236], [310, 122]], '#d8b777', 2.8); });
    },
    /** 清路：受苦的人被请走，路装扮起来 */
    clear({ now, p, B }) {
      const v = cam(p, now), w = p.lead, go = w < 0.98 ? now * 4 : null; S.street(v, now, { deck: p.deck });
      lens(v, 1, () => { const d = (x) => x + w * 230; person('oldman', d(206), 240, { step: go && go * 0.8, lean: 0.36, nod: 0.12, h1: [24, -46] }); limb([[d(206) + 24, 241], [d(206) + 24, 176]], '#8a5a34', 3); person('guard', d(168), 241, { step: go, h1: [30, -62], nod: 0.14 });
        person('woman2', d(118), 242, { step: go && go + 1, lean: 0.1, nod: 0.26, h1: [18, -50], h2: [14, -46] }); person('sickman', d(84), 242, { step: go && go * 0.8 + 2, lean: 0.3, nod: 0.3, h1: [26, -60], h2: [16, -40] }); person('page', d(48), 242, { step: go, h1: [30, -60], nod: 0.1 });
        if (w > 0.45) { const a = ramp(w, 0.45, 0.95); for (const [who, x, i] of [['man', 60, 0], ['lady2', 128, 1], ['man2', 200, 2]]) { const X = lerp(x - 260, x, a); person(who, X, 246, { step: a < 0.97 ? now * 6 + i : null, lean: i === 1 ? 0.1 : 0.2, h1: i === 1 ? [30, -54 - Math.sin(now * 4) * 6] : [26, -38 + Math.sin(now * 3) * 3], h2: i === 1 ? [18, -46] : [18, -48] }); if (i === 1) { box(X + 8, 198, 20, 9, '#c9803a', 3); for (let n = 0; n < 6; n++) { const u = u1(now * 0.8 + n / 6); oval(X + 34 + u * 22, 194 + u * u * 48, 2.8, 2, ['#f7b7c0', '#fdf3de', '#f3b84a'][n % 3]); } } else { const q = Math.sin(now * 3) * 5; limb([[X + 20, 188], [X + 38 + q, 246]], '#8a5a34', 2.6); for (let n = -2; n < 3; n++) limb([[X + 36 + q, 238], [X + 40 + q + n * 4, 251]], '#d8b777', 2); } } } });
    },
    /** 告别：国王闻儿子的头顶 */
    bye({ now, p }) {
      const v = cam(p, now), n = p.near, o = p.go; S.palace(v, now); lens(v, 1, () => { throne(60, 230, 1); const x = lerp(120, 168, ramp(n, 0, 0.6)); siddhartha(218 + o * 26, 170, now, { r: 13 }); person('king', x, 235, { step: n > 0.02 && n < 0.58 ? now * 5 : null, lean: 0.32 * ramp(n, 0.5, 1) * (1 - 0.6 * o), nod: 0.34 * n * (1 - 0.6 * o), h1: [lerp(9, 42, n) + o * 6, lerp(-42, -54, n)], h2: [lerp(-4, 34, n) + o * 6, lerp(-40, -48, n)], breath: Math.sin(now * 1.4) * 0.8 });
        const hx = x + lerp(33, 20, o), hy = lerp(157, 146, o); if (n > 0.8) { const u = u1(now * 0.26); oval(hx, hy, 1.5, 1.9, 'rgba(210,240,255,.95)'); oval(hx + u * 1.5, hy + u * u * 30, 1.4, 2.1, `rgba(210,240,255,${1 - u})`); } person('driver', 330, 236, { face: -1, h1: [14, -48], h2: [12, -46], nod: 0.12 }); person('gotami', 108, 234, { h1: [16, -54], h2: [14, -52] }); });
    },
    /** 金车等在宫门前 */
    wait({ now, p }) {
      const v = cam(p, now); S.city(v, now, { time: 'day', gateOpen: 1 }); lens(v, 1, () => { S.crowd(-160, 60, 244, 8, 0.8, now, { rows: 2, cheer: 0.4 }); S.crowd(380, 640, 244, 9, 0.8, now, { rows: 2, cheer: 0.4, o: 5 }); goldcar(170, 268, 0.92, now, { light: 1 }); });
    },
    /** 金车走在大路上 */
    ride({ s, now, p, B }) {
      const v = cam(p, now), bk = B.p.back === 1, turnT = bk ? cl(s / 1.6) : 0, run = bk ? (B.p.roll - B.p.from) * ramp(s, 1.4, 7.5) : 0, roll = bk ? B.p.from - run : p.roll, who = B.p.who, go = bk ? (s > 1.4 && s < 6 ? 1 : 0) : moving(p, B, 'roll', 2) ? 1 : 0, L = B.p.look > 0.5 ? 1 : 0;
      S.street(v, now, { shift: 300 + roll, far: () => { folk(300 + roll, now, 1); } });
      if (p.hush > 0.02) dusky(p.hush * 0.8);
      lens(v, 1, () => {
        const X = 130, fl = bk ? Math.cos(turnT * Math.PI) : 1, sx = Math.sign(fl) * Math.max(0.12, Math.abs(fl));
        const other = () => { const ox = p.ox, w = moving(p, B, 'ox', 3);
          if (who === 1) { person('oldman', ox, 256, { face: -1, k: 0.98, lean: 0.5, nod: 0.02, step: w ? now * 2.4 : null, h1: [31, -44], h2: [24, -36], breath: Math.sin(now * 1.7) }); limb([[ox - 31, 258], [ox - 30, 190]], '#8a5a34', 3.4); }
          if (who === 2) { const b = Math.sin(now * 3.4); box(ox - 40, 252, 96, 5, 'rgba(120,80,50,.25)', 2); person('helper', ox + 26, 256, { face: -1, k: 1, sit: 1, seat: 15, lean: 0.1, nod: 0.24, h1: [34, -46], h2: [27, -34] }); oval(ox + 5, 231 - b * 0.8, 11, 11 + b, '#b59a7c'); person('sickman', ox - 4, 257, { face: 1, k: 0.98, sit: 1, seat: 9, lean: -0.2 + b * 0.02, nod: -0.36, h1: [17, -27], h2: [22, -14], breath: b * 2 }); }
          if (who === 3) { glow(ox + 60, 180, 170, 0.35, '220,232,255'); const st = w ? now * 2.6 : now * 1.4; const C = [[-76, 'mourner', 0], [70, 'mourner', 1]]; for (const [d, c, i] of C) person(c, ox + d * 0.72 + 6, 246, { face: -1, k: 0.96, step: st + i, h1: [4, -80], h2: [-6, -60], nod: 0.2 }); bier(ox, 252, 0.96, 86); for (const [d, c, i] of C) person(c, ox + d * 1.16 - 2, 258, { face: -1, k: 0.98, step: st + i + 1.6, h1: [6, -84], h2: [-5, -40], nod: 0.24 }); person('mourner2', ox + 122, 254, { face: -1, k: 0.96, step: st, lean: 0.2, nod: 0.42, h1: [16, -76], h2: [12, -72] }); person('mourner2', ox + 156, 259, { face: -1, k: 0.96, step: st + 1, lean: 0.12, nod: 0.36, h1: [14, -76], h2: [16, -40] }); person('mourner', ox + 190, 255, { face: -1, k: 0.98, step: st + 2, lean: 0.14, nod: 0.44, h1: [14, -78], h2: [10, -74] }); } };
        g.save(); g.translate(X, 0); g.scale(sx, 1); g.translate(-X, 0);
        goldcar(X, 254, 0.95, now, { go, roll: bk ? B.p.from + run : p.roll, light: p.light, shake: p.shake, driver: B.p.second ? 'driver2' : 'driver', turnHead: L, tell: p.tell, over: B.p.second ? () => { for (const q of [-58, 54]) { limb([[q, 0], [q, -62]], '#d8a045', 2.4); poly([[q, -62], [q - 22, -56 + Math.sin(now * 4) * 2], [q, -48]], '#3a979c'); } } : undefined }); g.restore();
        other();
      });
    },
    /** 窗口和楼台上挤满了人；底下那团光经过 */
    windows({ now, p }) {
      const v = cam(p, now); S.street(v, now, { shift: 40 }); lens(v, 1, () => {
        box(40, 60, 290, 176, '#f0c79a'); box(290, 60, 40, 176, '#d2a273'); S.vault(36, 334, 60, 24, '#c4633f', '#9f4a30'); box(-190, 90, 200, 146, '#e9d9b8'); S.vault(-194, 14, 90, 20, '#a8543a', '#8f4530'); box(360, 84, 210, 152, '#eeb79a'); S.vault(356, 574, 84, 20, '#b9763f', '#8f4530');
        const b = (n) => Math.sin(now * 2.6 + n) * 1.4;
        balcony(170, 176, 1, 96, () => { [['lady4', -74, 1, 0], ['lady2', -26, 1, 1], ['lady', 22, 1, 2], ['lady3', 66, -1, 3], ['woman', -50, 1, 4], ['lady5', -2, 1, 5], ['woman2', 44, -1, 6]].forEach(([w, x, f, i]) => person(w, x, 8 + (i > 3 ? 8 : 0) + b(i), { k: i > 3 ? 0.68 : 0.7, face: f, lean: 0.16, nod: 0.24, h1: [21, i === 2 ? -86 : -50], h2: i === 5 ? [10, -78] : [17, -46] })); });
        balcony(-90, 184, 0.86, 66, () => { [['lady3', -40, 0], ['woman2', 0, 1], ['lady5', 38, 2]].forEach(([w, x, i]) => person(w, x, 8 + b(i), { k: 0.7, lean: 0.14, nod: 0.24, h1: [22, -80 - b(i) * 3] })); }, { drape: '#3a979c' }); balcony(462, 182, 0.9, 70, () => { [['lady2', -40, 0], ['woman', 0, 1], ['lady4', 40, 2]].forEach(([w, x, i]) => person(w, x, 8 + b(i), { k: 0.7, face: -1, lean: 0.14, nod: 0.24, h1: [22, -78 - b(i) * 3] })); }, { drape: '#e9a53f' });
        for (let n = 0; n < 9; n++) { const u = u1(now * 0.16 + n / 9), x = 60 + n * 26 + u * 90 * (n % 2 ? 1 : -1), y = 110 - u * 130 + Math.sin(now * 2 + n) * 6, w = Math.sin(now * 12 + n) * 5; limb([[x - 8, y - w], [x, y], [x + 8, y - w]], ['#fdf6e6', '#5f8fd0', '#6fae72'][n % 3], 3); oval(x, y, 3, 2.2, ['#fdf6e6', '#5f8fd0', '#6fae72'][n % 3]); }
        S.crowd(-220, 640, 252, 34, 0.9, now, { rows: 2, cheer: 0.7 }); parasol(p.pass - 14, 268, 60, 0.8, now); siddhartha(p.pass, 236, now, { r: 10 }); });
    },
    /** 天神在云上，把光聚成路上的一个老人 */
    gods({ now, p }) {
      const v = cam(p, now), m = p.make; S.street(v, now, { shift: 120, far: () => { folk(500, now, 1); } }); lens(v, 1, () => { devas(200, 34, 1, now, 6, 52); const k = ramp(m, 0.55, 1); for (let n = 0; n < 34; n++) { const u = u1(RN[n] + now * 0.32); oval(lerp(80 + RN[n + 20] * 240, 226 + (RN[n + 50] - 0.5) * 30, u), lerp(44, 236 - RN[n + 70] * 90, u), 1.8, 1.8, `rgba(236,244,255,${0.95 * Math.sin(Math.PI * u) * Math.min(1, m * 3)})`); } glow(226, 206, 80, 0.8 * Math.sin(Math.PI * cl(m)) + 0.25 * k, '226,238,255');
        if (m > 0.55) { person('oldman', 226, 254, { k: 0.98 * (0.86 + 0.14 * k), face: -1, a: k, lean: 0.5, h1: [31, -44], h2: [24, -36] }); fade(k, () => limb([[195, 256], [196, 190]], '#8a5a34', 3.4)); } });
    },
    /** 一个人：吃奶、爬、长大、老了 */
    life({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'pale' }); lens(v, 1, () => { poly([[-1500, 238], [1900, 238], [1900, 262], [-1500, 262]], '#e6cc98');
        person('woman', 14, 246, { sit: 1, seat: 14, h1: [24, -36], h2: [16, -30], nod: 0.34 }); S.baby(34, 214, 0.9, now);
        // 爬
        put(112 + Math.sin(now * 1.2) * 3, 250, 1, () => { limb([[-8, -9], [-14, -1], [-19, -1]], '#a87048', 6); limb([[10, -12], [13 + Math.sin(now * 3) * 2, -1]], '#a87048', 5); oval(0, -12, 13, 7.6, '#e9b357', -0.16); limb([[9, -10], [17 - Math.sin(now * 3) * 2, -1]], '#b57c55', 5); oval(17, -20, 8, 8, '#1f1820'); oval(18.4, -18.6, 6.8, 7, '#b57c55'); });
        person('child', 176, 250, { k: 0.66, step: now * 5, h1: [20, -58] }); person('man', 262, 250, { step: now * 3.4, h1: [20, -60] }); limb([[250, 170], [300, 158]], '#8a5a34', 4); S.bush(302, 162, 0.8, '#8a9a4a');
        person('merchant', 344, 250, { step: now * 2.4, lean: 0.1 }); person('oldman', 430, 252, { k: 0.97, lean: 0.52, nod: 0.02, step: now * 1.3, h1: [31, -42], h2: [24, -36] }); limb([[461, 254], [460, 192]], '#8a5a34', 3.4);
        for (let n = 0; n < 9; n++) { const u = u1(now * 0.07 + RN[n]); put(320 + RN[n + 8] * 200 - u * 40, 90 + u * 160, 1, () => oval(0, 0, 4, 1.9, '#c9803a'), now + n); } });
    },
    /** 宫里空空的：乐器还在，人像是都不在 */
    empty({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.3 }); lens(v, 1, () => { oval(206, 246, 130, 12, 'rgba(140,40,60,.7)'); drum(108, 246, 1.05); harp(296, 242, 1); drum(334, 240, 0.8, '#3a7a80'); box(176, 226, 62, 12, '#e98a7a', 5); curtain(20, 30, 74, 202, now, { open: 0.6, c: '#a8354a', d: '#842a3c', sway: 2 }); siddhartha(208, 190, now, { r: 12.5, bright: 0.5 }); for (let n = 0; n < 5; n++) oval(140 + n * 32, 250 + (n % 2) * 4, 3.4, 1.8, '#f7b7c0'); }); dusky(p.hush);
    },
    /** 水里的月亮在抖 */
    water({ now, p }) {
      const v = cam(p, now); S.sky('late', v, now, { sun: [200, 36, 20], hills: ['#232c60', '#1b2450'], y: 128 }); lens(v, 1, () => { box(-1600, 128, 3600, 900, '#1a2758'); limb([[-1600, 128], [1900, 128]], '#5a70b8', 2); glow(200, 196, 110, 0.5, '206,220,255');
        for (let n = 0; n < 15; n++) { const y = 168 + n * 4.4, w = Math.sqrt(Math.max(0, 1 - ((n - 7) / 7.6) ** 2)) * 34, q = Math.sin(now * 3.1 + n * 0.9) * (4 + n * 0.5); box(200 - w + q, y, w * 2, 3.4, n % 2 ? '#f3eedb' : '#dfe2ea', 1.7); }
        for (let n = 0; n < 44; n++) { const y = 136 + RN[n] * 140, x = -400 + u1(RN[n + 50] + now * 0.01 * (1 + RN[n + 9])) * 1200; limb([[x, y], [x + 12 + RN[n + 20] * 26, y]], 'rgba(130,156,226,.5)', 1.6); }
        for (const [x, k] of [[72, 1], [330, 0.9], [366, 0.7]]) { oval(x, 246, 24 * k, 6 * k, '#2f5a66'); lotus(x + 4, 244 + Math.sin(now + x) * 0.8, 0.95 * k, '#a88ab8', '#c9b4d6'); } for (const x of [-60, -30, 440, 480]) for (let n = 0; n < 4; n++) limb([[x + n * 7, 290], [x + n * 7 + Math.sin(now + n) * 4 + 5, 196 - n * 9]], '#26405f', 3); });
    },
    /** 国王责备清路的官员；一个人坐着想 */
    scold({ now, p, B }) {
      const v = cam(p, now), al = B.p.alone === 1, a = p.angry; S.palace(v, now, { time: 'dusk', lamps: al ? 0.8 : 0.5 }); lens(v, 1, () => { throne(92, 230, 1); if (al) person('king', 86, 208, { sit: 1, seat: 24, lean: 0.14, nod: 0.36, h1: [15, -51], h2: [17, -30], breath: Math.sin(now * 1.1) * 0.8 }); else { person('king', 150, 235, { lean: 0.1 * a, nod: 0.04, h1: [lerp(8, 36, a), lerp(-42, -66 - Math.sin(now * 6) * 3, a)], h2: [-6, -44], breath: Math.sin(now * 2.4) }); person('minister', 226, 236, { face: -1, sit: 1, seat: 16, lean: 0.36, nod: 0.36, h1: [22, -36], h2: [19, -33] }); person('guard', 300, 235, { face: -1, h1: [14, -50] }); } }); if (al) dusky(0.45);
    },
    /** 林苑：车进来，女子们转过头。turn 转过来 */
    grove({ now, p, B }) {
      const v = cam(p, now), t = B.p.turn === 1 ? p.turn : 0, go = moving(p, B, 'x', 3) ? 1 : 0; S.garden(v, now, { pondAt: 424, hall: 1 });
      lens(v, 1, () => { [['lady', 246, 238, 1], ['lady2', 290, 235, 1], ['lady3', 330, 238, 0], ['lady4', 388, 229, 1], ['lady5', 214, 233, 0], ['lady', 436, 228, 0], ['lady3', 540, 232, 1]].forEach(([w, x, y, q], i) => { const f = t > 0.12 + i * 0.1 ? -1 : i % 2 ? 1 : -1; person(w, x, y, { k: y < 230 ? 0.88 : 0.98, face: t > 0.12 + i * 0.1 ? -1 : f, h1: q ? [22, -66 - Math.sin(now * 1.5 + i) * 4] : [14, -48], h2: q ? [-12, -48] : [12, -46], nod: q ? 0.08 : 0.02, breath: Math.sin(now * 1.3 + i) * 0.6 }); });
        for (let n = 0; n < 3; n++) { const x = 140 + u1(now * 0.07 + n / 3) * 260, y = 78 + n * 14 + Math.sin(now * 2 + n) * 7, w = Math.sin(now * 10 + n) * 5; limb([[x - 8, y - w], [x, y], [x + 8, y - w]], '#3a4a5a', 3); oval(x + 3, y, 3.6, 2.3, '#3a4a5a'); }
        goldcar(p.x, 262, 0.95, now, { go, roll: p.x + 330, light: p.light, driver: 'driver2', over: () => { for (const q of [-58, 54]) { limb([[q, 0], [q, -62]], '#d8a045', 2.4); poly([[q, -62], [q - 22, -56 + Math.sin(now * 4) * 2], [q, -48]], '#3a979c'); } } }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
