// 《道德经》第 5 章的画面：祭祀用的草狗、来了又去的万物、一视同仁的圣人、空着的风箱、说多了就说尽的话。没有情节，只画经文举的东西。
// 和第 1、2、3、4、8、11 章同一套说法：看得见的东西 = 蓝白线，空着的地方 = 金光；圣人（照着道做事的人）是金光，百姓是蓝白光；风是蓝白线。
// 这一章自己的说法：草狗和「时候过了」的东西 = 草黄色的线；火（祭台的灯、炉火）= 暖橙色。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '恭恭敬敬地摆上去', set: 'altar', dur: 7, p: { made: 1, lit: 1 } },
  { at: '丢在一边', set: 'altar', dur: 7, p: { made: 1, lit: 0, off: 1 } },
  { at: '把万物当作刍狗', set: 'world', dur: 8, p: { turn: 1 } },
  { at: '把百姓当作刍狗', set: 'world', dur: 8, p: { turn: 1, folk: 1 } },
  { at: '一只皮袋子', set: 'bellows', dur: 7, p: { show: 1 } },
  { at: '不就像一个风箱吗', set: 'between', dur: 8, p: { wide: 1 } },
  { at: '却不会穷尽', set: 'pump', dur: 7, p: { cut: 1 } },
  { at: '越拉动', set: 'pump', dur: 8, p: { cut: 1, go: 1 } },
  { at: '走到尽头', set: 'talk', dur: 7.5, p: { spent: 1 } },
  { at: '守住内心的虚静', set: 'talk', dur: 8, p: { spent: 1, keep: 1 } },
];
// 起始样子：pump 是换过布景再回到风箱，一开始风箱就在（不重新画出来）；talk 一开始话正说得多（spent 0），演的是它说尽
const START = { altar: { made: 0, lit: 0, off: 0 }, world: { turn: 0, folk: 0 }, bellows: { show: 0 }, between: { wide: 0 }, pump: { cut: 0, go: 0 }, talk: { spent: 0, keep: 0 } };

const BODY = '#18233f', LAND = '#111a33', WOOD = '#22304f', HIDE = '#4a392f', HIDELINE = '222,186,152', STRAW = '226,200,134', HUSK = '66,54,34', FLAME = '255,188,128', EMBER = '232,120,88';

// 万物：[哪一种, x, 离地多高, 大小]。中间几样一定看得见，两边的给宽屏
const THINGS = [
  ['tree', 30, 0, 1.3], ['house', 92, 0, 1.2], ['jar', 150, 0, 1.25], ['hill', 232, 0, 1.05], ['tree', 318, 0, 1.25], ['jar', 430, 0, 1.1], ['bird', 150, 88, 1.2], ['bird', 298, 106, 1.05],
  ['hill', -72, 0, 1.2], ['tree', -178, 0, 1.3], ['jar', -228, 0, 1.2], ['house', -292, 0, 1.2], ['hill', -384, 0, 1.25], ['bird', -120, 96, 1.2], ['bird', -300, 84, 1],
  ['house', 492, 0, 1.2], ['hill', 588, 0, 1.1], ['tree', 652, 0, 1.3], ['jar', 702, 0, 1.2], ['house', 764, 0, 1.2], ['bird', 540, 98, 1.2], ['bird', 704, 86, 1],
].map((t, n) => [...t, n]);
// 每一样走到一生的哪里（0 刚来，1 去了）：中间几样错开，任何时候都有刚来的、正在的、要去的
const OFF = (() => { const q = seeded(271), out = [0.3, 0.72, 0.06, 0.4, 0.58, 0.14, 0.5, 0.86]; while (out.length < THINGS.length) out.push(q()); return out; })();
const PERIOD = { hill: 30, tree: 15, house: 19, jar: 12, bird: 9 };
const TUFTS = (() => { const q = seeded(91), out = []; for (let x = L; x < R; x += 8 + q() * 15) out.push([x, 3 + q() * 4.5, q() * 9]); return out; })();
const FOLK = (() => { const q = seeded(613), out = []; for (let t = 0; t < 4000 && out.length < 60; t++) { const x = L + q() * (R - L), y = 212 + q() * 38; if (Math.hypot(x - 200, (y - 230) * 1.6) < 46 || (x > 318 && x < 410 && y < 228) || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.7) < 40)) continue; out.push([x, y, q() * 9]); } return out; })();
const STRAY = (() => { const q = seeded(45); return Array.from({ length: 9 }, () => [(q() - 0.5) * 110, q() * 9 - 2, (q() - 0.5) * 1.2, 5 + q() * 6]); })();
const RAYS = (() => { const q = seeded(929), N = 21; return Array.from({ length: N }, (_, n) => [Math.PI + 0.16 + ((n + (q() - 0.5) * 0.5) / (N - 1)) * (Math.PI - 0.32), 78 + q() * 70, q() * 9, q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  /** 没有边的光 */
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c === GOLD ? '255,226,158' : c},${cl(0.9 * a)})`); q.addColorStop(0.3, `rgba(${c},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const band = (x, y, r, a, wide = 4) => { g.save(); g.translate(x, y); g.scale(wide, 1); haze(0, 0, r, a); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const tufts = (y, half, skip = () => false) => { for (const [x, h, t] of TUFTS) { if (Math.abs(x - 200) > half + 8 || skip(x)) continue; for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 1.5, y - h * 0.6, x + d * 3, y - h); ink(PALE, 0.45, 0.7); } } };
  /** 空着的地方：一团金光，慢慢呼吸 */
  const air = (x, y, rx, ry, a, now) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const k = a * (0.88 + 0.12 * Math.sin(now * 1.6)), q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(255,226,158,${0.95 * k})`); q.addColorStop(0.55, `rgba(${GOLD},${0.6 * k})`); q.addColorStop(1, `rgba(${GOLD},${0.14 * k})`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
  let ph = 1.1, was = 0;
  const stroke = (now, v) => { ph += cl(now - was, 0, 0.1) * v; was = now; return ph; };

  // ── 草狗：一捆一捆的草扎起来。脚在 y = 0，头朝右。made 扎好了多少 ──
  const bundle = (x1, y1, x2, y2, w, n, k, a, sd, splay = 0) => {
    if (k <= 0.01 || a <= 0.01) return;
    const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k), d = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / d, ny = (x2 - x1) / d;
    path([[x1, y1], [ex, ey]]); ink(HUSK, a, w);
    for (let i = 0; i < n; i++) { const o = (n > 1 ? i / (n - 1) - 0.5 : 0) * w * 0.84, j = Math.sin(sd * 7.3 + i * 2.1) * 0.6, e = o * (1 + splay) + j; seg(x1 + nx * o, y1 + ny * o, ex + nx * e, ey + ny * e, STRAW, a * (0.62 + 0.33 * Math.sin(sd + i * 1.7) ** 2), 0.75); }
  };
  const dog = (made = 1, a = 1) => {
    const m = (p, q) => ramp(made, p, q), legs = [[-22, -25, 1], [-15, -13, 2], [13, 11, 3], [20, 23, 4]];
    for (const [x1, x2, sd] of legs) bundle(x1, -22, x2, 0, 5, 4, m(0.2, 0.55), a, sd, 0.7);
    bundle(-24, -27, -38, -43, 4, 4, m(0.7, 0.95), a, 5, 1.3);
    bundle(-26, -26, 22, -28, 14, 9, m(0, 0.35), a, 6);
    bundle(17, -30, 29, -47, 9, 6, m(0.4, 0.7), a, 7);
    bundle(25, -47, 45, -41, 8, 5, m(0.55, 0.85), a, 8, -0.45);
    bundle(28, -50, 24, -60, 2.6, 2, m(0.75, 0.95), a, 9); bundle(32, -51, 34, -61, 2.6, 2, m(0.75, 0.95), a, 10);
    const t = m(0.85, 1) * a; if (t <= 0.01) return; // 扎草的绳
    for (const x of [-16, -2, 12]) seg(x, -34, x + 1, -19.5, PALE, 0.9 * t, 1.5);
    seg(19.3, -41.1, 26.7, -35.9, PALE, 0.9 * t, 1.4); seg(38.2, -47.4, 35.8, -39.6, PALE, 0.9 * t, 1.3);
    for (const [x1, x2] of legs) { const x = lerp(x1, x2, 0.72); seg(x - 2.8, -6, x + 2.8, -6, PALE, 0.85 * t, 1.2); }
  };

  // ── 万物 ──
  const SHAPES = {
    hill: () => { path([[-62, 0], [-34, -30], [-22, -23], [0, -52], [20, -28], [32, -35], [62, 0]]); g.closePath(); },
    tree: () => { g.beginPath(); g.rect(-2.5, -17, 5, 17); g.moveTo(15, -32); g.arc(0, -32, 15, 0, TAU); },
    house: () => { path([[-22, 0], [-22, -22], [-29, -22], [0, -43], [29, -22], [22, -22], [22, 0]]); g.closePath(); },
    jar: () => { const h = 34; g.beginPath(); g.moveTo(-h * 0.16, -h); g.lineTo(h * 0.16, -h); g.lineTo(h * 0.12, -h * 0.82); g.bezierCurveTo(h * 0.5, -h * 0.66, h * 0.36, -h * 0.2, h * 0.1, 0); g.lineTo(-h * 0.1, 0); g.bezierCurveTo(-h * 0.36, -h * 0.2, -h * 0.5, -h * 0.66, -h * 0.12, -h * 0.82); g.closePath(); },
    bird: () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-6, -9, 0, -1); g.quadraticCurveTo(6, -9, 13, 0); g.quadraticCurveTo(6, -4, 0, 3); g.quadraticCurveTo(-6, -4, -13, 0); g.closePath(); },
  };
  const DETAIL = {
    hill: () => { for (let n = 1; n < 5; n++) seg(-50 + n * 9, -n * 3, -8 + n * 3, -44 + n * 9, PALE, 0.25, 0.6); seg(0, -52, 8, -20, PALE, 0.3, 0.6); },
    tree: () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(0, -32, 15 - n * 3.4, 0.5, 2.3); ink(PALE, 0.3, 0.6); } },
    house: () => { g.beginPath(); g.rect(-5, -14, 10, 14); ink(PALE, 0.6, 0.8); for (let n = 1; n < 4; n++) seg(-n * 7, -43 + n * 7, n * 7, -43 + n * 7, PALE, 0.25, 0.6); },
    jar: () => { for (const k of [0.62, 0.5]) seg(-10, -34 * k, 10, -34 * k, PALE, 0.4, 0.6); },
    bird: () => {},
  };
  /** 一样东西。grow 来了多少（从地里长起来），gone 去了多少（变成草黄色、歪下去、淡掉） */
  const thing = (kind, x, y, z, { grow = 1, gone = 0, a = 1, now = 0, n = 0 }) => {
    const fall = cl((gone - 0.3) / 0.7), al = a * cl(grow * 2.2) * (1 - fall ** 3), dry = cl(gone / 0.2); if (al <= 0.01) return;
    const bird = kind === 'bird', still = bird || kind === 'hill';
    at(x - (bird ? (1 - grow) * 34 : 0), y + (bird ? Math.sin(now * 1.3 + n) * 2 + fall * 26 : fall * 3), still ? 0 : fall * 0.3 * (n % 2 ? 1 : -1), () => {
      const up = bird ? 1 : lerp(0.2, 1, ease(grow)); g.scale(z * up, z * up * (kind === 'hill' ? 1 - 0.4 * fall : 1));
      g.globalAlpha = al; SHAPES[kind](); fill(BODY); ink(LAMP, 0.95 * (1 - dry), 1.4 / z); ink(STRAW, 0.95 * dry, 1.4 / z);
      g.globalAlpha = al * (1 - dry); DETAIL[kind](); g.globalAlpha = 1;
    });
  };
  const life = (kind, n, now, turn) => { const f = (((now / PERIOD[kind] + OFF[n]) % 1) + 1) % 1; return { grow: lerp(1, cl(f / 0.15), turn), gone: turn * cl((f - 0.38) / 0.57) }; };

  // ── 风箱（橐籥）：一只皮袋子躺着，上面一块压板带把手，右边扎紧的口子接一根竹管。轴在 y = 0。c 压下去多少，cut 剖开看，air 里面的空多亮，ghost 只剩轮廓 ──
  const bag = ({ c = 0, cut = 0, air: glow = 0, tool = 1, ghost = 0, lw = 1, now = 0 }) => {
    const x0 = -80, x1 = 50, H = 25, X = (t) => lerp(x0, x1, t);
    const hh = (t) => H * (t < 0.2 ? Math.sqrt(cl(1 - (1 - t / 0.2) ** 2)) : t < 0.58 ? 1 : lerp(1, 0.2, ease((t - 0.58) / 0.42)));
    const top = (t) => -hh(t) * (1 - 0.46 * c * (1 - ease((t - 0.5) / 0.42))), bot = (t) => hh(t) * (1 + 0.1 * c);
    const skin = (inset = 0, t0 = 0, t1 = 1) => { const a = [], b = []; for (let n = 0; n <= 48; n++) { const t = lerp(t0, t1, n / 48); a.push([X(t), top(t) + inset]); b.push([X(t), bot(t) - inset]); } path([...a, ...b.reverse()]); g.closePath(); };
    const solid = 1 - ghost, line = lerp(1, 0.55, ghost), hide = ghost > 0.5 ? LAMP : HIDELINE;
    if (tool > 0.01) for (const x of [-46, 18]) { seg(x - 10, 40, x - 6, 27.5, PALE, 0.8 * tool, 1.6); seg(x + 10, 40, x + 6, 27.5, PALE, 0.8 * tool, 1.6); seg(x - 9, 35, x + 9, 35, PALE, 0.55 * tool, 1); seg(x - 8, 28, x + 8, 28, PALE, 0.85 * tool, 2.2); } // 托着袋子的两个木架
    // 竹管：一节一节的
    path([[x1, -4.6], [104, -3.6], [104, 3.6], [x1, 4.6]]); g.closePath(); g.globalAlpha = solid; fill(WOOD); g.globalAlpha = 1; ink(PALE, 0.9 * line, 1.2 * lw);
    for (const x of [64, 80, 96]) { seg(x, -4.8, x, 4.8, PALE, 0.85 * line, 1.5 * lw); seg(x + 2, -4.2, x + 2, 4.2, PALE, 0.4 * line, 0.7 * lw); }
    skin(); g.globalAlpha = solid; fill(HIDE); g.globalAlpha = 1; ink(hide, 0.95 * line, 1.6 * lw);
    const quiet = line * (1 - 0.75 * cut) * (1 - 0.6 * ghost);
    for (const [t, a, b] of [[0.2, 0.9, 0.55], [0.33, 0.6, 0.9], [0.46, 0.9, 0.4]]) { g.beginPath(); g.moveTo(X(t), top(t) * a); g.quadraticCurveTo(X(t) + 7, (top(t) * a + bot(t) * b) / 2, X(t) - 1, bot(t) * b); ink(hide, 0.42 * quiet, 0.8 * lw); } // 皮子上的褶
    for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(x1 - 3, n * 1.7); g.quadraticCurveTo(X(0.8), n * 5.5, X(0.62), (n < 0 ? top(0.62) : bot(0.62)) * Math.abs(n) * 0.4 + n * 0.5); ink(hide, 0.5 * quiet, 0.8 * lw); } // 口子扎紧，皮子收出来的皱
    if (solid > 0.05) { for (let n = 0; n < 14; n++) { const t = 0.1 + n * 0.042; seg(X(t), bot(t) * 0.5, X(t + 0.022), bot(t + 0.022) * 0.5, HIDELINE, 0.6 * solid * (1 - cut), 0.8); } g.beginPath(); g.rect(X(0.24), -15, 12, 9); ink(HIDELINE, 0.5 * solid * (1 - cut) * (1 - c), 0.7); } // 缝线和一块补丁
    if (cut > 0.01) { skin(5.5, 0.05, 0.9); g.globalAlpha = cut; fill('#0a1022'); g.globalAlpha = 1; g.save(); skin(5.5, 0.05, 0.9); g.clip(); air(-20, 1, 70, H * 1.15, glow * cut, now); g.restore(); skin(5.5, 0.05, 0.9); ink(GOLD, cut * (0.45 + 0.5 * glow), 1); }
    for (const x of [x1 - 4, x1 - 1.5, x1 + 1]) seg(x, -6.6, x, 6.6, ghost > 0.5 ? LAMP : STRAW, 0.9 * line, 1.5 * lw); // 扎口的绳
    if (tool > 0.01) { g.beginPath(); g.moveTo(x1 - 1, 6.6); g.quadraticCurveTo(x1 + 3, 13, x1 - 2, 17); ink(STRAW, 0.8 * tool, 1); const py = top(0.36) - 5; g.beginPath(); g.roundRect(X(0.1), py, X(0.6) - X(0.1), 4.4, 1.5); g.globalAlpha = tool; fill(WOOD); g.globalAlpha = 1; ink(PALE, 0.95 * tool, 1.3); g.beginPath(); g.moveTo(X(0.35) - 11, py); g.bezierCurveTo(X(0.35) - 11, py - 15, X(0.35) + 11, py - 15, X(0.35) + 11, py); ink(PALE, 0.95 * tool, 2.6); }
  };
  /** 风箱的整个场面：地、木架、炉火、吹出来的风。show 画出来多少，rate 拉得多快，amp 拉得多深，blow 平时的风 */
  const forge = ({ now, half, show = 1, cut = 0, rate, amp, blow = 0 }) => {
    const GY = 226, f = stroke(now, rate), c = amp * (0.5 - 0.5 * Math.cos(f)), w = show * cl(Math.max(0, Math.sin(f)) * (0.3 + 0.7 * amp) * (rate > 0.05 ? 1 : 0) + blow);
    sky(0.8); hills(GY - 3, L, R, 0.55); ground(GY); tufts(GY, half, (x) => x > 30 && x < 336);
    // 炭盆：风一来火就旺，往右歪
    const fx = 306, fy = 204;
    haze(fx + 6 * w, fy - 10, 34 + 44 * w, show * (0.28 + 0.5 * w), FLAME);
    for (let n = 0; n < 5; n++) { const bx = fx - 12 + n * 6, h = (7 + 36 * w) * (0.7 + 0.3 * Math.sin(now * 8 + n * 2.1)) * (n === 2 ? 1.15 : 0.85), lean = (4 + 22 * w) * (h / 30); g.beginPath(); g.moveTo(bx - 4, fy); g.quadraticCurveTo(bx - 5 + lean * 0.3, fy - h * 0.55, bx + lean, fy - h); g.quadraticCurveTo(bx + 5 + lean * 0.5, fy - h * 0.45, bx + 4, fy); g.closePath(); fill(`rgba(${n % 2 ? EMBER : FLAME},${show * 0.85})`); }
    if (w > 0.4) for (let n = 0; n < 12; n++) { const t = (now * 0.7 + n * 0.083) % 1; ell(fx + 8 + t * (40 + n * 6) * w, fy - 14 - t * (26 + (n % 4) * 9) + Math.sin(n * 2.4 + t * 5) * 3, 1.1, 1.1); fill(`rgba(${FLAME},${(w - 0.4) * 1.6 * (1 - t) * show})`); }
    g.beginPath(); g.moveTo(fx - 22, fy); g.quadraticCurveTo(fx, fy + 24, fx + 22, fy); g.closePath(); g.globalAlpha = show; fill(BODY); g.globalAlpha = 1; ink(PALE, 0.95 * show, 1.5);
    ell(fx, fy, 22, 4.2); g.globalAlpha = show; fill('#241a1c'); g.globalAlpha = 1; ink(PALE, 0.9 * show, 1.1);
    for (let n = 0; n < 6; n++) { ell(fx - 14 + n * 5.6, fy + (n % 2 ? 0.8 : -0.6), 2.6, 1.5); fill(`rgba(${EMBER},${show * (0.45 + 0.5 * w)})`); }
    for (const [x0, x2] of [[fx - 13, fx - 18], [fx + 13, fx + 18], [fx, fx]]) seg(x0, fy + 12, x2, GY, PALE, 0.85 * show, 1.6);
    for (let n = 1; n < 4; n++) { g.beginPath(); g.moveTo(fx - 22 + n * 4, fy + n * 3.2); g.quadraticCurveTo(fx, fy + 8 + n * 5, fx + 22 - n * 4, fy + n * 3.2); ink(PALE, 0.25 * show, 0.6); }
    // 风：从管子口出来，吹过炭火，再往右去
    const mx = 140 + 104 * 1.25, my = 176, far = 80 + 190 * w;
    for (let n = 0; n < 16; n++) {
      const on = cl(w * 17 - n); if (on <= 0.01) continue;
      const t = (now * (0.7 + 0.5 * w) + n * 0.231) % 1, u0 = cl(t * 1.35 - lerp(0.4, 0.85, w)), u1 = cl(t * 1.35), pts = [];
      for (let u = u0; u <= u1 + 0.001; u += 0.035) pts.push([mx + u * far, my + 24 * ease(cl((u * far) / 40)) - u * (10 + n * 1.2) * (n % 2 ? 1.6 : -0.5) * 0.5 + (n - 7.5) * u * lerp(3.4, 7.5, w) + Math.sin(u * 9 + n * 1.7 - now * 5) * 2.4 * u]);
      if (pts.length > 1) { path(pts); ink(n % 3 ? PALE : LAMP, on * 0.9 * Math.sin(Math.PI * t), n % 2 ? 1 : 1.5); }
    }
    g.globalAlpha = 1;
    at(140, 176, 0, () => { g.scale(1.25, 1.25); g.globalAlpha = show; bag({ c, cut, air: 1, tool: 1, now }); g.globalAlpha = 1; });
  };

  return {
    // 祭台：草一捆一捆扎成一只狗，摆在台子正中，两边点上灯。祭完了，灯灭了，碗撤了，它被丢到台子旁边的地上，四脚朝天
    altar({ now, p, half }) {
      const GY = 232, S = 1.3, fl = ramp(p.lit, 0.5, 1), k = ease(ramp(p.off, 0.15, 1)), clear = 1 - ramp(p.off, 0, 0.35), pan = 84 * k; // 丢开以后画面跟过去：台子让到左边，草狗在中间偏右
      sky(0.8); hills(GY - 3, L, R, 0.6); ground(GY); tufts(GY, half, (x) => x > 84 - pan && x < 316 - pan);
      g.save(); g.translate(200 - pan, GY); g.scale(S, S); g.translate(-200, -GY);
      haze(200, 136, 112, 0.3 * fl, FLAME);
      // 台子
      g.beginPath(); g.rect(112, GY - 6, 176, 6); fill(WOOD); ink(PALE, 0.8, 1);
      for (const x of [124, 264]) { g.beginPath(); g.rect(x, 185, 12, GY - 6 - 185); fill(WOOD); ink(PALE, 0.85, 1.1); for (let y = 192; y < GY - 8; y += 7) seg(x + 2, y, x + 10, y, PALE, 0.22, 0.6); }
      seg(136, 210, 264, 210, PALE, 0.7, 1.6); seg(136, 214, 264, 214, PALE, 0.35, 0.7);
      g.beginPath(); g.rect(140, 185, 120, 11); fill('#1b2748'); ink(PALE, 0.6, 0.8); for (let x = 146; x < 254; x += 11) { path([[x, 193], [x, 188], [x + 6, 188], [x + 6, 193]]); ink(PALE, 0.45, 0.7); }
      g.beginPath(); g.roundRect(112, 176, 176, 9, 2); fill(WOOD); ink(PALE, 0.95, 1.5); seg(116, 180.5, 284, 180.5, PALE, 0.3, 0.6);
      g.beginPath(); g.rect(160, 172.5, 82, 3.5); fill('#2b3a5e'); ink(PALE, 0.75, 0.8); for (let n = 0; n < 4; n++) { seg(160 - n * 0.4, 176, 157.5 - n * 0.7, 179 + (n % 2), PALE, 0.5, 0.6); seg(242 + n * 0.4, 176, 244.5 + n * 0.7, 179 + (n % 2), PALE, 0.5, 0.6); } // 垫在草狗下面的席子
      // 两只盛着谷子的碗：祭完就撤了
      if (clear > 0.01) for (const x of [146, 257]) { g.globalAlpha = clear; for (let n = 0; n < 6; n++) { ell(x - 5 + n * 2, 167 - Math.sin((n / 5) * Math.PI) * 3, 1.1, 1.1); fill(`rgba(${STRAW},0.9)`); } g.beginPath(); g.moveTo(x - 8, 167.5); g.quadraticCurveTo(x, 179.5, x + 8, 167.5); g.closePath(); fill(BODY); ink(LAMP, 0.95, 1.1); g.beginPath(); g.rect(x - 3.2, 174, 6.4, 2); ink(LAMP, 0.9, 0.9); g.globalAlpha = 1; }
      // 两盏灯
      for (const x of [124, 276]) {
        seg(x, 176, x, 150, PALE, 0.9, 1.8); seg(x - 6, 176, x + 6, 176, PALE, 0.9, 2.2); seg(x - 3, 163, x + 3, 163, PALE, 0.7, 1.2); ell(x, 149, 8, 2.6); fill(BODY); ink(PALE, 0.95, 1.2);
        if (fl > 0.01) { const h = (13 + 2.2 * Math.sin(now * 9 + x)) * fl, tip = x + Math.sin(now * 7 + x) * 1.4; haze(x, 142, 40, 0.7 * fl, FLAME); g.beginPath(); g.moveTo(x - 3.6, 148); g.quadraticCurveTo(x - 5, 148 - h * 0.5, tip, 148 - h); g.quadraticCurveTo(x + 5, 148 - h * 0.5, x + 3.6, 148); g.closePath(); fill(`rgba(${FLAME},${0.95 * fl})`); ell(x, 146, 1.6, 2.6 * fl); fill(`rgba(255,244,214,${fl})`); }
        const smoke = (1 - fl) * ramp(p.off, 0, 0.3); if (smoke > 0.01) { g.beginPath(); for (let y = 0; y < 44; y += 3) g.lineTo(x + Math.sin(y * 0.16 + now * 1.4 + x) * (1 + y * 0.09), 146 - y); ink(PALE, 0.4 * smoke, 0.9); }
      }
      // 丢开以后散在地上的草
      if (k > 0.5) for (const [dx, dy, r, len] of STRAY) at(336 + dx * 0.8, GY + 3 + dy * 0.7, r, () => seg(-len / 2, 0, len / 2, 0, STRAW, 0.6 * (k - 0.5) * 2, 0.8));
      // 草狗
      at(lerp(201, 336, k), lerp(172.5 - 27 * 1.05, GY - 24, k) - Math.sin(Math.PI * k) * 30, lerp(0, Math.PI + 0.3, k), () => { g.scale(1.05, 1.05); g.translate(0, 27); dog(p.made, lerp(1, 0.7, k)); });
      g.restore();
    },
    // 万物都一样：时候到了从地里起来，时候过了变成草黄色、淡掉，没有哪一样被留下。后一刻：圣人（金光）站在百姓（蓝白光）中间，一圈圈光匀匀地过每一个人，每个人身上那一圈一样大
    world({ now, p, half }) {
      const GY = 198, folk = p.folk; sky(1); ground(GY);
      tufts(GY, half);
      for (const [kind, x, up, z, n] of THINGS) { if (Math.abs(x - 200) > half + 70) continue; thing(kind, x, GY - up, z, { ...life(kind, n, now, p.turn), a: lerp(1, 0.55, folk), now, n }); }
      // 那只丢开的草狗还在地上
      for (const [dx, dy, r, len] of STRAY) at(364 + dx * 0.4, 215 + dy * 0.5, r, () => seg(-len / 2, 0, len / 2, 0, STRAW, 0.4, 0.7));
      at(364, 201, Math.PI + 0.3, () => { g.scale(0.62, 0.62); g.translate(0, 27); dog(1, 0.6); });
      if (folk > 0.01) {
        g.save(); g.beginPath(); g.rect(L, GY + 1, R - L, 400); g.clip();
        band(200, 230, 34, 0.2 * folk, 9);
        for (let n = 0; n < 3; n++) { const t = (now * 0.08 + n / 3) % 1, r = 14 + t * 520; ell(200, 230, r, r * 0.1); ink(GOLD, folk * 0.5 * (1 - t) ** 0.7, 1); }
        g.restore();
        for (const [x, y, t] of FOLK) { if (Math.abs(x - 200) > half + 12) continue; ring(x, y, 12, GOLD, 0.65 * folk, 1); light(x, y, 5.6 * (1 + 0.05 * Math.sin(now * 2 + t)), LAMP, folk); }
        haze(200, 230, 48, 0.6 * folk); light(200, 230, 7 * (1 + 0.06 * Math.sin(now * 2.2)), GOLD, folk);
      }
    },
    // 风箱：一只皮袋子接一根管子，对着炭盆。慢慢地一压一松，管子口出来一小股风
    bellows({ now, p, half }) { forge({ now, half, show: ease(ramp(p.show, 0, 0.6)), rate: 1.5 * ramp(p.show, 0.55, 1), amp: 0.55 }); },
    // 剖开看：里面是空的（金光），怎么压都还在。越拉越快，风越来越多，炭火越来越旺
    pump({ now, p, half }) { forge({ now, half, show: 1, cut: p.cut, rate: lerp(1.3, 5.6, p.go), amp: lerp(0.4, 1, p.go), blow: 0.6 * p.go }); },
    // 天地之间：风箱的皮袋子越撑越大，上面那一张成了天，下面那一张成了地，中间空着（金光），有风
    between({ now, p, half }) {
      const GY = 232, w = ease(p.wide), z = lerp(1.25, 2.7, w), cy = lerp(176, 164.5, w), tool = 1 - ramp(p.wide, 0, 0.3);
      sky(1);
      const arc = (x) => 95 + ((x - 200) / 600) ** 2 * 60;
      if (w > 0.01) { const pts = []; for (let x = L; x <= R; x += 20) pts.push([x, arc(x)]); path([...pts, [R, GY], [L, GY]]); g.closePath(); fill(`rgba(8,13,30,${0.7 * w})`); band(200, 164, 56, 0.42 * w, 9); path(pts); ink(LAMP, 0.85 * w, 1.4); path(pts.map(([x, y]) => [x, y - 5])); ink(PALE, 0.35 * w, 0.7); }
      ground(GY);
      for (const [kind, x, , s, n] of THINGS) { if (kind === 'bird' || Math.abs(x - 200) > half + 50) continue; thing(kind, x, GY, s * 0.5, { a: ramp(p.wide, 0.45, 1), now, n }); }
      at(lerp(140, 226, w), cy, 0, () => { g.scale(z, z); bag({ c: 0, tool, ghost: w, lw: 1 / z, now }); });
      // 中间的风
      for (let n = 0; n < 7; n++) { const t = (now * 0.16 + n * 0.143) % 1, y0 = 118 + n * 13, x0 = 200 - half - 60 + t * (half * 2 + 120), pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([x0 + u * 110, y0 + Math.sin(u * 5 + n * 1.3 + now * 0.8) * 5]); path(pts); ink(n % 2 ? PALE : LAMP, 0.5 * w * Math.sin(Math.PI * t), n % 2 ? 0.8 : 1.2); }
    },
    // 一个人（蓝白光）话一直往外说，里面那团光跟着漏出去；话越来越短，掉在地上，他暗下去了。后一刻：不往外说，守住里面，里面又亮了（金光）
    talk({ now, p, half }) {
      const GY = 228, cx = 200, cy = 193, sp = p.spent, keep = p.keep, R0 = 32;
      sky(lerp(0.75, 0.5, sp) + 0.5 * keep); hills(GY - 3, L, R, 0.5); ground(GY); tufts(GY, half, (x) => Math.abs(x - 200) < 40);
      const core = cl(0.55 * (1 - sp) + keep);
      // 说出去的话：一道道往外的波纹线，越说越短
      for (const [th, len, t0, order] of RAYS) {
        const left = (1 - ramp(sp, order * 0.55, 0.45 + order * 0.55)) * (1 - keep), far = lerp(7, len, left) * (1 - keep), a = lerp(0.3, 0.9, left) * (1 - keep);
        if (far > 1 && a > 0.01) { const pts = []; for (let r = 0; r <= far; r += 3) { const wv = Math.sin(r * 0.3 - now * 6 + t0) * 3.2 * cl(r / 20) * (0.3 + 0.7 * left); pts.push([cx + Math.cos(th) * (R0 + 5 + r) - Math.sin(th) * wv, cy + Math.sin(th) * (R0 + 5 + r) + Math.cos(th) * wv]); } g.setLineDash?.([7, 4]); g.lineDashOffset = -now * 26 * left; path(pts); ink(order > 0.5 ? PALE : LAMP, a, 1.2); g.setLineDash?.([]); g.lineDashOffset = 0; }
        // 掉在地上的半截话
        const drop = 1 - left; if (drop > 0.01) for (let m = 0; m < 3; m++) { const r = R0 + 20 + len * (0.25 + m * 0.3), x0 = cx + Math.cos(th) * r * 1.5, y0 = cy + Math.sin(th) * r, f = ease(drop), y = lerp(y0, GY + 4 + ((t0 * 7 + m * 5) % 17), f * f); if (Math.abs(x0 - 200) > half + 10) continue; at(x0, y, lerp(th, (t0 - 4.5) * 0.12, f), () => seg(-3.5, 0, 3.5, 0, PALE, 0.7 * cl(drop * 2) * (1 - 0.75 * keep), 1.1)); }
      }
      // 这个人：外面一圈，里面那一块
      haze(cx, cy, 100, 0.42 * keep); for (let n = 0; n < 2; n++) ring(cx, cy, 45 + n * 14 + Math.sin(now * 1.1 + n) * 1.2, GOLD, keep * (0.42 - n * 0.16), 0.9);
      ell(cx, cy, R0, R0); fill('#0a1022'); g.save(); ell(cx, cy, R0, R0); g.clip(); air(cx, cy, R0, R0, core, now); g.restore();
      ring(cx, cy, R0, keep > 0.5 ? GOLD : LAMP, lerp(lerp(0.95, 0.6, sp), 0.95, keep), 1.8); ring(cx, cy, R0 - 4, PALE, 0.3 * (1 - keep), 0.7);
      light(cx, cy, 6, LAMP, lerp(1, 0.34, sp) * (1 - keep)); light(cx, cy, 6.6 * (1 + 0.05 * Math.sin(now * 1.6)), GOLD, keep);
      seg(cx - 14, GY + 1.5, cx + 14, GY + 1.5, PALE, 0.4, 0.8);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
