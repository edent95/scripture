// 《撒母耳记下》第 7 章，「讲成故事」的写法：大卫想给上帝建一座房子，拿单说好；夜里话反过来了，是上帝要给大卫立一个家。大卫坐在约柜前面，最后把摆好的木头留给后来的人。
// 人是平涂的（people.js），长相与布景在 bible-stage.js，会幕和约柜在 shiloh-stage.js。上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { shilohStage } from './shiloh-stage.js';
import { DAVID_FOLK, HALL, davidStage } from './david-stage.js';

const MORE = {
  heir: { ...FOLK.davidking, hair: '#3a231b', beard: '#3a231b', cloth: '#8f3f6a', top: '#8f3f6a', shade: '#6d2e50', sash: '#f4cf7d' },
  heir2: { ...FOLK.davidking, hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#3f7f6a', top: '#3f7f6a', shade: '#2e6050', sash: '#f4cf7d' }, heir3: { ...FOLK.davidking, hair: '#4a2a1e', beard: '#4a2a1e', cloth: '#b8733a', top: '#b8733a', shade: '#93592a', sash: '#f4cf7d' },
  slave: { ...FOLK.servant, top: '#b5a27c', cloth: '#c9b48a', shade: '#a6916a', sash: '#8a6a42' }, slave2: { ...FOLK.servant, top: '#a67c51', cloth: '#b98a5a', shade: '#936b40', sash: '#6b4a30', hair: '#3a231b' }, lev: { ...FOLK.servant, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#3f6aa8', turban: '#e9dcc0' },
};

const room = { cx: 200, cy: 142, z: 0.95, dark: 0, nat: -120, point: 0, ask: 0, wood: 0, dav: 0 };
const START = {
  room, plan: { ...room, dark: 0.75, nat: -214, z: 1.1 }, morn: { ...room, nat: 92, wood: 1, dav: 2, z: 1.1 }, stack: { ...room, dark: 0.75, nat: -214, wood: 1, dav: 3, z: 1.1 },
  wind: { cx: 200, cy: 136, z: 1, dav: 0, x: 0, light: 0 }, turned: { cx: 180, cy: 136, z: 1, dav: 0, x: 0, light: 0 }, goin: { cx: 230, cy: 140, z: 1, dav: 1, x: 300, light: 0 }, out: { cx: 190, cy: 140, z: 1.2, dav: 2, x: 176, light: 0 },
  nathan: { cx: 200, cy: 150, z: 1.1, up: 0, beam: 0 }, nathan2: { cx: 200, cy: 140, z: 1, up: 1, beam: 0.6 },
  wild: { cx: 200, cy: 138, z: 0.95, x: 0 }, camped: { cx: 200, cy: 130, z: 1.1, night: 0, up: 0 }, camped2: { cx: 200, cy: 130, z: 1.6, night: 1, up: 1 },
  pasture: { cx: 200, cy: 146, z: 1, beam: 0 }, alone: { cx: 90, cy: 140, z: 1, x: 40 },
  plant: { cx: 200, cy: 180, z: 1.3, grow: 0 },
  line: { cx: 110, cy: 146, z: 1.2, n: 0, dim: 0 },
  temple: { cx: 200, cy: 134, z: 0.9, b: 0, kneel: 0, beam: 0 }, sorry: { cx: 150, cy: 150, z: 1.4, b: 1, kneel: 1, beam: 0 },
  walk: { cx: 90, cy: 140, z: 1, x: 40 },
  tentin: { cx: 200, cy: 140, z: 0.95, sit: 0, x: 40, lift: 0, bow: 0 }, pray: { cx: 200, cy: 140, z: 1.1, sit: 1, x: 150, lift: 0, bow: 0 },
  egypt: { cx: 200, cy: 140, z: 0.95 }, leave: { cx: 120, cy: 140, z: 0.95, x: 0 },
  ruin: { cx: 200, cy: 130, z: 0.95 },
};
export const BEATS = chain(START, [
  ['夜里再也没有人跑来报信', 'wind', 7, { cx: 250, cy: 126, z: 1.15 }],
  ['大卫住在新房子里', 'room', 6, { cx: 236, cy: 140, z: 1.15 }],
  ['可是他听得见风', 'wind', 8, { cx: 118, cy: 160, z: 1.7 }],
  ['有个先知叫拿单', 'room', 7, { cx: 246, cy: 150, z: 1.35, nat: 214 }],
  ['你看，我住在香柏木的房子里', 'room', 7, { cx: 232, cy: 134, z: 1.55, point: 1 }],
  ['凡你心里想的', 'room', 6, { cx: 232, cy: 156, z: 2, point: 0, ask: 1 }],
  ['大卫找来几块造房子剩下的', 'plan', 9, { cx: 158, cy: 184, z: 1.85, wood: 1 }],
  ['拿单刚躺下', 'nathan', 7, { cx: 185, cy: 160, z: 1.4, beam: 0.6 }],
  ['拿单坐了起来', 'nathan', 7, { cx: 190, cy: 150, z: 1.7, up: 1, beam: 0.7 }],
  ['从领以色列人出埃及那天算起', 'wild', 8, { cx: 230, cy: 142, z: 1.15, x: 60 }],
  ['他们停下来，帐篷就搭起来', 'camped', 8, { cx: 200, cy: 142, z: 1, up: 1 }],
  ['你们为什么不给我建一座', 'camped2', 8, { cx: 200, cy: 134, z: 0.8 }],
  ['我从草场，从羊群后面', 'pasture', 8, { cx: 200, cy: 144, z: 1.1 }],
  ['从前有个孩子，天天跟在', 'pasture', 7, { cx: 138, cy: 166, z: 1.9, beam: 0.6 }],
  ['在山洞里，在旷野里', 'alone', 8, { cx: 220, cy: 138, z: 1.15, x: 200 }],
  ['像把一棵树栽进地里', 'plant', 9, { cx: 200, cy: 160, z: 0.95, grow: 1 }],
  ['拿单还在等', 'nathan2', 6, { cx: 190, cy: 142, z: 1.5 }],
  ['耶和华要为你建立一座房子', 'turned', 7, { cx: 250, cy: 128, z: 1.1, light: 1 }],
  ['拿单把这句话又想了一遍', 'nathan2', 7, { cx: 190, cy: 146, z: 2.3, beam: 1 }],
  ['说一个王的家', 'line', 7, { cx: 130, cy: 142, z: 1, n: 0.4 }],
  ['有一天他也会死', 'line', 7, { cx: 78, cy: 156, z: 2, dim: 1 }],
  ['我要使你的后代', 'line', 8, { cx: 215, cy: 138, z: 1.15, n: 4, dim: 0.5 }],
  ['会有那么一座房子的', 'temple', 9, { cx: 225, cy: 134, z: 1.05, b: 1 }],
  ['他若做错了事', 'sorry', 7, { cx: 118, cy: 172, z: 2 }],
  ['不会从他那里收回', 'sorry', 7, { cx: 150, cy: 142, z: 1.25, beam: 1 }],
  ['必在你面前永远稳固', 'line', 8, { cx: 250, cy: 130, z: 0.9, n: 7 }],
  ['拿单又往王的房子走去', 'walk', 7, { cx: 215, cy: 140, z: 1.2, x: 190 }],
  ['那几块木头还摆在地上', 'morn', 7, { cx: 176, cy: 152, z: 1.4 }],
  ['低头看着那些木头', 'morn', 7, { cx: 222, cy: 184, z: 2 }],
  ['走进那座帐篷', 'goin', 7, { cx: 180, cy: 144, z: 1.25, x: 150 }],
  ['他在耶和华面前坐了下来', 'tentin', 8, { cx: 200, cy: 142, z: 1.1, sit: 1, x: 150 }],
  ['主耶和华啊，我是谁', 'pray', 7, { cx: 158, cy: 172, z: 2, bow: 1 }],
  ['好长的一段路', 'pray', 7, { cx: 205, cy: 136, z: 0.85, bow: 0.4 }],
  ['大卫会弹琴，会写诗', 'pray', 7, { cx: 128, cy: 190, z: 2.2, bow: 0.6 }],
  ['灯火照在金色的翅膀上', 'pray', 7, { cx: 272, cy: 152, z: 2, bow: 0, lift: 0.3 }],
  ['以色列人从前在埃及', 'egypt', 8, { cx: 205, cy: 142, z: 1.2 }],
  ['你也作了他们的上帝', 'leave', 8, { cx: 240, cy: 134, z: 0.9, x: 110 }],
  ['香柏木的事，他一个字也没有', 'pray', 7, { cx: 165, cy: 158, z: 1.7, lift: 0.6 }],
  ['大卫出来的时候', 'out', 7, { cx: 165, cy: 140, z: 1.35 }],
  ['把地上的木头都捡了起来', 'stack', 9, { cx: 128, cy: 186, z: 1.9, wood: 0, dav: 3 }],
  ['那扫罗的家呢', 'ruin', 9, { cx: 235, cy: 138, z: 1.25 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), H = shilohStage(S), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, ridge, sky, above, sheep, jar, house, bush, rock, palm, oil, staff, tent, tree } = S;
  const last = {}; const gait = (id, x, q = 0.13) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * q : null; };
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0, tone = 0) => { const c = tone || COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, tone || SKINS[n % 3]); if (!tone) oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, tone = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0, tone); } };
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  /** 一面石头墙，带垛口。cracks 石缝 */
  const rampart = (x0, x1, top, bot, c = '#d3b586', d = '#b3946a') => { box(x0, top, x1 - x0, bot - top, c); for (let x = x0; x < x1 - 4; x += 26) box(x, top - 11, 15, 12, c); box(x0, top + 3, x1 - x0, 4, d); const n1 = Math.min(90, Math.round(((x1 - x0) * (bot - top)) / 700)); for (let n = 0; n < n1; n++) box(x0 + 4 + RN[n + 30] * (x1 - x0 - 30), top + 13 + RN[n + 130] * Math.max(0, bot - top - 20), 20, 2.6, 'rgba(96,68,42,.22)', 1); };
  /** 王宫门口（david-stage 的 front），整座往右挪 dx */
  const frontAt = (v, dx, now, o) => D.front({ ...v, cx: v.cx - dx }, now, o);
  /** 大卫给约柜搭的帐篷：素色细麻布，一道蓝边；wind 风有多大，lit 里面有灯，open 门帘掀开露出约柜 */
  const arkTent = (x, y, k, now, { lit = 0, wind = 0.4, open = 0, night = 0 } = {}) => put(x, y, k, () => {
    const c = night ? '#8f8aa6' : '#e9dcbe', d = night ? '#6f6a8a' : '#cbb994', w = (n) => Math.sin(now * 3.1 + n * 1.3) * 3.4 * wind; if (lit) glow(0, -40, 130, 0.55 * lit, '255,206,130');
    for (const u of [-66, 66]) limb([[u, -52], [u * 1.42, 2]], night ? '#5a4a5c' : '#a8875a', 1.6); poly([[-66, 0], [-66, -56], [0, -88], [66, -56], [66, 0]], c);
    poly([[-66, 0], [-66 + w(1), -28], [-66, -56], [-40, -69], [-42 + w(2), -30], [-40, 0]], d); poly([[40, 0], [42 + w(3), -30], [40, -69], [66, -56], [66 + w(4), -28], [66, 0]], d);
    const o = lerp(3, 22, open); poly([[-o, 0], [-o, -54], [0, -62], [o, -54], [o, 0]], lit ? '#f6c878' : night ? '#2a2444' : '#5a4440'); if (open > 0.3) H.ark(0, -4, 0.42, { shine: 0.4, pole: 50 });
    for (const f of [-1, 1]) poly([[f * o, -56], [f * (o + 9), -60], [f * (o + 11) + w(5), -26], [f * (o + 7) + w(6) * 1.4, 0], [f * o + w(6), 0]], night ? '#4a5c94' : '#4f78b4');
    limb([[-70, -54], [0, -89], [70, -54]], night ? '#56689c' : '#4f78b4', 4); for (let n = 0; n < 9; n++) { const u = -64 + n * 16, yy = -54 - (1 - Math.abs(u) / 66) * 33; if (Math.abs(u) > 1) limb([[u, yy + 3], [u + w(n) * 0.6, yy + 10]], '#e0a94c', 1.8); } limb([[0, -88], [0, -98]], '#a8742e', 3);
  });
  /** 山脊上的城，远看：k = 1 时宽 260，底在 (x, y) */
  const cityFar = (x, y, k, { lit = 0, c = '#d3b586', d = '#b3946a' } = {}) => put(x, y, k, () => {
    for (const [u, v, w, h] of [[-96, -40, 34, 26], [-62, -48, 30, 30], [-34, -44, 34, 36], [4, -50, 36, 40], [44, -44, 30, 30], [74, -40, 30, 24], [-16, -70, 28, 26], [22, -72, 24, 24]]) { box(u, v - h, w, h + 14, c); box(u - 2, v - h - 4, w + 4, 5, d); box(u + w * 0.35, v - h + 8, 7, 8, lit && RN[Math.abs(u)] > 0.35 ? '#ffd28a' : '#6a4c3a'); }
    rampart(-126, 126, -42, -4, c, d); for (const u of [-126, 0, 112]) { box(u - 4, -56, 22, 54, d); box(u - 7, -62, 28, 8, c); }
  });
  /** 地上摆的香柏木：一座小房子的样子。w 摆了多少（0–1），每块从旁边的一堆里过来；堆在 (58, 256) */
  const PIECES = [[176, 246, 26, 8, 0], [214, 246, 26, 8, 0], [160, 240, 8, 30, 1], [232, 240, 8, 30, 1], [178, 236, 8, 24, 1], [214, 236, 8, 24, 1], [196, 212, 84, 8, 0], [196, 203, 60, 7, 0]];
  const blocks = (w) => PIECES.forEach(([x, y, a, b], i) => { const u = cl(w * 9 - i), sx = 58 + (i % 2) * 7, sy = 256 - Math.floor(i / 2) * 9, hop = Math.sin(Math.PI * u) * 16; put(lerp(sx, x - 16, u), lerp(sy, y + 12, u) - hop, 1, () => { box(-a / 2, -b, a, b, '#c9804a', 1.6); box(-a / 2, -b, a, 2.4, '#e6a86c', 1); limb([[a / 2 - 1.4, -b + 1], [a / 2 - 1.4, -1]], '#8f5530', 1.6); }, (1 - u) * (b > a ? Math.PI / 2 : 0)); });

  const SETS = {
    /** 夜里：香柏木的房子和旁边的帐篷。dav 1 大卫走过来、2 站在外面；light 光从帐篷移到房子上 */
    wind({ now, p }) {
      const v = cam(p, now), eve = p.dav > 0.5, n = eve ? 0 : 1, L = p.light; frontAt(v, 200, now, { time: eve ? (p.dav > 1.5 ? 'dusk' : 'dawn') : 'night', open: 0 });
      lens(v, 1, () => {
        if (L > 0.01) { above(410, 236, L, now); for (const x of [346, 474]) limb([[x, 74], [x, 222]], `rgba(255,232,180,${0.5 * L})`, 3); limb([[214, 27], [616, 27]], `rgba(255,232,180,${0.8 * L})`, 3); }
        arkTent(116, 246, 1.25, now, { lit: 0.9, night: n, open: 0.45, wind: 1.3 }); for (let k = 0; k < 4; k++) { const u = (((now * 0.32 + k / 4) % 1) + 1) % 1, x = -60 + u * 420, y = 120 + k * 26; limb([[x, y], [x + 26, y - 3], [x + 46, y + 2]], `rgba(230,236,255,${0.3 * Math.sin(Math.PI * u)})`, 1.6); }
        if (p.dav > 0.5) { const x = p.x, stop = p.dav > 1.5; person('davidking', x + (stop ? 24 : 0), 254, { face: -1, step: stop ? null : gait('wd', x), nod: stop ? -0.1 : 0.2, h1: [14, -44], breath: Math.sin(now * 1.2) * 0.6 }); } });
    },
    /** 香柏木的屋子。dav 0 坐着 1 … 2 站着听 3 收拾；wood 地上的木头摆了多少 */
    room({ now, p }) {
      const v = cam(p, now), n = p.dark > 0.5, time = n ? 'night' : 'day'; D.hall(v, now, { time, lamps: 0 });
      lens(v, 1, () => { const m = p.dav; D.outlook(g, 118, 66, 48, 56, time, () => { box(110, 112, 64, 14, n ? '#2c3158' : '#d0b585'); arkTent(142, 119, 0.36, now, { lit: n ? 0.9 : 0, night: n, wind: 1.3 }); }); if (n) { D.lampstand(24, 238, 92, now); glow(110, 200, 120, 0.3, '255,196,120'); }
        if (n || p.wood > 0.01) blocks(p.wood); const mv = p.wood > 0.02 && p.wood < 0.985, sw = mv ? Math.sin(now * 3) : 0;
        if (n) person('davidking', 112, 244, { sit: 1, seat: 18, lean: 0.34 + 0.08 * sw, nod: 0.34, h1: [38 + 5 * sw, -26 + 4 * sw], h2: [28, -24], breath: Math.sin(now * 1.2) * 0.5 });
        else if (m > 1.5) person('davidking', 252, 244, { face: -1, nod: 0.36, h1: [14, -44], breath: Math.sin(now * 1.2) * 0.6 });
        else { const pt = p.point; person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, nod: -0.08 * pt, h1: [lerp(26, 35, pt), lerp(-46, -86, pt)], h2: [22, -42], breath: Math.sin(now * 1.3) * 0.5 }); }
        const x = p.nat; if (x > -150) person('nathan', x, 242, { face: 1, step: gait('rn', x), nod: m > 1.5 ? 0.1 : p.point > 0.4 ? -0.12 : 0.04, h1: p.ask > 0.3 ? [30, -62] : m > 1.5 ? [24, -58 + Math.sin(now * 1.6) * 3] : [14, -46], h2: [10, -42], breath: Math.sin(now * 1.2 + 1) * 0.5 }); });
    },
    /** 拿单的屋子，夜里 */
    nathan({ now, p }) {
      const v = cam(p, now), u = p.up; lens(v, 1, () => { box(-1600, -900, 3600, 1122, '#3a3454'); for (let n = 0; n < 40; n++) box(-420 + RN[n] * 1240, -60 + RN[n + 50] * 270, 28, 3, 'rgba(16,12,38,.28)', 1); box(-1600, 220, 3600, 1000, '#2a2642'); box(292, 50, 58, 62, '#231f3a', 3); box(298, 56, 46, 50, '#1a2350'); oval(330, 72, 6, 6, '#f1ecd8'); for (let n = 0; n < 7; n++) oval(300 + RN[n] * 42, 60 + RN[n + 9] * 42, 0.8, 0.8, '#e6e2ff'); jar(60, 220, 0.9, '#6a4a4c'); box(20, 116, 66, 6, '#241f3a', 1); jar(40, 116, 0.6, '#6a4a4c'); staff(100, 220, 84);
        box(130, 202, 132, 10, '#5a4a5a', 3); for (const x of [138, 254]) box(x - 4, 208, 8, 16, '#463a4a'); above(186, 210, p.beam, now);
        if (u < 0.5) put(182, 200, 1.15, () => { oval(-34, -4, 13, 5, '#8f8aa6'); oval(-34, -13, 10.4, 10, '#aca8a4'); oval(-31, -12, 7.8, 8, '#8f6048'); poly([[-31, -7], [-22, -9], [-14, -1], [-28, 1]], '#b8b0a4'); const b = Math.sin(now * 1.1) * 1.2; poly([[-24, 1], [-20, -14], [-6, -19 - b], [14, -17 - b], [40, -12], [62, -10], [66, 1]], '#5f6a5c'); limb([[-22, -3], [-19, -13], [-6, -18 - b]], '#a8a48a', 2.2); });
        else { person('nathan', 184, 222, { sit: 1, seat: 24, nod: 0.02 - 0.2 * p.beam, lean: 0.04, h1: [24, -40], h2: [18, -36], breath: Math.sin(now * 1.6) * 0.9 }); poly([[214, 202], [222, 192], [246, 190], [262, 202], [262, 208], [214, 208]], '#5f6a5c'); } });
    },
    /** 旷野：百姓走，约柜和拆下来的帐篷跟着走 */
    wild({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 34, 15], hills: ['#c9a27c', '#b88f68'] });
      lens(v, 1, () => { ridge(214, 10, '#d3ae7c', 0.011, 2); flat(224, '#dcbb88'); const x = p.x; crowd(x - 520, x + 560, 230, 1.7, now, { rows: 3, gap: 19, bob: 0.5 }); for (const [o, k] of [[-190, 1], [-290, 0.95]]) S.donkey(x + 160 + o, 252, k, now, { load: 1, go: 1 });
        const lx = x + 146; limb([[lx - 116, 172], [lx - 12, 172]], '#8a5a34', 4); poly([[lx - 104, 170], [lx - 24, 170], [lx - 28, 190], [lx - 100, 190]], '#8a4a3c'); poly([[lx - 104, 170], [lx - 24, 170], [lx - 26, 178], [lx - 102, 178]], '#a85a48'); for (const o of [-112, -14]) person('servant', lx + o, 252, { step: now * 5 + o, h1: [4, -78] });
        H.carried(x + 260, 252, now, { shine: 0.5, cover: 1, who: ['lev', 'lev', 'servant', 'servant'] }); S.dust(250, now, 0.14); });
    },
    /** 停下来，帐幕搭起来；夜里四周都是百姓的帐篷 */
    camped({ now, p }) {
      const v = cam(p, now), n = p.night, u = p.up; sky(n ? 'night' : 'dusk', v, now, { sun: n ? [92, 32, 11] : [80, 128, 15], hills: n ? ['#2c3160', '#232650'] : ['#8f6a78', '#7a566a'] });
      lens(v, 0.8, () => { flat(204, n ? '#3a3c66' : '#b98a68'); for (let i = 0; i < 16; i++) { const x = -330 + i * 72; if (Math.abs(x - 200) > 90) tent(x, 210 + (i % 3) * 5, 0.34, n || i % 2 ? 0.8 : 0, n ? '#38304e' : '#5a4448', n ? '#2a2440' : '#43333a'); } });
      lens(v, 1, () => { flat(222, n ? '#34345a' : '#c49a72'); if (u < 0.985) { g.save(); g.beginPath(); g.rect(-200, 240 - 240 * u, 900, 300); g.clip(); } put(0, 236 * (1 - u) * 0.35, 1, () => H.tabernacle(200, 236, 0.92, { now, open: 0.7, lit: 0.8, night: n })); if (u < 0.985) g.restore();
        for (const [who, x, f] of [['lev', 56, 1], ['servant', 26, 1], ['lev', 348, -1], ['servant', 380, -1]]) { const w = u < 0.97 ? Math.sin(now * 4 + x) * 6 : 0; person(who, x, 244, { face: f, lean: u < 0.97 ? -0.18 : 0, h1: u < 0.97 ? [32, -78 + w] : [12, -44], h2: u < 0.97 ? [24, -66 + w] : undefined }); if (u < 0.97) limb([[x + f * 30, 168 + w], [200 - f * 80, 236 - 130 * u]], '#d8c9a8', 1.8); }
        if (n) for (const [x, y] of [[-60, 262], [452, 260]]) blaze(x, y, 16, 20, now + x); });
    },
    /** 草场上，跟在羊后面的孩子 */
    pasture({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 36, 14], hills: ['#9aa88e', '#869a6c'] });
      lens(v, 1, () => { ridge(218, 14, '#9fae66', 0.009, 1.2); flat(228, '#8a9c56'); for (let n = 0; n < 80; n++) { const x = -420 + RN[n] * 1300, y = 226 + RN[n + 90] * 60, w = Math.sin(now * 1.6 + x * 0.04) * 3; limb([[x, y], [x + w, y - 7]], '#7a8c4a', 1.6); } above(140, 234, p.beam, now); for (const [n, x, y, k] of [[0, 196, 232, 1], [1, 232, 246, 1.1], [2, 262, 230, 0.95], [3, 296, 244, 1.05], [4, 330, 232, 1], [5, 368, 246, 1.05], [6, 184, 250, 1.1]]) sheep(x + Math.sin(now * 0.5 + n) * 4, y - Math.abs(Math.sin(now * 4 + n)) * 1.4, k, now + n, '#f2ead9', 1, n % 3 ? 0.1 : 0.8); person('davidboy', 134 + Math.sin(now * 0.5) * 4, 238, { k: 0.86, step: now * 2.4, h1: [18, -52] }); staff(150 + Math.sin(now * 0.5) * 4, 240, 82, 1); });
    },
    /** 旷野里只剩他一个人，光跟着他 */
    alone({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2c3160', '#232650'] }); const x = p.x; lens(v, 1, () => { poly([[-1500, 400], [-1500, -200], [-120, -200], [-60, 40], [-30, 130], [30, 226], [60, 400]], '#3a3556'); poly([[-150, 226], [-140, 160], [-96, 130], [-52, 160], [-40, 226]], '#15132c'); flat(222, '#3d3c60'); for (const [u, k] of [[110, 0.9], [330, 1.3], [430, 1], [270, 0.6]]) rock(u, 226, k, '#5a5478', '#48426a'); bush(380, 230, 0.8, '#2c3a5c'); above(x, 236, 0.75, now, '214,226,255'); oval(x, 242, 60, 6, 'rgba(214,226,255,.16)'); person('david', x, 240, { step: gait('al', x), nod: 0.14, h1: [18, -46] }); });
    },
    /** 栽一棵树：地底下的根也看得见 */
    plant({ now, p }) {
      const v = cam(p, now), q = p.grow; sky('dawn', v, now, { sun: [80, 112, 14], hills: ['#9a8a8c', '#8a7a78'] });
      lens(v, 1, () => { for (const [x, k, t] of [[60, 0.9, 0.35], [330, 1, 0.5], [396, 0.85, 0.62], [-10, 0.8, 0.7], [470, 1, 0.75]]) { const h = cl((q - t) * 5); if (h > 0.02) put(0, (1 - h) * 60, 1, () => house(x, 192, k, 1)); } flat(190, '#7f8f56'); flat(200, '#7a5642'); flat(262, '#64463a'); for (let n = 0; n < 24; n++) oval(-160 + RN[n] * 720, 210 + RN[n + 30] * 70, 6, 3, 'rgba(40,24,20,.22)');
        const h = lerp(16, 104, q); for (const [a, b, c, w] of [[-14, 26, -46, 4.6], [14, 28, 50, 4.6], [-4, 40, -20, 4], [6, 42, 24, 4], [-30, 18, -92, 3], [32, 18, 96, 3]]) { const t = cl(q * 1.3); g.beginPath(); g.moveTo(200, 192); g.quadraticCurveTo(200 + a * t, 192 + b * t, 200 + c * t, 192 + (b + 16) * t); g.strokeStyle = '#c9986a'; g.lineWidth = w * (0.4 + 0.6 * q); g.lineCap = 'round'; g.stroke(); }
        g.beginPath(); g.moveTo(200 - 2 - 6 * q, 193); g.quadraticCurveTo(199 - 3 * q, 192 - h * 0.5, 198, 192 - h); g.lineTo(202, 192 - h); g.quadraticCurveTo(201 + 3 * q, 192 - h * 0.5, 202 + 6 * q, 193); g.closePath(); g.fillStyle = '#6b4a36'; g.fill(); const w = Math.sin(now * 1.1) * 2; for (const [u, y, r, c] of [[-26, 4, 24, '#4f7a4a'], [27, 2, 24, '#4f7a4a'], [0, -14, 30, '#5f8f56'], [-15, -4, 22, '#5f8f56'], [16, -6, 22, '#6fa062']]) oval(200 + u * q * 1.15 + w * q, 192 - h + y * q, 4 + r * q * 1.1, 4 + r * q, c); above(200, 190, 0.35 * q, now);
        if (q > 0.5) { const t = cl((q - 0.5) * 3); person('man', lerp(420, 268, t), 196, { k: 0.52, face: -1, step: gait('pm', t * 60, 0.3) }); person('woman', lerp(440, 288, t), 196, { k: 0.5, face: -1, step: gait('pw', t * 60, 0.3) }); person('child', lerp(-40, 148, t), 196, { k: 0.34, step: gait('pc', t * 60, 0.3) }); } });
    },
    /** 一代接一代：每个人手里一盏灯，一盏点着下一盏 */
    line({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [340, 116, 15], hills: null }); lens(v, 0.4, () => ridge(196, 20, '#7a566e', 0.01, 2));
      lens(v, 1, () => { flat(210, '#6b4a60'); poly([[-1500, 420], [-1500, 232], [40, 230], [240, 206], [520, 186], [900, 180], [900, 192], [560, 202], [300, 236], [140, 270], [-1500, 300]], '#b98a78');
        for (let i = 7; i >= 0; i--) { const on = i ? cl(p.n - i + 0.4) : 1; if (on < 0.02) continue; const k = 0.98 * 0.86 ** i, far = (1 - on) * 230, x = 84 + (1 - 0.86 ** i) * 520 + far, y = 246 - (1 - 0.86 ** i) * 70 - far * 0.06; person(['davidold', 'heir', 'heir2', 'heir3'][i ? 1 + ((i - 1) % 3) : 0], x, y, { k, face: i && on < 0.985 ? -1 : 1, step: i ? gait('ln' + i, x) : null, h1: [26, -62], h2: [18, -56], nod: i ? 0 : 0.1 + 0.2 * p.dim }); oil(x + (i && on < 0.985 ? -27 : 27) * k, y - 65 * k, 0.8 * k, now, (i ? cl((on - 0.8) * 5) : 1 - 0.8 * p.dim) * (0.94 + 0.06 * Math.sin(now * 8 + i))); } });
    },
    /** 将来：他的儿子建的那座房子。b 建到多高 */
    temple({ now, p }) {
      const v = cam(p, now), b = p.b; sky('dawn', v, now, { sun: [80, 108, 15], hills: ['#a37f8c', '#8a6a7c'] });
      lens(v, 1, () => { flat(210, '#c99f78'); const X = 268, top = lerp(200, 44, b); box(X - 104, 200, 208, 14, '#e6d3b0', 1); box(X - 92, 190, 184, 12, '#d8c29a', 1); g.save(); g.beginPath(); g.rect(X - 140, top, 280, 200 - top); g.clip(); box(X - 78, 62, 156, 130, '#efe0c0'); for (let y = 62; y < 190; y += 14) limb([[X - 78, y], [X + 78, y]], '#d3c09a', 1.2); box(X - 26, 96, 52, 96, '#6b4030', 1); box(X - 22, 100, 21, 90, '#e0a94c', 1); box(X + 1, 100, 21, 90, '#d0953c', 1); box(X - 88, 50, 176, 16, '#e0a94c', 1); for (let n = 0; n < 11; n++) box(X - 86 + n * 16, 44, 9, 8, '#f0c46a', 1); for (const u of [-56, 56]) { box(X + u - 9, 88, 18, 104, '#b0713a', 1); box(X + u - 4, 88, 4, 104, '#cf8f50'); oval(X + u, 84, 13, 9, '#cf8f50'); } g.restore(); if (b > 0.1) glow(X, 130, 150, 0.3 * b, '255,226,160');
        if (b < 0.96) for (const u of [-112, 112]) { limb([[X + u, 212], [X + u, top - 14]], '#8a6442', 3.4); limb([[X + u - 12, top + 20], [X + u + 12, top + 20]], '#8a6442', 3); }
        crowd(-300, 120, 226, 1.7, now, { rows: 2, gap: 21 }); crowd(400, 760, 226, 1.7, now, { rows: 2, gap: 21 }); for (const [x, y, s] of [[352, 240, 1], [380, 244, 1.1]]) { box(x - 14, y - 14 * s, 28, 15 * s, '#efe0c0', 2); } const k = p.kneel > 0.5; above(120, 232, p.beam, now); person('heir', 120, 242, k ? { sit: 1, seat: 18, lean: 0.3 - 0.16 * p.beam, nod: 0.5 - 0.6 * p.beam, h1: [24, -34 - 14 * p.beam], h2: [20, -30 - 14 * p.beam] } : { h1: [34, -80], nod: -0.1 }); if (k) { limb([[156, 250], [214, 246]], '#8a5a34', 3.4); } else for (const [x, f] of [[196, 1], [340, -1]]) { const t = Math.max(0, Math.sin(now * 5 + x)); person('servant', x, 240, { k: 0.8, face: f, lean: 0.12, h1: [26, -52 - 28 * t * (b < 0.98 ? 1 : 0)] }); } });
    },
    /** 天亮了，拿单往王的房子走 */
    walk({ now, p }) {
      const v = cam(p, now); frontAt(v, 200, now, { time: 'dawn', open: 0.4 }); lens(v, 1, () => { const x = p.x; person('nathan', x, 252, { step: gait('nw', x, 0.11), nod: 0.24, h1: [20, -58] }); staff(x + 20, 254, 84); });
    },
    /** 约柜的帐篷里面：布墙、一盏灯、约柜；大卫坐在地上 */
    tentin({ now, p }) {
      const v = cam(p, now), w = (n) => Math.sin(now * 2.4 + n) * 3; lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#8f7258'); for (let n = -16; n < 24; n++) poly([[n * 70, -300], [n * 70 + 34, -300], [n * 70 + 34 + w(n), 226], [n * 70 + w(n), 226]], '#9c7e60'); for (let n = -16; n < 24; n++) { const x = n * 70; poly([[x, 4], [x + 70, 4], [x + 64, 24], [x + 35, 36 + w(n) * 0.4], [x + 6, 24]], ['#4f78b4', '#7a4a8c', '#b8433a'][((n % 3) + 3) % 3]); } limb([[-1500, 4], [1900, 4]], '#e0a94c', 4); box(-1600, 222, 3600, 1000, '#6b4f42'); poly([[60, 228], [350, 228], [376, 254], [34, 254]], '#8a3f44'); limb([[36, 253], [374, 253]], '#e0a94c', 2);
        oval(300, 222, 66, 9, '#59423a'); H.ark(300, 220, 0.86, { shine: 0.75, pole: 62 }); limb([[218, 226], [218, 160]], '#a8742e', 4); oval(218, 226, 14, 4, '#a8742e'); oil(216, 160, 1.3, now, 0.95 + 0.05 * Math.sin(now * 7)); glow(218, 160, 170, 0.35, '255,200,120');
        const q = p.sit, x = p.x, l = p.lift, b = p.bow; lyre(82, 246, 0.95, now, 0, -0.32); if (q > 0.5) person('davidking', x, 244, { sit: 1, seat: 12, legs: 'cross', lean: 0.06 + 0.12 * b, nod: 0.02 + 0.36 * b - 0.3 * l, h1: l > 0.2 ? [lerp(22, 33, l), lerp(-30, -62, l)] : [20, -20], h2: l > 0.2 ? [lerp(16, 24, l), lerp(-28, -64, l)] : [12, -19], breath: Math.sin(now * 1.1) * 0.8 }); else person('davidking', x, 242, { step: gait('ti', x), nod: 0.16, h1: [14, -44] }); box(-1600, -900, 3600, 2200, 'rgba(30,14,30,.14)'); });
    },
    /** 从前在埃及：做砖的奴隶 */
    egypt({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: [310, 60, 18], hills: null }); lens(v, 0.5, () => { flat(196, '#a8643a'); for (const [x, k] of [[90, 1], [200, 0.7], [380, 1.2]]) { poly([[x - 90 * k, 200], [x, 200 - 96 * k], [x + 90 * k, 200]], '#c97f42'); poly([[x, 200 - 96 * k], [x + 90 * k, 200], [x + 20 * k, 200]], '#a8623a'); } });
      lens(v, 1, () => { flat(214, '#b0703f'); crowd(-420, 820, 222, 1.6, now, { rows: 2, gap: 24, tone: '#7a4630' }); for (let r = 0; r < 4; r++) for (let n = 0; n < 6 - r; n++) box(286 + n * 25 + r * 12, 232 - r * 13, 23, 12, (n + r) % 2 ? '#9a5f3a' : '#b0703f', 1);
        for (const [who, x, f] of [['slave', 60, 1], ['slave2', 124, 1], ['slave', 190, 1]]) { const st = now * 3 + x; person(who, x + ((now * 6) % 8), 246, { face: f, step: st, lean: 0.3, nod: 0.24, h1: [-6, -84], h2: [16, -76] }); box(x - 17 + ((now * 6) % 8), 246 - 101, 27, 17, '#8a5232', 2); } const t = Math.max(0, Math.sin(now * 3)); person('slave2', 254, 246, { lean: 0.5, sit: 0.3, seat: 24, h1: [36, -24 - 20 * t], h2: [30, -22 - 20 * t], nod: 0.2 }); limb([[392, 246], [392, 130]], '#4a2a20', 4); person('taskmaster', 378, 246, { face: -1, h1: [16, -62] }); });
    },
    /** 他们走了出来 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 104, 17], hills: ['#c08a7a', '#a8746a'] }); const x = p.x; lens(v, 1, () => { flat(212, '#d3a67c'); above(260, 214, 0.6, now); for (let r = 0; r < 3; r++) crowd(x - 560, x + 160 + r * 24, 222 + r * 10, 1.5 + r * 0.25, now, { rows: 1, gap: 17, bob: 0.6 }); flat(262, '#b98a64'); for (const [who, o, k] of [['man', 150, 1], ['woman', 104, 0.96], ['child', 128, 0.55], ['elder', 54, 1], ['slave', 12, 1], ['woman2', -40, 0.96], ['slave2', -90, 1]]) person(who, x + o, 256, { k, step: now * 4 + o, h1: [18, -50] }); S.dust(256, now, 0.14); });
    },
    /** 扫罗家的旧房子：空的，远处有一点灯 */
    ruin({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 146, 15], hills: ['#6f5a86', '#5a4a6e'] }); lens(v, 0.45, () => { glow(334, 178, 26, 0.75 + 0.15 * Math.sin(now * 3), '255,206,130'); box(326, 172, 18, 13, '#4a3c5c'); box(332, 176, 5, 6, '#ffd890'); });
      lens(v, 1, () => { ridge(218, 10, '#6b5060', 0.012, 1.2); poly([[120, 218], [120, 120], [142, 104], [158, 122], [176, 96], [214, 96], [222, 118], [240, 108], [240, 218]], '#a07a72'); poly([[210, 218], [210, 96], [214, 96], [222, 118], [240, 108], [240, 218]], '#836058'); box(158, 150, 32, 68, '#2f2030', 1); box(136, 134, 14, 16, '#2f2030'); for (let n = 0; n < 9; n++) box(126 + RN[n] * 84, 120 + RN[n + 9] * 84, 14, 3, 'rgba(50,28,36,.25)', 1); limb([[152, 149], [196, 145]], '#6b4a48', 6); flat(226, '#5c4654'); for (const [x, y] of [[254, 230], [276, 236], [96, 232], [238, 238]]) box(x - 9, y - 8, 18, 10, '#836058', 2); S.tree(76, 232, 0.8, '#4f5a52', '#414c48'); for (let n = 0; n < 40; n++) { const x = -160 + RN[n] * 720; limb([[x, 236 + RN[n + 9] * 26], [x + 4 + Math.sin(now * 1.5 + n) * 2, 224 + RN[n + 9] * 26]], '#7d6472', 1.8); } });
    },
  };
  return { ...SETS, plan: SETS.room, morn: SETS.room, stack: SETS.room, turned: SETS.wind, goin: SETS.wind, out: SETS.wind, nathan2: SETS.nathan, camped2: SETS.camped, sorry: SETS.temple, pray: SETS.tentin };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
