// 从 door-80-app src/film/ch9/index.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { room } from '../ch1/kitchen.js';
import { echo, keeperUp, phone, receiver, supper, windowWall } from '../ch4/props.js';
import { person } from '../ch5/props.js';
import { aunt } from '../ch6/people.js';
import { chair, lane } from '../ch6/places.js';
import { chapter, go, part } from '../shots.js';
import { drawer, ease, lerp, pencil, ramp, road, sheet, van } from '../props.js';
import { archer, driver } from './people.js';
import { FLOOR, ROUTE, cab, chariot, clockFace, horns, ironBox, kin, kitchenWindow, kuru, laneAhead, mapPage, schoolGate, seaside, shopWall, streetAhead, tableTop, whiteHorses } from './places.js';

// 第九章《不敢开的车》。驾车的人（黑天）只画背光的剪影和握缰绳的手，不画脸、不画神迹；战场只有两边的人影和旗子，不打仗。
// 阿周那捡起弓就到这里为止，林未退出门。最后一节街尾那面墙只在最后一段出现。怎么写见 ../shots.js
const SHEET = [36, 270, 330, 260];
const T = { no: { zh: '不知道结果，\n就不应该做', en: 'If you don’t know how it\nwill turn out, you shouldn’t do it' } };
const GRAY = '#fdfdfd';
const INK = { y: 404, size: 0.72 };
const MIN0 = -1.571 + 6.283 * (10 / 60); // 长针：十分

/** 门后：平地、四匹白马、车。drv / arj 车上两个人；wei 站在车轮旁边的林未；sit 林未抱膝坐在车轮下 */
const CX = 225, GY = 720, FY = GY - FLOOR, SUN = [171, 452];
function field(k, c, now, { sun = SUN, drv = {}, arj = {}, wei = null, sit = null, back = 0, glow = 0 } = {}) {
  kuru(k, now, { sun });
  if (glow) k.glow(SUN[0], SUN[1], 170, glow, '255,236,190');
  k.shape(() => k.g.ellipse(CX + 40 + (CX + 40 - sun[0]) * 0.35, GY + 2, 92, 8, 0, 0, 7), 'rgba(80,56,40,.22)'); // 车轮的影子跟着太阳走
  whiteHorses(k, CX, GY, now);
  chariot(k, CX, GY, () => { driver(k, CX - 50, FY, { reins: [52, 616], ...drv }); archer(k, CX + 42, FY, { now, ...arj }); });
  if (back) { k.box(400, 480, 90, 260, '#fff2c8'); k.glow(445, 610, 160, 0.7 * back, '255,238,190'); }
  if (wei) c.wei(wei.x ?? 368, wei.y ?? 740, { look: -1, ...wei });
  if (sit) c.wei(370, 764, { sit: 1, floor: 1, hug: 1, look: -1, ...sit });
}
const WIDE = [0, 380, 390, 360], WHEEL = [215, 520, 190, 240], ARJ = [185, 410, 180, 230], DRV = [95, 400, 240, 240];
const SIT = { bow: 'none', sit: 1, down: 1 };

/** 厨房窗口外：后巷里的校车，驾驶座上有人 */
const out = (k, c) => () => van(k, c, 128, 604, { z: 0.6, driver: 1, rider: 0 });
/** 林未站在窗前，背对我们 */
const weiBack = (k, c, x, y) => { c.wei(x, y, { look: 0 }); k.dot(x, y - 125, 16, '#1c1730'); };
/** 晚上的后巷，校车停着，屋里厨房的窗亮着 */
function nightLane(k, now) { lane(k, now, { dusk: 1 }); k.box(-300, -100, 1000, 1100, 'rgba(10,10,30,.45)'); k.box(300, 430, 64, 52, '#ffd792', 3); k.glow(332, 456, 90, 0.5); }
/** 纸翻过来：f 0 正面（涂过铅笔，灰的）→ 1 背面（空白） */
function flipSheet(k, f) {
  const { g, box, line, at } = k, sx = Math.cos(Math.PI * Math.min(1, f));
  box(-60, -60, 560, 960, '#6b4632'); for (let y = -40; y < 840; y += 78) line([[-60, y], [500, y + 12]], '#5d3b2a', 3); k.glow(195, 330, 360, 0.3);
  at(195, 400, () => { g.rotate(-0.035); g.scale(Math.max(0.02, Math.abs(sx)), 1); box(-142, -110, 292, 230, 'rgba(0,0,0,.22)', 4); box(-146, -118, 292, 230, sx > 0 ? '#7a7e88' : '#fbf7ee', 4); });
}
/** 晚上的厨房，三个人在桌子边：姑姑（左）、林未、爸爸（右） */
function kitchenNight(k, c, now, { dad = 0, au = 1 } = {}) {
  room(k, now, { off: true, night: 0.4, noCal: true }); k.glow(195, 470, 260, 0.35, '255,206,120');
  aunt(k, 84, 704, { look: au });
  c.wei(196, 712, { sit: 1, look: dad < 0 ? 0.8 : -0.8 * au });
  c.dad(306, 716, { turn: 1, cup: 0, sit: 1, look: dad });
  k.box(10, 636, 370, 14, '#8f6348', 4); k.box(18, 650, 354, 100, '#a8785a', 3);
  k.box(60, 624, 60, 12, '#3b56a0', 2); k.box(150, 626, 54, 10, '#fbf7ee', 1); k.shape(() => k.g.ellipse(260, 630, 26, 8, 0, 0, 7), '#e9dccb'); for (const a of [-10, -2, 8]) k.dot(260 + a, 626, 3.5, '#d9a55a');
}
/** 路画到哪里，笔尖就在哪里 */
function tip(route) { const n = route * (ROUTE.length - 1), i = Math.min(ROUTE.length - 2, Math.floor(n)), q = n - i; return [lerp(ROUTE[i][0], ROUTE[i + 1][0], q), lerp(ROUTE[i][1], ROUTE[i + 1][1], q)]; }
const MAP = [190, 370, 180, 220];
/** 同学：白上衣、蓝裤子 */
const kid = (k, x, s) => person(k, x, 730, { z: 0.6, flip: -1, body: '#f4f4f0', legs: '#2b3f73', walk: s });

export const { film: CH9, beats: BEATS9 } = chapter([
  [
    { at: { zh: '铁盒子里没有身份证', en: 'The identity card wasn’t in the tin box' }, dur: 3.5, view: [40, 420, 310, 300], draw: (k, c, s) => ironBox(k, 195, 600, { dig: s < 3 ? s : 3 }) },
    { at: { zh: '盒子里只剩一张过期的巴士月票', en: 'All that was left in the box was an old bus pass' }, dur: 3.8, view: [30, 420, 330, 320], draw: (k, c, s) => ironBox(k, 195, 600, { items: part(s, 0.3, 3.3) }) },
    { at: { zh: '可是第二天，学校先打电话来了', en: 'But the next day, the school rang first' }, dur: 3, view: [20, 430, 370, 320], draw: (k, c, s) => { windowWall(k, () => k.box(100, 440, 190, 180, '#2a2430')); phone(k, 195, 606, { ring: s > 0.4 ? s : 0 }); } },
  ],
  [
    { at: { zh: '车没有卖掉。来看车的人有三个', en: 'Three people had come to look at it' }, dur: 6, view: [0, 460, 390, 290], draw(k, c, s, now) {
      lane(k, now, { dusk: 0 }); van(k, c, 90, 722, { rider: 0, driver: 0, old: 0.25 }); k.line([[200, 668], [256, 676]], '#8a8f99', 3);
      ['#8a5a6a', '#5a7a6a', '#6a6a9a'].forEach((body, i) => { const t = part(s, i * 1.9, i * 1.9 + 1.9), last = i === 2; if (t <= 0 || (t >= 1 && !last)) return; k.fade(last ? Math.min(1, t * 5) : Math.min(1, Math.sin(Math.PI * t) * 2.5), () => person(k, 350, 740, { z: 0.82, flip: -1, body, arm: i === 0 ? 0.5 + 0.4 * Math.sin(s * 14) : i === 1 ? ramp(s, 2.3, 2.9) : 0 })); });
    } },
    { at: { zh: '声音大到林未在厨房都听得见', en: 'so loudly that Wei could hear her from the kitchen' }, dur: 3.5, view: [0, 440, 390, 320], draw(k, c, s, now) {
      supper(k, now); k.box(14, 598, 92, 12, '#8f6348', 3); k.box(22, 610, 76, 130, '#7b5a45'); phone(k, 60, 598, { off: 1 });
      const r = lerp(0.35, 1, ramp(s, 0.3, 1.2)), hx = 150 + 36 + r * 38, hy = 740 - 82 - r * 42;
      c.dad(150, 740, { turn: 1, cup: 0, reach: r, look: -0.6 * ramp(s, 0.3, 1.2) }); receiver(k, hx + 6, hy - 8, [60, 588], -1.2); echo(k, hx + 30, hy - 14, s, ramp(s, 0.6, 1.2));
      c.wei(336, 744, { look: -1 });
    } },
    { at: { zh: '他把校车从街口开回后巷', en: 'he drove the bus back from the end of the road' }, dur: 5, view: [0, 470, 390, 280], draw: (k, c, s, now) => { const t = ease(s / 4.6); road(k, now, { day: 0, cam: 170 * t }); van(k, c, 150, 722, { roll: -6 * t, lights: 1, driver: 1, rider: 0 }); } },
    { at: { zh: '林未在厨房的窗口看', en: 'Wei watched from the kitchen window' }, dur: 4, view: [20, 400, 350, 300], draw: (k, c, s, now) => cab(k, now, { out: () => laneAhead(k, now), reach: 0.7 * Math.sin(Math.PI * part(s, 1, 3)), dim: 0.1 }) },
    { at: { zh: '蚊子在窗口排队', en: 'The mosquitoes were queuing up' }, dur: 3.5, view: [40, 400, 310, 360], draw: (k, c, s, now) => { kitchenWindow(k, now, { mosq: ramp(s, 0.3, 1.5), outside: out(k, c) }); weiBack(k, c, 216, 752); } },
    { at: { zh: '窗口很小，两个人站', en: 'It was a small window' }, dur: 3.5, view: [40, 400, 310, 360], draw: (k, c, s, now) => { kitchenWindow(k, now, { mosq: 1, outside: out(k, c) }); aunt(k, lerp(-40, 176, ease(s / 2.4)), 752, { back: 1 }); weiBack(k, c, 216, 752); } },
    { at: { zh: '十一点，爸爸下车了', en: 'At eleven, Dad got out' }, dur: 4, view: [0, 440, 390, 320], draw: (k, c, s, now) => { nightLane(k, now); van(k, c, 60, 722, { driver: s < 0.8 ? 1 : 0, rider: 0 }); if (s >= 0.8) c.dad(lerp(150, 300, ease((s - 0.8) / 1.8)), 738, { turn: 1, cup: 0, look: -0.8 * ramp(s, 2.8, 3.6) }); } },
  ],
  [
    { at: { zh: '店里的女人站在椅子上', en: 'The woman in the shop was standing on a chair' }, dur: 3.5, view: [0, 400, 390, 340], draw: (k, c, s, now) => { shopWall(k, now, { min: MIN0, glare: part(s, 0.6, 2.6) }); chair(k, 198); const x = 232 + Math.sin(s * 6) * 3 * (s < 2.8 ? 1 : 0); keeperUp(k, c, x, 626, { point: 1, look: 1 }); k.box(x + 80, 506, 16, 14, '#e9e4f0', 3); c.wei(70, 716, { look: 1 }); } },
    { at: { zh: '把长针往后拨了一格', en: 'moved the long hand back one notch' }, dur: 3, view: [60, 390, 270, 260], draw: (k, c, s, now) => { shopWall(k, now); k.box(-60, 300, 560, 440, '#3a271f'); clockFace(k, 195, 520, 110, MIN0 - (6.283 / 60) * ramp(s, 1.4, 2.2), part(s, 0.1, 1.1)); } },
    { at: { zh: '不知道结果，就不应该做。', en: 'If you don’t know how it will turn out, you shouldn’t do it.' }, dur: 3, view: SHEET, draw: (k, c, s) => { const t = part(s, 0.1, 2.6), half = t < 0.5, q = half ? t * 2 : t * 2 - 1; sheet(k); pencil(k, lerp(100, 300, q), (half ? 392 : 436) + Math.sin(s * 30) * 4); }, ink: (s) => ({ t: T.no, n: part(s, 0.1, 2.6), sink: 0, ...INK }) },
    { at: { zh: '字沉下去了。', en: 'The words sank.' }, flow: 1, dur: 3.5, view: SHEET, draw: (k, c, s) => { sheet(k); pencil(k, 300, lerp(450, 500, ease(s))); for (const i of [0, 1, 2]) { const q = part(s, 0.6 + i * 0.4, 2.4 + i * 0.4); if (q > 0 && q < 1) k.fade(1 - q, () => k.shape(() => k.g.ellipse(195, 410, 20 + q * 118, 6 + q * 40, 0, 0, 7), null, '#b9c6d8', 3)); } }, ink: (s) => ({ t: T.no, n: 1, sink: ramp(s, 0.4, 3), ...INK }) },
    { at: { zh: '门上钉着一个铜做的轮子', en: 'There was a wheel made of bronze' }, dur: 3.5, view: [0, 380, 390, 360], draw: (k, c, s, now) => { shopWall(k, now, { door: { x: 230, open: 0 } }); keeperUp(k, c, lerp(30, 150, ease(s / 2.2)), 712, { look: 1 }); c.wei(lerp(-30, 90, ease(s / 2.4)), 716, { look: 1, walk: go(s, 0, 2.4) }); } },
    { at: { zh: '林未推门。门很重', en: 'Wei pushed. The door was so heavy' }, dur: 4.5, view: [60, 380, 330, 360], hand: { hint: { zh: '推开那扇很重的门', en: 'Push the heavy door open' }, dur: 4.5, from: [120, 600], to: [290, 600] }, draw(k, c, s, now) {
      const o = s < 1.5 ? 0.08 * Math.sin(Math.PI * part(s, 0.3, 1.3)) : 0.9 * ramp(s, 1.9, 3.6);
      shopWall(k, now, { door: { x: 230, open: o } }); c.wei(170 + 8 * o, 716, { look: 1, arm: 1 });
      if (o > 0.3) for (const i of [0, 1, 2]) { const q = (s * 0.9 + i / 3) % 1; k.fade((1 - q) * ramp(s, 2.2, 3), () => k.shape(() => k.g.arc(300, 560, 20 + q * 120, 2.2, 4.1), null, '#fff6dc', 4)); }
    } },
  ],
  [
    { at: { zh: '是号角。很多很多号角', en: 'Conch horns. Lots and lots' }, dur: 3.5, view: [0, 420, 390, 300], draw: (k, c, s, now) => { kuru(k, now, { armies: 0 }); horns(k, s, ramp(s, 0.4, 2.8)); k.fade(1 - ramp(s, 0, 0.9), () => k.box(-300, -100, 1000, 1100, '#fff6dc')); } },
    { at: { zh: '门后是一片很大的平地', en: 'there was a huge, flat plain' }, dur: 4, view: [0, 420, 390, 280], draw: (k, c, s, now) => kuru(k, now, { pan: lerp(60, -30, ease(s / 3.6)) }) },
    { at: { zh: '那条空地中间停着一辆车', en: 'stood a chariot with four white horses' }, dur: 4, view: WIDE, draw: (k, c, s, now) => field(k, c, now, { glow: 0.7 * ramp(s, 1, 3) }) },
    { at: { zh: '林未躲在车轮旁边', en: 'Wei hid by the chariot wheel' }, dur: 3.5, view: WHEEL, draw: (k, c, s, now) => field(k, c, now, { wei: { x: lerp(460, 368, ease(s / 2)), walk: go(s, 0, 2), hug: ramp(s, 2.2, 3) } }) },
    { at: { zh: '拿弓的人看着对面', en: 'The man with the bow was looking across' }, dur: 4, view: [0, 480, 390, 260], draw: (k, c, s, now) => { kuru(k, now, { armies: 0 }); kin(k, now, { pan: lerp(30, -30, ease(s / 3.6)) }); } },
    { at: { zh: '甘狄拔神弓从我手中滑落', en: 'slips from my hand' }, dur: 3.5, view: ARJ, draw: (k, c, s, now) => field(k, c, now, { arj: { shake: 1, slip: 0.6 * ramp(s, 0.4, 2.8) }, wei: {} }) },
    { at: { zh: '扔下弓和箭，坐倒在战车上', en: 'sank down on the seat of his chariot' }, dur: 4, view: WIDE, draw: (k, c, s, now) => field(k, c, now, { arj: { bow: s < 1.3 ? 'hand' : 'none', slip: lerp(0.6, 2, ramp(s, 0, 1.3)), shake: 1 - ramp(s, 0, 1), sit: ramp(s, 1.2, 2.6), down: ramp(s, 2, 3.4) }, wei: {} }) },
  ],
  [
    { at: { zh: '驾车的人回过头。', en: 'The driver turned round.' }, dur: 3, view: DRV, draw: (k, c, s, now) => field(k, c, now, { drv: { turn: ramp(s, 0.4, 1.8) }, arj: SIT, wei: {} }) },
    { at: { zh: '林未吓了一跳', en: 'Wei jumped' }, dur: 2.5, view: WHEEL, draw: (k, c, s, now) => field(k, c, now, { drv: { turn: 1 }, arj: SIT, wei: { y: 740 - 14 * Math.sin(Math.PI * part(s, 0.2, 0.7)), hug: ramp(s, 0.6, 1.4) } }) },
    { at: { zh: '我们也不知道哪一样更好', en: 'Nor do we know which is better' }, dur: 4, view: ARJ, draw: (k, c, s, now) => field(k, c, now, { drv: { turn: 1 }, arj: { ...SIT, down: lerp(0.3, 1, ramp(s, 1.6, 3.4)) + 0.12 * Math.sin(Math.PI * 2 * part(s, 0.2, 1.8)) }, wei: { hug: 1 } }) },
    { at: { zh: '驾车的人看着他，好像在笑', en: 'as if he were smiling' }, dur: 3, view: DRV, draw: (k, c, s, now) => field(k, c, now, { drv: { turn: 1, tilt: ramp(s, 0.4, 1.6) }, arj: SIT, wei: { hug: 1 } }) },
  ],
  [
    { at: { zh: '门后的时间走得很奇怪', en: 'Time behind the door went strangely' }, dur: 4.5, view: [0, 340, 390, 400], draw: (k, c, s, now) => { const t = ease(s / 4.2); field(k, c, now, { sun: [lerp(SUN[0], 330, t), lerp(SUN[1], 330, t)], drv: { turn: 1, talk: 0.5 + 0.3 * Math.sin(s * 2.2) }, arj: SIT, wei: { hug: 1 } }); } },
    { at: { zh: '林未坐在车轮下面，抱着膝盖', en: 'Wei sat under the wheel, hugging her knees' }, dur: 3, view: [225, 560, 165, 200], draw: (k, c, s, now) => field(k, c, now, { sun: [330, 330], drv: { turn: 1 }, arj: SIT, sit: { hug: ramp(s, 0.3, 1.4) } }) },
    { at: { zh: '从九点坐到十一点', en: 'from nine o’clock until eleven' }, dur: 4, view: [20, 400, 350, 300], draw: (k, c, s, now) => cab(k, now, { out: () => laneAhead(k, now), reach: 0.6 * Math.sin(Math.PI * part(s, 1, 3)), dim: 0.25 + 0.2 * ramp(s, 0, 3.6) }) },
    { at: { zh: '阿周那站起来了。', en: 'Arjuna stood up.' }, dur: 3, view: WIDE, draw: (k, c, s, now) => field(k, c, now, { sun: [330, 330], drv: { turn: 1 }, arj: { bow: 'none', sit: 1 - ramp(s, 0.3, 2), down: 1 - ramp(s, 0.2, 1.6) }, sit: { look: 0.6 } }) },
    { at: { zh: '他弯腰，把弓捡起来。', en: 'He bent down and picked up the bow.' }, dur: 3.5, view: ARJ, draw: (k, c, s, now) => field(k, c, now, { sun: [330, 330], drv: { turn: 1 }, arj: { bend: 0.7 * Math.sin(Math.PI * part(s, 0.2, 2.8)), bow: s < 1.5 ? 'none' : 'hand', slip: lerp(1.6, 0, ramp(s, 1.5, 2.8)) }, sit: { look: 0.6 } }) },
    { at: { zh: '她从车轮旁边退出来', en: 'She backed out from beside the wheel' }, dur: 4, view: [150, 400, 260, 340], draw: (k, c, s, now) => field(k, c, now, { sun: [330, 330], drv: { turn: 0 }, arj: {}, back: 1, wei: { x: lerp(368, 430, ease((s - 0.4) / 3.2)), walk: go(s, 0.4, 3.6) } }) },
  ],
  [
    { at: { zh: '钟还是走得很慢', en: 'The clock was still running slow' }, dur: 4.5, view: SHEET, hand: { rub: 0 }, draw: (k, c, s) => { const t = part(s, 0.2, 4); sheet(k, { gray: t }); k.fade(1 - ramp(s, 4, 4.5), () => pencil(k, 195 + Math.sin(s * 8) * 110, lerp(310, 486, t))); }, ink: (s) => ({ t: T.no, n: 1, a: part(s, 1.3, 3), sink: 0, color: GRAY, ...INK }) },
    { at: { zh: '女人伸手去拉抽屉', en: 'The woman reached for the drawer' }, dur: 2.5, view: [30, 470, 330, 270], draw: (k, c, s) => drawer(k, 0.5 * ramp(s, 0.3, 1.6), 1, { low: true }) },
    { at: { zh: '她把纸翻过来', en: 'She turned it over' }, dur: 3, view: SHEET, draw: (k, c, s) => flipSheet(k, ramp(s, 0.6, 2.2)), ink: (s) => ({ t: T.no, n: 1, a: 1 - ramp(s, 0.3, 0.8), sink: 0, color: GRAY, ...INK }) },
    { at: { zh: '借我铅笔', en: 'Can I borrow the pencil' }, dur: 2.5, view: SHEET, draw: (k, c, s) => { sheet(k); const t = ease(s / 1.6); pencil(k, lerp(340, 210, t), lerp(560, 420, t)); } },
  ],
  [
    { at: { zh: '厨房的桌子上摊着三样东西', en: 'three things on the kitchen table' }, dur: 3, view: [20, 360, 350, 320], draw: (k, c, s, now) => { const t = ease(s / 1.8); tableTop(k, now, { pen: [lerp(380, 240, t), lerp(640, 566, t)] }); } },
    { at: { zh: '「过了那间白色的清真寺，」', en: 'After the white mosque,” said Dad' }, dur: 4, view: MAP, draw: (k, c, s, now) => { const r = (3 / 7) * part(s, 0.2, 3); tableTop(k, now, { route: r, mosque: ramp(s, 0.9, 1.6), pen: tip(r) }); } },
    { at: { zh: '过了卖椰子的那个弯', en: 'At the bend where they sell coconuts' }, dur: 3.5, view: MAP, draw: (k, c, s, now) => { const r = lerp(3 / 7, 5 / 7, part(s, 0.2, 2.6)); tableTop(k, now, { route: r, mosque: 1, palm: ramp(s, 1.4, 2.2), pen: tip(r) }); } },
    { at: { zh: '爸爸看了姑姑一眼', en: 'Dad looked at her aunt' }, dur: 3.5, view: [0, 470, 390, 280], draw: (k, c, s, now) => kitchenNight(k, c, now, { dad: -1.2 * ramp(s, 0.3, 0.9), au: s > 1.8 ? 1 : 0.2 }) },
    { at: { zh: '林未把两个都写上去', en: 'Wei wrote down both' }, dur: 3, view: MAP, draw: (k, c, s, now) => tableTop(k, now, { route: 5 / 7, mosque: 1, palm: 1, sick: ramp(s, 0.4, 1.8), pen: [330, 440] }) },
    { at: { zh: '画到十二点，路画完了', en: 'By midnight the road was finished' }, dur: 4.5, view: [40, 360, 350, 420], draw: (k, c, s, now) => tableTop(k, now, { route: lerp(5 / 7, 1, ramp(s, 0.2, 1.2)), mosque: 1, palm: 1, sick: 1, sea: ramp(s, 1, 1.6), fold: ramp(s, 2.2, 4) }) },
  ],
  [
    { at: { zh: '星期六早上六点半', en: 'At half past six on Saturday' }, dur: 3.5, view: [0, 460, 390, 290], draw: (k, c, s, now) => { lane(k, now, { dusk: 0.85 }); k.box(-300, -100, 1000, 1100, 'rgba(20,20,50,.4)'); van(k, c, 90, 722, { driver: 1, rider: 0 }); const x = lerp(440, 360, ease(s / 2.4)); c.wei(x, 742, { look: -1, walk: go(s, 0, 2.4) }); k.box(x + 8, 742 - 118, 18, 34, '#c23b2e', 5); } },
    { at: { zh: '林未上车，走过他旁边', en: 'Wei got on, walked past him' }, dur: 3.5, view: [20, 400, 350, 300], draw: (k, c, s, now) => cab(k, now, { out: () => laneAhead(k, now, { night: 0.6 }), wei: part(s, 0.2, 3) }) },
    { at: { zh: '钥匙转了。车响了。', en: 'The key turned. The engine started.' }, dur: 3.5, view: [20, 400, 350, 300], hand: { hint: { zh: '转动钥匙', en: 'Turn the key' }, dur: 3.5, from: [200, 600], to: [300, 560] }, draw: (k, c, s, now) => { const run = ramp(s, 1.8, 2.2); cab(k, now, { out: () => { laneAhead(k, now, { night: 0.55 }); k.glow(195, 470, 170, 0.6 * run, '255,240,200'); }, wei: 1, reach: ramp(s, 0.2, 0.9) * (1 - ramp(s, 2.6, 3.3)), key: ramp(s, 1, 1.8), run }); } },
    { at: { zh: '她在爸爸画的圈圈上按住手指', en: 'she put her finger on' }, dur: 3, view: [30, 380, 330, 290], draw: (k, c, s, now) => mapPage(k, s, ramp(s, 0.3, 1.8)) },
    { at: { zh: '校门口，三十七个人上了车', en: 'At the school gate, thirty-seven' }, dur: 4.5, view: [0, 440, 390, 300], draw: (k, c, s, now) => { const n = part(s, 0.2, 4); schoolGate(k, s, n, () => van(k, c, 110, 722, { rider: 0, girl: 1 })); for (let i = 0; i < 3; i++) { const q = n * 3 - i; if (q > 0 && q < 1) kid(k, lerp(400, 214, q), s); } } },
    { at: { zh: '海很蓝。', en: 'The sea was very blue.' }, dur: 3.5, view: [0, 440, 390, 300], draw: (k, c, s, now) => seaside(k, now, () => van(k, c, lerp(300, 150, ease(s / 3.2)), 726, { z: 0.62, roll: -s * 5, rider: 0, girl: 1 })) },
    { at: { zh: '林未在前座坐直了', en: 'Wei sat up in the front seat' }, dur: 3, view: [20, 400, 350, 300], draw: (k, c, s, now) => cab(k, now, { out: () => streetAhead(k, now, { roll: Math.min(s, 2.4) * 0.5 }), wei: 1, up: ramp(s, 0.6, 1.6), run: 0.3, dim: 0.12 }) },
    { at: { zh: '那里是一面墙。', en: 'There was a wall.' }, dur: 3, view: [40, 330, 310, 260], draw: (k, c, s, now) => cab(k, now, { out: () => streetAhead(k, now, { roll: 1.2, wall: ramp(s, 0.3, 1.6) }), wei: 1, up: 1, dim: 0.08 }) },
  ],
]);
