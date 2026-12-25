// 《创世记》第 45 章，「讲成故事」的写法：整个约瑟故事的高点。门关上，他说出自己是谁；哥哥们从吓呆到开口说话；最后老父亲看见了从埃及来的车。
// 人物长相与布景在 bible-stage.js，约瑟的大厅在 egypt-stage.js。往左 = 回迦南去，往右 = 往埃及来。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const ROOM = { cx: 250, cy: 160, z: 1.2, out: 1, stand: 1, down: 0, near: 0, fear: 0, look: 0, palm: 0, chest: 0, point: 0, hug: 0, call: 0 };
const WAIT = { cx: 150, cy: 160, z: 1.2, come: 0, car: 0, numb: 0, up: 0, chest: 0, tell: 0 };
const START = {
  hall: { ...ROOM, out: 0, stand: 0 }, room: ROOM, close: { ...ROOM, down: 1, near: 1, look: 0.5 },
  court: { cx: 60, cy: 150, z: 1.2 }, trail: { cx: 40, cy: 165, z: 1.3 }, jail: { cx: 880, cy: 150, z: 1.2 }, store: { cx: 1290, cy: 150, z: 1.1 }, bound: { cx: 330, cy: 160, z: 1.4 },
  home: { cx: 130, cy: 160, z: 1.5 }, dream: { cx: 200, cy: 150, z: 0.95 }, kiss: { cx: 200, cy: 160, z: 1.5 }, coat: { cx: 200, cy: 155, z: 1.2, turn: 0 }, talk: { cx: 200, cy: 165, z: 1.2 },
  royal: { cx: 240, cy: 150, z: 1.1, jo: 0, joy: 0 }, yard: { cx: 200, cy: 155, z: 0.9, give: 0, ben: 0, say: 0, go: 0 },
  wait: WAIT, robe: { cx: 200, cy: 160, z: 1.3 }, wait2: { ...WAIT, come: 1, numb: 1 },
};
export const BEATS = chain(START, [
  ['犹大说完了', 'hall', 7, { cx: 205, cy: 150, z: 0.95 }],
  ['台上的那位大人没有说话', 'hall', 6, { cx: 316, cy: 158, z: 1.9 }],
  ['他们不知道，他就是约瑟', 'hall', 7, { cx: 120, cy: 162, z: 1.4 }],
  ['约瑟看着犹大', 'hall', 7, { cx: 276, cy: 160, z: 1.75 }],
  ['他再也忍不住了', 'hall', 5, { cx: 312, cy: 146, z: 2.1, stand: 1, call: 1 }],
  ['侍卫出去了，管家出去了', 'hall', 8, { cx: 60, cy: 150, z: 0.82, out: 1, call: 0 }],
  ['门外的人听见有人放声大哭', 'court', 9, { cx: 425, cy: 130, z: 0.95 }],
  ['我父亲还活着吗', 'room', 7, { cx: 298, cy: 142, z: 2.2, chest: 1 }],
  ['没有人回答', 'room', 6, { cx: 130, cy: 160, z: 1.5, fear: 1 }],
  ['那个被他们卖掉的孩子', 'room', 6, { cx: 190, cy: 128, z: 0.74, chest: 0 }],
  ['约瑟从台上走了下来', 'room', 6, { cx: 268, cy: 164, z: 1.5, down: 1, palm: 0.6 }],
  ['他们就走近。一步', 'room', 7, { cx: 190, cy: 170, z: 1.6, near: 1, fear: 0.3, look: 0.7 }],
  ['我是你们的兄弟约瑟', 'room', 6, { cx: 262, cy: 146, z: 2.3, chest: 1, palm: 0 }],
  ['哥哥们从来没有对外人讲过', 'room', 6, { cx: 130, cy: 158, z: 2, look: 1 }],
  ['他们等着他发怒', 'room', 5, { cx: 252, cy: 180, z: 2.8, chest: 0 }],
  ['不要因为把我卖到这里而难过', 'room', 8, { cx: 232, cy: 158, z: 1.7, palm: 1, look: 0.6 }],
  ['约瑟想起那口坑', 'trail', 9, { cx: 420, cy: 160, z: 1.15 }],
  ['他想起牢房', 'jail', 7, { cx: 836, cy: 142, z: 1.3 }],
  ['一座一座装满的粮仓', 'store', 8, { cx: 1420, cy: 142, z: 0.85 }],
  ['有一大批人逃过这场灾', 'store', 7, { cx: 1640, cy: 170, z: 1.35 }],
  ['这样看来，打发我到这里来的', 'close', 7, { cx: 250, cy: 148, z: 2, chest: 1 }],
  ['犹大还站在最前面', 'close', 6, { cx: 95, cy: 150, z: 1.25, chest: 0 }],
  ['约瑟心里还有一件更急的事', 'home', 7, { cx: 110, cy: 168, z: 1.9 }],
  ['你们赶快上去见我父亲', 'close', 7, { cx: 200, cy: 155, z: 1.25, point: 1 }],
  ['他连住的地方都想好了', 'dream', 8, { cx: 235, cy: 150, z: 1.1 }],
  ['有人偷偷抬眼看他', 'close', 7, { cx: 232, cy: 146, z: 2.4, look: 0, point: 0 }],
  ['我弟弟便雅悯也亲眼看见了', 'close', 7, { cx: 246, cy: 152, z: 1.8, palm: 1, look: 0 }],
  ['便雅悯站在兄弟们中间', 'close', 6, { cx: 208, cy: 158, z: 2.5, palm: 0 }],
  ['约瑟搂着他的脖子哭了', 'close', 8, { cx: 226, cy: 154, z: 2.2, hug: 1 }],
  ['一个一个地亲', 'kiss', 10, { cx: 200, z: 1.5 }],
  ['在家里的时候，哥哥们没有', 'coat', 7, { cx: 215, cy: 158, z: 1.15, turn: 1 }],
  ['现在，他们开口和他说话了', 'talk', 8, { cx: 200, cy: 170, z: 1.35 }],
  ['消息传进法老家里', 'royal', 7, { cx: 235, cy: 150, z: 1.05 }],
  ['法老和他的臣仆都觉得', 'royal', 6, { cx: 330, cy: 146, z: 1.8, joy: 1 }],
  ['他叫约瑟去告诉兄弟们', 'royal', 7, { cx: 262, cy: 150, z: 1.35, jo: 1 }],
  ['路那么远，老人和孩子怎么走', 'yard', 7, { cx: 330, cy: 170, z: 1.3 }],
  ['车一辆一辆拉进院子', 'yard', 7, { cx: 230, cy: 145, z: 0.75 }],
  ['约瑟给每个哥哥一套', 'yard', 7, { cx: 76, cy: 166, z: 1.9, give: 1 }],
  ['给便雅悯的是五套', 'yard', 6, { cx: 122, cy: 180, z: 2.6, give: 1, ben: 1 }],
  ['给父亲的最多', 'yard', 8, { cx: 980, cy: 178, z: 1.05, ben: 1 }],
  ['约瑟站在车旁边', 'yard', 7, { cx: 150, cy: 158, z: 1.7, ben: 1, say: 1 }],
  ['他没有解释', 'yard', 7, { cx: 60, cy: 148, z: 0.9, ben: 1, say: 0, go: 1 }],
  ['雅各坐在帐篷门口等', 'wait', 7, { cx: 118, cy: 165, z: 1.6 }],
  ['远处扬起了灰', 'wait', 8, { cx: 470, cy: 165, z: 1.3, come: 0.2 }],
  ['儿子们跑到他面前', 'wait', 7, { cx: 200, cy: 156, z: 1.15, come: 1, tell: 1 }],
  ['雅各的心一下子木了', 'wait', 6, { cx: 122, cy: 162, z: 2.4, numb: 1, tell: 0 }],
  ['送来一件沾了血的袍子', 'robe', 8, { cx: 190, cy: 166, z: 1.55 }],
  ['一句一句讲给他听', 'wait2', 7, { cx: 175, cy: 160, z: 1.5, tell: 1 }],
  ['看见了他们身后的车', 'wait2', 8, { cx: 300, cy: 150, z: 0.82, car: 1, tell: 0, numb: 0.55 }],
  ['放羊的人家，没有这样的车', 'wait2', 6, { cx: 462, cy: 172, z: 1.55, numb: 0.3 }],
  ['他的心活了过来', 'wait2', 6, { cx: 124, cy: 158, z: 2.6, numb: 0, chest: 1 }],
  ['够了！我儿子约瑟还活着', 'wait2', 7, { cx: 165, cy: 152, z: 1.7, up: 1, chest: 0 }],
  ['他撑着手杖站了起来', 'wait2', 8, { cx: 275, cy: 135, z: 0.74, up: 1 }],
]);

const mod = (x, m) => ((x % m) + m) % m;
// 十一个兄弟站的位置：[谁, x, 前排 1 后排 0]，犹大在最前
const BRO = [['gad', -34, 0], ['asher', -8, 1], ['naph', 16, 0], ['dan', 40, 1], ['zeb', 64, 0], ['issa', 90, 1], ['levi', 112, 0], ['simeon', 138, 1], ['reuben', 164, 0], ['benjamin', 192, 1], ['judah', 224, 0]];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, {
    ...EGYPT_FOLK, ...BROTHERS, joejail: { ...EGYPT_FOLK.joseph, top: '#8b7c6c', cloth: '#8b7c6c', shade: '#6c6054', sash: '#5a4a40', beard: '#241a1a', edge: '#8b7c6c' }, // 和 41 章牢里的约瑟一样
  }), { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, flat, tent, palm, bush, rock, sheep, camel, donkey, well, staff, dust, ridge } = S, E = egyptStage(S, K), lord = E.lord;

  const wheel = (x, y, r, roll) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = '#5a3823'; g.lineWidth = 5; g.stroke(); g.beginPath(); g.arc(x, y, r - 1.5, 0, TAU); g.strokeStyle = '#d9a55c'; g.lineWidth = 1.6; g.stroke(); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + roll; limb([[x, y], [x + Math.cos(t) * (r - 2), y + Math.sin(t) * (r - 2)]], '#7a4e2e', 2.8); } oval(x, y, 4, 4, '#d9a55c'); };
  /** 拉车的牛，头朝右 */
  const ox = (x, y, k, now, go = 1, c = '#c98f5c', d = '#a26c40') => put(x, y, k, () => { [[-26, d, 0], [20, d, 3.1], [-19, c, 1.6], [27, c, 4.7]].forEach(([u, q, h]) => { const w = go ? Math.sin(now * 4 + h) * 7 : 0; limb([[u, -30], [u + w * 0.4, -15], [u + w, -2]], q, 6.4); }); limb([[-36, -48], [-42, -34], [-41, -18]], d, 3); oval(0, -42, 36, 16, c); oval(18, -50, 14, 10, c); const b = go ? Math.sin(now * 4) * 1.4 : 0; limb([[30, -46], [46, -52 + b]], c, 15); poly([[42, -62 + b], [60, -50 + b], [61, -40 + b], [50, -42 + b], [40, -48 + b]], c); oval(59, -44 + b, 4.6, 4.4, d); limb([[43, -61 + b], [40, -74 + b], [48, -80 + b]], '#efe3c8', 3.4); limb([[38, -57 + b], [31, -53 + b]], d, 4.6); });
  /** 法老派来的车：两对轮子，木头的车厢，亚麻的篷。inside 画坐在里面的人（原点在车板上） */
  const wagon = (x, y, k, roll, inside, roof = 1) => put(x, y, k, () => {
    if (roof) { for (const u of [-50, 50]) limb([[u, -34], [u, -112]], '#7a4e2e', 3.4); g.beginPath(); g.moveTo(-60, -108); g.quadraticCurveTo(0, -132, 60, -108); g.lineTo(60, -100); g.quadraticCurveTo(0, -122, -60, -100); g.closePath(); g.fillStyle = '#efe4c8'; g.fill(); for (let n = 0; n < 5; n++) limb([[-46 + n * 23, -113 - (n === 2 ? 5 : n % 4 ? 3 : 0)], [-46 + n * 23, -105 - (n === 2 ? 5 : n % 4 ? 3 : 0)]], '#2f7fa0', 4); }
    if (inside) put(0, -32, 1, inside);
    box(-60, -46, 120, 22, '#a86f3e', 3); limb([[-60, -46], [60, -46]], '#e6b768', 3); for (let n = 0; n < 6; n++) { poly([[-50 + n * 20, -40], [-42 + n * 20, -30], [-58 + n * 20, -30]], n % 2 ? '#2f7fa0' : '#c2593c'); } limb([[58, -28], [104, -34]], '#7a4e2e', 4);
    wheel(-34, -18, 18, roll); wheel(34, -18, 18, roll);
  });
  const grass = (x0, x1, y, h, now, c = '#6fa052') => { for (let x = x0; x < x1; x += 11) { const i = mod(Math.round(x / 11), 200), w = Math.sin(now * 1.2 + x * 0.04) * 2.4; limb([[x, y + RN[i] * 8], [x + w, y - h * (0.5 + RN[i + 40] * 0.6) + RN[i] * 8]], i % 2 ? c : '#89b55f', 2); } };
  const reeds = (x, y, k, now) => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const w = Math.sin(now + n) * 2, u = -20 + n * 5; limb([[u, 0], [u + w, -44 - RN[n] * 22]], '#5f8f4e', 2); const ey = -44 - RN[n] * 22; for (const a of [-0.9, -0.4, 0, 0.4, 0.9]) limb([[u + w, ey], [u + w + Math.sin(a) * 11, ey - Math.cos(a) * 9]], '#8fb560', 1.4); } });
  /** 绿色的歌珊：河汊、棕榈、草 */
  const goshen = (v, now, from = -1500) => {
    sky('day', v, now, { sun: [330, 20, 17], hills: null });
    lens(v, 0.4, () => { flat(176, '#8fb878'); box(-1500, 182, 3500, 15, '#7fbcd0'); for (let n = 0; n < 30; n++) limb([[-600 + n * 58 + Math.sin(now + n) * 5, 187 + (n % 3) * 3], [-580 + n * 58 + Math.sin(now + n) * 5, 187 + (n % 3) * 3]], '#b8dfe6', 1.4); for (let n = 0; n < 12; n++) palm(-420 + n * 112 + RN[n] * 50, 182, 0.52 + RN[n + 9] * 0.2, now); });
    lens(v, 0.7, () => { g.fillStyle = '#7aa95c'; g.fillRect(from, 206, 4000, 600); for (let n = 0; n < 9; n++) reeds(Math.max(from, -500) + n * 135, 212, 0.75, now); });
  };
  const br = (now, i, q = 1.2) => Math.sin(now * q + i) * 0.5;
  /** 少年约瑟的那件长袍，挂着的样子：肩在 (x, y) */
  const robe = (x, y, k, now, torn = 0) => E.robe(x, y + 68 * k, k * 0.86, { spread: torn ? 0.5 : 0.8, old: torn, torn, sway: Math.sin(now * 1.6) * 2 });
  /** 叠好的一套衣服 */
  const folded = (x, y, c, d) => { box(x - 12, y - 7, 24, 7, c, 2); limb([[x - 11, y - 1.4], [x + 11, y - 1.4]], d, 1.8); };
  const bros = (now, p, skip = '') => BRO.forEach(([w, x, f], i) => { if (w === skip) return; const st = p.near > 0.03 && p.near < 0.97 ? now * 3 + i : null, back = p.fear * (34 - i * 1.6 + (i % 3) * 5); const dn = [1, 5, 8].includes(i) ? ramp(p.fear, 0.45, 0.95) : 0; person(w, x + p.near * 12 - back, f ? 242 : 233, { k: 1.03, ...(dn ? { sit: dn, seat: lerp(40, 13, dn), legs: 'cross' } : {}), step: st, lean: -0.17 * p.fear + (w === 'judah' ? 0.12 * (1 - p.stand) : 0), nod: lerp(0.12, 0.5, p.look) - 0.1 * p.fear, h1: p.fear > 0.5 && i % 3 === 0 ? [15, -62] : w === 'judah' && p.stand < 0.5 ? [24, -56] : [12, -48], h2: w === 'judah' && p.stand < 0.5 ? [21, -52] : p.look > 0.4 ? [9, -46] : undefined, breath: br(now, i, 1.2 + p.fear) }); });

  const hush = (a, x) => { box(-1600, -900, 3600, 1130, `rgba(16,12,46,${0.34 * a})`); poly([[x - 190, -160], [x - 130, -160], [x + 62, 250], [x - 58, 250]], `rgba(255,232,180,${0.17 * a})`); oval(x + 2, 246, 60, 9, `rgba(255,232,180,${0.2 * a})`); };
  const room = ({ now, p: P0, s, B }) => {
    const p = B.at.startsWith('侍卫出去了') ? { ...P0, out: ramp(s, 0.3, 7.6), cx: lerp(300, 40, ramp(s, 0, 5)) } : P0; // 人一个跟一个走出去，走得慢
    const v = cam(p, now), D = p.down, H = p.hug; E.hall(v, now); const shut = ramp(p.out, 0.86, 1);
    lens(v, 1, () => {
      if (shut > 0.01) { const w = 43 * shut; box(HALL.door - 43, 70, w, 158, '#7a4e33'); box(HALL.door + 43 - w, 70, w, 158, '#7a4e33'); for (const y of [92, 146, 200]) { limb([[HALL.door - 43, y], [HALL.door - 43 + w, y]], '#f0b451', 4); limb([[HALL.door + 43 - w, y], [HALL.door + 43, y]], '#f0b451', 4); } }
      if (shut > 0.01) hush(shut, lerp(300, 255, p.down)); // 只剩他们自己：四周暗下来，窗里一道光落在约瑟身上
      // 旁人：兵、翻译、管家、抄写的人，往左边的门走出去
      if (p.out < 0.99) [['guard', 470, 234, 0], ['guard', -96, 234, 0], ['scribe', 440, 240, 0.05], ['steward', 412, 246, 0.12], ['interp', 380, 252, 0.2]].forEach(([w, x, y, d], i) => { const u = cl(p.out * 1.3 - d), go = u > 0.02 && u < 0.98, nx = lerp(x, HALL.door, u); person(w, nx, lerp(y, 236, ramp(u, 0.6, 1)), { k: 1.03, face: go || i !== 1 ? -1 : 1, step: go ? now * 7 + i : null, h1: w === 'guard' ? [17, -56] : [13, -50], a: 1 - ramp(u, 0.94, 1) }); if (w === 'guard' && u < 0.94) { const q = go || i !== 1 ? -1 : 1; limb([[nx + 18 * q, y], [nx + 18 * q, 116]], '#8a5a34', 3); poly([[nx + 18 * q - 5, 118], [nx + 18 * q, 100], [nx + 18 * q + 5, 118]], '#d8dfe4'); } });
      bros(now, p, H > 0.02 ? 'benjamin' : '');
      const jx = lerp(lerp(HALL.seat, 304, p.stand), 270, D), jy = lerp(HALL.dais, 240, ramp(D, 0.35, 0.8)), sob = H * Math.sin(now * 5.4);
      const h1 = p.call > 0.05 ? [lerp(13, 38, p.call), lerp(-44, -74, p.call)] : p.point > 0.05 ? [lerp(13, 39, p.point), lerp(-44, -70 + Math.sin(now * 2.2) * 2, p.point)] : p.chest > 0.05 ? [lerp(13, 11, p.chest), lerp(-44, -64, p.chest)] : p.palm > 0.05 ? [lerp(13, 32, p.palm), lerp(-44, -56, p.palm)] : p.stand < 0.5 ? undefined : [13, -46 + Math.sin(now * 1.4)];
      if (H > 0.02) { const bx = lerp(204, 212, H), hug = () => person('benjamin', bx, 242, { k: 1.03, lean: 0.17 * H, nod: 0.12 + 0.34 * H, h1: [lerp(12, 28, H), lerp(-48, -60 + sob, H)], h2: [lerp(9, 26, H), lerp(-46, -74, H)], breath: sob * 0.5 }); lord(lerp(jx, 250, H), 242, { k: 1.07, face: -1, stand: 1, lean: 0.2 * H, nod: 0.1 + 0.44 * H, step: H > 0.05 && H < 0.9 ? now * 5 : null, h1: [lerp(13, 27, H), lerp(-44, -72, H)], h2: [lerp(8, 24, H), lerp(-44, -80, H)], breath: sob }); hug(); return; }
      const sit = 1 - ramp(p.stand, 0, 0.7); lord(jx, jy, { k: 1.07, face: -1, sit, seat: HALL.sitH, step: D > 0.04 && D < 0.96 ? now * 4.4 : null, nod: 0.06 + 0.16 * p.chest + (1 - p.stand) * 0.12, h1, h2: p.palm > 0.05 && p.chest < 0.05 ? [lerp(8, 27, p.palm), lerp(-44, -50, p.palm)] : p.stand < 0.5 || p.chest > 0.05 ? undefined : [9, -44], breath: Math.sin(now * (1.1 + p.chest)) * (0.5 + 0.5 * p.chest) });
    });
  };
  /** 一整条路：坑 → 骆驼队 → 牢房 → 粮仓。x 往右是往埃及 */
  const trail = ({ s, now, p, B }) => {
    const first = B.set === 'trail', bound = B.set === 'bound', inJail = B.set === 'jail', v = cam(first ? { ...p, cx: lerp(20, 440, ramp(s, 1.6, 7.4)) } : p, now);
    sky(first || bound ? 'dusk' : inJail ? 'night' : 'noon', v, now, { sun: first || bound ? [320, 112, 20] : inJail ? [120, 26, 13] : [90, 14, 17], hills: inJail ? ['#262c54', '#1c2144'] : first || bound ? ['#94697a', '#7a5568'] : null });
    if (first || bound) lens(v, 1, () => {
      flat(222, '#cb9560'); for (let n = 0; n < 24; n++) oval(-300 + n * 62, 240 + RN[n] * 80, 18, 2.6, '#b57f50'); poly([[60, 232], [1300, 226], [1300, 240], [120, 262]], '#dcb27c');
      // 地上的坑口
      oval(0, 238, 58, 14, '#a87a50'); oval(0, 239, 49, 10.5, '#5a3a44'); oval(0, 241, 44, 8, '#1d1220'); for (const [x, y, k] of [[-62, 240, 0.5], [-50, 249, 0.42], [54, 248, 0.46], [66, 239, 0.4], [-34, 228, 0.34], [38, 229, 0.36]]) rock(x, y, k, '#a88668', '#8a6a50');
      if (first) { g.save(); g.translate(112, 266); g.scale(1, 0.42); E.robe(0, 0, 0.9, { rot: -0.5, spread: 0.7 }); g.restore(); } // 摊在地上
      const go = s * 9; [[330, 1.45], [470, 1.5], [620, 1.45]].forEach(([x, k], i) => camel(x + go, 232, k, now + i, { load: 1, go: 1 })); person('man2', 552 + go, 236, { k: 1.05, step: now * 4, h1: [22, -52] }); limb([[575 + go, 180], [592 + go, 160]], '#5a3a30', 2);
      person('josephp', 268 + go, 238, { k: 0.94, step: now * 3.6, lean: 0.1, nod: 0.42, h1: [23, -48], h2: [21, -46] }); limb([[290 + go, 193], [320 + go, 176]], '#8a6238', 2.6); limb([[286 + go, 196], [293 + go, 190]], '#8a6238', 5);
    });
    else if (inJail) lens(v, 1, () => {
      put(640, 0, 1, () => { E.prison(now, { sun: 0, marks: 84 }); person('joejail', 196, 246, { sit: 1, seat: 12, h1: [26, -30], nod: lerp(0.5, -0.3, ramp(s, 1.6, 4)), breath: br(now, 0), rim: 0.3 }); });
    });
    else { E.skyline(v, now, 196); lens(v, 1, () => {
      flat(226, '#dcb983'); for (let n = 0; n < 7; n++) E.silo(1130 + n * 104, 230, 1.12, { open: n > 2 ? 0.9 : 0 }); for (let n = 0; n < 5; n++) E.sack(1500 + n * 34, 250, 0.9, { open: n % 2 }); person('egyptman', 1478, 246, { k: 1.02, h1: [24, -44], lean: 0.16 }); person('scribe', 1408, 242, { k: 1.02, h1: [20, -56] });
      ['woman', 'child', 'man2', 'woman2', 'elder', 'girl'].forEach((w, i) => person(w === 'girl' ? 'child' : w, 1690 + i * 40 - Math.min(14, s * 2.4), 250 + (i % 2) * 5, { k: w === 'child' || w === 'girl' ? 0.64 : 1.02, face: -1, step: s < 5.8 ? now * 2.6 + i : null, h1: [18, -48 + (i === 0 ? -6 : 0)] }));
    }); }
  };
  const waiting = ({ now, p }) => {
    const v = cam(p, now), C = p.come, U = p.up; sky('dusk', v, now, { sun: [300, 116, 21], hills: ['#a87a80', '#8a6272'] });
    lens(v, 1, () => {
      flat(222, '#bf9464'); for (let n = 0; n < 16; n++) bush(-420 + n * 92 + RN[n] * 40, 226 + (n % 3) * 3, 0.55, '#8a8552'); { const P = [], Q = []; for (let n = 0; n <= 24; n++) { const u = n / 24, x = lerp(130, 1000, u); const w = Math.min(1, u * 5); P.push([x, lerp(252, lerp(238, 226, u), w)]); Q.unshift([x, lerp(253, lerp(268, 232, u), w)]); } poly([...P, ...Q], '#dcb482'); }
      tent(20, 230, 2.3, 0.5); sheep(-150, 236, 1.4, now, '#f2ead9', 1, 1); sheep(-200, 240, 1.4, now, '#8a6a52', -1, 0.4);
      const cx0 = lerp(760, 400, p.car), ck = lerp(0.55, 1.08, p.car), a = p.come > 0.5 ? 1 : 0; for (let n = 0; n < 10; n++) { const u = mod(now * 0.3 + n / 10, 1); oval(lerp(540, 250, C) + n * 22, 226 - u * 30, 14 + u * 26, 8 + u * 14, `rgba(240,214,176,${0.4 * (1 - u) * (1 - C * 0.75)})`); }
      if (a || p.car > 0.01) [[250, 0.9], [0, 1]].forEach(([d, q], i) => { const x = cx0 + 90 + d, k = ck * q, go = p.car < 0.97; put(x, 232 + (i ? 4 : 0), 1, () => { ox(146 * k, 0, k, now, go ? 1 : 0); wagon(0, 0, k, now * (go ? 1.6 : 0) + 0.3, null); }, 0, -1); });
      const who = ['judah', 'reuben', 'simeon', 'benjamin', 'levi', 'dan', 'naph', 'asher', 'issa', 'zeb', 'gad'];
      who.forEach((w, i) => { const fx = 560 + i * 17, tx = i < 6 ? 178 + i * 27 : 190 + (i - 6) * 27, x = lerp(fx, tx, C), k = lerp(0.34, 1.02, ramp(C, 0, 0.95)), go = C > 0.02 && C < 0.98, y = lerp(226, i < 6 ? 242 : 233, C); if (p.car > 0.3 && i > 8) return; const T = p.tell * (0.5 + 0.5 * Math.sin(now * 3 + i * 1.7)); person(w, x, y, { k, face: -1, step: go ? now * 8 + i : C < 0.02 ? now * 4 + i : null, lean: go ? 0.16 : 0.05, nod: 0.08, h1: i < 4 ? [lerp(12, 30, T), lerp(-48, -72, T)] : [12, -48], breath: br(now, i) }); });
      const st = ramp(U, 0.1, 0.8), jx = lerp(112, 126, st); if (st < 0.98) rock(108, 238, 0.95, '#a08468', '#846a50');
      const lift = p.car; person('jacobold', jx, 238, { k: 1.06, sit: 1 - st, seat: 20, nod: 0.12 + 0.3 * p.numb * (1 - lift) - 0.1 * lift, lean: 0.05 + 0.08 * p.numb * (1 - lift), h1: p.chest > 0.05 ? [lerp(20, 11, p.chest), lerp(-28, -46, p.chest)] : [lerp(19, 24, st), lerp(-30, -54, st)], breath: Math.sin(now * (1 + p.chest * 2)) * (0.3 + 0.9 * p.chest) * (1 - 0.8 * p.numb * (1 - lift)) });
      if (p.chest > 0.05) glow(jx + 4, 190, 60, 0.5 * p.chest, '255,206,140'); if (st > 0.3) staff(jx + 25.4, 239, 90); else limb([[84, 242], [94, 160]], '#8a5a34', 3.4);
    });
    if (p.numb > 0.01) { g.fillStyle = `rgba(58,58,84,${0.42 * p.numb})`; g.fillRect(-1600, -900, 3800, 2400); }
  };

  return {
    hall: room, room, close: room, trail, jail: trail, store: trail, bound: trail, wait: waiting, wait2: waiting,
    /** 门外：关着的门，听着的人；哭声传到院子那头法老家里 */
    court({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [250, 10, 16], hills: null }); E.skyline(v, now, 196);
      lens(v, 1, () => {
        flat(226, '#dfc08c'); for (let n = -10; n < 20; n++) limb([[n * 70, 228], [n * 90 - 60, 340]], '#c9a872', 2);
        box(-420, 26, 560, 202, '#e3c592'); box(-420, 26, 560, 10, '#c9a066'); E.frieze(-420, 140, 44, 0.9); box(8, 92, 92, 136, '#caa270'); box(16, 100, 76, 128, '#7a4e33'); limb([[54, 100], [54, 228]], '#4a2f22', 3); for (const y of [118, 160, 206]) limb([[18, y], [90, y]], '#f0b451', 4); oval(47, 166, 3.4, 3.4, '#f0b451'); oval(61, 166, 3.4, 3.4, '#f0b451'); E.column(-20, 230, 170, 24); E.column(128, 230, 170, 24);
        // 哭声：一串小小的尘光从门缝飘过院子
        for (let n = 0; n < 26; n++) { const u = mod(now * 0.16 + n / 26, 1); oval(lerp(60, 560, u), 156 - Math.sin(u * Math.PI) * 60 + Math.sin(u * 14 + n) * 7, 2.2, 2.2, `rgba(255,250,228,${0.85 * Math.sin(Math.PI * u)})`); }
        person('interp', 126, 240, { k: 1.03, face: -1, lean: 0.12, h1: [12, -86] }); person('steward', 158, 246, { k: 1.03, face: -1, nod: 0.2, h1: [13, -60] }); person('guard', 6, 240, { k: 1.03, face: 1, nod: 0.1, h1: [16, -56] }); limb([[23, 240], [23, 118]], '#8a5a34', 3); person('scribe', 196, 240, { k: 1.03, face: -1, h1: [14, -50] });
        // 法老家
        box(440, -20, 420, 248, '#ecd3a2'); box(440, -20, 420, 11, '#d0a86c'); E.frieze(440, 860, 0, 1); for (const x of [474, 566, 658]) E.column(x, 230, 190, 28, '#e4bd86', '#c4975f'); box(494, 92, 52, 60, '#3a3f66'); box(488, 148, 64, 8, '#d0a86c'); const t = ramp(s, 2.6, 4.4); g.save(); g.beginPath(); g.rect(494, 60, 52, 88); g.clip(); person('pharaoh', lerp(566, 522, t), 196, { k: 0.86, face: -1, step: t > 0.02 && t < 0.98 ? now * 4 : null, h1: [15, -76] }); g.restore(); person('egyptwoman', 612, 238, { k: 1, face: -1, h1: [13, -60] }); person('egyptman', 636, 242, { k: 1, face: -1 });
      });
    },
    /** 迦南：老父亲一个人坐着 */
    home({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 126, 20], hills: ['#a87a80', '#8a6272'] }); lens(v, 1, () => { flat(222, '#bf9464'); tent(20, 230, 2.3, 0.5); rock(108, 238, 0.95, '#a08468', '#846a50'); person('jacobold', 112, 238, { k: 1.06, sit: 1, seat: 20, nod: 0.38, lean: 0.12, h1: [20, -30], breath: Math.sin(now * 0.9) * 0.5 }); limb([[136, 240], [131, 166]], '#8a5a34', 3.4); for (let n = 0; n < 5; n++) bush(230 + n * 70, 228, 0.6, '#8a8552'); });
    },
    /** 约瑟想好的地方：歌珊，父亲、孙子、羊群都在 */
    dream({ now, p }) {
      const v = cam(p, now); goshen(v, now); lens(v, 1, () => { flat(224, '#86b562'); grass(-500, 900, 232, 11, now); tent(40, 230, 2, 0, '#6a5048', '#4d3934'); tent(-190, 226, 1.7, 0, '#5a4650', '#413240'); rock(172, 238, 0.9, '#a89a80', '#8c7e66'); person('jacobold', 176, 238, { k: 1.05, sit: 1, seat: 20, h1: [26, -36], breath: br(now, 0) }); const hop = Math.abs(Math.sin(now * 3)) * 5; person('child', 222, 242 - hop, { k: 0.62, face: -1, h1: [22, -70] }); person('woman', 262, 238, { k: 1, face: -1, h1: [18, -42] }); person('zeb', 372, 236, { k: 1.03, face: -1, h1: [22, -52] }); staff(349, 236, 88, 1); for (let n = 0; n < 8; n++) sheep(300 + n * 34, 250 + (n % 3) * 9, 1.4, now, n % 4 === 3 ? '#8a6a52' : '#f2ead9', n % 2 ? 1 : -1, 0.5 + 0.5 * Math.sin(now * 0.4 + n)); });
    },
    /** 一个一个地亲：约瑟从右走到左 */
    kiss({ s, now, p }) {
      const LINE = [['reuben', 236], ['simeon', 158], ['judah', 80], ['levi', 2]], T = [0, 2.5, 5, 7.5], q = s < 9.99 ? T.reduce((m, t, i) => (s >= t ? i : m), 0) : 3, u = ramp(s - T[q], 0, 0.9), tx = LINE[q][1] + 27, fx = q ? LINE[q - 1][1] + 27 : 330, jx = lerp(fx, tx, u), hold = ramp(s - T[q], 0.6, 1.1) * (q === 3 ? 1 : 1 - ramp(s - T[q], 2.1, 2.5)), sob = Math.sin(now * 5.4);
      const v = { ...cam(p, now), cx: jx - 26 }; E.hall(v, now); lens(v, 1, () => { hush(1, jx - 10);
        [['issa', 198], ['dan', 120], ['naph', 42], ['asher', -38], ['zeb', -66], ['gad', -96]].forEach(([w, x], i) => person(w, x, 232, { k: 1.02, nod: 0.3, h1: [12, -50], breath: br(now, i) })); person('benjamin', 300, 236, { k: 1.03, face: -1, nod: 0.3, h1: [14, -78], breath: sob * 0.4 });
        LINE.forEach(([w, x], i) => { const h = i === q ? hold : 0, done = i < q; person(w, x, 242, { k: 1.04, lean: 0.16 * h, nod: done ? 0.42 : 0.2 + 0.28 * h, h1: h > 0.1 ? [lerp(12, 27, h), lerp(-48, -60, h)] : done ? [13, -78] : [12, -48], h2: h > 0.1 ? [lerp(9, 25, h), lerp(-46, -72, h)] : undefined, breath: br(now, i, done ? 5 : 1.2) }); });
        lord(jx, 244, { k: 1.07, face: -1, step: u > 0.03 && u < 0.95 ? now * 6 : null, lean: 0.06 + 0.15 * hold, nod: 0.1 + 0.4 * hold, h1: [lerp(16, 27, hold), lerp(-50, -72, hold)], h2: [lerp(12, 24, hold), lerp(-50, -80, hold)], breath: sob * hold });
      });
    },
    /** 从前：父亲给约瑟一件长袍；哥哥们背过身去 */
    coat({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 60, 18], hills: ['#a8879a', '#8fa07a'] }); lens(v, 1, () => { flat(222, '#a5a870'); tent(10, 228, 2.2, 0.4); const G = p.turn, u = ramp(s, 0.5, 2.6); person('jacobold', 122, 236, { k: 1.05, nod: 0.12, h1: [28, lerp(-66, -60, u)], h2: [25, -58], breath: br(now, 0) });
        if (G > 0.5) { person('josephp', 176, 238, { k: 0.95, face: 1, h1: [27, -56 + Math.sin(now * 2) * 2], h2: [8, -42], breath: br(now, 1) }); } else { person('josephp', 188, 238, { k: 0.95, face: -1, h1: [24, -62], h2: [21, -58], breath: br(now, 1) }); robe(156, 172, 0.72, now); }
        [['reuben', 286], ['simeon', 316], ['judah', 344], ['dan', 376], ['levi', 404]].forEach(([w, x], i) => person(w, x, 236 + (i % 2) * 5, { k: 1.04, face: 1, nod: 0.24, h1: [12, -54], h2: [14, -52], breath: br(now, i) })); sheep(-120, 236, 1.35, now, '#f2ead9', 1, 1); });
    },
    /** 他们开口说话了：约瑟坐在台阶上，兄弟们围着 */
    talk({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { seat: true }); lens(v, 1, () => { hush(0.7, 230); const T = (i) => 0.5 + 0.5 * Math.sin(now * 1.7 + i * 2.1); [['levi', 96], ['zeb', 66], ['asher', 34], ['naph', 356], ['issa', 384], ['gad', 412]].forEach(([w, x], i) => person(w, x, i > 2 ? 226 : 236, { k: 1.02, face: x < 240 ? 1 : -1, nod: 0.24, h1: [lerp(12, 24, T(i) * (i % 2)), lerp(-48, -60, T(i) * (i % 2))], breath: br(now, i) }));
        lord(262, 244, { k: 1.06, face: -1, sit: 1, seat: 22, nod: 0.1, h1: [26, -44 - 6 * T(3)], breath: br(now, 0) }); person('benjamin', 300, 246, { k: 1.02, face: -1, sit: 1, seat: 20, nod: 0.12, h1: [28, -42], breath: br(now, 2) }); person('judah', 204, 250, { k: 1.03, sit: 1, seat: 9, legs: 'cross', nod: -0.02, h1: [lerp(18, 28, T(0)), lerp(-26, -42, T(0))], breath: br(now, 3) }); person('reuben', 162, 254, { k: 1.03, sit: 1, seat: 9, legs: 'cross', h1: [lerp(18, 28, T(1)), lerp(-26, -40, T(1))], breath: br(now, 4) }); person('simeon', 122, 250, { k: 1.03, sit: 1, seat: 9, legs: 'cross', nod: 0.1, breath: br(now, 5) }); person('dan', 336, 256, { k: 1.03, face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.02, breath: br(now, 6) }); });
    },
    /** 法老的大殿 */
    royal({ s, now, p }) {
      const v = cam(p, now), J = p.jo, joy = p.joy; E.hall(v, now, { royal: 1 }); lens(v, 1, () => { person('guard', 446, 236, { k: 1.04, face: -1, h1: [18, -56] }); limb([[427, 236], [427, 118]], '#8a5a34', 3); poly([[422, 120], [427, 102], [432, 120]], '#d8dfe4'); person('pharaoh', HALL.seat, HALL.dais, { k: 1.06, face: -1, sit: 1, seat: HALL.sitH, nod: -0.04 * joy + 0.06, h1: [lerp(20, 31, Math.max(joy, J)), lerp(-38, -66 + Math.sin(now * 2.4) * 3, Math.max(joy * (1 - J), 0.6 * J))], breath: br(now, 0) });
        [['scribe', 30], ['egyptwoman', -4], ['egyptman', 62]].forEach(([w, x], i) => person(w, x, 236 + (i % 2) * 5, { k: 1.02, h1: joy > 0.3 && J < 0.5 ? [18, -66 + Math.sin(now * 5 + i) * 3] : [13, -50], nod: 0.08, breath: br(now, i) })); const u = ramp(s, 0, 1.6); if (J < 0.98) { E.bowing('steward', lerp(130, 60, J), 242, (1 - J) * (joy > 0.5 ? 0 : u * 0.9), { k: 1.03, h1: [14, -52] }); } if (J > 0.02) lord(lerp(20, 206, J), 240, { k: 1.06, step: J < 0.96 ? now * 5 : null, nod: 0.14, h1: [12, -58], breath: br(now, 2) }); });
    },
    /** 院子：车、衣服、驴 */
    yard({ now, p }) {
      const v = cam(p, now), go = p.go, off = go * 90; sky('day', v, now, { sun: [130, 6, 16], hills: null }); E.skyline(v, now, 196); lens(v, 0.8, () => { box(620, 110, 1200, 120, '#e3c592'); box(620, 110, 1200, 8, '#c9a066'); for (let n = 0; n < 6; n++) palm(690 + n * 130, 226, 1.05, now); });
      lens(v, 1, () => {
        flat(226, '#dfc08c'); for (let n = 0; n < 26; n++) oval(-420 + n * 66, 242 + RN[n] * 70, 16, 2.2, '#c9a872');
        [[380, 236, 1], [640, 232, 0.94], [-60, 232, 0.94]].forEach(([x, y, k], i) => { if (i === 2 && go < 0.02) return; const X = x - off; put(X - 152 * k, y, 1, () => ox(0, 0, 1.08 * k, now, go > 0.02 && go < 0.98 ? 1 : 0), 0, -1); put(X, y, 1.08 * k, () => wagon(0, 0, 1, now * 1.6 * (go > 0.02 ? 1 : 0) + 0.3, () => { for (let n = 0; n < 4; n++) E.sack(-38 + n * 25, 2, 0.8, { c: n % 2 ? '#b8925e' : '#c9a56e' }); }), 0, -1); });
        // 十头公驴、十头母驴：排成两排
        for (let n = 0; n < 10; n++) { donkey(800 + n * 88 - off, 224, 1.15, now + n, { load: 1, face: -1, go: go > 0.02 && go < 0.98 ? 1 : 0, c: '#8f8480' }); } for (let n = 0; n < 10; n++) donkey(760 + n * 88 - off, 258, 1.32, now + n * 1.7, { load: 1, face: -1, go: go > 0.02 && go < 0.98 ? 1 : 0, c: '#b0a29a' });
        const CL = [['#7a4a6a', '#e0b060'], ['#6f7f3f', '#e6d8ba'], ['#8f3f3a', '#f0d9a0'], ['#4f7f6a', '#e0c07a']], Gv = p.give, gone = go * 150, st = go > 0.02 && go < 0.98; [['reuben', 24], ['simeon', -8], ['dan', -42], ['levi', -76], ['zeb', -108]].forEach(([w, x], i) => { person(w, x - gone, 240 + (i % 2) * 5, { k: 1.03, face: go > 0.02 ? -1 : 1, step: st ? now * 5 + i : null, nod: 0.12, h1: [21, -52], h2: [19, -50], breath: br(now, i) }); const f = go > 0.02 ? -1 : 1; if (Gv > 0.4 || p.ben > 0.4) folded(x - gone + 24 * f, 188 + (i % 2) * 5, ...CL[i % 4]); });
        const B = p.ben; person('judah', 58 - gone, 246, { k: 1.04, face: go > 0.02 ? -1 : 1, step: st ? now * 5 : null, nod: 0.12, h1: [23, -54], h2: [20, -51], breath: br(now, 7) }); if (Gv > 0.4 || B > 0.4) folded(58 - gone + (go > 0.02 ? -25 : 25), 189, ...CL[0]);
        const bx = 104 - gone * 0.9; person('benjamin', bx, 244, { k: 1.03, face: go > 0.02 ? -1 : 1, step: st ? now * 5 + 2 : null, nod: 0.14, h1: [24, -46], h2: [22, -43], breath: br(now, 8) }); if (B > 0.05) { const f = go > 0.02 ? -1 : 1; for (let n = 0; n < 5; n++) if (B * 5 > n) folded(bx + 26 * f, 196 - n * 8, ['#c9566a', '#5f8fae', '#e6bd58', '#4f8a78', '#f0e6d0'][n], '#fff1c4'); if (B > 0.9 && go < 0.5) E.silver(bx + 26 * f, 158, 0.9); }
        const sy = p.say; lord(lerp(150, 178, Math.max(sy, go)), 242, { k: 1.06, face: -1, nod: 0.08, h1: sy > 0.05 ? [lerp(24, 27, sy), lerp(-48, -72 + Math.sin(now * 1.8) * 2, sy)] : go > 0.3 ? [24, -84 + Math.sin(now * 2.4) * 3] : [lerp(12, 24, Math.max(Gv, B)), -50], breath: br(now, 9) });
      });
    },
    /** 二十多年前：送信的人打开布包，里面是沾了血的袍子；几个儿子远远站着 */
    robe({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#241f38', '#1c182e'] }); lens(v, 1, () => { flat(222, '#3a3048'); tent(10, 230, 2.2, 0.6); const u = ramp(s, 2.4, 4.6); person('jacobold', lerp(112, 122, u), 238, { k: 1.05, nod: 0.12 + 0.42 * u, lean: 0.06 + 0.2 * u, h1: [lerp(16, 30, u), lerp(-50, -52, u)], h2: [lerp(10, 26, u), lerp(-48, -46, u)], breath: Math.sin(now * (1 + 3 * u)) * 0.7 }); poly([[146, 246], [168, 236], [200, 238], [212, 247], [184, 256], [156, 254]], '#c9b995'); robe(174, 166, 0.86, now); E.stain(174, 196, 0.8); person('man2', 216, 244, { k: 1.02, face: -1, nod: 0.24, h1: [26, -68], h2: [22, -64] }); person('judah', 280, 236, { k: 1.04, face: -1, nod: 0.46, h1: [12, -50] }); person('dan', 312, 242, { k: 1.04, face: -1, nod: 0.46, h1: [12, -50] }); person('levi', 340, 236, { k: 1.04, face: -1, nod: 0.4 }); });
      g.fillStyle = 'rgba(12,8,28,.18)'; g.fillRect(-1600, -900, 3800, 2400);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
