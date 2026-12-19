import rss from '@astrojs/rss';
import {allNotes,extraReading} from '../../agency/editorial';
import {abs} from '../../consts';

export function GET(){
  return rss({
    title: 'Field notes from Dudley Development',
    description: 'Practical guides to sales, AI agents and automation. Compare costs and estimate the time your team could save.',
    site: abs('/field-notes/'),
    items: allNotes.map(n=>({
      link: abs('/field-notes/'+n.slug+'/'),
      title: n.title,
      description: n.intro + ' ' + n.sections.map(([question,answer])=>question+' '+answer).join(' ') + (n.slug in extraReading?' '+extraReading[n.slug as keyof typeof extraReading].slice(0,2).join(' '):'')
    }))
  });
}
