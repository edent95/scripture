// 《中论颂》第 12 品的画面：苦是谁造的。零件与光色照第 1 品（mula）。
// 这一品的说法：红的罐子 = 苦（正文第一段说明了）；陶轮 = 「造」；自己 = 蓝白光，别人 = 淡紫光；ghost 散开的一圈小点 = 找不到的那个人；一盏盏灯 = 蕴。
import { L, LAMP, OCHRE, PALE, R, RED, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '说法一共四种', set: 'four', dur: 8, p: {} },
  { at: '把苦当成一件造好的成品', set: 'made', dur: 7, p: {} },
  { at: '正是依靠这些蕴', set: 'lamps', dur: 7.5, p: {} },
  { at: '要是这些蕴和那些蕴', set: 'gap', dur: 7.5, p: {} },
  { at: '把苦拿开', set: 'self', dur: 7.5, p: {} },
  { at: '交到这个人手上', set: 'given', dur: 7.5, p: {} },
  { at: '那个别人又是谁', set: 'trace', dur: 8, p: {} },
  { at: '别人造的也一样讲不通', set: 'mirror', dur: 7.5, p: {} },
  { at: '苦也不是', set: 'alone', dur: 7, p: {} },
  { at: '两边都造不成', set: 'both', dur: 7.5, p: {} },
  { at: '苦怎么会是没有原因的', set: 'none', dur: 7, p: {} },
  { at: '外面的种种东西', set: 'world', dur: 8, p: {} },
];
export const OTHER = '196,164,236', WOE = '#a83a30';

const sets = (K) => {
  const { g, at, ell, light, path, seg, sky, water, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, plain, rice, road, feet, who, ask, ans, wheel, disc, turning, bank, house, smoke } = M;
  const { veil, hills, flood, glow, tree, hut } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  /** 红罐子：苦 */
  const woe = (x, y, h, a = 1) => { glow(x, y - h * 0.45, h * 1.3, RED, 0.42 * a); veil(a, () => M.pot(x, y, h, WOE)); };
  const other = (x, y, a = 1, r = 5.4) => light(x, y, r * (1 + 0.05 * Math.sin(T.now * 1.8 + x)), OTHER, a);
  /** 找不到的那个人：光散成一圈小点 */
  const ghost = (x, y, a, c = LAMP) => { if (a <= 0.02) return; for (let n = 0; n < 16; n++) { const q = n * 2.4 + T.now * 0.15, r = 6 + RND[n] * 13; ell(x + Math.cos(q) * r, y + Math.sin(q) * r, 1.3, 1.3); K.fill(`rgba(${c},${a * (0.4 + 0.5 * RND[n + 30])})`); } };
  const five = (x, y, d, on) => { for (let n = 0; n < 5; n++) M.lamp(x + n * d, y - 14 + (n % 2) * 26, 1.2, on(n)); };
  const scenes = {
    // 四种说法：自己造；别人造好送来；两个人围着一只轮子；空地上凭空多出一只
    four: (t) => {
      plain(150, '#24282e'); trees(160); const [a, b, c, d] = [0, 0.23, 0.46, 0.7].map((n) => t(0.01 + n, 0.16 + n));
      veil(a, () => { disc(92, 188, 0.78, 3); woe(92, 182, 40); who(142, 176, 1); });
      veil(b, () => { const u = t(0.26, 0.44); feet(400, 330, 186, 0.8); woe(lerp(350, 296, u), 190, 40); other(lerp(374, 322, u), 176); who(258, 180, 1); });
      veil(c, () => { disc(98, 256, 0.78, 3); woe(98, 250, 40); who(46, 244, 1); other(150, 244); });
      veil(d, () => { faint(1 - t(0.76, 0.92), () => woe(298, 260, 42)); motes(298, 262, 30, 50, 1, 22); });
    },
    // 造好的成品，慢慢只剩虚线；轮子还在转
    made: (t) => {
      plain(192, '#2a2a30'); trees(200); const k = t(0.25, 0.9); wheel(200, 232, 1.5, 4 * (1 - 0.6 * k), -1); veil(1 - k, () => woe(200, 222, 80)); veil(k, () => faint(1, () => M.pot(200, 222, 80, WOE), 1)); motes(200, 210, 40, 70, k * 0.8, 26); ans(326, 246); ask(70, 246);
    },
    // 一排灯点着另一排灯
    lamps: (t) => {
      sky(1); hills(170); flood('#24262e', 176); seg(L, 176, R, 176, PALE, 0.5, 1); T.grass(186, 290, 80); trees(186); const q = (n) => t(0.12 + n * 0.12, 0.3 + n * 0.12);
      five(26, 238, 33, () => 1); five(238, 238, 33, (n) => q(n)); for (let n = 0; n < 5; n++) lean(36 + n * 33, 200, 246 + n * 33, 200, t(0.02 + n * 0.12, 0.14 + n * 0.12) * (1 - 0.65 * t(0.8, 1)), 8, 34 + n * 7);
    },
    // 两排灯隔着一条河：这边亮着，那边怎么也点不着
    gap: (t) => {
      sky(1); hills(166); water(0, 5, 0.03, 182); const w = t(0.05, 0.6) * 34; bank([[L, 210], [60, 204], [150 - w, 206], [176 - w, 226], [170 - w, 300]], '#2a2c30'); bank([[232 + w, 300], [226 + w, 230], [252 + w, 208], [360, 204], [R, 210]], '#2a2c30');
      trees(210, [[-250, 1], [-120, 0.8], [560, 0.9], [690, 1]]); const o = 1 - t(0.35, 0.75); g.save(); g.translate(-w, 0); five(6, 244, 31, () => 1); g.restore(); g.save(); g.translate(w, 0); five(270, 244, 31, () => o); for (let n = 0; n < 5; n++) smoke(276 + n * 31, 214, 34, 0.7 * (1 - o)); g.restore(); lean(150 - w, 210, 262 + w, 210, o * 0.9, 12, 40); motes(200, 190, 30, 30, 1 - o, 18);
    },
    // 把红罐子拿开，轮子边上那个人也找不到了
    self: (t) => {
      plain(192, '#2a2a30'); trees(200); hut(-60, 208, 1.2); const k = t(0.12, 0.55), b = t(0.5, 0.85); wheel(190, 232, 1.3, 3 * (1 - k), -1); const X = lerp(190, 310, k), Y = lerp(222, 246, k) - Math.sin(Math.PI * k) * 60;
      veil(1 - 0.75 * b, () => woe(X, Y, 62)); lean(112, 206, 176, 196, 1 - t(0.1, 0.3), 8, 10); M.mat(104, 224, 18); who(104, 210, 1 - b, 6); ghost(104, 210, b);
    },
    // 罐子递过去，那一头的草垫上找不到接的人
    given: (t) => {
      plain(186, '#26282c'); trees(196); road(236, 20); const u = t(0.05, 0.6), b = t(0.45, 0.8); feet(-20, lerp(20, 190, u), 246, 0.8); woe(lerp(66, 236, u), 240, 56); other(lerp(26, 192, u), 216, 1, 6);
      M.mat(322, 232, 20); who(322, 218, 1 - b, 6); ghost(322, 218, b);
    },
    // 顺着脚印走到别人的院子：轮子空着，一个人也没有
    trace: (t) => {
      sky(1); hills(170); flood('#26282c', 176); road(240, 22); trees(186, [[-240, 0.9], [-120, 0.7], [560, 0.9]]); hut(330, 206, 1.7, 1, 0.15); const u = t(0.02, 0.75), b = t(0.6, 0.95); feet(-20, 300, 238, 0.8); woe(40, 246, 46); who(lerp(74, 226, u), 226, 1, 5.6); disc(272, 226, 0.8, 0); ghost(330, 184, b, OTHER); motes(330, 190, 24, 40, b, 14);
    },
    // 一棵树的两边：那边的别人，也有自己的轮子、自己的罐子，和这边一模一样
    mirror: (t) => {
      plain(180, '#28282e'); trees(188); const k = t(0.12, 0.7);
      for (const [x, d, a] of [[290, 1, 1], [110, -1, k]]) veil(a, () => { disc(x, 232, 1, 3); woe(x, 224, 54); (d > 0 ? other : who)(x + d * 62, 216, 1, 6); }); if (k < 0.98) who(48, 216, 1 - k, 6);
      tree(200, 252, 1.12);
    },
    // 没有做罐子的人：轮子自己转，泥还是一团泥，罐子只是虚线
    alone: (t) => {
      plain(192, '#2a2a30'); trees(200); const k = t(0.1, 0.5), b = t(0.5, 0.9), w = 1 - t(0.6, 0.95); wheel(200, 234, 1.5, 4 * w, -1); at(200, 221, 0, () => { g.scale(1.5, 1.5); M.lump(0); }); turning(200, 234, 1.6, w, 4); veil(k, () => faint(1, () => M.pot(200, 221, 86, WOE), 1 - 0.5 * b)); glow(200, 190, 80, RED, 0.25 * (1 - b)); motes(200, 190, 40, 60, b, 26);
    },
    // 两个人坐到同一只轮子边：各自都散开，罐子也没了
    both: (t) => {
      plain(192, '#2a2a30'); trees(200); const u = t(0.02, 0.28), a = t(0.32, 0.55), b = t(0.5, 0.72), c = t(0.65, 0.95); wheel(200, 232, 1.35, 4 * (1 - c), -1); veil(1 - c, () => woe(200, 222, 66)); veil(c, () => faint(1, () => M.pot(200, 222, 66, WOE), 1));
      const x = lerp(40, 104, u), X = lerp(360, 296, u); who(x, 212, 1 - a, 6); ghost(x, 212, a); other(X, 212, 1 - b, 6); ghost(X, 212, b, OTHER); lean(116, 210, 176, 200, u * (1 - a), 8, 12); lean(284, 210, 224, 200, u * (1 - b), 8, 12);
    },
    // 空空的天上冒不出罐子：虚线的罐子一只只淡掉，水面上什么也没落下来
    none: (t) => {
      sky(1); hills(166); water(0, 5, 0.03, 176); bank([[L, 262], [60, 250], [170, 246], [280, 252], [R, 262]], '#262c30');
      [[84, 92, 0, 44], [200, 128, 0.14, 58], [312, 84, 0.28, 46], [-110, 100, 0.1, 50], [500, 110, 0.22, 52], [-280, 80, 0.2, 44], [660, 90, 0.05, 44]].forEach(([x, y, d, h]) => { const u = t(0.02 + d, 0.16 + d), v = t(0.4 + d, 0.68 + d); veil(u, () => faint(1, () => M.pot(x, y + 14 * v, h, WOE), 1 - 0.55 * v)); motes(x, y, 20, 40, v, 16); }); ask(64, 262); ans(330, 262);
    },
    // 山、树、房子、罐子、稻子：天亮了，都在那里，一样靠着一样
    world: (t) => {
      sky(1); dawn(0.45 * t(0.2, 1)); hills(160); flood('#28302c', 166); seg(L, 166, R, 166, OCHRE, 0.7, 1); T.grass(176, 290, 100); trees(180, [[-260, 1], [-140, 0.8], [560, 0.9], [690, 1]]); const z = t(0.35, 0.85);
      tree(62, 222, 1.05); house(204, 214, 0.85, [1, 1, 1, 1, 1, 1], 0.9); M.pot(300, 256, 46); for (let n = 0; n < 5; n++) rice(344 + n * 17, 236 + (n % 2) * 12, 0.46, lerp(3, 9, t(0.05, 0.6))); woe(124, 262, 38);
      lean(76, 214, 150, 206, z, 9, 14); lean(258, 206, 292, 224, z, 8, 10); lean(318, 236, 346, 226, z, 7, 8); lean(142, 248, 280, 250, z, 12, -8);
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
