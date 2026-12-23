// 《孝经》第 3 章的画面：诸侯怎样站得高不跌下来、装得满不漫出去，把祖先传下来的国家守住。没有情节，只画经文说的关系。
// 诸侯 = 青光，外面绕着父母给的橙线；天子 = 紫；祖先 = 橙；百姓 = 蓝白；不骄傲、守得住 = 金光；骄傲 = 自己胀大、往外扎的红刺（第 2 章厌恶的红刺同一个颜色）。
// 高台 = 地位，仓库 = 财富，土坛 = 社稷。这三样从头到尾同一个样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, LEAF, ORA, RED, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '天子把土地分给他们', set: 'fief', dur: 6.5, p: {} },
  { at: '身在上位却不骄傲', set: 'tower', dur: 7, p: {}, pride: 1 },
  { at: '地位再高也不会有跌下来的危险', set: 'tower', dur: 6.5, p: { tall: 1 } },
  { at: '花费有节制', set: 'spend', dur: 7.5, p: {} },
  { at: '行事谨守法度', set: 'rule', dur: 8, p: {} },
  { at: '府库再满也不会像水一样漫出去', set: 'full', dur: 7, p: {} },
  { at: '尊贵就能长久守住', set: 'long', dur: 8, p: {} },
  { at: '财富就能长久守住', set: 'years', dur: 7.5, p: {} },
  { at: '他才能保住国家', set: 'altar', dur: 7.5, p: {} },
  { at: '让国中的百姓和睦', set: 'folk', dur: 7.5, p: {} },
  { at: '大概这就是诸侯的孝了', set: 'filial', dur: 7.5, p: {} },
  { at: '像站在深渊旁边', set: 'edge', dur: 8, p: {} },
  { at: '像走在薄冰上面', set: 'ice', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { tower: { tall: 0 } });

const LORD = '84,214,206', BLOOM = '240,176,196', SNOW = '232,240,255', EARTH = '#4a3d3a', EARTHLINE = '222,184,146';
const RND = (() => { const r = seeded(303); return Array.from({ length: 400 }, () => r()); })();
/** 分封出去的国：[x, y, 大小] */
const STATES = [[200, 244, 1.05], [62, 196, 0.72], [338, 196, 0.72], [-66, 238, 0.95], [466, 238, 0.95], [-160, 182, 0.62], [560, 182, 0.62], [-270, 236, 0.95], [670, 236, 0.95], [-370, 186, 0.62], [770, 186, 0.62]];
/** 仓库里的东西：一层一层码好 [哪一种, 横着的位置 -1..1, 第几层] */
const GOODS = (() => { const out = []; for (let row = 0; row < 4; row++) for (let n = 0; n < 8; n++) out.push([(n * 3 + row * 5) % 7 < 3 ? 'jar' : 'bale', (n - 3.5) / 4 + (RND[row * 8 + n] - 0.5) * 0.03, row]); return out; })();
/** 定好的路：每个弯都是直角 */
const ROAD = [[L, 222], [78, 222], [78, 132], [198, 132], [198, 196], [318, 196], [318, 84], [R, 84]];
/** 百姓：本来三三两两离得远，后来围成一圈 [散的 x, y, 圈上的角度] */
const FOLK = Array.from({ length: 18 }, (_, n) => { const t = (n / 18) * TAU + (RND[n + 60] - 0.5) * 0.12, far = 1.24 + RND[n + 90] * 0.4; return [Math.cos(t + (RND[n + 120] - 0.5) * 0.5) * 118 * far, Math.sin(t) * 30 * far, t]; });

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat } = props(K);
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const plain = (H, a = 0.13) => { g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.4, R, H + n * n * 2.4, PALE, a, 0.6); };
  /** 诸侯：青光，外面一层父母给的橙线 */
  const lord = (x, y, r, now, a = 1) => { light(x, y, r * 1.5, LORD, a); const N = r > 4 ? 5 : 2; for (let n = 0; n < N; n++) { ell(x, y, r * 2.25, r * (0.55 + 0.5 * (n % 3)), (n * Math.PI) / N + now * 0.12); ink(ORA, 0.8 * a, r > 4 ? 1 : 0.7); } };
  /** 沿着一串点流过去的光 */
  const flow = (P, k, now, a = 0.85, w = 1.3, c = GOLD) => { if (k <= 0.03) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const [x, y] = P[Math.floor(((now * 0.25 + P[0][0] * 0.013) % 1 + 1) % 1 * (P.length - 1))]; light(x, y, 1.6, c, 0.95); } };
  const roof = (x, y, w, h) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.76, y - h * 0.24, x - w * 0.6, y - h); g.lineTo(x + w * 0.6, y - h); g.quadraticCurveTo(x + w * 0.76, y - h * 0.24, x + w, y); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); const N = Math.max(5, Math.round(w / 6)); for (let n = 1; n < N; n++) seg(lerp(x - w * 0.6, x + w * 0.6, n / N), y - h + 1, lerp(x - w * 0.97, x + w * 0.97, n / N), y - 1, PALE, 0.26, 0.6); seg(x - w * 0.62, y - h, x + w * 0.62, y - h, GOLD, 0.9, 2); };

  /** 高台：一层一层夯土，顶上一座亭子。返回亭子里坐的地方。lean 往右歪多少 */
  const terrace = (x, y, k, tiers, lean = 0) => {
    const T = 21; let px = x, py = y;
    for (let n = 0; n < Math.ceil(tiers); n++) {
      const on = cl(tiers - n), h = T * on * k, w = (94 - n * 9) * k, r = lean * (0.3 + n * 0.22);
      at(px, py, r, () => { rect(-w, -h, w * 2, h, n % 2 ? '#22305a' : '#1b2749'); for (let q = 1; q < 3; q++) seg(-w + 2, (-h * q) / 3, w - 2, (-h * q) / 3, PALE, 0.2, 0.6); for (let q = 0; q < 3; q++) seg(-11 * k, -h * (q + 0.5) / 3, 11 * k, -h * (q + 0.5) / 3, GOLD, 0.65, 0.9); seg(-12 * k, 0, -12 * k, -h, GOLD, 0.4, 0.7); seg(12 * k, 0, 12 * k, -h, GOLD, 0.4, 0.7); });
      px += Math.sin(r) * h; py -= Math.cos(r) * h;
    }
    const r = lean * (0.3 + tiers * 0.22);
    at(px, py, r, () => { g.scale(k, k); rect(-27, -30, 54, 30, '#0c1327', PALE, 0.5, 0.8); for (const q of [-27, 27]) rect(q - 2, -31, 4, 31, '#2a3960', PALE, 0.9, 0.9); roof(0, -30, 41, 20); });
    return [px + Math.sin(r) * 14 * k, py - Math.cos(r) * 14 * k];
  };

  /** 剖开的仓库：台基上的大屋，里面码着东西。底边中点 (x, y)，半宽 w，墙高 h。skip 哪几格已经拿走了 */
  const store = (x, y, w, h, { skip = [], door = 0, inside } = {}) => {
    rect(x - w - 12, y - 10, w * 2 + 24, 10, '#1f2b4c'); for (let q = -w; q < w + 6; q += 12) seg(x + q, y - 8, x + q, y - 2, PALE, 0.22, 0.6);
    const F = y - 10; rect(x - w, F - h, w * 2, h, '#0c1328', PALE, 0.4, 0.8); for (let q = -w + 10; q < w; q += 11) seg(x + q, F - h, x + q, F, PALE, 0.08, 0.6);
    const u = (w * 2 - 12) / 8, rh = Math.min(u * 0.95, (h - 16) / 4);
    GOODS.forEach(([kind, q, row], n) => { if (skip.includes(n)) return; const X = x + q * (w - 6), Y = F - row * rh; if (kind === 'jar') jar(X, Y, rh * 0.96, 0.95); else bale(X, Y, u * 0.86, rh * 0.86, 0.9); });
    for (let row = 1; row < 4; row++) seg(x - w, F - row * rh, x + w, F - row * rh, EARTHLINE, 0.5, 1.2);
    inside?.(F);
    for (const e of [-1, 1]) rect(x + e * w - 4, F - h, 8, door && e > 0 ? h - 42 : h, '#2a3960', PALE, 0.9, 1);
    roof(x, F - h + 2, w + 26, w * 0.36);
  };

  /** 有城墙的一座城：墙、门楼，后面露出屋顶。门口在原点 */
  const town = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    glow(0, -24, 110, 60, GOLD, 0.35 * lit);
    for (const [q, w, h] of [[-56, 17, 34], [54, 18, 36], [-26, 16, 40], [28, 15, 42]]) { rect(q - w * 0.7, -h, w * 1.4, h, '#1a2544', PALE, 0.7, 0.9); for (const e of [-0.4, 0.4]) { g.beginPath(); g.rect(q + e * w - 2, -h + 5, 4, 5); fill(`rgba(255,214,136,${0.1 + 0.8 * lit})`); } roof(q, -h, w, 11); }
    rect(-82, -22, 164, 22, '#141d38', PALE, 0.95, 1.2); for (let y0 = -16, m = 0; y0 < 0; y0 += 6, m++) { seg(-81, y0, 81, y0, PALE, 0.2, 0.5); for (let q = -76 + (m % 2) * 6; q < 80; q += 12) seg(q, y0, q, y0 + 6, PALE, 0.16, 0.5); } for (let q = -82; q < 80; q += 9.2) rect(q, -26, 5, 4, '#141d38', PALE, 0.85, 0.8);
    rect(-17, -30, 34, 30, '#202c50', GOLD, 0.85, 1.1); rect(-13, -44, 26, 14, '#0c1327', PALE, 0.7, 0.8); roof(0, -43, 23, 12); g.beginPath(); g.moveTo(-7, 0); g.lineTo(-7, -12); g.arc(0, -12, 7, Math.PI, TAU); g.lineTo(7, 0); g.closePath(); fill(`rgba(255,214,136,${0.12 + 0.75 * lit})`); ink(GOLD, 0.9, 1);
  }); });
  /** 土坛：两层方土台。社坛上一棵树，稷坛上一丛谷子 */
  const mound = (x, y, k, kind, now) => { for (const [w, y0, h] of [[50, 0, 14], [38, -14, 13]]) { path([[x - w * k, y + y0 * k], [x - (w - 5) * k, y + (y0 - h) * k], [x + (w - 5) * k, y + (y0 - h) * k], [x + w * k, y + y0 * k]]); g.closePath(); fill(EARTH); ink(EARTHLINE, 0.95, 1.2); for (let q = 1; q < 3; q++) seg(x - (w - 3) * k, y + (y0 - (h * q) / 3) * k, x + (w - 3) * k, y + (y0 - (h * q) / 3) * k, EARTHLINE, 0.3, 0.6); }
    const Y = y - 27 * k; if (kind === 'tree') return tree(x, Y, 1.5 * k, now);
    for (let n = -4; n <= 4; n++) { const h = (46 - Math.abs(n) * 2.5) * k, X = x + n * 6.6 * k, sway = Math.sin(now * 0.9 + n) * 1.2 + n * 1.1 * k; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X, Y - h * 0.6, X + sway, Y - h); ink(LEAF, 0.95, 1.3); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X, Y - h * 0.4); g.quadraticCurveTo(X + e * 4 * k, Y - h * 0.62, X + e * 7 * k, Y - h * 0.42); ink(LEAF, 0.7, 0.9); } const e = n < 0 ? -1 : 1; for (let q = 0; q < 6; q++) { ell(X + sway + e * q * 1.3 * k, Y - h + q * q * 0.42 * k, 2 * k, 1.7 * k); fill(`rgba(${GOLD},0.95)`); } } };

  return {
    fief({ s, now }) {
      const H = 118; sky(1); hills(H, L, R, 1); plain(H); glow(200, H - 12, 130, 60, KING, 0.5);
      // 国与国之间的界
      for (const [x0, x1] of [[150, 60], [250, 340], [110, -170], [290, 570], [70, -420], [330, 820]]) { g.setLineDash?.([7, 5]); seg(x0, H + 6, x1, 300, PALE, 0.42, 1); g.setLineDash?.([]); }
      STATES.map((v, n) => [v, n]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, k], n]) => { const t = ramp(s, 0.4 + n * 0.32, 1.7 + n * 0.32); town(x, y, k * 0.72, t, 0.45 + 0.55 * t); const P = bez(200, H - 8, (x + 200) / 2, Math.min(H + 4, y - 60), x, y - 48 * k, 20); if (n) flow(P, t, now, 0.75, 1.1, KING); else flow([[200, H - 4], [200, H + 26], [200, y - 48 * k]], t, now, 0.75, 1.1, KING); lord(x, y - 46 * k, 4.6 * k, now, t); });
      hall(200, H + 5, 0.55); light(200, H - 15, 5, KING, 1);
    },

    tower({ s, now, p, B }) {
      const G = 240, puff = B.pride ? ramp(s, 0.1, 1.4) * (1 - ramp(s, 2.6, 4.8)) : 0, ok = B.pride ? ramp(s, 3.6, 6) : 1, lean = puff * 0.13 * (1 + 0.12 * Math.sin(now * 5));
      sky(1); hills(G - 8, L, R, 0.9); ground(G); for (const [x, k] of [[-60, 1.6], [-150, 1.3], [-260, 1.8], [-370, 1.4], [462, 1.6], [560, 1.3], [660, 1.8], [770, 1.4]]) tree(x, G + 4, k, now);
      const tiers = lerp(4, 8, p.tall), steady = p.tall; K.clouds(0.75 * p.tall);
      glow(200, G - 60, 190, 130, GOLD, 0.24 * ok);
      const [x, y] = terrace(200, G, 1, tiers, lean);
      // 高了以后，稳稳立着：底下一圈一圈托着，台身没有歪
      for (let n = 0; n < 3; n++) { ell(200, G + 6, (108 + n * 24) * steady, (8 + n * 5) * steady); ink(GOLD, steady * (0.95 - n * 0.25), 1.6); }
      // 骄傲：自己胀大，刺往外扎；收回去，又是小小一点
      if (puff > 0.02) { glow(x, y, 90 * puff, 80 * puff, RED, 0.7 * puff); for (let n = 0; n < 13; n++) { const a = (n / 13) * TAU + 0.2, c = Math.cos(a), q = Math.sin(a), len = 18 + 38 * puff + Math.sin(now * 5 + n * 2) * 3; path([[x + c * 13 - q * 4, y + q * 13 + c * 4], [x + c * len, y + q * len], [x + c * 13 + q * 4, y + q * 13 - c * 4]]); fill(`rgba(${RED},${0.5 * puff})`); ink(RED, puff, 1.3); } }
      // 台下的百姓：他一骄傲，都往后退；他不骄傲，又靠过来
      for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, j = Math.floor(n / 2), d = 112 + j * 21 + RND[n] * 10 + puff * 40; const X = 200 + e * d, Y = G + 8 + RND[n + 30] * 14; light(X, Y, 3.7, LAMP, 0.95); if (j < 4 && ok > 0.02) flow(bez(x, y + 6, 200 + e * (50 + j * 16), y + 10, X, Y - 4, 22), ok, now, 0.7 - j * 0.1, 1.2); }
      lord(x, y, lerp(6.4, 13, puff), now);
    },

    spend({ s, now }) {
      const G = 236; sky(0.95); hills(G - 8, L, R, 0.9); ground(G); for (const [x, k] of [[-60, 1.7], [-150, 1.4], [-260, 1.8], [-370, 1.4], [470, 1.7], [560, 1.4], [660, 1.8], [770, 1.5]]) tree(x, G + 4, k, now);
      const shut = ramp(s, 4.6, 6.4), need = [[268, 15], [308, 23]]; glow(118, 170, 150, 100, GOLD, 0.3 + 0.35 * shut);
      hut(362, G + 4, 1.05, ramp(s, 3.6, 5)); mat(288, G + 26, 44);
      store(114, G, 82, 112, { door: 1, skip: [23, 15] });
      // 要用的只有两件：架上空出两格，虚线圈着该放的地方，搬过去正好放满；其余一件不动，门关上
      need.forEach(([x, q], n) => {
        const kind = n ? 'bale' : 'jar', k = ramp(s, 0.2 + n * 1.3, 2.7 + n * 1.3), P = bez(182, n ? 158 : 184, 236, 128 + n * 6, x, G + 26, 24), [X, Y] = P[Math.round(k * 24)];
        for (let m = 0; m < k * 24; m += 2) { ell(P[m][0], P[m][1] - 14, 1.4, 1.4); fill(`rgba(${GOLD},0.85)`); }
        g.setLineDash?.([4, 3]); g.beginPath(); g.rect(x - 16, G - 8, 32, 35); ink(GOLD, 0.95, 1.2); g.setLineDash?.([]);
        if (kind === 'jar') jar(X, Y, 31, 1); else bale(X, Y, 26, 25, 1);
      });
      if (shut > 0.01) { rect(192, 184, 8, 42 * shut, '#5b4334', GOLD, 0.95, 1.3); }
      lord(220, G - 12, 6.2, now);
    },

    rule({ s, now }) {
      // 俯看：田地和定好的路
      g.fillStyle = '#101a34'; g.fillRect(L, -400, R - L, 1100);
      for (let y = -260; y < 320; y += 56) for (let x = L; x < R; x += 60) { const n = Math.abs(Math.round(x / 60) * 7 + Math.round(y / 56) * 3); g.beginPath(); g.rect(x + 3, y + 3, 54, 50); fill(n % 3 ? '#14223f' : '#182a45'); ink(PALE, 0.3, 0.7); for (let q = 1; q < 6; q++) n % 2 ? seg(x + 6, y + 3 + q * 8.4, x + 54, y + 3 + q * 8.4, LEAF, 0.24, 0.8) : seg(x + 3 + q * 9, y + 6, x + 3 + q * 9, y + 50, LEAF, 0.24, 0.8); }
      const road = (w, c, a) => { path(ROAD); g.lineJoin = 'miter'; g.strokeStyle = c.startsWith('#') ? c : `rgba(${c},${a})`; g.lineWidth = w; g.stroke(); };
      road(31, GOLD, 0.95); road(28, '#26325a', 1);
      for (const [x, y] of ROAD.slice(1, -1)) for (const [a, b] of [[-22, -22], [22, -22], [-22, 22], [22, 22]]) { rect(x + a - 3, y + b - 3, 6, 6, '#3a3f58', GOLD, 0.95, 1); }
      // 抄近路的那条线，他没有走
      const cut = [[78, 222], [318, 84]]; g.setLineDash?.([5, 6]); path(cut); ink(RED, 0.75 * ramp(s, 0.4, 1.4), 1.5); g.setLineDash?.([]);
      const P = [[10, 222], ...ROAD.slice(1, -1), [318, 84], [388, 84]], lens = P.slice(1).map(([x, y], n) => Math.hypot(x - P[n][0], y - P[n][1])), all = lens.reduce((a, b) => a + b, 0); let d = all * lerp(0, 0.93, cl(s / 7.4)), done = [P[0]], X = P[0][0], Y = P[0][1];
      for (let n = 0; n < lens.length; n++) { const k = cl(d / lens[n]); X = lerp(P[n][0], P[n + 1][0], k); Y = lerp(P[n][1], P[n + 1][1], k); done.push([X, Y]); d -= lens[n]; if (d <= 0) break; }
      path(done); ink(GOLD, 1, 3); glow(X, Y, 44, 44, GOLD, 0.6); lord(X, Y, 6.2, now);
    },

    full({ s, now }) {
      const G = 240, k = ramp(s, 0, 4.6), calm = ramp(s, 4.4, 6.4); sky(0.95); hills(G - 8, L, R, 0.9); ground(G); for (const [x, q] of [[-50, 1.7], [-140, 1.4], [-250, 1.8], [-370, 1.4], [450, 1.7], [540, 1.4], [650, 1.8], [770, 1.5]]) tree(x, G + 4, q, now);
      glow(200, 170, 230, 130, GOLD, 0.2 + 0.35 * k);
      store(200, G, 118, 134, { inside: (F) => {
        // 满上来的财富像水一样，涨到窗沿底下就停住
        const top = lerp(F - 20, F - 108, k), pts = []; for (let x = 84; x <= 316; x += 4) pts.push([x, top + Math.sin(x * 0.07 + now * 2) * lerp(3, 1.2, calm)]);
        path([...pts, [316, F], [84, F]]); g.closePath(); fill(`rgba(${GOLD},0.26)`); path(pts); ink('255,236,186', 1, 2.2); for (let n = 1; n < 5; n++) { path(pts.map(([x, y]) => [x, Math.min(F, y + n * 6)])); ink(GOLD, 0.5 - n * 0.09, 0.8); }
        for (const e of [-1, 1]) { const x = 200 + e * 92; rect(x - 18, F - 130, 36, 16, '#070c1c', PALE, 0.95, 1.2); for (let n = 1; n < 4; n++) seg(x - 18 + n * 9, F - 130, x - 18 + n * 9, F - 114, PALE, 0.6, 0.9); }
        seg(84, F - 113, 316, F - 113, GOLD, 0.5 + 0.5 * calm, 1.6);
      } });
      mat(200, G + 26, 30); lord(200, G + 12, 6.6, now);
    },

    long({ s, now }) {
      const G = 240, k = ramp(s, 0, 7.4); sky(0.3);
      // 星星一圈圈转过去：过了很久很久
      for (let n = 0; n < 60; n++) { const r = 34 + n * 9.2, a = RND[n] * TAU, len = (0.12 + 1.25 * k) * (0.7 + RND[n + 70] * 0.5); g.beginPath(); g.arc(200, 34, r, a, a + len); ink(n % 4 ? LAMP : GOLD, 0.34 + RND[n + 140] * 0.4, 1); const e = a + len; ell(200 + Math.cos(e) * r, 34 + Math.sin(e) * r, 1.4, 1.4); fill(`rgba(${LAMP},0.95)`); }
      hills(G - 8, L, R, 1); ground(G);
      [[66, 1.75], [336, 1.85], [-30, 2.7], [-130, 2.2], [-240, 2.8], [-350, 2.3], [430, 2.3], [530, 2.8], [640, 2.2], [750, 2.7]].forEach(([x, z]) => tree(x, G + 8, lerp(0.35, z, k), now));
      glow(200, 150, 130, 130, GOLD, 0.35); const [x, y] = terrace(200, G, 0.92, 7); for (let n = 0; n < 3; n++) ring(x, y, 19 + n * 9 + Math.sin(now * 1.4 + n), GOLD, 0.9 - n * 0.27, 1.3); lord(x, y, 6.2, now);
    },

    years({ s, now }) {
      const G = 236; sky(1); hills(G - 8, L, R, 1); ground(G); glow(200, 172, 140, 100, GOLD, 0.45);
      store(200, G, 70, 92, { inside: (F) => { const pts = []; for (let x = 134; x <= 266; x += 4) pts.push([x, F - 80 + Math.sin(x * 0.09 + now * 1.6) * 1]); path([...pts, [266, F], [134, F]]); g.closePath(); fill(`rgba(${GOLD},0.24)`); path(pts); ink('255,236,186', 1, 1.8); } });
      // 树上走过春夏秋冬：花、绿叶、黄叶、雪
      const season = (x, y, z, kind, a, now2) => at(x, y, 0, () => { g.scale(z, z); dim(a, () => {
        seg(0, 0, 0, -26, PALE, 1, 3); for (const [q, h, b] of [[-15, -44, -18], [15, -46, -20], [-8, -56, -26], [9, -58, -26], [0, -52, -24]]) seg(0, b, q, h, PALE, 0.95, 1.6);
        const w = Math.sin(now2 * 0.8 + x) * 0.8; if (kind === 3) { for (const [q, h] of [[-15, -45], [15, -47], [-8, -57], [9, -59]]) { ell(q, h, 6, 2.6); fill(`rgba(${SNOW},0.95)`); } ell(0, 0, 20, 3.4); fill(`rgba(${SNOW},0.85)`); for (let n = 0; n < 9; n++) { const t = (now2 * 0.1 + n / 9) % 1; ell((RND[n + 200] - 0.5) * 52, -72 + t * 70, 1.3, 1.3); fill(`rgba(${SNOW},0.9)`); } return; }
        const c = [BLOOM, LEAF, ORA][kind], f = ['#5a3b52', '#1b3f48', '#5c3c28'][kind]; for (const [q, h, r] of [[-14, -42, 12], [14, -43, 12], [0, -56, 15], [0, -40, 11]]) { ell(q + w, h, r, r * 0.9); fill(f); ink(c, 0.9, 1); } for (let n = 0; n < 16; n++) { ell(w + (RND[n + 220] - 0.5) * 42, -50 + (RND[n + 240] - 0.5) * 32, 1.8, 1.8); fill(`rgba(${c},0.95)`); } if (kind === 2) for (let n = 0; n < 5; n++) { ell((RND[n + 260] - 0.5) * 44, RND[n + 270] * 5, 2.4, 1.3); fill(`rgba(${ORA},0.95)`); } }); });
      [[32, 0], [88, 1], [312, 2], [368, 3]].forEach(([x, kind], n) => { const t = ramp(s, 0.2 + n * 1.5, 1.5 + n * 1.5); season(x, G + 14 + (n === 1 || n === 2 ? 8 : 0), 1.02, kind, 0.2 + 0.8 * t, now); });
      for (let n = 0; n < 6; n++) { season(-32 - n * 66, G + 14 + (n % 2) * 8, 1.05, 3 - (n % 4), 1, now); season(432 + n * 66, G + 14 + (n % 2) * 8, 1.05, n % 4, 0.2 + 0.8 * ramp(s, 5 + n * 0.3, 6 + n * 0.3), now); }
      mat(200, G + 26, 28); lord(200, G + 12, 6.4, now);
    },

    altar({ s, now }) {
      const G = 226, pass = ramp(s, 0.1, 3.4), keep = ramp(s, 3, 6.6), X = 200, Y = 232; sky(1); hills(G - 14, L, R, 1); ground(G - 10);
      for (const [x, k] of [[-120, 1.7], [-210, 1.4], [-310, 1.8], [-390, 1.4], [520, 1.7], [610, 1.4], [710, 1.8], [790, 1.5]]) tree(x, G, k, now);
      terrace(38, G - 4, 0.38, 6); at(362, G - 4, 0, () => { g.scale(0.52, 0.52); store(0, 0, 42, 84); });
      glow(200, 190, 170, 80, GOLD, 0.5 * keep); mound(134, G, 0.84, 'tree', now); mound(266, G, 0.84, 'grain', now);
      // 祖先一代传一代，传到他这里
      const N = 6; for (let n = 0; n < N; n++) { const on = ramp(pass, n * 0.13, n * 0.13 + 0.25), y = 14 + n * 31, r = lerp(2.4, 5.4, n / (N - 1)); if (n < N) seg(200, y, 200, lerp(y, n < N - 1 ? y + 31 : Y, on), ORA, 0.9 * on, 1.5); light(200, y, r, ORA, 0.25 + 0.75 * on); }
      // 富和贵都连着他；他把土坛围起来守住
      flow(bez(X - 8, Y, 90, 284, 38, G - 2, 24), keep, now, 0.95, 1.6); flow(bez(X + 8, Y, 310, 284, 362, G - 2, 24), keep, now, 0.95, 1.6);
      for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(200, G - 6, 118 + n * 7, 29 + n * 5, 0, Math.PI / 2 - Math.PI * keep, Math.PI / 2 + Math.PI * keep); ink(GOLD, keep * (0.95 - n * 0.4), 1.8 - n * 0.6); }
      lord(X, Y, 6.8, now, 0.3 + 0.7 * ramp(pass, 0.6, 1));
    },

    folk({ s, now }) {
      const H = 128, k = ramp(s, 0.6, 5), CY = 208; sky(1); hills(H - 10, L, R, 1); plain(H);
      // 城墙从这头到那头，门楼上是他
      rect(L, H - 30, R - L, 34, '#141d38', PALE, 0.9, 1.2); for (let y = H - 23, m = 0; y < H + 4; y += 7, m++) { seg(L, y, R, y, PALE, 0.18, 0.5); for (let x = L + (m % 2) * 8; x < R; x += 16) seg(x, y, x, y + 7, PALE, 0.13, 0.5); } for (let x = L; x < R; x += 13) rect(x, H - 36, 7, 6, '#141d38', PALE, 0.8, 0.8);
      rect(170, H - 44, 60, 48, '#202c50', GOLD, 0.85, 1.2); rect(177, H - 70, 46, 26, '#0c1327', PALE, 0.7, 0.9); roof(200, H - 69, 40, 20); g.beginPath(); g.moveTo(189, H + 4); g.lineTo(189, H - 18); g.arc(200, H - 18, 11, Math.PI, TAU); g.lineTo(211, H + 4); g.closePath(); fill('#0a1022'); ink(GOLD, 0.9, 1.1); lord(200, H - 56, 5.4, now);
      for (const cx of [200, -200, 600]) {
        for (const [x, y, z] of [[-150, 172, 0.74], [-96, 156, 0.6], [96, 156, 0.6], [150, 172, 0.74]]) hut(cx + x, y, z, 0.25 + 0.75 * k);
        glow(cx, CY, 180, 66, GOLD, 0.5 * k); const at2 = FOLK.map(([fx, fy, t]) => [cx + lerp(fx, Math.cos(t) * 104, k), CY + lerp(fy, Math.sin(t) * 34, k)]);
        // 邻人和邻人连起来
        at2.forEach(([x, y], n) => { const [a, b] = at2[(n + 1) % 18], [c, d] = at2[(n + 7) % 18]; seg(x, y, lerp(x, a, k), lerp(y, b, k), GOLD, 0.95 * k, 1.6); if (n % 2 === 0) seg(x, y, lerp(x, c, k), lerp(y, d, k), GOLD, 0.35 * k, 0.8); }); at2.forEach(([x, y], n) => light(x, y + Math.sin(now * 1.5 + n) * 0.6, 4.2, LAMP, 0.55 + 0.45 * k));
      }
    },

    filial({ s, now }) {
      const H = 112, k = ramp(s, 0.2, 5.6); sky(1); hills(H, L, R, 1); plain(H);
      // 远处是完完整整的一国，外面一圈金线没有缺口
      const cx = 128; glow(cx, 140, 170, 70, GOLD, 0.5); for (let n = 0; n < 2; n++) { ell(cx, 164, 112 + n * 8, 24 + n * 5, 0, Math.PI / 2, Math.PI / 2 + TAU * k); ink(GOLD, 0.95 - n * 0.45, 1.7 - n * 0.6); }
      town(cx, 170, 1.12, 1);
      for (const [x, y, z] of [[-60, 164, 0.55], [-120, 178, 0.6], [-190, 164, 0.5], [-260, 178, 0.6], [-340, 166, 0.5], [460, 178, 0.55], [530, 164, 0.5], [600, 178, 0.6], [680, 166, 0.5], [770, 178, 0.6]]) hut(x, y, z);
      g.beginPath(); g.moveTo(L, 222); g.quadraticCurveTo(200, 192, R, 222); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#0d1530'); ink(PALE, 0.85, 1.3); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(L, 222 + n * 13); g.quadraticCurveTo(200, 192 + n * 13, R, 222 + n * 13); ink(PALE, 0.16, 0.6); }
      // 祖先一代一代排下来（和土坛那一刻同一条橙线），最近的两点是父母，再到他；他低低地伏着
      const gen = [[378, 66, 2.6], [360, 94, 3.4], [336, 126, 4.4], [308, 164, 5.6], [276, 212, 7.6]], x = 146, y = lerp(216, 240, ramp(s, 0.4, 2.6));
      mat(284, 232, 40); glow(284, 206, 90, 56, ORA, 0.45); gen.forEach(([a, b, q], n) => { const next = gen[n + 1] ?? [x, y]; seg(a, b, next[0], next[1], ORA, 0.85, 1.5); }); gen.forEach(([a, b, q]) => { light(a, b, q, ORA, 1); if (q > 7) light(a + q * 2.6, b + q * 0.2, q * 0.88, ORA, 1); });
      flow(bez(cx, 172, 108, 210, x, y, 22), k, now, 1, 2); lord(x, y, 6.8, now);
    },

    edge({ s, now }) {
      const E = 206, G = 138, open = ramp(s, 0.8, 4.4), steps = Math.floor(cl(s / 6) * 9) / 9, step = Math.min(1, steps + ease(((cl(s / 6) * 9) % 1) * 2) / 9), X = lerp(66, E - 15, step), shake = Math.sin(now * 23) * 0.9; sky(0.9); hills(G, L, E, 0.6); hills(G, 352, R, 0.6);
      { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#13203f'); q.addColorStop(0.5, '#070c1c'); q.addColorStop(1, '#02040a'); g.fillStyle = q; g.fillRect(E - 4, G, 170, 500); }
      // 两边的崖壁一层一层往下收，看不到底
      const wall = (e, x0) => { const pts = [[x0, G]]; for (let n = 1; n < 14; n++) pts.push([x0 + e * (n * 2.3 + (RND[n + (e > 0 ? 300 : 320)] - 0.5) * 9), G + n * 13]); path([...pts, [e > 0 ? L : R, 400], [e > 0 ? L : R, G]]); g.closePath(); fill('#18233f'); path(pts); ink(PALE, 0.95, 1.6); seg(x0, G, e > 0 ? L : R, G, PALE, 0.95, 1.5); for (let n = 1; n < 13; n++) { const [a, b] = pts[n]; seg(a, b, a - e * (34 + RND[n + 340] * 60), b + 3, PALE, 0.42 * (1 - n / 15), 0.8); for (let m = 0; m < 9; m++) { const q = a - e * (50 + m * 58 + RND[(n * 9 + m) % 400] * 30); seg(q, b + 4, q - e * 22, b + 6, PALE, 0.15, 0.6); } } };
      wall(1, E); wall(-1, 356);
      for (let n = 0; n < 6; n++) { const w = 128 - n * 7, y = 172 + n * 21; g.beginPath(); for (let q = 0; q <= 20; q++) g.lineTo(281 - w / 2 + (q / 20) * w, y + Math.sin(q * 0.7 + now * 0.5 + n) * 2.6); ink(PALE, open * (0.34 - n * 0.05), 1); }
      // 脚边的小石子掉下去，很久都没有到底
      for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1; if (open > 0.5) { ell(E + 12 + n * 9, G + 4 + t * t * 160, 2.3 * (1 - t * 0.6), 2.3 * (1 - t * 0.6)); fill(`rgba(${LAMP},${0.95 * (1 - t)})`); } }
      for (let n = 0; n < 9; n++) if (n / 9 < step) { ell(lerp(66, E - 15, n / 9), G + 5, 3.2, 1.3); fill(`rgba(${LORD},0.75)`); }
      for (let n = 0; n < 3; n++) { ell(X + Math.sin(now * 19 + n) * 1.3, G - 13, 17 + n * 5, 15 + n * 5); ink(LORD, 0.75 - n * 0.2, 1); } lord(X + shake, G - 13, 6.8, now);
    },

    ice({ s, now }) {
      const B = 152, F = 196, k = cl(s / 7), X = lerp(36, 176, ease(k)), Y = 184, shake = Math.sin(now * 21) * 0.6; sky(1); hills(B - 2, L, R, 0.9);
      // 冰下是又黑又深的水
      { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, '#14305e'); q.addColorStop(0.5, '#081330'); q.addColorStop(1, '#03060f'); g.fillStyle = q; g.fillRect(L, F, R - L, 500); }
      for (let n = 0; n < 6; n++) { g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, F + 18 + n * 14 + Math.sin(x * 0.04 + now * 0.7 + n * 1.7) * 3); ink('120,170,235', 0.5 - n * 0.075, 1); }
      { const q = g.createLinearGradient(0, B, 0, F); q.addColorStop(0, '#2b4470'); q.addColorStop(1, '#5d7fae'); g.fillStyle = q; g.fillRect(L, B, R - L, F - B); } seg(L, B, R, B, SNOW, 0.7, 1); for (let n = 0; n < 34; n++) { const x = L + n * 37 + RND[n] * 20, y = B + 6 + RND[n + 40] * 34; seg(x, y, x + 16 + RND[n + 80] * 22, y - 2, SNOW, 0.32, 0.8); }
      rect(L, F, R - L, 5, '#a9c6ea', SNOW, 1, 1.2);
      const c = ramp(s, 1.2, 4); town(252, B + 10, 1.12, 0.2 + 0.8 * c, 0.35 + 0.65 * c);
      // 一条裂纹跟在脚后面，往两边分叉；走得轻，没有裂穿
      const main = Array.from({ length: 23 }, (_, n) => [30 + n * 6.5, Y + 3 + (RND[n + 170] - 0.5) * 7]).filter(([x]) => x < X); if (main.length > 1) { path(main); ink('250,253,255', 0.95, 1.3); }
      main.forEach(([x, y], n) => { if (n % 3 !== 1) return; const e = n % 2 ? -1 : 1, on = cl((X - x) / 24), q = 10 + RND[n + 200] * 10; path([[x, y], [x + q * 0.5 * on, y + e * 5 * on], [x + q * on, y + e * 7 * on], [x + q * 1.7 * on, y + e * (e > 0 ? 10 : 15) * on]]); ink('250,253,255', 0.8, 0.8); });
      for (let n = 0; n < 3; n++) { ell(X, Y - 6, 16 + n * 5 + Math.sin(now * 17 + n), 14 + n * 5); ink(LORD, 0.75 - n * 0.2, 1); } lord(X + shake, Y - 6, 6.8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
