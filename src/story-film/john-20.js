// 约翰福音 20 章（讲成故事）：她以为是看园的；关着的门；多马伸出去的手。耶稣只画成一团光，天使只画成偏白的光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, TOMB, VAULT, SKULL, gospelStage } from './gospel-stage.js';
import { ACTS_FOLK, UPPER, STREET } from './acts-stage.js';

const TOMBS = { cx: 200, cy: 150, z: 1, mx: 60, jn: -120, pt: -160, stoop: 0, weep: 0, jx: 74, on: 0, turn: 0, reach: 0, warm: 1, up: 0 };
const PATH = { cx: 180, cy: 150, z: 1, a: 40, b: 0 };
const ROOM = { cx: 200, cy: 150, z: 1, on: 0, joy: 0, br: 0, tx: -230, reach: 0, look: 0, my: -230 };
const START = {
  out: PATH, recall: { cx: 200, cy: 150, z: 1 }, tombD: TOMBS, back: { ...PATH, a: 330 }, knock: { cx: 260, cy: 140, z: 1, open: 0 },
  race: { ...PATH, a: 60, b: 50 }, tombJ: { ...TOMBS, mx: 60 }, vault: { cx: 200, cy: 150, z: 1, pt: 60, jn: -90, low: 0, an: 0, mg: -90 }, vaultA: { cx: 200, cy: 150, z: 1, pt: -200, jn: -200, low: 0, an: 0, mg: 20 },
  walk: { ...PATH, a: 300, b: 340 }, tombM: { ...TOMBS, mx: 176 }, sent: { ...PATH, a: 320 }, morn: { ...ROOM, my: -150 },
  room: ROOM, roomT: ROOM, room8: { ...ROOM, tx: 330 }, write: { cx: 200, cy: 170, z: 1.2, down: 0 }, readers: { cx: 200, cy: 150, z: 1 }, coal: { cx: 200, cy: 180, z: 1.3 },
};
export const BEATS = chain(START, [
  ['一周的第一天，天还黑着', 'out', 8, { a: 200, cx: 210, cy: 146, z: 1 }],
  ['她就站在十字架旁边', 'recall', 6, { cx: 190, cy: 146, z: 1.35 }],
  ['走到墓前，她站住了', 'tombD', 7, { mx: 150, cx: 210, cy: 148, z: 1.05 }],
  ['洞口黑黑的', 'tombD', 6, { cx: 244, cy: 170, z: 2 }],
  ['她跑去找彼得', 'back', 6, { a: 90, cx: 170, cy: 150, z: 1.15 }],
  ['有人把主从墓里挪走了', 'knock', 7, { open: 1, cx: 316, cy: 146, z: 1.6 }],
  ['两个人冲了出去', 'race', 8, { a: 300, b: 216, cx: 252, cy: 154, z: 1.3 }],
  ['那另一个门徒先到了', 'tombJ', 8, { jn: 214, pt: -60, stoop: 1, cx: 214, cy: 156, z: 1.45 }],
  ['彼得喘着气赶上来', 'tombJ', 6, { pt: 262, jn: 196, stoop: 0.2, cx: 236, cy: 160, z: 1.6 }],
  ['布条还在，人不在了', 'vault', 7, { pt: 110, cx: 216, cy: 176, z: 1.6 }],
  ['彼得蹲下来看', 'vault', 7, { pt: 176, low: 1, cx: 240, cy: 186, z: 2.2 }],
  ['他看见就信了', 'vault', 7, { jn: 60, cx: 130, cy: 158, z: 1.4 }],
  ['两个人回去了', 'walk', 7, { a: 130, b: 176, cx: 170, cy: 152, z: 1.1 }],
  ['马利亚没有走', 'tombM', 7, { weep: 1, cx: 210, cy: 150, z: 1.05 }],
  ['第一次往里面看', 'tombM', 5, { mx: 206, weep: 0.4, stoop: 1, cx: 226, cy: 164, z: 1.9 }],
  ['两个穿白衣的天使', 'vaultA', 8, { an: 1, cx: 200, cy: 152, z: 1.1 }],
  ['有人把我的主挪走了', 'vaultA', 7, { an: 1, cx: 64, cy: 158, z: 1.9 }],
  ['现在只剩她一个人了', 'tombM', 6, { mx: 196, stoop: 0, weep: 1, cx: 200, cy: 146, z: 0.85 }],
  ['有人站在那里', 'tombM', 7, { turn: 1, weep: 0.2, on: 0.85, cx: 134, cy: 154, z: 1.25 }],
  ['你为什么哭？你找谁', 'tombM', 6, { cx: 96, cy: 160, z: 1.9 }],
  ['是看园子的人吧', 'tombM', 6, { cx: 188, cy: 150, z: 2.3 }],
  ['先生，要是你把他搬走了', 'tombM', 7, { reach: 0.5, cx: 140, cy: 160, z: 1.6 }],
  ['怎么搬得动', 'tombM', 6, { turn: 0, reach: 0, weep: 1, cx: 196, cy: 158, z: 2 }],
  ['「马利亚！」', 'tombM', 6, { on: 1.15, weep: 0.8, cx: 128, cy: 156, z: 1.45 }],
  ['她一下子转过来', 'tombM', 6, { turn: 1, weep: 0, reach: 0.7, mx: 176, cx: 160, cy: 152, z: 2.1 }],
  ['不要拉住我', 'tombM', 7, { reach: 1, mx: 142, cx: 116, cy: 170, z: 2.3 }],
  ['他要她去找', 'tombM', 8, { reach: 0.2, up: 1, mx: 166, cx: 130, cy: 128, z: 1 }],
  ['马利亚又跑了起来', 'sent', 7, { a: 100, cx: 180, cy: 152, z: 1.25 }],
  ['她推开门', 'morn', 7, { my: -46, look: 1, cx: 20, cy: 152, z: 1.15 }],
  ['那天晚上，门徒聚在一间屋子里', 'room', 7, { cx: 160, cy: 146, z: 0.86 }],
  ['门还是闩着', 'room', 6, { cx: -110, cy: 160, z: 1.8 }],
  ['没有人去开门', 'room', 8, { on: 1, cx: 200, cy: 146, z: 1 }],
  ['钉过的地方，长矛刺过的地方', 'room', 7, { reach: 1, cx: 214, cy: 162, z: 1.7 }],
  ['有人笑，有人抹眼睛', 'room', 7, { joy: 1, reach: 0, cx: 210, cy: 150, z: 1.15 }],
  ['父怎样派了我', 'room', 6, { joy: 0.3, cx: 176, cy: 150, z: 1.9 }],
  ['他向他们吹了一口气', 'room', 7, { br: 1, cx: 200, cy: 146, z: 1.25 }],
  ['你们赦免谁的罪', 'room', 7, { br: 0.4, cx: 280, cy: 154, z: 1.7 }],
  ['屋里少了一个人', 'room', 6, { br: 0, on: 0, cx: 384, cy: 190, z: 1.9 }],
  ['多马一回来', 'roomT', 7, { tx: 44, look: 1, cx: 100, cy: 150, z: 1.15 }],
  ['多马把他们挨个看了一遍', 'roomT', 6, { cx: 70, cy: 150, z: 2.2 }],
  ['除非我看见他手上的钉痕', 'roomT', 7, { reach: 1, cx: 110, cy: 162, z: 1.8 }],
  ['一天过去了，又一天', 'roomT', 9, { tx: 380, reach: 0, look: 0, cx: 316, cy: 156, z: 1.15 }],
  ['这一回多马也在', 'room8', 6, { cx: 220, cy: 146, z: 0.95 }],
  ['耶稣来了，说的还是那一句', 'room8', 7, { on: 1, cx: 240, cy: 150, z: 1.15 }],
  ['然后他对多马说', 'room8', 7, { tx: 290, cx: 250, cy: 156, z: 1.7 }],
  ['多马的手伸出去', 'room8', 7, { reach: 1, cx: 246, cy: 172, z: 3 }],
  ['我的主，我的上帝', 'room8', 7, { reach: 2, on: 1.25, cx: 250, cy: 160, z: 1.6 }],
  ['那些没有看见就信的人有福了', 'room8', 7, { cx: 200, cy: 144, z: 0.9 }],
  ['没有记在这本书里', 'write', 7, { cx: 200, cy: 172, z: 1.5 }],
  ['给那天不在屋里的人看的', 'readers', 8, { cx: 200, cy: 152, z: 1.15 }],
  ['笔可以放下了', 'write', 6, { down: 1, cx: 186, cy: 192, z: 2.2 }],
  ['他在火边说了三次不是', 'coal', 8, { cx: 216, cy: 164, z: 1.6 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X) {
  const { poly, limb, box, oval, glow, fade, put, blaze, person } = S;
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 捆在光上的绳子；手牵到 (hx, hy) */
  const rope = (x, y, a = 1, hx = null, hy = 0) => fade(a, () => { for (const [o, w] of [[-52, 13], [-47, 14], [-42, 14.5]]) limb([[x - w, y + o - 2], [x, y + o + 2.5], [x + w, y + o - 1]], '#7a5634', 3); if (hx !== null) { const mx = (x + hx) / 2, my = Math.max(y - 47, hy) + 9; limb([[x + (hx > x ? 13 : -13), y - 47], [mx, my], [hx, hy]], '#7a5634', 2.6); } });
  const sword = (x, y, rot, k = 1, sheath = 0) => put(x, y, k, () => { if (sheath < 0.98) { poly([[-2.6, -6], [2.6, -6], [2.2, -46], [0, -52], [-2.2, -46]], '#cfd6de'); limb([[0, -8], [0, -44]], '#8f98a6', 0.9); } if (sheath > 0.02) poly([[-4, -6], [4, -6], [3.4, lerp(-6, -50, sheath)], [-3.4, lerp(-6, -50, sheath)]], '#6b4530'); limb([[-8, -6], [8, -6]], '#c79a4a', 3.4); limb([[0, -5], [0, 6]], '#5a3a28', 4); oval(0, 7.6, 3, 3, '#c79a4a'); }, rot);
  const spear = (x, y, h = 124, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#7d5a3e', 2.8); poly([[-4, -h], [4, -h], [0, -h - 17]], '#cfd6de'); }, rot);
  const lantern = (x, y, k, now, on = 1) => { glow(x, y + 9 * k, 58 * k, 0.75 * on, '255,190,100'); put(x, y, k, () => { limb([[0, -7], [0, 0]], '#4a3a34', 1.6); poly([[-7, 1], [7, 1], [5, -4], [-5, -4]], '#5a4438'); box(-6, 1, 12, 16, on > 0.3 ? '#ffd58a' : '#5a4a48', 1); for (const u of [-6, 0, 6]) limb([[u, 1], [u, 17]], '#5a4438', 1.5); box(-8, 16, 16, 3, '#5a4438', 1); }); };
  /** 炭火：一圈石头，红的炭，矮矮的火苗；(x, y) 底边中点 */
  const coals = (x, y, k, now, h = 1) => { glow(x, y - 8 * k, 120 * k, 0.6 * h, '255,130,60'); put(x, y, k, () => { oval(0, 0, 34, 8, '#2a1c22'); for (let n = 0; n < 15; n++) { const u = ((n * 0.618) % 1 - 0.5) * 52, v = (n % 3) * 2.4 - 4, b = 0.5 + 0.5 * Math.sin(now * 1.7 + n * 2.1); oval(u, v - 1, 6, 3.6, '#3a2226'); oval(u, v - 1.6, 4.8, 2.6, `rgb(${Math.round(150 + 100 * b * h)},${Math.round(44 + 74 * b * h)},${Math.round(30 + 24 * b)})`); } }); for (const u of [-14, 0, 13]) blaze(x + u * k, y - 1 * k, 11 * k, (9 + 4 * Math.sin(now * 3 + u)) * k * h, now, 0.8 * h); put(x, y, k, () => { for (let n = 0; n < 7; n++) { const u = -33 + n * 11; oval(u, 6 - Math.abs(n - 3) * 1.3, 7, 4.4, n % 2 ? '#6b5f70' : '#584d60'); } }); };
  /** 在走：这个参数还在变就迈步 */
  const walker = (p, B) => (key, f = 0.14) => (Math.abs((B.p[key] ?? 0) - p[key]) > 0.8 ? p[key] * f : null);
  /** 三四点在走的影子：一行人 */
  return { lit, rope, sword, spear, lantern, coals, walker, person };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, timothy: ACTS_FOLK.timothy, citizen: ACTS_FOLK.citizen, johnold: { ...FOLK.john, hair: '#e6dfd2', beard: 1 } }), X = gospelStage(S, K), J = bits(S, X), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, jar } = S, { lit, coals, walker } = J;

  /** 城门外的小路：城在左，园子在右 */
  function lane(v, now, time) {
    const T = (c) => X.tone(c, time); S.sky(time, v, now, { sun: time === 'night' ? [330, 26, 11] : [330, 152, 19], hills: time === 'night' ? ['#262c5c', '#1f2450'] : [T('#a89a8c'), T('#96826e')], y: 184 });
    lens(v, 0.6, () => { S.flat(202, T('#93995f')); for (const [q, k] of [[210, 0.7], [310, 0.85], [420, 0.8], [540, 0.95], [660, 0.8]]) X.olive(q, 210, k, now, time); });
    lens(v, 1, () => { S.flat(230, T('#a9a968')); poly([[-1600, 238], [1900, 236], [1900, 264], [-1600, 268]], T('#cdb68c')); X.stones(-900, 20, 860, 216, time, 31); box(-900, 8, 900, 14, T('#c9b392'), 2); for (let n = 0; n < 16; n++) box(-880 + n * 55, -12, 30, 22, T('#b9a68a'), 1); box(-60, -40, 26, 276, T('#8f8078')); box(34, -40, 30, 276, T('#a0958e')); box(-34, 20, 68, 90, T('#978b84')); box(-68, -54, 140, 18, T('#c9b392'), 2); g.beginPath(); g.moveTo(-34, 238); g.lineTo(-34, 110); g.arc(0, 110, 34, Math.PI, 0); g.lineTo(34, 238); g.closePath(); g.fillStyle = T('#4f4450'); g.fill(); for (let n = 0; n < 50; n++) { const x = 70 + RN[n] * 900; limb([[x, 276 + (n % 4) * 6], [x + Math.sin(now + n) * 1.4, 267 + (n % 4) * 6]], T('#86904c'), 1.8); } });
  }
  const running = (who, x, y, now, face = 1, o = {}) => person(who, x, y, { face, step: now * 11 + x * 0.02, lean: 0.24, h1: [20 + Math.sin(now * 11) * 8, -58], h2: [-10 - Math.sin(now * 11) * 8, -52], ...o });
  function out({ now, p, B }) { const v = cam(p, now); lane(v, now, 'night'); lens(v, 1, () => person('magdalene', p.a, 254, { step: walker(p, B)('a'), nod: 0.2, h1: [8, -52], h2: [9, -48] })); }
  function back({ now, p }) { const v = cam(p, now); lane(v, now, 'night'); lens(v, 1, () => running('magdalene', p.a, 254, now, -1)); }
  function race({ now, p }) { const v = cam(p, now); lane(v, now, 'dawn'); lens(v, 1, () => { running('peter', p.b, 252, now + 0.4, 1, { lean: 0.34, nod: 0.1 }); running('john', p.a, 256, now); }); }
  function walk({ now, p, B }) { const v = cam(p, now), w = walker(p, B); lane(v, now, 'dawn'); lens(v, 1, () => { person('peter', p.b, 252, { face: -1, step: w('b'), nod: 0.4 }); person('john', p.a, 256, { face: -1, step: w('a'), nod: 0.15 }); }); }
  function sent({ now, p }) { const v = cam(p, now); lane(v, now, 'day'); lens(v, 1, () => running('magdalene', p.a, 254, now, -1)); }
  function recall({ now, p }) {
    const v = cam(p, now); X.skull(v, now, { dark: 0.8, crowd: 3 }); lens(v, 0.12, () => { for (const [u, w, rx, ry, c] of [[-46, 8, 58, 17, '#4a4a62'], [40, 10, 66, 18, '#42425a'], [-8, -8, 48, 21, '#51506a'], [16, 12, 74, 17, '#3c3c54']]) oval(330 + u, 20 + w, rx, ry, c); }); lens(v, 1, () => { person('magdalene', 150, SKULL.floor, { nod: -0.1, h1: [7, -56], h2: [8, -52] }); });
  }
  function knock({ now, p }) {
    const v = cam(p, now); X.A.street(v, now, { time: 'dawn', lit: 0.4 * p.open, open: p.open }); const y = STREET.step;
    lens(v, 1, () => { if (p.open > 0.02) { person('john', STREET.door + 34, y + 2, { face: -1, a: cl(p.open * 2) }); person('peter', STREET.door + 4, y + 3, { face: -1, a: cl(p.open * 2), h1: [15, -52] }); } person('magdalene', STREET.door - 50, y + 4, { lean: 0.1, h1: [lerp(27, 25, p.open), -68 + Math.sin(now * 8) * 3 * (1 - p.open)], h2: [18, lerp(-50, -72, p.open)] }); });
  }

  function tomb({ now, p, B }) {
    const v = cam(p, now), dark = B.set === 'tombD', W = walker(p, B); X.tomb(v, now, { time: dark ? 'night' : 'dawn', open: 1, glow: 0 });
    lens(v, 1, () => {
      if (p.up > 0.02) S.above(p.jx, 200, 0.8 * p.up, now);
      if (p.on > 0.02) X.jesus(p.jx, 254, now, { a: cl(p.on), bright: Math.max(0.6, p.on), lean: 0.06 * p.reach, to: null });
      if (p.jn > -110) { const m = W('jn'); if (m !== null && p.jn < 180) running('john', p.jn, 252, now); else person('john', p.jn, 252, { step: m, lean: 0.75 * p.stoop, nod: 0.1 * p.stoop, h1: p.stoop > 0.5 ? [30, -62] : undefined }); }
      if (p.pt > -110) { const inside = cl((p.pt - 232) / 28); running('peter', p.pt, lerp(254, 240, inside), now + 0.3, 1, { a: 1 - inside, lean: 0.34 + 0.2 * inside, k: 1 - 0.1 * inside }); }
      if (B.set !== 'tombJ') { const wp = p.weep, st = p.stoop, f = p.turn > 0.5 ? -1 : 1, r = p.reach, shake = Math.sin(now * 7) * 0.02 * wp; person('magdalene', p.mx, 254, { face: f, step: W('mx'), lean: 0.62 * st + 0.1 * wp + 0.14 * r + shake, nod: 0.4 * wp + 0.1 * st, h1: r > 0.1 ? [lerp(12, 34, r), lerp(-60, -68, r)] : wp > 0.5 ? [9, -88] : st > 0.4 ? [26, -58] : [10, -52], h2: r > 0.1 ? [lerp(8, 29, r), lerp(-54, -60, r)] : wp > 0.5 ? [5, -84] : undefined, ...lit(f < 0 ? 0.6 * cl(p.on) : 0) }); }
    });
  }
  function vault({ now, p, B }) {
    const v = cam(p, now), W = walker(p, B); X.vault(v, now, { glow: lerp(0.75, 1, p.an) });
    lens(v, 1, () => {
      if (p.an > 0.02) { X.angel(104, VAULT.ledge + 4, now, { a: p.an, h: 84 }); X.angel(320, VAULT.ledge + 4, now, { a: p.an, h: 84 }); }
      const l = p.low; if (p.pt > -110) person('peter', p.pt, 250, { step: W('pt'), sit: 0.72 * l, seat: lerp(47, 22, l), lean: 0.5 * l + 0.1, nod: 0.12, h1: [lerp(10, 40, l), lerp(-50, -46, l)] });
      if (p.jn > -85) person('john', p.jn, 252, { step: W('jn'), h1: [8, -56], nod: 0.1 });
      if (p.mg > -80) person('magdalene', p.mg, 252, { lean: 0.3, nod: 0.1 + 0.02 * Math.sin(now * 6), h1: [11, -72], h2: [22, -52], rim: 0.6 * p.an, rimC: '232,240,255' });
    });
  }

  /** 楼上那间屋子；门在左边，闩着 */
  function room({ s, now, p, B }) {
    const v = cam(p, now), set = B.set, W = walker(p, B), nt = set === 'room' || set === 'room8', time = set === 'morn' ? 'dawn' : nt ? 'night' : 'day', open = set === 'morn' || set === 'roomT' && B.at.startsWith('多马一回');
    X.A.upper(v, now, { time, lit: nt ? 1 : 0.2, shut: nt ? 1 : 0 });
    const O = cl(p.on), rl = lit(0.5 * O), hop = p.joy * Math.abs(Math.sin(now * 5)) * 3, up = (n) => (p.joy > 0.4 ? [lerp(9, 22, p.joy), lerp(-50, -98 + 5 * Math.sin(now * 5 + n), p.joy)] : undefined), F = UPPER.floor;
    lens(v, 1, () => {
      const D = UPPER.door; if (!open) { box(D - 29, 104, 58, 126, nt ? '#6b4838' : '#8a6040'); for (let n = 1; n < 4; n++) limb([[D - 29 + n * 14.5, 106], [D - 29 + n * 14.5, 228]], nt ? '#4a3028' : '#64432c', 2); box(D - 38, 160, 76, 11, nt ? '#8a6446' : '#a87c50', 2); for (const u of [-34, 26]) box(D + u, 154, 8, 23, '#5a4a44', 1); }
      // 后面坐着的人
      const sit = { sit: 1, seat: 12, legs: 'cross' }, f = (x) => (p.look > 0.5 ? -1 : x < 200 ? 1 : -1);
      person('levi', 92, F - 1, { face: f(92), ...sit, ...rl }); person('philipg', 326, F - 1, { face: f(326), ...sit, ...rl }); person('andrew', 440, F, { face: -1, ...sit }); if (set === 'room') { X.A.matt(396, F + 14, 0.9); X.cup(400, F + 9, 0.9, 0); }
      if (O > 0.02) X.jesus(200, F + 6, now, { a: O, bright: Math.max(0.7, p.on), h: LIGHT.stand, to: set === 'room8' ? [246, 178] : [232, 186], grip: p.reach > 0 ? cl(p.reach) * (p.reach > 1 ? 2 - p.reach : 1) : 0, to2: [214, 172], grip2: 0 });
      if (p.br > 0.02) for (let n = 0; n < 26; n++) { const u = ((RN[n] + now * 0.22) % 1 + 1) % 1, dir = n % 2 ? 1 : -1; oval(200 + dir * (14 + u * 175), 176 - Math.sin(u * 3.1 + n) * 26 + (RN[n + 30] - 0.5) * 46, 3, 2, `rgba(255,240,196,${0.8 * p.br * Math.sin(Math.PI * u)})`); }
      person('john', 134, F + 8 - hop, { face: f(134), h1: up(1), ...rl }); person('james', set === 'roomT' ? 0 : 54, F + 8, { face: set === 'roomT' ? 1 : f(54), h1: up(2), ...rl }); person('peter', 262 + (set === 'room8' ? 112 : 0), F + 9, { face: -1, nod: p.joy > 0.4 ? 0.35 : 0, h1: p.joy > 0.4 ? [10, -86] : p.reach > 0.5 && set === 'room' ? [18, -58] : undefined, ...rl });
      if (set !== 'room8') person('jamesalph', 366, F + 8 - hop, { face: -1, h1: up(3), ...rl });
      if (p.my > -200) running('magdalene', p.my, F + 6, Math.abs(p.my + 46) > 2 ? now : 0.6, 1, Math.abs(p.my + 46) > 2 ? {} : { step: null, lean: 0.12, h1: [26, -74], h2: [-12, -50] });
      if (p.tx > -200) { const w = W('tx'), r = p.reach, eight = set === 'room8', late = B.at.startsWith('一天过去'), far = late && p.tx > 372; if (far) person('thomas', 380, F + 12, { face: -1, ...sit, nod: 0.35 }); else if (eight) { const k = cl(r - 1), q = cl(r) * (1 - k); person('thomas', p.tx, F + 14, { face: -1, step: w, sit: k, seat: lerp(40, 20, k), legs: k > 0.6 ? 'cross' : 'front', lean: 0.1 * q + 0.32 * k, nod: 0.35 * k, h1: [lerp(9, 34, q) + 8 * k, lerp(-46, -74, q) + 6 * k], ...rl }); } else person('thomas', p.tx, F + 12, { face: w !== null ? (B.p.tx > p.tx ? 1 : -1) : B.at.startsWith('多马一张') && Math.sin(now * 1.6) < 0 ? -1 : 1, step: w, h1: r > 0.05 ? [lerp(9, 31, r), lerp(-46, -66 + Math.sin(now * 3) * 2, r)] : undefined, h2: r > 0.05 ? [lerp(4, 25, r), lerp(-46, -56, r)] : undefined }); }
    });
    if (B.at.startsWith('一天过去')) X.dim(0.5 * Math.pow(Math.max(0, Math.sin(s * 1.5 - 0.4)), 2), '20,18,56');
  }
  function write({ now, p }) {
    const v = cam(p, now); S.wash(['#2a2038', '#4a3444'], -100, 230);
    lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#4f3d48'); for (let n = 0; n < 24; n++) box(-500 + n * 50, 30 + RN[n + 8] * 140, 18, 2.6, 'rgba(20,12,30,.25)', 1); box(276, 66, 60, 74, '#6b5448', 2); box(282, 72, 48, 62, '#1c2350'); for (const [x, y] of [[294, 86], [316, 98], [302, 118]]) oval(x, y, 1.2, 1.2, '#f1ecd8'); limb([[306, 72], [306, 134]], '#6b5448', 3); box(40, 104, 90, 5, '#6b4a38', 1); for (let n = 0; n < 5; n++) box(48 + n * 15, 92 - (n % 2) * 4, 11, 12 + (n % 2) * 4, '#c9b48a', 3); S.flat(230, '#3a2c38');
      const d = p.down; person('johnold', 134, 246, { sit: 1, seat: 28, lean: 0.26, nod: 0.22, h1: [lerp(44, 32, d), lerp(-61 + Math.sin(now * 5), -54, d)], h2: [30, -55] }); box(112, 218, 40, 7, '#7d5a3e', 2); for (const u of [116, 142]) box(u, 224, 6, 24, '#5f4230');
      box(156, 194, 120, 8, '#8a5f42', 2); for (const u of [164, 260]) box(u, 200, 7, 48, '#5f4230'); X.A.scroll(204, 189, 1.15, 1); const px = lerp(178, 226, d), py = lerp(184, 189, d); put(px, py, 1, () => limb([[0, 0], [9, -20]], '#e9dcc0', 2.2), lerp(0, 1.15, d)); S.oil(252, 193, 1.2, now); glow(214, 176, 120, 0.4, '255,200,120'); });
  }
  function readers({ now, p }) {
    const v = cam(p, now); X.house(v, now, { time: 'night', lit: 1 });
    lens(v, 1, () => { const o = { sit: 1, seat: 12, legs: 'cross', rim: 0.35, rimC: '255,206,130' }; person('foreign', 74, 246, o); person('ethiopian', 116, 250, o); person('citizen', 316, 250, { face: -1, ...o }); person('girl', 284, 254, { face: -1, k: 0.78, ...o }); person('widowp', 356, 246, { face: -1, ...o }); person('timothy', 204, 246, { sit: 1, seat: 26, h1: [26, -48], h2: [16, -46], nod: 0.25 }); box(186, 224, 34, 22, '#7d5a3e', 2); X.A.scroll(226, 200, 1, 1); S.oil(160, 252, 1.2, now); });
  }
  function coal({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: null }); lens(v, 0.6, () => { box(-1500, 96, 3400, 200, X.tone('#a08c78', 'night')); box(-1500, 86, 3400, 12, X.tone('#c7b494', 'night')); }); lens(v, 1, () => { X.A.paving(226, '#a8957e', 'night'); coals(180, 246, 1, now, 0.8); person('peter', 240, 246, { face: -1, nod: 0.5, lean: 0.12, h1: [30, -46], h2: [26, -42], rim: 0.4, rimC: '255,150,80' }); });
  }
  return { out, recall, tombD: tomb, back, knock, race, tombJ: tomb, vault, vaultA: vault, walk, tombM: tomb, sent, morn: room, room, roomT: room, room8: room, write, readers, coal };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
