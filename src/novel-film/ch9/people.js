// 从 door-80-app src/film/ch9/people.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { lerp } from '../math.js';

// 第九章的人。都平涂、没有五官。原点在脚底（坐着时在臀下）。
// 驾车的人（黑天）只画背光的剪影和握缰绳的手，不画脸、不画神迹；阿周那也没有五官。
const DARK = '#3b2d40';
const RIM = 'rgba(255,228,170,.6)';

/** 驾车的人：太阳在他后面，只有剪影。turn 0 面向马（左）→ 1 回过头；tilt 头偏一点；talk 0–1 右手抬起来朝着阿周那；reins 缰绳另一头（世界坐标） */
export function driver(k, x, y, { turn = 0, tilt = 0, talk = 0, reins = null } = {}) {
  const { g, shape, line, dot, at } = k, hand = '#5b4652';
  if (reins) for (const d of [-3, 3]) line([[x - 30, y - 80 + d], [reins[0], reins[1] + d]], '#6a4a34', 2);
  at(x, y, () => {
    const body = (c, e) => shape(() => { g.moveTo(-17 - e, -112 - e); g.quadraticCurveTo(0, -121 - e, 17 + e, -112 - e); g.lineTo(25 + e, 0); g.lineTo(-25 - e, 0); g.closePath(); }, c);
    body(RIM, 2.5); body(DARK, 0);
    shape(() => { g.moveTo(14, -110); g.quadraticCurveTo(lerp(30, 24, turn), -96, lerp(34, 26, turn), -70); g.lineTo(22, -74); g.closePath(); }, '#4a3a4e'); // 披巾的一角
    line([[-12, -104], [-28, -92], [-30, -80]], DARK, 9); dot(-30, -80, 5.5, hand); // 握缰绳的手
    const rx = lerp(-24, 30, talk), ry = lerp(-82, -104, talk);
    line([[12, -104], [lerp(-2, 26, talk), lerp(-92, -100, talk)], [rx, ry]], DARK, 9); dot(rx, ry, 5.5, hand);
    g.translate(lerp(-2, 3, turn), -130); g.rotate(tilt * 0.18);
    dot(0, 0, 17.5, RIM); dot(0, 0, 15, DARK); dot(lerp(9, -9, turn), -12, 7, DARK); // 发髻：回过头时换到另一边
  });
}

/** 阿周那：白衣、蓝腰带、没有五官，脸朝左。sit 0 站 → 1 坐倒；down 低头；bend 弯腰；bow 'hand' 拿在左手（slip 往下滑、shake 手在抖）| 'none' */
export function archer(k, x, y, { sit = 0, down = 0, bend = 0, bow = 'hand', slip = 0, shake = 0, now = 0 } = {}) {
  const { g, shape, line, dot, box, at } = k, cloth = '#efe6d4', skin = '#b07a52', sash = '#3f5a8a', hair = '#1e1620';
  at(x, y, () => {
    shape(() => { g.moveTo(-16, -62); g.lineTo(16, -62); g.lineTo(22, 0); g.lineTo(-22, 0); g.closePath(); }, '#e2d6bf');
    g.translate(0, sit * 52); g.translate(0, -62); g.rotate(-bend * 0.9); g.translate(0, 62);
    shape(() => { g.moveTo(-16, -118); g.quadraticCurveTo(0, -126, 16, -118); g.lineTo(18, -60); g.lineTo(-18, -60); g.closePath(); }, cloth);
    line([[-12, -116], [14, -76]], sash, 6); box(-18, -70, 36, 8, sash, 2);
    const j = shake ? Math.sin(now * 31) * 2.2 * shake : 0;
    if (bow === 'hand') {
      const hx = -28 + j, hy = -86;
      line([[-12, -112], [-26, -100], [hx, hy]], cloth, 9); dot(hx, hy, 5, skin);
      line([[12, -112], [6, -92], [hx + 8, hy + 4]], cloth, 9); dot(hx + 8, hy + 4, 5, skin);
      k.fade(Math.min(1, 2 - slip), () => at(hx, hy + slip * 46, () => { g.rotate(-slip * 0.35); bowShape(k); })); // 滑到车板下面就看不见了
    } else if (sit > 0.5) { line([[-12, -112], [-20, -92], [-4, -70]], cloth, 9); line([[12, -112], [18, -92], [4, -72]], cloth, 9); dot(-4, -70, 5, skin); dot(4, -72, 5, skin); }
    else { line([[-12, -112], [-18, -88], [-24 - bend * 12, -64 + bend * 4]], cloth, 9); line([[12, -112], [16, -88], [14, -66]], cloth, 9); dot(-24 - bend * 12, -62 + bend * 4, 5, skin); dot(14, -64, 5, skin); }
    g.translate(-2 - down * 5, -134 + down * 10); g.rotate(-down * 0.4);
    box(-5, 8, 10, 12, skin); dot(0, 0, 15, skin);
    shape(() => { g.moveTo(-16, 4); g.quadraticCurveTo(-17, -18, 0, -18); g.quadraticCurveTo(17, -18, 16, 4); g.quadraticCurveTo(12, -6, 4, -8); g.quadraticCurveTo(-8, -8, -16, 4); }, hair); dot(8, -18, 7, hair);
  });
}
/** 弓：以握的地方为原点，竖着 */
export function bowShape(k) {
  const { g, shape, line } = k;
  shape(() => { g.moveTo(0, -74); g.quadraticCurveTo(-30, 0, 0, 74); }, null, '#7a4a28', 6);
  line([[0, -74], [6, 0], [0, 74]], '#e8dcc0', 1.5);
}
/** 放在车板上的弓（横着） */
export const bowDown = (k, x, y) => k.at(x, y, () => { k.g.rotate(-1.5); bowShape(k); });

/** 远处的人影：f 0 正常 → 1 举起号角；hairWhite 白头发；h 高矮 */
export function figure(k, x, y, z, { col = '#6d5a6a', horn = 0, white = 0, flag = null } = {}) {
  const { g, shape, line, dot, at } = k;
  at(x, y, () => {
    shape(() => { g.moveTo(-12, -66); g.quadraticCurveTo(0, -72, 12, -66); g.lineTo(16, 0); g.lineTo(-16, 0); g.closePath(); }, col);
    dot(0, -80, 11, col); if (white) shape(() => { g.moveTo(-11, -80); g.quadraticCurveTo(-11, -92, 0, -92); g.quadraticCurveTo(11, -92, 11, -80); g.quadraticCurveTo(0, -86, -11, -80); g.closePath(); }, '#ece6dc');
    if (horn > 0) { // 举到嘴边的海螺号角
      const hx = lerp(14, 18, horn), hy = lerp(-40, -84, horn);
      line([[8, -62], [hx + 4, hy + 10]], col, 7);
      at(hx, hy, () => { g.rotate(-0.5 * horn); shape(() => { g.moveTo(-2, -5); g.quadraticCurveTo(14, -12, 26, -2); g.quadraticCurveTo(14, 10, -2, 5); g.closePath(); }, '#f1e9d8'); });
    }
    if (flag) { line([[-14, -10], [-14, -130]], col, 3); shape(() => { g.moveTo(-14, -130); g.lineTo(18, -120); g.lineTo(-14, -108); g.closePath(); }, flag); }
  }, z);
}
