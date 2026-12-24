// 《法句经》第 10 章（刀杖品）十七首偈的画面。贯穿全章的是那根棍子：举起来、落下去、赶着人走，最后放到地上长出芽来。
// 光的说法和第 1、8、9 章一样：未定蓝白，恶 红，善和清净 金；国王 紫加小冠。小件来自第 8 章的 dhp()；dhp2() 是第 10–13 章共用的另外几件。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RND, VIO, WALL, dhp, mod, scatter, startOf } from './dhammapada-8.js';

export function dhp2(K) {
  const D = dhp(K), { g, at, ell, fill, ink, path, seg, light } = K, { flame, glow, shape } = D;
  /** 横着刮的风：dir 1 往右，-1 往左 */
  const gust = (now, a, dir = 1, y0 = 10, y1 = 220) => { if (a <= 0.01) return; for (let n = 0; n < 26; n++) { const [q, w, e] = RND[n], y = lerp(y0, y1, n / 26), x = L - 100 + mod(q * 1400 + dir * now * (140 + w * 90), 1400), len = 70 + e * 110, pts = []; for (let d = 0; d <= len; d += 8) pts.push([x - dir * d, y + Math.sin((x - dir * d) * 0.02 + n) * 5]); path(pts); ink(n % 4 ? PALE : LAMP, a * (0.35 + 0.35 * w), n % 3 ? 0.8 : 1.4); } };
  const tracks = (x0, x1, y, c, a = 0.8) => { const e = Math.sign(x1 - x0) || 1; for (let x = x0, n = 0; (x1 - x) * e > 10; x += 13 * e, n++) { ell(x, y + (n % 2) * 6, 3.4, 1.8); fill(`rgba(${c},${a})`); } };
  const rock = (x, y, r, m, c = '#2a3658', edge = LAMP) => at(x, y, RND[m][0] * 6, () => { path([[-r, r * 0.2], [-r * 0.7, -r * 0.7], [r * 0.1, -r], [r * 0.9, -r * 0.5], [r, r * 0.4], [r * 0.2, r * 0.9], [-r * 0.6, r * 0.8]]); g.closePath(); fill(c); ink(edge, 0.9, 1.2); path([[-r * 0.3, -r * 0.8], [0, 0], [r * 0.7, r * 0.2]]); ink(edge, 0.4, 0.7); });
  /** 裂开的地缝，底下有火 */
  const pit = (x, y, w, now, a = 1) => D.dim(a, () => { path([[x - w, y], [x - w * 0.6, y + 16], [x - w * 0.74, y + 38], [x - w * 0.3, y + 90], [x + w * 0.4, y + 90], [x + w * 0.66, y + 40], [x + w * 0.5, y + 18], [x + w, y]]); g.closePath(); fill('#2a0f18'); ink(RED, 0.95, 1.4); for (let n = -2; n <= 2; n++) flame(x + n * w * 0.26, y + 62, 34 + (n & 1) * 14, now, n + 3); glow(x, y + 40, w * 1.3, 60, RED, 0.5); });
  /** 棍子：一头在 (x, y)，往 t 方向伸 h */
  const rod = (x, y, h, t, a = 1) => at(x, y, t, () => { path([[-3, 4], [-4, -h], [4, -h], [3, 4]]); g.closePath(); fill(`rgba(96,64,44,${a})`); ink(ORA, a, 1.6); for (const q of [0.3, 0.55, 0.8]) seg(-3, -h * q, 1, -h * q - 5, ORA, 0.6 * a, 1); });
  const crown = (x, y, c = VIO) => { path([[x - 9, y], [x - 9.8, y - 6], [x + 9.8, y - 6], [x + 9, y]]); g.closePath(); fill(`rgba(${c},0.5)`); ink(GOLD, 1, 1.2); };
  /** 一处火烧着的屋子 */
  const burning = (x, y, k, now, f) => { D.hut(x, y, 92 * k, 84 * k, 1 - f, now); if (f > 0.02) { for (let n = -4; n <= 4; n++) flame(x + n * 11 * k, y - (50 - Math.abs(n) * 6) * k + 14 * k, (34 + (n & 1) * 20) * k * f, now, n + 5); flame(x, y, 40 * k * f, now, 3); glow(x, y - 40 * k, 120 * k, 100 * k, RED, 0.55 * f); for (let n = 0; n < 3; n++) D.smoke(x + (n - 1) * 20 * k, y - 100 * k, f, now, n, 60); } };
  return { ...D, burning, crown, gust, light, pit, rock, rod, tracks };
}

export const BEATS = [
  { at: '人人都怕挨棍子，人人都怕死', set: 'fear', dur: 6, p: {} },
  { at: '人人都爱惜自己的命', set: 'dear', dur: 6.5, p: {} },
  { at: '拿自己来比一比', set: 'swap', dur: 8, p: {} },
  { at: '为了自己的快乐，拿棍子', set: 'hurt', dur: 7.5, p: {} },
  { at: '却不拿棍子去伤害', set: 'spare', dur: 7.5, p: {} },
  { at: '不要对任何人说粗话', set: 'words', dur: 7, p: {} },
  { at: '像一面敲破了的铜锣', set: 'gong', dur: 8, p: {} },
  { at: '你就已经到了涅槃', set: 'hush', dur: 6.5, p: {} },
  { at: '放牛人拿着棍子', set: 'herd', dur: 7, p: {} },
  { at: '衰老和死亡也这样', set: 'driven', dur: 7.5, p: {} },
  { at: '愚人作恶的时候', set: 'torch', dur: 6.5, p: { lit: 1 } },
  { at: '被自己的作为烧着', set: 'torch', dur: 6.5, p: { lit: 1, caught: 1 } },
  { at: '拿棍子去伤害不拿棍子的人', set: 'strike', dur: 7, p: {} },
  { at: '剧烈的痛苦、破财', set: 'five', dur: 8, p: {} },
  { at: '被国王降罪', set: 'four', dur: 8, p: {} },
  { at: '家里的房子被火烧掉', set: 'fire', dur: 6, p: {} },
  { at: '会堕入地狱', set: 'fall', dur: 6.5, p: {} },
  { at: '光着身子走、留着发髻', set: 'hard', dur: 8, p: {} },
  { at: '还没断掉疑惑', set: 'doubt', dur: 7.5, p: {} },
  { at: '就算打扮得很漂亮', set: 'adorned', dur: 7.5, p: {} },
  { at: '能用羞耻心约束自己', set: 'steed', dur: 7, p: {} },
  { at: '要像挨了鞭子的良马', set: 'gallop', dur: 7.5, p: {} },
  { at: '管水渠的人引水', set: 'canal', dur: 7, p: {} },
  { at: '造箭的人把箭杆矫直', set: 'shaft', dur: 6.5, p: {} },
  { at: '木匠把木头弯成', set: 'wheel', dur: 7, p: {} },
  { at: '品行好的人调伏自己', set: 'tame', dur: 7, p: {} },
];
const START = startOf(BEATS);
const CROWD = scatter(91, 34, 130, R, 176, 256, 26), HERD = scatter(93, 46, -120, 300, 178, 252, 23);

const sets = (K) => {
  const { g, dawn, horse, jar, moon, sky } = K, D = dhp2(K);
  const { at, bird, bowl, burning, cloud, coin, crown, curve, deer, dim, ell, fill, flame, flares, flower, glow, grass, ground, gust, hills, hut, ink, light, line, mind, ox, part, path, pit, rays, ring, rock, rod, seat, seg, shape, smoke, sun, tangle, tracks, tree, waves } = D;
  const coat = ['#3a4f80', LAMP, '214,170,110'];
  /** 伸过来的一根粗树枝，破锣挂在上面 */
  const bough = (x0, y) => { shape([[R, y - 20], [420, y - 14, 300, y - 6], [(300 + Math.max(x0, 60)) / 2, y + 4, Math.max(x0, 60), y - 4], [300, y + 12, 420, y + 8], [R, y + 8]]); g.closePath(); fill('#2b2a38'); ink(PALE, 0.85, 1.3); for (let n = 0; n < 26; n++) { const x = Math.max(x0, 60) + n * 24, q = RND[n + 70]; if (x > R) break; for (let m = 0; m < 3; m++) { ell(x + (m - 1) * 9, y - 12 + (m % 2) * 7 - q[0] * 8, 8, 4.4, m + q[1]); fill('#1c3340'); ink(LEAF, 0.85, 1); } } };
  /** 一世和死后的分界：一道竖着的淡光，和第 1 章一样 */
  const divide = (x, now) => { for (let n = 0; n < 34; n++) seg(x, -60 + n * 10, x, -55 + n * 10, LAMP, 0.35 + 0.25 * Math.sin(now * 1.2 - n * 0.5), 1.1); glow(x, 130, 26, 190, LAMP, 0.16); };
  const life = (good) => ({ s, now }) => {
    sky(0.9); hills(210); ground(212); grass(224, 276, 40); const X0 = 262, far = ramp(s, 3.8, 7), beat = 1 - ramp(s, 3, 3.8), c = good ? GOLD : RED;
    g.fillStyle = good ? 'rgba(96,82,60,0.75)' : 'rgba(48,20,30,0.85)'; g.fillRect(X0, -400, R - X0, 1100); divide(X0, now);
    // 右边是死后：一边开花，一边是光秃秃的石头
    if (good) { for (let n = 0; n < 9; n++) flower(286 + n * 24, 250 - (n % 3) * 15, 8 * ramp(far, n * 0.05, 0.5 + n * 0.05) + 0.1, ['236,150,170', '255,214,150'][n % 2]); tree(372, 214, 1.1, now, 1); } else { for (let n = 0; n < 8; n++) rock(280 + n * 28, 244 - (n % 3) * 14, 9 + (n % 2) * 4, n, '#2a1a24', '150,90,96'); seg(364, 214, 368, 130, '150,90,96', 1, 3); for (const [y, x, u] of [[176, 26, -22], [160, -24, -20], [146, 16, -20]]) seg(366, y, 366 + x, y + u, '150,90,96', 1, 1.6); }
    const swing = good ? 0 : Math.abs(Math.sin(s * 4)) * beat, X = lerp(lerp(46, good ? 122 : 116, ramp(s, 0, 1.6)), 318, far), Y = 206;
    const run = good ? 0 : ramp(s, 0.6, 3); deer(lerp(176, 206, run), 246 + run * 8, 0.72, good ? 0 : now * 7 * (1 - far), good ? 0.7 : 0); bird(lerp(150, 214, run), lerp(228, 130, run), 1.05, now, good ? 0 : 1); light(lerp(196, 232, run), 208, 5, LAMP, good ? 1 : 0.7); light(lerp(214, 246, run), 222, 4, LAMP, good ? 1 : 0.7);
    if (good) { rod(58, 252, 48, 1.5, 0.9); glow(170, 214, 110, 60, GOLD, 0.35); } else { rod(X + 8, Y, 52, 0.2 + 1.25 * swing, beat > 0.1 ? 1 : 0.9 * (1 - far)); for (let n = 0; n < 3; n++) seg(X + 58, Y - 30 + n * 9, X + 70, Y - 32 + n * 10, RED, 0.9 * swing, 1.8); }
    if (far > 0.3) glow(X, Y, 110, 80, good ? GOLD : RED, good ? 0.6 * far : 0.2); mind(X, Y, good ? 7 + 2.4 * far : 8 - 3 * far, now, good ? { gold: 0.5 + 0.5 * far } : { red: 1 - 0.35 * far, a: 1 - 0.35 * far }); if (good) rays(X, Y, 14, 28, now, ramp(far, 0.7, 1)); if (far > 0.5) ring(X0, Y, 7, LAMP, 0.7, 1.2);
  };

  return {
    fear({ s, now }) {
      sky(0.7); hills(168); ground(170); const up = ramp(s, 0.8, 3), shy = ramp(s, 1.8, 4.6), sh = shy * 2.4;
      glow(66, 176, 110, 100, RED, 0.5); light(66, 190, 12, RED, 1); rod(76, 184, 118, lerp(1.62, 0.5, up) + 0.04 * Math.sin(now * 2)); // 棍子一举起来，所有的光都往后缩、都在抖
      for (const [x, y, q, w] of CROWD) { const X = x + shy * (26 + 60 * q) * (x < 420 ? 1 : 0.2) + Math.sin(now * 15 + q * 40) * sh, k = lerp(0.8, 1.35, (y - 176) / 80); ell(X, y + 8 * k, 9 * k, 2.4 * k); fill('rgba(4,7,16,0.7)'); light(X, y + Math.cos(now * 13 + w * 30) * sh * 0.5, 4.2 * k, LAMP, 1); for (const e of [-1, 1]) { g.beginPath(); g.arc(X, y, 8.5 * k, (e > 0 ? 0 : Math.PI) - 0.6, (e > 0 ? 0 : Math.PI) + 0.6); ink(LAMP, 0.6 * shy, 1); } }
    },
    dear({ s, now }) {
      sky(1); moon(334, 44, 1); hills(196); ground(198); grass(212, 278, 60); hut(82, 204, 92, 80, 1, now); tree(300, 206, 1.15, now, 1);
      // 每一个都护着自己那一点命：人在门口，鹿在草里，鸟在窝里，牛在路上
      const k = (n) => ramp(s, 0.3 + n * 0.9, 1.7 + n * 0.9), own = (x, y, n) => { glow(x, y, 46, 40, GOLD, 0.7 * k(n)); D.flame(x, y + 6, 13 * k(n), now, n, 1, ORA, GOLD); for (const e of [-1, 1]) { g.beginPath(); g.arc(x, y, 13, (e > 0 ? 0 : Math.PI) - 0.9, (e > 0 ? 0 : Math.PI) + 0.9); ink('255,232,180', 0.95 * k(n), 1.7); } };
      light(130, 206, 7, LAMP, 1); light(148, 212, 4.6, LAMP, 1); own(140, 184, 0); deer(196, 260, 0.9, 0, 0); own(212, 236, 1); shape([[300, 146], [318, 158, 338, 146]]); g.closePath(); fill('#4a3a24'); ink(ORA, 1, 1.3); bird(316, 144, 0.95, now); own(334, 126, 2); ox(66, 268, 0.62, 0.8); own(62, 226, 3);
    },
    swap({ s, now }) {
      sky(0.8); hills(210); ground(212); const think = ramp(s, 2, 4), down = ramp(s, 5, 6.6), X = 128, Y = 200;
      // 举着棍子的人，忽然看见同一根棍子也举在自己头上；于是他把手里那根放下
      const other = think * (1 - down); glow(X, Y, 100, 90, RED, 0.5 * (1 - down)); glow(X, Y, 130, 100, GOLD, 0.5 * down); light(252, 206, 6.5, LAMP, 1); if (down < 0.5) for (const e of [-1, 1]) seg(252 + e * 11, 200, 252 + e * 16, 197 + Math.sin(now * 14) * 2, LAMP, 0.9, 1.2);
      rod(lerp(X + 10, X + 24, down), lerp(Y - 4, 248, down), 96, lerp(0.7 + 0.05 * Math.sin(now * 2), 1.52, down));
      g.save(); g.setLineDash([5, 5]); at(X - 74, Y - 8, 0.62, () => { path([[-3, 4], [-4, -96], [4, -96], [3, 4]]); g.closePath(); ink('255,190,170', other, 2); }); g.restore(); light(X - 82, Y, 9, RED, 0.5 * other); if (other > 0.4) for (const e of [-1, 0, 1]) seg(X + e * 7, Y - 14, X + e * 11, Y - 22, LAMP, 0.9 * other, 1.4);
      const near = ramp(s, 6.2, 7.6); mind(X, Y, 9.5, now, { red: 1 - down, gold: down }); rays(X, Y, 15, 28, now, down); if (near > 0) { path(curve(X + 14, Y, 190, Y - 34 * near, 240, 204)); ink(GOLD, near, 1.8); light(252, 206, 6.5, GOLD, near); }
    },
    hurt: life(false), spare: life(true),
    words({ s, now }) {
      sky(0.8); hills(220); ground(222); const A = [88, 198], B = [312, 198], back = ramp(s, 2.4, 3.4), hit = ramp(s, 4.2, 5.6);
      // 刺人的话扔过去，又一句一句扔回来，后面还跟着一根棍子
      const barb = (x, y, t, a) => at(x, y, t, () => { path([[-13, -1.6], [-2, -1.6], [-4, -6], [10, 0], [-4, 6], [-2, 1.6], [-13, 1.6]]); g.closePath(); fill('rgba(150,40,40,0.8)'); ink(RED, a, 1.2); });
      glow(...A, 100, 90, RED, 0.5); glow(...B, 100, 90, RED, 0.5 * back); flares(...A, 12, 15, 1, now); flares(...B, 12, 15, back, now);
      for (let n = 0; n < 7; n++) { const q = mod(now * 0.34 + n / 7, 1), y = (u) => 190 - Math.sin(Math.PI * u) * (52 + (n % 3) * 10); if (s > 0.2) barb(lerp(104, 296, q), y(q), Math.atan2(-Math.cos(Math.PI * q) * 160, 192), Math.sin(Math.PI * q) ** 0.4); if (back > 0.05) barb(lerp(296, 104, q), 214 + Math.sin(Math.PI * q) * 30, Math.PI - Math.atan2(Math.cos(Math.PI * q) * 90, 192), back * Math.sin(Math.PI * q) ** 0.4); }
      if (hit > 0) { rod(lerp(286, 176, hit), lerp(180, 150, hit), 96, lerp(0.3, -0.98, hit)); for (let n = -1; n <= 1; n++) seg(A[0] + n * 8, A[1] - 18, A[0] + n * 13, A[1] - 30, '255,214,190', ramp(hit, 0.8, 1), 2); }
      mind(...A, 9.5 - 2 * hit, now, { red: 1 }); mind(...B, 9.5, now, { red: back });
    },
    gong({ s, now }) {
      sky(0.9); hills(246); ground(248); const crack = ramp(s, 3.6, 4.6), X = 200, Y = 142, r = 62, ringing = 1 - crack, blow = Math.max(0, Math.sin(s * 2.1 * 2)) * (s < 7.2 ? 1 : 0), sw = Math.sin(now * 7) * 0.02 * ringing;
      bough(L, 40); seg(172, 44, 178, 86, PALE, 1, 1.6); seg(228, 46, 222, 86, PALE, 1, 1.6);
      // 敲一下响一圈；裂了，再敲也没有声音
      if (ringing > 0.02) for (let n = 0; n < 5; n++) { const q = mod(now * 0.5 + n / 5, 1); for (const e of [0, Math.PI]) { g.beginPath(); g.arc(X, Y, r + 8 + q * 130, e - 0.6, e + 0.6); ink('255,226,158', 0.95 * (1 - q) * ringing, 2); } }
      glow(X, Y, 110, 100, GOLD, 0.4 * ringing); at(X, Y, sw, () => { ell(0, 0, r, r); fill(crack > 0.5 ? '#54432c' : '#7a5e30'); ink(GOLD, 1, 2.4); for (const q of [52, 30]) { ell(0, 0, q, q); ink(GOLD, 0.5, 1); } for (let n = 0; n < 22; n++) { const t = n * 0.9, q = 36 + (n % 3) * 5; ell(Math.cos(t) * q, Math.sin(t) * q, 2, 1.4, t); ink(GOLD, 0.4, 0.7); }
        const C = [[14, -61], [4, -38], [16, -20], [2, 0], [12, 20], [-2, 40], [4, 61]]; path(part(C.flatMap((c, n) => (n ? Array.from({ length: 6 }, (_, m) => [lerp(C[n - 1][0], c[0], (m + 1) / 6), lerp(C[n - 1][1], c[1], (m + 1) / 6)]) : [c])), crack)); ink('8,12,26', crack > 0.01 ? 1 : 0, 6); for (const [a, b] of [[[4, -38], [-18, -30]], [[2, 0], [-20, 10]], [[12, 20], [32, 26]]]) seg(...a, lerp(a[0], b[0], crack), lerp(a[1], b[1], crack), '8,12,26', crack, 3.4); });
      const mx = lerp(306, 256, blow); seg(mx + 46, 206, mx + 6, 152, ORA, 1, 3.4); ell(mx, 146, 11, 10); fill('#6b3b2d'); ink(ORA, 1, 1.4); light(mx + 54, 214, 6.4, LAMP, 1);
    },
    hush({ s, now }) {
      sky(1); hills(214); ground(216); const k = ramp(s, 0.4, 4), X = 200, Y = 196; seat(X, 220, 36); bough(236, 42);
      // 破锣静静挂在后面；骂他的话飞过来，到跟前就落下，一声不响
      at(326, 128, 0, () => { seg(-12, -82, -8, -28, PALE, 0.8, 1.2); seg(12, -82, 8, -28, PALE, 0.8, 1.2); ell(0, 2, 31, 31); fill('#54432c'); ink(GOLD, 0.9, 1.8); path([[6, -29], [1, -14], [8, -2], [0, 14], [4, 32]]); ink('8,12,26', 1, 4); });
      for (const x of [40, 74]) { light(x, 206, 6, RED, 1 - 0.6 * k); for (let m = 0; m < 3; m++) { const q = mod(now * 0.7 + m / 3, 1); g.beginPath(); g.arc(x, 206, 10 + q * 22, -0.5, 0.5); ink(RED, (1 - q) * (1 - k * 0.8), 1.5); } } for (let n = 0; n < 9; n++) { const [q, w] = RND[n + 30], u = ramp(s * 0.9 - n * 0.32, 0, 1.2), v = ramp(s * 0.9 - n * 0.32, 1.1, 2); if (u <= 0) continue; at(lerp(90, 146 + q * 16, u), lerp(190 - w * 40, 172 + w * 26, u) + v * (234 + w * 14 - 172 - w * 26), v * (q - 0.5), () => seg(-9, 0, 9, 0, RED, 0.95 - 0.5 * v, 2.6)); }
      glow(X, Y, lerp(60, 230, k), lerp(50, 130, k), GOLD, 0.5); waves(X, Y, 20, 150, now, k); mind(X, Y, 9.5, now, { gold: 1 });
    },
    herd({ s, now }) {
      sky(1); dawn(0.35); const go = ramp(s, 0, 6.6), step = go < 1 ? now * 5 : 0.8; hills(176); ground(178); hut(-20, 184, 84, 70, 0.6, now);
      for (let n = 0; n < 60; n++) { const x = 288 + (n * 9), y = 196 + RND[n][0] * 78; shape([[x, y], [x + 2, y - 10, x + 5, y - 18]]); ink(LEAF, 0.9, 1.4); shape([[x + 3, y], [x + 2, y - 8, x - 3, y - 15]]); ink(LEAF, 0.8, 1.2); } tree(372, 188, 1.1, now, 1);
      const dx = lerp(-70, 60, go); tracks(-200, dx + 70, 262, LAMP, 0.35); for (const [x, y, k] of [[222, 214, 0.62], [150, 208, 0.6], [246, 254, 0.78], [160, 250, 0.76]]) ox(x + dx - 20, y, k, step + x);
      const X = dx + 34, sw = Math.sin(now * 3) * 0.16 * (go < 1 ? 1 : 0.2); light(X, 220, 8.5, ORA, 1); glow(X, 220, 60, 50, ORA, 0.35); rod(X + 8, 218, 62, 0.95 + sw);
    },
    driven({ s, now }) {
      sky(0.8); const go = ramp(s, 0, 7); hills(168); ground(170); const q = g.createLinearGradient(250, 0, 420, 0); q.addColorStop(0, 'rgba(2,3,8,0)'); q.addColorStop(1, 'rgba(2,3,8,0.92)'); g.fillStyle = q; g.fillRect(250, -400, R - 250, 1100);
      // 同一条路，被赶的换成了人；拿棍子的是两团暗影，赶到黑的那一头，光一个个没了
      const dx = lerp(-30, 96, go); for (const [x, y, a, b] of HERD) { const X = x + dx + Math.sin(now * 2 + a * 9) * 2, k = lerp(0.85, 1.4, (y - 178) / 74), out = ramp(X, 262, 330); if (x < 40) continue; ell(X, y + 8 * k, 8 * k, 2.2 * k); fill('rgba(4,7,16,0.7)'); light(X, y, 4 * k, LAMP, (1 - out) * (0.7 + 0.3 * b)); ring(X, y, 4.4 * k, PALE, 0.7 * out, 1); seg(X - 9 * k, y + 1, X - 14 * k, y + 1, LAMP, 0.4 * (1 - out) * (go < 1 ? 1 : 0), 1); }
      for (const [x, y, n] of [[4, 190, 0], [-16, 236, 1]]) { const X = x + dx + 14; glow(X, y, 54, 60, '6,8,18', 0.95); for (let m = 0; m < 9; m++) { const pts = []; for (let u = 0; u <= 58; u += 3) pts.push([X + (m - 4) * 4.5 * (1 - u / 90) + Math.sin(u * 0.1 + now * 1.6 + m) * (2 + u * 0.08), y + 22 - u]); path(pts); ink(n ? '150,130,190' : '170,170,190', 0.6, 1.3); } rod(X + 12, y, 66, 0.95 + 0.16 * Math.sin(now * 3 + n * 2)); }
    },
    torch({ s, now, p }) {
      sky(0.7); hills(214); ground(216); const lit = p.lit, c = p.caught, X = lerp(60, 292, c > 0 ? 1 : ramp(s, 0.4, 6)), Y = 206;
      // 他一路走一路点火，不回头看；火顺着他的脚印追上来，把他围住
      for (let n = 0; n < 8; n++) { const x = 62 + n * 30, on = c > 0 ? 1 : ramp(X - x, 6, 34) * lit, h = (14 + (n % 3) * 7) * on * (1 + 0.9 * c); flame(x, 236, h, now, n); glow(x, 226, 40, 30, RED, 0.4 * on); } tree(-40, 220, 1.2, now, 0.6);
      if (c > 0) { glow(X, Y, 130, 110, RED, 0.6 * c); for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU, x = X + Math.cos(t) * 44, y = 228 + Math.sin(t) * 17; if (Math.sin(t) < 0) flame(x, y, 54 * c, now, n); } }
      if (c < 0.5) { seg(X + 8, Y + 2, X + 20, Y - 14, ORA, 1, 2.6); flame(X + 20, Y - 13, 20, now, 9); }
      const j = c * 2.4; mind(X + Math.sin(now * 16) * j, Y + Math.cos(now * 14) * j, 8.5 - 2 * c, now, { red: 0.35 + 0.65 * c }); flares(X, Y, 10, 15, ramp(c, 0.6, 1), now); if (c > 0.4) for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU; if (Math.sin(t) >= 0) flame(X + Math.cos(t) * 44, 228 + Math.sin(t) * 17, 34 * c, now, n); }
    },
    strike({ s, now }) {
      sky(0.8); hills(196); ground(198); const hit = ramp(s, 0.8, 2), open = ramp(s, 2.6, 6.4), X = 176, Y = 186;
      // 打下去的是他，脚下裂开十道缝的也是他
      for (let n = 0; n < 10; n++) { const t = Math.PI * (0.04 + 0.92 * (n / 9)), k = ramp(open * 1.4 - (n % 4) * 0.1, 0, 1), len = 90 + (n % 3) * 26, pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([X + Math.cos(t) * (14 + len * q * k * 1.5) + Math.sin(q * 17 + n) * 5, 214 + Math.sin(t) * (4 + len * q * k * 0.55) + Math.cos(q * 13 + n) * 2]); path(pts); ink('5,7,15', k, 7); path(pts); ink(RED, k, 1.8); } glow(X, 222, 170, 50, RED, 0.45 * open);
      glow(X, Y, 90, 80, RED, 0.5); rod(X + 8, Y - 4, 82, lerp(-0.1, 1.22, hit)); flares(X, Y, 11, 14, 1, now); mind(X, Y, 9.5, now, { red: 1 }); const C = [292, 186]; glow(...C, 100, 80, GOLD, 0.5); mind(...C, 9, now, { gold: 1 }); rays(...C, 14, 25, now, 1); if (hit > 0.7) for (let n = 0; n < 4; n++) seg(268, 158 + n * 9, 258 - (n % 2) * 5, 153 + n * 9, LAMP, 0.95 * hit, 1.8);
    },
    five({ s, now }) {
      sky(0.7); hills(120, 0.5); ground(122); const k = (n) => ramp(s, 0.2 + n * 1.35, 1.4 + n * 1.35), P = [[74, 134], [200, 126], [326, 134], [128, 232], [272, 232]];
      P.forEach(([x, y], n) => { glow(x, y, 66, 52, RED, 0.4 * k(n)); dim(k(n), () => { ell(x, y + 26, 46, 8); fill('#0c142a'); ink(PALE, 0.35, 0.8); }); });
      // 剧痛：一圈尖刺扎进来
      dim(k(0), () => { const [x, y] = P[0]; for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.2, q = 14 + 4 * Math.sin(now * 5 + n); path([[x + Math.cos(t) * q, y + Math.sin(t) * q], [x + Math.cos(t + 0.12) * 38, y + Math.sin(t + 0.12) * 32], [x + Math.cos(t - 0.12) * 38, y + Math.sin(t - 0.12) * 32]]); g.closePath(); fill('rgba(150,40,40,0.85)'); ink(RED, 1, 1.2); } light(x, y, 6.5, LAMP, 1); });
      // 破财：钱袋漏了
      dim(k(1), () => { const [x, y] = P[1]; shape([[x - 7, y - 32], [x - 34, y - 8, x - 18, y + 18], [x, y + 26, x + 18, y + 18], [x + 34, y - 8, x + 7, y - 32]]); g.closePath(); fill('#6b4a2d'); ink(ORA, 1, 1.5); seg(x - 9, y - 29, x + 9, y - 29, GOLD, 1, 2.4); path([[x + 14, y + 2], [x + 20, y + 12], [x + 12, y + 20]]); ink('8,12,26', 1, 5); for (let n = 0; n < 5; n++) { const q = mod(now * 0.5 + n / 5, 1); coin(x + 20 + q * 22, y + 12 + q * q * 18, 4.4, now + n, 1 - q * 0.5); } });
      // 残伤：折断的树枝，和裂成两半的一点光
      dim(k(2), () => { const [x, y] = P[2]; seg(x - 38, y - 4, x - 6, y + 6, ORA, 1, 6); seg(x + 6, y + 8, x + 36, y - 12, ORA, 1, 6); path([[x - 8, y + 1], [x - 2, y + 5], [x - 7, y + 10]]); ink('255,220,180', 1, 1.4); path([[x + 8, y + 3], [x + 3, y + 8], [x + 9, y + 13]]); ink('255,220,180', 1, 1.4); for (const e of [-1, 1]) { g.beginPath(); g.arc(x + e * 4, y - 22 + e, 8, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); g.closePath(); fill(`rgba(${LAMP},0.9)`); } });
      // 重病：躺在绳床上，光快要灭了
      dim(k(3), () => { const [x, y] = P[3]; seg(x - 40, y + 6, x + 40, y + 6, ORA, 1, 3); for (const e of [-1, 1]) seg(x + e * 34, y + 6, x + e * 34, y + 26, ORA, 1, 3); for (let n = -6; n <= 6; n++) seg(x + n * 6 - 3, y + 6, x + n * 6 + 3, y + 11, PALE, 0.6, 1); for (let m = 0; m < 3; m++) { g.beginPath(); g.rect(x + 16, y + 1 - m * 4, 18, 4); fill('#33426b'); ink(LAMP, 0.9, 1); } /* 叠好的盖布放在床尾 */ light(x - 6, y - 9, 5.4, LAMP, 0.45 + 0.2 * Math.sin(now * 1.6)); });
      // 发疯：自己缠着自己转
      dim(k(4), () => tangle(P[4][0], P[4][1] - 4, 30, 1, now));
    },
    four({ s, now }) {
      sky(0.7); hills(120, 0.5); ground(122); const k = (n) => ramp(s, 0.2 + n * 1.6, 1.6 + n * 1.6), P = [[104, 112], [300, 112], [104, 226], [300, 226]];
      P.forEach(([x, y], n) => { glow(x, y, 88, 52, RED, 0.35 * k(n)); dim(k(n), () => { ell(x, y + 24, 72, 9); fill('#0c142a'); ink(PALE, 0.35, 0.8); }); });
      dim(k(0), () => { const [x, y] = P[0]; for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(x - 62 + n * 7, y + 18 - n * 11, 58 - n * 14, 11); fill('#2c2748'); ink(VIO, 0.95, 1.1); } light(x - 33, y - 22, 9, VIO, 1); crown(x - 33, y - 34); shape([[x - 16, y - 22], [x + 14, y - 26, x + 34, y + 2]]); ink(RED, 1, 2.6); path([[x + 26, y], [x + 36, y + 6], [x + 38, y - 6]]); ink(RED, 1, 2.4); light(x + 42, y + 15, 6, LAMP, 0.8); });
      dim(k(1), () => { const [x, y] = P[1]; for (let n = 0; n < 5; n++) { const t = Math.PI * (1.02 + n * 0.24), ax = x + Math.cos(t) * 60, ay = y + 6 + Math.sin(t) * 42; light(ax, ay, 5, RED, 1); for (let m = 0; m < 3; m++) { const q = mod(now * 0.6 + m / 3 + n * 0.2, 1), a0 = Math.atan2(y + 8 - ay, x - ax); g.beginPath(); g.arc(ax, ay, 9 + q * 22, a0 - 0.45, a0 + 0.45); ink(RED, 1 - q, 1.6); } } light(x, y + 10, 6.4, LAMP, 0.9); });
      dim(k(2), () => { const [x, y] = P[2]; const out = ramp(s, 4.4, 6.4); [[-46, 4], [-24, -10], [24, -10], [46, 4], [-34, 18], [36, 18]].forEach(([dx, dy], n) => { const o = ramp(out * 1.6 - n * 0.12, 0, 0.5); light(x + dx, y + dy, 5.4, LAMP, 1 - o); ring(x + dx, y + dy, 6.4, LAMP, 0.9 * o, 1.4); if (o > 0.4) smoke(x + dx, y + dy - 8, o, now, n, 16); }); light(x, y + 10, 7, LAMP, 1); });
      dim(k(3), () => { const [x, y] = P[3]; jar(x - 44, y + 24, 40, 1); at(x - 6, y + 20, 1.45, () => jar(0, 0, 36, 1)); at(x + 58, y + 22, -1.7, () => jar(0, 0, 30, 1)); for (let n = 0; n < 5; n++) path([[x + 8 + n * 9, y + 26], [x + 12 + n * 9, y + 22], [x + 15 + n * 9, y + 27]]), ink(GOLD, 0.9, 1.1); });
    },
    fire({ s, now }) {
      sky(0.6); hills(222); ground(224); const f = ramp(s, 0.3, 3.4); hut(396, 226, 70, 60, 0.6, now); hut(-70, 226, 80, 66, 0.6, now, 2); tree(60, 228, 1.1, now, 0.7); burning(212, 236, 1.7, now, f); mind(lerp(188, 88, ramp(s, 1.4, 3.6)), 226, 7.5, now, { red: 0.4 }); for (let n = 0; n < 14; n++) { const q = mod(now * 0.3 + RND[n][0], 1); ell(150 + RND[n][1] * 130 + Math.sin(q * 9 + n) * 10, 150 - q * 140, 1.8, 1.8); fill(`rgba(${ORA},${f * (1 - q)})`); }
    },
    fall({ s, now }) {
      sky(0.6); hills(96); const k = ramp(s, 0.8, 5); g.fillStyle = '#141b33'; g.fillRect(L, 98, R - L, 700); seg(L, 98, R, 98, PALE, 0.8, 1.4); for (let n = 0; n < 40; n++) { const [q, w] = RND[n + 60]; const x = lerp(-140, 540, q); if (Math.abs(x - 200) > 92) rock(x, 118 + w * 160, 4 + q * 5, n, '#1c2545', PALE); }
      // 身体留在上面，只剩一圈；他自己往下掉
      path([[160, 98], [172, 116], [158, 134], [166, 156], [136, 176], [146, 206], [112, 232], [120, 260], [84, 340], [330, 340], [290, 262], [298, 236], [262, 208], [270, 178], [240, 160], [246, 132], [232, 118], [238, 98]]); g.closePath(); fill('#1c0a12'); ink(RED, 0.95, 1.6); for (let n = -3; n <= 3; n++) flame(200 + n * 17, 290, 66 + (n & 1) * 24, now, n + 4); glow(200, 262, 120, 80, RED, 0.6); ring(200, 82, 8.5, LAMP, 0.95, 1.4); ell(200, 94, 20, 3.4); ink(PALE, 0.8, 1);
      const y = lerp(82, 214, k * k); for (let n = -1; n <= 1; n++) seg(200 + n * 7, y - 16, 200 + n * 7, y - 16 - 34 * k, '255,190,170', 0.8 * k, 1.4); mind(200, y, 8, now, { red: 0.4 + 0.6 * k });
    },
    hard({ s, now }) {
      sky(0.9); hills(130, 0.6); ground(132); tree(388, 142, 1.1, now, 0.7); const k = (n) => ramp(s, 0.1 + n * 0.95, 1.2 + n * 0.95), P = [[58, 156], [156, 150], [254, 156], [346, 166], [84, 236], [196, 240], [310, 236]];
      const big = (n, f) => dim(k(n), () => { const [x, y] = P[n]; g.save(); g.translate(x, y); g.scale(1.3, 1.3); g.translate(-x, -y); f(x, y); g.restore(); });
      const who = ([x, y], a = 1) => { ell(x, y + 14, 34, 6); fill('#0c142a'); ink(PALE, 0.35, 0.8); light(x, y - 4, 6.4, LAMP, a); };
      big(0, (x, y) => { who(P[0]); shape([[x + 16, y + 12], [x + 14, y + 2, x + 28, y + 4], [x + 40, y, x + 42, y + 12]]); g.closePath(); fill('#6b4a3a'); ink(ORA, 1, 1.2); seg(x + 20, y + 8, x + 38, y + 7, ORA, 0.7, 1); }); // 衣服脱在地上
      big(1, (x, y) => { who(P[1]); for (let n = 0; n < 3; n++) { ell(x + 27 + (n - 1) * 1.2, y + 10 - n * 5, 9.4 - n * 2, 4); fill('#4a332c'); ink('218,166,128', 1, 1.4); for (let m = -2; m <= 2; m++) seg(x + 27 + m * 2.6 * (1 - n * 0.25), y + 8 - n * 5, x + 27 + m * 2.6 * (1 - n * 0.25) + 2, y + 12 - n * 5, '218,166,128', 0.6, 0.8); } }); // 盘起来的发髻
      big(2, (x, y) => { who(P[2], 0.7); for (let n = 0; n < 11; n++) { const t = n * 2.4, q = 5 + (n % 4) * 3.6; ell(x + Math.cos(t) * q, y - 3 + Math.sin(t) * q * 0.9, 5, 3.8, t); fill('#5a4432'); ink('190,150,112', 0.9, 0.9); } }); // 满身泥
      big(3, (x, y) => { who(P[3], 0.6); at(x - 30, y + 4, Math.PI, () => bowl(0, 0, 1.2, 0)); }); // 碗倒扣着
      big(4, (x, y) => { ell(x, y + 14, 46, 8); fill('#0c142a'); ink(PALE, 0.5, 0.9); for (let n = 0; n < 9; n++) rock(x - 38 + n * 9.6, y + 13 + (n % 2) * 4, 3.6, n); at(x, y + 4, 0, () => { shape([[-34, 2], [0, -5, 34, 2]]); ink(LAMP, 0.5, 5); }); light(x - 32, y + 2, 6.4, LAMP, 1); }); // 睡在石头地上
      big(5, (x, y) => { who(P[5], 0.7); for (let n = 0; n < 34; n++) { const [q, w] = RND[n + 100], t = q * TAU + now * 0.3; ell(x + Math.cos(t) * (8 + w * 24), y - 6 + Math.sin(t) * (6 + w * 16), 1.7, 1.4); fill('rgba(196,178,150,0.9)'); } }); // 一身尘土
      dim(k(6), () => { const [x, y] = P[6], d = Math.abs(Math.sin(now * 1.1)) * 10; ell(x, y + 14, 34, 6); fill('#0c142a'); ink(PALE, 0.35, 0.8); for (const e of [-1, 1]) { ell(x + e * 7, y + 13, 5.4, 2.8); fill(`rgba(${LAMP},0.8)`); } light(x, y - 1 - d * 0.7, 6.4, LAMP, 1); }); // 一直蹲着，不坐下
    },
    doubt({ s, now }) {
      sky(0.9); hills(226); ground(228); const go = ramp(s, 1, 4), see = ramp(s, 3.4, 5.6), X = 200, Y = 150;
      // 外面的泥、灰、发髻一样样掉光了，里面那团缠着的疑惑一点没动
      glow(X, Y, 130, 110, LAMP, 0.28); ell(X, Y, 62, 58); fill('rgba(120,144,196,0.35)'); ink(LAMP, 0.95, 1.6); glow(X, Y, 60, 56, RED, 0.5 * see); glow(X, Y, 40, 38, '20,8,16', 0.8); tangle(X, Y, 32, 0.6 + 0.4 * see, now);
      for (let n = 0; n < 46; n++) { const [q, w, e] = RND[n + 40], t = q * TAU, off = ease(go * 1.5 - w * 0.5), r = 60 + e * 9, x = X + Math.cos(t) * r + off * Math.cos(t) * 26, y = lerp(Y + Math.sin(t) * r * 0.94, 238 + w * 26, off * off); ell(x, y, 8 + e * 5, 5.4 + w * 3, t + 1.5); fill(n % 3 ? '#5a4432' : '#6e5a44'); ink('190,150,112', 0.95, 1); }
    },
    adorned({ s, now }) {
      sky(1); hills(214); ground(216); grass(226, 278, 60); const X = 200, Y = 178, k = ramp(s, 1.6, 5); tree(200, 222, 1.9, now, 1); seat(X, 218, 38); glow(X, Y, 200, 130, GOLD, 0.5 * (0.5 + 0.5 * k));
      // 戴着花环和珠宝，棍子放在地上，鸟兽都走近来
      for (let m = 0; m < 22; m++) { const t = (m / 22) * TAU; flower(X + Math.cos(t) * 37, Y + Math.sin(t) * 33, 6.4, ['236,150,170', '255,244,214', '255,190,110'][m % 3]); } for (const e of [-1, 1]) for (let m = 0; m < 9; m++) { ell(X + e * (44 + Math.sin(m * 0.4) * 5), Y + 2 + m * 5.4, 2.3, 2.3); fill(`rgba(${m % 3 ? '255,232,180' : '150,220,230'},1)`); }
      mind(X, Y, 11, now, { gold: 1 }); rays(X, Y - 2, 17, 28, now, k); rod(108, 262, 84, 1.5); deer(lerp(-20, 76, k), 246, 0.82, k < 1 ? now * 4 : 0, 0.6 * k); bird(lerp(420, 268, k), lerp(110, 238, k), 1.1, now, k < 0.98 ? 1 : 0, -1); bird(lerp(460, 296, k), lerp(90, 246, k), 0.95, now + 1, k < 0.98 ? 1 : 0, -1); light(lerp(430, 330, k), 224, 5.4, LAMP, 1); light(lerp(460, 350, k), 232, 4.4, LAMP, 1);
    },
    steed({ s, now }) {
      sky(1); dawn(0.25); hills(214); ground(216); grass(226, 278, 60); const go = ramp(s, 2.4, 6.6), X = lerp(96, 262, go);
      // 鞭子还没抬起来，马已经自己走了
      const w = Math.sin(now * 1.2) * 2; light(40, 212, 7.5, LAMP, 1); seg(48, 208, 62, 180, ORA, 1, 3); shape([[62, 180], [86, 190 + w, 78, 222], [74, 236, 88, 240]]); ink(ORA, 1, 1.6); tracks(70, X - 40, 246, GOLD); glow(X, 200, 130, 90, GOLD, 0.35 + 0.2 * go); horse(X, 240, 1.45, go > 0 && go < 1 ? now * 6 : 0.4, 1, coat); mind(X - 4, 168, 8, now, { gold: 1 }); rays(X - 4, 168, 13, 23, now, go);
    },
    gallop({ s, now }) {
      sky(1); const go = ramp(s, 0.4, 6.6); dawn(0.7 * go); sun(346, 92, 14 * go + 0.1, now, go); hills(214); ground(216); for (let n = 0; n < 30; n++) { const y = 226 + RND[n][1] * 50, x = L + mod(RND[n][0] * 1240 - now * 150 * (0.6 + RND[n][1]), R - L); seg(x, y, x + 16, y, LEAF, 0.6, 1.4); }
      // 后面那一大团红的，越甩越远
      const bx = lerp(118, -10, go); tangle(bx, 176, 62, 1 - 0.55 * go, now); const X = lerp(150, 236, go); for (let n = 0; n < 6; n++) seg(X - 70 - n * 9, 176 + n * 12, X - 110 - n * 12, 176 + n * 12, LAMP, 0.6, 1.4); for (let n = 0; n < 8; n++) { const q = mod(now * 1.4 + n / 8, 1); ell(X - 50 - q * 50, 240 - q * 14, 3 + q * 6, 2 + q * 4); fill(`rgba(190,170,150,${0.4 * (1 - q)})`); } horse(X, 240, 1.45, now * 10, 1, coat); glow(X, 168, 100, 80, GOLD, 0.5); mind(X - 4, 166, 8.5, now, { gold: 1 });
    },
    canal({ s, now }) {
      sky(1); hills(112); ground(114); const open = ramp(s, 0.8, 1.8), run = ramp(s, 1.4, 6.2); tree(-60, 124, 1.3, now, 1); hut(372, 122, 66, 56, 0.6, now);
      // 河水从开了口的土坝里出来，顺着挖好的沟，一格一格流进田里
      g.fillStyle = '#27477a'; g.fillRect(L, 122, R - L, 26); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 126 + n * 6 + Math.sin(x * 0.06 + now * 2 + n) * 1.4]); path(pts); ink(LAMP, 0.6, 1); } g.fillStyle = '#3a2f2a'; g.fillRect(L, 148, 184 - L, 9); g.fillRect(216, 148, R - 216, 9); seg(L, 157, 184, 157, ORA, 0.8, 1.2); seg(216, 157, R, 157, ORA, 0.8, 1.2);
      const side = [[178, -1], [178, 1], [220, -1], [220, 1]]; g.fillStyle = '#18121a'; g.fillRect(190, 146, 20, 200); for (const [y, e] of side) g.fillRect(e < 0 ? L : 200, y - 5, e < 0 ? 200 - L : R - 200, 10); for (const e of [-1, 1]) for (const [a, b] of [[157, 173], [183, 215], [225, 300]]) seg(200 + e * 10, a, 200 + e * 10, b, ORA, 0.8, 1.2);
      side.forEach(([y, e], n) => { for (let m = 0; m < 6; m++) { const x = 200 + e * (48 + m * 76), wet = ramp(run, 0.3 + (y > 200 ? 0.2 : 0) + m * 0.09, 0.5 + (y > 200 ? 0.2 : 0) + m * 0.09), [u, v] = RND[n * 7 + m], plot = () => shape([[x - 33 + u * 8, y + 7], [x + 34 - v * 6, y + 7], [x + 38 - u * 8, y + 20, x + 32 + v * 4, y + 32 - u * 3], [x, y + 35 - v * 5, x - 34 + v * 4, y + 31 + u * 2], [x - 36 + u * 4, y + 18, x - 33 + u * 8, y + 7]]); plot(); g.closePath(); fill('#2c2430'); plot(); g.closePath(); fill(`rgba(39,71,122,${0.9 * wet})`); ink(ORA, 0.55, 0.9); for (let q = -2.6; q <= 2.7; q += 0.88) for (let r = 0; r < 2; r++) { const h = 5 + 9 * wet; seg(x + q * 9, y + 17 + r * 11, x + q * 9 - 2, y + 17 + r * 11 - h, LEAF, 0.45 + 0.55 * wet, 1.4); seg(x + q * 9, y + 17 + r * 11, x + q * 9 + 3, y + 17 + r * 11 - h * 0.8, LEAF, 0.45 + 0.55 * wet, 1.4); } } });
      const down = ramp(run, 0, 0.45); g.fillStyle = 'rgb(56,98,160)'; g.fillRect(191, 146, 18, 160 * down); for (let m = 0; m < 5; m++) { const y = 148 + mod(now * 0.4 + m / 5, 1) * 150 * down; seg(196, y, 196, y + 9 * down, LAMP, 0.9 * down, 1.4); seg(204, y + 5, 204, y + 5 + 7 * down, LAMP, 0.8 * down, 1.2); } for (const [y, e] of side) { const q = ramp(run, y > 200 ? 0.38 : 0.2, y > 200 ? 1 : 0.8); if (q > 0.01) { g.fillStyle = 'rgb(56,98,160)'; g.fillRect(e < 0 ? 200 - 600 * q : 200, y - 4, 600 * q, 8); for (let m = 0; m < 4; m++) { const u = mod(now * 0.4 + m / 4, 1) * q; seg(200 + e * 170 * u, y, 200 + e * (170 * u + 8), y, LAMP, 0.9, 1.4); } } }
      at(lerp(200, 236, open), lerp(150, 138, open), 0, () => { g.beginPath(); g.rect(-17, -12, 34, 22); fill('#5a4030'); ink(ORA, 1, 1.4); seg(-5, -12, -5, 10, ORA, 0.6, 1); seg(6, -12, 6, 10, ORA, 0.6, 1); }); light(248, 170 - 6 * open, 7.5, GOLD, 1); seg(242, 164, 226, 148, GOLD, 0.8, 1.6);
    },
    shaft({ s, now }) {
      sky(0.8); hills(232); ground(234); const k = ramp(s, 0.8, 5), Y = 146; flame(200, 244, 40, now, 1); flame(186, 244, 28, now, 2); flame(214, 244, 28, now, 3); D.wood(200, 254, 1.1); glow(200, 210, 130, 70, ORA, 0.45);
      // 弯的箭杆在火上烤软，一点一点扳直
      const pts = Array.from({ length: 61 }, (_, n) => { const u = n / 60; return [54 + u * 292, Y + (1 - k) * (Math.sin(u * 8.2) * 26 + Math.sin(u * 17) * 7) * Math.sin(Math.PI * u) ** 0.4]; }); path(pts); ink('120,84,52', 1, 7); path(pts); ink(k > 0.95 ? GOLD : '240,200,140', 1, 1.6);
      for (const u of [18, 42]) { const [x, y] = pts[u]; at(x, y, 0, () => { g.beginPath(); g.rect(-9, -11, 18, 7); fill('#4a4a5e'); ink(LAMP, 1, 1.2); g.beginPath(); g.rect(-9, 4, 18, 7); fill('#4a4a5e'); ink(LAMP, 1, 1.2); }); } const [ex, ey] = pts[60], tip = ramp(s, 4.6, 5.8); dim(tip, () => { path([[ex - 2, ey - 9], [ex + 24, ey], [ex - 2, ey + 9], [ex + 4, ey]]); g.closePath(); fill('#8a94b4'); ink(LAMP, 1, 1.4); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) seg(56 + n * 6, Y, 48 + n * 6, Y + e * 11, LAMP, 0.95, 1.8); }); light(120, 104, 8, LAMP, 1 - k); light(120, 104, 8, GOLD, k); seg(120, 114, pts[18][0], pts[18][1] - 12, LAMP, 0.5, 1.4);
    },
    wheel({ s, now }) {
      sky(0.9); hills(236); ground(238); const k = ramp(s, 0.6, 4.6), sp = ramp(s, 4.4, 6), X = 200, r = 78, Y = 152;
      // 一根直木头慢慢弯过来，两头接上，成了车轮
      const a = lerp(0.02, TAU, k), len = lerp(300, TAU * r, k), rad = len / a, top = lerp(196, Y + r, k), pts = Array.from({ length: 81 }, (_, n) => { const t = (n / 80 - 0.5) * a; return [X + Math.sin(t) * rad, top - rad + Math.cos(t) * rad]; }); path(pts); ink('218,166,128', 1, 14); path(pts); ink('90,60,42', 1, 10.5); for (const [e, w] of [[-3, 0.7], [2, 0.5]]) { path(pts.map(([x, y], n) => { const t = (n / 80 - 0.5) * a; return [x + Math.sin(t) * e, y + Math.cos(t) * e]; })); ink('218,166,128', w, 0.9); }
      for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU, q = ramp(sp * 1.6 - n * 0.05, 0, 0.6); if (q > 0) seg(X + Math.cos(t) * 11, Y + Math.sin(t) * 11, X + Math.cos(t) * (11 + (r - 18) * q), Y + Math.sin(t) * (11 + (r - 18) * q), GOLD, 1, 4); } if (sp > 0) { ell(X, Y, 13 * sp, 13 * sp); fill('#5a4030'); ink(GOLD, 1, 2); ell(X, Y, 4.5 * sp, 4.5 * sp); fill('#0a1022'); }
      // 木匠和他的斧子
      light(66, 222, 8, ORA, 1); glow(66, 222, 60, 50, ORA, 0.35); at(92, 236, 0.5, () => { seg(0, 0, 0, -36, ORA, 1, 3); path([[-2, -38], [16, -44], [18, -26], [-2, -28]]); g.closePath(); fill('#8a94b4'); ink(LAMP, 1, 1.2); }); for (let n = 0; n < 9; n++) { const x = 118 + n * 18; shape([[x, 252 + (n % 2) * 6], [x + 5, 246, x + 9, 253]]); ink('218,166,128', 0.8, 1.6); }
    },
    tame({ s, now }) {
      sky(1); hills(228); ground(230); const k = ramp(s, 0.6, 5.6), Y = 160;
      // 自己这一颗心，像拴在木桩上的小牛：先满场乱冲，慢慢静下来；绳子松了，掉在地上，他也不再乱跑
      const j = 1 - k, P = 128, run = (t) => [lerp(212, P, j) + Math.cos(t) * 118 * j, lerp(190, 206, j) + Math.sin(t) * 34 * j - Math.abs(Math.sin(t * 3)) * 26 * j], t0 = -s * 2.6; grass(236, 280, 60); const pts = []; for (let m = 0; m < 60; m++) pts.push(run(t0 + m * 0.05)); path(pts); ink(LAMP, 0.5 * j, 1.4); const [x, y] = run(t0); seg(P, 240, P, 180, ORA, 1, 6); seg(P, 240, P, 180, '80,56,40', 1, 3); const loose = ramp(k, 0.7, 1); path(curve(P, 194, lerp((x + P) / 2, P + 8, loose), lerp(Math.max(y, 194) + 26, 250, loose), lerp(x, P + 62, loose), lerp(y, 246, loose))); ink(GOLD, 1, 2.2); ell(P, 194, 6, 2.4); ink(GOLD, 1, 1.8); if (loose > 0.5) { ell(P + 70, 246, 9, 3.2); ink(GOLD, loose, 1.8); } glow(212, 190, 90 + 130 * k, 80 + 60 * k, GOLD, 0.5 * k); waves(212, 190, 22, 130, now, ramp(k, 0.8, 1)); mind(x, y, 10, now, { red: 0.4 * j, gold: k }); rays(212, 190, 17, 36, now, ramp(k, 0.8, 1), GOLD, 24);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
