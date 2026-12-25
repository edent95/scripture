// 尼希米记第 1 章「讲成故事」：书珊王宫里的一个人，听见远方那座城的消息，坐下来哭
import { lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';
import { NEH_FOLK, nehemiahStage } from './nehemiah-stage.js';

const SH = { skin: '#262a56', hair: '#262a56', top: '#262a56', cloth: '#262a56', shade: '#262a56', sash: '#2c3160', edge: '#262a56', gown: 1, far: '#262a56' };
const EXTRA = { ...PERSIA_FOLK, ...NEH_FOLK, dusty: { ...FOLK.man, top: '#b09a78', cloth: '#b09a78', shade: '#8f7b5c', wrap: '#cdbb98', band: '#8f7b5c' }, dusty2: { ...FOLK.man2, top: '#8f8670', cloth: '#8f8670', shade: '#716a57' }, shadow: SH, shadow2: { ...SH, wrap: '#262a56', band: '#2c3160' } };
const C = { cx: 200, cy: 144, z: 1 };
const ROOMY = { ...C, night: 0, lamp: 0, nx: 214, sit: 0, nod: 0, lean: 0, guests: 0, hush: 0, bowl: 1, ask: 0, boy: 700, food: 0, look: 0 };
const START = {
  susa: { cx: 210, cy: 130, z: 0.8, night: 0.3, one: 0 }, susaNight: { cx: 210, cy: 110, z: 1.1, night: 1, one: 1 },
  hall: { ...C, nx: -190 }, road: { cx: 120, cy: 140, z: 1.1, go: 0 }, gate: { ...C, tx: -330, meet: 0 },
  talk: { ...ROOMY, guests: 1, food: 0 }, weep: { ...ROOMY, guests: 1, bowl: 0, hush: 1 }, dark: { ...ROOMY, night: 1, sit: 1, nod: 0.5, lean: 0.2, food: 1, boy: 430 }, next: { ...ROOMY, sit: 1, nod: 0.5, lean: 0.2, food: 1, boy: 700 }, window: { ...ROOMY, nx: 118, cx: 120, look: 1, food: 1 },
  poor: { ...C, t: 0, up: 0 }, poorNight: { ...C, t: 1, up: 0 }, poorDawn: { cx: 150, cy: 170, z: 1.5, t: 2, up: 0 },
  ruin: { cx: -120, cy: 150, z: 1.3, t: 0, thief: -1 }, open: { cx: 290, cy: 150, z: 1.1, t: 1, thief: 0 }, black: { cx: 250, cy: 130, z: 0.9, t: 1, thief: -1 },
  pray: { ...C, chest: 0, hands: 0, many: 0, days: 0 }, prayWe: { ...C, chest: 1, hands: 0, many: 0, days: 0 }, prayFloor: { cx: 220, cy: 180, z: 1.7, chest: 0, hands: 0, many: 0, days: 0 }, prayDays: { cx: 190, cy: 140, z: 1, chest: 0, hands: 0, many: 0, days: 0 },
  siege: { cx: 230, cy: 120, z: 0.75, b: 1, fire: 0 }, moses: { cx: 200, cy: 130, z: 0.95, light: 0 }, scatter: { cx: 200, cy: 150, z: 1.3, go: 0 }, gather: { cx: 200, cy: 130, z: 0.8, go: 0 },
  king: { cx: 200, cy: 140, z: 0.85, low: 0 }, outside: { cx: 260, cy: 130, z: 0.9 }, pour: { cx: 262, cy: 160, z: 2.4, jar: 1, fill: 0, give: 0, back: 0 }, serve: { cx: 250, cy: 150, z: 1.2, fill: 1, give: 0, back: 0 }, cup: { cx: 236, cy: 172, z: 2.2, fill: 1, give: 0, back: 1 },
};
export const BEATS = chain(START, [
  ['冬天刚到书珊城', 'susa', 8, { cx: 210, cy: 116, z: 1.2 }],
  ['尼希米在这里做事', 'hall', 7, { cx: 110, cy: 150, z: 1.4, nx: 130 }],
  ['他祖先的城在很远的西边', 'road', 9, { cx: 230, cy: 130, z: 0.75, go: 1 }],
  ['满身是土', 'gate', 8, { cx: 150, cy: 158, z: 1.35, tx: 120 }],
  ['尼希米让他们坐下', 'talk', 7, { cx: 190, cy: 150, z: 1.05 }],
  ['那些回到家乡的人', 'talk', 6, { cx: 200, cy: 172, z: 1.9, ask: 1, lean: 0.2, nod: 0.14 }],
  ['他看了看同来的人', 'talk', 7, { cx: 290, cy: 180, z: 2.3, bowl: 0, hush: 1, ask: 0 }],
  ['正处在大难和羞辱中', 'poor', 8, { cx: 170, cy: 168, z: 1.5 }],
  ['尼希米等着他们往下说', 'talk', 5, { cx: 224, cy: 168, z: 2.4, bowl: 0, hush: 1, lean: 0.1 }],
  ['耶路撒冷的城墙被拆出了缺口', 'ruin', 9, { cx: 270, cy: 142, z: 1 }],
  ['就像一间屋子没有门', 'open', 8, { cx: 260, cy: 160, z: 1.5, thief: 1 }],
  ['他就坐在那里哭', 'weep', 8, { cx: 216, cy: 168, z: 1.7, sit: 1, nod: 0.6, lean: 0.3 }],
  ['那里的孩子今天晚上睡在哪里', 'poorNight', 7, { cx: 130, cy: 188, z: 2.1 }],
  ['有人进来点灯', 'dark', 7, { cx: 230, cy: 160, z: 1.3, lamp: 1, boy: 356 }],
  ['第二天也没有动', 'next', 8, { cx: 292, cy: 190, z: 2.2, boy: 366 }],
  ['从他的窗口看出去', 'window', 7, { cx: 92, cy: 112, z: 2 }],
  ['只有一扇窗还亮着', 'susaNight', 6, { cx: 226, cy: 104, z: 2 }],
  ['他跪在地上', 'pray', 7, { cx: 190, cy: 166, z: 1.6 }],
  ['愿你的耳朵留心听', 'pray', 6, { cx: 168, cy: 140, z: 1.35, hands: 1 }],
  ['城被攻破的时候', 'siege', 9, { cx: 250, cy: 136, z: 1.05, b: 0, fire: 1 }],
  ['他把手放在自己胸口上', 'prayWe', 7, { cx: 210, cy: 172, z: 2.5 }],
  ['死去的人，活着的人', 'prayWe', 8, { cx: 200, cy: 140, z: 0.9, many: 1 }],
  ['那是上帝从前吩咐摩西的', 'moses', 8, { cx: 220, cy: 140, z: 1.25, light: 1 }],
  ['前半句是警告', 'scatter', 8, { cx: 200, cy: 130, z: 0.75, go: 1 }],
  ['他自己就跪在波斯的地上', 'prayFloor', 6, { cx: 214, cy: 206, z: 2.7 }],
  ['可是还有后半句', 'gather', 9, { cx: 200, cy: 146, z: 1.2, go: 1 }],
  ['现在墙是破的，门是黑的', 'black', 7, { cx: 268, cy: 170, z: 1.8 }],
  ['他们是你的仆人', 'poorDawn', 7, { cx: 150, cy: 160, z: 1.2, up: 1 }],
  ['一天又一天，白天黑夜', 'prayDays', 8, { cx: 180, cy: 150, z: 1.2, days: 5 }],
  ['他求的是一件很具体的事', 'prayDays', 7, { cx: 216, cy: 170, z: 2.1, hands: 1, days: 5 }],
  ['这个人是谁', 'king', 8, { cx: 318, cy: 136, z: 1.5, low: 1 }],
  ['平常人在宫门外等一辈子', 'outside', 7, { cx: 140, cy: 150, z: 1.15 }],
  ['我当时是给王斟酒的人', 'pour', 7, { cx: 246, cy: 170, z: 2.9, fill: 1 }],
  ['每一天，他把酒倒进王的杯子', 'serve', 8, { cx: 216, cy: 146, z: 1.1, give: 2 }],
  ['总有一天', 'cup', 8, { cx: 212, cy: 178, z: 3 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), E = estherStage(S, K), J = nehemiahStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S, { mix } = E;
  const stride = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * 7 : null);
  const bowl = (x, y, k = 1, c = '#c2713f') => put(x, y, k, () => { g.beginPath(); g.moveTo(-10, -7); g.lineTo(10, -7); g.quadraticCurveTo(8, 1, 0, 1); g.quadraticCurveTo(-8, 1, -10, -7); g.fillStyle = c; g.fill(); limb([[-10, -7], [10, -7]], '#e9b478', 2); });
  /** 尼希米在书珊的屋子：左窗看见宫墙，墙上一条蓝砖花边，右边矮桌和灯 */
  const quarters = (v, now, n) => {
    const N = (a, b) => mix(a, b, n); wash([N('#7f6a5a', '#1b1c40'), N('#c4a07a', '#34325c'), N('#e3c79c', '#4f466c')], -120, 230);
    lens(v, 0.8, () => { E.frieze(v, 0.8, 4, 15, N('#2b4f8c', '#1f2a58')); box(-1600, 180, 3600, 80, N('#a97b5c', '#3a3358')); box(-1600, 177, 3600, 3, N('#f0b451', '#8a6a4a'));
      box(26, 42, 116, 110, N('#ecdcb8', '#6a6290'), 3); g.save(); g.beginPath(); g.rect(35, 51, 98, 92); g.clip(); box(35, 51, 98, 92, N('#a9d3d8', '#161d48')); if (n > 0.5) { for (let i = 0; i < 12; i++) oval(38 + RN[i + 10] * 92, 54 + RN[i + 25] * 34, 1, 1, '#f1ecd8'); oval(112, 68, 8, 8, '#f1ecd8'); } box(35, 94, 98, 60, N('#d8b27c', '#3f3a66')); E.merlons(35, 134, 94, 0.72, N('#d8b27c', '#3f3a66')); box(35, 101, 98, 9, N('#2b4f8c', '#262f62')); g.beginPath(); for (let y = 118; y < 144; y += 9) { g.moveTo(35, y); g.lineTo(133, y); for (let x = 40 + (y % 2) * 9; x < 133; x += 18) { g.moveTo(x, y); g.lineTo(x, y + 9); } } g.strokeStyle = 'rgba(70,44,50,.25)'; g.lineWidth = 1; g.stroke(); g.restore(); limb([[22, 153], [146, 153]], N('#caa878', '#5c5480'), 6); });
    lens(v, 1, () => { E.slabs(v, 226, N('#b98d74', '#433c66')); if (n > 0.3) poly([[70, 230], [136, 230], [246, 286], [130, 286]], `rgba(190,205,255,${0.17 * n})`); else poly([[60, 230], [126, 230], [196, 286], [80, 286]], 'rgba(255,240,200,.2)'); });
  };
  const roomSet = ({ now, p, B }) => {
    const v = cam(p, now); quarters(v, now, p.night);
    lens(v, 1, () => {
      box(120, 236, 260, 14, mix('#a8433a', '#5a2b44', p.night), 2); limb([[120, 248], [380, 248]], '#e0a040', 2);
      if (p.guests) { [['dusty2', 372, 1], ['dusty', 334, 2]].forEach(([w, x, o]) => person(w, x, 240, { k: 0.98, face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.1 + 0.34 * p.hush, breath: Math.sin(now * 1.2 + o) * 0.6, h1: p.hush < 0.5 ? [18, -34] : null })); if (p.hush < 0.5) for (const x of [372, 334]) bowl(x - 18, 206, 0.8); const T = Math.sin(now * 0.8) * 0.1 * p.hush; person('hanani', 290, 242, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.05 + T + 0.25 * p.hush, breath: Math.sin(now * 1.3) * 0.6, h1: [lerp(24, 19, p.bowl), lerp(-9, -40, p.bowl)] }); bowl(290 - lerp(27, 21, p.bowl), 242 - lerp(4, 38, p.bowl), 0.95); }
      if (p.food) { const x = 298; box(x - 34, 218, 68, 6, '#8a5434', 2); for (const u of [-27, 25]) box(x + u, 224, 5, 18, '#6d3f28'); oval(x - 12, 217, 15, 4, '#ead9b4'); oval(x - 14, 212, 11, 5, '#c98a4a'); oval(x - 8, 209, 10, 4.6, '#d9a05a'); bowl(x + 18, 218, 0.9); }
      if (p.night > 0.5) E.lamp(262, 236, now, p.lamp, 82);
      const st = stride(p, B, 'nx', now), wet = p.sit > 0.5 && p.nod > 0.3;
      if (p.look) person('nehemiah', p.nx, 240, { face: -1, k: 1.04, nod: -0.06, h1: [14, -76], breath: Math.sin(now * 1.2) * 0.6 });
      else person('nehemiah', p.nx, 242, { k: 1.04, face: 1, step: st, sit: p.sit, seat: 13, legs: 'cross', lean: p.lean, nod: p.nod + (wet ? Math.sin(now * 2.4) * 0.03 : 0), breath: Math.sin(now * (wet ? 2.4 : 1.3)) * (wet ? 1.3 : 0.6), h1: wet ? [23 + p.lean * 34, lerp(-36, -52, p.sit)] : p.ask ? [lerp(17, 36, p.ask), -44 + Math.sin(now * 2) * 2] : null, h2: wet ? [18 + p.lean * 34, lerp(-32, -48, p.sit)] : null });
      if (p.boy < 600) { const s2 = stride(p, B, 'boy', now); person('youth2', p.boy, 244, { face: -1, k: 0.96, step: s2, nod: 0.16, h1: p.night > 0.5 && s2 === null ? [18, -46] : [18, -44], h2: p.night > 0.5 ? null : [22, -42] }); }
    });
    if (p.night > 0.5) E.dim(0.12 * (1 - p.lamp * 0.6));
  };
  const poorSet = ({ now, p }) => {
    const v = cam(p, now), time = ['dusk', 'night', 'dawn'][p.t]; J.street(v, now, { time, ruin: 1, lit: 0 });
    lens(v, 1, () => { const u = p.up, sl = p.t === 1 ? 1 : 0; J.pile(208, 238, 70, 30, J.tone(time), 5);
      person('woman', 142, 242, { sit: 1 - u, seat: 13, legs: 'cross', nod: lerp(0.34, 0.02, u), lean: 0.1 * (1 - u), breath: Math.sin(now * 1.1) * 0.7, h1: [lerp(22, 24, u), lerp(-26, -60, u)], h2: [lerp(18, 20, u), lerp(-22, -54, u)] });
      if (u < 0.5) { put(168, 240, 1, () => person('child', 0, 0, { k: 0.52, face: -1 }), -Math.PI / 2 + 0.12); poly([[158, 243], [164, 232], [196, 230], [222, 235], [224, 243]], '#6f5f7a'); } else person('child', 190, 242, { k: 0.56, face: -1, h1: [20, -78] });
      person('elder', 62, 240, { k: 0.96, sit: 1, seat: 15, nod: 0.3, h1: [20, -30] }); S.staff(82, 238, 46);
      if (!sl) { person('man2', 300, 240, { face: -1, lean: 0.5, h1: [34, -16], h2: [28, -14] }); J.stone(262, 236, 0.9, '#a8927a', '#8d7864'); }
    });
    J.night(time); if (sl2(p)) lens(v, 1, () => { limb([[96, 242], [118, 238]], '#4a3028', 5); limb([[98, 237], [117, 243]], '#5a3a2c', 5); S.blaze(107, 239, 14, 16, now); });
  };
  const sl2 = (p) => p.t === 1;
  const wallSet = ({ now, p }) => {
    const v = cam(p, now), time = p.t ? 'night' : 'day'; J.wall(v, now, { build: 0, time });
    lens(v, 1, () => { if (p.thief >= 0) { const q = ramp(p.thief, 0, 1); for (const [o, w] of [[0, 'thug'], [44, 'thug']]) { const x = lerp(430, 292, q) + o; person(w, x, 236, { face: -1, k: 0.98, step: q < 0.98 ? now * 6 : null, lean: 0.16, nod: 0.06 }); } } });
    J.night(time, p.t ? 0.12 : 0); if (p.thief >= 0) lens(v, 1, () => {  glow(236, 150, 90, 0.12, '190,205,255'); });
  };
  const praySet = ({ now, p }) => {
    const c = p.days ? 0.5 + 0.5 * Math.cos(p.days * Math.PI * 2) : 1, v = cam(p, now); quarters(v, now, c);
    if (p.many > 0.02) lens(v, 0.9, () => { const q = p.many; for (let r = 0; r < 2; r++) for (let n = 0; n < 11; n++) { const a = ramp(q, n * 0.03 + r * 0.1, 0.6 + n * 0.03 + r * 0.1), x = -150 + n * 62 + r * 30; person(n % 3 ? 'shadow' : 'shadow2', x, 226 + (1 - a) * 130 + r * 4, { k: 0.86, face: 1, sit: 1, seat: 17, nod: 0.34, lean: 0.14 }); } box(-1600, 226, 3600, 900, mix('#b98d74', '#433c66', c)); });
    lens(v, 1, () => { box(150, 236, 150, 13, mix('#a8433a', '#5a2b44', c), 2); limb([[150, 247], [300, 247]], '#e0a040', 2); if (c > 0.4) E.lamp(306, 238, now, c, 70);
      const h = p.hands, q = p.chest; J.kneel('nehemiah', 210, 243, { k: 1.05, face: -1, lean: lerp(0.16, -0.05, h), nod: lerp(0.34, -0.3, h), breath: Math.sin(now * 1.4) * 0.8, h1: q ? [9, -70] : [lerp(17, 25, h), lerp(-66, -98, h)], h2: q ? null : [lerp(14, 19, h), lerp(-63, -100, h)] }); });
  };
  const palace = ({ now, p }) => { const v = cam(p, now), n = p.night; S.sky(n > 0.6 ? 'night' : 'dusk', v, now, { sun: n > 0.6 ? [80, 24, 12] : [70, 150, 18], hills: n > 0.6 ? ['#262a52', '#1d2146'] : ['#8a5a74', '#6f4a66'], y: 196 });
    lens(v, 0.75, () => { E.citadel(210, 212, 1.15, n > 0.6 ? '#453e6c' : '#d8a878', n > 0.6 ? '#322d56' : '#a87a60', n > 0.6 ? 0 : 1); if (p.one) { for (let q = 0; q < 7; q += 2) box(210 + (q * 19 - 62) * 1.15, 212 - 126.5, 8.2, 32.4, '#5c5486'); box(222, 104, 9, 18, '#ffd58a', 1); glow(226, 112, 46, 0.8); } });
    lens(v, 1, () => { box(-1600, 222, 3600, 1100, n > 0.6 ? '#2a2850' : '#a8785c'); for (let i = -10; i < 16; i++) { S.house(i * 74 + 8, 232 + (i % 2) * 5, 0.9 + RN[i + 20] * 0.3, n > 0.6 ? 0 : RN[i + 40] > 0.5 ? 1 : 0, n > 0.6 ? '#3a3560' : '#cf9f76', n > 0.6 ? '#2d294e' : '#a87a5a'); } }); };
  const serveSet = ({ now, p }) => {
    const v = cam(p, now), G = p.give; E.hall(v, now, { queen: 0 });
    lens(v, 1, () => {
      const kx = HALL.seat, ky = HALL.dais, take = ramp(G, 0.35, 0.9), back = Math.max(p.back, ramp(G, 1.1, 2)), nx = lerp(lerp(208, 250, ramp(G, 0, 0.4)), 170, G > 1.05 ? back : p.back), up = ramp(G, 0, 0.4) * (1 - ramp(G, 1.1, 1.5)), ny = lerp(238, 232, up);
      person('ahas', kx, ky, { k: 1.06, face: -1, sit: 1, seat: 29, nod: 0.05, breath: Math.sin(now * 1.2) * 0.5, h1: take > 0.02 ? [lerp(20, 34, Math.sin(Math.PI * Math.min(1, take * 0.5 + (G > 1 ? 0.35 : 0)))), -52] : null });
      person('guard', 70, 232, { k: 0.95, h1: [15, -58] }); E.spear(84, 232, 108);
      const has = G < 0.75, hand = [lerp(24, 36, up), lerp(-52, -66, up)], pour = 1 - p.fill;
      const moving = (G > 0.02 && G < 0.4) || (G > 1.1 && G < 1.95);
      person('nehemiah', nx, ny, { k: 1.04, face: 1, step: moving ? now * 6 : null, nod: has ? 0.2 : 0.3, h1: has ? hand : null, h2: p.jar ? [32, -85] : null, breath: Math.sin(now * 1.3) * 0.6 });
      if (has) { const x = nx + hand[0] * 1.04, y = ny + hand[1] * 1.04 + 1; if (p.jar) { if (pour > 0.05) limb([[x + 9, y - 34], [x + 2, y - 28], [x, y - 12]], '#8f2f4a', 2.4); put(x + 12, y - 36, 0.62, () => E.wineJar(0, 20, 1), lerp(-0.5, -1.05, pour)); } E.goblet(x, y, 1.05, 0); if (p.fill > 0.4) oval(x, y - 15, 5.6, 1.8, '#8f2f4a'); }
      else E.goblet(kx - 34 * 1.06, ky - 52 * 1.06, 1.05, 0);
    });
  };
  return {
    susa: palace, susaNight: palace, talk: roomSet, weep: roomSet, dark: roomSet, next: roomSet, window: roomSet, poor: poorSet, poorNight: poorSet, poorDawn: poorSet, ruin: wallSet, open: wallSet, black: wallSet, pray: praySet, prayWe: praySet, prayFloor: praySet, prayDays: praySet, pour: serveSet, serve: serveSet, cup: serveSet,
    hall({ now, p, B }) { const v = cam(p, now); E.hall(v, now); lens(v, 1, () => { for (const x of [-130, -4]) E.guard(x, 231, { face: 1, k: 0.96 }); person('noble', 250, 236, { face: -1, k: 0.96 }); person('scribe', 212, 234, { k: 0.95 }); person('nehemiah', p.nx, 242, { k: 1.03, step: stride(p, B, 'nx', now) }); }); },
    /** 从书珊往西的长路，一队人越走越小 */
    road({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 130, 17], hills: ['#b08a92', '#a07a78'], y: 176 });
      lens(v, 0.5, () => { S.ridge(196, 20, '#c99a72', 0.012, 2); }); lens(v, 0.75, () => { S.ridge(214, 20, '#d6ad7e', 0.01, 5); poly([[-1500, 204], [1900, 196], [1900, 207], [-1500, 216]], '#7fb0b8'); for (const x of [-240, -60, 90, 330, 520]) S.palm(x, 212, 0.4, now); });
      lens(v, 1, () => { S.ridge(246, 14, '#e0bd8c', 0.009, 1); limb([[640, 262], [420, 244], [240, 256], [60, 240], [-160, 246], [-420, 236]], '#f0d8ac', 11); const x = lerp(330, 90, p.go) - ((now * 2) % 60) * 0.2; ['hanani', 'dusty', 'dusty2'].forEach((w, i) => person(w, x + i * 24, 244 + i * 2, { k: 0.4, face: 1, step: now * 6 + i, lean: 0.1 })); S.donkey(x - 26, 243, 0.52, now, { load: 1, go: 1 }); }); },
    gate({ now, p, B }) { const v = cam(p, now), st = stride(p, B, 'tx', now); E.gate(v, now, { time: 'day', bench: 0 });
      lens(v, 1, () => { E.guard(346, 236, { face: -1 }); person('nehemiah', 214, 241, { face: -1, k: 1.03, h1: [lerp(8, 30, 1), -58], h2: [22, -50] }); S.donkey(p.tx - 116, 246, 1.05, now, { load: 1, go: st === null ? 0 : 1 }); person('dusty2', p.tx - 74, 242, { step: st, lean: 0.1, nod: 0.1 }); person('dusty', p.tx - 38, 246, { step: st === null ? null : st + 1, lean: 0.1, nod: 0.1 }); person('hanani', p.tx, 243, { k: 1.03, step: st === null ? null : st + 2, h1: [26, -54] }); S.staff(p.tx - 27, 240, 74); }); },
    /** 一百多年前：城墙倒下来，火 */
    siege({ now, p }) { const v = cam(p, now), t = J.tone('dusk'); J.wall(v, now, { time: 'dusk', build: p.b, gate: p.b > 0.55 ? 'doors' : 'burnt', open: 0, rubble: 1 - p.b });
      lens(v, 1, () => { const f = p.fire; for (const [x, w, h] of [[250, 34, 60], [286, 30, 46], [40, 26, 38], [-140, 30, 44], [470, 28, 40]]) S.blaze(x, 230, w, h * f, now, f); for (let n = 0; n < 5; n++) { const u = (((now * 0.12 + n / 5) % 1) + 1) % 1; oval(260 + Math.sin(n * 4) * 40 - u * 50, 170 - u * 210, 26 + u * 40, 18 + u * 26, `rgba(50,34,44,${0.34 * f * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 34; n++) S.soldier(-190 + n * 22, 262 + (n % 3) * 9, 1.9, t('#5a3a4a'), '#2a1c22'); }); },
    moses({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#7a4a6a', '#5f3a58'] }); lens(v, 0.6, () => { poly([[120, 216], [210, 84], [252, 58], [300, 92], [420, 216]], '#6a4458'); poly([[252, 58], [300, 92], [420, 216], [270, 216]], '#54354a'); });
      lens(v, 1, () => { S.flat(222, '#a8765a'); S.above(250, 180, p.light, now); S.rock(250, 240, 1.7); person('moses', 250, 204, { face: -1, k: 1.02, h1: [28, -78], h2: [14, -50], breath: Math.sin(now) * 0.6 }); S.staff(236, 200, 60, 1); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const q = 1.9 + r * 0.35; S.soldier(-150 + n * 34 + r * 13, 236 + r * 12, 0, '#000', '#000'); const x = -150 + n * 34 + r * 13, y = 238 + r * 13; box(x - 4 * q, y - 15 * q, 8 * q, 15 * q, ['#8a5a4a', '#6f6a7a', '#9a7a4a'][(n + r) % 3], 3 * q); oval(x, y - 18 * q, 3.2 * q, 3.5 * q, ['#d9c49a', '#c9a0a0', '#a9adc4'][(n * 2 + r) % 3]); } }); },
    /** 分散：一群群人往四面走开 */
    scatter({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [200, 150, 18], hills: ['#7a4a6a', '#5f3a58'] }); lens(v, 1, () => { S.flat(206, '#8f6250'); S.ridge(228, 9, '#a0705a', 0.014, 2);
      for (let n = 0; n < 24; n++) { const a = RN[n + 3] * Math.PI * 2, far = 40 + RN[n + 40] * 60, q = p.go, dx = Math.cos(a) * lerp(far * 0.4, far + 190 * (0.5 + RN[n + 70]), q), dy = Math.sin(a) * lerp(6, 34, q), y = 244 + dy, k = 0.42 + (y - 210) * 0.006; person(['man', 'woman', 'man2', 'woman2', 'elder', 'child'][n % 6], 200 + dx, y, { k: n % 6 === 5 ? k * 0.6 : k, face: Math.cos(a) > 0 ? 1 : -1, step: q > 0.02 && q < 0.99 ? now * 6 + n : null, nod: 0.24 }); } }); },
    /** 聚集：天边的小灯，一盏一盏往中间来 */
    gather({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#262a52', '#20234a'], y: 170 }); lens(v, 0.7, () => { J.city(v, 0.7, 190, { time: 'night', ruin: 0.3, lit: 0.12, u: 0.42 }); }); lens(v, 1, () => { S.ridge(214, 12, '#2f2d58', 0.012, 3); S.ridge(246, 12, '#38345f', 0.01, 6); g.save(); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, q = ramp(p.go, n * 0.012, 0.7 + n * 0.012), x = 210 + e * lerp(420 + RN[n] * 260, 26 + RN[n + 9] * 130, q), y = lerp(200, 224, RN[n + 30]) + 14 * q, k = 0.38 + RN[n + 30] * 0.14, w = ['man', 'woman', 'man2', 'woman2', 'elder', 'brother2'][n % 6]; person(w, x, y, { k, face: -e, step: q > 0.01 && q < 0.99 ? now * 6 + n : null, h1: [22, -56] }); glow(x - e * 23 * k, y - 58 * k, 13, 0.7); oval(x - e * 23 * k, y - 58 * k, 1.8, 2, '#ffe9b0'); } g.restore(); }); },
    king({ now, p }) { const v = cam(p, now); E.hall(v, now); lens(v, 1, () => { [['noble', 40], ['noble2', 92], ['memucan', 144], ['noble', -14], ['scribe', -64], ['noble2', 196]].forEach(([w, x]) => E.bowing(w, x, 240, p.low, { k: 0.95 })); person('queenp', HALL.queen, HALL.dais, { face: -1, sit: 1, seat: 27 }); person('ahas', HALL.seat, HALL.dais, { k: 1.06, face: -1, sit: 1, seat: 29, h1: [lerp(24, 33, p.low), lerp(-46, -60, p.low)] }); E.scepter(HALL.seat - lerp(24, 33, p.low) * 1.06, HALL.dais + lerp(-46, -60, p.low) * 1.06, 56, 0.1); }); },
    outside({ now, p }) { const v = cam(p, now); E.gate(v, now, { time: 'dusk', open: 0 }); lens(v, 1, () => { E.guard(186, 236, { face: -1 }); E.guard(338, 236, { face: 1 }); [['man', 34], ['woman2', -10], ['elder', 84], ['man2', -58], ['woman', 128]].forEach(([w, x], i) => person(w, x, 242 + (i % 2) * 4, { sit: i === 2 ? 1 : 0, seat: 22, breath: Math.sin(now + i) * 0.6, nod: i % 2 ? 0.2 : -0.08 })); }); E.dim(0.06); },
  };
};
EXTRA.ahas = FOLK.artaxerxes; EXTRA.queenp = { ...FOLK.vashti, cloth: '#3f7a8f', top: '#3f7a8f', shade: '#2e5c6d' };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
