// 《以斯帖记》第 3 章，「讲成故事」的写法：王门口人人下拜，只有末底改站着；哈曼要灭掉他全族，掷签定日子，从王手上拿到戒指；送信的人跑出去，城里乱了。
// 哈曼从左边街上来，走进右边的门洞；末底改站在门边石凳旁。布景在 esther-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { COURT, DINING, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

const GATE0 = { cx: 60, cy: 118, z: 0.86, hx: -230, k1: 0, k2: 0, pull: 0, ask: 0, turn: 0, tell: 0 };
const START = {
  gateDawn: GATE0, gateDay: { ...GATE0, cx: 150, cy: 160, z: 1.5, hx: 700, pull: 1 }, gateStop: { ...GATE0, cx: 130, z: 1.05, hx: 40, k1: 1, k2: 1 }, gateGlare: { ...GATE0, cx: 170, cy: 156, z: 1.4, hx: 218, k1: 1, k2: 1, turn: 1, tell: 1 },
  gateLoop: { cx: 120, cy: 140, z: 1.02, fast: 0 }, gateDusk: { ...GATE0, cx: 170, cy: 130, z: 1, hx: 700 },
  seats: { cx: 200, cy: 140, z: 1.02, up: 0, order: 0 },
  exile: { cx: 240, cy: 150, z: 1.3 }, aside: { cx: 60, cy: 150, z: 1.4 }, fist: { cx: 200, cy: 150, z: 1.05, shut: 0 },
  land: { cx: 200, cy: 190, z: 1.7, sh: 0 },
  lots: { cx: 200, cy: 146, z: 1.05, roll: 0, m: 0, lean: 0 },
  hall: { cx: 180, cy: 140, z: 0.95, hx: -20, bow: 0, say: 0, give: 0 }, hallNear: { cx: 240, cy: 146, z: 1.4, hx: 206, bow: 0.5, say: 0, give: 0 },
  silver: { cx: 250, cy: 160, z: 1.1 }, ring: { cx: 230, cy: 140, z: 1, give: 0 }, window: { cx: 210, cy: 128, z: 1 },
  scribes: { cx: 200, cy: 160, z: 0.95, walk: 0, stop: 0 }, letters: { cx: 200, cy: 130, z: 0.95 }, seal: { cx: 200 },
  yard: { cx: 190, cy: 150, z: 1.05, go: 0 }, ride: { z: 1.05, run: 1 },
  street: { cx: 250, cy: 146, z: 1.1, low: 0, run: 0, mor: -400, up: 0 }, streetLate: { cx: 60, cy: 160, z: 1.3, low: 0, run: 0, mor: -120, up: 0 },
  wine: { cx: 170, cy: 150, z: 1.05 },
};
export const BEATS = chain(START, [
  ['天刚亮，书珊城的王门口', 'gateDawn', 6, { cx: 130, cy: 132, z: 1.02 }],
  ['这人叫哈曼', 'seats', 6, { up: 1, cx: 250, cy: 126, z: 1.45 }],
  ['王还下了一道吩咐', 'seats', 6, { order: 1, cx: 200, cy: 146, z: 1.12 }],
  ['脚步声近了', 'gateDawn', 7, { hx: -60, k1: 1, k2: 1, cx: 20, cy: 160, z: 1.25 }],
  ['门边就多出一个人来', 'gateDawn', 6, { hx: 10, cx: 92, cy: 172, z: 1.6 }],
  ['王后以斯帖是他带大的', 'gateDawn', 8, { hx: 10, cx: 132, cy: 166, z: 2.3 }],
  ['没有往门边看', 'gateDawn', 6, { hx: 262, cx: 190, cy: 150, z: 1.3 }],
  ['拉住末底改的袖子', 'gateDay', 6, { cx: 134, cy: 164, z: 2.1, ask: 1 }],
  ['第二天，哈曼又来', 'gateLoop', 6, { z: 1.12, cx: 110, cy: 150 }],
  ['第三天也是', 'gateLoop', 8, { fast: 1, z: 1.45, cx: 124, cy: 166 }],
  ['他只告诉他们一件事', 'exile', 8, { cx: 190, cy: 160, z: 1.05 }],
  ['这和跪不跪有什么关系', 'gateDay', 6, { cx: 116, cy: 156, z: 2.5, ask: 0, pull: 0 }],
  ['臣仆们一时拿不准', 'gateDay', 6, { cx: 196, cy: 164, z: 1.8, tell: 1, pull: 0 }],
  ['在他耳边说了几句', 'aside', 6, { cx: 84, cy: 152, z: 2.2 }],
  ['没有像平时那样走过去', 'gateStop', 7, { hx: 218, turn: 1, cx: 180, cy: 156, z: 1.35 }],
  ['一地弯着的背', 'gateStop', 6, { cx: 90, cy: 196, z: 1.9 }],
  ['末底改没有躲开', 'gateStop', 6, { cx: 122, cy: 160, z: 2.5 }],
  ['在袖子底下捏成了拳头', 'fist', 6, { shut: 1, z: 1.35 }],
  ['他一句话就够了', 'gateGlare', 7, { cx: 232, cy: 164, z: 2 }],
  ['下手太小了', 'gateGlare', 6, { cx: 150, cy: 120, z: 0.82 }],
  ['那就把这一族人都除掉', 'land', 7, { cx: 200, cy: 140, z: 0.95 }],
  ['一个人没有跪。现在要死的', 'land', 8, { sh: 1, cx: 220, cy: 150, z: 1.15 }],
  ['动手要挑一个日子', 'lots', 5, { cx: 130, cy: 160, z: 1.5 }],
  ['手里握着签', 'lots', 7, { cx: 250, cy: 170, z: 1.6 }],
  ['在盘子里转了几圈', 'lots', 6, { roll: 1, m: 1, cx: 205, cy: 184, z: 3 }],
  ['一个月一个月地掷', 'lots', 7, { m: 7, cx: 200, cy: 142, z: 1.15 }],
  ['掷到第十二个月', 'lots', 6, { roll: 0, m: 12, cx: 296, cy: 120, z: 2 }],
  ['看着盘子里那颗小小的签', 'lots', 6, { lean: 1, cx: 140, cy: 176, z: 2.3 }],
  ['王坐在宝座上', 'hall', 7, { hx: 206, bow: 1, cx: 230, cy: 142, z: 1.2 }],
  ['散居在王国各省的各民族中间', 'hall', 7, { bow: 0.35, say: 1, cx: 262, cy: 146, z: 1.75 }],
  ['他没有说是哪一族', 'hall', 6, { cx: 316, cy: 134, z: 2.5, say: 0 }],
  ['他也没有提王门口', 'gateDusk', 7, { cx: 130, cy: 166, z: 1.6 }],
  ['王若觉得好，请写下命令', 'hallNear', 6, { cx: 214, cy: 150, z: 2.3, say: 1, bow: 0.7 }],
  ['一万他连得', 'silver', 8, { cx: 160, cy: 164, z: 1.35 }],
  ['从自己手上摘下了戒指', 'ring', 7, { z: 1.25, cx: 220, cy: 124 }],
  ['戒指落进哈曼的手心', 'ring', 6, { give: 1, z: 1.55, cx: 180, cy: 196 }],
  ['那一族人也交给你', 'hallNear', 7, { give: 1, bow: 0.5, say: 0, cx: 270, cy: 146, z: 1.6 }],
  ['宫殿深处，王后的窗子', 'window', 8, { cx: COURT.window[0], cy: 100, z: 2.5 }],
  ['替王抄写的人都被召来了', 'scribes', 6, { cx: 200, cy: 176, z: 1.2 }],
  ['哈曼在他们中间走来走去', 'scribes', 7, { walk: 1, cx: 190, cy: 172, z: 1.55 }],
  ['字各不相同', 'letters', 9, { z: 1.12, cy: 142 }],
  ['有一个抄写的人，笔停了一下', 'scribes', 7, { stop: 1, cx: 152, cy: 204, z: 2.7, walk: 0 }],
  ['就把戒指按下去', 'seal', 8, {}],
  ['信还要抄出来', 'yard', 7, { cx: 130, cy: 170, z: 1.5 }],
  ['宫门打开', 'yard', 6, { go: 1, cx: 190, cy: 146, z: 1 }],
  ['他们翻过山', 'ride', 9, { z: 1.2 }],
  ['书珊城里也贴出来了', 'street', 7, { low: 1, cx: 290, cy: 146, z: 1.6 }],
  ['王和哈曼坐下来喝酒', 'wine', 7, { cx: 168, cy: 170, z: 1.7 }],
  ['书珊城却乱成了一团', 'street', 8, { run: 1, cx: 200, cy: 156, z: 1.02 }],
  ['末底改从街那头走过来', 'streetLate', 7, { mor: 110, cx: 170, cy: 156, z: 1.35 }],
  ['他也抬起了头', 'streetLate', 7, { up: 1, cx: 150, cy: 150, z: 2.4 }],
]);

const goes = (B, p, key) => Math.abs((B.p[key] ?? 0) - p[key]) > 1;
const CROWD = [['man', 150, 1, 0.98, null], ['woman', 196, 1, 0.94, [14, -60]], ['elder', 236, 1, 0.98, null], ['man2', 276, 1, 1, null], ['woman2', 362, -1, 0.94, null], ['servant', 398, -1, 0.98, [12, -58]], ['noble2', 434, -1, 1, null]];
const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...PERSIA_FOLK, scribea: { ...PERSIA_FOLK.scribe }, scribeb: { ...PERSIA_FOLK.scribe, cloth: '#c9b48a', top: '#c9b48a', shade: '#a6916a', wrap: '#7a4a5f', band: '#e8cf9a' }, scribec: { ...PERSIA_FOLK.scribe, cloth: '#a9b8a8', top: '#a9b8a8', shade: '#84957f', wrap: '#c98a4a', band: '#7a4a34' }, runner: { ...FOLK.servant, cloth: '#c98a4a', top: '#c98a4a', shade: '#a56c34', sash: '#2f5f8f', wrap: '#e6d3a0', band: '#a83f3c' } }), E = estherStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, cam, flat, oil, person } = S;
  const cycle = (x) => ((x % 1) + 1) % 1;
  /** 墙上的告示：一张皮卷，几行看不清的字，下面一块封泥 */
  const notice = (x, y, k) => E.notice(x, y - 48 * k, k);
  /** 一匹跑着的马，头朝 face；骑着送信的人，背后一只信袋 */
  const rider = (x, y, k, now, face = 1, run = 1, man = 1, c = '#8a5438', d = '#6c3f2b') => put(x, y - (run ? Math.abs(Math.sin(now * 7)) * 5 : 0), k, () => {
    const t = now * 14, leg = (u, o, q) => { const a = run ? Math.sin(t + o) * 0.75 : 0, kx = u + Math.sin(a) * 17, ky = -35 + Math.cos(a) * 17, b = run ? a + (u > 0 ? 0.5 : -0.5) * Math.max(0, Math.cos(t + o)) - 0.12 : 0; limb([[u, -38], [kx, ky], [kx + Math.sin(b) * 17, Math.min(-1, ky + Math.cos(b) * 17)]], q, 5.8); };
    leg(-23, 0.6, d); leg(20, 3.4, d); limb([[-31, -48], [-45, run ? -50 + Math.sin(t) * 3 : -36], [-55, run ? -42 : -16]], '#2f1f22', 6); oval(0, -44, 34, 13.5, c); poly([[14, -54], [36, -80], [47, -74], [33, -37]], c); limb([[40, -77], [58, -64]], c, 11.5); poly([[36, -84], [40, -94], [44, -82]], c); poly([[14, -55], [33, -83], [39, -84], [27, -60]], '#2f1f22'); leg(-18, 2.2, c); leg(26, 5, c); limb([[50, -73], [46, -61]], '#f0b451', 2);
    poly([[-15, -58], [11, -58], [15, -40], [-18, -40]], '#a83f3c'); limb([[-18, -40], [15, -40]], '#f0b451', 2);
    if (man) { person('runner', -3, -42, { sit: 1, seat: 15, k: 0.92, lean: run ? 0.36 : 0.05, h1: run ? [30, -36] : [24, -30], h2: [26, -30] }); limb([[24, -72], [48, -70]], '#f0b451', 1.4); put(-14, -76, 1, () => { box(-10, -7, 18, 19, '#7a4a34', 4); for (const u of [-6, 0, 5]) limb([[u, -5], [u - 2, -15]], '#f3e2b8', 4.4); }); }
  }, 0, face);
  /** 门口跪着的人。b1 前排、b2 后排 */
  const BACK = [['noble', -150], ['man', -92], ['scribeb', -34], ['noble2', 22], ['scribec', 330], ['man2', 392]], FRONT = [['noble2', -178], ['scribea', -108], ['servant', -38], ['man2', 32], ['noble', 306], ['scribeb', 376]];
  const kneel = (row, y, k, b, now) => row.forEach(([w, x], i) => E.bowing(w, x, y, cl(b * 1.6 - i * 0.1), { k, face: x > 200 ? -1 : 1, breath: Math.sin(now * 1.2 + i) * 0.4 }));
  const MX = 116;
  const gate = (time) => ({ now, p, B }) => {
    const v = cam(p, now); E.gate(v, now, { time });
    lens(v, 1, () => {
      const alone = time === 'dusk'; if (alone) { person('mordecai', 92, 238, { sit: 1, seat: 22, k: 1.02, h1: [20, -33], h2: [16, -31] }); return; }
      const day = p.hx > 600, go = goes(B, p, 'hx'), f = p.turn > 0.5 && !go ? -1 : 1;
      if (!day) kneel(BACK, 238, 0.94, p.k2, now);
      if (day) { // 哈曼走远了，三个人围着他
        const e = p.tell; person('scribeb', lerp(172, 156, p.pull), 240, { k: 0.98, face: e > 0.5 ? 1 : -1, h1: p.pull > 0.5 ? [29, -56 + Math.sin(now * 5) * 1.6] : [16, -46], lean: 0.1 * p.pull }); person('man', 218, 238, { k: 1, face: -1, h1: [lerp(24, 18, e), -58 + Math.sin(now * 3) * 2 * p.ask], h2: e > 0.5 ? [8, -44] : null }); person('noble2', 56, 240, { k: 1, face: 1, h1: [lerp(10, 26, p.ask), lerp(-42, -56, p.ask)], nod: 0.05 }); if (e > 0.5) person('scribec', 262, 240, { k: 0.98, face: -1, nod: 0.12, h1: [14, -46] });
      }
      person('mordecai', MX, 238, { k: 1.06, face: 1, h1: day && p.ask < 0.5 ? [16, -46] : null, breath: Math.sin(now * 1.3) * 0.5, nod: day ? -0.03 : 0 });
      if (!day) { if (p.tell > 0.5) { person('man', 274, 246, { k: 0.98, face: -1, h1: [38, -62], lean: 0.1 }); }
        person('haman', p.hx, 252, { k: 1.1, face: f, step: go ? now * 5 : null, h1: p.turn > 0.6 ? [8, -44] : [10, -46], nod: p.turn > 0.5 ? 0 : -0.06 }); kneel(FRONT, 272, 1.08, p.k1, now); }
    });
  };

  const town = ({ now, p, B }) => {
      const v = cam(p, now); E.street(v, now, { time: 'dusk' });
      lens(v, 1, () => {
        box(214, 66, 190, 164, '#d0a478'); box(206, 56, 206, 14, '#e6c394', 2); for (let n = 0; n < 26; n++) box(220 + RN[n] * 168, 78 + RN[n + 40] * 140, 13, 3, 'rgba(120,74,50,.25)', 1); notice(312, 122, 1);
        const R = p.run; CROWD.forEach(([who, x, f, k, h], i) => { const dir = i % 2 ? 1 : -1, off = R * (i % 3 === 1 ? 0 : dir * (150 + i * 46)), moving = R > 0.02 && R < 0.98 && i % 3 !== 1; const X = x + off; person(who, X, 232 + (i % 2) * 6, { k, face: moving || (R > 0.5 && i % 3 !== 1) ? dir : f, step: moving ? now * 11 + i : null, nod: R > 0.4 ? 0.25 : -0.26 + p.low * (i === 3 ? 0.6 : 0.3), lean: moving ? 0.2 : 0, h1: i === 3 && R < 0.2 ? [30, lerp(-74, -46, p.low)] : R > 0.4 && i % 3 === 1 ? [9, -72] : h, h2: R > 0.4 && i % 3 === 1 ? [3, -72] : null }); });
        if (R > 0.05) for (let n = 0; n < 7; n++) { const t = ((now * 62 + n * 190) % 1200) - 400, d = n % 2 ? 1 : -1, X = d > 0 ? t : 400 - t; fade(1, () => person(['man', 'woman', 'man2', 'servant', 'woman2', 'elder', 'child'][n], X, 250 + (n % 3) * 7, { k: (n === 6 ? 0.62 : 0.96) * 1.02, face: d, step: now * 11 + n * 2, lean: 0.2, h1: [24, -56] })); }
        if (p.mor > -390) { const go = goes(B, p, 'mor'); person('mordecai', p.mor, 240, { k: 1.06, step: go ? now * 5 : null, nod: lerp(0.08, -0.3, p.up), h1: [8, -40] }); }
      });
    };
  const throneRoom = ({ now, p, B }) => {
      const v = cam(p, now); E.hall(v, now); lens(v, 1, () => { person('ahasuerus', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: p.give > 0.5 ? [38, -50] : [22, -42], h2: [18, -36], nod: 0.06, breath: Math.sin(now * 1.1) * 0.5 }); E.scepter(HALL.seat + 14, HALL.dais - 26, 56, 0.1);
        person('haman', p.hx, 240, { k: 1.04, step: goes(B, p, 'hx') ? now * 5 : null, lean: 0.62 * p.bow, nod: 0.16 * p.bow, h1: p.give > 0.5 ? [22, -50] : p.say > 0.5 ? [30, -52 + Math.sin(now * 2.4) * 3] : [16, -40], h2: p.give > 0.5 ? [17, -47] : [10, -38] }); if (p.give > 0.5) { glow(p.hx + 24, 186, 20, 0.7); oval(p.hx + 24, 186, 2.8, 2.8, '#ffdf95'); } });
    };

  return {
    gateDawn: gate('dawn'), gateDay: gate('day'), gateStop: gate('day'), gateGlare: gate('day'), gateDusk: gate('dusk'),
    /** 一天又一天：哈曼来，大家跪，末底改站着；fast 一天比一天过得快 */
    gateLoop({ s, now, p }) {
      const u = cycle(s / (p.fast > 0.02 ? 2.6 : 6) + 0.02), v = cam(p, now); E.gate(v, now, { time: 'day' });
      lens(v, 1, () => { const hx = lerp(-260, 262, ramp(u, 0.02, 0.8)), b = ramp(u, 0.05, 0.22) * (1 - ramp(u, 0.84, 0.97)); kneel(BACK, 238, 0.94, b * 1.3, now); person('mordecai', MX, 238, { k: 1.06, breath: Math.sin(now * 1.3) * 0.5 }); if (u < 0.86) person('haman', hx, 252, { k: 1.1, step: now * (p.fast > 0.02 ? 9 : 5), h1: [10, -46], nod: -0.06 }); kneel(FRONT, 272, 1.08, b * 1.3, now); });
      if (p.fast > 0.02) E.dim(0.62 * (ramp(u, 0.86, 1) + 1 - ramp(u, 0, 0.12)));
    },
    /** 哈曼的座位一级一级升上去，高过所有的首领 */
    seats({ now, p }) {
      const v = cam(p, now), h = lerp(4, 46, ramp(p.up, 0.1, 1)); E.hall(v, now, { queen: 0 });
      lens(v, 1, () => { person('ahasuerus', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: p.order > 0.3 ? [40, -56] : [22, -40] });
        [['noble', 34], ['memucan', 82], ['noble2', 130]].forEach(([w, x], i) => { box(x - 20, 216, 38, 22, i % 2 ? '#7a4a34' : '#8a563c', 3); person(w, x, 238, { sit: 1, seat: 22, lean: p.order * 0.5, nod: p.order * 0.4 - 0.12 * p.up * (1 - p.order), h1: [20, -32], h2: [16, -30] }); });
        for (let n = 0; n < 3; n++) { const q = (h * (3 - n)) / 3; box(178 - (2 - n) * 7 - 6, 240 - (h * (n + 1)) / 3, 60 + (2 - n) * 14 + 6, (h * (n + 1)) / 3, ['#a8734a', '#c49a72', '#dcb98c'][n], 1); if (q > 4) limb([[172 - (2 - n) * 7, 241 - (h * (n + 1)) / 3], [238 + (2 - n) * 7, 241 - (h * (n + 1)) / 3]], '#f0b451', 2); }
        box(188, 240 - h - 26, 40, 26, '#e0a040', 3); box(186, 240 - h - 30, 44, 6, '#a83f3c', 3); person('haman', 212, 240 - h, { face: -1, sit: 1, seat: 29, h1: [21, -40], h2: [17, -37], nod: -0.06 }); });
    },
    /** 国破以后被掳走的人，走了很远的路 */
    exile({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 168, 24], hills: ['#80587a', '#6a4666'], y: 206 });
      lens(v, 0.6, () => { for (const [x, h] of [[-60, 40], [-24, 62], [14, 30], [44, 52], [84, 22]]) poly([[x - 17, 218], [x - 17, 218 - h], [x - 6, 210 - h], [x + 2, 222 - h], [x + 17, 214 - h * 0.7], [x + 17, 218]], '#5a3c58'); for (let n = 0; n < 6; n++) { const u = cycle(now * 0.07 + n / 6); oval(-20 + (n % 3) * 34 + u * 26, 170 - u * 110, 6 + u * 13, 5 + u * 10, `rgba(70,46,72,${0.4 * (1 - u)})`); } });
      lens(v, 1, () => { flat(222, '#a06a52'); poly([[-1600, 246], [1900, 240], [1900, 262], [-1600, 268]], '#b98262'); ['elder', 'woman', 'child', 'man', 'woman2', 'man2', 'child', 'woman', 'man', 'elder'].forEach((w, i) => { const x = 420 - i * 46 + ((now * 6) % 46) - 20, kid = w === 'child'; person(w, x, 252 + (i % 2) * 5, { k: kid ? 0.6 : 0.94, step: now * 3.4 + i * 1.7, lean: 0.14, nod: 0.24, h1: i % 3 === 0 ? [16, -46] : null }); if (w === 'elder') S.staff(x + 15, 254, 72); if (i % 4 === 3) put(x - 14, 190, 1, () => oval(0, 0, 13, 15, '#7a5a4a')); }); S.dust(262, now, 0.12); });
    },
    /** 有人追上哈曼，凑在耳边 */
    aside({ now, p }) {
      const v = cam(p, now); E.hall(v, now); lens(v, 1, () => { person('haman', 104, 240, { k: 1.08, nod: 0.08, h1: [10, -46] }); person('man', 68, 240, { k: 1.02, lean: 0.18 + Math.sin(now * 2) * 0.02, nod: -0.08, h1: [23, -78], h2: [-3, -42] }); });
    },
    /** 袖子底下，一只手慢慢捏紧 */
    fist({ now, p }) {
      const v = cam(p, now), c = ramp(p.shut, 0.2, 0.95), j = c > 0.95 ? Math.sin(now * 23) * 0.7 : 0; wash(['#4a1626', '#7a2632', '#a84a3c']); glow(200, 160, 220, 0.3, '255,170,110');
      lens(v, 1, () => { poly([[60, -240], [330, -240], [272, 108], [128, 116]], '#7a1f2f'); poly([[210, -240], [330, -240], [272, 108], [214, 110]], '#5a1622'); limb([[130, 114], [270, 106]], '#f4cf7d', 11); limb([[138, 100], [264, 93]], '#c98a2c', 3);
        put(200 + j, 112, 1, () => { limb([[0, -4], [0, 28]], '#8a5636', 48); oval(0, 46, 35, 32, '#94603d'); for (let n = 0; n < 4; n++) { const x = -25 + n * 16.6, y0 = 62; const a = [x, y0], b = [lerp(x * 1.1, x, c), lerp(y0 + 30, y0 + 13, c)], d = [lerp(x * 1.16, x * 0.8 + 1, c), lerp(y0 + 58, y0 - 8, c)]; limb([a, b, d], n % 2 ? '#94603d' : '#8a5636', 15.5); if (c > 0.6) limb([[x - 4, y0 + 13], [x + 4, y0 + 13]], `rgba(255,214,170,${0.5 * c})`, 3); } limb([[-30, 38], [lerp(-50, -34, c), lerp(66, 60, c)], [lerp(-52, 4, c), lerp(94, 66, c)]], '#a06a44', 15); }); });
    },
    /** 夜里的国土：一处一处的小村子亮着灯；sh 影子从左边盖过来 */
    land({ now, p }) {
      const v = cam(p, now); wash(['#141a44', '#3a3468', '#8a5878', '#d98a68'], -120, 190); lens(v, 0.12, () => S.stars(0.7, now));
      const layer = (y, h, c, o, k, n0) => { S.ridge(y, h, c, 0.011, o); for (let n = 0; n < n0; n++) { const x = -640 + RN[n + o * 20] * 1680, yy = y - h * (0.6 + 0.4 * Math.sin(x * 0.011 + o) + 0.22 * Math.sin(x * 0.0297 + o * 2)) + 8 * k + RN[n + o * 31] * 20 * k; for (let m = 0; m < 3; m++) { const hx = x + (m - 1) * 15 * k, hy = yy + (m % 2) * 5 * k, off = ramp(p.sh * 2300 - 750 - hx, 0, 160); box(hx - 6 * k, hy - 9 * k, 12 * k, 9 * k, '#5d4a5e', 1); box(hx - 7 * k, hy - 10.5 * k, 14 * k, 2.4 * k, '#77607a'); const w = 0.75 + 0.25 * Math.sin(now * 2 + n + m); oval(hx, hy - 4 * k, 7 * k, 6 * k, `rgba(255,190,100,${0.22 * w * (1 - off)})`); box(hx - 1.8 * k, hy - 6 * k, 3.6 * k, 6 * k, off > 0.5 ? '#2a2036' : '#ffd890'); } } };
      lens(v, 0.45, () => layer(176, 26, '#4c4470', 1, 0.7, 26)); lens(v, 0.7, () => layer(214, 24, '#3b3560', 4, 1, 20)); lens(v, 1, () => layer(262, 22, '#2c284e', 7, 1.5, 15));
      if (p.sh > 0.01) lens(v, 1, () => { const x = -750 + p.sh * 2300, q = g.createLinearGradient(x - 260, 0, x + 60, 0); q.addColorStop(0, 'rgba(70,8,26,.62)'); q.addColorStop(1, 'rgba(70,8,26,0)'); g.fillStyle = q; g.fillRect(-2600, -900, x + 60 + 2600, 2400); });
    },
    /** 掷签：桌上一个铜盘，墙上十二块小泥板，掷到哪个月，哪一块就亮 */
    lots({ now, p }) { E.lotRoom(cam(p, now), now, p); },
    /** 银子：骆驼一头接一头，驮进库房 */
    silver({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [330, 150, 22], hills: ['#80587a', '#6a4666'], y: 206 });
      lens(v, 1, () => {
        flat(228, '#a8704e'); box(-60, 60, 150, 170, '#7d4a4a'); box(-70, 50, 170, 14, '#a5655a'); box(-22, 116, 74, 114, '#2b1c30'); glow(15, 180, 90, 0.5, '220,232,255');
        for (let r = 0; r < 5; r++) for (let n = 0; n < 6 - r; n++) { const x = 15 + (n - (5 - r) / 2) * 12.6, y = 230 - r * 11; poly([[x - 6, y], [x - 4, y - 9], [x + 4, y - 9], [x + 6, y]], (n + r) % 2 ? '#c3cddb' : '#e6edf6'); limb([[x - 3.4, y - 8.4], [x + 3.4, y - 8.4]], '#ffffff', 1.2); }
        for (let n = 0; n < 7; n++) { const x = 130 + (((n * 118 - now * 24) % 826) + 826) % 826; S.camel(x, 236, 0.92, now + n, { face: -1, load: 1, go: 1 }); for (const u of [-13, 13]) for (let m = 0; m < 2; m++) box(x + u - 6, 236 - 62 + m * 6, 12, 5, m ? '#c3cddb' : '#eef3fa', 1); }
        S.dust(238, now, 0.12);
      });
    },
    /** 戒指从王的手落进哈曼的手心；give 0 还戴着 1 落下去了 */
    ring({ now, p }) {
      const v = cam(p, now), u = p.give; wash(['#241338', '#4a2450', '#7a3f58']); glow(200, 150, 230, 0.4, '255,190,110');
      lens(v, 1, () => {
        // 下面：哈曼摊开的手
        poly([[-300, 260], [30, 214], [44, 270], [-300, 380]], '#7a1f2f'); limb([[34, 216], [46, 268]], '#f4cf7d', 9); limb([[50, 242], [120, 234]], '#94603d', 42);
        for (const [y, l] of [[214, 88], [226, 100], [238, 96], [250, 80]]) limb([[150, y + 6], [150 + l * 0.55, y + 4], [150 + l, y - 6]], '#94603d', 13.5); oval(150, 234, 42, 25, '#94603d'); limb([[132, 222], [160, 200], [184, 196]], '#94603d', 14); limb([[122, 234], [150, 242], [176, 236]], 'rgba(70,36,26,.35)', 2.4);
        // 上面：王的手，拇指和食指捏着戒指
        const lift = -u * 26; put(0, lift, 1, () => { poly([[700, -60], [352, 40], [368, 98], [700, 60]], '#5f3f8f'); limb([[352, 44], [366, 96]], '#f4cf7d', 9); limb([[350, 74], [292, 92]], '#a26a44', 38); oval(272, 100, 34, 26, '#a26a44'); for (const [a, b, c, d] of [[262, 112, 236, 136], [276, 118, 258, 142], [290, 116, 276, 138]]) limb([[a, b], [(a + c) / 2 - 7, (b + d) / 2], [c, d]], '#96603c', 13); limb([[252, 92], [214, 104], [200, 130]], '#a26a44', 13.5); limb([[262, 108], [226, 128], [206, 138]], '#a26a44', 13); });
        const ry = lerp(139, 218, ramp(u, 0.3, 1)), rx = lerp(202, 176, ramp(u, 0.3, 1)); glow(rx, ry, 48, 0.75, '255,224,150'); put(rx, ry, 1, () => { g.beginPath(); g.ellipse(0, 4, 11, 12, 0, 0, TAU); g.strokeStyle = '#f0b451'; g.lineWidth = 5; g.stroke(); oval(0, -11, 12, 9.6, '#c4822c'); oval(0, -11.8, 10, 7.8, '#ffd98a'); E.lion(1, -7, 0.18, '#a8691f', '#a8691f'); }, lerp(0, 0.5, u));
      });
    },
    /** 书记们一排排坐着写；stop 有一个人停了笔 */
    scribes({ now, p }) {
      const v = cam(p, now); wash(['#3a2b52', '#6a4a62', '#a8735e']); lens(v, 0.62, () => { E.frieze(v, 0.62, 40, 16, '#4a2f4f'); E.frieze(v, 0.62, 160, 12, '#4a2f4f'); E.span(v, 0.62, 118, (x) => E.column(x + 60, 214, 236, 17, '#d9b98f', '#b08c68')); });
      const page = (x, y, k, n, write) => { box(x - 15 * k, y - 4 * k, 30 * k, 8 * k, '#f0dfb6', 2); for (let m = 0; m < 3; m++) limb([[x - 11 * k, y - 2 * k + m * 2.2 * k], [x + (2 + RN[n + m] * 8) * k, y - 2 * k + m * 2.2 * k]], '#6a4632', 0.9 * k); };
      const row = (y, k, xs, o) => xs.forEach((x, i) => { const n = o + i, still = o === 10 && i === 2 ? p.stop : 0, w = Math.sin(now * 7 + n * 1.7) * (1 - still); person(['scribea', 'scribeb', 'scribec'][n % 3], x, y, { k, sit: 1, seat: 11, legs: 'cross', lean: 0.16, nod: lerp(0.34, 0.02, still), h1: [lerp(26 + w * 4, 24, still), lerp(-25 + Math.abs(w), -33, still)], h2: [18, -22] }); page(x + 25 * k, y - 20 * k, k, n, 1); const px = x + lerp(26 + w * 4, 24, still) * k, py = y - lerp(25 - Math.abs(w), 33, still) * k; limb([[px + 3 * k, py + 4 * k], [px - 4 * k, py - 13 * k]], '#e8c27a', 1.8 * k); });
      lens(v, 1, () => {
        flat(208, '#7a4f48'); for (let n = -9; n < 14; n++) limb([[n * 90, 210], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(60,30,36,.3)', 1.6);
        row(216, 0.7, [-108, -12, 88, 188, 288, 392], 0); const u = (now * 0.13) % 2, hx = p.walk > 0.5 ? 60 + (u < 1 ? u : 2 - u) * 260 : 330; person('haman', hx, 226, { k: 0.98, face: p.walk > 0.5 ? (u < 1 ? 1 : -1) : -1, step: p.walk > 0.5 ? now * 5 : null, h1: [27, -56], h2: [-10, -42] });
        row(250, 0.95, [-60, 40, 140, 240, 340, 440], 10);
      });
    },
    /** 三张皮卷摊开，三种不同的字，一行一行长出来 */
    letters({ s, now, p }) {
      const v = cam(p, now); wash(['#3c2536', '#5a3440', '#74443f']); lens(v, 1, () => {
        for (let n = -8; n < 12; n++) box(n * 130, -300, 3, 900, 'rgba(30,14,22,.25)');
        [[66, 0], [200, 1], [334, 2]].forEach(([x, t]) => { const y = 142 + (t === 1 ? 8 : 0); put(x, y, 1, () => { box(-54, -84, 112, 172, 'rgba(20,8,16,.35)', 4); box(-56, -88, 112, 172, ['#efdcae', '#e6cf9c', '#f2e2bc'][t], 4); box(-61, -95, 122, 13, '#b98a56', 6); box(-61, 77, 122, 13, '#b98a56', 6);
          for (let r = 0; r < 7; r++) { const w = ramp(s, r * 0.55 + t * 0.2, r * 0.55 + 0.9 + t * 0.2), yy = -64 + r * 20; for (let q = 0; q < 8; q++) { if (q / 8 > w - 0.01) break; const X = t === 2 ? 40 - q * 11.5 : -40 + q * 11.5, i = r * 8 + q + t * 60; if (RN[i] < 0.12) continue; if (t === 0) { for (let m = 0; m < 1 + (RN[i + 9] > 0.5); m++) { const o = (m - 0.5) * 5, t = RN[i + 7 + m] * 3; put(X + o, yy + o * 0.6, 1, () => poly([[-1, -2.6], [-1, 2.6], [6, 0]], '#6a3a2a'), t); } } else if (t === 1) { limb([[X - 4, yy + 2 - RN[i] * 3], [X - 1, yy - 1], [X + 4, yy + 1 + RN[i + 5] * 3]], '#4a3a5a', 2.2); if (RN[i + 3] > 0.45) oval(X, yy - 5, 1.5, 1.5, '#4a3a5a'); } else { limb([[X - 3, yy + 3 - RN[i] * 4], [X + 1, yy - 4 + RN[i + 2] * 4]], '#2f4a4a', 2.2); limb([[X + 1, yy + 4], [X + 4, yy + RN[i + 4] * 3]], '#2f4a4a', 2.2); } } } }, (t - 1) * 0.05); });
      });
    },
    /** 盖印：戒指按进封泥，一封一封 */
    seal({ now }) {
      const c = ((now * 0.55) % 1 + 1) % 1, down = c < 0.35 ? ramp(c, 0, 0.35) : 1 - ramp(c, 0.5, 0.85), v = { cx: 200, cy: 150, z: 1.05 + 0.1 * Math.sin(now * 0.3) }; wash(['#2c1a34', '#4f2c3e', '#6d3d3c']); glow(200, 150, 220, 0.34, '255,190,110');
      lens(v, 1, () => { box(-1500, 196, 3400, 700, '#7a4a38'); box(-1500, 196, 3400, 4, '#a56a4c');
        for (let r = 0; r < 3; r++) for (let n = 0; n < 4 - r; n++) { const x = 330 + (n - (3 - r) / 2) * 34, y = 214 - r * 25; oval(x, y, 15, 13, '#d9bf88'); oval(x, y, 9, 7.6, '#efdcae'); oval(x, y, 4, 3.4, '#c9a868'); oval(x + 3, y + 10, 6, 4.6, '#a8432f'); }
        const sx = c > 0.88 ? (c - 0.88) * 900 : c < 0.08 ? 0 : 0; fade(c > 0.88 ? 1 - (c - 0.88) * 8 : ramp(c, 0, 0.06), () => { box(108 + sx, 192, 184, 38, '#e2ca96', 18); box(108 + sx, 192, 184, 9, '#f3e3ba', 6); oval(110 + sx, 211, 10, 19, '#b99a62'); oval(110 + sx, 211, 5, 10, '#efdcae'); limb([[200 + sx, 190], [200 + sx, 231]], '#8a4a34', 5); oval(200 + sx, 207, 21, 14, '#a8432f'); if (c > 0.33) { oval(200 + sx, 207, 12, 8, '#7a2a22'); E.lion(202 + sx, 212, 0.25, '#d98a70', '#c2705a'); } });
        put(200, lerp(96, 176, down), 1, () => { poly([[-300, -210], [-52, -92], [-82, -44], [-340, -120]], '#7a1f2f'); limb([[-54, -90], [-82, -46]], '#f4cf7d', 9); limb([[-68, -68], [-24, -36]], '#94603d', 36); oval(-6, -24, 30, 25, '#94603d'); for (const [x, y] of [[18, 0], [10, 8], [-1, 11]]) limb([[x - 12, y - 24], [x + 8, y - 12], [x, y + 2]], '#8a5636', 13); box(-10, 7, 20, 8, '#ffd98a', 3); box(-11, 14, 22, 9, '#f0b451', 2); box(-7, 21, 14, 4, '#b8433a', 1); });
      });
    },
    /** 骑马送信的人：翻山，过河，进城；镜头一路跟着 */
    ride({ s, now, p }) {
      const x = p.run > 0.5 ? lerp(-60, 1640, ramp(s, 0, 9)) : 200, v = { cx: x + 26, cy: 152 + Math.sin(now * 0.5), z: p.z };
      S.sky('dawn', v, now, { sun: [310, 96, 20], hills: ['#8c6f92', '#735a80'], y: 210 });
      lens(v, 0.62, () => { poly([[-700, 260], [-360, 90], [-200, 160], [-40, 40], [120, 170], [300, 110], [560, 240], [600, 260]], '#6a5474'); poly([[-40, 40], [14, 84], [-20, 78], [-62, 96], [-84, 78]], '#efe6ea'); });
      lens(v, 1, () => {
        const gy = (u) => 230 - 22 * Math.max(0, Math.sin((u + 60) * 0.0085)) * (u < 480 ? 1 : 0); const q = [[-1500, 900]]; for (let u = -1500; u <= 3400; u += 25) q.push([u, u > -60 && u < 310 ? gy(u) : 230]); q.push([3400, 900]); poly(q, '#a87a52'); 
        for (let n = 0; n < 9; n++) S.rock(-260 + n * 78, 236 + (n % 3) * 8, 0.7 + RN[n] * 0.6, '#8f745e', '#745c4c'); 
        poly([[690, 231], [1010, 231], [1100, 420], [620, 420]], '#4b8fae'); for (let n = 0; n < 9; n++) limb([[690 + ((n * 47 + now * 40) % 300), 240 + (n % 3) * 10], [716 + ((n * 47 + now * 40) % 300), 240 + (n % 3) * 10]], '#a9d6e2', 2.2); S.palm(660, 232, 0.9, now); S.palm(1052, 232, 1.05, now); S.bush(1110, 234, 1);
        for (let n = 0; n < 5; n++) S.house(1520 + n * 92, 232, 1.1 + (n % 2) * 0.25, 0); box(1660, 150, 90, 82, '#c9a87c'); notice(1705, 190, 0.5);
        const wet = x > 690 && x < 1010, y = x > -60 && x < 310 ? gy(x) : wet ? 242 : 230; rider(x, y + 4, 1.05, now, 1); if (wet) for (let n = 0; n < 12; n++) { const u = ((now * 2 + n / 12) % 1 + 1) % 1; oval(x - 40 + n * 8 + (n % 2 ? 1 : -1) * u * 16, 240 - Math.sin(Math.PI * u) * 28, 2.8, 3.4, 'rgba(226,244,250,.85)'); } else S.dust(232, now, 0.1);
      });
    },
    /** 街上的告示墙。read 围着看 run 乱了 mor 末底改走到哪 up 他抬头 */
    street: (q) => town(q), streetLate: (q) => town(q),
    /** 大殿：哈曼走到王面前。bow 弯腰，say 说话，give 戒指已经在他手里 */
    hall: (q) => throneRoom(q), hallNear: (q) => throneRoom(q),
    /** 王后的窗子，夜里还亮着 */
    window({ now, p }) {
      const v = cam(p, now); E.court(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => E.inWindow(() => person('estherqueen', COURT.window[0] - 2, 152, { k: 0.72, face: -1, h1: [12, -46], nod: 0.1 + Math.sin(now * 0.6) * 0.04 })));
    },
    /** 宫门：送信的人上马等着；go 冲出去 */
    yard({ s, now, p }) {
      const v = cam(p, now); E.gate(v, now, { time: 'day', bench: 0 });
      lens(v, 1, () => { if (p.go < 0.02) { rider(170, 240, 0.86, now, -1, 0); rider(60, 252, 1, now, 1, 0, 1, '#d9c6a8', '#b8a384'); person('scribea', 116, 256, { k: 1, face: -1, lean: 0.08, h1: [28, -68 + Math.sin(now * 2.6) * 6], h2: [22, -56] }); E.scroll(116 - 30, 186 + Math.sin(now * 2.6) * 6, 0.62, 0, 1.2, 1); box(132, 236, 40, 24, '#8a5a3a', 4); for (let n = 0; n < 5; n++) E.scroll(138 + n * 7, 233 - (n % 2) * 5, 0.55, 0, 0.2 * (n - 2), 0); }
        else { const list = []; for (let i = 0; i < 6; i++) { const t = s * 0.3 - i / 6; if (t > 0) list.push([cycle(t), i]); } list.sort((x, y) => x[0] - y[0]).forEach(([u, i]) => { const f = i % 2 ? -1 : 1, q = u ** 1.3; rider(262 + f * q * 520, lerp(231, 272, Math.min(1, q * 2.2)), lerp(0.55, 1.15, Math.min(1, q * 2)), now + i * 0.7, f, 1, 1, i % 3 ? '#8a5438' : '#d9c6a8', i % 3 ? '#6c3f2b' : '#b8a384'); }); S.dust(258, now, 0.2); } });
    },
    /** 宫里：王和哈曼对坐着喝酒 */
    wine({ now, p }) {
      const v = cam(p, now), a = Math.max(0, Math.sin(now * 0.8)), b = Math.max(0, Math.sin(now * 0.8 + 2.4)); E.dining(v, now); lens(v, 1, () => { const sip = (who, x, f, q, st) => { const h = [lerp(24, 19, q), lerp(-46, -66, q)]; person(who, x, 236, { face: f, sit: 1, seat: DINING.sitH, lean: -0.06, h1: h, h2: [15, -36] }); E.goblet(x + f * (h[0] + 3), 236 + h[1] + 5, 0.9, st); }; sip('ahasuerus', DINING.king, -1, a, 0); sip('haman', DINING.haman, 1, b, 3); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
