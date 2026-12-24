// 《道德经》第 76 章的画面：拿着长丝带转的人，和灯灭以后又直又硬的丝带；风来就弯下腰、风过又站起来的草和小树，和干了以后一吹就断的同一片草；硬的枯枝、裂开的土和软的水、芽、柳条；冲进烂泥里动不了的军队；长硬了被砍倒的大树和旁边没人动的柳树；从粗硬的树根一直看到最高处的嫩叶。没有情节，只画经文说的关系。
// 和前面各章同一套说法：看得见的人 = 蓝白光点；拿兵器去打人的 = 红光点（第 30 章）；死了的 = 只剩一圈（第 31、50 章）；活着的那股力 = 在东西里面走的金光。
// 这一章自己的说法：人的身体 = 一条长丝带，活着会弯会飘，死了又直又硬。共用的布景在第 72 章的 way(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, BRONZE, CLAY, LEAF, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { TREE } from './tao-te-ching-48.js';
import { START0, way } from './tao-te-ching-72.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '身体柔软', set: 'body', dur: 7, p: {} },
  { at: '死了就变得僵硬', set: 'body', dur: 7, p: { next: 1 } },
  { at: '活着的时候柔软脆嫩', set: 'grass', dur: 7.5, p: {} },
  { at: '死了就干枯了', set: 'grass', dur: 7.5, p: { next: 1 } },
  { at: '柔弱的属于活的一类', set: 'kinds', dur: 8, p: {} },
  { at: '军队逞强就打不赢', set: 'mud', dur: 8, p: {} },
  { at: '树木长硬了就会', set: 'fell', dur: 8, p: {} },
  { at: '柔弱的处在上面', set: 'crown', dur: 8.5, p: {} },
];
const START = START0(BEATS);
const GRASS = (() => { const q = seeded(7601); return Array.from({ length: 210 }, () => [L + q() * (R - L), 206 + q() * 70, 26 + q() * 30, q(), 0.35 + q() * 0.4]).sort((a, b) => a[1] - b[1]); })();
const SAPS = [[78, 222, 1], [206, 232, 1.25], [324, 220, 1.05], [-70, 226, 1.1], [-230, 224, 1], [470, 226, 1.1], [640, 224, 1]];
const RANKS = (() => { const q = seeded(7607), out = []; for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) out.push([n * 38 + (r % 2) * 17 + q() * 7, 208 + r * 20 + q() * 5, q(), r]); return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K0) => {
  const K = way(K0);
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, haze, fade, man, shape, box, shade, mix, gaze, field, ground, tufts, soldier, sides, daylight, sun, bird, tread } = K;
  const { clump } = taoFolk(K);
  /** 柳树：软软垂下来的枝条 */
  const willow = (x, y, z, now, gold = 0) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-7, -40, 0, -78); ink(BARK, 1, 6); for (const [dx, dy] of [[-22, -92], [20, -94], [2, -100]]) { g.beginPath(); g.moveTo(-1, -70); g.quadraticCurveTo(dx * 0.4, dy + 6, dx, dy); ink(BARK, 1, 3); } for (let n = 0; n < 15; n++) { const t = (n - 7) / 7, x0 = t * 32, y0 = -96 + Math.abs(t) * 10 - (n % 2) * 4, len = 52 + ((n * 7) % 5) * 6, w = (u) => Math.sin(now * 1.3 + n * 0.5 + u * 2.4) * 9 * u * u + t * 14 * u, pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([x0 + w(u), y0 + len * u]); path(pts); ink(LEAF, 0.95, 1.4); for (let m = 2; m < 11; m++) { const [px, py] = pts[Math.min(10, m)]; ell(px + (m % 2 ? 2.6 : -2.6), py, 1.4, 4, m % 2 ? -0.5 : 0.5); fill(`rgba(${LEAF},0.9)`); } if (gold && n % 3 === 0) { const u = (now * 0.3 + n * 0.17) % 1; light(x0 + w(u), y0 + len * u, 2.2, GOLD, gold * Math.sin(Math.PI * u)); } } });
  const axe = (x, y, rot, z = 1) => at(x, y, rot, () => { g.scale(z, z); seg(0, 6, 0, -34, CLAY, 1, 3.6); g.beginPath(); g.moveTo(4, -35); g.lineTo(-10, -36); g.lineTo(-19, -40); g.quadraticCurveTo(-23, -30, -19, -20); g.lineTo(-10, -24); g.lineTo(4, -25); g.closePath(); fill('#7f9a90'); ink(BRONZE, 1, 1.6); });
  const wind = (x, y0, y1, a) => { if (a <= 0.02) return; for (let n = 0; n < 7; n++) { const y = lerp(y0, y1, n / 6), X = x - 60 - ((n * 31) % 50); g.beginPath(); g.moveTo(X - 74, y + 4); g.bezierCurveTo(X - 40, y - 9, X - 10, y + 9, X + 34, y - 2); ink(LAMP, a * 0.8, n % 2 ? 1.1 : 1.8); } };

  return {
    // 光点带着长丝带转；next：光灭了只剩一圈，丝带又直又硬
    body({ s, now, B, half }) {
      const k = B.p.next, e = k ? ramp(s, 0.6, 3.6) : 0; field(206, half); sides(216, 1.1); const X = lerp(200 + Math.sin(now * 0.7) * 52, 200, e), Y = lerp(140 + Math.sin(now * 1.4) * 24, 186, e); shade(200, 246, 150 * e, 7); const flat = (u, d) => 238 + d * u * 17 + (() => { const J = [0, 3.4, -2, 3, -3.4, 2, -1.6, 0], v = u * 6.99, m = Math.floor(v); return lerp(J[m], J[m + 1], v - m); })() * d;
      // 两条长丝带，一边一条：近的一头在光点手里
      for (const d of [-1, 1]) { const pts = []; for (let n = 0; n <= 40; n++) { const u = n / 40, a = (0.9 + 0.7 * Math.sin(now * 0.8 + d)) * u; pts.push([lerp(X + d * (10 + Math.cos(a) * 132 * u), X + d * 138 * u, e), lerp(Y + Math.sin(a) * 74 * u - Math.sin(u * 7 - now * 3 + d) * 17 * u, flat(u, d), e)]); }
        const side = (m) => pts.map(([a, b], n) => { const w = lerp(3 + 8 * (n / 40), 7.5 + (n > 37 ? [1.6, -1.4, 1][n - 38] * m : 0), e) * m, [p, q] = pts[Math.min(40, n + 1)], [t, v] = pts[Math.max(0, n - 1)], len = Math.hypot(p - t, q - v) || 1; return [a - ((q - v) / len) * w, b + ((p - t) / len) * w]; }), A = side(1), C = side(-1); path([...A, ...[...C].reverse()]); g.closePath(); fill(`rgba(${mix('150,62,88', '74,70,84', e)},0.95)`); ink(mix('244,168,184', '160,156,170', e), 1, 1.6); path(pts.slice(3)); ink(mix('244,168,184', '160,156,170', e), 0.45, 1); for (const n of [6, 12, 18, 23, 29, 34]) if (e > 0.1) seg(...A[n], C[n][0] + (n % 4 ? 5 : -4), C[n][1], '160,156,170', 0.8 * e, 1.2); }
      const out = k ? ramp(s, 2.2, 4) : 0; haze(X, Y, 46, 0.5 * (1 - out), LAMP); man(X, Y, 9 * (1 - 0.1 * out), 1 - out); ring(X, Y, 8.4, LAMP, 0.95 * out, 2);
    },
    // 风来了弯下腰，风过了站起来；next：干了，风一来就断
    grass({ s, now, B, half }) {
      const k = B.p.next, dry = k ? ramp(s, 0, 2.2) : 0; field(184, half); const gx = k ? lerp(-160, 700, cl((s - 2.4) / 3.4)) : 0, P0 = 460, off = (now * 105) % P0; if (k) wind(gx, 128, 232, ramp(s, 2.4, 2.9) * (1 - ramp(s, 5.2, 5.8))); else for (let m = -2; m < 4; m++) wind(m * P0 + off, 118, 226, 1); const push = (x) => { if (k) return s > 2.4 ? Math.exp(-(((x - gx + 60) / 95) ** 2)) : 0; const d = ((((x - off + 60 + P0 / 2) % P0) + P0) % P0) - P0 / 2; return Math.exp(-((d / 90) ** 2)); }; // 风的力气
      const c = mix(LEAF, '196,162,100', dry);
      const saps = () => SAPS.forEach(([x, y, z], i) => { if (Math.abs(x - 200) > half + 30) return; const f = push(x), b = (dry ? f * 0.16 : f * 0.95) + Math.sin(now * 1.2 + i) * 0.04, br = dry ? ramp(gx, x - 20, x + 50) * (k ? 1 : 0) : 0, h = 82 * z, P = (u) => [x + Math.sin(b * u * 1.2) * h * u * 0.86, y - Math.cos(b * u) * h * u], stem = (a, d) => { const o = []; for (let u = a; u <= d + 0.001; u += 0.05) o.push(P(u)); path(o); ink(mix('178,206,150', '176,150,110', dry), 1, 3.6 * z); }, leaves = (a) => { for (let n = 0; n < 11; n++) { const u = 0.34 + n * 0.066; if ((a && u > 0.5) || (!a && u <= 0.5) || (dry > 0.5 && n % 3 === 1)) continue; const [px, py] = P(Math.min(1, u)), e = n % 2 ? 1 : -1; at(px, py, e * (0.95 - 0.35 * dry * -e) + b * 0.8, () => { ell(0, -9 * z, 3.8 * z * (1 - 0.45 * dry), 10 * z); fill(`rgba(${c},0.92)`); }); } }; stem(0, 0.5); leaves(true); const [mx, my] = P(0.5); at(mx, my, br * 2.25, () => { g.translate(-mx, -my); stem(0.5, 1); leaves(false); }); if (br > 0.2) for (const d of [-1, 0, 1]) seg(mx + d * 2, my, mx + d * 3, my - 6, WARM, br, 1.2); });
      let done = false; for (const [x, y, h, o, cutAt] of GRASS) { if (!done && y > 230) { saps(); done = true; } if (Math.abs(x - 200) > half + 10) continue; const f = push(x), br = k && o > 0.2 ? ramp(gx, x - 20, x + 40) : 0, lean = dry > 0.5 ? f * 5 : f * h * 0.95, tx = x + (o - 0.5) * 9 + lean + Math.sin(now * 1.4 + x) * 1.5, ty = y - h * (1 - 0.42 * f * (1 - dry)); if (br < 0.05) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * 0.16, y - h * 0.62, tx, ty); ink(c, 0.95, 2); } else { const hx = lerp(x, tx, cutAt * 0.6), hy = lerp(y, ty, cutAt); seg(x, y, hx, hy, c, 0.95, 2); const a = -Math.PI / 2 + br * (1.5 + o * 1.1), lie = o > 0.55 ? br : 0, w = h * (1 - cutAt), fx = lerp(hx, x + 14 + o * 14, lie), fy = lerp(hy, y + 2, lie); seg(fx, fy, fx + Math.cos(a) * w, lerp(fy + Math.sin(a) * w, y + 3 + (o - 0.7) * 8, lie), c, 0.95, 2); } }
    },
    // 左：枯枝和干裂的土，没有光；右：水、芽、柳条，金光在里面走
    kinds({ s, now, half }) {
      sky(); hills(190, L, R, 0.7); ground(190); const a = ramp(s, 0.4, 3); g.fillStyle = '#39313a'; g.fillRect(L, 190, 180 - L, 500); seg(L, 190, 180, 190, CLAY, 0.7, 1.4);
      const q = seeded(7611); for (let r = 0; r < 5; r++) for (let n = 0; n < 15; n++) { const x = 176 - n * 40 - q() * 14, y = 198 + r * 20 + q() * 6; path([[x, y], [x - 12 - q() * 8, y + 5], [x - 20, y + 14 + q() * 5]]); ink('8,8,18', 0.95, 2.2); path([[x - 12, y + 5], [x - 26 - q() * 8, y + 1]]); ink('8,8,18', 0.9, 1.6); }
      const snap = ramp(s, 3.4, 4.4); at(92, 236, 0, () => { const b = '142,136,146'; seg(0, 0, 4, -58, b, 1, 7); seg(4, -58, -4, -108, b, 1, 4.6); seg(3, -52, -34, -88, b, 1, 3.6); seg(-22, -76, -38, -76, b, 1, 2); seg(-2, -90, -20, -122, b, 1, 2.4); at(lerp(4, 34, snap), lerp(-62, -4, snap * snap), 1.1 * snap, () => { seg(0, 0, 38, -34, b, 1, 3.8); seg(20, -18, 22, -44, b, 1, 2.2); seg(30, -27, 48, -26, b, 1, 1.8); }); }); for (const x of [-60, -190, -320]) at(x, 236, 0, () => { seg(0, 0, 2, -60, '142,136,146', 1, 5); seg(2, -40, -24, -78, '142,136,146', 1, 3); seg(2, -56, 22, -92, '142,136,146', 1, 3); });
      K.stream((y) => 206 - (y - 190) * 0.12, (y) => 262 + (y - 190) * 0.25 + Math.sin(y * 0.06) * 6, 190, 330, now, 1); for (let n = 0; n < 6; n++) { const u = (now * 0.2 + n / 6) % 1; light(232 + Math.sin(n * 2.4) * 16 + u * 6, 194 + u * 88, 2.8, GOLD, a * Math.sin(Math.PI * u)); }
      willow(334, 232, 1.24, now, a); willow(520, 232, 1.2, now, a); willow(690, 232, 1.2, now, a); at(284, 254, 0, () => { const h = 0.6 + 0.4 * a, w = Math.sin(now * 1.5) * 2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-3, -16 * h, w, -34 * h); ink(LEAF, 1, 3); for (const e of [-1, 1]) at(w, -33 * h, e * 0.95, () => { ell(0, -10 * h, 5, 12 * h); fill('#5da083'); ink(LEAF, 1, 1.2); }); haze(0, -26, 34, 0.7 * a); const u = (now * 0.4) % 1; light(w * u, -34 * h * u, 2.6, GOLD, a * Math.sin(Math.PI * u)); });
    },
    // 红色的军队直直冲过来，对面的人让开，军队冲进烂泥里
    mud({ s, now, half }) {
      field(180, half); sides(190, 1); const go = ramp(s, 0.4, 3.8), sink = ramp(s, 3.8, 6), part = ramp(s, 1.2, 2.8); g.beginPath(); for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU, r = 1 + 0.05 * Math.sin(t * 4 + 1) + 0.04 * Math.sin(t * 7); g.lineTo(272 + Math.cos(t) * 122 * r, 232 + Math.sin(t) * 40 * r); } g.closePath(); fill('#42352f'); ink(CLAY, 0.95, 1.6); for (let n = 0; n < 13; n++) { const x = 176 + ((n * 47) % 190), y = 206 + ((n * 23) % 54), w = 13 + (n % 3) * 5; ell(x, y, w, 3.6, 0, 0.1, Math.PI - 0.1); ink('150,122,100', 0.7, 1.2); } for (let n = 0; n < 5; n++) { const u = (now * 0.4 + n / 5) % 1; ell(196 + n * 38, 218 + (n % 3) * 15, 2 + u * 5, 1 + u * 3); ink(CLAY, 1 - u, 1.2); }
      for (let n = 0; n < 9; n++) { const up = n % 2, X = lerp(136 + (n % 3) * 15, up ? 178 + n * 25 : 170 + n * 26, part), Y = lerp(200 + n * 7, up ? 180 : 281, part); man(X, Y, 5.4); }
      for (const [dx, y, o, r] of RANKS) { const x = lerp(-150 + dx, 188 + dx, go), d = sink * 13, tilt = lerp(0.42, (o - 0.5) * 1.9, sink); fade(1 - 0.35 * sink, () => { K.spear(x + 7, y + 9 + d, 46, tilt, r % 2 ? 1 : 0); }); if (go > 0 && go < 1) seg(x - 12, y + 2, x - 27, y + 3, RED, 0.6, 1.4); man(x, y - 1 - Math.abs(Math.sin(now * 8 + o * 6)) * 2.6 * (1 - sink), 5.8 - 1.2 * sink, 1 - 0.2 * sink, RED); if (sink > 0.05) { shape([[x - 11, y + 5], [x - 4, y + 3], [x + 5, y + 4.5], [x + 12, y + 3], [x + 10, y + 13], [x - 9, y + 14]], '#42352f', '66,53,47', sink, 0.6); seg(x - 13, y + 6, x - 6, y + 4, '150,122,100', sink, 1.3); seg(x + 6, y + 5, x + 14, y + 4, '150,122,100', sink, 1.3); } }
    },
    // 又粗又硬的树被砍倒，细细的柳树没有人动
    fell({ s, now, half }) {
      field(188, half); sides(198, 1.1); const cut = ramp(s, 0.2, 4), down = ramp(s, 4.2, 5.8) ** 2, X = 208, Y = 240; shade(X, Y + 2, 40, 6); willow(338, 236, 0.92, now);
      const top = () => { shape([[-17, 0], [-13, -60], [-12, -124], [12, -124], [14, -60], [17, 0]], '#5a4440', BARK, 1, 1.8); for (let n = 0; n < 12; n++) seg(-9 + (n % 4) * 6, -8 - n * 9, -8 + (n % 4) * 6, -16 - n * 9, BARK, 0.5, 1.2); for (const [a, b, c, d] of [[-6, -112, -44, -146], [6, -112, 42, -150], [0, -120, 0, -164], [-24, -130, -50, -128], [22, -130, 52, -130]]) seg(a, b, c, d, BARK, 1, 5); for (const [cx, cy, r] of [[-44, -142, 26], [44, -144, 26], [-20, -162, 28], [22, -164, 28], [0, -146, 28], [0, -182, 23]]) clump(cx, cy, r * 1.04, cx + cy + 300); };
      shape([[X - 19, Y - 26], [X + 18, Y - 26], [X + 24, Y + 2], [X - 25, Y + 2]], '#5a4440', BARK, 1, 1.8); at(X, Y - 26, -1.42 * down, top); if (down > 0.3) { ell(X, Y - 26, 18, 6); fill('#a98459'); ink(WARM, down, 1.6); for (const r of [12, 7, 3]) { ell(X, Y - 26, r, r / 3); ink(CLAY, down * 0.8, 1); } }
      if (down < 0.05) { const w = 24 * cut; path([[X - 18, Y - 33], [X - 18 + w, Y - 26], [X - 18, Y - 18]]); g.closePath(); fill('#c49a68'); ink(WARM, 1, 1.4); }
      const go = 1 - ramp(s, 4, 4.8); for (const [ax, ay, e, ph] of [[X - 48, Y - 12, 1, 0], [X + 48, Y - 2, -1, 2.4]]) { const w = (0.5 + 0.5 * Math.sin(now * 6 + ph)) * go, xx = ax + (1 - go) * (e > 0 ? -4 : 20) ; at(xx, ay + (1 - go) * 24, 0, () => { g.scale(-e, 1); axe(0, -2, lerp(-0.1, -1.15, w) + (1 - go) * 0.2, 0.95); }); man(xx, ay + (1 - go) * 24, 7); if (w > 0.85 && e > 0) for (let n = 0; n < 4; n++) seg(X - 22, Y - 27, X - 32 - n * 3, Y - 42 + n * 9, WARM, 0.95, 1.8); }
      for (let n = 0; n < 12; n++) if (n / 12 < cut) { ell(X - 34 - ((n * 13) % 34), Y + 4 + ((n * 7) % 12), 4, 2, n); fill('#c49a68'); }
    },
    // 从粗硬的树根往上看，最高的地方是刚长出来的嫩叶
    crown({ s, now, half }) {
      const up = ramp(s, 1.4, 6.6), day = ramp(s, 4, 7.4), z = lerp(2.5, 1, up), cy = lerp(232, 150, up); sky(1 - 0.7 * day); daylight(0.6 * day); g.save(); g.translate(200, 150); g.scale(z, z); g.translate(-200, -cy); sun(318, lerp(96, 54, day), 15, day); hills(226, L, R, 0.9); ground(226); tufts(240, 290, half);
      const w = Math.sin(now * 0.8) * 1.5, S = 2.02, Bx = 190, By = 246, px = (x, y) => Bx + (x + (w * -y) / 90) * S, py = (y) => By + y * S; shade(Bx, By + 6, 74, 7);
      for (const [dx, dy, c] of [[-62, 12, -30], [-36, 20, -14], [38, 20, 15], [66, 11, 32], [6, 22, 2]]) { g.beginPath(); g.moveTo(Bx + c * 0.5, By - 12); g.quadraticCurveTo(Bx + c, By + 4, Bx + dx, By + dy); ink(BARK, 1, 7); g.beginPath(); g.moveTo(Bx + c * 0.5, By - 12); g.quadraticCurveTo(Bx + c, By + 4, Bx + dx, By + dy); ink('90,68,64', 1, 4); } shape([[Bx - 24, By + 4], [Bx - 15, By - 24], [Bx - 11, By - 64], [Bx + 13, By - 64], [Bx + 16, By - 24], [Bx + 25, By + 4]], '#5a4440', BARK, 1, 1.8); for (let n = 0; n < 14; n++) seg(Bx - 10 + (n % 5) * 5, By - 4 - n * 4, Bx - 9 + (n % 5) * 5, By - 11 - n * 4, BARK, 0.55, 1.3);
      TREE.limbs.forEach(([x0, y0, x1, y1, d], n) => { if (n) seg(px(x0, y0), py(y0), px(x1, y1), py(y1), BARK, 1, d * 2.6); }); ell(Bx + 1, By - 63, 12.4, 9); fill('#5a4440'); TREE.limbs.forEach(([x0, y0, x1, y1, d], n) => { if (n && d > 2) seg(px(x0, y0), py(y0), px(x1, y1), py(y1), '90,68,64', 1, d * 2.6 - 3); }); TREE.leaves.forEach(([x, y, t, o]) => { const hi = cl((-y - 72) / 26), k = hi * day; ell(px(x, y), py(y), lerp(11, 7.6, hi), lerp(6.6, 4.4, hi), t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${mix(mix('92,150,130', LEAF, o), '226,250,170', k)},0.95)`); if (k > 0.5 && o > 0.6) haze(px(x, y), py(y), 16, 0.5 * k); });
      for (let n = 0; n < 5; n++) { const u = (now * 0.14 + n / 5) % 1; light(px(Math.sin(u * 5 + n) * 14 * u, -98 * u), py(-98 * u), 2.6, GOLD, Math.sin(Math.PI * u) * ramp(s, 1, 2.4)); } g.restore();
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
