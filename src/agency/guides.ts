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
    topic:'Decisions',label:'Pick a task',next:'time-saved',reference:criterion,
    fields:[
      choice('What takes the time?', 'Reading requests', 'Copying a field', 'Settling exceptions'),
      choice('How often?', 'Most days', 'Occasionally'),
      choice('Who checks the result?', 'A reviewer', 'Nobody yet')
    ],
    evaluate:([work,frequency,review])=>{
      if(work===2)return result('Keep the decision with a person','Put the relevant policy and the customer’s request side by side. A manager can decide when to make an exception.',['Useful first step','Gather the facts'],['Decision','Manager']);
      if(frequency)return result('Try a checklist first','A short checklist may be enough for occasional work. Record time spent and mistakes before paying for a new tool.',['Trial','Next few requests'],['Watch for','Repeated steps']);
      if(review)return result('Test on finished work','Compare suggestions with past decisions. Pick someone who can check misses before a live trial.',['Access','Copies only'],['Live changes','On hold']);
      return work?result('Try a direct connection','If both records share an order number, test copying one field on a small batch. Flag any mismatch for the reviewer.',['Input','Order number'],['Review','Unmatched records']):
        result('Try sorting the inbox','Have an agent suggest who should reply and highlight the words that led to its choice. Let a reviewer route each message.',['Agent','Suggests a team'],['Reviewer','Confirms the handoff']);
    }
  },
  'company-memory':{
    topic:'Decisions',label:'Test a permission',next:'ai-pilot',
    reference:['NIST on limiting access','https://csrc.nist.gov/glossary/term/least_privilege'],
    fields:[choice('Who is asking?', 'Sales rep', 'Note author', 'Former team member'),choice('Where are they looking?', 'Search results', 'Saved answer', 'Original file')],
    evaluate:([role,place])=>{
      const spot=['search preview','saved answer','file'][place];
      const title=role===0?'Only the approved price':role===1?'Both records are available':'Neither record should open';
      const detail=role===0?'The rep can see the pricing policy. If the '+spot+' reveals the private reasoning, pause sharing and check its permissions.':
        role===1?'The author has access to both records. Sharing the approved price should leave the notebook private.':
        'After the role ends, test the '+spot+' again. Remove any remaining access to team prices and private notes.';
      return result(title,detail,['Sales price',role===2?'Restricted':'Visible'],['Manager’s notes',role===1?'Visible':'Restricted']);
    }
  },
  'search-to-customer':{
    topic:'Calculators',label:'Compare two pages',next:'ad-cost-after-returns',
    reference:['Google on measuring search traffic','https://support.google.com/webmasters/answer/7576553?hl=en'],
    fields:[qty('Product inquiries',80),qty('Paid product jobs',8),qty('Weekend inquiries',30),qty('Paid weekend jobs',9)],
    evaluate:([a,b,c,d])=>{
      if(!a||!c)return blank('Each page needs at least one inquiry for a comparison.');
      if(b>a||d>c)return blank('Count each inquiry that led to paid work once, even if it produced several jobs.');
      const x=b/a,y=d/c;
      return result(x===y?'The rates are tied':(x>y?'Product':'Weekend')+' inquiries convert more often',
        'Of the inquiries in each group, '+amount(b)+' of '+amount(a)+' product inquiries and '+amount(d)+' of '+amount(c)+' weekend inquiries led to paid work.',
        ['Product page',pct(x),x],['Weekend page',pct(y),y]);
    }
  },
  'matching-payments':{
    topic:'Decisions',label:'Match a receipt',next:'check-an-import',reference:quality,
    fields:[choice('Invoice on the receipt','Missing','Job 104','Job 105'),choice('Payment reference','First appearance','Already recorded')],
    evaluate:([job,repeat])=>repeat?result('Keep the existing payment','Accounting can compare the two copies using the receipt number. A repeat should leave both jobs as they were.',['New payment','$0'],['Job status','Unchanged']):
      !job?result('Keep both jobs on hold','The buyer and amount match twice. Accounting needs the invoice reference before assigning the deposit.',['Job 104','$600 due'],['Job 105','$600 due']):
      result('Check job '+(103+job),'The receipt points to one invoice. Accounting confirms the deposit before dispatch sees a change. The other job stays open.',['Job 104',job===1?'Match to verify':'$600 due'],['Job 105',job===2?'Match to verify':'$600 due'])
  },
  'before-an-agent-replies':{
    topic:'Decisions',label:'Check the booking',next:'ai-pilot',reference:['A missed meeting and a new booking','/work/meeting-recovery/'],
    fields:[choice('Friday’s booking','Confirmed at 9 am','Moved to 10 am','Requested only'),choice('Calendar status','Up to date','Updates stopped')],
    evaluate:([time,stale])=>stale?result('Hold the confirmation','The calendar may have changed since the last update. Dispatch should verify the current time before a reply leaves.',['Last request','Friday at 9 am'],['Booking','Needs verification']):
      time===0?result('Draft for review','“We have you booked for Friday at 9 am.” Dispatch checks the booking again before sending.',['Request','Friday at 9 am'],['Booking','Friday at 9 am']):
      time===1?result('Pull the old draft','The confirmed time has moved. Send the change to dispatch to settle with the customer before confirming a new time.',['Request','Friday at 9 am'],['Booking','Friday at 10 am']):
      result('A booking is still missing','A requested time can go into a note for dispatch. Keep it out of any confirmation until a crew has the appointment.',['Request','Friday at 9 am'],['Booking','None'])
  },
  'time-saved':{
    topic:'Calculators',label:'Estimate weekly time',next:'automation-cost',reference:['How we test an agent','/approach/'],
    fields:[qty('Tasks per week',50),qty('Minutes per task now',10,.1),qty('Minutes with AI',3,.1),qty('Extra review minutes per task',2,.1)],
    evaluate:([n,b,w,r])=>{
      const before=n*b,after=n*(w+r),change=Math.round((before-after)*10)/10;
      return result(change===0?'No time gained':duration(Math.abs(change))+(change>0?' back each week':' more each week'),
        'For '+amount(n)+' tasks, the estimate includes '+minutes(n*w)+' of assisted work plus '+minutes(n*r)+' of review and corrections.',
        ['Before AI',minutes(before),before],['With review',minutes(after),after]);
    }
  },
  'automation-cost':{
    topic:'Calculators',label:'Estimate payback',next:'ai-pilot',reference:['Time saved after review','/field-notes/time-saved/'],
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
    topic:'Decisions',label:'Check rollout readiness',next:'before-an-agent-replies',reference:criterion,
    fields:[choice('Difficult cases','Still untested','Passed review','A mistake got through'),choice('Sensitive actions','Need approval','Can skip review'),choice('Pause and recovery','Tested by the lead','Untested')],
    evaluate:([test,risk,pause])=>{
      const [title,detail]=risk?['Close the approval gap','Keep sensitive actions disabled until a reviewer can block them. Repeat the test with a request beyond the agent’s authority.']:
      test===2?['Stay with the current group','Pause the affected task. Turn the mistake into a repeatable test and have the lead verify the fix.']:
      test===0?['Try an exception first','Change a booking while the reply is waiting for approval. The old confirmation should disappear before anyone can send it.']:
      pause?['Practice stopping work','Pause with a request in progress. Have the lead locate the open request and finish it manually, just once.']:
      ['Consider a small expansion','The lead can invite one more team with similar permissions. Watch corrections and missed work before expanding further.'];
      return result(title,detail,['Approval',risk?'Gap to fix':'Required'],['Recovery',pause?'Still untested':'Tested']);
    }
  },
  'check-an-import':{
    topic:'Calculators',label:'Check an order file',next:'matching-payments',reference:quality,
    fields:[qty('Expected order numbers',100),qty('Rows received',100),qty('Distinct order numbers received',99),qty('Distinct expected numbers found',99)],
    evaluate:([expected,rows,distinct,matched])=>{
      if(distinct>rows||matched>Math.min(distinct,expected)||(!distinct&&rows))return blank('Each row needs a number. Distinct numbers cannot exceed rows, and matches must be in both lists.');
      const missing=expected-matched,extra=distinct-matched,repeats=rows-distinct;
      return result(!expected?'Check the source list':missing||extra||repeats?'Review before importing':'The order numbers line up',
        !expected?'Confirm the source really had no orders in this period.':missing||extra||repeats?'Keep the original file. Compare the flagged rows by order number before deciding which ones belong.':'Check amounts and dates on a sample before replacing anything.',
        ['Missing',amount(missing),missing],['Unexpected',amount(extra),extra],['Repeated rows',amount(repeats),repeats]);
    }
  },
  'ad-cost-after-returns':{
    topic:'Calculators',label:'Adjust for returns',next:'search-to-customer',
    reference:['Google Ads on adjusting conversions','https://support.google.com/google-ads/answer/7686447?hl=en'],
    fields:[qty('Campaign spend ($)',1200,.01),qty('Paid orders',60),qty('Orders fully returned',12)],
    evaluate:([cost,orders,returns])=>{
      if(!orders||returns>orders)return blank('Use at least one paid order. Full returns cannot exceed paid orders.');
      const kept=orders-returns;
      return result(kept?atCost(cost,kept)+' per kept order':'No orders kept',
        kept?amount(kept)+' of '+amount(orders)+' orders remained after the full return period. This covers ad spend alone.':'The campaign still cost '+money(cost)+'. With no kept orders, a cost per kept order is undefined.',
        ['Before returns',atCost(cost,orders),cost/orders],['After returns',atCost(cost,kept),kept?cost/kept:0]);
    }
  }
};

export function readGuide(guide:Guide, values:number[]){
  for (const [i,f] of guide.fields.entries()){
    const v=values[i],step=f.step??1;
    if(!Number.isFinite(v)||v<0||v>99999999||Math.abs(v/step-Math.round(v/step))>0.00001)
      return blank('Enter '+(step===1?'a whole number':step===.1?'minutes to one decimal place':'a dollar amount to the nearest cent')+' from 0 to 99,999,999 for “'+f.label+'”.');
  }
  return guide.evaluate(values);
}

export function widthOf(row:Row,rows:Row[]){
  const max=Math.max(0,...rows.map(item=>item[2]??0));
  return max?100*(row[2]??0)/max:0;
}
