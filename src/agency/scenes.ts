// Fictional conversations. The response, evidence and outcome are one editorial unit.
export const scenes = {
 'ai-agents': {
  title:'Book the visit on the first call.',channel:'Customer care',request:'Can we get a crew there on Friday?',
  check:'Dispatch has Friday at 9 open. I’ve drafted a reply for you to review.',
  thing:'Friday, 9 am',fact:'Crew available',outcome:'The dispatcher can offer a time while the customer is still on the line.',
  first:'We’d connect the inbox to the schedule and prepare a reply with the first available time.',
  hold:'If two calendars disagree, the agent asks the dispatcher. Only your team can send the reply.',
  metric:'Time to a useful answer and the number of corrections.',art:'dispatch',
  icon:'M3 4h18v12H9l-6 5V4Zm4 5h10M7 12h6'
 },
 'company-knowledge': {
  title:'The right answer on day one.',channel:'Onboarding',request:'Can I approve a return after 30 days?',
  check:'A manager needs to approve it. Section 4 of the returns policy covers requests after 30 days.',
  thing:'Returns, §4',fact:'Manager approval',outcome:'A new hire can explain the rule and route the request to a manager.',
  first:'We’d set up a shared search in your existing tools. Answers link to the policy each person is allowed to see.',
  hold:'Private notes stay private. If the source is outdated, the agent names the person who can confirm it.',
  metric:'Repeat questions answered correctly with a current source.',art:'archive',
  icon:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
 },
 'systems-integration':{
  title:'One change reaches the whole team.',channel:'Dispatch',request:'Did the new address make it to the driver?',
  check:'Order 418 matches in both systems. The driver’s route now shows the new address.',
  thing:'18 Pine Street',fact:'Route updated',outcome:'The driver heads to the right door. Nobody has to enter the address twice.',
  first:'We’d connect the two records using an ID they share, then compare a sample of changes before switching on updates.',
  hold:'An uncertain match stays on hold. Every change has a record and a way back.',
  metric:'Duplicate entries and corrections per week.',art:'basin',
  icon:'M9 8h-3a4 4 0 0 0 0 8h3m6-8h3a4 4 0 0 1 0 8h-3M7 12h10'
 },
 'custom-software':{
  title:'One place to check progress.',channel:'Projects',request:'What’s holding up the permit?',
  check:'The signed plan is in. We’re waiting on the site drawing. I put it first in the portal.',
  thing:'Site drawing',fact:'One item left',outcome:'The customer sees exactly what’s missing and where to upload it.',
  first:'We’d build one view of open requests, their owners and the next action. It can live in a portal or your current workspace.',
  hold:'Each person sees only their own projects. Sensitive changes still need approval.',
  metric:'Status calls per project and time spent waiting for missing information.',art:'studio',
  icon:'M3 4h18v16H3zM3 9h18M10 9v11'
 },
 'growth-analysis':{
  title:'Know which ads bring in customers.',channel:'Growth',request:'Which campaign brought us more paying customers?',
  check:'Search and social each cost $1,200. Search brought in six sales. Social brought in two.',
  thing:'$200 per sale',fact:'Search · 6 sales',outcome:'You can compare the cost of winning a customer before moving the budget.',
  first:'We’d compare the questions your site and competitors answer, then follow identifiable inquiries through to paid business.',
  hold:'Unattributed visits stay separate. Search visibility alone never counts as a sale.',
  metric:'Qualified inquiries, cost per paying customer and unknown sources.',art:'signal',
  icon:'M3 20h18M5 16l5-6 4 3 6-9m-5 0h5v5'
 },
 'report-reconciliation':{
  title:'Explain the gap before the meeting.',channel:'Finance',request:'Why is the sales report $300 higher?',
  check:'A $300 return posted after the sales export. I matched it to invoice 832.',
  thing:'$300 return',fact:'Invoice 832',outcome:'Finance can show the exact entry behind the difference.',
  first:'We’d line up the two reports by date and transaction, then show the entries behind each difference.',
  hold:'We flag missing or duplicated records for review. The original books stay untouched.',
  metric:'Unexplained dollars at close and time spent finding them.',art:'plotter',
  icon:'M4 3h16v18H4zM8 8h8M8 12h3m3 0h2m-8 4h3m3 0h2'
 },
 'managed-automation':{
  title:'Catch missing orders before opening.',channel:'Operations',request:'Did all the overnight orders come through?',
  check:'The sync stopped at 98 of 100. I found the two missing orders and queued them for review.',
  thing:'2 to check',fact:'98 confirmed',outcome:'The morning shift starts with the two orders that need attention.',
  first:'We’d watch for the result each run should produce, test vendor updates separately and notify one owner when work is missing.',
  hold:'If a system times out, we check what already went through before retrying.',
  metric:'Missed runs, time to recovery and duplicate actions.',art:'dispatch',
  icon:'M2 12h5l3-8 4 16 3-8h5'
 }
} as const;
