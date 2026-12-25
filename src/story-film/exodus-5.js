// 《出埃及记》第 5 章，「讲成故事」的写法：摩西和亚伦头一次去见法老，结果更糟：草秆不发了，砖照数交，工头挨打，回头怪摩西；摩西去问上帝，没有回答。
// 人是平涂的（people.js），长相在 bible-stage.js，大殿、宫门、砖场在 exodus-stage.js。挨打不画，只画地上的棍子和缺了的砖。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { EXODUS_FOLK, HUTS, PALACE, YARD, exodusStage } from './exodus-stage.js';

const START = {
  gate: { cx: 130, cy: 110, z: 0.72, mx: 196, shut: 0, back: 0 },
  hall: { cx: 60, cy: 150, z: 1, mx: -60, say: 0, palm: 0, point: 0, plead: 0, turn: 0 },
  look: { cx: 200, cy: 150, z: 1.2 },
  order: { cx: 200, cy: 140, z: 0.85, up: 0, down: 0, hand: 0, go: 0 },
  make: { cx: 150, cy: 200, z: 1.7, lift: 0 },
  yard: { cx: 260, cy: 150, z: 1, bx: -260, tell: 0 },
  field: { cx: 200, cy: 130, z: 0.75, pick: 0 },
  late: { cx: 120, cy: 160, z: 1.1, push: 0 },
  count: { cx: 80, cy: 180, z: 1.3, tx: 20, rod: 0, down: 0 },
  plead: { cx: 40, cy: 150, z: 1.1, x: -70, kneel: 0, point: 0, stand: 0, out: 0, wave: 0 },
  road: { cx: 260, cy: 140, z: 0.85, fx: 330, mx: 128, point: 0, pass: 0 },
  bowed: { cx: 200, cy: 150, z: 1.05, bow: 0.2 },
  night: { cx: 200, cy: 110, z: 0.75, up: 0, hand: 0, fade: 0 },
  bush: { cx: 200, cy: 150, z: 1.1, back: 0 },
};
export const BEATS = chain(START, [
  ['摩西和亚伦站在王宫门口', 'gate', 6, { cx: 128, cy: 122, z: 0.86 }],
  ['摩西认得这种门', 'gate', 7, { cx: 90, cy: 112, z: 1.15 }],
  ['放羊的杖', 'gate', 6, { cx: 190, cy: 168, z: 2.1 }],
  ['高高的台子上坐着法老', 'hall', 7, { mx: 118, cx: 206, cy: 140, z: 0.86 }],
  ['他们开口了', 'hall', 7, { cx: 122, cy: 158, z: 1.8, say: 1 }],
  ['臣仆们都不动了', 'hall', 5, { cx: 400, cy: 146, z: 1.25, say: 0 }],
  ['耶和华是谁', 'hall', 6, { cx: 304, cy: 146, z: 2.2 }],
  ['我不认识耶和华', 'hall', 6, { cx: 236, cy: 150, z: 1.25, palm: 1 }],
  ['摩西握紧了杖', 'hall', 7, { cx: 140, cy: 178, z: 2, plead: 1, palm: 0 }],
  ['回去干你们的苦工', 'hall', 6, { cx: 236, cy: 150, z: 1.4, point: 1, plead: 0 }],
  ['他望了一眼殿外', 'look', 7, { cx: 200, cy: 130, z: 0.7 }],
  ['身后的门关上了', 'gate', 6, { cx: 130, cy: 150, z: 1.25, shut: 1, back: 1 }],
  ['把监工和工头都叫来了', 'order', 6, { cx: 210, cy: 140, z: 0.95 }],
  ['交不够数，先找他们', 'order', 7, { cx: 112, cy: 166, z: 1.6 }],
  ['草秆切碎，和进泥里', 'make', 8, { cx: 170, cy: 206, z: 2, lift: 1 }],
  ['你们不要再像以前那样', 'order', 6, { cx: 296, cy: 146, z: 1.8, hand: 1 }],
  ['一个工头等着听下一句', 'order', 6, { cx: 184, cy: 156, z: 2.4, up: 1, hand: 0 }],
  ['他们以前做多少砖', 'order', 6, { cx: 254, cy: 154, z: 1.4, hand: 1, up: 0, down: 1 }],
  ['他们是懒', 'order', 6, { cx: 316, cy: 134, z: 2.6, hand: 0 }],
  ['他要把活加重', 'order', 6, { cx: 170, cy: 140, z: 0.82, go: 1 }],
  ['大家伸着脖子', 'yard', 6, { cx: 190, cy: 160, z: 1.25 }],
  ['来的只有监工', 'yard', 6, { cx: 90, cy: 156, z: 1.3, bx: 60 }],
  ['哪里找得到草秆就到哪里去拿', 'yard', 6, { cx: 112, cy: 160, z: 1.9, tell: 1 }],
  ['只剩地上几根', 'yard', 6, { cx: -70, cy: 206, z: 2.3 }],
  ['走遍埃及全地', 'field', 7, { cx: 220, cy: 150, z: 0.95 }],
  ['手里只有一小把', 'field', 7, { cx: 176, cy: 204, z: 2.6, pick: 1 }],
  ['太阳已经偏西了', 'late', 7, { cx: 130, cy: 160, z: 1.15 }],
  ['监工在后面催', 'late', 7, { cx: 40, cy: 168, z: 1.75, push: 1 }],
  ['监工一排一排地数', 'count', 8, { cx: 210, cy: 190, z: 1.2, tx: 262, rod: 1 }],
  ['挨打的是工头', 'count', 5, { cx: 236, cy: 236, z: 2.7, down: 1 }],
  ['你们昨天、今天为什么', 'count', 6, { cx: 300, cy: 162, z: 1.6 }],
  ['监工自己知道为什么', 'count', 5, { cx: 356, cy: 156, z: 2.5 }],
  ['衣服上的泥都没有擦', 'plead', 6, { cx: 130, cy: 150, z: 1.2, x: 60 }],
  ['他们跪在台阶下面', 'plead', 6, { cx: 200, cy: 150, z: 1, x: 100, kneel: 1 }],
  ['却对我们说『做砖！』', 'plead', 6, { cx: 150, cy: 186, z: 1.9 }],
  ['一个工头指了指背后', 'plead', 6, { cx: 172, cy: 184, z: 2.3, point: 1 }],
  ['你们就是懒', 'plead', 6, { cx: 290, cy: 140, z: 1.85, stand: 1, point: 0 }],
  ['草秆不会给你们，砖却要照数交', 'plead', 6, { cx: 220, cy: 146, z: 1.05, wave: 1 }],
  ['工头们慢慢站起来', 'plead', 6, { cx: 140, cy: 164, z: 1.6, kneel: 0, wave: 0 }],
  ['法老没有松口', 'plead', 7, { cx: 60, cy: 146, z: 0.9, x: -40, out: 1 }],
  ['两个人正站着等他们', 'road', 6, { cx: 200, cy: 136, z: 0.9 }],
  ['摩西迎上去一步', 'road', 6, { cx: 190, cy: 160, z: 1.6, mx: 158, fx: 236 }],
  ['工头没有让他问', 'road', 6, { cx: 210, cy: 158, z: 1.95, point: 1 }],
  ['把刀递到他们手里', 'road', 6, { cx: 188, cy: 146, z: 2.7 }],
  ['工头们从他们身边走过去', 'road', 7, { cx: 90, cy: 150, z: 1.1, point: 0, pass: 1, fx: -90 }],
  ['还低头下拜', 'bowed', 7, { cx: 200, cy: 160, z: 1.35, bow: 1 }],
  ['天黑了', 'night', 7, { cx: 200, cy: 128, z: 0.95 }],
  ['你为什么让这百姓受害', 'night', 6, { cx: 190, cy: 160, z: 2, up: 1 }],
  ['在烧不坏的荆棘前面', 'bush', 7, { cx: 190, cy: 158, z: 1.5, back: 1 }],
  ['自从我到法老那里', 'night', 7, { cx: 214, cy: 150, z: 1.5, hand: 1 }],
  ['他说完了。四周很黑', 'night', 8, { cx: 200, cy: 96, z: 0.7, hand: 0, fade: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, EXODUS_FOLK), X = exodusStage(S, K), { poly, limb, box, oval, glow, lens, person, blaze, cam, flat, sky, above, staff, wheat, rock, bush, palm } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.14 : null; };
  /** 摩西拿着杖。手在杖上 hy 高 */
  const moses = (x, y, { face = 1, hy = -52, ...o } = {}) => { staff(x + face * 18, y, 96, 0); person('mosesold', x, y, { face, h1: [18, hy], ...o }); };
  const breathe = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.7;
  /** 工头跪下：n 0–1 */
  const knee = (who, x, y, q, o = {}) => person(who, x, y, { sit: q, seat: lerp(24, 17, q), legs: q > 0.5 ? 'cross' : 'front', lean: 0.24 * q, nod: 0.16 * q, h1: q > 0.4 ? [26, -44] : null, h2: q > 0.4 ? [23, -40] : null, ...o });
  const court = (now, x0 = 412) => { person('official', x0 + 60, PALACE.floor, { face: -1, breath: breathe(now, 1) }); person('xguard', x0 + 98, PALACE.floor, { face: -1, h1: [14, -56] }); limb([[x0 + 84, PALACE.floor], [x0 + 84, 130]], '#c9a26a', 3); };

  return {
    gate({ now, p }) {
      const v = cam(p, now); X.river(v, now, { time: 'day' });
      lens(v, 1, () => {
        // 门扇：关上
        if (p.shut > 0.02) { const w = 24.5 * p.shut; for (const f of [-1, 1]) { box(f < 0 ? 10 - 24.5 : 10 + 24.5 - w, 128, w, 102, '#7a4a30'); limb([[f < 0 ? 10 - 24.5 : 10 + 24.5 - w, 160], [f < 0 ? 10 - 24.5 + w : 34.5, 160]], '#c98a3c', 3); limb([[f < 0 ? 10 - 24.5 : 10 + 24.5 - w, 200], [f < 0 ? 10 - 24.5 + w : 34.5, 200]], '#c98a3c', 3); } }
        person('xguard', -50, 240, { h1: [16, -56] }); limb([[-34, 240], [-34, 128]], '#c9a26a', 3); person('xguard', 70, 240, { face: 1, h1: [16, -56] }); limb([[86, 240], [86, 128]], '#c9a26a', 3);
        const b = ramp(p.back, 0, 1), x = p.mx - 26 * Math.sin(Math.PI * b), f = p.back > 0.5 ? 1 : -1, st = gait('gate', x + b * 40); person('aaron', x + 44, 244, { face: f, step: st, nod: 0.18 * b, breath: breathe(now) }); moses(x, 246, { face: f, step: st, nod: 0.24 * b });
      });
    },
    hall({ s, now, p, B }) {
      const v = cam(p, now); X.palace(v, now);
      lens(v, 1, () => {
        court(now); person('official', 30, 236, { breath: breathe(now, 2) }); const f = p.point;
        X.king({ h1: p.point > 0.05 ? [lerp(17, 42, f), lerp(-38, -66, f)] : p.palm > 0.05 ? [lerp(17, 32, p.palm), lerp(-38, -72, p.palm)] : null, lean: 0.12 * f, breath: breathe(now) });
        const st = gait('hall', p.mx), a = p.say, q = p.plead; person('aaron', p.mx + 34, 240, { step: st, h1: a > 0.05 || q > 0.05 ? [lerp(8, 30, Math.max(a, q)), lerp(-42, -60 + Math.sin(now * 2.4) * 3, Math.max(a, q))] : null, h2: q > 0.05 ? [lerp(4, 26, q), lerp(-42, -54, q)] : null, lean: 0.16 * q, breath: breathe(now) });
        moses(p.mx - 10, 246, { step: st, h2: q > 0.05 ? [17, -62] : null, nod: 0.1 * p.point, breath: breathe(now, 3) });
      });
    },
    look({ now, p }) { const v = cam(p, now); X.brickyard(v, now, { time: 'noon', straw: 1 }); lens(v, 0.86, () => X.toilers(-360, 760, 236, 24, now, { k: 1.25, seed: 7, spread: 34 })); },
    order({ now, p }) {
      const v = cam(p, now); X.palace(v, now, { lamps: 1, night: 0.4 });
      lens(v, 1, () => {
        court(now); X.king({ h1: p.hand > 0.05 ? [lerp(17, 36, p.hand), lerp(-38, -62 + Math.sin(now * 2) * 2, p.hand)] : null, breath: breathe(now) });
        const g0 = p.go * 150, st = gait('order', -g0), f = p.go > 0.3 ? -1 : 1, d = p.down * 0.4;
        for (const [w, x] of [['taskmaster', 6], ['taskmaster', 40]]) { X.rod(x - g0 + f * 14, 238 - 50, 44, 0.15 * f); person(w, x - g0, 238, { face: f, step: st, h1: [14, -50] }); }
        person('foreman3', 84 - g0, 240, { face: f, step: st, nod: 0.3 + d * 0.4 }); person('foreman2', 126 - g0, 242, { face: f, step: st, nod: 0.3 + d * 0.4 });
        person('foreman', 178 - g0, 244, { face: f, step: st, nod: 0.3 - 0.52 * p.up + d, breath: breathe(now) });
      });
    },
    make({ now, p }) {
      // 一块砖怎么来的：草秆、泥、木模，模子提起来，砖留在地上
      const v = cam(p, now); X.brickyard(v, now, { time: 'day', rows: 0, crowd: 0 });
      lens(v, 1, () => {
        X.straw(92, 250, 0.9); for (let n = 0; n < 4; n++) X.brick(262 + n * 34, 252, 1, 0.5 - n * 0.16);
        oval(222, 262, 34, 5, 'rgba(70,40,30,.3)'); const l = ramp(p.lift, 0.35, 0.9); X.brick(218, 260, 1.2, 1);
        const my = 260 - 30 * l; person('slave', 164, 254, { sit: 1, seat: 15, legs: 'cross', lean: 0.5, nod: 0.3, h1: [40, my - 254 - 5], h2: [34, my - 254 - 9] }); X.mould(220, my + 1, 1.3, l < 0.2 ? 1 : 0);
        poly([[84, 268], [96, 254], [118, 250], [138, 256], [148, 268]], '#6b4532'); for (let n = 0; n < 9; n++) limb([[94 + n * 5.4, 264 - (n % 3) * 4], [101 + n * 5.4, 261 - (n % 3) * 4]], '#e2b95c', 1.6);
      });
    },
    yard({ now, p }) {
      const v = cam(p, now); X.brickyard(v, now, { time: 'day', straw: 0, work: 0 });
      lens(v, 1, () => {
        for (const [w, x, y, k] of [['slave2', 118, 238, 1], ['slavewoman', 172, 240, 1], ['slaveold', 222, 238, 1], ['slave', 268, 242, 1], ['slavechild', 146, 250, 0.62], ['slave2', 316, 240, 1]]) person(w, x, y, { k, face: -1, nod: p.tell > 0.3 ? 0.25 * p.tell : -0.1, lean: p.bx < 0 ? 0.08 : 0, breath: breathe(now, x) });
        const t = p.tell; X.rod(p.bx + 16, 244 - 48, 46, lerp(0.2, 0.9, t * 0.3)); person('taskmaster', p.bx, 244, { step: gait('yard', p.bx), h1: [16, -48], h2: t > 0.05 ? [lerp(0, 34, t), lerp(-40, -66, t)] : null });
      });
    },
    field({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 14, 16], hills: ['#cdb07a', '#bb9a62'], y: 194 });
      lens(v, 0.55, () => { box(-1500, 196, 3400, 900, '#d9b566'); for (const [x, k] of [[-120, 0.7], [40, 0.6], [372, 0.66], [520, 0.7]]) palm(x, 198, k, now); X.toilers(-500, 900, 202, 16, now, { k: 0.62, seed: 90, spread: 6 }); });
      lens(v, 1, () => {
        flat(222, '#c99a4c'); for (let r = 0; r < 4; r++) wheat(-620 + r * 4, 1000, 226 + r * 17, 26 + r * 3, now, 9999);
        for (const [x, y, f, a] of [[-60, 226, 1, 3], [40, 224, -1, 3], [282, 226, 1, 3], [350, 230, -1, 1], [440, 226, -1, 3]]) X.mite(x, y, 1.7, ['#a08a6e', '#8d8296', '#c2ab84'][Math.abs(x) % 3], now, a, f);
        person('slavewoman', 300, 244, { face: -1, lean: 0.95, nod: 0.3, h1: [34, -16 + Math.sin(now * 2) * 4], h2: [30, -14] });
        const q = p.pick, l = lerp(0.95, 0.12, q); person('slavechild', 170, 246, { k: 0.72, lean: l, nod: lerp(0.3, 0.42, q), h1: [lerp(34, 24, q), lerp(-8, -52, q)], h2: [lerp(30, 21, q), lerp(-10, -48, q)] }); const hx = 170 + lerp(34, 24, q) * 0.72, hy = 246 + lerp(-8, -52, q) * 0.72; for (let n = 0; n < 5; n++) limb([[hx - 7 + n * 0.8, hy + 6], [hx - 11 + n * 3, hy - 13 - (n % 2) * 3]], n % 2 ? '#d6a848' : '#b98a34', 1.8);
        for (let r = 0; r < 2; r++) wheat(-620, 1000, 262 + r * 18, 34, now, 9999);
      });
    },
    late({ now, p }) {
      const v = cam(p, now); X.brickyard(v, now, { time: 'dusk', straw: 0.12, work: 1, rows: 1 });
      lens(v, 1, () => {
        // 泥坑里踩泥的，后面脱砖的
        for (const [w, x, n] of [['slave', 14, 0], ['slave2', 78, 2], ['slavewoman', 116, 4]]) person(w, x, 246 - Math.max(0, Math.sin(now * 3 + n)) * 2, { step: now * 3 + n, lean: 0.18, nod: 0.25, face: n === 2 ? -1 : 1 }); oval(66, 250, 80, 7, 'rgba(92,52,48,.92)');
        const cx = 196 + Math.sin(now * 0.6) * 4; person('foreman', 178, 252, { sit: 1, seat: 15, legs: 'cross', lean: 0.55, nod: 0.3, h1: [40 + Math.sin(now * 2.2) * 5, -6], h2: [34, -8] }); X.mould(cx + 26, 256, 1.1, 1); X.straw(150, 262, 0.55, 6);
        const f = 1, t = p.push; X.rod(-52 + 18, 248 - lerp(48, 66, t), 48, lerp(0.2, 0.75, t)); person('taskmaster', -52, 248, { face: f, lean: 0.12 * t, h1: [18, lerp(-48, -66, t)] });
      });
    },
    count({ now, p }) {
      const v = cam(p, now); X.brickyard(v, now, { time: 'day', straw: 0, work: 0.2, rows: 0 });
      lens(v, 1, () => {
        const t = p.tx, st = gait('count', t); if (p.down < 0.5) X.rod(t + 17, 236 - 40, 44, 1.9 * p.rod); person('taskmaster', t, 236, { step: st, nod: 0.3 * (1 - p.down), h1: p.down < 0.5 ? [17, -40] : [30, -62] });
        for (const [w, x, y] of [['foreman3', 404, 238], ['foreman2', 370, 240], ['foreman', 334, 242]]) person(w, x, y, { face: -1, nod: 0.28 + 0.22 * p.down, lean: 0.1 + 0.12 * p.down, h1: [lerp(8, 13, p.down), -46], h2: [lerp(4, 10, p.down), -44], breath: breathe(now, x) });
        for (let n = 0; n < 10; n++) X.brick(24 + n * 32, 254, 1.05, 0.1 + RN[n] * 0.2);
        for (let n = 0; n < 10; n++) { const x = 32 + n * 32; if (n < 4) X.brick(x, 276, 1.15, 0.45); else { poly([[x - 15, 276], [x - 11, 270], [x + 18, 270], [x + 15, 276]], 'rgba(90,52,36,.38)'); } }
        if (p.down > 0.3) { oval(248, 264, 34, 3, 'rgba(70,40,30,.3)'); limb([[214, 265], [284, 258]], '#5a3a28', 4.4); limb([[214, 265], [224, 264]], '#c98a3c', 4.6); }
      });
    },
    plead({ now, p }) {
      const v = cam(p, now); X.palace(v, now);
      lens(v, 1, () => {
        court(now); const u = p.stand, w = p.wave;
        // 法老站起来：从宝座上直起身
        person('pharaoh', lerp(PALACE.seat, 306, u), PALACE.dais, { face: -1, sit: 1 - u, seat: PALACE.sitH, lean: 0.1 * u, h1: w > 0.05 ? [lerp(17, 40, w), lerp(-60, -74, w)] : u > 0.05 ? [lerp(17, 34, u), lerp(-38, -64 + Math.sin(now * 3) * 2, u)] : null });
        const f = p.out > 0.3 ? -1 : 1, st = gait('plead', p.x), k = p.kneel;
        knee('foreman3', p.x - 34, 240, k, { face: f, step: k < 0.1 ? st : null, breath: breathe(now) }); knee('foreman2', p.x + 14, 243, k, { face: f, step: k < 0.1 ? st : null, breath: breathe(now, 1) });
        const q = p.point, sh = u * k; knee('foreman', p.x + 80, 246, k, { face: f, step: k < 0.1 ? st : null, breath: breathe(now, 2), nod: k * 0.16 + 0.3 * sh, h1: k > 0.4 ? [lerp(28, 20, sh), lerp(-48, -30, sh)] : null, h2: q > 0.05 ? [lerp(23, -24, q), lerp(-40, -84, q)] : k > 0.4 ? [23, -36] : null });
        for (const [x, y] of [[p.x - 38, 226], [p.x + 10, 230], [p.x + 76, 233]]) if (k < 0.3) oval(x, y, 3, 4, '#6b4532');
      });
    },
    road({ now, p }) {
      // 宫门外的大路，门在右边
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 150, 19], hills: ['#9a5f6e', '#7e4c5e'], y: 200 });
      lens(v, 0.6, () => { box(-1500, 204, 3400, 900, '#a86a4c'); for (const [x, k] of [[-160, 0.7], [-20, 0.62], [52, 0.7], [210, 0.6]]) palm(x, 208, k, now); });
      lens(v, 1, () => {
        flat(226, '#9a5f48'); poly([[320, 230], [390, 230], [300, 420], [-300, 420]], 'rgba(214,150,104,.35)'); X.pylon(354, 232, 1, now, 'dusk', 0.6);
        const st = gait('roadF', p.fx), pa = p.pass, q = p.point; person('foreman3', p.fx + 82, 238, { face: -1, step: st, nod: 0.2 }); person('foreman2', p.fx + 44, 236, { face: -1, step: st, nod: 0.15 });
        if (pa > 0.02) person('foreman', p.fx, 236, { face: -1, step: st, nod: 0.2 });
        const sm = gait('roadM', p.mx); person('aaron', p.mx - 44, 242, { face: pa > 0.6 ? -1 : 1, nod: 0.2 * q + 0.15 * pa, breath: breathe(now) }); moses(p.mx, 246, { face: pa > 0.6 ? -1 : 1, step: sm, nod: 0.12 * q, h2: q < 0.3 && pa < 0.1 && p.mx > 140 ? [18, -60] : null, breath: breathe(now, 1) });
        if (pa <= 0.02) person('foreman', p.fx, 247, { face: -1, step: st, lean: 0.12 * q, h1: q > 0.05 ? [lerp(8, 40, q), lerp(-42, -66 + Math.sin(now * 5) * 1.6, q)] : null });
      });
    },
    bowed({ now, p }) {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'dawn' });
      lens(v, 1, () => { person('aaron', 322, 240, { face: -1, h1: [24, -58] }); moses(352, 244, { face: -1 }); for (const [w, x, y, d] of [['slaveold', 60, 240, 0], ['slavewoman', 120, 238, 0.1], ['foreman2', 180, 240, 0.05], ['foreman', 236, 246, 0], ['slave', 20, 252, 0.12], ['slave2', 148, 256, 0.08]]) X.bowing(w, x, y, cl(p.bow * 1.15 - d)); });
    },
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#232a56', '#1c224a'], y: 196 });
      lens(v, 0.5, () => { box(-1500, 200, 3400, 900, '#1a1f40'); X.toilers(20, 180, 210, 7, now, { k: 0.6, time: 'night', seed: 12, spread: 4 }); X.toilers(236, 420, 210, 8, now, { k: 0.6, time: 'night', seed: 60, spread: 4 }); for (const x of [44, 134, 262, 366]) blaze(x, 212, 8, 12, now); });
      lens(v, 1, () => { flat(228, '#12152f'); for (const [x, k] of [[-60, 1], [310, 1.2], [356, 0.7], [520, 1.3]]) rock(x, 234, k, '#2a2c52', '#1e2040'); glow(206, 190, 80, 0.16, '150,170,230'); const u = p.up, h = p.hand; moses(200, 240, { nod: 0.3 - 0.62 * u, lean: -0.05 * u, h2: h > 0.05 ? [lerp(0, 34, h), lerp(-40, -58, h)] : null, breath: breathe(now) }); });
      X.dim(0.22 * p.fade, '6,8,26');
    },
    bush({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#3a3460', '#2c2850'], y: 190 });
      lens(v, 1, () => { flat(226, '#3f2c46'); for (const [x, k] of [[330, 1.2], [20, 0.9], [-120, 1.4], [470, 1]]) rock(x, 234, k, '#6a4a5c', '#50384c'); above(262, 226, 0.8, now, '255,206,130'); limb([[262, 234], [258, 210]], '#5a3a28', 5); limb([[260, 218], [244, 200]], '#5a3a28', 3); limb([[260, 214], [280, 196]], '#5a3a28', 3); bush(262, 218, 1.7, '#6f8a4a'); blaze(262, 230, 74, 104, now);
        const b = p.back; staff(96, 240, 0.1, 0); limb([[104, 246], [150, 243]], '#8a5a34', 3); person('mosesold', 148 - 14 * b, 240, { lean: -0.1 * b, nod: 0.2, h1: [lerp(14, 26, b), lerp(-46, -76, b)], h2: [lerp(8, 24, b), lerp(-44, -62, b)] }); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
