// All records are local examples. No messages or network requests.
export const examples = [
  {
    slug:'meeting-recovery', area:'Sales', shot:'switchboard', agent:'Sales agent',
    title:'Who still needs a follow-up?',
    prompt:'Spend your time on customers who still need a call. A calendar check catches new bookings before you email someone twice.',
    change:'Without a new booking', reset:'With a new booking',
    related:'ai-agents',
    stages:['10 am call','Next call','Reminder'],
    states:[
      {trail:['Missed','2 pm','Closed'], headline:'They’re on for 2 pm.',
       summary:'Your customer already rebooked. The agent clears the reminder and keeps the 2 pm appointment.',
       evidence:'At 10:17 am, your customer picked a new time. The same customer number appears on the calendar and in your sales report.',
       result:'Your rep prepares for the call instead of asking the customer to book twice.'},
      {trail:['Missed','None','Draft ready'], headline:'"Would another time work?"',
       summary:'Your customer missed the call and hasn’t rebooked. The agent drafts a follow-up for you to review.',
       evidence:'The calendar is up to date. The customer hasn’t rebooked or asked to stop receiving emails.',
       result:'You can offer a few times or skip the message. The agent checks for a new booking again before you send.'}
    ],
    metric:'Of the calls missed each week, how many get rebooked within seven days? How often do people still get a reminder after rebooking?',
    rule:'If the calendar stops updating, the draft waits. If your customer opted out, the agent skips the follow-up.',
  },
  {
    slug:'project-handoffs', area:'Operations', shot:'dispatch', agent:'Operations agent',
    title:'Can you ship today?',
    prompt:'Keep a rush order on track when your coordinator is out. The person covering the shift gets the pickup deadline and packing time together.',
    change:'With a 3 pm pickup', reset:'With a 5 pm pickup',
    related:'systems-integration',
    stages:['Packed by','Last pickup','Who confirms'],
    states:[
      {trail:['4 pm','5 pm','Backup rep'],headline:'An hour to catch the truck.',
       summary:'Your coordinator is out. The agent sends the rush order and pickup deadline to the rep covering the shift.',
       evidence:'The warehouse expects the order to be packed by 4 pm. The last truck leaves at 5 pm.',
       result:'The rep checks for space on the truck before calling the customer.'},
      {trail:['4 pm','3 pm','Dispatch'],headline:'You’ll need another truck.',
       summary:'The truck leaves an hour before the order is ready. The agent alerts dispatch to find another pickup.',
       evidence:'The last pickup moved to 3 pm. The warehouse still needs until 4 pm to pack the order.',
       result:'Your dispatcher checks other carriers or offers the customer a later date.'}
    ],
    metric:'Compare how long each rush order waits for someone to take it and what share ship on time each week.',
    rule:'Your backup confirms delivery. If nobody takes the request, the agent alerts a manager.',
  },
  {
    slug:'reporting', area:'Finance', shot:'divide', agent:'Reporting agent',
    title:'Why the $6,000 gap?',
    prompt:'Go straight to the invoice behind a $6,000 reporting gap and see how a correction would change your monthly total.',
    change:'Missing invoice number', reset:'Both numbers present',
    related:'report-reconciliation',
    stages:['Sales','Accounting','Gap'],
    states:[
      {trail:['$48,000','$42,000','$6,000'],headline:'One invoice appears twice.',
       summary:'The agent matches a $6,000 invoice across two sales files. Your sales report counted it twice.',
       evidence:'Both entries list invoice 218 for the same customer, order and amount. Counting it once brings the monthly total down to $42,000.',
       result:'Finance checks the original invoice before correcting the report.'},
      {trail:['$48,000','$42,000','Unresolved'],headline:'One invoice or two?',
       summary:'One line has no invoice number. The agent keeps both entries and asks finance to check before anyone removes a real charge.',
       evidence:'The customer, order and amount match. The buyer could owe two equal installments on the same order.',
       result:'You can see both totals while finance checks the second entry against invoice 218.'}
    ],
    metric:'Compare time spent closing the books each month, differences still open and corrections you had to undo.',
    rule:'Finance previews the corrected total and decides whether to change the books.',
  }
] as const;
export type Example = typeof examples[number];
