// Advisory projects have their own scope and never inherit a software package price.
export const sales = [
  {
    slug:'crm-revenue-operations', name:'CRM & Revenue Operations', note:'before-an-agent-replies',
    description:'We set up and manage your CRM so new leads reach the right rep, open deals have a next step and managers can spot missed follow-ups.'
  },
  {
    slug:'go-to-market', name:'Go-to-market consulting', note:'search-to-customer',
    description:'Decide who to sell to, what to offer and how to reach them. We compare recent wins with lost deals and give your team a 30-day sales plan.'
  },
  {
    slug:'hubspot', name:'HubSpot setup and management', note:'check-an-import',
    description:'We set up or clean up your HubSpot account, fix lead routing and build reports your team can check. We can manage it each month, too.'
  },
  {
    slug:'call-coaching', name:'Call coaching and scoring', note:'before-an-agent-replies',
    description:'Give reps feedback they can use on the next call. We compare approved call notes or recordings with the follow-up in your CRM.'
  }
] as const;

export const services = [
  {
    slug:'ai-agents', name:'AI teammates', short:'AI agents', shot:'switchboard', demo:0,
    headline:'Before you follow up.',
    description:'Your AI teammate checks an approved source, like your calendar, before drafting a reply. If the customer already rebooked, it sets the reminder aside.',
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
    description:'We connect the apps and spreadsheets your team uses. Change an address on an order and the driver gets the correction on the route.',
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
    description:'We trace the difference between two totals to the orders, payments and credits behind them. Open the entry that changed the number.',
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
    description:'We set up Claude or ChatGPT with the files you approve. With monthly support, we also check that work reaches the next system and flag missed updates.',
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
    description:'Your AI assistant answers policy questions with a link to the exact passage. New hires get the rule without waiting for a manager to look it up.',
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
    description:'We compare what buyers find in search and AI answers with what’s on your site. Then we trace inquiries to sales wherever the records connect.',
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
    description:'Give clients one place to check progress and upload missing files. Your team sees which projects are ready for approval.',
    scene:'A supplier changes a price just as a bid is ready to send. Your rep can see the old price, the new cost and who needs to approve the difference in one place.',
    steps:[
      ['Start with the decision','Tell us where you have to switch between screens. We’ll sketch a single view with the details you need to make the call.'],
      ['Try it on a sample bid','We build a working example with sample prices. You can change a cost and see when the bid needs a second look.'],
      ['Give the right people access','We test who can change a price, who can approve it and what a customer can see before anyone uses it on a live bid.']
    ],note:'choosing-a-first-project'
  },
  ...sales
] as const;
export const notes = [
  {
    slug:'choosing-a-first-project', art:'signal', service:0,
    title:'Which job should you give AI first?',
    intro:'Start with a task your team repeats most days. Let an agent sort incoming requests and leave exceptions to the person who knows the customer.',
    sections:[
      ['Can you skip the AI?', 'An ordinary connection can copy an order number from a form. An agent can spot a change of address buried in an email about a late delivery.'],
      ['How much checking would you still do?', 'Compare both approaches on the same past requests. Count missed changes, false alarms and the minutes your dispatcher spends checking the results.']
    ]
  },
  {
    slug:'company-memory', art:'archive', service:4,
    title:'Can you keep pricing notes private?',
    intro:'Give reps the approved price. Keep the notes behind the discount between the people who negotiated it.',
    sections:[
      ['What belongs in the sales team’s view?', 'Publish the price, the date it takes effect and a link to the policy. Keep the original discussion in your notebook.'],
      ['Could a saved answer give too much away?', 'A preview can still quote an old note. We put a harmless phrase in a private file and check who can find it in search and saved answers, including after a role change.']
    ]
  },
  {
    slug:'search-to-customer', art:'plotter', service:5,
    title:'Which pages bring you paying customers?',
    intro:'Before you spend more on traffic, compare the percentage of inquiries that become paid jobs on each page.',
    sections:[
      ['Can you tell what a buyer searched for?', 'A search report can show which questions brought visitors to a page. That alone can’t tell you which question a paying customer asked. Only credit a search when you can follow that visit through to the sale.'],
      ['When is it worth changing your budget?', 'Compare unique inquiries from the same dates and allow the same time to buy. If a single sale could change the winner, wait for more orders.']
    ]
  },
  {
    slug:'matching-payments', art:'dispatch', service:1,
    title:'Which job did your customer pay for?',
    intro:'One customer owes two $600 deposits. Use the invoice number to match the payment before you release either job.',
    sections:[
      ['What settles the match?', 'Match the payment reference to one open invoice and check the buyer and amount. If anything conflicts, accounting reviews it before lifting a hold. Dispatch still checks crew availability.'],
      ['What if the receipt arrives twice?', 'The balance should stay the same and the customer shouldn’t get another message. A check against the payment reference catches the same receipt even under a different file name.']
    ]
  },
  {
    slug:'before-an-agent-replies', art:'switchboard', service:0,
    title:'Can you promise Friday at nine?',
    intro:'A customer asks for Friday at nine. Check the live booking before the agent drafts a confirmation.',
    sections:[
      ['What if the time changes mid-reply?', 'If the crew moves the visit to ten, the agent pulls the old draft and shows dispatch both times. Your team can offer the new time before sending the wrong one.'],
      ['Can an agent wait too often?', 'Yes. Check a sample of replies the agent held back. Count how often customers waited for an answer you already had, alongside any wrong promises that got through.']
    ]
  },
  {
    slug:'time-saved', art:'studio', service:0,
    title:'How much time would AI give back?',
    intro:'Compare your weekly workload with the time you’d spend using AI, reviewing drafts and making corrections.',
    sections:[
      ['Which minutes count?', 'Count the time you spend on a request from first read to final reply. Include the requests you had to handle entirely yourself when calculating the average.'],
      ['How much time is usable?', 'A few minutes here and there can be hard to use. Group similar reviews into one block and see if you can finish more work with the same accuracy.']
    ]
  },
  {
    slug:'automation-cost', art:'basin', service:6,
    title:'When would automation pay for itself?',
    intro:'Estimate your break-even date using setup costs, monthly savings and the cost of software, usage and support.',
    sections:[
      ['Which bills would shrink?', 'Count each expense you could cut once, such as overtime or a subscription you can cancel. Freeing up a salaried employee’s time gives you capacity even if payroll stays the same.'],
      ['What could push the date back?', 'Include training and setup time in the initial cost. Add support, usage fees and regular maintenance to monthly costs. A quiet month will show how much the answer depends on volume.']
    ]
  },
  {
    slug:'ai-pilot', art:'pass', service:3,
    title:'Is your next team ready for AI?',
    intro:'Before adding a second team, check how the agent handles a late change, a duplicate request and a refund.',
    sections:[
      ['Which requests need a person?', 'A repeated request shouldn’t create a second order. A missing address needs clarification. A refund needs approval. See how the agent handles each before giving it live work.'],
      ['What if you need to pause?', 'Your lead needs a way to pause the agent and see every open request, including any that arrive while it’s down. That gives your team a list they can work from.']
    ]
  },
  {
    slug:'check-an-import', art:'divide', service:2,
    title:'Did every order reach your team?',
    intro:'Two files can have the same number of rows and still disagree. Match the order numbers to catch a duplicate hiding a missing shipment.',
    sections:[
      ['Which number should be unique?', 'Use the order number when each row represents one order. Add the branch if two locations reuse numbers. If each item gets a row, include the line number too.'],
      ['What else could delay a shipment?', 'A wrong date or status can hold up a shipment even when the totals match. Check a few orders against the originals. On a copy, import the same file twice to catch duplicates.']
    ]
  },
  {
    slug:'ad-cost-after-returns', art:'plotter', service:5,
    title:'What do your ads cost after returns?',
    intro:'Divide ad spend by the orders customers kept. Compare that cost across campaigns before moving your budget.',
    sections:[
      ['How do refunds affect the comparison?', 'Match refunds to the original order and campaign. Wait for the same return period across campaigns. Count only full returns here and track partial refunds separately.'],
      ['Which orders actually make you money?', 'Subtract refunds, product costs, shipping and return handling as well as ads. Keep orders with no known source separate so you don’t give the wrong campaign credit.']
    ]
  }
] as const;
