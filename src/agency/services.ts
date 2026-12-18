export const services = [
  {
    slug:'ai-agents', name:'AI teammates', short:'AI agents', shot:'switchboard', demo:0,
    headline:'Before you follow up.',
    description:'Give your team a draft that reflects what just happened. An AI teammate can check a request against your calendar and records before anyone replies.',
    scene:'A customer missed a call. Your calendar shows they’ve already booked another one. The agent can cancel your follow-up reminder and leave the new booking alone.',
    steps:[
      ['Start with one inbox','Tell us which request keeps coming back. We’ll sketch the reply and show which details the agent would need to check.'],
      ['Keep the send button','We start with drafts your team can edit or skip. If a record is missing or out of date, the agent asks for help.'],
      ['Check the tricky cases','We test what happens when a message arrives twice or a customer changes plans just before you reply.']
    ],note:'before-an-agent-replies'
  },
  {
    slug:'systems-integration', name:'Systems integration', short:'Connected systems', shot:'dispatch', demo:1,
    headline:'One update should be enough.',
    description:'Enter a change once. We connect your existing software and spreadsheets so the people who need the update can see it where they work.',
    scene:'A customer moves a pickup forward. The order desk has the new time, but the warehouse still has the old one. We can put the change in front of dispatch before anyone promises a slot.',
    steps:[
      ['Find the detail people retype','Tell us what gets copied. We’ll trace where the information starts and who needs it next.'],
      ['Match the right order','We use an order number shared by both tools. If the number is missing or matches two orders, a person checks it first.'],
      ['Make missed updates visible','We test what happens when a change arrives late, twice or never. Your team gets a list of anything still waiting.']
    ],note:'matching-payments'
  },
  {
    slug:'report-reconciliation', name:'Data and reporting', short:'Reporting', shot:'plotter', demo:2,
    headline:'Where did the totals part ways?',
    description:'When two reports disagree, see the entries behind the difference. We match the records and give your team a way to check the math.',
    scene:'A sale appears twice in one report. Is it a duplicate, or did the customer place a second order? The invoice number can settle a question the totals can’t.',
    steps:[
      ['Check what counts','We start by checking whether both reports count the same thing over the same dates. A paid invoice and a signed order can land in different months.'],
      ['Put the entries side by side','We show you which records match, which are missing and which need another look. Each difference links back to its source.'],
      ['Leave the books with finance','Your reviewer sees how a correction would change the total and decides what to do. We can flag the same issue next time.']
    ],note:'matching-payments'
  },
  {
    slug:'managed-automation', name:'Launch and ongoing support', short:'Managed AI', shot:'pass', demo:1,
    headline:'Who checks overnight orders?',
    description:'We can set up Claude or ChatGPT for your team, connect approved sources and watch for missed work as your tools change.',
    scene:'An overnight import finishes with two orders missing. We can check the orders that arrived against the ones you expected and bring the gap to the person covering the desk.',
    steps:[
      ['Choose the help you need','We agree on which tools to watch, when we’re available and who takes over if something stops. You can also run it yourself after launch.'],
      ['Check before retrying','We look for work that already went through so a retry doesn’t create a second order. Unclear cases go to a person.'],
      ['Test the next update','When a tool changes, we test it on familiar requests. We’ll show you what still works, what needs attention and how to pause it.']
    ],note:'before-an-agent-replies'
  },
  {
    slug:'company-knowledge', name:'Company knowledge', short:'Knowledge', shot:'archive',
    headline:'An answer you can check.',
    description:'Ask a question and get the relevant passage from an approved document. We build shared search and personal AI assistants around who can see what.',
    scene:'A new hire needs to know who can approve a late return. A useful answer points to the current policy and the person who can make an exception.',
    steps:[
      ['Start with a familiar question','Tell us what people keep asking. We’ll show you how an answer could link to the exact paragraph someone needs.'],
      ['Keep personal notes separate','We set up a place for private notes. A person chooses which decisions to share and who should see them.'],
      ['Check access from both sides','We test the same question as a new hire and a manager, then check again after access changes. That includes saved answers and search results.']
    ],note:'company-memory'
  },
  {
    slug:'growth-analysis',name:'Growth analysis',short:'Growth',shot:'signal',
    headline:'Which leads became customers?',
    description:'See which buyer questions your site leaves unanswered and which inquiries turn into sales. We compare search results, AI answers and ads.',
    scene:'A campaign can bring in plenty of inquiries and few sales. Before you move the budget, we check which questions people asked and whether anyone replied.',
    steps:[
      ['Look through a buyer’s eyes','Give us one question you hear before a sale. We’ll compare the answers buyers can find on your site, on competitors’ pages and in AI tools.'],
      ['Follow the evidence','We link inquiries to sales where the source is known. We keep unknown sources separate. A mention in an AI answer alone doesn’t prove it brought you a customer.'],
      ['Try one change','We can test a clearer page or a different follow-up and compare similar groups with the same time to buy. You approve any publishing or spending.']
    ],note:'search-to-customer'
  },
  {
    slug:'custom-software',name:'Custom software',short:'Software',shot:'studio',
    headline:'Can this bid go out?',
    description:'We build a screen where your team can review a request, see what’s missing and make a decision. A customer portal can show progress too.',
    scene:'A supplier changes a price just as a bid is ready to send. Your rep can see the old price, the new cost and who needs to approve the difference in one place.',
    steps:[
      ['Start with the decision','Tell us where you have to switch between screens. We’ll sketch a single view with the details you need to make the call.'],
      ['Try it on a sample bid','We build a working example with sample prices. You can change a cost and see when the bid needs a second look.'],
      ['Give the right people access','We test who can change a price, who can approve it and what a customer can see before anyone uses it on a live bid.']
    ],note:'choosing-a-first-project'
  }
] as const;
export const notes = [
  {
    slug:'choosing-a-first-project', art:'signal', service:0,
    title:'Which job should you give AI first?',
    intro:'A good first job comes up often and gives someone time to catch a mistake. Sorting an inbox is one place to start.',
    sections:[
      ['Where would a simple rule work?', 'A shipping desk can copy an order number straight from a form. Reading an email about a late parcel and spotting a change of address takes a different kind of judgment.'],
      ['How do you test the difference?', 'Try both methods on the same past requests. Count missed address changes and false alarms. Include the time a dispatcher spends checking each suggestion.']
    ]
  },
  {
    slug:'company-memory', art:'archive', service:4,
    title:'Who can see a private note?',
    intro:'A manager shares a new price with sales. The reasoning behind the discount stays in a private notebook.',
    sections:[
      ['What should a rep find?', 'One approved price, the date it takes effect and a link to the policy. Keeping that decision separate from the notebook lets the manager share just what a rep needs.'],
      ['Where else can details appear?', 'A search preview or saved answer may still quote the original. We test with a harmless phrase in a private document and repeat the search after changing the reader’s role.']
    ]
  },
  {
    slug:'search-to-customer', art:'plotter', service:5,
    title:'Which searches lead to sales?',
    intro:'A page about weekend installation might draw fewer inquiries and win more work. Compare how often those inquiries become paid jobs.',
    sections:[
      ['Can one search prove a sale?', 'A search report can connect a question to a page. A recorded referral can connect a visit to an inquiry. Without both links, keep the exact search unknown.'],
      ['When is the comparison fair?', 'Use inquiries from the same dates, allow the same time to close and remove repeat submissions. A higher rate on a handful of inquiries deserves another look before a budget change.']
    ]
  },
  {
    slug:'matching-payments', art:'dispatch', service:1,
    title:'Why does a paid job look unpaid?',
    intro:'One buyer has two open jobs with $600 deposits. A $600 receipt arrives. Which job should dispatch see as paid?',
    sections:[
      ['What settles the match?', 'A payment reference tied to one open invoice, the correct buyer and the amount due. Accounting checks conflicting records before a hold changes. Dispatch still confirms the crew is free.'],
      ['What if the receipt arrives twice?', 'Replay the same receipt on a copy. Its second appearance should leave the balance, booking and customer messages unchanged. Check the payment reference even when the file name changes.']
    ]
  },
  {
    slug:'before-an-agent-replies', art:'switchboard', service:0,
    title:'When should an agent hold a reply?',
    intro:'A customer wants Friday at nine. A confirmation needs a current booking for that exact time.',
    sections:[
      ['What if the time changes mid-reply?', 'We compare the draft with the booking just before approval. If the crew moves the visit to ten, the old draft comes out of the queue and dispatch gets both times.'],
      ['Can an agent wait too often?', 'Yes. We review a sample of held messages for replies that could have gone ahead. A needless delay counts alongside a wrong promise.']
    ]
  },
  {
    slug:'time-saved', art:'studio', service:0,
    title:'How much time would AI give back?',
    intro:'A fast first draft still takes time to read and correct. Compare the full job before and after introducing an assistant.',
    sections:[
      ['Which minutes count?', 'Start when a request arrives and count hands-on time through completion. Include reading, editing and handling the cases the assistant missed. Count those cases in the average too.'],
      ['How much time is usable?', 'Five minutes spread across a day can be hard to reuse. Group similar reviews together and check whether the team finishes more work without adding mistakes.']
    ]
  },
  {
    slug:'automation-cost', art:'basin', service:6,
    title:'When would automation pay for itself?',
    intro:'Compare a one-time setup cost and ongoing fees with monthly expenses the change could actually remove.',
    sections:[
      ['Which savings belong here?', 'Count expenses that would go away, such as a retired subscription or fewer paid overtime hours. Only count a change once. Time freed in a salaried week can have value without reducing spending.'],
      ['What could push the date back?', 'Include training and setup time in the initial cost. Add support, usage fees and regular maintenance to monthly costs. Try a quiet month before relying on a busy one.']
    ]
  },
  {
    slug:'ai-pilot', art:'pass', service:3,
    title:'Is your AI pilot ready for more people?',
    intro:'Before a second team starts, check how the first team handles mistakes, sensitive actions and a pause in service.',
    sections:[
      ['What should a trial include?', 'Try a routine request, a duplicate, a missing detail and a request the agent has no authority to handle. Keep a record of what a person expected and what actually happened.'],
      ['Who can stop the rollout?', 'A named lead needs a tested way to pause new work, locate anything unfinished and return it to the original queue. Try the pause while a request is open.']
    ]
  },
  {
    slug:'check-an-import', art:'divide', service:2,
    title:'Did every record make it across?',
    intro:'A missing order and a repeated one can leave the row count unchanged. Compare unique order numbers before accepting a new file.',
    sections:[
      ['Which number should be unique?', 'For a file with one row per order, use the order number and branch if branches reuse numbers. A file with one row per product also needs a line number.'],
      ['What follows a clean count?', 'Compare a few amounts, dates and status changes with the originals. Test a second import on a copy. Existing orders should stay put and a correction should change only its intended row.']
    ]
  },
  {
    slug:'ad-cost-after-returns', art:'plotter', service:5,
    title:'What does a sale cost after returns?',
    intro:'A campaign can look affordable until orders come back. Recalculate the ad spend per order customers kept.',
    sections:[
      ['How do refunds affect the comparison?', 'Match refunds to the original order and campaign. Wait for the same return period across campaigns. Count only full returns here and track partial refunds separately.'],
      ['Does that tell you the profit?', 'Ad cost is one expense. Compare the money left after refunds, product cost, shipping and return handling before moving the budget. Keep orders without a known source separate.']
    ]
  }
] as const;
