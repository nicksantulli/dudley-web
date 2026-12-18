import { industries, industryUrl } from '../agency/solutions';
import { studies } from '../agency/studies';
import { examples } from '../agency/examples';
import { services, notes } from '../agency/services';
import { abs, CONTACT_EMAIL } from '../consts';

export async function GET() {
  const body = `# Dudley Development

> Dudley Development is a systems integration and AI development agency in Colorado Springs, Colorado. It builds and manages AI teammates, private and shared knowledge systems, growth analysis, custom software and legacy integrations for US businesses. Implementation is scoped and priced individually. Ongoing support is optional.

## [Services](${abs('/services/')})

${services.map(item=>`- [${item.name}](${abs('/services/'+item.slug+'/')}): ${item.description}`).join('\n')}

## [Industries](${abs('/industries/')})

${industries.map(i=>`- [${i.name}](${abs(industryUrl(i.slug))}): ${i.intro}`).join('\n')}

## [Resources](${abs('/resources/')})

- [Interactive order example](${abs('/work/order/')})
- [Free workflow audit](${abs('/#needs')}): Get a first recommendation with a safeguard and a measure of success. The check uses local rules and never submits the description.

The illustrative examples run in the browser on fictional records. They describe no actual client outcomes.

## [Case studies](${abs('/case-studies/')})

Interactive examples use fictional records. The author describes his own role in each project.

${studies.map(s=>`- [${s.title}](${abs('/case-studies/'+s.slug+'/')}): ${s.intro}`).join('\n')}

## [Field notes](${abs('/field-notes/')})

${notes.map(item=>`- [${item.title}](${abs('/field-notes/'+item.slug+'/')}): ${item.intro}`).join('\n')}

## Business workflows

- [Approach and access](${abs('/approach/')})
- [Examples with fictional records](${abs('/work/')})
${examples.map(e=>`- [${e.agent}](${abs('/work/'+e.slug+'/')}): ${e.prompt}`).join('\n')}
- [Founder](${abs('/about/nick-santulli/')})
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
