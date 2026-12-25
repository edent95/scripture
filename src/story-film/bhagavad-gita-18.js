// 《薄伽梵歌》第 18 章，「讲成故事」：弓在车板上躺了一个早晨。阿周那问：放下弓，算不算放下。黑天讲到最后说「照你愿意的去做」；他回到水边那只空碗，放进今天的一把米；痛还在，他自己把弓拿起来，站住了。
// 人是平涂的（people.js），战车与宫殿在 gita-stage.js；这一章自己的布景在下面，每个布景前一行说它演什么。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { COURT, FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD, court: COURT,
  across: { cx: 200, cy: 150, z: 1.2 },
  carry: { cx: 165, cy: 170, z: 1.15 },
  shot: { cx: 150, cy: 160, z: 1.2 },
  moons: { cx: 200, cy: 170, z: 0.95 },
  joy: { cx: 110, cy: 165, z: 1.4 },
  hand: { cx: 200, cy: 156, z: 1.5 },
  lines: { cx: 200, cy: 140, z: 1.2, pull: 1, drop: 0 },
  // me 阿周那蹲在水边；rice 碗里的米；off 他站起身，碗留在石头上
  shore: { cx: 200, cy: 160, z: 1, me: 0, rice: 0, off: 0 }, fill: { cx: 238, cy: 206, z: 2.6, me: 0, rice: 0, off: 0 },
  work: { cx: 330, cy: 130, z: 0.6 },
  camp: { cx: 200, cy: 170, z: 1.7 },
  forest: { cx: 170, cy: 165, z: 1.2, gone: 0 }, busy: { cx: 700, cy: 156, z: 0.95, gone: 0 },
  wheel: { cx: 200, cy: 160, z: 0.85, mine: 0, calm: 0 },
  tell: { cx: -250, cy: 170, z: 1.4 },
};
const STAND = { sit: 0, hold: 1, lean: 0.02, nod: 0, palm: 0, chest: 0, touch: 0, spark: 0, tell: 0 };
export const BEATS = chain(START, [
  ['弓在车板上躺了一个早晨', 'field', 6, { cx: 217, cy: 196, z: 2.9, lean: 0.24, nod: 0.45 }],
  ['弓是因为怕才离手的', 'field', 5, { cx: 172, cy: 156, z: 2.1, lean: 0.08, nod: -0.05 }],
  ['我想分别了解出离和舍弃的真义', 'field', 6, { cx: 212, cy: 154, z: 1.55, nod: -0.05, lean: 0.12 }],
  ['阿周那等着，看他站哪一边', 'field', 6, { cx: 228, cy: 156, z: 1.65, tell: 0.6, nod: 0 }],
  ['天刚亮，坡上的村子', 'carry', 8, { cx: 180, cy: 165, z: 1.05 }],
  ['第一个走到一半', 'carry', 6, { cx: 122, cy: 182, z: 1.7 }],
  ['第二个记得', 'carry', 6, { cx: 345, cy: 150, z: 1.6 }],
  ['第二个人蹲在路边揉肩膀', 'carry', 7, { cx: 338, cy: 172, z: 2.4 }],
  ['第三个肩膀也疼', 'carry', 9, { cx: 618, cy: 112, z: 1.35 }],
  ['第三个人放下的不是水', 'carry', 7, { cx: 640, cy: 118, z: 1.2 }],
  ['有身体的人不可能完全放下', 'field', 6, { cx: 230, cy: 154, z: 1.7, tell: 1, nod: 0.1 }],
  ['黑天数给他听', 'shot', 6, { cx: 150, cy: 160, z: 1.25 }],
  ['一个站得住的身体', 'shot', 9, { cx: 142, cy: 150, z: 1.95 }],
  ['箭离了手，还有风', 'shot', 7, { cx: 432, cy: 158, z: 1.4 }],
  ['从前每次射中', 'shot', 6, { cx: 172, cy: 158, z: 1.15 }],
  ['这个愚钝的人就是没有看清', 'field', 6, { cx: 214, cy: 158, z: 1.6, tell: 1, nod: 0.3, lean: 0.14 }],
  ['即使他杀了这些人', 'field', 7, { cx: 262, cy: 146, z: 2.2, tell: 0.4 }],
  ['这些人。阿周那的心', 'across', 6, { cx: 150, cy: 156, z: 1.5 }],
  ['他差一点叫黑天不要再说了', 'field', 6, { cx: 170, cy: 152, z: 2.7, nod: 0.3, lean: 0.24, dusk: 0.6, tangle: 0.8, tell: 0 }],
  ['照字面，它就是这样说的', 'across', 9, { cx: 230, cy: 140, z: 0.85 }],
  ['阿周那不敢说自己是那样的人', 'field', 7, { cx: 196, cy: 158, z: 1.7, nod: 0.36, lean: 0.2, tangle: 0.3, dusk: 0.3 }],
  ['那只手，他还是舍不得', 'hand', 8, { cx: 186, cy: 162, z: 2.1 }],
  ['黑天一样一样讲下去', 'field', 6, { cx: 224, cy: 152, z: 1.5, tell: 1, nod: 0.05 }],
  ['又是那个月亮', 'moons', 7, { cx: 232, cy: 84, z: 1.25 }],
  ['那个嘴唇裂了的小兵', 'across', 8, { cx: 158, cy: 160, z: 1.7 }],
  ['死死抓着不放的人', 'field', 6, { cx: 170, cy: 166, z: 2.6, chest: 1, tangle: 1, dusk: 0.8, nod: 0.5, lean: 0.3 }],
  ['阿周那想起小时候学射箭', 'joy', 7, { cx: 126, cy: 186, z: 1.75 }],
  ['快到中午了', 'work', 10, { cx: 560, cy: 165, z: 1.4 }],
  ['讲到武士', 'work', 6, { cx: 800, cy: 158, z: 1.45 }],
  ['不逃跑。阿周那的背直了一下', 'across', 6, { cx: 118, cy: 142, z: 2.1 }],
  ['天生的职责即使有缺陷', 'camp', 7, { cx: 200, cy: 178, z: 1.75 }],
  ['营地那边还在烧火做饭', 'camp', 7, { cx: 230, cy: 118, z: 0.68 }],
  ['要找一条手上什么也不沾的路', 'field', 9, { cx: 186, cy: 168, z: 2, nod: 0.3, lean: 0.16 }],
  ['那么，真的都放下了的人', 'forest', 6, { cx: 180, cy: 160, z: 0.95 }],
  ['一样一样都放下了', 'forest', 9, { cx: 235, cy: 192, z: 1.4 }],
  ['平等对待一切众生', 'forest', 7, { cx: 185, cy: 176, z: 1.6 }],
  ['他爱黑天，也真的认得', 'forest', 8, { cx: 170, cy: 118, z: 1.1, gone: 1 }],
  ['一直在忙的人也一样能到', 'busy', 7, { cx: 660, cy: 160, z: 1.3 }],
  ['黑天往前坐了坐', 'field', 6, { cx: 224, cy: 158, z: 1.9, tell: 0.7, dusk: 0.5, nod: 0.25 }],
  ['扔下弓以后，他说的就是这一句', 'field', 6, { cx: 168, cy: 148, z: 2.6, nod: -0.12, lean: 0, tell: 0, dusk: 0.6 }],
  ['弓可以扔掉', 'field', 6, { cx: 196, cy: 188, z: 3, palm: 1, nod: 0.5, lean: 0.2, dusk: 0.4 }],
  ['主宰住在一切众生的心中', 'wheel', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['一个大木轮，上面坐满了人', 'wheel', 8, { mine: 1, z: 2.1 }],
  ['全心全意去皈依他吧', 'wheel', 7, { mine: 0.35, cx: 200, cy: 146, z: 1.3, calm: 1 }],
  ['好好想透这一切', 'field', 6, { cx: 214, cy: 158, z: 1.6, tell: 1, nod: 0 }],
  ['照你愿意的。', 'field', 5, { cx: 168, cy: 146, z: 2.8, tell: 0, nod: 0.05, lean: 0.04 }],
  ['黑天转过身去', 'field', 6, { cx: 262, cy: 156, z: 1.8, turn: 0 }],
  ['风从两支军队中间吹过去', 'field', 8, { cx: 200, cy: 132, z: 0.58 }],
  ['黑天又转回来', 'field', 5, { cx: 238, cy: 154, z: 1.9, turn: 1, nod: 0, lean: 0.1, wind: 0.6 }],
  ['你是我深爱的人', 'field', 7, { cx: 214, cy: 152, z: 2.15, tell: 0.8, aura: 0.6, dusk: 0.6 }],
  ['放下一切法', 'field', 9, { cx: 256, cy: 146, z: 2.5, tell: 1, aura: 1, dusk: 0.9 }],
  ['阿周那听糊涂了', 'field', 7, { cx: 170, cy: 148, z: 2.5, dusk: 0.4, aura: 0.2, tell: 0, nod: -0.1, lean: 0 }],
  ['想起自己那两根线', 'lines', 9, { cx: 200, cy: 144, z: 1.05, pull: 1, drop: 1 }],
  ['头一句讲的就是忧伤', 'field', 6, { cx: 206, cy: 150, z: 1.35, aura: 0.3, dusk: 0.2, tell: 0 }],
  ['阿周那的眼睛热了', 'field', 5, { cx: 166, cy: 146, z: 3, aura: 0, nod: 0.4, lean: 0.16, chest: 0.8 }],
  ['这些话不能见人就讲', 'tell', 7, { cx: -262, cy: 172, z: 1.5 }],
  ['有人什么也不会念', 'tell', 10, { cx: 420, cy: 170, z: 1.15 }],
  ['然后他看着阿周那', 'field', 6, { cx: 236, cy: 152, z: 2, tell: 0.5 }],
  ['问完，他就等着', 'field', 6, { cx: 206, cy: 150, z: 1.15, tell: 0, wind: 0.1, nod: 0.3 }],
  ['又回到早上想到的那片水边', 'shore', 8, { cx: 214, cy: 176, z: 1.25 }],
  ['他头一回看见这只空碗', 'shore', 7, { cx: 238, cy: 212, z: 3 }],
  ['打，这只碗也许就空了', 'field', 8, { cx: 200, cy: 142, z: 0.62, nod: 0.1, lean: 0.1, dusk: 0.3 }],
  ['在碗里放了一把米', 'fill', 9, { cx: 218, cy: 200, z: 2.3, me: 1, rice: 1 }],
  ['他要放下的，大概就是这一样', 'fill', 9, { me: 1, rice: 1, off: 1, cx: 214, cy: 152, z: 0.95 }],
  ['他也许要拿箭对着教他射箭的那个人', 'across', 8, { cx: 110, cy: 150, z: 2.1 }],
  ['还是痛，一点也没有少', 'field', 7, { cx: 170, cy: 156, z: 2.6, nod: 0.3, lean: 0.2, chest: 1 }],
  ['去看蓝旗底下', 'field', 8, { cx: 60, cy: 150, z: 1.05, nod: -0.05, lean: 0.02, touch: 0 }],
  ['我想起来了', 'field', 6, { cx: 180, cy: 152, z: 2.1, palm: 0, nod: -0.04, lean: 0.04, spark: 1, chest: 0 }],
  ['这一次，他的手合上了', 'field', 7, { cx: 212, cy: 196, z: 3.5, touch: 1.3, lean: 0.8, nod: -0.05, spark: 0 }],
  ['他站起来。', 'field', 7, { ...STAND, cx: 196, cy: 142, z: 1.5, wind: 0.6 }],
  ['早上他说过，他站都站不稳', 'field', 7, { cx: 186, cy: 134, z: 2.2, wind: 1 }],
  ['四匹白马踏了踏蹄子', 'field', 6, { cx: 296, cy: 168, z: 1.45, turn: 0 }],
  ['第二排里，有一个喝过他一碗水的孩子', 'across', 10, { cx: 190, cy: 154, z: 1.35 }],
  ['很远的宫殿里，灯还亮着', 'court', 7, { cx: 200, cy: 150, z: 0.86, bend: 0.2 }],
  ['令人汗毛直竖的对话', 'court', 6, { cx: 272, cy: 158, z: 1.9, see: 0.4, bend: 0.4 }],
  ['他又看见了那个样子', 'court', 8, { cx: 276, cy: 142, z: 1.35, see: 1 }],
  ['他的手放在手杖上', 'court', 6, { cx: 112, cy: 170, z: 2.8, see: 0.4, bend: 0.5 }],
  ['是老国王先问的', 'court', 6, { cx: 110, cy: 140, z: 1.9, bend: 1, see: 0 }],
  ['哪里有持弓的阿周那', 'court', 7, { cx: 200, cy: 152, z: 1.2, bend: 0.7, see: 1 }],
  ['老国王的儿子们，在另一边', 'court', 6, { cx: 96, cy: 128, z: 2.7, bend: 0, see: 0.3 }],
  ['灯芯轻轻响了一声', 'court', 5, { cx: 196, cy: 172, z: 3, see: 0 }],
  ['老国王没有说话。', 'court', 8, { cx: 190, cy: 140, z: 0.78, lamps: 0.45 }],
  ['很远的地方，风还吹着那面旗', 'field', 12, { ...STAND, cx: 212, cy: 136, z: 0.88, turn: 0 }],
]);

const mix = (a, b, k) => { const h = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(k)))).join(',')})`; };

/** 自己走的镜头 q 接在上一刻的镜头 p 后面，头一秒多里过渡过去 */
const glide = (p, q, s) => { const k = ramp(s, 0, 1.4); return { cx: lerp(p.cx, q.cx, k), cy: lerp(p.cy, q.cy, k), z: lerp(p.z, q.z, k) }; };

const sets = (K) => {
  const { g } = K, S = gitaStage(K, { lad: { skin: '#a87048', hair: '#241b20', top: '#7d3340', edge: '#e8d3a0', cloth: '#d9c6a2', shade: '#b8a47e', sash: '#4a2a34' }, boy: { skin: '#b67a50', hair: '#1d1722', top: null, edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a', bun: 1 }, server: { skin: '#94603d', hair: '#241b20', top: '#6b7f8f', edge: '#e8d3a0', cloth: '#d9cdb2', shade: '#b9ab8c', sash: '#8d5a34' } }, 1);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, bow, heldBow, blaze, oil, tree, hut, soldier, banner, tusker, cam, stars, ridge, flat } = S;
  /** 陶罐，底在 (x, y)；moon 1 罐口的水里有月亮 */
  const pot = (x, y, k, moon = 0, dx = 0) => put(x, y, k, () => {
    g.beginPath(); g.moveTo(-9, -30); g.bezierCurveTo(-24, -24, -22, -3, -9, 0); g.lineTo(9, 0); g.bezierCurveTo(22, -3, 24, -24, 9, -30); g.closePath(); g.fillStyle = moon ? '#7d4a42' : '#b56a42'; g.fill();
    limb([[-17, -16], [17, -16]], moon ? '#94594a' : '#d08a52', 2); oval(0, -31, moon ? 16 : 13, moon ? 7 : 5, moon ? '#a86a54' : '#d08a52'); oval(0, -31, moon ? 13.6 : 10.6, moon ? 5.4 : 3.6, moon ? '#3a55a0' : '#4f8fa8'); if (moon) { oval(-6 + dx, -32, 3.6, 2.4, '#fdf3c4'); limb([[-1 + dx, -29.4], [8, -29.4]], '#7f9ad8', 0.9); limb([[2, -32.4], [10, -32.4]], '#6a86c8', 0.8); }
  });
  /** 拉开的弓：握把在 (x, y)，弦拉到 px */
  const drawn = (x, y, h, px) => { const k = h / 100, b = cl((x - 9 * k - px) / 34); const tip = [x - (9 + 9 * b) * k, 48 * k]; g.beginPath(); g.moveTo(tip[0], y - tip[1]); g.bezierCurveTo(x + 6 * k, y - 42 * k, x + 9 * k, y - 18 * k, x, y); g.bezierCurveTo(x + 9 * k, y + 18 * k, x + 6 * k, y + 42 * k, tip[0], y + tip[1]); g.lineCap = 'round'; g.strokeStyle = '#4a2320'; g.lineWidth = 7 * k; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 3.8 * k; g.stroke(); limb([[tip[0], y - tip[1]], [Math.min(px, tip[0]), y], [tip[0], y + tip[1]]], '#fbf5e6', 1.1); box(x - 4 * k, y - 6 * k, 8 * k, 12 * k, '#b8433a', 2); };
  const arrow = (x, y, w, rot = 0) => put(x, y, 1, () => { limb([[-w, 0], [0, 0]], '#8a5a34', 2.2); poly([[8, 0], [-3, -4], [-3, 4]], '#e6edf6'); poly([[-w, 0], [-w - 8, -4.4], [-w + 6, 0], [-w - 8, 4.4]], '#d9583b'); }, rot);
  /** 一股烟，底在 (x, y)，升 h 高 */
  const smoke = (x, y, h, now, a = 0.3) => { const q = g.createLinearGradient(0, y, 0, y - h); q.addColorStop(0, `rgba(232,218,220,${a * 0.4})`); q.addColorStop(0.25, `rgba(232,218,220,${a})`); q.addColorStop(1, 'rgba(232,218,220,0)'); for (const [k, o] of [[1, 0], [0.5, 1.4]]) { const side = (d) => Array.from({ length: 15 }, (_, n) => { const u = n / 14; return [x + u * u * h * 0.2 + Math.sin(u * 7 - now * 0.9 + x + o) * u * h * 0.07 + d * k * (2 + u * h * 0.15 + Math.sin(u * 11 - now * 1.3 + d) * u * 4), y - u * h]; }); poly([...side(-1), ...side(1).reverse()], q); } };
  const leaf = (now, x0, w, y0, h, sp, c = '#d9b45a') => { for (let n = 0; n < 9; n++) { const u = (now * sp + RN[n]) % 1; put(x0 + u * w, y0 + RN[n + 8] * h + Math.sin(now * 2 + n) * 8, 1, () => oval(0, 0, 4.4, 2, c), now * 2 + n); } };
  const DAWN = ['#2c2350', '#6b3f73', '#d9785a', '#f7c27a'];

  /** 他站起来的那一刻：弓从车板上跟着手转起来。开头和「伸手碰弓」接上，结尾和 field 的 sit 0、hold 1 接上 */
  function rise({ s, now, p }) {
    const v = cam(p, now), u = ramp(s, 1, 3.6), w = p.wind;
    wash(DAWN); lens(v, 0.12, () => { glow(S.sun.x, S.sun.y, 190, 0.75, S.sun.light); oval(S.sun.x, S.sun.y, 25, 25, '#ffe9b4'); for (const [x, y, q] of [[60, 70, 60], [170, 96, 44], [430, 62, 70], [-60, 104, 50]]) { const d = Math.sin(now * 0.05 + x) * 12; oval(x + d, y, q, 5, 'rgba(255,190,150,.35)'); oval(x + 20 + d, y + 6, q * 0.6, 3.6, 'rgba(255,214,170,.35)'); } });
    lens(v, 0.3, () => { ridge(182, 26, '#8d4c68', 0.011, 1); ridge(188, 14, '#6d3b5c', 0.017, 4); });
    lens(v, 0.62, () => { flat(186, '#a8684f'); flat(200, '#935847'); S.armies(now, w, 0); });
    lens(v, 1, () => {
      flat(240, '#74433f'); for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, 247 + RN[n + 50] * 60], [-411 + RN[n] * 1240 + RN[n + 20] * 16, 247 + RN[n + 50] * 60]], S.tone(n % 2 ? '#875049' : '#643937'), 2); oval(210, 249, 150, 7, 'rgba(40,18,30,.4)');
      S.chariot(now, w, () => {
        box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2); limb([[258, 196], [306, 190], [368, 176 + Math.sin(now) * 1.4]], '#c2413c', 1.6);
        person('krishna', 264, 214, { k: 0.84, face: -1, sit: 1, seat: 21, lean: 0.06, nod: 0.06 - 0.16 * u, breath: Math.sin(now * 1.5) * 0.5, h1: [17, -33], h2: [14, -30] });
        const x = 166 + 8 * u, hand = [lerp(53.4, 31, u), lerp(-6.8, -62, u) - Math.sin(Math.PI * u) * 5], gx = x + hand[0] * 0.92 + 2, gy = 214 + hand[1] * 0.92, t = (u * Math.PI) / 2, w0 = lerp(76, 92, u), o = 0.07 * w0;
        const it = () => (u > 0.995 ? heldBow(gx, gy, 92) : bow(gx - Math.sin(t) * o, gy + Math.cos(t) * o - 3 * (1 - u), w0, t));
        if (u < 0.05) it();
        person('arjuna', x, 214, { k: 0.92, sit: 1 - u, seat: 13, lean: lerp(0.8, 0.02, u), nod: lerp(-0.05, 0, u), h1: hand, h2: [lerp(16, -5, u), lerp(-21, -40, u)] }); if (u >= 0.05) it();
      });
    });
  }

  /** 早上想到的那片水边：石头上一只碗。他蹲下来放进一把米，再站起身 */
  function shore({ s, now, p, B }) {
    const v = cam(p, now), on = B.p.off ? 1 : ramp(s, 2.6, 4.4) * p.rice, up = B.p.off ? ramp(s, 1.2, 3.6) : 0;
    wash(['#2c2f64', '#8a6488', '#f2b48e']); lens(v, 0.2, () => stars(0.3, now)); lens(v, 0.4, () => ridge(196, 24, '#6a4e7c', 0.012, 2));
    lens(v, 1, () => {
      flat(228, '#5a4450'); hut(40, 230, 1.75, 0); tree(-70, 232, 1.5, '#4a6a5c', '#3c584e');
      poly([[214, 236], [1500, 230], [1500, 900], [120, 900]], '#3c5a86'); for (let n = 0; n < 16; n++) { const x = 262 + RN[n] * 420 + Math.sin(now * 0.7 + n) * 5, y = 246 + RN[n + 20] * 60; limb([[x, y], [x + 22, y]], '#7fa0c6', 1.8); }
      box(222, 226, 34, 8, '#8a6a5a', 2); limb([[222, 226], [256, 226]], '#b8947c', 2);
      const by = 226; oval(238, by - 9, 11, 3, '#5a2f22'); if (on > 0.02) fade(on, () => { for (const [a, b] of [[-5, 0], [5, 0], [0, -3.4]]) oval(238 + a, by - 11 + b, 4.6, 3.8, '#fbf5ea'); });
      g.beginPath(); g.moveTo(227, by - 9); g.quadraticCurveTo(229, by, 234, by); g.lineTo(242, by); g.quadraticCurveTo(247, by, 249, by - 9); g.quadraticCurveTo(238, by - 4.4, 227, by - 9); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); limb([[227.4, by - 8.6], [238, by - 5.6], [248.6, by - 8.6]], '#f0b451', 1.2);
      if (p.me > 0.02) { const r = B.p.off ? 1 : ramp(s, 1.2, 2.6), hy = lerp(-52, -36, r); fade(p.me, () => person('arjuna', 196, 232, { sit: 1 - up, seat: 14, lean: lerp(0.34, 0.04, up), nod: lerp(0.3, 0.22, up), h1: up > 0.1 ? [lerp(36, 6, up), lerp(-34, -41, up)] : [37, hy], h2: up > 0.1 ? [lerp(20, -5, up), lerp(-26, -40, up)] : [20, -26] })); if (!B.p.off && s > 2.4 && s < 4.4) for (let n = 0; n < 9; n++) { const u = (now * 1.8 + n / 9) % 1; oval(234 + RN[n] * 6, 200 + u * 16, 1.5, 1.1, '#fffaf0'); } }
    });
  }

  const all = {
    field(o) {
      if (o.B.at === '他站起来。') return rise(o);
      if (o.B.at.startsWith('很远的地方')) { const k = ramp(o.s, 0.5, 10.5); return S.field({ ...o, p: { ...o.B.p, cx: lerp(218, 212, k), cy: lerp(150, 136, k), z: lerp(1.75, 0.88, k) } }); }
      return S.field(o);
    },
    court(o) {
      S.court(o); const { now, p, B, s } = o, v = cam(p, now);
      if (B.at.startsWith('他又看见')) lens(v, 1, () => { const a = ramp(s, 0.8, 4); for (let n = 0; n < 22; n++) { const t = n * 2.4, r = 16 + Math.sqrt(n) * 34, x = 300 + Math.cos(t + now * 0.04) * r * 1.25, y = 78 + Math.sin(t + now * 0.04) * r * 0.6, k = a * cl(a * 3 - n * 0.09) * (0.75 + 0.25 * Math.sin(now * 1.6 + n)), q = 2.6 + RN[n] * 3.2; if (Math.abs(x - 282) < 38 && y > 92) continue; glow(x, y, q * 7, k, '255,214,140'); oval(x, y, q * k, q * k, '#fff3c8'); } });
      if (B.at.startsWith('灯芯')) lens(v, 1, () => { for (let n = 0; n < 9; n++) { const u = cl((s - 1.2 - n * 0.05) / 1.4); if (u > 0 && u < 1) oval(183 + (RN[n] - 0.5) * 46 * u, 160 - u * 30 * (0.5 + RN[n + 9]) + u * u * 18, 1.1, 1.1, `rgba(255,232,170,${1 - u})`); } });
    },
    /** 对面：教他射箭的老师、看着他长大的叔祖、堂兄弟，一个个站着 */
    across({ now, p }) {
      const v = cam(p, now); wash(DAWN); lens(v, 0.12, () => { glow(S.sun.x, S.sun.y, 200, 0.75, S.sun.light); oval(S.sun.x, S.sun.y, 26, 26, '#ffe9b4'); }); lens(v, 0.3, () => ridge(190, 24, '#8d4c68', 0.012, 3));
      lens(v, 0.6, () => { flat(192, '#a8684f'); tusker(20, 202, 1.1, '#5f4352', -1); tusker(400, 200, 1, '#5f4352', -1); for (let r = 0; r < 3; r++) for (let n = 0; n < 36; n++) soldier(-150 + n * 20 + RN[n + r * 36] * 9, 200 + r * 9, 1.15 + r * 0.14, r % 2 ? '#7d3340' : '#652836', '#b98768'); for (let n = 0; n < 7; n++) banner(-110 + n * 96, 198, 74 + RN[n] * 20, '#e07a62', now); });
      lens(v, 1, () => {
        flat(228, '#74433f'); for (let n = 0; n < 30; n++) { const x = -500 + RN[n] * 1400, y = 236 + RN[n + 50] * 60; limb([[x, y], [x + 14, y]], S.tone(n % 2 ? '#875049' : '#643937'), 2); }
        person('lad', 166, 216, { k: 0.66, face: -1, h1: [14, -50], breath: Math.sin(now * 2) * 0.6 }); limb([[155, 217], [155, 136]], '#d8b777', 2); poly([[155, 126], [152, 137], [158, 137]], '#e6edf6'); // 喝过他一碗水的小兵
        const b = (n) => ({ face: -1, breath: Math.sin(now * 1.2 + n) * 0.6 });
        person('king2', 392, 231, { ...b(4), k: 1.02 }); person('king', 16, 231, { ...b(5), k: 1.02 });
        heldBow(82, 178, 100, 1); person('drona', 118, 234, { ...b(1), k: 1.1, h1: [32, -51] });
        person('bhishma', 216, 234, { ...b(2), k: 1.2, h1: [30, -56] }); limb([[180, 236], [180, 92]], '#d8b777', 3); poly([[180, 74], [175, 93], [185, 93]], '#e6edf6');
        person('duryodhana', 314, 234, { ...b(3), k: 1.12, h1: [15, -46], h2: [12, -44] });
      });
    },
    /** 三个人挑水上坡：一个睡着了，一个嫌苦，一个挑到了 */
    carry({ s, now, p, B }) {
      const rub = B.at.startsWith('第二个人'), st = B.at.startsWith('第三个人') ? 5 : ['天刚', '第一', '第二', '第三'].findIndex((q) => B.at.startsWith(q)) + 1, v = cam(p, now), Y = (x) => 250 - (x + 60) * 0.13;
      wash(['#3d5c96', '#8fa9bd', '#f3cf9a']); lens(v, 0.2, () => { glow(330, 70, 170, 0.8, '255,236,180'); oval(330, 70, 21, 21, '#fff2c8'); }); lens(v, 0.4, () => ridge(196, 40, '#7f9fa6', 0.011, 2)); lens(v, 0.65, () => ridge(206, 26, '#6b9078', 0.014, 5));
      const load = (x, y, k, full) => { for (const d of [-34, 34]) { limb([[x + d, y - 86 * k], [x + d, y - 44 * k]], '#d8b777', 1.4); pot(x + d, y - 20 * k, 0.86 * k); if (full && Math.sin(now * 6 + d) > 0.75) oval(x + d + 9, y - 46 * k, 1.8, 2.4, '#bfe6ee'); } limb([[x - 40, y - 84 * k], [x, y - 87 * k], [x + 40, y - 84 * k]], '#8a5a34', 4); };
      const porter = (who, x, q = {}) => { const y = Y(x) - Math.abs(Math.sin(now * 5)) * 1.2, f = q.face ?? 1; person(who, x, Y(x), { k: 1, lean: 0.1, step: now * 5, h1: [21, -84], ...q }); load(x + f * 3, y, 1, q.full ?? 1); };
      const download = (x) => { pot(x, Y(x) + 1, 0.86); pot(x + 28, Y(x + 28) + 1, 0.86); limb([[x - 26, Y(x - 26) + 7], [x + 54, Y(x + 54) + 7]], '#8a5a34', 4); };
      lens(v, 1, () => {
        poly([[-1500, 437], [1900, -4], [1900, 1200], [-1500, 1200]], '#7c9a5c'); poly([[-1500, 441], [1900, 0], [1900, 34], [-1500, 475]], '#d9b98a'); for (let n = 0; n < 44; n++) { const x = -500 + n * 34 + RN[n] * 20, y = Y(x) + 44 + RN[n + 9] * 90; limb([[x, y], [x + 3, y - 9]], '#5f8049', 2.4); }
        tree(246, Y(246) - 2, 0.9, '#4c8a5c', '#3d744b'); for (const [x, k] of [[720, 1.2], [812, 1.4], [905, 1.2]]) hut(x, Y(x) + 3, k); tree(770, Y(770), 1.2, '#4c8a5c', '#3d744b');
        poly([[52, Y(52) + 4], [58, 196], [76, 184], [94, 198], [100, Y(100) + 4]], '#8d8790'); poly([[52, Y(52) + 4], [58, 196], [76, 184], [70, 240]], '#a39da6');
        // 第一个
        if (st === 1) porter('man', 40 + s * 9); else { person('man', 112, Y(112), { sit: 1, seat: 9, lean: -0.32, nod: lerp(0.1, 0.75, ramp(s + (st > 2 ? 9 : 0), 0.4, 2)), breath: Math.sin(now * 0.9) * 1.6, h1: [10, -22], h2: [6, -18] }); download(150); }
        // 第二个
        if (st < 3) porter('smith', st === 1 ? 130 + s * 9 : 230 + s * 9); else { const d = st > 3 || rub ? 1 : ramp(s, 1.2, 2.2); if (d < 0.5) porter('smith', 322 + Math.min(s, 1.2) * 9, { step: s < 1.2 ? now * 5 : null, lean: 0.24, nod: 0.3 }); else { person('smith', 333, Y(333), { sit: ramp(d, 0.5, 1), seat: 20, lean: 0.2, nod: 0.3, h1: [lerp(16, 9, 0.5 + 0.5 * Math.sin(now * 2)), -52], h2: [-8, -44] }); box(316, Y(326) - 17, 26, 20, '#8d8790', 6); download(366); } }
        // 第三个
        const jarX = 660; put(jarX, Y(jarX) + 4, 2, () => pot(0, 0, 1)); person('woman', 760, Y(760), { k: 0.95, face: -1 }); person('child', 736, Y(736), { k: 0.62, face: -1, h1: [16, -54] });
        if (st < 4) porter('farmer', [0, 220, 310, 440][st] + s * 9);
        else if (st === 4) {
          const t = ramp(s, 1.2, 2), back = s > 4.8;
          if (s < 0.9) porter('farmer', 596 + s * 10); else if (!back) { const y = Y(606); person('farmer', 606, y, { lean: 0.16 * t, h1: [36, -72], h2: [27, -66] }); put(645, y - 74, 0.86, () => pot(0, 15, 1), 1.75 * t); if (t > 0.6 && s < 4.2) limb([[658, y - 70], [660, y - 58]], '#bfe6ee', 5); pot(572, Y(572) + 1, 0.86); } else porter('farmer', 606 - (s - 4.8) * 17, { face: -1, lean: 0.02, full: 0 });
        } else porter('farmer', 500 - s * 9, { face: -1, lean: 0.02, full: 0 });
      });
    },
    /** 射一支箭：身体、拉弓的人、弓弦、力气，还有风 */
    shot({ s, now, p, B }) {
      const st = ['黑天', '一个', '箭离', '从前'].findIndex((q) => B.at.startsWith(q)), ax = lerp(170, 438, cl((s - 0.5) / 4.6)), ay = 148 - Math.sin(cl((s - 0.5) / 4.6) * Math.PI) * 16 + Math.sin(s * 2.6) * 3 * (s < 5 ? 1 : 0);
      let q = p; if (st === 1) { const u = ramp(s, 0.6, 6); q = glide(p, { cx: lerp(118, 142, u), cy: lerp(214, 150, u), z: lerp(3, 1.95, u) }, s); } else if (st === 2) q = glide(p, { cx: ax - 6, cy: 158, z: 1.4 }, s);
      const v = cam(q, now); wash(['#35538c', '#7f9dbb', '#f0cf9f']); lens(v, 0.2, () => { glow(90, 60, 170, 0.6, '255,240,190'); for (const [x, y, w] of [[40, 50, 60], [260, 34, 76], [430, 74, 50]]) { oval(x + now * 3, y, w, 9, 'rgba(255,250,240,.6)'); oval(x + 24 + now * 3, y - 7, w * 0.5, 9, 'rgba(255,250,240,.6)'); } }); lens(v, 0.4, () => ridge(200, 34, '#7ea2a2', 0.012, 1)); lens(v, 0.65, () => ridge(212, 18, '#699170', 0.017, 5));
      lens(v, 1, () => {
        flat(230, '#7c9a5c'); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1500, y = 238 + RN[n + 60] * 60, w = Math.sin(now * 2 + x) * 3 + (st === 2 ? 5 : 1); limb([[x, y], [x + w, y - 9]], '#5f8049', 2.2); }
        tree(508, 234, 1.6, '#4c8a5c', '#3d744b'); const hang = Math.sin(now * 1.6) * (st === 2 ? 3 : 1); limb([[470, 122], [452 + hang, 138]], '#d8b777', 1.8); oval(452 + hang, 158, 14, 17, '#d9a33f'); oval(452 + hang, 141, 7, 8, '#d9a33f'); oval(448 + hang, 154, 4, 6, '#f0c566');
        if (st === 3) [['man', 236, 0], ['king2', 276, 1], ['woman', 318, 2], ['farmer', 20, 3], ['smith', -22, 4], ['child', 206, 5]].forEach(([w, x, n]) => person(w, x, 228 + (n % 2) * 3 - Math.abs(Math.sin(now * 3 + n)) * 3, { k: n === 5 ? 0.62 : 0.94, face: x > 110 ? -1 : 1, h1: [17, -112 + Math.sin(now * 5 + n) * 4], h2: [-7, -110 - Math.sin(now * 5 + n) * 4] }));
        const pull = st === 0 ? ramp(s, 2, 5) * 0.35 : st === 1 ? 0.35 + 0.65 * ramp(s, 3.6, 7) : 0, hx = 110 + 41 * 1.08, hy = 232 - 78 * 1.08, px = lerp(hx - 9, 110 - 2, pull), up = st === 3;
        person('arjuna', 110, 232, { k: 1.08, lean: -0.03 * pull, nod: up ? -0.12 : 0.04, breath: st === 1 ? Math.sin(now * 5) * 0.5 * pull : 0, h1: up ? [28, -98] : [41, -78], h2: st < 2 ? [(px - 110) / 1.08, -78] : [-8, -40] });
        if (up) heldBow(110 + 28 * 1.08, 232 - 98 * 1.08, 100); else { drawn(hx, hy, 100, st < 2 ? px : hx - 9); if (st < 2) arrow(px + 56, hy, 56); }
        if (st === 2) { arrow(Math.min(ax, 438), ay + cl((s - 4.6) * 2) * 6, 56, Math.sin(s * 2.6) * 0.06); leaf(now, 20, 620, 80, 130, 0.3); for (let n = 0; n < 7; n++) { const u = (now * 0.35 + n / 7) % 1, x = 60 + u * 520, y = 96 + n * 19; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 20, y - 7, x + 38, y + 7, x + 62, y - 2); g.strokeStyle = `rgba(255,255,255,${0.55 * Math.sin(Math.PI * u)})`; g.lineWidth = 1.8; g.stroke(); } }
        if (up) arrow(438, 154, 56);
      });
    },
    /** 夜里的院子：每个水罐里都有一个月亮，天上只有一个 */
    moons({ now, p, B }) {
      const v = cam(p, now); wash(['#0d1238', '#25306e', '#4c5a96']); lens(v, 0.2, () => stars(0.8, now)); lens(v, 0.55, () => { glow(262, 26, 120, 0.7, '230,236,255'); oval(262, 26, 22, 22, '#fbf4d6'); oval(255, 21, 4, 3.4, '#eadfb4'); oval(269, 33, 5, 4, '#eadfb4'); });
      lens(v, 1, () => {
        box(-1200, 118, 3000, 70, '#3a3f74'); box(-1200, 112, 3000, 9, '#565c96'); for (const x of [-190, 40, 370, 600]) { poly([[x - 24, 190], [x - 24, 146], [x, 126], [x + 24, 146], [x + 24, 190]], '#232a5c'); } tree(470, 190, 1.4, '#2c4a66', '#233c58'); flat(186, '#6b6796'); poly([[-1500, 186], [1900, 186], [1900, 194], [-1500, 194]], '#57558a');
        const look = B.at.startsWith('有个') ? 1 : 0, c = Math.sin(now * 1.6);
        const row = (y, k, d, skip) => { for (let n = -8; n < 13; n++) { const x = 30 + n * d + (y % 3) * 11; if (skip(x)) continue; oval(x + 5, y + 1, 22 * k, 5 * k, 'rgba(20,18,60,.35)'); pot(x, y, k, 1, RN[n + 20 + y] * 3 - 1); } };
        row(207, 0.62, 46, () => false); person('woman2', 232, 218, { k: 0.94, nod: -0.5, lean: -0.05 }); person('man', 92, 222, { k: 0.95, lean: 0.62, nod: 0.3, h1: [42 + c * 6, -30 + look * 2], h2: [14, -44] });
        row(229, 0.82, 58, (x) => Math.abs(x - 92) < 24 || Math.abs(x - 232) < 24); row(256, 1.02, 70, (x) => Math.abs(x - 312) < 60);
        person('smith', 296, 258, { sit: 1, seat: 10, k: 1, lean: 0.28, nod: 0.42, h1: [35, -30], h2: [30, -36] }); pot(324, 259, 1.1, 1, 1); limb([[309, 226], [330, 232], [338, 240]], '#8a563a', 7); oval(338, 240, 4, 4, '#8a563a');
      });
    },
    /** 小时候学射箭：手指起了泡，箭掉在自己脚跟前 */
    joy({ s, now, p }) {
      const v = cam(p, now), f = cl((s - 2) / 0.9), sh = Math.sin(now * 17) * 1.3 * (1 - f); wash(['#4a5c94', '#b99aa8', '#f6cf98']); lens(v, 0.45, () => ridge(202, 32, '#8f86a0', 0.012, 2));
      lens(v, 1, () => {
        flat(230, '#8a8a5e'); tree(-6, 232, 1.2, '#5c8a62', '#4b7552'); for (let n = 0; n < 24; n++) { const x = -200 + RN[n] * 640, y = 238 + RN[n + 9] * 40; limb([[x, y], [x + 3, y - 8]], '#6f7a4c', 2.2); }
        person('boy', 110, 232, { k: 0.78, lean: 0.06, nod: lerp(0, 0.55, f), h1: [36, -68 + sh + f * 16], h2: [lerp(12, 20, f), -70 + sh + f * 30] }); drawn(110 + 36 * 0.78, 232 + (-68 + sh + f * 16) * 0.78, 78, lerp(118, 131, f)); arrow(lerp(168, 176, f), lerp(178, 235, f * f), 40, f * 0.5 * (f < 1 ? 1 : 0)); for (const [x, r] of [[158, 0.1], [196, -0.2], [146, 0.35]]) arrow(x + 12, 241 + r * 12, 36, r); person('drona', 30, 232, { k: 1.02 });
      });
    },
    /** 他舍不得的那只手：老师站在身后，扶着小阿周那的胳膊 */
    hand({ now, p }) {
      const v = cam(p, now), b = Math.sin(now * 1.2) * 0.4; wash(['#fbe9c4', '#f6cf98', '#e8a878']); lens(v, 0.35, () => ridge(196, 30, '#dfa27c', 0.012, 3));
      lens(v, 1, () => { flat(228, '#b98a5e'); tree(330, 232, 1.7, '#8aa06a', '#768c5c'); person('drona', 138, 238, { lean: 0.3, nod: 0.16, h1: [40, -58], h2: [34, -50], breath: b }); person('boy', 164, 238, { k: 0.66, nod: -0.1, h1: [37, -84], h2: [10, -80], breath: b }); heldBow(189, 182, 52); limb([[172, 183], [204, 180]], '#7d4a34', 1.8); });
      const q = g.createRadialGradient(200, 150, 110, 200, 150, 290); q.addColorStop(0, 'rgba(255,252,244,0)'); q.addColorStop(1, 'rgba(255,252,244,.75)'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 两根吊线往两边扯着；drop 他把手放下来，不再量了 */
    lines({ s, now, p, B }) {
      const v = cam(p, now), d1 = B.p.drop ? ramp(s, 3.6, 6.4) : 0, k = 1 - 0.0 * d1; wash(['#3a3560', '#a8687a', '#f4be8c']); lens(v, 0.2, () => glow(200, 150, 220, 0.7, '255,226,180')); lens(v, 0.4, () => ridge(206, 22, '#8d5a74', 0.012, 2));
      lens(v, 1, () => {
        flat(232, '#7a4e52');
        for (const d of [-1, 1]) { const x = 200 + d * 118 * k + d * Math.sin(now * 8) * 0.8 * (1 - d1), y = 176; fade(1 - 0.72 * d1, () => { limb([[200 + d * 3, -400], [200 + d * 3, 20], [x, y]], d < 0 ? '#fff6dc' : '#ffe0a8', 2.2); poly([[x - 6, y - 2], [x + 6, y - 2], [x, y + 15]], '#4d5468'); limb([[x - 6, y - 2], [x + 6, y - 2]], '#8d95a6', 2); }); }
        person('arjuna', 200, 240, { k: 1.02, nod: lerp(-0.15, 0.2, d1), lean: 0.02, h1: [lerp(22, 7, d1), lerp(-98, -41, d1)], h2: [lerp(-22, -6, d1), lerp(-98, -41, d1)] });
      });
    },
    shore, fill: shore,
    /** 早上的街：祭司、农人、扫院子的人，再过去是武士 */
    work({ s, now, p, B }) {
      let q = p; if (B.at.startsWith('祭司')) { const u = ramp(s, 0.6, 9); q = glide(p, { cx: lerp(60, 560, u), cy: 165, z: 1.4 }, s); } const v = cam(q, now);
      wash(['#3f74b0', '#9fc2cc', '#f6dfae']); lens(v, 0.15, () => { glow(250, 30, 180, 0.7, '255,244,200'); oval(250, 30, 20, 20, '#fff4cf'); }); lens(v, 0.4, () => ridge(196, 30, '#8fb0a8', 0.012, 2));
      lens(v, 0.75, () => { for (let n = -8; n < 20; n++) { const h = 50 + RN[n + 20] * 46, x = n * 74; box(x, 222 - h, 66, h + 20, ['#d8a878', '#c98f68', '#e2bd8c'][(n + 9) % 3]); box(x - 3, 218 - h, 72, 7, '#a86a4c'); box(x + 24, 222 - h * 0.5, 13, 18, '#7a4a3c', 5); } });
      lens(v, 1, () => {
        flat(230, '#c9a678'); for (let n = 0; n < 50; n++) { const x = -500 + RN[n] * 1900, y = 238 + RN[n + 60] * 60; limb([[x, y], [x + 12, y]], '#b28c60', 2); }
        for (let n = 0; n < 3; n++) box(92 - n * 6, 208 + n * 8, 44 + n * 12, 8, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(114, 208, 30, 40, now); smoke(114, 170, 110, now, 0.28); person('priest', 44, 232, { sit: 1, seat: 12, lean: 0.18, h1: [38, -44], h2: [27, -36] }); limb([[78, 188], [104, 184]], '#c9975a', 4);
        put(352 + (now * 5) % 30, 232, 1.25, () => { const w = Math.sin(now * 4) * 3; for (const [u, d] of [[-18, w], [-11, -w], [13, -w], [20, w]]) limb([[u, -20], [u + d, -2]], '#cdbba3', 6); oval(0, -31, 28, 14, '#efe3cf'); oval(-2, -43, 10, 7, '#efe3cf'); oval(31, -40, 9, 8, '#efe3cf'); limb([[27, -47], [23, -58]], '#8a6a4a', 2.6); limb([[33, -47], [37, -58]], '#8a6a4a', 2.6); limb([[-27, -36], [-32, -18]], '#cdbba3', 3); }); person('farmer', 284 + (now * 5) % 30, 232, { step: now * 4, h1: [28, -58] }); limb([[312 + (now * 5) % 30, 176], [336 + (now * 5) % 30, 160]], '#8a5a34', 2.4);
        const w = Math.sin(now * 2.4); person('server', 566, 232, { lean: 0.26, nod: 0.2, h1: [26 + w * 6, -44], h2: [20 + w * 6, -54] }); limb([[584 + w * 6, 172], [604 + w * 16, 226]], '#8a5a34', 3); poly([[600 + w * 16, 216], [610 + w * 16, 216], [620 + w * 18, 233], [596 + w * 18, 233]], '#d8b25a'); for (let n = 0; n < 6; n++) { const u = (now * 0.8 + n / 6) % 1; oval(620 + u * 34, 230 - u * 14, 2 + u * 4, 1.6 + u * 3, `rgba(240,224,190,${0.6 * (1 - u)})`); }
        for (const [who, x, n] of [['king2', 730, 0], ['yudhishthira', 800, 1], ['bhima', 872, 2]]) { person(who, x, 232, { k: n === 2 ? 1.14 : 1.05, breath: Math.sin(now * 1.2 + n) * 0.6, h1: [29, -56] }); limb([[x + 31, 234], [x + 31, 96]], '#8a5a34', 3); poly([[x + 31, 78], [x + 25, 98], [x + 37, 98]], '#e6edf6'); oval(x - 13, 190, 11, 19, '#8f3b38'); oval(x - 14, 190, 8, 15, '#c98a3c'); } banner(690, 232, 150, '#7fa6dc', now); banner(918, 232, 150, '#7fa6dc', now);
      });
    },
    /** 营地里做早饭：每一堆火都有烟 */
    camp({ now, p }) {
      const v = cam(p, now); wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']); lens(v, 0.2, () => glow(330, 130, 170, 0.6, '255,220,150')); lens(v, 0.35, () => ridge(188, 26, '#8d4c68', 0.011, 2));
      const tent = (x, y, k, c) => { poly([[x - 34 * k, y], [x, y - 46 * k], [x + 34 * k, y]], c); poly([[x - 8 * k, y], [x, y - 28 * k], [x + 8 * k, y]], '#3a2436'); };
      lens(v, 0.6, () => { flat(190, '#a8684f'); for (let n = 0; n < 15; n++) tent(-420 + n * 92, 200 + (n % 2) * 6, 0.8, n % 2 ? '#d9b58a' : '#c99a78'); for (let n = 0; n < 9; n++) { const x = -330 + n * 128; blaze(x, 210, 9, 12, now + n); smoke(x, 204, 120, now + n * 3, 0.26); } });
      lens(v, 1, () => {
        flat(226, '#74433f'); for (const [x, c] of [[-170, '#e3c79a'], [430, '#d9b58a'], [610, '#e3c79a'], [-360, '#d9b58a']]) tent(x, 238, 1.7, c); for (const x of [-60, 520, -290]) { blaze(x, 240, 18, 22, now + x); smoke(x, 226, 150, now + x, 0.3); }
        for (const d of [-20, 20]) oval(204 + d, 240, 9, 6, '#5a4a52'); blaze(204, 240, 40, 34, now); put(204, 226, 1.5, () => { oval(0, -9, 17, 12, '#3a2c34'); oval(0, -17, 14, 4, '#5a4a52'); oval(0, -17, 11, 2.6, '#e3c79a'); });
        person('man', 140, 242, { sit: 1, seat: 14, lean: 0.24, h1: [38, -46 + Math.sin(now * 2) * 2], h2: [22, -26] }); limb([[176, 196], [202 + Math.sin(now * 2) * 5, 202]], '#c9975a', 3); person('smith', 276, 242, { sit: 1, seat: 14, face: -1, lean: 0.1, h1: [22, -32], h2: [18, -28] }); smoke(204, 196, 170, now, 0.46); smoke(212, 190, 140, now + 4, 0.34);
      });
    },
    /** 林子里的人：把身上的东西一样样放到水上漂走；再过去，是在田里一直忙的人 */
    forest({ s, now, p, B }) {
      const st = ['黑天', '他一', '平等', '他爱', '一直'].findIndex((q) => B.at.startsWith(q)), v = cam(p, now), k = p.gone; wash(['#1f2f5c', '#5a6f98', mix('#e8b98a', '#a8c8f0', k)]);
      lens(v, 0.2, () => stars(0.3 + 0.5 * k, now)); lens(v, 0.4, () => ridge(196, 40, '#4c6488', 0.011, 3)); lens(v, 0.65, () => { ridge(212, 26, '#3d5a6c', 0.016, 1); for (let n = -5; n < 8; n++) if (n < 3) tree(n * 92, 222, 1 + RN[n + 9] * 0.5, '#3c6a64', '#325a58'); });
      lens(v, 1, () => {
        flat(230, '#4f7658'); poly([[-1500, 248], [430, 248], [380, 1000], [-1500, 1000]], '#2f6484'); for (let n = 0; n < 20; n++) { const x = -420 + ((n * 97 + now * 6) % 800), y = 254 + (n % 5) * 8; if (x < 400) limb([[x, y], [x + 22, y]], '#5b8fae', 1.8); }
        tree(96, 234, 1.75, '#427d5c', '#356a4e'); hut(-30, 234, 1.1, 0.4);
        const t = ramp(s, 2.4, 6.4) * k; glow(166, 176, 110 + 120 * k, 0.35 + 0.6 * k, '150,205,255'); if (k > 0.02) { glow(166, 40, 230 * k, 0.8 * k, '190,222,255'); }
        fade(1 - 0.94 * t, () => person('man', 166, 236, { sit: 1, seat: 11, legs: 'cross', k: 1.05, breath: Math.sin(now * 0.9) * 1.2, h1: k > 0.3 ? [15, -40] : null, h2: k > 0.3 ? [14, -38] : null })); if (k > 0.05) for (let n = 0; n < 40; n++) { const u = (now * 0.13 + RN[n]) % 1; oval(166 + (RN[n + 40] - 0.5) * 50 * (1 - u * 0.6), 226 - RN[n + 80] * 70 - u * 150, 1.9, 1.9, `rgba(226,240,255,${k * Math.sin(Math.PI * u)})`); }
        if (st === 1) { const raft = (n, f) => { const u = cl((s - 0.4 - n * 1.35) / 6.5); if (s < 0.4 + n * 1.35) return; const x = 204 + u * 190, y = lerp(238, 262, ramp(u, 0, 0.16)) + Math.sin(now * 1.6 + n) * 1.2; fade(1 - ramp(u, 0.86, 1), () => { oval(x, y, 21, 6, '#4f9a68'); oval(x, y - 1.4, 18, 4.4, '#66b47c'); put(x, y - 3, 1, f); }); };
          raft(0, () => limb([[-15, -3], [13, -9]], '#a0703f', 6)); raft(1, () => { poly([[-12, 0], [-12, -11], [-6, -5], [0, -15], [6, -5], [12, -11], [12, 0]], '#f4cf7d'); oval(0, -4, 2, 2, '#c2413c'); }); raft(2, () => { oval(0, -7, 9, 8, '#b8433a'); limb([[-4, -14], [4, -14]], '#f4cf7d', 3); oval(12, -2, 3.4, 2.6, '#ffd36a'); oval(-12, -2, 3.4, 2.6, '#ffd36a'); }); raft(3, () => blaze(0, 0, 14, 20, now)); }
        if (st === 2) { const c = '#c98a5a', x = 262; put(x, 236, 1, () => { for (const [u, d] of [[-16, '#a86f46'], [12, '#a86f46'], [-12, c], [16, c]]) limb([[u, -30], [u, -2]], d, 4); oval(0, -36, 22, 10, c); poly([[-20, -42], [-10, -44], [-24, -64], [-31, -60]], c); oval(-31, -64, 9, 5.6, c, 0.3); limb([[-26, -68], [-20, -82], [-14, -86]], '#7a5238', 2.2); limb([[-22, -78], [-28, -86]], '#7a5238', 2); oval(-23, -66, 4.6, 2, c, -0.6); for (let n = 0; n < 5; n++) oval(-8 + n * 5, -39 + (n % 2) * 5, 1.5, 1.5, '#f3e2c0'); }); person('child', 118, 240, { k: 0.62, sit: 1, seat: 10 }); put(214, 238, 1, () => { oval(0, -9, 14, 8, '#d9c9ac'); oval(-13, -15, 7, 6, '#d9c9ac'); limb([[12, -10], [19, -17 + Math.sin(now * 6) * 2]], '#d9c9ac', 3); poly([[-15, -20], [-18, -26], [-10, -21]], '#a8937a'); }); oval(178, 148, 6, 4, '#e8a23c'); oval(183, 145, 3, 3, '#e8a23c'); poly([[173, 148], [164, 152], [173, 151]], '#c2713f'); }
        // 田里
        poly([[520, 240], [900, 240], [980, 420], [440, 420]], '#7b5238'); for (let n = 0; n < 8; n++) limb([[540 + n * 50, 242], [490 + n * 66, 420]], '#65412c', 5); hut(790, 234, 1.2, 0.5); const w = Math.sin(now * 2); person('farmer', 640, 246, { lean: 0.3 + w * 0.1, nod: 0.1, h1: [31, -52 - w * 9], h2: [22, -46 - w * 6], rim: 0.7 }); limb([[656, 206 - w * 4], [690, 180 - w * 26 + 34 * (0.5 - w * 0.5)]], '#8a5a34', 3.4); poly([[686, 178 - w * 26 + 34 * (0.5 - w * 0.5)], [700, 190 - w * 26 + 34 * (0.5 - w * 0.5)], [684, 196 - w * 26 + 34 * (0.5 - w * 0.5)]], '#9aa6b2');
        person('woman', 736 + Math.sin(now * 0.4) * 12, 240, { k: 0.95, face: Math.cos(now * 0.4) > 0 ? 1 : -1, step: now * 4, h1: [9, -112], rim: 0.7 }); { const x = 736 + Math.sin(now * 0.4) * 12; poly([[x - 16, 132], [x + 18, 132], [x + 11, 144], [x - 9, 144]], '#d8b25a'); for (let n = 0; n < 5; n++) oval(x - 11 + n * 6, 130, 4.6, 4.6, '#7fae54'); }
      });
    },
    /** 大木轮：坐满了人，一直在转。mine 镜头跟着阿周那，calm 他转过来对着中间的光 */
    wheel({ now, p }) {
      const N = 11, at = (n) => { const t = 1.75 + (n / N) * TAU + (n ? now * 0.16 : now * 0.16); return [200 + Math.cos(t) * 158, 196 + Math.sin(t) * 40, t]; }, [mx, my] = at(0), q = { cx: lerp(p.cx, mx, p.mine), cy: lerp(p.cy, my - 34, p.mine), z: p.z }, v = cam(q, now);
      wash(['#0d0b28', '#251c4e', '#4a2f5c']); lens(v, 0.2, () => stars(0.7, now));
      lens(v, 1, () => {
        flat(262, '#2a1c34'); for (const d of [-1, 1]) limb([[200 + d * 60, 300], [200 + d * 14, 214]], '#5a3528', 13); limb([[200, 310], [200, 210]], '#6d4230', 24);
        const teeth = (a, b) => { for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU + now * 0.16; if ((Math.sin(t) > 0) !== a) continue; const x = 200 + Math.cos(t) * 192, y = 204 + Math.sin(t) * 52; box(x - 6, y - 4, 12, 13, b, 2); } };
        teeth(false, '#5a3528'); oval(200, 212, 190, 51, '#5a3528'); teeth(true, '#7d4a34'); oval(200, 202, 188, 50, '#a5683f'); oval(200, 201, 180, 46, '#8a5434'); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.16; limb([[200, 201], [200 + Math.cos(t) * 178, 201 + Math.sin(t) * 45]], '#74452c', 2.4); }
        glow(200, 150, 110 + 60 * p.calm, 0.55 + 0.35 * p.calm, '255,226,160');
        const WHO = ['arjuna', 'farmer', 'king', 'woman', 'monk', 'smith', 'woman2', 'priest', 'king2', 'man', 'child'], all = WHO.map((w, n) => [w, n, ...at(n)]).sort((a, b) => a[3] - b[3]); let post = false; const hub = () => { post = true; limb([[200, 201], [200, 142]], '#6d4230', 11); for (const y of [192, 172, 152]) limb([[195, y], [205, y]], '#f4cf7d', 3); poly([[184, 134], [216, 134], [208, 145], [192, 145]], '#f4cf7d'); const f = Math.sin(now * 3) * 1.4; for (const [w, h, c] of [[13, 40, '#ffc766'], [8, 27, '#fff3cf']]) { g.beginPath(); g.moveTo(200 + f, 135 - h); g.quadraticCurveTo(200 + w * 1.3, 135 - h * 0.4, 200, 135); g.quadraticCurveTo(200 - w * 1.3, 135 - h * 0.4, 200 + f, 135 - h); g.fillStyle = c; g.fill(); } };
        for (const [w, n, x, y, t] of all) { if (!post && y > 196) hub(); const k = (w === 'child' ? 0.42 : 0.6) + Math.sin(t) * 0.1, go = Math.sin(t) > 0 ? -1 : 1, me = n === 0, face = me ? (p.calm > 0.5 ? (x < 200 ? 1 : -1) : go) : n % 3 === 1 ? -go : go; oval(x, y + 2, 22 * k, 6 * k, 'rgba(40,20,30,.4)'); person(w, x, y, { k, face, sit: 1, seat: 12, lean: me ? 0.14 : n % 3 === 1 ? -0.12 : 0.14, nod: me ? 0.3 * (1 - p.calm) : 0, h1: me && p.calm > 0.5 ? [18, -44] : null, h2: me && p.calm > 0.5 ? [17, -42] : null, breath: Math.sin(now + n) * 0.6 }); if (me) bow(x + face * 22, y + 9, 44); const hx = x - face * 1, hy = y - 33 * k; glow(hx, hy, 15 * k + 6, 0.8); oval(hx, hy, 2.4 * k, 3.4 * k, '#fff0bd'); }
        if (!post) hub();
      });
    },
    /** 夜里点着灯念给人听，一个传给下一个 */
    tell({ s, now, p, B }) {
      const st = ['这些', '真心', '有人'].findIndex((q) => B.at.startsWith(q)); let q = p; if (st === 1) { const u = ramp(s, 0.8, 9); q = glide(p, { cx: lerp(40, 420, u), cy: 170, z: lerp(1.5, 1.15, u) }, s); } const v = cam(q, now);
      wash(['#0f1030', '#2a2458', '#5a3f6c']); lens(v, 0.2, () => stars(0.9, now)); lens(v, 0.45, () => { ridge(206, 30, '#2a2350', 0.012, 2); for (let n = -6; n < 14; n++) hut(n * 74, 214, 0.7 + RN[n + 8] * 0.3, n % 3 ? 0.25 : 0.7); });
      const book = (x, y) => { for (let n = 0; n < 4; n++) box(x - 18, y - n * 2.4, 36, 2, n % 2 ? '#e8d3a0' : '#f3e6c0', 1); };
      lens(v, 1, () => {
        flat(230, '#3b2d48'); for (let n = 0; n < 40; n++) { const x = -700 + RN[n] * 1900, y = 238 + RN[n + 60] * 50; limb([[x, y], [x + 14, y]], '#4a3a58', 2); }
        // 不愿听的人：背过身走了；书合着
        person('elder', -330, 232, { sit: 1, seat: 11, legs: 'cross', h1: [20, -22], h2: [14, -20] }); book(-314, 208); oil(-290, 232, 1.1, now, 0.6); const a = st === 0 ? s * 5 : 40; person('king', -252 + a, 232, { step: now * 4, nod: -0.1 }); person('thug', -146, 232, { face: 1, lean: -0.05, h1: [13, -58], h2: [10, -52] });
        // 一对一对：听过的那个，转过身来念给下一个
        const P = [['elder', 0], ['woman2', 110], ['farmer', 220], ['woman', 330], ['smith', 440]]; P.forEach(([w, x], i) => { const lit = st === 1 ? ramp(s, 0.2 + i * 1.7, 1.4 + i * 1.7) : 1; const next = st !== 1 ? 1 : ramp(s, 0.2 + (i + 1) * 1.7, 1.2 + (i + 1) * 1.7), read = i < P.length - 1 && (i === 0 || next > 0.2) || i === P.length - 1; const f = i === 0 || next > 0.2 ? 1 : -1; fade(0.8 + 0.2 * lit, () => person(w, x, 232, { sit: 1, seat: 11, legs: 'cross', face: f, nod: read && f > 0 ? 0.34 : 0.04, h1: read && f > 0 ? [25, -34] : null, h2: read && f > 0 ? [20, -34] : null })); if (read && f > 0) fade(lit, () => book(x + 24, 199)); if (i < P.length - 1) oil(x + 56, 234, 1.2, now + i, i === 0 ? 1 : ramp(next, 0.1, 0.7)); });
        // 坐在旁边听的人
        person('priest', 566, 232, { sit: 1, seat: 11, legs: 'cross', nod: 0.34, h1: [25, -34], h2: [20, -34] }); book(590, 199); oil(620, 236, 1.5, now); [['child', 662, 0.62], ['farmer', 700, 0.95], ['woman', 744, 0.92], ['server', 790, 0.95]].forEach(([w, x, k], n) => person(w, x, 234 + (n % 2) * 3, { k, face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.05 + 0.05 * Math.sin(now + n), rim: st === 2 ? 0.5 * ramp(s, 1 + n * 0.6, 2.6 + n * 0.6) : 0, rimC: '255,214,140', h1: n === 2 ? [15, -40] : null, h2: n === 2 ? [14, -38] : null }));
      });
    },
  };
  return { ...all, feast: all.joy, nap: all.joy, busy: all.forest };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
