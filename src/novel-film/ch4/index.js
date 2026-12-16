// 从 door-80-app src/film/ch4/index.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { FAR } from '../ch1/street.js';
import { chapter, go, part } from '../shots.js';
import { pencil } from '../props.js';
import { LIE_Y, PAGE, aunty, book, crowd, dirtRoad, echo, ease, fork, halfVan, hands, hotGrove, ironing, kalama, keeperUp, lerp, noodles, phone, ramp, receiver, shop, spray, supper, wideDoor, windowWall, yard } from './props.js';

// 第四章《卡拉玛经》。老师只画背影（衣角有干泥），卡拉玛人没有五官。怎么写见 ../shots.js
const T = { lie: { zh: '一定有人在骗我。', en: 'Somebody is definitely\nlying to me.' } };
const GRAY = '#fdfdfd';
const KITCHEN = [0, 440, 390, 300];
const GROVE = [0, 500, 390, 280];
const lie = (o) => ({ t: T.lie, n: 1, a: 1, sink: 0, y: LIE_Y, size: 0.78, ...o });

/** 饭桌：爸爸坐右边，林未的位子在左边；小柜子上是电话 */
function table(k, c, now, { ring = 0, off = 0, dadLook = 0, dad = 1, dadX = 284, dadTurn = 1, wei = null } = {}) {
  supper(k, now); k.box(14, 598, 92, 12, '#8f6348', 3); k.box(22, 610, 76, 130, '#7b5a45'); phone(k, 60, 598, { ring, off });
  if (dad) c.dad(dadX, 716, { turn: dadTurn, cup: 0, look: dadLook, sit: dadTurn > 0.5 ? 1 : 0 });
  for (const x of [170, 262]) { k.shape(() => k.g.ellipse(x, 634, 26, 7, 0, 0, 7), '#f2ede2'); k.box(x - 22, 630, 44, 8, '#f2ede2', 3); }
  if (wei) c.wei(wei.x, 722, wei);
}
/** 洗车：爸爸拿水管冲车头 */
function wash(k, c, now, { clean = 0.45, water = 1, dadX = 70, dad = 1, wei = null } = {}) {
  yard(k, now); halfVan(k, c, 170, 722, clean);
  if (dad) { c.dad(dadX, 722, { turn: 1, cup: 0, reach: 1 }); spray(k, now, [dadX + 74, 598], [200, 650], water); }
  if (wei) c.wei(wei.x, 728, wei);
}

export const { film: CH4, beats: BEATS4 } = chapter([
  [
    { at: { zh: '面线是林未煮的', en: 'Wei had made the noodles' }, dur: 3.6, view: [40, 360, 320, 280], draw: (k, c, s) => noodles(k, ramp(s, 0.3, 1.8), ramp(s, 2, 2.8)) },
    { at: { zh: '窗边的电话响了', en: 'The phone by the window began to ring' }, dur: 4, view: KITCHEN, draw: (k, c, s, now) => table(k, c, now, { ring: s < 3.4 ? now : 0, dadLook: -1.2 * Math.sin(Math.PI * part(s, 0.6, 2.6)) }) },
    { at: { zh: '林未去接了', en: 'So Wei got it' }, dur: 3, view: KITCHEN, draw: (k, c, s, now) => table(k, c, now, { ring: s < 1.8 ? now : 0, off: s > 1.8, wei: { x: lerp(150, 96, ease(s / 1.6)), walk: go(s, 0, 1.6), look: -1, arm: 0.6 * ramp(s, 1.4, 2) } }) },
    { at: { zh: '「喂？」那边的声音很远', en: '“Hello?” The voice was a long way off' }, dur: 3.5, view: [0, 470, 270, 250], draw: (k, c, s, now) => { table(k, c, now, { off: 1, wei: { x: 96, look: -0.4, arm: 0.3, up: 0.6 } }); receiver(k, 112, 600, [60, 590]); echo(k, 132, 600, now, ramp(s, 0.2, 1)); } },
    { at: { zh: '然后姑姑问，你爸在不在', en: 'Then she asked if Wei’s father was there' }, dur: 3.6, view: KITCHEN, draw: (k, c, s, now) => { const t = ease((s - 0.8) / 2.4); table(k, c, now, { off: 1, dadTurn: s < 0.8 ? 1 : 0, dadX: lerp(284, 450, t), wei: { x: 96, look: 1, arm: 0.3, up: 0.6 } }); receiver(k, 112, 600, [60, 590]); } },
  ],
  [
    { at: { zh: '第二天是星期六', en: 'The next day was Saturday' }, dur: 3.6, view: [60, 470, 330, 270], draw: (k, c, s, now) => { yard(k, now); aunty(k, lerp(400, 290, ease(s / 2)), 724, { step: go(s, 0, 2), look: -1 }); c.wei(150, 728, { look: 1 }); } },
    { at: { zh: '拿出数学簿，翻到最后一页', en: 'Wei carried the cakes through to the kitchen' }, dur: 4.5, view: PAGE, draw: (k, c, s) => { book(k, { ruled: ramp(s, 0.2, 1.6), rows: 5 * part(s, 1.6, 4.2) }); k.fade(1 - ramp(s, 1.5, 1.8), () => k.box(lerp(20, 260, ease(s / 1.5)), 280, 120, 14, '#c9ccd4', 3)); } },
    { at: { zh: '她在底下算', en: 'She did the working underneath' }, dur: 4, view: PAGE, draw: (k, c, s) => { book(k, { work: part(s, 0.2, 3.6) }); pencil(k, lerp(120, 300, part(s, 0.2, 3.6)), 520 + Math.sin(s * 18) * 5); } },
    { at: { zh: '爸爸在外面洗校车', en: 'Her father was outside, washing the van' }, dur: 4, view: [0, 480, 390, 260], draw: (k, c, s, now) => wash(k, c, now, { clean: lerp(0.15, 0.45, ease(s / 3.6)), wei: { x: lerp(420, 330, ease((s - 1.2) / 2)), walk: go(s, 1.2, 3.2), look: -1, hug: 1 } }) },
    { at: { zh: '水冲在轮胎上，很响', en: 'The water drummed on the tyre' }, dur: 2.6, view: [100, 560, 200, 170], draw: (k, c, s, now) => { yard(k, now); halfVan(k, c, 170, 722, 0.45); c.dad(70, 722, { turn: 1, cup: 0, reach: 0.7 }); spray(k, now, [118, 640], [170, 706]); } },
    { at: { zh: '爸爸把水关了', en: 'Her father turned the water off' }, dur: 5, view: [-20, 480, 390, 260], draw: (k, c, s, now) => { const out = ease((s - 2.6) / 2), x = lerp(70, -90, out); wash(k, c, now, { water: 1 - ramp(s, 0, 0.4), dadX: x, wei: { x: 330, look: -1, hug: 1 } }); for (let i = 0; i < Math.floor(part(s, 0.5, 2.4) * 5); i++) k.shape(() => k.g.ellipse(x - 20, 650, 16 + i * 2, 22 + i * 2, 0, 0, 7), null, '#3a6a4a', 3); } },
    { at: { zh: '车只洗了一半', en: 'Half the van was washed' }, dur: 4, view: [40, 480, 350, 260], draw: (k, c, s, now) => wash(k, c, now, { dad: 0, wei: { x: 330, look: -1 + 0.6 * ramp(s, 2, 3), hug: 1 - ramp(s, 1, 2) } }) },
  ],
  [
    { at: { zh: '短头发的女人在熨书', en: 'The woman with the cropped hair was ironing a book' }, dur: 4, view: [30, 380, 330, 240], draw: (k, c, s, now) => ironing(k, now, part(s, 0.2, 3.8)) },
    { at: { zh: '林未把数学簿摊开', en: 'Wei opened the maths book and pushed it up beside the iron' }, dur: 2.6, view: [30, 380, 360, 260], draw: (k, c, s, now) => ironing(k, now, 1, { maths: ramp(s, 0.2, 1.6) }) },
    { at: { zh: '她瞄了一眼最后那块木牌', en: 'She glanced along at the last plate' }, dur: 3, view: [130, 230, 180, 150], draw: (k, c, s, now) => shop(k, c, now, { cam: FAR, empty: 1, alone: 1, over: () => { const x = FAR + 221; k.box(x - 16, 284, 32, 19, '#6f737d', 2); k.line([[x - 6, 288], [x - 6, 300]], '#c2936a', 2.4); k.line([[x - 11, 292], [x - 1, 292]], '#c2936a', 2.4); k.line([[x + 6, 288], [x + 6, 300]], '#c2936a', 2.4); k.line([[x + 1, 292], [x + 11, 292]], '#c2936a', 2.4); k.glow(x, 294, 60, 0.6 * ramp(s, 0.4, 1.6)); } }) },
    { at: { zh: '女人今天没有拿纸出来', en: 'The woman didn’t bring out any paper today' }, dur: 2.4, view: PAGE, draw: (k, c, s) => { book(k); pencil(k, 300, lerp(300, 560, ease(s / 1.8)), lerp(1.2, 0.55, ease(s / 1.8))); } },
    { at: { zh: '林未写得很快', en: 'Wei wrote it fast' }, dur: 2.8, view: PAGE, draw: (k, c, s) => { const t = part(s, 0.1, 2.3); book(k); pencil(k, lerp(70, 320, t), LIE_Y + 18 + (t < 1 ? Math.sin(s * 22) * 6 : 0)); }, ink: (s) => lie({ n: part(s, 0.1, 2.3) }) },
    { at: { zh: '字沉下去了。表还在', en: 'It sank. The table stayed' }, flow: 1, dur: 3.6, view: PAGE, draw: (k, c, s) => { book(k); for (const i of [0, 1, 2]) { const q = part(s, 0.6 + i * 0.4, 2.4 + i * 0.4); if (q > 0 && q < 1) k.fade(1 - q, () => k.shape(() => k.g.ellipse(195, LIE_Y, 20 + q * 120, 6 + q * 30, 0, 0, 7), null, '#b9c6d8', 3)); } }, ink: (s) => lie({ sink: ramp(s, 0.4, 3) }) },
    { at: { zh: '女人带她走到一扇很宽的门前面', en: 'The woman took her to a very wide door' }, dur: 4, view: [30, 330, 360, 420], draw: (k, c, s, now) => shop(k, c, now, { cam: 250, empty: 1, alone: 1, over: () => { k.box(430, 300, 200, 292, '#3a271f'); wideDoor(k, 452, 592, 0); keeperUp(k, c, lerp(380, 420, ease(s / 1.8)), 724, { look: 1, point: ramp(s, 1.6, 2.2) }); c.wei(lerp(320, 372, ease(s / 2)), 740, { look: 1, walk: go(s, 0, 1.9) }); } }) },
    { at: { zh: '上次你是一个人去问的', en: 'Last time you went and asked by yourself' }, flow: 1, dur: 3.4, view: [30, 330, 360, 420], draw: (k, c, s, now) => shop(k, c, now, { cam: 250, empty: 1, alone: 1, over: () => { k.box(430, 300, 200, 292, '#3a271f'); wideDoor(k, 452, 592, ramp(s, 0.8, 2.8)); keeperUp(k, c, 420, 724, { look: 1, point: 1 - ramp(s, 0.2, 0.8) }); c.wei(372, 740, { look: 1 }); } }) },
  ],
  [
    { at: { zh: '门后面是下午，很热', en: 'Behind the door it was afternoon, and hot' }, dur: 4.5, view: [0, 440, 390, 330], draw: (k, c, s, now) => { dirtRoad(k, c, now, s); c.wei(lerp(-30, 150, ease(s / 3.8)), 750, { walk: go(s, 0, 3.8), look: 1 }); } },
    { at: { zh: '树林里已经坐了很多人', en: 'A great many people were sitting under the trees already' }, dur: 3.6, view: [0, 470, 390, 300], draw: (k, c, s, now) => { hotGrove(k, now); crowd(k, now); const x = lerp(420, 330, ease(s / 2)), w = go(s, 0, 2), hands = 8 * ramp(s, 2.2, 2.8); k.at(x, 740, () => { k.box(-16, -96, 32, 84, '#c9714a', 8); k.dot(0, -110, 14, '#a8683f'); k.line([[-7, -14], [-7 + Math.sin(w * 7) * 6, 0]], '#a8683f', 8); k.line([[7, -14], [7 - Math.sin(w * 7) * 6, 0]], '#a8683f', 8); k.line([[-14, -86], [-2, -66 - hands]], '#c9714a', 8); k.line([[14, -86], [2, -66 - hands]], '#c9714a', 8); }); } },
    { at: { zh: '林未想了想，也站直了', en: 'Wei thought about it. Then she stood up straight too' }, dur: 2.6, view: [120, 560, 270, 220], draw: (k, c, s, now) => { hotGrove(k, now); crowd(k, now); c.wei(300, 750 - 6 * ramp(s, 0.6, 1.2), { look: 0 }); } },
    { at: { zh: '前面坐满了', en: 'The front was full' }, dur: 5, view: GROVE, draw: (k, c, s, now) => { kalama(k, c, now, s < 3.6 ? { noWei: 1 } : { wei: { hug: ramp(s, 3.8, 4.6) } }); if (s < 3.6) c.wei(lerp(400, 72, ease(s / 3.4)), 764, { walk: go(s, 0, 3.4), look: -1 }); } },
    { at: { zh: '她认得那个泥', en: 'She knew that mud' }, dur: 2.6, view: [160, 620, 170, 150], draw: (k, c, s, now) => { kalama(k, c, now, { wei: { hug: 1 } }); k.glow(236, 740, 70, 0.4 * ramp(s, 0.3, 1.4), '255,230,170'); } },
    { at: { zh: '这样也好。几百个卡拉玛人', en: 'It wasn’t a bad place to be' }, dur: 3, view: GROVE, draw: (k, c, s, now) => kalama(k, c, now, { wei: { hug: 1, look: 1 } }) },
    { at: { zh: '前排一个白胡子的老人转过头来', en: 'An old man with a white beard, near the front' }, dur: 3, view: [60, 560, 230, 200], draw: (k, c, s, now) => kalama(k, c, now, { elder: { turn: -1.4 * ramp(s, 0.4, 1.2) }, wei: { arm: 0.6 * (1 - ramp(s, 1, 1.8)), up: 1.4 * (1 - ramp(s, 1, 1.8)) } }) },
    { at: { zh: '林未差一点站起来', en: 'Wei very nearly stood up' }, dur: 3, view: GROVE, draw: (k, c, s, now) => kalama(k, c, now, { up: ramp(s, 0, 0.6), wei: { look: 1, hug: 1 - ramp(s, 0.4, 1), arm: 0.3 * ramp(s, 0.4, 1) } }) },
  ],
  [
    { at: { zh: '他开始一条一条地说', en: 'He began to go through them one at a time' }, dur: 2.2, view: [20, 480, 350, 300], draw: (k, c, s, now) => hands(k, now, 0) },
    { at: { zh: '三根手指', en: 'Three fingers.' }, flow: 1, dur: 3, view: [20, 480, 350, 300], draw: (k, c, s, now) => hands(k, now, 3 * part(s, 0.2, 2.6)) },
    { at: { zh: '讲得通。她的算式就讲得通', en: 'Reasoning. Her sums were reasoning' }, flow: 1, dur: 3.2, view: [20, 480, 350, 300], draw: (k, c, s, now) => hands(k, now, 3 + (s < 1.6 ? part(s, 0.2, 1.4) : 1 + 0.6 * part(s, 1.6, 2.8) + 0.4 * ramp(s, 2.8, 3.1))) },
    { at: { zh: '九条了', en: 'That made nine' }, flow: 1, dur: 3, view: [20, 480, 350, 300], draw: (k, c, s, now) => hands(k, now, 5 + 4 * part(s, 0.2, 2.6)) },
    { at: { zh: '小指停在半空', en: 'The little finger stayed where it was' }, flow: 1, dur: 2.6, view: [160, 480, 210, 250], draw: (k, c, s, now) => hands(k, now, 9, { wiggle: 1 }) },
    { at: { zh: '十条路都堵住了', en: 'All ten roads were shut' }, flow: 1, dur: 2.4, view: [20, 480, 350, 300], draw: (k, c, s, now) => hands(k, now, 9 + part(s, 0.2, 1.4)) },
    { at: { zh: '然后她想到那辆洗了一半的校车', en: 'Then she thought of the van, half washed' }, dur: 3, view: [40, 500, 350, 240], draw: (k, c, s, now) => { wash(k, c, now, { dad: 0 }); k.box(-300, -100, 1000, 1100, `rgba(60,40,30,${(0.35 * (1 - ramp(s, 0, 1.2))).toFixed(3)})`); } },
    { at: { zh: '只有最后换了', en: 'Only the end had changed' }, dur: 3.2, view: GROVE, draw: (k, c, s, now) => kalama(k, c, now, { glow: 0.5 + 0.35 * ramp(s, 0.3, 2.4), wei: { look: 1 } }) },
  ],
  [
    { at: { zh: '树林里很安静', en: 'It was very quiet under the trees' }, dur: 3, view: GROVE, draw: (k, c, s, now) => kalama(k, c, now, { dim: 0.25 * ramp(s, 0.2, 2), wei: { hug: 1 } }) },
    { at: { zh: '如果真有另一个世界', en: 'If there is another world' }, dur: 3.4, view: [20, 400, 350, 380], draw: (k, c, s, now) => fork(k, now, part(s, 0.2, 3), 0) },
    { at: { zh: '如果没有另一个世界', en: 'And if there is no other world' }, flow: 1, dur: 3.4, view: [20, 400, 350, 380], draw: (k, c, s, now) => fork(k, now, 1, part(s, 0.2, 3)) },
    { at: { zh: '数学老师管这个叫分情况讨论', en: 'In maths you call that taking cases' }, dur: 4, view: PAGE, draw: (k, c, s) => book(k, { rows: 5, cases: part(s, 0.2, 3.8) }) },
    { at: { zh: '会有报应，不会有报应', en: 'It comes back on you, or it doesn' }, dur: 4, view: PAGE, draw: (k, c, s) => book(k, { rows: 5, cases: part(s, 0.2, 3.8), four: 1 }) },
    { at: { zh: '白胡子老人的手本来抱在胸前', en: 'Wei looked at their faces' }, dur: 3, view: [60, 560, 230, 200], draw: (k, c, s, now) => kalama(k, c, now, { elder: { open: ramp(s, 0.8, 1.6) }, wei: { look: 1 } }) },
    { at: { zh: '这一次有人笑了', en: 'This time somebody did laugh' }, dur: 3.4, view: GROVE, draw: (k, c, s, now) => { kalama(k, c, now, { noWei: 1, laugh: ramp(s, 0.6, 1.2) }); k.shape(() => { k.g.moveTo(-30, 770); k.g.quadraticCurveTo(40, 730, 120, 760); k.g.lineTo(130, 790); k.g.lineTo(-30, 790); k.g.closePath(); }, '#7a5a3a'); c.wei(72, 760, { look: 1 }); } },
  ],
  [
    { at: { zh: '熨斗还是热的', en: 'The iron was still hot' }, dur: 2.4, view: [30, 380, 330, 240], draw: (k, c, s, now) => ironing(k, now, 1, { maths: 1 }) },
    { at: { zh: '数学簿摊在柜台上', en: 'The maths book lay open on the counter' }, dur: 4.4, view: PAGE, hand: { rub: 0 }, draw: (k, c, s) => { book(k, { gray: ramp(s, 0.2, 3.6) }); k.fade(1 - ramp(s, 3.8, 4.4), () => pencil(k, 195 + Math.sin(s * 8) * 120, LIE_Y + 10 + Math.sin(s * 3) * 14)); }, ink: (s) => lie({ a: part(s, 1.2, 3.4), color: GRAY }) },
    { at: { zh: '林未看着它。五行', en: 'Wei looked at it. Five rows' }, dur: 3.4, view: PAGE, draw: (k, c, s) => book(k, { gray: 1, glowRow: s < 3 ? Math.floor(part(s, 0.2, 2.8) * 5) : -1 }), ink: (s) => lie({ color: GRAY, a: s < 2.9 ? 0.7 : 1 }) },
    { at: { zh: '我是拿回去检查', en: 'I’m taking it back to check it' }, dur: 2.4, view: PAGE, draw: (k, c, s) => book(k, { gray: 1, shut: s > 0.8 ? 1 : 0 }), ink: (s) => lie({ color: GRAY, a: 1 - ramp(s, 0.4, 0.8) }) },
  ],
  [
    { at: { zh: '回到家，她在表的右边加了一栏', en: 'At home she ruled another column' }, dur: 5, view: PAGE, draw: (k, c, s) => { book(k, { col: ramp(s, 0.2, 1.2), colRows: 5 * part(s, 1.4, 4.6) }); pencil(k, lerp(300, 340, part(s, 1.4, 4.6)), 300 + 150 * part(s, 1.4, 4.6) + Math.sin(s * 16) * 4); } },
    { at: { zh: '谁说的对，这一栏没有告诉她', en: 'The column didn’t tell her' }, dur: 2.2, view: PAGE, draw: (k, c, s) => book(k, { col: 1, colRows: 5, shut: s > 1 ? 1 : 0 }) },
    { at: { zh: '校车还是一边白，一边灰', en: 'She shut the book and went outside' }, dur: 6, view: [0, 480, 390, 260], draw: (k, c, s, now) => { const t = part(s, 0.3, 5.6), jump = s > 3 ? Math.abs(Math.sin(s * 5)) * 26 : 0; wash(k, c, now, { dad: 0, clean: lerp(0.45, 0.8, t), wei: { x: 350, look: -1, arm: 1, up: s > 3 ? 1 : 0.2 } }); if (s < 3) spray(k, now, [404, 660], [300, 660]); else { k.line([[408, 604 - jump], [330, 560 - jump]], '#a8785a', 5); k.box(312, 548 - jump, 28, 20, '#e9dccb', 4); } } },
    { at: { zh: '爸爸把扫把接过去', en: 'He took the broom' }, dur: 4, view: [0, 480, 390, 260], draw: (k, c, s, now) => { const w = Math.sin(s * 4) * 20; wash(k, c, now, { dad: 0, clean: lerp(0.8, 1, part(s, 0.4, 3.8)), wei: { x: 120, look: 1, arm: 0.8 } }); c.dad(250, 722, { turn: 1, cup: 0, reach: 1 }); k.line([[324, 598], [300 + w, 572]], '#a8785a', 5); k.box(286 + w, 560, 28, 16, '#e9dccb', 4); spray(k, now, [178, 660], [170, 706]); } },
    // 只演爸爸回答，天上不加光和云：画面不替书说阿嬷在哪里
    { at: { zh: '高一点', en: 'Somewhere a bit higher up' }, dur: 3.4, view: [60, 330, 330, 420], draw: (k, c, s, now) => { wash(k, c, now, { dad: 0, clean: 1, wei: { x: 120, look: 1 } }); c.dad(250, 722, { turn: 1, cup: 0, reach: 0.3, stop: 0.4 }); } },
    { at: { zh: '屋里的电话响了', en: 'Indoors, the phone began to ring' }, dur: 3, view: [20, 430, 370, 320], draw: (k, c, s, now) => { windowWall(k, () => k.box(100, 440, 190, 180, '#2a2430')); phone(k, 195, 606, { ring: now }); c.dad(330, 722, { turn: 1, cup: 0, reach: 1 - ramp(s, 0.3, 0.9), stop: ramp(s, 0.3, 0.9) }); c.wei(70, 728, { look: 1 }); } },
    { at: { zh: '林未把话筒举出窗口', en: 'Wei held the receiver out through the window' }, dur: 3.6, view: [20, 430, 370, 320], draw: (k, c, s, now) => { const t = ease(s / 1.6); windowWall(k, () => { k.box(100, 440, 190, 180, '#2a2430'); c.wei(170, 668, { look: 1, arm: 1, up: 0.4 }); }); phone(k, 195, 606, { off: 1 }); receiver(k, lerp(220, 298, t), lerp(600, 548, t), [195, 590], -1.4); c.dad(lerp(340, 326, ramp(s, 1.4, 2.6)), 722, { turn: 1, cup: 0, look: -0.6 * ramp(s, 1.4, 2.6) }); if (s > 2) echo(k, 304, 540, now); } },
    { at: { zh: '电话就在窗台下面', en: 'The phone itself was just under the sill' }, dur: 3.2, view: [20, 430, 370, 320], draw: (k, c, s, now) => { const r = ramp(s, 0.3, 1.6); windowWall(k, () => { k.box(100, 440, 190, 180, '#2a2430'); c.wei(170, 668, { look: 1, arm: 1 - r, up: 0.4 * (1 - r) }); }); phone(k, 195, 606, { off: s < 1.6 ? 1 : 0 }); if (s < 1.6) receiver(k, lerp(298, 220, r), lerp(548, 596, r), [195, 590], -1.4); k.at(290, 722, () => c.dad(0, 0, { turn: 1, cup: 0, reach: ramp(s, 0.2, 1.4) * (1 - ramp(s, 2, 3)) }), -1, 1); } },
  ],
]);
