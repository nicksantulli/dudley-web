// Prior work is described in the first person. Each replay uses independent fictional records.
export const studies = [
  {
    slug:'morning-desk', shot:'dispatch', service:'ai-agents',
    title:'Which bids are ready?',
    preview:'An agent spots a missing price and flags a discount that needs approval.',
    intro:'Try a sales desk that catches missing prices and routes discount requests to the right person.',
    headline:'Three bids due this morning',
    story:'When a price changes',
    detail:'I helped launch a daily worklist where people could edit drafts and ask a colleague for a second opinion.',
    note:'Try changing the price on Mesa Steel after reviewing the draft. The desk reopens the bid so you can check the new total.',
    next:'Commission statement',
  },
  {
    slug:'commission-statement', shot:'divide', service:'report-reconciliation',
    title:'Why is my commission short?',
    preview:'A statement traces a $300 difference to a return on one order.',
    intro:'Try a partial return and trace the change in monthly commission back to a single order.',
    headline:'Where did the $300 go?',
    story:'The sale behind the total',
    detail:'I worked on a tool that let people check their monthly pay. Here you can trace the difference to one order.',
    note:'The customer returned $6,000 of a $20,000 order. At 5%, that brings the commission on this sale from $1,000 to $700. The other two sales stay the same.',
    next:'Sales desk',
  },
] as const;
