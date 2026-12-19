import type { sales } from './services';
import type { offers, industries } from './solutions';

type Slug = Exclude<(typeof sales)[number]['slug'],'crm'> | 'approach' | (typeof offers)[number]['slug'] | (typeof industries)[number]['slug'];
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
  'crm-revenue-operations': {
    headline: 'Give every lead an owner.',
    subject: '"Who’s calling the buyer back?"',
    result: 'The quote is still open.',
    message: 'The rep changed territories. The buyer asked for a revised quote yesterday. Your manager sees the request and can assign it before the morning meeting.',
    records: [
      ['Last customer reply', 'Yesterday, 4 pm'],
      ['Next call', 'Today by 10 am'],
      ['New owner', 'Awaiting assignment']
    ],
    payoff: 'Start the day with the deals that need you.',
    method: 'We map how a lead becomes a sale, set the rules for assigning work and build a daily view of exceptions. If you want ongoing help, we check for missed handoffs, fix approved issues and show you what changed each month.',
    art: 'dispatch'
  },
  'go-to-market': {
    headline: 'Who should you sell to next?',
    subject: 'Two ways to sell the same service',
    result: 'Property managers paid for more jobs.',
    message: 'Homeowners sent twice as many inquiries. In this sample, each group had 30 days to turn an inquiry into a paid job.',
    records: [
      ['Homeowners', '4 jobs from 40 inquiries'],
      ['Property managers', '6 jobs from 20 inquiries']
    ],
    payoff: 'Leave with a plan your team can run.',
    method: 'We compare what each job earned after delivery costs and how long it took to win. You get one target group, an offer, a first message and a weekly scorecard. After 30 days, compare paid jobs and earnings after delivery costs per sales hour before you spend more.',
    art: 'pass'
  },
  'hubspot': {
    headline: 'Get the next lead to the right rep.',
    subject: '"Why is this demo request still waiting?"',
    result: 'The state didn’t match.',
    message: 'Your form uses a state abbreviation. The rule expects the full name. We test both versions and flag any leads that still need a rep.',
    records: [
      ['Demo form', 'CO'],
      ['Territory rule', 'Colorado'],
      ['After the fix', 'Mountain sales team']
    ],
    payoff: 'See what needs attention each morning.',
    method: 'We build your pipeline, agree on what counts as a qualified lead and trace each handoff. Before we change a live workflow, you see a sample lead take the right route. Monthly management can cover duplicate checks, routing changes and reporting.',
    art: 'archive'
  },
  'call-coaching': {
    headline: 'Catch the mix-up before the deadline.',
    subject: '"I’ll get that quote to you by 3 pm today."',
    result: 'The reminder says tomorrow.',
    message: 'The rep gave a clear deadline. The agent flags the mismatch for review. Your manager can check the quote before asking the rep to follow up.',
    records: [
      ['Call at 10 am', 'Quote by 3 pm today'],
      ['CRM reminder', 'Tomorrow at 9 am'],
      ['Quote sent', 'Unconfirmed']
    ],
    payoff: 'Coach one habit at a time.',
    method: 'We start with calls you have permission to use. You choose what to score, like whether the rep agreed on a next step. The agent cites the moment and suggests one change. Your manager can correct the score. If the evidence is unclear, we leave it unscored.',
    art: 'switchboard'
  },
  approach: {
    headline: 'See your agent work before you switch.',
    subject: '"A new client signed. When can we meet?"',
    result: '"Welcome aboard. Does Tuesday at ten work for you?"',
    message: 'The agent spots the signed agreement, finds your first opening and drafts a welcome email. Your account lead reviews it before it goes out.',
    records: [
      ['Agreement signed', 'Today, 9:14 am'],
      ['First opening', 'Tuesday, 10 am']
    ],
    payoff: 'You decide when to switch.',
    method: 'Tell us what slows you down. We check your current tools, show you the simplest fix and quote any work you need us to build.',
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
    method: 'We put the source beside the draft so you can check the answer before you send it. The standard setup uses one source. We quote extra connections separately.',
    art: 'switchboard'
  },
  'company-knowledge': {
    headline: 'Answer the customer on the first call.',
    subject: '"Can I approve a return after 30 days?"',
    result: 'Ask the store manager.',
    message: 'The assistant finds the 30-day rule and drafts the approval request. Your new hire knows who to ask on day one.',
    records: [
      ['Return policy', 'Section 4'],
      ['After 30 days', 'Manager approval required']
    ],
    payoff: 'Share the policy. Keep your notes private.',
    method: 'You choose who sees each file. We check the same question as a manager and as a new hire before your team starts using the assistant.',
    art: 'archive'
  },
  'systems-integration': {
    headline: 'Stop typing the same update twice.',
    subject: '"Does the driver have the new address?"',
    result: 'The route now shows 18 Pine Street.',
    message: 'The system matches the order number to the right stop. The timestamps show the update reached the route one minute later.',
    records: [
      ['Order 418', 'Address corrected at 8:16 am'],
      ['Driver’s route', 'Stop updated at 8:17 am']
    ],
    payoff: 'Keep the software you count on.',
    method: 'We check whether a file export will let you keep your older system. If two orders share a number, we hold the update until you confirm the match.',
    art: 'basin'
  },
  'custom-software': {
    headline: 'Spend less time answering status calls.',
    subject: '"What else do you need for my permit?"',
    result: 'Just the site drawing.',
    message: 'Your client uploads the drawing in the portal. It joins the signed plan in your review queue.',
    records: [
      ['Signed plan', 'Received on Monday'],
      ['Site drawing', 'Waiting for upload']
    ],
    payoff: 'Know who goes next.',
    method: 'We build two views of the same project. Your client sees the next step. Your team sees the files, the deadline and who owns each open request.',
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
    method: 'We match orders and refunds to the campaign that brought in each buyer. We show unmatched orders separately so you know how much you can trace.',
    art: 'signal'
  },
  'report-reconciliation': {
    headline: 'Explain the gap between two reports.',
    subject: '"Why is the finance total $300 lower?"',
    result: 'A return came in after the sales report closed.',
    message: 'Open invoice 832. The $300 credit posted 15 minutes after the sales export. Both totals were right at the time.',
    records: [
      ['4:00 pm', 'Sales export · $8,400'],
      ['4:15 pm', 'Return · −$300'],
      ['5:00 pm', 'Finance report · $8,100']
    ],
    payoff: 'Find the difference before you change the books.',
    method: 'We match the original entries and flag missing or duplicate payments. Finance checks the dates and decides whether to make a correction.',
    art: 'plotter'
  },
  'managed-automation': {
    headline: 'Catch missing orders before customers call.',
    subject: '"Did every order reach the warehouse?"',
    result: 'Two orders need attention.',
    message: 'The warehouse has no record of orders 601 and 614. Your shift lead checks those two without resending the other 98.',
    records: [
      ['Online store', '100 orders'],
      ['Warehouse', '98 received']
    ],
    counts: [100, 98],
    payoff: 'Know who gets the alert.',
    method: 'We check for missed runs each business day. You name the contact and we agree on a response time. The Upkeep plan includes time to test software updates.',
    art: 'pass'
  },
  'professional-services': {
    headline: 'Know when to quote for extra work.',
    subject: '"Is another round of edits covered?"',
    result: 'One more review is included.',
    message: 'Your client signed for two reviews. You’ve delivered one. Pull up the amendment while you’re on the call.',
    records: [
      ['Signed amendment', '2 reviews included'],
      ['Project history', '1 review complete']
    ],
    payoff: 'Agree on a price before extra work starts.',
    method: 'We put the signed terms next to the work you’ve delivered. When a client asks for another round, you know whether to send an estimate.',
    art: 'archive'
  },
  'construction-and-trades': {
    headline: 'Save the crew a second trip.',
    subject: '"Which door goes on the truck?"',
    result: 'Load the right-hand door.',
    message: 'The packing list for job 27 still shows the old door. The system flags the mismatch so dispatch can correct the list before loading.',
    records: [
      ['Packing list', 'Left-hand swing'],
      ['Signed change', 'Right-hand swing']
    ],
    payoff: 'Catch a costly change before you order.',
    method: 'We match signed changes to the crew’s packing list. When a part changes, the office sees what to replace before the truck leaves.',
    art: 'dispatch'
  },
  'retail-and-ecommerce': {
    headline: 'Answer delivery questions on the spot.',
    subject: '"Can I change my delivery address?"',
    result: 'The carrier has your package. Let’s check whether it can still be rerouted.',
    message: 'Verify the shopper’s identity, then check the carrier’s options. The pickup scan tells you who has the package.',
    records: [
      ['9:20 am', 'Warehouse printed label'],
      ['11:05 am', 'Carrier confirmed pickup']
    ],
    payoff: 'Know when you can still reroute a package.',
    method: 'We bring store, warehouse and carrier updates into your support inbox. A missing scan prompts the agent to draft a question for the warehouse.',
    art: 'switchboard'
  },
  'manufacturing-and-distribution': {
    headline: 'Quote a ship date you can stand behind.',
    subject: '"Can we ship all 60 brackets today?"',
    result: '50 available. 10 short.',
    message: 'The system flags the shortage for purchasing. Offer 50 now or ask the supplier for a date you can promise for all 60.',
    records: [
      ['On the shelf', '80 brackets'],
      ['Reserved', '30 brackets']
    ],
    counts: [80, 30],
    payoff: 'Keep the sale moving when stock runs short.',
    method: 'Your quoting screen subtracts reserved stock and shows the supplier’s latest update. You know what can ship today and which dates still need confirmation.',
    art: 'dispatch'
  },
  'software-and-technology': {
    headline: 'Help new customers finish setup.',
    subject: '"Why aren’t teammates joining?"',
    result: 'Six people hit expired links.',
    message: 'Of 12 people invited, three joined and six hit expired links. Support knows exactly who needs a fresh invitation.',
    records: [
      ['Joined', '3 people'],
      ['Link expired on click', '6 people'],
      ['No click recorded', '3 people']
    ],
    counts: [3, 6, 3],
    payoff: 'Track how many invitations turn into signups.',
    method: 'We match signup activity to support requests so you can see where people get stuck and who needs a hand.',
    art: 'signal'
  },
  'nonprofits-and-foundations': {
    headline: 'Know which grant deadlines changed.',
    subject: '"Did the extension cover both reports?"',
    result: 'The financial report is still due June 1.',
    message: 'The amendment moved the progress report to July 1. Your program lead checks both dates against the signed terms before sending reminders.',
    records: [
      ['Financial report', 'June 1 · Original award'],
      ['Progress report', 'July 1 · Amendment']
    ],
    payoff: 'Keep filings on track when terms change.',
    method: 'We link each deadline to the signed grant terms. Staff see what they owe and when it’s due. Restricted files stay with the people you approve.',
    art: 'studio'
  }
} satisfies Record<Slug, Story>;

export type DecisionKey = keyof typeof decisions;
