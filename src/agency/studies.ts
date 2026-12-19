// Nick’s role is described in the first person. Amounts and accounts are sample records.
export const studies = [
  {
    slug:'morning-desk', shot:'dispatch', service:'ai-agents',
    title:'Catch a $180 price change',
    preview:'A supplier raises the price by $3 per bracket. Your rep sees the new total before sending a quote for 60.',
    intro:'Three bids need an answer this morning. One supplier raised a price, another hasn’t quoted yet and a buyer wants a discount. Start with the first deadline.',
    headline:'This morning’s bids',
    story:'Which bid needs your attention first?',
    detail:'My team and I put a daily sales list in front of reps. They could edit a draft or bring in a colleague for a second opinion right from the list.',
    note:'Here, each bid comes with a next step. Your rep checks the new price, requests the missing one and takes the discount to the sales lead.',
    next:'Check a commission',
  },
  {
    slug:'commission-statement', shot:'divide', service:'report-reconciliation',
    title:'Why is my commission $300 short?',
    preview:'A customer returns part of an order. Your rep traces the $300 difference to that sale without waiting for finance.',
    intro:'You expected $2,400 for May. Your statement shows $2,100. One return explains the entire difference.',
    headline:'May commission statement',
    story:'Let reps check their own pay.',
    detail:'I built a commission tool that connected each rep’s monthly total to the sales behind it. A rep with a question could point finance to the exact line.',
    note:'Here, Silver Creek returned $6,000 of a $20,000 order. At 5%, that cut the commission from $1,000 to $700. The other two sales didn’t change.',
    next:'Review a quote',
  },
] as const;
