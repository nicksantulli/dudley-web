// Each fee covers the complete small scope described here. Anything outside it needs review.
export const prices = {
  draft: {
    name: 'Guided AI setup', fee: 450, time: '1–2 business days',
    story: 'Turn rough notes into a consistent first draft.',
    scope: 'One reusable task in your existing AI tool, a test on sample text, a live walkthrough and one revision. Your team supplies the text and runs it by hand.'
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
export const care = {name:'Monitoring', fee:135, scope:'For a connection or agent, we check one workflow each business day, alert your contact if a run fails and include up to 15 minutes of fixes per month. We agree on response times and price extra work before it starts.'};
export const dollars = n => n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
export const terms = 'One-time estimates in USD. Software, hosting and usage cost extra. Timing starts once access and examples are ready.';
