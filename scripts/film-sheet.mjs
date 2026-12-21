#!/usr/bin/env node
// 一章画面的联络表：每一刻两格（演到一半、演完），下面四张宽屏。node scripts/film-sheet.mjs <slug-章号> <输出.png>
// 不用起预览。本仓库没有依赖，playwright 借旁边仓库的（PLAYWRIGHT_REPO 可指定）。跑完自己关浏览器。
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import { join } from 'node:path';

const [id, out] = process.argv.slice(2);
const dir = new URL('../src/story-film/', import.meta.url).pathname;
if (!id || !out || !existsSync(join(dir, `${id}.js`))) { console.error('用法：node scripts/film-sheet.mjs <slug-章号> <输出.png>'); process.exit(2); }
const dev = join(os.homedir(), 'Developer');
const repos = [process.env.PLAYWRIGHT_REPO, ...['GitHub', 'Project'].flatMap((d) => (existsSync(join(dev, d)) ? readdirSync(join(dev, d)).map((r) => join(dev, d, r)) : []))].filter(Boolean);
const repo = repos.find((r) => existsSync(join(r, 'node_modules/playwright/package.json')));
if (!repo) { console.error('找不到装了 playwright 的仓库：用 PLAYWRIGHT_REPO 指一个'); process.exit(2); }
const { chromium } = createRequire(join(repo, 'package.json'))('playwright');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1640, height: 1000 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('http://film.test/**', (r) => {
    const name = new URL(r.request().url()).pathname.slice(1);
    if (!name) return r.fulfill({ contentType: 'text/html', body: '<body style="margin:0;background:#888"></body>' });
    return existsSync(join(dir, name)) ? r.fulfill({ contentType: 'text/javascript', body: readFileSync(join(dir, name), 'utf8') }) : r.fulfill({ status: 404 });
  });
  await page.goto('http://film.test/');
  const n = await page.evaluate(async (id) => {
    const { createFilm, BEATS } = await import(`/${id}.js`);
    const cell = (w, h, i, t, label) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.cssText = 'margin:3px;vertical-align:top';
      const g = c.getContext('2d'), film = createFilm(g, {}), run = (sec) => { for (let k = 0; k < sec / 0.05; k++) film.step(0.05); };
      if (i) { film.go(i - 1); run(12); }
      film.go(i); run(t); film.paint(w, h);
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#fff'; g.font = '12px sans-serif'; g.fillText(label, 6, 14); document.body.append(c);
    };
    BEATS.forEach((b, i) => { cell(196, 178, i, 1.5, `${i} 中途`); cell(196, 178, i, 12, `${i} ${b.at}`); });
    document.body.append(document.createElement('br'));
    for (const k of [0.1, 0.4, 0.7, 1]) { const i = Math.round((BEATS.length - 1) * k); cell(800, 350, i, 12, `宽屏 ${i}`); }
    return BEATS.length;
  }, id);
  await page.screenshot({ path: out, fullPage: true });
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(`✓ ${id}：${n} 刻 → ${out}`);
} finally { await browser.close(); }
