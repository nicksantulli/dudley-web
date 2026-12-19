import type {notes} from './services';

type Slug = typeof notes[number]['slug'];
type Field = { label:string; start:number; choices?:string[]; step?:number };
type Row = [string, string, number?];
type Reading = { title:string; detail:string; rows:Row[] };
type Guide = {
  topic:'Decisions'|'Calculators';
  label:string;
  fields:Field[];
  evaluate:(values:number[])=>Reading;
  reference:[string,string];
  next:Slug;
};

const criterion:[string,string]=['NIST risk management framework','https://www.nist.gov/itl/ai-risk-management-framework'];
const quality:[string,string]=['UK guide to data quality','https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework'];
const qty=(label:string,start:number,step=1):Field=>({label,start,step});
const choice=(label:string,...choices:string[]):Field=>({label,start:0,choices});
const result=(title:string,detail:string,...rows:Row[]):Reading=>({title,detail,rows});
const amount=(value:number)=>value.toLocaleString('en-US',{maximumFractionDigits:2});
const money=(value:number)=>'$'+amount(value);
const minutes=(value:number)=>amount(value)+' min';
const duration=(value:number)=>value<60?minutes(value):amount(Math.floor(value/60))+' hr'+(value%60>0.01?' '+minutes(value%60):'');
const pct=(value:number)=>amount(value*100)+'%';
const blank=(reason:string)=>result('Check the numbers',reason);
const atCost=(cost:number,kept:number)=>kept?money(cost/kept):'No orders kept';

export const guides:Record<Slug,Guide>={
  'choosing-a-first-project':{
    topic:'Decisions',label:'Work your team could hand off',next:'time-saved',reference:criterion,
    fields:[
      choice('The task', 'Reading requests', 'Copying a field', 'Making exceptions'),
      choice('How often?', 'Most days', 'Occasionally'),
      choice('Who checks the result?', 'A teammate', 'Nobody yet')
    ],
    evaluate:([work,frequency,review])=>{
      if(work===2)return result('A manager decides','An agent can put the customer’s request beside the policy and flag where they differ.',['Agent’s role','Gathers the facts'],['Decision','Manager']);
      if(frequency)return result('A checklist may be enough','For occasional work, a shared checklist can catch a missed step without adding software.',['Start with','Next few requests'],['Watch for','Repeated steps']);
      if(review)return result('Keep live work with the team','An agent can suggest changes on past requests. Someone needs to check its suggestions before it can handle new work.',['Access','Copies only'],['Live changes','On hold']);
      return work?result('Copy the field automatically','When two apps share an order number, a simple connection can copy the field. Anything that fails to match goes to a reviewer.',['Input','Order number'],['Review','Unmatched records']):
        result('Give the agent the first read','The agent can spot a changed delivery address and suggest dispatch as the right team. A teammate confirms where to send it.',['Agent','Suggests a team'],['Reviewer','Confirms the handoff']);
    }
  },
  'company-memory':{
    topic:'Decisions',label:'Who has access',next:'ai-pilot',
    reference:['NIST on limiting access','https://csrc.nist.gov/glossary/term/least_privilege'],
    fields:[choice('Who is asking?', 'Sales rep', 'Note author', 'Former team member'),choice('Where are they looking?', 'Search results', 'Saved answer', 'Original file')],
    evaluate:([role,place])=>{
      const spot=['Search results','Saved answers','Files'][place];
      const title=role===0?'The rep sees the price':role===1?'The author can see both':'Access ends with the role';
      const detail=role===0?spot+' should show the approved price and keep the manager’s private notes out of view.':
        role===1?spot+' can include the manager’s own notes. Sharing the price with a rep leaves those notes private.':
        spot+' should stop showing team prices and notes once access is revoked.';
      return result(title,detail,['Approved price',role===2?'Restricted':'Visible'],['Manager’s notes',role===1?'Visible':'Restricted']);
    }
  },
  'search-to-customer':{
    topic:'Calculators',label:'From inquiry to paid job',next:'ad-cost-after-returns',
    reference:['Google on measuring search traffic','https://support.google.com/webmasters/answer/7576553?hl=en'],
    fields:[qty('Product page inquiries',80),qty('Product inquiries won',8),qty('Weekend service inquiries',30),qty('Weekend inquiries won',9)],
    evaluate:([a,b,c,d])=>{
      if(!a||!c)return blank('Each page needs at least one inquiry for a comparison.');
      if(b>a||d>c)return blank('Count each inquiry that led to paid work once, even if it produced several jobs.');
      const x=b/a,y=d/c;
      return result(x===y?'Both pages win work at the same rate':(x>y?'The product page':'The weekend page')+' wins a higher share of inquiries',
        amount(b)+' of '+amount(a)+' product inquiries led to paid work, compared with '+amount(d)+' of '+amount(c)+' weekend inquiries.',
        ['Product page',pct(x),x],['Weekend page',pct(y),y]);
    }
  },
  'matching-payments':{
    topic:'Decisions',label:'Payment details',next:'check-an-import',reference:quality,
    fields:[choice('Invoice on the receipt','Missing','Job 104','Job 105'),choice('Payment reference','New receipt','Already recorded')],
    evaluate:([job,repeat])=>repeat?result('Already recorded','The receipt number is already on file. Neither balance changes.',['New payment','$0'],['Job status','Unchanged']):
      !job?result('Either job could be the match','Both jobs have the same buyer and deposit. Accounting needs the invoice number to apply the payment.',['Job 104','$600 due'],['Job 105','$600 due']):
      result('The receipt points to job '+(103+job),'Accounting can confirm that deposit for dispatch. The other job still needs its own payment.',['Job 104',job===1?'Match to verify':'$600 due'],['Job 105',job===2?'Match to verify':'$600 due'])
  },
  'before-an-agent-replies':{
    topic:'Decisions',label:'Dispatch calendar',next:'ai-pilot',reference:['A missed meeting and a new booking','/work/meeting-recovery/'],
    fields:[choice('Friday’s booking','Confirmed at 9 am','Moved to 10 am','Requested only'),choice('Calendar status','Up to date','Updates stopped')],
    evaluate:([time,stale])=>stale?result('The calendar is out of date','The agent leaves the reply on hold until dispatch confirms the time.',['Last request','Friday at 9 am'],['Booking','Needs verification']):
      time===0?result('Ready for dispatch to review','“We have you booked for Friday at 9 am.” Dispatch checks the booking again before sending.',['Request','Friday at 9 am'],['Booking','Friday at 9 am']):
      time===1?result('Friday’s visit moved to 10','The agent withdraws the 9 am draft so dispatch can confirm the new time with the customer.',['Request','Friday at 9 am'],['Booking','Friday at 10 am']):
      result('The customer requested 9 am','No crew has the booking yet. The agent passes the request to dispatch and holds the confirmation.',['Request','Friday at 9 am'],['Booking','None'])
  },
  'time-saved':{
    topic:'Calculators',label:'Weekly workload',next:'automation-cost',reference:['How we work','/approach/'],
    fields:[qty('Tasks per week',50),qty('Minutes per task now',10,.1),qty('Minutes with AI',3,.1),qty('Extra review minutes per task',2,.1)],
    evaluate:([n,b,w,r])=>{
      const before=n*b,after=n*(w+r),change=Math.round((before-after)*10)/10;
      return result(change===0?'No time gained':duration(Math.abs(change))+(change>0?' back each week':' more each week'),
        'For '+amount(n)+' tasks, the estimate includes '+minutes(n*w)+' of assisted work plus '+minutes(n*r)+' of review and corrections.',
        ['Before AI',minutes(before),before],['With review',minutes(after),after]);
    }
  },
  'automation-cost':{
    topic:'Calculators',label:'Project costs',next:'ai-pilot',reference:['Time saved after review','/field-notes/time-saved/'],
    fields:[qty('Setup cost ($)',1500,.01),qty('Monthly expenses removed ($)',550,.01),qty('Monthly costs added ($)',250,.01)],
    evaluate:([setup,removed,added])=>{
      const net=Math.round((removed-added)*100),cents=Math.round(setup*100),months=net>0?Math.ceil(cents/net):0;
      return result(net<=0?'No monthly savings':!cents?'No setup cost':months===1?'One month to break even':amount(months)+' months to break even',
        net>0?money(net/100)+' left per month after ongoing costs. This estimate assumes steady costs and savings from the first full month.':
        net<0?'The change would add '+money(-net/100)+' each month, before setup.':'The monthly amounts cancel out. There’s nothing left to cover setup.',
        ['Monthly savings',money(removed),removed],['Monthly costs',money(added),added]);
    }
  },
  'ai-pilot':{
    topic:'Decisions',label:'What the first team learned',next:'before-an-agent-replies',reference:criterion,
    fields:[choice('Unusual requests','None reviewed yet','Handled correctly','A mistake got through'),choice('Sensitive actions','Need approval','Can skip review'),choice('Can staff take over?','Yes','Not yet')],
    evaluate:([test,risk,pause])=>{
      const [title,detail]=risk?['A reviewer needs the final say','The agent can prepare the work. A person should approve a refund, price change or customer message before it goes through.']:
      test===2?['Fix the missed case first','The team can pause the affected task and use the missed request to check the fix before inviting more people.']:
      test===0?['A late change could slip through','A customer might reschedule while a reply waits for approval. The agent should pull the old confirmation before anyone sends it.']:
      pause?['Staff need a way to take over','If the system stops, the team needs to see every open request and finish the work by hand.']:
      ['A second team could start','A team with similar access is a natural next step. Track how often people correct the work and which requests slip through.'];
      return result(title,detail,['Approval',risk?'Gap to fix':'Required'],['Manual backup',pause?'Missing':'Available']);
    }
  },
  'check-an-import':{
    topic:'Calculators',label:'Order counts',next:'matching-payments',reference:quality,
    fields:[qty('Expected order numbers',100),qty('Rows received',100),qty('Unique order numbers',99),qty('Expected numbers found',99)],
    evaluate:([expected,rows,distinct,matched])=>{
      if(distinct>rows||matched>Math.min(distinct,expected)||(!distinct&&rows))return blank('Each row needs a number. Distinct numbers cannot exceed rows, and matches must be in both lists.');
      const missing=expected-matched,extra=distinct-matched,repeats=rows-distinct;
      return result(!expected?'Check the source list':missing||extra||repeats?'The order lists differ':'The order numbers line up',
        !expected?'Confirm the source really had no orders in this period.':missing||extra||repeats?'The counts below show what needs a closer look. The order number tells you which rows to compare.':'Check amounts and dates on a sample before replacing anything.',
        ['Missing',amount(missing),missing],['Unexpected',amount(extra),extra],['Repeated rows',amount(repeats),repeats]);
    }
  },
  'ad-cost-after-returns':{
    topic:'Calculators',label:'Campaign costs',next:'search-to-customer',
    reference:['Google Ads on adjusting conversions','https://support.google.com/google-ads/answer/7686447?hl=en'],
    fields:[qty('Campaign spend ($)',1200,.01),qty('Paid orders',60),qty('Orders fully returned',12)],
    evaluate:([cost,orders,returns])=>{
      if(!orders||returns>orders)return blank('Use at least one paid order. Full returns cannot exceed paid orders.');
      const kept=orders-returns;
      return result(kept?atCost(cost,kept)+' per kept order':'No orders kept',
        kept?amount(kept)+' of '+amount(orders)+' orders remained after the full return period. This covers ad spend alone.':'The ads still cost '+money(cost)+'. Every order came back.',
        ['Before returns',atCost(cost,orders),cost/orders],['After returns',atCost(cost,kept),kept?cost/kept:0]);
    }
  }
};

export function readGuide(guide:Guide, values:number[]){
  for (const [i,f] of guide.fields.entries()){
    const v=values[i],step=f.step??1;
    if(f.choices && !f.choices[v])return blank('Choose one of the listed options.');
    if(!Number.isFinite(v)||v<0||v>99999999||Math.abs(v/step-Math.round(v/step))>0.00001)
      return blank('Enter '+(step===1?'a whole number':step===.1?'minutes to one decimal place':'a dollar amount to the nearest cent')+' from 0 to 99,999,999 for “'+f.label+'”.');
  }
  return guide.evaluate(values);
}

export function widthOf(row:Row,rows:Row[]){
  const max=Math.max(0,...rows.map(item=>item[2]??0));
  return max?100*(row[2]??0)/max:0;
}
