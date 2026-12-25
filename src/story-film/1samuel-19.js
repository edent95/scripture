// 《撒母耳记上》第 19 章，「讲成故事」的写法：扫罗把要杀大卫说出了口；儿子用话拦，女儿用绳子和神像拦，三批使者有去无回，他自己去，袍子落在地上。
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

const LIN = { top: '#e6d8b8', cloth: '#e6d8b8', shade: '#c4b48f', sash: '#c4b48f', edge: '#e6d8b8' };
const MORE = {
  boyrobe: robed(FOLK.davidboy), saulinner: { ...FOLK.saul, ...LIN, crown: 0 }, seer1: { ...FOLK.man, top: '#d9cfb4', cloth: '#d9cfb4', shade: '#b8ac8c', sash: '#6f8fb0' }, seer2: { ...FOLK.man2, top: '#b9c4a4', cloth: '#b9c4a4', shade: '#95a180', sash: '#7a5a3a', wrap: '#ece4cc', band: '#7a5a3a' }, seer3: { ...FOLK.elder, top: '#c4a98a', cloth: '#c4a98a', shade: '#a18869' },
};
const BASE = Object.fromEntries(['court', 'tent', 'yard', 'field', 'valley', 'front', 'room', 'wall', 'street', 'path', 'naioth'].map((k) => [k, { cx: 200, cy: 140, z: 0.9 }]));
BASE.wall = { ...BASE.wall, drop: 0, slack: 0, run: 0 };
BASE.room = { ...BASE.room, open: 0 };

const LYRE = { w: 'david', x: 126, y: 236, sit: 1, seat: 16, stool: 1, lyre: 1, nod: 0.12 };
const HIDE = { w: 'david', x: 76, y: 238, sit: 1, seat: 12, lean: 0.42, nod: -0.1, h1: [34, -36], h2: [30, -30] };
const UP = (d = 0) => (s, now) => [17 + Math.sin(now * 1.1 + d) * 2, -100 + Math.sin(now * 1.4 + d) * 3];
const SEERS = [{ w: 'seer1', x: 236, y: 226, h1: UP(), h2: [8, -92] }, { w: 'seer2', x: 268, y: 232, f: -1, h1: UP(1), h2: [8, -92] }, { w: 'seer3', x: 300, y: 224, f: -1, nod: -0.12 }, { w: 'seer1', x: 330, y: 232, f: -1, h1: UP(2) }, { w: 'seer2', x: 358, y: 224, f: -1, nod: 0.2 }];
const SAMUEL = { w: 'samuel', x: 200, y: 236, f: -1, shaft: 1, h1: [17, -58] };
const three = (xs, o = {}) => xs.map((x, i) => ({ w: ['soldier', 'servant', 'soldier'][i % 3], x, y: 238, ...o }));

export const BEATS = story(BASE, [
  // 一 躲起来
  ['扫罗把话说出来了', 'court', 7, { cx: 212, cy: 148, z: 1.12, cast: [{ w: 'servant', x: 78, y: 234 }, { w: 'man2', x: 110, y: 236 }, { w: 'soldier', x: 142, y: 234 }, { w: 'jonathan', x: 202, y: 240 }, KING({ spear: 1, lean: 0.18, h2: [32, -58] })] }],
  ['约拿单看着父亲手里的矛', 'court', 6, { cx: 246, cy: 152, z: 2.05, cast: [{ w: 'servant', x: 78, y: 234 }, { w: 'man2', x: 110, y: 236 }, { w: 'soldier', x: 142, y: 234 }, { w: 'jonathan', x: 214, y: 236, nod: 0.05 }, KING({ spear: 1, lean: 0.1 })] }],
  ['现在请你明天早上小心', 'yard', 7, { cx: 150, cy: 156, z: 1.35, night: 1, cast: [{ w: 'david', x: 126, y: 238 }, { w: 'jonathan', x: 176, y: 238, from: 290, f: -1, h1: [26, -72] }] }],
  ['站在我父亲旁边', 'yard', 6, { cx: 158, cy: 150, z: 1.8, cast: [{ w: 'david', x: 126, y: 238, nod: 0.05 }, { w: 'jonathan', x: 172, y: 238, f: -1, h1: [36, -78] }] }],
  // 二 田野里
  ['大卫躲在大石头后面', 'field', 7, { cx: 130, cy: 164, z: 1.35, mist: 1, cast: [HIDE] }],
  ['两个人走过来了', 'field', 7, { cx: 210, cy: 146, z: 1, cast: [HIDE, { w: 'saul', x: 268, y: 232, from: 400, t: 5, f: -1, spear: 1 }, { w: 'jonathan', x: 312, y: 234, from: 444, t: 5, f: -1 }] }],
  ['王不要得罪他的仆人大卫', 'field', 7, { cx: 286, cy: 150, z: 1.75, cast: [HIDE, { w: 'saul', x: 268, y: 232, f: -1, spear: 1 }, { w: 'jonathan', x: 316, y: 234, f: -1, h1: [26, -70] }] }],
  ['扫罗没有停，继续往前走', 'field', 6, { cx: 212, cy: 150, z: 1.2, cast: [HIDE, { w: 'saul', x: 206, y: 232, from: 268, t: 4, f: -1, spear: 1 }, { w: 'jonathan', x: 250, y: 234, from: 316, t: 4, d: 0.6, f: -1 }] }],
  ['一个少年提着投石的绳子', 'valley', 8, { cx: 218, cy: 150, z: 1.05, giant: 1, sling: 1, cast: [{ w: 'davidboy', x: 168, y: 236, from: 40, t: 3.2, h1: [16, -92], pace: 10 }] }],
  ['你看见了，也欢喜', 'valley', 6, { cx: 186, cy: 156, z: 1.4, giant: 0, after: 1, sling: 0, cast: [{ w: 'davidboy', x: 212, y: 220, k: 0.55, f: -1, h1: [14, -108] }, { w: 'soldier', x: 74, y: 242, h1: [16, -110] }, { w: 'saul', x: 128, y: 246, k: 1.06, h1: (s, now) => [16, -110 + Math.sin(now * 5) * 3], nod: -0.1 }] }, {}],
  ['扫罗站住了', 'field', 6, { cx: 204, cy: 142, z: 2.2, mist: 0.8, cast: [HIDE, { w: 'saul', x: 206, y: 232, f: -1, spear: 1, nod: 0.12 }, { w: 'jonathan', x: 252, y: 234, f: -1 }] }],
  ['现在你为什么要流无辜人的血', 'field', 7, { cx: 196, cy: 152, z: 1.7, cast: [HIDE, { w: 'saul', x: 214, y: 232, spear: 1, h2: [8, -40] }, { w: 'jonathan', x: 262, y: 234, f: -1, h1: [30, -70], h2: [26, -58] }] }],
  ['雾散了一点', 'field', 6, { cx: 178, cy: 132, z: 0.86, mist: 0.4, cast: [HIDE, { w: 'saul', x: 214, y: 232, spear: 1, nod: 0.16 }, { w: 'jonathan', x: 262, y: 234, f: -1 }] }],
  ['我指着活着的耶和华起誓', 'field', 7, { cx: 232, cy: 148, z: 1.85, mist: 0.3, cast: [HIDE, { w: 'saul', x: 214, y: 232, h1: [14, -112], nod: -0.1 }, { w: 'jonathan', x: 262, y: 234, f: -1 }], stuck: 188 }],
  ['约拿单跑到石头那边', 'field', 6, { cx: 128, cy: 156, z: 1.6, mist: 0.15, stuck: 0, cast: [{ w: 'david', x: 84, y: 238, h1: [28, -60] }, { w: 'jonathan', x: 146, y: 238, from: 250, t: 1.8, pace: 11, f: -1, h1: [32, -62] }] }],
  ['大卫又站在扫罗面前', 'court', 7, { cx: 214, cy: 152, z: 1.3, lean: 1, cast: [{ w: 'jonathan', x: 134, y: 238, h1: [30, -72] }, { w: 'david', x: 180, y: 240, nod: 0.1 }, KING({ h1: [30, -54] })] }],
  // 三 墙上的矛
  ['后来又打仗了', 'front', 8, { cx: 212, cy: 146, z: 1.15, flee: 1, cast: [{ w: 'soldier', x: 44, y: 238, from: -50, t: 5, spear: 1 }, { w: 'soldier', x: 88, y: 236, from: -6, t: 5, spear: 1 }, { w: 'david', x: 146, y: 242, from: 50, t: 5, sword: 1, h1: [26, -84], srot: 0.2 }] }],
  ['恶灵又临到扫罗身上', 'court', 7, { cx: 286, cy: 156, z: 1.75, night: 1, mad: 1, gloom: 1, cast: [LYRE, KING({ spear: 1, lean: 0.34, nod: 0.2 })] }, {}],
  ['弹琴的人，也还是那一个', 'court', 7, { cx: 204, cy: 150, z: 1.1, night: 1, mad: 1, gloom: 1, cast: [LYRE, KING({ spear: 1, lean: 0.3, nod: 0.05 })] }],
  ['大卫的手指还在弦上', 'court', 4, { cx: 146, cy: 196, z: 3.1, night: 1, mad: 0, gloom: 0, cast: [LYRE, KING()] }],
  ['矛扎进了墙里', 'court', 6, { cx: 130, cy: 158, z: 1.5, night: 1, fly: 1, hit: 1, lying: 1, cast: [{ w: 'david', x: 168, y: 244, from: 128, t: 0.9, d: 0.35, lean: (s) => 0.45 * (1 - ramp(s, 1.6, 3)), h1: [22, -56] }, { w: 'saul', x: 268, y: 232, f: -1, lean: (s) => lerp(-0.2, 0.36, ramp(s, 0.55, 0.95)), h1: (s) => [lerp(-16, 38, ramp(s, 0.55, 0.95)), lerp(-72, -76, ramp(s, 0.55, 0.95))], h2: [16, -52] }] }, {}],
  ['大卫看着那根矛', 'court', 6, { cx: 108, cy: 166, z: 2.1, night: 1, fly: 0, hit: 0, stuck: 1, lying: 1, cast: [{ w: 'david', x: 168, y: 244, f: -1, nod: 0.05 }, { w: 'saul', x: 268, y: 232, f: -1, lean: 0.2 }] }],
  ['他跑进了夜里', 'street', 6, { cx: 210, cy: 148, z: 1.1, cast: [{ w: 'david', x: 330, y: 240, from: 90, t: 6.5, pace: 11, lean: 0.24, h1: [20, -58] }] }],
  // 四 窗户
  ['从门缝往外看', 'room', 7, { cx: 134, cy: 156, z: 1.45, night: 1, cast: [{ w: 'michal', x: 104, y: 236, f: -1, lean: 0.16, h1: [22, -72] }, { w: 'david', x: 198, y: 238, f: -1, h1: [18, -46] }] }],
  ['他们在等天亮', 'street', 7, { cx: 188, cy: 142, z: 1.15, home: 1, cast: [{ w: 'soldier', x: 96, y: 240, spear: 1 }, { w: 'servant', x: 134, y: 244, lamp: 1, h1: [20, -62] }, { w: 'soldier', x: 272, y: 242, f: -1, spear: 1 }] }],
  ['你今夜要是不逃命', 'room', 6, { cx: 204, cy: 146, z: 1.95, night: 1, cast: [{ w: 'michal', x: 180, y: 236, h1: [30, -72], h2: [26, -62] }, { w: 'david', x: 226, y: 238, f: -1, nod: 0.1 }] }],
  ['她推开后面的窗', 'room', 6, { cx: 278, cy: 146, z: 1.7, night: 1, open: 1, cast: [{ w: 'david', x: 244, y: 238 }, { w: 'michal', x: 292, y: 236, h1: [28, -82], h2: [24, -72] }] }, { open: 0 }],
  ['大卫的脚离开了窗台', 'wall', 7, { cx: 214, cy: 176, z: 1.1, drop: 0.5 }, { drop: 0 }],
  ['手里的绳子忽然轻了', 'wall', 6, { cx: 200, cy: 74, z: 2.6, drop: 1, slack: 1 }],
  ['底下已经没有人', 'wall', 7, { cx: 258, cy: 206, z: 0.85, drop: 1, slack: 1, run: 1 }],
  ['她把家神像搬到床上', 'room', 7, { cx: 212, cy: 160, z: 1.5, night: 1, open: 1, bed: 0, cast: [{ w: 'michal', x: 262, y: 238, from: 320, f: -1, t: 3.4, lean: 0.1, h1: [22, -62], h2: [20, -44], idol: 1 }] }],
  ['像有个人蒙着头在睡', 'room', 7, { cx: 196, cy: 186, z: 2.1, bed: 2, cast: [{ w: 'michal', x: 262, y: 236, f: -1, lean: 0.42, nod: 0.1, h1: [34, -40], h2: [28, -36] }] }],
  ['米甲挡在门口', 'room', 7, { cx: 112, cy: 150, z: 1.5, night: 0, open: 1, bed: 2, door: 1, cast: [{ w: 'soldier', x: 48, y: 232, spear: 1 }, { w: 'michal', x: 104, y: 238, f: -1, h1: [24, -74], h2: [10, -44] }] }],
  ['连床把他抬到我这里来', 'court', 6, { cx: 252, cy: 152, z: 1.55, night: 0, cast: [{ w: 'soldier', x: 176, y: 238, lean: 0.24, nod: 0.1 }, { w: 'servant', x: 214, y: 238, lean: 0.24, nod: 0.1 }, KING({ h1: [34, -66], lean: 0.24 })] }],
  ['掀开了衣服', 'room', 6, { cx: 172, cy: 162, z: 1.5, night: 0, open: 1, door: 1, bed: 3, cast: [{ w: 'servant', x: 90, y: 236 }, { w: 'soldier', x: 126, y: 238, lean: 0.2, h1: [30, -62], h2: [26, -58] }, { w: 'michal', x: 288, y: 236, f: -1, nod: 0.14 }] }],
  ['床上只有一尊神像', 'room', 6, { cx: 196, cy: 206, z: 3, bed: 3 }],
  ['你为什么这样骗我', 'court', 7, { cx: 246, cy: 152, z: 1.5, cast: [{ w: 'soldier', x: 120, y: 236 }, { w: 'michal', x: 206, y: 240, nod: 0.12 }, KING({ lean: 0.3, h1: [36, -64] })] }],
  ['逃命的话，明明是她先说的', 'court', 7, { cx: 212, cy: 148, z: 2.4, cast: [{ w: 'soldier', x: 120, y: 236 }, { w: 'michal', x: 206, y: 240, nod: 0.26, h1: [15, -56], h2: [12, -50] }, KING({ lean: 0.1 })] }],
  ['先是儿子，再是女儿', 'court', 7, { cx: 204, cy: 142, z: 1.02, gloom: 1, cast: [{ w: 'jonathan', x: 112, y: 240 }, { w: 'michal', x: 152, y: 240 }, KING({ spear: 1, nod: 0.16 })] }],
  // 五 去了三批人
  ['大卫逃到了拉玛', 'path', 7, { cx: 206, cy: 142, z: 1.02, town: 1, cast: [{ w: 'david', x: 186, y: 238, from: 60, t: 5, lean: 0.12 }] }],
  ['当年往大卫头上倒油的就是他', 'naioth', 7, { cx: 188, cy: 156, z: 1.65, home: 1, cast: [{ w: 'samuel', x: 224, y: 236, f: -1, shaft: 1, h1: [17, -58] }, { w: 'david', x: 156, y: 238, from: 120, lean: 0.12 }] }],
  ['从头到尾说了一遍', 'naioth', 7, { cx: 188, cy: 178, z: 1.9, home: 1, cast: [{ w: 'samuel', x: 226, y: 240, f: -1, sit: 1, seat: 18, stool: 1, nod: 0.14 }, { w: 'david', x: 150, y: 240, sit: 1, seat: 14, stool: 1, h1: (s, now) => [28, -44 + Math.sin(now * 2) * 4], h2: [22, -26] }] }],
  ['那里有一群先知', 'naioth', 7, { cx: 224, cy: 146, z: 1.02, cast: [...SEERS, { w: 'samuel', x: 176, y: 238, from: 110, t: 4 }, { w: 'david', x: 136, y: 240, from: 70, t: 4 }] }, {}],
  ['第一批使者拿着兵器上了路', 'path', 6, { cx: 188, cy: 156, z: 1.45, roll: 1, cast: three([120, 168, 216], { go: 1, spear: 1 }) }],
  ['看见一群先知正在说先知的话', 'naioth', 8, { cx: 206, cy: 138, z: 0.95, light: 0.6, cast: [...SEERS, SAMUEL, ...three([32, 68, 104], { from: -20, t: 4, spear: 1 })] }, {}],
  ['来捉人的人站在那里', 'naioth', 7, { cx: 92, cy: 146, z: 1.6, light: 1, lx: 80, arms: 1, cast: [...SEERS, SAMUEL, ...three([36, 76, 116]).map((q, i) => ({ ...q, h1: UP(i), h2: [8, -90], nod: -0.1 }))] }],
  ['扫罗又派一批人去', 'path', 6, { cx: 214, cy: 142, z: 1, roll: 1, kind: 'dusk', cast: three([90, 130, 170, 210, 250], { go: 1, spear: 1 }) }],
  ['第三批，还是一样', 'naioth', 7, { cx: 178, cy: 122, z: 0.74, light: 1, lx: 90, arms: 3, kind: 'dusk', cast: [...SEERS, SAMUEL, ...three([-36, 0, 36, 72, 106, 140]).map((q, i) => ({ ...q, y: 232 + (i % 2) * 8, h1: i % 3 === 2 ? null : UP(i), nod: -0.1 }))] }],
  // 六 他自己去
  ['拿了矛，自己去', 'court', 6, { cx: 224, cy: 146, z: 1.55, cast: [{ w: 'servant', x: 124, y: 236, nod: 0.1 }, { w: 'saul', x: 192, y: 238, from: 262, t: 4, f: -1, spear: 1 }] }],
  ['走到西沽的大井', 'path', 7, { cx: 212, cy: 150, z: 1.3, well: 1, cast: [{ w: 'woman', x: 292, y: 236, f: -1, h1: [18, -50] }, { w: 'saul', x: 176, y: 240, from: 110, spear: 1 }] }],
  ['那个人给他指了路', 'path', 6, { cx: 268, cy: 146, z: 1.75, well: 1, cast: [{ w: 'woman', x: 292, y: 236, h1: [36, -84] }, { w: 'saul', x: 204, y: 240, spear: 1 }] }],
  ['他越走越快', 'path', 6, { cx: 214, cy: 172, z: 2.7, well: 0, roll: 1, cast: [{ w: 'saul', x: 196, y: 238, go: 1, spear: 1, lean: 0.08 }] }, {}],
  ['上帝的灵也临到他身上', 'path', 7, { cx: 200, cy: 124, z: 1.02, light: 1, roll: 0, cast: [{ w: 'saul', x: 196, y: 238, spear: 1, nod: -0.16 }] }, {}],
  ['他一路走，一路说先知的话', 'path', 7, { cx: 206, cy: 146, z: 1.45, light: 1, roll: 1, cast: [{ w: 'saul', x: 200, y: 238, go: 1, pace: 5, h1: UP(), h2: [10, -88], nod: -0.1 }] }],
  ['王的袍子落在地上', 'naioth', 7, { cx: 164, cy: 186, z: 1.65, robe: 128, cast: [SAMUEL, { w: 'saulinner', x: 160, y: 240, nod: 0.2, h1: [16, -52] }] }, {}],
  ['约拿单也脱过外袍', 'tent', 7, { cx: 190, cy: 154, z: 1.75, night: 1, cast: [{ w: 'boyrobe', x: 214, y: 238, f: -1, nod: 0.12 }, { w: 'jonathan', x: 166, y: 238, h1: [36, -80], h2: [34, -74] }] }],
  ['一整天一整夜', 'naioth', 8, { cx: 152, cy: 150, z: 1.1, night: 1, robe: 90, lying: 1, cast: [{ ...SAMUEL, x: 250, y: 232 }] }],
  ['还没有作王，也在一群先知中间', 'path', 7, { cx: 212, cy: 150, z: 1.2, kind: 'day', light: 0.7, cast: [{ w: 'seer1', x: 120, y: 234, h1: UP() }, { w: 'saulyoung', x: 164, y: 240, k: 1.1, h1: UP(1), h2: [8, -90] }, { w: 'seer2', x: 208, y: 234, h1: UP(2) }, { w: 'seer3', x: 246, y: 236, f: -1 }, { w: 'man', x: 318, y: 240, f: -1, h1: [12, -70] }, { w: 'woman2', x: 350, y: 238, f: -1, h1: [14, -74] }] }],
  ['现在人们又问起那一句', 'naioth', 7, { cx: 214, cy: 156, z: 1.35, night: 0, kind: 'dawn', robe: 90, lying: 1, cast: [{ w: 'man', x: 232, y: 240, f: -1, h1: [30, -62] }, { w: 'woman', x: 264, y: 238, f: -1, h1: [12, -74] }, { w: 'elder', x: 296, y: 240, f: -1, nod: 0.12 }, { w: 'man2', x: 328, y: 238, f: -1, h1: [22, -70] }] }, {}],
  ['大卫没有留下来等他醒', 'path', 8, { cx: 196, cy: 130, z: 0.84, kind: 'dawn', town: 1, cast: [{ w: 'david', x: 130, y: 240, from: 270, t: 7, f: -1 }] }],
]);

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)); S.skin = (w) => (MORE[w] ?? FOLK[w]).skin;
  const { poly, limb, box, oval, glow, put, wash, lens, person, cam, flat, sky, house, oil } = S, X = props(S, g), { spear, act, dim, blocks, sword } = X;
  /** 家神像：一尊木头小像，头朝上，底在 (0, 0) */
  const idol = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-9, 0], [-11, -30], [-8, -44], [8, -44], [11, -30], [9, 0]], '#b08a5a'); poly([[2, 0], [2, -44], [8, -44], [11, -30], [9, 0]], '#93703f'); oval(0, -53, 8, 9.6, '#b08a5a'); box(-9, -64, 18, 6, '#93703f', 2); limb([[-10, -30], [0, -24], [10, -30]], '#7a5630', 2.4); limb([[-10, -8], [10, -8]], '#7a5630', 2.4); }, rot);
  /** 落在地上的王袍、冠和矛 */
  const fallen = (x, y) => { spear(x + 26, y + 9, 0.95, 1.5); g.beginPath(); g.moveTo(x - 40, y + 6); g.bezierCurveTo(x - 38, y - 12, x - 18, y - 10, x - 10, y - 16); g.bezierCurveTo(x + 2, y - 22, x + 16, y - 10, x + 26, y - 8); g.bezierCurveTo(x + 40, y - 4, x + 42, y + 4, x + 38, y + 8); g.closePath(); g.fillStyle = WINE; g.fill(); limb([[x - 26, y + 1], [x - 10, y - 8], [x + 2, y + 2]], '#5c2137', 3); limb([[x + 8, y - 10], [x + 18, y + 2]], '#5c2137', 3); limb([[x - 40, y + 7], [x + 38, y + 8]], GOLDEN, 2.4); put(x - 50, y + 4, 1.05, () => { poly([[-10, 0], [10, 0], [11, -6], [5, -4], [0, -13], [-5, -4], [-11, -6]], GOLDEN); oval(0, -4, 1.7, 1.7, '#c2413c'); }, -0.2); };
  const all = {
    court: (a) => { X.court(a); if (a.B.p.stuck) lens(cam(a.p, a.now), 1, () => spear(104, 176, 1, -Math.PI / 2 + Math.sin(a.now * 30) * 0.012)); },
    tent: X.tent, valley: X.valley, front: X.front, yard: X.yard,
    /** 早上的田野，左边一块大石头。mist 雾多浓；stuck 矛插在地上的位置 */
    field({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; sky('dawn', v, now, { sun: [300, 86, 16], hills: ['#a9988f', '#8f9478'], y: 176 });
      lens(v, 1, () => { flat(190, '#9aa468'); poly([[-1600, 226], [1900, 214], [1900, 262], [-1600, 262]], '#c2b07a'); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1250, y = 200 + RN[n + 60] * 66; limb([[x, y], [x + 2 + Math.sin(now + n), y - 9]], n % 2 ? '#b9bd7c' : '#838f55', 2); } S.tree(388, 212, 1.1, '#7f9a62', '#667f4f');
        for (let n = 0; n < 7; n++) oval(((n * 170 + now * 8) % 1150) - 380, 176 + (n % 3) * 15, 150, 13, `rgba(248,240,226,${0.34 * o.mist})`);
        if (o.stuck) spear(o.stuck, 198, 1, -0.06); const back = (o.cast ?? []).filter((q) => q.sit), rest = (o.cast ?? []).filter((q) => !q.sit); act(back, s, now); put(116, 242, 2.4, () => S.rock(0, 0, 1, '#9c8a76', '#7f6d5b')); S.rock(70, 250, 0.9, '#8d7b68', '#746352'); act(rest, s, now);
        for (let n = 0; n < 6; n++) oval(((n * 210 + now * 12) % 1260) - 430, 246 + (n % 2) * 12, 170, 12, `rgba(248,240,226,${0.36 * o.mist})`); });
    },
    /** 大卫和米甲的屋子：左边门，中间床，右边窗。open 窗推开多少，door 门开着，bed 0 空 1 神像 2 盖好 3 掀开 */
    room({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; wash(['#9a765c', '#b58d6c', '#c39c78']);
      lens(v, 1, () => { blocks(-600, 1000, -200, 220, 'rgba(110,74,50,.18)', 70); for (let k = -5; k < 9; k++) box(k * 150 + 6, -420, 18, 470, '#6b4a38'); box(-1600, 40, 3600, 13, '#5f4133');
        // 门
        box(18, 104, 68, 130, '#5a3e30', 3); if (o.door) { box(25, 111, 54, 122, '#e8c79a'); box(25, 190, 54, 43, '#c9a878'); poly([[79, 111], [94, 104], [94, 240], [79, 233]], '#7a5638'); } else { box(25, 111, 54, 122, '#7a5638'); for (const x of [38, 52, 66]) limb([[x, 113], [x, 231]], '#63452e', 1.6); limb([[79, 112], [79, 232]], 'rgba(255,190,100,.95)', 2.2); box(30, 168, 46, 6, '#4a3226', 2); }
        // 窗
        box(306, 92, 62, 74, '#5a3e30', 3); const q = g.createLinearGradient(0, 98, 0, 160); for (const [i, c] of (o.night ? ['#141a42', '#3a4076'] : ['#8a9fc4', '#f6d3a0']).entries()) q.addColorStop(i, c); g.fillStyle = q; g.fillRect(312, 98, 50, 62); if (o.night) { for (let n = 0; n < 7; n++) oval(316 + RN[n] * 42, 102 + RN[n + 9] * 36, 1, 1, '#f3efff'); oval(350, 112, 5, 5, '#f1ecd8'); } poly([[312, 160], [312, 148], [334, 142], [362, 150], [362, 160]], o.night ? '#23264a' : '#8f8a78'); const w = 25 * (1 - p.open * 0.82); box(312, 98, w, 62, '#7a5638'); box(362 - w, 98, w, 62, '#7a5638');
        box(-1600, 232, 3600, 700, '#74543f'); box(-1600, 232, 3600, 3, '#5a4031'); poly([[110, 246], [300, 246], [314, 266], [96, 266]], '#7f3f55');
        S.jar(282, 234, 0.7); if (o.night) { dim(0.36); glow(142, 142, 220, 0.6, '255,186,106'); } box(128, 146, 26, 5, '#5a4031', 1); oil(141, 146, 0.9, now, o.night ? 1 : 0);
        // 床：枕头在左
        const lit = o.night; box(140, 210, 118, 10, '#6b4a34', 3); for (const x of [146, 250]) box(x, 218, 6, 20, '#5a3e2c'); box(142, 201, 114, 11, lit ? '#a8906e' : '#d8c6a0', 4); 
        if (o.bed) { idol(238, 194, 1.18, -Math.PI / 2); poly([[146, 202], [143, 184], [151, 173], [162, 171], [168, 181], [167, 202]], '#33262a'); for (let n = 0; n < 5; n++) limb([[149 + n * 4, 178 + (n % 3) * 2], [147 + n * 4.2, 201]], n % 2 ? '#4a3a3c' : '#241a1e', 2); }
        const cover = (x0) => { g.beginPath(); g.moveTo(x0, 212); g.bezierCurveTo(x0 - 4, 186, x0 + 6, 174, x0 + 22, 176); g.bezierCurveTo(212, 168, 236, 180, 256, 190); g.lineTo(260, 218); g.lineTo(x0 + 2, 218); g.closePath(); g.fillStyle = '#3f6f9f'; g.fill(); for (let n = 1; n < 5; n++) limb([[lerp(x0, 256, n / 5), 184], [lerp(x0, 256, n / 5) + 4, 215]], '#2f557c', 2.4); limb([[x0 + 2, 217], [260, 217]], GOLDEN, 2.4); };
        if (o.bed === 2) cover(172); 
        if (o.bed === 3) { g.beginPath(); g.moveTo(150, 170); g.bezierCurveTo(140, 200, 120, 210, 138, 244); g.lineTo(182, 244); g.bezierCurveTo(176, 226, 172, 214, 176, 206); g.bezierCurveTo(168, 196, 160, 184, 158, 170); g.closePath(); g.fillStyle = '#3f6f9f'; if (p.z < 2.2) { g.fill(); limb([[152, 176], [144, 212], [150, 242]], '#2f557c', 2.4); limb([[140, 243], [180, 243]], GOLDEN, 2.4); } }
        act(o.cast, s, now); const m = (o.cast ?? []).find((c) => c.idol); if (m) { const x = lerp(m.from, m.x, ramp(s, 0, m.t)); idol(x - 21, 218, 0.95, -0.12); oval(x - 22, 178, 4.2, 4.2, S.skin('michal')); } });
    },
    /** 屋子背后的高墙，米甲在窗口，绳子往下放。drop 放到哪，slack 绳子松了，run 人跑远了 */
    wall({ now, p }) {
      const v = cam(p, now), y = lerp(214, 338, p.drop), sway = Math.sin(now * 1.6) * 3 * (1 - p.drop); sky('night', v, now, { sun: [330, 18, 13], hills: ['#262c58', '#1e2348'], y: 280 });
      lens(v, 1, () => { flat(322, '#2a2d4e'); box(-1600, -20, 1846, 360, '#5b5273'); blocks(-420, 236, -10, 326, 'rgba(24,20,52,.3)', 100); box(238, -20, 10, 360, '#776b8c'); box(-1600, -30, 1854, 14, '#4a4264');
        box(164, 40, 68, 58, '#33294a', 3); glow(198, 70, 90, 0.6, '255,186,106'); box(170, 46, 56, 50, '#f0b768'); g.save(); g.beginPath(); g.rect(150, -40, 100, 137); g.clip(); person('michal', 190, 142, { k: 0.86, lean: 0.24, nod: 0.3, h1: [22, -54], h2: [18, -52], breath: Math.sin(now) * 0.5 }); g.restore(); box(158, 95, 80, 8, '#776b8c', 2);
        const hx = 209, hy = 96; if (p.run < 0.02) { const a = p.slack, ex = hx + sway + 4, ey = y - 108; g.beginPath(); g.moveTo(hx, hy - 1); if (a > 0.05) { g.bezierCurveTo(hx + 22 * a, hy + 30, hx - 20 * a, hy + 70, hx + 6 + Math.sin(now * 2) * 5, 310); } else g.lineTo(ex, ey); g.strokeStyle = '#e8d3a0'; g.lineWidth = 2.6; g.stroke(); if (a < 0.05) { person('david', hx + sway, y, { h1: [6, -112], h2: [2, -106], nod: -0.1, step: 0.8 + Math.sin(now * 2) * 0.3 }); limb([[hx + sway + 5, y - 112], [hx + sway + 5, y - 104]], '#e8d3a0', 2.6); } } else limb([[hx, hy], [hx + 3 + Math.sin(now) * 3, 306]], '#e8d3a0', 2.2);
        limb([[hx - 8, hy], [hx + 4, hy - 1]], '#e8d3a0', 3.4); for (const x of [hx - 5, hx + 2]) oval(x, hy - 1.6, 3.4, 3.4, S.skin('michal'));
        if (p.run > 0.02) { const x = lerp(270, 372, p.run); person('david', x, lerp(340, 322, p.run), { k: lerp(0.8, 0.5, p.run), step: now * 10, lean: 0.2 }); } for (let n = 0; n < 5; n++) S.bush(270 + n * 62, 336 + (n % 2) * 8, 0.8, '#262f4a'); });
    },
    /** 夜里的街。home 是大卫的家，门口有人守着 */
    street({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; sky('night', v, now, { sun: [96, 20, 13], hills: ['#262c58', '#1e2348'], y: 176 });
      lens(v, 1, () => { for (let n = -5; n < 10; n++) if (!o.home || n < 0 || n > 2) house(n * 112 + 10, 214, 1.4 + (n & 1) * 0.18, o.home ? 0 : n % 4 === 2 ? 1 : 0, '#5f5578', '#4c4366'); if (o.home) { house(196, 222, 2.1, 1, '#7a6a86', '#5f5270'); } flat(o.home ? 220 : 212, '#3a3656'); poly([[-1600, 230], [1900, 230], [1900, 256], [-1600, 256]], '#4a4468'); act(o.cast, s, now); });
    },
    /** 山坡上的路。town 远处山上的拉玛，well 西沽的大井，light 上面来的光，roll 走着 */
    path({ s, now, p, B }) {
      const v = cam(p, now), o = B.p, off = o.roll ? now * 24 : 0, wrap = (x, w) => (((x - off) % w) + w) % w; sky(o.kind ?? 'day', v, now, { sun: o.kind === 'dusk' ? [90, 120, 18] : [310, 40, 15], hills: ['#93a58f', '#7f966f'], y: 176 });
      if (o.town) lens(v, 0.6, () => { poly([[210, 214], [270, 148], [350, 132], [440, 150], [540, 214]], '#8f9a68'); for (const [x, y, k] of [[290, 146, 0.5], [322, 140, 0.62], [356, 138, 0.55], [390, 146, 0.5]]) house(x, y, k); });
      lens(v, 1, () => { flat(200, '#93a062'); poly([[-1600, 218], [1900, 218], [1900, 258], [-1600, 258]], '#d3bd88'); for (let n = 0; n < 30; n++) oval(wrap(n * 41, 1230) - 400, 224 + RN[n] * 30, 4, 1.8, 'rgba(120,90,60,.35)'); for (let n = 0; n < 7; n++) S.bush(wrap(n * 190 + 60, 1330) - 420, 212, 0.8 + (n % 3) * 0.2, n % 2 ? '#7d9060' : '#6c8354'); for (let n = 0; n < 4; n++) S.tree(wrap(n * 330 + 20, 1320) - 420, 210, 0.95, '#6f8a5a', '#587048');
        if (o.well) { S.well(246, 244, 1.35); limb([[212, 214], [212, 160]], '#7a5638', 4); limb([[280, 214], [280, 160]], '#7a5638', 4); limb([[208, 162], [284, 162]], '#7a5638', 4.4); limb([[246, 163], [246, 206]], '#e8d3a0', 1.8); S.jar(322, 240, 0.8); }
        if (o.light) { S.above(196, 190, o.light, now); glow(196, 170, 120, 0.45 * o.light, '255,244,205'); } act(o.cast, s, now); });
    },
    /** 拿约：草地，几间小屋，一群先知。light 上面来的光（lx 落在哪里），arms 地上放着几批人的兵器，robe 地上的王袍，lying 扫罗躺着，home 在撒母耳门口 */
    naioth({ s, now, p, B }) {
      const v = cam(p, now), o = B.p; sky(o.night ? 'night' : o.kind ?? 'day', v, now, { sun: o.night ? [300, 24, 13] : o.kind === 'dusk' ? [330, 112, 18] : [312, 38, 15], hills: o.night ? ['#262c58', '#1e2348'] : ['#93a58f', '#7f966f'], y: 178 });
      lens(v, 1, () => { flat(196, o.night ? '#36415a' : '#8fa362'); oval(180, 246, 460, 44, o.night ? '#3e4a62' : '#a0b272'); for (const [x, k] of [[-80, 1], [388, 1.15], [470, 0.95], [-190, 0.9]]) house(x, 210, k, o.night ? 1 : 0, o.night ? '#6a6284' : undefined, o.night ? '#544c6e' : undefined); if (o.home) { house(300, 226, 1.9, 0); S.tree(92, 224, 1.25, '#6f8a5a', '#587048'); } else S.tree(40, 208, 1, o.night ? '#33415a' : '#6f8a5a', o.night ? '#2a364c' : '#587048');
        for (let n = 0; n < 44; n++) { const x = -360 + RN[n] * 1120, y = 212 + RN[n + 44] * 58; limb([[x, y], [x + 2 + Math.sin(now + n), y - 7]], o.night ? '#52607a' : '#b9c684', 1.8); }
        if (o.light) S.above(o.lx ?? 270, 190, o.light, now);
        const tail = () => { for (let k = 0; k < (o.arms ?? 0) * 3; k++) { const x = (o.arms > 1 ? -40 : 34) + k * (o.arms > 1 ? 25 : 40), y = 250 + (k % 2) * 8; if (k % 3 === 1) sword(x, y, 0.8, 1.3); else spear(x, y, 0.8, 1.35 + (k % 2) * 0.35); } };
        if (o.lying) { oval(160, 236, 62, 6, 'rgba(30,40,40,.25)'); put(110, 226, 1, () => person('saulinner', 0, 0, { h1: [16, -66], h2: [9, -44], breath: Math.sin(now) * 0.8 }), Math.PI / 2); }
        act(o.cast, s, now); tail(); if (o.robe) fallen(o.robe, o.lying ? 254 : 246); if (o.night) dim(0.1); });
    },
  };
  return paint(all);
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
