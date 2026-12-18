import { services } from './services';

type Service = typeof services[number]['slug'];
export const serviceUrl = (slug: Service) => '/services/' + slug + '/';
export const serviceName = (slug: Service) => services.find(s => s.slug === slug)!.name;

export const offers = [
  {slug:'ai-agents', label:'AI teammates', shot:'switchboard',
    copy:'Get an agent that sorts requests, looks up details and prepares replies for your team to review.',
    start:'Pick one kind of request. Use a few anonymized examples to compare the agent’s drafts with the replies your team sent. Have a person approve each reply.'},
  {slug:'company-knowledge', label:'Company knowledge', shot:'archive',
    copy:'Ask a question across company files. Each answer respects the reader’s permissions and links back to its source.',
    start:'Start with questions new hires keep asking. Choose a source and an owner for each answer. Test the same question as a new hire and as a manager before expanding access.'},
  {slug:'systems-integration',label:'Systems integration',shot:'divide',
    copy:'Connect older software, spreadsheets and newer apps so one change reaches everyone who needs it. Anything that doesn’t match goes to a person.',
    start:'Find a detail someone enters twice. Choose which system owns it. Compare a week of updates using a shared record ID and flag mismatches before turning on writes.'},
  {slug:'custom-software',label:'Custom software',shot:'studio',
    copy:'Give staff a single workspace for assignments, approvals and status updates. Or give customers a portal to check progress themselves.',
    start:'Pick a decision that takes several tabs. Sketch a single screen with just the facts and actions needed. Try it on a recent case alongside the current process.'},
  {slug:'growth-analysis',label:'Growth analysis',shot:'signal',
    copy:'Compare search visibility, AI mentions and ad referrals. Trace known inquiries through to customers before deciding where to spend next.',
    start:'Take one product and list the questions buyers ask before calling. Check which answers they can find, then trace inquiries to paying customers before changing the budget.'},
  {slug:'report-reconciliation',label:'Data and reporting',shot:'plotter',
    copy:'Get a report that brings different systems together and shows the records behind each difference, down to the missing or duplicated entry.',
    start:'Choose one disputed number. Use the same date range and definition in both reports, then match individual records to separate missing items from duplicates.'},
  {slug:'managed-automation',label:'Launch and support',shot:'dispatch',
    copy:'Dudley tests updates, watches for missed runs and keeps your automations working as tools and people change.',
    start:'Choose a process that can fail quietly. Define what a successful run should leave behind, who checks for it and the manual step to take if it never arrives.'}
] as const satisfies ReadonlyArray<{slug:Service;label:string;shot:string;copy:string;start:string}>;

export const industries = [
  {slug:'professional-services',name:'Professional services',shot:'archive',
    intro:'Give the next person on a client account the decisions, deadlines and documents they need to pick up the work.',
    question:'What did we agree to?', action:'A project lead asks for the last approved scope. The assistant finds the signed version, quotes the relevant passage and calls out any more recent requests that still need approval.',
    check:'Change the person asking. A contractor should only see the files already shared with them. If two proposals conflict, the account lead settles it.',
    measure:'Time to find a confirmed answer and how often someone has to correct it.',
    links:['company-knowledge','ai-agents','custom-software']},
  {slug:'construction-and-trades',name:'Construction and trades',shot:'dispatch',
    intro:'Keep changes to the job connected to the schedule, the office and the crew in the field.',
    question:'Does the crew have the latest plan?', action:'When a customer approves a change, the system matches it to the job, compares the revision with the crew’s copy and flags affected visits for the dispatcher.',
    check:'Try two jobs with similar addresses and an unsigned change. Both need a confirmed job number and approval before the schedule can change.',
    measure:'Visits that needed a second trip because the crew had the wrong information.',
    links:['systems-integration','custom-software','managed-automation']},
  {slug:'retail-and-ecommerce',name:'Retail and e-commerce',shot:'switchboard',
    intro:'Let the person answering a customer see what the store, warehouse and carrier know about an order.',
    question:'Can I still change my address?',action:'An agent checks the fulfillment status and the carrier’s last scan. It prepares a reply with the options still available and gives the support team the source.',
    check:'If the warehouse already packed the order or the carrier feed is late, the agent asks fulfillment to confirm before anyone promises a change.',
    measure:'Requests resolved on the first contact and corrections after a reply.',
    links:['ai-agents','systems-integration','growth-analysis']},
  {slug:'manufacturing-and-distribution',name:'Manufacturing and distribution',shot:'dispatch',
    intro:'Connect purchase orders, stock levels and supplier promises so a rep can quote a date the team can meet.',
    question:'Can we ship the full order?',action:'The system checks the current revision, subtracts committed stock and brings the remaining items to purchasing with the supplier’s last update.',
    check:'Try a partial shipment and a substitute part. Keep both out of the available count until someone verifies which lines they cover.',
    measure:'Orders that ship on the promised date and the cost of rush deliveries.',
    links:['systems-integration','report-reconciliation','ai-agents']},
  {slug:'software-and-technology',name:'Software and technology',shot:'signal',
    intro:'Connect product activity with what customers tell support and what the account team hears on calls.',
    question:'Where do new teams get stuck?',action:'A weekly report groups accounts by signup week, checks who completed setup and shows the support questions most often associated with unfinished steps.',
    check:'Separate test workspaces, existing customers and signups from before a tracking change. Have the product team review examples before attributing a drop to a feature.',
    measure:'The share of new accounts completing setup in their first week and how often they need help.',
    links:['growth-analysis','report-reconciliation','managed-automation']},
  {slug:'nonprofits-and-foundations',name:'Nonprofits and foundations',shot:'studio',
    intro:'Give program staff a clear record of commitments, reporting dates and the documents behind each grant.',
    question:'Which reports are coming due?',action:'A private workspace brings together signed grant terms and amendments. It prepares a calendar with a link to each source and a staff owner for each deadline.',
    check:'Test an amended deadline and a restricted attachment. A program lead confirms the date. Only authorized staff can open the attachment. Funding decisions stay with people.',
    measure:'Time spent preparing the review and the number of deadlines corrected before reminders go out.',
    links:['company-knowledge','custom-software','managed-automation']}
] as const satisfies ReadonlyArray<{slug:string;name:string;shot:string;intro:string;question:string;action:string;check:string;measure:string;links:Service[]}>;
export const industryUrl = (slug:string) => '/industries/'+slug+'/';
export const resources = [
  ['Field notes','/field-notes/','Practical guides to AI and software'],
  ['Interactive examples','/work/','Change a detail and see the decision change'],
  ['Case studies','/case-studies/','See a sales desk and a pay statement in action'],
  ['Our approach','/approach/','From access and testing to ongoing support']
] as const;
