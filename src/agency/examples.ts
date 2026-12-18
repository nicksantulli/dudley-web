// Synthetic inputs for the public demonstration. No messages or network requests.
export const examples = [
  {
    slug:'meeting-recovery', area:'Sales', shot:'switchboard', agent:'Sales agent',
    title:'Should we follow up after a missed call?',
    prompt:'A customer misses a meeting. Try removing the new booking to see when the sales agent would draft a follow-up.',
    change:'Remove the new booking', reset:'Restore the booking',
    related:'ai-agents',
    stages:['First call','Calendar','Next step'],
    states:[
      {trail:['Missed','2 pm','Skip email'], headline:'They’ve already rebooked.',
       summary:'Your customer missed the morning call but picked a new time. The agent clears the reminder so you can skip the email asking them to reschedule.',
       evidence:'The rep marked the 10 am call as missed. At 10:17 the same customer booked a new call for 2 pm.',
       result:'The rep sees the new appointment alongside a note explaining why the reminder went away.'},
      {trail:['Missed','No booking','Review draft'], headline:'Would another time work?',
       summary:'With no new meeting on the calendar, the agent drafts a short note asking when the customer would like to talk.',
       evidence:'The calendar is up to date. There’s no new booking and no request to stop contact.',
       result:'The rep can offer a couple of times, send the note as written or skip it. The agent checks the calendar again before sending.'}
    ],
    metric:'Of the calls missed each week, how many get rebooked within seven days? Count reminders sent after a customer had already booked again.',
    rule:'If the calendar stops updating, the agent waits. If the customer has opted out, the agent skips the follow-up.',
  },
  {
    slug:'project-handoffs', area:'Operations', shot:'dispatch', agent:'Operations agent',
    title:'Can this order catch the last truck?',
    prompt:'A rush order needs a pickup and the usual coordinator is out. Change the truck schedule to see who gets the next call.',
    change:'Move pickup to 3 pm', reset:'Restore 5 pm pickup',
    related:'systems-integration',
    stages:['Ready by','Last pickup','Next step'],
    states:[
      {trail:['4 pm','5 pm','Ask backup'],headline:'An hour to spare.',
       summary:'The usual coordinator is out. The agent sends the person covering the desk a request to confirm the 5 pm pickup.',
       evidence:'The warehouse expects the rush order to be packed by 4 pm. The pickup schedule shows a truck at 5 pm.',
       result:'The backup gets the order number, both times and the customer’s request together. They can confirm space on the truck before promising delivery.'},
      {trail:['4 pm','3 pm','Alert dispatch'],headline:'The truck leaves too soon.',
       summary:'With the coordinator out and the pickup moved up, the agent asks dispatch to find another ride for the order.',
       evidence:'The last truck now leaves at 3 pm. The warehouse still needs until 4 pm to pack the order.',
       result:'Dispatch can check another carrier or offer the customer a later date. The agent leaves the delivery time unconfirmed.'}
    ],
    metric:'Track how long it takes someone to accept each request. Of all rush orders due each week, how many actually ship on time?',
    rule:'The agent checks whether someone accepts the request and alerts a manager if it goes unanswered. A person confirms the delivery promise.',
  },
  {
    slug:'reporting', area:'Finance', shot:'divide', agent:'Reporting agent',
    title:'Why are sales off by $6,000?',
    prompt:'Compare a sales report with the accounting records for the same month. Remove one invoice number to see why a match might need a second look.',
    change:'Remove the invoice number', reset:'Restore the invoice number',
    related:'report-reconciliation',
    stages:['Sales','Accounting','Next step'],
    states:[
      {trail:['$48,000','$42,000','Review both'],headline:'One invoice shows up twice.',
       summary:'The agent finds the same $6,000 invoice in two sales files. Finance can see both entries and a preview of the total with the invoice counted once.',
       evidence:'Both entries list invoice 218 for the same customer, order and amount. Counting it once brings the monthly sales total down from $48,000 to $42,000.',
       result:'That matches accounting. The reviewer can check the original invoice before correcting the sales report.'},
      {trail:['$48,000','$42,000','Find invoice'],headline:'Could this be a second sale?',
       summary:'One row is missing the invoice number. The agent flags the $6,000 gap and asks finance to check the original invoice.',
       evidence:'The customer, order and amount still match. A customer could owe two equal installments on the same order.',
       result:'Both totals stay in view until the reviewer confirms whether the second entry belongs to invoice 218 or a different invoice.'}
    ],
    metric:'At each monthly close, count the differences still open and the time spent tracking them down. Spot-check matches for mistakes.',
    rule:'The agent can show how a change would affect the report. Only finance can approve a correction or change the books.',
  }
] as const;
export type Example = typeof examples[number];
