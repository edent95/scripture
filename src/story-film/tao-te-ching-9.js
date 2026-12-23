// 《道德经》第 9 章的画面：装得太满的碗、磨得太尖的刀、堆满屋子的金玉、骄傲的人、搭好桥就退下的人、过了正中就往西落的太阳、圆了就缺的月亮。没有情节，只画经文说的关系。
// 和第 1 到 8、11 章同一套说法：看得见的东西 = 蓝白线，空着的地方 = 金光；做成事就退下的人是金光，别人是蓝白光；被搅动的心 = 橙色（第 3 章同一个颜色）。
// 这一章自己的说法：骄傲 = 从自己往外扎的橙色尖刺，祸患 = 同一根刺掉过头来，变红，扎向自己。金子画成圆饼，玉画成中间有孔的玉璧（当时的样子）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '还要把它装满', set: 'bowl', dur: 6.5, p: { level: 1, pour: 1 } },
  { at: '不如适可而止', set: 'bowl', dur: 6.5, p: { level: 0.66, pour: 0, calm: 1 } },
  { at: '捶磨得尖利', set: 'blade', dur: 7, p: { sharp: 1 } },
  { at: '锋芒不能长久保住', set: 'blade', dur: 7, p: { sharp: 1, worn: 1 } },
  { at: '金玉堆满了屋子', set: 'hall', dur: 7, p: { pile: 1 } },
  { at: '没有人能守得住', set: 'hall', dur: 8, p: { pile: 1, gone: 1 } },
  { at: '有钱有地位就骄傲', set: 'proud', dur: 7, p: { puff: 1 } },
  { at: '给自己留下祸患', set: 'proud', dur: 7.5, p: { puff: 1, turn: 1 } },
  { at: '事情做成了', set: 'bridge', dur: 7.5, p: { built: 1 } },
  { at: '自己就退下来', set: 'bridge', dur: 8, p: { built: 1, back: 1 } },
  { at: '这是天的道', set: 'bridge', dur: 8, p: { built: 1, back: 1, day: 1 } },
  { at: '月亮也一样', set: 'moon', dur: 8, p: { on: 1 } },
];
// 起始样子：碗里本来就有大半碗水；刀本来是钝的；骄傲之前大家离他不远
const START = { bowl: { level: 0.6, pour: 0.4, calm: 0 }, blade: { sharp: 0, worn: 0 }, hall: { pile: 0, gone: 0 }, proud: { puff: 0, turn: 0 }, bridge: { built: 0, back: 0, day: 0 }, moon: { on: 0 } };

const BODY = '#18233f', LAND = '#111a33', WOOD = '#22304f', CLAY = '#5b4334', CLAYLINE = '224,178,142', JADE = '150,214,190', WARM = '240,168,112', RED = '232,104,84', WATER = '120,170,235';

const TUFTS = (() => { const q = seeded(907); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 刀刃上崩出来的缺口：[x, 半宽, 多深]；崩下来的碎片：[从哪掉, 落到哪, 大小, 转]
const NICKS = [[146, 5, 8], [176, 8, 15], [214, 6, 10], [247, 10, 19], [283, 7, 13], [308, 6, 11]];
const CHIPS = (() => { const q = seeded(419); return Array.from({ length: 15 }, (_, n) => { const [x] = NICKS[n % NICKS.length]; return [x, x + (q() - 0.5) * 90, 3 + q() * 3.4, q() * TAU, q() * 14]; }); })();
// 屋里的金玉：[哪一种, x, y, 大小, 第几个落下, 往哪边散, 第几个散掉]
const HOARD = (() => {
  const q = seeded(271), out = [];
  for (let n = 0; n < 11; n++) { const half = 108 - n * 0.8; for (let x = -half; x <= half; x += 14.4) out.push([q() < 0.42 ? 'jade' : 'gold', 200 + x + (q() - 0.5) * 7 + (n % 2) * 6, 217 - n * 10.4 + (q() - 0.5) * 3, 0.85 + q() * 0.35, n / 11 * 0.62 + q() * 0.1, 0, q()]); }
  return out.map((t) => { t[5] = (t[1] < 200 ? -1 : 1) * (0.7 + q() * 0.6); return t; });
})();
const CROWD = (() => { const q = seeded(97); return Array.from({ length: 34 }, (_, n) => { const e = n % 2 ? 1 : -1, d = n < 12 ? 52 + Math.floor(n / 2) * 17 + q() * 9 : 172 + q() * 440; return [e, d, 234 + q() * 24, q() * 9]; }); })();
const THORNS = (() => { const q = seeded(53); return Array.from({ length: 9 }, (_, n) => [Math.PI + 0.08 + (n / 8) * (Math.PI - 0.16), 66 + q() * 28, n < 5 ? 1 : -1]); })();
const FOLK = (() => { const q = seeded(643); return Array.from({ length: 27 }, (_, n) => [(n + q() * 0.7) / 27, (q() - 0.5) * 5, 3 + q() * 0.7]); })();
const TREES = [[330, 1.05], [372, 0.8], [-92, 1.1], [-138, 0.8], [-190, 1], [-300, 1.1], [-372, 0.8], [452, 1], [530, 0.85], [610, 1.1], [700, 0.9], [782, 1]];

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c === GOLD ? '255,226,158' : c},${cl(0.9 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, move = 0) => { for (const [x, v, h] of TUFTS) { const X = L + ((((x - L - move) % (R - L)) + (R - L)) % (R - L)); if (Math.abs(X - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(X, y, X + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, 0.4, 0.7); } };
  const tree = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); seg(0, 0, 0, -24, PALE, 0.8, 2.2); seg(0, -14, 7, -24, PALE, 0.7, 1.2); seg(0, -12, -7, -22, PALE, 0.7, 1.2); for (const [dx, dy, r] of [[-9, -27, 8], [9, -28, 8], [0, -36, 10], [0, -25, 7]]) { ell(dx, dy, r, r * 0.82); fill('#1d3550'); ink(PALE, 0.7, 0.9); g.beginPath(); g.arc(dx, dy, r * 0.55, 0.4, 2.4); ink(PALE, 0.3, 0.6); } });

  // ── 碗，剖开看：底在原点，口在 -84 ──
  const outer = () => { g.beginPath(); g.moveTo(-26, 0); g.lineTo(-21, -10); g.bezierCurveTo(-58, -16, -72, -48, -74, -84); g.lineTo(74, -84); g.bezierCurveTo(72, -48, 58, -16, 21, -10); g.lineTo(26, 0); g.closePath(); };
  const inner = () => { g.beginPath(); g.moveTo(-66, -85); g.bezierCurveTo(-64, -50, -50, -23, -14, -20); g.lineTo(14, -20); g.bezierCurveTo(50, -23, 64, -50, 66, -85); g.closePath(); };

  // ── 刀 ──
  const TIP = 344, SPINE = 176;
  const edgeY = (x, sharp) => { const k = (x - 112) / (TIP - 112), keen = 128 - 3 * Math.sin(k * Math.PI) + 26 * cl((k - 0.66) / 0.34) ** 2, dull = 146 + 2.2 * Math.sin(x * 0.17) + 1.6 * Math.sin(x * 0.41) + 16 * cl((k - 0.8) / 0.2) ** 2; return lerp(dull, keen, sharp); };

  const spineY = (x) => SPINE - 22 * cl((x - 284) / (TIP - 284)) ** 1.6;
  const goods = (kind, x, y, z, a) => {
    if (a <= 0.01) return; g.globalAlpha = a;
    if (kind === 'gold') { ell(x, y, 8.6 * z, 5.2 * z); fill('#7a5f2c'); ink(GOLD, 1, 1.1); ell(x, y - 1.4 * z, 5.4 * z, 2.7 * z); ink('255,230,170', 0.75, 0.7); } else { ell(x, y, 7.4 * z, 7 * z); fill('#24504e'); ink(JADE, 1, 1.1); ell(x, y, 2.5 * z, 2.3 * z); fill('#0a1022'); ink(JADE, 0.9, 0.8); ell(x, y, 4.9 * z, 4.6 * z); ink(JADE, 0.35, 0.5); }
    g.globalAlpha = 1;
  };

  /** 月亮的样子：f 0 看不见，0.5 圆，1 又看不见。先亮右边，后剩左边（北半球看到的） */
  const phase = (x, y, r, f, a) => {
    ell(x, y, r, r); g.globalAlpha = a; fill('#1a2647'); g.globalAlpha = 1; ink(GOLD, 0.45 * a, r > 20 ? 1 : 0.7);
    const e = f <= 0.5 ? 1 : -1;
    g.beginPath(); for (let n = 0; n <= 24; n++) { const t = -Math.PI / 2 + (n / 24) * Math.PI; g.lineTo(x + e * Math.cos(t) * r, y + Math.sin(t) * r); }
    for (let n = 24; n >= 0; n--) { const t = -Math.PI / 2 + (n / 24) * Math.PI; g.lineTo(x + e * Math.cos(t) * r * Math.cos((f <= 0.5 ? f : 1 - f) * TAU), y + Math.sin(t) * r); }
    g.closePath(); g.globalAlpha = a; fill('#ecdcae'); g.globalAlpha = 1;
  };

  return {
    // 一只拿着的碗：一直倒，满了，从两边漫出来；停手以后留着一段空，拿着走也不洒
    bowl({ now, p, half }) {
      const G = 246, calm = p.calm, full = ramp(p.level, 0.86, 1), walk = now * 26 * calm;
      sky(0.8); hills(216, L, R, 0.7); ground(218); tufts(226, 292, half, walk);
      const by = 190 + Math.sin(now * 2.6) * 1.6 * calm, tilt = Math.sin(now * 2.1) * 0.05 * full * (1 - calm), z = 1.22;
      const puddle = full * (1 - calm); if (puddle > 0.01) for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { ell(200 + e * 96, G, (15 + n * 12) * puddle, (3.4 + n * 2.6) * puddle); ink(WATER, 0.7 - n * 0.2, 1); }
      // 拿着它的人：碗底下一点光，两道弧线托住碗
      for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200, by + 34); g.quadraticCurveTo(200 + e * 62, by + 30, 200 + e * 74, by - 32); ink(LAMP, 0.6, 1.3); }
      light(200, by + 34, 6, LAMP, 1);
      at(200, by, tilt, () => {
        g.scale(z, z);
        for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 72, -68); g.bezierCurveTo(e * 92, -72, e * 90, -40, e * 62, -40); ink(CLAYLINE, 0.95, 4); g.beginPath(); g.moveTo(e * 72, -68); g.bezierCurveTo(e * 92, -72, e * 90, -40, e * 62, -40); ink('91,67,52', 1, 1.8); }
        outer(); fill(CLAY); ink(CLAYLINE, 0.95, 1.5);
        g.save(); outer(); g.clip(); for (let y = 5; y < 84; y += 6) { g.beginPath(); g.ellipse(0, -y, 80, 5, 0, 0, Math.PI); ink(CLAYLINE, 0.22, 0.6); } g.restore();
        inner(); fill('#0a1022'); g.save(); inner(); g.clip();
        const top = lerp(-22, -86, p.level), wave = (x) => top + Math.sin(x * 0.11 + now * 3) * lerp(1.7, 0.5, calm) - x * Math.sin(tilt);
        if (calm > 0.01) { g.save(); g.translate(0, (top - 84) / 2 - 2); g.scale(3.4, 1); haze(0, 0, 22, calm * (0.9 + 0.1 * Math.sin(now * 1.6))); g.restore(); }
        const pts = []; for (let x = -72; x <= 72; x += 4) pts.push([x, wave(x)]); path([...pts, [72, 0], [-72, 0]]); g.closePath(); fill('#2c4d80'); path(pts); ink(LAMP, 1, 1.5);
        for (let n = 1; n < 7; n++) { path(pts.map(([x, y]) => [x, y + n * 9])); ink(LAMP, 0.24, 0.6); }
        g.restore(); inner(); ink(calm > 0.4 ? GOLD : CLAYLINE, 0.8, 1);
      });
      // 倒进来的水，和漫出来的水
      const top = by - z * lerp(22, 85, p.level);
      if (p.pour > 0.02) { for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(200 + n * 2.6, -140); g.lineTo(200 + n * 2.2 + Math.sin(now * 9 + n) * 0.8, top); ink(WATER, 0.9 * p.pour, 1.9); } for (let n = 0; n < 3; n++) { const t = (now * 0.7 + n / 3) % 1; ell(200, top, 6 + t * 40, (6 + t * 40) * 0.09); ink(LAMP, 0.7 * (1 - t) * p.pour, 0.9); } }
      const over = full * (1 - calm); if (over > 0.02) for (const e of [-1, 1]) {
        for (let n = 0; n < 5; n++) { const x = 200 + e * (90 + n * 2.4); g.beginPath(); g.moveTo(200 + e * 78, by - 104); g.bezierCurveTo(x - e * 2, by - 107, x + e * 4, by - 90, x + e * 5, by - 60); g.lineTo(x + e * (4 + Math.sin(now * 5 + n)), G); ink(WATER, over * (0.85 - n * 0.1), 1.6); }
        for (let n = 0; n < 9; n++) { const t = (now * 1.1 + n / 9) % 1; ell(200 + e * (98 + (n % 4) * 5 + t * 8), by - 96 + t * t * (G - by + 92), 1.6, 2.6); fill(`rgba(${LAMP},${over * 0.9})`); }
      }
    },

    // 一把刀：锤子捶、磨石磨，越来越尖；然后崩口、断尖、不亮了
    blade({ s, now, p, B, half }) {
      const G = 236, { sharp, worn } = p, live = B.p.worn ? 0 : 1, shine = sharp * (1 - worn);
      sky(0.75); hills(G - 6, L, R, 0.55); ground(G); tufts(G + 10, 296, half);
      // 垫着的石头
      path([[126, G + 6], [136, 180], [292, 180], [304, G + 6]]); g.closePath(); fill('#1c2846'); ink(PALE, 0.85, 1.3); for (let n = 1; n < 7; n++) seg(134 - n * 1.2 + (n % 2) * 16, 180 + n * 8.6, 296 + n * 1.2 - (n % 3) * 20, 180 + n * 8.6, PALE, 0.2, 0.6);
      haze(236, 128, 130, 0.28 * shine, LAMP);
      // 刀柄和柄头的环
      g.beginPath(); g.roundRect(48, 153, 70, 17, 4); fill('#3a2c26'); ink(CLAYLINE, 0.9, 1.2); for (let n = 0; n < 9; n++) seg(56 + n * 6.6, 153, 52 + n * 6.6, 170, CLAYLINE, 0.6, 1); ring(37, 161.5, 11, CLAYLINE, 0.95, 3);
      // 刀身
      const end = lerp(lerp(332, TIP, sharp), 322, worn), pts = [];
      for (let x = 112; x < end; x += 1.5) { let y = edgeY(x, sharp); for (const [nx, w, d] of NICKS) y += Math.max(0, 1 - Math.abs(x - nx) / w) * d * worn; pts.push([x, y]); }
      const last = edgeY(end, sharp); pts.push([end, last]);
      const shape = () => { path([[112, SPINE], ...pts, ...(worn > 0.05 ? [[end - 5, last + 6]] : []), ...Array.from({ length: 13 }, (_, n) => { const x = lerp(end - 1, 284, n / 12); return [x, Math.max(spineY(x), edgeY(x, sharp) + 1)]; })]); g.closePath(); };
      shape(); { const q = g.createLinearGradient(0, 124, 0, SPINE); q.addColorStop(0, '#42588a'); q.addColorStop(1, '#1e2b4c'); g.fillStyle = q; g.fill(); }
      g.save(); shape(); g.clip();
      const bevel = []; for (let x = 112; x <= TIP; x += 4) bevel.push([x, edgeY(x, sharp)]);
      path([...bevel, ...bevel.map(([x, y]) => [x, y + 14]).reverse()]); g.closePath(); fill(`rgba(214,230,255,${0.1 + 0.62 * shine})`);
      path(bevel.map(([x, y]) => [x, y + 14])); ink(LAMP, 0.6, 0.9); for (let x = 116; x < TIP; x += 5) seg(x, edgeY(x, sharp) + 1, x - 4, edgeY(x, sharp) + 13, LAMP, 0.16 + 0.2 * shine, 0.6);
      seg(118, SPINE - 7, 336, SPINE - 7, PALE, 0.35, 0.7); g.restore();
      shape(); ink(PALE, 0.9, 1.3); path(pts); ink(shine > 0.4 ? '244,249,255' : LAMP, 0.6 + 0.4 * shine, 1.2 + shine);
      // 锋芒：刃上走过去的亮光和刀尖的星芒
      if (shine > 0.05) { const x = 120 + ((now * 70) % 215); light(x, edgeY(x, sharp), 2, LAMP, 0.9 * shine); const gx = end, gy = last, q = 20 + 5 * Math.sin(now * 3); haze(gx, gy, 34, 0.8 * shine, LAMP); for (const [dx, dy] of [[1, 0], [0, 1], [0.45, 0.45], [0.45, -0.45]]) seg(gx - dx * q, gy - dy * q, gx + dx * q, gy + dy * q, '244,249,255', shine, 1); }
      if (live) {
        // 先捶，后磨
        const ham = 1 - ramp(s, 3, 3.6), hit = Math.abs(Math.sin(now * 4.4)), hx = 170 + Math.min(s, 3.2) * 38, hy = edgeY(hx, sharp) - hit * 34;
        if (ham > 0.01) { g.globalAlpha = ham; at(hx, hy, hit * 0.22, () => { g.beginPath(); g.roundRect(-13, -26, 26, 26, 3); fill('#2c3a5e'); ink(LAMP, 1, 1.4); seg(-9, -6, 9, -6, LAMP, 0.5, 0.8); g.beginPath(); g.roundRect(-84, -18, 71, 8, 3); fill('#3a2c26'); ink(CLAYLINE, 0.95, 1.1); }); g.globalAlpha = 1; if (hit < 0.4) for (let n = 0; n < 11; n++) { const t = Math.PI + (n / 10) * Math.PI; seg(hx + Math.cos(t) * 12, hy + hit * 34 + Math.sin(t) * 6, hx + Math.cos(t) * (20 + (n % 3) * 8), hy + hit * 34 + Math.sin(t) * (13 + (n % 3) * 7), WARM, (1 - hit / 0.4) * ham, 1.3); } }
        const grind = ramp(s, 3.4, 4.2); if (grind > 0.01) { const x = 206 + Math.sin(now * 2.4) * 58, y = edgeY(x, sharp); g.globalAlpha = grind; at(x, y - 1, 0, () => { g.beginPath(); g.roundRect(-30, -17, 60, 17, 4); fill('#6a6470'); ink('226,214,206', 1, 1.4); for (let n = 0; n < 6; n++) seg(-22 + n * 9, -13, -26 + n * 9, -4, PALE, 0.4, 0.7); }); g.globalAlpha = 1; for (let n = 0; n < 8; n++) { const t = (now * 1.6 + n / 8) % 1, e = Math.cos(now * 2.4) > 0 ? -1 : 1; ell(x + e * (30 + t * 26), y - 2 - Math.sin(t * Math.PI) * (6 + (n % 3) * 5), 1.2, 1.2); fill(`rgba(${WARM},${grind * (1 - t)})`); } }
      }
      // 崩下来的碎片，掉在地上不消失
      if (worn > 0.02) { for (const [x0, x1, r, t, d] of CHIPS) { const y0 = edgeY(x0, 1), y = lerp(y0, G + 6 + d, worn * worn) - Math.sin(Math.PI * worn) * 26; at(lerp(x0, x1, worn), y, t + worn * 4, () => { path([[-r, r * 0.6], [r, r * 0.4], [0, -r]]); g.closePath(); fill('#42588a'); ink(LAMP, 0.95, 1); }); }
        at(lerp(334, 346, worn), lerp(150, G + 10, worn * worn) - Math.sin(Math.PI * worn) * 22, worn * 2.6, () => { path([[-10, -8], [12, 6], [-9, 9], [-5, 1]]); g.closePath(); fill('#42588a'); ink(LAMP, 1, 1.2); }); }
    },

    // 一间堆满金玉的屋子；有人在前面来回守着，金玉还是化成沙，往两边流走
    hall({ s, now, p, B, half }) {
      const F = 224, { gone } = p, pile = B.p.gone ? 1 : cl(s / 6); sky(0.85); hills(F - 2, L, R, 0.7); ground(F + 14); tufts(F + 30, 296, half);
      // 台基、后墙、柱子
      g.beginPath(); g.rect(58, F, 284, 14); fill('#1c2846'); ink(PALE, 0.9, 1.3); for (let x = 74; x < 340; x += 20) seg(x, F + 2, x, F + 13, PALE, 0.25, 0.6);
      g.beginPath(); g.rect(80, 104, 240, F - 104); fill('#0c1328'); for (let x = 92; x < 320; x += 12) seg(x, 106, x, F, PALE, 0.09, 0.6);
      haze(200, 180, 130, 0.5 * pile * (1 - gone * 0.85));
      for (const [kind, x, y, z, k, , o] of HOARD) { const t = ramp(pile, k, k + 0.24), away = ramp(gone, o * 0.72, o * 0.72 + 0.22), keep = o > 0.7 && y > 213 ? 1 : 1 - away; if (y < 112) continue; goods(kind, x, lerp(y - 60, y, t * t), z, cl(t * 1.6) * keep); }
      // 化成的沙：从两边柱子中间流出去，越远越淡
      if (gone > 0.02) for (let n = 0; n < 420; n++) { const [kind, x, y, , , e] = HOARD[(n * 7) % HOARD.length], t = (now * 0.13 + n * 0.6180339) % 1, dir = Math.sign(e), X = x + dir * t * (150 + 130 * Math.abs(e)), Y = lerp(y, F - 20 + (n % 9) * 3.6, ease(t * 1.8)) + Math.sin(t * 7 + n) * 5 + t * 14; g.fillStyle = `rgba(${kind === 'jade' ? JADE : GOLD},${gone * Math.sin(Math.PI * t) * 0.95})`; g.fillRect(X, Y, 2.4, 2.4); }
      for (const x of [80, 140, 260, 320]) { g.beginPath(); g.rect(x - 4.5, 100, 9, F - 100); fill('#2a3a60'); ink(PALE, 0.95, 1.2); seg(x - 1.5, 104, x - 1.5, F - 3, PALE, 0.35, 0.6); g.beginPath(); g.rect(x - 7, F - 5, 14, 5); fill('#2a3a60'); ink(PALE, 0.9, 1); g.beginPath(); g.rect(x - 10, 98, 20, 6); fill('#2a3a60'); ink(PALE, 0.9, 1); }
      // 屋顶
      g.beginPath(); g.moveTo(40, 100); g.quadraticCurveTo(96, 86, 122, 48); g.lineTo(278, 48); g.quadraticCurveTo(304, 86, 360, 100); g.closePath(); fill('#1a2545'); ink(PALE, 0.95, 1.5); for (let n = 1; n < 26; n++) { const k = n / 26, a = lerp(122, 278, k), b = lerp(40, 360, k); g.beginPath(); g.moveTo(a, 49); g.quadraticCurveTo(lerp(a, b, 0.32), 86, b, 99); ink(PALE, 0.28, 0.7); } g.beginPath(); g.roundRect(114, 42, 172, 7, 3); fill('#2a3a60'); ink(PALE, 0.95, 1.2);
      // 守着的人：左右来回跑
      const v = lerp(0.7, 2, gone), x = 200 + Math.sin(now * v) * lerp(30, 118, gone); light(x, F + 27, 5.4, LAMP, 1);
      if (gone > 0.05) for (let n = 1; n < 6; n++) { const q = 200 + Math.sin((now - n * 0.09) * v) * 118; ell(q, F + 27, 3.4 - n * 0.5, 3.4 - n * 0.5); fill(`rgba(${LAMP},${gone * (0.42 - n * 0.07)})`); }
    },

    // 高台上的一个人：越来越大，刺往外扎，别人都退开；然后同一根刺掉过头来，扎向他自己
    proud({ now, p, half }) {
      const { puff, turn } = p, X = 200, Y = 136; sky(0.8); hills(220, L, R, 0.7); ground(222); tufts(232, 296, half);
      for (let n = 0; n < 4; n++) { const w = 118 - n * 24, y = 222 - n * 18; g.beginPath(); g.rect(X - w, y - 14, w * 2, 18); fill(n % 2 ? '#1c2846' : '#212e50'); ink(PALE, 0.85, 1.2); for (let x = -w + 10; x < w; x += 16) seg(X + x + (n % 2) * 6, y - 11, X + x + (n % 2) * 6, y + 1, PALE, 0.16, 0.6); }
      for (const [k, x, y] of [['gold', 176, 151], ['gold', 164, 150], ['jade', 171, 143], ['gold', 226, 151], ['jade', 238, 149], ['gold', 230, 143]]) goods(k, x, y, 0.85, 1);
      for (const [e, d, y, t] of CROWD) { const x = X + e * (d + puff * 48); if (Math.abs(x - X) < half + 30) light(x, y + Math.sin(now * 1.4 + t), 3.4, LAMP, 0.95); }
      const len = puff * (1 + 0.05 * Math.sin(now * 2.3)), mix = (a, b) => a.split(',').map((v, n) => Math.round(lerp(+v, +b.split(',')[n], turn))).join(','), c = mix(WARM, RED), r = lerp(lerp(5, 13, puff), 6.5, turn);
      haze(X, Y, lerp(70, 96, turn), lerp(0.5, 0.26, turn) * puff, c);
      // 一根刺：根粗头尖。骄傲时尖头朝外；然后各自掉过头来，尖头扎到他身上
      THORNS.forEach(([t, far, e], n) => {
        const k = ease(turn * 1.5 - (n % 4) * 0.16), size = far * len; if (size < 1) return;
        const mid = lerp(r + 3 + size / 2, r - 2 + size / 2, k), w = lerp(4.2, 5, k);
        at(X + Math.cos(t) * mid, Y + Math.sin(t) * mid, t + e * Math.PI * k, () => { g.beginPath(); g.moveTo(size / 2, 0); g.quadraticCurveTo(0, -w * 0.45, -size / 2, -w); g.quadraticCurveTo(-size / 2 + 4, 0, -size / 2, w); g.quadraticCurveTo(0, w * 0.45, size / 2, 0); g.closePath(); g.globalAlpha = 0.42; fill(`rgb(${c})`); g.globalAlpha = 1; ink(c, 1, 1.3); seg(-size / 2 + 6, 0, size * 0.3, 0, c, 0.5, 0.6); });
      });
      light(X, Y, r * (1 + 0.04 * Math.sin(now * 2.4)), puff < 0.3 ? LAMP : WARM, 1 - 0.35 * turn);
    },

    // 一座桥：搭好了，搭桥的人退到远处，别人在桥上走；太阳升到正中，也往西落
    bridge({ s, now, p, B, half }) {
      const G = 204, { back, day } = p, built = B.p.back ? 1 : cl(s / 6.6), A = 116, Z = 292, W = 230;
      const d = B.p.day ? ramp(s, 0.2, 7) : 0, ang = lerp(Math.PI * 0.98, Math.PI * 0.13, d), sx = 200 + Math.cos(ang) * 172, sy = 176 - Math.sin(ang) * 132;
      sky(1 - 0.75 * day); dawn(day * 0.62);
      if (day > 0.01) { // 走过的路：一道弧，正中最高处留一个圈。东在左，西在右
        g.beginPath(); for (let t = Math.PI * 0.98; t >= ang; t -= 0.03) g.lineTo(200 + Math.cos(t) * 172, 176 - Math.sin(t) * 132); ink('255,226,158', 0.75 * day, 1.4);
        if (d > 0.55) { const a = ramp(d, 0.55, 0.7); g.setLineDash?.([3, 4]); ring(200, 44, 14, '255,226,158', 0.85 * a, 1.2); g.setLineDash?.([]); }
        haze(sx, sy, 74, 0.8 * day); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.08, q = 20 + (n % 2) * 6; seg(sx + Math.cos(t) * 17, sy + Math.sin(t) * 17, sx + Math.cos(t) * q, sy + Math.sin(t) * q, '255,226,158', 0.9 * day, 1.2); } ell(sx, sy, 13, 13); g.globalAlpha = day; fill('#ffe6a8'); g.globalAlpha = 1;
      }
      hills(G, L, R, 1); g.fillStyle = LAND; g.fillRect(L, G, R - L, 600);
      // 他退去的小山坡，在左边
      g.beginPath(); g.moveTo(-60, G); g.bezierCurveTo(-10, G - 4, 14, 158, 48, 157); g.bezierCurveTo(78, 157, 84, G - 6, 112, G); g.closePath(); fill('#16213f'); ink(PALE, 0.8, 1.1); for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(8 + n * 3, 182 + n * 4); g.quadraticCurveTo(46, 158 + n * 9, 84 - n * 2, 184 + n * 4); ink(PALE, 0.2, 0.6); }
      for (const [x, z] of TREES) if (Math.abs(x - 200) < half + 20) tree(x, G + 1, z);
      // 河：两岸是斜下去的土坡
      const river = () => { g.beginPath(); g.moveTo(A, G); g.bezierCurveTo(A + 10, G + 22, A + 26, G + 30, A + 34, G + 62); g.quadraticCurveTo(A + 44, 300, A + 74, 330); g.lineTo(Z - 70, 330); g.quadraticCurveTo(Z - 40, 300, Z - 32, G + 58); g.bezierCurveTo(Z - 24, G + 28, Z - 8, G + 20, Z, G); };
      river(); fill('#0e1a38'); g.save(); river(); g.clip(); path([[A, W], [Z, W], [Z, 700], [A, 700]]); g.closePath(); fill('#1a3260'); for (let n = 0; n < 8; n++) { g.beginPath(); for (let x = A; x <= Z; x += 6) g.lineTo(x, W + n * 8 + Math.sin(x * 0.09 + now * 1.6 + n * 1.3) * 1.5); ink(n ? PALE : LAMP, n ? 0.36 - n * 0.03 : 0.9, n ? 0.7 : 1.2); } g.restore();
      seg(L, G, A, G, PALE, 0.9, 1.3); seg(Z, G, R, G, PALE, 0.9, 1.3); river(); ink(PALE, 0.7, 1.1); for (let n = 0; n < 6; n++) { seg(A - 14, G + 8 + n * 11, A - 2 + n, G + 8 + n * 11, PALE, 0.3, 0.6); seg(Z + 2 - n, G + 8 + n * 11, Z + 14, G + 8 + n * 11, PALE, 0.3, 0.6); }
      // 桥：桥桩先立，木板从右往左一块块铺
      for (let n = 0; n < 4; n++) { const x = 264 - n * 40, k = ramp(built, n * 0.16, n * 0.16 + 0.22); if (k > 0.01) for (const e of [-5, 5]) { g.beginPath(); g.rect(x + e - 2.5, G + 2, 5, 62 * k); fill('#4a392f'); ink(CLAYLINE, 0.9 * k, 1); } }
      const N = 20, w = (Z - A + 20) / N; for (let n = 0; n < N; n++) { const k = ramp(built, 0.08 + n * 0.04, 0.18 + n * 0.04); if (k <= 0.01) continue; const x = Z + 10 - (n + 1) * w; g.globalAlpha = k; g.beginPath(); g.rect(x, G - 4 - (1 - k) * 26, w - 0.8, 8); fill('#5b4334'); ink(CLAYLINE, 1, 1); if (n % 3 === 1) { seg(x + w / 2, G - 4, x + w / 2, G - 17, CLAYLINE, 0.9 * k, 1.5); } g.globalAlpha = 1; }
      const rail = ramp(built, 0.86, 1); if (rail > 0.01) seg(Z + 6, G - 17, lerp(Z + 6, A - 6, rail), G - 17, CLAYLINE, 0.95, 1.6);
      // 过桥的人
      if (back > 0.02) for (const [k, dy, r] of FOLK) { const x = L + ((k * (R - L) + now * 13) % (R - L)); if (Math.abs(x - 200) < half + 20) light(x, G - 9 + dy * 0.5, r, LAMP, 0.95 * ramp(back, 0.25, 0.9)); }
      // 他：跟着铺到哪站到哪；做完就走上左边的山坡，越来越远、越来越小
      const bx = lerp(Z + 12, 104, ramp(built, 0.06, 0.96)), k = ease(back), u = 1 - k, px = u * u * bx + 2 * u * k * 88 + k * k * 47, py = u * u * (G - 11) + 2 * u * k * 180 + k * k * 151;
      if (back > 0.02) for (let n = 1; n < 9; n++) { const t = (n / 9) * k, q = 1 - t; ell(q * q * 104 + 2 * q * t * 88 + t * t * 47, q * q * (G - 11) + 2 * q * t * 180 + t * t * 151, 1.1, 1.1); fill(`rgba(${GOLD},${0.6 * back})`); }
      light(px, py, lerp(6.2, 4, k), GOLD, 1);
    },

    // 月亮：弯的，慢慢圆，圆了又慢慢缺。底下一排小的，是走过的每一天
    moon({ s, now, p, half }) {
      const f = lerp(0.1, 0.87, ramp(s, 0.2, 7.2)), G = 252, full = Math.sin(Math.PI * f) ** 3; sky(1); haze(200, 104, 150, (0.12 + 0.4 * full) * p.on);
      hills(G, L, R, 1); ground(G); tufts(G + 8, 298, half);
      phase(200, 104, 52, f, 1);
      g.save(); g.beginPath(); g.arc(200, 104, 52, 0, TAU); g.clip(); for (const [x, y, r] of [[14, -18, 11], [22, 16, 7], [-16, 18, 10], [-22, -16, 7], [0, 2, 5], [4, 34, 6], [-36, 4, 5], [36, -4, 5]]) { ell(200 + x, 104 + y, r, r); fill('rgba(110,92,60,0.2)'); ell(200 + x, 104 + y, r, r, 0, 2.6, 5.4); ink('112,92,56', 0.55, 0.9); } g.restore();
      const N = 13; for (let n = 0; n < N; n++) { const q = lerp(0.1, 0.87, n / (N - 1)), k = ramp(f, q - 0.03, q + 0.01), x = 200 + (n - 6) * 25, y = 206 - Math.cos(((n - 6) / 6) * 1.2) * 14, near = 1 - cl(Math.abs(f - q) / 0.05); if (k > 0.01) { phase(x, y, 7.5, q, k); if (near > 0.01) ring(x, y, 11.5, GOLD, near, 1.2); } else ring(x, y, 7.5, PALE, 0.25, 0.7); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
