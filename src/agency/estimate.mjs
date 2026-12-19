import { prices, serviceCost, support, dollars } from './prices.mjs';
import { safeText, audit } from './finder.mjs';
import { classify, blocked } from './audit-rules.mjs';
import { salesAdvice } from './sales-audit.mjs';
import { plays } from './audit-plays.mjs';

// Job and scope are separate. A topic is never enough evidence for a quote.
const playbook = Object.fromEntries(plays.map(p => [p.id,p]));
const startingCheck = {
  'company-knowledge':'Pin one approved answer with a date and owner. Ask a new teammate to find it.',
  'growth-analysis':'Follow a recent sale back to the first inquiry. Check whether the source survived the handoff.',
  'managed-automation':'Try one routine task on made-up records. Keep the current process available until the results match.',
  'report-reconciliation':'Compare one matching pair by date, amount and record number before checking the whole file.',
  'systems-integration':'Try the built-in import with a single test record. Repeat it to check for duplicates.',
  'ai-agents':'Save a reusable reply in your inbox. Mark the details that change each time.',
  'custom-software':'Try one shared list with a named owner, a due date and a link to the latest version.'
};
const scopeLabel = {
  draft:'I run it myself', transfer:'Copy fields', agent:'Agent drafts it', connected:'Match and review'
};
const base = {
  hold:['Leave out private details.', 'Use a short description of the job. Skip names, links, account details and sensitive decisions.'],
  clarify:['What takes the most time?', 'A few words about the task will help. For example, "We copy each booking into a calendar" or "Our reports show different totals."'],
  identity:['Find a reliable match first.', 'We check how both apps identify the same customer before connecting them. You’ll get a price once we know we can match them reliably.'],
  sending:['Start with a draft for review.', 'An automatic send goes beyond the listed packages. Have a person check the recipient, permission and latest activity before a message goes out.'],
  limits:['What this audit can verify', 'The guide compares your description with common tasks on this page. It can’t confirm client work, test your tools, verify results or commit to a launch date or price. Keep sensitive material out.'],
  capacity:['Would the time you save also cut costs?', 'Count review time when you compare hours. For a cash return, look for an expense you can drop or enough extra profit to cover the cost.'],
  outage:['Check before offering a time.', 'A blank screen doesn’t tell you what’s available. Ask the dispatcher to check the source calendar or take a callback request. Wait for confirmation before offering a slot.'],
  proof:['Check the claim before using it.', 'Only state what the records support. Check the original source, time period and comparison. Missing records alone don’t prove what happened.'],
  value:['Would the change pay for itself?', 'Time a few comparable jobs with and without the change. Include review and corrections. Only count spending that would actually go away.'],
  low:['Start with what you already have.', 'Use a saved reply, filter or import in your current tools. Check one normal case and one exception before spending money.'],
  visit:['Planning an on-site visit?', 'The guided setup includes a video call. Tell us the city, group size and what you’d like to leave with. We’ll price the visit and travel together.'],
  upkeep:['Who will look after it?', 'Run it yourself with no monthly fee to Dudley or choose one plan per workflow. '+Object.values(support).map(p=>p.name+' costs '+dollars(p.fee)+' a month.').join(' ')+' We’ll check the setup before taking it on.'],
  custom:['Get a price that covers the whole job.', 'Tell us where a request starts and who approves it. We’ll check which connections and permissions you need before quoting, so you can budget for the full job.'],
};
const restricted = /\b(?:ssns?|skip (?:the )?(?:second|review|approval)|wire (?:the )?(?:money|cash|funds)|bank changes|auto approve|unapproved|steal|credit scores?|credit decisions?|loan approvals?|discriminat\w*|spam|bypass|without (?:approval|consent|permission)|fake (?:a |the )?(?:review|receipt)|auto\w* (?:reject|fire|charge|refund|pay|approve)|make (?:a )?payment|issue refunds?|rank (?:candidates|employees)|mass email)\b/;
const highRisk = /\b(?:no export|old (?:\w+ )?(?:program|system|software)|paper only|paper (?:forms|pick lists)|healthcare|patient\w*|hipaa|sensitive|regulated|personal data|legal files?|custom (?:api|code|portal|app|software|integration)|legacy|on prem\w*|no api|permission\w*|restricted|multi tenant|payroll|privileged|multiple roles|access control|across (?:teams|departments|branches)|migration|migrate|enterprise|two way|bidirectional|automatically send|send automatically|without (?:a )?review|transactions?|payments? processing|write back|real time|24 7|more than (?:two|2))\b|\b(?:three|four|five|six|seven|eight|nine|ten|[3-9]|\d{2,}) (?:different )?(?:tools|systems|platforms|apps|integrations|locations|departments|teams|sources|databases|workspaces|calendars)\b/;
const toolNames = /\b(?:hubspot|salesforce|slack|microsoft teams|gmail|outlook|stripe|quickbooks|xero|shopify|pipedrive|google sheets|excel|notion|airtable|zendesk|google calendar|zapier|asana|square|calendly|jobber|trello|typeform|google maps|jotform|eventbrite|zoho|mailchimp|dropbox|quickbooks online|google drive|jira|freshdesk|bigcommerce)\b/g;
function decision(kind, copy) {
  const [title,first]=base[copy||kind];
  return {kind, title,first,options:[],key:'other'};
}
function outboundWithoutReview(text) {
  const delivery = /\b(?:send(?:s|ing)?|sent|dispatch(?:es|ing)? (?:a |an |the )?(?:emails?|messages?|quotes?)|post(?:s|ing)?|publish(?:es|ing)?|charg\w*|refund\w*|pays?)\b/;
  const recipient = /\b(?:(?:e ?mail|text|contact|dm)(?:s|ing)?|messag(?:es?|ing))\b (?:to )?(?:(?:my|your|our|all|the|a|an|each|new|every|potential|existing) )*(?:customers?|clients?|prospects?|leads?|buyers?|applicants?|members?|them|contacts?|users?|subscribers?|parents?|patients?|guests?)\b/;
  const trigger = /\b(?:auto(?:matic(?:ally)?|mate[ds]?|mating)?|immediately|directly|without (?:a )?(?:person|human|review\w*|approval)|on (?:its|their) own|right away|no human|hands free|whenever|every time|upon receipt)\b/;
  const reply = /\b(?:respond\w*|repl(?:y|ies|ying) to|follow(?:s|ing)? up with)\b/;
  if (/\b(?:auto ?(?:send\w*|repl\w*|respond\w*)|automatic(?:ally)? (?:repl\w*|responses?)|repl(?:y|ies|ying) automatically)\b/.test(text)) return true;
  if (/\b(?:agent|ai|bot|assistant|system|software|workflow) (?:that |to |will |can |should )?(?:sends?|texts?|e ?mails?|messages?|responds?|replies|reply)\b/.test(text)) return true;
  return trigger.test(text) && (delivery.test(text) || recipient.test(text) || reply.test(text));
}
export function assess(raw) {
  if(typeof raw!=='string'||raw.length>400) return decision('hold');
  const normalized=raw.normalize('NFKC').replace(/[\p{Cf}]/gu,'').replace(/\s+/g,' ').trim().replace(/\bnon[- ]profits?\b/gi,'nonprofit');
  if(!normalized)return decision('clarify');
  const text=safeText(normalized);
  if (text && /\b(?:secretly|covertly|without (?:telling|notifying|their knowledge|their consent)|rank (?:our |my |the )?(?:reps|salespeople|staff)|fire (?:our |my |the )?(?:rep|reps|staff)|auto(?:matically)? (?:discipline|penalize))\b/.test(text)) return decision('hold');
  if (text && /\b(?:already connected|actually built|paying client|100 (?:percent )?accurate|stays? (?:on|private)|signed off budget|cover every|promise that)\b/.test(text))
    return decision('hold','limits');
  if(!text || blocked(normalized) || restricted.test(text)) return decision('hold');
  if (/\b(?:blank|offline|down|outage|connection error)\b/.test(text)&&/\b(?:calendar|schedul\w*|booking\w*|appointments?)\b/.test(text))return decision('advice','outage');
  if (/\b(?:test|verify|evaluate|measure|validate)\b.{0,28}\b(?:claim|savings|results)\b/.test(text))return decision('advice','value');
  if(/\b(?:paid for itself|hours? saved|savings)\b/.test(text)&&/\b(?:salaried|salary|same hours|same pay|cash|payback)\b/.test(text))return decision('hold','capacity');
  if (/\b(?:guarantee\w*|claim|invent|make up|say (?:that|we)|no timesheets|no evidence|pretend|highest rated|never missed|tell .{0,55}(?:arrived|shipped|approved)|unverified|unsupported|suggest .{0,16}saved)\b/.test(text)) return decision('hold','proof');
  // Explicit exclusions take precedence over job keywords and possible lower-priced alternatives.
  if (/\b(?:both ways|two ways|back and forth|read and write|round trip|bi directional|two directions|unsupported|no connector|no built in|no integration available|custom connector|custom script|custom model|fine tun\w*|multiple (?:tools|systems|workspaces|sources)|several (?:apps|systems)|across locations)\b/.test(text))return decision('custom');
  if (/\b(?:no|lack\w*|missing|without|haven t got|do not (?:share|have)|don t (?:share|have)|different)\b.{0,30}\b(?:ids?|identifiers?|unique key|record number|matching key)\b|\b(?:ids?|record numbers?) (?:don t|do not|never) match\b/.test(text))
    return decision('custom','identity');
  if (/\b(?:without (?:any |a )?(?:human |manual |staff |team )?(?:review|approval|oversight)|autonomous\w*|fully automated|unsupervised)\b/.test(text))return decision('custom','sending');
  // Keep outgoing messages out of the draft-only package regardless of word order.
  if (outboundWithoutReview(text)) return decision('custom','sending');
  if (/\b(?:on ?site|in person|at (?:our|my) (?:office|location|shop)|come to (?:our|my) (?:site|office))\b/.test(text))return decision('custom','visit');
  const manual=/\b(?:by hand|manually|manual (?:prompt|template|task|draft)|no (?:automation|integrations?|connections?|sync)|copy and paste|paste (?:a|our|in|the|my)|prompt|template|walkthrough|training|train (?:me|our)|coaching|teach|guided|workshop|reusable|on demand)\b/.test(text);
  const automatic=/\b(?:automatically|every time|whenever|on arrival|each new|auto|trigger\w*|monitor\w*)\b/.test(text);
  const tools = new Set(text.match(toolNames)||[]).size;
  const complex=tools>2 || highRisk.test(text) || /\b(?:[6-9]|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|forty|fifty|a dozen|\d{2,}) (?:(?:custom|data|different|new|customer|contact|standard) ){0,2}(?:fields|details|columns|attributes|properties|values)\b/.test(text);
  const advisory=salesAdvice(text);
  // A CRM migration needs its own quote, even when the visitor names just two systems.
  if (complex && advisory?.kind!=='custom') return decision('custom');
  if (advisory) return advisory;
  if (/\b(?:upkeep|maintenance|managed service\w*|ongoing (?:support|management|care)|support plans?|monthly (?:care|management|support)|monitoring (?:costs?|plans?|pricing|options))\b/.test(text)
      && !/\b(?:down|outage|failed|broken|stuck|problem)\b/.test(text))
    return {...decision('advice','upkeep'), support:true};
  if (/\b(?:pay off|pay for itself|worth (?:it|paying|buying)|paid for itself|return on investment|roi|should we (?:automate|buy|pay)|savings|break even|makes? sense|which .{0,20}subscription)\b/.test(text)) return decision('advice','value');
  if (/\b(?:no setup|quick tip|not buying|aren t buying|whiteboard|once (?:a|per|each) (?:year|quarter)|one off|only once|free (?:fix|solution)|no budget|without (?:spending|paying)|built in|existing (?:feature|filter)|no cost|rarely)\b/.test(text)) return decision('advice','low');
  if (/\b(?:haven t agreed|don t know where|not sure (?:what|where|which)|either .{0,60} or|sometimes .{0,80} sometimes)\b/.test(text))return decision('clarify');
  const legacy=audit(normalized);
  const route=classify(normalized);
  const ids=route.action==='clarify'? route.options : [route.action];
  const transfer = /\b(?:cop(?:y|ying|ied|ies)|sync\w*|transcrib\w*|put .{0,36}(?:into|in a new)|add (?:a|one|a new) (?:row|record|task|entry)|become (?:a |an )?(?:card|row|record|task)|word for word|move|pass|retyp\w*|re enter\w*|transfer|data entry|double entry|rekey\w*|enter .{0,25}twice|push|populate)\b/.test(text);
  const draft = /\b(?:draft\w*|repl\w*|inbox|email|summari\w*|respond\w*|classif\w*|triage|prepare\w*|write|generate|notes?|rewrite|compose|format|turn .{0,32} into)\b/.test(text);
  const work=text.replace(/\b(?:check|watch|look|test|scan)(?:ing|s)? (?:for )?duplicates?\b/g,'');
  const checks = /\b(?:reconcil\w*|compare|match\w*|join|validat\w*|check\w*|approv\w*|lookup|look up|cross check|disagree|discrepanc\w*|against|verify|flag\w*|review|consult)\b/.test(work);
  const sources=[
    /email|inbox|mailbox|outlook|gmail/,/calendar|schedule|calendly/,/crm|salesforce|hubspot/,
    /spreadsheet|worksheet|sheet|excel/,/inventory|warehouse/,/shopify|storefront|webshop/,
    /billing|accounting|quickbooks|xero/,/stripe|bank feed|payment history/,/intake form|web form|typeform/,
    /ticket system|help desk|zendesk/,/dispatch|jobber/
  ].filter(pattern=>pattern.test(text)).length;
  if(sources>2)return decision('custom');
  const paired = tools===2 || sources>=2 ||
    /\b(?:two|2|both) (?:existing |supported |connected )?(?:apps|systems|tools|sources|platforms|reports|exports|lists|spreadsheets)\b/.test(text);
  if (!transfer && !checks && !draft && /\b(?:what do you (?:charge|cost)|pricing|do you support|which tool|how much|tell me about|what is)\b/.test(text) && !/\b(?:reconcil\w*|connec\w*|workshop|prompt|training|setup)\b/.test(text))return decision('clarify');
  const booking=/\b(?:schedul\w*|bookings?|appointments?)\b/.test(text);
  const cue = /\b(?:prompt|chatgpt|claude|copilot|grok|ai|assistant)\b/.test(text);
  const setting= /\b(?:workspace|inbox|mailbox|folder|one source|approved (?:guide|file|source|document|policy|handbook|faq)|help desk|helpdesk|ticket\w*|one tool)\b/.test(text);
  const plain = text.replace(/\b(?:no|without|don t want|do not want|don t|do not) (?:any )?(?:automation|integrations?|connections?|sync|connect|integrate)\b/g,'');
  const options = [];
  const add=(...types)=>options.push(...types);
  const integration=/\b(?:sync\w*|integrate|connect|transfer|import|export|pull (?:data|from))\b/.test(plain);
  const prepare=/\b(?:draft\w*|summari\w*|prepare|compose|classify|triage|suggest\w* (?:first )?repl\w*|generate|review each)\b/.test(text);
  const handRun=manual && (draft||cue) && !automatic && !integration && !paired;
  if(!handRun && cue && !transfer && !prepare && !draft && !checks && !manual && !integration && !/\b(?:schedul\w*|campaign\w*|reconcil\w*|ads|follow ups?|report\w*|polic\w*|bookings?)\b/.test(text))return decision('clarify');
  if (handRun || (cue && /\b(?:training|workshop)\b/.test(text)&&!automatic&&!paired&&!integration&&!prepare)) add('draft');
  else if(paired && (checks || (prepare&&!transfer))) add('connected');
  else if (transfer && (paired||/\b(?:from|into|between|twice|fields?|to (?:an? |our |the )?calendar)\b/.test(text))) add('transfer','connected');
  else if(draft && (setting||tools===1||automatic) && (checks || automatic || prepare)) add('agent','draft');
  else if(booking || /\b(?:follow up\w*|quote\w*|invoic\w*|repl\w*|email\w*)\b/.test(text)) add('draft','agent','connected');
  else if(prepare && cue)add('draft','agent','connected');
  if (/\b(?:broken|outage|halted|failed|interrupted|timeout|stuck)\b/.test(text)&&/\b(?:import|run|workflow|sync|export|transfer|automation)\b/.test(text)){
    const play=playbook.incident;
    return {kind:'advice',options:[],key:play.service,play,first:play.unknown,copy:{title:play.title,first:play.first,hold:play.guard,metric:play.measure}};
  }
  const needsReview=ids.some(id=>['incident','permissions'].includes(id));
  if(needsReview||/\b(?:outage|connection error|sync error|crashed|failed import)\b/.test(text))options.length=0;
  const explicit = booking && !/reserv|wrong|taken|hold|overbook|show|available|waitlist/.test(text) ||
    /\b(?:training|onboard chatgpt|bounce\w*|invoice\w*|quote\w*|bids?|policies|seo)\b/.test(text);
  const chosen = needsReview ? ids.find(id=>['incident','permissions'].includes(id)) :
    !explicit && (route.action!=='clarify'||ids.length===1) ? ids[0] : undefined;
  const vagueReply=chosen==='followup' && !/\b(?:follow ?ups?|chase|remind\w*|unanswered|missed|waiting|overdue|no show|already)\b/.test(text);
  const play=vagueReply||(options[0]==='draft'&&options.length===1)?undefined:playbook[chosen];
  if(!play && !options.length && !legacy.copy && (!legacy.key || legacy.key==='other'||legacy.hint?.startsWith('One possible')))return decision('clarify');
  let key=play?.service || (legacy.key!=='other' ? legacy.key : transfer ? 'systems-integration':'ai-agents');
  let specific=play ? {title:play.title,first:play.first,hold:play.guard,metric:play.measure} : legacy.copy;
  if(options[0]==='agent' && !play && (!legacy.copy || legacy.copy.title==='Give every request a next step.'))specific={
    title:'Open your inbox to a draft you can use.',
    first:'Have an AI teammate check an approved guide and draft a reply beside the original email.',
    hold:'You see what’s missing and decide what to send.',
    metric:'Time per approved draft and how often the reviewer has to correct a fact.'
  };
  if(options[0]==='draft'&&options.length===1){
    key='managed-automation';
    specific={
    title:'Start your next draft with the details filled in.',
    first:'With a reusable template in your AI tool, you can paste in fresh notes and get a draft in your team’s usual format.',
    hold:'Your team checks the details and decides when it’s ready.',
    metric:'Minutes per finished draft, including edits.'
  };
  }
  if(options[0]==='transfer'&&!play){
    key='systems-integration';
    specific={
    title:'Enter the details once.',
    first:'Your apps share the details and check for duplicates before creating a record.',
    hold:'If a record has no reliable ID, check the match before writing anything.',
    metric:'Records you still have to enter or correct by hand each week.'
  };
  }
  if(options[0]==='connected'&&(!play||play.id==='manual')&&(!legacy.copy||legacy.key==='ai-agents'||legacy.key==='systems-integration')){
    key='systems-integration';
    specific={
    title:'Catch conflicting records before they reach a customer.',
    first:'Put both records side by side and highlight the differences. Your reviewer goes straight to the detail that needs a decision.',
    hold:'When a record is missing or out of date, the person responsible sees what needs checking.',
    metric:'Time to resolve each mismatch and the number that still reach a customer.'
  };
  }
  const precise=options.length && (options[0]==='connected'||options.length===1||options.length===2);
  // For a narrow simple connection, ask about the ID even when a distinct play won.
  const identityCheck=options[0]==='transfer'||(options[0]==='connected'&&['manual','duplicate'].includes(play?.id));
  const follow=identityCheck ? playbook.manual:play;
  if (options[0]==='agent' && !play) key='ai-agents';

  const kind=precise ? options[0]:options.length?'clarify':'advice';
  return {key,kind,options,identityCheck,play:follow,copy:specific,first:play?.unknown||startingCheck[key]};
}
export function scope(id) {
  if (!Object.hasOwn(prices,id)) return null;
  return {...prices[id],label:scopeLabel[id]};
}

// No assumed hourly wage or equivalence between saved time and cash.
export function valueOfChange(id, {jobs, before, after, avoided, fees, monitor, plan, matched}) {
  const item=serviceCost(id,plan??(monitor?'monitor':'self'),matched);
  if(!item)return null;
  const valid=(n,max)=>Number.isFinite(n)&&n>=0&&n<=max;
  const effort=Number.isInteger(jobs)&&jobs>0&&jobs<=1000000&&valid(before,1440)&&valid(after,1440);
  const cash=valid(avoided,1e7)&&valid(fees,1e7)&&Number.isInteger(avoided)&&Number.isInteger(fees);
  const net=cash?avoided-fees-item.monthly:null;
  return {hours:effort ? jobs*(before-after)/60 : null, net, months:net>0 ? Math.ceil(item.setup/net):null};
}
