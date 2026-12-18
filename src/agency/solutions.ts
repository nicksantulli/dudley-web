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
    copy:'Connect your software and spreadsheets so one change reaches everyone who needs it. Anything that doesn’t match goes to a person.',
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
    intro:'When a client asks what’s included, give the person on the call the signed agreement and the latest changes.',
    question:'Did we agree to a second review?',
    action:'A client asks for another round of edits. The assistant finds one review in the signed proposal and a request for a second in a later email. It puts the two passages side by side.',
    check:'The project lead can see exactly what needs approval before promising more work. A contractor can only open material already shared with them.',
    measure:'How long it takes to confirm what’s included and how often the team has to correct an answer.',
    links:['company-knowledge','ai-agents','custom-software']},
  {slug:'construction-and-trades',name:'Construction and trades',shot:'dispatch',
    intro:'Give the crew the latest plan before they load the truck. Show the office which visits a change could affect.',
    question:'Which door are we installing?',
    action:'The customer switched from a left-hand door to a right-hand one. The system matches the signed change to the job number and spots the old door on the crew’s packing list.',
    check:'The dispatcher sees the exact difference and confirms the new part before sending the crew. An unsigned change or a missing job number goes back to the office.',
    measure:'Return trips caused by outdated instructions, out of all visits each week.',
    links:['systems-integration','custom-software','managed-automation']},
  {slug:'retail-and-ecommerce',name:'Retail and e-commerce',shot:'switchboard',
    intro:'Give a shopper a clear answer about a delivery while you have the order open.',
    question:'Can I still change my address?',
    action:'The store shows a shipping label, but the carrier hasn’t scanned the package. The agent puts both updates in front of support and drafts a request for the warehouse to check the box.',
    check:'A missing scan doesn’t mean the box is still on the shelf. Support verifies the customer and waits for the warehouse to confirm what can change.',
    measure:'The share of address requests resolved on first contact and how often a promised change falls through.',
    links:['ai-agents','systems-integration','growth-analysis']},
  {slug:'manufacturing-and-distribution',name:'Manufacturing and distribution',shot:'dispatch',
    intro:'Before you promise a ship date, see which parts are free to sell and which are already spoken for.',
    question:'Can we ship all 60 today?',
    action:'A buyer needs 60 brackets. The shelf count is 80, but another order has 30 reserved. The system shows 50 available and sends the shortage of 10 to purchasing.',
    check:'Purchasing confirms when the missing brackets can arrive. The rep checks with the buyer before splitting the shipment or offering a substitute.',
    measure:'The share of orders shipped in full by the promised date, alongside rush shipping costs.',
    links:['systems-integration','report-reconciliation','ai-agents']},
  {slug:'software-and-technology',name:'Software and technology',shot:'signal',
    intro:'Find the setup step that leaves new customers asking for help, with their support questions beside it.',
    question:'Why did setup stop at the invitation?',
    action:'New accounts reach the invite screen, but some never add a teammate. A report pairs that step with support requests about expired links and groups accounts by signup week.',
    check:'The product team checks the links before blaming the screen. We set aside test accounts and flag changes in how invitations were counted.',
    measure:'The share of new accounts that add a teammate in their first week and how many need help to get there.',
    links:['growth-analysis','report-reconciliation','managed-automation']},
  {slug:'nonprofits-and-foundations',name:'Nonprofits and foundations',shot:'studio',
    intro:'Give grant deadlines a place on the calendar, with the signed terms and the person responsible close at hand.',
    question:'Did the extension cover both reports?',
    action:'An amendment gives the team another month for a progress report. The financial report still has its original deadline. The assistant shows both dates and links each one to the signed terms.',
    check:'The program lead confirms the dates before reminders go out. A colleague can receive a reminder without gaining access to a restricted attachment.',
    measure:'Time spent checking each reporting calendar and how often staff need to correct a reminder.',
    links:['company-knowledge','custom-software','managed-automation']}
] as const satisfies ReadonlyArray<{slug:string;name:string;shot:string;intro:string;question:string;action:string;check:string;measure:string;links:Service[]}>;
export const industryUrl = (slug:string) => '/industries/'+slug+'/';
export const resources = [
  ['Field notes','/field-notes/','Practical guides to AI and software'],
  ['Interactive examples','/work/','Change a detail and see the decision change'],
  ['Case studies','/case-studies/','See a sales desk and a pay statement in action'],
  ['Our approach','/approach/','From access and testing to ongoing support']
] as const;
