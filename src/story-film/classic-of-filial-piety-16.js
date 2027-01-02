// 《孝经》第 16 章的画面：天子孝敬父母，就看懂了天地；在宗庙里恭敬，祖先就来；孝做到极点，光照到四面八方。没有情节，只画经文说的关系。
// 天子 = 紫；父亲、父辈、祖先 = 橙；母亲 = 桃粉；族里的兄长 = 淡紫；诸侯青、大夫嫩绿、士蓝、百姓蓝白；孝与恭敬 = 金光。
// 神明不画样子：天上的是星光，地里的是土里的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LAND, ORA } from './classic-of-filial-piety-kit.js';
import { GREEN, LORD, MIN, MOM, RND, SOIL, TREES, WOOD, WOODLINE, tools } from './classic-of-filial-piety-14.js';

export const BEATS = [
  { at: '侍奉父亲孝顺', set: 'father', dur: 7, p: {} },
  { at: '所以侍奉天就能明白', set: 'heaven', dur: 8, p: {} },
  { at: '侍奉母亲孝顺', set: 'mother', dur: 7, p: {} },
  { at: '所以侍奉地就能看清', set: 'earth', dur: 8, p: {} },
  { at: '长辈和晚辈相处有次序', set: 'order', dur: 7.5, p: {} },
  { at: '所以上上下下都治理得好', set: 'ranks', dur: 7.5, p: {} },
  { at: '天地的神明就会显出来', set: 'spirits', dur: 8, p: {} },
  { at: '一定有该尊敬的人', set: 'uncles', dur: 8, p: {} },
  { at: '让他走在前面的人', set: 'first', dur: 8, p: {} },
  { at: '是不忘记自己的亲人', set: 'temple', dur: 7.5, p: { mem: 1 } },
  { at: '修养自己、行事谨慎', set: 'careful', dur: 8, p: {} },
  { at: '祖先的灵魂就会显现', set: 'temple', dur: 8, p: { come: 1 } },
  { at: '就能和神明相通', set: 'reach', dur: 8, p: {} },
  { at: '光照天下', set: 'shine', dur: 8, p: {} },
  { at: '从西边到东边', set: 'four', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { temple: { mem: 0, come: 0 } });
const BRO = '226,204,255', SHI = '92,150,255';
/** 星座：连起来的几串星 */
const SIGNS = [[[58, 34], [78, 22], [100, 30], [120, 18], [138, 30]], [[262, 22], [282, 34], [304, 26], [322, 40], [344, 32]], [[160, 30], [182, 18], [206, 26], [228, 16], [246, 28]], [[-80, 40], [-56, 22], [-30, 34], [-6, 20]], [[404, 20], [430, 36], [456, 22], [480, 36]], [[-240, 30], [-210, 14], [-180, 32], [-150, 18]], [[560, 26], [590, 40], [620, 22], [652, 36]], [[-390, 34], [-350, 16], [-310, 32]], [[720, 30], [752, 14], [790, 32]]];

const sets = (K) => {
  const { g, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat, rect, plain, who, king, elders, flow, care, dome, low, room, lamp, table, steam, bowl, gui, fu, millet, dais, steps, loom, wrong } = tools(K);
  /** 祖先的木牌：平顶方角、窄长，立在小座上；亮起来是木头自己变暖，不在里面嵌光（圆头加光会像墓碑、像眼睛） */
  const tablet = (x, y, w, h, on, c = ORA) => { rect(x - w / 2, y - h, w, h - 3, '#5a4238', WOODLINE, 0.95, 1.1); if (on > 0.02) dim(0.6 * on, () => rect(x - w / 2 + 1.5, y - h + 1.5, w - 3, h - 6, `rgb(${c})`, c, 1, 0.8)); seg(x, y - h + 5, x, y - 8, WOODLINE, 0.6, 0.9); rect(x - w * 0.75, y - 3, w * 1.5, 3, '#5a4238', WOODLINE, 0.95, 1); };
  const one = (x, y, r, c = ORA, a = 1) => { glow(x, y, r * 6, r * 5, c, 0.35 * a); light(x, y, r, c, a); };
  const line = (S) => S.flatMap((a, n) => (S[n + 1] ? Array.from({ length: 6 }, (_, m) => [lerp(a[0], S[n + 1][0], m / 6), lerp(a[1], S[n + 1][1], m / 6)]) : [a]));
  const signs = (k, now) => SIGNS.forEach((S, n) => { const q = ramp(k * 1.5 - (n % 3) * 0.22, 0, 1); if (q > 0.03) { path(part(line(S), q)); ink(LAMP, 0.7 * q, 1.1); } for (const [x, y] of S) light(x, y, 2 + 1.3 * q, LAMP, 0.35 + 0.65 * q * (0.9 + 0.1 * Math.sin(now * 2 + x))); });

  return {
    father({ s, now }) {
      const F = 214, k = ramp(s, 1.8, 4.6), go = ramp(s, 0.2, 2.4); room(now, { wood: false, warm: 0.25 + 0.2 * k });
      // 父亲坐在正中的高席上，君王在下面，端着一碗热食送上去
      for (const x of [66, 334]) lamp(x, F + 6, now, 1, 56); dais(200, 192, 56, 2, 12, 14); mat(200, 188, 36); dome(200, 170, k, 27); one(200, 170, 11.5); table(200, 236, 58, 15); bowl(200, lerp(258, 221, go), 10); if (go > 0.9) steam(200, 204, now, 0.5, 14);
      const y = lerp(262, 254, go); low(200, 270, k, 26); for (const e of [-1, 1]) { flow(bez(200 + e * 8, y, 200 + e * 92, 224, 200 + e * 14, 172, 26), k, now, 0.95, 1.8); flow(bez(200 + e * 9, y, 200 + e * 124, 218, 200 + e * 16, 164, 26), k, now, 0.7, 1.4); } king(200, y, 9, now, 0.3 + 0.7 * k);
    },

    heaven({ s, now }) {
      const F = 212, k = ramp(s, 0.8, 4.2), down = ramp(s, 3.4, 5.4), grow = ramp(s, 4.6, 7.4); sky(1); hills(F - 8, L, R, 1); ground(F);
      // 露天的圆土台：他在台上祭天，星星一颗颗连起来，天光落到田里，庄稼长起来
      signs(k, now); const A = []; for (let x = L + 8; x < R; x += 15) if (Math.abs(x - 200) > 116) { A.push([x, 236, 0.9]); A.push([x + 7, 258, 1.1]); } for (const S of SIGNS) { const [x, y] = S[S.length >> 1]; for (const d of [-26, 0, 26]) { const X = x + d; if (Math.abs(X - 200) < 60) continue; flow(bez(X, y + 8, X, 100, X + (X < 200 ? -8 : 8), 226, 20), down, now, 0.55, 1.2); } } millet(A, now, { h: lerp(6, 34, grow), c: GREEN, ear: grow });
      for (let n = 2; n >= 0; n--) { const y = 182 + n * 20, w = 46 + n * 27; g.beginPath(); g.moveTo(200 - w, y); g.lineTo(200 - w - 4, y + 20); g.ellipse(200, y + 20, w + 4, (w + 4) * 0.17, 0, Math.PI, 0, true); g.lineTo(200 + w, y); g.closePath(); fill('#3a3340'); ink(WOODLINE, 0.95, 1.3); ell(200, y, w, w * 0.17); fill('#4a4150'); ink(WOODLINE, 0.95, 1.3); } for (let y = 192; y < 250; y += 7) seg(190 - (y - 190) * 0.05, y, 210 + (y - 190) * 0.05, y, GOLD, 0.7, 1);
      for (const e of [-1, 0, 1]) { const M = []; for (let q = 0; q < 30; q++) M.push([200 + e * 5 + Math.sin(q * 0.4 + now * 1.3 + e) * (2 + q * 0.25), 160 - q * 5]); path(part(M, k)); ink(GOLD, 0.75, 1.3); } glow(200, 172, 80, 60, GOLD, 0.5 * k); low(200, 184, 1, 22); king(200, 170, 8.6, now, 0.3 + 0.7 * k);
    },

    mother({ s, now }) {
      const F = 214, k = ramp(s, 2.4, 5), go = ramp(s, 0.2, 2.4); room(now, { wood: false, warm: 0.25 + 0.2 * k }); loom(86, F + 8, 1.4); lamp(352, F + 4, now, 1, 48); mat(158, 244, 32); one(158, 226, 10.5, MOM);
      // 母亲坐在织机旁边；君王端来一盆水，挨着她坐下
      const x = lerp(330, 262, go); care(x - 6, 234, 160, 224, k, now, 40, 4, 1, 1.7); { const X = lerp(306, 212, go), Y = 252; ell(X, Y - 9, 17, 5); fill('#2c5c96'); ink(GOLD, 1, 1.3); g.beginPath(); g.moveTo(X - 17, Y - 9); g.quadraticCurveTo(X - 13, Y + 3, X, Y + 3); g.quadraticCurveTo(X + 13, Y + 3, X + 17, Y - 9); g.quadraticCurveTo(X, Y - 1, X - 17, Y - 9); fill('#3d5148'); ink(GOLD, 1, 1.3); steam(X, Y - 14, now, 0.6, 20); } low(x, 254, k, 22); king(x, 238, 9, now, 0.3 + 0.7 * k);
    },

    earth({ s, now }) {
      const F = 158, k = ramp(s, 0.8, 4.4), grow = ramp(s, 3.2, 7); sky(1); hills(F, L, R, 1); g.fillStyle = SOIL; g.fillRect(L, F, R - L, 500); glow(200, 250, 560, 80, GOLD, 0.15 + 0.4 * k); seg(L, F, R, F, WOODLINE, 0.95, 1.8); for (let n = 0; n < 170; n++) { ell(L + RND[n] * (R - L), F + 8 + RND[n + 200] * 110, 1.4 + RND[n + 400] * 2, 1.1 + RND[n + 400]); ink(WOODLINE, 0.32, 0.8); }
      // 地下剖开来看：泉水、种子、根；他在方土台上祭地，土里的光一处处亮起来，往上长
      for (const [y, a] of [[262, 1], [270, 0.7]]) { const M = []; for (let x = L; x <= R; x += 10) M.push([x, y + Math.sin(x * 0.03 + now * 0.7) * 3]); path(M); ink('120,176,230', a, 2.4); }
      for (let n = -9; n <= 11; n++) { if (n === 1) continue; const x = 200 + (n - 1) * 56 + 28 * Math.sign(n - 1), q = cl(k * 1.4 - Math.abs(n - 1) * 0.05), z = grow, y = 214 + (Math.abs(n) % 3) * 9; flow(bez(x, 260, x + 6, 240, x, y + 4, 14), q, now, 0.9, 1.5); glow(x, y, 26, 20, GOLD, 0.6 * q); ell(x, y, 5.6, 4.2, 0.4); fill(q > 0.3 ? '#d9a94a' : '#5b4a4a'); ink(GOLD, 0.4 + 0.6 * q, 1.2); if (z > 0.02) { for (const e of [-1, 0, 1]) { path(part(bez(x, y + 3, x + e * 8, y + 16, x + e * 15, y + 26, 12), z)); ink(GOLD, 0.8 * z, 1.2); } path(part(bez(x, y - 3, x + 3, (y + F) / 2, x, F, 14), cl(z * 1.8))); ink(GREEN, 0.95, 1.7); if (n % 2) tree(x, F, 1.25 * cl(z * 1.6 - 0.6), now); else millet([[x - 5, F, 1], [x + 4, F, 1.1]], now, { h: 40 * cl(z * 1.6 - 0.6), c: GREEN, ear: z }); } }
      for (let n = 2; n >= 0; n--) { const y = 118 + n * 14, w = 34 + n * 15; rect(200 - w, y, w * 2, 14, '#4a3b3c', WOODLINE, 0.95, 1.3); for (let q = -w + 7; q < w; q += 11) seg(200 + q, y + 2, 200 + q, y + 12, WOODLINE, 0.3, 0.6); } seg(200, 160, 200, 258, GOLD, 0.7 * k, 1.8); for (let n = 0; n < 4; n++) light(200, 254 - 92 * ((now * 0.2 + n / 4) % 1), 2, GOLD, k); glow(200, 106, 80, 50, GOLD, 0.5 * k); low(200, 118, 1, 20); king(200, 105, 8.4, now, 0.3 + 0.7 * k);
    },

    order({ s, now }) {
      const F = 206, k = ramp(s, 0.8, 4), g1 = ramp(s, 4, 6.4); sky(1); hills(F - 8, L, R, 1); ground(F); hall(200, F, 1.35); glow(200, 236, 260, 50, GOLD, 0.5 * g1);
      // 一家人本来乱坐着；后来照年纪坐成一排，最老的在左边，最小的在右边
      const N = 8, T = [5, 2, 7, 0, 4, 6, 1, 3], pos = (n) => 34 + n * 47.5 - n * n * 0.1; rect(4, 246, 392, 13, '#2a3350', GOLD, 0.35 + 0.6 * k, 1.3); for (let x = 12; x < 392; x += 9) seg(x, 247, x - 5, 258, PALE, 0.3, 0.7);
      for (let n = 0; n < N; n++) { const o = T.indexOf(n), y0 = 232 + (RND[n + 5] - 0.5) * 34, x = lerp(pos(o) + (RND[n] - 0.5) * 20, pos(n), k), r = 12 - n * 1.05, y = lerp(y0, 241 - r * 0.6, k) - Math.sin(Math.PI * k) * (n % 2 ? 13 : -9); if (n < 2) one(x, y, r); else if (n === 3) king(x, y, r, now); else who(x, y, r * 0.9, now, { c: n < 5 ? BRO : LAMP }); if (n) flow(bez(pos(n) - 3, 232, pos(n) - 24, 206 + n * 1.5, pos(n - 1) + 4, 228, 16), cl(g1 * 1.8 - n * 0.1), now, 0.95, 1.6); }
      for (const x of [-50, -150, -260, -370, 450, 550, 660, 770]) hut(x, F + 4, 1.15, 0.8);
    },

    ranks({ s, now }) {
      const on = (n) => ramp(s, 0.4 + n * 0.95, 1.9 + n * 0.95); sky(1); hills(120, L, R, 1);
      // 天子、诸侯、大夫、士、百姓：一层一层，从上到下都安稳地亮着
      const T = [[96, 46, 1, KING, 7.6], [134, 100, 2, LORD, 6.4], [172, 152, 4, MIN, 5.6], [210, 204, 6, SHI, 5], [248, 640, 24, LAMP, 4.6]]; T.forEach(([y, w], n) => { const q = on(n); rect(200 - w, y, w * 2, n === 4 ? 90 : 39, ['#2a2850', '#203252', '#243650', '#22325f', '#1a2342'][n], q > 0.5 ? GOLD : PALE, 0.55 + 0.4 * q, 1.3); for (let z = -w + 10; z < w; z += 14) seg(200 + z, y + 3, 200 + z, y + 36, PALE, 0.1, 0.6); });
      T.forEach(([y, w, m, c, r], n) => { const q = on(n); for (let i = 0; i < m; i++) { const x = 200 + (i - (m - 1) / 2) * (n === 4 ? 50 : (w * 2) / m), Y = y - r - 2; if (n) { const pw = T[n - 1][1] * 0.84, px = n === 1 ? 200 : 200 + cl((x - 200) / (n === 4 ? 200 : w), -1, 1) * pw; flow(bez(px, T[n - 1][0] + 3, px, y - 22, x, Y - 5, 14), q, now, 0.8, 1.3); } glow(x, Y, r * 5.4, r * 4, c, 0.4 * q); if (n === 0) king(x, Y, r, now, q); else { light(x, Y, r, c, 0.4 + 0.6 * q); ring(x, Y, r * 1.9, GOLD, 0.8 * q, 1.1); } } if (n === 4) for (let x = -376; x < R; x += 50) hut(x + 1, 284, 0.8, q); });
    },

    spirits({ s, now }) {
      const F = 202, k = ramp(s, 0.6, 4.6), rain = ramp(s, 3.8, 6.6); sky(1); hills(F - 8, L, R, 1); g.fillStyle = SOIL; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, WOODLINE, 0.95, 1.6);
      // 星点一粒粒飘下来，土里谷子的根亮起来；不画神明的样子，也不画光柱
      signs(1, now); for (let n = 0; n < 90; n++) { const t = (now * 0.05 + RND[n + 40]) % 1, x = L + RND[n + 150] * (R - L); light(x + Math.sin(t * 9 + n) * 5, lerp(34, F - 6, t), 0.9 + RND[n] * 0.8, LAMP, k * Math.sin(Math.PI * t)); } for (let x = L + 8; x < R; x += 17) if (Math.abs(x - 200) > 70) { const q = cl(k * 1.4 - RND[(x + 500) % 300] * 0.4), d = 26 + RND[(x + 460) % 300] * 26; glow(x, F + 10, 30, 34, GOLD, 0.32 * q); for (const e of [-0.5, 0.1, 0.6]) { path(bez(x, F, x + e * 6, F + d * 0.5, x + e * 22, F + d * (1 - Math.abs(e) * 0.5), 8)); ink(GOLD, 0.75 * q, 1); } }
      const A = []; for (let x = L + 8; x < R; x += 17) if (Math.abs(x - 200) > 70) A.push([x, F + 1, 0.9 + RND[(x + 500) % 300] * 0.3]); millet(A, now, { h: lerp(14, 36, rain), c: GREEN, ear: rain }); for (let n = 0; n < 60; n++) { const t = (now * 0.13 + RND[n]) % 1; light(L + RND[n + 100] * (R - L), lerp(20, F, t), 1.6, GOLD, rain * Math.sin(Math.PI * t)); }
      glow(200, 168, 130 * k + 10, 110 * k + 10, GOLD, 0.6 * k); dais(200, 180, 34, 2, 11, 14); low(200, 180, 1, 20); king(200, 167, 8.6, now, k);
    },

    uncles({ s, now }) {
      const F = 214, go = ramp(s, 0.8, 3.8), k = ramp(s, 3.6, 6.4); room(now, { wood: false, win: false, warm: 0.3 }); dais(200, 158, 48, 5, 11, 13); mat(200, 154, 34);
      // 他从最高的座位走下来，请两位叔伯坐上去，自己在下面行礼
      const P = bez(200, 140, 320, 176, 200, 252, 30), [x, y] = P[Math.round(go * 30)]; steps(P.slice(0, Math.max(2, Math.round(go * 30))), 1, 0.95, KING, 0.75);
      [[74, 238, 184], [46, 246, 216]].forEach(([x0, y0, x1], n) => { const q = ramp(s, 1.4 + n * 0.3, 4 + n * 0.3), [X, Y] = bez(x0, y0, 90, 150, x1, 141, 40)[Math.round(q * 40)]; one(X, Y, 9 - n * 0.6); }); glow(200, 146, 90, 28, GOLD, 0.95 * k); for (const e of [-1, 1]) flow(bez(200 + e * 6, 250, 200 + e * 116, 210, 200 + e * 24, 144, 26), k, now, 0.95, 1.7); low(200, 266, k, 26); king(x, y - 2, 9, now, 0.2 + 0.8 * k);
    },

    first({ s, now }) {
      const F = 196, a = ramp(s, 0.2, 6.4), k = ramp(s, 3, 6); sky(1); hills(F - 8, L, R, 1); plain(F - 6); hall(322, F, 1.05); for (const [x, q] of [[60, 1.5], [150, 1.2], ...TREES.filter(([x]) => x !== 452)]) tree(x, F, q, now);
      // 走去宗庙的路上：三位兄长走在前面，天子跟在后面
      path([[L, 224], [252, 224], [296, F + 2], [348, F + 2], [316, 262], [L, 262]]); g.closePath(); fill('#2a3862'); ink(PALE, 0.8, 1.2); const M = (u) => { if (u < 0.72) return [lerp(-60, 256, u / 0.72), 243]; const v = cl((u - 0.72) / 0.28), w = 1 - v; return [w * w * 256 + 2 * w * v * 306 + v * v * 320, w * w * 243 + 2 * w * v * 240 + v * v * (F + 4)]; };
      const base = lerp(0.2, 0.36, a), T = []; for (let n = 0; n <= 20; n++) T.push([lerp(-420, M(base)[0] - 14, n / 20), 247]); steps(T, 1, 1); [0.58, 0.41, 0.24].forEach((d, n) => { const [x, y] = M(base + d), r = 7.2 + n * 0.6; dome(x, y - 6, cl(k * 1.8 - (2 - n) * 0.25), r * 2.2); glow(x, y - 6, 40, 34, BRO, 0.35); light(x, y - 6, r * 1.15, BRO, 1); }); const [x, y] = M(base); low(x, y + 9, k, 22); king(x, y - 6, 9, now, 0.2 + 0.8 * k);
    },

    temple({ s, now, p, B }) {
      const F = 214, come = B.p.come ? ramp(s, 1, 5.4) : 0, bow = B.p.come ? 1 : ramp(s, 0.2, 2.2), mem = B.p.mem ? ramp(s, 2, 4.6) * p.mem : 0; room(now, { win: false, warm: 0.25 + 0.35 * come }); for (const x of [52, 348]) lamp(x, F + 4, now, 1, 62);
      // 宗庙里：一排祖先的木牌，前面摆着祭器，他在下面行礼
      rect(112, 172, 176, 6, WOOD, WOODLINE, 0.95, 1.2); for (const x of [120, 280]) seg(x, 178, x, 214, WOODLINE, 0.95, 2.6); [136, 168, 200, 232, 264].forEach((x, n) => tablet(x, 172, [11, 12, 14, 12, 11][n], [21, 25, 30, 25, 21][n], 0.25 + 0.75 * Math.max(mem, come))); table(200, 226, 150, 18); gui(152, 208, 0.82); fu(200, 208, 0.82); gui(248, 208, 0.82);
      // 不忘记亲人：他心里浮起小时候的家，父母带着小小的他
      if (mem > 0.01) dim(mem, () => { ell(200, 112, 112, 34); fill('#141a36'); ink(GOLD, 0.95, 1.6); glow(200, 114, 84, 34, ORA, 0.6); hut(132, 133, 0.86, 1); one(196, 114, 8.4); one(268, 115, 7.8, MOM); king(232, 124, 5.4, now, 1); care(196, 112, 232, 122, 1, now, 12, 2, 0.95, 1.3); care(268, 113, 232, 122, 1, now, 12, 2, 0.95, 1.3); for (const [x, y, r] of [[226, 238, 2.4], [304, 196, 3], [304, 172, 3.8], [300, 150, 4.6]]) { ell(x, y, r, r); ink(GOLD, 0.95, 1.3); } });
      // 祖先来了：热气往上，化成一点点橙色的光，停在木牌上面
      if (come > 0.01) { glow(200, 122, 190 * come, 70, ORA, 0.55 * come); [136, 168, 200, 232, 264].forEach((x, n) => { const q = cl(come * 1.6 - Math.abs(n - 2) * 0.2), X = 200 + (x - 200) * 1.25 + [6, -9, 12, 4, -8][n], y = lerp(152, [122, 104, 114, 98, 118][n], q) + Math.sin(now * 1.2 + n) * 1.5; if (q > 0.02) { path(part(bez(200 + (x - 200) * 0.75, 184, x, 150, X, y + 8, 16), q)); ink(ORA, 0.9 * q * (1 - q), 1.4); } light(X, y, (n === 2 ? 8.6 : 7) * (0.4 + 0.6 * q), ORA, q); }); }
      low(200, 266, bow, 26); glow(200, 254, 60, 34, GOLD, 0.6 * bow); king(200, lerp(244, 252, bow), 9, now, 0.3 + 0.7 * bow);
    },

    careful({ s, now }) {
      const k = cl((s - 0.3) / 6.8), H = 150; sky(1); hills(H, L, R, 1); plain(H);
      // 一条弯弯的窄路，两边都是红坑。他一步一步走，没有踩进去；天上的祖先就一直亮着
      const M = (u) => [lerp(L, R, u), 224 + Math.sin(u * 27) * 21], A = []; for (let n = 0; n <= 150; n++) A.push(M(n / 150)); path(A); ink('88,108,164', 1, 23); path(A); ink('42,56,98', 1, 20); for (let n = 0; n < 9; n++) { const u = ((n + 0.5) * Math.PI) / 27, [x] = M(u); wrong(x, n % 2 ? 246 : 200, 25, now + n, 1); }
      const u = lerp(0.386, 0.58, k), P = []; for (let n = 0; n <= 60; n++) P.push(M(lerp(0.3, u, n / 60))); steps(P, 1, 0.95); const [x, y] = M(u); [5, 4, 3].forEach((m, row) => { for (let n = 0; n < m; n++) { const X = 200 + (n - (m - 1) / 2) * 44, Y = 24 + row * 32; if (row < 2) for (const e of [-1, 1]) { const b = n + (e - 1) / 2; if (b >= 0 && b < m - 1) seg(X, Y, 200 + (b - (m - 2) / 2) * 44, Y + 32, ORA, 0.6, 1.1); } light(X, Y, 5 + row, ORA, 0.9); } });
      for (let n = -1; n <= 1; n++) flow(bez(200 + n * 44, 94, 200 + n * 44, 140, x, y - 12, 20), 1, now, 0.5, 1, ORA); glow(200, 60, 130, 70, GOLD, 0.25 + 0.3 * k); glow(x, y - 5, 46, 36, GOLD, 0.7); king(x, y - 6, 8.6, now, 0.4 + 0.6 * k);
    },

    reach({ s, now }) {
      const F = 214, a = ramp(s, 0.2, 2.4), up = ramp(s, 2.2, 5), wide = ramp(s, 4.6, 7.2); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, q] of TREES) tree(x, F + 3, q, now); hut(48, F + 4, 1.2, 1); hut(352, F + 4, 1.2, 1);
      // 左边孝顺父母，右边敬重兄长；两份金光合到他身上，直直升到天上，星星都连起来
      mat(110, 250, 26); elders(110, 235, 7.4, 1, 3); mat(290, 250, 22); light(290, 234, 8.6, BRO, 1); dome(290, 234, a, 20); care(200, 234, 112, 233, a, now, 28, 4, 1, 1.6); care(200, 234, 290, 226, a, now, 20, 2, 0.9, 1.5);
      const Y = lerp(230, 26, up); if (up > 0.02) for (const [w, al] of [[30, 0.1], [18, 0.16], [8, 0.35], [2.6, 0.95]]) seg(200, 230, 200, Y, GOLD, al, w); for (let n = 0; n < 6; n++) light(200, lerp(224, Y, (now * 0.2 + n / 6) % 1), 2, GOLD, up); glow(200, 24, 250 * wide + 6, 80, GOLD, 0.5 * wide); for (let n = 0; n < 4; n++) { ell(200, 26, (40 + n * 46) * wide, (13 + n * 14) * wide); ink(n % 2 ? LAMP : GOLD, 0.9 * wide - n * 0.14, 1.5); } signs(wide, now); glow(200, 236, 70, 40, GOLD, 0.6 * a); low(200, 250, a, 24); king(200, 236, 9.4, now, a);
    },

    shine({ s, now }) {
      const X = 200, Y = 184, k = ramp(s, 0.4, 6.8), W = 700 * k, H = 104; sky(1); g.fillStyle = '#12294a'; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.8, 1); for (let n = 0; n < 90; n++) { const y = H + 5 + RND[n] * 190, x = L + RND[n + 100] * (R - L) + Math.sin(now * 0.6 + n) * 4; seg(x, y, x + 10 + (y - H) * 0.12, y, '120,176,230', 0.45, 1); }
      // 中间一块陆地，四面是海，海外还有岛；光从中间一圈圈铺出去，越过海，每一处都亮
      const lit = (x, y) => cl((W - Math.hypot(x - X, (y - Y) * 2.6)) / 50); glow(X, Y, 60 + W * 1.1, 30 + W * 0.42, GOLD, 0.5 - 0.15 * k);
      const isle = (x, y, w, h) => { const P = []; for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU, j = 1 + 0.09 * Math.sin(t * 3 + x) + 0.05 * Math.sin(t * 7 + y); P.push([x + Math.cos(t) * w * j, y + Math.sin(t) * h * j]); } path(P.map(([a, b]) => [a, b + 5])); g.closePath(); fill('#2c2434'); path(P); g.closePath(); fill(LAND); ink(lit(x, y) > 0.5 ? GOLD : PALE, 0.55 + 0.4 * lit(x, y), 1.4); };
      for (const [x, y, w, h] of [[46, 122, 34, 7], [200, 116, 30, 5], [352, 122, 36, 7], [-90, 134, 44, 9], [490, 134, 44, 9], [-260, 126, 46, 8], [640, 126, 50, 8], [-360, 180, 48, 13], [770, 184, 50, 13], [-60, 262, 62, 15], [470, 258, 62, 15], [-230, 250, 60, 15], [640, 248, 60, 15]]) { isle(x, y, w, h); const z = 0.3 + (y - 110) * 0.0035; for (const e of w > 40 ? [-1, 1] : [0]) { hut(x + e * w * 0.42, y + 2, z, lit(x, y)); light(x + e * w * 0.42 + 26 * z, y + 4, 5 * z + 0.6, LAMP, 0.3 + 0.7 * lit(x, y)); } }
      isle(X, 192, 156, 48); hall(X, 178, 0.5); for (const [x, y] of [[84, 186], [122, 172], [280, 172], [318, 186], [104, 210], [150, 220], [250, 220], [298, 210]]) { hut(x, y, 0.6, lit(x, y)); light(x + 19, y + 3, 3.4, LAMP, 0.35 + 0.65 * lit(x, y)); }
      g.save(); g.beginPath(); g.rect(L, H + 1, R - L, 400); g.clip(); for (let n = 0; n < 8; n++) { const t = (now * 0.07 + n / 8) % 1, q = t * W; if (q > 14) { ell(X, Y + 8, q, q / 2.6); ink(GOLD, 0.8 * (1 - t) * Math.min(1, t * 7), 1.6); } } g.restore(); king(X, 200, 9, now, 1);
    },

    four({ s, now }) {
      const X = 200, Y = 204, k = ramp(s, 0.6, 6.6), H = 126; sky(1); hills(H, L, R, 1); plain(H);
      // 东西南北四条大路，人从四面走来，到了中间都低下来
      path([[190, H], [210, H], [240, 300], [160, 300]]); g.closePath(); fill('#2a3862'); ink(PALE, 0.7, 1.1); rect(L, Y - 14, R - L, 28, '#2a3862', PALE, 0.7, 1.1); path([[187, Y - 13], [213, Y - 13], [218, Y + 13], [182, Y + 13]]); g.closePath(); fill('#2a3862');
      for (const [x, y, z] of [[36, 178, 1.1], [92, 160, 0.8], [308, 160, 0.8], [364, 178, 1.1], [66, 290, 1.1], [336, 290, 1.1], [-40, 170, 1], [440, 170, 1], [-110, 288, 1.1], [-240, 176, 1.1], [-340, 288, 1.1], [520, 288, 1.1], [640, 176, 1.1], [750, 288, 1.1]]) tree(x, y, z, now); for (const x of [-170, -300, 560, 700]) hut(x, 178, 0.9, 1);
      const put = []; for (const e of [-1, 1]) for (let n = 0; n < 24; n++) { const q = 44 + n * 25; put.push([lerp(X + e * (q + 330), X + e * q, k), Y + (n % 2 ? 6 : -5), 5]); if (n < 5) { const z = e < 0 ? 0.8 - n * 0.07 : 1 + n * 0.08; put.push([X + (n % 2 ? 5 : -5) * z, lerp(e < 0 ? H + 2 : 330 + n * 8, e < 0 ? Y - 28 - n * 10.5 : Y + 30 + n * 15, k), 5 * z]); } }
      glow(X, Y, 120 * k + 40, 70 * k + 20, GOLD, 0.6 * k); for (const [x, y, r] of put.sort((a, b) => a[1] - b[1])) { light(x, y - 2, r, LAMP, 0.95 * cl((y - H) / 6)); if (k > 0.75) { const q = (k - 0.75) * 4; ell(x, y + r, r * 2.3, r * 0.6); ink(GOLD, q, 1.2); ell(x, y - 2, r * 0.6, r * 0.6); fill(`rgba(255,190,60,${q})`); } }
      for (let n = 0; n < 4; n++) ring(X, Y - 4, 18 + n * 6 + Math.sin(now + n), GOLD, (0.95 - n * 0.22) * k, 1.5); king(X, Y - 4, 9, now, 1);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
