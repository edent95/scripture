// 《约伯记》第 34 章的画面：以利户说上帝不会歪曲公道。画他说到的东西：尝食物、箭伤、喝水、收回去的气息、半夜的震动、藏不住的脚印。
// 光色见 job-kit.js；作恶的和有权势的人里，恶人 红，君王 紫、上方浮着窄金圈，穷人与百姓 蓝白。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIHU, ELIPHAZ, FRIENDS, HOLY, RED } from './job-kit.js';
import { EA, eli, emod, solo } from './job-32.js';

export const BEATS = [
  { at: '这一次他先对在场有智慧的人说', set: 'gather', dur: 6.5, p: {} },
  { at: '就像上膛尝食物', set: 'taste', dur: 7, p: { k: 1 } },
  { at: '我们自己来选出什么是公道', set: 'taste', dur: 6, p: { k: 1, pick: 1 } },
  { at: '上帝却夺走了我的公道', set: 'robbed', dur: 6.5, p: {} },
  { at: '中的箭伤却治不好', set: 'arrow', dur: 6.5, p: {} },
  { at: '喝讥笑的话像喝水一样', set: 'drink', dur: 7, p: {} },
  { at: '跟恶人一同走路', set: 'walk', dur: 7, p: {} },
  { at: '人走什么路', set: 'paths', dur: 7.5, p: {} },
  { at: '是谁派他掌管大地的', set: 'earth', dur: 7, p: { out: 0 } },
  { at: '他的灵和气息都收回到自己那里', set: 'breath', dur: 8.5, p: {} },
  { at: '因为他们都是他亲手造的', set: 'equal', dur: 7, p: {} },
  { at: '半夜里，百姓震动', set: 'midnight', dur: 8.5, p: {} },
  { at: '能让作恶的人在那里藏身', set: 'hide', dur: 7.5, p: {} },
  { at: '又立别人代替他们', set: 'replace', dur: 7.5, p: {} },
  { at: '穷人的哀叫传到他那里', set: 'cry', dur: 7, p: { up: 1 } },
  { at: '他若掩住脸', set: 'veil', dur: 7, p: {} },
  { at: '成为陷害百姓的网罗', set: 'net', dur: 7, p: {} },
  { at: '要选的是你，不是我', set: 'choose', dur: 7, p: {} },
  { at: '但愿约伯被试验到底', set: 'test', dur: 7, p: {} },
  { at: '说许多话冲撞上帝', set: 'end', dur: 7, p: {} },
];
const START = { ...solo(BEATS), taste: { k: 0, pick: 0 }, earth: { out: 0 }, cry: { up: 0 } };
const KING = '190,150,240';

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const E = eli(K), { J, T, N, field, line, words, cloud, bank, rock, pit, house, man, glow, dim, ground, bez, along } = E;
  const crown = (x, y, a = 1, w = 9) => { ell(x, y, w, w * 0.3); ink(GOLD, a, 2); };
  const king = (x, y, r, now, a = 1, c = KING) => { man(x, y, r, c, now, 0, a); crown(x, y - r * 1.75, a, r); };
  /** 泥砖台子，顶面中点 (x, y)，底在 F */
  const dais = (x, y, w, F) => { g.beginPath(); g.rect(x - w, y, w * 2, F - y); fill('#2b3150'); ink(PALE, 0.95, 1.3); for (let q = y + 9, m = 0; q < F; q += 9, m++) { seg(x - w + 1, q, x + w - 1, q, PALE, 0.22, 0.6); for (let u = x - w + 8 + (m % 2) * 8; u < x + w; u += 16) seg(u, q - 9, u, q, PALE, 0.16, 0.6); } g.beginPath(); g.rect(x - w - 5, y - 6, w * 2 + 10, 7); fill('#3a4468'); ink(GOLD, 0.95, 1.2); };
  const steps = (P, k, c, n = 16, a = 0.75) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k - 0.02) { const [x, y] = along(P, u); ell(x + (m % 2 ? 2 : -2), y + (m % 2 ? 2.4 : -1.4), 2.6, 1.5); fill(`rgba(${c},${a})`); } } };

  return E.watch({
    gather({ s, now }) {
      // 有智慧的人一个个亮起来，围成半圈，中间站着以利户
      const F = 138; field(F, 0.95, 0.8); at(306, 136, 0, () => { g.scale(0.4, 0.4); J.heap(0, -40, 80, 40); }); man(306, 117, 3.4, GOLD, now); for (let n = 0; n < 17; n++) { const [p, q, z] = EA[n + 33], t = (n / 17) * TAU + p * 0.3, d = 0.86 + q * 0.42, x = 200 + Math.cos(t) * 128 * d, y = 192 + Math.sin(t) * 40 * d, k = ramp(s, 0.4 + n * 0.17, 1.6 + n * 0.17); man(x, y, 4 + z * 1.8 + Math.sin(t) * 0.8, LAMP, now, 0, 0.25 + 0.75 * k); } man(200, 188, 9.5, ELIHU, now, ramp(s, 1, 2.4));
    },

    taste({ s, now, p }) {
      // 一排碗，光一碗一碗尝过去：好的留下亮着，坏的暗掉；然后把好的挑出来
      const F = 190; field(F, 0.9, 0.7); T.mat(200, F + 24, 150, GOLD, 0.85); const good = [1, 0, 1, 0, 1], k = p.k * 5.2; for (let n = 0; n < 5; n++) { const on = cl(k - n - 0.4), x = 76 + n * 62, up = good[n] * p.pick * 48, y = F + 18 - up; T.bowl(x, y, 21, 0.85, 0); if (on > 0.01) { if (good[n]) { glow(x, y - 16, 44, 36, GOLD, 0.6 * on); ell(x, y - 17, 17, 6.5, 0, Math.PI, TAU); fill(`rgba(255,226,158,${on})`); } else { ell(x, y - 17, 18, 12, 0, Math.PI, TAU); fill(`rgba(58,52,70,${on})`); for (const q of [-6, 1, 7]) { ell(x + q, y - 22, 1.6, 1.6); fill(`rgba(${RED},${on * 0.9})`); } } } }
      const u = Math.min(4.7, k), a = Math.floor(u), f = ease(cl((u - a - 0.45) / 0.55)), X = 76 + (a + (a < 4 ? f : 0)) * 62, Y = F - 40 + Math.abs(Math.cos((u - 0.2) * Math.PI)) * -10; man(lerp(X, 200, p.pick), lerp(Y, 88, p.pick), 8, ELIHU, now); if (p.pick > 0.02) for (const n of [0, 2, 4]) line(bez(200, 96, 76 + n * 62, 100, 76 + n * 62, 132), p.pick, GOLD, 0.7, 1.2);
    },

    robbed({ s, now }) {
      // 约伯手里的天平，一头的东西被提走了，他这一头空着翘起来
      const F = 212, k = ramp(s, 1.4, 4.6); field(F); const P = J.scale(200, 104, 84, lerp(0, 0.36, k)), x = P[0][0], y = lerp(P[0][1] - 4, -30, k); path([[P[1][0] - 13, P[1][1] + 2], [P[1][0] - 9, P[1][1] - 11], [P[1][0] + 8, P[1][1] - 12], [P[1][0] + 13, P[1][1] + 2]]); g.closePath(); fill('#3b4262'); ink(ASH, 1, 1.4); J.above(0.4 * ramp(s, 0.8, 2) , x, 200); at(x, y, 0, () => { path([[-14, 2], [-9, -13], [10, -13], [14, 2]]); g.closePath(); fill('#c79a48'); ink('255,232,170', 1, 1.4); }); glow(x, y - 6, 36, 30, GOLD, 0.6); for (let n = 0; n < 8; n++) { const v = lerp(P[0][1] - 12, 30, n / 8); if (v > y + 8) { ell(x, v, 1, 3.4); fill(`rgba(${GOLD},0.6)`); } } man(116, F - 8, 9, GOLD, now, 0, 1 - 0.25 * k);
    },

    arrow({ s, now }) {
      // 箭飞来扎在他站的地方；扎中的那一圈红，合拢一点又裂开
      const F = 208, k = ramp(s, 0.4, 1.3); field(F); const x = lerp(420, 214, k), y = lerp(40, 172, k); const q = 0.5 + 0.5 * Math.sin(now * 1.8); glow(190, 178, 80 * k, 70 * k, RED, 0.5 * k * k); man(190, 180, 12, GOLD, now); at(x, y, Math.PI - 0.57, () => { seg(-78, 0, -2, 0, '214,170,122', 1, 2.6); path([[8, 0], [-5, -5], [-2, 0], [-5, 5]]); g.closePath(); fill('#a9b4d0'); ink(LAMP, 1, 1.2); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(-76 + n * 4, 0, -82 + n * 4, e * 6, RED, 1, 1.3); });
      if (k > 0.98) { for (const [a, b] of [[0.35, 2.7], [3.3, 5.9]]) { g.beginPath(); g.arc(190, 180, 22, a - 0.1 * q, b + 0.3 * q); ink(RED, 0.95, 2); } for (let n = 0; n < 3; n++) { const u = emod(now * 0.3 + n / 3, 1); ell(190 + (n - 1) * 8, 194 + u * 22, 1.6, 2.6); fill(`rgba(${RED},${0.8 * (1 - u)})`); } }
    },

    drink({ s, now }) {
      // 羊皮水袋往下倒，倒出来的是红的讥笑；一口接一口，他面前的碗见了底
      const F = 210, k = ramp(s, 0.6, 5.8); field(F); at(118, 74, 0.55, () => { g.beginPath(); g.moveTo(-54, -4); g.bezierCurveTo(-56, -34, 8, -34, 34, -9); g.lineTo(50, -7); g.lineTo(50, 5); g.lineTo(34, 7); g.bezierCurveTo(10, 30 - 12 * k, -52, 30 - 12 * k, -54, -4); g.closePath(); fill('#764e36'); ink('226,172,122', 1, 1.7); for (let n = 0; n < 8; n++) seg(-40 + n * 9, -13 - (n % 2), -36 + n * 9, -7, '240,206,150', 0.9, 1.1); for (const q of [38, 42]) seg(q, -9, q, 7, GOLD, 1, 1.8); }); const P = bez(160, 98, 196, 112, 200, 170); path(P); ink(RED, 0.95, 6); path(P.map(([x, y], n) => [x + Math.sin(n * 0.7 - now * 9) * 1.4, y])); ink('255,190,160', 0.9, 1.6);
      T.bowl(200, 190, 26, 0); ell(200, 170, 23, 5.4); fill('#8e3c34'); ink(RED, 1, 1.2); for (let n = 0; n < 4; n++) { const u = emod(now * 0.45 + n / 4, 1), Q = bez(216, 168, 252, 138, 284, 176), [x, y] = along(Q, u); light(x, y, 3.2, RED, Math.sin(Math.PI * u)); } man(292, 182, 12, GOLD, now); light(292, 182, 8, RED, 0.6 * k);
    },

    walk({ s, now }) {
      // 一条路上走着一群红光，金光夹在中间一同走
      const F = 156; field(F, 0.95, 0.85); for (const [w, c, a] of [[52, PALE, 0.5], [49, '28,38,68', 1]]) { seg(L, 208, R, 208, c, a, w); } const go = s * 9; for (let n = 0; n < 15; n++) { const x = -330 + n * 64 + (EA[n][0] - 0.5) * 34 + go, y = 192 + EA[n][1] * 32; if (Math.abs(x - 170 - go) < 20) continue; man(x, y, 6 + EA[n][2] * 2, RED, now); for (let m = 1; m < 4; m++) { ell(x - m * 11, y + 9 + (m % 2) * 2, 2.2, 1.2); fill(`rgba(${RED},${0.55 - m * 0.12})`); } } man(170 + go, 208, 9.5, GOLD, now); for (let m = 1; m < 5; m++) { ell(170 + go - m * 12, 219 + (m % 2) * 2, 2.4, 1.3); fill(`rgba(${GOLD},${0.7 - m * 0.13})`); }
    },

    paths({ s, now }) {
      // 两个人各走各的路，各自遇上自己那条路尽头的东西：一条通到结穗的田，一条通到荆棘
      const F = 118, k = ramp(s, 0.6, 5.4); field(F, 0.95, 0.8); const A = bez(188, 236, 150, 170, 76, 148), B = bez(212, 236, 250, 170, 324, 148); for (const P of [A, B]) { path(P); ink(PALE, 0.45, 15); path(P); ink('28,38,68', 1, 13); } const w = ramp(s, 3.6, 6.4);
      for (let n = 0; n < 15; n++) { const [a, b] = EA[n + 20]; N.plant('wheat', 22 + a * 88, 126 + b * 22, (0.6 + b * 0.5) * (0.35 + 0.65 * w), now, n); } for (let n = 0; n < 11; n++) { const [a, b, c] = EA[n + 50], x = 300 + a * 84, y = 128 + b * 22, z = (13 + c * 12) * (0.35 + 0.65 * w), e = a > 0.5 ? 1 : -1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * z * 0.2, y - z, x + e * z, y - z * 0.8); ink(RED, 0.95, 1.5); for (let m = 1; m < 5; m++) { const u = m / 5, X = x + e * z * u * u, Y = y - z * 1.5 * u * (1 - u * 0.45); seg(X, Y, X - e * 3.4, Y - 4, RED, 0.95, 1); } }
      steps(A, k * 0.86, LAMP); steps(B, k * 0.86, RED); man(...along(A, k * 0.86), 9 - 2 * k, LAMP, now); man(...along(B, k * 0.86), 9 - 2 * k, RED, now);
    },

    earth({ s, now }) {
      // 从高处看整个大地：山、河、一处处的灯火，都在上面来的光底下
      const F = 96, k = ramp(s, 0.4, 4.4); sky(0.95); J.above(0.4 + 0.5 * k, 200, 250); K.hills(F, L, R, 1); g.fillStyle = '#121b36'; g.fillRect(L, F, R - L, 500); for (let n = 1; n < 8; n++) { const y = F + n * n * 2.7, P = []; for (let x = L; x <= R; x += 14) P.push([x, y + Math.sin(x * 0.013 + n * 1.7) * n * 1.1]); path(P); ink(PALE, 0.28, 0.8); } const V = (u) => [232 + Math.sin(u * 5.2) * (10 + u * 46) - u * 40, F + u * u * 200], W = (u) => 1.2 + u * u * 30, A = [], B = []; for (let m = 0; m <= 40; m++) { const u = m / 40, [x, y] = V(u); A.push([x - W(u) / 2, y]); B.push([x + W(u) / 2, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#24508a'); path(A); ink(LAMP, 0.8, 1); path(B); ink(LAMP, 0.8, 1);
      for (let n = 0; n < 96; n++) { const [a, b, c] = EA[n + 70], y = F + 8 + b * b * 130, x = L + 40 + a * (R - L - 80), z = 0.3 + (y - F) / 170, on = cl(k * 2.2 - Math.hypot((x - 200) / 420, 0.2) * 1.2); { const u = Math.sqrt((y - F) / 200); if (Math.abs(x - V(u)[0]) < W(u) / 2 + 12) continue; } g.beginPath(); g.rect(x - 7 * z, y - 9 * z, 14 * z, 9 * z); fill('#2a2f48'); ink(PALE, 0.7, 0.8); light(x, y - 4 * z, 2 * z, ELIPHAZ, on); } { const q = g.createLinearGradient(0, 0, 0, 300); q.addColorStop(0, `rgba(${HOLY},${0.2 * k})`); q.addColorStop(1, `rgba(${HOLY},${0.05 * k})`); g.fillStyle = q; g.fillRect(L, F, R - L, 400); }
    },

    breath({ s, now }) {
      // 人和牲畜身上都有一口气，一起往上收回去；光全灭了，地上只剩尘土
      const F = 206, k = ramp(s, 1.6, 5.4), d = ramp(s, 4, 7.2); field(F); J.above(0.75, 200, F); const live = 1 - d;
      const O = [[-340, 0], [-262, 1], [-190, 2], [-120, 1], [-50, 0], [30, 2], [92, 1], [148, 0], [232, 2], [300, 0], [352, 1], [430, 2], [510, 1], [590, 0], [670, 2], [750, 1]];
      for (const [n, [x, t]] of O.entries()) { const y = F + 4 + (n % 3) * 7; dim(lerp(1, 0.16, d), () => { if (t === 2) N.ox(x, y, 0.62, 0); else if (t === 0) N.sheep(x, y, 0.62, 0); }); if (t === 1) man(x, y - 8, 8, LAMP, now, 0, live); const Y = y - (t === 2 ? 30 : t === 0 ? 16 : 12); for (let m = 0; m < 7; m++) { const u = emod(m / 7 + now * 0.16, 1), q = ramp(s, 1, 2.4) * (1 - ramp(s, 6.4, 8) * 0.55), v = lerp(Y, -70, u); if (u < k + 0.1) { ell(lerp(x, 200 + (x - 200) * 0.55, u) + Math.sin(u * 6 + n) * 4, v, 1.5, 4.4); fill(`rgba(${HOLY},${q * 0.95 * Math.sin(Math.PI * cl(u + 0.08))})`); } } for (let m = 0; m < 16; m++) { const [a, b, c] = EA[(n * 16 + m) % 400]; ell(x + (a - 0.5) * 44 * (0.4 + 0.6 * d), y + 2 - b * 7 * (1 - Math.abs(a - 0.5) * 2), 1.4 + c, 1 + c * 0.4); fill(`rgba(190,170,150,${d * 0.9})`); } }
    },

    equal({ s, now }) {
      // 同一团泥里分出来的三个人：首领、富人、穷人，光落下来一样多
      const F = 210, k = ramp(s, 0.4, 3); field(F); g.beginPath(); g.moveTo(40, F + 4); g.bezierCurveTo(60, 176, 340, 176, 360, F + 4); g.closePath(); fill('#6e5044'); ink('232,186,152', 1, 1.6); for (let n = 0; n < 7; n++) { g.beginPath(); g.arc(80 + n * 40, F - 2 - Math.sin((n + 1) / 8 * Math.PI) * 9, 11, 3.5, 5.6); ink('232,186,152', 0.45, 1); }
      for (const [n, x] of [104, 200, 296].entries()) { dim(k, () => { const q = g.createLinearGradient(0, -100, 0, 180); q.addColorStop(0, `rgba(${HOLY},0.65)`); q.addColorStop(1, `rgba(${HOLY},0.15)`); path([[x - 13, -300], [x + 13, -300], [x + 27, 182], [x - 27, 182]]); g.closePath(); g.fillStyle = q; g.fill(); }); const y = [170, 164, 170][n]; if (n === 0) king(x, y, 9.5, now); else man(x, y, 9.5, n === 1 ? ELIPHAZ : LAMP, now); if (n === 1) for (let m = 0; m < 7; m++) { ell(224 + (m % 4) * 6 + (m > 3 ? 3 : 0), 181 - (m > 3 ? 5 : 0), 4, 2.4); fill('#c79a48'); ink('255,232,170', 1, 0.8); } if (n === 2) { T.bowl(322, 186, 8, 0); } }
    },

    midnight({ s, now }) {
      // 半夜，地一震，城里的灯从这头灭到那头；高处有权势的那一家也空了。没有一个来打的人
      const F = 208, k = ramp(s, 1.6, 5.6), sh = Math.sin(Math.PI * cl((s - 1.2) / 4.8)) * Math.sin(now * 34) * 2.6; sky(0.9); K.hills(F - 3, L, R, 0.7); ground(F); for (let n = 0; n < 3; n++) { const P = []; for (let x = L; x <= R; x += 6) P.push([x, F + 14 + n * 13 + Math.sin(x * 0.09 + now * 20 + n) * 3.4 * Math.sin(Math.PI * cl((s - 1.2) / 4.8))]); path(P); ink(ASH, 0.6 - n * 0.14, 1.3); }
      at(sh, 0, 0, () => { dais(262, 150, 62, F + 1); const HS = [[-390, 30, 36], [-316, 34, 48], [-240, 28, 34], [-164, 34, 44], [-90, 28, 36], [-18, 32, 46], [56, 28, 38], [126, 32, 46], [352, 26, 38], [422, 32, 46], [498, 28, 34], [574, 34, 46], [650, 28, 36], [730, 34, 48]]; for (const [x, w, h] of HS) house(x, F + 1, w, h, 1 - cl(k * 3 - (x + 420) / 420)); house(262, 144, 44, 52, 1 - ramp(s, 4.6, 5.6)); }); const e = 1 - ramp(s, 4.8, 6); king(262, 72, 7.5, now, e); ring(262, 72, 7.5, KING, 0.7 * (1 - e), 1.1); for (const [n, x] of [20, 92, 164, 330].entries()) ring(x, F + 16 + (n % 2) * 8, 4, ASH, 0.9 * cl(k * 3 - (x + 420) / 420), 1.2);
    },

    hide({ s, now }) {
      // 他躲进最黑的山洞，洞里也黑不住：一路走来的脚印全亮着，一直亮到他身上
      const F = 196, k = ramp(s, 0.3, 2.6), q = ramp(s, 3, 6); field(F, 0.7, 0.6); path([[196, F + 1], [206, 128], [238, 92], [292, 78], [352, 96], [430, 80], [530, 100], [640, 84], [R, 100], [R, F + 1]]); g.closePath(); fill('#1a2340'); ink(PALE, 0.9, 1.4); for (let n = 0; n < 9; n++) seg(230 + n * 62, 112 + (n % 2) * 14, 214 + n * 62, 150 + (n % 3) * 10, PALE, 0.25, 0.8); path([[244, F + 1], [250, 146], [280, 122], [322, 132], [340, F + 1]]); g.closePath(); fill('#02040a'); ink(ASH, 0.9, 1.4);
      const P = [...bez(-60, 232, 90, 236, 180, 214, 18), ...bez(190, 212, 250, 200, 296, 186, 12)]; if (q > 0) { path(J.part(P, q)); ink(HOLY, 0.22, 26); } steps(P, k, q > 0.02 ? HOLY : RED, 24, 0.5 + 0.5 * q); const [x, y] = along(P, k); glow(300, 176, 66 * q, 56 * q, HOLY, 0.75 * ramp(q, 0.6, 1)); man(x, y - 8, 9, RED, now, 0, lerp(1, 0.55, k) + 0.45 * q); J.above(0.35 * q, 120, 230);
    },

    replace({ s, now }) {
      // 高台上戴金圈的那一位，台子裂成碎块；旁边升起另一座，坐上另一个人
      const F = 210, b = ramp(s, 1, 2.8), n2 = ramp(s, 3.6, 6.2); field(F); if (b < 0.02) dais(120, 134, 40, F); else for (let n = 0; n < 24; n++) { const [a, c, d] = EA[n + 160], x0 = 86 + (n % 6) * 14, y0 = 140 + Math.floor(n / 6) * 18, x = x0 + (a - 0.5) * 70 * b, y = lerp(y0, F + 12 - c * 20, b * b), t = (d - 0.5) * 3 * b; at(x, y, t, () => { path([[-7, -7], [7, -8], [8, 6], [-6, 7]]); g.closePath(); fill('#2b3150'); ink(PALE, 0.95, 1.1); }); } const e = 1 - b; king(120, lerp(115, 190, b), 10, now, e); at(lerp(120, 158, b), lerp(97, F + 14, b * b), 0.5 * b, () => crown(0, 0, 1, 10)); ring(112, F - 16, 8, ASH, b, 1.3);
      const y = lerp(F + 1, 134, n2); if (n2 > 0.02) { dais(286, y, 40, F + 1); const u = ramp(s, 4.4, 6.6), [mx, my] = along(bez(350, F + 6, 362, 96, 286, 115), u); man(mx, my, 10, LAMP, now); crown(mx, my - 18, ramp(s, 6.2, 7.2), 10); } else man(350, F + 6, 8, LAMP, now);
    },

    cry({ s, now, p }) {
      // 低处一片矮屋，穷人的哀叫一缕一缕往上走，汇到上面的光里
      const F = 214, k = ramp(s, 0.4, 4.4); field(F); J.above(0.35 + 0.55 * ramp(s, 3, 5.4), 200, F); const X = [-300, -190, -90, 34, 88, 146, 204, 262, 318, 368, 470, 580, 690]; X.forEach((x, n) => { const y = F + 6 + (n % 3) * 9; man(x, y, 6, LAMP, now, 0, 0.75); const P = []; for (let m = 0; m <= 40; m++) { const u = m / 40; P.push([lerp(x, 200 + (x - 200) * 0.12, ease(u)) + Math.sin(u * 13 - now * 2.4 + n) * 5 * (1 - u), lerp(y - 9, 8, u)]); } for (let m = 0; m < 9; m++) { const u = emod(m / 9 + now * 0.07 + n * 0.037, 1); if (u < k * p.up && u < 0.92) { const [x1, y1] = along(P, u); g.beginPath(); g.arc(x1, y1 + 6, 3 + u * 7, Math.PI * 1.22, Math.PI * 1.78); ink(LAMP, 0.85 * Math.sin(Math.PI * cl(u + 0.12)), 1.5); } } });
    },

    veil({ s, now }) {
      // 云合起来遮住上面的光：底下一座城和旁边单独一个人，一样都暗了
      const k = ramp(s, 1, 4.4), F = 210; sky(1 - 0.5 * k); J.above(0.9 * (1 - 0.92 * k), 200, F); K.hills(F - 3, L, R, 0.7); ground(F); for (const [x, w, h] of [[34, 22, 30], [84, 26, 44], [140, 24, 34], [-40, 26, 40], [-110, 24, 30], [-190, 28, 42]]) house(x, F + 1, w, h, 1 - 0.85 * k); man(318, F - 7, 8.5, LAMP, now, 0, 1 - 0.55 * k); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2); cloud(200 + e * (lerp(190, 38, k) + m * 104), 62 + (m % 2) * 16, 88, { a: 1, lit: 0.18 * (1 - k), dark: '#18213e' }); }
    },

    net({ s, now }) {
      // 红的王张着一张网罩向百姓；上面的光落下来，网断开了
      const F = 206, k = ramp(s, 0.4, 2.4), b = ramp(s, 3.4, 5.6); field(F); dais(70, 146, 30, F); king(70, 128, 9, now, 1 - 0.7 * b, RED); J.above(0.75 * b, 236, F); const A = (u, v) => [lerp(96, 350, u) + (b * (v - 0.5) * 34), lerp(116 + Math.sin(u * Math.PI) * -34, 214, v * k) + b * v * 6];
      for (let m = 0; m <= 9; m++) { const u = m / 9; for (let n = 0; n < 8; n++) if (b < 0.05 || Math.abs(u - 0.5) > 0.32 * b) seg(...A(u, n / 8), ...A(u, (n + 1) / 8), RED, 0.8 * (1 - 0.45 * b), 1.2); } for (let n = 1; n <= 7; n++) for (let m = 0; m < 9; m++) if (b < 0.05 || Math.abs((m + 0.5) / 9 - 0.5) > 0.34 * b) seg(...A(m / 9, n / 7), ...A((m + 1) / 9, n / 7), RED, 0.8 * (1 - 0.45 * b), 1.2);
      for (let n = 0; n < 9; n++) man(160 + n * 21, 196 + (n % 3) * 9, 5.6, LAMP, now);
    },

    choose({ s, now }) {
      // 路在约伯面前分成两条，以利户停在后面，不替他走
      const F = 116, k = ramp(s, 0.6, 3.6); field(F, 0.95, 0.85); const A = bez(200, 186, 176, 140, 78, F), B = bez(200, 186, 226, 140, 322, F); seg(200, 300, 200, 186, PALE, 0.5, 24); for (const P of [A, B]) for (let n = 0; n < 30; n++) { const w = lerp(23, 5, n / 30); path([P[n], P[n + 1]]); ink(PALE, 0.5, w); } seg(200, 300, 200, 186, '28,38,68', 1, 21); for (const P of [A, B]) for (let n = 0; n < 30; n++) { const w = lerp(20, 3.4, n / 30); path([P[n], P[n + 1]]); ink('28,38,68', 1, w); }
      const q = emod(now * 0.25, 2); light(...along(q < 1 ? A : B, 0.12 + 0.55 * (q % 1)), 3, GOLD, 0.8 * Math.sin(Math.PI * (q % 1)) * k); man(200, lerp(222, 188, k), 10, GOLD, now); man(262, 234, 7.5, ELIHU, now, 0.8);
    },

    test({ s, now }) {
      // 试炼的炉子：炉火一层层烧高，金光在火后面，还在
      const F = 212, k = ramp(s, 0.4, 5); field(F); glow(200, 164, 130 * k, 110 * k, RED, 0.55 * k); path([[126, F + 2], [138, 128], [160, 108], [240, 108], [262, 128], [274, F + 2]]); g.closePath(); fill('#4a3a3a'); ink('226,182,140', 1, 1.7); for (let y = 122, m = 0; y < F; y += 13, m++) { seg(lerp(142, 127, (y - 122) / 90), y, lerp(258, 273, (y - 122) / 90), y, '226,182,140', 0.28, 0.8); for (let x = 150 + (m % 2) * 10; x < 256; x += 20) seg(x, y - 13, x, y, '226,182,140', 0.2, 0.7); } path([[160, F + 2], [160, 160], [178, 142], [222, 142], [240, 160], [240, F + 2]]); g.closePath(); fill('#1a0d10'); ink(RED, 1, 1.5);
      g.save(); path([[160, F + 2], [160, 160], [178, 142], [222, 142], [240, 160], [240, F + 2]]); g.closePath(); g.clip(); man(200, 182, 9.5, GOLD, now); for (const z of [0, 1]) for (let n = -4; n <= 4; n++) { const h = (z ? 24 : 48) * k * (0.75 + 0.25 * Math.sin(now * 5 + n * 1.9 + z)), x = 200 + n * 9 + z * 4, w = Math.sin(now * 3.7 + n + z) * 4; g.beginPath(); g.moveTo(x - 6, F + 2); g.quadraticCurveTo(x - 7, F - h * 0.5, x + w, F - h); g.quadraticCurveTo(x + 7, F - h * 0.4, x + 6, F + 2); fill(`rgba(${z ? '244,164,96' : RED},0.5)`); ink(z ? '255,210,150' : RED, 0.9, 1); } g.restore(); for (let n = 0; n < 12; n++) { const [a, b] = EA[n + 5], u = emod(b + now * 0.3, 1); ell(200 + (a - 0.5) * 70 + Math.sin(u * 7 + n) * 6, lerp(108, 20, u), 1.3, 1.3); fill(`rgba(${ELIPHAZ},${k * (1 - u)})`); }
    },

    end({ s, now }) {
      // 照以利户的说法：约伯的话一句一句往上冲，撞在上面的光上又散开
      const F = 212, k = ramp(s, 0.4, 2.4); sky(0.95); K.hills(F - 3, L, R, 0.85); J.above(0.55, 200, 120); J.circle(now, { who: 5, elihu: 1 }); for (let n = 0; n < 16; n++) { const [a, b] = EA[n + 220], u = emod(now * 0.28 + b, 1), t = (a - 0.5) * 1.1, v = Math.min(u, 0.66) / 0.66, x = 200 + Math.sin(t) * 130 * v + (u > 0.66 ? Math.sign(t) * (u - 0.66) * 90 : 0), y = 166 - Math.cos(t) * 120 * v + (u > 0.66 ? (u - 0.66) * 40 : 0), h = u > 0.66 ? 0 : 9; seg(x, y, x - Math.sin(t) * h, y + Math.cos(t) * h, RED, k * (u > 0.66 ? (1 - u) * 2.6 : 0.95), 2.2); } glow(200, 36, 170, 26, HOLY, 0.6); man(200, 177, 6, GOLD, now);
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
