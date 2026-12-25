// 约翰福音 17 章（讲成故事）：城门口，出城以前的一段祷告。在座的另一个犹大听见，说的是他们。耶稣只画成一团光；父只用天上的光。
import { cl, lerp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const GATE = { cx: 200, cy: 150, z: 1, up: 0.4, look: 0, down: 0, hands: 0, ask: 0, wind: 0, cup: 0, br: 1, nod: 0.12, go: 0 };
const START = {
  gate: GATE, flame: { ...GATE, cx: 60, cy: 180, z: 2, wind: 1 }, calm: { ...GATE, cx: 60, cy: 180, z: 2, cup: 1 }, exit: { ...GATE, up: 0 },
  arch: { cx: 200, cy: 150, z: 1, br: 1 }, days: { cx: 170, cy: 150, z: 1.05, go: 0 }, outside: { cx: 200, cy: 150, z: 0.9, br: 1 }, works: { cx: 90, cy: 170, z: 1.3, go: 0 }, void: { cx: 200, cy: 150, z: 1.3 }, before: { cx: 200, cy: 130, z: 0.8 },
  fold: { cx: 160, cy: 150, z: 1, go: 0 }, lone: { cx: 160, cy: 170, z: 1.2, go: 0 }, twins: { cx: 200, cy: 150, z: 1, call: 0, go: 0 }, seat: { cx: 140, cy: 150, z: 1 },
  city: { cx: 200, cy: 150, z: 1.3 }, chain: { cx: 40, cy: 160, z: 1.2, on: 0 }, many: { cx: 200, cy: 160, z: 1.2, on: 0 },
};
export const BEATS = chain(START, [
  ['城墙挡在前面', 'gate', 8, { up: 0.9, cx: 220, cy: 122, z: 0.92 }],
  ['大家都静了下来', 'gate', 6, { cx: 130, cy: 156, z: 1.5 }],
  ['站在最边上的那个人', 'gate', 8, { cx: 36, cy: 160, z: 2.3 }],
  ['求你使你的儿子得荣耀', 'gate', 7, { up: 1, br: 1.15, cx: 210, cy: 126, z: 1.3 }],
  ['另一个犹大一直以为', 'gate', 8, { br: 1, down: 0.5, cx: 62, cy: 158, z: 1.9 }],
  ['井边一个水罐', 'works', 10, { go: 1, cx: 316, cy: 170, z: 1.3 }],
  ['耶稣又说起更早的时候', 'void', 8, { cx: 200, cy: 128, z: 0.9 }],
  ['我已经把你的名显明给他们', 'gate', 6, { down: 0, cx: 190, cy: 152, z: 1.35 }],
  ['往旁边看了一圈', 'gate', 8, { look: 1, cx: 84, cy: 154, z: 1.45 }],
  ['他们也遵守了你的话', 'days', 7, { go: 1, cx: 210, cy: 156, z: 1.25 }],
  ['他脸上一热', 'gate', 7, { down: 0.8, cx: 28, cy: 158, z: 2.7 }],
  ['因为他们是你的', 'arch', 6, { cx: 200, cy: 118, z: 0.8 }],
  ['他把羊一只一只数过去', 'fold', 9, { go: 1, cx: 272, cy: 170, z: 1.25 }],
  ['使他们合而为一，像我们一样。」', 'outside', 6, { cx: 200, cy: 146, z: 1.1 }],
  ['只有那灭亡之子', 'lone', 8, { go: 1, cx: 226, cy: 176, z: 1.5 }],
  ['只要有人喊一声犹大', 'twins', 8, { call: 1, cx: 196, cy: 160, z: 1.5 }],
  ['现在只剩他一个了', 'seat', 7, { cx: 96, cy: 216, z: 1.6 }],
  ['那就带我们一起走吧', 'gate', 7, { br: 1, ask: 1, cx: 74, cy: 156, z: 1.8 }],
  ['我不求你把他们从世界上带走', 'arch', 7, { cx: 232, cy: 160, z: 1.5 }],
  ['他回头看身后的城', 'city', 8, { cx: 150, cy: 164, z: 1 }],
  ['风从门洞里灌进来', 'flame', 9, { cup: 1, cx: 46, cy: 184, z: 3 }],
  ['你的话就是真理', 'outside', 7, { cx: 176, cy: 160, z: 1.7 }],
  ['我也照样派他们到世界上去', 'gate', 7, { cx: 290, cy: 158, z: 1.8 }],
  ['他问的就是世界', 'gate', 6, { cx: 40, cy: 154, z: 2.3 }],
  ['我不只为这些人求', 'gate', 6, { up: 1.1, cx: 200, cy: 116, z: 1 }],
  ['门洞旁边只站着', 'outside', 6, { cx: 200, cy: 150, z: 0.72 }],
  ['也许是这样', 'chain', 13, { on: 1, cx: 420, cy: 160, z: 1.05 }],
  ['使他们都合而为一；父啊', 'many', 9, { on: 1, cx: 200, cy: 150, z: 0.95 }],
  ['在心里念了一遍', 'gate', 6, { down: 0.2, cx: 50, cy: 156, z: 2 }],
  ['拢着灯的两只手', 'gate', 7, { hands: 1, down: 1, cx: 36, cy: 182, z: 2.8 }],
  ['他们也和我在那里', 'before', 9, { cx: 190, cy: 156, z: 1.25 }],
  ['世界不认识你，我却认识你', 'arch', 7, { cx: 134, cy: 184, z: 2.2 }],
  ['这是祷告的最后一句', 'outside', 9, { br: 1.2, cx: 204, cy: 156, z: 1.45 }],
  ['祷告停了', 'gate', 6, { br: 1, up: 0, nod: 0, cx: 170, cy: 142, z: 1 }],
  ['把手从灯边拿开', 'calm', 6, { cup: 0, cx: 46, cy: 182, z: 2.6 }],
  ['耶稣走进了门洞', 'exit', 10, { go: 1, nod: 0, cx: 292, cy: 156, z: 1.45 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X, K) {
  const { limb, box, oval, glow, fade, put, poly, lens, person, sky } = S, { g } = K, N = (c) => X.tone(c, 'night');
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 这个参数还在变：在走 */
  const moving = (p, B, key) => Math.abs((B.p[key] ?? p[key]) - p[key]) > 0.8;
  /** 手里端着的小灯，照着自己 */
  const lamp = (x, y, now, k = 0.9) => { S.oil(x, y, k, now); glow(x, y - 8, 70 * k, 0.35); };
  /** 夜里的城：一层一层的屋顶和窗；near 是最近那排屋顶的 y */
  const roofs = (v, now, { time = 'night', lit: l = 1, moon = [300, 6, 14], temple = 1 } = {}) => {
    sky(time, v, now, { sun: moon, hills: ['#262c5c', '#1f2450'], y: 180 });
    if (temple) lens(v, 0.36, () => { box(-1500, 150, 3400, 60, '#343a6a'); X.A.holy(110, 158, 0.86, time); });
    lens(v, 0.55, () => { for (let n = -20; n < 26; n++) X.A.block(n * 58 + (n % 2) * 8, 214, 54, 30 + RN[n + 50] * 34, { time, lit: RN[n + 80] > 0.35 ? l : 0.1, seed: n + 60, dome: n % 5 === 0, door: 1 }); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 500, N('#8d7a68')); for (let n = -14; n < 20; n++) X.A.block(n * 84 + 6, 262, 78, 38 + RN[n + 90] * 30, { time, lit: RN[n + 130] > 0.4 ? l : 0.1, seed: n + 20, c: n % 2 ? '#dcc59c' : '#c9ab7c' }); });
  };
  /** 路边的一间小屋，门口向右；on 0–1 屋里亮；底 (x, y) */
  const cottage = (x, y, k, on, open = 1, time = 'night') => put(x, y, k, () => {
    const c = X.tone('#d8bd92', time), d = X.tone('#b0926a', time), hole = X.mix(X.tone('#3a2a2c', time), '#ffcf82', cl(on));
    box(-62, -92, 124, 92, c); box(34, -92, 28, 92, d); box(-68, -100, 136, 10, d, 2); for (let n = 0; n < 9; n++) box(-58 + RN[n + 20] * 100, -86 + RN[n + 30] * 78, 13, 2.4, 'rgba(90,64,40,.2)', 1);
    box(-48, -70, 20, 22, hole, 2); if (on > 0.05) { glow(-38, -58, 46, 0.5 * on); glow(4, -30, 80, 0.45 * on); }
    box(-18, -66, 44, 66, d, 2); box(-13, -61, 34, 61, hole); if (open < 0.98) box(-13, -61, 34 * (1 - open), 61, X.tone('#7a5236', time));
  });
  return { lit, moving, lamp, roofs, cottage, N, poly, limb, oval, fade, g, person };
}
/** 城墙里面、城门口：左边是城里的屋顶，头上是整片天；门洞 x = 330，看得见外面月光下的山坡。脚底 y = 246 */
function cityGate(S, X, J) {
  const { poly, limb, box, oval, glow, lens } = S, { N } = J;
  return (v, now, { up = 0, moon = [120, 6, 15] } = {}) => {
    S.sky('night', v, now, { sun: moon, hills: null }); if (up > 0.02) S.above(170, 60, up, now);
    lens(v, 0.5, () => { for (let n = -22; n < 8; n++) X.A.block(n * 56, 214, 52, 34 + RN[n + 50] * 40, { time: 'night', lit: RN[n + 80] > 0.62 ? 0.9 : 0.05, seed: n + 60, dome: n % 5 === 0 }); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 500, N('#8d7a68')); for (let n = -14; n < 1; n++) X.A.block(n * 88 + 30, 236, 82, 62 + RN[n + 90] * 40, { time: 'night', lit: RN[n + 130] > 0.6 ? 0.9 : 0.05, seed: n + 20, door: 1, c: n % 2 ? '#dcc59c' : '#c9ab7c' }); });
    lens(v, 1, () => {
      X.A.paving(232, '#a8957e', 'night');
      // 城墙，一块块大石头，墙顶有垛子
      const c = N('#b8a486'); box(236, 10, 1700, 226, c); for (let n = 0; n < 40; n++) box(236 + n * 42, -8, 25, 20, c); box(228, 8, 1700, 8, N('#d8c4a0'));
      for (let r = 0; r < 6; r++) { limb([[236, 48 + r * 34], [1900, 48 + r * 34]], 'rgba(20,18,50,.22)', 1.5); for (let n = 0; n < 24; n++) limb([[262 + n * 70 + (r % 2) * 34, 48 + r * 34], [262 + n * 70 + (r % 2) * 34, 82 + r * 34]], 'rgba(20,18,50,.18)', 1.4); }
      const G = 330, g = X.g0; g.beginPath(); g.moveTo(G - 52, 236); g.lineTo(G - 52, 120); g.arc(G, 120, 52, Math.PI, 0); g.lineTo(G + 52, 236); g.closePath(); g.fillStyle = N('#d8c4a0'); g.fill();
      g.save(); g.beginPath(); g.moveTo(G - 42, 238); g.lineTo(G - 42, 120); g.arc(G, 120, 42, Math.PI, 0); g.lineTo(G + 42, 238); g.closePath(); g.clip(); box(G - 50, 60, 100, 190, '#1a2354'); for (let n = 0; n < 12; n++) oval(G - 40 + RN[n] * 80, 80 + RN[n + 20] * 60, 0.9, 0.9, '#e8e6fa'); poly([[G - 50, 186], [G - 10, 172], [G + 50, 164], [G + 50, 250], [G - 50, 250]], '#2b3566'); for (const [x, k] of [[G - 26, 0.3], [G + 6, 0.34], [G + 32, 0.3]]) X.olive(x, 190, k, now, 'night'); poly([[G - 30, 240], [G + 34, 240], [G + 14, 190], [G + 4, 190]], '#6a6f9c'); g.restore();
    });
  };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, judas: { ...GOSPEL_FOLK.judas, top: '#8c4550', cloth: '#8c4550', shade: '#6a333d' } /* 约翰福音里犹大穿酒红，和穿绿的约翰分开 */ }), X = gospelStage(S, K), J = bits(S, X, K), { g } = K; X.g0 = g;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam } = S, { lit, moving, lamp, roofs, N } = J, gateway = cityGate(S, X, J);

  /** 火苗会被风吹歪的灯 */
  const flameLamp = (x, y, now, wind, cup) => {
    const w = wind * (1 - cup), flick = w > 0.05 ? 0.45 + 0.35 * Math.abs(Math.sin(now * 11)) * Math.abs(Math.sin(now * 3.7)) : 1, on = lerp(flick, 1, cup * 0.6), bend = -10 * w + Math.sin(now * 8) * (0.6 + 2 * w);
    glow(x, y - 10, 62 * on, 0.7 * on); put(x, y, 1.05, () => { poly([[-9, -5], [11, -6], [6, 1], [-5, 1]], '#c07a45'); limb([[-9, -5], [11, -6]], '#f0b451', 1.4); g.beginPath(); g.moveTo(1 + bend, -6 - 15 * on); g.quadraticCurveTo(8, -9, 3, -5); g.quadraticCurveTo(-4, -8, 1 + bend, -6 - 15 * on); g.fillStyle = '#ffe3a0'; g.fill(); });
  };
  function gate({ now, p, B }) {
    const v = cam(p, now); gateway(v, now, { up: p.up }); const G = cl(p.go), F = 250;
    lens(v, 1, () => {
      if (p.br > 1.02) glow(150, 196, 250, 0.7 * (p.br - 1), '255,226,160');
      const up = -0.42 * cl(p.up) * (p.nod > 0.05 ? 1 : 0), w = (d) => (G > 0.02 && G < 0.98 ? now * 6 + d : null), mv = (x, d, f) => x + f * cl(G * 1.35 - d);
      const all = (n, x, y, d, f, o = {}) => person(n, mv(x, d, f), y, { nod: up * 0.6, breath: Math.sin(now * 1.2 + x) * 0.5, step: w(x), ...lit(0.45 * p.br), ...o });
      const jl = () => { const u = cl(G * 1.25); X.jesus(lerp(236, 332, u), lerp(F, 243, u), now, { h: lerp(106, 88, cl(u * 1.3 - 0.3)), bright: p.br, lean: u > 0.03 && u < 0.97 ? 0.1 : 0 }); };
      if (G > 0.01) jl();
      all('philipg', 108, F - 5, 0.25, 118, { h2: [12, -50] }); all('andrew', 146, F - 6, 0.2, 112); all('peter', 184, F - 2, 0.15, 108);
      if (G <= 0.01) jl();
      all('thomas', 72, F - 1, 0.3, 106, { h1: [-22, -61], h2: [9, -44] });
      { const lk = p.look > 0.5, d = p.down, h = p.hands, c = p.cup, a = p.ask, f = lk ? (Math.sin(now * 1.25) > -0.3 ? 1 : -1) : 1; const x = mv(16, 0.35, 106);
        const near = c > 0.05; all('thaddaeus', 16, F + 2, 0.35, 106, { face: f, nod: lk ? -0.08 : near ? 0.24 : d > 0.02 ? 0.42 * d : up * 0.6, lean: 0.08 * c + 0.08 * a, h1: near ? [lerp(9, 24, c), lerp(-44, -70, c)] : h > 0.05 ? [lerp(8, 25, h), lerp(-44, -58, h)] : a > 0.05 ? [lerp(8, 34, a), lerp(-44, -68, a)] : [9, -45], h2: near ? [lerp(12, 38, c), lerp(-42, -74, c)] : h > 0.05 ? [lerp(5, 17, h), lerp(-42, -54, h)] : undefined });
        flameLamp(mv(72, 0.3, 106) - 24, F - 63, now, p.wind, c); if (near) { oval(x + lerp(9, 24, c), F + 2 - lerp(44, 70, c), 4.4, 4.4, '#8f5c3c'); }
        if (p.wind > 0.05) for (let n = 0; n < 7; n++) { const u = ((now * 0.8 + n / 7) % 1 + 1) % 1, y = 140 + n * 15; limb([[260 - u * 330, y + Math.sin(u * 6 + n) * 3], [238 - u * 330, y + Math.sin(u * 6 + n + 0.4) * 3]], `rgba(206,216,246,${0.34 * p.wind * Math.sin(Math.PI * u)})`, 1.6); } }
    });
  }
  // ── 从城外往门洞里看 ──
  function outside({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: null }); if (p.br > 1.02) S.above(206, 130, p.br - 0.7, now);
    lens(v, 0.6, () => { box(-1500, 206, 3400, 900, N('#8d7a68')); for (let n = -8; n < 14; n++) X.A.block(n * 60, 210, 56, 40 + RN[n + 50] * 46, { time: 'night', lit: RN[n + 80] > 0.5 ? 0.9 : 0.05, seed: n + 60, dome: n % 4 === 0 }); });
    lens(v, 1, () => {
      X.A.paving(226, '#a8957e', 'night'); if (p.br > 1.02) glow(206, 190, 230, 0.8 * (p.br - 1), '255,226,160');
      const who = (n, x, y, f, o = {}) => person(n, x, y, { face: f, nod: -0.16, breath: Math.sin(now * 1.2 + x) * 0.5, ...lit(0.5 * p.br), ...o });
      who('philipg', 132, 240, 1); who('andrew', 288, 240, -1); X.jesus(206, 246, now, { bright: p.br }); who('thaddaeus', 96, 248, 1); who('thomas', 164, 249, 1, { h1: [-18, -60] }); flameLamp(146, 187, now, 0, 0); who('peter', 256, 249, -1);
      // 城墙和门洞的边
      const c = N('#9c8a74'); g.beginPath(); g.rect(-1700, -900, 3800, 1160); g.moveTo(66, 262); g.lineTo(66, 128); g.arc(200, 128, 134, Math.PI, 0); g.lineTo(334, 262); g.closePath(); g.fillStyle = c; g.fill('evenodd');
      g.beginPath(); g.moveTo(66, 262); g.lineTo(66, 128); g.arc(200, 128, 134, Math.PI, 0); g.lineTo(334, 262); g.strokeStyle = N('#d8c4a0'); g.lineWidth = 11; g.stroke();
      for (let r = 0; r < 9; r++) for (let n = -16; n < 22; n++) { const x = n * 70 + (r % 2) * 34, y = -36 + r * 34; if (Math.hypot(x + 34 - 200, Math.min(0, y + 16 - 128)) < 184) continue; limb([[x, y], [x + 66, y], [x + 66, y + 30]], 'rgba(20,18,50,.24)', 1.5); }
      poly([[-1700, 258], [66, 258], [30, 420], [-1700, 420]], '#242b4e'); poly([[334, 258], [2100, 258], [2100, 420], [370, 420]], '#242b4e'); poly([[66, 258], [334, 258], [400, 420], [0, 420]], N('#a8957e')); poly([[150, 258], [262, 258], [310, 420], [100, 420]], `rgba(255,220,150,${0.16 * p.br})`);
      for (let n = 0; n < 40; n++) { const x = -560 + RN[n] * 1500; if (x > 0 && x < 400) continue; limb([[x, 272 + (n % 4) * 7], [x + 1, 262 + (n % 4) * 7]], '#3d4a6a', 1.8); } for (const [x, k] of [[-70, 1.2], [470, 1.3]]) X.olive(x, 268, k, now, 'night');
    });
  }
  // ── 那些日子留下的东西 ──
  function works({ now, p, B }) {
    const v = cam(p, now); X.road(v, now, { time: 'day' });
    lens(v, 1, () => { S.well(40, 244, 1.15); S.jar(88, 246, 1.05); for (let n = 0; n < 6; n++) X.basket(168 + n * 27, 238, 0.68, { loaf: 5 }); for (let n = 0; n < 6; n++) X.basket(180 + n * 27, 250, 0.72, { loaf: 5 }); X.A.matt(382, 248, 1.1, 0); limb([[352, 252], [420, 246]], '#8a5a34', 3);
      const u = p.go, on = u < 0.98, st = on ? now * 6.4 : null; X.jesus(lerp(130, 326, u), 270, now, { lean: 0.12 }); person('thaddaeus', lerp(76, 268, u), 272, { step: st, ...lit(0.45) }); });
  }
  /** 白天，一路跟着走的那些日子 */
  function days({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 0 });
    lens(v, 1, () => { const u = p.go, st = u < 0.98 ? now * 5 : null, x = (a) => a + 90 * u; X.jesus(x(232), 252, now, { lean: 0.12 }); for (const [n, a, q] of [['peter', 176, 0], ['andrew', 134, 1], ['philipg', 90, 2], ['thomas', 48, 3], ['thaddaeus', 6, 4]]) person(n, x(a), 252 + (q % 2) * 3, { step: st === null ? null : st + q, breath: Math.sin(now * 1.2 + q) * 0.5, ...lit(0.35) }); });
  }
  function dark({ now, p }) {
    const v = cam(p, now); S.wash(['#05060f', '#0c1030', '#0a0d24'], -200, 400); lens(v, 0.2, () => S.stars(0.9, now)); S.above(200, 170, 0.8, now, '255,236,190');
    lens(v, 1, () => X.jesus(200, 226, now, { bright: 1.15 }));
  }
  function before({ now, p }) {
    const v = cam(p, now); S.wash(['#0c1030', '#2a2a58', '#6a5468'], -200, 330); lens(v, 0.2, () => S.stars(0.8, now)); S.above(230, 170, 1.1, now, '255,236,190');
    lens(v, 1, () => { oval(200, 262, 420, 30, 'rgba(255,226,160,.16)'); oval(200, 258, 250, 16, 'rgba(255,236,190,.2)'); X.jesus(250, 252, now, { bright: 1.2, lean: -0.08 }); for (const [n, x, y] of [['peter', 186, 252], ['philipg', 152, 254], ['thomas', 118, 253], ['thaddaeus', 82, 256]]) person(n, x, y, { nod: -0.12, ...lit(0.75) }); });
  }
  // ── 要出远门的牧羊人 ──
  function fold({ now, p }) {
    const v = cam(p, now); S.sky('dusk', v, now, { sun: [60, 140, 18], hills: ['#7a4a5c', '#5f3a52'], y: 196 }); const D = (c) => X.tone(c, 'dusk');
    lens(v, 1, () => { S.flat(228, D('#a8a062')); for (let n = 0; n < 50; n++) { const x = -640 + RN[n] * 1640; limb([[x, 262 + (n % 5) * 8], [x + 1, 254 + (n % 5) * 8]], D('#7d8a4c'), 2); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) box(292 + n * 28 + (r % 2) * 13, 192 + r * 13, 26, 12, D(['#b0a08a', '#9c8c78', '#bdae98'][(n + r) % 3]), 3); box(286, 178, 9, 58, D('#7a5a40')); 
      const u = p.go; for (let n = 0; n < 8; n++) { const k = cl(u * 2.1 - n * 0.14), x = lerp(20 - n * 42, 320 + (n % 4) * 40, k), y = k > 0.9 ? 246 + (n % 3) * 7 : 252 + (n % 2) * 6; S.sheep(x, y, 0.95, now + (k > 0.02 && k < 0.98 ? now * 3 : 0), n % 4 === 1 ? '#d9cbb0' : '#f2ead9'); }
      person('shepherd', 214, 246, { face: 1, h1: [30, -62 + 3 * Math.sin(now * 3)], h2: [-14, -50] }); S.staff(200, 246, 88, 1); person('elder', 274, 244, { face: -1, h1: [24, -58], h2: [20, -50] }); });
  }
  function lone({ now, p }) {
    const v = cam(p, now); roofs(v, now, { lit: 0.12, moon: null }); lens(v, 0.8, () => { box(-1500, 262, 3400, 500, N('#8d7a68')); });
    lens(v, 1, () => { const x = lerp(120, 300, p.go); person('judas', x, 268, { step: p.go < 0.98 ? now * 5 : null, nod: 0.3, k: 0.72, h1: [10, -50] }); poly([[x - 6, 269], [x + 8, 269], [x - 60, 284], [x - 90, 284]], 'rgba(10,10,36,.35)'); });
  }
  function twins({ now, p }) {
    const v = cam(p, now); X.town(v, now, { time: 'day', crowd: 10 }); const c = p.call > 0.4;
    lens(v, 1, () => { person('levi', 96, 252, { h1: c ? [16, -84] : [24, -84 + 3 * Math.sin(now * 4)], h2: [6, -50] }); person('judas', 214, 252, { face: c ? -1 : 1, nod: c ? -0.1 : 0, h1: [9, -50] }); person('thaddaeus', 262, 250, { face: c ? -1 : 1, nod: c ? -0.1 : 0 }); person('andrew', 322, 249, { face: 1 }); });
  }
  function seat({ now, p }) {
    const v = cam(p, now); X.supper(v, now, { lit: 0.35 }); lens(v, 1, () => { oval(66, 274, 32, 9, '#3a1a28'); oval(66, 270, 31, 9, '#6a3648'); oval(66, 269, 20, 5, '#7d4658'); });
  }
  function city({ now, p }) { const v = cam(p, now); roofs(v, now, { lit: 0.8, moon: [330, 4, 14] }); }
  // ── 一个讲给一个听 ──
  function chainSet({ now, p }) {
    const v = cam(p, now), u = p.on * 5.2; S.sky('night', v, now, { sun: [250, 6, 14], hills: ['#262c5c', '#1f2450'], y: 190 });
    lens(v, 1, () => {
      box(-1600, 206, 3600, 900, '#2b4576'); for (let n = 0; n < 40; n++) { const x = 250 + RN[n] * 340, y = 214 + RN[n + 40] * 70; limb([[x, y], [x + 18, y + Math.sin(now + n)]], 'rgba(170,196,240,.35)', 1.6); }
      poly([[-1600, 228], [270, 228], [306, 250], [290, 420], [-1600, 420]], '#3a3c5e'); poly([[560, 252], [590, 226], [1900, 222], [1900, 420], [580, 420]], '#3a3c5e');
      const li = (n, x, y) => { const on = cl(u - n); if (on > 0.02) { S.oil(x, y, 1, now, on); glow(x, y - 8, 90, 0.45 * on); } else S.oil(x, y, 1, now, 0); };
      // 打鱼的，船拖在岸上
      put(-56, 246, 0.8, () => { poly([[-60, -26], [60, -30], [44, 0], [-42, 0]], N('#9a6a44')); limb([[-60, -26], [60, -30]], N('#d9ae6c'), 3); }); person('zebedee', 14, 250, { h1: [26, -56], rim: 0.4 * cl(u), rimC: '255,200,120' }); li(0, 40, 192);
      // 织布的女人和布机
      { const x = 128; for (const q of [x - 24, x + 26]) limb([[q, 250], [q, 166]], N('#a07a54'), 5); limb([[x - 28, 168], [x + 30, 168]], N('#a07a54'), 5); for (let n = 0; n < 9; n++) limb([[x - 18 + n * 5, 170], [x - 18 + n * 5, 244]], '#9a8fa8', 1); poly([[x - 20, 170], [x + 24, 170], [x + 24, 208], [x - 20, 208]], X.mix('#5a3a5c', '#c0603f', cl(u - 1))); } person('foreign', 82, 251, { face: u > 1.6 ? 1 : -1, h1: u > 1.6 ? [26, -58] : [20, -54], rim: 0.4 * cl(u - 1), rimC: '255,200,120' }); box(158, 212, 26, 40, N('#8a6040'), 2); li(1, 171, 211);
      // 儿子上船
      person('hired2', lerp(208, 236, cl(u - 1.6)), 250, { h1: [26, -56], rim: 0.4 * cl(u - 2), rimC: '255,200,120' }); li(2, lerp(208, 236, cl(u - 1.6)) + 26, 193);
      const sx = lerp(372, 446, cl((u - 2.8) / 1.6)); S.ship(sx, 236 + Math.sin(now * 1.1) * 1.5, 0.62, { sail: 1, now, c: N('#8a5436') }); if (u > 2.9) { S.oil(sx - 30, 218, 1, now, 1); glow(sx - 30, 208, 80, 0.5); }
      // 另一个港口
      for (const [x, w, h, s] of [[640, 70, 74, 3], [720, 84, 96, 8], [812, 70, 66, 15]]) X.A.block(x, 236, w, h, { time: 'night', lit: cl(u - 4.2), door: 1, seed: s }); person('blind', 604, 250, { face: -1, h1: [24, -56], rim: 0.4 * cl(u - 4), rimC: '255,200,120' }); li(4, 580, 193);
    });
  }
  function many({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#262c5c', '#1f2450'], y: 176 }); S.above(200, 150, 0.7 * p.on, now);
    lens(v, 0.9, () => { box(-1500, 190, 3400, 900, '#232a4c'); glow(200, 206, 240, 0.4 * p.on, '255,214,140');
      for (let n = 0; n < 46; n++) { const row = n % 4, a = RN[n + 20] * 1100 - 350, x = lerp(a, 200 + (a - 200) * 0.36, cl(p.on)), y = 206 + row * 19 + RN[n + 90] * 5, k = 0.9 + row * 0.22, on = cl(p.on * 3 - RN[n + 140] * 1.4); X.A.little(x, y, k, X.mix(['#4a4470', '#3f5570', '#5f4a5c', '#4f5a50'][n % 4], '#c9a070', 0.35 * on), { face: x < 200 ? 1 : -1, wrap: n % 3 ? null : '#a89cb0', skin: '#7a5340', arm: 0.4 }); if (on > 0.05) { const lx = x + (x < 200 ? 6 : -6) * k; oval(lx, y - 21 * k, 1.8 * k, 2.8 * k, `rgba(255,232,170,${on})`); if (n % 3 === 0) glow(lx, y - 20 * k, 26 * k, 0.6 * on); } } });
  }
  return { arch: outside, days, outside, gate, flame: gate, calm: gate, exit: gate, works, void: dark, before, fold, lone, twins, seat, city, chain: chainSet, many };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
