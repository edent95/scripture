// 《撒母耳记上》第 18 章，「讲成故事」的写法：约拿单把外袍给了大卫；扫罗听见一首歌，投了两次矛，又用两个女儿设网，每一次大卫都更受人爱。最后只剩扫罗和膝上的矛。
// 镜头：p 里的 cx、cy、z；每一刻的演员写在 cast 里。人物长相在 bible-stage.js 的 FOLK。投矛只画矛和墙，恶灵只画暗影，上帝的灵只画从上面来的光。
import { cl, ease, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';

const ROBE = '#b5483a', ROBE2 = '#8f342b', GOLDEN = '#f4cf7d', WINE = '#7a2f4a';
const robed = (o) => ({ ...o, gown: 1, top: ROBE, cloth: ROBE, shade: ROBE2, sash: GOLDEN, edge: GOLDEN });
/** 一刻一刻接着写。同一布景连着的几刻算一段，没提到的沿用上一刻；隔了别的画面再回来是新的一段，只有镜头重新推过去（人不会再走一遍）。q0 = 这一段一开始的样子 */
const START = {};
const story = (BASE, rows) => { let set, name, p, n = 0; return rows.map(([at, base, dur, q, q0]) => { if (base !== set || q0) { set = base; name = `${base}~${n++}`; START[name] = { ...BASE[base], ...Object.fromEntries(Object.entries(q).filter(([k]) => k in BASE[base])), z: q.z * 0.86, cx: q.cx + (n % 2 ? 14 : -14), ...q0 }; p = { ...START[name] }; } p = { ...p, ...q }; return { at, set: name, dur, p }; }); };
/** 每一段的名字都指回同一个画法 */
const paint = (all) => Object.fromEntries(Object.keys(START).map((k) => [k, all[k.split('~')[0]]]));

/** 扫罗、大卫这几章的道具、演员表和王的屋子 */
const props = (S, g) => {
  const { poly, limb, box, oval, glow, put, person, wash, lens, oil, soldier, ridge, flat, sky, cam } = S;
  /** 扫罗的矛：中点在 (x, y)，尖朝上 */
  const spear = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[0, 48], [0, -46]], '#8a5a34', 3.2); limb([[0, 9], [0, -7]], '#c9a04a', 4.4); poly([[-6, -46], [0, -69], [6, -46], [0, -41]], '#e2e7e8'); poly([[0, -69], [6, -46], [0, -41]], '#a9b3ba'); limb([[-3, -43], [3, -43]], GOLDEN, 3); }, rot);
  /** 歌利亚的铜盔，和第 17 章同一顶：参数照他身上的 k、nod、lean */
  const helm = (x, y, k, nod = 0, lean = 0) => { const q = lean * 0.55 + nod, hx = Math.sin(lean) * 35 + Math.sin(q) * 15, hy = -47 - Math.cos(lean) * 35 - Math.cos(q) * 15; put(x, y, k, () => put(hx, hy, 1, () => { g.beginPath(); g.moveTo(-12, 1); g.quadraticCurveTo(-13, -15, 1, -15.5); g.quadraticCurveTo(11, -14, 11.4, -6.4); g.lineTo(-3, -5); g.lineTo(-5, 9); g.lineTo(-12, 9); g.closePath(); g.fillStyle = '#c8923f'; g.fill(); limb([[-4, -5], [11, -6.6]], '#f3cf7e', 2); limb([[-13, -9], [-9, -18], [2, -20.5], [9, -16]], '#8c2f2f', 4.6); }, q), 0, -1); };
  /** 小竖琴，底在 (x, y) */
  const lyre = (x, y, k, now = 0, play = 0, rot = 0) => put(x, y, k, () => { for (let n = 0; n < 6; n++) { const e = -7 + n * 3.2, b = Math.sin(now * 24 + n * 2) * 0.8 * play; g.beginPath(); g.moveTo(e, -9); g.quadraticCurveTo(e + b, -26, e * 1.2 + 1, -41 - n * 0.9); g.strokeStyle = '#fff4d6'; g.lineWidth = 0.9; g.stroke(); } limb([[-12, -7], [-16, -26], [-11, -44]], '#b8763a', 4.2); limb([[12, -7], [18, -28], [14, -50]], '#b8763a', 4.2); limb([[-16, -41], [19, -49]], '#8a5028', 4.4); poly([[-15, -12], [15, -12], [17, -4], [11, 2], [-11, 2], [-17, -4]], '#a0622e'); limb([[-10, -5], [10, -5]], GOLDEN, 1.8); }, rot);
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-3.4, 0], [-3.4, -42], [0, -52], [3.4, -42], [3.4, 0]], '#dfe5e8'); poly([[0, 0], [0, -52], [3.4, -42], [3.4, 0]], '#aab4bb'); limb([[-7, 1], [7, 1]], GOLDEN, 3.4); limb([[0, 3], [0, 14]], '#6b4530', 4.6); oval(0, 16, 3.4, 3.4, GOLDEN); }, rot);
  /** 演员表：每个人 { w 谁, x, y, f 朝向, from 从哪走来, t 走几秒, go 一直走, spear / lyre / sword 手里拿着, dance 打手鼓, …person 的参数 }；h1 h2 可以是 (s, now) => 点 */
  const act = (list = [], s, now) => list.forEach((q, i) => {
    const { w, y = 232, f = 1, k = 1, from, t = 2.8, d = 0, go, dance, stool, ...o } = q, u = from === undefined ? 1 : cl((s - d) / t), x = lerp(from ?? q.x, q.x, u * u * (3 - 2 * u)), moving = go || (from !== undefined && u > 0 && u < 1), val = (h) => (typeof h === 'function' ? h(s, now) : h);
    const beat = Math.sin(now * 5 + i * 1.3), X = dance ? x + Math.sin(now * 2.5 + i) * 3 : x, Y = dance ? y - Math.abs(beat) * 3 : y;
    let h1 = val(o.h1), h2 = val(o.h2); if (!h1 && o.spear) h1 = o.sit ? [25, -(o.seat ?? 14) - 28] : [19, -60]; if (dance) { h1 = [15, -98 + beat * 2]; h2 = [lerp(18, 13, (beat + 1) / 2), -84]; } if (o.lyre) { h1 = [25 + Math.sin(now * 5) * 3, -(o.seat ?? 14) - 30 + Math.sin(now * 3.4) * 5]; h2 = [11, -(o.seat ?? 14) - 32]; }
    if (stool) box(X - 14, Y - (o.seat ?? 14) + 5, 26, (o.seat ?? 14) - 5, '#7a5638', 2);
    if (o.lyre) lyre(X + f * 17 * k, Y - ((o.seat ?? 14) + 7) * k, 0.86 * k, now, 1);
    person(w, X, Y, { ...o, k, face: f, h1, h2, lean: val(o.lean) ?? 0, nod: (val(o.nod) ?? 0) + (dance ? beat * 0.08 : 0), step: moving ? now * (o.pace ?? 7) + i : null, breath: Math.sin(now * 1.3 + i) * 0.5 });
    if (h1) { const hx = X + f * k * h1[0], hy = Y + k * h1[1]; if (dance) { oval(hx + f * 3, hy - 7, 9, 9, '#a8622f'); oval(hx + f * 3, hy - 7, 7.2, 7.2, '#f3e3c0'); } if (o.spear) { spear(hx, hy + (o.sit ? 2 : 10) * k, k * (o.sit ? 0.98 : 1)); oval(hx, hy, 4 * k, 4 * k, S.skin(w)); } if (o.sword) { sword(hx, hy - 4, 0.8 * k, f * (o.srot ?? 0.5)); oval(hx, hy, 4 * k, 4 * k, S.skin(w)); } if (o.lamp) oil(hx, hy - 3, 0.72, now); if (o.shaft) limb([[hx, Y], [hx, hy - 34]], '#8a5a34', 2.6); }
  });
  const dim = (a, c = '14,12,40') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const blocks = (x0, x1, y0, y1, c, n = 60, o = 0) => { for (let i = 0; i < n; i++) box(lerp(x0, x1, RN[(i + o) % 600]), y0 + Math.floor(RN[(i + 80 + o) % 600] * ((y1 - y0) / 20)) * 20, 28, 9, c, 2); };
  const stand = (x, y, h, now, on = 1) => { limb([[x, y], [x, y - h]], '#5a4030', 3); limb([[x - 8, y], [x + 8, y]], '#5a4030', 3); limb([[x - 9, y - h], [x + 9, y - h]], '#5a4030', 2.6); oil(x, y - h - 1, 0.9, now, on); };
  /** 投出去的矛：0.9 秒出手。hit 1 = 扎进墙里还在抖，不写 = 撞到墙掉在地上 */
  const thrown = (s, now, x0, y0, y1, hit) => { const u = cl((s - 0.9) / 0.26); if (u <= 0) return; if (u < 1) { const x = lerp(x0, 104, u); limb([[x + 60, lerp(y0, y1, u) - 1], [x + 130, lerp(y0, y1, u) - 2]], 'rgba(255,240,210,.35)', 3); spear(x, lerp(y0, y1, u), 1, -Math.PI / 2); return; } if (hit) { const q = Math.exp(-(s - 1.16) * 0.7); spear(104, y1, 1, -Math.PI / 2 + Math.sin(s * 42) * 0.07 * q); for (let n = 0; n < 7; n++) { const e = cl((s - 1.16) * 1.4); if (e < 1) oval(48 + e * (8 + RN[n] * 30), y1 + (RN[n + 9] - 0.5) * 20 + e * e * 50, 2, 2, `rgba(220,200,170,${1 - e})`); } } else { const e = ramp(s, 1.16, 1.75); spear(lerp(104, 112, e), lerp(y1, 236, e * e), 1, -Math.PI / 2 - Math.sin(e * Math.PI) * 0.35); } };
  /** 扫罗的屋子：左边一根石柱，中间门和窗，右边高起来的座位。o.cast 演员表，o.night 天黑，o.fly / o.hit 投矛，o.lean 矛靠在墙边，o.lying 琴掉在地上，o.bright 光照在大卫那里，o.mad 恶灵来了（只画暗影） */
  const court = ({ s, now, p, B }) => {
    const v = cam(p, now), o = B.p; wash(['#6f5a55', '#8d7463', '#a88c70']);
    lens(v, 1, () => {
      blocks(-700, 1100, -300, 220, 'rgba(70,48,44,.16)', 110); for (let n = -5; n < 9; n++) box(n * 150 - 34, -460, 20, 480, '#4f382f'); box(-1600, 8, 3600, 14, '#5a4034');
      const sk = o.night ? ['#141a42', '#3a3f70'] : ['#7fb4cf', '#e6e0c0'], hole = (x, y, w, h) => { box(x - 5, y - 5, w + 10, h + 10, '#5f463a', 3); const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, sk[0]); q.addColorStop(1, sk[1]); g.fillStyle = q; g.fillRect(x, y, w, h); if (o.night) for (let n = 0; n < 5; n++) oval(x + 5 + RN[n + 40] * (w - 10), y + 5 + RN[n + 50] * h * 0.5, 0.9, 0.9, '#f3efff'); };
      hole(158, 74, 42, 52); poly([[158, 126], [158, 112], [174, 107], [200, 114], [200, 126]], o.night ? '#23264a' : '#8f9a78'); hole(72, 116, 46, 116); poly([[72, 232], [72, 196], [96, 190], [118, 196], [118, 232]], o.night ? '#262948' : '#b59d74');
      poly([[262, 34], [364, 34], [360, 200], [266, 200]], '#47686a'); for (let n = 0; n < 4; n++) limb([[276 + n * 25, 36], [277 + n * 24, 196]], '#395658', 3); limb([[266, 197], [360, 197]], GOLDEN, 3); limb([[252, 34], [374, 34]], '#8a5a34', 5);
      put(138, 84, 1, () => { poly([[-13, -18], [13, -18], [13, 12], [0, 22], [-13, 12]], '#8c5a34'); limb([[-13, -18], [13, -18], [13, 12], [0, 22], [-13, 12], [-13, -18]], '#d9a24a', 2.4); limb([[-12, -4], [12, -4]], '#d9a24a', 2); });
      box(-1600, 232, 3600, 700, '#6b4f40'); box(-1600, 232, 3600, 3, '#55392e'); poly([[84, 240], [256, 240], [272, 262], [66, 262]], '#97503f'); limb([[76, 251], [264, 251]], '#e0b878', 1.6);
      box(258, 216, 150, 18, '#8d7766', 2); box(258, 216, 150, 3, '#b09a84'); box(292, 188, 46, 28, '#77604f', 2); box(332, 134, 10, 82, '#77604f', 3); box(292, 187, 44, 5, '#c2413c', 2);
      box(-6, -460, 54, 700, '#927a66'); box(42, -460, 6, 700, '#b39a82'); for (let n = 0; n < 9; n++) limb([[-4, n * 34 - 60], [40, n * 34 - 60]], 'rgba(70,48,44,.3)', 1.6); box(-12, 226, 66, 12, '#7d6655', 2);
      if (o.lean) spear(252, 184, 1, 0.1);
      if (o.lying) lyre(176, 246, 0.86, now, Math.max(0, 1 - s / 3), 1.25);
      if (o.down) spear(112, 238, 1, -Math.PI / 2);
      if (o.sacks) for (const [x, k] of [[176, 1], [204, 0.92]]) put(x, 238, k, () => { g.beginPath(); g.moveTo(-14, 0); g.bezierCurveTo(-20, -16, -8, -24, -4, -27); g.lineTo(4, -27); g.bezierCurveTo(8, -24, 20, -16, 14, 0); g.closePath(); g.fillStyle = '#a8845a'; g.fill(); limb([[-5, -27], [5, -27]], '#6b4530', 3); poly([[-6, -36], [6, -35], [4, -28], [-4, -28]], '#bd986a'); });
      if (o.lights) { limb([[60, 44], [120, 62], [190, 66], [250, 44]], '#4a3428', 1.6); for (const [x, y] of [[90, 54], [130, 63], [170, 66], [212, 58]]) { limb([[x, y], [x, y + 9]], '#4a3428', 1.2); oil(x, y + 18, 0.7, now); } }
      if (o.night) { dim(0.3); glow(216, 124, 230, 0.55, '255,180,100'); glow(100, 170, 170, 0.3, '255,180,100'); }
      box(206, 125, 22, 5, '#5a4030', 1); oil(216, 125, 0.9, now, o.night || o.mad ? 1 : 0); if (o.bright) S.above(o.bright, 200, 0.9, now);
      act(o.cast, s, now); if (o.fly) thrown(s, now, 226, 154, o.hit ? 176 : 160, o.hit);
      if (o.mad) for (let n = 0; n < 9; n++) { const a = now * 0.5 + n * 0.7; glow(302 + Math.cos(a) * 42, 126 + Math.sin(a * 1.4) * 26, 46, 0.2, '18,6,26'); }
      if (o.gloom) { const q = g.createLinearGradient(190, 0, 330, 0); q.addColorStop(0, 'rgba(14,10,34,0)'); q.addColorStop(1, 'rgba(14,10,34,.34)'); g.fillStyle = q; g.fillRect(190, -900, 1500, 2400); }
    });
  };
  /** 以拉谷：两边山坡上是两支军队，中间一个少年。o.after 打完了，地上只剩巨人的兵器 */
  const valley = ({ s, now, p, B }) => {
    const v = cam(p, now), o = B.p; sky('day', v, now, { sun: [300, 34, 14], hills: ['#93a98f', '#7f9a76'], y: 168 });
    lens(v, 0.75, () => { poly([[-1500, 60], [-60, 120], [60, 168], [170, 214], [-1500, 260]], '#9aa368'); poly([[1900, 50], [470, 112], [350, 164], [240, 214], [1900, 260]], '#8b965e'); for (let n = 0; n < 26; n++) soldier(-120 + n * 9, 116 + n * 2.9 - (n % 2) * 8, 0.8, '#a8784e', '#a26a44'); for (let n = 0; n < 26; n++) soldier(306 + n * 9, 188 - n * 2.9 - (n % 2) * 8, 0.8, '#5f7590', '#c4573f'); });
    lens(v, 1, () => { flat(212, '#c2b072'); for (let n = 0; n < 34; n++) oval(-300 + RN[n] * 1000, 222 + RN[n + 40] * 60, 4 + RN[n + 80] * 5, 2.4, '#a39158');
      if (o.after) { glow(300, 230, 60, 0.25, '255,230,180'); put(276, 236, 1.5, () => spear(0, 0, 1, 1.42)); put(322, 232, 1.35, () => { poly([[-26, 0], [-20, -13], [18, -15], [28, -3], [20, 5], [-18, 6]], '#a87a3c'); limb([[-20, -6], [20, -8]], '#e0b060', 2.4); }); put(244, 230, 1.1, () => { oval(0, -5, 12, 10, '#c8923f'); limb([[-12, -3], [12, -3]], '#f3cf7e', 3); limb([[-10, -11], [-3, -17], [6, -15]], '#8c2f2f', 4.4); }); }
      if (o.giant) person('goliath', 372, 236, { k: 1.55, face: -1, h1: [20, -62], breath: Math.sin(now) * 0.5 }), helm(372, 236, 1.55), put(341, 150, 1.5, () => spear(0, 0, 1.05));
      act(o.cast, s, now);
      if (o.sling) { const [sx, sy] = o.sling === 1 ? [lerp(40, 168, ramp(s, 0, 3.2)) + 16, 140] : [o.sling, 178], a = now * 9; if (o.sling === 1) { limb([[sx, sy], [sx + Math.cos(a) * 24, sy + Math.sin(a) * 9]], '#e8d3a0', 1.8); oval(sx + Math.cos(a) * 24, sy + Math.sin(a) * 9, 3.4, 3, '#8a8078'); } else limb([[sx, sy], [sx + 2, sy + 16], [sx + 7, sy + 24], [sx + 5, sy + 14], [sx, sy]], '#e8d3a0', 1.6); }
      S.dust(238, now, 0.12); });
  };
  /** 和非利士人打仗：对面是一排排戴红羽冠的兵。o.flee 他们逃跑，o.n 多少人 */
  const front = ({ s, now, p, B }) => {
    const v = cam(p, now), o = B.p; sky(o.kind ?? 'dusk', v, now, { sun: [330, 96, 18], hills: ['#6d4a6c', '#573c5c'], y: 184 });
    lens(v, 1, () => { flat(196, '#7a5a4c'); flat(222, '#8a6652');
      for (let r = 0; r < 4; r++) for (let n = 0; n < (o.n ?? 20); n++) { const run = o.flee ? now * 26 + r * 5 : 0, base = 206 + n * 17 + r * 5 + RN[n + r * 30] * 7, x = o.flee ? 240 + ((base + run) % 420) : base - ramp(s, 0, 6) * (o.come ?? 0), y = 200 + r * 9 + RN[n + r * 25] * 5 - (o.flee ? Math.abs(Math.sin(now * 9 + n)) * 2 : 0); soldier(x, y, 1.15 + r * 0.1, r % 2 ? '#5f7590' : '#4f6580', '#94603d'); limb([[x - 2.6, y - 21 * (1 + r * 0.09)], [x + 2.6, y - 21 * (1 + r * 0.09)]], '#e0603f', 3); }
      S.dust(226, now, o.flee ? 0.32 : 0.18); act(o.cast, s, now); S.dust(246, now + 5, 0.14); });
  };
  /** 院子：石墙、树、条凳。o.night 夜里 */
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now), o = B.p; if (o.night) sky('night', v, now, { sun: [96, 26, 12], hills: null }); else sky('day', v, now, { hills: ['#9db59a', '#8aa57e'], y: 150 });
    lens(v, 1, () => { box(-1600, 122, 3600, 120, '#c3a57e'); blocks(-600, 1000, 130, 226, 'rgba(120,86,56,.22)', 90, 30); box(-1600, 116, 3600, 9, '#a5875f'); box(-1600, 232, 3600, 700, '#b0946c'); S.tree(352, 236, 1.25, '#6f8a5a', '#587048'); box(196, 214, 84, 7, '#7a5638', 2); box(204, 221, 7, 16, '#6b4830'); box(264, 221, 7, 16, '#6b4830'); S.jar(24, 238, 0.95); box(40, 150, 46, 84, '#5f4130', 3); if (o.night) { dim(0.5); glow(62, 196, 110, 0.55, '255,186,100'); box(44, 154, 38, 80, '#e6a85c', 2); } act(o.cast, s, now); if (o.night) dim(0.12); });
  };
  /** 军营里扫罗的大帐篷 */
  const tent = ({ s, now, p, B }) => {
      const v = cam(p, now), o = B.p; wash(['#9a5f44', '#b9794f', '#d19a68']);
      lens(v, 1, () => {
        for (let n = -12; n < 18; n++) poly([[n * 74 + 200 + (n - 2) * 20, -400], [n * 74 + 232 + (n - 2) * 20, -400], [n * 74 + 160, 232], [n * 74 + 132, 232]], n % 2 ? 'rgba(110,54,40,.22)' : 'rgba(255,226,170,.12)');
        g.save(); g.beginPath(); g.moveTo(140, 232); g.lineTo(158, 92); g.quadraticCurveTo(200, 74, 242, 92); g.lineTo(262, 232); g.closePath(); g.clip(); const q = g.createLinearGradient(0, 80, 0, 210); for (const [i, c] of (o.night ? ['#141a42', '#3a3f70'] : ['#8fc0d4', '#f3e3b8']).entries()) q.addColorStop(i, c); g.fillStyle = q; g.fillRect(100, 60, 200, 180); poly([[100, 196], [170, 180], [300, 194], [300, 240], [100, 240]], o.night ? '#2c2f55' : '#a8a26c'); S.tent(172, 204, 0.3, o.night ? 1 : 0, '#6a4a48', '#523836'); S.tent(232, 208, 0.36, o.night ? 1 : 0, '#7a5a44', '#5f4434'); g.restore();
        poly([[118, 232], [150, 84], [164, 92], [142, 232]], '#7f4634'); poly([[284, 232], [250, 84], [236, 92], [258, 232]], '#7f4634'); limb([[78, 236], [78, -400]], '#6b4530', 7); limb([[344, 236], [344, -400]], '#6b4530', 7);
        box(-1600, 230, 3600, 700, '#8f6a48'); box(-1600, 230, 3600, 3, '#75543a'); poly([[96, 240], [330, 240], [352, 262], [76, 262]], '#a4473c'); limb([[86, 251], [340, 251]], '#e0b878', 1.8);
        if (o.night) { dim(0.34); glow(78, 150, 200, 0.55, '255,186,110'); glow(344, 150, 180, 0.4, '255,186,110'); } oil(78, 158, 0.9, now, o.night ? 1 : 0.0); if (o.night) oil(344, 158, 0.9, now);
        act(o.cast, s, now);
        if (o.load) { const x = o.load, k = x < 230 ? 0.9 : 1, y = x < 230 ? 228 : 236; put(x - 18 * k, y - 56 * k, k, () => { sword(-6, 20, 0.95, -0.42); S.heldBow(6, -6, 74); limb([[-15, 0], [-3, 5], [11, 1]], WINE, 5); limb([[-13, 1], [-15, 20]], WINE, 4.4); oval(-15, 21, 3, 3, GOLDEN); oval(-4, -1, 4.2, 4.2, S.skin('davidboy')); }); }
      });
    };
  return { tent, spear, lyre, sword, act, dim, blocks, stand, court, valley, front, yard };
};
/** 扫罗坐在自己的位子上 */
const KING = (o = {}) => ({ w: 'saul', x: 310, y: 216, f: -1, sit: 1, seat: 26, ...o });

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const MORE = {
  jonrobe: robed(FOLK.jonathan), joninner: { ...FOLK.jonathan, top: '#e6d8b8', cloth: '#e6d8b8', shade: '#c4b48f', sash: '#c4b48f', edge: '#e6d8b8' }, boyrobe: robed(FOLK.davidboy), davidrobe: robed(FOLK.david),
  merab: { ...FOLK.michal, top: '#c98a3c', cloth: '#c98a3c', shade: '#a06c2a', wrap: '#f0d9a0', sash: '#f4cf7d' }, adriel: { ...FOLK.man, top: '#4f7f6a', cloth: '#4f7f6a', shade: '#3b6252', sash: '#e0b860', wrap: '#e6d8b4', band: '#4f7f6a' },
  girl3: { ...FOLK.woman, top: '#d99a3c', cloth: '#d99a3c', shade: '#b37a28', wrap: '#f3d79a', band: '#b8433a' }, girl4: { ...FOLK.woman2, top: '#7a5f9a', cloth: '#7a5f9a', shade: '#5e4779', wrap: '#cdbce0', band: '#7a5f9a' },
};
const BASE = Object.fromEntries(['tent', 'valley', 'flock', 'gear', 'road', 'gate', 'court', 'street', 'window', 'net', 'yard', 'front'].map((k) => [k, { cx: 200, cy: 140, z: 0.9 }]));
BASE.window = { ...BASE.window, near: 0 };

const TKING = { w: 'saul', x: 322, y: 234, f: -1, sit: 1, seat: 18, stool: 1, spear: 1 }, GUARDS = [{ w: 'soldier', x: 384, y: 230, f: -1, k: 0.96, spear: 1 }, { w: 'soldier', x: 22, y: 230, k: 0.96, spear: 1 }];
const LYRE = { w: 'david', x: 126, y: 236, sit: 1, seat: 16, stool: 1, lyre: 1, nod: 0.12 };
const crowd = (xs, f, y = 230) => xs.map((x, i) => ({ w: ['woman', 'man', 'girl3', 'man2', 'child', 'woman2', 'elder', 'girl4'][i % 8], x, y, f, k: i % 8 === 4 ? 0.62 : 0.94, h1: i % 2 ? (s, now) => [18, -92 + Math.sin(now * 4 + i) * 5] : null }));
const girls = (xs, f, y = 226) => xs.map((x, i) => ({ w: ['woman', 'girl3', 'woman2', 'girl4'][i % 4], x, y, f: f ?? (i % 2 ? -1 : 1), k: 0.94, dance: 1 }));
const WAVE = (s, now) => [20, -96 + Math.sin(now * 5) * 5];

export const BEATS = story(BASE, [
  // 一 他解开了外袍
  ['站在帐篷中间', 'tent', 7, { cx: 214, cy: 146, z: 1.08, cast: [...GUARDS, TKING, { w: 'jonrobe', x: 112, y: 234 }, { w: 'davidboy', x: 218, y: 238, nod: 0.12 }] }],
  ['用一块石头，打倒了', 'valley', 7, { cx: 216, cy: 160, z: 1.3, after: 1, sling: 153, cast: [{ w: 'davidboy', x: 138, y: 238, h1: [17, -58] }] }],
  ['只有一个人一直看着大卫', 'tent', 6, { cx: 162, cy: 152, z: 1.75, cast: [...GUARDS, TKING, { w: 'jonrobe', x: 112, y: 234, lean: 0.06 }, { w: 'davidboy', x: 214, y: 238, nod: 0.12, h1: [17, -52] }] }],
  ['像爱自己的性命一样', 'tent', 6, { cx: 166, cy: 142, z: 2.25, cast: [...GUARDS, TKING, { w: 'jonrobe', x: 128, y: 234, from: 112 }, { w: 'davidboy', x: 206, y: 238, f: -1 }] }],
  ['要换别人去放了', 'flock', 7, { cx: 196, cy: 158, z: 1.15, crook: 1 }],
  ['约拿单和大卫立了约', 'tent', 6, { cx: 200, cy: 158, z: 1.75, night: 1, cast: [{ w: 'jonrobe', x: 166, y: 236, h1: [34, -62] }, { w: 'davidboy', x: 234, y: 236, f: -1, h1: [34, -62] }] }],
  ['约拿单解开了自己的外袍', 'tent', 5, { cx: 170, cy: 158, z: 2.7, cast: [{ w: 'jonrobe', x: 166, y: 236, h1: (s, now) => [10, -70 + Math.sin(now * 3) * 1.5], h2: [15, -66] }, { w: 'davidboy', x: 234, y: 236, f: -1 }] }],
  ['披到大卫肩上', 'tent', 6, { cx: 204, cy: 154, z: 2.1, cast: [{ w: 'boyrobe', x: 226, y: 236, f: -1, nod: 0.12 }, { w: 'jonathan', x: 176, y: 236, h1: (s) => [lerp(24, 37, ramp(s, 0, 1.4)), lerp(-66, -80, ramp(s, 0, 1.4))], h2: [35, -74] }] }],
  ['他一样一样解下来', 'gear', 8, { cx: 214, cy: 158, z: 1.4 }],
  ['大卫的两只手都满了', 'tent', 6, { cx: 200, cy: 160, z: 1.6, night: 1, cast: [{ w: 'joninner', x: 160, y: 236, h1: [22, -56] }, { w: 'boyrobe', x: 238, y: 236, f: -1, h1: [22, -58], h2: [18, -50] }], load: 238 }],
  ['扫罗坐在一旁', 'tent', 7, { cx: 270, cy: 158, z: 1.55, night: 1, cast: [{ w: 'joninner', x: 158, y: 228, k: 0.9 }, { w: 'boyrobe', x: 212, y: 228, k: 0.9, f: -1, h1: [22, -58], h2: [18, -50] }, { ...TKING, y: 240, k: 1.1 }], load: 212 }],
  // 二 千千和万万
  ['扫罗就让他管战士', 'gate', 7, { cx: 172, cy: 150, z: 1.2, cast: [...[250, 286, 322].map((x) => ({ w: 'soldier', x, y: 232, f: -1, k: 0.96, spear: 1 })), { w: 'man2', x: 50, y: 232, h1: [18, -88] }, { w: 'servant', x: 82, y: 234, h1: [18, -92] }, { w: 'davidrobe', x: 178, y: 238, f: 1, h1: [24, -84] }] }],
  ['路上全是人', 'road', 7, { cx: 230, cy: 128, z: 0.74, back: 1, cast: [{ w: 'saul', x: 300, y: 236, go: 1, spear: 1 }, { w: 'davidrobe', x: 170, y: 236, go: 1, h1: WAVE }, ...[110, 72, 34].map((x) => ({ w: 'soldier', x, y: 236, go: 1, spear: 1 }))], roll: 1 }],
  ['打着手鼓，唱歌跳舞', 'road', 6, { cx: 196, cy: 146, z: 1.55, roll: 0, back: 1, cast: girls([96, 146, 200, 252, 304]) }, {}],
  ['扫罗走在最前头', 'road', 6, { cx: 226, cy: 152, z: 1.45, back: 1, roll: 1, cast: [{ w: 'soldier', x: 82, y: 238, go: 1, spear: 1 }, { w: 'davidrobe', x: 132, y: 238, go: 1 }, { w: 'saul', x: 238, y: 238, go: 1, spear: 1, lean: -0.05 }] }, {}],
  ['这边的妇女先唱', 'road', 6, { cx: 128, cy: 136, z: 1.9, back: 1, roll: 0, cast: [...girls([70, 116, 164], 1), { w: 'saul', x: 250, y: 238, go: 1, spear: 1, lean: -0.05 }] }, {}],
  ['那边的妇女接上去', 'road', 6, { cx: 268, cy: 140, z: 1.6, back: 1, roll: 0, cast: [...girls([266, 312, 358], -1), { w: 'davidrobe', x: 196, y: 240, from: 140, t: 5, h1: WAVE }] }, {}],
  ['扫罗的脚步慢了下来', 'road', 6, { cx: 214, cy: 160, z: 1.7, back: 1, roll: 0, cast: [...girls([80, 330], -1), { w: 'saul', x: 214, y: 238, from: 150, t: 3.4, spear: 1, nod: (s) => 0.22 * ramp(s, 2.6, 4) }] }, {}],
  ['还缺什么？只缺王位了', 'road', 6, { cx: 224, cy: 140, z: 2.9, cast: [...girls([80, 330], -1), { w: 'saul', x: 214, y: 238, spear: 1, nod: 0.12 }] }],
  ['正朝路边的孩子招手', 'road', 7, { cx: 222, cy: 156, z: 1.4, roll: 0, back: 1, cast: [{ w: 'soldier', x: 76, y: 234, spear: 1 }, { w: 'soldier', x: 112, y: 234, spear: 1 }, { w: 'davidrobe', x: 172, y: 236, h1: WAVE, nod: 0.12 }, { w: 'child', x: 222, y: 238, f: -1, k: 0.62, h1: WAVE }, { w: 'child', x: 244, y: 240, f: -1, k: 0.54, h1: WAVE }, { w: 'saul', x: 316, y: 246, f: -1, k: 1.12, spear: 1 }] }, {}],
  ['一直怀着猜忌盯着大卫', 'road', 7, { cx: 214, cy: 150, z: 1, kind: 'dusk', roll: 0, back: 0, cast: [{ w: 'davidrobe', x: 104, y: 214, k: 0.62, f: -1, go: 1 }, { w: 'soldier', x: 72, y: 214, k: 0.6, f: -1, go: 1, spear: 1 }, { w: 'jonathan', x: 138, y: 214, k: 0.62, f: -1, go: 1 }, { w: 'saul', x: 306, y: 262, k: 1.6, f: -1, spear: 1 }] }, {}],
  // 三 两次
  ['恶灵猛地降在扫罗身上', 'court', 7, { cx: 288, cy: 162, z: 1.6, mad: 1, lean: 1, gloom: 1, cast: [LYRE, KING({ lean: (s, now) => 0.5 + Math.sin(now * 3) * 0.1, nod: 0.3, h1: [18, -76], h2: [14, -74] })] }],
  ['琴声一响', 'court', 7, { cx: 138, cy: 184, z: 2.3, mad: 0, lean: 0, gloom: 0, notes: 1, cast: [LYRE, KING()] }],
  ['还有他身边的那面墙', 'court', 6, { notes: 0, cx: 200, cy: 152, z: 1.1, mad: 1, gloom: 1, lean: 0, cast: [LYRE, KING({ spear: 1, lean: 0.25 })] }],
  ['我要把大卫钉在墙上', 'court', 4, { cx: 238, cy: 154, z: 1.9, mad: 0, cast: [LYRE, { w: 'saul', x: 258, y: 232, f: -1, lean: -0.22, h1: [-16, -72], h2: [34, -70] }], cock: 1 }],
  ['大卫身子一低', 'court', 5, { cx: 156, cy: 160, z: 1.35, fly: 1, cock: 0, gloom: 0, cast: [{ ...LYRE, lean: (s) => 0.95 * ramp(s, 0.55, 0.95), nod: 0.5 }, { w: 'saul', x: 252, y: 232, f: -1, lean: (s) => lerp(-0.2, 0.36, ramp(s, 0.55, 0.95)), h1: (s) => [lerp(-16, 38, ramp(s, 0.55, 0.95)), lerp(-72, -76, ramp(s, 0.55, 0.95))], h2: [16, -52] }] }],
  ['大卫又躲开了', 'court', 5, { cx: 150, cy: 158, z: 1.5, night: 1, fly: 1, lying: 1, cast: [{ w: 'david', x: 150, y: 246, from: 116, t: 0.9, d: 0.3, lean: (s) => 0.7 * ramp(s, 0.4, 0.9), nod: 0.3, h1: [30, -50] }, { w: 'saul', x: 256, y: 232, f: -1, lean: (s) => lerp(-0.2, 0.36, ramp(s, 0.55, 0.95)), h1: (s) => [lerp(-16, 38, ramp(s, 0.55, 0.95)), lerp(-72, -76, ramp(s, 0.55, 0.95))], h2: [16, -52] }] }, {}],
  ['一点也没有受伤的年轻人', 'court', 6, { cx: 186, cy: 154, z: 1.2, fly: 0, down: 1, cast: [{ w: 'david', x: 150, y: 240 }, { w: 'saul', x: 252, y: 232, f: -1, lean: 0.3, nod: 0.1, h1: [14, -40] }] }],
  ['拿矛的人是他，害怕的人也是他', 'court', 7, { cx: 196, cy: 134, z: 0.96, night: 1, down: 1, lying: 0, bright: 128, gloom: 1, cast: [{ w: 'david', x: 128, y: 240, nod: -0.08 }, KING({ lean: -0.1, nod: -0.05, h1: [20, -62] })] }, {}],
  ['带一千个人，到外面去打仗', 'gate', 7, { cx: 176, cy: 132, z: 0.82, col: -1, cast: [{ w: 'david', x: 96, y: 238, from: 170, t: 6, f: -1, spear: 1, pace: 6 }, { w: 'soldier', x: 142, y: 238, from: 216, t: 6, f: -1, spear: 1, pace: 6 }, { w: 'soldier', x: 180, y: 238, from: 254, t: 6, f: -1, spear: 1, pace: 6 }] }],
  ['再出去，再回来', 'gate', 7, { cx: 132, cy: 164, z: 1.5, col: 1, kind: 'dusk', cast: [{ w: 'soldier', x: 60, y: 238, from: -60, t: 5, spear: 1 }, { w: 'soldier', x: 98, y: 238, from: -22, t: 5, spear: 1 }, { w: 'david', x: 150, y: 238, from: 30, t: 5, spear: 1 }] }, {}],
  ['一次比一次多', 'gate', 7, { cx: 206, cy: 146, z: 1.12, col: 1, kind: 'day', cast: [...crowd([232, 262, 292, 322, 350, 378], -1), ...crowd([62, 34, 6], 1), { w: 'david', x: 158, y: 240, from: 80, t: 4, spear: 1 }] }, {}],
  ['他的名字却天天传回来', 'court', 7, { cx: 192, cy: 142, z: 1.75, down: 0, lean: 1, cast: [{ w: 'saul', x: 226, y: 232, f: -1, h1: [24, -94], nod: 0.1 }] }],
  // 四 大女儿
  ['这一次他把矛靠在墙边', 'court', 6, { cx: 224, cy: 152, z: 1.3, lean: 1, cast: [{ w: 'david', x: 190, y: 238, from: 120, h1: [16, -48] }, KING({ h1: [32, -58] })] }],
  ['我的大女儿米拉', 'court', 7, { cx: 298, cy: 154, z: 1.6, lean: 1, cast: [{ w: 'david', x: 214, y: 238 }, { w: 'merab', x: 368, y: 216, f: -1, nod: 0.16, h1: [14, -50], h2: [12, -48] }, KING({ h1: [-26, -58] })] }],
  ['他留在心里', 'court', 6, { cx: 290, cy: 146, z: 2.7, gloom: 1, cast: [{ w: 'david', x: 200, y: 238 }, { w: 'merab', x: 368, y: 216, f: -1, nod: 0.16 }, KING({ h1: [14, -66], h2: [16, -36] })] }],
  ['我是谁？我的生命又算什么', 'court', 6, { cx: 200, cy: 168, z: 2, gloom: 0, cast: [{ w: 'david', x: 196, y: 238, lean: 0.34, nod: 0.25, h1: [16, -62], h2: [15, -58] }, { w: 'merab', x: 368, y: 216, f: -1 }, KING()] }],
  ['他父亲在伯利恒养羊', 'flock', 7, { cx: 214, cy: 156, z: 1.25, dad: 1 }],
  ['米拉却嫁给了别人', 'street', 7, { cx: 232, cy: 142, z: 1.05, cast: [{ w: 'girl4', x: 372, from: 262, t: 7, dance: 0, lamp: 1, h1: [20, -66] }, { w: 'merab', x: 316, from: 206, t: 7, nod: 0.12 }, { w: 'adriel', x: 272, from: 162, t: 7 }, { w: 'woman2', x: 224, from: 114, t: 7, lamp: 1, h1: [20, -66] }, { w: 'man', x: 182, from: 72, t: 7, lamp: 1, h1: [20, -66] }] }],
  ['大卫站在路边', 'street', 7, { cx: 122, cy: 158, z: 1.7, cast: [{ w: 'merab', x: 420, from: 300, t: 7 }, { w: 'adriel', x: 376, from: 256, t: 7 }, { w: 'man', x: 270, from: 176, t: 7, lamp: 1, h1: [20, -66] }, { w: 'david', x: 88, y: 242, nod: 0.12 }] }, {}],
  // 五 网
  ['她都站在窗边往下看', 'window', 7, { cx: 150, cy: 150, z: 1.2, near: 0.85, cast: [{ w: 'michal', x: 58, y: 236, h1: [24, -62], h2: [22, -60] }] }, { near: 0.1 }],
  ['那是扫罗的小女儿米甲', 'window', 6, { cx: 96, cy: 140, z: 2.3, near: 1, cast: [{ w: 'michal', x: 58, y: 236, h1: [13, -72], h2: [16, -66], nod: 0.06 }] }],
  ['扫罗听了，觉得正好', 'court', 6, { cx: 270, cy: 150, z: 2, cast: [{ w: 'servant', x: 256, y: 232, k: 0.98, lean: 0.12, h1: [22, -86] }, KING({ lean: 0.12, h1: [12, -62], h2: [16, -36] })] }],
  ['底下撒一把谷子', 'net', 8, { cx: 200, cy: 168, z: 1.2 }],
  ['他叫臣仆私下去劝大卫', 'yard', 7, { cx: 216, cy: 160, z: 1.4, cast: [{ w: 'servant', x: 178, y: 234, h1: [26, -76], lean: 0.14 }, { w: 'david', x: 236, y: 236, sit: 1, seat: 18, nod: 0.12, h1: [22, -36], h2: [16, -34] }, { w: 'man2', x: 300, y: 234, f: -1, h1: [26, -74], lean: 0.14 }] }],
  ['大卫摇摇头', 'yard', 7, { cx: 240, cy: 178, z: 2.2, cast: [{ w: 'servant', x: 178, y: 234, lean: 0.05 }, { w: 'david', x: 236, y: 236, sit: 1, seat: 18, nod: (s, now) => 0.05 + Math.sin(now * 2.4) * 0.09, h1: [31, -34], h2: [27, -30] }, { w: 'man2', x: 300, y: 234, f: -1 }] }],
  ['王不要什么聘礼', 'court', 8, { cx: 248, cy: 152, z: 1.45, cast: [{ w: 'servant', x: 172, y: 238, lean: 0.3, nod: 0.2 }, { w: 'man2', x: 212, y: 238, lean: 0.24, nod: 0.2 }, KING({ h2: [22, -52], h1: [30, -66], nod: -0.04 })], lean: 1 }],
  ['对一个大卫', 'front', 7, { cx: 226, cy: 136, z: 0.92, come: 1.2, cast: [{ w: 'david', x: 106, y: 240, sword: 1, h1: [22, -46] }] }],
  // 六 王的女婿
  ['他就带着自己的人出了城', 'gate', 7, { cx: 146, cy: 152, z: 1.25, kind: 'dawn', cast: [{ w: 'david', x: 74, y: 240, from: 150, t: 6, f: -1, spear: 1 }, { w: 'man2', x: 122, y: 238, from: 198, t: 6, f: -1, spear: 1 }, { w: 'soldier', x: 160, y: 238, from: 236, t: 6, f: -1, spear: 1 }, { w: 'soldier', x: 198, y: 238, from: 274, t: 6, f: -1, spear: 1 }] }],
  ['米甲站在窗边，看着那条路', 'window', 7, { cx: 204, cy: 146, z: 1, near: 0, cast: [{ w: 'michal', x: 58, y: 236, h1: [24, -62], h2: [22, -60] }, { w: 'saul', x: 350, y: 236, f: -1, spear: 1 }] }],
  ['远处扬起了尘土', 'window', 6, { cx: 128, cy: 128, z: 2.7, near: 0.5, cast: [{ w: 'michal', x: 58, y: 236, h1: [24, -62], h2: [22, -60] }, { w: 'saul', x: 350, y: 236, f: -1, spear: 1 }] }, { near: 0.12 }],
  ['走在最前面的是大卫', 'court', 7, { cx: 218, cy: 152, z: 1.25, sacks: 1, lean: 0, cast: [{ w: 'soldier', x: 74, y: 238 }, { w: 'david', x: 142, y: 240, from: 104, h1: [28, -56] }, KING({ spear: 1, lean: -0.08 })] }],
  ['只好把米甲给他作妻子', 'court', 6, { cx: 226, cy: 154, z: 1.55, sacks: 0, cast: [{ w: 'david', x: 162, y: 240, h1: [28, -56] }, { w: 'michal', x: 214, y: 238, from: 244, f: -1, h1: [22, -56], nod: 0.1 }, KING({ h1: [30, -58], nod: 0.14 })] }],
  ['米甲站在大卫身边', 'court', 7, { cx: 158, cy: 154, z: 1.75, night: 1, lights: 1, cast: [{ w: 'jonathan', x: 76, y: 236, h1: [20, -66] }, { w: 'david', x: 136, y: 240 }, { w: 'michal', x: 178, y: 240, f: -1, nod: -0.06, h1: [22, -56] }, { w: 'girl3', x: 224, y: 234, f: -1, dance: 1 }, KING()] }, {}],
  ['现在女儿也站到他那边去了', 'court', 8, { cx: 232, cy: 142, z: 1.08, gloom: 1, cast: [{ w: 'jonathan', x: 76, y: 236 }, { w: 'david', x: 122, y: 240 }, { w: 'michal', x: 166, y: 240, f: -1, h1: [22, -56] }, { w: 'girl3', x: 214, y: 234, f: -1, dance: 1 }, KING({ spear: 1, nod: 0.1 })] }],
  ['扫罗就更怕大卫', 'court', 6, { cx: 296, cy: 158, z: 2.3, cast: [{ w: 'jonathan', x: 76, y: 236 }, { w: 'david', x: 122, y: 240 }, { w: 'michal', x: 166, y: 240, f: -1 }, KING({ spear: 1, nod: 0.14, lean: 0.08 })] }],
  ['大卫一次又一次比别人办得精明', 'front', 8, { cx: 206, cy: 146, z: 1.12, kind: 'day', flee: 1, cast: [{ w: 'soldier', x: 40, y: 238, from: -40, t: 5, spear: 1 }, { w: 'soldier', x: 86, y: 236, from: 6, t: 5, spear: 1 }, { w: 'david', x: 142, y: 242, from: 60, t: 5, sword: 1, h1: [26, -84], srot: 0.2 }] }],
  ['扫罗把矛横在膝上', 'court', 8, { cx: 300, cy: 162, z: 1.95, night: 1, gloom: 1, lap: 1, cast: [KING({ h1: [30, -38], h2: [10, -38], nod: 0.22 })] }, { z: 1.1, cx: 210 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)); S.skin = (w) => (MORE[w] ?? FOLK[w]).skin;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, cam, flat, sky, house, sheep, oil } = S, X = props(S, g), { spear, act, dim, blocks, sword } = X;
  const all = {
    court: (a) => { X.court(a); const o = a.B.p, v = cam(a.p, a.now); lens(v, 1, () => {
      if (o.cock) spear(262, 161, 1, -Math.PI / 2 + 0.06); if (o.lap) { spear(296, 178, 1.05, -Math.PI / 2 + 0.05); for (const x of [280, 300]) oval(x, 178, 4, 4, S.skin('saul')); }
      if (o.notes) for (let n = 0; n < 9; n++) { const u = (((a.now * 0.22 + n / 9) % 1) + 1) % 1; oval(150 + u * 90 + Math.sin(u * 8 + n) * 7, 190 - u * 46 + Math.cos(u * 6 + n) * 8, 2.2, 2.2, `rgba(255,232,170,${0.85 * Math.sin(Math.PI * u)})`); } }); },
    tent: X.tent, valley: X.valley, front: X.front, yard: X.yard,
    /** 伯利恒的山坡。crook 牧杖靠在石头上，没有人；dad 他父亲在放 */
    flock({ now, p, B }) {
      const v = cam(p, now), o = B.p; sky(o.dad ? 'day' : 'dusk', v, now, { sun: [292, 104, 16], hills: ['#8a7a86', '#76806a'], y: 180 });
      lens(v, 0.8, () => { for (const [x, k] of [[60, 0.5], [92, 0.6], [128, 0.5]]) house(x, 186, k, o.dad ? 0 : 1); });
      lens(v, 1, () => { flat(200, '#7f9258'); oval(260, 232, 420, 40, '#8da064'); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1000, y = 212 + RN[n + 40] * 60; limb([[x, y], [x + 2, y - 6]], '#a5b578', 1.8); }
        S.bush(330, 214, 0.9); for (const [x, y, f, q] of [[92, 222, 1, 1], [140, 236, -1, 0], [300, 230, -1, 1], [262, 214, 1, 0], [340, 244, 1, 1], [40, 240, 1, 0]]) sheep(x, y, 0.95, now, '#f2ead9', f, q);
        S.rock(206, 236, 1.2); if (o.crook) { put(214, 238, 1, () => S.staff(0, 0, 74, 1), 0.2); poly([[192, 218], [206, 208], [220, 214], [222, 226], [198, 228]], '#c9a46a'); limb([[194, 226], [221, 225]], '#a5834e', 2.4); } if (o.dad) { person('elder', 232, 238, { face: -1, h1: [18, -56], breath: Math.sin(now) * 0.5 }); S.staff(214, 238, 84, 1); person('child', 176, 240, { k: 0.8, step: null, h1: [18, -50] }); }
      });
    },
    /** 近景：四只手，一把剑、一张弓、一条腰带 */
    gear({ s, now, p }) {
      const v = cam(p, now); wash(['#3f2422', '#5f352c', '#7a4634']);
      const hand = (x, y, f, sleeve, skin, dark) => put(x, y, 1, () => { limb([[-210, 46], [-60, 14]], sleeve, 56); limb([[-64, 15], [-10, 2]], skin, 25); limb([[-62, 14], [-54, 13]], GOLDEN, 29); oval(6, 2, 25, 15, skin, -0.1); for (let n = 0; n < 4; n++) limb([[20, -7 + n * 6], [48, -9 + n * 6.6]], skin, 8); limb([[24, -4 + 0], [50, -5]], dark, 1.2); limb([[24, 2], [50, 2]], dark, 1.2); limb([[24, 8], [50, 8.6]], dark, 1.2); limb([[4, -8], [24, -22]], skin, 9); }, 0, f);
      lens(v, 1, () => {
        glow(200, 130, 260, 0.4, '255,200,130'); for (let n = 0; n < 5; n++) limb([[330 + n * 34, -300], [316 + n * 38, 600]], n % 2 ? ROBE2 : ROBE, 36);
        const n = [0, 2.1, 4.2], pass = (i) => ramp(s, n[i], n[i] + 1.7), rest = (i, fx) => lerp(112, 268, pass(i)) + fx;
        hand(286, 196, -1, ROBE, S.skin('davidboy'), '#9c6440'); hand(118 + 40 * Math.sin(Math.PI * cl(pass(0))) , 176, 1, '#e6d8b8', S.skin('jonathan'), '#9c6440');
        const lift = (i) => -22 * Math.sin(Math.PI * pass(i));
        if (s < n[1] || pass(0) >= 1) sword(rest(0, 34), 178 + lift(0), 2.2, -1.42);
        if (s > n[1]) put(rest(1, -10), 164 + lift(1), 1, () => S.bow(0, 0, 176, -0.12));
        if (s > n[2]) put(rest(2, -8), 160 + lift(2), 1, () => { g.beginPath(); g.moveTo(-54, 10); g.bezierCurveTo(-30, -14, 10, 18, 44, -6); g.strokeStyle = WINE; g.lineWidth = 13; g.stroke(); limb([[44, -6], [58, 34]], WINE, 11); box(-64, 0, 18, 20, GOLDEN, 4); for (let k = 0; k < 4; k++) oval(-28 + k * 18, 2 + Math.sin(k * 1.6) * 4, 2.6, 2.6, GOLDEN); });
        for (let k = 0; k < 3; k++) limb([[268 - 14 * k, 186 + k * 2], [256 - 14 * k, 178]], S.skin('davidboy'), 7);
      });
    },
    /** 回城的路：两边是人，城在后面。roll 走着，路往后退；back 有后排的人 */
    road({ s, now, p, B }) {
      const v = cam(p, now), o = B.p, off = o.roll ? now * 24 : 0, wrap = (x, w) => (((x - off) % w) + w) % w; sky(o.kind ?? 'day', v, now, { sun: o.kind ? [80, 120, 18] : [320, 34, 15], hills: o.kind ? ['#6d4a6c', '#573c5c'] : ['#9db59a', '#8aa57e'], y: 176 });
      lens(v, 0.6, () => { for (let n = 0; n < 9; n++) house(((n * 74 + 40 - off * 0.3) % 666 + 666) % 666 - 130, 196 - (n % 3) * 7, 0.62 + (n % 3) * 0.1, o.kind ? 1 : 0, n % 2 ? '#d8bd92' : '#cbb088', '#b0936a'); });
      lens(v, 1, () => { flat(194, o.kind ? '#7a6250' : '#a9a56a'); poly([[-1600, 212], [1900, 212], [1900, 262], [-1600, 262]], o.kind ? '#a07a5e' : '#d9bf8c'); for (let n = 0; n < 30; n++) oval(wrap(n * 41, 1230) - 400, 220 + RN[n] * 36, 4, 1.8, 'rgba(120,90,60,.35)');
        if (o.back) for (let n = 0; n < 34; n++) { const x = wrap(n * 31 + RN[n] * 12, 1054) - 330, y = 208 - (n % 2) * 6 - Math.abs(Math.sin(now * 5 + n)) * 2, c = ['#a86a7a', '#d99a3c', '#5a8a94', '#7a5f9a', '#c9b48a'][n % 5]; box(x - 6, y - 32, 12, 32, c, 5); oval(x, y - 38, 6, 7, ['#dcb0ba', '#f3d79a', '#b4d0d4', '#cdbce0', '#3a2a22'][n % 5]); oval(x + (n % 2 ? 1.6 : -1.6), y - 37, 4.2, 5, '#a26a44'); if (n % 3 === 0) { limb([[x + 5, y - 26], [x + 9, y - 46]], '#a26a44', 3); oval(x + 9, y - 49, 5, 5, '#f3e3c0'); } }
        act(o.cast, s, now); });
    },
    /** 城门。col 一长串兵往外走 -1 / 回来 1 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; sky(o.kind ?? 'day', v, now, { sun: [70, 92, 16], hills: ['#93a58f', '#7f966f'], y: 180 });
      lens(v, 1, () => { flat(206, '#b59f6c'); poly([[-1600, 222], [300, 222], [300, 262], [-1600, 262]], '#d9bf8c');
        box(236, 84, 1700, 150, '#cdb084'); blocks(240, 1200, 92, 226, 'rgba(120,86,56,.24)', 90, 10); for (let n = 0; n < 40; n++) box(236 + n * 34, 70, 20, 16, '#cdb084'); box(236, 82, 1700, 6, '#b2946a');
        box(258, 112, 84, 122, '#4a352c'); poly([[258, 234], [258, 130], [276, 138], [276, 234]], '#7a5638'); poly([[342, 234], [342, 130], [324, 138], [324, 234]], '#7a5638'); box(222, 58, 40, 176, '#c0a276'); box(338, 58, 40, 176, '#c0a276'); for (const x of [222, 338]) { box(x - 5, 50, 50, 12, '#a98a5e'); for (let n = 0; n < 3; n++) box(x - 5 + n * 19, 38, 12, 14, '#a98a5e'); blocks(x, x + 12, 70, 220, 'rgba(100,70,46,.22)', 8, x); } box(256, 100, 88, 14, '#8a6442', 2);
        if (o.kind === 'dusk') dim(0.2, '60,20,50');
        if (o.col) for (let n = 0; n < 30; n++) { const w = ((n * 15 + now * 14) % 450 + 450) % 450, x = o.col < 0 ? 262 - w : -188 + w, y = 219 + (n % 2) * 4 - Math.abs(Math.sin(now * 6 + n)) * 1.6; if (x < 258) soldier(x, y, 1.5, n % 3 ? '#8c3a34' : '#3f6f9f', '#a26a44'); }
        act(o.cast, s, now); if (o.col) S.dust(244, now, 0.12); });
    },
    /** 傍晚的街，迎亲的队伍 */
    street({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; sky('dusk', v, now, { hills: ['#5f3f66', '#4a3258'], y: 170 });
      lens(v, 1, () => { for (let n = -5; n < 10; n++) house(n * 108 + 20, 214, 1.35 + (n & 1) * 0.16, n % 3 ? 1 : 0, '#a9826a', '#8a6656'); flat(212, '#7d5c52'); limb([[-600, 96], [-100, 108], [160, 96], [420, 110], [900, 96]], '#3a2a34', 1.6); for (let n = 0; n < 9; n++) { const x = -20 + n * 54; oil(x, 122 + Math.sin(n * 2.1) * 4, 0.62, now); } act(o.cast, s, now); });
    },
    /** 扫罗家楼上，两扇窗望着同一条路。near 队伍走到多近 */
    window({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; sky('day', v, now, { hills: ['#9db59a', '#8aa57e'], y: 128 });
      lens(v, 1, () => { flat(124, '#a9ad72'); for (let n = 0; n < 24; n++) S.oval(-100 + RN[n] * 600, 134 + RN[n + 30] * 44, 5, 3, '#8a9660'); poly([[186, 124], [194, 124], [150, 146], [168, 190], [70, 190], [118, 144]], '#dcc391'); poly([[226, 124], [220, 124], [270, 146], [240, 190], [350, 190], [292, 144]], '#dcc391');
        const n = p.near; if (n > 0.02) { const x = lerp(172, 130, n), y = lerp(130, 164, n), k = lerp(0.5, 1.7, n); for (let i = 0; i < 9; i++) oval(x + 8 + RN[i] * 40 * k, y - 3 - RN[i + 9] * 22 * k + Math.sin(now * 1.4 + i) * 2, 15 * k, 8 * k, 'rgba(236,212,168,.4)'); for (let i = 11; i >= 0; i--) soldier(x + i * 4.4 * k, y - i * 1.6 * k - Math.abs(Math.sin(now * 6 + i)), k * 0.85, i ? '#8c3a34' : '#3f6f9f', '#b07850'); }
        g.beginPath(); g.rect(-1600, -900, 3600, 1132); for (const x of [84, 234]) g.roundRect(x, 84, 92, 84, 6); g.fillStyle = '#b3906f'; g.fill('evenodd'); blocks(-500, 80, 0, 226, 'rgba(110,74,50,.2)', 26); blocks(330, 900, 0, 226, 'rgba(110,74,50,.2)', 26, 60); blocks(80, 310, 182, 226, 'rgba(110,74,50,.2)', 9, 20);
        for (const x of [84, 234]) { g.beginPath(); g.roundRect(x, 84, 92, 84, 6); g.strokeStyle = '#6b4a38'; g.lineWidth = 7; g.stroke(); box(x - 9, 165, 110, 9, '#80593f', 2); } box(-1600, 26, 3600, 14, '#6b4a38'); for (let k = -5; k < 9; k++) box(k * 150 + 194, -400, 18, 430, '#6b4a38'); poly([[-30, 40], [22, 40], [14, 200], [-26, 206]], '#a03f5f'); limb([[-26, 204], [14, 198]], GOLDEN, 3); poly([[384, 40], [440, 40], [436, 206], [392, 200]], '#6a2740'); limb([[392, 198], [436, 204]], GOLDEN, 3);
        box(-1600, 232, 3600, 700, '#7a5a45'); box(-1600, 232, 3600, 3, '#5f4334'); for (const x of [84, 234]) poly([[x + 6, 234], [x + 86, 234], [x + 60, 270], [x - 40, 270]], 'rgba(255,226,160,.2)');
        act(o.cast, s, now); });
    },
    /** 捕鸟的网：谷子撒在底下，一只鸟自己走进去，绳子那一头有一只手 */
    net({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 104, 15], hills: ['#8f8a86', '#7a8468'], y: 186 });
      lens(v, 1, () => { flat(206, '#76884f'); oval(200, 240, 300, 34, '#a3985e'); for (let n = 0; n < 46; n++) { const x = -160 + RN[n] * 720, y = 214 + RN[n + 46] * 12; limb([[x, y], [x + 3, y - 12 - RN[n] * 9]], '#93a35f', 2); }
        const mesh = (x) => 236 - 92 * Math.sqrt(Math.max(0, 1 - ((x - 236) / 66) ** 2)); for (let n = -5; n <= 5; n++) { const x = 236 + n * 11.6; limb([[x, mesh(x)], [x + 34, 238]], '#e9dcc0', 1.1); limb([[x, mesh(x)], [x - 6 + 34 * (n > 0 ? 0.6 : 1), 238]], '#d8c8a4', 0.9); } for (let n = 1; n < 5; n++) { g.beginPath(); for (let k = 0; k <= 12; k++) { const x = 170 + k * 11, y = mesh(x), u = n / 5; g.lineTo(lerp(x, x + 34, u), lerp(y, 238, u)); } g.strokeStyle = '#e9dcc0'; g.lineWidth = 1; g.stroke(); }
        g.beginPath(); for (let k = 0; k <= 24; k++) g.lineTo(170 + k * 5.5, mesh(170 + k * 5.5)); g.strokeStyle = '#7a5230'; g.lineWidth = 4.4; g.stroke();
        limb([[236, 144], [300, 176], [384, 196]], '#8a5a34', 2); put(390, 200, 1, () => { limb([[70, 26], [22, 6]], WINE, 26); limb([[20, 5], [6, 0]], S.skin('saul'), 12); oval(0, -1, 9, 8, S.skin('saul')); limb([[14, 2], [17, 10]], GOLDEN, 4); });
        for (let n = 0; n < 26; n++) oval(96 + n * 6 + RN[n] * 6, 242 + RN[n + 30] * 10, 2.3, 1.6, '#f0d27c');
        const u = cl(s / 6), x = lerp(52, 214, u), hop = u < 1 ? Math.abs(Math.sin(s * 4.2)) * 7 : 0, peck = Math.max(0, Math.sin(s * 2.1)) * (u < 1 ? 0.35 : 0.7); put(x, 246 - hop, 1.25, () => { limb([[-2, 0], [-2, -8]], '#c9783a', 1.8); limb([[4, 0], [3, -8]], '#c9783a', 1.8); poly([[-12, -14], [-30, -20], [-28, -12], [-10, -8]], '#2f557c'); oval(0, -14, 14, 8.5, '#3f6f9f', -0.12); oval(3, -10, 9, 5, '#e8d9bd', -0.1); poly([[-10, -18], [4, -19], [-12, -9]], '#2f557c'); put(12, -20, 1, () => { oval(0, 0, 6.6, 6.2, '#3f6f9f'); poly([[5, -2], [13, 1], [5, 3]], '#e0a03a'); oval(2.4, -1.4, 1.1, 1.1, '#1a1a2a'); }, peck); }); });
    },
  };
  return paint(all);
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
