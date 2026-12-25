// 漫画写法的分字：一段拆成「旁白 / 对白」的先后几块。登记在 src/story-comic.json。
// 哪一句引号是谁说的，按中文引号里的几个字逐句定（= 开头表示整句一样）；没定的引号（经文里的词句）留在旁白里。
const MARK = { zh: ['「', '」'], en: ['“', '”'] };
// 只是交代「谁说」的那几个字：名字已经写在气泡上，不用再说一遍
const VERB = '(?:said|asked|answered|cried|called|shouted|replied|thought)';
const NAME = '(?:he|she|they|someone|the [\\w’-]+(?: [a-z][\\w’-]+)?|[A-Z][\\w’-]+(?: [A-Z][\\w’-]+)?(?: and his servants)?|his son)';
const EN = `(?:[Tt]hen )?(?:${VERB} ${NAME}|${NAME} (?:${VERB}(?: to (?:him|her|them|the disciple|Moses))?|told [\\w’ ]{2,24}))`.replaceAll('(?:he|', '(?:[Hh]e|').replaceAll('|she|they|someone|the ', '|[Ss]he|[Tt]hey|someone|[Tt]he ');
const TAG = { zh: /^(?!.*[没不])[^，。：；！？]{0,14}(?:说|问|喊|回答|开口)[，。：]?$/, en: new RegExp(`^${EN}[,.:]?$`) };
const HEAD = { zh: /^((?!.{0,14}[没不].{0,14}。)[^，。：；！？]{0,14}(?:说|问|喊|回答)。)(.+)$/s, en: new RegExp(`^(${EN}\\.)\\s+(.+)$`, 's') };
const trim = (x) => x.replace(/^[\s，。,.]+/, '').trim();

/** 一段切成 { t 旁白 } 与 { q 引号里的话 }，（）里的背景挂在前一块上 */
function cut(p, lang) {
  const [a, z] = MARK[lang], note = lang === 'zh' ? '（[^（）]*）' : '\\([^()]*\\)', out = [];
  for (const x of p.split(new RegExp(`(${a}[^${z}]*${z}|${note})`))) {
    if (!x) continue;
    if (x[0] === a) out.push({ q: x.slice(1, -1) });
    else if (/^[（(]/.test(x)) out.push({ note: x.slice(1, -1) });
    else out.push({ t: x });
  }
  return out;
}
const isTag = (x, lang) => { const t = trim(x); return t !== '' && TAG[lang].test(t); };

/** 中文这一段的每句引号各是谁说的；中间只隔着「某某说」的两句，算同一个人（冒号是另起一句，不算） */
function speakers(p, who, lang, used) {
  const seq = cut(p, lang).filter((x) => x.note === undefined), qs = seq.filter((x) => x.q !== undefined);
  for (const x of qs) for (const [zh, en, keys] of who) for (const k of keys) {
    if (k[0] === '=' ? x.q !== k.slice(1) : !x.q.includes(k)) continue;
    used?.add(k);
    if (x.who && x.who[0] !== zh) throw new Error(`漫画里「${x.q}」同时算在${x.who[0]}和${zh}头上`);
    x.who = [zh, en];
  }
  for (const list of [seq, [...seq].reverse()]) list.forEach((x, i) => { if (x.q !== undefined && !x.who && list[i - 2]?.who && list[i - 1].t && !/[：:]\s*$/.test(list[i - 1].t) && isTag(list[i - 1].t, lang)) x.who = list[i - 2].who; });
  return qs.map((x) => x.who ?? null);
}

/** 全章 → 每段一个 [{ cap, note } | { say, who, note }]。英文照中文同一段的先后对；句数不同又不是一个人说到底的，在登记里写 "en" */
export function comicPieces(conf, zhScenes, scenes, lang) {
  const who = conf.who ?? [], used = new Set(), out = new Map();
  zhScenes.forEach((sc, i) => sc.paras.forEach((zh, j) => {
    let by = speakers(zh, who, 'zh', used);
    const p = scenes[i].paras[j];
    if (lang === 'en') {
      const fix = Object.entries(conf.en ?? {}).find(([k]) => zh.includes(k))?.[1], n = cut(p, 'en').filter((x) => x.q !== undefined).length;
      if (fix) by = fix.map((x) => (x ? [x, x] : null));
      else if (n !== by.length) {
        if (!by.length || by.every((x) => !x)) by = Array(n).fill(null);
        else if (by.every((x) => x && x[0] === by[0][0])) by = Array(n).fill(by[0]);
        else throw new Error(`英文引号有 ${n} 句、中文 ${by.length} 句，要在漫画登记的 en 里写清楚：${zh}`);
      }
      if (by.length !== n) throw new Error(`漫画登记的 en 写了 ${by.length} 句，正文是 ${n} 句：${zh}`);
    }
    out.set(`${i}.${j}`, pieces(p, by, lang));
  }));
  const left = who.flatMap((x) => x[2]).filter((k) => !used.has(k));
  if (left.length) throw new Error(`漫画里「谁说的」对不上任何一句：${left.join('、')}`);
  return out;
}

function pieces(p, by, lang) {
  const L = lang === 'zh' ? 0 : 1, [a, z] = MARK[lang], out = [], notes = [];
  let n = 0, t = '', gap = '';
  const flush = (last) => {
    let x = t; t = ''; gap = '';
    const prev = out.at(-1);
    if (prev?.say && !trim(x)) return;
    if (prev?.say) { x = trim(x); if (isTag(x, lang)) { gap = x; return; } const m = HEAD[lang].exec(x); if (m) { gap = m[1]; x = m[2]; if (!last && isTag(x, lang)) return; } } else if (!last && isTag(x, lang)) return;
    x = x.trim();
    if (x) out.push({ cap: last ? x : x.replace(/，$/, '，').replace(/,$/, ',') });
  };
  for (const x of cut(p, lang)) {
    if (x.note !== undefined) { notes.push([x.note, t.trim() ? null : out.at(-1)]); continue; }
    if (x.t !== undefined) { t += x.t; continue; }
    const w = by[n++];
    if (!w) { t += a + x.q + z; continue; }
    const before = out.length, prev = out.at(-1), empty = !trim(t);
    flush(false);
    if (out.length === before && prev?.say && prev.who === w[L] && !empty) { // 同一句话被「他说」隔开：接回去
      prev.say = /[。.]/.test(gap) ? `${prev.say.replace(/[，,]$/, lang === 'zh' ? '。' : '.')}${L ? ' ' : ''}${x.q}` : `${prev.say}${L ? ' ' : ''}${x.q}`;
    } else out.push({ say: x.q, who: w[L] });
  }
  if (t) flush(true);
  for (const x of out) if (x.say) x.say = x.say.trim().replace(/[，,]$/, lang === 'zh' ? '。' : '.').replace(/[\u4e00-\u9fff]$/, '$&。');
  for (const [note, on] of notes) { const to = on ?? out.findLast((x) => x.cap) ?? out.at(-1); if (to) to.note = [to.note, note].filter(Boolean).join(' '); else out.push({ cap: note }); }
  return out;
}
