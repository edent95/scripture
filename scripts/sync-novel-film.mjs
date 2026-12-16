// 把 App（私人仓库 door-80-app）里画好的「跟着字走的画面」同步到网站：src/film 下的纯 JS 原样拷到 src/novel-film/，
// 只拷网站上已经有的章（NOVEL_CHAPTERS），草稿章不出现在公开站。页面由 src/novel-stage.js 照 App 的做法放：画面固定在上，字在下滑，读到哪演到哪。
// 用法：node scripts/sync-novel-film.mjs [--repo <door-80-app>] [--ref origin/main]
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NOVEL_CHAPTERS } from './novel.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/novel-film');
const opt = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const repo = opt('--repo', join(homedir(), 'Developer/GitHub/door-80-app'));
const ref = opt('--ref', 'origin/main');
const git = (...a) => execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', maxBuffer: 1 << 26 });
if (ref.startsWith('origin/')) git('fetch', '-q');

const published = new Set(NOVEL_CHAPTERS.map((c) => c.no));
const files = git('ls-tree', '-r', '--name-only', ref, 'src/film/').split('\n').filter((f) => {
  const m = f.match(/^src\/film\/(?:ch(\d+)\/)?[^/]+\.js$/);
  return m && (!m[1] || published.has(Number(m[1])));
});
rmSync(OUT, { recursive: true, force: true });
for (const f of files) {
  const to = join(OUT, f.slice('src/film/'.length));
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, `// 从 door-80-app ${f} 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。\n${git('show', `${ref}:${f}`)}`);
}
const commit = git('log', '-1', '--format=%h', ref, '--', 'src/film').trim();
writeFileSync(join(OUT, 'VERSION'), `${commit}\n`);
console.log(`同步了 ${files.length} 个文件（第 ${[...published].filter((n) => files.some((f) => f.includes(`/ch${n}/`))).join('、')} 章有画面），App 提交 ${commit}`);
