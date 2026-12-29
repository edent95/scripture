// 《约伯记》第 14 章的画面：花开又谢、影子飞过、砍了的树闻到水又发芽、干了的河、封在口袋里的过犯、水磨石头。
// 约伯 = 金；别人 = 蓝白；死了的 = 地底下只剩一圈暗的光；过犯 = 红石子；上帝只画上面来的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, HOLY, RED } from './job-kit.js';
import { CLAY, CLINE, DRY, LEAF, RN, WOOD, blank, jobMore, reel, wrap } from './job-13.js';

export const BEATS = reel([
  ['满是搅扰', 'heap', 5],
  ['他像花一样长出来', 'flower', 7],
  ['他像影子一样飞逝', 'shadow', 7],
  ['你也要睁眼盯着吗', 'watch', 6],
  ['谁能从不洁净的里面', 'mud', 7],
  ['你立了界限', 'limit', 6],
  ['好让他像雇工一样', 'hired', 6],
  ['就算被砍倒', 'stump', 7, { cut: 1 }],
  ['树桩在尘土里死了', 'stump', 5, { cut: 1, old: 1 }],
  ['一闻到水气', 'stump', 8, { cut: 1, old: 0, wet: 1 }],
  ['他在哪里呢', 'gone', 7],
  ['水从海里流尽', 'dry', 7],
  ['直到天都没有了', 'asleep', 7],
  ['但愿你把我藏在阴间', 'hidden', 7, { up: 0 }],
  ['在我服役的全部日子里', 'guard', 7],
  ['那时你一叫', 'called', 7],
  ['那时你会数着我的脚步', 'steps', 7],
  ['我的过犯会封在口袋里', 'bag', 8],
  ['可是，山会崩塌', 'slide', 7],
  ['水能磨掉石头', 'wear', 8],
  ['你永远压倒他', 'sent', 7],
  ['他的儿子们得了尊荣', 'sons', 8],
]);
const START = { ...blank(BEATS), stump: { cut: 0, old: 0, wet: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, ring, light, sky, hills, dawn, palm } = K, M = jobMore(K);
  const { night, rock, gust, beam, bricks, way, poly, box, glow, dim, heap, soul, circle, above, below, bez, along, part, ground } = M;
  /** 往下淌的水：从 (x0, y0) 到 (x1, y1)，宽 w */
  const fall = (x, y0, y1, w, now, a = 1) => { for (let n = 0; n < 11; n++) { const u = n / 10 - 0.5, t = wrap(now * 1.1 + RN[n][0], 1); seg(x + u * w, y0, x + u * w * 1.1, y1, n % 2 ? LAMP : '96,146,206', 0.42 * a, w / 9); seg(x + u * w, lerp(y0, y1, t * 0.8), x + u * w * 1.1, lerp(y0, y1, t * 0.8 + 0.2), LAMP, 0.9 * a, 1.4); } };
  return {
    heap({ now }) { sky(0.8); above(0.42, 200, 214); circle(now, { who: 1 }); },
    flower({ now, s }) { // 一朵花长出来、开了、又垂下去，花瓣落在地上
      night(0.9, 220); const up = ramp(s, 0, 1.6), open = ramp(s, 1, 2.6), wilt = ramp(s, 3.2, 6); for (let n = 0; n < 46; n++) { const x = -80 + n * 13 + RN[n][0] * 8, h = 7 + RN[n][1] * 13; g.beginPath(); g.moveTo(x, 224); g.quadraticCurveTo(x, 224 - h * 0.6, x + (RN[n][2] - 0.5) * 9, 224 - h); ink(LEAF, 0.45, 0.9); }
      const hx = lerp(200, 262, wilt), hy = lerp(222 - 134 * up, 150, wilt), P = bez(200, 224, 196, lerp(150, 64, wilt), hx, hy); path(P); ink(wilt > 0.6 ? '168,166,120' : LEAF, 1, 3); for (const [u, e] of [[0.26, -1], [0.4, 1]]) { const [x, y] = along(P, u); at(x, y, e * lerp(0.5, 1.3, wilt), () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(e * 18, -15, e * 44 * up, -6); g.quadraticCurveTo(e * 20, 6, 0, 0); fill('#23463f'); ink(LEAF, 0.9 - 0.3 * wilt, 1.1); }); }
      at(hx, hy, wilt * 2.4, () => { for (let n = 0; n < 7; n++) { const t = -Math.PI / 2 + (n - 3) * 0.44 * open, on = cl(1 - (wilt * 7 - n * 0.9)); if (n % 2 && on <= 0) continue; at(0, 0, t + Math.PI / 2, () => { const z = 46 * lerp(0.4, 1, open) * (1 - 0.35 * wilt); g.beginPath(); g.moveTo(0, 2); g.bezierCurveTo(-17 * open - 5, -z * 0.4, -13 * open - 3, -z, 0, -z); g.bezierCurveTo(13 * open + 3, -z, 17 * open + 5, -z * 0.4, 0, 2); fill(wilt > 0.5 ? '#6a3c38' : '#9a3f3c'); ink('244,170,150', 0.95 - 0.35 * wilt, 1.1); for (const e of [-0.4, 0, 0.4]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(e * 12, -z * 0.5, e * 14, -z * 0.86); ink('244,170,150', 0.35, 0.6); } }); } ell(0, 0, 7, 5); fill('#2c4a3c'); ink(LEAF, 0.9, 1); });
      for (let n = 0; n < 6; n++) { const t = ramp(s, 3.4 + n * 0.4, 5 + n * 0.35); if (t <= 0) continue; at(lerp(230, 178 + n * 27, t) + Math.sin(t * 6 + n) * 8, lerp(120, 226 + (n % 3) * 4, t * t), t * 4 + n, () => { ell(0, 0, 11, 5); fill('#8a3b39'); ink('244,170,150', 0.8, 0.9); }); }
    },
    shadow({ now, s }) { // 月亮走过去，树影在地上扫过，拉长，散了
      sky(1); const k = ramp(s, 0, 6.4) , mx = lerp(70, 352, k), my = 74 + (k - 0.5) ** 2 * 230; K.moon(mx, my, 1); hills(176, L, R, 0.7); g.fillStyle = '#1b2850'; g.fillRect(L, 174, R - L, 400); seg(L, 174, R, 174, PALE, 0.7, 1.1); for (let n = 0; n < 60; n++) { const x = L + n * 21, y = 184 + RN[n][0] * 90; seg(x, y, x + 9, y, PALE, 0.22, 0.7); }
      const dx = (200 - mx) * 1.05, len = lerp(40, 92, Math.abs(k - 0.5) * 2); dim(lerp(0.95, 0.5, ramp(s, 5, 7)), () => { const X = 200 + dx, Y = 206 + len * 0.55; g.beginPath(); g.moveTo(196, 206); g.lineTo(X - 5, Y); g.lineTo(X + 5, Y); g.lineTo(205, 206); g.closePath(); fill('#070b18'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.3; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(t) * 26, Y + Math.sin(t) * 8 - 3, X + Math.cos(t) * 48, Y + Math.sin(t) * 15); ink('7,11,24', 1, 3.4); } });
      palm(200, 207, 104, 1); soul(168, 200, 5, GOLD, now);
    },
    watch({ now, s }) { // 一大片空地，只有很小的一点，光一直照着他，他走到哪跟到哪
      sky(0.5); ground(150); for (let n = 0; n < 70; n++) { const x = L + RN[n + 60][0] * 1240, y = 162 + RN[n + 60][1] * 110; ell(x, y, 3 + RN[n][2] * 4, 1); fill(`rgba(${PALE},0.16)`); } const x = 200 + Math.sin(now * 0.55) * 74, y = 206 + Math.sin(now * 0.8) * 9, k = ramp(s, 0, 1.6); const q = g.createLinearGradient(0, -60, 0, y); q.addColorStop(0, `rgba(${HOLY},${0.6 * k})`); q.addColorStop(1, `rgba(${HOLY},${0.18 * k})`); g.beginPath(); g.moveTo(186, -400); g.lineTo(214, -400); g.lineTo(x + 34, y); g.lineTo(x - 34, y); g.closePath(); g.fillStyle = q; g.fill(); ell(x, y, 34, 10); fill(`rgba(${HOLY},${0.34 * k})`); soul(x, y - 3, 3.6, GOLD, now);
    },
    mud({ now, s }) { // 从一池浊水里舀，倒出来的还是浊水
      night(0.7, 196); ell(116, 226, 118, 25); fill('#4b3a2c'); ink(CLINE, 0.95, 1.4); for (let n = 0; n < 5; n++) { ell(116, 226, 100 - n * 20 + Math.sin(now + n) * 2, 20 - n * 4); ink(CLINE, 0.28, 0.8); } const k = ramp(s, 0.2, 2), t = ramp(s, 2.4, 3.6), x = lerp(120, 246, k), y = lerp(222, 128, k); at(x, y, t * 1.75, () => { K.jar(0, 26, 58, 1); });
      ell(306, 216, 42, 9); fill('#26304e'); if (t > 0.6) { const f = ramp(s, 3.4, 6.6); g.beginPath(); g.moveTo(270, 136); g.quadraticCurveTo(300, 138, 305, 212); ink('126,92,62', 0.95, 7); g.beginPath(); g.moveTo(270, 134); g.quadraticCurveTo(302, 136, 307, 212); ink(CLINE, 0.7, 1.2); ell(306, lerp(217, 205, f), lerp(12, 38, f), lerp(3, 8, f)); fill('#6b4d35'); ink(CLINE, 0.9, 1); }
      g.beginPath(); g.moveTo(260, 204); g.quadraticCurveTo(272, 234, 294, 234); g.lineTo(318, 234); g.quadraticCurveTo(340, 234, 352, 204); g.ellipse(306, 204, 46, 9, 0, 0, Math.PI); g.closePath(); fill('#d8dcea'); ink(LAMP, 1, 1.3);
      for (let n = 0; n < 6; n++) { ell(x - 14 + n * 6, lerp(y + 26, 224, wrap(now * 0.6 + n * 0.17, 1)), 1.4, 2.2); fill(`rgba(126,92,62,${0.9 * k * (1 - t)})`); }
    },
    limit({ now, s }) { // 一块块里程石数得清，到了边上过不去
      night(0.9, 168); const y = 208; way([[L, y], [272, y]], 0, 0, 1, GOLD, 0); poly([[L, 194], [276, 194], [282, 224], [L, 224]], '#243154', PALE, 0.7, 1); for (let n = 0; n < 9; n++) rock(18 + n * 30, 192, 13, 15, n + 4, 1); const k = ramp(s, 0.3, 4), x = lerp(-10, 258, k); for (let n = 0; n < 9; n++) if (18 + n * 30 < x) { glow(18 + n * 30, 185, 15, 13, GOLD, 0.8); }
      g.fillStyle = '#050813'; g.fillRect(296, 169, R - 296, 400); for (let n = 0; n < 7; n++) rock(290 + (n % 2) * 12, 176 + n * 13, 40, 32, n + 20, 1, '#33406a', LAMP); glow(300, 120, 26, 120, HOLY, 0.4 * ramp(s, 2.6, 4.6)); seg(296, -300, 296, 160, HOLY, 0.75 * ramp(s, 2.6, 4.6), 1.6); soul(x - Math.abs(Math.sin(Math.max(0, s - 4) * 2)) * 6, 206, 5.6, GOLD, now);
    },
    hired({ now, s }) { // 一天的活做完：锄头靠在树上，水罐放在旁边，太阳落下去
      sky(0.6); dawn(lerp(0.95, 0.6, ramp(s, 0, 5))); const y = lerp(120, 178, ramp(s, 0, 5)); glow(312, y, 90, 80, '255,200,120', 0.9); ell(312, y, 20, 20); fill('#ffdf9a'); hills(196, L, R, 1); ground(196); for (let r = 0; r < 6; r++) for (let n = 0; n < 34; n++) { const x = L + n * 38 + r * 9, yy = 204 + r * r * 2.6 + r * 6; seg(x, yy, x + 24, yy, CLINE, 0.3, 1.3); }
      M.tree(104, 222, 2.5, now); at(146, 224, 0.3, () => { seg(0, 0, 0, -84, CLINE, 1, 3.2); poly([[-3, -84], [24, -78], [23, -70], [-3, -74]], '#5d6a8e', LAMP, 1, 1.1); }); K.jar(186, 226, 30, 1); K.bale(222, 226, 26, 15, 1); soul(82, 212, 5.6, GOLD, now);
    },
    stump({ now, s, p }) { // 同一棵树：砍倒，根老了干了，水从地底过来，又长出枝条
      sky(0.8); hills(150, L, R, 0.6); g.fillStyle = '#15100f'; g.fillRect(L, 150, R - L, 400); g.fillStyle = 'rgba(84,60,46,0.6)'; g.fillRect(L, 150, R - L, 400); seg(L, 150, R, 150, CLINE, 0.9, 1.4); for (let n = 0; n < 90; n++) { const [u, v, w] = RN[n + 100]; ell(L + u * 1240, 160 + v * 120, 1 + w * 2.6, 0.8 + w * 1.4); fill(`rgba(${CLINE},0.24)`); }
      const old = p.old, wet = p.wet, live = 1 - old, fc = `${lerp(150, 206, live) | 0},${lerp(146, 176, live) | 0},${lerp(146, 130, live) | 0}`; if (wet > 0.01) { const X = lerp(-430, 830, cl(wet * 1.25)), P = [], Q = []; for (let x = L; x <= Math.min(X, R); x += 10) { P.push([x, 226 + Math.sin(x * 0.02 + now) * 4]); Q.push([x, 252 + Math.sin(x * 0.026 + now * 0.8) * 4]); } if (P.length > 1) { path([...P, ...Q.reverse()]); g.closePath(); fill('rgba(70,120,180,0.9)'); path(P); ink(LAMP, 0.95, 1.4); path(P.map(([x, y]) => [x, y + 8])); ink(LAMP, 0.35, 0.8); } for (let n = 0; n < 14; n++) { const t = wrap(now * 0.25 + n / 14, 1); light(200 + (RN[n][0] - 0.5) * 130 * (1 - t), lerp(226, 156, t), 1.5, LAMP, wet * Math.sin(Math.PI * t)); } }
      for (const [x1, y1, w] of [[82, 196, 5], [130, 226, 4.4], [186, 236, 5], [250, 230, 4.6], [322, 192, 5]]) { const P = bez(200, 148, lerp(200, x1, 0.4), 176, x1, y1); path(P); ink(fc, 0.95, w * lerp(0.5, 1, live)); for (const u of [0.45, 0.65, 0.82]) { const [x, y] = along(P, u); seg(x, y, x + (x1 < 200 ? -14 : 14) * live + 4, y + 15, fc, 0.7, 1.4); } }
      const fell = ramp(p.cut, 0.15, 0.95); if (fell < 1 || p.cut > 0) { at(222, 114, fell * 1.52, () => { dim(1 - 0.55 * old - 0.92 * wet, () => { poly([[-44, 0], [0, 0], [-10, -84], [-32, -84]], WOOD, CLINE); for (const [dx, dy, r] of [[-52, -96, 28], [8, -98, 30], [-22, -124, 34]]) { ell(dx, dy, r, r * 0.86); fill(old > 0.5 || wet > 0.4 ? '#3a372f' : '#1b3548'); ink(old > 0.5 || wet > 0.4 ? ASH : LEAF, 0.9, 1.2); for (let n = 0; n < 7; n++) { g.beginPath(); g.arc(dx + (RN[n][0] - 0.5) * r, dy + (RN[n][1] - 0.5) * r, 5, 0.2, 2.4); ink(LEAF, 0.4, 0.8); } } }); }); }
      const bark = old > 0.5 ? '#4b4644' : WOOD; poly([[176, 114], [224, 114], [232, 150], [246, 156], [154, 156], [168, 150]], bark, fc, 1, 1.4); for (let n = 0; n < 7; n++) seg(180 + n * 6.4, 118, 174 + n * 8.4, 152, fc, 0.4, 0.8); if (fell > 0.02) { ell(200, 114, 24, 7); fill(old > 0.5 ? '#6d6660' : '#a5825a'); ink(fc, 1, 1.2); for (const k of [0.7, 0.42, 0.18]) { ell(200, 114, 24 * k, 7 * k); ink('70,50,34', 0.7, 0.8); } }
      if (old > 0.05) for (const [x, y] of [[190, 116], [212, 117]]) { path([[x, y], [x + 4, y + 14], [x - 2, y + 26], [x + 3, y + 38]]); ink('20,16,18', old, 1.8); } gust(old * 0.55, 90, 146, now, CLINE, 100);
      const grow = Math.max(ramp(wet, 0.45, 1), 0.2 * ramp(s, 4, 6.6) * (p.cut > 0.9 && old < 0.1 && wet < 0.05 ? 1 : 0)); if (grow > 0.02) for (const [x0, dx, h, t] of [[180, -52, 74, 0], [190, -18, 96, 0.1], [204, 8, 108, 0.05], [214, 40, 86, 0.12], [222, 62, 56, 0]]) { const k = cl(grow * 1.15 - t), P = bez(x0, 114, x0 + dx * 0.2, 114 - h * 0.6 * k, x0 + dx * k, 114 - h * k); path(P); ink(LEAF, 1, 2.2); for (let n = 1; n <= 6; n++) { const [x, y] = along(P, n / 6), e = n % 2 ? 1 : -1; at(x, y, e * 0.9 + Math.sin(now + n) * 0.08, () => { ell(0, -7 * k, 3.4 * k + 0.6, 8 * k); fill('#3f7a62'); ink(LEAF, 0.95, 0.9); }); } }
    },
    gone({ now, s }) { // 树又绿了；人倒下，光灭了，连那一圈也淡掉，席子是空的
      night(0.8, 206); M.tree(92, 214, 2.7, now); poly([[196, 212], [330, 212], [344, 232], [184, 232]], '#2a3350', GOLD, 0.7, 1.1); for (let n = 1; n < 12; n++) seg(196 + n * 11.2, 212, 184 + n * 13.3, 232, PALE, 0.26, 0.7); const k = ramp(s, 0.4, 2.4), q = ramp(s, 2, 3.4), y = lerp(176, 204, k); light(264, y, 6, GOLD, 1 - q); ring(264, y, 6.4 + ramp(s, 3, 7) * 9, LAMP, q * lerp(0.95, 0.3, ramp(s, 3.6, 7)), 1.3); for (let n = 0; n < 6; n++) { const t = wrap(now * 0.1 + n / 6, 1); ell(264 + Math.sin(t * 5 + n) * 9, lerp(198, 70, t), 1.3, 1.3); fill(`rgba(${LAMP},${q * 0.6 * (1 - t)})`); }
    },
    dry({ now, s }) { // 水退下去，河床裂开
      sky(0.8); hills(136, L, R, 0.9); const k = ramp(s, 0.4, 5.4); g.fillStyle = '#4a3a34'; g.fillRect(L, 136, R - L, 400); seg(L, 136, R, 136, CLINE, 0.9, 1.3);
      const N = 15, V = (c, r) => { const [u, v] = RN[(c + 3) * 13 + r + 300]; return [-150 + (c + (r % 2) * 0.5 + (u - 0.5) * 0.5) * 46 * (0.7 + r * 0.16) - (r * 0.16 - 0.3) * 300, 144 + r * r * 3.4 + r * 13 + (v - 0.5) * 9]; }; for (let r = 0; r < 6; r++) for (let c = 0; c < N; c++) { const P = [V(c, r), V(c + 1, r), V(c + 1, r + 1), V(c, r + 1)], mx = (P[0][0] + P[2][0]) / 2, my = (P[0][1] + P[2][1]) / 2, z = lerp(1, 0.86, k); poly(P.map(([x, y]) => [mx + (x - mx) * z, my + (y - my) * z]), '#6a5244', CLINE, 0.7 * k + 0.1, 0.9); }
      const w = 1 - k; if (w > 0.01) { const l = [], q = []; for (let m = 0; m <= 12; m++) { const u = m / 12, y = 137 + u * 170, c = 214 + Math.sin(u * 4) * 50 * u, h = (30 + u * 330) * w; l.push([c - h, y]); q.push([c + h, y]); } poly([...l, ...q.reverse()], '#2f5c92', LAMP, 0.95, 1.4); for (let m = 1; m < 11; m++) { const u = m / 11, y = 137 + u * 150, h = (30 + u * 300) * w * 0.7; seg(214 - h * 0.6, y, 214 + h * RN[m][0], y, LAMP, 0.45, 1); } }
      if (k > 0.5) { const a = ramp(k, 0.5, 0.9); dim(a, () => { at(246, 218, -0.16, () => { ell(0, 0, 15, 8); fill('#8d7a66'); ink(CLINE, 1, 1.1); for (let n = -2; n <= 2; n++) seg(-11, 0, 9, n * 3.4, CLINE, 0.5, 0.7); }); at(136, 236, 0.3, () => { ell(0, 0, 10, 6); fill('#8d7a66'); ink(CLINE, 1, 1); }); }); }
    },
    asleep({ now, s }) { // 天上的星一颗颗没了，地底下的光还是不动
      sky(1 - ramp(s, 1, 5.4)); const k = ramp(s, 1.6, 6); g.fillStyle = `rgba(4,6,14,${0.9 * k})`; g.fillRect(L, -400, R - L, 560); below(132, now, 1, 40); for (let n = 0; n < 9; n++) { const x = 40 + n * 40, y = 170 + RN[n + 9][0] * 62; ring(x, y, 5.4, LAMP, 0.62, 1.2); seg(x - 11, y + 9, x + 11, y + 9, PALE, 0.35, 1); }
    },
    hidden({ now, s }) { // 地上怒气刮过去，他藏在地底下一个凹处，旁边刻了日子
      sky(0.35); const r = 1 - 0.55 * ramp(s, 3.6, 7); glow(200, 40, 420, 130, RED, 0.5 * r); gust(0.95 * r, -60, 122, now, RED, 330); gust(0.6 * r, 10, 122, now, HOLY, 260); below(128, now, 0.8, 16); const k = ramp(s, 0.4, 2.4); poly([[134, 224], [138, 178], [168, 158], [232, 156], [264, 178], [270, 224]], '#1b2546', PALE, 0.9, 1.4); glow(200, 202, 66, 40, GOLD, 0.45 * k); soul(196, lerp(118, 210, k), 5.6, GOLD, now); for (let n = 0; n < 7; n++) { const a = ramp(s, 2.4 + n * 0.45, 2.8 + n * 0.45); seg(216 + n * 6, 184, 216 + n * 6, 196, n === 6 ? GOLD : PALE, 0.95 * a, n === 6 ? 2.4 : 1.4); }
    },
    guard({ now, s }) { // 守夜的人站在石头垒的瞭望台上，等人来换班
      night(1, 214); const X = 128; poly([[X - 36, 214], [X - 27, 116], [X + 27, 116], [X + 36, 214]], '#28324f', PALE, 0.95, 1.4); for (let r = 0; r < 8; r++) { const y = 116 + r * 12.2, w = 27 + r * 1.13; seg(X - w, y, X + w, y, PALE, 0.4, 0.8); for (let c = 0; c < 4; c++) { const x = X - w + (c + 0.5 + (r % 2) * 0.35) * w * 0.5; seg(x, y, x, y + 12, PALE, 0.3, 0.8); } } poly([[X - 9, 214], [X - 8, 184], [X + 8, 184], [X + 9, 214]], '#080c18', GOLD, 0.8, 1); box(X - 33, 110, 66, 7, '#33406a', PALE, 1, 1.1); for (const e of [-1, 1]) seg(X + e * 27, 110, X + e * 27, 74, CLINE, 1, 2.6); poly([[X - 38, 76], [X - 28, 66], [X + 28, 66], [X + 38, 76]], '#4a4a34', DRY, 1, 1.2); for (let n = 0; n < 12; n++) seg(X - 30 + n * 5.4, 67, X - 33 + n * 6, 76, DRY, 0.6, 0.8); soul(X, 98, 6, GOLD, now);
      const P = bez(480, 176, 330, 176, 178, 226); way(P, 3, 9, 1, PALE, 0.4); const [x, y] = along(P, 0.12 + 0.6 * ramp(s, 1.4, 7)); soul(x, y - 5, 4.8, LAMP, now); seg(x + 8, y, x + 8, y - 22, CLINE, 1, 1.6); M.flame(x + 8, y - 21, 11, now);
    },
    called({ now, s }) { // 光照到地底下，他起来应声
      sky(0.9); const k = ramp(s, 0.4, 2), u = ramp(s, 2.2, 5); below(150, now, 1, 22); poly([[182, 150], [218, 150], [232, 232], [168, 232]], '#1c2747', PALE, 0.7, 1); above(k, 200, 232); soul(200, lerp(220, 134, u), lerp(4, 7, u), GOLD, now, { a: lerp(0.5, 1, k), talk: u }); for (const e of [-1, 1]) seg(200 + e * 18, 150, 200 + e * 32, 232, HOLY, 0.7 * k, 1.4);
    },
    steps({ now, s }) { // 一个个脚印亮起来，掉在路边的红石子没有去照
      night(0.8, 118, 0.7); const P = bez(330, 128, 60, 160, 238, 270); for (let n = 0; n < 15; n++) { const u = n / 14, a = ramp(s, 0.3 + n * 0.34, 0.8 + n * 0.34), [x, y] = along(P, u), [x2, y2] = along(P, Math.min(1, u + 0.03)), e = n % 2 ? 1 : -1, z = lerp(0.42, 1.5, u); at(x + e * 7 * z, y, Math.atan2(y2 - y, x2 - x) + Math.PI / 2 + (u > 0.98 ? 0 : 0), () => { g.scale(z, z * 0.9); g.beginPath(); g.ellipse(0, -3, 3.6, 5.4, 0, 0, TAU); g.ellipse(0, 6, 2.7, 3.4, 0, 0, TAU); fill(a > 0.02 ? `rgba(255,226,158,${0.25 + 0.75 * a})` : 'rgba(120,136,176,0.35)'); for (let t = 0; t < 5; t++) { ell(-3.2 + t * 1.6, -9.6 - Math.sin((t / 4) * Math.PI) * 1.2, 0.9, 1.1); fill(`rgba(255,226,158,${0.25 + 0.75 * a})`); } }); if (a > 0.02 && a < 0.98) glow(x, y, 26, 18, GOLD, 0.8 * a * (1 - a) * 4); }
      for (const [x, y, n] of [[296, 196, 1], [318, 214, 2], [280, 226, 3], [336, 190, 4]]) dim(0.4, () => rock(x, y, 17, 13, n + 50, 1, '#2a1c26', '130,72,70')); soul(334, 112, 5, GOLD, now);
    },
    bag({ now, s }) { // 红石子装进皮袋，扎口，拿泥封上，再整个抹平
      night(0.7, 216); const n1 = ramp(s, 0.2, 2.2), tie = ramp(s, 2.4, 3.6), seal = ramp(s, 3.6, 4.6), mud = ramp(s, 5, 7.4), N = 9; for (let n = 0; n < N; n++) { const t = cl(n1 * 2.2 - n * 0.13); if (t < 1) rock(lerp(318 - (n % 3) * 18, 200, ease(t)), lerp(216 - Math.floor(n / 3) * 11, 104, Math.sin(ease(t) * Math.PI * 0.5)) + (t > 0.8 ? (t - 0.8) * 90 : 0), 17, 13, n + 2, 1, '#6a3630', RED); }
      const nk = lerp(34, 12, tie); g.beginPath(); g.moveTo(200 - nk - 8, 100); g.quadraticCurveTo(200 - nk, 108, 200 - nk, 116); g.bezierCurveTo(118, 140, 116, 220, 160, 222); g.lineTo(240, 222); g.bezierCurveTo(284, 220, 282, 140, 200 + nk, 116); g.quadraticCurveTo(200 + nk, 108, 200 + nk + 8, 100); g.closePath(); fill('#5a4432'); ink(CLINE, 1, 1.6); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(200 + n * nk * 0.28, 116); g.quadraticCurveTo(200 + n * 17, 150, 200 + n * 14, 200); ink(CLINE, 0.32, 0.9); } for (let n = 0; n < 11; n++) seg(148 + n * 10, 217, 153 + n * 10, 217, CLINE, 0.75, 1.1); if (n1 > 0.4) glow(200, 184, 56, 34, RED, 0.35 * n1 * (1 - mud)); if (n1 < 0.98) { ell(200, 100, nk + 8, 6); fill('#120d0c'); ink(CLINE, 1, 1.2); }
      if (tie > 0.05) { for (let n = 0; n < 4; n++) { ell(200, 112 + n * 2.6, nk + 1.5, 3, 0, 0, Math.PI * tie); ink(GOLD, 1, 1.6); } path(bez(212, 118, 236, 128, 230, 148)); ink(GOLD, tie, 1.6); } if (seal > 0.02) { at(230, 150, 0, () => { g.scale(seal, seal); ell(0, 0, 11, 9); fill('#96755a'); ink(CLINE, 1, 1.3); seg(-6, 0, 6, 0, '70,50,38', 1, 1.2); seg(-3, -4, -3, 4, '70,50,38', 1, 1.2); seg(3, -4, 3, 4, '70,50,38', 1, 1.2); }); }
      if (mud > 0.01) { const P = [], Q = [], y0 = 244; for (let x = 92; x <= 92 + 216 * mud; x += 6) { P.push([x, 124 + 34 * ((x - 200) / 108) ** 2 + Math.sin(x * 0.2) * 3]); Q.push([x, 228 + Math.sin(x * 0.16) * 3]); } if (P.length > 1) { poly([...P, ...Q.reverse()], '#8a6d57', CLINE, 1, 1.3); g.save(); path([...P, ...Q]); g.closePath(); g.clip(); for (let m = 0; m < 12; m++) { const l = []; for (let x = 92; x <= 310; x += 8) l.push([x, 146 + m * 7.4 + Math.sin(x * 0.08 + m) * 2]); path(l); ink('250,220,186', 0.32, 0.8); } g.restore(); } }
    },
    slide({ now, s }) { // 山的一半塌下来，大石头离开原处
      sky(0.8); hills(210, L, R, 0.6); const k = ramp(s, 0.8, 4.6), shake = s > 0.4 && s < 4.8 ? Math.sin(now * 40) * 0.8 : 0; at(shake, 0, 0, () => { poly([[-60, 214], [20, 150], [58, 120], [96, 66], [128, 40], [150, 58], [158, 92], [150, 122], [172, 150], [166, 184], [190, 214]], '#1d2949', PALE, 0.95, 1.5); for (let n = 0; n < 13; n++) path([[124 - n * 9, 50 + n * 12], [108 - n * 12, 92 + n * 10], [88 - n * 11, 214]]), ink(PALE, 0.2, 0.7); path([[128, 40], [120, 90], [134, 130], [118, 180], [126, 214]]); ink(PALE, 0.5, 1); });
      at(lerp(0, 62, k), lerp(0, 58, k * k), lerp(0, 0.34, k), () => dim(1 - 0.85 * ramp(k, 0.55, 1), () => poly([[128, 40], [150, 58], [186, 100], [214, 150], [262, 214], [190, 214], [166, 184], [172, 150], [150, 122], [158, 92], [150, 58]], '#26335a', PALE, 1, 1.4)));
      ground(214); for (let n = 0; n < 30; n++) { const [u, v, w] = RN[n + 400], t = cl(ramp(s, 1 + u * 2, 3 + u * 2.6)), x = lerp(150 + v * 30, 176 + u * 210, t), y1 = 226 - (n % 4) * 9 * (1 - u), y = lerp(60 + w * 90, y1, t * t) - Math.abs(Math.sin(t * 9)) * 16 * (1 - t); if (t > 0) at(x, y, t * 5 * (v - 0.5) * (1 - t), () => rock(0, 0, 14 + w * 26, 11 + w * 19, n, 1)); }
      for (let n = 0; n < 14; n++) { const [u, v] = RN[n + 450], a = ramp(s, 1.4, 3) * (0.35 - 0.2 * ramp(s, 5, 7)); ell(150 + u * 230, 214 - v * 26 - s * 2, 22 + v * 20, 10 + v * 8); fill(`rgba(${ASH},${a * 0.4})`); }
    },
    wear({ now, s }) { // 水一直冲，石头中间被磨出一道槽，尘土也冲走
      sky(0.7); hills(212, L, R, 0.5); const k = ramp(s, 0.6, 7); poly([[L, -400], [156, -400], [150, 20], [168, 44], [150, 60], [118, 92], [126, 150], [96, 214], [L, 214]], '#1a2443', PALE, 0.9, 1.4); for (let n = 0; n < 16; n++) seg(140 - n * 16, 40 + (n % 4) * 8, 112 - n * 18, 214, PALE, 0.18, 0.8); g.fillStyle = '#16305a'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, LAMP, 0.8, 1.2);
      const w = lerp(2, 32, k), d = lerp(3, 74, k), T = [[128, 236], [120, 178], [142, 136], [176, 122]], Q = [[230, 122], [272, 134], [296, 178], [288, 236]]; const cx = 206, C = []; for (let m = 0; m <= 14; m++) { const u = m / 14 * 2 - 1; C.push([cx + u * (w * 0.75 + 5), 122 + d * (1 - u * u)]); } poly([...T, ...C, ...Q], '#3a4872', LAMP, 1, 1.6); g.save(); path([...T, ...C, ...Q]); g.closePath(); g.clip(); for (let n = 0; n < 18; n++) { const x = 122 + n * 10; path([[x, 120], [x - 7, 180], [x + 2, 240]]); ink(PALE, 0.2, 0.8); } g.restore();
      for (let n = 0; n < 13; n++) { const u = n / 12, X = cx - 11 + u * 22; g.beginPath(); g.moveTo(152, 42 - u * 13); g.quadraticCurveTo(lerp(188, 222, u), lerp(46, 24, u), X, lerp(104, 92, u)); g.lineTo(X + (u - 0.5) * 4, 120 + d); ink(n % 3 ? '86,138,204' : LAMP, 0.85, n % 3 ? 2.6 : 1.2); } fall(cx, 84, 121 + d, 18, now); for (let n = 0; n < 24; n++) { const [u, v] = RN[n + 30], t = wrap(now * 0.9 + u, 1), e = n % 2 ? 1 : -1; ell(cx + e * t * (18 + v * 46), 120 + d - Math.sin(Math.PI * t) * (16 + v * 26) + t * t * (92 - d) * 0.8, 1.5, 1.5); fill(`rgba(${LAMP},${0.9 * (1 - t * 0.7)})`); }
      for (let n = 0; n < 8; n++) { const t = wrap(now * 0.4 + n / 8, 1); ell(206 + t * 260, 224 + (n % 3) * 9, 13 - t * 4, 2); fill(`rgba(${CLINE},${0.75 * (1 - t)})`); }
    },
    sent({ now, s }) { // 一点光被压着往外走，颜色褪掉，走进远处的黑里
      sky(0.7); ground(140); const P = bez(110, 262, 150, 178, 306, 146); way([...P].reverse(), 3, 26, 1, PALE, 0.55); for (let n = 0; n < 3; n++) glow(340, 150, 190, 74, '3,5,12', 1); const k = ramp(s, 0.4, 6), [x, y] = along(P, lerp(0.06, 0.8, k)), q = lerp(7, 3.6, k); const G = [231, 191, 106], A = [150, 150, 164]; light(x, y - 6, q, G.map((v, n) => lerp(v, A[n], k) | 0).join(','), lerp(1, 0.75, k)); for (let n = 0; n < 7; n++) { const u = n / 7 * 0.72; if (u < lerp(0.06, 0.8, k) - 0.05) { const [a, b] = along(P, u); ell(a, b, lerp(4, 1.4, u), lerp(1.8, 0.8, u)); fill(`rgba(${GOLD},${0.75 - u * 0.6})`); } }
      at(lerp(120, 262, k), lerp(150, 104, k), 0.18, () => rock(0, 0, lerp(120, 78, k), lerp(62, 36, k), 7, 1, '#2f3b62'));
    },
    sons({ now, s }) { // 地上儿子们一会儿登上高处，一会儿落到低处，地底下那一圈光一动不动
      sky(0.9); const k = ramp(s, 0.4, 2.8) - ramp(s, 4, 7); below(150, now, 0.7, 10); const H = 5; for (let n = 0; n < H; n++) for (const e of [1]) box(214 + n * 24, 150 - (n + 1) * 17, 160 - n * 24 + 300, 17, '#22305a', PALE, 0.9, 1); for (let n = 0; n < 3; n++) { const u = cl(k * 1.2 - n * 0.1), x = lerp(70 + n * 28, 236 + (4 - n) * 24, u), st = Math.floor((x - 214) / 24) + 1, y = 150 - cl(st, 0, 5) * 17 - 8; soul(x, y, 5 - 0.5 * n, LAMP, now); if (u > 0.9) glow(x, y, 32, 26, GOLD, 0.6 * (u - 0.9) * 10); }
      poly([[146, 236], [150, 190], [174, 180], [226, 180], [250, 190], [254, 236]], '#0f1730', PALE, 0.6, 1.1); ring(200, 216, 7, LAMP, 0.8, 1.4); glow(200, 216, 24, 20, RED, 0.35 + 0.15 * Math.sin(now * 2));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
