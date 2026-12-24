// 《创世记》第 19 章故事版的画面：两位使者傍晚到所多玛、一扇门、天刚亮出城、火从天上降下来、盐柱、平原上的烟、山洞。
// 光的说法照第 17、18 章：使者（天使）= 两团没有轮廓的光；罗得 青，妻子 淡青绿，两个女儿 小的淡蓝；城里的人 红；亚伯拉罕 金。
// 众人围门、两个女儿那两段只画门、灯、夜色和酒罐，不画情节；火降下来只画城的远景，盐柱画成不规则的盐块。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { RED, WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC, LOT } from './genesis-17.js';
import { VISIT, plain } from './genesis-18.js';

export const WIFE = '190,240,214', GIRL = '156,202,250', FIRE = '255,150,70', SALT = '226,234,250';

export const BEATS = [
  { at: '傍晚到了所多玛', set: 'gate', dur: 7, p: { on: 1 } },
  { at: '我们就在广场上过夜', set: 'square', dur: 7, p: { on: 1 } },
  { at: '烤了无酵饼', set: 'room', dur: 7, p: { food: 1 } },
  { at: '把房子围住了', set: 'siege', dur: 7.5, p: { on: 1 } },
  { at: '要他把两位客人交出来', set: 'crack', dur: 6.5, p: { on: 1 } },
  { at: '随手把门关上', set: 'door', dur: 7, p: { out: 1 } },
  { at: '上前要砸门', set: 'door', dur: 7, p: { out: 1, push: 1 } },
  { at: '拉进屋里，把门关上', set: 'pull', dur: 7, p: { on: 1 } },
  { at: '怎么也找不到门口', set: 'blind', dur: 7.5, p: { on: 1 } },
  { at: '都带出这地方', set: 'kin', dur: 7, p: { on: 1 } },
  { at: '像是在开玩笑', set: 'joke', dur: 7, p: { on: 1 } },
  { at: '天刚亮', set: 'urge', dur: 6.5, p: { on: 1 } },
  { at: '他还在拖延', set: 'lead', dur: 7.5, p: { on: 1 } },
  { at: '不要回头看，也不要', set: 'flee', dur: 7, p: { run: 1 } },
  { at: '又是个小地方', set: 'flee', dur: 6.5, p: { run: 1, small: 1, zoom: 1.75, zx: 272, zy: 220 } },
  { at: '所以那城叫作琐珥', set: 'zoar', dur: 7, p: { on: 1 } },
  { at: '太阳出来照在地上', set: 'sunrise', dur: 7, p: { on: 1 } },
  { at: '像下雨一样', set: 'rain', dur: 8, p: { on: 1 } },
  { at: '整片平原，城里', set: 'over', dur: 8, p: { on: 1 } },
  { at: '成了一根盐柱', set: 'salt', dur: 7.5, p: { on: 1 } },
  { at: '像窑里冒的烟', set: 'smoke', dur: 7.5, p: { on: 1 } },
  { at: '上帝记着亚伯拉罕', set: 'mind', dur: 7.5, p: { on: 1 } },
  { at: '住在一个山洞里', set: 'cave', dur: 7, p: { on: 1 } },
  { at: '我们让父亲喝酒', set: 'wine', dur: 7, p: { on: 1 } },
  { at: '连着两夜', set: 'nights', dur: 8, p: { on: 1 } },
  { at: '大女儿的儿子叫摩押', set: 'sons', dur: 8, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.room = { food: 0 }; START.door = { out: 0, push: 0 }; START.flee = { run: 0, small: 0, ...FULL };

const RND = (() => { const q = seeded(1920); return Array.from({ length: 700 }, q); })();
/** 围在房子外面的人 */
const CROWD = (() => { const q = seeded(404), out = []; for (let n = 0; n < 4000 && out.length < 74; n++) { const t = q() * TAU, d = 1 + q() * 1.5, x = 200 + Math.cos(t) * 92 * d, y = 214 + Math.sin(t) * 38 * d; if (y < 168 || y > 284 || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.3) < 14)) continue; out.push([x, y, q()]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 盐柱的轮廓：一块块不规则的盐，越往上越窄 */
const SALTS = (() => { const q = seeded(26), out = []; for (let n = 0; n < 46; n++) { const u = n / 46, w = lerp(36, 17, u ** 0.9) * (0.8 + q() * 0.4); out.push([(q() - 0.5) * w * 0.9 + u * u * 26, -u * 78, w * (0.42 + q() * 0.3), q() * 3, 5 + Math.floor(q() * 3)]); } return out; })();

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { at, coil, ell, fill, g, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const A = plain(K), { abe, air, bowed, bowl, cake, chuckle, folk, fire, glory, ground, guest, haze, house, lot, overlook, see, shape, slope, steps, sun, tent, town, veil, who } = A;
  const wife = (x, y, now, a = 1, r = 5.6) => who(WIFE, x, y, now, a, r, 1), girl = (x, y, now, a = 1, r = 4.4) => who(GIRL, x, y, now, a, r, 1), red = (x, y, now, a = 1, r = 4) => light(x, y, r * (1 + 0.07 * Math.sin(now * 3 + x)), RED, a);
  const trail = (F, k, c, N = 14) => { const st = []; for (let n = 0; n < N; n++) st.push(F(n / N)); steps(st, k, c, 0.8); };
  /** 泥抹的墙铺满画面，y1 是墙脚 */
  const wall = (y1, c = '#4a3a30') => { g.fillStyle = c; g.fillRect(L - 300, -500, R - L + 600, 500 + y1); for (let y = y1 - 10, m = 0; y > -90; y -= 11, m++) for (let x = L + (m % 2) * 13; x < R; x += 26) { if (RND[(m * 31 + Math.floor(x + 500)) % 700] < 0.55) continue; seg(x, y, x + 22, y, CLAY, 0.22, 0.8); seg(x, y, x, y - 11, CLAY, 0.16, 0.7); } };
  /** 木门：几块竖板用横木和皮绳扎在一起。x 正中，y 脚；open 开了几成（从左边开），shut 里外都一样画 */
  const door = (x, y, w, h, open, lit, shake = 0) => { const s = x + shake; g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill(lit > 0.02 ? `rgba(255,214,140,${lit})` : '#0d0910'); if (lit > 0.02 && open > 0.02) haze(x - w / 2 + (w * open) / 2, y - h / 2, w * 0.9, h * 0.8, lit * cl(open * 3), VISIT);
    const x0 = s - w / 2 + w * open * 0.92, dw = w - w * open * 0.92; if (dw > 2) { g.beginPath(); g.rect(x0, y - h + 1, dw, h - 1); fill('#5a4028'); ink(WOODC, 1, 1.6); const PL = [0.23, 0.41, 0.66, 0.82]; for (const u of PL) seg(x0 + dw * u + 0.8, y - h + 2, x0 + dw * u - 0.8, y - 1, '30,20,14', 0.9, 2.2); for (let n = 0; n < 14; n++) { const u = RND[n + 600], v = RND[n + 620]; seg(x0 + dw * u, y - h * v, x0 + dw * u + 0.6, y - h * v + h * 0.09, WOODC, 0.4, 0.8); } for (const q of [0.2, 0.78]) { g.beginPath(); g.rect(x0, y - h * q - 4, dw, 8); fill('#6e4e30'); ink(WOODC, 0.95, 1.1); for (const u of [0.12, 0.54, 0.91]) { const cx = x0 + dw * u; seg(cx - 2, y - h * q - 5, cx + 2, y - h * q + 5, '226,204,160', 0.9, 1.3); seg(cx + 2, y - h * q - 5, cx - 2, y - h * q + 5, '226,204,160', 0.9, 1.3); } } }
    for (const e of [-1, 1]) { g.beginPath(); g.rect(x + e * (w / 2 + 5) - 5, y - h - 4, 10, h + 4); fill('#4a3422'); ink(WOODC, 1, 1.4); } g.beginPath(); g.rect(x - w / 2 - 18, y - h - 15, w + 36, 13); fill('#4a3422'); ink(WOODC, 1, 1.4); g.beginPath(); g.rect(x - w / 2 - 8, y, w + 16, 7); fill('#6b5a50'); ink(CLAY, 1, 1.2); };
  /** 陶油灯：一只捏了嘴的小碟，火在嘴上 */
  const oil = (x, y, k, now, a = 1) => { if (a > 0.01) haze(x + 12 * k, y - 14 * k, 80 * k, 64 * k, 1.1 * a, '255,200,120'); shape([[x - 13 * k, y - 7 * k], [x - 11 * k, y, x, y]]); g.lineTo(x + 4 * k, y); g.quadraticCurveTo(x + 11 * k, y - 2 * k, x + 15 * k, y - 8 * k); g.quadraticCurveTo(x, y - 4 * k, x - 13 * k, y - 7 * k); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.2); if (a > 0.01) { const w = Math.sin(now * 7) * 1; shape([[x + 11 * k, y - 8 * k], [x + 9 * k, y - 15 * k, x + (14 + w) * k, y - 22 * k * a], [x + 19 * k, y - 14 * k, x + 15 * k, y - 8 * k]]); g.closePath(); fill(`rgba(255,226,158,${a})`); } };
  /** 屋里：墙、梁、右边一扇门、壁上的灯 */
  const inside = (now, open, lit, shake = 0) => { wall(210, '#3f3029'); haze(120, 130, 260, 150, 0.8, '255,200,120'); for (let x = L; x < R; x += 46) { ell(x, 26, 8, 7); fill('#2c2018'); ink(WOODC, 0.9, 1.2); } seg(L, 16, R, 16, WOODC, 0.9, 3); g.fillStyle = '#33272a'; g.fillRect(L - 300, 210, R - L + 600, 600); for (let n = 0; n < 6; n++) seg(L, 210 + n * (6 + n * 3), R, 210 + n * (6 + n * 3), PALE, n ? 0.12 : 0.6, n ? 0.6 : 1.1); path([[52, 128], [54, 100], [92, 100], [94, 128]]); g.closePath(); fill('#241a1c'); ink(CLAY, 0.9, 1.2); oil(70, 127, 0.9, now); door(302, 212, 62, 112, open, lit, shake); };
  /** 城的夜色：街上的房子 */
  const street = (now, y = 186) => { sky(0.9); hills(y - 26, L, R, 0.6); ground(y, '#2a2630'); [[-330, 62, 60], [-250, 74, 46], [-160, 66, 66], [-74, 70, 50], [6, 58, 64], [396, 60, 58], [470, 74, 44], [556, 66, 62], [640, 72, 48], [730, 70, 60]].forEach(([x, w, h]) => house(x, y + 6, w, h, 0.45)); };
  /** 所多玛的城门：两座方墩，平顶，木横梁，门洞；两边石凳 */
  const gate = (x, y, z, glow = 0.7) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-700, -84, 1400, 84); fill('#4f3e31'); ink(CLAY, 1, 1.4); for (let r = 1; r < 9; r++) { seg(-700, -84 + r * 9.4, 700, -84 + r * 9.4, CLAY, 0.28, 0.7); for (let q = -690 + (r % 2) * 9; q < 700; q += 18) seg(q, -84 + r * 9.4, q, -84 + r * 9.4 - 9.4, CLAY, 0.22, 0.6); } for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 66 - 30, -118, 60, 118); fill('#5e4a3a'); ink(CLAY, 1, 1.7); for (let r = 1; r < 12; r++) { seg(e * 66 - 29, -118 + r * 9.8, e * 66 + 29, -118 + r * 9.8, CLAY, 0.32, 0.7); for (let q = -24 + (r % 2) * 7; q < 28; q += 15) seg(e * 66 + q, -118 + r * 9.8, e * 66 + q, -118 + r * 9.8 - 9.8, CLAY, 0.28, 0.6); } g.beginPath(); g.rect(e * 66 - 34, -124, 68, 8); fill('#7a614c'); ink(CLAY, 1, 1.3); g.beginPath(); g.rect(e * 74 - 26, -13, 52, 13); fill('#6b5a50'); ink(PALE, 0.8, 1.2); } g.beginPath(); g.rect(-36, -80, 72, 80); fill('#17111a'); if (glow) haze(0, -20, 52, 46, glow, '255,190,110'); g.beginPath(); g.rect(-42, -90, 84, 11); fill('#4a3422'); ink(WOODC, 1, 1.6); });
  /** 山：石头坡，cave 洞口亮不亮 */
  const mountain = (x, y, w, h, c = '#2e3146') => { path([[x - w, y], [x - w * 0.72, y - h * 0.42], [x - w * 0.5, y - h * 0.5], [x - w * 0.24, y - h * 0.94], [x + w * 0.04, y - h], [x + w * 0.24, y - h * 0.78], [x + w * 0.52, y - h * 0.62], [x + w * 0.74, y - h * 0.26], [x + w, y]]); g.closePath(); fill(c); ink(PALE, 0.9, 1.4); for (const [a, b, d, f] of [[-0.24, -0.94, -0.36, -0.3], [0.04, -1, -0.04, -0.44], [0.24, -0.78, 0.2, -0.24], [0.52, -0.62, 0.44, -0.14], [-0.5, -0.5, -0.62, -0.1], [-0.1, -0.7, -0.18, -0.3]]) seg(x + a * w, y + b * h, x + d * w, y + f * h, PALE, 0.34, 1); };
  /** 倒了的城：残墙、碎砖 */
  const ruin = (x, y, z, now, hot = 1) => at(x, y, 0, () => { g.scale(z, z); haze(0, -10, 200, 70, 1.3 * hot, FIRE); [[-150, 18, 30], [-112, 30, 16], [-74, 24, 44], [-36, 30, 20], [2, 22, 50], [38, 30, 14], [78, 26, 38], [118, 30, 18], [150, 16, 26]].forEach(([q, w, h], n) => { path([[q - w / 2, 6], [q - w / 2, -h * 0.7], [q - w * 0.2, -h], [q, -h * 0.55], [q + w * 0.24, -h * 0.72], [q + w / 2, -h * 0.3], [q + w / 2, 6]]); g.closePath(); fill('#1c1418'); ink(hot > 0.4 ? '236,140,84' : CLAY, 0.95, 1.8); for (let r = 1; r < 5; r++) if (r * 7 < h * 0.6) seg(q - w * 0.4, -r * 7 + 4, q + w * 0.2, -r * 7 + 4, CLAY, 0.4, 0.8); }); for (let n = 0; n < 40; n++) { g.beginPath(); g.rect(-168 + RND[n + 300] * 336, 4 + RND[n + 340] * 16, 7, 4); fill('#33262a'); ink(CLAY, 0.6, 0.7); } });
  const flameAt = (x, y, h, now, t) => { const w = Math.sin(now * 5 + t) * h * 0.1; for (const [k, c] of [[1, '236,96,48'], [0.68, '255,164,74'], [0.36, '255,232,168']]) { shape([[x - h * 0.26 * k, y], [x - h * 0.34 * k, y - h * 0.5 * k, x + w * k, y - h * k], [x + h * 0.36 * k, y - h * 0.42 * k, x + h * 0.26 * k, y]]); g.closePath(); fill(`rgba(${c},0.92)`); } };
  /** 烟柱：一团团往上滚 */
  const plume = (x, y, w, h, k, now, seed = 0) => { const N = 30, B = []; for (let n = 0; n <= N; n++) { const u = n / N; if (u > k) break; const j = Math.floor(seed * 40) + n * 3, r = w * (0.17 + u * 0.44) * (0.78 + RND[j] * 0.5); B.push([x + u * w * 0.8 + Math.sin(u * 4 + seed + now * 0.12) * w * 0.3 * u + (RND[j + 1] - 0.5) * w * (0.25 + u * 0.95), y - u * h - RND[j + 2] * 6, r, u, RND[j + 1] * 5]); } for (const [px, py, r] of B) { ell(px, py, r + 1.2, r * 0.84 + 1.2); fill('rgba(150,146,170,0.8)'); } for (const [px, py, r, u] of B) { ell(px, py, r, r * 0.84); fill(`rgb(${Math.round(lerp(70, 44, u))},${Math.round(lerp(48, 44, u))},${Math.round(lerp(50, 62, u))})`); } for (const [px, py, r, u, t] of B) { const w0 = 3.6 + Math.sin(t + now * 0.3) * 0.3; g.beginPath(); g.arc(px, py, r * 0.62, w0, w0 + 1.7); ink(PALE, 0.34, 0.9); g.beginPath(); g.arc(px + r * 0.1, py + r * 0.1, r * 0.3, w0 + 0.3, w0 + 2); ink(PALE, 0.22, 0.8); } };
  /** 往外逃的平原：左边远处是城，右边是山，中间小城琐珥 */
  const plainRun = (now, day) => { air(day, 170); hills(150, L, R, 0.8); mountain(400, 196, 120, 128); mountain(560, 200, 150, 150, '#272a3e'); g.fillStyle = '#39423c'; g.fillRect(L - 300, 176, R - L + 600, 600); seg(L, 176, R, 176, PALE, 0.6, 1); for (let n = 1; n < 8; n++) seg(L, 176 + n * n * 1.4 + n * 5, R, 176 + n * n * 1.4 + n * 5, PALE, 0.13, 0.6); };
  const zoar = (x, y, z, lit = 0.7) => { for (const [a, b, w, h] of [[-20, -7, 18, 15], [4, -9, 20, 19], [26, -6, 16, 13], [-9, 2, 20, 15], [16, 3, 18, 14]]) house(x + a * z, y + b * z, w * z, h * z, lit); };

  return {
    gate({ now, p }) {
      // 傍晚：两团光顺着路走到城门前，门边石凳上坐着一点青光
      const k = ease(p.on); air(0.34, 190); haze(-60, 160, 420, 70, 1.1, '240,150,96'); hills(170, L, R, 0.8); gate(258, 224, 0.98); g.fillStyle = '#33303a'; g.fillRect(L - 300, 224, R - L + 600, 600); for (let n = 0; n < 6; n++) seg(L, 224 + n * (6 + n * 2), R, 224 + n * (6 + n * 2), PALE, n ? 0.13 : 0.6, 0.8); path([[222, 226], [294, 226], [250, 300], [60, 300]]); g.closePath(); fill('rgba(206,168,124,0.16)');
      trail((u) => [lerp(20, 206, u), 268 - u * 12], k * 0.9, VISIT); for (const d of [0, 36]) guest(lerp(10, 178, k) + d, 250 - k * 8 - d * 0.1, now, 1, d ? 1 : 0); lot(330, lerp(204, 212, k), now, 1, 7);
    },
    square({ now, p }) {
      // 城里的广场：两团光停在当中；罗得伏在他们面前，他家在右边，门里亮着灯
      const k = ease(p.on), b = ease(cl(p.on * 2 - 0.8)); street(now); house(338, 206, 84, 76, 0.95); haze(338, 190, 50, 40, 0.8, '255,206,132'); house(92, 194, 66, 48, 0.4); ell(190, 252, 122, 24); fill('rgba(120,104,110,0.3)'); ink(CLAY, 0.6, 1.1); for (let n = 0; n < 20; n++) { ell(94 + RND[n] * 192, 240 + RND[n + 30] * 24, 5, 2.4); ink(CLAY, 0.4, 0.8); } guest(150, 236, now, 1, 1); guest(188, 226, now, 1); trail((u) => [lerp(330, 244, u), lerp(222, 252, u)], k, LOT, 8); const x = lerp(330, 236, k); if (b > 0.01) bowed(x, lerp(236, 248, b), now, b, LOT, 7.4); else lot(x, lerp(214, 236, k), now, 1, 7);
    },
    room({ now, p }) {
      // 屋里：灯下铺着席，薄薄的无酵饼一张张摆上，两团光坐在对面
      const k = p.food; inside(now, 0, 0); shape([[60, 238], [160, 232, 262, 238]]); g.lineTo(284, 280); g.quadraticCurveTo(160, 288, 36, 280); g.closePath(); fill('#5a3a34'); ink('226,186,136', 1, 1.5); for (let n = 1; n < 5; n++) seg(lerp(60, 36, n / 5), lerp(238, 280, n / 5), lerp(262, 284, n / 5), lerp(238, 280, n / 5), n % 2 ? '214,120,90' : GOLD, 0.5, 1.3); guest(108, 212, now, 1, 1); guest(196, 212, now, 1); for (let n = 0; n < 7; n++) { const a = ease(cl(k * 2.6 - n * 0.24)); if (a > 0.03) see(a, () => cake(96 + (n % 4) * 34 + (n > 3 ? 16 : 0), (n > 3 ? 270 : 252) - (1 - a) * 20, 17)); } bowl(238, 262, 30, '#7a3a34'); bowl(68, 270, 28, '#d9c79a'); lot(lerp(262, 246, k), 222, now, 1, 7);
    },
    siege({ now, p }) {
      // 夜里，城中一座房子，门里有灯；红点从四面八方的街上围过来，一圈又一圈
      const k = p.on; street(now, 170); house(200, 226, 104, 82, 0.95); haze(200, 206, 60, 46, 0.9 * (1 - 0.3 * k), '255,206,132'); CROWD.forEach(([x, y, t], n) => { const a = ease(cl(k * 1.6 - t * 0.6)), d = lerp(2.4, 1, a); if (a <= 0.01) return; if (Math.abs(x - 200) < 60 && y < 226) return; red(200 + (x - 200) * d, 214 + (y - 214) * lerp(1.3, 1, a), now, cl(a * 3), 3.8); }); haze(200, 250, 220 * k, 40 * k, 0.5 * k, RED);
    },
    crack({ now, p }) {
      // 从屋里看：门闩着，外面的红光从门板缝和门槛底下渗进来；两团光和罗得一家在灯下
      const k = p.on; inside(now, 0, 0, Math.sin(now * 13) * 0.7 * k); haze(302, 160, 60, 80, 0.9 * k, RED); for (let n = 0; n < 6; n++) seg(271 + n * 12.4, 102, 271 + n * 12.4, 210, '255,110,80', (n % 5 ? 0.7 : 1) * k, 1.7); path([[270, 212], [334, 212], [360, 270], [214, 270]]); g.closePath(); fill(`rgba(${RED},${0.26 * k})`); for (let n = 0; n < 4; n++) { const t = (now * 0.36 + n / 4) % 1; g.beginPath(); g.arc(302, 160, 34 + t * 86, Math.PI * 0.86, Math.PI * 1.14); ink(RED, (1 - t) * k, 2); } guest(96, 214, now, 1); guest(140, 206, now, 1, 1); lot(lerp(190, 214, k), 234, now, 1, 7); wife(76, 248, now); girl(108, 256, now); girl(132, 260, now);
    },
    door({ now, p }) {
      // 屋外的夜：他出来，门在身后合上，灯光只剩一条缝；红点挤上来，把他顶到门板上，门在震
      const o = p.out, h = ease(p.push), sh = Math.sin(now * 23) * 2.2 * h; wall(236, '#3a2e2b'); veil('5,8,19', 0.3); g.fillStyle = '#231f28'; g.fillRect(L - 300, 236, R - L + 600, 600); seg(L, 236, R, 236, CLAY, 0.7, 1.2); door(200, 236, 78, 136, lerp(0.75, 0.05, ease(o)), 0.95, sh); if (h > 0.02) for (let n = 0; n < 8; n++) { const t = (now * 1.7 + n / 8) % 1, e = n % 2 ? 1 : -1; seg(200 + e * (46 + t * 14), 130 + n * 12, 200 + e * (54 + t * 22), 126 + n * 12, WOODC, (1 - t) * h, 1.8); }
      for (let n = 0; n < 46; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), near = lerp(118, 34, h) + (r % 6) * 27, x = 200 + e * (near + RND[n + 90] * 14), y = 252 + Math.floor(r / 6) * 11 + RND[n + 140] * 8; red(x, y, now, 1, 4.2 + RND[n] * 1.4); } haze(200, 262, 240, 50, 0.5 + 0.4 * h, RED); lot(200, lerp(lerp(206, 246, o), 226, h), now, 1, 7.6);
    },
    pull({ now, p }) {
      // 从屋里看：门开了一道，两团光伸出光把青光拉进来，门又关上
      const k = p.on, o = Math.sin(Math.PI * cl(k * 1.35)) * 0.62, m = ease(cl(k * 1.9 - 0.45)); inside(now, o, 0.0); if (o > 0.02) { haze(286, 170, 60, 70, o, RED); for (let n = 0; n < 5; n++) red(278 + (n % 2) * 14, 128 + n * 18, now, cl(o * 3), 3.6); } const x = lerp(292, 176, m), y = lerp(196, 236, m); guest(150, 196, now, 1, 1); guest(210, 224, now, 1); for (const [gx, gy] of [[150, 196], [210, 224]]) { shape([[gx, gy], [(gx + x) / 2, (gy + y) / 2 - 22, x, y]]); ink('255,240,204', 0.95 * cl(k * 5), 3); shape([[gx, gy], [(gx + x) / 2, (gy + y) / 2 - 22, x, y]]); ink('255,250,236', 0.9 * cl(k * 5), 1.1); } lot(x, y, now, 1, 7.4); wife(76, 248, now); girl(108, 258, now); girl(132, 262, now);
    },
    blind({ now, p }) {
      // 屋外：红点一个个暗成空圈，沿着墙来回摸，脚印绕来绕去，那扇门就在中间没有人找到
      const k = p.on; wall(200, '#3a2e2b'); veil('5,8,19', 0.45); g.fillStyle = '#1f1c26'; g.fillRect(L - 300, 200, R - L + 600, 600); seg(L, 200, R, 200, CLAY, 0.7, 1.2); door(200, 200, 58, 100, 0.03, 0.9); for (let n = 0; n < 38; n++) { const a = ease(cl(k * 2 - RND[n] * 0.8)), x0 = 34 + ((n * 83) % 332) + (n > 26 ? (n % 2 ? 340 : -340) : 0), y0 = 218 + RND[n + 50] * 58, w = a * (16 + RND[n + 90] * 16), t0 = now * (0.35 + RND[n + 130] * 0.3) + n; const F = (t) => [x0 + Math.sin(t) * w + Math.sin(t * 2.3) * w * 0.4, y0 + Math.cos(t * 1.6) * w * 0.34]; if (a > 0.1) for (let q = 1; q < 7; q++) { const [fx, fy] = F(t0 - q * 0.3); ell(fx, fy + 5, 2, 1.1); fill(`rgba(${PALE},${0.55 * a * (1 - q / 7)})`); } const [x, y] = F(t0); light(x, y, 4.2, RED, 1 - a); if (a > 0.02) { ell(x, y, 4.4, 4.4); fill(`rgba(10,14,28,${a})`); ring(x, y, 4.4, PALE, 0.95 * a, 1.5); } }
    },
    kin({ now, p }) {
      // 屋里：两团光问还有谁；罗得、妻子、两个女儿聚过来，旁边还空着两个位置
      const k = ease(p.on); inside(now, 0, 0); guest(96, 200, now, 1, 1); guest(142, 192, now, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.28 + n / 4) % 1; g.beginPath(); g.arc(110, 204, 26 + t * 90, 0.1, 0.95); ink(VISIT, (1 - t) * 0.9, 1.6); } lot(lerp(250, 176, k), 246, now, 1, 7.4); wife(lerp(60, 142, k), 258, now); girl(lerp(28, 112, k), 262, now); girl(lerp(4, 86, k), 256, now); for (const x of [214, 240]) { for (let n = 0; n < 8; n++) { g.beginPath(); g.arc(x, 252, 8, (n / 8) * TAU, (n / 8) * TAU + 0.45); ink(FOLKC, 0.95 * k, 1.6); } }
    },
    joke({ now, p }) {
      // 夜里另一家门口：罗得急着说，门里两点光只是笑，一动不动
      const k = p.on, a = ease(cl(k * 2.2 - 0.6)); street(now, 176); house(282, 232, 128, 104, 0.9); haze(282, 214, 60, 46, 0.9, '255,206,132'); trail((u) => [lerp(20, 130, u), 252 + Math.sin(u * 7) * 3], cl(k * 2), LOT, 10); const x = lerp(30, 150, ease(cl(k * 2))); lot(x, 236, now, 1, 7.6); for (let n = 0; n < 4; n++) { const t = (now * 0.6 + n / 4) % 1; g.beginPath(); g.arc(x, 236, 16 + t * 66, -0.4, 0.4); ink(LOT, (1 - t) * a, 2); } who(FOLKC, 268, 228, now, 1, 5, 1); who(FOLKC, 312, 252, now, 1, 6.6, 1); chuckle(268, 228, now, a, FOLKC); chuckle(312, 252, now, a, FOLKC); haze(80, 96, 200, 60, 0.5 * k, RED);
    },
    urge({ now, p }) {
      // 天边刚发白：罗得家门口，两团光一前一后催着，一家四点光还在门里
      const k = p.on; street(now, 176); g.save(); g.globalAlpha = 0.72 * ease(k); { const q = g.createLinearGradient(0, -60, 0, 180); q.addColorStop(0, 'rgba(60,84,134,0.6)'); q.addColorStop(1, 'rgba(236,170,116,0.95)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 650); } g.restore(); hills(150, L, R, 0.9); [[24, 62, 52], [396, 60, 58], [-74, 70, 50], [-160, 66, 66], [470, 74, 44], [556, 66, 62], [-250, 74, 46], [640, 72, 48]].forEach(([x, w, h]) => house(x, 182, w, h, 0.2)); house(212, 232, 150, 112, 0.9); guest(96, 238, now, 1, 1); guest(132, 254, now, 1); for (let n = 0; n < 5; n++) { const t = (now * 0.7 + n / 5) % 1; g.beginPath(); g.arc(112, 244, 28 + t * 66, -0.5, 0.3); ink(VISIT, 1 - t, 2); } lot(206, 226, now, 1, 7); wife(224, 218, now, 1, 5.2); girl(206, 204, now, 1, 4); girl(222, 200, now, 1, 4);
    },
    lead({ now, p }) {
      // 两团光各牵着两点光，走出城门，一直到城外
      const k = ease(p.on), d = lerp(-8, 170, k); air(lerp(0.42, 0.6, k), 190); haze(420, 170, 420, 60, 1.1, '244,170,110'); hills(170, L, R, 0.8); gate(96, 216, 0.92, 0.4); g.fillStyle = '#3a3a3c'; g.fillRect(L - 300, 216, R - L + 600, 600); for (let n = 0; n < 6; n++) seg(L, 216 + n * (6 + n * 2), R, 216 + n * (6 + n * 2), PALE, n ? 0.14 : 0.6, 0.8); trail((u) => [100 + u * 180, 262], k, VISIT, 16);
      const P = [[150, 232, 0], [118, 250, 1]], Q = [[122, 222, lot, 7], [94, 230, wife, 5.6], [88, 252, girl, 4.4], [66, 262, girl, 4.4]]; Q.forEach(([x, y], n) => { const [gx, gy] = P[n < 2 ? 0 : 1], sag = 9 + (n === 0 ? 5 * (1 - k) : 0); shape([[gx + d, gy], [(gx + x) / 2 + d, (gy + y) / 2 + sag, x + d, y]]); ink('255,240,204', 0.95, 2.6); }); P.forEach(([x, y, b]) => guest(x + d, y, now, 1, b)); Q.forEach(([x, y, f, r]) => f(x + d, y, now, 1, r));
    },
    flee({ now, p }) {
      // 平原上四点光往右边的山跑；山还远，近处一座小小的城亮起来
      zoomIn(p);
      const r = ease(p.run), s = ease(p.small); plainRun(now, 0.5); town(52, 206, 0.32, now, { lit: 0.3, reds: 0.7 }); guest(96, 224, now, 1, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; g.beginPath(); g.arc(96, 224, 22 + t * 60, -0.4, 0.36); ink(VISIT, (1 - t) * (1 - 0.6 * s), 1.9); } const X = (o) => lerp(118, 226, r) - o; for (let n = 0; n < 16; n++) if (n / 16 < r) { ell(120 + n * 6.6, 262 + (n % 2) * 4, 2.8, 1.4); fill(`rgba(${LOT},0.7)`); } for (let n = 0; n < 12; n++) { const u = n / 12; ell(lerp(250, 366, u), lerp(248, 178, u), 2, 1.2); fill(`rgba(${GOLD},${0.7 * r * (1 - 0.75 * s)})`); } zoar(300, 226, 0.8, 0.25 + 0.7 * s); if (s > 0.01) { haze(302, 218, 70 * s, 40 * s, 1.1 * s, '255,214,140'); for (let n = 0; n < 9; n++) { const u = n / 9; ell(lerp(244, 282, u), lerp(248, 234, u), 2, 1.2); fill(`rgba(${LOT},${s})`); } } lot(X(0), 246, now, 1, 7); wife(X(26), 252, now); girl(X(12), 262, now); girl(X(38), 264, now);
      g.restore();
    },
    zoar({ now, p }) {
      // 近看这座小城：几间泥屋，一圈金光把它护住；四点光正往门口跑
      const k = p.on, a = ease(k); air(0.56, 180); haze(420, 168, 420, 60, 1, '244,180,116'); hills(166, L, R, 0.9); ground(166, '#3b423c'); zoar(248, 226, 2.2, 0.85); haze(250, 210, 130 * a, 70 * a, 0.9 * a); for (const d of [0, 6]) { ell(250, 216, 104 + d, 50 + d * 0.6, 0, -Math.PI / 2 - Math.PI * a, -Math.PI / 2 + Math.PI * a); ink('255,232,176', d ? 0.5 : 0.95, d ? 1.1 : 2.4); } trail((u) => [lerp(-20, 118, u), 266], a, LOT, 12); const x = lerp(20, 128, a); lot(x, 250, now, 1, 7); wife(x - 26, 246, now); girl(x - 14, 264, now); girl(x - 42, 262, now);
    },
    sunrise({ now, p }) {
      // 太阳从山后面升起来，光铺满平原；罗得和两个女儿进了小城，妻子落在后面
      const k = ease(p.on); air(lerp(0.4, 0.95, k), 180); haze(300, 150, 420, 120, 1.3 * k, '255,206,132'); sun(300, lerp(176, 84, k), 17, now); hills(158, L, R, 1); ground(158, '#4a4a3e'); zoar(250, 218, 1.5, 0.4); town(-60, 196, 0.36, now, { lit: 0.2, reds: 0.6 }); trail((u) => [lerp(20, 226, u), 254 - u * 16], k, LOT, 18); lot(lerp(90, 232, k), lerp(246, 230, k), now, 1, 7); girl(lerp(70, 262, k), lerp(256, 236, k), now); girl(lerp(48, 210, k), lerp(256, 238, k), now); wife(lerp(24, 122, k), 252, now);
    },
    rain({ now, p }) {
      // 远远看：天上一片金光里，火像雨一样斜斜落下，两座城烧起来
      const k = p.on; overlook(now, 0.1); glory(170, -20, 0.8, now, 90); haze(170, 190, 260, 90, 1.3 * k, FIRE); town(136, 226, 0.66, now, { lit: 0.4 }); town(318, 192, 0.34, now, { lit: 0.4 }); for (let n = 0; n < 22; n++) { const a = ease(cl(k * 2.2 - 0.5 - RND[n] * 0.7)); if (a > 0.03) flameAt(38 + n * 9.4, 214 + (n % 3) * 11, (15 + RND[n + 40] * 17) * a, now, n); } for (let n = 0; n < 8; n++) { const a = ease(cl(k * 2.2 - 0.7 - RND[n + 60] * 0.5)); if (a > 0.03) flameAt(276 + n * 12, 190 + (n % 2) * 6, (9 + RND[n + 80] * 8) * a, now, n); }
      for (let n = 0; n < 120; n++) { const t = (now * (0.42 + RND[n + 100] * 0.2) + RND[n + 220]) % 1, x = -120 + RND[n + 340] * 620 - t * 34, y = lerp(-60, 232, t), z = 9 + RND[n + 460] * 13, a = cl(k * 3) * cl((1 - t) * 6) * cl(t * 6); seg(x, y, x + z * 0.2, y - z, n % 4 ? '255,150,70' : '255,232,140', 0.95 * a, n % 3 ? 1.6 : 2.4); if (n % 3 === 0) light(x, y, 1.9, '255,214,120', a); }
    },
    over({ now, p }) {
      // 火过去以后：城墙塌成一截截残壁，整片平原的树和庄稼都烧黑，烟盖上来
      const k = p.on, a = ease(k); overlook(now, 0.06); { const q = g.createLinearGradient(0, 118, 0, 290); q.addColorStop(0, `rgba(30,14,18,${0.8 * a})`); q.addColorStop(1, `rgba(20,12,16,${0.85 * a})`); g.fillStyle = q; g.fillRect(L - 300, 146, R - L + 600, 600); } const sink = ease(cl(k * 1.5)); g.save(); g.beginPath(); g.rect(L, -400, R - L, 640); g.clip(); if (sink < 0.98) see(1 - sink, () => { town(142, 224 + 40 * sink, 0.72, now, { lit: 0 }); town(322, 190 + 20 * sink, 0.34, now, { lit: 0 }); }); g.restore(); see(sink, () => { ruin(142, 230, 0.86, now, 1); ruin(324, 194, 0.4, now, 1); });
      for (let n = 0; n < 34; n++) { const x = L + 20 + n * 37 + RND[n] * 16, y = 244 + RND[n + 40] * 36; if (n % 2) { const h = 24 + RND[n + 80] * 12; seg(x, y, x, y - h, '88,70,76', 1, 2.6); for (const [d, u] of [[-1, 0.5], [1, 0.66], [-1, 0.84]]) seg(x, y - h * u, x + d * 8, y - h * u - 8, '88,70,76', 1, 1.5); } const e = 0.5 + 0.5 * Math.sin(now * 2 + n); ell(x + 12, y + 3, 7, 2); fill(`rgba(${FIRE},${0.35 + 0.35 * e})`); } plume(110, 228, 60, 210, a, now, 0); plume(196, 228, 46, 180, a, now, 2); plume(322, 192, 34, 160, a, now, 4);
    },
    salt({ now, p }) {
      // 平原上，远处一片火光；那点淡青绿的光停住，从脚下往上结起一块块盐，成了一根歪斜的柱子
      const k = p.on, a = ease(cl(k * 1.3)); sky(0.35); haze(20, 170, 300, 100, 1.4, FIRE); hills(176, L, R, 0.8); ruin(16, 178, 0.42, now, 1); plume(0, 164, 40, 170, 1, now, 1); ground(178, '#3a3638'); for (let n = 0; n < 60; n++) { ell(200 + (RND[n] - 0.5) * 220 * a, 262 + RND[n + 60] * 16, 2.6 + RND[n + 120] * 3, 1.5); fill(`rgba(${SALT},${0.7 * a})`); }
      trail((u) => [lerp(28, 196, u), 270], 1, WIFE, 14); trail((u) => [lerp(224, 420, u), 270], 1, LOT, 16); haze(200, 214, 60, 76, 0.7 * a, SALT); SALTS.forEach(([x, y, r, t, m], n) => { const q = ease(cl(a * 1.6 - (n / 46) * 0.6)); if (q <= 0.02) return; const P = Array.from({ length: m }, (_, i) => { const w = t + (i / m) * TAU, d = r * (i % 2 ? 0.86 : 1.06) * q; return [200 + x + Math.cos(w) * d, 266 + y + Math.sin(w) * d * 0.86]; }); path(P); g.closePath(); fill(n % 3 ? '#a9b4cf' : '#c6cfe4'); ink('244,248,255', 0.95, 1); seg(P[0][0], P[0][1], 200 + x, 266 + y, '104,116,150', 0.6, 0.9); }); wife(200, 238, now, 1 - a, 6.4); if (a > 0.7) ring(200, 238, 7, WIFE, (a - 0.7) * 2, 1.4);
    },
    smoke({ now, p }) {
      // 清早的山上，他站在原来站的地方；下面整片平原的烟滚滚往上冒
      const k = ease(p.on); overlook(now, 0.42); haze(250, 160, 300, 40, 0.9, FIRE); ruin(262, 172, 0.34, now, 0.7); ruin(350, 164, 0.2, now, 0.7); for (const [x, w, h, s] of [[232, 54, 176, 0], [300, 62, 196, 2], [358, 44, 160, 4], [440, 52, 180, 1], [540, 46, 170, 3]]) plume(x, 160, w, h, lerp(0.35, 1, k), now, s); slope((x) => 206 + Math.max(0, x - 130) * 0.3 + Math.sin(x * 0.03) * 4); trail((u) => [lerp(-40, 92, u), 226 + u * 2], 1, GOLD, 12); abe(100, 214, now, 1, 8.4);
    },
    mind({ now, p }) {
      // 上面的光一头连着山上的亚伯拉罕，一头伸进烟里，把罗得和两个女儿托了出来
      const k = p.on, m = ease(cl(k * 1.8 - 0.6)); overlook(now, 0.24); haze(306, 200, 160, 60, 0.9, FIRE); ruin(330, 206, 0.52, now, 0.8); plume(330, 196, 56, 190, 1, now, 2); plume(384, 196, 50, 170, 1, now, 0); slope((x) => 214 + Math.max(0, x - 90) * 0.5); glory(178, 6, 1, now, 74); A.ribbon([[150, 36], [104, 90], [84, 150], [76, 196]], ease(cl(k * 2)), 9, now, 1); const ex = lerp(330, 214, m), ey = lerp(216, 184, m); A.ribbon([[206, 36], [252, 84], [264, 130], [ex, ey]], ease(cl(k * 2)), 9, now, 1); haze(ex, ey, 60, 40, 1.1 * m); lot(ex, ey, now, 1, 7); girl(ex - 18, ey + 10, now); girl(ex + 18, ey + 10, now); abe(76, 208, now, 1, 8);
    },
    cave({ now, p }) {
      // 傍晚：三点光从小城出来，沿山路往上，进了半山的一个石洞
      const k = ease(p.on); air(0.26, 190); haze(-40, 176, 300, 40, 0.8, '240,150,96'); hills(186, L, R, 0.7); mountain(262, 236, 210, 200); mountain(560, 240, 160, 150, '#272a3e'); g.fillStyle = '#2f3138'; g.fillRect(L - 300, 234, R - L + 600, 600); seg(L, 234, R, 234, PALE, 0.6, 1); zoar(56, 252, 0.95, 0.6); shape([[236, 160], [232, 132, 254, 122], [280, 118, 288, 138], [294, 150, 290, 162]]); g.closePath(); fill('#0b0a12'); ink(CLAY, 1, 1.8); haze(264, 148, 40, 26, 0.9 * k, '255,190,110'); const F = (u) => u < 0.45 ? [lerp(96, 214, u / 0.45), lerp(262, 226, u / 0.45)] : u < 0.72 ? [lerp(214, 330, (u - 0.45) / 0.27), lerp(226, 196, (u - 0.45) / 0.27)] : [lerp(330, 266, (u - 0.72) / 0.28), lerp(196, 154, (u - 0.72) / 0.28)]; for (let n = 0; n < 34; n++) { const [x, y] = F(n / 34); ell(x, y + 5, 2.2, 1.2); fill(`rgba(${CLAY},${n / 34 < k + 0.02 ? 1 : 0.35})`); } [[0, lot, 6], [0.07, girl, 4], [0.13, girl, 4]].forEach(([d, f, r]) => { const [x, y] = F(cl(lerp(0.1, 1, k) - d)); f(x + (d ? (d - 0.1) * 90 * cl(k * 3 - 2) : 0), y - 2, now, 1, r); });
    },
    wine({ now, p }) {
      // 洞里：一盏小灯，一只大酒罐和一只碗；罗得在一边，两个女儿在另一边挨着说话
      const k = p.on; g.fillStyle = '#14111a'; g.fillRect(L - 300, -500, R - L + 600, 1300); path([[L, 300], [L, 60], [-300, 30], [-210, 66], [-120, 24], [-40, 58], [22, 70], [44, 112], [58, 66], [104, 40], [126, 74], [146, 38], [204, 26], [226, 52], [248, 30], [300, 44], [320, 92], [338, 50], [386, 66], [450, 34], [530, 72], [640, 30], [720, 64], [R, 40], [R, 300]]); g.closePath(); fill('#241f2a'); ink(CLAY, 0.7, 1.6); for (let n = 0; n < 40; n++) { const x = L + RND[n] * (R - L), y = 60 + RND[n + 50] * 140; shape([[x, y], [x + 14, y - 8, x + 30, y + 2]]); ink(CLAY, 0.22, 1); } ground(224, '#241d24', 0.45); haze(210, 200, 190, 100, 0.9, '255,190,110'); jar(200, 262, 84, 1); bowl(252, 266, 44, '#7a2438', ease(cl(k * 1.6))); oil(140, 262, 1.1, now); girl(74, 240, now, 1, 6); girl(lerp(40, 104, ease(k)), 254, now, 1, 5.2); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(74, 240, 12 + t * 26, -0.1, 0.8); ink(GIRL, 1 - t, 1.4); } lot(332, 244, now, 1, 8);
    },
    nights({ now, p }) {
      // 只看洞外的夜：月亮过去一回，又过去一回；洞里那盏灯灭了，亮起来，又灭了
      const k = p.on * 2, q = k >= 2 ? 1 : k % 1, u = lerp(-0.1, 0.8, q); sky(1); hills(196, L, R, 0.7); mountain(220, 252, 250, 210); mountain(580, 250, 170, 150, '#242739'); g.fillStyle = '#26262f'; g.fillRect(L - 300, 250, R - L + 600, 600); seg(L, 250, R, 250, PALE, 0.5, 1); moon(lerp(20, 390, u), 74 - Math.sin(Math.PI * u) * 44, cl((u + 0.1) * 9)); const lamp = 1 - ease(cl(q * 2.6 - 0.5)); shape([[166, 206], [160, 164, 196, 150], [238, 142, 250, 174], [260, 192, 254, 208]]); g.closePath(); fill('#07060c'); ink(CLAY, 1, 2); haze(208, 188, 60, 36, 1.2 * lamp, '255,190,110'); if (lamp > 0.02) oil(204, 202, 0.7, now, lamp); jar(236, 206, 24, 0.7); path([[166, 206], [150, 214], [268, 214], [254, 208]]); ink(CLAY, 0.6, 1);
      for (let n = 0; n < 2; n++) if (k > n + 0.55) { const x = 274 + n * 26; oil(x, 222, 0.8, now, 0); const t = (now * 0.25 + n * 0.4) % 1; shape([[x + 11, 214 - t * 5], [x + 6, 206 - t * 10, x + 12, 198 - t * 12], [x + 17, 190 - t * 12, x + 11, 184 - t * 14]]); ink(PALE, 0.6 * (1 - t), 1.2); } // 两夜：洞口放着两盏点完了的灯
    },
    sons({ now, p }) {
      // 两点新生的小光各自长成一族：往左是死海东边的摩押，往上远处是约旦河东边的亚扪
      const k = p.on; air(0.42, 150); hills(120, L, R, 0.8); g.fillStyle = '#3a4038'; g.fillRect(L - 300, 120, R - L + 600, 600); A.river([[84, 122], [96, 138], [84, 154], [92, 170]], 3, 6, 1, now); shape([[86, 170], [58, 182, 60, 220], [48, 262, 88, 280], [122, 270, 112, 226], [118, 186, 98, 170], [92, 166, 86, 170]]); g.closePath(); fill('#24508c'); ink(LAMP, 1, 1.4); for (let n = 0; n < 6; n++) seg(70 + (n % 2) * 6, 192 + n * 14, 96 + (n % 3) * 4, 192 + n * 14, LAMP, 0.45, 0.8); const Q = [[262, 232, 1.05, '244,196,120', 0], [246, 156, 0.72, '190,226,150', 1]]; for (const [x, y, z, c, m] of Q) { const a = ease(cl(k * 1.7 - 0.5 - m * 0.2)); haze(x, y, 120 * z * a, 40 * z * a, 0.8 * a, c); [[-74, -8], [-40, 12], [-8, -16], [34, 14], [66, -6], [100, 10]].forEach(([dx, dy], n) => { const b = ease(cl(a * 2 - n * 0.16)); tent(x + dx * z, y + dy * z, 0.85 * z, b); for (let i = 0; i < 3; i++) folk(x + (dx - 10 + i * 10) * z, y + (dy + 10) * z, now, b, 2.6 * z, c); }); } const s = ease(cl(k * 4)); girl(160, 268, now, 1, 5.4); girl(142, 208, now, 1, 5); Q.forEach(([x, y, z, c, m]) => { const b = ease(cl(k * 2.2 - 0.4)); who(c, lerp(m ? 158 : 178, x, b), lerp(m ? 204 : 262, y + 2, b), now, s, 5.4, 1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
