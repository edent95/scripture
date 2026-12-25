// 《启示录》第 5 章，「讲成故事」的写法：封着七个印的书卷没有人配打开，约翰大哭；长老叫他看狮子，他看见的是羔羊。书卷接过去了，歌一圈一圈传开，传到海里。
// 羔羊只画成一小团暖光，坐宝座的那一位和天使也只有光。布景在 patmos-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ISLE, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const H0 = { light: 1, bow: 1, seats: 1, kneel: 0, cast: 0, fires: 1, living: 1, flash: 0, host: 0, harps: 0, book: 1, mx: 20, cry: 0, come: 0, angel: 0, elder: 0, take: 0 };
const START = {
  scroll: { cx: 200, cy: 130, z: 1.2, a: 1, zoom: 1, lamb: 0 },
  desk: { cx: 260, cy: 170, z: 1.3 },
  hall: { ...H0, cx: 200, cy: 150, z: 0.8 },
  call: { cx: 200, cy: 130, z: 1, a: 1, ring: 0 },
  faces: { cx: 60, cy: 130, z: 1.3 },
  row: { cx: 40, cy: 180, z: 1.2 },
  under: { cx: 200, cy: 100, z: 0.9, call: 0 },
  weep: { cx: 200, cy: 170, z: 1.2, cry: 0, by: 0, look: 0 },
  wait: { cx: 200, cy: 150, z: 1, lit: 0 },
  lion: { cx: 200, cy: 150, z: 1, a: 0 },
  lamb: { cx: 200, cy: 170, z: 1.4, x: 200, eyes: 0 },
  after: { ...H0, cx: 200, cy: 150, z: 0.8, come: 1, take: 1, book: 0, kneel: 1, harps: 1 },
  bowls: { cx: 200, cy: 170, z: 1.2, smoke: 0 },
  room: { cx: 200, cy: 150, z: 1 },
  song: { cx: 200, cy: 150, z: 1, a: 0 },
  peoples: { cx: 200, cy: 150, z: 0.9, a: 0 },
  land: { cx: 200, cy: 150, z: 0.9, a: 0 },
  deep: { cx: 200, cy: 120, z: 1, a: 0 },
  isle: { cx: 200, cy: 150, z: 0.9, a: 0 },
  seal: { cx: 200, cy: 130, z: 1.1, near: 0 },
};
export const BEATS = chain(START, [
  ['那卷书就在坐宝座的那一位右手上', 'hall', 7, { cx: 226, cy: 138, z: 1.7 }],
  ['封得严严的', 'scroll', 8, { cx: 206, cy: 134, z: 1.6 }],
  ['约翰一辈子和书卷打交道', 'desk', 7, { cx: 268, cy: 186, z: 1.9 }],
  ['一位大有力量的天使站了出来', 'call', 8, { cx: 200, cy: 140, z: 1.05, ring: 1 }],
  ['约翰先看那四个活物', 'faces', 7, { cx: 330, cy: 128, z: 1.3 }],
  ['他又看二十四位长老', 'row', 8, { cx: 360, cy: 178, z: 1.25 }],
  ['喊声传到地上', 'under', 9, { cx: 200, cy: 176, z: 0.9, call: 1 }],
  ['连往里面看一眼，也没有人能', 'scroll', 6, { cx: 200, cy: 130, z: 0.7 }],
  ['约翰等着', 'hall', 7, { cx: 50, cy: 186, z: 1.4 }],
  ['他的眼睛模糊了', 'weep', 7, { cx: 200, cy: 164, z: 1.9, cry: 0.6 }],
  ['对岸七座城里的人在等他的信', 'wait', 9, { cx: 170, cy: 156, z: 1.25, lit: 1 }],
  ['在岛上那么久，他没有哭过', 'weep', 8, { cx: 200, cy: 184, z: 1.35, cry: 1 }],
  ['有人从宝座上下来', 'weep', 8, { cx: 220, cy: 164, z: 1.2, cry: 1, by: 1 }],
  ['不要哭', 'weep', 6, { cx: 226, cy: 150, z: 2, cry: 0.75, by: 1 }],
  ['大卫的根', 'lion', 8, { cx: 200, cy: 146, z: 1.05, a: 1 }],
  ['约翰抹了一把眼泪', 'weep', 7, { cx: 190, cy: 150, z: 1.6, cry: 0, by: 1, look: 1 }],
  ['他看见的，是一只羔羊', 'lamb', 7, { cx: 200, cy: 184, z: 1.9 }],
  ['站在宝座和四个活物当中', 'hall', 8, { cx: 186, cy: 178, z: 0.92, come: 0.3 }],
  ['他有七个角', 'lamb', 8, { cx: 200, cy: 160, z: 1.1, eyes: 1 }],
  ['那么小的一只羔羊', 'hall', 8, { cx: 180, cy: 190, z: 0.76, come: 0.55 }],
  ['羔羊一直走到宝座跟前', 'hall', 8, { cx: 214, cy: 150, z: 1.5, come: 1, take: 1 }],
  ['都俯伏下去了', 'after', 8, { cx: 200, cy: 166, z: 0.74 }],
  ['碗里盛满了香', 'bowls', 8, { cx: 200, cy: 150, z: 1.15, smoke: 1 }],
  ['约翰看着那些金碗', 'room', 8, { cx: 190, cy: 160, z: 1.4 }],
  ['琴响了', 'song', 8, { cx: 200, cy: 146, z: 1.2, a: 1 }],
  ['用你的血从各支族', 'peoples', 9, { cx: 200, cy: 170, z: 1.05, a: 1 }],
  ['歌声往外传', 'after', 9, { cx: 200, cy: 90, z: 0.72, host: 1 }],
  ['被杀过的羔羊配得权能', 'after', 8, { cx: 224, cy: 146, z: 1.15, host: 1 }],
  ['田里的牛', 'land', 8, { cx: 200, cy: 160, z: 1.05, a: 1 }],
  ['落进海里', 'deep', 8, { cx: 200, cy: 176, z: 0.95, a: 1 }],
  ['天上，地上，地底下，海上', 'under', 9, { cx: 200, cy: 130, z: 0.72, call: 2 }],
  ['他天天听的那片海', 'isle', 8, { cx: 140, cy: 160, z: 1.15, a: 1 }],
  ['四个活物说', 'after', 7, { cx: 260, cy: 176, z: 1.25, host: 1 }],
  ['歌停了', 'seal', 9, { cx: 186, cy: 134, z: 1.75, near: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, PATMOS_FOLK), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, oil } = S;
  const john = (x, y, o) => person('johnold', x, y, { rim: 0.3, rimC: '255,244,214', ...o }), m1 = (x) => ((x % 1) + 1) % 1;
  const back = (v, now) => { wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) oval(-520 + n * 110, 180 + (n % 3) * 14, 110, 26, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); }); };
  const floor = (y) => { const q = g.createLinearGradient(0, y, 0, y + 220); q.addColorStop(0, '#cfe6ec'); q.addColorStop(0.25, '#8fc0d2'); q.addColorStop(1, '#3f6fa0'); box(-1600, y, 3600, 1300, q); };
  const shine = (now, y0 = 250) => { for (let n = 0; n < 12; n++) { const x = -300 + RN[n + 4] * 1000; limb([[x, y0 + n * 9], [x + 50 + RN[n] * 90, y0 + n * 9]], 'rgba(255,255,255,.28)', 1.4); } };
  /** 一道一道往上飘的歌声 */
  const notes = (x, y, w, h, now, a, n = 10) => { for (let i = 0; i < n; i++) { const u = m1(now * 0.16 + i / n), px = x + (RN[i + 5] - 0.5) * w + Math.sin(now + i) * 6; glow(px, y - u * h, 9, 0.8 * a * Math.sin(Math.PI * u), '255,236,170'); oval(px, y - u * h, 1.8, 1.8, `rgba(255,248,214,${a * Math.sin(Math.PI * u)})`); } };
  const heaven = ({ now, p }) => {
    const v = cam(p, now); R.heaven(v, now, { ...p, book: p.take > 0.02 ? 0 : p.book }); lens(v, 1, () => {
      if (p.come > 0.02) { const u = p.come, x = u < 0.3 ? 146 : lerp(146, 232, (u - 0.3) / 0.7), y = lerp(256, 176, cl((u - 0.3) / 0.7)); g.save(); g.translate(x, y + 14); g.scale(1, 0.25); glow(0, 0, 60, 0.6, '255,226,150'); g.restore(); R.lamb(x, y, now, { k: 0.95, a: cl(u * 5) }); if (p.take > 0.02) { const b = p.take; R.book(lerp(244, 252, b), lerp(138, 164, b), 0.42, { a: p.book > 0.5 ? cl(b * 6) : 1 }); limb([[x + 6, y - 4], [lerp(244, 250, b), lerp(142, 168, b)]], `rgba(255,240,190,${0.7 * cl(b * 3)})`, 4); } }
      oval(p.mx, 281, 26, 4, 'rgba(40,70,120,.25)'); john(p.mx, 280, { nod: 0, lean: -0.03, h2: [14, -58], h1: [18, -56] });
    });
  };
  const bowl = (x, y, k, now, smoke) => { if (smoke > 0.02) for (let i = 0; i < 9; i++) { const u = m1(now * 0.13 + i / 9); glow(x + Math.sin(now * 0.8 + i * 0.5 + u * 6) * (3 + u * 14) * k, y - 26 * k - u * 130 * k, (11 + u * 22) * k, 0.5 * smoke * Math.sin(Math.PI * u), '255,246,232'); } put(x, y, k, () => { glow(0, -20, 40, 0.6, '255,190,110'); for (let n = 0; n < 7; n++) oval(-15 + n * 5, -23 - (n % 2) * 3, 4.6, 4, n % 2 ? '#c8622c' : '#f0a24a'); R.curve([[-26, -22], [-20, 2, 0, 2], [20, 2, 26, -22]], '#e6bd62'); limb([[-26, -22], [26, -22]], '#fbe9b8', 3.4); limb([[-18, -10], [18, -10]], '#b98a3a', 1.8); poly([[-11, 8], [11, 8], [5, 0], [-5, 0]], '#b98a3a'); }); };
  /** 琴，底 (x, y) */
  const harp = (x, y, k, now, a = 1) => put(x, y, k, () => { R.curve([[-24, 0], [-34, -52, -18, -78], [-14, -72, -11, -70], [-24, -44, -14, -6]], '#c99a4a'); R.curve([[-20, -74], [6, -92, 30, -66], [28, -60, 22, -60], [4, -78, -14, -66]], '#e6bd62'); poly([[-22, 0], [-12, -7], [28, -62], [32, -58], [-8, 4]], '#b98a3a'); for (let n = 0; n < 7; n++) { const u = n / 6, w = Math.sin(now * 14 + n * 2) * a * 1.1; g.beginPath(); g.moveTo(-13 + u * 36, -70 - Math.sin(u * 3) * 8 + u * 9); g.quadraticCurveTo(-14 + u * 30 + w, -44 - u * 10, -13 + u * 34, -8 - u * 46); g.strokeStyle = '#fff3cc'; g.lineWidth = 1.2; g.stroke(); } });

  return {
    hall: heaven, after: heaven,
    /** 书卷近景，两面都有字 */
    scroll({ now, p }) { const v = cam(p, now); wash(['#4a2f66', '#a86a8a', '#f0bca8']); lens(v, 1, () => { for (let n = 0; n < 12; n++) { const t = n * 0.5236 + now * 0.02; poly([[200, 130], [200 + Math.cos(t) * 700, 130 + Math.sin(t) * 700], [200 + Math.cos(t + 0.1) * 700, 130 + Math.sin(t + 0.1) * 700]], 'rgba(255,240,220,.07)'); } glow(200, 130, 260, 0.8, '255,240,220'); R.book(200, 130 + Math.sin(now) * 1.6, 2.2, { rot: -0.05 }); }); },
    seal({ now, p }) { const v = cam(p, now); wash(['#4a2f66', '#a86a8a', '#f0bca8']); lens(v, 1, () => { glow(200, 130, 260, 0.5, '255,240,220'); R.book(210, 130, 2, {}); R.lamb(lerp(20, 116, p.near), lerp(190, 140, p.near), now, { k: 1.25 }); }); },
    desk({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'day' }); lens(v, 1, () => { person('johnold', ISLE.seat, 246, { sit: 1, seat: 18, lean: 0.24, nod: 0.26, h1: [44 + Math.sin(now * 0.9) * 9, -40], h2: [30, -36] }); R.desk(now, {}); for (const [x, y, r] of [[330, 236, 0.1], [342, 242, -0.2], [336, 226, 0.05]]) A.scroll(x, y, 0.6, 0.1, r + 1.5); }); },
    call({ now, p }) {
      const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); shine(now); glow(200, 130, 300, 0.4, '236,242,255'); X.angel(200, 238, now, { h: 176, bright: 1.2 }); for (let n = 0; n < 6; n++) { const u = m1(now * 0.24 + n / 6), s = n % 2 ? 1 : -1; for (const w of [0, 1, 2]) limb([[200 + s * (60 + u * 230), 108 + (w - 1) * (18 + u * 34)], [200 + s * (84 + u * 250), 107 + (w - 1) * (20 + u * 36)]], `rgba(255,252,236,${0.8 * p.ring * Math.sin(Math.PI * u)})`, 3); } person('johnold', 40, 262, { k: 0.8, lean: -0.05, nod: -0.1, h2: [14, -58], h1: [18, -56] }); });
    },
    faces({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(256); ['lion', 'calf', 'man', 'eagle'].forEach((c, n) => R.creature(c, 20 + n * 126, 246, 1.12, now * 0.4, { spread: 0 })); }); },
    row({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); shine(now); for (let n = 0; n < 12; n++) R.elder(-90 + n * 52, 224, 1.35, {}); for (let n = 0; n < 12; n++) R.elder(-112 + n * 60, 258, 1.7, {}); }); },
    /** 剖开看：天、地、地底下。call 1 喊声往下传；2 歌声往上来 */
    under({ now, p }) {
      const v = cam(p, now), up = cl(p.call - 1), dn = cl(p.call) * (1 - up); wash(['#40408a', '#c89ab8', '#f6dcb8']); lens(v, 1, () => { glow(200, -60, 330, 0.8, '255,246,220'); for (let n = 0; n < 9; n++) oval(-300 + n * 130, -6 + (n % 2) * 12, 90, 20, 'rgba(255,250,240,.6)');
        poly([[-1600, 128], [-300, 122], [-120, 104], [0, 122], [130, 126], [250, 108], [420, 126], [1900, 122], [1900, 900], [-1600, 900]], '#8a9a5a'); box(-1600, 150, 3600, 900, '#7a5a44'); box(-1600, 206, 3600, 900, '#5a4038'); box(-1600, 262, 3600, 900, '#3a2a2e'); poly([[330, 128], [1900, 124], [1900, 260], [470, 260], [380, 190]], '#3a7a9a'); S.sea(0, now, { base: 9999, c: '#3a7a9a' }); for (let n = 0; n < 7; n++) limb([[420 + n * 60, 142 + (n % 3) * 22], [446 + n * 60, 143 + (n % 3) * 22]], 'rgba(255,255,255,.35)', 2);
        for (let n = 0; n < 34; n++) oval(-300 + RN[n] * 640, 164 + RN[n + 40] * 130, 6 + RN[n + 80] * 9, 4 + RN[n + 90] * 4, 'rgba(255,240,220,.08)');
        A.crowd(-260, 310, 122, 24, now, { k: 0.95, spread: 6, arms: up ? 0.8 : 0 }); person('king', 60, 122, { k: 0.42 }); S.house(-80, 122, 0.6, 0); S.tree(250, 112, 0.5); S.sheep(150, 124, 0.6, now); S.ship(440, 132, 0.3, { now });
        for (let n = 0; n < 5; n++) { const x = -190 + n * 118; box(x - 34, 214, 68, 24, '#2a1e24', 4); box(x - 28, 226, 56, 9, '#cfc0a8', 4); oval(x - 22, 226, 5, 4.6, '#e2d6c0'); if (up) glow(x, 226, 40, 0.6 * up); }
        for (let n = 0; n < 15; n++) { const x = -190 + n * 40; for (let q = 0; q < 2; q++) { const u = m1(now * 0.24 + RN[n] + q / 2); if (dn > 0.02) limb([[x, -20 + u * 260], [x, -4 + u * 268]], `rgba(255,250,220,${0.7 * dn * Math.sin(Math.PI * u)})`, 2.6); if (up > 0.02) { const y = 230 - u * 280; glow(x, y, 11, 0.8 * up * Math.sin(Math.PI * u), '255,240,180'); oval(x, y, 2, 2, `rgba(255,250,220,${up * Math.sin(Math.PI * u)})`); } } } });
    },
    weep({ now, p }) {
      const v = cam(p, now), c = p.cry; back(v, now); lens(v, 1, () => { glow(480, 90, 300, 0.7, '255,240,214'); floor(214); shine(now, 262);
        if (p.by > 0.02) { const x = lerp(420, 246, p.by); person('elder24', x, 250, { face: -1, step: p.by < 0.97 ? now * 4 : null, lean: 0.1, nod: 0.12, h1: p.by > 0.97 ? [38, -72] : null, rim: 0.3, rimC: '255,244,214' }); }
        const sob = Math.sin(now * 5) * 0.03 * c; if (c > 0.85) john(196, 252, { sit: 1, seat: 12, legs: 'cross', lean: 0.32 + sob, nod: 0.42 + sob, h1: [23, -54], h2: [21, -51] }); else john(196, 252, { lean: 0.05 + 0.12 * c + sob, nod: lerp(p.look ? -0.06 : 0.02, 0.4, c), h1: c > 0.2 ? [15, -84] : p.look ? [17, -88] : null, h2: c > 0.2 ? [12, -82] : null });
        if (c > 0.3) for (let n = 0; n < 3; n++) { const u = m1(now * 0.5 + n / 3), y0 = c > 0.85 ? 206 : 172; oval(214 + n * 2.6, lerp(y0, 250, u * u), 1.7, 2.6, `rgba(214,238,255,${cl(c * 1.2) * (1 - u * 0.5)})`); }
      });
    },
    /** 对岸：一扇有铁栅的窗，几个人等在灯下 */
    wait({ now, p }) {
      const v = cam(p, now); wash(['#0f1432', '#232a56', '#3a3f70']); lens(v, 0.12, () => S.stars(0.9, now)); lens(v, 1, () => { box(-1600, -300, 1790, 560, '#4a4058'); for (let r = 0; r < 14; r++) for (let n = 0; n < 9; n++) box(-330 + n * 58 + (r % 2) * 28, -60 + r * 23, 54, 19, 'rgba(0,0,0,.12)', 2); box(-1600, 252, 3600, 700, '#2f2a44');
        box(70, 90, 84, 92, '#1a1526', 3); person('man', 108, 236, { k: 1, nod: 0.1, h1: [18, -78], h2: [-14, -78] }); g.save(); box(56, 182, 112, 72, '#4a4058'); for (let n = 0; n < 3; n++) box(60 + n * 34, 188 + n * 20, 54, 17, 'rgba(0,0,0,.12)', 2); g.restore(); for (let n = 0; n < 5; n++) limb([[76 + n * 18, 88], [76 + n * 18, 184]], '#6f6a7a', 4); limb([[66, 184], [158, 184]], '#8a8494', 6); limb([[66, 88], [158, 88]], '#8a8494', 6);
        glow(286, 176, 150, 0.7 * p.lit); person('woman', 236, 254, { nod: 0.1, h1: [26, -56] }); person('child', 262, 256, { k: 0.66 }); person('elder', 330, 254, { face: -1, nod: 0.12, h1: [24, -54] }); limb([[284, 254], [284, 208]], '#6b4a32', 4); oil(282, 208, 1.4, now, p.lit); S.house(430, 252, 1.4, 0.7, '#6a5f7a', '#544a66'); });
    },
    /** 约翰以为会看见的那头狮子：天边一片云的样子 */
    lion({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#a0708a', '#7a5a7a'], y: 226 }); lens(v, 0.8, () => { glow(200, 130, 280, 0.6, '255,226,150'); fade(0.92 * p.a, () => put(170, 226, 1.5, () => { const c = '#e0a850', d = '#c08a3a', m = '#9a5c2c', w = Math.sin(now * 1.1); for (const [u, q] of [[-48, d], [30, d], [-38, c], [40, c]]) { limb([[u, -44], [u + 2, -22], [u + 1, -4]], q, 13); limb([[u + 1, -3], [u + 8, -3]], q, 8); } g.beginPath(); g.moveTo(-54, -62); g.quadraticCurveTo(-86, -64, -84, -96 + w * 3); g.strokeStyle = d; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); oval(-84, -100 + w * 3, 7, 9, m); oval(-6, -60, 52, 21, c); for (let n = 0; n < 14; n++) { const t = n * 0.4488; oval(48 + Math.cos(t) * 22, -88 + Math.sin(t) * 25, 11, 11, n % 2 ? m : '#b06c34'); } oval(48, -88, 24, 27, m); oval(40, -114, 5.6, 5.6, d); oval(58, -90, 17, 16, c); oval(70, -84, 11, 8.6, '#f0cf90'); oval(79, -88, 3.6, 3, '#4a2a20'); limb([[60, -95], [66, -94]], '#3a2220', 2.4); limb([[66, -78], [77, -80]], '#8a5a30', 1.8); })); }); lens(v, 1, () => { S.flat(230, '#5a4a62'); john(20, 262, { k: 0.72, h1: [18, -84], nod: -0.05 }); }); },
    lamb({ now, p }) {
      const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(206); shine(now); g.save(); g.translate(p.x, 226); g.scale(1, 0.22); glow(0, 0, 100, 0.7, '255,226,150'); g.restore(); R.lamb(p.x, 200, now, { k: 1.15 });
        if (p.eyes > 0.02) for (let n = 0; n < 7; n++) { const u = ramp(p.eyes, n * 0.08, n * 0.08 + 0.5), t = Math.PI * (1.08 + n * 0.14), r = 46 + u * 74, x = p.x + Math.cos(t) * r * 1.25, y = 200 + Math.sin(t) * r; limb([[p.x + Math.cos(t) * 26, 200 + Math.sin(t) * 26], [x, y]], `rgba(255,236,180,${0.35 * u})`, 3); glow(x, y, 24, 0.9 * u, '255,206,120'); R.curve([[x, y - 11], [x + 6, y, x, y + 5], [x - 6, y, x, y - 11]], `rgba(255,246,206,${u})`); } });
    },
    bowls({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(196); glow(200, 40, 260, 0.6, '255,240,214'); for (const [x, y, k] of [[20, 214, 0.9], [120, 210, 0.86], [282, 210, 0.86], [384, 214, 0.9]]) bowl(x, y, k, now + x, p.smoke); bowl(200, 246, 1.7, now, p.smoke); harp(70, 256, 0.9, now); harp(328, 256, 0.9, now); }); },
    room({ now, p }) { const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 1, temple: 0 }); lens(v, 1, () => { const F = 244, sit = (w, x, f, o) => person(w, x, F, { face: f, sit: 1, seat: 10, legs: 'cross', nod: 0.3, h1: [22, -40], h2: [20, -38], ...o }); sit('man2', 40, 1); sit('woman2', 92, 1); sit('child', 136, 1, { k: 0.72 }); person('elder', 290, F, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.3, h1: [22, -40], h2: [20, -38] }); sit('woman', 340, -1); glow(212, 200, 90, 0.6); oil(208, F, 1.4, now, 1); for (let i = 0; i < 12; i++) { const u = m1(now * 0.1 + i / 12); glow(212 + (RN[i] - 0.5) * 170 * (1 - u * 0.6), 190 - u * 170, 10 + u * 8, 0.7 * Math.sin(Math.PI * u), '255,236,190'); } }); },
    song({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); glow(200, 60, 280, 0.7, '255,240,214'); for (const [x, y, k, f] of [[62, 240, 1, 1], [346, 240, 1, -1]]) { person('elderbare', x, y, { k, face: f, lean: 0.1, nod: 0.1, h1: [31, -62 + Math.sin(now * 6) * 5], h2: [18, -44], rim: 0.3, rimC: '255,244,214' }); harp(x + f * 30, y - 32, 0.62, now); } harp(206, 246, 1.5, now); notes(200, 150, 300, 190, now, p.a, 14); }); },
    /** 各支族、各语言的人，从四面走到光里 */
    peoples({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#b08a96', '#94788a'], y: 200 }); lens(v, 0.7, () => S.above(200, 200, p.a, now)); lens(v, 1, () => { S.flat(214, '#c2a27c'); glow(200, 214, 220, 0.6 * p.a); A.crowd(-420, 820, 222, 40, now, { k: 0.9, arms: 0.2, spread: 6 }); const W = [['ethiopian', -40, 1], ['woman2', 6, 1], ['sailor2', 54, 1], ['child', 90, 1], ['sheba', 126, 1], ['man', 274, -1], ['woman', 316, -1], ['elder', 358, -1], ['magician', 402, -1], ['servant', 446, -1]], go = p.a < 0.97; W.forEach(([w, x, f], n) => person(w, x - f * 60 * (1 - p.a), 252 + (n % 3) * 8, { face: f, k: w === 'child' ? 0.68 : 1, step: go ? now * 5 + n : null, h1: n % 2 ? [22, -66] : null, rim: 0.25, rimC: '255,230,170' })); }); },
    land({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: null, hills: ['#8fa88a', '#7a9a6a'], y: 190 }); lens(v, 0.6, () => S.above(200, 220, 0.8 * p.a, now)); lens(v, 1, () => { S.flat(208, '#8aa05a'); S.tree(-10, 214, 1.1); S.tree(400, 212, 1.2); S.wheat(-300, 90, 262, 40, now); put(250, 250, 1.25, () => { const c = '#a8683f', d = '#855030', h = -Math.abs(p.a) * 6 + Math.sin(now) * 1.4; for (const [u, q] of [[-28, d], [20, d], [-20, c], [28, c]]) limb([[u, -30], [u, -3]], q, 8); oval(0, -42, 38, 17, c); limb([[-36, -48], [-42, -24]], d, 3); limb([[30, -48], [44, -56 + h]], c, 15); oval(52, -56 + h, 14, 9.6, c, -0.2); oval(62, -55 + h, 6.4, 6, '#e0b898'); R.curve([[44, -64 + h], [44, -78 + h, 54, -80 + h], [50, -72 + h, 50, -64 + h]], '#f0e4c8'); limb([[51, -60 + h], [55, -60 + h]], '#2a1a18', 1.8); }); for (const [x, y, k, f] of [[120, 236, 1, 1], [150, 252, 1.1, 1], [360, 262, 1.15, -1]]) S.sheep(x, y, k, now, '#f2ead9', f); for (let n = 0; n < 6; n++) { const x = 60 + n * 54 + Math.sin(now * 0.4 + n) * 12, y = 60 + (n % 3) * 20, w = Math.sin(now * 6 + n) * 5; limb([[x - 8, y - 3 + w], [x, y], [x + 8, y - 3 + w]], '#4a4a5a', 2.2); } notes(200, 220, 500, 200, now, p.a, 16); }); },
    /** 海底：鱼群都朝着上面的光 */
    deep({ now, p }) { const v = cam(p, now); wash(['#bfe0dc', '#3f8fae', '#1a4a78', '#0d2348'], 0, 300); lens(v, 0.6, () => { for (let n = 0; n < 8; n++) { const x = -160 + n * 100 + Math.sin(now * 0.3 + n) * 16; poly([[x, -60], [x + 40, -60], [x + 90, 330], [x - 30, 330]], 'rgba(230,250,246,.08)'); } }); lens(v, 1, () => { glow(200, -10, 300, 0.7 * p.a, '255,250,224'); for (let n = 0; n < 26; n++) { const s = n % 2 ? 1 : -1, q = RN[n + 6], x = 200 + s * (30 + ((n * 0.618) % 1) * 280) + Math.sin(now * 0.6 + n) * 10, y = 84 + ((n * 0.381 + q * 0.1) % 1) * 130 - 14 * p.a; X.fish(x, y, 0.7 + RN[n + 9] * 0.9, s > 0 ? -2.3 : -0.8, ['#e6a24a', '#a9c8d4', '#d9705a', '#8fb8a0'][n % 4]); } put(236, 262, 1, () => { R.curve([[-150, 10], [-120, -62, -10, -58], [90, -54, 140, -8], [70, 34, -20, 30], [-110, 30, -150, 10]], '#2a4a78'); R.curve([[-146, 12], [-60, 24, 90, 10], [40, 32, -20, 30], [-110, 30, -146, 12]], '#a9c0d4'); poly([[132, -10], [178, -46], [170, -8], [186, 18]], '#2a4a78'); limb([[-112, -10], [-104, -11]], '#0d1a30', 3.4); }); for (let n = 0; n < 9; n++) { const x = -140 + n * 84; g.beginPath(); g.moveTo(x, 330); g.quadraticCurveTo(x + Math.sin(now + n) * 16, 290, x + Math.sin(now * 0.8 + n) * 10, 262 + (n % 3) * 9); g.strokeStyle = n % 2 ? '#2f7a6a' : '#3f8f70'; g.lineWidth = 8; g.lineCap = 'round'; g.stroke(); } notes(200, 280, 460, 260, now, p.a, 16); }); },
    isle({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dawn' }); lens(v, 1, () => { notes(60, 250, 320, 190, now, p.a, 18); limb([[212, 246], [214, 190]], '#7a5232', 3.2); A.scroll(286, 206, 0.8, 1); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
