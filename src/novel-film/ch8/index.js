// 从 door-80-app src/film/ch8/index.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { inside } from '../ch1/street.js';
import { SKIN } from '../kit.js';
import { chapter, go, part } from '../shots.js';
import { drawer, ease, lerp, pencil, ramp, road } from '../props.js';
import { aunt, stander } from '../ch6/people.js';
import { home, lane } from '../ch6/places.js';
import { keeperUp, NAOMI, ORPAH, RUTH, TOWN, weiHand, weiL, woman } from './people.js';
import { backAt, bagSmall, barley, bed, chipPhoto, hills, lowDoor, ROUTE_END, routeMap, sack, table, town } from './places.js';

// 第八章。路得记里的三个女人：长衣、头巾、没有五官；上帝不画。俄珥巴走远就只是一个点。怎么写见 ../shots.js
const SHEET = [36, 270, 330, 260];
const MAP = [30, 396, 330, 260];
const ROAD = [-20, 470, 410, 300];
const T = { fam: { zh: '家人，\n就是有血缘的人', en: 'Family means people\nyou’re related to by blood' } };
const LIGHT = '#f4e6c8';

/** 晚饭桌：爸爸在左、林未在中间、姑姑在右（镜像，面朝左）。r 爸爸的手伸多远（夹菜）；rise 站起来 */
function dinner(k, c, now, { dad = {}, wei = {}, aunt: a = {}, r = 0.75, rise = 0, chop = true, dx = 92, wx = 196, ...o } = {}) {
  table(k, now, () => {
    if (dad) {
      const y = lerp(770, 722, rise); c.dad(dx, y, { turn: 1, cup: 0, reach: r, ...dad });
      if (chop) { const hx = dx + 36 + r * 38, hy = y - 82 - r * 42 + (dad.stop ?? 0) * 4; k.line([[hx - 6, hy - 10], [hx + 18, hy + 8]], '#c9a46c', 2.6); k.line([[hx - 2, hy - 12], [hx + 20, hy + 4]], '#c9a46c', 2.6); }
    }
    if (a) k.at(300, 670, () => { aunt(k, 0, 0, { sit: 1, look: 1, arm: 0.35, ...a }); k.line([[24, -26], [38, -16]], '#c9a46c', 2.6); }, -1, 1);
    if (wei) c.wei(wx, 697, { sit: 1, ...wei });
  }, o);
}
/** 林未举着照片：照片画在她手上 */
function weiPhoto(k, c, x, y, { arm = 0.8, up = 0.4, walk = 0, look = 1 } = {}) {
  c.wei(x, y, { arm, up, walk, look });
  const hx = x + lerp(18, 58, arm), hy = y - 58 + lerp(-5, -29, arm) - up * 37;
  k.box(hx - 4, hy - 18, 24, 18, '#f4efe4', 2); k.box(hx - 1, hy - 15, 18, 12, '#c9b48e');
}
/** 店里（ch1 的店内景，镜头在柜台那边）：店主坐在柜台后面 */
const counter = (k, c, now, o, over) => inside(k, c, { cam: 0, wx: 270, walk: 0, look: -1, dust: 0, klook: 1, sew: 0, point: 0, empty: 0, alone: 1, ...o, over }, now);
/** 剥了多少的橘子，放在柜台上 */
function orange(k, x, y, peel) {
  k.dot(x, y, 11, '#f29a2e'); k.fade(peel, () => k.shape(() => { k.g.moveTo(x, y); k.g.arc(x, y, 11, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * peel); k.g.closePath(); }, '#f7d58a'));
  const n = Math.floor(peel * 5); for (let i = 0; i < n; i++) k.box(x - 34 + i * 11, y + 6 + (i % 2) * 2, 9, 4, '#f29a2e', 2);
}
/** 香茅叶在手指上绕一圈：pick 摘下来，wrap 绕上去 */
function leaf(k, s, now) {
  const { box, line, dot, shape, g } = k, pick = ramp(s, 0.2, 1.4), wrap = ramp(s, 1.6, 3.4);
  box(-60, -60, 560, 960, '#3a3048'); k.glow(195, 520, 300, 0.25, '255,190,140');
  for (let i = 0; i < 12; i++) { const x = 10 + i * 34, h = 140 + (i % 4) * 36; line([[x, 840], [x + Math.sin(i + now * 0.8) * 6 + (i - 6) * 5, 840 - h]], ['#3f5a36', '#4a6640', '#38502f'][i % 3], 8); }
  line([[480, 740], [300, 616]], '#3f8a8c', 46); dot(268, 596, 30, SKIN); line([[250, 584], [176, 560]], SKIN, 16); // 手和伸出来的食指
  const fx = 196, fy = 566, len = lerp(160, 80, wrap), top = lerp(720, fy + 4, pick), sway = Math.sin(now * 1.2) * 4;
  shape(() => { g.moveTo(fx - 4, top); g.quadraticCurveTo(fx - 26, top + len * 0.55, fx - 44 + sway, top + len); g.lineTo(fx - 32 + sway, top + len + 4); g.quadraticCurveTo(fx - 10, top + len * 0.55, fx + 6, top); g.closePath(); }, '#9cc95e');
  if (wrap > 0) k.fade(wrap, () => { shape(() => g.ellipse(fx, fy, 8, 13, 0.3, 0, 7), '#9cc95e'); line([[fx - 6, fy - 10], [fx + 6, fy + 10]], '#7fae4a', 3); });
}
/** 割麦的人：远远的、弯着腰，手里一把镰刀 */
function reaper(k, x, y, s, i) {
  const b = 0.85 + 0.12 * Math.sin(s * 3 + i);
  woman(k, x, y, { z: 0.6, lean: b, ...TOWN[i % TOWN.length] });
  k.at(x + 26, y - 40, () => k.shape(() => k.g.arc(0, 0, 8, 0.4 + Math.sin(s * 3 + i) * 0.4, 2.6 + Math.sin(s * 3 + i) * 0.4), null, '#8a8f99', 2.5));
}
/** 照片拉远到左边，右边浮出店里那块空木牌（不写字） */
function plate(k, s) {
  const { box, glow } = k, t = ramp(s, 0.4, 2.6);
  box(-60, -60, 560, 960, '#241c22'); glow(195, 560, 260, 0.3);
  chipPhoto(k, lerp(195, 120, t), 560, 0, lerp(1.3, 0.8, t));
  k.fade(ramp(s, 1.4, 3.4), () => { glow(300, 560, 90, 0.5, '255,236,180'); box(262, 540, 76, 40, '#c2936a', 4); box(268, 546, 64, 28, '#cda07a', 3); });
}

export const { film: CH8, beats: BEATS8 } = chapter([
  [
    { at: { zh: '爸爸画的路线图一段一段变白', en: 'the map Dad had drawn went white' }, dur: 4.6, view: MAP, draw: (k, c, s) => routeMap(k, { white: part(s, 0.3, 4.3) }) },
    { at: { zh: '她指着变白的那一段问', en: 'She pointed at the bit that had gone white' }, dur: 3, view: MAP, draw: (k, c, s) => { routeMap(k, { white: 1 }); const t = ease(s / 1.6); weiHand(k, lerp(330, 112, t), lerp(700, 544, t)); } },
    { at: { zh: '照着还看得见的压痕描一次', en: 'went over the dent that was still there' }, dur: 6.5, view: MAP, hand: { hint: { zh: '照着压痕描回去', en: 'Go over the dents' }, dur: 6.5, from: [80, 600], to: [240, 470] }, draw: (k, c, s) => {
      const trace = 4 * part(s, 0.3, 4.3), cat = part(s, 4.6, 6.2); routeMap(k, { white: 1, trace, cat });
      const [x, y] = cat > 0 ? [252 + 36 * cat, 470 + Math.sin(cat * 9) * 6] : ROUTE_END(trace); pencil(k, x, y);
    } },
    { at: { zh: '画到十二点', en: 'By midnight the map' }, dur: 4, view: [0, 420, 390, 280], draw: (k, c, s, now) => dinner(k, c, now, { night: 1, clock: ramp(s, 0.2, 2.6), map: 1, aunt: null, chop: false, r: 0, dx: 110, wx: 280, dad: { look: 0.6 * ramp(s, 2.6, 3.4) }, wei: { look: -1 } }) },
  ],
  [
    { at: { zh: '照片她一直放在枕头底下', en: 'keeping the photograph under her pillow' }, dur: 3.5, view: [0, 470, 390, 240], draw: (k, c, s) => { const t = ramp(s, 0.3, 2.4); bed(k, t); weiHand(k, lerp(340, 220, t), 590, { pencil: true }); } },
    { at: { zh: '骑楼的柱子，左边那一根缺了一角', en: 'The pillar of the five-foot way on the left had a chip' }, dur: 4, view: [30, 420, 330, 280], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#1f2442'); k.glow(195, 560, 260, 0.3); chipPhoto(k, 195, 560, 0, 1.3, { glint: ramp(s, 0.8, 2) }); const t = ease(part(s, 1.6, 3.2)); weiHand(k, lerp(330, 122, t), lerp(720, 570, t)); } },
    { at: { zh: '第三天傍晚，姑姑又站在后巷的香茅前面', en: 'On the third evening, her aunt was standing in front of the lemongrass' }, dur: 4.5, view: [0, 480, 390, 260], draw(k, c, s, now) {
      lane(k, now, { dusk: 0.8 }); aunt(k, 250, 734, { back: 1 });
      const slap = [1.2, 2.4, 3.6].some((t) => s > t && s < t + 0.35); c.wei(46, 684, { look: 1, arm: slap ? 0.6 : 0, up: slap ? 1 : 0 });
      for (let i = 0; i < 3; i++) { const a = now * (3 + i) + i * 2; k.dot(46 + Math.cos(a) * (22 + i * 6), 604 + Math.sin(a * 1.3) * 18, 1.6, '#2a2230'); }
    } },
    { at: { zh: '姑姑转过来，看到照片', en: 'Her aunt turned round, saw the photograph' }, dur: 4.5, view: [0, 480, 390, 260], draw: (k, c, s, now) => { lane(k, now, { dusk: 0.8 }); const t = ease(s / 2); weiPhoto(k, c, lerp(70, 160, t), 734, { walk: go(s, 0, 2), arm: 0.8 * ramp(s, 1.4, 2.4), up: 0.4 * ramp(s, 1.4, 2.4) }); aunt(k, 250, 734, s < 2.6 ? { back: 1 } : { look: -1 }); } },
    { at: { zh: '林未的手停在半空中', en: 'Wei’s hand stopped in mid-air' }, dur: 3, view: [100, 540, 220, 210], draw: (k, c, s, now) => { lane(k, now, { dusk: lerp(0.8, 0.95, ramp(s, 0.6, 2.8)) }); const d = ramp(s, 0, 0.7); weiPhoto(k, c, 160, 734, { arm: 0.8 - 0.25 * d, up: 0.4 - 0.25 * d }); aunt(k, 250, 734, { look: -1 }); } },
    { at: { zh: '姑姑摘了一片香茅叶', en: 'Her aunt picked a lemongrass leaf' }, dur: 4, view: [40, 470, 330, 280], draw: (k, c, s, now) => leaf(k, s, now) },
  ],
  [
    { at: { zh: '店里的女人坐在柜台后面剥橘子', en: 'peeling a mandarin' }, dur: 4, view: [0, 460, 330, 280], draw: (k, c, s, now) => counter(k, c, now, { sew: s < 3.4 ? 1 : 0, alone: 0 }, () => orange(k, 112, 588, part(s, 0.3, 3.4))) },
    { at: { zh: '把装橘子的纸袋推过来', en: 'pushed the paper bag the mandarins had come in' }, dur: 3.5, view: [0, 460, 330, 280], draw: (k, c, s, now) => { const t = ramp(s, 0.4, 2); counter(k, c, now, { point: 0.6 * t * (1 - ramp(s, 2.4, 3.2)), alone: 0 }, () => { orange(k, 60, 588, 1); bagSmall(k, lerp(110, 196, t), 586, -0.05); }); } },
    { at: { zh: '林未拿起铅笔，写在纸袋上', en: 'Wei picked up the pencil and wrote on the bag' }, dur: 2.5, view: SHEET, draw: (k, c, s) => { sack(k); const t = ease(s / 1.2), j = s > 1.3 ? Math.sin(s * 40) * 3 * (Math.sin(s * 5) > 0.3 ? 1 : 0) : 0; pencil(k, lerp(300, 92, t) + j, lerp(492, 396, t)); } },
    { at: { zh: '家人，就是有血缘的人。', en: 'Family means people you’re related to by blood.' }, flow: 1, dur: 3.2, view: SHEET, draw: (k, c, s) => { const t = part(s, 0.1, 2.9), half = t < 0.5, q = half ? t * 2 : t * 2 - 1, stuck = Math.sin(s * 6) > 0.6 ? 1 : 0; sack(k); pencil(k, lerp(110, 290, q) - stuck * 4, (half ? 392 : 436) + Math.sin(s * 30) * 3 * stuck); }, ink: (s) => ({ t: T.fam, n: part(s, 0.1, 2.9), sink: 0, y: 404, size: 0.8 }) },
    { at: { zh: '字沉下去了。纸袋还是皱的', en: 'The words sank. The bag was still crumpled' }, flow: 1, dur: 3.5, view: SHEET, draw: (k, c, s) => { sack(k); pencil(k, 300, lerp(450, 500, ease(s))); for (const i of [0, 1, 2]) { const q = part(s, 0.6 + i * 0.4, 2.4 + i * 0.4); if (q > 0 && q < 1) k.fade(1 - q, () => k.shape(() => k.g.ellipse(195, 410, 20 + q * 118, 6 + q * 40, 0, 0, 7), null, '#9c7444', 3)); } }, ink: (s) => ({ t: T.fam, n: 1, sink: ramp(s, 0.4, 3), y: 404, size: 0.8 }) },
    { at: { zh: '带她走到一扇很矮的门前面', en: 'took her to a very low door' }, dur: 5, view: [40, 520, 350, 230], draw(k, c, s, now) {
      lowDoor(k, now); const t = ease(s / 2.2), give = ramp(s, 2.6, 3.8);
      k.at(lerp(380, 340, t), 0, () => keeperUp(k, c, 0, 720, { look: 1, point: give * (1 - ramp(s, 4, 4.6)) }), -1, 1);
      weiL(k, c, lerp(330, 250, t), 720, { look: 1, walk: go(s, 0, 2.2), arm: 0.5 * give, up: 0.6 * give });
      if (give > 0) { const x = lerp(340 - 88, 250 - 40, ramp(s, 3.6, 4.4)), y = lerp(608, 660, ramp(s, 3.6, 4.4)); k.shape(() => k.g.ellipse(x, y, 7, 4, 0.4, 0, 7), '#f29a2e'); }
    } },
    { at: { zh: '林未要低头才进得去', en: 'Wei had to duck to get through' }, dur: 4, view: [40, 520, 330, 230], hand: { hint: { zh: '低下头，钻进门里', en: 'Duck through the door' }, dur: 4, from: [300, 640], to: [150, 660] }, draw(k, c, s, now) {
      const { x, w } = lowDoor(k, now, { open: ramp(s, 0, 0.8) });
      k.at(380, 0, () => keeperUp(k, c, 0, 720, { look: 1 }), -1, 1);
      const p = ease(part(s, 0.5, 3.6)), wx = lerp(270, x + w / 2 - 10, p), duck = ramp(s, 1.2, 2.2);
      k.fade(1 - ramp(s, 3, 3.8), () => weiL(k, c, wx, 720, { look: 1, walk: go(s, 0.5, 3.6), down: 0.7 * duck }, 1 - 0.26 * duck));
    } },
  ],
  [
    { at: { zh: '路上有三个女人', en: 'There were three women on the road' }, dur: 5, view: ROAD, draw(k, c, s, now) {
      const w = go(s, 0, 4.6), cam = 240 * ease(s / 4.6); hills(k, now, { cam, back: 0, dust: w ? 1 : 0 });
      woman(k, 180, 722, { ...ORPAH, walk: w }); woman(k, 245, 722, { ...RUTH, walk: w && w + 1 }); woman(k, 315, 722, { ...NAOMI, walk: w && w + 2 });
      c.wei(70, 742, { look: 1, walk: w });
    } },
    { at: { zh: '老的那一个亲了她们', en: 'The old woman kissed them' }, dur: 5, view: ROAD, draw(k, c, s, now) {
      hills(k, now); const kiss = Math.sin(Math.PI * part(s, 0.4, 2.2)), sob = s > 2.4 ? s : 0;
      woman(k, 186, 722, { ...RUTH, lean: kiss * 0.4, sob }); woman(k, 250, 722, { ...ORPAH, lean: kiss * 0.6, sob: sob && sob + 1 }); woman(k, 318, 722, { ...NAOMI, dir: -1, lean: kiss, sob: sob && sob + 2 });
      c.wei(70, 742, { look: 1, hug: ramp(s, 2.6, 3.4) });
    } },
    { at: { zh: '其中一个儿媳亲了婆婆，转身往回走', en: 'one of the young women kissed her mother-in-law, turned round' }, dur: 5, view: ROAD, draw(k, c, s, now) {
      hills(k, now); const kiss = Math.sin(Math.PI * part(s, 0.2, 1.4)), turn = s > 1.6, walk = go(s, 1.8, 4.8), hold = ramp(s, 2.2, 3.6);
      woman(k, lerp(250, 150, ease(part(s, 1.8, 4.8))), 722, { ...ORPAH, lean: kiss * 0.6, dir: turn ? -1 : 1, walk });
      woman(k, lerp(186, 276, hold), 722, { ...RUTH, hold, walk: go(s, 2.2, 3.6) });
      woman(k, 318, 722, { ...NAOMI, dir: -1 });
      c.wei(70, 742, { look: 1 });
    } },
    { at: { zh: '越走越小，最后变成路上的一个点', en: 'smaller and smaller, until she was a dot' }, dur: 6, view: ROAD, draw(k, c, s, now) {
      hills(k, now); const [x, y, z] = backAt(ease(part(s, 0.2, 5.6)));
      woman(k, x, y, { ...ORPAH, dir: -1, z, walk: s < 5.6 ? s : 0 });
      woman(k, 276, 722, { ...RUTH, hold: 1 }); woman(k, 318, 722, { ...NAOMI, dir: -1 });
      c.wei(100, 744, { look: -1 });
    } },
    { at: { zh: '路上很安静', en: 'It was very quiet on the road' }, dur: 4, view: ROAD, draw(k, c, s, now) {
      hills(k, now); const [x, y, z] = backAt(1); woman(k, x, y, { ...ORPAH, z });
      woman(k, 276, 722, { ...RUTH, hold: 1 }); woman(k, 318, 722, { ...NAOMI, dir: s < 0.8 ? 1 : -1, point: ramp(s, 1.4, 2.4) });
      c.wei(100, 744, { look: 1 });
    } },
    { at: { zh: '你到哪里去，我也到哪里去', en: 'For where you go I will go' }, dur: 4, view: [180, 540, 220, 210], draw(k, c, s, now) {
      hills(k, now); const hug = ramp(s, 0.6, 2.2);
      woman(k, lerp(276, 282, hug), 722, { ...RUTH, hold: 1 - hug, hug }); woman(k, 318, 722, { ...NAOMI, dir: -1 });
    } },
    { at: { zh: '她回头看了一次', en: 'She looked back once' }, dur: 4.5, view: ROAD, draw(k, c, s, now) {
      hills(k, now); const t = ease(s / 3.6), w = go(s, 0, 2.4);
      woman(k, lerp(318, 400, t), 722, { ...NAOMI, walk: s < 3.6 ? s : 0 }); woman(k, lerp(276, 350, t), 722, { ...RUTH, walk: s < 3.6 ? s + 1 : 0 });
      const wx = lerp(150, 220, ease(s / 2.4)); if (s < 2.6) c.wei(wx, 744, { look: 1, walk: w }); else weiL(k, c, wx, 744, { look: 1 });
    } },
  ],
  [
    { at: { zh: '城里的女人都跑出来看', en: 'All the women in it came running out to look' }, dur: 5, view: [0, 500, 390, 260], draw(k, c, s, now) {
      town(k, now); const t = ease(s / 2.6), run = ease(part(s, 1, 3.6)), rw = go(s, 1, 3.6) * 1.6;
      [[330, 255], [400, 310], [470, 365]].forEach(([a, b], i) => woman(k, lerp(a, b, run), 712 + (i % 2) * 6, { ...TOWN[i], dir: -1, walk: rw && rw + i, alpha: ramp(s, 0.8 + i * 0.2, 1.4 + i * 0.2) }));
      woman(k, lerp(-40, 70, t), 722, { ...RUTH, bundle: 1, walk: go(s, 0, 2.6) }); woman(k, lerp(30, 190, t), 722, { ...NAOMI, walk: go(s, 0, 2.6) });
      c.wei(lerp(-60, 125, t), 744, { look: 1, walk: go(s, 0, 2.6) });
    } },
    { at: { zh: '「不要叫我拿俄米，」她说', en: '“Do not call me Naomi,” she said' }, dur: 3.5, view: [60, 520, 330, 230], draw(k, c, s, now) {
      town(k, now); const back = ramp(s, 1.2, 2.4);
      [[255, 0], [310, 6], [365, 0]].forEach(([a, dy], i) => woman(k, a + back * 8 * (i + 1), 712 + dy, { ...TOWN[i], dir: -1 }));
      woman(k, 70, 722, { ...RUTH, bundle: 1 }); woman(k, 190, 722, { ...NAOMI, old: 1 + 0.8 * ramp(s, 0.3, 1.4) }); c.wei(125, 744, { look: 1 });
    } },
    { at: { zh: '我出去的时候是满满的', en: 'I went out full' }, dur: 3.5, view: [60, 520, 330, 230], draw(k, c, s, now) {
      town(k, now);
      [[263, 0], [326, 6], [389, 0]].forEach(([a, dy], i) => woman(k, a, 712 + dy, { ...TOWN[i], dir: -1 }));
      woman(k, 70, 722, { ...RUTH, bundle: 1 }); woman(k, 190, 722, { ...NAOMI, old: 1.8, open: ramp(s, 0.4, 1.8) }); c.wei(125, 744, { look: 1 });
    } },
    { at: { zh: '路得手上提着一个布包，站得很直', en: 'Ruth had a cloth bundle in her hand' }, dur: 3.5, view: [10, 540, 230, 210], draw(k, c, s, now) {
      town(k, now); woman(k, 190, 722, { ...NAOMI, old: 1.8 }); woman(k, 70, 722, { ...RUTH, bundle: 1 }); c.wei(125, 744, { look: 1 - 2 * ramp(s, 0.4, 1.4) });
    } },
    { at: { zh: '田里的大麦黄了', en: 'The barley in the fields had turned yellow' }, dur: 5, view: [0, 520, 390, 260], draw: (k, c, s, now) => barley(k, now, { gold: ramp(s, 0.2, 2.8) }, () => { const a = ramp(s, 2.6, 3.4); k.fade(a, () => { reaper(k, 90, 660, s, 0); reaper(k, 210, 650, s, 2); reaper(k, 320, 664, s, 3); }); }) },
  ],
  [
    { at: { zh: '麦子割完了，又过了很久', en: 'the barley had all been cut' }, dur: 6, view: [0, 520, 390, 260], draw: (k, c, s, now) => { const cut = ramp(s, 0.2, 2.4), d = Math.sin(Math.PI * 2 * part(s, 2.6, 5.6)); barley(k, now, { gold: 1, cut, dark: 0.75 * d * d }); } },
    { at: { zh: '孩子在拿俄米的怀里', en: 'The baby was in Naomi’s arms' }, dur: 5, view: [0, 500, 390, 260], draw(k, c, s, now) {
      town(k, now); const t = ease(part(s, 0.3, 2.6)), w = go(s, 0.3, 2.6);
      [[-40, 100, 1], [-90, 40, 1], [440, 262, -1], [500, 392, -1]].forEach(([a, b, d], i) => woman(k, lerp(a, b, t), 712 + (i % 2) * 8, { ...TOWN[i], dir: d, walk: w && w + i }));
      woman(k, 326, 702, { ...RUTH, z: 0.9 }); woman(k, 195, 722, { ...NAOMI, baby: 1, now });
    } },
    { at: { zh: '拿俄米把孩子抱得很紧', en: 'Naomi held the baby very close' }, dur: 3.5, view: [100, 540, 200, 210], draw(k, c, s, now) {
      town(k, now); [[100, 1], [40, 1], [262, -1], [392, -1]].forEach(([a, d], i) => woman(k, a, 712 + (i % 2) * 8, { ...TOWN[i], dir: d }));
      woman(k, 195, 722, { ...NAOMI, baby: 1, snug: ramp(s, 0.4, 1.8), now, lean: 0.2 * ramp(s, 0.4, 1.8) });
    } },
    { at: { zh: '路得站在屋子的门边', en: 'Ruth was standing by the door of the house' }, dur: 5, view: [150, 520, 240, 240], draw(k, c, s, now) {
      town(k, now); woman(k, 80, 712, { ...TOWN[0] }); woman(k, 195, 722, { ...NAOMI, baby: 1, snug: 1, now }); woman(k, 326, 702, { ...RUTH, z: 0.9 });
      const hot = ramp(s, 2.2, 3.6); k.glow(250, 660, 60, 0.45 * hot, '255,120,100'); c.wei(250, 744, { look: 1, down: 0.6 * hot });
    } },
    { at: { zh: '巴刹的人叫她林太', en: 'At the market they called her Mrs Lim' }, dur: 4.5, view: [0, 470, 390, 280], draw: (k, c, s, now) => { road(k, now, { day: 1, temple: 300 }); const t = ease(s / 2.4); c.ahma(lerp(40, 170, t), 722, { walk: go(s, 0, 2.4), look: 1 }); stander(k, 236, 724, 1, { face: -1, nod: Math.max(0, Math.sin(Math.PI * part(s, 2.6, 3.6))) }); } },
  ],
  [
    { at: { zh: '纸袋在柜台上，字浮回来了', en: 'The paper bag was on the counter. The words had come back up' }, dur: 4.5, view: SHEET, hand: { rub: 0 }, draw: (k, c, s) => { const t = part(s, 0.2, 4); sack(k, { gray: t }); k.fade(1 - ramp(s, 4, 4.5), () => pencil(k, 195 + Math.sin(s * 8) * 110, lerp(310, 486, t))); }, ink: (s) => ({ t: T.fam, n: 1, a: part(s, 1.3, 3), sink: 0, y: 404, color: LIGHT, size: 0.8 }) },
    { at: { zh: '「这一句，」林未说，「我不要了。」', en: '“This one,” said Wei, “I don’t want.”' }, dur: 3, view: [0, 460, 330, 280], draw: (k, c, s, now) => { const p = ramp(s, 0.6, 1.8); counter(k, c, now, {}, () => { bagSmall(k, lerp(200, 140, p), 586, -0.05); weiL(k, c, 262, 722, { look: 1, arm: 0.9 * ramp(s, 0, 0.8) * (1 - ramp(s, 2, 2.6)), up: 0.6 }); }); } },
    { at: { zh: '女人拉开抽屉，把纸袋放进去', en: 'The woman opened the drawer and put the bag in' }, dur: 4, view: [30, 340, 330, 280], draw(k, c, s) {
      const open = ramp(s, 0.2, 1.4), o = ease(open) * 70; drawer(k, open, 6);
      sack(k, { bg: false, x: 195, y: lerp(300, 420 + o * 0.6, ease(part(s, 1.6, 3.2))), z: 0.3, rot: 0.08 });
      k.box(60 - o * 0.3, 420 + o, 270 + o * 0.6, 80, '#9a6c4f', 5); k.box(168, 420 + o + 32, 54, 11, '#e8b04a', 5);
    } },
    { at: { zh: '「书里没有写。」女人说', en: '“The book doesn’t say,” said the woman' }, dur: 3.5, view: [30, 340, 330, 280], draw(k, c, s) {
      const open = 1 - ramp(s, 0.8, 2.4), o = ease(open) * 70; drawer(k, open, 6);
      k.g.save(); k.shape(() => k.g.rect(60, 410, 270, o + 10)); k.g.clip(); sack(k, { bg: false, x: 195, y: 420 + o * 0.6, z: 0.3, rot: 0.08 }); k.g.restore();
      k.box(60 - o * 0.3, 420 + o, 270 + o * 0.6, 80, '#9a6c4f', 5); k.box(168, 420 + o + 32, 54, 11, '#e8b04a', 5);
    } },
  ],
  [
    { at: { zh: '吃晚饭的时候，三个人都没有说话', en: 'At dinner, nobody said anything' }, dur: 4, view: [0, 500, 390, 220], draw: (k, c, s, now) => dinner(k, c, now, { bowls: 1, soy: 1, r: 0.72 + 0.06 * Math.sin(Math.min(s, 3.4) * 4) }) },
    { at: { zh: '爸爸夹菜的手停了', en: 'Dad’s chopsticks stopped' }, dur: 3.5, view: [0, 500, 390, 220], draw: (k, c, s, now) => { const look = ramp(s, 1, 2); dinner(k, c, now, { bowls: 1, soy: 1, r: 0.72 + 0.06 * Math.sin(Math.min(s, 0.6) * 4), dad: { look: 0.9 * look }, aunt: { look: 1, arm: 0.35 }, wei: { look: 0.3 * Math.sin(look * 3) } }); } },
    { at: { zh: '爸爸看着桌子上的酱油瓶', en: 'Dad looked at the soy sauce bottle' }, dur: 4, view: [70, 520, 260, 170], draw: (k, c, s, now) => dinner(k, c, now, { bowls: 1, soy: 1, r: 0.76, dad: { look: 0.9, stop: ramp(s, 0.4, 2) }, aunt: { look: 1, arm: 0.2 } }) },
    { at: { zh: '过了很久，爸爸站起来', en: 'After a long time, Dad stood up' }, dur: 3.5, view: [0, 470, 390, 250], draw: (k, c, s, now) => { const rise = ramp(s, 0.6, 1.8); dinner(k, c, now, { bowls: 1, soy: 1, r: 0.76 - 0.76 * rise, chop: rise < 0.3, rise, dad: { look: 0.4 }, wei: { look: -0.8 * rise } }); } },
    { at: { zh: '他进了阿嬷的房间。姑姑也跟了进去', en: 'He went into Ah Ma’s room. Her aunt went in after him' }, dur: 5, view: [0, 430, 390, 320], draw(k, c, s, now) {
      home(k, now, { incense: 0.3, door: 1, case: 0 }); k.glow(294, 600, 90, 0.2 * Math.max(0, Math.sin(now * 4)) * ramp(s, 3.6, 4.4), '255,226,170');
      const dx = lerp(170, 294, ease(s / 2)), ax = lerp(150, 294, ease(part(s, 1.6, 3.8)));
      k.fade(1 - ramp(s, 1.6, 2.2), () => c.dad(dx, 736, { turn: 0 })); k.fade(1 - ramp(s, 3.2, 3.8), () => aunt(k, ax, 744, { back: 1 }));
      c.wei(110, 748, { sit: 1, look: 1 }); k.box(-60, 712, 240, 18, '#8f6348', 3); k.box(-60, 730, 240, 200, '#6b4632');
    } },
    { at: { zh: '从口袋里拿出照片', en: 'took the photograph out of her pocket' }, dur: 3.5, view: [30, 420, 330, 280], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#3b2a22'); k.glow(195, 520, 280, 0.35); chipPhoto(k, 195, lerp(700, 560, ease(part(s, 0.2, 1.8))), 0, 1.3); } },
    { at: { zh: '店里那块木牌上的「林」', en: 'So the Lim on the wooden plate in the shop' }, dur: 4, view: [30, 420, 330, 280], draw: (k, c, s) => plate(k, s) },
  ],
]);
