import {prices,matches,support,dollars,terms} from '../agency/prices.mjs';
import { industries, industryUrl } from '../agency/solutions';
import { decisions } from '../agency/decisions';
import { studies } from '../agency/studies';
import { examples } from '../agency/examples';
import { services, notes } from '../agency/services';
import { abs, CONTACT_EMAIL } from '../consts';

export async function GET() {
  const body = `# Dudley Development

> Dudley Development is a systems integration and AI development agency in Colorado Springs, Colorado. It builds and manages AI teammates, private and shared knowledge systems, growth analysis, custom software and legacy integrations for US businesses. See project scopes and one-time estimates in USD below. Ongoing support is optional.

## [Free business audit](${abs('/#needs')})

Describe a business or a task. A company name or domain is optional. The browser uses the supplied description to suggest a first project. It never visits the domain or sends an inquiry. Where a scope fits, compare setup costs, optional monthly care and cash payback.

## [Project pricing](${abs('/pricing/')})

${Object.values(prices).map(p=>'- '+p.name+' '+dollars(p.fee)+' · '+p.time+'. '+p.scope).join('\n')}
- Only if Dudley confirms a tested match. ${Object.entries(matches).map(([key,m])=>prices[key].name+' '+dollars(m.fee)+'. To qualify, '+m.fit).join(' ')}
- Optional service for one connected workflow or agent. One plan per month. Extra work needs approval. No subscription required.
${Object.values(support).map(p=>'- '+p.name+' '+dollars(p.fee)+' per month. '+p.scope).join('\n')}
- ${terms} Confirm scope and price before starting.

## [Services](${abs('/services/')})

${services.map(item=>`- [${item.name}](${abs('/services/'+item.slug+'/')}): ${item.description}`).join('\n')}

## [Industries](${abs('/industries/')})

${industries.map(i=>`- [${i.name}](${abs(industryUrl(i.slug))}): ${decisions[i.slug].method}`).join('\n')}

## [Resources](${abs('/resources/')})

- [Interactive order example](${abs('/work/order/')})
- [Free workflow audit](${abs('/#needs')}): Get a first recommendation with a safeguard, a measure of success and a budget when the work fits a listed project. The check uses local rules and never submits the description.

See how a price change, a late pickup or a return affects an order. Calculations run in the browser.

## [Case studies](${abs('/case-studies/')})

Nick describes his role in each project. You can try each workflow with practice data.

${studies.map(s=>`- [${s.title}](${abs('/case-studies/'+s.slug+'/')}): ${s.intro}`).join('\n')}

## [Field notes](${abs('/field-notes/')})

${notes.map(item=>`- [${item.title}](${abs('/field-notes/'+item.slug+'/')}): ${item.intro}`).join('\n')}

[Field notes RSS feed](${abs('/field-notes/feed.xml')})

## Business workflows

- [Approach and access](${abs('/approach/')})
- [Agents at work](${abs('/work/')})
${examples.map(e=>`- [${e.agent}](${abs('/work/'+e.slug+'/')}): ${e.prompt}`).join('\n')}
- [Meet Nick Santulli](${abs('/about/nick-santulli/')})
- [Project inquiries](${abs('/contact/')})

## Contact

- Project inquiries: ${CONTACT_EMAIL}
- Privacy: ${abs('/privacy/')}
- [Studio](${abs('/apps/')})
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
