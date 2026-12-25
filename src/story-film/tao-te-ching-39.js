// 《道德经》第 39 章的画面：地底下同一片金光，把天、地、祭台、山谷、草木、王都点亮；然后光没了，天裂开、地塌下去、祭台冷了、山谷干了、草木枯了、王从台上跌下来；开满花的树和泥里的根，一层层夯起来的高台；走下台阶和大家站在一起的王；喊别人夸他、最后没人看的人；台子上的玉和墙脚的石头。没有情节，只画经文说的关系。
// 和第 1 到 38 章同一套说法：道 = 没有边的金光；照着道做事的人 = 金光点，别人 = 蓝白光点；王 = 紫光，在高台的伞盖下（第 17、26、37 章）；被捧起来 = 从上面照下来的一束暖白光（第 3 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；玉 = 玉璧（第 9、12 章）；想要、喊叫 = 橙色（第 22 章）；虚线 = 已经没有的（第 14、15 章）。
// 这一章自己的说法：一 = 地底下一整片金光，得到一 = 光从底下升上来；同一幅画演两遍，第二遍没有了底下的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, HOT, JADE, KING, LEAF, SOIL, WARM, daoProps } from './tao-te-ching-36.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '从前得到「一」', set: 'one', dur: 8, p: {} },
  { at: '天得到一就清明', set: 'sky', dur: 7, p: {} },
  { at: '地得到一就安宁', set: 'land', dur: 7, p: {} },
  { at: '神得到一就灵验', set: 'altar', dur: 7, p: {} },
  { at: '山谷得到一就充盈', set: 'gorge', dur: 7, p: {} },
  { at: '万物得到一就生长', set: 'life', dur: 7, p: {} },
  { at: '就成为天下的首领', set: 'ruler', dur: 7, p: {} },
  { at: '天不能保持清明', set: 'sky', dur: 7, p: { next: 1 } },
  { at: '地不能保持安宁', set: 'land', dur: 7, p: { next: 1 } },
  { at: '神不能保持灵验', set: 'altar', dur: 7, p: { next: 1 } },
  { at: '山谷不能保持充盈', set: 'gorge', dur: 7, p: { next: 1 } },
  { at: '万物不能保持生长', set: 'life', dur: 7, p: { next: 1 } },
  { at: '不能保持尊贵高位', set: 'ruler', dur: 7, p: { next: 1 } },
  { at: '所以尊贵以低贱为根本', set: 'root', dur: 8, p: {} },
  { at: '高处以低处为基础', set: 'pile', dur: 8, p: {} },
  { at: '自称孤、寡、不谷', set: 'humble', dur: 8, p: {} },
  { at: '追求太多的称誉', set: 'praise', dur: 8, p: {} },
  { at: '不愿像玉那样光洁华美', set: 'stone', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const NIGHT = (() => { const q = seeded(3901); return Array.from({ length: 330 }, () => [L + q() * (R - L), -110 + q() * 270, 0.5 + q() * q() * 1.7, q() * TAU]); })();
const CRACK = [[212, -120], [196, -40], [218, 8], [188, 44], [214, 82], [192, 118], [204, 150]];
const CLODS = (() => { const q = seeded(3911); return Array.from({ length: 200 }, () => [L + q() * (R - L), q(), 1.4 + q() * 2.4]); })();
const STONES = [[92, 230, 26], [134, 236, 22], [172, 229, 25], [112, 250, 24], [154, 252, 23], [74, 252, 20]];
const SIDEV = [[0, 262], [64, 258], [88, 232], [104, 186], [128, 130], [156, 92], [186, 74], [226, 96], [270, 78], [330, 100], [400, 78], [480, 104], [560, 82], [640, 98]];

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { rammed } = taoFolk(K);
  const { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, bird, fish, ox, ding, king, tower, stream } = daoProps(K);
  /** 地底下那一片金光。y 地面在哪里 */
  const under = (y, a, now) => { if (a <= 0.01) return; g.save(); g.beginPath(); g.rect(L, y, R - L, 400); g.clip(); haze(200, 330, 150, 0.95 * a, GOLD, 3.4); g.restore(); for (let n = 0; n < 30; n++) { const t = (now * 0.16 + n * 0.381) % 1, x = -140 + ((n * 97) % 680); light(x + Math.sin(now + n) * 4, lerp(292, y + 4, t), 1.7, GOLD, a * Math.sin(Math.PI * t)); } };
  /** 夯土台：n 层，底在 (x, y) */
  const mound = (x, y, w, n, h = 15) => { const H = n * h; rammed(x, y, y - H / 2, w + 8, w - 2); rammed(x, y - H / 2, y - H, w - (n - 1) * 14 + 14, w - (n - 1) * 14 + 4); };
  const jade = (x, y, r, a = 1) => { g.save(); g.globalAlpha *= a; haze(x, y, r * 2.4, 0.5, JADE); ell(x, y, r, r); fill('#2b7468'); ink(JADE, 1, 1.8); for (let m = 0; m < 2; m++) for (let n = 0; n < 12 + m * 6; n++) { const t = (n / (12 + m * 6)) * TAU; ell(x + Math.cos(t) * r * (0.52 + m * 0.24), y + Math.sin(t) * r * (0.52 + m * 0.24), r * 0.05, r * 0.05); fill(`rgba(${JADE},0.9)`); } ell(x, y, r * 0.3, r * 0.3); fill('#0b1330'); ink(JADE, 1, 1.4); g.restore(); };
  const boulder = (x, y, r, a = 1) => { const q = [[-1, 0.42], [-0.86, -0.3], [-0.4, -0.72], [0.28, -0.76], [0.84, -0.34], [1, 0.4], [0.5, 0.66], [-0.55, 0.68]].map(([u, v]) => [x + u * r, y + v * r]); g.save(); g.globalAlpha *= a; path(q); g.closePath(); fill('#4d5675'); ink('206,214,236', 1, 1.6); path([[x - r * 0.4, y - r * 0.7], [x - r * 0.12, y - r * 0.12], [x + r * 0.84, y - r * 0.34]]); ink('206,214,236', 0.5, 1); path([[x - r * 0.12, y - r * 0.12], [x - r * 0.2, y + r * 0.66]]); ink('206,214,236', 0.4, 1); for (let n = 0; n < 5; n++) { ell(x - r * 0.6 + n * r * 0.27, y + r * (0.2 + (n % 2) * 0.24), 1.4, 1); fill('rgba(206,214,236,0.6)'); } g.restore(); };

  return {
    // 地底下一片金光，往上分出六道，各样东西一个接一个亮起来
    one({ s, now, half }) {
      const H = 168, on = (n) => ramp(s, 1 + n * 0.8, 2.2 + n * 0.8); sky(0.4 + 0.6 * on(0)); hills(H, L, R, 0.8); ground(H, 0.9, SOIL); for (const [x, v, r] of CLODS) if (Math.abs(x - 200) < half + 10) { ell(x, H + 10 + v * 110, r, r * 0.6); ink(CLAY, 0.3, 0.8); }
      under(H, ramp(s, 0, 1.4), now); const T = [[64, 0], [140, 1], [208, 2], [276, 3], [344, 4]];
      for (const [x, n] of T) { const k = on(n), q = []; for (let u = 0; u <= k + 0.001; u += 0.05) q.push([lerp(200 + (x - 200) * 0.45, x, ease(u)), lerp(286, H + 3, u)]); if (q.length > 1) { path(q); ink(GOLD, 0.35, 7); path(q); ink(WARM, 0.95, 2); } haze(x, H - 24, 44, 0.75 * ramp(k, 0.7, 1)); }
      const dim = (n, f) => { g.save(); g.globalAlpha = 0.35 + 0.65 * on(n); f(); g.restore(); }; dim(0, () => { path([[24, H], [48, 104], [64, 82], [82, 110], [104, H]]); g.closePath(); fill('#2c3e6a'); ink(LAMP, 1, 1.5); for (let n = 1; n < 5; n++) seg(64 + n * 4, 86 + n * 12, 62 + n * 7, 108 + n * 12, PALE, 0.5, 0.9); }); dim(1, () => { mound(140, H, 58, 2, 9); ding(140, H - 18, 0.62); }); dim(2, () => { path([[178, H], [190, H + 16], [224, H + 16], [238, H]]); g.closePath(); fill('#3f74b4'); ink(LAMP, 1, 1.5); for (const x of [180, 236]) for (const d of [-3, 0, 3]) seg(x, H, x + d * 1.6, H - 18, LEAF, 1, 1.5); }); dim(3, () => tree(276, H, 0.98, now)); dim(4, () => { mound(344, H, 76, 3, 10); king(344, H - 42, 7, 1, 0.9, now); });
      if (on(0) > 0.5) for (const [x, y, r, o] of NIGHT) if (y < 120 && r > 0.9 && Math.abs(x - 200) < half) { ell(x, y, r, r); fill(`rgba(232,240,255,${on(0) * (0.6 + 0.3 * Math.sin(now + o))})`); }
    },
    // 云散开，满天清清楚楚；next：天上裂开一道缝
    sky({ s, now, B, half }) {
      const n = B.p.next, H = 224, clear = n ? 1 : ramp(s, 0.4, 5), brk = n ? ramp(s, 1.4, 6) : 0; sky(0.3); g.fillStyle = '#040814'; if (brk > 0) g.fillRect(L, -400, R - L, 1100);
      const side = (e) => { g.save(); if (brk > 0) { g.translate(204, 222); g.rotate(e * 0.085 * brk); g.translate(-204, -222); path([...CRACK, [204, 500], [e < 0 ? -900 : 1300, 500], [e < 0 ? -900 : 1300, -400], [212, -400]]); g.closePath(); g.clip(); sky(1 - 0.7 * brk); } if (clear > 0.05) for (const [x, y, r, o] of NIGHT) if (Math.abs(x - 200) < half + 30) { const a = clear * (1 - 0.6 * brk) * (0.7 + 0.3 * Math.sin(now * 1.4 + o)); ell(x, y, r, r); fill(`rgba(236,242,255,${a})`); if (r > 1.6) { seg(x - r * 4, y, x + r * 4, y, LAMP, a * 0.6, 0.6); seg(x, y - r * 4, x, y + r * 4, LAMP, a * 0.6, 0.6); } } g.restore(); }; if (brk > 0) { side(-1); side(1); for (const e of [-1, 1]) at(204, 222, e * 0.085 * brk, () => { g.translate(-204, -222); path([...CRACK, [204, 222]]); ink('232,200,190', brk, 2.4); for (const [x, y, d] of [[218, 8, 40], [188, 44, -44], [214, 82, 34]]) if ((d > 0) === (e > 0)) { path([[x, y], [x + d * 0.5 * brk, y + 9], [x + d * brk, y + 2]]); ink('232,200,190', 0.8 * brk, 1.5); } }); } else { if (clear > 0.4) haze(200, 60, 230, 0.3 * clear, GOLD, 1.5); side(1); clouds(1 - ramp(s, 3, 5.6), 260 * ramp(s, 0.6, 5)); clouds((1 - ramp(s, 2.4, 5)) * 0.8, 180 * ramp(s, 0.4, 4.6)); }
      if (brk > 0.2) for (let m = 0; m < 9; m++) { const t = (now * 0.28 + m * 0.21) % 1, x = 204 + ((m * 31) % 60) - 30; seg(x, 60 + t * 150, x - 2, 48 + t * 150, LAMP, 0.9 * (1 - t) * brk, 1.4); ell(x, 60 + t * 150, 1.8, 1.8); fill(`rgba(236,242,255,${(1 - t) * brk})`); }
      hills(H, L, R, 0.9); ground(H); if (!n) under(H, clear, now); tufts(H + 10, 290, half); for (const [x, z] of [[60, 0.8], [130, 0.66], [290, 0.7], [354, 0.8], [-80, 1], [-230, 1], [490, 1], [640, 1]]) house(x, H + 14, z, 1 - 0.75 * brk);
    },
    // 山稳稳的，人家安安静静；next：地裂开塌下去，屋子歪了
    land({ s, now, B, half }) {
      const n = B.p.next, H = 176, calm = n ? 1 : ramp(s, 0.4, 5), brk = n ? ramp(s, 1.2, 5.4) : 0, sh = (n ? Math.sin(now * 23) * 2 * Math.max(0, Math.sin(cl(s / 6) * Math.PI)) : Math.sin(now * 14) * 1.6 * (1 - calm)); sky(1 - 0.4 * brk); hills(H, L, R, 0.9);
      if (brk > 0) { g.fillStyle = '#05080f'; g.fillRect(L, H + 6, R - L, 400); }
      for (const e of [-1, 1]) { g.save(); const edge = [[200, H], [188, H + 26], [208, H + 54], [190, H + 86], [204, H + 130]]; g.translate(sh + e * 20 * brk, 26 * brk * (e > 0 ? 1 : 0.35)); g.translate(200, H); g.rotate(e * -0.13 * brk); g.translate(-200, -H); path([...edge, [204, 700], [e * 1400, 700], [e * 1400 + (e > 0 ? 0 : 200), H]]); g.closePath(); g.save(); g.clip(); g.fillStyle = SOIL; g.fillRect(-1400, H, 3200, 500); for (const [x, v, r] of CLODS) if (e * (x - 200) > 0) { ell(x, H + 12 + v * 110, r, r * 0.6); ink(CLAY, 0.4, 0.8); } if (!n) under(H, calm, now); for (const y of [36, 70]) seg(-1400, H + y, 1800, H + y, CLAY, 0.4, 1); g.restore(); seg(200, H, e * 1200 + 200, H, LAMP, 0.95, 1.6); if (brk > 0) { path(edge); ink(CLAY, brk, 2); }
        for (const [x, z, t] of [[150, 0.86, -0.34], [92, 0.72, 0.16], [40, 0.86, -0.1], [-80, 1, 0.1], [-220, 1, -0.06], [-350, 1, 0.05]]) at(e < 0 ? x : 400 - x, H, t * e * -1 * brk, () => house(0, 0, z, n ? 1 - ramp(s, 1.6, 3.4) : 0.2 + 0.8 * calm)); for (const x of [120, 66]) at(e < 0 ? x : 400 - x, H, 0.2 * brk * e, () => { g.scale(0.7, 0.7); bush(0, 0, 1); }); g.restore(); }
      if (brk > 0) for (let m = 0; m < 14; m++) { const t = (now * 0.7 + m * 0.17) % 1, x = 200 + ((m * 29) % 44) - 22; at(x, H + 6 + t * 110, now * 2 + m, () => { g.beginPath(); g.rect(-3, -2.4, 6, 5); fill('#5a4654'); ink(CLAY, 1 - t, 1); }); }
      if (!n) for (const [x, y] of [[70, H - 5], [122, H - 5], [276, H - 5], [334, H - 5]]) man(x, y, 4.4, 0.5 + 0.5 * calm);
    },
    // 祭台上点着火，金光应着大家的祈求落下来；next：火灭了，烟断了，草长上来，人也走了
    altar({ s, now, B, half }) {
      const n = B.p.next, H = 206, on = n ? 1 - ramp(s, 0.8, 4) : ramp(s, 0.8, 5); sky(0.8); hills(H, L, R, 0.8); ground(H); tufts(H + 14, 290, half); if (!n) under(H + 14, on, now); sides(H + 8);
      if (on > 0.01) { haze(200, 60, 190, 0.5 * on, GOLD, 0.8); for (let m = 0; m < 26; m++) { const t = (now * 0.13 + m * 0.381) % 1; light(200 + (((m * 47) % 101) - 50) * (0.6 + t), -30 + t * 186, 2.2, GOLD, on * Math.sin(Math.PI * t)); } haze(200, 130, 110, 0.7 * on); }
      mound(200, 226, 200, 3, 17); ding(200, 175, 1.25); for (const x of [132, 268]) { seg(x, 175, x, 152, CLAY, 1, 3); shape([[x - 12, 143], [x + 12, 143], [x + 7, 153], [x - 7, 153]], '#5a4030', CLAY, 1, 1.4); const f = on * (0.85 + 0.15 * Math.sin(now * 7 + x)); if (f > 0.03) { haze(x, 136, 34, 0.8 * f, HOT); g.beginPath(); g.moveTo(x - 7, 143); g.quadraticCurveTo(x - 8, 143 - 13 * f, x + Math.sin(now * 5 + x) * 2, 143 - 26 * f); g.quadraticCurveTo(x + 8, 143 - 13 * f, x + 7, 143); g.closePath(); fill('#f2ab55'); } }
      for (let m = 0; m < 3; m++) { const k = n ? on : 1; if (k < 0.05) continue; g.beginPath(); for (let u = 0; u <= k; u += 0.08) g.lineTo(184 + m * 16 + Math.sin(u * 7 + now * 1.2 + m) * 8 * u, 98 - u * 66); ink(PALE, 0.7 * k, 1.6); }
      if (n) { const w = ramp(s, 3, 6.6); for (let m = 0; m < 19; m++) { const x = 104 + m * 10.6, y = 226 - (Math.abs(x - 200) < 84 ? (m % 3) * 17 : 0); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * 13, y - (17 + (m % 4) * 5) * w, LEAF, 0.85, 1.3); } }
      [[60, 244], [98, 256], [138, 246], [174, 256], [226, 256], [262, 246], [302, 252], [340, 240], [-40, 248], [-120, 242], [440, 248], [520, 242]].forEach(([x, y], m) => { const go = n ? ramp(s, 2 + m * 0.12, 6.6) : 0, e = x < 200 ? -1 : 1, px = x + e * go * 300, bow = n ? 0 : Math.max(0, Math.sin(now * 1.6)) * 4; if (go < 0.98) { if (go > 0.02) gaze(px, y, e < 0 ? Math.PI : 0, 40, 0.7, LAMP, 0.24); man(px, y + bow, 6, lerp(0.6, 1, on) * (1 - ramp(go, 0.7, 1))); } });
    },
    // 山谷里水满满的；next：水退到底，只剩裂开的泥
    gorge({ s, now, B, half }) {
      const n = B.p.next, full = n ? 1 - ramp(s, 0.6, 4.6) : ramp(s, 0.4, 5), dry = n ? ramp(s, 3.6, 6.4) : 0, top = lerp(272, 146, full); sky(); hills(130, L, R, 0.7); haze(200, 190, 120, 0.7 * full * (n ? 0.4 : 1));
      const f = (d) => { let m = 1; while (m < SIDEV.length - 1 && d > SIDEV[m][0]) m++; const [a, y0] = SIDEV[m - 1], [b, y1] = SIDEV[m]; return lerp(y0, y1, cl((d - a) / (b - a))); };
      for (const e of [-1, 1]) { const P = SIDEV.map(([d, y]) => [200 + e * d, y]), ridge = () => { g.beginPath(); P.forEach(([x, y], m) => (m ? g.lineTo(x, y) : g.moveTo(x, y))); }; ridge(); g.lineTo(200 + e * 640, 500); g.lineTo(200, 500); g.closePath(); fill('#1c2a4f'); g.save(); g.clip(); for (let m = 1; m < 46; m++) { const d = 14 * m, y0 = f(d); path([[200 + e * d, y0 + 4], [200 + e * (d - 7), y0 + 26], [200 + e * (d - 14), y0 + 60 + (m % 3) * 14]]); ink(PALE, 0.24, 0.8); } g.restore(); ridge(); ink(LAMP, 0.95, 1.6); }
      if (top < 260) { const l = [], r = []; for (let y = top; y <= 262; y += 4) { let d = 0; while (d < 200 && f(d) > y) d += 2; l.push([200 - d, y]); r.unshift([200 + d, y]); } path([...l, ...r]); g.closePath(); const q = g.createLinearGradient(0, top, 0, 262); q.addColorStop(0, '#4b83c6'); q.addColorStop(1, '#1d3f78'); g.fillStyle = q; g.fill(); path([l[0], r.at(-1)]); ink('240,247,255', 1, 1.8); const w = r.at(-1)[0] - 200; for (let m = 0; m < 6; m++) { const y = top + 10 + m * 14; if (y < 256) seg(200 - w * 0.6 + Math.sin(now + m) * 6 + m * 5, y, 200 - w * 0.3 + Math.sin(now + m) * 6 + m * 9, y, LAMP, 0.5, 1); } if (full > 0.6) { fish(180 + Math.sin(now * 0.5) * 26, 196, 0.95, 0, now); fish(222 + Math.sin(now * 0.4 + 2) * 16, 224, 0.8, 0, now + 2); } }
      if (dry > 0) { path([[126, 262], [136, 256], [264, 256], [274, 262]]); g.closePath(); g.globalAlpha = dry; fill('#6d5140'); g.globalAlpha = 1; for (let m = 0; m < 12; m++) path([[134 + m * 12, 256], [130 + m * 12 + (m % 3) * 4, 262], [138 + m * 12, 272]]), ink('30,20,24', dry, 1.6); }
      for (const [e, d] of [[-1, 104], [1, 104], [-1, 142], [1, 142]]) at(200 + e * d, f(d) + 2, 0, () => { if (n && s > 3) { g.save(); g.globalAlpha = 1 - ramp(s, 3, 5.6); bush(0, 0, 0.74); g.restore(); const k = ramp(s, 3, 5.6); for (const [a, b] of [[-9, -24], [0, -30], [10, -22]]) seg(0, -6, a, b, BARK, k, 1.8); seg(0, 0, 0, -10, BARK, k, 2.4); } else bush(0, 0, 0.74 * (n ? 1 : lerp(0.6, 1, full))); });
      const a = n ? 1 - ramp(s, 0.4, 2) : ramp(s, 0.2, 1.4); if (a > 0.02) for (const e of [-1, 1]) stream([[200 + e * 156, 94], [200 + e * 138, 116], [200 + e * 122, 142], [200 + e * 108, 172], [200 + e * 100, Math.max(174, Math.min(230, top + 4))]], 7, now, 1, a);
    },
    // 草木、鸟、牛、鱼塘都活着；next：叶子掉光，只剩虚线
    life({ s, now, B, half }) {
      const n = B.p.next, H = 186, k = n ? 1 : ramp(s, 0.4, 5), w = n ? ramp(s, 0.8, 5.4) : 0; sky(1 - 0.3 * w); hills(H, L, R, 0.8); ground(H, 0.8, w > 0.5 ? '#1c1a2c' : '#111a33'); if (!n) under(H + 4, k, now); if (!n) haze(200, 150, 180, 0.4 * k, GOLD, 1.3);
      for (const [x, z] of [[92, 1.4], [-120, 1.3], [-300, 1.1], [500, 1.3], [680, 1.2]]) { if (Math.abs(x - 200) > half + 80) continue; if (w > 0) { g.save(); g.globalAlpha = 1; at(x, 226, 0, () => { g.scale(z, z); seg(0, 0, 0, -31, BARK, 1, 6); for (const [a, b, c, d] of [[0, -31, -14, -54], [0, -31, 15, -52], [-14, -54, -30, -66], [-14, -54, -9, -76], [15, -52, 33, -60], [15, -52, 11, -74]]) seg(a, b, c, d, BARK, 1, 3); }); g.globalAlpha = 1 - ramp(w, 0.3, 0.8); tree(x, 226, z, now); g.restore(); } else tree(x, 226, z * lerp(0.35, 1, k), now); }
      if (w > 0) for (let m = 0; m < 34; m++) { const f = cl(w * 1.5 - (m % 11) * 0.05), x = 40 + ((m * 47) % 116), y = lerp(120 + ((m * 13) % 40), 232 + ((m * 7) % 20), f * f); if (f > 0.02) { ell(x + Math.sin(f * 8 + m) * 9, y, 5.4, 2.8, m + f * 3); fill(m % 2 ? '#8a6b3c' : '#6d5140'); } }
      for (let m = 0; m < 60; m++) { const x = L + m * 21 + ((m * 7) % 9), y = 200 + ((m * 31) % 78); if (Math.abs(x - 200) > half + 10) continue; const t = 0.7 * w; for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * 13 + t * 12, y - 15 * k * (1 - 0.6 * w) * (1.1 - Math.abs(d) * 0.5), w > 0.5 ? '170,146,110' : LEAF, 0.85, 1.3); if (m % 4 === 0 && k > 0.7 && w < 0.4) for (let q = 0; q < 5; q++) { ell(x + Math.cos(q * 1.257) * 3, y - 18 + Math.sin(q * 1.257) * 3, 2, 2); fill('#e6a8bf'); } }
      const alive = (n ? 1 - ramp(s, 1.6, 4) : ramp(s, 1.8, 3.6)); if (alive > 0.01) { g.save(); g.globalAlpha = alive; ox(282, 236, 0.98, n ? 0 : s < 6 ? s * 2.4 : 14.4); bird(210 + Math.sin(now * 0.5) * 12, 84, 0.72, now * 5, 1); bird(312, 58 + Math.sin(now) * 5, 0.52, now * 6, -1); g.restore(); }
      const lost = n ? ramp(s, 3, 5.6) : 0; if (lost > 0) dashed(() => { path([[244, 190], [286, 184], [306, 180], [327, 175], [342, 184], [345, 193], [334, 196], [322, 204], [312, 214], [310, 234], [302, 234], [299, 214], [258, 212], [258, 234], [250, 234], [245, 208]]); g.closePath(); ink(LAMP, 0.85 * lost, 1.6); for (const [x, y, z] of [[210, 84, 1], [312, 58, 0.75]]) { path([[x - 24 * z, y], [x - 12 * z, y - 18 * z], [x, y - 2], [x + 14 * z, y - 18 * z], [x + 24 * z, y]]); ink(LAMP, 0.8 * lost, 1.5); } });
    },
    // 王在台上，大家朝着他；next：台子塌了，他跌了下来
    ruler({ s, now, B, half }) {
      const n = B.p.next, X = 200, H = 188, on = n ? 1 : ramp(s, 0.4, 5), fall = n ? ramp(s, 2.2, 5) : 0, sh = n ? Math.sin(now * 22) * 2 * ramp(s, 0.6, 1.6) * (1 - fall) : 0; sky(); hills(H, L, R, 0.8); ground(H); if (!n) under(H + 18, on, now); tufts(H + 24, 290, half); sides(H + 12);
      if (!n) haze(X, 130, 130, 0.6 * on);
      if (fall < 0.02) { g.save(); g.translate(sh, 0); mound(X, 216, 176, 4, 17); if (n) { const c = ramp(s, 0.8, 2.2); for (const q of [[[180, 148], [190, 168], [178, 186], [192, 216]], [[190, 168], [214, 178], [222, 204]], [[178, 186], [152, 198], [146, 214]]]) { path(q.slice(0, Math.ceil(q.length * c))); ink('8,12,24', 1, 3.4); } } king(X, 138, 9.5, 1, 1, now); g.restore(); }
      else { for (let m = 0; m < 26; m++) { const r = Math.floor(m / 7), x0 = X - 72 + (m % 7) * 24, y0 = 208 - r * 17, x1 = X + (x0 - X) * 1.35 + ((m * 13) % 17) - 8, y1 = 240 - r * 8 - ((m * 7) % 6); at(lerp(x0, x1, fall), lerp(y0, y1, fall * fall), fall * (((m * 5) % 7) - 3) * 0.24, () => { const c = ((m * 11) % 5) - 2; path([[-12, -4 + c], [-6 + c, -9], [8, -8 + c], [13, 0], [8 - c, 8], [-7, 9 - c], [-13, 4]]); g.closePath(); fill(m % 2 ? '#54414c' : '#4a3a48'); ink(CLAY, 1, 1.3); ell(c, 1, 2.6, 1.6); ink(CLAY, 0.5, 0.8); }); } dashed(() => { path([[108, 216], [113, 182], [126, 182], [131, 148], [269, 148], [274, 182], [287, 182], [292, 216]]); ink(CLAY, 0.65 * fall, 1.4); }); const kx = lerp(X, 304, fall), ky = lerp(138, 246, fall * fall); at(lerp(X, 262, fall), lerp(112, 226, fall * fall), 1.9 * fall, () => { seg(0, 30, 0, -10, LAMP, 1, 2); g.beginPath(); g.moveTo(-32, -4); g.quadraticCurveTo(-17, -22, 0, -24); g.quadraticCurveTo(17, -22, 32, -4); g.closePath(); fill('#4a3a72'); ink(KING, 1, 1.6); }); king(kx, ky, 8.5, 1 - 0.35 * fall); }
      [[34, 236], [70, 250], [108, 244], [146, 256], [254, 256], [330, 250], [368, 236], [-50, 244], [-140, 250], [450, 246], [540, 250]].forEach(([x, y], m) => { const e = x < X ? -1 : 1, px = x + e * 16 * fall + (n ? 0 : e * 24 * (1 - on)); gaze(px, y, Math.atan2((fall > 0.5 ? 236 : 138) - y, (fall > 0.5 ? 304 : X) - px), 50, 0.75 * on, LAMP, 0.17); man(px, y, 6.2); });
    },
    // 大家抬头看花，花靠的是泥里的根
    root({ s, now, half }) {
      const H = 150, k = ramp(s, 1.6, 6), up = ramp(s, 4, 7.4); sky(); hills(H, L, R, 0.8); g.fillStyle = SOIL; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, CLAY, 1, 1.8); for (const [x, v, r] of CLODS) if (Math.abs(x - 200) < half + 10) { ell(x, H + 10 + v * 124, r * 1.3, r * 0.8); ink(CLAY, 0.42, 0.9); } haze(200, 214, 130, 0.65 * k, GOLD, 1.2);
      seg(200, H + 2, 200, 104, '74,58,66', 1, 13); seg(200, H + 2, 200, 104, BARK, 1, 9); const limbs = [[200, 108, 158, 74], [200, 104, 206, 56], [200, 108, 244, 72], [158, 74, 124, 66], [158, 74, 150, 44], [244, 72, 280, 66], [244, 72, 250, 42], [206, 56, 188, 30], [206, 56, 224, 28]]; for (const [a, b, c, d] of limbs) seg(a, b, c, d, BARK, 1, 4.4);
      const pet = lerp(0.55, 1, up); [[124, 66], [150, 44], [280, 66], [250, 42], [188, 30], [224, 28], [140, 74], [174, 60], [206, 50], [230, 58], [264, 60], [168, 34], [206, 24], [236, 40], [112, 78], [292, 78], [188, 74], [222, 78]].forEach(([x, y], m) => { haze(x, y, 20, 0.5 * up); for (let q = 0; q < 5; q++) { const t = m + q * 1.257; ell(x + Math.cos(t) * 7 * pet, y + Math.sin(t) * 7 * pet, 6 * pet, 4.8 * pet, t); fill('#d99ab4'); ink('255,224,236', 1, 0.9); } ell(x, y, 2.6, 2.6); fill(`rgb(${WARM})`); });
      const R0 = [[-1, 118, 52], [1, 118, 56], [-1, 76, 92], [1, 78, 96], [-1, 34, 112], [1, 30, 116]]; R0.forEach(([e, dx, dy], m) => { const q = []; for (let u = 0; u <= 1.001; u += 0.05) q.push([200 + e * dx * u ** 0.8 + Math.sin(u * 7 + m) * 5 * u, H + 2 + dy * u ** 1.25]); path(q); ink(BARK, 1, 6 - m * 0.4); path(q); ink(GOLD, 0.9 * k, 2); for (let j = 4; j < 20; j += 4) { const [x, y] = q[j]; path([[x, y], [x + e * 12, y + 12], [x + e * 15, y + 22]]); ink(BARK, 0.9, 1.6); } for (let j = 0; j < 3; j++) { const t = (now * 0.3 + j / 3 + m * 0.13) % 1, [x, y] = q[Math.round((1 - t) * 20)]; light(x, y, 2.4, GOLD, k * Math.sin(Math.PI * t)); } }); for (let j = 0; j < 3; j++) { const t = (now * 0.4 + j / 3) % 1; light(200, H - t * 48, 2.4, GOLD, k * Math.sin(Math.PI * t)); }
      for (const [x, y] of [[40, H - 8], [74, H - 8], [330, H - 8], [364, H - 8], [-60, H - 8], [460, H - 8]]) { gaze(x, y, Math.atan2(56 - y, 200 - x), 56, 0.75 * (1 - 0.5 * k), LAMP, 0.16); man(x, y, 6); }
    },
    // 大家一筐一筐挑土，高台从最底下一层层夯起来
    pile({ s, now, half }) {
      const H = 214, X = 200, N = 5, k = cl(s / 5.6) * N; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 16, 290, half); sides(H + 8); haze(X, 226, 130, 0.5 * ramp(s, 5.4, 7.4), GOLD, 1.3);
      for (let m = 0; m < N; m++) { const q = cl(k - m); if (q <= 0) break; const w = 316 - m * 14, y = 246 - m * 16; path([[X - w / 2, y], [X - w / 2 + 7, y - 16 * q], [X + w / 2 - 7, y - 16 * q], [X + w / 2, y]]); g.closePath(); fill(m % 2 ? '#54414c' : '#4a3a48'); ink(m === 0 ? GOLD : CLAY, 1, m === 0 ? 2.2 : 1.4); if (q > 0.6) for (let j = 0; j < (w - 36) / 17; j++) { ell(X - w / 2 + 20 + j * 17, y - 8, 5, 3); ink(CLAY, 0.4, 0.8); } }
      const top = ramp(s, 5.6, 7); if (top > 0) { g.save(); g.globalAlpha = top; tower(X, 167, 1.15, 1, 1); g.restore(); }
      for (let m = 0; m < 10; m++) { const t = (now * 0.22 + m / 10) % 1, e = m % 2 ? 1 : -1, lvl = Math.min(k, 4.8), end = 158 - lvl * 13, x = X + e * lerp(230, end * 0.8, t), y = t < 0.55 ? 252 : lerp(252, 246 - lvl * 16, ease((t - 0.55) / 0.45)); if (s > 6.4 && t < 0.03) continue; man(x, y - 7, 5); if (s < 6 && t < 0.94) { shape([[x - 7, y - 21], [x + 7, y - 21], [x + 4, y - 13], [x - 4, y - 13]], '#7a5a3c', CLAY, 1, 1.1); ell(x, y - 21, 6.4, 2.6); fill('#5a4030'); } }
    },
    // 王从伞盖下走下来，和大家站在一样高的地方
    humble({ s, now, half }) {
      const X = 214, H = 190, d = ramp(s, 1, 5), u = d * 5; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 26, 290, half); sides(H + 12); for (let m = 0; m < 5; m++) { const x0 = X - 20 - (5 - m) * 17, y = 222 - m * 17; path([[x0, y], [x0, y - 17], [X + 92, y - 17], [X + 92, y]]); g.closePath(); fill('#4a3a48'); ink(CLAY, 1, 1.4); for (const v of [6, 12]) seg(x0, y - v, X + 92, y - v, CLAY, 0.3, 0.8); }
      const cx = X + 40; seg(cx, 137, cx, 80, LAMP, 1, 2.2); g.beginPath(); g.moveTo(cx - 40, 88); g.quadraticCurveTo(cx - 20, 64, cx, 62); g.quadraticCurveTo(cx + 20, 64, cx + 40, 88); g.closePath(); fill('#4a3a72'); ink(KING, 1, 1.8); seg(cx - 40, 88, cx + 40, 88, KING, 1, 2); if (d > 0.1) dashed(() => ring(cx - 14, 126, 10, KING, 0.8 * ramp(d, 0.1, 0.4), 1.6), [3, 4]);
      const walk = ramp(s, 5, 6.6), m = Math.min(5, Math.floor(u)), f = u - m, sx = (j) => (j <= 0 ? cx - 14 : X - 28 - (j - 1) * 17), sy = (j) => 127 + j * 17; let x = lerp(sx(m), sx(m + 1), cl(f)), y = lerp(sy(m), sy(m + 1), cl(f) ** 2); if (u >= 5) { x = lerp(sx(5), 86, walk); y = lerp(sy(5), 236, walk); }
      [[24, 226], [48, 246], [122, 250], [150, 236], [-40, 244], [-120, 238], [-220, 246], [356, 246], [440, 240], [540, 248]].forEach(([px, py]) => { const a = Math.atan2(y - py, x - px); if (px < 200) gaze(px, py, a, 40, 0.6, LAMP, 0.2); man(px, py, 6.6); }); king(x, y, lerp(10, 7.2, d), 1); if (walk > 0.3) haze(x, y, 34, 0.3 * walk);
    },
    // 橙色光点站在土堆上喊，要大家夸他；喊得越多，看他的人越少
    praise({ s, now, half }) {
      const H = 196, X = 200, Y = 146, more = ramp(s, 0.4, 5), left = ramp(s, 3, 7); sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 18, 290, half); sides(H + 10); g.beginPath(); g.moveTo(X - 74, 234); g.quadraticCurveTo(X - 34, 156, X, 155); g.quadraticCurveTo(X + 34, 156, X + 74, 234); g.closePath(); fill('#3a3350'); ink(CLAY, 1, 1.6); for (let m = 0; m < 9; m++) seg(X - 44 + m * 11, 186 + (m % 3) * 12, X - 50 + m * 12, 196 + (m % 3) * 12, CLAY, 0.35, 0.9);
      for (let m = 0; m < 5; m++) { const t = (now * 0.42 + m / 5) % 1; for (const e of [0.42, -0.12, -0.62, Math.PI - 0.42, Math.PI + 0.12, Math.PI + 0.62]) { const c = e + Math.sin(m * 2.7 + e) * 0.12; g.beginPath(); g.arc(X, Y, 14 + t * lerp(40, 118, more) + Math.sin(m + e * 3) * 5, c - 0.13, c + 0.13); ink(HOT, (1 - t) * lerp(0.5, 1, more), lerp(1.2, 2.4, more)); } } man(X, Y - Math.abs(Math.sin(now * 5)) * 5 * more, 8.5, 1, HOT);
      [[42, 226], [70, 246], [106, 236], [124, 256], [276, 256], [294, 236], [330, 246], [358, 226], [-40, 240], [-130, 246], [440, 240], [530, 246]].forEach(([x, y], m) => { const go = ramp(s, 2.6 + ((m * 5) % 7) * 0.45, 5 + ((m * 5) % 7) * 0.45), e = x < X ? -1 : 1, px = x + e * go * 230, a = Math.atan2(Y - y, X - x); if (go < 0.98) { const q = ramp(s, 0.2, 1.8) * (1 - ramp(go, 0, 0.3)), u = cl(now * 0.5 % 1); g.beginPath(); g.moveTo(x, y - 8); g.quadraticCurveTo((x + X) / 2, (y + Y) / 2 - 16, X + e * 13, Y + 2); ink(WARM, 0.5 * q, 1.2); const v = 1 - u; haze(v * v * x + 2 * u * v * (x + X) / 2 + u * u * (X + e * 13), v * v * (y - 8) + 2 * u * v * ((y + Y) / 2 - 16) + u * u * (Y + 2), 9, q * Math.sin(Math.PI * u)); } gaze(px, y, go < 0.03 ? a : e < 0 ? Math.PI - 0.08 : 0.08, 50, 0.75, LAMP, 0.18); man(px, y, 6.2); if (go > 0.6) dashed(() => ring(x, y, 6.4, LAMP, 0.7 * ramp(go, 0.6, 1), 1.3), [3, 3]); });
    },
    // 台子上的玉柔柔地发着光；金光点走过去，到石头那边。粗粗的石头，托着一座屋子
    stone({ s, now, half }) {
      const H = 192, k = ramp(s, 1.2, 4.8), on = ramp(s, 4.6, 6.6); sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 24, 290, half); for (const [x, m] of [[-320, 0], [-190, 1], [-80, 0], [500, 0], [620, 1], [740, 0]]) (m ? house : bush)(x, H + 10, 1.2);
      const x0 = 296; haze(x0, 156, 96, 0.75 - 0.55 * on, JADE); path([[x0 - 42, 236], [x0 - 34, 190], [x0 + 34, 190], [x0 + 42, 236]]); g.closePath(); fill('#4a2630'); ink(CLAY, 1, 1.6); seg(x0 - 38, 214, x0 + 38, 214, CLAY, 0.6, 1); jade(x0, 156, 29, 1 - 0.3 * on); g.beginPath(); g.moveTo(x0 - 36, 191); g.quadraticCurveTo(x0 - 32, 172, x0 - 16, 180); g.quadraticCurveTo(x0, 188, x0 + 16, 180); g.quadraticCurveTo(x0 + 32, 172, x0 + 36, 191); g.closePath(); fill('#8e3f5c'); ink('255,214,226', 1, 1.4); for (const d of [-22, -8, 8, 22]) seg(x0 + d, 186, x0 + d * 1.1, 190, '255,214,226', 0.6, 1);
      haze(120, 226, 90, 0.75 * on); at(120, 0, 0, () => house(0, 214, 1.75, 0.3 + 0.7 * on)); for (const [x, y, r] of STONES) boulder(x, y, r);
      const x = lerp(258, 206, k), y = lerp(222, 238, k) - Math.abs(Math.sin(k * 14)) * 3; gaze(x, y, k < 0.04 ? -1.1 : Math.PI, 56, 0.7, GOLD, 0.2); sage(x, y, 9, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
