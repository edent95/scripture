// 《希伯来书》第 7 章的画面：麦基洗德迎接亚伯拉罕；利未的祭司一个接一个会死，换上一位永远活着的；献祭一次就做成了。
// 亚伯拉罕 金带一圈光，麦基洗德 淡紫白带窄金箍（照第 5 章的 mel），利未的祭司 橙。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { carve } from './1corinthians-1.js';
import { CLAY, RND, SOIL, WARM, scatter, yardFar, yardFront } from './hebrews-1.js';
import { heb6 } from './hebrews-6.js';

export const BEATS = [
  { at: '他出来迎接，给亚伯拉罕祝福', set: 'meet', dur: 8, p: {} },
  { at: '亚伯拉罕把得来的东西', set: 'tenth', dur: 7.5, p: {} },
  { at: '意思是「公义的王」', set: 'names', dur: 7.5, p: {} },
  { at: '没有族谱', set: 'line', dur: 8, p: {} },
  { at: '把最好的战利品分给他', set: 'best', dur: 7, p: {} },
  { at: '向自己的弟兄收十分之一', set: 'levi', dur: 7.5, p: {} },
  { at: '从来都是位分大的给位分小的祝福', set: 'bless', dur: 7.5, p: {} },
  { at: '那时利未还没有出生', set: 'unborn', dur: 8, p: {} },
  { at: '假如靠利未人作祭司', set: 'again', dur: 8, p: {} },
  { at: '祭司换了，律法也一定要跟着换', set: 'change', dur: 7.5, p: {} },
  { at: '明明是从犹大支派出来的', set: 'judah', dur: 7.5, p: {} },
  { at: '因为他有不能毁坏的生命', set: 'flame', dur: 7.5, p: {} },
  { at: '现在有了一个更好的盼望', set: 'bridge', dur: 7.5, p: {} },
  { at: '决不改变心意', set: 'sworn', dur: 7.5, p: {} },
  { at: '更好的约（上帝和人立的约定）的担保人', set: 'pledge', dur: 7.5, p: {} },
  { at: '从前的祭司有很多个', set: 'many', dur: 8, p: {} },
  { at: '替他们祈求', set: 'pray', dur: 7.5, p: {} },
  { at: '没有玷污', set: 'pure', dur: 7.5, p: {} },
  { at: '一次就永远做成了', set: 'once', dur: 8.5, p: {} },
  { at: '上帝起誓所立的，却是儿子', set: 'last', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOLK = scatter(12, 40, 360, 226, 262, 91, 30);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K, H = heb6(K), { P, S, C, T, land, son, high, fall, folk, walk, home, seat, haze, box, poly, fade, jar, room, aaron, mel, slabs, olive } = H;
  const abram = (x, y, now, r) => C.abram(x, y, now, r);
  const green = (H0, day = 0.4) => { sky(1 - day * 0.6); K.dawn(day); hills(H0 - 4, L, R, 0.7); S.earth(H0, '#34483c', '196,226,150', 0.6); };
  const scale = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -86, CLAY, 1, 4.4); poly([[-20, 2], [-14, -6], [14, -6], [20, 2]], '#8a6a3a', GOLD, 1, 1.3); for (const e of [-1, 1]) { const X = e * 38 * Math.cos(t), Y = -82 + e * 38 * Math.sin(t); seg(0, -82, X, Y, CLAY, 1, 3.6); seg(X, Y, X - 13, Y + 40, CLAY, 0.9, 1.1); seg(X, Y, X + 13, Y + 40, CLAY, 0.9, 1.1); g.beginPath(); g.moveTo(X - 17, Y + 40); g.quadraticCurveTo(X, Y + 54, X + 17, Y + 40); g.closePath(); fill('#8a6a3a'); ink(GOLD, 1, 1.4); } });
  return {
    meet({ s, now }) {
      // 打完仗回来的路上，亚伯拉罕身后跟着人和牲口；麦基洗德从城里下来，摆出饼和酒，光从高处落到亚伯拉罕身上
      const k = ramp(s, 0, 3.6), b = ramp(s, 3.6, 6.4); green(186); poly([[-10, 190], [30, 146], [110, 140], [160, 160], [196, 190]], '#26304e', CLAY, 0.6, 1.3); C.citadel(82, 146, 0.72); path([[92, 150], [110, 176], [140, 206], [260, 224], [460, 230]]); ink(CLAY, 0.3, 11); mel(lerp(92, 146, k), lerp(160, 222, k) - walk(now, k > 0 && k < 1 ? 1 : 0), lerp(6, 11, k), now); const X = (n) => lerp(440 + n, 262 + n, k); for (let n = 0; n < 7; n++) { const x = X(44 + (n % 4) * 24), y = 224 + Math.floor(n / 4) * 20; C.spear(x + 11, y + 12, 38); light(x, y - walk(now + n, k < 1 ? 1 : 0), 5.6, LAMP, 1); } S.donkey(X(160), 240, 0.8, k < 1 ? now * 5 : 0, 1); abram(X(0), 226 - walk(now, k < 1 ? 1 : 0), now, 9); fade(ramp(s, 2.8, 4), () => { P.table(196, 244, 56, 18); P.loaf(184, 240, 1); P.cup(208, 241, 0.8); }); high(262, 10, 150, b); for (let m = 0; m < 2; m++) fall(256 + m * 12, 30, 258 + m * 8, 210, now, { n: 12, a: b, ph: m * 0.4, w: 4 });
    },
    tenth({ s, now }) {
      // 东西分成十堆，一堆亮起来，由亚伯拉罕这边送到麦基洗德脚边
      const k = ramp(s, 2, 5.8); green(150); for (let n = 0; n < 9; n++) C.goods(n < 5 ? 150 + n * 50 : 200 + (n - 5) * 50, n < 5 ? 190 : 222, 0.62, ease(cl(s * 1.6 - n * 0.22))); const x = lerp(150, 74, k), y = lerp(222, 240, k) - Math.sin(Math.PI * k) * 14; haze(x, y - 10, 70, 0.4 + 0.6 * k); C.goods(x, y, 0.72, ease(cl(s * 1.6 - 1.4))); mel(42, 206, 12, now); abram(lerp(236, 122, k), 252 - walk(now, k > 0 && k < 1 ? 1 : 0), now, 8.4); C.citadel(30, 132, 0.4); for (const u of [470, 540, 610]) palm(u, 190, 64, 1); for (const u of [-90, -170]) olive(u, 200, 1, now);
    },
    names({ s, now }) {
      // 左边一座天平，晃着晃着平了；右边城门前，羊卧着，矛折下来当了犁；他站在中间
      const k = ramp(s, 0.2, 3), b = ramp(s, 2.8, 6); green(196, 0.3); haze(82, 170, 110, 0.7 * k); scale(82, 240, 1.15, 0.42 * Math.cos(s * 3.4) * (1 - k)); haze(310, 180, 120, 0.7 * b); C.citadel(312, 190, 0.8); for (const [x, y] of [[270, 236], [306, 250], [350, 238]]) S.sheep(lerp(x + 130, x, b), y, 0.9, b < 1 && b > 0 ? now * 4 : 0, 1); for (const x of [238, 384]) olive(x, 222, 0.5 + 0.3 * b, now); mel(188, 214, 14, now); high(188, 10, 160, 0.6);
    },
    line({ s, now }) {
      // 别的祭司一代连一代，像一棵枝子，每一点亮一阵就灭；麦基洗德那条光没有开头，也没有结尾，一直穿过去
      const k = cl(s / 7), Q = [[40, 196], [92, 172], [92, 220], [150, 156], [150, 190], [150, 226], [214, 148], [214, 178], [214, 210], [214, 240], [282, 160], [282, 194], [282, 228], [350, 176], [350, 214]], U = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8], [5, 9], [7, 10], [8, 11], [9, 12], [10, 13], [12, 14]]; land(270, { hill: 0, clear: 0.9 }); U.forEach(([a, b]) => { const q = cl(k * 1.35 * 5 - (Q[a][0] - 40) / 62); if (q > 0) { g.beginPath(); g.moveTo(...Q[a]); const x = lerp(Q[a][0], Q[b][0], q), y = lerp(Q[a][1], Q[b][1], q); g.quadraticCurveTo((Q[a][0] + x) / 2, Q[a][1], x, y); const z = lerp(11, 3, Q[a][0] / 340); ink('70,48,38', 1, z + 2.4); g.beginPath(); g.moveTo(...Q[a]); g.quadraticCurveTo((Q[a][0] + x) / 2, Q[a][1], x, y); ink('150,112,84', 1, z); for (let n = 1; n < 5; n++) if (n / 5 < q) { const u = n / 5, e = n % 2 ? 1 : -1; at(lerp(Q[a][0], Q[b][0], u), lerp(Q[a][1], Q[b][1], u) + e * 7, e * 0.8, () => { ell(6, 0, 8, 3.6); fill('#506e58'); ink('186,212,178', 0.7, 0.8); }); } } }); Q.forEach(([x, y]) => { const t = k * 1.35 * 5 - (x - 40) / 62; if (t < 0.8 && x > 40) return; const d = ramp(t, 1.5, 2.3); if (d < 1) aaron(x, y, 7.4, 1 - d); if (d > 0.3) ring(x, y, 6.4, PALE, 0.75 * d, 1.4); }); haze(200, 84, 260, 0.35); seg(L, 84, R, 84, '236,222,255', 0.9, 4); seg(L, 84, R, 84, '255,255,255', 1, 1.4); for (let n = 0; n < 26; n++) { const x = lerp(L, R, (now * 0.06 + n / 26) % 1); ell(x, 84 + Math.sin(n * 3 + now) * 5, 2, 2); fill('rgba(255,248,232,0.95)'); } mel(200, 84, 14, now);
    },
    best({ s, now }) {
      // 亚伯拉罕打开包袱，把最好的几样：金杯、宝石项圈、紫布，一样一样放到麦基洗德面前的毯子上
      const k = ramp(s, 0.2, 6); green(190, 0.3); poly([[40, 250], [66, 216], [212, 216], [226, 250]], '#7a4238', GOLD, 1, 1.6); for (let n = 1; n < 6; n++) seg(66 + n * 24, 217, 42 + n * 30, 249, GOLD, 0.5, 1.2); C.goods(326, 246, 1, 1); C.goods(376, 238, 0.8, 1); C.goods(470, 246, 0.9, 1); const I = [(x, y) => { poly([[x - 11, y - 26], [x + 11, y - 26], [x + 7, y - 13], [x + 2, y - 9], [x + 8, y], [x - 8, y], [x - 2, y - 9], [x - 7, y - 13]], '#d9ae5c', '255,240,204', 1, 1.4); }, (x, y) => { for (let n = 0; n < 11; n++) { const t = (n / 10) * Math.PI; ell(x + Math.cos(t) * 17, y - 14 + Math.sin(t) * 14, 3, 3); fill(n % 3 ? '#d9ae5c' : '#7ab4e8'); ink('255,240,204', 1, 0.8); } }, (x, y) => { for (let n = 0; n < 4; n++) box(x - 20, y - 4 - n * 6, 40, 6, ['#6d3f86', '#7d4c96'][n % 2], '226,196,250', 1, 1); }]; I.forEach((f, n) => { const q = ramp(k, n * 0.3, n * 0.3 + 0.34), x = lerp(300, 88 + n * 50, q), y = lerp(236, 240 - (n % 2) * 8, q) - Math.sin(Math.PI * q) * 34; if (q > 0) { haze(x, y - 8, 44, 0.8); f(x, y); } }); mel(48, 196, 13, now); abram(lerp(262, 238, k), 204, now, 9);
    },
    levi({ s, now }) {
      // 会幕门前，橙光的祭司坐着收；弟兄们排成一队，每人放下一捆麦子，一捆一捆堆起来
      const u = cl(s / 7) * 6; land(140, { hill: 0.6 }); yardFront(T, 70, 196, 3.6, now); const sheaf = (x, y, z) => { for (let n = 0; n < 9; n++) seg(x + (n - 4) * 1.6 * z, y, x + (n - 4) * 3.8 * z, y - 34 * z, '238,196,104', 1, 1.6); seg(x - 8 * z, y - 15 * z, x + 8 * z, y - 15 * z, CLAY, 1, 2.8); }; for (let n = 0; n < Math.min(6, Math.floor(u + 0.35)); n++) sheaf(126 + (n % 3) * 24 + (n > 2 ? 12 : 0), n > 2 ? 226 : 246, 0.9); aaron(98, 224, 9.4); aaron(74, 240, 7.4); for (let n = 0; n < 11; n++) { const d = n - u, x = 200 + d * 44, y = 238 + (n % 2) * 6; if (x > 440 && n < 9) { folk([[x, y, n]], now, 0.2, 7); sheaf(x + 17, y + 12, 0.8); continue; } if (d > 0) { folk([[x, y - walk(now + n), n]], now, 0.2, 7); sheaf(x + 17, y + 12, 0.8); } else folk([[200 - d * 30, 262 + ((n * 3) % 5) - d * 2, n]], now, 0.6, 6, Math.max(0, 1 + d * 0.22)); }
    },
    bless({ s, now }) {
      // 台阶上高处站着麦基洗德，低处站着亚伯拉罕；光从高处先到他，再从他流下来，落到亚伯拉罕身上
      const k = ramp(s, 0.2, 2.6), b = ramp(s, 2.4, 5.6); green(214, 0.25); high(120, -10, 190, 0.4 + 0.6 * k); for (let n = 0; n < 6; n++) poly([[-60, 232 - n * 18], [262 - n * 28, 232 - n * 18], [262 - n * 28, 250 - n * 18], [-60, 250 - n * 18]], n % 2 ? '#565064' : '#4a4658', CLAY, 0.9, 1.4); fall(120, 0, 112, 104, now, { n: 9, a: k }); fall(124, 0, 122, 104, now, { n: 9, a: k, ph: 0.4 }); mel(116, 120, 14, now); for (let m = 0; m < 3; m++) P.flow((t) => [lerp(132, 292, t), lerp(122, 220, t) - Math.sin(Math.PI * t) * (18 + m * 9)], now, { n: 12, k: 1, a: b, sp: 0.22, ph: m * 0.3, c: '255,240,214', r: 2.2 }); haze(296, 226, 120, 0.8 * b); abram(296, 226, now, lerp(8, 10, b)); olive(384, 222, 1, now); olive(-140, 226, 1.1, now); olive(500, 224, 1.1, now);
    },
    unborn({ s, now }) {
      // 亚伯拉罕把东西递给麦基洗德；从他往后，一代一代还没出生的光排成长长一条，最远处才是橙色的利未，每一点都跟着送出一点光
      const k = ramp(s, 0.2, 3.6), b = ramp(s, 3.2, 7); sky(0.9); hills(196, L, R, 0.5); S.earth(206, SOIL, CLAY, 0.6); mel(54, 222, 14, now); abram(130, 222, now, 9.4); const F = (t) => [lerp(168, 372, t), 226 - 118 * t * t - Math.sin(t * 7) * 9]; const N = 12; for (let n = 0; n < N; n++) { const t = n / (N - 1), q = ramp(k, t * 0.7, t * 0.7 + 0.3), [x, y] = F(t), last = n > 8; if (q <= 0) continue; if (last) { aaron(x, y, 7 * q, 0.85); } else { light(x, y, 5 * q, LAMP, 0.45); ring(x, y, 6.4 * q, LAMP, 0.8, 1); } } if (b > 0) for (let n = 0; n < 16; n++) { const t = (now * 0.13 + n / 16) % 1, v = 1 - t, [x, y] = v > 0.3 ? F((v - 0.3) / 0.7) : [lerp(66, 168, v / 0.3), 222 - Math.sin((v / 0.3) * Math.PI) * 8]; ell(x, y, 2.6, 2.6); fill(`rgba(${WARM},${b})`); } C.goods(92, 252, 0.6, 1); haze(54, 226, 100, 0.6 * b);
    },
    again({ s, now }) {
      // 日头升起又落下，坛上的火一次次烧，羊一只只牵来，黑点烧掉了又冒出来，老是做不完
      const t = cl(s / 7.4) * 4, i = Math.min(3, Math.floor(t)), f = t >= 4 ? 0.98 : t - i, day = Math.sin(Math.PI * f); sky(1 - 0.5 * day); K.dawn(0.5 * day); H.sun(f, 0.9, 12); hills(156, L, R, 0.6); S.earth(164, SOIL, CLAY, 0.6); T.altar(T.near({ x: 230, y: 214, k: 18 }), 0, 0, now, { fire: 0.3 + 0.7 * ramp(f, 0.4, 0.6), poles: 0 }); T.smoke(230, 158, 170, 36, now, ramp(f, 0.4, 0.6) * (1 - ramp(f, 0.9, 1))); const c = ramp(f, 0, 0.42); fade(1 - ramp(f, 0.42, 0.5), () => S.sheep(lerp(-30, 170, c), 236, 1, c < 1 ? now * 6 : 0, 1)); aaron(306, 206, 10); const d = ramp(f, 0.45, 0.6) * (1 - ramp(f, 0.8, 0.97)); [[44, 214], [84, 246], [30, 252], [118, 256], [350, 240], [330, 256]].forEach(([x, y], n) => { folk([[x, y, n]], now, d * 0.7, 7, 0.7 + 0.3 * d); for (let m = 0; m < 3; m++) haze(x + Math.sin(now * 0.7 + m * 2 + n) * 9, y - 4 - m * 5, 26, 0.75 * (1 - d), m ? '30,18,24' : '120,50,46'); });
    },
    change({ s, now }) {
      // 会幕门前，橙光退到一边，金光走上来站在门口；旁边两块旧石版放平在地上，一卷新的打开，亮起来
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 3, 6); land(150, { hill: 0.6 }); yardFront(T, 282, 200, 4.4, now); aaron(lerp(282, 356, k), lerp(216, 250, k) - walk(now, k > 0 && k < 1 ? 1 : 0), 9, 1 - 0.5 * k); son(lerp(176, 282, k), lerp(250, 222, k) - walk(now, k > 0 && k < 1 ? 1 : 0), 13, now); g.save(); g.translate(76, 236); g.scale(1, lerp(1, 0.32, b)); slabs(0, 0, 66, 0.8 * (1 - b)); g.restore(); fade(b, () => { haze(84, 170, 120, 0.8); P.scroll(84, lerp(210, 176, b), 124, 50, 1, 1); });
    },
    judah({ s, now }) {
      // 十二处营帐围着会幕；从来只有利未那一处出祭司；这一回，光却从东边犹大的帐篷里亮起来，走到坛前
      const k = ramp(s, 1.2, 6), Q = [[40, 128], [110, 112], [200, 104], [290, 112], [362, 128], [28, 176], [374, 176], [30, 224], [104, 250], [200, 262], [300, 250], [372, 224]]; g.fillStyle = '#1c1a2e'; g.fillRect(L, -400, R - L, 1100); sky(0.4); S.earth(84, SOIL, CLAY, 0.5); hills(84, L, R, 0.5); const V = yardFar(T, 198, 172, 1.72, now), [ax, ay] = V(66, 25, 0); Q.forEach(([x, y], n) => { const me = n === 11, z = lerp(0.55, 0.85, (y - 100) / 160); if (me) haze(x, y - 10, 90, 0.9 * ramp(s, 0.2, 1.4)); S.longTent(x, y, z, me ? 0.4 + 0.6 * ramp(s, 0.2, 1.4) : 0.35, 1); }); aaron(ax - 4, ay - 8, 4.6); aaron(ax - 8, ay + 6, 4.6); const F = V(88, 25, 0), G = V(103, 24, 0), x = k < 0.7 ? lerp(362, G[0], k / 0.7) : lerp(G[0], F[0], (k - 0.7) / 0.3), y = k < 0.7 ? lerp(222, G[1], k / 0.7) : lerp(G[1], F[1], (k - 0.7) / 0.3); son(x, y - walk(now, k > 0 && k < 1 ? 1 : 0), 10.5, now, ramp(s, 0.6, 1.4)); for (const [a, b] of [[-90, 150], [-160, 200], [480, 150], [560, 200], [-60, 236], [660, 230]]) S.longTent(a, b, 0.7, 0.3, 1);
    },
    flame({ s, now }) {
      // 一排灯，风一吹，一盏接一盏灭了；中间那一点金光，风吹、土盖，都不灭，反而更亮
      const k = ramp(s, 0.8, 4), b = ramp(s, 3.6, 6.6); land(210, { hill: 0.5, clear: 0.7 }); [30, 88, 312, 370, -60, -140, 470, 550].forEach((x, n) => P.lamp(x, 236, 1.2, now + n, 1 - ramp(k, (n % 4) * 0.2, 0.3 + (n % 4) * 0.2))); for (let n = 0; n < 30; n++) { const t = (now * 0.55 + RND[n]) % 1, u = lerp(R, L, t), v = 60 + RND[n + 20] * 190; g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u - 40, v - 8, u - 92, v + 3); ink(LAMP, 0.55 * Math.sin(Math.PI * t) * Math.sin(Math.PI * cl(s / 6.4)), 1.3); } for (let n = 0; n < 26; n++) { const q = ramp(s, 2 + RND[n], 3.4 + RND[n]), a = 1 - b; if (q > 0 && a > 0.02) fade(a, () => S.rock(200 + (RND[n + 40] - 0.5) * 100 + (1 - q) * 140, lerp(120, 240 - RND[n + 70] * 26, q), 14, 9, '#5a4a4a')); } son(200, 196, lerp(12, 19, b), now, 1, 0.5 + 0.5 * b); haze(200, 196, 200, 0.7 * b);
    },
    bridge({ s, now }) {
      // 石阶只修到半空就断了，人停在断口；金光把剩下的一段接上，大家一直走到高处的光那里
      const k = ramp(s, 1.4, 4), w = ramp(s, 3, 7); sky(0.7); hills(240, L, R, 0.4); S.earth(246, SOIL, CLAY, 0.6); high(330, 40, 190, 0.5 + 0.5 * k); const F = (t) => [lerp(30, 330, t), lerp(236, 70, t)]; for (let n = 0; n < 12; n++) { const [x, y] = F(n / 11), old = n < 6; if (old) poly([[x - 14, y + 10], [x + 15, y + 10], [x + 15, 260], [x - 14, 260]], n % 2 ? '#4a4658' : '#565064', CLAY, 0.9, 1.4); else { const q = ramp(k, (n - 6) * 0.12, 0.3 + (n - 6) * 0.12); fade(q, () => { haze(x, y + 14, 34, 0.6); box(x - 14, y + 10 + (1 - q) * 20, 29, 8, '#e8bf74', '255,246,222', 1, 1.3); }); } } son(lerp(200, 356, k), lerp(112, 58, k), 12, now, 1); for (let n = 0; n < 7; n++) { const t = Math.min(0.92 - n * 0.075, lerp(0.42 - n * 0.075, 0.92 - n * 0.075, w)), [x, y] = F(Math.max(-0.1, t)); folk([[x, Math.min(238, y) - 1 - walk(now + n, w > 0 && w < 1 ? 1 : 0), n]], now, 0.2 + 0.7 * w, 7); }
    },
    sworn({ s, now }) {
      // 高处的光落在大石壁上，刻出一行行亮的字；风雨打过来，字还是一样亮，一笔也没有掉
      const k = ramp(s, 0.2, 3), b = ramp(s, 3.2, 5) * (1 - ramp(s, 6.4, 7.4)); sky(0.5); high(200, -20, 210, 0.5 + 0.5 * k); S.cloud(30, 26, 110, 26, now, 0.1, b, 30, 4); S.cloud(380, 22, 110, 26, now, 0.1, b, 30, 26); hills(230, L, R, 0.5); poly([[L, 300], [L, 236], [30, 226], [62, 130], [86, 84], [150, 62], [250, 60], [316, 80], [340, 130], [368, 226], [R, 238], [R, 300]], '#3f4164', LAMP, 1, 1.9); poly([[104, 214], [108, 104], [156, 88], [246, 86], [294, 102], [298, 214]], '#4a4d74', LAMP, 0.6, 1.3); g.beginPath(); carve(g, 201, 151, 172, 8, 14.5, { k, z: 1.75, m: 21 }); ink('255,226,150', 1, 1.8); haze(200, 154, 170, 0.6 * k); for (let n = 0; n < 70; n++) { const t = (now * 0.9 + RND[n]) % 1, x = L + RND[n + 100] * 1240, y = lerp(50, 250, t); seg(x, y, x - 8, y + 15, LAMP, 0.6 * b, 1.3); } son(60, 212, 11, now);
    },
    pledge({ s, now }) {
      // 桌上一卷写好的约，用绳子扎住；一团软泥压在绳结上，金光俯下去，在泥上印出自己的印记
      const k = ramp(s, 0.4, 2.6), b = ramp(s, 2.6, 4.4), X = 200, Y = 172; room(228, 0.7, 200); P.lamp(48, 110, 1, now, 1); poly([[28, 110], [70, 110], [66, 117], [32, 117]], '#5a4030', CLAY, 1, 1.1); P.table(200, 212, 260, 40); box(92, 152, 216, 42, '#d8cba8', CLAY, 1, 1.8); for (const x of [92, 308]) { ell(x, 173, 9, 21); fill('#b9a87e'); ink(CLAY, 1, 1.6); ell(x, 173, 4, 11); ink('120,86,60', 1, 1.3); } for (const x of [150, 250]) { seg(x, 152, x, 194, '120,40,40', 1, 4); } seg(150, 173, 250, 173, '120,40,40', 1, 3); path([[174, 172], [180, 154], [200, 148], [220, 155], [227, 173], [219, 191], [199, 197], [180, 190]]); g.closePath(); fill('#8a5236'); ink(CLAY, 1, 1.8); fade(b, () => { haze(X, Y, 80, 0.8); for (let n = 0; n < 9; n++) { const t = (n / 9) * 6.283 + 0.2; seg(X + Math.cos(t) * 7, Y + Math.sin(t) * 7, X + Math.cos(t) * (13 + (n % 2) * 3), Y + Math.sin(t) * (13 + (n % 2) * 3), '255,226,150', 1, 2.2); } ell(X, Y, 4.6, 4.6); fill('#ffe2a0'); }); const y = s < 2.6 ? lerp(70, 146, k) : lerp(146, 84, b); son(X, y, 13, now); folk([[60, 250, 1], [92, 260, 2], [318, 258, 3], [346, 248, 4]], now, 0.8 * b, 7);
    },
    many({ s, now }) {
      // 一列橙光，每人接过灯走一段，走到自己的圈就灭了，把灯交给下一个；一个接一个，没有一个走到头
      const u = cl(s / 7.4) * 6, i = Math.min(5, Math.floor(u)), f = u >= 6 ? 1 : u - i, X = (n) => 34 + n * 62; land(134, { hill: 0.6 }); yardFar(T, 200, 182, 1.9, now); for (let n = 0; n < 7; n++) { const y = 236 + (n % 2) * 6, dead = n < i || (n === i && f > 0.86); if (dead) ring(X(n) + 40, y, 8, PALE, 0.75, 1.5); else aaron(n === i ? lerp(X(n), X(n) + 40, ramp(f, 0, 0.7)) : X(n), y - (n === i ? walk(now) : 0), 9, n === i ? 1 - ramp(f, 0.7, 0.86) : 0.75); } const lx = lerp(X(i), X(i) + 40, ramp(f, 0, 0.7)) + 16 + 6 * ramp(f, 0.86, 1); P.lamp(lx, 246 + (i % 2) * 4, 0.72, now, 1); for (let n = 0; n < 8; n++) ring(-30 - n * 48, 238 + (n % 2) * 6, 8, PALE, 0.6, 1.4); for (let n = 0; n < 6; n++) aaron(480 + n * 50, 238 + (n % 2) * 6, 8, 0.6);
    },
    pray({ s, now }) {
      // 众人的光粒都流到金光那里，再从他往上，一直送到高处；他一直亮着，太阳月亮换过也不停
      const k = ramp(s, 0.2, 3), t = cl(s / 7), d = (t * 2) % 1; land(206, { hill: 0.6 }); H.sun(d, 0.55, 10); high(200, -4, 190, 0.5 + 0.5 * k); son(200, 138, 16, now); FOLK.forEach(([x, y], n) => { folk([[x, y, n]], now, ramp(k, n * 0.05, 0.4 + n * 0.05), 7); fall(x, y - 10, lerp(x, 200, 0.92), 152, now, { n: 6, a: k, ph: n * 0.13, w: 5, sp: 0.24 }); }); for (let m = 0; m < 3; m++) fall(190 + m * 10, 118, 180 + m * 20, 14, now, { n: 9, a: k, ph: m * 0.3, w: 5 }); home(-90, 226, 0.9, 0.8); home(500, 226, 0.9, 0.8, 1);
    },
    pure({ s, now }) {
      // 泥水和黑烟里，他走过去，一点也没沾上；他身后留下干净的路，然后往上升，过了云，过了星
      const k = ramp(s, 0, 3), b = ramp(s, 3, 6.6); sky(0.8); S.earth(196, '#2a2024', '150,110,90', 0.6); for (let n = 0; n < 22; n++) { ell(L + n * 58 + RND[n] * 20, 214 + (n % 4) * 15, 26 + RND[n + 8] * 16, 5 + RND[n + 30] * 3); fill('#15100f'); ink('120,90,76', 0.7, 1); } const x = lerp(20, 200, k), y = lerp(222, 34, b); if (k > 0) { g.beginPath(); g.moveTo(-40, 226); g.quadraticCurveTo(80, 214, x, 224); ink('236,226,200', 0.75, 13); } for (let n = 0; n < 12; n++) { const X = -120 + n * 54, a = 1 - ramp(b, 0, 0.6) * 0.5; haze(X + Math.sin(now * 0.4 + n) * 10, 178 + (n % 3) * 26, 70, 0.7 * a, '30,20,24'); haze(X, 190 + (n % 2) * 20, 40, 0.35 * a, '120,50,46'); } S.cloud(80, 122, 100, 22, now, 0.3 + 0.7 * b, 1, 26, 4); S.cloud(330, 116, 100, 22, now, 0.3 + 0.7 * b, 1, 26, 30); S.cloud(-120, 120, 110, 22, now, 0.3, 1, 26, 50); S.cloud(540, 118, 110, 22, now, 0.3, 1, 26, 70); if (b > 0) for (let n = 0; n < 14; n++) { const v = 216 - n * 13; if (v > y + 14) { ell(200 + Math.sin(n) * 3, v, 2.1, 2.1); fill(`rgba(${WARM},0.7)`); } } high(200, -10, 170, b); son(x, y - walk(now, k > 0 && k < 1 ? 1 : 0), 14, now);
    },
    once({ s, now }) {
      // 一长排祭坛，天天烧，一座接一座没有尽头；山上立着一个空的十字架，天亮了，所有坛上的火都熄了，不用再烧
      const k = ramp(s, 1.2, 4.4), b = ramp(s, 3.6, 7); sky(1 - 0.6 * k); K.dawn(0.75 * k); hills(186, L, R, 0.5); haze(200, 100, 230, 0.8 * k); poly([[60, 204], [120, 166], [170, 146], [232, 146], [286, 168], [346, 204]], '#2a2f4c', CLAY, 0.8, 1.6); fade(k, () => P.cross(200, 150, 108, { lit: 0.2, now })); S.earth(200, SOIL, CLAY, 0.6); for (let n = 0; n < 9; n++) { const x = 44 + (n - 2) * 78; T.altar(T.near({ x, y: 246, k: 10.5 }), 0, 0, now + n, { fire: Math.max(0, 0.9 * (1 - ramp(b, Math.abs(n - 4) * 0.1, 0.5 + Math.abs(n - 4) * 0.1))), poles: 0 }); T.smoke(x, 214, 120, 24, now + n, 0.8 * (1 - b)); } son(250, 188, 12, now, k);
    },
    last({ s, now }) {
      // 一边，架子上挂着大祭司的衣服，旁边的橙光一点点弱下去；另一边，金光坐上宝座，越来越亮，再也不灭
      const k = ramp(s, 0.4, 4), b = ramp(s, 3, 6.6); T.inside(224); fade(0.85 - 0.35 * b, () => T.vest(66, 98, 0.78, now)); aaron(166, 238, 8.4, 1 - 0.7 * b); high(276, 10, 200, 0.3 + 0.8 * b); seat(276, 230, 1.3, 0.4 + 0.6 * b); son(lerp(170, 276, k), lerp(212, 140, ramp(k, 0.5, 1)) - walk(now, k > 0 && k < 1 ? 1 : 0), lerp(12, 16, b), now); for (let n = 0; n < 22; n++) { const t = (n / 22) * 6.283 + now * 0.05; seg(276 + Math.cos(t) * 62, 140 + Math.sin(t) * 62, 276 + Math.cos(t) * lerp(62, 118 + (n % 2) * 22, b), 140 + Math.sin(t) * lerp(62, 118 + (n % 2) * 22, b), GOLD, 0.45 * b, 1.5); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
