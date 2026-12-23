// 《道德经》第 20 章的画面：竹简收起来，乱线松了；两声答应叠在一起；划不清的界线；断桥边停下的人，望不到头的山；三只铜鼎的宴席，春天的高台，不会笑的婴儿，没有屋子可回的人；空罐子，没有格子的心，雾里的人，不称米的人；深海，大风，没削过的木头，最后是喂养他的母亲。没有情节，只画经文说的「众人怎样，我怎样」。
// 和第 1 到 19 章同一套说法：看得见的东西 = 蓝白线；说话的「我」是金光点（第 16 章），众人是蓝白光点；心 = 一个圆圈，忧愁 = 橙色的乱线（第 3、12、16 章）；背过身去 = 从光点往外照的一小片目光（第 17、18 章）；幽深的母体 = 一层层的圆，不画身体（第 6 章）；没削过的木头 = 朴（第 15、19 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '抛弃学问', set: 'slips', dur: 7.5, p: {} },
  { at: '恭敬地应一声', set: 'answer', dur: 7.5, p: {} },
  { at: '善和恶，又相差多少', set: 'border', dur: 8, p: {} },
  { at: '别人所害怕的', set: 'cliff', dur: 6, p: {} },
  { at: '辽阔无边啊', set: 'vast', dur: 7, p: {} },
  { at: '众人都高高兴兴', set: 'feast', dur: 6, p: {} },
  { at: '像春天登上高台', set: 'terrace', dur: 7, p: {} },
  { at: '只有我淡泊安静', set: 'cradle', dur: 6, p: {} },
  { at: '疲惫懒散', set: 'dusk', dur: 8, p: {} },
  { at: '众人都有多余', set: 'jars', dur: 6, p: {} },
  { at: '我真是一颗傻人的心啊', set: 'heart', dur: 7, p: {} },
  { at: '世人都明明白白', set: 'fog', dur: 7, p: {} },
  { at: '世人都精明细察', set: 'weigh', dur: 7, p: {} },
  { at: '沉静得像大海', set: 'ocean', dur: 7, p: { storm: 0.01 } },
  { at: '飘荡得像风停不下来', set: 'ocean', dur: 7, p: { blow: 1, storm: 0.16 } },
  { at: '众人都有用处', set: 'build', dur: 7, p: {} },
  { at: '只有我和别人不同', set: 'mother', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'ocean' ? { blow: 0, storm: 0.34 } : { x: 0 }]));

const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,178,176', RED = '236,104,84', SLY = '246,150,84', RICE = '246,232,204', WHITE = '255,244,220', BLOOM = '246,184,204', BAMBOO = '222,204,150', BRONZE = '150,204,180', CLAY = '214,164,124';
const TUFTS = (() => { const q = seeded(1801); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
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
// 竹简：摊开时的位置，收起来以后在地上的位置
const SLIPS = [[62, 74, 92], [200, 48, 200], [338, 74, 308], [48, 152, 48], [352, 152, 352], [-70, 90, -40], [470, 90, 440], [-80, 168, -110], [480, 168, 510], [-200, 110, -190], [600, 110, 590], [-330, 130, -320], [730, 130, 720]];
const STROKES = (() => { const q = seeded(2003); return SLIPS.map(() => Array.from({ length: 9 }, () => Array.from({ length: 5 }, () => q()))); })();
const SPREAD = (() => { const q = seeded(2011); return Array.from({ length: 46 }, (_, n) => [L + 16 + ((n * 0.618) % 1) * (R - L - 32), 122 + q() * 136, q() * TAU]).filter(([x, y]) => Math.abs(y - 190) > 16 || Math.abs(x - 200) > 90); })();
const SPILL = (() => { const q = seeded(2017); return Array.from({ length: 34 }, () => [(q() + q() - 1) * 34, q() * 9, q() * 3]); })();
const MIST = (() => { const q = seeded(2027); return Array.from({ length: 60 }, () => [q() * 640, 60 + q() * 210, 46 + q() * 60, q() * TAU, 0.5 + q() * 0.5]); })();
const GUSTS = (() => { const q = seeded(2029); return Array.from({ length: 34 }, () => [q(), 20 + q() * 170, 0.09 + q() * 0.06, 110 + q() * 120, q() * TAU]); })();
const REVEL = (() => { const q = seeded(2039); return Array.from({ length: 30 }, (_, n) => [L + 20 + ((n * 0.618) % 1) * (R - L - 40), 222 + q() * 34, q() * TAU, 5 + q() * 1.6]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const blade = (x, y, h, c, a) => { for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), c, a, 0.8); };
  const tufts = (y0, y1, half, a = 0.3) => { for (const [x, v, h] of TUFTS) if (Math.abs(x - 200) < half + 10) blade(x, lerp(y0, y1, v), h, PALE, a); };
  const folk = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a);
  const gaze = (x, y, t, len, a, c = LAMP) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 3, x, y, len); q.addColorStop(0, `rgba(${c},${0.75 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, t - 0.28, t + 0.28); g.closePath(); g.fillStyle = q; g.fill(); };
  const near = (x, half, m = 60) => Math.abs(x - 200) < half + m;
  const bowl = (x, y, z, a = 1, full = 0) => at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a); if (full) { ell(0, -9, 10, 6, 0, Math.PI, TAU); fill(`rgba(${RICE},1)`); } g.beginPath(); g.moveTo(-12, -9); g.quadraticCurveTo(-10, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(10, 0, 12, -9); g.closePath(); fill('#2a3a66'); ink(LAMP, 1, 1.5); g.globalAlpha = 1; });
  const tree = (x, y, z, now = 0, hue = LEAF) => at(x, y, 0, () => { g.scale(z, z); const b = (px, py) => px + Math.sin(now * 0.8 + x) * 1.5 * (Math.max(0, -py) / 100) ** 1.5; for (const l of TREE.limbs) { g.beginPath(); g.moveTo(b(l[0], l[1]), l[1]); g.quadraticCurveTo(b(l[2], l[3]), l[3], b(l[4], l[5]), l[5]); ink(BARK, 0.95, l[6]); } for (const [lx, ly, o, r] of TREE.leaves) { ell(b(lx, ly), ly, 5.4, 3, r); fill(`rgba(${hue},${0.45 + 0.4 * o})`); } });
  const dash = (f) => { g.setLineDash?.([4.5, 3.6]); f(); g.setLineDash?.([]); };
  /** 一盏小油灯，灯碟在 (x, y)。glow 照出去多亮 */
  const lamp = (x, y, z, now, glow = 1, a = 1) => {
    if (a <= 0.01) return; haze(x, y - 6 * z, 58 * z * (1 + 0.04 * Math.sin(now * 5)), glow * a);
    at(x, y, 0, () => { g.scale(z, z); g.globalAlpha = cl(a);
      g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(-7, 6, 0, 6); g.quadraticCurveTo(7, 6, 10, -1); g.closePath(); fill('#3a3350'); ink(GOLD, 1, 1.3); seg(0, 6, 0, 10, GOLD, 1, 2); seg(-5, 10.5, 5, 10.5, GOLD, 1, 1.4);
      const w = Math.sin(now * 7) * 0.9 + Math.sin(now * 11) * 0.5; g.beginPath(); g.moveTo(-3.4, -2); g.bezierCurveTo(-5, -8, w - 1, -11, w, -17); g.bezierCurveTo(w + 1.5, -11, 5, -8, 3.4, -2); g.closePath(); fill('rgba(255,206,112,1)'); ell(0, -4.6, 1.7, 3); fill('rgba(255,250,226,1)'); g.globalAlpha = 1; });
  };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-24, -30, 48, 30); fill('#26335a'); ink(PALE, 0.95, 1.3); for (const h of [-23, -15, -7]) seg(-23, h, 23, h, PALE, 0.2, 0.5); path([[-33, -29], [-18, -50], [18, -50], [33, -29]]); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 3.4, -49, n * 6, -30, PALE, 0.35, 0.6);
    for (const [wx, w, h, b] of [[-11, 11, 9, -21], [10, 11, 21, -21]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill('#080e1e'); g.globalAlpha = cl(lit); fill('rgba(255,220,146,0.88)'); g.globalAlpha = 1; ink(lit > 0.3 ? GOLD : PALE, 0.8, 0.9); } });
  const me = (x, y, r = 8, a = 1, now = 0) => { haze(x, y, r * 7, 0.6 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, a); };
  const shade = (x, y, w, h = 5) => { ell(x, y, w, h); fill('rgba(5,9,20,0.5)'); };
  const grain = (x, y, t, a = 1) => { ell(x, y, 2.6, 1.5, t); fill(`rgba(${RICE},${a})`); };
  const steam = (x, y, h, now, a = 0.6) => { for (const d of [-7, 0, 7]) { path(Array.from({ length: 10 }, (_, m) => [x + d + Math.sin(m * 0.8 + now * 1.8 + d + x) * (1 + m * 0.35), y - (m * h) / 9])); ink(LAMP, a, 1.2); } };
  /** 罐子，底在原点，高 30。cut 剖开看得见里面（空的） */
  const jarShape = () => { g.beginPath(); g.moveTo(-7, -30); g.bezierCurveTo(-6, -25, -15, -22, -15, -13); g.bezierCurveTo(-15, -5, -10, -1, -8, 0); g.lineTo(8, 0); g.bezierCurveTo(10, -1, 15, -5, 15, -13); g.bezierCurveTo(15, -22, 6, -25, 7, -30); g.closePath(); };
  const pot = (x, y, z, { full = 0, cut = 0 } = {}) => at(x, y, 0, () => { g.scale(z, z);
    if (full > 0.02) { g.beginPath(); g.moveTo(-10, -28); g.quadraticCurveTo(0, -30 - 24 * full, 10, -28); g.closePath(); fill('#b09a72'); for (let n = 0; n < 12; n++) { const k = ((n * 0.618) % 1) * 2 - 1; grain(k * 7.5, -30 - (1 - k * k) * 9.5 * full * ((n * 0.37) % 1), n, full); } }
    jarShape(); fill(cut ? '#070c1a' : '#2a3a66'); ink(LAMP, 1, 1.5);
    if (cut) { g.save(); g.beginPath(); g.rect(-20, -31, 40, 6 + 26 * (1 - cut)); g.clip(); jarShape(); fill('#2a3a66'); g.restore(); jarShape(); ink(LAMP, 1, 2.6 / Math.sqrt(z)); } else seg(-13.5, -18, 13.5, -18, PALE, 0.6, 1); seg(-8, -30, 8, -30, LAMP, 1, 2); });
  /** 铜鼎，脚底在原点，高约 62 */
  const ding = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const d of [-22, 0, 22]) { path([[d - 4, -26], [d - 3, 0], [d + 3, 0], [d + 4, -26]]); g.closePath(); fill('#2c5a50'); ink(BRONZE, 1, 1.3); }
    for (const d of [-22, 22]) { g.beginPath(); g.roundRect(d - 5, -64, 10, 15, 3); ink(BRONZE, 1, 3); }
    ell(0, -50, 33, 7); fill('#8a5a3c'); for (let n = 0; n < 7; n++) { ell(-20 + n * 6.6, -51 - (n % 3) * 1.8, 5.4, 3.4, n); fill(n % 2 ? '#c98a5c' : '#e0a878'); }
    g.beginPath(); g.moveTo(-34, -50); g.bezierCurveTo(-34, -20, -20, -16, 0, -16); g.bezierCurveTo(20, -16, 34, -20, 34, -50); g.quadraticCurveTo(0, -38, -34, -50); g.closePath(); fill('#356a5e'); ink('206,244,226', 1, 1.6);
    for (const h of [-38, -30]) { g.beginPath(); g.moveTo(-32, h - 3); g.quadraticCurveTo(0, h + 7, 32, h - 3); ink(BRONZE, 0.8, 1); } for (let n = -4; n <= 4; n++) ring(n * 6.6, -30.5 - Math.abs(n) * 0.7, 2, BRONZE, 0.9, 1); });
  /** 夯土高台：两层，四周有栏杆，中间一道台阶，顶上一座敞开的亭子。底在 (x, y)，台面高 72 */
  const TIER = [[128, 36], [96, 36]];
  const mound = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); let h = 0; for (const [w, d] of TIER) { path([[-w, -h], [-w + 4, -h - d], [w - 4, -h - d], [w, -h]]); g.closePath(); fill('#3a3350'); ink('226,196,190', 0.95, 1.5); for (let m = 1; m < 5; m++) seg(-w + m, -h - (d * m) / 5, w - m, -h - (d * m) / 5, BARK, 0.35, 0.8); h += d; for (const e of [-1, 1]) { for (let q = w - 8; q > 26; q -= 11) seg(e * q, -h, e * q, -h - 10, RED, 0.95, 1.6); seg(e * (w - 8), -h - 10, e * 26, -h - 10, RED, 0.95, 1.8); } }
    path([[-28, 0], [-20, -h], [20, -h], [28, 0]]); g.closePath(); fill('#4d4468'); ink('240,214,206', 0.95, 1.4); for (let m = 1; m < 11; m++) { const k = m / 11, w = lerp(28, 20, k); seg(-w, -h * k, w, -h * k, '240,214,206', 0.6, 0.9); }
    for (const e of [-52, -26, 26, 52]) seg(e, -h, e, -h - 40, RED, 1, 3.4); g.beginPath(); g.moveTo(-76, -h - 40); g.quadraticCurveTo(-50, -h - 46, -36, -h - 66); g.lineTo(36, -h - 66); g.quadraticCurveTo(50, -h - 46, 76, -h - 40); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.6); for (let n = -6; n <= 6; n++) seg(n * 5.4, -h - 65, n * 10, -h - 42, PALE, 0.4, 0.8); seg(-39, -h - 67, 39, -h - 67, GOLD, 1, 2.4); });
  const wide = [-60, 460, -190, 590, -320, 720];

  return {
    // 竹简围着他，乱线缠着他；一卷卷收起来，线松了
    slips({ s, now, half }) {
      const H = 212, M = [200, 142]; sky(1); hills(H, L, R, 0.9); ground(H, 0.7); tufts(H + 8, 288, half);
      const calm = ramp(s, 4.4, 7); haze(...M, 120, 0.5 + 0.35 * calm);
      SLIPS.forEach(([x0, y0, x1], n) => { if (!near(x0, half, 70)) return; const k = n < 5 ? ramp(s, 1.6 + n * 0.55, 2.9 + n * 0.55) : ramp(s, 1.8 + (n % 5) * 0.5, 3.2 + (n % 5) * 0.5), fall = ramp(k, 0.45, 1), x = lerp(x0, x1, fall), y = lerp(y0 + Math.sin(now + n) * 2 * (1 - k), 236 + (n % 2) * 8, fall), roll = ramp(k, 0, 0.6), w = 78 * (1 - roll);
        // 牵着他的线
        if (k < 0.5 && Math.abs(x0 - 200) < 300) { const a = 1 - k * 2; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(lerp(x0, M[0], 0.35), y0 + 34 * Math.sin(n + now * 0.7), lerp(x0, M[0], 0.7), M[1] - 30 * Math.cos(n * 2 + now * 0.6), ...M); ink(SLY, 0.85 * a, 1.5); }
        at(x, y, 0, () => { if (w > 5) { const c = 9; for (let m = 0; m < c; m++) { const sx = -w / 2 + (m * w) / c; g.beginPath(); g.rect(sx, -27, w / c - 0.8, 54); fill('#6c5c3c'); ink(BAMBOO, 0.95, 0.9); if (w > 40) STROKES[n][m].forEach((o, i) => { const yy = -21 + i * 9.4; seg(sx + 2.4, yy, sx + 2.4 + 3 * o, yy + 2, '30,22,16', 0.9, 1.4); seg(sx + 3.6, yy + 1, sx + 3.6, yy + 3 + 3 * o, '30,22,16', 0.8, 1.2); }); } for (const h of [-15, 15]) seg(-w / 2, h, w / 2, h, RED, 0.9, 1.4); }
          if (roll > 0.02) at(w / 2, 0, lerp(0, Math.PI / 2, fall), () => { const r = 9 * roll; g.beginPath(); g.roundRect(-r, -27, r * 2, 54, 3); fill('#6c5c3c'); ink(BAMBOO, 1, 1.3); for (let m = -2; m <= 2; m++) seg((m * r) / 2.6, -26, (m * r) / 2.6, 26, BAMBOO, 0.5, 0.8); for (const h of [-13, 13]) seg(-r, h, r, h, RED, 1, 2.2); }); });
      });
      // 心口的乱线
      const tang = 1 - calm; if (tang > 0.01) for (let n = 0; n < 6; n++) { path(Array.from({ length: 46 }, (_, m) => { const t = (m / 45) * TAU, r = 22 + 11 * Math.sin(t * 3 + n * 1.9 + now * 0.5) + 26 * calm; return [M[0] + Math.cos(t + n) * r, M[1] + Math.sin(t * (n % 2 ? 1 : 2) + n) * r * 0.85]; })); ink(SLY, 0.85 * tang, 1.4); }
      me(...M, 9, 0.75 + 0.25 * calm, now);
    },
    // 右边喊一声，左边两个人答应；两道声音叠起来看
    answer({ s, now, half }) {
      const H = 84; sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 12, 288, half);
      for (const [x, y, z] of [[-90, 170, 1.4], [-230, 160, 1.3], [500, 170, 1.4], [640, 160, 1.3], [-370, 170, 1.3], [770, 170, 1.3]]) if (near(x, half)) house(x, y, z);
      const A = [48, 124], B = [48, 222], C = [344, 173], X0 = 66, X1 = 316, near2 = ramp(s, 4.2, 6.6), grow = ramp(s, 0.7, 3);
      // 喊的人
      if (s < 2) for (let n = 0; n < 3; n++) { const t = cl(s * 0.9 - n * 0.22); ring(...C, 10 + 40 * t, LAMP, 0.85 * Math.sin(Math.PI * t), 1.5); }
      const wave = (y, loose) => { const pts = []; for (let x = X0; x <= lerp(X0, X1, grow); x += 2) { const u = (x - X0) / (X1 - X0), h = 19 * Math.min(1, u * 9, (1 - u) * 9) * (loose ? 0.86 + 0.24 * Math.sin(u * 19 + 1) : 1); pts.push([x, y + Math.sin(u * TAU * 6 + (loose ? 0.42 * Math.sin(u * 11) : 0)) * h]); } return pts; };
      for (const [y0, loose, c] of [[A[1], 0, '156,204,255'], [B[1], 1, '255,190,130']]) { const old = wave(y0, loose); if (old.length < 2) continue; path(old); ink(c, 0.98 - 0.72 * near2, 2.6); if (near2 > 0.01) { path(wave(lerp(y0, 173, near2), loose)); ink(c, near2, 3); } }
      gaze(...A, 0.25, 30, 0.7); gaze(...B, -0.25, 30, 0.7); folk(...A, 8); folk(...B, 8); gaze(...C, Math.PI, 30, 0.7); folk(...C, 9.5);
    },
    // 从亮到暗，慢慢变过去；木桩挪来挪去
    border({ s, now, half }) {
      const H = 100; sky(1); hills(H, L, R, 0.9); ground(H, 0.6);
      const q = g.createLinearGradient(20, 0, 380, 0); for (let n = 0; n <= 8; n++) q.addColorStop(n / 8, `rgba(150,184,255,${0.62 * (1 - ease(n / 8)) + 0.01})`); g.fillStyle = q; g.fillRect(L, H, R - L, 600); const d = g.createLinearGradient(120, 0, 420, 0); d.addColorStop(0, 'rgba(3,6,14,0)'); d.addColorStop(1, 'rgba(3,6,14,0.75)'); g.fillStyle = d; g.fillRect(L, H, R - L, 600);
      for (const [x, v, h] of TUFTS) if (near(x, half, 10)) blade(x, lerp(H + 8, 288, v), h, x < 200 ? LAMP : PALE, 0.45);
      for (const [x, y] of SPREAD) if (near(x, half, 10)) { shade(x, y + 6, 6, 2.2); folk(x, y, 5.4, lerp(1, 0.5, ramp(x, 80, 400))); }
      const TRY = [138, 262, 200], leave = [2.4, 4.8, 99], come = [0.5, 3.2, 5.6];
      const px = s < 2.4 ? 138 : s < 4.8 ? lerp(138, 262, ramp(s, 2.4, 3.4)) : lerp(262, 200, ramp(s, 4.8, 5.8));
      TRY.forEach((x, n) => { const on = ramp(s, come[n], come[n] + 1.1), a = on * (1 - 0.52 * ramp(s, leave[n], leave[n] + 0.7)); if (a < 0.01) return; const y1 = lerp(H + 14, 266, on), f = () => { const y0 = H + 14, q = Array.from({ length: 30 }, (_, m) => [x + Math.sin((m / 29) * Math.PI) * 5 * Math.sin(now * 1.3), lerp(y0, y1, m / 29)]); path(q); ink('50,26,16', 0.8 * a, 4.4); path(q); ink(SLY, a, 2.4); }; if (a < 0.5 && s > leave[n]) dash(f); else f(); if (s <= leave[n] + 0.7) for (const y of [H + 14, 266]) if (y <= y1 + 1) { shade(x, y + 5, 8 * a, 2.6 * a); path([[x - 5, y - 24], [x + 5, y - 24], [x + 4, y - 2], [x, y + 6], [x - 4, y - 2]]); g.closePath(); g.globalAlpha = a; fill('#8a6248'); g.globalAlpha = 1; ink('255,214,176', a, 1.4); ell(x, y - 24, 5, 2); ink('255,214,176', a, 1.2); for (const h of [-12, -9]) seg(x - 5, y + h, x + 5, y + h, SLY, a, 2); } });
      const wob = Math.sin(now * 1.4) * (s > 5.8 ? 7 : 0); haze(px + 20 + wob, 190, 40, 0.9, SLY); gaze(px + 20 + wob, 190, Math.PI, 34, 0.8); shade(px + 20 + wob, 200, 9, 3); folk(px + 20 + wob, 190, 8.5);
    },
    // 桥断了，大家停在崖边，他也停下
    cliff({ s, now, half }) {
      const H = 176, X0 = 236, X1 = 344; sky(1); hills(H - 18, L, R, 1); const k = ramp(s, 0.3, 4);
      g.fillStyle = '#050917'; g.fillRect(X0 - 20, H, X1 - X0 + 40, 400); g.save(); g.beginPath(); g.rect(X0 - 20, H, X1 - X0 + 40, 400); g.clip(); haze(290, 330, 170, 0.85, RED); g.restore();
      const rock = (pts, e) => { path(pts); g.closePath(); fill('#1a2648'); path(pts.slice(0, -1)); ink(LAMP, 0.95, 1.7); const q = seeded(e > 0 ? 2053 : 2063); for (let n = 0; n < 26; n++) { const y = H + 12 + n * 5, x = (e > 0 ? X0 : X1) - e * (8 + 0.12 * (y - H)); seg(x, y, x - e * (14 + q() * 44), y + 5 + q() * 5, PALE, 0.32, 0.9); } };
      rock([[L, H], [X0, H], [X0 - 5, H + 24], [X0 + 2, H + 40], [X0 - 12, H + 70], [X0 - 7, H + 92], [X0 - 22, H + 140], [L, H + 140]], 1); rock([[R, H], [X1, H], [X1 + 7, H + 20], [X1 + 1, H + 44], [X1 + 14, H + 66], [X1 + 9, H + 96], [X1 + 24, H + 140], [R, H + 140]], -1);
      for (const [x, z] of [[34, 1.2], [-100, 1.3], [-240, 1.2], [-370, 1.3], [460, 1.2], [600, 1.3], [730, 1.2]]) if (near(x, half)) tree(x, H, z, now);
      // 断了的索桥，两头垂下来
      for (const [x, e, n0] of [[X0, 1, 7], [X1, -1, 6]]) { for (const d of [0, 10]) seg(x - e * (5 + d), H, x - e * (5 + d), H - 26, CLAY, 1, 3.4); const pt = (m) => [x + e * (3 + m * 2.6 + Math.sin(now * 0.9 + m * 0.3) * m * 0.35), H + 2 + m * 10]; for (const d of [0, 13]) { path([[x - e * (5 + d * 0.75), H - 24], ...Array.from({ length: n0 }, (_, m) => { const [a, b] = pt(m); return [a - 7 + d * 1.1, b]; })]); ink(CLAY, 0.95, 1.7); } for (let m = 0; m < n0; m++) { const [a, b] = pt(m); seg(a - 8, b, a + 8, b, CLAY, 1, 5.4); } }
      // 停住的人，往下看
      for (const [x, y, r] of [[212, 163, 7], [186, 158, 6.6], [118, 161, 6.4], [92, 157, 7], [62, 162, 6]]) { const back = Math.sin(now * 1.6 + x) * 1.2; gaze(x + back, y, 0.6, 34, 0.75); folk(x + back, y, r); }
      const x = lerp(-10, 152, k); gaze(x, 158, 0.45, 40, 0.8 * k, '255,226,160'); me(x, 160 - Math.abs(Math.sin(s * 4)) * 2 * (1 - k), 9, 1, now);
    },
    // 往后退，山一重又一重
    vast({ s, now, half }) {
      const u = ramp(s, 0.2, 6.4); sky(1); const HZ = lerp(150, 92, u); haze(200, HZ + 4, 260, 0.42);
      for (let k = 0; k < 9; k++) { const v = k / 8, y = HZ + (v ** 1.5) * lerp(330, 168, u), amp = 9 + 25 * v, f = 0.034 - 0.021 * v, pts = []; for (let x = Math.max(L, 200 - half - 12); x <= Math.min(R, 200 + half + 12); x += 4) pts.push([x, y - amp * (1.5 - 1.7 * Math.abs(Math.sin(x * f * 0.62 + k * 2.3)) + 0.42 * (1 - 2 * Math.abs(Math.sin(x * f * 1.7 + k * 4.1))))]);
        path(pts); g.lineTo(pts.at(-1)[0], 700); g.lineTo(pts[0][0], 700); g.closePath(); const c = (a, b) => Math.round(lerp(a, b, v)); fill(`rgb(${c(58, 13)},${c(76, 21)},${c(122, 44)})`); for (let n = 0; n < 3; n++) { path(pts.map(([x, yy]) => [x, yy + n * (2 + 3 * v)])); ink(PALE, n ? 0.16 : 0.75 - 0.2 * v, n ? 0.6 : 1); } }
      // 山边那一小块崖，和崖上的人
      const z = lerp(1.5, 0.42, u), by = lerp(214, 236, u); at(200, by, 0, () => { g.scale(z, z); path([[-190, 700], [-150, 60], [-132, 22], [-120, 8], [-96, 0], [60, 0], [56, 24], [70, 44], [66, 80], [96, 150], [120, 700]]); g.closePath(); fill('#22305a'); ink(LAMP, 1, 1.8 / z); for (const [x, y] of [[36, -11], [10, -14], [-52, -12], [-78, -13]]) folk(x, y, 7.5); }); me(200 - 22 * z, by - 13 * z, Math.max(4.6, 9 * z), 1, now);
    },
    // 三只铜鼎的宴席
    feast({ s, now, half }) {
      const H = 196; sky(0.9); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 8, 288, half); haze(200, 180, 230, 0.75, '246,190,110');
      const cheer = ramp(s, 1.2, 4), gather = 1 - ramp(s, 0, 4.2);
      for (const [x, z] of [[-110, 1.7], [510, 1.7], [-260, 1.6], [660, 1.6]]) if (near(x, half)) house(x, H + 6, z);
      // 挂着的彩带
      for (let n = -4; n < 5; n++) { const x0 = 200 + n * 140 - 70; g.beginPath(); g.moveTo(x0, 34); g.quadraticCurveTo(x0 + 70, 70 + Math.sin(now + n) * 3, x0 + 140, 34); ink(RED, 0.95, 5); for (let m = 1; m < 6; m++) { const k = m / 6, y = 34 + 36 * 2 * k * (1 - k); seg(x0 + 140 * k, y, x0 + 140 * k + Math.sin(now * 2 + m) * 3, y + 17, GOLD, 0.9, 1.6); } }
      for (const x of [60, 200, 340]) { shade(x, 236, 44, 6); ding(x, 234, x === 200 ? 1.5 : 1.05); steam(x, x === 200 ? 150 : 176, 10 + 50 * cheer, now, 0.75 * cheer); }
      for (const [x, y, t, r] of REVEL) if (near(x, half, 10) && Math.abs(x - 200) > 215) folk(x, y - Math.abs(Math.sin(now * 3 + t)) * 7 * cheer, r);
      for (const [x, y, r, n] of [[14, 214, 7, 0], [104, 206, 7, 1], [130, 232, 7.4, 2], [272, 232, 7.4, 3], [296, 206, 7, 4], [386, 214, 7, 5], [30, 250, 7.4, 6], [96, 254, 7, 7], [160, 254, 7.6, 8], [242, 254, 7.6, 9], [306, 254, 7, 10], [370, 250, 7.4, 11]]) { const hop = Math.abs(Math.sin(now * 3.1 + n * 1.7)) * 8 * cheer; const px = x + (x < 200 ? -1 : 1) * gather * (130 + n * 9); shade(px, y + 8, 8, 2.6); folk(px, y - hop, r); }
    },
    // 春天的高台
    terrace({ s, now, half }) {
      const H = 226, Z = 1.1, top = H - 72 * Z; sky(0.8); dawn(0.42); hills(H - 34, L, R, 0.9); ground(H - 34, 0.6); tufts(H - 24, 288, half, 0.5); haze(200, top - 20, 130, 0.55);
      for (const [x, y, z] of [[-60, 214, 1.1], [460, 214, 1.1], [-170, 222, 1.2], [570, 222, 1.2], [-290, 214, 1.1], [690, 214, 1.1]]) if (near(x, half)) tree(x, y, z, now, BLOOM);
      mound(200, H, Z);
      for (const [x, z] of [[-2, 1.2], [402, 1.2]]) tree(x, 258, z, now, BLOOM);
      // 走上去的人，和已经在台上的人
      const TOP = [-74, -40, -13, 13, 40, 74]; TOP.forEach((x, n) => { const a = ramp(s, n * 0.8, n * 0.8 + 0.8); const hop = Math.abs(Math.sin(now * 2.6 + n)) * 3; gaze(200 + x, top - 8 - hop, x < 0 ? Math.PI + 0.25 : -0.25, 30, 0.75 * a, WHITE); folk(200 + x, top - 8 - hop, 6.2, a); });
      for (let n = 0; n < 5; n++) { const k = (now * 0.075 + n / 5) % 1; folk(200 + Math.sin(n * 2.4) * 8 * (1 - k * 0.3), lerp(H - 4, top - 6, k), lerp(6.8, 5.6, k), Math.min(1, k * 9, (1 - k) * 9)); }
      for (const [x, y] of [[150, 246], [176, 252], [222, 250], [252, 246], [122, 254], [284, 254]]) folk(x + Math.sin(now * 0.8 + x) * 3, y, 6.4);
      for (let n = 0; n < 40; n++) { const t = (now * 0.05 + n * 0.618) % 1, x = L + ((n * 97.3 + now * 9) % (R - L)); if (near(x, half, 5)) { ell(x + Math.sin(now + n) * 7, 60 + t * 200, 2.6, 1.6, now + n); fill(`rgba(${BLOOM},${0.9 * Math.sin(Math.PI * t)})`); } }
    },
    // 竹篮里的婴儿，两边摇着小鼓逗他
    cradle({ s, now, half }) {
      const H = 218; sky(0.95); hills(H, L, R, 0.8); ground(H); tufts(H + 8, 290, half); for (const [x, z] of [[-110, 1.6], [510, 1.6], [-270, 1.5], [670, 1.5]]) if (near(x, half)) house(x, H + 6, z);
      haze(200, 150, 130, 0.7); ell(200, 240, 84, 8); fill('rgba(4,8,20,0.55)');
      at(200, 238, Math.sin(now * 1.1) * 0.02, () => { g.scale(0.82, 0.82);
        const basket = () => { g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(-94, -6, -52, -4); g.lineTo(52, -4); g.quadraticCurveTo(94, -6, 104, -76); g.quadraticCurveTo(0, -46, -104, -76); g.closePath(); };
        ell(0, -76, 104, 21); fill('#0d1529'); ink(CLAY, 0.8, 1.6); g.beginPath(); g.moveTo(-90, -74); g.bezierCurveTo(-66, -108, -34, -102, 0, -100); g.bezierCurveTo(34, -102, 66, -108, 90, -74); g.quadraticCurveTo(0, -46, -90, -74); fill('#2b3b63'); ink(LAMP, 0.8, 1.2);
        haze(0, -100, 74, 0.95); light(0, -100, 12, GOLD, 1);
        g.beginPath(); g.moveTo(-62, -72); g.bezierCurveTo(-40, -92, 40, -92, 62, -72); g.quadraticCurveTo(0, -48, -62, -72); fill('#38507f'); ink(LAMP, 1, 1.5);
        basket(); fill('#3a2c26'); g.save(); basket(); g.clip(); for (let r = 0; r < 9; r++) for (let n = 0; n < 24; n++) { const x = -108 + n * 9.4 + (r % 2) * 4.7, y = -74 + r * 8.4 + 14 * (1 - (x / 104) ** 2); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 3.6, y - 3.4, x + 7.4, y); ink(CLAY, 0.62, 1.1); } g.restore(); basket(); ink(CLAY, 1, 1.7);
        g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(0, -46, 104, -76); ink(CLAY, 1, 4); g.beginPath(); g.moveTo(-74, -5); g.quadraticCurveTo(0, 7, 74, -5); ink(CLAY, 0.95, 4); });
      // 逗他的大人，手里的小鼓两边甩着小珠子
      const come = ramp(s, 0.4, 3.4); for (const e of [-1, 1]) { const x = 200 + e * lerp(290, 146, come), y = 170 - Math.abs(Math.sin(now * 3 + e)) * 5, dx = 200 + e * lerp(244, 98, come), dy = 96, sw = Math.sin(now * 9 + e); gaze(x, y, e > 0 ? Math.PI + 0.3 : -0.3, 42, 0.7); folk(x, y, 10); seg(x - e * 8, y - 4, dx, dy + 44, LAMP, 0.8, 1.4);
        at(dx, dy, sw * 0.1, () => { seg(0, 10, 0, 50, CLAY, 1, 4); ell(0, 0, 17, 17); fill('#a8463c'); ink('255,206,170', 1, 1.8); ell(0, 0, 11.5, 11.5); fill('#ecd9b4'); ink(CLAY, 1, 1.2); for (const d of [-1, 1]) { const bx = d * 25 + sw * 6, by = 7 + Math.abs(sw) * 5; g.beginPath(); g.moveTo(d * 16, -2); g.quadraticCurveTo(d * 24, -4, bx, by); ink(LAMP, 0.95, 1.2); ell(bx, by, 3.6, 3.6); fill('#ffd682'); } });
        for (let n = 0; n < 3; n++) { const t = (now * 0.8 + n / 3) % 1; g.beginPath(); g.arc(dx, dy, 24 + t * 18, e > 0 ? -2.2 : -1.6, e > 0 ? -1.5 : -0.9); ink(GOLD, 0.8 * (1 - t), 1.5); } }
    },
    // 天黑了，别人都回家，他还在路上
    dusk({ s, now, half }) {
      const H = 128; sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 8, 290, half);
      const HOMES = [[56, 176, 1.25], [152, 172, 1.2], [248, 172, 1.2], [344, 176, 1.25], ...wide.map((x, n) => [x, 174 + (n % 3) * 3, 1.25])];
      const Y = (x) => 230 + Math.sin(x * 0.017) * 9, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, Y(x)]); path([...pts.map(([x, y]) => [x, y - 19]), ...pts.map(([x, y]) => [x, y + 19]).reverse()]); g.closePath(); fill('#2a3557'); for (const e of [-19, 19]) { path(pts.map(([x, y]) => [x, y + e])); ink(PALE, 0.6, 1.1); }
      HOMES.forEach(([x, y, z], n) => { if (!near(x, half)) return; const t0 = 0.4 + ((n * 0.618) % 1) * 2.4, k = ramp(s, t0, t0 + 2), lit = ramp(s, t0 + 1.8, t0 + 2.6); haze(x, y - 16, 62, 0.55 * lit); house(x, y, z, lit); const fx = lerp(x - 40 + ((n * 37) % 60), x + 12, k), fy = lerp(Y(x) - 4, y - 6, k); if (lit < 0.98) folk(fx, fy, lerp(6.6, 5, k), 1 - lit); });
      const x = lerp(70, 206, cl(s / 8)), path0 = (u) => [u, Y(u) + Math.sin(u * 0.07) * 8]; for (let u = -40; u < x - 12; u += 13) { const [a, b] = path0(u); ell(a, b + 5, 2.6, 1.5); fill(`rgba(${GOLD},${0.75 * cl((u + 60) / 130)})`); } const [mx, my] = path0(x); shade(mx, my + 9, 11, 3); me(mx, my - 2 + Math.sin(now * 1.6) * 1, 9, 0.9, now);
    },
    // 别人的罐子满出来，他的是空的
    jars({ s, now, half }) {
      const H = 120, k = ramp(s, 0.2, 3), cut = ramp(s, 2.6, 5); sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 10, 288, half); haze(200, 200, 110, 0.55);
      const plenty = (x, y, z, n) => { const list = [[-23, -5, 1], [23, -5, 1], [0, 8, 1.15]]; shade(x, y + 9, 46 * z, 9 * z); for (const [dx, dy, q] of list) { pot(x + dx * z, y + dy * z, z * q, { full: k }); } for (const [gx, gy, t] of SPILL) if (gy / 9 < k * 1.2) grain(x + gx * z * 1.15, y + (8 + gy) * z, t, k); for (let m = 0; m < 4; m++) { const t = (now * 0.6 + m / 4 + n * 0.2) % 1, dx = (m % 2 ? 1 : -1) * (7 + t * 9); grain(x + dx * z, y + (8 - 34 + t * t * 34) * z, t * 5, k * (1 - t * 0.5)); } };
      const FOLK = [[74, 164, 0.86], [326, 164, 0.86], [56, 242, 1.15], [344, 242, 1.15], [-70, 196, 1.2], [470, 196, 1.2], [-190, 226, 1.25], [590, 226, 1.25], [-310, 196, 1.2], [710, 196, 1.2]];
      FOLK.forEach(([x, y, z], n) => { if (!near(x, half)) return; const e = x < 200 ? 1 : -1; plenty(x, y, z, n); folk(x + e * 58 * z, y - 10 * z, 7.4); });
      shade(218, 236, 44, 7); pot(222, 236, 1.95, { cut }); me(164, 218, 10, 0.9, now); gaze(164, 218, -0.15, 34, 0.7, '255,226,160');
    },
    // 别人的心一格一格；他的心是一团雾
    heart({ s, now, half }) {
      const H = 218; sky(1); hills(H, L, R, 0.9); ground(H, 0.7); tufts(H + 8, 288, half); const k = ramp(s, 0.6, 3), put = (n) => ramp(s, 2.4 + n * 0.7, 3.2 + n * 0.7);
      const THING = [(x, y) => pot(x, y + 8, 0.5), (x, y) => { ring(x, y, 7, BRONZE, 1, 2); ring(x, y, 2.6, BRONZE, 1, 1.4); }, (x, y) => { ell(x, y, 7.5, 3.8, -0.6); fill(`rgba(${LEAF},1)`); }, (x, y) => { path([[x - 6, y + 6], [x, y - 7], [x + 6, y + 6]]); g.closePath(); ink(SLY, 1, 1.8); }, (x, y) => { g.beginPath(); g.rect(x - 5.5, y - 5.5, 11, 11); ink(BLOOM, 1, 1.8); }];
      const boxed = (x, y, r, n0) => { ell(x, y, r, r); fill('#16213f'); g.save(); ell(x, y, r, r); g.clip(); seg(x, y - r * k, x, y + r * k, LAMP, 0.95, 1.8); seg(x - r * k, y, x + r * k, y, LAMP, 0.95, 1.8); g.restore(); [[-0.43, -0.4], [0.43, -0.4], [-0.43, 0.42], [0.43, 0.42]].forEach(([dx, dy], n) => { const a = put(n); if (a < 0.01) return; g.globalAlpha = a; at(x + dx * r, y + dy * r - 12 * (1 - a), 0, () => { g.scale(1.45, 1.45); THING[(n + n0) % 5](0, 0); }); g.globalAlpha = 1; }); ring(x, y, r, LAMP, 1, 2.2); folk(x, 236, 8); for (const q of [0.35, 0.7]) ring(x, lerp(230, y + r, q), 1.6 + q * 1.4, LAMP, 0.9, 1.2); };
      [[56, 142, 46], [344, 142, 46], [-66, 142, 46], [466, 142, 46], [-190, 142, 46], [590, 142, 46], [-314, 142, 46], [714, 142, 46]].forEach(([x, y, r], n) => { if (near(x, half)) boxed(x, y, r, n); });
      const C = [200, 116], r0 = 78; haze(...C, 150, 0.6); ell(...C, r0, r0); fill('#1c2038'); g.save(); ell(...C, r0, r0); g.clip(); haze(...C, 86, 0.8);
      for (let n = 0; n < 11; n++) { const t = now * 0.22 + n * 2.4, r = 14 + (n % 5) * 12; haze(C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r, 38, 0.42, n % 3 ? GOLD : WHITE); }
      for (const [dx, dy, w, h, o] of [[-30, -34, 44, 13, 0], [26, -16, 50, 15, 1.4], [-22, 8, 56, 16, 2.9], [30, 32, 44, 13, 4.2], [-16, 48, 40, 11, 5.3]]) for (let m = 0; m < 3; m++) { ell(C[0] + dx + Math.sin(now * 0.4 + o) * 14, C[1] + dy + m * 3, w * (1 - m * 0.22), h * (1 - m * 0.22)); fill('rgba(255,236,190,0.1)'); }
      g.restore(); ring(...C, r0, GOLD, 1, 2.4);
      me(200, 236, 10, 1, now); for (const [y, r] of [[218, 1.8], [206, 2.6]]) ring(200, y, r, GOLD, 1, 1.3);
    },
    // 左边灯火通明，右边在雾里
    fog({ s, now, half }) {
      const H = 128, k = ramp(s, 0.2, 4); sky(1); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 8, 288, half, 0.4); haze(40, 190, 230, 0.55);
      if (half > 260) haze(-250, 190, 260, 0.5);
      for (const [x, y, z] of [[60, 178, 1.3], [-70, 184, 1.4], [-230, 178, 1.4], [330, 178, 1.3], [470, 184, 1.4], [630, 178, 1.4]]) if (near(x, half)) house(x, y, z, x < 200 ? 1 : 1 - k);
      for (const [x, y, z] of [[136, 186, 0.85], [-150, 206, 1.1], [-330, 210, 1.1], [256, 188, 0.85], [552, 206, 1.1], [730, 210, 1.1]]) if (near(x, half)) tree(x, y, z, now);
      path([[L, 212], [R, 212], [R, 236], [L, 236]]); g.closePath(); fill('#2a3557'); for (const y of [212, 236]) seg(L, y, R, y, PALE, 0.7, 1.1);
      for (const x of [24, 104, -90, -210, -330]) if (near(x, half)) lamp(x, 204, 1.05, now); for (const [x, y] of [[62, 222], [142, 224], [-30, 224], [-150, 222], [-270, 225]]) if (near(x, half)) folk(x + Math.sin(now * 0.7 + x) * 5, y, 7);
      // 雾从右边漫过来
      const q = g.createLinearGradient(140, 0, 300, 0); q.addColorStop(0, 'rgba(96,112,150,0)'); q.addColorStop(1, `rgba(96,112,150,${0.74 * k})`); g.fillStyle = q; g.fillRect(130, -400, R - 130, 1100);
      for (const [x, y, r, t, a] of MIST) { const px = 226 + x + Math.sin(now * 0.25 + t) * 16; if (near(px, half, 120)) { g.save(); g.translate(px, y); g.scale(1.9, 0.62); haze(0, 0, r * Math.min(1, 0.45 + x / 160), 0.34 * a * k, '176,192,226'); g.restore(); } }
      haze(300, 224, 82, 0.55 * k); light(300, 222, 9, GOLD, lerp(1, 0.72, k));
    },
    // 天平一粒一粒称米；他面前一碗就是一碗
    weigh({ s, now, half }) {
      const H = 178; sky(1); hills(H, L, R, 0.9); ground(H, 0.7); tufts(H + 8, 288, half); for (const [x, z] of [[-90, 1.5], [510, 1.5], [-240, 1.4], [660, 1.4], [-370, 1.4], [780, 1.4]]) if (near(x, half)) house(x, H + 12, z);
      const n0 = Math.min(9, Math.floor(s / 0.7)), f = (s / 0.7) % 1, on = s < 6.3 ? n0 : 9, tilt = lerp(0.16, 0, on / 9) + Math.sin(now * 1.7) * 0.012, X = 116, Y = 84;
      shade(X, 244, 66, 7); seg(X, Y - 12, X, 240, CLAY, 1, 5); path([[X - 30, 244], [X, 226], [X + 30, 244]]); ink(CLAY, 1, 5); ell(X, Y - 13, 5, 5); fill('#d6a47c');
      const e1 = [X - Math.cos(tilt) * 68, Y - Math.sin(tilt) * 68], e2 = [X + Math.cos(tilt) * 68, Y + Math.sin(tilt) * 68]; seg(...e1, ...e2, '255,226,158', 1, 4); ell(X, Y, 4, 4); fill('#ffe29e');
      for (const [ex, ey, w] of [[...e1, 0], [...e2, 1]]) { const py = ey + 76; for (const d of [-24, 0, 24]) seg(ex, ey, ex + d, py, LAMP, 0.85, 1.1); g.beginPath(); g.moveTo(ex - 27, py); g.quadraticCurveTo(ex, py + 20, ex + 27, py); g.closePath(); fill('#7a5a34'); ink('255,226,158', 1, 1.8);
        if (w) { path([[ex - 9, py + 2], [ex - 7, py - 15], [ex + 7, py - 15], [ex + 9, py + 2]]); g.closePath(); fill('#3c6e62'); ink('206,244,226', 1, 1.5); ring(ex, py - 19, 4, BRONZE, 1, 1.8); }
        else { for (let n = 0; n < on; n++) { ell(ex - 14 + (n % 5) * 7 + (n > 4 ? 3.5 : 0), py - 2 - (n > 4 ? 5 : 0), 3.8, 2.2, 0.5); fill(`rgba(${RICE},1)`); } if (s < 6.2) { ell(ex + 2, lerp(ey + 22, py - 6, f), 3.8, 2.2, f * 3); fill(`rgba(${RICE},1)`); } } }
      gaze(24, 216, -0.75, 52, 0.95); folk(24, 218, 8.4); gaze(204, 214, Math.PI + 0.55, 52, 0.95); folk(204, 216, 8.4); folk(74, 222, 7.6); gaze(74, 220, -1.7, 40, 0.8);
      haze(312, 220, 100, 0.6); shade(326, 244, 34, 6); bowl(332, 244, 2.3, 1, 1); for (let n = 0; n < 16; n++) { const u = ((n * 0.618) % 1) * 2 - 1; grain(332 + u * 18, 222 - (1 - u * u) * 11 * ((n * 0.37) % 1), n); } me(280, 226, 10.5, 0.95, now);
    },
    // 深海里的光；起风了，跟着风走
    ocean({ s, now, half, p, B }) {
      const { blow, storm } = p, w = B.p.blow ? blow : 0; sky(1 - 0.25 * blow); hills(134, -420, 60, 0.5); water(0, 9, storm, 132);
      const drift = [200 + 92 * Math.sin(now * 0.62) * w, 86 + 26 * Math.sin(now * 1.05 + 1) * w], x = lerp(200, drift[0], ramp(blow, 0.4, 1)), y = lerp(212, drift[1], blow);
      // 水底下的光：一层一层往外化开
      const sunk = 1 - ramp(blow, 0.1, 0.6); if (sunk > 0.01) { g.save(); g.translate(200, 212); g.scale(1.7, 1); haze(0, 0, 96 * ramp(s + (B.p.blow ? 9 : 0), 0, 3.4), 0.85 * sunk); g.restore(); for (let n = 1; n < 5; n++) { ell(200, 212, 26 * n + Math.sin(now * 0.7 + n) * 1.5, 11 * n); ink(GOLD, sunk * (0.55 - n * 0.1), 1.1); } for (let n = 0; n < 9; n++) { const q = (6 + n * 2.4) * (0.8 + 0.2 * Math.sin(now * 1.2 + n * 2)); seg(200 - q, 136 + n * 6, 200 + q, 136 + n * 6, GOLD, 0.4 * sunk, 1); } }
      if (blow > 0.02) for (const [o, gy, v, len, t] of GUSTS) { const u = (now * v * 1.5 + o) % 1, gx = L - 100 + u * (R - L + 200); if (!near(gx, half, 240)) continue; const pts = Array.from({ length: 22 }, (_, m) => { const xx = gx - len + (m / 21) * len; return [xx, gy + Math.sin(xx * 0.018 + t) * 11]; }), [ex, ey] = pts.at(-1); for (let q = 0; q < 4.6; q += 0.35) pts.push([ex + Math.sin(q) * (12 - q * 1.7), ey - (12 - q * 1.2) + Math.cos(q) * (12 - q * 1.7)]); path(pts); ink(LAMP, 0.62 * blow, 1.4); }
      if (w > 0.6) for (let n = 1; n < 22; n++) { const t = now - n * 0.11, a = (w - 0.6) * 2.2 * (1 - n / 22); ell(200 + 92 * Math.sin(t * 0.62), 86 + 26 * Math.sin(t * 1.05 + 1), 3.6 * (1 - n / 26), 3.6 * (1 - n / 26)); fill(`rgba(${GOLD},${cl(a * 0.7)})`); }
      me(x, y, 10, 1, now * (blow > 0.5 ? 1 : 0.2));
    },
    // 盖房子：木料各有用处；一段没削过的粗木头
    build({ s, now, half }) {
      const H = 214; sky(1); hills(H - 24, L, R, 0.9); ground(H - 24, 0.6); tufts(H - 16, 288, half); for (const [x, z] of [[-110, 1.3], [520, 1.3], [-260, 1.2], [670, 1.25]]) if (near(x, half)) tree(x, H + 6, z, now); if (near(-190, half)) house(-190, H, 1.5); if (near(600, half)) house(600, H, 1.5);
      const beam = (x0, y0, x1, y1, w) => { seg(x0, y0, x1, y1, '255,226,180', 1, w + 2.4); seg(x0, y0, x1, y1, '122,86,58', 1, w); };
      const PART = [[180, 226, 180, 118], [256, 226, 256, 118], [332, 226, 332, 118], [164, 114, 348, 114], [180, 168, 332, 168], [256, 110, 256, 62], [158, 112, 256, 58], [354, 112, 256, 58]];
      shade(256, 230, 96, 7); PART.forEach(([x0, y0, x1, y1], n) => { const t = 0.2 + n * 0.62, k = ramp(s, t, t + 0.9), dy = -46 * (1 - k); if (k < 0.02) return; g.globalAlpha = k; beam(x0, y0 + dy, x1, y1 + dy, n < 3 ? 9 : 7); g.globalAlpha = 1; });
      [[156, 238, 0], [214, 238, 1], [298, 240, 2], [362, 236, 3]].forEach(([x, y, n]) => folk(x + Math.sin(now * 1.2 + n * 2) * 7, y - Math.abs(Math.sin(now * 2.4 + n)) * 3, 7.4)); for (const x of [214, 298]) folk(x, 158 - Math.abs(Math.sin(now * 2 + x)) * 2, 6.4, ramp(s, 3.4, 4.2));
      // 粗木头：歪歪扭扭，带着枝杈和树皮
      const LOG = [[8, 236], [18, 219], [40, 222], [58, 212], [66, 196], [74, 198], [72, 214], [92, 218], [112, 213], [128, 224], [126, 243], [106, 250], [84, 244], [60, 253], [36, 247], [18, 250]]; haze(68, 226, 86, 0.6); shade(68, 252, 66, 6);
      const curve = () => { g.beginPath(); LOG.forEach(([x, y], n) => { const [nx, ny] = LOG[(n + 1) % LOG.length], mx = (x + nx) / 2, my = (y + ny) / 2; n ? g.quadraticCurveTo(x, y, mx, my) : g.moveTo(mx, my); }); const [x, y] = LOG[0], [nx, ny] = LOG[1]; g.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2); g.closePath(); };
      curve(); fill('#5c4438'); g.save(); curve(); g.clip(); for (let n = 0; n < 9; n++) { path(Array.from({ length: 27 }, (_, m) => [4 + m * 5, 210 + n * 5 + Math.sin(m * 0.55 + n * 1.3) * 3.2])); ink('214,176,146', 0.5, 1.1); } g.restore(); curve(); ink('240,206,170', 1, 1.9); for (const r of [7, 4]) ring(98, 231, r, '240,206,170', 0.8, 1.2);
      me(52, 206, 9.5, 1, now);
    },
    // 母亲：一层层的金色圆圈，光流下来喂养他；别人背过身
    mother({ s, now, half }) {
      const C = [200, 96], M = [200, 230], flow = ramp(s, 1.6, 4.8), H = 196; sky(0.8); hills(H, L, R, 0.9); ground(H, 0.6); tufts(H + 10, 288, half); haze(...C, 250, 0.7);
      // 两边的热闹：高台和宴席，各忙各的
      for (const [x, y, z, k] of [[60, 214, 0.42, 0], [350, 220, 0.72, 1], [-90, 216, 0.72, 1], [490, 214, 0.5, 0], [-220, 214, 0.5, 0], [620, 220, 0.72, 1], [-350, 216, 0.72, 1], [750, 214, 0.5, 0]]) { if (!near(x, half)) continue; if (k) { ding(x, y, z); steam(x, y - 40, 26, now, 0.55); } else { mound(x, y, z); for (const d of [-14, 0, 14]) folk(x + d * 1.3, y - 72 * z - 5 - Math.abs(Math.sin(now * 2.6 + d)) * 2, 3.8); } for (const [dx, dy] of [[-34, 14], [30, 18], [-4, 28]]) { const e = x < 200 ? -1 : 1; gaze(x + dx, y + dy, e > 0 ? 0 : Math.PI, 27, 0.85); folk(x + dx, y + dy - Math.abs(Math.sin(now * 2.8 + dx + x)) * 3, 6); } }
      for (let n = 7; n >= 0; n--) { const r = (13 + n * 11.5) * (1 + 0.018 * Math.sin(now * 1.1 - n * 0.6)); ell(...C, r, r); fill(`rgba(${lerp(255, 96, n / 7)},${lerp(226, 66, n / 7)},${lerp(150, 58, n / 7)},${n === 7 ? 0.28 : 0.4})`); ring(...C, r, n % 2 ? GOLD : '255,234,178', 0.62 - n * 0.075, 1.3); } haze(...C, 60, 0.95, WHITE);
      // 流下来的光
      const y1 = lerp(C[1] + 10, M[1] - 6, flow), W = (y) => lerp(11, 5, (y - C[1]) / (M[1] - C[1])), side = (e) => Array.from({ length: 24 }, (_, m) => { const y = lerp(C[1] + 6, y1, m / 23); return [200 + e * W(y) + Math.sin(y * 0.05 - now * 1.6) * 3.4, y]; }); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('rgba(255,224,150,0.85)'); for (let n = 1; n < 6; n++) haze(200, lerp(C[1], y1, n / 5), 26, 0.35 * flow); for (const e of [-0.45, 0.45]) { path(side(e)); ink('255,250,226', 0.75, 1.2); }
      const fed = ramp(s, 4.6, 7); haze(...M, 60 + 40 * fed, 0.5 + 0.45 * fed); ell(M[0], M[1] + 12, 13, 3.6); fill('rgba(5,9,20,0.45)'); light(...M, lerp(7, 11, fed) * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
