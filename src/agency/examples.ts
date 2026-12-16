// Synthetic inputs for the public demonstration. No messages or network requests.
export const examples = [
  {
    slug:'meeting-recovery', area:'Sales', shot:'switchboard', agent:'Sales agent',
    title:'A second chance at a first meeting.',
    prompt:'When a prospect misses a call, the agent checks for a new booking before anyone follows up.',
    change:'Remove the new booking', reset:'Restore the booking',
    related:'ai-agents',
    stages:['Sales record','Calendar','Agent'],
    states:[
      {trail:['Missed call','Rebooked for 2 pm','Reminder canceled'], headline:'One less awkward email.',
       summary:'The prospect already booked another call. The agent closes the reminder and leaves the new meeting alone.',
       evidence:'The 10 am call was marked missed. At 10:17 the same prospect booked a new time. The calendar settled it.',
       result:'The rep sees the 2 pm appointment and a note explaining why the follow-up was canceled.'},
      {trail:['Missed call','No new time','Draft ready'], headline:'A warm way back in.',
       summary:'The agent finds no new booking. It puts a short note in front of the rep for approval.',
       evidence:'The calendar is current. There’s no replacement call or request to stop contact.',
       result:'“Sorry we missed each other. Is there a better time this week?” The rep can edit, send or skip it.'}
    ],
    metric:'Watch how many missed calls lead to a new meeting. Count unnecessary follow-ups separately.',
    rule:'If the calendar is out of date or the person opted out, the agent holds the message.',
  },
  {
    slug:'project-handoffs', area:'Operations', shot:'dispatch', agent:'Operations agent',
    title:'When the person who knows is out.',
    prompt:'A customer needs a rush delivery. The agent checks the order, the dock and the team schedule.',
    change:'Bring the cutoff forward', reset:'Restore the cutoff',
    related:'systems-integration',
    stages:['Order desk','Warehouse','Agent'],
    states:[
      {trail:['Owner out','Ready by 4 pm','Backup assigned'],headline:'The order has a new owner.',
       summary:'The agent routes the order to the person covering the desk, with the dock times and customer request attached.',
       evidence:'The order should be ready at 4 pm. The last pickup leaves at 5. The regular coordinator is out today.',
       result:'The covering coordinator gets one task to confirm the pickup. The customer hears a delivery time only after someone verifies it.'},
      {trail:['Ready at 4 pm','Last pickup at 3','Dispatch alerted'],headline:'Too late for this truck.',
       summary:'The new pickup time puts the order at risk. The agent flags it for dispatch before the team promises delivery.',
       evidence:'The last truck now leaves at 3 pm, an hour before the warehouse expects the order to be ready.',
       result:'Dispatch sees the one-hour gap and can arrange another pickup. The original delivery promise stays on hold.'}
    ],
    metric:'Measure the time until someone accepts a handoff, then count the orders that actually ship on time.',
    rule:'An assignment is only the first step. The agent checks for acceptance and alerts a manager if nobody takes it.',
  },
  {
    slug:'reporting', area:'Finance', shot:'divide', agent:'Reporting agent',
    title:'Two reports. One sale.',
    prompt:'The agent checks the records behind a difference in the monthly totals and shows finance the exact entry.',
    change:'Remove the invoice number', reset:'Restore the invoice number',
    related:'report-reconciliation',
    stages:['Sales','Accounting','Agent'],
    states:[
      {trail:['$48,000','$42,000','Duplicate found'],headline:'The extra $6,000 explained.',
       summary:'One invoice made it into the sales report twice. The agent finds the duplicate and gives finance both entries to review.',
       evidence:'The same customer, order, invoice and $6,000 amount appear in two imports. Counting the invoice once brings sales to $42,000.',
       result:'Finance gets the matching entries and a corrected preview. Only the reviewer can change the books.'},
      {trail:['$48,000','$42,000','Match on hold'],headline:'Same amount. Different sale?',
       summary:'Without the invoice number, the agent can’t prove it’s a duplicate. It asks finance for that one missing detail.',
       evidence:'The names and amounts still match. A second invoice on the same order could be legitimate.',
       result:'Both totals stay visible. The agent keeps the difference open until someone checks the original invoice.'}
    ],
    metric:'Count unresolved differences at close and time spent tracing them. Review a sample of matches for mistakes.',
    rule:'The agent can propose a correction. It has no permission to post an adjustment.',
  }
] as const;
export type Example = typeof examples[number];
