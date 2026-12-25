// 《以斯帖记》第 7 章，「讲成故事」的写法：第二次筵席上，藏着身份的王后要把自己说出来，而要杀她全族的人就坐在桌边。
// 哈曼的结局只画窗外很远的一根木头和一张空了的榻。王宫布景在 esther-stage.js。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DINING, FLOOR, GATE, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';
import { RN } from './people.js';

const SHADE = { skin: '#141430', hair: '#141430', top: '#141430', edge: '#141430', cloth: '#141430', shade: '#101028', sash: '#141430', far: '#141430', gown: 1 };
const MORE = { shadowm: { ...SHADE, wrap: '#141430' }, shadowc: SHADE, shadowk: { ...SHADE, crown: 1, beard: '#141430' } };

/** 同一个布景每回来一次就当成一个新的（名字后面加号码），人接着上一次的样子，不会从头再演一遍；第五格是回来时镜头从哪里推 */
const acts = (BASE, rows) => {
  const last = {}, start = {}, list = []; let base, name, n = 0;
  for (const [at, set, dur, q, from] of rows) { if (set !== base) { base = set; name = `${set}_${n++}`; last[set] = { ...BASE[set], ...last[set] }; start[name] = { ...last[set], ...from }; } last[set] = { ...last[set], ...q }; list.push({ at, set: name, dur, p: last[set] }); }
  return { start, list };
};

const START = {
  cups: { cx: 200, cy: 150, z: 1, pour: 0, spill: 0 },
  gate: { cx: 200, cy: 150, z: 1.1, go: 0, bow: 0, mood: 0 },
  dining: { cx: 190, cy: 150, z: 0.9, es: 1, ex: 372, en: 0, eh: 0, ep: 0, ks: 1, kx: 236, kf: 1, kn: 0, kc: 0, hx: -40, hs: 0, hk: 0, hf: 1, hc: 0, hn: 0, fall: 0, veil: 0, hz: 0, door: 0, har: 0, eu: -8, quiet: 0 },
  seal: { cx: 200, cy: 150, z: 1.1 },
  people: { cx: 200, cy: 150, z: 1, dark: 0 },
  letter: { cx: 200, cy: 130, z: 1.05, hot: 0, night: 0 },
  silver: { cx: 200, cy: 150, z: 1 },
  hand: { cx: 200, cy: 150, z: 0.9 },
  boast: { cx: 200, cy: 150, z: 1.05 },
  garden: { cx: 230, cy: 150, z: 0.95, x: 360, dir: -1 },
  post: { cx: 200, cy: 130, z: 1, late: 0 },
};
const { start, list } = acts(START, [
  ['酒席上摆着三只金杯', 'cups', 7, { cx: 214, cy: 160, z: 1.2, pour: 1 }],
  ['进宫以来，她一直藏着一件事', 'gate', 7, { cx: 178, cy: 164, z: 1.7 }],
  ['哈曼进来了，坐在王的旁边', 'dining', 7, { hx: 96, hs: 1, cx: 150, cy: 158, z: 1.2 }, { cx: 60, z: 1 }],
  ['拿着王的戒指盖了印', 'seal', 7, { cx: 206, cy: 160, z: 1.3 }],
  ['他不知道，王后也在那封信里', 'dining', 6, { cx: 236, cy: 150, z: 0.92, hc: 1 }, { cx: 120, cy: 165, z: 1.7 }],
  ['亚哈随鲁王喝着酒', 'dining', 6, { cx: 226, cy: 160, z: 2.1, kc: 1 }],
  ['今天他又问了', 'dining', 7, { cx: 304, cy: 160, z: 1.6, kc: 0.3 }],
  ['以斯帖放下杯子', 'dining', 5, { cx: 362, cy: 168, z: 2.7, en: 0.3, eh: 0 }],
  ['她站起来，把一只手按在胸口上', 'dining', 5, { es: 0, ex: 350, en: 0.1, eh: 1, cx: 330, cy: 158, z: 1.5 }],
  ['求王把我的性命赐给我', 'dining', 7, { cx: 340, cy: 154, z: 2.2, en: 0 }],
  ['王正要喝，又把杯子放低', 'dining', 6, { cx: 240, cy: 166, z: 2.7, kc: 0.75 }],
  ['以斯帖吸了一口气', 'dining', 5, { cx: 344, cy: 148, z: 3, en: -0.08 }],
  ['把我的本族赐给我', 'people', 8, { cx: 214, cy: 164, z: 1.35, dark: 0.5 }],
  ['毁灭，杀死，灭绝', 'letter', 7, { cx: 200, cy: 150, z: 1.7, hot: 1 }],
  ['被卖了。哈曼答应过王', 'silver', 7, { cx: 236, cy: 164, z: 1.4 }],
  ['若只是被卖作奴隶和婢女', 'dining', 8, { cx: 300, cy: 156, z: 1.4, eh: 0.4, kc: 0.2 }],
  ['哈曼端着杯子，没有动', 'dining', 5, { cx: 104, cy: 166, z: 2.8, hn: 0 }, { cx: 190, z: 1.6 }],
  ['王把杯子往桌上一顿', 'dining', 7, { ks: 0, kc: -1, kx: 252, cx: 262, cy: 150, z: 1.75 }],
  ['屋里静得听得见灯芯在响', 'dining', 5, { cx: 304, cy: 140, z: 3.1, quiet: 1 }],
  ['以斯帖看见了王的手', 'hand', 6, { cx: 214, cy: 152, z: 1.25 }],
  ['她抬起手，指着离王最近', 'dining', 5, { ep: 1, eh: 0, cx: 226, cy: 152, z: 1.05, kf: -1, quiet: 0 }],
  ['就是这个恶人哈曼', 'dining', 5, { cx: 108, cy: 160, z: 2.3, hn: -0.1 }],
  ['哈曼手里的杯子掉了', 'cups', 6, { spill: 1, pour: 0, cx: 236, cy: 176, z: 1.45 }, { pour: 0, cx: 160, cy: 150, z: 1.2 }],
  ['昨天他还在家里夸口', 'boast', 7, { cx: 206, cy: 158, z: 1.4 }],
  ['王站了起来。他满脸怒气', 'dining', 7, { kx: -84, door: 1, ep: 0, hc: -1, cx: 20, cy: 150, z: 1.15 }, { cx: 200, cy: 150, z: 1.2, kx: 236 }],
  ['外面已经黑了', 'garden', 8, { x: 120, cx: 170, cy: 150, z: 1.3 }],
  ['屋里剩下以斯帖和哈曼', 'dining', 7, { eu: 286, door: 0.12, cx: 214, cy: 146, z: 0.88 }, { kx: -900, eu: 286, cx: 100, z: 1.1 }],
  ['以斯帖的腿撑不住了', 'dining', 6, { es: 1, ex: 378, en: 0.35, cx: 350, cy: 166, z: 1.9 }],
  ['哈曼看出来了，王已经定了', 'dining', 6, { hs: 0, hx: 140, hf: 1, cx: 196, cy: 152, z: 1.35 }, { hf: -1, cx: 90, cy: 156, z: 1.7 }],
  ['就是这个他要杀的犹大女子', 'dining', 5, { cx: 376, cy: 162, z: 2.9, en: 0.05 }],
  ['他跪下来，求她饶他一命', 'dining', 7, { hx: 304, hk: 1, cx: 320, cy: 164, z: 1.6 }],
  ['昨天，王门口的臣仆见了他', 'gate', 6, { bow: 1, go: 1, cx: 190, cy: 158, z: 1.2 }, { bow: 1, go: 1, cx: 220, cy: 150, z: 0.95 }],
  ['他越求越近', 'dining', 6, { fall: 1, hx: 318, ex: 392, en: 0, cx: 344, cy: 176, z: 2 }],
  ['门就在这时候开了', 'dining', 5, { door: 1, kx: -84, kf: 1, cx: -60, cy: 154, z: 1.7 }, { kx: -120, cx: 10, cy: 154, z: 1.2 }],
  ['他竟然还要在宫里', 'dining', 7, { kx: 176, cx: 246, cy: 152, z: 1.15 }],
  ['话一出口，旁边的人', 'dining', 7, { veil: 1, cx: 306, cy: 166, z: 1.8 }],
  ['墙边有一个太监开口了', 'dining', 8, { har: 1, cx: 130, cy: 156, z: 1.6 }],
  ['从窗口就望得见', 'post', 7, { cx: 214, cy: 112, z: 1.5 }],
  ['那是给她堂哥预备的', 'gate', 6, { bow: 0, go: 1, mood: 1, cx: 110, cy: 174, z: 1.9 }, { bow: 0, mood: 1, cx: 170, cy: 160, z: 1.2 }],
  ['王说：「把他挂在上面', 'dining', 5, { cx: 192, cy: 152, z: 2.1 }],
  ['哈曼就死在他为别人预备的木头上', 'post', 8, { late: 1, cx: 200, cy: 130, z: 0.85 }],
  ['三张榻，空了一张', 'dining', 7, { fall: 0, hk: 0, veil: 0, eu: 474, hz: 1, har: 0, kx: 236, ks: 1, kf: 1, cx: 106, cy: 186, z: 1.8 }, { fall: 0, hk: 0, veil: 0, eu: 474, hz: 1, kx: 236, ks: 1, har: 0, door: 0, ex: 372, hc: -1, cx: 200, cy: 150, z: 0.95 }],
  ['以斯帖看着那张空榻', 'dining', 6, { cx: 366, cy: 160, z: 2.3, en: 0.1 }],
  ['可是那封信呢', 'letter', 9, { night: 1, hot: 1, cx: 200, cy: 142, z: 0.8 }, { night: 1, hot: 1, cx: 200, cy: 160, z: 1.9 }],
]);
export const BEATS = list;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...PERSIA_FOLK, ...MORE }), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S, GOLD = '#f0b451';
  /** 这一刻开始了多久；演完了也接着走，来回走的人不会原地踏步 */
  let born = 0; const since = (s, now, B) => { if (s < B.dur - 0.01) born = now - s; return Math.max(0, now - born); };
  /** 很近的一只手，手背朝上搁着，手指朝右。ring 1 戴着戒指、0 只剩一圈浅印子 */
  const bigHand = (x, y, k, { skin = '#a26a44', dark = '#7f4f31', sleeve = '#5f3f8f', trim = GOLD, ring = 0, f = 1 }) => put(x, y, k, () => {
    limb([[-230, 16], [-74, 4]], sleeve, 78); limb([[-66, -34], [-62, 42]], trim, 9); limb([[-52, 3], [-26, 1]], skin, 38); limb([[-22, 0], [2, 0]], skin, 52);
    limb([[-18, -18], [8, -37], [30, -40]], dark, 15); limb([[-18, -18], [8, -38], [30, -42]], skin, 13);
    [[24, -19, 78], [27, -6, 90], [26, 7, 84], [20, 19, 66]].forEach(([u, w, e], i) => { limb([[2, w * 0.9], [u, w], [e, w * 1.25 + 3]], dark, 13.4); limb([[2, w * 0.9], [u, w], [e, w * 1.25 + 1]], skin, 11.6); oval(e + 1, w * 1.25 + 0.6, 3.6, 3.2, '#d9a988'); if (i === 2) { if (ring > 0.5) { limb([[42, w - 5], [43, w + 8]], '#c4822c', 6); limb([[41, w - 5], [42, w + 8]], GOLD, 4); oval(42, w + 1, 9, 8, '#c4822c'); oval(42, w + 0.4, 7.4, 6.4, GOLD); E.lion(43, w + 4.2, 0.13, '#a8691f', '#a8691f'); } else limb([[41, w - 5], [42, w + 8]], '#d9a988', 4.4); } });
  }, 0, f);
  const notice = E.notice;
  /** 坐着或跪着的人，头在哪、歪多少（和 people.js 的算法一样） */
  const headAt = ({ seat, lean = 0, nod = 0 }) => { const q = lean * 0.55 + nod; return [-4 + Math.sin(lean) * 35 + Math.sin(q) * 15, -seat - Math.cos(lean) * 35 - Math.cos(q) * 15, q]; };
  /** 走路时的步子：离要去的地方还远才迈 */
  const walk = (x, to, now) => (Math.abs(x - to) > 3 ? now * 6 : null);
  const all = {
    /** 三只杯子的近景。pour 倒酒；spill 一只倒了，酒流到桌边滴下去 */
    cups({ s, now, p }) {
      const v = cam(p, now); wash(['#2a1c3a', '#4a2f55', '#7a4a66']); lens(v, 0.4, () => { for (const [x, y, r] of [[60, 60, 16], [330, 40, 20], [420, 90, 14], [-60, 50, 18], [180, 24, 12]]) { glow(x, y, r * 4, 0.5); oval(x, y, r * 0.35, r * 0.35, 'rgba(255,226,160,.8)'); } E.swag(-420, -40, -40, 120, '#7a3560', '#5e274c', now); E.swag(440, 820, -40, 120, '#7a3560', '#5e274c', now); });
      lens(v, 1, () => {
        const top = 214; box(-1600, top, 3600, 14, '#9a6240'); box(-1600, top, 3600, 3, '#f0c98a'); box(-1600, top + 14, 3600, 8, '#5f3828'); box(-1600, top + 22, 3600, 900, '#3a2036'); E.span(v, 1, 44, (x) => E.rosette(x, top + 32, 6, '#8a5a6a', '#b07a4a'));
        glow(200, 190, 190, 0.35);
        oval(26, top - 5, 44, 9, '#ecdcb8'); for (const [u, w, c] of [[6, -16, '#c2413c'], [28, -19, '#8f4a7a'], [48, -15, '#e0a040'], [20, -32, '#c2713f'], [38, -31, '#c2413c']]) oval(u, top + w, 12, 11, c);
        const lay = p.spill > 0.02 ? ramp(s, 0.3, 1.1) : 0;
        E.goblet(116, top, 4.4, 1); E.goblet(206, top, 4, 3);
        if (lay > 0) { const q = ramp(s, 0.8, 2.6); oval(lerp(300, 262, q), top + 2, 4 + 62 * q, 2.6, '#8f2338'); limb([[222, top + 2], [222, top + 2 + 13 * ramp(s, 2, 3)]], '#8f2338', 7 * q); if (s > 2.6) for (let n = 0; n < 3; n++) { const u = (((now * 0.7 + n / 3) % 1) + 1) % 1; oval(222, top + 14 + u * u * 120, 3, 4.6, '#b03048'); } }
        put(300, top - 26 * Math.sin(lay * Math.PI) * 0.5 - lay * 10, 4.4, () => E.goblet(0, 0, 1, 0), 1.5 * lay);
        if (p.pour > 0.02) { const q = (((s * 0.42) % 3) + 3) % 3, i = Math.min(2, Math.floor(q)), x = [116, 206, 300][i], on = ramp(q - i, 0.12, 0.25) * (1 - ramp(q - i, 0.75, 0.9)), jx = lerp(i ? [116, 206, 300][i - 1] : x + 60, x, ramp(q - i, 0, 0.14)); put(jx + 74, top - 98, 1.7, () => E.wineJar(0, 0), -1.15); limb([[jx + 100, top - 122], [jx + 200, top - 180]], '#ad7449', 20); limb([[jx + 170, top - 162], [jx + 400, top - 300]], '#d9a0a8', 44); if (on > 0.05) limb([[jx + 6, top - 124], [jx + 1, top - 100], [jx, top - 62]], '#a02c44', 5 * on); }
      });
    },
    /** 朝门。go 0 进宫那天，末底改叮嘱她；bow 臣仆跪哈曼；mood 1 末底改一个人坐在石凳上，傍晚 */
    gate({ now, p, B }) {
      const v = cam(p, now), eve = B.p.mood > 0.5; E.gate(v, now, { time: eve ? 'night' : 'day' });
      lens(v, 1, () => {
        if (eve) { person('mordecai', GATE.bench, 236, { sit: 1, seat: GATE.sitH, nod: 0.25, breath: Math.sin(now * 1.2) * 0.6 }); E.guard(346, 238, { face: -1 }); return; }
        if (B.p.bow > 0.5) { E.guard(352, 236, { face: -1 }); for (const [w, x, y] of [['noble', 20, 236], ['noble2', 78, 246], ['scribe', -36, 250], ['noble', -92, 238]]) E.bowing(w, x, y, 1); for (const [w, x, y] of [['noble2', 306, 252], ['noble', 356, 256]]) E.bowing(w, x, y, 1, { face: -1 }); person('haman', 184, 240, { face: -1, lean: -0.08, nod: -0.12, h1: [18, -46], breath: Math.sin(now) * 0.6 }); return; }
        E.guard(352, 236, { face: -1 }); person('mordecai', 146, 240, { h1: [26, -78 + Math.sin(now * 2) * 2], h2: [36, -58], lean: 0.12, nod: 0.12 }); person('esthergirl', 200, 240, { face: -1, nod: 0.22, h1: [14, -44], h2: [10, -42] });
      });
    },
    /** 王后的小宴厅。左边的门通花园 */
    dining({ s, now, p, B }) {
      const v = cam(p, now), br = Math.sin(now * 1.3) * 0.5; E.dining(v, now, { night: 1, seats: 0 });
      lens(v, 1, () => {
        // 门
        box(-150, 44, 132, 186, '#8f7090'); box(-158, 34, 148, 13, '#a58aa8', 2); box(-134, 62, 100, 166, '#1b2352'); for (let n = 0; n < 9; n++) oval(-128 + RN[n] * 88, 70 + RN[n + 9] * 60, 0.9, 0.9, '#f1ecd8'); box(-134, 196, 100, 32, '#2c3a5c'); E.cypress(-112, 206, 0.8, '#2c4260', '#223350'); E.cypress(-54, 208, 0.66, '#2c4260', '#223350');
        const inDoor = p.kx < -40 && p.kx > -300, king = () => {
          if (p.kx < -300) return; const sit = cl(p.ks * 1.6 - 0.6), c = p.kc, mad = p.kc < -0.5, to = B.p.kx, st = sit < 0.2 ? walk(p.kx, to, now) : null, f = st !== null && Math.abs(p.kx - to) > 3 ? (to > p.kx ? 1 : -1) : p.kf < 0 ? -1 : 1;
          const hh = sit > 0.5 ? [lerp(22, 21, cl(c)), lerp(-44, -80, cl(c)) + Math.sin(now * 1.1) * 0.8] : mad && st === null ? (B.at.startsWith('他竟然') || B.at.startsWith('王说：「把') ? [36, -84 + Math.sin(now * 3)] : [30, -58 + Math.sin(now * 5) * 1.2]) : [17, -46];
          person('ahasuerus', p.kx, sit > 0.5 ? 236 : 242, { sit, seat: 26, face: f, step: st, h1: hh, h2: mad && st === null ? [-14, -44] : null, lean: mad ? 0.12 : 0.02, nod: p.kn, breath: br }); if (sit > 0.5 && c > -0.5) E.goblet(p.kx + f * (hh[0] + 1), 236 + hh[1] + 4, 0.9, 1);
        };
        if (inDoor) king();
        const dw = lerp(50, 9, p.door); for (const e of [-1, 1]) { const a = -84 + e * 50; poly([[a, 62], [a - e * dw, 62], [a - e * dw, 228], [a, 228]], '#7a4a34'); for (const y of [92, 130, 168, 206]) limb([[a - e, y], [a - e * (dw - 1), y]], GOLD, 2.4); }
        // 墙边的太监
        const hx = lerp(166, 128, cl(p.har * 2)); person('eunuch', 474, 233, { face: -1, k: 0.94, h1: [10, -44], h2: [8, -42] }); if (p.veil < 0.02) person('eunuch', p.eu, 233, { face: p.eu < 90 ? 1 : -1, k: 0.94, h1: [10, -44], h2: [8, -42] });
        if (p.har < 0.05 && p.hz < 0.5) person('harbona', hx, 233, { face: 1, k: 0.94, h1: [10, -44], h2: [8, -42] });
        E.couch(DINING.haman - 6, FLOOR, 1, 0, '#4aa3a0'); E.couch(DINING.king + 4, FLOOR, 1.05, 1, '#6a4590'); E.couch(DINING.esther + 6, FLOOR, 1, 1, '#d98a5a', -1);
        const onCouch = p.hs > 0.5 && p.hk < 0.1, fallen = p.fall > 0.02;
        const ham = () => {
          if (p.hz > 0.5) return; const k = ramp(p.hk, 0.72, 1), sit = onCouch ? ramp(p.hs, 0.6, 1) : k, seat = onCouch ? 26 : lerp(26, 15, k), lean = lerp(onCouch ? 0.02 : 0.1 + 0.18 * k, 1.02, p.fall), nod = p.hn + (p.hc < -0.5 && onCouch ? 0.12 : 0), st = k < 0.1 && !onCouch ? walk(p.hx, B.p.hx, now) : null, shake = p.hc < -0.5 || B.at.startsWith('就是这个恶') ? Math.sin(now * 17) * 0.5 : 0;
          const cup = p.hc > 0.4 && onCouch, h1 = cup ? [22, -62 + shake] : k > 0.4 ? [lerp(32, 48, p.fall), lerp(-62 + Math.sin(now * 3) * 2, -30, p.fall)] : B.p.hc < 0 && onCouch ? [20, -66] : null, h2 = k > 0.4 ? [lerp(28, 44, p.fall), lerp(-58 + Math.sin(now * 3) * 2, -27, p.fall)] : B.p.hc < 0 && onCouch ? [16, -62] : null, y = k > 0.4 ? 243 : onCouch ? 236 : 242, X = p.hx + shake;
          person('haman', X, y, { sit, seat, legs: k > 0.5 ? 'cross' : 'front', face: p.hf < 0 ? -1 : 1, lean, nod, step: st, h1, h2, breath: br }); if (cup) E.goblet(X + 23, y - 58 + shake, 0.9, 0);
          if (p.veil > 0.02) { const [ux, uy, q] = headAt({ seat, lean, nod }), t = ramp(p.veil, 0.3, 1), dy = -34 * (1 - t); fade(cl(p.veil * 3), () => put(X + ux, y + uy + dy, 1, () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-14, -16, 0, -16); g.quadraticCurveTo(14, -16, 14, 0); g.quadraticCurveTo(15, 12, 16, 19); g.quadraticCurveTo(7, 25, -3, 21); g.quadraticCurveTo(-11, 23, -16, 16); g.closePath(); g.fillStyle = '#d9d2c0'; g.fill(); for (const [a, b] of [[-6, -9], [3, 2], [9, 11]]) limb([[a, -9], [b, 22]], '#b8ae98', 2); }, q * 0.35)); }
        };
        if (!fallen) { if (!inDoor) king(); if (p.hk < 0.02) ham(); }
        const es = p.es, eye = es > 0.5 ? 26 : 0; { const Y = 236, pt = p.ep, h1 = pt > 0.02 ? [lerp(12, 39, pt), lerp(-60, -84, pt)] : p.eh > 0.05 ? [lerp(10, 9, p.eh), lerp(-44, -72, p.eh)] : fallen ? [10, -66] : B.at.startsWith('以斯帖放下') ? [24, lerp(-58, -40, ramp(s, 0.6, 2.2))] : null; person('estherqueen', p.ex, Y, { face: -1, sit: cl(es * 1.4 - 0.2), seat: eye || 26, nod: p.en, lean: fallen ? -0.22 : p.es > 0.5 && p.en > 0.25 ? 0.12 : 0.02, h1, h2: fallen ? [-8, -34] : null, breath: Math.sin(now * (p.eh > 0.5 ? 2.2 : 1.4)) * 0.7 }); if (B.at.startsWith('以斯帖放下')) E.goblet(p.ex - 25, Y + lerp(-54, -36, ramp(s, 0.6, 2.2)), 0.8, 3); }
        E.table(164, 246, 1.05, p.hz > 0.5 ? 1 : 2); if (p.hk < 0.02 && !fallen) E.table(306, 246, 1.05, 2); else E.table(430, 254, 1.05, 2);
        if (p.hc < -0.5) { if (p.hz > 0.5) oval(120, 256, 26, 3.4, '#8f2338'); put(126, 254, 1, () => E.goblet(0, 0, 0.95, 0), 1.5); }
        if (p.hk >= 0.02 || fallen) ham();
        if (fallen && !inDoor && p.hz < 0.5) king();
        if (p.veil > 0.02 && p.hz < 0.5) person('eunuch', p.hx - 34, 246, { k: 0.98, h1: [lerp(30, 36, p.veil), lerp(-96, -64, p.veil)], h2: [lerp(26, 30, p.veil), lerp(-92, -60, p.veil)], lean: 0.2 });
        if (p.har > 0.05 && p.hz < 0.5) person('harbona', hx - 12, 244, { face: 1, h1: B.p.har > 0.5 && B.at.startsWith('墙边') ? [-32, -82] : [12, -46], nod: 0.06 });
        if (p.quiet > 0.02) for (let n = 0; n < 5; n++) { const u = (((now * 0.5 + n / 5) % 1) + 1) % 1; oval(304 + Math.sin(now * 2 + n * 2) * 5, 128 - u * 34, 1, 1, `rgba(255,214,130,${p.quiet * (1 - u)})`); }
      });
    },
    /** 盖印：哈曼的手握着王的戒指，按在封泥上 */
    seal({ s, now, p }) {
      const v = cam(p, now), dn = ramp(s, 0.7, 1.7), up = ramp(s, 3, 4.4), y = 168 - 58 * (1 - dn) - 74 * up, x = 214 + 40 * up; wash(['#241631', '#4a2c40', '#6d4040']); lens(v, 0.4, () => { for (const x0 of [-80, 130, 350]) E.column(x0, 232, 280, 26, '#6a4a60', '#54394e'); });
      lens(v, 1, () => {
        box(-1600, 206, 3600, 900, '#7d4c34'); box(-1600, 206, 3600, 4, '#d29a62'); for (let n = 0; n < 5; n++) limb([[-900, 224 + n * 15], [1400, 226 + n * 15]], 'rgba(60,30,20,.2)', 2); glow(90, 150, 190, 0.5); S.oil(66, 208, 2, now, 1);
        for (const [x0, y0, r] of [[340, 214, 0.08], [372, 226, -0.05]]) put(x0, y0, 1, () => { box(-46, -12, 92, 24, '#d9c393', 9); oval(-46, 0, 6, 12, '#b89c68'); oval(0, 0, 9, 9, '#8f3f34'); }, r);
        box(104, 178, 196, 44, '#f0e0ba', 16); box(104, 206, 196, 16, '#d2bc8a', 8); oval(106, 200, 10, 22, '#c9b07c'); oval(106, 200, 5, 12, '#a88c5a'); limb([[196, 179], [196, 221]], '#7a4a34', 4); limb([[212, 179], [212, 221]], '#7a4a34', 4);
        oval(204, 194, 27, 17 - 3 * dn, '#8f3f34'); oval(204, 192, 23, 13 - 3 * dn, '#b55a48'); if (up > 0.02) fade(up, () => { oval(204, 191, 16, 8.6, '#93402f'); E.lion(206, 197, 0.34, '#d98a70', '#c2705a'); });
        limb([[x + 260, y - 170], [x + 46, y - 44]], '#7a1f2f', 62); limb([[x + 66, y - 74], [x + 34, y - 22]], GOLD, 10); limb([[x + 34, y - 38], [x + 14, y - 24]], '#94603d', 38); box(x - 30, y - 46, 50, 38, '#94603d', 15); for (let n = 0; n < 4; n++) { limb([[x - 25 + n * 12, y - 14], [x - 23 + n * 12, y - 32]], '#7a4c2f', 2); } limb([[x + 14, y - 14], [x - 12, y - 24]], '#a56e48', 12); limb([[x - 14, y - 8], [x + 4, y - 8]], GOLD, 7); poly([[x - 16, y - 6], [x + 5, y - 6], [x + 8, y + 5], [x - 19, y + 5]], '#c4822c'); box(x - 20, y + 3, 29, 6, GOLD, 2);
      });
    },
    /** 她的族人：住在城里的人家，老的小的，天暗下来 */
    people({ now, p }) {
      const v = cam(p, now), br = (n) => Math.sin(now * 1.2 + n) * 0.6; E.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => {
        E.dim(0.12 + 0.3 * p.dark, '30,14,40'); glow(206, 214, 190, 0.35);
        for (const [w, x, y, f, k, n] of [['man2', 36, 234, 1, 0.94, 0.1], ['woman2', 84, 236, 1, 0.94, 0.2], ['elder', 134, 238, 1, 0.96, 0.25], ['woman', 256, 238, -1, 0.96, 0.25], ['man', 304, 236, -1, 0.98, 0.15], ['woman2', 356, 238, -1, 0.92, 0.1], ['brother', 402, 236, -1, 0.98, 0.1]]) person(w, x, y, { face: f, k, nod: n, breath: br(x), h1: w === 'woman' ? [22, -62] : null, h2: w === 'woman' ? [18, -58] : null });
        limb([[156, 238], [156, 170]], '#8a5a34', 3); person('child', 182, 246, { k: 0.6, face: -1, h1: [22, -62], nod: -0.2 }); person('esthergirl', 222, 246, { k: 0.66, face: 1, h1: [24, -70], nod: -0.2 }); oval(236, 184, 9, 6.5, '#f3e6c4'); oval(230, 181, 4, 4.4, '#b57c55');
      });
    },
    /** 贴在墙上的那封信。hot 三个词变红；night 夜里，墙边有人影走过 */
    letter({ s, now, p, B }) {
      const v = cam(p, now), n = p.night, N = (a, b) => E.mix(a, b, n); wash([N('#c49a6c', '#1a2044'), N('#d0a878', '#2c2f5c'), N('#d8b488', '#3c3a66')]);
      lens(v, 1, () => { E.span(v, 1, 46, (x, i) => { for (let r = -6; r < 9; r++) box(x + (r % 2 ? 23 : 0), r * 24, 42, 20, i % 3 === 0 && r % 2 ? N('#c99f70', '#353663') : N('#d3ac7c', '#30315c'), 2); }); box(-1600, 232, 3600, 800, N('#a87f58', '#252748')); if (n > 0.3) { glow(330, 100, 170, 0.5 * n, '255,170,90'); S.blaze(330, 112, 16, 30, now, n); limb([[330, 146], [330, 112]], '#5a3a2a', 6); } else poly([[-200, -200], [120, -200], [-60, 300], [-400, 300]], 'rgba(60,34,40,.18)'); notice(200, 46, 1.55, { hot: p.hot, old: n > 0.5 }); if (n > 0.3) glow(200, 118, 120, 0.12 * n); });
      lens(v, 1.25, () => { if (n > 0.5) for (const [w, x0, k] of [['shadowm', -160, 1.5], ['shadowc', -96, 0.95]]) person(w, x0 + ((since(s, now, B) * 34) % 900), 292, { k, step: now * 4.4, nod: 0.2, h1: k < 1 ? [-20, -78] : [18, -52] }); });
    },
    /** 哈曼把银子指给王看 */
    silver({ s, now, p }) {
      const v = cam(p, now); E.hall(v, now, { queen: 0, night: 0.4 }); lens(v, 1, () => { person('ahasuerus', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [18, -50], nod: 0.1 }); person('haman', 118, 240, { h1: [36, -58 + Math.sin(now * 1.8) * 3], h2: [-12, -44], lean: 0.14 }); for (let r = 0; r < 5; r++) for (let n = 0; n < 6 - r; n++) { const x = 168 + n * 17 + r * 8.5, y = 246 - r * 10; if (ramp(s, 0.2 + r * 0.35, 0.7 + r * 0.35) < 0.5) continue; poly([[x, y], [x + 3, y - 9], [x + 14, y - 9], [x + 17, y]], '#cdd6de'); poly([[x + 11, y], [x + 11, y - 9], [x + 14, y - 9], [x + 17, y]], '#97a5b2'); limb([[x + 4, y - 8.6], [x + 13, y - 8.6]], '#f4f8fa', 1.4); } glow(212, 220, 70, 0.3, '220,232,244'); for (let n = 0; n < 4; n++) { const a = Math.max(0, Math.sin(now * 2 + n * 1.7)); const x = 180 + n * 21, y = 236 - (n % 3) * 12; limb([[x - 4 * a, y], [x + 4 * a, y]], '#ffffff', 1.4 * a + 0.1); limb([[x, y - 4 * a], [x, y + 4 * a]], '#ffffff', 1.4 * a + 0.1); } });
    },
    /** 王的手按在桌上，戴戒指的地方空着 */
    hand({ now, p }) {
      const v = cam(p, now); wash(['#2a1c3a', '#4a2f55', '#6d4460'], -100, 180); lens(v, 0.5, () => { glow(330, 30, 120, 0.6); glow(20, 50, 90, 0.4); });
      lens(v, 1, () => { poly([[-900, 104], [1300, 104], [1700, 900], [-1300, 900]], '#8f5a3c'); limb([[-900, 104], [1300, 104]], '#f0c98a', 4); for (let n = 0; n < 6; n++) limb([[-900, 128 + n * 26], [1400, 124 + n * 28]], 'rgba(70,36,26,.2)', 2.4); glow(250, 160, 190, 0.35); for (const [x, y, r] of [[318, 146, 5], [340, 166, 3.4], [306, 206, 4], [336, 200, 6], [356, 184, 3]]) oval(x, y, r * 1.5, r * 0.8, '#9a2a40'); E.goblet(372, 150, 4, 1); oval(196, 186, 100, 24, 'rgba(50,24,24,.3)'); bigHand(184, 166, 1.25, { ring: 0 }); });
    },
    /** 昨天在家里：哈曼对着妻子和朋友夸口 */
    boast({ now, p }) {
      const v = cam(p, now); E.hamanRoom(v, now, 0);
      lens(v, 1, () => { E.couch(80, FLOOR, 1, 1, '#a83f3c'); person('zeresh', 88, 236, { sit: 1, seat: 26, h1: [26, -52] }); E.couch(342, FLOOR, 1, 1, '#a83f3c', -1); person('noble', 334, 236, { face: -1, sit: 1, seat: 26, h1: [24, -66 + Math.sin(now * 2) * 3] }); E.goblet(309, 174 + Math.sin(now * 2) * 3, 0.9, 0); const q = Math.sin(now * 1.7) * 4; person('haman', 200, 242, { face: 1, lean: -0.12, nod: -0.14, h1: [34, -94 + q], h2: [-30, -86 - q] }); E.goblet(235, 154 + q, 0.95, 1); E.table(276, 248, 1, 2); person('noble2', 150, 246, { h1: [18, -72 - q * 0.5], h2: [24, -70 + q * 0.5], nod: -0.06 }); });
    },
    /** 花园里，王走过去又走回来 */
    garden({ s, now, p, B }) {
      const v = cam({ ...p, cx: p.cx + 0 }, now); E.garden(v, now, { time: 'night', lit: 1 });
      lens(v, 1, () => { const t = since(s, now, B), w = Math.max(0, t - 3.4) % 8, back = t > 3.4 && w < 4, x = t < 3.4 ? 330 - (t / 3.4) * 200 : back ? 130 + (w / 4) * 110 : 240 - ((w - 4) / 4) * 110; person('ahasuerus', x, 246, { face: back ? 1 : -1, lean: 0.2, nod: 0.25, step: now * 6.4, h1: [14, -42], h2: [12, -46] }); for (let n = 0; n < 5; n++) { const u = (((now * 0.22 + n / 5) % 1) + 1) % 1; oval(60 + n * 74 + Math.sin(now + n) * 16, 120 + u * 120, 2.6, 1.4, `rgba(240,190,170,${Math.sin(u * Math.PI)})`, now + n); } });
    },
    /** 窗外：一片屋顶，后面立着一根很高的木头。late 天黑下去 */
    post({ now, p }) {
      const v = cam(p, now), l = p.late; S.sky('night', v, now, { hills: ['#2f3264', '#262a58'], sun: [250, 74, 19] });
      lens(v, 0.6, () => { limb([[232, 220], [232, 30]], '#0c0c22', 5); for (const [x, k] of [[60, 1], [130, 1.2], [206, 1], [262, 1.25], [330, 1], [400, 1.15], [-20, 1.2], [-100, 1], [480, 1], [560, 1.2]]) S.house(x, 236, k, (x * 7) % 3 ? 0.8 * (0.4 + l * 0.6) : 0, '#423c6a', '#343058'); });
      E.dim(0.38 * l, '12,12,44');
      lens(v, 1, () => { const c = '#33203c', d = '#4a2f50'; box(-1600, -900, 1650, 2400, c); box(352, -900, 1650, 2400, c); box(-1600, -900, 3600, 892, c); box(-1600, 236, 3600, 1200, c); box(40, -16, 12, 256, d); box(348, -16, 12, 256, d); box(40, -18, 320, 12, d); box(30, 232, 340, 12, '#6a4660', 2); E.swag(44, 356, -8, 52, '#7a3560', '#5e274c', now); if (l > 0.02) { person('shadowk', 306, 292, { k: 1.25, face: -1, nod: 0.22 * l }); const [ux, uy, q] = headAt({ seat: 47, nod: 0.22 * l }); put(306, 292, 1.25, () => put(ux + 4, uy, 1, () => oval(4, -13, 2.4, 2.4, '#141430'), q), 0, -1); } });
    },
  };
  return Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((n) => [n, all[n.split('_')[0]]]));
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start, sets }, opt);
