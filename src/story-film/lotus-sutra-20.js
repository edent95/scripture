// 《妙法莲华经》第 20 章（常不轻菩萨品），「讲成故事」：一个比丘见谁都说「我不轻视你们」，被骂、被扔土块，就站远一点继续说。临死听见空中有人念经，活了下来；从前骂他的人都来听他。佛说：那个人就是我，那些人就坐在这里。
// 常不轻（佛的前生）只画光：he() 是一小团暖光，带着一根行脚的木杖和一只钵。扔土块的年轻比丘是虚构的旁观者：young → old。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { LOTUS_FOLK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 220, cy: 150, z: 1, turn: 0, bow: 0, dusk: 0 };
const FIELD = { cx: 200, cy: 160, z: 1.2, he: 214, pick: 0, up: 0, fly: 0, hold: 0, turn: 0, k: 1 };
const START = {
  hill: HILL, hillAsk: { ...HILL, cx: 260, z: 1.5 }, hillWho: { ...HILL, cx: 100, cy: 190, z: 1.5 }, hillSing: { ...HILL, cx: 230, z: 1.2 }, hillEnd: { ...HILL, cx: 260, cy: 150, z: 1.5 },
  old: { cx: 200, cy: 140, z: 1, on: 1 }, vihara: { cx: 200, cy: 150, z: 1, on: 0, he: 470 }, viharaIn: { cx: 110, cy: 170, z: 1.6, on: 0, he: 470 }, viharaOut: { cx: 200, cy: 150, z: 1.1, on: 0, he: 330 },
  road: { cx: 200, cy: 160, z: 1.1, he: 60, man: 420, off: 0 }, street: { cx: 200, cy: 160, z: 1.1, he: 120, mad: 0 }, streetNext: { cx: 200, cy: 160, z: 1.1, he: -20, mad: 0 }, river: { cx: 200, cy: 160, z: 1.1 }, years: { cx: 200, cy: 150, z: 1, w: 0 },
  field: FIELD, fieldFar: { ...FIELD, he: 372, cx: 150, z: 1.6, pick: 1, up: 1, hold: 1, turn: 1 }, name: { cx: 200, cy: 160, z: 1.1, he: 420 },
  tree: { cx: 190, cy: 160, z: 1.1, he: 40, lie: 0, voice: 0, dawn: 0 }, treeSky: { cx: 200, cy: 90, z: 1.1, he: 188, lie: 1, voice: 0.4, dawn: 0 }, teach: { cx: 200, cy: 150, z: 1, in: 0 }, lives: { cx: 60, cy: 150, z: 1.1, w: 0 }, livesEnd: { cx: 620, cy: 150, z: 1.1, w: 1 }, valley: { cx: 200, cy: 130, z: 1, w: 0, up: 0 },
  dark: { cx: 200, cy: 150, z: 1.1, w: 0 }, hands: { cx: 200, cy: 170, z: 2, open: 0 },
};
export const BEATS = chain(START, [
  ['转过来，叫了一位菩萨的名字', 'hill', 7, { cx: 236, cy: 152, z: 1.35 }],
  ['他说起了骂人的事', 'hill', 6, { cx: 186, cy: 176, z: 2.1 }],
  ['佛没有往下讲道理', 'hill', 5, { cx: 300, cy: 148, z: 1.8 }],
  ['说话的声音像雷一样', 'old', 7, { z: 1.15, cy: 130 }],
  ['只剩下一个外表', 'old', 7, { on: 0, z: 0.95, cy: 150 }],
  ['住在里面的', 'vihara', 7, { cx: 170, z: 1.2 }],
  ['书背得多的', 'vihara', 6, { cx: 96, cy: 160, z: 1.8 }],
  ['寺里来了一个新的比丘', 'viharaOut', 7, { cx: 316, cy: 170, z: 1.7 }],
  ['远远地来了一个人', 'road', 7, { he: 180, man: 300, cx: 220, z: 1.3 }],
  ['诸位尊者', 'road', 7, { he: 214, man: 282, cx: 246, cy: 178, z: 2.1 }],
  ['为什么呢', 'road', 6, { cx: 222, cy: 172, z: 2.6 }],
  ['他就去找下一个人', 'road', 6, { he: 420, cx: 290, cy: 160, z: 1.2 }],
  ['去田里，去街上', 'river', 8, { cx: 210, cy: 176, z: 1.6 }],
  ['没有人高兴', 'street', 6, { mad: 0.6, he: 180, cx: 190, z: 1.4 }],
  ['这个比丘没人问他', 'street', 7, { mad: 1, he: 200, cx: 246, cy: 164, z: 2 }],
  ['至于将来会成佛', 'street', 6, { cx: 130, cy: 164, z: 1.9 }],
  ['第二天，他又来了', 'streetNext', 7, { he: 190, mad: 1, cx: 190, cy: 160, z: 1.3 }],
  ['骂了一年，又骂了一年', 'years', 9, { w: 4, z: 1.25, cy: 160 }],
  ['一个年轻的比丘听烦了', 'field', 7, { pick: 1, cx: 124, cy: 190, z: 2.1 }],
  ['土块飞了过去', 'field', 7, { pick: 1, up: 1, fly: 1, he: 236, cx: 180, cy: 164, z: 1.25 }],
  ['一直退到扔不着的地方', 'field', 7, { he: 372, cx: 280, cy: 160, z: 1.1 }],
  ['离得远了，他就喊得更响', 'field', 7, { turn: 1, fly: 0, cx: 350, cy: 166, z: 2.1 }],
  ['他举着，没有扔出去', 'fieldFar', 7, { cx: 116, cy: 146, z: 2.3 }],
  ['大家给他起了个外号', 'name', 7, { he: 300, cx: 220, z: 1.3 }],
  ['有一天，他走不动了', 'tree', 8, { he: 188, cx: 190, cy: 170, z: 1.4 }],
  ['天黑了。没有人来', 'tree', 7, { lie: 1, cx: 190, cy: 200, z: 2 }],
  ['空中有了声音', 'treeSky', 7, { voice: 1, cx: 200, cy: 60, z: 1 }],
  ['有人在念一部经', 'treeSky', 8, { cx: 196, cy: 140, z: 1.2 }],
  ['从头听到了尾', 'treeSky', 7, { cx: 186, cy: 200, z: 2.1 }],
  ['耳朵也清了', 'treeSky', 6, { lie: 0.4, cx: 190, cy: 180, z: 1.7 }],
  ['天亮的时候，他站了起来', 'treeSky', 8, { lie: 0, voice: 0, dawn: 1, cx: 200, cy: 150, z: 1.15 }],
  ['来听的是谁呢', 'teach', 8, { in: 1, cx: 190, z: 1.1 }],
  ['坐在最后一排', 'teach', 7, { cx: 44, cy: 190, z: 2.3 }],
  ['常不轻一次也没有提', 'teach', 7, { cx: 270, cy: 156, z: 1.7 }],
  ['他遇见了一位又一位佛', 'lives', 9, { w: 0.62, cx: 330, z: 1 }],
  ['讲那部临死的时候听来的经', 'lives', 7, { w: 0.8, cx: 500, z: 1.2 }],
  ['最后，他也成了佛', 'livesEnd', 8, { w: 2, cx: 760, cy: 140, z: 1.2 }],
  ['那时候的常不轻，是别人吗', 'hillAsk', 6, { cx: 250, cy: 156, z: 1.7 }],
  ['那时名叫常不轻的菩萨大士', 'hillAsk', 8, { cx: 316, cy: 140, z: 2.4 }],
  ['得大势合起了手掌', 'hillAsk', 6, { cx: 210, cy: 140, z: 0.9 }],
  ['他们后来吃了很多苦', 'dark', 9, { w: 1, z: 1.25 }],
  ['那时那些嘲弄', 'hillWho', 6, { cx: 220, cy: 160, z: 1.2 }],
  ['佛自己回答了', 'hillWho', 7, { cx: 40, cy: 190, z: 1.5 }],
  ['大家你看我', 'hillWho', 6, { turn: 1, cx: 70, cy: 204, z: 2.1 }],
  ['看了看自己的手', 'hands', 8, { open: 1, cx: 220, cy: 204, z: 2.4 }],
  ['不会再走回头路了', 'hillSing', 6, { cx: 200, cy: 160, z: 1.3 }],
  ['又唱了一遍', 'hillSing', 6, { cx: 290, cy: 146, z: 1.7 }],
  ['唱到路口的那个比丘', 'years', 7, { w: 1, cx: 214, cy: 176, z: 2 }],
  ['唱到面前的这些人', 'hillEnd', 7, { cx: 90, cy: 186, z: 1.5 }],
  ['他有一件事要交给大家', 'hillEnd', 6, { cx: 290, cy: 144, z: 1.6 }],
  ['路上有人正走过来', 'valley', 8, { w: 1, cx: 220, cy: 150, z: 1.4 }],
  ['从地里涌出来的那些菩萨', 'valley', 8, { up: 1, cx: 200, cy: 110, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, {
    young: { ...LOTUS_FOLK.proud, skin: '#b07850', stubble: '#8f5e3c', cloth: '#8f4a5a', top: '#8f4a5a', shade: '#6f3644', sash: '#6f3644' }, old: { ...LOTUS_FOLK.proud, skin: '#a87250', stubble: '#b9aea2', cloth: '#8f4a5a', top: '#8f4a5a', shade: '#6f3644', sash: '#6f3644' },
  }), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, seat, cam, flat, shape, u1, tree } = S;
  const moving = (B, p, k) => Math.abs((B.p[k] ?? p[k]) - p[k]) > 2, DSZ = '222,206,255', HE = '255,214,140';
  /** 常不轻：还没有成佛，画成人，一根木杖，一只钵。(x, y) 是脚下；step 走路；sit 1 坐着；down 0 站 → 0.5 坐起来 → 1 躺倒在树下 */
  const he = (x, y, now, { step = null, down = 0, k = 1, face = 1, shout = 0, sit = 0, bright = 1, a = 1 } = {}) => fade(a, () => {
    const lie = ramp(down, 0.5, 1), s = sit || (down < 0.5 ? down * 2 : 2 - down * 2), staff = !sit && down < 0.02; oval(x, y + 1, lerp(17, 48, lie) * k, 3.4 * k, 'rgba(70,40,40,.22)');
    if (shout > 0.02 || bright > 1.05) glow(x, y - 60 * k, 90 * k, 0.35 * Math.max(shout, bright - 1), HE);
    if (!sit) put(x + face * lerp(22, 40, cl(down * 2)) * k, y, k, () => { limb([[0, 0], [0, -92]], '#7a4e30', 3.6); limb([[0, -90], [5, -97]], '#7a4e30', 3.4); limb([[0, -60], [0, -52]], '#d9b45c', 4.4); }, down > 0.02 ? face * cl(down * 2) * 1.5 : step === null ? 0 : Math.sin(step) * 0.1);
    put(x + 46 * face * lie * k, y - 8 * lie * k, k, () => monk('neverscorn', 0, 0, { now: lie > 0.5 ? now * 0.6 : now, stand: 1 - s, step, h1: staff ? [21, -58] : lie > 0.3 ? [10, -46] : [18, -34 - 16 * shout], h2: staff ? [11, -52] : [12, -30], nod: shout ? -0.08 : 0 }), -face * lie * 1.5, face);
    put(x + face * lerp(sit ? 30 : 11, -22, cl(down * 2)) * k, y - (staff ? 48 : 0) * k, 0.62 * k, () => S.bowl(0, 0, 1, 0));
  });
  const clod = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-7, 2], [-5, -5], [1, -7], [7, -3], [6, 4], [0, 7]], '#7a5238'); poly([[1, -7], [7, -3], [6, 4], [2, 1]], '#5f3d2a'); }, rot);
  const palmleaf = (x, y, k, m = 3) => put(x, y, k, () => { for (let n = 0; n < m; n++) { box(-17, -6 - n * 7, 34, 6, n % 2 ? '#e6cf95' : '#d8b870', 1); limb([[-6, -6 - n * 7], [-6, -1 - n * 7]], '#a8402f', 1.6); limb([[7, -6 - n * 7], [7, -1 - n * 7]], '#a8402f', 1.6); } });

  const hill = ({ now, p }) => { const v = cam(p, now); S.skyhall(v, now); lens(v, 1, () => {
    S.skycrowd(now, { bow: p.bow }); S.tower(now);
    bodhisattva(DSZ, 206, 182, now, { r: 11 });
    const t = p.turn > 0.5 ? 1 : 0; monk('nun', -34, 250, { now, face: 1, palm: 1 }); monk('nun2', 18, 254, { now, face: t ? -1 : 1, nod: t * 0.1 }); monk('gotami', 70, 250, { now, face: 1, nod: t * -0.1, palm: 1 - t }); person('laywoman', 124, 254, { face: t ? -1 : 1, sit: 1, seat: 9, legs: 'cross', h1: [16, -26], h2: [13, -24], nod: t * 0.12 }); monk('monk2', -88, 252, { now, face: 1 }); monk('shariputra', 396, 250, { now, face: -1, palm: 1 });
  }); lens(v, 1, () => S.flowers(now, 0.4, 10)); };
  /** 寺院：砖砌的回廊，一间一间的小房；左边一排高低不同的座位，右边是路口 */
  const hallway = (v, now, dim = 0) => {
    S.sky(dim ? 'dusk' : 'day', v, now, { sun: dim ? [300, 130, 18] : [300, 26, 17], hills: dim ? ['#8a6a94', '#6f7480'] : ['#a3b8b4', '#8caf9a'], y: 190 }); lens(v, 0.6, () => { flat(200, dim ? '#9a8a74' : '#b7c290'); for (const x of [260, 350, 440, 560, 700]) tree(x, 212, 0.66, dim ? '#6f7a5e' : '#6fa06a', dim ? '#5a644e' : '#588a56'); });
    lens(v, 1, () => { flat(226, dim ? '#c99a78' : '#e0c08c'); limb([[-1500, 226], [1900, 226]], '#b98f60', 3); box(-1500, 96, 1732, 132, '#c98a62'); for (let r = 0; r < 7; r++) for (let n = 0; n < 26; n++) box(-420 + n * 25 + (r % 2) * 12, 102 + r * 18, 20, 3, 'rgba(120,64,44,.22)'); for (let n = 0; n < 12; n++) { S.arch(-436 + n * 62 - 30, 226, 22, 88, '#6d3f3a'); S.arch(-436 + n * 62 - 30, 226, 17, 78, '#4a2c30'); } box(-1510, 84, 1754, 14, '#f0d6a4'); limb([[-1510, 98], [244, 98]], '#a8603f', 3); box(-1510, 74, 1748, 10, '#b9653f'); box(222, 90, 20, 138, '#e6bf8a'); put(-170, 74, 0.3, () => S.stupa(0, 0, 1, now, { shine: 0 })); });
  };
  const vihara = ({ now, p, B }) => { const v = cam(p, now); hallway(v, now); lens(v, 1, () => {
    [['proud2', 18, 74, 6], ['proud', 82, 50, 4], ['monk3', 142, 28, 2], ['young', 198, 10, 1]].forEach(([w, x, h, m], i) => { box(x - 26, 240 - h, 52, h + 8, i % 2 ? '#a8543a' : '#8f4530', 2); box(x - 28, 236 - h, 56, 8, '#e9c27a', 2); monk(w, x, 238 - h, { now, nod: 0.18, h1: [22, -26], h2: [18, -24] }); palmleaf(x + 23, 238 - h - 22, 0.6, 1); if (i < 3) palmleaf(x - 34, 248, 0.8, m); });
    he(p.he, 246, now, { step: moving(B, p, 'he') ? p.he / 8 : null, face: 1 }); }); };
  const road = ({ now, p, B }) => { const v = cam(p, now), go = moving(B, p, 'he'); S.wildroad(v, now, { harsh: 0 }); lens(v, 1, () => { if (p.he > 60) S.footprints(p.he - 150, p.he - 22, 252, 9); person('layman', p.man, 248, { face: -1, step: moving(B, p, 'man') ? p.man / 8 : null, h1: p.he > 206 ? [12, -50] : undefined, nod: p.he > 206 && p.he < 260 ? 0.1 : 0 }); S.basket(p.man + 1, 150, 0.8, 0); he(p.he, 250, now, { step: go ? p.he / 8 : null, shout: p.he > 206 && p.he < 240 ? 0.5 : 0 }); }); };
  /** 街上：他站在中间，两边的人骂他 */
  const street = ({ now, p, B }) => { const v = cam(p, now), m = p.mad, j = Math.sin(now * 3.4) * 4 * m; S.street(v, now, { deck: 0 }); lens(v, 1, () => {
    S.crowd(-420, 60, 224, 12, 1.1, now, { rows: 1 }); S.crowd(380, 900, 224, 14, 1.1, now, { rows: 1, o: 40 });
    person('proud', 274, 246, { face: -1, lean: 0.12 * m, h1: [lerp(8, 33, m), lerp(-42, -76 + j, m)], h2: [6, -48] }); person('laywoman', 322, 242, { face: -1, h1: [12, -52], h2: [10, -50], nod: 0.08 }); person('proud2', 124, 248, { face: 1, lean: 0.1 * m, h1: [lerp(8, 30, m), lerp(-42, -60 - j, m)] }); person('merchant', 78, 242, { face: 1, h1: [16, -84], nod: -0.05 }); person('young', 366, 250, { face: -1, h1: [14, -46], h2: [12, -44] });
    he(p.he, 254, now, { step: moving(B, p, 'he') ? p.he / 8 : null }); }); };
  /** 扔土块：左边是人，右边一条空路 */
  const field = ({ s, now, p, B }) => { const v = cam(p, now); S.wildroad(v, now, { harsh: 0, time: 'day', shift: 40 }); lens(v, 1, () => {
    for (let n = 0; n < 9; n++) clod(-20 + n * 26 + RN[n] * 16, 256 + RN[n + 9] * 8, 0.6 + RN[n + 4] * 0.4, n);
    const thr = Math.sin(now * 4.2) * p.fly; person('proud', 24, 242, { lean: 0.1, h1: [14 + thr * 18, -104 + Math.abs(thr) * 20], h2: [8, -46] }); limb([[24 + 14 + thr * 18, 242 - 104 + Math.abs(thr) * 20], [24 + 40 + thr * 18, 242 - 124 + Math.abs(thr) * 30]], '#7a4e30', 4); person('laywoman', 60, 238, { h1: [15, -86], h2: [8, -48], nod: 0.05 }); person('proud2', -20, 246, { h1: [18, -80 + thr * 20] });
    const bend = p.pick * (1 - p.up), up = p.up, hx = lerp(lerp(8, 30, bend), 2, up), hy = lerp(lerp(-42, -10, bend), -116, up), L0 = 0.95 * bend; person('young', 112, 250, { lean: L0 + up * -0.06, nod: bend * 0.2, h1: [hx, hy + (p.fly > 0.4 && p.hold < 0.1 ? Math.sin(now * 4.2 + 1) * 10 : 0)], h2: [lerp(-5, 16, bend), lerp(-40, -30, bend)] }); if (p.pick > 0.5) clod(112 + hx + 2, 250 + hy - 5, 1.05, 0.3);
    if (p.fly > 0.3) for (let n = 0; n < 6; n++) { const u = u1(now * 0.75 + n / 6), x0 = [40, 126, 74][n % 3], x1 = Math.min(p.he - 24, 292) + (n % 3) * 9; if (n % 3 === 1) put(lerp(x0, x1, u), 158 + u * u * 92 - Math.sin(Math.PI * u) * 46, 1, () => limb([[-12, 0], [12, 0]], '#7a4e30', 4), u * 9); else clod(lerp(x0, x1, u), 152 + u * u * 98 - Math.sin(Math.PI * u) * 50, 0.9, u * 7); }
    he(p.he, 250, now, { step: moving(B, p, 'he') ? p.he / 8 : null, face: p.turn > 0.5 || !moving(B, p, 'he') ? -1 : 1, shout: p.turn }); }); };
  const tree0 = ({ now, p, B }) => { const v = cam(p, now), d = p.dawn, n0 = d < 0.5, go = moving(B, p, 'he') && p.lie < 0.02; S.wild(v, now, { time: go || (B.set === 'tree' && p.lie < 0.35) ? 'dusk' : n0 ? 'late' : 'dawn' }); lens(v, 1, () => {
    const lit = !(B.set === 'tree' && p.lie < 0.35) && n0; tree(140, 236, 1.75, lit ? '#24505a' : '#7a7f58', lit ? '#1c404a' : '#5f6848'); if (p.voice > 0.02) { for (let n = 0; n < 46; n++) { const u = u1(RN[n] + now * (0.05 + RN[n + 9] * 0.04)), x = lerp(200 + (RN[n + 50] - 0.5) * 430, p.he + (RN[n + 70] - 0.5) * 50, u), y = lerp(-90, 226, u); oval(x, y, 1.9, 1.9, `rgba(255,232,170,${0.9 * p.voice * Math.sin(Math.PI * u)})`); } glow(200, -70, 260, 0.32 * p.voice, '255,226,160'); }
    he(p.he, 252, now, { down: p.lie, bright: 1 + p.voice * 0.4, step: go ? now * 2.6 : null }); }); };

  return {
    hill, hillAsk: hill, hillWho: hill, hillSing: hill, hillEnd: hill, vihara, viharaIn: vihara, viharaOut: vihara, road, street, streetNext: street, field, fieldFar: field, tree: tree0, treeSky: tree0,
    /** 威音王佛：大光，雷云，满山坡的人；后来光没了，只剩下空的佛座和塔 */
    old({ now, p }) { const v = cam(p, now), o = p.on; S.wild(v, now, { time: 'dusk' }); lens(v, 0.6, () => { for (let n = 0; n < 5; n++) fade(0.35 + 0.65 * o, () => S.raincloud(-260 + n * 210, 24 + (n % 2) * 16, 220, now, { c: '#a8708a', d: '#7d5078' })); }); lens(v, 1, () => { box(120, 214, 160, 16, '#c98a62', 2); box(140, 200, 120, 15, '#dca878', 2); S.stupa(200, 200, 0.42, now, { shine: 0 }); if (o > 0.02) { glow(200, 100, 260, 0.35 * o * (1 + 0.2 * Math.sin(now * 3)), '255,220,150'); buddha(200, 104, now, { r: 25 * Math.max(0.2, o), a: o, bright: 1.3 }); } listeners(-520, 118, 224, 24, 3, 0.56, now, { gone: 1 - o }); listeners(282, 920, 224, 22, 3, 0.56, now, { face: -1, gone: 1 - o, o: 90 }); if (o < 0.6) fade(1 - o * 1.6, () => { for (let n = 0; n < 12; n++) { const x = 90 + RN[n] * 230, y = 236 + RN[n + 20] * 30; limb([[x, y], [x - 4, y - 14]], '#7f8a58', 2.4); limb([[x, y], [x + 5, y - 12]], '#6f7a4e', 2.4); } }); }); },
    river({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day', water: 1, sun: [70, 26, 17] }); lens(v, 1, () => { S.rock(120, 254, 1.5, '#b0a08c', '#8f806e'); he(118, 224, now, { shout: 0.5 }); const jar = (x, y, k) => put(x, y, k, () => { shape('#c9703f', () => { g.moveTo(-5, -26); g.quadraticCurveTo(-17, -16, -8, 0); g.lineTo(8, 0); g.quadraticCurveTo(17, -16, 5, -26); }); limb([[-6, -27], [6, -27]], '#e6a070', 3); }); person('nun', 226, 250, { face: -1, lean: 0.1, h1: [16, -40], h2: [12, -38] }); jar(210, 226, 0.9); person('nun2', 282, 246, { face: -1, h1: [7, -112], h2: [-2, -108] }); jar(281, 146, 0.95); person('gotami', 336, 252, { face: -1, lean: 0.55, h1: [30, -22], h2: [26, -20] }); jar(304, 250, 0.9); }); },
    /** 一年又一年：天亮天黑，草青草黄，他一直在走 */
    years({ now, p, B }) { const v = cam(p, now), c = Math.sin(p.w * Math.PI) ** 2, go = Math.abs((B.p.w ?? 0) - p.w) > 0.01, w = p.w * 620; S.wildroad(v, now, { harsh: 0, shift: w }); if (c > 0.02) { g.fillStyle = `rgba(22,22,70,${0.6 * c})`; g.fillRect(-1600, -900, 3600, 2200); } lens(v, 1, () => { for (let n = 0; n < 7; n++) { const x = ((n * 170 - w) % 1190 + 1190) % 1190 - 300, f = x > 200 ? -1 : 1; if (Math.abs(x - 200) > 40) person(['layman', 'proud', 'laywoman', 'merchant', 'proud2', 'friend', 'nun'][n], x, 244, { face: f, k: 0.94, h1: [26, -80 + Math.sin(now * 3 + n) * 4], nod: 0.04 }); } if (p.w > 1.4 && p.w < 2.6) for (let n = 0; n < 60; n++) { const u = u1(RN[n] + now * 1.2); limb([[-160 + RN[n + 60] * 740, -20 + u * 270], [-162 + RN[n + 60] * 740, -9 + u * 270]], 'rgba(214,234,248,.6)', 1.5); } he(200, 252, now, { step: go ? now * 5 : null, shout: 0.4 }); }); },
    name({ now, p, B }) { const v = cam(p, now); S.wildroad(v, now, { harsh: 0, time: 'dusk', shift: 200 }); lens(v, 1, () => { S.hut(40, 232, 1.8, 0.7); S.hut(-60, 230, 1.5, 0); person('young', 92, 248, { h1: [14, -48], h2: [12, -46] }); person('laywoman', 128, 244, { h1: [30, -88 + Math.sin(now * 4) * 5], nod: -0.06 }); person('friend', 166, 250, { lean: -0.08, h1: [33, -76], h2: [8, -46] }); person('boy', 194, 254, { k: 0.58, h1: [16, -112 + Math.sin(now * 5) * 6] }); he(p.he, 244, now, { face: -1, k: 0.86, step: moving(B, p, 'he') ? p.he / 8 : null }); }); },
    /** 后来：他坐在石头上讲经，从前骂他的人一个个坐下 */
    teach({ now, p }) { const v = cam(p, now), a = p.in; S.wild(v, now, { time: 'day', sun: [70, 26, 17] }); lens(v, 1, () => { tree(330, 234, 1.8, '#6fa05e', '#588650'); listeners(-560, 210, 212, 24, 2, 0.56, now, { gone: 1 - a, lay: 0.5 }); S.rock(286, 246, 1.9, '#b0a08c', '#8f806e'); he(286, 216, now, { face: -1, sit: 1, shout: 0.4 }); [['proud', 214, 0.05], ['laywoman', 172, 0.3], ['proud2', 128, 0.55], ['merchant', 86, 0.75]].forEach(([w, x, o], n) => { const t = ramp(a, o * 0.7, o * 0.7 + 0.3), px = x - (1 - t) * 260; if (w === 'proud' || w === 'proud2') monk(w, px, 250 + (n % 2) * 4, { now, stand: t < 0.98 ? 1 : 0, step: t < 0.98 ? px / 8 : null, palm: t < 0.98 ? 0 : 1 }); else person(w, px, 250 + (n % 2) * 4, t < 0.98 ? { step: px / 8 } : { sit: 1, seat: 9, legs: 'cross', h1: [16, -34], h2: [14, -32] }); }); monk('old', 30, 256, { now, nod: 0.5, bow: 0.16 }); }); },
    /** 一世又一世：星空里三团大光（月、鼓、云），一小团光从一处走到下一处，最后自己也成了大光 */
    lives({ now, p, B }) { livesOf(now, p); }, livesEnd({ now, p }) { livesOf(now, p); },
    /** 吃苦的那段长夜：暗的山谷，低着头的人影；远处来了一点光，他们一个个抬头跟着走 */
    dark({ now, p }) { const v = cam(p, now), w = p.w; wash(['#120c22', '#2a1a34', '#4a2836'], -140, 210); lens(v, 0.4, () => S.ridge(190, 90, '#241630', 0.02, 2)); lens(v, 0.7, () => S.ridge(224, 54, '#35203a', 0.026, 5)); lens(v, 1, () => { flat(228, '#43283e'); for (let n = 0; n < 26; n++) S.sitter(-330 + n * 40 + RN[n] * 14, 238 + (n % 3) * 9, 0.9, n, { dark: 1, bow: lerp(0.95, 0, ramp(w, 0.45 + RN[n + 6] * 0.2, 0.9)), face: 1 }); he(lerp(520, 292, w), 236, now, { bright: 1.6, face: -1, step: w < 0.98 ? w * 28 : null, shout: w }); }); },
    /** 人群里的一个人低头看自己的手，掌心空着 */
    hands({ now, p }) { const v = cam(p, now), o = p.open; S.skyhall(v, now); lens(v, 1, () => { listeners(-420, 860, 200, 32, 2, 0.6, now); monk('nun2', 140, 252, { now, nod: 0.05 }); monk('monk4', 286, 250, { now, palm: 1 }); monk('nun', 204, 258, { now, nod: lerp(0, 0.5, o), h1: [lerp(16, 30, o), lerp(-24, -34, o)], h2: [lerp(12, 27, o), lerp(-22, -29, o)] }); }); },
    /** 从山上往下看：一条弯路，一个很小的人影；然后地里涌出来的菩萨合起手掌（一片光） */
    valley({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [96, 96, 19], hills: ['#8a6a94', '#7a7488'], y: 176 }); lens(v, 0.8, () => { flat(170, '#a88a70'); poly([[-1600, 176], [-300, 168], [200, 178], [900, 166], [1900, 176], [1900, 500], [-1600, 500]], '#9a9468'); shape('#e6c491', () => { g.moveTo(256, 172); g.quadraticCurveTo(200, 180, 262, 190); g.quadraticCurveTo(340, 202, 236, 222); g.quadraticCurveTo(140, 240, 210, 300); g.lineTo(300, 300); g.quadraticCurveTo(190, 246, 270, 226); g.quadraticCurveTo(372, 202, 280, 188); g.quadraticCurveTo(222, 180, 262, 172); }); for (const [x, y, k] of [[120, 196, 0.3], [152, 190, 0.26], [330, 186, 0.26], [70, 214, 0.4], [380, 222, 0.46], [-40, 200, 0.36], [470, 200, 0.36], [-200, 210, 0.44], [600, 214, 0.46]]) tree(x, y, k, '#7a8458', '#626c48'); S.walker(lerp(262, 268, p.w), lerp(180, 192, p.w), lerp(0.13, 0.2, p.w), 2, { lay: 1, step: now * 6 }); });
      lens(v, 1, () => { poly([[-1600, 268], [-60, 262], [40, 240], [96, 236], [150, 262], [240, 276], [1900, 282], [1900, 900], [-1600, 900]], '#6d4a50'); if (p.up < 0.6) bodhisattva(DSZ, 92, 206, now, { r: 12 }); if (p.up > 0.02) { S.lights(-420, 820, 210, 34, 3, now, { rise: p.up, up: 90 }); } }); },
  };
  function livesOf(now, p) { const v = cam(p, now), w = p.w, x = lerp(30, 640, cl(w)), big = ramp(w, 1.05, 2); S.space(v, now); lens(v, 1, () => {
    [[150, '222,232,255'], [340, '255,190,130'], [530, '206,190,255']].forEach(([lx, c], n) => { glow(lx, 104, 150, 0.4, c); buddha(lx, 104, now + n, { r: 20 }); if (n === 0) { oval(lx, 34, 13, 13, '#f3eedb'); } else if (n === 1) { S.drum(lx - 46, 196, 1.1); S.drum(lx + 46, 196, 1.1, '#3a979c'); } else S.raincloud(lx, 40, 110, now, { c: '#8a86b8', d: '#6d6a9c' }); listeners(lx - 76, lx + 76, 214, 7, 2, 0.5, now, { o: n * 30, lay: 0.5 }); });
    if (big > 0.01) { glow(760, 120, 260 * big, 0.5 * big, '255,214,130'); buddha(760, 120, now, { r: 6 + 24 * big, a: big, bright: 1.4 }); listeners(600, 1300, 220, 30, 2, 0.5, now, { o: 120, lay: 0.5, gone: 1 - big }); } if (big < 0.98) { limb([[-300, 204], [760, 204]], `rgba(255,226,170,${0.35 * (1 - big)})`, 5); he(lerp(x, 760, ramp(w, 1, 1.4)), 204, now, { k: 0.8, bright: 1.5, a: 1 - big, step: now * 4 }); } }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
