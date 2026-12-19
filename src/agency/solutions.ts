import { sales, services } from './services';

type Service = typeof services[number]['slug'];
export const serviceUrl = (slug: Service) => '/services/' + slug + '/';
export const serviceName = (slug: Service) => services.find(s => s.slug === slug)!.name;

export const offers = [
  {slug:'ai-agents', label:'AI teammates', shot:'switchboard',
    copy:'Get a draft reply with the latest booking or order details while the customer is still on the line.',
    start:'You can compare sample drafts with past replies before deciding what to use. Your team approves each message.'},
  {slug:'company-knowledge', label:'Company knowledge', shot:'archive',
    copy:'Give new hires answers they can check, with a link to the policy they’re allowed to see.',
    start:'A new hire and a manager can ask the same question. You can see what each person would get before you share access.'},
  {slug:'systems-integration',label:'Systems integration',shot:'divide',
    copy:'Enter a change in one place and see it reach the people who need it in the tools they already use.',
    start:'You can review a week of sample updates matched by record number. Conflicts stay on hold until you confirm the right match.'},
  {slug:'custom-software',label:'Custom software',shot:'studio',
    copy:'See which requests need approval and give clients a place to check progress without calling you.',
    start:'See how a recent decision would look on one screen, with the relevant files and the next step together.'},
  {slug:'growth-analysis',label:'Growth analysis',shot:'signal',
    copy:'See which questions buyers ask in search and AI tools, what your site leaves unanswered and which ads lead to sales.',
    start:'Before you move your budget, compare which questions your site answers with the inquiries you can trace to paying customers.'},
  {slug:'report-reconciliation',label:'Data and reporting',shot:'plotter',
    copy:'Find the credit, duplicate or missing payment behind a disputed total without reading every row.',
    start:'You can check one difference first. We match the dates and definitions, then show the orders and payments behind it.'},
  {slug:'managed-automation',label:'Launch and support',shot:'dispatch',
    copy:'Get help when work goes missing between tools or an update changes how your software works.',
    start:'You’ll know who gets an alert, which records need a second look and how to keep working if an update fails.'}
] as const satisfies ReadonlyArray<{slug:Service;label:string;shot:string;copy:string;start:string}>;

export const catalog = [...offers,...sales.map(s=>({slug:s.slug,label:s.name}))];
export const demonstrations = [...offers.slice(0,2),{slug:'crm-revenue-operations',label:'Sales operations'} as const,...offers.slice(2)];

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
  ['Field notes','/field-notes/','Choose a project and check what it could save you'],
  ['Agents at work','/work/','See which follow-ups you can skip'],
  ['Case studies','/case-studies/','See which calls come first and how to check a payout'],
  ['How we work','/approach/','See your agent work before you switch']
] as const;
