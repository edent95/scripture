// 从 door-80-app src/film/shots.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl } from './math.js';
import { slide } from './director.js';

/**
 * 第 2 章起的写法：一个镜头一张画。每节小说 = 一串镜头：
 *   at    { zh, en } 从正文哪一段开始（那一段里的几个字）
 *   dur   演几秒，演完停住等人读
 *   view  [x, y, 宽, 高] 一定要看得见的那一块
 *   flow  接着上一个镜头的画面演（不写就是切过去）
 *   draw  (k, c, s, now) 画这一刻；s 停住以后就不动了，now 一直走（雨、火、星星用它）
 *   ink   (s) 纸上的字 { t:{zh,en}, n 写到哪 0–1, a 浓淡, sink, y, size, color }
 *   hand  { hint:{zh,en}, dur } 可以全屏自己动手：手指拖多少，画面就走多少；rub: 第几张要涂的纸
 */
export function chapter(sections) {
  const defs = [], beats = [], extra = [];
  sections.forEach((shots, scene) => {
    const of = Object.fromEntries(shots.map((x, i) => [`s${i}`, x]));
    defs.push({
      order: Object.keys(of), fresh: () => ({}),
      phases: Object.fromEntries(Object.entries(of).map(([id, x]) => [id, {
        // 多留一点：停住的那一格不能已经跳到下一个镜头
        tick(w, dt, s, d) { if (s > x.dur + 0.2) d.next(); },
      }])),
      draw: (k, c, w, now, d) => of[d.name].draw(k, c, d.s, now),
      ink: (w, d) => of[d.name].ink?.(d.s),
    });
    shots.forEach((x, i) => {
      const b = { scene, at: x.at, until: [`s${i}`, x.dur], view: x.view };
      if (x.wide) b.wide = x.wide;
      if (!x.flow) b.from = [`s${i}`, 0];
      if (x.hand?.rub !== undefined) b.rub = x.hand.rub;
      else if (x.hand) { b.play = { scene: sections.length + extra.length, hand: ['go', 0], until: ['go', 999] }; extra.push(byHand(x)); }
      beats.push(b);
    });
  });
  return { film: [...defs, ...extra], beats };
}
/** 同一张画，换成手指推着走；点提示会自己演完 */
function byHand(x) {
  const len = x.hand.dur ?? x.dur;
  return {
    order: ['go'], fresh: () => ({ t: 0, end: 0 }),
    phases: { go: {
      hint: x.hand.hint,
      tick(w, dt, s, d) { w.iris = 1; if (w.auto) w.t += dt; if (w.t >= len) { w.t = len; w.end += dt; if (w.end > 1.6) d.next(); } w.hand = w.t < 0.1 ? slide(d, x.hand.from ?? [120, 560], x.hand.to ?? [270, 560]) : null; },
      tap(w, p, d) { w.t += 0.15; d.hit(); },
      move(w, p, v, d) { const was = Math.floor(w.t * 2); w.t += Math.hypot(v[0], v[1]) / 620 * len; if (Math.floor(w.t * 2) > was) d.hit(); },
      act(w) { w.auto = true; },
    } },
    draw: (k, c, w, now) => x.draw(k, c, w.t, now),
    ink: (w) => x.ink?.(w.t),
  };
}
/** 走路：a 到 b 秒之间有脚步，停住就站好 */
export const go = (s, a, b) => (s > a && s < b ? s : 0);
export const part = (s, a, b) => cl((s - a) / (b - a));
