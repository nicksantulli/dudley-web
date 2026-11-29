import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import postcss from 'postcss';
import { parse, walkSync } from 'ultrahtml';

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
  return { base, pages };
}

// Only qualified targets with a positive, terminal Astro scope can be disjoint.
// Keep every unsupported selector or at-rule in its original source order.
function requiredScope(node) {
  if (node.type === 'atrule' && node.name === 'media' && node.nodes?.length) {
    const scopes = new Set(node.nodes.map(requiredScope));
    return scopes.size === 1 ? [...scopes][0] : undefined;
  }
  if (node.type !== 'rule' || node.nodes?.some(child => child.type !== 'decl')) return;
  const scopes = node.selectors.map(selector => selector
    .replaceAll(':is(:hover,:focus-visible)', '')
    .match(/(?:^|[ >+~])(?:[a-z][\w-]*)?(?:\.[\w-]+)*\[(data-astro-cid-[a-z0-9]+)\](?:\.[\w-]+|:hover|:focus-visible)*$/i)?.[1]);
  return scopes.every(scope => scope === scopes[0]) ? scopes[0] : undefined;
}

function orderedRules(rules, html) {
  const ordered = rules.map(({ text }) => text);
  if (!rules.length || rules.some(({ scope }) => !scope)) return ordered;
  const scopes = new Set(rules.map(rule => rule.scope));
  if (scopes.size === 1) return ordered;
  let overlap = false;
  walkSync(parse(html), node => {
    if (Object.keys(node.attributes ?? {}).filter(attr => scopes.has(attr)).length > 1) overlap = true;
  });
  if (overlap) return ordered;
  // Every rule in a component stays in its original position relative to peers.
  // Only components whose rules cannot target the same element can exchange slots.
  return [...scopes].sort().map(scope => rules.filter(rule => rule.scope === scope).map(rule => rule.text));
}

// Astro may split, combine, or reorder component sheets between builds. Compare
// the rules in each adjacent group, then keep the deployed cascade in that group.
function inspectPage(bytes) {
  const html = bytes.toString('utf8');
  const groups = [];
  const signatures = [];
  const adjacentSheets = /(?:<style\b[^>]*>[\s\S]*?<\/style>(?:\s*(?=<style\b))?)+/gi;
  const mapHead = replace => html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i,
    head => head.replace(adjacentSheets, replace));
  const comparable = mapHead(group => {
    groups.push(group);
    const rules = [];
    for (const [, attrs, css] of group.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi)) {
      for (const rule of postcss.parse(css).nodes) {
        rules.push({ scope: attrs ? undefined : requiredScope(rule), text: [attrs, rule.toString().trim()] });
      }
    }
    const signature = JSON.stringify(orderedRules(rules, html));
    signatures.push(signature);
    return '<!--article-styles:' + signature + '-->';
  }).replace(/("dateModified":"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)\+00:00"/g, '$1Z"');
  function withStyles(styles) {
    let index = 0;
    return Buffer.from(mapHead(() => styles[index++]));
  }
  return { comparable, signatures, groups, withStyles };
}

// Keep any deployed file that the article did not change, including assets from older builds.
export function stageBlogOutputs(before, after, pages, slug) {
  validateSlug(slug);
  const names = dir => readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath, entry.name).slice(dir.length + 1));
  const old = new Set(names(before));
  for (const path of names(after)) {
    const existed = old.delete(path);
    const candidate = readFileSync(join(after, path));
    const baseline = existed ? readFileSync(join(before, path)) : undefined;
    if (baseline && candidate.equals(baseline)) continue;
    const allowed = path === 'index.html' || path === 'llms.txt' || path === 'sitemap.xml' || path === 'blog/rss.xml' ||
      path === 'assets/share/' + slug + '.png' || /^blog\/.+\.html$/.test(path) ||
      /^sitemap-(?:index|images|\d+)\.xml$/.test(path);
    const destination = join(pages, path);
    if (!allowed) {
      // Unrelated pages can contain random form IDs or machine-rendered images.
      // Keep the live file intact. A genuinely new dependency needs its own release.
      if (!existed && !existsSync(destination)) throw new Error('Unexpected build change outside the article: ' + path);
      continue;
    }
    const live = existsSync(destination) ? readFileSync(destination) : undefined;
    if (live && live.equals(candidate)) continue;
    let output = candidate;
    let sameBaseline = live && baseline && live.equals(baseline);
    if (live && baseline && path.endsWith('.html')) {
      const original = inspectPage(baseline);
      const deployed = inspectPage(live);
      const proposed = inspectPage(candidate);
      if (proposed.comparable === original.comparable || proposed.comparable === deployed.comparable) continue;
      sameBaseline = original.comparable === deployed.comparable;
      if (JSON.stringify(proposed.signatures) !== JSON.stringify(deployed.signatures)) {
        throw new Error('The article would change an existing page stylesheet: ' + path);
      }
      output = proposed.withStyles(deployed.groups);
    }
    if (existed ? !sameBaseline : live) {
      throw new Error('The deployed version differs from its source build: ' + path);
    }
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, output);
  }
  if (old.size) throw new Error('The article would remove existing output: ' + [...old].join(', '));
}

export function stageBlogRelease(base, pagesDirectory, slug) {
  const scratch = mkdtempSync(join(tmpdir(), 'dudley-blog-base-'));
  try {
    // Sitemap dates come from Git history, so an archive produces different output.
    execFileSync('git', ['clone', '--local', '--quiet', '--no-checkout', '.', scratch]);
    execFileSync('git', ['-C', scratch, 'checkout', '--quiet', '--detach', base]);
    symlinkSync(resolve('node_modules'), join(scratch, 'node_modules'), 'dir');
    execFileSync('npm', ['run', 'build'], { cwd: scratch, stdio: 'inherit' });
    stageBlogOutputs(join(scratch, 'dist'), resolve('dist'), resolve(pagesDirectory), slug);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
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
  else if (mode === 'check') console.log('Blog-only source check passed against Pages revision', checkBlogRelease(slug).pages);
  else throw new Error('Use check or verify followed by the article slug.');
}
