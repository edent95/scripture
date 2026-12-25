// 《创世记》第 42 章，「讲成故事」的写法：哥哥们跪在约瑟面前，没有认出他；他听得懂他们说的每一句话，转身去哭；回家的是九个人，袋子里多了银子。
// 主线在大厅里来回：椅子上的约瑟、中间的翻译、地上的十个背。镜头：p 里的 cx、cy、z。大厅、牢房、麻袋、银包在 egypt-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...EGYPT_FOLK,
  ...BROTHERS,
};
/** 十个哥哥，次序固定：前排五个（流便、西缅、犹大在最前），后排五个 */
const SONS = ['reuben', 'simeon', 'judah', 'levi', 'dan', 'naph', 'gad', 'asher', 'issa', 'zeb'];

const START = {
  camp: { cx: 200, cy: 150, z: 0.8, ben: 0, pt: 0, down: 0, ret: 0, dusk: 0 },
  sold: { cx: 200, cy: 150, z: 0.9 },
  trail: { cx: 200, cy: 150, z: 0.9, back: 0 },
  hall: { cx: 200, cy: 144, z: 0.8, bx: -560, b: 1, hu: 0, plead: 0, talk: 0, js: 0, jx: 318, weep: 0, sim: 0, night: 0, jp: 0, it: 0 },
  sheaves: { cx: 200, cy: 150, z: 1, bow: 0 },
  cell: { cx: 200, cy: 150, z: 0.9, shut: 0, alone: 0, days: 0 },
  pit: { cx: 200, cy: 120, z: 0.8 },
  store: { cx: 200, cy: 170, z: 1.2, put: 0 },
  lodge: { cx: 200, cy: 150, z: 0.8, found: 0, crowd: 0 },
  inn: { cx: 200, cy: 150, z: 0.9, sil: 0, hug: 0, vow: 0, down: 0, late: 0 },
};
export const BEATS = chain(START, [
  ['迦南也闹了饥荒', 'camp', 7, { cx: 200, cy: 140, z: 0.72 }],
  ['他的父亲雅各老了', 'camp', 6, { cx: 200, cy: 170, z: 1.25 }],
  ['你们为什么你看我、我看你呢', 'camp', 5, { cx: 118, cy: 186, z: 2.2 }],
  ['我听说埃及有粮食卖', 'camp', 6, { cx: 150, cy: 160, z: 1.6, pt: 1 }],
  ['埃及。十个人听见', 'camp', 6, { cx: 300, cy: 188, z: 1.9, pt: 0, down: 1 }],
  ['二十多年前，他们把弟弟约瑟', 'sold', 8, { cx: 216, cy: 156, z: 1 }],
  ['最小的便雅悯也站了起来', 'camp', 7, { cx: 134, cy: 178, z: 2, ben: 1 }],
  ['十个人牵着驴上了路', 'trail', 7, { cx: 200, cy: 158, z: 1.05 }],
  ['在埃及，卖粮的就是约瑟', 'hall', 6, { cx: 330, cy: 160, z: 1.7 }],
  ['又有一队人走进大厅', 'hall', 8, { cx: 170, cy: 146, z: 0.85, bx: 0, enter: 1 }],
  ['约瑟坐在椅子上，不动了', 'hall', 6, { cx: 322, cy: 162, z: 2.6, enter: 0, hu: 1 }],
  ['流便。西缅。犹大', 'hall', 8, { cx: 172, cy: 206, z: 2.1 }],
  ['他们却没有认出他', 'hall', 7, { cx: 226, cy: 160, z: 1.2 }],
  ['你们从哪里来', 'hall', 5, { cx: 300, cy: 152, z: 1.7, js: 1, jp: 1 }],
  ['翻译还没有开口', 'hall', 7, { cx: 286, cy: 146, z: 2.3, jp: 0, it: 1 }],
  ['十个背，弯在他脚前', 'hall', 6, { bx: 0, cx: 120, cy: 176, z: 1.25, hu: 0 }],
  ['哥哥们的麦捆围过来', 'sheaves', 8, { bow: 1, cx: 200, cy: 152, z: 1.05 }],
  ['你们是来察看这地没有防备的地方的', 'hall', 6, { bx: 0, cx: 288, cy: 154, z: 1.8, js: 1, jp: 1 }],
  ['不是的，我主', 'hall', 6, { cx: 130, cy: 190, z: 1.6, hu: 1, plead: 1, jp: 0 }],
  ['这三个字约瑟听了两遍', 'hall', 6, { cx: 290, cy: 142, z: 2.4, it: 1 }],
  ['不对！', 'hall', 4, { cx: 250, cy: 160, z: 1.35, jp: 1, it: 0 }],
  ['他们越急，话就越多', 'hall', 7, { cx: 90, cy: 186, z: 1.5, jp: 0, talk: 1 }],
  ['还有一个不在了', 'hall', 5, { cx: 196, cy: 204, z: 2.7, talk: 0, plead: 0 }],
  ['不在了的那一个，就坐在', 'hall', 7, { cx: 200, cy: 140, z: 0.8, js: 0 }],
  ['约瑟又说了一遍', 'hall', 6, { cx: 304, cy: 158, z: 1.9, js: 1, jp: 1 }],
  ['除非你们最小的弟弟到这里来', 'camp', 6, { away: 1, ben: 1, cx: 140, cy: 160, z: 1.35 }],
  ['牢门在十个人背后关上了', 'cell', 6, { shut: 1, cx: 262, cy: 144, z: 0.92 }],
  ['一天。两天。三天', 'cell', 8, { days: 1, cx: 172, cy: 132, z: 1 }],
  ['埃及的牢房里是什么样子', 'hall', 7, { night: 1, cx: 330, cy: 156, z: 1.5 }],
  ['第三天，他把他们叫了出来', 'hall', 7, { night: 0, bx: 0, b: 0, js: 1, jp: 1, cx: 200, cy: 146, z: 0.95 }],
  ['说起了家乡话', 'hall', 6, { js: 0, cx: 130, cy: 168, z: 1.5, jp: 0, talk: 1 }],
  ['他向我们哀求的时候', 'pit', 7, { cx: 200, cy: 138, z: 0.95 }],
  ['他们说的是一口坑', 'pit', 7, { cx: 200, cy: 212, z: 2 }],
  ['流便说，「你们却不听', 'hall', 6, { bx: 0, b: 0, js: 0, talk: 1, cx: 214, cy: 164, z: 1.8 }],
  ['约瑟站起来，转过身', 'hall', 6, { cx: 400, cy: 150, z: 1.2, js: 1, jx: 452, weep: 0.2, talk: 0 }],
  ['在他们看不见的地方，他哭了', 'hall', 8, { cx: 474, cy: 166, z: 2.3, jx: 470, weep: 1 }],
  ['他叫人把西缅从他们中间拉出来', 'hall', 8, { cx: 236, cy: 152, z: 1.35, jx: 320, weep: 0, sim: 1, jp: 0.6 }],
  ['约瑟下了一道命令', 'store', 8, { put: 1, cx: 196, cy: 176, z: 1.7 }],
  ['九个人牵着驴往回走', 'trail', 7, { back: 1, cx: 200, cy: 150, z: 0.95 }],
  ['到了过夜的地方', 'lodge', 6, { cx: 190, cy: 150, z: 1.05 }],
  ['他摸到的不是麦子', 'lodge', 5, { cx: 232, cy: 196, z: 2.8, found: 1 }],
  ['他们发着抖说', 'lodge', 7, { cx: 214, cy: 164, z: 1.35, found: 1, crowd: 1 }],
  ['数了数人。九个', 'camp', 7, { ret: 1, cx: 230, cy: 156, z: 0.95 }],
  ['他把我们当作奸细，把西缅留下了', 'camp', 6, { cx: 190, cy: 162, z: 1.6 }],
  ['讲到这一句，声音小了下去', 'camp', 6, { cx: 320, cy: 164, z: 1.9, down: 1 }],
  ['他们还是没有告诉父亲', 'camp', 6, { cx: 190, cy: 132, z: 0.75, dusk: 1 }],
  ['跟着滚出来一包银子', 'inn', 7, { sil: 0.112, cx: 236, cy: 196, z: 2 }],
  ['又一包。再一包', 'inn', 7, { sil: 1, cx: 230, cy: 178, z: 1.15 }],
  ['你们还要把便雅悯带走', 'inn', 6, { cx: 104, cy: 184, z: 1.9 }],
  ['把他交在我手里', 'inn', 7, { vow: 1, cx: 160, cy: 176, z: 1.7 }],
  ['雅各把便雅悯拉到身边', 'inn', 7, { hug: 1, vow: 0.4, cx: 108, cy: 186, z: 2.3 }],
  ['他哥哥死了。站在那里的九个人', 'inn', 7, { down: 1, cx: 320, cy: 156, z: 1.5 }],
  ['这白发老人悲悲惨惨', 'inn', 6, { cx: 110, cy: 180, z: 2.8 }],
  ['埃及的牢里，西缅在等', 'cell', 7, { alone: 1, shut: 1, cx: 184, cy: 136, z: 1.2 }],
  ['一天比一天少', 'inn', 8, { late: 1, hug: 1, sil: 1, cx: 184, cy: 190, z: 1.5 }],
]);

/** 换了布景再回来时，这几样直接摆成这一刻的样子，不从头走一遍 */
const SNAP = { camp: ['ret', 'dusk'], hall: ['bx', 'b', 'hu', 'js', 'night'], trail: ['back'], cell: ['alone'], inn: ['late', 'sil', 'hug'] };
const settle = (p, B) => { const n = BEATS.indexOf(B); if (BEATS[n - 1]?.set === B.set) return p; const q = { ...p }; for (const k of SNAP[B.set] ?? []) if (!(B.set === 'inn' && !B.p.late)) q[k] = B.p[k]; return q; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, stars, flat, sky, tent, rock, donkey, camel, dust, ridge, staff } = S;
  const m1 = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const step = (a, b, now, f = 7) => (Math.abs(a - b) > 2.5 ? now * f : null);
  /** 跪着的人：hu 0 伏在地上 → 1 直起上身；plead 两手往前伸着求 */
  const kneel = (who, x, y, hu, plead, now, i, face = 1) => { const w = Math.sin(now * 2.2 + i * 1.6) * 3; person(who, x, y, { face, sit: 1, seat: 15, legs: 'cross', lean: lerp(1.42, 0.14, hu), nod: lerp(0.42, -0.16, hu), h1: [lerp(47, lerp(20, 32, plead), hu), lerp(-3, lerp(-28, -56 + w, plead), hu)], h2: [lerp(43, lerp(15, 27, plead), hu), lerp(-3, lerp(-24, -50 - w, plead), hu)], breath: br(now, i) }); };
  const tree = (x, y, k) => put(x, y, k, () => { limb([[0, 0], [-3, -34], [-18, -62]], '#6a4a3a', 6); limb([[-3, -34], [14, -58], [12, -76]], '#6a4a3a', 4); limb([[14, -58], [28, -66]], '#6a4a3a', 3); limb([[-12, -52], [-30, -58]], '#6a4a3a', 3); });
  return {
    /** 雅各的帐篷前。ret 1：九个人回来了，站着；away 1：儿子们都不在，只有父亲和便雅悯 */
    camp({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now); wash(['#b9855a', '#dba970', '#f0d6a2'], -140, 210); lens(v, 0.14, () => { glow(316, 46, 170, 0.6, '255,240,200'); oval(316, 46, 18, 18, '#fff4d4'); }); lens(v, 0.28, () => ridge(190, 30, '#c0906a', 0.011, 1)); lens(v, 0.45, () => ridge(204, 16, '#a97a58', 0.017, 4)); if (p.dusk > 0.02) fade(p.dusk * 0.75, () => wash(['#2f2352', '#7d4672', '#df7f58'], -140, 260));
      lens(v, 1, () => {
        flat(218, '#c59a6c'); E.cracks(220, 0.75); tree(480, 232, 1.3); tree(-150, 236, 1); tent(16, 232, 1.35, 0.1);
        for (let n = 0; n < 3; n++) S.jar(-112 + n * 22, 240 + (n % 2) * 6, 0.62, n === 1 ? '#a8643c' : '#b8764a');
        const ret = p.ret > 0.5, away = B.p.away, ben = ret || away ? 1 : p.ben, down = p.down;
        if (ret) { for (let i = 0; i < 3; i++) donkey(452 + i * 62, 240, 0.9, now, { face: -1, load: 1 }); }
        // 便雅悯和雅各
        const jx = ret || away ? 118 : 96;
        if (!ret && !away) { rock(92, 246, 0.95); person('benjamin', lerp(62, 134, ben), 246, { k: 0.92, face: 1, sit: 1 - ben, seat: 13, legs: ben < 0.5 ? 'cross' : 'front', step: step(ben * 72, B.p.ben * 72, now), breath: br(now, 3) }); }
        else person('benjamin', jx - 34, 244, { k: 0.92, face: 1, h1: [22, -58], breath: br(now, 3) });
        const stand = ret || away; person('jacobold', jx, 248, { face: 1, sit: stand ? 0 : 1, seat: 22, lean: 0.12, nod: 0.06 + (away ? 0.1 : 0) + down * 0.12 * (ret ? 1 : 0), h1: ret ? [28, -62 + Math.sin(now * 1.6) * 3 * (1 - down)] : !stand && ben > 0.3 ? [34, -56] : p.pt > 0.02 ? [lerp(20, 34, p.pt), lerp(-38, -66, p.pt)] : null, breath: br(now) }); if (stand) staff(jx - 12, 250, 66, 1);
        if (away) return;
        SONS.forEach((w, i) => {
          if (ret) { if (w === 'simeon') return; const n = i > 1 ? i - 1 : i, x = 196 + n * 29, y = 240 + (n % 2) * 14; person(w, x, y, { face: -1, lean: 0.06 + 0.1 * down, nod: 0.05 + 0.42 * down, h1: n < 3 && down < 0.5 ? [26, -58 + Math.sin(now * 2 + n * 2) * 4] : null, breath: br(now, i) }); return; }
          const back = i % 2, x = 186 + i * 29, y = back ? 238 : 262, turn = Math.sin(now * 0.5 + i * 2.1) > 0 ? 1 : -1; person(w, x, y, { face: down > 0.4 ? -1 : i === 0 ? 1 : i === 9 ? -1 : turn, sit: 1, seat: 13, legs: 'cross', lean: 0.16 + 0.12 * down, nod: 0.06 + 0.4 * down, breath: br(now, i) });
        });
      });
    },
    /** 那一天：骆驼队把约瑟带走 */
    sold({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [320, 124, 17], hills: ['#7a5a7a', '#5d4562'], y: 206 });
      lens(v, 1, () => { flat(222, '#8a6450'); oval(20, 252, 48, 10, '#6b4a3c'); oval(20, 252, 40, 7, '#1d1420'); for (let n = 0; n < 9; n++) { const a = n * 0.698; oval(20 + Math.cos(a) * 46, 252 + Math.sin(a) * 9, 7, 4, n % 2 ? '#a08068' : '#8c6e5a'); }
        ['judah', 'simeon', 'levi', 'gad'].forEach((w, i) => person(w, 34 + i * 27, 238 + (i % 2) * 24, { face: 1, nod: i === 1 ? 0.4 : 0.05, h1: i === 1 ? [18, -52] : i === 0 ? [20, -50] : null, breath: br(now, i) })); E.silver(60, 186, 0.7);
        const o = Math.sin(now * 0.2) * 3; camel(420 + o, 244, 0.95, now, { go: 1, load: 1 }); camel(530 + o, 244, 0.95, now + 1, { go: 1, load: 1 }); person('man2', 372 + o, 248, { face: 1, step: now * 5, h1: [20, -58] }); limb([[262 + o + 20, 200], [352 + o, 198]], '#d8b777', 2); person('josephp', 262 + o, 252, { k: 0.92, face: 1, step: now * 5 + 1, lean: 0.12, nod: 0.24, h1: [22, -54], h2: [20, -52] }); dust(256, now, 0.12); });
    },
    trail({ now, p: p0, B }) {
      const p = settle(p0, B), back = p.back > 0.5, f = back ? -1 : 1, v = cam(p, now), o = now * 30 * f; if (back) sky('dusk', v, now, { sun: [60, 126, 16], hills: null }); else { wash(['#b9855a', '#dba970', '#f0d6a2'], -140, 210); lens(v, 0.14, () => { glow(300, 40, 170, 0.6, '255,240,200'); oval(300, 40, 18, 18, '#fff4d4'); }); }
      lens(v, 0.28, () => ridge(192, 28, back ? '#7a5a7a' : '#c0906a', 0.011, 1 + now * 0.02 * f)); lens(v, 0.45, () => ridge(206, 12, back ? '#5d4562' : '#a97a58', 0.017, 4));
      lens(v, 1, () => {
        flat(216, back ? '#94694f' : '#c59a6c'); E.cracks(222, 0.5); const at = (x, W = 1300) => ((((x - o + 400) % W) + W) % W) - 400; for (let n = 0; n < 5; n++) { rock(at(n * 260 + 40), 226, 0.6 + (n % 3) * 0.2, back ? '#7a5a52' : '#a98868', back ? '#62463f' : '#8b6c50'); if (n % 2) tree(at(n * 260 + 150), 228, 0.8); }
        if (!back) { // 别的买粮的人走在后面一排
          for (let n = 0; n < 5; n++) { const x = m1(n / 5 + now * 0.01) * 900 - 260; if (n % 2) camel(x, 232, 0.62, now + n, { go: 1, load: 1 }); else person(['man', 'elder', 'man2'][n / 2], x, 232, { k: 0.74, step: now * 5 + n, lean: 0.08 }); } }
        const who = back ? SONS.filter((w) => w !== 'simeon') : SONS; who.forEach((w, i) => { const x = back ? 24 + i * 46 : 376 - i * 41, y = 252 + (i % 2) * 14; person(w, x, y, { face: f, step: now * 4.6 + i * 1.3, lean: 0.1, nod: back ? 0.24 : 0.08, h1: [14, -50] }); });
        for (const i of back ? [0, 1, 2] : [0, 1, 2, 3]) { const x = back ? 60 + i * 150 : 332 - i * 118; donkey(x, 286, 0.98, now + i, { face: f, load: back ? 1 : 0, go: 1 }); if (back) { put(x, 0, 1, () => { E.sack(-12, 258, 0.72); E.sack(10, 258, 0.72, { c: '#a88252' }); }); } }
        dust(290, now, 0.1);
      });
    },
    hall({ s, now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), F = HALL.floor, enter = B.p.enter; E.hall(v, now, { night: p.night, curtain: p.jx > 440 ? 0.85 : 0 });
      lens(v, 1, () => {
        person('guard', -118, F - 2, { face: 1, breath: br(now, 2) }); limb([[-104, F - 2], [-104, 104]], '#8a5a34', 3); poly([[-109, 106], [-104, 90], [-99, 106]], '#d8b777');
        // 约瑟：坐着，或站起来走开
        const js = p.js, wx = lerp(HALL.seat, p.jx, js), far = p.jx > 340, wy = far ? lerp(HALL.dais, F, ramp(wx, 400, 440)) : HALL.dais, moving = far || Math.abs(p.jx - B.p.jx) > 3 ? step(p.jx, B.p.jx, now) : null, w = p.weep, away = B.p.jx > 400;
        const lord = () => E.lord(wx, wy, { face: away ? 1 : -1, sit: 1 - js, seat: HALL.sitH, step: moving, lean: 0.03 + 0.2 * w, nod: 0.04 + 0.46 * w - p.jp * 0.06, h1: w > 0.4 ? [lerp(10, 17, w), lerp(-50, -76 + Math.sin(now * 3.2) * 0.8, w)] : p.jp > 0.03 ? [lerp(12, 38, p.jp), lerp(-44, -76, p.jp)] : null, h2: w > 0.4 ? [13, -72] : null, breath: w > 0.4 ? Math.sin(now * 4.4) * 1.1 : br(now) });
        if (p.night < 0.5) {
          person('scribe', 384, F + 26, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.3, h1: [22, -26 + Math.sin(now * 4)], h2: [17, -22] }); poly([[352, 250], [370, 246], [372, 250], [354, 254]], '#f1e4c0');
        }
        lord();
        if (p.night < 0.5 || p.bx > -200) person('interp', 242, F + 4, { face: p.it > 0.5 ? 1 : -1, lean: 0.06, h1: p.it > 0.05 ? [27, -60 + Math.sin(now * 3) * 3] : [16, -48], breath: br(now, 4) });
        // 十个哥哥
        if (p.bx > -540 && p.night < 0.5) {
          const b = enter ? ramp(s, 3.1, 4.7) : p.b, order = [5, 6, 7, 8, 9, 0, 1, 2, 3, 4];
          for (const i of order) {
            const who = SONS[i], front = i < 5, x = (front ? 200 - i * 53 - (i ? 0 : 53) * p.sim : 176 - (i - 5) * 53 - 44 * p.sim) + p.bx, y = front ? F + 32 : F + 8; if (who === 'simeon' && p.sim > 0.02) continue;
            const mv = Math.abs(p.bx - B.p.bx) > 3;
            if (b > 0.6) kneel(who, x, y, p.hu, p.plead * (i % 3 === 2 ? 0.4 : 1), now, i); else if (b > 0.04) E.bowing(who, x, y, b, { face: 1 });
            else { const t = p.talk; person(who, x, y, { face: t > 0.4 && i % 2 === 0 && i ? -1 : 1, nod: 0.08 + 0.12, lean: 0.05, h1: t > 0.05 && (i === 0 || i % 3 === 0) ? [lerp(8, 25, t), lerp(-42, -60 + Math.sin(now * 2.6 + i) * 5, t)] : null, step: mv ? now * 6 + i : null, breath: br(now, i) }); }
          }
          if (p.sim > 0.02) { const x = lerp(147, 212, p.sim), y = F + 34, mv = Math.abs(p.sim - B.p.sim) > 0.03; person('guard', x - 34, y - 6, { face: 1, h1: [26, -58], h2: [22, -50], step: mv ? now * 6 : null }); person('simeon', x, y, { face: 1, lean: 0.14, nod: 0.3, h1: [17, -46], h2: [15, -44], step: mv ? now * 6 + 1 : null, breath: br(now, 6) }); const rx = x + 16, ry = y - 46; for (const u of [-3, 1, 5]) limb([[rx + u - 3, ry - 5], [rx + u, ry + 5]], '#e0c48a', 2.6); limb([[rx, ry + 4], [rx + 6, ry + 22 + Math.sin(now * 2) * 2]], '#e0c48a', 2.4); }
        }
        if (p.night > 0.02) { E.dim(0.42 * p.night); fade(p.night, () => { limb([[268, 236], [268, 196]], '#8a5a3a', 4); box(256, 193, 24, 5, '#8a5a3a', 1); oil(268, 193, 1, now, 1); glow(300, 170, 130, 0.35, '255,190,110'); }); }
      });
    },
    /** 他十七岁的梦：哥哥们的麦捆向他的下拜 */
    sheaves({ s, now, p }) {
      const v = cam(p, now); wash(['#2a1d5a', '#6a4286', '#c0759a', '#f2c08e'], -140, 210); lens(v, 0.12, () => stars(0.7, now)); lens(v, 0.16, () => { glow(200, 70, 170, 0.5); oval(200, 70, 22, 22, '#fdf0d0'); }); lens(v, 0.45, () => ridge(208, 14, '#6a4a7c', 0.013, 2));
      lens(v, 1, () => {
        flat(222, '#a07a58'); for (let n = 0; n < 60; n++) limb([[-500 + n * 24, 236 + (n % 4) * 12], [-498 + n * 24, 228 + (n % 4) * 12]], '#c9a262', 2);
        const sheaf = (x, y, k, rot, c = '#e2b95c', d = '#c0913a') => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; limb([[u * 13, 0], [u * 5, -30], [u * 20, -68 + Math.abs(u) * 8]], n % 2 ? c : d, 5); oval(u * 21, -73 + Math.abs(u) * 9, 3.6, 8.4, '#f3d58a', u * 0.5); } limb([[-8, -30], [8, -30]], '#8a5a34', 5); }, rot);
        const q = ramp(p.bow, 0.25, 1), at = [[-6, 244], [48, 236], [98, 230], [302, 230], [352, 236], [406, 244], [40, 268], [104, 276], [296, 276], [360, 268]];
        glow(200, 180, 110, 0.45 * p.bow); at.slice(0, 6).forEach(([x, y], i) => sheaf(x, y, 0.86, (x < 200 ? 1 : -1) * q * (1.02 + 0.04 * Math.sin(now + i)))); sheaf(200, 250, 1.25, Math.sin(now * 0.8) * 0.02, '#ffd98a', '#e9b44c'); at.slice(6).forEach(([x, y], i) => sheaf(x, y, 0.94, (x < 200 ? 1 : -1) * q * (1.06 + 0.04 * Math.sin(now + i))));
      });
    },
    cell({ s, now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), alone = p.alone > 0.5, n = B.p.days ? 0.5 - 0.5 * Math.cos((Math.min(s, 7.2) / 2.4) * Math.PI * 2) : 0;
      E.cell(v, now, { door: alone ? 0 : 1 - p.shut, sun: B.p.days ? 1 - n : alone ? 0.12 : 1 });
      lens(v, 1, () => {
        if (alone) { person('simeon', 176, 242, { face: 1, sit: 1, seat: 13, legs: 'cross', lean: 0.16, nod: 0.08 + 0.04 * Math.sin(now * 0.6), h1: [22, -20], h2: [19, -18], breath: br(now) }); E.dim(0.12); return; }
// 头一个还站在石阶顶上拍门；日子过起来，他也下来坐着
        const back = B.p.days ? ramp(s, 0, 1.8) : 0, bang = 1 - ramp(back, 0, 0.3);
        SONS.forEach((w, i) => { const top = i === 0 && back < 0.98, x = i === 0 ? lerp(398, 268, back) : i < 5 ? 268 - i * 58 : 236 - (i - 5) * 58, y = i === 0 ? (x > 324 ? E.STEP(x) : lerp(262, 238, cl((x - 268) / 56))) : i < 5 ? 262 : 242; person(w, x, y, { face: top ? (back > 0.02 ? -1 : 1) : i % 3 === 1 ? -1 : 1, sit: top ? 0 : 1, seat: 13, legs: top ? 'front' : 'cross', lean: 0.16, nod: top ? 0.02 : 0.12 + (i % 3) * 0.13, h1: top && bang > 0.5 ? [30, -66 + Math.sin(now * 7) * 4] : null, step: top && back > 0.02 ? now * 6 : null, breath: br(now, i) }); });
        if (B.p.days) E.dim(0.42 * n, '10,10,42');
      });
    },
    /** 从旁边剖开看的一口枯井坑：上面是吃饭的哥哥们，底下是他 */
    pit({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a5a7a', '#5d4562'], y: 118, sun: [330, 58, 14] });
      lens(v, 1, () => {
        box(-1600, 130, 3600, 1200, '#6e4c42'); box(-1600, 130, 3600, 7, '#9a7058'); for (let n = 0; n < 60; n++) oval(-420 + n * 21, 156 + RN[n] * 190, 5 + RN[n + 9] * 9, 3 + RN[n + 19] * 5, n % 2 ? '#5c3e38' : '#80594b');
        poly([[160, 128], [240, 128], [246, 200], [254, 276], [146, 276], [154, 200]], '#241826'); poly([[166, 128], [234, 128], [222, 276], [178, 276]], 'rgba(240,170,120,.13)'); for (let r = 0; r < 9; r++) for (const u of [0, 1]) box(u ? 238 + r * 1.4 : 148 - r * 0.6, 138 + r * 15, 14, 12, r % 2 ? '#8c6e5a' : '#a08068', 4);
        ['simeon', 'levi', 'judah', 'gad', 'dan'].forEach((w, i) => { const x = [40, 82, 122, 290, 334][i]; person(w, x, 134, { k: 0.72, face: i < 3 ? -1 : 1, sit: 1, seat: 13, legs: 'cross', nod: 0.18, h1: [18, -34 + Math.sin(now * 1.7 + i) * 5], breath: br(now, i) }); }); person('reuben', 380, 134, { k: 0.72, face: -1, h1: [24, -58] });
        person('josephp', 194, 272, { k: 0.72, face: 1, nod: -0.42, lean: -0.04, h1: [16, -112 + Math.sin(now * 3) * 3], h2: [-2, -110 - Math.sin(now * 3) * 3], breath: Math.sin(now * 3.4) });
      });
    },
    store({ s, now, p }) {
      const v = cam(p, now); wash(['#4a3a4a', '#7a5a50', '#9a7458'], -120, 230);
      lens(v, 1, () => {
        for (let n = -8; n < 14; n++) box(n * 92 + (n % 2) * 6, -200, 6, 430, 'rgba(60,40,40,.25)'); box(-1600, 228, 3600, 900, '#7d5a44'); box(-1600, 226, 3600, 4, '#5a3f34'); g.beginPath(); g.moveTo(250, 230); g.quadraticCurveTo(330, 120, 420, 96); g.quadraticCurveTo(540, 130, 640, 230); g.closePath(); g.fillStyle = '#d9ae52'; g.fill(); for (let n = 0; n < 40; n++) oval(320 + RN[n] * 230, 226 - RN[n + 40] * 70, 2.2, 1.3, n % 2 ? '#f3d58a' : '#b98936', 0.4);
        for (let i = 0; i < 4; i++) E.sack(-60 + i * 52, 232, 0.95, { c: i % 2 ? '#b8925e' : '#a88252' });
        const t = p.put, x = 206, y = 252; person('steward', 146, 250, { face: 1, lean: 0.2 + 0.14 * t, nod: 0.2, h1: [lerp(34, 53, t), lerp(-76, -56, t)], h2: [34, -40], breath: br(now) });
        const sy = lerp(168, 210, t); if (t < 0.93) { E.sack(x, y, 1.15, { open: 1 }); E.silver(146 + lerp(36, 56, t), sy, 1); } else { E.sack(x, y, 1.15, { open: 1 }); E.silver(x, 214, 1); }
        g.save(); g.beginPath(); g.rect(x - 30, y - 41, 60, 60); g.clip(); E.sack(x, y, 1.15, {}); g.restore();
        person('servant', 300, 250, { face: -1, lean: 0.3, h1: [30, -46], h2: [26, -40] }); E.sack(262, 254, 1.1, { open: 1 }); limb([[70, 60], [70, 100]], '#4a3a30', 3); oil(70, 108, 1.1, now, 1); glow(150, 150, 190, 0.35, '255,190,110');
      });
    },
    lodge({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 40, 13], hills: ['#2c2f5c', '#23264c'], y: 204 });
      lens(v, 1, () => {
        flat(222, '#3f3a58'); tree(470, 236, 1.2); rock(-70, 238, 1.2, '#4c466a', '#3c3758'); donkey(330, 244, 1.1, now, { face: -1 }); donkey(410, 238, 1, now, { face: -1, load: 1 }); blaze(92, 250, 28, 34, now); limb([[74, 252], [110, 246]], '#5a3a2c', 5); limb([[76, 246], [108, 252]], '#4a2f24', 5);
        const c = p.crowd, rest = ['reuben', 'judah', 'levi', 'dan', 'naph', 'asher', 'issa', 'zeb'];
        rest.forEach((w, i) => { const x0 = [40, 8, -26, 60, 136, -56, 20, 158][i], x1 = [168, 138, 108, 196, 288, 78, 48, 312][i], x = lerp(x0, x1, c), y = [262, 244, 262, 238, 240, 246, 266, 262][i], up = c > 0.15; person(w, x, y, { face: x1 > 230 && up ? -1 : up ? 1 : i === 4 || i === 7 ? -1 : 1, sit: up ? 0 : 1, seat: 13, legs: up ? 'front' : 'cross', step: step(c * 100, (p.crowd < 0.98 && p.crowd > 0.02 ? 1 : p.crowd) * 100, now), nod: up ? 0.3 : 0.15, lean: up ? 0.14 : 0.1, h1: up && i < 5 ? [20, -60 + Math.sin(now * 9 + i) * 1.2] : null, breath: Math.sin(now * (up ? 4 : 1.3) + i) * 0.7 }); });
        const f = p.found; person('gad', 206, 266, { face: 1, sit: 1, seat: 15, legs: 'cross', lean: 0.3 - 0.12 * f, nod: 0.34, h1: [f > 0.5 ? 27 : 38, f > 0.5 ? -48 : -36 + Math.sin(now * 4) * 3], h2: [30, -26] }); E.sack(250, 268, 1.12, { open: 1 }); if (f > 0.25) { glow(250, 222, 40 * f, 0.3 * f, '225,236,250'); E.silver(250, 230 + 14 * (1 - f), 1.05); } limb([[238, 229], [262, 229]], '#c9a468', 4.5);
      });
    },
    /** 帐篷里面：倒空的口袋，排在地上的银包 */
    inn({ now, p: p0, B }) {
      const p = settle(p0, B), late = B.p.late, v = cam(p, now); wash(['#2a2030', '#4a3440', '#6a4a48'], -120, 230);
      lens(v, 1, () => {
        for (let n = -7; n < 12; n++) poly([[n * 110 - 40, -260], [n * 110 + 30, -260], [n * 110 + 60, 232], [n * 110 - 10, 232]], n % 2 ? 'rgba(20,12,22,.28)' : 'rgba(150,100,80,.12)'); for (const x of [20, 396]) limb([[x, 232], [x, -260]], '#7a5438', 7); box(-1600, 226, 3600, 900, '#6b4a40'); box(40, 230, 380, 60, '#8c4a42', 4); for (let n = 0; n < 16; n++) limb([[48 + n * 24, 232], [48 + n * 24, 288]], n % 2 ? 'rgba(240,196,106,.35)' : 'rgba(40,20,30,.2)', 4);
        limb([[208, -60], [208, 84]], '#5a3d2c', 2); oil(208, 96, 1.3, now, 1); glow(208, 120, 260, 0.34, '255,190,110');
        const br2 = br(now); person('jacobold', 96, 250, { face: 1, sit: 1, seat: 22, lean: 0.14 + (late ? 0.12 : 0), nod: 0.12 + (late ? 0.4 : 0) + 0.12 * Math.max(0, p.hug - p.down), h1: p.hug > 0.05 ? [lerp(22, 32, p.hug), lerp(-36, -56, p.hug)] : [24, -48 + Math.sin(now * 1.8) * 3], breath: br2 });
        const bx = lerp(20, 128, p.hug); person('benjamin', bx, 252, { k: 0.92, face: p.hug > 0.5 ? -1 : 1, sit: 1, seat: 13, legs: 'cross', nod: 0.1 + 0.16 * p.hug, lean: 0.12, h1: p.hug > 0.5 ? [18, -40] : null, breath: br(now, 2) });
        if (late) { // 夜里：只剩一只半空的口袋
          for (let n = 0; n < 3; n++) poly([[262 + n * 40, 262 + n * 4], [270 + n * 40, 252 + n * 4], [296 + n * 40, 253 + n * 4], [302 + n * 40, 263 + n * 4]], n % 2 ? '#a88252' : '#b8925e'); E.sack(220, 264, 1.1, { full: 0.1, open: 1 }); for (let n = 0; n < 9; n++) oval(196 + RN[n] * 60, 266 + RN[n + 9] * 6, 2.2, 1.3, '#e2b95c'); person('judah', 330, 246, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.4, lean: 0.16, breath: br(now, 5) }); E.dim(0.26); return;
        }
        SONS.filter((w) => w !== 'simeon').forEach((w, i) => {
          if (w === 'reuben' && p.vow > 0.05) { const u = p.vow; person(w, lerp(236, 178, u), 256, { face: -1, sit: 1, seat: 15, legs: 'cross', lean: 0.24, nod: -0.05 + 0.5 * p.down, h1: [34, -52 + Math.sin(now * 2) * 2], h2: [28, -46], breath: br(now, 1) }); return; }
          const x = 232 + i * 27, y = 236 + (i % 2) * 6; person(w, x, y, { face: -1, lean: 0.06 + 0.06 * p.down, nod: 0.14 + 0.38 * p.down, h1: i === 1 && p.sil < 0.5 ? [22, -46] : null, breath: br(now, i) });
        });
        // 倒出来的粮食和银包
        const k = cl(p.sil * 9, 0, 9); g.beginPath(); g.moveTo(170, 276); g.quadraticCurveTo(210, 252 - 10 * cl(k), 256, 276); g.closePath(); g.fillStyle = '#e2b95c'; g.fill(); for (let n = 0; n < 16; n++) oval(186 + RN[n] * 56, 274 - RN[n + 20] * 9, 2.2, 1.3, n % 2 ? '#f6dc94' : '#b98936', 0.4);
        if (p.sil < 0.5) { put(284, 250, 1, () => E.sack(0, 0, 1.05, { open: 0, tie: 'rgba(0,0,0,0)' }), -1.25); for (let n = 0; n < 12; n++) { const u = m1(now * 1.1 + n / 12); oval(244 - u * 26, 244 + u * 26 + (n % 3) * 3, 2, 1.4, '#f0cf74'); } }
        for (let i = 0; i < 9; i++) { const a = cl(k - i); if (a > 0.3) E.silver(i === 0 ? lerp(240, 192, a) : 192 + i * 24, i === 0 ? 270 : lerp(246, 276 + (i % 2) * 5, a), 0.95); }
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
