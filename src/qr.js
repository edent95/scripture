// 二维码：只做这个站用得到的一种（版本 4、纠错 L、字节模式、固定掩码 0），最多 78 个字节，够放一条连接链接。零依赖，点开「连接我的设备」才载入。
export const MAX_BYTES = 78;
const SIZE = 33;
const DATA = 80;
const EC = 20;

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = EXP[i + 255] = x;
  LOG[x] = i;
  x = (x << 1) ^ (x & 128 ? 0x11d : 0);
}
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

function errorWords(data) {
  let gen = [1];
  for (let i = 0; i < EC; i++) {
    const next = new Array(gen.length + 1).fill(0);
    gen.forEach((c, j) => { next[j] ^= c; next[j + 1] ^= mul(c, EXP[i]); });
    gen = next;
  }
  const rem = [...data, ...new Array(EC).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const k = rem[i];
    if (k) gen.forEach((c, j) => { rem[i + j] ^= mul(c, k); });
  }
  return rem.slice(data.length);
}

/** 文字 → 33×33 的 true / false 矩阵（true = 深色格） */
export function qrMatrix(text) {
  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > MAX_BYTES) throw new Error(`二维码最多 ${MAX_BYTES} 字节`);
  let bits = '0100' + bytes.length.toString(2).padStart(8, '0') + bytes.map((b) => b.toString(2).padStart(8, '0')).join('') + '0000';
  bits = bits.slice(0, DATA * 8);
  bits = bits.padEnd(Math.ceil(bits.length / 8) * 8, '0');
  const words = bits.match(/.{8}/g).map((b) => parseInt(b, 2));
  for (let i = 0; words.length < DATA; i++) words.push(i % 2 ? 0x11 : 0xec);
  const stream = [...words, ...errorWords(words)].map((w) => w.toString(2).padStart(8, '0')).join('');

  const m = Array.from({ length: SIZE }, () => new Array(SIZE).fill(null));
  const put = (r, c, v) => { if (r >= 0 && c >= 0 && r < SIZE && c < SIZE) m[r][c] = v; };
  for (const [r0, c0] of [[0, 0], [0, SIZE - 7], [SIZE - 7, 0]]) {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      const d = Math.max(Math.abs(r - 3), Math.abs(c - 3));
      put(r0 + r, c0 + c, d !== 2 && d < 4);
    }
  }
  for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) put(26 + r, 26 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
  for (let i = 8; i < SIZE - 8; i++) m[6][i] = m[i][6] = i % 2 === 0;

  // 格式信息：纠错 L（01）、掩码 0
  let rem = 0b01000 << 10;
  for (let i = 14; i >= 10; i--) if (rem & (1 << i)) rem ^= 0x537 << (i - 10);
  const fmt = ((0b01000 << 10) | rem) ^ 0x5412;
  for (let i = 0; i < 15; i++) {
    const v = Boolean((fmt >> i) & 1);
    m[i < 6 ? i : i < 8 ? i + 1 : SIZE - 15 + i][8] = v;
    m[8][i < 8 ? SIZE - 1 - i : i === 8 ? 7 : 14 - i] = v;
  }
  m[SIZE - 8][8] = true;

  let at = 0;
  let up = true;
  for (let right = SIZE - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    for (let k = 0; k < SIZE; k++) {
      const r = up ? SIZE - 1 - k : k;
      for (const c of [right, right - 1]) {
        if (m[r][c] !== null) continue;
        m[r][c] = (stream[at++] === '1') !== ((r + c) % 2 === 0);
      }
    }
    up = !up;
  }
  return m;
}

/** 白底黑格的 SVG，四周留 4 格空白（扫码需要，深色主题也不反色） */
export function qrSvg(text, label) {
  const m = qrMatrix(text);
  const n = SIZE + 8;
  const d = m.flatMap((row, r) => row.map((v, c) => (v ? `M${c + 4} ${r + 4}h1v1h-1z` : ''))).join('');
  return `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="${label}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#000" d="${d}"/></svg>`;
}
