import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trimEnd();

function validateSlug(slug) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? '')) {
    throw new Error('Supply one lowercase article slug, such as how-app-storage-works.');
  }
}

export function checkBlogRelease(slug) {
  validateSlug(slug);
  if (git('status', '--porcelain', '--untracked-files=all')) {
    throw new Error('Use a fresh, clean checkout of the merged site.');
  }
  git('fetch', 'origin', 'refs/heads/main:refs/remotes/origin/main',
    'refs/heads/gh-pages:refs/remotes/origin/gh-pages');
  if (git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) {
    throw new Error('Only the current merged source can be published.');
  }
  const pages = git('rev-parse', 'origin/gh-pages');
  const lastBuild = /^deploy: build from ([0-9a-f]{7,40})$/.exec(git('show', '-s', '--format=%s', pages));
  if (!lastBuild) throw new Error('The live build has no source revision. Check its provenance before deploying.');
  const base = git('rev-parse', '--verify', lastBuild[1] + '^{commit}');
  git('merge-base', '--is-ancestor', base, 'HEAD');
  const changes = git('diff', '--no-renames', '--name-status', base, 'HEAD');
  if (changes !== 'A\tsrc/content/blog/' + slug + '.md') {
    throw new Error('The changes since the live build must contain only the newly approved article.');
  }
  return pages;
}

export async function verifyBlog(slug, fetchPage = fetch) {
  validateSlug(slug);
  const path = '/blog/' + slug + '/';
  const root = 'https://dudleyapps.com';
  const checks = [
    [path, html => [...html.matchAll(/<link\b[^>]*>/gi)].some(([link]) =>
        /\brel=["']canonical["']/i.test(link) && link.includes('href="' + root + path + '"'))],
    ['/blog/', html => html.includes('href="' + path + '"')],
    ['/blog/rss.xml', xml => xml.includes('<link>' + root + path + '</link>')],
  ];
  for (const [route, check] of checks) {
    const response = await fetchPage(root + route, { redirect: 'error', signal: AbortSignal.timeout(15000) });
    if (!response.ok || !check(await response.text())) {
      throw new Error('Article not confirmed at ' + root + route);
    }
  }
  return root + path;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [mode, slug] = process.argv.slice(2);
  if (mode === 'verify') console.log('Public article, index and RSS verified:', await verifyBlog(slug));
  else if (mode === 'check') console.log('Blog-only source check passed against Pages revision', checkBlogRelease(slug));
  else throw new Error('Use check or verify followed by the article slug.');
}
