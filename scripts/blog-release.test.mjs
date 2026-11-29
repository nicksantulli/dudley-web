import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { stageBlogOutputs, verifyBlog } from './blog-release.mjs';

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

test('applying blog build differences preserves unrelated and historical live files', t => {
  const root = mkdtempSync(join(tmpdir(), 'blog-files-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const [before, after, live] = ['before', 'after', 'live'].map(dir => join(root, dir));
  for (const dir of [before, after, live]) mkdirSync(join(dir, 'assets/share'), { recursive: true });
  writeFileSync(join(live, 'assets/share/old.png'), 'historical');
  writeFileSync(join(live, 'assets/share/existing.png'), 'original art');
  for (const dir of [before, after]) writeFileSync(join(dir, 'assets/share/existing.png'), 'new renderer');
  writeFileSync(join(before, 'index.html'), 'old index');
  writeFileSync(join(after, 'index.html'), 'new index');
  writeFileSync(join(live, 'index.html'), 'old index');
  writeFileSync(join(after, 'assets/share/test-post.png'), 'new art');
  stageBlogOutputs(before, after, live, 'test-post');
  assert.equal(readFileSync(join(live, 'index.html'), 'utf8'), 'new index');
  assert.equal(readFileSync(join(live, 'assets/share/test-post.png'), 'utf8'), 'new art');
  assert.equal(readFileSync(join(live, 'assets/share/old.png'), 'utf8'), 'historical');
  assert.equal(readFileSync(join(live, 'assets/share/existing.png'), 'utf8'), 'original art');
  writeFileSync(join(live, 'index.html'), 'independent live change');
  assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /differs from its source/);
  writeFileSync(join(after, 'CNAME'), 'different-site.invalid');
  assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /outside the article/);
});

test('a new article preserves regrouped live styles while updating the related link', t => {
  const root = mkdtempSync(join(tmpdir(), 'blog-css-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const [before, after, live] = ['before', 'after', 'live'].map(n => join(root, n));
  for (const dir of [before, after, live]) mkdirSync(dir);
  const sourceStyles = '<style>.a[data-astro-cid-top]{color:red}.b[data-astro-cid-bottom]{color:blue}</style>';
  const liveStyles = '<style>.b[data-astro-cid-bottom]{color:blue}</style>\n<style>.a[data-astro-cid-top]{color:red}</style>';
  const page = (styles, link) => '<head>' + styles + '</head><body><main data-astro-cid-top>' + link + '</main><footer data-astro-cid-bottom></footer></body>';
  const put = (dir, contents) => writeFileSync(join(dir, 'index.html'), contents);
  put(before, page(sourceStyles, 'old'));
  put(after, page(sourceStyles, 'new'));
  put(live, page(liveStyles, 'old'));
  stageBlogOutputs(before, after, live, 'test-post');
  assert.equal(readFileSync(join(live, 'index.html'), 'utf8'), page(liveStyles, 'new'));
  put(live, page(liveStyles.replace('red', 'green'), 'old'));
  assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /stylesheet/);
  put(live, page(liveStyles, 'independent content change'));
  assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /differs from its source/);

  for (const [first, second] of [
    ['p{color:red}', 'p{color:blue}'],
    ['@layer layout;', '@layer theme;'],
    ['p[data-astro-cid-top]{color:red}', 'p[data-astro-cid-top]{color:blue}'],
  ]) {
    const source = '<style>' + first + second + '</style>';
    const reordered = '<style>' + second + first + '</style>';
    put(before, page(source, 'old'));
    put(after, page(source, 'new'));
    put(live, page(reordered, 'old'));
    assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /stylesheet/);
    put(after, page(reordered, 'new'));
    put(live, page(source, 'old'));
    assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /stylesheet/);
  }
  const overlapping = (styles, link) => page(styles, link).replace('<main data-astro-cid-top>', '<main data-astro-cid-top data-astro-cid-bottom>');
  put(before, overlapping(sourceStyles, 'old'));
  put(after, overlapping(sourceStyles, 'new'));
  put(live, overlapping(liveStyles, 'old'));
  assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /stylesheet/);

  const divider = '<link rel="stylesheet" href="/existing.css">';
  const separated = liveStyles.replace('\n', divider);
  put(before, page(separated, 'old'));
  put(after, page(separated, 'new'));
  put(live, page(separated.split(divider).reverse().join(divider), 'old'));
  assert.throws(() => stageBlogOutputs(before, after, live, 'test-post'), /stylesheet/);

});
