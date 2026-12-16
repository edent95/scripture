// 从 door-80-app src/film/ch1/street.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, mix, ramp, seeded, W } from '../math.js';
import { slide } from '../director.js';
import { HINT, SAY } from './lines.js';

const STOPS = [330, 760, 1180, 1600], SHOP = 2060;
const r = seeded(19);
const FRONTS = Array.from({ length: 13 }, (_, i) => [i * 180 - 120, 176, 372 + r() * 34, ['#22304c', '#1d2942', '#2a3550'][i % 3]]);
const COLORS = ['#7a4632', '#4f6b5c', '#8d6a3f', '#5d4a74', '#3f5f7d', '#98553f', '#6f7a4a', '#a87a3a', '#744058', '#577f86'];
const LOW = 12, DOORS = Array.from({ length: 27 }, (_, i) => ({ x: 270 + i * 72 + (i > LOW ? 34 : 0), w: 50 + r() * 11, h: 190 + r() * 150, c: COLORS[Math.floor(r() * COLORS.length)], kind: i % 5 }));
DOORS[LOW] = { ...DOORS[LOW], x: DOORS[LOW].x + 4, w: 78, h: 134, c: '#0b0912', kind: 9 };
const LAST = DOORS[DOORS.length - 1];
LAST.w = 62; LAST.h = 280; LAST.c = '#5a4a3c'; LAST.x += 24;
export const FAR = LAST.x - 190; // 镜头走到最后一扇门

function landmark(k, i, lit) {
  const { g, shape, box, dot, line, poly, arch, glow, flame } = k, c = mix('#31436a', '#6a78a8', lit), on = mix('#0d1526', '#ffd792', lit);
  glow(0, -150, 190, 0.42 * lit);
  if (i === 0) { box(-82, -262, 26, 262, c); shape(() => { g.moveTo(-84, -262); g.quadraticCurveTo(-69, -312, -54, -262); g.closePath(); }, c); box(-50, -130, 140, 130, c); shape(() => { g.moveTo(-40, -130); g.quadraticCurveTo(-58, -196, 20, -232); g.quadraticCurveTo(98, -196, 80, -130); g.closePath(); }, c); line([[20, -232], [20, -258]], c, 4); for (const x of [-32, 2, 36]) arch(x, -86, 26, 86, on); }
  if (i === 1) { const t = [[84, 60], [70, 52], [56, 46], [42, 40], [28, 34]]; let y = -70; box(-84, -70, 168, 70, c); t.forEach(([w2, h]) => { y -= h; poly([[-w2, y + h], [w2, y + h], [w2 - 9, y], [-w2 + 9, y]], c); for (let x = -w2 + 16; x < w2 - 10; x += 17) dot(x, y + h / 2, 3.4, on); }); arch(-19, -62, 38, 62, on); }
  if (i === 2) { box(-58, -170, 116, 170, c); poly([[-66, -170], [0, -238], [66, -170]], c); box(-20, -262, 40, 60, c); poly([[-24, -262], [0, -338], [24, -262]], c); line([[0, -338], [0, -372]], c, 5); line([[-10, -358], [10, -358]], c, 5); dot(0, -176, 16, on); arch(-17, -76, 34, 76, on); arch(-48, -130, 18, 46, on); arch(30, -130, 18, 46, on); }
  if (i === 3) { box(-84, -118, 168, 118, mix('#5a2d3c', '#a33e3a', lit)); shape(() => { g.moveTo(-112, -116); g.quadraticCurveTo(-70, -130, -52, -172); g.lineTo(52, -172); g.quadraticCurveTo(70, -130, 112, -116); g.quadraticCurveTo(0, -136, -112, -116); }, c); for (const x of [-58, 58]) { line([[x, -112], [x, -96]], '#e8b04a', 2); dot(x, -84, 12, mix('#6b2a2a', '#ff6a4a', lit)); } arch(-22, -84, 44, 84, on); box(-18, -22, 36, 14, '#b88a3a', 4); for (const x of [-8, 0, 8]) line([[x, -22], [x, -42]], '#e8b04a', 2); if (lit > 0.3) flame(0, -40, 12 * lit, 1); }
}
function outside(k, c, w, now) {
  const { g, box, shape, arch, glow, at, rain, line } = k;
  k.sky('#070b16', '#141f38', '#25324c');
  g.save(); g.translate(-w.cam, 0);
  STOPS.forEach((x, i) => at(x, 607, () => landmark(k, i, w.lit[i]), 1.18));
  for (const [x, ww, top, col] of FRONTS) { if (x - w.cam > W + 40 || x + ww < w.cam - 40) continue; if (STOPS.some((q) => Math.abs(q - (x + ww / 2)) < 118)) { box(x, 606, ww, 100, '#141d33'); line([[x, 606], [x + ww, 606]], '#33415c', 6); continue; } box(x, top, ww, 340, col); box(x - 3, top - 10, ww + 6, 13, '#33415c'); for (const a of [0, 1, 2]) arch(x + 16 + a * 52, top + 34, 36, 70, '#0b1220'); arch(x + 14, 560, ww - 28, 146, '#080d18'); }
  at(SHOP, 706, () => { box(-92, -300, 184, 300, '#2b2f42'); box(-100, -314, 200, 18, '#46506b'); for (const x of [-72, 26]) { box(x, -262, 46, 52, '#ffc977'); line([[x + 23, -262], [x + 23, -210]], '#2b2f42', 4); } glow(0, -80, 210, 0.6); arch(-36, -140, 72, 140, '#ffd792'); shape(() => { g.moveTo(-36, 0); g.lineTo(-36, -104); g.arc(0, -104, 36, Math.PI, Math.PI * 1.5); g.lineTo(0 - 22 * w.open, 0); g.closePath(); }, '#10131f'); });
  box(w.cam - 60, 704, W + 120, 200, '#0c1322'); for (let i = 0; i < 9; i++) { const x = w.cam - 40 + ((i * 97 - w.cam * 0) % 470); line([[x, 728 + (i % 3) * 15], [x + 46, 728 + (i % 3) * 15]], '#24324e', 3); }
  shape(() => { g.moveTo(SHOP - 30, 706); g.lineTo(SHOP + 40, 706); g.lineTo(SHOP + 86, 800); g.lineTo(SHOP - 70, 800); g.closePath(); }, 'rgba(255,207,128,.22)');
  if (w.ghost > 0.01) { glow(w.wx - 48, 640, 90, 0.3 * w.ghost, '246,205,216'); c.ahma(w.wx - 48, 708, { alpha: 0.82 * w.ghost, nod: w.nod, walk: w.walk }); }
  c.wei(w.wx, 708, { walk: w.walk, look: w.look });
  if (w.walk) for (const s of [0, 0.5]) { const q = (now * 2.4 + s) % 1; k.fade(1 - q, () => shape(() => g.ellipse(w.wx - 8, 712, 8 + q * 20, 2 + q * 4, 0, 0, 7), null, '#7f97c4', 2)); }
  g.restore(); rain(now, 0.4);
}
/** 书店里面：一整面墙的门。fade 0–1：最后那块牌子的字化成灰 */
export function inside(k, c, w, now) {
  const { g, box, line, at, glow, shape, dot } = k;
  box(-60, -60, 520, 800, '#3a271f'); g.save(); g.translate(-w.cam, 0);
  box(w.cam - 60, 160, 520, 12, '#5c4030'); for (const x of [120, 520, 920, 1320, 1720, 2120, 2520]) { line([[x, -60], [x, 34]], '#1f1511', 3); shape(() => { g.moveTo(x - 24, 50); g.quadraticCurveTo(x, 16, x + 24, 50); g.closePath(); }, '#e8b04a'); glow(x, 90, 280, 0.34); }
  box(w.cam - 60, 590, 520, 260, '#6a4836'); for (let x = -40; x < 2700; x += 90) line([[x, 590], [x - 60, 800]], '#593b2c', 2);
  DOORS.forEach((d, i) => {
    if (d.x - w.cam > W + 60 || d.x + d.w < w.cam - 60) return;
    at(d.x, 592, () => {
      if (d.kind === 0) k.arch(0, -d.h, d.w, d.h, d.c); else if (d.kind === 4) { for (let x = 0; x < d.w; x += 6) shape(() => { g.moveTo(x, -d.h); g.quadraticCurveTo(x + 3 + Math.sin(now * 1.5 + x) * 1.5, -d.h / 2, x, 0); }, null, d.c, 6); line([[-4, -d.h], [d.w + 4, -d.h]], '#d9c39a', 4); } else box(0, -d.h, d.w, d.h, d.c, 2);
      if (d.kind === 1) for (let x = 6; x < d.w; x += 8) line([[x, -d.h + 3], [x, -3]], 'rgba(0,0,0,.25)', 2);
      if (d.kind === 2) { box(6, -d.h + 8, d.w - 12, d.h * 0.4, 'rgba(0,0,0,.2)', 2); box(6, -d.h * 0.48, d.w - 12, d.h * 0.4, 'rgba(0,0,0,.2)', 2); }
      if (d.kind === 3) { line([[4, -d.h * 0.3], [d.w - 4, -d.h * 0.7]], 'rgba(255,255,255,.14)', 3); }
      if (d.kind !== 4) dot(d.w - 7, -Math.min(46, d.h * 0.45), 2.6, '#e8b04a');
      const px = d.w / 2 - 16, py = -d.h - 28; box(px, py, 32, 19, '#c2936a', 2);
      const gone = d === LAST ? 1 : i >= DOORS.length - 3 ? w.dust * 0.6 : 0;
      k.fade(1 - gone, () => { line([[px + 6, py + 6.5], [px + 26, py + 6.5]], '#4a2f1f', 2.4); line([[px + 6, py + 12.5], [px + 19, py + 12.5]], '#4a2f1f', 2.4); });
      if (d.kind === 9) for (let j = 0; j < 4; j++) { const q = (now * 0.5 + j / 4) % 1; k.fade(Math.sin(q * Math.PI) * 0.7, () => shape(() => { g.moveTo(4 + j * 12, -2); g.quadraticCurveTo(j * 14 - 26 * q, 14 + 14 * q, 14 + j * 10 - 60 * q, 20 + 34 * q); }, null, '#c9c2e6', 3)); }
    });
  });
  if (w.dust > 0 && w.dust < 1) { const q = seeded(5); for (let j = 0; j < 34; j++) { const a = cl(w.dust * 1.9 - q() * 0.9), x = LAST.x + 15 + q() * 32, y = 592 - LAST.h - 19; k.fade((1 - a) * (a > 0 ? 1 : 0), () => dot(x + a * (30 + q() * 60), y - a * (20 + q() * 90) + Math.sin(now * 2 + j) * 3, 1.3 + q() * 1.6, '#fbf5ea')); } }
  if (!w.empty) c.keeper(112, 640, { look: w.klook, sew: w.sew ? now : 0, point: w.point }); box(10, 600, 206, 18, '#a8785a', 3); box(18, 618, 190, 100, '#7c5440'); box(84, 586, 50, 15, '#9a4a3c', 3);
  if (!w.alone) c.wei(w.wx, 722, { look: w.look, walk: w.walk, arm: w.arm || 0, up: w.up || 0 });
  w.over?.();
  g.restore();
}
export const street = {
  order: ['run', 'enter', 'hello', 'look', 'blank', 'tell'],
  fresh: () => ({ wx: 40, vx: 0, cam: -110, walk: 0, look: 1, lit: [0, 0, 0, 0], ghost: 0, nod: 0, open: 0, said: 0, dust: 0, klook: 0, sew: 1, point: 0, indoors: false }),
  phases: {
    run: {
      hint: HINT.run,
      tick(w, dt, s, d) {
        w.iris = ramp(s, 0.1, 1.3); const dir = d.finger ? (d.finger[0] < 110 ? -1 : 1) : w.auto ? 1 : 0;
        w.vx = lerp(w.vx, dir * 255, Math.min(1, dt * 7)); w.wx = Math.max(20, w.wx + w.vx * dt); w.walk = Math.abs(w.vx) > 25 ? d.now : 0; if (Math.abs(w.vx) > 25) w.look = Math.sign(w.vx);
        w.cam += (w.wx - 150 - w.cam) * Math.min(1, dt * 5);
        const i = STOPS.findIndex((x) => Math.abs(x - w.wx) < 130); STOPS.forEach((x, j) => { if (w.wx > x - 120) { if (!w.lit[j]) d.hit(); w.lit[j] = Math.min(1, w.lit[j] + dt * 1.6); } });
        w.ghost += ((i >= 0 ? 1 : 0) - w.ghost) * Math.min(1, dt * 4); w.nod = i >= 0 ? Math.max(0, Math.sin((w.wx - STOPS[i] + 90) / 26)) : 0;
        if (i === 1 && !w.said) w.said = d.now; d.speak(w.said && d.now - w.said < 3.2 ? SAY.neighbours2 : null);
        if (w.wx < 120) w.hand = slide(d, [240, 640], [240, 640], 0.8);
        if (w.wx > SHOP - 70) d.next();
      },
      act(w) { w.auto = true; },
    },
    enter: { in(w, d) { d.speak(null); }, tick(w, dt, s, d) { w.ghost *= 1 - dt * 3; w.wx = lerp(SHOP - 70, SHOP + 2, ease(s / 0.9)); w.walk = s < 0.9 ? d.now : 0; w.cam += (SHOP - 195 - w.cam) * Math.min(1, dt * 4); w.open = ramp(s, 0.8, 1.5); w.iris = 1 - ramp(s, 1.6, 2.3); if (s > 2.4) d.next(); } },
    hello: { in(w) { Object.assign(w, { indoors: true, cam: 0, wx: 284, walk: 0, look: -1 }); }, tick(w, dt, s, d) { w.iris = ramp(s, 0.1, 1.2); w.klook = 0; if (s > 1.4) d.speak(SAY.eighty2); if (s > 4.8) { d.speak(null); d.next(); } } },
    look: {
      hint: HINT.doors,
      tick(w, dt, s, d) { w.look = 1; if (w.auto) w.vx = -700; if (!d.finger || w.auto) { w.cam -= w.vx * dt; w.vx *= w.auto ? 1 : Math.exp(-dt * 3.2); } w.cam = cl(w.cam, 0, FAR); w.hand = w.cam < 80 ? slide(d, [300, 470], [110, 470]) : null; if (w.cam > FAR - 60) d.next(); },
      tap(w) { w.vx = 0; }, move(w, p, v) { w.cam = cl(w.cam - v[0] * 1.9, 0, FAR); w.vx = lerp(w.vx, v[0] * 75, 0.4); }, act(w) { w.auto = true; },
    },
    blank: { tick(w, dt, s, d) { w.cam += (FAR - w.cam) * Math.min(1, dt * 4); w.dust = cl((s - 0.8) / 5.2); w.sew = 0; d.speak(s > 0.5 && s < 3 ? SAY.month2 : s > 3.3 && s < 6.4 ? SAY.gone2 : null); if (s > 6.6) d.next(); } },
    tell: {
      tick(w, dt, s, d) {
        const low = DOORS[LOW].x; w.cam += (low - 190 - w.cam) * Math.min(1, dt * 2.6); if (w.wx < low - 72) { w.wx = Math.max(w.wx, low - 250); w.wx += 120 * dt; w.walk = d.now; } else w.walk = 0; w.look = 1;
        d.speak(s > 1.6 && s < 4.2 ? SAY.know2 : s > 4.6 && s < 9 ? SAY.boy2 : null); w.iris = 1 - ramp(s, 9.2, 10); if (s > 10.1) d.next();
      },
    },
  },
  draw(k, c, w, now) { if (w.indoors) inside(k, c, w, now); else outside(k, c, w, now); },
};
