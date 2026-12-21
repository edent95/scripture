// 《约拿书》第 2 章故事版的画面：大鱼、深海、约拿的祷告。约拿 = 一点金光。规矩与画法见 kit.js 与 AGENTS.md「故事版配画面」。
// 祷告是诗：画面照诗里的字画（海流、海草、山的根基、地的门闩），不解释成别的。圣殿只画远处的轮廓。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';

export const BEATS = [
  { at: '安排了一条大鱼', set: 'deep', dur: 5, p: { depth: 0.25, y: 150, gold: 1 }, fish: 1 },
  { at: '三天三夜', set: 'belly', dur: 6, p: { glow: 0.75, up: 0 }, days: 1 },
  { at: '他的上帝祷告', set: 'belly', dur: 3.5, p: { glow: 1, up: 1 }, days: 2 },
  { at: '我在急难中', set: 'deep', dur: 5, p: { depth: 0.8, y: 205, gold: 1 }, call: 1 },
  { at: '你把我扔进深处', set: 'deep', dur: 5, p: { depth: 0.5, y: 158, gold: 0.9, swirl: 1, waves: 1 } },
  { at: '我从你眼前被赶走了', set: 'deep', dur: 5, p: { depth: 0.6, y: 200, gold: 0.9, temple: 0.85 }, look: 1 },
  { at: '海草缠在我的头上', set: 'deep', dur: 5, p: { depth: 0.85, y: 178, gold: 0.75, weed: 1, swirl: 0.35 } },
  { at: '山的根基', set: 'deep', dur: 5, p: { depth: 1, y: 212, gold: 0.5, roots: 1, bars: 1 } },
  { at: '从坑里拉了上来', set: 'deep', dur: 5, p: { depth: 0.55, y: 96, gold: 1, roots: 0.6, bars: 0 }, lift: 1 },
  { at: '来到你圣洁的殿', set: 'deep', dur: 5, p: { depth: 0.7, y: 205, gold: 0.55, temple: 1 }, look: 2 },
  { at: '虚空无用之物的人', set: 'idols', dur: 5, p: { gone: 1 } },
  { at: '用感谢的声音', set: 'belly', dur: 5, p: { glow: 1.25, up: 1 }, days: 2, thanks: 1 },
  { at: '吐在旱地上', set: 'shore', dur: 6, p: { day: 0.75 }, out: 1 },
];
const START = {
  deep: { depth: 0.05, y: 70, gold: 1, swirl: 0, waves: 0, temple: 0, weed: 0, roots: 0, bars: 0 },
  belly: { glow: 0.45, up: 0 }, idols: { gone: 0 }, shore: { day: 0.1 },
};
const BUBBLES = (() => { const r = seeded(5); return Array.from({ length: 46 }, () => [L + r() * (R - L), r(), 0.8 + r() * 2.4, r() * TAU]); })();

const sets = ({ g, at, bale, city, clouds, dawn, ell, fill, foam, hills, ink, jonah, light, moon, palm, path, ring, sea, seg, shout, sky, voice, water }) => {
  /** 大鱼：头朝左，原点在身体中间；open 嘴张多大；inside 肚子里的光 */
  function fish({ open = 0, inside = 0, now = 0 } = {}) {
    const tail = Math.sin(now * 1.8) * 12, o = open * 26;
    // 尾巴与鳍
    g.beginPath(); g.moveTo(112, -6); g.quadraticCurveTo(150, -14 + tail, 176, -48 + tail); g.quadraticCurveTo(168, -8 + tail, 180, 34 + tail); g.quadraticCurveTo(148, 12 + tail, 112, 6); g.closePath(); fill('#152242'); ink(GOLD, 0.95, 1.5);
    for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(120, 0); g.quadraticCurveTo(150, tail, 174, -48 + tail + n * 13.5); ink(GOLD, 0.35, 0.6); }
    g.beginPath(); g.moveTo(-6, -56); g.quadraticCurveTo(30, -92, 62, -78); g.quadraticCurveTo(52, -58, 66, -40); fill('#152242'); ink(GOLD, 0.9, 1.3); for (let n = 1; n < 6; n++) seg(4 + n * 10, -57 + n * 2.6, 20 + n * 8, -80 + n * 1.5, GOLD, 0.35, 0.6);
    // 身体
    g.beginPath(); g.moveTo(-128, -4 - o * 0.6); g.bezierCurveTo(-104, -62, 40, -84, 116, -8); g.lineTo(116, 8); g.bezierCurveTo(50, 70, -62, 74, -112, 22 + o); g.quadraticCurveTo(-86, 12 + o * 0.35, -70, 6); g.quadraticCurveTo(-96, 2, -128, -4 - o * 0.6); g.closePath();
    fill('#111b36'); ink(GOLD, 0.98, 1.8);
    g.save(); g.clip();
    if (open > 0.02) { g.beginPath(); g.moveTo(-128, -4 - o * 0.6); g.quadraticCurveTo(-96, 2, -70, 6); g.quadraticCurveTo(-86, 12 + o * 0.35, -112, 22 + o); g.closePath(); fill('#04060e'); }
    if (inside > 0.01) light(-4, 8, 7, GOLD, inside);
    for (let c = 0; c < 9; c++) for (let q = -4; q <= 4; q++) { const x = -40 + c * 17 + (q & 1) * 8.5, y = q * 12.5 - 4; g.beginPath(); g.arc(x, y, 9, Math.PI * 0.55, Math.PI * 1.45); ink(PALE, 0.42, 0.8); } // 鳞
    for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(-100, 24 + n * 4 + o * 0.5); g.quadraticCurveTo(-20, 52 + n * 3, 70, 34 + n * 3); ink(PALE, 0.3, 0.6); } // 肚皮的褶
    g.restore();
    for (const n of [0, 1, 2]) { g.beginPath(); g.arc(-66 + n * 7, -6, 30, -0.75, 0.75); ink(GOLD, 0.65 - n * 0.14, 1); } // 鳃
    ell(-84, -20, 6.5, 6.5); fill('#0a1022'); ink(GOLD, 1, 1.3); ell(-85, -21, 2, 2); fill(`rgba(${LAMP},0.9)`); for (const n of [9, 12]) { ell(-84, -20, n, n, 0, Math.PI * 1.1, Math.PI * 1.9); ink(GOLD, 0.5, 0.8); }
    g.beginPath(); g.moveTo(-26, 30); g.quadraticCurveTo(-8, 62, 24, 64); g.quadraticCurveTo(14, 42, 8, 32); g.closePath(); fill('#1a2849'); ink(GOLD, 0.9, 1.1); for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(-20 + n * 6, 32); g.quadraticCurveTo(-6 + n * 5, 52, 6 + n * 4, 62); ink(GOLD, 0.35, 0.6); }
  }
  /** 圣殿的轮廓：台阶、两根柱子、高高的门；(x, y) 是台阶脚下的中间 */
  function temple(x, y, a, now) {
    if (a <= 0.02) return;
    at(x, y, 0, () => {
      g.globalAlpha = cl(a);
      light(0, -26, 9, GOLD, 0.35 * a);
      for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(-44 + n * 4, -4 - n * 4, 88 - n * 8, 4); fill('#1c2948'); ink(GOLD, 0.8, 0.8); }
      g.beginPath(); g.rect(-27, -66, 54, 50); fill('#18233f'); ink(GOLD, 0.95, 1.2); for (let q = 0; q < 8; q++) seg(-27, -60 + q * 5.6, 27, -60 + q * 5.6, GOLD, 0.22, 0.5);
      g.beginPath(); g.rect(-32, -71, 64, 5); fill('#1c2948'); ink(GOLD, 0.95, 1);
      g.beginPath(); g.rect(-8, -48, 16, 32); fill(`rgba(${GOLD},${0.55 + 0.12 * Math.sin(now * 1.4)})`); ink(GOLD, 1, 1); seg(0, -48, 0, -16, '40,34,20', 0.7, 0.8);
      for (const d of [-1, 1]) { g.beginPath(); g.rect(d * 18 - 2.6, -56, 5.2, 40); fill('#22335a'); ink(GOLD, 0.95, 1); ell(d * 18, -58, 5, 3.4); fill('#22335a'); ink(GOLD, 0.95, 1); for (const q of [-1, 1]) seg(d * 18 + q, -54, d * 18 + q, -17, GOLD, 0.35, 0.5); }
      for (let n = 0; n < 15; n++) { const t = Math.PI + (n / 14) * Math.PI; seg(Math.cos(t) * 50, -36 + Math.sin(t) * 46, Math.cos(t) * (n % 2 ? 58 : 66), -36 + Math.sin(t) * (n % 2 ? 54 : 62), GOLD, 0.5, 0.8); }
      g.globalAlpha = 1;
    });
  }
  const strand = (x, y, h, bend, a, w = 1.2) => { const pts = []; for (let k = 0; k <= 1.001; k += 0.05) pts.push([x + bend(k), y - h * k]); path(pts); ink('120,168,150', a, w); for (let n = 2; n < 20; n += 2) { const [px, py] = pts[n], d = n % 4 ? 1 : -1; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + d * 7, py - 5, px + d * 9, py + 1); ink('120,168,150', a * 0.8, 0.9); } };

  return {
    deep({ s, now, p, B }) {
      const d = p.depth, q = g.createLinearGradient(0, -60, 0, 300), jx = 200;
      const c = (a, b) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], d))).join(',')})`;
      q.addColorStop(0, c([36, 62, 106], [8, 13, 28])); q.addColorStop(1, c([14, 25, 52], [4, 6, 14]));
      g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
      // 海面透下来的光，越深越暗
      for (let n = 0; n < 9; n++) { const x = -60 + n * 66 + Math.sin(now * 0.3 + n) * 10; path([[x, -120], [x + 22, -120], [x - 34, 250], [x - 92, 250]]); g.closePath(); const w = g.createLinearGradient(0, -80, 0, 230); w.addColorStop(0, `rgba(${LAMP},${0.13 * (1 - d)})`); w.addColorStop(1, `rgba(${LAMP},0)`); fill(w); }
      // 海面与漫过去的巨浪
      const top = lerp(26, -90, d) + p.waves * 74;
      for (let k = 0; k < 3 + Math.round(p.waves * 4); k++) { const pts = []; for (let x = L; x <= R; x += 9) pts.push([x, top + k * 13 + Math.sin(x * 0.02 + now * (0.9 + k * 0.1) + k) * (5 + p.waves * 9) + Math.sin(x * 0.043 - now + k * 2) * 3]); for (const m of [0, 3.4, 6.8]) { path(pts.map(([x, y]) => [x, y + m])); ink(PALE, (m ? 0.24 : 0.75) - k * 0.06, m ? 0.6 : 1.2); } }
      // 远处横着的水纹
      for (let k = 0; k < 13; k++) { const y = 70 + k * 19; g.beginPath(); for (let x = L; x <= R; x += 14) { const yy = y + Math.sin(x * 0.013 + k * 1.7 + now * 0.25) * 4; x === L ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(PALE, 0.085, 0.7); }
      if (p.temple > 0.02) temple(200, 92, p.temple, now);
      // 山的根基：从上面压下来的山，一直扎到底；下面是坑
      if (p.roots > 0.02) { g.globalAlpha = cl(p.roots); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { const x = 200 + e * (62 + m * 74), pts = [[x + e * 92, -160], [x + e * 66, 20 + m * 14], [x + e * 30, 118 + m * 10], [x + e * 2, 226 - m * 18], [x - e * 13, 150 + m * 6], [x - e * 26, 60], [x - e * 38, -160]]; path(pts); g.closePath(); fill(`rgb(${14 + m * 5},${20 + m * 7},${38 + m * 10})`); ink(PALE, 0.75 - m * 0.15, 1.2); for (let n = 1; n < 9; n++) seg(x - e * (34 - n * 3.2), -40 + n * 26, x + e * (70 - n * 8), -52 + n * 28, PALE, 0.22, 0.6); } g.beginPath(); g.moveTo(L, 262); g.quadraticCurveTo(110, 250, 146, 232); g.quadraticCurveTo(200, 268, 254, 232); g.quadraticCurveTo(290, 250, R, 262); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#0a0f1f'); ink(PALE, 0.7, 1.2); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(L, 262 + n * 6); g.quadraticCurveTo(200, 254 + n * 6, R, 262 + n * 6); ink(PALE, 0.2, 0.6); } g.globalAlpha = 1; }
      // 海流一圈圈围着
      if (p.swirl > 0.02) for (let n = 0; n < 7; n++) { const w = 26 + n * 16, t = now * (0.55 - n * 0.04) + n * 0.9; for (const e of [0, Math.PI]) { ell(jx, p.y, w * 1.25, w * 0.62, -0.12, t + e, t + e + 2.1); ink(n % 2 ? PALE : LAMP, p.swirl * (0.75 - n * 0.075), 1.3); } }
      if (B.look || B.lift) { const len = ramp(s, 0.6, 3.6), y1 = B.lift ? -60 : 74; if (B.look === 2) { const pts = []; for (let k = 0; k <= len; k += 0.03) pts.push([jx + Math.sin(k * 9 + now) * 5 * (1 - k), lerp(p.y - 8, y1, k)]); if (pts.length > 1) { path(pts); ink(GOLD, 0.9, 1.4); light(...pts.at(-1), 2, GOLD, 0.9); } } else if (B.look) for (let k = 0; k < 14; k++) if (k / 14 < len) seg(jx, lerp(p.y - 10, y1, k / 14), jx, lerp(p.y - 10, y1, (k + 0.45) / 14), GOLD, 0.7, 1); if (B.lift) for (const e of [-1, 1]) for (let n = 0; n < 5; n++) seg(jx + e * (5 + n * 5), p.y + 12 + n * 6, jx + e * (5 + n * 5), p.y + 40 + n * 26, GOLD, 0.6 - n * 0.1, 1); } // 拉上来：身下拖着往上的线
      if (B.call) { shout(jx, p.y, 1 - 0.6 * ramp(s, 2.4, 4), 150); voice(jx, p.y - 4, ramp(s, 2.4, 4)); }
      jonah(jx, p.y, p.gold, 4.4);
      // 海草从底下长上来，缠住
      if (p.weed > 0.02) { for (let n = 0; n < 16; n++) { const x = 20 + n * 24; strand(x, 320, (70 + (n * 37) % 50) * p.weed, (k) => Math.sin(k * 5 + now * 0.8 + n) * 7, 0.55, 1); } for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1; strand(jx + e * (12 + n * 5), 320, (320 - p.y + 18) * p.weed, (k) => -e * (12 + n * 5) * k * k * 1.1 + Math.sin(k * 7 + n + now * 0.7) * 9 * (0.4 + k), 0.9, 1.4); } for (let n = 0; n < 4; n++) { ell(jx, p.y - 7 + n * 5, 13 - n, 5, 0.25 - n * 0.16, 0, TAU * cl(p.weed * 1.3 - n * 0.1)); ink('140,190,168', 0.9, 1.3); } }
      // 地的门闩：一根根合上
      if (p.bars > 0.02) for (let n = 0; n < 4; n++) { const t = cl(p.bars * 1.9 - n * 0.3), y = 122 + n * 17; for (const e of [-1, 1]) { const x = 200 + e * lerp(190, 0, t); g.beginPath(); g.rect(e < 0 ? x - 78 : x, y, 78, 7); fill('#1c2541'); ink(GOLD, 0.95 * cl(p.bars * 3), 1.1); for (let m = 0; m < 5; m++) { ell(x + e * (9 + m * 15), y + 3.5, 1.1, 1.1); fill(`rgba(${GOLD},${0.8 * cl(p.bars * 3)})`); } } if (t > 0.95) { g.beginPath(); g.rect(194, y - 3, 12, 13); fill('#26304f'); ink(GOLD, 1, 1.2); } }
      for (const [x, t0, r, w] of BUBBLES) { const t = (t0 + now * 0.05) % 1; ell(x + Math.sin(now + w) * 4, 300 - t * 330, r, r); ink(LAMP, 0.4 * Math.sin(Math.PI * t), 0.7); }
      if (B.fish) { const x = lerp(560, 226, ramp(s, 0.2, 2.6)) - 34 * ramp(s, 2.6, 4.6), eat = ramp(s, 2.1, 2.8); at(x + 34, p.y + 4, Math.sin(now * 0.9) * 0.03, () => fish({ open: ramp(s, 0.6, 1.7) * (1 - ramp(s, 2.7, 3.4)), inside: eat * 0.85, now })); if (eat < 0.5) jonah(jx, p.y, 1, 4.4); }
    },
    belly({ s, now, p, B }) {
      const br = 1 + 0.018 * Math.sin(now * 1.2);
      g.fillStyle = '#070b18'; g.fillRect(L, -400, R - L, 1100);
      at(200, 158, Math.sin(now * 0.5) * 0.025, () => {
        for (let n = 10; n >= 0; n--) { ell(0, 0, (54 + n * 44) * br, (40 + n * 27) * br); fill(`rgb(${15 + n * 2},${17 + n * 2},${32 + n * 3})`); ink(n % 2 ? PALE : GOLD, 0.24 + n * 0.022, 0.9); }
        // 一根根肋骨
        for (let n = 0; n < 9; n++) for (const e of [-1, 1]) { const x = e * (34 + n * 36); g.beginPath(); g.moveTo(x * 0.62, -52 - n * 17); g.bezierCurveTo(x * 1.35, -30 - n * 6, x * 1.35, 34 + n * 8, x * 0.7, 62 + n * 16); ink(GOLD, 0.62 - n * 0.035, 3.4); g.beginPath(); g.moveTo(x * 0.62 - e * 2, -50 - n * 17); g.bezierCurveTo(x * 1.35 - e * 4, -30 - n * 6, x * 1.35 - e * 4, 34 + n * 8, x * 0.7 - e * 2, 60 + n * 16); ink('30,26,30', 0.9, 1.2); }
        for (let n = 0; n < 23; n++) { ell(-330 + n * 30, -70 - 0.0009 * (-330 + n * 30) ** 2 * -1 * 0.4 - 24, 7, 4.5); fill('#1a2138'); ink(GOLD, 0.6, 1); } // 脊骨
        // 水积在底下
        for (let n = 0; n < 6; n++) { g.beginPath(); for (let x = -300; x <= 300; x += 10) { const y = 58 + n * 7 + Math.sin(x * 0.04 + now * 0.9 + n) * 1.8; x === -300 ? g.moveTo(x, y) : g.lineTo(x, y); } ink(PALE, 0.4 - n * 0.05, 0.8); }
        const gy = 34;
        for (let n = 0; n < 7; n++) { const w = (30 - n * 3) * (0.7 + 0.3 * Math.sin(now * 1.5 + n)); seg(-w, 60 + n * 6, w, 60 + n * 6, GOLD, p.glow * (0.6 - n * 0.07), 1); }
        if (p.up > 0.02) { for (let n = -2; n <= 2; n++) { const pts = [], len = p.up; for (let k = 0; k <= len; k += 0.04) pts.push([n * (3 + k * (B.thanks ? 34 : 9)) + Math.sin(k * 6 + now + n) * 3, gy - 10 - k * 150]); if (pts.length > 1) { path(pts); ink(GOLD, 0.75 - Math.abs(n) * 0.13, 1.2); } } }
        if (B.thanks) for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, k = ramp(s, 0.3, 2.4) * (n % 2 ? 34 : 50) + Math.sin(now * 2 + n) * 2; seg(Math.cos(t) * 14, gy + Math.sin(t) * 14, Math.cos(t) * (14 + k), gy + Math.sin(t) * (14 + k), GOLD, 0.65, 1.1); }
        jonah(0, gy, cl(p.glow), 4 + p.glow);
        // 三天三夜：三枚日与夜，一枚一枚走过
        if (B.days) for (let n = 0; n < 3; n++) { const t = B.days === 2 ? 1 : ramp(s, 0.4 + n * 1.7, 1.9 + n * 1.7), x = -62 + n * 62, y = -58; if (t <= 0.01) continue; ell(x, y, 13, 13); fill(`rgba(16,22,42,${t})`); ink(GOLD, t, 1.1); g.beginPath(); g.arc(x, y, 13, Math.PI / 2, Math.PI * 1.5); g.closePath(); fill(`rgba(${GOLD},${0.85 * t})`); for (let m = 0; m < 7; m++) { const a = Math.PI / 2 + (m / 6) * Math.PI; seg(x + Math.cos(a) * 16, y + Math.sin(a) * 16, x + Math.cos(a) * 20, y + Math.sin(a) * 20, GOLD, t, 1); } for (const [q, w] of [[5, -4], [7, 4], [3, 2]]) { ell(x + q, y + w, 0.9, 0.9); fill(`rgba(${LAMP},${t})`); } }
      });
    },
    idols({ now, p }) {
      sky(0.8); hills(196, L, R, 0.9);
      g.fillStyle = '#0e1730'; g.fillRect(L, 196, R - L, 600); for (let n = 0; n < 10; n++) seg(L, 196 + n * (5 + n), R, 196 + n * (5 + n), PALE, n ? 0.16 : 0.75, n ? 0.6 : 1.1);
      // 几座空心的石像：没有脸，只有一层壳，慢慢裂开、变淡；围着它们的小光转身就散了
      [[-120, 0.8], [-10, 0.75], [92, 1], [200, 1.3], [308, 1], [420, 0.8], [520, 0.7]].forEach(([x, k], n) => at(x, 204, 0, () => {
        g.scale(k, k); g.globalAlpha = 1 - 0.55 * p.gone;
        g.beginPath(); g.rect(-22, -9, 44, 9); fill('#17233f'); ink(PALE, 0.8, 1.1); g.beginPath(); g.rect(-17, -16, 34, 7); fill('#17233f'); ink(PALE, 0.8, 1);
        g.beginPath(); g.moveTo(-13, -16); g.lineTo(-15, -62); g.quadraticCurveTo(-14, -84, 0, -86); g.quadraticCurveTo(14, -84, 15, -62); g.lineTo(13, -16); g.closePath(); fill('#141e39'); ink(PALE, 0.9, 1.4);
        g.beginPath(); g.moveTo(-8, -18); g.lineTo(-9, -60); g.quadraticCurveTo(-8, -77, 0, -78); g.quadraticCurveTo(8, -77, 9, -60); g.lineTo(8, -18); g.closePath(); fill('#05070f'); ink(PALE, 0.5, 0.8);
        for (let q = 0; q < 6; q++) seg(-14.5, -58 + q * 7, -9, -58 + q * 7, PALE, 0.35, 0.6);
        g.beginPath(); g.moveTo(5, -86); g.lineTo(1, -72 + 0); g.lineTo(8, -58); g.lineTo(2, -58 + 34 * p.gone); g.lineTo(9, -58 + 42 * p.gone); ink(GOLD, 0.8 * p.gone, 1.1);
        g.globalAlpha = 1;
        for (const e of [-1, 1]) light(e * lerp(30, 34, p.gone), -5, 2.4, LAMP, 0.85 - 0.6 * p.gone + 0.05 * Math.sin(now * 2 + n + e));
      }));
    },
    shore({ s, now, p, B }) {
      sky(1 - p.day * 0.8); dawn(p.day); clouds(0.45);
      water(0, 5, 0.12, 176);
      const t = B.out ? ramp(s, 1.6, 3.2) : 0, back = ramp(s, 4, 6);
      at(lerp(-40, 60, ramp(s, 0, 1.4)) - back * 60, 192 + back * 30, 0.06, () => { g.scale(-0.72, 0.72); fish({ open: ramp(s, 0.9, 1.6) * (1 - ramp(s, 2.6, 3.4)), inside: 1 - ramp(s, 1.2, 1.7), now }); });
      water(3, 9, 0.12, 178); foam(5, 0.36);
      // 旱地
      g.beginPath(); g.moveTo(216, 330); g.quadraticCurveTo(236, 214, 292, 198); g.quadraticCurveTo(380, 178, R, 172); g.lineTo(R, 700); g.lineTo(216, 700); g.closePath(); fill('#1b2542'); ink(GOLD, 0.95, 1.5);
      for (let n = 1; n < 12; n++) { g.beginPath(); g.moveTo(222 + n * 3, 330); g.quadraticCurveTo(240 + n * 4, 214 + n * 8, 296 + n * 3, 198 + n * 8); g.quadraticCurveTo(384, 179 + n * 8, R, 173 + n * 8); ink(GOLD, 0.24, 0.6); }
      for (const [x, y, w] of [[352, 200, 9], [366, 203, 6], [264, 236, 7], [440, 196, 10], [520, 204, 7]]) { ell(x, y, w, w * 0.6, 0, Math.PI, TAU); fill('#24315a'); ink(PALE, 0.7, 0.9); }
      palm(388, 188, 46, 0.8); palm(404, 189, 33, 0.65);
      const bx = lerp(96, 318, t), by = lerp(186, 192, t) - Math.sin(Math.PI * t) * 66;
      if (s > 1.4 && B.out) { if (t < 1) for (let n = 1; n < 9; n++) { const q = cl(t - n * 0.035); ell(lerp(96, 318, q), lerp(186, 192, q) - Math.sin(Math.PI * q) * 66 + (n % 3), 1.8, 1.8); fill(`rgba(${LAMP},${0.6 - n * 0.06})`); } jonah(bx, by, 1, 4.4); if (t >= 1) for (let n = 0; n < 4; n++) ring(bx, by, 10 + n * 8 * ramp(s, 3.2, 4.4), GOLD, 0.5 - n * 0.11, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
