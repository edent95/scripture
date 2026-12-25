// 《佛所行赞》第 1 章，「讲成故事」：净饭王等来了一个儿子；老仙人看着孩子哭了，国王从那一天起，心里多了一句话。
// 孩子不画样子，只画襁褓里的一团光。人物、王宫、城都在 buddhacarita-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  outside: { cx: 200, cy: 130, z: 0.8, fest: 0, asita: 0 },
  grove: { cx: 200, cy: 150, z: 0.9, walk: 0, lie: 0, born: 0, step: 0, talk: 0, water: 0, gods: 0, shade: 0, rain: 0, sway: 0, fire: 0, gaze: 0 },
  hall: { cx: 200, cy: 150, z: 1.05, sit: 1, kx: 92, nod: 0.1, wish: 0, priests: 0, gifts: 0, babe: 0, dusk: 0 },
  shore: { cx: 200, cy: 150, z: 1, line: 0 },
  visit: { cx: 200, cy: 150, z: 1.05, ax: 300, asit: 1, kx: 222, kneel: 0, hold: 1, out: 0, peer: 0, tear: 0, up: 0, shake: 0, hug: 0, talk: 0, joy: 0, gone: 0, dusk: 0 },
  sun: { cx: 200, cy: 140, z: 1, ax: 60, call: 0 },
  hands: { cx: 200, cy: 150, z: 1, shade: 0 },
  sea: { cx: 200, cy: 150, z: 1, raft: -260 },
  door: { cx: 200, cy: 150, z: 1.1, open: 0 },
  wind: { cx: 200, cy: 130, z: 1, fly: 0 },
  hut: { cx: 200, cy: 160, z: 1.3, tell: 0 },
  gifts: { cx: 200, cy: 160, z: 1, free: 0 },
  parade: { cx: 200, cy: 150, z: 1, x: -160, kx: -330 },
  night: { cx: 200, cy: 150, z: 1.1, near: 0, nod: 0.1 },
};
export const BEATS = chain(START, [
  ['净饭王等一个儿子', 'outside', 7, { cx: 200, cy: 142, z: 1.05 }],
  ['王后摩耶在林子里', 'grove', 7, { walk: 1, lie: 0, cx: 190, cy: 160, z: 1.25 }],
  ['成千的女眷围着她', 'grove', 6, { walk: 1, lie: 1, cx: 205, cy: 150, z: 0.82 }],
  ['帐幔里亮了一下', 'grove', 5, { born: 1, cx: 170, cy: 168, z: 2.1 }],
  ['他一身是光', 'grove', 6, { gaze: 1, cx: 190, cy: 160, z: 1.45 }],
  ['他刚生下来，就走了七步', 'grove', 6, { step: 7, cx: 262, cy: 178, z: 1.5 }],
  ['像一头狮子', 'grove', 5, { cx: 268, cy: 182, z: 1.9 }],
  ['我生来是为了觉悟', 'grove', 7, { talk: 1, gaze: 1, cx: 250, cy: 156, z: 1.2 }],
  ['天上落下两股水', 'grove', 6, { talk: 0.4, water: 1, cx: 300, cy: 128, z: 1.5 }],
  ['看不见的天神也来了', 'grove', 7, { water: 0, gods: 1, shade: 1, cx: 285, cy: 108, z: 1.25 }],
  ['大地像被风吹着的船', 'grove', 7, { gods: 0.6, rain: 1, sway: 1, cx: 220, cy: 138, z: 0.88 }],
  ['没有人去扇，火', 'grove', 7, { sway: 0, fire: 1, gods: 0.4, cx: 392, cy: 184, z: 1.8 }],
  ['这些事，国王都听说了', 'hall', 6, { cx: 200, cy: 150, z: 1.02, sit: 1, priests: 0 }],
  ['他的祖祖辈辈', 'hall', 6, { nod: 0.42, cx: 100, cy: 146, z: 2.2, priests: 0 }],
  ['几位婆罗门来安慰他', 'hall', 6, { nod: 0.05, priests: 1, cx: 200, cy: 156, z: 1.25 }],
  ['祖先没能管住的大海', 'shore', 8, { line: 1, cx: 120, cy: 160, z: 1.2 }],
  ['所以年龄和家世都算不得标准', 'hall', 6, { priests: 1, cx: 268, cy: 152, z: 1.9 }],
  ['国王松了一口气', 'hall', 5, { sit: 0, kx: 160, gifts: 1, cx: 205, cy: 158, z: 1.35 }],
  ['他只剩下一个心愿', 'hall', 7, { priests: 0, wish: 1, nod: -0.12, kx: 196, cx: 214, cy: 138, z: 1.7 }],
  ['国王的住处来了一个很老的人', 'outside', 7, { asita: 1, cx: 200, cy: 176, z: 1.5 }],
  ['他穿过一间间屋子', 'visit', 7, { asit: 0, hold: 0, ax: 300, kx: 100, cx: 285, cy: 150, z: 1.25 }],
  ['端水给他洗脚', 'visit', 7, { asit: 1, kneel: 1, kx: 218, cx: 250, cy: 180, z: 1.85 }],
  ['我在太阳经过的天路上', 'sun', 7, { ax: 180, cx: 200, cy: 138, z: 1.05 }],
  ['那个声音说', 'sun', 6, { ax: 200, call: 1, cx: 215, cy: 116, z: 1.5 }],
  ['国王高兴得脚步都乱了', 'visit', 7, { ax: 300, asit: 1, kneel: 0, kx: 222, hold: 1, cx: 210, cy: 154, z: 1.2 }],
  ['老人低下头看', 'visit', 7, { peer: 1, out: 1, cx: 262, cy: 146, z: 2.2 }],
  ['他看了很久，一句话也没有说', 'visit', 5, { cx: 262, cy: 150, z: 2.9 }],
  ['老人的睫毛上挂着泪', 'visit', 7, { tear: 1, up: 1, peer: 0, cx: 300, cy: 142, z: 3 }],
  ['国王的手抖了起来', 'visit', 5, { shake: 1, cx: 236, cy: 160, z: 3 }],
  ['他的声音哽住了', 'visit', 6, { shake: 0.5, out: 0, cx: 250, cy: 150, z: 1.6 }],
  ['这一捧水', 'hands', 8, { shade: 1, cx: 200, cy: 158, z: 1.2 }],
  ['国王把孩子抱得更紧了', 'visit', 6, { hug: 1, shake: 0.25, up: 0, cx: 212, cy: 140, z: 2.6, out: 0, kneel: 0, kx: 222, hold: 1, asit: 1, ax: 300, tear: 1 }],
  ['大王，别往别处想', 'visit', 6, { talk: 1, up: 0, shake: 0, cx: 262, cy: 150, z: 1.75 }],
  ['他哭，是为了他自己', 'visit', 6, { talk: 0.3, cx: 296, cy: 146, z: 2.5 }],
  ['苦难是一片大海', 'sea', 8, { cx: 190, cy: 156, z: 1.25 }],
  ['他要用智慧这条大船', 'sea', 8, { raft: 170, cx: 196, cy: 146, z: 1 }],
  ['有一扇门，把人都关在里面', 'door', 8, { open: 1, cx: 200, cy: 152, z: 1.05 }],
  ['所以你不要为他忧伤', 'visit', 6, { talk: 1, hug: 0.4, shake: 0, tear: 1, asit: 1, ax: 300, hold: 1, kx: 222, kneel: 0, out: 0, up: 0, cx: 258, cy: 152, z: 1.5 }],
  ['他说的也是自己', 'visit', 6, { talk: 0, out: 1, peer: 0.7, cx: 280, cy: 140, z: 2.4 }],
  ['国王听明白了', 'visit', 6, { joy: 1, out: 0, peer: 0, hug: 0.3, kx: 190, cx: 175, cy: 152, z: 1.15 }],
  ['他心里冒出了一句话', 'visit', 6, { cx: 200, cy: 136, z: 2.4, dusk: 0.35 }],
  ['这个王位谁来坐', 'hall', 6, { babe: 1, sit: 0, priests: 0, dusk: 0.7, kx: 232, nod: 0.1, cx: 158, cy: 152, z: 1.5 }],
  ['看着他踩着风', 'wind', 8, { fly: 1, cx: 214, cy: 126, z: 1.08 }],
  ['他去找妹妹的儿子', 'hut', 7, { tell: 1, cx: 205, cy: 168, z: 1.6 }],
  ['把牢里关着的人都放了', 'gifts', 6, { free: 1, cx: 60, cy: 162, z: 1.35 }],
  ['十万头母牛', 'gifts', 7, { free: 1, cx: 320, cy: 158, z: 1 }],
  ['坐上象牙轿子', 'parade', 7, { x: 130, kx: -150, cx: 130, cy: 168, z: 1.55 }],
  ['国王让她们先进城', 'parade', 8, { x: 300, kx: 38, cx: 176, cy: 152, z: 0.98 }],
  ['进了宫，他满脸喜色', 'hall', 6, { babe: 0, dusk: 0, priests: 1, sit: 0, kx: 150, wish: 0, nod: 0, gifts: 1, cx: 190, cy: 152, z: 1.15 }],
  ['国王一个人站在孩子的床边', 'night', 7, { cx: 196, cy: 154, z: 1.3 }],
  ['怎样才能让他不走呢', 'night', 7, { near: 1, nod: 0.38, cx: 196, cy: 160, z: 2.2 }],
]);

/** 本章的配角 */
const CAST = {
  nephew: { skin: '#a87048', hair: '#1f1820', top: null, edge: '#e8d3a0', cloth: '#7fa27a', shade: '#62835e', sash: '#e0c48a', gown: 0 },
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, oil, blaze, tree, cam, u1, curve, shape, flat, ridge, siddhartha, swaddle, devas, lampstand, curtain, throne, couch, parasol, palanquin, sleeper, blossom, bush, lotus, rock, leafhut, crowd, mini, dusky, petals } = S;
  /** 这个参数还在变：人就在走 */
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  /** 抱着襁褓的手 */
  const HOLD = { h1: [24, -49], h2: [15, -44] };
  /** 牛，头朝右，牛角包金；小牛 calf 1 */
  const cow = (x, y, k, now, calf = 0, c = '#f7f0e2', d = '#d8ccb6') => put(x, y, k, () => { for (const [u, q] of [[-20, d], [15, d], [-15, c], [21, c]]) { limb([[u, -26], [u, -2]], q, 6.4); limb([[u, -1], [u + 2, -1]], '#6a5a52', 4.6); } oval(0, -35, 30, 15, c); limb([[-29, -40], [-35, -18 + Math.sin(now * 2 + x) * 2]], d, 3); const h = Math.sin(now * 0.9 + x) * 1.5; poly([[14, -44], [30, -54 + h], [36, -40 + h], [24, -28]], c); oval(35, -47 + h, 10, 8, c); oval(42, -43 + h, 5, 4.6, '#e3b9a6'); limb([[27, -50 + h], [20, -51 + h]], d, 4); if (!calf) { curve('#f0b451', 3.6, () => { g.moveTo(30, -53 + h); g.quadraticCurveTo(24, -61 + h, 31, -66 + h); }); curve('#f0b451', 3.6, () => { g.moveTo(37, -54 + h); g.quadraticCurveTo(45, -60 + h, 40, -66 + h); }); limb([[22, -34], [30, -28], [36, -34 + h]], '#e8736a', 3); } });
  /** 一条波浪线往下填满 */
  const wave = (y, amp, now, o, c, line) => { const q = [[-900, 900]], top = []; for (let x = -900; x <= 1300; x += 14) { const yy = y + Math.sin(x * 0.019 + now * 1.1 + o) * amp + Math.sin(x * 0.047 - now * 1.4 + o * 2) * amp * 0.42; q.push([x, yy]); top.push([x, yy]); } q.push([1300, 900]); poly(q, c); if (line) limb(top, line, 2); };

  return {
    /** 雪山下的城；asita 老人走到城门口 */
    outside({ now, p }) {
      const v = cam(p, now); S.city(v, now, { time: p.asita > 0.02 ? 'dusk' : 'dawn', gateOpen: p.asita > 0.02 ? 0.9 : 0.15, folk: 0 });
      if (p.asita > 0.02) lens(v, 1, () => { const x = lerp(96, 176, p.asita), go = p.asita < 0.98; person('guard', 164, 240, { k: 0.56, h1: [14, -50] }); limb([[172, 240], [172, 184]], '#d8b777', 2); person('guard', 246, 240, { k: 0.56, face: -1, h1: [14, -50] }); limb([[238, 240], [238, 184]], '#d8b777', 2); person('asita', x, 250, { k: 0.66, lean: 0.24, nod: 0.1, step: go ? now * 5 : null, h1: [21, -50] }); limb([[x + 14, 251], [x + 14, 196]], '#8a5a34', 2.6); });
    },
    /** 林子里生孩子的床。step 走了几步 0–7；床在左边，光往右走 */
    grove({ s, now, p, B }) {
      const v0 = cam(p, now), v = { ...v0, cx: v0.cx + p.sway * Math.sin(now * 1.7) * 5, cy: v0.cy + p.sway * Math.sin(now * 2.3) * 3 }, tilt = p.sway * Math.sin(now * 1.2) * 0.028;
      g.save(); g.translate(200, 230); g.rotate(tilt); g.translate(-200, -230);
      S.garden(v, now, { pondAt: null, hall: 0, fall: 0 });
      lens(v, 1, () => {
        const near = B.p.step === 0 ? 0 : p.step, lx = 176 + near * 18, hop = near > 0.02 && near < 6.98 ? Math.abs(Math.sin(near * Math.PI)) * 9 : 0, ly = near > 0.02 ? 208 - hop : lerp(188, 176, ramp(p.born, 0.2, 1));
        // 帐幔
        for (const x of [66, 222]) limb([[x, 226], [x, 74]], '#d8a045', 4.4);
        shape('#e98a7a', () => { g.moveTo(58, 80); g.quadraticCurveTo(100, 50, 144, 42); g.quadraticCurveTo(188, 50, 230, 80); }); for (let n = 0; n < 11; n++) oval(62 + n * 16.4, 82 + (n % 2) * 2, 4, 4, n % 2 ? '#fdf3de' : '#f0b451'); limb([[144, 42], [144, 31]], '#f0b451', 3);
        shape('#f7c9b4', () => { g.moveTo(66, 82); g.lineTo(222, 82); g.lineTo(222, 100); g.quadraticCurveTo(144, 122, 66, 100); });
        if (p.born > 0.02) glow(150, 150, 130, 0.75 * p.born * (near > 0.5 ? 0.35 : 1), '255,226,150');
        for (const d of [-1, 1]) shape(d < 0 ? '#e98a7a' : '#ef9c8a', () => { const x = d < 0 ? 66 : 222; g.moveTo(x, 82); g.lineTo(x - d * 30, 82); g.quadraticCurveTo(x - d * 22, 140, x - d * 7, 156 + Math.sin(now + d) * 2); g.quadraticCurveTo(x - d * 14, 190, x - d * 10, 224); g.lineTo(x, 224); });
        crowd(-190, 50, 226, 11, 0.8, now, { rows: 2, cheer: 0.35 }); crowd(330, 560, 226, 10, 0.8, now, { rows: 2, cheer: 0.35, o: 7 });
        lampstand(52, 232, 0.9, now, p.born > 0.5 ? 0.45 : 1); lampstand(240, 232, 0.9, now, p.born > 0.5 ? 0.45 : 1);
        couch(142, 230, 1.15);
        if (p.walk > 0.98 && p.lie > 0.45) sleeper('maya', 140, 196, 1.02, now); else if (p.lie < 0.45) { const x = lerp(300, 172, ramp(p.walk, 0, 1)); person('maya', x, 232, { face: -1, step: p.walk < 0.98 ? now * 5 : null, h1: [16, -48], h2: [14, -46], lean: 0.05, nod: 0.12 }); }
        // 走过的地方留下一点亮
        for (let n = 1; n <= 7; n++) if (near >= n - 0.3) { oval(176 + n * 18, 236, 7, 2.8, 'rgba(255,226,140,.95)'); glow(176 + n * 18, 236, 15, 0.7); }
        person('nurse', 28, 234, { h1: p.gaze > 0.3 ? [20, -58] : [14, -46], h2: [12, -46], nod: 0.06, lean: 0.06 }); person('lady', -8, 236, { h1: [22, -70], h2: [18, -66] });
        person('lady3', 352, 236, { face: -1, k: 0.98, h1: [lerp(14, 20, p.gaze), lerp(-46, -62, p.gaze)], h2: [13, -46], nod: 0.1 }); person('lady4', 388, 233, { face: -1, k: 0.96, h1: [18, -66], h2: [22, -60], nod: 0.05 }); person('lady2', 420, 238, { face: -1, h1: [14, -48], h2: [12, -46] });
        if (p.born > 0.05) siddhartha(lx, ly, now, { r: 7.4 * p.born, bright: 1 + 0.35 * p.talk });
        if (p.water > 0.02) for (const [d, c] of [[-1, '190,226,250'], [1, '255,226,196']]) { const y1 = lerp(-150, ly - 7, ramp(p.water, 0, 0.7)); for (const [w, a] of [[8, 0.45], [3.4, 0.95]]) curve(`rgba(${c},${a * Math.min(1, p.water * 2)})`, w, () => { g.moveTo(lx + d * 44, -170); g.quadraticCurveTo(lx + d * 40, (y1 - 170) / 2 + 30, lx + d * 3, y1); }); for (let n = 0; n < 7; n++) { const u = u1(now * 1.3 + n / 7); if (p.water > 0.7) oval(lx + d * (3 + u * 17), ly - 4 - Math.sin(Math.PI * u) * 11 + u * 16, 2 * (1 - u * 0.5), 2.6 * (1 - u * 0.5), `rgba(${c},.95)`); } }
        if (p.shade > 0.02) fade(p.shade, () => parasol(lx, ly - 16 - (1 - p.shade) * 40, 62, 1.05, now));
        if (p.fire > 0.02) { for (let n = 0; n < 3; n++) box(452 - n * 6, 206 + n * 9, 44 + n * 12, 9, ['#c98a5a', '#b07548', '#96603c'][n]); blaze(474, 206, 34, 46 * p.fire, now, p.fire); }
        devas(lx - 10, 38, p.gods, now, 5, 50);
        if (p.rain > 0.02) { for (let n = 0; n < 40; n++) { const y = u1(RN[n] + now * 0.55) * 380 - 130, x = -220 + RN[n + 90] * 860; limb([[x, y], [x, y + 13]], `rgba(214,238,246,${0.7 * p.rain})`, 1.6); } for (let n = 0; n < 15; n++) { const y = u1(RN[n + 7] + now * 0.16) * 370 - 120; put(-180 + RN[n + 120] * 780, y, 0.75, () => fade(p.rain, () => lotus(0, 0, 1, n % 2 ? '#e8647c' : '#5f8fd0', n % 2 ? '#f59aa8' : '#9dbdea')), Math.sin(now + n) * 0.5); } }
        if (p.fire > 0.3) petals(now, p.fire);
      });
      g.restore();
    },
    /** 王宫：国王坐在高座上，或者站着；priests 婆罗门在；gifts 送财物 */
    hall({ now, p, B }) {
      const v = cam(p, now), sit = B.at.startsWith('国王松了') ? p.sit : B.p.sit, pr = /^(几位|他只剩)/.test(B.at) ? p.priests : B.p.priests; S.palace(v, now);
      lens(v, 1, () => {
        throne(92, 230, 1); const up = 1 - sit, go = moving(p, B, 'kx') && sit < 0.5;
        if (B.p.babe) { person('king', B.p.kx, 234, { face: -1, nod: p.nod + 0.1, ...HOLD, breath: Math.sin(now * 1.2) * 0.7 }); swaddle(B.p.kx - 25, 181, 1, now); }
        else if (sit > 0.5) person('king', 86, 208, { sit: 1, seat: 24, nod: p.nod, lean: 0.06, breath: Math.sin(now * 1.2) * 0.6, h1: p.nod > 0.25 ? [15, -52] : undefined, h2: p.nod > 0.25 ? [17, -30] : undefined });
        else person('king', p.kx, 232, { nod: p.nod, step: go ? now * 7 : null, h1: p.wish > 0.3 ? [18, -72 * p.wish] : p.gifts > 0.3 ? [31, -52 + Math.sin(now * 2.4) * 5] : undefined, h2: p.wish > 0.3 ? [16, -70 * p.wish] : p.gifts > 0.3 ? [26, -44] : undefined });
        // 婆罗门：走进来、走出去
        const go2 = pr > 0.02 && pr < 0.98; if (pr > 0.02) for (const [who, x, k, q] of [['brahmin', 262, 0.98, 0], ['priest', 308, 1, 1], ['brahmin', 352, 0.96, 2]]) { const xx = x + (1 - pr) * 260, gv = p.gifts > 0.3; person(who, xx, 234, { k, face: go2 && B.p.priests < 0.5 ? 1 : -1, step: go2 ? now * 6 + q : null, h1: gv ? [22, -46] : q === 1 ? [30, -60 - Math.sin(now * 1.8) * 4] : [12, -47], h2: gv ? [16, -44] : [10, -45], nod: 0.06 }); if (gv && !go2) { box(xx - 32, 180, 21, 13, ['#c2413c', '#3a979c', '#a8693c'][q], 2); limb([[xx - 32, 186], [xx - 11, 186]], '#f0b451', 2); } }
        if (p.gifts > 0.3 && up > 0.5) for (let n = 0; n < 4; n++) { box(20 + n * 17, 226 - (n % 2) * 9, 20, 13, ['#c98a3c', '#8a4a2a', '#e0a040', '#a8693c'][n], 2); limb([[20 + n * 17, 230 - (n % 2) * 9], [40 + n * 17, 230 - (n % 2) * 9]], '#f4cf7d', 2); }
        if (p.wish > 0.02) glow(p.kx + 26, 150, 60, 0.5 * p.wish);
      }); dusky(p.dusk);
    },
    /** 后来的王给大海划定了岸 */
    shore({ now, p }) {
      const v = cam(p, now), t = p.line; S.sky('day', v, now, { sun: [90, 30, 17], hills: null });
      lens(v, 0.6, () => { flat(150, '#4f9fb0'); for (let n = 0; n < 26; n++) { const x = -500 + RN[n] * 1300, y = 156 + RN[n + 30] * 40; limb([[x, y], [x + 26, y]], 'rgba(236,250,240,.5)', 2); } });
      lens(v, 1, () => { const X = lerp(-40, 214, t);
        shape('#ecd2a0', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 206); g.lineTo(X - 130, 204); g.bezierCurveTo(X - 30, 200, X + 10, 226, X + 34 + Math.sin(now) * 4, 300); g.lineTo(X + 60, 900); });
        for (let n = 0; n < 5; n++) { const q = X + 20 + n * 22 + Math.sin(now * 1.1 + n) * 7; curve(`rgba(246,252,244,${0.85 - n * 0.15})`, 3.4 - n * 0.4, () => { g.moveTo(q - 120, 206 + n * 2); g.bezierCurveTo(q - 20, 204, q + 6, 232, q + 24, 310); }); }
        const x = lerp(-120, 76, t), go = t < 0.98; person('elder', x - 58, 228, { k: 0.9, step: go ? now * 5 + 1 : null }); person('bimbisara', x, 232, { k: 1.04, step: go ? now * 5 : null, h1: [36, -58] }); limb([[x + 36, 172], [x + 62, 236]], '#8a5a34', 4); crowd(x - 210, x - 86, 230, 7, 0.75, now, { rows: 1 });
        if (t > 0.2) for (let n = 0; n < 6; n++) if (t > 0.25 + n * 0.12) { const u = n / 5, px = lerp(-62, 150, u), py = 236 + u * u * 26; limb([[px, py + 3], [px, py - 15]], '#8a5a34', 4); oval(px, py - 17, 4, 4, '#f0b451'); } });
    },
    /** 阿私陀来看孩子。左边国王和乳母，右边老人坐着 */
    visit({ s, now, p, B }) {
      const v = cam(p, now); S.palace(v, now);
      lens(v, 1, () => {
        throne(60, 230, 1);
        // 抱孩子：先走到乳母那边，再捧过来
        const come = B.at.startsWith('他穿过'), first = B.at.startsWith('国王高兴得'), f = first ? s : 99, take = f > 2.3, kx = first ? (f < 2.2 ? lerp(218, 146, ramp(f, 0.2, 2)) : lerp(146, B.p.kx, ramp(f, 2.6, 5.2))) : come ? B.p.kx : p.kx, face = first && f < 2.4 ? -1 : 1, held = B.p.hold === 1 && (first ? take : true);
        const walk = first ? (f < 2 && f > 0.2) || (f > 2.7 && f < 5) : !come && moving(p, B, 'kx'), sh = p.shake * Math.sin(now * 23) * 1.3;
        if (p.joy > 0.02) { person('lady3', 96, 236, { h1: [lerp(8, 20, p.joy), lerp(-40, -84, p.joy) + Math.sin(now * 5) * 3], h2: [16, -50] }); person('minister', 20, 236, { h1: [24, -66 - Math.sin(now * 4) * 3] }); person('gotami', 62, 233, { h1: [18, -56], h2: [14, -52] }); }
        person('nurse', p.joy > 0.02 ? 134 : 112, 234, { ...(held ? { h1: [14, -46], h2: [12, -45] } : HOLD), nod: held ? 0.05 : 0.2 }); if (!held) swaddle(112 + 25, 234 - 53, 1, now);
        // 老人
        const ago = come && s < 4, seated = B.p.asit > 0.5, ax = come ? lerp(470, 300, cl(s / 4)) : p.ax; if (seated) { box(ax - 24, 218, 52, 14, '#c98a3c', 3); limb([[ax - 24, 218], [ax + 28, 218]], '#f4cf7d', 2.4); }
        if (seated) person('asita', ax + 6, 219, { face: -1, sit: 1, seat: 18, lean: 0.12 + 0.3 * p.peer - 0.14 * p.up, nod: 0.12 + 0.34 * p.peer - 0.62 * p.up, h1: p.talk > 0.1 ? [lerp(17, 33, p.talk), lerp(-29, -52 - Math.sin(now * 1.7) * 3, p.talk)] : p.peer > 0.1 ? [lerp(17, 34, p.peer), lerp(-29, -48, p.peer)] : [17, -29], h2: [13, -26], breath: Math.sin(now * 1.1) * 0.6 + p.tear * Math.sin(now * 2.3) * 0.7 });
        else person('asita', ax, 233, { face: -1, lean: 0.2, nod: 0.08, step: ago ? now * 5 : null, h1: [21, -50] }); if (!seated) limb([[ax - 21, 234], [ax - 21, 160]], '#8a5a34', 3.4); else limb([[ax + 34, 232], [ax + 40, 150]], '#8a5a34', 3.4);
        // 国王
        const kn = p.kneel, hugk = p.hug;
        if (kn > 0.3) { person('king', kx, 234, { sit: ramp(kn, 0.3, 0.9), seat: 17, lean: 0.34, nod: 0.24, h1: [38, -22 + Math.sin(now * 2.2) * 2], h2: [34, -18] }); const bx = kx + 48; shape('#d8a045', () => { g.moveTo(bx - 20, 222); g.quadraticCurveTo(bx - 15, 240, bx, 240); g.quadraticCurveTo(bx + 15, 240, bx + 20, 222); }); oval(bx, 222, 20, 5, '#9fd8e4'); for (let n = 0; n < 5; n++) { const u = u1(now * 0.9 + n / 5); oval(kx + 37 + u * 4, 211 + u * 12, 1.8, 2.6, 'rgba(180,228,240,.95)'); } }
        else { const o = p.out * (1 - hugk), hx = lerp(lerp(25, 19, hugk), 38, o), hy = lerp(lerp(-51, -58, hugk), -57, o); person('king', kx + sh * 0.3, 234, { face, step: walk ? now * (first ? 9 : 6) : null, lean: 0.03 + 0.1 * o + (first && f > 3 && f < 4.4 ? Math.sin(f * 9) * 0.07 : 0), nod: 0.12 + 0.26 * hugk - 0.16 * p.joy * (1 - p.dusk) + 0.2 * p.dusk, h1: held ? [hx, hy + 6 + sh] : [7, -42], h2: held ? [hx - 9, hy + 10 + sh] : [-4, -41], breath: Math.sin(now * (1.3 + p.shake)) * (0.6 + p.shake * 0.7) }); if (held) swaddle(kx + face * (hx + 1), 234 + hy - 1 + sh, 1, now); }
        // 眼泪：睫毛上一滴，掉下来
        if (p.tear > 0.05 && seated) { const hx = ax + 6 - 0.12 * 60 - 9 + 6 + p.up * 16 - p.peer * 15, hy = 148 - p.up * 5 + p.peer * 8; const u = u1(now * 0.24); oval(hx, hy, 1.7, 2.1, `rgba(196,234,255,${p.tear})`); oval(hx - 0.4 - u * 1.4, hy + u * u * 32, 1.5, 2.3, `rgba(196,234,255,${p.tear * (1 - u)})`); }
      });
      dusky(p.dusk);
    },
    /** 太阳走的天路：老人走在云上，听见了声音 */
    sun({ now, p, B }) {
      const v = cam(p, now); S.sky('dusk', v, now, { hills: null }); lens(v, 0.2, () => { glow(300, 96, 210, 0.9, '255,232,170'); oval(300, 96, 36, 36, '#fff0c0'); });
      lens(v, 0.6, () => { for (let n = 0; n < 12; n++) { const x = -420 + n * 104 + Math.sin(now * 0.2 + n) * 10; oval(x, 226 + (n % 3) * 9, 86, 22, 'rgba(255,214,184,.55)'); } });
      lens(v, 1, () => { for (let n = 0; n < 15; n++) { const x = -560 + n * 100 + Math.sin(now * 0.3 + n * 2) * 7; oval(x, 252 + (n % 2) * 6, 80, 25, n % 2 ? '#fbe3cc' : '#fff1de'); oval(x + 30, 238 + (n % 3) * 3, 44, 17, '#fff6e8'); } box(-1600, 262, 3600, 700, '#fbe3cc');
        const go = moving(p, B, 'ax'); person('asita', p.ax, 236, { step: go ? now * 5 : null, lean: 0.14 - 0.16 * p.call, nod: 0.06 - 0.4 * p.call, h1: [20, -52], h2: p.call > 0.3 ? [-14, -62] : undefined }); limb([[p.ax + 21, 238], [p.ax + 21, 160]], '#8a5a34', 3.4);
        if (p.call > 0.02) { for (let n = 0; n < 20; n++) { const u = u1(RN[n] + now * 0.16); oval(lerp(330 + (RN[n + 20] - 0.5) * 170, p.ax + 6, u), lerp(-20, 130, u) + Math.sin(now * 2 + n) * 5, 2, 2, `rgba(255,250,226,${p.call * Math.sin(Math.PI * u)})`); } glow(p.ax + 60, 70, 110, 0.6 * p.call, '255,246,214'); } });
    },
    /** 捧在手里的一点点水，影子落下来 */
    hands({ s, now, p }) {
      const v = { ...cam(p, now) }; S.palace({ ...v, z: 2.1, cy: 120 }, now, { time: 'dusk', lamps: 0 }); dusky(0.45 + 0.4 * p.shade);
      lens(v, 1, () => {
        const q = Math.sin(now * 13) * 0.7; g.save(); g.translate(0, q);
        for (const d of [-1, 1]) { limb([[200 + d * 176, 330], [200 + d * 92, 226]], '#a8404a', 56); limb([[200 + d * 108, 246], [200 + d * 90, 222]], '#f4cf7d', 46); limb([[200 + d * 96, 230], [200 + d * 66, 200]], '#a56b45', 36); }
        shape('#8f5937', () => { g.moveTo(118, 150); g.quadraticCurveTo(200, 132, 282, 150); g.quadraticCurveTo(272, 210, 200, 222); g.quadraticCurveTo(128, 210, 118, 150); });
        oval(200, 158, 68, 17, '#5fb2c4'); oval(194, 155, 52, 11, '#8fd3da'); glow(200, 154, 80, 0.55 * (1 - 0.55 * p.shade), '255,226,150'); limb([[166, 153], [186, 151]], '#eefaf4', 2.4); limb([[206, 159], [232, 157]], '#eefaf4', 2.4);
        for (const d of [-1, 1]) { shape(d < 0 ? '#b0744c' : '#a56b45', () => { g.moveTo(200, 236); g.quadraticCurveTo(200 + d * 62, 240, 200 + d * 92, 206); g.quadraticCurveTo(200 + d * 104, 176, 200 + d * 92, 146); g.quadraticCurveTo(200 + d * 80, 138, 200 + d * 74, 152); g.quadraticCurveTo(200 + d * 58, 178, 200, 180); }); for (let n = 0; n < 4; n++) limb([[200 + d * (10 + n * 14), 224 - n * 4], [200 + d * (5 + n * 15), 184 - n * 2]], '#8a5535', 2); limb([[200 + d * 86, 172], [200 + d * 72, 146]], d < 0 ? '#b0744c' : '#a56b45', 14); }
        for (let n = 0; n < 3; n++) { const u = u1(now * 0.42 + n / 3); oval(200 + (n - 1) * 5, 236 + u * u * 90, 3, 4.6, `rgba(150,216,226,${1 - u})`); }
        g.restore();
        if (p.shade > 0.02) { const sx = lerp(420, 168, p.shade); shape(`rgba(22,14,40,${0.62 * p.shade})`, () => { g.moveTo(sx + 330, -200); g.lineTo(sx + 20, -200); g.quadraticCurveTo(sx - 40, 30, sx + 44, 158); g.quadraticCurveTo(sx + 120, 210, sx + 330, 230); }); }
      });
    },
    /** 苦海：人被卷着走；一条大木筏来接 */
    sea({ now, p }) {
      const v = cam(p, now), k = cl((p.raft + 260) / 430); S.sky(k > 0.02 ? 'dusk' : 'dark', v, now, { hills: null }); if (k > 0.02) dusky(0.75 * (1 - k)); lens(v, 0.2, () => glow(320, 150, 190, 0.75 * k));
      const C = ['#33446e', '#2b3a63', '#223056', '#1a2647']; const amp = lerp(17, 8, k);
      const arms = (who, x, y, f, o) => { const yy = y + Math.sin(x * 0.019 + now * 1.1 + o) * amp; person(who, x, yy + 62, { k: 0.86, face: f, lean: 0.12 + Math.sin(now * 1.6 + x) * 0.14, h1: [20, -96 - Math.sin(now * 2.4 + x) * 7], h2: [-14, -92 + Math.sin(now * 2 + x) * 7] }); };
      lens(v, 1, () => {
        wave(176, amp, now, 0, C[0], 'rgba(214,228,246,.35)'); const X = -60 + u1(now * 0.012) * 80; arms('man2', X + 20, 190, 1, 1.2); arms('woman2', X + 330, 192, -1, 1.2);
        wave(194, amp, now, 1.2, C[1], 'rgba(214,228,246,.4)');
        if (p.raft > -250) { const y = 214 + Math.sin(p.raft * 0.019 + now * 1.1 + 2) * amp * 0.6, r = Math.sin(now * 0.9) * 0.03; put(p.raft, y, 1.1, () => { limb([[0, -4], [0, -132]], '#8a5a34', 5); shape('#fdf0d0', () => { g.moveTo(3, -128); g.quadraticCurveTo(62, -96, 56, -40); g.lineTo(3, -34); }); limb([[3, -34], [58, -40]], '#c98a3c', 3); siddhartha(-34, -52, now, { r: 13, bright: 1.3 }); person('child', 26, -4, { k: 0.62, sit: 1, seat: 10 }); person('woman', 60, -4, { k: 0.8, sit: 1, seat: 10, face: -1 }); person('farmer', -78, -4, { k: 0.8, sit: 1, seat: 10 }); for (let n = 0; n < 6; n++) { limb([[-104, -2 + n * 3], [104, -2 + n * 3]], n % 2 ? '#a8703c' : '#8a5a34', 4); } for (const u of [-74, 0, 74]) limb([[u, -6], [u, 14]], '#e0c48a', 4); }, r); }
        wave(222, amp, now, 2.4, C[2], 'rgba(214,228,246,.45)'); arms('man', lerp(150, 330, k), 238, k > 0.4 ? -1 : 1, 3.6); if (k < 0.3) arms('merchant', 236, 240, -1, 3.6);
        wave(252, amp, now, 3.6, C[3], 'rgba(214,228,246,.35)'); for (let n = 0; n < 24; n++) oval(-300 + u1(RN[n] + now * 0.02) * 1000, 184 + RN[n + 50] * 84, 3 + RN[n + 9] * 3, 1.8, 'rgba(230,238,250,.5)');
      });
    },
    /** 关着人的那扇门，打开了 */
    door({ now, p }) {
      const v = cam(p, now), o = ramp(p.open, 0.25, 1); S.wash(['#0d0a20', '#17112e', '#221838']);
      lens(v, 1, () => { flat(228, '#1c1430'); for (let r = 0; r < 7; r++) for (let n = -12; n < 20; n++) box(n * 46 + (r % 2) * 23, -110 + r * 49, 43, 46, r % 2 ? '#231a3c' : '#271d42', 2);
        if (o > 0.01) { glow(200, 130, 260, 0.9 * o, '255,226,150'); poly([[150, 228], [250, 228], [250 + 130 * o, 420], [150 - 130 * o, 420]], `rgba(255,232,170,${0.55 * o})`); }
        box(142, 38, 116, 192, '#4a3350', 3); box(150, 46, 100, 184, `rgb(${Math.round(lerp(30, 255, o))},${Math.round(lerp(20, 238, o))},${Math.round(lerp(44, 184, o))})`); if (o > 0.1) siddhartha(200, 132, now, { r: 15, bright: 1.5, a: ramp(o, 0.1, 0.6) });
        for (const d of [-1, 1]) { const x = 200 + d * 50, i = x - d * 50 * (1 - 0.84 * o); poly([[x, 46], [i, 46 - o * 7], [i, 230 + o * 7], [x, 230]], '#3a2742'); for (let n = 0; n < 4; n++) limb([[x, 72 + n * 44], [i, 72 + n * 44]], '#5a3f5e', 4); }
        const b = ramp(p.open, 0, 0.25); put(200, 142 + b * b * 100, 1, () => { box(-46, -6, 92, 12, '#a8804a', 3); box(-46, -6, 92, 4, '#d8b070', 2); }, b * 0.5);
        for (const [who, x, f, k] of [['woman', 76, 1, 1], ['man', 110, 1, 0.98], ['child', 134, 1, 0.66], ['oldman', 330, -1, 0.95], ['merchant', 292, -1, 1]]) person(who, x + f * o * 12, 238, { face: f, k, nod: lerp(0.45, -0.1, o), lean: lerp(0.12, 0.02, o), h1: o > 0.3 ? [24, -60 - o * 12] : undefined }); });
      dusky(0.55 * (1 - o));
    },
    /** 老人踩着风回去 */
    wind({ now, p }) {
      const v = cam(p, now), t = p.fly, x = lerp(130, 322, t), y = lerp(236, 84, ramp(t, 0.12, 1)); S.city(v, now, { time: 'dusk' });
      lens(v, 1, () => { crowd(90, 230, 250, 9, 0.85, now, { rows: 2 }); for (let n = 0; n < 9; n++) { const u = u1(now * 0.35 + n / 9), yy = y + 1 + n * 2.4; curve(`rgba(255,244,224,${0.75 * Math.sin(Math.PI * u) * t})`, 3, () => { g.moveTo(x - 190 + u * 150, yy + 10); g.bezierCurveTo(x - 130 + u * 150, yy, x - 90 + u * 150, yy + 13, x - 40 + u * 150, yy); }); } person('asita', x, y, { k: 0.74, lean: 0.18, h1: [22, -52], h2: [-16, -48] }); limb([[x + 16, y + 6], [x + 16, y - 56]], '#8a5a34', 2.8); person('king', 92, 264, { k: 0.86, nod: -0.22, h1: [20, -66], h2: [17, -64] }); });
    },
    /** 妹妹的儿子 */
    hut({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.7 });
      lens(v, 1, () => { leafhut(66, 234, 1.35); rock(268, 236, 1.5); S.deer(410, 238, 1.1, now, -1, 1); person('asita', 262, 215, { face: -1, sit: 1, seat: 18, lean: 0.16 * p.tell + 0.06, nod: 0.12, h1: [lerp(17, 34, p.tell), lerp(-29, -50 - Math.sin(now * 1.6) * 3, p.tell)] }); limb([[300, 234], [306, 152]], '#8a5a34', 3.4); person('nephew', 184, 236, { k: 0.88, sit: 1, seat: 14, legs: 'cross', nod: -0.08, h1: [22, -40], h2: [18, -38] }); });
    },
    /** 放人、送牛 */
    gifts({ s, now, p }) {
      const v = cam(p, now), f = p.free; S.sky('day', v, now, { snow: 1, sun: [330, 26, 17] }); lens(v, 0.7, () => { flat(206, '#a3bf86'); for (let n = 0; n < 9; n++) cow(170 + n * 74, 214, 0.42, now); });
      lens(v, 1, () => { flat(224, '#9cb87a'); S.wall(-600, 20, 232, 128); box(-46, 142, 54, 90, '#4a3a4e', 3); for (let n = 0; n < 5; n++) limb([[-41 + n * 11, 144], [-41 + n * 11, 146 + 84 * (1 - ramp(f, 0, 0.35))]], '#8a7a6a', 3);
        const w = ramp(f, 0.3, 1); for (const [who, d, k] of [['man', 118, 1], ['farmer', 78, 0.98], ['man2', 40, 1]]) { const x = lerp(-22, d, w); if (w > 0.03) { person(who, x, 236, { k, step: w < 0.97 ? now * 6 + d : null, h1: [lerp(8, 18, w), lerp(-40, -90 - Math.sin(now * 4 + d) * 4, w)], h2: [-14, lerp(-40, -84, w)], nod: -0.12 }); } }
        cow(246, 240, 1.1, now); cow(306, 246, 0.6, now, 1, '#e9d5b6', '#c9b08c'); cow(402, 238, 1.05, now, 0, '#d9a878', '#b98858'); cow(460, 246, 0.58, now, 1); cow(560, 240, 1.1, now); cow(700, 240, 1.1, now, 0, '#d9a878', '#b98858'); person('king', 190, 238, { h1: [32, -50] }); if (v.cx > 180) person('brahmin', 352, 240, { k: 0.98, face: -1, h1: [22, -56], h2: [18, -54], nod: 0.2 }); });
    },
    /** 进城 */
    parade({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2) ? 1 : 0; S.street(v, now, { shift: p.x * 0.3, far: () => { crowd(-240, 640, 236, 30, 0.72, now, { rows: 2, cheer: 0.8 }); } });
      lens(v, 1, () => { const X = p.x, st = (o) => (go ? now * 6 + o : null); person('page', X + 104, 250, { k: 0.96, step: st(0), h1: [4, -66], h2: [-4, -66] }); person('page', X - 104, 250, { k: 0.96, step: st(2), h1: [4, -66], h2: [-4, -66] });
        palanquin(X, 250, 1.06, now, () => { person('maya', -10, 2, { k: 0.76, sit: 1, seat: 12, ...{ h1: [20, -36], h2: [16, -32] }, nod: 0.22 }); swaddle(8, -30, 0.8, now); }); oil(X - 58, 164, 0.9, now); oil(X + 52, 164, 0.9, now);
        person('minister', X - 158, 252, { step: st(1) }); person('priest', X - 196, 252, { step: st(3) }); if (p.kx > -320) { person('king', p.kx, 254, { step: moving(p, B, 'kx', 2) ? now * 6 : null, h1: [17, -62], h2: [15, -60] }); } petals(now, 1, undefined, 20); });
    },
    /** 夜里，孩子的床边 */
    night({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.6 });
      lens(v, 1, () => { curtain(214, 60, 108, 172, now, { open: 1, c: '#7a3552', d: '#5c2540' }); for (const u of [230, 306]) limb([[u, 232], [u, 196]], '#d8a045', 4); box(220, 196, 96, 11, '#d8a045', 4); shape('#8a4a6a', () => { g.moveTo(222, 206); g.quadraticCurveTo(268, 226, 314, 206); }); swaddle(268, 190, 1.35, now); person('king', lerp(140, 196, ramp(p.near, 0, 0.8)), 234, { nod: p.nod, lean: 0.03 + 0.12 * p.near, step: p.near > 0.02 && p.near < 0.78 ? now * 4 : null, h1: p.near > 0.7 ? [lerp(8, 30, ramp(p.near, 0.7, 1)), lerp(-40, -42, p.near)] : undefined, breath: Math.sin(now * 1.1) * 0.7 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
