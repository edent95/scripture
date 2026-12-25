// 《出埃及记》第 15 章，「讲成故事」的写法：海边唱歌、歌里的那一夜、米利暗的鼓；走了三天没有水，玛拉的水是苦的；一块木头；以琳。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；战车借 egypt-stage.js；上帝只用上面来的光。沉下去的只画车轮、矛、盾，不画人和马。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { egyptStage } from './egypt-stage.js';

const START = {
  shore: { cx: 200, cy: 140, z: 0.85, sing: 0, solo: 0, old: 0, tug: 0, lift: 0, wash: 0 },
  night: { cx: 200, cy: 140, z: 0.9 },
  chase: { cx: 200, cy: 150, z: 0.95 },
  deep: { cx: 200, cy: 120, z: 0.9 },
  land: { cx: 60, cy: 140, z: 0.8, hx: 60, shake: 0, beam: 0, grow: 0 },
  dance: { cx: 215, cy: 150, z: 1.2, up: 0, women: 0, arms: 0 },
  nile: { cx: 200, cy: 150, z: 1 },
  march: { cx: 200, cy: 150, z: 0.85, day: 1, kids: 1 },
  skin: { cx: 200, cy: 170, z: 1.3 },
  marah: { cx: 200, cy: 150, z: 0.85, mx: 70, down: 0, spit: 0, look: 0, sweet: 0, wood: 0, kid: 0, all: 0, beam: 0, sit: 0 },
  alone: { cx: 200, cy: 150, z: 1, cry: 0, beam: 0, bx: 180, got: 0, mx: 176 },
  elim: { cx: 200, cy: 130, z: 0.75, tents: 0, feet: 0, run: 0 },
  sack: { cx: 200, cy: 170, z: 1.3 },
};
export const BEATS = chain(START, [
  ['海又合上了', 'shore', 7, { cx: 230, cy: 132, z: 0.72 }],
  ['昨天夜里，他们从海中间', 'night', 7, { cx: 200, cy: 170, z: 1.35 }],
  ['浪把一只车轮', 'shore', 7, { cx: 318, cy: 200, z: 2.3, wash: 1 }],
  ['摩西站在水边', 'shore', 6, { cx: 236, cy: 172, z: 1.5, wash: 1 }],
  ['今天他开了口', 'shore', 7, { cx: 224, cy: 152, z: 2.4, solo: 1 }],
  ['旁边的人跟着唱起来', 'shore', 7, { cx: 100, cy: 150, z: 0.95, solo: 1, sing: 1 }],
  ['他成了我的拯救', 'shore', 6, { cx: 175, cy: 140, z: 1.5 }],
  ['他们像石头一样坠到深处', 'deep', 8, { cx: 200, cy: 170, z: 1.25 }],
  ['先是风', 'night', 7, { cx: 200, cy: 130, z: 0.8, blow: 1 }],
  ['流动的水像堤', 'night', 7, { cx: 212, cy: 198, z: 2.1, blow: 0 }],
  ['然后是追兵', 'chase', 7, { cx: 190, cy: 160, z: 1.15 }],
  ['我要拔出刀来', 'chase', 6, { cx: 206, cy: 200, z: 2.3 }],
  ['海就盖住了他们', 'night', 7, { cx: 200, cy: 140, z: 0.95, shut: 1 }],
  ['有个老人停下来', 'shore', 7, { cx: 84, cy: 176, z: 2.8, sing: 0.5, old: 1 }],
  ['跟上了大家的声音', 'shore', 7, { cx: 90, cy: 146, z: 1.6, sing: 1, solo: 1, old: 0 }],
  ['歌转了个弯', 'land', 6, { cx: 110, cy: 130, z: 0.75, hx: 70 }],
  ['赎回来的这百姓', 'land', 7, { cx: 110, cy: 196, z: 1.7, hx: 150 }],
  ['各族听见了就发抖', 'land', 7, { cx: 400, cy: 170, z: 1.45, hx: 190, shake: 1 }],
  ['像石头一样不动', 'land', 7, { cx: 430, cy: 186, z: 1.9, hx: 480, shake: 0 }],
  ['栽在你产业的山上', 'land', 7, { cx: 830, cy: 130, z: 0.85, hx: 700, beam: 1 }],
  ['像栽一棵树那样', 'land', 7, { cx: 872, cy: 100, z: 2, hx: 740, beam: 0.6, grow: 1 }],
  ['一个孩子拉拉母亲', 'shore', 8, { cx: -14, cy: 176, z: 2.1, sing: 1, solo: 1, tug: 1 }],
  ['耶和华要作王', 'shore', 7, { cx: 130, cy: 124, z: 0.72, sing: 1, tug: 0, lift: 1 }],
  ['有人敲了一声鼓', 'dance', 5, { cx: 236, cy: 160, z: 3 }],
  ['是米利暗，亚伦的姐姐', 'dance', 6, { cx: 216, cy: 168, z: 1.6 }],
  ['有个婴儿放在小箱子里', 'nile', 8, { cx: 208, cy: 172, z: 1.45 }],
  ['她把鼓举过了头顶', 'dance', 6, { cx: 222, cy: 134, z: 2, up: 1 }],
  ['女人们都跟出来', 'dance', 7, { cx: 200, cy: 156, z: 1.05, women: 1, arms: 0.3 }],
  ['她领着大家唱', 'dance', 7, { cx: 230, cy: 148, z: 1.5, women: 1, arms: 1, up: 0.6 }],
  ['昨夜还是一条路', 'dance', 6, { cx: 220, cy: 116, z: 0.72, arms: 1 }],
  ['摩西站在人群边上听', 'dance', 7, { cx: -96, cy: 168, z: 1.8, arms: 0.6 }],
  ['走进书珥的旷野', 'march', 6, { cx: 200, cy: 130, z: 0.68 }],
  ['有人哼着那首歌', 'march', 6, { cx: 300, cy: 184, z: 1.45 }],
  ['母亲把皮袋举得高高的', 'skin', 8, { cx: 204, cy: 184, z: 2.3 }],
  ['鼓挂在驴背上', 'march', 7, { cx: 106, cy: 196, z: 1.9, day: 3, kids: 0 }],
  ['前面有人喊了起来', 'marah', 6, { cx: 190, cy: 150, z: 0.8, run: 1, mx: 20 }],
  ['捧起来就喝', 'marah', 6, { cx: 190, cy: 206, z: 1.9, run: 0, down: 1 }],
  ['他全吐了出来', 'marah', 6, { cx: 196, cy: 208, z: 2.6, spit: 1 }],
  ['他站起来，看着摩西', 'marah', 7, { cx: 140, cy: 172, z: 1.35, spit: 0, down: 0, look: 1, mx: 60 }],
  ['我们喝什么呢', 'marah', 6, { cx: 200, cy: 140, z: 0.8 }],
  ['跟着他唱歌的', 'marah', 6, { cx: 66, cy: 164, z: 2.2 }],
  ['向耶和华呼求', 'alone', 7, { cx: 190, cy: 172, z: 1.6, cry: 1 }],
  ['耶和华指给他一块木头', 'alone', 8, { cx: 258, cy: 184, z: 1.6, cry: 0.2, beam: 1, bx: 306 }],
  ['他弯下腰，把它拖回了水边', 'alone', 7, { cx: 280, cy: 186, z: 1.7, cry: 0, beam: 0.3, got: 1, mx: 290 }],
  ['他把木头扔了进去', 'marah', 6, { cx: 176, cy: 160, z: 1.2, look: 1, mx: 130, toss: 1 }],
  ['一圈一圈散开', 'marah', 6, { cx: 272, cy: 232, z: 2.3, toss: 0, wood: 1 }],
  ['第一个趴下去的，是那个男人的儿子', 'marah', 8, { cx: 326, cy: 222, z: 2.1, kid: 1, sweet: 0.5 }],
  ['水变甜了', 'marah', 6, { cx: 262, cy: 206, z: 1.5, sweet: 1 }],
  ['人喝，羊也喝', 'marah', 7, { cx: 210, cy: 162, z: 0.95, all: 1 }],
  ['给他们立下规矩', 'marah', 9, { cx: 200, cy: 120, z: 0.8, all: 0, kid: 0, beam: 1 }],
  ['是医治你的', 'marah', 6, { cx: 140, cy: 150, z: 2, beam: 0.8 }],
  ['早上，它还是苦的', 'marah', 7, { cx: 178, cy: 214, z: 2.4, beam: 0, sit: 1 }],
  ['远远地就看见一片绿', 'elim', 6, { cx: 200, cy: 118, z: 0.62 }],
  ['有十二股水泉', 'elim', 7, { cx: 220, cy: 176, z: 1.2 }],
  ['孩子绕着树跑', 'elim', 7, { cx: 90, cy: 184, z: 1.6, run: 1 }],
  ['帐篷就撑在水边', 'elim', 7, { cx: 260, cy: 150, z: 0.9, tents: 1 }],
  ['摩西脱下鞋', 'elim', 8, { cx: 246, cy: 212, z: 2.2, tents: 1, feet: 1 }],
  ['还没有人说出口', 'sack', 8, { cx: 208, cy: 196, z: 2.2 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const WHO = ['man', 'woman', 'man2', 'elder', 'woman2', 'brother', 'brother2', 'reuben', 'leah', 'gideon'].map((n) => FOLK[n]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { girl: { ...FOLK.miriam, wrap: undefined, bun: 0 } }), E = egyptStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, sheep, donkey, sea, wash, rock, bush, palm, tent, staff } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  /** 远处的一个人：袍子、头、头巾；arms 举手，step 走路 */
  const mini = (x, y, k, i, { arms = 0, face = 1, step = null } = {}) => { const c = WHO[((i % 10) + 10) % 10], b = step === null ? 0 : Math.abs(Math.sin(step)) * 3; put(x, y - b * k, k, () => { const w = step === null ? 0 : Math.sin(step) * 5; if (arms <= 0.05) for (const e of [-1, 1]) limb([[e * 8, -72], [e * 14, -54], [e * (11 - w * 0.6), -38]], c.shade, 6); else for (const e of [-1, 1]) limb([[e * 8, -72], [e * (14 + arms * 2), lerp(-50, -92, arms)], [e * lerp(12, 11, arms), lerp(-44, -112, arms)]], c.cloth, 7); poly([[-9, -78], [9, -78], [15 + w, 0], [-15 + w, 0]], c.cloth); poly([[-9, -78], [-2, -78], [-6 + w, 0], [-15 + w, 0]], c.shade); limb([[-10, -48], [11, -48]], c.sash, 5); oval(0, -90, 10, 12, c.wrap ?? c.hair); oval(3, -89, 7.6, 9, c.skin); }, 0, face); };
  /** 手鼓：一圈木框绷着皮 */
  const drum = (x, y, k = 1, hit = 0) => put(x, y, k, () => { oval(-2, 1, 13, 17, '#8a4a2c'); oval(1, 0, 12, 16, '#c9793e'); oval(2, 0, 10 - hit * 0.6, 14 - hit * 0.6, '#f1e2c0'); for (const v of [-13, 0, 13]) limb([[-9, v * 0.9], [-7, v * 0.9]], '#f0c46a', 2.4); });
  /** 战车的轮子，中心 (x, y) */
  const wheel = (x, y, r, rot, squash = 1) => { g.save(); g.translate(x, y); g.scale(1, squash); g.rotate(rot); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.strokeStyle = '#6d3f26'; g.lineWidth = r * 0.24; g.stroke(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.strokeStyle = '#c98a3c'; g.lineWidth = r * 0.1; g.stroke(); for (let n = 0; n < 6; n++) limb([[0, 0], [Math.cos((n * Math.PI) / 3) * r * 0.9, Math.sin((n * Math.PI) / 3) * r * 0.9]], '#8a5434', r * 0.13); oval(0, 0, r * 0.2, r * 0.2, '#e0a040'); g.restore(); };
  const log = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[-30, 0], [30, 0]], '#6d4a34', 11); limb([[-29, -2.6], [28, -2.6]], '#93684a', 3.6); limb([[4, -3], [13, -15]], '#6d4a34', 6); limb([[-14, -3], [-20, -12]], '#6d4a34', 5); oval(31, 0, 4, 5.6, '#d2a878'); oval(31, 0, 2, 3, '#a87c54'); }, rot);
  /** 天亮的海边：海在后面，左边的沙滩伸得远，人群站在上面 */
  const beach = (v, now, sing, f = 1) => {
    sky('dawn', v, now, { sun: [292, 96, 17], hills: null }); lens(v, 0.3, () => ridge(156, 13, '#a98aa0', 0.012, 2)); 
    lens(v, 0.75, () => { sea(0, now, { base: 150, c: '#5f93b0' }); fade(0.5, () => { for (let n = 0; n < 9; n++) { const w = 26 - n * 1.6 + Math.sin(now * 1.4 + n * 2) * 7; box(292 - w, 156 + n * 6, w * 2, 2, '#ffe3b0', 1); } }); });
    lens(v, 1, () => {
      sea(1, now, { base: 160, c: '#4a83a4' }); sea(2, now, { base: 164, c: '#3d7699' }); const w = Math.sin(now * 0.9) * 5; const edge = (d) => [[-1600, 176 + d], [-260, 178 + d], [-60, 184 + d], [90, 200 + d + w * 0.5], [210, 214 + d + w], [330, 220 + d + w], [460, 222 + d + w], [1900, 224 + d + w]];
      poly([...edge(-5), [1900, 1100], [-1600, 1100]], '#e9f3ee'); poly([...edge(0), [1900, 1100], [-1600, 1100]], '#c39a6c'); poly([...edge(9), [1900, 1100], [-1600, 1100]], '#e2bd88'); for (let n = 0; n < 40; n++) oval(-420 + RN[n] * 1200, 246 + RN[n + 40] * 60, 5, 1.4, '#cfa874');
      for (let n = 0; n < 44; n++) { const row = n % 4, x = -430 + Math.floor(n / 4) * 43 + row * 11 + RN[n] * 14, y = 190 + row * 9; if (x > 62 - (3 - row) * 26) continue; mini(x, y, 0.4 + row * 0.06, n, { arms: cl(sing * 1.4 - RN[n + 60] * 0.5) * (0.85 + 0.15 * Math.sin(now * 2.4 + n)), face: f }); }
    });
  };
  /** 两边立起来的水墙，中间一条路。u 1 开着 0 合上 */
  const walls = (v, now, u) => {
    wash(['#0d1430', '#22315c', '#4b5f86']); lens(v, 0.1, () => S.stars(0.7, now)); glow(200, 128, 150, 0.7, '190,200,230');
    lens(v, 1, () => {
      box(-1600, 150, 3600, 1000, '#1f4a6c'); if (u < 0.98) for (let n = 0; n < 22; n++) { const y = 158 + n * n * 0.7, x = 200 + Math.sin(n * 5.1) * 260 + Math.sin(now * 0.9 + n) * 10; limb([[x - 26, y], [x, y - 3], [x + 26, y]], 'rgba(200,226,236,.35)', 2); }
      if (u > 0.01) { poly([[200 - 30 * u, 150], [200 + 30 * u, 150], [200 + 330 * u, 520], [200 - 330 * u, 520]], '#a58a68'); poly([[200 - 9 * u, 150], [200 + 9 * u, 150], [200 + 150 * u, 520], [200 - 150 * u, 520]], '#c2a57c'); for (let n = 0; n < 16; n++) { const t = RN[n + 3]; oval(200 + (RN[n + 30] - 0.5) * 2 * lerp(26, 200, t) * u, lerp(156, 300, t * t), 3 + t * 9, 1 + t * 2.4, 'rgba(96,120,140,.5)'); } }
      if (u > 0.03) for (const e of [-1, 1]) {
        const F = [200 + e * 30 * u, 150], N = [200 + e * 330 * u, 520], Ft = [F[0] + e * 6 * u, 150 - 66 * u], Nt = [N[0] + e * 70 * u, 520 - 860 * u];
        poly([Ft, Nt, [200 + e * 2200, Nt[1]], [200 + e * 2200, Ft[1]]], '#1b4263'); poly([F, N, Nt, Ft], '#2f7396');
        for (let m = 1; m < 9; m++) { const q = m / 9, a = [lerp(F[0], Ft[0], q), lerp(F[1], Ft[1], q)], b = [lerp(N[0], Nt[0], q), lerp(N[1], Nt[1], q)], pts = []; for (let n = 0; n <= 14; n++) { const t = n / 14; pts.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(n * 1.3 - now * 1.6 + m) * 9 * t * u]); } limb(pts, m % 2 ? 'rgba(150,206,222,.34)' : 'rgba(20,52,84,.4)', 2 + m * 0.3); }
        if (u > 0.4) for (let n = 0; n < 4; n++) { const t = 0.1 + (((now * 0.018 + n * 0.27) % 1) + 1) % 1 * 0.4, q = 0.3 + n * 0.14, x = lerp(lerp(F[0], N[0], t), lerp(Ft[0], Nt[0], t), q), y = lerp(lerp(F[1], N[1], t), lerp(Ft[1], Nt[1], t), q), k = 0.3 + t * 1.6; put(x, y, k, () => { oval(0, 0, 9, 3.8, 'rgba(14,44,72,.6)'); poly([[-8, 0], [-15, -4], [-15, 4]], 'rgba(14,44,72,.6)'); }, 0, e); }
        if (u > 0.03) { const q = []; for (let n = 0; n <= 30; n++) { const t = (n / 30) ** 1.8, b = Math.abs(Math.sin(n * 1.9 + now * 1.6)) * (3 + 40 * t) * u; q.push([lerp(Ft[0], Nt[0], t) + e * 2, lerp(Ft[1], Nt[1], t) - b * 0.7]); } for (let n = 30; n >= 0; n--) { const t = (n / 30) ** 1.8, b = (0.6 + 0.4 * Math.sin(n * 2.3 - now * 1.8)) * (3 + 46 * t) * u; q.push([lerp(Ft[0], Nt[0], t) - e * b * 0.4, lerp(Ft[1], Nt[1], t) + b]); } poly(q, '#dcebf0'); }
      }
    });
  };
  /** 走路时脚下的旷野往后退 */
  const desert = (v, now, hot, go, y = 226) => {
    sky('day', v, now, { hills: null }); fade(hot, () => { wash(['#cf9250', '#eab96c', '#f8e2a8']); lens(v, 0.14, () => { glow(250, 20, 190, 0.9, '255,244,200'); oval(250, 20, 22, 22, '#fffbe6'); }); });
    lens(v, 0.28, () => { g.save(); g.translate(-((go * 5) % 700), 0); ridge(196, 34, mix('#b79a94', '#c99a68', hot), 0.018, 1); g.restore(); }); lens(v, 0.5, () => { g.save(); g.translate(-((go * 11) % 700), 0); ridge(206, 18, mix('#a9826a', '#b98450', hot), 0.018, 4); g.restore(); });
    lens(v, 1, () => { flat(y - 8, mix('#d9b27c', '#e0b070', hot)); flat(y + 20, mix('#cda26a', '#d3a05c', hot)); for (let n = 0; n < 46; n++) { const x = -700 + ((((n * 41 - go * 22) % 1886) + 1886) % 1886), yy = y + 2 + RN[n] * 60; if (n % 9 === 0) rock(x, yy, 0.35 + RN[n + 9] * 0.3, '#b08c68', '#92704e'); else oval(x, yy, 6, 1.5, mix('#bd9360', '#c08c50', hot)); } });
  };
  const pool = (x, y, rx, ry, c, now, a = 1) => { oval(x, y + 2, rx + 12, ry + 6, '#a87f50'); oval(x, y, rx, ry, c); for (let n = 0; n < 5; n++) { const w = 12 + RN[n] * 14; limb([[x + (RN[n + 8] - 0.5) * rx * 1.3 - w + Math.sin(now * 0.8 + n) * 4, y + (RN[n + 16] - 0.5) * ry * 1.1], [x + (RN[n + 8] - 0.5) * rx * 1.3 + w + Math.sin(now * 0.8 + n) * 4, y + (RN[n + 16] - 0.5) * ry * 1.1]], `rgba(240,250,248,${0.4 * a})`, 1.6); } };
  const sway = (now, n) => Math.sin(now * 2.2 + n * 1.7);

  return {
    /** 海边：摩西、亚伦、老人、抱孩子的母亲；浪里一只车轮 */
    shore({ s, now, p }) {
      const v = cam(p, now); beach(v, now, p.sing);
      lens(v, 1, () => {
        // 浪把车轮推上来，又拖回去
        const t = now * 0.55, push = 0.5 + 0.5 * Math.sin(t), wx = lerp(352, 316, push), wy = lerp(212, 226, push); wheel(wx, wy, 19, -push * 1.9, 0.62); const fy = wy + 9; for (let n = 0; n < 7; n++) oval(wx - 34 + n * 11, fy + Math.sin(n * 2 + now * 2) * 1.6, 9, 3, 'rgba(238,247,244,.9)'); poly([[300, fy + 1], [372, fy - 1], [390, fy + 5], [286, fy + 6]], 'rgba(95,147,176,.35)');
        const A = p.sing, up = (n, a = A) => ({ h1: [lerp(6, 20, a), lerp(-40, -112 + sway(now, n) * 4, a)], h2: [lerp(-5, 8, a), lerp(-40, -108 + sway(now, n + 1) * 4, a)], nod: -0.22 * a, breath: Math.sin(now * 2.2 + n) * 0.8 });
        person('man2', -70, 240, up(1)); person('brother', 30, 238, { ...up(2), h2: null }); person('aaron', 156, 236, { ...up(3), h2: [10, -60] });
        // 老人：低头看自己的手心
        const o = p.old; person('elder', 84, 246, { nod: lerp(-0.2 * A, 0.62, o), lean: 0.12 * o, h1: [lerp(lerp(6, 18, A), 31, o), lerp(lerp(-40, -104, A), -66, o)], h2: [lerp(lerp(-5, 8, A), 26, o), lerp(lerp(-40, -98, A), -72, o)], breath: Math.sin(now * 1.5) * 0.7 }); if (o > 0.5) fade((o - 0.5) * 2, () => { for (const [x, y] of [[116, 178], [111, 172]]) { oval(x, y, 6.6, 3.6, '#a8714a'); for (let n = 0; n < 3; n++) oval(x - 3.2 + n * 3.2, y - 0.8, 1.3, 1.1, '#e0b48c'); } });
        // 母亲和孩子
        const l = p.lift, tg = p.tug, pick = l; person('woman', -24, 250, { nod: lerp(-0.1, 0.42, tg * (1 - pick)), h1: pick > 0.5 ? [22, -62] : [lerp(18, 12, tg), lerp(-98, -44, tg)], h2: pick > 0.5 ? [18, -52] : [-5, -40], breath: Math.sin(now * 2) * 0.7 }); if (pick > 0.5) person('child', -2, 200, { k: 0.6, face: -1, sit: 1, seat: 12, h1: [18, -56] }); else person('child', 10, 252, { k: 0.62, face: -1, nod: -0.4, h1: [30 + Math.sin(now * 4) * 2, -76], h2: [20, -50] });
        const so = p.solo; person('mosesold', 220, 238, { nod: -0.22 * so, breath: Math.sin(now * (1.4 + so)) * (0.6 + so * 0.7), h1: [lerp(16, 32, so), lerp(-54, -92 + sway(now, 0) * 3, so)], h2: [lerp(-5, 14, so), lerp(-40, -62, so)] }); if (so < 0.4) fade(1 - so * 2.5, () => staff(236, 238, 96));
      });
    },
    /** 歌里的那一夜：水立起来，人从中间走过去，水又合上 */
    night({ s, now, p, B }) {
      const v = cam(p, now), u = B.p.blow ? ramp(s, 0.8, 4.6) : B.p.shut ? 1 - ramp(s, 0.9, 3.4) : 1; walls(v, now, u);
      lens(v, 1, () => {
        if (!B.p.blow && !B.p.shut) {
          for (let n = 0; n < 16; n++) { const t = 0.06 + n * 0.03, y = lerp(152, 262, t), k = lerp(0.08, 0.62, t); mini(200 + (RN[n + 11] - 0.5) * lerp(30, 220, t), y, k, n, { step: now * 5 + n, face: n % 2 ? 1 : -1 }); }
          person('man', 156, 228, { k: 0.62, step: now * 4.6, lean: 0.14, h2: [-24, -34] }); donkey(120, 232, 0.72, now, { load: 1, go: 1 }); person('woman', 214, 236, { k: 0.72, step: now * 4.6 + 1, lean: 0.14, h1: [22, -36] }); person('child', 238, 237, { k: 0.46, step: now * 6, lean: 0.12, h2: [-13, -58], nod: -0.3 }); person('elder', 270, 230, { k: 0.64, step: now * 4 + 2, lean: 0.22, h1: [20, -46] }); staff(283, 230, 48);
        }
        if (B.p.shut && u < 0.85) { const f = ramp(u, 0.85, 0.3) * (0.45 + 0.55 * u); for (let n = 0; n < 26; n++) { const t = n / 26, x = 200 + (RN[n + 40] - 0.5) * (60 + t * 420), y = 158 + t * t * 130, w = (10 + t * 34) * (0.7 + 0.5 * RN[n]), q = Math.sin(now * 1.6 + n * 1.9) * 3; limb([[x - w, y + q], [x - w * 0.3, y - 4 + q], [x + w * 0.4, y - 2 - q], [x + w, y + 1 - q]], `rgba(228,241,245,${0.8 * f * (0.5 + 0.5 * RN[n + 9])})`, 2 + t * 5); } }
      });
      // 大风
      const w = B.p.blow ? 1 : 0.35; for (let n = 0; n < 16; n++) { const q = (((now * (0.5 + RN[n] * 0.3) + RN[n + 20]) % 1) + 1) % 1, x = 660 - q * 1000, y = -10 + RN[n + 40] * 210; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 50, y - 10, x + 100, y); g.quadraticCurveTo(x + 140, y + 8, x + 180, y - 3); g.strokeStyle = `rgba(214,228,244,${0.5 * w * Math.sin(Math.PI * q)})`; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); }
    },
    /** 追兵：战车在海底的路上跑，后面是一道水墙 */
    chase({ now, p }) {
      const v = cam(p, now); wash(['#0b1128', '#1d2b52', '#35507a']); lens(v, 0.6, () => { box(-1600, 24, 3600, 300, '#28658a'); for (let n = 0; n < 60; n++) { const x = -700 + n * 32, h = 60 + RN[n] * 110, y = 34 + RN[n + 60] * 40; limb([[x, y], [x + Math.sin(now * 2 + n) * 5, y + h / 2], [x, y + h]], n % 2 ? 'rgba(150,206,222,.3)' : 'rgba(16,48,80,.4)', 4); } for (let n = 0; n < 60; n++) oval(-700 + n * 32, 24 + Math.sin(now * 2 + n * 1.7) * 4, 24, 11, 'rgba(230,243,246,.85)'); });
      lens(v, 1, () => {
        flat(206, '#8a7458'); flat(236, '#a58c6a'); for (let n = 0; n < 34; n++) { const x = -600 + ((((n * 53 - now * 210) % 1500) + 1500) % 1500); oval(x, 214 + RN[n] * 62, 16 + RN[n + 5] * 16, 2.6, n % 3 ? 'rgba(70,104,130,.6)' : 'rgba(110,88,62,.7)'); }
        const riders = (a) => () => { person('taskmaster', -12, 0, { k: 0.72, lean: 0.2, h1: [34, -54] }); person('taskmaster', 6, 0, { k: 0.72, lean: 0.24, h1: [36, -88 + Math.sin(now * 5 + a) * 5], h2: [28, -50] }); limb([[20, -66.4], [72, -56]], '#d8b777', 2.4); poly([[72, -59], [84, -54], [72, -52]], '#dfe6ec'); };
        E.chariot(-190 + Math.sin(now * 0.8) * 8, 214, 0.76, now + 2, { riders: riders(1), c: '#b8433a' }); E.chariot(330 + Math.sin(now * 0.7 + 2) * 8, 216, 0.76, now + 1, { riders: riders(2) }); E.chariot(150 + Math.sin(now * 0.9 + 1) * 6, 244, 1.05, now, { riders: riders(3) });
        for (let n = 0; n < 12; n++) { const q = (((now * 1.4 + n / 12) % 1) + 1) % 1; oval(140 - q * 90, 244 - Math.sin(q * Math.PI) * 24 * RN[n], 2 + q * 5, 2 + q * 3, `rgba(190,214,226,${0.6 * (1 - q)})`); }
      });
    },
    /** 海底：车轮、矛、盾，一样一样沉下来 */
    deep({ s, now, p }) {
      const v = cam(p, now); wash(['#4a90ac', '#23587c', '#0f2c4a'], -120, 240); lens(v, 0.4, () => { for (let n = 0; n < 6; n++) { const x = -60 + n * 100 + Math.sin(now * 0.4 + n) * 14; poly([[x, -200], [x + 34, -200], [x - 20, 260], [x - 110, 260]], 'rgba(210,240,240,.08)'); } ridge(236, 22, '#173e5c', 0.014, 3); });
      lens(v, 1, () => {
        poly([[-1500, 1100], [-1500, 254], [-100, 246], [120, 258], [300, 250], [560, 258], [1900, 246], [1900, 1100]], '#14324c'); for (let n = 0; n < 22; n++) { const x = -260 + n * 44, h = 26 + RN[n] * 34, q = Math.sin(now * 0.9 + n) * 7; limb([[x, 258], [x + q * 0.4, 258 - h / 2], [x + q, 258 - h]], '#1f5a5c', 5); }
        const fall = (d, y1) => { const u = cl((s - d) / 5.2); return lerp(-190, y1, u); };
        { const y = fall(0, 216); wheel(142 + Math.sin(y * 0.03) * 12, y, 27, y * 0.012, 0.9); } { const y = fall(0.7, 232); wheel(300 + Math.sin(y * 0.03 + 2) * 10, y, 19, -y * 0.014, 0.8); }
        { const y = fall(0.3, 224); put(228 + Math.sin(y * 0.025) * 9, y, 1, () => { limb([[-46, 0], [40, 0]], '#c9a26a', 3.4); poly([[40, -4], [58, 0], [40, 4]], '#dfe6ec'); }, 0.5 + Math.sin(y * 0.02) * 0.25); }
        { const y = fall(1.1, 236); put(84 + Math.sin(y * 0.03 + 1) * 10, y, 1, () => { g.beginPath(); g.moveTo(-15, 20); g.lineTo(-15, -8); g.arc(0, -8, 15, Math.PI, 0); g.lineTo(15, 20); g.closePath(); g.fillStyle = '#b8433a'; g.fill(); box(-15, 2, 30, 5, '#e0a040'); }, Math.sin(y * 0.02) * 0.5 - 0.5); } { const y = fall(1.5, 238); put(352, y, 0.9, () => { poly([[-26, 12], [-30, -2], [12, -2], [22, -38], [30, -38], [28, 12]], '#c98a3c'); limb([[12, -2], [23, -36], [-6, -20], [-28, -2]], '#8c3a34', 3); }, 0.35); }
        for (let n = 0; n < 26; n++) { const q = (((now * (0.14 + RN[n] * 0.12) + RN[n + 30]) % 1) + 1) % 1; oval(60 + RN[n + 60] * 300 + Math.sin(q * 9 + n) * 5, 240 - q * 340, 1.6 + RN[n + 90] * 2.6, 1.6 + RN[n + 90] * 2.6, `rgba(220,242,246,${0.5 * Math.sin(Math.PI * q)})`); }
      });
    },
    /** 歌里唱的前路：别人的城，尽头一座山 */
    land({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#a8a4a8', '#98907f'], y: 196 });
      lens(v, 1, () => {
        // 山
        poly([[600, 236], [700, 176], [770, 138], [830, 92], [876, 84], [930, 104], [1000, 158], [1110, 236]], '#7f9a68'); poly([[876, 84], [930, 104], [1000, 158], [1110, 236], [930, 236], [900, 150]], '#66835a'); for (const [x, y, k] of [[742, 190, 0.7], [800, 160, 0.6], [958, 176, 0.7], [1010, 210, 0.8], [690, 214, 0.7], [900, 196, 0.7]]) bush(x, y, k, '#56774c');
        if (p.beam) above(866, 110, p.beam, now);
        if (p.grow > 0.01) { const u = p.grow; put(870, 86, 1, () => { limb([[0, 2], [1, -46 * u]], '#6d4a34', 5 * u + 1.4); for (const [e, y, l] of [[-1, 0.5, 20], [1, 0.62, 22], [-1, 0.8, 16], [1, 0.95, 15]]) { const q = ramp(u, y * 0.5, y * 0.5 + 0.4); limb([[0.5, -46 * u * y], [e * l * q, -46 * u * y - 12 * q]], '#6d4a34', 2.6); oval(e * l * q, -46 * u * y - 14 * q, 13 * q, 10 * q, e > 0 ? '#5a9a58' : '#4c8a50'); } oval(1, -50 * u - 6 * u, 17 * u, 14 * u, '#6bab62'); for (const e of [-1, 0, 1]) limb([[0, 1], [e * 12 * u, 5 + (e ? 1 : 4) * u]], '#6d4a34', 2.4); }); }
        flat(228, '#d6b680'); poly([[-1600, 238], [1900, 238], [1900, 262], [-1600, 262]], '#ecd4a2');
        // 三座有墙的城，墙头站着人
        [[250, 0], [404, 1], [546, 2]].forEach(([x, i]) => { const c = ['#c9a47c', '#d8bd92', '#c2a088'][i], d = ['#a8835e', '#b99b70', '#a07f6a'][i]; for (let n = 0; n < 4; n++) box(x - 52 + n * 27, 140 + RN[n + i * 5] * 14, 24, 60, n % 2 ? c : d); box(x - 64, 172, 128, 58, c); for (let n = 0; n < 8; n++) box(x - 64 + n * 17, 165, 9, 8, c); box(x - 12, 196, 24, 34, '#4a352c', 3); box(x + 40, 172, 24, 58, d); for (let n = 0; n < 3; n++) { const q = Math.sin(now * 34 + n * 2 + i) * 1.3 * p.shake, X = x - 42 + n * 38; put(X + q, 172, 0.42, () => { person(['soldier', 'man', 'soldier'][n], 0, 0, { face: -1, h1: [12, -62], h2: [6, -66], nod: 0.12, lean: -0.08 * p.shake }); }); limb([[X - 6 + q, 174], [X - 8 + q * 2, 118]], '#d8b777', 1.5); } });
        // 走过去的百姓
        for (let n = 0; n < 15; n++) { const x = p.hx - n * 23, k = 0.42 + (n % 3) * 0.05; mini(x, 246 + (n % 3) * 5, k, n, { step: now * 5 + n }); } sheep(p.hx - 356, 254, 0.7, now); person('mosesold', p.hx + 30, 254, { k: 0.56, step: now * 5 }); staff(p.hx + 39, 254, 52); 
      });
    },
    /** 米利暗和女人们；摩西站在左边人群边上 */
    dance({ s, now, p, B }) {
      const v = cam(p, now); beach(v, now, 0.4 + p.arms * 0.6);
      const beat = Math.max(0, Math.sin(now * 4.4)) ** 3, W = p.women, U = p.up;
      lens(v, 1, () => {
        const girl = (who, x, y, n, dx) => { const u = ramp(W, n * 0.1, 0.5 + n * 0.1); if (W < 0.02) return; const X = x + (1 - u) * dx, hop = Math.abs(Math.sin(now * 4.4 + n)) * 5 * u, a = p.arms; const f = n % 2 ? -1 : 1, hy = lerp(-76, -108, a) + Math.sin(now * 4.4 + n) * 3, bx = f * 24; person(who, X, y - hop, { face: f, step: now * 4.4 + n, lean: Math.sin(now * 2.2 + n) * 0.1, h1: [20 - beat * 4, hy + 8], h2: [16, hy], nod: -0.15 }); drum(X + bx, y - hop + hy - 2, 0.85, beat); };
        girl('leah', 90, 236, 1, -240); girl('rachel', 340, 236, 2, 260); girl('woman2', 20, 246, 3, -240); girl('ruth', 396, 248, 4, 260); girl('woman', 146, 250, 5, -300); girl('hannah', 292, 252, 6, 300);
        const hop = Math.abs(Math.sin(now * 2.2)) * 3 * W; person('miriam', 214, 244 - hop, { step: W > 0.5 ? now * 4.4 : null, nod: -0.25 * U, h2: [lerp(22, 14, U), lerp(-66, -114, U)], h1: [lerp(36, 32, U) - beat * lerp(8, 10, U), lerp(-86, -104, U) + beat * 3] }); drum(214 + lerp(25, 17, U), 244 - hop + lerp(-80, -128, U), 1, beat); if (B.p.z > 2.5) { const q = (((now * 4.4) / TAU - 0.25) % 1 + 1) % 1; fade(0.8 * (1 - q) ** 2, () => { for (let n = 0; n < 7; n++) { const a = -1.3 + n * 0.43, r = 20 + q * 8; limb([[242 + Math.cos(a) * r, 164 + Math.sin(a) * r], [242 + Math.cos(a) * (r + 6), 164 + Math.sin(a) * (r + 6)]], '#fff3cc', 2); } }); }
        person('mosesold', -92, 246, { nod: 0.05, h1: [16, -56], breath: Math.sin(now * 1.4) * 0.8 }); staff(-76, 246, 98); person('aaron', -140, 244, { h1: [22, -70 + beat * 4], h2: [20, -74 - beat * 3] });
      });
    },
    /** 很多年前：芦苇里的篮子，远处一个女孩 */
    nile({ now, p }) {
      const v = cam(p, now); wash(['#7f8fb4', '#d9b8a8', '#f3dcb0']); lens(v, 0.3, () => { ridge(168, 10, '#c9ac8a', 0.012, 1); }); lens(v, 0.6, () => { flat(168, '#b7a468'); for (const x of [-140, -30, 60, 350, 460, 560]) palm(x, 180, 0.6, now); });
      lens(v, 1, () => {
        poly([[-1500, 186], [70, 184], [150, 190], [240, 196], [1900, 192], [1900, 1100], [-1500, 1100]], '#8f9a56'); poly([[-1500, 212], [90, 208], [180, 214], [1900, 206], [1900, 1100], [-1500, 1100]], '#4f93ab'); for (let n = 0; n < 16; n++) { const x = -160 + n * 50 + Math.sin(now * 0.7 + n) * 6, y = 222 + (n % 4) * 14; limb([[x, y], [x + 24, y]], 'rgba(230,246,246,.5)', 2); }
        const reed = (x, y, h, n) => { const q = Math.sin(now * 0.9 + n) * 4; limb([[x, y], [x + q * 0.4, y - h / 2], [x + q, y - h]], n % 2 ? '#5d7f42' : '#48693a', 4); oval(x + q, y - h - 6, 3.6, 9, '#8a5a34'); };
        for (let n = 0; n < 9; n++) reed(196 + n * 15, 226, 62 + RN[n] * 30, n);
        person('girl', 96, 208, { k: 0.72, lean: 0.2, nod: 0.1, h1: [16, -62], h2: [12, -78], breath: Math.sin(now * 1.6) }); for (let n = 0; n < 6; n++) reed(104 + n * 9, 218, 36 + RN[n + 9] * 14, n + 3);
        const b = Math.sin(now * 1.3) * 2; put(262, 236 + b, 1, () => { oval(0, 6, 36, 5, 'rgba(30,70,96,.45)'); poly([[-29, -24], [29, -24], [25, -31], [-25, -31]], '#5a3f2a'); oval(5, -26, 18, 6.4, '#f3e8cc'); oval(-13, -28, 6.8, 6.8, '#b57c55'); oval(-14, -32.4, 5.2, 3, '#2a1a18'); poly([[-30, -24], [30, -24], [25, 4], [-25, 4]], '#c9a75c'); for (let r = 0; r < 4; r++) for (let n = 0; n < 8; n++) box(-27 + n * 6.8 + (r % 2) * 3.2, -23 + r * 5.6, 3.6, 3, '#a5843f', 1); poly([[-28.6, -16], [28.6, -16], [25, 5], [-25, 5]], '#3a2a28'); limb([[-25, -10], [23, -10]], 'rgba(200,170,150,.3)', 1.6); put(-28, -24, 1, () => { poly([[-3, 0], [8, -7], [28, -10], [48, -7], [59, 0]], '#d8b769'); limb([[-3, 0], [59, 0]], '#a5843f', 3); }, -1.75); }, Math.sin(now * 1.1) * 0.04);
        for (let n = 0; n < 7; n++) reed(300 + n * 13, 252, 60 + RN[n + 20] * 26, n + 5); for (let n = 0; n < 4; n++) reed(196 + n * 9, 256, 34 + RN[n] * 12, n);
      });
    },
    /** 走在旷野里：第一天孩子跑在前头，第三天鼓挂在驴背上 */
    march({ now, p, B }) {
      const day = B.p.day, hot = day > 2 ? 0.9 : 0, sp = day > 2 ? 0.55 : 1, v = cam(p, now); desert(v, now, hot, now * sp);
      lens(v, 1, () => {
        const st = now * 5 * sp, sad = day > 2 ? 0.34 : 0; for (let n = 0; n < 20; n++) mini(-90 - n * 24, 226 + (n % 3) * 7, 0.6 + (n % 3) * 0.07, n, { step: st + n }); sheep(200, 226, 0.8, now, '#f2ead9', 1, sad * 2); sheep(230, 228, 0.8, now + 2, '#dccfb8', 1, sad * 2);
        person('man2', -30, 236, { step: st + 2, nod: sad, lean: 0.06 + sad * 0.6, h1: [20, -60 + sad * 30] }); person('miriam', 40, 240, { step: st + 1, nod: sad * 1.3, lean: 0.04 + sad * 0.4 });
        donkey(112, 242, 1.25, now * sp, { load: 1, go: 1 }); if (day > 2) { const q = Math.sin(st) * 2; limb([[110, 190], [118, 206]], '#5a3a28', 2); drum(120 + q * 0.4, 216, 0.9); limb([[94, 190], [92, 202]], '#5a3a28', 2); drum(94 + q * 0.4, 212, 0.8); }
        person('woman', 172, 246, { step: st, nod: sad * 1.2, lean: 0.05 + sad * 0.5, h1: [20, -44] }); if (day > 2) person('child', 194, 247, { k: 0.62, step: st + 1, nod: 0.5, lean: 0.2, h2: [-18, -66] }); person('aaron', 238, 240, { step: st + 3, nod: sad, lean: 0.04 + sad * 0.4 });
        person('mosesold', 300, 244, { step: st + 2, nod: sad * 0.6, h1: [18, -58] }); staff(318, 244, 96 - 0);
        if (p.kids > 0.5) [[352, 246, 0.62], [384, 240, 0.56], [334, 254, 0.58]].forEach(([x, y, k], n) => person('child', x + Math.sin(now * 0.9 + n * 2) * 7, y - Math.abs(Math.sin(now * 8 + n)) * 3, { k, step: now * 8 + n, lean: 0.18, h1: [22, -86 + Math.sin(now * 5 + n) * 8], h2: [-18, -58] }));
      });
      if (hot) S.dust(246, now, 0.12);
    },
    /** 最后一滴水 */
    skin({ now, p }) {
      const v = cam(p, now); desert(v, now, 0.55, 0); lens(v, 1, () => {
        rock(300, 240, 2.6, '#b08c68', '#92704e'); rock(120, 236, 1.4, '#b08c68', '#92704e'); oval(200, 242, 70, 6, 'rgba(110,70,40,.3)');
        person('woman', 172, 240, { sit: 1, seat: 24, lean: 0.36, nod: 0.25, h1: [50, -70], h2: [46, -82] }); person('child', 226, 242, { k: 0.78, face: -1, sit: 1, seat: 12, nod: -0.6, lean: -0.04, h1: [18, -24], h2: [12, -20] });
        // 皮袋倒过来，嘴朝下
        put(221, 158, 1, () => { poly([[-9, -14], [8, -16], [13, -2], [8, 10], [3, 17], [-1, 17], [-6, 10], [-12, -2]], '#8a5a3a'); poly([[2, -15], [8, -16], [13, -2], [8, 10], [3, 17]], '#6d4530'); limb([[-1.6, 14], [4, 14]], '#e0b478', 3); }, 0.12); const u = (((now * 0.42) % 1) + 1) % 1, gx = 220; if (u < 0.55) oval(gx, 178 + u * 2, 1.2 + u * 2.4, 1.4 + u * 3.6, '#bfe4ee'); else { const f = (u - 0.55) / 0.45; oval(gx + f * 3, 181 + f * f * 30, 2, 3.2, `rgba(191,228,238,${1 - f * 0.4})`); }
      });
    },
    /** 玛拉的水 */
    marah({ s, now, p, B }) {
      const v = cam(p, now), run = B.p.run ? 1 - ramp(s, 0.2, 4) : 0; desert(v, now, 0.35 * (1 - p.sweet), 0, 214); lens(v, 0.7, () => { for (const [x, k] of [[-60, 1], [120, 0.7], [420, 1.2], [560, 0.8]]) rock(x, 222, k * 1.4, '#b08c68', '#92704e'); });
      if (p.beam) lens(v, 1, () => above(150, 210, p.beam, now, '255,248,220'));
      lens(v, 1, () => {
        const lk = p.look, al = p.all;
        // 水边对面的人
        for (let n = 0; n < 17; n++) { const x = 130 + n * 21 - run * 330, y = 214 + (n % 3) * 3; mini(x, y - al * 0, 0.5 + (n % 3) * 0.05, n, { face: lk > 0.5 ? -1 : 1, step: run > 0.02 ? now * 9 + n : null }); } for (let n = 0; n < 14; n++) mini(-60 - n * 24 - run * 200, 222 + (n % 3) * 6, 0.58, n + 4, { step: run > 0.02 ? now * 9 + n : null });
        const C = mix('#7c7443', '#52a9c4', p.sweet); pool(268, 240, 96, 15, C, now, 0.4 + p.sweet * 0.6); if (p.sweet < 0.5) fade(1 - p.sweet * 2, () => { for (let n = 0; n < 9; n++) oval(192 + n * 18, 236 + RN[n] * 10, 5, 1.8, 'rgba(96,104,50,.7)'); }); if (p.sweet > 0.2) { glow(268, 238, 110, 0.35 * p.sweet, '200,240,250'); for (let n = 0; n < 8; n++) { const q = Math.max(0, Math.sin(now * 2 + n * 2.3)); oval(198 + n * 20, 234 + RN[n + 5] * 12, 2 * q, 2 * q, `rgba(255,255,255,${0.9 * p.sweet})`); } }
        // 木头：扔出去、落水、漂着
        const tx = B.p.toss ? cl((s - 1.7) / 0.9) : p.wood > 0.02 ? 1 : 0, thr = B.p.toss && s < 1.7; if (B.p.toss && s >= 1.7 && tx < 1) log(lerp(152, 268, tx), lerp(150, 236, tx) - Math.sin(tx * Math.PI) * 46, tx * 3.1 + 0.3, 0.9); if ((B.p.toss && tx >= 1) || (!B.p.toss && p.wood > 0.02)) { const rs = B.p.toss ? s - 2.6 : now; log(268, 237 + Math.sin(now * 1.6) * 1.2, 0.06, 0.85); oval(268, 243, 30, 3, C); for (let n = 0; n < 4; n++) { const q = B.p.toss ? cl(rs / 2 - n * 0.14) : (((now * 0.24 + n / 4) % 1) + 1) % 1; if (q > 0 && q < 1) { g.beginPath(); g.ellipse(268, 240, 24 + q * 66, 4 + q * 10, 0, 0, TAU); g.strokeStyle = `rgba(244,250,246,${0.8 * (1 - q)})`; g.lineWidth = 2; g.stroke(); } } if (B.p.toss && rs < 1.1) for (let n = 0; n < 16; n++) { const a = -0.3 - RN[n] * 2.5, d = rs * (60 + RN[n + 20] * 70); oval(268 + Math.cos(a) * d, 236 + Math.sin(a) * d + rs * rs * 120, 3.4, 4.6, mix('#b9b27a', '#ffffff', 0.4)); } }
        // 右边那几个人：看着摩西；后来也趴下去喝
        const bw = (who, x, y, b, o) => E.bowing(who, x, y, b, o); person('brother2', 408 - run * 300, 236, { face: -1, step: run > 0.02 ? now * 9 : null, h1: lk > 0.5 ? [22, -52] : null, nod: 0.05 }); bw('woman2', 388 - run * 300, 254, al * 0.92, { face: -1 });
        // 孩子
        const kb = p.kid, kd = Math.sin(now * 5) * 0.03; if (kb < 0.04) { person('child', 352 - run * 250, 256, { k: 0.64, face: -1, step: run > 0.02 ? now * 10 : null, nod: 0.1 }); } else put(352, 256, 1, () => bw('child', 0, 0, kb * (0.97 + kd), { k: 0.64, face: -1 }));
        if (al > 0.05) fade(1, () => { sheep(lerp(520, 372, al), 226, 0.95, now, '#f2ead9', -1, al); sheep(lerp(560, 330, al), 222, 0.85, now + 2, '#dccfb8', -1, al); });
        // 第一个跑到的人：趴下、喝、吐
        const d = Math.max(p.down, al * 0.95), sp = p.spit, dx = 150 + (B.p.mx > 100 ? -44 : 0) * 0; const fx = B.p.mx > 100 ? 196 : 158; if (B.p.mx < 100) { if (sp > 0.03) { person('man', fx, 246, { sit: 1, seat: 20, lean: lerp(1.2, 0.5, sp), nod: 0.5, h1: [34, -52], h2: [36, -20] }); for (let n = 0; n < 12; n++) { const q = (((now * 0.8 + n / 12) % 1) + 1) % 1; oval(fx + 40 + q * (10 + RN[n] * 18), 206 + q * q * 34, 2.4, 3.2, `rgba(190,190,120,${sp * Math.sin(Math.PI * q) * 0.9})`); } } else E.bowing('man', fx - run * 230, 246, d, { face: d < 0.04 && lk > 0.5 ? -1 : 1, step: run > 0.02 ? now * 9 : null, lean: run > 0.02 ? 0.25 : 0, h1: lk > 0.5 ? [16, -50] : null }); }
        else E.bowing('man', lerp(80, 178, al), 260, ramp(al, 0.5, 1) * 0.95, { step: gait('mm', al * 100) });
        // 摩西
        const mx = p.mx, si = p.sit, m = gait('marah', mx + (run > 0.02 ? 0 : 0)), hold = thr ? 1 : 0; if (hold) log(mx + 22, 246 - lerp(74, 106, ramp(s, 0.8, 1.6)), 0.3, 0.9); person('mosesold', mx, 248, { step: m ?? (run > 0.02 ? now * 5 : null), sit: si, seat: lerp(47, 20, si), lean: 0.5 * si + (B.p.toss ? 0.18 * ramp(s, 1.5, 1.9) : 0), nod: lerp(p.beam > 0.3 ? -0.3 : lk * 0.12, 0.3, si), h1: hold ? [30, lerp(-74, -106, ramp(s, 0.8, 1.6))] : B.p.toss ? [40, -84] : si > 0.3 ? [lerp(8, 40, si), lerp(-40, -26 + Math.sin(now * 1.2), si)] : [16, -50], h2: hold ? [14, lerp(-70, -104, ramp(s, 0.8, 1.6))] : B.p.toss ? [30, -78] : si > 0.3 ? [lerp(-5, 36, si), lerp(-40, -24 + Math.sin(now * 1.2), si)] : null, breath: Math.sin(now * 1.6) * 0.8 }); if (si > 0.6) { oval(mx + 40, 222 + Math.sin(now * 1.2), 6, 2.2, '#bfe9f2'); const q = (((now * 0.7) % 1) + 1) % 1; oval(mx + 41, 225 + q * 14, 1.6, 2.6, `rgba(191,233,242,${1 - q})`); }
      });
    },
    /** 没有人的地方：他呼求，光落在一块木头上 */
    alone({ now, p }) {
      const v = cam(p, now); desert(v, now, 0.45, 0); lens(v, 0.7, () => { rock(60, 232, 3.6, '#a98764', '#8a694a'); rock(396, 236, 4.2, '#a98764', '#8a694a'); }); if (p.beam) lens(v, 1, () => above(p.bx, 226, p.beam, now));
      lens(v, 1, () => {
        const c = p.cry, gt = p.got, st = gait('alone', p.mx); rock(110, 246, 1.1, '#b08c68', '#92704e'); if (gt < 0.72) { glow(306, 238, 60, 0.6 * p.beam); log(306, 242, 0.04, 1); }
        const near = ramp(p.mx, 262, 288), carry = gt >= 0.72; person('mosesold', p.mx, 246, { face: 1, step: st, sit: c > 0.02 && gt < 0.05 ? Math.min(1, c * 1.2) : 0, seat: 24, lean: near * 0.8 * (carry ? lerp(1, 0.35, ramp(gt, 0.72, 1)) : 1), nod: lerp(0, -0.45, c), h1: c > 0.3 ? [26, -88 + Math.sin(now * 1.5) * 2] : near > 0.2 ? [36, carry ? -42 : -20] : [22, -56], h2: c > 0.3 ? [16, -92] : near > 0.2 ? [28, carry ? -40 : -18] : null, breath: Math.sin(now * 1.8) }); if (carry) log(p.mx + 40, 246 - lerp(22, 38, ramp(gt, 0.72, 1)), lerp(0.04, 0.42, ramp(gt, 0.72, 1)), 1);
      });
    },
    /** 以琳：泉水和棕榈树 */
    elim({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b7a08c', '#c0a274'], y: 196 });
      lens(v, 0.6, () => { flat(204, '#cdb57a'); for (let n = 0; n < 26; n++) palm(-420 + n * 48 + RN[n] * 20, 210 + (n % 3) * 4, 0.62 + RN[n + 7] * 0.2, now + n); });
      lens(v, 1, () => {
        flat(222, '#b9b468'); flat(262, '#a8a65a'); for (let n = 0; n < 14; n++) bush(-420 + n * 86, 226 + (n % 3) * 4, 0.5, '#7f9a54');
        [[-60, 0], [70, 1], [330, 2], [470, 3]].forEach(([x, n]) => { const u = ramp(p.tents, n * 0.16, 0.45 + n * 0.16); if (u > 0.02) { g.save(); g.translate(x, 232); g.scale(1, u); tent(0, 0, 0.92, 0, ['#4a3a40', '#6a4a3e', '#4a3a40', '#5a4a52'][n], ['#352a32', '#4d352e', '#352a32', '#42363e'][n]); g.restore(); } });
        for (const [x, y, k] of [[-150, 232, 1.2], [6, 238, 1.35], [140, 234, 1.25], [390, 236, 1.35], [540, 234, 1.2]]) palm(x, y, k, now + x);
        // 泉：一股一股从石头间流出来，汇成一条水
        poly([[-300, 258], [160, 250], [300, 252], [700, 260], [1900, 262], [1900, 276], [700, 274], [300, 268], [160, 266], [-300, 270], [-1600, 274], [-1600, 262]], '#56aac2'); for (const [x, y] of [[-190, 252], [60, 246], [196, 244], [352, 246], [450, 250], [600, 252]]) { rock(x, y, 0.8, '#a8988a', '#8a7a6e'); limb([[x + 10, y - 9], [x + 15, y], [x + 17, y + 8]], '#8fd0de', 5); limb([[x + 11, y - 8], [x + 16, y + 7]], '#dff4f6', 1.8); for (let n = 0; n < 3; n++) { const q = (((now * 0.7 + n / 3) % 1) + 1) % 1; g.beginPath(); g.ellipse(x + 17, y + 11, 3 + q * 15, 1 + q * 3, 0, 0, TAU); g.strokeStyle = `rgba(236,250,250,${0.8 * (1 - q)})`; g.lineWidth = 1.6; g.stroke(); } } for (let n = 0; n < 16; n++) { const x = -300 + n * 60 + Math.sin(now * 0.8 + n) * 8; limb([[x, 262 + (n % 2) * 4], [x + 26, 262 + (n % 2) * 4]], 'rgba(236,250,250,.6)', 1.8); }
        // 人
        if (p.tents > 0.1) { person('miriam', 420, 246, { face: -1, h1: [30 + Math.sin(now * 4) * 3, -78], h2: [22, -66] }); drum(396, 168, 0.95); person('man2', 128, 244, { face: -1, h1: [30, -74], h2: [26, -60], lean: 0.12 }); }
        else { for (let n = 0; n < 13; n++) mini(-30 - n * 25, 236 + (n % 3) * 4, 0.6, n, { step: now * 5 + n }); person('woman', 330, 248, { face: -1, h1: [18, -44] }); }
        if (p.run > 0.02) { const a = now * 2.3, x = 74 + Math.cos(a) * 78, y = 242 + Math.sin(a) * 7; person('child', x, y, { k: 0.66, face: Math.sin(a) > 0 ? -1 : 1, step: now * 9, lean: 0.2, h1: [30, -70] }); if (Math.sin(a) < 0) palm(6, 238, 1.35, now + 6), palm(140, 234, 1.25, now + 140); }
        const f = p.feet; if (f > 0.02) { rock(222, 258, 1.4, '#a8988a', '#8a7a6e'); person('mosesold', 222, 264, { sit: 1, seat: 32, lean: -0.05, nod: 0.12, h1: [18, -44], h2: [-14, -34], breath: Math.sin(now * 1.1) * 1.4 }); poly([[230, 257], [272, 257], [272, 268], [230, 268]], 'rgba(86,170,194,.72)'); for (let n = 0; n < 3; n++) { const q = (((now * 0.5 + n / 3) % 1) + 1) % 1; g.beginPath(); g.ellipse(250, 260, 6 + q * 26, 1 + q * 5, 0, 0, TAU); g.strokeStyle = `rgba(236,250,250,${0.8 * (1 - q)})`; g.lineWidth = 1.6; g.stroke(); } for (const x of [180, 192]) { oval(x, 257, 6, 2.4, '#7a4a2c'); limb([[x - 2, 256], [x + 1, 252], [x + 3, 256]], '#a8683f', 1.6); } } else if (p.tents < 0.1) { person('mosesold', 264, 250, { step: null, h1: [18, -58] }); staff(282, 250, 98); }
      });
    },
    /** 粮袋：手伸进去，快摸到底了 */
    sack({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 150, 15], hills: ['#8a6a7a', '#6f5a58'], y: 200 }); lens(v, 0.6, () => { flat(206, '#8f8450'); for (const x of [-120, 0, 330, 420, 520]) palm(x, 212, 0.9, now + x); }); lens(v, 0.85, () => { tent(420, 232, 1.2, 0.6); tent(-90, 232, 1.1, 0.5); });
      lens(v, 1, () => { flat(228, '#a08a58'); flat(258, '#8f7a4c'); oval(206, 246, 80, 6, 'rgba(70,44,40,.35)'); E.sack(300, 244, 0.9, { full: 0 }); const q = Math.sin(now * 1.1) * 2; person('woman', 170, 246, { sit: 1, seat: 24, lean: 0.34, nod: 0.5, h1: [50, -32 + q * 0.6], h2: [38, -26] }); poly([[204, 248], [200, 230], [207, 219], [246, 219], [253, 231], [249, 248]], '#b8925e'); poly([[236, 248], [240, 220], [246, 219], [253, 231], [249, 248]], '#987445'); oval(226, 219, 20, 5.4, '#4f3622'); for (let n = 0; n < 5; n++) oval(217 + n * 4.6, 221 + (n % 2), 1.8, 1.1, '#e2b95c'); limb([[206, 219], [213, 224], [226, 225.4], [240, 224], [247, 219]], '#cfa66c', 4); limb([[211, 234], [219, 236]], 'rgba(90,60,36,.35)', 1.6); limb([[222, 241], [231, 240]], 'rgba(90,60,36,.35)', 1.6); for (let n = 0; n < 6; n++) oval(252 + n * 5, 249 + (n % 2) * 2, 1.9, 1.2, '#e2b95c'); person('child', 272, 248, { k: 0.66, face: -1, sit: 1, seat: 12, nod: 0.25, h1: [22, -30], h2: [16, -24] }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
