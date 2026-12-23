import {notes} from './services';
import {studies} from './studies';
export const newCases = [
  {
    "slug": "customer-feedback",
    "title": "Which problem should you fix first?",
    "intro": "Eight messages about billing. Five about sign-in. Group the conversations by customer and the priority changes.",
    "shot": "signal"
  },
  {
    "slug": "owner-change",
    "title": "Who has the noon callback?",
    "intro": "A customer asked for a price by noon. The account moved to a new rep. The reminder stayed behind.",
    "shot": "switchboard"
  },
  {
    "slug": "project-approvals",
    "title": "Which version got the green light?",
    "intro": "The customer added a second location after sign-off. Which part of the project can your team start?",
    "shot": "studio"
  },
  {
    "slug": "team-reporting",
    "title": "Which team is behind that number?",
    "intro": "A manager asks AI for this week’s bookings. The total includes another branch. Here’s how to spot the mistake.",
    "shot": "plotter"
  }
] as const;
export const newNotes = [
  {
    "slug": "gtm-leak",
    "title": "Where do qualified leads stall?",
    "intro": "Before you buy more traffic, count how many qualified leads reached a rep, got a reply and booked a meeting.",
    "art": "signal",
    "label": "Go-to-market strategy",
    "sections": [
      [
        "How do I find a gap in my sales process?",
        "Start with one source and a fixed qualification rule. Count each buyer once and give each the same time to respond. In this group, 12 of 36 assigned leads have no personal reply on record. Another 12 got a reply and didn’t book. Those two groups need different help."
      ],
      [
        "What should I fix first?",
        "Check the inbox against the CRM. If reps replied outside the CRM, fix the missing activity log. If they didn’t reply, check workload, assignments and time off. Give every unassigned lead a backup owner."
      ],
      [
        "Did the fix bring in business?",
        "Follow the next group through the same seven days. Compare replies and meetings first. After a full sales cycle, compare paid sales per qualified lead and the cost of serving each sale."
      ]
    ]
  },
  {
    "slug": "crm-cleanup",
    "title": "Can you clean up a CRM without losing history?",
    "intro": "Keep a copy of the original records and their links. Try a small set of merges on a copy first, then check every open deal, task and contact preference.",
    "art": "archive",
    "label": "CRM cleanup",
    "sections": [
      [
        "Which CRM records are safe to merge?",
        "Look for a stable customer ID shared by the systems you trust. A matching company name or email is a reason to investigate. When the identity is uncertain, leave the records separate and flag the pair."
      ],
      [
        "What do I keep before a cleanup?",
        "Save the original IDs, owners, activity history, preferences and links to deals and tasks. Test restoring a sample. A spreadsheet of contact names alone can’t tell you which person owned an open renewal."
      ],
      [
        "How do I know the cleanup worked?",
        "Compare each original ID with the record that replaced it. Check open deal values, owners, future reminders and opt-outs. Keep automated outreach paused until every difference has an explanation."
      ]
    ]
  },
  {
    "slug": "call-insights",
    "title": "Did the rep keep the promise?",
    "intro": "Score the conversation and the follow-through separately. A rep can set a clear deadline on a call while the CRM schedules the reminder a day late.",
    "art": "switchboard",
    "label": "Call scoring and coaching",
    "sections": [
      [
        "What belongs on a call scorecard?",
        "Choose an observable behavior. For a quote request, look for what the rep offered, who owns the next step and when it’s due. Attach the exact words to each judgment so a coach can check them quickly."
      ],
      [
        "When should a call stay unscored?",
        "Use only approved calls. If the speaker is unclear or the recording cuts out, send the clip to a reviewer. Missing evidence shouldn’t count against the rep."
      ],
      [
        "What should a manager do with the score?",
        "Have two reviewers score the same calls independently. Tighten the rule where they disagree. Pick one behavior to coach, then compare it on a later group of similar calls. Check actual delivery separately."
      ]
    ]
  }
] as const;
export const allNotes = [...newNotes,...notes];
export const allCases = [...newCases,...studies];
export const extraReading = {
  "ai-pilot": [
    "Can a second team use the same rules?",
    "A branch that offers Saturday visits can confirm a weekend slot. A weekday-only branch must decline the same request. Run both through the agent before opening either calendar.",
    "case-studies/team-reporting",
    "See how answers differ by team"
  ],
  "ad-cost-after-returns": [
    "Can the cheaper campaign cost more?",
    "Say one campaign costs $20 per order and half the orders come back. That leaves $40 in ads for each order kept. A $30 campaign with no returns now costs less per kept order. Compare both over the same return window.",
    "field-notes/gtm-leak",
    "Trace the sales process"
  ],
  "company-memory": [
    "What happens when someone changes teams?",
    "Move a test rep from one branch to another. Open a saved answer from the old branch, try its source link and ask the same question again. Check that all three reflect the new role.",
    "case-studies/team-reporting",
    "Compare two manager views"
  ],
  "automation-cost": [
    "How much room do you have for overruns?",
    "Suppose setup costs $1,500. At $300 a month in net savings you recover it in five months. An extra $100 a month in support reduces the savings to $200 and pushes payback into month eight.",
    "pricing/#support",
    "Compare monthly support"
  ],
  "before-an-agent-replies": [
    "Does a delivered reply close the job?",
    "A dispatcher might promise to confirm a time after checking with the crew. That reply reached the customer, but the promised call is still due. Keep the deadline with the person making the check.",
    "case-studies/owner-change",
    "Follow a callback between reps"
  ],
  "check-an-import": [
    "What can matching totals hide?",
    "Your source lists orders 101, 102 and 103. Dispatch sees 101, 102 and 102. Both lists have three rows. Check whether 102 shipped before trying again, then recover the missing 103.",
    "field-notes/crm-cleanup",
    "Clean up a CRM"
  ],
  "choosing-a-first-project": [
    "What would a useful first week look like?",
    "Pick one inbox and have the agent prepare drafts alongside the normal replies. At the end of the week, sort the edits into missing facts, unclear requests and tone. Fix the most common source of rework first.",
    "field-notes/ai-pilot",
    "Decide when to expand"
  ],
  "matching-payments": [
    "What if the customer paid two bills at once?",
    "A $900 deposit might cover a $600 balance and a $300 invoice. It might also pay a different $900 invoice. Ask finance to check the payment reference and customer account before updating balances.",
    "case-studies/project-approvals",
    "Track an approval"
  ],
  "search-to-customer": [
    "What if one buyer fills out two forms?",
    "Keep both visits in the history and count the sale once. Choose one rule for assigning the sale to a page, then see if giving credit to the first visit instead of the last changes your decision.",
    "field-notes/gtm-leak",
    "Find stalled leads"
  ],
  "time-saved": [
    "What happens on a hard request?",
    "Suppose nine drafts save five minutes each and one bad draft takes 20 extra minutes to fix. The team gets 25 minutes back across ten requests. Keep difficult requests in your sample.",
    "field-notes/choosing-a-first-project",
    "Choose a first project"
  ]
} as const;
