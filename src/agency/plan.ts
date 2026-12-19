import { reviewBusiness } from '../agency/business.mjs';
import {scope, valueOfChange} from '../agency/estimate.mjs';
import {dollars,matches,serviceCost,support} from '../agency/prices.mjs';
export function mountAudit(){
  const box = document.querySelector<HTMLElement>('.lookup')!;
  const get=(selector:string)=>box.querySelector<HTMLElement>(selector)!;
  const section=box.closest<HTMLElement>('#needs')!;
  const input = box.querySelector('textarea')!;
  const company=box.querySelector<HTMLInputElement>('#company')!;
  const range=box.querySelector<HTMLButtonElement>('[data-range]')!;
  const answers=get('.answers');
  const intro=document.querySelector<HTMLElement>('#needs [data-intro]')!;
  const defaults=new Map([...answers.querySelectorAll('[data-copy]')].map(node=>[node,node.textContent]));
  const fields=Array.from(box.querySelectorAll<HTMLInputElement>('[data-input]'));
  const plan=box.querySelector<HTMLSelectElement>('[data-support]')!;
  const compare=box.querySelector<HTMLInputElement>('.reuse input')!;
  function resetPlan(){
    plan.value='self';
    compare.checked=false;
    get('[data-year]').textContent=get('[data-summary]').textContent='';
  }
  const math=get('.math-link');
  const follow=get('.follow');
  let active='';
  function reset(){
    answers.hidden=true;
    active='';
    section.querySelector('#need-title')!.textContent=section.hasAttribute('data-estimate')?'What would you like to automate?':'Tell us about your business.';
    intro.hidden=false;
    get('.notebook').hidden=false;
    get('#local-note').hidden=false;
    input.setCustomValidity('');
    company.setCustomValidity('');
    range.hidden=true;
    range.onclick=null;
    fields.forEach(f=>{f.value=''});
    resetPlan();
    get('#worth').hidden=true;
    math.setAttribute('aria-expanded','false');
    get('[data-hours]').textContent=get('[data-return]').textContent='';
  }
  function compute(){
    const values=Object.fromEntries(fields.map(f=>[f.dataset.input!,f.validity.valid?f.valueAsNumber:NaN]));
    const cost=serviceCost(active,plan.value,compare.checked);
    const result=valueOfChange(active,{...values,plan:plan.value,matched:compare.checked});
    if(!result||!cost)return;
    const selected=support[plan.value as keyof typeof support];
    get('[data-summary]').textContent=selected?.scope??'Your setup includes a guide and 14 days of fixes for the agreed work.';
    get('[data-year]').textContent=(compare.checked?'If your setup qualifies, ':'')+dollars(cost.setup)+' once'+
      (cost.monthly?' plus '+dollars(cost.monthly)+' a month. With 12 months of care, '+dollars(cost.year)+' in total.':' with no monthly fee.')+
      ' Software and usage are separate.';
    const {hours,net,months}=result;
    get('[data-hours]').textContent=hours===null?'Enter your volume and time per job to see how many hours you could save.':
      hours===0?'The time per job stays the same.':Math.abs(hours).toLocaleString('en-US',{maximumFractionDigits:2})+' hours '+(hours>0?'freed up':'added')+' per month.';
    get('[data-return]').textContent=net===null?'Enter both costs in whole dollars to see when the setup would pay for itself.':
      net<=0?'At these costs, the change wouldn’t pay for itself in cash.':
      dollars(net)+' in estimated monthly savings. At that rate you’d cover '+dollars(cost.setup)+' in '+months+' month'+(months===1?'':'s')+'.';
  }
  function select(id:string){
    active=id;
    const item=scope(id);
    get('[data-budget]').hidden=math.hidden=!item;
    get('#worth').hidden=!item||math.getAttribute('aria-expanded')!=='true';
    get('.monitor').hidden=id==='draft';
    resetPlan();
    const match=matches[id as keyof typeof matches];
    get('[data-match]').hidden=!match;
    get('[data-match]').textContent=match?dollars(match.fee)+' if we can reuse a tested setup. For that price, '+match.fit:'';
    if(!item){
      get('.sum strong').textContent=get('.sum span').textContent=get('[data-outline]').textContent='';
      return;
    }
    get('[data-options]').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
    get('.sum strong').textContent=dollars(item.fee);
    get('.sum span').textContent=item.name+' · '+item.time;
    get('[data-outline]').textContent=item.scope;
    compute();
  }
  function search(){
    const review=reviewBusiness(company.value,input.value);
    if((!input.value.trim() && !review.inferred)||input.value.length>400){
      input.setCustomValidity('Describe your business or one task you’d like to simplify.');input.reportValidity();return;
    }
    if(review.invalid||!review.job){
      company.setCustomValidity('Use a company name or a website like mesa.example. Leave out email addresses and private details.');
      company.reportValidity();return;
    }
    if (company.value && review.label) company.value=review.label;
    const result=review.job;
    const profile=!!review.profile;
    get('[data-assumption]').hidden=!review.inferred;
    const option='candidate' in result ? result.candidate:undefined;
    range.hidden=!option;
    range.onclick=option?()=>{
      range.hidden=true;
      get('.quote').hidden=false;
      get('[data-title]').textContent='Estimated setup cost';
      select(option);
      get('.quote').scrollIntoView({block:'nearest'});
    }:null;
    const {key,kind,options}=result;
    const copy=key==='other'?result:result.copy;
    for(const item of answers.querySelectorAll('article'))item.hidden=item.dataset.result!==key;
    const view=answers.querySelector('article:not([hidden])')!;
    view.querySelectorAll<HTMLElement>('[data-copy]').forEach(node=>{
      node.textContent=copy?.[node.dataset.copy!]??defaults.get(node)??'';
    });
    const careQuestion='support' in result && result.support;
    get('[data-rates]').setAttribute('href',careQuestion?'/pricing/#support':'/pricing/');
    get('[data-rates]').textContent=careQuestion?'Compare monthly care':'See project pricing';
    get('.weigh').hidden=key==='other';
    get('.weigh p').textContent=view.querySelector('.measure')?.textContent||'';
    follow.hidden=!result.play;
    if(result.play){
      get('.follow h4').textContent=result.play.question;
      get('.follow p').textContent='';
      follow.querySelectorAll('button').forEach(b=>{
        b.setAttribute('aria-pressed','false');
        b.onclick=()=>{
          follow.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
          get('.follow p').textContent=result.play[b.dataset.branch!];
          if(!options.length)get('.quote').hidden=true;
          if(result.identityCheck){
            const eligible=b.dataset.branch==='yes';
            get('[data-options]').hidden=!eligible;
            get('[data-title]').textContent=eligible?'Estimated setup cost':'Can the two apps identify the same record?';
            select(eligible?kind:'');
          }
        };
      });
    }
    get('.quote').hidden=key==='other'||profile;
    get('[data-budget]').hidden=true;
    get('[data-title]').textContent=options.length?(kind==='clarify'?'Which part would you like help with?':'Estimated setup cost'):'Before you spend';
    get('[data-options]').hidden=false;
    get('[data-options]').replaceChildren();
    if(options.length>1)for(const id of options){
      const b=document.createElement('button');
      b.textContent=scope(id)!.label;
      b.dataset.id=id;
      b.onclick=()=>select(id);
      get('[data-options]').append(b);
    }
    select(kind);
    get('[data-check]').textContent=result.first;
    get('[data-check]').hidden=!!result.play&&!!options.length;
    get('.plan-links a').hidden=get('[data-rates]').hidden=kind==='hold';
    if(result.play&&!options.length)get('[data-title]').textContent='Before you spend';
    intro.hidden=true;
    get('.notebook').hidden=true;
    get('#local-note').hidden=true;
    document.getElementById('need-title')!.textContent=review.label
      ?'For '+review.label
      :key==='other'?'Your request':'Your free audit';
    get('[data-save]').hidden=kind==='hold'||key==='other';
    answers.hidden=false;
    if(kind==='hold'){input.value='';company.value=''}
    answers.focus({preventScroll:true});
    const frame=box.closest('.audit-scroll');
    if(frame)frame.scrollTop=0;
    else section.scrollIntoView({block:'start'});
  }
  math.addEventListener('click',()=>{
    const el=get('#worth'); el.hidden=!el.hidden;
    math.setAttribute('aria-expanded',String(!el.hidden));
    if(!el.hidden)compute();
  });
  get('#worth').addEventListener('input',compute);
  box.hidden=false;
  get('.find-action').addEventListener('click',search);
  input.addEventListener('input',reset);
  company.addEventListener('input',reset);
  company.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();input.focus()}
  });
  get('.clear-need').addEventListener('click',()=>{clearPrivateInput();company.focus()});
  get('[data-edit]').addEventListener('click',()=>{reset();input.focus()});
  function clearPrivateInput(){company.value='';input.value='';reset()}
  window.addEventListener('pagehide',clearPrivateInput);
  // An allowlisted starting question only. No visitor input goes in the URL.
  const questions=new Map([
    ['crm','We need help setting up and managing our CRM.'],
    ['go-to-market','Which customers should we target and how should we reach them?'],
    ['crm-revenue-operations','How do we fix lead routing and catch deals with no next step?'],
    ['hubspot','We need help with HubSpot setup and ongoing management.'],
    ['call-coaching','How can we coach our reps on sales calls?']
  ]);
  window.addEventListener('pageshow',event=>{
    clearPrivateInput();
    if(event.persisted || location.hash!=='#needs')return;
    input.value=questions.get(new URLSearchParams(location.search).get('service')??'')??'';
  });

  // Export only authored recommendations. Never include names, raw input or costing fields.
  get('[data-save]').addEventListener('click',()=>{
    if(answers.hidden||get('[data-save]').hidden)return;
    const view=answers.querySelector('article:not([hidden])')!;
    const parts=['Your first project','Dudley Development'];
    const add=(label:string,body:string|null|undefined)=>{
      if(body?.trim())parts.push(label+'\\n'+body.trim());
    };
    for(const [id,title] of [['title','Goal'],['first','First step'],['hold','When to ask a person'],['metric','What to measure']]){
      add(title,view.querySelector('[data-copy="'+id+'"]')?.textContent);
    }
    if(!follow.hidden && follow.querySelector('[aria-pressed="true"]'))add('Before you start',follow.querySelector('p')?.textContent);
    const cost=get('[data-budget]');
    if(!get('.quote').hidden&&!cost.hidden && active && scope(active)){
      const option=scope(active)!;
      add('Estimated setup',option.name+' · '+dollars(option.fee)+' · '+option.time);
      add('Included',get('[data-outline]').textContent);
      add('Price check',get('[data-match]').textContent);
      parts.push('Confirm scope and fees before starting. Software, hosting and usage are separate.');
    }
    parts.push('https://dudleyapps.com/contact/');
    const url=URL.createObjectURL(new Blob([parts.join('\\n\\n')+'\\n'],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;
    a.download='Dudley-plan.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  });
}
