// 《道德经》第 61 章的画面：从山里流下来的许多条河，都流进最低的那片大水；坡上乱跑的公马和水边安静的母马，最后公马自己走下来；大国的君主走下高城，去小国的门口；小国的人走到大国的门前，门开了；低下去的湖盆，两边的水都流进来；分粮食的大国，过桥来帮忙的小国；两个君主坐在一起，大的坐在低的那张席子上。没有情节，只画经文说的比喻和关系。
// 和前面各章同一套说法：王 = 紫光（第 17、30、60 章），百姓 = 蓝白光点，虚线 = 原来的样子（第 14、15 章）。
// 这一章自己的说法：大国的君主 = 大的紫光，小国的君主 = 小的紫光。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, KING, LEAF, STRAW, WARM, taoMore } from './tao-te-ching-60.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '大国要像江河的下游', set: 'delta', dur: 7.5, p: {} },
  { at: '雌性总是靠安静', set: 'horses', dur: 7, p: {} },
  { at: '安静地把自己放在下面', set: 'horses', dur: 7, p: { next: 1 } },
  { at: '大国对小国放低身段', set: 'visit', dur: 8, p: {} },
  { at: '小国对大国放低身段', set: 'gate', dur: 8, p: {} },
  { at: '有的（大国）放低身段', set: 'basin', dur: 8, p: {} },
  { at: '把别人聚拢来养着', set: 'feed', dur: 8, p: {} },
  { at: '加入进来侍奉别人', set: 'join', dur: 8, p: {} },
  { at: '大的那一方更应该放低自己', set: 'mats', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const sets = (K0) => {
  const K = taoMore(K0);
  const { g, at, ell, fill, hills, horse, ink, light, path, seg, sky, haze, ground, tufts, dashed, man, shape, box, shade, house, bush, sides, tree, king, town, field, bale, river, sprout, mat, bowl, boat, folk } = K;
  const { rammed, thatch } = taoFolk(K);
  const slope = (x) => 156 + 84 * ease(cl((x - 112) / 90)); // 左边高，右边低
  const steed = (x, y, k, t, dir, coat) => at(x, y, 0, () => { g.scale(dir, 1); g.beginPath(); g.rect(-70, -66.4 * k, 140, 90); g.clip(); /* 不要头上的羽毛 */ horse(0, 0, k, t, 1, coat); });

  return {
    // 许多条河从山里流下来，流进最低的那片大水
    delta({ s, now, half }) {
      sky(); hills(118, L, R, 1); ground(118); tufts(130, 200, half, 0.3); const k = ramp(s, 0.2, 5.4);
      [[[-250, 118], [-190, 160], [-60, 200], [60, 262]], [[20, 118], [44, 146], [30, 176], [90, 206], [120, 262]], [[118, 118], [108, 146], [142, 176], [150, 206], [174, 262]], [[210, 118], [226, 148], [200, 176], [212, 206], [204, 262]], [[300, 118], [280, 146], [300, 176], [262, 204], [242, 262]], [[384, 118], [366, 148], [380, 172], [320, 206], [290, 262]], [[640, 118], [580, 160], [460, 200], [340, 262]]].forEach((p, n) => river(p, 3, 17, now, cl(k * 1.25 - (n % 3) * 0.09)));
      for (const [x, y, z] of [[66, 164, 0.5], [172, 156, 0.46], [250, 170, 0.5], [336, 160, 0.48], [-120, 176, 0.6], [520, 176, 0.6]]) house(x, y, z);
      const f = ramp(s, 3, 6.4), w = lerp(60, 176, f); ell(200, 262, w * 1.5, 42 * lerp(0.8, 1, f)); fill('#28518c'); ink(LAMP, 1, 1.6); haze(200, 258, 110 * f, 0.5 * f, GOLD, 2); for (let n = 0; n < 16; n++) { const x = 200 + (((n * 0.618) % 1) - 0.5) * w * 2.2, y = 236 + (n % 6) * 8; g.beginPath(); g.moveTo(x - 12, y); g.quadraticCurveTo(x, y - 4 - Math.sin(now * 1.5 + n), x + 12, y); ink(LAMP, 0.6, 1.1); } boat(158, 254 + Math.sin(now), 0.62); boat(258, 268 + Math.sin(now + 2), 0.78);
    },
    // 公马在坡上来回跑；母马在低处的水边一动不动。next：公马走下来，停在她旁边
    horses({ s, now, B, half }) {
      const k = B.p.next, t = k ? 7 : s; sky(); hills(156, L, R, 0.9); const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, slope(x) + 6]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#111a33'); path(pts); ink(PALE, 0.9, 1.3); for (let n = 0; n < 60; n++) { const x = L + n * 21 + (n % 3) * 7; if (Math.abs(x - 200) < half + 10) for (const d of [-0.5, 0, 0.5]) seg(x, slope(x) + 16 + (n % 4) * 9, x + d * 6, slope(x) + 9 + (n % 4) * 9, LEAF, 0.55, 0.9); }
      ell(376, 268, 128, 20); fill('#28518c'); ink(LAMP, 1, 1.4); for (let n = 0; n < 5; n++) seg(290 + n * 30, 262 + (n % 2) * 9, 310 + n * 30, 262 + (n % 2) * 9, LAMP, 0.6, 1); haze(330, 216, 80, 0.4);
      const w = t * 1.8, X0 = 62 + Math.sin(w) * 58, d0 = Math.cos(w) >= 0 ? 1 : -1, u = k ? ramp(s, 0.8, 5.2) : 0, X = lerp(X0, 222, u), dir = k && s > 0.6 ? 1 : d0;
      if (!k) for (let n = 1; n < 6; n++) { const x = X - d0 * (24 + n * 11); ell(x, slope(x) + 2 - n * 1.5, 5 + n, 3 + n * 0.6); fill(`rgba(${CLAY},${0.32 - n * 0.045})`); }
      steed(X, slope(X) + 8, 0.98, k ? 49 + u * 13.83 : t * 7, dir, ['#5a3f3a', CLAY, '90,63,58']); steed(330, 250, 0.98, 0, 1, ['#3d4c7c', LAMP, '61,76,124']);
    },
    // 大国的君主走下高城，走到小国的门口；小国的人都走出来
    visit({ s, now, half }) {
      field(168, half); sides(180, 1.1); const k = ramp(s, 0.6, 4.4), m = ramp(s, 4, 6.6); shape([[-6, 246], [14, 206], [176, 206], [204, 246]], '#232c4c', PALE, 0.9, 1.3); for (let n = 1; n < 4; n++) seg(14 - n * 5, 206 + n * 10, 176 + n * 7, 206 + n * 10, PALE, 0.25, 0.8); town(92, 208, 1.08, 1, now); town(334, 226, 0.62, lerp(0.4, 1, m), now);
      g.beginPath(); g.moveTo(96, 210); g.quadraticCurveTo(180, 274, 330, 228); ink(CLAY, 0.55, 5); dashed(() => { ell(92, 142, 8, 8); ink(KING, 0.9 * k, 1.4); }, [3, 3]);
      const x = (1 - k) ** 2 * 94 + 2 * k * (1 - k) * 180 + k * k * 286, y = (1 - k) ** 2 * lerp(142, 204, ramp(k, 0, 0.15)) + 2 * k * (1 - k) * 274 + k * k * 246; king(x, y - 6, 10); if (k > 0.1) bale(x - 17, y + 6, 13, 10, 0.9);
      [[322, 250], [340, 256], [358, 248], [330, 268], [350, 272], [308, 264]].forEach(([a, b], n) => { const q = cl(m * 1.6 - n * 0.1); if (q > 0) man(lerp(334, a, q), lerp(222, b, q), 5, q); }); if (m > 0) king(lerp(334, 312, m), lerp(222, 242, m), 6, m); haze(312, 250, 70, 0.6 * m);
    },
    // 小国的君主和百姓走到大国的城门前；门开了，里面的光照出来
    gate({ s, now, half }) {
      field(186, half); sides(196, 1.2); const go = ramp(s, 0.2, 3.4), open = ramp(s, 3, 5), into = ramp(s, 4.6, 7.4), gx = 232, gy = 236; town(gx, gy, 1.75, 1, now); box(gx - 14, gy - 42, 28, 42, open > 0.1 ? `rgba(255,220,146,${0.85 * open})` : '#120f1c', CLAY, 1, 1.4); for (const e of [-1, 1]) { const w = 14 * lerp(1, 0.22, open); box(e < 0 ? gx - 14 : gx + 14 - w, gy - 42, w, 42, '#5b4538', CLAY, 1, 1.2); } if (open > 0.05) { g.save(); g.globalAlpha = 0.4 * open; path([[gx - 12, gy], [gx + 12, gy], [gx + 50, gy + 50], [gx - 70, gy + 50]]); g.closePath(); fill(`rgba(${GOLD},0.8)`); g.restore(); }
      [[0, 0], [-20, 8], [-22, -8], [-42, 3], [-60, 10], [-62, -6]].forEach(([dx, dy], n) => { const x1 = lerp(24, 184, go) + dx, y1 = 262 + dy, q = n && n < 4 ? cl(into * 1.7 - n * 0.2) : 0, x = lerp(x1, gx - 4 + n * 3, q), y = lerp(y1, 226, q); if (n) man(x, y - Math.abs(Math.sin(now * 3 + n)) * (go < 1 ? 2 : 0), 5.2, 1 - 0.35 * q); else king(lerp(x1, 206, into), lerp(268, 256, into), 6); if (n % 2) K.jar(x + 9, y + 8, 14, 0.9 * (1 - q)); }); king(lerp(gx, 250, open), lerp(222, 252, ramp(s, 4.4, 6)), 10, open);
    },
    // 湖盆低下去，两边高处的水都流进来
    basin({ s, now }) {
      sky(); hills(150, L, R, 0.9); const k = ramp(s, 0.4, 3), f = ramp(s, 3, 7.4), y0 = 184, bot = lerp(y0 + 4, 272, k), lvl = lerp(272, 214, f), dip = (x) => { const u = Math.abs(x - 200) / 100; return u >= 1 ? y0 : y0 + (bot - y0) * Math.sqrt(1 - u ** 2.6) + Math.sin(x * 0.21) * 1.6 * k * (1 - u); }, wide = (y) => { let x = 100; while (x > 4 && dip(200 + x) < y) x -= 2; return x; }, edge = (e, y) => 200 + e * (y <= y0 ? 100 : wide(y)), land = []; for (let x = 98; x <= 302; x += 4) land.push([x, dip(x)]); shape([[L, y0], ...land, [R, y0], [R, 700], [L, 700]], '#1b2546', PALE, 0.95, 1.5);
      for (let n = 0; n < 60; n++) { const x = L + n * 21, y = 204 + ((n * 37) % 80); if (Math.abs(x - 200) > 112) { ell(x, y, 5, 2.4); ink(CLAY, 0.4, 0.9); } } dashed(() => seg(106, y0, 294, y0, PALE, 0.9 * k, 1.6), [6, 6]);
      if (f > 0.01) { const a = edge(-1, lvl), b = edge(1, lvl); shape([[a, lvl], ...land.filter(([x]) => x > a && x < b), [b, lvl]], '#28518c', LAMP, 1, 1.4); haze(200, lvl + 20, 80 * f, 0.5 * f); for (let n = 0; n < 6; n++) { const y = lvl + 9 + n * 8; if (y < 266) seg(162 + ((n * 23) % 40), y, 186 + ((n * 23) % 40) + Math.sin(now + n) * 4, y, LAMP, 0.6, 1.1); } }
      for (const e of [-1, 1]) { const far = 200 + e * 640, lip = edge(e, y0), w = ramp(k, 0.3, 1); g.beginPath(); g.moveTo(far, y0 - 8); g.lineTo(lip, y0 - 8); g.lineTo(lip, y0); g.lineTo(far, y0); g.closePath(); fill('#28518c'); seg(far, y0 - 8, lip, y0 - 8, LAMP, 1, 1.5); for (let n = 0; n < 16; n++) { const x = lip + e * ((1 - ((n / 16 + now * 0.06 * w) % 1)) * 300); seg(x, y0 - 4, x + 12, y0 - 4, LAMP, 0.6, 1); } if (w > 0) { const end = lerp(y0 - 8, f > 0 ? lvl : 270, w), xb = lip - e * 26; g.beginPath(); g.moveTo(lip, y0 - 8); g.quadraticCurveTo(xb + e * 2, y0 - 6, xb, end); g.lineTo(xb + e * 11, end); g.quadraticCurveTo(xb + e * 12, y0 + 4, lip, y0); g.closePath(); fill('#5b8fd0'); ink(LAMP, 1, 1.3); for (let n = 0; n < 5; n++) { const y = lerp(y0, end, (n / 5 + now * 0.7) % 1); seg(xb + e * 5, y, xb + e * 5, Math.min(end, y + 8), LAMP, 0.9, 1.2); } if (w > 0.95) for (let n = 0; n < 5; n++) { const u = (now * 0.9 + n * 0.2) % 1; ell(xb + e * 5 + (n - 2) * 7 * u, end - Math.sin(u * Math.PI) * 10, 1.6, 1.6); fill(`rgba(${LAMP},${1 - u})`); } } }
      house(40, y0 - 9, 0.7); house(352, y0 - 9, 0.7); bush(-60, y0 - 9, 0.8); bush(470, y0 - 9, 0.8);
    },
    // 大国的粮仓门口，粮食一碗一碗分给走过来的人
    feed({ s, now, half }) {
      field(180, half); sides(190, 1.2); const X = 96; shade(X, 238, 82, 8); for (const e of [-48, -16, 16, 48]) box(X + e - 4, 220, 8, 18, '#5b4538', CLAY); box(X - 58, 150, 116, 72, '#3a3345', CLAY, 1, 1.6); for (let n = 1; n < 6; n++) seg(X - 58, 150 + n * 12, X + 58, 150 + n * 12, CLAY, 0.3, 0.9); thatch(X - 74, X + 74, X - 44, X + 44, 152, 112); box(X - 20, 172, 40, 50, '#8a6c3c', CLAY); for (let n = 0; n < 40; n++) { ell(X - 17 + (n % 9) * 4.2, 177 + Math.floor(n / 9) * 9 + (n % 2) * 3, 1.9, 1.4); fill(`rgb(${STRAW})`); }
      g.beginPath(); g.moveTo(120, 256); g.quadraticCurveTo(142, 216, 156, 214); g.quadraticCurveTo(172, 216, 194, 256); g.closePath(); fill('#a8854a'); ink(WARM, 1, 1.5); for (let n = 0; n < 34; n++) { const u = ((n * 0.618) % 1) - 0.5, v = n / 34; ell(156 + u * 62 * v, 218 + v * 36, 1.6, 1.3); fill(`rgba(${WARM},0.8)`); } king(156, 200, 10);
      [[226, 222], [262, 212], [300, 220], [340, 214], [236, 256], [276, 250], [316, 258], [356, 250]].forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.25, 2.6 + n * 0.3), f = ramp(s, 2.6 + n * 0.35, 3.8 + n * 0.35), X1 = lerp(x + 190, x, q), Y1 = y + Math.sin(now * 1.7 + n) * 0.8; man(X1, Y1, 6); bowl(X1, Y1 + 22, 20, f > 0.4 ? `rgb(${STRAW})` : '#120f1c'); if (f > 0 && f < 1) for (let j = 0; j < 4; j++) { const u = cl(f * 1.3 - j * 0.1); ell(lerp(172, X1, u), lerp(220, Y1 + 12, u) - Math.sin(u * Math.PI) * 26, 2, 1.7); fill(`rgb(${WARM})`); } if (f > 0.5) haze(X1, Y1 + 12, 26, 0.4 * f); });
    },
    // 小国的人带着东西，从桥上走过来，和大国的人一起在田里干活
    join({ s, now, half }) {
      field(160, half); town(100, 184, 0.86, 1, now); town(352, 176, 0.42, 1, now); river([[268, 160], [262, 190], [276, 230], [266, 270], [280, 340]], 18, 46, now); box(236, 214, 72, 15, '#5b4538', CLAY, 1, 1.4); for (let x = 243; x < 306; x += 8) seg(x, 214, x, 229, CLAY, 0.6, 0.9); for (let r = 0; r < 4; r++) seg(-420, 208 + r * 19, 226 - r * 2, 208 + r * 19, CLAY, 0.55, 1.2); const up = ramp(s, 3.6, 7.6); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) { const x = -330 + n * 21 + r * 7; if (x < 222) sprout(x, 224 + r * 19, 15, lerp(0.35, 1, up)); }
      const hoe = (x, y, a, n) => { const d = Math.max(0, Math.sin(now * 2.4 + n)) * 0.5; at(x + 5, y + 2, 0.8 - d, () => { seg(0, 7, 0, -26, CLAY, a, 2); shape([[-1, -27], [12, -25], [12, -21], [-1, -22]], '#8c98bc', LAMP, a, 1); }); };
      [[40, 214], [92, 252], [150, 212]].forEach(([x, y], n) => { hoe(x, y, 1, n); man(x, y, 6); }); king(196, 200, 10); [[66, 234], [122, 232], [176, 250], [204, 232], [12, 252]].forEach(([tx, ty], n) => { const q = cl(ramp(s, 0.1, 6.4) * 1.5 - n * 0.12), a = Math.min(1, q * 2), b = Math.max(0, q * 2 - 1), x = lerp(lerp(346 + n * 9, 238, a), tx, b), y = lerp(lerp(196 + (n % 2) * 6, 216, a), ty, b); if (b < 0.6) K.jar(x + 9, y + 7, 15, 1); else hoe(x, y, ramp(b, 0.7, 1), n + 3); man(x, y, 5.4); }); const q = ramp(s, 0.3, 4); king(lerp(372, 220, q), lerp(200, 208, q), 6);
    },
    // 大国的君主走下高台，坐到低的席子上；小国的君主坐在对面，两边的灯都亮着
    mats({ s, now, half }) {
      field(178, half); sides(190, 1.2); town(50, 196, 0.8, 1, now); town(362, 196, 0.46, lerp(0.4, 1, ramp(s, 4, 6.4)), now); shade(200, 270, 128, 12); const dn = ramp(s, 1, 4.6); rammed(130, 249, 215, 122, 114); rammed(130, 215, 198, 96, 90); shape([[244, 240], [252, 222], [330, 222], [338, 240]], '#33406a', PALE, 1, 1.3); mat(292, 222, 62); mat(188, 264, 72); dashed(() => { ell(130, 186, 10, 10); ink(KING, dn, 1.5); }, [3.5, 3.5]);
      bowl(238, 268, 22); bowl(262, 264, 18); const f = ramp(s, 4.4, 6.4); haze(236, 244, 90, 0.7 * f); king(lerp(130, 188, dn), lerp(184, 252, dn) - Math.sin(dn * Math.PI) * 6, 11); king(292, 208, 7); folk([[84, 262], [104, 274], [66, 276], [124, 262]], now, 5.4); folk([[346, 256], [362, 268], [330, 270]], now, 5);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
