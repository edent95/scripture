// 栏目开关：中文版是白话直译 / 古译 / 梵文，英文版是 English / Sanskrit。至少留一栏；选择按语言分别记在本机，读不到就全显示。
(() => {
  const lang = document.body.dataset.lang || 'zh';
  const KEY = `scripture.cols.v3.${lang}`;
  const ALL = ['zh', 'en', 'old', 'sa'];
  const buttons = [...document.querySelectorAll('[data-toggle]')];
  if (!buttons.length) return;
  // 没有古译 / 英译的书页面上没有那颗按钮，只在现有的栏里切换
  const present = buttons.map((b) => b.dataset.toggle);
  let shown = ALL;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (Array.isArray(saved) && saved.length && saved.every((c) => ALL.includes(c))) shown = saved;
  } catch {}

  const apply = () => {
    // 记住的选择在这一页一栏都不剩（比如只留了古译、这页没有古译），就全显示
    if (!shown.some((x) => present.includes(x))) shown = ALL;
    for (const c of ALL) document.body.classList.toggle(`hide-${c}`, !shown.includes(c));
    for (const b of buttons) b.setAttribute('aria-pressed', String(shown.includes(b.dataset.toggle)));
  };

  for (const b of buttons) {
    b.addEventListener('click', () => {
      const c = b.dataset.toggle;
      if (shown.includes(c)) {
        if (shown.filter((x) => present.includes(x)).length === 1) return;
        shown = shown.filter((x) => x !== c);
      } else {
        shown = ALL.filter((x) => x === c || shown.includes(x));
      }
      try { localStorage.setItem(KEY, JSON.stringify(shown)); } catch {}
      apply();
    });
  }
  apply();
})();

// 浅色 / 深色：右上角一颗按钮在两者之间切。没选过就跟系统；选了记在本机（<head> 里的小脚本在首屏前就套上，不闪）。
(() => {
  const KEY = 'scripture.theme';
  const root = document.documentElement;
  const btn = document.querySelector('.theme-toggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
  // 插画 / 纹章的 <picture> 用 media 跟系统走；手动选了主题，就把深色那几条 source 改成跟所选主题走
  const pictures = () => {
    const forced = root.dataset.theme;
    for (const s of document.querySelectorAll('picture source')) {
      const orig = s.dataset.media ?? (s.dataset.media = s.media);
      if (!orig.includes('prefers-color-scheme')) continue;
      s.media = !forced ? orig : forced === 'dark' ? orig.replace('(prefers-color-scheme: dark)', 'all') : 'not all';
    }
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) {
      const orig = m.dataset.media ?? (m.dataset.media = m.media);
      m.media = !forced ? orig : orig.includes(forced) ? 'all' : 'not all';
    }
  };
  const label = () => {
    if (!btn) return;
    const text = current() === 'dark' ? btn.dataset.toLight : btn.dataset.toDark;
    btn.setAttribute('aria-label', text);
    btn.title = text;
  };
  pictures();
  label();
  systemDark.addEventListener?.('change', label);
  btn?.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch {}
    pictures();
    label();
  });
})();

// 页头实际多高就让栏目开关贴在多高（窄屏上页头可能比 64px 高，写死会被页头盖住一截）
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const set = () => document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  set();
  if ('ResizeObserver' in window) new ResizeObserver(set).observe(header);
  else addEventListener('resize', set);
})();

// 手机读经页全屏读：往下读时工具条收起来，往回滑 24px 就出来；工具条还没贴到顶时一直在原位（样式只在窄屏生效）
(() => {
  const bar = document.querySelector('body[data-ch] .col-toggle');
  if (!bar) return;
  let from = scrollY;
  let away = false;
  addEventListener('scroll', () => {
    const y = Math.max(0, scrollY);
    if ((y > from) === away) from = y; // 顺着同一个方向滑，起点跟着走
    const stuck = bar.getBoundingClientRect().top <= 1 && y > 200;
    const next = stuck && (away ? y > from - 24 : y > from + 24);
    if (next !== away) { away = next; from = y; document.body.classList.toggle('bar-away', away); }
  }, { passive: true });
})();

// 搬家（2027-01-01）：旧域名 scripture.eden-tan.com 的跳转页把那边本机的阅读进度放在网址 #moved= 后面带过来，
// 这里并进本机再把网址擦干净。规矩和 src/sync-core.js 的 merge 一样：读过的取最远，停在哪取最新，只增不减，重复带来也没事。
(() => {
  const m = location.hash.match(/^#moved=(.+)$/);
  if (!m) return;
  try {
    const got = JSON.parse(decodeURIComponent(m[1]));
    const slug = /^[a-z0-9-]{1,60}$/;
    const int = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
    const haveP = JSON.parse(localStorage.getItem('scripture.progress.v1') || '{}') || {};
    const haveL = JSON.parse(localStorage.getItem('scripture.last.v1') || '{}') || {};
    for (const [book, chs] of Object.entries(got.p ?? {})) {
      if (!slug.test(book)) continue;
      for (const [ch, n] of Object.entries(chs ?? {})) if (/^\d{1,3}$/.test(ch) && int(n, 1, 9999) && n > (haveP[book]?.[ch] ?? 0)) (haveP[book] ??= {})[ch] = n;
    }
    for (const [book, x] of Object.entries(got.l ?? {})) {
      if (slug.test(book) && x && int(x.ch, 0, 999) && int(x.v, 1, 9999) && int(x.t, 1, 9e12) && x.t > (haveL[book]?.t ?? 0)) haveL[book] = { ch: x.ch, v: x.v, t: x.t };
    }
    localStorage.setItem('scripture.progress.v1', JSON.stringify(haveP));
    localStorage.setItem('scripture.last.v1', JSON.stringify(haveL));
  } catch {}
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
})();

// 换代号（2027-01-02）：19 本书网址里的代号改了，本机按旧代号记的进度并到新代号上（读过的取最远，停在哪取最新），旧的删掉。
// 这张表和 src/sync-core.js 的 RENAMED 一样（测试核对）；要排在上面「搬家」之后、下面读进度之前。
(() => {
  const RENAMED = {
    'lunyu': 'analects',
    'zhongyong': 'doctrine-of-the-mean',
    'daxue': 'great-learning',
    'xiaojing': 'classic-of-filial-piety',
    'larger-sukhavati': 'infinite-life-sutra',
    'medicine-buddha': 'medicine-buddha-sutra',
    'salistamba': 'rice-seedling-sutra',
    'bhadracari': 'samantabhadra-vows',
    'middle-way-verses': 'mulamadhyamakakarika',
    'gateway-to-logic': 'nyayapravesa',
    'thirty-verses': 'trimsika',
    'twenty-verses': 'vimsatika',
    'adittapariyaya': 'fire-sermon',
    'anattalakkhana': 'anattalakkhana-sutta',
    'dhammacakka': 'dhammacakkappavattana-sutta',
    'alagaddupama': 'alagaddupama-sutta',
    'sigalovada': 'sigalovada-sutta',
    'anapanasati': 'anapanasati-sutta',
    'satipatthana': 'satipatthana-sutta',
  };
  try {
    for (const key of ['scripture.progress.v1', 'scripture.last.v1']) {
      const now = JSON.parse(localStorage.getItem(key) || '{}') || {};
      let hit = false;
      for (const [old, to] of Object.entries(RENAMED)) {
        if (!(old in now)) continue;
        hit = true;
        if (key === 'scripture.progress.v1') {
          const t = (now[to] ??= {});
          for (const [ch, n] of Object.entries(now[old] || {})) if (n > (t[ch] ?? 0)) t[ch] = n;
        } else if ((now[old]?.t ?? 0) > (now[to]?.t ?? 0)) now[to] = now[old];
        delete now[old];
      }
      if (hit) localStorage.setItem(key, JSON.stringify(now));
    }
  } catch {}
})();

// 阅读进度，都记在本机、中英两版共用，读不到本机存储就什么都不标：
// - scripture.progress.v1 { 书: { 章: 读到过的最远一段 } }：一段滚进屏幕上方七成就算读过，用来判断「读完」「读到一半」。
// - scripture.last.v1 { 书: { ch, v, t } }：这本书上次停在哪一章哪一段（屏幕最上面那一段）和时间，用来「回到上次读的地方」。
// 首页：最近在读的那本出一颗「继续读」按钮；在读的书卡搬到最上面的「在读」，读完的搬到最下面的「读完了」，没读过的留在原处。
(() => {
  const KEY = 'scripture.progress.v1';
  const LAST = 'scripture.last.v1';
  const lang = document.body.dataset.lang || 'zh';
  const L = lang === 'en'
    ? {
        done: 'Finished',
        chapters: (r, n) => `Reading · ${r} of ${n} chapters done`,
        verses: (r, n) => `Reading · passage ${r} of ${n}`,
        chDone: 'Read',
        chAt: (r, n) => `At ${r} of ${n}`,
        resume: 'Continue reading',
        chapter: (c) => `Chapter ${c}`,
        at: (v, n) => `passage ${v} of ${n}`,
      }
    : {
        done: '已读完',
        chapters: (r, n) => `读到一半 · 读完 ${r}/${n} 章`,
        verses: (r, n) => `读到一半 · 第 ${r}/${n} 段`,
        chDone: '读完',
        chAt: (r, n) => `读到 ${r}/${n}`,
        resume: '继续读',
        chapter: (c) => `第 ${c} 章`,
        at: (v, n) => `第 ${v}/${n} 段`,
      };
  let store;
  let last;
  try {
    store = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    last = JSON.parse(localStorage.getItem(LAST) || '{}') || {};
  } catch { return; }
  // 写之前先重读：别的标签页或同步（src/sync.js）可能刚写进新进度，不能拿这一页打开时的旧数据盖回去
  const update = (key, change) => {
    try {
      const now = JSON.parse(localStorage.getItem(key) || '{}') || {};
      change(now);
      localStorage.setItem(key, JSON.stringify(now));
      dispatchEvent(new Event('scripture:progress'));
    } catch {}
  };
  const seen = (book, ch) => store[book]?.[ch] ?? 0;

  // 章节页：记录
  const { book, ch, verses } = document.body.dataset;
  if (book && ch != null) {
    const total = Number(verses);
    const mark = (n) => {
      if (n <= seen(book, ch)) return;
      const v = Math.min(n, total);
      (store[book] ??= {})[ch] = v;
      update(KEY, (now) => { (now[book] ??= {})[ch] = Math.max(v, now[book]?.[ch] ?? 0); });
    };
    const items = [...document.querySelectorAll('.verse')];
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) mark(items.indexOf(e.target) + 1);
        },
        { rootMargin: '0px 0px -30% 0px' },
      );
      items.forEach((el) => io.observe(el));
    }
    // 滚到页底，最后几段即使没滚到屏幕上方也算读完
    addEventListener('scroll', () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) mark(total);
    }, { passive: true });

    // 上次停在哪：贴在顶上的页头与栏目开关下面，第一段还露着的经文
    const bar = document.querySelector('.col-toggle') || document.querySelector('.site-header');
    const here = () => {
      const line = (bar?.getBoundingClientRect().bottom ?? 0) + 8;
      let lo = 0;
      let hi = items.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (items[mid].getBoundingClientRect().bottom > line) hi = mid;
        else lo = mid + 1;
      }
      return lo + 1;
    };
    const remember = () => {
      // 故事版开着时经文列表是藏起来的，量不到位置，不记
      if (!items.length || document.body.classList.contains('retell-on')) return;
      last[book] = { ch: Number(ch), v: here(), t: Date.now() };
      update(LAST, (now) => { now[book] = last[book]; });
    };
    // 栏目开关右边写「第几段 / 共几段」，底边的进度线跟着走（经文区滚过了多少）
    const count = document.querySelector('.read-count');
    const line = document.querySelector('.read-bar');
    const list = document.querySelector('.verses');
    let painting = false;
    const paint = () => {
      painting = false;
      if (!items.length || !list || document.body.classList.contains('retell-on')) return;
      if (count) {
        count.textContent = `${here()} / ${total}`;
        count.hidden = false;
      }
      const r = list.getBoundingClientRect();
      const span = r.height - innerHeight * 0.6;
      line?.style.setProperty('--read', span > 0 ? Math.max(0, Math.min(1, (innerHeight * 0.4 - r.top) / span)).toFixed(4) : '1');
    };
    paint();
    addEventListener('scroll', () => {
      if (painting) return;
      painting = true;
      requestAnimationFrame(paint);
    }, { passive: true });
    addEventListener('resize', paint);

    // 只是点开看一眼不算：滚动了、带着 #v 段号进来、或停留满 8 秒才记
    let timer = 0;
    addEventListener('scroll', () => {
      if (timer) return;
      timer = setTimeout(() => { timer = 0; remember(); }, 300);
    }, { passive: true });
    if (/^#v\d+$/.test(location.hash)) setTimeout(remember, 600);
    setTimeout(() => { if (!document.hidden) remember(); }, 8000);
  }

  // 书卡与章节目录：标记
  const badge = (el, text, state) => {
    el.dataset.progress = state;
    let b = el.querySelector('.progress');
    if (!b) {
      b = document.createElement('span');
      b.className = 'progress';
      el.append(b);
    }
    b.textContent = text;
  };
  // 这本书该回到哪：有记录用记录；只有旧的进度数据（没记过停在哪）就取读到一半的那一章，没有就取读完的章后面那一章的开头
  const position = (slug, counts, read, nos) => {
    const p = last[slug];
    // 记下的是章号 - 1；只收了一部分章的书（data-nos）要换回它在这本书里排第几
    const at0 = p && Number.isInteger(p.ch) ? (nos ? nos.indexOf(p.ch + 1) : p.ch) : -1;
    if (at0 >= 0 && at0 < counts.length) {
      return { ch: at0, v: Math.max(1, Math.min(Number(p.v) || 1, counts[at0])), t: Number(p.t) || 0 };
    }
    let at = -1;
    read.forEach((r, i) => { if (r > 0 && r < counts[i]) at = i; });
    if (at >= 0) return { ch: at, v: read[at], t: 0 };
    at = read.findIndex((r, i) => r < counts[i]);
    return { ch: Math.max(at, 0), v: 1, t: 0 };
  };
  const reading = [];
  const finishedCards = [];
  for (const a of document.querySelectorAll('.book-list a[data-book]')) {
    const counts = a.dataset.verses.split(',').map(Number);
    const nos = a.dataset.nos ? a.dataset.nos.split(',').map(Number) : null;
    const no = (i) => (nos ? nos[i] : i + 1);
    const read = counts.map((n, i) => Math.min(seen(a.dataset.book, no(i) - 1), n));
    if (!read.some(Boolean)) continue;
    const finished = read.filter((r, i) => r >= counts[i]).length;
    if (finished === counts.length) {
      badge(a, L.done, 'done');
      finishedCards.push(a);
      continue;
    }
    const pos = position(a.dataset.book, counts, read, nos);
    const multi = counts.length > 1;
    // 没读完的书，点书卡直接回到上次那一段
    const href = `${a.getAttribute('href')}${multi ? `${no(pos.ch)}/` : ''}${pos.v > 1 ? `#v${pos.v}` : ''}`;
    a.href = href;
    if (multi) badge(a, L.chapters(finished, counts.length), 'partial');
    else badge(a, L.verses(read[0], counts[0]), 'partial');
    const where = [a.querySelector('.feed-title')?.textContent.trim(), multi ? L.chapter(no(pos.ch)) : '', L.at(pos.v, counts[pos.ch])].filter(Boolean).join(' · ');
    reading.push({ a, href, where, t: pos.t });
  }
  // 最近读的排最前（稳定排序：没有时间的保持页面顺序）
  reading.sort((x, y) => y.t - x.t);

  const resume = document.querySelector('[data-resume]');
  if (resume && reading.length) {
    const label = document.createElement('span');
    label.className = 'resume-label';
    label.textContent = L.resume;
    const where = document.createElement('span');
    where.className = 'resume-where';
    where.textContent = reading[0].where;
    resume.replaceChildren(label, where);
    resume.href = reading[0].href;
    resume.hidden = false;
  }

  // 在读、读完了：先记在书卡上，由下面的首页分类决定摆进书架还是留在自己那一类
  reading.forEach((r, i) => { r.a.closest('li').dataset.shelved = 'reading'; r.a.closest('li').dataset.rank = i; });
  finishedCards.forEach((a, i) => { a.closest('li').dataset.shelved = 'done'; a.closest('li').dataset.rank = i; });

  for (const a of document.querySelectorAll('.chapter-list a[data-book]')) {
    const n = Number(a.dataset.verses);
    const r = Math.min(seen(a.dataset.book, a.dataset.ch), n);
    if (!r) continue;
    if (r >= n) badge(a, L.chDone, 'done');
    else {
      badge(a, L.chAt(r, n), 'partial');
      // 没读完的章，点进去直接接着读：这一章就是上次停下的那章，回到停下的那段，否则回到读到过的最远一段
      const p = last[a.dataset.book];
      const v = p && p.ch === Number(a.dataset.ch) ? Math.max(1, Math.min(Number(p.v) || 1, n)) : r;
      a.href = `${a.pathname}${v > 1 ? `#v${v}` : ''}`;
    }
  }
})();

// 首页：分类 + 封面墙的瀑布流。
// 「全部」：在读的书在最上面、读完的在最下面，每个传统只摆 PREVIEW 本（各小组轮流取），其余点「看全部」。
// 点了某一类（网址 #christianity，或小组 #christianity-gospels）：只剩这一类，按小组全部摊开，在读和读完的也在里面，数目才对得上。
// 瀑布流手机两列、宽屏三列，第 i 本进第 i % N 列，所以是从左到右一排排读（CSS columns 会变成竖着读）。
// 没有 JS 时 .book-list 是普通网格，全部的书按小组列出来，分类条是跳转链接。
(() => {
  const nav = document.querySelector('.cats');
  if (!nav) return;
  const PREVIEW = 6;
  const wide = matchMedia('(min-width: 1000px)');
  const feed = () => {
    const wrap = document.createElement('div');
    wrap.className = 'book-list feed';
    return wrap;
  };
  const lay = (wrap, items) => {
    const n = wide.matches ? 3 : 2;
    const cols = Array.from({ length: Math.min(n, Math.max(items.length, 1)) }, () => {
      const col = document.createElement('ul');
      col.className = 'feed-col';
      return col;
    });
    items.forEach((li, i) => cols[i % cols.length].append(li));
    wrap.style.setProperty('--feed-cols', n);
    wrap.replaceChildren(...cols);
  };
  const take = (ul) => {
    const wrap = feed();
    const items = [...ul.children];
    ul.replaceWith(wrap);
    return { wrap, items };
  };
  const sections = [...document.querySelectorAll('.tradition')].map((el) => {
    const subs = [...el.querySelectorAll('.sub-group')].map((sub) => ({ el: sub, ...take(sub.querySelector('ul.book-list')) }));
    if (!subs.length) return { el, subs, ...take(el.querySelector('ul.book-list')) };
    const preview = feed();
    subs[0].el.before(preview);
    return { el, subs, preview, key: el.dataset.tradition };
  });
  const all = sections.flatMap((s) => s.subs.flatMap((g) => g.items));
  const shelved = (key) => all.filter((li) => li.dataset.shelved === key).sort((a, b) => a.dataset.rank - b.dataset.rank);
  // 各小组轮流取一本，取满为止，再按原来的顺序摆
  const pick = (groups) => {
    const out = new Set();
    for (let i = 0; out.size < PREVIEW && groups.some((g) => i < g.length); i++) {
      for (const g of groups) if (g[i] && out.size < PREVIEW) out.add(g[i]);
    }
    return groups.flat().filter((li) => out.has(li));
  };

  const fromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const s = sections.find((x) => x.key && (id === x.key || x.subs.some((g) => g.el.id === id)));
    return { cat: s?.key ?? '', target: s && id !== s.key ? document.getElementById(id) : null };
  };
  const render = () => {
    const { cat } = fromHash();
    for (const a of nav.querySelectorAll('[data-cat]')) {
      if (a.dataset.cat === cat) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    let no = 0;
    for (const s of sections) {
      if (!s.key) {
        const items = s.el.dataset.shelf ? shelved(s.el.dataset.shelf) : s.items;
        s.el.hidden = Boolean(cat) || !items.length;
        if (!s.el.hidden) lay(s.wrap, items);
      } else if (cat) {
        s.el.hidden = s.key !== cat;
        if (!s.el.hidden) for (const g of s.subs) lay(g.wrap, g.items);
      } else {
        const left = s.subs.map((g) => g.items.filter((li) => !li.dataset.shelved));
        const shown = pick(left);
        s.el.hidden = false;
        s.preview.hidden = !shown.length;
        lay(s.preview, shown);
        const total = s.subs.reduce((n, g) => n + g.items.length, 0);
        s.el.querySelector('[data-see-all]').hidden = shown.length === total;
      }
      if (s.key) {
        s.el.classList.toggle('is-open', Boolean(cat));
        for (const g of s.subs) g.el.hidden = !cat;
        if (cat) { s.preview.hidden = true; s.el.querySelector('[data-see-all]').hidden = true; }
        s.el.querySelector('[data-back-all]').hidden = !cat;
      }
      if (!s.el.hidden) s.el.querySelector('.kicker').textContent = String(++no).padStart(2, '0');
    }
  };
  const settle = () => {
    (fromHash().target ?? nav).scrollIntoView();
  };

  render();
  wide.addEventListener?.('change', render);
  addEventListener('popstate', render);
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('.cats a, .sub-nav a, .see-all');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const before = nav.getBoundingClientRect().top;
    const hash = a.getAttribute('href');
    const url = hash === '#all' ? location.pathname + location.search : hash;
    if ((hash === '#all' ? '' : hash) !== location.hash) history.pushState(null, '', url);
    render();
    // 换了一类，从分类条看起；分类条还在画面里就不动
    if (fromHash().target || before < 0) settle();
  });
  // 从外面直接打开 /#christianity：摊开以后位置变了，重新对准；返回和刷新由浏览器恢复原来的位置
  const how = performance.getEntriesByType?.('navigation')[0]?.type;
  if (fromHash().cat && how !== 'back_forward' && how !== 'reload') addEventListener('load', settle, { once: true });
})();

// 导读面板：工具条上的「导读」点了才打开；点面板外面、按 Esc 或右上角的 × 关上。不自动弹出，不记状态。
(() => {
  const guide = document.getElementById('guide');
  if (!guide || !guide.showModal) return;
  for (const a of document.querySelectorAll('[data-guide]')) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      guide.showModal();
      guide.scrollTop = 0;
    });
  }
  guide.addEventListener('click', (e) => {
    if (e.target === guide) guide.close();
  });
})();

// 人名、地名:默认中文名、每章第一次出现带括号里的英文;点「英文名」全部换成英文。选择记在本机。
(() => {
  const btn = document.querySelector('[data-names]');
  if (!btn) return;
  const KEY = 'scripture.names';
  let on = false;
  try { on = localStorage.getItem(KEY) === 'en'; } catch {}
  const apply = () => {
    document.body.classList.toggle('names-en', on);
    btn.setAttribute('aria-pressed', String(on));
  };
  btn.addEventListener('click', () => {
    on = !on;
    try { localStorage.setItem(KEY, on ? 'en' : 'zh'); } catch {}
    apply();
  });
  apply();
})();

// 故事版：默认显示白话；点「故事版」把经文列表换成小说式的改写，再点换回来。选择记在本机；点某一幕下面的「对照」回到白话的那一节。
(() => {
  const btn = document.querySelector('[data-retell]');
  const article = document.getElementById('retell');
  if (!btn || !article) return;
  const KEY = 'scripture.retell';
  let on = false;
  try { on = localStorage.getItem(KEY) === '1'; } catch {}
  // 带着 #v 段号进来的是要看那一节原话，不换成故事版
  if (/^#v\d+$/.test(location.hash)) on = false;
  // 首页「看故事」点进来的（#retell）直接是故事版，停在画面开头；只管这一次，不改本机记着的选择
  const asked = location.hash === '#retell';
  if (asked) on = true;
  const apply = () => {
    document.body.classList.toggle('retell-on', on);
    article.hidden = !on;
    btn.setAttribute('aria-pressed', String(on));
  };
  const set = (v) => {
    on = v;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {}
    apply();
  };
  const toTop = () => {
    // 贴在顶上的工具条在窄屏会折成两行，按它实际的底边留位置，开头那句说明才不会被盖住
    if (on) {
      // 有画面的故事版工具条不贴顶，量页头就好，而且画面紧贴着页头，不留缝
      const film = article.querySelector('.retell-stage');
      const bar = document.querySelector(film ? '.site-header' : '.col-toggle');
      // 手机上页头不贴顶（全屏读），画面直接贴到屏幕最上面
      const edge = film && getComputedStyle(bar).position !== 'sticky' ? 0 : bar?.getBoundingClientRect().bottom ?? 0;
      scrollTo({ top: scrollY + article.getBoundingClientRect().top - edge - (film ? 0 : 12) });
    }
  };
  btn.addEventListener('click', () => { set(!on); toTop(); });
  for (const a of article.querySelectorAll('[data-retell-off]')) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      set(false);
      const target = document.querySelector(a.getAttribute('href'));
      target?.scrollIntoView({ block: 'start' });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  }
  // 漫画右上角的 ×：回到白话，停在正在读的那一幕对应的经文
  article.querySelector('[data-retell-close]')?.addEventListener('click', () => {
    const acts = [...article.querySelectorAll('.retell-scene')];
    (acts.find((x) => x.getBoundingClientRect().bottom > innerHeight * 0.35) ?? acts.at(-1)).querySelector('[data-retell-off]').click();
  });
  apply();
  if (asked) { toTop(); addEventListener('load', toTop, { once: true }); }
})();
