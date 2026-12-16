// In-house work is identified in the intro. The tools are independent fictional reconstructions.
export const studies = [
  {
    slug:'morning-desk', shot:'dispatch', service:'ai-agents',
    title:'A morning at the sales desk.',
    preview:'Review three bids. See what happens when a supplier changes the price.',
    intro:'I helped launch a daily worklist where staff could review a draft, edit it and bring in a colleague when a decision needed a second opinion.',
    headline:'Which bids can go out?',
    sample:'A parts supplier has three bids due this morning. The desk checks each order and prepares the next move.',
    limit:'Fictional sales desk. All edits stay on this page. Nothing is sent.',
    story:'The decisions behind the desk',
    detail:'A new teammate needs help deciding what to do. Someone who knows the account wants to get straight to the draft. The daily worklist gave them both a place to start.',
    note:'For this example I built a different workflow around that idea. A price change can stop a draft, even when the person reviewing it is halfway through.',
    next:'Commission statements',
  },
  {
    slug:'commission-statement', shot:'divide', service:'report-reconciliation',
    title:'Why is my commission short?',
    preview:'Trace a change in pay to a single returned order.',
    intro:'I worked on a self-service compensation tool so people could check their own monthly pay calculation.',
    headline:'Where did the $300 go?',
    sample:'A salesperson expected $2,400 in May commissions. One customer returned part of an order. Follow the difference back to the sale.',
    limit:'Fictional commission plan. No payroll records or payments.',
    story:'Give people the math',
    detail:'A monthly total answers one question. The next one is usually about a particular deal. That’s where I’d want a self-service tool to earn someone’s trust.',
    note:'I built this example with a made-up plan. The salesperson can see which deal changed, check the math and bring one specific question to payroll.',
    next:'Morning worklist',
  },
] as const;
