// 从 door-80-app src/film/director.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease } from './math.js';

/**
 * 一场戏 = 几段（phase）排着走。每段可以有：
 *   in()      进来时摆好
 *   tick(dt)  每一帧；w 是这场戏的全部状态，画面只看 w
 *   tap / move / up  手指（坐标是 390×780 的画板）
 *   hint      停着不动 3.5 秒才出现的一句；点它 = act()，替你做完，所以没有人会卡住
 *   next      这一段做完去哪（不写就是排在后面的那段）
 * 互动的规矩：不出题、没有对错；动作是人物当下自然会做的事，做了一定有事发生。
 */
export function createScene(def, { still = false, pre } = {}) {
  const d = {
    w: null, name: '', s: 0, now: 0, idle: 0, finger: null, done: false, say: null, buzz: [],
    to(name) { d.name = name; d.s = 0; d.idle = 0; d.w.hand = null; d.w.auto = false; d.cur = def.phases[name]; d.cur.in?.call(d.cur, d.w, d); },
    next() { const i = def.order.indexOf(d.name); if (i < def.order.length - 1) d.to(def.order[i + 1]); else d.done = true; },
    speak(t, style) { if (d.say?.t !== t || d.say?.style !== style) d.say = t ? { t, style } : null; },
    hit(kind = 'soft') { d.buzz.push(kind); },
    get ink() { return def.ink?.(d.w, d) ?? null; },
    get hint() { return d.cur.hint && d.idle > 3.5 && !d.w.auto && !d.finger ? d.cur.hint : null; },
    update(dt) {
      if (d.done) return;
      d.now += dt; d.s += dt; d.idle += dt; d.w.hand = null;
      d.cur.tick?.call(d.cur, d.w, dt, d.s, d);
    },
    down(p) { d.finger = p; d.idle = 0; d.cur.tap?.call(d.cur, d.w, p, d); },
    move(p) { if (!d.finger) return; const v = [p[0] - d.finger[0], p[1] - d.finger[1]]; d.finger = p; d.idle = 0; d.cur.move?.call(d.cur, d.w, p, v, d); },
    up(p) { if (d.finger) d.cur.up?.call(d.cur, d.w, p ?? d.finger, d); d.finger = null; },
    act() { d.idle = 0; d.cur.act?.call(d.cur, d.w, d); },
    paint(kit, cast) {
      const { g } = kit, w = d.w;
      g.save();
      if (w.shake && !still) g.translate(Math.sin(d.now * 70) * 4, 0);
      def.draw(kit, cast, w, d.now, d);
      g.restore();
      kit.finger(w.hand);
      kit.iris(w.iris ?? 1);
    },
  };
  d.w = { iris: 0, ...def.fresh(), ...pre };
  d.to(def.order[0]);
  return d;
}
/** 提示圆点从 a 滑到 b 的一趟（idle 一秒后开始） */
export function slide(d, a, b, speed = 0.55) {
  if (d.finger || d.idle < 1 || d.w.auto) return null;
  const k = (d.now * speed) % 1;
  return [a[0] + (b[0] - a[0]) * ease(k * 1.3), a[1] + (b[1] - a[1]) * ease(k * 1.3), Math.sin(Math.PI * cl(k))];
}
export const pulse = (d, x, y) => slide(d, [x, y], [x, y], 0.8);
