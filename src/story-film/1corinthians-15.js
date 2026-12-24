// 《哥林多前书》第 15 章的画面：基督复活，死人也要复活。保罗的一段长议论，只画他自己举的东西：坟墓、初熟的麦子、种子、日月星、号角、毒刺。
// 光色照第 12–14 章：基督 金光，保罗 橙，众人 蓝白；死了的人只剩一圈，复活了才又亮；仇敌、罪 红，死 = 一团黑。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, FAIR, GREEN, PAUL, RED, crowd, tools } from './1corinthians-12.js';

export const BEATS = [
  { at: '也靠着它站立得住', set: 'hand', dur: 7, p: {} },
  { at: '为我们的罪死了', set: 'died', dur: 7, p: {} },
  { at: '并且被埋葬了', set: 'tomb', dur: 6, p: { shut: 1 } },
  { at: '在第三天复活', set: 'tomb', dur: 7.5, p: { shut: 0, up: 1 } },
  { at: '五百多个弟兄', set: 'seen', dur: 8, p: {} },
  { at: '没到产期就生下来的人', set: 'last', dur: 7, p: {} },
  { at: '我迫害过上帝的教会', set: 'hunt', dur: 6.5, p: {} },
  { at: '与我同在的上帝的恩典', set: 'toil', dur: 7.5, p: {} },
  { at: '没有死人复活的事呢', set: 'graves', dur: 7, p: {} },
  { at: '你们的信也是空的', set: 'hollow', dur: 7, p: {} },
  { at: '在基督里睡了的人也都灭亡了', set: 'lost', dur: 7, p: {} },
  { at: '只是今生有盼望', set: 'cliff', dur: 7, p: {} },
  { at: '是睡了的人当中初熟的果子', set: 'wheat', dur: 7.5, p: {} },
  { at: '正如在亚当', set: 'adam', dur: 8, p: {} },
  { at: '各人照着自己的次序', set: 'rank', dur: 7, p: {} },
  { at: '把国交给父上帝', set: 'crowns', dur: 7.5, p: {} },
  { at: '最后被废掉的仇敌就是死', set: 'foes', dur: 7.5, p: {} },
  { at: '在万有之中作一切', set: 'whole', dur: 7.5, p: {} },
  { at: '替死人受洗', set: 'bath', dur: 6.5, p: {} },
  { at: '同野兽搏斗', set: 'beast', dur: 7, p: {} },
  { at: '吃吃喝喝吧', set: 'feast', dur: 7, p: {} },
  { at: '交坏朋友会败坏好品行', set: 'bad', dur: 7, p: {} },
  { at: '他们带着什么样的身体来呢', set: 'ask', dur: 6, p: {} },
  { at: '只是一颗光光的籽粒', set: 'seed', dur: 6.5, p: { sow: 1 } },
  { at: '每一种种子各自的身体', set: 'seed', dur: 7.5, p: { sow: 1, grow: 1 } },
  { at: '鸟的是一种', set: 'flesh', dur: 7, p: {} },
  { at: '太阳有一种荣光', set: 'sky', dur: 7, p: {} },
  { at: '种下去的是羞辱的', set: 'raise', dur: 7.5, p: { up: 1 } },
  { at: '复活的是属灵的身体', set: 'raise', dur: 6.5, p: { up: 1, big: 1 } },
  { at: '亚当成了活的生命', set: 'dust', dur: 8, p: {} },
  { at: '也要带着那属天的形像', set: 'image', dur: 7.5, p: {} },
  { at: '却都要被改变', set: 'change', dur: 7, p: {} },
  { at: '最后的号角吹响', set: 'horn', dur: 7.5, p: {} },
  { at: '必须穿上不朽坏的', set: 'robe', dur: 7.5, p: {} },
  { at: '死被胜利吞没了', set: 'swallow', dur: 7, p: {} },
  { at: '你的毒刺在哪里', set: 'sting', dur: 7, p: {} },
  { at: '把胜利赐给我们', set: 'win', dur: 6.5, p: {} },
  { at: '你们的劳苦在主里不是空的', set: 'harvest', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
Object.assign(START, { tomb: { shut: 0, up: 0 }, seed: { sow: 0, grow: 0 }, raise: { up: 0, big: 0 } });

const FOLK = crowd(47, 26, 170), MANY = crowd(59, 150, 0, 196, 268, -160, 560), FIELD = (() => { const q = seeded(37), out = []; for (let n = 0; n < 330; n++) out.push([L + q() * (R - L), 176 + q() * 96, q(), q() * 9]); return out.sort((a, b) => a[1] - b[1]); })(), GRIT = (() => { const q = seeded(67); return Array.from({ length: 90 }, () => [q(), q(), q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, rage, ring, seg, shout, sky, dawn } = K, V = tools(K);
  const { haze, ground, land, fade, one, glow, rays, flame, lamp, loaf, basket, scroll, strand, thread, stone, column, wreath } = V;
  const wide = (a = 0.5) => FOLK.forEach(([x, y]) => one(x, y, 4, LAMP, a));
  /** 睡了的人：只剩一圈；k 复活了多少 */
  const sleeper = (x, y, r, k = 0, c = LAMP) => { ring(x, y, r, PALE, 0.85 * (1 - k), 1.4); haze(x, y, r * 6, 0.4 * k, c); one(x, y, Math.max(0.1, r * k), c, k); };
  /** 土里凿的墓洞：底下一条石台 */
  const niche = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); path([[-28, 13], [-30, -2], [-22, -13], [-4, -17], [16, -14], [29, -5], [28, 13]]); g.closePath(); fill('#0a0f20'); ink(CLAY, 0.9, 1.4); g.beginPath(); g.rect(-22, 7, 44, 6); fill('#3a3046'); ink(CLAY, 0.8, 1); });
  const wheat = (x, y, h, gold, sway = 0, a = 1) => { const c = gold > 0.5 ? '238,196,104' : '116,138,124', tx = x + sway + h * 0.08, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(c, a, h > 60 ? 2 : 1.2); const z = h / 62; for (let n = 0; n < 5; n++) for (const e of [-1, 1]) { ell(tx + e * 3 * z, ty + n * 4.6 * z, 1.9 * z, 3.7 * z, e * 0.5); fill(`rgba(${c},${a})`); } ell(tx, ty - 4 * z, 1.8 * z, 3.8 * z); fill(`rgba(${c},${a})`); if (h > 40) for (const e of [-1, 0, 1]) seg(tx + e * 2 * z, ty - 4 * z, tx + e * 7 * z, ty - 18 * z, c, a * 0.8, 0.8); };
  /** 凿在石壁里的坟，洞口在 (x, y)；roll 石头滚开多少 */
  const tomb = (x, y, z, roll, lit = 0) => at(x, y, 0, () => { g.scale(z, z); path([[-92, 0], [-84, -48], [-66, -84], [-30, -104], [8, -100], [46, -110], [78, -78], [94, -34], [98, 0]]); g.closePath(); fill('#17223f'); ink(PALE, 0.95, 1.6 / z ** 0.5); for (let n = 0; n < 9; n++) seg(-72 + n * 17, -52 - (n * 13) % 30, -76 + n * 18, -30 - (n * 13) % 26, PALE, 0.35, 0.9); g.beginPath(); g.rect(-25, -56, 50, 56); fill('#04070f'); ink(PALE, 0.9, 1.4); if (lit > 0) { g.beginPath(); g.rect(-25, -56, 50, 56); fill(`rgba(${GOLD},${0.6 * lit})`); haze(0, -28, 100, 0.8 * lit); } seg(-40, 3, 96, 3, PALE, 0.7, 2); at(lerp(0, 62, roll), -29, roll * 2.1, () => { ell(0, 0, 32, 32); fill('#2b3a62'); ink(LAMP, 1, 1.7); ell(0, 0, 25, 25); ink(PALE, 0.4, 0.9); for (let n = 0; n < 7; n++) { const a = n * 0.9; seg(Math.cos(a) * 9, Math.sin(a) * 9, Math.cos(a + 0.3) * 20, Math.sin(a + 0.3) * 20, PALE, 0.45, 1); } }); });
  const crown = (x, y, z, rot, a = 1, c = '184,150,232') => fade(a, () => at(x, y, rot, () => { g.scale(z, z); path([[-16, 0], [-16.8, -12], [16.8, -12], [16, 0]]); g.closePath(); fill('#3e2f63'); ink(c, 1, 1.6); seg(-15, -4, 15, -4, c, 1, 1.2); }));
  const sword = (x, y, z, rot, a = 1, c = RED) => fade(a, () => at(x, y, rot, () => { g.scale(z, z); path([[-4, 0], [-3, -44], [0, -54], [3, -44], [4, 0]]); g.closePath(); fill('#4a2830'); ink(c, 1, 1.5); seg(-7, 1, 7, 1, c, 1, 3.4); seg(0, 1, 0, 15, c, 1, 4); }));
  const soil = (y) => { g.fillStyle = '#1b1a2c'; g.fillRect(L, y, R - L, 400); seg(L, y, R, y, CLAY, 0.9, 1.7); for (const [a, b, c] of GRIT) { ell(L + a * (R - L), y + 8 + b * 100, 1 + c * 2.2, 0.8 + c * 1.4); fill(`rgba(${CLAY},${0.18 + c * 0.2})`); } };
  const beastly = (x, y, z, flip, t) => at(x, y, 0, () => { g.scale(z * flip, z); for (const [a, ph] of [[-30, 0], [-20, 1.4], [22, 0.7], [32, 2.2]]) { const w = Math.sin(t + ph) * 3; path([[a, -28], [a + w, -13], [a - 2 + w, 0], [a + 6 + w, 0]]); ink(RED, 1, 3.2); }
    g.beginPath(); g.moveTo(-38, -40); g.quadraticCurveTo(0, -50, 30, -44); g.lineTo(36, -28); g.quadraticCurveTo(0, -20, -34, -26); g.quadraticCurveTo(-46, -32, -38, -40); g.closePath(); fill('#4a2830'); ink(RED, 1, 1.7); g.beginPath(); g.moveTo(-40, -38); g.bezierCurveTo(-58, -38, -56, -58, -66, -60); ink(RED, 1, 2); ell(-67, -61, 4, 3); fill(`rgba(${RED},1)`);
    for (let n = 0; n < 15; n++) { const a = (n / 15) * TAU; g.beginPath(); g.moveTo(42 + Math.cos(a) * 10, -46 + Math.sin(a) * 10); g.quadraticCurveTo(42 + Math.cos(a + 0.2) * 18, -46 + Math.sin(a + 0.2) * 18, 42 + Math.cos(a) * 23, -46 + Math.sin(a) * 23); ink(RED, 0.95, 2); } g.beginPath(); g.moveTo(34, -56); g.quadraticCurveTo(48, -60, 54, -51); g.lineTo(66, -46); g.lineTo(64, -41); g.lineTo(54, -40); g.lineTo(63, -34); g.lineTo(52, -31); g.quadraticCurveTo(38, -32, 34, -40); g.closePath(); fill('#5a2f36'); ink(RED, 1, 1.6); });

  return {
    hand({ s, now }) {
      const H = 212; land(H, 0.9); const X = [64, 126, 190, 254, 318, 374];
      path([[14, H + 40], [26, H + 14], [382, H + 14], [396, H + 40]]); g.closePath(); fill('#22305a'); ink(PALE, 1, 1.6); for (let n = 0; n < 12; n++) seg(34 + n * 30, H + 20, 28 + n * 30, H + 36, PALE, 0.35, 0.9); // 站在磐石上
      const pos = cl((s - 0.5) / 5.4) * 5; X.forEach((x, n) => { const k = n ? cl((pos - n + 0.3) * 3) : 1; haze(x, 176, 50, 0.5 * k, PAUL); one(x, H + 2, n ? 7.5 : 11, n ? LAMP : PAUL, lerp(0.4, 1, k)); if (k > 0.02) { flame(x, 184, 24 * k, 6, now * 4 + n, '248,186,84', 1); flame(x, 184, 12 * k, 3, now * 5 + n, '255,240,200', 1); } if (n) thread(X[n - 1] + 6, 174, x - 6, 174, 26, cl((pos - n + 1) * 1.5), GOLD, 0.9, 1.5); });
      FOLK.forEach(([x, y]) => (x < 0 || x > 410) && one(x, y, 4, LAMP, 0.5));
    },
    died({ s, now }) {
      const H = 224; land(H, 0.5); const k = ramp(s, 0.4, 3.2), d = ramp(s, 3.4, 6.2);
      // 每个人身上那点红，都到了他身上；他的光灭了，只剩一圈
      path([[96, H + 4], [140, 196], [176, 178], [224, 176], [262, 196], [306, H + 4]]); g.closePath(); fill('#17223f'); ink(PALE, 0.9, 1.5); for (let n = 0; n < 9; n++) seg(130 + n * 17, 206, 126 + n * 18, 220, PALE, 0.3, 0.8);
      haze(200, 120, 110, 0.6 * (1 - d)); light(200, 120, 15, GOLD, 1 - d); ring(200, 120, 15, GOLD, 0.35 + 0.6 * d, 1.8); if (d < 1) rays(200, 120, 23, 38, 0.7 * (1 - d) * (1 - k * 0.5), now, 18);
      [[36, 236], [74, 252], [112, 246], [288, 246], [326, 252], [364, 236], [-30, 244], [430, 244]].forEach(([x, y], n) => { const q = cl(k * 1.4 - (n % 4) * 0.1); one(x, y, 6, LAMP, lerp(0.5, 1, q)); ell(lerp(x, 200, q), lerp(y, 120, q), 3.4, 3.4); fill(`rgba(${RED},${1 - d})`); thread(x, y - 7, 200, 132, (x < 200 ? 14 : -14), 1, RED, 0.6 * Math.sin(Math.PI * cl(q * 0.8 + 0.1)) * (1 - d), 1.3); });
    },
    tomb({ s, now, p, B }) {
      const H = 226, up = p.up; sky(lerp(0.6, 1, up)); dawn(0.75 * up); hills(H - 4, L, R, 0.7); ground(H); const roll = B.p.up ? ramp(up, 0, 0.45) : 1 - p.shut;
      tomb(180, H + 6, 1.5, roll, B.p.up ? ramp(up, 0.2, 0.5) : 0); palm(366, H + 8, 80, 0.8); palm(-70, H + 8, 70, 0.7);
      if (!B.p.up) { const k = ramp(s, 0, 2.2); if (roll > 0.05) ring(lerp(20, 180, k), 208, 11, GOLD, 0.9, 1.8); [[40, 250], [66, 260], [320, 252], [346, 262]].forEach(([x, y]) => one(x, y, 5.5, LAMP, 0.45)); }
      else { const k = ramp(up, 0.45, 1); glow(180, lerp(196, 92, k), lerp(8, 17, k), now, ramp(up, 0.25, 0.5)); rays(180, lerp(196, 92, k), 27, 60, 0.85 * k, now, 26); }
    },
    seen({ s, now }) {
      const H = 186; land(H, 0.9); glow(200, 96, 16, now); rays(200, 96, 25, 50, 0.85, now, 24); one(200, 178, 8, PAUL, 1); thread(200, 112, 200, 170, 0, ramp(s, 0.2, 1), GOLD, 0.9, 1.8);
      const tw = ramp(s, 1.2, 2.4); for (let n = 0; n < 12; n++) { const m = n - 5.5; one(200 + m * 20 + Math.sign(m) * 10, 186 + Math.abs(m) * 1.2, 5.6, LAMP, lerp(0.15, 1, cl(tw * 2 - Math.abs(m) * 0.16))); }
      const r = ramp(s, 2.6, 5.6) * 420; MANY.forEach(([x, y, t], n) => { if (y < 206) return; const on = cl((r - Math.abs(x - 200)) / 30), gone = n % 11 === 3 ? ramp(s, 6, 7.2) : 0; one(x, y, 3.4, LAMP, lerp(0.12, 0.95, on) * (1 - gone)); ring(x, y, 3.6, PALE, 0.9 * gone, 1); });
    },
    last({ s, now }) {
      const H = 214; land(H, 0.9); const st = ramp(s, 3.6, 5.6), k = ramp(s, 0.4, 1.4), m = ramp(s, 1.6, 3); glow(80, 96, 15, now); rays(80, 96, 24, 44, 0.8, now, 20);
      one(132, 196, 8, '112,208,200', lerp(0.3, 1, k)); thread(88, 108, 128, 188, 6, k, GOLD, 0.95, 1.7); for (let n = 0; n < 9; n++) { const x = 176 + (n % 5) * 20 + (n > 4 ? 10 : 0), y = 206 + (n > 4 ? 20 : 0); one(x, y, 5.5, LAMP, lerp(0.3, 1, m)); thread(94, 104, x, y - 7, -10, m, GOLD, 0.5, 1); }
      // 最后，远远落在后面、小小的一点
      thread(97, 98, 344, 208, -18, st, GOLD, 1, 2.2); haze(346, 214, 60, 0.7 * st, PAUL); one(346, 214, lerp(3.4, 7, st), PAUL, lerp(0.35, 1, st)); ring(346, 214, 13, GOLD, 0.9 * st, 1.5); for (let n = 0; n < 5; n++) { ell(362 + n * 12, 222 + (n % 2) * 4, 2.6, 1.2); fill(`rgba(${PALE},0.5)`); }
    },
    hunt({ s, now }) {
      const H = 216; land(H, 0.6); const k = ease(cl(s / 5.4)); // 他举着火把从左边追，屋里的人往右边逃
      at(196, H + 6, 0, () => { g.beginPath(); g.rect(-56, -86, 112, 86); fill('#1c2744'); ink(CLAY, 1, 1.8); g.beginPath(); g.rect(-62, -95, 124, 10); fill('#4a3428'); ink(CLAY, 1, 1.5); for (let r = 0; r < 8; r++) for (let n = 0; n < 8; n++) seg(-52 + n * 13 + (r % 2) * 6, -10 - r * 9.6, -43 + n * 13 + (r % 2) * 5, -10 - r * 9.6, CLAY, 0.28, 0.8); g.beginPath(); g.rect(-16, -46, 32, 46); fill('#060a16'); ink(CLAY, 1, 1.6); at(16, 0, 0, () => { path([[0, 0], [14, 7], [14, -41], [0, -46]]); g.closePath(); fill('#5e4220'); ink(CLAY, 1, 1.4); }); });
      const x = lerp(16, 118, k); haze(x + 20, 158, 70, 0.8, RED); seg(x + 14, 200, x + 22, 170, CLAY, 1, 2.6); flame(x + 22, 172, 30, 8, now * 5, RED, 1); flame(x + 22, 172, 15, 4, now * 6, '255,200,130', 1); one(x, 206, 11, PAUL); rage(x, 206, 0.9); for (let n = 0; n < 5; n++) { ell(x - 26 - n * 15, H + 14 + (n % 2) * 5, 5, 2.2); fill(`rgba(${PALE},0.6)`); }
      for (let n = 0; n < 7; n++) { const q = cl(k * 1.5 - n * 0.09), px = lerp(204, 268 + n * 25, q), y = 236 + (n % 3) * 10; for (let m = 1; m < 5; m++) { ell(px - m * 8, y + 4, 2.2, 1); fill(`rgba(${LAMP},${0.6 * (1 - m / 5)})`); } one(px, y - Math.abs(Math.sin(now * 6 + n)) * 3, 5.5, LAMP, 0.85 * cl(q * 6)); }
    },
    toil({ s, now }) {
      const H = 206; land(H, 0.95); const k = ease(cl(s / 6.8)), x = lerp(20, 318, k), Y = (q) => H + 28 + Math.sin(q * 0.021) * 10;
      const pts = [], p2 = []; for (let q = -420; q <= 820; q += 10) { pts.push([q, Y(q) - 9]); p2.push([q, Y(q) + 11]); } path(pts); ink(PALE, 0.6, 1.1); path(p2); ink(PALE, 0.6, 1.1);
      // 一路走，一路点起灯；他背着重担，金光一直在旁边
      for (let n = 0; n < 5; n++) { const q = 34 + n * 66, on = cl((x - q) / 24); at(q, Y(q) - 14, 0, () => { g.beginPath(); g.rect(-17, -30, 34, 30); fill('#1c2744'); ink(PALE, 0.9, 1.3); seg(-20, -31, 20, -31, PALE, 1, 2.4); g.beginPath(); g.rect(-5, -17, 10, 17); fill(on > 0.4 ? `rgba(${GOLD},0.95)` : '#060a16'); ink(CLAY, 0.8, 1); }); haze(q, Y(q) - 24, 40, 0.6 * on); one(q + 20, Y(q) - 14, 4.4, LAMP, lerp(0.2, 1, on)); }
      glow(x + 4, Y(x) - 50, 13, now); one(x, Y(x) - 4, 9, PAUL); K.bale(x - 12, Y(x) - 10, 24, 17, 1); thread(x + 4, Y(x) - 38, x, Y(x) - 12, 0, 1, GOLD, 0.9, 2);
    },
    graves({ s, now }) {
      const H = 218; land(H, 0.6); const k = ramp(s, 1.6, 4.6); // 别的坟都不开，当中那一座也就跟着关上了
      for (const x of [-120, 48, 352, 520]) { tomb(x, H + 8, 0.62, 0); } tomb(200, H + 8, 1.05, 1 - k, 1 - k); glow(200, lerp(92, 186, k), lerp(13, 5, k), now, 1 - ramp(k, 0.6, 0.95)); if (k < 0.6) rays(200, lerp(92, 186, k), 22, 38, 0.8 * (1 - k * 1.6), now, 18);
      for (const [x, y] of [[60, 254], [110, 262], [290, 262], [340, 254]]) one(x, y, 5.5, LAMP, lerp(1, 0.35, k));
    },
    hollow({ s, now }) {
      const H = 220; land(H, 0.6); const k = ramp(s, 1.4, 4.4); // 书卷上的字淡掉了，只剩白卷；罐子倒过来，什么也没有
      scroll(126, 120, 170, 116, 1, 0, 1); fade(1 - k, () => scroll(126, 120, 170, 116, 1, 1, 1)); at(302, 108, lerp(0, 2.35, ramp(s, 0.6, 2.4)), () => jar(0, 36, 74, 1)); if (s > 2) for (let n = 0; n < 6; n++) { const t = (now * 0.3 + n / 6) % 1; ell(276 + Math.sin(n * 4) * 9, 150 + t * 60, 1.2, 1.2); fill(`rgba(${PALE},${0.5 * (1 - t)})`); }
      for (let n = 0; n < 3; n++) { const x = 236 + n * 48, y = 256; g.beginPath(); g.moveTo(x - 17, y - 12); g.quadraticCurveTo(x - 12, y + 2, x, y + 2); g.quadraticCurveTo(x + 12, y + 2, x + 17, y - 12); g.closePath(); fill('#2a2433'); ink(CLAY, 1, 1.5); ell(x, y - 12, 17, 4.6); fill('#04070f'); ink(CLAY, 1, 1.3); } for (const [x, y] of [[44, 246], [84, 258], [126, 248], [168, 258]]) one(x, y, 6, LAMP, lerp(0.95, 0.3, k));
    },
    lost({ s, now }) {
      const Y = 150; sky(0.6); hills(Y, L, R, 0.6); soil(Y); const k = ramp(s, 2.6, 6);
      // 地上的人还陷在一片红泥里；地底下睡着的人，那点微光一个个灭了
      g.beginPath(); g.moveTo(-160, Y); g.quadraticCurveTo(-120, 112, -60, 122); for (let x = -40; x <= 440; x += 20) g.lineTo(x, 118 + Math.sin(x * 0.06 + now * 0.7) * 2.4); g.quadraticCurveTo(520, 112, 560, Y); g.closePath(); const mire = () => { fill('rgba(92,34,36,0.92)'); ink(RED, 1, 1.8); };
      const P = [[50, 0], [112, 1], [174, 0], [236, 1], [298, 0], [358, 1], [-30, 0], [430, 1]]; g.save(); P.forEach(([x, o]) => one(x, 113 + o * 3 + Math.sin(now * 0.9 + x) * 1.5, 9, LAMP, 0.8)); g.restore(); g.beginPath(); g.moveTo(-160, Y); g.quadraticCurveTo(-120, 112, -60, 122); for (let x = -40; x <= 440; x += 10) g.lineTo(x, 118 + Math.sin(x * 0.06 + now * 0.7) * 2.4); g.quadraticCurveTo(520, 112, 560, Y); g.closePath(); mire(); for (let n = 0; n < 4; n++) { const q = []; for (let x = -90; x <= 490; x += 10) q.push([x, 125 + n * 6 + Math.sin(x * 0.07 + now * 0.6 + n * 1.3) * 1.6]); path(q); ink(RED, 0.4, 1); }
      [[40, 210], [104, 232], [168, 208], [232, 232], [296, 208], [360, 230], [-60, 220], [460, 220]].forEach(([x, y], n) => { const q = cl(1 - (k * 1.8 - (n % 6) * 0.16)); niche(x, y); haze(x, y, 34, 0.5 * q); light(x, y, 5, FAIR, 0.85 * q); ring(x, y, 5.4, PALE, 0.9 * (1 - q), 1.3); });
    },
    cliff({ s, now }) {
      sky(0.35); const X = 262; g.beginPath(); g.moveTo(L, 192); g.lineTo(X, 186); g.lineTo(X - 8, 212); g.lineTo(X + 5, 236); g.lineTo(X - 14, 262); g.lineTo(X - 6, 420); g.lineTo(L, 420); g.closePath(); fill('#18233f'); ink(PALE, 1, 1.7); for (let n = 0; n < 9; n++) seg(X - 30 - n * 5, 200 + n * 11, X - 12 - (n % 3) * 4, 206 + n * 11, PALE, 0.35, 0.9); for (let n = 0; n < 16; n++) seg(L + n * 42, 205 + (n % 3) * 9, L + 22 + n * 42, 204 + (n % 3) * 9, PALE, 0.25, 0.9);
      g.fillStyle = '#03050c'; g.beginPath(); g.moveTo(X, 186); g.lineTo(R, 186); g.lineTo(R, 420); g.lineTo(X - 6, 420); g.lineTo(X - 14, 262); g.lineTo(X + 5, 236); g.lineTo(X - 8, 212); g.closePath(); g.fill(); { const q = g.createLinearGradient(X, 0, X + 70, 0); q.addColorStop(0, 'rgba(3,5,12,0)'); q.addColorStop(1, 'rgba(3,5,12,0.92)'); g.fillStyle = q; g.fillRect(X, -400, R - X, 600); }
      // 路到这里就没有了；一盏灯，油也快干了
      const k = ease(cl(s / 5)), on = lerp(1, 0.42, ramp(s, 2, 6.6)); for (let n = 0; n < 7; n++) { const x = lerp(-60, 34, k) + n * 25; one(x, 176 + (n % 2) * 3 - Math.abs(Math.sin(now * 3 + n)) * 2 * (1 - k), 6, LAMP, lerp(0.35, 0.9, on)); } lamp(lerp(170, 238, k), 184, 1, now, on); haze(214, 160, 90, 0.5 * on, PAUL);
    },
    wheat({ s, now }) {
      const H = 168; sky(1); hills(H, L, R, 0.7); ground(H, 0.5); const k = ramp(s, 3.2, 7), w = (t) => Math.sin(now * 1.1 + t) * 2.4;
      FIELD.forEach(([x, y, q, t]) => { if (Math.abs(x - 200) < 44 && y > 196) return; const on = cl(k * 1.5 - Math.abs(x - 200) / 420); wheat(x, y + 14, 30 + (y - 170) * 0.22, on > q * 0.9 ? 1 : 0, w(t), 0.75); });
      // 最先熟的那一束，捆好了站在最前面
      const u = ramp(s, 0.4, 2.2); haze(200, 178, lerp(40, 150, u), 0.8 * u); for (let n = -5; n <= 5; n++) wheat(200 + n * 3.4, 262, 122 - Math.abs(n) * 5, 1, n * 6.4 + w(0) * 0.5, u); fade(u, () => { ell(200, 226, 19, 5); fill('#5b4334'); ink(GOLD, 1, 2); seg(208, 228, 218, 242, GOLD, 1, 2); });
    },
    adam({ s, now }) {
      const H = 224; land(H, 0.8); const a = ramp(s, 0.4, 3), b = ramp(s, 3.4, 6.8), P = (o) => [[o - 58, 210], [o - 30, 240], [o, 214], [o + 30, 240], [o + 58, 210]];
      // 左：从一个泥土色的人传下来，一个个灭了；右：从金光传下来，一个个活过来
      one(100, 84, 13, '196,140,100', 0.95); ring(100, 84, 19, CLAY, 0.7, 1.2); P(100).forEach(([x, y], n) => { const q = cl(a * 1.7 - n * 0.14); thread(100, 98, x, y - 9, 0, cl(a * 2), '150,130,124', 0.9, 1.6); sleeper(x, y, 7.5, 1 - q); });
      glow(300, 84, 14, now); rays(300, 84, 23, 42, 0.8, now, 20); P(300).forEach(([x, y], n) => { const q = cl(b * 1.7 - n * 0.14); thread(300, 98, x, y - 9, 0, cl(b * 2), GOLD, 0.95, 1.9); sleeper(x, y, 7.5, q); });
    },
    rank({ s, now }) {
      const Y = 206; sky(0.9); hills(Y, L, R, 0.7); soil(Y); const k = ramp(s, 0.4, 2.4), y0 = lerp(236, 64, k); glow(200, y0, lerp(7, 16, k), now, 1); rays(200, y0, 26, 50, 0.85 * k, now, 22);
      for (let n = 0; n < 7; n++) seg(200, 206 - n * 18, 200, 197 - n * 18, GOLD, 0.6 * k, 1.4);
      // 先是他，隔一段，才是那些属于他的人，从土里一起上来
      const q = ramp(s, 3.6, 6.4); for (let n = 0; n < 12; n++) { const m = n - 5.5, x = 200 + m * 31 + Math.sign(m) * 14, kk = cl(q * 1.3 - Math.abs(m) * 0.05); sleeper(x, lerp(238 + (n % 2) * 14, 152 + Math.abs(m) * 6 + (n % 2) * 12, kk), 6.5, kk); if (kk > 0.05) thread(x, 206, x, lerp(206, 162 + Math.abs(m) * 6, kk), 0, 1, GOLD, 0.35, 1); }
      for (const x of [-60, -130, 460, 530]) sleeper(x, 240, 6, q);
    },
    crowns({ s, now }) {
      const H = 224; land(H, 0.8); const k = ramp(s, 0.6, 3), u = ramp(s, 3.4, 6.2); // 地上的王权一个个倒下；他把国，一条金头带，往上交
      [[56, 40], [122, 60], [290, 56], [352, 38]].forEach(([x, h], n) => { const q = cl(k * 1.6 - n * 0.2), e = x < 200 ? -1 : 1; at(x, H + 8, 0, () => { g.save(); at(0, 0, e * 1.2 * q, () => stone(0, 0, 26, h, PALE, 0.95)); g.restore(); }); crown(lerp(x, x + e * 34, q), lerp(H + 6 - h, H + 24, q), 0.9, e * 2.4 * q, lerp(1, 0.55, q)); });
      // 上帝那边只有一片没有轮廓的光；冠不戴上去，由下面的金光托着升进光里，停在两者之间
      haze(200, 6, 250, 0.75, FAIR); haze(200, 0, 130, 0.7, FAIR); glow(200, 190, 14, now); rays(200, 190, 22, 36, 0.7, now, 18); const y = lerp(162, 104, u), w = 29, h = 7, b = 10;
      // 托着冠的是一缕缕往上升的金光，不连成线，免得和冠连成一个瓶子
      for (let n = 0; n < 15; n++) { const t = (now * 0.3 + n * 0.381) % 1, x = 200 + ((n * 7) % 15 - 7) * 3.4, a = 172, b1 = y + h + 12, q = lerp(a, b1, t); if (a - b1 > 8) seg(x, q, x, q - 7, GOLD, 0.95 * Math.sin(Math.PI * t) * ramp(s, 3.4, 4.4), 1.6); }
      haze(200, y + 4, 60, 0.35 + 0.5 * u, FAIR); g.beginPath(); g.ellipse(200, y, w, b, 0, Math.PI, TAU, false); g.lineTo(200 + w, y + h); g.ellipse(200, y + h, w, b, 0, 0, -Math.PI, true); g.closePath(); fill('#7a5520'); ink(GOLD, 1, 1.3); // 后半圈的里面；中间是空的，看得穿
      g.beginPath(); g.moveTo(200 - w, y); g.ellipse(200, y, w, b, 0, Math.PI, 0, true); g.lineTo(200 + w, y + h); g.ellipse(200, y + h, w, b, 0, 0, Math.PI, false); g.closePath(); { const q = g.createLinearGradient(0, y, 0, y + h + b); q.addColorStop(0, u > 0 ? `rgba(${FAIR},1)` : `rgba(${GOLD},1)`); q.addColorStop(1, '#a8782c'); g.fillStyle = q; g.fill(); } ink(GOLD, 1, 1.4);
    },
    foes({ s, now }) {
      const H = 210; land(H, 0.6); glow(200, 70, 16, now); rays(200, 70, 25, 52, 0.85, now, 24); stone(200, H + 10, 150, 26, CLAY, 0.95); stone(200, H - 16, 112, 22, CLAY, 0.95); thread(200, 88, 200, H - 40, 0, 1, GOLD, 0.8, 2);
      const k = ramp(s, 0.4, 2.8), d = ramp(s, 3.2, 6.6); [[56, 0.5, -0.2], [96, 1, 0.25], [306, 0.8, -0.3], [348, 0.6, 0.2]].forEach(([x, z, r], n) => { const q = cl(k * 1.6 - n * 0.15); sword(x, lerp(196, 252, q), 0.95, lerp(r, (n % 2 ? 1 : -1) * 1.45, q), lerp(1, 0.7, q)); });
      // 最后剩下那一团黑，也在脚下裂开、散掉
      const x = 200, y = H + 36; for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, o = d * (34 + (n * 13) % 22), r = 24 * (1 - d * 0.75); ell(x + Math.cos(a) * (22 + o * 1.6), y + Math.sin(a) * (7 + o * 0.35), r * 1.35, r * 0.62); fill(`rgba(2,3,8,${1 - d * 0.55})`); ink(RED, 0.75 * (1 - d * 0.7), 1.3); } if (d < 0.95) { ell(x, y, 50 * (1 - d), 15 * (1 - d)); fill('rgba(2,3,8,1)'); } for (const e of [-1, 0, 1]) thread(200 + e * 8, H - 38, x + e * 52, y - 4, 0, ramp(s, 3, 3.8), GOLD, 1, 2);
    },
    whole({ s, now }) {
      const H = 196, k = ramp(s, 0.6, 5.6), r = k * 660; sky(1); haze(200, 60, 80 + 420 * k, 0.75 * k); hills(H, L, R, 1); ground(H); const on = (x) => cl((r - Math.abs(x - 200)) / 60);
      glow(200, 60, lerp(9, 17, k), now); rays(200, 60, 26, 58, 0.85 * k, now, 26);
      // 山、树、城、河、牛羊、人，都照成金色
      const gild = (x, f) => { f(); haze(x, 206, 62, 0.75 * on(x)); }; gild(40, () => palm(40, H + 16, 74, 0.95)); gild(356, () => palm(356, H + 14, 66, 0.95)); gild(100, () => at(104, H + 10, 0, () => { for (const [x, w, h] of [[-20, 26, 28], [6, 28, 40], [30, 22, 24]]) { g.beginPath(); g.rect(x - w / 2, -h, w, h); fill('#1c2744'); ink(on(104) > 0.5 ? GOLD : PALE, 1, 1.3); g.beginPath(); g.rect(x - 4, -h * 0.45, 8, h * 0.45); fill(`rgba(${GOLD},${0.15 + 0.8 * on(104)})`); } })); gild(290, () => { for (let n = 0; n < 9; n++) wheat(262 + n * 7, H + 26, 38 + (n % 3) * 5, on(290), Math.sin(now + n) * 1.6); });
      g.beginPath(); g.moveTo(190, H); g.bezierCurveTo(230, 222, 150, 236, 176, 320); g.lineTo(256, 320); g.bezierCurveTo(200, 240, 262, 224, 208, H); g.closePath(); fill(k > 0.5 ? '#6f5a34' : '#1d3560'); ink(k > 0.5 ? GOLD : LAMP, 0.9, 1.4); for (const [x, y, t] of [[30, 250, 1], [70, 262, 2], [118, 248, 3], [150, 262, 4], [270, 254, 5], [310, 262, 6], [350, 250, 7], [-40, 246, 1], [-110, 256, 3], [450, 246, 2], [520, 256, 4]]) one(x, y, 6, on(x) > 0.5 ? '255,220,150' : LAMP, lerp(0.5, 1, on(x)));
    },
    bath({ s, now }) {
      const W = 190; sky(0.7); hills(W - 6, L, R, 0.6); ground(W - 4); const k = ramp(s, 0.6, 3), d = ramp(s, 2.8, 5);
      g.beginPath(); g.moveTo(30, W); g.quadraticCurveTo(70, 254, 150, 256); g.quadraticCurveTo(230, 254, 268, W); g.closePath(); fill('#142a50'); ink(LAMP, 0.95, 1.7); for (let n = 0; n < 6; n++) { const pts = [], w = 108 - n * 13; for (let x = -w; x <= w; x += 6) pts.push([150 + x, W + 6 + n * 10 + Math.sin(x * 0.08 + now * 1.4 + n) * 1.5]); path(pts); ink(LAMP, 0.5, 1); }
      one(150, lerp(150, 222, k), 9, LAMP); for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; ell(150, W + 8, 14 + t * 70, 3 + t * 9); ink(LAMP, 0.8 * (1 - t) * k, 1.2); }
      niche(338, W + 44, 1.35); ring(338, W + 44, 9, PALE, 0.95, 1.7); for (let n = 0; n < 14; n++) { const t = n / 14; if (t < d) { const x = lerp(162, 328, t), y = lerp(222, W + 44, t); ell(x, y, 1.9, 1.9); fill(`rgba(${FAIR},0.95)`); } }
    },
    beast({ s, now }) {
      const H = 222; land(H, 0.45); const k = ramp(s, 0.2, 3); beastly(lerp(-10, 92, k), H + 18, 1.25, 1, now * 3); beastly(lerp(410, 308, k), H + 18, 1.25, -1, now * 3 + 2); haze(200, 170, 80, 0.7, PAUL); one(200, 182, 12, PAUL); seg(178, 214, 214, 150, CLAY, 1, 3); // 手里只有一根杖
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1; g.beginPath(); g.arc(200 + e * 26, 170, 8 + t * 22, e > 0 ? -0.7 : Math.PI - 0.7, e > 0 ? 0.7 : Math.PI + 0.7); ink(RED, 0.8 * (1 - t) * k, 1.6); }
    },
    feast({ s, now }) {
      const H = 200, d = ramp(s, 2.6, 6.6); sky(0.7); hills(H - 18, L, R, 0.7); ground(H - 16); for (const x of [36, 98, 302, 364]) tomb(x, H - 14, 0.3, 0); haze(200, H - 18, 180, 0.5 * d, '226,140,96');
      g.beginPath(); g.rect(44, 214, 312, 12); fill('#4a3428'); ink(CLAY, 1, 1.8); for (const x of [62, 338]) { g.beginPath(); g.rect(x - 6, 226, 12, 40); fill('#3a2a26'); ink(CLAY, 1, 1.4); } jar(86, 213, 50, 1); jar(318, 213, 42, 1); for (const [x, y] of [[132, 214], [150, 214], [141, 206], [262, 214], [280, 214]]) loaf(x, y, 1.15); for (const x of [178, 222]) at(x, 213, Math.sin(now * 2 + x) * 0.08, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 11, -13); g.quadraticCurveTo(e * 21, -17, e * 17, -9); g.quadraticCurveTo(e * 14, -6, e * 9, -7); ink(BRONZE, 1, 1.5); } g.beginPath(); g.moveTo(-13, -15); g.quadraticCurveTo(-10, -3, -5, -2); g.lineTo(-6, 0); g.lineTo(6, 0); g.lineTo(5, -2); g.quadraticCurveTo(10, -3, 13, -15); g.closePath(); fill('#5c4230'); ink(BRONZE, 1, 1.4); ell(0, -15, 13, 3); fill('#7a2f3c'); ink(BRONZE, 1, 1.1); });
      [[70, 252], [112, 262], [156, 252], [244, 252], [288, 262], [330, 252]].forEach(([x, y], n) => one(x + Math.sin(now * 3 + n) * 3, y - Math.abs(Math.sin(now * 3.4 + n)) * 6, 6.5, LAMP, 0.95)); lamp(210, 150, 1, now, lerp(1, 0.25, d)); seg(206, 60, 206, 136, PALE, 0.6, 1); // 灯油一点点烧完
    },
    bad({ s, now }) {
      const H = 218; land(H, 0.7); const k = ramp(s, 0.8, 3), w = ramp(s, 4.4, 6.4), c = (t) => [lerp(206, 226, t), lerp(222, 104, t), lerp(255, 80, t)].map(Math.round).join(','); const t = k * (1 - w), x = lerp(150, 300, w), y = lerp(180, 150, w);
      [[98, 156], [148, 128], [198, 158], [110, 206], [190, 208]].forEach(([a, b], n) => { one(a, b, 8, RED, 0.95); if (t > 0.02) thread(a, b, x, y, 12, t, RED, 0.85, 1.6); }); // 好的那一点混在红的里面，也慢慢红了；醒过来，走开，又清了
      haze(x, y, 70, 0.7 * w); for (let n = 1; n < 7; n++) { ell(lerp(x, 150, n / 7), lerp(y, 180, n / 7), 2, 2); fill(`rgba(${LAMP},${0.7 * w * (1 - n / 8)})`); } one(x, y, 10, t > 0.02 ? c(t * 0.85) : LAMP); ring(x, y, 17, GOLD, 0.9 * w, 1.5); wide(0.4);
    },
    ask({ s, now }) {
      const Y = 196; sky(0.7); hills(Y, L, R, 0.6); soil(Y); const k = ramp(s, 0.6, 3.6); // 地底下只剩一圈；地面上，空空的一圈虚线，不知道会是什么样子
      for (let n = 0; n < 3; n++) { const x = 100 + n * 100; niche(x, 234); ring(x, 233, 7.5, PALE, 0.95, 1.6); const r = [26, 34, 24][n]; for (let m = 0; m < 22; m++) { if (m / 22 > k) break; const a = (m / 22) * TAU + now * 0.12 * (n % 2 ? 1 : -1), q = n === 1 ? r : r * (1 + 0.24 * Math.sin(a * (n ? 5 : 3))); seg(x + Math.cos(a) * q, 128 + Math.sin(a) * q, x + Math.cos(a + 0.15) * q, 128 + Math.sin(a + 0.15) * q, FAIR, 0.95, 1.7); } for (let m = 0; m < 5; m++) seg(x, 214 - m * 11, x, 208 - m * 11, PALE, 0.6 * k, 1.2); }
      for (const [x, y] of [[36, 184], [150, 186], [250, 186], [364, 184]]) { one(x, y, 6.5, LAMP); shout(x, y, 0.5, 26, LAMP); }
    },
    seed({ s, now, p }) {
      const Y = 184, f = p.grow, w = p.sow; sky(1); hills(Y, L, R, 0.6); soil(Y); const X = [64, 154, 246, 338], C = ['238,196,104', '150,84,92', '206,170,130', '170,212,140'];
      X.forEach((x, n) => { const y = lerp(70, 226, ease(cl(w * 1.5 - n * 0.14))); g.beginPath(); g.moveTo(x - 22, Y); g.quadraticCurveTo(x, Y + 15, x + 22, Y); ink(CLAY, 0.9, 1.4); const open = f * 6; for (const e of [-1, 1]) at(x + e * open * 0.5, y, e * f * 0.5, () => { g.scale(1.9, 1.9); n === 0 ? ell(0, 0, 4.4, 8.6) : n === 1 ? ell(0, 0, 5.4, 5.4) : n === 2 ? ell(0, 0, 7, 4.6) : ell(0, 0, 6, 3.4, 0.6); fill(`rgba(${C[n]},${lerp(1, 0.4, f)})`); ink(FAIR, lerp(0.9, 0.4, f), 1); }); if (n === 0 && f < 0.5) seg(x, y - 11, x, y + 11, '91,67,52', 1, 1.6); });
      if (f < 0.02) return; const k = ramp(f, 0.1, 1), sw = Math.sin(now) * 1.6;
      X.forEach((x) => { for (const [dx, dy] of [[-12, 26], [0, 32], [13, 24]]) thread(x, 228, x + dx, 228 + dy * k, 10, 1, CLAY, 0.8 * k, 1.1); seg(x, 226, x, lerp(226, Y, cl(k * 3)), GREEN, 1, 2); });
      const G = cl(k * 1.4 - 0.3); fade(G > 0 ? 1 : 0, () => { for (const d of [-9, 0, 9]) wheat(X[0] + d, Y, (92 - Math.abs(d)) * G + 1, 1, d * 0.7 + sw);
        at(X[1], Y, 0, () => { g.scale(1, G || 0.01); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-14, -30, 14, -54, -2, -88); ink(CLAY, 1, 3.6); for (const [a, b, e] of [[-6, -84, -1], [8, -58, 1], [-8, -36, -1], [6, -92, 1]]) { path([[a, b], [a + e * 20, b - 12], [a + e * 32, b + 2], [a + e * 22, b + 15], [a + e * 6, b + 11]]); g.closePath(); fill('#33573f'); ink(GREEN, 1, 1.1); } for (const [a, b] of [[14, -42], [-20, -66]]) for (let m = 0; m < 10; m++) { const r = Math.floor((Math.sqrt(8 * m + 1) - 1) / 2), q = m - (r * (r + 1)) / 2; ell(a + (q - r / 2) * 6.4, b + 22 - r * 5.4, 3.7, 3.7); fill('#7d4a78'); ink('226,160,190', 0.9, 0.8); } });
        at(X[2], Y, 0, () => { g.scale(1, G || 0.01); path([[0, 0], [2, -40], [-2, -56]]); ink(CLAY, 1, 5); for (const [a, b, r] of [[-18, -72, 21], [16, -76, 23], [-2, -94, 21]]) { ell(a, b, r, r * 0.8); fill('#20352f'); for (let m = 0; m < 11; m++) { const t = m * 2.4, q = r * Math.sqrt((m + 0.5) / 11); ell(a + Math.cos(t) * q, b + Math.sin(t) * q * 0.8, 5, 2.2, t); fill('#46705a'); ink('186,214,196', 0.9, 0.7); } } });
        at(X[3], Y, 0, () => { g.scale(1, G || 0.01); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(5, -30, -3, -58); ink(GREEN, 1, 2); for (const [a, b, e] of [[1, -16, -1], [3, -28, 1], [2, -40, -1], [-1, -52, 1]]) for (let m = 1; m < 5; m++) { ell(a + e * m * 6, b - m * 3.4, 4.2, 2.4, e * -0.4); fill('#33573f'); ink(GREEN, 1, 0.8); } for (const [a, b] of [[-14, -8], [16, -20]]) { ell(a, b + 8, 3, 7, 0.3); fill('#6f9a5c'); ink(FAIR, 0.9, 0.8); } }); });
    },
    flesh({ s, now }) {
      const H = 208, k = (n) => ramp(s, 0.2 + n * 1.2, 1.6 + n * 1.2); land(H, 1);
      fade(0.15 + 0.85 * k(0), () => { one(52, 190, 11, LAMP); haze(52, 190, 50, 0.4); for (let n = 0; n < 5; n++) { ell(8 + n * 11, H + 12 + (n % 2) * 7, 4.4, 2.2); fill(`rgba(${LAMP},0.8)`); } });
      fade(0.15 + 0.85 * k(1), () => at(152, H + 16, 0, () => { g.scale(0.95, 0.95); for (const x of [-26, -16, 20, 30]) seg(x, -26, x, 0, BRONZE, 1, 3.4); path([[-36, -52], [18, -54], [28, -66], [42, -66], [52, -52], [46, -43], [36, -44], [32, -26], [-34, -24]]); g.closePath(); fill('#4a3428'); ink(BRONZE, 1, 1.8); for (const e of [0, 9]) { g.beginPath(); g.moveTo(30 + e, -66); g.quadraticCurveTo(20 + e * 2.6, -78, 30 + e * 1.8, -86); ink(BRONZE, 1, 2.2); } g.beginPath(); g.moveTo(-36, -50); g.quadraticCurveTo(-48, -34, -42 + Math.sin(now * 2) * 3, -14); ink(BRONZE, 1, 1.7); }));
      fade(0.15 + 0.85 * k(2), () => at(246, 88 + Math.sin(now * 1.2) * 5, -0.08, () => { const f = Math.sin(now * 5) * 13; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(-4, 0); g.quadraticCurveTo(-14 - e * 6, -28 - f * 0.6, -34 + e * 14, -44 - f); g.quadraticCurveTo(6 + e * 6, -28, 14, -2); g.closePath(); fill(e < 0 ? '#22345c' : '#33446f'); ink(LAMP, 1, 1.4); } g.beginPath(); g.moveTo(-42, 4); g.quadraticCurveTo(-8, -10, 22, -6); g.quadraticCurveTo(32, -12, 38, -5); g.lineTo(48, -2); g.lineTo(37, 1); g.quadraticCurveTo(14, 13, -14, 8); g.lineTo(-44, 14); g.closePath(); fill('#33446f'); ink(LAMP, 1, 1.5); }));
      const W = H + 14; g.beginPath(); g.moveTo(276, W); g.quadraticCurveTo(290, 282, 340, 284); g.lineTo(R, 284); g.lineTo(R, W); g.closePath(); fill('#142a50'); ink(LAMP, 0.8, 1.4); for (let n = 0; n < 4; n++) { const pts = []; for (let x = 288 + n * 9; x <= R; x += 7) pts.push([x, W + 5 + n * 12 + Math.sin(x * 0.07 + now * 1.4 + n) * 1.8]); path(pts); ink(LAMP, 0.45, 1); }
      fade(0.15 + 0.85 * k(3), () => at(340 + Math.sin(now * 0.9) * 7, W + 24, 0, () => { g.beginPath(); g.moveTo(-30, 0); g.quadraticCurveTo(-6, -17, 22, -2); g.lineTo(38, -12); g.quadraticCurveTo(33, 0, 38, 12); g.lineTo(22, 2); g.quadraticCurveTo(-6, 17, -30, 0); g.closePath(); fill('#2b5a62'); ink('112,208,200', 1, 1.6); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-8 + n * 8, 0, 6, -1, 1); ink('112,208,200', 0.8, 1); } ell(-21, -2, 1.5, 1.5); fill(`rgba(${FAIR},1)`); }));
    },
    sky({ s, now }) {
      const H = 232; sky(1); hills(H - 2, L, R, 0.8); ground(H); const k = (n) => ramp(s, 0.2 + n * 1.4, 1.8 + n * 1.4); haze(84, 96, 130, 0.95 * k(0), '255,196,96'); light(84, 96, 27, GOLD, k(0)); rays(84, 96, 38, 66, 0.95 * k(0), now, 30); fade(k(1), () => moon(222, 100, 1));
      [[300, 60, 6], [348, 96, 3.4], [318, 134, 4.6], [372, 48, 2.4], [280, 160, 2.8], [366, 158, 5.2], [470, 80, 5], [540, 130, 3], [620, 60, 4]].forEach(([x, y, r], n) => { const q = k(2) * (0.8 + 0.2 * Math.sin(now * 2 + n * 1.7)); haze(x, y, r * 8, 0.5 * q, LAMP); seg(x - r * 3, y, x + r * 3, y, LAMP, q, 1); seg(x, y - r * 3, x, y + r * 3, LAMP, q, 1); light(x, y, r * 0.75, n % 3 === 1 ? '255,214,160' : LAMP, q); }); for (const [x, y] of [[70, 252], [130, 262], [200, 254], [268, 262], [334, 252]]) one(x, y, 4.6, LAMP, 0.6);
    },
    raise({ s, now, p, B }) {
      const Y = 196, b = p.big; sky(0.9); hills(Y, L, R, 0.6); soil(Y); const X = [78, 200, 322]; // 土里：裂的、灰的、弱的；上来：完整的、亮的、有力的
      X.forEach((x, n) => { const k = B.p.big ? 1 : ramp(s, 0.8 + n * 1.3, 3 + n * 1.3), a = n === 1 ? 1 : 1 - b * 0.55, y = lerp(232, n === 1 ? lerp(118, 100, b) : 126, k); niche(x, 236); at(x, 235, 0, () => { ring(0, 0, 7.5, '150,140,140', 0.9, 1.5); path([[-6, -5], [-1, 0], [-4, 3], [3, 7]]); ink('150,140,140', 0.9, 1.2); }); for (let m = 0; m < 8; m++) { const q = lerp(226, y + 18, m / 8); if (q > y + 14) seg(x, q, x, q - 6, GOLD, 0.6 * k * a, 1.5); } fade(a, () => { haze(x, y, lerp(20, n === 1 ? 90 + 90 * b : 80, k), 0.8 * k); light(x, y, lerp(4, n === 1 ? 14 + 7 * b : 13, k), n === 1 && b > 0.5 ? GOLD : FAIR, k); rays(x, y, 22 + (n === 1 ? 10 * b : 0), 40 + (n === 1 ? 34 * b : 0), 0.85 * k, now, n === 1 ? 24 : 16); }); });
      if (b > 0.05) for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; g.beginPath(); g.arc(200, 100, 40 + t * 70, Math.PI * 1.15, Math.PI * 1.85); ink(FAIR, 0.7 * b * Math.sin(Math.PI * t), 1.4); }
    },
    dust({ s, now }) {
      const H = 220; land(H, 0.9); const k = ramp(s, 0.4, 3.2), b = ramp(s, 2.6, 3.8), m = ramp(s, 4, 7); // 左：地上的尘土聚成一个人，得了一口气，活了；右：金光把生命分给别人
      for (const [a, q, c] of GRIT) { const x0 = 12 + a * 176, y0 = H + 4 + q * 40, t = a * TAU * 3, r = 3 + c * 11; ell(lerp(x0, 100 + Math.cos(t) * r, k), lerp(y0, 172 + Math.sin(t) * r, k) - Math.sin(Math.PI * k) * 20 * c, 1.7, 1.5); fill(`rgba(206,150,106,${0.95 - 0.4 * b})`); } haze(100, 172, 60, 0.6 * b, '206,150,106'); one(100, 172, 12, '214,158,112', b); for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); g.moveTo(78 + n * 14, 70 + t * 74); g.quadraticCurveTo(84 + n * 14, 80 + t * 74, 78 + n * 14, 92 + t * 74); ink(FAIR, 0.9 * Math.sin(Math.PI * t) * ramp(s, 1.8, 2.8), 1.7); }
      glow(296, 116, 15, now); rays(296, 116, 24, 42, 0.8, now, 20); [[236, 214], [262, 240], [296, 222], [330, 240], [358, 214]].forEach(([x, y], n) => { const q = cl(m * 1.6 - n * 0.14); thread(296, 130, x, y - 8, 0, cl(m * 2), GOLD, 0.95, 1.8); sleeper(x, y, 7, q); if (q > 0.6) light(x, y, 3, GOLD, q); });
    },
    image({ s, now }) {
      const H = 214; land(H, 1); haze(200, 20, 230, 0.7 * ramp(s, 1, 5)); glow(200, 34, 14, now); rays(200, 34, 22, 44, 0.8, now, 22); const X = [48, 124, 200, 276, 352];
      X.forEach((x, n) => { const q = ramp(s, 1.4 + n * 0.7, 3.4 + n * 0.7), y = 196 + (n % 2) * 14; thread(200, 50, x, y - 24, (x - 200) * -0.08, cl(q * 1.6), GOLD, 0.8, 1.6); for (let m = 0; m < 7; m++) { const a = m * 0.9 + n * 1.3 + ((m * n) % 3) * 0.16, r = 10 + ((m * 5 + n) % 4) * 2, z = 6 + ((m * 7 + n * 3) % 5) * 1.5; at(x + Math.cos(a) * (r + q * 14), y + Math.sin(a) * (r + q * 5) + q * q * 36, a + q, () => { path([[-z, -z * 0.3], [-z * 0.2, -z * 0.8], [z * 0.9, -z * 0.4], [z * 0.7, z * 0.6], [-z * 0.5, z * 0.7]]); g.closePath(); fill(`rgba(110,78,60,${0.95 * (1 - q)})`); ink(CLAY, 0.85 * (1 - q), 1); }); } haze(x, y, 44, 0.7 * q); one(x, y, lerp(6.5, 10, q), q > 0.5 ? '255,220,150' : '196,140,100'); rays(x, y, 15, 24, 0.8 * ramp(q, 0.6, 1), now, 12); }); // 身上裹着的土一块块掉下来
    },
    change({ s, now }) {
      const Y = 188; sky(0.8); const sweep = lerp(-60, 460, ramp(s, 1.8, 5.6)); dawn(0.6 * ramp(s, 3, 6.6)); hills(Y, L, R, 0.7); soil(Y); const on = (x) => cl((sweep - x) / 26);
      [[42, 0], [92, 1], [142, 0], [192, 0], [242, 1], [292, 0], [342, 1], [384, 0], [-40, 1], [-110, 0], [470, 0], [540, 1]].forEach(([x, up], n) => { const q = on(x); if (up) { one(x, lerp(174, 160, q), lerp(6, 9.5, q), q > 0.5 ? '255,220,150' : LAMP, lerp(0.6, 1, q)); } else { niche(x, 228, 0.82); ring(x, 226, 7, PALE, 0.9 * (1 - q), 1.5); one(x, lerp(226, 160, q), lerp(0.1, 9.5, q), '255,220,150', q); } haze(x, 160, 44, 0.6 * q); }); // 有的还站着，有的睡在土里；光一扫过来，都变了
      if (sweep < 455) { g.fillStyle = `rgba(${FAIR},0.16)`; g.fillRect(sweep - 13, 0, 26, 262); }
    },
    horn({ s, now }) {
      const Y = 206; sky(0.9); const k = ramp(s, 0.2, 1.2), u = ramp(s, 2, 5.6); haze(60, 40, 210, 0.7 * k); dawn(0.5 * u); hills(Y, L, R, 0.7); soil(Y);
      // 弯弯的羊角号
      at(58, 78, 0, () => { g.scale(1.3, 1.3); g.beginPath(); g.moveTo(-30, 34); g.bezierCurveTo(-4, 40, 18, 22, 26, -8); g.lineTo(56, -18); g.bezierCurveTo(52, 26, 12, 58, -32, 41); g.closePath(); fill('#6d4f1e'); ink(GOLD, 1, 1.9); at(41, -13, -0.32, () => { ell(0, 0, 16, 5.4); fill('#1a1016'); ink(FAIR, 1, 1.5); }); for (const [a, b, c, d] of [[-10, 36, -8, 45], [8, 27, 14, 38], [20, 10, 34, 22]]) seg(a, b, c, d, FAIR, 0.9, 1.3); });
      for (let n = 0; n < 6; n++) { const t = (now * 0.3 + n / 6) % 1; g.beginPath(); g.arc(112, 58, 14 + t * 320, -0.55, 1.35); ink(GOLD, 0.95 * (1 - t) * k, 2.2); }
      [[120, 0], [176, 1], [232, 2], [288, 3], [344, 4], [60, 1], [-50, 2], [440, 5], [510, 6]].forEach(([x, m]) => { const q = cl(u * 1.8 - m * 0.13); path([[x - 22, Y + 8], [x - 22, Y + 34], [x + 22, Y + 34], [x + 22, Y + 8]]); g.closePath(); fill('#0b1022'); ink(CLAY, 0.9, 1.3); at(x - 22, Y + 6, -1.1 * q, () => { g.beginPath(); g.rect(0, -4, 46, 7); fill('#2b3a62'); ink(PALE, 1, 1.3); }); sleeper(x + 2, lerp(Y + 22, 158 + (m % 3) * 12, q), 7.5, q, FAIR); });
    },
    robe({ s, now }) {
      const H = 236; land(H, 0.8); const a = 1 - ramp(s, 1.2, 3), k = ramp(s, 2.6, 5.4), drop = lerp(-60, 0, k); haze(200, 150, 150, 0.8 * k);
// 一整幅长布，从肩上斜披到地。旧的破了洞、烂了边，落下去；新的披上来
      const T = (tear) => { g.beginPath(); g.moveTo(-34, -58); g.quadraticCurveTo(-6, -76, 26, -62); g.quadraticCurveTo(42, -30, 46, 14); g.lineTo(58, 92); if (tear) for (let n = 0; n < 10; n++) g.lineTo(50 - n * 11.4, 92 - (n % 2 ? 0 : 15) - (n * 7) % 10); else { g.quadraticCurveTo(30, 101, 6, 93); g.quadraticCurveTo(-26, 102, -58, 92); } g.lineTo(-58, 92); g.quadraticCurveTo(-52, 10, -34, -58); g.closePath(); };
      const folds = (c, al) => { for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(-32 + n * 7, -62); g.quadraticCurveTo(-44 + n * 12, 10, -54 + n * 13.4, 94); ink(c, al, 1.1); } for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-44 - n * 2, -20 + n * 13); g.quadraticCurveTo(6, 2 + n * 12, 40, -52 + n * 10); ink(c, al * 1.3, 1.3); } };
      fade(a, () => at(200, 146 + (1 - a) * 50, (1 - a) * 0.3, () => { T(1); fill('#34343f'); ink('150,146,150', 1, 1.8); g.save(); T(1); g.clip(); folds('150,146,150', 0.35); g.restore(); for (const [x, y, r] of [[-22, 30, 10], [22, 46, 12], [2, -30, 7], [34, 6, 6]]) { ell(x, y, r, r * 0.7, 0.4); fill('#10172c'); ink('150,146,150', 0.95, 1.2); } }));
      fade(k, () => at(200, 146 + drop, 0, () => { T(0); fill('#6d5a34'); g.save(); T(0); g.clip(); folds(FAIR, 0.5); for (const d of [7, 15]) { g.beginPath(); g.moveTo(-60, 92 - d); g.quadraticCurveTo(-26, 102 - d, 6, 93 - d); g.quadraticCurveTo(30, 101 - d, 60, 92 - d); ink(GOLD, 1, d === 7 ? 3.4 : 1.2); } g.restore(); T(0); ink(FAIR, 1, 2); g.beginPath(); g.moveTo(-34, -58); g.quadraticCurveTo(10, -30, 48, 26); g.lineTo(52, 62); g.quadraticCurveTo(-6, 14, -43, -14); g.closePath(); fill('#8a7340'); ink(GOLD, 1, 1.6); }));
      for (const x of [122, 278]) seg(x, 80, x, H + 4, CLAY, 1, 3); seg(114, 80, 286, 80, CLAY, 1, 3.4); one(322, 196, lerp(8, 14, k), k > 0.5 ? '255,226,158' : LAMP); haze(322, 196, 90, 0.7 * k); wide(0.45); // 衣服搭在横杆上，光在旁边，免得像个人
    },
    swallow({ s, now }) {
      const H = 262; sky(0.7); const k = ramp(s, 0.4, 5.8), r = lerp(92, 2.5, k); haze(200, 150, lerp(120, 330, k), 0.9 * k); // 金光从四面涌上来，把那团黑一口口吞掉
      for (let n = 0; n < 7; n++) { const y = lerp(320, 92 + n * 24, k), pts = []; for (let x = L; x <= R; x += 8) { const d = Math.abs(x - 200), dip = d < r * 1.5 ? (1 - d / (r * 1.5)) * 26 * (1 - k * 0.4) : 0; pts.push([x, y + Math.sin(x * 0.035 + now * 1.5 + n) * 7 + dip]); } path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(`rgba(${120 + n * 9},${88 + n * 8},${40 + n * 5},0.5)`); path(pts); ink(n % 2 ? GOLD : FAIR, 0.85, 1.6); }
      g.beginPath(); for (let m = 0; m <= 60; m++) { const a = (m / 60) * TAU, q = r * (1 + 0.1 * Math.sin(a * 5 + now * 1.4) + 0.06 * Math.sin(a * 9 - now)); g.lineTo(200 + Math.cos(a) * q, 134 + Math.sin(a) * q * 0.86); } g.closePath(); fill('#020308'); ink(RED, 0.8 * (1 - k * 0.6), 1.8); for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU + 0.2, q = (now * 0.5 + n * 0.21) % 1; ell(200 + Math.cos(a) * lerp(r + 70, r, q), 134 + Math.sin(a) * lerp(r + 60, r * 0.86, q), 2.4, 2.4); fill(`rgba(${FAIR},${0.9 * Math.sin(Math.PI * q) * k})`); }
    },
    sting({ s, now }) {
      const H = 218; land(H, 0.7); const k = ramp(s, 2, 3.2), f = ramp(s, 3, 4.6); // 一只蝎子，尾巴尖上的刺断了，掉在地上
      haze(292, 84, 110, 0.8 * k); glow(300, 76, 12, now, 0.4 + 0.6 * k); at(176, H - 6, 0, () => { const C = '176,84,84', BO = '#2a1220'; for (const e of [0, 1, 2, 3]) { const x = -22 + e * 16, w = Math.sin(now * 2 + e) * 2 * (1 - f); path([[x, -6], [x - 7, -20 + w], [x - 13, 10]]); ink(C, 0.95, 2.4); path([[x + 4, -4], [x + 13, 4 + w], [x + 8, 18]]); ink(C, 0.95, 2.4); }
        ell(4, -10, 42, 14); fill(BO); ink(C, 1, 2); for (let n = 0; n < 5; n++) seg(-22 + n * 12, -21, -24 + n * 12, 1, C, 0.8, 1.2); for (const e of [-1, 1]) { path([[-34, -10 + e * 4], [-58, -14 + e * 13], [-72, -8 + e * 11]]); ink(C, 1, 4); ell(-82, -8 + e * 11, 13, 7, e * 0.2); fill(BO); ink(C, 1, 1.9); path([[-94, -11 + e * 13], [-84, -8 + e * 10], [-95, -4 + e * 9]]); ink(C, 1, 1.6); }
        const Q = [[46, -14], [64, -28], [76, -47], [78, -68], [69, -87], [52, -98]]; Q.forEach(([x, y], n) => { ell(x, y, 11.5 - n, 9.5 - n * 0.7, -0.6 - n * 0.4); fill(BO); ink(C, 1, 1.9); }); const [tx, ty] = [36, -100]; at(lerp(tx, 122, f), lerp(ty, 22, f) - Math.sin(Math.PI * f) * 26, lerp(0, -2.6, f), () => { g.beginPath(); g.moveTo(8, -6); g.quadraticCurveTo(-4, -10, -7, 1); g.quadraticCurveTo(-9, 12, -19, 17); g.quadraticCurveTo(-8, 20, 1, 9); g.quadraticCurveTo(9, 5, 8, -6); g.closePath(); fill('#5a2a2a'); ink(RED, 1, 2); }); if (k > 0.1 && f < 0.6) for (let n = 0; n < 7; n++) { const a = n * 0.9; seg(44 + Math.cos(a) * 8, -100 + Math.sin(a) * 8, 44 + Math.cos(a) * 18, -100 + Math.sin(a) * 18, FAIR, k * (1 - f), 1.6); } });
      [[36, 252], [80, 262], [300, 260], [346, 250]].forEach(([x, y]) => one(x, y, 6, LAMP, lerp(0.4, 1, f)));
    },
    win({ s, now }) {
      const H = 212; land(H, 1); glow(200, 48, 16, now); rays(200, 48, 25, 56, 0.9, now, 26); haze(200, 60, 230, 0.6); [[56, 190], [128, 212], [200, 194], [272, 212], [344, 190]].forEach(([x, y], n) => { const q = ramp(s, 0.6 + n * 0.6, 2.4 + n * 0.6), hop = -Math.abs(Math.sin(now * 2.6 + n)) * 5 * ramp(s, 5, 6); wreath(lerp(200, x, q), lerp(64, y, q) + hop, lerp(8, 25, q), 1, cl(q * 3)); one(x, y + hop, 9, LAMP, lerp(0.45, 1, q)); haze(x, y, 46, 0.6 * q); }); FOLK.forEach(([x, y]) => (x < 0 || x > 400) && one(x, y, 4.4, LAMP, 0.8)); for (const [x, y] of [[92, 254], [164, 260], [236, 260], [308, 254]]) one(x, y, 5, LAMP, 0.8);
    },
    harvest({ s, now }) {
      const H = 160; sky(1); hills(H, L, R, 0.7); ground(H, 0.5); const k = ramp(s, 0.4, 6); haze(200, 180, 240, 0.4 * k); FIELD.forEach(([x, y, q, t]) => { if (y > 226) return; if (cl(k * 1.2 - 0.05) > (x + 30) / 470 + q * 0.12 && x > -40) { seg(x, y + 12, x, y + 4, '238,196,104', 0.6, 1.2); return; } wheat(x, y + 14, 32 + (y - 170) * 0.2, 1, Math.sin(now * 1.1 + t) * 2.4, 0.8); });
      for (let n = 0; n < 5; n++) one(lerp(-10, 366, k) + (n % 2) * 14 - 6, 172 + n * 15, 7, LAMP); for (let n = 0; n < 4; n++) { const x = 48 + n * 82, q = cl(k * 1.35 - n * 0.27); if (q <= 0) continue; fade(q, () => { for (let m = -4; m <= 4; m++) wheat(x + m * 2.4, 262, 76 - Math.abs(m) * 3, 1, m * 3.4); ell(x, 236, 12, 3.4); fill('#5b4334'); ink(GOLD, 1, 1.8); }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
