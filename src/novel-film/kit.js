// 从 door-80-app src/film/kit.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, H, lerp, mix, seeded, W } from './math.js';

/** 画笔：只用 Canvas 2D 的一小部分（skia.ts 在手机上实现同一套），网页和手机画出来一样 */
export function makeKit(g) {
  const shape = (f, fill, stroke, width = 1) => {
    g.beginPath(); f();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = width; g.lineCap = g.lineJoin = 'round'; g.stroke(); }
  };
  const box = (x, y, w, h, c, r = 0) => shape(() => (r ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h)), c);
  const dot = (x, y, r, c) => shape(() => g.arc(x, y, r, 0, Math.PI * 2), c);
  const line = (p, c, w) => shape(() => p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), null, c, w);
  const poly = (p, c) => shape(() => { p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); }, c);
  const glow = (x, y, r, a, c = '255,206,120') => {
    if (a <= 0.005) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, `rgba(${c},${a.toFixed(3)})`); q.addColorStop(1, `rgba(${c},0)`);
    box(x - r, y - r, 2 * r, 2 * r, q);
  };
  const at = (x, y, f, k = 1, ky = k) => { g.save(); g.translate(x, y); if (k !== 1 || ky !== 1) g.scale(k, ky); f(); g.restore(); };
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const sky = (top, mid, low, end = 560) => {
    const q = g.createLinearGradient(0, 0, 0, end);
    q.addColorStop(0, top); q.addColorStop(0.6, mid); q.addColorStop(1, low); box(-700, -500, 1900, 1800, q); // 上面那块画面会拉远，天要比画板大
  };
  const arch = (x, y, w, h, c) => shape(() => { g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, Math.PI * 2); g.lineTo(x + w, y + h); g.closePath(); }, c);
  const flame = (x, y, h, now, c = '#ffe0a3') => { const f = Math.sin(now * 9 + x) * h * 0.06; shape(() => { g.moveTo(x, y - h - f); g.quadraticCurveTo(x + h * 0.42, y - h * 0.3, x, y); g.quadraticCurveTo(x - h * 0.42, y - h * 0.3, x, y - h - f); }, c); };
  const question = (x, y, r, c = '#fbf5ea', ink = '#5b4a86') => {
    if (r <= 0.5) return;
    dot(x, y, r, c);
    shape(() => { g.arc(x, y - r * 0.12, r * 0.3, Math.PI, Math.PI * 2 + 0.9); g.lineTo(x, y + r * 0.34); }, null, ink, Math.max(1.4, r * 0.17));
    dot(x, y + r * 0.62, r * 0.11, ink);
  };
  const bubble = (x, y, r, a, f) => fade(a, () => { dot(x, y, r, '#fbf5ea'); dot(x - r * 0.75, y + r * 1.05, r * 0.16, '#fbf5ea'); dot(x - r * 1.0, y + r * 1.32, r * 0.09, '#fbf5ea'); at(x, y, f, r / 50); });
  /** 手指提示：一个淡淡的圆在该动的地方来回 */
  const finger = (p) => { if (!p) return; const [x, y, a] = p; shape(() => g.arc(x, y, 20, 0, Math.PI * 2), `rgba(255,255,255,${(0.18 * a).toFixed(3)})`, `rgba(255,255,255,${(0.85 * a).toFixed(3)})`, 2.5); };
  const iris = (k) => {
    if (k >= 1) return;
    const w = lerp(4, 560, k * k), h = lerp(150, 1700, k * k), cx = W / 2, cy = lerp(470, 480, k);
    g.beginPath(); g.rect(-60, -60, W + 120, H + 120);
    g.moveTo(cx - w / 2, cy + h / 2); g.lineTo(cx - w / 2, cy - h / 2 + w / 2); g.arc(cx, cy - h / 2 + w / 2, w / 2, Math.PI, Math.PI * 2); g.lineTo(cx + w / 2, cy + h / 2); g.closePath();
    g.fillStyle = '#05030c'; g.fill('evenodd');
  };
  const drops = (() => { const r = seeded(31); return Array.from({ length: 60 }, () => [r() * (W + 120) - 40, r() * H, 14 + r() * 20]); })();
  const rain = (now, a = 0.34, slant = 0.22) => shape(() => drops.forEach(([x, y, l]) => { const yy = ((y + now * 620) % (H + 60)) - 40, xx = x - (yy - y) * 0.0; g.moveTo(xx, yy); g.lineTo(xx - l * slant, yy + l); }), null, `rgba(190,208,240,${a})`, 1.6);
  return { g, shape, box, dot, line, poly, glow, at, fade, sky, arch, flame, question, bubble, finger, iris, rain };
}

export const SKIN = '#e7b48c';
const HAIR = '#1c1730';

/** 人物：平涂、没有五官。全部以脚底（坐着时是臀下的台阶）为原点 */
export function makeCast(k) {
  const { g, shape, box, dot, line, poly, at } = k;

  function wei(x, y, { walk = 0, sit = 0, look = 0, arm = 0, hug = 0, up = 0, floor = 0, down = 0 } = {}) {
    at(x, y, () => {
      const go = walk ? 1 - sit : 0, hip = lerp(-58, -30, sit), sw = Math.sin(walk * 7) * 13 * go, bob = Math.abs(Math.cos(walk * 7)) * 2.5 * go;
      if (!floor) for (const s of [-1, 1]) {
        const b = s * 7, fx = lerp(b + sw * s, s * 13 + 4, sit), fy = lerp(-3, 16, sit);
        line([[b, hip], [lerp(b + sw * s * 0.5, s * 13 + 3, sit), lerp(-30, -25, sit)], [fx, fy]], SKIN, 9); box(fx - 8, fy, 19, 5, '#3d7fb5', 2.5);
      }
      g.translate(0, hip - bob); box(-15, -8, 30, 16, '#2f3b63', 6);
      shape(() => { g.moveTo(-13, -50); g.quadraticCurveTo(0, -55, 13, -50); g.lineTo(19, 2); g.lineTo(-19, 2); g.closePath(); }, '#f6bd3b');
      line([[-13, -45], [-20, -26], [lerp(-17, -4, hug), -8]], '#f6bd3b', 9);
      line([[13, -45], [lerp(21, 34, arm), lerp(-26, -34, arm) - up * 14], [lerp(18, 56, arm), lerp(-8, -30, arm) - up * 34]], '#f6bd3b', 9); dot(lerp(18, 58, arm), lerp(-5, -29, arm) - up * 37, 5, SKIN);
      // 坐在地上：膝盖曲起来，抱着；down：脸埋下去
      if (floor) for (const s of [-1, 1]) { line([[s * 9, 0], [s * 15 + 5, -27], [s * 13 + 9, 5]], SKIN, 10); box(s * 13 + 2, 4, 18, 6, '#3d7fb5', 3); }
      if (floor && hug > 0.4) { line([[-18, -24], [-8, -15], [12, -17]], '#f6bd3b', 9); line([[19, -28], [24, -18], [6, -15]], '#f6bd3b', 9); dot(10, -16, 5, SKIN); }
      g.translate(look * 3 + down * 5, -67 + down * 21); box(-4, 8, 8, 12, SKIN); dot(0, 0, 15, SKIN);
      shape(() => { g.moveTo(-18, 11); g.quadraticCurveTo(-21, -19, 0, -20); g.quadraticCurveTo(21, -19, 18, 11); g.lineTo(11, 11); g.quadraticCurveTo(14 + look * 3, -5, 5 + look * 5, -7); g.quadraticCurveTo(-6 + look * 5, -5, -11, -1); g.lineTo(-11, 11); g.closePath(); }, HAIR);
      if (down > 0.3) k.fade(cl((down - 0.3) * 2), () => dot(0, 1, 16, HAIR));
    });
  }
  const topknot = () => { shape(() => { g.moveTo(-15, 3); g.quadraticCurveTo(-17, -17, 0, -17); g.quadraticCurveTo(17, -17, 15, 3); g.quadraticCurveTo(8, -8, 0, -8); g.quadraticCurveTo(-8, -8, -15, 3); }, '#17101f'); dot(0, -20, 6, '#17101f'); };

  /** 那支凯多。stand 0 坐 → 1 站 */
  function boy(x, y, { rise = 0, look = 0, down = 0, stand = 0, tug = 0 } = {}) {
    const sk = '#a8683f', cloth = '#efe4cf';
    at(x, y, () => {
      for (const s of [-1, 1]) { const kx = lerp(s * 15, s * 7, stand), fy = lerp(14, 30, stand); line([[s * 7, lerp(-26, -10, stand)], [kx, lerp(-23, 8, stand)], [lerp(s * 14, s * 7, stand), fy]], cloth, 13); box(lerp(s * 14, s * 7, stand) - 7, fy - 1, 16, 6, sk, 3); }
      const t = -rise * 4 + stand * 16 - stand * 30;
      g.translate(0, t);
      poly([[-16, -76], [16, -76], [13, -24], [-13, -24]], sk); poly([[-17, -77], [-4, -78], [15, -26], [-14, -24]], cloth);
      line([[16, -72], [22, -50], [15, -30]], sk, 8); line([[-16, -72], [lerp(-22, -30, tug), lerp(-50, -56, tug)], [lerp(-15, -50, tug), lerp(-30, -58, tug)]], sk, 8);
      g.translate(look * 4, -93 + down * 3); box(-4, 8, 8, 12, sk); g.rotate(down * 0.25 * (look || 1)); dot(0, 0, 14, sk); topknot();
    });
  }
  /** 那支凯多的父亲：turn 0 背对 → 1 转过来指着人 */
  function brahmin(x, y, { turn = 0, twitch = 0, hold = 0 } = {}) {
    const sk = '#95572f';
    at(x + twitch * 2, y, () => {
      at(0, 0, () => {
        shape(() => { g.moveTo(-24, -122); g.quadraticCurveTo(0, -132, 24, -122); g.lineTo(32, 0); g.lineTo(-32, 0); g.closePath(); }, '#c9632e'); poly([[-24, -122], [-6, -126], [30, -34], [32, -6]], '#e58a45');
        if (turn < 0.5) { line([[-22, -116], [-34, -86], [-22, -62]], sk, 10); line([[22, -116], [34, -86], [22, -62]], sk, 10); }
      }, Math.max(0.25, Math.abs(1 - 2 * turn)), 1);
      if (turn >= 0.5 && !hold) line([[20, -112], [lerp(34, 52, turn), -106], [lerp(30, 84, turn), lerp(-70, -84, turn)]], sk, 10);
      if (hold) { line([[20, -112], [38, -84], [22, -58]], sk, 10); line([[-20, -112], [-2, -70], [18, -62]], sk, 10); }
      g.translate(twitch * 3, -142); box(-5, 8, 10, 14, sk); dot(0, 0, 17, turn >= 0.5 ? sk : '#2b1a18');
      if (turn >= 0.5) { shape(() => { g.moveTo(-18, 2); g.quadraticCurveTo(-19, -20, 0, -20); g.quadraticCurveTo(19, -20, 18, 2); g.quadraticCurveTo(0, -14, -18, 2); }, '#2b1a18'); shape(() => { g.moveTo(-14, 4); g.quadraticCurveTo(0, 40, 14, 4); g.quadraticCurveTo(0, 14, -14, 4); }, '#2b1a18'); }
      dot(0, -22, 8, '#2b1a18');
    });
  }
  /** 林未的爸爸：turn 0 背对洗碗 → 1 正面，手里是阿嬷的杯子；stop = 肩膀停住、垂下来 */
  function dad(x, y, { turn = 0, scrub = 0, stop = 0, look = 0, tear = 0, cup = 1, reach = 0, bare = 0, sit = 0 } = {}) {
    const shirt = '#5f86a8', dark = '#4b6f90', back = turn < 0.5, sx = Math.max(0.2, Math.abs(1 - 2 * turn)), wig = Math.sin(scrub * 11) * 3 * (1 - stop);
    at(x, y, () => {
      if (!sit) for (const s of [-1, 1]) { line([[s * 11, -78], [s * 12, -6]], '#39405a', 19); box(s * 12 - 9, -6, 20, 7, bare && s < 0 ? SKIN : '#8a5a3c', 3); }
      at(0, stop * 4, () => {
        shape(() => { g.moveTo(-32, -158); g.quadraticCurveTo(0, -172, 32, -158); g.lineTo(27, -74); g.lineTo(-27, -74); g.closePath(); }, shirt);
        if (back) { line([[-29, -151], [-39, -118 + wig], [-19, -96 + wig]], shirt, 15); line([[29, -151], [39, -118 - wig], [19, -96 - wig]], shirt, 15); line([[0, -150], [0, -84]], dark, 2); }
        else { line([[-29, -151], [-36, -118], [-8, -108]], shirt, 15); line(cup ? [[29, -151], [36, -118], [8, -108]] : [[29, -151], [38, -116 - reach * 14], [34 + reach * 34, -86 - reach * 40]], shirt, 15); if (cup) { dot(-7, -107, 7, SKIN); dot(7, -107, 7, SKIN); box(-12, -126, 24, 22, '#fbf5ea', 4); line([[-12, -118], [12, -118]], '#d7483c', 3); } else dot(36 + reach * 38, -82 - reach * 42, 7, SKIN); }
      }, sx, 1);
      g.translate(look * 5, -182 + stop * 10); box(-6, 10, 12, 16, '#d49c74'); dot(0, 0, 19, back ? '#221a1c' : '#d49c74');
      if (back) box(-9, 12, 18, 7, '#d49c74', 3);
      else { shape(() => { g.moveTo(-20, 1); g.quadraticCurveTo(-21, -22, 0, -22); g.quadraticCurveTo(21, -22, 20, 1); g.quadraticCurveTo(10, -10, -6, -9); g.quadraticCurveTo(-15, -8, -20, 1); }, '#221a1c'); if (tear > 0) { const d = (tear * 1.3) % 1; k.fade(1 - d, () => dot(7, 3 + d * 24, 3, '#a9d8f5')); } }
    });
  }
  /** 阿嬷：矮、背有点弯、花衣服、银发髻 */
  function ahma(x, y, { walk = 0, nod = 0, alpha = 1, look = 1 } = {}) {
    k.fade(alpha, () => at(x, y, () => {
      const sw = walk ? Math.sin(walk * 7) * 6 : 0;
      for (const s of [-1, 1]) { line([[s * 8, -40], [s * 8 + sw * s, -4]], '#3a3350', 12); box(s * 8 + sw * s - 7, -5, 16, 6, '#1f1a2c', 3); }
      shape(() => { g.moveTo(-17, -92); g.quadraticCurveTo(2, -102, 19, -88); g.lineTo(20, -34); g.lineTo(-20, -34); g.closePath(); }, '#b55a7a');
      for (const [a, b] of [[-9, -80], [7, -74], [-4, -60], [11, -54], [-12, -46], [3, -42]]) dot(a, b, 3, '#f6cdd8');
      line([[14, -84], [25, -62], [17, -46]], '#b55a7a', 11); dot(17, -44, 5, SKIN);
      g.translate(10 + look * 2, -106 + nod * 5); g.rotate(nod * 0.3); box(-6, 8, 8, 10, SKIN); dot(0, 0, 15, SKIN);
      shape(() => { g.moveTo(-16, 5); g.quadraticCurveTo(-19, -18, 0, -18); g.quadraticCurveTo(16, -18, 15, -2); g.quadraticCurveTo(4, -11, -5, -6); g.quadraticCurveTo(-10, -2, -10, 8); g.closePath(); }, '#cfcbd6'); dot(-16, -6, 8, '#bdb8c8');
    }));
  }
  /** 店主：短头发、绿围裙，坐在柜台后面 */
  function keeper(x, y, { look = 0, sew = 0, point = 0 } = {}) {
    at(x, y, () => {
      const n = Math.sin(sew * 3) * 9;
      shape(() => { g.moveTo(-27, -70); g.quadraticCurveTo(0, -80, 27, -70); g.lineTo(31, 0); g.lineTo(-31, 0); g.closePath(); }, '#e9dccb'); box(-18, -52, 36, 52, '#3f7a63', 4);
      line([[-24, -62], [-33, -34], [-10, -22]], '#e9dccb', 12); line([[24, -62], [lerp(34, 48, point), lerp(-38, -58, point)], [lerp(12 + (sew ? n : 0), 84, point), lerp(-26 - Math.abs(sew ? n : 0), -62, point)]], '#e9dccb', 12); dot(lerp(12 + (sew ? n : 0), 88, point), lerp(-26 - Math.abs(sew ? n : 0), -62, point), 6, '#c98f68');
      g.translate(look * 5, -93); box(-5, 8, 10, 14, '#c98f68'); dot(0, 0, 17, '#c98f68');
      shape(() => { g.moveTo(-18, 5); g.quadraticCurveTo(-21, -20, 0, -20); g.quadraticCurveTo(21, -20, 18, 5); g.quadraticCurveTo(14 + look * 3, -6, 6 + look * 6, -8); g.quadraticCurveTo(-8 + look * 6, -8, -18, 5); }, '#2d2230');
    });
  }
  function death(x, y, size, { bow = 0, walk = 0, nod = 0 } = {}) {
    at(x, y + Math.sin(walk * 3) * 1.5, () => {
      shape(() => { g.moveTo(-30, 0); g.quadraticCurveTo(-34, -90, -24, -150); g.lineTo(24, -150); g.quadraticCurveTo(34, -90, 30, 0); g.closePath(); }, '#5b1830'); poly([[-6, 0], [-4, -150], [14, -150], [16, 0]], '#42102a');
      g.save(); g.translate(0, -146); g.rotate(-bow * 0.62);
      shape(() => { g.moveTo(-25, 6); g.quadraticCurveTo(-30, -44, -20, -58); g.lineTo(20, -58); g.quadraticCurveTo(30, -44, 25, 6); g.closePath(); }, '#6d1d39');
      line([[-20, -52], [-34, -18], [-30, 16]], '#6d1d39', 13); line([[20, -52], [34, -18], [28, 20]], '#6d1d39', 13); line([[-20, -56], [0, -40], [20, -56]], '#e8b04a', 5);
      g.translate(0, -76 + nod * 4); g.rotate(-bow * 0.45 - nod * 0.2); box(-6, 8, 12, 14, '#39506f'); dot(0, 0, 17, '#39506f');
      poly([[-17, -5], [-21, -30], [-9, -20], [0, -38], [9, -20], [21, -30], [17, -5]], '#e8b04a'); g.restore();
      const rx = -31 - bow * 36, ry = -128 + bow * 38;
      shape(() => { g.moveTo(rx, ry); g.bezierCurveTo(rx - 12, ry + 40, rx + 10, ry + 66, rx - 4, ry + 96); }, null, '#d9c39a', 4); shape(() => g.ellipse(rx - 4, ry + 106, 9, 12, 0, 0, Math.PI * 2), null, '#d9c39a', 4);
    }, size);
  }
  function cow(x, y, size, p) {
    const c = '#cdbfb4', b = '#a99a90';
    at(x, y, () => {
      [-26, -16, 18, 27].forEach((l, i) => line([[l, -24], [l + Math.sin(p * 3 + i * 1.7) * 6, 0]], b, 5));
      shape(() => { g.moveTo(-34, -46); g.quadraticCurveTo(-12, -34, 10, -42); g.quadraticCurveTo(20, -60, 32, -46); g.lineTo(32, -22); g.quadraticCurveTo(0, -12, -34, -22); g.closePath(); }, c);
      for (const r of [-14, -6, 2]) line([[r, -37], [r - 3, -22]], b, 2);
      line([[34, -42], [50, -34]], c, 12); dot(56, -29, 8, c); line([[50, -38], [46, -52]], '#8a7b72', 3); line([[55, -38], [58, -51]], '#8a7b72', 3); line([[-34, -42], [-40, -20]], b, 3);
    }, size);
  }
  function cracker(x, y) { at(x, y, () => { g.rotate(-0.12); box(-13, -8, 26, 16, '#fff3d6', 3); box(-13, -8, 26, 5, '#d7483c', 2.5); }); }
  return { wei, boy, brahmin, dad, ahma, keeper, death, cow, cracker };
}
export { ease, mix };
