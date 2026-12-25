// 《启示录》第 12 章，「讲成故事」的写法：天上一个快要生的女人，一条等着的红龙；孩子被提到宝座那里去，龙被摔下来；它追到旷野，地张开口把河喝干；最后它站到海边的沙上，那是约翰每天早上站的地方。
// 孩子、使者只画光。龙和第 13、16 章是同一条。天上的战场、旷野、公堂写在这里，岛、海峡、宝座在 patmos-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = { ...PATMOS_FOLK, sunlady: { ...FOLK.woman, top: '#ffe9b0', cloth: '#fff1c8', shade: '#f0c878', sash: '#e8a94a', edge: '#ffffff', wrap: '#fff6dc', band: '#f0c04a' }, antipas: { ...FOLK.man, top: '#4f7f8a', cloth: '#4f7f8a', shade: '#3b626c', sash: '#e8cf9a' } };
const SKY = { cx: 200, cy: 160, z: 1, red: 0, dr: 0, tail: 0, open: 0.2, low: 0, babe: 0, up: 0, hurt: 0, reach: 0, see: 1 };
const WILD = { cx: 200, cy: 180, z: 1, wx: 260, dx: -260, wings: 0, fly: 0, river: 0, crack: 0, drink: 0, open: 0.3, run: 1, food: 0, turn: 0 };
const START = {
  sky: { ...SKY, see: 0, cx: 120, cy: 200, z: 1.5 }, wait: { ...SKY, red: 1, dr: 1, tail: 1 }, heads: { ...SKY, red: 1, dr: 1, tail: 1, cx: 150, z: 1.4 }, born: { ...SKY, red: 1, dr: 1, tail: 1, hurt: 1, cx: 130, cy: 170, z: 1.8 },
  bite: { ...SKY, red: 1, dr: 1, tail: 1, babe: 1, open: 0.6 }, hands: { ...SKY, red: 0.5, dr: 0, tail: 1, reach: 1, cx: 150, cy: 150, z: 1.3 },
  sign: { cx: 110, cy: 200, z: 1.6 }, throne: { cx: 200, cy: 170, z: 1, up: 0 },
  flee: { ...WILD, wx: 60 }, war: { cx: 200, cy: 150, z: 1, push: 0 }, war2: { cx: 290, cy: 150, z: 1.2, push: 0.35 },
  fall: { cx: 200, cy: 150, z: 1 }, page: { cx: 150, cy: 110, z: 1.3 }, voice: { cx: 110, cy: 200, z: 1.7, up: 0 },
  court: { cx: 230, cy: 170, z: 1.2, there: 1, bow: 0 }, gone: { cx: 270, cy: 180, z: 1.5, there: 0, bow: 1 }, antipas: { cx: 200, cy: 170, z: 1.2 }, joy: { cx: 200, cy: 130, z: 1.3 },
  land: { cx: 200, cy: 190, z: 1.3 }, look: { ...WILD, turn: 1, dx: 90, wx: 560, cx: 120, cy: 160, z: 1.2 }, chase: { ...WILD, dx: 0, wx: 250 }, wing: { ...WILD, dx: -40, wx: 236, cx: 250, cy: 190, z: 1.6 }, river: { ...WILD, dx: 10, wx: 270, wings: 1, fly: 0.12, open: 0.8 },
  crack: { ...WILD, dx: 10, wx: 330, wings: 1, fly: 0.2, river: 1, open: 0.8 }, touch: { cx: 170, cy: 200, z: 1.4, hand: 0 }, away: { ...WILD, dx: 10, wx: 250, wings: 1, fly: 0.5, crack: 1, drink: 1, cx: 200, cy: 130, z: 1 }, turn: { ...WILD, dx: 120, wx: 900, crack: 1, drink: 1, cx: 170, cy: 170, z: 1.25 },
  room: { cx: 200, cy: 180, z: 1.1 }, strait: { cx: 180, cy: 160, z: 1, lit: 0 }, sand: { cx: 260, cy: 170, z: 1.1 }, dawn: { cx: 220, cy: 180, z: 1.1 },
};
export const BEATS = chain(START, [
  ['天上出现了一个女人', 'sky', 9, { cx: 150, cy: 150, z: 1.15, see: 1 }],
  ['约翰先看见那些光', 'sky', 7, { cx: 122, cy: 170, z: 1.9, hurt: 1 }],
  ['旁边没有接生的人', 'sky', 7, { cx: 180, cy: 130, z: 0.66, hurt: 1 }],
  ['（约翰把这叫「兆头」', 'sign', 8, { cx: 170, cy: 170, z: 1.05 }],
  ['天的另一边红了起来', 'sky', 6, { cx: 230, cy: 160, z: 0.85, red: 1 }],
  ['「一条火红色的大龙」', 'sky', 8, { cx: 290, cy: 160, z: 1.15, dr: 1 }],
  ['它的尾巴横着一扫', 'sky', 9, { cx: 270, cy: 120, z: 0.8, tail: 1 }],
  ['然后它停住了，站在那女人面前', 'wait', 7, { cx: 226, cy: 160, z: 1 }],
  ['七个头，没有一个往别处看', 'heads', 7, { cx: 246, cy: 150, z: 1.9 }],
  ['孩子哭了第一声', 'born', 7, { cx: 134, cy: 168, z: 2, babe: 1, hurt: 0 }],
  ['七张嘴一齐扑下去', 'bite', 5, { cx: 200, cy: 170, z: 1.3, open: 1, low: 0.5, dr: 1.5 }],
  ['扑了个空', 'bite', 7, { cx: 190, cy: 90, z: 0.95, up: 1, open: 0.7, reach: 1 }],
  ['这孩子将来要用铁杖管治万国', 'throne', 8, { cx: 200, cy: 130, z: 1.35, up: 1 }],
  ['女人的两只手还伸着', 'hands', 7, { cx: 134, cy: 160, z: 2 }],
  ['她转身就跑，跑下天去', 'flee', 9, { cx: 230, cy: 190, z: 1.3, wx: 236, food: 1 }],
  ['天上打起仗来', 'war', 6, { cx: 230, cy: 150, z: 0.85 }],
  ['米迦勒带着他的天使', 'war', 8, { cx: 220, cy: 160, z: 1.1, push: 0.35 }],
  ['约翰看见白的光和红的火', 'war2', 9, { cx: 350, cy: 160, z: 0.95, push: 1 }],
  ['它被摔了下来', 'fall', 9, { cx: 200, cy: 150, z: 0.9 }],
  ['约翰把它的几个名字全写上了', 'page', 9, { cx: 130, cy: 104, z: 1.6 }],
  ['天上有个大声音说', 'voice', 8, { cx: 130, cy: 180, z: 1.4, up: 1 }],
  ['控告，就是站在审判官面前', 'court', 9, { cx: 240, cy: 158, z: 1.2, bow: 1 }],
  ['现在那个站着念的地方空了', 'gone', 7, { cx: 250, cy: 180, z: 1.9, bow: 0 }],
  ['胜过它的人，靠的是', 'antipas', 9, { cx: 200, cy: 180, z: 1.7 }],
  ['「诸天和住在其中的', 'joy', 8, { cx: 200, cy: 150, z: 0.8 }],
  ['因为龙到地上来了', 'land', 7, { cx: 200, cy: 180, z: 1.05 }],
  ['龙从地上爬起来，四面看了看', 'look', 7, { cx: 230, cy: 160, z: 0.85, turn: 0, wx: 400 }],
  ['她刚生过孩子，跑不快', 'chase', 7, { cx: 190, cy: 180, z: 1.15, dx: 60, wx: 300 }],
  ['「有大鹰的两只翅膀给了妇人。」', 'wing', 8, { cx: 250, cy: 160, z: 1.6, wings: 1, fly: 0.12 }],
  ['蛇从口里吐出水来', 'river', 9, { cx: 200, cy: 180, z: 1.1, river: 1, wx: 330, fly: 0.16 }],
  ['「大地却帮了妇人。」', 'crack', 6, { cx: 240, cy: 210, z: 1.5, crack: 1, fly: 0.4 }],
  ['地裂开一道口子', 'crack', 9, { cx: 210, cy: 210, z: 1.4, crack: 1, drink: 1, fly: 0.6 }],
  ['号角响起来以后，地一直在挨打', 'touch', 8, { cx: 176, cy: 220, z: 2, hand: 1 }],
  ['女人飞远了，飞到', 'away', 9, { cx: 240, cy: 110, z: 0.85, wx: 430, fly: 1.3 }],
  ['龙站在干了的河床边上', 'turn', 9, { cx: 170, cy: 170, z: 1.3, turn: 1 }],
  ['那女人还有别的孩子', 'room', 8, { cx: 200, cy: 190, z: 1.5 }],
  ['约翰的笔顿了一下', 'strait', 9, { cx: 200, cy: 150, z: 1.15, lit: 7 }],
  ['「它就站在海边的沙上。」', 'sand', 8, { cx: 200, cy: 170, z: 0.95 }],
  ['约翰每天早上站的，也是', 'dawn', 10, { cx: 170, cy: 170, z: 1.25 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S;
  const m1 = (x) => ((x % 1) + 1) % 1, john = (x, y, o) => person('johnold', x, y, { rim: 0.3, rimC: '255,244,214', ...o });
  /** 天上的底色、玻璃海和海面的反光（离宝座远的地方用） */
  const back = (v, now) => { wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) oval(-520 + n * 110, 180 + (n % 3) * 14, 110, 26, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); }); };
  const floor = (y) => { const q = g.createLinearGradient(0, y, 0, y + 220); q.addColorStop(0, '#cfe6ec'); q.addColorStop(0.25, '#8fc0d2'); q.addColorStop(1, '#3f6fa0'); box(-1600, y, 3600, 1300, q); };
  const shine = (now, y0 = 250) => { for (let n = 0; n < 12; n++) { const x = -300 + RN[n + 4] * 1000; limb([[x, y0 + n * 9], [x + 50 + RN[n] * 90, y0 + n * 9]], 'rgba(255,255,255,.28)', 1.4); } };
  /** 坐在玻璃海上写字的约翰：书卷摊在膝上。pen 0 停着 1 在写 */
  const writer = (x, y, now, { pen = 1, up = 0, nod = 0.24, k = 1, face = 1 } = {}) => { john(x, y, { k, face, sit: 1, seat: 12, legs: 'cross', lean: lerp(0.16, 0, up), nod: lerp(nod, -0.1, up), h1: [30 + Math.sin(now * 6) * 2.4 * pen, -27 - up * 3 + Math.cos(now * 8) * pen], h2: [22, -20] }); put(x, y, k, () => { A.scroll(31, -15, 0.95, 0.9, 0.06); const hx = 30 + Math.sin(now * 6) * 2.4 * pen, hy = -27 - up * 3 + Math.cos(now * 8) * pen; limb([[hx - 1, hy + 8], [hx + 7, hy - 9]], '#e8c07a', 2.2); }, 0, face); };
  /** 大红龙，和第 13、16 章同一条。rot 整条转多少，sil 只画影子（整条一个颜色） */
  const cv0 = (pts, c, w) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.quadraticCurveTo(...q); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); };
  const hydra = (kind, x, y, k, now, { open = 0.3, wound = 0, face = 1, low = 0, a = 1, turn = 0, tl = true, rot = 0, sil = null } = {}) => { if (a <= 0.01) return; const { poly, limb, oval } = sil ? { poly: (q) => S.poly(q, sil), limb: (q, c, z) => S.limb(q, sil, z), oval: (x0, y0, r0, r1, c, t) => S.oval(x0, y0, r0, r1, sil, t) } : S, cv = sil ? (q, c, z) => cv0(q, sil, z) : cv0; const [c, d, h, foot] = { beast: ['#d9a04a', '#b57c34', '#efc47a', '#6b4630'], scarlet: ['#c23a34', '#962a2a', '#e06a52', '#6f1f24'], dragon: ['#a8302c', '#7c2226', '#d0563e', '#5c181e'] }[kind], drag = kind === 'dragon'; fade(a, () => put(x, y, k, () => {
    const w = (n) => Math.sin(now * 1.1 + n * 1.3) * 3;
    // 尾巴、身子、脚
    if (tl) cv(drag ? [[-40, -44], [-104, -30, -112, -74], [-118, -112 + w(1), -92, -116 + w(2)]] : [[-48, -56], [-92, -54, -92, -92], [-94, -116 + w(1), -76, -118 + w(2)]], d, drag ? 15 : 9); if (drag && tl) poly([[-98, -122 + w(2)], [-76, -118 + w(2)], [-94, -106 + w(2)]], c);
    const leg = (u, q) => { limb([[u, -44], [u - 3, -20], [u, -7]], q, 19); oval(u + 6, -6, 15, 7, foot); for (const n of [0, 1, 2]) limb([[u + 10 + n * 4.4, -5], [u + 13 + n * 4.4, -1]], '#efe2c4', 2); };
    leg(-28, d); leg(38, d); oval(0, -56, 54, 26, c); oval(-30, -54, 26, 25, c); oval(34, -62, 27, 27, c); limb([[-34, -36], [26, -37]], h, 6);
    if (drag) for (let n = 0; n < 8; n++) poly([[-46 + n * 11, -74 - Math.sin(n / 7 * 3.1) * 7], [-41 + n * 11, -90 - Math.sin(n / 7 * 3.1) * 8], [-35 + n * 11, -75 - Math.sin(n / 7 * 3.1) * 7]], d); else if (kind === 'beast') for (let n = 0; n < 17; n++) { const u = -46 + n * 5.6, v = -58 + [-13, 2, 12, -7, 8, -14, 1, 13][n % 8]; oval(u, v, 4.6, 3.4, '#7a4a26'); oval(u + 0.6, v, 2, 1.4, h); }
    else for (let n = 0; n < 6; n++) cv([[-42 + n * 16, -76], [-36 + n * 16, -60, -40 + n * 16, -44]], d, 3);
    leg(-14, c); leg(24, c);
    // 七条脖子
    const H = [[-26, -128, -0.5], [4, -146, -0.32], [36, -154, -0.16], [68, -146, 0], [94, -126, 0.1], [108, -98, 0.2], [106, -68, 0.34]], ord = [0, 6, 1, 5, 2, 4, 3];
    ord.forEach((n) => { const [hx0, hy0, r] = H[n], back = n % 2 === 0 && n !== 0 ? 0 : 1, col = back ? c : d, hx = hx0 + w(n), hy = hy0 + low * (150 + hy0) * 0.7 + w(n + 3) * 0.8; const mx = lerp(32, hx, 0.35) - 12 + n * 2, my = lerp(-70, hy, 0.62); for (const [q, z] of [[col, 14], [back ? h : c, 4]]) cv([[30 + n * 2, -66 + n * 3], [mx - (z < 9 ? -3 : 0), my, hx - 5, hy + 4]], q, z);
      const o = open * (0.75 + 0.25 * Math.sin(now * 5 + n)); put(hx, hy, 0.98, () => {
        // 角
        const horn = (u, t) => { cv([[u - 3.4, -8], [u - 5 + t, -19, u + t * 2.4, -29], [u + 3 + t, -18, u + 3.4, -8]], '#f0e2be'); if (!drag) { limb([[u - 3.4 + t * 0.9, -16], [u + 3.8 + t * 0.9, -16]], '#f0c04a', 3.2); for (const q of [-3, 0.4, 3.8]) limb([[u + q + t * 0.9, -17], [u + q + t * 0.9, -21]], '#f0c04a', 1.7); } };
        if (n % 2) { horn(-7, -2.4); horn(4, 1.6); } else horn(-2, 0);
        if (drag) { oval(-1, 0, 12, 9.4, col); poly([[2, -8], [25, -3], [26, 2], [2, 4]], col); poly([[2, 5], [23, 5 + o * 9], [20, 8 + o * 9], [0, 9]], col); poly([[-9, -11], [9, -11], [10, -17], [5, -14], [0, -19], [-5, -14], [-10, -17]], '#f0c04a'); } else {
          if (kind === 'beast') oval(-5, 1, 13, 13, '#8a5426'); oval(-9, -8, 4, 4.4, d); oval(0, 0, 12, 10, col); poly([[4, -8], [20, -4], [22, 3], [6, 5]], col); oval(14, 0, 8, 5.4, h); poly([[2, 5], [19, 6 + o * 9], [15, 10 + o * 9], [-2, 10]], col); oval(20, -3, 2.6, 2, '#3a2220'); }
        if (o > 0.12) { poly([[5, 4], [20, 4], [18, 6 + o * 8], [6, 7]], '#4a1a1e'); for (const u of [9, 14, 19]) poly([[u - 1.8, 3.6], [u + 1.8, 3.6], [u, 7.4]], '#f7eeda'); }
        limb([[3, -3.6], [8, -2.6]], '#fbe39a', 2.2);
        if (n === 3 && wound > 0.02) fade(wound, () => { limb([[-9, 4], [-3, -2], [2, 3], [7, -4]], '#5a1016', 3.6); limb([[-8, 4], [-3, -1], [2, 3]], '#e0685a', 1.2); });
      }, turn > 0.5 ? -r * 0.6 : r, turn > 0.5 ? -1 : 1); });
  }, rot, face)); };
  const deep = (v, now, red = 0) => { wash([R.mix('#080b2c', '#1c0a24', red), R.mix('#161d58', '#3a1636', red), R.mix('#3a3f86', '#7a2c3c', red)]); };
  /** 披着太阳的女人：脚下弯月，头上十二颗星。hurt 弯腰捂着肚子，reach 双手往上伸 */
  const lady = (x, y, now, { hurt = 0, reach = 0, babe = 0, moon = 1, face = 1, step = null, k = 1, sun = 1, wings = 0, lean = 0 } = {}) => put(x, y, k, () => {
    glow(0, -62, 190 * sun, 0.75, '255,214,120'); glow(0, -62, 104, 0.95, '255,238,180'); if (sun > 0.6) for (let n = 0; n < 18; n++) { const t = n * 0.349 + now * 0.05, r = 84, q = 104 + (n % 2) * 16 + Math.sin(now * 1.5 + n) * 4; poly([[Math.cos(t - 0.05) * r, -62 + Math.sin(t - 0.05) * r], [Math.cos(t) * q, -62 + Math.sin(t) * q], [Math.cos(t + 0.05) * r, -62 + Math.sin(t + 0.05) * r]], 'rgba(255,226,140,.5)'); }
    if (moon) { g.beginPath(); g.arc(0, -16, 44, 0.12 * Math.PI, 0.88 * Math.PI); g.quadraticCurveTo(0, 26, 41, 0); g.closePath(); g.fillStyle = '#f2f0e4'; g.fill(); }
    if (wings > 0.02) for (const s of [-1, 1]) R.wing(-6 + s * 5, -74, 88 * wings, (s > 0 ? -0.62 : Math.PI + 0.62) + Math.sin(now * 3.4) * 0.22 * s, '#8a6240', '#5f4029', now, 8, 0.13);
    const b = Math.sin(now * 2.2) * 0.02 * hurt; person('sunlady', 0, 0, { face, step, lean: 0.2 * hurt + b + lean, nod: 0.2 * hurt - 0.16 * reach + 0.14 * babe, h1: [lerp(lerp(18, 17, hurt), lerp(32, 44, reach), Math.max(reach, babe * 0.2)), lerp(lerp(-56, -48, hurt), -118, reach)], h2: [lerp(lerp(12, 12, hurt), 28, reach), lerp(lerp(-50, -46, hurt), -126, reach)], rim: 0.6, rimC: '255,250,226' });
    const hx = 5 * face * (1 + hurt * 3 + lean * 18); for (let n = 0; n < 12; n++) { const t = Math.PI * (1.06 + n * 0.08), sx = hx + Math.cos(t) * 32, sy = -92 + Math.sin(t) * 31; const P = []; for (let i = 0; i < 10; i++) { const u = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? 1.7 : 4.2 + 0.5 * Math.sin(now * 2.4 + n); P.push([sx + Math.cos(u) * d, sy + Math.sin(u) * d]); } poly(P, '#fffdf0'); } });
  const LX = 122, LY = 232;
  const heavens = ({ now, p }) => { const v = cam(p, now), T = p.tail; deep(v, now, p.red * 0.7); lens(v, 0.8, () => { if (p.red > 0.02) { glow(470, 190, 420, 0.8 * p.red, '226,70,44'); glow(420, 230, 240, 0.6 * p.red, '255,130,70'); }
      for (let n = 0; n < 130; n++) { const x = -420 + RN[n] * 1300, y = -260 + RN[n + 140] * 470, r = 0.9 + RN[n + 290] * 1.5, hit = x > 170 && x < 560 ? 1 : 0; if (!hit) { oval(x, y, r, r, `rgba(255,250,230,${0.55 + 0.35 * Math.sin(now * 1.7 + n)})`); continue; } const q = cl(T * 1.7 - (560 - x) / 560); if (q >= 1) continue; const fx = x - q * 120, fy = y + q * q * 420; if (q > 0.01) limb([[fx + 26, fy - 46 * q - 8], [fx, fy]], `rgba(255,214,150,${0.8 * (1 - q)})`, 2); oval(fx, fy, r * 1.3, r * 1.3, `rgba(255,250,230,${1 - q * 0.6})`); } });
    lens(v, 1, () => { if (p.see > 0.01) fade(p.see, () => lady(LX, LY, now, { hurt: p.hurt, reach: p.reach, babe: p.babe * (1 - p.up) })); const dx = lerp(620, 332, Math.min(1, p.dr)) - Math.max(0, p.dr - 1) * 110; if (p.dr > 0.01) { if (T > 0.01 && T < 0.99) { const t = lerp(-0.15, -2.7, T), P = []; for (let i = 0; i <= 16; i++) { const u = i / 16, a = t + (1 - u) * 0.9; P.push([dx + 40 + Math.cos(a) * u * 330, 190 + Math.sin(a) * u * 270]); } for (let i = 1; i < P.length; i++) limb([P[i - 1], P[i]], '#a8302c', 34 - i * 1.7); } for (const [u, w, r] of [[-60, 8, 40], [-10, 2, 50], [50, 8, 44]]) oval(dx + u, 252 + w, r * 1.3, r * 0.4, 'rgba(110,40,56,.75)'); hydra('dragon', dx, 254, 1.05, now, { face: -1, open: p.open, low: p.low, tl: !(T > 0.01 && T < 0.99) }); }
      if (p.babe > 0.02) { const u = p.up; R.lamb(lerp(LX + 24, 190, u), lerp(LY - 60, -120, u), now, { k: 0.62, a: p.babe }); if (u > 0.02 && u < 0.98) for (const [w, a] of [[26, 0.2], [12, 0.4]]) limb([[lerp(LX + 24, 190, Math.max(0, u - 0.35)), lerp(LY - 60, -120, Math.max(0, u - 0.35))], [lerp(LX + 24, 190, u), lerp(LY - 60, -120, u)]], `rgba(255,246,214,${a})`, w); if (u > 0.02) glow(190, -190, 240, 0.9 * u, '255,244,206'); } }); };
  /** 旷野：龙在左，女人往右跑 */
  const wild = ({ s, now, p }) => { const v = cam(p, now), C = 212; S.sky('dusk', v, now, { sun: null, hills: ['#8a5a62', '#6f4658'], y: 206 }); lens(v, 1, () => { S.flat(232, '#b98a68'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1500, 244 + RN[n + 50] * 80, 14, 2, 'rgba(90,50,50,.2)'); for (const [x, k] of [[-120, 1.2], [392, 1.4], [520, 1]]) S.rock(x, 244, k, '#8f6a5e', '#74524e'); for (const x of [46, 160, 344, 470]) { for (let n = 0; n < 7; n++) limb([[x, 246], [x + (n - 3) * 6, 232 - (n % 3) * 5], [x + (n - 3) * 9, 226 + (n % 2) * 6]], '#5f4a3e', 1.8); }
      if (p.crack > 0.02) { const w = 34 * p.crack; poly([[C - w, 246], [C - w * 0.4, 241], [C + w * 0.5, 243], [C + w, 248], [C + w * 0.7, 268], [C + w * 1.1, 290], [C + w * 0.5, 330], [C - w * 0.2, 330], [C - w * 0.8, 296], [C - w * 0.5, 270]], '#2a1820'); limb([[C - w, 246], [C - w * 0.5, 270], [C - w * 0.8, 296], [C - w * 0.2, 330]], '#8a5f4c', 3); limb([[C + w, 248], [C + w * 0.7, 268], [C + w * 1.1, 290], [C + w * 0.5, 330]], '#d9a884', 2.4); }
      const mx = p.dx + 118 * 0.95, r = p.river, dk = p.drink; if (r > 0.01 && dk < 0.99) { const far = lerp(mx, p.wx - 14, r), x1 = p.crack > 0.2 ? lerp(far, C, cl(p.crack * 1.2)) : far, x0 = lerp(mx, C, dk), top = [], bot = []; for (let i = 0; i <= 22; i++) { const u = i / 22, x = lerp(x0 - (dk < 0.05 ? 0 : 6), x1, u); top.push([x, 240 - Math.sin(u * 3) * 5 + Math.sin(i * 1.1 - now * 6) * 3]); bot.push([x, 274 + Math.sin(i * 0.9 - now * 4) * 3 - Math.pow(1 - u, 4) * 26]); } poly([...top, ...bot.reverse()], '#3f7f9a'); limb(top.map(([x, y]) => [x, y + 2]), 'rgba(255,255,255,.75)', 3); for (let n = 0; n < 8; n++) { const u = m1(n / 8 + now * 0.7), x = lerp(x0, x1, u); limb([[x, 250 + (n % 4) * 5], [x + 14, 249 + (n % 4) * 5]], 'rgba(220,240,246,.6)', 1.8); }
        if (dk < 0.1) for (const [u, y] of [[112, 114], [125, 88], [123, 58]]) { const a = [p.dx + u, 252 - y]; cv0([a, [a[0] + 26, a[1] + 6, a[0] + 34, 248]], '#4f93ae', 11); cv0([a, [a[0] + 26, a[1] + 4, a[0] + 34, 246]], 'rgba(230,246,250,.6)', 3); } if (p.crack > 0.2) for (let n = 0; n < 12; n++) { const u = m1(now * 0.9 + n / 12); limb([[C - 16 + (n % 5) * 7, 250 + u * 60], [C - 16 + (n % 5) * 7, 262 + u * 62]], `rgba(150,206,222,${0.9 * (1 - u)})`, 5); } else for (let n = 0; n < 12; n++) { const u = m1(now * 1.1 + n / 12); oval(x1 + (RN[n] - 0.3) * 34 * u, 246 - Math.sin(Math.PI * u) * (18 + RN[n + 9] * 24), 2.6, 2.6, 'rgba(226,244,250,.9)'); } }
      if (p.dx > -200) hydra('dragon', p.dx, 254, 0.95, now, { open: p.open, face: p.turn > 0.5 ? -1 : 1, low: 0.18 * Math.max(0, 1 - Math.abs(p.turn - 0.5) * 2) }); if (p.dx > -200 && p.run && s < 3.4) for (let n = 0; n < 6; n++) { const u = m1(now * 1.4 + n / 6); poly([[p.dx + 20 + n * 9 + u * 14, 256 - Math.sin(Math.PI * u) * 16], [p.dx + 27 + n * 9 + u * 14, 252 - Math.sin(Math.PI * u) * 16], [p.dx + 29 + n * 9 + u * 14, 259 - Math.sin(Math.PI * u) * 16]], '#74524e'); }
      if (p.food > 0.3) { const f = cl(p.food * 2 - 1); S.palm(330, 246, 0.9, now); X.angel(300, 252, now, { h: 92, a: f }); fade(f, () => { S.jar(276, 256, 0.62, '#b8704a'); for (let n = 0; n < 3; n++) oval(252 + n * 8 - (n === 2 ? 12 : 0), 254 - (n === 2 ? 5 : 0), 6.4, 4, '#d9a05a'); }); }
      if (p.wx < 800) { const y = 254 - p.fly * 120, going = p.fly < 0.05 && !(p.food > 0.9) && s < 7.6; lady(p.wx, y, now, { moon: 0, sun: 0.55, step: going ? now * 5.4 : null, lean: p.wings > 0.5 ? 0.14 : 0.05, wings: p.wings, k: p.fly > 0.7 ? lerp(0.92, 0.5, cl((p.fly - 0.7) / 0.6)) : 0.92 }); } }); };
  const war = ({ now, p }) => { const v = cam(p, now), q = p.push, dx = lerp(196, 312, q) + 172; deep(v, now, 0.5); lens(v, 0.8, () => { S.stars(0.6, now); glow(-40, 90, 380, 0.7, '226,236,255'); glow(520, 200, 380, 0.7, '226,70,44'); }); lens(v, 1, () => { const f = lerp(196, 312, q);
      for (let n = 0; n < 16; n++) { const u = Math.sin(now * 1.7 + n * 1.9) * 0.5 + 0.5, x = f - 40 - (n % 4) * 42 + u * 18, y = 92 + Math.floor(n / 4) * 42 + (n % 2) * 12; put(x, y, 1, () => { for (const s2 of [-1, 1]) R.curve([[0, -6], [s2 * 12, -28, s2 * 21, -20], [s2 * 18, -2, 0, 6]], 'rgba(214,226,255,.6)'); oval(0, 0, 4.4, 17, 'rgba(255,255,255,.95)'); limb([[4, -4], [24, -10]], 'rgba(255,252,226,.95)', 2.2); }, 0.1); } X.angel(f - 6, 268, now, { h: 150, bright: 1.3 }); limb([[f + 8, 196], [f + 58, 176]], 'rgba(255,252,226,.95)', 4.4);
      for (let n = 0; n < 14; n++) { const u = Math.sin(now * 2.1 + n * 2.3) * 0.5 + 0.5, x = f + 52 + (n % 4) * 48 - u * 20 + q * 20, y = 70 + Math.floor(n / 4) * 42 + (n % 2) * 12; cv0([[x + 26, y - 4], [x + 10, y - 9, x, y]], 'rgba(226,80,44,.85)', 8); cv0([[x + 18, y - 3], [x + 8, y - 6, x, y]], 'rgba(255,170,90,.9)', 4); } hydra('dragon', dx, 268, 1.08, now, { face: -1, open: 0.9 });
      for (let n = 0; n < 9; n++) { const u = m1(now * 1.3 + n / 9), t = n * 2.4, r = 6 + u * 34; limb([[f + 60 + Math.cos(t) * r, 150 + (n % 3) * 34 + Math.sin(t) * r], [f + 60 + Math.cos(t) * (r + 9), 150 + (n % 3) * 34 + Math.sin(t) * (r + 9)]], `rgba(255,240,190,${1 - u})`, 2.4); } }); };
  const court = ({ now, p }) => { const v = cam(p, now); wash(['#2a2450', '#5a4a80', '#b99ab0']); lens(v, 1, () => { glow(60, 120, 250, 0.9, '255,240,200'); box(-1600, 238, 3600, 900, '#6a5a86'); box(-1600, 238, 3600, 4, '#e6bd62'); for (let n = 0; n < 3; n++) box(-60 - n * 10, 226 + n * 8, 190 + n * 20, 9, n % 2 ? '#e6bd62' : '#fbe9b8', 1); R.the(40, 226, now, { h: 150 }); if (p.there > 0.5) hydra('dragon', 352, 232, 1.12, now, { face: -1, open: 0.7, sil: '#33285a' }); box(262, 228, 92, 22, '#4a3d68', 2); box(256, 222, 104, 8, '#8a7aa6', 2);
      if (p.there > 0.5) {  limb([[284, 150], [284, 222]], '#6b4630', 5); limb([[270, 222], [298, 222]], '#6b4630', 5); put(278, 154, 1, () => { box(-9, -4, 18, 118, '#d9c9a0', 1); for (let n = 0; n < 12; n++) limb([[-6, 4 + n * 9], [4 - (n % 3) * 3, 4 + n * 9]], 'rgba(90,40,40,.6)', 1.6); box(-13, -8, 26, 7, '#8a5a34', 2); poly([[-9, 112], [9, 112], [16, 124], [-4, 126]], '#c4b288'); }); } else { limb([[268, 262], [330, 268]], '#d9c9a0', 6); for (let n = 0; n < 8; n++) { const u = m1(now * 0.13 + n / 8); oval(270 + RN[n] * 80, 222 - u * 90, 1.6, 1.6, `rgba(255,246,214,${0.8 * Math.sin(Math.PI * u)})`); } glow(308, 200, 90, 0.5, '255,244,214'); }
      john(184, 262, { face: p.there > 0.5 ? -1 : 1, nod: 0.3 * p.bow - 0.02, lean: 0.12 * p.bow, h1: [14, -44], h2: [10, -42] }); }); };

  return {
    sky: heavens, wait: heavens, heads: heavens, born: heavens, bite: heavens, hands: heavens,
    sign({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); shine(now); lady(286, 176, now, { k: 0.62, hurt: 1 }); writer(100, 262, now, { pen: 0, up: 1 }); }); },
    throne({ now, p }) { const v = cam(p, now); R.heaven(v, now, { living: 1, light: 1.1 }); lens(v, 1, () => { const u = p.up; if (u < 0.98) for (const [w, a] of [[30, 0.2], [14, 0.4]]) limb([[200, lerp(420, 220, u)], [200, lerp(330, 176, u)]], `rgba(255,246,214,${a})`, w); R.lamb(200, lerp(330, 176, u), now, { k: 0.8 }); }); },
    flee: wild, look: wild, chase: wild, wing: wild, river: wild, crack: wild, away: wild, turn: wild,
    war, war2: war, court, gone: court,
    fall({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0.2, 7), x = lerp(320, 170, u), y = lerp(20, 164, u * u); deep(v, now, 0.4); lens(v, 0.8, () => { S.stars(0.7, now); glow(330, -110, 260, 0.9, '236,242,255'); }); lens(v, 1, () => { S.ridge(268, 22, '#3a2a48', 0.012, 1); box(-1600, 286, 3600, 900, '#2a1e38'); for (const [w, c, a] of [[92, '200,48,36', 0.3], [56, '232,84,46', 0.45], [24, '255,170,90', 0.6]]) poly([[352, -170], [360, -170], [x + w * 0.5, y - 10], [x - w * 0.5, y + 6]], `rgba(${c},${a})`); hydra('dragon', x, y + 40, 0.74, now, { open: 0.9, face: -1, rot: 0.5 + u * 1.7 }); }); },
    page({ s, now, p }) { const v = cam(p, now); R.page(v, now, { lines: lerp(0.3, 0.85, ramp(s, 0, 9)) }); },
    voice({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); shine(now); S.above(110, 262, 0.9 * p.up, now); writer(90, 264, now, { pen: 1 - p.up, up: p.up }); }); },
    antipas({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#2a2a54', '#1f2048'], y: 206 }); lens(v, 0.8, () => { S.ridge(150, 60, '#23234c', 0.02, 3); for (let n = 0; n < 9; n++) A.block(-60 + n * 58, 218, 54, 32 + RN[n] * 30, { time: 'night', lit: n % 2, seed: n }); }); lens(v, 1, () => { S.flat(234, '#2c2c54'); glow(236, 190, 150, 0.7, '255,206,120'); john(166, 262, { h1: [26, -56], nod: 0.02, rim: 0.6, rimC: '255,214,140' }); person('antipas', 240, 262, { face: -1, h1: [30, -70], h2: [16, -52], rim: 0.6, rimC: '255,214,140' }); S.oil(208, 190, 1, now, 1); }); },
    joy({ now, p }) { const v = cam(p, now); R.heaven(v, now, { host: 1, living: 1, harps: 1 }); },
    land({ s, now, p }) { const v = cam(p, now), q = ramp(s, 0, 1.2); S.sky('dusk', v, now, { sun: null, hills: ['#8a5a62', '#6f4658'], y: 206 }); lens(v, 1, () => { S.flat(232, '#b98a68'); oval(200, 258, 130, 16, '#7a5248'); oval(200, 262, 108, 11, '#5f3d3a'); for (let n = 0; n < 9; n++) limb([[200 + Math.cos(n * 0.7) * 120, 260 + Math.sin(n * 0.7) * 14], [200 + Math.cos(n * 0.7) * 165, 262 + Math.sin(n * 0.7) * 26]], '#6f483f', 2.6); hydra('dragon', 196, 266, 0.98, now, { open: 0.3 + 0.7 * ramp(s, 2, 3.4), low: 0.75 * (1 - ramp(s, 1.4, 3.6)) }); for (let n = 0; n < 14; n++) { const t = n * 0.45, r = 60 + q * 90 + (n % 3) * 16; oval(200 + Math.cos(t) * r, 262 - Math.abs(Math.sin(t)) * 30 * q - s * 3, 34, 17, `rgba(214,180,156,${0.45 * Math.max(0, 1 - s / 5)})`); } }); },
    touch({ now, p }) { const v = cam(p, now), h = p.hand; R.isle(v, now, { time: 'day' }); lens(v, 1, () => { glow(212, 262, 46, 0.5 * h, '255,226,150'); john(166, 264, { sit: 1, seat: 12, legs: 'cross', lean: lerp(0.1, 0.52, h), nod: 0.14, h1: [lerp(24, 44, h), lerp(-34, -5, h)], h2: [18, -24] }); for (const [x, k] of [[226, 1], [234, 0.7]]) { limb([[x, 263], [x + 1, 263 - 11 * k]], '#6f8a4a', 1.8); oval(x + 4, 263 - 11 * k, 4 * k, 2 * k, '#86a45a', -0.5); oval(x - 3, 263 - 8 * k, 3.6 * k, 1.8 * k, '#7a9850', 0.5); } }); },
    room({ now, p }) { const v = cam(p, now); wash(['#4a342e', '#8a5f48', '#a87a58']); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#6b4a3a'); for (let n = 0; n < 18; n++) box(-300 + RN[n] * 900, 20 + RN[n + 20] * 190, 30, 5, 'rgba(60,34,28,.16)', 2); box(300, 80, 54, 62, '#1d2350', 3); box(294, 74, 66, 7, '#5a3c30'); g.save(); g.beginPath(); g.rect(300, 80, 54, 62); g.clip(); for (let n = 0; n < 8; n++) oval(304 + RN[n] * 46, 84 + RN[n + 9] * 44, 1, 1, '#fff'); g.restore(); glow(200, 190, 220, 0.8, '255,206,120'); for (const [w, x, f, k] of [['elder', 84, 1, 1], ['woman', 128, 1, 1], ['child', 164, 1, 0.66], ['servant', 246, -1, 1], ['woman2', 290, -1, 1], ['man', 332, -1, 1]]) person(w, x, 266, { face: f, k, sit: 1, seat: 12, legs: 'cross', nod: 0.08 + 0.03 * Math.sin(now + x), h1: [20, -30], h2: [16, -28], rim: 0.6, rimC: '255,214,140' }); A.table(200, 276, 70, 'day'); S.oil(200, 254, 1.2, now, 1); A.scroll(176, 252, 0.7, 1, 0); }); },
    strait({ now, p }) { const v = cam(p, now); R.strait(v, now, { time: 'night', lit: p.lit }); lens(v, 1, () => john(30, 246, { k: 0.34, rim: 0.6 })); },
    sand({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'night' }); lens(v, 1, () => { for (let n = 0; n < 7; n++) { const x = 330 - n * 22; oval(x, 268 + (n % 2) * 8, 9, 3, 'rgba(20,16,40,.4)'); } hydra('dragon', 176, 262, 0.98, now, { face: -1, open: 0.25 }); }); },
    dawn({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dawn' }); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = 184 + n * 32, y = 266 + (n % 2) * 14; oval(x, y, 8, 4.4, 'rgba(90,50,60,.4)'); for (const [u, w] of [[-9, -3.6], [-11.4, 0], [-9, 3.6]]) oval(x + u, y + w, 2.4, 1.6, 'rgba(90,50,60,.45)'); } john(146, 254, { face: -1, h1: [20, -54], nod: 0.02 }); limb([[125, 256], [126, 200]], '#7a5232', 3.2); R.desk(now, { time: 'dawn' }); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
