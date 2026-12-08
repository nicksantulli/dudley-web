// Table Talk comparison pages: the copy, the checked facts and the campaign names.
//
// One entry per other product. Every statement about another product is recorded
// with its source in docs/compare-claims-2026-12-08.md. Change a fact here only
// after re-reading that product's own site or store listing, then update the doc
// and CHECKED below.
//
// Campaign names for these pages are registered here, not in campaignLinks.mjs.
// The built-output tests resolve them through resolveCompareToken, so they get
// the same checks as every other App Store link on the site.

import { ALL_REGISTERED_TOKENS, CT_MAX_LENGTH, PROVIDER_TOKEN } from './campaignLinks.mjs';

export const CHECKED = Object.freeze({ iso: '2026-12-08', label: 'December 8, 2026' });

export const TABLE_TALK = Object.freeze({
  appId: '6780714565',
  name: 'Table Talk: Conversation Cards',
  shortName: 'Table Talk',
  appPage: '/apps/table-talk/',
});

// What is true of Table Talk 1.2.0, the version on the App Store on the checked date.
const TT = Object.freeze({
  format: 'App for iPhone and iPad.',
  cost: `Free to download as of ${CHECKED.label}. Seven decks and four games are free. It shows ads, and a one-time purchase removes them. Five more decks and the Featured Archive are optional one-time purchases.`,
  who: 'Friends, families, dates, work teams and people who just met.',
  play: 'Pick a deck or a game, read the card out loud and pass the phone.',
  offline: 'Yes. The built-in decks, the games and the daily question work offline.',
  account: 'None. Open the app and play.',
});

const ADS_LINE = 'You are fine with ads, or with paying once to remove them.';
const GAMES = 'Would You Rather, Truth or Dare, Hot Seat and Same Page';
const NOT_CONFIRMED = 'We could not confirm this from their official pages.';
const FREE_ANSWER = 'Table Talk is free to download for iPhone and iPad, with seven free decks and four games. It shows ads, and a one-time purchase removes them. Five more decks and the Featured Archive are optional one-time purchases.';

const rows = (other) => [
  { label: 'Format', tableTalk: TT.format, other: other.format },
  { label: 'Cost', tableTalk: TT.cost, other: other.cost },
  { label: 'Who it is for', tableTalk: TT.who, other: other.who },
  { label: 'How you play', tableTalk: TT.play, other: other.play },
  { label: 'Works offline', tableTalk: TT.offline, other: other.offline },
  { label: 'Account needed', tableTalk: TT.account, other: other.account },
];

export const COMPARISONS = Object.freeze([
  {
    slug: 'tabletopics',
    ct: 'tt-cmp-tabletopics',
    other: {
      name: 'TableTopics',
      url: 'https://tabletopics.com/',
      linkLead: 'See the decks and current pricing on the',
      linkLabel: 'TableTopics site',
    },
    title: 'Table Talk vs TableTopics compared',
    description: 'TableTopics is printed question cards you buy by the deck. Table Talk is a free iPhone and iPad app with seven free decks and four games. Checked facts.',
    h1: 'Table Talk and TableTopics: how they compare',
    crumb: 'Table Talk and TableTopics',
    hubLine: 'Printed question cards you buy by the deck, next to a free app.',
    answer: 'TableTopics is a line of printed question cards you buy by the deck, so nobody needs a phone at the table. It also has its own app with some free questions. Table Talk is a free app for iPhone and iPad with seven free decks and four games on one phone. Pick TableTopics for a phone-free table or a gift, and Table Talk for free decks and games on one phone.',
    rows: rows({
      format: 'Printed question cards. The tabletop sets come in a cube that holds the cards. TableTopics also has its own app.',
      cost: `You buy each deck. Their app is free to download as of ${CHECKED.label}, with more than 50 free questions and more sold as in-app purchases. See their site for current pricing.`,
      who: 'Friends, family, kids and workmates. Their site lists 40 decks, with editions for families, couples and dinner parties.',
      play: 'The cards are questions that start a conversation. Their FAQ says there are no rules.',
      offline: 'Yes for the printed cards. They call their tabletop sets device-free. We could not confirm this for their app.',
      account: 'None to use the printed cards. We could not confirm this for their app.',
    }),
    pickOther: [
      'You want no phones at the table. They describe their tabletop sets as device-free.',
      'You want something to keep on the table or give as a gift. Their site has a gift guide.',
      'You want a deck made for one occasion. Their site lists 40 decks.',
    ],
    pickTableTalk: [
      'You want to start tonight without buying anything. Seven decks and four games are free.',
      `You want games as well as questions: ${GAMES}.`,
      'You want it on the iPhone or iPad you already have with you.',
      ADS_LINE,
    ],
    faq: [
      {
        q: 'Is there a free alternative to TableTopics?',
        a: 'Table Talk is free to download for iPhone and iPad and includes seven free decks and four games. It shows ads, and a one-time purchase removes them. TableTopics also has its own app, with more than 50 free questions and more sold as in-app purchases.',
      },
      {
        q: 'Is Table Talk made by TableTopics?',
        a: 'No. Table Talk: Conversation Cards is made by Dudley Development. TableTopics is a separate product from another company, and the two are not affiliated.',
      },
      {
        q: 'Which is better for a dinner with no phones?',
        a: 'TableTopics. Its printed cards need no device, so nobody has to pick up a phone. Table Talk works from one phone or iPad that you pass around the table.',
      },
      {
        q: 'Does Table Talk work without Wi-Fi?',
        a: 'Yes. The built-in decks, the four games and the daily question work offline. Purchases and optional video ads need a connection.',
      },
      {
        q: 'Do I need an account to use Table Talk?',
        a: 'No. Open the app and play. There is no sign-up.',
      },
    ],
  },
  {
    slug: 'were-not-really-strangers',
    ct: 'tt-cmp-wnrs',
    other: {
      name: "We're Not Really Strangers",
      url: 'https://www.werenotreallystrangers.com/',
      linkLead: 'See the editions and current pricing on the',
      linkLabel: "We're Not Really Strangers site",
    },
    title: "Table Talk & We're Not Really Strangers",
    description: "We're Not Really Strangers is a printed card game with three levels of questions. Table Talk is a free iPhone and iPad app. See who each one is for.",
    h1: "Table Talk and We're Not Really Strangers: how they compare",
    crumb: "Table Talk and We're Not Really Strangers",
    hubLine: 'A printed card game in three levels, next to a free app.',
    answer: "We're Not Really Strangers is a printed card game with three levels of questions, made to deepen a connection. Table Talk is a free app for iPhone and iPad with seven free decks and four games for any group. Pick We're Not Really Strangers for a printed game built to go deeper, and Table Talk for a free start on the phone you already have.",
    rows: rows({
      format: 'Printed card game.',
      cost: 'You buy each game. See their site for current pricing.',
      who: 'People who want to deepen the relationships they have or start new ones. Their site lists editions for couples and for kids.',
      play: 'Three levels of questions, plus wildcards.',
      offline: 'Yes. It is a printed deck.',
      account: 'None to play a printed deck.',
    }),
    pickOther: [
      'You want a printed deck and no phone at the table.',
      'You want a game built in three levels, with wildcards.',
      'You want an edition made for couples or for kids.',
      'You want something to wrap and give as a gift.',
    ],
    pickTableTalk: [
      'You want to start free. Seven decks and four games cost nothing.',
      'You want a mix of light and deep. The free decks include Light & Fun, Icebreakers and Deep Questions.',
      `You want games as well as questions: ${GAMES}.`,
      ADS_LINE,
    ],
    faq: [
      {
        q: "Is there a free alternative to We're Not Really Strangers?",
        a: "Table Talk is free to download for iPhone and iPad, with seven free decks and four games. One of the free decks is Deep Questions. It shows ads, and a one-time purchase removes them. It is a different product with its own questions, not a copy of We're Not Really Strangers.",
      },
      {
        q: "Is Table Talk the same game as We're Not Really Strangers?",
        a: "No. We're Not Really Strangers is a printed card game with three levels of questions and wildcards. Table Talk is an app with topic decks and four games. The questions are different, and the two are not affiliated.",
      },
      {
        q: "When is We're Not Really Strangers the better pick?",
        a: 'When you want a printed deck with no phone at the table, a gift, or one of its editions for couples or kids.',
      },
      {
        q: 'Can a group play Table Talk?',
        a: 'Yes. Friend Group, Family Dinner, Work Team and Icebreakers are free decks, and the games work with one phone passed around. Same Page is for two players at a time.',
      },
      {
        q: 'Does Table Talk need an account or Wi-Fi?',
        a: 'No. There is no account, and the built-in decks and games work offline.',
      },
    ],
  },
  {
    slug: 'paired',
    ct: 'tt-cmp-paired',
    other: {
      name: 'Paired',
      url: 'https://www.paired.com/',
      linkLead: 'See plans and current pricing on the',
      linkLabel: 'Paired site',
    },
    title: 'Table Talk vs Paired compared',
    description: 'Paired is a daily app for couples with a subscription tier. Table Talk is a free card app for any group on one iPhone or iPad. See which fits you.',
    h1: 'Table Talk and Paired: how they compare',
    crumb: 'Table Talk and Paired',
    hubLine: 'A daily app for couples, next to a card app for any group.',
    answer: "Paired is an app for couples. Each partner answers in the app, then you see each other's answers. Table Talk is a free app for iPhone and iPad with question decks and four games for people in the same room. Pick Paired for a daily couples routine, and Table Talk for a table of friends, family or a date.",
    rows: rows({
      format: 'App for couples, on the App Store and Google Play.',
      cost: 'The free version includes one conversation a day. Paired Premium is a subscription, and one subscription covers both partners. See their site for current pricing.',
      who: 'Couples.',
      play: "Each partner answers in the app. Once your accounts are linked, you can see each other's answers.",
      offline: NOT_CONFIRMED,
      account: 'Yes. Each partner has an account, and you link the two with a code or a link.',
    }),
    pickOther: [
      'You want a daily habit made only for the two of you.',
      'You are not always in the same room. Each partner answers in their own account, and their site lists long-distance couples among the people it helps.',
      'You want quizzes, exercises and journeys, which their help center lists under Paired Premium. It says the exercises are created by academics and couple therapists.',
      'You want to keep a timeline of dates and moments in your relationship.',
    ],
    pickTableTalk: [
      'There are more than two of you: a family dinner, friends or a work team.',
      'You are in the same room and want one phone on the table.',
      'You do not want an account or a subscription.',
      `You want games as well as questions: ${GAMES}.`,
      ADS_LINE,
    ],
    faq: [
      {
        q: 'Is Table Talk an alternative to Paired?',
        a: 'Only partly. Paired is built for couples, with a daily conversation and linked accounts. Table Talk is built for people in the same room, from two people to a full table. Table Talk has a free Date Night deck, but it has no daily couples program, partner linking or relationship exercises.',
      },
      {
        q: 'Which is better for couples, Paired or Table Talk?',
        a: 'For a daily routine made only for couples, Paired is the better pick. For a date night with one phone on the table, or a night with friends or family, Table Talk fits better.',
      },
      {
        q: 'Do both people need the app?',
        a: 'Not for Table Talk. One iPhone or iPad is enough, and you pass it around. Paired works by linking two accounts, so each partner has their own.',
      },
      {
        q: 'Does Table Talk have a subscription?',
        a: `No. ${FREE_ANSWER}`,
      },
    ],
  },
  {
    slug: 'get-closer',
    ct: 'tt-cmp-get-closer',
    other: {
      name: 'Get Closer',
      url: 'https://www.intelligentchange.com/pages/apps',
      linkLead: 'See Get Closer on the',
      linkLabel: 'Intelligent Change site',
    },
    title: 'Table Talk vs Get Closer compared',
    description: 'Get Closer sorts questions into three levels and has premium content. Table Talk has seven free decks and four games on iPhone and iPad. Checked facts.',
    h1: 'Table Talk and Get Closer: how they compare',
    crumb: 'Table Talk and Get Closer',
    hubLine: 'A question game in three levels, next to topic decks and party games.',
    answer: 'Get Closer is a question game app that sorts its prompts into three levels, each more personal than the last, with a premium tier. Table Talk is a free app for iPhone and iPad with seven free topic decks and four party games. Pick Get Closer for levels of depth or to play in another language, and Table Talk for free decks and games with a group.',
    rows: rows({
      format: 'App on the App Store and Google Play. Get Closer is also sold as printed card games.',
      cost: `Free to download as of ${CHECKED.label}. Premium opens all 400 questions. Its App Store listing shows an annual subscription and separate packs. See their listing for current pricing.`,
      who: 'Its App Store listing names friends, family, couples, colleagues and people who just met. Its maker\'s site describes it as designed for couples.',
      play: 'Take turns reading and answering. The questions come in three levels that get more personal.',
      offline: NOT_CONFIRMED,
      account: NOT_CONFIRMED,
    }),
    pickOther: [
      'You want questions sorted by how personal they are, in three levels.',
      'You want to play in another language. Its App Store listing shows English, Dutch, French, German, Italian, Portuguese and Spanish.',
      'You want a printed version too. Get Closer is also sold as card games.',
      'You want prompts that its listing describes as based on positive psychology.',
    ],
    pickTableTalk: [
      'You want seven decks and four games free, with no subscription.',
      `You want party games: ${GAMES}.`,
      'You want to pick by occasion, with free decks such as Family Dinner, Date Night and Work Team.',
      ADS_LINE,
    ],
    faq: [
      {
        q: 'Is Table Talk like Get Closer?',
        a: 'Both are question card apps for better conversations. Get Closer sorts its questions into three levels that get more personal. Table Talk sorts its cards into topic decks and adds four games.',
      },
      {
        q: 'Is Table Talk the same as the Table Talk pack in Get Closer?',
        a: "No. Get Closer's App Store listing shows a pack named Table Talk among its in-app purchases. Table Talk: Conversation Cards is a separate app made by Dudley Development, and the two are not affiliated.",
      },
      {
        q: 'Which is better if we do not all speak English?',
        a: "Get Closer. Its App Store listing shows seven languages: English, Dutch, French, German, Italian, Portuguese and Spanish. Table Talk's cards are in English.",
      },
      {
        q: 'Is Table Talk free?',
        a: `${FREE_ANSWER} There is no subscription.`,
      },
    ],
  },
  {
    slug: 'gottman-card-decks',
    ct: 'tt-cmp-gottman',
    other: {
      name: 'Gottman Card Decks',
      url: 'https://www.gottman.com/couples/apps/',
      linkLead: 'See Gottman Card Decks on',
      linkLabel: 'The Gottman Institute site',
    },
    title: 'Table Talk vs Gottman Card Decks',
    description: 'Gottman Card Decks is a free, research-based app for couples. Table Talk is a free card app for any group on iPhone and iPad. See which fits you.',
    h1: 'Table Talk and Gottman Card Decks: how they compare',
    crumb: 'Table Talk and Gottman Card Decks',
    hubLine: 'A research-based app for couples, next to a card app for any group.',
    answer: 'Gottman Card Decks is a free app for couples from The Gottman Institute, built on its relationship research. Table Talk is a free app for iPhone and iPad with seven free decks and four games for friends, family, dates and work teams. Pick Gottman Card Decks to work on your relationship, and Table Talk for a fun night with any group.',
    rows: rows({
      format: 'App from The Gottman Institute.',
      cost: `Free as of ${CHECKED.label}. Its App Store listing shows no in-app purchases.`,
      who: 'Couples.',
      play: 'Browse decks of flashcards with questions, statements and ideas, and star the ones you like.',
      offline: NOT_CONFIRMED,
      account: NOT_CONFIRMED,
    }),
    pickOther: [
      'You want content based on relationship research. Its listing says the approach rests on more than four decades of research by Drs. John and Julie Gottman.',
      'You want to work on your relationship as a couple, with more than 1,000 flashcards to explore.',
      "You want decks about a couple's life together, including date ideas and intimacy.",
      'You want a free app with no in-app purchases listed.',
    ],
    pickTableTalk: [
      'You are with friends, family or a work team, not only a partner.',
      `You want party games: ${GAMES}.`,
      'You want something light. Table Talk is for fun and makes no research or therapy claims.',
      ADS_LINE,
    ],
    faq: [
      {
        q: 'Is Table Talk an alternative to the Gottman Card Decks app?',
        a: 'Only for light use. Gottman Card Decks is a free app for couples from The Gottman Institute, built on its relationship research. Table Talk is a general conversation app for friends, family, dates and work teams. If you want research-based relationship content, Gottman Card Decks is the better pick.',
      },
      {
        q: 'Is Gottman Card Decks free?',
        a: `Its App Store listing showed it as free, with no in-app purchases, when we checked on ${CHECKED.label}. Table Talk is also free to download. It shows ads and has optional one-time purchases.`,
      },
      {
        q: 'Can we use Table Talk for date night?',
        a: 'Yes. Date Night is one of the seven free decks, and Same Page is a word game for two players. It is meant for fun, not as relationship advice.',
      },
      {
        q: 'Is Table Talk connected to The Gottman Institute?',
        a: 'No. Table Talk is made by Dudley Development and is not affiliated with The Gottman Institute.',
      },
    ],
  },
]);

export function comparePath(slug) {
  return `/compare/table-talk-vs-${slug}/`;
}

export function getComparison(slug) {
  const found = COMPARISONS.find((entry) => entry.slug === slug);
  if (!found) throw new Error(`Unknown Table Talk comparison "${slug}"`);
  return found;
}

// ---------------------------------------------------------------------------
// Campaign names: one per page, never reused, never renamed once live.
// Same row shape as TOKEN_REGISTRY in campaignLinks.mjs.
// ---------------------------------------------------------------------------

const COMPARE_TOKEN_PATTERN = /^tt-cmp-[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const COMPARE_TOKEN_REGISTRY = Object.freeze(
  COMPARISONS.map((entry) => Object.freeze({
    ct: entry.ct,
    appId: TABLE_TALK.appId,
    surface: `${comparePath(entry.slug)} App Store button`,
    path: comparePath(entry.slug),
    channel: 'web',
    ppid: null,
    registeredAt: CHECKED.iso,
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  })),
);

for (const row of COMPARE_TOKEN_REGISTRY) {
  if (!COMPARE_TOKEN_PATTERN.test(row.ct)) throw new Error(`Comparison campaign "${row.ct}" must be lowercase and start with tt-cmp-`);
  if (row.ct.length > CT_MAX_LENGTH) throw new Error(`Comparison campaign "${row.ct}" is over ${CT_MAX_LENGTH} characters`);
  if (ALL_REGISTERED_TOKENS.includes(row.ct)) throw new Error(`Comparison campaign "${row.ct}" is already used elsewhere on the site`);
}
if (new Set(COMPARE_TOKEN_REGISTRY.map((row) => row.ct)).size !== COMPARE_TOKEN_REGISTRY.length) {
  throw new Error('Each comparison page needs its own campaign name');
}

// Same return shape as resolveTokenDefinition in campaignLinks.mjs.
export function resolveCompareToken(ct) {
  const row = COMPARE_TOKEN_REGISTRY.find((entry) => entry.ct === ct);
  return row ? { kind: 'static', ...row } : null;
}

// Apple campaign link for a comparison page. Only registered names are accepted.
export function compareStoreUrl(ct) {
  if (!resolveCompareToken(ct)) throw new Error(`"${ct}" is not a registered comparison campaign`);
  return `https://apps.apple.com/app/apple-store/id${TABLE_TALK.appId}?pt=${PROVIDER_TOKEN}&ct=${ct}&mt=8`;
}

// FAQPage built from the same list the page renders, so the two cannot drift.
export function faqPageSchema(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
