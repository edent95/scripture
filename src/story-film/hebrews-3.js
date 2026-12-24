// 《希伯来书》第 3 章的画面：摩西是家里的仆人，耶稣是儿子；旷野四十年，硬着心的人没有走进安息之地。
// 摩西 小一点的金光加一根杖；儿子 大的金光带光芒。安息之地 = 天亮着的青绿山谷（heb3 的 rest），第 4 章也用。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, HOLY, RED, RND, SOIL, WARM, scatter } from './hebrews-1.js';
import { heb2 } from './hebrews-2.js';

/** 第 4–7 章也用：rest 安息之地，trek 一队走在旷野里的人，sun 太阳，river 横着的河，tents 几顶长帐篷 */
export const heb3 = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, seg } = K, H = heb2(K), { P, S, haze, poly, home, fade } = H;
  /** 安息之地：远处一片天亮着的青绿山谷，屋子、棕榈、麦子。脚下在 y，x 从 x0 到 x1 */
  const rest = (x0, x1, y, now, a = 1, z = 1) => fade(a, () => { const w = x1 - x0, m = (x0 + x1) / 2; haze(m, y - 34 * z, w * 0.62, 0.85, '255,214,140'); g.beginPath(); g.moveTo(x0, y); g.bezierCurveTo(x0 + w * 0.15, y - 44 * z, x0 + w * 0.32, y - 50 * z, x0 + w * 0.48, y - 26 * z); g.bezierCurveTo(x0 + w * 0.64, y - 62 * z, x0 + w * 0.86, y - 48 * z, x1, y); g.closePath(); fill('#3f6a52'); ink('196,226,150', 1, 1.5); g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(m, y - 26 * z, x1, y); g.closePath(); fill('#5a8a56'); ink('216,238,160', 0.9, 1.2); for (let n = 0; n < Math.max(2, Math.round(w / 70)); n++) { const x = x0 + w * ((n + 0.5) / Math.max(2, Math.round(w / 70))); home(x, y - 8 * z, 0.4 * z, 1); palm(x + 20 * z, y - 6 * z, 26 * z, 1); } for (let n = 0; n < w / 8; n++) P.wheat(x0 + 8 + n * 8, y + 2, 11 * z, now, 1); });
  /** 太阳：沿着一道弧从左到右，t 0–1 */
  const sun = (t, a = 1, r = 13) => { const x = lerp(-40, 440, t), y = 120 - Math.sin(Math.PI * t) * 96; haze(x, y, 90, 0.6 * a, '255,206,130'); ell(x, y, r, r); fill(`rgba(255,214,140,${a})`); };
  /** 横在地上的河，上沿 y、宽 h */
  const river = (y, h, now) => { g.fillStyle = '#24508c'; g.fillRect(L, y, R - L, h); seg(L, y, R, y, LAMP, 0.9, 1.4); seg(L, y + h, R, y + h, LAMP, 0.6, 1.1); for (let n = 0; n < 40; n++) { const t = (now * 0.08 + RND[n]) % 1, x = lerp(L, R, t); seg(x, y + 3 + RND[n + 40] * (h - 6), x + 24, y + 3 + RND[n + 40] * (h - 6), LAMP, 0.7 * Math.sin(Math.PI * t), 1.1); } };
  const tents = (list, lit = 0.6) => list.forEach(([x, y, k]) => S.longTent(x, y, k, lit, 1));
  /** 一队人沿着 F(t) 走，头在 t */
  const trek = (F, t, n, gap, now, o = {}) => { for (let m = n - 1; m >= 0; m--) { const q = t - m * gap; if (q < 0 || q > 1) continue; const [x, y] = F(q); light(x + ((m * 7) % 5) - 2, y + ((m * 5) % 7) - 3 - H.walk(now + m, o.stop ? 0 : 1), o.r || 4.4, o.c || LAMP, o.a ?? 1); } };
  return { ...H, rest, sun, river, tents, trek };
};

export const BEATS = [
  { at: '他是上帝派出来的使者', set: 'think', dur: 7.5, p: {} },
  { at: '在上帝的家里也很忠心', set: 'tend', dur: 7.5, p: {} },
  { at: '就像盖房子的人比房子更尊贵', set: 'build', dur: 8, p: {} },
  { at: '而造了万有的，是上帝', set: 'made', dur: 7.5, p: {} },
  { at: '替那些将来才要说明的事', set: 'point', dur: 7.5, p: {} },
  { at: '却是儿子，这个家归他管', set: 'heir', dur: 7.5, p: {} },
  { at: '我们就是他的家', set: 'stones', dur: 7.5, p: {} },
  { at: '今天你们如果听见他的声音', set: 'voice', dur: 7.5, p: {} },
  { at: '「就不要硬着心，像在旷野里', set: 'hard', dur: 7.5, p: {} },
  { at: '你们的祖先试探我', set: 'test', dur: 7.5, p: {} },
  { at: '有四十年之久', set: 'forty', dur: 8, p: {} },
  { at: '他们绝不能进入我的安息', set: 'shut', dur: 7.5, p: {} },
  { at: '离开了永活的上帝', set: 'leave', dur: 7.5, p: {} },
  { at: '你们要天天互相鼓励', set: 'daily', dur: 8, p: {} },
  { at: '牢牢握到最后', set: 'keep', dur: 7.5, p: {} },
  { at: '摩西从埃及带出来的所有人', set: 'egypt', dur: 7.5, p: {} },
  { at: '倒在旷野里的人', set: 'fell', dur: 7.5, p: {} },
  { at: '他们进不去，是因为不信', set: 'border', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOLK = scatter(12, 50, 350, 226, 260, 41, 30);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky } = K, H = heb3(K), { P, T, S, C, land, son, high, fall, folk, walk, home, seat, bad, haze, box, poly, rest, sun, river, tents, trek } = H;
  const ray = (x, y, k, n = 0) => { S.moses(x, y, k, 1); if (n) haze(x, y, 60 * k, 0.5); };
  /** 泥砖墙，砌到第 k 成；每块砖从右边飞过来 */
  const wall = (x, y, cols, rows, k, w = 20, h = 11) => { const N = cols * rows; for (let m = 0; m < N; m++) { const q = cl(k * (N + 6) - m) / 1, r = Math.floor(m / cols), c = m % cols; if (q <= 0) return; const t = cl(q / 3 + (q >= 1 ? 0.7 : 0)); box(x + c * w + (r % 2) * 4 - 2, y - (r + 1) * h - (1 - t) * 12, w - 1, h - 1, ['#5a4238', '#64493c', '#523c36'][(c + r) % 3], CLAY, 0.85 * t, 1); } };
  return {
    think({ s, now }) {
      // 高处的光差出一点金光，顺着山路走下来，到了村子中间；众人都围过来，朝着他
      const k = ramp(s, 0.2, 4.4), F = (t) => [lerp(286, 200, t) + Math.sin(t * 7) * 26 * (1 - t), lerp(66, 226, t)]; land(198, { hill: 0.6 }); poly([[150, 200], [214, 120], [262, 62], [318, 60], [372, 122], [460, 200]], '#26304e', PALE, 0.8, 1.5); high(290, 20, 170, 1); const pts = []; for (let t = 0; t <= 1; t += 0.04) pts.push(F(t)); path(pts); ink(CLAY, 0.45, 5); home(56, 214, 0.9, 0.9); home(-70, 218, 0.8, 0.8); home(498, 214, 0.8, 0.8, 1); FOLK.forEach(([x, y, t], n) => { const q = ramp(s, 3 + (n % 4) * 0.3, 6.4), d = x < 200 ? -1 : 1; folk([[lerp(x, 200 + d * (34 + (n % 4) * 20), q), y, n]], now, q * 0.8, 6); }); const [x, y] = F(k); son(x, y - walk(now, k < 1 ? 1 : 0), lerp(9, 13, k), now);
    },
    tend({ s, now }) {
      // 会幕里七盏灯还没亮；摩西拿着杖走过去，灯一盏盏亮起来
      T.inside(214); const V = T.near({ x: 236, y: 226, k: 62 }), k = ramp(s, 0.4, 5.6); haze(236, 110, 200, 0.6 * k); T.lampstand(V, 0, 0, now, { lit: k * 7 }); ray(lerp(20, 128, ramp(s, 0.2, 3.4)), 214 - walk(now, s < 3.4 ? 1 : 0), 2, 1);
    },
    build({ s, now }) {
      // 金光来回走，把泥砖一块块砌成墙，再搁上屋顶；房子盖好了，他站在前面，比房子更亮
      const k = ramp(s, 0, 5), e = ramp(s, 5, 6.8); land(222, { hill: 0.6 }); wall(80, 222, 8, 10, k); if (k > 0.96) { box(72, 98, 176, 13, '#4a4258', CLAY, (k - 0.96) * 25, 1.8); box(142, 158, 40, 64, '#1a1220', CLAY, (k - 0.96) * 25, 1.5); } for (let n = 0; n < 4; n++) box(330 + (n % 2) * 22, 250 - Math.floor(n / 2) * 11 - 10, 20, 10, '#5a4238', CLAY, 1 - e, 1); const x = lerp(290 - Math.abs(Math.sin(s * 2.2)) * 50, 290, e), y = lerp(222 - k * 100, 188, e); son(x, y, lerp(12, 19, e), now); ray(60, 236, 1.5); haze(290, 188, 200, 0.6 * e);
    },
    made({ s, now }) {
      // 先只看见一座屋子；镜头退开，看见整个村子、山、海，和满天的星；上面是造了这一切的光
      const k = ramp(s, 0.2, 5.6), z = lerp(2.6, 0.62, k); sky(0.4 + 0.6 * k); high(200, -10, 260, 0.3 + 0.8 * k); g.save(); g.translate(200, 214); g.scale(z, z); g.translate(-200, -214); hills(180, -1400, 1700, 0.7); S.earth(196, SOIL, CLAY, 0.6); for (const [x, w, h] of [[-120, 240, 90], [60, 160, 60], [420, 260, 110], [640, 220, 80], [-380, 260, 100]]) poly([[x - w / 2, 198], [x - w * 0.2, 198 - h * 0.7], [x, 198 - h], [x + w * 0.24, 198 - h * 0.64], [x + w / 2, 198]], '#26304e', PALE, 0.8, 1.4); g.fillStyle = '#24508c'; g.fillRect(-1400, 290, 3100, 700); seg(-1400, 290, 1700, 290, LAMP, 0.9, 1.6); for (const [x, y, q] of [[80, 226, 0.8], [320, 228, 0.8], [130, 262, 0.9], [276, 264, 0.9], [-40, 250, 0.8], [440, 250, 0.8], [-160, 230, 0.7], [560, 232, 0.7]]) home(x, y, q, 0.9); home(200, 224, 1, 1); palm(20, 270, 50, 1); palm(380, 274, 50, 1); g.restore(); for (let n = 0; n < 50; n++) { ell(L + RND[n] * 1240, RND[n + 60] * 130 - 10, 1.4, 1.4); fill(`rgba(255,250,236,${k})`); }
    },
    point({ s, now }) {
      // 夜里，摩西站在山头上举着火把；火光只照到近处，远处天边慢慢亮起来，金光正从那里出来
      const k = ramp(s, 1, 6); sky(1 - 0.5 * k); K.dawn(0.7 * k); hills(196, L, R, 0.8); S.earth(198, SOIL, CLAY, 0.6); haze(316, 190, 200, 0.9 * k); g.save(); g.beginPath(); g.rect(L, -400, R - L, 598); g.clip(); son(316, lerp(212, 160, k), 15, now, k); g.restore(); poly([[L, 300], [L, 190], [-60, 158], [30, 140], [130, 146], [176, 176], [220, 230], [260, 300]], '#1d2744', PALE, 0.9, 1.7); seg(120, 146, 120, 92, CLAY, 1, 3.4); S.fire(120, 92, 0.5, now, 1); haze(120, 86, 110, 0.7, '244,176,96'); ray(82, 126, 2.1); [[-30, 226], [30, 214], [84, 224], [130, 244], [60, 252]].forEach(([x, y], n) => light(x, y, 5, LAMP, 1));
    },
    heir({ s, now }) {
      // 一间大屋：摩西拄着杖守在门边；儿子走进来，坐到正中的座位上，屋里的灯全亮了
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 3.2, 5.6); g.fillStyle = '#1c1a30'; g.fillRect(L, -400, R - L, 700); for (let r = 0; r < 18; r++) for (let n = 0; n < 40; n++) seg(L + n * 32 + (r % 2) * 16, r * 13 - 12, L + n * 32 + (r % 2) * 16, r * 13 + 1, CLAY, 0.1, 0.8); S.earth(226, '#33293a', CLAY, 0.7); haze(236, 150, 260, 0.75 * b); box(24, 96, 62, 130, '#0c1226', CLAY, 1, 2); box(16, 84, 78, 12, '#6a4a3a', CLAY, 1, 1.4); for (const x of [156, 318, -120, 470, 620]) { poly([[x - 16, 96], [x + 16, 96], [x + 13, 102], [x - 13, 102]], '#5a4030', CLAY, 1, 1.1); P.lamp(x, 96, 0.8, now, 0.15 + 0.85 * b); } seat(236, 228, 1.15, b); ray(112, 214, 1.8); son(lerp(52, 236, k), lerp(200, 148, ramp(k, 0.6, 1)) - walk(now, k < 1 ? 1 : 0), 14, now);
    },
    stones({ s, now }) {
      // 众人的光一点一点靠拢，排成一座房子的样子：墙、屋顶、门；金光住在里面
      const k = ramp(s, 0.4, 5), Q = []; land(236, { hill: 0.6 }); for (let r = 0; r < 7; r++) for (let n = 0; n < 8; n++) if (r > 4 || n < 3 || n > 4) Q.push([95 + n * 30 + (r % 2 ? 4 : -4), 227 - r * 18]); Q.forEach(([x, y], n) => { const q = ramp(k, (n % 9) * 0.05, 0.6 + (n % 9) * 0.044), X = lerp(-60 + RND[n] * 520, x, q), Y = lerp(200 + RND[n + 40] * 66, y, q); H.fade(q, () => box(X - 14, Y - 8.5, 28, 17, '#64493c', CLAY, 1, 1.2)); folk([[X, Y, n]], now, q, 5); }); H.fade(ramp(k, 0.9, 1), () => box(68, 98, 264, 12, '#4a4258', CLAY, 1, 1.8));
      son(200, 212, 12, now, ramp(k, 0.8, 1)); home(-130, 236, 0.9, 0.5); home(530, 236, 0.9, 0.5);
    },
    voice({ s, now }) {
      // 清早，营地上空的云里有声音像光粒一样落下来；帐篷一顶顶亮了，人走到门口来听
      const k = ramp(s, 0.6, 5); S.day(0.15 + 0.25 * k); S.desert(170, { n: 14 }); S.cloud(200, 58, 130, 34, now, 0.4 + 0.6 * k, 1, 34, 7); const Q = [[62, 224, 0.95], [200, 216, 0.95], [338, 224, 0.95], [-90, 222, 0.9], [490, 222, 0.9], [630, 224, 0.9], [-240, 224, 0.9]]; Q.forEach(([x, y, z], n) => { const q = ramp(k, n * 0.12, n * 0.12 + 0.3); tents([[x, y, z]], 0.15 + 0.85 * q); folk([[x, y + lerp(4, 26, q), n]], now, q, 6 * Math.max(0.01, q)); if (n < 3) for (let m = 0; m < 2; m++) fall(lerp(140, 260, n / 2) + m * 18, 88, x - 10 + m * 20, y - 24, now, { n: 9, a: k, ph: m * 0.4 }); });
    },
    hard({ s, now }) {
      // 同样的雨：左边松软的土喝进去，长出苗；右边的地硬成了石头，雨打上去都弹开
      const k = ramp(s, 0.6, 5.4); land(206, { clear: 0.8, hill: 0.5 }); S.cloud(200, 48, 170, 34, now, 0.7, 1, 40, 12); g.beginPath(); g.moveTo(L, 206); g.lineTo(192, 206); g.lineTo(186, 400); g.lineTo(L, 400); g.closePath(); fill(k > 0.5 ? '#3a2a20' : '#3f3028'); for (let n = 0; n < 60; n++) { const x = -410 + (n % 20) * 30 + (n % 3) * 7, y = 218 + Math.floor(n / 20) * 19, h = 17 * ramp(k, 0.2 + (n % 5) * 0.08, 0.7 + (n % 5) * 0.06); if (x > 178) continue; if (h > 1) { seg(x, y, x, y - h, '170,214,130', 1, 1.8); seg(x, y - h * 0.5, x + 5, y - h * 0.9, '170,214,130', 1, 1.5); seg(x, y - h * 0.4, x - 5, y - h * 0.8, '170,214,130', 1, 1.5); } } g.beginPath(); g.moveTo(206, 208); g.lineTo(R, 208); g.lineTo(R, 400); g.lineTo(212, 400); g.closePath(); fill('#5a5668'); ink('232,222,206', 0.9, 1.6); for (let n = 0; n < 16; n++) S.rock(224 + n * 40 + RND[n] * 14, 211 + (n % 3) * 3, 26 + RND[n + 9] * 24, 7 + RND[n + 20] * 9, '#5a5668'); for (let n = 0; n < 22; n++) { const x = 222 + n * 28, y = 212 + (n % 3) * 20; path([[x, y], [x + 9, y + 12], [x + 3, y + 22], [x + 15, y + 34]]); ink('20,18,32', k, 2.2); } for (let n = 0; n < 90; n++) { const t = (now * 0.8 + RND[n]) % 1, x = L + RND[n + 100] * 1240, y = lerp(80, 208, t); if (Math.abs(x - 200) > 190 && Math.abs(x - 200) < 230) continue; seg(x, y, x - 2, y + 11, LAMP, 0.7, 1.4); if (x > 212 && t > 0.8) for (const e of [-1, 1]) { ell(x + e * (t - 0.8) * 60, 206 - Math.sin((t - 0.8) * 15) * 9, 1.7, 1.7); fill(`rgba(${LAMP},0.9)`); } }
    },
    test({ s, now }) {
      // 磐石已经流出水来，地上也有吃的；可是一群人仍然围着摩西吵，身上冒出暗红的烟
      const k = ramp(s, 1.6, 5.6); S.day(0.15); S.desert(160, { n: 12 }); poly([[238, 214], [246, 150], [276, 104], [322, 92], [364, 120], [384, 170], [392, 214]], '#4a4a66', LAMP, 1, 1.8); for (let n = 0; n < 5; n++) seg(262 + n * 26, 130 + (n % 2) * 14, 268 + n * 26, 180, LAMP, 0.35, 1.1); path([[300, 160], [298, 186], [284, 214], [250, 232], [196, 246], [100, 262]]); ink('47,108,180', 1, 13); path([[300, 160], [298, 186], [284, 214], [250, 232], [196, 246], [100, 262]]); ink('190,220,255', 0.9, 3); P.flow((t) => [lerp(298, 110, t), lerp(200, 260, Math.sqrt(t))], now, { n: 10, sp: 0.3, c: '236,246,255' }); for (let n = 0; n < 34; n++) S.flake(-60 + RND[n] * 540, 236 + RND[n + 40] * 36, 3.4, n); ray(206, 200, 2); bad(96, 206, 150, 60, now, 0.7 * k, 14); [[60, 198], [92, 188], [124, 202], [74, 222], [108, 226], [146, 220], [36, 214]].forEach(([x, y], n) => { const q = ramp(k, n * 0.08, 0.4 + n * 0.08), X = x + Math.sin(now * 5 + n * 2) * 2 * q; light(X, y, 6, LAMP, 1 - 0.9 * q); light(X, y, 6, RED, q); });
    },
    forty({ s, now }) {
      // 太阳一遍遍升起落下，一队人在沙地上绕了一圈又一圈，脚印越来越密，还是回到原处
      const t = cl(s / 7), d = (t * 4) % 1, F = (q) => { const u = q * 6.283 * 3.2 + 2.6, v = 1 - 0.09 * Math.floor(q * 3.2); return [200 + (Math.cos(u) * 142 + Math.sin(u * 2 + 1) * 34 + Math.sin(u * 3.3) * 14) * v, 222 + (Math.sin(u) * 26 + Math.cos(u * 3 + 1) * 9) * v]; }; S.day(0.1 + 0.6 * Math.sin(Math.PI * d)); S.desert(168, { n: 8 }); sun(d); S.prints(F, t, LAMP, 1.1, 0.0042); for (let m = 12; m >= 0; m--) { const q = t - m * 0.012; if (q > 0) { const [x, y] = F(q); light(x, y - 4 - walk(now + m), m ? 5 : 6, LAMP, 1); } }
    },
    shut({ s, now }) {
      // 前面的山口外就是亮着的安息之地；雷声里大石头滚下来，把山口堵上，人停在这一边
      const k = ramp(s, 1.4, 5); sky(0.6); haze(200, 120, 200, 0.9 * (1 - 0.7 * k)); rest(110, 290, 168, now, 1); S.earth(168, SOIL, CLAY, 0.4); for (const e of [-1, 1]) poly([[200 + e * 46, 200], [200 + e * 56, 130], [200 + e * 84, 76], [200 + e * 130, 34], [200 + e * 200, 10], [200 + e * 640, -20], [200 + e * 640, 200]], '#1a2444', PALE, 0.8, 1.7); S.cloud(200, 20, 190, 30, now, 0.2, k, 40, 22); for (let n = 0; n < 16; n++) { const q = ramp(k, n * 0.045, 0.28 + n * 0.045), r = Math.floor(n / 5), x = 200 + ((n % 5) - 2) * 25 + (r % 2) * 10; if (q > 0) at(x + (n % 2 ? 60 : -60) * (1 - q), lerp(-20, 200 - r * 24, q * q), (1 - q) * 5, () => poly([[-17, 0], [-15, -15], [-3, -26], [11, -23], [18, -9], [15, 1]], ['#4a4a66', '#565470', '#403f58'][n % 3], LAMP, 0.9, 1.4)); } FOLK.forEach(([x, y], n) => light(lerp(200 + (x - 200) * 0.4, x, k), y + lerp(-4, 4, k), 5.6, LAMP, 1));
    },
    leave({ s, now }) {
      // 众人围着火；一点光转身走开，越走越远，越来越暗，火光照不到他了
      const k = ramp(s, 0.8, 6.4), X = lerp(150, 372, k); land(196, { hill: 0.6 }); { const q = g.createLinearGradient(200, 0, 400, 0); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(1, 'rgba(3,5,14,0.8)'); g.fillStyle = q; g.fillRect(200, -400, R, 1100); } high(96, 20, 150, 0.8); haze(96, 210, 170, 0.8, '244,176,96'); S.fire(96, 230, 1.1, now, 1); folk([[34, 214, 1], [44, 244, 2], [78, 260, 3], [120, 260, 4], [60, 200, 5]], now, 0.9, 7); tents([[-90, 214, 0.9], [-220, 218, 0.9]], 0.7); S.prints((t) => [lerp(150, 372, t), 246 - t * 34 + 9], k, LAMP, 1.3, 0.06); folk([[X, 246 - k * 34 - walk(now, k < 1 ? 1 : 0), 6]], now, 0.9 * (1 - ramp(k, 0, 0.5)), 7, 1 - 0.65 * k);
    },
    daily({ s, now }) {
      // 三个屋门口：天一亮，一个人端着灯去点隔壁快灭的灯；太阳又走一天，隔壁再去点下一家
      const t = cl(s / 7.4) * 3, i = Math.min(2, Math.floor(t)), f = t >= 3 ? 1 : t - i, X = [70, 200, 330, 460], day = Math.sin(Math.PI * f); sky(1 - 0.6 * day); K.dawn(0.6 * day); hills(190, L, R, 0.6); sun(f, 0.95, 11); S.earth(214, SOIL, CLAY, 0.7); X.concat([-60, 590]).forEach((x, n) => home(x, 214, 1.05, n <= i || n > 3 ? 1 : 0.1 + 0.9 * (n === i + 1 ? ramp(f, 0.6, 0.85) : 0))); X.forEach((x, n) => { const on = n === 0 || n <= i || (n === i + 1 && f > 0.7); folk([[x + 26, 240, n]], now, on ? 0.9 : 0, 7, on ? 1 : 0.5); }); const q = ramp(f, 0.1, 0.65), x = lerp(X[i] + 26, X[i + 1] + 4, q), y = 246 - walk(now, q > 0 && q < 1 ? 1 : 0); folk([[x - 10, y, 1]], now, 1, 7); P.lamp(x + 14, y + 6, 0.7, now, 1);
    },
    keep({ s, now }) {
      // 一个人护着火把走过山脊，风很大，火苗倒向后面，可是没有灭；一直走到山那头金光站着的地方
      const k = ramp(s, 0.2, 6.6), F = (x) => 214 - 26 * Math.sin((x - 20) / 58) - 0.09 * (x - 20), X = lerp(24, 298, k), y = F(X), calm = ramp(k, 0.85, 1); sky(0.8); hills(196, L, R, 0.6); haze(350, 150, 170, 0.7); g.beginPath(); g.moveTo(L, 320); for (let x = L; x <= R; x += 10) g.lineTo(x, x < 20 ? 214 + (20 - x) * 0.05 : x > 380 ? F(380) + (x - 380) * 0.05 : F(x)); g.lineTo(R, 320); g.closePath(); fill(SOIL); ink(CLAY, 0.9, 1.6); for (let n = 0; n < 18; n++) { const t = (now * 0.5 + RND[n]) % 1, u = lerp(R, L, t), v = 40 + RND[n + 20] * 150; g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u - 40, v - 8, u - 84, v + 2); ink(LAMP, 0.55 * Math.sin(Math.PI * t) * (1 - 0.7 * calm), 1.3); } son(350, F(350) - 18, 15, now); folk([[X, y - 12 - walk(now, k < 1 ? 1 : 0), 1]], now, 0.7, 7.4); seg(X + 14, y - 2, X + 17, y - 42, CLAY, 1, 3); at(X + 17, y - 42, -0.95 * (1 - calm), () => S.fire(0, 0, 0.42, now, 1)); haze(X + 12, y - 50, 70, 0.7, '244,176,96');
    },
    egypt({ s, now }) {
      // 埃及的高大塔门在左边；摩西带头，长长一队人走出来，走进右边的旷野
      const k = cl(s / 7); S.day(0.3); S.desert(190, { n: 12 }); S.pylon(20, 200, 1.1); palm(118, 204, 56, 1); S.pylon(-240, 200, 0.9); S.stack(130, 246, 5, 3); for (const x of [-120, -60]) palm(x, 208, 60, 1); const F = (t) => [lerp(-160, 372, t), 224 + Math.sin(t * 9) * 8]; for (let m = 34; m > 0; m--) { const q = 0.52 + k * 0.42 - m * 0.022; const [x, y] = F(q); light(x, y + ((m * 7) % 5) * 6 - 10 - walk(now + m), 5.2, LAMP, 1); } const [x, y] = F(0.55 + k * 0.42); ray(x, y - walk(now), 1.9, 1);
    },
    fell({ s, now }) {
      // 一条长长的脚印，沿路的光一点一点灭成空圈；只剩最后几点还往前走
      const k = cl(s / 7), F = (t) => [lerp(-20, 384, t) + Math.sin(t * 9) * 12, lerp(262, 186, t) + Math.sin(t * 6) * 9]; S.day(0.05); S.desert(160, { n: 16 }); moon(70, 50, 0.7); S.prints(F, 1, LAMP, 1.2, 0.018); for (let n = 0; n < 15; n++) { const t = 0.04 + n * 0.062, [x, y] = F(t), e = n % 2 ? 1 : -1, d = n > 12 ? 0 : ramp(k, n * 0.06, n * 0.06 + 0.16), z = lerp(1.2, 0.75, t); light(x + e * 13 * z, y - 6 + e * 8 * z, 6.4 * z, LAMP, 1 - d); if (d > 0.4) ring(x + e * 13 * z, y - 6 + e * 8 * z, 5.6 * z, PALE, 0.7 * d, 1.3); } for (let n = 0; n < 14; n++) { const x = n < 7 ? -400 + n * 52 : 420 + (n - 7) * 56; ring(x, 210 + (n % 4) * 13, 5, PALE, 0.6, 1.2); }
    },
    border({ s, now }) {
      // 河对岸就是亮着的安息之地；两点光走过去了，其余的停在河边，转身退回黑暗里
      const k = ramp(s, 0.4, 5), b = ramp(s, 2.6, 7); sky(0.8); hills(150, L, R, 0.6); rest(-420, 820, 150, now, 1, 1.15); river(152, 26, now); S.earth(178, SOIL, CLAY, 0.6); { const q = g.createLinearGradient(0, 190, 0, 290); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(1, `rgba(3,5,14,${0.75 * b})`); g.fillStyle = q; g.fillRect(L, 190, R - L, 300); } [[186, 0], [214, 0.5]].forEach(([x, d]) => { const y = lerp(216, 138, k); if (y > 150 && y < 180) for (let m = 0; m < 3; m++) seg(x - 12 + m * 3, y + 6 + m * 3, x + 12 - m * 3, y + 6 + m * 3, LAMP, 0.7, 1.1); folk([[x, y - walk(now + d, k < 1 ? 1 : 0), d]], now, ramp(k, 0.5, 1), 7.4); }); [[60, 206], [92, 216], [124, 204], [150, 222], [252, 220], [284, 206], [316, 218], [348, 206], [76, 238], [302, 242]].forEach(([x, y], n) => { light(x + (x - 200) * 0.14 * b, y + 34 * b - walk(now + n, b > 0 && b < 1 ? 1 : 0), 6, LAMP, 1 - 0.62 * b); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
