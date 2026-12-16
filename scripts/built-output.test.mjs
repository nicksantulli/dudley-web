/**
 * Built-output regression tests for dudley-web.
 *
 * Run via `npm test` (which first runs `npm run build`):
 *   npm test
 *
 * Or after a manual build:
 *   node --test scripts/built-output.test.mjs
 *
 * Checks:
 *   1.  No bare first-party App Store links in HTML pages.
 *   2a. No duplicate placement tokens (ct) on the same page.
 *   2b. No static ct used on pages outside its registered path pattern.
 *   3.  No ppid parameter on any App Store link.
 *   4.  The app catalog keeps the approved order of live apps.
 *   5.  No "no paywall" language in built HTML.
 *   6.  No "36 lessons" Beat the Dealer promises in built HTML.
 *   7.  Site footers link to the confirmed studio social profiles.
 *   8.  Archetype pages: any retained App Store CTA must carry pt+ct+mt.
 *   9.  sitemap-index.xml references page sitemap and image sitemap.
 *   10. sitemap-images.xml is well-formed.
 *   11. Every App Store ct in built output is a registered token (static or
 *       matching a registered blog-token pattern); unregistered/improvised
 *       tokens are a hard failure.
 *   11b. Blog-dynamic tokens only on /blog/<slug>/ with exact slug+app token
 *       (checked on every HTML page; non-blog placement is a hard failure).
 *   12. Every App Store href pairs its ct with the correct Apple app ID
 *       (e.g. tabletalk-web-home on a VibeRater URL must fail).
 *   13. llms.txt App Store links: registered token, correct app ID, pt/mt,
 *       no ppid.
 *   14. No em dashes in visible text, titles, meta/OG tags, aria-labels,
 *       JSON-LD, RSS, or llms.txt.
 *   15. No word fused to an inline link or emphasis tag (lost space).
 *   16. Every BreadcrumbList item URL resolves to a built page.
 *   17. The retired /blog/tags/vibe-rater/ tag page redirects to viberater.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  FIRST_PARTY_APP_IDS,
  resolveTokenDefinition,
  isTemplateClassToken,
  validateBlogDynamicTokenPlacement,
} from '../src/lib/campaignLinks.mjs';
import {
  QUESTION_PAGES,
  QUESTIONS_INDEX_PATH,
  MIN_QUESTIONS_PER_PAGE,
  MAX_PAID_CARDS_PER_PAGE,
  TABLE_TALK_APP_ID,
  isPaidCard,
  questionPageStoreUrl,
  questionPageTokenDefinition,
} from '../src/lib/questionPages.mjs';
import { resolveCompareToken } from '../src/lib/tableTalkComparisons.mjs';
import samePagePairs from '../src/lib/samePagePairs.json' with { type: 'json' };

const DIST = resolve(new URL('.', import.meta.url).pathname, '../dist');

// The question pages keep their campaign names beside their page data in
// src/lib/questionPages.mjs, one name per page. They are looked up there when
// the main registry does not know a name, and then get every check a
// registered name gets: known name, right app, right page, one page only.
// The Table Talk comparison pages do the same from src/lib/tableTalkComparisons.mjs.
const resolveToken = (ct) => resolveTokenDefinition(ct) ?? questionPageTokenDefinition(ct) ?? resolveCompareToken(ct);

if (!existsSync(DIST)) {
  console.error('dist/ not found — run `npm run build` before this test.');
  process.exit(1);
}

// ── Helpers ────────────────────────────────────────────────────────────────

/** Walk dist/ and return all .html file paths. */
function* walkHtml(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walkHtml(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) yield full;
  }
}

/** Extract all href="…apps.apple.com…" anchor values from HTML (decoded). */
function extractAppStoreHrefs(html) {
  const re = /href="(https:\/\/apps\.apple\.com[^"]*)"/g;
  const results = [];
  let m;
  while ((m = re.exec(html)) !== null) results.push(decodeEntities(m[1]));
  return results;
}

/** Extract all apps.apple.com URLs from plain text (e.g. llms.txt). */
function extractAppStoreUrlsFromText(text) {
  const re = /https:\/\/apps\.apple\.com[^\s)>"]*/g;
  return [...text.matchAll(re)].map((m) => decodeEntities(m[0]));
}

/** Decode HTML entities so URLs are comparable. */
function decodeEntities(url) {
  return url.replace(/&#x26;/g, '&').replace(/&amp;/g, '&');
}

/** Return true if url carries all three required attribution params. */
function isTagged(url) {
  try {
    const u = new URL(url);
    return (
      u.searchParams.get('pt') === '128970277' &&
      !!u.searchParams.get('ct') &&
      u.searchParams.get('mt') === '8'
    );
  } catch { return false; }
}

/** Return true if url is a link to one of our own apps (by App Store id). */
function isFirstParty(url) {
  return FIRST_PARTY_APP_IDS.some((id) => url.includes(`id${id}`));
}

/** Extract the App Store app ID from a URL (handles /app/id<id> and /app/<slug>/id<id>). */
function extractAppId(url) {
  const m = url.match(/\/id(\d{10,})/);
  return m ? m[1] : null;
}

/**
 * Resolve a ct to its registered appId.
 * Returns { appId, isGlob, pathPattern } or null if completely unrecognised.
 *
 * Static tokens: looked up directly in CT_TO_APP_ID.
 * Blog tokens: matched against BLOG_TOKEN_PATTERNS.
 */
// Return true if a built page path matches a registered path pattern.
// Built paths are like /archetypes/main-character/index.html — we strip
// 'index.html' to get the logical path for matching.
// Patterns ending in '*/' are globs matching any single segment below the prefix:
//   '/foo/'          → exact match
//   '/archetypes/*/' → any page under /archetypes/
//   '/blog/*/'       → any page under /blog/
function pathMatchesPattern(pagePath, pattern) {
  // Normalise: /foo/index.html → /foo/  and  /index.html → /
  const logical = pagePath.replace(/index\.html$/, '').replace(/\/$/, '') + '/';
  const logicalNorm = logical === '//' ? '/' : logical;

  if (!pattern.includes('*')) return logicalNorm === pattern;
  const prefix = pattern.replace('*/', '');
  return logicalNorm.startsWith(prefix);
}

// ── Collect all pages once ─────────────────────────────────────────────────

const pages = [...walkHtml(DIST)].map((path) => ({
  path,
  html: readFileSync(path, 'utf-8'),
  rel: path.replace(DIST, ''),
}));

// ── Test 1: No bare first-party App Store links ────────────────────────────

test('no bare first-party App Store links in built output', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    for (const href of extractAppStoreHrefs(html)) {
      if (isFirstParty(href) && !isTagged(href)) {
        failures.push(`${rel} → ${href}`);
      }
    }
  }
  assert.deepEqual(failures, [], `Bare (untagged) first-party App Store links found:\n${failures.join('\n')}`);
});

// ── Test 2a: No duplicate placement tokens on the same page ───────────────

test('no duplicate placement tokens (ct) on the same page', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    const hrefs = [...new Set(extractAppStoreHrefs(html))];
    const cts = hrefs.map((href) => { try { return new URL(href).searchParams.get('ct'); } catch { return null; } }).filter(Boolean);
    const seen = new Set();
    for (const ct of cts) {
      if (seen.has(ct)) failures.push(`${rel} → duplicate ct="${ct}"`);
      seen.add(ct);
    }
  }
  assert.deepEqual(failures, [], `Duplicate placement tokens on same page:\n${failures.join('\n')}`);
});

// ── Test 2b: Every static ct used only on pages matching its registered path ─
// Tokens registered with a glob path (e.g. /archetypes/*/) may appear on any
// page matching that glob — that is the intentional design for template-class
// tokens. What must not happen is a token appearing on a page outside its
// registered pattern.

test('every ct used only on pages matching its registered path pattern', () => {
  const failures = [];
  // Build ct → Set<rel> across all pages
  const ctToPages = new Map();
  for (const { html, rel } of pages) {
    for (const href of [...new Set(extractAppStoreHrefs(html))]) {
      try {
        const ct = new URL(href).searchParams.get('ct');
        if (!ct) continue;
        if (!ctToPages.has(ct)) ctToPages.set(ct, new Set());
        ctToPages.get(ct).add(rel);
      } catch { /* skip malformed */ }
    }
  }

  for (const [ct, usedOnPages] of ctToPages) {
    const resolved = resolveToken(ct);
    if (!resolved) continue; // unregistered — caught by test 11
    if (resolved.kind !== 'static') continue;
    const pathPattern = resolved.path;
    for (const pagePath of usedOnPages) {
      if (!pathMatchesPattern(pagePath, pathPattern)) {
        failures.push(`ct="${ct}" (registered for "${pathPattern}") found on ${pagePath}`);
      }
    }
  }
  assert.deepEqual(failures, [], `Token used outside registered path pattern:\n${failures.join('\n')}`);
});

// ── Test 2c: Non-template ct appears on only one logical path ───────────────
// Non-template tokens are path-unique. The only tokens permitted across many
// pages are explicit template-class tokens exported by campaignLinks.mjs.
test('non-template campaign tokens appear on only one logical path', () => {
  const ctToLogicalPaths = new Map();
  for (const { html, rel } of pages) {
    const logical = rel.replace(/index\.html$/, '') || '/';
    for (const href of [...new Set(extractAppStoreHrefs(html))]) {
      try {
        const ct = new URL(href).searchParams.get('ct');
        if (!ct) continue;
        if (!ctToLogicalPaths.has(ct)) ctToLogicalPaths.set(ct, new Set());
        ctToLogicalPaths.get(ct).add(logical);
      } catch { /* skip malformed */ }
    }
  }
  const llmsPath = join(DIST, 'llms.txt');
  if (existsSync(llmsPath)) {
    const txt = readFileSync(llmsPath, 'utf-8');
    for (const url of [...new Set(extractAppStoreUrlsFromText(txt))]) {
      try {
        const ct = new URL(url).searchParams.get('ct');
        if (!ct) continue;
        if (!ctToLogicalPaths.has(ct)) ctToLogicalPaths.set(ct, new Set());
        ctToLogicalPaths.get(ct).add('/llms.txt');
      } catch { /* skip malformed */ }
    }
  }

  const failures = [];
  for (const [ct, paths] of ctToLogicalPaths) {
    if (isTemplateClassToken(ct)) continue;
    if (paths.size > 1) {
      failures.push(`ct="${ct}" used on multiple logical paths: ${[...paths].join(', ')}`);
    }
  }
  assert.deepEqual(failures, [], `Non-template ct reused across paths:\n${failures.join('\n')}`);
});

// ── Test 3: No ppid on any App Store link ─────────────────────────────────

test('no ppid parameter on any App Store link', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    for (const href of extractAppStoreHrefs(html)) {
      try {
        if (new URL(href).searchParams.has('ppid')) failures.push(`${rel} → ${href}`);
      } catch { /* skip */ }
    }
  }
  assert.deepEqual(failures, [], `Unexpected ppid on App Store links:\n${failures.join('\n')}`);
});

// ── Test 4: Approved live-app order in the catalog ──────────────────────

const APPROVED_LIVE_ORDER = [
  'table-talk',
  'econbyte',
  'last-human',
  'packed-yet',
  'monetary-policy-independence-day',
  'vibe-rater',
];

const UNRELEASED = /ActionCard|action-card|ReplyGate|reply-gate|SendBrake|send-brake|Beat the Dealer|beat-the-dealer|Coming soon|On deck|waitlist\.dudleyapps\.com/i;

test('catalog apps stay in the approved order', () => {
  const catalog = pages.find((p) => p.rel === '/apps/index.html')?.html ?? '';
  assert.match(catalog, /id="apps" class="poster-wall"/);
  const slugs = [...catalog.matchAll(/data-app="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(slugs, APPROVED_LIVE_ORDER);
  assert.match(catalog, /href="https:\/\/apps\.apple\.com\/us\/app\/viberater-social\/id6780704282\?pt=128970277&amp;ct=vr-web-home-aug26-v1&amp;mt=8"/);
  assert.doesNotMatch(catalog, UNRELEASED);
  assert.doesNotMatch(pages.find((p) => p.rel === '/index.html').html, UNRELEASED);
});

test('VibeRater is listed and unreleased apps stay off the shared app lists', () => {
  const about = pages.find((p) => p.rel === '/about/index.html')?.html ?? '';
  const aboutApps = about.match(/<ul class="about-apps"[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '';
  assert.deepEqual(
    [...aboutApps.matchAll(/\/apps\/([^/]+)\//g)].map((match) => match[1]),
    APPROVED_LIVE_ORDER,
  );
  assert.doesNotMatch(about, UNRELEASED);

  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  const catalog = llms.split('## Maintained Blog Topics')[0];
  assert.doesNotMatch(llms, UNRELEASED);
  assert.doesNotMatch(llms, /## Archetypes|\/archetypes\//);
  assert.match(catalog, /\[VibeRater Social\]\(https:\/\/dudleyapps\.com\/apps\/vibe-rater\/\)/);
  assert.match(catalog, /https:\/\/apps\.apple\.com\/us\/app\/viberater-social\/id6780704282\?pt=128970277&ct=vr-web-llms-sep26-v1&mt=8/);
  let cursor = -1;
  for (const name of [
    'Table Talk: Conversation Cards',
    'EconByte: Daily Economics',
    'Last Human: Dodge the Bots',
    'Packed Yet? Trip Checklist',
    'Powell Prowl: Rate Chase',
    'VibeRater Social',
  ]) {
    const at = catalog.indexOf(name);
    assert.ok(at > cursor, `${name} is missing from the llms.txt live catalog`);
    cursor = at;
  }

  const contact = pages.find((p) => p.rel === '/contact/index.html')?.html ?? '';
  assert.match(contact, /<option value="vibe-rater"/);
  assert.doesNotMatch(contact, UNRELEASED);
  assert.doesNotMatch(contact, /Where&#39;s This House|dude-wheres-this-house/);
});

// ── Test 5: No "no paywall" language ──────────────────────────────────────

test('no "no paywall" language in built HTML output', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    if (/no paywall/i.test(html)) failures.push(rel);
  }
  assert.deepEqual(failures, [], `"no paywall" found in:\n${failures.join('\n')}`);
});

// ── Test 6: No "36 lessons" Beat the Dealer promises ─────────────────────

test('no "36 lessons" Beat the Dealer promises in built HTML', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    if (/36 lessons/i.test(html)) failures.push(rel);
  }
  assert.deepEqual(failures, [], `"36 lessons" found in:\n${failures.join('\n')}`);
});

// ── Test 7: Studio profiles on pages with the shared footer ──────────────────

test('site footers link to the confirmed studio social profiles', () => {
  const studioProfiles = [
    'https://www.tiktok.com/@dudleyappdev',
    'https://www.instagram.com/dudleyappdev/',
    'https://x.com/DudleyAppDev',
  ];
  const withFooter = pages.filter(({ html }) => html.includes('<footer class="site"'));
  assert.ok(withFooter.length > 0, 'The built site includes its shared footer');
  for (const { html, rel } of withFooter) {
    const footer = html.match(/<footer class="site"[\s\S]*?<\/footer>/)[0];
    for (const url of studioProfiles) {
      assert.ok(footer.includes(`href="${url}"`), `Missing ${url} on ${rel}`);
    }
    assert.ok(!footer.includes('tiktok.com/@dudley_apps'), `Retired TikTok handle on ${rel}`);
  }
});

// ── Test 8: Archetype page App Store CTAs are tagged ──────────────────────
// Archetype pages retain their existing VibeRater CTA with token
// vr-web-archetype-aug26-v1. This test verifies the CTA is correctly tagged
// (pt + ct + mt=8) and catches any future regression where a bare link is
// introduced on these pages.

test('archetype page App Store links are all tagged (pt+ct+mt)', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    if (!rel.startsWith('/archetypes/')) continue;
    for (const href of extractAppStoreHrefs(html)) {
      if (isFirstParty(href) && !isTagged(href)) failures.push(`${rel} → ${href}`);
    }
  }
  assert.deepEqual(failures, [], `Untagged App Store links on archetype pages:\n${failures.join('\n')}`);
});

// ── Test 9: sitemap-index.xml integrity ───────────────────────────────────

test('sitemap-index.xml references page sitemap and image sitemap', () => {
  const indexPath = join(DIST, 'sitemap-index.xml');
  assert.ok(existsSync(indexPath), 'dist/sitemap-index.xml does not exist');
  const idx = readFileSync(indexPath, 'utf-8');
  assert.ok(idx.includes('<sitemapindex') && idx.includes('</sitemapindex>'), 'not a valid sitemapindex document');
  assert.ok(idx.includes('sitemap-0.xml') || idx.includes('/sitemap-'), 'does not reference a page sitemap');
  assert.ok(idx.includes('sitemap-images.xml'), 'does not reference sitemap-images.xml (postbuild may have failed)');
});

// ── Test 10: sitemap-images.xml integrity ────────────────────────────────

test('sitemap-images.xml exists and is well-formed', () => {
  const imgPath = join(DIST, 'sitemap-images.xml');
  assert.ok(existsSync(imgPath), 'dist/sitemap-images.xml does not exist');
  const xml = readFileSync(imgPath, 'utf-8');
  assert.ok(xml.includes('<urlset') && xml.includes('</urlset>'), 'not a valid urlset document');
  assert.ok(xml.includes('image:image'), 'contains no image entries');
});

// ── Test 11: Every ct in built output is a registered token ──────────────
// No improvised or unregistered tokens are permitted. A ct must either be
// in ALL_REGISTERED_TOKENS (static registry) or match a registered blog-token
// pattern (per-post generators). Any other value is a hard failure.

test('every App Store ct in built output is a registered token', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    for (const href of [...new Set(extractAppStoreHrefs(html))]) {
      try {
        const ct = new URL(href).searchParams.get('ct');
        if (!ct) continue;
        if (resolveToken(ct) === null) {
          failures.push(`${rel} → unregistered ct="${ct}": ${href}`);
        }
      } catch { /* skip malformed */ }
    }
  }
  assert.deepEqual(failures, [], `Unregistered/improvised campaign tokens found:\n${failures.join('\n')}`);
});

// ── Test 11b: Blog-dynamic tokens only on /blog/<slug>/ with exact slug token ─
// Every first-party App Store href is checked. A regex-shaped blog-dynamic token
// on / or /apps/.../ must hard-fail even when appId matches the pattern rule.
test('blog-dynamic tokens only on /blog/<slug>/ with exact slug+app token', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    const logicalPath = rel.replace(/index\.html$/, '') || '/';
    for (const href of [...new Set(extractAppStoreHrefs(html))]) {
      if (!isFirstParty(href)) continue;
      const appId = extractAppId(href);
      if (!appId) continue;
      try {
        const ct = new URL(href).searchParams.get('ct');
        if (!ct) continue;
        const result = validateBlogDynamicTokenPlacement(ct, logicalPath, appId);
        if (!result.ok) failures.push(`${rel} → ${result.reason}`);
      } catch { /* skip malformed */ }
    }
  }
  assert.deepEqual(failures, [], `Blog-dynamic token placement failures:\n${failures.join('\n')}`);
});

// ── Test 12: Every ct paired with correct Apple app ID ───────────────────
// e.g. tabletalk-web-home on a VibeRater URL must fail.

test('every App Store ct is paired with the correct app ID', () => {
  const failures = [];
  for (const { html, rel } of pages) {
    for (const href of [...new Set(extractAppStoreHrefs(html))]) {
      try {
        const u = new URL(href);
        const ct = u.searchParams.get('ct');
        if (!ct) continue;
        const resolved = resolveToken(ct);
        if (!resolved) continue; // caught by test 11
        const hrefAppId = extractAppId(href);
        if (hrefAppId && resolved.appId !== hrefAppId) {
          failures.push(`${rel} → ct="${ct}" registered for app ${resolved.appId} but href targets app ${hrefAppId}: ${href}`);
        }
      } catch { /* skip malformed */ }
    }
  }
  assert.deepEqual(failures, [], `ct/appId mismatch:\n${failures.join('\n')}`);
});

// ── Test 13: llms.txt App Store links ────────────────────────────────────
// Machine-readable output must also carry registered tokens, correct app IDs,
// pt=128970277, mt=8, and no ppid.

const UNPUBLISHED_PATHS = [
  '/blog/fed-opinion-vibe/',
  '/blog/gorpcore-prophet-won/',
  '/blog/phone-case-vibe/',
  '/blog/npc-defense/',
  '/blog/quiet-luxury-2026/',
  '/blog/what-does-aura-mean-in-slang/',
  '/blog/what-is-a-vibe-check/',
  '/blog/how-to-do-a-vibe-check-in-a-group-chat/',
  '/blog/are-aura-apps-real/',
  '/blog/photo-rating-apps-2026/',
  '/blog/best-satirical-ios-games/',
  '/blog/topics/internet-culture/',
  '/privacy/claimdesk/',
  '/privacy/taxshelf/',
];

const GUIDE_REDIRECTS = {
  '/blog/thanksgiving-dinner-conversation/': '/apps/table-talk/',
  '/blog/thanksgiving-games/': '/apps/table-talk/',
  '/blog/openers-not-interviews/': '/apps/table-talk/',
  '/blog/would-you-rather-table/': '/apps/table-talk/',
  '/blog/phone-in-the-middle/': '/apps/table-talk/',
  '/blog/why-are-prices-still-high-if-inflation-is-down/': '/apps/econbyte/',
};

test('unpublished posts, the Internet Culture hub, and unreleased app policies are not built', () => {
  for (const path of UNPUBLISHED_PATHS) {
    assert.ok(!existsSync(join(DIST, path, 'index.html')), `${path} should 404`);
  }
});

test('moved app guides redirect to their app pages', () => {
  for (const [from, to] of Object.entries(GUIDE_REDIRECTS)) {
    const page = pages.find((p) => p.rel === `${from}index.html`);
    assert.ok(page, `${from} redirect stub missing`);
    assert.ok(page.html.includes(`<meta http-equiv="refresh" content="0; url=${to}">`), `${from} does not redirect to ${to}`);
  }
});

test('no built page, feed, sitemap, or llms.txt references a removed or moved URL', () => {
  const retired = [...UNPUBLISHED_PATHS, ...Object.keys(GUIDE_REDIRECTS)];
  const surfaces = pages
    .filter((p) => !Object.keys(GUIDE_REDIRECTS).some((from) => p.rel === `${from}index.html`))
    .map((p) => [p.rel, p.html]);
  for (const file of ['blog/rss.xml', 'llms.txt', 'sitemap-0.xml', 'sitemap-images.xml']) {
    surfaces.push([`/${file}`, readFileSync(join(DIST, file), 'utf-8')]);
  }
  const failures = [];
  for (const [rel, text] of surfaces) {
    for (const path of retired) {
      if (text.includes(`"${path}"`) || text.includes(`dudleyapps.com${path}`)) failures.push(`${rel} -> ${path}`);
    }
  }
  assert.deepEqual(failures, [], `References to retired URLs:\n${failures.join('\n')}`);
});

test('llms.txt App Store links are tagged, registered, and correctly paired', () => {
  const llmsPath = join(DIST, 'llms.txt');
  assert.ok(existsSync(llmsPath), 'dist/llms.txt does not exist');
  const text = readFileSync(llmsPath, 'utf-8');
  const failures = [];

  for (const url of extractAppStoreUrlsFromText(text)) {
    if (!isFirstParty(url)) continue;

    if (!isTagged(url)) {
      failures.push(`llms.txt → bare (untagged): ${url}`);
      continue;
    }

    let ct, u;
    try { u = new URL(url); ct = u.searchParams.get('ct'); } catch { continue; }

    if (u.searchParams.has('ppid')) {
      failures.push(`llms.txt → ppid on: ${url}`);
    }

    const resolved = resolveToken(ct);
    if (!resolved) {
      failures.push(`llms.txt → unregistered ct="${ct}": ${url}`);
      continue;
    }

    const hrefAppId = extractAppId(url);
    if (hrefAppId && resolved.appId !== hrefAppId) {
      failures.push(`llms.txt → ct="${ct}" registered for app ${resolved.appId} but targets app ${hrefAppId}: ${url}`);
    }
  }

  assert.deepEqual(failures, [], `llms.txt attribution failures:\n${failures.join('\n')}`);
});

test('Last Human renders as a live 100-floor App Store release across launch surfaces', () => {
  const catalog = pages.find((p) => p.rel === '/apps/index.html');
  const appPage = pages.find((p) => p.rel === '/apps/last-human/index.html');
  const llmsPath = join(DIST, 'llms.txt');

  assert.ok(catalog, 'dist/apps/index.html not found');
  assert.ok(appPage, 'dist/apps/last-human/index.html not found');
  assert.ok(existsSync(llmsPath), 'dist/llms.txt does not exist');

  const catalogUrl = 'https://apps.apple.com/us/app/last-human-dodge-the-bots/id6808782611?pt=128970277&ct=lh-web-card-sep26-v1&mt=8';
  const appUrl = 'https://apps.apple.com/us/app/last-human-dodge-the-bots/id6808782611?pt=128970277&ct=lh-web-app-sep26-v1&mt=8';
  const llmsUrl = 'https://apps.apple.com/us/app/last-human-dodge-the-bots/id6808782611?pt=128970277&ct=lh-web-llms-sep26-v1&mt=8';
  const llms = readFileSync(llmsPath, 'utf-8');

  assert.ok(extractAppStoreHrefs(catalog.html).includes(catalogUrl), 'app catalog is missing the Last Human App Store CTA');
  assert.ok(appPage.html.includes('Live on the App Store'), 'Last Human app page is not marked live');
  assert.ok(extractAppStoreHrefs(appPage.html).includes(appUrl), 'Last Human app page is missing its attributed App Store CTA');
  assert.match(appPage.html, /100 floors/i);
  assert.doesNotMatch(appPage.html, /10 levels/i);
  assert.ok(llms.includes(llmsUrl), 'llms.txt is missing the attributed Last Human App Store link');
  assert.match(llms, /Last Human[^\n]+Live on the App Store/i);
  assert.doesNotMatch(llms, /Last Human[^\n]+Coming soon/i);
});

// ── Copy hygiene ───────────────────────────────────────────────────────────

const EM_DASH = '\u2014';

function decodeText(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&mdash;/g, EM_DASH)
    .replace(/&amp;/g, '&');
}

/** Visible text, JSON-LD, and human-readable attributes; non-JSON scripts, styles, and comments dropped. */
function readableSurface(html) {
  const attrs = [...html.matchAll(/\b(?:content|aria-label|alt|title|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const body = html
    .replace(/<script\b(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/<style\b[\s\S]*?<\/style>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ');
  return decodeText(`${body} ${attrs.join(' ')}`);
}

test('no em dashes in rendered copy, metadata, RSS, or llms.txt', () => {
  const failures = [];
  for (const page of pages) {
    const surface = readableSurface(page.html);
    const at = surface.indexOf(EM_DASH);
    if (at !== -1) failures.push(`${page.rel}: …${surface.slice(Math.max(0, at - 60), at + 20).replace(/\s+/g, ' ')}…`);
  }
  for (const file of ['blog/rss.xml', 'llms.txt']) {
    const text = decodeText(readFileSync(join(DIST, file), 'utf-8'));
    if (text.includes(EM_DASH)) failures.push(`/${file}`);
  }
  assert.deepEqual(failures, [], `Em dashes found:\n${failures.join('\n')}`);
});

test('no words fused to inline links or emphasis', () => {
  const failures = [];
  const fused = /[A-Za-z0-9.,;:](?=<(?:a|strong|em|code|b)\b)|<\/(?:a|strong|em|code|b)>(?=[A-Za-z0-9])/g;
  for (const page of pages) {
    const html = page.html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/g, '');
    for (const m of html.matchAll(fused)) {
      failures.push(`${page.rel}: ${html.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ')}`);
    }
  }
  assert.deepEqual(failures, [], `Missing spaces around inline tags:\n${failures.join('\n')}`);
});

test('every breadcrumb JSON-LD item resolves to a built page', () => {
  const failures = [];
  for (const page of pages) {
    for (const [, json] of page.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const blocks = [JSON.parse(json)].flat();
      for (const block of blocks) {
        if (block['@type'] !== 'BreadcrumbList') continue;
        for (const item of block.itemListElement) {
          const { pathname } = new URL(item.item);
          if (!existsSync(join(DIST, pathname, 'index.html'))) failures.push(`${page.rel}: ${item.name} -> ${pathname}`);
        }
      }
    }
  }
  assert.deepEqual(failures, [], `Breadcrumb items without a page:\n${failures.join('\n')}`);
});

test('the retired vibe-rater tag page redirects to the viberater tag', () => {
  const page = pages.find((p) => p.rel === '/blog/tags/vibe-rater/index.html');
  assert.ok(page, 'dist/blog/tags/vibe-rater/index.html not found');
  assert.match(page.html, /<meta http-equiv="refresh" content="0; url=\/blog\/tags\/viberater\/">/);
  assert.match(page.html, /<meta name="robots" content="noindex,follow">/);
  assert.ok(existsSync(join(DIST, 'blog/tags/viberater/index.html')), 'viberater tag page missing');
});

// ── Question pages ─────────────────────────────────────────────────────────
// /questions/ and one page per topic, built from src/lib/questionPages.mjs.
// Each page must answer first with real questions, carry one App Store link
// with its own campaign name, the Smart App Banner, and honest structured data.

const questionHtml = (page) => pages.find((p) => p.rel === `${page.path}index.html`)?.html;
const pageJsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap(([, json]) => [JSON.parse(json)].flat());
const headValue = (html, pattern) => decodeText(html.match(pattern)?.[1] ?? '');

test('question page campaign names are unique, short, and not in the main registry', () => {
  const names = QUESTION_PAGES.map((page) => page.campaign);
  assert.equal(QUESTION_PAGES.length, 8);
  assert.equal(new Set(names).size, names.length, 'a campaign name is used twice');
  assert.equal(new Set(QUESTION_PAGES.map((page) => page.path)).size, QUESTION_PAGES.length, 'an address is used twice');
  for (const page of QUESTION_PAGES) {
    assert.match(page.campaign, /^tt-q-[a-z0-9]+(?:-[a-z0-9]+)*$/, `${page.campaign} is not a tt-q- name`);
    assert.ok(page.campaign.length <= 30, `${page.campaign} is over 30 characters`);
    assert.equal(resolveTokenDefinition(page.campaign), null, `${page.campaign} is also in campaignLinks.mjs`);
    assert.deepEqual(
      { appId: questionPageTokenDefinition(page.campaign).appId, path: questionPageTokenDefinition(page.campaign).path },
      { appId: TABLE_TALK_APP_ID, path: page.path },
    );
    assert.equal(
      questionPageStoreUrl(page),
      `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=${page.campaign}&mt=8`,
    );
  }
});

test('question pages use only real app cards, at least 30 each, at most three from a paid deck', () => {
  for (const page of QUESTION_PAGES) {
    assert.ok(page.count >= MIN_QUESTIONS_PER_PAGE, `${page.slug} has ${page.count} questions`);
    const ids = page.questions.map((question) => question.id);
    assert.equal(new Set(ids).size, ids.length, `${page.slug} repeats a card`);
    const paid = ids.filter(isPaidCard);
    assert.ok(paid.length <= MAX_PAID_CARDS_PER_PAGE, `${page.slug} has ${paid.length} paid cards`);
    // Paid cards sit together in a group that says the deck is paid.
    for (const group of page.groups) {
      const groupPaid = group.questions.filter((question) => isPaidCard(question.id)).length;
      if (groupPaid === 0) continue;
      assert.equal(groupPaid, group.questions.length, `${page.slug}: "${group.heading}" mixes paid and free cards`);
      assert.match(group.note ?? '', /optional paid deck/, `${page.slug}: "${group.heading}" does not say the deck is paid`);
    }
  }
});

test('each question page shows its questions as text with one tagged App Store link and the app banner', () => {
  for (const page of QUESTION_PAGES) {
    const html = questionHtml(page);
    assert.ok(html, `dist${page.path}index.html was not built`);

    // Answer first: the questions come before the App Store link and the how-to.
    const items = [...html.matchAll(/<ol\b[^>]*>([\s\S]*?)<\/ol>/g)]
      .flatMap(([, list]) => [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, item]) => decodeText(item)));
    assert.deepEqual(items, page.questions.map((question) => question.text), `${page.slug} question text`);
    assert.ok(html.indexOf('<ol') < html.indexOf('apps.apple.com'), `${page.slug} puts the store link before the questions`);

    const storeLinks = extractAppStoreHrefs(html);
    assert.deepEqual(storeLinks, [questionPageStoreUrl(page)], `${page.slug} App Store links`);
    assert.match(html, /<meta name="apple-itunes-app" content="app-id=6780714565">/, `${page.slug} banner`);

    const title = headValue(html, /<title>([^<]+)<\/title>/);
    const description = headValue(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(title.length <= 60, `${page.slug} title is ${title.length} characters`);
    assert.ok(description.length <= 155, `${page.slug} description is ${description.length} characters`);
    assert.match(description, new RegExp(`^${page.count} `), `${page.slug} description count`);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://dudleyapps\\.com${page.path}">`));
    assert.match(html, /property="og:image" content="https:\/\/dudleyapps\.com\/assets\/og-home\.png"/);

    // Truthful pricing, the index, two related lists, and a real Same Page pair.
    assert.match(html, /Table Talk is free to download for iPhone and iPad\. Seven decks and four games \(Would You Rather, Truth or Dare, Hot Seat and Same Page\) are free\. The app has ads\. Paid decks and a one-time purchase to remove ads are optional\./);
    assert.ok(html.includes(`href="${QUESTIONS_INDEX_PATH}"`), `${page.slug} does not link the index`);
    assert.equal(page.related.length, 2);
    for (const slug of page.related) {
      assert.notEqual(slug, page.slug);
      assert.ok(html.includes(`href="${QUESTIONS_INDEX_PATH}${slug}/"`), `${page.slug} does not link ${slug}`);
    }
    assert.ok(samePagePairs.some((pair) => pair.id === page.samePagePair), `${page.slug}: ${page.samePagePair} is not a Same Page pair`);
    assert.ok(html.includes(`href="/same-page/?pair=${page.samePagePair}"`), `${page.slug} Same Page link`);
  }
});

test('question page structured data lists the questions and claims no answers, ratings or reviews', () => {
  for (const page of QUESTION_PAGES) {
    const html = questionHtml(page);
    const blocks = pageJsonLd(html);
    const types = blocks.map((block) => block['@type']);
    assert.deepEqual(types, ['Organization', 'BreadcrumbList', 'WebPage', 'ItemList'], `${page.slug} JSON-LD types`);

    const list = blocks.find((block) => block['@type'] === 'ItemList');
    assert.equal(list.numberOfItems, page.count);
    assert.deepEqual(list.itemListElement.map((item) => item.position), page.questions.map((_, index) => index + 1));
    assert.deepEqual(list.itemListElement.map((item) => item.name), page.questions.map((question) => question.text));

    const crumbs = blocks.find((block) => block['@type'] === 'BreadcrumbList').itemListElement;
    assert.deepEqual(crumbs.map((item) => item.item), [
      'https://dudleyapps.com/',
      `https://dudleyapps.com${QUESTIONS_INDEX_PATH}`,
      `https://dudleyapps.com${page.path}`,
    ]);

    const raw = JSON.stringify(blocks);
    assert.doesNotMatch(raw, /FAQPage|acceptedAnswer|aggregateRating|"review"|ratingValue|reviewCount/, `${page.slug} JSON-LD`);
  }
});

test('the questions index lists all eight pages and every one is in the sitemap', () => {
  const index = pages.find((p) => p.rel === `${QUESTIONS_INDEX_PATH}index.html`)?.html;
  assert.ok(index, 'dist/questions/index.html was not built');
  assert.deepEqual(extractAppStoreHrefs(index), [], 'the index has no store link of its own');
  assert.match(index, /<meta name="apple-itunes-app" content="app-id=6780714565">/);
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf-8');
  assert.ok(sitemap.includes(`<loc>https://dudleyapps.com${QUESTIONS_INDEX_PATH}</loc>`), 'index missing from sitemap');
  for (const page of QUESTION_PAGES) {
    assert.ok(index.includes(`href="${page.path}"`), `index does not link ${page.slug}`);
    assert.ok(index.includes(`${page.count} questions`), `index count for ${page.slug}`);
    assert.ok(sitemap.includes(`<loc>https://dudleyapps.com${page.path}</loc>`), `${page.slug} missing from sitemap`);
  }
  const appPage = pages.find((p) => p.rel === '/apps/table-talk/index.html')?.html ?? '';
  assert.ok(appPage.includes(`href="${QUESTIONS_INDEX_PATH}"`), 'the Table Talk page does not link the question lists');
});
