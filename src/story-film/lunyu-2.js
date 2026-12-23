// 《论语》第二篇的画面：二十四段话，一段一个意思。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 lunyu-kit.js：孔子、君子 = 金；学生和一般人 = 蓝白，子贡 = 青；父母、祖先 = 橙；君主 = 紫；讨好、装出来的 = 粉；过错、危险 = 红。
// 心里有了（羞耻心、明白、恭敬）= 光点中间一点金；没有 = 中间是空的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, mod, props } from './lunyu-kit.js';

export const BEATS = [
  { at: '好像北极星', set: 'north', dur: 7, p: {} },
  { at: '心思没有邪念', set: 'odes', dur: 7, p: {} },
  { at: '用政令来带领百姓', set: 'lead', dur: 6, p: { law: 1 } },
  { at: '用品德来带领他们', set: 'lead', dur: 6.5, p: { good: 1 } },
  { at: '立志求学', set: 'life', dur: 5.5, p: { x: 1 } },
  { at: '遇事不再迷惑', set: 'life', dur: 5.5, p: { x: 3 } },
  { at: '听得进、听得明白', set: 'life', dur: 5.5, p: { x: 5 } },
  { at: '孔子跟他说起这件事', set: 'drive', dur: 6, p: {} },
  { at: '按礼侍奉他们', set: 'rites', dur: 7.5, p: {} },
  { at: '生病时才需要担心', set: 'sick', dur: 8, p: {} },
  { at: '连狗和马', set: 'feed', dur: 8, p: {} },
  { at: '难的是和颜悦色', set: 'colour', dur: 7.5, p: {} },
  { at: '好像很笨', set: 'hui', dur: 8, p: {} },
  { at: '再细看他做什么才心安', set: 'see', dur: 7.5, p: {} },
  { at: '懂得新的东西', set: 'warm', dur: 7.5, p: {} },
  { at: '不像器具那样', set: 'vessel', dur: 7.5, p: {} },
  { at: '自己先做到', set: 'first', dur: 7.5, p: {} },
  { at: '不拉帮结派', set: 'clique', dur: 7, p: {} },
  { at: '只学习，不思考', set: 'lost', dur: 7, p: {} },
  { at: '只思考，不学习', set: 'danger', dur: 7, p: {} },
  { at: '偏离正道', set: 'burrow', dur: 7.5, p: {} },
  { at: '不知道就说不知道', set: 'know', dur: 7.5, p: {} },
  { at: '官职俸禄自然就在里面', set: 'sift', dur: 8, p: {} },
  { at: '提拔正直的人', set: 'beam', dur: 8, p: {} },
  { at: '态度庄重', set: 'mirror', dur: 8, p: {} },
  { at: '让这种风气影响到政治', set: 'spread', dur: 7.5, p: {} },
  { at: '大车没有輗', set: 'cart', dur: 7.5, p: {} },
  { at: '一百代以后', set: 'ages', dur: 8, p: {} },
  { at: '不是自己该祭的鬼神', set: 'alien', dur: 7, p: {} },
  { at: '看到该做的事却不去做', set: 'brave', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { lead: { law: 0, good: 0 }, life: { x: -0.6 } });

const COLD = '132,146,176', CORE = 'rgba(240,176,58,1)';
/** 天上的星：[离北极星多远, 角度, 大小, 尾巴长短] */
const POLAR = RND.slice(0, 150).map(([a, b, c, d], n) => [24 + (n < 70 ? a * 190 : 150 + a * 520), b * TAU, 0.7 + c * 1.1, 0.7 + d * 0.5]);
/** 路上的百姓 */
const FOLK = Array.from({ length: 62 }, (_, n) => [L + n * 20 + RND[n][0] * 11, RND[n + 70][1], RND[n + 70][2]]);
/** 一堆竹简：越往上越窄 */
const PILE = Array.from({ length: 110 }, (_, n) => { const r = Math.floor(n / 11), w = 104 - r * 9; return [200 + (RND[n + 20][0] * 2 - 1) * w, 224 - r * 7.5 - RND[n + 20][1] * 5, (RND[n + 20][2] - 0.5) * 2.4 + 1.57]; });
/** 地上立着的一片片：[x, y] 由远到近 */
const FIELD = Array.from({ length: 7 }, (_, r) => Array.from({ length: 64 }, (_, n) => { const z = 0.62 + r * 0.115; return [200 + (n - 31.5) * 25 * z + (r % 2) * 11 * z + (RND[(n * 7 + r * 31) % 400][0] - 0.5) * 7, 112 + r * 17 + r * r * 1.1, z]; })).flat().filter(([x]) => x > L && x < R);

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, moon, path, ring, seg, sky, bale, spokes, dawn } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp, cart } = props(K);
  let drift = 0, was = 0;
  /** 心里那一点金 */
  const heart = (x, y, r, k) => { if (k <= 0.01) return; ell(x, y, r * 0.6 * k, r * 0.6 * k); fill(CORE); };
  const person = (x, y, r, k = 0, a = 1) => { light(x, y, r, LAMP, a); if (a > 0.5) heart(x, y, r, k); };
  const stage = (now, F, trees = [[-60, 1.6], [-190, 1.9], [-330, 1.5], [460, 1.6], [590, 1.9], [730, 1.5]], clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const flow = (P, now, k, c, n = 4, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  /** 粮食堆，底边中点在 (x, y) */
  const grain = (x, y, w, k) => { if (k <= 0.02) return; const h = w * 0.62 * k; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * 0.3 * k, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w * 0.3 * k, y - h * 0.9, x + w * k, y); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.5); for (let n = 0; n < 70; n++) { const [a, b] = RND[n + 200], v = b * b, q = (a * 2 - 1) * w * k * (1 - v) * 0.8; ell(x + q, y - 2 - v * h * 0.86, 1.9, 1.1, a * 3); fill('#ffe2a0'); } };
  /** 一条狗，头朝右，脚在 y=0 */
  const dog = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const q of [-13, -9, 8, 12]) seg(q, -12, q + (q < 0 ? -1 : 0), 0, PALE, 0.95, 2.6); g.beginPath(); g.moveTo(-15, -20); g.quadraticCurveTo(0, -24, 12, -21); g.quadraticCurveTo(16, -24, 18, -26); g.lineTo(20, -33); g.lineTo(24, -27); g.quadraticCurveTo(30, -25, 34, -20); g.quadraticCurveTo(32, -16, 25, -17); g.quadraticCurveTo(18, -12, 12, -10); g.quadraticCurveTo(-2, -8, -15, -11); g.quadraticCurveTo(-19, -16, -15, -20); g.closePath(); fill('#2b3960'); ink(LAMP, 1, 1.4); g.beginPath(); g.moveTo(-16, -19); g.quadraticCurveTo(-25, -24, -23 + Math.sin(now * 5) * 3, -33); ink(LAMP, 1, 2); ell(25, -23, 1, 1); fill(CORE); });

  return {
    north({ s, now }) {
      const X = 200, Y = 74, F = 226, k = ramp(s, 0.3, 6), turn = now * 0.07; sky(0); glow(X, Y, 190, 190, PALE, 0.2);
      // 朝北看：群星逆时针绕着它转，它自己不动
      for (const [r, t, w, q] of POLAR) { const a = t - turn; g.beginPath(); g.arc(X, Y, r, a, a + 0.05 + q * 0.85 * k); ink(r % 3 < 1 ? GOLD : PALE, 0.8, 1.1); ell(X + Math.cos(a) * r, Y + Math.sin(a) * r, w * 1.3, w * 1.3); fill(`rgba(${LAMP},0.95)`); }
      hills(F - 4, L, R, 1); ground(F); for (const [x, z] of [[-70, 1.5], [-200, 1.8], [-340, 1.5], [470, 1.5], [600, 1.8], [740, 1.5]]) tree(x, F + 3, z, now);
      // 地上也一样：好君主在中间，臣子和百姓围着他
      const folk = (front) => { for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU - turn * 0.8; if ((Math.sin(t) > 0) === front) person(X + Math.cos(t) * 158, F + 14 + Math.sin(t) * 24, 4.6 + Math.sin(t), k); } };
      ell(X, F + 14, 158, 24); ink(GOLD, 0.5 * k, 1.1); folk(false); hall(X, F + 14, 0.86); glow(X, F - 14, 60, 46, KING, 0.6); light(X, F - 14, 7.5, KING, 1); heart(X, F - 14, 7.5, 1); ring(X, F - 14, 14, GOLD, k, 1.2); folk(true);
      seg(X, Y + 16, X, F - 66, GOLD, 0.45 * k, 1); light(X, Y, 8, GOLD, 1); for (let n = 0; n < 4; n++) { const t = (n * TAU) / 4; seg(X + Math.cos(t) * 11, Y + Math.sin(t) * 11, X + Math.cos(t) * 25, Y + Math.sin(t) * 25, GOLD, 1, 1.5); }
    },

    odes({ s, now }) {
      const F = 246, k = ramp(s, 0.2, 3), up = ramp(s, 1.8, 5), str = ramp(s, 3.2, 6.4), X = 200, Y = 92; stage(now, F, [[-50, 1.4], [-160, 1.9], [-300, 1.5], [450, 1.5], [560, 1.9], [700, 1.5]]);
      glow(X, Y, 90 * str, 130 * str, GOLD, 0.45 * str);
      // 三百片竹简，一片一首；心思一根根升上来，弯的都直了，合成一条直线
      for (let n = 0; n < 50; n++) { const x = X + (n - 24.5) * 6.4, wob = (1 - str) * 13, P = Array.from({ length: 26 }, (_, m) => { const u = m / 25; return [lerp(x, X, ease(u)) + Math.sin(u * 11 + n * 1.7 + now * 0.8) * wob * Math.sin(Math.PI * u), lerp(150, Y, u)]; }), q = cl(up * 1.5 - (Math.abs(n - 24.5) / 25) * 0.5); if (q > 0.03) { path(part(P, q)); ink(n % 3 ? GOLD : LAMP, 0.55, 0.9); } }
      for (let r = 0; r < 6; r++) for (let n = 0; n < 50; n++) slip(X + (n - 24.5) * 6.4, 160 + r * 16.4, 4.8, 14, cl(k * 8 - r - (n % 7) * 0.2) * 0.85); for (let r = 0; r < 6; r++) seg(X - 160, 160 + r * 16.4, X + 160, 160 + r * 16.4, PALE, 0.45, 0.6);
      const top = lerp(Y, -110, str); if (str > 0.02) { seg(X, Y, X, top, GOLD, 1, 5); seg(X, Y, X, top, '255,240,204', 1, 2); } light(X, Y, 4 + 4 * str, GOLD, up);
    },

    lead({ now, p }) {
      drift += cl(now - was, 0, 0.1) * p.good; was = now; const H = 122, A = 164, B = 238, KX = 316; sky(0.95); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1);
      for (const [x, z] of [[70, 1], [150, 1.1], [-20, 0.9], [-130, 1.1], [-260, 1], [-370, 1.1], [470, 1], [580, 1.1], [700, 1]]) hut(x, H + 16, z, 0.35 + 0.6 * p.good);
      path([[L, A], [R, A], [R, B], [L, B]]); g.closePath(); fill('#212c4c'); if (p.good > 0.01) { glow(200, 201, 420, 60, GOLD, 0.35 * p.good); for (const y of [A, B]) seg(L, y, R, y, GOLD, 0.7 * p.good, 1.4); }
      hall(KX, A - 18, 0.74); light(KX, A - 42, 7, KING, 1); heart(KX, A - 42, 7, p.good); ring(KX, A - 42, 13, GOLD, p.good, 1.3); if (p.law > 0.01) rays(KX, A - 42, 11, 18, 12, RED, p.law, now * 0.2); if (p.good > 0.01) for (let n = 0; n < 3; n++) { const t = mod(now * 0.25 + n / 3, 1); ell(KX, A - 40, t * 260, t * 90); ink(GOLD, 0.6 * (1 - t) * p.good, 1.2); }
      const bar = (y) => { if (p.law < 0.02) return; for (const q of [-26, -12]) seg(L, y + q * p.law, R, y + q * p.law, RED, 0.85 * p.law, 1.5); for (let x = L; x < R; x += 17) { seg(x, y + 2, x, y - 32 * p.law, RED, 0.95 * p.law, 2); path([[x - 3, y - 32 * p.law], [x, y - 40 * p.law], [x + 3, y - 32 * p.law]]); ink(RED, p.law, 1.4); } };
      bar(A + 8);
      // 栅栏里的人贴着边找空子，心里是空的；栅栏没了，心里有了一点金，自己顺着路走
      FOLK.forEach(([x0, b, c], n) => { const x = L + mod(x0 - L + drift * 11, R - L), y1 = lerp(A + 20, B - 14, n % 3 === 0 ? 0.05 + b * 0.1 : n % 3 === 1 ? 0.9 : b) + Math.sin(now * 3 + n * 2) * 3, y2 = n % 2 ? 190 : 214, y = lerp(y1, y2, p.good), xx = x + Math.sin(now * 2.4 + n) * 4 * p.law; light(xx, y, 6, LAMP, 1); ell(xx, y, 3.4 * p.law, 3.4 * p.law); fill('#0a1022'); heart(xx, y, 6.4, p.good); if (p.good > 0.05) ring(xx, y, 10, GOLD, 0.7 * p.good, 1); });
      bar(B + 8);
    },

    life({ now, p }) {
      const F = 228, cam = p.x * 150 - 75, on = (n) => cl((p.x - n + 0.5) / 0.5); stage(now, F, []); g.save(); g.translate(200 - cam, 0);
      for (const x of [-190, -320, -450, 900, 1020, 1140]) tree(x, F + 3, 1.6, now); for (let n = 0; n < 6; n++) tree(n * 150 + 75, F + 2, 0.5, now, 0.7);
      seg(-60, F + 16, p.x * 150, F + 16, GOLD, 0.9, 2.2); for (let x = p.x * 150 + 14; x < 5 * 150; x += 12) seg(x, F + 16, x + 5, F + 16, PALE, 0.5, 1.2);
      const Y = 128, a = (n) => 0.16 + 0.84 * on(n);
      for (let n = 0; n < 6; n++) { const X = n * 150, k = on(n); dim(a(n) * lerp(1, 0.2, cl((Math.abs(X - cam) - 95) / 45)), () => {
        ell(X, Y, 56, 60); fill('#131c37'); ink(k > 0.5 ? GOLD : PALE, 0.9, 1.4); glow(X, Y, 56, 60, GOLD, 0.35 * k); g.save(); ell(X, Y, 55, 59); g.clip();
        if (n === 0) { desk(X, Y + 22, 36, 20); slips(X - 30, Y + 22, 54, 22, k); path(bez(X - 6, Y - 6, X - 6, Y - 30, X + 18, Y - 40)); ink(GOLD, k, 1.6); light(X + 18, Y - 40, 3.4, GOLD, k); } // 十五：书，和一个志向
        if (n === 1) { for (let m = 0; m < 5; m++) { const y = Y - 38 + m * 15; path(Array.from({ length: 23 }, (_, q) => { const x = -56 + q * 5; return [X + x, y - Math.exp(-((x / 17) ** 2)) * 9 * (m < 2 ? 1 : -0.6) + Math.sin(q * 0.7 + now * 2 + m) * 1.5]; })); ink(PALE, 0.5, 1); } for (let m = 0; m < 3; m++) { ell(X, Y + 34, 15 + m * 12, 4 + m * 3.4); ink(GOLD, 0.95 - m * 0.25, 1.5); } seg(X, Y + 34, X, Y - 26, GOLD, 1, 4); light(X, Y - 28, 7, GOLD, 1); } // 三十：风吹过来，站得稳
        if (n === 2) { path(Array.from({ length: 120 }, (_, q) => [X + Math.sin(q * 0.31) * 36 + Math.sin(q * 0.83) * 11, Y + Math.cos(q * 0.23) * 34 + Math.sin(q * 0.57) * 11])); ink(PALE, 0.75 - 0.42 * k, 1); path([[X, Y + 56], [X, Y - 34]]); ink(GOLD, k, 4); path([[X - 9, Y - 24], [X, Y - 36], [X + 9, Y - 24]]); ink(GOLD, k, 3); } // 四十：乱路里一条直的
        if (n === 3) { for (let m = 0; m < 4; m++) { g.beginPath(); g.arc(X, Y - 62, 18 + m * 11 + mod(now * 6, 11), 0.35, Math.PI - 0.35); ink(GOLD, 0.7 - m * 0.13, 1.2); } path([[X - 5, Y - 60], [X + 5, Y - 60], [X + 15, Y + 40], [X - 15, Y + 40]]); g.closePath(); g.fillStyle = `rgba(${GOLD},0.34)`; g.fill(); light(X, Y + 32, 7.5, GOLD, 1); } // 五十：从天上来的
        if (n === 4) { for (const [m, [d, c]] of [[0, PINK], [Math.PI, TEAL], [-Math.PI / 2, LAMP]].entries()) for (let q = 0; q < 4; q++) { const w = 58 - q * 13 - mod(now * 9 + m * 3, 13); if (w > 10) { g.beginPath(); g.arc(X, Y, w, d - 0.62, d + 0.62); ink(w < 26 ? GOLD : c, 0.95, 2); } } light(X, Y, 9, GOLD, 1); } // 六十：四面来的声音，一声声都进得去
        if (n === 5) { const at5 = (q) => [X + 24 * Math.sin(q * 0.9) + 7 * Math.sin(q * 2.3 + 1), Y + 22 * Math.sin(q * 0.61 + 2) + 9 * Math.sin(q * 1.7)]; g.beginPath(); g.rect(X - 38, Y - 38, 76, 76); ink(GOLD, 1, 3.6); for (let q = 1; q < 34; q++) { const [u, v] = at5(now * 1.6 - q * 0.12); ell(u, v, 2.6 - q * 0.05, 2.6 - q * 0.05); fill(`rgba(${GOLD},${0.85 - q * 0.022})`); } light(...at5(now * 1.6), 6.5, GOLD, 1); } // 七十：爱怎么走就怎么走，都在方框里
        g.restore(); }); seg(X, Y + 62, X, F + 14, GOLD, 0.7 * k, 1); ell(X, F + 16, 4, 4); fill(k > 0.5 ? CORE : '#35446c'); }
      sage(p.x * 150, F + 16, 7 + p.x * 0.7, now); g.restore();
    },

    drive({ s, now }) {
      const F = 226, go = now * 30, k = 1.6, X = lerp(24, 200, ramp(s, 0, 5)), hx = 50; sky(1); moon(338, 36, 0.8); hills(F - 40, L, R, 1); g.fillStyle = LAND; g.fillRect(L, F - 40, R - L, 600); seg(L, F - 40, R, F - 40, PALE, 0.6, 1);
      hall(hx, F - 32, 0.62); light(hx, F - 52, 5.5, LAMP, 1); ring(hx, F - 52, 10, LAMP, 0.7, 1); for (let n = 0; n < 7; n++) tree(L + mod(n * 177 + 60 - go * 0.5, R - L), F - 34, 0.6 + (n % 3) * 0.12, now);
      path([[L, F - 6], [R, F - 6], [R, F + 20], [L, F + 20]]); g.closePath(); fill('#26325a'); seg(L, F - 6, R, F - 6, PALE, 0.6, 1); seg(L, F + 20, R, F + 20, PALE, 0.6, 1); for (let n = 0; n < 36; n++) { const x = L + mod(n * 34 - go * 2, R - L); seg(x, F + 13, x + 14, F + 13, PALE, 0.4, 1.1); }
      cart(X, F + 6, k, now * 6, now * 2.4); sage(X - 12, F - 48, 8.5, now); person(X + 22, F - 46, 7.5, ramp(s, 3, 6));
      { const P = bez(X - 12, F - 60, X + 6, F - 84, X + 22, F - 58); path(P); ink(GOLD, 0.6, 1.2); flow(P, now, 1, GOLD, 3, 2); } seg(X + 28, F - 46, X + 128, F - 64, LAMP, 0.55, 0.9);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); ring(X - 12, F - 48, 18 + t * 50, GOLD, 0.45 * (1 - t), 1); }
    },

    rites({ s, now }) {
      const F = 216, Y = F + 20, k = [0, 1, 2].map((n) => ramp(s, 0.2 + n * 2.1, 2 + n * 2.1)), run = lerp(-20, 420, cl(s / 6.6)); stage(now, F); glow(200, Y, 240, 30, GOLD, 0.35);
      // 活着、去世、以后：同一条直线（礼）一路穿过去
      dim(0.2 + 0.8 * k[0], () => { home(66, F, 46, 66); desk(66, F - 15, 26, 15); bowl(58, F - 15, 6, 0.9, 1, now); bowl(74, F - 15, 6, 0.9, 1, now); for (const x of [48, 84]) light(x, F - 36, 7.5, ORA, 1); });
      dim(0.2 + 0.8 * k[1], () => { tree(252, F + 2, 1, now); g.beginPath(); g.moveTo(158, F); g.bezierCurveTo(164, F - 52, 236, F - 52, 242, F); g.closePath(); fill('#3a3440'); ink('206,184,146', 1, 1.6); for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(160 + n * 5, F - n * 7); g.quadraticCurveTo(200, F - 14 - n * 8.6, 240 - n * 5, F - n * 7); ink('206,184,146', 0.4, 0.8); } for (const x of [190, 210]) { const y = F - 56 + Math.sin(now + x) * 1.5; glow(x, y, 26, 26, ORA, 0.5); ring(x, y, 7.5, ORA, 1, 1.8); } });
      dim(0.2 + 0.8 * k[2], () => { desk(334, F - 26, 46, 26); for (let n = 0; n < 4; n++) bowl(304 + n * 20, F - 26, 7.5, 0.9, 1, now); jar(282, F + 1, 24, 1); jar(386, F + 1, 24, 1); for (const x of [320, 348]) { const y = F - 78 + Math.sin(now + x) * 1.5; glow(x, y, 32, 32, ORA, 0.6); ring(x, y, 9.5, ORA, 1, 1.9); seg(x, y + 12, x, F - 44, ORA, 0.4, 0.8); } });
      seg(L, Y, R, Y, PALE, 0.35, 1); seg(L, Y, run, Y, GOLD, 1, 3); [66, 200, 334].forEach((x, n) => { person(x, Y - Math.sin(now * 1.2 + n) ** 2 * 3 * k[n], 8, k[n], 0.25 + 0.75 * k[n]); ring(x, Y, 14, GOLD, k[n], 1.3); });
    },

    sick({ s, now }) {
      const F = 226, ill = ramp(s, 3.1, 4.3), care = ramp(s, 4.2, 5.8), out = cl(s / 3); stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]]); moon(366, 6, 0.8); home(176, F, 118, 108); lamp(272, F, 48, 1, now); jar(82, F, 26);
      mat(182, F - 4, 40);
      // 平时进进出出都做得好，父母安安稳稳；只有他病倒了，两个人才围过来
      const walk = [[330, F - 12], [370, F - 12], [300, F - 12], [230, F - 14], [182, F - 18]], [x, y] = along(walk, out), dull = ill * (0.55 + 0.2 * Math.sin(now * 5)); if (out < 0.8) bale(x, y - 8, 24, 18, 1); for (const [n, x0] of [[0, 106], [1, 134]]) { const px = lerp(x0, n ? 228 : 136, care), py = lerp(F - 40, F - 24, care) + Math.sin(now * (1 + 5 * care) + n * 2) * (0.6 + 1.4 * care); light(px, py, 9.5, ORA, 1); if (care > 0.02) { const P = bez(px, py, (px + x) / 2, py - 34, x, y); path(part(P, care)); ink(ORA, 0.9, 1.8); for (let m = 0; m < 3; m++) { const t = mod(now * 0.5 + m / 3, 1); ring(px, py, 13 + t * 15, RED, care * (1 - t) * 0.8, 1.2); } } } if (care < 0.98) { desk(120, F - 18, 34, 18); }
      if (care > 0.02) dim(care, () => bowl(206, F - 4, 8, 0.8, 1, now)); light(x, y, 9 - 2 * ill, LAMP, 1 - dull); light(x, y, 8, '206,190,214', ill * 0.85); if (ill > 0.02) for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); path(Array.from({ length: 8 }, (_, q) => [x + (n - 1) * 9 + Math.sin(q + now * 3 + n) * 2, y - 12 - t * 16 - q * 2.2])); ink(RED, ill * Math.sin(Math.PI * t), 1.2); }
    },

    feed({ s, now }) {
      const F = 214, same = ramp(s, 0.3, 2.6), res = ramp(s, 4, 6.4); stage(now, F); home(76, F, 52, 88); desk(58, F - 20, 30, 20); for (const x of [40, 72]) light(x, F - 44, 9, ORA, 0.65 + 0.35 * res);
      // 右边是棚子：狗和马也有人喂，槽里的东西一样是满的
      for (const x of [250, 378]) seg(x, F, x, F - 88, PALE, 0.95, 4); path([[238, F - 84], [262, F - 108], [368, F - 108], [392, F - 84]]); g.closePath(); fill('#1b2747'); ink(PALE, 0.95, 1.4); for (let n = 1; n < 18; n++) seg(lerp(262, 368, n / 18), F - 107, lerp(240, 390, n / 18), F - 85, PALE, 0.3, 0.7);
      horse(306, F, 0.96, 1.57); g.beginPath(); g.moveTo(344, F - 22); g.lineTo(376, F - 22); g.lineTo(371, F - 6); g.lineTo(349, F - 6); g.closePath(); fill('#3a3524'); ink(GOLD, 1, 1.2); ell(360, F - 22, 15 * same, 6 * same, 0, Math.PI, TAU); fill('#e6d3a0'); dog(250, F + 26, 1.05, now); bowl(296, F + 26, 9, 0.9 * same, 0, now);
      const x = lerp(196, 124, res), y = F + 4 + res * 8; bowl(58, F - 20, 9, 0.9 * same, same, now);
      for (const [a, b, h] of [[58, F - 30, 120], [360, F - 30, 90], [296, F + 14, F - 10]]) { const P = bez(196, F, (196 + a) / 2, h, a, b); for (let n = 0; n < 26 * same; n += 2) seg(...P[n], ...P[n + 1], PALE, 0.85 * (1 - 0.7 * res), 1.4); }
      // 差别只在这一点恭敬：低下身去，心里亮起来
      if (res > 0.01) { glow(76, F - 30, 100 * res, 80 * res, GOLD, 0.6 * res); dim(res, () => mat(x, F + 22, 22)); path(part(bez(x, y, 104, F - 58, 74, F - 44), res)); ink(GOLD, 1, 2.2); for (const a of [40, 72]) ring(a, F - 44, 15, GOLD, res, 1.3); } person(x, y, 9, res); ring(x, y, 16, GOLD, res, 1.3);
    },

    colour({ s, now }) {
      const F = 218, w = ramp(s, 3, 5.8), X = 262, Y = 146; sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L; x < R; x += 124) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 26, R, 26, GOLD, 0.5, 1.4); ground(F); for (const x of [-300, -150, 540, 700]) lamp(x, F + 4, 70, 1, now);
      // 活做了，酒饭也先给父母了：样样都在
      desk(104, F - 26, 64, 28); for (const x of [62, 90]) bowl(x, F - 26, 10, 0.9, 1, now); jar(128, F - 26, 28, 1); jar(150, F - 26, 24, 1); for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) { ell(330 + n * 15 + r * 7.5, F - 1 - r * 13, 7, 6.5); fill('#4a3a34'); ink('206,184,146', 0.9, 1.1); ell(330 + n * 15 + r * 7.5, F - 1 - r * 13, 3.4, 3); ink('206,184,146', 0.5, 0.7); }
      glow(X, Y, 90, 90, COLD, 0.4 * (1 - w)); glow(X - 60 * w, Y, 260 * w, 170 * w, GOLD, 0.7 * w);
      for (const [x, y] of [[74, 128], [118, 128]]) { light(x, y, 13, ORA, 0.4 + 0.6 * w); ring(x, y, 22, GOLD, w, 1.4); }
      // 脸色：从又冷又硬，变成又暖又软
      for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU, r = 30 + (n % 2) * 9; if (w < 0.98) seg(X + Math.cos(t) * 25, Y + Math.sin(t) * 25, X + Math.cos(t) * r, Y + Math.sin(t) * r, COLD, 0.9 * (1 - w), 1.8); }
      for (let n = 0; n < 3; n++) ring(X, Y, 29 + n * 9 + Math.sin(now * 1.2 - n) * 1.5, GOLD, w * (0.85 - n * 0.25), 2);
      light(X, Y, 20, COLD, 1 - w); light(X, Y, 20, GOLD, w); if (w > 0.02) for (let n = 0; n < 5; n++) { const t = mod(now * 0.22 + n / 5, 1); g.beginPath(); g.arc(X, Y, 44 + t * 120, Math.PI * 0.85, Math.PI * 1.15); ink(GOLD, 0.8 * w * Math.sin(Math.PI * t), 1.5); }
    },

    hui({ s, now }) {
      const F = 222, day = cl(s / 3.4), away = ramp(s, 3.6, 4.6), k = ramp(s, 4.6, 7.6), S = 78, X = lerp(196, 262, away), Y = F - 16; sky(1); const lit = Math.sin(Math.PI * day); dawn(lit * 0.9); if (day < 1) { const x = 40 + 320 * day, y = F - 6 - Math.sin(Math.PI * day) * 178; glow(x, y, 70, 70, GOLD, 0.7); ell(x, y, 13, 13); fill('#ffe29e'); } hills(F - 6, L, R, 0.9); ground(F); for (const [x, z] of [[-70, 1.6], [-200, 1.9], [-340, 1.5], [470, 1.6], [600, 1.9], [740, 1.5]]) tree(x, F + 3, z, now);
      mat(S, F + 2, 30); dim(1 - away, () => mat(196, F + 2, 26, PALE)); dim(away, () => mat(262, F + 2, 26));
      // 讲了一整天，他一声不吭；一个人的时候，听进去的全长出来了
      if (s < 4) for (let n = 0; n < 6; n++) { const t = mod(now * 0.4 + n / 6, 1); g.beginPath(); g.arc(S, Y, 18 + t * 92, -0.5, 0.35); ink(GOLD, 0.95 * Math.sin(Math.PI * t) * (1 - ramp(s, 3.2, 4)), 1.7); }
      glow(X, 120, 130 * k, 130 * k, GOLD, 0.5 * k); if (k > 0.01) for (let n = 0; n < 9; n++) { const t = -Math.PI / 2 + (n - 4) * 0.33, r = 122 + (n % 2) * 26, ex = X + Math.cos(t) * r * 0.86, ey = Y + Math.sin(t) * r, P = bez(X, Y, X + (n - 4) * 3, Y - 74, ex, ey), q = cl(k * 1.6 - Math.abs(n - 4) * 0.1); path(part(P, q)); ink(GOLD, 0.95, 2); for (let m = 12; m <= 30; m += 6) if (q * 30 >= m) { const [a, b] = P[m], e = m % 12 ? 1 : -1; if (m < 30) { path(bez(a, b, a + e * 6, b - 10, a + e * 14, b - 14, 8)); ink(GOLD, 0.8, 1.2); light(a + e * 14, b - 14, 3, GOLD, 1); } else light(a, b, 4.6, GOLD, 1); } }
      sage(S, Y, 9.5, now); light(X, Y, 9, LAMP, 1 - 0.35 * (1 - away) * day); heart(X, Y, 10, k); ring(X, Y, 16, GOLD, k, 1.3); if (away > 0.5) for (let x = S + 24; x < X - 24; x += 12) seg(x, Y, x + 5, Y, GOLD, (away - 0.5) * 1.3, 1.2);
    },

    see({ s, now }) {
      const F = 232, k = [0, 1, 2].map((n) => ramp(s, 0.5 + n * 1.9, 2 + n * 1.9)), X = 338, Y = 172, S = 34, all = k[2]; stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]]);
      const xs = [106, 188, 270], end = lerp(lerp(lerp(xs[0], xs[1], k[0]), xs[2], k[1]), X, k[2]), h = (x) => 9 + (x - S) * 0.2; path([[S, Y - 6], [end, Y - h(end)], [end, Y + h(end)], [S, Y + 6]]); g.closePath(); { const q = g.createLinearGradient(S, 0, X, 0); q.addColorStop(0, `rgba(${GOLD},0.6)`); q.addColorStop(1, `rgba(${GOLD},0.25)`); g.fillStyle = q; g.fill(); }
      // 三道屏风，一道一道升上去：他做的事、他走的路、他心安的地方
      dim(k[0], () => bale(147, F - 2, 38, 30, 1)); dim(k[1], () => { for (let n = 0; n < 11; n++) { ell(196 + n * 11, F + 14 - Math.sin(n * 0.62) * 9 - n * 1.6 + (n % 2 ? 3 : -3), 4.2, 2, -0.2); fill(CORE); } });
      mat(X, Y + 26, 30); glow(X, Y, 90 * all, 90 * all, GOLD, 0.7 * all); light(X, Y, 14, LAMP, 0.3 + 0.7 * all); heart(X, Y, 16, all); for (let n = 0; n < 3; n++) ring(X, Y, 23 + n * 9 + Math.sin(now * 1.3) * 1.5, GOLD, all * (0.9 - n * 0.27), 1.4);
      xs.forEach((x, n) => { const y = -132 * k[n]; dim(1 - 0.82 * k[n], () => { path([[x - 14, 104 + y], [x + 14, 92 + y], [x + 14, F + 8 + y], [x - 14, F + 18 + y]]); g.closePath(); fill('#26345a'); ink(PALE, 1, 1.8); for (const e of [-9, -4.5, 0, 4.5, 9]) seg(x + e, 98 + y - e * 0.43, x + e, F + 13 + y - e * 0.36, PALE, 0.4, 0.9); seg(x - 16, 105 + y, x + 16, 91 + y, GOLD, 1, 3.4); }); });
      sage(S, Y, 9.5, now);
    },

    warm({ s, now }) {
      const D = 176, k = cl((s - 0.2) / 3), up = ramp(s, 2.6, 5), t = ramp(s, 5, 7), N = 30, x0 = 200 - N * 3.1; stage(now, 206); desk(200, D, 112, 34); glow(200, D - 20, 130, 60, ORA, 0.3 + 0.35 * k);
      // 旧的一卷再温一遍；从旧的中间，长出新的几片
      for (let n = 0; n < 9; n++) { const a = (n - 4) * 0.2, q = cl(up * 1.7 - Math.abs(n - 4) * 0.16), x = 200 + (n - 4) * 21 * (0.6 + 0.4 * q), y = D - 22 - 78 * q + Math.abs(n - 4) ** 2 * 1.6 * q; if (q > 0.01) { path(bez(200 + (n - 4) * 13, D - 30, 200 + (n - 4) * 14, D - 60, x, y + 18, 12)); ink(LEAF, q, 1.5); dim(q, () => { glow(x, y, 24, 34, GOLD, 0.6); slip(x, y, 11, 42, 1, a); slip(x, y, 5, 34, 1, a); }); } }
      for (let n = 0; n < N; n++) { const q = cl((k * N - n) / 3); slip(x0 + n * 6.2 + 3, D - 17, 5.2, 32, 0.12 + q * 0.42); } for (const y of [D - 26, D - 8]) seg(x0 - 2, y, x0 + N * 6.2 + 2, y, PALE, 0.6, 0.8);
      const x = lerp(x0, x0 + N * 6.2, k), lx = lerp(x, 52, ramp(s, 3.4, 5)), ly = lerp(D - 44, D + 6, ramp(s, 3.4, 5)); person(lx, ly, 9.5, up); ring(lx, ly, 17, GOLD, t, 1.5); light(lx, ly, 9.5, GOLD, t);
      for (let n = 0; n < 7; n++) { const a = 112 + n * 40, b = 240 + (n % 2) * 8; mat(a, b + 7, 12, PALE, 0.7); path(part(bez(lx, ly, (lx + a) / 2, 206, a, b), t)); ink(GOLD, 0.75, 1.1); person(a, b, 6, cl(t * 2 - n * 0.14)); }
    },

    vessel({ s, now }) {
      const F = 214, seq = cl(s / 4.4) * 5, up = ramp(s, 4.4, 6.6), xs = [48, 126, 206, 286, 356], lit = xs.map((_, n) => cl(seq - n)); stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]]); g.beginPath(); g.rect(10, F - 4, 384, 22); fill('#27324f'); ink(PALE, 0.95, 1.4); const Y = F - 4;
      xs.forEach((x, n) => glow(x, Y - 26, 44, 50, GOLD, 0.5 * lit[n])); dim(0.55 + 0.45 * lit[0], () => bowl(48, Y, 25, 0.9, lit[0], now)); dim(0.55 + 0.45 * lit[1], () => jar(126, Y, 66, 1)); dim(0.55 + 0.45 * lit[2], () => { // 鼎
        for (const e of [-20, 0, 20]) seg(206 + e, Y - 20, 206 + e * 1.1, Y, GOLD, 1, 4.4); g.beginPath(); g.moveTo(178, Y - 50); g.bezierCurveTo(176, Y - 10, 236, Y - 10, 234, Y - 50); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.6); seg(174, Y - 50, 238, Y - 50, GOLD, 1, 3); for (const e of [-1, 1]) { g.beginPath(); g.rect(206 + e * 24 - 4, Y - 64, 8, 13); ink(GOLD, 1, 1.8); } for (let q = -24; q <= 24; q += 8) ring(206 + q, Y - 39, 2.6, GOLD, 0.8, 1); });
      lamp(286, Y, 62, lit[3], now); dim(0.55 + 0.45 * lit[4], () => { for (const e of [-1, 1]) seg(356 + e * 17, Y, 356 + e * 9, Y - 24, GOLD, 1, 3); ell(356, Y - 42, 25, 25); fill('#4a3034'); ink(GOLD, 1, 2); ring(356, Y - 42, 19, GOLD, 0.6, 1); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; ell(356 + Math.cos(t) * 22, Y - 42 + Math.sin(t) * 22, 1.2, 1.2); fill(CORE); } if (lit[4] > 0) for (let n = 0; n < 2; n++) ring(356, Y - 42, 27 + mod(now * 0.8 + n / 2, 1) * 13, GOLD, 0.6 * lit[4] * (1 - mod(now * 0.8 + n / 2, 1)), 1.2); });
      // 一件器具只管一样；这点光哪一件都能进，最后哪一件也装不下它
      const i = Math.min(4, Math.floor(seq)), f = mod(seq, 1), a = xs[Math.max(0, i - 1)], bx = seq >= 5 ? xs[4] : lerp(i ? a : -10, xs[i], ease(f * 1.6)), by = Y - 92 - Math.abs(Math.sin(f * Math.PI)) * 14, x = lerp(bx, 200, up), y = lerp(by, 72, up); glow(x, y, 150 * up, 110 * up, GOLD, 0.75 * up); if (up > 0.01) { xs.forEach((q) => { path(part(bez(200, 72, (200 + q) / 2, 100, q, Y - 76, 16), up)); ink(GOLD, 0.8, 1.3); }); rays(x, y, 26, 40 + Math.sin(now * 2) * 3, 24, GOLD, up, now * 0.1); } sage(x, y, 8 + 5 * up, now);
    },

    first({ s, now }) {
      const F = 232, k = cl((s - 0.4) / 4.4) * 5, say = ramp(s, 5, 6), x0 = 122; stage(now, F, [[-90, 1.6], [-210, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]]); mat(42, F + 4, 24); sage(42, F - 14, 8.5, now);
      // 要做的五件，先都是虚线；一件件做实了，站到上面，才开口
      for (let n = 0; n < 5; n++) { const q = cl(k - n), x = x0 + n * 44, h = 24 + n * 22; g.setLineDash([4, 4]); g.beginPath(); g.rect(x, F - h, 44, h); ink(PALE, 0.7 * (1 - q), 1.2); g.setLineDash([]); if (q > 0.01) { g.save(); g.beginPath(); g.rect(x, F - h * q, 44, h * q); g.clip(); for (let r = 0; r * 11 < h; r++) for (let m = -1; m < 3; m++) { g.beginPath(); g.rect(x + m * 22 + (r % 2) * 11, F - (r + 1) * 11, 22, 11); fill('#33416a'); ink(GOLD, 0.85, 1.1); } g.restore(); seg(x, F - h * q, x + 44, F - h * q, GOLD, 1, 2.4); } }
      const i = Math.min(4, Math.floor(k)), f = k >= 5 ? 1 : mod(k, 1), from = i ? [x0 + (i - 1) * 44 + 22, F - 24 - (i - 1) * 22 - 11] : [98, F - 11], to = [x0 + i * 44 + 22, F - 24 - i * 22 - 11], u = ease((f - 0.62) / 0.38), x = lerp(from[0], to[0], u), y = lerp(from[1], to[1], u) - Math.sin(Math.PI * u) * 12;
      if (say > 0.01) { glow(x, y, 120 * say, 90 * say, GOLD, 0.5 * say); for (let n = 0; n < 5; n++) { const t = mod(now * 0.26 + n / 5, 1); ring(x, y, 18 + t * 130, GOLD, say * (1 - t), 1.8); } } light(x, y, 10, TEAL, 1); heart(x, y, 11, cl(k / 5)); ring(x, y, 17, TEAL, 0.9, 1.3);
    },

    clique({ s, now }) {
      const k = ramp(s, 0.3, 3), c = ramp(s, 2.8, 5.4), X = 96, Y = 184; sky(0.95); plane(96); for (const [x, z] of [[-90, 1.1], [-230, 1.4], [-360, 1.1], [500, 1.2], [620, 1.4], [750, 1.1]]) tree(x, 128, z, now);
      // 左边：一个连着所有人；右边：几圈人把自己关起来，圈外的人进不去
      glow(X, Y, 120, 90, GOLD, 0.5 * k); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + RND[n][0] * 0.25, r = n % 2 ? 1 : 0.62, x = X + Math.cos(t) * 88 * r, y = Y + Math.sin(t) * 60 * r; path(part(bez(X, Y, (X + x) / 2, (Y + y) / 2 - 8, x, y, 12), k)); ink(GOLD, 0.95, 1.4); person(x, y, 5.6, cl(k * 2 - 1)); ring(x, y, 10, GOLD, cl(k * 2 - 1) * 0.8, 1); } sage(X, Y, 10, now);
      for (let x = 100; x < 262; x += 11) if (x > 0) seg(202, x + 10, 202, x + 15, PALE, 0.35, 1);
      for (const [n, [x, y, r, m]] of [[262, 148, 27, 5], [346, 158, 30, 6], [292, 218, 32, 6]].entries()) { const q = cl(c * 1.6 - n * 0.25); for (let i = 0; i < m; i++) { const t = (i / m) * TAU + now * 0.1, z = lerp(r * 1.25, r * 0.55, q); light(x + Math.cos(t) * z, y + Math.sin(t) * z * 0.72, 5.2, LAMP, 1); } glow(x, y, r * 1.3, r, RED, 0.35 * q); for (const e of [0, 4]) { ell(x, y, r + e, (r + e) * 0.74, 0, -1.57, -1.57 + TAU * q); ink(RED, 1 - e * 0.13, 2.2 - e * 0.25); } for (let i = 0; i < 16; i++) { const t = (i / 16) * TAU; if (i / 16 < q) seg(x + Math.cos(t) * (r + 4), y + Math.sin(t) * (r + 4) * 0.74, x + Math.cos(t) * (r + 9), y + Math.sin(t) * (r + 9) * 0.74, RED, 0.8, 1.3); } }
      for (const [x, y] of [[222, 186], [370, 214], [236, 240], [346, 254], [306, 118]]) light(x, y, 4.6, LAMP, 0.55);
    },

    lost({ s, now }) {
      const F = 230, k = ramp(s, 0, 4.2), f = ramp(s, 2.4, 6); stage(now, F, undefined, 0.6); const cnt = k * PILE.length; PILE.forEach(([x, y, r], n) => { const q = cl(cnt - n + 1); if (q > 0) slip(x, lerp(y - 120, y, ease(q)), 5, 30, 0.12, r); });
      for (let n = 0; n < 6; n++) { const t = mod(now * 0.5 + n / 6, 1); if (k < 1) slip(110 + RND[n][0] * 180, -30 + t * 170, 5, 30, 0.2, n + t * 2); }
      // 雾里绕来绕去，一步也没走出去
      for (let n = 0; n < 7; n++) glow(70 + n * 45 + Math.sin(now * 0.4 + n) * 12, 112 + (n % 3) * 22, 80, 34, PALE, 0.3 * f);
      const P = (t) => [200 + Math.sin(t * 1.3) * 92 + Math.sin(t * 3.1) * 26, 108 + Math.sin(t * 1.9 + 1) * 38 + Math.cos(t * 2.7) * 14], T = s * 2.3; path(Array.from({ length: Math.max(2, Math.floor(T * 14)) }, (_, n) => P(n / 14))); ink(PALE, 0.75, 1.5); const [x, y] = P(T); light(x, y + Math.sin(now * 3) * 1.5, 8.5, LAMP, 0.95 - 0.25 * f); ell(x, y + Math.sin(now * 3) * 1.5, 4.8, 4.8); fill('#0a1022');
    },

    danger({ s, now }) {
      const F = 218, E = 212, k = ramp(s, 0.4, 5), r = ramp(s, 4.2, 6); sky(0.9); hills(F + 30, 120, R, 0.8); { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, '#0b1226'); q.addColorStop(1, '#04070f'); g.fillStyle = q; g.fillRect(E - 10, F + 30, R - E + 10, 500); }
      path([[L, F], [E, F], [E - 5, F + 14], [E + 3, F + 30], [E - 12, F + 52], [E - 8, F + 90], [E - 26, F + 300], [L, F + 300]]); g.closePath(); fill('#1a2544'); ink(PALE, 0.9, 1.6); for (let n = 0; n < 12; n++) seg(E - 14 - (n % 3) * 9, F + 12 + n * 8, E - 40 - (n % 4) * 13, F + 14 + n * 8, PALE, 0.25, 0.8); for (const [x, z] of [[-70, 1.6], [-200, 1.9], [-340, 1.5]]) tree(x, F + 3, z, now);
      // 书桌是空的：一片竹简也没有。念头一圈圈往上绕，越绕越偏，偏到悬崖外面
      desk(74, F - 22, 48, 22); g.setLineDash([3, 4]); g.beginPath(); g.rect(40, F - 40, 66, 17); ink(PALE, 0.65, 1); g.setLineDash([]);
      const A = (u) => [160 + u * u * 148, F - 14 - u * 150 + u ** 4 * 14], W = (u) => { const [x, y] = A(u), w = 8 + u * 19, t = u * 44; return [x + Math.cos(t) * w, y + Math.sin(t) * w * 0.42 + Math.sin(now * 2 + u * 4) * 1.2 * u]; }; const n1 = Math.max(3, Math.floor(k * 240)), pts = Array.from({ length: n1 }, (_, n) => W(n / 240)); path(pts); ink(PALE, 0.95, 1.7); const cut = Math.floor(n1 * 0.55); if (r > 0.01) { path(pts.slice(cut)); ink(RED, r, 2); }
      const [x, y] = A(k), sh = Math.sin(now * 9) * 2.4 * r; for (let q = y + 40; q < 292; q += 12) seg(x, q, x, q + 5, RED, 0.75 * r, 1.4); if (r > 0.01) rays(x + sh, y - 12, 15, 25, 12, RED, r, 0.1); light(x + sh, y - 12, 9, LAMP, 1);
    },

    burrow({ s, now }) {
      const G = 92, k = cl((s - 0.3) / 6.4), C = [214, 186]; sky(1); hills(G - 2, L, R, 0.9); { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#2c2636'); q.addColorStop(1, '#14121f'); g.fillStyle = q; g.fillRect(L, G, R - L, 600); } for (let n = 0; n < 170; n++) { const [a, b, c, d] = RND[n]; ell(L + a * (R - L), G + 22 + b * 170, 1 + c * 3, 0.8 + d * 1.6); ink('190,160,140', 0.26, 0.7); } for (const [x, z] of [[24, 1], [330, 1.1], [384, 0.8], [-90, 1.3], [-220, 1], [-350, 1.3], [500, 1.3], [620, 1], [750, 1.3]]) tree(x, G - 6, z, now);
      // 正道在上面，直直往前；他一头钻进旁边的洞，越钻越深，越绕越窄
      path([[L, G - 6], [R, G - 6], [R, G + 10], [L, G + 10]]); g.closePath(); fill('#3a4468'); seg(L, G - 6, R, G - 6, GOLD, 0.95, 1.8); seg(L, G + 10, R, G + 10, GOLD, 0.6, 1.2); for (let n = 0; n < 16; n++) person(L + mod(n * 79 + now * 13, R - L), G + 2, 5, 1);
      const IN = bez(78, G + 4, 116, G + 22, 117.5, C[1] - 8), P = Array.from({ length: 141 }, (_, n) => { const u = n / 140; if (u < 0.16) return along(IN, u / 0.16); const q = (u - 0.16) / 0.84, t = Math.PI + 0.12 - q * TAU * 2.35, r = lerp(97, 8, q ** 0.8); return [C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r * 0.72]; }), Q = part(P, k); for (const [c, w] of [['166,120,120', 17], ['8,10,20', 14]]) { path(Q); ink(c, 1, w); } path(Q); ink(RED, 0.75, 1.3); const [x, y] = Q.at(-1); glow(x, y, 34, 34, RED, 0.6 * k); light(x, y, 6.5, LAMP, 1 - 0.62 * k); light(x, y, 4.5, RED, 0.75 * k);
    },

    know({ s, now }) {
      const X = 200, Y = 186, off = ramp(s, 2, 4), k = ramp(s, 3.6, 6), rx = 112, ry = 52; sky(0.95); plane(94); glow(X, Y, 170 * k, 86 * k, GOLD, 0.6 * k);
      // 知道的亮着，不知道的老实暗着；一开始他把不知道的也说成亮的（粉），后来全放下，中间画出一条清清楚楚的界线
      const back = [], front = []; for (const f of FIELD) (f[1] < Y ? back : front).push(f); const draw = ([x, y, z], n) => { if (Math.hypot(x - X, (y - Y) * 1.6) < 24) return; const u = Math.hypot((x - X) / rx, (y - Y) / ry), h = 17 * z; if (u < 0.92) { slip(x, y - h / 2, 5.6 * z, h, 1); } else if (u > 1.08) { dim(0.55, () => slip(x, y - h / 2, 5.6 * z, h, 0)); const q = (1 - off) * cl(3.4 - u) * (0.75 + 0.25 * Math.sin(now * 4 + n)); if (q > 0.02) { g.beginPath(); g.rect(x - 2.8 * z, y - h, 5.6 * z, h); fill(`rgba(${PINK},${0.85 * q})`); } } };
      back.forEach(draw); ell(X, Y, rx, ry, 0, -1.57, -1.57 + TAU * k); ink(GOLD, 1, 2.6); if (off < 1) for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); ell(X, Y, 24 + t * 190, 12 + t * 88); ink(PINK, 0.7 * (1 - t) * (1 - off), 1.4); } person(X, Y - 2, 10, k); ring(X, Y - 2, 18, GOLD, k, 1.5); if (k > 0.02) rays(X, Y - 2, 21, 27, 14, GOLD, k, now * 0.15); front.forEach(draw);
    },

    sift({ s, now }) {
      const F = 226, X = 186, Y = 168, k = ramp(s, 0.4, 7.4), done = ramp(s, 5.6, 7.6); stage(now, F); mat(X, F + 4, 34); desk(X, F - 32, 40, 34); slips(X - 30, F - 32, 52, 12, k);
      // 听来的、看来的都进来；拿不准的拨到左边罐子里放着，有把握的一颗一颗慢慢放出去，右边就堆成了粮食
      glow(330, F - 26, 90 * k, 70 * k, GOLD, 0.55 * k); jar(66, F + 8, 92, 1); g.save(); for (let n = 0; n < 34 * k; n++) { const [a, b] = RND[n + 300], v = Math.floor(n / 7); ell(66 + (a - 0.5) * (30 - Math.abs(v - 2) * 5), F - 8 - v * 9 - b * 6, 2.8, 2.8); fill(`rgba(${COLD},0.95)`); } g.restore(); grain(326, F + 10, 56, k); if (done > 0.02) for (const [q, h] of [[-15, 20], [-5, 28], [6, 25], [16, 18]]) dim(done, () => { const by = F + 10 - 34 * k + 6; seg(326 + q * 0.4, by, 326 + q, by - h, GOLD, 1, 1.4); for (let m = 0; m < 5; m++) for (const e of [-1, 1]) { ell(326 + q + e * 2.6, by - h + m * 4, 1.6, 2.8, e * 0.5); fill('#ffe2a0'); } });
      for (let n = 0; n < 12; n++) { const t = mod(now * 0.16 + n / 12, 1), bad = n % 3 === 0, [a] = RND[n + 9]; if (t < 0.42) { const q = t / 0.42; light(lerp(X + (a - 0.5) * 190, X, ease(q)), lerp(20, Y, q), 3.6, bad ? COLD : GOLD, bad ? 0.75 : 1); } else { const q = (t - 0.42) / 0.58, P = bad ? bez(X, Y, 100, 74, 66, F - 82) : bez(X, Y, 270, 74, 326, F - 26 * k); light(...along(P, q), 3.6, bad ? COLD : GOLD, bad ? 0.75 : 1); } }
      { const A = bez(X, Y, 100, 74, 66, F - 82), B = bez(X, Y, 270, 74, 326, F - 34 * k); path(A); ink(COLD, 0.55, 1.1); path(B); ink(GOLD, 0.7, 1.4); } person(X, Y, 11, k); ring(X, Y, 19, GOLD, 0.4 + 0.6 * done, 1.4);
    },

    beam({ s, now }) {
      const F = 214, a = ramp(s, 0.2, 2.4), b = ramp(s, 3.4, 5.4), ok = ramp(s, 1.6, 3.4), bad = ramp(s, 5, 6.8); stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [490, 1.6], [620, 1.9], [750, 1.5]]); hall(200, 62, 0.62); light(200, 42, 6.5, KING, 1); heart(200, 42, 6.5, 0.6);
      for (const [x, k] of [[102, a], [298, b]]) { path(part(bez(200, 48, (200 + x) / 2, 50, x, 84), k)); ink(KING, 0.9, 1.6); }
      // 直木压在弯木上，弯的也慢慢直了；弯木压在直木上，下面就乱了
      const wood = (x, y, w, bend, c) => { const P = Array.from({ length: 33 }, (_, n) => { const u = n / 32; return [x - w + u * w * 2, y + Math.sin(u * 9.4) * bend]; }); path(P); ink(c, 1, 9); path(P); ink(c === GOLD ? '92,72,34' : '88,40,38', 1, 6); path(P); ink(c, 0.7, 1); };
      for (let n = 0; n < 3; n++) wood(102, 136 + n * 15, 66, 7 * (1 - 0.62 * ok), RED); wood(102, lerp(70, 116 - 1, a), 76, 0, GOLD); if (ok > 0) glow(102, 116, 110, 34, GOLD, 0.6 * ok);
      for (let n = 0; n < 3; n++) wood(298, 136 + n * 15, 66, 0, GOLD); wood(298, lerp(60, 113, b), 76, 9, RED); if (bad > 0) glow(298, 113, 110, 34, RED, 0.6 * bad);
      for (const x of [34, 170, 230, 366]) seg(x, 104, x, F, PALE, 0.7, 2.6); seg(200, 100, 200, 268, PALE, 0.3, 1);
      for (let n = 0; n < 18; n++) { const c = n % 9, r = Math.floor(n / 9), [p, q, z] = RND[n + 44], x = 38 + c * 16 + r * 4, y = F + 10 + r * 18, m = 1 - ok; person(x + (p - 0.5) * 14 * m, y + (q - 0.5) * 14 * m, 5.6, ok); ring(x, y, 9.4, GOLD, ok * 0.8, 1); const X = 234 + c * 16 + r * 4, dx = (p - 0.5) * 96 * bad, dy = ((q - 0.5) * 34 - 4) * bad + Math.sin(now * 5 + n) * 3 * bad; light(cl(X + dx, 216, 382), y + dy, 5.6, LAMP, 1); if (bad > 0.02 && z > 0.45) rays(cl(X + dx, 216, 382), y + dy, 8, 14, 7, RED, bad, n); }
    },

    mirror({ s, now }) {
      const F = 154, k = [0, 1, 2].map((n) => ramp(s, 0.3 + n * 2.2, 1.6 + n * 2.2)), q = [0, 1, 2].map((n) => ramp(s, 1.3 + n * 2.2, 2.7 + n * 2.2)), xs = [70, 200, 330]; sky(0.95); plane(118); for (const [x, z] of [[-90, 1.2], [-220, 1.5], [-350, 1.2], [490, 1.2], [610, 1.5], [740, 1.2]]) tree(x, 136, z, now);
      const he = (x, y) => { light(x, y, 9.5, LAMP, 1); heart(x, y, 10, 1); ring(x, y, 16, KING, 1, 1.8); };
      xs.forEach((x, n) => { // 上面一层是他自己做的，下面一层是百姓跟着做的
        dim(0.22 + 0.78 * k[n], () => { ell(x, 88, 56, 52); fill('#131c37'); ink(k[n] > 0.5 ? GOLD : PALE, 0.9, 1.4); glow(x, 88, 56, 52, GOLD, 0.35 * k[n]);
          if (n === 0) { mat(x, 112, 28); he(x, 92); seg(x, 72, x, 50, GOLD, k[n], 2); for (const e of [-1, 1]) seg(x + e * 32, 112, x + e * 32, 62, GOLD, 0.8, 1.6); } // 庄重：坐得正
          if (n === 1) { he(x, 96); for (const e of [-1, 1]) { light(x + e * 12, 60, 8, ORA, 1); path(bez(x, 96, x + e * 22, 80, x + e * 12, 60, 10)); ink(GOLD, 1, 1.5); light(x + e * 30, 116, 4.4, LAMP, 1); path(bez(x, 96, x + e * 20, 98, x + e * 30, 116, 10)); ink(GOLD, 1, 1.5); } } // 孝顺父母、疼爱晚辈
          if (n === 2) { he(x - 20, 98); const u = lerp(102, 60, k[n]); path(bez(x - 20, 98, x - 8, u - 4, x + 10, u, 10)); ink(GOLD, 1, 1.5); light(x + 10, u, 6.5, GOLD, 1); ring(x + 10, u, 11, GOLD, 1, 1.1); person(x + 30, 112, 6, k[n], 0.6 + 0.4 * k[n]); path(bez(x - 20, 98, x + 6, 98, x + 30, 112, 10)); ink(GOLD, 1, 1.5); } }); // 提拔好的，教导不够的
        for (let m = 0; m < 3; m++) { const t = mod(now * 0.45 + m / 3, 1); if (k[n] > 0.5) { const y = 146 + t * 36; path([[x - 9, y - 6], [x, y], [x + 9, y - 6]]); ink(GOLD, Math.sin(Math.PI * t), 2); } }
        const P = Array.from({ length: 10 }, (_, m) => [x + ((m % 5) - 2) * 21 + (m > 4 ? 7 : 0) - 3, F + 50 + (m > 4 ? 24 : 0)]); if (n === 2 && q[n] > 0.01) for (let m = 0; m < 10; m++) { if (m % 5 < 4) { path(bez(...P[m], (P[m][0] + P[m + 1][0]) / 2, P[m][1] - 9, ...P[m + 1], 8)); ink(GOLD, q[n], 1.5); } if (m < 5) seg(...P[m], ...P[m + 5], GOLD, 0.7 * q[n], 1.2); }
        P.forEach(([a, b], m) => { if (n === 1 && q[n] > 0.01) { path(part(bez(a, b, (a + x) / 2, 180, x, 146, 12), q[n])); ink(ORA, 0.7, 1.1); } const y = b + (n === 0 ? Math.sin(now * 1.3) ** 2 * 5 * q[0] : 0); if (n === 0) dim(0.2 + 0.8 * q[0], () => mat(a, b + 9, 7)); person(a, y, 5.8, q[n], 0.6 + 0.4 * q[n]); }); });
    },

    spread({ s, now }) {
      const F = 222, k = ramp(s, 0.8, 6.4), r = k * 330, lit = (x) => cl((r - (x - 74)) / 34); stage(now, F, [[-90, 1.6], [-220, 1.9], [-350, 1.5], [490, 1.6], [620, 1.9], [750, 1.5]]);
      // 从一个家里开始，一家家亮过去，最后亮到宫里
      g.save(); g.beginPath(); g.rect(L, -200, R - L, F + 200); g.clip(); for (let n = 0; n < 4; n++) { const q = r - n * 34; if (q > 40) { g.beginPath(); g.arc(74, F, q, Math.PI, TAU); ink(GOLD, (0.7 - n * 0.15) * (1 - 0.5 * k), 1.6); } } glow(74, F, 90 + r, 90 + r * 0.6, GOLD, 0.35); g.restore();
      for (const [x, y, z] of [[164, F - 26, 0.62], [222, F - 30, 0.62], [272, F - 34, 0.5]]) hut(x, y, z, lit(x)); for (const [x, y, z] of [[186, F + 6, 0.95], [246, F + 8, 0.95]]) hut(x, y, z, lit(x)); hall(334, F, 0.72); glow(334, F - 23, 70, 56, KING, 0.5); glow(334, F - 26, 100, 80, GOLD, 0.7 * lit(330)); light(334, F - 23, 8, KING, 1); heart(334, F - 23, 9, lit(330)); ring(334, F - 23, 15, GOLD, lit(330), 1.4); if (lit(330) > 0) rays(334, F - 23, 18, 24, 14, GOLD, lit(330), now * 0.12);
      home(74, F, 50, 78); for (const x of [46, 68]) light(x, F - 46, 8, ORA, 1); light(110, F - 14, 7, LAMP, 1); ring(110, F - 14, 12.5, LAMP, 0.7, 1); const y = F - 14; for (const [a, b, h] of [[46, F - 46, F - 40], [68, F - 46, F - 34], [110, y, F - 40]]) { path(bez(78, y, (78 + a) / 2 + 3, h, a, b, 12)); ink(GOLD, 0.95, 1.6); } sage(78, y, 7.5, now);
      for (const [n, x] of [[0, 150], [1, 196], [2, 250], [3, 282], [4, 376]]) person(x, F + 24 + (n % 2) * 6, 6, lit(x));
    },

    cart({ s, now }) {
      const F = 224, go = cl(s / 2.2), fall = ramp(s, 2.1, 2.9), off = ramp(s, 2.7, 6.4), roll = s < 2.3 ? s : 2.3, K1 = 1.75, X = 104, Y = F + 4, jx = X + 50 * K1, jy = Y - 25 * K1, hx = 262 + 58 * off, scr = roll * 46; stage(now, F, []); for (let n = 0; n < 8; n++) tree(L + mod(n * 155 + 40 - scr * 0.6, R - L), F - 6, 0.7 + (n % 3) * 0.12, now); moon(330, 30, 0.75);
      path([[L, F - 4], [R, F - 4], [R, F + 24], [L, F + 24]]); g.closePath(); fill('#26325a'); seg(L, F - 4, R, F - 4, PALE, 0.6, 1); seg(L, F + 24, R, F + 24, PALE, 0.6, 1); for (let n = 0; n < 36; n++) { const x = L + mod(n * 34 - scr * 2, R - L); seg(x, F + 17, x + 14, F + 17, PALE, 0.4, 1.1); }
      // 车杠和马身上的横木，全靠一根小插销连着
      const walking = go < 1 || (off > 0 && off < 1); horse(hx, Y, 1.3, walking ? now * 6 : 1.57); const yx = hx - 70, yy = jy - 2; path([[hx - 44, Y - 46], [yx, yy]]); ink(GOLD, 0.95, 2.4); ell(yx, yy, 5.5, 5.5); fill('#1a2747'); ink(GOLD, 1, 2);
      at(X, Y, 0, () => { g.scale(K1, K1); seg(10, -20, 50, lerp(-25, -1, fall), GOLD, 1, 2); ell(50, lerp(-25, -1, fall), 2.8, 2.8); fill('#1a2747'); ink(GOLD, 1, 1.2); path([[-22, -18], [20, -18], [22, -36], [16, -36], [14, -26], [-20, -26]]); g.closePath(); fill('#3a3524'); ink(GOLD, 0.95, 1); for (let q = -16; q < 14; q += 6) seg(q, -25, q, -19, GOLD, 0.5, 0.6); spokes(0, -13, 13, roll * 2, PALE, 1); }); light(X - 8, Y - 62, 8, LAMP, 1);
      const px = lerp(jx + 2, 228, fall), py = lerp(jy - 2, F + 12, fall ** 2); glow(px, py, 46, 46, GOLD, 0.7); at(px, py, fall * 1.35, () => { g.beginPath(); g.roundRect(-3.4, -13, 6.8, 26, 2.5); fill('#ffe29e'); ink(GOLD, 1, 1.4); seg(-7, -11, 7, -11, GOLD, 1, 3.4); }); ring(px, py, 21 + Math.sin(now * 2.4) * 1.5, fall > 0.5 ? RED : GOLD, 0.95, 1.6);
    },

    ages({ s, now }) {
      const VX = 338, VY = 92, H = VY + 2, three = cl(s / 3.6) * 3, far = ramp(s, 3.8, 7.6); sky(1); glow(VX, VY, 210 * far, 90 * far, GOLD, 0.6 * far); hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.6, R, H + n * n * 2.6, PALE, 0.11, 0.6);
      const zOf = (n) => 1 / (1 + 0.62 * n), pt = (o, z) => [VX + (214 + o - VX) * z, VY + (240 - VY) * z], near = (n) => cl(n < 3 ? three - n : (far * 44 - n) / 3), reach = lerp(zOf(cl(three - 0.6, 0, 3) + 0.3), 0.02, far);
      for (const [x, y, z] of [[-90, 190, 1.6], [-230, 160, 1.3], [-350, 200, 1.7], [420, 128, 0.7], [470, 170, 1.3], [580, 140, 1], [700, 190, 1.6]]) tree(x, y, z, now);
      // 礼像一束线，一代传一代：有几根在这里断了（灰），有几根从这里加进来（青），大多数一直往下传
      for (let m = 0; m < 9; m++) { const o = (m - 4) * 13, drop = m === 1 ? 1 : m === 6 ? 2 : 0, add = m === 3 ? 1 : m === 7 ? 2 : 0, z0 = add ? zOf(add) : 2.4, z1 = Math.max(reach, drop ? zOf(drop) : 0); if (z1 < z0) { const P = Array.from({ length: 12 }, (_, q) => pt(o, lerp(z0, z1, q / 11))); path(P); ink(add ? TEAL : GOLD, 0.95, 1.8); } if (drop && reach < zOf(drop)) { const [x, y] = pt(o, zOf(drop)); path(bez(x, y, x + 14, y - 6, x + 34, y + 12, 12)); ink(COLD, 1, 2); ell(x + 35, y + 13, 2.4, 2.4); fill(`rgba(${COLD},1)`); } if (add && reach < zOf(add)) { const [x, y] = pt(o, zOf(add)); path(bez(x + 46, y + 2, x + 20, y + 10, x, y, 12)); ink(TEAL, 1, 2); light(x + 46, y + 2, 2.6, TEAL, 1); } }
      for (let n = 44; n >= 0; n--) { const z = zOf(n), q = near(n), [x, y] = pt(-150, z); if (q < 0.01) continue; if (z > 0.075) { hall(x, y, 0.8 * z, q); glow(x, y - 26 * z, 50 * z, 40 * z, KING, 0.6 * q); light(x, y - 25 * z, 7.5 * z + 0.6, KING, q); } else light(x, y, 1.2, GOLD, q); }
      light(VX, VY, 3.4, GOLD, far); mat(350, 238, 18); sage(350, 224, 8, now); person(384, 232, 7, far);
    },

    alien({ s, now }) {
      const F = 222, go = ramp(s, 0.4, 3), k = ramp(s, 2.8, 5.4), X = lerp(118, 232, go); stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [500, 1.6], [620, 1.9], [750, 1.5]]);
      // 左边自家的祭桌空着、暗着；他端着东西，绕到别人家的祭桌前面去讨好
      home(66, F, 47, 82); desk(66, F - 22, 34, 22); for (const x of [52, 80]) { ring(x, F - 52, 8.5, ORA, 0.75, 1.7); glow(x, F - 52, 22, 22, ORA, 0.25); }
      home(312, F, 66, 98); desk(312, F - 26, 48, 26); for (const x of [290, 334]) { ring(x, F - 74, 11, COLD, 1, 2); ring(x, F - 74, 7, COLD, 0.6, 1); } for (let n = 0; n < 5; n++) if (k > n / 6) bowl(276 + n * 18, F - 26, 8, 0.95, 1, now);
      if (k > 0.01) { glow(X, F - 14, 80 * k, 70 * k, PINK, 0.7 * k); for (let m = 0; m < 5; m++) { const P = Array.from({ length: 30 }, (_, n) => { const u = n / 29; return [lerp(X, m % 2 ? 334 : 290, u), lerp(F - 14, F - 74, u) - Math.sin(Math.PI * u) * (14 + m * 11) + Math.sin(u * 13 - now * 3 + m) * 4 * Math.sin(Math.PI * u)]; }); path(part(P, k)); ink(PINK, 0.9, 1.5); flow(P, now + m * 0.7, k, PINK, 1, 2.4); } }
      const y = F - 12 + Math.sin(now * 3) ** 2 * 6 * k; light(X, y, 9, LAMP, 1); ell(X, y, 5, 5); fill('#0a1022'); ring(X, y, 15, PINK, 0.4 + 0.6 * k, 1.5); if (go < 0.99) for (const e of [-9, 9]) bowl(X + e, y - 14, 7, 0.9, 0, now);
    },

    brave({ s, now }) {
      const F = 222, a = ramp(s, 0, 1.4), b = ramp(s, 2.6, 5.6), T = 312, X = lerp(lerp(56, 200, a), 66, b), shake = Math.sin(now * 16) * 1.6 * ramp(s, 1.8, 2.6) * (1 - b); stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [490, 1.6], [620, 1.9], [750, 1.5]]);
      // 该做的事明明就在前面亮着，路也通；他看见了，走到半路又缩回来
      path([[L, F + 4], [R, F + 4], [R, F + 28], [L, F + 28]]); g.closePath(); fill('#26325a'); seg(L, F + 4, R, F + 4, PALE, 0.6, 1); seg(L, F + 28, R, F + 28, PALE, 0.6, 1); // 前面路上亮着一个空位，正好等他站进去
      glow(T, F + 6, 110, 90, GOLD, 0.8); { const q = g.createLinearGradient(0, 40, 0, F + 16); q.addColorStop(0, `rgba(${GOLD},0)`); q.addColorStop(1, `rgba(${GOLD},0.55)`); g.fillStyle = q; path([[T - 34, F + 16], [T - 24, 40], [T + 24, 40], [T + 34, F + 16]]); g.closePath(); g.fill(); } for (let n = 0; n < 3; n++) { ell(T, F + 16, 24 + n * 13 + Math.sin(now * 2) * 1.5, 7 + n * 4); ink(GOLD, 1 - n * 0.25, 2.2 - n * 0.4); } g.setLineDash([4, 4]); ring(T, F + 6, 12, '255,240,204', 1, 2); g.setLineDash([]); for (let n = 0; n < 9; n++) { const t = mod(now * 0.2 + n / 9, 1); ell(T + (RND[n][0] - 0.5) * 44, F + 8 - t * 150, 1.6, 1.6); fill(`rgba(255,226,158,${1 - t})`); }
      for (let x = 216; x < T - 46; x += 14) seg(x, F + 16, x + 7, F + 16, GOLD, 0.9, 2.2); seg(56, F + 16, lerp(56, 206, a), F + 16, LAMP, 0.7 - 0.35 * b, 1.6); if (a > 0.95) seg(210, F - 6, 210, F + 34, RED, ramp(s, 2, 3), 2.4);
      for (let n = 1; n < 6; n++) if (b > 0.02 && b < 0.98) { ell(X + n * 8, F + 8, 4 - n * 0.6, 4 - n * 0.6); fill(`rgba(${LAMP},${0.4 - n * 0.06})`); }
      light(X + shake, F + 8, lerp(10, 6, b), LAMP, 1 - 0.45 * b); heart(X + shake, F + 8, 10, a * (1 - b)); if (b > 0.5) ring(X, F + 8, 11, COLD, (b - 0.5) * 2, 1.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
