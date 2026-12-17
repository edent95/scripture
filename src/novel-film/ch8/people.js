// 从 door-80-app src/film/ch8/people.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { SKIN } from '../kit.js';
import { lerp } from '../math.js';

// 第八章的人：路得记里的三个女人（长衣、头巾、没有五官）、小城里的女人、婴儿、站着的店主、林未的手。原点在脚底。

/** 路上的女人。dir 1 朝右 -1 朝左；old 拿俄米（背弯一点）；lean 往前倾（亲、抱）；sob 哭；hold 手伸出去拉住人；
 *  snug 把孩子抱紧；hug 两只手都抱住；point 手往前伸出去指；open 两手摊开；bundle 手上提着布包；baby 怀里抱着孩子（now 让他扭）；z 远近 */
export function woman(k, x, y, { z = 1, dir = 1, robe = '#a8553f', veil = '#e3cfa8', walk = 0, old = 0, lean = 0, sob = 0, hold = 0, hug = 0, point = 0, open = 0, bundle = 0, baby = 0, snug = 0, now = 0, alpha = 1 } = {}) {
  const { g, shape, box, dot, line, at } = k, sk = '#c08a5e', dark = shade(robe), dust = mixHex(robe, '#d8c08a', 0.55);
  if (z < 0.1) { k.fade(alpha, () => dot(x, y - 5, 3.2, dark)); return; } // 远到只剩一个点
  k.fade(alpha, () => at(x, y, () => {
    g.scale(dir, 1);
    const sw = walk ? Math.sin(walk * 6) * 7 : 0;
    for (const s of [-1, 1]) box(s * 7 - 7 + sw * s, -6, 16, 6, '#5a4632', 3);
    g.rotate(lean * 0.22 + old * 0.07);
    // 背后那只手
    line([[-11, -108], [-17, -80], [-12, -60]], dark, 10);
    shape(() => { g.moveTo(-16, -118); g.quadraticCurveTo(0, -124, 16, -118); g.lineTo(24 + sw * 0.3, -4); g.lineTo(-24 - sw * 0.3, -4); g.closePath(); }, robe);
    shape(() => { g.moveTo(-21.5, -32); g.lineTo(21.5, -32); g.lineTo(24 + sw * 0.3, -4); g.lineTo(-24 - sw * 0.3, -4); g.closePath(); }, dust); // 灰尘沾到膝盖
    // 前面那只手
    if (baby) {
      line([[12, -110], [20, -88], [-2, -80]], robe, 10);
      const wig = Math.sin(now * 7) * 2 * (1 - 0.6 * snug), t = snug;
      at(lerp(6, 2, t), lerp(-90, -96, t), () => { g.rotate(-0.3 + wig * 0.03); shape(() => g.ellipse(0, 0, 17, 9, 0, 0, 7), '#f2e6d0'); dot(13 + wig, -3, 6.5, '#d9766a'); line([[-6, -6], [-2 + wig, -12]], '#d9766a', 3); });
      line([[14, -104], [24, -86], [8, -76]], robe, 10);
    } else if (hug) { line([[12, -108], [30, -96], [44, -92]], robe, 10); dot(46, -92, 5, sk); line([[8, -100], [28, -86], [40, -82]], dark, 9); dot(42, -82, 4.5, sk); }
    else if (hold) { line([[12, -108], [lerp(20, 30, hold), -88], [lerp(16, 42, hold), lerp(-62, -86, hold)]], robe, 10); dot(lerp(16, 43, hold), lerp(-60, -86, hold), 5, sk); }
    else if (point) { line([[12, -108], [lerp(20, 32, point), lerp(-84, -100, point)], [lerp(14, 50, point), lerp(-62, -100, point)]], robe, 10); dot(lerp(14, 53, point), lerp(-60, -100, point), 5, sk); }
    else if (open) { line([[12, -108], [22, -84], [lerp(14, 34, open), lerp(-60, -72, open)]], robe, 10); dot(lerp(14, 36, open), lerp(-58, -72, open), 5, sk); }
    else { line([[12, -108], [18, -82], [14, -60]], robe, 10); dot(14, -58, 5, sk); }
    if (bundle) k.fade(bundle, () => { line([[14, -58], [15, -46]], '#8a6a44', 2.5); shape(() => g.ellipse(15, -34, 13, 12, 0, 0, 7), '#b89a6a'); dot(15, -46, 4, '#9a7c50'); });
    g.translate(3, -132 + (sob ? Math.abs(Math.sin(sob * 9)) * 3 : 0)); g.rotate(old * 0.25 + lean * 0.1);
    box(-4, 6, 8, 10, sk); dot(0, 0, 12, sk);
    shape(() => { g.moveTo(11, -5); g.quadraticCurveTo(6, -18, -6, -15); g.quadraticCurveTo(-17, -10, -17, 6); g.lineTo(-21, 28); g.lineTo(4, 24); g.quadraticCurveTo(-1, 12, 3, 4); g.quadraticCurveTo(4, -4, 11, -5); g.closePath(); }, veil);
  }, z, z));
}
export const NAOMI = { robe: '#6b5a4c', veil: '#45404c', old: 1 };
export const RUTH = { robe: '#a8553f', veil: '#e3cfa8' };
export const ORPAH = { robe: '#56708c', veil: '#cfd6da' };
export const TOWN = [{ robe: '#8a6a9a', veil: '#e8dcc8' }, { robe: '#7a8a5a', veil: '#d9cfb0' }, { robe: '#b07a4a', veil: '#efe4cc' }, { robe: '#5a7a8a', veil: '#dcd4c4' }, { robe: '#9a5a5a', veil: '#e6d8bc' }];

/** 站着的店主（ch6 那个样子）：point 手往右伸 */
export function keeperUp(k, c, x, y, o = {}) { k.box(x - 24, y - 62, 48, 50, '#3f5a70', 8); for (const a of [-11, 11]) { k.box(x + a - 6, y - 20, 12, 18, '#c98f68'); k.box(x + a - 8, y - 5, 18, 6, '#2d2230', 3); } c.keeper(x, y - 50, o); }

/** 林未的手从右下角伸进来：指尖在 (x, y) */
export function weiHand(k, x, y, { pencil = false } = {}) {
  const { line, dot } = k;
  line([[470, 860], [x + 50, y + 70]], '#f6bd3b', 30); dot(x + 22, y + 30, 15, SKIN);
  if (!pencil) line([[x + 16, y + 22], [x, y]], SKIN, 8);
}

/** 林未朝左站（镜像），sy 往下缩：低头弯腰 */
export const weiL = (k, c, x, y, o = {}, sy = 1) => k.at(x, y, () => c.wei(0, 0, o), -1, sy);

function shade(hex) { return mixHex(hex, '#000000', 0.18); }
function mixHex(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
