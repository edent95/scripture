// 《道德经》第 18 章的画面：发着金光的大路暗了，才看见一盏小灯；垫了板子的一罐米；一桌人散到各个角落；城门歪了，有人提灯回来撑住；最后把路、屋子、城门放在一起，天亮时灯不显，天暗了灯才显。没有情节，只画经文说的「没了什么，才有什么」。
// 和第 1 到 17 章同一套说法：看得见的东西 = 蓝白线，人 = 蓝白光点，道 = 大片金光，虚线 = 只在心里或口头上的（第 14、15、17 章），红 = 祸患。
// 这一章自己的说法：仁义、孝慈、忠臣 = 手里提着的一盏小油灯；动歪脑筋的人 = 橙光；背过身去 = 从光点往外照的一小片目光（第 17 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '大道还在的时候', set: 'road', dur: 7, p: {} },
  { at: '被废弃了', set: 'road', dur: 7, p: { gone: 1 } },
  { at: '才有仁义', set: 'road', dur: 7, p: { gone: 1, lamp: 1 } },
  { at: '聪明智巧出现了', set: 'idea', dur: 7, p: {} },
  { at: '才有大的虚伪', set: 'fake', dur: 7, p: {} },
  { at: '一家人和睦的时候', set: 'home', dur: 6, p: {} },
  { at: '不和睦了', set: 'home', dur: 6, p: { split: 1 } },
  { at: '才有孝顺和慈爱', set: 'home', dur: 7, p: { split: 1, care: 1 } },
  { at: '国家昏暗混乱了', set: 'gate', dur: 7, p: { chaos: 1 } },
  { at: '才有忠臣', set: 'gate', dur: 8, p: { chaos: 1, loyal: 1 } },
  { at: '把这几件事放在一起看', set: 'land', dur: 6, p: {} },
  { at: '大道暗下去', set: 'land', dur: 8, p: { dim: 1 } },
];
const START = { road: { gone: 0, lamp: 0 }, idea: { x: 0 }, fake: { x: 0 }, home: { split: 0, care: 0 }, gate: { chaos: 0, loyal: 0 }, land: { dim: 0 } };

const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,178,176', RED = '236,104,84', SLY = '246,150,84', RICE = '246,232,204';
const mix = (a, b, k) => { const p = a.split(','), q = b.split(','); return p.map((v, n) => Math.round(lerp(+v, +q[n], cl(k)))).join(','); };
const TUFTS = (() => { const q = seeded(1801); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 大路：v 从远(0)到近(1)，u 从左(-1)到右(1)
const HZ = 112, roadY = (v) => HZ + 190 * v ** 1.7, roadW = (v) => 9 + 172 * v ** 1.7, onRoad = (u, v) => [200 + u * roadW(v), roadY(v)];
const WALKERS = (() => { const q = seeded(1811); return Array.from({ length: 15 }, (_, n) => ({ u: ((n * 0.382) % 1) * 1.5 - 0.75, v: n / 15, out: (n % 2 ? 1 : -1) * (1.35 + q() * 1.5), far: 0.3 + q() * 0.6, t: q() * TAU })); })();
const CRACKS = (() => { const q = seeded(1823); return Array.from({ length: 17 }, (_, n) => { let u = ((n * 0.618) % 1) * 1.7 - 0.85, v = 0.22 + (n / 17) * 0.76; const pts = [[u, v]]; for (let m = 0; m < 6; m++) { u += (n % 2 ? 1 : -1) * (0.03 + q() * 0.09); v += (q() - 0.4) * 0.045; pts.push([cl(u, -0.97, 0.97), cl(v, 0.1, 1)]); } return pts; }); })();
const WEEDS = (() => { const q = seeded(1831); return Array.from({ length: 80 }, () => [q() * 1.9 - 0.95, 0.16 + q() * 0.84, q()]).sort((a, b) => a[1] - b[1]); })();
const TREE = (() => {
  const q = seeded(1721), limbs = [], leaves = [];
  const grow = (x, y, t, len, w, d) => {
    const x1 = x + Math.cos(t) * len, y1 = y + Math.sin(t) * len, b = (q() - 0.5) * len * 0.3;
    limbs.push([x, y, (x + x1) / 2 - Math.sin(t) * b, (y + y1) / 2 + Math.cos(t) * b, x1, y1, w]);
    if (d < 3) for (let n = 0; n < (d ? 2 : 4); n++) leaves.push([x1 + (q() - 0.5) * 17, y1 + (q() - 0.5) * 14, q(), q() * TAU]);
    if (d) { grow(x1, y1, t - 0.3 - q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); grow(x1, y1, t + 0.28 + q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); }
  };
  grow(0, 0, -Math.PI / 2 + 0.03, 31, 4.6, 4);
  return { limbs, leaves };
})();
const GRAIN = (() => { const q = seeded(1733), out = []; for (let m = 0; m < 15; m++) for (let n = 0; n < 11; n++) out.push([-31 + n * 6.2 + (m % 2) * 3.1 + q() * 1.4, -2 - m * 4 - q(), q() * 3]); return out; })();

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const blade = (x, y, h, c, a) => { for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), c, a, 0.8); };
  const tufts = (y0, y1, half, a = 0.3) => { for (const [x, v, h] of TUFTS) if (Math.abs(x - 200) < half + 10) blade(x, lerp(y0, y1, v), h, PALE, a); };
  const folk = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a);
  const gaze = (x, y, t, len, a, c = LAMP) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 3, x, y, len); q.addColorStop(0, `rgba(${c},${0.75 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, t - 0.28, t + 0.28); g.closePath(); g.fillStyle = q; g.fill(); };
  /** 一盏小油灯，灯碟在 (x, y)。glow 照出去多亮 */
  const lamp = (x, y, z, now, glow = 1, a = 1) => {
    if (a <= 0.01) return; haze(x, y - 6 * z, 58 * z * (1 + 0.04 * Math.sin(now * 5)), glow * a);
    at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a);
      g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(-7, 6, 0, 6); g.quadraticCurveTo(7, 6, 10, -1); g.closePath(); fill('#3a3350'); ink(GOLD, 1, 1.3); seg(0, 6, 0, 10, GOLD, 1, 2); seg(-5, 10.5, 5, 10.5, GOLD, 1, 1.4);
      const w = Math.sin(now * 7) * 0.9 + Math.sin(now * 11) * 0.5; g.beginPath(); g.moveTo(-3.4, -2); g.bezierCurveTo(-5, -8, w - 1, -11, w, -17); g.bezierCurveTo(w + 1.5, -11, 5, -8, 3.4, -2); g.closePath(); fill('rgba(255,206,112,1)'); ell(0, -4.6, 1.7, 3); fill('rgba(255,250,226,1)'); g.globalAlpha = 1; });
  };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-24, -30, 48, 30); fill('#26335a'); ink(PALE, 0.95, 1.3); for (const h of [-23, -15, -7]) seg(-23, h, 23, h, PALE, 0.2, 0.5); path([[-33, -29], [-18, -50], [18, -50], [33, -29]]); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 3.4, -49, n * 6, -30, PALE, 0.35, 0.6);
    for (const [wx, w, h, b] of [[-11, 11, 9, -21], [10, 11, 21, -21]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill('#080e1e'); g.globalAlpha = cl(lit); fill('rgba(255,220,146,0.88)'); g.globalAlpha = 1; ink(lit > 0.3 ? GOLD : PALE, 0.8, 0.9); } });
  const tree = (x, y, z, now = 0, hue = LEAF) => at(x, y, 0, () => { g.scale(z, z); const b = (px, py) => px + Math.sin(now * 0.8 + x) * 1.5 * (Math.max(0, -py) / 100) ** 1.5; for (const l of TREE.limbs) { g.beginPath(); g.moveTo(b(l[0], l[1]), l[1]); g.quadraticCurveTo(b(l[2], l[3]), l[3], b(l[4], l[5]), l[5]); ink(BARK, 0.95, l[6]); } for (const [lx, ly, o, r] of TREE.leaves) { ell(b(lx, ly), ly, 5.4, 3, r); fill(`rgba(${hue},${0.45 + 0.4 * o})`); } });
  /** 罐子，底在原点，高 62。open 1 = 剖开看得见里面，0 = 只看得见外面 */
  const body = () => { g.beginPath(); g.moveTo(-15, -62); g.bezierCurveTo(-13, -52, -32, -46, -31, -28); g.bezierCurveTo(-30, -10, -20, -3, -16, 0); g.lineTo(16, 0); g.bezierCurveTo(20, -3, 30, -10, 31, -28); g.bezierCurveTo(32, -46, 13, -52, 15, -62); g.closePath(); };
  const rice = (y0, y1) => { g.fillStyle = '#8d7a5c'; g.fillRect(-34, -y1, 68, y1 - y0); for (const [x, y, t] of GRAIN) if (-y < y1 && -y > y0) { ell(x, y, 2.9, 1.6, t); fill(`rgba(${RICE},0.95)`); } };
  const heap = () => { g.beginPath(); g.moveTo(-14, -62); g.quadraticCurveTo(0, -75, 14, -62); g.closePath(); fill('#a8946f'); for (const [x, y] of [[-10, -63.5], [-5, -64], [0, -64], [5, -64], [10, -63.5], [-6, -66.5], [-1, -67], [4, -66.5]]) { ell(x, y, 2.4, 1.4, x); fill(`rgba(${RICE},1)`); } };
  const pot = (inside, open = 1, line = LAMP) => {
    body(); fill('#0a1122'); g.save(); g.clip(); inside?.(); g.restore();
    if (open < 0.99) { g.save(); g.beginPath(); g.rect(-40, -70, 80, 72 * (1 - open)); g.clip(); body(); fill('#2a3a66'); for (const y of [-46, -41, -20]) { path(Array.from({ length: 17 }, (_, m) => [-32 + m * 4, y + (y === -41 ? 0 : Math.sin(m * 1.6) * 1.6)])); g.save(); body(); g.clip(); path([[-34, y], [34, y]]); ink(GOLD, 0.7, 1.1); g.restore(); } g.restore(); if (open > 0.02) seg(-36, -70 + 72 * (1 - open), 36, -70 + 72 * (1 - open), GOLD, 0.8, 1); }
    body(); ink(line, 1, 1.8);
  };
  const board = () => { g.fillStyle = 'rgba(214,160,104,1)'; g.fillRect(-34, -44, 68, 4.4); seg(-34, -42, 34, -42, '110,76,50', 0.8, 0.7); };

  // 城墙的一段，x0 到 x1，顶上有垛口
  const wall = (x0, x1, y, h) => { const pts = [[x0, y]]; for (let x = x0; x < x1 - 1; x += 16) pts.push([x, y - h], [x + 9, y - h], [x + 9, y - h + 7], [x + 16, y - h + 7]); pts.push([x1, y]); path(pts); g.closePath(); fill('#1b284b'); ink(PALE, 0.9, 1.2); for (let r = 0, yy = y - h + 15; yy < y; yy += 9, r++) { seg(x0, yy, x1, yy, PALE, 0.22, 0.6); for (let x = x0 + (r % 2) * 9 + 4; x < x1; x += 18) seg(x, yy, x, Math.min(y, yy + 9), PALE, 0.18, 0.6); } };
  /** 城门：门洞和上面的楼，底在原点，高约 140。lit 楼上的灯 */
  const tower = (lit) => {
    g.beginPath(); g.rect(-46, -78, 92, 78); fill('#22305a'); ink(PALE, 1, 1.5); for (let r = 0; r < 8; r++) { const y = -69 + r * 9; seg(-46, y, 46, y, PALE, 0.22, 0.6); for (let x = -40 + (r % 2) * 9; x < 46; x += 18) seg(x, y, x, Math.min(0, y + 9), PALE, 0.18, 0.6); }
    g.beginPath(); g.moveTo(-20, 0); g.lineTo(-20, -34); g.arc(0, -34, 20, Math.PI, TAU); g.lineTo(20, 0); g.closePath(); fill('#070c1a'); ink(GOLD, 0.95, 1.6); g.beginPath(); g.arc(0, -34, 25, Math.PI, TAU); ink(GOLD, 0.5, 0.9);
    g.beginPath(); g.rect(-36, -106, 72, 28); fill('#1b284b'); ink(PALE, 0.95, 1.2); for (let n = -2; n <= 2; n++) { g.beginPath(); g.rect(n * 13 - 4, -100, 8, 15); fill('#080e1e'); g.globalAlpha = cl(lit); fill('rgba(255,220,146,0.9)'); g.globalAlpha = 1; ink(lit > 0.3 ? GOLD : PALE, 0.7, 0.8); }
    g.beginPath(); g.moveTo(-54, -103); g.quadraticCurveTo(-34, -110, -25, -130); g.lineTo(25, -130); g.quadraticCurveTo(34, -110, 54, -103); g.closePath(); fill('#141e3b'); ink(PALE, 1, 1.5); for (let n = -6; n <= 6; n++) seg(n * 3.8, -129, n * 7.2, -105, PALE, 0.35, 0.7); seg(-28, -131, 28, -131, GOLD, 1, 2);
  };

  return {
    // 金光大路；路废了；一盏灯
    road({ s, now, half, p, B }) {
      const { gone } = p, lp = B.p.lamp ? ramp(s, 0, 0.8) : p.lamp, was = B.p.gone && !B.p.lamp ? ramp(s, 0.3, 4.6) : gone, on = 1 - was;
      sky(1 - 0.3 * gone); hills(HZ, L, R, 0.9); haze(200, HZ, 210, 0.95 * on); ground(HZ, 0.6); tufts(HZ + 8, 288, half, 0.3);
      for (const [x, y, z] of [[84, 146, 0.5], [318, 148, 0.52], [10, 196, 0.95], [392, 200, 1], [-120, 190, 0.95], [530, 196, 1], [-270, 206, 1.1], [680, 204, 1.05]]) if (Math.abs(x - 200) < half + 60) tree(x, y, z, now);
      const shape = (v0, v1) => { const a = [], b = []; for (let m = 0; m <= 16; m++) { const v = lerp(v0, v1, m / 16); a.push([200 - roadW(v), roadY(v)]); b.unshift([200 + roadW(v), roadY(v)]); } path([...a, ...b]); g.closePath(); };
      shape(0, 1.25); fill('#232b45');
      if (on > 0.01) { // 金光从近处往远处熄
        const edge = cl(on * 1.25), q = g.createLinearGradient(0, HZ, 0, 300); q.addColorStop(0, 'rgba(255,238,184,1)'); q.addColorStop(0.5, 'rgba(238,194,104,0.95)'); q.addColorStop(1, 'rgba(206,152,72,0.9)');
        g.globalAlpha = cl(on * 3); shape(0, 1.25 * edge); g.fillStyle = q; g.fill(); g.globalAlpha = 1;
        for (let n = 0; n < 9; n++) { const v = ((n / 9 + now * 0.035) % 1) * edge * 1.1, y = roadY(v), w = roadW(v) * 0.92; g.beginPath(); g.moveTo(200 - w, y); g.quadraticCurveTo(200, y + 5 * v, 200 + w, y); ink('255,246,214', 0.55 * on, 0.8 + v); }
      }
      for (const e of [-1, 1]) { path(Array.from({ length: 26 }, (_, m) => onRoad(e, (m / 25) * 1.2))); ink(mix(PALE, '255,232,170', on), 0.95, 1.8); }
      if (was > 0.02) { const k = ramp(was, 0.25, 0.95); for (const c of CRACKS) { const len = Math.max(2, Math.ceil(c.length * k)), pts = c.slice(0, len).map(([u, v]) => onRoad(u, v)), w = 0.6 + c[0][1] * 1.9; path(pts); ink('6,9,20', k, w * 1.5); path(pts.map(([x, y]) => [x + 1, y + w * 0.7])); ink(PALE, 0.45 * k, 0.8); } for (const [u, v, o] of WEEDS) { const [x, y] = onRoad(u, v); blade(x, y, (4 + 15 * v) * (0.6 + 0.5 * o) * k, LEAF, 0.7 * k); } }
      const FALL = [246, 246], HELP = [184, 236];
      WALKERS.forEach((w, n) => {
        if (n === 4 || n === 9) return; const v = ((w.v - now * 0.022) % 1 + 1) % 1, [x0, y0] = onRoad(w.u, 0.1 + v * 0.85), [x1, y1] = onRoad(w.out, w.far), x = lerp(x0, x1, was) + was * Math.sin(now * 0.4 + w.t) * 5, y = lerp(y0, y1, was), r = lerp(2 + 4.6 * v, 2.6 + 2.6 * w.far, was);
        const fade = lerp(Math.min(1, v * 7, (1 - v) * 7), 1, was); if (was > 0.3) gaze(x, y, w.out > 0 ? 0.1 : Math.PI - 0.1, 26, 0.5 * was); folk(x, y - r, r, fade * (1 - 0.45 * was)); });
      // 掉在后面的人，和提着灯过来的人：路还亮时两个挨着走
      const [fx, fy] = [lerp(222, FALL[0], was), lerp(228, FALL[1], was)], come = B.p.lamp ? ramp(s, 0.3, 3.6) : 0, hx = lerp(lerp(204, 96, was), HELP[0], come), hy = lerp(lerp(228, 178, was), HELP[1], come);
      if (lp > 0.01) { haze(hx + 24, hy, 130, 0.75 * lp); g.save(); shape(0, 1.25); g.clip(); haze(hx + 24, hy + 8, 96, 0.55 * lp); g.restore(); }
      folk(fx, fy, 6.6, 1 - 0.4 * was * (1 - come)); folk(hx, hy, 6.6, 1 - 0.4 * was * (1 - lp)); if (lp > 0.01) { seg(hx + 5, hy, hx + 22, hy - 5, LAMP, 0.9 * lp, 1.4); lamp(hx + 28, hy - 6, 1.05, now, 1, lp); }
    },
    // 动歪脑筋：真的一罐，和他心里那一罐
    idea({ s, now, half }) {
      const H = 200; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 288, half);
      for (const [x, z] of [[-70, 1], [-200, 1.1], [480, 1.1], [610, 1], [-330, 1], [735, 1.1]]) if (Math.abs(x - 200) < half + 45) house(x, H + 1, z);
      // 左边：满就是满
      at(84, 236, 0, () => { g.scale(1.15, 1.15); pot(() => rice(0, 60)); heap(); }); folk(28, 222, 6.5); folk(140, 222, 6.5); gaze(28, 222, -0.35, 30, 0.7); gaze(140, 222, Math.PI + 0.35, 30, 0.7);
      // 右边：他面前一只空罐，头上是虚线的主意
      at(330, 236, 0, () => { g.scale(1.15, 1.15); pot(); ell(0, -62, 15, 3.2); ink(LAMP, 1, 1.4); });
      const M = [262, 214], th = ramp(s, 0.6, 2.2); haze(...M, 48, 0.6, SLY); light(...M, 8, SLY, 1);
      [[262, 190, 3], [264, 176, 4.6], [266, 164, 6]].forEach(([x, y, r], n) => ring(x, y, r, SLY, 0.9 * ramp(s, 0.4 + n * 0.3, 0.8 + n * 0.3), 1.3));
      if (th > 0.01) at(268, 80, 0, () => { g.scale(1.3, 1.3); g.globalAlpha = th; g.beginPath(); for (let m = 0; m <= 72; m++) { const t = (m / 72) * TAU, b = 1 + 0.06 * Math.abs(Math.sin(t * 5)); g.lineTo(Math.cos(t) * 76 * b, Math.sin(t) * 58 * b); } g.closePath(); fill('rgba(14,22,46,0.94)'); ink(SLY, 0.9, 1.4); g.globalAlpha = 1;
        at(0, 42, 0, () => { g.scale(1.25, 1.25); g.setLineDash?.([4, 3.2]); body(); ink('255,206,160', th, 1.6); const drop = ramp(s, 2.4, 4), fillUp = ramp(s, 4.2, 6);
          if (s > 2.4) { const y = lerp(-78, -40, drop), w = lerp(17, 28, drop); path([[-w, y], [w, y], [w, y + 4], [-w, y + 4]]); g.closePath(); ink(SLY, 1, 1.7); }
          g.setLineDash?.([]); if (fillUp > 0) for (const [x, y, t] of GRAIN) if (-y > 43 && -y < 43 + 18 * fillUp && Math.abs(x) < (y < -53 ? 13 : 23)) { ell(x, y, 2.6, 1.4, t); ink('255,220,180', 0.95 * fillUp, 0.9); } }); });
    },
    // 两罐一模一样，切开来看
    fake({ s, now, half }) {
      const H = 178, cut = ramp(s, 2.2, 5); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 288, half);
      for (const [x, z] of [[-90, 1], [-220, 1.1], [500, 1.1], [630, 1], [-350, 1], [750, 1.1]]) if (Math.abs(x - 200) < half + 45) house(x, H + 1, z);
      for (const x of [112, 288]) { ell(x, 238, 62, 9); fill('#0b1226'); }
      if (cut > 0.3) haze(288, 200, 84, 0.45 * cut, RED);
      at(112, 238, 0, () => { g.scale(2.05, 2.05); pot(() => rice(0, 60), cut); heap(); });
      at(288, 238, 0, () => { g.scale(2.05, 2.05); pot(() => { rice(44, 60); board(); }, cut); heap(); });
      // 来换米的人只看得见罐口；他在罐子后面
      for (const [x, y, t] of [[30, 96, 0.12], [200, 84, Math.PI - 0.18], [206, 98, 0.12]]) { gaze(x, y, t, 48, 0.9); folk(x, y, 7); }
      haze(372, 172, 50, 0.6, SLY); light(372, 172, 8.5, SLY, 1);
    },
    // 一家人：围着桌子；散到角落；一盏灯
    home({ s, now, half, p, B }) {
      const { split, care } = p, F = 236; sky(1 - 0.3 * split); hills(F - 26, L, R, 0.9); ground(F, 0.8); tufts(F + 8, 288, half);
      for (const [x, z] of [[-80, 1.1], [500, 1.15], [-250, 1.2], [650, 1.1]]) if (Math.abs(x - 200) < half + 60) tree(x, F + 8, z, now);
      // 剖开的屋子
      g.beginPath(); g.rect(44, 104, 312, F - 104); fill('#141d3a'); haze(200, 180, 190, 0.8 * (1 - split)); ink(PALE, 0.9, 1.6);
      for (const x of [44, 356]) { g.beginPath(); g.rect(x - 5, 104, 10, F - 104); fill('#2b385f'); ink(PALE, 0.95, 1.2); } for (const x of [122, 278]) { seg(x, 104, x, F, PALE, 0.28, 3); }
      g.beginPath(); g.moveTo(14, 108); g.quadraticCurveTo(66, 92, 94, 46); g.lineTo(306, 46); g.quadraticCurveTo(334, 92, 386, 108); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.7); for (let n = -9; n <= 9; n++) seg(200 + n * 11, 48, 200 + n * 18.4, 105, PALE, 0.32, 0.8); seg(88, 45, 312, 45, GOLD, 0.95, 2.4);
      g.beginPath(); g.rect(184, 116, 32, 24); fill('#0a1124'); ink(PALE, 0.7, 1); seg(200, 116, 200, 140, PALE, 0.6, 0.9); seg(184, 128, 216, 128, PALE, 0.6, 0.9);
      // 桌子和饭
      haze(200, 196, 100, 0.7 * (1 - split)); g.beginPath(); g.rect(150, 206, 100, 6); fill('#4a3a48'); ink(BARK, 1, 1.2); for (const x of [160, 240]) seg(x, 212, x, F, BARK, 1, 2.4);
      for (const x of [170, 200, 230]) { g.beginPath(); g.arc(x, 199, 7.5, 0, Math.PI); g.closePath(); fill('#26335a'); ink(LAMP, 0.95, 1.1); g.beginPath(); g.ellipse(x, 199, 6.6, 3.4, 0, Math.PI, TAU); fill(`rgba(${RICE},${1 - 0.4 * split})`); if (split < 0.9) for (const d of [-2, 2]) { path(Array.from({ length: 7 }, (_, m) => [x + d + Math.sin(m * 0.9 + now * 2 + x) * 1.6, 193 - m * 3])); ink(LAMP, 0.5 * (1 - split), 0.9); } }
      // [围坐, 角落, 大小, 背过身朝哪边]；0 是老人，5 是孩子
      const FOLK = [[134, 190, 74, 214, 9.4, 2.9], [160, 176, 116, 160, 7, 3.6], [186, 170, 176, 164, 7, 4.1], [214, 170, 268, 160, 6.4, 5.6], [240, 176, 326, 170, 6.4, 5.9], [266, 192, 326, 222, 4.6, 0.1]];
      const walk = B.p.care ? ramp(s, 0.4, 3.6) : 0, sit = B.p.split ? 1 : ramp(s, 0.2, 3.4), lit = B.p.care ? ramp(s, 0, 0.8) : care;
      // 1 提灯去陪老人，4 提灯去陪最小的孩子
      const GO = { 1: [104, 214, -1], 4: [298, 214, 1] };
      FOLK.forEach(([ax, ay, bx, by, r, t], n) => {
        const hop = (1 - split) * Math.sin(now * 1.8 + n) * 1.2, e = n < 3 ? -1 : 1; let x = lerp(lerp(200 + e * (70 + (n % 3) * 26), ax, sit), bx, split), y = lerp(lerp(222, ay, sit), by, split) + hop, back = split, a = 1 - 0.35 * split;
        if (GO[n]) { const [gx, gy, d] = GO[n]; x = lerp(x, gx, walk); y = lerp(y, gy, walk); back *= 1 - lit; a = lerp(a, 1, lit); if (lit > 0.01) { haze(x, y - 4, 96, 0.8 * lit); seg(x, y, x - d * 13, y - 2, LAMP, 0.9 * lit, 1.3); lamp(x - d * 20, y - 2, 0.9, now, 1, lit); } }
        if (n === 0 || n === 5) { back *= 1 - walk; a = lerp(a, 1, walk); gaze(x, y, n ? Math.PI : 0, 26, 0.8 * walk, '255,224,160'); }
        gaze(x, y, t, 34, 0.9 * back); folk(x, y, r, a);
      });
    },
    // 城门：乱了，歪了，有人提灯回来撑住
    gate({ s, now, half, p, B }) {
      const { chaos, loyal } = p, H = 222, X = 210; sky(1 - 0.75 * chaos); hills(H - 30, L, R, 0.9); haze(X, 120, 260, 0.3 * chaos, RED); ground(H);
      const lit = 1 - ramp(chaos, 0.2, 0.7), fallen = ramp(chaos, 0.35, 1), shake = B.p.loyal ? 0 : Math.sin(now * 23) * 0.004 * Math.sin(Math.PI * chaos);
      // 城里的屋顶
      for (const [x, z] of [[60, 1.15], [340, 1.15], [-60, 1.2], [460, 1.2], [-200, 1.15], [600, 1.2], [-330, 1.2], [740, 1.1]]) if (Math.abs(x - 200) < half + 45) house(x, H - 34, z, lit);
      wall(L, 44, H, 50); wall(256, R, H, 50);
      // 左边这段墙塌了
      if (fallen < 0.98) { g.globalAlpha = 1 - fallen; wall(44, 164, H + fallen * 26, 50); g.globalAlpha = 1; }
      if (fallen > 0.02) { g.globalAlpha = fallen; path([[44, H], [44, H - 48], [54, H - 45], [58, H - 31], [70, H - 27], [76, H - 14], [92, H - 11], [104, H - 5], [122, H - 9], [140, H - 6], [152, H - 18], [164, H - 22], [164, H]]); g.closePath(); fill('#1b284b'); ink(PALE, 0.9, 1.2); const q = seeded(1847); for (let n = 0; n < 24; n++) { const x = 60 + q() * 104, y = H + 2 + q() * 16 - 8 * (1 - fallen), t = q() * 3, w = 4 + q() * 4; at(x, y, t, () => { g.beginPath(); g.rect(-w / 2, -w / 3, w, w * 0.66); fill('#2b3a66'); ink(PALE, 0.85, 0.9); }); } g.globalAlpha = 1; }
      at(0, 26, 0, () => clouds(0.95 * chaos));
      const tilt = -0.13 * ramp(chaos, 0.3, 1) + 0.035 * (B.p.loyal ? ramp(s, 4.4, 6) : 0) + shake; at(X, H, tilt, () => tower(lit));
      // 门上的裂缝
      if (chaos > 0.3) at(X, H, tilt, () => { path([[34, -78], [29, -64], [36, -52], [28, -40], [33, -26]]); ink('6,9,20', chaos, 2.6); path([[-30, -100], [-22, -86], [-31, -74], [-26, -60]]); ink('6,9,20', chaos, 2.4); });
      // 往外逃的人：不断从门里出来，往两边走远
      const q = seeded(1861); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, sp = 0.09 + q() * 0.05, o = q(), u = (now * sp + o) % 1, far = 90 + q() * 330, dy = 14 + q() * 44, calm = [X + e * (40 + o * 330), H + 14 + dy * 0.7]; const k = ease(chaos), x = lerp(calm[0] + Math.sin(now * 0.5 + n) * 6, X - 6 + e * u * far, k), y = lerp(calm[1], H + 4 + dy * Math.min(1, u * 2.4) + Math.abs(Math.sin(now * 8 + n)) * -2, k), a = lerp(1, Math.min(1, u * 6, (1 - u) * 5), k); gaze(x, y, e > 0 ? 0.1 : Math.PI - 0.1, 26, 0.65 * k * a); folk(x, y, 5, a * (1 - 0.35 * k)); }
      // 忠臣：逆着人流走回来，拿一根木头顶住
      if (loyal > 0.01) { const w = B.p.loyal ? ramp(s, 0, 2.8) : 1, prop = B.p.loyal ? ramp(s, 2.6, 4) : 1, x = lerp(-30, 88, w), y = lerp(256, 244, w), foot = [104, 250], top = [163, 158], tip = [lerp(150, top[0], prop), lerp(236, top[1], prop)]; haze(x + 10, y - 20, 130, 0.65 * loyal); if (w > 0.75) { const a = ramp(w, 0.75, 1); seg(...foot, ...tip, '40,28,30', a, 14); seg(...foot, ...tip, '232,184,128', a, 10); seg(foot[0] + 2, foot[1], tip[0] + 2, tip[1], '120,82,54', a, 1.2); } folk(x, y - 6, 10, loyal); seg(x - 4, y - 6, x - 17, y - 4, LAMP, loyal, 1.4); lamp(x - 24, y - 3, 1.05, now, 1, loyal); }
    },
    // 路、屋子、城门放在一起：亮的时候灯不显，暗了才显
    land({ s, now, half, p }) {
      const d = p.dim, on = 1 - d, H = 128; sky(1 - 0.35 * d); haze(200, H + 8, 330, 0.85 * on); hills(H, L, R, 0.95); ground(H, 0.7);
      if (on > 0.01) { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, `rgba(252,220,146,${0.9 * on})`); q.addColorStop(1, `rgba(196,146,74,${0.7 * on})`); g.fillStyle = q; g.fillRect(L, H, R - L, 400); }
      tufts(H + 8, 288, half, 0.35);
      // 弯弯的大路，从前面一直到城门
      const mid = (v) => 200 + Math.sin(v * 3.1) * 56 * (1 - v * 0.2) + 60 * (1 - v), Y = (v) => lerp(H + 6, 300, v ** 1.4), W = (v) => 6 + 52 * v ** 1.4, a = [], b = []; for (let m = 0; m <= 24; m++) { const v = m / 24; a.push([mid(v) - W(v), Y(v)]); b.unshift([mid(v) + W(v), Y(v)]); }
      path([...a, ...b]); g.closePath(); fill('#232b45'); g.globalAlpha = on; fill('rgba(255,236,178,1)'); g.globalAlpha = 1; for (const e of [a, b]) { path(e); ink(mix(PALE, '255,248,220', on), 0.9, 1.4); }
      for (const [x, y, z] of [[150, 158, 0.55], [-40, 214, 1], [462, 232, 1.05], [-190, 200, 1], [600, 206, 1.05], [-330, 220, 1.1], [745, 214, 1]]) if (Math.abs(x - 200) < half + 60) tree(x, y, z, now);
      for (const [x, y, z] of [[-110, 176, 1], [530, 172, 1], [-270, 172, 1], [680, 170, 1]]) if (Math.abs(x - 200) < half + 60) house(x, y, z, 0.15);
      wall(300, 348, 170, 28); wall(212, 262, 170, 28); at(281, 170, 0, () => { g.scale(0.62, 0.62); tower(0.1); }); house(70, 206, 1.5, 0.1);
      for (let n = 0; n < 7; n++) { const v = 0.98 - ((now * 0.05 + n / 7) % 1) * 0.86, x = mid(v) + (n % 2 ? 0.45 : -0.45) * W(v); ell(x, Y(v) + 3, 2 + 3 * v, 1 + v); fill(`rgba(60,40,30,${0.4 * on})`); folk(x, Y(v) - 2, 2 + 3 * v, on * Math.min(1, (0.98 - v) * 8)); }
      // 三处的人和灯：[人, 人, 灯]
      const glow = ramp(d, 0.35, 1);
      for (const [x1, y1, x2, y2, lx, ly, r] of [[216, 250, 274, 252, 245, 250, 6.6], [44, 234, 100, 234, 72, 234, 6.4], [312, 204, 348, 206, 330, 204, 5.8]]) { haze(lx, ly, 74, 0.8 * glow); for (const [x, y] of [[x1, y1], [x2, y2]]) { ell(x, y + 5, r, 2.4); fill(`rgba(60,40,30,${0.45 * on})`); folk(x, y, r, 1); } lamp(lx, ly, r / 6.4, now, glow, 1); if (glow > 0.05) for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + now * 0.1, q = r / 6.4; seg(lx + Math.cos(t) * 25 * q, ly - 6 + Math.sin(t) * 25 * q, lx + Math.cos(t) * 32 * q, ly - 6 + Math.sin(t) * 32 * q, GOLD, 0.85 * glow, 1.3); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
