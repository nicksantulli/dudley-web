// Fictional conversations. The response, evidence and outcome are one editorial unit.
export const scenes = {
 'crm-revenue-operations':{
  title:'Keep a promise when a rep moves.',channel:'Sales',request:'Did the new rep pick up the quote?',
  check:'The buyer asked for a revision yesterday. No one has accepted the handoff yet.',
  thing:'Call by 10 am',fact:'Needs an owner',art:'dispatch'
 },
 'ai-agents': {
  title:'Offer a time on the first call.',channel:'Customer care',request:'Can we get a crew there on Friday?',
  check:'A crew is free Friday at 9. Your reply is ready to review.',
  thing:'Friday, 9 am',fact:'Crew available',outcome:'The dispatcher can offer a time while the customer is still on the line.',
  first:'Put the first available time in your inbox. An AI teammate checks your schedule and drafts a reply for you to review.',
  hold:'If two calendars disagree, the agent asks the dispatcher. Only your team can send the reply.',
  metric:'Time to a useful answer and the number of corrections.',art:'dispatch',
  link:'See which reminder to skip',auditTitle:'Offer a time without leaving your inbox.',
  icon:'M3 4h18v12H9l-6 5V4Zm4 5h10M7 12h6'
 },
 'company-knowledge': {
  title:'Handle a return on your first day.',channel:'Onboarding',request:'Can I approve a return after 30 days?',
  check:'You’ll need a manager’s approval. I found the rule in section 4 and drafted the request.',
  thing:'Section 4',fact:'Returns policy',outcome:'A new hire can explain the rule and route the request to a manager.',
  first:'Ask a question in your team chat. The assistant answers with a link to the current policy and respects each person’s access.',
  hold:'Private notes stay private. If the source is outdated, the agent names the person who can confirm it.',
  metric:'Repeat questions answered correctly with a current source.',art:'archive',
  link:'Check a policy answer',auditTitle:'Get an answer you can check.',
  icon:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
 },
 'systems-integration':{
  title:'Reroute a driver without a second call.',channel:'Dispatch',request:'Did the new address make it to the driver?',
  check:'Order 418 matches in both systems. The driver’s route now shows the new address.',
  thing:'18 Pine Street',fact:'Route updated',outcome:'The driver heads to the right door. Nobody has to enter the address twice.',
  first:'Enter the change once. We check that both tools identify the same record before switching on automatic updates.',
  hold:'An uncertain match stays on hold. Every change has a record and a way back.',
  metric:'Duplicate entries and corrections per week.',art:'basin',
  link:'See how updates work',auditTitle:'Update both tools in one step.',
  icon:'M9 8h-3a4 4 0 0 0 0 8h3m6-8h3a4 4 0 0 1 0 8h-3M7 12h10'
 },
 'custom-software':{
  title:'Get the missing file without another email.',channel:'Projects',request:'What’s holding up the permit?',
  check:'The plan is signed. Your customer can see where to upload the missing site drawing.',
  thing:'Site drawing',fact:'One item left',outcome:'The customer sees exactly what’s missing and where to upload it.',
  first:'Give clients a place to send missing files and check progress. Show your team who needs to act next.',
  hold:'Each person sees only their own projects. Sensitive changes still need approval.',
  metric:'Status calls per project and time spent waiting for missing information.',art:'studio',
  link:'See a customer portal',auditTitle:'Give customers a place to check progress.',
  icon:'M3 4h18v16H3zM3 9h18M10 9v11'
 },
 'growth-analysis':{
  title:'See which ads earn your next dollar.',channel:'Growth',request:'Which campaign brought us more paying customers?',
  check:'Search and social each cost $1,200. Search brought in six sales. Social brought in two.',
  thing:'$200 per sale',fact:'Search · 6 sales',outcome:'You can compare the cost of winning a customer before moving the budget.',
  first:'See which questions competitors answer that your site misses. Trace inquiries to sales where the records allow, so you can decide what to improve first.',
  hold:'Unattributed visits stay separate. Search visibility alone never counts as a sale.',
  metric:'Qualified inquiries, cost per paying customer and unknown sources.',art:'signal',
  link:'Compare two ad campaigns',auditTitle:'See what brings buyers to your business.',
  icon:'M3 20h18M5 16l5-6 4 3 6-9m-5 0h5v5'
 },
 'report-reconciliation':{
  title:'Explain the gap before the meeting.',channel:'Finance',request:'Why is the sales report $300 higher?',
  check:'A $300 return posted after the sales export. I matched it to invoice 832.',
  thing:'$300 return',fact:'Invoice 832',outcome:'Finance can show the exact entry behind the difference.',
  first:'Open a total to see the individual records behind it. If two reports disagree, you can go straight to the entries that differ.',
  hold:'We flag missing or duplicated records for review. The original books stay untouched.',
  metric:'Unexplained dollars at close and time spent finding them.',art:'plotter',
  link:'Trace a difference in sales',auditTitle:'Find the entries behind a total.',
  icon:'M4 3h16v18H4zM8 8h8M8 12h3m3 0h2m-8 4h3m3 0h2'
 },
 'managed-automation':{
  title:'Catch missing orders before opening.',channel:'Operations',request:'Did all the overnight orders come through?',
  check:'98 of 100 came through. I’ve flagged the two missing orders for you.',
  thing:'2 to check',fact:'98 confirmed',outcome:'The morning shift starts with the two orders that need attention.',
  first:'With monitoring, we check for missed or failed work each business day and alert your contact. Choose Upkeep for time to test software changes.',
  hold:'If a system times out, we check what already went through before retrying.',
  metric:'Missed runs, time to recovery and duplicate actions.',art:'dispatch',
  link:'Find two missing orders',auditTitle:'Find missed work before a customer calls.',
  icon:'M2 12h5l3-8 4 16 3-8h5'
 }
} as const;
