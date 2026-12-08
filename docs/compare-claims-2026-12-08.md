# Comparison pages: where every claim comes from

Date read for every row below: December 8, 2026.

This is the claims log for the five Table Talk comparison pages under `/compare/`. The page copy lives in `src/lib/tableTalkComparisons.mjs`. Each row gives the claim as written on the page, the page it came from, and the short exact words on that page that support it.

Rules used:

- Facts about another product come only from that product's own site or its own App Store or Google Play listing. No review sites.
- If a fact could not be confirmed, it was left out, or the table cell says "We could not confirm this from their official pages."
- No prices for other products. Free or paid is stated only where the listing showed it on the date above.
- No copied card text, logos or screenshots.
- To change a claim: re-read the source, update the page copy, update this file and update `CHECKED` in the data file.

Rows marked "Our reasoning" are not the other company's words. They follow from the product being a printed deck. They are listed in "For a second look" at the end.

## Table Talk (version 1.2.0, live on the App Store)

Sources: the live listing at https://apps.apple.com/us/app/table-talk-conversation-cards/id6780714565 and the app source for 1.2.0 (the commit before the 1.3.0 version bump).

| Claim on the page | Source | Supporting words |
| --- | --- | --- |
| App for iPhone and iPad. | App Store listing | "iPhone, iPad" and "Designed for iPad" |
| Free to download as of December 8, 2026. | App Store listing | "Free · In-App Purchases" |
| Version on the store is 1.2.0. | App Store listing data | version "1.2.0", released December 1, 2026 |
| Seven decks are free. | App Store description | "Topics has seven free decks" |
| Four games are free: Would You Rather, Truth or Dare, Hot Seat and Same Page. | App Store description | "Four games are included." |
| It shows ads, and a one-time purchase removes them. | App Store description | "includes ads and offers a separate one-time purchase to remove them" |
| Five more decks and the Featured Archive are optional one-time purchases. | App Store description and the in-app purchase list on the listing | "You can also buy all five decks together." The listing also shows the Featured Archive purchase. |
| No subscription. | App source, 1.2.0 | Every product in the store file is a one-time purchase. No subscription product exists. |
| No account. Open the app and play. | App Store description | "offline on iPhone and iPad without an account" |
| The built-in decks, the games and the daily question work offline. | App Store description and app source | "Play the included games offline". The decks and the daily question are read from files inside the app. |
| Purchases and optional video ads need a connection. | Existing Table Talk page on this site, app source | Same sentence as the live Table Talk page FAQ. |
| Free decks named on the pages: Date Night, Family Dinner, Friend Group, Work Team, Deep Questions, Light & Fun, Icebreakers. | App source, 1.2.0 | The seven built-in deck names. |
| Same Page is a word game for two players. | App Store description | "two players try to say the same word" |
| Table Talk's cards are in English. | App source, 1.2.0 | The app has no other language files. |
| Friends, families, dates, work teams and people who just met. | App source, 1.2.0 | Deck names: Friend Group, Family Dinner, Date Night, Work Team, Icebreakers. |

Left out on purpose: anything that arrives in 1.3.0, other platforms, ratings, download counts and the price of any purchase.

## TableTopics

Page: `/compare/table-talk-vs-tabletopics/`. Campaign name: `tt-cmp-tabletopics`.

| Claim on the page | Source | Supporting words |
| --- | --- | --- |
| Printed question cards. | https://tabletopics.com/ (page description) | "TableTopics Conversation Starter Question Cards" |
| The tabletop sets come in a cube that holds the cards. | https://tabletopics.com/pages/about-us | "cube container that holds the perfectly proportioned 3 x 3 inch cards" |
| TableTopics also has its own app. | https://tabletopics.com/pages/tabletopics-the-app | "TableTopics: The App" |
| You buy each deck. | https://tabletopics.com/ | Each deck is listed for sale with its own price. |
| Their app is free to download as of December 8, 2026. | https://apps.apple.com/us/app/tabletopics-the-app/id1454481833 | "Free · In-App Purchases" |
| The app has more than 50 free questions and more sold as in-app purchases. | https://tabletopics.com/pages/tabletopics-the-app | "50+ free TableTopics® Conversation Starter Questions" and "through in-app purchases" |
| For friends, family, kids and workmates. | https://tabletopics.com/ (page description) | "your friends, family, kids, workmates" |
| Their site lists 40 decks. | https://tabletopics.com/ | "40 Decks to Choose From" |
| Editions for families, couples and dinner parties. | https://tabletopics.com/ | "Family Conversation Cards", "Couples Conversation Cards", "Dinner Party Conversation Cards" |
| The cards are questions that start a conversation. | https://tabletopics.com/pages/about-us (page description) | "Questions to Start Great Conversations" |
| Their FAQ says there are no rules. | https://tabletopics.com/pages/faq | "No rules" |
| They call their tabletop sets device-free. | https://tabletopics.com/pages/tabletopics-the-app | "For great device-free conversations, check out our Tabletop sets." |
| Their site has a gift guide. | https://tabletopics.com/ (menu) | "Gift Guide" |
| Works offline: yes for the printed cards. | Our reasoning | Printed cards need no device. Backed by "device-free" above. |
| No account to use the printed cards. | Our reasoning | Printed cards have no sign-in. |

Wanted but not confirmed, so left out:

- Whether their app works offline or needs an account.
- How many cards are in a deck.
- Whether their app runs on iPad. The App Store listing said "Only for iPhone", so the page does not mention iPad for it.

## We're Not Really Strangers

Page: `/compare/table-talk-vs-were-not-really-strangers/`. Campaign name: `tt-cmp-wnrs`.

| Claim on the page | Source | Supporting words |
| --- | --- | --- |
| Printed card game. | https://www.werenotreallystrangers.com/ (page description) | "a purpose driven card game and movement" |
| Three levels of questions, plus wildcards. | https://www.werenotreallystrangers.com/ (page description) | "Three carefully crafted levels of questions and wildcards" |
| For people who want to deepen the relationships they have or start new ones. | https://www.werenotreallystrangers.com/ (page description) | "deepen your existing relationships and create new ones" |
| Their site lists editions for couples and for kids. | https://www.werenotreallystrangers.com/ (menu) | "Couples Edition", "Kids Edition" |
| You buy each game. | https://www.werenotreallystrangers.com/ | Each game is listed for sale with its own price. |
| Something to give as a gift. | https://www.werenotreallystrangers.com/pages/faq | "We think WNRS products would be amazing gifts!" |
| Works offline: yes, it is a printed deck. | Our reasoning | A printed card game needs no device. |
| No account to play a printed deck. | Our reasoning | A printed card game has no sign-in. |

Wanted but not confirmed, so left out:

- How many cards are in the box, and how many players or what ages it is for. Their product page refused automated reads twice (too many requests), so it was not read.
- Whether they have an app. No app link was found on the pages read, so the page says nothing about one.
- Any price.

## Paired

Page: `/compare/table-talk-vs-paired/`. Campaign name: `tt-cmp-paired`.

| Claim on the page | Source | Supporting words |
| --- | --- | --- |
| An app for couples. | https://support.paired.com/en/articles/164632-what-is-paired | "Paired is an app for couples" |
| On the App Store and Google Play. | https://www.paired.com/ | Store buttons link to both listings. |
| The free version includes one conversation a day. | https://support.paired.com/en/articles/164632-what-is-paired | "includes access to a free conversation every day" |
| Paired Premium is a subscription. | https://support.paired.com/en/articles/164624-does-my-partner-have-to-pay-to-use-paired-premium-as-well | "purchases a Paired Premium subscription" |
| One subscription covers both partners. | Same article | "premium access will automatically be granted to the other's" |
| Each partner has an account, linked with a code or a link. | https://support.paired.com/en/articles/164636-how-do-i-pair-with-my-partner | "Your Pairing link and code are unique to your Paired profile." |
| Once linked, you can see each other's answers. | Same article | "you'll be able to see each other's answers" |
| Their site lists long-distance couples among the people it helps. | https://www.paired.com/ | "New parents? Long distance?" |
| Quizzes, exercises and journeys are listed under Paired Premium. | https://support.paired.com/en/articles/164632-what-is-paired | "With Paired Premium, couples can access all content" |
| The exercises are created by academics and couple therapists. | Same article | "exercises created by leading academics and couple therapists" |
| A timeline of dates and moments. | Same article | "the Timeline and Special Dates to save important moments" |
| A daily habit for the two of you. | https://www.paired.com/ (page description) | "daily questions, quizzes, games and relationship advice" |

Wanted but not confirmed, so left out:

- Whether Paired works offline. The table cell says it could not be confirmed.
- Any price, and how long a free trial lasts.
- User counts and awards shown on their site. These are their marketing claims, so the page does not repeat them.

## Get Closer

Page: `/compare/table-talk-vs-get-closer/`. Campaign name: `tt-cmp-get-closer`.

| Claim on the page | Source | Supporting words |
| --- | --- | --- |
| App on the App Store and Google Play. | https://www.intelligentchange.com/pages/apps | Get Closer has "Download on the App Store" and "Get it on Google Play" buttons. |
| Also sold as printed card games. | https://www.intelligentchange.com/ (menu) and App Store description | "Get Closer Games" and "the physical experience of Get Closer card game" |
| Free to download as of December 8, 2026. | https://apps.apple.com/us/app/get-closer-question-games/id1595567160 | "Free · In-App Purchases" |
| Premium opens all 400 questions. | App Store description | "access to all 400 questions" |
| The listing shows an annual subscription and separate packs. | App Store listing, in-app purchases | "Annual Subscription", "Couples Edition pack" |
| Its listing names friends, family, couples, colleagues and people who just met. | App Store description | "friends, family members, couples, colleagues, or even those who have just met" |
| Its maker's site describes it as designed for couples. | https://www.intelligentchange.com/pages/apps | "Get Closer is designed for couples" |
| Take turns reading and answering. | App Store description | "Take turns reading and answering the questions." |
| Three levels that get more personal. | App Store description | "Questions are separated into three levels" |
| Languages: English, Dutch, French, German, Italian, Portuguese, Spanish. | App Store listing | "English, Dutch, French, German, Italian, Portuguese, Spanish" |
| Prompts its listing describes as based on positive psychology. | App Store description | "over 400 prompts based on positive psychology" |
| A pack named Table Talk is among its in-app purchases. | App Store listing, in-app purchases | "Table Talk pack" |

Wanted but not confirmed, so left out:

- Whether it works offline and whether it needs an account. Both table cells say this could not be confirmed.
- Whether it runs on iPad. The description says iPhone and iPad but the listing header said "Only for iPhone", so iPad is not mentioned.
- Which questions are free and how many. Only the premium total is stated.

## Gottman Card Decks

Page: `/compare/table-talk-vs-gottman-card-decks/`. Campaign name: `tt-cmp-gottman`.

| Claim on the page | Source | Supporting words |
| --- | --- | --- |
| An app from The Gottman Institute. | https://www.gottman.com/couples/apps/ | "A relationship app from The Gottman Institute" |
| App for iPhone and iPad. | https://apps.apple.com/us/app/gottman-card-decks/id1292398843 | "Free · Designed for iPad." |
| Free as of December 8, 2026. | App Store listing and https://www.gottman.com/couples/apps/ | "Free" and "Get the free relationship app" |
| Its listing shows no in-app purchases. | App Store listing | The listing has no in-app purchases section. |
| For couples. | App Store description | "weekend workshop for couples" and "get to know your partner better" |
| Built on its relationship research. | https://www.gottman.com/couples/apps/ | "research-based approach to relationships" |
| Flashcards with questions, statements and ideas. | https://www.gottman.com/couples/apps/ | "helpful questions, statements, and ideas for improving your relationship" |
| More than 1,000 flashcards. | https://www.gottman.com/couples/apps/ | "more than 1,000 flashcards" |
| Star the ones you like. | https://www.gottman.com/couples/apps/ | "tap the star to favorite a card" |
| More than four decades of research by Drs. John and Julie Gottman. | App Store description | "more than four decades of ongoing research by Drs. John and Julie Gottman" |
| Decks include date ideas and intimacy. | App Store description | "great date-night ideas" and "your intimate life" |

Wanted but not confirmed, so left out:

- How many decks it has. Their site said 14 and the App Store listing said 22, so no number is given.
- Whether it works offline and whether it needs an account. Both table cells say this could not be confirmed.
- Which phones it runs on. A second look on 2026-12-08 found their apps page also links a Google Play listing, so the page now says only that it is an app from The Gottman Institute and names no platform.
- The printed Gottman card decks. They were not checked, so the page covers the app only.

## For a second look

1. "Works offline" and "no account" for the printed TableTopics and We're Not Really Strangers decks are our reasoning, not their words.
2. The Get Closer page has a question about its "Table Talk pack". The pack name was read on its App Store listing. The answer only says the two are separate and not affiliated.
3. "Free as of December 8, 2026" appears for three other apps (TableTopics app, Get Closer, Gottman Card Decks). Each was read on its App Store listing that day.
4. Get Closer's audience differs between its store listing (many groups) and its maker's site (couples). The page states both.
5. The App Store button on these pages uses the link form `apps.apple.com/app/apple-store/id...`. Other pages on the site use `apps.apple.com/app/id...`. Both opened the Table Talk listing when checked.

## Outbound links on the pages

| Page | Link | Why this link |
| --- | --- | --- |
| TableTopics | https://tabletopics.com/ | Their home page. |
| We're Not Really Strangers | https://www.werenotreallystrangers.com/ | Their home page. |
| Paired | https://www.paired.com/ | Their home page. |
| Get Closer | https://www.intelligentchange.com/pages/apps | Their maker's apps page, with the store buttons. |
| Gottman Card Decks | https://www.gottman.com/couples/apps/ | Their page for this app. |

All five carry `rel="nofollow noopener"`.

The product names belong to their owners. Dudley Development is not affiliated with, sponsored by or endorsed by any of them.
