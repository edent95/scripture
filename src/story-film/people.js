// 「讲成故事」那些章的演员、道具和镜头：平涂的人（不画五官），能坐、站、跪、弯腰、伸手、走；镜头能推、拉、摇。规矩在 docs/told-story.md。
// 每部书自己的人物长相写在 <书>-stage.js，用 cast(K, { 名字: { skin, hair, top, edge, cloth, shade, sash, … } }) 加进来。
import { TAU, cl, lerp, seeded } from './kit.js';

export const RN = (() => { const r = seeded(29); return Array.from({ length: 600 }, () => r()); })();

/** 长相里的 bald：1 = 头顶稀疏的老人，后脑留一圈头发（要写 hair）；2 = 剃光头的比丘，整个头是肤色，例 { skin, cloth, …, bald: 2 }，hair 不用写。short: 1 = 短发，后颈不垂；trim: 1 = 修短的胡子（和 beard 一起写） */
/** 接着上一刻写：同一个布景里没提到的，照上一刻的样子。rows = [正文里的几个字, 布景, 演几秒, 变到的样子] */
export const chain = (START, rows) => { let set, p; return rows.map(([at, name, dur, q]) => { p = { ...(name === set ? p : START[name]), ...q }; set = name; return { at, set, dur, p }; }); };

export function cast(K, MORE = {}) {
  const { g } = K;
  const poly = (p, c) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); };
  const limb = (p, c, w) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  const box = (x, y, w, h, c, r = 0) => { g.beginPath(); if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fillStyle = c; g.fill(); };
  const oval = (x, y, rx, ry, c, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); g.fillStyle = c; g.fill(); };
  const glow = (x, y, r, a, c = '255,206,130') => { if (a <= 0.01 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const put = (x, y, k, f, rot = 0, flip = 1) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(k * flip, k); f(); g.restore(); };
  /** 天：从上到下几个颜色，盖满 */
  const wash = (cs, y0 = -140, y1 = 200) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); };
  /** 镜头：对准 (cx, cy)，放大 z；d 是这一层有多近（1 = 演员那一层，越小越远、动得越少） */
  const lens = ({ cx, cy, z }, d, f) => { const k = 1 + (z - 1) * d; g.save(); g.translate(200, 138); g.scale(k, k); g.translate(-200 - (cx - 200) * d, -138 - (cy - 138) * d); f(); g.restore(); };

  /** 手脚的中间那一节弯在哪：从 a 伸向 b，两节各长 l1、l2，bend 往哪边弯 */
  const reach = (a, b, l1, l2, bend) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = cl(Math.hypot(dx, dy), 2, l1 + l2 - 0.2), t = Math.atan2(dy, dx), u = t + bend * Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    return [a, [a[0] + Math.cos(u) * l1, a[1] + Math.sin(u) * l1], [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d]];
  };
  const mid = (p, k) => [lerp(p[1][0], p[2][0], k), lerp(p[1][1], p[2][1], k)];

  const LOOK = {
    arjuna: { skin: '#b67a50', hair: '#1d1722', top: '#c98a3c', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a', crown: 1, armour: 1, bun: 0 },
    krishna: { skin: '#4f8fc7', hair: '#1a1830', top: null, edge: '#f4cf7d', cloth: '#f2b93f', shade: '#d3962c', sash: '#e0673f', crown: 1, feather: 1, garland: 1, far: '#417aae' },
    sun: { skin: '#f0a848', hair: '#c8641e', top: '#f7d271', edge: '#fff1c0', cloth: '#f7d271', shade: '#e3ad45', sash: '#f08a3c', crown: 1 },
    elder: { skin: '#a8714a', hair: '#e9e4da', top: null, edge: '#e8d3a0', cloth: '#efe0bf', shade: '#d3bf95', sash: '#8d5a34', beard: 1, bun: 1 },
    king: { skin: '#a56b45', hair: '#241a22', top: '#7d3f63', edge: '#f4cf7d', cloth: '#c96a4c', shade: '#a55039', sash: '#f0b451', crown: 1 },
    king2: { skin: '#9a623f', hair: '#241a22', top: '#2f6b6a', edge: '#f4cf7d', cloth: '#e0b05a', shade: '#bd8d3d', sash: '#8b3b4a', crown: 1 },
    man: { skin: '#a26a44', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#e8dcc2', shade: '#c9ba98', sash: '#5f8f7a' },
    farmer: { skin: '#94603d', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#e7d6ae', shade: '#c4b083', sash: '#c25b3a', turban: '#d9713f' },
    smith: { skin: '#a56b45', hair: '#1d1722', top: '#5d463c', edge: '#c9a26a', cloth: '#7c6a5a', shade: '#63533f', sash: '#c25b3a' },
    woman: { skin: '#a87048', hair: '#1f1820', top: '#b23d5b', edge: '#f4cf7d', cloth: '#c94a68', shade: '#a23753', sash: '#f0b451', veil: '#e0708a', bun: 1 },
    woman2: { skin: '#9a633f', hair: '#1f1820', top: '#2e7f86', edge: '#f4cf7d', cloth: '#3a979c', shade: '#2b777c', sash: '#f0b451', veil: '#7cc4c0', bun: 1 },
    priest: { skin: '#ab7349', hair: '#241b20', top: null, edge: '#f2ecdc', cloth: '#f2ecdc', shade: '#d3cbb5', sash: '#e8a23c', bun: 1, thread: 1 },
    monk: { skin: '#a56c45', hair: '#3a2a26', top: null, edge: '#f0b451', cloth: '#dd7a35', shade: '#b95f26', sash: '#dd7a35', beard: '#4a3631', bun: 1, robe: 1 },
    thug: { skin: '#a26a44', hair: '#161118', top: '#3c2a35', edge: '#6b4a4a', cloth: '#4a3540', shade: '#382832', sash: '#8a2f2f', turban: '#5a2530' },
    child: { skin: '#a87048', hair: '#1f1820', top: null, edge: '#e8d3a0', cloth: '#e9b357', shade: '#c9913d', sash: '#5f8f7a' },
    ...MORE,
  };
  /**
   * 一个人。(x, y) 是脚底（坐着时是坐的那块板），身高约 104。
   * face 朝右 1 / 朝左 -1；sit 0 站 → 1 坐，seat 坐处离脚多高；lean 往前弯；nod 低头；h1 h2 两只手伸到哪（以脚底为原点，朝前为正，不写就垂着 / 放在膝上）；step 走路的相位；a 浓淡
   */
  function person(who, x, y, { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, h1, h2, step = null, a = 1, breath = 0, legs = 'front', rim = 0, rimC = '150,205,255' } = {}) {
    const c = LOOK[who];
    fade(a, () => put(x, y, k, () => {
      const walk = step === null ? 0 : Math.sin(step), bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6;
      const hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], neck = lean * 0.55 + nod;
      const hd = [sh[0] + Math.sin(neck) * 15, sh[1] - Math.cos(neck) * 15];
      const f1 = [lerp(4 + walk * 13, 25, sit), Math.min(0, -Math.max(0, Math.cos(step ?? 1.57)) * 5 * (step === null ? 0 : 1))], f2 = [lerp(-4 - walk * 13, 20, sit), Math.min(0, -Math.max(0, -Math.cos(step ?? 1.57)) * 5 * (step === null ? 0 : 1))];
      if (rim) glow(sh[0], sh[1] + 8, 74, 0.55 * rim, rimC);
      const rest1 = sit > 0.5 ? [17, -seat - 11] : [6 + walk * -9, -39.5], rest2 = sit > 0.5 ? [12, -seat - 8] : [-5 + walk * 9, -39.5];
      const arm = (to, o, q) => { const s0 = [sh[0] + o, sh[1] + 5], p = reach(s0, to, 20, 20, 1); limb(p, q, 7); if (c.top && !c.armour) limb([p[0], mid([0, p[0], p[1]], 0.75)], c.top, 9.5); limb([mid(p, 0.72), mid(p, 0.8)], c.edge, 7.6); oval(p[2][0], p[2][1], 4, 4, q); return p; };
      const dark = c.shade, far = c.far ?? '#8f5c3c';
      const leg = (f, col, skin, o) => { const h0 = [hip[0] + o, hip[1]]; if (legs === 'cross' && sit > 0.5) return; const p = reach(h0, f, 25, 25, sit > 0.3 ? -1 : -0.6); limb(p, skin, 6.5); limb([p[0], p[1], mid(p, 0.55)], col, 13); limb([f, [f[0] + 6, f[1]]], skin, 5); };
      arm(h2 ?? rest2, -4, far);
      leg(f2, dark, far, -3); leg(f1, c.cloth, c.skin, 3);
      // 长袍：gown 1 盖到脚踝
      if (c.gown && !(legs === 'cross' && sit > 0.5)) { if (sit < 0.5) { const lo = Math.min(f1[0], f2[0]) - 5, hi = Math.max(f1[0], f2[0]) + 7, y1 = -6; poly([[hip[0] - 9, hip[1] - 4], [hip[0] + 9, hip[1] - 4], [hi, y1], [lo, y1]], c.cloth); limb([[hip[0] - 7, hip[1]], [lo + 2, y1], [hi - 2, y1], [hip[0] + 7, hip[1]]], c.cloth, 4); poly([[hip[0] - 2, hip[1] + 6], [lo + (hi - lo) * 0.4, y1], [lo, y1], [hip[0] - 9, hip[1]]], c.shade); limb([[lo + 1, y1 + 1], [hi - 1, y1 + 1]], c.edge, 1.8); } else { const kx = lerp(hip[0], f1[0], 0.92), ky = hip[1] - 4; poly([[hip[0] - 9, hip[1] - 5], [kx + 2, ky - 4], [f1[0] + 5, -5], [f2[0] - 7, -5], [hip[0] - 6, hip[1] + 9]], c.cloth); limb([[f2[0] - 6, -4], [f1[0] + 4, -4]], c.edge, 1.8); } }
      if (legs === 'cross' && sit > 0.5) { limb([[hip[0] - 2, hip[1] + 4], [hip[0] + 21, hip[1] + 6], [hip[0] - 4, hip[1] + 9]], dark, 11); limb([[hip[0], hip[1] + 5], [hip[0] - 19, hip[1] + 7], [hip[0] + 10, hip[1] + 10]], c.cloth, 11); }
      // 身体：上宽下窄
      const nx = Math.cos(lean), ny = Math.sin(lean), at = (u, w) => [lerp(hip[0], sh[0], u) + nx * w, lerp(hip[1], sh[1], u) + ny * w];
      const body = [at(-0.12, -9), at(0.5, -9.5), at(0.98, -12), at(1.1, -6), at(1.1, 6), at(0.98, 12), at(0.5, 9.5), at(-0.12, 9)];
      poly(body, c.top ?? c.skin); limb([...body, body[0]], c.top ?? c.skin, 3);
      if (c.armour) { limb([at(0.16, -9), at(0.16, 9)], '#a56a2a', 2); limb([at(0.42, -9), at(0.42, 9)], '#a56a2a', 1.6); limb([at(1.0, -10), at(0.8, 0), at(1.0, 10)], c.edge, 2.6); }
      if (c.garland) { limb([at(1.02, -7), at(0.55, -3), at(0.5, 4), at(1.02, 8)], '#f3e6c0', 3); for (const [u, w] of [[0.78, -5.4], [0.56, -2], [0.52, 3], [0.78, 6]]) { const [px, py] = at(u, w); oval(px, py, 2.6, 2.6, '#e8736a'); } }
      if (c.thread) limb([at(1.02, -6), at(0.1, 7)], '#fffaf0', 1.4);
      limb([at(0.02, -9), at(0.02, 9)], c.sash, 6); if (sit < 0.5) poly([at(0, 4), at(0, 9), [hip[0] + 11, hip[1] + 25], [hip[0] + 5, hip[1] + 23]], c.sash);
      if (c.robe || c.veil) poly([at(1.12, -9), at(1.12, 1), at(0.08, 10), at(0.08, -2)], c.veil ?? c.shade);
      limb([sh, hd], c.skin, 8);
      // 头：不画五官
      put(hd[0], hd[1], 1, () => {
        if (c.veil) { oval(-2.4, 0.4, 11.6, 13, c.veil); poly([[-13, 2], [-2, 10], [-8, 26], [-17, 22]], c.veil); } else if (c.bald === 2) { oval(-1.2, -1.4, 10.2, 11.2, c.skin); oval(0.6, -0.6, 9.9, 11, c.skin); } else { oval(-2, -1.4, 10.6, 11.4, c.hair); if (!c.bun && !c.short) poly([[-12, -2], [-3, 8], [-6, 15], [-14, 11]], c.hair); }
        oval(2, 0.8, 8.8, 10.2, c.skin); if (c.bald === 1) { oval(-0.4, -4.4, 10, 8.4, c.skin); poly([[-10.8, -3.6], [-6.4, -4], [-4.2, 0], [-4.4, 5], [-9, 8]], c.hair); for (const [x, y] of [[-6, -10.6], [-2, -12.2], [2.4, -12.2]]) limb([[x - 3, y + 1.6], [x + 1.6, y]], c.hair, 0.9); } else if (c.bald !== 2) poly([[-9, -3], [-5, -10.6], [4, -12], [11, -5.4], [2, -6.2], [-3, -1], [-4.4, 4]], c.veil && !c.crown ? c.hair : c.hair);
        if (c.beard) poly(c.trim ? [[-6, 1.4], [-2.6, 2.6], [0.4, 7.2], [4.6, 6.4], [10.4, 7], [9.8, 11.4], [5, 14.8], [-1.8, 10.8]] : [[-5, 2.4], [-2.2, 3], [0.6, 7.4], [4.6, 6.4], [10.4, 7], [9.6, 13], [4.4, 21.4], [-1.6, 13.4]], c.beard === 1 ? '#efe9dd' : c.beard); // 从耳边沿下巴长，嘴以上留着脸；别再盖到鼻子，会像蒙面
        if (c.wrap) { oval(-2.6, -2.4, 11.4, 11.4, c.wrap); poly([[-13.6, -3], [-4, 2], [-5, 20], [-15, 17]], c.wrap); poly([[-9, -4], [-4, -11], [5, -12.4], [11, -6], [3, -6.6], [-3, -1.6]], c.wrap); limb([[-12.4, -5.4], [0, -8.4], [10.6, -7]], c.band ?? c.sash, 2.4); }
        if (c.bun && c.bald !== 2) oval(-3, -13, 5, 5, c.hair);
        if (c.turban) { oval(0, -8, 12, 6.4, c.turban, -0.12); oval(-3, -12, 8, 4.4, c.turban, -0.2); }
        if (c.crown) { poly([[-9.4, -6], [11, -8], [11.4, -12.6], [-9, -10.8]], c.edge); poly([[0, -11.4], [4, -18.6], [7.6, -12]], c.edge); oval(4, -13, 1.6, 1.6, '#c2413c'); }
        if (c.feather) { limb([[-2, -11], [-7, -27]], '#3f7d5a', 1.6); oval(-7.6, -28, 4.6, 7.6, '#2f9a78', -0.35); oval(-7.6, -28.6, 2.6, 4.4, '#2a5fb0', -0.35); }
        oval(-3.6, 5.6, 1.7, 1.7, c.edge);
      }, neck);
      arm(h1 ?? rest1, 5, c.skin);
    }, 0, face));
  }

  /** 平涂的白马，头朝右 */
  const steed = (x, y, k, now, c = '#f4efe6', d = '#d8cfc0') => put(x, y, k, () => {
    const t = Math.sin(now * 0.8 + x) * 1.4;
    for (const [u, q] of [[-25, d], [19, d], [-19, c], [25, c]]) { limb([[u, -34], [u + 1.5, -16], [u, -2]], q, 6.4); limb([[u, -1], [u + 3, -1]], '#4a3a3a', 5); }
    limb([[-31, -44], [-41, -34], [-42, -16 + t]], d, 6); oval(0, -42, 34, 14.5, c); poly([[14, -52], [32, -78 + t], [44, -74 + t], [34, -36]], c); limb([[37, -76 + t], [54, -63 + t]], c, 12); poly([[33, -82 + t], [36, -92 + t], [41, -81 + t]], c);
    poly([[12, -53], [29, -81 + t], [34, -83 + t], [25, -58]], '#c9b79f'); limb([[46, -73 + t], [42, -61 + t]], '#b8433a', 2); limb([[8, -56], [13, -40], [8, -29]], '#b8433a', 3.4);
  });
  /** 一张弓平放着，中点 (x, y)，长 w */
  const bow = (x, y, w, rot = 0) => put(x, y, w / 100, () => { g.beginPath(); g.moveTo(-50, 1); g.bezierCurveTo(-42, -13, -18, -15, 0, -7); g.bezierCurveTo(18, -15, 42, -13, 50, 1); g.strokeStyle = '#4a2320'; g.lineWidth = 7.4; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 4; g.stroke(); limb([[-50, 1], [50, 1]], '#fbf5e6', 1.1); box(-6, -11, 12, 7, '#b8433a', 2); for (const u of [-34, 34]) box(u - 2.4, -14, 4.8, 6, '#f0b451', 1); }, rot);
  /** 手里竖着拿的弓，握把在 (x, y)，高 h；back 1 时弓背朝左 */
  const heldBow = (x, y, h, back = 0) => put(x, y, h / 100, () => { g.beginPath(); g.moveTo(-9, -50); g.bezierCurveTo(6, -42, 9, -18, 0, 0); g.bezierCurveTo(9, 18, 6, 42, -9, 50); g.strokeStyle = '#4a2320'; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 3.8; g.stroke(); limb([[-9, -50], [-9, 50]], '#fbf5e6', 1.1); box(-4, -6, 8, 12, '#b8433a', 2); }, 0, back ? -1 : 1);
  /** 火：底宽 w、高 h */
  const blaze = (x, y, w, h, now, a = 1) => { if (h < 1 || a <= 0.01) return; glow(x, y - h * 0.4, h * 2 + 26, 0.6 * a, '255,160,80'); for (const [q, c] of [[1, '#e8602c'], [0.72, '#f59a3a'], [0.42, '#ffe19a']]) fade(a, () => { g.beginPath(); g.moveTo(x - (w / 2) * q, y); for (let n = 0; n <= 4; n++) { const u = (n - 2) / 2, t = h * q * (1 - Math.abs(u) * 0.5) * (0.84 + 0.16 * Math.sin(now * (6 + n) + n * 2 + x)); const px = x + u * (w / 2) * q * 0.8; g.quadraticCurveTo(px - w * 0.1 * q, y - t * 0.35, px + Math.sin(now * 4 + n) * 1.5, y - t); g.quadraticCurveTo(px + w * 0.1 * q, y - t * 0.3, px + w * 0.12 * q, y - (n === 4 ? 0 : t * 0.2)); } g.closePath(); g.fillStyle = c; g.fill(); }); };
  /** 小油灯，底在 (x, y) */
  const oil = (x, y, k, now, on = 1) => { glow(x, y - 9 * k, 46 * k, 0.75 * on); put(x, y, k, () => { poly([[-9, -5], [11, -6], [6, 1], [-5, 1]], '#c07a45'); limb([[-9, -5], [11, -6]], '#f0b451', 1.4); if (on > 0.03) { const f = Math.sin(now * 8 + x) * 0.8; g.beginPath(); g.moveTo(7 + f, -6 - 14 * on); g.quadraticCurveTo(13, -9, 7, -5); g.quadraticCurveTo(1, -9, 7 + f, -6 - 14 * on); g.fillStyle = '#ffe3a0'; g.fill(); } }); };
  const tree = (x, y, k, c = '#2f6b57', d = '#245646') => put(x, y, k, () => { poly([[-7, 0], [-4, -50], [5, -50], [9, 0]], '#5d3d33'); limb([[0, -44], [-17, -66]], '#5d3d33', 5); limb([[1, -46], [20, -68]], '#5d3d33', 5); for (const [u, v, r, q] of [[-24, -72, 23, d], [26, -74, 22, d], [0, -92, 28, c], [-14, -78, 21, c], [16, -80, 20, c]]) oval(u, v, r * 1.12, r, q); });
  const hut = (x, y, k, lit = 0) => put(x, y, k, () => { box(-28, -32, 56, 32, '#8a5f45'); poly([[-38, -30], [0, -62], [38, -30]], '#5a3d38'); box(-8, -22, 16, 22, lit > 0.02 ? `rgb(${Math.round(lerp(38, 255, lit))},${Math.round(lerp(26, 206, lit))},${Math.round(lerp(34, 126, lit))})` : '#261a22'); if (lit > 0.02) glow(0, -12, 46, 0.5 * lit); });
  /** 远处的一个兵 */
  const soldier = (x, y, k, c, d, on = 0) => { box(x - 2.6 * k, y - 13 * k, 5.2 * k, 13 * k, c, 2 * k); oval(x, y - 15.6 * k, 2.5 * k, 2.7 * k, d); limb([[x + 4 * k, y], [x + 4 * k, y - 27 * k]], '#d8b777', 0.8 * k); if (on > 0.02) { glow(x, y - 9 * k, 13 * k, on); oval(x, y - 9 * k, 1.8 * k, 1.8 * k, `rgba(255,240,196,${on})`); } };
  const banner = (x, y, h, c, now, wind = 1) => { limb([[x, y], [x, y - h]], '#d8b777', 1.4); g.beginPath(); g.moveTo(x, y - h); const w = h * 0.55, q = Math.sin(now * 3 + x) * 3 * wind; g.quadraticCurveTo(x + w * 0.5 * wind, y - h + q, x + lerp(3, w, wind), y - h + lerp(h * 0.42, 5, wind)); g.lineTo(x, y - h + h * 0.3); g.closePath(); g.fillStyle = c; g.fill(); };
  const tusker = (x, y, k, c, f = 1) => put(x, y, k, () => { for (const u of [-18, -7, 10, 19]) limb([[u, -20], [u, -3]], c, 9); oval(0, -32, 28, 18, c); oval(27, -38, 13, 13, c); limb([[36, -36], [42, -20], [39, -8]], c, 6); oval(21, -38, 7, 10, '#00000022'); limb([[36, -28], [46, -25]], '#f6eeda', 2.6); box(-15, -54, 28, 9, '#c2413c', 2); box(-11, -66, 20, 13, '#e0a040', 2); }, 0, f);
  return { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, bow, heldBow, blaze, oil, tree, hut, soldier, banner, tusker };
}
