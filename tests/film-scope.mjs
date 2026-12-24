// 画面的逐刻检查要查哪些章。一千多章全查在 CI（4 核）上要十几分钟，而一个 PR 通常只动几章。
// 给了基准（环境变量 FILM_BASE，一个 git 提交）就只查：相对基准改过的画面文件，加上直接或间接 import 了它们的章。
// 没给基准（本机 npm test、手动触发的 verify）、读不到 git、或检查本身改了，就全查。
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DIR = 'src/story-film/';
const ALL_IF = ['tests/film-worker.mjs', 'tests/film-scope.mjs', 'tests/site.test.mjs'];

/** changed: 相对仓库根的路径；imports: { 文件名: [它 import 的同目录文件名] }；ids: 全部画面的键。返回要查的键 */
export function scopeFilms(ids, changed, imports) {
  if (changed.some((f) => ALL_IF.includes(f))) return ids;
  const hit = new Set(changed.filter((f) => f.startsWith(DIR)).map((f) => f.slice(DIR.length)));
  for (let grew = true; grew; ) {
    grew = false;
    for (const [f, deps] of Object.entries(imports)) if (!hit.has(f) && deps.some((d) => hit.has(d))) { hit.add(f); grew = true; }
  }
  return ids.filter((id) => hit.has(`${id}.js`));
}

export function filmsToCheck(ids, base = process.env.FILM_BASE) {
  if (!base) return ids;
  const root = fileURLToPath(new URL('..', import.meta.url));
  let changed;
  try {
    changed = execFileSync('git', ['diff', '--name-only', base, 'HEAD'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean);
  } catch { return ids; }
  const imports = {};
  for (const f of readdirSync(new URL(`../${DIR}`, import.meta.url))) {
    if (f.endsWith('.js')) imports[f] = [...readFileSync(new URL(`../${DIR}${f}`, import.meta.url), 'utf8').matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]);
  }
  return scopeFilms(ids, changed, imports);
}
