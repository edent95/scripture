// 《以斯帖记》第 4 章，「讲成故事」的写法：末底改披麻蒙灰坐在王门外，以斯帖在宫里；太监哈他革一趟一趟穿过院子替两个人传话；最后她决定不等召见，自己走进去。
// 往左走 = 出宫，往右走 = 进宫，全章一致；一趟比一趟晚。布景在 esther-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

const ROOM = { cx: 200, cy: 140, z: 1.02, ex: 226, sit: 1, maid: 0, hat: 0, hold: 0, read: 0, low: 0, win: 0, kneel: 0 };
const GATE = { cx: 180, cy: 130, z: 1, mx: 60, hx: 262, bend: 0, tell: 0, give: 0, up: 0, look: 0, ask: 0 };
const START = {
  tear: { cx: 230, cy: 146, z: 1.2, rip: 0, sack: 0, ash: 0 }, ashes: { cx: 210, cy: 150, z: 1.6, rip: 1, sack: 1, ash: 0 },
  street: { cx: 60, cy: 150, z: 1.05, x: -30 },
  gateStop: { ...GATE, mx: 10 }, gateSit: GATE, gateGive: { ...GATE, cx: 100, cy: 170, z: 1.9, hx: 118, bend: 0.6, give: 1, tell: 1 }, gateLate: { ...GATE, hx: 118, bend: 0.5 }, gateRise: { ...GATE, hx: 262 },
  deep: { push: 0 }, mourn: { cx: 180, cy: 150, z: 1.05 },
  roomDay: { ...ROOM }, roomAsk: { ...ROOM, sit: 0, ex: 226 }, roomRead: { ...ROOM, sit: 0, hat: 1, hold: 1 }, roomDusk: { ...ROOM, sit: 0, ex: 150, hat: 1, win: 1 }, roomNight: { ...ROOM, sit: 0, hat: 1, ex: 226 }, roomFast: { ...ROOM, kneel: 1 },
  clothes: { cx: 200, cy: 160, z: 1.05, touch: 0 }, walkCloth: { z: 1.2 }, walkIn: { z: 1.2 }, walkBack: { z: 1.2 }, walkLast: { z: 1.15 },
  scroll: { cx: 200, cy: 145, z: 1.05, give: 0 },
  inner: { cx: 120, cy: 140, z: 0.9, x: -170, out: 0, dark: 0 },
  thirty: { cx: 200, cy: 146, z: 1.5, count: 0 }, steps: { climb: 0 }, crown: { cx: 200, cy: 150, z: 1.1 }, knock: { z: 1 }, gather: { cx: 200, cy: 170, z: 1.6 }, door: { cx: 200, cy: 130, z: 1.4, on: 0, away: 1 }, doorEnd: { cx: 200, cy: 150, z: 1.05, on: 0, away: 0 },
};
export const BEATS = chain(START, [
  ['末底改把告示看完了', 'tear', 7, { rip: 1, cx: 200, cy: 150, z: 2 }],
  ['他换上一身粗麻布', 'ashes', 7, { ash: 1, cx: 200, cy: 158, z: 1.75 }],
  ['他就这样走到城中间', 'street', 8, { x: 250, cx: 250, cy: 160, z: 1.4 }],
  ['走到王的门前，他停住了', 'gateStop', 8, { mx: 176, cx: 206, cy: 142, z: 1.25 }],
  ['门里面有一层院子', 'deep', 9, { push: 1 }],
  ['信也送到了别的省', 'mourn', 8, { cx: 190, cy: 176, z: 1.45 }],
  ['以斯帖的屋子里很静', 'roomDay', 6, { cx: 236, cy: 150, z: 1.3 }],
  ['宫女和太监跑进来', 'roomDay', 6, { maid: 1, cx: 170, cy: 154, z: 1.35 }],
  ['她站了起来。她还不知道', 'roomDay', 6, { sit: 0, cx: 226, cy: 148, z: 2.2 }],
  ['衣服送出去了。衣服又送回来了', 'walkCloth', 9, { z: 1.4 }],
  ['以斯帖摸着那叠衣服', 'clothes', 7, { touch: 1, z: 1.3, cy: 164 }],
  ['她叫来了哈他革', 'roomAsk', 7, { hat: 1, cx: 186, cy: 154, z: 1.6 }],
  ['哈他革穿过一层院子', 'gateSit', 8, { hx: 118, cx: 130, cy: 160, z: 1.35 }],
  ['末底改把事情从头讲给他听', 'gateSit', 7, { bend: 1, tell: 1, cx: 88, cy: 178, z: 2.2 }],
  ['然后他拿出一卷东西', 'scroll', 7, { give: 1, z: 1.25 }],
  ['拿给她看，他说', 'gateGive', 7, { bend: 0.3, tell: 1, give: 1, cx: 110, cy: 164, z: 1.8 }],
  ['现在，还是末底改', 'gateGive', 6, { tell: 0, give: 1, look: 1, cx: 74, cy: 176, z: 2.8 }],
  ['哈他革拿着那卷法令往回走', 'walkBack', 9, { z: 1.4 }],
  ['以斯帖把它打开', 'roomRead', 8, { read: 1, low: 0, cx: 220, cy: 150, z: 2.1 }],
  ['她走到窗前', 'roomDusk', 7, { ex: 112, cx: 110, cy: 130, z: 1.9 }],
  ['无论男女，没有被召就进到王那里', 'inner', 8, { x: 116, cx: 214, cy: 146, z: 1.02 }],
  ['能活命的只有一种情形', 'inner', 8, { x: 176, out: 1, cx: 258, cy: 146, z: 1.75 }],
  ['要是他不伸手呢', 'inner', 6, { out: 0, dark: 1, cx: 262, cy: 150, z: 1.95 }],
  ['我已经三十天没有被召进', 'thirty', 6, { cx: 198, cy: 176, z: 2 }],
  ['三十个晚上，灯点起来', 'thirty', 9, { count: 1, cx: 200, cy: 150, z: 1.15 }],
  ['哈他革又走了出去', 'walkIn', 8, { z: 1.35 }],
  ['太阳偏西了', 'gateLate', 7, { cx: 100, cy: 166, z: 1.7, look: 1 }],
  ['你不要以为你在王宫里', 'gateLate', 7, { cx: 96, cy: 178, z: 2.4, tell: 1, look: 0 }],
  ['墙那么高，门那么厚', 'gateLate', 6, { cx: 210, cy: 80, z: 0.88, tell: 0 }],
  ['你若在这个时候一声不响', 'gateLate', 8, { cx: 92, cy: 172, z: 1.9, tell: 1, bend: 1 }],
  ['他想起那个没有父母的小女孩', 'steps', 9, { climb: 1 }],
  ['谁知道你得了王后的位分', 'gateLate', 7, { cx: 76, cy: 176, z: 2.9, tell: 0, look: 1 }],
  ['哈他革把它带进去了', 'walkLast', 8, { z: 1.35 }],
  ['哈他革把那句问话说完了', 'roomNight', 6, { cx: 190, cy: 152, z: 1.4 }],
  ['王后的冠冕放在桌上', 'crown', 7, { z: 1.5, cx: 214, cy: 140 }],
  ['这一回，是她吩咐他', 'roomNight', 6, { ask: 1, cx: 200, cy: 150, z: 1.75 }],
  ['为我禁食，三天三夜', 'roomNight', 7, { cx: 214, cy: 148, z: 2.1 }],
  ['我要进去见王，不照法令', 'door', 7, { cx: 200, cy: 112, z: 2.5 }],
  ['她停了一下', 'roomNight', 8, { cx: 228, cy: 142, z: 2.9 }],
  ['从灰里站了起来', 'gateRise', 8, { hx: 118, up: 1, cx: 92, cy: 156, z: 1.7 }],
  ['一家一家去敲门', 'knock', 8, { z: 1.2 }],
  ['那天晚上，书珊城的犹大人', 'gather', 7, { cx: 200, cy: 178, z: 1.15 }],
  ['王宫里，以斯帖和她的宫女', 'roomFast', 7, { cx: 208, cy: 172, z: 1.6 }],
  ['院子尽头，王的那道门', 'doorEnd', 8, { on: 1, cx: 200, cy: 128, z: 1.7 }],
]);

const goes = (B, p, key) => Math.abs((B.p[key] ?? 0) - p[key]) > 1;
const sets = (K) => {
  const SACK = { skin: '#a56b45', hair: '#a39a92', beard: '#a39a92', cloth: '#7d6a58', top: '#7d6a58', shade: '#5f4f42', sash: '#4a3d34', wrap: undefined, edge: '#7d6a58' };
  const { g } = K, S = bibleStage(K, { ...PERSIA_FOLK, mourner: PERSIA_FOLK.mordsack, mourner2: { ...FOLK.man, ...SACK, hair: '#6f6662', beard: '#6f6662', cloth: '#6f6054', top: '#6f6054', shade: '#54473e' }, mournwoman: { ...FOLK.woman, ...SACK, beard: undefined, hair: '#6f6662', wrap: '#857566', band: '#5f4f42' }, girl: { ...PERSIA_FOLK.esthergirl, wrap: undefined } }), E = estherStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, cam, flat, oil, person } = S, crown = E.crown;
  const cycle = (x) => ((x % 1) + 1) % 1;
  const notice = (x, y, k) => E.notice(x, y - 48 * k, k);
  /** 从头上、肩上掉下来的灰 */
  const ashes = (x, y, now, a = 1) => { for (let n = 0; n < 10; n++) { const u = cycle(now * 0.4 + RN[n + 5]); oval(x + (RN[n + 60] - 0.5) * 34, y - 100 + u * 96, 1.5, 1.5, `rgba(220,214,206,${0.6 * a * (1 - u)})`); } };
  /** 一叠衣服，底在 (x, y) */
  const folded = (x, y, k) => put(x, y, k, () => { for (const [i, c, d] of [[0, '#2f7fa0', '#25667f'], [1, '#f3e6c4', '#d9c393'], [2, '#7f8a94', '#606a73']]) { box(-22 + i, -9 - i * 8, 44 - i * 2, 8.4, c, 4); limb([[-18 + i, -4 - i * 8], [18 - i, -4 - i * 8]], d, 1.6); } limb([[-21, -6], [21, -6]], '#f0b451', 1.4); });
  /** 坐在灰里的末底改 */
  const heap = (x, y, now, o = {}) => { oval(x + 4, y + 3, 50, 8, '#a59a92'); oval(x + 6, y + 1, 38, 5, '#bdb3aa'); person('mourner', x, y, { k: 1.06, sit: 1, seat: 13, legs: 'cross', lean: 0.16, nod: 0.2, ...o }); ashes(x, y, now, 0.35); };

  /** 王门外。mx 末底改（坐着时在 60），hx 哈他革，bend 哈他革弯腰，tell 末底改在讲，give 卷轴在哈他革手里，look 末底改抬头看宫墙，up 站起来 */
  const gate = (time, sit = 1) => ({ now, p, B }) => {
    const v = cam(p, now); E.gate(v, now, { time, bench: 0, open: 1 });
    lens(v, 1, () => {
      if (!sit) { for (const [x, f] of [[212, -1], [318, -1]]) E.guard(x, 236, { face: f, k: 0.96 }); const stop = goes(B, p, 'mx'); person('mourner', p.mx, 246, { k: 1.08, step: stop ? now * 4 : null, lean: 0.12, nod: stop ? 0.25 : -0.05, h1: [12, -44] }); ashes(p.mx, 246, now, 0.7); return; }
      E.guard(330, 236, { face: -1, k: 0.96 });
      const walk = goes(B, p, 'hx'), up = ramp(p.up, 0.35, 0.9), f = B.p.hx > p.hx + 1 ? 1 : -1;
      if (up < 0.03) heap(56, 246, now, { h1: p.tell > 0.4 ? [30, -44 + Math.sin(now * 2.2) * 4] : [20, -28], h2: [15, -26], nod: lerp(0.2, -0.24, p.look) }); else { oval(60, 249, 50, 8, '#a59a92'); oval(62, 247, 38, 5, '#bdb3aa'); person('mourner', 56, 246, { k: 1.06, sit: 1 - up, seat: lerp(47, 13, 1 - up), nod: lerp(0.2, -0.05, up), h1: [lerp(20, 10, up), lerp(-28, -42, up)] }); ashes(56, 246, now, 1); }
      person('hathach', p.hx, 244, { k: 1.02, face: f, step: walk ? now * 5 : null, lean: 0.34 * p.bend, nod: 0.2 * p.bend, h1: p.give > 0.5 ? [16, -52] : [14, -46], h2: p.give > 0.5 ? [10, -48] : null }); if (p.give > 0.5) E.scroll(p.hx - 18 - 12 * p.bend, 190 + 6 * p.bend, 0.62, 0, 1.1, 1);
    });
  };
  /** 以斯帖的屋子。ex 她站在哪，maid 宫女和太监进来了，hat 哈他革在，hold 哈他革拿着卷轴，read 她打开了，win 站在窗前，kneel 坐在地上禁食 */
  const room = (night, tint) => ({ now, p, B }) => {
    const v = cam(p, now); E.chamber(v, now, { night, royal: 1, open: Math.max(p.maid, p.hat) }); if (tint) E.dim(0.16, '200,80,60');
    lens(v, 1, () => {
      if (p.kneel > 0.5) { person('maid', 132, 250, { sit: 1, seat: 12, legs: 'cross', nod: 0.3 }); person('maid2', 284, 250, { sit: 1, seat: 12, legs: 'cross', face: -1, nod: 0.3 }); person('esther', 208, 246, { sit: 1, seat: 12, legs: 'cross', nod: 0.24, k: 1.04 }); return; }
      if (p.sit > 0.02) { box(p.ex - 26, 214, 50, 8, '#a83f3c', 3); for (const u of [-22, 14]) box(p.ex + u, 221, 6, 19, '#b87c2c', 2); }
      const go = goes(B, p, 'ex'); person(night ? 'esther' : 'estherqueen', p.ex, 242, { k: 1.06, face: go || p.win > 0.5 ? -1 : -1, sit: p.sit, seat: 27, step: go ? now * 4 : null, nod: p.read > 0.4 ? 0.3 : p.win > 0.5 ? -0.05 : 0.04, breath: Math.sin(now * 1.3) * 0.6, h1: p.read > 0.4 ? [29, -54] : p.win > 0.5 && !go ? [26, -66] : (p.ask ?? 0) > 0.5 ? [28, -58 + Math.sin(now * 2) * 2] : p.sit > 0.5 ? null : [13, -52], h2: p.read > 0.4 ? [16, -52] : null });
      if (p.read > 0.4) E.scroll(p.ex - 25, 184, 0.92, ramp(p.read, 0.4, 0.95), 0.06);
      if (p.maid > 0.01) { const x = lerp(-90, 146, p.maid), st = p.maid < 0.97 && B.p.maid > 0.5 && goes(B, { maid: p.maid * 40 - 40 + B.p.maid }, 'maid') ? now * 9 : null; person('maid', x, 242, { k: 1, step: st, lean: 0.12, h1: [28, -62] }); person('eunuch', x - 46, 240, { k: 1.02, step: st, lean: 0.1, h1: [20, -54] }); }
      if (p.hat > 0.01) { const x = lerp(-90, p.win > 0.5 ? 214 : 146, p.hat), st = p.hat < 0.98 ? now * 5 : null; person('hathach', x, 243, { k: 1.02, face: p.win > 0.5 ? -1 : 1, step: st, lean: 0.1, nod: 0.14, h1: p.hold > 0.5 && p.read < 0.4 ? [26, -54] : [14, -46], h2: [10, -44] }); if (p.hold > 0.5 && p.read < 0.4) E.scroll(x + 30, 186, 0.62, 0, 1.1, 1); }
    });
  };
  /** 哈他革穿过一层一层院子，镜头跟着他。dir -1 出宫、1 进宫；what 手里拿的 */
  const walk = (time, dir, who, what) => ({ s, now, p }) => {
    const span = what === 'cloth' ? (s < 4 ? ramp(s, 0, 3.8) : 1 - ramp(s, 4.6, 9)) : ramp(s, 0, 7.8), f = what === 'cloth' ? (s < 4.3 ? -1 : 1) : dir, x = dir < 0 ? lerp(560, -80, span) : lerp(-80, 560, span), move = what === 'cloth' ? s < 3.8 || (s > 4.6 && s < 8.9) : s < 7.7, v = { cx: x + f * 14, cy: 152, z: p.z };
    const N = (a, b) => E.mix(a, b, time === 'night' ? 1 : time === 'dusk' ? 0.5 : 0); E.outer(v, now, { time });
    lens(v, 1, () => {
      person(who, x, 246, { k: 1.08, face: f, step: move ? now * 5.4 : null, lean: move ? 0.08 : 0, h1: what === 'cloth' ? [24, -52] : what ? [16, -56] : [12, -46], h2: what === 'cloth' ? [20, -48] : what ? [10, -50] : null }); if (what === 'cloth') folded(x + f * 31, 192, 0.72); else if (what) E.scroll(x + f * 20, 186, 0.66, 0, 1.15, 1);
      for (const X of [105, 395]) { box(X - 9, -200, 18, 470, N('#a98458', '#2f2a4e')); } });
  };

  const rend = ({ now, p }) => {
      const v = cam(p, now); E.street(v, now, { time: 'dusk' });
      lens(v, 1, () => { box(236, 66, 190, 164, '#d0a478'); box(228, 56, 206, 14, '#e6c394', 2); for (let n = 0; n < 26; n++) box(242 + RN[n] * 168, 78 + RN[n + 40] * 140, 13, 3, 'rgba(120,74,50,.25)', 1); notice(334, 122, 1);
        const r = p.rip, sk = p.sack > 0.5, e = ramp(r, 0.35, 1); person(sk ? 'mourner' : 'mordecai', 190, 236, { k: 1.12, nod: lerp(-0.15, 0.3, r), h1: sk ? [lerp(12, 4, p.ash), lerp(-40, -112, p.ash)] : [lerp(9, 24, e), lerp(-74, -70, e)], h2: sk ? null : [lerp(3, -20, e), lerp(-74, -68, e)] });
        if (!sk && e > 0) { const x = 191, y = 236; poly([[x - 9 * e, y - 91], [x + 11 * e, y - 91], [x + 6 * e, y - 66], [x + 1, y - 50 - e * 6], [x - 4 * e, y - 66]], '#a56b45'); limb([[x - 9 * e, y - 91], [x - 4 * e, y - 66], [x + 1, y - 50 - e * 6]], '#d3d8dc', 2); limb([[x + 11 * e, y - 91], [x + 6 * e, y - 66], [x + 1, y - 50 - e * 6]], '#d3d8dc', 2); }
        if (sk && p.ash > 0.3) for (let n = 0; n < 34; n++) { const u = ((now * 0.5 + RN[n]) % 1 + 1) % 1; oval(196 + (RN[n + 40] - 0.5) * (12 + u * 54), 112 + u * 116, 1.8, 1.8, `rgba(226,220,214,${0.85 * (1 - u) * p.ash})`); }
      });
    };
  /** 夜里，里面的院子尽头，王的门关着；她站在这一头。on 她走到院子当中、停住 */
  const court2 = ({ now, p }) => {
    const v = cam(p, now); E.inner(v, now, { night: 1 });
    lens(v, 1, () => {
      if (!p.away) person('esther', 200, 246 - 22 * p.on, { k: lerp(0.84, 0.7, p.on), face: 1, h1: [9, -44], nod: -0.04 }); });
  };

  return {
    gateStop: gate('dusk', 0), gateSit: gate('day'), gateGive: gate('day'), gateLate: gate('dusk'), gateRise: gate('night'),
    roomDay: room(0), roomAsk: room(0), roomRead: room(0), roomDusk: room(0, 1), roomNight: room(1), roomFast: room(1),
    walkCloth: walk('day', -1, 'maid', 'cloth'), walkBack: walk('day', 1, 'hathach', 'scroll'), walkIn: walk('dusk', -1, 'hathach'), walkLast: walk('night', 1, 'hathach'),
    /** 从王门一层一层看进去：门套着门，最里面亮着一扇窗，坐着一个人 */
    deep({ s, now, p }) {
      const u = ramp(s, 0.4, 8) * Math.min(1, p.push * 2), z = Math.exp(lerp(0, 2.5, u)); wash(['#2f2352', '#7d4672', '#c9705a']); const L4 = [[1, '#c99f6c', '#a87f52', '#c4a27c'], [0.46, '#b58a70', '#94694f', '#a98068'], [0.21, '#8a6280', '#6d4a68', '#86607a'], [0.096, '#5a4674', '#453560', '#5a4674']];
      put(200, 150, 1, () => { g.save(); L4.forEach(([k, W, D, F], i) => { const q = k * z; if (i) { const o = L4[i - 1][0] * z; g.beginPath(); g.rect(-74 * o, -86 * o, 148 * o, 173 * o); g.clip(); } put(0, 0, q, () => { box(-900, -700, 1800, 1500, W); box(-900, 86, 1800, 900, F); for (const e of [-1, 1]) { box(e * 118 - 22, -110, 44, 200, D); box(e * 118 - 16, -60, 32, 40, '#2b4f8c'); E.rosette(e * 118, -40, 12); } box(-92, -112, 184, 20, '#2b4f8c'); for (const n of [-66, -33, 0, 33, 66]) E.rosette(n, -102, 7); limb([[-92, -90], [92, -90]], '#f0b451', 4); box(-74, -86, 148, 173, '#1d1840'); poly([[-74, 87], [74, 87], [110, 130], [-110, 130]], 'rgba(255,226,180,.25)'); }); }); g.restore();
        put(0, 0, 0.096 * z, () => { box(-74, -86, 148, 173, '#2a2450'); glow(0, 10, 120, 0.8); box(-46, -52, 92, 104, '#8a6a4a', 6); box(-39, -45, 78, 90, '#ffcf82', 4); g.save(); g.beginPath(); g.rect(-39, -45, 78, 90); g.clip(); person('estherqueen', 0, 82, { k: 1.05, face: -1, nod: 0.12, h1: [12, -46] }); g.restore(); }); });
    },
    /** 送回来的那叠衣服，和她的手 */
    clothes({ now, p }) {
      const v = cam(p, now), u = ramp(p.touch, 0.1, 0.9); wash(['#5f8f94', '#a5c9bf', '#dfe0c4']); lens(v, 0.6, () => { E.frieze(v, 0.6, 30, 15, '#2f7f7d'); box(-1600, 170, 3600, 200, '#7fb0a5'); }); 
      lens(v, 1, () => { box(-1500, 226, 3400, 600, '#9a6240'); box(-1500, 226, 3400, 5, '#f0b451'); for (const [i, c, d, e] of [[0, '#2f7fa0', '#25667f', '#4f9fc0'], [1, '#f3e6c4', '#d9c393', '#fffaf0'], [2, '#7f8a94', '#606a73', '#9faab4']]) { const y = 224 - i * 24; box(110 + i * 4, y - 23, 180 - i * 8, 23, c, 10); limb([[120 + i * 4, y - 8], [278 - i * 4, y - 8]], d, 3); limb([[122 + i * 4, y - 19], [276 - i * 4, y - 19]], e, 2.4); box(276 - i * 4, y - 20, 9, 17, d, 4); } limb([[130, 158], [196, 156], [270, 158]], '#f0b451', 2.4);
        const hx = lerp(318, 214, u) + Math.sin(now * 0.9) * 7 * u, hy = lerp(96, 146, u); poly([[hx + 40, hy - 46], [hx + 260, hy - 190], [hx + 330, hy - 90], [hx + 66, hy - 4]], '#2f8f8a'); limb([[hx + 42, hy - 44], [hx + 66, hy - 6]], '#f4cf7d', 9); limb([[hx + 54, hy - 26], [hx + 16, hy - 6]], '#b57c55', 26); oval(hx + 6, hy - 1, 24, 13, '#b57c55', -0.15); for (const [q, w] of [[-7, -34], [-1, -40], [5, -38], [10, -28]]) limb([[hx - 8, hy + q * 0.7], [hx + w * 0.7, hy + q + 3], [hx + w, hy + q * 0.6 + 8]], '#b57c55', 8.6); limb([[hx + 16, hy + 8], [hx, hy + 15], [hx - 12, hy + 14]], '#a86f4a', 8); });
    },
    /** 两只手之间的那一卷法令 */
    scroll({ now, p }) {
      const v = cam(p, now), u = ramp(p.give, 0.1, 0.9), x = lerp(168, 216, u), y = lerp(166, 146, u); wash(['#7d8fa8', '#c9b49a', '#c49a72']); glow(200, 150, 220, 0.3, '255,236,190');
      lens(v, 1, () => { limb([[-200, 270], [x - 70, y + 34]], '#7d6a58', 60); limb([[x - 92, y + 20], [x - 74, y + 58]], '#5f4f42', 8); limb([[x - 72, y + 34], [x - 34, y + 16]], '#a56b45', 26); oval(x - 24, y + 12, 27, 17, '#a56b45', -0.3); 
        limb([[560, 40], [x + 86, y - 24]], '#d9b45a', 58); limb([[x + 88, y - 52], [x + 100, y - 2]], '#7a3f4a', 8); limb([[x + 82, y - 20], [x + 46, y - 6]], '#8a5636', 26); oval(x + 40, y - 2, 25, 17, '#8a5636', -0.3);
        put(x, y, 1, () => { box(-62, -17, 124, 34, '#f3e6c4', 15); box(-62, -17, 124, 9, '#fff6dc', 6); for (const e of [-1, 1]) { oval(e * 62, 0, 8, 17, '#d9c393'); limb([[e * 62, 0], [e * 78, 0]], '#8a5a34', 7); } limb([[0, -18], [0, 18]], '#8a4a34', 5); oval(0, 3, 14, 12, '#a8432f'); limb([[-5, 0], [5, 0]], '#d9785a', 2); limb([[-3, 6], [4, 6]], '#d9785a', 2); }, -0.16);
        for (const n of [0, 1, 2]) { limb([[x - 40 + n * 13, y + 16 - n * 2], [x - 36 + n * 13, y - 8 - n * 2]], '#a56b45', 10.5); limb([[x + 28 + n * 12, y - 20 - n * 2], [x + 26 + n * 12, y + 4 - n * 2]], '#8a5636', 10.5); } });
    },
    /** 她心里的那个院子：一个没有被召的人走进去；out 金杖伸出来，dark 没有伸 */
    inner({ now, p, B }) {
      const v = cam(p, now); E.hall(v, now, { queen: 0 }); if (p.dark > 0.01) E.dim(0.42 * p.dark, '30,6,26');
      lens(v, 1, () => { const o = p.out; E.guard(24, 236, { face: 1, k: 0.96 }); person('ahasuerus', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [lerp(20, 38, o), lerp(-40, -48, o)], h2: [14, -36] }); E.scepter(HALL.seat - lerp(20, 38, o), HALL.dais - lerp(40, 48, o), 58, lerp(0.05, -1.25, o)); if (o > 0.3) glow(HALL.seat - 90, HALL.dais - 68, 50, 0.8 * o);
        const go = goes(B, p, 'x'); person('man2', p.x, 240, { k: 1, step: go ? now * 4 : null, lean: 0.1 + p.dark * 0.1, nod: 0.12 + p.dark * 0.3, h1: o > 0.6 ? [32, -56] : [12, -44] }); });
    },
    /** 告示墙前：他撕开衣领，再换上麻布，撒灰 */
    tear: (q) => rend(q), ashes: (q) => rend(q),
    /** 他哭着走过城里，两边的人让开 */
    street({ now, p, B }) {
      const v = cam(p, now); E.street(v, now, { time: 'dusk' });
      lens(v, 1, () => { 
        ['man', 'woman', 'man2', 'elder', 'woman2', 'servant', 'man', 'woman'].forEach((w, i) => { const x = -30 + i * 82, d = x - p.x, near = cl(1 - Math.abs(d) / 90); person(w, x + Math.sign(d || 1) * near * 26, 229 - near * 7, { k: 0.86, face: d > 0 ? -1 : 1, lean: -0.12 * near, h1: near > 0.4 ? [14, -56] : null, h2: near > 0.4 ? [10, -50] : null }); });
        person('mourner', p.x, 246, { k: 1.12, step: goes(B, p, 'x') ? now * 4 : null, lean: 0.16, nod: 0.2 + Math.sin(now * 2.2) * 0.07, h1: [13, -84 + Math.sin(now * 2.2) * 2], h2: [8, -82] }); ashes(p.x, 246, now); });
    },
    /** 别的省里：灶灭了，人躺在麻布和灰上 */
    mourn({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { sun: [320, 40, 13], hills: ['#2f3560', '#272b52'], y: 200 });
      lens(v, 0.75, () => { for (let n = -9; n < 15; n++) S.house(n * 96 + 20, 224, 1 + RN[n + 20] * 0.4, 0, '#5a5478', '#4a4568'); });
      lens(v, 1, () => { flat(226, '#3a3558'); 
        for (const [x, y] of [[92, 244], [292, 246], [404, 238], [-60, 240], [520, 246]]) { oval(x, y + 2, 52, 8, '#6a5c60'); oval(x, y + 1, 44, 5.6, '#857678'); }
        const lie = (who, x, y, f) => put(x, y - 9, 1, () => person(who, 0, 0, { k: 0.86, h1: [9, -60], h2: [4, -56], nod: 0.25, breath: Math.sin(now * 1.2 + x) * 0.7 }), (Math.PI / 2) * f, 1);
        lie('mourner2', 18, 246, 1); lie('mourner', 330, 248, -1); lie('mourner', -96, 242, 1);
        person('mournwoman', 176, 238, { sit: 1, seat: 12, k: 0.96, lean: 0.35 + Math.sin(now * 1.3) * 0.05, nod: 0.45, h1: [20, -42], h2: [15, -40] }); person('child', 214, 238, { sit: 1, seat: 10, k: 0.62, face: -1, lean: 0.3, nod: 0.3 }); person('mourner2', 414, 236, { sit: 1, seat: 12, k: 0.96, face: -1, lean: 0.4, nod: 0.4 + Math.sin(now * 1.1) * 0.05, h1: [18, -44], h2: [14, -42] });
        for (const u of [-13, 0, 13]) S.rock(134 + u, 250, 0.42, '#6a6484', '#575172'); box(122, 226, 24, 15, '#4a3d50', 5); limb([[118, 227], [150, 227]], '#6a5a6a', 3); for (let n = 0; n < 5; n++) { const u = ((now * 0.12 + n / 5) % 1 + 1) % 1; oval(134 + Math.sin(u * 6 + n) * 5, 222 - u * 50, 2 + u * 4, 2 + u * 4, `rgba(190,190,220,${0.16 * (1 - u)})`); } });
    },
    /** 三十盏壁龛里的灯，一夜一盏，点了又灭；她坐在下面等 */
    thirty({ s, now, p }) {
      const v = cam(p, now), n0 = p.count > 0.5 ? ramp(s, 0.3, 6.5) * 30 : 3; wash(['#141436', '#262452', '#423a68']);
      lens(v, 1, () => { box(-1500, 226, 3400, 700, '#2f2a4e'); box(-1500, 222, 3400, 5, '#d9a35a'); box(-1500, 26, 3400, 5, '#3f7f94'); box(-1500, 34, 3400, 3, '#d9a35a');
        for (let i = 0; i < 30; i++) { const x = 65 + (i % 10) * 30, y = 80 + Math.floor(i / 10) * 36, on = i < n0 ? (i > n0 - 1.6 ? 1 : 0) : 0, done = i < n0 - 1.6; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x - 10, y - 15); g.quadraticCurveTo(x, y - 30, x + 10, y - 15); g.lineTo(x + 10, y); g.closePath(); g.fillStyle = on ? '#6a4a58' : '#1d1b40'; g.fill(); if (on) glow(x, y - 8, 34, 0.7); poly([[x - 6, y - 4], [x + 7, y - 5], [x + 4, y], [x - 3, y]], '#a8683f'); if (on) { oval(x + 5, y - 10 + Math.sin(now * 8) * 0.4, 2.4, 5, '#ffe3a0'); } else if (done && i > n0 - 5) for (let m = 0; m < 2; m++) { const u = ((now * 0.5 + m / 2) % 1 + 1) % 1; oval(x + 5 + Math.sin(u * 5) * 2, y - 7 - u * 14, 1 + u * 2, 1 + u * 2, `rgba(200,200,230,${0.4 * (1 - u)})`); } }
        box(172, 214, 52, 18, '#6a3f5a', 4); person('estherqueen', 196, 238, { sit: 1, seat: 25, k: 0.98, nod: 0.12 + 0.2 * p.count, h1: [20, -34], h2: [16, -31] }); });
    },
    /** 他想起来的：一个没有父母的小女孩，一级一级走上去 */
    steps({ s, now, p }) {
      const u = p.climb > 0.5 ? ramp(s, 0.4, 7) : 0, v = { cx: lerp(120, 352, u), cy: lerp(170, 106, u), z: lerp(1.5, 1.35, u) }; wash(['#c98a5a', '#eebf82', '#fbe2ae']); lens(v, 0.3, () => { S.ridge(200, 26, '#e2ab74', 0.012, 2); });
      lens(v, 1, () => { flat(234, '#c08a5c'); for (let n = 0; n < 7; n++) { box(150 + n * 34, 234 - (n + 1) * 14, 1200, 14 * (n + 1), n % 2 ? '#d6a672' : '#dfb382'); box(150 + n * 34, 234 - (n + 1) * 14, 1200, 2.6, '#f2d3a2'); }
        box(384, -40, 30, 176, '#c78f5e'); box(500, -40, 30, 176, '#c78f5e'); box(376, -46, 162, 14, '#3f7f94'); 
        const x = lerp(96, 420, u), st = cl(Math.floor((x - 146) / 34) + 1, 0, 7), y = 236 - st * 14, k = lerp(0.6, 1, ramp(u, 0.1, 0.75)), go = p.climb > 0.5 && u < 0.99 ? now * 6 : null; person('mordecai', 62, 238, { k: 1.02, h1: u < 0.1 ? [27, -46] : [lerp(27, 10, ramp(u, 0.1, 0.3)), lerp(-46, -40, ramp(u, 0.1, 0.3))] }); person(u < 0.45 ? 'girl' : 'esther', x, y, { k, step: go, face: 1, h1: u < 0.1 ? null : [10, -42], h2: u < 0.1 ? [-9, -70] : null }); if (u > 0.82) { glow(420, 48, 46, 0.6 * ramp(u, 0.82, 1)); crown(x + 2, y - 99 * k, 0.6 * ramp(u, 0.82, 0.95)); } });
    },
    /** 夜里挨家敲门：走到哪，哪一家的门就亮 */
    knock({ s, now }) {
      const x = lerp(-10, 560, ramp(s, 0.2, 7.5)), v = { cx: x + 24, cy: 158, z: 1.3 }; S.sky('night', v, now, { sun: [330, 30, 13], hills: ['#2c3260', '#252a54'], y: 200 });
      lens(v, 0.7, () => { for (let n = -9; n < 16; n++) S.house(n * 100 + 44, 222, 1.1, 0, '#4d4a74', '#403d64'); });
      lens(v, 1, () => { flat(226, '#393458'); for (let n = 0; n < 7; n++) { const hx = 30 + n * 100, on = ramp(x, hx - 6, hx + 30); S.house(hx, 228, 1.35, 0, '#8a7690', '#74627c'); if (on > 0.02) { glow(hx, 200, 70, 0.55 * on, '255,196,110'); fade(on, () => { box(hx - 13.5, 187, 24.5, 41, '#ffcf82', 2); }); person(['man', 'woman', 'elder', 'woman2', 'man2', 'woman', 'man'][n], hx + 2, 229, { k: 0.74 * Math.min(1, 0.4 + on), a: on > 0.4 ? 1 : 0, face: x > hx ? 1 : -1, h1: [16, -48] }); } }
        const near = Math.abs((((x + 24) % 100) + 100) % 100 - 50) < 13; person('mourner', x, 244, { k: 1.08, step: x < 558 ? now * 6 : null, h1: near ? [24, -74 + Math.sin(now * 14) * 3] : [16, -52] }); ashes(x, 244, now, 0.4); });
    },
    /** 城里的犹大人围坐着，桌上是空的 */
    gather({ now, p }) {
      const v = cam(p, now); wash(['#1a1634', '#332646', '#533a4e']); lens(v, 0.7, () => { for (let n = -9; n < 14; n++) box(n * 120 + 20, 60, 34, 46, '#141430', 16); box(-1500, 150, 3400, 4, '#6a4a58'); });
      lens(v, 1, () => { flat(222, '#3d2a40'); glow(200, 190, 190, 0.5, '255,180,100');
        [['man', 60], ['woman', 104], ['elder', 150], ['man2', 250], ['woman2', 296], ['servant', 342]].forEach(([w, x], i) => person(w, x, 224, { k: 0.86, sit: 1, seat: 16, face: x < 200 ? 1 : -1, nod: 0.3 + Math.sin(now * 0.9 + i) * 0.03, h1: [19, -35], h2: [15, -34] }));
        poly([[84, 214], [316, 214], [340, 232], [60, 232]], '#8a5a44'); box(60, 232, 280, 6, '#6a4236'); for (const [x, y] of [[120, 222], [164, 226], [240, 226], [284, 222]]) { oval(x, y, 15, 3.6, '#c99a6a'); oval(x, y - 0.6, 11, 2.3, '#6f4a3a'); } oil(196, 220, 1.1, now);
        person('mourner', 14, 246, { k: 0.98, sit: 1, seat: 13, nod: 0.35, h1: [20, -38], h2: [16, -36] }); person('child', 386, 246, { k: 0.66, face: -1, sit: 1, seat: 11, nod: 0.2 }); });
    },
    /** 桌上的冠冕，她的影子落在墙上 */
    crown({ now, p }) {
      const v = cam(p, now); wash(['#22284e', '#3f4470', '#5f5a80']); lens(v, 0.6, () => { E.frieze(v, 0.6, 14, 15, '#263a60'); }); glow(290, 130, 170, 0.6);
      lens(v, 1, () => { person('esther', 120, 300, { k: 1.7, nod: 0.16, breath: Math.sin(now * 1.2) * 0.5, h1: [12, -44] }); box(168, 208, 1500, 700, '#6a4236'); box(160, 200, 1500, 10, '#9a6240', 2); limb([[162, 201], [1600, 201]], '#f0b451', 2.4); oval(232, 199, 46, 8, '#4f3170'); box(190, 184, 84, 15, '#6a4590', 7); crown(232, 184, 2.1, 0.8 + 0.2 * Math.sin(now * 1.4)); oil(312, 198, 1.7, now); });
    },
    door: (q) => court2(q), doorEnd: (q) => court2(q),
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
