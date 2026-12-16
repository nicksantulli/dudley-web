export const examples = [
  {
    slug: 'meeting-recovery',
    label: 'Missed meetings',
    title: 'Should the rep follow up?',
    service: 'HubSpot meeting follow-up',
    description:
      'See how a HubSpot follow-up agent checks the calendar, recent replies and contact preferences before suggesting a message for a missed meeting.',
    lead: 'HubSpot says a customer missed the 10 a.m. call. Change what happened next to see what the rep should do.',
    context:
      'The host marked the meeting missed. The owner is assigned and the customer permits email.',
    field: 'Latest activity',
    choices: [
      {
        name: 'Rebooked',
        source: 'Calendar · 10:17 a.m.',
        proof: 'Same customer, same meeting, now booked for Friday.',
        action: 'Keep the new booking.',
        detail:
          'Close the reminder. Asking the customer to book again would make extra work for both sides.',
      },
      {
        name: 'No reply',
        source: 'Calendar and inbox · 12:30 p.m.',
        proof: 'Both checked. No new booking, reply or follow-up task.',
        action: 'Give the rep a draft.',
        detail:
          '“Sorry we missed each other this morning. Would another time this week work better?” The rep checks the thread before sending.',
      },
      {
        name: 'Stopped email',
        source: 'Contact preferences · 10:23 a.m.',
        proof: 'The customer has opted out since the missed call.',
        action: 'Remove the suggestion.',
        detail:
          'The new preference overrides the earlier one. Even a draft waiting for review should disappear.',
      },
      {
        name: 'Sync delay',
        source: 'Calendar · last checked at 9:12 a.m.',
        proof: 'The calendar has not refreshed since before the call.',
        action: 'Wait for the calendar.',
        detail:
          'A booking might already exist. Recheck the original record before asking the rep to do anything.',
      },
    ],
    answer:
      'A missed meeting alone is a poor reason to send email. We check the contact, attendance, replacement bookings, replies and permission at the point of review.',
    measure:
      'Count meetings actually held per original booking over the next 14 days. Exclude duplicate calendar updates. Compare with ordinary follow-up and record unwanted suggestions.',
  },
  {
    slug: 'reporting',
    label: 'Reporting',
    title: 'What did we collect?',
    service: 'Financial report reconciliation',
    description:
      'Trace a sample monthly report to its invoices, payments and refunds. See how a reporting agent handles missing evidence without inventing a total.',
    lead: 'The June invoice total is $12,000. What should go in the cash report? Change the payment record and check the arithmetic.',
    context:
      'June bank activity already shows $8,000 received and a $500 refund. One more invoice for $4,000 needs checking.',
    field: 'Final payment',
    choices: [
      {
        name: 'Cleared in July',
        source: 'Bank statement · July 2',
        proof: 'The last $4,000 arrived after the June cutoff.',
        action: '$7,500 in June.',
        detail:
          '$8,000 received less $500 refunded. The remaining $4,000 belongs in July even though the invoice was issued in June.',
      },
      {
        name: 'Cleared in June',
        source: 'Bank statement · June 30',
        proof: 'The last $4,000 cleared before the period closed.',
        action: '$11,500 in June.',
        detail:
          '$8,000 plus $4,000, less the $500 refund. The reviewer can trace each amount back to a payment.',
      },
      {
        name: 'Record missing',
        source: 'Bank statement · incomplete',
        proof:
          'The final days of June are missing. The invoice shows a due date only.',
        action: 'Leave the total open.',
        detail:
          'Ask accounting for the missing statement. $7,500 is supported so far. Publishing it as the full month would turn an unknown into a claim.',
      },
    ],
    answer:
      'The reporting date depends on the question. A cash report follows actual receipts and refunds. We match the records, calculate totals in code and use AI to explain exceptions in plain language.',
    measure:
      'Time the complete report, including review. Track corrections after publication and count the figures a colleague can reproduce independently.',
  },
  {
    slug: 'project-handoffs',
    label: 'Project handoffs',
    title: 'Which date should the team use?',
    service: 'Sales to delivery handoffs',
    description:
      'Compare a signed scope with a project board. See when a handoff agent flags changed dates, leaves a match alone or asks a person to resolve a conflict.',
    lead: 'Sales promised a start date. Delivery has September 8 on the board. Change the latest agreement to see what the project owner gets.',
    context:
      'A signed order originally set September 8 as the start date. There is one matching project.',
    field: 'Latest agreement',
    choices: [
      {
        name: 'Signed change',
        source: 'Signed revision 2 · August 26',
        proof: 'The buyer approved a new start date of September 15.',
        action: 'Flag September 15.',
        detail:
          'Show the project lead the signed change beside the September 8 board entry. Ask them to confirm staffing before updating the date.',
      },
      {
        name: 'Unsigned change',
        source: 'Draft revision 2 · August 26',
        proof: 'The new date appears only in a proposed amendment.',
        action: 'Ask sales to confirm.',
        detail:
          'Keep the signed date on the board. The owner can resolve the open amendment before anyone reschedules the team.',
      },
      {
        name: 'No change',
        source: 'Signed revision 2 · August 26',
        proof: 'The revised scope still specifies September 8.',
        action: 'Leave the board alone.',
        detail:
          'The approved date matches the board. There is no date conflict for a project lead to review.',
      },
    ],
    answer:
      'We compare approved terms with the corresponding project record. A signed change can trigger one review task. An ambiguous match or an unsigned revision needs a person.',
    measure:
      'Count handoffs corrected before work starts, duplicate tasks and how long it takes the delivery owner to resolve a conflict.',
  },
];
