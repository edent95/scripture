// 《撒母耳记上》第 4 章，「讲成故事」的写法：打输了，以为抬来约柜就会赢；约柜被夺走；九十八岁的以利坐在路边等消息；一个孩子生下来，名字叫「荣耀在哪里」。
// 会幕、约柜、以利的椅子在 shiloh-stage.js；非利士人的羽冠、战场、城门、产房在这里。战场只画扔在地上的枪和盾牌，不画人倒下。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK, shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const ph = (cloth, shade, sash, beard) => ({ ...FOLK.soldier, skin: '#a87048', turban: '#c9954a', cloth, top: cloth, shade, sash, edge: '#e9c978', beard, gown: 0 });
const MORE = {
  ...SHILOH_FOLK, p1: ph('#3f6f8c', '#2e546c', '#d9823f'), p2: ph('#b5563c', '#8c3f2c', '#e6c06a', '#2a1c1a'), p3: ph('#4f8a78', '#3a6a5b', '#c9503f'), chief: ph('#6a4f8c', '#4f3a6b', '#f0b451', '#2a1c1a'),
  runner: { ...FOLK.man, cloth: '#b08a56', top: '#b08a56', shade: '#8a6a3e', sash: '#5f4630', gown: 0 },
  wiseman2: { ...FOLK.elder, cloth: '#7f8c9a', top: '#7f8c9a', shade: '#606c79', sash: '#3a2f4a', wrap: '#dfe0d6', band: '#606c79' }, elder3: { ...FOLK.elder, cloth: '#a4766a', top: '#a4766a', shade: '#835b50', wrap: '#ecd6c4', band: '#835b50' },
  egypt1: { ...FOLK.taskmaster }, egypt2: { ...FOLK.egyptwoman },
};
/** 站着、坐着时头在哪（跟 people.js 的 person 同一套算法），给羽冠、头上的土用 */
const headAt = ({ k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0 }, x, y) => { const hx = lerp(0, -4, sit), hy = lerp(-47, -seat, sit), sx = hx + Math.sin(lean) * 35, sy = hy - Math.cos(lean) * 35, n = lean * 0.55 + nod; return [x + (sx + Math.sin(n) * 15) * k * face, y + (sy - Math.cos(n) * 15) * k, n * face]; };

const FRONT = { cx: 200, cy: 150, z: 0.75, meet: 0 };
const CAMP = { cx: 200, cy: 170, z: 0.9, talk: 0, point: 0, up: 0 };
const PHIL = { cx: 200, cy: 160, z: 0.95, stop: 0, come: 0, fear: 0, road: 0, lead: 0, arm: 0 };
const FIGHT = { cx: 200, cy: 160, z: 0.75, go: 0, back: 0 };
const FIELD = { cx: 200, cy: 160, z: 1, take: 0, lift: 0, off: 0 };
const GATE = { cx: 200, cy: 160, z: 0.85, rx: -420, turn: 0, up: 0, fear: 0, tell: 0, fall: 0 };
const ROOM = { cx: 200, cy: 160, z: 1, dark: 0, born: 0, wake: 0, ask: 0, win: 0, low: 0 };
const PASS = { cx: 200, cy: 150, z: 0.9, go: 0 };
const SHRINE = { cx: 200, cy: 150, z: 0.9, open: 0, lift: 0, gone: 0 };
const START = {
  front: FRONT, after: { cx: 200, cy: 160, z: 0.75, big: 0 }, many: { cx: 200, cy: 176, z: 1.2, big: 1 }, camp: CAMP, jordan: { cx: 200, cy: 150, z: 0.85 },
  shrine: SHRINE, pass: PASS, cheer: { cx: 200, cy: 150, z: 0.7 }, phil: PHIL, egypt: { cx: 200, cy: 130, z: 0.9 }, philB: { ...PHIL, stop: 1, come: 1, fear: 1 },
  fight: FIGHT, field: FIELD, run: { cx: 200, cy: 170, z: 1.1 }, gate: GATE, city: { cx: 200, cy: 150, z: 0.8 }, gateB: { ...GATE, rx: 330, up: 1, turn: 1 }, gateC: { ...GATE, rx: 600, fall: 1 },
  once: { cx: 200, cy: 160, z: 1.1 }, room: ROOM, roomB: { ...ROOM, dark: 1, born: 1 }, empty: { ...SHRINE, open: 1, gone: 1 }, away: { cx: 200, cy: 150, z: 0.85 },
};
export const BEATS = chain(START, [
  ['两支军队扎了营', 'front', 7, { cx: 200, cy: 140, z: 0.62 }],
  ['两边排好阵势，朝对方走过去', 'front', 6, { cx: 200, cy: 176, z: 1.05, meet: 1 }],
  ['太阳下山，以色列人败了', 'after', 7, { cx: 200, cy: 172, z: 1.05 }],
  ['营里点起火', 'camp', 6, { cx: 190, cy: 150, z: 0.72 }],
  ['长老们站在帐篷前面', 'camp', 6, { cx: 316, cy: 172, z: 1.5, talk: 1 }],
  ['问来问去', 'camp', 5, { cx: 112, cy: 200, z: 1.8, talk: 0 }],
  ['取到我们这里来', 'camp', 7, { cx: 330, cy: 164, z: 2.1, point: 1 }],
  ['当年祖先过约旦河', 'jordan', 8, { cx: 134, cy: 156, z: 0.98 }],
  ['的人都抬起头来', 'camp', 6, { cx: 116, cy: 182, z: 1.45, up: 1, point: 0 }],
  ['派去的人爬上山', 'shrine', 6, { cx: 200, cy: 150, z: 1, open: 1 }],
  ['两个张着翅膀的基路伯', 'shrine', 7, { cx: 318, cy: 182, z: 2.7 }],
  ['他们把长杠子扛上肩', 'shrine', 6, { cx: 176, cy: 166, z: 1.3, lift: 1 }],
  ['跟着约柜走的', 'pass', 7, { cx: 190, cy: 164, z: 1.15, go: 0.45 }],
  ['老祭司以利站在门口', 'pass', 7, { cx: 306, cy: 152, z: 1.9, go: 0.75 }],
  ['从前有人告诉过他', 'pass', 7, { cx: -30, cy: 160, z: 1.5, go: 1 }],
  ['约柜到了营里', 'cheer', 7, { cx: 200, cy: 160, z: 0.95 }],
  ['那些坐着不说话的人', 'cheer', 6, { cx: 90, cy: 150, z: 1.6 }],
  ['吃饭的人放下了碗', 'phil', 6, { cx: 160, cy: 176, z: 1.5, stop: 1 }],
  ['希伯来人的营里这样大声', 'phil', 5, { cx: 180, cy: 150, z: 0.82 }],
  ['有人跑去看，回来说', 'phil', 5, { cx: 276, cy: 166, z: 1.6, come: 1 }],
  ['有神到了营里', 'phil', 5, { cx: 206, cy: 164, z: 1.85, fear: 1 }],
  ['埃及的事，他们也听说过', 'egypt', 8, { cx: 200, cy: 138, z: 1.15 }],
  ['看着回家的那条路', 'philB', 6, { cx: 330, cy: 156, z: 1.25, road: 1 }],
  ['人堆里有人喊起来', 'philB', 6, { cx: 112, cy: 128, z: 1.6, lead: 1, road: 0 }],
  ['免得你们做希伯来人的奴隶', 'philB', 6, { cx: 190, cy: 140, z: 0.85 }],
  ['矛一支一支拿起来了', 'philB', 6, { cx: 206, cy: 158, z: 1.4, arm: 1 }],
  ['两边又打起来', 'fight', 7, { cx: 190, cy: 150, z: 0.72 }],
  ['以色列人看着约柜，往前冲', 'fight', 6, { cx: 206, cy: 162, z: 1.12, go: 1 }],
  ['往后退的也是他们', 'fight', 7, { cx: 20, cy: 158, z: 0.86, back: 1 }],
  ['矛和盾牌扔了一地', 'field', 6, { cx: 96, cy: 222, z: 1.9 }],
  ['以色列倒下的步兵有三万', 'many', 8, { cx: 200, cy: 146, z: 0.66 }],
  ['也死了。是同一天', 'field', 6, { cx: 292, cy: 226, z: 2.6 }],
  ['几双陌生的手抓住了', 'field', 7, { cx: 196, cy: 190, z: 1.7, take: 1 }],
  ['扛着它的人，往海边走去', 'field', 6, { cx: 236, cy: 150, z: 0.9, lift: 1, off: 1 }],
  ['一个人从战场往山上跑', 'run', 7, { cx: 200, cy: 166, z: 1.35 }],
  ['以利正坐在路边的椅子上张望', 'gate', 7, { cx: 170, cy: 156, z: 0.9 }],
  ['以利的心为上帝的约柜战战兢兢', 'gate', 6, { cx: 150, cy: 184, z: 2.6, fear: 1 }],
  ['脚步声来了，很急', 'gate', 7, { cx: 190, cy: 164, z: 1.2, rx: 420, up: 1, turn: 1, fear: 0 }],
  ['然后，城里有人哭喊', 'city', 7, { cx: 200, cy: 154, z: 1.05 }],
  ['这喧闹的声音是怎么回事', 'gateB', 5, { cx: 164, cy: 160, z: 1.9 }],
  ['那个人跑回来，站在他面前', 'gateB', 6, { cx: 190, cy: 164, z: 1.35, rx: 232 }],
  ['我的儿子，事情怎么样了', 'gateB', 5, { cx: 172, cy: 158, z: 1.8 }],
  ['百姓中死伤惨重', 'gateB', 6, { cx: 212, cy: 158, z: 1.95, tell: 1 }],
  ['你的两个儿子何弗尼和非尼哈也死了', 'gateB', 6, { cx: 164, cy: 190, z: 2.7, tell: 0 }],
  ['被夺走了。」那个人说', 'gateB', 5, { cx: 190, cy: 150, z: 1.5, tell: 1 }],
  ['一听见约柜', 'gateB', 6, { cx: 190, cy: 236, z: 2.3, fall: 1, tell: 0 }],
  ['城门边只剩一把倒了的椅子', 'gateC', 6, { cx: 176, cy: 150, z: 0.95 }],
  ['有个孩子在早上告诉过他', 'once', 8, { cx: 200, cy: 168, z: 1.5 }],
  ['非尼哈的妻子快要生了', 'room', 6, { cx: 190, cy: 160, z: 1.05 }],
  ['哭声从窗外传进来', 'room', 7, { cx: 306, cy: 130, z: 1.8 }],
  ['女人们围着她', 'room', 6, { cx: 170, cy: 168, z: 1.3, dark: 1 }],
  ['屋里有了孩子的哭声', 'roomB', 6, { cx: 220, cy: 172, z: 1.7 }],
  ['她没有回答，也没有放在心上', 'roomB', 6, { cx: 84, cy: 190, z: 2.3 }],
  ['她给孩子起了一个名字', 'roomB', 6, { cx: 118, cy: 180, z: 1.75, ask: 1 }],
  ['荣耀离开以色列了', 'roomB', 7, { cx: 200, cy: 150, z: 0.95, ask: 0 }],
  ['她最后的一句话', 'roomB', 6, { cx: 62, cy: 184, z: 2.6, low: 1 }],
  ['一个女人把孩子抱到窗边', 'roomB', 7, { cx: 306, cy: 146, z: 1.9, win: 1, low: 1 }],
  ['圣所里的灯还亮着', 'empty', 7, { cx: 280, cy: 150, z: 1.5 }],
  ['往海边的路上', 'away', 9, { cx: 216, cy: 156, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), H = shilohStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, flat, sky, tent, soldier, house, rock, bush, staff } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  /** 非利士人：person 加一圈竖起来的羽毛冠 */
  const phil = (who, x, y, o = {}) => { person(who, x, y, o); const [hx, hy, r] = headAt(o, x, y), k = o.k ?? 1; put(hx, hy, k, () => { for (let n = 0; n < 7; n++) { const u = -9 + n * 3.4; limb([[u, -9], [u * 1.25, -23 + Math.abs(n - 3) * 0.9]], n % 2 ? '#e9dcc0' : '#c9503f', 2.8); } limb([[-11, -8], [12, -9.6]], '#e9c978', 3.4); }, r); };
  const spear = (x, y, h = 116, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 2.8); poly([[-4, -h], [0, -h - 15], [4, -h]], '#c3cbd0'); }, rot);
  const shield = (x, y, k, c = '#a8543a', rot = 0) => put(x, y, k, () => { oval(0, 0, 21, 12, '#5f3a28'); oval(0, -1.6, 19, 10, c); oval(0, -2.4, 6, 3.4, '#e0b060'); }, rot);
  const ISR = ['#e3d3ae', '#c9b48a', '#a9b39a'], PHI = ['#3f6f8c', '#b5563c', '#4f8a78'];
  /** 远处一队兵：n 列 r 排；dir 1 往右；phi 羽冠 */
  const troop = (x, y, n, r, k, phi, now, go = 0) => { for (let j = 0; j < r; j++) for (let i = 0; i < n; i++) { const X = x + i * 11 * k + (j % 2) * 5 * k, Y = y + j * 9 * k + (go ? Math.sin(now * 7 + i * 2 + j) * 0.9 : 0); soldier(X, Y, k * 1.15, (phi ? PHI : ISR)[(i + j) % 3], '#7a4c34'); if (phi) box(X - 2.4 * k, Y - 22 * k, 4.8 * k, 3.4 * k, '#e9dcc0', 1); } };
  const booth = (x, y, k, a = '#b5563c', b = '#e6d3a6') => put(x, y, k, () => { for (let n = 0; n < 6; n++) poly([[-48 + n * 16, 0], [-32 + n * 16, 0], [-26.6 + n * 10.7 + 5.3, -46], [-32 + n * 10.7, -46]], n % 2 ? a : b); poly([[-36, -46], [0, -74], [36, -46]], a); poly([[-10, 0], [-6, -34], [6, -34], [10, 0]], '#3a2430'); limb([[0, -74], [0, -88]], '#8a5a34', 2.6); });
  const phCamp = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [70, 44, 14], hills: ['#c9b98e', '#b5a878'], y: 196 });
    lens(v, 0.6, () => { box(-1600, 202, 3600, 600, '#cdbb84'); for (const [x, k, a] of [[-230, 0.8, '#4f8a78'], [-90, 0.9, '#b5563c'], [66, 0.8, '#3f6f8c'], [420, 0.8, '#b5563c'], [560, 0.9, '#4f8a78'], [720, 0.8, '#3f6f8c']]) booth(x, 210, k, a); });
    lens(v, 1, () => {
      flat(222, '#d8c48c'); poly([[300, 222], [350, 222], [560, 420], [380, 420]], '#eadba8'); for (let n = 0; n < 24; n++) oval(-300 + RN[n] * 1000, 240 + RN[n + 30] * 90, 9, 2, 'rgba(120,90,40,.2)');
      const cheer = B.at.startsWith('吃饭') || B.at.startsWith('希伯来人的营'), sh = p.fear, up = p.arm;
      // 地上的枪架
      for (let n = 0; n < 5; n++) if (up < 0.1 + n * 0.14) spear(262 + n * 9, 234, 92, -0.16 + n * 0.08); limb([[256, 178], [306, 178]], '#6d4530', 4); for (const x of [257, 305]) limb([[x, 172], [x, 236]], '#6d4530', 4);
      const lead = ramp(p.lead, 0, 0.6); rock(84, 232, 1.5, '#a8906a', '#8a7452'); if (lead > 0.02) { phil('chief', lerp(20, 84, lead), lerp(240, 203, lead), { face: 1, step: lead < 0.98 ? now * 6 : null, h1: [lerp(6, 14, lead), lerp(-40, -112 - Math.sin(now * 4) * 5, lead)], breath: br(now) }); }
      const all = [['p2', 132, 246, 1], ['p1', 178, 250, 1], ['p3', 226, 246, -1], ['p2', 330, 246, -1], ['p1', -10, 246, 1], ['p3', -52, 250, 1], ['p1', 372, 250, -1]];
      all.forEach(([w, x, y, f], n) => {
        const eat = n < 3 && p.stop < 0.98 && p.fear < 0.02, bowl = n < 3 && p.fear < 0.02 && !p.come; const low = ramp(p.stop, 0.2, 0.8);
        let F = f, X = x; if (p.lead > 0.3) F = x < 84 ? 1 : -1; else if (p.road > 0.3 && n % 3 !== 0) F = 1; else if (cheer && p.stop > 0.5) F = -1;
        const hand = up > 0.02 && n !== 4 ? [lerp(8, 17, up), lerp(-40, -62, up)] : bowl ? [lerp(17, 20, low), lerp(-60, -34, low)] : sh > 0.5 && n % 2 === 0 && p.lead < 0.3 ? [9, -80 + Math.sin(now * 9 + n) * 0.8] : null;
        phil(w, X, y, { k: 0.98, face: F, nod: eat ? lerp(0.24, 0, low) : 0, lean: sh > 0.4 && p.lead < 0.3 ? -0.07 : 0, h1: hand, breath: br(now, n) });
        if (bowl) { const hx = X + F * hand[0] * 0.98, hy = y + hand[1] * 0.98; poly([[hx - 9, hy - 5], [hx + 9, hy - 5], [hx + 5, hy + 3], [hx - 5, hy + 3]], '#a8582f'); limb([[hx - 9, hy - 5], [hx + 9, hy - 5]], '#e0a868', 1.8); }
        if (up > 0.25 && hand) spear(X + F * 17, y + lerp(14, 0, up), 112);
      });
      // 跑去看的那个人
      if (p.come > 0.01 && p.come < 1.01 && B.set === 'phil') { const x = lerp(520, 284, ramp(p.come, 0, 0.9)), run = p.come < 0.9; phil('p2', x, 256, { face: -1, step: run ? now * 9 : null, lean: run ? 0.2 : 0.06, h1: run ? null : [26, -66 + Math.sin(now * 5) * 3], breath: br(now) }); }
    });
  };
  const gate = ({ s, now, p, B }) => {
    const v = cam(p, now), late = B.set !== 'gate'; sky(late ? 'dusk' : 'day', v, now, { sun: [-10, 96, 16], hills: late ? ['#8a5a74', '#6d4a66'] : ['#a9a58c', '#94906f'], y: 196 }); const T = (a, b) => (late ? b : a);
    lens(v, 1, () => {
      flat(222, T('#cda772', '#a87456')); poly([[-1500, 240], [300, 240], [300, 262], [-1500, 276]], T('#e2c792', '#c08c66')); bush(-60, 236, 1, '#7a8a5a'); rock(-140, 238, 0.9); S.tree(-250, 236, 1.1, '#6a8456', '#546c44');
      // 城墙和门
      for (const [x0, x1] of [[262, 330], [404, 1900]]) { box(x0, 116, x1 - x0, 116, T('#cdb088', '#a87c62')); for (let r = 0; r < 4; r++) for (let x = x0 + (r % 2) * 14; x < Math.min(x1, 900) - 20; x += 36) box(x + 4, 124 + r * 26, 25, 15, 'rgba(90,60,40,.16)', 3); for (let x = x0; x < Math.min(x1, 900); x += 30) box(x, 104, 18, 14, T('#cdb088', '#a87c62')); }
      box(330, 132, 74, 100, T('#e6cf9e', '#5a3a4a')); if (late) { house(368, 224, 0.62, 1, '#8a5f5a', '#6e4a4a'); } else house(368, 224, 0.62, 0); for (const x of [320, 396]) box(x, 92, 18, 140, T('#b5946a', '#8f6652')); box(312, 84, 110, 16, T('#a88458', '#7d5848'), 2);
      // 以利
      const f = p.fall, turn = p.turn > 0.5 ? 1 : -1, X = 166, Y = 248, shake = p.fear * Math.sin(now * 13) * 0.9, dropping = B.at.startsWith('一听见');
      if (f < 0.02 || dropping) {
        const back = dropping ? ramp(s, 0.4, 1.5) : 0; H.seat(X, Y, 1, { face: turn, rot: -back * 0.5 });
        if (back < 1) fade((1 - back) / 0.25, () => person('eli', X - back * 34, Y, { face: turn, sit: 1, seat: 29, lean: lerp(0.06 + p.fear * 0.06 - p.up * 0.05, -0.75, back), nod: p.fear * 0.16, h1: [23, -50 + shake], h2: [21, -45 + shake], breath: br(now) }));
        const st = dropping ? ramp(s, 0.7, 2.1) : 0; put(lerp(X + turn * 23, X + 30, st) + shake * 0.4, Y + 2, 1, () => limb([[0, 0], [0, -78]], '#7a4f30', 3.6), st * 1.5);
      } else { put(X - 20, Y - 9, 1, () => H.seat(0, 0, 1, { face: 1, rot: 0 }), -1.45); limb([[X + 30, Y + 2], [X + 108, Y - 4]], '#7a4f30', 3.6); oval(X, Y + 4, 60, 5, 'rgba(60,30,40,.16)'); }
      // 报信的人
      if (p.rx > -300 && p.rx < 560) { const mv = Math.abs(p.rx - B.p.rx) > 3, dir = B.set === 'gate' ? 1 : -1, o = { face: dir, lean: mv ? 0.24 : 0.1 + Math.sin(now * 4.4) * 0.035, step: mv ? now * 10 : null, nod: mv ? 0 : 0.12, h1: mv ? [18 + Math.sin(now * 10) * 9, -56] : p.tell > 0.02 ? [lerp(8, 29, p.tell), lerp(-42, -60, p.tell)] : null }; messenger(p.rx, 252, o); }
    });
  };
  /** 报信的人：外衣撕开一道口子，头上有土 */
  const messenger = (x, y, o) => { person('runner', x, y, o); const [hx, hy, r] = headAt(o, x, y), f = o.face ?? 1, L = o.lean ?? 0; put(x + Math.sin(L) * 30 * f, y - 47 - Math.cos(L) * 26, 1, () => { poly([[-2, -10], [9, -9], [5, -2], [8, 4], [1, 9], [-3, 2]], FOLK.man.skin); limb([[-3, 3], [-6, 13]], '#7d5f36', 1.6); limb([[2, 9], [3, 16]], '#7d5f36', 1.6); }, 0, f); put(hx, hy, 1, () => { oval(-1, -11, 9, 3.4, '#cbb083', -0.1); for (let n = 0; n < 7; n++) oval(-10 + n * 3, -9 + (n % 3) * 3.4, 1.5, 1.3, '#cbb083'); }, r); };
  const baby = (x, y, k, now) => put(x, y, k, () => { const b = Math.sin(now * 1.6) * 0.4; oval(-3, 0, 17, 8.6 + b, '#f4ead2'); poly([[-19, 0], [-15, 6], [4, 9], [10, 4]], '#dccfae'); for (const u of [-10, -3, 4]) limb([[u - 3, -7], [u + 3, 7]], '#c9bb96', 1.4); oval(14, -2.4, 7.6, 7.4, '#f4ead2'); oval(15.4, -2.6, 5.7, 5.6, '#b57c55'); poly([[10, -5], [13, -8.4], [19, -7.4], [15, -5.4]], '#3a241a'); });
  const room = ({ s, now, p, B }) => {
    const v = cam(p, now), d = p.dark, m = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], d))).join(',')})`; wash([m([140, 100, 78], [58, 40, 58]), m([186, 140, 104], [104, 70, 74])]); const lampOn = d * (1 - 0.55 * p.low);
    lens(v, 1, () => {
      box(-1600, 226, 3600, 700, m([122, 84, 62], [66, 44, 56])); limb([[-1600, 226], [1900, 226]], m([96, 64, 48], [48, 32, 44]), 3); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 270, 24, 4, 'rgba(70,40,40,.18)', 2); for (let k = -5; k < 9; k++) box(k * 150 - 20, -400, 18, 440, m([110, 74, 54], [56, 38, 50])); box(-1600, 38, 3600, 14, m([98, 64, 48], [48, 32, 44]));
      // 窗：外面从黄昏到夜
      box(296, 74, 70, 74, m([98, 64, 48], [48, 32, 44]), 6); const q = g.createLinearGradient(0, 80, 0, 142); q.addColorStop(0, m([125, 70, 114], [16, 20, 52])); q.addColorStop(1, m([244, 176, 112], [70, 60, 110])); box(302, 80, 58, 62, q, 3); for (const [x, y, h] of [[306, 142, 14], [324, 142, 20], [344, 142, 12]]) box(x, y - h, 15, h, m([110, 70, 80], [34, 32, 66])); if (d > 0.4) for (let n = 0; n < 6; n++) oval(306 + RN[n] * 50, 84 + RN[n + 9] * 28, 0.9, 0.9, `rgba(250,244,220,${d})`); box(294, 146, 74, 7, m([110, 74, 54], [66, 46, 56]), 2); glow(330, 110, 70, 0.25 * (1 - d), '255,190,120');
      // 灯
      box(232, 176, 38, 6, m([90, 58, 42], [58, 38, 46]), 2); box(248, 182, 6, 46, m([90, 58, 42], [58, 38, 46])); if (lampOn > 0.02) glow(256, 156, 190, 0.35 * lampOn); S.oil(250, 176, 1, now, lampOn);
      // 床上的母亲：半靠着，盖着被子
      const e = Math.sin(now * 1.1) * 1.1, pain = B.set === 'room' ? ramp(p.born + (B.at.startsWith('女人们') ? 1 : 0), 0, 1) : 0;
      box(-6, 214, 172, 10, '#7a5038', 3); for (const x of [4, 150]) box(x, 222, 8, 16, '#7a5038'); box(-6, 204, 172, 12, '#d9c7a2', 4); oval(18, 194, 25, 13, '#efe4cb', -0.35);
      const hx = 34 + pain * 9, hy = 176 + pain * 3 + p.low * 6; limb([[hx + 2, hy + 12], [56, 200]], '#c98a9a', 19); poly([[hx - 12, hy - 4], [hx - 14, hy + 20], [hx - 4, hy + 26], [hx + 1, hy + 4]], '#241518'); oval(hx - 2, hy - 1, 11.4, 12, '#241518'); oval(hx + 2.6, hy + 1, 8.8, 10, '#ad7449'); poly([[hx - 9, hy - 3], [hx - 4, hy - 10], [hx + 6, hy - 11], [hx + 11, hy - 5], [hx + 2, hy - 5]], '#241518');
      poly([[46, 208], [50, 194 - e], [74, 186 - e], [104, 186], [126, 178], [146, 192], [160, 208]], '#7f9fb8'); limb([[48, 207], [52, 194 - e], [74, 186 - e]], '#c9d8e2', 4); limb([[104, 187], [122, 200]], 'rgba(30,30,70,.18)', 2.4);
      limb([[56, 192], [74, 198 - p.ask * 14], [94, 192 - p.ask * 26]], '#c98a9a', 7); oval(95, 191 - p.ask * 27, 4.2, 4.2, '#ad7449');
      // 女人们
      const held = p.born > 0.5, wx = lerp(208, 296, ramp(p.win, 0, 0.9)), wm = p.win > 0.02 && p.win < 0.9; const work = B.at.startsWith('女人们') || B.at.startsWith('她弯');
      person('woman', -30, 240, { face: 1, lean: 0.3, h1: [28, -58], h2: [26, -50], nod: 0.1, breath: br(now) });
      person('woman', wx, 242, { face: p.win > 0.02 ? 1 : -1, step: wm ? now * 5 : null, lean: held ? 0 : work ? 0.34 : 0.05, nod: held ? 0.22 : 0.05, h1: held ? [20, -56] : work ? [30, -48 + Math.sin(now * 3) * 3] : null, h2: held ? [10, -52] : null, breath: br(now, 1) }); if (held) { const f = p.win > 0.02 ? 1 : -1; put(wx + f * 17, 181, 1, () => baby(0, 0, 1, now), 0, f); limb([[wx + f * 4, 188], [wx + f * 22, 187]], '#ad7449', 6); oval(wx + f * 23, 186.5, 4, 4, '#ad7449'); }
      person('woman2', 176, 244, { face: -1, lean: 0.16, h1: [18, -48], nod: 0.14, breath: br(now, 2) });
      S.jar(286, 240, 0.9); poly([[266, 234], [304 - 30, 234], [270, 242], [262, 242]], '#a8582f');
      if (p.low > 0) fade(p.low * 0.28, () => box(-1600, -900, 3600, 2200, '#140c24'));
    });
  };
  const camp = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262a52', '#1e2144'], y: 192 });
    lens(v, 0.6, () => { box(-1600, 204, 3600, 600, '#26284c'); for (const [x, k] of [[-260, 0.8], [-120, 0.7], [40, 0.74], [250, 0.7], [470, 0.8], [620, 0.7]]) tent(x, 214, k, RN[Math.abs(x) % 90] > 0.5 ? 0.4 : 0); });
    lens(v, 1, () => {
      flat(224, '#2e2f54'); tent(392, 236, 1.35, 0.7, '#5a4450', '#40303e');
      oval(112, 252, 110, 14, 'rgba(255,170,90,.16)'); for (const [x, r] of [[100, -0.2], [122, 0.2]]) put(x, 253, 1, () => limb([[-17, 0], [17, 0]], '#5a3a2a', 6), r); blaze(112, 250, 24, 32, now);
      blaze(-190, 238, 16, 20, now + 2); blaze(610, 240, 16, 20, now + 4);
      // 空着的位子：石头上只有一条毯子
      for (const [x, y, f] of [[30, 254, 0], [70, 262, 1], [156, 262, 1], [194, 254, 0], [-10, 260, 1], [-160, 246, 1], [-222, 246, 0]]) { rock(x, y, 0.62, '#5f5a70', '#4a465c'); if (f) poly([[x - 12, y - 12], [x + 11, y - 12], [x + 15, y - 1], [x - 15, y - 1]], '#7a5a5a'); }
      [['man', 30, 254, 1, 0.1], ['man2', 194, 254, -1, 0.34], ['brother', -34, 250, 1, 0.55], ['servant', 236, 250, -1, 0.72]].forEach(([w, x, y, f, o], n) => { const u = ramp(p.up, o - 0.1, o + 0.25); person(w, x, y, { face: f, sit: 1, seat: 13, lean: lerp(0.32, 0.02, u), nod: lerp(0.42, -0.14, u), h1: [lerp(23, 19, u), -26], h2: [20, -22], breath: br(now, n) }); });
      const tk = p.talk * (1 - p.point);
      person('elder', 306, 250, { face: 1, h1: [lerp(20, 29, tk), lerp(-44, -58 - Math.sin(now * 2) * 3, tk)], breath: br(now) }); limb([[298, 250], [298, 178]], '#6d4530', 3);
      person('wiseman2', 372, 250, { face: -1, h1: p.point > 0.02 ? [lerp(18, 34, p.point), lerp(-46, -80, p.point)] : [18, -46], breath: br(now, 2) }); person('elder3', 412, 254, { face: -1, nod: 0.1, h1: [18, -50], breath: br(now, 4) });
    });
  };
  const field = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#4a4f58', '#434248'], y: 196 });
    lens(v, 1, () => {
      flat(218, '#6e6152'); for (let n = 0; n < 34; n++) { const x = -420 + n * 38 + RN[n] * 20, y = 226 + RN[n + 50] * 64, r = (RN[n + 90] - 0.5) * 0.6; if (Math.abs(x - 190) < 100 && y < 262) continue; if (n % 3 === 0) shield(x, y, 0.95, ['#a8543a', '#5f7f6a', '#c9a05a'][n % 9 / 3 | 0], r); else put(x, y, 1, () => { limb([[-44, 0], [44, 0]], '#9a6a40', 3); poly([[44, -4], [58, 0], [44, 4]], '#cfd6da'); }, r); }
      spear(56, 250, 84, 0.24); spear(388, 246, 78, -0.32); S.dust(246, now, 0.09, '210,200,180');
      // 两个祭司的头巾和号角
      if (p.lift < 0.5) for (const [x, y, c, d] of [[276, 248, '#c9503f', '#a03c2e'], [318, 254, '#8a4f7a', '#6b3b5e']]) { put(x, y, 1, () => { oval(0, -5, 14, 7, c); oval(-3, -9, 9, 5, c); limb([[-12, -4], [0, -8], [12, -3]], d, 1.8); poly([[10, -4], [26, 1], [22, 5], [8, 1]], c); }); }
      if (p.lift < 0.5) { const k = ramp(p.take, 0.1, 0.8); for (const [w, x0, x1, f] of [['p2', -160, 84, 1], ['p1', 560, 300, -1], ['p3', -220, 62, 1], ['p3', 620, 326, -1]]) if (p.take > 0.01) { const x = lerp(x0, x1, k), m = k < 0.98; phil(w, x, x1 === 62 || x1 === 326 ? 240 : 246, { face: f, step: m ? now * 6 : null, lean: m ? 0.05 : 0.62, nod: 0.05, h1: m ? null : [27, -21], h2: m ? null : [22, -20], breath: br(now) }); } H.ark(192, 246, 1, { shine: 0.35, pole: 92 }); }
      else { const x = lerp(192, 420, p.off * cl(s / B.dur)); H.carried(x, 248, now, { who: ['p1', 'p2', 'p3', 'p1'], face: 1, shine: 0.35 }); for (const [n, u] of [[0, 88], [1, -92]]) plume(x + u, 248); for (const u of [-73, 63]) plume(x + u, 243, 0.96); }
    });
  };
  const plume = (x, y, k = 1) => put(x, y - 98 * k, k, () => { for (let n = 0; n < 7; n++) { const u = -9 + n * 3.4; limb([[u, -9], [u * 1.25, -23 + Math.abs(n - 3) * 0.9]], n % 2 ? '#e9dcc0' : '#c9503f', 2.8); } limb([[-11, -8], [12, -9.6]], '#e9c978', 3.4); });
  const after = ({ s, now, p }) => {
      const v = cam(p, now); const bg = p.big > 0.5; sky(bg ? 'storm' : 'fire', v, now, bg ? { sun: null, hills: ['#4a4f58', '#434248'], y: 196 } : { sun: [270, 128, 22], hills: ['#7a3a3a', '#5a2c36'], y: 196 });
      lens(v, 1, () => {
        flat(212, bg ? '#6e6152' : '#84553e'); const N = bg ? 230 : 40; const A = Array.from({ length: N }, (_, n) => [p.big > 0.5 ? -420 + RN[n] * 1240 : -60 + RN[n] * 520, 218 + RN[n + 150] ** 1.4 * 100, n]).sort((a, b) => a[1] - b[1]);
        for (const [x, y, n] of A) { const k = 0.34 + (y - 214) / 120, r = (RN[n + 200] - 0.5) * 0.9; if (n % 4 === 0) shield(x, y, k, ['#a8543a', '#5f7f6a', '#c9a05a'][n % 3], r); else put(x, y, k, () => { if (n % 4 === 1) { limb([[0, 0], [0, -84]], '#4a2a28', 3.4); poly([[-4, -84], [0, -98], [4, -84]], '#e9b48a'); } else { limb([[-42, 0], [42, 0]], '#5a342c', 3.4); poly([[42, -4], [56, 0], [42, 4]], '#d9b0a0'); } }, r * (n % 4 === 1 ? 0.6 : 1)); }
        // 走回去的人，背对着我们往左
        if (p.big < 0.5) for (let n = 0; n < 9; n++) { const x = 96 - n * 27 - s * 3, y = 226 + (n % 3) * 5; soldier(x, y, 1.5, ISR[n % 3], '#5a3428'); }
        S.dust(250, now, 0.08, bg ? '210,200,180' : '255,180,120');
      });
    };
  const all = {
    camp, field, room, roomB: room, gate, gateB: gate, gateC: gate, phil: phCamp, philB: phCamp,
    /** 山脚和平原，两边的营，中间空地 */
    front({ s, now, p, B }) {
      const v = cam(p, now); sky(B.at.startsWith('两支') ? 'day' : 'dawn', v, now, { sun: [330, 70, 15], hills: ['#8fa08f', '#7c8f74'], y: 178 });
      lens(v, 0.8, () => { box(-1600, 184, 3600, 600, '#b9b57c'); box(330, 176, 1500, 13, '#5f9ab5'); poly([[-1600, 200], [-1600, 40], [-260, 72], [-90, 126], [60, 176], [130, 200]], '#8a9a6a'); poly([[-1600, 210], [-1600, 110], [-330, 134], [-160, 168], [0, 204]], '#75875a'); });
      lens(v, 1, () => {
        poly([[-1500, 208], [1900, 208], [1900, 900], [-1500, 900]], '#cbbb80'); poly([[-1500, 200], [-60, 200], [70, 222], [110, 900], [-1500, 900]], '#9aa268');
        for (const [x, y, k] of [[-190, 206, 0.6], [-120, 212, 0.66], [-50, 210, 0.6], [-160, 236, 0.8], [-70, 240, 0.8]]) tent(x, y, k); for (const [x, y, k, c] of [[400, 208, 0.6, '#b5563c'], [460, 212, 0.66, '#3f6f8c'], [530, 208, 0.62, '#4f8a78'], [440, 240, 0.86, '#b5563c'], [540, 244, 0.9, '#3f6f8c']]) booth(x, y, k, c);
        const mv = p.meet > 0.02, m = p.meet * (0.4 + 0.6 * cl(s / B.dur)); troop(-10 + m * 86, 226, 9, 7, 1, 0, now, mv); troop(312 - m * 86, 226, 9, 7, 1, 1, now, mv); if (mv) S.dust(292, now, 0.18);
        for (const [x, c] of [[-14 + m * 86, '#e9dcc0'], [414 - m * 86, '#c9503f']]) S.banner(x, 238, 54, c, now, x > 200 ? -1 : 1);
      });
    },
    /** 傍晚的空地：插着的枪、扔下的盾。big 更大的一片 */
    after, many: after,
    /** 从前过约旦河：约柜走在前面，水在一边立起来停住 */
    jordan({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 60, 15], hills: ['#b98a86', '#9a7672'], y: 186 });
      lens(v, 1, () => {
        flat(208, '#cfae7a'); box(-1600, 206, 3600, 10, '#a9a062'); poly([[-1600, 250], [-1600, 214], [30, 214], [58, 250], [30, 420], [-1600, 420]], '#3f86a8');
        // 停住的水：一道墙
        const w = 1 + Math.sin(now * 1.4) * 0.02; poly([[-1600, 300], [-1600, 130], [-60, 122 * w], [-14, 112 * w], [16, 124 * w], [34, 160], [48, 230], [56, 300]], '#4a96b4'); poly([[-1600, 300], [-1600, 156], [-50, 150], [-6, 146], [14, 176], [26, 240], [32, 300]], '#3a7d9e'); for (let n = 0; n < 7; n++) limb([[-150 + n * 24, 128 + (n % 2) * 6], [-140 + n * 24, 200 + Math.sin(now * 1.6 + n) * 8]], 'rgba(226,240,240,.35)', 2.4); for (let n = 0; n < 9; n++) oval(-50 + n * 11, 122 + Math.sin(now * 2 + n) * 3 + (n > 5 ? (n - 5) * 13 : 0), 9, 5, 'rgba(240,248,246,.85)');
        for (let n = 0; n < 24; n++) oval(70 + RN[n] * 420, 236 + RN[n + 30] * 50, 8 + RN[n + 60] * 9, 3.4, n % 2 ? '#b0905f' : '#e0c590');
        for (let n = 0; n < 26; n++) { const x = ov(RN[n + 5] * 0.5 + n * 0.038 + now * 0.008) * 560 + 60; soldier(x, 220 + (n % 3) * 3, 1.2, ISR[n % 3], '#7a4c34'); }
        H.carried(212, 256, now, { who: ['priestman', 'priestman', 'priestman', 'priestman'], go: 0, shine: 0.8 });
      });
    },
    shrine({ s, now, p, B }) {
      const v = cam(p, now); H.inside(v, now, { night: 0.35, lamp: 0.9, veil: p.open * 0.95, shine: B.at.startsWith('两个') ? 0.9 : 0.5 });
      lens(v, 1, () => {
        if (p.lift > 0.02) { box(291, 66, 78, 156, '#1c1630'); fade(ramp(p.lift, 0, 0.3), () => H.carried(178, 250 + (1 - ramp(p.lift, 0.3, 1)) * 18, now, { who: ['priestman', 'priestman', 'priestman', 'priestman'], face: -1, go: 0, shine: 0.7 })); } else { const f = 1 - p.lift, pull = B.at.startsWith('派去'); person('hophni', 268, 246, { face: 1, h1: pull ? [22, -78] : [14, -46], breath: br(now) }); person('phinehas', 394, 246, { face: -1, h1: pull ? [22, -78] : [14, -46], breath: br(now, 1) }); void f; [['man', 60], ['man2', 100], ['brother', 140]].forEach(([w, x], n) => person(w, x, 252, { face: 1, nod: 0.2, h1: [16, -48], breath: br(now, n) })); }
      });
    },
    empty({ now, p }) { const v = cam(p, now); H.inside(v, now, { night: 1, lamp: 0.85, veil: 0.95, shine: 0 }); lens(v, 1, () => { box(291, 66, 78, 156, '#1c1630'); poly([[291, 222], [369, 222], [369, 210], [291, 210]], '#2a2144'); for (const x of [312, 346]) box(x, 212, 9, 3, 'rgba(224,169,76,.35)', 1); oval(330, 214, 26, 4, 'rgba(0,0,0,.25)'); }); },
    /** 约柜从会幕前抬走 */
    pass({ s, now, p, B }) {
      const v = cam(p, now); H.court(v, now, { kind: 'day', open: 1, lit: 0.15, fire: 0, sun: [70, 34, 17] });
      lens(v, 1, () => { const x = lerp(120, -210, p.go) - (B.at.startsWith('从前') ? s * 5 : 0); person('eli', 304, 242, { face: -1, h1: [22, -52], nod: -0.05, breath: br(now) }); staff(282, 244, 84); H.carried(x, 250, now, { who: ['priestman', 'priestman', 'priestman', 'priestman'], face: -1, shine: 0.45 }); person('hophni', x + 150, 254, { face: -1, step: now * 5.4 }); person('phinehas', x + 194, 250, { face: -1, step: now * 5.4 + 1.4 }); });
    },
    /** 约柜进营，全营欢呼 */
    cheer({ s, now, p, B }) {
      const v = cam(p, now); v.cy += Math.sin(now * 26) * 0.7; sky('noon', v, now, { sun: [90, 26, 15], hills: ['#a9b095', '#94a27c'], y: 190 });
      lens(v, 0.6, () => { box(-1600, 200, 3600, 600, '#b5b078'); for (const [x, k] of [[-260, 0.8], [-110, 0.76], [60, 0.7], [330, 0.72], [480, 0.8], [640, 0.76]]) tent(x, 210, k, 0, '#5a4650', '#43343e'); });
      lens(v, 1, () => {
        flat(214, '#c8b67c'); const up = (n) => 0.5 + 0.5 * Math.sin(now * 6 + n * 1.7);
        for (let j = 0; j < 3; j++) for (let i = 0; i < 44; i++) { const n = i + j * 44, X = -320 + i * 24 + j * 8, Y = 222 + j * 6 - up(n) * 3; soldier(X, Y, 1.7, ISR[n % 3], '#7a4c34'); limb([[X - 2, Y - 18], [X - 5, Y - 32 - up(n) * 3]], '#a26a44', 1.8); }
        H.carried(200, 254, now, { who: ['priestman', 'priestman', 'priestman', 'priestman'], face: 1, go: 0, shine: 0.9 });
        [['man', -40, 1], ['servant', 6, 1], ['man2', 52, 1], ['brother', 352, -1], ['man', 398, -1], ['servant', 444, -1]].forEach(([w, x, f], n) => { const y = 262 - up(n) * 5; person(w, x, y, { face: f, h1: [12, -112 - up(n) * 4], h2: n % 2 ? null : [2, -108 - up(n + 2) * 4] }); if (n % 2) spear(x + f * 12, y - 66, 92, f * 0.08); });
        S.dust(276, now, 0.2);
      });
    },
    /** 埃及的灾：一大片蝗虫压过来 */
    egypt({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 120, 18], hills: null });
      lens(v, 0.5, () => { box(-1600, 196, 3600, 700, '#b07a50'); for (const [x, w, h] of [[-60, 110, 74], [60, 150, 104], [470, 130, 88]]) { poly([[x - w / 2, 198], [x, 198 - h], [x + w / 2, 198]], '#c08a5c'); poly([[x, 198 - h], [x + w / 2, 198], [x + w * 0.12, 198]], '#94644a'); } });
      lens(v, 1, () => {
        flat(228, '#a87048'); S.palm(330, 238, 1, now); S.palm(66, 240, 0.86, now + 2); S.wheat(-300, 700, 252, 26, now, 1000 * cl((s - 1) / 6) - 300);
        const go = cl(s / 5); for (let n = 0; n < 230; n++) { const a = RN[n], b = RN[n + 230], x = lerp(560, -40, go) + a * 520 - 60 + Math.sin(now * 3 + n) * 9, y = -30 + b * 200 + Math.sin(now * 5 + n * 2) * 5, w = 2 + 2 * RN[(n + 90) % 600]; limb([[x - w, y], [x + w, y - 1]], '#33202c', 2.2); limb([[x, y - 1], [x - 2, y - 5 * Math.abs(Math.sin(now * 14 + n))]], '#4f3440', 1.4); }
        [['egypt1', 168, 1], ['egypt2', 214, 1]].forEach(([w, x, f], n) => person(w, x, 256, { face: f, lean: -0.1, h1: [14, -100 + Math.sin(now * 6 + n) * 3], h2: [6, -96] }));
      });
    },
    /** 打起来：左边以色列人，约柜在中间；右边非利士人 */
    fight({ s, now, p, B }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [120, 34, 15], hills: ['#a9b095', '#94a27c'], y: 188 });
      lens(v, 1, () => {
        flat(212, '#cbb67c'); const a = p.go * 34 - p.back * 170 - (p.back > 0.5 ? s * 7 : 0), b = -p.back * 120, f = p.back > 0.4;
        troop(-250 + a, 220, 26, 5, 1.25, 0, now, 1); troop(290 + b, 220, 22, 5, 1.25, 1, now, 1); S.banner(-60 + a, 226, 66, '#e9dcc0', now); S.banner(420 + b, 226, 66, '#c9503f', now, -1);
        const ax = 86 + p.go * 24 - p.back * 40; H.carried(ax, 252, now, { who: ['priestman', 'priestman', 'hophni', 'phinehas'], face: 1, go: p.go > 0.02 && !f, shine: 0.85 });
        [['man', 224, 0], ['servant', 262, 0.5], ['man2', -40, 1], ['brother', -82, 1.4]].forEach(([w, x, o], n) => { const X = x + p.go * 30 - ramp(p.back, 0.1 * n, 0.5 + 0.12 * n) * 330 - (f ? s * 14 : 0); person(w, X, 262, { face: f ? -1 : 1, lean: f ? 0.28 : 0.16, step: now * 8 + n, h1: f ? null : [20, -64] }); if (!f) put(X + 20, 198, 1, () => { limb([[-44, 8], [52, -8]], '#8a5a34', 2.8); poly([[51, -12], [66, -10], [53, -4]], '#c3cbd0'); }); });
        [['p1', 372, 0], ['p2', 416, 1], ['p3', 462, 0.6]].forEach(([w, x, o], n) => { const X = x - p.go * 26 - p.back * 90; phil(w, X, 260, { face: -1, lean: 0.14, step: now * 7.4 + o * 3, h1: [20, -64] }); put(X - 20, 198, 1, () => { limb([[44, 8], [-52, -8]], '#8a5a34', 2.8); poly([[-51, -12], [-66, -10], [-53, -4]], '#c3cbd0'); }); });
        S.dust(276, now, 0.24);
      });
    },
    /** 报信的人往山上跑，地往后退 */
    run({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 60, 15], hills: ['#a9b095', '#94a27c'], y: 180 }); const X = now * 62;
      lens(v, 1, () => { const top = (x) => 226 - (x - 200) * 0.2 + Math.sin((x + X) * 0.02) * 4; const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, top(x) + 14]); q.push([1900, 900]); poly(q, '#a9a066'); const r = []; for (let x = -700; x <= 1100; x += 25) r.push([x, top(x) + 20]); for (let x = 1100; x >= -700; x -= 25) r.push([x, top(x) + 44]); poly(r, '#dcc08a');
        for (let n = 0; n < 9; n++) { const x = ov((n * 160 - X) / 1440) * 1440 - 500; if (n % 3 === 0) S.tree(x, top(x) + 18, 0.95, '#6f8a5a', '#566d46'); else if (n % 3 === 1) rock(x, top(x) + 18, 0.9); else bush(x, top(x) + 18, 0.9); }
        for (let n = 0; n < 4; n++) { const u = ov(now * 1.4 + n / 4); oval(176 - u * 46, 256 - u * 10, 5 + u * 10, 3 + u * 5, `rgba(240,220,170,${0.4 * (1 - u)})`); }
        messenger(200, 258, { face: 1, lean: 0.3, step: now * 10, h1: [20 + Math.sin(now * 10) * 10, -58], h2: [-6 - Math.sin(now * 10) * 10, -54] }); });
    },
    /** 全城哭喊 */
    city({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7f5a80', '#6b4a70'], y: 180 });
      lens(v, 1, () => { flat(222, '#a07058'); [[-330, 1.3], [-190, 1.5], [-46, 1.4], [92, 1.66], [240, 1.5], [378, 1.6], [520, 1.4], [660, 1.5]].forEach(([x, k], n) => house(x, 230, k, ramp(s, n * 0.3, 0.6 + n * 0.3) * 0.9, '#b88a70', '#94694f'));
        poly([[-600, 236], [1100, 236], [1100, 420], [-600, 420]], '#b08064');
        [['woman2', 20, 1, 0], ['elder', 66, 1, 1], ['woman', 140, -1, 2], ['child', 172, -1, 3], ['man2', 236, 1, 4], ['woman', 300, -1, 5], ['servant', 346, -1, 6], ['woman2', -70, 1, 7], ['man', 430, -1, 8]].forEach(([w, x, f, n]) => { const a = ramp(s, 0.2 + n * 0.22, 0.9 + n * 0.22), q = Math.sin(now * 2.6 + n) * 2, m = n % 3; person(w, x, 252 + (n % 2) * 8, { k: w === 'child' ? 0.62 : 1, face: f, lean: m === 1 ? 0.26 * a : -0.05 * a, nod: m === 1 ? 0.4 * a : -0.2 * a, h1: m === 1 ? [lerp(6, 13, a), lerp(-40, -76, a)] : [lerp(6, 16, a), lerp(-40, -108 + q, a)], h2: m === 2 ? null : m === 1 ? [lerp(-5, 10, a), lerp(-40, -72, a)] : [lerp(-5, 4, a), lerp(-40, -104 - q, a)], breath: br(now, n) }); }); });
    },
    /** 很久以前的那个早上 */
    once({ s, now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'dawn', fire: 0, altar: false, chair: false, sun: [60, 100, 17] });
      lens(v, 1, () => { H.seat(236, 252, 1); person('eli', 236, 252, { face: -1, sit: 1, seat: 29, nod: 0.12, h1: [24, -44], breath: br(now) }); staff(212, 254, 74); person('samuelboy', 178, 254, { k: 0.75, face: 1, nod: 0.3, h1: [12, -44], h2: [10, -42], breath: br(now, 1) }); glow(200, 180, 150, 0.22); });
    },
    /** 傍晚的海边，约柜被抬走 */
    away({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 118, 22], hills: null });
      lens(v, 0.5, () => { box(-1600, 160, 3600, 600, '#6d5a86'); for (let n = 0; n < 12; n++) { const w = 26 + n * 5 + Math.sin(now * 1.4 + n) * 6; box(300 - w / 2, 163 + n * 4, w, 1.8, 'rgba(255,214,150,.6)', 1); } });
      lens(v, 0.8, () => { box(-1600, 200, 3600, 700, '#a87858'); put(436, 206, 1, () => { box(-60, -16, 120, 16, '#5a3a52'); box(-50, -66, 100, 52, '#6b4660'); for (let n = 0; n < 5; n++) box(-46 + n * 21, -64, 8, 50, '#8a5f78'); box(-60, -78, 120, 13, '#5a3a52', 2); box(-10, -46, 18, 32, '#ffcf82'); glow(0, -30, 50, 0.4); }); });
      lens(v, 1, () => { flat(226, '#9a6a50'); poly([[-1500, 246], [1900, 238], [1900, 262], [-1500, 276]], '#c08c66'); const x = 120 + cl(s / 9) * 80; for (const [w, u] of [['p3', -216], ['p1', -176], ['p2', 168]]) phil(w, x + u, 256, { face: 1, step: now * 5 + u, h1: [12, -104 + Math.sin(now * 5 + u) * 5], nod: -0.1 }); H.carried(x, 258, now, { who: ['p1', 'p2', 'p3', 'p1'], face: 1, shine: 0.7 }); for (const u of [88, -92]) plume(x + u, 258); for (const u of [-73, 63]) plume(x + u, 253, 0.96); S.dust(274, now, 0.14); });
    },
  };
  return all;
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
