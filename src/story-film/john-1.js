// 《约翰福音》第 1 章，「讲成故事」的写法：河边的年轻人安得烈听见「看，上帝的羔羊」，跟在后面走，只问得出一句「你住在哪里」；到这一章结尾，路上跟着走的从两个变成五个。
// 开头的「道」照经文引，画面是黑暗里的一团亮；11 节「不接纳他」画成夜里一条关着门的巷子。耶稣只画光（gospel-stage 的 jesus）。人物长相在 bible-stage.js、gospel-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { GOSPEL_FOLK, JORDAN, LIGHT, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const RIV = { cx: 200, cy: 150, z: 1, come: 0, ask: 0, look: 0, say: 0, dip: 0 };
const LAMB = { cx: 60, cy: 150, z: 1, j: -250, point: 0, look: 0 };
const PASS = { cx: 0, cy: 150, z: 1, j: -40, go: 0, back: 0 };
const HALT = { cx: 200, cy: 150, z: 1, ask: 0, lean: 0 };
const LODGE = { cx: 200, cy: 150, z: 1, pour: 0 };
const NEAR = { cx: 200, cy: 150, z: 1, come: 0, stun: 0, own: 0 };
const START = {
  dark: { cx: 200, cy: 140, z: 0.9, on: 0.1, world: 0, press: 0 }, lane: { cx: -60, cy: 150, z: 1, x: -170, open: 0, lamp: 1, kin: 0 }, river: RIV, riverAsk: { ...RIV, come: 1 },
  among: { cx: 200, cy: 150, z: 0.9 }, sinai: { cx: 200, cy: 150, z: 1 }, lone: { cx: 60, cy: 150, z: 1 },
  lamb: LAMB, dove: { cx: 200, cy: 130, z: 1, d: 0 }, lambSay: { ...LAMB, j: -20, point: 1 }, awake: { cx: 60, cy: 150, z: 1 },
  pass: PASS, follow: { cx: 200, cy: 150, z: 1 }, halt: HALT, haltAsk: { ...HALT, ask: 1 }, dusk: { cx: 200, cy: 150, z: 1 }, lodge: LODGE, lodgeLate: LODGE,
  fire: { cx: 200, cy: 150, z: 1, come: 0, pull: 0 }, cephas: { cx: 200, cy: 150, z: 1, look: 0 }, call: { cx: 200, cy: 150, z: 1, up: 0 }, run: { cx: 200, cy: 150, z: 1 }, fig: { cx: 200, cy: 150, z: 1, come: 0, scoff: 0, up: 0 },
  near: NEAR, nearLate: { ...NEAR, come: 1, stun: 1 }, figFar: { cx: 200, cy: 150, z: 1 }, heaven: { cx: 200, cy: 130, z: 0.9, open: 0 }, five: { cx: 200, cy: 150, z: 1, up: 0 }, fiveLate: { cx: 200, cy: 150, z: 1, up: 0 }, cana: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['比第一个早晨还早', 'dark', 7, { on: 0.35 }],
  ['道与上帝同在，道就是上帝', 'dark', 7, { on: 0.8, cy: 136, z: 1.15 }],
  ['后来有了水，有了山', 'dark', 8, { on: 1, world: 1, cy: 150, z: 0.95 }],
  ['这生命就是人的光', 'dark', 6, { cx: 210, cy: 196, z: 2.1 }],
  ['黑暗很大，从四面围过来', 'dark', 7, { press: 1, cx: 200, cy: 150, z: 0.85 }],
  ['他站在约旦河里，替人施洗', 'river', 7, { dip: 1, cx: 180, cy: 156, z: 1.25 }],
  ['他不是那光，而是来为那光作见证的', 'river', 6, { dip: 0, say: 1, cx: 196, cy: 172, z: 2 }],
  ['想一个人夜里走回自己的村子', 'lane', 7, { x: -40, cx: 0, cy: 150, z: 1 }],
  ['门一扇一扇关着', 'lane', 7, { x: 130, cx: 130, cy: 160, z: 1.35 }],
  ['有一扇窗里还亮着灯', 'lane', 7, { x: 268, lamp: 0, cx: 316, cy: 150, z: 1.9 }],
  ['走到巷子尽头', 'lane', 6, { x: 516, open: 1, cx: 540, cy: 160, z: 1.3 }],
  ['凡是接纳他的', 'lane', 7, { x: 556, kin: 1, cx: 584, cy: 176, z: 2 }],
  ['住在我们中间', 'among', 7, { cx: 196, cy: 160, z: 1.2 }],
  ['我们见过他的荣耀', 'among', 6, { cx: 166, cy: 172, z: 2 }],
  ['摩西从山上带下来', 'sinai', 7, { cx: 206, cy: 156, z: 1.4 }],
  ['故事要从河边一个年轻人讲起', 'lone', 7, { cx: 84, cy: 164, z: 1.7 }],
  ['河边来了一队穿得很整齐的人', 'river', 7, { come: 1, say: 0, cx: 40, cy: 156, z: 1.05 }],
  ['安得烈正抱着一堆', 'river', 6, { look: 1, cx: 74, cy: 170, z: 2.3 }],
  ['约翰说：「我不是基督。」', 'river', 6, { say: 1, look: 0, cx: 190, cy: 180, z: 2 }],
  ['你是以利亚吗', 'river', 6, { ask: 1, cx: -20, cy: 168, z: 2 }],
  ['我就是『在荒野里喊着的声音', 'river', 7, { ask: 0, say: 2, cx: 200, cy: 150, z: 1.15 }],
  ['为什么施洗呢', 'river', 6, { ask: 1, say: 0, cx: 30, cy: 160, z: 1.4 }],
  ['但有一位站在你们中间', 'river', 6, { ask: 0, say: 1, cx: 110, cy: 154, z: 1.1 }],
  ['大家都转头去看旁边的人', 'river', 6, { look: 2, say: 0, cx: 20, cy: 172, z: 1.8 }],
  ['耶稣正沿着河岸朝他走来', 'lamb', 7, { j: -90, look: 1, cx: 20, cy: 150, z: 1.05 }],
  ['除去世界的罪的那一位', 'lamb', 7, { j: -30, point: 1, cx: 110, cy: 164, z: 1.4 }],
  ['羔羊？安得烈想起', 'lamb', 6, { cx: 84, cy: 164, z: 2.6 }],
  ['他已经在我前面了', 'lamb', 6, { j: -20, cx: 60, cy: 150, z: 1.2 }],
  ['像鸽子一样从天上降下来', 'dove', 8, { d: 1, cx: 204, cy: 140, z: 1.05 }],
  ['我看见了，就作了见证', 'lambSay', 6, { cx: 196, cy: 176, z: 2.2 }],
  ['安得烈躺在河边睡不着', 'awake', 7, { cx: 30, cy: 196, z: 1.7 }],
  ['约翰站在老地方', 'pass', 6, { cx: 30, cy: 156, z: 1.3 }],
  ['耶稣从前面走过', 'pass', 7, { j: -150, cx: -20, cy: 156, z: 1.15 }],
  ['两个人对看了一眼', 'pass', 6, { j: -260, go: 0.5, cx: -50, cy: 160, z: 1.4 }],
  ['走出一段，安得烈回头看', 'pass', 7, { j: -330, go: 1, back: 1, cx: -60, cy: 150, z: 1.1 }],
  ['耶稣在前面走，他们在后面跟', 'follow', 7, { cx: 200, cy: 156, z: 1.15 }],
  ['耶稣转过身来', 'halt', 6, { cx: 226, cy: 160, z: 1.4 }],
  ['安得烈张了张嘴', 'halt', 6, { cx: 146, cy: 156, z: 2.6 }],
  ['想了半天，只问出一句', 'halt', 6, { ask: 1, cx: 170, cy: 164, z: 1.7 }],
  ['你们来看吧', 'haltAsk', 6, { lean: 1, ask: 0.3, cx: 236, cy: 156, z: 1.3 }],
  ['影子已经拉得很长', 'dusk', 7, { cx: 200, cy: 166, z: 1.25 }],
  ['那地方有一张席子', 'lodge', 7, { cx: 206, cy: 164, z: 1.2 }],
  ['说了些什么，书里一个字也没有写', 'lodgeLate', 7, { cx: 200, cy: 170, z: 1.5 }],
  ['灯里添了一次油', 'lodgeLate', 6, { pour: 1, cx: 186, cy: 216, z: 2.6 }],
  ['安得烈出来的时候', 'run', 6, { cx: 200, cy: 160, z: 1.4 }],
  ['西门蹲在火边烤鱼', 'fire', 7, { come: 1, cx: 206, cy: 170, z: 1.4 }],
  ['鱼烤焦了一面', 'fire', 6, { pull: 1, cx: 226, cy: 200, z: 2.4 }],
  ['耶稣看着他，先说了', 'cephas', 7, { cx: 206, cy: 160, z: 1.35 }],
  ['西门把这双打鱼的手翻过来看', 'cephas', 6, { look: 1, cx: 176, cy: 176, z: 2.8 }],
  ['他找到腓力，只说了一句', 'call', 6, { up: 1, cx: 204, cy: 160, z: 1.35 }],
  ['他找到拿但业，气还没喘过来', 'fig', 7, { come: 1, cx: 196, cy: 150, z: 1.1 }],
  ['拿撒勒还能出什么好东西吗', 'fig', 6, { scoff: 1, cx: 262, cy: 180, z: 2.1 }],
  ['拿但业就来了', 'near', 7, { come: 1, cx: 210, cy: 156, z: 1.1 }],
  ['腓力还没有叫你', 'figFar', 7, { cx: 200, cy: 170, z: 1.25 }],
  ['拿但业一下子说不出话', 'nearLate', 6, { cx: 284, cy: 154, z: 2.7 }],
  ['你是以色列的王', 'nearLate', 7, { own: 1, cx: 224, cy: 166, z: 1.5 }],
  ['你们要看见天开了', 'heaven', 9, { open: 1, cx: 200, cy: 124, z: 0.95 }],
  ['安得烈抬头看', 'five', 6, { up: 1, cx: 214, cy: 156, z: 2.2 }],
  ['现在，后面跟着五个', 'fiveLate', 7, { cx: 200, cy: 150, z: 1 }],
  ['正在给一场婚宴备酒', 'cana', 8, { cx: 204, cy: 160, z: 1.2 }],
]);

const MORE = {
  ...GOSPEL_FOLK, nathanael: GOSPEL_FOLK.bartholomew, other: { ...FOLK.brother2, top: '#8f7fa5', cloth: '#8f7fa5', shade: '#6e6083', sash: '#e9dcc0', beard: undefined, hair: '#3a241c' },
  envoy: { ...FOLK.zechariah, beard: '#3a2a22', hair: '#3a2a22', sash: '#4f6f9f' }, envoy2: { ...FOLK.zechariah, beard: '#8a8078', hair: '#8a8078', sash: '#8f3f4f' }, envoy3: { ...FOLK.pharisee, top: '#e2d9c2', cloth: '#e2d9c2', shade: '#bfb498' },
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, oil, tree, blaze } = S, { tone, mix } = X;
  const wrapN = (n, m) => ((n % m) + m) % m, RIM = { rim: 0.55, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;
  /** 走路时往后退的路：天、远山、树、路面 */
  const walkway = (v, now, sp, t, sun, far = null) => {
    const at = (x, d) => wrapN(x - now * sp * d, 1300) - 450; sky(t, v, now, { sun, hills: [tone('#a89c86', t), tone('#92946a', t)], y: 190 }); far?.();
    lens(v, 0.6, () => { flat(206, tone('#b3a86e', t)); for (const [x, k] of [[60, 0.8], [330, 1], [640, 0.7], [980, 0.9]]) X.olive(at(x, 0.4), 218, k * 0.7, now, t); });
    lens(v, 1, () => { flat(224, tone('#bfae74', t)); box(-1600, 234, 3600, 40, tone('#dcc294', t)); for (let n = 0; n < 22; n++) { const x = at(n * 59, 1); if (n % 4 === 0) rock(x, 231, 0.5, tone('#a89478', t), tone('#8a765e', t)); else oval(x, 246 + (n % 4) * 8, 12, 2.4, tone('#c2a676', t)); } for (let n = 0; n < 26; n++) { const x = at(n * 50 + 20, 1.1); limb([[x, 290], [x + 2, 278]], tone('#8f9450', t), 2.4); } });
  };
  /** 一间土屋，灯挂在中间；地面 y = 232 */
  const room = (v, now, t, lit, door = 40) => {
    const dk = t === 'night' ? 0.34 : 0.14, dm = (c) => mix(c, '#251c44', dk); sky(t, v, now, { sun: t === 'night' ? null : [60, 140, 18], y: 200 }); lens(v, 0.7, () => { flat(208, tone('#8f8a5a', t)); X.olive(door + 10, 216, 0.6, now, t); });
    lens(v, 1, () => { g.beginPath(); g.rect(-1600, -900, 3600, 1134); g.moveTo(door - 30, 234); g.lineTo(door - 30, 122); g.quadraticCurveTo(door, 98, door + 30, 122); g.lineTo(door + 30, 234); g.closePath(); g.rect(318, 90, 34, 36); g.fillStyle = dm('#c99c72'); g.fill('evenodd');
      for (let n = 0; n < 44; n++) box(-900 + n * 45, 20 + RN[n + 8] * 170, 17, 2.6, 'rgba(110,70,50,.15)', 1); box(-1600, 204, 3600, 28, dm('#a2714e')); box(-1600, -40, 3600, 50, dm('#7a5038')); for (let n = -18; n < 22; n++) oval(n * 84, 12, 10, 10, dm('#5f3d2b'));
      g.beginPath(); g.moveTo(door - 33, 234); g.lineTo(door - 33, 121); g.quadraticCurveTo(door, 95, door + 33, 121); g.lineTo(door + 33, 234); g.strokeStyle = dm('#8a5d3f'); g.lineWidth = 7; g.stroke(); box(313, 125, 44, 6, dm('#e2c08f'), 1); box(232, 112, 62, 5, dm('#8a5d3f'), 1); jar(246, 112, 0.5, dm('#b8683c')); jar(276, 112, 0.42, dm('#d9a35c'));
      box(-1600, 232, 3600, 1100, dm('#b38a60')); box(-1600, 232, 3600, 3, 'rgba(60,34,34,.25)'); for (let n = -20; n < 26; n++) oval(n * 66 + RN[n + 60] * 40, 252 + RN[n + 90] * 40, 15, 2.4, 'rgba(90,56,40,.14)'); if (lit) glow(200, 150, 300, 0.3 * lit, '255,190,110');
      poly([[96, 262], [118, 240], [330, 240], [318, 262]], dm('#c4a166')); for (let n = 0; n < 15; n++) limb([[104 + n * 14.6, 260], [122 + n * 14.2, 242]], dm('#a18150'), 1.2); jar(378, 238, 1.1, dm('#b8683c')); });
  };
  const fig = (x, y, k, now, t = 'day') => put(x, y, k, () => { const w = tone('#8a7664', t); poly([[-13, 0], [-7, -30], [-26, -62], [-18, -66], [0, -42], [8, -76], [16, -74], [12, -40], [34, -62], [40, -56], [16, -26], [16, 0]], w); limb([[4, -2], [2, -30], [12, -58]], tone('#6d5a4a', t), 3); for (const [u, m, r, c] of [[-46, -74, 32, '#4f7d4a'], [48, -72, 34, '#4f7d4a'], [-4, -104, 40, '#5f8f54'], [-32, -96, 28, '#6a9a5c'], [34, -98, 30, '#6a9a5c'], [4, -78, 26, '#578551']]) oval(u + Math.sin(now * 0.7 + u) * 1.4, m, r * 1.12, r * 0.86, tone(c, t)); for (let n = 0; n < 26; n++) { const u = -76 + RN[n + 7] * 152, m = -132 + RN[n + 57] * 72, s = Math.sin(now + n) * 0.8; if (Math.abs(u) > 84 - Math.abs(m + 94) * 0.6) continue; poly([[u + s, m - 6], [u + 6 + s, m - 1], [u + 3 + s, m + 6], [u - 3 + s, m + 6], [u - 6 + s, m - 1]], tone(n % 2 ? '#82b06c' : '#447244', t)); if (n % 5 === 0) oval(u + 9, m + 4, 3, 3.8, tone('#7a4a6a', t)); } });
  const fishOn = (x, y, burnt) => { limb([[x - 22, y + 3], [x + 26, y - 5]], '#7a5a3a', 2.4); X.fish(x, y, 1.15, -0.16, mix('#b98a5a', '#3a2620', burnt)); };

  function dark({ now, p }) {
    const v = cam(p, now), lx = 200, ly = 106; g.fillStyle = '#05050f'; g.fillRect(-1600, -900, 3600, 2200);
    const w = p.world; if (w > 0.01) fade(w, () => {
      S.wash(['#2f5f8f', '#8a9fb0', '#f6d9a0'], -120, 190); lens(v, 0.4, () => { S.ridge(182, 46 * w, '#5f7f8a', 0.012, 1); S.ridge(192, 26 * w, '#4f7566', 0.02, 3); });
      lens(v, 0.7, () => { box(-1600, 196, 3600, 900, '#4f92a8'); X.ripples(198, 216, now, 'dawn', 0.6, 24); }); lens(v, 1, () => { poly([[-1600, 1200], [-1600, 226], [40, 222], [200, 214], [380, 222], [1900, 228], [1900, 1200]], '#7f9a55'); for (const [x, k] of [[-30, 1], [40, 0.8], [368, 0.95], [440, 1.1]]) tree(x, 226, k * w);
        for (let n = 0; n < 7; n++) { const x = 60 + n * 44 + Math.sin(now * 0.5 + n) * 10, y = 44 + (n % 3) * 15 + Math.sin(now + n) * 4, f = Math.sin(now * 5 + n) * 4; limb([[x - 8, y - 3 - f], [x, y], [x + 8, y - 3 - f]], '#f7efdc', 2.4); }
        S.sheep(120, 232, 0.9, now, '#f2ead9', 1, 1); S.sheep(98, 238, 0.8, now, '#e8dcc6', 1, 0.6); for (const [who, x, f, k] of [['adam', 176, 1, 0.62], ['eve', 204, 1, 0.6], ['child', 226, 1, 0.42], ['man2', 262, -1, 0.62], ['woman2', 286, -1, 0.6]]) person(who, x, 238, { k, face: f, breath: br(now, x), nod: -0.12, rim: 0.6, rimC: LIGHT.rim, h1: x === 176 ? [26, -72] : undefined }); });
    });
    // 黑暗：中间有光的地方透出来
    lens(v, 1, () => { const R = lerp(lerp(60, 170, p.on), lerp(620, 215, p.press), w), a = lerp(1, lerp(0.55, 0.97, p.press), w), wob = 1 + 0.03 * Math.sin(now * 1.2), q = g.createRadialGradient(lx, lerp(ly, 170, w), 0, lx, lerp(ly, 170, w), R * wob); q.addColorStop(0, 'rgba(6,6,18,0)'); q.addColorStop(0.45, `rgba(6,6,18,${0.12 * a})`); q.addColorStop(1, `rgba(6,6,18,${a})`); if (w > 0.01) { g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); }
      glow(lx, ly, 300 * p.on * wob, 0.34 * p.on, '255,190,96'); glow(lx, ly, 150 * p.on * wob, 0.7 * p.on, '255,214,130'); glow(lx, ly, lerp(26, 62, p.on) * wob, 1, '255,250,232'); glow(lx, ly, lerp(14, 34, p.on), 1, '255,255,250');
      for (let n = 0; n < 30; n++) { const u = wrapN(RN[n] + now * 0.035, 1), t = RN[n + 40] * 6.283; oval(lx + Math.cos(t) * u * 210 * p.on, ly + Math.sin(t) * u * 150 * p.on, 1.4, 1.4, `rgba(255,232,170,${0.8 * Math.sin(Math.PI * u) * p.on})`); }
      if (p.press > 0.02) for (let n = 0; n < 12; n++) { const t = (n / 12) * 6.283 + 0.2 * Math.sin(now * 0.3 + n), d = lerp(520, 300, p.press) + 14 * Math.sin(now * 0.8 + n); glow(200 + Math.cos(t) * d * 1.15, 160 + Math.sin(t) * d * 0.72, 190, 0.8 * p.press, '4,4,14'); } });
  }
  const HOMES = [[-330, 150, 118], [-150, 160, 104], [40, 150, 126], [226, 164, 112], [416, 128, 122], [580, 170, 116], [780, 170, 128], [980, 170, 110]];
  function lane({ now, p }) {
    const v = cam(p, now), nt = (c) => tone(c, 'night'); sky('night', v, now, { sun: [330, 18, 13], hills: ['#2a3060', '#232852'], y: 180 });
    lens(v, 0.6, () => { flat(196, '#262c52'); for (let n = -8; n < 18; n++) { const h = 34 + RN[n + 20] * 30; box(n * 62, 206 - h, 56, h, n % 2 ? '#30365f' : '#2a3058'); } });
    lens(v, 1, () => {
      flat(224, nt('#b09672')); for (const [i, [x, w, h]] of HOMES.entries()) {
        const y0 = 232 - h, c = nt(i % 2 ? '#d2b48c' : '#c4a47c'), last = i === 5, D = x + (i % 2 ? 46 : w - 48), op = last ? cl(p.open) : 0, WX = i % 2 ? x + w - 38 : x + 34; box(x, y0, w, h, c); box(x + w - 18, y0, 18, h, 'rgba(20,18,50,.25)'); box(x - 5, y0 - 7, w + 10, 9, nt('#e2cba0'), 2); for (let n = 0; n < 7; n++) box(x + 10 + RN[n + i * 7] * (w - 40), y0 + 12 + RN[n + i * 9 + 30] * (h - 40), 14, 2.2, 'rgba(20,18,50,.25)', 1);
        box(D - 23, 158, 46, 74, nt('#8a6a50'), 2); if (op > 0.02) { box(D - 18, 163, 36, 69, '#ffcf86'); glow(D, 196, 90 * op, 0.6 * op); } const dw = 36 * (1 - op) + 3; box(D - 18, 163, dw, 69, nt('#8a5f40')); if (dw > 14) for (let n = 1; n < 4; n++) limb([[D - 18 + (dw * n) / 4, 165], [D - 18 + (dw * n) / 4, 230]], nt('#5f3d2a'), 1.5); box(D - 26, 230, 52, 5, nt('#b8a080'), 1);
        const on = i === 3 ? cl(p.lamp) : last ? op : 0; box(WX - 15, 142, 30, 32, nt('#8a6a50'), 2); box(WX - 11, 146, 22, 24, mix('#141632', '#ffc874', on)); if (i === 3) { if (on > 0.02) glow(WX, 158, 56, 0.55 * on); const u = lerp(0, 16, 1 - on); g.save(); g.beginPath(); g.rect(WX - 11, 146, 22, 24); g.clip(); oval(WX + 2 + u, 160, 6, 7, '#5a3a34'); box(WX - 7 + u, 166, 18, 9, '#4a3040', 3); if (on > 0.05) oil(WX - 6 + u, 169, 0.4, now, on); g.restore(); } limb([[WX, 146], [WX, 170]], nt('#6b4a32'), 1.4);
      }
      for (const [x, k] of [[-176, 0.9], [22, 1], [208, 0.8], [402, 1]]) jar(x, 234, k, nt('#b8683c')); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1500, 240 + RN[n + 50] * 50, 10 + RN[n + 80] * 9, 2.2, 'rgba(24,22,56,.3)');
      if (p.kin > 0.02) { const k = p.kin; person('woman', 626, 236, { face: -1, k: 0.92, h1: [26, -58], a: k, ...RIM, breath: br(now) }); person('man', 652, 238, { face: -1, k: 0.95, a: k, breath: br(now, 2), ...RIM }); person('child', 604, 240, { face: -1, k: 0.6, h1: [30, -62], a: k, breath: br(now, 3), ...RIM }); }
      X.jesus(p.x, 242, now, { lean: 0.12, to: p.kin > 0.02 ? [588, 202] : null, grip: p.kin }); });
  }
  /** 约旦河：约翰站在水里，安得烈在岸边抱着衣服，左边来了一队问话的人 */
  function river({ now, p }) {
    const v = cam(p, now), t = Math.sin(now * 5) * 2, a = p.ask, lk = p.look;
    X.jordan(v, now, { time: 'day', crowd: 12, wade: () => {
      const d = p.dip * (0.5 + 0.5 * Math.sin(now * 1.1)); if (p.dip > 0.02) { fade(cl(p.dip * 3), () => person('servant', 232, JORDAN.bed + d * 20, { face: -1, lean: -0.32 * d, h1: [12, -58], h2: [8, -54] })); }
      person('baptist', 190, JORDAN.bed, { face: p.dip > 0.4 ? 1 : p.say > 1.4 ? 1 : p.say > 0.5 || a > 0.4 || p.come < 0.5 ? -1 : 1, lean: p.dip * 0.16, nod: p.say > 1.4 ? -0.16 : 0.03, h1: p.dip > 0.4 ? [34, -60 + d * 16] : p.say > 1.4 ? [30, -94] : p.say > 0.5 ? [32, -68 + t * 0.4] : [10, -52], h2: p.say > 1.4 ? [22, -88] : undefined, breath: br(now) }); if (p.dip < 0.4) for (let n = 0; n < 5; n++) { const u = wrapN(now * 0.7 + n * 0.21, 1); oval(180 + n * 5, lerp(208, 226, u * u), 1.2, 2.2, `rgba(226,244,250,${0.9 * (1 - u)})`); } } });
    lens(v, 1, () => { const c = cl(p.come), x0 = lerp(-340, 0, c), st = c > 0.03 && c < 0.97 ? now * 6 : null, Y = JORDAN.bank + 6;
      person('man2', -150, Y - 4, { k: 0.96, face: lk > 1.4 ? -1 : 1, breath: br(now, 1) }); person('woman2', -182, Y, { k: 0.95, face: 1, breath: br(now, 4) });
      if (c > 0.01) { person('envoy2', x0 - 74, Y, { step: st && st + 1, face: lk > 1.4 ? -1 : 1, breath: br(now, 5) }); person('envoy3', x0 - 40, Y + 3, { step: st && st + 2, face: 1, nod: lk > 1.4 ? -0.1 : 0, breath: br(now, 6), h1: [14, -58] }); person('envoy', x0 - 2, Y + 5, { step: st, face: lk > 1.4 ? -1 : 1, h1: a > 0.3 && st === null ? [32, -68 + t] : undefined, breath: br(now, 7) }); }
      const f = lk > 0.5 && lk < 1.5 ? -1 : lk >= 1.5 ? (Math.sin(now * 1.3) > 0 ? 1 : -1) : 1; person('andrew', 72, Y + 8, { face: f, h1: [18, -50], h2: [14, -46], nod: -0.05, breath: br(now, 2) }); for (const [n, q] of ['#a86a7a', '#c9b48a', '#5a8a94'].entries()) { oval(72 + f * 16, Y - 38 - n * 6, 15 - n, 5.4, q); limb([[72 + f * 4, Y - 38 - n * 6], [72 + f * 27, Y - 37 - n * 6]], 'rgba(60,40,40,.25)', 1.4); } });
  }
  function lamb({ now, p }) {
    const v = cam(p, now); X.jordan(v, now, { time: 'day', crowd: 9, wade: () => person('baptist', 190, JORDAN.bed, { face: -1, nod: -0.04, h1: p.point > 0.2 ? [lerp(20, 38, p.point), lerp(-52, -74, p.point)] : [14, -54], breath: br(now), ...RIM, rim: 0.4 * p.point }) });
    lens(v, 1, () => { const Y = JORDAN.bank + 6; for (const [w, x] of [['man2', -230], ['woman2', -262]]) person(w, x, Y - 4, { k: 0.95, face: 1, breath: br(now, x) }); X.jesus(p.j, Y + 6, now, { lean: 0.1 }); person('andrew', 78, Y + 8, { face: -1, h1: [16, -48], h2: [12, -44], breath: br(now, 2), ...RIM, rim: 0.45 * p.point }); person('other', 40, Y + 2, { face: -1, breath: br(now, 5), ...RIM, rim: 0.45 * p.point }); });
  }
  const birdY = (d) => lerp(-60, 118, cl(d));
  function walkers(now, xs, o = {}) { for (const [w, x, ph] of xs) person(w, x, 250, { step: now * 5.6 + ph, breath: 0, ...o }); }
  /** 坐在席子上的两个人和那团光 */
  function lodge(t) { return ({ now, p }) => { const v = cam(p, now), q = p.pour; room(v, now, t, 1); lens(v, 1, () => {
    X.jesus(270, 254, now, { h: LIGHT.sit, bright: t === 'night' ? 1.1 : 0.95 }); person('other', 118, 252, { sit: 1, seat: 12, legs: 'cross', lean: 0.1, breath: br(now, 3), ...RIM, h1: [22, -18] }); oil(204, 254, 1.25, now, 1); person('andrew', 158, 256, { sit: 1, seat: 12, legs: 'cross', lean: 0.12 + 0.2 * q, nod: 0.05, breath: br(now), ...RIM, h1: q > 0.3 ? [38, -26] : [22, -30], h2: [18, -20] });
    if (q > 0.3) { put(198, 230, 0.7, () => { oval(0, -6, 9, 8, '#a85c34'); limb([[6, -9], [14, -13]], '#a85c34', 4); limb([[-4, -13], [3, -14]], '#e0b478', 2.4); }, 0.75); limb([[205, 233], [204, 246]], '#e6c25a', 1.8); } }); }; }

  const out = {
    dark, lane, river, riverAsk: river, lamb, lambSay: lamb,
    among({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'day', open: 1, crowd: 8 }); lens(v, 1, () => { const Y = TOWN.floor + 2; person('woman', 268, Y, { face: -1, breath: br(now), ...RIM, h1: [14, -54] }); person('elder', 312, Y - 2, { face: -1, breath: br(now, 2), ...RIM }); X.jesus(200, Y + 2, now, { to: [160, 206], grip: 1 }); person('child', 146, Y + 4, { k: 0.66, face: 1, h1: [24, -62], ...RIM, breath: br(now, 3) }); person('man', 100, Y, { face: 1, breath: br(now, 4), ...RIM, h1: [26, -60] }); person('woman2', 64, Y + 2, { face: 1, breath: br(now, 5), ...RIM }); }); },
    sinai({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 146, 19], hills: ['#7a5070', '#5f3d5a'], y: 196 }); lens(v, 0.7, () => { poly([[90, 240], [170, 150], [214, 70], [250, 40], [290, 60], [340, 120], [420, 190], [520, 240]], '#7a4a50'); poly([[250, 40], [290, 60], [340, 120], [420, 190], [520, 240], [300, 240], [270, 130]], '#5f3844'); S.above(252, 100, 0.8, now); });
      lens(v, 1, () => { poly([[-1600, 1200], [-1600, 250], [60, 246], [240, 230], [430, 176], [1900, 40], [1900, 1200]], '#8f5a50'); for (const [x, y, k] of [[96, 246, 0.9], [330, 208, 1.1], [24, 252, 0.6]]) rock(x, y, k, '#a87464', '#7f5048'); person('mosesold', 206, 240, { face: -1, h1: [20, -58], h2: [18, -46], breath: br(now), lean: 0.05 }); for (const u of [0, 1]) { const x = 176 + u * 15, y = 176; g.beginPath(); g.moveTo(x - 7, y + 24); g.lineTo(x - 7, y + 3); g.quadraticCurveTo(x, y - 5, x + 7, y + 3); g.lineTo(x + 7, y + 24); g.closePath(); g.fillStyle = u ? '#c9bfae' : '#ded5c4'; g.fill(); for (let n = 0; n < 4; n++) limb([[x - 4, y + 6 + n * 4.4], [x + 4 - (n % 2) * 2, y + 6 + n * 4.4]], '#8f8474', 1.1); } oval(188, 190, 4, 4, FOLK.mosesold.skin); }); },
    lone({ now, p }) { const v = cam(p, now); X.jordan(v, now, { time: 'dawn', crowd: 0, wade: () => person('baptist', 236, JORDAN.bed, { face: -1, breath: br(now) }) }); lens(v, 1, () => { person('andrew', 74, 246, { sit: 1, seat: 12, legs: 'cross', nod: -0.05, h1: [20, -26], breath: br(now, 1), ...RIM, rim: 0.2 }); }); },
    dove({ now, p }) { const v = cam(p, now); X.jordan(v, now, { time: 'day', torn: p.d, crowd: 6, dove: [208, birdY(p.d), 0.9], wade: () => { person('baptist', 130 + 6, JORDAN.bed, { face: 1, nod: -0.16, h1: [28, -70], breath: br(now), ...RIM }); X.jesus(208, JORDAN.bed + 4, now, { h: 108 }); } }); },
    awake({ now, p }) { const v = cam(p, now); X.jordan(v, now, { time: 'night', crowd: 0 }); lens(v, 1, () => { X.A.matt(44, 256, 1.35, 0, 'night'); X.lying('other', -84, 246, { breath: br(now, 2) }); box(-6, 243, 20, 7, '#6a5f7a', 3); X.lying('andrew', 46, 250, { h1: [13, -78], h2: [5, -46], breath: br(now) }); blaze(-22, 262, 16, 14, now, 1); }); },
    pass({ now, p }) { const v = cam(p, now); X.jordan(v, now, { time: 'day', crowd: 5 }); lens(v, 1, () => { const Y = JORDAN.bank + 8, mv = p.go > 0.02 && (p.go < 0.47 || p.go > 0.52) && p.go < 0.985, bk = p.back > 0.6; X.jesus(p.j, Y + 4, now, { lean: -0.12 }); person('baptist', 92, Y - 1, { face: -1, h1: p.go < 0.2 && p.j < -60 ? [34, -72] : undefined, breath: br(now) }); const x1 = lerp(46, -150, p.go), x2 = lerp(10, -190, p.go); person('other', x2, Y + 2, { face: -1, step: mv ? now * 6 + 1 : null, breath: br(now, 3), ...RIM, rim: 0.35 }); person('andrew', x1, Y + 6, { face: bk ? 1 : -1, step: mv ? now * 6 : null, breath: br(now, 1), ...RIM, rim: 0.35 }); }); },
    follow({ now, p }) { const v = cam(p, now); walkway(v, now, 46, 'day', [70, 30, 15]); lens(v, 1, () => { X.jesus(306, 252, now, { lean: 0.16 }); walkers(now, [['other', 96, 1.4], ['andrew', 134, 0]], { ...RIM, rim: 0.3 }); }); },
    halt({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => { const L2 = p.lean; X.jesus(272, 254, now, { lean: lerp(-0.12, 0.2, L2) }); person('other', 112, 250, { breath: br(now, 2), ...RIM, h1: p.ask > 0.5 ? [16, -52] : undefined }); person('andrew', 150, 254, { breath: br(now), nod: 0.04, ...RIM, h1: p.ask > 0.2 ? [lerp(12, 32, p.ask), lerp(-50, -64, p.ask)] : [13, -64 + Math.sin(now * 2)], h2: p.ask > 0.5 ? [22, -52] : undefined }); }); },
    dusk({ now, p }) { const v = cam(p, now); walkway(v, now, 40, 'dusk', [372, 146, 22]); lens(v, 1, () => { for (const x of [98, 142, 250]) poly([[x - 4, 252], [x + 8, 252], [x - 96, 272], [x - 118, 270]], 'rgba(60,24,50,.32)'); X.jesus(250, 252, now, { lean: 0.14 }); walkers(now, [['other', 98, 1.4], ['andrew', 142, 0]], { ...RIM, rim: 0.4 }); }); },
    lodge: lodge('dusk'), lodgeLate: lodge('night'),
    run({ now, p }) { const v = cam(p, now); walkway(v, now, 130, 'night', [90, 24, 13]); lens(v, 1, () => { person('andrew', 200, 250, { step: now * 10, lean: 0.24, h1: [22, -58 + Math.sin(now * 10) * 6], h2: [-14, -56 - Math.sin(now * 10) * 6] }); }); },
    fire({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'night' }); lens(v, 1, () => { const F = 226, q = p.pull, ax = q > 0.02 ? lerp(152, 40, q) : lerp(-60, 152, p.come), sx = lerp(272, 88, cl((q - 0.1) * 1.12)), mv = q > 0.02 ? q < 0.98 : p.come > 0.02 && p.come < 0.98; glow(F, 220, 190, 0.5); for (const [u, m] of [[-13, 250], [12, 250], [-2, 254]]) rock(F + u, m, 0.36, '#6a5f78', '#4a4260'); for (const r of [-0.5, 0.5]) put(F, 250, 1, () => limb([[-14, 0], [14, 0]], '#5a3a2a', 5), r); blaze(F, 248, 26, 30, now, 1); fishOn(F + 2, 208, lerp(0.1, 1, q)); for (const u of [-20, 28]) limb([[F + u, 252], [F + u, 206]], '#6b4a32', 3);
      if (q > 0.3) for (let n = 0; n < 5; n++) { const u = wrapN(now * 0.3 + n / 5, 1); oval(F + Math.sin(u * 6 + n) * 6, 200 - u * 60, 3 + u * 6, 3 + u * 5, `rgba(60,56,76,${0.5 * (1 - u)})`); }
      if (q < 0.05) person('peter', sx, 252, { face: -1, sit: 1, seat: 20, lean: 0.14, h1: [28, -34], h2: [24, -28], nod: p.come > 0.8 ? -0.12 : 0.1, rim: 0.6, rimC: '255,170,90' }); else person('peter', sx, 252, { face: -1, step: mv ? now * 7 + 2 : null, h1: [22, -54] }); person('andrew', ax, 252, { face: q > 0.02 ? -1 : 1, step: mv ? now * 7 : null, h1: q > 0.02 ? undefined : p.come > 0.9 ? [34, -78 + Math.sin(now * 6) * 3] : undefined, h2: q > 0.05 ? [-26, -52] : undefined, rim: 0.5, rimC: '255,170,90' }); }); },
    cephas({ now, p }) { const v = cam(p, now); room(v, now, 'night', 1); lens(v, 1, () => { X.jesus(268, 254, now, { h: 106, lean: -0.1 }); oil(336, 250, 1.2, now, 1); person('andrew', 116, 250, { breath: br(now, 2), ...RIM }); const k = p.look, t = Math.sin(now * 2) * 2; person('peter', 170, 254, { breath: br(now), nod: 0.42 * k, ...RIM, h1: k > 0.1 ? [lerp(12, 27, k), lerp(-46, -54, k) + t] : undefined, h2: k > 0.1 ? [lerp(8, 21, k), lerp(-44, -48, k) - t] : undefined }); }); },
    call({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dawn' }); lens(v, 1, () => { const u = cl(p.up); X.jesus(166, 254, now, { lean: 0.16 }); rock(288, 252, 1.05, '#a89478', '#8a765e'); person('philipg', lerp(284, 268, u), 254, { face: -1, sit: 1 - u, seat: 20, breath: br(now), ...RIM, h1: u > 0.6 ? [14, -56] : undefined }); for (const [w, x] of [['peter', 88], ['andrew', 54], ['other', 20]]) person(w, x, 250, { breath: br(now, x), ...RIM, rim: 0.3 }); }); },
    fig({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => { fig(286, 240, 1.35, now); oval(290, 250, 90, 9, 'rgba(60,60,30,.25)'); const c = cl(p.come), u = cl(p.up), pt = Math.sin(now * 5) * 2; person('nathanael', 268, 254, { face: -1, sit: 1 - u, seat: 13, legs: u < 0.5 ? 'cross' : 'front', lean: p.scoff * -0.12, nod: p.scoff * -0.1, breath: br(now, 2), h1: p.scoff > 0.3 ? [30, -52 + pt] : u > 0.5 ? [12, -52] : undefined }); person('philipg', lerp(-60, 176, c), 254, { step: c > 0.02 && c < 0.98 ? now * 9 : null, lean: c < 0.98 ? 0.16 : 0.06 * (1 - u), breath: Math.sin(now * 5) * 1.2 * (1 - u), face: u > 0.5 ? 1 : 1, h1: u > 0.5 ? [30, -60] : [28, -66 + pt], h2: u > 0.5 ? undefined : [8, -50] }); }); },
    near({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => { const c = cl(p.come), mv = c > 0.02 && c < 0.98, x = lerp(470, 292, c), sn = p.stun, o = p.own; for (const [w, q] of [['other', 24], ['peter', 58], ['andrew', 94]]) person(w, q, 250, { breath: br(now, q), ...RIM, rim: 0.35 }); X.jesus(158, 254, now, { lean: 0.12 }); person('philipg', x + 42, 250, { face: -1, step: mv ? now * 6 + 1 : null, breath: br(now, 3), ...RIM, rim: 0.3 }); person('nathanael', lerp(x, x - 34, o), 255, { face: -1, step: mv ? now * 6 : null, breath: br(now), lean: -0.07 * sn * (1 - o) + 0.1 * o, ...RIM, h1: o > 0.3 ? [32, -74] : sn > 0.3 ? [13, -60] : undefined, h2: o > 0.3 ? [26, -68] : undefined }); }); },
    figFar({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [80, 120, 18], hills: ['#a5866f', '#8a8a5f'], y: 190 }); lens(v, 0.7, () => { flat(206, '#a9a463'); for (const x of [-120, 60, 420]) X.olive(x, 214, 0.6, now, 'dawn'); }); lens(v, 1, () => { poly([[-1600, 1200], [-1600, 244], [40, 240], [200, 226], [360, 238], [1900, 246], [1900, 1200]], '#b9ae68'); for (let n = 0; n < 50; n++) { const x = -300 + RN[n] * 1000; limb([[x, 262 + RN[n + 50] * 40], [x + Math.sin(now + n) * 1.4, 253 + RN[n + 50] * 40]], '#8f9450', 2); } fig(214, 232, 0.95, now, 'dawn'); person('nathanael', 196, 238, { k: 0.72, sit: 1, seat: 13, legs: 'cross', nod: 0.2, h1: [18, -22], breath: br(now) }); }); },
    heaven({ now, p }) { const v = cam(p, now), o = cl(p.open); sky('dusk', v, now, { sun: null, hills: ['#5f3d5a', '#4a3050'], y: 200 }); lens(v, 0.8, () => { const w = lerp(10, 86, o); glow(200, -30, 300 * o, 0.9 * o, '255,240,200'); for (const [k, c] of [[1.5, 'rgba(255,232,176,.35)'], [1.2, 'rgba(255,240,204,.6)'], [0.9, 'rgba(255,250,234,.95)']]) oval(200, -46, w * 1.7 * k, w * 0.62 * k, c); poly([[200 - w * 0.7, 0], [200 + w * 0.7, 0], [240, 236], [160, 236]], `rgba(255,240,200,${0.2 * o})`); });
      lens(v, 1, () => { flat(228, '#6a4a50'); for (let n = 0; n < 8; n++) { const dn = n % 2, u = wrapN(now * 0.07 + n / 8, 1), k = dn ? u : 1 - u, y = lerp(-50, 176, k), x = 200 + (dn ? 1 : -1) * lerp(56, 40, k) + Math.sin(now + n) * 3; X.angel(x, y, now + n, { h: 40, a: 0.95 * o * Math.sin(Math.PI * cl(u * 0.98 + 0.01)), bright: 1.1 }); } X.jesus(200, 250, now, { bright: 1.15 }); for (const [w, x, f] of [['peter', 60, 1], ['andrew', 96, 1], ['nathanael', 306, -1], ['philipg', 342, -1]]) person(w, x, 254, { face: f, nod: -0.3 * o, breath: br(now, x), rim: 0.6 * o, rimC: LIGHT.rim }); }); },
    five: fiveWalk, fiveLate: fiveWalk,
    cana({ now, p }) { const v = cam(p, now), t = 'dusk'; sky(t, v, now, { sun: [96, 142, 19], hills: ['#8a5a6a', '#6f4a58'], y: 186 }); lens(v, 0.66, () => { flat(200, tone('#a59660', t)); for (let n = 0; n < 9; n++) house(-160 + n * 84, 206, 0.8 + RN[n] * 0.3, 0.9, tone('#d8bd92', t), tone('#b99b70', t)); });
      lens(v, 1, () => { flat(228, tone('#c9ab7c', t)); for (const x of [30, 200, 370]) limb([[x, 236], [x, 74]], tone('#7d5a3e', t), 5); for (const x of [30, 200]) { const pt = Array.from({ length: 11 }, (_, i) => [x + i * 17, 78 + Math.sin((i / 10) * Math.PI) * 22 + Math.sin(now + i) * 0.8]); limb(pt, '#5f7a4a', 4); pt.forEach(([a, b], i) => oval(a, b + 3, 4.4, 4.4, ['#e8736a', '#f3e6c0', '#e9b357'][i % 3])); } for (const [x, k] of [[290, 1.5], [326, 1.6], [362, 1.45], [262, 1.2]]) jar(x, 250, k, '#a86a48'); oil(200, 82, 1, now, 1); oil(30, 82, 1, now, 1); X.A.table(120, 250, 130, t); for (const u of [76, 104, 134, 162]) X.cup(u, 227, 0.8, 1); const s = Math.sin(now * 1.4) * 2;
        person('servant', 226, 252, { face: 1, lean: 0.18, h1: [34, -60 + s], h2: [28, -50 + s] }); put(262, 194 + s, 0.75, () => jar(0, 14, 1, '#b8683c'), 1.25); limb([[280, 199 + s], [287, 206], [288, 214]], '#8c2f44', 3.4); person('woman2', 60, 252, { h1: [28, -52], breath: br(now) }); }); },
  };
  out.haltAsk = out.halt; out.nearLate = out.near;
  function fiveWalk({ now, p }) { const v = cam(p, now); walkway(v, now, p.up > 0.02 ? 30 : 44, 'day', [90, 26, 15], () => lens(v, 0.34, () => S.ridge(176, 44, '#8f8f7c', 0.014, 2))); lens(v, 1, () => { X.jesus(338, 252, now, { lean: 0.16 }); walkers(now, [['nathanael', 68, 0.8], ['philipg', 108, 2], ['peter', 150, 1.1], ['other', 190, 2.6]], { ...RIM, rim: 0.3 }); person('andrew', 232, 252, { step: now * 5.6, nod: -0.34 * p.up, ...RIM, rim: 0.35 }); }); }
  return out;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
