import type { offers, industries } from './solutions';

type Slug = 'approach' | (typeof offers)[number]['slug'] | (typeof industries)[number]['slug'];
type Evidence = [source: string, detail: string];
type Story = {
  headline: string;
  subject: string;
  result: string;
  message: string;
  records: [Evidence, Evidence, ...Evidence[]];
  payoff: string;
  method: string;
  art: string;
  // Only draw bars when all values use the same units.
  counts?: number[];
};

export const decisions = {
  approach: {
    headline: 'We start with one conversation.',
    subject: 'A new client just signed. When can you meet?',
    result: '“Welcome aboard. Does Tuesday at ten work for you?”',
    message: 'As soon as the deal closes, your account lead gets a welcome email to review with the first available time.',
    records: [
      ['Agreement signed', 'Today, 9:14 am'],
      ['First opening', 'Tuesday, 10 am']
    ],
    payoff: 'See it work before you switch.',
    method: 'Tell us where work slows down. We’ll check what your tools can already do, outline what we’d build and give you a price.',
    art: 'studio'
  },
  'ai-agents': {
    headline: 'Know what changed before you reply.',
    subject: '“Should I follow up on the missed call?”',
    result: 'Skip the reminder.',
    message: 'Your customer already booked Friday at nine. The agent sets aside the follow-up draft and shows your rep the new appointment.',
    records: [
      ['10:00 am', 'Missed call'],
      ['10:17 am', 'New appointment confirmed']
    ],
    payoff: 'You still decide what goes out.',
    method: 'We build the agent into your inbox. It can look up an order, check a price or find an opening. If the details disagree, your team sees the question to settle before replying.',
    art: 'switchboard'
  },
  'company-knowledge': {
    headline: 'Find the answer while you’re still on the call.',
    subject: '“Can I approve a return after 30 days?”',
    result: 'Ask the store manager.',
    message: 'Your teammate can find the exception and the person who can approve it, even on their first shift.',
    records: [
      ['Return policy', 'Section 4'],
      ['After 30 days', 'Manager approval required']
    ],
    payoff: 'Keep private notes private.',
    method: 'We connect team documents and personal workspaces. Choose which notes to share and with whom. The assistant checks access before it searches and links each answer to the source.',
    art: 'archive'
  },
  'systems-integration': {
    headline: 'Keep the front desk and the field in sync.',
    subject: '“Did the driver get the new address?”',
    result: 'The route now shows 18 Pine Street.',
    message: 'The order number connects the customer’s correction to the right stop. Dispatch can see that the route changed.',
    records: [
      ['Order 418', 'Address corrected at 8:16 am'],
      ['Driver’s route', 'Stop updated at 8:17 am']
    ],
    payoff: 'Keep the software you rely on.',
    method: 'Even if an older system only exports files, we can look for a way to connect it. If two orders share a number, we flag the conflict before either record changes.',
    art: 'basin'
  },
  'custom-software': {
    headline: 'Give clients a place to see what’s next.',
    subject: '“What else do you need for my permit?”',
    result: 'Just the site drawing.',
    message: 'The portal shows where to upload it. Once it arrives, the project lead gets both documents together for review.',
    records: [
      ['Signed plan', 'Received on Monday'],
      ['Site drawing', 'Waiting for upload']
    ],
    payoff: 'One project, two views.',
    method: 'We design the client’s view around what they need to do. Your team gets a list of open requests with owners, deadlines and the files behind each one.',
    art: 'studio'
  },
  'growth-analysis': {
    headline: 'Follow your ad spend all the way to a sale.',
    subject: '“Which ads cost less per sale?”',
    result: 'Search brought in buyers at a third of the cost.',
    message: 'Say each campaign costs $1,200 in April. Within 30 days, six search leads buy and two social leads buy.',
    records: [
      ['Search', '$200 per sale'],
      ['Social', '$600 per sale']
    ],
    counts: [200, 600],
    payoff: 'Know where to spend the next dollar.',
    method: 'We connect ad costs to paid orders, flag sales with no known source and account for refunds. You can compare what each channel actually earns before changing the budget.',
    art: 'signal'
  },
  'report-reconciliation': {
    headline: 'Find the line that changed the total.',
    subject: '“Why is finance $300 lower?”',
    result: 'A return came in after the sales report closed.',
    message: 'The report points to the $300 credit on invoice 832. Finance can verify it before anyone changes the books.',
    records: [
      ['4:00 pm', 'Sales export · $8,400'],
      ['4:15 pm', 'Return · −$300'],
      ['5:00 pm', 'Finance report · $8,100']
    ],
    payoff: 'Walk into the meeting with the answer.',
    method: 'We match individual orders, payments and credits across systems. Your team can open the original entries and see whether a gap comes from timing, a duplicate or a missing transaction.',
    art: 'plotter'
  },
  'managed-automation': {
    headline: 'Catch the work your software missed.',
    subject: '“Did every order reach the warehouse?”',
    result: 'Two orders need attention.',
    message: 'The import finished, but the warehouse never received orders 601 and 614. The shift lead can check those two without resending the other 98.',
    records: [
      ['Online store', '100 orders'],
      ['Warehouse', '98 received']
    ],
    counts: [100, 98],
    payoff: 'Have someone to call after launch.',
    method: 'We agree on who gets alerts, how quickly we’ll respond and how to keep working through an outage. When your software changes, we check that the right work still gets done.',
    art: 'pass'
  },
  'professional-services': {
    headline: 'Know what’s included before you say yes.',
    subject: '“Is another round of edits covered?”',
    result: 'One round left.',
    message: 'The client signed an amendment for a second review. The project lead can confirm the next round without searching through old emails.',
    records: [
      ['Signed amendment', '2 reviews included'],
      ['Project history', '1 review complete']
    ],
    payoff: 'Keep the agreement close to the work.',
    method: 'We connect signed agreements to project records. Your team can see which terms apply, what’s been delivered and when to quote for extra work.',
    art: 'archive'
  },
  'construction-and-trades': {
    headline: 'Catch the change before the crew leaves.',
    subject: '“Which door goes on the truck?”',
    result: 'Load the right-hand door.',
    message: 'The signed change for job 27 replaces the original door. Dispatch gets the difference before the crew heads out.',
    records: [
      ['Packing list', 'Left-hand swing'],
      ['Signed change', 'Right-hand swing']
    ],
    payoff: 'Give the shop and the field the same plan.',
    method: 'We connect your job files, signed changes and crew lists. If a request still needs a signature, the office sees it before anyone orders a replacement.',
    art: 'dispatch'
  },
  'retail-and-ecommerce': {
    headline: 'Answer order questions in one conversation.',
    subject: '“Can I change my delivery address?”',
    result: 'The carrier has the package.',
    message: 'Support gets the tracking record and the carrier’s rerouting options. The rep can verify the shopper’s identity and explain what’s possible.',
    records: [
      ['9:20 am', 'Warehouse printed label'],
      ['11:05 am', 'Carrier confirmed pickup']
    ],
    payoff: 'Let support see what happened after checkout.',
    method: 'We put store, warehouse and carrier updates into your support inbox. When a scan is missing, the agent can draft a question for the warehouse before anyone promises a change.',
    art: 'switchboard'
  },
  'manufacturing-and-distribution': {
    headline: 'Quote what you can actually ship.',
    subject: '“Can we ship all 60 brackets today?”',
    result: '50 available. 10 short.',
    message: 'Purchasing gets a request for the missing ten. Your rep can offer a partial shipment or wait for a supplier date before committing to all 60.',
    records: [
      ['On the shelf', '80 brackets'],
      ['Reserved', '30 brackets']
    ],
    counts: [80, 30],
    payoff: 'Give sales a view of the warehouse.',
    method: 'We bring stock counts, reservations and supplier updates into the quoting process. Your reps see what’s available now and which dates still need confirmation.',
    art: 'dispatch'
  },
  'software-and-technology': {
    headline: 'See where new customers get stuck.',
    subject: '“Why aren’t teammates joining?”',
    result: 'Six people hit expired links.',
    message: 'Suppose you invite 12 people and only three join. Support can offer fresh links to the six who tried to sign up.',
    records: [
      ['Joined', '3 people'],
      ['Link expired on click', '6 people'],
      ['No click recorded', '3 people']
    ],
    counts: [3, 6, 3],
    payoff: 'Fix the part customers struggle with.',
    method: 'We pair product activity with support questions. If you change how long an invitation lasts, we can track how many teammates join and how many still need help.',
    art: 'signal'
  },
  'nonprofits-and-foundations': {
    headline: 'Keep grant deadlines straight.',
    subject: '“Did the extension cover both reports?”',
    result: 'The financial report is still due June 1.',
    message: 'The signed extension covers only the progress report. The program lead can verify both dates before reminders go out.',
    records: [
      ['Financial report', 'June 1 · Original award'],
      ['Progress report', 'July 1 · Amendment']
    ],
    payoff: 'Give every deadline a source.',
    method: 'We connect signed grants and amendments to your calendar. Staff can see the deadlines they own while restricted documents stay with the people authorized to read them.',
    art: 'studio'
  }
} satisfies Record<Slug, Story>;

export type DecisionKey = keyof typeof decisions;
