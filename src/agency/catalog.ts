export const servicePages = {
  "ai-agents": {
    "slug": "ai-agents",
    "name": "AI teammates",
    "title": "Put the busywork in good hands.",
    "description": "Your AI agent reads requests, checks records and drafts replies in the tools you already use. You decide what it can handle on its own.",
    "shot": "switchboard",
    "second": "What did I promise on that call?",
    "rows": [
      [
        "Face the inbox once.",
        "See which requests need you, what’s already resolved and which replies are ready for a quick read.",
        "crm"
      ],
      [
        "Hand off a whole task.",
        "Turn meeting notes into assigned work. Carry the owner, deadline and supporting details into your project tools.",
        "systems-integration"
      ],
      [
        "Keep a person in the loop.",
        "Set approval rules for refunds, commitments and customer messages. A missing source puts the task on hold.",
        "managed-automation"
      ]
    ],
    "note": "before-an-agent-replies",
    "meta": "AI teammates and custom agents | Dudley Development",
    "answer": "A revised quote by Friday. Your agent pulls the deadline from your notes, adds a reminder and drafts the follow-up. You check the price before you send it."
  },
  "company-knowledge": {
    "slug": "company-knowledge",
    "name": "Company knowledge",
    "title": "Give your team a company brain.",
    "description": "Give your team one place to ask about policies, projects and past decisions. Each answer links to the source and respects the reader’s access.",
    "shot": "archive",
    "second": "Can I take this return after 30 days?",
    "rows": [
      [
        "Bring new hires up to speed.",
        "Give each role a place to ask about past decisions, procedures and people. Answers point to the original documents.",
        "ai-agents"
      ],
      [
        "Carry knowledge across teams.",
        "Turn a useful personal note into a shared answer. Approve the wording and audience before it enters the company library.",
        "custom-software"
      ],
      [
        "Know when an answer expires.",
        "Assign a reviewer to sensitive guidance. Retire old versions and send conflicting sources back for review.",
        "managed-automation"
      ]
    ],
    "note": "company-memory",
    "meta": "Company brain and AI knowledge management | Dudley Development",
    "answer": "Your new hire sees the exception in the returns policy and the name of the manager who can approve it. The manager’s private notes stay private."
  },
  "systems-integration": {
    "slug": "systems-integration",
    "name": "Systems integration",
    "title": "Make one update count everywhere.",
    "description": "Update a record once. We connect your CRM, finance tools, spreadsheets and older systems so the change reaches everyone who needs it.",
    "shot": "basin",
    "second": "What happens when two systems disagree?",
    "rows": [
      [
        "Connect old and new.",
        "Connect scheduled exports and older databases to newer apps. Start with the fields your team needs.",
        "custom-software"
      ],
      [
        "Settle conflicting records.",
        "Decide which system owns each detail. When two records look alike, route the match to someone who can tell them apart.",
        "crm"
      ],
      [
        "Recover the missing work.",
        "Compare what left one system with what reached the next. Retry just the missed items and check for duplicates.",
        "managed-automation"
      ]
    ],
    "note": "check-an-import",
    "meta": "Systems integration | Dudley Development",
    "answer": "If the warehouse has already shipped the order, the new address can’t simply overwrite the old one. Dispatch gets the tracking number and a request to check with the carrier."
  },
  "custom-software": {
    "slug": "custom-software",
    "name": "Custom software",
    "title": "Build what your team wishes existed.",
    "description": "Give clients a portal, replace a spreadsheet that runs your business or launch a product of your own. We design, build and maintain it.",
    "shot": "studio",
    "second": "What could you stop tracking by hand?",
    "rows": [
      [
        "Put customers in control.",
        "Let clients check progress, share files and sign off on work. Give each customer access to their own records.",
        "company-knowledge"
      ],
      [
        "Run the day from one place.",
        "Bring assignments, approvals and exceptions into a custom workspace. Connect it to the tools your team already knows.",
        "systems-integration"
      ],
      [
        "Launch a product you can grow.",
        "Take an idea from a working prototype through launch. See which features people use and where they leave.",
        "growth-analysis"
      ]
    ],
    "note": "automation-cost",
    "meta": "Custom software | Dudley Development",
    "answer": "When a client requests a change, your portal shows which version they signed, who needs to review the change and which jobs are waiting on it."
  },
  "growth-analysis": {
    "slug": "growth-analysis",
    "name": "Growth analysis",
    "title": "See where your next customer comes from.",
    "description": "Trace ad spend, search traffic and referrals through to paying customers. We show you where buyers drop off, what they were looking for and where to invest next.",
    "shot": "signal",
    "second": "Which ad brought buyers back?",
    "rows": [
      [
        "Get found for the right questions.",
        "Compare the questions buyers ask in sales calls with your website. Close gaps in search and AI answers with clear, useful pages.",
        "call-coaching"
      ],
      [
        "See what a sale really costs.",
        "Connect ad spend to qualified opportunities, paid orders, refunds and repeat purchases. Compare channels over the same period.",
        "report-reconciliation"
      ],
      [
        "Improve the next campaign.",
        "Choose one audience and offer. Agree on the outcome before changing your budget, then check the result against a baseline.",
        "go-to-market"
      ]
    ],
    "note": "ad-cost-after-returns",
    "meta": "Growth analysis | Dudley Development",
    "answer": "The cheaper ad brought more first orders. The other brought repeat buyers who kept their purchases. You can compare earnings after refunds before you renew either campaign."
  },
  "report-reconciliation": {
    "slug": "report-reconciliation",
    "name": "Data and reporting",
    "title": "Spot a change. Know what drove it.",
    "description": "Bring sales, operations and finance into one view. Get dashboards, forecasts and alerts that explain what changed, down to the records behind each number.",
    "shot": "plotter",
    "second": "Why did sales go up while profit fell?",
    "rows": [
      [
        "Trust the totals.",
        "Give a sale, a renewal or a cancellation one definition across reports. Tie each figure to its source and flag any difference.",
        "systems-integration"
      ],
      [
        "Plan for what’s ahead.",
        "Compare demand with staffing or test how a change in price would affect margin. See the assumptions beside each projection.",
        "custom-software"
      ],
      [
        "Know when to step in.",
        "Get a brief in the tools you use when a number moves outside its usual range, with a list of the records worth checking.",
        "ai-agents"
      ]
    ],
    "note": "matching-payments",
    "meta": "Data and reporting | Dudley Development",
    "answer": "The monthly report traces the drop to rush orders that went out in two shipments. You can check the extra freight charges before changing prices."
  },
  "managed-automation": {
    "slug": "managed-automation",
    "name": "Launch and support",
    "title": "Keep your systems working as you grow.",
    "description": "We launch and maintain your agents, software and connections. Pick the coverage you need, from business-day checks to ongoing improvements as your tools and team change.",
    "shot": "dispatch",
    "second": "What happened to last night’s orders?",
    "rows": [
      [
        "Launch without losing a day.",
        "Check real tasks alongside the existing process. Keep a way back and give your team a clear plan if a connection fails.",
        "systems-integration"
      ],
      [
        "Get a heads-up when work stops.",
        "With monitoring, we check each business day and tell the right person when a run failed or never started.",
        "pricing/#support"
      ],
      [
        "Keep improving after launch.",
        "Choose upkeep for small fixes and tests, or managed service for a monthly review and time to improve the system.",
        "pricing/#support"
      ]
    ],
    "note": "check-an-import",
    "meta": "Launch, monitoring and ongoing support | Dudley Development",
    "answer": "If a transfer stops halfway, the monitor compares both systems. It retries the missing orders and flags anything still waiting before the next dispatch."
  },
  "go-to-market": {
    "slug": "go-to-market",
    "name": "Go-To-Market",
    "title": "Find the right buyers. Keep deals moving.",
    "description": "We compare who buys, what you earn and how much time it takes to win each sale. You get a plan for reaching the right buyers and a way to see where deals stall.",
    "shot": "basin",
    "second": "Who gets the next sales call?",
    "rows": [
      [
        "Decide who to reach first.",
        "We compare wins, losses and delivery costs by customer group. If you’re entering a market, we start with what buyers already pay to solve and where they look for help.",
        "growth-analysis"
      ],
      [
        "Give reps a reason to call.",
        "We turn questions and objections from sales conversations into a clear offer, a short opening message and a way to spot a good fit.",
        "call-coaching"
      ],
      [
        "Keep deals moving.",
        "Give every inquiry an owner, a deadline and a backup. When a deal closes, the next team sees what you promised and when the customer expects it.",
        "crm"
      ],
      [
        "See where revenue slips away.",
        "Trace each source through meetings, proposals, paid work and renewals. We build a 30-day sales plan around the biggest gap and track what changes.",
        "report-reconciliation"
      ]
    ],
    "note": "gtm-leak",
    "meta": "Go-To-Market consulting and revenue operations | Dudley Development",
    "answer": "A large contract can take months to win. Compare profit per hour of selling time across accounts, then give reps a shortlist of buyers like the ones that paid off."
  },
  "crm": {
    "slug": "crm",
    "name": "CRM",
    "title": "Give every customer a clear next step.",
    "description": "We set up and manage your CRM so every rep can see who’s waiting, what they promised and when to follow up. Keep HubSpot, switch platforms or start fresh.",
    "shot": "studio",
    "second": "Who’s calling the new customer?",
    "rows": [
      [
        "Keep the history when you switch.",
        "We map contacts, companies, deals and notes before moving a record. We check totals, ownership, contact preferences and possible duplicates before the switch.",
        "systems-integration"
      ],
      [
        "Get inquiries to the right rep.",
        "Route leads by territory or availability. When a rep moves on, transfer open tasks with the last conversation and original deadline attached.",
        "ai-agents"
      ],
      [
        "See which deals need attention.",
        "Give reps a daily list of follow-ups and managers a view of stalled deals and slipping close dates. Trace each total back to the deals behind it.",
        "report-reconciliation"
      ],
      [
        "Hand off routine upkeep.",
        "We check imports, fix failed automations and update dashboards as your process changes. In HubSpot, that includes lifecycle stages, record associations and workflow enrollment rules.",
        "managed-automation"
      ]
    ],
    "note": "crm-cleanup",
    "meta": "CRM setup, migration and management | Dudley Development",
    "answer": "As soon as a proposal is signed, your CRM closes the sales reminders, assigns the account and puts the kickoff call on the right person’s list."
  },
  "call-coaching": {
    "slug": "call-coaching",
    "name": "Call Insights",
    "title": "Coach the part of the call that matters.",
    "description": "Coach reps without listening to hours of calls. We turn approved recordings into scorecards, follow-ups and links to the moments worth hearing.",
    "shot": "switchboard",
    "second": "What did the rep promise?",
    "rows": [
      [
        "Show reps what to try next.",
        "Score the skills you care about, from asking a good question to agreeing on a deadline. A manager can check the exact exchange, correct the score and suggest one change.",
        "go-to-market"
      ],
      [
        "Keep the promises you make.",
        "Compare commitments with the next task in your CRM. Flag a missing owner or a deadline that doesn’t match what the customer heard.",
        "crm"
      ],
      [
        "Find the questions that keep coming up.",
        "Group objections, feature requests and unclear terms across sales and support calls. Use the patterns to improve training, product pages and answers for customers.",
        "company-knowledge"
      ]
    ],
    "note": "call-insights",
    "meta": "Call Insights, coaching and scoring | Dudley Development",
    "answer": "The rep promised a quote by three. The CRM says tomorrow. Your manager sees the mismatch with a link to the exact moment on the call."
  }
} as const;
export const sectorPages = {
  "professional-services": {
    "slug": "professional-services",
    "name": "Professional services",
    "title": "Keep client work profitable.",
    "description": "Give your team the full picture before a client call. Bring proposals, time entries, project changes and invoices together so extra work gets priced before it starts.",
    "shot": "archive",
    "second": "Is another revision included?",
    "rows": [
      [
        "Pick the right projects.",
        "Compare signed fees with time spent delivering each engagement. See which types of work bring clients back at a healthy margin.",
        "go-to-market"
      ],
      [
        "Stop rebuilding proposals.",
        "Find the latest approved language, pull in relevant work and flag terms that need a partner’s review.",
        "company-knowledge"
      ],
      [
        "Give clients one place for sign-off.",
        "Keep revisions, decisions and deadlines together. Clients see the latest version and your team keeps a record of approvals.",
        "custom-software"
      ],
      [
        "Catch unbilled hours.",
        "Match time entries and approved changes to invoices. Send unmatched work to the project lead before billing closes.",
        "report-reconciliation"
      ]
    ],
    "note": "time-saved",
    "meta": "AI and software for professional services | Dudley Development",
    "answer": "The contract covers two rounds, and the client has used both. You see the signed terms and the last two approvals before you price a third round."
  },
  "construction-and-trades": {
    "slug": "construction-and-trades",
    "name": "Construction and trades",
    "title": "Keep the crew moving.",
    "description": "Give the crew the latest plans and the office a live view of the job. Your estimates, change orders and schedules stay together.",
    "shot": "divide",
    "second": "Did the crew get the change?",
    "rows": [
      [
        "Follow up on open estimates.",
        "Give each request an owner. Check for a signed agreement or a recent reply before reminding anyone to call.",
        "crm"
      ],
      [
        "Catch a change before loading.",
        "Bring the latest approved specifications into the job packet and compare them with purchase orders and packing lists.",
        "systems-integration"
      ],
      [
        "Close the job from the field.",
        "Let crews submit photos, materials and sign-off from a phone. Show the office what’s missing before invoicing.",
        "custom-software"
      ],
      [
        "Price the next job better.",
        "Compare estimated labor, parts and travel with actual costs by job type. Find where return trips eat into margin.",
        "report-reconciliation"
      ]
    ],
    "note": "before-an-agent-replies",
    "meta": "AI and software for construction and trades | Dudley Development",
    "answer": "The customer changed the door swing. The approved change reaches the packing list while the truck is still at the shop, saving a second trip."
  },
  "retail-and-ecommerce": {
    "slug": "retail-and-ecommerce",
    "name": "Retail and e-commerce",
    "title": "Give shoppers a straight answer.",
    "description": "Bring store, warehouse and carrier updates together. Your support team can explain a delay, check a return or find the right replacement while the shopper is still there.",
    "shot": "switchboard",
    "second": "Can I still change the address?",
    "rows": [
      [
        "Find customers who come back.",
        "Compare campaigns using paid orders, refunds and repeat purchases. See where an attractive first sale hides a costly return.",
        "growth-analysis"
      ],
      [
        "Keep stock counts in step.",
        "Connect online and store orders to inventory. Account for reservations and flag conflicting counts before offering a pickup.",
        "systems-integration"
      ],
      [
        "Answer returns consistently.",
        "Give staff the policy that applies to the item, purchase date and channel. Send exceptions to the right manager.",
        "company-knowledge"
      ],
      [
        "Spot orders stuck in transit.",
        "Check for missing fulfillment updates each business day. Route orders without a carrier scan to the person who can investigate.",
        "managed-automation"
      ]
    ],
    "note": "ad-cost-after-returns",
    "meta": "AI and software for retail and e-commerce | Dudley Development",
    "answer": "The label is printed, but the carrier hasn’t picked up the package. Your support rep can ask the warehouse to hold it and confirm the new address with the shopper."
  },
  "manufacturing-and-distribution": {
    "slug": "manufacturing-and-distribution",
    "name": "Manufacturing and distribution",
    "title": "Promise a date you can deliver.",
    "description": "Quote a ship date you can keep. Connect orders, available stock and supplier updates so sales and the warehouse work from the same numbers.",
    "shot": "dispatch",
    "second": "Can the whole order ship Friday?",
    "rows": [
      [
        "Spend time on live quotes.",
        "Group revisions and match them to orders. Give reps a list of unanswered requests that still need a conversation.",
        "crm"
      ],
      [
        "Know what a supplier owes you.",
        "Read supplier replies against the requested parts and dates. Draft a question about missing quantities or vague delivery times.",
        "ai-agents"
      ],
      [
        "Keep older systems in the loop.",
        "Connect scheduled exports from your inventory system to sales and fulfillment. Flag a missing file before anyone relies on stale stock.",
        "systems-integration"
      ],
      [
        "See which orders pay off.",
        "Bring together selling price, product cost, freight and credits. Show the margin by product line, account and branch.",
        "report-reconciliation"
      ]
    ],
    "note": "check-an-import",
    "meta": "AI and software for manufacturing and distribution | Dudley Development",
    "answer": "The warehouse has 80 parts. Another job has a claim on 30. Your rep can offer the first 50 now and check the next shipment before promising the rest."
  },
  "software-and-technology": {
    "slug": "software-and-technology",
    "name": "Software and technology",
    "title": "Find where customers get stuck.",
    "description": "Connect product usage, support and billing. See where an account stalled, give the right person a way to help and carry that context into renewal.",
    "shot": "signal",
    "second": "Why hasn’t the team signed in?",
    "rows": [
      [
        "See which signups become customers.",
        "Connect acquisition spend to activation, paid accounts and renewals. Compare teams that had the same time to adopt the product.",
        "growth-analysis"
      ],
      [
        "Make onboarding personal.",
        "Give your team the next unfinished setup step, the account owner and a draft based on the latest support thread.",
        "ai-agents"
      ],
      [
        "Bring context into support.",
        "Find guidance for the customer’s plan and product version. Link answers to current documentation with access based on role.",
        "company-knowledge"
      ],
      [
        "Prepare for renewal.",
        "Bring usage changes, open tickets and contract dates into your CRM. Give account owners a short list of risks to review.",
        "crm"
      ]
    ],
    "note": "search-to-customer",
    "meta": "AI and software for software and technology | Dudley Development",
    "answer": "Half the invitations expired. Your account lead gets the names and can send fresh links to just those people. Everyone who signed in skips another reminder."
  },
  "nonprofits-and-foundations": {
    "slug": "nonprofits-and-foundations",
    "name": "Nonprofits and foundations",
    "title": "Keep commitments visible across programs.",
    "description": "Keep grant terms, partner requests and deadlines together. Staff can check the source for each commitment while sensitive files stay with the right people.",
    "shot": "studio",
    "second": "Did both deadlines move?",
    "rows": [
      [
        "Make applications easier to manage.",
        "Let applicants see missing materials, due dates and submission status. Your staff keeps responsibility for eligibility and funding decisions.",
        "custom-software"
      ],
      [
        "Protect sensitive notes.",
        "Separate private reviewer notes from shared program guidance. Give staff answers linked to the current award terms.",
        "company-knowledge"
      ],
      [
        "Carry relationships across staff changes.",
        "Connect partner history, open questions and follow-up dates in one place. Reassign outstanding commitments when someone leaves.",
        "crm"
      ],
      [
        "Make board reporting repeatable.",
        "Match program counts to reporting periods and funding sources. Flag duplicate entries and changed definitions before presenting totals.",
        "report-reconciliation"
      ]
    ],
    "note": "company-memory",
    "meta": "AI and software for nonprofits and foundations | Dudley Development",
    "answer": "The grant amendment moves the progress report to July. The financial report is still due in June. Both teams see their own date with a link to the signed terms."
  }
} as const;
