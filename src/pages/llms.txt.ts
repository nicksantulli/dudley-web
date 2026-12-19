import {prices,matches,support,dollars,terms} from '../agency/prices.mjs';
import { industries, industryUrl } from '../agency/solutions';
import { sectorPages } from '../agency/catalog';
import { allCases as studies,allNotes as notes } from '../agency/editorial';
import { examples } from '../agency/examples';
import { services } from '../agency/services';
import { abs, CONTACT_EMAIL } from '../consts';

export async function GET() {
  const body = `# Dudley Development

> Get answers to customers sooner, find missed work and check the numbers behind a decision. Dudley Development in Colorado Springs builds and manages AI agents, connects existing software and develops custom tools for US businesses. Dudley also advises sales teams on go-to-market strategy, CRM operations, HubSpot and call coaching. Compare setup estimates and optional support below.

## [Free business audit](${abs('/#needs')})

Describe a business or a task. A company name or domain is optional. The browser uses the supplied description to suggest a first project. It never visits the domain or sends an inquiry. Where a scope fits, compare setup costs, optional monthly care and cash payback.

## [Project pricing](${abs('/pricing/')})

${Object.values(prices).map(p=>'- '+p.name+' '+dollars(p.fee)+' · '+p.time+'. '+p.scope).join('\n')}
- Go-to-market consulting, CRM management, HubSpot services and Call Insights are scoped separately. Combined projects in sales and marketing, company knowledge and custom operations are quoted by scope.
- Lower estimates apply only when Dudley can reuse a tested setup. ${Object.entries(matches).map(([key,m])=>prices[key].name+' '+dollars(m.fee)+'. To qualify, '+m.fit).join(' ')}
- Optional service for one connected workflow or agent. One plan per month. Extra work needs approval. No subscription required.
${Object.values(support).map(p=>'- '+p.name+' '+dollars(p.fee)+' per month. '+p.scope).join('\n')}
- ${terms} Confirm scope and price before starting.

## [Services](${abs('/services/')})

${services.map(item=>`- [${item.name}](${abs('/services/'+item.slug+'/')}): ${item.description}`).join('\n')}

## [Industries](${abs('/industries/')})

${industries.map(i=>`- [${i.name}](${abs(industryUrl(i.slug))}): ${sectorPages[i.slug].description}`).join('\n')}

## [Resources](${abs('/resources/')})

- [See what’s left of a sale after costs and returns](${abs('/work/order/')})
- [Free business audit](${abs('/#needs')}): Get a first recommendation with a safeguard, a measure of success and a budget when the work fits a listed project. The check uses local rules and never submits the description.

## [Case studies](${abs('/case-studies/')})

Nick Santulli built a commission tool that lets reps trace a change in pay to a sale. He and his team also introduced a daily sales list. Other studies cover account transitions, project approvals, customer feedback and team reporting. The examples use sample records.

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
