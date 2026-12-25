// 《创世记》第 48 章，「讲成故事」的写法：约瑟替看不见的父亲把两个儿子摆好位置，父亲却把两只手交叉了过去。
// 全章的眼睛是那两只手（cross，从正面看）；其余在同一顶帐篷里（bed，和第 47 章一样），老人讲到哪里，画面就去哪里。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BROTHERS, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const START = {
  court: { cx: 220, cy: 150, z: 1.05, run: 1, sons: 0 }, ride: { cx: 200, cy: 150, z: 1 },
  // tw 1：老人的姿势从上一刻慢慢变过来；0：一开始就是这个样子
  bed: { cx: 230, cy: 150, z: 1.05, tw: 0, up: 0, edge: 0, tell: 0, near: 0, bow: 0, hug: 0, blur: 0, night: 0, jx: 268, news: 0 },
  luz: { cx: 200, cy: 150, z: 1.1, light: 0 }, land: { cx: 200, cy: 150, z: 1, walk: 0, plot: 0 },
  grave: { cx: 200, cy: 150, z: 1.05 }, coat: { cx: 190, cy: 160, z: 1.3 },
  cross: { cx: 200, cy: 150, z: 1, reach: 0, lift: 0, jos: 0, bless: 0 },
  flock: { cx: 200, cy: 150, z: 1.1 }, many: { on: 0 }, isaac: { cx: 200, cy: 150, z: 1.1 }, home: { cx: 200, cy: 150, z: 1.1 },
  out: { cx: 200, cy: 150, z: 1.1, come: 0 },
};
export const BEATS = chain(START, [
  ['来报信的人还没有喘过气', 'court', 6, { cx: 252, cy: 170, z: 1.75 }],
  ['他叫上两个儿子', 'court', 7, { cx: 300, cy: 160, z: 1.35, sons: 1 }],
  ['车往歌珊跑', 'ride', 8, { cx: 236, cy: 154, z: 0.92 }],
  ['可是，不要是今天', 'ride', 5, { cx: 246, cy: 148, z: 2.5 }],
  ['有人先跑进帐篷', 'bed', 6, { cx: 196, cy: 160, z: 1.35, news: 1, up: 0 }],
  ['他用手撑住床', 'bed', 7, { cx: 146, cy: 172, z: 2.2, tw: 1, up: 1, news: 1 }],
  ['他讲起一个很远的地方', 'luz', 8, { cx: 200, cy: 152, z: 1.2 }],
  ['人数增多', 'luz', 7, { cx: 156, cy: 168, z: 1.6, light: 1 }],
  ['又要把这地赐给你', 'land', 7, { cx: 200, cy: 142, z: 0.8 }],
  ['接着，老人说了一句', 'bed', 8, { cx: 246, cy: 158, z: 1.15, up: 1, tell: 1 }],
  ['互相看了一眼', 'bed', 6, { cx: 346, cy: 172, z: 2.2, tell: 1, tw: 1 }],
  ['我就把她葬在', 'grave', 8, { cx: 200, cy: 164, z: 1.35 }],
  ['那里有两个模糊的影子', 'bed', 7, { cx: 420, cy: 168, z: 1.8, up: 1, tw: 0, tell: 0, blur: 1, jx: 280 }],
  ['两个年轻人跪到他膝前', 'bed', 8, { cx: 250, cy: 170, z: 1.8, tw: 1, edge: 1, near: 1, hug: 1, blur: 0, jx: 350 }],
  ['有二十二年，他都以为', 'coat', 7, { cx: 184, cy: 184, z: 2.1 }],
  ['脸贴着帐篷里的土', 'bed', 8, { cx: 270, cy: 178, z: 1.5, up: 1, edge: 1, bow: 1, jx: 300 }],
  ['父亲看不见，他就替父亲摆好位置', 'cross', 8, { cx: 206, cy: 158, z: 0.95, jos: 1 }],
  ['两条胳膊在半空里交叉了过去', 'cross', 8, { cx: 200, cy: 150, z: 1.12, reach: 1 }],
  ['右手落在小的头上', 'cross', 6, { cx: 214, cy: 176, z: 1.85, reach: 1 }],
  ['从我出生直到今天', 'flock', 9, { cx: 214, cy: 156, z: 1.3 }],
  ['愿他们在这地上繁衍', 'many', 8, { on: 1 }],
  ['他一直盯着那两只手', 'cross', 6, { cx: 296, cy: 168, z: 1.6, reach: 1, jos: 1 }],
  ['他伸手托住父亲的右手', 'cross', 8, { cx: 250, cy: 160, z: 1.3, lift: 1 }],
  ['可是它不动', 'cross', 6, { cx: 272, cy: 166, z: 2.5, lift: 0.3 }],
  ['「我知道，我儿，我知道。」', 'cross', 7, { cx: 206, cy: 116, z: 2, lift: 0.3 }],
  ['大的那一个「也要成为', 'cross', 7, { cx: 158, cy: 176, z: 1.6, lift: 0.3 }],
  ['也有一个眼睛看不见的老父亲', 'isaac', 9, { cx: 182, cy: 176, z: 1.75 }],
  ['那个小儿子，就是雅各', 'isaac', 6, { cx: 206, cy: 176, z: 2.6 }],
  ['这一回，没有人骗这个老人', 'cross', 7, { cx: 212, cy: 154, z: 1, reach: 1, jos: 1, lift: 0 }],
  ['很多犹太人家在安息日', 'home', 8, { cx: 232, cy: 176, z: 1.5 }],
  ['靠在床头喘气', 'bed', 7, { cx: 176, cy: 162, z: 1.55, up: 0.55, edge: 0, bow: 0, jx: 262, night: 0.5 }],
  ['把你们带回你们祖先的地方去', 'land', 9, { cx: 200, cy: 158, z: 1.05, walk: 1 }],
  ['他还给了约瑟一份地', 'land', 7, { cx: 318, cy: 172, z: 1.7, walk: 0, plot: 1 }],
  ['父亲留给他的，是老家', 'out', 8, { cx: 226, cy: 158, z: 1.5 }],
  ['灯点起来了', 'bed', 7, { cx: 118, cy: 172, z: 2.3, up: 0.5, edge: 0, jx: 262, night: 1 }],
  ['十二个儿子都得来', 'out', 8, { cx: 230, cy: 146, z: 0.95, come: 1 }],
]);

const LAD = { hair: '#17131a', edge: '#f0b451', gown: 1 };
const CAST = {
  ...BROTHERS,
  manasseh: { ...LAD, skin: '#ad744c', top: '#c4694a', cloth: '#f3ecda', shade: '#d2c8ae', sash: '#e0a040' }, ephraim: { ...LAD, skin: '#b8805a', top: '#5f9a72', cloth: '#f3ecda', shade: '#d2c8ae', sash: '#2f7fa0' },
  blurred: { skin: '#4a3440', hair: '#4a3440', top: '#4a3440', edge: '#4a3440', cloth: '#4a3440', shade: '#4a3440', sash: '#4a3440', far: '#4a3440', gown: 1 },
  dressed: { skin: '#b07850', hair: '#2a1c1a', top: '#a8542f', edge: '#6a4a34', cloth: '#a8542f', shade: '#823e22', sash: '#4a2a1c', gown: 1 }, // 雅各年轻时，穿着哥哥的衣服
  runner: { skin: '#94603d', hair: '#1d1518', top: '#d8c9a8', edge: '#e8cf9a', cloth: '#d8c9a8', shade: '#b5a582', sash: '#7a5a3a' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, CAST), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, wash, cam, sky, flat, tent, sheep, palm, oil, rock, staff, stars, ridge } = S;
  const person = (who, x, y, o) => (who === 'josephlord' ? E.lord(x, y, o) : S.person(who, x, y, o)); // 掌权的约瑟多一条金链
  const fr = (u) => ((u % 1) + 1) % 1;
  /** 跪着：站着的人往下沉，小腿放平在后面；手的位置照旧从脚底算起，要减掉 25 */
  const kneel = (who, x, y, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1, c = o.shin ?? '#9a7a55'; limb([[x + 2 * f * k, y - 5 * k], [x - 21 * f * k, y - 4 * k]], c, 9 * k); g.save(); g.beginPath(); g.rect(x - 300, y - 400, 600, 400); g.clip(); person(who, x, y + 24 * k, { ...o, h1: o.h1 && [o.h1[0], o.h1[1] - 24], h2: o.h2 && [o.h2[0], o.h2[1] - 24] }); g.restore(); };
  const column = (x, y0, y1, w = 26) => E.column(x, y1, y1 - y0, w);
  const room = (v, now, night) => {
    wash(['#3a2a30', '#4f3a3c', '#5f4642']);
    lens(v, 1, () => {
      for (let n = -20; n < 26; n++) poly([[n * 62, -500], [n * 62 + 26, -500], [n * 62 + 20 + (n % 3) * 3, 232], [n * 62 + 2, 232]], '#684c48');
      flat(230, '#6f5240'); poly([[-1500, 232], [1900, 232], [1900, 238], [-1500, 238]], '#84634b'); for (const [x, w, c] of [[180, 380, '#8c3f3a'], [180, 360, '#a8543f']]) oval(x + 30, 252, w / 2, w * 0.045, c);
      // 门口，望得见外面
      const sk = night ? ['#141a40', '#2f3566'] : ['#e8a468', '#f6d9a0']; const q = g.createLinearGradient(0, 100, 0, 232); q.addColorStop(0, sk[0]); q.addColorStop(1, sk[1]); poly([[384, 232], [396, 108], [462, 108], [476, 232]], q); poly([[386, 232], [388, 212], [420, 204], [450, 210], [474, 206], [476, 232]], night ? '#23284f' : '#8f7a5a'); poly([[372, 232], [388, 96], [404, 96], [388, 232]], '#4a3438'); poly([[488, 232], [468, 96], [452, 96], [468, 232]], '#4a3438'); limb([[384, 96], [472, 96]], '#2f2228', 6);
      limb([[36, 232], [36, -300]], '#8a5f3e', 8);
      box(62, 176, 6, 56, '#8a5a34'); box(58, 173, 14, 5, '#b98d5a', 2); oil(64, 172, 1.05, now);
      // 床：左边是床头
      box(92, 168, 9, 64, '#7a4a2c', 3); box(236, 202, 8, 30, '#7a4a2c', 2); box(96, 204, 146, 9, '#8f5a36', 2); box(98, 190, 142, 16, '#e0d2b4', 6); poly([[128, 189], [240, 189], [243, 212], [132, 212]], '#8c5a6a'); for (const u of [150, 176, 202, 226]) limb([[u, 190], [u + 1, 211]], '#d9b060', 2.4); oval(114, 187, 17, 7, '#f3e9d2');
    });
  };
  /** 正面看的一只手，手指搭在头发上 */
  const palmDown = (x, y, c, d) => { oval(x, y, 13, 10.5, c); for (let n = 0; n < 4; n++) limb([[x - 8.4 + n * 5.6, y + 2], [x - 9.6 + n * 6.4, y + 15 - Math.abs(n - 1.5) * 2]], c, 5.2); for (let n = 0; n < 3; n++) limb([[x - 5.6 + n * 5.6, y + 5], [x - 6.4 + n * 6.2, y + 13]], d, 1); };
  /** 从背后看的一个孩子：头发、脖子、肩膀 */
  const lad = (x, y, k, top, dark, skin) => put(x, y, k, () => { poly([[-40, 62], [-34, 44], [-14, 34], [14, 34], [34, 44], [40, 62], [46, 260], [-46, 260]], top); limb([[-34, 48], [-14, 37], [14, 37], [34, 48]], top, 8); poly([[14, 38], [36, 48], [46, 260], [18, 260]], dark); box(-9, 18, 18, 22, skin); limb([[-13, 39], [0, 43], [13, 39]], '#f0b451', 4); oval(0, 0, 26, 28, '#17131a'); poly([[-26, 0], [26, 0], [22, 25], [-22, 25]], '#17131a'); oval(-7, -9, 9, 6, 'rgba(120,96,110,.35)', -0.5); });
  return {
    /** 约瑟家的廊下，有人跑进来 */
    court({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#c9a87c', '#a89464'] });
      lens(v, 1, () => { flat(228, '#d8b078'); for (const x of [-60, 100, 260, 420, 580, 740, -220]) column(x, 20, 228, 22); box(-1600, 6, 3600, 16, '#e6c48c'); box(-1600, -4, 3600, 10, '#2f6f95'); for (const x of [30, 340]) { box(x - 13, 212, 26, 18, '#b8523f', 3); S.bush(x, 214, 1, '#4f8a5a'); } box(292, 214, 44, 18, '#a87440', 3); const up = true; person('josephlord', 306, 236, { face: -1, sit: up ? 0 : 1, seat: 24, nod: up ? 0.06 : 0.25, h1: up ? [20, -46] : [26, -40] }); const x = lerp(-90, 216, p.run); S.person('runner', x, 240, { step: p.run < 0.985 ? now * 9 : null, lean: 0.24, h1: p.run < 0.985 ? [20, -58] : [31, -50], nod: 0.05 }); if (B.p.sons) { S.person('manasseh', lerp(470, 352, ramp(p.sons, 0, 1)), 240, { face: -1, step: p.sons < 0.98 ? now * 5 : null, nod: 0.05, h1: [14, -44] }); S.person('ephraim', lerp(520, 388, ramp(p.sons, 0, 1)), 243, { face: -1, k: 0.95, step: p.sons < 0.98 ? now * 5 + 1 : null, nod: 0.05, h1: [14, -44] }); } });
    },
    /** 去歌珊的路上：两辆马车 */
    ride({ now, p }) {
      const v = cam(p, now), run = now * 90; sky('dawn', v, now, { sun: [330, 96, 18], hills: ['#a8828e', '#8f7a72'] });
      lens(v, 0.5, () => { box(-1600, 208, 3600, 12, '#5a8fa4'); for (let n = -8; n < 14; n++) palm(-700 + fr((n * 120 + 700 - run * 0.25) / 1760) * 1760, 214, 0.6 + (Math.abs(n) % 3) * 0.08, now); });
      lens(v, 1, () => {
        flat(222, '#b98f5e'); poly([[-1500, 232], [1900, 232], [1900, 262], [-1500, 262]], '#d2a975'); for (let n = 0; n < 26; n++) { const x = -900 + fr((n * 93 - run) / 2200) * 2200; limb([[x, 240 + (n % 4) * 6], [x + 30, 240 + (n % 4) * 6]], '#c09664', 2.4); }
        for (let n = 0; n < 14; n++) { const u = fr(now * 0.8 + n / 14), q = n % 2; oval((q ? 196 : -28) - u * 110, 246 - u * 26 - (n % 3) * 4, 8 + u * 20, 5 + u * 11, `rgba(240,214,170,${0.4 * (1 - u)})`); }
        E.chariot(0, 246, 0.98, now + 1, { riders: () => { S.person('runner', 6, 0, { k: 0.88, h1: [32, -58], lean: 0.1 }); S.person('manasseh', -14, 0, { k: 0.9, h1: [22, -52], lean: 0.08 }); } });
        E.chariot(226, 250, 1.06, now, { riders: () => { S.person('ephraim', -16, 0, { k: 0.88, h1: [24, -50], lean: 0.08 }); E.lord(8, 0, { k: 0.95, h1: [31, -58], h2: [27, -56], lean: 0.16, nod: 0.08 }); } });
      });
    },
    /** 雅各的帐篷里。up 躺着 → 坐起；edge 坐到床沿；near 两个孙子到膝前；bow 约瑟下拜；blur 老人眼里的影子 */
    bed({ s, now, p, B }) {
      const v = cam(p, now), Q = (k) => (B.p.tw ? p[k] : B.p[k]), up = Q('up'), e = Q('edge'), near = p.near, nt = B.p.night; room(v, now, nt > 0.7 ? 1 : 0);
      lens(v, 1, () => {
        const x = lerp(152, 222, e), y = lerp(195, 232, e), br = Math.sin(now * 1.7) * 1.2;
        person('jacobold', x, y, { sit: 1, seat: lerp(6, 44, e), lean: lerp(-1.32, 0.02 + near * 0.26, up), nod: lerp(-0.62, lerp(0.04, 0.32, near), up), h1: up < 0.9 && !e ? [lerp(8, -14, up), lerp(-13, -4, up)] : [lerp(lerp(20, 39, p.tell), 33, p.hug), lerp(lerp(-22, -40, p.tell), -52, p.hug)].map((q, i) => q + (i ? -(e * 34) * (1 - p.hug) : 0)), h2: up < 0.9 && !e ? [lerp(4, -18, up), lerp(-11, -4, up)] : [lerp(15, 40, p.hug), lerp(-18 - e * 34, -58, p.hug)], breath: br });
        if (e < 0.6) { const w = 1 - ramp(e, 0, 0.6); poly([[136, 197], [146, 197 - 14 * w], [158, 197 - 28 * w], [176, 197 - 28 * w], [192, 197 - 14 * w], [210, 197], [238, 199], [241, 212], [134, 212]], '#8c5a6a'); for (const u of [164, 190, 222]) limb([[u, 197 - (u < 170 ? 26 * w : u < 200 ? 14 * w : 0)], [u + 1, 211]], '#d9b060', 2.4); }
        if (B.p.news) { S.person('runner', lerp(360, 212, ramp(s, 0, 2.2)) + (B.p.tw ? 90 : 0), 240, { face: -1, step: !B.p.tw && s < 2.1 ? now * 8 : null, lean: 0.24, h1: [28, -52] }); return; }
        const k1 = ramp(near, 0.6, 0.95), go = near > 0.02 && near < 0.6 && B.p.tw;
        const boy = (who, x0, x1, o, f = -1) => { const X = lerp(x0, x1, ramp(near, 0, 0.62)); if (k1 < 0.05) person(who, X, 240 + o, { face: f, k: 0.96, step: go ? now * 5 + o : null, nod: 0.08, h1: [12, -42] }); else kneel(who, X, lerp(216, 242, k1) + o, { face: -1, k: 0.96, nod: 0.16 * k1, lean: 0.12 * k1, h1: [24, -34], h2: [20, -32], shin: '#d2c8ae' }); };
        if (p.blur > 0.02 && B.p.blur) { glow(430, 170, 190, 0.75, '255,226,170'); const ghost = (x, h, w) => { const q = (w - 1) * 11, y = 240 - h; g.beginPath(); g.ellipse(x, y + 13, 10.5 + q, 12.5 + q, 0, 0, TAU, true); g.closePath(); g.moveTo(x - 7 - q, y + 24 - q * 0.4); g.quadraticCurveTo(x - 17 - q, y + 27 - q * 0.6, x - 15 - q, y + 50); g.lineTo(x - 14 - q, 241 + q * 0.3); g.lineTo(x + 14 + q, 241 + q * 0.3); g.lineTo(x + 15 + q, y + 50); g.quadraticCurveTo(x + 17 + q, y + 27 - q * 0.6, x + 7 + q, y + 24 - q * 0.4); g.closePath(); g.fillStyle = '#4a3440'; g.fill(); }; for (let n = 0; n < 12; n++) fade(0.115, () => { ghost(409 + Math.sin(now * 0.9) * 1.6, 106, 1.62 - n * 0.09); ghost(449 + Math.sin(now * 0.8 + 1) * 1.6, 100, 1.62 - n * 0.09); }); return; }
        if (nt > 0.7) { person('josephlord', B.p.jx + 40, 240, { face: -1, nod: 0.2 }); return; }
        if (B.p.bow) { const b = ramp(p.bow, 0.1, 1); person('ephraim', 352, 238, { face: -1, k: 0.96, nod: 0.2 }); person('manasseh', 384, 241, { face: -1, k: 0.96, nod: 0.2 }); E.bowing('josephlord', 306, 242, b, { face: -1 }); return; }
        boy('manasseh', B.p.tell ? 348 : 409, 292, 2, B.p.tell && B.p.tw ? 1 : -1); boy('ephraim', B.p.tell ? 382 : 446, 264, 0);
        const away = Math.abs(B.p.jx - p.jx) > 3 && B.p.tw; person('josephlord', p.jx, 239, { face: -1, step: away ? now * 5 : null, nod: 0.14 + 0.1 * nt });
      });
    },
    /** 路斯：枕着石头的那一夜 */
    luz({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#262b58', '#1c2148'] });
      lens(v, 1, () => {
        flat(224, '#242a48'); poly([[-1500, 236], [-60, 226], [180, 220], [460, 228], [1900, 236], [1900, 1100], [-1500, 1100]], '#2d3352'); const a = 0.55 + 0.45 * p.light;
        // 光的梯子，越往上越窄
        const px = (u, d) => [lerp(236, 306, u) + d * lerp(25, 7, u), lerp(226, -170, u)]; glow(268, 70, 170, 0.5 * a, '255,236,190'); limb([px(0, -1), px(1, -1)], `rgba(255,238,196,${0.75 * a})`, 3); limb([px(0, 1), px(1, 1)], `rgba(255,238,196,${0.75 * a})`, 3); for (let n = 0; n < 24; n++) { const u = 1 - Math.pow(1 - n / 24, 1.25); limb([px(u, -1), px(u, 1)], `rgba(255,238,196,${0.62 * a})`, lerp(3, 1.2, u)); }
        for (let n = 0; n < 7; n++) { const u = fr(n / 7 + now * 0.05 * (n % 2 ? 1 : -1)), [x, y] = px(u, n % 2 ? 0.4 : -0.4); glow(x, y - 6, lerp(20, 9, u), 0.9 * a, '255,248,224'); oval(x, y - 6, lerp(3.4, 1.4, u), lerp(7, 3, u), '#fffaf0'); }
        S.above(150, 214, p.light, now); rock(104, 236, 0.9, '#8a8598', '#6b667c'); put(152, 232, 1, () => S.person('jacob', 0, 0, { breath: Math.sin(now) * 0.8, h1: [12, -52], h2: [9, -48] }), -Math.PI / 2 + 0.05); for (const [x, k] of [[30, 0.6], [350, 0.7], [396, 0.45]]) rock(x, 244, k, '#5c5a78', '#454362'); limb([[190, 244], [262, 240]], '#8a6a4a', 3);
      });
    },
    /** 迦南：没有边的山地。walk 回去的人；plot 一块围着石头的地 */
    land({ now, p, B }) {
      const v = cam(p, now), w = B.p.walk; sky(w ? 'dawn' : 'day', v, now, { sun: [w ? 330 : 90, w ? 92 : 50, 18], hills: ['#9a9ab0', '#8a9a86'] });
      lens(v, 0.6, () => { ridge(204, 34, '#8fa07a', 0.012, 2); for (let n = -9; n < 16; n++) S.bush(n * 58 + RN[n + 20] * 20, 200 - Math.sin(n) * 6, 0.5, '#6a8058'); });
      lens(v, 1, () => {
        poly([[-1500, 232], [-400, 220], [-80, 212], [120, 222], [300, 206], [430, 202], [640, 220], [1900, 232], [1900, 1100], [-1500, 1100]], '#a9a86a'); poly([[-1500, 262], [0, 246], [240, 256], [520, 240], [1900, 262], [1900, 1100], [-1500, 1100]], '#93965a');
        poly([[258, 214], [300, 204], [430, 200], [470, 208], [478, 240], [250, 246]], B.p.plot ? '#d8b458' : '#b9ab62'); for (let n = 0; n < 5; n++) limb([[262 + n * 3, 218 + n * 6], [470 + n, 210 + n * 6]], 'rgba(120,96,50,.35)', 1.8); for (let n = 0; n < 15; n++) oval(252 + n * 16, 246 - n * 0.5, 9, 5.4, n % 2 ? '#d8cbb0' : '#bfb094'); for (let n = 0; n < 5; n++) oval(250 + n * 2, 240 - n * 6.4, 7, 4.6, '#cbbd9f');
        for (const [x, y, k] of [[330, 224, 0.62], [386, 220, 0.6], [440, 226, 0.66], [60, 232, 0.9], [-90, 228, 0.8], [560, 236, 0.9], [-230, 236, 0.9]]) S.tree(x, y, k, '#7a9464', '#647c52');
        if (B.p.plot) { const q = Math.sin(now * 1.4); S.heldBow(292, 214, 44); limb([[286, 236], [298, 192 + q * 0]], '#6b4530', 2); poly([[311, 236], [320, 208], [326, 203], [326, 211], [316, 238]], '#c98f45'); limb([[312, 238], [309, 246]], '#6b4530', 4); oval(308, 247, 2.8, 2.8, '#c98f45'); }
        if (w) { poly([[-1500, 268], [200, 252], [330, 238], [330, 246], [230, 268], [-1500, 306]], '#cdb584'); const W = ['man', 'woman2', 'brother2', 'child', 'woman', 'elder', 'man2', 'child']; for (let n = 0; n < 13; n++) { const u = fr(n / 13 + now * 0.012), x = lerp(-190, 326, u), y = lerp(284, 243, u), c = W[n % 8]; S.person(c, x, y, { k: lerp(1.05, 0.42, u) * (c === 'child' ? 0.6 : 1), step: now * 4.4 + n * 1.7, h1: [16, -46] }); } }
      });
    },
    /** 路边的坟：老人、还是孩子的约瑟、抱着婴儿的女人 */
    grave({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 128, 18], hills: ['#7f5570', '#64465e'] });
      lens(v, 0.75, () => { for (const [x, y] of [[352, 206], [370, 202], [390, 205], [408, 200]]) S.house(x, y, 0.32, 1); });
      lens(v, 1, () => { flat(222, '#6f5f58'); poly([[-1500, 262], [100, 246], [330, 226], [350, 228], [240, 262], [-1500, 320]], '#a5876c'); for (let n = 0; n < 9; n++) rock(170 + n * 9 - (n % 2) * 3, 238 + (n % 3) * 4, 0.36, '#a49684', '#85786a'); poly([[186, 236], [188, 176], [198, 166], [212, 168], [220, 180], [222, 236]], '#c2b49c'); poly([[208, 236], [210, 168], [212, 168], [220, 180], [222, 236]], '#9f917b'); person('jacobold', 142, 244, { nod: 0.42, lean: 0.16, h1: [30, -58] }); S.person('child', 116, 247, { k: 0.62, nod: 0.3, h1: [20, -50] }); S.person('woman', 272, 246, { face: -1, nod: 0.36, h1: [20, -52], h2: [16, -48] }); oval(256, 193, 9, 6.4, '#f3e9d2', -0.3); oval(249, 190, 4.2, 4, '#b57c55'); S.tree(326, 238, 0.9, '#5f6a52', '#4c5644'); for (const [x, n] of [[52, 0], [76, 1]]) sheep(x - 20, 258 + n * 5, 0.8, now + n, '#e0d3c4', 1, 1); });
    },
    /** 那二十二年：老人抱着儿子的彩衣 */
    coat({ now, p }) {
      const v = cam(p, now); wash(['#15101f', '#2a1f30', '#3a2a34']);
      lens(v, 1, () => { for (let n = -20; n < 26; n++) poly([[n * 62, -500], [n * 62 + 26, -500], [n * 62 + 20, 232], [n * 62 + 2, 232]], '#30242f'); flat(230, '#3d2c30'); box(66, 178, 6, 54, '#6b4530'); box(60, 174, 18, 5, '#8a5a34', 2); oil(68, 173, 1.05, now, 0.8); box(140, 214, 40, 18, '#5a4036', 4); person('jacobold', 164, 234, { sit: 1, seat: 22, lean: 0.36, nod: 0.42, h1: [31, -42], h2: [25, -40], breath: Math.sin(now * 1.1) * 0.9 }); E.robe(197, 233, 0.5, { old: 1, spread: 0.3 }); });
    },
    /** 正面看：老人的两只手。reach 伸出去并且交叉；lift 约瑟托他的右手；jos 约瑟在右边 */
    cross({ now, p, B }) {
      const v = cam(p, now); wash(['#3a2a30', '#4f3a3c', '#5f4642']);
      lens(v, 0.8, () => { for (let n = -14; n < 20; n++) poly([[n * 76, -500], [n * 76 + 32, -500], [n * 76 + 28, 400], [n * 76 + 2, 400]], '#684c48'); });
      lens(v, 1, () => {
        glow(200, 90, 180, 0.4, '255,206,130'); const br = Math.sin(now * 1.4) * 1, sk = '#a56d47', dk = '#7d4f33', rb = '#5f8fae', rd = '#456f8c';
        // 老人
        poly([[146, 142], [160, 122 + br], [184, 112 + br], [216, 112 + br], [240, 122 + br], [254, 142], [282, 420], [118, 420]], rb); poly([[222, 114 + br], [240, 122 + br], [254, 142], [282, 420], [238, 420]], rd); limb([[152, 140], [162, 126 + br], [186, 116 + br]], rb, 10); limb([[248, 140], [238, 126 + br], [214, 116 + br]], rd, 10);
        put(200, 80 + br, 1, () => { oval(0, -6, 33, 35, '#c5d6e0'); poly([[-33, -8], [-22, 2], [-24, 44], [-44, 60], [-40, 20]], '#c5d6e0'); poly([[33, -8], [22, 2], [24, 44], [44, 60], [40, 20]], '#a9bfcc'); oval(0, 2, 21, 26, sk); poly([[-22, -8], [-20, -26], [0, -34], [20, -26], [22, -8], [0, -15]], '#c5d6e0'); limb([[-29, -13], [0, -20], [29, -13]], '#456f8c', 5); g.beginPath(); g.moveTo(-21, 6); g.quadraticCurveTo(-24, 40, -8, 62); g.quadraticCurveTo(0, 72, 8, 62); g.quadraticCurveTo(24, 40, 21, 6); g.quadraticCurveTo(12, 17, 0, 15); g.quadraticCurveTo(-12, 17, -21, 6); g.closePath(); g.fillStyle = '#efe9dd'; g.fill(); for (const u of [-8, 0, 8]) limb([[u, 24], [u * 0.6, 54]], '#d8d0c0', 1.6); });
        lad(130, 190, 1, '#c4694a', '#a35338', '#ad744c'); lad(270, 196, 0.95, '#5f9a72', '#497a59', '#b8805a');
        // 胳膊：先直着起来，再交叉过去；右手在上
        const t = B.at.startsWith('两条胳膊') ? p.reach : B.p.reach, bz = (a, b, c) => [0, 1].map((i) => (1 - t) * (1 - t) * a[i] + 2 * t * (1 - t) * b[i] + t * t * c[i]);
        const lf = p.lift, sh = lf > 0.2 ? Math.sin(now * 9) * 0.7 : 0, L1 = bz([228, 218], [258, 84], [133, 163]), R0 = bz([172, 218], [142, 84], [267, 170]), R1 = [R0[0] - lf * 22 + sh, R0[1] - lf * 26];
        const arm = (s0, h, el, c) => { const mx = lerp(s0[0], h[0], 0.45) + el[0], my = lerp(s0[1], h[1], 0.45) + el[1], w = [lerp(mx, h[0], 0.62), lerp(my, h[1], 0.62)]; limb([[mx, my], h], sk, 15); limb([s0, [mx, my], w], c, 24); limb([[w[0] + (h[0] - w[0]) * 0.05, w[1] + (h[1] - w[1]) * 0.05], [w[0] + (h[0] - w[0]) * 0.12, w[1] + (h[1] - w[1]) * 0.12]], '#e8cf9a', 22); };
        arm([243, 138], L1, [0, 24], '#3a6078'); palmDown(L1[0], L1[1], sk, dk); arm([157, 138], R1, [0, 16], '#6d9cba'); palmDown(R1[0], R1[1], sk, dk);
        if (t > 0.9 && lf < 0.05) for (const [x, y] of [[133, 160], [267, 166]]) glow(x, y, 52, 0.3 + 0.08 * Math.sin(now * 2), '255,226,160');
        if (B.p.jos) { const reach = ramp(lf, 0, 0.3), jx = lerp(364, 342, reach), k = 2, hx = (jx - R1[0] - 13) / k, hy = (R1[1] + 6 - 366) / k; E.lord(jx, 366, { k, face: -1, nod: 0.24, lean: 0.04 + 0.12 * reach, h1: [lerp(10, hx, reach), lerp(-44, hy, reach)], h2: [8, -44] }); if (reach > 0.8) { oval(R1[0] + 14, R1[1] + 5, 8.6, 7.6, '#b57c55'); for (let n = 0; n < 3; n++) limb([[R1[0] + 10, R1[1] + 1 + n * 4.6], [R1[0] + 2, R1[1] + n * 4.6]], '#b57c55', 4); } }
      });
    },
    /** 他放了一辈子的羊；前面有光领着 */
    flock({ s, now, p }) {
      const t = s * 7, v = cam({ ...p, cx: p.cx + t }, now); sky('dusk', v, now, { hills: ['#8a6a7a', '#6f6a5a'] });
      lens(v, 1, () => { poly([[-1500, 240], [-100, 230], [160, 224], [420, 214], [700, 218], [1900, 240], [1900, 1100], [-1500, 1100]], '#6f7f52'); S.above(330 + t, 214, 0.95, now); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1000, y = 238 + RN[n + 70] * 60; limb([[x, y], [x - 3, y - 6]], '#8fa064', 2); } person('jacobold', 206 + t, 238, { step: now * 3.2, nod: -0.04, h1: [26, -52], lean: 0.08 }); staff(232 + t, 238, 82, 1); for (let n = 0; n < 9; n++) sheep(168 + t - n * 25 + (n % 2) * 8, 244 + (n % 3) * 9, 0.92, now * 2 + n, n % 4 === 3 ? '#cbb096' : '#f2ead9', 1, 0); });
    },
    /** 多得数不过来 */
    many({ s, now }) {
      const v = { cx: 200, cy: 146, z: lerp(1.5, 0.9, ramp(s, 0, 6)) }; sky('night', v, now, { hills: ['#2a2f5e', '#22274e'] }); lens(v, 0.12, () => stars(1, now + 3));
      lens(v, 1, () => { flat(212, '#3a3a5a'); const C = ['#c4694a', '#5f9a72', '#5f8fae', '#d9b060', '#a86a7a', '#e6d8ba', '#7a8f5a', '#8a7a9e']; for (let r = 0; r < 7; r++) { const k = 0.32 + r * 0.17, dx = 21 * k + 5; for (let n = -Math.ceil(330 / dx); n < 330 / dx; n++) { const i = Math.abs(n * 17 + r * 31) % 200, d = Math.hypot(n * dx, (r - 3) * 30) / 330, on = ramp(s, 0.3 + d * 3.6, 0.9 + d * 3.6); if (on < 0.03) continue; const x = 200 + n * dx + RN[i] * 7 * k, y = 216 + r * r * 1.9 + r * 6 + RN[i + 100] * 4 + Math.sin(now * 1.6 + i) * 0.7; fade(on, () => { const h = (30 + RN[i + 40] * 9) * k; poly([[x - 5 * k, y - h], [x + 5 * k, y - h], [x + 8 * k, y], [x - 8 * k, y]], C[i % 8]); oval(x, y - h - 5 * k, 4.8 * k, 5.4 * k, i % 3 ? '#a8714a' : '#8f5a3a'); poly([[x - 5 * k, y - h - 5 * k], [x - 4 * k, y - h - 11 * k], [x + 4 * k, y - h - 11 * k], [x + 5 * k, y - h - 6 * k]], i % 2 ? '#2a1c1a' : C[(i + 3) % 8]); }); } } glow(200, 236, 230, 0.35, '255,214,140'); });
    },
    /** 很多年前：看不见的以撒，和穿着哥哥衣服的小儿子 */
    isaac({ now, p }) {
      const v = cam(p, now); wash(['#231a2c', '#3a2a36', '#4a343a']);
      lens(v, 1, () => { for (let n = -20; n < 26; n++) poly([[n * 62, -500], [n * 62 + 26, -500], [n * 62 + 20, 232], [n * 62 + 2, 232]], '#3f2e3a'); flat(230, '#54403a'); limb([[60, 232], [60, -300]], '#6b4530', 8); box(58, 180, 6, 52, '#6b4530'); box(52, 176, 18, 5, '#8a5a34', 2); oil(60, 175, 1, now, 0.85); box(84, 214, 92, 18, '#7a5a4a', 6); box(84, 210, 92, 7, '#c9cfb6', 3); person('isaacold', 142, 234, { sit: 1, seat: 24, nod: 0.16, lean: 0.14, h1: [39, -64], h2: [30, -50], breath: Math.sin(now * 1.3) });
        kneel('dressed', 214, 242, { face: -1, nod: 0.3, lean: 0.14, h1: [30, -34], h2: [25, -30], shin: '#823e22' }); limb([[203, 209], [191, 208]], '#6a4a34', 10); for (let n = 0; n < 5; n++) limb([[191 + n * 3, 205], [189 + n * 3, 201 - (n % 2)]], '#4f3626', 1.6);
        poly([[166, 232], [194, 232], [190, 242], [170, 242]], '#a8643c'); oval(180, 232, 14, 4, '#c98a4a'); for (let n = 0; n < 3; n++) { const u = fr(now * 0.3 + n / 3); oval(176 + n * 4 + Math.sin(u * 6) * 3, 226 - u * 26, 3, 5, `rgba(240,226,210,${0.22 * (1 - u)})`); } });
    },
    /** 安息日的晚上：两盏灯，父亲的手放在孩子头上 */
    home({ now, p }) {
      const v = cam(p, now); wash(['#4a3428', '#7a5538', '#a87848']);
      lens(v, 1, () => { box(-1600, -600, 3600, 830, '#9a6f48'); for (let r = 0; r < 9; r++) for (let n = -14; n < 20; n++) if ((n * 3 + r * 5) % 4 === 0) box(n * 58 + (r % 2) * 29, -40 + r * 30, 50, 24, 'rgba(120,80,48,.3)', 3); box(40, 90, 46, 58, '#1c2450', 4); for (let n = 0; n < 6; n++) oval(46 + RN[n] * 34, 96 + RN[n + 9] * 44, 1.1, 1.1, '#f1ecd8'); flat(228, '#6f4c36'); box(268, 196, 110, 7, '#8a5a34', 2); box(276, 203, 7, 32, '#6b4530'); box(362, 203, 7, 32, '#6b4530'); poly([[264, 194], [382, 194], [380, 206], [266, 206]], '#f3ead8'); oil(292, 194, 1.1, now); oil(330, 194, 1.1, now + 2); for (const x of [312, 354]) { oval(x, 188, 12, 6, '#c98a4a'); limb([[x - 6, 185], [x - 3, 190]], '#e6bd80', 1.6); limb([[x + 1, 184], [x + 4, 190]], '#e6bd80', 1.6); } S.person('man', 148, 240, { nod: 0.3, h1: [33, -66], h2: [22, -64], lean: 0.06 }); S.person('child', 182, 242, { k: 0.63, face: -1, nod: 0.2 }); S.person('child', 208, 243, { k: 0.52, face: -1, nod: 0.12 }); S.person('woman', 246, 240, { face: -1, k: 0.96, nod: 0.2, h1: [22, -46] }); });
    },
    /** 帐篷外面：天快黑时他望着东边；夜里，兄弟们提着灯来了 */
    out({ s, now, p, B }) {
      const v = cam(p, now), c = B.p.come; sky(c ? 'night' : 'dusk', v, now, { sun: c ? [330, 44, 14] : null, hills: c ? ['#2f3566', '#262b56'] : ['#a8708a', '#7f5a78'] }); if (!c) lens(v, 0.28, () => glow(360, 176, 130, 0.55, '255,214,150'));
      lens(v, 1, () => {
        flat(222, c ? '#26334c' : '#5f6a4c'); poly([[96, 238], [180, 238], [150, 330], [20, 330]], 'rgba(255,196,110,.12)'); tent(74, 240, 1.4, c ? 0.95 : 0.55, c ? '#3a2f48' : '#4a3a40', c ? '#2a2338' : '#352a32');
        if (!c) { person('josephlord', 214, 244, { nod: -0.04 }); for (let n = 0; n < 5; n++) sheep(290 + n * 32, 256 + (n % 2) * 8, 0.8, now + n, '#e6d6c4', n % 2 ? 1 : -1, 1); return; }
        person('josephlord', 168, 242, { nod: 0.06 }); const W = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun', 'benjamin']; const far = lerp(210, 0, ramp(s, 0, 6)); W.forEach((w, i) => { const x = 226 + i * 27 + far * (1 + i * 0.05), y = 244 + (i % 3) * 7; S.person(w, x, y, { face: -1, k: 0.98, step: s < 5.9 ? now * 4 + i * 1.4 : null, h1: i % 3 === 0 ? [24, -56] : [12, -44], nod: 0.1 }); if (i % 3 === 0) oil(x - 24, y - 56, 0.85, now + i); });
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
