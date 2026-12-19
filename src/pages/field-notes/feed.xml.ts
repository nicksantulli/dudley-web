import rss from '@astrojs/rss';
import {notes} from '../../agency/services';
import {abs} from '../../consts';

export function GET(){
  return rss({
    title: 'Field notes from Dudley Development',
    description: 'Estimate what automation could save you, find missing orders and compare what your ads cost after returns.',
    site: abs('/field-notes/'),
    items: [...notes].reverse().map(n=>({
      link: abs('/field-notes/'+n.slug+'/'),
      title: n.title,
      description: n.intro + ' ' + n.sections.map(([question,answer])=>question+' '+answer).join(' ')
    }))
  });
}
