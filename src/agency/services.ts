import {servicePages as catalog} from './catalog';
export const sales = [catalog['crm-revenue-operations'], catalog.crm, catalog['go-to-market'], catalog['call-coaching'], catalog.hubspot] as const;
export const services = [catalog['ai-agents'], catalog['systems-integration'], catalog['report-reconciliation'], catalog['managed-automation'], catalog['company-knowledge'], catalog['growth-analysis'], catalog['custom-software'], ...sales] as const;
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
