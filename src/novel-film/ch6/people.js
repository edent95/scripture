// 从 door-80-app src/film/ch6/people.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { SKIN } from '../kit.js';
import { lerp } from '../math.js';

// 第六章的人：姑姑、空地上的听众、讲故事的那只手、故事里的影子。都平涂、没有五官。原点在脚底。
const HAIR = '#1c1730';

/** 姑姑：比阿嬷高，黑头发挽髻，青绿上衣。back 1 背对；shake 肩膀在抖（调用的人给 -1…1）；sit 坐在地上；arm 0–1 右手抬起来 */
export function aunt(k, x, y, { back = 0, shake = 0, sit = 0, arm = 0, look = 1, crouch = 0 } = {}) {
  const { g, shape, line, dot, box, at } = k, top = '#3f8a8c', pants = '#2b3346';
  at(x, y, () => {
    const low = sit ? 40 : crouch * 22;
    if (sit) for (const s of [-1, 1]) { line([[s * 6, -6], [26 + s * 3, -4]], pants, 11); box(26 + s * 3, -10, 7, 12, '#1f1a2c', 3); }
    else for (const s of [-1, 1]) { line([[s * 8, -46 + low], [s * (8 + crouch * 8), -24 + low * 0.4], [s * 8, -4]], pants, 11); box(s * 8 - 7, -5, 16, 6, '#1f1a2c', 3); }
    g.translate(shake * 1.6, low);
    shape(() => { g.moveTo(-18, -104); g.quadraticCurveTo(0, -112, 18, -104); g.lineTo(20, -42); g.lineTo(-20, -42); g.closePath(); }, top);
    if (!back) line([[-6, -104], [0, -92], [6, -104]], '#2f6d6f', 3);
    line([[-15, -100], [-24, -74], [sit ? -6 : -18, sit ? -50 : -54]], top, 9); dot(sit ? -6 : -18, sit ? -48 : -52, 5, SKIN);
    const hx = lerp(18, 34, arm), hy = lerp(-52, -92, arm);
    line([[15, -100], [lerp(24, 30, arm), lerp(-74, -84, arm)], [hx, hy]], top, 9); dot(hx, hy, 5, SKIN);
    g.translate(look * 2, -120); box(-5, 8, 10, 10, SKIN); dot(0, 0, 15, back ? HAIR : SKIN);
    if (!back) shape(() => { g.moveTo(-16, 4); g.quadraticCurveTo(-18, -19, 0, -18); g.quadraticCurveTo(17, -18, 16, 2); g.quadraticCurveTo(6 * look, -10, -4 * look, -8); g.quadraticCurveTo(-12, -4, -16, 4); g.closePath(); }, HAIR);
    dot(-14 * look, -6, 8, HAIR);
  });
}

/** 坐在空地中间的人：衣服旧，从背后看。bow 低头，wipe 0–1 用手背擦脸 */
export function sitter(k, x, y, z, { col = '#8a7560', bow = 0, wipe = 0, eat = 0 } = {}) {
  const { g, shape, line, dot, at } = k, sk = '#a0704a';
  at(x, y, () => {
    shape(() => { g.moveTo(-26, 0); g.quadraticCurveTo(-28, -16, -14, -20); g.lineTo(14, -20); g.quadraticCurveTo(28, -16, 26, 0); g.closePath(); }, col);
    shape(() => { g.moveTo(-14, -52); g.quadraticCurveTo(0, -58, 14, -52); g.lineTo(17, -14); g.lineTo(-17, -14); g.closePath(); }, col);
    line([[-10, -40], [-18, -30]], 'rgba(0,0,0,.18)', 3); line([[6, -30], [12, -22]], 'rgba(0,0,0,.18)', 3); // 补丁和破口
    if (wipe) { line([[12, -48], [22, -40 - wipe * 8], [lerp(16, 4, wipe), lerp(-30, -62, wipe)]], col, 8); dot(lerp(16, 4, wipe), lerp(-30, -62, wipe), 4, sk); }
    if (eat) { line([[-12, -48], [-22, -40], [-14, -52 - eat * 8]], col, 8); dot(-14, -52 - eat * 8, 4, sk); }
    g.translate(0, -64 + bow * 8); g.rotate(bow * 0.3); dot(0, 0, 11, sk); shape(() => { g.moveTo(-12, 2); g.quadraticCurveTo(-13, -14, 0, -14); g.quadraticCurveTo(13, -14, 12, 2); g.quadraticCurveTo(0, -4, -12, 2); }, '#3a2a22');
  }, z);
}

/** 站在外圈的人：衣服整齐，抱着手。tight 脸绷紧（头往后仰一点），nod 点头 */
export function stander(k, x, y, z, { col = '#d8cfc0', sash = '#3f4a6a', tight = 0, nod = 0, face = 1 } = {}) {
  const { g, shape, line, dot, box, at } = k, sk = '#a8754d';
  at(x, y, () => {
    for (const s of [-1, 1]) box(s * 7 - 6, -6, 13, 6, '#4a3a30', 3);
    shape(() => { g.moveTo(-15, -98); g.quadraticCurveTo(0, -104, 15, -98); g.lineTo(21, -4); g.lineTo(-21, -4); g.closePath(); }, col);
    box(-16, -64, 32, 6, sash);
    line([[-14, -92], [-20, -76], [8, -74]], col, 9); line([[14, -92], [20, -78], [-8, -78]], col, 9); // 抱着手
    g.translate(face * 2, -112 + nod * 4); g.rotate(-tight * 0.12 * face + nod * 0.2); box(-4, 6, 8, 10, sk); dot(0, 0, 13, sk);
    shape(() => { g.moveTo(-15, 8); g.quadraticCurveTo(-16, -17, 0, -17); g.quadraticCurveTo(16, -17, 15, 8); g.lineTo(9, 8); g.quadraticCurveTo(6, -6, 0, -7); g.quadraticCurveTo(-6, -6, -9, 8); g.closePath(); }, '#efe8da');
  }, z);
}

/** 讲故事的人只画一只抬起来的手。up 0 看不到 → 1 举到最高 */
export function storyHand(k, x, y, up, now = 0) {
  if (up <= 0.01) return;
  const { line, dot, at } = k, sk = '#9c6a45', t = Math.sin(now * 1.3) * 3 * up, top = y - 70 * up;
  line([[x - 6, y + 20], [x + t * 0.5, top + 14]], '#e6dccb', 14); // 袖子
  at(x + t, top, () => { dot(0, 0, 9, sk); for (const [a, b] of [[-9, -10], [-4, -15], [2, -16], [7, -13]]) line([[a * 0.4, -4], [a, b]], sk, 4.5); line([[8, 2], [14, -6]], sk, 4.5); });
}

/** 故事里的人，像影子戏：淡淡的剪影。kind father / old / young；arms down|out|fold|hold；dir 1 向右 -1 向左 */
export function shade(k, x, y, z, { kind = 'young', walk = 0, run = 0, arms = 'down', dir = 1, a = 1, bag = 0, sit = 0, hoe = 0, bow = 0, robe = 0 } = {}) {
  const { g, shape, line, dot, at } = k, c = 'rgba(64,40,32,.62)', tall = kind === 'father' ? 1.08 : kind === 'old' ? 1 : 0.92, thin = kind === 'young' ? 0.85 : 1;
  k.fade(a, () => at(x, y, () => {
    g.scale(dir * thin, tall);
    if (sit) { shape(() => g.ellipse(0, -16, 20, 16, 0, 0, 7), c); dot(6, -42, 9, c); line([[10, -24], [22, -14]], c, 5); return; }
    const sw = walk ? Math.sin(walk * (7 + run * 5)) * (9 + run * 6) : 0;
    for (const s of [-1, 1]) line([[s * 4, -34], [s * 4 + sw * s, 0]], c, 6);
    g.rotate(run * 0.22 + bow * 0.3);
    shape(() => { g.moveTo(-10, -72); g.quadraticCurveTo(0, -78, 10, -72); g.lineTo(14, -26); g.lineTo(-14, -26); g.closePath(); }, robe ? `rgba(150,60,50,${(0.7 * robe).toFixed(3)})` : c);
    if (arms === 'out') { line([[-9, -68], [10, -64], [24, -70]], c, 5); line([[9, -68], [24, -60], [30, -66]], c, 5); } // 往前伸：抱住、拉住
    else if (arms === 'fold') { line([[-9, -66], [-12, -54], [8, -54]], c, 5); line([[9, -66], [12, -58], [-6, -58]], c, 5); }
    else if (arms === 'hold') { line([[9, -68], [22, -58], [30, -60]], c, 5); line([[-9, -68], [-6, -52]], c, 5); }
    else { line([[-9, -68], [-13 - sw * 0.3, -42]], c, 5); line([[9, -68], [13 + sw * 0.3, -42]], c, 5); }
    if (bag) { line([[11, -66], [16, -80]], c, 3); shape(() => g.ellipse(18, -84, 7, 8, 0, 0, 7), c); }
    if (hoe) { line([[12, -60], [28, -96]], c, 3); line([[28, -96], [38, -90]], c, 4); }
    dot(0, -84, 9, c); if (kind === 'father') shape(() => { g.moveTo(-7, -80); g.quadraticCurveTo(0, -66, 7, -80); g.closePath(); }, c);
  }, z, z));
}

/** 影子戏里的猪 */
export function pig(k, x, y, z, p = 0) {
  const { g, shape, line, dot, at } = k, c = 'rgba(64,40,32,.5)';
  at(x, y, () => { shape(() => g.ellipse(0, -14, 18, 10, 0, 0, 7), c); dot(18, -16 + Math.sin(p * 3) * 1.5, 6, c); for (const a of [-10, -4, 6, 12]) line([[a, -6], [a, 0]], c, 3); }, z);
}
