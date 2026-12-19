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
    headline: 'Know what you’ll get before you commit.',
    subject: '"A new client signed. When can we meet?"',
    result: '"Welcome aboard. Does Tuesday at ten work for you?"',
    message: 'As soon as your client signs, your account lead gets a welcome email to review. The draft already includes the first opening on your calendar.',
    records: [
      ['Agreement signed', 'Today, 9:14 am'],
      ['First opening', 'Tuesday, 10 am']
    ],
    payoff: 'See it work before you switch.',
    method: 'Tell us which task takes too long. You’ll find out what your current tools can handle, what’s worth building and what it would cost.',
    art: 'studio'
  },
  'ai-agents': {
    headline: 'Know who still needs a reply.',
    subject: '"Should I follow up on the missed call?"',
    result: 'Skip the reminder.',
    message: 'Your customer already booked Friday at nine. The agent sets the draft aside and shows you the new appointment.',
    records: [
      ['10:00 am', 'Missed call'],
      ['10:17 am', 'New appointment confirmed']
    ],
    payoff: 'You choose what goes out.',
    method: 'You see the source beside the draft and decide what to send. The standard setup uses one source. If you need more connections, you’ll get a separate quote.',
    art: 'switchboard'
  },
  'company-knowledge': {
    headline: 'Answer the customer on the first call.',
    subject: '"Can I approve a return after 30 days?"',
    result: 'Ask the store manager.',
    message: 'On their first shift, a new hire can explain the rule and send the exception straight to the manager.',
    records: [
      ['Return policy', 'Section 4'],
      ['After 30 days', 'Manager approval required']
    ],
    payoff: 'Share the policy. Keep your notes private.',
    method: 'You choose which notes to share. When someone asks a question, the assistant searches only files they can open and links to the source.',
    art: 'archive'
  },
  'systems-integration': {
    headline: 'Stop typing the same update twice.',
    subject: '"Does the driver have the new address?"',
    result: 'The route now shows 18 Pine Street.',
    message: 'The order number connects the correction to the right stop. You can see when it reached the route without calling the driver.',
    records: [
      ['Order 418', 'Address corrected at 8:16 am'],
      ['Driver’s route', 'Stop updated at 8:17 am']
    ],
    payoff: 'Keep the software you count on.',
    method: 'If an older system can export a file, you may be able to keep it. When two orders share a number, you can check the match before either order changes.',
    art: 'basin'
  },
  'custom-software': {
    headline: 'Spend less time answering status calls.',
    subject: '"What else do you need for my permit?"',
    result: 'Just the site drawing.',
    message: 'Your client can upload the drawing in the portal. Once it arrives, you get both files together for review.',
    records: [
      ['Signed plan', 'Received on Monday'],
      ['Site drawing', 'Waiting for upload']
    ],
    payoff: 'See who’s waiting on what.',
    method: 'Your client sees what to send next. Your team sees every open request, who’s responsible, when it’s due and the files needed to finish it.',
    art: 'studio'
  },
  'growth-analysis': {
    headline: 'See what it costs to win a customer.',
    subject: '"Which ads cost less per sale?"',
    result: 'Search cost $400 less per sale.',
    message: 'Say you spend $1,200 each on search and social in April. Within 30 days, six people buy through search and two through social.',
    records: [
      ['Search', '$200 per sale'],
      ['Social', '$600 per sale']
    ],
    counts: [200, 600],
    payoff: 'Decide where your next dollar goes.',
    method: 'See what each campaign brought in after refunds. Orders with no known source stay separate so you can tell how much of the picture is missing.',
    art: 'signal'
  },
  'report-reconciliation': {
    headline: 'Explain the gap between two reports.',
    subject: '"Why is the finance total $300 lower?"',
    result: 'A return came in after the sales report closed.',
    message: 'You can open the $300 credit on invoice 832 and check the timing before anyone changes the books.',
    records: [
      ['4:00 pm', 'Sales export · $8,400'],
      ['4:15 pm', 'Return · −$300'],
      ['5:00 pm', 'Finance report · $8,100']
    ],
    payoff: 'Know when to correct the books.',
    method: 'Compare the original entries side by side. You can tell whether a payment is missing, appears twice or simply landed in the next report.',
    art: 'plotter'
  },
  'managed-automation': {
    headline: 'Catch missing orders before customers call.',
    subject: '"Did every order reach the warehouse?"',
    result: 'Two orders need attention.',
    message: 'Orders 601 and 614 never reached the warehouse. Your shift lead can check those two without sending the other 98 twice.',
    records: [
      ['Online store', '100 orders'],
      ['Warehouse', '98 received']
    ],
    counts: [100, 98],
    payoff: 'Know when a job needs your attention.',
    method: 'You choose who gets alerts from business-day checks and agree on a response time with us. If you need help testing software updates, the Upkeep plan includes time for that.',
    art: 'pass'
  },
  'professional-services': {
    headline: 'Know when to quote for extra work.',
    subject: '"Is another round of edits covered?"',
    result: 'One more review is included.',
    message: 'The client signed an amendment for a second review. You can confirm it on the call without digging through old emails.',
    records: [
      ['Signed amendment', '2 reviews included'],
      ['Project history', '1 review complete']
    ],
    payoff: 'Agree on a price before extra work starts.',
    method: 'See the latest signed terms beside the work you’ve delivered. You can tell a client what’s included and when you’ll need to send a new estimate.',
    art: 'archive'
  },
  'construction-and-trades': {
    headline: 'Save the crew a second trip.',
    subject: '"Which door goes on the truck?"',
    result: 'Load the right-hand door.',
    message: 'The signed change for job 27 replaces the original door. Your dispatcher sees the mismatch in time to correct the packing list.',
    records: [
      ['Packing list', 'Left-hand swing'],
      ['Signed change', 'Right-hand swing']
    ],
    payoff: 'Catch a costly change before you order.',
    method: 'Your crew sees signed changes alongside the packing list. If a change still needs a signature, your office can follow up before buying parts.',
    art: 'dispatch'
  },
  'retail-and-ecommerce': {
    headline: 'Answer delivery questions on the spot.',
    subject: '"Can I change my delivery address?"',
    result: 'The carrier has your package. Let’s check whether it can still be rerouted.',
    message: 'Once you verify the shopper’s identity, you can check the tracking record and explain the carrier’s options in the same conversation.',
    records: [
      ['9:20 am', 'Warehouse printed label'],
      ['11:05 am', 'Carrier confirmed pickup']
    ],
    payoff: 'Know when you can still reroute a package.',
    method: 'Your support inbox shows store, warehouse and carrier updates together. If a scan is missing, the agent drafts a question for the warehouse before you promise a change.',
    art: 'switchboard'
  },
  'manufacturing-and-distribution': {
    headline: 'Quote a ship date you can stand behind.',
    subject: '"Can we ship all 60 brackets today?"',
    result: '50 available. 10 short.',
    message: 'Purchasing gets a request for the missing ten. You can offer a partial shipment now or wait for the supplier to confirm a date for all 60.',
    records: [
      ['On the shelf', '80 brackets'],
      ['Reserved', '30 brackets']
    ],
    counts: [80, 30],
    payoff: 'Keep the sale moving when stock runs short.',
    method: 'See how much stock is reserved while you prepare a quote. Supplier updates show which dates you can offer the buyer and which ones still need confirmation.',
    art: 'dispatch'
  },
  'software-and-technology': {
    headline: 'Help new customers finish setup.',
    subject: '"Why aren’t teammates joining?"',
    result: 'Six people hit expired links.',
    message: 'Say you invite 12 people and three join. Support can offer fresh links to the six who hit an error without emailing everyone again.',
    records: [
      ['Joined', '3 people'],
      ['Link expired on click', '6 people'],
      ['No click recorded', '3 people']
    ],
    counts: [3, 6, 3],
    payoff: 'See whether your fix helps.',
    method: 'Match stalled signups to support requests. If you give people longer to accept an invitation, you can track how many join and who still needs help.',
    art: 'signal'
  },
  'nonprofits-and-foundations': {
    headline: 'Know which grant deadlines changed.',
    subject: '"Did the extension cover both reports?"',
    result: 'The financial report is still due June 1.',
    message: 'Only the progress report got an extension. Your program lead can verify both dates before reminders go out.',
    records: [
      ['Financial report', 'June 1 · Original award'],
      ['Progress report', 'July 1 · Amendment']
    ],
    payoff: 'Keep filings on track when terms change.',
    method: 'Your grant calendar links each due date to the signed terms. Staff can see which reports they owe without gaining access to restricted files.',
    art: 'studio'
  }
} satisfies Record<Slug, Story>;

export type DecisionKey = keyof typeof decisions;
