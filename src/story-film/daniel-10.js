// 《但以理书》第 10 章，「讲成故事」的写法：老但以理哀悼了三个星期，在底格里斯河边看见一位穿细麻衣的。同伴都跑了，他一次次没了力气，又一次次被扶起来。
// 来的这一位、米迦勒、波斯的首领都只画成光，不替经文说他们是谁。人物长相在 bible-stage.js，屋子和河岸在 babylon-stage.js。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, babylonStage } from './babylon-stage.js';

const START = {
  table: { cx: 200, cy: 150, z: 1, push: 0, day: 0.5 },
  home: { cx: 200, cy: 150, z: 1 },
  young: { cx: 200, cy: 150, z: 1, push: 0 },
  walk: { cx: 200, cy: 150, z: 0.95, x: 60, look: 0, shine: 0, flee: 0, drop: 0 },
  walk2: { cx: 150, cy: 154, z: 1.2, x: 150, look: 1, shine: 0, flee: 0, drop: 0 },
  face: { cx: 200, cy: 90, z: 1.3 },
  down: { cx: 200, cy: 150, z: 1.1, fall: 0, up: 0, sx: 250, touch: 0, lip: 0, bow: 0, strong: 0, night: 0 },
  rise: { cx: 200, cy: 150, z: 1.1, fall: 1, up: 1, sx: 240, touch: 0, lip: 0, bow: 0.2, strong: 0, night: 0 },
  weak: { cx: 200, cy: 150, z: 1.1, fall: 1, up: 1, sx: 220, touch: 0, lip: 0, bow: 1, strong: 0, night: 0 },
  firm: { cx: 200, cy: 150, z: 1.1, fall: 1, up: 1, sx: 220, touch: 0, lip: 0, bow: 0, strong: 1, night: 0 },
  fight: { cx: 200, cy: 120, z: 0.95, help: 0, part: 0, greek: 0 },
  days: { cx: 200, cy: 150, z: 1, n: 0 },
  feast: { cx: 200, cy: 150, z: 1.05 },
  book: { cx: 200, cy: 120, z: 1.1, open: 0 },
};
export const BEATS = chain(START, [
  ['古列作波斯王的第三年', 'table', 7, { cx: 180, cy: 158, z: 1.3 }],
  ['已经有人回耶路撒冷去了', 'home', 8, { cx: 220, cy: 146, z: 1.15 }],
  ['美味的饼我没有吃', 'table', 7, { cx: 140, cy: 168, z: 1.8, push: 1 }],
  ['少年的时候，他也这样推开过', 'young', 7, { cx: 190, cy: 154, z: 1.35, push: 1 }],
  ['正月二十四日', 'walk', 8, { cx: 180, cy: 150, z: 1.05, x: 150 }],
  ['水流得很平', 'walk', 6, { cx: 170, cy: 166, z: 1.8, look: 1, x: 150 }],
  ['腰上束着金带', 'walk', 8, { cx: 230, cy: 124, z: 1.05, shine: 1, look: 1 }],
  ['脸像闪电', 'face', 7, { cx: 200, cy: 100, z: 1.9 }],
  ['声音像一大群人的声音', 'face', 8, { cx: 200, cy: 120, z: 0.8 }],
  ['什么也没有看见', 'walk2', 7, { cx: 90, cy: 160, z: 1.45, look: 1 }],
  ['丢下东西就跑', 'walk2', 7, { cx: 40, cy: 154, z: 1, flee: 1, drop: 1 }],
  ['河边只剩下但以理', 'down', 7, { cx: 200, cy: 130, z: 0.75 }],
  ['脸朝下倒了下去', 'down', 7, { cx: 160, cy: 176, z: 1.4, fall: 1 }],
  ['有一只手碰了碰他', 'down', 8, { cx: 170, cy: 186, z: 1.9, fall: 1, up: 0.35, sx: 214, touch: 1 }],
  ['那一位叫他站起来', 'down', 7, { cx: 180, cy: 156, z: 1.35, up: 1, touch: 0, sx: 240 }],
  ['但以理啊，不要怕', 'rise', 7, { cx: 200, cy: 142, z: 1.05 }],
  ['可是他等了三个星期', 'days', 8, { cx: 200, cy: 150, z: 1.1, n: 1 }],
  ['拦阻了二十一天', 'fight', 8, { cx: 200, cy: 100, z: 1.15 }],
  ['首领里头的一位米迦勒', 'fight', 8, { cx: 210, cy: 96, z: 1, help: 1 }],
  ['他在这边一天一天地等', 'fight', 8, { cx: 200, cy: 150, z: 0.72, help: 1, part: 1 }],
  ['你的百姓日后会遭遇什么', 'rise', 7, { cx: 190, cy: 146, z: 1.25 }],
  ['但以理低下头，看着地', 'rise', 7, { cx: 140, cy: 168, z: 2, bow: 1 }],
  ['碰了碰他的嘴唇', 'rise', 7, { cx: 160, cy: 156, z: 1.8, lip: 1, bow: 0.4, sx: 220 }],
  ['从现在起，我身上没有力气', 'weak', 7, { cx: 140, cy: 160, z: 1.6 }],
  ['他在一千个客人面前', 'feast', 8, { cx: 190, cy: 130, z: 1.05 }],
  ['那只手又碰了他一下', 'weak', 7, { cx: 180, cy: 156, z: 1.5, touch: 1, bow: 0.7, sx: 210 }],
  ['要坚强，要坚强', 'weak', 7, { cx: 190, cy: 134, z: 0.95, touch: 0.4, bow: 0.3 }],
  ['力气一点一点回来了', 'weak', 7, { cx: 146, cy: 158, z: 1.9, bow: 0, strong: 1, touch: 0 }],
  ['你知道我为什么来你这里吗', 'firm', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['马上还要回去', 'fight', 8, { cx: 200, cy: 96, z: 0.9, greek: 1 }],
  ['写在真实的书上的事', 'book', 8, { cx: 200, cy: 128, z: 1.4, open: 1 }],
  ['太阳落到了对岸', 'firm', 8, { cx: 200, cy: 140, z: 0.85, night: 0.6 }],
  ['他说到南方的王', 'firm', 8, { cx: 180, cy: 134, z: 0.7, night: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, BABYLON_FOLK), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, flat, sky } = S;
  const old = (x, y, o) => person('danielold', x, y, o);
  const COL = ['#5a7f94', '#c98a5a', '#7a5f8f', '#b8604f', '#8f9a5a'];
  const tiny = (x, y, h, c) => { box(x - h * 0.18, y - h * 0.78, h * 0.36, h * 0.78, c, h * 0.16); oval(x, y - h * 0.88, h * 0.14, h * 0.16, '#8a5a40'); };
  /** 摆着好饭菜的桌子 */
  const spread = (x, y) => { box(x - 62, y - 50, 124, 8, '#6b4530', 2); box(x - 54, y - 44, 8, 44, '#54351f'); box(x + 46, y - 44, 8, 44, '#54351f'); };
  const dish = (x, y, kind) => put(x, y, 1, () => { if (kind === 'meat') { oval(0, 0, 21, 4.6, '#c9a26a'); oval(-2, -8, 14, 8, '#9a4f34'); limb([[10, -9], [21, -14]], '#f0e2c4', 4); } else if (kind === 'bread') { oval(0, 0, 18, 4, '#c9a26a'); oval(-5, -5, 9, 5, '#d9a860'); oval(5, -6, 9, 5, '#e2b670'); } else if (kind === 'wine') Y.vessel('jug', 0, 2, 0.8); else { poly([[-10, -9], [10, -9], [6, 0], [-6, 0]], '#b57a4c'); } });
  /** 天上两团光相争：dark 是拦阻的那一边 */
  const force = (x, y, r, now, warm, s) => { const c = warm ? '255,236,190' : '226,120,90'; glow(x, y, r * 1.7, 0.6, c); glow(x, y, r * 0.75, 0.9, c); for (let n = 0; n < 9; n++) { const u = (((now * 0.35 + n / 9) % 1) + 1) % 1, a = (n / 9 - 0.5) * 2.2; limb([[x - s * r * 1.5 * (1 - u), y + a * r * (1 - u * 0.5)], [x - s * r * (1.5 * (1 - u) - 0.5), y + a * r * (0.9 - u * 0.5)]], `rgba(${c},${0.8 * Math.sin(Math.PI * u)})`, 3); } };

  return {
    table({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: 0 }); lens(v, 1, () => { box(-600, 160, 825, 68, Y.mix('#c79a6c', '#4a3444', 0)); flat(228, '#8a5c42'); spread(180, 246); box(66, 222, 32, 24, '#54351f', 3); const q = p.push * 24; dish(168 + q, 194, 'bread'); dish(204 + q * 0.7, 194, 'meat'); dish(230 + q * 0.4, 192, 'wine'); old(86, 246, { sit: 1, seat: 26, nod: 0.2, lean: 0.06, h1: [lerp(22, 48, Math.sin(Math.PI * cl(p.push * 0.72))), -54], h2: [20, -44] }); }); },
    /** 往耶路撒冷去的路 */
    home({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [80, 120, 18], hills: ['#a98a9a', '#b09a80'], y: 186 }); lens(v, 0.8, () => { flat(196, '#bfa27a'); for (let n = 0; n < 14; n++) S.bush(-400 + n * 90, 212, 0.6, '#8a9a62'); }); lens(v, 1, () => { flat(222, '#cdb084'); S.dust(252, now, 0.14); const s = now * 9 % 40; person('man', 300 + s * 0.4, 250, { step: now * 5, h1: [22, -58] }); person('woman', 246 + s * 0.4, 248, { step: now * 5 + 2 }); person('child', 206 + s * 0.4, 250, { step: now * 6 }); S.donkey(134 + s * 0.4, 250, 1.1, now, { load: 1, go: 1 }); for (let n = 0; n < 7; n++) tiny(60 - n * 28 + s * 0.4, 246 + (n % 2) * 6, 58, COL[n % 5]); }); },
    /** 少年时候，在王宫里推开酒肉 */
    young({ now, p }) { const v = cam(p, now); Y.hall(v, now); lens(v, 1, () => { spread(226, 246); const q = p.push * 22; dish(206 + q, 194, 'meat'); dish(250 + q * 0.5, 192, 'wine'); if (p.push > 0.4) dish(182, 196, 'bowl'); person('daniel', 140, 246, { h1: [lerp(16, 46, Math.sin(Math.PI * cl(p.push * 0.72))), -54] }); person('friend1', 92, 244, {}); person('steward', 324, 244, { face: -1, h1: [20, -60] }); }); },
    walk({ now, p }) {
      const v = cam(p, now), F = p.flee; Y.tigris(v, now, { night: 0, shine: p.shine, sx: 300 }); lens(v, 1, () => {
        if (p.shine > 0.02) Y.shining(300, 206, 150, p.shine, now, 1);
        const moving = p.x < 148; old(p.x, 246, { step: moving ? now * 4 : null, nod: p.look * -0.08 + 0.06, h1: p.shine > 0.5 ? [20, -70] : null }); [['man', -46], ['servant', -88], ['man2', -128]].forEach(([w, d], i) => { const x = p.x + d - F * (190 + i * 30); if (x < -330) return; person(w, x, 246 + (i % 2) * 5, { face: F > 0.02 ? -1 : 1, step: moving || F > 0.02 ? now * (F > 0.02 ? 9 : 4) + i : null, lean: F > 0.02 ? 0.24 : 0, nod: p.shine > 0.5 && F < 0.02 ? Math.sin(now * 1.2 + i) * 0.14 : 0.04, h1: F > 0.02 ? [22, -76] : null }); });
        if (p.drop > 0.05) { put(82, 252, cl(p.drop * 2), () => { oval(0, -9, 16, 10, '#a8743f'); limb([[-5, -18], [5, -18]], '#7a4e30', 4); }); put(40, 256, cl(p.drop * 2), () => limb([[-26, 0], [28, -4]], '#8a5a34', 4)); }
      });
    },
    walk2(q) { this.walk(q); },
    /** 只有光：脸像闪电，声音像一大群人 */
    face({ now, p }) { const v = cam(p, now); wash(['#24356a', '#5c78ac', '#d8c8a4']); lens(v, 1, () => { glow(200, 110, 280, 0.6, '255,240,204'); for (let n = 0; n < 6; n++) { const u = (((now * 0.4 + n / 6) % 1) + 1) % 1, s = n % 2 ? 1 : -1, x = 200 + s * (44 + (n % 3) * 12), y = 60 + (n % 3) * 24; if (u < 0.45) limb([[x, y], [x + s * 24, y - 12], [x + s * 32, y + 6], [x + s * 66, y - 8]], `rgba(255,255,236,${1 - u * 2})`, 3); } Y.shining(200, 214, 200, 1, now, 1); for (let n = 0; n < 16; n++) { const u = (((now * 0.14 + n / 16) % 1) + 1) % 1, s = n % 2 ? 1 : -1, x = 200 + s * (60 + u * 420), y = 120 + (n % 5 - 2) * 26 * (0.6 + u); limb([[x, y], [x + s * 22, y + 3], [x + s * 44, y - 2]], `rgba(255,250,226,${0.6 * Math.sin(Math.PI * u)})`, 3); } S.sea(3, now, { storm: 0.1, base: 206, c: '#5a8fb0' }); }); },
    down({ now, p }) {
      const v = cam(p, now); Y.tigris(v, now, { night: p.night, shine: 1, sx: 300 }); lens(v, 1, () => {
        const sx = p.sx, near = cl((262 - sx) / 40), sy = lerp(206, 250, near); if (near > 0.1) oval(sx, 250, 62, 8, `rgba(255,240,200,${0.4 * near})`); Y.shining(sx, sy, 148, 1, now, 1);
        const T = p.touch; if (T > 0.02) glow(lerp(sx, 150, 0.8), p.up > 0.8 ? 172 : 216, 40, 0.9 * T, '255,240,190');
        const down = p.fall * (1 - p.up), sh = p.strong > 0.5 ? 0 : Math.sin(now * 17) * 0.9 * (p.up > 0.3 ? 1 : 0);
        if (p.fall > 0.02 && p.up < 0.75) { if (p.up < 0.06) Y.bowing('danielold', 128, 250, p.fall, { nod: 0.06 }); else { const q = cl(p.up / 0.35), r = ramp(p.up, 0.4, 0.75); put(128 + sh * 0.6, 250, 1, () => person('danielold', 0, 0, { sit: 1 - r, seat: lerp(15, 24, r), legs: r < 0.5 ? 'cross' : 'front', lean: lerp(1.42, lerp(1.05, 0.2, r), q), nod: lerp(0.42, 0, q), h1: [lerp(47, 24, r), lerp(-3, -40, r)], h2: [lerp(43, 18, r), lerp(-3, -40, r)] })); } }
        else { const b = p.bow; old(128 + sh, 250, { nod: 0.04 + b * 0.3 - p.strong * 0.1, lean: b * 0.16, h1: p.strong > 0.5 ? [22, -58] : [lerp(20, 15, b), lerp(-60, -58, b)], h2: [lerp(12, 13, b), -56] }); if (p.lip > 0.02) { glow(148, 166, 30, p.lip, '255,240,190'); for (let n = 0; n < 7; n++) glow(lerp(sx - 10, 154, n / 6), lerp(178, 166, n / 6) - Math.sin((n / 6) * Math.PI) * 5, 13 - n, 0.8 * p.lip, '255,248,222'); } }
      });
    },
    rise(q) { this.down(q); }, weak(q) { this.down(q); }, firm(q) { this.down(q); },
    /** 天上的相争：两边都只是光；底下是等着的但以理 */
    fight({ now, p }) {
      const v = cam(p, now); wash(['#120f30', '#2b2658', '#5a3f6c']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 1, () => {
        for (let n = 0; n < 10; n++) oval(-340 + n * 120, 34 + (n % 3) * 62, 90, 20, 'rgba(120,104,170,.18)'); const w = Math.sin(now * 2) * 8; force(276 + w + p.greek * 10, 96, 50, now, 0, -1); force(132 + w - p.help * 6, 100, 48, now, 1, 1); if (p.help > 0.02) force(lerp(-160, 100, p.help) + w, lerp(-60, 52, p.help), 46, now + 1, 1, 1); if (p.greek > 0.02) { force(lerp(640, 372, p.greek), 70, 46, now + 2, 0, -1); }
        for (let n = 0; n < 9; n++) { const u = (((now * 0.9 + n / 9) % 1) + 1) % 1, a = (n / 9) * TAU; limb([[206 + w + Math.cos(a) * 22 * u, 98 + Math.sin(a) * 30 * u], [206 + w + Math.cos(a) * 40 * u, 98 + Math.sin(a) * 54 * u]], `rgba(255,248,220,${1 - u})`, 3); }
        for (let n = 0; n < 9; n++) oval(-260 + n * 116, 206 + Math.sin(now * 0.4 + n) * 3, 92, 22, '#3d3462'); for (let n = 0; n < 9; n++) oval(-200 + n * 116, 224, 92, 18, '#312a52'); if (p.part > 0.02) { flat(262, '#241f3e'); put(150, 304, 1, () => { box(-60, -64, 120, 64, '#6f5648'); box(-66, -70, 132, 8, '#5a4438'); box(-22, -48, 44, 48, '#ffcf82'); glow(0, -24, 70, 0.5, '255,200,120'); person('danielold', -2, -2, { k: 0.42, sit: 1, seat: 26, nod: 0.24, h1: [18, -44], h2: [15, -42] }); }); }
      });
    },
    /** 三个星期：墙上一天一道 */
    days({ now, p }) { const v = cam(p, now), i = Math.min(21, Math.floor(p.n * 21.99)); Y.upper(v, now, { day: p.n > 0.995 ? 0.5 : i % 2 ? 0.4 : 0.75, bed: 1, lamp: 0 }); lens(v, 1, () => { for (let n = 0; n < i; n++) { const w = Math.floor(n / 7), x = 40 + (n % 7) * 15, y = 60 + w * 30; limb([[x, y], [x + 1.6, y + 19]], '#7a4a2c', 3.4); } Y.sleeper('danielold', 112, 202, { up: 1, now, light: 0.7, nod: 0.26 }); }); },
    feast({ now, p }) { const v = cam(p, now); Y.hall(v, now, { night: 0.75 }); lens(v, 1, () => { glow(150, 100, 110, 0.55, '255,240,190'); for (let n = 0; n < 9; n++) { const x = 104 + n * 11 + Math.floor(n / 3) * 7, P = []; for (let k = 0; k <= 8; k++) P.push([x + Math.sin(k * 0.9 + n) * 3, 78 + k * 5]); limb(P, '#fff2c4', 3); } person('belshazzar', 322, 214, { face: -1, sit: 1, seat: 27, lean: 0.06, h1: [16, -70] }); old(190, 240, { h1: [26, -76], nod: -0.06 }); for (let n = 0; n < 12; n++) tiny(-120 + n * 24, 262 + (n % 2) * 6, 58, COL[n % 5]); }); },
    /** 真实的书：一卷亮着的书 */
    book({ now, p }) { const v = cam(p, now); wash(['#161338', '#33306a', '#6a5688']); lens(v, 0.12, () => S.stars(0.9, now)); lens(v, 1, () => { const w = lerp(16, 118, p.open); S.above(200, 200, 0.8, now); glow(200, 130, 190, 0.6); poly([[200 - w, 88], [200 + w, 88], [200 + w, 176], [200 - w, 176]], '#fbf0cf'); for (let c = 0; c < 4; c++) for (let n = 0; n < 7; n++) { const x = 104 + c * 50; if (Math.abs(x + 20 - 200) < w - 20) limb([[x, 100 + n * 10.6], [x + 38 - (n * c % 3) * 7, 100 + n * 10.6]], 'rgba(120,84,50,.42)', 2.2); } for (const s of [-1, 1]) { box(200 + s * w - 8, 78, 16, 108, '#d9a84a', 6); oval(200 + s * w, 76, 6, 6, '#f4d58a'); oval(200 + s * w, 188, 6, 6, '#f4d58a'); } }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
