// Nick’s role is described in the first person. Amounts and accounts are sample records.
export const studies = [
  {
    slug:'morning-desk', shot:'dispatch', service:'ai-agents',
    title:'A new price before the deadline',
    preview:'A supplier raises a price. The rep sees the new total before sending the quote.',
    intro:'A supplier just raised a price. The sales desk catches the change, updates the quote and brings it back to the rep for approval.',
    headline:'This morning’s bids',
    story:'A better start to the day',
    detail:'I helped launch a daily sales list where reps could edit drafts and ask a colleague for a second opinion.',
    note:'What mattered was knowing who could move each deal forward. A rep can check a new price right away. A discount over the limit goes straight to the sales lead.',
    next:'Commission statement',
  },
  {
    slug:'commission-statement', shot:'divide', service:'report-reconciliation',
    title:'Where did the $300 go?',
    preview:'A rep can trace a change in monthly pay to one return.',
    intro:'A rep expected $2,400 in May commission and saw $2,100. The statement points straight to the return that changed the total.',
    headline:'May commission statement',
    story:'An answer on payday',
    detail:'I worked on a tool that let people check their monthly pay. Here’s how a rep could trace a change back to one sale.',
    note:'Here, the buyer returned $6,000 of a $20,000 order. At 5%, that one commission went from $1,000 to $700. The other two stayed the same.',
    next:'Sales desk',
  },
] as const;
