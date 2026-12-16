// 从 door-80-app src/film/play.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { createScene } from './director.js';
import { cl, ease, lerp } from './math.js';

/**
 * 正文上面固定的那块画面：读到哪一段，就演到哪一刻（一刻 = 一个 beat，列在 ch1/beats.js）。
 * 时间写成 [哪一段, 第几秒]。
 */
export function reached(d, def, [name, sec]) {
  const a = def.order.indexOf(d.name), b = def.order.indexOf(name);
  return d.done || a > b || (a === b && d.s >= sec);
}
/** 没有人动手时替他做：进到这一段 0.8 秒后开始，每隔 0.8 秒一下 */
export function drive(d, dt) {
  if (d.cur.act && !d.w.auto && d.s > 0.8 && d.now - (d.did ?? -9) > 0.8) { d.did = d.now; d.act(); }
  d.update(dt);
  d.buzz.length = 0;
}
/** 快转到某一刻（只算不画） */
export function openAt(def, mark, opt) {
  const d = createScene(def, opt);
  for (let i = 0; i < 6000 && !reached(d, def, mark); i++) { if (d.name === mark[0]) d.update(1 / 30); else drive(d, 1 / 30); } // 到了那一段就不替他动手，留给画面里演
  return d;
}
/** 把画板上的 [x, y, 宽, 高] 整块放进 W×H 的画面（上面 top 给状态栏、下面 low 要化开，都只露背景）。wide：背景画到多宽，再宽就露馅 */
export function frame([x, y, w, h], W, H, top = 0, low = 0, wide = 510) {
  const z = Math.max(Math.min(W / w, (H - top - low) / h), W / wide);
  const half = W / z / 2, cx = wide > 510 ? x + w / 2 : cl(x + w / 2, 195 - wide / 2 + half, 195 + wide / 2 - half);
  return { z, x: W / 2 - cx * z, y: top + (H - top - low) / 2 - (y + h / 2) * z };
}
/**
 * 放映员。go(i)：读到第 i 刻了。往下读一刻就接着演（没演完的快转赶上）；跳着读、往回读就直接切过去。
 * 演到那一刻停住，剧情不动，雨、火、星星照样动：所以画面永远不会跑在字前面。
 */
export function createReel(defs, beats, { still = false } = {}) {
  const starts = beats.map((b, i) => b.from ?? beats[i - 1].until);
  let i = -1, d = null, cam = null, size = [390, 340, 0, 0], cut = 1;
  const b = () => beats[i], def = () => defs[b().scene], goal = () => frame(b().view, ...size, b().wide ?? def().wide ?? 510);
  const tidy = () => { d.w.iris = 1; d.w.hand = null; d.buzz.length = 0; Object.assign(d.w, b().set); };
  const reel = {
    get index() { return i; },
    get scene() { return d; },
    get cam() { return cam; },
    get held() { return i >= 0 && reached(d, def(), b().until); },
    size(W, H, top, low = 0) { size = [W, H, top, low]; if (i >= 0) cam = goal(); },
    go(n) {
      if (n === i) return;
      const flow = !still && i >= 0 && n === i + 1 && !beats[n].from && beats[n].scene === b().scene;
      i = n;
      if (!flow) { d = openAt(def(), still ? b().until : starts[i], { still }); cam = goal(); cut = still ? 1 : 0; }
      d.did = d.now; tidy();
    },
    step(dt) {
      if (i < 0) return;
      cut = Math.min(1, cut + dt / 0.45);
      const to = goal(), k = still ? 1 : 1 - Math.exp(-dt * 3.2);
      cam = { z: lerp(cam.z, to.z, k), x: lerp(cam.x, to.x, k), y: lerp(cam.y, to.y, k) };
      if (still) return;
      const late = !reached(d, def(), starts[i]);
      for (let n = late ? 3 : 1; n > 0 && !reel.held; n--) { if (b().wait && !late) d.update(dt); else drive(d, dt); }
      if (reel.held) { d.now += dt; d.w.walk = 0; }
      tidy();
    },
    paint(kit, cast) {
      if (i < 0) return;
      kit.at(cam.x, cam.y, () => d.paint(kit, cast), cam.z);
      if (cut < 1) kit.fade(1 - ease(cut), () => kit.box(0, 0, size[0], size[1], '#0b0816'));
    },
  };
  return reel;
}
/** 找出正文里的那一段：整段就是这几个字的优先，不然找含有这几个字的 */
export function blockWith(blocks, words) {
  const plain = blocks.map((b) => (b.type === 'p' ? b.text.map((x) => x[0]).join('') : '')), whole = plain.indexOf(words);
  return whole >= 0 ? whole : plain.findIndex((x) => x.includes(words));
}
/** 读到第 block 段时该演第几刻。at 是每一刻从哪一段开始 */
export const beatAt = (at, block) => { let n = 0; at.forEach((x, i) => { if (x <= block) n = i; }); return n; };
