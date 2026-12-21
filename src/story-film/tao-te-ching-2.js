// 《道德经》第 2 章的画面：成对的东西（美丑、善不善、有无……前后），和不硬来、不居功的那个人。没有情节，只画经文说的关系。
// 和第 1、8、11 章同一套说法：看得见的（有）= 蓝白线，空着的（无）= 金光；后半章的圣人是金光，别人是蓝白光。成对的另一边用橙色。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '天下人都知道美之所以是美', set: 'beauty', dur: 6, p: { pick: 1 } },
  { at: '都知道善之所以是善', set: 'good', dur: 6.5, p: {} },
  { at: '有和无互相生出', set: 'coil', dur: 7.5, p: {} },
  { at: '难和易互相成就', set: 'slope', dur: 7, p: { lean: 1 } },
  { at: '长和短互相比较出来', set: 'length', dur: 7.5, p: {} },
  { at: '高和低互相依靠', set: 'dig', dur: 7, p: {} },
  { at: '乐音和人声互相应和', set: 'sound', dur: 6, p: {} },
  { at: '前和后互相跟随', set: 'follow', dur: 7, p: {} },
  { at: '用无为的方式做事', set: 'grain', dur: 8, p: {} },
  { at: '不说话的方式教导', set: 'teach', dur: 7, p: {} },
  { at: '万物在那里兴起', set: 'grow', dur: 6.5, p: { up: 1 } },
  { at: '却不占为己有', set: 'grow', dur: 7.5, p: { up: 1, own: 1 } },
  { at: '却不倚仗它', set: 'work', dur: 8, p: {} },
  { at: '他却不居功', set: 'seat', dur: 7.5, p: {} },
  { at: '功劳不会离开他', set: 'seat', dur: 8, p: { stay: 1 } },
];
const START = { beauty: { pick: 0 }, good: { x: 0 }, coil: { x: 0 }, slope: { lean: 0 }, length: { x: 0 }, dig: { x: 0 }, sound: { x: 0 }, follow: { x: 0 }, grain: { x: 0 }, teach: { x: 0 }, grow: { up: 0, own: 0 }, work: { x: 0 }, seat: { stay: 0 } };

const BODY = '#18233f', LAND = '#111a33', LEAF = '150,206,186', WARM = '240,168,112', DULL = '146,122,140', FAIR = '255,240,212';

// 一排罐子：只有正中间那只是匀称的，别的本来就各有各的歪。[歪多少, 肚子鼓在哪一边, 口多宽]
const JARS = (() => { const q = seeded(311); return Array.from({ length: 15 }, (_, n) => (n === 7 ? [0, 0, 1] : [(q() < 0.5 ? -1 : 1) * (0.08 + q() * 0.1), (q() - 0.5) * 0.2, 0.7 + q() * 0.8])); })();
// 善与不善：散开的光点，避开那个圈的边线
const DOTS = (() => { const q = seeded(97), out = []; for (let t = 0; t < 9000 && out.length < 190; t++) { const x = L + q() * (R - L), y = 36 + q() * 214, d = Math.hypot(x - 200, y - 146); if (Math.abs(d - 80) < 11 || out.some((o) => Math.hypot(o[0] - x, o[1] - y) < 21)) continue; out.push([x, y, d < 80, q() * 9]); } return out; })();
const STALKS = (() => { const q = seeded(57), out = []; for (let row = 0; row < 3; row++) for (let x = L; x < R; x += 11) out.push([x + (q() - 0.5) * 8, row, 0.88 + q() * 0.24, q() * 9]); return out; })();
const CROWD = [[34, 228], [62, 245], [140, 246], [292, 246], [350, 230], [372, 247], [18, 243], [-30, 230], [-84, 244], [-150, 232], [430, 232], [486, 245], [550, 231], [630, 243]];
// 万物：[哪一种, x, y, 大小]
const THINGS = [['hill', 78, 196, 1.15], ['hill', 330, 196, 1], ['tree', 128, 208, 1.35], ['tree', 288, 210, 1.15], ['tree', 34, 214, 1.5], ['tree', 366, 216, 1.45], ['flower', 160, 226, 1.15], ['grass', 100, 230, 1.2], ['flower', 250, 230, 1.2], ['grass', 318, 232, 1.3], ['flower', 62, 240, 1.2], ['grass', 212, 246, 1.1],
  ['hill', -70, 196, 1.3], ['hill', 480, 196, 1.3], ['tree', -40, 212, 1.4], ['tree', 440, 212, 1.3], ['flower', -100, 230, 1.2], ['grass', 480, 234, 1.3], ['tree', -170, 214, 1.5], ['tree', 560, 214, 1.5], ['hill', -260, 196, 1.4], ['hill', 660, 196, 1.4], ['grass', -230, 232, 1.3], ['flower', 640, 232, 1.3]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wideHaze = (x, y, r, a, w, c) => { g.save(); g.translate(x, y); g.scale(w, 1); haze(0, 0, r, a, c); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const dash = (x0, y0, x1, y1, c, a, w = 1) => { if (a <= 0.01) return; const m = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 9)); g.beginPath(); for (let n = 0; n < m; n++) { g.moveTo(lerp(x0, x1, n / m), lerp(y0, y1, n / m)); g.lineTo(lerp(x0, x1, (n + 0.55) / m), lerp(y0, y1, (n + 0.55) / m)); } ink(c, a, w); };
  const blend = (x, y, r, c0, c1, k, a = 1) => { light(x, y, r, c0, a * (1 - k)); light(x, y, r, c1, a * k); };

  /** 一只罐子，底在原点，高 h。lean 歪、lump 鼓、lip 口宽 */
  const pot = (h, [lean, lump, lip]) => { const m = h * 0.13 * lip, s = lean * h; g.beginPath(); g.moveTo(-h * 0.15, 0); g.bezierCurveTo(-h * (0.5 - lump), -h * 0.2, -h * (0.5 - lump) + s * 0.6, -h * 0.68, -m + s, -h * 0.84); g.lineTo(-m * 1.35 + s, -h); g.lineTo(m * 1.35 + s, -h + s * 0.3); g.lineTo(m + s, -h * 0.84); g.bezierCurveTo(h * (0.5 + lump) + s * 0.6, -h * 0.68, h * (0.5 + lump), -h * 0.2, h * 0.15, 0); g.closePath(); };

  const PLANT = {
    tree: (now, t) => { seg(0, 0, 0, -24, PALE, 0.9, 2.2); const w = Math.sin(now * 0.8 + t) * 0.8; for (const [x, y, r] of [[-9, -27, 9], [9, -28, 9], [0, -37, 12]]) { ell(x + w, y, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(x + w, y, r * 0.62, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } },
    grass: (now, t) => { for (let n = -3; n <= 3; n++) { const w = Math.sin(now * 1.2 + t + n * 0.4) * 1.5; g.beginPath(); g.moveTo(n * 1.4, 0); g.quadraticCurveTo(n * 2, -9, n * 4 + w, -17 + Math.abs(n) * 2.4); ink(LEAF, 0.85, 1.1); } },
    flower: (now, t) => { const w = Math.sin(now + t) * 1.2; for (const [x, h] of [[-6, 13], [0, 20], [7, 15]]) { g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.4, -h * 0.6, x + w, -h); ink(LEAF, 0.8, 0.9); for (let n = 0; n < 5; n++) { const a = (n / 5) * TAU + t; ell(x + w + Math.cos(a) * 2.3, -h + Math.sin(a) * 2.3, 1.7, 1.7); fill('rgba(232,240,255,0.9)'); } } },
    hill: () => { path([[-62, 0], [-34, -30], [-22, -23], [0, -56], [20, -28], [32, -35], [62, 0]]); g.closePath(); fill('#1a2748'); ink(PALE, 0.8, 1.2); for (const [x, y, n] of [[0, -54, 4], [-34, -29, 2], [32, -34, 2]]) for (let m = 0; m < n; m++) seg(x + m * 3, y + m * 9, x + 7 + m * 4, y + 12 + m * 8, PALE, 0.34, 0.7); },
  };
  const TOP = { tree: -30, grass: -10, flower: -15, hill: -24 };
  const bird = (x, y, z, t) => { const w = Math.sin(t) * 5; at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-14, -w); g.quadraticCurveTo(-6, -6 - w * 0.4, 0, 0); g.quadraticCurveTo(6, -6 - w * 0.4, 14, -w); ink(LAMP, 0.95, 1.7); }); };

  return {
    beauty({ now, p }) {
      const k = p.pick, H = 214; sky(0.8); hills(H - 6, L, R, 0.6); ground(H);
      // 一开始都一样；光挑中了一只，别的当下就成了难看的
      if (k > 0.01) { path([[186, -180], [214, -180], [252, H + 10], [148, H + 10]]); g.closePath(); const q = g.createLinearGradient(0, -120, 0, H); q.addColorStop(0, `rgba(${FAIR},0)`); q.addColorStop(1, `rgba(${FAIR},${0.3 * k})`); g.fillStyle = q; g.fill(); wideHaze(200, H + 8, 26, 0.7 * k, 2.3, FAIR); haze(200, H - 40, 92, 0.6 * k * (0.93 + 0.07 * Math.sin(now * 1.5)), FAIR); }
      JARS.forEach((J, n) => at(200 + (n - 7) * 73, H + 10, 0, () => {
        const fair = n === 7, h = fair ? 92 : 70 + 7 * Math.sin(n * 5);
        ell(0, 1, h * 0.36, 5); fill('rgba(4,8,20,0.6)');
        pot(h, J); fill(fair ? '#26365f' : '#1b2440'); if (!fair) { pot(h, J); fill(`rgba(14,12,24,${0.62 * k})`); }
        g.save(); pot(h, J); g.clip(); for (let m = 1; m < 9; m++) { g.beginPath(); g.ellipse(J[0] * h * 0.3, -m * h * 0.1, h * 0.6, 4, 0, 0, Math.PI); ink(fair ? LAMP : DULL, fair ? 0.3 : 0.3 - 0.12 * k, 0.7); }
        // 裂纹本来就在，这时候才被看见
        if (!fair) { const e = n % 2 ? 1 : -1; path([[e * h * 0.02, -h * 0.78], [e * h * 0.1, -h * 0.62], [e * h * 0.02, -h * 0.5], [e * h * 0.13, -h * 0.34], [e * h * 0.08, -h * 0.2]]); ink('214,120,104', 0.12 + 0.83 * k, 1.5); seg(e * h * 0.02, -h * 0.5, -e * h * 0.09, -h * 0.4, '214,120,104', 0.1 + 0.75 * k, 1.1); }
        g.restore();
        pot(h, J); if (fair) { ink(LAMP, 0.8 * (1 - k), 1.4); pot(h, J); ink(FAIR, k, 2.2); } else { ink(LAMP, 0.8 * (1 - k), 1.4); pot(h, J); ink(DULL, 0.75 * k, 1.3); }
      }));
    },
    good({ s, now }) {
      sky(0.5); const k = ramp(s, 0.6, 4), sort = ramp(s, 3.4, 5.4);
      haze(200, 146, 128, 0.42 * sort, FAIR);
      // 本来都一样亮；圈一画完，圈里的成了善，圈外的当下成了不善
      for (const [x, y, inside, t] of DOTS) { const dx = Math.sin(now * 0.5 + t) * 2, dy = Math.cos(now * 0.42 + t) * 2; if (inside) blend(x + dx, y + dy, lerp(3.6, 4.8, sort), LAMP, FAIR, sort, lerp(0.8, 1, sort)); else { light(x + dx, y + dy, 3.6, LAMP, 0.8 * (1 - sort)); if (sort > 0.01) { ell(x + dx, y + dy, 3.4, 3.4); fill(`rgba(104,72,92,${0.95 * sort})`); ink('176,116,128', 0.75 * sort, 0.9); } } }
      if (k > 0.005) { const a = -Math.PI / 2; g.beginPath(); g.arc(200, 146, 80, a, a + TAU * k); ink(FAIR, 1, 2.2); g.beginPath(); g.arc(200, 146, 84, a, a + TAU * k); ink(FAIR, 0.35, 0.8); if (k < 0.995) light(200 + Math.cos(a + TAU * k) * 80, 146 + Math.sin(a + TAU * k) * 80, 4, FAIR, 1); }
    },
    coil({ s, now }) {
      const N = 11, H = 226, t = ramp(s, 0.3, 6) * N, rad = (n) => 40 + 50 * Math.sin((n / N) * Math.PI * 0.56), y = (n) => H - 6 - n * 10.5; sky(0.8); hills(H - 14, L, R, 0.6); ground(H - 14);
      ell(200, H + 6, 74, 13); fill('rgba(4,8,20,0.55)');
      const last = Math.min(N - 1, Math.floor(t - 0.001)), up = t / N, top = Math.max(0, last);
      // 有：一圈一圈绕上去。无：中间的空跟着一起长出来
      for (let n = 0; n <= last; n++) {
        const k = cl(t - n), r = rad(n), a0 = -0.6, a1 = a0 + TAU * k, arc = () => { g.beginPath(); g.ellipse(200, y(n), r, r * 0.25, 0, a0, a1); };
        if (n === 0 || k > 0.5) { ell(200, y(n), r, r * 0.25); g.globalAlpha = n ? cl(k * 2 - 1) : 1; fill('#070b18'); g.globalAlpha = 1; }
        arc(); ink(LAMP, 0.95, 12); arc(); ink('36,52,90', 1, 9.6); arc(); ink(PALE, 0.4, 0.8);
        for (let m = 0; m < 26; m++) { const q = a0 + (m / 26) * TAU; if (q < a1 && Math.sin(q) > 0) { const x = 200 + Math.cos(q) * r, yy = y(n) + Math.sin(q) * r * 0.25; seg(x - 2, yy - 3.4, x + 2, yy + 3.4, PALE, 0.32, 0.7); } }
        if (n === last && k < 0.99 && s < 6.2) light(200 + Math.cos(a1) * r, y(n) + Math.sin(a1) * r * 0.25, 3.4, LAMP, 1);
      }
      if (last < 0) return;
      const r = rad(top), ty = y(top), b = up * (0.92 + 0.08 * Math.sin(now * 1.6));
      g.save(); ell(200, ty, r - 6, (r - 6) * 0.25); g.clip(); g.fillStyle = '#070b18'; g.fillRect(90, ty - 40, 220, 80); wideHaze(200, ty + 2, r * 0.24, 1.2 * b, 3.4); g.restore();
      // 空里透出来的光
      g.beginPath(); g.moveTo(200 - r + 6, ty); g.lineTo(200 - r * 1.25, ty - 96); g.lineTo(200 + r * 1.25, ty - 96); g.lineTo(200 + r - 6, ty); g.ellipse(200, ty, r - 6, (r - 6) * 0.25, 0, 0, Math.PI); g.closePath(); const q = g.createLinearGradient(0, ty + 10, 0, ty - 96); q.addColorStop(0, `rgba(${GOLD},${0.62 * b})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fill();
      for (let n = 0; n < 14; n++) { const f = (now * 0.16 + n * 0.217) % 1, x = 200 + Math.sin(n * 5.3) * r * 0.75; ell(x, ty - f * 78, 1.3, 1.3); fill(`rgba(255,226,158,${b * 0.9 * Math.sin(Math.PI * f)})`); }
    },
    slope({ s, now, p }) {
      const H = 232, tx = lerp(210, 122, p.lean), ty = 74, a = 58, b = 376; sky(1); hills(H - 10, L, R, 0.7); ground(H);
      const face = [[a, H], [lerp(a, tx, 0.45) - 3, lerp(H, ty, 0.42)], [tx - 5, ty + 9], [tx, ty], [tx + 9, ty + 6], [lerp(tx, b, 0.5), lerp(ty, H, 0.47)], [b, H]];
      path(face); g.closePath(); fill('#1a2748'); g.save(); path(face); g.closePath(); g.clip(); for (let n = 0; n < 15; n++) seg(tx + 2 + n * 2, ty + n * 11, tx + 22 + n * 15, ty + 26 + n * 11, PALE, 0.42, 0.8); for (let n = 0; n < 11; n++) seg(tx - n * 5, ty + 12 + n * 14, tx - n * 5 + 5, ty + 30 + n * 14, WARM, 0.3 * p.lean, 0.8); g.restore();
      // 山顶往左移一点，左边就陡一点，右边也就缓一点
      path(face.slice(0, 4)); ink(LAMP, 1 - p.lean, 2); path(face.slice(0, 4)); ink(WARM, p.lean, 2.6); path(face.slice(3)); ink(LAMP, 1, 2.2);
      dash(a, H, 210, ty, GOLD, 0.7 * p.lean, 1.1); dash(210, ty, b, H, GOLD, 0.7 * p.lean, 1.1); if (p.lean > 0.3) { const q = ramp(p.lean, 0.3, 1); seg(206, ty - 14, lerp(206, 142, q), ty - 14, GOLD, q, 1.6); path([[lerp(206, 142, q) + 7, ty - 19], [lerp(206, 142, q), ty - 14], [lerp(206, 142, q) + 7, ty - 9]]); ink(GOLD, q, 1.6); }
      const on = (P, t) => { const m = t * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)); return [lerp(P[i][0], P[i + 1][0], m - i), lerp(P[i][1], P[i + 1][1], m - i)]; };
      const easy = ramp(s, 2.4, 6.4) * 0.94, slow = cl((s - 2.4) / 4.4) * 0.4, slip = s < 6.8 ? Math.sin(s * 5) * 0.012 : 0;
      const [x0, y0] = on([face[0], face[1], face[2], face[3]], slow + 0.03 + slip), [x1, y1] = on([face[6], face[5], face[4], face[3]], easy + 0.02);
      for (let n = 0; n < 12; n++) { const t = (n / 12) * easy; const [x, y] = on([face[6], face[5], face[4], face[3]], t + 0.02); ell(x + 2, y - 5, 1.3, 1.3); fill(`rgba(${LAMP},0.7)`); }
      light(x0 - 7, y0 - 5, 5.5, WARM, 1); light(x1 + 2, y1 - 8, 5.5, LAMP, 1);
    },
    length({ s, now }) {
      const H = 236, a = ramp(s, 1, 2.4), b = ramp(s, 4, 5.8); sky(0.9); hills(H - 16, L, R, 0.7); ground(H - 14);
      // 中间那一根从头到尾没变：旁边来了短的，它就是长的；又来了长的，它就成了短的
      const pole = (x, h, c, lit) => { if (h < 1) return; ell(x, H, 16, 4); fill('rgba(4,8,20,0.6)'); haze(x, H - h / 2, 62, 0.45 * lit, FAIR); g.beginPath(); g.roundRect(x - 9, H - h, 18, h, 3); fill('#1f3350'); ink(c, 0.95, 1.7); for (let y = 24; y < h - 5; y += 26) { seg(x - 10, H - y, x + 10, H - y, c, 0.95, 1.7); seg(x - 9, H - y - 3, x + 9, H - y - 3, c, 0.4, 0.7); } seg(x - 4, H - 4, x - 4, H - h + 5, c, 0.3, 0.8); ell(x, H - h, 9, 2.6); fill('#0a1022'); ink(c, 0.95, 1.2); };
      const mid = 122; const lit = a * (1 - b);
      dash(200 - 118, H - mid, 200 + 118, H - mid, GOLD, 0.85 * Math.max(a, b), 1.2);
      pole(112, 62 * a, PALE, 0); pole(288, 196 * b, LAMP, b); pole(200, mid, lit > 0.5 ? LAMP : PALE, lit);
      // 差出来的那一段
      const gap = (x, y0, y1, k) => { if (k <= 0.02) return; g.globalAlpha = k; seg(x, y0, x, y1, GOLD, 1, 1.8); for (const [y, d] of [[y0, 1], [y1, -1]]) { path([[x - 5, y + 6 * d], [x, y], [x + 5, y + 6 * d]]); ink(GOLD, 1, 1.8); } g.globalAlpha = 1; };
      gap(112, H - mid + 4, H - 62 - 8, ramp(s, 2.3, 3)); gap(256, H - 194, H - mid - 4, ramp(s, 5.6, 6.4));
    },
    dig({ s, now }) {
      const k = ramp(s, 0.3, 5.8), H = 158, A = 66 * k, hump = (d) => (Math.abs(d) < 74 ? 0.5 + 0.5 * Math.cos((d / 74) * Math.PI) : 0) ** 0.8, y = (x) => H + A * hump(x - 116) - A * hump(x - 284); sky(1); hills(H, L, R, 0.7);
      const pts = []; for (let x = L; x <= R; x += 4) pts.push([x, y(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); for (let n = 0; n < 9; n++) { path(pts.map(([x, q]) => [x, H + (q - H) * (1 - n * 0.09) + n * 9 + n * n * 0.8])); ink(PALE, n ? 0.27 - n * 0.022 : 0, 0.7); }
      path(pts); ink(LAMP, 1, 2);
      dash(20, H, 380, H, GOLD, 0.85, 1.2);
      // 挖出来的土，正好堆成那边的高
      const busy = Math.sin(Math.PI * cl((s - 0.2) / 5.8)); if (s < 6) for (let n = 0; n < 16; n++) { const t = (now * 0.42 + n / 16) % 1, x0 = 116 + Math.sin(n * 4.1) * 26, x1 = 284 + Math.sin(n * 2.7) * 22, x = lerp(x0, x1, t), q = lerp(y(x0), y(x1), t) - Math.sin(Math.PI * t) * (52 + (n % 4) * 9); at(x, q, t * 6 + n, () => { g.beginPath(); g.rect(-3, -2.4, 6, 4.8); fill('#33446f'); ink(LAMP, 0.95 * busy, 1); }); }
      const done = ramp(s, 5.6, 6.8); for (const [x, e] of [[116, 1], [284, -1]]) { g.globalAlpha = done; seg(x, H + 5 * e, x, H + e * 58, GOLD, 1, 1.8); path([[x - 5, H + e * 51], [x, H + e * 58], [x + 5, H + e * 51]]); ink(GOLD, 1, 1.8); g.globalAlpha = 1; }
    },
    sound({ s, now }) {
      const H = 226, Y = 146; sky(0.9); hills(H - 8, L, R, 0.7); ground(H - 6);
      const swing = Math.sin(now * 2.6) * 0.09, meet = ramp(s, 0.4, 3.4);
      // 左边是钟，一口口挂在架子上；右边是唱的人
      seg(10, 82, 136, 82, PALE, 0.95, 3.4); seg(10, 88, 136, 88, PALE, 0.4, 0.8); for (const x of [14, 132]) { seg(x, 78, x, H, PALE, 0.95, 3); seg(x - 11, H + 2, x + 11, H + 2, PALE, 0.95, 3); }
      for (let n = 0; n < 2; n++) { const x = 94 - n * 51, z = n ? 0.84 : 1.12; at(x, 82, n ? swing * 0.4 : swing, () => { g.scale(z, z); seg(0, 0, 0, 14, PALE, 0.9, 1.6); g.beginPath(); g.moveTo(-13, 14); g.lineTo(13, 14); g.lineTo(23, 66); g.quadraticCurveTo(0, 54, -23, 66); g.closePath(); fill('#22345c'); ink(LAMP, n ? 0.65 : 1, 1.7); for (const q of [24, 34, 44]) { const w = 13 + (q - 14) * 0.17; seg(-w, q, w, q, LAMP, 0.45, 0.8); if (q < 44) for (let m = -2; m <= 2; m++) if (m) { ell(m * 5.6, q + 5, 1.5, 1.5); fill(`rgba(${LAMP},0.8)`); } } }); }
      const a = 136, b = 330, wave = (x, e) => { const env = Math.sin(Math.PI * cl((x - a) / (b - a))) ** 0.6; return Y + e * env * 27 * Math.sin((x - a) * 0.0648 - now * 2.2); };
      const strand = (e, c, from, to) => { const pts = []; for (let x = from; x <= to; x += 3) pts.push([x, wave(x, e)]); if (pts.length < 2) return; path(pts); ink(c, 0.22, 7); path(pts); ink(c, 1, 2.4); };
      haze(lerp(a, b, 0.5), Y, 100, 0.35 * ramp(meet, 0.7, 1), FAIR);
      strand(1, LAMP, a, lerp(a, b, meet)); strand(-1, WARM, lerp(b, a, meet), b);
      for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; g.beginPath(); g.arc(b + 8, Y, 12 + t * 46, Math.PI * 0.72, Math.PI * 1.28); ink(WARM, 0.7 * (1 - t), 1.2); }
      light(b + 8, Y, 7.5, WARM, 1);
    },
    follow({ s, now }) {
      const H = 104, N = 11, k = ramp(s, 1.2, 5), rot = now * 0.24, cy = 178; sky(1); hills(H, L, R, 0.9); ground(H, 0.7);
      // 先是一条队伍，有头有尾；绕成一圈，头就跟在尾的后面
      const pos = (u) => { const t = 0.5 - u * TAU * (10 / 11) + rot; return [lerp(346 - u * 292, 200 + Math.cos(t) * 128, k), lerp(cy + Math.sin(u * 9) * 5, cy + Math.sin(t) * 50, k)]; };
      const way = []; for (let u = 0; u <= lerp(1, 11 / 10, k) + 0.001; u += 0.01) way.push(pos(u)); path(way); ink(LAMP, 0.16, 11); path(way); ink(LAMP, 0.5, 1);
      const P = Array.from({ length: N }, (_, n) => [n, ...pos(n / (N - 1))]).sort((a, b) => a[2] - b[2]);
      for (const [n, x, y] of P) { const c = n === 0 ? GOLD : n === N - 1 ? WARM : LAMP, z = lerp(0.8, 1.15, cl((y - 128) / 100)); if (n === 0 || n === N - 1) { haze(x, y, 34, 0.6, c); ring(x, y, 11 * z, c, 0.95, 1.4); } light(x, y, (n === 0 || n === N - 1 ? 6.6 : 4.4) * z, c, 1); }
    },
    grain({ s, now, half }) {
      const x0 = lerp(40, 322, ramp(s, 0.4, 7.4)), H = [204, 222, 242]; sky(1); hills(186, L, R, 0.9); ground(188);
      const row = (r) => { for (const [x, q, z, t] of STALKS) { if (q !== r || Math.abs(x - 200) > half + 24) continue;
        const d = x - x0, push = Math.sign(d || 1) * 19 * Math.exp(-((d / 24) ** 2)), ripe = ramp(-d, 6, 74), h = lerp(38, 82, ripe) * z * (0.84 + r * 0.1), w = Math.sin(now * 1.1 + t + x * 0.02) * 2.2, tx = x + push + w, ty = H[r] - h + Math.abs(push) * 0.35, c = ripe > 0.5 ? '222,196,132' : LEAF;
        g.beginPath(); g.moveTo(x, H[r]); g.quadraticCurveTo(x + push * 0.2, H[r] - h * 0.55, tx, ty); ink(c, 0.9, 1.3); g.beginPath(); g.moveTo(x + push * 0.1, H[r] - h * 0.35); g.quadraticCurveTo(x + 5, H[r] - h * 0.6, x + 10 + push * 0.4, H[r] - h * 0.52); ink(c, 0.6, 0.9);
        if (ripe > 0.05) for (let m = 0; m < 5; m++) { ell(tx + 1.5 + m * 1.7, ty + m * m * 0.75, 2.2 * ripe, 1.5 * ripe, 0.6); fill(`rgba(255,220,146,${0.95 * ripe})`); } } };
      // 他只是走过去：禾秆让开又合上，一根没断；走过的地方自己长高、结穗
      row(0); row(1); haze(x0, 188, 74, 0.9); light(x0, 186, 8.5, GOLD, 1); row(2);
    },
    teach({ s, now }) {
      const H = 118, cx = 200, cy = 178; sky(1); hills(H, L, R, 0.9); ground(H, 0.7);
      const wave = ramp(s, 0.8, 6) * 520; wideHaze(cx, cy, 34 + Math.min(150, wave), 0.7, 1.7);
      for (let ringN = 0; ringN < 4; ringN++) { const r = 58 + ringN * 62, m = [9, 15, 20, 26][ringN], squash = [0.58, 0.44, 0.34, 0.27][ringN]; for (let n = 0; n < m; n++) { const a = (n / m) * TAU + ringN * 0.5 + Math.sin(n * 7.3) * 0.09, rr = r * 1.18 + Math.sin(n * 3.7) * 7, x = cx + Math.cos(a) * rr * 1.25, y = cy + Math.sin(a) * rr * squash; if (y < H + 8 || y > 262) continue; const on = ramp(wave, rr * 0.9, rr * 0.9 + 50); if (on > 0.01) haze(x, y, 24, 0.55 * on); blend(x, y, lerp(3.6, 4.8, on), LAMP, GOLD, on, lerp(0.7, 1, on)); } }
      light(cx, cy, 9.5, GOLD, 1); ring(cx, cy, 17 + Math.sin(now * 1.4), GOLD, 0.55, 1);
    },
    grow({ s, now, p, B }) {
      const own = B.p.own ? 1 : 0, hold = own * ramp(s, 0.2, 2) * (1 - ramp(s, 3, 4)), free = own * ramp(s, 3.2, 6.4), cx = 200, cy = 206, H = 196; sky(1); ground(H);
      THINGS.forEach(([kind, x, y, z], n) => { const k = ease(p.up * 3 - (n % 12) * 0.17); if (k <= 0.01) return; if (kind !== 'hill') haze(x, y + TOP[kind] * z, 38 * z, 0.8 * free); at(x, y, 0, () => { const big = z * k * (1 + (kind === 'hill' ? 0 : 0.22) * free); g.scale(big, big); PLANT[kind](now, x); }); });
      // 养它们的光一根根接过去，然后全松开：它们自己活着，鸟自己飞走
      THINGS.forEach(([kind, x, y, z], n) => { if (!own || kind === 'hill') return; const ty = y + TOP[kind] * z * 1.22, pt = (t) => [lerp(cx, x, t), lerp(cy + 6, y, t) + Math.sin(Math.PI * t) * 9]; if (hold > 0.01) { const pts = []; for (let t = 0; t <= ramp(s, 0.2, 2) + 0.001; t += 0.05) pts.push(pt(t)); path(pts); ink(GOLD, 0.6 * hold, 1.2); } const go = ramp(s, 3, 5.2); if (go > 0.01 && go < 0.99) for (let m = 0; m < 5; m++) { const [a, b] = pt(lerp(m / 5, 1, go)); ell(a, b, 1.5, 1.5); fill(`rgba(255,226,158,${0.9 * (1 - go)})`); } if (free > 0.01) light(x, ty, 3.4, GOLD, 0.95 * free); });
      const seen = ramp(p.up, 0.6, 1); g.globalAlpha = seen; [[118, 116, 1], [286, 98, 0.9], [240, 134, 0.7], [-60, 100, 1], [470, 108, 1]].forEach(([x, y, z], n) => { const e = x < 200 ? -1 : 1; bird(x + e * free * 34 + Math.sin(now * 0.5 + n) * 6, y - free * (52 + n * 6) + Math.sin(now * 0.8 + n) * 4, z * 1.25, now * 5 + n * 2); }); g.globalAlpha = 1;
      haze(cx, cy, 66, 0.85); light(cx, cy, 8.5, GOLD, 1);
    },
    work({ s, now }) {
      const H = 224, X = 142, go = ramp(s, 4.8, 7.2), k = (a, d = 0.9) => ramp(s, a, a + d); sky(1); hills(H - 8, L, R, 0.9); ground(H);
      // 屋子一件一件搭起来
      const beam = (x0, y0, x1, y1, a, w = 6) => { const q = k(a); if (q <= 0.01) return; g.globalAlpha = q; const d = (1 - q) * 46; seg(x0, y0 - d, x1, y1 - d, LAMP, 1, w + 2); seg(x0, y0 - d, x1, y1 - d, '34,50,86', 1, w); g.globalAlpha = 1; };
      const wall = k(2.6); if (wall > 0.01) { g.globalAlpha = wall; g.beginPath(); g.rect(X - 66, H - 74, 132, 74); fill('#1c2947'); for (let y = 8; y < 74; y += 8) seg(X - 64, H - y, X + 64, H - y, PALE, 0.2, 0.6); g.globalAlpha = 1; }
      const door = k(3.2); if (door > 0.01) { for (const [x, y, w, h] of [[X - 14, H - 50, 28, 50], [X - 54, H - 52, 24, 22], [X + 30, H - 52, 24, 22]]) { g.beginPath(); g.rect(x, y, w, h); fill('#0a1022'); g.beginPath(); g.rect(x, y, w, h); fill(`rgba(255,214,136,${0.55 * door})`); ink(PALE, door, 1.2); if (h < 30) { seg(x + w / 2, y, x + w / 2, y + h, PALE, 0.8 * door, 0.9); seg(x, y + h / 2, x + w, y + h / 2, PALE, 0.8 * door, 0.9); } } }
      [-66, -24, 24, 66].forEach((d, n) => beam(X + d, H, X + d, H - 74, 0.3 + n * 0.25)); beam(X - 74, H - 76, X + 74, H - 76, 1.4);
      const roof = k(2, 1); if (roof > 0.01) { at(0, -(1 - roof) * 60, 0, () => { g.globalAlpha = roof; g.beginPath(); g.moveTo(X - 98, H - 74); g.quadraticCurveTo(X - 62, H - 88, X - 44, H - 124); g.lineTo(X + 44, H - 124); g.quadraticCurveTo(X + 62, H - 88, X + 98, H - 74); g.closePath(); fill('#1a2442'); ink(LAMP, 1, 1.9); for (let n = 1; n < 18; n++) { const t = n / 18; g.beginPath(); g.moveTo(X + lerp(-44, 44, t), H - 123); g.quadraticCurveTo(X + lerp(-62, 62, t), H - 88, X + lerp(-96, 96, t), H - 75); ink(PALE, 0.36, 0.7); } seg(X - 48, H - 125, X + 48, H - 125, LAMP, 1, 3.2); g.globalAlpha = 1; }); }
      // 搭好了，他走开，自己站着，不靠着它
      const x = lerp(X, 326, go), y = lerp(H + 14, H - 6, go) + Math.sin(go * Math.PI) * 14; if (go > 0.02) for (let n = 0; n < 12; n++) { const t = (n / 12) * go; ell(lerp(X, 326, t), lerp(H + 14, H - 6, t) + Math.sin(t * Math.PI) * 14, 1.5, 1.5); fill(`rgba(255,226,158,0.75)`); }
      haze(x, y, 72, 0.9); light(x, y, 8.5, GOLD, 1);
    },
    seat({ s, now, p, B }) {
      const H = 212, stay = B.p.stay ? 1 : 0, STEP = 24, top = H - STEP * 4; sky(1); hills(H - 6, L, R, 0.8); ground(H);
      const down = stay ? 1 : ramp(s, 1.6, 6), way = [[200, top - 9], [238, top - 9], [243, top + 15], [260, top + 17], [265, top + 39], [282, top + 41], [287, top + 63], [304, top + 65], [310, H + 14], [326, H + 20]];
      const along = (t) => { const m = t * (way.length - 1), i = Math.min(way.length - 2, Math.floor(m)); return [lerp(way[i][0], way[i + 1][0], m - i), lerp(way[i][1], way[i + 1][1], m - i)]; };
      const walk = stay * ramp(s, 2.4, 7.4), [bx, by] = along(down), x = lerp(bx, 96, walk), y = by + Math.sin(walk * Math.PI) * 12, turn = stay * ramp(s, 0.3, 2.2);
      // 高台，一级一级
      for (let n = 0; n < 4; n++) { const w = 126 - n * 23, yy = H + 4 - n * STEP; g.beginPath(); g.rect(200 - w, yy - STEP, w * 2, STEP); fill(n % 2 ? '#202d51' : '#1b2747'); ink(LAMP, 0.85, 1.5); seg(200 - w + 2, yy - STEP + 4, 200 + w - 2, yy - STEP + 4, PALE, 0.35, 0.7); for (let q = -w + 12 + (n % 2) * 9; q < w - 4; q += 18) seg(200 + q, yy - STEP + 5, 200 + q, yy - 1, PALE, 0.22, 0.7); }
      // 功劳的光：先照着空了的台顶，然后自己转过去找他，他走到哪跟到哪
      const fx = lerp(200, x, turn), fy = lerp(top + 4, y + 6, turn), w = lerp(46, 40, turn); path([[193, -190], [207, -190], [fx + w, fy], [fx - w, fy]]); g.closePath(); { const q = g.createLinearGradient(0, -190, 0, fy); q.addColorStop(0, `rgba(${FAIR},0.08)`); q.addColorStop(1, `rgba(${FAIR},0.42)`); g.fillStyle = q; g.fill(); } g.save(); g.translate(fx, fy); g.scale(1, 0.2); ell(0, 0, w, w); g.restore(); fill(`rgba(${FAIR},0.45)`); ink(FAIR, 0.9, 1.2);
      if (!stay) { const gone = ramp(down, 0.1, 0.3); g.setLineDash?.([4, 4]); ring(200, top - 9, 10, GOLD, 0.8 * gone, 1.2); g.setLineDash?.([]); }
      for (const [a, b] of CROWD) { const near = stay * turn * cl(1 - Math.hypot(a - x, b - y) / 90); light(a, b, 4.6 + near, LAMP, 0.85 + 0.15 * near); }
      haze(x, y, lerp(46, 84, turn), 0.9); light(x, y, 8.5, GOLD, 1); if (turn > 0.01) for (let n = 0; n < 2; n++) ring(x, y, 17 + n * 10 + Math.sin(now * 1.4 + n), GOLD, turn * (0.7 - n * 0.25), 1.1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
