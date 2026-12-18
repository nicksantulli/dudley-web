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
    slug:'choosing-a-first-project',art:'signal',
    title:'Which job should you give AI first?',
    intro:'Sorting a busy inbox is a good first test. An agent can spot what each customer needs and suggest who should reply.',
    sections:[
      ['One request, two jobs', 'A customer asks about a late delivery and mentions a new address. A simple connection can copy the order number into the shipping system. An agent can flag the change of address before dispatch sends the truck.'],
      ['What the dispatcher gets', 'The agent puts the order, the proposed address and the customer’s exact words together. The dispatcher can see why the agent flagged the message. The delivery address stays put until someone approves the change.'],
      ['Is it worth the review time?', 'We test on past requests, including ones that were easy to miss. We count missed changes and false alarms, then compare the time spent reading, checking and correcting each request with the time it took before.']
    ],service:0
  },
  {
    slug:'company-memory',art:'archive',
    title:'Who can see a private note?',
    intro:'A sales rep needs the new price. The manager’s notes on how they settled on it can stay private.',
    sections:[
      ['What the rep sees', 'The manager shares the approved price and its effective date. The assistant can answer a rep’s question with those details and a link to the policy. The original notes stay in the manager’s workspace.'],
      ['Where a detail can slip through', 'Even a search preview can give away a private discount. We test the same question as a manager and as a rep, then check the answer, the preview and each linked file.'],
      ['When access changes', 'If a rep moves teams, we repeat the test with their new permissions. A saved answer can still contain an old price or a private detail, so we check those too.']
    ],service:4
  },
  {
    slug:'search-to-customer',art:'plotter',
    title:'Which searches lead to sales?',
    intro:'A page about installation times might bring in fewer visitors than a product page and still lead to more paid jobs.',
    sections:[
      ['From a question to an order', 'Suppose someone searches for weekend installation, visits the scheduling page and requests a quote. Where the records allow, we connect that visit to the quote and the paid order.'],
      ['What the records can prove', 'A search report may show which questions brought people to a page without identifying a particular buyer. We separate recorded referrals from what buyers recall and leave unknown sources open.'],
      ['What the report shows', 'For each source, we show how many inquiries became paid jobs. We compare inquiries from the same period, allow equal time to close and include ad and delivery costs when available.']
    ],service:5
  },
  {
    slug:'matching-payments',art:'dispatch',
    title:'Why does a paid job look unpaid?',
    intro:'Accounting has the receipt, but dispatch still sees a payment hold. The missing link might be an invoice number.',
    sections:[
      ['Two jobs, one deposit', 'Imagine a sign shop has two jobs for the same buyer. Each needs a $600 deposit. A payment arrives for $600. The system checks the invoice number to find the right job. If it’s missing, accounting gets both possible matches.'],
      ['What dispatch sees', 'Once the payment matches, the system clears the hold on that job. Dispatch can see it’s paid and check crew availability before confirming an appointment.'],
      ['What if the receipt arrives twice?', 'We test that a second copy leaves the balance, the schedule and customer messages unchanged. After launch, we can track paid jobs still on hold and jobs released by mistake.']
    ],service:1
  },
  {
    slug:'before-an-agent-replies',art:'switchboard',
    title:'When should an agent hold a reply?',
    intro:'A customer wants Friday at nine. Before an AI agent drafts a confirmation, it needs a current booking for that exact time.',
    sections:[
      ['A request is only a starting point', 'A salesperson may have suggested Friday in an email. The agent checks the dispatch calendar for the confirmed appointment. If the calendar stopped updating, dispatch gets the question and the time of the last update.'],
      ['When the booking changes', 'Suppose the crew moves the appointment to ten while the draft is waiting for approval. The agent withdraws the old draft and shows the reviewer the new time and the record that changed.'],
      ['When the agent waits too often', 'We check a sample of the replies the agent held. A delay matters to the customer, so we count unnecessary holds alongside incorrect promises and drafts that needed edits.']
    ],service:0
  }
] as const;
