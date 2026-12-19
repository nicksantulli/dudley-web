// Each fee covers the complete small scope described here. Anything outside it needs review.
export const prices = {
  draft: {
    name: 'Guided AI setup', fee: 450, time: '1–2 business days',
    story: 'Turn rough notes into a consistent first draft.',
    scope: 'We build one reusable task in your AI tool, test it on sample text and walk you through it on a video call. We include one revision. You start each run. On-site visits cost extra.'
  },
  transfer: {
    name: 'Simple connection', fee: 725, time: '2–4 business days',
    story: 'Enter a booking once. See it on the calendar.',
    scope: 'We connect two supported apps so one event copies up to five details. We test the transfer and check for duplicates. Both apps need the same record ID.'
  },
  agent: {
    name: 'AI teammate', fee: 1450, time: '3–5 business days',
    story: 'Start with a reply you can edit.',
    scope: 'For one kind of request in one workspace, your agent checks one approved source and drafts the reply. You see what’s missing, decide what to send and can stop the agent.'
  },
  connected: {
    name: 'Connected workflow', fee: 3450, time: '5–10 business days',
    story: 'Spot a paid invoice before anyone sends a reminder.',
    scope: 'We connect one workflow across two supported systems, flag duplicates and mismatches, and log each review. We test recovery after interruptions and show you how to fix mismatches.'
  }
};
// A lower estimate requires a tested match. Never infer that match from the user's text.
export const matches = {
  transfer: {fee:595, fit:'your apps, the event that starts the update and the details copied must match a connection we’ve tested.'},
  agent: {fee:1195, fit:'your inbox type, source type and review steps must match a setup we’ve tested.'},
  connected: {fee:2495, fit:'both apps, the record checks and your approval steps must match a workflow we’ve tested.'}
};
export const support = {
  monitor: {name:'Monitoring', fee:135, scope:'We alert your chosen contact when a business-day check finds a missed or failed run. Includes up to 15 minutes of fixes a month.'},
  upkeep: {name:'Upkeep', fee:245, scope:'You get monitoring plus up to 45 minutes a month for fixes, small changes and tests after software updates.'},
  managed: {name:'Managed service', fee:695, scope:'You get monitoring, a monthly review and up to two hours a month for repairs, tests and improvements. You choose what comes first.'}
};
export const care = support.monitor;
export function serviceCost(id, plan='self', matched=false) {
  if (!Object.hasOwn(prices,id) || (plan!=='self' && !Object.hasOwn(support,plan))) return null;
  const setup = matched && Object.hasOwn(matches,id) ? matches[id].fee : prices[id].fee;
  const monthly = id==='draft' || plan==='self' ? 0 : support[plan].fee;
  return {setup,monthly,year:setup+12*monthly};
}
export const dollars = n => n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
export const terms = 'One-time estimates in USD. Software, hosting and usage cost extra. Timing starts once access and examples are ready.';
