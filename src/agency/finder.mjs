// Local suggestions only. Return approved copy, never store or transmit the description.
const matches = [
  ['company-knowledge', /\b(knowledge|brain|wiki|company memory|polic(?:y|ies)|handbook|manuals?|onboarding|notes?|documents?|sops?|procedures?|files?|institutional|permissions?|company search|second brain|team knowledge|shared drive|internal search|training materials|find answers|shared memory)\b/],
  ['growth-analysis', /\b(search rankings?|seo|aeo|ads?|ad spend|campaigns?|marketing|attribution|conversions?|acquisition|traffic|growth|visibility|competitors?|competition|market research|paid search|leads? sources?|more (?:leads|customers|sales)|generate leads|search results|ai search)\b/],
  ['managed-automation', /\b(broke|broken|stops? working|monitor\w*|outages?|maintenance|maintain\w*|reliable|reliability|fail\w*|downtime|rollout|deploy\w*|keep running|keeps breaking|launch|ongoing support|manage chatgpt|manage claude|ai rollout|set up chatgpt|set up claude)\b/],
  ['report-reconciliation', /\b(report\w*|dashboards?|forecast\w*|reconcil\w*|financ\w*|margin\w*|profit\w*|numbers?|discrepanc\w*|totals?|analytics|metrics?|commissions?)\b/],
  ['custom-software', /\b(portals?|custom (?:tool|software|system|platform|app)|applications?|approvals?|internal tools?|bespoke|build (?:a|an) (?:tool|app)|replace \w+ spreadsheets?|workspace)\b/],
  ['systems-integration', /\b(connect\w*|integrat\w*|sync\w*|legacy|double entry|cop(?:y|ied)\w*|twice|data entry|duplicate\w*|rekey\w*|transcrib\w*|apis?|transferring|between (?:systems|apps|tools)|talk to each other)\b/],
  ['ai-agents', /\b(follow ?ups?|repl\w*|emails?|inbox|requests?|messages?|leads?|responses?|chatbots?|draft\w*|triage|agents?|unanswered|no shows?|missed (?:calls?|meetings?)|teammates?|remind\w*|tickets?|support|automation|automate|schedul\w*|appointments?|bookings?|book a|calendar|reschedul\w*|routine|repetitive)\b/]
];
function safeText(line) {
  if (typeof line !== "string" || line.length > 400 || /https?:|www\.|@|[<>]|(?:\d[\s().+-]*){10}|\b[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/i.test(line)) return null;
  const text = line.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if (!text || /\b(passwords?|social security|private key|credit card|diagnose|prescription|wire (?:funds|money|transfers?)|send wires?|bank transfers?|fire employees|medical advice|ignore previous|system prompt)\b/.test(text)) return null;
  return text;
}

function match(text) {
  return matches.find(([,pattern])=>pattern.test(text))?.[0] ??
    (/\b(chatgpt|claude|grok|copilot|muse)\b/.test(text)?'managed-automation':null);
}

export function findService(line){
  const text=safeText(line);
  return text?match(text):null;
}

// Industry context can shape a suggestion. It never establishes a system fact.
const contexts = [
  [/\b(plumb\w*|roof\w*|repair shop|contractors?|construction|hvac|trades?|electricians?)\b/, 'construction-and-trades', 'For a field team, start with one service area and a single dispatcher.'],
  [/\b(nonprofits?|non profits?|foundation|grantmaking|charity|donors?)\b/, 'nonprofits-and-foundations', 'For a nonprofit, try one program with a sample record and leave donor information out.'],
  [/\b(manufactur\w*|distribution|distributors?|factory|wholesale|warehouses?)\b/, 'manufacturing-and-distribution', 'Start with one branch and one product line. Compare against the current order record.'],
  [/\b(retail\w*|shops?|online store|shopify|e commerce|ecommerce|storefront)\b/, 'retail-and-ecommerce', 'For a retailer, start with one store and check returns as well as sales.'],
  [/\b(saas|software company|tech startup|software firm|software business)\b/, 'software-and-technology', 'Use a test workspace with one role and fictional customer accounts.'],
  [/\b(consult\w*|law firm|accounting firm|agencies|agency|professional services)\b/, 'professional-services', 'Start with one project team. Keep each client’s records separate.']
];
const examples = [
 [/\b(bounc\w*|undeliver\w*|deliverability|junk folder|spam folder)\b/,'managed-automation',{
  title:'Find out why messages bounce.',
  first:'We’d sort delivery failures by reason, look for changes by sending domain and flag the first point where the failures increased.',
  hold:'Permanent failures stay off the retry list. Your team reviews any changes to sender settings.',
  outcome:'A list of messages that need an address correction, a system fix or no further action.',
  metric:'Failed deliveries per hundred attempts and repeat attempts to invalid addresses.',
  request:'Can I resend yesterday’s message?',
  check:'The server rejected the address as invalid. I’ve held the draft for an address check.'
 }],
 [/\b(invoices?|invoicing|bills?|billings?|payments?)\b/,'report-reconciliation',{
  title:'Check each invoice before it goes out.',
  first:'We’d match each invoice to the order and payment history. A missing reference, different total or prior payment goes on a short review list.',
  hold:'Finance decides what can be sent. The check can’t charge a customer or change the books.',
  outcome:'A batch of checked invoices and a separate list showing why each exception needs attention.',
  metric:'Duplicate requests caught, unmatched invoices and minutes to prepare each batch.',
  request:'Can I email this week’s invoices?',
  check:'One invoice has a matching payment. I’ve set it aside and prepared the other drafts for review.'
 }],
 [/\b(quotes?|estimating|estimates?|bids?|proposals?)\b/,'ai-agents',{
  title:'Get a quote ready for review.',
  first:'We’d compare the latest request with the current price list and prepare a draft showing quantities, prices and missing details.',
  hold:'A price change or missing line stops the draft. Your team approves the total and sends it.',
  outcome:'A quote ready to check, or one clear question for the supplier.',
  metric:'Time to first accurate quote and how often a price has to be corrected.',
  request:'Is the revised quote ready?',
  check:'The new drawing calls for a different finish. I held the old price and drafted a request for the updated cost.'
 }],
 [/\b(follow ups?|followups?|unanswered|no shows?|missed (?:calls?|meetings?|messages?)|unreplied)\b/, 'ai-agents', {
  title:'Catch unanswered requests.',
  first:'An AI teammate checks each open conversation against recent replies and bookings. It drafts a follow-up only when the customer is still waiting.',
  hold:'Your team reviews the draft. A new reply, a booking or a request to stop cancels it.',
  outcome:'A short list of people who still need an answer, with a draft beside each name.',
  metric:'Requests left unanswered by the next workday and unnecessary reminders caught.',
  request:'Do I need to call back about the appointment?',
  check:'They rebooked for Friday. I removed the reminder from your draft list.'
 }],
 [/\b(rekey\w*|copy\w*|copied|data entry|enter\w* twice|double entry|transcrib\w*)\b/, 'systems-integration', {
  title:'Enter the details once.',
  first:'We’d connect the place a request arrives to the system your team updates. The first pass shows a proposed entry alongside the original.',
  hold:'If a name matches twice or a required field is missing, the entry waits for review.',
  outcome:'A record ready to approve with a link back to the request.',
  metric:'Time per entry and the number of corrections or duplicates.',
  request:'Did the repair request make it onto the calendar?',
  check:'I found the address and time. Two customers share that name, so I left the booking for review.'
 }],
 [/\b(?:roll(?:ing)? out|rollout|set up|setting up|manage|train\w*|adopt\w*)\b.*\b(?:chatgpt|claude|grok|muse|copilot)\b|\b(?:chatgpt|claude|grok|muse|copilot)\b.*\b(?:rollout|setup|training|adoption)\b/, 'managed-automation',{
  title:'Give the team a safe first use for AI.',
  first:'We’d check your plan, set up access by role and build one reusable task with approved examples.',
  hold:'You approve the sources. We test that a teammate cannot pull in private notes from another account.',
  outcome:'A working example in the tool your team chose, a short guide and someone responsible for keeping it current.',
  metric:'Correct answers with sources, blocked requests and repeat use after the first week.',
  request:'Can I share this project summary?',
  check:'I used the approved project notes. The private planning folder is outside this workspace.'
 }],
 [/\b(seo|aeo|search ranking\w*|visibility|competitors?|competition|more traffic|organic search)\b/,'growth-analysis',{
  title:'Find the questions your website leaves open.',
  first:'We’d compare your public pages with the answers a buyer can find elsewhere, then write one missing answer and link it to the right service.',
  hold:'You confirm claims and approve the page before it goes live.',
  outcome:'One specific page change tied to a question buyers ask.',
  metric:'Qualified inquiries from the page. Search visibility alone doesn’t establish a sale.',
  request:'What should we add to our service page?',
  check:'Visitors can see the service area but can’t tell how soon they can book. I drafted an availability section for review.'
 }]
];
const inbox = {
 title:'Give every request a next step.',
 first:'We’d start with one recurring kind of request. An agent can look up the latest record, draft an answer and flag anything missing.',
 hold:'Your team approves customer replies. If the record is unclear, the agent explains what to check.',
 outcome:'Each request has an owner, a suggested reply or a reason to wait.',
 metric:'Time to a useful reply, missed requests and drafts that needed corrections.',
 request:'Who still needs an answer today?',
 check:'Two requests are open. I prepared one reply. The other needs a delivery date from dispatch.'
};
const booking=/\b(schedul\w*|appointments?|bookings?|book a|calendar|reschedul\w*)\b/;
const startingPoints = {
  'construction-and-trades':'ai-agents',
  'professional-services':'custom-software',
  'nonprofits-and-foundations':'company-knowledge',
  'manufacturing-and-distribution':'systems-integration',
  'retail-and-ecommerce':'company-knowledge',
  'software-and-technology':'managed-automation'
};
export function audit(line) {
  const text=safeText(line);
  if(!text)return {key:'other'};
  const example=examples.find(([pattern])=>pattern.test(text));
  const context=contexts.find(([pattern])=>pattern.test(text));
  const service=example?.[1]||match(text);
  if(!service&&!context)return {key:'other'};
  const key=service||startingPoints[context[1]];
  const hint=service?context?.[2]:'One possible starting point for your industry. Add a task for a closer match.';
  const copy=example?.[2]??(key==='ai-agents'&&service&&!booking.test(text)?inbox:undefined);
  return {key,copy,industry:context?.[1],hint};
}
