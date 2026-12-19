// All records are local examples. No messages or network requests.
export const examples = [
  {
    slug:'meeting-recovery', area:'Sales', shot:'switchboard', agent:'Sales agent',
    title:'A missed call and a new booking',
    prompt:'An agent checks the calendar before drafting a follow-up. A customer who already rebooked won’t get a second invitation.',
    change:'What if they didn’t rebook?', reset:'Show the new booking',
    related:'ai-agents',
    stages:['10 am call','Next call','Reminder'],
    states:[
      {trail:['Missed','2 pm','Closed'], headline:'They’ve already rebooked.',
       summary:'The sales report says “missed.” The calendar shows a new time. The agent clears the reminder and leaves the new appointment alone.',
       evidence:'At 10:17 the same customer booked a new call for 2 pm. The calendar and sales record share a customer number.',
       result:'The rep can prepare for the call. The customer doesn’t get an email asking them to book again.'},
      {trail:['Missed','None','Draft ready'], headline:'“Would another time work?”',
       summary:'There’s no new appointment. The agent prepares a short follow-up for the rep to review.',
       evidence:'The calendar is up to date. The customer hasn’t rebooked or asked to stop receiving emails.',
       result:'The rep can offer a few times or skip the message. The agent checks for a new booking once more before the rep sends it.'}
    ],
    metric:'Count how many missed calls get rebooked within seven days and how often a reminder goes out after someone rebooks.',
    rule:'A stale calendar pauses the draft. If the customer has opted out, the agent skips the follow-up.',
  },
  {
    slug:'project-handoffs', area:'Operations', shot:'dispatch', agent:'Operations agent',
    title:'A rush order and an empty desk',
    prompt:'A coordinator is out. An operations agent checks the pickup schedule and puts the order in the hands of the person covering the shift.',
    change:'What if pickup is earlier?', reset:'Show the 5 pm pickup',
    related:'systems-integration',
    stages:['Packed by','Last pickup','Who confirms'],
    states:[
      {trail:['4 pm','5 pm','Backup rep'],headline:'An hour to spare.',
       summary:'The coordinator is out today. The agent sends the order and pickup times to the person covering the shift.',
       evidence:'The warehouse expects the order to be packed by 4 pm. The last truck leaves at 5 pm.',
       result:'The person on duty gets the order number and customer request together. They can check space on the truck while there’s still time.'},
      {trail:['4 pm','3 pm','Dispatch'],headline:'The last truck leaves too soon.',
       summary:'The order won’t be packed in time. The agent flags it for dispatch before the rep promises delivery.',
       evidence:'The last pickup moved to 3 pm. The warehouse still needs until 4 pm to pack the order.',
       result:'Dispatch can look for another carrier or offer the customer a later date.'}
    ],
    metric:'Compare the time it takes someone to accept each order and the share of rush orders that ship on time.',
    rule:'If nobody picks up the request, the agent alerts a manager. The person covering the order confirms delivery.',
  },
  {
    slug:'reporting', area:'Finance', shot:'divide', agent:'Reporting agent',
    title:'A $6,000 gap at month-end',
    prompt:'An agent traces a mismatch between sales and accounting to two entries for the same invoice. Finance sees the proposed correction before anything changes.',
    change:'What if the number is missing?', reset:'Show both invoice numbers',
    related:'report-reconciliation',
    stages:['Sales','Accounting','Gap'],
    states:[
      {trail:['$48,000','$42,000','$6,000'],headline:'One invoice appears twice.',
       summary:'The agent finds the same $6,000 invoice in two sales files. Counting it once would bring sales in line with accounting.',
       evidence:'Both entries list invoice 218 for the same customer, order and amount. Counting it once brings the monthly total down to $42,000.',
       result:'Finance gets the two entries side by side and can check the invoice before correcting the report.'},
      {trail:['$48,000','$42,000','Unresolved'],headline:'Two payments or one?',
       summary:'One line is missing an invoice number. The agent keeps both entries and asks finance for the original invoice.',
       evidence:'The customer, order and amount match. The buyer could owe two equal installments on the same order.',
       result:'Finance can see both totals while checking whether the second entry belongs to invoice 218 or a different invoice.'}
    ],
    metric:'Compare how long each monthly close takes. Track unresolved differences and any matches finance reverses.',
    rule:'The agent previews the effect of a correction. Finance decides whether to change the books.',
  }
] as const;
export type Example = typeof examples[number];
