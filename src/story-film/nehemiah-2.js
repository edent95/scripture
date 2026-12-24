// 《尼希米记》第 2 章故事版的画面：酒杯里的害怕、几封信、夜里绕城看缺口、「我们起来建造吧」。人物颜色与布景见 nehemiah-1.js。
// 夜里那几刻：牲口背上不画人，尼希米的光在牲口旁边走；经文只写「一头牲口」，画成驴。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, QUEEN, RND, STONE, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '尼希米拿起酒来递给王', set: 'serve', dur: 7, p: {} },
  { at: '为什么脸色这么难看', set: 'asked', dur: 6.5, p: {} },
  { at: '我就非常害怕', set: 'fear', dur: 8, p: {} },
  { at: '我祖先坟墓所在的那座城荒废了', set: 'graves', dur: 7.5, p: {} },
  { at: '那你要求什么', set: 'breath', dur: 7, p: {} },
  { at: '求王派我到犹大', set: 'send', dur: 7, p: {} },
  { at: '王后坐在王的旁边', set: 'howlong', dur: 7.5, p: {} },
  { at: '他又求王写几封信', set: 'letters', dur: 7.5, p: {} },
  { at: '管王的园林的亚萨', set: 'forest', dur: 7.5, p: {} },
  { at: '尼希米过了大河', set: 'river', dur: 7.5, p: {} },
  { at: '非常不高兴', set: 'sour', dur: 7, p: {} },
  { at: '在那里住了三天', set: 'three', dur: 7.5, p: {} },
  { at: '他夜里起来，只带着几个人', set: 'rise', dur: 7.5, p: {} },
  { at: '他从谷门出去', set: 'route', dur: 8, p: {} },
  { at: '他一路察看', set: 'inspect', dur: 8, p: {} },
  { at: '到了泉门和王池', set: 'blocked', dur: 7.5, p: {} },
  { at: '他就顺着溪谷往上走', set: 'valley', dur: 8, p: {} },
  { at: '官员们不知道他去了哪里', set: 'asleep', dur: 7, p: {} },
  { at: '来吧，我们把耶路撒冷的城墙', set: 'come', dur: 7, p: {} },
  { at: '我们起来建造吧', set: 'arise', dur: 8, p: {} },
  { at: '你们要背叛王吗', set: 'mock', dur: 7, p: {} },
  { at: '天上的上帝会使我们成功', set: 'answer', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, horse, ink, moon, seg, sky } = K;
  const W = walls(K), { U, above, box, curve, day, donkey, fade, folks, gesh, haze, land, motes, neh, one, portal, prints, pts, road, run, san, say, shape, tob } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200];
  const ruinA = (x) => { const q = rnd(Math.floor(x / 46) * 3 + 300); return q < 0.35 ? 0.05 : q < 0.7 ? 0.36 : 0.72; };
  const throneRoom = (now, dim = 0) => { U.hall({}); for (const e of [-1, 1]) U.cloth(200 + e * 86 - 30, 200 + e * 86 + 30, 34, 108, 'purple', now); U.throne(200, 212, 1); U.king(200, U.seatY(212, 1), 10); if (dim) W.veil(dim); };
  /** 手边一盏小油灯照出的一小片 */
  const glowAt = (x, y, k = 1) => haze(x, y, 96 * k, 60 * k, 0.75, '255,196,120');
  const party = (x, y, k, now, walk = 1, dir = 1) => { glowAt(x, y - 6, k); donkey(x - dir * 34 * k, y + 10 * k, 0.72 * k, dir, now, { walk }); neh(x + dir * 14 * k, y, 9 * k, now); folks([[x - dir * 86 * k, y + 9 * k], [x - dir * 104 * k, y + 2 * k], [x - dir * 98 * k, y + 16 * k]], now, { r: 4.4 * k, a: 0.7 }); };
  const crowdUp = (now, y0, t, n = 34, seed = 3) => pts(n, 200, y0, 190, 26, seed).forEach(([x, y], m) => { const k = ramp(t, rnd(m) * 0.6, rnd(m) * 0.6 + 0.4); one(x, y - 6 * k, LAMP, 5.8, 0.6 + 0.4 * k, now); });
  return {
    serve({ now, s }) {
      // 他把酒杯端到王面前的小桌上；金光比平时暗
      const t = ramp(s, 0.4, 5), x = lerp(40, 140, t); throneRoom(now); U.table(212, 254, 74, 28); neh(x, 236, 12, now, lerp(1, 0.6, t)); U.cup(4, lerp(x + 24, 212, t), lerp(246, 226, t) - 10 * Math.sin(Math.PI * t), 1, 'gold', 1); prints((q) => [lerp(40, 140, q), 254], t, GOLD, 1, 0.1);
    },
    asked({ now, s }) {
      const t = ramp(s, 0.2, 5); W.cam(lerp(1, 1.24, t), 190, 170, 160, () => { throneRoom(now); U.table(212, 254, 74, 28); U.cup(4, 212, 226, 1, 'gold', 1); neh(140, 238, 12, now, lerp(0.75, 0.42, t)); say(192, 152, 2.1, now, '214,186,244', ramp(s, 0.4, 1.4), 66, 16, 0.42); });
    },
    fear({ now, s }) {
      // 近看那只酒碗：酒面一直在抖，映在里面的金光碎成一片一片；王的光压在上面，屋子暗下去
      const t = ramp(s, 0.2, 6), sh = Math.sin(now * 23) * 1.3 * t; g.fillStyle = '#0b1026'; g.fillRect(L, -400, R - L, 1100); haze(200, -10, 280, 130, 0.8 * t, '150,110,210'); U.king(200, 66, 16, 0.45 + 0.55 * t); g.fillStyle = '#141b38'; g.fillRect(L, 236, R - L, 400); seg(L, 236, R, 236, GOLD, 0.6, 1.2);
      at(200 + sh, 236, 0, () => { shape([[-96, -84], [-88, -30, -50, -12], [-30, -4, -26, 0], [26, 0], [30, -4, 50, -12], [88, -30, 96, -84]]); g.closePath(); fill('#a87c34'); ink('255,232,170', 1, 1.8); for (let n = -5; n <= 5; n++) shape([[n * 16.6, -68], [n * 14, -34, n * 6, -8]]), ink('255,232,170', 0.6, 1.1); ell(0, -84, 96, 21); fill('#2a1a22'); ell(0, -82, 90, 18.4); fill('#8f2446'); g.save(); g.clip(); for (let n = 0; n < 6; n++) { const q = (now * 0.75 + n / 6) % 1; ell(0, -82, 90 * q, 18.4 * q); ink('250,170,190', 0.85 * t * (1 - q), 1.5); } for (let n = 0; n < 15; n++) { const q = Math.sin(now * 9 + n * 2.1) * 9 * t, v = -92 + n * 1.5; seg(-13 + q - rnd(n) * 8, v, 13 + q + rnd(n + 20) * 8, v, '255,226,158', 0.85, 1.5); } g.restore(); ell(0, -84, 96, 21); ink('255,232,170', 1, 1.8); });
      neh(58 + Math.sin(now * 19) * 1.5 * t, 218 + Math.cos(now * 17) * t, lerp(12, 8, t), now, lerp(1, 0.6, t));
    },
    graves({ now, s }) {
      // 说给王听的那座城：塌着的城墙，城外山坡上祖先的坟
      const t = ramp(s, 0.4, 4.4); sky(0.9); land(112); W.circuit(now, { cx: 236, cy: 118, rx: 118, ry: 46, H: 16, h: () => 0, gate: () => 0, houses: 0.6, lit: 0.2, temple: 0.5 }); fade(ramp(s, 1.4, 3.6), () => { W.tomb(84, 230, 0.62, { shut: 1 }); W.tomb(322, 240, 0.56, { shut: 1 }); }); neh(204, lerp(262, 246, t), 11, now); W.wisp(204, 236, 226, 176, 0.5 * t);
    },
    breath({ now, s }) {
      // 问和答之间的一小会儿：别的都暗着，只有一缕祈祷往上走
      const t = ramp(s, 0.6, 5.4); throneRoom(now, 0.62); neh(118, 236, 13, now); motes(118, 224, 10, lerp(20, 215, t), -1.7, -1.25, now, 1, { n: 40, flow: 0.16, k: 1.5 }); haze(168, lerp(200, 6, t), 60, 50, 1.2 * t); haze(190, -20, 240, 90, 1.1 * t);
    },
    send({ now, s }) {
      const t = ramp(s, 0.6, 6); day(0.3); land(150); U.palaceFar(334, 150, 0.52, now); W.circuit(now, { cx: 66, cy: 128, rx: 62, ry: 24, H: 10, h: () => 0, gate: () => 0, houses: 0.6, lit: 0.3, temple: 0.6 }); const Pt = curve([330, 166], [300, 262], [130, 262], [70, 176]); road(Pt, 16, 34, 0.7); for (let n = 0; n < 22; n++) { const q = n / 21; if (q < t) { ell(...Pt(q), 2, 1.5); fill('rgba(255,226,158,0.8)'); } } neh(318, 172, 9, now); haze(66, 130, 90, 50, 0.9 * ramp(s, 4, 6.4)); W.beam(120, 236, 46, 0.9, -0.05); W.hammer(168, 240, 0.9, -0.1);
    },
    howlong({ now, s }) {
      // 王和王后；从去到回的日子，一个太阳接一个太阳
      const t = ramp(s, 1, 6.6); U.hall({ cols: [-330, -210, -60, 460, 590, 710] }); U.throne(126, 212, 0.94); U.king(126, U.seatY(212, 0.94), 10); U.throne(250, 212, 0.8, 'red'); haze(250, 150, 56, 46, 0.5, QUEEN); one(250, U.seatY(212, 0.8), QUEEN, 8, 1, now); neh(66, 244, 11, now); for (let n = 0; n < 12; n++) { const a = ramp(t, n / 13, n / 13 + 0.08), x = 96 + n * 26, y = 262 - 18 * Math.sin((n / 11) * Math.PI); if (a > 0) { haze(x, y, 20 * a + 1, 18 * a + 1, 0.7 * a); ell(x, y, 5.6 * a, 5.6 * a); fill('#f0c878'); for (let m = 0; m < 8; m++) { const q = (m / 8) * TAU; seg(x + Math.cos(q) * 7.6, y + Math.sin(q) * 7.6, x + Math.cos(q) * 10.4, y + Math.sin(q) * 10.4, GOLD, 0.9 * a, 1.1); } } }
    },
    letters({ now, s }) {
      const t = ramp(s, 0.2, 3.4); U.hall({ cols: [-300, -180, -60, 460, 580, 700], top: 6 }); U.table(200, 262, 320, 54); U.scroll(150, 150, 172, 74, { t, seal: ramp(s, 4, 4.8) }); const d = ramp(s, 3.2, 4.2) * (1 - ramp(s, 4.6, 5.4)); U.signet(lerp(300, 190, d), lerp(160, 178, d), 0.7, lerp(0, 2.6, d)); for (let n = 0; n < 3; n++) U.letter(240 + n * 40, 200 - (n % 2) * 3, 0.95, 0.04 * (n - 1), ramp(s, 4.8 + n * 0.5, 5.4 + n * 0.5)); neh(40, 186, 12, now);
    },
    forest({ now, s }) {
      // 王的园林：高大的树，砍下来的木料一根根往外运
      const t = ramp(s, 0.4, 6.4); day(0.25); land(130); for (let n = 0; n < 17; n++) { const x = -330 + n * 62 + rnd(n) * 20; if (x > 96 && x < 296) continue; U.cypress(x, 178 + (n % 3) * 8, 112 + rnd(n + 9) * 30, now); } for (const [x, y] of [[128, 176], [272, 180]]) { ell(x, y, 9, 4); fill('#b98a5a'); ink('236,190,130', 1, 1.2); ell(x, y, 4, 1.8); ink('120,80,50', 1, 0.9); } U.letter(66, 238, 1.1, -0.1); W.man('176,214,130')(98, 216, 9, now); for (let n = 0; n < 5; n++) { const q = cl(t * 1.7 - n * 0.16); if (q > 0) W.beam(lerp(150, 262 + (n % 2) * 14, q), lerp(182, 250 - n * 9, q), 108, 1, lerp(0.5, 0.01 * (n - 2), q)); }
    },
    river({ now, s }) {
      const t = ramp(s, 0, 7); day(0.3); land(96); shape([[232, 97], [214, 150, 262, 190], [300, 240, 240, 330], [120, 330], [170, 240, 150, 190], [130, 150, 206, 97]]); g.closePath(); fill('#1f5a8e'); ink('170,220,250', 1, 1.4); g.save(); g.clip(); for (let n = 0; n < 34; n++) { const y = 100 + rnd(n) * 190, x = 200 + (rnd(n + 40) - 0.5) * 150 + Math.sin(now * 0.7 + n) * 6; shape([[x - 11, y], [x, y - 3, x + 11, y]]); ink('190,230,252', 0.65, 1.2); } g.restore();
      const X = (q) => lerp(430, 60, q); for (let n = 0; n < 3; n++) { const q = cl(t * 1.5 - 0.02 - n * 0.2), x = X(q) + [-22, 40, 50][n] * q, y = [208, 202, 256][n]; at(x, y, 0, () => { g.scale(-1, 1); horse(0, 0, 0.6, now * 5 + n, 1, ['#4a4668', '222,214,240', '196,150,220']); }); if (x > 158 && x < 268) for (let m = 0; m < 3; m++) { ell(x - 12 + m * 12, y, 9, 2.4); ink('220,240,255', 0.8, 1.2); } W.spear(x + 35, y, 50, 1, 0.08); } const q = cl(t * 1.5 + 0.1); neh(X(q) + 2, 246, 10, now); U.letter(X(q) - 24, 256, 0.8, 0.05); box(20, 116, 44, 40, '#2c3a62', STONE, 1, 1.2); box(36, 134, 12, 22, 'rgba(255,206,122,0.8)', GOLD, 0.9, 1); seg(16, 116, 68, 116, STONE, 1, 2.4);
    },
    sour({ now, s }) {
      // 山坡上两个人看着那支队伍往耶路撒冷去
      const t = ramp(s, 0.2, 6); sky(0.9); land(128); W.circuit(now, { cx: 292, cy: 118, rx: 74, ry: 26, H: 10, h: () => 0, gate: () => 0, houses: 0.6, lit: 0.4, temple: 0.6 }); const Pt = curve([420, 262], [340, 250], [270, 230], [286, 156]); prints(Pt, t, GOLD, 1, 0.06); neh(...Pt(t), 7, now); for (let n = 1; n < 5; n++) one(...Pt(cl(t - n * 0.05)), LAMP, 4, 0.9, now);
      W.mount(66, 176, 200, 330, '#2b2c4c', '204,150,130'); const k = 1 + 0.1 * Math.sin(now * 3); haze(56, 150, 110 * k, 80, 0.9 * t, FOE); san(44, 160, lerp(8, 13, t) * k, now); tob(88, 164, lerp(7, 10, t) * k, now);
    },
    three({ now, s }) {
      const q = cl(s / 7), a = (q * 3) % 1, light0 = q >= 1 ? 0 : Math.sin(a * Math.PI); day(light0 * 0.9); if (q < 1) { const th = Math.PI * (1 - a), x = 200 + Math.cos(th) * 190, y = 120 - Math.sin(th) * 110; haze(x, y, 70, 60, 1.2 * light0); ell(x, y, 11, 11); fill('#f4d48c'); } else moon(70, 44, 0.9, 0); land(118); W.circuit(now, { cy: 160, rx: 140, ry: 56, h: () => 0, gate: () => 0, houses: 0.62, lit: 1 - light0, temple: 0.8 }); neh(lerp(20, 176, ramp(s, 0, 2)), lerp(240, 178, ramp(s, 0, 2)), 8, now);
    },
    rise({ now, s }) {
      const t = ramp(s, 1, 6.2); sky(1); moon(330, 42, 0.9, 0); land(150); for (const [x, w, h, l] of [[-120, 70, 46, 0], [-30, 66, 52, 0.1], [92, 84, 62, 0.9 - 0.6 * t], [196, 62, 46, 0], [292, 70, 54, 0], [384, 66, 48, 0], [480, 72, 56, 0]]) U.house(x, 178, w, h, l); party(lerp(130, 262, t), 224, 1.05, now, t < 1 ? 1 : 0); prints((q) => [lerp(100, 270, q), 246], t, GOLD, 1.1, 0.09);
    },
    route({ now, s }) {
      // 从高处看：一点光带着驴，从西边的谷门出去，沿着城外往南
      const t = ramp(s, 0.4, 7.4), u0 = W.UG[3], u1 = W.UG[4]; sky(1); land(74); const o = { cy: 138, rx: 150, ry: 66 }; W.circuit(now, { ...o, h: () => 0, gate: () => 0, houses: 0.62, lit: 0.1, temple: 0.4 }); const out = (q) => { const [x, y] = W.P(lerp(u0, u1, q), o), k = 1.17 * Math.min(1, 0.86 + q * 2); return [200 + (x - 200) * k, 138 + (y - 138) * (k + 0.06) + 7]; }; prints(out, t, GOLD, 1.2, 0.035); const [x, y] = out(t); glowAt(x, y, 0.8); donkey(x - 17, y + 8, 0.36, 1, now, { walk: 1 }); neh(x + 6, y + 2, 7.5, now);
    },
    inspect({ now, s }) {
      // 近看：灯光照到哪里，塌的墙和烧过的门就露出来
      const t = ramp(s, 0, 7.6), X = lerp(300, -70, t); sky(0.8); g.save(); g.translate(X - 200, 0); run(-420, 60, 204, 96, ruinA, { seed: 3 }); portal(236, 204, 0.98, { built: 0.3, doors: 0, burnt: 1, lit: 0 }); run(300, 1000, 204, 96, ruinA, { seed: 9 }); g.restore(); W.ground(210, '#141c38'); const lx = 236; { const q = g.createRadialGradient(lx, 180, 60, lx, 180, 250); q.addColorStop(0, 'rgba(6,9,22,0)'); q.addColorStop(1, 'rgba(6,9,22,0.86)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } party(lx, 234, 1.1, now, 1);
    },
    blocked({ now, s }) {
      const t = ramp(s, 0.2, 3.6); sky(0.9); land(140); run(-420, 60, 190, 96, ruinA, { seed: 3 }); portal(118, 192, 0.9, { built: 0.3, doors: 0, burnt: 1, lit: 0 }); run(172, 820, 190, 96, ruinA, { seed: 21 }); W.pool(330, 250, 62, 17, now); for (const [x, y, w, n, z] of [[236, 236, 90, 10, 0], [262, 224, 80, 9, 60], [246, 212, 60, 8, 120], [236, 254, 100, 10, 180], [256, 203, 36, 5, 240]]) at(x, y, 0, () => { g.scale(1.7, 1.7); W.stones(0, 0, w / 1.7, n, z); }); const x = lerp(30, 142, t) - 5 * Math.sin(ramp(s, 3.6, 5.4) * Math.PI); glowAt(x + 20, 226, 1.1); donkey(x - 26, 246, 0.8, 1, now, { walk: t < 1 ? 1 : 0, down: 0.5 * ramp(s, 3.8, 5) }); neh(x + 26, 228, 10, now); folks([[x - 84, 240], [x - 100, 250]], now, { r: 4.6, a: 0.7 });
    },
    valley({ now, s }) {
      // 溪谷在城的东边：往上走一段，再转身，绕回西边的谷门进城
      const t = cl(s / 7.6); sky(1); land(74); const o = { cy: 138, rx: 150, ry: 66 }; W.circuit(now, { ...o, h: () => 0, gate: () => 0, houses: 0.62, lit: 0.1, temple: 0.4 }); shape([[300, 262], [350, 220, 372, 160], [380, 120, 352, 84]]); ink('90,150,200', 0.8, 2.4); const F = (u, k) => { const [x, y] = W.P(u, o); return [200 + (x - 200) * k, 138 + (y - 138) * (k + 0.06) + 7]; }; const Pt = (q) => (q < 0.4 ? F(lerp(0.575, 0.8, q / 0.4), 1.15) : q < 0.93 ? F(lerp(0.8, 0.33, (q - 0.4) / 0.53), 1.24) : F(0.33, lerp(1.24, 0.72, (q - 0.93) / 0.07))); prints(Pt, t, GOLD, 1.1, 0.02); const [x, y] = Pt(t), d = t < 0.4 ? 1 : -1; glowAt(x, y, 0.8); if (t < 0.94) donkey(x - d * 17, y + 8, 0.34, d, now, { walk: 1 }); neh(x + d * 6, y + 2, 7.5, now);
    },
    asleep({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(1); moon(60, 40, 0.9, 0); land(120); for (const [x, y, w, h] of [[30, 164, 70, 44], [122, 158, 74, 50], [214, 164, 68, 44], [312, 158, 78, 50], [-70, 160, 76, 48], [404, 164, 72, 46], [500, 160, 72, 48], [-160, 162, 70, 46]]) U.house(x, y, w, h, 0.02); for (const [x, y] of [[62, 216], [150, 202], [246, 218], [336, 204]]) { one(x, y - 34, LAMP, 5.6, 0.42 + 0.1 * Math.sin(now * 1.2 + x), now); } const x = lerp(-10, 330, t); prints((q) => [lerp(-10, 330, q), 256], t, GOLD, 1.1, 0.05); neh(x, 246, 9.5, now, 0.85);
    },
    come({ now, s }) {
      const t = ramp(s, 0.2, 4.4); day(0.36); land(130); run(-420, 90, 190, 92, ruinA, { seed: 3 }); run(312, 820, 190, 92, ruinA, { seed: 21 }); portal(200, 192, 0.96, { built: 0.3, doors: 0, burnt: 1, lit: 0 }); pts(34, 200, 244, 190, 22, 3).forEach(([x, y]) => one(lerp(x + (x - 200) * 0.8, x, t), y, LAMP, 5.8, 0.6, now)); neh(200, 212, 12, now); for (const [d, f, w] of [[Math.PI / 2, 40, 1.2], [Math.PI, 90, 0.4], [0, 90, 0.4]]) say(200, 212, d, now, GOLD, ramp(s, 2.6, 4), f, 18, w);
    },
    arise({ now, s }) {
      // 众人站起来，光亮了；石头一块块上墙
      const t = ramp(s, 0.2, 7); day(0.5); land(130); const f = (x) => Math.max(ruinA(x) * 0.9, cl(t * 1.5 - 0.3 - Math.abs(x - 200) / 900)); run(-420, 142, 190, 92, f, { seed: 3 }); run(258, 820, 190, 92, f, { seed: 21 }); portal(200, 192, 0.96, { built: 0.3 + 0.35 * t, doors: 0, burnt: 1 - t, lit: 0.2 }); crowdUp(now, 246, ramp(s, 0, 2.4)); neh(200, 216, 13, now); for (let n = 0; n < 9; n++) { const q = (now * 0.24 + n / 9) % 1, x = 34 + n * 42 + (n > 3 ? 22 : 0), v = lerp(236, 178, q); fade(ramp(s, 1.4, 2.6) * Math.sin(Math.PI * q), () => W.stones(x, v, 10, 1, n * 7)); } W.beam(66, 262, 60, 0.9, 0.03); W.mortar(330, 268, 0.9); W.pickBasket(120, 272, 0.8); W.hammer(276, 262, 0.9, -0.2);
    },
    mock({ now, s }) {
      const t = ramp(s, 0.2, 3); day(0.3); land(130); run(210, 820, 196, 90, (x) => 0.32 + 0.12 * Math.sin(x / 40), { seed: 5 }); pts(12, 316, 232, 74, 16, 3).forEach(([x, y]) => one(x, y, LAMP, 5.4, lerp(1, 0.66, t), now)); neh(238, 222, 12, now); W.mount(20, 170, 190, 330, '#2b2c4c', '204,150,130'); const j = (n) => 3 * Math.abs(Math.sin(now * 5 + n)), d = 60 * (1 - t); san(34 - d, 154 - j(0), lerp(8, 13, t), now); tob(74 - d, 166 - j(1), 10, now); gesh(-4 - d, 168 - j(2), 10, now); say(52, 156, 0.42, now, '244,120,96', t, 130, 18, 0.36);
    },
    answer({ now, s }) {
      const t = ramp(s, 0.4, 6); day(0.35); land(120); above(256, t, now); const f = (x) => cl(0.34 + 0.6 * t - Math.abs(x - 260) / 1500); run(150, 820, 200, 96, f, { seed: 5 }); portal(120, 202, 1, { built: lerp(0.55, 1, t), doors: ramp(t, 0.6, 1), open: 0, lit: 0.4 }); pts(18, 290, 240, 92, 16, 3).forEach(([x, y]) => one(x, y, LAMP, 5.8, 1, now)); neh(200, 232, 13, now); [[san, 34, 226], [tob, 8, 240], [gesh, 44, 250]].forEach(([f2, x, y], n) => f2(x - 30 * t + n * 4, y, 9.5, now, 1 - 0.5 * t));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
