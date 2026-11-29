import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { verifyBlog } from './blog-release.mjs';

test('release requires one new article on merged main since the deployed source', t => {
  const root = mkdtempSync(join(tmpdir(), 'dudley-blog-release-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const repo = join(root, 'source');
  const remote = join(root, 'remote.git');
  const script = fileURLToPath(new URL('blog-release.mjs', import.meta.url));
  const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const check = () => execFileSync(process.execPath, [script, 'check', 'test-post'], { cwd: repo, encoding: 'utf8', stdio: 'pipe' });
  mkdirSync(repo);
  git('init', '--bare', remote);
  git('init', '-b', 'main');
  git('config', 'user.name', 'Fixture');
  git('config', 'user.email', 'fixture@example.invalid');
  git('config', 'commit.gpgsign', 'false');
  git('remote', 'add', 'origin', remote);
  git('commit', '-m', 'initial', '--allow-empty');
  const base = git('rev-parse', '--short', 'HEAD');
  git('switch', '-c', 'gh-pages');
  git('commit', '-m', 'deploy: build from ' + base, '--allow-empty');
  git('push', 'origin', 'gh-pages');
  git('switch', 'main');
  mkdirSync(join(repo, 'src/content/blog'), { recursive: true });
  writeFileSync(join(repo, 'src/content/blog/test-post.md'), 'fixture');
  git('add', '.');
  git('commit', '-m', 'one article');
  git('push', 'origin', 'main');
  assert.match(check(), /passed/);
  writeFileSync(join(repo, 'contact.html'), 'unrelated');
  assert.throws(check, /clean checkout/);
  git('add', '.');
  git('commit', '-m', 'unrelated site change');
  assert.throws(check, /current merged source/);
  git('push', 'origin', 'main');
  assert.throws(check, /only the newly approved article/);
});

test('public verification requires the article, index link and RSS entry', async () => {
  const article = 'https://dudleyapps.com/blog/test-post/';
  const pages = new Map([
    [article, '<link rel="canonical" href="' + article + '">'],
    ['https://dudleyapps.com/blog/', '<a href="/blog/test-post/">Article</a>'],
    ['https://dudleyapps.com/blog/rss.xml', '<item><link>' + article + '</link></item>'],
  ]);
  const read = async url => new Response(pages.get(url) ?? '', { status: pages.has(url) ? 200 : 404 });
  assert.equal(await verifyBlog('test-post', read), article);
  for (const [url, value] of pages) {
    pages.set(url, 'old content');
    await assert.rejects(verifyBlog('test-post', read), /not confirmed/);
    pages.set(url, value);
  }
});

test('the blog-only flag never falls back to a full deploy for an empty slug', () => {
  const deploy = fileURLToPath(new URL('deploy-gh-pages.mjs', import.meta.url));
  assert.throws(() => execFileSync(process.execPath, [deploy, '--blog-only', ''], {
    cwd: tmpdir(), stdio: 'pipe',
  }), /Expected --blog-only followed by the article slug/);
});
