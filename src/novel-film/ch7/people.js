// 从 door-80-app src/film/ch7/people.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { SKIN } from '../kit.js';
import { lerp, mix } from '../math.js';
import { monk } from '../props.js';

// 第七章的人和手上的东西：灯泡、梯子上的店主、门后面坐着的人、站起来的那个人（舍利弗）。平涂、没有五官，原点在脚底。

/** 灯泡：原点在螺口上面，玻璃往下。lit 0 黑掉 → 1 亮；rot 歪一点 */
export function bulb(k, x, y, { lit = 0, z = 1, rot = 0 } = {}) {
  const { g, shape, box, line, dot, at } = k;
  if (lit > 0) k.glow(x, y + 16 * z, 150 * z, 0.75 * lit, '255,226,150');
  at(x, y, () => {
    g.rotate(rot);
    box(-7, -12, 14, 12, '#b9b4aa', 2); for (const a of [-9, -5]) line([[-7, a], [7, a + 2]], '#8f8a80', 1.6);
    shape(() => { g.moveTo(-7, 0); g.bezierCurveTo(-20, 10, -18, 34, 0, 34); g.bezierCurveTo(18, 34, 20, 10, 7, 0); g.closePath(); }, lit > 0 ? mix('#4a4650', '#fff3c4', lit) : '#4a4650');
    if (lit < 0.5) dot(4, 18, 7, 'rgba(18,16,22,.7)'); // 烧黑的那一块
    line([[-9, 12], [-8, 22]], 'rgba(255,255,255,.35)', 2.4);
  }, z);
}

/** 站在梯子上的店主：脚在 y（梯子顶），右手往上伸到 hand [x, y] */
export function keeperUp(k, c, x, y, { hand = null, look = -1 } = {}) {
  const { box, line, dot } = k;
  box(x - 24, y - 62, 48, 50, '#3f5a70', 8); for (const a of [-11, 11]) { box(x + a - 6, y - 20, 12, 18, '#c98f68'); box(x + a - 8, y - 5, 18, 6, '#2d2230', 3); }
  c.keeper(x, y - 50, { look });
  if (hand) { line([[x - 22, y - 108], [lerp(x - 22, hand[0], 0.45) - 8, lerp(y - 108, hand[1], 0.5)], hand], '#e9dccb', 12); dot(hand[0], hand[1], 6, '#c98f68'); }
}
/** 站在地上的店主，朝左。hand 0–1 伸出手 */
export function keeperLeft(k, c, x, y, hand = 0) {
  k.at(x, y, () => { k.box(-24, -62, 48, 50, '#3f5a70', 8); for (const a of [-11, 11]) { k.box(a - 6, -20, 12, 18, '#c98f68'); k.box(a - 8, -5, 18, 6, '#2d2230', 3); } c.keeper(0, -50, { look: 1, point: hand }); }, -1, 1);
}

/** 门后面坐着的人：大部分穿一样颜色、剃了头，从背后看 */
export function listener(k, x, y, z, i = 0) {
  if (i % 7 !== 3) return monk(k, x, y, { z, back: true });
  const { g, shape, dot, at } = k, col = ['#8a7560', '#7d6b5a', '#94806a'][i % 3];
  at(x, y, () => { // 少数几个穿别的衣服、有头发
    shape(() => { g.moveTo(-44, 0); g.quadraticCurveTo(-46, -20, -20, -24); g.lineTo(20, -24); g.quadraticCurveTo(46, -20, 44, 0); g.closePath(); }, mix(col, '#2a1a14', 0.2));
    shape(() => { g.moveTo(-24, -76); g.quadraticCurveTo(0, -85, 24, -76); g.lineTo(28, -12); g.lineTo(-28, -12); g.closePath(); }, col);
    dot(0, -96, 16, '#a0704a'); shape(() => { g.moveTo(-17, -92); g.quadraticCurveTo(-17, -114, 0, -114); g.quadraticCurveTo(17, -114, 17, -92); g.quadraticCurveTo(0, -84, -17, -92); g.closePath(); }, '#2a2018');
  }, z);
}

/** 从坐着的人里站起来的那个人（舍利弗），从背后看。up 0 坐着 → 1 站好 */
export function riser(k, x, y, z, up = 0) {
  if (up < 0.03) return monk(k, x, y, { z, back: true });
  const { g, shape, line, dot, at } = k, robe = '#dda83f', sk = '#a06a45', top = lerp(-76, -150, up), hem = lerp(44, 22, up);
  at(x, y, () => {
    for (const s of [-1, 1]) line([[s * 8, top + 40], [s * 9, -4]], mix(robe, '#5a3414', 0.22), 12);
    shape(() => { g.moveTo(-24, top); g.quadraticCurveTo(0, top - 9, 24, top); g.lineTo(hem, lerp(0, -16, up)); g.lineTo(-hem, lerp(0, -16, up)); g.closePath(); }, robe);
    line([[-20, top + 4], [hem - 4, lerp(-22, -30, up)]], mix(robe, '#5a3414', 0.3), 3);
    dot(0, top - 22, 16, sk); dot(-16, top - 20, 3, sk); dot(16, top - 20, 3, sk);
  }, z);
}

/** 林未捧着的一盘十个鸡蛋 */
export function eggs(k, x, y) {
  const { box, dot } = k;
  box(x - 30, y - 4, 60, 10, '#c9b48e', 3);
  for (let i = 0; i < 10; i++) { const r = i < 5 ? 0 : 1; dot(x - 22 + (i % 5) * 11 + r * 5, y - 7 - r * 6, 6, '#f6ead2'); }
}

/** 坐在桌边的爸爸（朝右）：腿画出来；reach 0–1 伸手拿杯子 */
export function dadSit(k, c, x, y, { reach = 0, stop = 0, look = 0.3 } = {}) {
  const { line, box } = k;
  line([[x - 4, y - 76], [x + 34, y - 72]], '#39405a', 19); line([[x + 34, y - 72], [x + 36, y - 6]], '#39405a', 17); box(x + 26, y - 6, 22, 7, '#8a5a3c', 3);
  c.dad(x, y, { sit: 1, turn: 1, cup: 0, reach, stop, look });
}
/** 爸爸的手在哪（reach 跟 kit.dad 一样算） */
export const dadHand = (x, y, reach) => [x + 36 + reach * 38, y - 82 - reach * 42];
export { SKIN };
