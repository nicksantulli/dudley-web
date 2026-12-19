import { assess } from './estimate.mjs';
import { safeText } from './finder.mjs';

// Identify the report for its reader. A hostname is plain text, never a destination.
export function businessName(raw) {
  if (typeof raw !== 'string' || raw.length > 254) return null;
  const name = raw.trim().normalize('NFKC');
  if (!name) return '';
  if (/[\p{Cc}\p{Cf}<>@\\]|(?:\d[\s().+-]*){10}/u.test(name)) return null;
  if (/^(?:https?:\/\/|www\.)|[a-z\d-]\.[a-z\d]{2,}/i.test(name)) {
    if (!/^(?:https?:\/\/)?(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,24}(?:[/?#][^\s]*)?$/i.test(name)) return null;
    const host = name.replace(/^https?:\/\//i,'').split(/[/?#]/)[0].replace(/^www\./i,'').toLowerCase();
    if (!host.includes('.') || /\.(?:localhost|local|internal|arpa|onion|lan|corp|invalid|home)$/.test(host) || host.length>120) return null;
    return host;
  }
  if (name.length>76 || !/\p{L}/u.test(name) || !/^[\p{L}\p{N}][\p{L}\p{M}\p{N}\s(),&.+’'#-]*$/u.test(name) || !safeText(name)) return null;
  return name.replace(/\s+/g,' ');
}

// A profile suggests a possible first use. It cannot prove what software the business owns.
const profiles = [
  {
    id:'software', words:/\b(?:saas|software|mobile apps?|web apps?|online platform|tech startup)\b/,
    area:'growth-analysis', title:'Find the step where new customers get stuck.',
    first:'You could see where people stop during setup and which questions they ask next, so you know which step to simplify.',
    output:'An onboarding report could separate invitations that expired from invitations nobody opened.',
    metric:'How many new accounts finish setup in the first week.'
  },
  {
    id:'grants', words:/\b(?:non ?profit\w*|foundation\w*|grant\w*|charit\w*|donors?|fundraising)\b/,
    area:'company-knowledge',title:'Know which grant reports are coming due.',
    first:'An assistant could pull each deadline from the signed agreement and link it to the paragraph that set it.',
    output:'When a deadline changes, the program lead sees which report moved and which dates still stand.',
    metric:'Time spent checking deadlines and the number of missed reports.'
  },
  {
    id:'property',words:/\b(?:real estate|realtors?|property management|property managers?|apartment\w*|rental properties|manage properties)\b/,
    area:'ai-agents',title:'Get each property inquiry to the right person.',
    first:'An agent could match a new message to the property and the person responsible for it.',
    output:'Your team gets a draft reply with the property details. If two listings match, the agent asks which one.',
    metric:'How long a new inquiry waits for a useful reply.', package:'agent'
  },
  {
    id:'food',words:/\b(?:cater\w*|restaurants?|coffee shop|cafes?|baker\w*|bistro|food truck|pizzer\w*|bar and grill)\b/,
    area:'ai-agents',title:'Get a complete order in fewer emails.',
    first:'An AI teammate could turn a large order request into a brief with the date, head count and pickup time.',
    output:'If pickup time is missing, a draft asks just for that. Your team confirms availability and price.',
    metric:'Messages per confirmed order and time to confirmation.',package:'agent'
  },
  {
    id:'production',words:/\b(?:manufactur\w*|distribut\w*|factory|factories|wholesale\w*|warehous\w*|industrial|fabricat\w*|suppl(?:y|ier|iers|ies)|machine shop\w*)\b/,
    area:'systems-integration',title:'Show sales what’s available to ship.',
    first:'Your reps could quote from stock that’s still available after existing orders are set aside.',
    output:'A rep could see 80 on the shelf, 30 promised to another customer and 50 available to sell.',
    metric:'Orders that need a delivery date correction.',package:'connected'
  },
  {
    id:'field',words:/\b(?:roof\w*|hvac|plumb\w*|repair\w*|electri\w*|landscap\w*|lawn care|construct\w*|contractor\w*|cleaning|pest control|garage\w*|carpent\w*|painting|install\w*|(?:custom )?home builders?|build (?:houses|homes)|residential builders?|remodel\w*|mechanic\w*|home services|heating|flooring|renovat\w*)\b/,
    area:'ai-agents',title:'Get the details your crew needs in the first reply.',
    first:'An agent could read a new service request, check it against your intake checklist and draft a reply.',
    output:'If a customer included photos but left out the job address, the draft would ask for the address alone. Your dispatcher reviews it before sending.',
    metric:'How many calls it takes to get a job ready to schedule.',package:'agent'
  },
  {
    id:'events',words:/\b(?:event\w*|venue\w*|wedding\w*|rentals?|hospitality|hotels?|resorts?|lodging|photograph\w*)\b/,
    area:'ai-agents',title:'Give every booking inquiry a useful first reply.',
    first:'An assistant could compare an inquiry with your booking checklist and pull out the date, group size and special requests.',
    output:'Your coordinator gets a reply that asks for the missing details and leaves the date open until someone confirms it.',
    metric:'How long it takes to get a request ready to quote.',package:'agent'
  },
  {
    id:'retail',words:/\b(?:retail\w*|dealerships?|sell (?:used |new )?(?:cars|trucks|boats)|shops?|stores?|shopify|sell\w* .{0,52}online|e ?commerce|boutique\w*|appliances?|clothing|jewel\w*|storefront)\b/,
    area:'ai-agents',title:'Answer return questions while the customer is still there.',
    first:'An agent could draft a reply with a link to the exact rule in your current return policy.',
    output:'Staff see what they can offer and which exceptions need a manager. A person approves any refund.',
    metric:'First replies that solve the issue without a second contact.',package:'agent'
  },
  {
    id:'professional',words:/\b(?:consult\w*|advis\w*|law firm\w*|accountan\w*|accounting|bookkeep\w*|agenc\w*|professional services|insurance (?:agenc\w*|brokers?)|commercial insurance|architect\w*|design\w*|engineering|marketing|studios?|creative|cpas?)\b/,
    area:'company-knowledge',title:'See what the contract covers.',
    first:'An assistant could find the signed scope and show the exact passage that covers the latest request.',
    output:'Before agreeing to another revision, the project lead can see how many rounds were included and decide whether to quote more work.',
    metric:'Time spent looking up terms and hours spent on unbilled changes.'
  },
  {
    id:'it',words:/\b(?:it support|it services|tech support|managed it|help desks?|service desks?|it consulting|computer support)\b/,
    area:'ai-agents',title:'Answer routine tickets sooner.',
    first:'An assistant could sort incoming tickets and draft a reply from your approved support guide.',
    output:'A setup question gets the right instructions. Access requests stay with an authorized person.',
    metric:'Time to the first useful answer and how often tickets go to the wrong team.',package:'agent'
  },
  {
    id:'education',words:/\b(?:tutor\w*|educat\w*|schools?|teach\w*|classes|courses?|academy|fitness|gym|yoga|coach\w*)\b/,
    area:'company-knowledge',title:'Help someone enroll on the first call.',
    first:'An assistant could find the current class schedule and the enrollment rules in your approved materials.',
    output:'Staff get a reply with the correct registration link. A person checks any exceptions or last-minute changes.',
    metric:'How many questions staff can answer on the first call.'
  },
  {
    id:'transport',words:/\b(?:couriers?|trucking|logistics|freight|shipping|transport\w*|deliver\w*|movers?)\b/,
    area:'systems-integration',title:'Spot late deliveries before the customer calls.',
    first:'You could see which deliveries are slipping by comparing the time you promised with the latest dispatch update.',
    output:'Dispatch sees the original promise, the latest estimate and who needs an update. A dispatcher decides what to tell the customer.',
    metric:'Late shipments where the customer heard from you first.',package:'connected'
  }
];

// Stated problems outrank a typical use for an industry. None of these descriptions alone sets a price.
const problems = [
  {
    id:'callReview',area:'company-knowledge',
    words:/\b(?:calls? (?:coaching|reviews?|feedback|monitoring|scoring)|(?:coach(?:ing)?|review(?:ing)?|feedback on|monitor(?:ing)?|scor(?:e|ing)) (?:our |my |your |the |on )*(?:sales |support |customer )?calls?)\b/,
    title:'Give your reps one thing to try on the next call.',
    first:'Compare an approved call summary with your coaching guide. A manager can see where the customer raised a concern and whether the rep agreed on a next step.',
    output:'The manager checks the notes and gives the feedback. You can start with sample notes without recording anyone.',
    metric:'How often your team leaves a call with a clear next step and a date.'
  },
  {
    id:'missedVisits',area:'ai-agents',
    words:/\b(?:no ?shows?|(?:miss(?:ed|ing|es)?|skip(?:ped|ping)?) (?:the |an? |their |our |scheduled )*(?:appointments?|visits?|consultations?|meetings?|sessions?|bookings?)|(?:not|don t|doesn t|didn t|aren t|never|stop) show(?:ing)? up)\b/,
    title:'Follow up only with people who still need a time.',
    first:'An agent can check the appointment record against cancellations, new bookings and replies before drafting a message.',
    output:'Someone already booked for next week comes off the list. For everyone else, staff can review a draft with open times and check whether it’s OK to send.',
    metric:'Missed visits that turn into a new appointment and reminders your team catches before they go out.'
  },
  {
    id:'retention',area:'growth-analysis',
    words:/\b(?:churn|cancellations?|losing customers|cancel(?:ling|ing)? subscriptions?|customer retention|customers? stop (?:buying|renewing))\b/,
    title:'Find the point where customers leave.',
    first:'You could see which accounts are nearing renewal with unresolved problems or a recent drop in activity.',
    output:'A team lead could see which accounts stalled during setup and which stopped using the product later. Those groups need different follow-ups.',
    metric:'Customers who renew out of those eligible in each group.'
  },
  {
    id:'collections', area:'report-reconciliation',
    words:/\b(?:get(?:ting)? paid|haven t been paid|paid (?:on time|late)|pay(?:ing)? late|late (?:payments?|payers?)|slow (?:to pay|payers?)|(?:overdue|outstanding|unpaid|past due|late) (?:invoices?|bills?|payments?)|(?:invoices?|bills?|payments?) .{0,28}(?:overdue|past due|late|unpaid)|collections?|chasing (?:checks?|payments?)|(?:aren t|not) paying)\b/,
    title:'See which invoices still need a call.',
    first:'Your team could see payments, credits and open disputes beside each overdue invoice before calling a customer.',
    output:'A partial payment leaves just the balance to check. A disputed charge goes to the account owner. Your team decides who to contact.',
    metric:'Time spent checking balances and reminders caught before they reach someone who already paid.'
  },
  {
    id:'staffing',area:'custom-software',
    words:/\b(?:hir(?:ing|e)|recruit\w*|staff shortage|staff turnover|employee turnover|high turnover|keep staff|short staffed|hard to staff|understaffed|find staff|shifts?|staffing)\b/,
    title:'See where you need coverage.',
    first:'A staffing plan can compare upcoming work with confirmed availability and show which hours are still open.',
    output:'A manager can see the gap before posting a shift or opening a role. Hiring and scheduling decisions stay with your team.',
    metric:'Unfilled hours and last-minute schedule changes each week.'
  },
  {
    id:'callback',area:'ai-agents',
    words:/\b(?:call ?backs?|return calls?|calling (?:people|customers?) back|miss(?:ed|ing)? (?:a )?calls?)\b/,
    title:'See who still needs a call back.',
    first:'An agent can match missed calls with recent replies and new bookings.',
    output:'Your team gets a short list with the original request and the person responsible. A customer who already rebooked stays off it.',
    metric:'Calls still waiting for a response at the end of the day.'
  },
  {
    id:'crm',area:'custom-software',
    words:/^(?:crm|hubspot|salesforce)$|\b(?:crm|hubspot|salesforce) (?:setup|set up|cleanup|management|optimization)\b|\b(?:need|choose|set up|manage|optimize|clean up|help with) (?:a |our |my |new |the )*(?:crm|hubspot|salesforce)\b/,
    title:'See which sales conversations need attention.',
    first:'Start with a view in your current tools that shows each open opportunity, the last reply and who owes the next step.',
    output:'If you can already find every customer waiting on you, a new CRM may not be worth the switch. Check where your team still needs a separate spreadsheet.',
    metric:'Open opportunities without an owner or a next step at the end of each week.'
  }
];

// A business name can suggest a line of work. Make the assumption visible.
// Never treat the name as instructions, evidence of a problem or permission to quote.
const nameHints = {
  field: /(?:roofing|landscaping|plumbing|electricians?|heating|hvac|flooring|construction|homebuilders)\b/,
  food: /(?:bakery|bistro|catering|restaurant|coffeehouse)\b/,
  professional: /(?:architects|accounting|consulting|bookkeeping|lawfirm|designstudio)\b/,
  property: /(?:realty|realtors|propertymanagement)\b/,
  production: /(?:wholesale|manufacturing|fabrication|industrial|distributors)\b/,
  education: /(?:academy|tutoring|gymnastics)\b/,
  transport: /(?:trucking|couriers|logistics|freight)\b/,
  events: /(?:weddings|hotel|photography)\b/
};
function fieldFromName(label){
  const stem=label.toLowerCase().split('.')[0].replace(/[^a-z]/g,'');
  return Object.keys(nameHints).find(id=>nameHints[id].test(stem));
}

export function reviewBusiness(identity, description) {
  const label=businessName(identity);
  if (label===null) return {invalid:true};
  const job=assess(description);
  if (job.kind==='hold') return {label:'',job};
  // A specific request, an exception or an uncertain scope always takes precedence.
  const line=safeText(description)||'';
  if (job.kind==='custom'||job.support) return {label,job};
  const problem=problems.find(p=>p.words.test(line));
  const unresolved=job.key==='other' && job.kind==='clarify';
  const lateInvoice=problem?.id==='collections' && job.key==='report-reconciliation' &&
    (job.kind==='advice'||job.kind==='clarify') && !/\b(?:copy|draft|transfer|sync|match|reconcile|approve|report|remind\w*|email\w*)\b/.test(line);
  const genericMonitoring=problem?.id==='callReview' && job.key==='managed-automation' &&
    job.kind==='advice' && !job.play && !job.copy;
  const missedVisit=problem?.id==='missedVisits' && job.key==='ai-agents' &&
    (job.kind==='clarify'||job.kind==='advice') && !/\b(?:copy|transfer|sync|match|import|export)\b/.test(line);
  if(problem && !job.identityCheck && (unresolved||lateInvoice||missedVisit||genericMonitoring) && !['incident','permissions'].includes(job.play?.id)){
    const {title,first,output,metric}=problem;
    return {label,profile:problem.id,job:{key:problem.area,kind:'advice',options:[],copy:{title,first,hold:output,metric}}};
  }
  const helpdesk=profiles.find(p=>p.id==='it');
  const supportOnly=job.kind==='advice' && !job.play && job.key==='ai-agents' &&
    helpdesk.words.test(line) && !/\b(?:reply|emails?|inbox|follow|calls?|missed|reminders?|tickets?|drafts?|bookings?|messages?)\b/.test(line);
  if (!supportOnly && (job.kind!=='clarify'||job.key!=='other')) return {label,job};
  if (/\b(?:don t|not sure|no idea|haven t agreed|either|sometimes|unsure|not a|no longer)\b/.test(line)) return {label,job};
  if (/\b(?:problem|trouble|biggest|struggl\w*|frustrat\w*|hard (?:to|time)|keeps? losing|pain point|can t|need more|taking too|slow|faster|wasting|too much|costs? too)\b/.test(line)) return {label,job};
  const explicit=helpdesk.words.test(line)?helpdesk:profiles.find(p=>p.words.test(line));
  const guess=explicit?undefined:fieldFromName(label);
  const profile=explicit||profiles.find(p=>p.id===guess);
  if (!profile) return {label,job};
  const {area,title,first,output,metric}=profile;
  return {label,profile:profile.id,inferred:!!guess,job:{
    kind:'advice',key:area,copy:{title,first,hold:output,metric},options:[],
    first:'We’d confirm which tools you use and who can approve a change before quoting.',
    candidate:guess?undefined:profile.package
  }};
}
