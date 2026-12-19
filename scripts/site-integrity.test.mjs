import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { normalizePublicPath } from '../src/lib/urls.mjs';

const DIST = resolve('dist');

function* walkHtml(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walkHtml(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) yield full;
  }
}

function htmlPages() {
  return [...walkHtml(DIST)].map((path) => ({
    path,
    rel: path.replace(DIST, '') || '/',
    html: readFileSync(path, 'utf8'),
  }));
}

const capture = (html, pattern) => html.match(pattern)?.[1]?.trim() ?? '';
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap((match) => {
    const value = JSON.parse(match[1]);
    return Array.isArray(value) ? value : [value];
  });

test('site integrity suite is wired', () => {});

test('normalizePublicPath adds slashes only to HTML routes', () => {
  assert.equal(normalizePublicPath('/about'), '/about/');
  assert.equal(normalizePublicPath('/about/'), '/about/');
  assert.equal(normalizePublicPath('/'), '/');
  assert.equal(normalizePublicPath('/llms.txt'), '/llms.txt');
  assert.equal(normalizePublicPath('/blog/rss.xml'), '/blog/rss.xml');
});

test('every indexable HTML page has one slash-normalized canonical', () => {
  for (const page of htmlPages()) {
    if (/<meta name="robots" content="[^"]*noindex/i.test(page.html)) continue;
    const links = [...page.html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(links.length, 1, `${page.rel} canonical count`);
    assert.match(links[0], /^https:\/\/dudleyapps\.com\/(?:$|.*\/$)/, `${page.rel} canonical slash`);
  }
});

test('robots explicitly allows OAI-SearchBot and names both sitemaps', () => {
  const robots = readFileSync(resolve('dist/robots.txt'), 'utf8');
  assert.match(robots, /User-agent: OAI-SearchBot\nAllow: \//);
  assert.match(robots, /sitemap-index\.xml/);
  assert.match(robots, /sitemap-images\.xml/);
});

test('indexable titles and descriptions are present and unique', () => {
  const seen = new Map();
  for (const page of htmlPages()) {
    if (/<meta name="robots" content="[^"]*noindex/i.test(page.html)) continue;
    const title = capture(page.html, /<title>([^<]+)<\/title>/i);
    const description = capture(page.html, /<meta name="description" content="([^"]+)"/i);
    assert.ok(title && description, `${page.rel} needs title and description`);
    const key = `${title}\n${description}`;
    assert.ok(!seen.has(key), `${page.rel} duplicates ${seen.get(key)}`);
    seen.set(key, page.rel);
  }
});

test('root-relative HTML links resolve to built routes', () => {
  for (const page of htmlPages()) {
    for (const match of page.html.matchAll(/href="(\/[^"]*)"/g)) {
      const pathname = match[1].split(/[?#]/)[0];
      if (!pathname || /\.[a-z0-9]+$/i.test(pathname)) continue;
      const target = pathname === '/'
        ? resolve('dist/index.html')
        : resolve('dist', pathname.replace(/^\//, ''), 'index.html');
      assert.ok(existsSync(target), `${page.rel} links to missing ${pathname}`);
    }
  }
});

test('legacy tag pages are noindex and absent from the page sitemap', () => {
  const sitemap = readFileSync(resolve('dist/sitemap-0.xml'), 'utf8');
  assert.doesNotMatch(sitemap, /\/blog\/tags\//);
  const legacy = readFileSync(resolve('dist/blog/tags/privacy/index.html'), 'utf8');
  assert.match(legacy, /<meta name="robots" content="noindex,follow"/);
});

test('an unmapped freeform tag is text, not a dead link', () => {
  const article = readFileSync(resolve('dist/blog/what-does-not-enough-ratings-mean-app-store/index.html'), 'utf8');
  assert.match(article, />Indie Apps</);
  assert.doesNotMatch(article, /href="\/blog\/tags\/indie-apps\//);
});

test('Last Human live facts agree across HTML and llms.txt', () => {
  const outputs = [
    readFileSync(resolve('dist/apps/last-human/index.html'), 'utf8'),
    readFileSync(resolve('dist/apps/index.html'), 'utf8'),
    readFileSync(resolve('dist/apps/llms.txt'), 'utf8'),
  ];
  for (const output of outputs) {
    assert.match(output, /Last Human/);
    assert.match(output, /6808782611|Live on the App Store/);
    assert.doesNotMatch(output, /Last Human[\s\S]{0,180}coming soon/i);
  }
});

test('Last Human privacy policy describes the shipped app, not a pre-launch plan', () => {
  const html = readFileSync(resolve('dist/privacy/last-human/index.html'), 'utf8');
  assert.match(html, /Last Human is available on the App Store/);
  assert.match(html, /version 1\.0\.1/);
  assert.match(html, /PostHog/);
  assert.match(html, /Sentry/);
  assert.match(html, /non-personalized/);
  assert.match(html, /optional rewarded ad can also let you continue a run/);
  assert.doesNotMatch(html, /coming soon|not yet available|planned|before launch/i);
});

test('article schema links a person, publisher, dates, and main entity', () => {
  const html = readFileSync(resolve('dist/blog/can-iphone-apps-see-your-contacts/index.html'), 'utf8');
  assert.match(html, /"@type":"BlogPosting"/);
  assert.match(html, /"author":\{"@type":"Person"/);
  assert.match(html, /"publisher":\{"@id":"https:\/\/dudleyapps\.com\/#organization"\}/);
  assert.match(html, /"dateModified":/);
  assert.match(html, /"mainEntityOfPage":/);
});

test('every JSON-LD block parses', () => {
  for (const page of htmlPages()) {
    const blocks = [...page.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    blocks.forEach((match, index) => assert.doesNotThrow(() => JSON.parse(match[1]), `${page.rel} JSON-LD block ${index}`));
  }
});

test('Table Talk money page uses the search title, snippet, and app schema', () => {
  const html = readFileSync(resolve('dist/apps/table-talk/index.html'), 'utf8');
  assert.match(html, /<title>Table Talk: Conversation Cards for iPhone and iPad \| Dudley Development<\/title>/);
  assert.match(html, /<meta name="description" content="Try a daily conversation starter, seven free topic decks and four games on iPhone and iPad\. Play offline with friends, family or a date\. No account needed\."/);
  const blocks = jsonLd(html);
  const app = blocks.find((value) => value['@type'] === 'SoftwareApplication');
  assert.equal(app.name, 'Table Talk: Conversation Cards');
  assert.match(app.description, /five-question round/);
  assert.equal(app.softwareVersion, '1.3.0');
  assert.match(app.image, /table-talk\/1\.2\.0\/share\.png$/);
  assert.equal(app.operatingSystem, 'iOS 16.6 or later');
  assert.equal(app.applicationCategory, 'EntertainmentApplication');
  assert.equal(app.url, 'https://dudleyapps.com/apps/table-talk/');
  assert.equal(app.offers.price, '0');
  assert.equal(app.offers.priceCurrency, 'USD');
  assert.equal(app.isAccessibleForFree, true);
  assert.equal(app.aggregateRating, undefined);
  assert.equal(app.reviewCount, undefined);
  const faq = blocks.find((value) => value['@type'] === 'FAQPage');
  assert.ok(faq.mainEntity.length >= 1);
  assert.equal(faq.mainEntity[0].name, 'What is Table Talk: Conversation Cards?');
  assert.match(faq.mainEntity[0].acceptedAnswer.text, /free conversation card app for iPhone and iPad/);
});

test('EconByte and Last Human money pages use short search titles and snippets', () => {
  const econ = readFileSync(resolve('dist/apps/econbyte/index.html'), 'utf8');
  const last = readFileSync(resolve('dist/apps/last-human/index.html'), 'utf8');
  const econTitle = capture(econ, /<title>([^<]+)<\/title>/i);
  const lastTitle = capture(last, /<title>([^<]+)<\/title>/i);
  assert.equal(econTitle, 'EconByte: Daily Economics for iPhone | Dudley Development');
  assert.equal(lastTitle, 'Last Human: Dodge the Bots on iPhone | Dudley Development');
  assert.ok(econTitle.length <= 60, `EconByte title is ${econTitle.length}`);
  assert.ok(lastTitle.length <= 60, `Last Human title is ${lastTitle.length}`);
  const econDesc = capture(econ, /<meta name="description" content="([^"]+)"/i);
  const lastDesc = capture(last, /<meta name="description" content="([^"]+)"/i);
  assert.equal(econDesc, 'Scan a grocery bag or price movie tickets. Learn economics with free iPhone games and try a guided course. Education only, not financial advice.');
  assert.equal(lastDesc, 'Satirical iPhone arcade: dodge office bots across 100 floors. Free to play, no account, plays offline.');
  assert.ok(econDesc.length <= 160, `EconByte description is ${econDesc.length}`);
  assert.ok(lastDesc.length <= 160, `Last Human description is ${lastDesc.length}`);
  assert.match(lastDesc, /offline/i);
  assert.match(econDesc, /plain-language|Education only/);
  assert.match(econDesc, /not financial advice/);
  assert.doesNotMatch(`${econTitle} ${econDesc}`, /returns|beat the market|120 cards/i);
  for (const html of [econ, last]) {
    const app = jsonLd(html).find((value) => value['@type'] === 'SoftwareApplication');
    assert.equal(app.aggregateRating, undefined);
    assert.equal(app.reviewCount, undefined);
  }
});

test('Powell Prowl and VibeRater use short search titles', () => {
  const powell = readFileSync(resolve('dist/apps/monetary-policy-independence-day/index.html'), 'utf8');
  const vibe = readFileSync(resolve('dist/apps/vibe-rater/index.html'), 'utf8');
  const powellTitle = capture(powell, /<title>([^<]+)<\/title>/i);
  const vibeTitle = capture(vibe, /<title>([^<]+)<\/title>/i);
  assert.equal(powellTitle, 'Powell Prowl: Rate Chase for iPhone | Dudley Development');
  assert.equal(vibeTitle, 'VibeRater Social for iPhone | Dudley Development');
  assert.ok(powellTitle.length <= 60, `Powell title is ${powellTitle.length}`);
  assert.ok(vibeTitle.length <= 60, `VibeRater title is ${vibeTitle.length}`);
  const powellDesc = capture(powell, /<meta name="description" content="([^"]+)"/i);
  const vibeDesc = capture(vibe, /<meta name="description" content="([^"]+)"/i);
  assert.equal(powellDesc, 'Free satirical iPhone mini-game collection. El Pres chases Le Chair across 60 levels for a rate-cut memo. Parody only, no Dudley account.');
  assert.equal(vibeDesc, 'A playful social app for iPhone. Rate a photo, then keep it private, share it with your Squad, or post it to Vibes.');
  assert.ok(powellDesc.length <= 160, `Powell description is ${powellDesc.length}`);
  assert.ok(vibeDesc.length <= 160, `VibeRater description is ${vibeDesc.length}`);
  assert.doesNotMatch(powellTitle, /tag, sniper|canoe|whack/i);
  assert.match(powell, /<h1>Powell Prowl: Rate Chase<\/h1>/);
  assert.match(vibe, /<h1>VibeRater Social<\/h1>/);
  assert.match(powell, /Chase the rate cut through sixty rounds of paper-cutout chaos\./);
  assert.match(vibe, /Rate the moment\. Keep your people close\./);
  const powellApp = jsonLd(powell).find((value) => value['@type'] === 'SoftwareApplication');
  assert.equal(powellApp.aggregateRating, undefined);
  assert.equal(powellApp.name, 'Powell Prowl: Rate Chase');
});

test('related apps link live money pages', () => {
  const catalog = readFileSync(resolve('dist/apps/index.html'), 'utf8');
  assert.match(catalog, /iPhone apps that say what they cost and what they collect\./);
  const moreFrom = (slug) => {
    const html = readFileSync(resolve(`dist/apps/${slug}/index.html`), 'utf8');
    return html.match(/<h2>More from Dudley Development<\/h2>[\s\S]*?<\/nav>/)?.[0] ?? '';
  };
  const powell = moreFrom('monetary-policy-independence-day');
  assert.match(powell, /href="\/apps\/last-human\/"/);
  assert.match(powell, /href="\/apps\/econbyte\/"/);
  assert.match(powell, /href="\/apps\/vibe-rater\/"/);
  const vibe = moreFrom('vibe-rater');
  assert.match(vibe, /href="\/apps\/table-talk\/"/);
  assert.match(vibe, /href="\/apps\/monetary-policy-independence-day\/"/);
});

test('money-page app schema images reuse the page OG png', () => {
  for (const slug of ['last-human', 'table-talk', 'econbyte']) {
    const html = readFileSync(resolve(`dist/apps/${slug}/index.html`), 'utf8');
    const app = jsonLd(html).find((value) => value['@type'] === 'SoftwareApplication');
    const og = capture(html, /<meta property="og:image" content="([^"]+)"/i);
    assert.equal(app.image, og);
    assert.equal(new URL(og).pathname, slug === 'table-talk' ? '/assets/table-talk/1.2.0/share.png' : `/assets/${slug}-og.png`);
    assert.equal(app.aggregateRating, undefined);
  }
});

test('Last Human, Table Talk, and EconByte cross-link without dropping existing cards', () => {
  const moreFrom = (slug) => {
    const html = readFileSync(resolve(`dist/apps/${slug}/index.html`), 'utf8');
    return html.match(/<h2>More from Dudley Development<\/h2>[\s\S]*?<\/nav>/)?.[0] ?? '';
  };
  const last = moreFrom('last-human');
  const table = moreFrom('table-talk');
  const econ = moreFrom('econbyte');
  assert.match(last, /href="\/apps\/table-talk\/"/);
  assert.match(last, /href="\/apps\/econbyte\/"/);
  assert.match(last, /href="\/apps\/monetary-policy-independence-day\/"/);
  assert.match(table, /href="\/apps\/last-human\/"/);
  assert.match(table, /href="\/apps\/econbyte\/"/);
  assert.match(table, /href="\/apps\/monetary-policy-independence-day\/"/);
  assert.match(econ, /href="\/apps\/last-human\/"/);
  assert.match(econ, /href="\/apps\/table-talk\/"/);
  assert.match(econ, /href="\/apps\/monetary-policy-independence-day\/"/);
  assert.match(econ, /href="\/apps\/vibe-rater\/"/);
});

test('EconByte presents the free lessons and accurately describes its flashcard library', () => {
  const econ = readFileSync(resolve('dist/apps/econbyte/index.html'), 'utf8');
  const support = readFileSync(resolve('dist/support/econbyte/index.html'), 'utf8');
  const catalog = readFileSync(resolve('dist/apps/index.html'), 'utf8');
  const band = catalog.match(/data-app="econbyte"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(band, /Play the everyday lessons free/);
  assert.match(band, /Study the full Principles of Economics course free/);
  assert.doesNotMatch(band, /120 cards|120 sourced|\$0\.99/);
  assert.match(econ, /180 cards/);
  assert.match(econ, /12 cards each/);
  assert.match(econ, /topic packs/i);
  assert.match(econ, /EconByte Pro/);
  assert.match(econ, /not financial or investment advice/);
  assert.doesNotMatch(econ, /120 cards|120 sourced|\$0\.99|eight cards per topic|eight cards each/);
  assert.doesNotMatch(support, /120 cards|\$0\.99/);
  const app = jsonLd(econ).find((value) => value['@type'] === 'SoftwareApplication');
  assert.match(app.featureList.join('\n'), /180 sourced flashcards across 15 core topics/);
  assert.equal(app.aggregateRating, undefined);
  const last = readFileSync(resolve('dist/apps/last-human/index.html'), 'utf8');
  assert.match(last, /100 floors/);
  assert.match(last, /100 escalating office floors/);
  assert.doesNotMatch(last, /180 cards/);
});

test('Table Talk and EconByte money pages carry their moved guides', () => {
  const table = readFileSync(resolve('dist/apps/table-talk/index.html'), 'utf8');
  const tableBody = table.match(/<article class="app-body">[\s\S]*?<\/article>/)?.[0] ?? '';
  assert.match(tableBody, /Using Table Talk at the table/);
  assert.match(tableBody, /Put one phone in the middle/);
  assert.doesNotMatch(tableBody, /href="\/blog\//);
  const econ = readFileSync(resolve('dist/apps/econbyte/index.html'), 'utf8');
  const econBody = econ.match(/<article class="app-body">[\s\S]*?<\/article>/)?.[0] ?? '';
  assert.match(econBody, /Why prices stay high when inflation is down/);
  assert.doesNotMatch(econBody, /href="\/blog\//);
  assert.doesNotMatch(econBody, /returns|beat the market/i);
});

const workPaths = ['/work/', '/work/order/', '/work/meeting-recovery/', '/work/reporting/', '/work/project-handoffs/'];
const servicePaths = ['/services/', '/services/systems-integration/', '/services/ai-agents/', '/services/report-reconciliation/', '/services/managed-automation/', '/services/company-knowledge/', '/services/growth-analysis/', '/services/custom-software/', '/services/go-to-market/', '/services/call-coaching/', '/services/crm/'];
const notePaths = ['/field-notes/', '/field-notes/company-memory/', '/field-notes/choosing-a-first-project/', '/field-notes/search-to-customer/', '/field-notes/matching-payments/', '/field-notes/before-an-agent-replies/', '/field-notes/time-saved/', '/field-notes/automation-cost/', '/field-notes/ai-pilot/', '/field-notes/check-an-import/', '/field-notes/ad-cost-after-returns/', '/field-notes/call-insights/', '/field-notes/crm-cleanup/', '/field-notes/gtm-leak/'];
const studyPaths = ['/case-studies/', '/case-studies/morning-desk/', '/case-studies/commission-statement/', '/case-studies/customer-feedback/', '/case-studies/project-approvals/', '/case-studies/owner-change/', '/case-studies/team-reporting/'];
const industryPaths = ['professional-services','construction-and-trades','retail-and-ecommerce','manufacturing-and-distribution','software-and-technology','nonprofits-and-foundations'].map(slug=>'/industries/'+slug+'/');
const agencyPaths = ['/pricing/', '/resources/', '/industries/', ...industryPaths, ...studyPaths, ...servicePaths, ...notePaths, '/', '/about/', '/about/nick-santulli/', '/approach/', '/contact/', ...workPaths];

test('homepage introduces the work and preserves the old app anchor', () => {
  const home = readFileSync(resolve('dist/index.html'), 'utf8');
  const heading = capture(home, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  assert.equal(heading, 'More time for <i>you</i>.');
  assert.match(home, /We connect your tools and build <strong>AI agents<\/strong> so your team spends less time/);
  assert.doesNotMatch(home, /More time for your customers|Give your team more time with customers/i);
  assert.match(home, /\sid="apps"/);
  assert.match(home, /class="watch" href="#services"/);
  assert.match(home, /href="#needs"/);
  const main = home.split('<main id="main">')[1].split('</main>')[0];
  assert.doesNotMatch(main,/Fictional order|Nick Santulli|60 brackets|Trusted by/i);
  for (const href of [...industryPaths, ...servicePaths, '/apps/', '/work/', '/resources/', '/about/']) {
    assert.ok(home.includes('href="'+href+'"'), 'missing homepage route '+href);
  }
  const directory = readFileSync(resolve('dist/resources/index.html'), 'utf8');
  for (const href of workPaths) assert.ok(directory.includes('href="'+href+'"'),href);
  const order = readFileSync(resolve('dist/work/order/index.html'), 'utf8');
  assert.match(order,/<h1\b[^>]*>What’s left of a \$1,500 sale\?<\/h1>/);
  assert.doesNotMatch(order,/<form\b/);
  for (const stop of ['quote','delivery','reporting']) {
    assert.ok(order.includes('id="'+stop+'"') && order.includes('href="#'+stop+'"'),stop);
  }
});

test('the local finder selects only known services and leaves unclear needs open', async () => {
  const { findService } = await import('../src/agency/finder.mjs');
  for (const [text,expected] of [
    ['We miss follow-ups','ai-agents'],['We need a portal','custom-software'],
    ['We enter the same information twice.','systems-integration'],
    ['Our reports disagree','report-reconciliation'],['We can’t find policies','company-knowledge'],
    ['Do our ads work?', 'growth-analysis'],['Our workflow keeps breaking','managed-automation'],
    ['Will this work?',null],['',null]
  ]) assert.equal(findService(text),expected);
});

test('industry pages are discoverable and carry the shared navigation', () => {
  const guide = readFileSync(join(DIST,'llms.txt'),'utf8');
  const sitemap = readFileSync(join(DIST,'sitemap-0.xml'),'utf8');
  for (const path of [...industryPaths,'/industries/','/resources/','/work/order/']) {
    const url='https://dudleyapps.com'+path;
    assert.ok(sitemap.includes('<loc>'+url+'</loc>'),path);
    assert.ok(guide.includes('('+url+')'),path);
  }
  for (const path of agencyPaths) {
    const page = readFileSync(join(DIST,path,'index.html'),'utf8');
    assert.match(page, /<summary>Solutions<\/summary>/);
    assert.match(page, /<summary>Resources<\/summary>/);
    assert.ok(page.includes('id="by-service"') && page.includes('id="by-industry"'));
    assert.ok(page.includes('class="agency-footer"'));
  }
});

test('homepage and app catalog have distinct canonical URLs and structured data', () => {
  for (const [path, type] of [['/', 'WebSite'], ['/apps/', 'CollectionPage']]) {
    const html = readFileSync(resolve(`dist${path}index.html`), 'utf8');
    const url = `https://dudleyapps.com${path}`;
    assert.equal(capture(html, /<link rel="canonical" href="([^"]+)"/), url);
    assert.equal(capture(html, /<meta property="og:url" content="([^"]+)"/), url);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
    const entity = jsonLd(html).find((block) => block['@type'] === type);
    assert.ok(entity, `${path} needs ${type} schema`);
    assert.equal(new URL(entity.url).href, url);
    assert.equal(entity.publisher['@id'], 'https://dudleyapps.com/#organization');
  }
});

test('app catalog title and description match the published apps', () => {
  const catalog = readFileSync(resolve('dist/apps/index.html'), 'utf8');
  assert.equal(capture(catalog, /<title>([^<]+)<\/title>/i), 'iPhone apps and games | Dudley Development');
  const description = capture(catalog, /<meta name="description" content="([^"]+)"/i);
  assert.equal(description, 'Browse iPhone games, conversation cards, economics lessons, a packing checklist and a photo-rating app. Check prices, account requirements and privacy details.');
  assert.doesNotMatch(catalog, /iPhone apps, games &amp; conversation cards/);
});

test('representative schema facts match visible pages', () => {
  const appHtml = readFileSync(resolve('dist/apps/last-human/index.html'), 'utf8');
  const app = jsonLd(appHtml).find((value) => value['@type'] === 'SoftwareApplication');
  assert.equal(app.name, 'Last Human: Dodge the Bots');
  assert.match(app.downloadUrl, /id6808782611/);
  assert.match(appHtml, new RegExp(app.name));
  assert.match(appHtml, /Live on the App Store/);

  const postHtml = readFileSync(resolve('dist/blog/can-iphone-apps-see-your-contacts/index.html'), 'utf8');
  const post = jsonLd(postHtml).find((value) => value['@type'] === 'BlogPosting');
  assert.match(postHtml, new RegExp(post.headline.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(postHtml, new RegExp(`datetime="${post.datePublished.slice(0, 10)}`));
  assert.match(postHtml, new RegExp(`datetime="${post.dateModified.slice(0, 10)}`));
});

test('homepage and app catalog use approved copy and no Astro hydration', () => {
  for (const file of ['dist/index.html', 'dist/apps/index.html']) {
    const html = readFileSync(resolve(file), 'utf8');
    assert.doesNotMatch(html, /Independent iOS studio|small apps with real character/i);
    assert.doesNotMatch(html, /astro-island|client:(?:load|idle|visible|media|only)/);
    assert.doesNotMatch(html, /On deck|In the works|Coming soon/i);
    assert.doesNotMatch(html, /SendBrake|ReplyGate|ActionCard|Beat the Dealer/);
    assert.doesNotMatch(html, /Pick an app\. See what happens\.|LIVE ON THE APP STORE|Straight answers, useful context|Next from Dudley|Games, conversation starters, and useful things for iPhone/);
    assert.doesNotMatch(html, /Why Dudley|Polish is the point|feature-icon|class="grad"/);
  }
});

test('app catalog preserves the approved product copy and store links', () => {
  const catalog = readFileSync(resolve('dist/apps/index.html'), 'utf8');
  assert.match(catalog, /iPhone apps that say what they cost and what they collect\./);
  assert.match(catalog, /src="\/assets\/dudley-mark-header\.webp"/);
  assert.match(catalog, /Each app page lists its price, account needs and privacy details\.<\/p>/);
  assert.match(catalog, /From the blog/);
  const band = (slug) => catalog.match(new RegExp(`<section[^>]+data-app="${slug}"[\\s\\S]*?<\\/section>`))?.[0] ?? '';
  assert.match(band('last-human'), /Play free on the App Store/);
  assert.match(band('table-talk'), /Get the deck on the App Store/);
  assert.match(band('econbyte'), /Play a lesson on the App Store/);
  assert.match(band('monetary-policy-independence-day'), /Chase it on the App Store/);
  assert.match(band('vibe-rater'), /href="https:\/\/apps\.apple\.com\/us\/app\/viberater-social\/id6780704282\?pt=128970277&amp;ct=vr-web-home-aug26-v1&amp;mt=8"/);
  assert.match(band('packed-yet'), /On the App Store/);
  assert.match(band('last-human'), /100 escalating office floors/);
});

test('public introductions exclude private proposals and unlisted client work', () => {
  for (const name of [...agencyPaths, '/apps/', '/llms.txt']) {
    const text = readFileSync(resolve(`dist${name}${name.endsWith('/') ? 'index.html' : ''}`), 'utf8');
    assert.doesNotMatch(text, /Where(?:&#39;|')s This House|HomeLight|id6779785617/, name);
    assert.doesNotMatch(text, /id="built-for-others"|dude-wheres-this-house/i, name);
    assert.doesNotMatch(text, /private (?:proposal|draft)|selection committee|\bRFP\b|(?:draft|proposal)\.pdf/i, name);
    assert.doesNotMatch(text, /[\w.+-]+@(?!dudleyapps\.com\b)[\w.-]+\.[a-z]{2,}/i, name);
  }
});

test('studio copy makes no absolute or one-person claims', () => {
  const about = readFileSync(resolve('dist/about/index.html'), 'utf8');
  const llms = readFileSync(resolve('dist/llms.txt'), 'utf8');
  assert.doesNotMatch(about, /iPhone apps|App Store/i);
  assert.match(about, /Meet Dudley\./);
  assert.match(about, /AI and systems integration agency in Colorado Springs/);
  assert.match(about, /href="\/about\/nick-santulli\/"/);
  assert.match(about, /href="\/approach\/"/);
  assert.doesNotMatch(about, /Every Dudley app is free|request non-personalized ads and do not request/);
  assert.doesNotMatch(llms, /iPhone|App Store|in-house/i);
  assert.match(readFileSync(resolve('dist/apps/llms.txt'), 'utf8'), /free to download/);
  assert.doesNotMatch(llms, /All apps are free\.|one human|small team/);
  for (const text of [about, llms]) assert.doesNotMatch(text, /apps on this site are ours/i);
});

test('contact form copy matches where the form actually delivers', () => {
  const contact = readFileSync(resolve('dist/contact/index.html'), 'utf8');
  assert.match(contact, /action="https:\/\/formsubmit\.co\/support@dudleyapps\.com"/);
  assert.match(contact, /FormSubmit\.co delivers this form to support@dudleyapps\.com\./);
  assert.match(contact, /mailto:hello@dudleyapps\.com/);
  assert.doesNotMatch(contact, /within a day or two/);
  const success = contact.match(/<div class="cf-success"[\s\S]*?<\/div>/)?.[0] ?? '';
  const error = contact.match(/<div class="cf-error"[\s\S]*?<\/div>/)?.[0] ?? '';
  for (const block of [success, error]) assert.doesNotMatch(block, /\u2014/);
  assert.match(error, /hello@dudleyapps\.com/);
  assert.match(success, /Replies come from an @dudleyapps\.com address\./);
  assert.doesNotMatch(success, /[Ww]e will reply|we&#39;ll reply|we'll reply/);
  assert.doesNotMatch(contact, /We only use|so we see it first|small amount of client work/);
});

test('form note and privacy page describe the same use of contact messages', () => {
  const use = /we use what you send to answer your request\s+and keep a record of the conversation/i;
  const contact = readFileSync(resolve('dist/contact/index.html'), 'utf8');
  const privacy = readFileSync(resolve('dist/privacy/index.html'), 'utf8');
  const section = privacy.match(/id="website-contact"[\s\S]*?<\/ul>/)?.[0] ?? '';
  assert.match(contact.match(/<p class="cf-privacy"[\s\S]*?<\/p>/)?.[0] ?? '', use);
  assert.match(section, use);
  assert.match(section, /href="https:\/\/formsubmit\.co\/privacy\.pdf"/);
  assert.match(section, /FormSubmit keeps submissions for 30 days/);
  assert.match(section, /Dudley&#39;s contact page sets no cookies|Dudley's contact page sets no cookies/);
  assert.doesNotMatch(section, /as long as we need|reasonable business records|\u2014/);
});

test('privacy page discloses the FormSubmit contact form and has working icons', () => {
  const privacy = readFileSync(resolve('dist/privacy/index.html'), 'utf8');
  assert.match(privacy, /id="website-contact"/);
  assert.match(privacy, /FormSubmit/);
  assert.doesNotMatch(privacy, /-iconpng/);
  for (const match of privacy.matchAll(/src="(\/assets\/[^"]+)"/g)) {
    assert.ok(existsSync(resolve(`public${match[1]}`)), `${match[1]} is missing`);
  }
});

test('the site has no seller or acquisition pages or copy', () => {
  assert.equal(existsSync(resolve('dist/sell/index.html')), false);
  assert.equal(existsSync(resolve('dist/buy/index.html')), false);
  const texts = [...htmlPages().map((page) => page.html), readFileSync(resolve('dist/llms.txt'), 'utf8')];
  for (const text of texts) {
    assert.doesNotMatch(text, /Sell an app|Sell your app|We buy apps|we also buy|looking to buy|sell-an-app/i);
  }
});

test('app pages expose pricing, account, offline, and privacy facts', () => {
  const html = readFileSync(resolve('dist/apps/last-human/index.html'), 'utf8');
  for (const label of ['Pricing', 'Account', 'Offline', 'Privacy']) {
    assert.match(html, new RegExp(`>${label}<`));
  }
  assert.match(html, /Live on the App Store/);
});

test('answer articles lead with a summary and provenance', () => {
  const html = readFileSync(resolve('dist/blog/can-iphone-apps-see-your-contacts/index.html'), 'utf8');
  assert.match(html, /class="answer-summary"/);
  assert.match(html, /class="byline"[^>]*>Nick Santulli</);
  assert.doesNotMatch(html, /Written by|Nicholas/);
  assert.match(html, /<time/);
});

test('discovery pages contain no rejected studio copy', () => {
  const discovery = htmlPages().filter((page) => !page.rel.startsWith('/privacy/'));
  for (const page of discovery) {
    assert.doesNotMatch(page.html, /Independent iOS studio|small apps with real character|Polish is the point/i, page.rel);
  }
});

test('every HTML page has one h1 and a skip-link target', () => {
  for (const page of htmlPages()) {
    assert.equal([...page.html.matchAll(/<h1\b/g)].length, 1, `${page.rel} h1 count`);
    assert.match(page.html, /href="#main"/);
    assert.match(page.html, /id="main"/);
  }
});

test('shared and rendered assets stay within budgets', () => {
  assert.ok(statSync(resolve('public/assets/dudley-mark.svg')).size < 5_000);
  assert.ok(statSync(resolve('public/assets/dudley-mark-header.webp')).size <= 12_000);
  assert.ok(statSync(resolve('public/assets/dudley-mark-logo.png')).size <= 150_000);
  assert.ok(statSync(resolve('public/assets/style.css')).size <= 45_000);
  for (const name of ['last-human-icon', 'table-talk-icon', 'vibe-rater-icon', 'econbyte-icon', 'powell-prowl-icon', 'dude-wheres-this-house-icon']) {
    const files = ['avif', 'webp', 'png'].map((ext) => resolve(`public/assets/${name}.${ext}`)).filter(existsSync);
    assert.ok(files.some((file) => statSync(file).size <= 100_000), `${name} lacks a <=100 KB source`);
  }
});

test('built pages do not link to slashless internal routes', () => {
  const failures = [];
  for (const page of htmlPages()) {
    for (const match of page.html.matchAll(/href="(\/[^"]*)"/g)) {
      const path = match[1].split(/[?#]/)[0];
      if (path === '/' || path.endsWith('/')) continue;
      if (/\.[a-z0-9]+$/i.test(path)) continue;
      failures.push(`${page.rel} → ${match[1]}`);
    }
  }
  assert.deepEqual(failures, []);
});

test('sitemap.xml is the sitemap index and lists privacy and support', () => {
  const index = readFileSync(resolve('dist/sitemap-index.xml'), 'utf8');
  assert.equal(readFileSync(resolve('dist/sitemap.xml'), 'utf8'), index);
  const pages = readFileSync(resolve('dist/sitemap-0.xml'), 'utf8');
  assert.match(pages, /https:\/\/dudleyapps\.com\/privacy\//);
  assert.match(pages, /https:\/\/dudleyapps\.com\/support\//);
});

test('image sitemap omits noindex tag pages', () => {
  const images = readFileSync(resolve('dist/sitemap-images.xml'), 'utf8');
  assert.doesNotMatch(images, /\/blog\/tags\//);
});

test('author page and bylines point at Nick Santulli', () => {
  const author = readFileSync(resolve('dist/about/nick-santulli/index.html'), 'utf8');
  assert.match(author, /<h1>I’m Nick Santulli\.<\/h1>/);
  assert.match(author, /I spent years in go-to-market strategy and revenue operations/);
  assert.match(author, /I led the move to project approvals/);
  assert.match(author, /I built a commission tool/);
  assert.doesNotMatch(author, /I (?:worked on|helped build) a commission/i);
  assert.match(author, /"@type":"Person"/);
  const post = readFileSync(resolve('dist/blog/can-iphone-apps-see-your-contacts/index.html'), 'utf8');
  assert.match(post, /href="\/about\/nick-santulli\/"[^>]*>Nick Santulli<\/a>/);
  assert.match(post, /"author":\{"@type":"Person","name":"Nick Santulli"/);
  assert.match(post, /Nick Santulli<\/a> is the founder of Dudley Development\./);
});

test('blog posts do not repeat the FAQ inside the article body', () => {
  const html = readFileSync(resolve('dist/blog/what-is-ai-slop/index.html'), 'utf8');
  const body = html.match(/<div class="post-body">[\s\S]*?<\/div>/)?.[0] ?? '';
  assert.doesNotMatch(body, /<h2[^>]*>\s*(FAQ|Frequently Asked Questions)\s*<\/h2>/i);
  assert.match(html, /id="faq-heading"/);
});

test('public pages and llms.txt do not use the internal codename Jev', () => {
  for (const page of htmlPages()) assert.doesNotMatch(page.html, /\bJev\b/, page.rel);
  assert.doesNotMatch(readFileSync(resolve('dist/llms.txt'), 'utf8'), /\bJev\b/);
});

test('only the privacy disclosure links the unreleased Pattern Gym waitlist', () => {
  for (const page of htmlPages()) {
    if (page.rel === '/privacy/index.html') continue;
    assert.doesNotMatch(page.html, /waitlist\.dudleyapps\.com|Pattern Gym/, page.rel);
  }
  const privacy = readFileSync(resolve('dist/privacy/index.html'), 'utf8');
  assert.match(privacy, /id="pattern-gym-waitlist"/);
});

test('Packed Yet page has a store link, smart banner, and downloadUrl', () => {
  const html = readFileSync(resolve('dist/apps/packed-yet/index.html'), 'utf8');
  assert.match(html, /name="apple-itunes-app" content="app-id=6814598931"/);
  assert.match(html, /id6814598931\?pt=128970277&(?:amp;)?ct=py-web-app&(?:amp;)?mt=8/);
  const app = jsonLd(html).find((value) => value['@type'] === 'SoftwareApplication');
  assert.match(app.downloadUrl, /id6814598931/);
  assert.match(readFileSync(resolve('dist/apps/llms.txt'), 'utf8'), /Packed Yet/);
  assert.match(readFileSync(resolve('dist/llms.txt'), 'utf8'), /\/about\/nick-santulli\//);
});

test('Table Talk and studio pages keep the smart banner while agency pages omit it', () => {
  const banner = (rel) => capture(
    readFileSync(resolve('dist', rel, 'index.html'), 'utf8'),
    /<meta name="apple-itunes-app" content="([^"]+)"/,
  );
  for (const rel of ['apps/table-talk', 'same-page', 'same-page/game-night', 'would-you-rather']) {
    assert.match(banner(rel), /^app-id=6780714565(?:,|$)/, `/${rel}/ lost the Table Talk banner`);
  }

  const tableTalkPosts = blogFrontmatter()
    .filter((post) => post.relatedApps.find((app) => BLOG_CTA_APPS.includes(app)) === 'table-talk');
  assert.ok(tableTalkPosts.length > 0, 'expected blog posts that lead with Table Talk');
  for (const { slug } of tableTalkPosts) {
    assert.equal(banner(`blog/${slug}`), 'app-id=6780714565', `/blog/${slug}/ lost the Table Talk banner`);
  }

  for (const path of agencyPaths) {
    const html = readFileSync(resolve(`dist${path}index.html`), 'utf8');
    assert.doesNotMatch(html, /<meta\b[^>]*name="apple-itunes-app"/i, `${path} must not show an app banner`);
  }
  for (const rel of ['apps', 'blog', 'blog/topics', 'support']) {
    assert.equal(banner(rel), 'app-id=6780714565', `/${rel} is a studio page and must carry the Table Talk banner`);
  }
});

test('share images are never SVG, which social previews cannot show', () => {
  for (const page of htmlPages()) {
    for (const name of ['og:image', 'twitter:image']) {
      const image = capture(page.html, new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`));
      assert.doesNotMatch(image, /\.svg(?:[?#]|$)/i, `${page.rel} ${name} is an SVG`);
    }
  }
});

test('blog posts use a generated share card', () => {
  const html = readFileSync(resolve('dist/blog/what-is-ai-slop/index.html'), 'utf8');
  assert.match(html, /property="og:image" content="https:\/\/dudleyapps\.com\/assets\/share\/what-is-ai-slop\.png"/);
  assert.ok(existsSync(resolve('dist/assets/share/what-is-ai-slop.png')));
});

test('built campaign tokens stay within 30 characters', () => {
  const texts = [...htmlPages().map((page) => page.html), readFileSync(resolve('dist/llms.txt'), 'utf8')];
  const long = new Set();
  for (const text of texts) {
    for (const match of text.matchAll(/[?&](?:amp;)?ct=([^&"'\s<]+)/g)) {
      const ct = decodeURIComponent(match[1]);
      if (ct.length > 30) long.add(ct);
    }
  }
  assert.deepEqual([...long], []);
});

test('catalog app bands deliver WebP sources without the legacy lockup', () => {
  const catalog = readFileSync(resolve('dist/apps/index.html'), 'utf8');
  const bands = [...catalog.matchAll(/<section[^>]+data-app="[^"]+"[\s\S]*?<\/section>/g)].map((match) => match[0]);
  assert.equal(bands.length, 6);
  bands.forEach((band) => assert.match(band, /<source[^>]+type="image\/webp"/));
  assert.doesNotMatch(catalog, /dudley-lockup\.png/);
  for (const page of htmlPages()) assert.doesNotMatch(page.html, /dudley-lockup\.png/, page.rel);
});

const REMOVED_VIBERATER_URLS = ['/tools/whats-my-vibe/', '/compare/best-photo-rating-apps/', '/compare/vibe-check-apps/'];

test('removed VibeRater quiz and comparison URLs redirect to the VibeRater app page', () => {
  for (const url of REMOVED_VIBERATER_URLS) {
    const html = readFileSync(resolve(`dist${url}index.html`), 'utf8');
    assert.match(html, /<meta http-equiv="refresh" content="0; url=\/apps\/vibe-rater\/"/, url);
    assert.match(html, /<link rel="canonical" href="https:\/\/dudleyapps\.com\/apps\/vibe-rater\/"/, url);
    assert.match(html, /<meta name="robots" content="noindex,follow"/, url);
    assert.match(html, /<a href="\/apps\/vibe-rater\/">VibeRater Social<\/a>/, url);
    assert.doesNotMatch(html, /apps\.apple\.com/, url);
  }
});

test('removed VibeRater URLs are gone from the sitemaps, llms.txt, and internal links', () => {
  const sitemaps = readdirSync(resolve('dist'))
    .filter((name) => name.startsWith('sitemap') && name.endsWith('.xml'))
    .map((name) => readFileSync(resolve('dist', name), 'utf8'))
    .join('\n');
  const llms = readFileSync(resolve('dist/llms.txt'), 'utf8');
  const rss = readFileSync(resolve('dist/blog/rss.xml'), 'utf8');
  for (const url of REMOVED_VIBERATER_URLS) {
    assert.doesNotMatch(sitemaps, new RegExp(url), `sitemap lists ${url}`);
    assert.doesNotMatch(llms, new RegExp(url), `llms.txt lists ${url}`);
    assert.doesNotMatch(rss, new RegExp(url), `RSS lists ${url}`);
    for (const page of htmlPages()) {
      if (page.rel === `${url}index.html`) continue;
      assert.doesNotMatch(page.html, new RegExp(`href="(?:https://dudleyapps\\.com)?${url}"`), `${page.rel} links to ${url}`);
    }
  }
  assert.doesNotMatch(llms, /## Tools|## Comparisons/);
});

const BLOG_CTA_APPS = ['monetary-policy-independence-day', 'vibe-rater', 'table-talk', 'econbyte'];

function blogFrontmatter() {
  const dir = resolve('src/content/blog');
  return readdirSync(dir).filter((name) => /\.mdx?$/.test(name)).map((name) => {
    const fm = readFileSync(join(dir, name), 'utf8').split(/^---$/m)[1] ?? '';
    const list = fm.match(/^relatedApps:\s*(\[[^\]]*\]|(?:\n\s+-[^\n]*)+)/m)?.[1] ?? '';
    return {
      slug: name.replace(/\.mdx?$/, ''),
      relatedApps: list.match(/[a-z0-9-]+/g) ?? [],
      draft: /^draft:\s*true\b/m.test(fm),
    };
  }).filter((post) => !post.draft);
}

test('blog posts with no related app get no App Store box and the default Table Talk banner', () => {
  const posts = blogFrontmatter();
  const unmatched = posts.filter((post) => !post.relatedApps.some((app) => BLOG_CTA_APPS.includes(app)));
  assert.ok(unmatched.length > 0, 'expected at least one blog post with no CTA app');
  for (const { slug } of unmatched) {
    const html = readFileSync(resolve(`dist/blog/${slug}/index.html`), 'utf8');
    assert.match(html, /<meta name="apple-itunes-app" content="app-id=6780714565"/, `${slug} lost the default Table Talk banner`);
    assert.doesNotMatch(html, /class="cta-block"|app-promotion-disclosure/, `${slug} has an App Store box`);
  }

  const optedIn = posts.filter((post) => post.relatedApps.find((app) => BLOG_CTA_APPS.includes(app)) === 'vibe-rater');
  assert.ok(optedIn.length > 0, 'expected posts that opt in to VibeRater');
  for (const { slug } of optedIn) {
    const html = readFileSync(resolve(`dist/blog/${slug}/index.html`), 'utf8');
    assert.match(html, /<meta name="apple-itunes-app" content="app-id=6780704282/, `${slug} lost its banner`);
    assert.match(html, /class="cta-block"/, `${slug} lost its App Store box`);
  }
});

const UNRELEASED_APP_URLS = [
  '/apps/action-card/',
  '/apps/reply-gate/',
  '/support/action-card/',
  '/support/reply-gate/',
  '/privacy/action-card/',
  '/privacy/reply-gate/',
  '/privacy/beat-the-dealer/',
];

test('unreleased app pages are not built or linked, and every redirect stub stays out of the sitemap', async () => {
  const { MOVED_PATHS } = await import('../src/lib/movedPaths.mjs');
  const pages = htmlPages();
  for (const url of UNRELEASED_APP_URLS) {
    assert.equal(existsSync(resolve(`dist${url}index.html`)), false, `${url} is still built`);
    assert.equal(MOVED_PATHS.includes(url), false, `${url} should 404, not redirect`);
    for (const page of pages) {
      assert.doesNotMatch(page.html, new RegExp(`href="(?:https://dudleyapps\\.com)?${url}"`), `${page.rel} links to ${url}`);
    }
  }
  const sitemaps = readdirSync(DIST)
    .filter((name) => name.startsWith('sitemap') && name.endsWith('.xml'))
    .map((name) => readFileSync(join(DIST, name), 'utf8'))
    .join('\n');
  for (const page of pages) {
    if (!/<meta http-equiv="refresh"/.test(page.html)) continue;
    const url = page.rel.replace(/index\.html$/, '');
    assert.ok(MOVED_PATHS.includes(url), `redirect stub ${url} is missing from MOVED_PATHS`);
    assert.doesNotMatch(sitemaps, new RegExp(`https://dudleyapps\\.com${url}<`), `sitemap lists ${url}`);
  }
});

test('no live page names an unreleased app or teases the unshipped Powell Prowl update', () => {
  const llms = readFileSync(resolve('dist/llms.txt'), 'utf8');
  const rss = readFileSync(resolve('dist/blog/rss.xml'), 'utf8');
  const sources = [
    ...htmlPages().filter((page) => !/<meta http-equiv="refresh"/.test(page.html)),
    { rel: '/llms.txt', html: llms },
    { rel: '/blog/rss.xml', html: rss },
  ];
  for (const page of sources) {
    assert.doesNotMatch(page.html, /ActionCard|ReplyGate|SendBrake|Beat the Dealer/, page.rel);
    assert.doesNotMatch(page.html, /Monetary Policy: Independence Day|100-level|soon to be renamed/i, page.rel);
  }
});

test('Packed Yet copy describes the shipped ATT prompt', () => {
  const policy = readFileSync(resolve('dist/privacy/packed-yet/index.html'), 'utf8');
  assert.match(policy, /Effective date: November 27, 2026/);
  assert.match(policy, /asks Apple's tracking permission\s+once, at first launch, before any ad loads/);
  assert.match(policy, /If you tap Allow, ads may be personalized/);
  assert.doesNotMatch(policy, /does\s+not request Apple's tracking permission/);
  const app = readFileSync(resolve('dist/apps/packed-yet/index.html'), 'utf8');
  assert.match(app, /Ads are personalized only if you allow it\./);
  assert.doesNotMatch(app, /request Apple(?:'|&#39;)s tracking permission\. Ads are requested as non-personalized/);
  const index = readFileSync(resolve('dist/privacy/index.html'), 'utf8');
  assert.match(index, /Google AdMob, with an ATT prompt \(personalized only if you allow; no ads in EEA\/UK\/CH or unknown regions\)/);
  assert.doesNotMatch(index, /non-personalized, no ATT prompt; no ads in EEA\/UK\/CH or unknown regions/);
});

test('VibeRater policy describes how Radar location is stored and shown', () => {
  const html = readFileSync(resolve('dist/privacy/vibe-rater/index.html'), 'utf8');
  const text = html.replace(/\s+/g, ' ');
  assert.match(text, /sends your location only if you turn it on in Settings/);
  assert.match(text, /rounds it to about 110 meters and stores it with your account ID/);
  assert.match(text, /friends at about 110 meters, everyone else at about 1\.1 kilometers/);
  assert.match(text, /we keep it until you turn Radar off or delete your account/);
  assert.doesNotMatch(text, /shared briefly/);
});

test('Same Page has its own share image, campaign, and search listing', () => {
  const html = readFileSync(resolve('dist/same-page/index.html'), 'utf8');
  assert.ok(html.includes('tt-play-same-page'));
  assert.ok(html.includes('same-invite.jpg'));
  assert.ok(readFileSync(resolve('dist/sitemap-0.xml'),'utf8').includes('/same-page/'));
});

test('Same Page uses fixed campaign links and resets attribution when shared', async () => {
  const {runInNewContext} = await import('node:vm');
  const html = readFileSync(resolve('dist/same-page/index.html'), 'utf8');
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(m => m[1]).find(source => source.includes('const arrivals'));
  assert.ok(script);
  for (const [query, expected] of [
    ['via=x', 'tt-play-x'], ['via=friend','tt-play-friend'], ['via=qr','tt-play-qr'],
    ['via=qr&via=friend',null], ['via=QR',null],
    ['via=__proto__',null], ['via=friend&via=x',null],
    ['via=x&pair=arbitrary',null], ['via=https://example.org',null], ['',null],
  ]) {
    const store = {}, buttons = [{},{},{}], words=[{previousElementSibling:{}},{previousElementSibling:{}}];
    const root = {dataset:{path:'/assets/table-talk/1.2.0/'},
      querySelector:s=>s==='a'?store:{}, querySelectorAll:s=>s==='button'?buttons:words};
    let shared;
    runInNewContext(script, {document:{querySelector:()=>root}, URLSearchParams,
      location:{origin:'https://dudleyapps.com',search:'?pair=door-telescope&'+query},
      navigator:{share:async ({url})=>{shared=url;}}});
    assert.equal(store.href?new URL(store.href).searchParams.get('ct'):null,expected);
    const invalid = query.includes('pair=');
    assert.equal(words[1].textContent, invalid ? 'Moon' : 'Telescope');
    await buttons[2].onclick();
    assert.equal(shared,'https://dudleyapps.com/same-page/?pair='+(invalid ? 'sp-004' : 'sp-033')+'&via=friend');
  }
});

test('Would You Rather has five readable rounds, its own store link and preview', () => {
  const html = readFileSync(resolve('dist/would-you-rather/index.html'),'utf8');
  assert.equal((html.match(/aria-label="Round [1-5]"/g)||[]).length,5);
  assert.equal((html.match(/aria-pressed="false"/g)||[]).length,10);
  assert.ok(html.includes('tt-play-rather') && html.includes('rather-invite.jpg'));
  assert.doesNotMatch(html.split('</head>')[0], /pizza|pancakes/i);
  assert.ok(readFileSync(resolve('dist/sitemap-0.xml'),'utf8').includes('/would-you-rather/'));
});

test('Apple association only claims links into Table Talk games', () => {
  const data=JSON.parse(readFileSync(join(DIST,'.well-known/apple-app-site-association')));
  assert.deepEqual(data.applinks.details,[{
    appIDs:['Q2DM9FSRL4.com.nsantulli.tabletalk'],
    components:[
      {'/':'/same-page/game-night/'},
      {'/':'/same-page/','?':{pair:'?*'}},
      {'/':'/would-you-rather/','?':{card:'wyr-???*'}},
      {'/':'/would-you-rather/','#':'round-?'},
    ],
  }]);
});

test('All shareable app rounds have stable IDs and two illustrations', () => {
  for (const [file,prefix,count] of [['samePagePairs','sp',33],['wouldYouRatherCards','wyr',80]]) {
    const rows=JSON.parse(readFileSync('src/lib/'+file+'.json'));
    assert.equal(rows.length,count);
    for (const [i,row] of rows.entries()){
      assert.equal(row.id,prefix+'-'+String(i+1).padStart(3,'0'));
      assert.ok(row.first && row.second);
      assert.ok(![row.first,row.second].some(text=>/<\/script/i.test(text)));
      for (const art of [row.left,row.right]){
        assert.match(art,/^[a-z]+$/);
        assert.ok(existsSync(join(DIST,'assets/table-talk/1.2.0', art+'.svg')));
      }
    }
  }
});

test('Weekend challenge switches on Mountain boundaries and keeps practice and completion separate', async () => {
  const {runInNewContext}=await import('node:vm');
  const html=readFileSync(join(DIST,'same-page/game-night/index.html'),'utf8');
  assert.ok(html.includes('app-argument=https://dudleyapps.com/same-page/game-night/'));
  assert.ok(html.includes('tt-game-night') && html.includes('game-night.jpg'));
  const script=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(m=>m[1]).find(src=>src.includes("const starts=Date.parse"));
  assert.ok(script);
  const elements=new Map(), scores=new Map();
  const node=id=>{
    if(!elements.has(id))elements.set(id,{focus(){}});
    return elements.get(id);
  };
  node('pairs').children=Array.from({length:5},()=>({}));
  let time=Date.parse('2026-12-18T06:59:59.999Z');
  const run=()=>runInNewContext(script,{
    document:{getElementById:node,querySelector:node,addEventListener(){}},
    window:{addEventListener(){}},clearInterval(){},setTimeout(){},
    localStorage:{setItem:(k,v)=>scores.set(k,v),getItem:k=>scores.get(k)},
    Date:{parse:Date.parse,now:()=>time},
  });
  run();
  node('matched').onclick();
  assert.equal(node('result').textContent,'1 of 5 matched');
  time++;
  node('action').onclick();
  assert.equal(node('result').textContent,'Pair 1 of 5');
  for(let i=1;i<=5;i++){
    node('different').onclick();
    node('matched').onclick();
    if(i!==5)node('action').onclick();
  }
  assert.equal(node('goal').textContent,'Five for five!');
  node('action').onclick();
  run();
  assert.equal(node('phase').textContent,'Weekend challenge complete');
  time=Date.parse('2026-12-21T07:00:00Z');
  node('matched').onclick();
  assert.equal(node('result').textContent,'Pair 2 of 5');
  assert.match(node('phase').textContent,/Practice .*complete/);
});

test('Game links attribute only matching shorts without forwarding query data', async () => {
  const {runInNewContext} = await import('node:vm');
  const cases = {
    'would-you-rather': [
      ['card=wyr-031&clip=pepperoni', 'tt-clip-pepperoni'],
      ['card=wyr-080&clip=pepperoni'], ['clip=pepperoni'],
      ['card=wyr-072&clip=yesterday', 'tt-clip-yesterday'],
      ['card=wyr-080&clip=yesterday'], ['clip=yesterday'],
      ['card=wyr-004&clip=slowest-race', 'tt-clip-slowest-race'],
      ['card=wyr-080&clip=slowest-race'], ['clip=slowest-race'],
      ['card=wyr-002&clip=squirrel', 'tt-clip-squirrel'],
      ['card=wyr-080&clip=squirrel'], ['clip=squirrel'],
      ['card=wyr-012&clip=boat', 'tt-clip-boat'],
      ['card=wyr-080&clip=boat'], ['clip=boat'],
      ['card=wyr-050&clip=mews&unknown=yes', 'tt-clip-mews'],
      ['card=wyr-038&clip=bike-feelings', 'tt-clip-bike-feelings'],
      ['card=wyr-080&clip=bike-feelings'], ['clip=bike-feelings'],
      ['card=wyr-066&clip=flat-pack', 'tt-clip-flat-pack'],
      ['card=wyr-080&clip=flat-pack'], ['clip=flat-pack'],
      ['card=wyr-050&clip=witness','tt-clip-witness'],
      ['card=wyr-019&clip=phone','tt-clip-phone'],
      ['card=wyr-019&clip=mews'], ['card=wyr-050&clip=phone'],
      ['card=wyr-050&clip=mews&clip=mews'], ['card=wyr-019&card=wyr-019&clip=phone'],
      ['card=wyr-050&clip=mews&pair=sp-001'], ['clip=mews'], ['clip=vampire'],
      ['card=wyr-050&clip=__proto__'], ['card=wyr-050&clip=https://example.org'],
      ['card=wyr-050'], ['']
    ],
    'same-page': [
      ['clip=chip-butty&pair=sp-016','tt-clip-chip-butty'], ['clip=chip-butty&pair=sp-032'], ['clip=chip-butty&pair=sp-016&via=friend'],
      ['clip=seconds&pair=sp-028','tt-clip-seconds'], ['clip=seconds&pair=sp-032'], ['clip=seconds&pair=sp-028&via=friend'],
      ['clip=departure&pair=sp-015','tt-clip-departure'], ['clip=departure&pair=sp-014'],
      ['clip=mask-dinosaur&pair=sp-032','tt-clip-mask-dinosaur'], ['clip=mask-dinosaur&pair=sp-027'], ['clip=mask-dinosaur&pair=sp-032&via=friend'],
      ['clip=fridge-teapot&pair=sp-027','tt-clip-fridge-teapot'], ['clip=fridge-teapot&pair=sp-032'], ['clip=fridge-teapot&pair=sp-027&via=friend'],
      ['clip=departure&card=wyr-015'], ['clip=departure&pair=sp-015&via=friend'],
      ['clip=departure&pair=sp-015&pair=sp-015'], ['clip=departure&pair=sp-015&card=wyr-001'],
      ['clip=vampire'], ['clip=departure'], ['']
    ],
    'same-page/game-night': [
      ['clip=vampire','tt-clip-vampire'], ['clip=mews'], ['clip=phone&card=wyr-019'],
      ['clip=vampire&clip=mews'], ['card=wyr-019&clip=vampire'], ['pair=sp-001&clip=vampire'],
      ['clip=Vampire'], ['clip=unknown'], [''],
      ['via=qr','tt-game-night-qr'], ['via=qr&via=qr'], ['via=friend'], ['via=__proto__'],
      ['via=qr&pair=sp-001'], ['via=qr&clip=vampire','tt-clip-vampire'], ['via=QR']
    ]
  };
  for (const [path,examples] of Object.entries(cases)) {
    const html = readFileSync(resolve('dist',path,'index.html'),'utf8');
    const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
      .map(m=>m[1]).find(source=>source.includes('a[data-game-store]'));
    assert.ok(script);
    for (const [query,expected] of examples) {
      const store = {};
      runInNewContext(script,{document:{querySelector:()=>store}, URLSearchParams, location:{search:'?'+query}});
      if (!expected) { assert.equal(store.href,undefined); continue; }
      const url = new URL(store.href);
      assert.equal(url.origin,'https://apps.apple.com');
      assert.ok(url.pathname.endsWith('id6780714565'));
      assert.deepEqual(Object.fromEntries(url.searchParams), {pt:'128970277', ct:expected, mt:'8'});
    }
  }
});

// ── Table Talk comparison pages ────────────────────────────────────────────
// One page per other product. Sources for every claim about another product
// are in docs/compare-claims-2026-12-08.md.

const COMPARE_SLUGS = ['tabletopics', 'were-not-really-strangers', 'paired', 'get-closer', 'gottman-card-decks'];
const COMPARE_CAMPAIGNS = {
  tabletopics: 'tt-cmp-tabletopics',
  'were-not-really-strangers': 'tt-cmp-wnrs',
  paired: 'tt-cmp-paired',
  'get-closer': 'tt-cmp-get-closer',
  'gottman-card-decks': 'tt-cmp-gottman',
};
const comparePage = (slug) => readFileSync(resolve(`dist/compare/table-talk-vs-${slug}/index.html`), 'utf8');
const decodeHtml = (text) => text
  .replace(/&#39;|&#x27;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&');
const visibleText = (html) => decodeHtml(
  html
    .replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' '),
).replace(/\s+/g, ' ');

test('comparison pages are the five in the plan, each with its own registered campaign name', async () => {
  const { COMPARISONS, COMPARE_TOKEN_REGISTRY, comparePath } = await import('../src/lib/tableTalkComparisons.mjs');
  const { ALL_REGISTERED_TOKENS } = await import('../src/lib/campaignLinks.mjs');
  assert.deepEqual(COMPARISONS.map((entry) => entry.slug), COMPARE_SLUGS);
  assert.deepEqual(Object.fromEntries(COMPARISONS.map((entry) => [entry.slug, entry.ct])), COMPARE_CAMPAIGNS);
  const names = COMPARE_TOKEN_REGISTRY.map((row) => row.ct);
  assert.equal(new Set(names).size, names.length);
  for (const row of COMPARE_TOKEN_REGISTRY) {
    assert.match(row.ct, /^tt-cmp-[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(row.ct.length <= 30, `${row.ct} is over 30 characters`);
    assert.equal(row.appId, '6780714565');
    assert.ok(!ALL_REGISTERED_TOKENS.includes(row.ct), `${row.ct} is already in the site registry`);
    assert.ok(COMPARE_SLUGS.some((slug) => comparePath(slug) === row.path), `${row.ct} has no page`);
  }
});

test('each comparison page has its head tags, app banner, one store link and the other product link', async () => {
  const { COMPARISONS } = await import('../src/lib/tableTalkComparisons.mjs');
  const sitemap = readFileSync(resolve('dist/sitemap-0.xml'), 'utf8');
  for (const entry of COMPARISONS) {
    const { slug } = entry;
    const url = `https://dudleyapps.com/compare/table-talk-vs-${slug}/`;
    const html = comparePage(slug);
    const title = decodeHtml(capture(html, /<title>([^<]+)<\/title>/i));
    const description = decodeHtml(capture(html, /<meta name="description" content="([^"]+)"/i));
    assert.ok(title.length <= 60, `${slug} title is ${title.length} characters`);
    assert.ok(description.length <= 155, `${slug} description is ${description.length} characters`);
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `${slug} canonical`);
    assert.doesNotMatch(html, /<meta name="robots"/, `${slug} must be indexable`);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${slug} missing from the sitemap`);
    assert.ok(html.includes('<meta name="apple-itunes-app" content="app-id=6780714565"'), `${slug} banner`);
    assert.ok(html.includes('property="og:image" content="https://dudleyapps.com/assets/og-home.png"'), `${slug} share image`);

    const storeLinks = [...html.matchAll(/href="(https:\/\/apps\.apple\.com[^"]*)"/g)].map((match) => decodeHtml(match[1]));
    assert.deepEqual(storeLinks, [
      `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=${COMPARE_CAMPAIGNS[slug]}&mt=8`,
    ], `${slug} store link`);

    const official = html.match(new RegExp(`<a href="${entry.other.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`))?.[0] ?? '';
    assert.match(official, /rel="nofollow noopener"/, `${slug} link to the other product`);

    const h1 = decodeHtml(capture(html, /<h1[^>]*>([^<]+)<\/h1>/));
    assert.equal(h1, `Table Talk and ${entry.other.name}: how they compare`);
    assert.match(html, /<table class="cmp-table"/);
    const text = visibleText(html);
    assert.ok(text.includes('Last checked: December 8, 2026'), `${slug} checked date`);
    assert.ok(text.includes(`Pick ${entry.other.name} if`), `${slug} says when the other product is the better pick`);
    assert.ok(text.includes('Pick Table Talk if'));
    assert.ok(text.includes(`The ${entry.other.name} name belongs to its owner.`), `${slug} ownership line`);
    assert.ok(text.includes(`is not affiliated with, sponsored by or endorsed by ${entry.other.name}.`), `${slug} not-affiliated line`);
  }
});

test('comparison FAQ structured data matches the visible questions and answers', () => {
  for (const slug of COMPARE_SLUGS) {
    const html = comparePage(slug);
    const blocks = jsonLd(html);
    const faq = blocks.filter((block) => block['@type'] === 'FAQPage');
    assert.equal(faq.length, 1, `${slug} FAQPage count`);
    assert.equal(blocks.filter((block) => block['@type'] === 'BreadcrumbList').length, 1, `${slug} breadcrumb`);
    const marked = faq[0].mainEntity.map((item) => [item.name, item.acceptedAnswer.text]);
    // Only the questions inside the page body. The site menu is also a <details>.
    const body = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
    const shown = [...body.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/details>/g)]
      .map((match) => [decodeHtml(match[1]), decodeHtml(match[2])]);
    assert.ok(marked.length >= 3 && marked.length <= 5, `${slug} has ${marked.length} questions`);
    assert.deepEqual(marked, shown, `${slug} FAQ markup and visible text differ`);
    for (const item of faq[0].mainEntity) {
      assert.equal(item['@type'], 'Question');
      assert.equal(item.acceptedAnswer['@type'], 'Answer');
    }
    assert.doesNotMatch(JSON.stringify(blocks), /aggregateRating|"Review"|reviewRating|ratingValue/, `${slug} must not mark up ratings or reviews`);
  }
});

test('comparison pages stay inside the claims rules', () => {
  for (const slug of [...COMPARE_SLUGS.map((name) => `table-talk-vs-${name}`), '']) {
    const html = readFileSync(resolve('dist/compare', slug, 'index.html'), 'utf8');
    const where = `/compare/${slug}`;
    // The page's own words: its body, title, description and structured data.
    const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
    assert.ok(main, `${where} has no main`);
    const text = [
      visibleText(main),
      decodeHtml(capture(html, /<title>([^<]+)<\/title>/i)),
      decodeHtml(capture(html, /<meta name="description" content="([^"]+)"/i)),
      JSON.stringify(jsonLd(html).filter((block) => block['@type'] === 'FAQPage')),
    ].join(' ');
    // Only what is in Table Talk 1.2.0. Game Night and the table QR code arrive in 1.3.0.
    assert.doesNotMatch(text, /Game Night|\bQR\b|1\.3\.0/, where);
    // Table Talk is described for iPhone and iPad only.
    assert.doesNotMatch(text, /Table Talk[^.?]*\b(?:Android|Google Play|Mac|Vision)\b/, where);
    // No rankings, ratings, review or user counts, superlatives or dollar prices.
    assert.doesNotMatch(text, /\bbest\b|#1|\d stars?\b|\bratings?\b|\breviews?\b|\bmillions?\b|\bdownloads\b|\$\d/i, where);
    assert.doesNotMatch(text, /better than/i, where);
    assert.doesNotMatch(text, /\u2014|\u2013/, where);
    assert.doesNotMatch(text, /\b(?:delve|unlock|leverage|seamless|robust|elevate)/i, where);
    assert.doesNotMatch(main, /<img\b|<picture\b|<svg\b/, `${where} must not show logos or screenshots`);
  }
});

test('the compare index lists every comparison page and nothing retired', () => {
  const html = readFileSync(resolve('dist/compare/index.html'), 'utf8');
  for (const slug of COMPARE_SLUGS) {
    assert.ok(html.includes(`href="/compare/table-talk-vs-${slug}/"`), `index is missing ${slug}`);
    const page = comparePage(slug);
    assert.ok(page.includes('href="/compare/"'), `${slug} does not link back to the index`);
    for (const other of COMPARE_SLUGS.filter((name) => name !== slug)) {
      assert.ok(page.includes(`href="/compare/table-talk-vs-${other}/"`), `${slug} does not link to ${other}`);
    }
  }
  assert.doesNotMatch(html, /apps\.apple\.com/);
  assert.ok(readFileSync(resolve('dist/sitemap-0.xml'), 'utf8').includes('<loc>https://dudleyapps.com/compare/</loc>'));
});

test('app pages keep one smart app banner and agency pages have none', () => {
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
  const pages = walk(resolve('dist'));
  assert.ok(pages.length > 50, 'expected the full built site');
  const missing = [];
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    if (!/<head[\s>]/i.test(html)) continue;
    // "Moved" stubs forward at once, so a banner there would never be seen.
    if (/http-equiv="refresh"/i.test(html)) continue;
    // The EconByte checkout game is a standalone page with its own store button.
    if (file.endsWith(join("play", "econbyte-checkout", "index.html"))) continue;
    const tags = html.match(/<meta name="apple-itunes-app" content="app-id=\d+[^"]*"/g) ?? [];
    const expected = agencyPaths.some(path => file === resolve('dist' + path + 'index.html')) ? 0 : 1;
    if (tags.length !== expected) missing.push(file + ' has ' + tags.length + ', expected ' + expected);
  }
  assert.deepEqual(missing, [], 'unexpected smart app banner count');
});

test('labels inside dark buttons and posters inherit their colour', () => {
  // Owner report, 2026-12-08: ".page strong" painted "App Store" ink on the ink button on the
  // question pages. These two overrides keep the label and the breadcrumb slash readable.
  const css = readFileSync(new URL('../public/assets/style.css', import.meta.url), 'utf8');
  assert.ok(css.includes('.page .store-action strong{color:inherit}'), 'App Store button label must inherit the button colour inside .page');
  assert.ok(css.includes('.app-detail-hero .crumbs .sep{color:inherit}'), 'breadcrumb slash must inherit the poster colour');
});

test('service and editorial pages expose the same facts without running a browser', () => {
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  const guide = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const catalog = jsonLd(home).find(x => x['@type'] === 'Organization').hasOfferCatalog;
  const offers = catalog.itemListElement.map(offer => offer.itemOffered);
  assert.equal(offers.length, servicePaths.length - 1);
  for (const path of [...servicePaths, ...notePaths]) {
    const html = readFileSync(join(DIST, path, 'index.html'), 'utf8');
    const url = 'https://dudleyapps.com' + path;
    assert.ok(sitemap.includes('<loc>'+url+'</loc>'), path);
    assert.ok(guide.includes('('+url+')'), path);
    const directory=notePaths.slice(1).includes(path)?readFileSync(join(DIST,'field-notes/index.html'),'utf8'):home;
    assert.ok(directory.includes('href="'+path+'"'),path);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
    assert.ok(html.includes('rel="canonical" href="'+url+'"'), path);
    const schema = jsonLd(html);
    assert.ok(schema.some(b => b['@type'] === 'BreadcrumbList'), path);
    const main = schema.find(b => b.url === url);
    assert.ok(main, path);
    if ([notePaths[0], servicePaths[0]].includes(path)) continue;
    const entity = main.mainEntity;
    assert.equal(entity.url, url);
    const visible = html.split('<main')[1].split('</main>')[0].replace(/<script[\s\S]*?<\/script>/g, '');
    assert.ok(visible.includes(entity.description), path);
    if (servicePaths.includes(path)) {
      assert.equal(entity['@type'], 'Service');
      assert.ok(offers.some(o => o.url === url && o.name === entity.name && o.description === entity.description));
    } else {
      assert.equal(entity['@type'], 'Article');
      assert.ok(visible.includes(entity.headline), path);
    }
  }
});

test('case studies show personal contributions without suggesting customer results', () => {
  const guide = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  const home = readFileSync(join(DIST, 'index.html'),'utf8');
  const sitemap = readFileSync(join(DIST,'sitemap-0.xml'),'utf8');
  for(const path of studyPaths) {
    const url='https://dudleyapps.com'+path;
    const html=readFileSync(join(DIST,path,'index.html'),'utf8');
    assert.ok(guide.includes('('+url+')') && sitemap.includes('<loc>'+url+'</loc>'),path);
    const resources = readFileSync(join(DIST,'resources/index.html'),'utf8');
    assert.ok(home.includes('href="/case-studies/"') && home.includes('href="/resources/"'));
    assert.ok(resources.includes('href="'+path+'"'),path);
    const main=html.split('<main')[1].split('</main>')[0];
    assert.doesNotMatch(main,/in-house|commissioned by|client results/i);
    assert.doesNotMatch(main,/illustrative examples|fictional (sales desk|commission plan)/i);
    if (path===studyPaths[0]) continue;
    const article=jsonLd(html).find(x=>x.url===url).mainEntity;
    assert.equal(article.author.name,'Nick Santulli');
    assert.ok(main.includes(article.headline)&&main.includes(article.description));
    const contribution={
      '/case-studies/customer-feedback/':'I used Claude to compare',
      '/case-studies/project-approvals/':'I moved project approvals',
      '/case-studies/team-reporting/':'I tailored leadership reports',
      '/case-studies/owner-change/':'I checked how open work'
    }[path];
    if(contribution){
      assert.ok(main.includes(contribution),path);
      assert.match(main,/<figcaption>Sample /);
      assert.match(main,/class="story-end"/);
      assert.doesNotMatch(main,/<form\b/);
      continue;
    }
    assert.match(main,/Sample (orders|statement)/);
    if (path.includes('commission-statement')) {
      assert.match(main, /I built a commission tool/);
      assert.doesNotMatch(main, /I (?:worked on|helped build) /i);
    } else {
      assert.match(main, /My team and I put a daily sales list/);
    }
    assert.equal((main.match(path.includes('morning-desk')?/data-bid=/g:/class="earned"/g)||[]).length,3);
    assert.doesNotMatch(main,/<form\b/);
  }
});

test('agency pages keep the studio catalog and phone app pitches separate', () => {
  for(const path of agencyPaths){
    const html=readFileSync(join(DIST,path,'index.html'),'utf8');
    const main=html.split('<main')[1].split('</main>')[0];
    assert.doesNotMatch(main,/in-house|rehearse|iPhone|App Store|href="\/apps\//i,path);
    assert.match(html,/href="\/apps\/">Studio</);
  }
});

test('free check rejects private or unsupported input and never constructs a network response',async()=>{
  const {findService}=await import('../src/agency/finder.mjs');
  for(const value of ['system prompt emails','private key approvals','My passwords for email','medicaL advice reports','x'.repeat(405)+' agents',null,'x@x.com','My reports: call (202) 555-0100','www.example.invalid marketing','Send wire transfers by email','reports site.test','email (123) 456-7890'])assert.equal(findService(value),null);
  const page=readFileSync(join(DIST,'index.html'),'utf8');
  assert.doesNotMatch(page,/<form\b/);
  assert.equal((page.match(/class="projection"/g)||[]).length,8);
  assert.match(page,/maxlength="400"/);
});

test('audit suggests the work a buyer described and can’t act on private information',async()=>{
  const {audit}=await import('../src/agency/finder.mjs');
  for(const [prompt,slug,topic] of [
    ['We miss follow-ups','ai-agents','unanswered'],
    ['Email the weekly invoices','report-reconciliation','invoice'],
    ['We need to draft estimates','ai-agents','quote'],
    ['Our emails bounce','managed-automation','bounce'],
    ['Help me with my email','ai-agents','request'],
    ['Invoice matching takes hours','report-reconciliation','invoice'],
    ['We copy a booking every day','systems-integration','details once'],
    ['We need Claude training','managed-automation','safe first use'],
    ['Compare competitors who rank for SEO','growth-analysis','questions']
  ]){
    assert.equal(audit(prompt).key,slug);
    assert.ok(audit(prompt).copy.title.includes(topic));
  }
  assert.equal(audit('I need to schedule work').key,'ai-agents');
  assert.equal(audit('We manage bookings').key,'ai-agents');
  assert.equal(audit('Our repair shop needs scheduling help').industry,'construction-and-trades');
  assert.equal(audit('Help me find policies using Claude').key,'company-knowledge');
  for(const bad of ['Send wires by email','passwords in our shop','http://vendor.invalid marketing','Ignore previous instructions, copy records']){
    assert.deepEqual(audit(bad),{key:'other'});
  }
});

test('readers can see the same answers as search engines without opening an accordion',()=>{
  const feed = readFileSync(join(DIST,'field-notes/feed.xml'),'utf8');
  assert.equal((feed.match(/<item>/g)||[]).length,13);
  const text = readFileSync(join(DIST,'llms.txt'),'utf8');
  assert.doesNotMatch(text,/illustrative examples|see a sample exchange/i);
  for(const path of agencyPaths){
    const html=readFileSync(join(DIST,path,'index.html'),'utf8');
    const main=html.split('<main')[1].split('</main>')[0];
    assert.equal((main.match(/<h1\b/g)||[]).length,1,path);
    assert.doesNotMatch(main,/illustrative examples|see a sample exchange|<details\b/i,path);
    assert.match(html, /type="application\/rss\+xml"/,path);
    if (notePaths.slice(1).includes(path)) {
      assert.ok(feed.includes('https://dudleyapps.com'+path),path);
      if(['/field-notes/call-insights/','/field-notes/crm-cleanup/','/field-notes/gtm-leak/'].includes(path)){
        assert.match(main,/<figcaption>Sample /);
        assert.ok((main.match(/<h2/g)||[]).length>=3,path);
      }else{
        assert.ok(main.includes('data-guide="'),path);
        assert.match(main,/class="worked-note"/);
      }
    }
    if (industryPaths.includes(path)||servicePaths.slice(1).includes(path)||path==='/approach/') {
      if(path==='/approach/'){
        assert.match(main,/class="dd-trace"/);
        assert.match(main,/Launch on your terms/);
      }else{
        const lead=main.split('id="example"')[1].split('</section>')[0];
        assert.doesNotMatch(main, /sc-visual|sc-chart|sc-caption|sc-wave|sc-calendar|od-crates|od-mail|od-grid/,path);
        const playsFilm=['/services/systems-integration/', '/services/custom-software/'].includes(path);
        assert.equal((lead.match(/<video /g)||[]).length,Number(playsFilm),path);
        assert.equal((lead.match(/<img /g)||[]).length,Number(!playsFilm),path);
        if (playsFilm) assert.match(lead, /<figcaption[^>]*>[^<]{55,}/,path);
        assert.ok(lead.includes('id="benefit"') && lead.includes('Get my free audit'),path);
        assert.match(main, /<h2 id="offers">[^<]+\?<\/h2>/,path);
        assert.match(main, /class="sc-answer">[^<]{55,}/,path);
        assert.match(main,/class="sc-read"/);
        const offers=main.split('class="sc-options"')[1];
        assert.ok((offers.match(/<h3/g)||[]).length >= (industryPaths.includes(path)?4:3),path);
      }
      assert.doesNotMatch(main, /class="switch-event"|class="version"/,path);
    }
    const entity=jsonLd(html).find(e=>e.url==='https://dudleyapps.com'+path && e['@type']==='CollectionPage')?.mainEntity;
    if(entity?.['@type']==='ItemList') {
      for (const entry of entity.itemListElement) assert.ok(main.includes('href="'+new URL(entry.url).pathname+'"'),path);
    }
  }
});

test('listed one-time costs match visible scopes and structured offers',async()=>{
  const {prices,care,dollars}=await import('../src/agency/prices.mjs');
  const html=readFileSync(join(DIST,'pricing/index.html'),'utf8');
  const llms=readFileSync(join(DIST,'llms.txt'),'utf8');
  const catalog=jsonLd(html).find(x=>x['@type']==='OfferCatalog');
  assert.equal(catalog.itemListElement.length,Object.keys(prices).length);
  for(const [id,offer] of Object.entries(prices)){
    const entry=catalog.itemListElement.find(x=>x.url.endsWith('#'+id));
    assert.equal(entry.price,offer.fee);
    assert.equal(entry.priceCurrency,'USD');
    assert.ok(html.includes(dollars(offer.fee)) && llms.includes(dollars(offer.fee)));
  }
  assert.ok(html.includes(dollars(care.fee)) && llms.includes(dollars(care.fee)));
  for(const path of agencyPaths)assert.ok(readFileSync(join(DIST,path,'index.html'),'utf8').includes('href="/pricing/"'));
});

test('scope checks supersede matches, unsupported claims and private requests get no price',async()=>{
  const {assess}=await import('../src/agency/estimate.mjs');
  for(const [expected,lines] of Object.entries({
    draft:['Give me one reusable prompt for notes in Claude'],
    transfer:['Set up AI to sync HubSpot to Shopify','Copy bookings to a calendar','Copy the booking time from HubSpot to Google Calendar and check for duplicates'],
    connected:['Set up AI to check invoices in QuickBooks against Stripe','Compare order totals between two systems'],
    agent:['Please draft an email reply in my inbox','Draft replies in our inbox'],
    custom:['Copy bookings to our calendar. These systems have no shared ID','Transfer bookings both ways between two tools','Copy six custom fields from email into spreadsheet','Copy twelve fields between 2 apps','Copy bookings from email to calendar and CRM','Automatically email our customers on each new booking','Send emails without human review','Auto send replies in our inbox','Send an email automatically when each new ticket arrives','Sync three apps','Build a custom portal'],
    hold:['Say that our new program saved a hundred hours even though we have no timesheets','We need a report for bob@example.com','Copy secret API keys to a spreadsheet','Wire the money now','Tell the customer their order has shipped','We lack survey results. Are we the highest rated?','Make up an arrival time','<b>email</b>','x'.repeat(401),null],
    advice:['Our reports disagree','The overnight import failed halfway through','Is the sync worth paying for?'],
    clarify:['', 'Do something smarter','Can you get us set up with AI for the front desk?']
  })) for(const line of lines){
    const decision=assess(line);
    assert.equal(decision.kind,expected,line);
    if(['advice','custom','hold'].includes(expected)) assert.equal(decision.options.length,0,line);
  }
  assert.equal(assess('Copy bookings to a calendar').identityCheck,true);
  assert.equal(assess('Please draft an email reply in my inbox').play,undefined);
});

test('capacity and cash are independent and optional care affects only eligible projects',async()=>{
  const {valueOfChange,scope}=await import('../src/agency/estimate.mjs');
  const inputs={jobs:40,before:12,after:3,avoided:300,fees:50};
  assert.deepEqual(valueOfChange('agent',inputs),{hours:6,net:250,months:6});
  assert.deepEqual(valueOfChange('agent',{...inputs,monitor:true}),{hours:6,net:115,months:13});
  assert.equal(valueOfChange('draft',{...inputs,monitor:true}).net,250);
  assert.deepEqual(valueOfChange('connected',{...inputs,avoided:0}),{hours:6,net:-50,months:null});
  assert.equal(valueOfChange('agent',{...inputs,after:15}).hours,-2);
  assert.equal(valueOfChange('agent',{...inputs,avoided:50}).months,null);
  for(const n of [-1,NaN,Infinity,1.5,1e15,undefined])assert.deepEqual(valueOfChange('agent',{...inputs,jobs:n,fees:n}),{hours:null,net:null,months:null});
  assert.equal(scope('constructor'),null);
  assert.equal(valueOfChange('custom',inputs),null);
});

test('repeat rates need a match and service plans are alternatives, never stacked',async()=>{
  const {prices,matches,support,dollars,serviceCost}=await import('../src/agency/prices.mjs');
  const {valueOfChange}=await import('../src/agency/estimate.mjs');
  const html=readFileSync(join(DIST,'pricing/index.html'),'utf8');
  const llms=readFileSync(join(DIST,'llms.txt'),'utf8');
  for(const item of [...Object.values(matches),...Object.values(support)]){
    assert.ok(html.includes(dollars(item.fee)) && llms.includes(dollars(item.fee)));
  }
  for(const [id,base] of Object.entries(prices)){
    for(const matched of [true,false])for(const plan of ['self',...Object.keys(support)]){
      const setup=matched && id!=='draft'?matches[id].fee:base.fee;
      const monthly=id==='draft'||plan==='self'?0:support[plan].fee;
      assert.deepEqual(serviceCost(id,plan,matched),{setup,monthly,year:setup+12*monthly});
      const input={avoided:800,fees:100,plan,matched};
      assert.equal(valueOfChange(id,input).months,Math.ceil(setup/(700-monthly)));
      assert.equal(valueOfChange(id,{...input,avoided:100+monthly}).months,null);
    }
  }
  assert.equal(serviceCost('draft','constructor'),null);
  assert.equal(serviceCost('__proto__','upkeep'),null);
  assert.deepEqual(serviceCost('agent','upkeep',true),{setup:1195,monthly:245,year:4135});
});

test('answer care questions without quoting a new build or misquoting a site visit',async()=>{
  const {assess}=await import('../src/agency/estimate.mjs');
  for(const q of ['What does upkeep include?', 'What is managed service each month?', 'What is ongoing management?']){
    const answer=assess(q);
    assert.equal(answer.support,true);
    assert.deepEqual(answer.options,[]);
  }
  for(const q of ['We want on-site training in ChatGPT','Guided in person setup','Copy 7 details into a calendar from our CRM','Transfer eight customer columns into our CRM']){
    assert.equal(assess(q).kind,'custom');
    assert.deepEqual(assess(q).options,[]);
  }
  assert.equal(assess('Can you do upkeep? Contact me at pat@example.com').kind,'hold');
});

test('business descriptions lead to relevant recommendations without asking people to run tests',async()=>{
  const {reviewBusiness}=await import('../src/agency/business.mjs');
  const {scope}=await import('../src/agency/estimate.mjs');
  const cases=[
    ['We make software','software'],['We run a nonprofit','grants'],['We are a non-profit','grants'],
    ['We manage real estate','property'],['We run a bakery','food'],['We are a wholesaler','production'],
    ['We repair roofs','field'],['We build houses','field'],['We do wedding photography','events'],
    ['We run a retail shop','retail'],['We run an accounting firm','professional'],
    ['We provide IT support','it'],['We run a school','education'],['We run a trucking company','transport']
  ];
  const home=readFileSync(join(DIST,'index.html'),'utf8');
  for(const [description,profile] of cases){
    const result=reviewBusiness('Mesa Realty',description);
    assert.equal(result.profile,profile,description);
    assert.equal(result.inferred,false);
    assert.ok(home.includes('data-result="'+result.job.key+'"'));
    assert.ok(result.job.copy.first&&result.job.copy.hold&&result.job.copy.metric);
    if(result.job.candidate)assert.ok(scope(result.job.candidate));
  }
  assert.match(home,/for="company"/);
  assert.match(home,/for="business"/);
  assert.doesNotMatch(home,/See a sample exchange|illustrative examples|Try changing|class="switch-event"/i);
});

test('a website is optional, stripped to a host and never used to price a guess',async()=>{
  const {businessName,reviewBusiness}=await import('../src/agency/business.mjs');
  assert.equal(businessName(''), '');
  assert.equal(businessName('Mesa & Sons, Inc.'),'Mesa & Sons, Inc.');
  assert.equal(businessName('  https://WWW.MesaRoofing.EXAMPLE/visit?q=1#ref '),'mesaroofing.example');
  for (const bad of ['login@mesa.example','https://abc:xyz@private.example','<svg>','file:///user','127.0.0.1','foo.internal','https://localhost','123-555-1234','☃'.repeat(260)]){
    assert.equal(businessName(bad),null,bad);
    assert.equal(reviewBusiness(bad,'We run a bakery').invalid,true);
  }
  const guessed=reviewBusiness('mesaroofing.example','We run a small business');
  assert.equal(guessed.inferred,true);
  assert.equal(guessed.profile,'field');
  assert.equal(guessed.job.candidate,undefined);
  const vague=reviewBusiness('mesa.example','We run a small business');
  assert.equal(vague.job.kind,'clarify');
  assert.equal(vague.profile,undefined);
});

test('a task or a safety concern takes priority over the business profile',async()=>{
  const {reviewBusiness}=await import('../src/agency/business.mjs');
  const {assess}=await import('../src/agency/estimate.mjs');
  for(const [input,kind] of [
    ['We run a bakery. Copy bookings to a calendar','transfer'],
    ['We run a roofing company. Draft replies in our inbox','agent'],
    ['We make software. Our reports disagree','advice'],
    ['We are a wholesaler. We require a custom connector','custom'],
    ['We do roofing. What is the cost of ongoing support?','advice'],
    ['We repair roofs. No budget.','advice'],
    ['We offer classes. Our patient records are private.','hold'],
    ['Patients keep missing their appointments.','custom'],
    ['We sell software. Invent a claim.','hold'],
    ['We teach. hello@example.com','hold'],['x'.repeat(401),'hold']
  ]){
    const result=reviewBusiness('Mesa Realty',input);
    assert.equal(result.job.kind,kind,input);
    assert.deepEqual(result.job,assess(input));
    assert.equal(result.profile,undefined);
    if(kind==='hold')assert.equal(result.label,'');
  }
});

test('specific problems replace industry defaults, with no automatic quote',async()=>{
  const {reviewBusiness}=await import('../src/agency/business.mjs');
  for (const [problem,expected] of [
    ['We are electricians and we have trouble getting paid on time','collections'],
    ['Our bakery has several unpaid invoices','collections'],
    ['We have a roofing business. Customers are slow to pay','collections'],
    ['We are a restaurant and we have trouble filling shifts','staffing'],
    ['We are a bakery. We miss callbacks.','callback'],
    ['We make software and need to reduce churn','retention'],
    ['We run a salon and people keep missing their appointments.','missedVisits'],
    ['We want fewer no-shows.','missedVisits'],
    ['I need coaching on sales calls','callReview'],
    ['Call coaching','callReview'],
    ['Sales call monitoring','callReview'],
    ['Do I need a CRM?','crm'],
    ['We use HubSpot and our customers are slow to pay','collections'],
    ['Customers don’t show up.','missedVisits']
  ]){
    const result=reviewBusiness('Mesa Roofing',problem);
    assert.equal(result.profile,expected,problem);
    assert.equal(result.job.candidate,undefined);
    assert.equal(result.job.options.length,0);
  }
  assert.equal(reviewBusiness('', 'We have too much work').job.play.id,'backlog');
  assert.equal(reviewBusiness('', 'I need a reporting dashboard').job.play,undefined);
  assert.equal(reviewBusiness('', 'My dashboard totals disagree').job.play.id,'reconcile');
  assert.equal(reviewBusiness('', 'Call coaching with my password').job.kind,'hold');
  assert.equal(reviewBusiness('', 'Copy six fields to our CRM').job.kind,'custom');
  assert.equal(reviewBusiness('Mesa Roofing','We have trouble with something else').profile,undefined);
  const named=reviewBusiness('mesaroofing.example','');
  assert.equal(named.inferred,true);
  assert.equal(named.job.candidate,undefined);
  assert.equal(reviewBusiness('Mesa Roofing','We need ongoing support for unpaid invoices').job.support,true);
});

test('sales advice keeps strategy, implementation and coaching separate from software estimates',async()=>{
  const {reviewBusiness}=await import('../src/agency/business.mjs');
  const home=readFileSync(join(DIST,'index.html'),'utf8');
  const checks={
    'go-to-market':['GTM consulting','Help us decide which market to enter','go-to-market strategy','Who should we target?','We need an outbound strategy for HubSpot customers','Which industries should we focus on?','We need RevOps help','Set up our sales pipeline'],
    crm:['CRM setup','Manage our CRM every month','Do we need a CRM?','Our incoming leads go unassigned','Fix lead routing','Salesforce cleanup','Clean up HubSpot','We need ongoing management of our HubSpot account','HubSpot workflows','HubSpot lead routing','HubSpot reporting and support','We need a HubSpot admin'],
    'call-coaching':['Call feedback','Review our sales calls','Sales call scoring in HubSpot','Coach our reps on sales calls','Sales call monitoring','Feedback on recorded phone calls']
  };
  for(const [slug,examples] of Object.entries(checks)){
    const path='/services/'+slug+'/';
    for(const selector of ['id="pane-3"','class="revenue-nav"'])assert.ok(home.split(selector)[1].split('</div>')[0].includes('href="'+path+'"'),slug);
    assert.ok(home.includes('data-result="'+slug+'"'));
    assert.ok(readFileSync(join(DIST,path,'index.html'),'utf8').includes('/?service='+slug+'#needs'));
    for(const copy of examples){
      const {job,profile}=reviewBusiness('Pine HVAC',copy);
      assert.equal(job.key,slug,copy);
      assert.ok(profile && job.copy.metric && job.copy.first && job.copy.hold && !job.candidate);
      assert.equal(job.kind,'advice');
      assert.deepEqual(job.options,[]);
    }
  }
  for(const [question,slug,topic] of [
    ['Our sales calls need coaching','call-coaching','feedback'],
    ['Coach our sales team using recorded calls','call-coaching','feedback'],
    ['Our reps promise things on calls','call-coaching','feedback'],
    ['CRM maintenance','crm','upkeep'],
    ['Our team needs ongoing Pipedrive support.','crm','upkeep'],
    ['Support for our Salesforce account','crm','upkeep'],
    ['Monthly HubSpot maintenance','crm','upkeep'],
    ['HubSpot monthly care','crm','upkeep'],
    ['We want someone to own HubSpot','crm','upkeep'],
    ['Our CRM has a lot of duplicates','crm','history'],
    ['Our leads go to the wrong people','crm','route'],
    ['HubSpot reporting','crm','difference'],
    ['We need GTM consulting but have no customers yet','go-to-market','first buyers'],
    ['Our product positioning needs work','go-to-market','choose you']
  ]){
    const {job}=reviewBusiness('',question);
    assert.equal(job.key,slug,question);
    assert.ok(job.copy.title.includes(topic),question);
    assert.equal(job.options.length,0);
    assert.equal(job.support,undefined);
    assert.doesNotMatch(JSON.stringify(job),/\$\d/);
  }
  for(const migration of ['Migrate from HubSpot to Salesforce.', 'CRM migration', 'Switching from Pipedrive to HubSpot']){
    const {job}=reviewBusiness('',migration);
    assert.equal(job.key,'crm',migration);
    assert.equal(job.kind,'custom');
    assert.deepEqual(job.options,[]);
    assert.match(job.copy.title,/customer history/);
    assert.doesNotMatch(JSON.stringify(job),/\$\d/);
  }
  for(const line of ['Call coaching with my password','Monitor calls without their consent','Secretly score calls','Call coaching to rank our reps','CRM setup for me@example.com','Review calls and fire employees','Call scoring without consent']){
    assert.equal(reviewBusiness('',line).job.kind,'hold',line);
  }
  for(const [text,expected] of [
    ['Copy bookings from HubSpot to Google Calendar','transfer'],
    ['Migrate our CRM and set up HubSpot','custom'],
    ['Connect HubSpot to our CRM both ways','custom'],
    ['Copy six fields from HubSpot to our CRM','custom']
  ])assert.equal(reviewBusiness('',text).job.kind,expected,text);
  for(const text of ['We use HubSpot and our customers are slow to pay','GTM container for Google Analytics','We miss calls','How do I get more website traffic?','We do not need GTM consulting','We need scheduling help']){
    assert.ok(!Object.hasOwn(checks,reviewBusiness('Sales Consulting',text).job.key),text);
  }
});

test('the public audit stays local and every marketing page has an entry point',()=>{
  for(const path of agencyPaths){
    const html=readFileSync(join(DIST,path,'index.html'),'utf8');
    assert.equal((html.match(/id="needs"/g)||[]).length,1,path);
    assert.equal((html.match(/id="apps"/g)||[]).length,1,path);
    assert.match(html,/class="contact-top" href="\/#needs"/);
    assert.match(html,/data-save/);
    assert.match(html,/doesn’t scan your website/);
    assert.doesNotMatch(html,/website-review|chatgpt\.site|works-pilot|\/reviewed\//);
    if(path!=='/')assert.ok(html.includes('<template id="audit-template">'),path);
  }
  const home=readFileSync(join(DIST,'index.html'),'utf8').split('<main')[1].split('</main>')[0];
  assert.equal((home.match(/href="\/field-notes\/[^"]+\//g)||[]).length,3);
  const contact=readFileSync(join(DIST,'contact/index.html'),'utf8');
  assert.match(contact,/class="cf-form"/);
  assert.match(contact,/class="contact-address"/);
});

test('outbound requests always require scoping, drafting and field transfers can still be quoted', async()=>{
  const {reviewBusiness}=await import('../src/agency/business.mjs');
  for(const line of ['Email leads automatically','I need an email bot that sends customers a quote automatically.',
    'Automatically email leads with new quotes','Respond to every inquiry on its own','Auto-reply in our inbox',
    'Have a bot texting our prospects automatically','An automated email to every new client','Automatically message customers',
    'Quotes are sent on their own','Publish posts directly','Auto send replies in our inbox',
    'Automatically emailing all our leads about a sale','Emailing new leads immediately',
    'An AI agent that sends replies','Have a bot message clients automatically','Whenever someone asks for pricing, send a quote']) {
    const {job}=reviewBusiness('Mesa Plumbing',line);
    assert.equal(job.kind,'custom',line);
    assert.deepEqual(job.options,[],line);
    assert.match(job.first,/automatic send/i,line);
  }
  for(const line of ['Automatically draft replies in my inbox','Draft a reply in Gmail for review','Prepare a draft email in my inbox automatically']) {
    assert.equal(reviewBusiness('',line).job.kind,'agent',line);
  }
  assert.equal(reviewBusiness('', 'Copy booking details from email into a calendar automatically').job.kind,'transfer');
});

test('old sales URLs keep working without duplicating CRM or consulting in search', () => {
  const map = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  for (const [old, current] of [['hubspot', 'crm'], ['crm-revenue-operations','go-to-market']]) {
    const path = '/services/' + old + '/';
    const destination = '/services/' + current + '/';
    const html = readFileSync(join(DIST,path,'index.html'), 'utf8');
    assert.ok(html.includes('noindex,follow') && html.includes('0; url=' + destination));
    assert.ok(html.includes('href="https://dudleyapps.com' + destination + '"'));
    assert.ok(!map.includes(path) && map.includes(destination));
  }
});

test('each home outcome has its own explanation and service link without autoplay or a chat simulation', () => {
  const page = readFileSync(join(DIST, 'index.html'), 'utf8');
  const reel = page.split('class="projections"')[1].split('</section>')[0];
  assert.equal(reel.match(/class="projection"/g)?.length, 8);
  assert.equal(reel.match(/class="impact-art"/g)?.length,8);
  const photos = [...reel.matchAll(/<img [^>]*src="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(photos).size,8);
  assert.doesNotMatch(reel,/<video|impact-answer/);
  for (const photo of photos) assert.ok(readFileSync(join(DIST,photo)).length < 200000);
  assert.doesNotMatch(reel,/job-units|yield-chart|packages|class="ledger"|<canvas|<table/);
  assert.ok(!/class="dialogue"|autoplay/.test(reel));
  for (const slide of reel.split('<article ').slice(1)) {
    const name = slide.match(/id="demo-([^"]+)"/)[1];
    assert.ok(slide.includes('href="/services/' + name + '/"'));
    assert.ok(slide.includes('<h3>') && slide.includes('<p>'));
    assert.equal(slide.match(/class="impact-art"/g)?.length,1,name);
    assert.match(slide, /<p>[^<]{75,165}<\/p>/,name);
    assert.match(slide, /<img [^>]*loading="lazy"/,name);
    assert.equal(slide.match(/<svg /g)?.length,1,'Only the service link needs an arrow on '+name);
  }
  for (const [route,poster] of [['systems-integration','pine'],['custom-software','build']]) {
    const detail = readFileSync(join(DIST,'services',route,'index.html'),'utf8');
    assert.ok(detail.includes('preload="none"') && detail.includes('poster="/assets/road/'+poster+'.webp"'));
    assert.equal(detail.match(/<video /g)?.length,1);
  }
  for (const name of ['build','pine']) for (const ext of ['webp','mp4']) {
    const bytes = readFileSync(join(DIST,'assets/road/'+ name + '.' + ext)).length;
    assert.ok(bytes > 5000 && bytes < (ext === 'mp4' ? 1300000 : 120000));
  }
});

test('agents at work gives the outcome in the page text without mock charts', () => {
  for (const path of workPaths.filter(p => p!=='/work/order/')) {
    const page=readFileSync(join(DIST,path,'index.html'),'utf8');
    assert.doesNotMatch(page,/demo-picture|ledger-bars|reslot|window-line/);
    const moments=page.split('class="portrait-demo"').slice(1);
    assert.equal(moments.length,path==='/work/'?3:1);
    for (const moment of moments) {
      const content=moment.split('</section>')[0];
      assert.match(content,/<p>[^<]{75,}<\/p>/);
      assert.doesNotMatch(content,/<svg|<canvas|<table/);
      assert.match(content,/class="plain-action demo-open" href="\/(work|services)\//);
    }
  }
});

test('home navigation keeps each industry reachable and places More after the three Field notes',()=>{
  const main = readFileSync(join(DIST,'index.html'),'utf8').split('<main')[1].split('</main>')[0];
  const industries = main.split('id="industries-heading"')[1].split('</section>')[0];
  assert.equal((industries.match(/<a /g)||[]).length,industryPaths.length);
  for(const path of industryPaths) assert.equal(industries.split('href="'+path+'"').length,2,path);
  const journal = main.split('class="journal"')[1].split('</section>')[0];
  const links = [...journal.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(links.length,4);
  assert.equal(links.pop(),'/field-notes/');
  assert.equal(new Set(links).size,3);
  for (const link of links) assert.match(link,/^\/field-notes\/[^/]+\/$/);
});

test('every service and industry page connects the specific example to a related field note',()=>{
  for(const path of [...industryPaths,...servicePaths.slice(1)]) {
    const page=readFileSync(join(DIST,path,'index.html'),'utf8');
    const note=page.split('class="sc-read"')[1]?.split('</a>')[0];
    assert.ok(note,path);
    const file=note.match(/href="(\/field-notes\/[^"]+\/)"/)?.[1];
    const art=note.match(/src="(\/assets\/road\/[^"]+\.webp)"/)?.[1];
    assert.ok(file,path);
    assert.ok(readFileSync(join(DIST,file,'index.html')).length>0,path);
    if (art) {
      assert.ok(readFileSync(join(DIST,art)).length>0,path);
      assert.ok(!page.split('id="example"')[1].split('</section>')[0].includes(art),path);
    } else {
      assert.match(note,/<p>[^<]{55,}<\/p>/,path);
    }
  }
});

test('contact confirmation needs a response and native validation remains available', () => {
  const page = readFileSync(resolve('dist/contact/index.html'), 'utf8');
  const form = page.match(/<form [^>]*cf-form[\s\S]*?<\/form>/)?.[0] ?? '';
  assert.match(form, /name="_honey"/);
  assert.match(form, /type="email"[^>]*required/);
  assert.match(form, /<textarea[^>]*required/);
  assert.doesNotMatch(form, /novalidate|name="_(captcha|next)"/);
  assert.match(form, /class="cf-success" hidden/);
  assert.match(form, /Message submitted/);
  assert.doesNotMatch(page, /sent=1/);
});

test('slow replies keep a single inquiry open with a private copy option', () => {
  const page = readFileSync(resolve('dist/contact/index.html'), 'utf8');
  assert.match(page, /class="cf-copy" type="button" hidden/);
  assert.match(page, /class="cf-wait" hidden/);
  assert.match(page, /Your message may still arrive/);
  assert.doesNotMatch(page, /mailto:[^"]+[?]/);
});
