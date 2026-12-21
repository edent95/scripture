// 每个传统一种夜色。金线、月光全站一样，只有「夜」换色：佛经藏蓝、巴利文赭红、印度绛紫红、中国墨绿、圣经暗紫、伊斯兰孔雀蓝。
// hue 是把画笔里的蓝夜转到哪个色相，sat / lit 是浓淡；bg 给横幅、段号这些平涂的地方用，top / mid / low 是天空渐变。
export const TONES = {
  buddhism: { hue: 222, sat: 1, lit: 1, bg: '#101a33', top: '#070c1c', mid: '#1c2c50', low: '#0e1730' },
  theravada: { hue: 14, sat: 0.92, lit: 1, bg: '#33170f', top: '#1c0c07', mid: '#50291c', low: '#30150e' },
  hinduism: { hue: 336, sat: 0.85, lit: 1, bg: '#321122', top: '#1b0811', mid: '#4d1f34', low: '#2f0f1e' },
  chinese: { hue: 162, sat: 0.8, lit: 0.94, bg: '#10302a', top: '#071a15', mid: '#1d463a', low: '#0e2b23' },
  christianity: { hue: 262, sat: 0.95, lit: 1.03, bg: '#1e1236', top: '#10081d', mid: '#332052', low: '#1c1032' },
  islam: { hue: 188, sat: 1, lit: 0.95, bg: '#0d2d33', top: '#06181b', mid: '#19444c', low: '#0c282d' },
};
export const INK = '#f1f0f6', FOIL = '#e7bf6a';

/** 把一支 canvas 画笔包起来：写死的蓝色夜景换成这个传统的夜色，金色、月光、火色不动 */
export function tint(g, tone) {
  if (!tone || tone.hue === 222) return g;
  const seen = new Map();
  const shift = (v) => {
    if (typeof v !== 'string' || (v[0] !== '#' && !v.startsWith('rgb'))) return v;
    if (v.startsWith('rgba(164,182,222,')) return pale + v.slice(17);
    let out = seen.get(v);
    if (out) return out;
    const n = v[0] === '#' ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)) : v.match(/[\d.]+/g).map(Number);
    const [r, gr, b, a = 1] = n, max = Math.max(r, gr, b), min = Math.min(r, gr, b), l = (max + min) / 510;
    if (b < r || b < gr || l > 0.42 || max === min) out = v; // 不是夜的蓝
    else out = `hsla(${tone.hue},${Math.min(100, ((max - min) / 255 / (1 - Math.abs(2 * l - 1))) * 100 * tone.sat)}%,${l * 100 * tone.lit}%,${a})`;
    if (seen.size < 500) seen.set(v, out);
    return out;
  };
  const pale = { 14: 'rgba(222,188,170,', 336: 'rgba(222,178,200,', 162: 'rgba(170,212,194,', 262: 'rgba(192,180,228,', 188: 'rgba(164,210,216,' }[tone.hue];
  const proto = Object.getPrototypeOf(g);
  for (const key of ['fillStyle', 'strokeStyle']) {
    const own = Object.getOwnPropertyDescriptor(proto, key);
    if (own) Object.defineProperty(g, key, { configurable: true, get() { return own.get.call(this); }, set(v) { own.set.call(this, shift(v)); } });
  }
  for (const key of ['createLinearGradient', 'createRadialGradient']) {
    const make = proto[key];
    if (make) g[key] = (...a) => { const q = make.apply(g, a), add = q.addColorStop.bind(q); q.addColorStop = (t, c) => add(t, shift(c)); return q; };
  }
  return g;
}
