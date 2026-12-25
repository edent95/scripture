// 《以斯帖记》第 1 章，「讲成故事」的写法：什么都给人看过了的王，叫不来自己的王后；最后身边留下一把空椅子。
// 人物长相在 bible-stage.js 的 FOLK，王宫在 esther-stage.js。瓦实提为什么不来，经文没写，画面也只画她坐着没动。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { DINING, FEAST, FLOOR, GATE, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

const START = {
  // 高台上的王宫；ride 送信的马跑出多远
  city: { cx: 200, cy: 150, z: 0.75, sun: 0 },
  // 大殿：loot 摆出来的财宝有多少，crowd 站着看的人，lean 王往前倾，raise 抬手，mem 米母干走上前，turn 王转头看旁边
  hall: { cx: 200, cy: 146, z: 0.8, loot: 0, crowd: 1, lean: 0, raise: 0, mem: 0, turn: 0, night: 0, nod: 0, talk: 0 },
  // 花园酒席：in 卖菜的人走到哪，seven 七个太监走到哪，cup 王的杯子举多高
  feast: { cx: 200, cy: 146, z: 0.8, night: 0, walk: -150, seven: 520, cup: 0, look: 0, guests: 1, stiff: 0, sip: 0 },
  // 王后的宴厅：row 太监走到哪，down 杯子放下，bow 带头的弯腰
  women: { cx: 220, cy: 150, z: 0.9, row: -260, down: 0, bow: 0, look: 0 },
  path: { cx: 200, cy: 160, z: 1, row: 320 },
  well: { cx: 200, cy: 170, z: 1.2, tell: 0 }, home: { cx: 200, cy: 170, z: 1.2, away: 0 },
  desk: { cx: 200, cy: 180, z: 1.2, seal: 0 },
  gate: { cx: 180, cy: 150, z: 0.9, ride: 160 }, road: { cx: 200, cy: 170, z: 1, go: 0 },
};
export const BEATS = chain(START, [
  ['书珊城建在高台上', 'city', 7, { sun: 1, cx: 205, cy: 130, z: 1.05 }],
  ['住在里面的是波斯的王', 'hall', 7, { cx: 326, cy: 158, z: 1.95, crowd: 0 }],
  ['他作王第三年', 'feast', 5, { cx: 300, cy: 176, z: 1.7, cup: 1, walk: -400 }],
  ['军队来了，贵族来了', 'hall', 7, { crowd: 1, cx: 130, cy: 152, z: 0.92 }],
  ['王叫人把库房打开', 'hall', 7, { loot: 0.4, raise: 1, cx: 190, cy: 178, z: 1.5 }],
  ['看完一样，还有一样', 'hall', 9, { loot: 1, raise: 0.4, cx: 180, cy: 156, z: 1.0 }, 'days'],
  ['最后一天，殿里堆得高高的', 'hall', 7, { loot: 1, raise: 0, lean: 0.22, cx: 300, cy: 162, z: 1.75 }],
  ['他又摆了一场，七天', 'feast', 7, { cx: 180, cy: 140, z: 0.78, walk: -330 }],
  ['有个卖菜的人', 'feast', 7, { walk: 128, cx: 128, cy: 190, z: 1.9 }],
  ['头上是白的和蓝的布幔', 'feast', 7, { cx: 200, cy: 76, z: 1.35 }],
  ['酒倒进金杯里', 'feast', 7, { cx: 142, cy: 172, z: 2.7, sip: 1 }],
  ['喝多喝少，随各人的意', 'feast', 6, { cx: 190, cy: 172, z: 1.35, sip: 0 }],
  ['王宫的另一头', 'women', 7, { cx: 226, cy: 158, z: 1.1 }],
  ['第七天，王喝酒喝得心里高兴', 'feast', 6, { night: 0.85, cup: 1, walk: 128, cx: 306, cy: 174, z: 1.95 }],
  ['他看着满园子的人', 'feast', 6, { cup: 0.4, cx: 196, cy: 156, z: 0.95 }],
  ['他叫来面前侍候的七个太监', 'feast', 7, { seven: 246, cup: 0, look: 1, cx: 200, cy: 178, z: 1.4 }],
  ['七个人排成一行', 'path', 7, { row: 70, cx: 150, cy: 176, z: 1.3 }],
  ['妇女那边的说话声停了', 'women', 7, { row: 142, bow: 1, cx: 172, cy: 176, z: 1.45 }],
  ['瓦实提把杯子放在桌上', 'women', 6, { down: 1, bow: 0.3, look: 1, cx: 200, cy: 194, z: 2.5 }],
  ['她只要站起来', 'women', 6, { cx: 236, cy: 164, z: 2.1 }],
  ['她没有站起来', 'women', 7, { cx: 200, cy: 158, z: 1.12, bow: 0 }],
  ['七个人又排成一行往回走', 'path', 8, { row: 330, cx: 250, cy: 172, z: 1.15 }, 'back'],
  ['王望着门口', 'feast', 6, { night: 0.9, seven: -520, look: 1, cup: 0.5, cx: 220, cy: 160, z: 1.1 }],
  ['进来的只有七个太监', 'feast', 7, { seven: 4, cx: 60, cy: 172, z: 1.35 }, 'enter'],
  ['有人把送到嘴边的酒', 'feast', 7, { stiff: 1, cup: 0.55, cx: 312, cy: 166, z: 2.3 }],
  ['一百二十七个省都听他的', 'feast', 6, { cx: 230, cy: 158, z: 1.0 }],
  ['王把懂得法令的人叫到大殿里', 'hall', 7, { crowd: 0, cx: 200, cy: 150, z: 0.95 }, 'law'],
  ['王旁边还有一把椅子', 'hall', 7, { cx: 392, cy: 158, z: 1.85 }, 'law'],
  ['该怎样处置她', 'hall', 7, { raise: 1, lean: 0.12, cx: 300, cy: 162, z: 1.6 }, 'law'],
  ['七个人里，有一个', 'hall', 6, { raise: 0, lean: 0, mem: 1, cx: 190, cy: 176, z: 1.6 }, 'law'],
  ['米母干说，「也得罪了', 'hall', 7, { mem: 1, talk: 1, cx: 226, cy: 168, z: 1.45 }, 'law'],
  ['王抬起眼睛', 'hall', 5, { mem: 1, lean: 0.16, cx: 322, cy: 148, z: 2.6 }, 'law'],
  ['打水的女人会一个告诉一个', 'well', 8, { tell: 1, cx: 200, cy: 176, z: 1.5 }],
  ['等她们回到家里', 'home', 7, { away: 1, cx: 200, cy: 178, z: 1.6 }],
  ['另外六个人你看我', 'hall', 6, { mem: 1, talk: 0, lean: 0, look: 1, cx: 84, cy: 176, z: 1.7 }, 'law'],
  ['米母干已经想好了办法', 'desk', 8, { seal: 1, cx: 214, cy: 196, z: 2.5 }],
  ['瓦实提不得再到亚哈随鲁王面前来', 'women', 7, { row: -500, down: 1, look: 0, cx: 236, cy: 160, z: 1.3 }, 'alone'],
  ['至于王后的位分', 'hall', 6, { mem: 1, talk: 1, turn: 1, cx: 420, cy: 160, z: 1.9 }, 'law'],
  ['王觉得这话好', 'hall', 6, { mem: 1, talk: 0, turn: 0, raise: 1, cx: 220, cy: 156, z: 1.15 }, 'law'],
  ['抄写的人坐成一排', 'desk', 7, { seal: 0, cx: 190, cy: 176, z: 1.25 }, 'row'],
  ['信从王门送出去', 'gate', 8, { ride: -260, cx: 130, cy: 156, z: 1.05 }],
  ['这下子，再远的地方', 'road', 7, { go: 1, cx: 220, cy: 164, z: 1.0 }],
  ['花园里的客人都走了', 'feast', 7, { night: 1, guests: 0, stiff: 0, look: 0, walk: -600, seven: 900, cup: 0, cx: 190, cy: 158, z: 1.0 }, 'end'],
  ['王一个人坐在大殿里', 'hall', 7, { night: 1, crowd: 0, loot: 1, mem: 0, raise: 0, talk: 0, lean: 0.12, nod: 0.2, cx: 260, cy: 148, z: 0.85 }],
  ['他转过头。旁边那把椅子', 'hall', 8, { turn: 1, lean: 0, nod: 0.05, cx: 380, cy: 156, z: 1.7 }],
].map(([at, set, dur, q, how]) => [at, set, dur, { ...q, how: how ?? '' }]));

const CAST = {
  seller: { skin: '#94603d', hair: '#1d1518', top: '#8f9a5a', edge: '#e8cf9a', cloth: '#8f9a5a', shade: '#6f7a42', sash: '#6b4a30', gown: 1, wrap: '#d9c49a', band: '#6b4a30', beard: '#1d1518' },
  courier: { ...PERSIA_FOLK.scribe, cloth: '#b8733a', top: '#b8733a', shade: '#93592a', wrap: '#b8433a', band: '#f4cf7d', gown: 0 },
  officer: { ...PERSIA_FOLK.guard, cloth: '#6a7f5a', top: '#6a7f5a', shade: '#4f6242', turban: '#c9a04a', sash: '#8c3a34' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...PERSIA_FOLK, ...CAST }), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam } = S;
  const moving = (s, B, now, i = 0) => (s < Math.min(B.dur, 3.1) ? now * 7 + i * 0.9 : null);
  /** 七个太监排成一行，带头的在 x，往 face 走 */
  const seven = (x, y, face, step, o = {}, k = 1) => { for (let i = 6; i >= 0; i--) person(i % 3 === 1 ? 'harbona' : i % 3 === 2 ? 'eunuch2' : 'eunuch', x - face * i * 27 * k, y + (i % 2) * 2, { k, face, step: step(i), ...(i ? {} : o) }); };
  /** 骑着马的信差，头朝 face */
  const rider = (x, y, k, face, now, i) => put(x, y - Math.abs(Math.sin(now * 7 + i)) * 5 * k, k, () => { S.steed(0, 0, 1, now + i, i % 2 ? '#8a5a3c' : '#e9dcc4', i % 2 ? '#6d4530' : '#c9b99c'); person('courier', -6, -30, { sit: 1, seat: 26, lean: 0.3, h1: [32, -40], h2: [28, -38] }); box(-26, -56, 15, 13, '#6b4a30', 3); limb([[-26, -50], [-11, -50]], '#f0c46a', 2); }, 0, face);
  /** 打开的箱子，里面是金子 */
  const chest = (x, y, k, c = '#8a5a34') => put(x, y, k, () => { poly([[-24, -24], [-28, -44], [20, -44], [24, -24]], '#6d4530'); glow(0, -26, 34, 0.35); for (const [u, w] of [[-15, -25], [-5, -28], [6, -27], [15, -25], [0, -23]]) oval(u, w, 7, 5, u % 2 ? '#ffdf95' : '#f0b451'); box(-25, -24, 50, 24, c, 2); for (const u of [-16, 14]) box(u, -24, 4, 24, '#f0b451'); box(-3, -18, 7, 8, '#ffdf95', 1); });
  const LOOT = [[176, 'c'], [122, 'j'], [66, 'c'], [148, 'g'], [96, 'g'], [208, 'j'], [36, 'j'], [8, 'c'], [-20, 'g'], [-48, 'j']];
  const seated = (who, x, face, nod, now, i, o = {}) => person(who, x, FLOOR, { face, sit: 1, seat: FEAST.sitH, nod, breath: Math.sin(now * 1.1 + i) * 0.5, ...o });

  return {
    /** 高台上的王宫，太阳出来 */
    city({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, lerp(196, 96, p.sun), 19], hills: ['#a5788a', '#7d5c74'] });
      lens(v, 0.6, () => { box(-1600, 196, 3600, 300, '#c99a78'); E.span(v, 0.6, 62, (x, n) => { if (Math.abs(x - 200) > 160) S.house(x + 12, 214, 0.8 + 0.2 * RN[(((n * 5) % 90) + 90) % 90], 0, '#d9b48c', '#b78e6a'); }); E.citadel(200, 214, 1.35, '#e6b878', '#bf8a58'); });
      lens(v, 0.85, () => { box(-1600, 228, 3600, 300, '#6f9ab0'); E.span(v, 0.85, 66, (x, n) => limb([[x + Math.sin(now * 0.7 + n) * 6, 240 + (n & 1) * 16], [x + 30 + Math.sin(now * 0.7 + n) * 6, 240 + (n & 1) * 16]], 'rgba(255,232,196,.6)', 2)); });
      lens(v, 1, () => { box(-1600, 268, 3600, 300, '#7a8a5c'); for (const [x, k] of [[-40, 1.05], [16, 0.8], [392, 1.1], [452, 0.85], [-220, 1], [640, 1]]) S.palm(x, 276, k, now); });
    },
    hall({ s, now, p: q0, B }) {
      // 从别处切回来时，这几样直接用这一刻的样子，不从头再演一遍
      const p = { ...q0, night: B.p.night, crowd: B.p.how === 'law' ? 0 : B.p.crowd, mem: B.p.how === 'law' && !B.at.startsWith('七个人里') ? B.p.mem : q0.mem, loot: B.p.night ? B.p.loot : q0.loot }, v = cam(p, now), days = B.p.how === 'days' ? 0.42 - 0.42 * Math.cos(Math.min(s, 6.2832) * 2) : 0, law = B.p.how === 'law'; E.hall(v, now, { night: Math.max(p.night * 0.95, days) });
      lens(v, 1, () => {
        const gap = p.night > 0.5 ? 1 : 0;
        // 客人：后面一排兵，前面两排贵族和首领
        if (p.crowd > 0.02) fade(p.crowd * 3, () => { for (let n = 0; n < 9; n++) S.soldier(-150 + n * 24, 231, 2.6, n % 2 ? '#8a6a3c' : '#6a7f5a', '#a0653f'); });
        if (p.crowd > 0.5) [['officer', 232], ['noble', 196], ['noble2', 160], ['memucan', 124], ['man2', 88], ['noble', 52], ['officer', 16], ['noble2', -20], ['man', -56], ['elder', -92]].forEach(([w, x], i) => person(w, x - 34, 236, { nod: 0.06 * Math.sin(now * 0.6 + i), breath: Math.sin(now + i) * 0.4, ...(p.loot > 0.05 && i % 3 === 0 ? { h1: [30, -62 + Math.sin(now * 1.4 + i) * 3] } : {}) }));
        // 财宝，摆在人前面
        LOOT.forEach(([x, t], i) => { const a = cl(p.loot * LOOT.length * 1.02 - i); if (a <= 0.02) return; const y = 262 + (i % 2) * 8; put(0, (1 - a) * 14, 1, () => fade(a, () => { if (t === 'c') chest(x, y, 1); else if (t === 'j') { E.wineJar(x, y, 1, i % 4 ? '#f0b451' : '#dbe3ea'); E.goblet(x + 21, y, 1, i); } else { for (const [u, w, q] of [[-13, 0, 0], [0, 0, 1], [13, 0, 3], [-6, -16, 2], [7, -16, 0]]) E.goblet(x + u, y + w, 1, q, i % 2 ? '#dbe3ea' : '#f0b451', i % 2 ? '#97a5b2' : '#c4822c'); } })); });
        // 懂法令的七个首领
        if (law) { const W = ['elder', 'noble2', 'man2', 'noble', 'wiseman', 'man']; W.forEach((w, i) => { const q = B.p.look ? ramp(s, 0.4 + (i % 3) * 0.3, 1.2 + (i % 3) * 0.3) : 0; person(w, 158 - i * 31, 236 + (i % 2) * 5, { face: q > 0.5 && i % 2 === 0 ? -1 : 1, nod: 0.1 * q + 0.03 * Math.sin(now * 0.7 + i), breath: Math.sin(now + i) * 0.4 }); }); const mx = lerp(186, 226, p.mem); person('memucan', mx, 240, { step: B.p.mem && p.mem < 0.97 && p.mem > 0.02 ? now * 6 : null, h1: p.talk > 0.05 ? [lerp(8, 32, p.talk), lerp(-40, -66 + Math.sin(now * 2) * 4, p.talk)] : undefined, lean: 0.04 }); }
        E.guard(-178, 232); if (!law && p.crowd < 0.5 && !gap) { E.guard(214, 232); E.guard(120, 232); }
        // 王：turn 过一半就转向旁边那把椅子
        const t = p.turn > 0.5; person('ahasuerus', HALL.seat, HALL.dais, { face: t ? 1 : -1, sit: 1, seat: HALL.sitH, lean: p.lean, nod: p.nod + (law ? (p.lean > 0.14 ? -0.12 : 0.04) : 0), breath: Math.sin(now * 1.1) * 0.6, h1: [lerp(17, 40, p.raise), lerp(-41, -62 + Math.sin(now * 1.6) * 3 * p.raise, p.raise)] });
        if (gap) S.oil(262, 226, 1.1, now, 1);
      });
      E.dim(0.16 * p.night);
    },
    feast({ s, now, p: q0, B }) {
      const p = { ...q0, night: B.p.night, walk: B.at.startsWith('有个卖菜') ? q0.walk : B.p.walk, seven: B.at.startsWith('王望着') ? B.p.seven : q0.seven }, v = cam(p, now), G = B.p.guests === 0 ? 0 : 1, st = p.stiff; E.feast(v, now, { night: p.night });
      lens(v, 1, () => {
        const face = (x) => (B.p.look && B.p.seven < 0 ? -1 : x < FEAST.king ? 1 : -1), talk = (i) => (st > 0.3 || B.p.look ? 0 : Math.sin(now * 1.2 + i * 2) * 0.08);
        if (G) {
          seated('noble', 52, face(52), talk(0), now, 0, { h1: [26, -48 - (1 - st) * 6 * Math.sin(now * 0.8)] }); E.goblet(52 + face(52) * 27, 236 - 46, 0.8, 1);
          seated('noble2', -98, face(-98), talk(1), now, 1); seated('officer', 470, -1, talk(2), now, 2);
          for (const [i, w, x] of [[0, 'man', -44], [1, 'woman2', -146], [2, 'elder', 416], [3, 'woman', 540], [4, 'man2', -196]]) person(w, x, 232, { face: i === 3 || (i === 2) ? -1 : face(x), nod: talk(i), breath: Math.sin(now + i) * 0.4 });
        }
        // 卖菜的人
        if (p.walk > -320 && G) { const go = Math.abs(B.p.walk - p.walk) > 4; person('seller', p.walk, 244, { step: go ? now * 4.4 : null, nod: p.sip > 0.3 ? 0.3 : go ? 0.35 : 0.05, lean: go ? 0.08 : 0, h1: go ? [18, -52] : [23, -60 - 8 * p.sip], h2: go ? [-4, -46] : undefined, face: B.p.look && B.p.seven < 0 ? -1 : 1 }); if (!go) E.goblet(p.walk + (B.p.look && B.p.seven < 0 ? -1 : 1) * 26, 244 - 58 - 8 * p.sip, 0.95, 0); }
        // 倒酒的人
        if (G && p.walk > 0 && p.night < 0.5) { person('eunuch', 186, 244, { face: -1, lean: 0.1, h1: [22, -54 - 6 * p.sip], h2: [14, -44] }); put(168, 214 - 6 * p.sip, 0.62, () => E.wineJar(0, 0, 1), -0.35 - 0.5 * p.sip); if (p.sip > 0.5) limb([[156, 182], [155, 187]], '#8f2f48', 2.4); }
        // 王和他的杯子
        const cy = lerp(-50, -74, p.cup); person('ahasuerus', FEAST.king, FLOOR, { face: -1, sit: 1, seat: 27, lean: 0.03 + 0.1 * st, nod: st * 0.12 - 0.06 * p.cup, breath: Math.sin(now * (1 + st * 2)) * (0.5 + st), h1: [33, cy], h2: st > 0.05 ? [lerp(12, 24, st), lerp(-35, -31, st)] : undefined });
        if (G) E.goblet(FEAST.king - 34, FLOOR + cy + 4, 1, 0); if (st > 0.02) glow(FEAST.king, 170, 80, 0.34 * st, '232,90,60');
        // 七个太监
        if (B.p.how === 'enter') seven(p.seven, 250, 1, (i) => moving(s, B, now, i), { nod: 0.4 }); else if (B.p.how !== 'end' && p.seven > -300 && p.seven < 500 && p.night > 0.3) { if (B.p.stiff) seven(p.seven, 250, 1, () => null, { nod: 0.5, lean: 0.12 }); else for (let i = 0; i < 7; i++) person(i % 3 === 1 ? 'harbona' : i % 3 === 2 ? 'eunuch2' : 'eunuch', p.seven - i * 30 + 0, 254 + (i % 2) * 3, { face: 1, nod: 0.25, lean: 0.06, step: moving(s, B, now, i) }); }
        if (B.p.how === 'end') { const x = lerp(20, 206, ramp(s, 0.2, 4.4)); person('eunuch', x, 246, { step: s < 4.4 ? now * 5 : null, lean: s > 4.4 ? 0.3 : 0.05, nod: 0.15, h1: [22, -46], h2: [20, -44] }); box(x + 10, 197, 28, 4, '#8a5a34', 2); E.goblet(x + 17, 197, 0.7, 1); E.goblet(x + 27, 197, 0.7, 0); put(98, 246, 1, () => E.goblet(0, 0, 0.9, 1), 1.5); }
      });
      if (st > 0.02) E.dim(0.14 * st);
    },
    women({ s, now, p, B }) {
      const v = cam(p, now), alone = B.p.how === 'alone'; E.dining(v, now, { night: 1, kingFace: -1 });
      lens(v, 1, () => {
        const L = p.look > 0.4, n = (i) => (L ? 0.05 : Math.sin(now * 1.3 + i * 2) * 0.09);
        if (!alone) { for (const [i, w, x] of [[0, 'lady', 176], [1, 'woman2', 296], [2, 'lady2', 432], [3, 'maid', 470]]) if (i || !B.p.bow) person(w, x, 232, { face: x < 236 ? 1 : -1, nod: n(i), breath: Math.sin(now + i) * 0.4 });
          person('lady2', DINING.haman - 6, FLOOR, { sit: 1, seat: DINING.sitH, face: 1, nod: n(5) }); person('lady', DINING.esther + 4, FLOOR, { sit: 1, seat: DINING.sitH, face: -1, nod: n(6), h1: L ? undefined : [30, -52 + Math.sin(now) * 4] }); }
        // 瓦实提：坐着，杯子从手里放到桌上
        const hx = lerp(30, 38, p.down), hy = lerp(-62, -36, p.down), back = p.down > 0.97 && s > 1.2 && B.p.down ? ramp(s, 3.4, 4.6) : 0; person('vashti', DINING.king + 4, FLOOR, { face: -1, sit: 1, seat: 25, nod: alone ? 0.16 : 0, lean: 0.05 * p.down * (1 - back), breath: Math.sin(now * 1.1) * 0.6, h1: [lerp(hx, 17, back), lerp(hy, -36, back)] }); E.goblet(DINING.king + 4 - lerp(31, 50, p.down), FLOOR + lerp(-58, -9, p.down), 1, 0);
        if (p.row > -240 && !alone) seven(p.row, 252, 1, (i) => (p.row < B.p.row - 2 ? now * 6 + i : null), { lean: 0.42 * p.bow, nod: 0.25 * p.bow });
      });
      if (alone) E.dim(0.34 * ramp(s, 0.5, 5));
    },
    /** 夜里穿过花园；how back 时往回走，慢一些 */
    path({ s, now, p, B }) {
      const v = cam(p, now), back = B.p.how === 'back'; E.garden(v, now, { time: back ? 'night' : 'dusk', lit: 1 });
      const x = back ? lerp(120, 292, ramp(s, 0, 8.5)) : lerp(330, 60, cl(s / 7)); lens(v, 1, () => { seven(x, 248, back ? 1 : -1, (i) => now * (back ? 3.2 : 5.4) + i, back ? { nod: 0.45, lean: 0.1 } : {}); S.oil(x + (back ? 24 : -24), 206, 0.9, now, 1); });
    },
    /** 井边：一个告诉一个 */
    well({ s, now, p }) {
      const v = cam(p, now); E.street(v, now, { time: 'day' });
      lens(v, 1, () => { person('woman2', 268, 238, { face: -1, lean: 0.12 * p.tell, nod: 0.08, h1: [24, -60 + Math.sin(now * 2.4) * 3] }); S.well(200, 244, 1); person('woman', 138, 238, { face: 1, lean: 0.14, nod: 0.1 + Math.sin(now * 2) * 0.04, h1: [22, -42] }); S.jar(166, 246, 0.9); S.jar(236, 248, 0.8, '#a5562c'); const q = ramp(s, 2.5, 4); person('lady2', lerp(430, 316, q), 244, { face: -1, step: q > 0 && q < 1 ? now * 5 : null, h1: [6, -92], nod: 0.06 }); S.jar(lerp(430, 316, q) - 4, 144, 0.62); person('maid', 88, 244, { face: 1, nod: 0.12, h1: [20, -70 + Math.sin(now * 3) * 2] }); });
    },
    /** 回到家里：她背过身去，丈夫伸着手 */
    home({ s, now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: null }); lens(v, 0.65, () => { E.span(v, 0.65, 84, (x) => S.house(x, 224, 1.3, 1, '#a88a7c', '#8a6c66')); });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#a3765e'); box(40, 46, 320, 182, '#d9b98e'); box(32, 36, 336, 14, '#b9956a', 2); box(56, 66, 288, 162, '#8a5f52'); box(56, 66, 288, 40, '#7a5148'); box(82, 96, 46, 38, '#40304a', 2); limb([[105, 96], [105, 134]], '#b9956a', 3); limb([[56, 204], [344, 204]], '#a3765e', 2); S.oil(306, 128, 1.1, now, 1); box(292, 129, 30, 4, '#6d4530'); box(172, 214, 50, 6, '#6d4530', 2); limb([[178, 219], [176, 232]], '#5a3828', 4); limb([[216, 219], [218, 232]], '#5a3828', 4); oval(196, 212, 12, 4, '#e8cf9a'); S.jar(330, 234, 1); 
        person('man', 150, 236, { face: 1, sit: 1, seat: 18, lean: 0.12 * p.away, h1: [lerp(17, 36, p.away), lerp(-30, -44 + Math.sin(now * 1.7) * 3, p.away)] }); box(130, 218, 32, 6, '#6d4530', 2); limb([[134, 222], [134, 236]], '#5a3828', 4); limb([[158, 222], [158, 236]], '#5a3828', 4);
        person('woman', 262, 238, { face: s > 0.9 ? 1 : -1, nod: -0.1 * p.away, h1: [13, -50], h2: [-9, -52] }); });
    },
    /** 写字的长桌；seal 近看那道王命盖上封泥；how row 一排人在写 */
    desk({ s, now, p, B }) {
      const v = cam(p, now), row = B.p.how === 'row'; E.dining(v, now, { night: 0.85, seats: 0, wall: '#4f5a7a' });
      lens(v, 1, () => {
        const W = row ? ['scribe', 'man2', 'eunuch2', 'man', 'scribe'] : ['scribe'], X = row ? [30, 112, 194, 276, 358] : [170];
        W.forEach((w, i) => { const x = X[i]; box(x - 18, 214, 30, 6, '#7a4a34', 2); limb([[x - 14, 218], [x - 14, 236]], '#5f3828', 4); person(w, x, 236, { sit: 1, seat: 22, lean: 0.26, nod: 0.2, h1: [38 + Math.sin(now * 4 + i) * 2.4, -46], h2: [30, -43] }); });
        box(row ? -30 : 168, 200, row ? 460 : 130, 7, '#8a5a34', 2); limb([[row ? -30 : 168, 201], [row ? 430 : 298, 201]], '#f0b451', 1.6); for (const x of row ? [-20, 90, 172, 254, 336, 420] : [286]) box(x - 3, 207, 7, 30, '#6d4530');
        W.forEach((w, i) => { const x = X[i] + 40; put(x, 197, 1, () => { box(-17, -3, 34, 5, '#f3e6c4', 1); oval(-17, -1, 3.4, 4, '#d9c393'); oval(17, -1, 3.4, 4, '#d9c393'); }); limb([[x + 1 + Math.sin(now * 4 + i) * 2.4, 193], [x + 8 + Math.sin(now * 4 + i) * 2.4, 178]], '#6b4a30', 2); });
        if (row) for (let i = 0; i < 5; i++) for (let n = 0; n < 1 + Math.min(2, Math.floor(s * 0.5 + i * 0.4)); n++) put(X[i] + 68 + [-5, 5, 0][n], n > 1 ? 188 : 195.5, 1, () => { oval(0, 0, 5, 5, '#d9c393'); oval(0, 0, 3.2, 3.2, '#f3e6c4'); limb([[0, 0], [1.6, 0.4]], '#8a5a34', 1); });
        else { E.oil; S.oil(280, 200, 1, now, 1); const q = ramp(s, 1.6, 3); const sy = lerp(150, 190, q) - ramp(s, 3.6, 4.8) * 26; limb([[330, sy - 62], [286, sy - 34], [262, sy - 14]], '#5f3f8f', 13); limb([[268, sy - 20], [262, sy - 14]], '#f4cf7d', 13); limb([[262, sy - 14], [252, sy - 7]], '#a26a44', 9); put(248, sy, 1, () => { oval(0, -9, 5, 6, '#f0b451'); box(-3, -5, 6, 11, '#c4822c', 1); oval(0, 7, 5, 2.6, '#f0b451'); }); box(232, 194, 32, 5, '#f3e6c4', 1); if (s > 2.8) { oval(248, 194, 6.4, 2.8, '#a83f3c'); } }
      });
    },
    gate({ s, now, p }) {
      const v = cam(p, now); E.gate(v, now, { time: 'day', bench: 0 }); const x = lerp(236, -170, cl(s / 8)); S.lens(v, 1, () => { E.guard(168, 236, { face: -1 }); E.guard(352, 238, { face: -1 }); for (let i = 2; i >= 0; i--) { const u = x + i * 116; if (u < 268) { S.dust(236, now, 0.0); rider(u, 250 + i * 3, 0.86, -1, now, i); for (let n = 0; n < 3; n++) oval(u + 46 + n * 16, 250 - n * 2, 11 - n * 2, 5 - n, `rgba(236,206,160,${0.5 - n * 0.14})`); } } });
    },
    /** 三条路，越跑越远 */
    road({ s, now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [250, 168, 22], hills: ['#8a5a7a', '#64426a'] });
      lens(v, 0.6, () => { S.ridge(214, 14, '#7a5562', 0.02, 1); for (const [x, k] of [[-40, 0.6], [16, 0.5], [340, 0.6], [392, 0.5]]) S.house(x, 218, k, 1, '#a88478', '#86645f'); const u = lerp(120, 300, cl(s / 8)); rider(u, 214, 0.26, 1, now, 1); });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#8a5a54'); poly([[-1600, 246], [2000, 240], [2000, 262], [-1600, 272]], '#b9826a'); S.palm(70, 238, 0.9, now); S.palm(360, 240, 1.05, now); const x = lerp(-60, 260, cl(s / 8)); rider(x, 258, 0.92, 1, now, 0); for (let n = 0; n < 5; n++) oval(x - 50 - n * 18, 256 - n * 2, 13 - n * 2, 6 - n, `rgba(240,200,160,${0.5 - n * 0.09})`); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
