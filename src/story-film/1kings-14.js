// 《列王纪上》第 14 章故事版的画面：耶罗波安的妻子改装去见瞎了眼的先知，孩子死了；埃及王拿走耶路撒冷的金盾牌。
// 光：耶罗波安 = 橙加窄金额带，他的妻子 = 浅桃，孩子亚比雅 = 一盏暖白小光，先知亚希雅 = 米黄，罗波安 = 蓝紫加额带，示撒 = 大的红加额带。
import { GOLD, L, LAMP, R, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BOY, BRONZE, FOE, JEROBOAM, REHOBOAM } from './1kings-17.js';
import { divided } from './1kings-12.js';

const WIFE = '255,188,160', AHIJAH = '234,218,170', NADAB = '250,206,120', ABIJAM = '206,178,250';
const RND = (() => { const r = seeded(14014); return Array.from({ length: 1000 }, () => r()); })();

export const BEATS = [
  { at: '亚比雅生了病', set: 'sick', dur: 7, p: {} },
  { at: '王叫妻子改了装', set: 'disguise', dur: 7.5, p: {} },
  { at: '亚希雅已经老得看不见了', set: 'blind', dur: 7.5, p: {} },
  { at: '你为什么装成别人', set: 'known', dur: 7, p: {} },
  { at: '我把国从大卫家撕下来给了你', set: 'given', dur: 7.5, p: {} },
  { at: '耶罗波安的家要被除尽', set: 'swept', dur: 7.5, p: {} },
  { at: '你的脚一进城', set: 'foot', dur: 7.5, p: {} },
  { at: '像水里的芦苇一样摇动', set: 'reed', dur: 8, p: {} },
  { at: '刚走到屋门槛', set: 'threshold', dur: 7.5, p: {} },
  { at: '人们埋葬了他', set: 'buried', dur: 7.5, p: {} },
  { at: '他的儿子拿答接着作王', set: 'nadab', dur: 7, p: {} },
  { at: '在耶路撒冷作王十七年', set: 'south', dur: 7, p: {} },
  { at: '每一棵青翠的树下', set: 'hills', dur: 7.5, p: {} },
  { at: '埃及王示撒上来攻打', set: 'shishak', dur: 7.5, p: {} },
  { at: '所罗门做的所有金盾牌', set: 'gold', dur: 7.5, p: {} },
  { at: '罗波安只好做铜盾牌来代替', set: 'bronze', dur: 7.5, p: {} },
  { at: '常年有战争', set: 'war', dur: 7.5, p: {} },
  { at: '他的儿子亚比央接着作王', set: 'abijam', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, moon, path, seg, sky } = K;
  const S = divided(K), { above, cakeOn, calf, crown, curve, day, doorway, dust, fade, folks, haze, hut, jeru, king, land, mat, oak, one, out: ringOut, plinth, prints, pts, raven, rent, road, say, shape, smoke, solTemple, spear, tears, tomb, vision, who, wild } = S;
  const jero = (x, y, r, now, a = 1) => king(x, y, r, now, JEROBOAM, a), reho = (x, y, r, now, a = 1) => king(x, y, r, now, REHOBOAM, a), old = (x, y, r, now, a = 1) => who(x, y, r, now, AHIJAH, a), boy = (x, y, r, now, a = 1) => { haze(x, y, r * 7, r * 6, 0.5 * a, BOY); one(x, y, BOY, r, a, now); };
  /** 王后；plain 1 = 改了装：没有额带、颜色变灰 */
  const wife = (x, y, r, now, plain = 0, a = 1) => { who(x, y, r, now, WIFE, a * (1 - plain)); who(x, y, r, now, '168,176,196', a * plain); if (plain < 1) crown(x, y - r * 1.2, r / 8.5, a * (1 - plain)); };
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.35 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  /** 圆盾，边上一圈钉子，里面两道压出来的棱。底边中间在 (x, y)，高 h */
  const pavis = (x, y, h, metal = 1, rot = 0) => at(x, y - h / 2, rot, () => { const r = h / 2, c = metal > 0.5 ? '255,240,190' : '248,196,146'; ell(0, 0, r * 0.9, r); fill(metal > 0.5 ? '#c9922c' : '#7e4c30'); ink(c, 1, 2); ell(0, 0, r * 0.7, r * 0.78); ink(c, 0.8, 1.1); ell(0, 0, r * 0.38, r * 0.44); fill(metal > 0.5 ? '#e0b04c' : '#96603e'); ink(c, 0.8, 1); for (let n = 0; n < 12; n++) { const t = n * 0.5236; ell(Math.cos(t + 0.4) * r * 0.8, Math.sin(t + 0.4) * r * 0.89, 1.2, 1.2); fill(`rgb(${c})`); } });
  const palaceRoom = (now) => S.cedarRoom(now, { win: 60, view: () => sky(1) });
  return {
    sick({ now, s }) {
      palaceRoom(now); S.lamp(366, 212, now, 1, 1.7); mat(210, 244, 120); const k = ramp(s, 0.4, 5.4); boy(210, 230, lerp(9, 5.4, k) * (1 + 0.1 * k * Math.sin(now * 5)), now, lerp(1, 0.5, k)); wife(lerp(360, 288, ramp(s, 0, 2)), 226, 11, now); jero(lerp(20, 128, ramp(s, 0.4, 2.8)), 222, 12, now);
    },
    disguise({ now, s }) {
      palaceRoom(now); doorway(352, 206, 50, 100, 0.25); jero(74, 224, 12, now); const k = ramp(s, 0.8, 3), t = ramp(s, 4, 6.8), x = lerp(168, 330, t); S.seat(116, 268, 0.9); fade(k, () => S.circlet(116, 237, 1)); for (let n = 0; n < 5; n++) cakeOn(214 + n * 15, 258 - (n % 2) * 6, 11); S.flask(300, 262, 0.95); prints((q) => [lerp(150, 330, q), 236], t, '168,176,196', 1, 0.12); wife(x, 216, 11, now, k); // 金额带留在凳上，光变成灰的
    },
    blind({ now, s }) {
      hut(now, 0.12); S.veil(0.3); const k = ramp(s, 0.8, 3); mat(226, 250, 110); above(226, k, now); old(226, 232, 12, now, lerp(0.6, 1, k)); vision(82, 122, 62, 50, ramp(s, 2.6, 4.4), () => { S.village(112, 108, 0.36, 0.7, now, 0.3); S.road((q) => [lerp(50, 108, q), lerp(166, 110, q)], 16, 7); const t = ramp(s, 3.6, 7.2); wife(lerp(52, 92, t), lerp(158, 124, t), 5.6, now, 1); });
    },
    known({ now, s }) {
      hut(now, 0.45); doorway(66, 212, 58, 112, 0.5); mat(296, 250, 110); old(296, 230, 12.5, now); const t = ramp(s, 0, 2.4), k = ramp(s, 3.4, 5.6), x = lerp(48, 124, t); prints((q) => [lerp(40, x - 8, q), 240], 1, '168,176,196', 1.1, 0.14); say(294, 228, Math.PI, now, AHIJAH, ramp(s, 2.2, 3.4), 120, 20, 0.36); wife(x, 224, 12, now, 1 - k);
    },
    given({ now, s }) {
      day(0.3); wild(158); const a = ramp(s, 0.4, 2.6), k = ramp(s, 3.4, 5.6); rent(150, 196, 1.3, a, '#6a4a34', JEROBOAM); jero(lerp(222, 246, k), lerp(212, 236, k), 12, now); haze(66, 190, 60, 50, 0.8); one(66, 190, GOLD, 9, 1, now); fade(k, () => { haze(330, 190, 80, 60, 0.9); plinth(330, 232, 1); calf(330, 226, 0.95, { dir: -1, now }); }); above(66, 0.7 * (1 - k), now);
    },
    swept({ now, s }) {
      const k = ramp(s, 0.4, 6); sky(1 - 0.3 * k); land(160); S.cedarHouse(212, 206, 1, now, { lit: 1 - k, win: 1 - k }); for (let n = 0; n < 16; n++) { const x = 6 + (n % 8) * 54 + RND[n] * 18, y = 226 + Math.floor(n / 8) * 30 + RND[n + 20] * 10, q = ramp(s, 0.6 + n * 0.28, 1.5 + n * 0.28); if (q < 0.98) one(x, y, JEROBOAM, lerp(6.6, 3, q), 1 - q, now); if (q > 0.5) out(x, y, 5, JEROBOAM, (q - 0.5) * 1.4); } for (let n = 0; n < 3; n++) raven(lerp(-60, 330 - n * 90, ramp(s, 1 + n * 0.6, 6.6)), 66 + n * 26 + Math.sin(now * 2 + n) * 5, 0.9, now * 6 + n * 2, 1);
    },
    foot({ now, s }) {
hut(now, 0.35); doorway(66, 212, 58, 112, 0.35); mat(316, 250, 100); old(316, 230, 12, now); say(312, 228, Math.PI, now, AHIJAH, 1 - 0.6 * ramp(s, 4, 6), 90, 20, 0.36); wife(lerp(168, 92, ramp(s, 1, 5)), 226, 11.5, now, 0, 0.85); vision(206, 116, 84, 52, ramp(s, 0.8, 2.6), () => { const k = ramp(s, 3, 6); for (let n = 0; n < 5; n++) out(140 + n * 13, 150 - (n % 2) * 8, 4, JEROBOAM, 0.7); tomb(226, 146, 0.6, {}); haze(226, 134, 50, 40, 0.9 * k, BOY); out(lerp(180, 226, k), lerp(126, 137, k), 4.6, BOY); }); // 一家人里，只有这一圈进了坟墓
    },
    reed({ now, s }) {
      day(0.2); land(120); g.fillStyle = '#1f4c76'; g.fillRect(L, 176, R - L, 400); for (let n = 0; n < 60; n++) { const x = L + RND[n + 40] * (R - L) + Math.sin(now * 0.8 + n) * 10, y = 184 + (n % 10) * 12, w = 10 + (n % 10) * 3; shape([[x - w, y], [x, y - 3, x + w, y]]); ink(LAMP, 0.4, 1); } const u = ramp(s, 4, 7.4); for (let n = 0; n < 46; n++) { const x0 = -200 + n * 18 + RND[n + 100] * 10, hh = 74 + RND[n + 150] * 46, y0 = 206 + RND[n + 200] * 40, q = ramp(u, RND[n + 250] * 0.5, 0.5 + RND[n + 250] * 0.5), sw = (Math.sin(now * 3 + x0 * 0.02) * 0.55 + 0.35) * (s < 0.3 ? s * 3 : 1); at(x0 + q * (160 + RND[n] * 120), y0 - q * (20 + RND[n + 300] * 50), sw * (1 - q) + q * (1.1 + RND[n + 330] * 0.7), () => { shape([[0, 0], [3, -hh * 0.5, hh * 0.1, -hh]]); ink('130,196,150', 1, 2); shape([[1, -hh * 0.3], [12, -hh * 0.5, 22, -hh * 0.44]]); ink('130,196,150', 0.8, 1.3); shape([[hh * 0.1 - 2, -hh], [hh * 0.1 + 4, -hh - 8, hh * 0.1 + 5, -hh - 18]]); ink('214,176,130', 1, 4); if (q > 0.05) for (const e of [-5, -1, 4]) { shape([[0, 0], [e, 5, e * 1.6, 12]]); ink('176,140,110', 1, 1.2); } }); } // 先是摇，后来连根拔起
    },
    threshold({ now, s }) {
      sky(1); land(166); S.cedarHouse(226, 232, 1.5, now, { lit: 0.5, win: 0.9 * (1 - ramp(s, 3.8, 5.4)) }); const t = ramp(s, 0, 4), x = lerp(-30, 160, t); prints((q) => [lerp(-40, x - 8, q), 254], 1, WIFE, 1.2, 0.08); wife(x, 242, 11, now, 0); const k = ramp(s, 3.8, 5.4); if (k < 0.98) boy(286, 85, lerp(8, 2, k), now, 1 - k); if (k > 0.5) out(286, 85, 6.4, BOY, (k - 0.5) * 2); tears(x, 242, 274, now, ramp(s, 5.6, 6.8));
    },
    buried({ now, s }) {
      sky(1); land(156); moon(66, 60, 0.9); const k = ramp(s, 0.2, 2.6), c = ramp(s, 3.2, 5.8); tomb(252, 220, 1.25); out(lerp(150, 252, k), lerp(238, 200, k), lerp(7.5, 6, k), BOY); if (c > 0.01) tomb(252, 220, 1.25, { shut: c }); const P = pts(46, 176, 256, 210, 20, 5); folks(P, now, { r: 5.6 }); jero(92, 232, 11, now); wife(126, 236, 10, now); for (let n = 0; n < 9; n++) tears(P[n * 5][0], P[n * 5][1], P[n * 5][1] + 26, now + n * 0.37, ramp(s, 3, 5) * 0.9); // 全以色列都来了
    },
    nadab({ now, s }) {
      S.ivoryHall(now, { win: 60, view: () => sky(1) }); S.couch(200, 242, 1.3); const k = ramp(s, 1.4, 3.4), t = ramp(s, 3.4, 5.8); if (k < 0.98) who(200, 180, lerp(12, 4, k), now, JEROBOAM, 1 - k); if (k > 0.5) out(200, 180, 10, JEROBOAM, (k - 0.5) * 2); who(lerp(330, 296, t), 226, 11.5, now, NADAB); const u = t; crown(lerp(200, 296, u), lerp(165.6, 212.2, u) - Math.sin(u * Math.PI) * 30, lerp(1.41, 1.35, u), 1);
    },
    south({ now, s }) {
      day(lerp(0.15, 0.6, ramp(s, 0, 5))); land(150); jeru(214, 236, 1, now, { lit: 1 }); const t = ramp(s, 0.4, 3.6); reho(lerp(-20, 74, t), 262, 12.5, now); folks(pts(26, 262, 266, 150, 13, 6), now, { r: 5 }); S.sun(332, lerp(150, 62, ramp(s, 0, 6)), 13, now, 1);
    },
    hills({ now, s }) {
      day(0.4); land(170); [[60, 112, 124], [214, 84, 140], [366, 116, 118]].forEach(([x, top, w], n) => { S.hill(x, top, w, 232, ['#263c50', '#2a4456', '#22384c'][n]); oak(x - 22, top + 4, 0.72, now); const a = ramp(s, 0.6 + n * 0.9, 2.2 + n * 0.9), b = ramp(s, 2.4 + n * 0.8, 4 + n * 0.8); fade(a, () => { path([[x + 6, top + 5], [x + 5, top - 16], [x + 9, top - 33], [x + 15, top - 30], [x + 21, top - 36], [x + 23, top - 12], [x + 24, top + 5]]); g.closePath(); fill('#59607c'); ink('232,216,190', 1, 1.4); seg(x + 11, top - 22, x + 13, top - 6, '232,216,190', 0.45, 1); }); fade(b, () => S.idol(x + 34, top + 6, 0.8, 2)); if (b > 0.3) smoke(x + 24, top - 10, 60, now, b * 0.7, 0.8); }); const P = pts(24, 200, 258, 190, 16, 3); folks(P.map(([x, y], n) => { const h = [[60, 112], [214, 84], [366, 116]][n % 3], q = ramp(s, 3 + RND[n] * 2, 6 + RND[n]) * 0.62; return [lerp(x, h[0] + 20, q), lerp(y, h[1] + 14, q)]; }), now, { r: 4.8 });
    },
    shishak({ now, s }) {
      day(0.35); wild(150); jeru(330, 190, 0.7, now, { lit: 0.8 }); const t = ramp(s, 0, 7); for (let n = 0; n < 60; n++) { const r = Math.floor(n / 12), x = lerp(-260, 60, t) + (n % 12) * 15 - r * 6, y = 214 + r * 13; one(x, y, FOE, 4.8, 1, now); if (n % 4 === 1) spear(x + 4, y, 28, 1); } S.chariot(lerp(-120, 206, t), 268, 1.1, now, { run: 1, c: '#5c3030', line: FOE }); king(lerp(-126, 200, t), 214, 11, now, FOE); dust(lerp(-160, 60, t), 268, 200, now, 0.8);
    },
    gold({ now, s }) {
      day(0.2); land(158); solTemple(286, 222, 1.35, now, 1 - 0.55 * ramp(s, 2, 6)); reho(374, 246, 11, now, 0.8); const P = curve([280, 214], [230, 250], [120, 250], [-70, 250]); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.2 + n * 0.42, 4.6 + n * 0.5) * lerp(1, 0.18, n / 8), [x, y] = P(q); if (q <= 0) continue; haze(x, y - 14, 26, 24, 0.6); if (n % 3 === 2) { S.flask(x, y + 8, 0.9); } else pavis(x, y + 10, 44, 1, (RND[n] - 0.5) * 0.24); one(x + 17, y + 6, FOE, 5.4, 1, now); } for (let n = 0; n < 6; n++) one(190 - n * 36, 274, FOE, 5, 1, now);
    },
    bronze({ now, s }) {
      day(0.3); land(150); solTemple(320, 196, 1, now, 0.6); const f = ramp(s, 0, 1.4) * (1 - ramp(s, 2.6, 3.4)), t = ramp(s, 2.8, 6.8); if (f > 0.02) { S.hearth(70, 236, 1, now, f); } road((q) => [lerp(30, 320, q), lerp(262, 206, q)], 34, 14, 0.5); const x = lerp(96, 246, t), y = lerp(246, 218, t); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2) - 1, X = x + r * 38 + 4, Y = y + e * 18 - r * 7; const a = ramp(s, 0.6 + n * 0.3, 1.6 + n * 0.3); fade(a, () => pavis(X, Y + 12, 32, 0)); spear(X - 22, Y + 14, 40, 1); one(X - 15, Y + 4, LAMP, 5.6, 1, now); } reho(x, y, 11.5, now);
    },
    war({ now, s }) {
      day(0.15); wild(140); const n0 = Math.sin(now * 1.1); for (const e of [-1, 1]) { const c = e < 0 ? JEROBOAM : REHOBOAM; for (let n = 0; n < 40; n++) { const r = Math.floor(n / 8), push = 14 * n0 * 1, x = 200 + e * (34 + (n % 8) * 18 + (r % 2) * 7) + push, y = 188 + r * 17, dead = RND[n + (e > 0 ? 500 : 560)] < 0.32 && s > 1.5 + RND[n + 620] * 4.5; if (dead) out(x - push, y, 4, LAMP, 0.7); else { one(x, y, LAMP, 5, 1, now); if (n % 3 === 0) spear(x - e * 6, y + 4, 32, 1, -e * 0.5); } } king(200 + e * 172, 170, 11.5, now, c); } // 一年又一年，来回推
    },
    abijam({ now, s }) {
      sky(1); land(150); jeru(256, 196, 0.86, now, { lit: 0.8 }); const c = ramp(s, 1.2, 3.4), k = ramp(s, 3.4, 5.8); tomb(92, 236, 0.92); out(94, 220, 6, REHOBOAM); if (c > 0.01) tomb(92, 236, 0.92, { shut: c }); who(270, 246, 12, now, ABIJAM); crown(lerp(94, 270, k), lerp(170, 231.6, k) - Math.sin(k * Math.PI) * 24, 1.41, ramp(s, 0, 1)); folks(pts(18, 330, 262, 60, 12, 8), now, { r: 5 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
