export const services = [
  {
    slug:'ai-agents', name:'AI teammates', short:'AI agents', shot:'switchboard', demo:0,
    headline:'Give an agent a job.',
    description:'We build AI agents that read the records your team relies on, carry out routine work and bring exceptions to the right person.',
    scene:'Your sales lead knows when to call back, when to wait and when a customer has already moved on. We build those decisions into the agent.',
    steps:[
      ['Teach it your rules','We walk through a few real cases with the person who knows the job. The tricky ones become checks the agent has to pass.'],
      ['Give it a boundary','You decide what it can read, what it can change and when it needs approval. We start with drafts and a record of each decision.'],
      ['Check the result','We compare decisions against completed cases, then review misses and unnecessary alerts with you before expanding access.']
    ],note:'before-an-agent-replies'
  },
  {
    slug:'systems-integration', name:'Systems integration', short:'Connected systems', shot:'dispatch', demo:1,
    headline:'One update should be enough.',
    description:'We connect legacy systems, spreadsheets and newer software so your team and its AI agents can work from the same records.',
    scene:'When an order changes, the warehouse needs to know before the truck leaves. A shared order number and a reliable connection can do more here than a chat window.',
    steps:[
      ['Find the source','We agree where each fact lives. Sales might own the customer request while dispatch owns the actual pickup time.'],
      ['Join the records','We connect the software through an approved integration or scheduled export. Unclear matches go to a named person.'],
      ['Prove the handoff','We test late, duplicate and missing updates. If a connection fails, your team can see what’s waiting and pick it up manually.']
    ],note:'matching-payments'
  },
  {
    slug:'report-reconciliation', name:'Data and reporting', short:'Reporting', shot:'plotter', demo:2,
    headline:'A number you can trace.',
    description:'We build reporting systems that reconcile conflicting figures and let your team follow an answer back to the records behind it.',
    scene:'A director asks why sales and finance disagree. The agent can bring the two entries into the same view and explain what changed.',
    steps:[
      ['Define the measure','A signed order, an invoice and cash received are different events. We agree on the event and cutoff that belong in the report.'],
      ['Check the difference','The system checks the underlying rows. The agent explains the mismatch in plain language, with a link back to each source.'],
      ['Keep a trail','The reviewer decides how to resolve it. We keep the reason and add a check for the same issue next time.']
    ],note:'matching-payments'
  },
  {
    slug:'managed-automation', name:'Launch and ongoing support', short:'Managed AI', shot:'pass', demo:1,
    headline:'Stay with it after launch.',
    description:'Dudley can serve as your part-time AI team, monitoring live systems, fixing failures and building the next improvement alongside your staff.',
    scene:'People change roles. A software update moves a field. Yesterday’s answer starts coming back wrong. Someone needs to catch it and make it right.',
    steps:[
      ['Agree on coverage','We name the systems, response hours, backup owner and work included each month. A one-time build can also end with a handover.'],
      ['Watch the work','We check for missed runs, stalled jobs and unexpected costs. A failed check routes the work to an agreed fallback.'],
      ['Earn the next month','You see what finished, where people stepped in and what still costs time. We recommend what to change, keep or retire.']
    ],note:'before-an-agent-replies'
  },
  {
    slug:'company-knowledge', name:'Company knowledge', short:'Knowledge', shot:'archive',
    headline:'Your notes stay yours.',
    description:'We build a shared company knowledge base and personal AI assistants. People choose what to share. Each teammate can find the answers their role allows.',
    scene:'A rep learns that a delivery window has changed. Dispatch needs the new time. A private coaching note from the same call belongs with the rep.',
    steps:[
      ['Keep the original private','Start with a personal workspace. Share the delivery window as a separate entry for review. Keep the rest of the conversation out.'],
      ['Show where an answer came from','Give each approved fact a source, an owner and a date to check it again. An assistant can point back to the record.'],
      ['Handle changes in access','When someone changes teams, test what they and their agents can still find. Check saved answers and search results as well as the original record.']
    ],note:'before-an-agent-replies'
  },
  {
    slug:'growth-analysis',name:'Growth analysis',short:'Growth',shot:'signal',
    headline:'Which leads became customers?',
    description:'Our AI agents find gaps in search results and AI answers, track leads through to sales and suggest changes to your pages, ads and follow-up.',
    scene:'A campaign can bring in plenty of inquiries and very few sales. Before cutting the budget, check how fast those inquiries reached a rep and which ones got a reply.',
    steps:[
      ['Find the questions customers ask','Use sales conversations and search data to find gaps in your pages. Write answers people can verify and search and AI tools can read.'],
      ['Follow the sale','Connect search engine optimization (SEO), answer engine optimization (AEO) and paid ads to qualified conversations and orders where a source is known. Keep unknown sources separate.'],
      ['Choose a change','Test one new page, ad or follow-up rule. Compare similar groups over the same period. Your team approves any publishing or spending.']
    ],note:'matching-payments'
  },
  {
    slug:'custom-software',name:'Custom software',short:'Software',shot:'studio',
    headline:'A better way to do the job.',
    description:'We build custom software around the way your people work, from a sales desk that prepares bids to a pay statement that explains every line.',
    scene:'Walk us through a task that takes three tabs, a spreadsheet and a message to the one person who knows the rules. We’ll build the first working version around that task.',
    steps:[
      ['Start with a real decision','Pick one task and a person who can tell a good result from a bad one. Agree on what success looks like before work starts.'],
      ['Put a working version in their hands','Try a normal day and a day when something goes wrong. Let the operator change an input, challenge an answer and finish the work.'],
      ['Launch in stages','Roll out to one team first. Train a backup, check the results and agree who will run the system as the business changes.']
    ],note:'before-an-agent-replies'
  }
] as const;
export const notes = [
  {
    slug:'choosing-a-first-project',art:'signal',
    title:'Which job should you give AI first?',
    intro:'Pick a job that comes up often, has a clear finish and leaves someone enough time to catch a mistake.',
    sections:[
      ['Follow the last one', 'Ask a colleague to walk you through a request they finished yesterday. Write down what they copied, what they looked up and the point where they needed experience. A list of clicks alone will miss the hardest part.'],
      ['Look for a simpler fix', 'If everyone types a customer number twice, connect the two tools. If the team has to read a long request to work out who can answer it, try an agent that suggests the owner and shows the sentence it relied on.'],
      ['Count the corrections', 'Run the idea on past examples, including ones that went wrong. Count correct suggestions, corrections and requests it missed. Include review time. If checking its work takes as long as doing the job, narrow the assignment.']
    ],service:0
  },
  {
    slug:'company-memory',art:'archive',
    title:'What belongs in a company’s shared memory?',
    intro:'Start with decisions people need to act on. Keep private notes separate and let the author choose what becomes shared guidance.',
    sections:[
      ['Publish the decision', 'A manager might have a page of private notes about a price change. The team needs the approved price, the effective date and a link to the policy. Share that short record with the people who need it.'],
      ['Test the boundary', 'Ask the same question as a manager and a new hire. Check the answer, the excerpts and the linked documents. Revoke access and repeat. A search result can reveal too much even when the file itself stays locked.'],
      ['Keep an owner attached', 'Name the person who can correct the answer. When a new policy replaces the old one, mark the previous version as history. If the date is unclear, ask for confirmation.']
    ],service:4
  },
  {
    slug:'search-to-customer',art:'plotter',
    title:'Which searches turn into customers?',
    intro:'A page can attract plenty of attention and very little business. Follow a buyer question all the way to a paid job.',
    sections:[
      ['Start with the buyer’s words', 'Ask the person who answers the phone what buyers want to know before committing. A question about installation time might be more valuable than a broad search for your product. Give that question a clear answer on the page.'],
      ['Keep the gaps visible', 'Where you have permission, connect the page and inquiry to the eventual sale. Record a referral separately from a buyer’s recollection. An answer engine mentioning your company does not prove it sent a customer. Leave unknown sources unassigned.'],
      ['Compare the same window', 'For each source, compare paying customers with eligible inquiries from the same period. Allow the same time for each to close. Include advertising and fulfillment costs before moving the budget.']
    ],service:5
  },
  {
    slug:'matching-payments', art:'dispatch',
    title:'Why does a paid job still show as unpaid?',
    intro:'The receipt may be correct and the calendar may still be wrong. Start with one job that got stuck. Find the last system that recorded the payment and the first one that still thinks it is due.',
    sections:[
      ['Follow the number on the receipt', 'Imagine a sign shop has two open jobs with a $600 deposit. A $600 payment arrives under the name of the company that owns both stores. The amount and customer name fit either job. A payment reference tied to the original invoice tells accounting which one it belongs to.'],
      ['Separate payment from booking', 'A matched deposit can release a billing hold. It cannot tell you that a crew is free. Put those decisions side by side. Accounting owns the payment. Dispatch owns the appointment. Only the second can confirm Friday at nine.'],
      ['Try the same receipt twice', 'Copy one fictional receipt into a test export twice. The first copy should clear the right hold. The second should leave the order value, calendar and customer messages unchanged. Try another receipt without a job number. It should wait for review.'],
      ['Check what changed for the customer', 'For a week, count paid jobs still blocked at the end of each day. Track wrong releases separately. Faster scheduling means very little if the wrong customer gets a confirmation.']
    ],
    service:1,
  },
  {
    slug:'before-an-agent-replies', art:'switchboard',
    title:'When should an AI agent hold a reply?',
    intro:'Hold the reply when a fact that matters to the customer is missing, stale or disputed. Give the person who can settle it the question and the records that disagree.',
    sections:[
      ['Read the promise out loud', '“See you Friday at nine” sounds harmless. It commits a real crew to a place and a time. A customer asking for nine, a salesperson suggesting nine and a confirmed booking are three different records.'],
      ['Pick the source that can settle it', 'For an appointment, the current dispatch calendar should outweigh yesterday’s email. If that calendar stopped updating, show when it last worked and route the question to dispatch. Leave the time out of the draft.'],
      ['Test what happens after the draft', 'Change the booking while the draft is waiting for approval. The old draft should lose its approval. The reviewer should see the updated time and the reason it changed. Then repeat the same event and confirm that only one reply is waiting.'],
      ['Count the quiet mistakes', 'Review a sample of the requests the agent set aside. Some may have been safe to answer. Track those delays alongside false promises and edits so a cautious agent cannot look good by doing nothing.']
    ],
    service:0,
  }
] as const;
