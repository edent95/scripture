// 从 door-80-app src/film/ch7/index.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { inside } from '../ch1/street.js';
import { SKIN } from '../kit.js';
import { chapter, go, part } from '../shots.js';
import { ease, lerp, monk, pencil, ramp, road, sheet, van } from '../props.js';
import { shade } from '../ch6/people.js';
import { bulb, dadHand, dadSit, eggs, keeperLeft, keeperUp, listener, riser } from './people.js';
import { cardboard, chair, coffee, corridor, grounds, kitchen, knob, ladder, lot, oldCar, oldHouse, oxCart, redDoor, route, signal, table } from './places.js';

// 第七章《法华经》·着火的房子。佛只画背影和背后的光；舍利弗是前面人群里站起来的一个小小身影。
// 故事里的房子、火、孩子、父亲、牛车是听众头上的影子戏，只演字已经讲到的；门外当时有没有车，画面不回答。怎么写见 ../shots.js
const SHEET = [36, 270, 330, 260];
const SKY = [0, 280, 390, 260];
const BACK = [170, 560, 220, 230];
const T = { lie: { zh: '骗我，\n就是不爱我', en: 'If you lie to me,\nyou don’t love me' } };
const GRAY = '#fdfdfd';
/** 林未朝左站（镜像） */
const weiL = (k, c, x, y, o = {}) => k.at(x, y, () => c.wei(0, 0, o), -1, 1);
/** 林未的右手在哪（站着，y 是脚底）；朝左时 x 镜像 */
const weiHand = (x, y, arm = 0, up = 0, dir = 1) => [x + dir * lerp(18, 58, arm), y - 58 + lerp(-5, -29, arm) - up * 37];
/** 一圈一圈的声音 */
function rings(k, x, y, now, a = 1, r = 40, col = '#fff3d6') { for (const i of [0, 1, 2]) { const q = (now * 0.7 + i / 3) % 1; k.fade(a * (1 - q) * 0.7, () => k.shape(() => k.g.arc(x, y, 6 + q * r, -0.7, 0.7), null, col, 2)); k.fade(a * (1 - q) * 0.7, () => k.shape(() => k.g.arc(x, y, 6 + q * r, Math.PI - 0.7, Math.PI + 0.7), null, col, 2)); } }

// —— 店里 ——
const LAMP = [140, 436];
/** 店里，柜台上面吊着一个灯泡；lit 0 暗 → 1 亮 */
function shopLamp(k, c, now, lit, over) {
  inside(k, c, { cam: 0, wx: 284, walk: 0, look: -1, dust: 0, klook: 0, sew: 0, point: 0, empty: 1, alone: 1 }, now);
  k.box(-300, -100, 1000, 1100, `rgba(12,8,20,${(0.45 * (1 - lit)).toFixed(3)})`);
  k.line([[LAMP[0], -100], [LAMP[0], LAMP[1] - 12]], '#1f1511', 2);
  if (lit > 0) k.glow(110, 610, 170, 0.4 * lit, '255,214,140');
  over();
}
/** 店里往右走一点（红门在世界 x 460） */
const shopAt = (k, c, now, over) => inside(k, c, { cam: 250, wx: 284, walk: 0, look: -1, dust: 0, klook: 0, sew: 0, point: 0, empty: 1, alone: 1, over }, now);
/** 换灯泡：t 是镜头里的秒 */
function bulbSwap(k, c, s, now) {
  const wx = lerp(330, 252, ease(s / 0.9)), arm = ramp(s, 0.6, 1.2), up = 1.6 * ramp(s, 2.4, 3) * (1 - ramp(s, 3.4, 4));
  const take = weiHand(252, 740, 1, 1.6, -1), wHand = weiHand(wx, 740, arm, up, -1), down = ramp(s, 2.2, 3), back = ramp(s, 3.2, 4.2);
  const old = s < 3 ? [lerp(LAMP[0], take[0], down), lerp(LAMP[1], take[1] - 30, down)] : [wHand[0], wHand[1] - 30];
  const kh = s < 3.2 ? [old[0] + 6, old[1] + 26] : [lerp(take[0] + 6, LAMP[0] + 6, back), lerp(take[1] - 4, LAMP[1] + 26, back)];
  const lit = ramp(s, 4.8, 5.4);
  shopLamp(k, c, now, lit, () => {
    ladder(k, 170, 722, 600);
    if (s >= 3.2) bulb(k, kh[0] - 6, kh[1] - 26, { lit, rot: s > 4.2 && s < 4.8 ? Math.sin(s * 20) * 0.12 : 0 });
    keeperUp(k, c, 170, 600, { hand: kh });
    bulb(k, old[0], old[1], { rot: s > 1.4 && s < 2.2 ? Math.sin(s * 20) * 0.15 : 0, z: s < 2.2 ? 1 : 0.8 });
    weiL(k, c, wx, 740, { look: 1, walk: go(s, 0, 0.9), arm, up });
  });
}

// —— 门后面 ——
const ROWS = [[522, 0.34], [550, 0.42], [584, 0.52], [624, 0.64], [672, 0.78], [728, 0.95]];
const LAST = 772;
/** 坐满人的地方。story 头上的影子戏；lit 前面那个背影的光；rise 站起来的那个人；wei 林未（stand 站着走） */
function hall(k, c, now, { story = 0, lit = 1, shadow, rise = 0, wei = {}, wx = 290, stand = 0, voice = 0, say = 0, lamp = 1 } = {}) {
  grounds(k, now, { story }); shadow?.();
  k.fade(lit, () => { k.glow(195, 470, 140, 0.75, '255,240,170'); monk(k, 195, 502, { z: 0.55, back: true }); });
  if (voice) rings(k, 195, 452, now, voice, 60);
  ROWS.forEach(([y, z], r) => { const sp = 96 * z; for (let i = 0, x = -60 + (r % 2) * sp / 2; x < 470; i++, x += sp) { if (r === 1 && Math.abs(x - 150) < sp / 2) riser(k, x, y, z, rise); else listener(k, x, y, z, i + r * 2); } });
  for (const x of [-40, 70, 170, 420]) listener(k, x, LAST, 1.02, x === 170 ? 3 : 1);
  if (stand) { c.wei(wx, LAST, { look: 1, ...wei }); if (lamp) bulb(k, wx - 17, LAST - 72, { z: 0.45 }); }
  else { k.at(wx, LAST + 20, () => c.wei(0, 0, { sit: 1, floor: 1, look: 1, hug: 0, ...wei })); if (lamp) bulb(k, wx - 4, LAST - 44, { z: 0.45 }); }
  if (say) rings(k, wx, LAST - 92, now, say, 34);
}
const HOUSE = [270, 446];
/** 影子戏：故事里的房子；kids 孩子在里面跑来跑去（look 看父亲）；dad 父亲在外面 */
function play(k, now, { fire = 1, a = 1, kids = 0, look = 0, dad = 0, call = 0, arms = 'out' } = {}) {
  oldHouse(k, now, HOUSE[0], HOUSE[1], { fire, a });
  for (let i = 0; i < kids; i++) { const p = Math.sin(now * 1.1 + i * 1.9), d = Math.cos(now * 1.1 + i * 1.9) >= 0 ? 1 : -1, still = look > 0.5; shade(k, HOUSE[0] - 60 + i * 26 + (still ? 0 : p * 22), HOUSE[1], 0.55, { kind: 'young', walk: still ? 0 : now + i, dir: still ? -1 : d, a }); }
  if (dad) { shade(k, 84, HOUSE[1], 1.05, { kind: 'father', arms, a: dad }); if (call) rings(k, 112, 360, now, call, 30, 'rgba(64,40,32,.6)'); }
}

// —— 家里 ——
const DAD = [70, 754];
/** 厨房的饭桌：爸爸坐左边，林未坐右边（weiSit 0 站 → 1 坐） */
function sitDown(k, c, now, { crack = 0.12, wei = true, wx = 312, weiSit = 1, walk = 0, look = 1, reach = 0, stop = 0.5, hot = 0 } = {}) {
  kitchen(k, now, { night: 0.3, crack });
  chair(k, 64, 760, 680, -1); table(k, 190, 760);
  dadSit(k, c, DAD[0], DAD[1], { reach, stop });
  const h = dadHand(DAD[0], DAD[1], reach); if (reach > 0.4) coffee(k, h[0], h[1] + 18, hot, now); else coffee(k, 138, 654, hot, now);
  if (wei) { chair(k, 316, 760, 694, 1); weiL(k, c, wx, lerp(760, 724, weiSit), { sit: weiSit, look, walk }); }
}

export const { film: CH7, beats: BEATS7 } = chapter([
  [
    { at: { zh: '那辆车的冷气坏了一半', en: 'Half the air conditioning on that bus' }, dur: 4, view: [40, 520, 330, 230], draw(k, c, s, now) {
      road(k, now, { day: 1, cam: 40 + s * 40 }); van(k, c, 110, 722, { roll: -s * 3, rider: 1 });
      k.glow(130, 614, 70, 0.55 * ramp(s, 0.4, 1.4), '150,215,255');
      k.glow(250, 610, 90, 0.5 * ramp(s, 1.4, 2.4), '255,140,70');
      for (let i = 0; i < 4; i++) { const q = (now * 0.6 + i / 4) % 1; k.fade(Math.sin(q * Math.PI) * 0.6 * ramp(s, 1.4, 2.4), () => k.shape(() => { const x = 196 + i * 40, y = 578 - q * 40; k.g.moveTo(x, y); k.g.quadraticCurveTo(x + 7, y - 8, x, y - 16); k.g.quadraticCurveTo(x - 7, y - 24, x, y - 32); }, null, '#ffb27a', 2.4)); }
    } },
    { at: { zh: '而且他不出门了', en: 'And he had stopped going out' }, dur: 4, view: [0, 470, 300, 300], draw: (k, c, s, now) => { kitchen(k, now, { dawn: 1 }); chair(k, 64, 760, 680, -1); table(k, 190, 760); const reach = 0.85 * (ramp(s, 0.5, 1.1) - ramp(s, 1.6, 2.2) + ramp(s, 2.6, 3.2) - ramp(s, 3.4, 3.9)); dadSit(k, c, DAD[0], DAD[1], { reach, stop: 0, look: 0.5 }); const h = dadHand(DAD[0], DAD[1], reach); if (reach > 0.4) coffee(k, h[0], h[1] + 18, 1, now); else coffee(k, 138, 654, 1, now); } },
    { at: { zh: '停着一排旧车', en: 'a row of old cars on it' }, dur: 4, view: [0, 520, 390, 240], draw: (k, c, s, now) => lot(k, now, 0, () => { oldCar(k, 250, 706, '#7a8aa0'); oldCar(k, 420, 706, '#a0705a'); oldCar(k, 590, 706, '#8a9a6a'); const x = lerp(40, 160, ease(s / 2.6)); c.wei(x, 744, { look: 1, walk: go(s, 0, 2.6), hug: 0.6 }); eggs(k, x + 8, 680); }) },
    { at: { zh: '左边车门上有一道刮痕', en: 'There was a scratch along the left-hand door' }, dur: 4, view: [40, 560, 300, 200], draw: (k, c, s, now) => lot(k, now, 610, () => {
      oldCar(k, 590, 706, '#8a9a6a'); van(k, c, 760, 698, { old: 0.15, driver: 0, rider: 0 });
      const g = ramp(s, 1.4, 2.6); k.glow(850, 646, 50, 0.5 * g, '255,255,255'); k.line([[834, 642], [846, 650], [852, 645], [866, 654]], '#6f6a66', 2.6);
      const x = lerp(560, 680, ease(s / 1.6)); c.wei(x, 744, { look: 1, walk: go(s, 0, 1.6), hug: 0.6 }); eggs(k, x + 8, 680);
    }) },
    { at: { zh: '车窗上贴着一块硬纸板', en: 'In the window there was a piece of cardboard' }, dur: 3.5, view: [190, 530, 190, 140], draw: (k, c, s, now) => lot(k, now, 610, () => { van(k, c, 760, 698, { old: 0.15, driver: 0, rider: 0 }); k.line([[834, 642], [846, 650], [852, 645], [866, 654]], '#6f6a66', 2.6); cardboard(k, 899, 591, ramp(s, 0.2, 1), ramp(s, 1.4, 2.4)); }) },
    { at: { zh: '她把十个鸡蛋抱回家', en: 'She carried ten eggs home' }, dur: 4, view: [80, 520, 230, 240], draw: (k, c, s, now) => { road(k, now, { day: 0.9, cam: 300 - s * 40 }); weiL(k, c, 195, 744, { look: 1, walk: s * 0.6, hug: 0.6 }); eggs(k, 187, 680); } },
    { at: { zh: '姑姑的筷子停了一下', en: 'Her aunt’s chopsticks stopped' }, dur: 4, view: [30, 560, 330, 200], draw(k, c, s) {
      const { box, shape, line, dot, g } = k; box(-300, -100, 1000, 1100, '#2f6670'); box(-300, 580, 1000, 600, '#8d6a52');
      shape(() => g.ellipse(195, 630, 56, 15, 0, 0, 7), '#fbf5ea'); for (const [x, y] of [[176, 624], [200, 620], [214, 630], [188, 632]]) box(x - 9, y - 5, 18, 10, '#f0c24a', 3);
      for (const x of [70, 320]) { shape(() => g.ellipse(x, 700, 42, 12, 0, 0, 7), '#fbf5ea'); shape(() => g.ellipse(x, 694, 32, 7, 0, 0, 7), '#ffffff'); }
      box(60, 686, 22, 11, '#f0c24a', 3); // 爸爸夹到她碗里的那一块
      const out = ease(s / 0.9), dx = lerp(80, 40, out), dy = lerp(680, 520, out); line([[-60, 420], [dx - 30, dy - 60]], '#5f86a8', 24); dot(dx - 26, dy - 56, 11, '#d49c74'); line([[dx - 22, dy - 60], [dx + 4, dy - 4]], '#3a2018', 3); line([[dx - 18, dy - 62], [dx + 10, dy - 6]], '#3a2018', 3);
      const t = s < 1.1 ? ramp(s, 0.2, 1.1) * 0.5 : s < 2.5 ? 0.5 : 0.5 + 0.5 * ramp(s, 2.5, 3.4), tx = lerp(318, 228, t), ty = lerp(688, 628, t) - Math.sin(t * Math.PI) * 20;
      line([[460, 820], [tx + 52, ty + 52]], '#3f8a8c', 26); dot(tx + 46, ty + 46, 11, SKIN); line([[tx + 46, ty + 40], [tx, ty]], '#3a2018', 3); line([[tx + 50, ty + 44], [tx + 6, ty + 4]], '#3a2018', 3);
    } },
  ],
  [
    { at: { zh: '店里的女人站在梯子上', en: 'The woman in the shop was standing on a stepladder' }, dur: 3.5, view: [40, 380, 330, 380], draw: (k, c, s, now) => shopLamp(k, c, now, 0, () => { ladder(k, 170, 722, 600); keeperUp(k, c, 170, 600, { hand: [LAMP[0] + 6, LAMP[1] + 26] }); bulb(k, LAMP[0], LAMP[1], { rot: Math.sin(s * 5) * 0.1 * ramp(s, 1.2, 2) }); weiL(k, c, lerp(440, 330, ease(s / 2)), 740, { look: 1, walk: go(s, 0, 2) }); }) },
    { at: { zh: '林未扶住梯子', en: 'Wei held the ladder' }, dur: 6, view: [40, 380, 330, 380], hand: { hint: { zh: '扶住梯子', en: 'Hold the ladder' }, dur: 6, from: [330, 650], to: [220, 650] }, draw: (k, c, s, now) => bulbSwap(k, c, s, now) },
    { at: { zh: '林未一只手拿着旧灯泡', en: 'Wei had the old bulb in one hand' }, dur: 3.4, view: SHEET, draw: (k, c, s) => {
      const t = part(s, 0.6, 3.2), half = t < 0.5, q = half ? t * 2 : t * 2 - 1; sheet(k); bulb(k, 52, 488, { rot: 1.2, z: 0.9 }); k.dot(70, 508, 10, SKIN);
      if (t <= 0) pencil(k, lerp(300, 110, ease(s / 0.6)), lerp(492, 392, ease(s / 0.6))); else pencil(k, lerp(110, 290, q) + Math.sin(s * 9) * 6, (half ? 392 : 436) + Math.sin(s * 23) * 6);
    }, ink: (s) => ({ t: T.lie, n: part(s, 0.6, 3.2), sink: 0, y: 404, size: 0.8 }) },
    { at: { zh: '字沉下去了。', en: 'The words sank.' }, dur: 3.5, view: SHEET, draw: (k, c, s) => { sheet(k); bulb(k, 52, 488, { rot: 1.2, z: 0.9 }); k.dot(70, 508, 10, SKIN); pencil(k, 300, lerp(450, 500, ease(s))); for (const i of [0, 1, 2]) { const q = part(s, 0.6 + i * 0.4, 2.4 + i * 0.4); if (q > 0 && q < 1) k.fade(1 - q, () => k.shape(() => k.g.ellipse(195, 410, 20 + q * 118, 6 + q * 40, 0, 0, 7), null, '#b9c6d8', 3)); } }, ink: (s) => ({ t: T.lie, n: 1, sink: ramp(s, 0.4, 3), y: 404, size: 0.8 }) },
    { at: { zh: '一扇漆成红色的门', en: 'a door painted red' }, dur: 4, view: [40, 330, 330, 430], draw: (k, c, s, now) => shopAt(k, c, now, () => {
      k.box(444, 360, 140, 240, '#3a271f'); redDoor(k, 460, 592, { hot: 0.5 * ramp(s, 2.6, 3.2), now });
      keeperUp(k, c, lerp(330, 380, ease(s / 1.6)), 724, { look: 1 });
      const reach = ramp(s, 1.8, 2.5) * (1 - ramp(s, 2.6, 2.85)); weiL(k, c, lerp(640, 532, ease(s / 1.7)), 740, { look: 1, walk: go(s, 0, 1.7), arm: reach, up: 2.6 * reach });
    }) },
    { at: { zh: '门把是热的。', en: 'The handle was hot.' }, dur: 3, view: [60, 380, 290, 300], draw: (k, c, s, now) => { knob(k, now, ramp(s, 0, 1)); const hx = 330 + Math.sin(now * 3) * 3, hy = 650 - 10 * ramp(s, 0, 0.6); k.line([[520, 900], [hx + 10, hy + 12]], '#f6bd3b', 26); k.dot(hx, hy, 13, SKIN); } },
  ],
  [
    { at: { zh: '门后面坐满了人', en: 'On the other side of the door' }, dur: 4, view: [0, 470, 390, 310], draw: (k, c, s, now) => hall(k, c, now, { lit: 0, stand: 1, wx: lerp(470, 400, ease(s / 2)), wei: { walk: go(s, 0, 2), look: -1 } }) },
    { at: { zh: '林未在最后一排找到一个空位', en: 'Wei found a gap in the very last row' }, dur: 4, view: BACK, draw: (k, c, s, now) => { const sit = s > 2.2; hall(k, c, now, { lit: 0, stand: sit ? 0 : 1, wx: sit ? 290 : lerp(400, 290, ease(s / 2)), wei: sit ? {} : { walk: go(s, 0, 2), look: -1 } }); } },
    { at: { zh: '最前面很远的地方', en: 'A long way off, at the very front' }, dur: 4, view: [110, 410, 170, 140], draw: (k, c, s, now) => hall(k, c, now, { lit: ramp(s, 0.4, 2.6) }) },
    { at: { zh: '前面有一个人站起来', en: 'Somebody near the front had stood up' }, dur: 4, view: [40, 420, 300, 200], draw: (k, c, s, now) => hall(k, c, now, { rise: ramp(s, 0.4, 1.8) }) },
    { at: { zh: '故事里有一个很有钱的老人', en: 'In the story there was a rich old man' }, dur: 4.5, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: ramp(s, 0, 1), shadow: () => { oldHouse(k, now, HOUSE[0], HOUSE[1], { a: ramp(s, 0.3, 1.5), door: Math.sin(Math.PI * part(s, 2.6, 4.2)) }); shade(k, 96, HOUSE[1], 1.05, { kind: 'father', robe: 0.7, a: ramp(s, 1, 2) }); } }) },
    { at: { zh: '忽然之间，一场大火', en: 'And suddenly the whole house is set ablaze' }, dur: 4, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: 1, shadow: () => oldHouse(k, now, HOUSE[0], HOUSE[1], { fire: ramp(s, 0.3, 2.6) }) }) },
    { at: { zh: '只是在那里跑来跑去', en: 'Instead they just run this way and that' }, dur: 4, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: 1, shadow: () => play(k, now, { kids: 5, dad: 1, call: 1, look: 0 }) }) },
  ],
  [
    { at: { zh: '我全都放在宅子大门外面', en: 'I have put them all outside the door' }, dur: 3.5, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: 1, shadow: () => play(k, now, { kids: 5, dad: 1, call: 1, look: s > 1.6 ? 1 : 0, arms: 'hold' }) }) },
    { at: { zh: '「外面根本没有。」林未说', en: '“There aren’t any,” said Wei' }, dur: 3, view: BACK, draw: (k, c, s, now) => hall(k, c, now, { story: 1, say: ramp(s, 0.3, 0.8), wei: { look: 1.3 }, shadow: () => play(k, now, { kids: 5, dad: 1, look: 1, arms: 'hold' }) }) },
    { at: { zh: '孩子们一听就冲出来了', en: 'The children shot out the moment they heard' }, dur: 4, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: 1, shadow: () => {
      oldHouse(k, now, HOUSE[0], HOUSE[1], { fire: 1 }); shade(k, 84, HOUSE[1], 1.05, { kind: 'father', arms: 'out' });
      for (let i = 0; i < 5; i++) { const t = ease(part(s, 0.1 + i * 0.25, 1.9 + i * 0.25)), x0 = HOUSE[0] - 60 + i * 26, x = t < 0.4 ? lerp(x0, HOUSE[0] - 58, t / 0.4) : lerp(HOUSE[0] - 58, 196 - i * 18, (t - 0.4) / 0.6); shade(k, x + Math.sin(now * 9 + i) * 2 * (t > 0 && t < 1 ? 1 : 0), HOUSE[1] - (t > 0 && t < 1 ? Math.abs(Math.sin(now * 8 + i)) * 4 : 0), 0.55, { kind: 'young', walk: t > 0 && t < 1 ? now + i : 0, dir: -1 }); }
    } }) },
    { at: { zh: '孩子们全部平平安安出来了', en: 'All the children got out safe and sound' }, dur: 4, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: 1, shadow: () => {
      oldHouse(k, now, 300, HOUSE[1], { fire: 1, a: 0.6 }); k.line([[10, 452], [210, 440]], 'rgba(64,40,32,.35)', 5); k.line([[120, 470], [100, 430]], 'rgba(64,40,32,.35)', 5);
      shade(k, 110, HOUSE[1], 1.05, { kind: 'father', sit: ramp(s, 0.2, 0.8) > 0.5 ? 1 : 0 });
      [[60, 1], [84, 1], [150, -1], [174, -1], [198, -1]].forEach(([x, d], i) => { const t = ease(part(s, 0.2 + i * 0.15, 1.8 + i * 0.15)); shade(k, lerp(196 - i * 18, x, t), HOUSE[1], 0.55, { kind: 'young', dir: d, walk: t > 0 && t < 1 ? now + i : 0, arms: t >= 1 ? 'hold' : 'down' }); });
    } }) },
    { at: { zh: '每人一辆快如疾风的牛车', en: 'ox carts, and only ox carts' }, dur: 5, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: 1, shadow: () => {
      shade(k, 40, HOUSE[1], 1.05, { kind: 'father', sit: 1 });
      [[110, '#c0503a'], [210, '#c88a2a'], [310, '#a04a6a']].forEach(([x, col], i) => { const t = ease(part(s, 0.3 + i * 0.5, 1.8 + i * 0.5)); k.fade(0.85, () => oxCart(k, lerp(x + 320, x, t), HOUSE[1], 0.62, { run: t > 0 && t < 1 ? 1 : 0, now, col })); shade(k, x + 46, HOUSE[1], 0.55, { kind: 'young', dir: -1, arms: t >= 1 ? 'hold' : 'down' }); });
    } }) },
    { at: { zh: '前面那个叫舍利弗的人站了起来', en: 'The man called Shariputra stood up' }, dur: 3.5, view: [40, 420, 300, 200], draw: (k, c, s, now) => hall(k, c, now, { story: 0.3, rise: ramp(s, 0.4, 1.8) }) },
    { at: { zh: '林未把手举起来', en: 'Wei put her hand up' }, dur: 3, view: [150, 520, 240, 260], draw: (k, c, s, now) => hall(k, c, now, { story: 0.3, rise: 1, wei: { arm: ramp(s, 0.3, 1.2), up: 2.4 * ramp(s, 0.3, 1.2) } }) },
    { at: { zh: '林未的手慢慢放下来', en: 'Wei’s hand came slowly down' }, dur: 4, view: [150, 520, 240, 260], draw: (k, c, s, now) => { const d = ramp(s, 0.4, 3.6); hall(k, c, now, { story: 0.3, rise: 1, wei: { arm: 1 - d, up: 2.4 * (1 - d) } }); } },
  ],
  [
    { at: { zh: '三界就像一座屋顶腐朽', en: 'The three worlds' }, dur: 4, view: SKY, draw: (k, c, s, now) => hall(k, c, now, { story: ramp(s, 0, 1), shadow: () => oldHouse(k, now, 195, HOUSE[1], { fire: 0.55 * ramp(s, 1.2, 3), a: ramp(s, 0.2, 1.4) }) }) },
    { at: { zh: '老房子。林未看了看四周', en: 'A run-down house. Wei looked around her' }, dur: 3.5, view: BACK, draw: (k, c, s, now) => hall(k, c, now, { story: 1, wei: { look: Math.sin(Math.PI * 2 * part(s, 0.3, 3)) * 1.6 }, shadow: () => oldHouse(k, now, 195, HOUSE[1], { fire: 0.55 }) }) },
    { at: { zh: '不是故事里那一间', en: 'The house he meant wasn’t the one in the story' }, dur: 5, view: [0, 290, 390, 490], draw: (k, c, s, now) => { const t = ease(part(s, 0.3, 4)); hall(k, c, now, { story: 1 - 0.6 * t, shadow: () => oldHouse(k, now, 195, lerp(HOUSE[1], 790, t), { fire: 0.55, z: lerp(1, 3.2, t), a: lerp(1, 0.6, t) }) }); } },
    { at: { zh: '林未想起阿嬷最后两个月', en: 'Wei thought of Ah Ma in those last two months' }, dur: 6, view: [0, 430, 390, 330], draw(k, c, s) {
      corridor(k); const stops = [[1, 1.6], [2.6, 3.2], [4.2, 4.8]], walkT = Math.min(s, 1) + cl01(s - 1.6, 1) + cl01(s - 3.2, 1) + cl01(s - 4.8, 0.8), x = 50 + walkT * 72, held = stops.some(([a, b]) => s > a && s < b);
      c.ahma(x, 702, { walk: held ? 0 : s, look: 1, nod: held ? 0.5 : 0.2 }); if (held) { k.line([[x + 14, 618], [x + 30, 606], [x + 34, 586]], '#b55a7a', 10); k.dot(x + 34, 584, 5, SKIN); }
      k.box(120, 690, 120, 10, '#a8785a', 3); for (const a of [128, 228]) k.box(a, 700, 6, 60, '#8f6348');
      k.box(140, 680, 60, 10, '#fbf7ee', 2); k.box(76, 714, 44, 8, '#a8785a', 3); for (const a of [80, 110]) k.box(a, 722, 6, 38, '#8f6348'); c.wei(96, 744, { sit: 1, look: held ? 1.4 : 0.6 });
      k.box(-300, -100, 1000, 1100, 'rgba(70,50,40,.18)');
    } },
    { at: { zh: '她低头看手上的旧灯泡', en: 'She looked down at the bulb in her hand' }, dur: 3, view: [90, 430, 210, 230], draw(k) {
      k.box(-300, -100, 1000, 1100, '#6a5040'); k.box(-300, 640, 1000, 600, '#f6bd3b'); k.box(-300, 700, 1000, 600, '#2f3b63');
      for (const sx of [-1, 1]) { k.line([[195 + sx * 150, 760], [195 + sx * 40, 590]], '#f6bd3b', 30); k.dot(195 + sx * 30, 580, 14, SKIN); }
      bulb(k, 195, 596, { z: 2.4, rot: Math.PI });
    } },
    { at: { zh: '她站起来，从最后一排走出去', en: 'She got up and walked out from the very last row' }, dur: 4, view: [150, 540, 240, 240], draw: (k, c, s, now) => { const up = s > 0.7; hall(k, c, now, { story: 0.3, rise: 1, stand: up ? 1 : 0, wx: up ? lerp(290, 410, ease((s - 0.8) / 3)) : 290, wei: up ? { walk: go(s, 0.8, 3.8) } : {} }); } },
  ],
  [
    { at: { zh: '柜台上的灯很亮', en: 'The light over the counter was very bright' }, dur: 4.5, view: SHEET, hand: { rub: 0 }, draw: (k, c, s) => { const t = part(s, 0.2, 4); sheet(k, { gray: t }); k.glow(195, 240, 260, 0.45, '255,226,150'); k.fade(1 - ramp(s, 4, 4.5), () => pencil(k, 195 + Math.sin(s * 8) * 110, lerp(310, 486, t))); }, ink: (s) => ({ t: T.lie, n: 1, a: part(s, 1.3, 3), sink: 0, y: 404, color: GRAY, size: 0.8 }) },
    { at: { zh: '她把纸折成很小的一块', en: 'She folded the paper up very small' }, dur: 4, view: [40, 320, 310, 420], draw(k, c, s) {
      const { box, line, shape, g } = k; box(-300, -100, 1000, 1100, '#6b4632'); for (let y = -40; y < 900; y += 78) line([[-300, y], [700, y + 12]], '#5d3b2a', 3); k.glow(195, 330, 360, 0.3);
      const sx = 1 - 0.5 * ramp(s, 0.3, 0.9) - 0.25 * ramp(s, 1.5, 2), sy = 1 - 0.5 * ramp(s, 0.9, 1.5) - 0.25 * ramp(s, 2, 2.5), y = lerp(430, 652, ramp(s, 2.8, 3.7));
      k.at(195, y, () => { g.rotate(-0.04); box(-146 * sx, -115 * sy, 292 * sx, 230 * sy, '#efeae0', 3); for (let i = 0; i < 4; i++) line([[-120 * sx, (-80 + i * 50) * sy], [120 * sx, (-84 + i * 50) * sy]], '#b8bcc4', 8 * sy); });
      box(-300, 650, 1000, 600, '#2f3b63'); k.line([[228, 668], [244, 650]], '#5a5c66', 4); // 口袋里那一截笔芯
      shape(() => { g.moveTo(90, 650); g.quadraticCurveTo(195, 690, 300, 650); g.lineTo(300, 900); g.lineTo(90, 900); g.closePath(); }, '#3a4a78'); line([[90, 650], [195, 690], [300, 650]], '#c9a44a', 2);
    } },
    { at: { zh: '「那个。」女人伸出手', en: '“That,” said the woman, holding out her hand' }, dur: 3, view: [40, 420, 330, 330], draw: (k, c, s, now) => shopLamp(k, c, now, 1, () => { bulb(k, LAMP[0], LAMP[1], { lit: 1 }); keeperLeft(k, c, 330, 724, ramp(s, 0.4, 1.4)); c.wei(190, 740, { look: 1 }); const h = weiHand(190, 740); bulb(k, h[0], h[1] - 28, { z: 0.6 }); }) },
    { at: { zh: '她把灯泡交出去', en: 'She gave it back' }, dur: 4.5, view: [40, 420, 330, 330], draw: (k, c, s, now) => shopLamp(k, c, now, 1, () => {
      bulb(k, LAMP[0], LAMP[1], { lit: 1 }); keeperLeft(k, c, 330, 724, 1);
      const arm = ramp(s, 1.6, 2.4) * (1 - ramp(s, 3.4, 4.2)), down = 0.6 * ramp(s, 0.2, 0.8) * (1 - ramp(s, 1.2, 1.8)), h = weiHand(190, 740, arm, 0.8 * arm), give = ramp(s, 2.6, 3.2);
      c.wei(190, 740, { look: 1, arm, up: 0.8 * arm, down }); bulb(k, lerp(h[0], 244, give), lerp(h[1] - 28, 590, give), { z: 0.6 });
    }) },
  ],
  [
    { at: { zh: '爸爸坐在厨房，咖啡乌早就冷了', en: 'His coffee had gone cold long ago' }, dur: 3.5, view: [0, 430, 430, 330], draw: (k, c, s, now) => sitDown(k, c, now, { wei: false, stop: 0.3 + 0.5 * ramp(s, 0.4, 1.8), crack: 0.25 }) },
    { at: { zh: '林未在他对面坐下来', en: 'Wei sat down opposite him' }, dur: 3.5, view: [0, 430, 430, 330], draw: (k, c, s, now) => { const sit = ramp(s, 1.9, 2.5); sitDown(k, c, now, { crack: 0.25, stop: 0.8, wx: lerp(470, 312, ease(s / 1.8)), walk: go(s, 0, 1.8), weiSit: sit }); } },
    { at: { zh: '灯转绿了', en: 'The lights went green' }, dur: 4.5, view: [0, 410, 390, 330], draw(k, c, s, now) {
      road(k, now, { day: 0.85, cam: 60 }); signal(k, 34, 470, ramp(s, 0.3, 0.6)); oldCar(k, 432, 722, '#a0705a', 0); van(k, c, 120, 722, { driver: 1, rider: 0 });
      for (const [x, i] of [[198, 0], [222, 1], [248, 2], [272, 3], [298, 4]]) k.dot(x, 620 + Math.abs(Math.sin(now * 3 + i)) * -4, 8, ['#e8b04a', '#d7483c', '#3b56a0', '#5d8a40', '#b55a7a'][i]);
      rings(k, 384, 650, now, ramp(s, 1.2, 1.8), 34, '#fff3c4');
    } },
    { at: { zh: '阿嬷房间的门缝开大了一点', en: 'The crack in Ah Ma’s door got a little wider' }, dur: 3.5, view: [140, 430, 300, 330], draw: (k, c, s, now) => sitDown(k, c, now, { crack: 0.25 + 0.4 * Math.sin(Math.PI * part(s, 0.4, 2.8)), stop: 0.8, look: 1 + 0.6 * ramp(s, 0.6, 1.2) * (1 - ramp(s, 2.4, 3)) }) },
    { at: { zh: '她把数学簿拿过来', en: 'She fetched her maths book' }, dur: 3, view: [30, 300, 330, 440], hand: { hint: { zh: '把数学簿推过去', en: 'Push the maths book across' }, dur: 3, from: [195, 700], to: [195, 520] }, draw(k, c, s) {
      const { box, line, dot, g } = k; box(-300, -100, 1000, 1100, '#8f6348'); for (let y = -60; y < 900; y += 70) line([[-300, y], [700, y + 10]], '#7d5640', 3);
      line([[40, -100], [118, 316]], '#5f86a8', 30); dot(124, 330, 14, '#d49c74'); line([[350, -100], [272, 316]], '#5f86a8', 30); dot(266, 330, 14, '#d49c74');
      dot(330, 400, 22, '#fbf5ea'); dot(330, 400, 16, '#3a2018');
      const y = lerp(650, 480, ease(part(s, 0.2, 2.6)));
      k.at(195, y, () => { g.rotate(-0.04); box(-128, -86, 260, 180, 'rgba(0,0,0,.2)', 4); box(-134, -94, 134, 180, '#fbf7ee', 3); box(0, -94, 134, 180, '#f7f3ea', 3); for (let i = 0; i < 7; i++) { line([[-124, -70 + i * 22], [-10, -70 + i * 22]], '#dbe4ef', 1.4); line([[10, -70 + i * 22], [124, -70 + i * 22]], '#dbe4ef', 1.4); } for (let i = 0; i < 4; i++) line([[-112, -66 + i * 30], [-50 + (i % 2) * 20, -68 + i * 30]], '#3b56a0', 2.4); line([[0, -94], [0, 86]], '#d9d0bd', 3); });
      for (const sx of [-1, 1]) { const hx = 195 + sx * 80, hy = y + 104; line([[195 + sx * 130, 900], [hx, hy + 16]], '#f6bd3b', 26); dot(hx, hy, 13, SKIN); }
    } },
    { at: { zh: '爸爸拿起铅笔', en: 'Dad picked up the pencil' }, dur: 8, view: [40, 280, 310, 420], draw: (k, c, s) => { const t = s < 5.2 ? 0.8 * part(s, 0.3, 5.2) : s < 6.6 ? 0.8 + 0.1 * part(s, 5.2, 6.6) : 0.9 + 0.1 * part(s, 6.6, 7.6); const tip = route(k, t); pencil(k, tip[0], tip[1]); } },
    { at: { zh: '最开始画的那一段', en: 'The first bit he had drawn' }, dur: 4, view: [40, 280, 310, 420], draw: (k, c, s) => { route(k, 1, ramp(s, 0.3, 3.6)); pencil(k, 318, 360); } },
  ],
]);
/** 走了多少（停下来的那几段不算），最多 m */
function cl01(x, m) { return Math.max(0, Math.min(m, x)); }
