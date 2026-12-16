import { getCollection } from 'astro:content';
import { industries, industryUrl } from '../agency/solutions';
import { studies } from '../agency/studies';
import { examples } from '../agency/examples';
import { services, notes } from '../agency/services';
import { abs, SUPPORT_EMAIL, CONTACT_EMAIL } from '../consts';
import { appStoreCampaignUrl, LLMS_APP_STORE_TOKENS } from '../lib/campaignLinks.mjs';
import { englishList, liveApps } from '../lib/liveApps.mjs';
import { getPublishedPosts } from '../lib/blog';
import { eligibleTopicHubs } from '../lib/topics';

export async function GET() {
  const posts = await getPublishedPosts();
  const apps = liveApps(await getCollection('apps'));

  const appLines = apps.map((app) => {
    const data = app.data;
    const ownedPage = !data.developedFor && data.landingPage !== false ? abs(`/apps/${app.id}/`) : '';
    const name = ownedPage ? `[${data.name}](${ownedPage})` : data.name;
    const token = LLMS_APP_STORE_TOKENS[data.appStoreId];
    if (!token) throw new Error(`Missing llms.txt campaign token for ${data.name} (${data.appStoreId})`);
    const store = ` [Download on the App Store](${appStoreCampaignUrl(data.appStoreId, token)}).`;
    return `- ${name}: ${data.description} Live on the App Store. ${data.operatingSystem}. ${data.accountSummary} ${data.offlineSummary} ${data.pricingSummary}${store}`;
  }).join('\n');

  const liveCatalog = englishList(
    apps
      .filter((app) => !app.data.developedFor && app.data.landingPage !== false)
      .map((app) => app.data.name),
  );

  const topicLines = eligibleTopicHubs(posts)
    .map((hub) => `- [${hub.title}](${abs(`/blog/topics/${hub.slug}/`)}): ${hub.description} ${hub.posts.length} articles.`)
    .join('\n');

  const blogLines = posts
    .slice(0, 12)
    .map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}/`)}): ${p.data.description}`)
    .join('\n');

  const body = `# Dudley Development

> Dudley Development is a systems integration and AI development agency in Colorado Springs, Colorado. It builds and manages AI teammates, private and shared knowledge systems, growth analysis, custom software and legacy integrations for US businesses. Implementation is scoped and priced individually. Ongoing support is optional.

## [Services](${abs('/services/')})

${services.map(item=>`- [${item.name}](${abs('/services/'+item.slug+'/')}): ${item.description}`).join('\n')}

## [Industries](${abs('/industries/')})

${industries.map(i=>`- [${i.name}](${abs(industryUrl(i.slug))}): ${i.intro}`).join('\n')}

## [Resources](${abs('/resources/')})

- [Interactive order example](${abs('/work/order/')})
- [Find a service](${abs('/#needs')}): Match a task to a service in your browser.

The illustrative examples run in the browser on fictional records. They describe no actual client outcomes.

## [Case studies](${abs('/case-studies/')})

These are Nick Santulli’s own in-house projects as an employee. The interactive illustrations use fictional records.

${studies.map(s=>`- [${s.title}](${abs('/case-studies/'+s.slug+'/')}): ${s.intro}`).join('\n')}

## [Field notes](${abs('/field-notes/')})

${notes.map(item=>`- [${item.title}](${abs('/field-notes/'+item.slug+'/')}): ${item.intro}`).join('\n')}

## Business workflows

- [Approach and access](${abs('/approach/')})
- [Examples with fictional records](${abs('/work/')})
${examples.map(e=>`- [${e.agent}](${abs('/work/'+e.slug+'/')}): ${e.prompt}`).join('\n')}
- [Founder](${abs('/about/nick-santulli/')})
- [Project inquiries](${abs('/contact/')})

## App studio

Dudley Development, LLC also builds and publishes iPhone games, conversation cards, plain-language learning apps, and everyday utilities. The live catalog includes ${liveCatalog}. Each app page states its release status, price model, account requirement, offline behavior, and privacy boundary.

## Apps

${appLines}

## Blog topics

${topicLines}

## Recent articles

The Dudley Blog publishes sourced articles on App Store mechanics, iPhone privacy and AI media. Full index: ${abs('/blog/')} (RSS: ${abs('/blog/rss.xml')}).

${blogLines}

## About

Dudley Development is the public-facing studio name of Dudley Development, LLC. [Nick Santulli](${abs('/about/nick-santulli/')}) is the founder of Dudley Development. Every app Dudley has published on the App Store is free to download; optional purchases are described on each app page. Client work built for other brands is identified as client work and is not part of the Dudley catalog. Account needs, cloud storage, analytics, advertising, and tracking behavior vary by app and are disclosed in each app's privacy policy. Dudley Development does not sell personal information.

## Contact

- Support: ${SUPPORT_EMAIL}
- General: ${CONTACT_EMAIL}
- Privacy policies: ${abs('/privacy/')}
- Website: ${abs('/')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
