// 《但以理书》第 12 章，「讲成故事」的写法，也是全书的收尾：天黑了，老但以理还站在河边。他问到什么时候，得到的回答是「你去吧」；他回家，吹灭灯，睡了。
// 穿细麻衣的和两岸的两位都只画成光；星星和醒过来的人照字面画。人物长相在 bible-stage.js，屋子和河岸在 babylon-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, babylonStage } from './babylon-stage.js';

const START = {
  river: { cx: 200, cy: 140, z: 0.85, shine: 1, two: 0, oath: 0, ask: 0, nod: 0 },
  river2: { cx: 200, cy: 140, z: 1, shine: 1, two: 1, oath: 0, ask: 0, nod: 0 },
  storm: { cx: 200, cy: 150, z: 0.95, help: 0 },
  hill: { cx: 200, cy: 150, z: 1, wake: 0 },
  city: { cx: 200, cy: 150, z: 1 },
  stars: { cx: 200, cy: 170, z: 1.1, up: 0 },
  scroll: { cx: 200, cy: 150, z: 1.1, close: 0 },
  kings: { cx: 200, cy: 150, z: 1.05 },
  days: { cx: 200, cy: 150, z: 1, n: 0 },
  walk: { cx: 200, cy: 150, z: 1, t: 0, cart: 0 },
  room: { cx: 200, cy: 150, z: 1, x: 330, lamp: 1 },
  bed: { cx: 180, cy: 156, z: 1.3, up: 0 },
};
export const BEATS = chain(START, [
  ['王一个接一个起来', 'river', 8, { cx: 190, cy: 146, z: 1.1 }],
  ['那时有一段患难的时期', 'storm', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['可是米迦勒会站起来', 'storm', 8, { cx: 200, cy: 134, z: 0.9, help: 1 }],
  ['睡在尘土之地的', 'hill', 9, { cx: 200, cy: 142, z: 1.1, wake: 1 }],
  ['但以理想起城破的那一年', 'city', 7, { cx: 200, cy: 146, z: 1.2 }],
  ['河上全是星星', 'stars', 8, { cx: 200, cy: 130, z: 0.9, up: 1 }],
  ['把这书卷封好', 'scroll', 7, { cx: 200, cy: 146, z: 1.4, close: 1 }],
  ['但以理再看，又多了两位', 'river', 8, { cx: 200, cy: 132, z: 0.8, two: 1 }],
  ['其中一位问河水上面', 'river', 7, { cx: 240, cy: 130, z: 1.1, two: 1 }],
  ['把两只手都举向天', 'river', 8, { cx: 230, cy: 96, z: 0.95, two: 1, oath: 1 }],
  ['我听见了，却不明白', 'river2', 7, { cx: 130, cy: 166, z: 1.9 }],
  ['他给两个王讲解过', 'kings', 8, { cx: 200, cy: 148, z: 1.15 }],
  ['但以理啊，你去吧', 'river2', 7, { cx: 200, cy: 142, z: 1.1, ask: 1 }],
  ['有一千二百九十日', 'days', 8, { cx: 200, cy: 130, z: 1.05, n: 1 }],
  ['但以理没有再问', 'river2', 7, { cx: 130, cy: 164, z: 2, nod: 1, ask: 0 }],
  ['最后一句，是对他一个人说的', 'river2', 8, { cx: 210, cy: 136, z: 0.95, two: 0, nod: 0.2 }],
  ['那一位说完了', 'river2', 8, { cx: 200, cy: 146, z: 0.75, shine: 0, two: 0, nod: 0 }],
  ['但以理慢慢往回走', 'walk', 9, { cx: 200, cy: 150, z: 1.15, t: 1, cart: 1 }],
  ['名字换过，王换过', 'room', 7, { cx: 230, cy: 148, z: 1.1, x: 226 }],
  ['书卷封好了，放在桌上', 'room', 7, { cx: 130, cy: 166, z: 1.7, x: 150 }],
  ['他看了一会儿星星', 'room', 9, { cx: 260, cy: 120, z: 1.3, x: 226, lamp: 0 }],
  ['这一夜，他睡得很好', 'bed', 9, { cx: 210, cy: 140, z: 0.95 }],
]);

const sets = (K) => {
  const S = bibleStage(K, BABYLON_FOLK), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, above } = S;
  const old = (x, y, o) => person('danielold', x, y, o);
  const COL = ['#5a7f94', '#c98a5a', '#7a5f8f', '#b8604f', '#8f9a5a'];
  const tiny = (x, y, h, c, s = '#8a5a40') => { box(x - h * 0.18, y - h * 0.78, h * 0.36, h * 0.78, c, h * 0.16); oval(x, y - h * 0.88, h * 0.14, h * 0.16, s); };

  return {
    river({ now, p }) {
      const v = cam(p, now); Y.tigris(v, now, { night: 1, shine: p.shine, sx: 250 }); lens(v, 0.8, () => { if (p.two > 0.02) Y.shining(330, 180, 84, p.two, now + 3); }); lens(v, 1, () => {
        if (p.shine > 0.02) { Y.shining(250, 206, 146, p.shine, now, 1); if (p.oath > 0.02) for (const s of [-1, 1]) for (let n = 0; n < 9; n++) glow(250 + s * (16 + n * 6.5 * p.oath), 150 - n * 11 * p.oath, 13 - n * 0.5, 0.75 * p.oath * (1 - n * 0.06), '255,248,222'); }
        if (p.two > 0.02) { oval(40, 250, 40, 6, `rgba(255,240,200,${0.35 * p.two})`); Y.shining(40, 250, 116, p.two, now + 1); }
        old(128, 248, { nod: p.nod * 0.26 - 0.06, h1: p.ask > 0.5 ? [30, -64 + Math.sin(now * 1.4) * 2] : [18, -50], h2: [14, -48] });
      });
    },
    river2(q) { this.river(q); },
    storm({ now, p }) { const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#4a4658', '#3a3648'], y: 190 }); lens(v, 1, () => { flat(214, '#3f3a46'); for (let n = 0; n < 4; n++) S.house(-120 + n * 190, 220, 1.1, 0, '#8f8378', '#74695f'); for (let n = 0; n < 16; n++) { const x = 90 + (n % 8) * 32; tiny(x, 250 + Math.floor(n / 8) * 14, 54, COL[n % 5]); } S.rain(now, 0.3); if (p.help > 0.02) { oval(330, 262, 80, 9, `rgba(255,240,200,${0.4 * p.help})`); Y.shining(330, 264, 210, p.help, now); glow(200, 230, 200, 0.4 * p.help); for (let n = 0; n < 16; n++) glow(90 + (n % 8) * 32, 226 + Math.floor(n / 8) * 14, 14, 0.7 * p.help); } }); },
    /** 睡在尘土里的人醒过来 */
    hill({ now, p }) { const v = cam(p, now), W = p.wake; wash([Y.mix('#0d1130', '#3a4a86', W), Y.mix('#1d2550', '#b58a94', W), Y.mix('#33335c', '#f4c98e', W)]); lens(v, 0.12, () => S.stars(1 - W * 0.8, now)); lens(v, 1, () => { glow(200, 190, 260, 0.6 * W, '255,220,150'); const P = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 30) P.push([x, 196 + Math.sin(x * 0.012) * 14]); P.push([1900, 900]); poly(P, Y.mix('#252845', '#a8825f', W)); for (let n = 0; n < 20; n++) { const r = n % 3, x = -170 + n * 38 + (r - 1) * 8, y = 214 + r * 20 + Math.sin(x * 0.012) * 8, u = ramp(W, 0.15 + RN[n + 9] * 0.45, 0.45 + RN[n + 9] * 0.45), l = n % 7 === 5; oval(x, y, 17, 4.6, Y.mix('#1b1d36', '#86654a', W)); if (u < 0.05) continue; if (!l) glow(x, y - 24, 34, 0.7 * u, '255,236,180'); K.g.save(); K.g.beginPath(); K.g.rect(x - 60, y - 160, 120, 161); K.g.clip(); if (l) { put(x, y + (1 - u) * 50, 1, () => { tiny(0, 0, 42, '#6f6474', '#5c4438'); }, 0.22); } else { tiny(x, y + (1 - u) * 56, 50, '#f4ead0'); limb([[x - 6, y - 32 + (1 - u) * 56], [x - 14, y - 50 + (1 - u) * 56]], '#f4ead0', 4); limb([[x + 6, y - 32 + (1 - u) * 56], [x + 14, y - 50 + (1 - u) * 56]], '#f4ead0', 4); } K.g.restore(); } }); },
    /** 城破的那一年 */
    city({ now, p }) { const v = cam(p, now); sky('fire', v, now, { sun: null, hills: ['#4a2430', '#381a26'], y: 190 }); lens(v, 0.8, () => { box(60, 120, 280, 90, '#3a2230'); Y.teeth(60, 340, 120, '#3a2230', 11); box(100, 86, 40, 60, '#3a2230'); Y.teeth(100, 140, 86, '#3a2230', 9); box(236, 74, 62, 60, '#3a2230'); for (const [x, h] of [[118, 44], [196, 34], [262, 56], [316, 30]]) { glow(x, 110, 70, 0.6, '255,150,80'); blaze(x, 122, 30, h, now + x, 1); } }); lens(v, 1, () => { flat(214, '#5a3a38'); for (let n = 0; n < 9; n++) tiny(236 + n * 22 + (now * 3) % 20, 236 + (n % 2) * 5, 46, COL[n % 5]); person('daniel', 150, 252, { face: -1, nod: 0.05 }); }); },
    stars({ now, p }) { const v = cam(p, now); wash(['#080b26', '#141b46', '#2a3264']); lens(v, 0.12, () => { S.stars(1, now); S.stars(0.7, now + 40); }); lens(v, 0.5, () => { for (let n = 0; n < 34; n++) { const x = -200 + RN[n] * 800, y = -60 + RN[n + 40] * 210, k = 0.7 + RN[n + 80]; glow(x, y, 12 * k, 0.6 * (0.7 + 0.3 * Math.sin(now * 1.7 + n)), '255,244,210'); } }); lens(v, 0.7, () => S.ridge(166, 12, '#141a3a', 0.014, 1)); lens(v, 1, () => { box(-1500, 172, 3400, 60, '#1a2450'); for (let n = 0; n < 46; n++) { const x = -420 + RN[n + 5] * 1260, y = 180 + RN[n + 55] * 46, a = 0.55 + 0.45 * Math.sin(now * 2 + n); limb([[x - 4, y], [x + 4, y]], `rgba(255,244,210,${a})`, 2.4); } for (let n = 0; n < 9; n++) { const u = cl(p.up * 1.6 - RN[n + 7] * 0.6), x = 150 + n * 27 + RN[n + 17] * 12, y = lerp(222, 6 + RN[n + 3] * 96, u); if (u > 0.01 && u < 1.01) { glow(x, y, 20, 0.8, '255,240,190'); oval(x, y, 2.6, 2.6, '#fffbe8'); } } flat(228, '#1d2140'); old(110, 252, { nod: lerp(0.2, -0.14, p.up), h1: [18, -50], h2: [14, -48] }); }); },
    /** 把书卷封好 */
    scroll({ now, p }) { const v = cam(p, now), c = p.close; Y.tigris(v, now, { night: 1, shine: 0.8, sx: 330 }); lens(v, 1, () => { glow(200, 150, 150, 0.5); const w = lerp(84, 13, c); poly([[200 - w, 114], [200 + w, 114], [200 + w, 190], [200 - w, 190]], '#f1e2b8'); for (let r = 0; r < 6; r++) if (w > 24) limb([[200 - w + 12, 126 + r * 10.6], [200 + w - 12 - (r % 3) * 8, 126 + r * 10.6]], 'rgba(100,70,44,.45)', 2.2); for (const s of [-1, 1]) { box(200 + s * w - 9, 106, 18, 92, '#e2cd9a', 8); oval(200 + s * w, 103, 5.5, 5.5, '#a8743f'); oval(200 + s * w, 201, 5.5, 5.5, '#a8743f'); } const q = ramp(c, 0.75, 1); if (q > 0.02) { limb([[180, 152], [lerp(180, 222, q), 152]], '#a8433f', 5); if (q > 0.6) { oval(201, 152, 10, 10, '#8f2f2f'); oval(201, 152, 6, 6, '#b04a44'); } } }); },
    /** 从前给两个王讲解 */
    kings({ now, p }) { const v = cam(p, now); wash(['#3a2a3c', '#6a4a4c', '#a87a5c']); lens(v, 1, () => { flat(236, '#5c4244'); for (const x of [66, 342]) { box(x - 40, 60, 80, 180, '#8f3a3a'); for (let n = 0; n < 5; n++) box(x - 34 + n * 16, 60, 5, 180, 'rgba(60,20,24,.25)'); box(x - 46, 54, 92, 10, '#d9a84a', 2); box(x - 42, 236, 84, 10, '#b5853c', 2); } person('nebuchadnezzar', 78, 238, { sit: 1, seat: 27, lean: 0.12, h1: [30, -62] }); person('belshazzar', 330, 238, { face: -1, sit: 1, seat: 27, lean: 0.06, h1: [18, -72] }); person('daniel', 162, 250, { face: -1, h1: [26, -68 + Math.sin(now * 1.5) * 2] }); old(244, 250, { h1: [26, -70 + Math.sin(now * 1.5 + 1) * 2] }); }); },
    /** 一天一天：日头过去，路上一个人在等 */
    days({ now, p }) { const v = cam(p, now); wash(['#141b46', '#4a4a80', '#c99a86']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 1, () => { flat(206, '#6a5a5c'); for (let r = 0; r < 6; r++) for (let c = 0; c < 30; c++) { const i = r * 30 + c, a = cl(p.n * 190 - i); if (a > 0.02) oval(-40 + c * 16.6, 40 + r * 19, 3.1, 3.1, `rgba(255,226,160,${0.9 * a})`); } person('elder', 200, 246, { sit: 1, seat: 26, nod: 0.02, h1: [22, -48], h2: [18, -46] }); S.rock(192, 248, 1.1, '#8f7a70', '#74625a'); oil(262, 246, 1.3, now, 1); }); },
    /** 走回家；记忆里那辆车和那个少年走在前面 */
    walk({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#26305c', '#1e274e'], y: 178 }); lens(v, 1, () => { flat(208, '#2f3354'); poly([[-1500, 236], [1900, 236], [1900, 266], [-1500, 266]], '#474a6c'); const x = lerp(60, 130, p.t); fade(cl(p.cart * 1.4) * 0.999, () => { glow(300, 200, 150, 0.55 * p.cart, '255,206,140'); }); if (p.cart > 0.12) { const q = lerp(236, 268, p.t); put(q + 62, 228, 0.7, () => { box(-54, -46, 96, 10, '#d9a86a', 2); for (const u of [-34, 26]) { oval(u, -16, 18, 18, '#c08a50'); oval(u, -16, 12, 12, '#6a5a66'); for (let k = 0; k < 4; k++) limb([[u - Math.cos(now * 1.6 + k * 0.785) * 14, -16 - Math.sin(now * 1.6 + k * 0.785) * 14], [u + Math.cos(now * 1.6 + k * 0.785) * 14, -16 + Math.sin(now * 1.6 + k * 0.785) * 14]], '#c08a50', 2.6); } for (const u of [-34, -6, 20]) oval(u, -58, 12, 12, '#ffd98a'); }); put(q, 228, 0.7, () => person('daniel', 0, 0, { step: now * 5, nod: 0.1 })); } old(x, 254, { step: now * 3.4, nod: 0.08 }); S.staff(x + 22, 254, 74, 1); }); },
    /** 楼上：桌上封好的书卷，开着的窗 */
    room({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: 1.6, bed: 0, lamp: p.lamp }); lens(v, 1, () => { put(92, 171, 1, () => { limb([[-18, 0], [20, 0]], '#ecdcb4', 12); oval(-21, 0, 4, 4, '#a8743f'); oval(23, 0, 4, 4, '#a8743f'); limb([[1, -6], [1, 6]], '#a8433f', 3); }); old(p.x, 246, { face: p.x < 200 ? -1 : 1, nod: p.x < 200 ? 0.16 : -0.1, step: null, h1: p.x < 200 ? [28, -66] : null }); }); },
    bed({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: 1.6, bed: 1, lamp: 0 }); lens(v, 1, () => { glow(295, 100, 130, 0.25, '200,214,255'); Y.sleeper('danielold', 112, 202, { up: 0, now, light: 0.3 }); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
