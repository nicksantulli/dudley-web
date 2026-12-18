// Prior work is described in the first person. Each replay uses independent fictional records.
export const studies = [
  {
    slug:'morning-desk', shot:'dispatch', service:'ai-agents',
    title:'Which bids are ready?',
    preview:'An agent spots a missing price and flags a discount that needs approval.',
    intro:'I helped launch a daily worklist. This fictional example shows how an AI agent could prepare three bids for review.',
    headline:'Three bids due this morning',
    sample:'The first bid needs a price. The second has a quote ready for review. The third needs approval for a discount.',
    limit:'Fictional sales desk. Edits stay on this page. Nothing is sent.',
    story:'When a price changes',
    detail:'On the original worklist, people could edit drafts and ask a colleague for a second opinion.',
    note:'In this example, the desk also checks prices. If a supplier raises a price after review, the desk reopens the bid and shows the new total.',
    next:'Commission statement',
  },
  {
    slug:'commission-statement', shot:'divide', service:'report-reconciliation',
    title:'Why is my commission short?',
    preview:'A statement traces a $300 difference to a return on one order.',
    intro:'I worked on a tool that let people check their monthly pay. In this fictional example, a statement shows how one return changes a commission.',
    headline:'Where did the $300 go?',
    sample:'A rep expected $2,400 in May. A partial return brought the total down to $2,100.',
    limit:'Fictional commission plan. No payroll records or payments.',
    story:'The sale behind the total',
    detail:'I built this example so a rep can see the order, the return and the commission rate together.',
    note:'The customer returned $6,000 of a $20,000 order. At 5%, that brings the commission on this sale from $1,000 to $700. The other two sales stay the same.',
    next:'Sales desk',
  },
] as const;
