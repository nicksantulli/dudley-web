// Question pages for Table Talk: /questions/ and one page per topic.
//
// Everything these pages need lives here and in questionPageCards.mjs:
// the address, the App Store campaign name, the copy, and which cards appear.
// The card text is copied word for word from the Table Talk app by
// scripts/question-cards.mjs. Do not type or edit a question by hand.
//
// Rules for the lists:
//   - At least 30 questions per page, all real cards from the app.
//   - At most three cards per page from a paid deck, and that group says so.
//   - One campaign name per page: lowercase, starts with tt-q-, 30 characters
//     or fewer, never reused.

import { PROVIDER_TOKEN } from './campaignLinks.mjs';
import { QUESTION_CARDS } from './questionPageCards.mjs';

export const TABLE_TALK_APP_ID = '6780714565';
export const TABLE_TALK_NAME = 'Table Talk: Conversation Cards';
export const QUESTIONS_INDEX_PATH = '/questions/';
export const MIN_QUESTIONS_PER_PAGE = 30;
export const MAX_PAID_CARDS_PER_PAGE = 3;

// Card id prefixes of the five paid decks in the app.
export const PAID_DECKS = Object.freeze({
  rt: 'Road Trip',
  ht: 'Holiday Table',
  kt: 'Kids’ Table',
  pc: 'Postcards',
  fl: 'Family Lore',
});

// True today for the app on the App Store. Sources are listed in
// docs/question-pages-sources-2026-12-08.md.
export const PRICING_NOTE =
  'Table Talk is free to download for iPhone and iPad. Seven decks and four games (Would You Rather, Truth or Dare, Hot Seat and Same Page) are free. The app has ads. Paid decks and a one-time purchase to remove ads are optional.';

const FROM_THE_APP = 'They are real cards from Table Talk, a free conversation card app for iPhone and iPad.';
const paidNote = (deck) => `These are the three sample cards the app shows from ${deck}, an optional paid deck.`;

const PAGE_DEFS = [
  {
    slug: 'family-dinner',
    campaign: 'tt-q-family-dinner',
    name: 'Family dinner',
    title: 'Family Dinner Conversation Starters',
    h1: 'Family dinner conversation starters',
    description: (n) => `${n} family dinner conversation starters for kids, parents and grandparents. Real cards from the Table Talk app, free to read here.`,
    intro: (n) => `${n} questions for a table with kids, parents and grandparents. ${FROM_THE_APP}`,
    howTo: 'Put one phone face-up in the middle of the table, so nobody is looking at their own. One person reads a question aloud, anyone can answer, then the phone moves to the next person. In the app, a Family Dinner round is five questions.',
    samePagePair: 'sp-016',
    related: ['kids', 'grandparents'],
    groups: [
      { heading: 'Easy ones to start with', ids: ['fd-005', 'fd-014', 'fd-019', 'fd-024', 'fd-031', 'fd-047', 'fd-049', 'fd-050', 'fd-054'] },
      { heading: 'About this family', ids: ['fd-003', 'fd-018', 'fd-026', 'fd-034', 'fd-037', 'fd-048', 'fd-052', 'fd-060', 'fd-066', 'fd-070'] },
      { heading: 'Stories worth telling', ids: ['fd-009', 'fd-017', 'fd-022', 'fd-015', 'fd-032', 'fd-039', 'fd-058', 'fd-029'] },
      { heading: 'Looking ahead', ids: ['fd-030', 'fd-046', 'fd-065', 'fd-059'] },
      { heading: 'Would you rather', ids: ['wyr-014', 'wyr-040', 'wyr-022', 'wyr-013'] },
    ],
  },
  {
    slug: 'grandparents',
    campaign: 'tt-q-grandparents',
    name: 'Grandparents and family stories',
    title: 'Questions to Ask Your Grandparents',
    h1: 'Questions to ask grandparents about their life',
    description: (n) => `${n} questions to ask grandparents and parents about their childhood, first jobs and family history. Real cards from the Table Talk app.`,
    intro: (n) => `${n} questions to ask a grandparent or a parent about growing up, work and family history. ${FROM_THE_APP}`,
    howTo: 'Pick two or three questions, not the whole list. Ask one, then stay with the story and ask what happened next. In the app you can save a question, which helps when you want to ask a parent and a grandparent the same thing.',
    samePagePair: 'sp-001',
    related: ['family-dinner', 'holiday-dinner'],
    groups: [
      { heading: 'Where they grew up', ids: ['fd-002', 'fd-036', 'fd-063', 'fd-045', 'fd-038', 'fd-040', 'fd-008', 'fd-025'] },
      { heading: 'School and first jobs', ids: ['fd-012', 'dn-003', 'wt-010', 'wt-056', 'wt-061', 'wt-008'] },
      { heading: 'Family history and traditions', ids: ['fd-033', 'fd-057', 'fd-042', 'fd-006', 'dn-017', 'dn-068', 'dn-044', 'fd-007'] },
      { heading: 'Looking back', ids: ['fd-010', 'fd-056', 'fd-028', 'dq-031', 'dq-029', 'dq-056', 'dq-009', 'dq-058', 'dq-004'] },
      { heading: 'Three from the Family Lore deck', paidDeck: 'Family Lore', ids: ['fl-001', 'fl-002', 'fl-003'] },
    ],
  },
  {
    slug: 'holiday-dinner',
    campaign: 'tt-q-holiday-dinner',
    name: 'Thanksgiving and Christmas dinner',
    title: 'Holiday Dinner Conversation Starters',
    h1: 'Thanksgiving and Christmas dinner conversation starters',
    description: (n) => `${n} Thanksgiving and Christmas dinner conversation starters about food, traditions and good news. No politics. Real cards from the Table Talk app.`,
    intro: (n) => `${n} questions for Thanksgiving, Christmas or any big family meal, and none of them are about politics. ${FROM_THE_APP}`,
    howTo: 'Read one question aloud between courses and let anyone answer. At a big table, ask one person by name so the same two people do not do all the talking. In the app, each question fills the screen, so the phone can be passed around.',
    samePagePair: 'sp-006',
    related: ['family-dinner', 'grandparents'],
    groups: [
      { heading: 'Food and the meal', ids: ['fd-061', 'dn-039', 'dn-064', 'fg-004', 'fg-059', 'lf-064', 'lf-050', 'lf-022', 'truth-009'] },
      { heading: 'Gifts and traditions', ids: ['fd-013', 'fd-041', 'dn-036', 'lf-060', 'truth-001', 'truth-029', 'truth-019'] },
      { heading: 'Things to be glad about', ids: ['fd-027', 'dn-056', 'dn-048', 'fg-034', 'dq-069', 'dq-044', 'dq-018'] },
      { heading: 'Would you rather', ids: ['wyr-064', 'wyr-078', 'wyr-071', 'wyr-044', 'wyr-008', 'wyr-068'] },
      { heading: 'Three from the Holiday Table deck', paidDeck: 'Holiday Table', ids: ['ht-001', 'ht-002', 'ht-003'] },
    ],
  },
  {
    slug: 'icebreakers',
    campaign: 'tt-q-icebreakers',
    name: 'Icebreakers for work and parties',
    title: 'Icebreakers for Work and Dinner Parties',
    h1: 'Icebreaker questions for work meetings and dinner parties',
    description: (n) => `${n} icebreaker questions for work meetings, team building and dinner parties where people just met. Real cards from the Table Talk app.`,
    intro: (n) => `${n} icebreaker questions for a work meeting, a team that already knows each other, or a dinner party where people just met. ${FROM_THE_APP}`,
    howToHeading: 'How to use these with a group',
    howTo: 'Ask one question and go around the room. Let people skip, and keep answers to a sentence or two in a meeting. In the app, the Icebreakers and Work Team decks are free, and each card fills the screen so it can be read to the room.',
    samePagePair: 'sp-010',
    related: ['first-date', 'road-trip'],
    groups: [
      { heading: 'For a work meeting', ids: ['wt-059', 'wt-026', 'wt-007', 'wt-016', 'wt-046', 'wt-050', 'wt-057', 'wt-017', 'wt-001', 'wt-035', 'wt-053', 'wt-044'] },
      { heading: 'For a dinner party where people just met', ids: ['ib-001', 'ib-002', 'ib-003', 'ib-006', 'ib-009', 'ib-010', 'ib-011', 'ib-012', 'ib-013', 'ib-015', 'ib-020', 'ib-021'] },
      { heading: 'For a team that already knows each other', ids: ['wt-011', 'wt-030', 'wt-037', 'wt-038', 'wt-042', 'wt-024', 'wt-064', 'wt-043'] },
      { heading: 'Would you rather', ids: ['wyr-037', 'wyr-042', 'wyr-032', 'wyr-079'] },
    ],
  },
  {
    slug: 'couples',
    campaign: 'tt-q-couples',
    name: 'Couples',
    title: 'Questions for Couples to Ask Each Other',
    h1: 'Questions for couples to get to know each other better',
    description: (n) => `${n} questions for couples: getting to know each other, deep questions and date night ideas. Real cards from the Table Talk app.`,
    intro: (n) => `${n} questions for couples, from light ones to deep ones. ${FROM_THE_APP}`,
    howToHeading: 'How to use these together',
    howTo: 'Take turns. One of you picks a question and you both answer it before moving on. In the app, the Date Night and Deep Questions decks are free and work offline.',
    samePagePair: 'sp-004',
    related: ['first-date', 'road-trip'],
    groups: [
      { heading: 'Getting to know each other better', ids: ['dn-011', 'dn-012', 'dn-023', 'dn-025', 'dn-042', 'dn-062', 'dn-063', 'dn-038', 'dn-066', 'dn-040'] },
      { heading: 'Deep questions', ids: ['dq-039', 'dq-012', 'dq-059', 'dq-070', 'dq-010', 'dq-015', 'dq-006', 'dq-046', 'dq-055', 'dq-067'] },
      { heading: 'Date night when you have been together a while', ids: ['dn-007', 'dn-029', 'dn-030', 'dn-033', 'dn-043', 'dn-050', 'dn-051', 'dn-054', 'dn-055', 'dn-057', 'dn-059', 'dn-065', 'dn-069', 'dn-070'] },
      { heading: 'Would you rather', ids: ['wyr-054', 'wyr-043', 'wyr-074'] },
    ],
  },
  {
    slug: 'kids',
    campaign: 'tt-q-kids',
    name: 'Kids at dinner',
    title: 'Questions to Ask Kids at Dinner',
    h1: 'Questions to ask kids at dinner',
    description: (n) => `${n} questions to ask kids at dinner about their day, animals and silly inventions. Real cards from the Table Talk app, free to read here.`,
    intro: (n) => `${n} questions kids can answer at the dinner table, about their day, animals and things they would invent. ${FROM_THE_APP}`,
    howTo: 'Let a kid pick the question and choose who answers first. Grown-ups answer too. In the app, the phone is passed around the table one question at a time, and a Family Dinner round is five questions.',
    samePagePair: 'sp-013',
    related: ['family-dinner', 'road-trip'],
    groups: [
      { heading: 'About their day', ids: ['lf-024', 'fd-055', 'fg-005', 'dn-058', 'lf-058', 'fd-035', 'fd-043', 'fd-067', 'fd-069'] },
      { heading: 'Animals and make-believe', ids: ['lf-006', 'lf-039', 'lf-051', 'lf-021', 'lf-018', 'lf-054', 'ib-004', 'ib-023', 'lf-044'] },
      { heading: 'Silly inventions', ids: ['lf-057', 'lf-037', 'lf-035', 'lf-049', 'lf-069', 'lf-041', 'lf-053', 'ib-008', 'ib-019'] },
      { heading: 'Would you rather', ids: ['wyr-002', 'wyr-011', 'wyr-021', 'wyr-031', 'wyr-050', 'wyr-026'] },
      { heading: 'Three from the Kids’ Table deck', paidDeck: 'Kids’ Table', ids: ['kt-001', 'kt-002', 'kt-003'] },
    ],
  },
  {
    slug: 'road-trip',
    campaign: 'tt-q-road-trip',
    name: 'Road trips',
    title: 'Road Trip Questions for a Long Car Ride',
    h1: 'Road trip questions for a long car ride',
    description: (n) => `${n} road trip questions for a long car ride: places, music, snacks and would you rather. Real cards from the Table Talk app.`,
    intro: (n) => `${n} questions for a long drive, for couples, friends or a car full of family. ${FROM_THE_APP}`,
    howToHeading: 'How to use these in the car',
    howTo: 'A passenger reads, everyone answers, and the driver keeps their eyes on the road. In the app, the cards and games work offline, so they keep working when the signal drops.',
    samePagePair: 'sp-007',
    related: ['couples', 'kids'],
    groups: [
      { heading: 'Places and trips', ids: ['dn-032', 'dn-037', 'dn-002', 'dn-026', 'fd-016', 'fd-053', 'fd-044', 'fd-062', 'fg-024', 'lf-005', 'lf-052', 'truth-032'] },
      { heading: 'Music for the drive', ids: ['fg-057', 'lf-010', 'lf-034', 'lf-067', 'lf-020', 'dn-021', 'truth-022'] },
      { heading: 'Snacks and stops', ids: ['ib-014', 'lf-011', 'lf-026', 'ib-018', 'ib-007'] },
      { heading: 'Would you rather, for the car', ids: ['wyr-020', 'wyr-058', 'wyr-069', 'wyr-004', 'wyr-035', 'wyr-061', 'wyr-027', 'wyr-077'] },
      { heading: 'Three from the Road Trip deck', paidDeck: 'Road Trip', ids: ['rt-001', 'rt-002', 'rt-003'] },
    ],
  },
  {
    slug: 'first-date',
    campaign: 'tt-q-first-date',
    name: 'First dates',
    title: 'Fun First Date Questions',
    h1: 'Fun first date questions',
    description: (n) => `${n} fun first date questions that ask for a story, not a job interview, plus a few would you rather picks. Real cards from the Table Talk app.`,
    intro: (n) => `${n} first date questions that ask for a story or a preference, not a job interview. ${FROM_THE_APP}`,
    howToHeading: 'How to use these on a date',
    howTo: 'Do not read these off your phone like an interview. Pick two or three you would enjoy answering yourself, ask one, and follow the story. If you both want a game, Would You Rather is free in the app.',
    samePagePair: 'sp-025',
    related: ['couples', 'icebreakers'],
    groups: [
      { heading: 'Easy openers', ids: ['dn-001', 'dn-010', 'dn-034', 'dn-046', 'dn-006', 'dn-014', 'dn-028', 'dn-031', 'dn-060', 'dn-052'] },
      { heading: 'Questions that get a story', ids: ['dn-009', 'dn-015', 'dn-018', 'dn-019', 'dn-004', 'dn-022', 'dn-045', 'dn-047', 'dn-049', 'dn-008'] },
      { heading: 'Fun ones', ids: ['dn-013', 'dn-016', 'lf-001', 'lf-002', 'lf-003', 'lf-016', 'lf-019', 'lf-025', 'lf-043', 'lf-029'] },
      { heading: 'Would you rather', ids: ['wyr-005', 'wyr-016', 'wyr-046', 'wyr-067', 'wyr-033'] },
    ],
  },
];

const deckPrefix = (id) => id.slice(0, id.lastIndexOf('-'));
export const isPaidCard = (id) => Object.hasOwn(PAID_DECKS, deckPrefix(id));

// A Would You Rather card is two options. It is written out the way the
// site's own Would You Rather page shares a round: "A or B?".
function cardText(id) {
  const card = QUESTION_CARDS[id];
  if (!card) throw new Error(`Question page card ${id} is not in questionPageCards.mjs`);
  return Array.isArray(card) ? `${card[0]} or ${card[1]}?` : card;
}

function resolvePage(def) {
  let position = 0;
  const groups = def.groups.map((group) => ({
    heading: group.heading,
    note: group.paidDeck ? paidNote(group.paidDeck) : null,
    start: position + 1,
    questions: group.ids.map((id) => ({ id, text: cardText(id), position: ++position })),
  }));
  const questions = groups.flatMap((group) => group.questions);
  const count = questions.length;
  return Object.freeze({
    slug: def.slug,
    path: `${QUESTIONS_INDEX_PATH}${def.slug}/`,
    campaign: def.campaign,
    name: def.name,
    title: def.title,
    h1: def.h1,
    description: def.description(count),
    intro: def.intro(count),
    howToHeading: def.howToHeading ?? 'How to use these at the table',
    howTo: def.howTo,
    samePagePair: def.samePagePair,
    related: def.related,
    groups,
    questions,
    count,
  });
}

export const QUESTION_PAGES = Object.freeze(PAGE_DEFS.map(resolvePage));

export function questionPage(slug) {
  const page = QUESTION_PAGES.find((row) => row.slug === slug);
  if (!page) throw new Error(`No question page named ${slug}`);
  return page;
}

// Apple campaign link for one question page.
export function questionPageStoreUrl(page) {
  return `https://apps.apple.com/app/apple-store/id${TABLE_TALK_APP_ID}?pt=${PROVIDER_TOKEN}&ct=${page.campaign}&mt=8`;
}

// Lets the built-output tests treat these campaign names like rows of the main
// registry in campaignLinks.mjs: one name, one app, one page.
export function questionPageTokenDefinition(ct) {
  const page = QUESTION_PAGES.find((row) => row.campaign === ct);
  return page ? { kind: 'static', ct, appId: TABLE_TALK_APP_ID, path: page.path, channel: 'web', ppid: null } : null;
}
