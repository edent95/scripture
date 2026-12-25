// 《列王纪上》第 8 章，「讲成故事」的写法：约柜抬进新殿，云充满了殿，祭司站不住；所罗门跪在坛前，说出「天和天上的天都容不下你」，然后替每一种人求上帝听。
// 上帝只画云和从上面来的光。圣殿外面、山坡、村街用 kings-stage，约柜用 shiloh-stage；殿里面、天、各人的小场面画在这里。最后那个商人（虚构）接第 10 章开头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { shilohStage } from './shiloh-stage.js';
import { RN } from './people.js';

const SOL = { w: 'solomon', x: 200, y: 246 }, KNEEL = { w: 'solomon', x: 168, y: 250, f: -1, sit: 1, seat: 22, h1: [24, -78], h2: [15, -80], nod: -0.24 };
const BASE = { front: { cloud: 0, doors: 0 }, gather: {}, dance: {}, climb: {}, nave: { cloud: 0 }, debir: { cloud: 0 }, tablets: {}, room: {}, kneel: { rise: 0 }, heaven: { up: 0 }, oath: {}, dry: { wet: 0 }, siege: {}, alone: {}, exile: { turn: 0 }, feast: {}, home: {}, trader: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['最里面那一间还空着', 'debir', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['百姓从各地来到耶路撒冷', 'gather', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['今天要把约柜从大卫城抬上来', 'climb', 7, { cx: 200, cy: 178, z: 2, still: 1 }],
  ['一路走在前面跳舞', 'dance', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['祭司把杠子放上肩膀', 'climb', 8, { cx: 196, cy: 158, z: 1.2 }],
  ['站在约柜前献祭', 'climb', 8, { cx: 214, cy: 146, z: 0.8, herd: 1 }],
  ['祭司抬着它走进殿里', 'nave', 8, { cx: 170, cy: 146, z: 1, carry: 1 }],
  ['正好在翅膀底下', 'debir', 8, { cx: 200, cy: 150, z: 1.3, ark: 1, cast: { a: { w: 'lev', x: 104, y: 266, k: 0.56, h1: [22, -44], lean: 0.2 }, b: { w: 'lev2', x: 296, y: 266, k: 0.56, f: -1, h1: [22, -44], lean: 0.2 } } }],
  ['约柜里没有别的', 'tablets', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['里面放的是两块刻了字的石头', 'tablets', 6, { cx: 200, cy: 154, z: 2.1 }],
  ['祭司松开手', 'debir', 7, { cx: 190, cy: 176, z: 1.6, ark: 1, cast: { a: { w: 'lev', x: 40, from: 118, t: 6, y: 268, k: 0.58, f: -1 }, b: { w: 'lev2', x: 84, from: 170, t: 6, y: 272, k: 0.6, f: -1 } } }, true],
  ['云来了', 'debir', 7, { cx: 200, cy: 146, z: 1.1, ark: 1, cloud: 0.45 }, { cloud: 0 }],
  ['金色的墙看不见了', 'nave', 8, { cx: 190, cy: 146, z: 1, cloud: 1 }, { cloud: 0.25 }],
  ['他们退出门外', 'front', 8, { cx: 206, cy: 150, z: 1.25, doors: 1, cloud: 0.6, priests: 1 }, { doors: 1, cloud: 0.2 }],
  ['耶和华的荣光充满了耶和华的殿', 'front', 8, { cx: 206, cy: 128, z: 0.95, cloud: 1, priests: 0 }],
  ['没有一个人出声', 'front', 7, { cx: 200, cy: 196, z: 1.5, crowd: 1 }],
  ['所罗门望着那片云', 'front', 7, { cx: 190, cy: 166, z: 1.7, crowd: 0, doors: 1, cloud: 1, cast: { sol: { ...SOL, x: 150, y: 262, k: 1.05, nod: -0.2 } } }, { doors: 1, cloud: 1 }],
  ['是你永远居住的地方', 'front', 7, { cx: 190, cy: 142, z: 1.05, cast: { sol: { h1: [30, -78], h2: [22, -74] } } }],
  ['他转过身来', 'front', 7, { cx: 200, cy: 158, z: 1.2, crowd: 1, doors: 1, cloud: 0.62, cast: { sol: { ...SOL, x: 200, y: 238, k: 0.96, f: 1, h1: [24, -76], h2: undefined } } }, { doors: 1, cloud: 0.8 }],
  ['他亲口对我父亲大卫说过话', 'front', 7, { cx: 206, cy: 176, z: 2, cast: { sol: { h1: [28, -60], nod: 0 } } }],
  ['大卫当年就想建这座殿', 'room', 7, { cx: 200, cy: 172, z: 1.5, cast: { d: { w: 'davidking', x: 180, y: 246, sit: 1, seat: 20, lean: 0.42, nod: 0.3, h1: [44, -14], h2: [34, -8] } } }],
  ['家里墙边一直靠着几块木头', 'room', 7, { cx: 268, cy: 188, z: 1.9, put: 1, cast: { k: { w: 'kid', x: 246, y: 246, k: 0.66, h1: [26, -56], nod: 0.1 } } }, true],
  ['殿就在他身后', 'front', 8, { cx: 200, cy: 132, z: 0.92, crowd: 1, doors: 1, cloud: 0.62, cast: { sol: { ...SOL, y: 238, k: 0.96, h1: [26, -70] } } }, { doors: 1, cloud: 0.7 }],
  ['当着所有人跪了下去', 'kneel', 8, { cx: 150, cy: 150, z: 1.15, cast: { sol: KNEEL } }],
  ['没有哪个神像你', 'kneel', 7, { cx: 158, cy: 184, z: 2.3 }],
  ['他身后就是那座殿', 'kneel', 7, { cx: 200, cy: 134, z: 0.85 }],
  ['难道上帝真的住在地上吗', 'kneel', 6, { cx: 160, cy: 176, z: 2.8, cast: { sol: { nod: 0.12, h1: [20, -64], h2: [12, -62] } } }],
  ['天的上面还是天', 'heaven', 9, { cx: 200, cy: -56, z: 0.46, up: 1 }, { cy: 176, z: 1.5 }],
  ['天和天上的天都容不下你', 'heaven', 8, { cx: 200, cy: -470, z: 0.62, up: 1 }],
  ['那还能求什么呢', 'kneel', 6, { cx: 158, cy: 180, z: 2.2, cast: { sol: { ...KNEEL, nod: 0.3, h1: [20, -30], h2: [14, -28] } } }, true],
  ['今天，他求上帝听', 'kneel', 7, { cx: 154, cy: 152, z: 1.4, light: 1, cast: { sol: { nod: -0.24, h1: [24, -78], h2: [15, -80] } } }],
  ['两个邻居闹翻了', 'oath', 7, { cx: 130, cy: 164, z: 1.4 }],
  ['地裂了口子', 'dry', 8, { cx: 190, cy: 160, z: 1.25, wet: 1 }],
  ['仇敌堵在城门口', 'siege', 7, { cx: 206, cy: 124, z: 0.92 }],
  ['从外面看不出来', 'alone', 8, { cx: 240, cy: 164, z: 1.4 }],
  ['向这殿伸开两手', 'alone', 7, { cx: 268, cy: 172, z: 2.1, up: 1 }],
  ['只有你一个知道所有世人的心', 'heaven', 8, { cx: 200, cy: 60, z: 0.8, folk: 1 }, { cy: 110 }],
  ['那个人不是以色列人', 'home', 7, { cx: 200, cy: 150, z: 1.05, stranger: 1 }],
  ['他也会站在这里祷告', 'front', 7, { cx: 200, cy: 160, z: 1.35, cast: { e: { w: 'sheban', x: 176, y: 262, h1: [22, -80], h2: [14, -80], nod: -0.18 }, p1: { w: 'man', x: 284, y: 256, f: -1 }, p2: { w: 'woman', x: 316, y: 258, f: -1 } } }, true],
  ['掳到很远的地方去', 'exile', 8, { cx: 200, cy: 146, z: 0.92, march: 1 }],
  ['朝着家的方向站着', 'exile', 8, { cx: 220, cy: 156, z: 1.5, march: 0, turn: 1 }, true],
  ['我们犯了罪，我们作了孽', 'exile', 6, { cx: 232, cy: 146, z: 2.5, turn: 1, h: 1 }],
  ['所罗门的两只手一直举着', 'kneel', 7, { cx: 160, cy: 172, z: 1.9, light: 1, late: 1, cast: { sol: KNEEL } }, true],
  ['他祷告完了', 'kneel', 7, { cx: 160, cy: 166, z: 1.5, late: 1, light: 0, cast: { sol: { ...KNEEL, sit: 0, seat: 14, nod: 0.2, h1: undefined, h2: undefined } } }],
  ['他大声为百姓祝福', 'front', 7, { cx: 200, cy: 146, z: 1.05, crowd: 1, dusk: 1, doors: 1, cloud: 0.3, cast: { sol: { ...SOL, y: 238, k: 0.96, h1: [28, -84], h2: [-16, -82] } } }, { doors: 1, cloud: 0.3 }],
  ['使我们的心归向他', 'front', 7, { cx: 202, cy: 168, z: 2.4, cast: { sol: { h1: [9, -60], h2: undefined, nod: 0.15 } } }],
  ['他们的心都在那里', 'front', 7, { cx: 206, cy: 128, z: 0.85, cast: { sol: { h1: undefined, nod: 0 } } }],
  ['王叫人把院子中间也用上了', 'feast', 7, { cx: 200, cy: 150, z: 0.9, fires: 1 }],
  ['全国的人坐在一起吃饭', 'feast', 8, { cx: 200, cy: 172, z: 1.3 }],
  ['往自己家里走', 'home', 8, { cx: 200, cy: 146, z: 0.95 }, true],
  ['人群里有那个石匠', 'home', 8, { cx: 196, cy: 178, z: 1.7, mason: 1 }, true],
  ['看着最后一队人走下山去', 'front', 7, { cx: 206, cy: 166, z: 1.5, dusk: 1, leave: 1, cast: { sol: { ...SOL, x: 190, y: 246 } } }, true],
  ['有一个卖香料的外国商人', 'trader', 8, { cx: 200, cy: 152, z: 1.25 }],
  ['他有的是时间想', 'trader', 8, { cx: 206, cy: 140, z: 0.85, night: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const { g } = K, Q = (b, m) => ({ ...FOLK[b], ...m });
  const S = bibleStage(K, { ...DAVID_FOLK, ...KINGS_FOLK, kid: { ...KINGS_FOLK.solomonprince, beard: 0 }, dancer: Q('davidking', { crown: 0, cloth: '#f7f1e2', top: '#f7f1e2', shade: '#d8ceb4', sash: '#e0b060', gown: 0 }),
    lev: Q('servant', { cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#3f6aa8', turban: '#fbf5e6' }), lev2: Q('servant', { cloth: '#e2d6ba', top: '#e2d6ba', shade: '#bcae8c', sash: '#7a4a8c', turban: '#efe6d2', hair: '#3a231c', beard: '#3a231c' }),
    trader: Q('man', { skin: '#a56b45', far: '#64402a', cloth: '#5f8a7a', top: '#5f8a7a', shade: '#48695d', sash: '#d9a24a', turban: '#e6d3a0' }), sheban: Q('man', { skin: '#5a3622', far: '#452818', cloth: '#d08a3f', top: '#d08a3f', shade: '#a86c2c', sash: '#4f7f8f', turban: '#f1ead8' }), mason: Q('servant', { skin: '#a26a44', hair: '#2a1c1a', cloth: '#bfae94', top: '#bfae94', shade: '#978770', sash: '#b8553a', band: '#b8553a' }), girl: Q('child', { cloth: '#d9824a', top: '#d9824a', shade: '#b3642f', sash: '#f4dca0' }), captive: Q('man', { cloth: '#8a8272', top: '#8a8272', shade: '#6b6456', sash: '#5a4a3a' }) }); // trader 和第 10 章的商人同一个长相
  const G = kingsStage(S), H = shilohStage(S), { poly, limb, box, oval, glow, put, lens, cam, person, fade } = S, cyc = (x) => ((x % 1) + 1) % 1, LEV = ['lev', 'lev2', 'lev2', 'lev'];
  const act = (q, o = {}) => G.players(q.B.p, q.s, q.now, o);
  /** 云：一团一团往外翻；(x, y) 中心，w h 铺多大，a 多浓 */
  const cloud = (x, y, w, h, a, now, n1 = 26) => { if (a < 0.02) return; glow(x, y, Math.max(w, h) * 1.1, 0.5 * a, '255,244,214'); const n0 = n1 + 12; for (let m = 0; m < n0; m++) { const n = m * 3 < n0 ? m * 3 : m - Math.ceil(n0 / 3) + Math.floor((m - Math.ceil(n0 / 3)) / 2) + 1, u = ((n * 0.618 + 0.1) % 1) - 0.5, d = ((n * 0.7549 + 0.3) % 1) - 0.5, r = (0.13 + RN[n + 310] * 0.13) * Math.min(w, h) * (0.7 + 0.5 * a), q = Math.sin(now * 0.35 + n * 1.7) * r * 0.16; oval(x + u * w * a + q, y + d * h * a - q * 0.6, r * 1.35, r, `rgba(${n % 3 ? '253,248,234' : '246,237,218'},${0.3 + 0.55 * a})`); } };
  const throng = (y, rows, k, now, gap = 0, mid = 200) => { const C = ['#5a7aa0', '#a88a62', '#96627a', '#7a8f7a', '#c9b48a', '#b8704a']; for (let r = 0; r < rows; r++) for (let n = -16; n < 32; n++) { const q = k * (1 + r * 0.12), x = n * 25 + (r % 2) * 12 + RN[(n + 16 + r * 48) % 500] * 8; if (Math.abs(x - mid) < gap) continue; const yy = y + r * 11 + Math.sin(now * 0.8 + n + r) * 0.4; box(x - 6.5 * q, yy - 25 * q, 13 * q, 34 * q, C[(n * 5 + r * 2 + 96) % 6], 5 * q); oval(x, yy - 31 * q, 5.6 * q, 6.2 * q, ['#3a2a24', '#d8c9a8', '#5a4032', '#a9c0c4', '#dcb0ba'][(n * 2 + r + 64) % 5]); } };
  const walker = (x, y, k, i, now, dir = 1, load) => { const w = Math.sin(now * 6 + i) * 4 * k; limb([[x, y - 13 * k], [x + w, y]], '#8f5c3c', 3 * k); limb([[x, y - 13 * k], [x - w, y]], '#7a4d33', 3 * k); limb([[x, y - 13 * k], [x, y - 25 * k]], ['#a08a6e', '#5a8a94', '#c9b48a', '#a86a7a', '#8a9a8f', '#b8863f', '#7a6f9a'][((i % 7) + 7) % 7], 7 * k); oval(x, y - 32 * k, 4.2 * k, 4.6 * k, i % 3 ? '#33221c' : '#e0d2b0'); if (load) limb([[x - 5 * dir * k, y - 25 * k], [x + 7 * dir * k, y - 29 * k]], '#8a6a4a', 5 * k); };
  const line = (y, k, dir, m, now, x0 = -400, x1 = 800, load = 0) => { const o = now * 0.4, f = Math.floor(o); for (let n = Math.floor(x0 / m); n < x1 / m; n++) walker(n * m + (o - f) * m * dir, y, k, n - f * dir, now, dir, load && n % 2); };
  /** 外面看的殿，门口有云 */
  const house = (v, now, p, B) => { G.temple(v, now, { time: B.p.dusk ? 'dusk' : 'day', doors: p.doors, smoke: 0.6, light: p.doors > 0.1 ? 0.9 : 0.4 }); if (p.cloud > 0.02) lens(v, 0.7, () => { cloud(210, 150, 62, 116, cl(p.cloud * 2), now, 16); if (p.cloud > 0.45) { const a = cl((p.cloud - 0.45) * 1.8); cloud(210, 118, 128 * a + 20, 150, a * 0.9, now + 9, 22); S.above(210, 160, 0.5 * a, now, '255,246,220'); } }); };
  const tablet = (x, y, k) => put(x, y, k, () => { K.g.beginPath(); K.g.moveTo(-26, 40); K.g.lineTo(-26, -22); K.g.quadraticCurveTo(-26, -44, 0, -44); K.g.quadraticCurveTo(26, -44, 26, -22); K.g.lineTo(26, 40); K.g.closePath(); K.g.fillStyle = '#b9ad98'; K.g.fill(); poly([[26, 40], [26, -22], [31, -18], [31, 44], [-21, 44], [-26, 40]], '#8f8472'); for (let r = 0; r < 5; r++) limb([[-17, -22 + r * 12], [17 - (r % 3) * 6, -22 + r * 12]], 'rgba(90,78,64,.7)', 2.2); });
  return paint({
    front(q) {
      const { s, now, p, B } = q, v = cam(p, now); house(v, now, p, B);
      if (B.p.priests) lens(v, 0.7, () => { for (let n = 0; n < 5; n++) { const u = cl((s - n * 0.7) / 4.4), e = n % 2 ? 1 : -1, x = 210 + e * lerp(4, 34 + n * 9, u), y = lerp(203, 236, u); if (s > n * 0.7) person(n % 2 ? 'lev' : 'lev2', x, y, { k: lerp(0.52, 0.72, u), face: -e, step: u < 1 ? now * 5 + n : null, h1: [22, -76], lean: -0.12 }); } });
      lens(v, 1, () => { act(q); if (B.p.leave) line(260, 1.25, 1, 34, now, 236, 760, 1); if (B.p.crowd) throng(262, 3, 1.15, now, 0); });
    },
    gather({ now, p }) { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => { const W = ['elder', 'man', 'woman2', 'courtier2', 'man2', 'child', 'elder', 'woman', 'man']; W.forEach((w, n) => { const x = cyc((now * 13 + n * 60) / 540) * 540 - 70, y = 244 + (n % 3) * 5; person(w, x, y, { k: w === 'child' ? 0.66 : 1, step: now * 4.6 + n, h1: n % 3 === 1 ? [18, -54] : undefined }); if (n % 3 === 1) { oval(x + 20, y - 52, 11, 8, '#d9c295'); } }); for (let n = 0; n < 4; n++) S.sheep(cyc((now * 13 + n * 140) / 560) * 560 - 90, 262, 0.95, now, n % 2 ? '#f2ead9' : '#cbb79a'); }); },
    /** 上山的路：约柜抬着走 */
    climb({ s, now, p, B }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [80, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 190 }); lens(v, 0.55, () => { poly([[250, 220], [290, 150], [430, 144], [540, 220]], '#b9a478'); put(350, 150, 0.8, () => { box(-22, -76, 48, 78, '#efe0bd'); box(-27, -80, 58, 6, '#f0b451'); box(-8, -52, 20, 54, '#c98a2c'); box(-46, -30, 26, 32, '#dcc59a'); box(26, -30, 26, 32, '#dcc59a'); }); for (let n = 0; n < 12; n++) G.block(120 + n * 15, 206 - n * 4, 0.42, { c: n % 2 ? '#e0caa0' : '#d3b98a' }); });
      lens(v, 1, () => { box(-1600, 228, 3600, 900, '#c2a878'); limb([[-1500, 250], [1900, 250]], '#dcc594', 24);
        if (B.p.still) { S.lampstand; H.ark(200, 236, 1, { shine: 0.7 }); return; }
        for (let n = 0; n < 7; n++) person(['woman', 'elder', 'man', 'child', 'woman2', 'man2', 'elder'][n], -40 + n * 78, 232, { k: n === 3 ? 0.62 : 0.86, face: n < 3 ? 1 : -1, h1: n % 2 ? undefined : [18, -84] });
        const x = B.p.herd ? 120 : 176, m = B.p.herd ? 0 : 1; H.carried(x, 252, now, { go: m, shine: 0.6, who: LEV }); if (B.p.herd) { person('solomon', 262, 252, { face: -1, h1: [24, -80], h2: [16, -80] }); for (let n = 0; n < 10; n++) S.sheep(320 + n * 26, 250 + (n % 3) * 8, 1, now + n, n % 3 ? '#f2ead9' : '#cbb79a', -1); for (let n = 0; n < 4; n++) put(350 + n * 74, 236, 1, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -1]], '#6b4530', 5); oval(0, -29, 26, 13, n % 2 ? '#8f5634' : '#a8744a'); oval(28, -36, 9, 8, n % 2 ? '#8f5634' : '#a8744a'); limb([[26, -43], [33, -51]], '#e6d6b4', 3); }, 0, -1); S.altar(222, 262, 0.7, now, 26); } });
    },
    dance({ now, p }) { const v = cam(p, now); G.tentyard(v, now, { time: 'dusk', fire: 0.5 }); lens(v, 1, () => { H.carried(60, 250, now, { go: 1, shine: 0.5, k: 0.86, who: LEV }); const b = Math.abs(Math.sin(now * 3)); person('dancer', 232 + Math.sin(now * 1.4) * 8, 248 - b * 9, { step: now * 6, h1: [18, -88 - b * 4], h2: [-20, -84 + b * 6], lean: Math.sin(now * 3) * 0.14, nod: -0.15 }); person('woman', 306, 246, { face: -1, h1: [18, -66 + b * 6], h2: [14, -62] }); person('child', 334, 248, { face: -1, k: 0.66, h1: [14, -92] }); S.glow(200, 140, 260, 0.25); }); },
    nave({ s, now, p, B }) { const v = cam(p, now); G.nave(v, now, { lamp: 1 }); lens(v, 1, () => { if (B.p.carry) H.carried(lerp(-30, 190, ramp(s, 0, 9)), 254, now, { go: 1, shine: 0.7, k: 0.96, who: LEV }); if (p.cloud > 0.02) { const a = p.cloud; box(-1600, -900, 3600, 2300, `rgba(250,242,224,${0.72 * a})`); for (let n = 0; n < 4; n++) cloud(430 - n * 130, 140, 300, 260, cl(a * 1.7 - n * 0.22), now + n * 5, 13); if (s > 0.6 && B.p.cloud) for (const [n, w] of [[0, 'lev'], [1, 'lev2']]) fade(1, () => person(w, 96 - n * 74 - s * 7, 258, { face: -1, step: now * 4 + n, lean: 0.12, h1: [16, -84] })); } }); },
    debir(q) { const { now, p, B } = q, v = cam(p, now); G.debir(v, now, { light: B.p.ark ? 1 : 0.62, lx: 200, ly: 210 }); lens(v, 1, () => { if (B.p.ark) H.ark(200, 262, 0.78, { shine: 0.8, wings: 1, pole: 118 }); act(q); if (p.cloud > 0.02) { cloud(200, 190, 340, 150, p.cloud * 1.6, now, 26); cloud(200, 90, 380, 160, cl(p.cloud * 1.6 - 0.2), now + 4, 20); } }); },
    tablets({ now, p }) { const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 2300, '#2a1a1c'); glow(200, 130, 240, 0.55); box(66, 64, 268, 166, '#c4842c', 3); box(80, 78, 240, 138, '#6d4420', 2); box(80, 204, 240, 12, '#8a5a20'); for (const x of [66, 324]) box(x, 60, 10, 170, '#fbe0a0', 2); box(60, 222, 280, 10, '#fbe0a0', 2); box(-40, 196, 106, 9, '#e9ab45', 4); box(334, 196, 106, 9, '#e9ab45', 4); tablet(162, 162, 1); tablet(236, 162, 1); poly([[120, 78], [280, 78], [310, 204], [90, 204]], 'rgba(255,232,170,.10)'); }); },
    /** 大卫的旧屋子：地上摆着木头；后来靠在墙边 */
    room(q) { const { now, p, B } = q, v = cam(p, now); G.chamber(v, now, { time: 'dusk', bed: 0, lamp: 1 }); lens(v, 1, () => { if (B.p.put) { for (const [x, w, h, r] of [[300, 10, 62, 0.1], [314, 9, 50, 0.16], [326, 12, 40, 0.24]]) put(x, 238, 1, () => { box(-w / 2, -h, w, h, '#b8764a', 1); box(-w / 2, -h, 3, h, '#d99a6a', 1); }, r); } else { for (const [x, y, w, h] of [[214, 250, 74, 7], [214, 218, 8, 32], [280, 218, 8, 32], [238, 226, 7, 24], [258, 226, 7, 24], [210, 211, 82, 8]]) { box(x, y - 3, w, h, '#b8764a', 1); limb([[x + 2, y - 2], [x + w - 2, y - 2]], '#d99a6a', 1.6); } } act(q); }); },
    /** 坛前跪着，背后是殿 */
    kneel(q) { const { now, p, B } = q, v = cam(p, now); house(v, now, { doors: 0.6, cloud: B.p.late ? 0.3 : 0.6 }, { p: { dusk: B.p.late } }); lens(v, 1, () => { if (B.p.light) S.above(166, 236, 0.75, now); box(118, 247, 96, 5, '#e6d6b4', 2); act(q); if (p.z < 1.5 || B.p.z < 1) throng(284, 2, 1.25, now, 64, 160); }); },
    /** 天，一层上面还有一层；底下一座很小的殿。folk 1 = 底下是一家一家的灯 */
    heaven({ s, now, p, B }) {
      const v = cam(p, now); lens(v, 1, () => {
        const k = g.createLinearGradient(0, 260, 0, -760), nt = B.p.folk; (nt ? ['#3a3f70', '#1a2350', '#0b0f2c', '#07081c'] : ['#e6e6c8', '#8fc0d4', '#3f6fae', '#1f2a66', '#0b0f2c', '#07081c']).forEach((c, i, A) => k.addColorStop(i / (A.length - 1), c)); g.fillStyle = k; g.fillRect(-1700, -1700, 4000, 3000); g.fillStyle = nt ? '#07081c' : '#07081c'; g.fillRect(-1700, -2600, 4000, 1845);
        for (let n = 0; n < 190; n++) { const y = (nt ? 150 : -190) - RN[n] * 900, x = -500 + RN[n + 200] * 1400, r = 0.8 + RN[n + 300] * 1.7; oval(x, y, r, r, `rgba(245,240,255,${0.5 + 0.4 * Math.sin(now * 1.3 + n)})`); }
        if (!nt) for (let n = 0; n < 240; n++) { const u = RN[n + 90] * 1700 - 650, y = -470 - (u - 200) * 0.34 + (RN[n + 330] + RN[(n * 7) % 500] - 1) * 170, r = 0.8 + RN[(n * 3) % 500] * 1.9; oval(u, y, r, r, `rgba(${n % 4 ? '236,236,255' : '255,226,176'},${0.45 + 0.4 * RN[n + 20]})`); }
        if (!nt) { for (const [y, n0, a] of [[60, 9, 0.6], [-70, 8, 0.42], [-190, 7, 0.26]]) for (let n = 0; n < n0; n++) { const x = -260 + ((n * 118 + now * (4 + n0) + RN[n + n0] * 60) % 980); oval(x, y + RN[n + 30] * 26, 80, 13, `rgba(255,250,236,${a})`); oval(x + 26, y - 9 + RN[n + 30] * 26, 40, 13, `rgba(255,250,236,${a * 0.9})`); } g.lineCap = 'round'; }
        for (let n = 0; n < 9; n++) { const x = -200 + n * 104; glow(x, -470 - (x - 200) * 0.34, 170, 0.2, n % 2 ? '170,190,255' : '255,214,190'); }
        S.ridge(232, 16, nt ? '#20274b' : '#8c9f78', 0.012, 2); S.flat(238, nt ? '#1a2042' : '#b5a46c');
        if (nt) { for (let n = 0; n < 34; n++) { const x = -330 + n * 32 + RN[n] * 12, y = 226 + (n % 4) * 15, on = n % 5 ? 1 : 0; G.block(x, y, 0.55, { t: G.tone('night'), lit: on }); } for (let n = 0; n < 9; n++) { const u = cyc(now * 0.09 + n / 9), x = -120 + n * 80; oval(x + Math.sin(u * 5 + n) * 6, 200 - u * 300, 2.4, 2.4, `rgba(255,226,160,${Math.sin(Math.PI * u)})`); } } else { put(210, 240, 0.34, () => { box(-60, -106, 120, 106, '#efe0bd'); box(-66, -112, 132, 8, '#f0b451'); box(-20, -74, 40, 74, '#c98a2c'); box(-100, -50, 40, 50, '#dcc59a'); box(60, -50, 40, 50, '#dcc59a'); }); person('solomon', 172, 243, { k: 0.2, sit: 1, seat: 22, h1: [20, -78], h2: [12, -80], face: -1 }); }
      });
    },
    oath({ now, p }) { const v = cam(p, now); G.temple(v, now, { time: 'day', smoke: 0.8 }); lens(v, 1, () => { person('man', 74, 252, { h1: [20, -88], nod: -0.05 }); person('zadok', 126, 250, { h1: [18, -50], face: 1 }); person('man2', 184, 252, { face: -1, h1: [20, -88 + Math.sin(now * 2) * 2] }); person('woman2', 226, 254, { face: -1, h1: [14, -46] }); }); },
    /** 旱地；wet 从 0 到 1 雨来了 */
    dry({ s, now, p }) { const v = cam(p, now), w = ramp(s, 4, 6.4); G.hills(v, now, { time: 'day', dry: 1, storm: s > 4.4 ? 1 : 0, village: 0 }); if (w > 0) S.rain(now, 0.5 * w); lens(v, 1, () => { for (let n = 0; n < 12; n++) { const x = 20 + n * 32, y = 244 + (n % 3) * 9; limb([[x, y], [x + 12, y + 5], [x + 21, y], [x + 31, y + 6]], '#6b4a30', 2.2); limb([[x + 12, y + 5], [x + 9, y + 13]], '#6b4a30', 1.8); } for (let n = 0; n < 6; n++) limb([[270 + n * 17, 240], [266 + n * 17 + (n % 2) * 6, 222]], '#a8844a', 2.4); person('man', 186, 246, { sit: 1, seat: 21, nod: -0.24, h1: [24, -78], h2: [15, -80] }); person('child', 140, 246, { k: 0.66 }); }); },
    siege({ now, p }) { const v = cam(p, now); G.gate(v, now, { time: 'dusk', open: 0 }); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = -8; n < 26; n++) S.soldier(n * 26 + (r % 2) * 13, 252 + r * 13, 1.35 + r * 0.12, ['#4a3444', '#5a3a3a', '#3f3a4f'][(n + r + 30) % 3], '#1d1518'); for (const x of [150, 296]) person('kguard', x, 14, { k: 0.62, face: x < 200 ? -1 : 1 }); }); for (let n = 0; n < 34; n++) { const x = cyc(RN[n] + now * 0.06) * 620 - 110, y = 24 + RN[n + 40] * 110 + Math.sin(now * 3 + n) * 5; limb([[x - 4, y], [x + 4, y - 1]], '#3a2a1c', 2.6); limb([[x, y], [x - 4, y - 5 - Math.sin(now * 20 + n) * 2]], 'rgba(240,226,190,.7)', 1.6); } },
    alone({ now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'night', lamp: 0.55, fire: 0.1, bed: 1 }); lens(v, 1, () => { person('man', 262, 240, B.p.up ? { sit: 1, seat: 32, h1: [30, -72], h2: [22, -70], nod: -0.15 } : { sit: 1, seat: 32, lean: 0.3, nod: 0.4, h1: [22, -58], h2: [18, -56], breath: Math.sin(now * 0.8) * 0.8 }); if (B.p.up) glow(290, 160, 80, 0.3); }); },
    /** 远方：平的河边，天很大 */
    exile({ s, now, p, B }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [90, 150, 20], hills: null }); lens(v, 0.6, () => { box(-1600, 196, 3600, 900, '#8a5a5f'); for (const x of [-90, 40, 330, 450]) S.palm(x, 204, 0.8, now); for (let n = 0; n < 6; n++) S.house(292 + n * 34, 206, 0.52, n % 2, '#9a6458', '#7a4a4a'); }); lens(v, 1, () => { box(-1600, 212, 3600, 22, '#c98a78'); for (let n = 0; n < 14; n++) limb([[-300 + n * 70 + Math.sin(now + n) * 5, 222], [-270 + n * 70 + Math.sin(now + n) * 5, 222]], 'rgba(255,226,190,.6)', 1.8); box(-1600, 232, 3600, 900, '#7a4f4c'); for (let n = 0; n < 22; n++) limb([[-500 + n * 57, 236], [-498 + n * 57, 218 - (n % 3) * 5]], '#5d5a3f', 2);
        if (B.p.march) { limb([[-1500, 252], [1900, 252]], '#94655c', 15); line(252, 1.5, 1, 32, now, -420, 420); for (const x of [430, 40]) person('northguard', x, 262, { k: 1.05, step: now * 5, h1: [18, -56] }); return; }
        [['elder', 296, 1], ['woman', 336, 1]].forEach(([w, x], n) => person(w, x, 246, { sit: 1, seat: 14, face: -1, nod: 0.35 })); person('captive', 232, 248, { face: s > 1.4 || B.p.h ? -1 : 1, h1: B.p.h ? [10, -62] : undefined, h2: B.p.h ? [6, -60] : undefined, nod: B.p.h ? 0.32 : -0.08 }); });
    },
    feast({ now, p, B }) { const v = cam(p, now); G.temple(v, now, { time: 'dusk', smoke: 1, light: 0.8 }); lens(v, 1, () => { if (B.p.fires && B.p.z < 1) { for (const [x, y, k] of [[140, 250, 0.8], [220, 246, 0.72], [300, 252, 0.8]]) S.altar(x, y, k, now, 40 * k); person('lev', 178, 254, { h1: [26, -56] }); person('lev2', 260, 254, { h1: [26, -56] }); person('solomon', 80, 254, { h1: [30, -62] }); return; } const W = ['man', 'woman', 'elder', 'woman2', 'man2', 'child', 'courtier', 'woman', 'elder']; W.forEach((w, n) => person(w, 14 + n * 47, 256, { sit: 1, seat: 24, k: w === 'child' ? 0.72 : 1, face: n % 2 ? -1 : 1, h1: [23, -42 - Math.max(0, Math.sin(now * 1.5 + n * 2)) * 16] })); G.table(-30, 272, 470); }); },
    home({ now, p, B }) {
      const v = cam(p, now); if (B.p.stranger) { S.sky('dawn', v, now, { sun: [330, 128, 17], hills: ['#c9a08a', '#b98a70'], y: 200 }); lens(v, 0.7, () => S.ridge(222, 20, '#d0a070', 0.01, 3)); lens(v, 1, () => { S.flat(236, '#dcb27a'); const x = 176; person('sheban', x + 62, 250, { step: now * 4, h1: [18, -58] }); limb([[x + 80, 252], [x + 80, 164]], '#7a5236', 3); S.donkey(x - 8, 250, 1.15, now, { go: 1, load: 1 }); S.dust(256, now, 0.2); }); return; }
      G.hills(v, now, { time: 'day' }); lens(v, 0.55, () => put(120, 168, 0.6, () => { poly([[-90, 30], [-60, 0], [70, 0], [110, 30]], '#a89468'); box(-22, -76, 48, 78, '#efe0bd'); box(-27, -80, 58, 6, '#f0b451'); box(-8, -52, 20, 54, '#c98a2c'); })); lens(v, 1, () => { for (const [y, k, d, m] of [[226, 0.95, 1, 27], [256, 1.55, -1, 40]]) { limb([[-1500, y], [1900, y]], '#d6c48c', 15 * k); line(y, k, d, m, now, -420, 820, 1); } if (B.p.mason) { const x = 214; person('girl', x + 34, 266, { k: 0.8, face: 1, h2: [-20, -58], nod: -0.05 }); person('mason', x, 266, { face: -1, k: 1.02, h2: [-16, -48], breath: Math.sin(now * 1.4) * 0.5 }); } else person('child', 210 + Math.sin(now) * 20, 272, { k: 0.8, step: now * 7, h1: [14, -92], h2: [-10, -90], face: Math.cos(now) > 0 ? 1 : -1 }); });
    },
    trader({ s, now, p, B }) {
      const v = cam(p, now), nt = B.p.night; S.sky(nt ? 'night' : 'dusk', v, now, { sun: nt ? [300, 30, 11] : [330, 146, 19], hills: nt ? ['#28305a', '#20274b'] : ['#8a5a62', '#6f4a58'], y: 200 }); lens(v, 0.5, () => put(70, 186, 0.5, () => { const t = G.tone(nt ? 'night' : 'dusk'); poly([[-110, 40], [-70, 0], [80, 0], [130, 40]], t('#a89468')); box(-22, -76, 48, 78, t('#efe0bd')); box(-8, -52, 20, 54, '#f2b860'); glow(2, -26, 60, 0.6); })); lens(v, 1, () => { S.ridge(240, 8, nt ? '#3a3a5c' : '#a8745a', 0.012, 2); S.flat(246, nt ? '#33345a' : '#b8845f'); const x = 176 + (nt ? s * 3 : 0); S.camel(x, 252, 1, now, { go: 1, load: 1, c: nt ? '#7a6a78' : '#c99a62', d: nt ? '#62566a' : '#a87c48' }); person('trader', x + 86, 254, { step: now * 4, h1: [-12, -56], nod: nt ? -0.12 : 0.05 }); limb([[x + 74, 198], [x + 58, 170]], '#e6d6a8', 1.6); S.dust(256, now, nt ? 0.05 : 0.16); });
      if (nt) box(-1600, -900, 3800, 2400, 'rgba(18,18,56,.18)');
    },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
