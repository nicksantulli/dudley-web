// Keep existing bookmarked service prompts working without publishing extra offers.
// Both the inline form and the modal use only these authored questions.
const questions = new Map([
  ['go-to-market','Which customers should we target and how should we reach them?'],
  ['crm','We need help setting up and managing our CRM.'],
  ['call-coaching','How can we coach our reps on sales calls?'],
  ['crm-revenue-operations','How can we fix our sales handoffs and catch deals that stall?'],
  ['hubspot','We need help with HubSpot setup and ongoing management.']
]);
export const serviceQuestion = slug => questions.get(slug) ?? '';

// Only explicit business needs select these services. A tool name in a transfer
// or a company name must never be enough to redirect a scoped workflow.
const recommendations = {
  'go-to-market': {
    profile:'gtm', title:'See which buyers to focus on first.',
    first:'Compare two groups of buyers from the same month. For each group, subtract delivery costs from what customers paid. Divide what’s left by all the hours you spent selling to that group.',
    hold:'Try one offer with the stronger group for 30 days. Keep the channel steady and check repeat orders before shifting the budget.',
    metric:'Paid jobs per inquiry and earnings after delivery costs per sales hour. Keep open deals separate.'
  },
  crm: {
    profile:'crm', title:'Give every customer a clear next step.',
    first:'Follow one customer from the first inquiry to the first order. Which details does the next person need and where does the handoff slow down?',
    hold:'We can turn that path into CRM stages, owners and reminders. Test one transfer with the usual rep away before you apply it to everyone.',
    metric:'New inquiries with an owner and a due date out of all new inquiries each week.'
  },
  operations: {
    profile:'revops', title:'Find deals with no next step.',
    first:'Open your active deals. Look for a buyer waiting on a reply, a missing owner or a deadline that passed. Give each one a rep and a backup.',
    hold:'Start with a saved view. If that covers the gaps, you can keep your current tools. Review handoffs weekly before adding automation.',
    metric:'Open deals missing an owner or next step out of all open deals each Friday.'
  },
  hubspot: {
    profile:'hubspot', title:'Check where a new HubSpot lead goes.',
    first:'Trace a sample form submission through HubSpot. Check the fields, who gets the lead and when the first task appears. Repeat with a missing territory.',
    hold:'Give unmatched leads a backup owner. Review the proposed changes before turning on a workflow. For ongoing care, start with a weekly check for missed assignments.',
    metric:'New inquiries assigned to the right rep by the next workday out of all inquiries that week.'
  },
  'call-coaching': {
    profile:'callReview', title:'Turn one promise into useful feedback.',
    first:'Start with a call your team has permission to review. Find the next step the rep agreed to, then check the owner and deadline against the CRM task.',
    hold:'Have a manager check the exact words and suggest one change. Leave unclear calls unscored. A task alone doesn’t tell you whether the customer got an answer.',
    metric:'Promises confirmed on time out of all promises due this week. Count unknown outcomes separately.'
  }
};

// Keep variants narrow. These assume a goal, never access to a system.
const variants = {
  newMarket: {
    title:'Find the first buyers for your offer.',
    first:'Pick one group you can reach. Describe a problem they already spend time or money on, what you would deliver and the decision they can make afterward.',
    hold:'Try one message in a channel where buyers have invited a conversation. Record the reasons people decline before changing the offer.',
    metric:'Qualified conversations per invitation, proposals requested and first paid orders over 30 days.'
  },
  positioning: {
    title:'Find the reason buyers choose you.',
    first:'Compare recent wins and losses for the same offer. What did the buyer need to change, what else did they consider and what decided it?',
    hold:'Use the strongest reason in your opening message. Keep the audience and channel steady. Track missing reasons separately.',
    metric:'Qualified conversations that lead to a paid order within 30 days, compared with the previous message.'
  },
  routing: {
    title:'Give new inquiries a reliable route.',
    first:'Follow one sample inquiry through the assignment rules. Try again with no territory and with the usual rep away. Check who gets the request each time.',
    hold:'Give unmatched leads a backup owner and a deadline. Verify that only one person gets the first follow-up task before applying changes.',
    metric:'Correct assignments by the next workday out of all new inquiries that week.'
  },
  duplicates: {
    title:'Find repeated records without losing history.',
    first:'Compare a few possible duplicates by record ID, company and recent conversations. Shared names or phone numbers alone can point to different people.',
    hold:'Keep uncertain matches separate. Review the history, owner and contact preferences with your team before anyone merges a record.',
    metric:'Confirmed duplicates and incorrect matches per batch reviewed. Count unresolved pairs separately.'
  },
  reporting: {
    title:'Trace the difference to a deal.',
    first:'Choose one week. Compare the deals behind each total using the same close dates, stage and owner. Start with a deal that appears in only one report.',
    hold:'Check which date and filters each report uses. Agree on the definition with the manager before changing a dashboard.',
    metric:'Deals that still disagree after the review and the dollar value of the remaining gap.'
  },
  migration: {
    title:'Keep customer history when you switch CRMs.',
    first:'Map each customer, open deal and task to its new owner. Compare a small sample in both systems before switching the team over.',
    hold:'Check contact preferences and permissions first. Keep follow-up emails paused during the move so customers don’t hear from both systems.',
    metric:'Open deals linked to the right customer, owner and next task out of all open deals at the switch.'
  },
  management: {
    title:'Make one person responsible for CRM upkeep.',
    first:'Start with a weekly review of unassigned inquiries, stalled deals and failed workflows. Each issue needs an owner and a due date.',
    hold:'Agree on which small fixes we can make and which changes need your approval. Ask for a monthly list of fixes, unresolved issues and decisions.',
    metric:'Issues still open at the end of each week and how often the same problem comes back.'
  }
};

function recommendation(topic,variant) {
  const key=topic==='operations'?'go-to-market':topic==='hubspot'?'crm':topic;
  const {profile,...standard}=recommendations[topic];
  return {kind:'advice',key,profile,copy:variants[variant]??standard,options:[]};
}

export function salesAdvice(line) {
  if (!line || /\b(?:don t need|do not need|not looking for|no longer need|don t want|do not want|not interested in)\b/.test(line)) return null;
  const calls=/\bcalls? (?:(?:need|needs|for) )?(?:insights?|coaching|reviews?|feedback|monitoring|scoring|scorecards?|quality|qa)\b/.test(line)
    || /\b(?:coach\w*|review\w*|feedback on|monitor\w*|scor(?:e|ing)|evaluat\w*|quality of) (?:our |my |your |the |on |reps |sales |support |customer |phone |team |recorded )*calls?\b/.test(line)
    || /\b(?:promise\w*|commitments?|follow through|follow up)\b.{0,26}\b(?:on|after|during) (?:a |the |sales )*calls?\b/.test(line);
  const coaching=/\b(?:coach\w*|scor(?:e|ing)|feedback|monitor\w*)\b/.test(line) &&
    /\b(?:sales|recorded|phone|customer|support) calls?\b/.test(line);
  if(calls||coaching) return recommendation('call-coaching');

  const launch=/\b(?:market entry|enter (?:a |the )?new market|launch (?:a |our )?new product|find (?:our|my) first customers|no (?:sales|customers) yet|first paying customers?)\b/.test(line);
  const positioning=/\b(?:positioning|why (?:we|buyers) (?:win|lose|choose)|sales messaging|win loss analysis|what (?:should we|should i|to) (?:offer|sell))\b/.test(line);
  const strategy=/\b(?:gtm|go to market|sales strategy|sales consulting|sales plan|target (?:customer|buyer|audience)s?|outbound strategy|ideal (?:buyer|customers?|client)(?: profile)?|icp|market segmentation|target market|customer segments?|sales channels?)\b/.test(line)
    || /\b(?:which (?:customers?|markets?|segments?|industries|buyers?) (?:to|should|do)|who (?:to|should we|should i|do we) (?:target|sell to|go after)|where .{0,20}(?:find|look for) (?:our |my )?next customers?)\b/.test(line);
  const tagging=/\b(?:google tag manager|tracking tags?|tag manager|gtm container|gtm tags?|google analytics|tracking pixels?)\b/.test(line);
  if (!tagging && (positioning || strategy || launch)) {
    return recommendation('go-to-market',launch?'newMarket':positioning?'positioning':undefined);
  }

  // A platform named as one end of a transfer is not a request for consulting.
  if (/\b(?:cop(?:y|ying|ied|ies)|sync\w*|integrat\w*|connect\w*|transfer\w*|export\w*|import\w*|rekey\w*|seo|aeo)\b/.test(line)) return null;
  const platform=/\bhub ?spot\b/.test(line);
  const crm=platform||/\b(?:crm|salesforce|pipedrive)\b/.test(line);
  if (crm && /\b(?:migrat(?:e|ing|ion|ions)|switch(?:ing)? (?:our crm|from|to)|move (?:our crm|from (?:hub ?spot|salesforce|pipedrive)))\b/.test(line))
    return {...recommendation('crm','migration'),kind:'custom'};
  const routing=/\b(?:lead (?:routing|assignment|distribution|ownership)|(?:route|routing|assign|assigning|unassigned) (?:our |new |inbound |sales )*leads?|leads? .{0,24}(?:wrong (?:rep|person|people|team)|go unassigned|fall through|slip through|get lost))\b/.test(line);
  const operations=/\b(?:rev ?ops|revenue operations|revenue ops|deal pipeline|deals (?:stall\w*|fall through|go quiet|going stale)|sales handoffs?|sales operations|sales ops|lead scoring|deal stages?|sales pipeline|pipeline stages?|stalled deals?|open deals? (?:with no|without))\b/.test(line);
  const upkeep=/\b(?:management|manage|managing|admin\w*|maintain\w*|maintenance|upkeep|monthly care|managed services?|support plans?|monthly support|ongoing support)\b/.test(line)
    || /\b(?:own|run|look after|take over) (?:our |my |the )?(?:hub ?spot|crm|salesforce|pipedrive)\b/.test(line);
  const crmSupport = /\b(?:(?:hub ?spot|crm|salesforce|pipedrive) (?:support|care)|support for (?:our |my )?(?:hub ?spot|crm|salesforce|pipedrive))\b/.test(line);
  const selection=/^(?:crm|hub ?spot|salesforce|pipedrive)$|\b(?:need|choose|choosing|recommend|help with|looking for) (?:a |an |our |my |new |the )*(?:crm|hub ?spot|salesforce|pipedrive)\b/.test(line);
  const setup=/\b(?:setup|set up|clean ?up|cleaning up|fix|optimi[sz]\w*|implement\w*|organi[sz]\w*|audit|consult\w*|overhaul|onboard\w*|improve|build|configur\w*)\b/.test(line);
  const duplicates=crm && /\b(?:duplicates?|deduplicat\w*|duplicate records?)\b/.test(line);
  const reporting=crm && /\b(?:reports?|reporting|dashboards?)\b/.test(line);
  if (!routing && !operations && !selection && !duplicates && !reporting && !(crm && (upkeep||setup||crmSupport)) &&
      !(platform && /\b(?:workflows?|pipelines?|support|training)\b/.test(line))) return null;
  if (operations && !crm && !routing) return recommendation('operations');
  const topic=platform?'hubspot':'crm';
  if (duplicates) return recommendation(topic,'duplicates');
  if (reporting) return recommendation(topic,'reporting');
  if (upkeep||crmSupport) return recommendation(topic,'management');
  if (routing&&!platform) return recommendation(topic,'routing');
  return recommendation(topic);
}
