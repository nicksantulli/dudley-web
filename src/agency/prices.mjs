// Each fee covers the complete small scope described here. Anything outside it needs review.
export const prices = {
  draft: {
    name: 'Guided AI setup', fee: 450, time: '1–2 business days',
    story: 'Turn rough notes into a consistent first draft.',
    scope: 'One reusable task in your existing AI tool, a test on sample text, a video call and one revision. Your team runs it by hand. We quote on-site visits separately.'
  },
  transfer: {
    name: 'Simple connection', fee: 725, time: '2–4 business days',
    story: 'Enter a booking once. See it on the calendar.',
    scope: 'One event copies up to five fields between two supported apps. Includes a duplicate check and a test run. Both apps must share a record ID.'
  },
  agent: {
    name: 'AI teammate', fee: 1450, time: '3–5 business days',
    story: 'Open your inbox to replies ready for review.',
    scope: 'One kind of request in one workspace. The agent reads one approved source, prepares a draft and flags missing details. Your reviewer can stop it and decides what to send.'
  },
  connected: {
    name: 'Connected workflow', fee: 3450, time: '5–10 business days',
    story: 'Spot a paid invoice before anyone sends a reminder.',
    scope: 'One workflow across two supported systems. We match records, flag duplicates, log reviews, test recovery after interruptions and show your team how to resolve exceptions.'
  }
};
// A lower estimate requires a tested match. Never infer that match from the user's text.
export const matches = {
  transfer: {fee:595, fit:'use the same apps, trigger and fields as a tested connection.'},
  agent: {fee:1195, fit:'use a tested draft and review process with the same inbox and source types.'},
  connected: {fee:2495, fit:'match both apps, the record checks and the approval steps of a tested workflow.'}
};
export const support = {
  monitor: {name:'Monitoring', fee:135, scope:'We check for missed or failed runs each business day, alert your contact and cover up to 15 minutes of fixes a month.'},
  upkeep: {name:'Upkeep', fee:245, scope:'We monitor the workflow and spend up to 45 minutes a month on fixes, small changes and tests after software updates.'},
  managed: {name:'Managed service', fee:695, scope:'We monitor the workflow and review results with you each month. You get up to two hours for repairs, tests and improvements, starting with your top priority.'}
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
