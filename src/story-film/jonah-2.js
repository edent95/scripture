// 《约拿书》第 2 章，「讲成故事」的写法：黑漆漆的鱼肚子里，约拿第一次开口；他一句一句说回落水的那一天，最后被吐在旱地上。
// 人物长相与布景在 bible-stage.js。m 是约拿在鱼肚子里的姿势；祷告里说到的画面（海草、山根、门闩）各有一个布景。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';

const START = {
  belly: { cx: 200, cy: 150, z: 1.1, m: 0, lit: 0.3 },
  sea: { cx: 200, cy: 140, z: 1, up: 0, call: 0 },
  hands: { cx: 200, cy: 150, z: 1.5, go: 0 },
  sink: { cx: 200, cy: 100, z: 1.3, d: 0 },
  waves: { cx: 200, cy: 150, z: 1.4, d: 0 },
  silver: { cx: 200, cy: 90, z: 1.1 },
  temple: { cx: 200, cy: 190, z: 0.8, near: 0 },
  weeds: { cx: 200, cy: 150, z: 1.2, wrap: 0 },
  roots: { cx: 200, cy: -190, z: 0.66, d: 0 },
  down: { cx: -150, cy: -70, z: 1.2, t: 0 },
  gate: { cx: 200, cy: 150, z: 1.2, shut: 0 },
  rise: { cx: 200, cy: 190, z: 1.3, u: 0 },
  limp: { cx: 200, cy: 150, z: 1.6 },
  prayer: { cx: 200, cy: 300, z: 1.3, u: 0 },
  idol: { cx: 200, cy: 150, z: 1.3 },
  shore: { cx: 170, cy: 150, z: 0.95, m: 0, call: 0 },
};
export const BEATS = chain(START, [
  ['约拿以为自己已经死了', 'belly', 7, { m: 0, lit: 0.16, cx: 190, cy: 200, z: 1.7 }],
  ['四周全是黑的', 'belly', 8, { m: 0, lit: 0.22, cx: 200, cy: 140, z: 0.85 }],
  ['他伸手去摸', 'belly', 6, { m: 1, lit: 0.42, cx: 262, cy: 172, z: 2.7 }],
  ['耶和华安排了一条大鱼', 'sea', 8, { cx: 200, cy: 140, z: 0.72 }],
  ['外面天亮了，又黑了', 'sea', 9, { cx: 250, cy: 96, z: 0.62 }],
  ['船长叫他求告的时候', 'belly', 6, { m: 2, lit: 0.4, cx: 196, cy: 176, z: 1.9 }],
  ['现在，他跪了下来', 'belly', 7, { m: 3, lit: 0.6, cx: 204, cy: 168, z: 1.4 }],
  ['我在急难中向耶和华呼求', 'belly', 6, { m: 3, lit: 0.65, cx: 214, cy: 160, z: 2.6 }],
  ['他闭上眼睛', 'sink', 8, { d: 1, cx: 200, cy: 170, z: 1.05 }],
  ['抬起他的，是水手的手', 'hands', 6, { go: 1, cx: 200, cy: 120, z: 1.25 }],
  ['船底在他头顶上', 'waves', 8, { d: 1, cx: 200, cy: 130, z: 0.8 }],
  ['我从你眼前被赶走了', 'belly', 6, { m: 6, lit: 0.42, cx: 180, cy: 150, z: 1.15 }],
  ['他付过船钱', 'silver', 7, { cx: 206, cy: 146, z: 1.7 }],
  ['可是我还要再望向你的圣殿', 'temple', 8, { cx: 200, cy: 130, z: 1.25, near: 1 }],
  ['他不知道圣殿在哪一边', 'belly', 7, { m: 4, lit: 0.7, cx: 214, cy: 156, z: 2.2 }],
  ['水围住我，一直淹到喉咙', 'weeds', 8, { wrap: 1, cx: 200, cy: 120, z: 1.9 }],
  ['他越扯，它们缠得越紧', 'weeds', 7, { wrap: 1.6, cx: 196, cy: 160, z: 1.1 }],
  ['我下到山的根基', 'roots', 9, { d: 1, cx: 200, cy: 320, z: 0.8 }],
  ['从家里到港口', 'down', 10, { t: 1, cx: 300, cy: 300, z: 1.2 }],
  ['地的门闩在我身后', 'gate', 8, { shut: 1, cx: 200, cy: 146, z: 0.85 }],
  ['然后，有什么从下面托住了他', 'rise', 8, { u: 1, cx: 200, cy: 130, z: 1.05 }],
  ['他想起自己最后一点力气', 'limp', 7, { cx: 214, cy: 120, z: 2.5 }],
  ['那时候他说不出话', 'prayer', 10, { u: 1, cx: 200, cy: -110, z: 0.95 }],
  ['约拿睁开眼睛', 'belly', 6, { m: 3, lit: 0.5, cx: 190, cy: 150, z: 1.05 }],
  ['有人把小木像紧紧抱在怀里', 'idol', 7, { cx: 206, cy: 162, z: 2 }],
  ['至于我', 'belly', 7, { m: 5, lit: 0.8, cx: 206, cy: 160, z: 1.6 }],
  ['他两只手是空的', 'belly', 6, { m: 5, lit: 0.8, cx: 232, cy: 170, z: 3.1 }],
  ['拯救是属于耶和华的', 'belly', 7, { m: 4, lit: 1, cx: 206, cy: 146, z: 1.25 }],
  ['说完，他安静下来', 'belly', 7, { m: 2, lit: 0.45, cx: 200, cy: 130, z: 0.8 }],
  ['耶和华对鱼说话', 'sea', 7, { call: 1, cx: 220, cy: 110, z: 0.85 }],
  ['鱼听了，掉过头', 'sea', 7, { call: 1, up: 1, cx: 260, cy: 70, z: 0.8 }],
  ['约拿脚下一斜', 'belly', 6, { m: 7, lit: 0.9, cx: 230, cy: 160, z: 1.15 }],
  ['鱼把约拿吐在了旱地上', 'shore', 7, { m: 0, cx: 228, cy: 162, z: 1.05 }],
  ['他趴在沙上', 'shore', 7, { m: 1, cx: 330, cy: 200, z: 2.4 }],
  ['他站起来，海草还挂在肩上', 'shore', 7, { m: 2, cx: 350, cy: 160, z: 1.6 }],
  ['去尼尼微的事', 'shore', 8, { m: 2, call: 1, cx: 390, cy: 120, z: 0.8 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, ridge, flat, sky, above, house, palm, bush, sea, ship, rain } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  const blob = (pts, c) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); };
  /** 四周暗下去，只有 (x, y) 一带看得见 */
  const veil = (x, y, r, a, c = '6,3,10') => { const q = g.createRadialGradient(x, y, r * 0.25, x, y, r); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${cl(a)})`); g.fillStyle = q; g.fillRect(-1600, -1400, 3600, 3400); };
  const bubbles = (x, y, h, now, n = 14, w = 50, a = 0.5) => { for (let i = 0; i < n; i++) { const t = mod(now * 0.15 + RN[i]); oval(x + (RN[i + 20] - 0.5) * w + Math.sin(now * 2 + i) * 4, y - t * h, 1.3 + RN[i + 40] * 2.8, 1.3 + RN[i + 40] * 2.8, `rgba(214,238,244,${a * Math.sin(Math.PI * cl(t * 0.9 + 0.1))})`); } };
  const deep = (cs = ['#2f7f9c', '#14456a', '#0a2140', '#050d20'], y0 = -100, y1 = 330) => wash(cs, y0, y1);
  const hullUp = (x, y, k) => put(x, y, k, () => poly([[-100, -14], [100, -18], [78, 14], [40, 24], [-50, 24], [-82, 10]], '#17324a'));
  /** 一条海草，从 (x, y) 长出来往上漂 */
  const weed = (x, y, h, now, c = '#3f7f5c', w = 6, n0 = 0) => { const q = []; for (let i = 0; i <= 12; i++) { const u = i / 12; q.push([x + Math.sin(now * 0.9 + u * 4 + n0) * 13 * u, y - h * u]); } limb(q, c, w); for (let i = 2; i < 12; i += 2) { const [a, b] = q[i], d = i % 4 ? 1 : -1; oval(a + d * w * 1.3, b - 2, w * 1.3, w * 0.55, c, -0.6 * d); } };
  /** 水里的约拿 */
  const floater = (x, y, k, now, r = 0, o = {}) => put(x, y, k, () => person('jonah', 0, 52, { step: 0.5 + Math.sin(now * 0.7) * 0.3, h1: [24, -66 + Math.sin(now) * 4], h2: [-20, -72 + Math.cos(now * 0.8) * 4], nod: -0.3, lean: -0.1, ...o }), r + Math.sin(now * 0.5) * 0.07);
  /** 大鱼，头朝右；open 张嘴 */
  const fish = (x, y, k, now, c, d, { f = 1, r = 0, open = 0, sp = 1.1 } = {}) => put(x, y, k, () => {
    const t = Math.sin(now * sp) * 9; poly([[-150, 0], [-206, -44 + t], [-190, t * 0.5], [-208, 40 + t], [-146, 14]], d);
    g.beginPath(); g.moveTo(-164, 4 + t * 0.3); g.bezierCurveTo(-90, -62, 60, -88, 142, -34 - open * 22); g.bezierCurveTo(168, -14 - open * 26, 166, 4 - open * 24, 152, 8 - open * 20); g.lineTo(76, 12); g.lineTo(lerp(146, 132, open), 26 + open * 30); g.bezierCurveTo(70, 72, -80, 48, -164, 4 + t * 0.3); g.fillStyle = c; g.fill();
    if (open > 0.02) poly([[152, 6 - open * 20], [70, 6], [lerp(146, 130, open), 25 + open * 28]], '#3a1c28');
    g.beginPath(); g.moveTo(lerp(152, 134, open), 20 + open * 34); g.bezierCurveTo(110, 30 + open * 14, 96, 20, 74, 14); g.bezierCurveTo(110, 44, 40, 56, -60, 40); g.bezierCurveTo(40, 66, 110, 58, lerp(148, 134, open), 27 + open * 32); g.closePath(); g.fillStyle = d; g.fill();
    for (let n = 0; n < 4; n++) limb([[96 - n * 26, 28 + n * 2 + open * 4], [60 - n * 28, 44]], c, 1.6);
    poly([[20, 30], [-10, 74 - t * 0.6], [48, 38]], d); poly([[-20, -58], [-54, -84], [-60, -48]], d); oval(108, -20 - open * 8, 4.4, 4.4, '#dfe9e6');
  }, r, f);
  const temple = (x, y, k, now) => put(x, y, k, () => { glow(0, -40, 150, 0.7, '255,222,150'); poly([[-190, 30], [-90, 0], [90, 0], [190, 30], [260, 80], [-260, 80]], '#8a7a5e'); for (let n = 0; n < 3; n++) box(-74 + n * 8, -6 - n * 5, 148 - n * 16, 6, n % 2 ? '#d9c290' : '#cbb27e'); box(-44, -84, 88, 68, '#f0dcae'); box(-50, -90, 100, 8, '#d9bd80'); box(20, -84, 24, 68, '#dcc490'); g.beginPath(); g.rect(-12, -56, 24, 40); g.fillStyle = '#ffeebd'; g.fill(); for (const u of [-28, 28]) { box(u - 4, -66, 8, 50, '#c98a45'); oval(u, -68, 7, 5, '#e0a75a'); } for (let n = 0; n < 6; n++) { const u = mod(now * 0.07 + n / 6); oval(-66 + Math.sin(u * 5 + n) * 6, -20 - u * 110, 5 + u * 10, 4 + u * 7, `rgba(255,246,224,${0.4 * (1 - u)})`); } });
  const rag = (x, y, now) => { limb([[x - 9, y - 80], [x - 3, y - 62], [x - 10, y - 40 + Math.sin(now) * 1.5]], '#3f7f5c', 4.6); limb([[x + 6, y - 82], [x + 10, y - 62], [x + 6, y - 52]], '#4f9468', 4); oval(x - 11, y - 52, 5, 2.4, '#3f7f5c', 0.6); oval(x + 12, y - 66, 5, 2.2, '#4f9468', -0.6); };

  return {
    /** 鱼肚子里：软的墙，跟着心跳一缩一缩 */
    belly({ s, now, p, B }) {
      const q = B.p, v = cam(p, now), t = mod(now / 2.6), beat = Math.exp(-t * 7) + 0.6 * Math.exp(-Math.abs(t - 0.16) * 18), slide = q.m === 7 ? ramp(s, 0.3, 4) : 0;
      wash(['#140910', '#1d0d16', '#140910']); lens(v, 1, () => { g.save(); g.translate(200, 200); g.rotate(slide * 0.28); g.translate(-200, -200);
        const wall = (y, dir, amp, c, o) => { const pts = [[-1500, y - dir * 1200]]; for (let x = -1500; x <= 1900; x += 22) pts.push([x, y + dir * (Math.sin(x * 0.016 + o) * amp + Math.sin(x * 0.041 + o * 2 + now * 0.5) * amp * 0.35 + beat * 5)]); pts.push([1900, y - dir * 1200]); blob(pts, c); };
        glow(200, 150, 330, 0.32 + beat * 0.22, '150,52,62'); wall(34, 1, 15, '#4a1f2a', 0); wall(8, 1, 14, '#331420', 2); wall(236, -1, 7, '#5a2832', 1); for (let n = 0; n < 26; n++) { const x = -420 + n * 48; g.beginPath(); g.moveTo(x, 20 + Math.sin(x * 0.016) * 12); g.quadraticCurveTo(x + 22 + Math.sin(n) * 9, 120, x + 4, 238); g.strokeStyle = `rgba(150,66,74,${0.2 + beat * 0.12})`; g.lineWidth = 7; g.stroke(); }
        poly([[298 + beat * 4, 20], [286 + beat * 5, 90], [292 + beat * 5, 150], [280 + beat * 4, 240], [420, 260], [420, 0]], '#6a2f3a'); for (let n = 0; n < 4; n++) limb([[300 + n * 24 + beat * 4, 40], [292 + n * 24 + beat * 4, 130], [296 + n * 24, 226]], '#54232e', 4);
        for (let n = 0; n < 6; n++) { const u = mod(now * 0.12 + n / 6); oval(60 + RN[n] * 300, 44 + u * u * 190, 1.8, 3, `rgba(190,214,226,${0.45 * (1 - u)})`); }
        if (slide) { const w = slide; glow(470, 170, 330 * w + 20, 0.9 * w, '225,244,255'); for (const [x, k, a] of [[250, 1.25, 0.28], [292, 1, 0.45], [330, 0.8, 0.95]]) { g.beginPath(); g.moveTo(x, 172); g.quadraticCurveTo(400, 172 - 90 * w * k, 900, 172 - 210 * w * k); g.lineTo(900, 172 + 190 * w * k); g.quadraticCurveTo(400, 172 + 84 * w * k, x, 172); g.fillStyle = `rgba(236,248,255,${a * w})`; g.fill(); } poly([[-300, 250], [900, 250], [900, 240 - 14 * w], [330, 236 - 4 * w]], `rgba(120,170,196,${0.75 * w})`); }
        const m = q.m, y = 236, br = Math.sin(now * 1.2) * 1.2, R = { rim: 0.55, rimC: '140,180,220' };
        if (m === 0) put(238, 224, 1, () => person('jonah', 0, 0, { ...R, rim: 0.3, breath: br + 1.2, h1: [16, -50], h2: [10, -44], step: 1 }), -Math.PI / 2 + 0.03);
        if (m === 1) person('jonah', 250, y, { ...R, sit: 0.75, seat: 18, lean: 0.22, nod: -0.05, h1: [38 + beat * 4, -66], h2: [14, -26] });
        if (m === 2) person('jonah', 190, y, { ...R, sit: 1, seat: 12, lean: 0.34, nod: 0.45, h1: [26, -24], h2: [22, -22] });
        if (m === 3) person('jonah', 196, y, { ...R, sit: 0.72, seat: 18, lean: 0.12, nod: 0.28, h1: [24, -54], h2: [22, -52], breath: br });
        if (m === 4) { const a = B.at.startsWith('他不') ? ramp(s, 1.4, 1.6) : 1; person('jonah', 200, y, { ...R, face: a > 0.5 ? 1 : -1, sit: 0.72, seat: 18, lean: -0.03, nod: lerp(0.35, -0.34, ramp(s, 1.6, 3.6)), h1: [22, -56], h2: [18, -52] }); }
        if (m === 5) person('jonah', 196, y, { ...R, sit: 0.72, seat: 18, lean: 0.08, nod: 0.22, h1: [36, -50 + br], h2: [31, -42 + br] });
        if (m === 6) person('jonah', 170, y, { ...R, face: -1, sit: 0.9, seat: 13, lean: 0.5, nod: 0.5, h1: [16, -48], h2: [12, -44] });
        if (m === 7) put(lerp(150, 330, ramp(s, 1, 4.4)), lerp(228, 222, slide), 1, () => person('jonah', 0, 0, { sit: 1, seat: 8, lean: -0.5, h1: [-22, -14], h2: [-26, -10], nod: 0.3 }), 0.1);
        g.restore(); if (!slide) veil(q.m === 1 ? 262 : 200, 180, lerp(150, 330, p.lit), lerp(0.97, 0.8, p.lit)); });
    },
    /** 从外面看：大鱼在深海里，头顶上天亮天黑 */
    sea({ s, now, p, B }) {
      const q = B.p, v = cam(p, now), day = B.at.startsWith('外面') ? 0.5 - 0.5 * Math.cos((s / B.dur) * TAU * 3) : 0.35; deep(['#17465f', '#0f3150', '#0a1f3c', '#050d20'], -160, 330); fade(day * 0.6, () => deep(['#8fd0d8', '#3a8fa8', '#14456a', '#050d20'], -160, 260));
      lens(v, 0.5, () => { glow(300, -110, 300, 0.25 + 0.65 * day, '226,246,240'); for (let n = 0; n < 7; n++) { const x = 60 + n * 74, w = Math.sin(now * 0.3 + n) * 14; poly([[x, -240], [x + 26, -240], [x + 110 + w, 520], [x - 40 + w, 520]], `rgba(214,240,240,${0.03 + 0.07 * day})`); } });
      lens(v, 0.6, () => ridge(330, 40, '#0b2038', 0.009, 2)); lens(v, 1, () => {
        const u = p.up, turn = lerp(1, -1, ramp(u, 0.1, 0.5)), r = -0.62 * ramp(u, 0.4, 0.9); if (p.call > 0.02) above(210, 170, p.call * 0.9, now, '214,240,255');
        for (let n = 0; n < 18; n++) { const x = mod(RN[n] + now * 0.012) * 900 - 240, y = 10 + RN[n + 30] * 90; put(x, y, 0.8, () => { oval(0, 0, 6, 2.4, '#5f95a8'); poly([[-5, 0], [-10, -3], [-10, 3]], '#5f95a8'); }); }
        const k = Math.max(0.1, Math.abs(turn)); g.save(); g.translate(200 + 60 * u, 170 - 70 * u + Math.sin(now * 0.6) * 4); g.rotate(turn < 0 ? -r : 0); g.scale((turn < 0 ? -1 : 1) * k, 1); fish(0, 0, 1.15, now, '#3a6f8c', '#27526e', { sp: u > 0.1 ? 2.6 : 1.1 }); g.restore();
        bubbles(200 + 60 * u, 120 - 60 * u, 190, now, 12, 120, 0.4); });
    },
    /** 水手的手松开了 */
    hands({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.8, 3.6); wash(['#1a2230', '#33424f', '#55666f']); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-300 + n * 120, 10 + (n % 3) * 34, 104, 30, n % 2 ? '#1f2733' : '#28323f'); });
      lens(v, 1, () => { for (const [x, y, r, c, w] of [[84, 92, 0.95, '#94603d', '#94603d'], [152, 66, 1.35, '#8f5a3a', '#8c3f3a'], [250, 66, 1.8, '#7d4d34', '#a8643e'], [320, 92, 2.2, '#a56b45', '#7a8f9a']]) put(x, y, 1, () => { limb([[-300, 0], [-30, 0]], w, 26); limb([[-34, 0], [0, 0]], c, 17); oval(8, 0, 13, 11, c); for (let n = 0; n < 4; n++) limb([[12, -8 + n * 5.4], [28, (-8 + n * 5.4) * (1 + 0.6 * u)]], c, 5); limb([[2, 8], [12, 18]], c, 5); }, r); const y = lerp(176, 330, u * u); put(256, y, 1.35, () => person('jonah', 0, 0, { h1: [20, -66], h2: [-14, -70], nod: -0.05 }), -Math.PI / 2 + 0.12); });
      rain(now, 0.35);
    },
    /** 沉进大海的心里，海流围着他转 */
    sink({ now, p }) {
      const v = cam(p, now); deep(['#4f9cb0', '#1f5f80', '#0d2c50', '#06122a']); lens(v, 1, () => { glow(200, -70, 220, 0.6, '226,246,244'); const y = lerp(40, 190, p.d); for (let n = 0; n < 15; n++) { const o = mod(now * 0.06 + RN[n]) * 900 - 330, h = y - 120 + n * 18, q = []; for (let j = 0; j <= 16; j++) { const x = o + j * 9, e = Math.exp(-(((x - 200) / 70) ** 2)); q.push([x, h + Math.sin(x * 0.03 + n) * 6 + Math.sign(h - y - 0.5) * 20 * e]); } limb(q, `rgba(170,216,226,${0.14 + (n % 3) * 0.07})`, 2 + (n % 3)); } floater(200, y, 1, now, 2.5 + p.d * 0.35); bubbles(200, y - 10, 180, now, 18, 70, 0.6); });
    },
    /** 浪从头上一层一层漫过去，船小得像叶子 */
    waves({ now, p }) {
      const v = cam(p, now); deep(['#3a7f98', '#1b5676', '#0c2b4c', '#050d20'], -60, 300); lens(v, 1, () => { box(-900, -400, 2200, 380, '#43525e'); for (let k = 0; k < 5; k++) { const pts = [[-900, -20 + k * 34]], c = ['#2f6f8a', '#286480', '#205673', '#194864', '#133a55'][k]; for (let x = -900; x <= 1300; x += 14) pts.push([x, -26 + k * 34 + Math.sin(x * 0.018 + now * (0.9 - k * 0.08) + k * 1.7) * (17 - k * 2)]); pts.push([1300, 900], [-900, 900]); blob(pts, c); if (k === 1) fade(1 - ramp(p.d, 0.72, 1), () => hullUp(210 - p.d * 10, -8 + p.d * 8, lerp(0.8, 0.12, p.d))); for (let n = 0; n < 9; n++) { const x = mod(n / 9 + now * 0.03 + k * 0.13) * 1000 - 300, y = -26 + k * 34 + Math.sin(x * 0.018 + now * (0.9 - k * 0.08) + k * 1.7) * (17 - k * 2) + 5; limb([[x - 16, y + 1], [x, y], [x + 16, y + 1]], `rgba(206,232,238,${0.3 - k * 0.045})`, 2.2); } } floater(200, 214, 0.72, now, 0.5); bubbles(206, 190, 130, now, 10, 30, 0.45); });
    },
    /** 付出去的银子，从他身边沉下去 */
    silver({ now, p }) {
      const v = cam(p, now); deep(['#1b5676', '#0f3556', '#081c38', '#040a18']); lens(v, 1, () => { glow(200, 40, 200, 0.35, '200,230,240'); floater(176, 160, 1.15, now, 0.18, { h1: [36, -72], nod: 0.25 }); for (let n = 0; n < 12; n++) { const t = mod(now * 0.07 + RN[n + 7]), x = 226 + (RN[n + 50] - 0.5) * 96 + Math.sin(now + n) * 5; put(x, 30 + t * 240, 1, () => { poly([[-6, 2], [-4, -4], [3, -5], [7, 0], [3, 5], [-3, 5]], '#dfe8ee'); poly([[0, 5], [3, -5], [7, 0], [3, 5]], '#a9b8c4'); }, now * 0.8 + n); if (n % 3 === 0) glow(x, 30 + t * 240, 18, 0.5, '226,240,250'); } });
    },
    /** 他想望的那座殿，远远的 */
    temple({ now, p }) {
      const v = cam(p, now); wash(['#0d1636', '#3a3f70', '#a8708a', '#f2c08a'], -140, 230); lens(v, 0.15, () => S.stars(0.6, now)); lens(v, 0.4, () => ridge(206, 26, '#5a5078', 0.01, 1)); lens(v, 0.8, () => { ridge(236, 34, '#6d6450', 0.007, 0.6); for (let n = 0; n < 13; n++) house(-90 + n * 48, 226 + (n % 3) * 9, 0.62, n % 2); temple(200, 176, 0.98, now); for (let n = 0; n < 6; n++) S.tree(40 + n * 66 + (n > 2 ? 30 : 0), 216, 0.32); });
      fade(1 - p.near, () => deep()); lens(v, 1, () => veil(200, 140, 330, 0.75, '6,14,34'));
    },
    /** 海草缠在头上 */
    weeds({ now, p }) {
      const v = cam(p, now), w = p.wrap, pull = w > 1 ? Math.max(0, 1 - Math.abs(w - 1.3) * 3.4) : 0; deep(['#1f6a70', '#124a58', '#0a2a40', '#050f20']); lens(v, 1, () => { glow(200, -60, 200, 0.35, '206,240,220'); for (let n = 0; n < 9; n++) weed(-60 + n * 66, 330, 250 + (n % 3) * 50, now, n % 2 ? '#1f5a4c' : '#19493f', 9, n);
        put(200, 206, 1.25, () => { person('jonah', 0, 0, { step: 0.4 + Math.sin(now * 0.8) * 0.2, nod: -0.12 + Math.sin(now * 0.7) * 0.05, h1: w > 1.45 ? [26, -44 + Math.sin(now) * 3] : [20 + pull * 10, -92], h2: w > 1.45 ? [-22, -48 + Math.cos(now) * 3] : [-10, -90] });
          const u = cl(w); for (let n = 0; n < 4; n++) { const q = []; for (let j = 0; j <= 18 * u; j++) { const a = -1.2 + n * 0.5 + (j / 18) * 4.6; q.push([2 + Math.cos(a) * (15 - n * 0.6), (n === 3 ? -80 : -111 + n * 4.6) + Math.sin(a) * 4]); } if (q.length > 1) limb(q, n % 2 ? '#4f9468' : '#3f7f5c', 4.4); } if (u > 0.5) { limb([[-10, -98], [-20 + Math.sin(now) * 3, -76], [-14, -50], [-22, -26]], '#3f7f5c', 4.6); limb([[12, -88], [20, -70 + Math.sin(now) * 3], [15, -46]], '#4f9468', 4.2); oval(-22, -66, 6, 2.6, '#3f7f5c', 0.7); oval(20, -58, 6, 2.6, '#4f9468', -0.7); } }, Math.sin(now * 0.5) * 0.06);
        weed(110, 330, 300, now, '#3f7f5c', 8, 3); weed(296, 330, 280, now, '#377052', 8, 5); bubbles(206, 60, 110, now, 8, 24, 0.5); });
    },
    /** 山的脚一直伸到海底 */
    roots({ now, p }) {
      const v = cam(p, now); wash(['#8fc0d4', '#e6e6c8'], -500, -150); lens(v, 1, () => { box(-1600, -120, 3600, 1600, '#1f6484'); const q = g.createLinearGradient(0, -120, 0, 460); q.addColorStop(0, 'rgba(60,140,165,1)'); q.addColorStop(0.45, 'rgba(14,52,86,1)'); q.addColorStop(1, 'rgba(4,8,20,1)'); g.fillStyle = q; g.fillRect(-1600, -120, 3600, 1700);
        for (const [x, w, top, c, d] of [[10, 250, -300, '#4a5a6e', '#3a485c'], [404, 270, -330, '#46566a', '#364458'], [-520, 260, -260, '#3f4e62', '#303e50'], [920, 280, -270, '#3f4e62', '#303e50']]) { poly([[x - 20, top], [x + w * 0.25, top + 150], [x + w * 0.4, 40], [x + w * 0.5, 240], [x + w * 0.62, 470], [x - w * 0.62, 470], [x - w * 0.52, 240], [x - w * 0.36, 20], [x - w * 0.22, top + 140]], c); poly([[x - 20, top], [x + w * 0.25, top + 150], [x + w * 0.4, 40], [x + w * 0.5, 240], [x + w * 0.62, 470], [x + w * 0.16, 470], [x + 14, 150]], d); poly([[x - 20, top], [x + w * 0.13, top + 78], [x + 4, top + 62], [x - w * 0.1, top + 74]], '#e6ecee'); for (let n = 0; n < 3; n++) limb([[x - w * 0.3 + n * 40, 250 + n * 30], [x - w * 0.42 + n * 34, 400], [x - w * 0.6 + n * 40, 480]], d, 9); }
        for (let x = -900; x < 1300; x += 60) limb([[x, -119], [x + 20, -122 + Math.sin(now + x) * 2], [x + 40, -119]], '#d6eaee', 2.4); poly([[-1600, 440], [100, 432], [300, 446], [1900, 436], [1900, 1600], [-1600, 1600]], '#0b1526'); fade(0.62 * p.d, () => { const f = g.createLinearGradient(0, 60, 0, 460); f.addColorStop(0, 'rgba(4,8,20,0)'); f.addColorStop(1, 'rgba(4,8,20,1)'); g.fillStyle = f; g.fillRect(-1600, 60, 3600, 1500); }); const y = lerp(-70, 356, p.d); glow(200, y, 90, 0.3, '170,206,226'); floater(200, y, 0.62, now, 0.35); bubbles(204, y - 20, 150, now, 10, 24, 0.5); });
    },
    /** 一路往下：家、港口、甲板、舱底、海底 */
    down({ s, now, B }) {
      const at = [[-150, -57], [-110, -51], [-20, 10], [58, 64], [108, 66], [150, 68], [190, 68], [194, 112], [222, 210], [300, 346]], t = cl((s - 0.5) / (B.dur - 1.5)) * 8.999, i = Math.floor(t), f = t - i, x = lerp(at[i][0], at[i + 1][0], f), y = lerp(at[i][1], at[i + 1][1], f), v = { cx: x + 12, cy: y - 20, z: 1.15 }; sky('dawn', v, now, { hills: null });
      lens(v, 1, () => { const q = g.createLinearGradient(0, 84, 0, 420); q.addColorStop(0, '#34769a'); q.addColorStop(0.4, '#12385a'); q.addColorStop(1, '#050c1c'); g.fillStyle = q; g.fillRect(-1600, 96, 3600, 1500); for (let n = 0; n < 24; n++) limb([[100 + n * 50, 96], [118 + n * 50, 93 + Math.sin(now + n) * 2], [136 + n * 50, 96]], '#d6eaee', 2); poly([[-1600, -60], [-190, -58], [-110, -52], [-20, 8], [60, 62], [112, 64], [116, 150], [180, 300], [240, 350], [420, 356], [1900, 340], [1900, 1600], [-1600, 1600]], '#8f7a58'); poly([[116, 130], [180, 300], [240, 350], [420, 356], [1900, 340], [1900, 1600], [-1600, 1600], [-1600, 700], [60, 330]], '#0a1424'); limb([[-190, -56], [-110, -50], [-20, 10], [60, 64], [112, 66]], '#e0cb9c', 7); house(-206, -56, 1); house(-270, -58, 0.9); bush(-70, -20, 0.6); palm(36, 48, 0.55, now); house(52, 62, 0.55);
        put(196, 82, 0.78, () => { limb([[0, -14], [0, -150]], '#6b4530', 5); limb([[-46, -132], [46, -132]], '#6b4530', 4); for (let n = 0; n < 5; n++) oval(-36 + n * 18, -126, 10, 5, '#ecdcb8'); poly([[-100, -42], [-84, -18], [84, -18], [102, -46], [82, 34], [60, 50], [-58, 50], [-80, 34]], '#8a5436'); poly([[-76, -10], [76, -10], [66, 40], [-62, 40]], '#3a271d'); limb([[-100, -42], [-84, -18], [84, -18], [102, -46]], '#e0b060', 3.6); });
        const wet = t > 7.4; if (wet) glow(x, y, 70, 0.35, '180,214,230'); if (wet) floater(x, y - 14, 0.42, now, 0.3); else person('jonah', x, y, { k: 0.42, step: now * 6, nod: 0.2 }); if (wet) bubbles(x, y - 20, 90, now, 8, 20, 0.5); });
    },
    /** 地的门在他身后关上 */
    gate({ now, p }) {
      const v = cam(p, now), u = p.shut; wash(['#081426', '#060e1c', '#03060e']); lens(v, 1, () => { const o = 1 - u; glow(200, 90, 240 * o + 30, 0.75 * o, '150,200,220'); for (const d of [-1, 1]) { const x = 200 + d * lerp(120, 0, u); g.save(); g.translate(x, 0); g.scale(d, 1); box(0, -160, 900, 420, '#26313f'); for (let n = 0; n < 9; n++) limb([[24 + n * 44, -160], [24 + n * 44, 260]], '#1b2430', 3); for (let r = 0; r < 3; r++) { box(0, -100 + r * 120, 900, 16, '#3b4757'); for (let n = 0; n < 9; n++) oval(18 + n * 44, -92 + r * 120, 4, 4, '#5a6879'); } limb([[1, -160], [1, 260]], '#55657a', 3); g.restore(); }
        const b = ramp(u, 0.75, 1); for (const y of [-24, 70, 158]) { box(lerp(-900, 40, b), y, 320, 15, '#6f7d8c', 4); box(lerp(-900, 40, b), y, 320, 4, '#94a2b0', 3); for (const x of [84, 306]) box(x, y - 7, 15, 29, '#465464', 3); }
        poly([[-1600, 252], [1900, 252], [1900, 1400], [-1600, 1400]], '#070d18'); glow(200, 216, 80, 0.35, '150,186,214'); floater(200, 206, 0.8, now, 0.25, { nod: 0.3, h1: [20, -38], h2: [-14, -40] }); bubbles(204, 176, 90, now, 7, 20, 0.4); });
    },
    /** 有什么从下面托住了他 */
    rise({ now, p }) {
      const v = cam(p, now), u = p.u; deep(['#3f93a8', '#1a5674', '#0b2748', '#050d20'], lerp(-300, -100, u), 330); lens(v, 1, () => { const y = lerp(230, 128, u); glow(200, -90, 260, 0.75 * u, '240,248,226'); glow(200, y + 34, 130, 0.85 * ramp(u, 0, 0.4), '255,232,170'); for (let n = 0; n < 24; n++) { const t = mod(now * 0.3 + RN[n]); oval(200 + (RN[n + 30] - 0.5) * 170 * (1 - t * 0.4), y + 150 - t * 180, 1.8, 5, `rgba(255,238,190,${0.65 * u * Math.sin(Math.PI * t)})`); } put(250, y + 8, 1, () => person('jonah', 0, 0, { h1: [-16, -52 + Math.sin(now) * 3], h2: [-20, -60], nod: -0.25, lean: -0.12, step: 0.8 }), -Math.PI / 2 + 0.22 + Math.sin(now * 0.6) * 0.04); bubbles(200, y - 10, 170, now, 14, 120, 0.5); });
    },
    /** 没有力气了 */
    limp({ now, p }) {
      const v = cam(p, now); deep(['#123f5c', '#0b2844', '#061428', '#03070f']); lens(v, 1, () => { glow(230, 40, 170, 0.3, '190,222,236'); floater(200, 168, 1.1, now, 0.42, { nod: 0.55, lean: 0.2, h1: [30, -62 + Math.sin(now * 0.6) * 3], h2: [-18, -40] }); bubbles(236, 96, 90, now, 4, 12, 0.6); veil(212, 120, 230, 0.85, '3,7,15'); });
    },
    /** 一句话穿过那么多水，一直往上 */
    prayer({ now, p }) {
      const y = lerp(300, -146, p.u), v = { cx: 200, cy: y + 30, z: p.z }; wash(['#0d1636', '#5a4c78', '#f2c08a'], -420, -130); lens(v, 0.92, () => { box(-1600, -121, 3600, 60, '#8a7a5e'); poly([[-1600, -120], [-300, -124], [60, -140], [340, -140], [700, -124], [1900, -120]], '#8a7a5e'); temple(200, -168, 0.62, now); }); lens(v, 1, () => { const q = g.createLinearGradient(0, -110, 0, 360); q.addColorStop(0, 'rgba(70,150,172,1)'); q.addColorStop(0.35, 'rgba(18,70,104,1)'); q.addColorStop(1, 'rgba(4,8,20,1)'); g.fillStyle = q; g.fillRect(-1600, -110, 3600, 1500); for (let x = -900; x < 1300; x += 50) limb([[x, -110], [x + 16, -113 + Math.sin(now + x) * 2], [x + 34, -110]], '#d6eaee', 2.4);
        floater(188, 318, 0.8, now, 0.4, { nod: -0.1 }); const pts = []; for (let k = 0; k <= 30; k++) { const w = lerp(276, y, k / 30); pts.push([200 + Math.sin(w * 0.03) * 7, w]); } limb(pts, 'rgba(255,226,160,.4)', 2); for (let n = 0; n < 9; n++) { const w = lerp(276, y, mod(n / 9 + now * 0.08)); oval(200 + Math.sin(w * 0.03) * 7, w, 2, 3, 'rgba(255,238,196,.8)'); } glow(200 + Math.sin(y * 0.03) * 7, y, 50, 0.95, '255,232,170'); oval(200 + Math.sin(y * 0.03) * 7, y, 4, 5.4, '#fff4d2'); });
    },
    /** 风暴里抱着小木像的人 */
    idol({ now, p }) {
      const v = cam(p, now), r = Math.sin(now * 1.3) * 0.05; wash(['#151a26', '#2b3543', '#46545f']); lens(v, 0.8, () => { sea(0, now, { storm: 0.8, base: 170 }); }); lens(v, 1, () => { g.save(); g.translate(200, 280); g.rotate(r); g.translate(-200, -280); limb([[290, 250], [290, -200]], '#5d3d2b', 13); limb([[-300, 190], [700, 190]], '#8f5b3a', 5); for (let n = 0; n < 24; n++) limb([[-300 + n * 42, 190], [-300 + n * 42, 210]], '#6b4530', 4); box(-300, 208, 1000, 44, '#a87850'); limb([[-300, 226], [700, 226]], '#855a3a', 1.4); box(-300, 248, 1000, 300, '#7a4730'); limb([[-300, 249], [700, 249]], '#e0b060', 4);
        person('man', 96, 236, { sit: 0.8, seat: 18, lean: 0.5, nod: 0.4, h1: [18, -44], h2: [15, -40] }); person('sailor', 196, 238, { sit: 0.8, seat: 18, lean: 0.2, nod: 0.3, h2: [30, -40] }); put(220, 186, 1.15, () => { box(-5, -14, 10, 24, '#c98f4e', 4); oval(0, -19, 5.4, 6, '#c98f4e'); limb([[-5, -9], [5, -9]], '#8a5a30', 1.8); limb([[-5, 1], [5, 1]], '#8a5a30', 1.8); poly([[-5, -23], [0, -31], [5, -23]], '#e0b060'); }, 0.22); limb([[204, 182], [212, 200], [232, 190]], '#a56e48', 7); oval(233, 189, 4.6, 4.6, '#a56e48'); g.restore(); }); rain(now, 0.4);
    },
    /** 旱地 */
    shore({ s, now, p, B }) {
      const q = B.p, v = cam(p, now); sky('dawn', v, now, { hills: null, sun: [330, 96, 17] }); lens(v, 0.45, () => { poly([[250, 200], [360, 168], [520, 150], [700, 158], [1900, 140], [1900, 300], [250, 300]], '#9a8078'); }); lens(v, 1, () => {
        sea(0, now, { base: 194 }); const m = q.m, f = m ? 1 : ramp(s, 1.2, 3.8), out = m === 0 ? 1 - ramp(s, 5, 7) * 0.2 : 0;
        if (m === 0) { const o = ramp(s, 0.3, 1.4); fish(20, 214 + (1 - out) * 60, 1.35, now, '#3f7694', '#2b5872', { r: -0.2, open: o * (1 - ramp(s, 4.4, 5.6) * 0.8) }); } else if (m === 2) { put(lerp(-60, -190, ramp(s, 0, 6)), 214, 1, () => poly([[-40, 10], [-54, -30], [-24, -14], [2, -32], [-6, 10]], '#2b5872')); }
        sea(1.6, now, { base: 206, c: '#3f86a8' }); sea(3, now, { base: 214 }); poly([[176, 420], [196, 262], [236, 240], [320, 230], [700, 222], [1900, 210], [1900, 1500], [100, 1500]], '#ecd6a4'); const w = Math.sin(now * 0.8) * 5; limb([[180 + w, 330], [200 + w, 266], [238 + w, 246], [292 + w, 238]], 'rgba(255,255,250,.85)', 5); poly([[420, 250], [470, 240], [640, 222], [820, 214], [820, 220], [660, 234], [560, 262]], '#f8e8c0'); for (let n = 0; n < 5; n++) S.rock(470 + n * 84, 232 - n * 2 + (n % 2) * 26, 0.6, '#c2a57c', '#a68b66'); bush(540, 228, 0.8); palm(640, 226, 1, now);
        if (m === 0) { const x = lerp(196, 330, f), y = lerp(206, 238, f) - Math.sin(Math.PI * f) * 66; if (f < 0.99) { put(x, y, 1, () => person('jonah', 0, 40, { h1: [28, -80], h2: [-24, -84], step: 1 }), lerp(1.2, 1.5, f)); if (f > 0.02) for (let n = 0; n < 16; n++) { const u = cl(f * 1.2 - RN[n] * 0.3); oval(lerp(186, 300, u) + RN[n + 9] * 30, 206 - Math.sin(Math.PI * u) * (40 + RN[n + 20] * 50) + u * 30, 2.4, 2.8, `rgba(226,244,250,${0.9 * (1 - u)})`); } } else put(300, 232, 1, () => person('jonah', 0, 0, { h1: [16, -98], h2: [10, -96] }), Math.PI / 2 - 0.04); }
        if (m === 1) { put(288, 236, 1, () => { person('jonah', 0, 0, { lean: -0.12, nod: -0.35, h1: [6, -112 - Math.sin(now * 1.4) * 3], h2: [2, -90] }); limb([[-9, -78], [-11, -56], [-8, -30]], '#3f7f5c', 4.6); }, Math.PI / 2 - 0.02); for (let n = 0; n < 9; n++) oval(396 + RN[n] * 22, 236 - RN[n + 10] * 9, 3, 2, '#d9bd84'); const u = mod(now * 0.6); for (let n = 0; n < 5; n++) oval(401 + n * 2, 226 + u * 12, 1.2, 1.6, `rgba(217,189,132,${1 - u})`); }
        if (m === 2) { const x = 346; for (let n = 0; n < 6; n++) oval(x - 6 - n * 9, 243 + (n % 2) * 3, 4, 1.6, '#d3b67e'); if (p.call > 0.02) above(x, 226, p.call, now); const u = ramp(s, 0.2, 2.6), up = p.call > 0.02 ? 1 : u; person('jonah', x, 238, { sit: 1 - up, seat: 14, lean: 0.3 * (1 - up), nod: q.call ? -0.35 * ramp(s, 1, 3) : 0.05 }); if (up > 0.98) rag(x, 238, now); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
