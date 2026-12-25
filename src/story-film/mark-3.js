// 《马可福音》第 3 章，「讲成故事」的写法：墙边把手藏在袖子里的人，站到了中间；湖边挤过来的手和一条小船；山上十二个人；家里人说他疯了，母亲站在门外。
// 布景与那团光在 gospel-stage.js（耶稣只画成光）。p 里的 cx、cy、z 是镜头，x、u 是走到哪；B.p.m 是这个布景里正在演哪一段（直接换）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, SYN, HILL, HOUSE, TOWN, BOAT, gospelStage } from './gospel-stage.js';

const START = {
  syn: { cx: 200, cy: 145, z: 1, m: 0, x: 24, h: 0, b: 1 },
  plot: { cx: 200, cy: 150, z: 1.1, m: 0, u: 0 },
  shore: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  boat: { cx: 200, cy: 150, z: 1, m: 0, u: 0 },
  hill: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  crowd: { cx: 200, cy: 150, z: 1, m: 0 },
  home: { cx: 200, cy: 150, z: 1, m: 0, u: 0 },
  realm: { cx: 200, cy: 145, z: 1, crack: 0 },
  split: { cx: 200, cy: 150, z: 1.1, crack: 0 },
  strong: { cx: 200, cy: 150, z: 1.1, u: 0 },
  words: { cx: 200, cy: 150, z: 1.2, m: 0, b: 1 },
  outside: { cx: 200, cy: 150, z: 1, m: 0, u: 0 },
  ring: { cx: 200, cy: 150, z: 1, m: 0, b: 1 },
  outside2: { cx: 150, cy: 150, z: 1.4, m: 2, u: 1 },
  wait: { cx: 200, cy: 145, z: 1.2, m: 0 },
};
export const BEATS = chain(START, [
  ['会堂里坐满了人', 'syn', 7, { m: 0, cx: 200, cy: 142, z: 0.95 }],
  ['他们在等。今天只要他动手', 'syn', 7, { m: 0, cx: 340, cy: 176, z: 2 }],
  ['墙边坐着一个人', 'syn', 7, { m: 0, cx: 40, cy: 190, z: 2.1 }],
  ['「起来，」耶稣对他说', 'syn', 6, { m: 0, cx: 150, cy: 158, z: 1.2 }],
  ['从墙边到中间只有十几步', 'syn', 8, { m: 1, x: 170, cx: 130, cy: 164, z: 1.5 }],
  ['耶稣转向那几双眼睛', 'syn', 7, { m: 2, x: 170, cx: 280, cy: 160, z: 1.3 }],
  ['他们都不作声', 'syn', 6, { m: 3, x: 170, cx: 350, cy: 180, z: 1.9 }],
  ['耶稣生气地看着他们', 'syn', 7, { m: 2, x: 170, b: 1.5, cx: 270, cy: 150, z: 1.05 }],
  ['然后他对那个人说', 'syn', 6, { m: 4, x: 170, b: 1.1, cx: 206, cy: 170, z: 1.7 }],
  ['藏了那么久的手', 'syn', 8, { m: 4, x: 170, h: 1, cx: 196, cy: 172, z: 3 }],
  ['他头一件事，是用这只手', 'syn', 7, { m: 5, x: 170, h: 1, cx: 176, cy: 168, z: 2.1 }],
  ['他们找到希律党的人', 'plot', 8, { m: 0, u: 1, cx: 200, cy: 160, z: 1.4 }],
  ['这一天，还是安息日', 'plot', 6, { m: 1, u: 1, cx: 200, cy: 120, z: 0.85 }],
  ['耶稣带着门徒退到湖边', 'shore', 7, { m: 0, u: 1, cx: 200, cy: 145, z: 0.95 }],
  ['不只是附近的人', 'shore', 8, { m: 0, u: 1, cx: -40, cy: 150, z: 0.8 }],
  ['到处都是伸过来的手', 'shore', 7, { m: 1, u: 1, cx: 190, cy: 160, z: 1.6 }],
  ['手拉着手，想挡一挡', 'shore', 7, { m: 2, u: 1, cx: 210, cy: 196, z: 1.7 }],
  ['预备一条小船等着', 'boat', 7, { m: 0, u: 1, cx: 214, cy: 146, z: 1 }],
  ['西门又摸到船桨了', 'boat', 6, { m: 0, u: 1, cx: 286, cy: 164, z: 1.9 }],
  ['一看见耶稣就扑倒在地', 'boat', 7, { m: 1, u: 1, cx: 110, cy: 186, z: 1.6 }],
  ['耶稣一再严厉地吩咐它们', 'boat', 7, { m: 1, u: 1, cx: 170, cy: 150, z: 1.1 }],
  ['后来耶稣上了山', 'hill', 7, { m: 0, cx: 240, cy: 140, z: 0.95 }],
  ['他们一个跟一个爬上来', 'hill', 8, { m: 1, u: 1, cx: 190, cy: 160, z: 1.1 }],
  ['也要派他们出去宣讲', 'hill', 7, { m: 2, u: 1, cx: 200, cy: 136, z: 0.85 }],
  ['他给西门起了一个新名字', 'hill', 7, { m: 2, u: 1, cx: 262, cy: 164, z: 1.9 }],
  ['石头？前几天', 'hill', 6, { m: 3, u: 1, cx: 238, cy: 186, z: 2.7 }],
  ['雅各和约翰两兄弟', 'hill', 7, { m: 2, u: 1, cx: 178, cy: 190, z: 2 }],
  ['还有安得烈、腓力', 'hill', 9, { m: 2, u: 1, cx: 70, cy: 186, z: 1.35 }],
  ['最后一个叫犹大', 'hill', 6, { m: 2, u: 1, cx: 350, cy: 180, z: 1.6 }],
  ['把鞋里的沙子倒出来', 'hill', 8, { m: 4, u: 1, cx: 352, cy: 190, z: 2.5 }],
  ['他们进了一所房子', 'crowd', 7, { m: 0, cx: 200, cy: 160, z: 1.15 }],
  ['话传到了耶稣家里人的耳朵里', 'home', 8, { m: 0, u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['另一些人先到了', 'words', 7, { m: 0, cx: 260, cy: 160, z: 1.4 }],
  ['耶稣把他们叫到跟前', 'words', 7, { m: 1, b: 1.2, cx: 214, cy: 156, z: 1.15 }],
  ['一个国家，自己人打自己人', 'realm', 8, { crack: 1, cx: 200, cy: 146, z: 1.1 }],
  ['一个家，自己人拆自己人的墙', 'split', 8, { crack: 1, cx: 200, cy: 160, z: 1.3 }],
  ['他又说起一个壮汉守着的家', 'strong', 10, { u: 1, cx: 214, cy: 164, z: 1.35 }],
  ['耶稣说，人犯的罪', 'words', 7, { m: 2, b: 1.3, cx: 180, cy: 146, z: 1.05 }],
  ['只有一样例外', 'words', 7, { m: 2, b: 0.9, cx: 236, cy: 172, z: 2 }],
  ['他说得这样重', 'words', 6, { m: 2, b: 1, cx: 320, cy: 176, z: 1.8 }],
  ['家里人到了。母亲走在最前面', 'outside', 7, { m: 0, u: 1, cx: 130, cy: 150, z: 1.1 }],
  ['门口全是人的背', 'outside', 7, { m: 1, u: 1, cx: 190, cy: 166, z: 1.8 }],
  ['话从门口往里传', 'ring', 9, { m: 0, cx: 150, cy: 160, z: 1.2 }],
  ['讲到一半的话停住了', 'ring', 6, { m: 1, cx: 220, cy: 156, z: 1 }],
  ['谁是我的母亲？谁是我的兄弟？', 'ring', 6, { m: 1, b: 1.2, cx: 240, cy: 160, z: 1.7 }],
  ['彼得往门口看了一眼', 'ring', 6, { m: 2, cx: 130, cy: 176, z: 1.9 }],
  ['耶稣看着围坐在他四周的人', 'ring', 8, { m: 1, b: 1.3, cx: 214, cy: 156, z: 1.1 }],
  ['谁照上帝的心意去做', 'ring', 8, { m: 1, b: 1.5, cx: 226, cy: 130, z: 0.85 }],
  ['女人低头看了看怀里的孩子', 'ring', 7, { m: 3, b: 1.2, cx: 332, cy: 198, z: 2.3 }],
  ['母亲还站在门外', 'outside2', 8, { m: 2, cx: 176, cy: 156, z: 1.5 }],
  ['湖边那条小船，还在等着', 'wait', 8, { cx: 224, cy: 144, z: 0.95 }],
]);

const RIM = { rim: 0.55, rimC: LIGHT.rim };

const sets = (K) => {
  const S = bibleStage(K, GOSPEL_FOLK), X = gospelStage(S, K), { limb, poly, box, oval, glow, fade, put, lens, person, blaze, jar } = S, { go, jesus, A } = X;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.5, swing = (now, w = 2, n = 0) => Math.sin(now * w + n), cross = { sit: 1, seat: 14, legs: 'cross' };
  /** 坐着的人；抱孩子的女人 */
  const sit = (w, x, y, now, o = {}) => person(w, x, y, { ...cross, breath: br(now, x), ...o });
  const mother = (x, y, now, o = {}) => { sit('woman', x, y, now, { h1: [24, -30], h2: [20, -26], ...o }); const f = o.face ?? 1; put(x + f * 13, y - 25, 1, () => { poly([[-13, 6], [-11, -5], [6, -9], [15, -2], [13, 7]], '#f0d9a0'); oval(-7, -8, 6.4, 6.6, '#2a1a18'); oval(-5.4, -7, 5.2, 5.6, '#b57c55'); }, 0, f); };
  /** 藏在袖子里 → 伸出来：手掌和五根手指，(x, y) 是手腕，o 0 蜷着 1 张开 */
  const hand = (x, y, o, c = '#a26a44') => put(x, y, 1, () => { box(-3, -4, 9, 8, c, 3); for (let n = 0; n < 4; n++) { const a = lerp(1.5, -0.42 + n * 0.24, o), l = lerp(3, 7.4, o); limb([[5, -3 + n * 2], [5 + Math.cos(a) * l, -3 + n * 2 + Math.sin(a) * l * 0.7]], c, 2.1); } limb([[1, -3], [lerp(3, 5, o), lerp(-3, -9, o)]], c, 2.2); });

  return {
    /** 会堂：m0 等着 1 走过来 2 问那几个人 3 不作声 4 伸手 5 握住 */
    syn({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.synagogue(v, now, { seated: 5 });
      lens(v, 1, () => {
        const jx = 262, gone = m === 5; jesus(jx, SYN.floor, now, { bright: p.b, lean: m === 2 || m === 3 ? 0.16 : m >= 4 ? -0.14 : 0 });
        [['pharisee', 334], ['scribe', 366], ['scribe2', 398]].forEach(([w, x], n) => { if (gone && s > 0.2) return; person(w, x, 250 + (n % 2) * 5, { ...(m < 5 ? cross : {}), face: -1, breath: br(now, n), nod: m === 3 ? [0.5, 0.42, 0.55][n] * ramp(s, 0.4, 1.6) : 0, lean: m < 2 ? 0.08 : 0, h1: [16, -34], h2: [12, -30] }); });
        [['peter', 104], ['andrew', 74]].forEach(([w, x], n) => sit(w, x, 260, now, { nod: n * 0.1 }));
        const walk = m === 1 && s < 3.15, x = p.x, up = m === 0 ? 0 : 1, y = 246;
        if (!up) person('withered', 24, 246, { ...cross, nod: s > 4 && B.p.cx > 100 ? 0 : 0.32, h1: [9, -30], h2: [5, -26], breath: br(now) });
        else person('withered', x, y, { step: walk ? now * 3.4 : null, breath: br(now), nod: m < 4 ? 0.28 : m === 5 ? 0.35 : 0.12, h1: m === 4 ? [lerp(9, 37, p.h), lerp(-50, -66, p.h)] : m === 5 ? [21, -60] : [9, -50], h2: m === 5 ? [23, -58] : m === 4 ? [8, -44] : [5, -47], ...RIM });
        // 盖住手的袖子（没伸出来的时候）
        const slv = m === 0 ? [33, 217] : m < 4 ? [x + 9, y - 50] : null; if (slv) { poly([[slv[0] - 9, slv[1] - 7], [slv[0] + 7, slv[1] - 6], [slv[0] + 9, slv[1] + 9], [slv[0] - 6, slv[1] + 9]], '#a8a07a'); limb([[slv[0] + 8, slv[1] - 5], [slv[0] + 9, slv[1] + 9]], '#847d5c', 2); }
        if (m === 4) { const hx = x + lerp(9, 37, p.h), hy = y + lerp(-50, -66, p.h); hand(hx, hy, ramp(s, 2, 5) * p.h); }
      });
    },
    /** 巷子里：法利赛人和希律党的人 */
    plot({ now, p, B }) {
      const v = S.cam(p, now); X.town(v, now, { time: 'dusk', lit: B.p.m ? 0.8 : 0.4, open: 0 });
      lens(v, 1, () => { person('herodian', 236, 250, { face: -1, breath: br(now), h1: [20, -72 + 4 * swing(now, 2.4)], lean: 0.08 }); person('herodian', 276, 254, { face: -1, breath: br(now, 2), h1: [12, -58], h2: [8, -52] }); [['pharisee', 176, 250], ['scribe2', 138, 254]].forEach(([w, x, y], n) => go(w, x - 170, x, p.u, y, now, p.u > 0.98 ? { lean: 0.12, h1: n ? [12, -56] : [24, -76 + 4 * swing(now, 2)] } : {})); });
      X.dim(0.12, '40,14,40');
    },
    /** 湖边的人群 */
    shore({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.lake(v, now, { boat: 0, nets: 0, far: 2 });
      lens(v, 0.9, () => { A.crowd(-560, 30, 236, 46, now, { k: 1.35, seed: 8, spread: 14, face: 1, arms: m ? 0.45 : 0.08 }); });
      lens(v, 1, () => {
        const jx = lerp(120, 292, p.u); jesus(jx, 250, now, { lean: p.u < 0.98 ? 0.15 : 0 });
        const back = m === 2 ? ramp(s, 1, 6) : 0, reachO = (n) => ({ lean: 0.2, h1: [37, -72 + 5 * swing(now, 2.6, n)], h2: [32, -60 + 5 * swing(now, 2.2, n)] });
        if (m === 0) { ['peter', 'andrew', 'james', 'john'].forEach((w, n) => go(w, 80 - n * 30, 244 - n * 30, p.u, 252 + (n % 2) * 3, now)); [['shepherd', -30], ['woman2', -66], ['elder', -104], ['jairuswife', -140], ['deaf', -176], ['taxman2', -212]].forEach(([w, x], n) => person(w, x, 256 + (n % 2) * 4, { step: now * 4.4 + n, breath: 0 })); return; }
        if (m === 2) glow(jx, 262, 60, 0.3);
        const P = [['bleeder', 176, 246], ['man', 140, 244], ['woman2', 104, 246], ['paralytic', 66, 244], ['deaf', 208, 248], ['blind', 26, 248]]; P.forEach(([w, x, y], n) => person(w, x + (m === 2 ? -14 + 22 * back : 0), y, { breath: br(now, n), ...reachO(n) })); if (m === 1) [['elder', 156, 258], ['child', 200, 262], ['mourner', 84, 260]].forEach(([w, x, y], n) => person(w, x, y, { k: w === 'child' ? 0.68 : 1, ...reachO(n + 6) }));
        if (m === 1) { person('peter', 340, 254, { face: -1 }); person('andrew', 374, 256, { face: -1 }); return; }
        // 手拉着手，往后退
        ['andrew', 'peter', 'james'].forEach((w, n) => { const x = 196 + n * 38 + 16 * back + swing(now, 5, n) * 1.2; person(w, x, 262, { face: -1, lean: -0.16 - 0.06 * swing(now, 3, n), h1: [21, -56], h2: [-19, -56], step: s > 1 && s < 6 ? now * 2.4 + n : null }); }); for (let n = 0; n < 8; n++) { const u = ((now * 0.9 + n * 0.125) % 1 + 1) % 1; oval(210 + n * 14 + 16 * back, 262 - Math.sin(u * Math.PI) * 8 * back, 2, 2, `rgba(226,244,248,${back * (1 - u)})`); } fade(back * 0.85, () => { oval(256, 268, 128, 9, '#4f9db8'); limb([[150, 265], [236, 262], [350, 266]], '#eaf6f4', 1.8); });
      });
    },
    /** 小船在岸边等着 */
    boat({ now, p, B }) {
      const v = S.cam(p, now), m = B.p.m; X.lake(v, now, { boat: 0, nets: 0, far: 2 });
      lens(v, 0.86, () => A.crowd(-420, 100, 236, 40, now, { k: 1.3, seed: 19, spread: 12, face: 1, arms: 0.3 }));
      lens(v, 1, () => {
        const pull = swing(now, 1.6); X.boat(lerp(440, 330, p.u), 226, 0.86, { now, rot: 0.012 * swing(now, 1), crew: () => { person('peter', -40, BOAT.floor, { k: 0.95, face: -1, h1: [22 + 3 * pull, -62], h2: [18 + 3 * pull, -48], breath: br(now) }); person('andrew', 72, BOAT.floor, { k: 0.95, face: -1, breath: br(now, 2) }); limb([[-60 - 4 * pull, -76], [-84 - 10 * pull, 26]], '#b98a5a', 4); } }); limb([[242, 252], [252, 236], [260, 222]], '#8a6a48', 2.2);
        jesus(188, 254, now, { lean: m ? -0.2 : 0, bright: m ? 1.25 : 1 }); person('james', 224, 256, { face: -1, breath: br(now) });
        if (!m) [['man', 118], ['woman2', 84], ['blind', 48], ['elder', 14]].forEach(([w, x], n) => person(w, x, 254 + (n % 2) * 5, { lean: 0.14, h1: [34, -70 + 4 * swing(now, 2.4, n)], breath: br(now, n) }));
        else { X.bowing('unclean', 108, 258, 1); X.bowing('graveman', 32, 264, 0.86 + 0.06 * swing(now, 5)); person('hired2', -18, 252, { ...cross, seat: 20, lean: 0.4, h1: [30, -64 + 5 * swing(now, 4)], h2: [24, -70] }); person('woman2', -62, 252, { face: 1, lean: -0.1 }); person('elder', -96, 254, { face: 1, lean: -0.12, h1: [14, -80] }); }
      });
    },
    /** 山上的十二个人：m1 爬上来 2 坐着 3 彼得想名字 4 犹大倒沙子 */
    hill({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, y = HILL.y; X.hillside(v, now, { crowd: 0, time: 'day' });
      lens(v, 0.6, () => { for (let n = 0; n < 5; n++) A.block(-90 + n * 24, 202, 21, 11 + RN[n] * 6, { c: '#978b84', seed: n }); });
      lens(v, 1, () => {
        const L = [['simonz', -20], ['thaddaeus', 12], ['thomas', 44], ['levi', 76], ['bartholomew', 104], ['philipg', 130], ['john', 158], ['james', 188], ['andrew', 0], ['jamesalph', 0]], jx = 300, oy = (n) => (n % 2) * 8;
        jesus(jx, y(jx) + 4, now, { bright: m === 2 ? 1.1 : 1, to: B.at.startsWith('他给西门') ? [252, y(236) - 62] : null, grip: ramp(s, 1, 3) });
        if (m === 0) return;
        const up = ramp(s, 0, 6); if (m === 1 && s < 6) { L.slice(0, 8).forEach(([w, x], n) => { const xx = lerp(x - 260, x, up); person(w, xx, y(xx) + 8 + oy(n), { step: now * 6 + n, lean: 0.2 }); }); const xp = lerp(-20, 234, up); person('peter', xp, y(xp) + 6, { step: now * 6.4, lean: 0.22 }); return; }
        [['andrew', 352, -1], ['jamesalph', 394, -1]].forEach(([w, x, f]) => sit(w, x, y(x) - 2, now, { face: f }));
        L.slice(0, 8).forEach(([w, x], n) => sit(w, x, y(x) + 10 + oy(n), now, { nod: 0.05 * (n % 3), face: n % 5 === 3 ? -1 : 1, h1: n % 4 === 2 ? [22, -40 + 3 * swing(now, 2, n)] : undefined }));
        sit('peter', 236, y(236) + 14, now, m === 3 ? { nod: 0.28, h1: [17, -52], h2: [14, -26] } : { ...RIM });
        { const jy = y(350) + 22, tip = m === 4; sit('judas', 350, jy, now, { face: -1, nod: tip ? 0.3 : 0, h1: tip ? [31, -42 + 1.5 * swing(now, 7)] : [18, -26] }); const sx = 350 - 32, sy = jy - 42; if (tip) { put(sx, sy + 1.5 * swing(now, 7), 1, () => { poly([[-14, -3], [10, -7], [13, -3], [10, 1], [-12, 3]], '#8a5a34'); limb([[-6, -4], [-2, -11], [4, -6]], '#6b4428', 2); }, -0.7); for (let n = 0; n < 9; n++) { const u = ((now * 1.4 + n / 9) % 1 + 1) % 1; oval(sx - 11 + (RN[n] - 0.5) * 4 - u * 2, sy + 8 + u * 32, 1.2, 1.7, '#d9b478'); } oval(sx - 12, jy - 1, 9, 2.4, '#d9b478'); } }
      });
    },
    /** 屋里挤得连饭都没法吃 */
    crowd({ now, p }) {
      const v = S.cam(p, now); X.house(v, now, { crowd: 1, lit: 0.4 });
      lens(v, 1, () => { [['elder', 78], ['woman2', 112], ['hired2', 146], ['mourner', 180], ['man', 330], ['shepherd', 364], ['bleeder', 398], ['brother', 430]].forEach(([w, x], n) => person(w, x, 240 + (n % 2) * 3, { face: x < 240 ? 1 : -1, breath: br(now, n), h1: n % 3 === 0 ? [32, -70 + 4 * swing(now, 2, n)] : undefined })); jesus(252, 250, now, { h: 88 }); A.table(238, 276, 150); X.basket(238, 254, 0.8, { loaf: 5 }); sit('peter', 158, 266, now, { h1: [34, -30], face: 1 }); sit('john', 322, 266, now, { face: -1 }); sit('deaf', 112, 270, now); mother(372, 270, now, { face: -1 }); sit('levi', 68, 268, now); });
    },
    /** 家里人听说了，动身 */
    home({ now, p, s }) {
      const v = S.cam(p, now), u = ramp(s, 3, 7.6); X.bethany(v, now, { open: 1, fire: 0.4 });
      lens(v, 1, () => { box(276, 214, 70, 6, '#8a6442', 1); for (const x of [282, 334]) box(x, 220, 5, 20, '#6b4a32'); for (let n = 0; n < 4; n++) limb([[284 + n * 14, 212], [300 + n * 14, 209]], '#d9b88a', 3); go('hired2', -90, 30, ramp(s, 0, 1.4), 246, now, s > 1.4 && s < 3 ? { h1: [30, -78 + 5 * swing(now, 5)] } : {}); if (s < 3) { person('mary', 150, 246, { face: -1, h1: [13, -78], h2: [9, -52], breath: br(now) }); person('jbrother', 218, 248, { face: -1, breath: br(now, 1) }); person('jbrother2', 256, 250, { face: -1, breath: br(now, 2) }); } else { go('mary', 150, 0, u, 246, now, { lean: 0.08 }); go('jbrother', 218, 52, u, 248, now); go('jbrother2', 256, 92, u, 250, now); } });
    },
    /** 屋里：文士说的话，耶稣回答 */
    words({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.house(v, now, { crowd: 1, lit: 0.5 });
      lens(v, 1, () => {
        jesus(210, 246, now, { bright: p.b, lean: m ? 0.14 : 0 }); const sx = m === 0 ? 330 : 292, w = m === 1 ? ramp(s, 0.4, 2.6) : 1;
        [['scribe', 0], ['pharisee', 1], ['scribe2', 2]].forEach(([wh, n]) => { const x = (m === 1 ? lerp(330, 292, w) : sx) + n * 38; person(wh, x, 244 + (n % 2) * 6, { face: m === 0 && n === 0 ? 1 : -1, step: m === 1 && w > 0.01 && w < 0.99 ? now * 5 + n : null, breath: br(now, n), nod: m === 2 ? 0.16 : 0, h1: m === 0 && n < 2 ? [28, -76 + 5 * swing(now, 3, n)] : [13, -56], h2: [9, -50] }); });
        if (m === 0) { person('man', 420, 252, { face: -1, h1: [14, -82] }); }
        sit('peter', 140, 262, now); sit('andrew', 104, 260, now); sit('levi', 66, 264, now); mother(24, 262, now); sit('withered', -16, 260, now);
      });
    },
    /** 一个国家从中间裂开 */
    realm({ now, p, s }) {
      const v = S.cam(p, now), q = p.crack; S.sky('dusk', v, now, { sun: [200, 120, 20], y: 190 }); const { g } = K;
      lens(v, 0.8, () => { box(-1500, 196, 3400, 900, '#7a5a5a'); });
      lens(v, 1, () => {
        const half = (f, c, d, flag) => put(200 + f * 16 * q, 232, 1, () => { g.save(); g.beginPath(); const zz = [[0, 40], [f * 5, 10], [-f * 5, -20], [f * 6, -50], [-f * 4, -82], [f * 5, -112], [0, -190]]; zz.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineTo(f * 400, -190); g.lineTo(f * 400, 40); g.closePath(); g.clip(); box(-132, -62, 264, 70, '#c9a57c'); for (let n = -6; n < 6; n++) box(n * 22 + 3, -73, 14, 12, '#c9a57c'); box(-44, -122, 88, 130, '#d8b88e'); for (let n = 0; n < 4; n++) box(-44 + n * 24, -133, 15, 12, '#d8b88e'); for (const u of [-132, 104]) { box(u, -96, 28, 104, '#b98f68'); box(u - 3, -103, 34, 8, '#d8b88e', 1); } box(-14, -48, 28, 56, '#4a342e', 12); for (const u of [-28, 18]) box(u, -98, 10, 18, '#4a342e', 4); for (let n = 0; n < 16; n++) box(-126 + RN[n] * 240, -52 + RN[n + 20] * 44, 13, 3, 'rgba(90,56,44,.28)', 1); g.restore(); S.banner(f * 88, -96, 40, flag, now); }, f * 0.09 * q);
        box(-1600, 236, 3600, 900, '#6b4a4c'); half(-1, 0, 0, '#a83f3a'); half(1, 0, 0, '#3f6f9f'); box(-1600, 240, 3600, 900, '#6b4a4c'); if (q > 0.02) poly([[200 - 14 * q, 238], [200 + 14 * q, 238], [200 + 30 * q, 340], [200 - 30 * q, 340]], '#2a1a24');
        const push = Math.max(0, swing(now, 2.2)) * 5 * q; for (let r = 0; r < 3; r++) for (let n = 0; n < 7; n++) { S.soldier(60 + n * 16 - r * 5 + push, 256 + r * 13, 1.35, '#a83f3a', '#a0653f'); S.soldier(340 - n * 16 + r * 5 - push, 256 + r * 13, 1.35, '#3f6f9f', '#a0653f'); } for (let n = 0; n < 8; n++) { const u = ((s * 0.5 + n / 8) % 1 + 1) % 1; oval(200 + (RN[n] - 0.5) * 40, 120 + u * 116, 3.4 * q, 3 * q, '#c9a57c'); }
      });
    },
    /** 一个家：两兄弟各拉各的 */
    split({ now, p, s }) {
      const v = S.cam(p, now), q = p.crack; S.sky('dusk', v, now, { sun: [330, 146, 18], y: 196 });
      lens(v, 1, () => {
        S.flat(230, '#a5805c'); const pull = Math.max(0, swing(now, 2.4)) * 2; for (const f of [-1, 1]) put(200 + f * (9 * q + pull * q), 236, 1, () => { poly([[0, 0], [f * 3, -34], [-f * 4, -66], [f * 4, -100], [0, -118], [f * 78, -118], [f * 78, 0]], f < 0 ? '#d8bd92' : '#c5a67a'); poly([[f * 4, -118], [f * 86, -118], [f * 86, -130], [0, -130]], '#a58a62'); box(f > 0 ? 34 : -56, -74, 22, 24, '#4a352c', 2); for (let n = 0; n < 8; n++) box((f > 0 ? 8 : -74) + RN[n + 6] * 52, -110 + RN[n + 26] * 96, 12, 2.4, 'rgba(90,60,44,.24)', 1); }, f * 0.1 * q);
        for (let n = 0; n < 7; n++) oval(200 + (RN[n] - 0.5) * 60, 240 + RN[n + 3] * 8, 7 * q, 4 * q, '#b39870');
        for (const [w, f] of [['jamesalph', -1], ['simonz', 1]]) { const x = 200 + f * (142 + pull * 2); limb([[200 + f * (72 + 9 * q), 160], [x - f * 30, 190]], '#7a5a38', 3); person(w, x, 246, { face: -f, lean: -0.34 - 0.03 * pull, h1: [32, -56], h2: [26, -52] }); }
        person('mourner', 200, 262, { ...cross, k: 0.95, nod: 0.45, h1: [12, -52], h2: [10, -50], breath: br(now) }); person('child', 236, 262, { k: 0.62, face: -1, nod: 0.2 });
      });
    },
    /** 壮汉守着的家：先捆起来，才搬得动 */
    strong({ now, p, s }) {
      const v = S.cam(p, now); X.house(v, now, { time: 'night', lit: 0.8 }); const tied = ramp(s, 3.2, 4.8), out = ramp(s, 5.6, 9.6);
      lens(v, 1, () => {
        for (const [x, k] of [[330, 1], [352, 1.2], [378, 0.9]]) jar(x, 242, k); box(286, 212, 44, 30, '#8a6442', 3); limb([[286, 222], [330, 222]], '#e0b060', 3); box(302, 218, 10, 10, '#e0b060', 1);
        const bx = 226; if (tied < 0.5) { person('barabbas', bx, 250, { k: 1.24, face: -1, breath: br(now) * 2, h1: [15, -52], h2: [-13, -52] }); } else { person('barabbas', bx, 254, { k: 1.24, face: -1, ...cross, nod: 0.36, h1: [-4, -26], h2: [-8, -26] }); for (let n = 0; n < 4; n++) limb([[bx - 13, 200 + n * 8], [bx + 17, 203 + n * 8]], '#e6cf9a', 3.4); }
        if (s < 5.6) { const u = ramp(s, 1.6, 3.2); go('farmer', 30, 172, u, 252, now, u > 0.98 ? { h1: [36, -54 + 5 * swing(now, 6)], h2: [30, -48 - 5 * swing(now, 6)] } : { h1: [18, -54] }); if (tied < 0.5) for (let n = 0; n < 3; n++) { const hx = lerp(30, 172, u) + 18; g5(hx, 200 + n * 3, 10); } }
        else { const x = lerp(250, 112, out); go('farmer', 250, 112, out, 262, now, { h1: [20, -52], h2: [16, -48] }); put(x - 20, 218, 0.8, () => { box(-22, -30, 44, 30, '#8a6442', 3); limb([[-22, -20], [22, -20]], '#e0b060', 3); }); }
      });
    },
    /** 门外：母亲和兄弟 */
    outside({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.town(v, now, { open: 1, lit: 0.6, crowd: 6 });
      lens(v, 1, () => { backs(now); const u = m ? 1 : p.u, tip = m ? 3 + 2 * swing(now, 1.4) : 0; go('mary', -30, 170, u, 254 - tip, now, m ? { nod: -0.16, h1: [18, -58] } : {}); go('jbrother', -76, 118, u, 254, now); go('jbrother2', -112, 82, u, 258, now); });
    },
    outside2({ now, p }) { const v = S.cam(p, now); X.town(v, now, { time: 'dusk', open: 1, lit: 1, crowd: 4 }); lens(v, 1, () => { glow(TOWN.door, 180, 110, 0.4); backs(now); person('mary', 162, 254, { breath: br(now), h1: [13, -56], h2: [9, -50], rim: 0.35, rimC: LIGHT.rim }); person('jbrother', 110, 256, { breath: br(now, 1), nod: 0.2 }); person('jbrother2', 74, 260, { face: -1, breath: br(now, 2) }); }); },
    /** 围坐的一圈：m0 传话 1 看着他 2 彼得看门口 3 女人和收税的 */
    ring({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.house(v, now, { crowd: 1, lit: 0.6 });
      lens(v, 1, () => {
        const line = [['elder', 66], ['bleeder', 98], ['shepherd', 130]], k = Math.floor(s / 1.7);
        line.forEach(([w, x], n) => person(w, x, 242 + (n % 2) * 3, m === 0 ? { face: k === n ? 1 : k < n ? -1 : 1, lean: k === n ? 0.24 : 0, h1: k === n ? [17, -84] : undefined, breath: br(now, n) } : { breath: br(now, n) })); person('man', 386, 242, { face: -1, breath: br(now) }); person('woman2', 418, 244, { face: -1 });
        jesus(240, 250, now, { h: 88, bright: p.b }); const f = (x) => (x < 240 ? 1 : -1);
        for (const [w, x, y] of [['andrew', 184, 252], ['john', 298, 252], ['withered', 96, 268], ['levi', 372, 262]]) sit(w, x, y, now, { face: f(x), nod: w === 'levi' && m === 3 ? 0.28 : 0, h1: w === 'levi' && m === 3 ? [12, -50] : undefined, ...(x > 170 ? RIM : {}) });
        sit('peter', 142, 270, now, { face: m === 2 && s > 0.7 ? -1 : 1, ...RIM }); mother(328, 272, now, { face: -1, nod: m === 3 ? 0.42 : 0.05, ...RIM }); sit('girl', 270, 276, now, { k: 0.72, face: -1 }); sit('hired2', 206, 280, now, { nod: -0.1 });
      });
    },
    /** 傍晚的湖边：小船还在 */
    wait({ now, p }) {
      const v = S.cam(p, now); X.lake(v, now, { time: 'dusk', boat: 0, nets: 1, far: 1, lit: 0.8 });
      lens(v, 1, () => { X.boat(250, 224 + swing(now, 1) * 1.2, 0.9, { now, time: 'dusk', rot: 0.012 * swing(now, 0.9) }); limb([[140, 256], [128, 240], [122, 214]], '#5f4438', 2.4); box(136, 240, 7, 20, '#5a4038', 2); for (let n = 0; n < 9; n++) oval(-30 + n * 20, 266 + (n % 2) * 7, 5, 2, 'rgba(70,40,50,.35)', 0.2); });
    },
  };
  /** 挤在门口的人，都背着脸往里看 */
  function backs(now) { [['elder', 236, 238], ['man', 256, 240], ['woman2', 216, 240], ['brother2', 278, 244], ['shepherd', 240, 246], ['deaf', 262, 248]].forEach(([w, x, y], n) => person(w, x, y, { face: 1, breath: br(now, n), nod: -0.05 })); }
  /** 一圈绳子 */
  function g5(x, y, r) { const { g } = K; g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0.2, 0, 6.283); g.strokeStyle = '#e6cf9a'; g.lineWidth = 2.6; g.stroke(); }
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
