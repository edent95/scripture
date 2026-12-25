// 《出埃及记》第 6 章，「讲成故事」的写法：上帝回答了，一句一句应许；摩西带回去讲，百姓累得听不进；中间一段家谱画成灯下数石子；最后他又说自己嘴唇不灵。
// 人是平涂的（people.js），长相在 bible-stage.js，宫门、砖场、土屋在 exodus-stage.js；上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EXODUS_FOLK, HUTS, exodusStage } from './exodus-stage.js';

const MORE = {
  ...EXODUS_FOLK,
  amram: { ...FOLK.brother, top: '#7f8a6a', cloth: '#7f8a6a', shade: '#626c50', sash: '#d9c08a' }, jochebed: { ...FOLK.woman2, top: '#8a6aa0', cloth: '#8a6aa0', shade: '#6b507e', wrap: '#cdb9d8', band: '#8a6aa0' },
  elisheba: { ...FOLK.woman, top: '#4f8a78', cloth: '#4f8a78', shade: '#3a6b5c', wrap: '#b4d6c8', band: '#4f8a78' }, son1: { ...FOLK.brother2, beard: undefined, top: '#c98a4a', cloth: '#c98a4a', shade: '#a56c34' }, son2: { ...FOLK.benjamin, top: '#7f9fb8', cloth: '#7f9fb8', shade: '#5f7f98' }, son3: { ...FOLK.benjamin, top: '#a86a7a', cloth: '#a86a7a', shade: '#86505f' }, son4: { ...FOLK.benjamin, top: '#8fa86a', cloth: '#8fa86a', shade: '#6d8450' },
};
const START = {
  night: { cx: 200, cy: 96, z: 0.7, on: 0, turn: 0, say: 0 },
  gate: { cx: 160, cy: 110, z: 0.72, beam: 0, mx: 226, ax: 420, lip: 0 },
  throne: { cx: 230, cy: 140, z: 0.95 },
  tents: { cx: 60, cy: 150, z: 1.2, on: 0 },
  trek: { cx: 200, cy: 150, z: 0.9, go: 0 },
  mud: { cx: 100, cy: 170, z: 1.5, on: 0 },
  leave: { cx: 120, cy: 150, z: 1, go: 0, on: 0.4, lx: 330 },
  land: { cx: 160, cy: 120, z: 1.15 },
  lane: { cx: 110, cy: 140, z: 0.8, mx: -190, say: 0, wx: 470, rise: 0, tx: 640, go: 0, back: 0 },
  lane2: { cx: 250, cy: 146, z: 1.25, mx: 190, say: 0.4, wx: -400, rise: 0, tx: 640, go: 0, back: 0 },
  bowed: { cx: 200, cy: 160, z: 1.1, bow: 0.5 },
  road: { cx: 200, cy: 130, z: 0.8, on: 0, lip: 0, ax: -200 },
  room: { cx: 200, cy: 140, z: 0.95, n: 0, look: 0, two: 0 }, room2: { cx: 206, cy: 180, z: 1.5, n: 13, look: 0, two: 0 },
  kin: { cx: 200, cy: 150, z: 1.1 }, sons: { cx: 130, cy: 150, z: 1.2 }, stones: { cx: 200, cy: 130, z: 0.8 },
};
export const BEATS = chain(START, [
  ['摩西还站在黑地里', 'night', 6, { cx: 200, cy: 130, z: 1.05 }],
  ['夜空亮了', 'night', 7, { cx: 200, cy: 112, z: 0.85, on: 1 }],
  ['现在你要看见我怎样对付', 'night', 7, { cx: 204, cy: 156, z: 1.9 }],
  ['一只强有力的手逼着放他们走', 'gate', 8, { cx: 90, cy: 120, z: 0.95, beam: 1 }],
  ['那个人连三天都不肯放', 'throne', 6, { cx: 310, cy: 146, z: 1.9 }],
  ['讲起了很久以前的三个人', 'tents', 7, { cx: 70, cy: 156, z: 1.6 }],
  ['他的孙子雅各', 'tents', 7, { cx: 370, cy: 156, z: 1.35 }],
  ['是「全能的上帝」这个名字', 'tents', 7, { cx: 200, cy: 130, z: 0.85, on: 1 }],
  ['脚下是别人的地', 'trek', 8, { cx: 210, cy: 150, z: 1.15, go: 1 }],
  ['上帝和他们立了约', 'tents', 7, { cx: 60, cy: 146, z: 1.9, on: 1 }],
  ['他们的后代现在在埃及踩泥', 'mud', 7, { cx: 70, cy: 178, z: 1.65 }],
  ['听见了以色列人的呻吟', 'mud', 7, { cx: 130, cy: 130, z: 0.9, on: 1 }],
  ['远处砖场的火光还亮着', 'night', 6, { cx: 176, cy: 160, z: 2.2, on: 0.5, turn: 1 }],
  ['要摩西一句一句带回去', 'night', 6, { cx: 200, cy: 136, z: 1.3, on: 1, turn: 0 }],
  ['从埃及人的重担底下领出来', 'leave', 8, { cx: 170, cy: 146, z: 0.95, go: 1 }],
  ['伸出来的膀臂', 'leave', 7, { cx: 250, cy: 190, z: 1.7, lx: 250, on: 1 }],
  ['收作我的百姓', 'leave', 7, { cx: 290, cy: 124, z: 0.8, on: 1, lx: 330 }],
  ['还有那块地', 'land', 8, { cx: 220, cy: 140, z: 0.85 }],
  ['摩西嘴里跟着念', 'night', 6, { cx: 208, cy: 148, z: 2.6, say: 1, on: 0.8 }],
  ['摩西往以色列人住的土屋走', 'lane', 7, { cx: 120, cy: 140, z: 0.85, mx: 110 }],
  ['巷子里已经有人了', 'lane', 6, { cx: 280, cy: 160, z: 1.3, mx: 170 }],
  ['把那些话照样说了', 'lane', 7, { cx: 200, cy: 158, z: 1.8, say: 1, mx: 190 }],
  ['头上顶着空筐', 'lane', 7, { cx: 160, cy: 146, z: 1.45, wx: 80 }],
  ['手撑着膝盖，喘气', 'lane', 6, { cx: 330, cy: 186, z: 2.3 }],
  ['上一次听见这样的话', 'bowed', 7, { cx: 190, cy: 176, z: 1.6, bow: 1 }],
  ['因为喘不过气来', 'lane2', 7, { cx: 250, cy: 150, z: 1.05, say: 0.4 }],
  ['棍子在墙上敲了两下', 'lane2', 6, { cx: 400, cy: 156, z: 1.45, tx: 452, rise: 1, say: 0 }],
  ['巷子空了', 'lane2', 8, { cx: 190, cy: 136, z: 0.85, go: 1, tx: 760, back: 1 }],
  ['你进去对埃及王法老说', 'road', 7, { cx: 180, cy: 130, z: 0.95, on: 1 }],
  ['没有往前走', 'road', 6, { cx: 230, cy: 130, z: 1.15, on: 0.2 }],
  ['以色列人都不听我的', 'road', 6, { cx: 146, cy: 156, z: 1.9 }],
  ['他摸了摸自己的嘴', 'road', 6, { cx: 144, cy: 156, z: 2.9, lip: 1 }],
  ['命令是下给两个人的', 'road', 7, { cx: 140, cy: 140, z: 1.25, on: 1, lip: 0, ax: 78 }],
  ['数家里的名字给孩子听', 'room', 7, { cx: 200, cy: 176, z: 1.6, n: 2 }],
  ['老人从老大流便数起', 'room', 7, { cx: 204, cy: 226, z: 2.7, n: 10 }],
  ['他慢了下来', 'room', 7, { cx: 176, cy: 202, z: 2.2, n: 13 }],
  ['暗兰的妻子叫约基别', 'kin', 7, { cx: 210, cy: 170, z: 1.5 }],
  ['孩子问', 'room2', 5, { cx: 258, cy: 186, z: 2.4, look: 1 }],
  ['亚伦娶了以利沙巴', 'sons', 7, { cx: 210, cy: 150, z: 1.1 }],
  ['都活到了一百三十多岁', 'stones', 8, { cx: 200, cy: 160, z: 1.3 }],
  ['就是这个摩西和亚伦', 'room2', 7, { cx: 206, cy: 224, z: 3, two: 1 }],
  ['又回到摩西那里', 'gate', 6, { cx: 200, cy: 130, z: 0.9 }],
  ['我对你说的一切话', 'gate', 7, { cx: 226, cy: 140, z: 1.35, beam: 1 }],
  ['灯已经点起来了', 'gate', 6, { cx: 40, cy: 150, z: 1.4, beam: 0 }],
  ['人，法老怎么会听我呢', 'gate', 6, { cx: 222, cy: 160, z: 2.5, lip: 1 }],
  ['两个人一起对着那扇门', 'gate', 8, { cx: 150, cy: 128, z: 0.82, lip: 0, ax: 268 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), X = exodusStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, oil, cam, flat, sky, above, staff, rock, palm, tent, sheep, camel, wheat, tree, wash, jar, ridge } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.14 : null; };
  const moses = (x, y, { face = 1, hy = -52, ...o } = {}) => { staff(x + face * 18, y, 96, 0); person('mosesold', x, y, { face, h1: [18, hy], ...o }); };
  /** 近的那只手摸嘴，远的那只扶着杖 */
  const lipHand = (q) => (q > 0.05 ? { h1: [lerp(17, 15, q), lerp(-52, -90, q)], h2: [18, -52] } : {});
  const breathe = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.7;
  const basket = (x, y, k = 1) => put(x, y, k, () => { poly([[-17, -14], [17, -14], [12, 0], [-12, 0]], '#a8743f'); limb([[-17, -14], [17, -14]], '#d9a868', 3.4); for (const u of [-8, 0, 8]) limb([[u * 1.2, -12], [u, -1]], '#7d5230', 1.4); });

  const D = {
    /** 第 5 章最后那个地方：同一片黑地，光来了 */
    night({ now, p }) {
      const v = cam(p, now), a = p.on; sky('night', v, now, { hills: ['#232a56', '#1c224a'], y: 196 });
      lens(v, 0.5, () => { box(-1500, 200, 3400, 900, '#1a1f40'); X.toilers(20, 180, 210, 7, now, { k: 0.6, time: 'night', seed: 12, spread: 4 }); X.toilers(236, 420, 210, 8, now, { k: 0.6, time: 'night', seed: 60, spread: 4 }); for (const x of [44, 134, 262, 366]) blaze(x, 212, 8, 12, now); });
      lens(v, 1, () => { flat(228, X.mix('#12152f', '#3a3658', a * 0.7)); above(204, 236, a, now); for (const [x, k] of [[-60, 1], [310, 1.2], [356, 0.7], [520, 1.3]]) rock(x, 234, k, X.mix('#2a2c52', '#5a5470', a * 0.6), '#1e2040'); if (a > 0.05) oval(204, 243, 70, 7, `rgba(255,236,190,${0.2 * a})`); glow(206, 190, 80, 0.14 * (1 - a), '150,170,230'); const u = a * (1 - p.turn) * (1 - 0.7 * p.say), f = p.turn > 0.5 ? -1 : 1; moses(200, 240, { face: f, nod: -0.06 - 0.32 * u, lean: -0.04 * u, h2: p.say > 0.1 ? [16, -58] : null, breath: breathe(now) }); });
    },
    /** 河边的宫门，夜里。摩西从右边看着门 */
    gate({ now, p, B }) {
      const v = cam(p, now); X.river(v, now, { time: 'night', lit: 0.9, boats: 0 });
      const alone = B.at.startsWith('一只');
      lens(v, 1, () => { above(alone ? 10 : p.mx, alone ? 236 : 240, p.beam * (alone ? 1.1 : 0.8), now); person('xguard', -50, 240, { h1: [16, -56] }); limb([[-34, 240], [-34, 128]], '#c9a26a', 3); person('xguard', 72, 240, { h1: [16, -56] }); limb([[88, 240], [88, 128]], '#c9a26a', 3); if (alone) return; if (p.ax < 410) person('aaron', p.ax, 243, { face: -1, step: gait('ga', p.ax), breath: breathe(now, 2) }); moses(p.mx, 247, { face: -1, nod: 0.12 * p.lip, ...lipHand(p.lip), breath: breathe(now) }); });
    },
    throne({ now, p }) { const v = cam(p, now); X.palace(v, now, { night: 1 }); lens(v, 1, () => { person('official', 474, 240, { face: -1 }); X.king({ h1: [30, -70 + Math.sin(now * 1.6) * 1.5], breath: breathe(now) }); }); },
    /** 迦南：三顶帐棚，三个人 */
    tents({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 146, 18], hills: ['#8a6a7e', '#77586a'], y: 194 });
      lens(v, 0.6, () => { box(-1500, 200, 3400, 900, '#a98a5e'); for (const x of [-160, 140, 250, 460]) tree(x, 206, 0.6, '#6f8a5a', '#57704a'); });
      lens(v, 1, () => { flat(226, '#b08a58'); for (let n = 0; n < 30; n++) limb([[-500 + n * 46, 250 + RN[n] * 30], [-496 + n * 46, 244 + RN[n] * 30]], '#8f9a5a', 2); above(60, 236, p.on, now); above(230, 236, p.on * 0.5, now); above(400, 236, p.on * 0.5, now);
        tent(-6, 232, 1, 0.7); tent(176, 230, 0.86, 0.6, '#5a4038', '#432f2a'); tent(480, 232, 1, 0.7, '#4f4450', '#3a323c'); sheep(130, 242, 1, now, '#f2ead9', 1, 1); sheep(292, 240, 0.9, now, '#e6dcc6', -1); sheep(318, 246, 1, now, '#f2ead9', 1, 1);
        const up = -0.3 * p.on; staff(96, 240, 90, 0); person('abraham', 78, 240, { h1: [18, -50], nod: up, breath: breathe(now) }); person('isaacold', 246, 240, { nod: up, breath: breathe(now, 1) }); staff(394, 242, 90, 1); person('jacobold', 376, 242, { h1: [18, -50], nod: up, breath: breathe(now, 2) }); });
    },
    trek({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 20, 15], hills: ['#a99a78', '#968560'], y: 196 });
      lens(v, 0.6, () => { box(-1500, 202, 3400, 900, '#c4a873'); for (let n = -5; n < 9; n++) tree(n * 130 + 20 - now * 5, 208, 0.5 + RN[n + 9] * 0.2, '#7f9460', '#66794c'); });
      lens(v, 1, () => { flat(228, '#c9a468'); for (let n = 0; n < 16; n++) { const x = ((n * 90 - now * 26) % 1440 + 1440) % 1440 - 520; rock(x, 262 + (n % 3) * 10, 0.3, '#a98a5e', '#8f7048'); } const st = now * 4.4;
        camel(150, 240, 1.05, now, { load: 1, go: 1 }); camel(20, 240, 1, now + 1, { load: 1, go: 1, c: '#b88850', d: '#97703e' }); staff(262, 242, 92, 0); person('abraham', 244, 242, { step: st, h1: [18, -52] }); person('sarah', 290, 240, { step: st + 1.6 }); person('isaac', 336, 243, { step: st + 3, k: 0.86 }); for (const [x, n] of [[-60, 0], [-92, 1], [-124, 2], [88, 3]]) sheep(x, 250 + (n % 2) * 6 - Math.abs(Math.sin(now * 5 + n)) * 2, 1, now + n); S.dust(256, now, 0.12); });
    },
    mud({ now, p }) {
      const v = cam(p, now); X.brickyard(v, now, { time: 'night', straw: 0.05, rows: 2, work: 1 });
      lens(v, 1, () => { above(100, 236, p.on, now); for (const x of [-66, 206]) blaze(x, 240, 16, 24, now); for (const [w, x, n, f] of [['slaveold', -20, 0, 1], ['slave', 38, 2, 1], ['slavewoman', 104, 4, -1], ['slave2', 158, 1, -1]]) person(w, x, 246 - Math.max(0, Math.sin(now * 2.2 + n)) * 2, { step: now * 2.2 + n, face: f, lean: 0.24, nod: 0.36, breath: Math.sin(now * 2.6 + n) }); oval(66, 251, 104, 7, 'rgba(48,36,60,.94)'); });
    },
    /** 应许的样子：人从门里走出来，担子留在地上 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [380, 148, 24], hills: ['#a9788a', '#8f6276'], y: 196 });
      lens(v, 0.6, () => { box(-1500, 202, 3400, 900, '#c48e68'); X.toilers(60, 700, 208, 20, now, { k: 0.75, work: 0, seed: 30, spread: 10 }); });
      lens(v, 1, () => { flat(226, '#c08a5c'); above(p.lx, 236, p.on, now); X.pylon(-120, 230, 1, now, 'dawn'); const d = p.go * 120, st = gait('leave', d);
        for (const [x, y, k] of [[34, 246, 1], [66, 256, 1.1], [4, 262, 1]]) basket(x, y, k); X.stack(84, 250, 2, 2, 0.8); X.rod(110, 262, 44, 1.5);
        for (const [w, x, y, k] of [['slavewoman', 80, 238, 1], ['slave', 40, 240, 1], ['foreman3', 118, 240, 1], ['slavechild', 150, 246, 0.62], ['foreman', 180, 242, 1], ['slave2', 222, 238, 1], ['woman2', 258, 243, 1]]) person(w, x + d, y, { k, step: st == null ? null : st + x, nod: -0.12 * p.on, breath: breathe(now, x) }); });
    },
    land({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 24, 17], hills: ['#8fb08a', '#7a9f72'], y: 180 });
      lens(v, 0.6, () => { S.ridge(200, 16, '#8aa860', 0.02, 2); for (const x of [-220, -90, 30, 260, 350, 500]) tree(x, 206, 0.7, '#5f9058', '#4a7548'); });
      lens(v, 1, () => { flat(224, '#a3b465'); g2(); wheat(-560, 150, 238, 46, now); for (const [x, k] of [[260, 1.05], [360, 0.9]]) tree(x, 236, k, '#6f9a5a', '#587f48'); put(306, 262, 1, () => { poly([[-90, -4], [90, -10], [120, 4], [-60, 12]], '#5aa0b4'); limb([[-50, 0], [-20, -1]], 'rgba(240,250,250,.7)', 2); limb([[20, 1], [54, -2]], 'rgba(240,250,250,.7)', 2); }); wheat(-560, 120, 272, 52, now); for (const [x, f] of [[208, 1], [232, -1], [400, -1]]) sheep(x, 246, 0.9, now, '#f6efe0', f, 1); });
      function g2() { for (let n = 0; n < 24; n++) limb([[-400 + n * 50, 240 + RN[n] * 40], [-397 + n * 50, 233 + RN[n] * 40]], '#7f9850', 2); }
    },
    /** 土屋的巷子，天刚亮 */
    lane({ now, p }) {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'dawn' });
      lens(v, 1, () => {
        const go = p.go, r = p.rise, g0 = go * 520, tr = go > 0.02 ? now * 5 : null, sad = 0.34;
        // 坐在门口喘气的人，后来站起来走
        const br = Math.sin(now * 3) * 1.8; person('slave', HUTS.b + g0, 238, { sit: 1 - r, seat: 20, face: r > 0.6 ? 1 : -1, step: tr, lean: lerp(0.5, 0.12, r), nod: lerp(0.3, 0.25, r), h1: r < 0.5 ? [25, -27] : null, h2: r < 0.5 ? [21, -25] : null, breath: r < 0.5 ? br : 0 });
        person('slaveold', 268 + g0, 238, { step: tr == null ? null : tr + 1, nod: sad, lean: 0.14, face: r > 0.6 ? 1 : -1, breath: br * 0.6 }); if (r < 0.9 && go < 0.02) limb([[246, 238], [246, 176]], '#8a5a34', 3);
        person('slave2', 26 + g0, 242, { step: tr == null ? null : tr + 2, nod: sad, face: 1 });
        const wx = p.wx - 0; person('slavewoman', wx, 238, { face: -1, step: gait('w', wx), nod: 0.04, h1: [10, -92], h2: [2, -90] }); basket(wx - 2, 141, 1.05);
        if (p.tx < 640) { const k = p.tx < 470 && go < 0.02 ? Math.abs(Math.sin(now * 4)) : 0; X.rod(p.tx - 17, 238 - 62, 44, -0.5 - 0.3 * k); person('taskmaster', p.tx, 238, { face: go > 0.02 ? 1 : -1, step: gait('t', p.tx), h1: [17, -62] }); }
        const s = p.say; moses(p.mx, 248, { step: gait('m', p.mx), h2: s > 0.05 ? [lerp(0, 34, s), lerp(-40, -62 + Math.sin(now * 2.2) * 3, s)] : null, nod: 0.3 * go, breath: breathe(now) });
        // 孩子最后走，回头看一眼
        const cx = 300 + go * 90; if (go > 0.02 || p.say > 0.9 || p.cx > 200) person('slavechild', cx, 240, { k: 0.62, face: go > 0.02 && go < 0.96 ? 1 : -1, step: gait('c', cx), breath: breathe(now, 4) });
      });
    },
    bowed({ now, p }) {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'day' });
      lens(v, 1, () => { person('aaron', 322, 240, { face: -1, h1: [24, -58] }); moses(352, 244, { face: -1 }); for (const [w, x, y, d] of [['slaveold', 60, 240, 0], ['slavewoman', 120, 238, 0.1], ['foreman2', 180, 240, 0.05], ['slave', 236, 246, 0], ['foreman', 20, 252, 0.12], ['slave2', 148, 256, 0.08]]) X.bowing(w, x, y, cl(p.bow * 1.15 - d)); });
    },
    road({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 150, 19], hills: ['#9a5f6e', '#7e4c5e'], y: 200 });
      lens(v, 0.6, () => { box(-1500, 204, 3400, 900, '#a86a4c'); for (const [x, k] of [[-160, 0.7], [-20, 0.62], [52, 0.7], [210, 0.6]]) palm(x, 208, k, now); });
      lens(v, 1, () => { flat(226, '#9a5f48'); poly([[330, 230], [400, 230], [300, 420], [-300, 420]], 'rgba(214,150,104,.35)'); above(p.ax > -100 ? lerp(134, 108, cl((p.ax + 100) / 178)) : 134, 238, p.on, now); X.pylon(372, 232, 1, now, 'dusk', 0.5); person('xguard', 306, 238, { face: -1, h1: [14, -56] }); limb([[292, 238], [292, 128]], '#c9a26a', 3);
        const l = p.lip; if (p.ax > -190) person('aaron', p.ax, 241, { step: gait('ra', p.ax), nod: -0.24 * p.on, breath: breathe(now, 1) }); moses(134, 246, { nod: -0.26 * p.on + 0.14 * l, ...lipHand(l), breath: breathe(now) }); });
    },
    /** 灯下：老人把石子一颗一颗排在地上，一个名字一颗 */
    room({ now, p }) {
      const v = cam(p, now); wash(['#2c1f2e', '#4a3238', '#6b4638']);
      lens(v, 1, () => {
        box(-1500, -400, 3400, 632, '#6e4a3c'); for (let n = 0; n < 60; n++) box(-560 + (n % 12) * 110 + (Math.floor(n / 12) % 2) * 50, 20 + Math.floor(n / 12) * 42, 66, 3, 'rgba(40,22,26,.24)', 1); box(300, 74, 40, 50, '#1c2248', 2); for (let n = 0; n < 5; n++) oval(306 + RN[n] * 28, 80 + RN[n + 5] * 36, 1.2, 1.2, '#f0ecff'); box(294, 68, 52, 7, '#4f342c', 2); box(26, 108, 86, 6, '#4f342c', 2); jar(46, 108, 0.8); jar(72, 108, 0.62, '#a85a34'); jar(96, 108, 0.72, '#d28a52'); limb([[-1500, 34], [1900, 34]], '#4a3028', 12);
        flat(230, '#573a30'); poly([[96, 268], [118, 238], [296, 238], [318, 268]], '#8f5a44'); limb([[96, 268], [318, 268]], '#c98a5a', 3); limb([[118, 239], [296, 239]], '#b0744e', 2);
        glow(205, 190, 190, 0.45, '255,186,104'); box(196, 214, 18, 26, '#7a5236', 2); oil(205, 214, 1.1, now);
        const n = p.n, on = Math.floor(n + 0.02), busy = n % 1 > 0.05, hx = busy ? 40 + Math.sin(now * 5) * 8 : 24; person('elder', 128, 250, { sit: 1, seat: 14, legs: 'cross', lean: 0.24, nod: 0.22, h1: [hx, busy ? -2 : -16], h2: [16, -18], breath: breathe(now) });
        const l = p.look; person('slavechild', 278, 250, { k: 0.72, face: -1, sit: 1, seat: 14, legs: 'cross', lean: lerp(0.3, 0.04, l), nod: lerp(0.4, -0.14, l), h1: [20, -14], h2: [16, -14] });
        for (let q = 0; q < Math.min(on, 13); q++) { const own = q > 9, x = own ? 186 + (q - 10) * 20 : 168 + (q % 10) * 8.6, y = own ? 256 : q < 4 ? 246 : 250, w = own ? 5 : 3.4; oval(x + 1, y + 1.4, w + 0.6, w * 0.6, 'rgba(40,20,20,.35)'); oval(x, y, w, w * 0.7, ['#d9c9ae', '#b8a68c', '#e6d9c2'][q % 3]); }
        // 最后两颗：亚伦和摩西
        const t = ramp(p.two, 0.2, 0.8); if (t > 0) for (const [x, c] of [[196, '#9fb9cc'], [212, '#cf7350']]) { glow(x, 264, 18, 0.5 * t, '255,214,150'); oval(x, lerp(258, 264, t), 6, 4.2, c); oval(x - 1.6, lerp(256.6, 262.6, t), 2.2, 1.2, 'rgba(255,250,236,.6)'); }
      });
    },
    /** 暗兰、约基别、小亚伦和刚出生的摩西 */
    kin({ now, p }) {
      const v = cam(p, now); wash(['#3a2a36', '#5e4040', '#8a5c48']);
      lens(v, 1, () => { box(-1500, -400, 3400, 632, '#87604a'); for (let n = 0; n < 48; n++) box(-460 + (n % 12) * 110 + (Math.floor(n / 12) % 2) * 50, 30 + Math.floor(n / 12) * 46, 66, 3, 'rgba(50,28,26,.22)', 1); flat(232, '#6b4736'); glow(110, 180, 170, 0.45, '255,190,110'); box(74, 178, 40, 54, '#5d3c2c', 2); oil(92, 178, 1.2, now); jar(330, 234, 1); jar(356, 234, 0.8, '#a85a34'); limb([[-1500, 34], [1900, 34]], '#5a3a2c', 12);
        person('amram', 172, 240, { nod: 0.3, lean: 0.08, h1: [22, -46], breath: breathe(now) }); const r = Math.sin(now * 1.1) * 1.6; person('jochebed', 250, 240, { face: -1, nod: 0.34, h1: [19 + r, -54], h2: [16 + r, -50], breath: breathe(now, 1) }); put(236 - r, 184, 1, () => { oval(0, 0, 15, 8.4, '#f1e7d2', 0.24); oval(-10, -3, 5.6, 5.4, '#b57c55'); poly([[-6, -7], [-1, -8], [-3, 7], [-8, 5]], '#dfd0b0'); }); limb([[256, 186], [238, 192]], '#8a6aa0', 8); oval(234, 192, 4, 4, '#a26a44'); person('child', 212, 250, { k: 0.52, face: 1, nod: -0.24, h1: [18, -66], breath: breathe(now, 2) }); });
    },
    sons({ now, p }) {
      const v = cam(p, now); X.slavehuts(v, now, { time: 'dusk', lit: 0.7 });
      lens(v, 1, () => { person('aaron', 96, 242, { nod: 0.05, breath: breathe(now) }); person('elisheba', 138, 240, { breath: breathe(now, 1) }); [['son1', 190], ['son2', 230], ['son3', 270], ['son4', 312]].forEach(([w, x], n) => person(w, x, 242 + (n % 2) * 3, { k: 1 - n * 0.06, face: -1, breath: breathe(now, n) })); person('child', 164, 254, { k: 0.46, face: -1, h1: [18, -62], breath: breathe(now, 5) }); });
    },
    /** 三块石头：三代人留在埃及 */
    stones({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [306, 148, 20], hills: ['#8a5a6e', '#74485c'], y: 196 });
      lens(v, 0.6, () => { box(-1500, 202, 3400, 900, '#a8705a'); X.toilers(-300, 700, 208, 14, now, { k: 0.7, time: 'dusk', seed: 77, spread: 6 }); }); lens(v, 1, () => { flat(228, '#94604c'); palm(56, 234, 1.1, now); for (const [x, k] of [[134, 1.35], [204, 1.2], [272, 1.3]]) { oval(x, 243, 44, 6, 'rgba(60,30,40,.3)'); for (const [u, w, q] of [[-20, 0, 0.8], [18, 0, 0.9], [-2, 2, 0.9], [-9, -15, 0.75], [12, -16, 0.62], [1, -29, 0.55]]) rock(x + u * k * 0.8, 244 + w * k * 0.8, q * k * 0.8, '#c2a48c', '#97786a'); } });
    },
  };
  return { ...D, lane2: D.lane, room2: D.room };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
