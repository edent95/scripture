// 《哥林多前书》第 10 章的画面：先是出埃及那一代人在旷野（云、海、吗哪、磐石、牛犊、蛇），再到两张桌子，最后是肉市和请客。
// 光色与零件照第 9 章：保罗 橙，众人 蓝白，基督 金，鬼与灭命的 红黑的影；摩西 = 大一点的蓝白加一根杖；倒下的人只剩一圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, FAIR, ORANGE, RED, TEAL, props, scatter } from './1corinthians-9.js';

export const BEATS = [
  { at: '引路的云柱', set: 'cloud', dur: 6.5, p: {} },
  { at: '归入了摩西', set: 'sea', dur: 7, p: {} },
  { at: '捡到吗哪', set: 'manna', dur: 7, p: {} },
  { at: '那磐石就是基督', set: 'rock', dur: 7, p: {} },
  { at: '倒毙在旷野里', set: 'fallen', dur: 7, p: {} },
  { at: '想念埃及的肉锅', set: 'pots', dur: 6.5, p: {} },
  { at: '百姓坐下吃喝', set: 'calf', dur: 7, p: {} },
  { at: '两万三千人', set: 'day', dur: 7.5, p: {} },
  { at: '被蛇害死了', set: 'snakes', dur: 7, p: {} },
  { at: '那灭命的', set: 'destroyer', dur: 7, p: {} },
  { at: '写下来却是为了警戒我们', set: 'written', dur: 7, p: {} },
  { at: '自以为站得住的', set: 'stand', dur: 6.5, p: {} },
  { at: '也给一条出路', set: 'wayout', dur: 7.5, p: {} },
  { at: '逃离拜偶像的事', set: 'flee', dur: 6.5, p: {} },
  { at: '那祝福的杯', set: 'onecup', dur: 7, p: {} },
  { at: '因为饼是一个', set: 'onebread', dur: 7.5, p: {} },
  { at: '与祭坛有分', set: 'share', dur: 6.5, p: {} },
  { at: '偶像算得了什么吗', set: 'idol', dur: 6.5, p: { empty: 1 } },
  { at: '献给鬼的', set: 'idol', dur: 6.5, p: { empty: 1, dark: 1 } },
  { at: '不能既喝主的杯', set: 'two', dur: 7.5, p: {} },
  { at: '惹主嫉妒', set: 'strong', dur: 6.5, p: {} },
  { at: '谁都不要求自己的好处', set: 'build', dur: 7.5, p: {} },
  { at: '肉市上卖的', set: 'market', dur: 6.5, p: {} },
  { at: '地和地上所充满的', set: 'earth', dur: 7.5, p: {} },
  { at: '请你们吃饭', set: 'dinner', dur: 6.5, p: { on: 1 } },
  { at: '这是献过祭的东西', set: 'dinner', dur: 7, p: { on: 1, told: 1 } },
  { at: '我说的良心不是自己的', set: 'heart', dur: 7, p: {} },
  { at: '都要为上帝的荣耀而做', set: 'glory', dur: 7, p: {} },
  { at: '不要成为绊脚石', set: 'trip', dur: 7.5, p: {} },
  { at: '只求许多人的益处', set: 'many', dur: 7, p: {} },
];

const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), idol: { empty: 0, dark: 0 }, dinner: { on: 0, told: 0 } };

const HOST = scatter(46, -330, 730, 206, 256, 11, 20), CAMP = scatter(150, -400, 800, 176, 262, 23, 12), DUNES = (() => { const q = seeded(5); return Array.from({ length: 7 }, (_, k) => [q() * 9, 0.007 + q() * 0.006, k]); })();
const TENTS = [[-350, 208], [-270, 222], [-180, 206], [-90, 224], [-12, 208], [62, 226], [140, 206], [262, 208], [338, 226], [420, 206], [500, 224], [590, 208], [680, 222], [760, 206]];

const sets = (K0) => {
  const K = props(K0), { g, at, dawn, ell, fill, hills, ink, jar, light, palm, path, ring, seg, sky, haze, ground, scene, fade, love, paul, poly, box, loaf, bowl, cup, fire, flame, lamp, scroll, basket, house, temple, altar, wheat, ox, sheep, rock, grapes, leaf, table, shade, people } = K;
  /** 旷野：一层层沙丘，没有草木 */
  const desert = (H, clear = 1) => { sky(clear); hills(H, L, R, 0.7); g.fillStyle = '#151d38'; g.fillRect(L, H, R - L, 600); for (const [ph, f, k] of DUNES) { const y = H + 4 + k * 11, pts = []; for (let x = L; x <= R; x += 14) pts.push([x, y + Math.sin(x * f + ph) * (3 + k * 1.3)]); path(pts); ink(k % 2 ? CLAY : PALE, 0.42 - k * 0.03, k ? 0.9 : 1.2); } };
  const moses = (x, y, r = 8) => { light(x, y, r, LAMP, 1); seg(x + r + 5, y + r + 5, x + r + 8, y - 34, CLAY, 1, 2.6); };
  const tent = (x, y, z = 1, a = 1) => fade(a, () => { poly([[x - 27 * z, y], [x - 15 * z, y - 25 * z], [x + 15 * z, y - 25 * z], [x + 27 * z, y]], '#33293a', CLAY, 0.9, 1.2); for (const q of [-7, 7]) seg(x + q * z, y - 25 * z, x + q * 1.9 * z, y, CLAY, 0.35, 0.8); poly([[x - 6 * z, y], [x, y - 17 * z], [x + 6 * z, y]], '#0a1020', CLAY, 0.8, 0.9); });
  const gone = (x, y, r, k, c = LAMP) => { light(x, y, r, c, 1 - k); ring(x, y, r, c, 0.75 * k, 1.1); };
  /** 偶像：石台上立着一块雕了纹的石头，挂着花环；没有脸 */
  const idol = (x, y, z, a = 1, solid = 1) => at(x, y, 0, () => { g.scale(z, z); box(-34, -14, 68, 14, solid > 0.5 ? '#2a3354' : null, LAMP, a, 1.3); box(-27, -24, 54, 10, solid > 0.5 ? '#2a3354' : null, LAMP, a, 1.2); path([[-17, -24], [-20, -82], [-13, -104], [0, -110], [13, -104], [20, -82], [17, -24]]); g.closePath(); fill(`rgba(58,54,84,${solid})`); ink(LAMP, a, 1.7); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-18, -40 - n * 11); g.quadraticCurveTo(0, -33 - n * 11, 18, -40 - n * 11); ink(LAMP, 0.45 * a, 0.9); } fade(a, () => { for (let n = 0; n < 9; n++) { const t = n / 8, px = lerp(-19, 19, t), py = -84 + Math.sin(Math.PI * t) * 20; leaf(px, py, 1.2 + n, 0.7); ell(px, py, 2, 2); fill(`rgba(${RED},0.9)`); } }); });
  const meat = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); seg(0, -13, 0, 0, PALE, 1, 1.5); g.beginPath(); g.moveTo(-3, 0); g.bezierCurveTo(-16, 10, -13, 34, 0, 36); g.bezierCurveTo(13, 34, 15, 10, 3, 0); g.closePath(); fill('#8c4444'); ink('240,170,150', 1, 1.3); for (const q of [12, 22]) { g.beginPath(); g.moveTo(-7, q); g.quadraticCurveTo(0, q + 6, 7, q - 1); ink('250,214,196', 0.7, 1.1); } seg(0, 35, 0, 44, FAIR, 1, 2.6); });
  const plate = (x, y, w, told = 0) => { ell(x, y, w, w * 0.2); fill('#4a3428'); ink(BRONZE, 1, 1.4); for (const [a, b] of [[-0.42, 0], [0.4, 0], [0, -3]]) { ell(x + a * w, y - 5 + b, w * 0.34, 6.5); fill('#8c4444'); ink('240,170,150', 1, 1.2); seg(x + a * w - w * 0.16, y - 7 + b, x + a * w + w * 0.14, y - 4 + b, '250,214,196', 0.7, 1); } if (told > 0) for (let n = 0; n < 3; n++) { const pts = []; for (let m = 0; m < 14; m++) pts.push([x - 14 + n * 14 + Math.sin(m * 0.6 + told * 3 + n) * 4, y - 14 - m * 4]); path(pts); ink(RED, 0.8 * told, 1.5); } };
  return {
    cloud({ s, now }) {
      const H = 200; desert(H, 0.8); const go = ramp(s, 0, 6) * 26; // 一整片云罩在头上，云里透着光；人在底下走
      haze(200, 62, 230, 0.7, FAIR); const C = [[-330, 60, 78], [-210, 44, 84], [-90, 58, 80], [20, 44, 78], [116, 58, 74], [204, 38, 90], [300, 56, 76], [400, 44, 82], [520, 58, 80], [640, 46, 84], [760, 60, 78]];
      for (const [x, y, w] of C) { ell(x + Math.sin(now * 0.3 + x) * 5, y, w, w * 0.46); fill('#3b4a78'); ink(FAIR, 0.55, 1.2); }
      for (const [x, y, w] of C) { const X = x + Math.sin(now * 0.3 + x) * 5; for (let n = 1; n < 5; n++) { ell(X, y + n * 2, w * (1 - n * 0.17), w * 0.46 * (1 - n * 0.17), 0, 0.2, Math.PI - 0.2); ink(FAIR, 0.42 - n * 0.06, 0.9); } }
      HOST.forEach(([x, y, t]) => light(x + go - 20, y - Math.abs(Math.sin(now * 2.2 + t)) * 1.5, 5, LAMP, 1)); moses(330 + go, 218, 8.5);
    },
    sea({ s, now }) {
      sky(0.7); const k = ramp(s, 0, 1.6); // 两边水墙立起来，中间一条干的路；众人跟着摩西过去，每一个人身上都罩了一圈水
      g.fillStyle = '#2a2a3a'; g.fillRect(L, 176, R - L, 500); for (let n = 0; n < 60; n++) { ell(120 + (n * 47) % 170, 186 + (n * 31) % 84, 2.6, 1.3); fill(`rgba(${CLAY},0.45)`); }
      for (const e of [-1, 1]) {
        const X = (y) => 200 + e * lerp(58, 122, cl((y - 60) / 220)) + Math.sin(y * 0.06 + now * 1.4 + e) * 4, pts = [], far = e < 0 ? L : R; for (let y = lerp(180, 34, k); y <= 300; y += 8) pts.push([X(y), y]);
        const top = pts[0][1], tx = X(top); g.beginPath(); g.moveTo(far, top - 6); for (let n = 0; n <= 50; n++) { const x = lerp(far, tx, n / 50); g.lineTo(x, top - 5 + Math.sin(x * 0.07 + now * 2) * 5); } pts.forEach((q) => g.lineTo(...q)); g.lineTo(far, 300); g.closePath(); fill('#1d3768'); ink(LAMP, 0.95, 2);
        for (let m = 1; m < 15; m++) { path(pts.map(([x, y]) => [x + e * m * m * 2.2, y + Math.sin(y * 0.1 + m + now) * 2])); ink(m % 3 ? PALE : LAMP, 0.55 - m * 0.028, 1); } for (let n = 0; n < 12; n++) { g.beginPath(); g.arc(tx + e * n * 15, top - 5, 7, Math.PI, TAU - 0.5); ink(FAIR, 0.8, 1.2); }
      }
      const go = ramp(s, 1, 6.6); for (let n = 0; n < 26; n++) { const t = (n * 0.618) % 1, d = cl((n / 26) * 0.85 - go * 0.15 + 0.15), y = lerp(126, 262, d), x = 200 + (t - 0.5) * lerp(46, 170, cl((y - 60) / 220)); light(x, y, lerp(2.6, 6, d), LAMP, 1); ring(x, y, lerp(5, 10.5, d), '150,196,240', 0.95 * ramp(s, 2.6 + d * 2, 4 + d * 2), 1.2); }
      for (let n = 0; n < 44; n++) { const t = (now * 0.5 + n * 0.137) % 1; ell(120 + (n * 53) % 164, 40 + t * 200, 1.1, 2.4); fill(`rgba(170,206,246,${0.8 * Math.sin(Math.PI * t) * ramp(s, 2, 3)})`); } haze(200, 60, 90, 0.5, FAIR); moses(200, 104, 6.5);
    },
    manna({ s, now }) {
      const H = 196; desert(H, 0.7); dawn(0.3); TENTS.forEach(([x, y]) => tent(x, y - 8, 1.1)); const q = seeded(9); // 早上，地上一层白的，捡进罐子和筐里
      for (let n = 0; n < 230; n++) { const x = L + q() * (R - L), y = 214 + q() * 48, k = cl((s - q() * 2.4) / 1.4); if (k <= 0) continue; ell(x, lerp(y - 150, y, k), 2.6, 1.7); fill(`rgba(246,244,236,${0.95 * Math.min(1, k * 2)})`); }
      const f = ramp(s, 2.6, 6); [[64, 246, 0], [200, 250, 1], [326, 246, 2], [-70, 244, 3], [470, 246, 4]].forEach(([x, y, n]) => { if (n % 2) { basket(x, y + 6, 27); for (let m = 0; m < 14 * f; m++) { ell(x - 19 + (m % 7) * 6.3, y - 11 - Math.floor(m / 7) * 5, 3.5, 2.5); fill('rgba(246,244,236,1)'); } } else { jar(x, y + 6, 38, 1); for (let m = 0; m < 5 * f; m++) { ell(x - 5 + (m % 3) * 5, y - 33 - Math.floor(m / 3) * 3, 3, 2.2); fill('rgba(246,244,236,1)'); } } light(x + 34, y - 6 + Math.sin(s * 3 + n) * 3, 6.6, LAMP, 1); light(x - 34, y - 2 + Math.sin(s * 3 + n + 2) * 3, 5.6, LAMP, 1); });
    },
    rock({ s, now }) {
      const H = 196; desert(H, 0.9); const k = ramp(s, 1.4, 3.4), rx = lerp(232, 206, ramp(s, 0, 1.6)); // 跟着他们走的磐石：里面是金光，水从裂口流出来
      haze(rx, 142, 170, 0.75 * k); rock(rx, 218, 156, 138, LAMP, '#26325a'); path([[rx - 8, 88], [rx + 5, 116], [rx - 7, 142], [rx + 6, 168]]); ink(GOLD, 1, 2 + 5 * k); haze(rx, 136, 70, 0.9 * k); light(rx, 138, 9 * k, GOLD, k);
      const w = ramp(s, 2, 4.4); if (w > 0.02) { for (let m = -4; m <= 4; m++) { const pts = []; for (let n = 0; n <= 20 * w; n++) { const t = n / 20; pts.push([rx + 6 + m * lerp(1, 13, t) + Math.sin(t * 8 + now * 3 + m) * 2, 166 + 78 * t]); } if (pts.length > 1) { path(pts); ink(m % 2 ? '150,196,240' : LAMP, 0.95, 2); } } ell(rx + 6, 246, 128 * w, 13 * w); fill('rgba(74,124,190,0.75)'); ink(LAMP, 0.95, 1.4); for (let n = 1; n < 4; n++) { const q = (now * 0.3 + n / 3) % 1; ell(rx + 6, 246, 128 * w * q, 13 * w * q); ink(FAIR, 0.5, 0.9); } }
      [[58, 226], [80, 250], [30, 246], [100, 230], [316, 230], [342, 250], [366, 232], [-40, 236], [-90, 246], [440, 238], [500, 250]].forEach(([x, y], n) => { light(x, y, 6, LAMP, 1); if (n < 7) cup(x + 13, y + 9, 14, w > 0.6 ? '120,170,226' : '20,22,38', 1, CLAY); }); moses(300, 206, 8);
    },
    fallen({ s, now }) {
      const H = 178; desert(H, 0.7); // 一路走，一路有人倒下，只剩两个还亮着
      HOST.concat(scatter(30, -300, 700, 190, 206, 71, 22)).forEach(([x, y], n) => { const q = (n * 0.618) % 1, k = ramp(s, 0.4 + q * 4.4, 1.8 + q * 4.4); gone(x, y, 5.4, k); if (k > 0.5) seg(x - 9, y + 8, x + 10, y + 9, CLAY, 0.6, 1.2); });
      for (let n = 0; n < 34; n++) { const t = (now * 0.1 + n * 0.173) % 1, x = L + t * (R - L), y = 184 + (n * 29) % 76; seg(x, y, x + 26, y - 1, CLAY, 0.4 * Math.sin(Math.PI * t), 1); } for (const [x, y] of [[292, 186], [314, 190]]) { haze(x, y, 44, 0.6, LAMP); light(x, y, 7, LAMP, 1); }
    },
    pots({ s, now }) {
      const H = 212; desert(H, 0.7); TENTS.filter(([x]) => x < 0 || x > 400).forEach(([x, y]) => tent(x, y, 1.1, 0.8));
      // 心里惦着的那锅肉：人一个个朝它过去，光变红
      fire(200, 222, 1.5, now); for (const e of [-1, 1]) rock(200 + e * 42, 224, 24, 17, CLAY, '#4a4038'); g.beginPath(); g.moveTo(152, 126); g.bezierCurveTo(128, 162, 146, 204, 176, 206); g.lineTo(224, 206); g.bezierCurveTo(254, 204, 272, 162, 248, 126); g.closePath(); fill('#5b4030'); ink(CLAY, 1, 2); for (const y of [146, 154]) { g.beginPath(); g.moveTo(144, y); g.quadraticCurveTo(200, y + 12, 256, y); ink(CLAY, 0.55, 1.1); } ell(200, 126, 48, 11); fill('#2a1a1c'); ink(CLAY, 1, 1.7);
      for (const [x, y, r] of [[174, 122, 0.3], [198, 116, -0.2], [224, 122, 0.2]]) { ell(x, y + Math.sin(now * 2 + x) * 1.5, 13, 8, r); fill('#8c4444'); ink('240,170,150', 1, 1.3); } seg(228, 118, 248, 98, FAIR, 1, 3);
      for (let n = 0; n < 5; n++) { const pts = []; for (let m = 0; m < 22; m++) pts.push([164 + n * 18 + Math.sin(m * 0.42 - now * 1.6 + n) * (3 + m * 0.4), 108 - m * 4]); path(pts); ink(FAIR, 0.4, 1.7); }
      [[24, 224], [58, 242], [92, 230], [376, 224], [342, 242], [308, 230], [-34, 238], [436, 238]].forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.3, 3.4 + n * 0.3), X = lerp(x, x < 200 ? x + 26 : x - 26, q); light(X, y, 6.4, LAMP, 1 - q); light(X, y, 6.4, RED, q); });
    },
    calf({ s, now }) {
      const H = 210; desert(H, 0.7); TENTS.filter(([x]) => x < -20 || x > 420).forEach(([x, y]) => tent(x, y, 1.1, 0.8)); haze(200, 118, 170, 0.5);
      rock(200, 218, 150, 58, PALE, '#2a3354'); ox(196, 164, 1.35, 0, { body: '#a07a34', line: '255,226,158', graze: -0.12 }); // 金牛犊；周围的人又吃又喝，跳起来
      const up = ramp(s, 1.6, 3); [[38, 232], [72, 246], [106, 234], [140, 250], [262, 250], [296, 234], [330, 246], [364, 232], [-40, 240], [440, 240], [500, 248]].forEach(([x, y], n) => { const j = Math.abs(Math.sin(now * 4 + n * 1.3)) * 22 * up; light(x, y - j, 6.4, LAMP, 1); if (j > 3) { ell(x, y + 7, 6, 1.6); fill('rgba(6,10,22,0.6)'); } if (n % 2) cup(x + 13, y + 12, 15, '150,40,62', 1, CLAY); else loaf(x + 15, y + 11, 0.9); });
    },
    day({ s }) {
      const H = 168, k = cl(s / 6.8), a = Math.PI * (1.04 + 0.92 * k); desert(H, 0.5); dawn(0.75 * Math.sin(Math.PI * k) ** 0.7); // 太阳从这头走到那头，只一天
      const S = (t) => [200 + Math.cos(t) * 176, 176 + Math.sin(t) * 140], [sx, sy] = S(a); for (let n = 0; n < 40; n++) { const t = Math.PI * (1.04 + (0.92 * n) / 39); if (t < a) { ell(...S(t), 1.6, 1.6); fill(`rgba(${FAIR},0.8)`); } } haze(sx, sy, 90, 0.8, '250,190,110'); light(sx, sy, 14, '255,214,140', 1);
      g.fillStyle = '#151d38'; g.fillRect(L, H + 2, R - L, 400); seg(L, H + 2, R, H + 2, PALE, 0.8, 1.2); TENTS.forEach(([x]) => tent(x, H + 12, 0.7, 0.9));
      CAMP.forEach(([x, y], n) => { const q = (n * 0.618) % 1, d = n % 4 === 0 ? 0 : ramp(s, 0.6 + q * 5, 1.4 + q * 5); gone(x, y + 6, 3.8, d); });
    },
    snakes({ s, now }) {
      const H = 186; desert(H, 0.7); TENTS.forEach(([x, y], n) => n % 2 && tent(x, y - 14, 1, 0.8)); // 蛇从沙里爬出来，挨到的光就灭了
      [[166, 232, 2.4], [250, 208, 3], [108, 258, 3.6], [318, 254, 4.2], [206, 252, 9], [60, 212, 9], [360, 214, 9], [-156, 228, 3], [526, 238, 4], [-60, 206, 9], [470, 202, 9]].forEach(([x, y, t]) => gone(x, y, 6.4, t > 8 ? 0 : ramp(s, t, t + 1)));
      [[-60, 238, 150, 1], [440, 214, 262, -1], [30, 262, 92, 1], [420, 258, 332, -1], [-300, 230, -170, 1], [640, 240, 540, -1]].forEach(([x0, y, x1, e], n) => { const k = ramp(s, 0.2 + n * 0.3, 2.6 + n * 0.4), hx = lerp(x0, x1, k), pts = []; for (let m = 0; m <= 34; m++) { const q = m / 34; pts.push([hx - e * q * 96, y + Math.sin(q * 15 - hx * 0.09 + n) * 9 * (0.25 + q) * (1.1 - q * 0.4)]); } path(pts); ink('120,40,44', 1, 8); path(pts); ink(RED, 1, 5); path(pts); ink('250,190,150', 0.85, 1.3); const [px, py] = pts[0], f = 6 + 3 * Math.sin(now * 9 + n); ell(px + e * 5, py, 8, 5); fill('#a83a40'); ink('250,190,150', 1, 1.3); path([[px + e * (13 + f), py - 3], [px + e * 13, py], [px + e * (13 + f), py + 3]]); ink('250,120,110', 1, 1.2); });
    },
    destroyer({ s, now }) {
      const H = 184, X = lerp(560, 168, ramp(s, 2, 6.4)); desert(H, 0.6); // 帐篷里一缕缕怨言往上冒；一片黑影扫过去，后面的光都灭了
      TENTS.forEach(([x, y], n) => { tent(x, y, 1.2); const a = x > X ? 0 : ramp(s, 0.2, 1.4); if (a > 0.02) for (let m = 0; m < 2; m++) { const pts = []; for (let q = 0; q < 18; q++) pts.push([x - 6 + m * 12 + Math.sin(q * 1.25 + now * 3 + n + m) * 5, y - 32 - q * 3.4]); path(pts); ink(RED, 0.75 * a, 1.5); } });
      HOST.forEach(([x, y]) => gone(x, y + 4, 5.4, cl((x - X + 20) / 40)));
      const E = (y) => X + 34 * Math.sin(y * 0.022 + 0.6 + now * 0.4) + 10 * Math.sin(y * 0.07 - now * 1.4); g.beginPath(); g.moveTo(E(-120), -120); for (let y = -120; y <= 300; y += 10) g.lineTo(E(y), y); g.lineTo(R + 200, 300); g.lineTo(R + 200, -120); g.closePath(); fill('rgba(6,3,8,0.74)'); for (let m = 0; m < 9; m++) { g.beginPath(); for (let y = -120; y <= 300; y += 10) g.lineTo(E(y) + m * m * 3.4, y); ink(RED, 0.95 - m * 0.1, m ? 1 : 2.2); }
    },
    written({ s }) {
      const H = 224; scene(H, 0.9, 0.5); const k = cl((s - 0.6) / 5); // 从前那些灭了的光圈，变成卷上的一行行字；现在的人在底下读
      haze(200, 100, 170, 0.4, FAIR); scroll(200, 104, 226, 136, ramp(s, 0, 1.2), k); for (let n = 0; n < 24; n++) { const e = n % 2 ? -1 : 1, q = cl((s - 0.6 - n * 0.18) / 1.4), x0 = 200 + e * (150 + (n % 5) * 34), y0 = 44 + (n * 37) % 130; if (q < 1) ring(lerp(x0, 200 + e * 84, ease(q)), lerp(y0, 50 + n * 5, ease(q)), 6 * (1 - q * 0.7), LAMP, 0.9 * (1 - q * 0.5), 1.3); }
      [[84, 238], [118, 226], [152, 242], [186, 228], [220, 243], [254, 228], [288, 242], [320, 227], [20, 236], [-40, 244], [386, 238], [450, 244]].forEach(([x, y]) => light(x, y, 6, LAMP, 0.6 + 0.4 * k)); haze(200, 236, 150, 0.35 * k, FAIR);
    },
    stand({ s }) {
      const H = 238; scene(H, 0.9, 0.6); const k = ramp(s, 2, 5.6); // 高高站在石柱顶上，亮得很；脚下已经裂了
      poly([[158, H + 8], [168, 150], [160, 116], [214, 114], [222, 150], [240, H + 8]], '#26325a', LAMP, 1, 1.7); for (let n = 0; n < 8; n++) seg(206 - n * 0.6, 132 + n * 13, 216 + n * 1.8, 142 + n * 13, PALE, 0.4, 0.9); path([[206, 114], [198, 130], [207, 146], [194, 164], [200, lerp(164, 190, k)]]); ink('8,12,26', 1, 1 + 4 * k); path([[206, 114], [198, 130], [207, 146], [194, 164]]); ink(RED, 0.9 * k, 1.3);
      at(212 + 24 * k, 114 + 26 * k, 0.75 * k, () => poly([[-6, 0], [24, -1], [20, 26], [2, 22]], '#33416e', LAMP, 1, 1.5)); for (let n = 0; n < 9; n++) { const t = cl((s - 2.4 - n * 0.3) / 1.6), y = lerp(136, H - 2 - (n % 3) * 3, t * t); if (t > 0) box(244 + n * 6 + t * 8, y, 6, 5, '#33416e', LAMP, 0.95, 1); }
      const S = (q) => [192 + 66 * q, 100 - 14 * Math.sin(Math.PI * Math.min(1, q * 1.6)) * (q < 0.62 ? 1 : 0) + 74 * Math.max(0, q - 0.3) ** 1.6], [X, Y] = S(k); haze(X, Y, 90, lerp(0.8, 0.3, k), LAMP); for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; seg(X + Math.cos(a) * 17, Y + Math.sin(a) * 17, X + Math.cos(a) * 30, Y + Math.sin(a) * 30, LAMP, 0.85 * (1 - k), 1.4); } for (let n = 1; n < 10; n++) { const q = k - n * 0.06; if (q > 0) { ell(...S(q), 4 - n * 0.32, 4 - n * 0.32); fill(`rgba(${LAMP},${0.55 - n * 0.05})`); } } light(X, Y, 9, LAMP, lerp(1, 0.75, k));
      people([[60, 246, 1], [104, 250, 2], [330, 248, 3], [366, 242, 4], [-50, 246, 2], [450, 246, 1]], s, 0.7, 5);
    },
    wayout({ s }) {
      sky(0.7); ground(236); const push = ramp(s, 0.2, 2.2), open = ramp(s, 3, 5.2), w = 34 * open; // 两边的石头压过来，压到一个地方就停住；后面的石墙开出一条路
      box(L, -80, R - L, 312, '#1a2444'); for (let y = -8, r = 0; y < 232; y += 26, r++) { seg(L, y, R, y, PALE, 0.22, 0.8); for (let x = L + (r % 2 ? 24 : 0); x < R; x += 48) seg(x, y, x, Math.min(232, y + 26), PALE, 0.2, 0.8); }
      if (w > 0.5) { haze(200, 150, 190, 0.8 * open); box(200 - w, 96, w * 2, 140, '#5e4c30', GOLD, 1, 2.6); haze(200, 150, 80, 0.9 * open); for (const q of [-1, 1]) seg(200 + q * w, 236, 200 + q * w * 1.7, 290, GOLD, 0.9 * open, 2); }
      for (const e of [-1, 1]) { const X = 200 + e * lerp(196, 118, push); rock(X + e * 260, 246, 200, 190, LAMP, '#26325a'); rock(X + e * 112, 246, 150, 220, LAMP, '#26325a'); rock(X, 244, 118, 172, LAMP, '#2d3a66'); seg(200 + e * 54, 86, 200 + e * 54, 240, GOLD, 0.95 * push, 2.4); }
      light(200, lerp(250, 206, ramp(s, 5, 7.2)), lerp(9, 7.5, ramp(s, 5, 7.2)), LAMP, 1);
    },
    flee({ s, now }) {
      const H = 218; scene(H, 0.6, 0.6); haze(84, 128, 130, 0.65, RED); idol(84, H + 6, 1.35); for (const e of [-1, 1]) { const x = 84 + e * 62; seg(x, H + 8, x, H - 24, BRONZE, 1, 2.4); bowl(x, H - 22, 11, null); fire(x, H - 29, 0.5, now); } // 石像前烧着香火；人掉头就跑
      [[150, 232], [172, 250], [186, 226], [140, 248], [204, 242], [166, 236], [128, 238]].forEach(([x, y], n) => { const X = x + ramp(s, 0.3 + n * 0.2, 5.6) * (130 + n * 9), Y = y + 4; for (let m = 1; m < 13; m++) { const q = X - m * 9; if (q > x - 6) { ell(q, Y + 3, 2.4 - m * 0.12, 1.3); fill(`rgba(${LAMP},${0.75 - m * 0.055})`); } } light(X, Y - Math.abs(Math.sin(s * 8 + n)) * 4, 6.4, LAMP, 1); }); people([[430, 236, 1], [480, 246, 2]], now, 1, 6);
    },
    onecup({ s }) {
      const H = 212, k = ramp(s, 0.6, 4.6); scene(H, 0.6, 0.4); haze(200, 120, 170, 0.75 * ramp(s, 0, 1.6)); // 一个杯，每个人都从它得一份
      [[46, 214], [84, 238], [132, 250], [200, 254], [268, 250], [316, 238], [354, 214], [-34, 232], [434, 232]].forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.3, 3 + n * 0.3); if (n !== 3) { const pts = []; for (let m = 0; m <= 26; m++) { const t = (m / 26) * q, u = 1 - t; pts.push([u * u * 200 + 2 * u * t * lerp(200, x, 0.75) + t * t * x, u * u * 86 + 2 * u * t * 62 + t * t * (y - 8)]); } path(pts); ink('206,70,92', 0.55, 4.6); path(pts); ink('250,200,150', 1, 1.4); } light(x, y, 6.6, LAMP, 1); light(x, y, 4 * ramp(q, 0.8, 1), GOLD, ramp(q, 0.8, 1)); });
      table(200, 201, 190, 34); cup(200, 198, 112, '170,40,66'); light(200, 84, 6, GOLD, 0.6 + 0.4 * k);
    },
    onebread({ s }) {
      const H = 200, n0 = 11, br = ramp(s, 0.6, 2), join = ramp(s, 4.6, 6.8); scene(H, 0.7, 0.4); haze(200, 132, 160, 0.6); // 一个大饼掰开，一人一块；吃了的人连成一圈，成了一个
      const P = Array.from({ length: n0 }, (_, n) => { const a = -Math.PI / 2 + (n / n0) * TAU; return [200 + Math.cos(a) * 142, 150 + Math.sin(a) * 92]; });
      if (join > 0.01) { const Q = [...P, P[0]].slice(0, 2 + Math.floor(join * (n0 - 1))); path(Q); ink(GOLD, 0.35, 8); path(Q); ink(GOLD, 1, 2); }
      P.forEach(([x, y], n) => { const k = ramp(s, 1.8 + n * 0.16, 3.4 + n * 0.16), a0 = (n / n0) * TAU - Math.PI / 2, d = 7 * br; if (k < 0.12) at(200 + Math.cos(a0) * d, 148 + Math.sin(a0) * d * 0.6, 0, () => { g.beginPath(); g.moveTo(0, 0); g.ellipse(0, 0, 60, 40, 0, a0 - TAU / n0 / 2, a0 + TAU / n0 / 2); g.closePath(); fill('#8a5c34'); if (br > 0.02) ink(CLAY, 1, 1.5); }); else loaf(lerp(200, x - Math.cos(a0) * 25, k), lerp(150, y + 4 - Math.sin(a0) * 21, k), 1.25); light(x, y, 7, join > 0.6 ? GOLD : LAMP, 1); });
      if (br < 0.4) { ell(200, 148, 60, 40); ink(CLAY, 1 - br, 2); for (const d of [-20, 0, 20]) seg(194 + d, 130, 206 + d, 160, CLAY, 1 - br, 2); }
    },
    share({ s, now }) {
      const H = 216; scene(H, 0.7, 0.5); altar(200, H + 2, 124, 88, now); // 犹太人的祭坛：祭物的一份在坛上烧，一份分给大家吃
      for (let n = 0; n < 9; n++) { const t = (now * 0.1 + n / 9) % 1; ell(200 + Math.sin(t * 5 + n) * 16 * t, 88 - t * 130, 8 + t * 18, 6 + t * 11); fill(`rgba(${PALE},${0.17 * (1 - t)})`); }
      [[40, 224], [72, 246], [112, 234], [288, 234], [328, 246], [360, 224], [-40, 238], [440, 238]].forEach(([x, y], n) => { const k = ramp(s, 0.6 + n * 0.35, 2.4 + n * 0.35), e = x < 200 ? 1 : -1; haze(x, y, 32, 0.6 * k, '248,190,100'); light(x, y, 6.6, LAMP, 1); ring(x, y, 12, '248,190,100', k, 1.5); if (k > 0.01) { ell(lerp(200, x + e * 19, k), lerp(126, y + 6, k) - Math.sin(Math.PI * k) * 40, 8, 5.4); fill('#8c4444'); ink('240,170,150', 1, 1.2); } });
    },
    idol({ s, now, p, B }) {
      const H = 222, d = p.dark, e = B.p.dark ? 1 : ramp(s, 1.6, 4); scene(H, 0.7, 0.5); // 先看石像：里面是空的。再看它背后：真正来领祭物的是一团团黑影
      if (d > 0.01) { haze(200, 110, 210, 0.45 * d, RED); for (const [x, y, r, t] of [[200, 92, 50, 0], [112, 122, 34, 2], [290, 118, 36, 4], [-60, 130, 40, 1], [462, 126, 42, 3]]) shade(x, y, r * (0.4 + 0.6 * d), now + t, d); }
      idol(200, H - 4, 1.45, lerp(1, 0.7, e), lerp(1, 0, e));
      if (!B.p.dark) { const x = lerp(96, 304, ramp(s, 2.4, 6.2)); for (let n = 1; n < 9; n++) { ell(x - n * 8, 160, 2.6 - n * 0.2, 2.6 - n * 0.2); fill(`rgba(${LAMP},${x - n * 8 > 96 ? 0.7 - n * 0.07 : 0})`); } light(x, 160, 7, LAMP, 1); } // 一点光从石像里穿过去，什么也没碰到
      box(140, 232, 120, 22, '#2a3354', LAMP, 1, 1.4); plate(200, 230, 34, d); loaf(158, 231, 1); loaf(244, 231, 1); if (d > 0.3) for (let n = 0; n < 12; n++) { const t = (now * 0.3 + n / 12) % 1, tx = [200, 112, 290][n % 3], ty = [110, 132, 128][n % 3]; ell(lerp(200, tx, t) + Math.sin(t * 6 + n) * 5, lerp(220, ty, t), 2.4, 2.4); fill(`rgba(${RED},${d * Math.sin(Math.PI * t)})`); }
      people([[56, 240, 1], [92, 250, 2], [312, 250, 3], [350, 240, 4], [-30, 244, 1], [430, 244, 2]], now, 0.9, 5.6);
    },
    two({ s, now }) {
      const H = 196, k = ramp(s, 0.4, 2.4), go = ramp(s, 3.8, 6.6); scene(H, 0.6, 0.4); // 两张桌子中间裂开一道沟，一个人站不了两边
      haze(92, 130, 130, 0.8); haze(308, 130, 130, 0.6, RED); table(92, 188, 128, 40); cup(92, 184, 54, '170,40,66'); loaf(56, 185, 1.3); loaf(130, 185, 1.3); love(92, 92, 10, now);
      table(308, 188, 128, 40, '220,130,110'); shade(308, 88, 27, now); cup(308, 184, 54, '30,8,16', 1, RED); plate(268, 184, 15); plate(346, 184, 15);
      const G = [[200, 160], [190, 182], [208, 202], [188, 226], [206, 250], [192, 300]], w = 13 * k; poly([...G.map(([x, y], i) => [x - w * (0.3 + i * 0.22), y]), ...G.map(([x, y], i) => [x + w * (0.3 + i * 0.22), y]).reverse()], '#04060e', LAMP, 0.9 * k, 1.4);
      const sway = Math.sin(s * 1.9) * 40 * (1 - go) * ramp(s, 0, 1), x = lerp(200 + sway, 110, go), y = lerp(150 - Math.abs(sway) * 0.1, 240, go); light(x, y, 8.5, LAMP, 1); ring(x, y, 15, GOLD, ramp(go, 0.7, 1), 1.5);
    },
    strong({ s, now }) {
      const H = 232, k = ramp(s, 0, 2.6), back = ramp(s, 3.4, 5.6); scene(H, 0.5, 0.5); // 一小点光去和那么大的光比力气
      haze(248, 116, 290, 0.95 * k); haze(248, 116, 150, 0.9 * k); for (let n = 0; n < 44; n++) { const a = (n / 44) * TAU + now * 0.03, q = lerp(78, n % 2 ? 100 : 122, k); seg(248 + Math.cos(a) * 78, 116 + Math.sin(a) * 78, 248 + Math.cos(a) * q, 116 + Math.sin(a) * q, GOLD, 0.9 * k, 1.7); } light(248, 116, lerp(30, 64, k), GOLD, 1);
      const T = (q) => [lerp(28, 138, q), lerp(226, 172, q)], q = ramp(s, 0.4, 3) * (1 - back); for (let n = 0; n < 16; n++) { const t = n / 16; if (t < ramp(s, 0.4, 3)) { ell(...T(t), 1.9, 1.9); fill(`rgba(${LAMP},0.6)`); } } const [x, y] = T(q); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU; seg(x + Math.cos(a) * 9, y + Math.sin(a) * 9, x + Math.cos(a) * 15, y + Math.sin(a) * 15, LAMP, 0.9 * (1 - back), 1.4); } light(x, y, lerp(6, 4, back), LAMP, 1);
    },
    build({ s }) {
      const H = 226, c = ramp(s, 3, 4.4), roof = ramp(s, 5.4, 6.4); scene(H, 0.95, 0.6); // 左：只顾往自己身边堆，砖塌成一堆；右：一块块砌起来，给别人盖成屋子
      const brick = (x, y, r = 0) => at(x, y, r, () => { box(-10, -5, 20, 10, '#6a4a34', CLAY, 1, 1.2); seg(-6, 0, 6, -1, CLAY, 0.4, 0.8); }); house(-110, H, 78, 58, 0.7); house(490, H, 84, 64, 0.7);
      for (let n = 0; n < 13; n++) { const k = ramp(s, 0.2 + n * 0.12, 1 + n * 0.12), tx = 86 + ((n * 29) % 83) - 38, ty = H + 8 - ((n * 5) % 3) * 9 + (n % 4) * 3; if (k > 0) brick(lerp(78 + (n % 2) * 14, tx, c), lerp(H + 2 - n * 11, ty, c * c), c * (((n * 1.7) % 2) - 1) * 1.3); } light(28, H + 4, 7.5, LAMP, lerp(1, 0.5, c));
      for (let r = 0; r < 7; r++) for (let q = 0; q < 6; q++) { const n = r * 6 + q, k = ramp(s, 0.5 + n * 0.12, 1.1 + n * 0.12); if (k > 0 && !(r < 4 && (q === 2 || q === 3))) brick(230 + q * 21 + (r % 2) * 2, H + 6 - r * 11 - (1 - k) * 40); } if (roof > 0) { box(212, H - 74, 142, 9, '#4a4038', CLAY, roof, 1.4); haze(284, H - 10, 70, 0.8 * roof, '244,176,96'); } light(284, H - 2, 6.6, LAMP, 1); light(374, H + 10 - 40 * Math.abs(Math.sin(s * 1.5)) * (1 - roof), 7.5, LAMP, 1); ring(374, H + 10, 14, GOLD, roof, 1.4);
    },
    market({ s, now }) {
      const H = 222; scene(H, 0.8, 0); [[-290, 0], [-100, 1], [100, 0], [290, 1], [480, 0], [670, 1]].forEach(([x, k]) => { for (const e of [-76, 76]) seg(x + e, H + 6, x + e, 74, CLAY, 1, 3.4); g.beginPath(); g.moveTo(x - 86, 66); g.lineTo(x + 86, 66); g.lineTo(x + 94, 90); for (let n = 0; n < 8; n++) { const q = x + 94 - n * 23.5; g.quadraticCurveTo(q - 11.7, 102, q - 23.5, 90); } g.closePath(); fill(k ? '#3a3352' : '#4a3438'); ink(CLAY, 1, 1.6); for (let n = 1; n < 8; n++) seg(x - 86 + n * 21.5, 66, x - 94 + n * 23.5, 90, CLAY, 0.4, 1); seg(x - 76, 106, x + 76, 106, CLAY, 1, 2.4); for (let n = 0; n < 5; n++) meat(x - 56 + n * 28, 120 + (n % 2) * 3, 0.95 + (n % 3) * 0.08); box(x - 74, 188, 148, 9, '#5a4030', CLAY, 1, 1.4); box(x - 68, 197, 136, 30, '#33293a', CLAY, 0.7, 1); plate(x - 36, 187, 21); loaf(x + 20, 188, 1.1); loaf(x + 42, 188, 1.1); });
      // 肉市上挂着肉，来买的人照样买，放进筐里
      const x = lerp(20, 176, ramp(s, 0.2, 2.6)), k = ramp(s, 3, 4.6); light(x, 232, 8, LAMP, 1); if (k > 0) at(lerp(156, x + 26, k), lerp(122, 212, k), 0, () => meat(0, 8, 0.72)); basket(x + 26, 252, 18); people([[318, 240, 1], [350, 250, 2], [-60, 244, 3], [440, 244, 4], [66, 248, 5]], now, 1, 6); light(100, 176, 6, TEAL, 1); light(290, 176, 6, TEAL, 1);
    },
    earth({ s, now }) {
      const k = ramp(s, 0, 3.6), up = ramp(s, 1.2, 5), H = 168; sky(1 - 0.4 * k); dawn(0.75 * k); haze(200, 150, 260, 0.75 * k); hills(H, L, R, 1); // 天亮起来：麦子、葡萄、羊、果树、河里的鱼，都是他的
      for (let n = 0; n < 26; n++) { const a = Math.PI + (n / 25) * Math.PI; seg(200 + Math.cos(a) * 66, H + Math.sin(a) * 60, 200 + Math.cos(a) * lerp(66, 120 + (n % 2) * 26, k), H + Math.sin(a) * lerp(60, 112 + (n % 2) * 24, k), GOLD, 0.7 * k, 1.5); } g.beginPath(); g.arc(200, H, 52 * k, Math.PI, TAU); fill('rgba(255,226,158,0.95)'); g.fillStyle = '#1a2a3e'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, GOLD, 0.8, 1.4);
      for (let n = 0; n < 100; n++) { const x = L + n * 12.5, y = 188 + (n * 13) % 22; if (x < 158 || x > 420) wheat(x, y, 30 * up, now, 0.95); } poly([[190, H], [226, H], [330, 300], [96, 300]], '#2b5590', LAMP, 0.9, 1.5); for (let n = 0; n < 9; n++) { const y = 180 + n * 11, w = 14 + n * 9; seg(208 - w * 0.6 + Math.sin(now + n) * 5, y, 208 + w * 0.5 + Math.sin(now + n) * 5, y, FAIR, 0.45, 1); } [[202, 214], [232, 238], [180, 246]].forEach(([x, y], n) => at(x + Math.sin(now * 0.8 + n) * 7, y, 0, () => { g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(0, -7, 10, 0); g.lineTo(16, -4); g.lineTo(16, 4); g.lineTo(10, 0); g.quadraticCurveTo(0, 7, -11, 0); fill('#8fb0dc'); ink(FAIR, up, 1.2); }));
      fade(up, () => { sheep(52, 232, 1.5, now); sheep(104, 250, 1.3, now, 2, -1); sheep(-60, 246, 1.5, now, 1); palm(356, 228, 74, 1); palm(386, 238, 52, 0.9); palm(-130, 226, 70, 0.9); palm(500, 230, 76, 0.9); for (const x of [296, 324]) seg(x, 244, x, 208, CLAY, 1, 2); seg(290, 208, 330, 208, CLAY, 1, 2); leaf(294, 208, 0.6, 1.2); leaf(316, 207, 2.4, 1.2); grapes(303, 215, 0.95); grapes(319, 217, 0.9); });
    },
    dinner({ s, now, p, B }) {
      const H = 210, t = p.told, push = B.p.told ? ramp(s, 3, 5.2) : 0, sit = p.on; sky(0.5); box(L, -80, R - L, H + 80, '#1a2342'); for (let y = 0; y < H; y += 15) { seg(L, y, R, y, PALE, 0.1, 0.6); for (let x = L + ((y / 15) % 2) * 16; x < R; x += 32) seg(x, y, x, y + 15, PALE, 0.09, 0.6); } ground(H); for (const x of [-190, 88, 312, 580]) { seg(x, -80, x, 50, PALE, 0.8, 1.2); lamp(x, 62, 1.05, now); } box(174, 74, 52, 62, '#0a1020', CLAY, 0.8, 1.2); for (const [x, y] of [[186, 90], [208, 84], [198, 110]]) { ell(x, y, 1.2, 1.2); fill(`rgba(${FAIR},0.9)`); }
      // 主人请客：满桌的菜，来的人都坐下
      light(200, 172, 8, TEAL, 1); light(116, 180, 6.6, LAMP, 1); light(284, 180, 6.6, LAMP, 1); ell(200, 214, 156, 32); fill('#5a4030'); ink(CLAY, 1, 1.8); ell(200, 212, 146, 27); ink(CLAY, 0.4, 1); const serve = (n, x, y, f) => { const k = B.p.told ? 1 : ramp(s, 0.3 + n * 0.5, 1.5 + n * 0.5); if (k > 0) at(lerp(200, x, k), lerp(196, y, k) - Math.sin(Math.PI * k) * 22, 0, f); }; serve(0, 104, 214, () => jar(0, 0, 34, 1)); serve(1, 148, 226, () => bowl(0, 0, 17, '150,190,110')); serve(2, 256, 208, () => { loaf(0, 0, 1.2); loaf(22, 6, 1.2); }); serve(3, 128, 234, () => loaf(0, 0, 1.2)); serve(4, 300, 228, () => cup(0, 0, 22)); serve(5, 166, 206, () => cup(0, 0, 18)); serve(6, 250, 236, () => bowl(0, 0, 15, '214,206,120')); serve(7, 200, lerp(228, 206, push), () => plate(0, 0, 27, t));
      [[lerp(-20, 34, sit), 232], [104, 254], [lerp(420, 366, sit), 232], [298, 256], [200, 258], [-90, 240], [490, 240]].forEach(([x, y]) => light(x, y, 7, LAMP, 1));
      // 有人开口说：这是献过祭的；他就把盘子推开
      if (t > 0.05) { for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(298, 256, 10 + q * 62, Math.PI * 0.94, Math.PI * 1.24); ink(FAIR, 0.95 * (1 - q) * t, 1.8); } ring(298, 256, 12, FAIR, t, 1.5); } if (push > 0.05) ring(200, 258, 12, LAMP, push, 1.4);
    },
    heart({ s, now }) {
      const H = 222, k = ramp(s, 1.6, 4.4), wild = 1 - k, x = lerp(372, 262, k); scene(H, 0.7, 0.5); // 那个人手边的一盏小灯，被风吹得快灭了；他走过去站在风口，替他挡着，火才立起来
      for (let n = 0; n < 34; n++) { const t = (now * 0.4 + n * 0.137) % 1, X = 560 - t * 860, y = 54 + (n * 41) % 170, lee = k > 0.3 && X < x + 6 ? 1 : 0, up = (y < 160 ? -1 : 0.4) * 26 * k * Math.exp(-(((X - x) / 60) ** 2)); if (lee && y > 96) continue; path([[X, y + up * 0.6], [X + 22, y - 3 + up], [X + 50, y + up * 0.7]]); ink(PALE, 0.7 * Math.sin(Math.PI * t), 1.5); }
      box(96, 206, 84, 10, '#5a4030', CLAY, 1, 1.4); seg(106, 216, 106, 242, CLAY, 1, 3.4); seg(170, 216, 170, 242, CLAY, 1, 3.4); lamp(142, 206, 1.9, now, 0); haze(104, 170, lerp(40, 120, k), lerp(0.5, 0.9, k), '244,176,96'); at(104, 189, -(0.75 + 0.35 * Math.sin(now * 7)) * wild, () => { const f = lerp(15, 52, k); flame(0, 0, f, f * 0.2, now * 5, '244,164,80', 1); flame(0, 0, f * 0.55, f * 0.11, now * 5 + 1, '255,240,200', 1); });
      light(56, 214, 11, TEAL, lerp(0.6, 1, k)); haze(x, 172, 90, 0.6, LAMP); light(x, 172, 17, LAMP, 1); for (let n = 0; n < 9; n++) { const q = 372 - n * 13; if (q > x + 18) { ell(q, 200, 2.4, 1.3); fill(`rgba(${LAMP},0.7)`); } } people([[330, 246, 3], [370, 240, 1], [-40, 244, 2], [450, 244, 3]], now, 0.6, 5);
    },
    glory({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 4.6); scene(H, 0.6, 0.5); haze(200, 34, 240, 0.9 * k); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU + now * 0.03, q = lerp(30, n % 2 ? 48 : 66, k); seg(200 + Math.cos(a) * 30, 40 + Math.sin(a) * 30, 200 + Math.cos(a) * q, 40 + Math.sin(a) * q, GOLD, 0.9 * k, 1.5); } light(200, 40, 20 * k, GOLD, k);
      // 吃的饼、喝的杯、手上的活：织机、犁、水罐，每一样上面都升起金光
      [44, 122, 200, 278, 356].forEach((x, i) => { const q = ramp(s, 0.6 + i * 0.5, 2.6 + i * 0.5); haze(x, 206, 52, 0.7 * q); for (let n = 0; n < 9; n++) { const t = (now * 0.22 + n / 9) % 1; if (t > q) continue; ell(lerp(x, 200, t * t * 0.9) + Math.sin(t * 7 + n) * 4, lerp(180, 66, t), 2.3, 2.3); fill(`rgba(255,226,158,${Math.sin(Math.PI * t)})`); } });
      loaf(34, 232, 1.8); loaf(56, 238, 1.8); cup(122, 238, 42); at(200, 236, 0, () => { for (const e of [-24, 24]) seg(e, 4, e, -48, CLAY, 1, 3.2); seg(-29, -46, 29, -46, CLAY, 1, 3.2); for (let n = 0; n < 11; n++) seg(-19 + n * 3.8, -44, -19 + n * 3.8, 0, FAIR, 0.8, 0.9); for (let n = 0; n < 8; n++) seg(-19, -42 + n * 2.7, 19, -42 + n * 2.7, n % 2 ? '206,120,120' : '120,160,214', 1, 2.2); for (let n = 0; n < 6; n++) { ell(-18 + n * 7.4, 3, 2.6, 3.4); fill('#6a4a34'); ink(CLAY, 1, 0.9); } }); at(278, 238, 0, () => { seg(-24, -4, 22, -20, CLAY, 1, 3.4); poly([[-20, -8], [-31, 8], [-10, 1]], '#8fa2cc', LAMP, 1, 1.4); seg(-18, -6, -26, -36, CLAY, 1, 3); }); jar(356, 240, 44, 1); jar(-60, 238, 52, 0.8); jar(460, 238, 52, 0.8); people([[84, 246, 1], [160, 248, 2], [240, 248, 3], [318, 248, 4], [8, 246, 5], [394, 246, 1]], now, 1, 5.4);
    },
    trip({ s }) {
      const H = 172, mv = ramp(s, 1.6, 3.6); scene(H, 0.95, 0.7); poly([[L, 262], [R, 262], [R, 188], [L, 188]], '#19264a', PALE, 0.6, 1.2); // 石头本来挡在路当中；先搬开，三群人才走得过去
      for (let n = 0; n < 30; n++) { ell(L + n * 42 + (n % 3) * 8, 196 + (n * 23) % 60, 3.4, 1.7); fill('#26365f'); ink(PALE, 0.4, 0.8); } house(66, H + 8, 60, 50, 0.9); temple(322, H + 8, 100, 82, 0.9); house(-120, H + 8, 76, 56, 0.6); house(540, H + 8, 76, 56, 0.6);
      [[196, LAMP], [218, '196,176,240'], [240, '255,226,158']].forEach(([y, c], i) => { for (let n = 0; n < 5; n++) { const x0 = 130 - n * 25 - i * 8 + ((n * 7 + i * 5) % 9) - 4, j = ((n * 5 + i * 3) % 7) - 3, x = lerp(x0 - 60, x0, ramp(s, 0, 1.6)) + ramp(s, 3.2, 7.2) * 216; light(x, y + j, 6, c, 1); for (let m = 1; m < 5; m++) { ell(x - m * 6, y + 6 + j, 1.6, 0.9); fill(`rgba(${c},${0.5 - m * 0.1})`); } } });
      rock(lerp(196, 214, mv), lerp(236, 274, mv), 72, 40, CLAY, '#4a4038'); paul(lerp(158, 172, mv), lerp(226, 256, mv), 8, s);
    },
    many({ s, now }) {
      const H = 176, k = ramp(s, 0.4, 6.4); scene(H, 0.9, 0.7); dawn(0.4 * k); haze(200, 226, 90 + 260 * k, 0.6 * k); // 他自己的光不往身上收，一圈圈给出去；远远近近的人都变成金的
      for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1; ell(200, 226, 20 + t * 300, 6 + t * 62); ink(ORANGE, 0.85 * (1 - t), 1.6); } CAMP.forEach(([x, y, t]) => { const d = Math.hypot(x - 200, (y - 226) * 2.4); if (d < 34) return; const q = cl(k * 5.4 - d / 72), yy = y + Math.sin(now + t) * 0.8, r = lerp(3.6, 5.2, q); light(x, yy, r, LAMP, 1 - q); light(x, yy, r, GOLD, q); }); paul(200, 226, 10, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
