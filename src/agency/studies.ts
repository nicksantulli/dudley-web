// Nick’s role is described in the first person. Amounts and accounts are sample records.
export const studies = [
  {
    slug:'morning-desk', shot:'dispatch', service:'ai-agents',
    title:'Catch a $180 price change',
    preview:'Your supplier adds $3 per bracket on a bid for 60. Your rep gets the revised total and a reply ready to review.',
    intro:'A last-minute increase can eat into your margin. See which quote needs updating and who can approve a discount.',
    headline:'This morning’s bids',
    story:'Which bid needs your attention first?',
    detail:'I helped launch a daily sales list where reps could edit drafts and ask a colleague for a second opinion.',
    note:'Here, your rep can send the revised quote, ask for a missing price or put a discount in front of the sales lead before the deadline.',
    next:'Check a commission',
  },
  {
    slug:'commission-statement', shot:'divide', service:'report-reconciliation',
    title:'Why is my commission $300 short?',
    preview:'Your reps can trace a change in pay to a single return without waiting for finance.',
    intro:'You expected $2,400 for May. Your statement shows $2,100. Compare the orders before and after one return to see where the difference came from.',
    headline:'May commission statement',
    story:'Give reps the math on payday',
    detail:'I worked on a tool that let people check their own monthly pay. A statement like this gives your reps the details they need to resolve a question or flag a mistake.',
    note:'Silver Creek returned $6,000 of a $20,000 order. At 5%, that commission fell from $1,000 to $700. The other two stayed the same.',
    next:'Review a quote',
  },
] as const;
