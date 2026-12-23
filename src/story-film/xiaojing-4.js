// 《孝经》第 4 章的画面：大臣穿的、说的、做的都照先王留下的规矩，才守得住祖先的宗庙。没有情节，只画经文说的关系。
// 卿大夫 = 嫩绿光，外面绕着父母给的橙线；天子、先王 = 紫；诸侯 = 青；祖先 = 橙；百姓 = 蓝白；合规矩 = 金光；不合规矩 = 红。
// 三样东西从头到尾同一个样子：衣服 = 一件交领长衣，一句话 = 一片写着墨记的竹简（先王的话就是写在竹简上留下来的），一件事 = 一对脚印。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, ORA, RED, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '在天子或诸侯手下办事的大臣', set: 'court', dur: 6.5, p: {} },
  { at: '合乎自己身份的衣服', set: 'robes', dur: 7.5, p: {} },
  { at: '不是先王留下的合乎礼法的话', set: 'slips', dur: 7.5, p: {} },
  { at: '不是先王所行的合乎道德的事', set: 'prints', dur: 8, p: {} },
  { at: '不合礼法的话不说', set: 'shut', dur: 7, p: {} },
  { at: '不合正道的事不做', set: 'fork', dur: 8, p: {} },
  { at: '句句都可以说', set: 'pick', dur: 8, p: {} },
  { at: '说的话就算传遍天下', set: 'words', dur: 8, p: {} },
  { at: '做的事就算传遍天下', set: 'deeds', dur: 8, p: {} },
  { at: '这三样都做好了', set: 'temple', dur: 8, p: {} },
  { at: '大概这就是卿、大夫的孝了', set: 'rite', dur: 8, p: {} },
  { at: '从早到晚不松懈', set: 'day', dur: 8, p: {} },
  { at: '一个人尽力', set: 'one', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const MIN = '168,232,96', LORD = '84,214,206', WOOD = '#4a3d3a', WOODLINE = '222,184,146';
const RND = (() => { const r = seeded(409); return Array.from({ length: 400 }, () => r()); })();
const TREES = [[-50, 1.7], [-140, 1.4], [-250, 1.8], [-370, 1.4], [452, 1.7], [544, 1.4], [652, 1.8], [772, 1.5]];
/** 天下的人家，越远越小：[x, y, 大小] */
const VILLAGE = (() => { const r = seeded(97), out = []; for (let t = 0; t < 9000 && out.length < 44; t++) { const k = r(), y = 140 + k * 118, x = L + r() * (R - L), z = lerp(0.3, 0.72, k); if (Math.hypot(x - 200, (y - 196) * 1.5) < 66 || (Math.abs(x - 200) < 62 && y > 180)) continue; if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.9) > 96 * lerp(0.62, 1.05, k))) out.push([x, y, z]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat } = props(K);
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const plain = (H) => { g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.4, R, H + n * n * 2.4, PALE, 0.13, 0.6); };
  /** 有品级的人：自己颜色的光，外面一层父母给的橙线 */
  const who = (x, y, r, now, c = MIN, a = 1) => { light(x, y, r * 1.5, c, a); const N = r > 4 ? 5 : 2; for (let n = 0; n < N; n++) { ell(x, y, r * 2.25, r * (0.55 + 0.5 * (n % 3)), (n * Math.PI) / N + now * 0.12); ink(ORA, 0.8 * a, r > 4 ? 1 : 0.7); } };
  /** 沿着一串点流过去的光 */
  const flow = (P, k, now, a = 0.85, w = 1.3, c = GOLD) => { if (k <= 0.03) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const [x, y] = P[Math.floor((((now * 0.25 + P[0][0] * 0.013) % 1) + 1) % 1 * (P.length - 1))]; light(x, y, 1.6, c, 0.95); } };
  /** 一句话：一片竹简，上面一行短短的墨记。(x, y) 是正中，rot 歪多少 */
  const word = (x, y, k, a = 1, rot = 0, on = 1) => { if (a <= 0.01) return; at(x, y, rot, () => dim(a, () => { g.beginPath(); g.roundRect(-4.6 * k, -17 * k, 9.2 * k, 34 * k, 1.5 * k); fill(on > 0.5 ? '#6b5a34' : '#2c3350'); ink(on > 0.5 ? GOLD : PALE, 0.95, 1.2); for (const [q, h] of [[-13, 4], [-7, 5.5], [0, 3.5], [5.5, 6]]) seg(0, q * k, 0, (q + h) * k, on > 0.5 ? '255,240,200' : PALE, 0.95, 2 * Math.sqrt(k)); })); };
  /** 说出口的声音：朝 dir 那边一圈圈传出去 */
  const say = (x, y, dir, a, now, far = 60) => { for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; g.beginPath(); g.arc(x, y, 16 + q * far, dir - 0.6, dir + 0.6); ink(GOLD, a * 0.8 * (1 - q), 1.3); } };
  /** 一只脚印，朝 rot 那边走 */
  const foot = (x, y, k, rot, a = 1, c = GOLD, full = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[3, 5.4, 3.3], [-5.4, 3.1, 2.5]]) { ell(dx * k, 0, rx * k, ry * k); if (full > 0.02) fill(`rgba(${c},${0.85 * a * full})`); ink(c, a, 1); } });
  /** 一件事：一前一后一对脚印 */
  const deed = (x, y, k, rot = 0, a = 1, c = GOLD, full = 1) => { const s = Math.sin(rot), q = Math.cos(rot); foot(x - 7 * k * q + 5 * k * s, y - 7 * k * s - 5 * k * q, k, rot, a, c, full); foot(x + 7 * k * q - 5 * k * s, y + 7 * k * s + 5 * k * q, k, rot, a, c, full); };
  /** 一件挂开的交领长衣，领口在 (x, y)。bands 几道花边；衣襟左边压右边 */
  const robe = (x, y, k, c, bands, a = 1, body = '#26315a') => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    path([[-9, 0], [-41, 9], [-45, 58], [-22, 62], [-16, 34], [-16, 46], [-27, 118], [27, 118], [16, 46], [16, 34], [22, 62], [45, 58], [41, 9], [9, 0], [0, 6]]); g.closePath(); fill(body); ink(c, 1, 1.6);
    for (const e of [-1, 1]) { seg(e * 44.4, 52, e * 22.6, 56, c, 0.95, 2.4); seg(e * 16, 34, e * 15, 14, c, 0.45, 0.8); for (let n = 0; n < 3; n++) { seg(e * (5 + n * 5), 52, e * (7 + n * 8), 110, c, 0.32, 0.7); seg(e * (22 + n * 6), 14 + n, e * (26 + n * 6), 50, c, 0.25, 0.7); } }
    path([[-9, 0], [6, 27]]); ink(c, 0.75, 2); path([[9, 0], [-9, 34], [-16, 41]]); ink(c, 1, 2.8);
    rect(-16, 41, 32, 7, '#3a3524', GOLD, 0.9, 0.9); rect(-4, 48, 8, 30, '#3a3524', GOLD, 0.8, 0.8);
    seg(-26.4, 113, 26.4, 113, c, 0.95, 2.6); for (let n = 0; n < bands; n++) { const Y = 105 - n * 7, w = 24.6 - n * 1.1; for (let q = -w; q < w - 3; q += 6) { if (Math.abs(q + 3) < 5 && Y < 82) continue; path([[q, Y], [q + 3, Y - 4], [q + 6, Y]]); ink(GOLD, 0.8, 0.9); } }
  }); });
  /** 摊开的竹简：一片一片，上面短短的墨记。on 从左到右亮到哪里 */
  const book = (x, y, w, h, on = 0, a = 1) => { const n = Math.floor(w / 9); for (let m = 0; m < n; m++) { const k = cl(on * (n + 1) - m); rect(x + m * 9, y - h, 7.6, h, '#4a4330', GOLD, a * 0.85, 0.8); for (let q = 0; q < Math.floor(h / 9) - 1; q++) if (RND[(m * 7 + q) % 400] > 0.12) seg(x + m * 9 + 3.8, y - h + 7 + q * 9, x + m * 9 + 3.8, y - h + 11 + q * 9 + RND[m + q * 3] * 2, k > 0.5 ? '255,236,186' : WOODLINE, 0.45 + 0.55 * k, 1.5 + k); } for (const q of [0.22, 0.78]) seg(x, y - h * q, x + n * 9, y - h * q, PALE, 0.7, 0.9); };
  /** 卷起来的一卷竹简，横放 */
  const roll = (x, y, k = 1, a = 1) => { g.beginPath(); g.roundRect(x - 15 * k, y - 8 * k, 30 * k, 8 * k, 3 * k); fill('#4a4330'); ink(GOLD, a, 1); for (let n = 1; n < 5; n++) seg(x - 13 * k, y - n * 1.6 * k, x + 13 * k, y - n * 1.6 * k, GOLD, a * 0.4, 0.5); for (const e of [-7, 7]) seg(x + e * k, y - 8 * k, x + e * k, y, RED, a * 0.9, 1.3); };
  const roof = (x, y, w, h) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.76, y - h * 0.24, x - w * 0.6, y - h); g.lineTo(x + w * 0.6, y - h); g.quadraticCurveTo(x + w * 0.76, y - h * 0.24, x + w, y); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); const N = Math.round(w / 6); for (let n = 1; n < N; n++) seg(lerp(x - w * 0.6, x + w * 0.6, n / N), y - h + 1, lerp(x - w * 0.97, x + w * 0.97, n / N), y - 1, PALE, 0.26, 0.6); seg(x - w * 0.62, y - h, x + w * 0.62, y - h, GOLD, 0.9, 2.2); };
  const lamp = (x, y, now, a = 1) => { seg(x, y, x, y - 44, GOLD, 0.95, 2); ell(x, y + 1, 10, 3.2); fill('#3a3524'); ink(GOLD, 0.9, 1); ell(x, y - 45, 9, 2.8); fill('#3a3524'); ink(GOLD, 0.95, 1); if (a > 0.02) { glow(x, y - 52, 60, 50, ORA, 0.5 * a); light(x, y - 52 + Math.sin(now * 7) * 0.4, 2.6, ORA, 0.95 * a); } };
  /** 剖开的一间大屋。F 地面，返回前先画好墙、柱、顶、地板 */
  const room = (now, F = 226, warm = 0.25) => {
    ground(F); rect(L, F - 44, R - L, 44, '#141d38', PALE, 0.7, 1.2); for (let y = F - 36, m = 0; y < F; y += 9, m++) { seg(L, y, R, y, PALE, 0.15, 0.6); for (let x = L + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 9, PALE, 0.1, 0.6); } for (const [x, k] of TREES) tree(x, F + 4, k, now);
    g.beginPath(); g.rect(14, 56, 372, F - 56); fill('#131b35'); glow(200, 150, 200, 110, ORA, warm); for (let y = 76; y < F; y += 16) seg(16, y, 384, y, PALE, 0.05, 0.6);
    for (const x of [14, 386]) { rect(x - 5, 58, 10, F - 58, '#2a3960', PALE, 0.8, 1); rect(x - 8, F - 6, 16, 6, '#2f3f6a', PALE, 0.8, 0.9); }
    rect(2, 50, 396, 13, '#26345a', GOLD, 0.8, 1.1); for (let n = 0; n < 24; n++) { const x = 10 + n * 16; path([[x, 61], [x + 4, 53], [x + 8, 61]]); ink(GOLD, 0.4, 0.8); } roof(200, 50, 232, 46);
    path([[8, F], [392, F], [426, 268], [-26, 268]]); g.closePath(); fill('#18223f'); ink(PALE, 0.6, 1); for (let n = 1; n < 12; n++) seg(lerp(8, 392, n / 12), F, lerp(-26, 426, n / 12), 268, PALE, 0.18, 0.6);
  };

  return {
    court({ s, now }) {
      const H = 150; sky(1); hills(H - 8, L, R, 1); plain(H - 6);
      for (const [x, k] of [[-40, 1.2], [-250, 1.3], [440, 1.2], [650, 1.3]]) tree(x, H + 4, k, now);
      // 左边天子的朝廷，右边诸侯的朝廷；各自的大臣站在台阶下面。宽屏两边还有别的国
      for (const [cx, c, t0] of [[102, KING, 0], [298, LORD, 0.7], [-150, LORD, 1.2], [550, LORD, 1.2], [-350, LORD, 1.5], [750, LORD, 1.5]]) {
        glow(cx, H - 30, 100, 64, c, 0.5); hall(cx, H + 6, 0.98); light(cx, H - 30, 6.4, c, 1);
        path([[cx - 13, H + 7], [cx + 13, H + 7], [cx + 24, 262], [cx - 24, 262]]); g.closePath(); fill('#1c2747'); ink(PALE, 0.45, 0.9);
        for (let row = 0; row < 3; row++) for (const e of [-1, 1]) { const t = ramp(s, t0 + 0.4 + row * 0.8, t0 + 1.5 + row * 0.8), y = 186 + row * 27, x = cx + e * (34 + row * 11); flow(bez(cx + e * 6, H - 26, cx + e * (20 + row * 6), H + 6, x, y - 8, 20), t, now, 0.7, 1.2, c); ell(x, y + 11 + row, 10 + row * 2, 2.6); ink(MIN, 0.3 + 0.4 * t, 1); who(x, y, 3.6 + row * 0.5, now, MIN, 0.25 + 0.75 * t); }
      }
    },

    robes({ s, now }) {
      const F = 226, on = ramp(s, 4, 6.4), walk = s < 3.9 ? lerp(-10, 200, cl(s / 3.8) + Math.sin(cl(s / 3.8) * TAU * 2) * 0.05) : 200; sky(0.9); room(now, F, 0.2);
      // 一根长杆，挂着各种身份的衣服：天子的、诸侯的、大臣的、再往下的
      for (const x of [30, 370]) seg(x, 84, x, F, WOODLINE, 0.95, 3); seg(24, 86, 376, 86, WOODLINE, 1, 3.4);
      [[62, KING, 4], [131, LORD, 3], [200, MIN, 2], [269, LAMP, 1], [338, PALE, 0]].forEach(([x, c, b], n) => {
        const mine = n === 2, drop = mine ? on * 12 : 0; if (mine && on > 0.02) { g.setLineDash?.([3, 4]); seg(x, 88, x, 92 + drop, GOLD, 0.8, 1.2); g.setLineDash?.([]); glow(x, 158, 90, 86, GOLD, 0.7 * on); }
        if (!mine) { seg(x, 86, x, 94, WOODLINE, 0.9, 1.4); path([[x - 28, 97], [x, 92], [x + 28, 97]]); ink(WOODLINE, 0.9, 1.4); }
        robe(x, 94 + drop, mine ? lerp(0.8, 0.95, on) : 0.76, c, b, mine ? 1 : lerp(0.85, 0.45, on), mine ? '#24452f' : '#202b50');
      });
      // 经过天子、诸侯的衣服都不拿，停在自己那一件下面，穿上
      for (let n = 0; n < 10; n++) { const x = 8 + n * 19; if (x < Math.max(walk - 10, on * 200)) { ell(x, 250, 1.6, 1.2); fill(`rgba(${MIN},0.75)`); } }
      who(walk, lerp(240, 172, on), 6.6, now); if (on > 0.02) for (let n = 0; n < 2; n++) { ell(200, 163, (60 + n * 8) * on, (70 + n * 8) * on); ink(GOLD, on * (0.9 - n * 0.4), 1.6 - n * 0.6); }
    },

    slips({ s, now }) {
      const F = 226, left = ramp(s, 0, 2), read = ramp(s, 1.4, 4.4), out = ramp(s, 4, 6.8); sky(0.9); room(now, F, 0.25);
      // 先王一代一代留下来的话，写在竹简上
      [[52, 84], [92, 78], [132, 78], [172, 84]].forEach(([x, y], n) => { light(x, y, 5.6, KING, 1); ring(x, y, 10, KING, 0.7, 1); for (let q = 0; q < 6; q++) { const v = (now * 0.3 + q / 6 + n * 0.13) % 1; ell(x + Math.sin(v * 9 + n) * 2, lerp(y + 12, 148, v), 1.7, 1.7); fill(`rgba(${KING},${0.95 * Math.sin(Math.PI * v) * left})`); } });
      glow(112, 180, 130, 70, GOLD, 0.35 + 0.35 * read); rect(20, 214, 186, 7, WOOD, WOODLINE, 0.95, 1.1); for (const x of [28, 198]) seg(x, 221, x, 244, WOODLINE, 0.95, 3); book(32, 213, 162, 62, read);
      for (let n = 0; n < 4; n++) flow(bez(60 + n * 40, 158, 190, 118 + n * 10, 236, 206 + n * 3, 24), ramp(s, 1.8 + n * 0.5, 3.2 + n * 0.5), now, 0.85, 1.3);
      mat(246, 242, 28); who(246, 214, 7.2, now); // 从他口里出来的，就是那几句
      say(246, 206, -0.12, out, now, 110); for (let n = 0; n < 3; n++) { const q = cl(out * 3 - n); word(lerp(262, 288 + n * 33, q), 200, 1.12, q); }
    },

    prints({ s, now }) {
      const H = 118, k = cl(s / 7.2) * 0.74, P = bez(40, 262, 330, 236, 226, 128, 60), Q = (t) => { const i = cl(t) * 60, n = Math.min(59, Math.floor(i)), f = i - n; return [lerp(P[n][0], P[n + 1][0], f), lerp(P[n][1], P[n + 1][1], f)]; };
      sky(1); hills(H, L, R, 1); plain(H); for (const [x, y, z] of [[20, 140, 0.7], [70, 160, 1], [330, 150, 0.9], [382, 196, 1.5], [-60, 180, 1.4], [-170, 150, 1], [-290, 190, 1.6], [-380, 150, 1], [470, 160, 1.1], [570, 200, 1.7], [680, 150, 1], [780, 190, 1.6]]) tree(x, y, z, now);
      // 先王走在很前面，脚印一步一步留在地上；他照着踩，一步不岔出去
      glow(226, 112, 70, 50, KING, 0.75); for (const [x, y, r] of [[226, 112, 5], [244, 107, 3.6], [212, 105, 3]]) light(x, y, r, KING, 1);
      for (let n = 0; n < 15; n++) { const t = 1 - (1 - n / 15) ** 1.12, [x, y] = Q(t), [x1, y1] = Q(t + 0.03), rot = Math.atan2(y1 - y, x1 - x), z = lerp(1.75, 0.42, t), e = n % 2 ? 1 : -1, done = cl((k - t) * 26 + 1); foot(x - Math.sin(rot) * 9 * z * e, y + Math.cos(rot) * 6 * z * e, z, rot, 0.95, GOLD, 0.12 + 0.88 * done); if (done > 0.5) glow(x, y, 26 * z, 16 * z, GOLD, 0.45); }
      const [x, y] = Q(k), z = lerp(1, 0.6, k); who(x, y - 13 * z - Math.abs(Math.sin(cl(s / 7.2) * 34)) * 3.5 * z, 7.4 * z, now);
    },

    shut({ s, now }) {
      const F = 214, out = ramp(s, 0.3, 1.7) * (1 - 0.62 * ramp(s, 2.6, 4.6)), hold = ramp(s, 2, 3.8), ok = ramp(s, 4.4, 6.6), X = 200, Y = 168; sky(0.95); hills(F - 10, L, R, 1); ground(F);
      for (const [x, z] of [[74, 1.1], [326, 1.1], [-70, 1.2], [-200, 1], [-330, 1.2], [470, 1.2], [600, 1], [730, 1.2]]) hut(x, F + 4, z, 0.35 + 0.65 * ok); for (const [x, k] of [[14, 1.3], [386, 1.4], [-134, 1.7], [-265, 1.4], [535, 1.7], [665, 1.4]]) tree(x, F + 4, k, now);
      for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, j = Math.floor(n / 2), x = X + e * (64 + j * 34 + RND[n] * 10), y = 236 + RND[n + 20] * 14; light(x, y, 4.2, LAMP, 0.6 + 0.4 * ok); }
      // 一句不合礼法的话，到了嘴边：锯齿一样的红弧。金圈合上，关在里面，没有出去
      glow(X, Y, 130, 100, RED, 0.4 * out * (1 - hold)); glow(X, Y, 110, 90, GOLD, 0.5 * hold);
      const lim = lerp(120, 37, hold); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const r = Math.min(lim - (2 - n) * 7, 17 + (n * 24 + 14) * out); if (r < 14) continue; g.beginPath(); for (let q = 0; q <= 16; q++) { const a = (e > 0 ? 0 : Math.PI) + lerp(-0.8, 0.8, q / 16), z = r + (q % 2 ? 3 : -3) + Math.sin(now * 9 + q) * 0.8; g.lineTo(X + Math.cos(a) * z, Y + Math.sin(a) * z); } ink(RED, cl(out * 3) * (1 - n * 0.15), 1.9); }
      for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(X, Y, 46 + n * 7, -Math.PI / 2 - Math.PI * hold, -Math.PI / 2 + Math.PI * hold); ink(GOLD, hold > 0.01 ? 1 - n * 0.5 : 0, 2.8 - n * 1.4); }
      mat(X, 236, 32); who(X, Y, 6.8, now);
    },

    fork({ s, now }) {
      const H = 122, w = (y) => 4 + (y - H) * 0.27, k = cl(s / 7), y = lerp(258, 156, k); sky(1); hills(H, L, R, 1); plain(H); glow(200, H - 4, 120, 60, GOLD, 0.7); hall(200, H + 3, 0.4);
      // 三条岔路，弯进长刺的地方；走过一条，就暗下去一条
      for (const [y0, e, x1, y1] of [[232, -1, 34, 176], [200, 1, 356, 164], [168, -1, 92, 137]]) { const past = cl((y0 - y) / 16 + 0.5), z = w(y0) / 34, P = bez(200 + e * w(y0) * 0.8, y0, 200 + e * (w(y0) + 60 * z), y0 - 4, x1, y1, 24); dim(1 - 0.55 * past, () => {
        path(P); ink('70,84,128', 1, 17 * z); path(P); ink('38,48,84', 1, 14 * z); g.setLineDash?.([5, 5]); path(P); ink(RED, 0.9, 1.4); g.setLineDash?.([]);
        glow(x1, y1, 50 * z + 14, 34 * z + 10, RED, 0.45); for (let m = 0; m < 4; m++) { const B = bez(x1 + (m - 1.5) * 17 * z, y1 + 9 * z, x1 + (m - 1.5) * 26 * z, y1 - 26 * z, x1 + (m - 1.5) * 12 * z + e * 15 * z, y1 - 36 * z, 12); path(B); ink('176,120,150', 1, 1.7); for (let q = 1; q < 12; q += 2) { const [a, b] = B[q]; seg(a, b, a + (q % 4 === 1 ? 7 : -7) * z, b - 4 * z, RED, 1, 1.3); } } }); }
      path([[200 - w(H), H], [200 + w(H), H], [200 + w(310), 310], [200 - w(310), 310]]); g.closePath(); fill('#2a3764'); ink(GOLD, 0.95, 1.6); for (let n = 1; n < 9; n++) { const q = H + n * n * 2.4; seg(200 - w(q), q, 200 + w(q), q, PALE, 0.16, 0.7); }
      for (let n = 0; n < 13; n++) { const q = 266 - n * 10.4 + n * n * 0.12; if (q > y + 4) { const z = w(q) / 34; foot(200 + (n % 2 ? 1 : -1) * 7 * z, q, 0.62 * z, -Math.PI / 2, 0.95); } }
      const z = lerp(1.05, 0.62, k); glow(200, y - 8, 50, 40, GOLD, 0.5); who(200, y - 9 * z, 7 * z, now);
    },

    pick({ s, now }) {
      const k = cl(s / 6.2); sky(1); hills(226, L, R, 0.9); ground(232); for (const [x, q] of TREES) tree(x, 236, q, now);
      // 上面一架是话，下面一架是事。圈子一格一格挑过去，没有一件要拿掉
      const X = (n) => 62 + n * 46, ROWS = [[92, 0], [168, 1]]; glow(200, 130, 230, 110, GOLD, 0.15 + 0.35 * k);
      for (const x of [30, 370]) rect(x - 4, 44, 8, 190, WOOD, WOODLINE, 0.95, 1.1); rect(22, 38, 356, 8, WOOD, WOODLINE, 0.95, 1.1);
      for (const [y, row] of ROWS) { rect(34, y + 26, 332, 6, WOOD, WOODLINE, 0.95, 1.1); const pos = cl(k * 2 - row) * 7.9 - 0.6; for (let n = 0; n < 7; n++) { const on = cl((pos - n) * 2.4 + 0.9), z = 1 + 0.12 * Math.sin(Math.PI * cl(pos - n + 0.5)); glow(X(n), y, 30, 30, GOLD, 0.45 * on); if (row) deed(X(n), y + 6, 1.05 * z, -0.5, 0.4 + 0.6 * on, on > 0.5 ? GOLD : PALE, on); else word(X(n), y + 5, 1.08 * z, 0.45 + 0.55 * on, 0, on); }
        const a = Math.min(cl(k * 2 - row + 0.2) * 5, (7.2 - pos) * 2); if (a > 0.02 && k * 2 >= row) { g.setLineDash?.([5, 4]); ring(62 + pos * 46, y + 3, 22, LAMP, cl(a), 1.8); g.setLineDash?.([]); } }
      glow(200, 243, 80, 50, GOLD, 0.7 * ramp(s, 6, 7.4)); mat(200, 260, 28); who(200, 243, 6.6, now);
    },

    words({ s, now }) {
      const H = 126, X = 200, Y = 200, W = 760 * ramp(s, 0.5, 7) ** 1.3; sky(1); hills(H, L, R, 1); plain(H); glow(X, Y, 80 + W, 50 + W * 0.3, GOLD, 0.35);
      g.save(); g.beginPath(); g.rect(L, H, R - L, 500); g.clip(); for (let n = 0; n < 9; n++) { const r = ((n / 9 + now * 0.03) % 1) * 720; if (r > 20 && r < W) { ell(X, Y, r, r * 0.42); ink(GOLD, 0.62 * (1 - r / 900), 1.2); } } if (W > 14) { ell(X, Y, W, W * 0.42); ink(GOLD, 0.85, 2); } g.restore();
      // 传到哪一家，还是原来那一句，一道弧都没有走样
      VILLAGE.forEach(([x, y, z]) => { const on = cl((W - Math.hypot(x - X, (y - Y) / 0.42)) / 50); hut(x, y, z, on, 0.6 + 0.4 * on); light(x + 6 * z, y + 14 * z, 4 * z + 0.7, LAMP, 0.5 + 0.5 * on); if (on > 0.02) { const q = 0.34 + z * 0.55; word(x - 44 * z, y - 17 * q + 4 * z - 12 * (1 - on), q, on); }; });
      mat(X, Y + 22, 28); who(X, Y - 2, 7.2, now); word(X, Y - 38, 1, ramp(s, 0, 0.8));
    },

    deeds({ s, now }) {
      const H = 112, Y = (x) => 196 + Math.sin(x * 0.0155 + 0.4) * 24, k = ramp(s, 0, 7), X = lerp(14, 236, k), far = X + 640 * ramp(s, 4.2, 7.6); sky(1); hills(H, L, R, 1); plain(H);
      const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, Y(x)]); path(pts); ink(PALE, 0.7, 25); path(pts); ink('38,50,90', 1, 22);
      // 他走过的每个村子，门前的人都亮起来，没有一个红的
      for (let n = -9; n < 17; n++) { const x = 24 + n * 50 + RND[n + 30] * 12, up = n % 2 === 0, y = Y(x) + (up ? -26 : 48), z = up ? 0.62 : 0.8, on = cl((far - x) / 30 + 0.4); hut(x, y, z, on, 0.6 + 0.4 * on); for (const e of [0, 1, 2]) { if (e === 2 && n % 3) continue; const a = x + (n % 4 < 2 ? 1 : -1) * (z * 26 + 7 + e * 11), b = y + 1 + ((e + n) % 2 ? 5 : -1); light(a, b, 2.9, LAMP, 0.5 + 0.5 * on); ring(a, b, 5.4, GOLD, 0.9 * on, 1.1); } glow(x, y - 8, 46, 30, GOLD, 0.35 * on); }
      for (let x = L + 6, n = 0; x < X - 9; x += 15, n++) foot(x, Y(x) + (n % 2 ? 5 : -5), 0.9, Math.atan2(Y(x + 4) - Y(x), 4), 0.95);
      if (far > X + 4) { path(pts.filter(([x]) => x > X && x < far)); ink(GOLD, 0.8, 2); }
      glow(X, Y(X), 56, 44, GOLD, 0.6); who(X, Y(X) - 6, 7, now);
    },

    temple({ s, now }) {
      const G = 176, t = [0, 1, 2].map((n) => ramp(s, 0.2 + n * 1, 1.4 + n * 1)), k = ramp(s, 3.4, 7); sky(1); hills(G - 14, L, R, 1); ground(G - 6);
      rect(L, G - 40, R - L, 34, '#141d38', PALE, 0.75, 1.2); seg(L, G - 44, R, G - 44, GOLD, 0.45, 1.6); for (let y = G - 33, m = 0; y < G - 8; y += 8, m++) { seg(L, y, R, y, PALE, 0.15, 0.6); for (let x = L + (m % 2) * 12; x < R; x += 24) seg(x, y, x, y + 8, PALE, 0.11, 0.6); }
      for (const [x, z] of [[62, 1.5], [338, 1.5], [12, 1.8], [388, 1.8], ...TREES]) tree(x, G - 2, z, now);
      // 供着祖先的屋子：里面一排橙光
      glow(200, G - 40, 150, 84, ORA, 0.3 + 0.35 * k); hall(200, G, 1.12); for (let n = -2; n <= 2; n++) { rect(200 + n * 17 - 3, G - 38, 6, 15, WOOD, WOODLINE, 0.95, 0.9); light(200 + n * 17, G - 47, 3.8, ORA, 0.55 + 0.45 * k); }
      // 三样各出一道金线，合起来把宗庙围住
      [[78, 88], [200, 200], [322, 312]].forEach(([x, x1], n) => { ell(x, 238, 38, 25); g.globalAlpha = 0.9; fill('#0d1530'); g.globalAlpha = 1; ink(GOLD, 0.3 + 0.7 * t[n], 1.6); glow(x, 238, 50, 34, GOLD, 0.5 * t[n]); flow([[x, 213], [lerp(x, x1, 0.5), 199], [x1, G + (n === 1 ? 15 : 8)]], cl(t[n] * 1.3 - 0.3), now, 0.95, 1.8); });
      robe(78, 217, 0.35, MIN, 2, 0.35 + 0.65 * t[0], '#24452f'); word(200, 238, 1.05, 0.35 + 0.65 * t[1], 0.12); deed(322, 238, 1.2, -0.4, 0.35 + 0.65 * t[2]);
      for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(200, G + 2, 122 + n * 9, 13 + n * 4, 0, Math.PI / 2 - Math.PI * k, Math.PI / 2 + Math.PI * k); ink(GOLD, k * (1 - n * 0.45), 2 - n * 0.7); for (const e of [-1, 1]) { path(part(bez(200 + e * (122 + n * 9), G, 200 + e * (130 + n * 9), 34 - n * 10, 200, 34 - n * 10, 26), k)); ink(GOLD, k * (0.95 - n * 0.45), 1.8 - n * 0.6); } }
    },

    rite({ s, now }) {
      const F = 226; sky(0.9); room(now, F, 0.3); lamp(40, F + 6, now); lamp(360, F + 6, now);
      // 一层一层供着祖先的木牌，越往上越远。热饭端上来，热气升上去，一代一代都亮了
      const ROWS = [[172, 3, 48, 5.2], [136, 4, 42, 4.3], [103, 5, 36, 3.5]]; glow(200, 130, 150, 90, ORA, 0.05 + 0.6 * ramp(s, 2, 6));
      ROWS.forEach(([y, m, gap, r], row) => { const on = ramp(s, 2 + row * 1.3, 3.4 + row * 1.3), w = (m * gap) / 2 + 8 - row * 2; rect(200 - w, y, w * 2, 6, WOOD, WOODLINE, 0.95, 1); for (let n = 0; n < m; n++) { const x = 200 + (n - (m - 1) / 2) * gap; g.beginPath(); g.moveTo(x - r * 1.3, y); g.lineTo(x - r * 1.3, y - r * 2.8); g.quadraticCurveTo(x, y - r * 4.2, x + r * 1.3, y - r * 2.8); g.lineTo(x + r * 1.3, y); g.closePath(); fill('#5a4238'); ink(WOODLINE, 0.95, 1); light(x, y - r * 1.8, r * 0.8, ORA, 0.1 + 0.9 * on); glow(x, y - r * 1.8, 22, 22, ORA, 0.6 * on); if (n && on > 0.02) seg(x - gap + r * 1.6, y - r * 1.8, x - r * 1.6, y - r * 1.8, ORA, 0.55 * on, 1); } });
      rect(122, 208, 156, 6, WOOD, GOLD, 0.95, 1.2); for (const x of [130, 270]) seg(x, 214, x, 234, GOLD, 0.95, 2.6);
      [150, 200, 250].forEach((x, n) => { const t = ramp(s, 0.2 + n * 0.5, 1.2 + n * 0.5), y = 208 + (1 - t) * 26; dim(t, () => { if (n === 1) { for (const e of [-9, 0, 9]) seg(x + e, y - 7, x + e, y, GOLD, 1, 2.4); g.beginPath(); g.moveTo(x - 16, y - 20); g.quadraticCurveTo(x - 15, y - 5, x, y - 5); g.quadraticCurveTo(x + 15, y - 5, x + 16, y - 20); g.closePath(); fill('#3a5148'); ink(GOLD, 1, 1.3); for (const e of [-1, 1]) { g.beginPath(); g.arc(x + e * 13, y - 23, 3.4, 0, TAU); ink(GOLD, 1, 1.4); } } else { g.beginPath(); g.moveTo(x - 13, y - 13); g.quadraticCurveTo(x - 9, y - 4, x, y - 4); g.quadraticCurveTo(x + 9, y - 4, x + 13, y - 13); g.closePath(); fill('#5b4334'); ink(ORA, 1, 1.3); seg(x, y - 4, x, y, ORA, 1, 4); } });
        for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q < 22; q++) g.lineTo(x + e * 4 + Math.sin(q * 0.7 + now * 2 + e + n) * 2, y - 24 - q * 3.4 * t * ramp(s, 1, 5)); ink(LAMP, 0.6 * t, 1); } });
      const y = lerp(236, 248, ramp(s, 1.4, 3)); mat(200, 260, 32); who(200, y, 6.8, now); for (let n = 0; n < 2; n++) { ell(200, 261, 44 + n * 9, 9 + n * 3); ink(GOLD, ramp(s, 2, 4) * (0.9 - n * 0.4), 1.5); }
    },

    day({ s, now }) {
      const F = 222, t = cl(s / 7.4), night = ramp(t, 0.72, 0.95), sun = cl(t / 0.8); sky(cl(1 - Math.sin(Math.PI * cl(t / 0.85)) * 0.95)); dawn(0.25 + 0.6 * Math.sin(Math.PI * cl(t / 0.9 + 0.05)) - 0.25 * night);
      // 太阳从东边升起，从西边落下，月亮上来；他一直在做
      { const a = Math.PI * (1.06 + sun * 0.9), x = 200 + Math.cos(a) * 178, y = 196 + Math.sin(a) * 178; if (night < 0.95) dim(1 - night, () => { glow(x, y, 90, 90, ORA, 0.7); ell(x, y, 15, 15); fill('#ffd79a'); ink(GOLD, 1, 1.4); for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU + now * 0.1; seg(x + Math.cos(q) * 20, y + Math.sin(q) * 20, x + Math.cos(q) * 27, y + Math.sin(q) * 27, GOLD, 0.9, 1.4); } }); moon(76, lerp(100, 52, night), night); }
      hills(F - 14, L, R, 1); ground(F); for (const [x, k] of [[34, 1.5], [-40, 1.8], ...TREES.slice(1)]) tree(x, F + 4, k, now);
      // 敞开的屋子
      glow(226, 180, 150, 80, ORA, 0.2 + 0.5 * night); rect(94, F - 4, 270, 10, '#26345a', PALE, 0.95, 1.1); rect(108, 116, 242, F - 120, 'rgba(14,20,42,0.82)', PALE, 0.4, 0.8); for (const x of [108, 350]) rect(x - 4, 114, 8, F - 118, '#2a3960', PALE, 0.95, 1.1); roof(229, 116, 156, 44);
      lamp(330, F - 4, now, 0.15 + 0.85 * night); const N = 9, done = Math.min(N, t * (N + 0.4)), pos = (n, side) => side ? [282 + ((n % 3) - 1) * 1.5 + (n > 5 ? 0 : 0), F - 6 - n * 8.4] : [140, F - 6 - (N - 1 - n) * 8.4];
      rect(178, F - 26, 74, 5, WOOD, WOODLINE, 0.95, 1.1); for (const x of [184, 246]) seg(x, F - 21, x, F - 5, WOODLINE, 0.95, 2.4);
      for (let n = 0; n < N; n++) { const q = ease(cl(done - n)), [a, b] = pos(n, 0), [c, d] = pos(n, 1); roll(lerp(a, c, q), lerp(b, d, q) - Math.sin(Math.PI * q) * 24, 1); }
      const busy = Math.sin(now * 3) * 2; glow(215, F - 42, 50, 40, GOLD, 0.6); who(215 + busy, F - 41, 7, now);
      for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(200, 196, 178 + n * 5, Math.PI * 1.06, Math.PI * (1.06 + 0.9 * sun)); ink(GOLD, 0.42 - n * 0.2, 1.1); }
    },

    one({ s, now }) {
      const H = 134, k = ramp(s, 0.2, 3.4), give = ramp(s, 2.6, 6); sky(1); hills(H - 6, L, R, 1); plain(H); glow(200, 92, 190, 100, KING, 0.55 + 0.2 * give);
      rect(L, H - 26, R - L, 28, '#141d38', PALE, 0.7, 1.1); for (let y = H - 19; y < H; y += 7) seg(L, y, R, y, PALE, 0.16, 0.5); for (const x of [-90, -230, -360, 490, 630, 760]) hall(x, H + 2, 0.6);
      for (const [w, y, h] of [[122, H + 22, 13], [108, H + 9, 13]]) { rect(200 - w, y - h, w * 2, h, '#22305a'); for (let q = -w + 8; q < w; q += 12) seg(200 + q, y - h + 3, 200 + q, y - 2, PALE, 0.22, 0.6); } for (let n = 0; n < 6; n++) seg(178, H - 1 + n * 4.2, 222, H - 1 + n * 4.2, GOLD, 0.8, 1.1);
      hall(200, H - 4, 1.12); const KX = 200, KY = H - 46; for (let n = 0; n < 3; n++) ring(KX, KY, 15 + n * 8 + Math.sin(now * 1.4 + n), KING, give * (0.95 - n * 0.27), 1.4); light(KX, KY, lerp(6.5, 9, give), KING, 1);
      // 别的大臣站在两旁；他一步步走上前，把力气都送到台上那一个人那里
      for (const e of [-1, 1]) for (let n = 0; n < 13; n++) who(200 + e * (92 + n * 38), 186 + (n % 2) * 24 + RND[n + (e > 0 ? 20 : 0)] * 8, 3.6, now, MIN, 0.5);
      path([[178, H + 22], [222, H + 22], [250, 310], [150, 310]]); g.closePath(); fill('#26325a'); ink(PALE, 0.7, 1.1); for (let n = 0; n < 7; n++) { const q = 278 - n * 9.5; if (q > lerp(282, 214, k) + 14) foot(200 + (n % 2 ? 9 : -9), q, 0.62, -Math.PI / 2, 0.95); }
      const y = lerp(282, 214, k); path([[200, y], [200, lerp(y, KY, give)]]); ink(GOLD, 0.35 * give, 16); path([[200, y], [200, lerp(y, KY, give)]]); ink('255,236,186', 0.95 * give, 3.4);
      for (let n = 0; n < 7; n++) { const v = (now * 0.35 + n / 7) % 1; light(200 + Math.sin(n * 2.4) * 6, lerp(y - 8, KY + 8, v), 2.2, GOLD, give * Math.sin(Math.PI * v)); }
      light(KX, KY, lerp(6.5, 10, give), KING, 1); glow(200, y, 60, 46, GOLD, 0.65); who(200, y, 7.8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
