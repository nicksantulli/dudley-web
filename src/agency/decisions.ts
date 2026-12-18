import type {offers, industries} from './solutions';

type Slug = "approach" | (typeof offers)[number]['slug'] | (typeof industries)[number]['slug'];
type Proof = {
  headline:string;
  prompt:string;
  change:string;
  reset:string;
  ledger:string;
  before:[string,string,string,string];
  after:[string,string,string,string];
  payoff:string;
  method:string;
  art:string;
}
export const decisions = {
 approach:{
  headline:'Would you send this?',
  prompt:'A customer wants delivery by noon. An agent has a reply ready. Test what happens if the truck runs late.',
  change:'Delay the truck by two hours',reset:'Put the truck back on time',ledger:'Friday delivery',
  before:['11 am','Expected arrival','Ready for review','“We expect to be there by 11. I’ll call you if that changes.”'],
  after:['1 pm','After the deadline','Hold the reply','The agent withdraws the promise and flags the delay for dispatch. A person agrees on a new time with the customer.'],
  payoff:'Catch a broken promise before it leaves the building.',
  method:'We test changes against a copy of the workflow before anyone relies on it.',art:'dispatch'
 },
 'ai-agents':{
  headline:'Should you call back?',
  prompt:'A customer missed a meeting. Your rep has a reminder to follow up at noon.',
  change:'Let the customer rebook',reset:'Undo the new booking',ledger:'Today’s calendar',
  before:['10 am','Missed call','Follow up at noon','The agent finds no new booking and drafts a note for your rep.'],
  after:['Friday, 9 am','Rebooked','Skip the reminder','The calendar changed. The agent withdraws the draft and keeps Friday’s booking.'],
  payoff:'One less awkward call.',
  method:'We connect your inbox, calendar and customer records. Before a reply goes out, the agent checks what changed. If the calendar is behind, it holds the draft for your rep.',
  art:'switchboard'
 },
 'company-knowledge':{
  headline:'Who can see your notes?',
  prompt:'You’ve shared a pickup time with dispatch. Your notes also contain a question for your manager.',
  change:'View as dispatch',reset:'View as the rep',ledger:'Pickup notes',
  before:['Thursday at 4','Shared with dispatch','Your private note','Ask my manager how much room we have on price.'],
  after:['Thursday at 4','Shared by the rep','Pickup confirmed','Dispatch can find the time and the source. Your pricing question stays private.'],
  payoff:'Share one answer. Keep the rest private.',
  method:'We separate your personal workspace from the company library. Permissions apply before search, so a private note can’t turn up in someone else’s answer or preview.',
  art:'archive'
 },
 'systems-integration':{
  headline:'Which address is on the truck?',
  prompt:'A customer calls to change the delivery address. The driver already has a route.',
  change:'Move the delivery to Pine St.',reset:'Restore the first address',ledger:'Order 418',
  before:['24 Elm St.','Order address','Driver sees 24 Elm','The driver’s stop matches the order.'],
  after:['18 Pine St.','Order address','Driver sees 18 Pine','Order 418 matches. The driver gets the corrected stop and dispatch sees the change.'],
  payoff:'Enter a change once.',
  method:'We connect the systems you already use, including older ones that rely on files. When two records don’t match, the change waits for someone who knows the order.',
  art:'basin'
 },
 'custom-software':{
  headline:'What’s holding up the permit?',
  prompt:'Your client has already sent the signed plan. They’re calling to ask what else you need.',
  change:'Add the missing drawing',reset:'Remove the drawing',ledger:'Permit documents',
  before:['1 of 2','Received','Site drawing needed','The client sees the one file still missing and where it belongs.'],
  after:['2 of 2','Received','Ready for review','The project lead can check both files. The permit still needs approval.'],
  payoff:'Give each person the right screen.',
  method:'We build a client portal or internal tool around the next decision. Clients see their own requests. Staff see what needs review, who owns it and when it’s due.',
  art:'studio'
 },
 'growth-analysis':{
  headline:'Which ad would you run again?',
  prompt:'Each campaign cost $1,200. Social brought twice as many inquiries. Now follow them through to a sale.',
  change:'Count paid customers',reset:'Compare inquiries',ledger:'April campaigns',
  before:['$20','$10','Social costs less per inquiry','Search brought in 60 inquiries. Social brought in 120.'],
  after:['$200','$600','Search costs less per sale','Within 30 days, six search customers bought and two social customers bought.'],
  payoff:'See where your best customers came from.',
  method:'We connect lead sources to paid orders, separate untracked sales and check refunds. For search and AI answers, we find buyer questions your site leaves open and measure which pages bring qualified inquiries.',
  art:'signal'
 },
 'report-reconciliation':{
  headline:'Where did the $300 go?',
  prompt:'Sales reported $8,400. Finance has $8,100. Find the difference before the meeting.',
  change:'Check late returns',reset:'Show original totals',ledger:'Friday close',
  before:['$8,400','$8,100','$300 to explain','The sales export and the finance ledger closed at different times.'],
  after:['$8,100','$8,100','Invoice 832 explains the gap','A $300 return landed after the export. Finance can verify the entry before making a correction.'],
  payoff:'Bring the answer to the meeting.',
  method:'We match transactions across systems, check the cutoff times and show the records behind each difference. Your team decides which corrections belong in the books.',
  art:'plotter'
 },
 'managed-automation':{
  headline:'Did every order make it through?',
  prompt:'Your overnight import says “complete.” The store counted 100 orders. Check what reached the warehouse.',
  change:'Compare order numbers',reset:'Show the import log',ledger:'Overnight import',
  before:['100','Orders expected','Run finished','The log shows the import ended. It doesn’t tell us whether every order arrived.'],
  after:['98 of 100','Orders received','Two orders need review','A blanket retry could duplicate 98 orders. The shift lead gets only the two missing numbers.'],
  payoff:'Know when a tool stops doing its job.',
  method:'We set up employee AI tools, test changes on a copy and monitor the work they produce. If a connection breaks, your team gets a way to keep going while we fix it.',
  art:'pass'
 },
 'professional-services':{
  headline:'Is a second review included?',
  prompt:'Your client asks for another round of edits. The proposal allows one. A later email mentions two.',
  change:'Add a signed change',reset:'Remove the signed change',ledger:'Project scope',
  before:['1 review','Signed proposal','Confirm the extra work','An email request alone doesn’t change the signed scope. The lead can quote the extra round.'],
  after:['2 reviews','Signed amendment','One review left','The project lead sees the new terms next to the first round of completed edits.'],
  payoff:'Know what you agreed to.',
  method:'A project assistant can find the current terms, cite the amendment and show what changed before the next client call.',
  art:'archive'
 },
 'construction-and-trades':{
  headline:'Which door goes on the truck?',
  prompt:'The packing list calls for a left-hand door. A customer has asked for the opposite swing.',
  change:'Sign the change order',reset:'Leave the change unsigned',ledger:'Job 27 · Front entry',
  before:['Left-hand','Current plan','Check before loading','The request is unsigned. Dispatch holds the door until the office confirms the change.'],
  after:['Right-hand','Revised plan','Replace the packing list','The job number matches. Dispatch can swap the door and confirm the new list with the crew.'],
  payoff:'Catch the change in the yard.',
  method:'We connect plans, signed changes and crew lists. The person loading the truck can see which revision governs the job.',
  art:'dispatch'
 },
 'retail-and-ecommerce':{
  headline:'Can we still change the address?',
  prompt:'A shopper wants to reroute a parcel. The label is printed, but the carrier hasn’t scanned it.',
  change:'Scan the parcel at pickup',reset:'Go back before pickup',ledger:'Shipment history',
  before:['Label printed','Warehouse','Confirm the parcel is on site','Check the shopper’s identity and ask the warehouse to locate the box before promising a change.'],
  after:['Collected','Carrier','Check the reroute options','The parcel has left. Support gets the tracking record and can ask the carrier what’s possible.'],
  payoff:'Give the shopper a clear next step.',
  method:'The support agent brings checkout, warehouse and tracking updates into the conversation. A missing scan alone never authorizes a reroute.',
  art:'switchboard'
 },
 'manufacturing-and-distribution':{
  headline:'Can we ship all 60 today?',
  prompt:'The shelf holds 80 brackets. Another order has 30 reserved. Your buyer needs 60.',
  change:'Receive 10 more brackets',reset:'Undo the receipt',ledger:'Bracket inventory',
  before:['50 free','30 reserved','Short by 10','Purchasing gets the shortage. The rep checks with the buyer before splitting the shipment.'],
  after:['60 free','30 reserved','Enough for one shipment','All 60 are available. Dispatch still needs to confirm the pickup window.'],
  payoff:'Make a promise the warehouse can keep.',
  method:'We join inventory, reservations and supplier updates so sales sees what can ship now and what still needs a date.',
  art:'dispatch'
 },
 'software-and-technology':{
  headline:'Where did setup stall?',
  prompt:'New customers get to the invite screen but their teammates never join. See what happens after they click.',
  change:'Check invitation attempts',reset:'Show signups only',ledger:'Account setup',
  before:['12 invites','3 teammates joined','Nine invites still open','A signup count can’t tell you whether the other nine people tried to accept.'],
  after:['6 expired','3 unopened','Check the link lifetime','Six people tried an expired link. Test a fresh invitation before redesigning the signup screen.'],
  payoff:'See where customers need help.',
  method:'We put product events beside support questions. Your team can tell a broken invitation from a step customers don’t understand.',
  art:'signal'
 },
 'nonprofits-and-foundations':{
  headline:'Did both deadlines move?',
  prompt:'A funder grants a one-month extension. Two reports are due June 1. Only one appears in the amendment.',
  change:'Apply the signed extension',reset:'Read the original terms',ledger:'Reporting calendar',
  before:['June 1','June 1','Two reports due','The original agreement gives both reports the same deadline.'],
  after:['July 1','June 1','Keep the June reminder','Only the progress report moved. The program lead checks both dates before the team is notified.'],
  payoff:'Every deadline has a source.',
  method:'A grant assistant can compare amendments with the original award and put the correct due dates on the calendar without sharing restricted attachments.',
  art:'studio'
 }
} satisfies Record<Slug, Proof>;
export type DecisionKey = keyof typeof decisions;
