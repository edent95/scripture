// 《法句经》第 22 品（地狱品）：哪些事把人带下去，怎样守住自己。地狱只画成远处低下去、发红光的深谷，不画受刑的样子。
// 光照第 1、19 品：蓝白 = 还没说好坏的心，红 = 恶行，金 = 清净、守住了。最后四刻用同一个布景：两样东西，看颠倒了，再看对。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, MIST, ORA, RED, RND, WHITE, curve, dharma, mod, part } from './dhammapada-19.js';

export const BEATS = [
  { at: '说假话的人会下地狱', set: 'lie', dur: 7.5, p: {} },
  { at: '下场相同', set: 'same', dur: 7, p: {} },
  { at: '许多人脖子上搭着袈裟', set: 'robes', dur: 7.5, p: {} },
  { at: '宁可吞下一颗烧红的铁球', set: 'iron', dur: 6.5, p: {} },
  { at: '吃全国百姓供养的饭', set: 'alms', dur: 7.5, p: {} },
  { at: '会落到四种下场', set: 'fall', dur: 8, p: {} },
  { at: '快乐也只有一点点', set: 'fear', dur: 7.5, p: {} },
  { at: '拔茅草的时候没抓好', set: 'kusa', dur: 7, p: {} },
  { at: '出家修行也是这样', set: 'drag', dur: 7, p: {} },
  { at: '都不会有大果报', set: 'fruit', dur: 7, p: {} },
  { at: '要做就去做', set: 'push', dur: 7, p: {} },
  { at: '松懈的出家人', set: 'dust', dur: 7, p: {} },
  { at: '坏事不做的好', set: 'leave', dur: 7.5, p: {} },
  { at: '好事做了的好', set: 'give', dur: 7, p: {} },
  { at: '就像一座边境城市', set: 'city', dur: 8, p: {} },
  { at: '别让时机从身边溜走', set: 'gate', dur: 8, p: {} },
  { at: '不该羞愧的却羞愧', set: 'shame', dur: 7.5, p: {} },
  { at: '不该害怕的却害怕', set: 'danger', dur: 7.5, p: {} },
  { at: '没有过错的地方看成有过错', set: 'water', dur: 7, p: { swap: 1 } },
  { at: '知道过错是过错', set: 'water', dur: 7.5, p: { right: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.water = { swap: 0, right: 0 };

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const D = dharma(K), { bird, bowl, box, dim, flames, folk, glow, ground, hut, lamp, mind, night, poly, pot, prints, rays, road, robe, say, sh, snake, tree, tufts } = D;
  const red = 'rgba(46,16,26,1)';
  /** 右边低下去的深谷：地面到 x0 就往下斜，谷底一片红光。返回地面高低 */
  const abyss = (now, y, x0, { deep = 92, w = 130, a = 1 } = {}) => {
    const H = (x) => y + deep * ease((x - x0) / w), pts = []; glow(x0 + w + 90, y + deep - 6, 270, 120, RED, 0.6 * a); for (let x = L; x <= R; x += 6) pts.push([x, H(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); const q = g.createLinearGradient(x0 - 30, 0, x0 + w, 0); q.addColorStop(0, '#111a33'); q.addColorStop(1, red); g.fillStyle = q; g.fill(); path(pts.filter(([x]) => x <= x0 + 4)); ink(PALE, 0.8, 1.2); path(pts.filter(([x]) => x >= x0)); ink(RED, 0.9, 1.4);
    for (let n = 1; n < 5; n++) { path(pts.map(([x, v]) => [x, v + n * n * 3.2])); ink(PALE, 0.17 - n * 0.025, 0.6); }
    for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 11], t = mod(now * 0.12 + v, 1), x = x0 + w * 0.7 + u * 260; glow(x, H(x) - t * 84, 30 + t * 22, 14 + t * 10, '40,14,24', 0.8 * Math.sin(Math.PI * t)); ell(x, H(x) - t * 70, 1.4, 1.4); fill(`rgba(255,150,96,${0.7 * (1 - t) * a})`); }
    return H;
  };
  const cot = (x, y, w = 92) => { box(x - w / 2, y, w, 6, '#5a4030', ORA, 1, 1.2); for (const e of [-w / 2 + 4, w / 2 - 6]) seg(x + e, y - 6, x + e, y + 24, ORA, 1, 3); for (let n = 0; n < 12; n++) seg(x - w / 2 + 4 + (n * w) / 13, y + 6, x - w / 2 + 8 + (n * w) / 13, y + 11, PALE, 0.7, 0.8); };
  /** 长筒拱的草顶：平的屋脊，两头圆下来 */
  const roof = (x, y, w, h) => { sh([[x - w / 2 - 5, y], [x - w / 2 - 4, y - h * 0.8, x - w / 2 + 6, y - h], [x + w / 2 - 6, y - h], [x + w / 2 + 4, y - h * 0.8, x + w / 2 + 5, y]], '#4a432f', '226,196,130', 1, 1.2); for (let n = 1; n < 7; n++) seg(x - w / 2 + (n * w) / 7, y - h + 1, x - w / 2 + (n * w) / 7, y - 2, '226,196,130', 0.45, 0.7); };
  const parasol = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -74, GOLD, 1, 2.4); sh([[-38, -62], [-20, -78, 0, -78], [20, -78, 38, -62]], '#5a3c74', '190,150,226', 1, 1.5); ell(0, -81, 2.4, 3); fill(`rgba(${GOLD},1)`); });
  const thorny = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (let m = 0; m < 6; m++) { const a = m * 0.52 + 3.4; path(curve(0, 6, Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 26, Math.sin(a) * 18)); ink('176,110,84', 1, 2.2); for (let h = 1; h < 4; h++) seg(Math.cos(a) * h * 7, Math.sin(a) * h * 5, Math.cos(a) * h * 7 + 4, Math.sin(a) * h * 5 - 6, '176,110,84', 1, 1.4); } });
  return {
    // 罐子打破了，红脚印一路通到他脚下；他嘴里却说不是我
    lie({ s, now }) {
      night(208); hut(330, 208, 1.4, ORA, now); hut(-90, 208, 1.1, ORA, now); hut(540, 208, 1.1, ORA, now); tufts(222, 50, 24, 19); const x = lerp(286, 104, ramp(s, 0.6, 3)), k = ramp(s, 3.2, 5.4), br = ramp(s, 0.2, 0.9);
      dim(1 - br, () => pot(288, 246, 1.4)); for (let n = 0; n < 9; n++) { const [q, w, e] = RND[n + 4]; dim(br, () => at(260 + q * 66, 240 + w * 16, q * 6, () => { const z = 7 + e * 9; poly([[-z, z * 0.3], [-z * 0.4, -z * 0.7], [z * 0.7, -z * 0.5], [z, z * 0.4], [0, z * 0.7]], '#6a4434', ORA, 1, 1.2); })); } ell(292, 254, 44 * br, 7 * br); fill(`rgba(70,104,160,${0.6 * br})`);
      for (let px = 262, n = 0; px > x + 10; px -= 17, n++) { ell(px, 234 + (n % 2) * 8, 5.4, 2.6); fill(`rgba(${RED},1)`); } for (let n = 0; n < 3; n++) { folk(44 + n * 14 - n * n * 2, 212 + n * 18, 5, LAMP); } dim(k, () => { say(x - 6, 214, Math.PI, now, GOLD, 1, 30); say(x - 6, 214, Math.PI, now + 1, GOLD, 0.7, 40); }); glow(x, 216, 60, 54, RED, 0.35 + 0.4 * k); mind(x, 216, 8.5, now, { red: 0.35 + 0.45 * k });
    },
    // 两条路，两个人，最后落进同一个谷
    same({ s, now }) {
      sky(0.8); hills(150, L, R, 0.7); g.fillStyle = '#111a33'; g.fillRect(L, 152, R - L, 500); seg(L, 152, R, 152, PALE, 0.7, 1.1); glow(300, 262, 260, 110, RED, 0.8); const A = [...curve(L, 168, 60, 166, 160, 190, 40), ...curve(160, 190, 240, 208, 300, 262, 30)], B = [...curve(L, 284, 0, 286, 110, 262, 40), ...curve(110, 262, 220, 240, 300, 262, 30)];
      for (const P of [A, B]) { path(P); ink('88,76,64', 1, 20); path(P); ink('58,48,52', 1, 16); } sh([[150, 330], [196, 258, 250, 250], [300, 236, 352, 244], [440, 236, 560, 262], [640, 280, 700, 330]], '#1c0a12', null); path(curve(178, 284, 214, 246, 300, 245)); ink(RED, 0.7, 1.4); glow(330, 292, 170, 44, RED, 0.95); glow(330, 300, 90, 30, ORA, 0.6); for (let n = 0; n < 10; n++) { const [u, v] = RND[n + 11], t = mod(now * 0.14 + v, 1); glow(250 + u * 112, 256 - t * 70, 26 + t * 18, 14, '34,12,22', 0.8 * Math.sin(Math.PI * t)); }
      const k = ramp(s, 0.3, 6.6); [A, B].forEach((P, n) => { const q = (34 + k * 34) / 70, i = Math.min(P.length - 1, Math.floor(q * P.length)); for (let m = 30; m < i - 1; m += 2) { ell(P[m][0], P[m][1] + (m % 4 ? 4 : -4), 4.4, 2.2); fill(`rgba(${RED},0.9)`); } const [x, y] = P[i], u = ramp(k, 0.8, 1), e = n ? 1 : -1; if (!n) dim(1 - u, () => say(x, y - 6, 0.2, now, LAMP, 0.9, 22)); mind(x + e * 14 * u - 4 * u, y - 7, lerp(8, 6.4, u), now, { red: lerp(0.4, 1, u) }); });
    },
    // 一排袈裟，里面透出来的却是红的；后来袈裟留在原地，人往下滑
    robes({ s, now }) {
      sky(0.8); hills(200, L, R, 0.7); const H = abyss(now, 204, 214, { w: 140 }), k = ramp(s, 3, 7); for (let n = 0; n < 3; n++) { const x = 34 + n * 62; robe(x - 23, x + 23, 98, 176, now + n, { wire: 9 }); glow(x, 138, 34, 48, '110,20,26', 0.95 * (1 - k)); const p = lerp(x, 250 + n * 42, ease(cl(k * 1.4 - (2 - n) * 0.16))), y = lerp(140, H(p) - 9, ramp(k, 0, 0.35 + n * 0.05)); if (p > x + 4) for (let m = 0; m < 6; m++) { const u = lerp(x + 20, p - 8, m / 6); if (u > x + 14) { ell(u, H(u) - 1, 4.4, 2); fill(`rgba(${RED},0.8)`); } } glow(p, y, 40, 40, RED, 0.5); mind(p, y, 7.5, now, { red: 0.85 }); } for (const x of [0, 188]) seg(x, 90, x, 205, PALE, 0.9, 2.6); for (const x of [-90, -200, -310]) tree(x, 208, 0.9, now);
    },
    // 烧红的铁球搁在炭火上；他宁可伸手去接这个
    iron({ s, now }) {
      const k = ramp(s, 0, 4.4), X = 200, Y = 156; night(222, 0.7); glow(X, Y, 200, 150, RED, 0.35 + 0.4 * k); sh([[X - 62, 188], [X - 54, 224, X, 226], [X + 54, 224, X + 62, 188]], '#33304a', ORA, 1, 1.6); ell(X, 188, 62, 12); fill('#1a1018'); ink(ORA, 1, 1.6); for (let n = 0; n < 20; n++) { const a = n * 2.4, r = Math.sqrt(n / 20); ell(X + Math.cos(a) * 52 * r, 185 + Math.sin(a) * 8 * r, 8, 5, a); fill(`rgb(${Math.round(90 + 130 * k * RND[n][0])},${Math.round(34 + 56 * k * RND[n][0])},32)`); ink('20,10,16', 1, 1); }
      for (let n = 0; n < 13; n++) { const u = (n - 6) / 6, h = (66 - Math.abs(u) * 28) * (0.7 + 0.3 * Math.sin(now * 5 + n * 2.1)) * k, x = X + u * 48, w = Math.sin(now * 4 + n) * 4; sh([[x - 8, 184], [x - 9, 184 - h * 0.5, x + w, 184 - h], [x + 10, 184 - h * 0.4, x + 8, 184]], `rgba(${n % 2 ? RED : ORA},0.32)`, n % 2 ? RED : ORA, 0.85, 1.2); }
      const q = g.createRadialGradient(X - 9, Y - 10, 3, X, Y, 31); q.addColorStop(0, `rgb(255,${Math.round(lerp(110, 226, k))},${Math.round(lerp(90, 150, k))})`); q.addColorStop(1, `rgb(${Math.round(lerp(80, 206, k))},${Math.round(lerp(50, 66, k))},44)`); ell(X, Y, 30, 30); g.fillStyle = q; g.fill(); ink('255,200,140', 1, 1.6); for (let n = 0; n < 5; n++) { const [u, v] = RND[n + 60]; path([[X - 16 + u * 26, Y - 14 + v * 26], [X - 9 + u * 26, Y - 10 + v * 26], [X - 8 + u * 26, Y - 4 + v * 26]]); ink('120,34,28', 0.6, 1.1); } for (let n = 0; n < 12; n++) { const t = mod(now * 0.4 + n / 12, 1); ell(X + Math.sin(n * 2.4) * (30 + t * 40), Y - t * 96, 1.6, 1.6); fill(`rgba(255,180,110,${k * (1 - t)})`); }
      mind(lerp(52, 92, ramp(s, 2, 5.6)), 214, 8, now); tufts(240, 40, 20); hut(-120, 224, 1.1, ORA, now); hut(520, 224, 1.1, ORA, now);
    },
    // 一家一家的饭都往一只钵里送；拿钵的那颗心却是红的
    alms({ s, now }) {
      sky(1); hills(150, L, R, 0.8); ground(152); const V = [[36, 176, 0.8], [104, 164, 0.66], [172, 160, 0.6], [238, 160, 0.6], [302, 165, 0.66], [366, 177, 0.8], [18, 226, 1], [386, 228, 1], [-90, 200, 0.95], [500, 200, 0.95], [-220, 190, 0.9], [620, 192, 0.9]]; V.forEach(([x, y, z]) => hut(x, y, z, ORA, now)); const X = 200, Y = 240;
      V.slice(0, 8).forEach(([x, y, z], n) => { folk(x + 24 * z * (x < 200 ? 1 : -1), y + 2, 3.4, LAMP); for (let m = 0; m < 3; m++) { const t = mod(now * 0.2 + m / 3 + n * 0.12, 1), P = curve(x + 24 * z * (x < 200 ? 1 : -1), y + 4, (x + X) / 2, y + 34, X, Y - 16, 24), [u, v] = P[Math.floor(t * 24)]; ell(u, v, 3.4, 3); fill(`rgba(230,234,246,${Math.sin(Math.PI * t) * ramp(s, 0, 1)})`); } }); glow(X, Y - 34, 100, 74, RED, 0.7 * ramp(s, 1.4, 5)); bowl(X, Y, 1.6, ramp(s, 0.4, 6)); const k = ramp(s, 1.4, 5); mind(X, Y - 46, 9, now, { red: 0.3 + 0.7 * k }); flames(X, Y - 46, 9, 12 * k, k, now);
    },
    // 四样跟着来：染黑的衣、睡不稳的床、指过来的话、前面的深谷
    fall({ s, now }) {
      sky(0.8); hills(196, L, R, 0.7); const H = abyss(now, 200, 296, { w: 90, deep: 84 }), on = (n) => ramp(s, 0.2 + n * 1.6, 1.4 + n * 1.6); for (const x of [-120, -250]) hut(x, 202, 1.1, ORA, now); const k = s / 8 * 4, x = s < 1.6 ? 54 : s < 3.2 ? lerp(54, 146, ramp(s, 1.6, 2.4)) : s < 4.8 ? lerp(146, 246, ramp(s, 3.2, 4)) : lerp(246, 372, ramp(s, 4.8, 7.4));
      robe(20, 66, 104, 168, now, { wire: 10, c: '#7d6a58' }); for (const e of [8, 78]) seg(e, 98, e, 201, PALE, 0.8, 2); for (let n = 0; n < 9; n++) { const [q, w, e] = RND[n + 33]; ell(26 + q * 34, 114 + w * 46, (4 + e * 7) * on(0), (3 + e * 5) * on(0)); fill('rgba(28,12,20,0.92)'); }
      dim(0.3 + 0.7 * on(1), () => { cot(146, 182, 74); const w = Math.sin(now * 3) * 4; for (let n = 0; n < 4; n++) { path(curve(116 + n * 14, 181, 122 + n * 15 + w, 166 - (n % 2) * 8, 130 + n * 15, 181)); ink(PALE, 0.9, 1.4); } });
      dim(0.2 + 0.8 * on(2), () => { for (let n = 0; n < 5; n++) { const fx = 208 + n * 19, fy = 238 + (n % 2) * 13; folk(fx, fy, 4.4, LAMP); } if (s > 3.2) for (let n = 0; n < 5; n++) { const fx = 208 + n * 19, fy = 238 + (n % 2) * 13, a = Math.atan2(190 - fy, 250 - fx); for (let m = 0; m < 2; m++) { const t = mod(now * 0.7 + m / 2 + n * 0.1, 1), r = 10 + t * 24; seg(fx + Math.cos(a) * r, fy + Math.sin(a) * r, fx + Math.cos(a) * (r + 7), fy + Math.sin(a) * (r + 7), RED, on(2) * (1 - t), 1.8); } } });
      const y = x > 290 ? H(x) - 9 : x > 120 && x < 172 ? 172 + Math.sin(now * 3) * 2 : 190; glow(x, y, 50, 46, RED, 0.5); mind(x, y, 7.5, now, { red: 0.45 + 0.13 * k });
    },
    // 屋里两点光都在发抖；王的宝盖和持杖的人已经到了门外
    fear({ s, now }) {
      night(222, 0.8); moon(344, 44, 1); const k = ramp(s, 1.6, 6); poly([[30, 122], [120, 72], [210, 122], [200, 134], [120, 90], [40, 134]], '#4a432f', '226,196,130', 1, 1.5); for (let n = 0; n < 18; n++) { const x = 38 + n * 9.7, y = 74 + Math.abs(x - 120) * 0.56; seg(x, y + 2, x + (x < 120 ? -4 : 4), y + 14, '226,196,130', 0.7, 1); } box(44, 130, 152, 92, '#0b1226', PALE, 0.95, 1.4); box(182, 150, 14, 72, '#3a2c34', ORA, 1, 1.2); lamp(58, 214, 0.8, now, 1 - 0.7 * k);
      const j = Math.sin(now * 21) * 1.8; glow(118, 184, 50, 34, RED, 0.5 * (1 - k * 0.6)); for (const [x, e] of [[lerp(108, 92, k), 1], [lerp(130, 116, k), -1]]) { mind(x + j * e, e > 0 ? 190 : 202, 7, now, { red: 0.45 }); for (const d of [-e]) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(x, e > 0 ? 190 : 202, 12 + n * 5, d > 0 ? -0.5 : Math.PI - 0.5, d > 0 ? 0.5 : Math.PI + 0.5); ink(LAMP, 0.75, 1.1); } }
      const x = lerp(430, 262, k); parasol(x + 44, 234, 1.05, now); light(x + 28, 214, 8, '190,150,226', 1); sh([[x + 19, 206], [x + 15, 197, x + 25, 195], [x + 30, 188, x + 35, 195], [x + 41, 199, x + 37, 206], [x + 28, 209, x + 19, 206]], '#5a3c74', '190,150,226', 1, 1.3); ell(x + 28, 201, 2.2, 2.6); fill(`rgba(${GOLD},1)`); for (let n = 0; n < 4; n++) { const u = x + 66 + n * 25; folk(u, 214 + (n % 2) * 8, 5.2, RED); seg(u + 8, 230 + (n % 2) * 8, u + 8, 176, '190,140,90', 1, 2.6); }
    },
    // 抓得松，草叶从手里滑过去，留下几道红口子
    kusa({ s, now }) {
      night(226); const X = 200, B = 262, k = ramp(s, 1.4, 4.2), slip = ramp(s, 1.8, 4.6), Y = lerp(168, 112, slip); for (let n = 0; n < 34; n++) { const [q, w] = RND[n + 14], x = L + ((n + q) / 34) * (R - L); if (Math.abs(x - X) < 80) continue; for (let m = -3; m <= 3; m++) { path(curve(x + m * 2, 240 + w * 18, x + m * 4, 210 + w * 18, x + m * 10, 188 + w * 18 + Math.abs(m) * 5)); ink(LEAF, 0.7, 1.3); } }
      const blade = (n) => { const u = (n - 6) / 6, lean = Math.sin(now * 1.1 + n) * 3, tx = X + u * 92 + lean, ty = 66 + Math.abs(u) * 48 + (n % 3) * 9, bx = X + u * 26, mx = X + u * lerp(12, 34, slip); return [bx, mx, tx, ty, u]; }; glow(X, Y, 70, 60, RED, 0.5 * k);
      for (let n = 0; n < 13; n++) { const [bx, mx, tx, ty, u] = blade(n); sh([[bx - 4, B], [mx - 5, 170, tx, ty], [mx + 5, 170, bx + 4, B]], n % 2 ? '#2c5c4e' : '#3a705a', LEAF, 1, 1.2); path(curve(bx, B, mx, 170, tx, ty)); ink('220,244,226', 0.5, 0.8); for (let m = 4; m < 20; m += 2) { const [a, b] = curve(bx, B, mx, 170, tx, ty)[m]; seg(a + 3, b, a + 6, b - 4, '220,244,226', 0.75, 0.9); } if (n === 5) mind(X, Y, 19, now, { red: 0.3 * k }); }
      for (let n = 0; n < 3; n++) { const c = ramp(s, 2 + n * 0.5, 2.7 + n * 0.5), y = Y - 9 + n * 8; path(part(curve(X - [15, 8, 13][n], y + 5, X, y - 2, X + [9, 15, 4][n], y + 1), c)); ink('196,30,34', c, 3); } for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(X + e * (22 + n * 5), Y + 14 + n * 9, X + e * (22 + n * 5), Y + 26 + n * 9, LAMP, 0.7 * Math.sin(Math.PI * slip), 1.3);
    },
    // 草搓成了绳，袈裟和钵都散在坡上，人被往下拖
    drag({ s, now }) {
      sky(0.8); hills(170, L, R, 0.7); const H = abyss(now, 174, 130, { w: 190, deep: 100 }), k = ramp(s, 0.8, 6.4), x = lerp(98, 280, k), y = H(x) - 10; for (const u of [-250, -130, -20]) tree(u, 178, 0.85, now); const ex = 420, ey = 268; path(curve(x + 8, y + 2, (x + ex) / 2, (y + ey) / 2 + 14, ex, ey)); ink('70,110,84', 1, 5); path(curve(x + 8, y + 2, (x + ex) / 2, (y + ey) / 2 + 14, ex, ey)); ink(LEAF, 1, 1.2); const P = curve(x + 8, y + 2, (x + ex) / 2, (y + ey) / 2 + 14, ex, ey, 26); P.forEach(([u, v], n) => n % 2 && seg(u - 3, v - 5, u + 4, v + 4, LEAF, 0.9, 1.1));
      for (const e of [-5, 5]) { const T = []; for (let u = 104; u < x - 8; u += 8) T.push([u, H(u) + e * 0.6 + 2]); if (T.length > 1) { path(T); ink('190,120,100', 0.8, 1.8); } } const u = 152; sh([[u - 26, H(u - 26) + 1], [u - 12, H(u) - 16, u + 6, H(u) - 9], [u + 22, H(u) - 6, u + 34, H(u + 34) + 1]], '#8a5f2b', '244,196,112', ramp(k, 0.3, 0.5), 1.3); at(212, H(212) - 6, 0.9, () => bowl(0, 0, 0.6, 0, ramp(k, 0.55, 0.7))); glow(x, y, 56, 50, RED, 0.6); mind(x, y, 9, now, { red: lerp(0.3, 0.95, k) }); for (let n = 0; n < 4; n++) { const t = mod(now * 0.6 + n / 4, 1); ell(x - 10 - t * 20, y + 8 - t * 9, 3 + t * 5, 2 + t * 3); fill(`rgba(170,120,110,${0.45 * (1 - t)})`); }
    },
    // 浇了水也没用：树长得歪歪斜斜，结出来的果子又小又干
    fruit({ s, now }) {
      night(220); tufts(236, 36, 22, 40); const k = ramp(s, 0.6, 5.4); tree(-150, 224, 1, now); tree(540, 224, 1, now); tree(196, 226, 1.32, now, { c: '#4a4438', line: '150,140,110', bare: lerp(0.35, 0.9, k) }); for (let n = 0; n < 9; n++) { const [q, w, e] = RND[n + 210], x = 118 + n * 19, y = 92 + Math.abs(n - 4) * 8 + w * 18, f = n % 3 === 1 ? ramp(s, 3 + n * 0.3, 4.2 + n * 0.3) : 0; seg(x, y - 8, x, y, '150,140,110', 1 - f, 1.1); ell(x + f * 6, lerp(y + 4, 232 + e * 14, f * f), 4.6 - k * 1.4, 5 - k * 1.6, q); fill('#6a4a30'); ink(ORA, 0.8, 1); } for (let n = 0; n < 16; n++) { const [q, w] = RND[n + 230], t = ramp(k, w * 0.6, w * 0.6 + 0.4); if (t > 0) { ell(110 + q * 176, lerp(110, 230 + w * 22, t), 6, 3, q * 6); fill('#4a4438'); ink('150,140,110', 0.8, 0.8); } }
      robe(300, 338, 178, 226, now, { wire: 0, c: '#6d5138' }); for (let n = 0; n < 4; n++) { ell(306 + n * 8, 192 + (n % 2) * 16, 4.6, 3.6); fill('rgba(28,12,20,0.9)'); } path(curve(290, 178, 319, 172, 348, 178)); ink(PALE, 0.9, 1.5); for (const x of [290, 348]) seg(x, 172, x, 236, PALE, 0.9, 2.2); const x = 96; mind(x, 214, 8, now, { a: lerp(1, 0.65, k) }); bowl(x + 2, 238, 0.7, 0);
    },
    // 把一块大石头一步一步推出路去
    push({ s, now }) {
      sky(1); const k = ramp(s, 0.3, 6.6), H = (x) => 236 - 92 * cl((x - 40) / 330), P = [[L, 236], [40, 236], [370, 144], [R, 140]]; hills(190, L, R, 0.8); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#18233f'); path(P); ink(PALE, 0.95, 1.6); for (let n = 1; n < 5; n++) { path(P.map(([x, y]) => [x, y + n * n * 3.4])); ink(PALE, 0.2 - n * 0.03, 0.7); } glow(376, 130, 110, 80, GOLD, 0.45 * k); const x = lerp(56, 268, k) + Math.sin(now * 4) * 1, bx = x + 48, by = H(bx) - 34; at(bx, by, (bx - 100) / 36, () => { poly([[-36, 4], [-32, -18], [-14, -34], [12, -35], [31, -21], [37, 2], [28, 24], [8, 35], [-16, 33], [-31, 20]], '#3a4468', LAMP, 1, 1.8); for (const [a, b, c, d] of [[-20, -16, -2, -4], [-2, -4, 6, 14], [14, -20, 22, -4], [-22, 10, -10, 20]]) seg(a, b, c, d, PALE, 0.5, 1.2); });
      const y = H(x) - 12; for (let px = 40, n = 0; px < x - 8; px += 15, n++) { ell(px, H(px) + 5 + (n % 2) * 6, 5, 2.4, -0.27); fill(`rgba(${GOLD},0.95)`); } for (let n = 0; n < 3; n++) seg(x - 16 - n * 7, y + 2 + n * 2, x - 22 - n * 7, y + 4 + n * 2, GOLD, 0.8 - n * 0.2, 1.6); glow(x, y, 70, 60, GOLD, 0.5); mind(x, y, 10, now, { gold: 1 });
    },
    dust({ s, now }) {
      night(200); for (const x of [-220, 24, 392, 560]) tree(x, 204, 0.85, now); road(214, 42, PALE, 0.7); const x = lerp(60, 236, ramp(s, 0.2, 6.8)), k = ramp(s, 0.6, 6); for (const e of [0, 9]) { const T = []; for (let u = 20; u < x - 4; u += 7) T.push([u, 236 + e + Math.sin(u * 0.13 + e) * 2.6]); if (T.length > 1) { path(T); ink('150,130,112', 0.9, 2.4); } }
      mind(x, 222, 8, now, { a: lerp(1, 0.65, k) }); robe(x - 40, x - 8, 226, 246, now, { wire: 0 }); for (let n = 0; n < 40; n++) { const [q, w, e] = RND[n + 77], t = mod(now * 0.16 + q, 1), u = x + 26 - w * 190 * k - t * 20, v = 240 - t * (40 + e * 90) * k; glow(u, v, 20 + t * 26, 14 + t * 18, '176,150,122', 0.5 * k * Math.sin(Math.PI * t)); g.beginPath(); g.arc(u, v, 6 + t * 11, q * 6, q * 6 + 2.6); ink('206,180,150', 0.5 * k * Math.sin(Math.PI * t), 1); }
    },
    // 火炭在路上：伸手的那一念收回来，绕开走，火炭自己灭了
    leave({ s, now }) {
      night(196); hut(352, 198, 1.2, ORA, now); hut(-140, 198, 1.1, ORA, now); hut(520, 198, 1.1, ORA, now); road(216, 48, GOLD, 0.7); const near = ramp(s, 0, 1.8), go = ramp(s, 2.8, 7), X = 176, out = ramp(s, 4, 7); glow(X, 236, 74, 50, RED, 0.85 * (1 - out)); for (let n = 0; n < 11; n++) { const a = n * 2.4, r = Math.sqrt(n / 11) * 22; ell(X + Math.cos(a) * r, 240 + Math.sin(a) * r * 0.4, 7, 5, a); fill(`rgb(${Math.round(lerp(200, 50, out))},${Math.round(lerp(76, 52, out))},${Math.round(lerp(44, 74, out))})`); ink(out > 0.5 ? PALE : ORA, 0.8, 1); } flames(X, 230, 6, 17 * (1 - out), 1 - out, now, ORA);
      const x = go > 0 ? lerp(124, 318, go) : lerp(60, 124, near), y = 232 - Math.sin(Math.PI * cl(go * 1.15)) * 28; if (go < 0.2) { path(part(curve(x + 9, y, 144, 226, 160, 232), near * (1 - go * 5))); ink(RED, 0.95, 2.2); } for (let n = 0; n < 12; n++) { const t = n / 12; if (t > go - 0.05) break; ell(lerp(124, 318, t), 240 - Math.sin(Math.PI * cl(t * 1.15)) * 28 + (n % 2) * 5, 5, 2.4); fill(`rgba(${GOLD},0.95)`); } glow(x, y, 80, 60, GOLD, 0.5 * go); mind(x, y, lerp(8, 9.5, go), now, { red: 0.35 * near * (1 - cl(go * 4)), gold: go });
    },
    // 给路边的人送了一碗饭；夜里睡得安安稳稳
    give({ s, now }) {
      const k = ramp(s, 3.4, 5.2); night(208); if (k > 0) dim(k, () => moon(320, 50, 1)); tree(40, 212, 1.05, now); tufts(224, 48, 24, 66); hut(300, 210, 1.75, k > 0.5 ? null : ORA, now); folk(86, 226, 6, LAMP); const t = ramp(s, 0.6, 2.4), bx = lerp(170, 108, t); bowl(bx, 240 - Math.sin(Math.PI * t) * 10, 0.95, 1); glow(bx, 236, 50, 34, GOLD, 0.6); if (t > 0.9) glow(86, 226, 30, 28, LAMP, 0.7); const x = lerp(lerp(190, 134, ramp(s, 0, 1.4)), 198, ramp(s, 3, 4.8)); cot(252, 236, 76); dim(k, () => { for (const m of [0, 1, 2]) { g.beginPath(); g.rect(262 + m, 230 - m * 5, 25 - m * 2, 5); fill('#8a5f2b'); ink('244,196,112', 1, 1.1); } }); if (k > 0.1) prints(138, Math.min(x - 14, 214), 252, GOLD, 0.8); glow(x, 226, 80, 56, GOLD, 0.5); mind(x, lerp(224, 228, k), 8.5 + Math.sin(now * 1.2) * 0.6 * k, now, { gold: 0.4 + 0.6 * ramp(s, 1, 3) });
    },
    // 边城：外面壕沟、木栅，里面箭楼、灯火，正中间护着一点金光
    city({ s, now }) {
      sky(1); hills(140, L, R, 0.8); ground(142); const on = (n) => ramp(s, 0.2 + n * 1.3, 1.6 + n * 1.3), k = on(3); glow(200, 170, 170, 90, GOLD, 0.25 + 0.4 * k); ell(200, 226, 196, 54); fill('#1b3460'); ink(LAMP, 0.4 + 0.6 * on(0), 1.6); ell(200, 222, 172, 44); fill('#1a2542'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 5; n++) { ell(200, 226, 193 - n * 4, 52 - n * 1.8, 0, 0.3 + n * 0.5 + now * 0.05, 1 + n * 0.5 + now * 0.05); ink(LAMP, 0.5, 0.9); }
      for (const [x, w, h] of [[118, 30, 34], [160, 34, 46], [246, 34, 46], [286, 30, 34]]) { box(x - w / 2, 190 - h, w, h, '#1c2846', PALE, 0.9, 1.1); roof(x, 190 - h, w, 15); box(x - 4, 178 - h + 22, 8, 11, `rgba(${ORA},0.85)`, PALE, 0.7, 0.8); }
      mind(202, 152, lerp(7, 10, k), now, { gold: 0.4 + 0.6 * k }); rays(202, 152, 16, 28, now, k); const W = []; for (let x = 44; x <= 356; x += 8) W.push([x, 200 + 22 * Math.sqrt(Math.max(0, 1 - ((x - 200) / 162) ** 2))]); path([[44, 172], ...W.map(([x, y]) => [x, y - 28]), [356, 172], [356, 206], ...W.slice().reverse().map(([x, y]) => [x, y + 10]), [44, 206]]); g.closePath(); fill('#141d38'); ink(GOLD, 0.95, 1.5); for (let n = 1; n < 4; n++) { path(W.map(([x, y]) => [x, y - 28 + n * 9])); ink(PALE, 0.3, 0.7); } W.forEach(([x, y], n) => seg(x, y - 20, x, y - 33 - (n % 3), '190,160,112', 0.9, 2));
      for (const [x, y] of [[44, 208], [122, 226], [278, 226], [356, 208]]) { box(x - 13, y - 58, 26, 62, '#1b2748', GOLD, 1, 1.4); roof(x, y - 58, 26, 15); for (let n = 0; n < 3; n++) seg(x - 13, y - 44 + n * 14, x + 13, y - 44 + n * 14, PALE, 0.35, 0.7); lamp(x - 5, y - 40, 0.6, now, on(1)); } box(180, 198, 40, 36, '#070b18', GOLD, 1, 1.6); const d = on(2); for (const e of [-1, 1]) { const w = 20 * d; if (w > 0.5) { g.beginPath(); g.rect(e < 0 ? 180 : 220 - w, 198, w, 36); fill('#5a3a2c'); ink(ORA, 1, 1.2); for (let n = 1; n < 4; n++) seg(e < 0 ? 180 : 220 - w, 198 + n * 9, e < 0 ? 180 + w : 220, 198 + n * 9, ORA, 0.7, 0.9); } } 
      for (let n = 0; n < 9; n++) { const x = 64 + n * 34, y = 252 - Math.abs(n - 4) * 5; folk(x, y, 4, ORA, on(0)); dim(on(0), () => seg(x + 6, y + 8, x + 6, y - 17, PALE, 0.95, 1.4)); } for (let n = 0; n < 6; n++) { const x = 88 + n * 45; light(x, 200 + 22 * Math.sqrt(Math.max(0, 1 - ((x - 200) / 162) ** 2)) - 42, 3.4, ORA, on(1)); }
    },
    // 天快黑了，城门正在关；睡着的那一个没赶上
    gate({ s, now }) {
      const k = ramp(s, 0.4, 5.4); D.air(0.6 * (1 - k)); D.sun(80, lerp(120, 214, k), 16, now, 1 - ramp(k, 0.75, 1)); hills(200, L, R, 0.9); const X = 300; g.fillStyle = '#111a33'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, PALE, 0.8, 1.2);
      const pit = ramp(s, 5, 7.4); road(224, 34, GOLD, 0.8 - 0.4 * k); box(230, 116, R, 92, '#141d38', GOLD, 0.95, 1.5); for (let n = 1; n < 6; n++) seg(230, 116 + n * 15, R, 116 + n * 15, PALE, 0.3, 0.7); for (let n = 0; n < 60; n++) seg(234 + n * 8, 126, 234 + n * 8, 105 - (n % 3) * 2, '190,160,112', 0.9, 2.4); for (const x of [252, 348]) { box(x - 17, 84, 34, 124, '#1b2748', GOLD, 1, 1.5); roof(x, 84, 34, 22); lamp(x - 6, 104, 0.8, now, k); } const open = 1 - k; box(X - 33, 132, 66, 76, '#4d3f28', GOLD, 1, 1.6); glow(X, 176, 60, 60, GOLD, 0.8 * open); for (const e of [-1, 1]) { const d = 33 * k; if (d > 0.5) { g.beginPath(); g.rect(e < 0 ? X - 33 : X + 33 - d, 132, d, 76); fill('#5a3a2c'); ink(ORA, 1, 1.4); for (let n = 1; n < 6; n++) seg(e < 0 ? X - 33 : X + 33 - d, 132 + n * 12.6, e < 0 ? X - 33 + d : X + 33, 132 + n * 12.6, ORA, 0.6, 0.9); } } for (let n = 0; n < 5; n++) { const u = ramp(s, n * 0.4, 2.6 + n * 0.45), x = lerp(120 + n * 22, X, u); folk(x, lerp(230, 196, ramp(u, 0.75, 1)), 5 * (1 - 0.3 * u), GOLD, 1 - ramp(u, 0.85, 1)); }
      glow(66, 262, 160, 46, RED, 0.7 * pit); const wake = ramp(s, 5.2, 5.8), x = 78; path([[x + 8, 239], [x + 20, 227], [x + 72, 227], [x + 60, 239]]); g.closePath(); fill('#3a3550'); ink(PALE, 0.95, 1.2); for (let m = 1; m < 5; m++) seg(x + 8 + m * 10.4, 238, x + 20 + m * 10.4, 228, PALE, 0.4, 0.8); mind(x - 14, 226, 7.5, now, { a: lerp(0.65, 1, wake), red: 0.4 * wake }); if (wake < 0.5) for (let n = 0; n < 3; n++) { const t = mod(now * 0.22 + n / 3, 1); g.beginPath(); g.arc(x - 20 - t * 12, 212 - t * 28, 3 + t * 3, 0.4, 4.6); ink(PALE, 0.85 * Math.sin(Math.PI * t), 1.2); } else for (let n = 0; n < 5; n++) { const a = -2.6 + n * 0.55; seg(x - 14 + Math.cos(a) * 13, 226 + Math.sin(a) * 13, x - 14 + Math.cos(a) * 20, 226 + Math.sin(a) * 20, LAMP, wake, 1.6); }
    },
    // 干净的钵拿布盖起来怕人看见；沾满泥污的布却大大方方挂着
    shame({ s, now }) {
      night(214); tufts(230, 44, 24, 88); const c = ramp(s, 0.8, 2.6), u = ramp(s, 3.2, 5.2), x = s < 3 ? 200 - 62 * ramp(s, 0, 1) : lerp(138, 226, ramp(s, 3, 4.2)); box(52, 206, 76, 10, '#3a2c34', ORA, 1, 1.2); glow(90, 186, 60, 46, GOLD, 0.7 * (1 - 0.7 * c)); bowl(90, 192, 1.35, 1); const y0 = lerp(-70, 0, c); dim(ramp(c, 0, 0.2), () => { sh([[86, 178], [94, 168, 106, 171], [120, 173, 127, 186], [131, 200, 128, 213], [119, 208, 111, 213], [101, 208, 98, 196], [94, 184, 86, 178]].map((q) => q.map((v, m) => v + (m % 2 ? y0 : 0))), '#3c4a78', LAMP, 1, 1.5); for (const [a, b] of [[104, 109], [114, 120]]) seg(a, 176 + y0, b, 206 + y0, LAMP, 0.5, 1); }); // 布只搭住碗的半边
      const top = lerp(190, 92, u); for (const q of [262, 362]) seg(q, 82, q, 216, PALE, 0.95, 2.8); seg(262, 90, 362, 90, PALE, 0.9, 1.4); robe(276, 348, top, lerp(212, 192, u), now, { wire: 0, c: '#75614e' }); glow(312, 140, 80, 74, RED, 0.45 * u); for (let n = 0; n < 15; n++) { const [q, w, e] = RND[n + 120]; ell(282 + q * 60, lerp(196 + w * 12, 104 + w * 78, u), 5 + e * 8, (3 + e * 6) * lerp(0.4, 1, u)); fill('rgba(30,13,18,0.95)'); } mind(x, 190, 8.5, now, { red: 0.4 * u }); if (c > 0.05 && s < 3.2) { path(part(curve(x - 8, 188, 122, 160, 112, 158), c)); ink(LAMP, 0.9, 1.6); } else if (u > 0.05) { path(curve(x + 8, 188, 250, 150, 276, top + 6)); ink(LAMP, 0.9, 1.6); }
    },
    // 小鸟飞过，他吓得躲开；躲着躲着，一步步走到毒蛇跟前
    danger({ s, now }) {
      night(206); tree(30, 210, 0.95, now); tree(-160, 210, 0.95, now); tree(520, 210, 0.9, now); tufts(222, 40, 22, 5); const f = ramp(s, 0, 1.6), go = ramp(s, 1.4, 6.4), x = lerp(150, 288, go), y = 222, j = Math.sin(now * 20) * 1.6 * (1 - ramp(go, 0.3, 0.7)); bird(lerp(30, 104, f), lerp(100, 186, f), 1.9, now * 8, 1); for (let n = 0; n < 3; n++) seg(134 + n * 8, 206 - n * 4, 128 + n * 8, 200 - n * 4, LAMP, (1 - go) * f, 1.6); prints(150, x - 10, 236, LAMP, 0.85);
      // 盘着的眼镜蛇，颈子张开
      const X = 344; glow(X, 208, 74, 64, RED, 0.5 * go); for (let n = 0; n < 4; n++) { ell(X, 240 - n * 8, 36 - n * 6, 9 - n); fill('#3a3a2c'); ink(n % 2 ? LEAF : ORA, 1, 1.6); for (let m = 0; m < 8; m++) { const a = m * 0.42 + 0.1; seg(X + Math.cos(a) * (36 - n * 6), 240 - n * 8 + Math.sin(a) * (9 - n), X + Math.cos(a) * (30 - n * 6), 238 - n * 8 + Math.sin(a) * (7 - n), ORA, 0.7, 1); } } at(X - 2, 216, -0.12 + Math.sin(now * 1.6) * 0.06, () => { sh([[7, 0], [12, -20, 5, -34], [22, -44, 14, -66], [6, -80, -8, -78], [-20, -76, -22, -62], [-24, -44, -8, -34], [-2, -18, -7, 0]], '#4a4a34', ORA, 1, 1.7); for (let n = 0; n < 5; n++) { path(curve(-7 + n, -8 - n * 7, 0, -5 - n * 7, 7 - n * 0.5, -8 - n * 7)); ink(ORA, 0.7, 1.1); } ell(-13, -69, 1.8, 1.8); fill('#ffe29e'); path([[-22, -64], [-31, -62], [-36, -65]]); ink(RED, 1, 1.3); path([[-31, -62], [-36, -59]]); ink(RED, 1, 1.3); });
      mind(x + j, y, 8.5, now, {}); if (go < 0.4) for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(x, y, 14 + n * 6, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(LAMP, 0.8 * (1 - go * 2.5), 1.2); }
    },
    // 两池水，一清一浊。看颠倒了：清水边插上刺，浊水边铺了路；看对了，刺和路换过来
    water({ s, now, p, B }) {
      const r = B.p.right ? ramp(s, 0.8, 3.4) : 0, go = B.p.right ? ramp(s, 3.6, 7) : ramp(s, 2.2, 5.8); sky(1); hills(140, L, R, 0.8); ground(142); if (r > 0) glow(98, 140, 200, 90, GOLD, 0.55 * r); tufts(160, 120, 40, 31); tree(20, 152, 0.7, now); for (const x of [-200, 560]) tree(x, 156, 0.8, now); tree(384, 152, 0.62, now, { c: '#4a4438', line: '150,140,110', bare: 0.75 });
      const pool = (x, clear) => { const y = clear ? 206 : 186, W = clear ? 82 : 52, P = []; for (let t = 0; t <= TAU; t += 0.16) { const q = W * (1 + 0.1 * Math.sin(t * 3 + (clear ? 1 : 2.4)) + 0.06 * Math.sin(t * 5)); P.push([x + Math.cos(t) * q, y + Math.sin(t) * q * 0.3]); } path(P); g.closePath(); fill(clear ? '#2a5c94' : '#4a2c2a'); ink(clear ? LAMP : '190,120,90', 1, 1.6); if (clear) { for (let n = 0; n < 6; n++) { const u = x - 48 + ((n * 37) % 92), v = y - 12 + n * 4.6, w = Math.sin(now + n) * 4; path(curve(u + w, v, u + 9 + w, v - 2.4, u + 20 + w, v)); ink(WHITE, 0.6, 1); } for (const [u, c] of [[-62, 1], [-56, 0.8], [66, 0.9]]) for (let m = -1; m < 2; m++) { path(curve(x + u, y + 6, x + u + m * 3, y - 10 * c, x + u + m * 9, y - 26 * c)); ink(LEAF, 0.95, 1.5); } glow(x, y - 6, 80, 34, LAMP, 0.4); } else for (let n = 0; n < 5; n++) { const t = mod(now * 0.3 + n / 5, 1); ell(x - 30 + n * 15, y + ((n % 3) - 1) * 6, 4.4 * t, 2.6 * t); ink('220,150,110', 1 - t, 1.2); glow(x - 30 + n * 15, y - 12 - t * 26, 14 + t * 8, 9, '150,130,100', 0.45 * Math.sin(Math.PI * t)); } }; pool(98, true); pool(302, false);
      const a = B.p.right ? 1 : ramp(s, 0.2, 1.8); for (let n = 0; n < 4; n++) thorny(lerp(46 + n * 34, 256 + n * 28, r), lerp(242, 214, r) - Math.sin(Math.PI * r) * 60 + (n % 2) * 7, 0.86 * a, 0); const rx = lerp(302, 98, r); for (let n = 0; n < 7; n++) { const t = n / 6.4, z = 1 - t * 0.55; ell(lerp(200, rx, t) + (n % 2 ? 6 : -6) * z, lerp(286, lerp(210, 232, r), t), 15 * z, 5.6 * z, 0.1); fill(`rgba(120,98,56,${a})`); ink(GOLD, a, 1.2); }
      const x = B.p.right ? (s < 3.6 ? lerp(284, 200, ramp(s, 0, 1.4)) : lerp(200, 104, go)) : lerp(200, 284, go), y = B.p.right ? (s < 3.6 ? lerp(218, 262, ramp(s, 0, 1.4)) : lerp(262, 216, go)) : lerp(262, 218, go); const gold = B.p.right ? ramp(s, 0.6, 5) : 0; glow(x, y, 90, 66, GOLD, 0.5 * gold); mind(x, y, 9, now, { gold, red: B.p.right ? 0 : 0.5 * go }); rays(x, y, 15, 25, now, B.p.right ? ramp(go, 0.7, 1) : 0);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
