// 《启示录》第 17 章，「讲成故事」的写法：天使带约翰到旷野，看一个满身金子的女人坐在朱红色的兽上。约翰看呆了，天使问他为什么惊奇，一样一样拆给他听；拆到最后，旷野里没有女人，是一座灯火通明的大城。
// 那女人照经文自己的解说（17:18）就是一座城；穿戴端正，不画别的。七个头、十个王不指任何真的山、国、人。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = { ...PATMOS_FOLK, lady: { ...FOLK.woman, hair: '#2a1a18', top: '#7a2f7f', cloth: '#b8332f', shade: '#8c2430', sash: '#f0c04a', edge: '#f4cf7d', wrap: undefined, band: undefined, veil: undefined, crown: 1, gown: 1 } };
const D = { cx: 200, cy: 140, z: 0.9, jx: 40, shine: 1, wave: 0, turn: 0, cup: 0, morph: 0, heads: 0 };
const START = {
  edge: { cx: 200, cy: 140, z: 1, go: 0 }, old: { cx: 200, cy: 150, z: 1 },
  desert: D, near: { ...D, jx: 84 }, wave: { ...D, jx: 84 }, end: { ...D, jx: 84, wave: 1 },
  cup: { cx: 200, cy: 130, z: 1.1, red: 0 },
  hills: { cx: 200, cy: 140, z: 0.9, up: 0, fall: 0, sixth: 0, eighth: 0 }, page: { cx: 120, cy: 130, z: 1.3, lines: 0.3, hand: 1 },
  ten: { cx: 200, cy: 150, z: 0.95, give: 0 }, lamb: { cx: 200, cy: 140, z: 0.9, on: 0, folk: 0 },
  city: { cx: 200, cy: 130, z: 0.9, a: 0, ship: 0 },
};
export const BEATS = chain(START, [
  ['拿碗的七位天使里', 'edge', 7, { cx: 180, cy: 160, z: 1.3 }],
  ['从前的先知就爱用', 'old', 8, { cx: 210, cy: 150, z: 1.05 }],
  ['约翰拄好手杖', 'edge', 7, { cx: 230, cy: 150, z: 1.05, go: 1 }],
  ['四面都是沙子', 'desert', 7, { cx: 60, cy: 170, z: 1.35, jx: 40 }],
  ['他先看见的却是金子', 'desert', 7, { cx: 250, cy: 130, z: 0.9, jx: 56 }],
  ['一个女人坐在高处', 'desert', 8, { cx: 222, cy: 96, z: 1.75 }],
  ['她坐着的，是一只朱红色的兽', 'desert', 8, { cx: 262, cy: 140, z: 1.02 }],
  ['杯子那么好看', 'cup', 7, { cx: 200, cy: 130, z: 1.3 }],
  ['约翰往前走了几步', 'cup', 7, { cx: 200, cy: 96, z: 1.9, red: 1 }],
  ['他该掉头就走', 'desert', 8, { cx: 150, cy: 150, z: 1.15, jx: 84 }],
  ['你为什么惊奇？', 'near', 7, { cx: 66, cy: 190, z: 1.8 }],
  ['我要把这女人和驮着她的', 'near', 7, { cx: 160, cy: 150, z: 1.05 }],
  ['先说兽', 'hills', 8, { cx: 200, cy: 150, z: 0.95, eighth: 0 }],
  ['七个头是七座山', 'hills', 8, { cx: 200, cy: 130, z: 1, up: 1 }],
  ['七个王，天使扳着数', 'hills', 8, { cx: 200, cy: 140, z: 1.1, fall: 1 }],
  ['兽自己算第八个', 'hills', 7, { cx: 230, cy: 150, z: 0.9, eighth: 1 }],
  ['是哪几座山，哪几个王', 'page', 6, { cx: 130, cy: 130, z: 1.4, lines: 0.6 }],
  ['十只角是十个王', 'ten', 7, { cx: 180, cy: 150, z: 0.95 }],
  ['十个人把十份权柄', 'ten', 8, { cx: 220, cy: 170, z: 1.15, give: 1 }],
  ['他们还要跟羔羊作战', 'lamb', 7, { cx: 200, cy: 120, z: 1.1, on: 1 }],
  ['跟羔羊在一起的有三个称呼', 'lamb', 8, { cx: 200, cy: 150, z: 1.2, folk: 1 }],
  ['约翰这才想起来', 'wave', 7, { cx: 110, cy: 180, z: 1.3 }],
  ['他再看，她脚下的沙地', 'wave', 9, { cx: 240, cy: 190, z: 1.25, wave: 1 }],
  ['驮着她的，也不是', 'end', 8, { cx: 260, cy: 110, z: 1.5, turn: 1 }],
  ['她还坐在上面', 'end', 7, { cx: 222, cy: 90, z: 2.1, turn: 1 }],
  ['最后一句，天使说得最明白', 'end', 8, { cx: 170, cy: 140, z: 0.95, turn: 0, morph: 1 }],
  ['是城墙，城楼', 'city', 9, { cx: 220, cy: 130, z: 0.95, a: 1, ship: 0.6 }],
  ['城里有人在奏乐', 'city', 9, { cx: 230, cy: 150, z: 1.35, a: 1, ship: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S, m1 = (x) => ((x % 1) + 1) % 1;
  const john = (x, y, o) => person('johnold', x, y, o), stick = (x, y, h = 58) => limb([[x, y], [x + 1, y - h]], '#7a5232', 3.2);
  const curve = (pts, c, w = 0) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.quadraticCurveTo(...q); if (w) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); } else { g.closePath(); g.fillStyle = c; g.fill(); } };
  /** 七个头、十只角的：kind 'beast' 海里上来的那只（豹身、熊脚、狮口，王冠戴在角上）| 'scarlet' 旷野里朱红色的（同一副身子：豹斑、熊脚，角上没有王冠） | 'dragon' 大红龙（王冠戴在头上）。脚底 (x, y)，头朝右，高约 160k。open 张嘴多少，wound 0–1 中间那个头的伤 */
  const hydra = (kind, x, y, k, now, { open = 0.3, wound = 0, face = 1, low = 0, a = 1, turn = 0 } = {}) => { if (a <= 0.01) return; const [c, d, h, foot] = { beast: ['#d9a04a', '#b57c34', '#efc47a', '#6b4630'], scarlet: ['#e0603a', '#b8452c', '#f5a070', '#5f3a28'], dragon: ['#a8302c', '#7c2226', '#d0563e', '#5c181e'] }[kind], drag = kind === 'dragon'; fade(a, () => put(x, y, k, () => {
    const w = (n) => Math.sin(now * 1.1 + n * 1.3) * 3;
    // 尾巴、身子、脚
    curve(drag ? [[-40, -44], [-104, -30, -112, -74], [-118, -112 + w(1), -92, -116 + w(2)]] : [[-48, -56], [-92, -54, -92, -92], [-94, -116 + w(1), -76, -118 + w(2)]], d, drag ? 15 : 9); if (drag) poly([[-98, -122 + w(2)], [-76, -118 + w(2)], [-94, -106 + w(2)]], c);
    const leg = (u, q) => { limb([[u, -44], [u - 3, -20], [u, -7]], q, 19); oval(u + 6, -6, 15, 7, foot); for (const n of [0, 1, 2]) limb([[u + 10 + n * 4.4, -5], [u + 13 + n * 4.4, -1]], '#efe2c4', 2); };
    leg(-28, d); leg(38, d); oval(0, -56, 54, 26, c); oval(-30, -54, 26, 25, c); oval(34, -62, 27, 27, c); limb([[-34, -36], [26, -37]], h, 6);
    if (drag) for (let n = 0; n < 8; n++) poly([[-46 + n * 11, -74 - Math.sin(n / 7 * 3.1) * 7], [-41 + n * 11, -90 - Math.sin(n / 7 * 3.1) * 8], [-35 + n * 11, -75 - Math.sin(n / 7 * 3.1) * 7]], d); else for (let n = 0; n < 17; n++) { const u = -46 + n * 5.6, v = -58 + [-13, 2, 12, -7, 8, -14, 1, 13][n % 8]; oval(u, v, 4.6, 3.4, kind === 'beast' ? '#7a4a26' : '#7a2a1e'); oval(u + 0.6, v, 2, 1.4, h); }
    leg(-14, c); leg(24, c);
    // 七条脖子
    const H = [[-26, -128, -0.5], [4, -146, -0.32], [36, -154, -0.16], [68, -146, 0], [94, -126, 0.1], [108, -98, 0.2], [106, -68, 0.34]], ord = [0, 6, 1, 5, 2, 4, 3]; if (kind === 'scarlet') H.forEach((q) => { q[0] = q[0] * 0.78 + 24; });
    ord.forEach((n) => { const [hx0, hy0, r] = H[n], back = n % 2 === 0 && n !== 0 ? 0 : 1, col = back ? c : d, hx = hx0 + w(n), hy = hy0 + low * (150 + hy0) * 0.7 + w(n + 3) * 0.8; const mx = lerp(32, hx, 0.35) - 12 + n * 2, my = lerp(-70, hy, 0.62); for (const [q, z] of [[col, 14], [back ? h : c, 4]]) curve([[30 + n * 2, -66 + n * 3], [mx - (z < 9 ? -3 : 0), my, hx - 5, hy + 4]], q, z);
      const o = open * (0.75 + 0.25 * Math.sin(now * 5 + n)); put(hx, hy, 0.98, () => {
        // 角
        const horn = (u, t) => { curve([[u - 3.4, -8], [u - 5 + t, -19, u + t * 2.4, -29], [u + 3 + t, -18, u + 3.4, -8]], '#f0e2be'); if (kind === 'beast') { limb([[u - 3.4 + t * 0.9, -16], [u + 3.8 + t * 0.9, -16]], '#f0c04a', 3.2); for (const q of [-3, 0.4, 3.8]) limb([[u + q + t * 0.9, -17], [u + q + t * 0.9, -21]], '#f0c04a', 1.7); } };
        if (n % 2) { horn(-7, -2.4); horn(4, 1.6); } else horn(-2, 0);
        if (drag) { oval(-1, 0, 12, 9.4, col); poly([[2, -8], [25, -3], [26, 2], [2, 4]], col); poly([[2, 5], [23, 5 + o * 9], [20, 8 + o * 9], [0, 9]], col); poly([[-9, -11], [9, -11], [10, -17], [5, -14], [0, -19], [-5, -14], [-10, -17]], '#f0c04a'); } else {
          if (kind === 'beast') oval(-5, 1, 13, 13, '#8a5426'); oval(-9, -8, 4, 4.4, d); oval(0, 0, 12, 10, col); poly([[4, -8], [20, -4], [22, 3], [6, 5]], col); oval(14, 0, 8, 5.4, h); poly([[2, 5], [19, 6 + o * 9], [15, 10 + o * 9], [-2, 10]], col); oval(20, -3, 2.6, 2, '#3a2220'); }
        if (o > 0.12) { poly([[5, 4], [20, 4], [18, 6 + o * 8], [6, 7]], '#4a1a1e'); for (const u of [9, 14, 19]) poly([[u - 1.8, 3.6], [u + 1.8, 3.6], [u, 7.4]], '#f7eeda'); }
        limb([[3, -3.6], [8, -2.6]], '#fbe39a', 2.2);
        if (n === 3 && wound > 0.02) fade(wound, () => { limb([[-9, 4], [-3, -2], [2, 3], [7, -4]], '#5a1016', 3.6); limb([[-8, 4], [-3, -1], [2, 3]], '#e0685a', 1.2); });
      }, turn > 0.5 ? -r * 0.6 : r, turn > 0.5 ? -1 : 1); });
  }, 0, face)); };
  /** 那座大城，底线 y、中心 x。lamps 窗里的灯，smoke 烟，fire 火，down 0–1 塌下去，split 裂成三份 */
  const babel = (x, y, k, now, { lamps = 1, smoke = 0, fire = 0, down = 0, split = 0, time = 'dusk', drift = 1 } = {}) => put(x, y, k, () => { const t = (c) => A.tone(c, time), P = [['#8a5a86', '#6d446c'], ['#c98f6a', '#a36f50'], ['#a8667a', '#864c60'], ['#d9b07a', '#b58c58']];
    if (lamps > 0.02) glow(0, -80, 330, 0.4 * lamps, '255,196,120');
    if (fire > 0.02) { glow(0, -60, 340, 0.6 * fire, '255,130,60'); }
    g.save(); g.beginPath(); g.rect(-900, -500, 1800, 504); g.clip();
    for (let r = 0; r < 4; r++) for (let n = 0; n < 12 - r * 2; n++) { const i = r * 23 + n, W = 12 - r * 2, u = (n + 0.5 - W / 2) * 47 + (RN[i] - 0.5) * 12, tall = n % 4 === 2, w = tall ? 26 : 42 + RN[i + 30] * 16, bh = (28 + RN[i + 60] * 22 + (tall ? 42 : 0)) * (1 - 0.86 * ramp(down, RN[i + 90] * 0.5, RN[i + 90] * 0.5 + 0.5)), by = -[0, 30, 62, 94][3 - r] * (1 - down * 0.8), part = Math.round((u + 270) / 180) - 1, [c, d] = P[(i * 3) % 4]; put(u + split * part * 30, by, 1, () => { box(-w / 2, -bh, w, bh + 40, t(c)); box(w / 2 - w * 0.24, -bh, w * 0.24, bh + 40, t(d));
      if (tall) { for (const q of [-1, 0, 1]) box(q * 9 - 3.4, -bh - 7, 6.8, 8, t(c)); limb([[-w / 2, -bh], [w / 2, -bh]], t('#e0a83e'), 3); if (down < 0.3) S.banner(0, -bh - 6, 22, t(i % 2 ? '#a83f6f' : '#d9a03a'), now); } else if (i % 3 === 0 && down < 0.4) { oval(0, -bh, w * 0.4, 15, t('#d9a84a')); oval(-w * 0.1, -bh - 5, w * 0.16, 5, t('#f3d58a')); box(-w / 2 - 2, -bh - 2, w + 4, 6, t(d)); limb([[0, -bh - 14], [0, -bh - 23]], t('#f0c86a'), 2); } else if (i % 3 === 1 && down < 0.4) { poly([[-w / 2 - 5, -bh], [0, -bh - 15], [w / 2 + 5, -bh]], t('#b8604a')); limb([[-w / 2 - 5, -bh], [w / 2 + 5, -bh]], t('#e0b070'), 3); } else { box(-w / 2 - 3, -bh - 4, w + 6, 6, t(d)); }
      // 一排拱窗，底下另有一两盏
      const nw = tall ? 1 : 3; for (let q = 0; q < nw + 2; q++) { const on = cl(lamps * 1.3 - RN[(i * 7 + q) % 500] * 0.9), up = q < nw, wx = up ? (q - (nw - 1) / 2) * (w / (nw + 0.6)) : (q - nw ? 1 : -1) * w * 0.2, wy = up ? -bh + 17 : -bh + 33; if (wy > 6) continue; const col = on > 0.03 ? `rgba(255,220,130,${0.25 + 0.75 * on})` : 'rgba(40,24,44,.6)'; box(wx - 3, wy - 6, 6, 8, col); oval(wx, wy - 6, 3, 3.4, col); } }, split * part * 0.09 * (r ? 0.5 : 1)); }
    g.restore();
    // 城墙与门
    for (const part of [-1, 0, 1]) put(part * 184 + split * part * 40, 0, 1, () => { box(-94, -26, 188, 32, t('#b98f6a')); box(-94, -26, 188, 7, t('#d9b48a')); for (let n = 0; n < 12; n++) box(-92 + n * 16, -34, 9, 9, t('#c99f78')); if (!part) { box(-17, -30, 34, 36, t('#8a5f48')); curve([[-11, 6], [-12, -22, 0, -23], [12, -22, 11, 6]], lamps > 0.1 ? '#ffd890' : '#2a1c28'); } }, split * part * 0.05);
    if (split > 0.05) for (const s of [-1, 1]) poly([[s * 92 - 14 * split, 8], [s * 98, -60 * split], [s * 104 + 12 * split, 8]], '#1c1220');
    if (fire > 0.02) for (let n = 0; n < 9; n++) { const u = -230 + n * 57 + RN[n] * 20; S.blaze(u, -20 - RN[n + 9] * 46 * (1 - down), 34 + RN[n + 3] * 26, (30 + RN[n + 5] * 46) * fire, now + n); }
    if (smoke > 0.01) for (let n = 0; n < 44; n++) { const u = m1(now * 0.045 + n * 0.618), q = n / 44, s0 = -170 + ((n * 97) % 340), a = ramp(smoke, q * 0.7, q * 0.7 + 0.3); if (a > 0.02) oval((smoke < 0.2 ? -120 : s0) + u * 90 * drift + Math.sin(n + now * 0.3) * 8, -60 - u * 330, 14 + u * 66, 11 + u * 40, `rgba(${n % 3 ? '58,44,58' : '96,72,78'},${0.4 * a * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.05))})`); } });
  const cup = (x, y, k, tilt = 0) => put(x, y, k, () => { curve([[-6, -12], [-5, -3, 0, -2], [5, -3, 6, -12]], '#f0c04a'); limb([[0, -2], [0, 4]], '#f0c04a', 2); limb([[-4, 5], [4, 5]], '#f0c04a', 2); oval(0, -12, 6, 1.8, '#fff0b8'); }, tilt);
  /** 旷野：左边是约翰和天使，右边是朱红色的兽，女人坐在它背上 */
  const desert = ({ now, p }) => {
    const v = cam(p, now), m = p.morph; wash(['#5f94b8', '#a9bfb8', '#efd6a4']); lens(v, 0.2, () => { glow(90, -10, 200, 0.8, '255,252,232'); oval(90, -10, 17, 17, '#fffdf2'); }); lens(v, 0.4, () => { S.ridge(196, 22, '#e0bd8a', 0.009, 1); S.ridge(206, 14, '#d6ae78', 0.014, 4); });
    lens(v, 1, () => { S.flat(218, '#cfa268'); for (let r = 0; r < 6; r++) { const y = 226 + r * 14; g.beginPath(); g.moveTo(-1500, y + 40); for (let x = -1500; x <= 1900; x += 24) g.lineTo(x, y + Math.sin(x * 0.02 + r * 1.7 + now * 0.7 * p.wave) * (3 + 2.4 * p.wave)); g.lineTo(1900, y + 40); g.closePath(); g.fillStyle = r % 2 ? '#c99a5e' : '#d2a76e'; g.fill(); if (p.wave > 0.02) for (let n = 0; n < 22; n++) { const i = r * 23 + n, x = 100 + n * 20 + (r % 2) * 9, on = ramp(p.wave, RN[i] * 0.6, RN[i] * 0.6 + 0.4), yy = y + Math.sin(x * 0.02 + r * 1.7 + now * 0.7 * p.wave) * 5; if (on > 0.02) fade(on, () => { curve([[x - 10, yy + 5], [x - 9, yy - 9 * on, x + 3, yy - 10 * on], [x + 11, yy - 6, x + 11, yy + 5]], ['#a8784a', '#8f7f8f', '#9a5f4a', '#7f8a6a', '#b58c58'][i % 5]); oval(x + 11, yy - 3, 3.3, 3.4, i % 3 ? '#a26a44' : '#6f4630'); oval(x + 10, yy - 5, 3.5, 2.8, i % 4 ? '#2a1c1a' : '#e2d6bb'); }); } }
      const edge = lerp(100, 470, m); if (m > 0.02) { g.save(); g.beginPath(); g.rect(-1600, -900, 1600 + edge, 3000); g.clip(); babel(270, 232, 0.5, now, { lamps: 0.8 }); g.restore(); }
      if (m < 0.98) { g.save(); g.beginPath(); g.rect(m > 0.02 ? edge : -1600, -900, 3600, 3000); g.clip(); glow(230, 90, 190, 0.45 * p.shine, '255,232,150'); hydra('scarlet', 256, 244, 1.06, now, { open: 0.2 + 0.7 * p.turn, turn: p.turn });
        const by = 172; poly([[190, by - 4], [246, by - 4], [254, by + 24], [186, by + 26]], '#6a2f6f'); limb([[187, by + 25], [253, by + 23]], '#f0c04a', 3); for (let n = 0; n < 6; n++) limb([[191 + n * 11, by + 26], [191 + n * 11, by + 32]], '#f0c04a', 2.4);
        person('lady', 213, by + 18, { face: -1, k: 1.02, sit: 1, seat: 22, h1: [30, -92], h2: [14, -34], nod: -0.05 }); for (const [u, w] of [[-3, 0], [2, 3], [7, 3], [11, 0]]) oval(225 - u, 130 + w, 1.9, 1.9, '#fffaf0'); for (const [u, w] of [[-1, 9], [5, 10]]) oval(225 - u, 130 + w, 2.4, 2.4, '#6fd0c0'); cup(182, 91, 1.35, 0.06 * Math.sin(now)); for (let n = 0; n < 9; n++) { const on = Math.max(0, Math.sin(now * 2.2 + n * 2.4)), x = 200 + RN[n] * 60, y = 84 + RN[n + 9] * 90; if (on > 0.5) { limb([[x - 5 * on, y], [x + 5 * on, y]], 'rgba(255,252,226,.95)', 1.2); limb([[x, y - 5 * on], [x, y + 5 * on]], 'rgba(255,252,226,.95)', 1.2); } } g.restore(); } if (m > 0.02 && m < 0.98) for (let n = 0; n < 34; n++) { const u = m1(now * 0.5 + n * 0.618); oval(edge + Math.sin(n * 5 + now * 2) * 26, 262 - u * 250, 20 + u * 16, 12 + u * 9, `rgba(226,188,130,${0.75 * Math.sin(3.14 * u)})`); }
      const go = p.jx > 41 && p.jx < 55 || p.jx > 57 && p.jx < 83; X.angel(p.jx - 46, 254, now, { h: 104 }); person('johnold', p.jx, 262, { step: go ? now * 5 : null, h1: [22, -46], h2: p.jx < 58 && !go ? [17, -84] : null, nod: p.morph > 0.3 ? 0 : -0.06 }); stick(p.jx + 23, 263); });
  };
  /** 山上坐着王：七座山，倒了五个 */
  const crownAt = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-9, 0], [9, 0], [10, -10], [4, -5], [0, -13], [-4, -5], [-10, -10]], '#f0c04a'); limb([[-9, -1], [9, -1]], '#fbe9b8', 2); }, rot);

  return {
    edge({ now, p }) { const v = cam(p, now); wash(['#1a2258', '#5a56a0', '#c08aa8', '#f0b890']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 1, () => { S.flat(236, '#a08ab8'); for (let n = 0; n < 9; n++) oval(-360 + n * 130, 244 + (n % 3) * 8, 110, 13, 'rgba(236,226,246,.4)'); const x = lerp(160, 296, p.go), jx = lerp(96, 200, p.go), st = p.go > 0.02 && p.go < 0.98 ? now * 5 : null; X.angel(x, 254, now, { h: 110 }); if (p.go < 0.05) { oval(204, 254, 13, 3, '#b98d32'); curve([[190, 240], [191, 254, 204, 255], [217, 254, 218, 240]], '#d9a840'); oval(204, 240, 14, 3.6, '#7a5626'); } for (let n = 0; n < 5; n++) { const u = m1(now * 0.12 + n / 5); oval(x + 8 + Math.sin(u * 6 + n) * 8, 200 - u * 70, 5 + u * 9, 4 + u * 6, `rgba(110,90,120,${0.35 * (1 - u)})`); } john(jx, 260, { step: st, h1: [22, -46], nod: -0.05 }); stick(jx + 23, 261); }); },
    /** 从前的先知，站在一座城外喊话 */
    old({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [60, 130, 17], hills: ['#8a5f70', '#6d4a60'] }); lens(v, 0.8, () => babel(300, 226, 0.52, now, { lamps: 0.7 })); lens(v, 1, () => { S.flat(222, '#a88274'); poly([[-900, 330], [-900, 262], [300, 226], [330, 226], [420, 262], [900, 330]], '#c0988a'); S.rock(110, 258, 1.5, '#9a7a70', '#7d5f5c'); person('elijah', 108, 230, { h1: [30, -86 + Math.sin(now * 3) * 5], h2: [18, -62], lean: 0.08, breath: Math.sin(now * 3) }); [['man', 196, 0.7], ['woman', 226, 0.7], ['man2', 262, 0.7]].forEach(([w, x, k], n) => person(w, x, 254 + n * 4, { k, face: n === 2 ? 1 : -1, nod: n === 1 ? 0.1 : 0 })); }); },
    desert, near: desert, wave: desert, end: desert,
    cup({ now, p }) { const v = cam(p, now), r = p.red; wash(['#e0b880', '#f3d8a8', '#fbeccc']); lens(v, 1, () => { glow(200, 130, 260, 0.7, '255,240,190'); const sk = '#ad7449'; limb([[330, 420], [262, 250]], '#7a2f7f', 74); limb([[300, 340], [266, 262]], '#c8382f', 78); limb([[270, 270], [264, 258]], '#f4cf7d', 78); limb([[262, 252], [222, 206]], sk, 40); for (let n = 0; n < 2; n++) limb([[250 - n * 12, 246 - n * 12], [278 - n * 12, 226 - n * 12]], '#f0c04a', 6); put(200, 236, 1, () => { box(-7, -70, 14, 60, '#e0ac3c'); poly([[-36, 4], [36, 4], [13, -18], [-13, -18]], '#e0ac3c'); curve([[-62, -160], [-60, -78, 0, -72], [60, -78, 62, -160]], '#f0c04a'); curve([[20, -76], [58, -88, 62, -160], [42, -154, 20, -76]], '#c9942c'); for (const [u, c] of [[-38, '#c23a4a'], [-12, '#3f7fb8'], [14, '#4fa06a'], [40, '#c23a4a']]) { oval(u, -122 + Math.abs(u) * 0.12, 7, 8, c); oval(u - 2, -125 + Math.abs(u) * 0.12, 2, 2.4, '#fff'); } for (let n = 0; n < 11; n++) oval(-54 + n * 10.8, -146 + Math.sin(n / 10 * 3.14) * 8, 2.8, 2.8, '#fffaf0'); oval(0, -160, 62, 15, '#fff0b8'); oval(0, -160, 55, 11.4, A.mix('#6a4a4a', '#6a1020', r)); for (let n = 0; n < 4; n++) oval(-28 + n * 18 + Math.sin(now + n) * 4, -160 + (n % 2) * 4, 9, 1.6, `rgba(${r > 0.5 ? '200,70,70' : '150,130,110'},.55)`); if (r > 0.1) for (let n = 0; n < 5; n++) { const u = m1(now * 0.12 + n / 5); glow(-30 + n * 15, -164 - u * 46, 13, 0.8 * r * Math.sin(3.14 * u), '255,226,160'); } }); for (let n = 0; n < 4; n++) limb([[238 - n * 1, 196 + n * 11], [188, 196 + n * 11]], n === 3 ? '#8f5c3c' : sk, 12); limb([[226, 190], [204, 176]], sk, 12); }); },

    hills({ now, p }) {
      const v = cam(p, now), e = p.eighth; S.sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.3, () => { glow(200, 170, 320, 0.4, '255,190,120'); }); lens(v, 1, () => {
        // 没有底的坑，在最前面
        if (p.up < 0.03 || e > 0.02) { } S.flat(206, '#5a4058'); for (let n = 0; n < 7; n++) { const x = 40 + n * 54, h = (58 + [10, 26, 38, 46, 36, 24, 12][n]) * cl(p.up * 7 - n * 0.8), y = 226 + (n % 2) * 10; if (h > 1) { poly([[x - 40, y + 4], [x - 14, y - h * 0.7], [x, y - h], [x + 16, y - h * 0.66], [x + 40, y + 4]], n % 2 ? '#8a5a6a' : '#7a4f62'); poly([[x, y - h], [x + 16, y - h * 0.66], [x + 40, y + 4], [x + 8, y + 4]], n % 2 ? '#6d465a' : '#5f3d52');
            const f = n < 5 ? ramp(p.fall, n * 0.14, n * 0.14 + 0.3) : 0, show = cl(p.up * 7 - n * 0.8 - 0.6) * (n === 6 ? 0.35 : 1); if (f < 0.98) fade(show * (1 - f), () => { put(x, y - h + 2 + f * 20, 1, () => { poly([[-7, 0], [7, 0], [5, -20], [-5, -20]], '#2a1a30'); oval(0, -25, 5, 5.6, '#2a1a30'); crownAt(0, -29, 0.66); }, f * 1.2); }); if (f > 0.3) crownAt(x + 18, y + 6, 0.62 * cl(f * 1.5), 0.6); if (n === 5 && p.fall > 0.6) glow(x, y - h - 18, 50, 0.7, '255,220,140'); } }
        poly([[-1500, 1200], [-1500, 246], [60, 250], [110, 262], [290, 262], [340, 250], [1900, 246], [1900, 1200]], '#3f2c44'); const hole = Math.max(1 - cl(p.up * 3), e); if (hole > 0.02) fade(hole, () => { oval(200, 276, 96, 17, '#1a1020'); oval(200, 279, 82, 12, '#0c0812'); g.save(); g.beginPath(); g.rect(-400, -300, 1200, 579); g.clip(); const y = lerp(330, 262, e > 0.02 ? 0.5 + 0.5 * Math.sin(now * 0.6) * 0.3 : 0.55 + 0.2 * Math.sin(now * 0.6)); hydra('scarlet', 176, y + 40, 0.72, now, { open: 0.4 }); g.restore(); curve([[104, 276], [130, 300, 200, 299], [270, 300, 296, 276], [270, 293, 200, 293], [130, 293, 104, 276]], '#5a4058'); }); });
    },
    page({ now, p }) { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 0.5 }); },
    /** 十个王排着队，把王冠放到兽的脚前 */
    ten({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [40, 120, 17], hills: ['#7a4a5f', '#5c3750'] }); lens(v, 1, () => { S.flat(218, '#7a5058'); poly([[-900, 330], [-900, 256], [330, 244], [420, 330]], '#8f3f4a'); hydra('scarlet', 366, 244, 1.05, now, { face: -1, open: 0.35, low: 0.25 }); for (let n = 0; n < 10; n++) { const u = ramp(p.give, n * 0.06, n * 0.06 + 0.4), x = 20 + (n % 5) * 34 + (n > 4 ? 14 : 0), y = 246 + (n > 4 ? 16 : 0), k = 0.62 + (n > 4 ? 0.06 : 0), w = ['king', 'king2', 'ninevehking', 'king', 'king2'][n % 5]; if (u < 0.5) person(w, x, y, { k, h1: [16, -58] }); else X.kneel(w, x, y, { k, nod: 0.3, lean: 0.3 }); if (u > 0.02) crownAt(lerp(x + 6, 226 + (n % 5) * 13, u), lerp(y - 96 * k, 252 + (n > 4 ? 11 : 0), u) - Math.sin(u * 3.14) * 34, 0.8, Math.sin(u * 3.14) * 0.6); } }); },
    lamb({ now, p }) { const v = cam(p, now); wash(['#2a2a62', '#8a6a9a', '#f0b890', '#fbe6b8']); lens(v, 0.4, () => S.ridge(204, 20, '#7a5a80', 0.012, 2)); lens(v, 1, () => { glow(200, 120, 300, 0.85 * p.on, '255,246,214'); const P = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 20) P.push([x, 236 - 66 * Math.exp(-(((x - 200) / 120) ** 2))]); P.push([1900, 1200]); poly(P, '#a88274'); for (let r = 0; r < 4; r++) for (let n = 0; n < 9 + r * 3; n++) { const W = 40 + r * 34, x = 200 + ((n + 0.5) / (9 + r * 3) - 0.5) * W * 2, y = 236 - 66 * Math.exp(-(((x - 200) / 120) ** 2)) + 10 + r * 13, on = ramp(p.folk, r * 0.15, r * 0.15 + 0.4); fade(on, () => A.little(x, y, 0.72 + r * 0.1, n % 4 ? '#fffaf0' : '#efe4d0', { face: x < 200 ? 1 : -1, skin: n % 3 ? '#a26a44' : '#6f4630' })); } R.lamb(200, 144, now, { k: 1.7, a: p.on }); for (const s of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const x = 200 + s * (112 + n * 22 + r * 8), y = 244 + r * 13; S.soldier(x, y, 0.95, '#6a2f3a', '#3a2028'); if (n % 4 === 0 && r === 0) S.banner(x, y - 14, 44, '#b8332f', now, -s); } }); },
    city({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#7a4a78', '#5c3a66'], y: 186 }); lens(v, 1, () => { box(-1600, 206, 3600, 1200, '#5a3f66'); babel(250, 214, 0.86, now, { lamps: p.a }); box(-1600, 222, 3600, 1200, '#4a3f72'); poly([[-10, 214], [520, 214], [540, 226], [-30, 226]], '#a5786a'); for (let n = 0; n < 22; n++) { const x = -60 + n * 28, h = 10 + RN[n] * 34; limb([[x, 230 + (n % 3) * 5], [x + Math.sin(now * 2 + n) * 4, 234 + h]], `rgba(255,208,120,${0.4 * p.a})`, 3); } for (let k = 0; k < 2; k++) S.sea(k, now, { base: 238 + k * 9, c: ['#463c6c', '#3a3260'][k] }); for (let n = 0; n < 4; n++) S.ship(lerp(-190 - n * 80, 260 - n * 96, p.ship), 256 + (n % 2) * 13, 0.34 + (n % 2) * 0.07, { sail: 0.9, now }); poly([[-1500, 1200], [-1500, 250], [-60, 252], [20, 262], [74, 300], [80, 1200]], '#6a4a50'); X.angel(-24, 262, now, { h: 92 }); john(24, 272, { k: 0.86, nod: -0.02, h1: [22, -46] }); limb([[44, 273], [45, 223]], '#7a5232', 3); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
