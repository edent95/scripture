// 《撒母耳记下》第 5 章，「讲成故事」的写法：北边没有王了，全以色列来找大卫；他夺下一座没人夺得下的城，有了自己的房子；非利士人来了两次，他两次都先问，最后蹲在树底下等脚步声。
// 人是平涂的（people.js），长相与布景在 bible-stage.js。上帝只用上面来的光；树梢上的脚步声只画树叶一棵接一棵地动。打仗只画跑、丢下的东西和扔在地上的神像。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, davidStage } from './david-stage.js';

const MORE = {
  // 探水道、埋伏、追敌的时候不戴冠，靠红头发和蓝袍认
  davidwar: { ...FOLK.davidking, crown: 0 },
  jebus: { ...FOLK.man, cloth: '#7a5a8a', top: '#7a5a8a', shade: '#5c4169', sash: '#e0b060', turban: '#c9803f', hair: '#1d1518', beard: '#1d1518' },
  jebus2: { ...FOLK.man, cloth: '#b0683c', top: '#b0683c', shade: '#874c2a', sash: '#e6d3a0', turban: '#6a4a78', hair: '#2a1c1a', beard: '#2a1c1a' },
  tyrian: { ...FOLK.servant, cloth: '#7a3f7f', top: '#7a3f7f', shade: '#5b2e60', sash: '#f0c46a', turban: '#e6d3a0', gown: 0 },
  mason: { ...FOLK.servant, cloth: '#b98a4a', top: '#b98a4a', shade: '#8f6832', sash: '#5a3a2a', gown: 0 },
};

const hall = { cx: 200, cy: 136, z: 0.95, talk: 0, kneel: 0, oil: 0, beam: 0 };
const city = { cx: 200, cy: 140, z: 0.8, laugh: 0, won: 0, look: 0, x: -60 };
const valley = { cx: 200, cy: 140, z: 0.9, kneel: 0, beam: 0, night: 0, x: 60, point: 0 };
const grove = { cx: 200, cy: 140, z: 0.85, x: 116, walk: 0, touch: 0, no: 0, up: 0 };
const START = {
  roads: { cx: 250, cy: 130, z: 0.8 },
  hall, oil: { ...hall, kneel: 1, z: 1.3 },
  cave: { cx: 200, cy: 140, z: 0.95, sleep: 0 }, sleep: { cx: 200, cy: 150, z: 1.1, sleep: 1 },
  boy: { cx: 200, cy: 150, z: 1.2, pour: 0 },
  city, cityWon: { ...city, x: -400, won: 1, z: 1.2 },
  foot: { cx: 200, cy: 150, z: 1, x: 40, peek: 0, talk: 0 },
  shaft: { cx: 200, cy: 210, z: 1.3, up: 0 },
  build: { cx: 200, cy: 130, z: 0.85, logs: 0 },
  room: { cx: 160, cy: 140, z: 0.95, x: 96, touch: 0, kids: 0, beam: 0, seated: 0 }, family: { cx: 220, cy: 146, z: 0.95, x: 150, touch: 0, kids: 1, beam: 0, seated: 1 },
  sea: { cx: 200, cy: 130, z: 1, run: 0 },
  valley, valley2: { ...valley, x: 128, night: 1 },
  flood: { cx: 160, cy: 140, z: 0.95, br: 0 },
  idols: { cx: 200, cy: 170, z: 1.5, take: 0 },
  grove, hush: { ...grove, z: 1.2 }, march: { cx: 60, cy: 90, z: 1.4, step: 0, x: 116, walk: 1, touch: 0, no: 0, up: 0 },
  chase: { cx: 60, cy: 140, z: 1, x: 0 },
  hillhouse: { cx: 200, cy: 130, z: 0.9 },
};
export const BEATS = chain(START, [
  ['往希伯仑的路上全是人', 'roads', 8, { cx: 190, cy: 142, z: 1 }],
  ['北边没有王了', 'roads', 6, { cx: 110, cy: 172, z: 1.9 }],
  ['长老们站在大卫面前', 'hall', 7, { cx: 215, cy: 140, z: 1.25 }],
  ['扫罗作我们的王的时候', 'hall', 7, { cx: 268, cy: 146, z: 1.8, talk: 1 }],
  ['后来他在旷野里逃命', 'cave', 7, { cx: 190, cy: 150, z: 1.4 }],
  ['耶和华对他说过', 'hall', 7, { cx: 150, cy: 146, z: 1.9, talk: 1 }],
  ['牧养。大卫放过羊', 'boy', 8, { cx: 196, cy: 146, z: 1.9, pour: 1 }],
  ['然后他低下头，油又流了下来', 'oil', 8, { cx: 172, cy: 158, z: 2.2, oil: 1 }],
  ['这一次，是全以色列', 'oil', 7, { cx: 200, cy: 132, z: 0.9, oil: 1, beam: 1 }],
  ['那座城叫耶路撒冷', 'city', 8, { cx: 215, cy: 128, z: 0.95 }],
  ['墙头上有人探出身子', 'city', 7, { cx: 160, cy: 150, z: 1.15, x: 52, laugh: 0.4 }],
  ['连瞎子和瘸子也能把你赶走', 'city', 7, { cx: 268, cy: 84, z: 2.4, laugh: 1 }],
  ['大卫的人都转过头来看他', 'city', 6, { cx: 62, cy: 186, z: 2, look: 1 }],
  ['大卫看的不是墙头', 'foot', 7, { cx: 185, cy: 160, z: 1.45, x: 110 }],
  ['他把头伸进去，听见了水声', 'foot', 7, { cx: 236, cy: 186, z: 2.4, x: 226, peek: 1 }],
  ['谁要攻打耶布斯人', 'foot', 6, { cx: 170, cy: 158, z: 1.7, x: 176, peek: 0, talk: 1 }],
  ['石壁又湿又滑', 'shaft', 9, { cx: 200, cy: 66, z: 1.5, up: 1 }],
  ['大卫已经在城里了', 'cityWon', 7, { cx: 262, cy: 92, z: 1.9 }],
  ['从这里传下来一句话', 'cityWon', 7, { cx: 215, cy: 130, z: 0.85 }],
  ['敲石头的声音从早响到晚', 'build', 7, { cx: 205, cy: 142, z: 1.15 }],
  ['山路上来了一队人', 'build', 8, { cx: 150, cy: 160, z: 1.4, logs: 1 }],
  ['大卫在草地上睡过', 'sleep', 7, { cx: 185, cy: 168, z: 1.8 }],
  ['他用手摸了摸柱子', 'room', 8, { cx: 172, cy: 150, z: 2, x: 159, touch: 1 }],
  ['是耶和华坚立他作王', 'room', 7, { cx: 150, cy: 140, z: 1.15, beam: 1 }],
  ['房子里热闹起来了', 'family', 7, { cx: 236, cy: 150, z: 1.15 }],
  ['非利士人坐不住了', 'sea', 7, { cx: 220, cy: 142, z: 1.2, run: 1 }],
  ['利乏音谷里一片都是帐篷', 'valley', 8, { cx: 215, cy: 138, z: 1.05, x: 128, point: 1 }],
  ['可是他先问耶和华', 'valley', 7, { cx: 138, cy: 156, z: 2, kneel: 1, point: 0 }],
  ['我一定把非利士人交在你手里', 'valley', 7, { cx: 165, cy: 134, z: 1.2, beam: 1 }],
  ['像水冲破堤岸一样', 'flood', 9, { cx: 225, cy: 146, z: 1.05, br: 1 }],
  ['把神像丢在了地上', 'idols', 7, { cx: 205, cy: 178, z: 2.1 }],
  ['把那些神像拿走了', 'idols', 7, { cx: 215, cy: 142, z: 1.1, take: 1 }],
  ['还是那个山谷', 'valley2', 7, { cx: 250, cy: 142, z: 1.35 }],
  ['要绕到他们后面', 'valley2', 7, { cx: 160, cy: 136, z: 1.35, kneel: 1, beam: 1 }],
  ['他带着人绕过山头', 'grove', 8, { cx: 190, cy: 142, z: 1, walk: 1 }],
  ['有人碰了碰大卫的胳膊', 'hush', 7, { cx: 104, cy: 188, z: 2.3, walk: 1, touch: 1, no: 1 }],
  ['树叶一动也不动', 'hush', 6, { cx: 230, cy: 74, z: 1.5, touch: 0, no: 0 }],
  ['他听见自己的心跳', 'hush', 6, { cx: 136, cy: 186, z: 3 }],
  ['然后，树梢响了', 'march', 9, { cx: 230, cy: 92, z: 1.25, step: 1 }],
  ['大卫站了起来', 'march', 6, { cx: 142, cy: 160, z: 1.9, step: 1, up: 1 }],
  ['从迦巴一直追到基色', 'chase', 8, { cx: 300, cy: 142, z: 1.1, x: 240 }],
  ['放在山冈上的一户人家里', 'hillhouse', 9, { cx: 214, cy: 126, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, ridge, sky, above, sheep, jar, house, bush, rock, wash, palm, oil, soldier, tent, banner } = S, H = { ark: () => {} };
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
  const horn = (x, y, k, rot = 0, flip = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-7, 26, 27, 38); g.quadraticCurveTo(9, 22, 8, 0); g.closePath(); g.fillStyle = '#ead6a6'; g.fill(); limb([[-7, 10], [8, 9]], '#8a5a34', 2); limb([[-1, 24], [10, 19]], '#8a5a34', 2); oval(0, 0, 8, 2.8, '#ffd870'); }, rot, flip);
  const spear = (x, y, h = 96, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a8804c', 2.6); poly([[-4.4, -h], [0, -h - 15], [4.4, -h]], '#cdd2d8'); }, rot);
  /** 非利士人的帐篷，尖顶 */
  const camp = (x, y, k, c = '#8f4f3f', d = '#6f3a30') => put(x, y, k, () => { poly([[-20, 0], [0, -30], [20, 0]], c); poly([[-20, 0], [0, -30], [-6, 0]], d); poly([[0, 0], [2, -16], [8, 0]], '#2a1a20'); limb([[0, -30], [0, -37]], '#d8b777', 1.4); });
  /** 泥塑的神像，没有脸 */
  const idol = (x, y, k, rot = 0, n = 0) => put(x, y, k, () => { const c = ['#c98a4a', '#a8a08c', '#b8643f'][n % 3], d = ['#a06a34', '#85806e', '#8f4a2c'][n % 3]; box(-13, -7, 26, 7, d, 2); poly([[-10, -7], [-12, -26], [-7, -34], [7, -34], [12, -26], [10, -7]], c); limb([[-11, -26], [-4, -18], [4, -18], [11, -26]], d, 3); oval(0, -40, 7, 7.6, c); poly([[-9, -43], [-7, -54], [0, -49], [7, -54], [9, -43]], d); }, rot);
  const TREES = [[176, 0.98], [222, 1.08], [272, 1], [322, 1.1], [374, 0.98], [430, 1.08], [128, 0.9], [486, 1], [545, 1.1], [610, 1], [-250, 1], [-330, 1.1]];

  const SETS = {
    /** 通往希伯仑的路，各处的人一路一路走来 */
    roads({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [300, 36, 14], hills: ['#9aa38c', '#8a9470'] });
      lens(v, 0.6, () => { poly([[60, 220], [120, 168], [170, 150], [260, 150], [330, 176], [380, 220]], '#b3a26e'); cityFar(218, 166, 0.5); });
      lens(v, 1, () => { ridge(206, 8, '#b5a26c', 0.012, 2); flat(222, '#b09a62'); for (const [a, b, c, d] of [[-700, 196, 204, 214], [980, 196, 236, 222]]) poly([[a, 262], [b, 176], [b + 26, 176], [a, 300]], '#dcc394');
        poly([[190, 178], [226, 178], [330, 430], [20, 430]], '#dcc394'); for (let n = 0; n < 10; n++) bush(-260 + n * 97 + (n > 4 ? 40 : 0), 214 + (n % 3) * 26, 0.5 + RN[n] * 0.4, n % 2 ? '#7f925a' : '#93a066');
        for (let n = 0; n < 26; n++) { const u = (((n / 26 + now * 0.012) % 1) + 1) % 1, side = n % 2 ? 1 : -1; tiny(208 + side * lerp(430, 4, u), lerp(272, 184, u) + (n % 3) * 3, lerp(2, 0.7, u) * (1 - 0.0001), n); }
        const x = 92 + ((now * 5) % 60); for (const [who, o, y] of [['elder', 0, 246], ['man2', -46, 240], ['man', -86, 250], ['brother', 44, 240], ['elder', 82, 250]]) person(who, x + o, y, { k: 0.72, step: now * 3.4 + o, h1: [17, -50] }); });
    },
    /** 希伯仑的院子：大卫和长老们。kneel 大卫跪下，oil 油倒下来 */
    hall({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a58c', '#968f6c'] });
      lens(v, 1, () => { flat(204, '#d6ba88'); rampart(-500, 900, 96, 206, '#d8bd8e', '#b5946a'); for (const [x, c] of [[40, '#3f6f9f'], [120, '#a8543a'], [320, '#3f6f9f'], [400, '#a8543a']]) { box(x - 11, 104, 22, 58, c, 1); poly([[x - 11, 162], [x + 11, 162], [x, 172]], c); limb([[x - 13, 104], [x + 13, 104]], '#e0b060', 3); }
        crowd(-300, 80, 214, 1.7, now, { rows: 2, gap: 21 }); crowd(330, 800, 214, 1.7, now, { rows: 2, gap: 21 }); flat(222, '#cbae78'); above(166, 214, p.beam, now);
        const kn = p.kneel, t = p.talk; box(128, 214, 72, 12, '#b5946a', 2); if (kn < 0.5) { box(130, 178, 40, 40, '#8a4f34', 3); box(126, 118, 14, 98, '#9c5c3c', 3); }
        person('davidking', kn > 0.5 ? 172 : 156, kn > 0.5 ? 224 : 218, { k: 1.04, sit: 1, seat: kn > 0.5 ? 18 : 40, nod: kn > 0.5 ? 0.42 : -0.02, lean: kn > 0.5 ? 0.12 : 0, breath: Math.sin(now * 1.3) * 0.5, h1: kn > 0.5 ? [22, -36] : [22, -50], h2: kn > 0.5 ? [18, -34] : undefined });
        for (const [who, x, y] of [['man', 372, 226], ['brother2', 336, 222], ['man2', 306, 232], ['brother', 418, 232]]) person(who, x, y, { face: -1, breath: Math.sin(now * 1.2 + x) * 0.5, h1: [12, -44] });
        const ex = kn > 0.5 ? 214 : 256, h = kn > 0.5 ? [31, -98] : [16 + 16 * t, -46 - 14 * t + Math.sin(now * 2) * 2 * t]; person('elder', ex, 226, { face: -1, h1: h, h2: kn > 0.5 ? [22, -72] : [10, -42], nod: 0.06 });
        if (kn > 0.5) { const hx = ex - h[0], hy = 226 + h[1]; horn(hx - 9, hy + 1, 0.6, -2.75, -1); if (p.oil > 0.03) { limb([[hx - 9, hy + 3], [178, hy + 12 + 10 * p.oil]], '#ffd870', 2.8); const y = 144; oval(179, y, 7 * p.oil, 2.6 * p.oil, '#ffd870'); limb([[173, y], [170, y + 17 * p.oil]], '#ffd870', 2); limb([[184, y], [186, y + 12 * p.oil]], '#ffd870', 1.6); glow(178, y, 52, 0.45 * p.oil); } } });
    },
    /** 从前：一个人在旷野的山洞口；sleep 睡在洞里 */
    cave({ now, p }) {
      const v = cam(p, now), z = p.sleep > 0.5; sky('night', v, now, { sun: [300, 52, 11], hills: ['#2c3160', '#232650'] });
      lens(v, 1, () => { flat(216, '#4a4562'); poly([[-1500, 400], [-1500, -300], [40, -300], [90, -40], [150, 40], [96, 90], [84, 150], [92, 218], [140, 240], [140, 400]], '#3a3556'); poly([[40, 218], [30, 150], [60, 96], [110, 78], [160, 92], [190, 130], [200, 220]], '#15132c'); poly([[150, 40], [230, 62], [262, 130], [300, 222], [200, 222], [190, 130], [160, 92], [110, 78], [96, 60]], '#463f66'); rock(300, 226, 1.3, '#5a5478', '#48426a'); rock(-20, 232, 1.2, '#5a5478', '#48426a'); bush(350, 224, 0.8, '#3f4a62');
        if (z) { glow(150, 210, 90, 0.35); blaze(214, 226, 16, 15, now); put(152, 222, 1, () => { box(-46, -4, 100, 6, '#7a6a5a', 3); oval(-34, -13, 9.6, 9.4, '#8a4a2a'); oval(-31, -12, 7.8, 8, '#b07850'); poly([[-31, -7], [-22, -9], [-17, -2], [-28, 0]], '#8a4a2a'); const b = Math.sin(now * 1.3) * 1.3; poly([[-24, -2], [-20, -15], [-6, -20 - b], [14, -18 - b], [36, -12], [50, -11], [54, 0]], '#3f6f9f'); limb([[-22, -4], [-19, -14], [-6, -19 - b]], '#f4cf7d', 2.4); }); }
        else { person('david', 192, 226, { sit: 0.35, lean: 0.24, nod: -0.02, h1: [30, -52], h2: [16, -40], breath: Math.sin(now * 5) * 1.2 }); for (let n = 0; n < 5; n++) { const x = 330 + n * 26; glow(x, 196 - (n % 2) * 5, 12, 0.7, '255,170,90'); oval(x, 196 - (n % 2) * 5, 1.6, 2.6, '#ffd08a'); } } });
    },
    /** 从前：父亲的院子，老撒母耳把油倒在放羊的孩子头上 */
    boy({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 110, 14] });
      lens(v, 1, () => { flat(208, '#cfa97c'); box(-500, 118, 1500, 92, '#c79a72'); box(-500, 110, 1500, 10, '#a87a58'); for (let n = 0; n < 13; n++) oval(-60 + n * 30, 110 - (n % 3) * 4, 16, 9, n % 2 ? '#7f8a55' : '#6b7848'); flat(222, '#c0986c'); for (const [x, y, k, f] of [[300, 224, 1, -1], [340, 234, 1.1, -1], [60, 230, 1, 1]]) sheep(x, y, k, now + x, '#f2e2cc', f, 0.2); glow(214, 140, 90, 0.4 * p.pour);
        person('davidboy', 214, 226, { k: 0.7, face: -1, nod: 0.36, lean: 0.06 }); const h = [32, -100]; person('samuel', 174, 226, { h1: h, h2: [22, -70], nod: 0.12 }); const hx = 206, hy = 126; horn(hx + 9, hy + 1, 0.6, 2.75); limb([[hx + 8, hy + 3], [210, hy + 9 + 19 * p.pour]], '#ffd870', 2.6); oval(208, 156, 7 * p.pour, 2.6 * p.pour, '#ffd870'); limb([[203, 156], [201, 156 + 12 * p.pour]], '#ffd870', 2); limb([[212, 156], [213, 156 + 8 * p.pour]], '#ffd870', 1.6); });
    },
    /** 耶路撒冷：山脊、城墙，墙上的人往下看；大卫在山脚。won 换成大卫站在墙上 */
    city({ now, p }) {
      const v = cam(p, now), won = p.won > 0.5; sky(won ? 'dawn' : 'day', v, now, { sun: won ? [96, 96, 15] : [90, 34, 13], hills: won ? null : ['#a3a488', '#8f9270'] }); if (won) lens(v, 0.4, () => ridge(206, 24, '#8a6a7c', 0.012, 2));
      lens(v, 1, () => {
        for (const [x, y, w, h] of [[176, 66, 44, 40], [226, 50, 40, 50], [274, 60, 48, 44], [330, 42, 44, 60], [382, 60, 50, 44], [440, 52, 46, 50]]) { box(x, y - 22, w, h + 34, '#cdae7e'); box(x - 3, y - 27, w + 6, 6, '#a88a60'); box(x + w * 0.4, y - 10, 9, 11, '#5e4334'); }
        const men = won ? [['soldier', 214], ['davidwar', 262], ['soldier', 306], ['soldier', 344]] : [['jebus', 214], ['jebus2', 246], ['jebus', 288], ['jebus2', 326]];
        men.forEach(([who, x], i) => { const L = won ? 0 : p.laugh, j = L * Math.abs(Math.sin(now * 7 + i * 1.7)) * 2.2; person(who, x, 131 - j, { k: 0.72, face: won && i > 1 ? 1 : -1, lean: won ? 0 : 0.34 - 0.24 * L * (i % 2), nod: won ? 0 : (i % 2 ? -0.3 : 0.12) * L + Math.sin(now * 7 + i) * 0.06 * L, h1: won ? (i === 1 ? [20, -58] : [12, -44]) : i === 1 ? [36, -62] : i === 2 ? [14, -38] : [24, -50] }); });
        rampart(168, 520, 92, 152, won ? '#dcb78c' : '#d3b586'); if (won) { banner(284, 92, 74, '#3f6f9f', now); for (const x of [236, 330]) spear(x, 92, 34); }
        poly([[-1500, 420], [-1500, 236], [20, 230], [96, 214], [142, 176], [166, 148], [470, 144], [540, 176], [640, 226], [1900, 236], [1900, 420]], '#b8a06c'); poly([[166, 148], [470, 144], [430, 190], [400, 232], [210, 232], [176, 196]], '#a88f60'); for (const [x, y, w] of [[182, 160, 40], [250, 168, 60], [330, 162, 50], [216, 190, 54], [300, 196, 70], [390, 178, 40]]) limb([[x, y], [x + w * 0.5, y + 4], [x + w, y]], '#8f784f', 3); for (const [x, y, k] of [[150, 176, 0.5], [232, 184, 0.6], [360, 206, 0.6], [420, 196, 0.5]]) bush(x, y, k, '#8a9a5e');
        flat(238, '#bfa772'); if (p.x > -300) { const x = p.x, st = gait('cd', x), back = p.look > 0.4; crowd(x - 330, x - 96, 240, 2.3, now, { rows: 2, gap: 24 }); for (const [who, o, y, f] of [['joab', -40, 250, 1], ['soldier', -76, 244, 1], ['soldier', 42, 252, -1]]) { person(who, x + o, y, { k: 0.78, face: back ? f : 1, step: st, nod: back ? 0 : -0.24, h1: [20, -54] }); spear(x + o + 16 * (back ? f : 1), y, 76); } person('davidwar', x, 246, { k: 0.8, step: st, nod: back ? 0.06 : -0.24, h1: [14, -42] }); } });
    },
    /** 墙脚下：岩石上的一个洞口 */
    foot({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#a3a488', '#8f9270'] });
      lens(v, 1, () => { rampart(170, 1500, 4, 70, '#d3b586'); poly([[120, 232], [150, 150], [170, 62], [1900, 62], [1900, 260], [120, 260]], '#a58c5e'); for (let n = 0; n < 26; n++) { const x = 176 + RN[n] * 560, y = 84 + RN[n + 40] * 120; limb([[x, y], [x + 22, y + 5], [x + 40, y + 1]], '#8c7449', 3); } poly([[150, 150], [170, 62], [200, 62], [176, 170], [170, 232], [120, 232]], '#94794c');
        g.beginPath(); g.moveTo(232, 236); g.lineTo(232, 196); g.arc(262, 196, 30, Math.PI, 0); g.lineTo(292, 236); g.closePath(); g.fillStyle = '#1a2030'; g.fill(); oval(264, 232, 22, 4, '#3f7f98'); limb([[250, 231 + Math.sin(now * 2)], [276, 231 + Math.sin(now * 2)]], '#a9dbe2', 1.4); limb([[232, 210], [232, 196], [240, 174], [262, 165], [284, 174], [292, 196], [292, 210]], '#c0a673', 5);
        for (let n = 0; n < 3; n++) { const u = (((now * 0.3 + n / 3) % 1) + 1) % 1, x = 236 - u * 60, y = 196 + n * 11; limb([[x, y], [x - 12, y - 2], [x - 22, y + 1]], `rgba(226,244,246,${0.55 * Math.sin(Math.PI * u)})`, 1.6); }
        flat(234, '#bfa772'); bush(306, 242, 1.2, '#7f925a'); bush(330, 236, 1, '#93a066'); bush(228, 243, 0.6, '#93a066');
        const x = p.x, st = gait('fd', x), k = p.peek; for (const [who, o] of [['soldier', -92], ['joab', -54]]) person(who, Math.min(x, 150) + o, 242, { k: 0.96, step: st, nod: 0.08, h1: p.talk && o > -60 ? [18, -50] : [14, -44] });
        person('davidwar', x, 242, { face: p.talk > 0.4 ? -1 : 1, step: st, lean: 0.1 + 0.85 * k, sit: 0.62 * k, seat: 22, nod: 0.12 - 0.1 * k, h1: k > 0.3 ? [40, -46] : p.talk > 0.4 ? [-20, -62] : [16, -46], h2: k > 0.3 ? [20, -34] : undefined }); });
    },
    /** 水道里：一口竖井，人踩着人往上爬。up 往上 */
    shaft({ now, p }) {
      const v = cam(p, now); wash(['#2a2430', '#1c1a28']);
      lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#4a3f42'); for (let n = 0; n < 60; n++) { const x = -300 + RN[n] * 1000, y = -120 + RN[n + 60] * 420; limb([[x, y], [x + 26, y + 6], [x + 48, y]], '#3c3338', 4); }
        poly([[156, -400], [246, -400], [240, -40], [250, 60], [238, 150], [252, 300], [148, 300], [160, 170], [146, 70], [160, -30]], '#16141f'); poly([[172, -400], [230, -400], [240, 60], [158, 60]], 'rgba(255,236,190,.1)'); glow(200, -110, 190, 0.85, '255,236,190');
        box(100, 262, 200, 60, '#2f6a80'); for (let n = 0; n < 3; n++) oval(200, 264 + n * 7, 44 - n * 6 + Math.sin(now * 2 + n) * 3, 2.4, '#5a9fb0');
        const u = p.up; const man = (who, x, y, f, h1, h2, o = {}) => person(who, x, y, { k: 0.86, face: f, h1, h2, nod: -0.34, ...o });
        man('soldier', 200, 278, 1, [30, -96], [-22, -98]); man('mason', 200, 198 - 2 * u, -1, [32, -100], [-24, -98]); const ty = lerp(116, 44, u); man('joab', 200 + Math.sin(u * 9) * 3, ty, 1, [32, -98 + Math.sin(u * 14) * 10], [-26, -86 - Math.sin(u * 14) * 10], { step: u < 0.98 ? u * 16 : 0.6 });
        for (let n = 0; n < 9; n++) { const q = (((now * 0.5 + n * 0.37) % 1) + 1) % 1, x = 160 + RN[n] * 80; limb([[x, -60 + q * 320], [x, -53 + q * 320]], `rgba(190,224,232,${0.6 * (1 - q)})`, 1.4); } for (const [x, y, h] of [[157, 90, 24], [243, 30, 20], [240, 160, 26], [160, 210, 20]]) limb([[x, y], [x, y + h]], 'rgba(150,200,214,.35)', 2); });
    },
    /** 修城：石匠敲石头，推罗来的人扛着香柏木上山 */
    build({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 38, 13], hills: ['#a3a488', '#8f9270'] });
      lens(v, 1, () => { for (const [x, y, q] of [[210, 128, 0.9], [276, 122, 1], [346, 126, 0.95], [414, 120, 1.05]]) house(x, y, q); rampart(196, 900, 112, 206); rampart(150, 196, 152, 206); box(166, 142, 24, 12, '#d8bd92', 1); for (const [x, h] of [[232, 106], [292, 106]]) limb([[x, 206], [x, h]], '#8a6442', 4); limb([[222, 150], [304, 150]], '#8a6442', 4); limb([[222, 128], [304, 128]], '#8a6442', 4);
        for (const [x, y, n] of [[248, 148, 0], [284, 126, 1]]) { const t = Math.max(0, Math.sin(now * 5 + n * 2)); person('mason', x, y, { k: 0.5, face: n ? -1 : 1, lean: 0.14, h1: [24, -60 - 24 * t] }); }
        poly([[-1500, 420], [-1500, 256], [-60, 244], [120, 212], [180, 204], [1900, 204], [1900, 420]], '#b8a06c'); poly([[-1500, 300], [-1500, 268], [-60, 254], [140, 222], [300, 214], [330, 226], [150, 246], [-60, 290]], '#dcc394');
        for (const [x, y, s] of [[326, 232, 1], [356, 236, 1.1], [340, 222, 0.9], [388, 234, 1]]) { box(x - 15 * s, y - 15 * s, 30 * s, 16 * s, '#d8bd92', 2); box(x + 5 * s, y - 15 * s, 10 * s, 16 * s, '#b99b70', 2); } const t2 = Math.max(0, Math.sin(now * 4.4)); person('mason', 300, 242, { k: 0.9, sit: 0.3, lean: 0.3, h1: [30, -44 - 32 * t2], nod: 0.2 }); limb([[327, 242 - 40 - 29 * t2], [336, 242 - 46 - 29 * t2]], '#8a5a34', 3); box(332, 242 - 53 - 29 * t2, 9, 12, '#7a7f88', 1);
        const q = p.logs; if (q > 0.01) for (let n = 0; n < 3; n++) { const x = lerp(-240, 214, q) - n * 164, gy = (u) => 262 - 34 * cl((u + 60) / 210) ** 1.2, a = x - 40, b = x + 40; limb([[a - 30, gy(a) - 78], [b + 32, gy(b) - 78]], '#8f4f2f', 13); limb([[a - 28, gy(a) - 81], [b + 30, gy(b) - 81]], '#b8703f', 4); oval(b + 34, gy(b) - 78, 4, 6.6, '#e0a868'); const st = q < 0.99 ? x * 0.13 : null; person('tyrian', a, gy(a), { k: 0.92, step: st, h1: [6, -92], lean: 0.08 }); person('tyrian', b, gy(b), { k: 0.92, step: st === null ? null : st + 1.4, h1: [6, -92], lean: 0.08 }); } });
    },
    /** 香柏木的房子里 */
    room({ now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'day' });
      lens(v, 1, () => { D.outlook(g, 118, 66, 48, 56, 'day', () => { poly([[110, 122], [110, 108], [140, 98], [172, 106], [172, 122]], '#a8a070'); cityFar(142, 122, 0.24); });
        if (p.seated > 0.5) { person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, nod: 0.14, lean: 0.06, h1: [28, -46], h2: [22, -40], breath: Math.sin(now * 1.3) * 0.5 }); person('abigail', 222, 240, { k: 0.94, face: 1, h1: [20, -44], nod: 0.14 });
          person('child', 278, 246, { k: 0.52, face: 1, h1: [16, -66], nod: -0.2 }); const r = Math.sin(now * 0.7) * 50, f = Math.cos(now * 0.7) > 0 ? 1 : -1; person('samuelboy', 150 + r * 0.6, 250, { k: 0.6, face: f, step: r * 0.22, lean: 0.12, h1: [20, -66] }); person('child', 184 + r * 0.6, 254, { k: 0.5, face: f, step: r * 0.22 + 1, lean: 0.12, h1: [22, -62] }); person('michal', 84, 242, { k: 0.94, h1: [12, -44], nod: 0.06 }); person('child', 56, 248, { k: 0.58, h1: [18, -50] }); }
        else { const x = p.x, t = p.touch; for (const [u, q] of [[40, 0], [4, 1]]) person('tyrian', u, 240, { k: 0.95, face: 1, h1: [14, -44], nod: 0.16 + q * 0.04 }); above(150, 236, p.beam, now); person('davidking', x, 242, { step: gait('rd', x), h1: [lerp(8, 23, t), lerp(-42, -84 + Math.sin(now * 0.8) * 5, t)], nod: -0.1 * t }); } });
    },
    /** 海边的非利士城：报信的人跑来 */
    sea({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 168, 17], hills: null }); lens(v, 0.5, () => { S.sea(0, now, { base: 172, c: '#5f5a86' }); S.sea(1, now, { base: 178, c: '#4f4c78' }); });
      lens(v, 1, () => { flat(212, '#c08a62'); for (const [x, q] of [[250, 1.1], [330, 1.3], [410, 1.1], [500, 1.3]]) house(x, 212, q, 1, '#b8765a', '#935a45'); rampart(230, 900, 150, 214, '#a8684e', '#844e3c'); box(318, 162, 44, 54, '#3a2230', 2); limb([[312, 160], [368, 160]], '#6b4030', 7); flat(224, '#a8744f');
        for (const [x, c] of [[250, '#c9503f'], [430, '#c9503f']]) banner(x, 150, 46, c, now); const r = lerp(-60, 196, p.run); person('servant', r, 236, { step: gait('sr', r, 0.16), lean: 0.2, h1: [32, -72], h2: [-10, -50] });
        const arm = p.run > 0.7; for (const [x, n] of [[246, 0], [290, 1], [334, 2], [382, 3]]) { person('soldier', x, 236 + (n % 2) * 8, { face: -1, k: 1, sit: 0, h1: arm ? [16, -66] : [12, -44], nod: 0.05 }); if (arm || n % 2) spear(x - 16, 236 + (n % 2) * 8, 100); } });
    },
    /** 从山寨的墙上往下望：山谷里全是帐篷 */
    valley({ now, p }) {
      const v = cam(p, now), n1 = p.night > 0.5; sky(n1 ? 'night' : 'dusk', v, now, { sun: n1 ? [92, 40, 11] : [330, 134, 15], hills: n1 ? ['#2c3160', '#232650'] : ['#6f5a86', '#5a4a6e'] });
      lens(v, 0.62, () => { flat(196, n1 ? '#2e3258' : '#8f6f5a'); ridge(200, 10, n1 ? '#2e3258' : '#9a7860', 0.01, 3); for (let r = 0; r < 4; r++) for (let n = 0; n < 13; n++) { const k = 0.44 + r * 0.17, x = 116 + n * 31 * (0.86 + r * 0.14) + (r % 2) * 13, y = 200 + r * 14; camp(x, y, k, n1 ? '#5a3a4c' : '#9a4f3f', n1 ? '#43293c' : '#75382f'); if ((n + r * 2) % 5 === 0) { glow(x + 13, y - 2, 16, 0.75, '255,160,80'); oval(x + 13, y - 2, 1.8, 3.2, '#ffd08a'); } } });
      lens(v, 1, () => { poly([[-1500, 600], [-1500, 222], [168, 222], [190, 260], [196, 600]], n1 ? '#3a3a62' : '#a87f62'); box(-1500, 214, 1680, 12, n1 ? '#4c4b76' : '#c99c78'); for (const x of [-230, -190, -150, -110, -70, -30, 160]) box(x, 196, 18, 20, n1 ? '#4c4b76' : '#c99c78'); above(130, 214, p.beam, now);
        const x = p.x, k = p.kneel; person('davidking', x, 216, { k: 1, step: k > 0.2 ? null : gait('vd', x), sit: k, seat: 18, nod: k > 0.3 ? lerp(0.2, -0.24, p.beam) : 0.1, h1: k > 0.3 ? [26, -54] : p.point > 0.3 ? [38, -72] : [12, -42], h2: k > 0.3 ? [22, -50] : undefined }); if (k < 0.5) { person('joab', x - 52, 216, { step: gait('vj', x), nod: 0.06 }); person('soldier', x - 96, 216, { step: gait('vs', x) }); spear(x - 80, 216, 100); } });
    },
    /** 他自己的比方：大水冲破堤岸 */
    flood({ now, p }) {
      const v = cam(p, now), b = p.br; sky('storm', v, now, { hills: ['#3f4c5c', '#364250'] });
      lens(v, 1, () => { flat(214, '#7a6a54'); const fx = lerp(150, 520, b), top = (x) => (x < 128 ? 124 : lerp(134, 210, cl((x - 128) / Math.max(20, fx - 128)) ** 0.8)) + Math.sin(x * 0.07 - now * 5) * (3 + 3 * b);
        for (let n = 0; n < 12; n++) { const x = 250 + n * 24 + b * 210 + (n % 3) * 7; soldier(x, 222 + (n % 3) * 7, 1.9, '#5a2f38', '#8a5a44'); } for (const [n, x] of [[0, 260], [1, 320], [2, 390]]) { const t = cl((fx - x) / 60); if (t < 0.98) camp(x + 26 * t, 226 + n * 5, 1.5 * (1 - 0.25 * t)); }
        if (b > 0.02) { const q = [[120, 300]]; for (let x = 120; x <= fx; x += 12) q.push([x, top(x)]); q.push([fx + 12, 226], [fx + 18, 240], [fx, 300]); poly(q, '#3a6f8a'); const q2 = [[120, 300]]; for (let x = 120; x <= fx - 14; x += 12) q2.push([x, top(x) + 20]); q2.push([fx - 6, 300]); poly(q2, '#2f5d78'); for (let n = 0; n < 16; n++) { const u = RN[n]; oval(lerp(150, fx, u), top(lerp(150, fx, u)) - 2 - RN[n + 9] * 9, 5 + RN[n + 20] * 6, 4, 'rgba(232,244,246,.75)'); } for (let n = 0; n < 7; n++) oval(fx - 4 + RN[n] * 18, 206 + n * 5 + Math.sin(now * 8 + n) * 3, 8, 6, '#e6f2f4'); }
        const q = [[-1500, 400]]; for (let x = -1500; x <= 132; x += 24) q.push([x, 122 + Math.sin(x * 0.04 + now * 1.6) * 3]); q.push([132, 400]); poly(q, '#2f6480'); limb([[-300, 134], [-240, 131], [-180, 134]], 'rgba(226,240,240,.4)', 2); limb([[10, 138], [50, 135], [90, 138]], 'rgba(226,240,240,.4)', 2);
        // 石头堤岸：先裂，后飞开
        for (let r = 0; r < 6; r++) for (let n = 0; n < 3; n++) { const i = r * 3 + n, up = r < 4 ? b : 0, x = 122 + n * 22 + (r % 2) * 9 + up * (60 + RN[i] * 170), y = 116 + r * 19 + up * (RN[i + 30] * 70 - 60 * Math.sin(Math.PI * cl(b))); if (up < 0.97 || n < 1) put(x, y, 1, () => { box(-13, -9, 26, 18, n % 2 ? '#9a8a78' : '#857665', 3); box(-13, 4, 26, 5, 'rgba(40,30,30,.22)', 2); }, up * (RN[i + 50] - 0.5) * 5); } flat(250, '#6a5c4a'); S.rain(now, 0.28); });
    },
    /** 仗打完了：丢在地上的神像 */
    idols({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 140, 15], hills: ['#7f5a80', '#6b4a70'] });
      lens(v, 1, () => { flat(206, '#a87456'); ridge(210, 6, '#b07c5c', 0.014, 1); for (const [x, k, r] of [[60, 1.7, 0], [330, 1.8, 0], [430, 1.6, 0], [-60, 1.6, 0]]) camp(x, 214, k, '#9a4f3f', '#75382f'); poly([[100, 217], [118, 203], [140, 205], [152, 217]], '#8a4538'); flat(222, '#9a6a4e');
        for (const [x, y, r] of [[70, 246, 1.35], [286, 250, -1.25], [120, 230, 1.7]]) spear(x, y, 80, r); S.dust(214, now, 0.13);
        const t = p.take; const mx = lerp(-130, 236, t); idol(128, 246, 1, 1.35, 1); idol(292, 248, 0.95, -1.5, 2); if (t < 0.5) idol(206, 246, 1.2, -0.42, 0);
        if (t > 0.01) { const st = gait('im', mx); if (t >= 0.5) { idol(mx, 226 - 28, 0.95, 0.06, 0); } limb([[mx - 52, 172], [mx + 52, 172]], '#8a5a34', 5); if (t >= 0.5) { limb([[mx - 12, 173], [mx - 9, 196]], '#d8c9a8', 2); limb([[mx + 12, 173], [mx + 9, 196]], '#d8c9a8', 2); } person('soldier', mx - 46, 242, { step: st, h1: [6, -78] }); person('mason', mx + 46, 242, { step: st, h1: [6, -78] }); person('davidking', lerp(-220, 120, t), 236, { step: st, h1: t > 0.9 ? [30, -56] : [12, -42] }); } });
    },
    /** 香脂树林的对面：大卫和几个人蹲着等。step 脚步声从树梢上走过去；up 站起来 */
    grove({ now, p, s }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 30, 10], hills: ['#2c3160', '#232650'] }); const stp = p.step ?? 0, front = stp > 0 ? 96 + ramp(s, 0.4, 7.4) * 420 : -999;
      lens(v, 0.8, () => { flat(206, '#2b3058'); for (let n = 0; n < 9; n++) { const x = 190 + n * 40; camp(x, 210 + (n % 2) * 5, 1, '#553649', '#3e2538'); if (n % 2) { blaze(x + 21, 214, 7, 11, now + n); } } });
      lens(v, 1, () => { flat(220, '#262a4e'); TREES.forEach(([x, k], i) => { const d = Math.abs(x - front), hit = stp > 0 ? Math.max(0, 1 - d / 46) : 0, w = hit * Math.sin(now * 11 + i) * 9, press = hit * 9; put(x, 228, k, () => { poly([[-6, 0], [-3, -76], [4, -76], [7, 0]], '#3b2f4c'); limb([[0, -60], [-20, -88]], '#3b2f4c', 4); limb([[0, -62], [22, -90]], '#3b2f4c', 4); for (const [u, y, r, q] of [[-27, -96, 20, 0], [28, -98, 20, 0], [0, -90, 24, 0], [-15, -112, 22, 1], [16, -114, 22, 1], [0, -126, 20, 2]]) oval(u + w * (0.4 + q * 0.4), y + press * (0.4 + q * 0.4), r * 1.1, r * 0.92 - press * 0.25, hit > 0.08 ? ['#3f6a72', '#548a84', '#79ac98'][q] : ['#2c4a62', '#35586c', '#406878'][q]); }); if (hit > 0.05) { glow(x, 100, 74, 0.5 * hit, '255,240,200'); for (let n = 0; n < 7; n++) { const u = (((now * 0.7 + RN[n + i]) % 1) + 1) % 1; oval(x - 30 + RN[n + i * 3] * 60 + Math.sin(u * 6) * 5, 106 + u * 88, 2.8, 1.5, `rgba(190,226,190,${hit * (1 - u)})`, u * 5); } } });
        flat(228, '#30345c'); for (let n = 0; n < 40; n++) { const x = -260 + RN[n] * 900; limb([[x, 236 + RN[n + 40] * 40], [x + 2, 228 + RN[n + 40] * 40]], '#414874', 1.6); } bush(170, 240, 1.1, '#2c3a5c'); bush(38, 262, 1.2, '#232c50');
        const w = p.walk, dx = lerp(-120, 134, w), st = gait('gd', dx), cr = w > 0.93 ? 1 : 0.25, up = p.up, sit = 0.62 * cr * (1 - up);
        for (const [who, o, y] of [['soldier', -96, 238], ['mason', -128, 250], ['joab', -42, 244]]) { const t = who === 'joab' ? p.touch : 0; person(who, dx + o, y, { step: st, sit, seat: 20, lean: 0.24, nod: up > 0.4 ? -0.1 : 0, h1: t > 0.1 ? [lerp(22, 38, t), -52] : [24, -44] }); if (who === 'soldier') spear(dx + o + 23, y, 78, 0.18); }
        const no = p.no * Math.sin(now * 5) * 0.16, beat = Math.max(0, Math.sin(now * 6)) * 1.2; person('davidwar', dx, 246, { step: st, sit, seat: 20, lean: 0.2 * (1 - up), nod: (stp > 0 ? -0.42 : -0.06) * (1 - 0.6 * up) + no, h1: up > 0.4 ? [34, -84] : p.no > 0.3 ? [26, -44] : [14, -50], h2: [18, -30], breath: beat }); });
    },
    /** 一路追下去 */
    chase({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 128, 15], hills: ['#a37f8c', '#8a6a7c'] });
      lens(v, 0.8, () => { ridge(208, 12, '#a87a66', 0.012, 2); });
      lens(v, 1, () => { flat(222, '#8f6654'); const x = p.x; for (let n = 0; n < 12; n++) soldier(x + 190 + n * 25, 226 + (n % 3) * 7 - Math.abs(Math.sin(now * 8 + n)) * 4, 2.1, '#5a2f38', '#7a4a3c'); for (const [n, y] of [[250, 250], [330, 262], [410, 246], [150, 258]]) { limb([[n, y], [n + 52, y - 5]], '#c9a26a', 3); oval(n - 22, y - 2, 13, 5, '#8f3f3a'); limb([[n - 33, y - 3], [n - 11, y - 3]], '#e0b060', 1.6); }
        S.dust(224, now, 0.2, '250,214,170'); for (const [who, o, y] of [['soldier', -86, 244], ['mason', -46, 236], ['joab', 40, 238], ['soldier', 78, 248]]) { person(who, x + o, y, { step: now * 9 + o, lean: 0.24, h1: [28, -74] }); spear(x + o + 27, y - 40, 60, 0.7); } person('davidwar', x, 246, { step: now * 9, lean: 0.22, h1: [34, -86], h2: [-16, -54] }); });
    },
    /** 山冈上亚比拿达的家：窗里有金色的光 */
    hillhouse({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [84, 142, 15], hills: ['#6f5a86', '#5a4a6e'] });
      lens(v, 0.8, () => { poly([[-1500, 600], [-1500, 236], [40, 220], [120, 182], [180, 160], [260, 158], [330, 186], [430, 222], [1900, 236], [1900, 600]], '#7a5f6a'); poly([[214, 160], [236, 160], [214, 196], [170, 216], [90, 300], [30, 300], [140, 212], [196, 190]], '#b08a7a'); });
      lens(v, 0.8, () => { glow(222, 128, 130, 0.55 + 0.1 * Math.sin(now), '255,214,130'); house(222, 162, 1.1, 1, '#b8917a', '#94705f'); palm(290, 170, 0.7, now); bush(160, 172, 0.6, '#5f6a5a'); S.tree(120, 194, 0.42, '#54685c', '#43564e'); });
      lens(v, 1.15, () => { ridge(258, 12, '#4a3c56', 0.02, 1); });
    },
  };
  return { ...SETS, oil: SETS.hall, sleep: SETS.cave, cityWon: SETS.city, family: SETS.room, valley2: SETS.valley, hush: SETS.grove, march: SETS.grove };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
