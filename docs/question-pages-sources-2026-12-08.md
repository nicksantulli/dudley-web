# Question pages: claims and sources

Written 2026-12-08 for the pull request "Table Talk: add eight question pages".

This file lists, for each page, where every question came from and what proves each product claim. Paths that start with `TableTalk/` or `AppStore/` are in the Table Talk app repo (`nicksantulli/table-talk-app`), read at commit `0c84557`. The four card files last changed in commit 43f0175 (2026-11-29), before version 1.2.0 went on sale on December 1, 2026.

## How the questions were chosen

- Every question is a real card from the app, copied word for word by `scripts/question-cards.mjs`. Nothing was reworded and nothing was written new.
- To check again: `node scripts/question-cards.mjs <path to the app repo> --check`. It prints OK when all 280 cards still match the app.
- A card with an em dash was never used, because the site allows no em dashes and a card may not be edited.
- A Would You Rather card is two options in the app. On the page it reads "first option or second option?", the same way the site's own Would You Rather page words a shared round. The two options are word for word.
- Paid decks: at most three cards per page, only where the topic needs them, in their own group that says the deck is paid. The three used are the first three cards of the deck, which are the sample cards the app shows before purchase (`TableTalk/Models/PromptStore.swift` line 43, `TableTalk/Content/PackCatalog.swift` line 56).
- Nothing comes from Postcards or the Featured Archive.
- Every cluster reached 30 or more on-topic questions under these rules. No page was padded.

## The eight pages

| Address | Cluster | Questions | From paid decks | Campaign name | Same Page pair |
| --- | --- | --- | --- | --- | --- |
| `/questions/family-dinner/` | Family dinner | 35 | 0 | `tt-q-family-dinner` | `sp-016` |
| `/questions/grandparents/` | Grandparents and family stories | 34 | 3 | `tt-q-grandparents` | `sp-001` |
| `/questions/holiday-dinner/` | Thanksgiving and Christmas | 32 | 3 | `tt-q-holiday-dinner` | `sp-006` |
| `/questions/icebreakers/` | Icebreakers for work and parties | 36 | 0 | `tt-q-icebreakers` | `sp-010` |
| `/questions/couples/` | Couples | 37 | 0 | `tt-q-couples` | `sp-004` |
| `/questions/kids/` | Kids at dinner | 36 | 3 | `tt-q-kids` | `sp-013` |
| `/questions/road-trip/` | Road trips | 35 | 3 | `tt-q-road-trip` | `sp-007` |
| `/questions/first-date/` | First dates | 35 | 0 | `tt-q-first-date` | `sp-025` |

280 questions across the eight pages. No card appears on two pages.

### /questions/family-dinner/

- Cluster: Family dinner (panel prompts 1 to 3)
- Heading on the page: Family dinner conversation starters
- Questions: 35
- From paid decks: none
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-family-dinner&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| Easy ones to start with | 9 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-005, fd-014, fd-019, fd-024, fd-031, fd-047, fd-049, fd-050, fd-054 |
| About this family | 10 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-003, fd-018, fd-026, fd-034, fd-037, fd-048, fd-052, fd-060, fd-066, fd-070 |
| Stories worth telling | 8 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-009, fd-017, fd-022, fd-015, fd-032, fd-039, fd-058, fd-029 |
| Looking ahead | 4 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-030, fd-046, fd-065, fd-059 |
| Would you rather | 4 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-014, wyr-040, wyr-022, wyr-013 |

### /questions/grandparents/

- Cluster: Grandparents and family stories (panel prompts 4 to 6)
- Heading on the page: Questions to ask grandparents about their life
- Questions: 34
- From paid decks: fl-001, fl-002, fl-003 (Family Lore)
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-grandparents&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| Where they grew up | 8 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-002, fd-036, fd-063, fd-045, fd-038, fd-040, fd-008, fd-025 |
| School and first jobs | 6 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-012<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-003<br>Work Team (free deck), `TableTalk/Resources/base-prompts.json`: wt-010, wt-056, wt-061, wt-008 |
| Family history and traditions | 8 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-033, fd-057, fd-042, fd-006, fd-007<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-017, dn-068, dn-044 |
| Looking back | 9 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-010, fd-056, fd-028<br>Deep Questions (free deck), `TableTalk/Resources/base-prompts.json`: dq-031, dq-029, dq-056, dq-009, dq-058, dq-004 |
| Three from the Family Lore deck | 3 | Family Lore (PAID deck), `TableTalk/Resources/packs-v1.json`: fl-001, fl-002, fl-003 |

### /questions/holiday-dinner/

- Cluster: Thanksgiving and Christmas (panel prompts 7 to 9)
- Heading on the page: Thanksgiving and Christmas dinner conversation starters
- Questions: 32
- From paid decks: ht-001, ht-002, ht-003 (Holiday Table)
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-holiday-dinner&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| Food and the meal | 9 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-061<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-039, dn-064<br>Friend Group (free deck), `TableTalk/Resources/base-prompts.json`: fg-004, fg-059<br>Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-064, lf-050, lf-022<br>Truth or Dare, truth cards (free game), `TableTalk/Resources/truth-or-dare.json`: truth-009 |
| Gifts and traditions | 7 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-013, fd-041<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-036<br>Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-060<br>Truth or Dare, truth cards (free game), `TableTalk/Resources/truth-or-dare.json`: truth-001, truth-029, truth-019 |
| Things to be glad about | 7 | Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-027<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-056, dn-048<br>Friend Group (free deck), `TableTalk/Resources/base-prompts.json`: fg-034<br>Deep Questions (free deck), `TableTalk/Resources/base-prompts.json`: dq-069, dq-044, dq-018 |
| Would you rather | 6 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-064, wyr-078, wyr-071, wyr-044, wyr-008, wyr-068 |
| Three from the Holiday Table deck | 3 | Holiday Table (PAID deck), `TableTalk/Resources/packs-v1.json`: ht-001, ht-002, ht-003 |

### /questions/icebreakers/

- Cluster: Icebreakers for work and parties (panel prompts 10 to 12)
- Heading on the page: Icebreaker questions for work meetings and dinner parties
- Questions: 36
- From paid decks: none
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-icebreakers&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| For a work meeting | 12 | Work Team (free deck), `TableTalk/Resources/base-prompts.json`: wt-059, wt-026, wt-007, wt-016, wt-046, wt-050, wt-057, wt-017, wt-001, wt-035, wt-053, wt-044 |
| For a dinner party where people just met | 12 | Icebreakers (free deck), `TableTalk/Resources/base-prompts.json`: ib-001, ib-002, ib-003, ib-006, ib-009, ib-010, ib-011, ib-012, ib-013, ib-015, ib-020, ib-021 |
| For a team that already knows each other | 8 | Work Team (free deck), `TableTalk/Resources/base-prompts.json`: wt-011, wt-030, wt-037, wt-038, wt-042, wt-024, wt-064, wt-043 |
| Would you rather | 4 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-037, wyr-042, wyr-032, wyr-079 |

### /questions/couples/

- Cluster: Couples (panel prompts 13 to 15)
- Heading on the page: Questions for couples to get to know each other better
- Questions: 37
- From paid decks: none
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-couples&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| Getting to know each other better | 10 | Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-011, dn-012, dn-023, dn-025, dn-042, dn-062, dn-063, dn-038, dn-066, dn-040 |
| Deep questions | 10 | Deep Questions (free deck), `TableTalk/Resources/base-prompts.json`: dq-039, dq-012, dq-059, dq-070, dq-010, dq-015, dq-006, dq-046, dq-055, dq-067 |
| Date night when you have been together a while | 14 | Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-007, dn-029, dn-030, dn-033, dn-043, dn-050, dn-051, dn-054, dn-055, dn-057, dn-059, dn-065, dn-069, dn-070 |
| Would you rather | 3 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-054, wyr-043, wyr-074 |

### /questions/kids/

- Cluster: Kids at dinner (panel prompts 16 to 18)
- Heading on the page: Questions to ask kids at dinner
- Questions: 36
- From paid decks: kt-001, kt-002, kt-003 (Kids’ Table)
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-kids&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| About their day | 9 | Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-024, lf-058<br>Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-055, fd-035, fd-043, fd-067, fd-069<br>Friend Group (free deck), `TableTalk/Resources/base-prompts.json`: fg-005<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-058 |
| Animals and make-believe | 9 | Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-006, lf-039, lf-051, lf-021, lf-018, lf-054, lf-044<br>Icebreakers (free deck), `TableTalk/Resources/base-prompts.json`: ib-004, ib-023 |
| Silly inventions | 9 | Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-057, lf-037, lf-035, lf-049, lf-069, lf-041, lf-053<br>Icebreakers (free deck), `TableTalk/Resources/base-prompts.json`: ib-008, ib-019 |
| Would you rather | 6 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-002, wyr-011, wyr-021, wyr-031, wyr-050, wyr-026 |
| Three from the Kids’ Table deck | 3 | Kids’ Table (PAID deck), `TableTalk/Resources/packs-v1.json`: kt-001, kt-002, kt-003 |

### /questions/road-trip/

- Cluster: Road trips (panel prompts 19 to 21)
- Heading on the page: Road trip questions for a long car ride
- Questions: 35
- From paid decks: rt-001, rt-002, rt-003 (Road Trip)
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-road-trip&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| Places and trips | 12 | Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-032, dn-037, dn-002, dn-026<br>Family Dinner (free deck), `TableTalk/Resources/base-prompts.json`: fd-016, fd-053, fd-044, fd-062<br>Friend Group (free deck), `TableTalk/Resources/base-prompts.json`: fg-024<br>Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-005, lf-052<br>Truth or Dare, truth cards (free game), `TableTalk/Resources/truth-or-dare.json`: truth-032 |
| Music for the drive | 7 | Friend Group (free deck), `TableTalk/Resources/base-prompts.json`: fg-057<br>Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-010, lf-034, lf-067, lf-020<br>Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-021<br>Truth or Dare, truth cards (free game), `TableTalk/Resources/truth-or-dare.json`: truth-022 |
| Snacks and stops | 5 | Icebreakers (free deck), `TableTalk/Resources/base-prompts.json`: ib-014, ib-018, ib-007<br>Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-011, lf-026 |
| Would you rather, for the car | 8 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-020, wyr-058, wyr-069, wyr-004, wyr-035, wyr-061, wyr-027, wyr-077 |
| Three from the Road Trip deck | 3 | Road Trip (PAID deck), `TableTalk/Resources/packs-v1.json`: rt-001, rt-002, rt-003 |

### /questions/first-date/

- Cluster: First dates (panel prompts 22 to 24)
- Heading on the page: Fun first date questions
- Questions: 35
- From paid decks: none
- App Store link: `https://apps.apple.com/app/apple-store/id6780714565?pt=128970277&ct=tt-q-first-date&mt=8`

| Group on the page | Cards | Where each card comes from in the app repo |
| --- | --- | --- |
| Easy openers | 10 | Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-001, dn-010, dn-034, dn-046, dn-006, dn-014, dn-028, dn-031, dn-060, dn-052 |
| Questions that get a story | 10 | Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-009, dn-015, dn-018, dn-019, dn-004, dn-022, dn-045, dn-047, dn-049, dn-008 |
| Fun ones | 10 | Date Night (free deck), `TableTalk/Resources/base-prompts.json`: dn-013, dn-016<br>Light & Fun (free deck), `TableTalk/Resources/base-prompts.json`: lf-001, lf-002, lf-003, lf-016, lf-019, lf-025, lf-043, lf-029 |
| Would you rather | 5 | Would You Rather (free game), `TableTalk/Resources/would-you-rather.json`: wyr-005, wyr-016, wyr-046, wyr-067, wyr-033 |

## Product claims and what proves them

The same pricing sentence is on all nine pages: "Table Talk is free to download for iPhone and iPad. Seven decks and four games (Would You Rather, Truth or Dare, Hot Seat and Same Page) are free. The app has ads. Paid decks and a one-time purchase to remove ads are optional."

| Claim on the pages | Proof in the app repo |
| --- | --- |
| Free to download | `AppStore/1.1/metadata.json` line 82, `"appPrice": "Free"`. The site's Table Talk page says the same. |
| For iPhone and iPad | `project.yml` lines 111, 126 and 141, `TARGETED_DEVICE_FAMILY: "1,2"` |
| Seven decks are free | `TableTalk/Resources/base-prompts.json` has seven decks: Date Night, Family Dinner, Friend Group, Work Team, Deep Questions, Light & Fun, Icebreakers. `AppStore/1.3.0/review-notes.md` line 19: "Seven decks are free." |
| Four games are free: Would You Rather, Truth or Dare, Hot Seat, Same Page | `AppStore/1.3.0/review-notes.md` line 20. The games are in `TableTalk/Features/GamesView.swift`. |
| The app has ads | `TableTalk/Services/AdManager.swift` (full-screen ads). `AppStore/1.1/metadata.json` line 256: "The free app serves ads." |
| A one-time purchase removes ads | `TableTalk/Services/StoreCatalog.swift` lines 7 and 25: Remove Ads is a non-consumable, which means bought once. |
| Paid decks are optional | `TableTalk/Services/StoreCatalog.swift` lines 80 to 84 (Road Trip, Holiday Table, Kids' Table) and line 96 (Postcards comes with Road Trip, Family Lore with Holiday Table). The seven free decks and the games do not need them. |
| "The three sample cards the app shows" from a paid deck | `TableTalk/Models/PromptStore.swift` line 43 and `TableTalk/Content/PackCatalog.swift` line 56: a locked deck shows its first three cards. `AppStore/1.3.0/review-notes.md` line 19: "Tap one to read three sample cards." |
| A Family Dinner round is five questions | `TableTalk/Services/DinnerRoundPicker.swift` line 36, `static let count = 5` |
| The phone is passed around one question at a time | `TableTalk/Views/PassModeView.swift` line 251: "Read one question aloud. Tap the right side for the next card, then pass the phone." |
| Each question fills the screen | `TableTalk/Views/CardModeView.swift` line 70 and `TableTalk/Views/PassModeView.swift` line 74 (the card color runs edge to edge) |
| You can save a question | `TableTalk/Views/CardModeView.swift` lines 186 to 192 (the bookmark button) and `TableTalk/Models/BookmarkStore.swift` |
| Decks and games work offline | The cards ship inside the app: `TableTalk/Resources/base-prompts.json`, `would-you-rather.json`, `truth-or-dare.json`, and the Same Page pairs in `TableTalk/Features/SamePageView.swift`. `TableTalk/Models/PromptStore.swift` lines 30 to 34: "Content is bundled and readable offline." |
| Same Page: two words, say one word that connects them, same word wins | `TableTalk/Features/GamesView.swift` line 83: "Say one word that connects the pair. Try to match." |
| Same Page plays in the browser | This site's `/same-page/` page. Each sample link uses a pair id that is in `src/lib/samePagePairs.json`, and the build fails if one is not. |

## What the pages do not claim

- No ratings, review counts, user counts, download numbers or quotes.
- No prices. The app shows the price for the reader's region.
- The structured data lists the questions as an `ItemList`. It is not marked as `FAQPage`, because the questions have no answers, and it has no rating or review fields.
- The kids page does not claim an age range. The questions were picked to suit young children, but the app does not rate cards by age.

## Things a reviewer should know

- The campaign names live in `src/lib/questionPages.mjs`, not in `src/lib/campaignLinks.mjs`, because that file belongs to other open work. `scripts/built-output.test.mjs` now looks a name up in both places and runs the same checks on it.
- The App Store links use Apple's `/app/apple-store/id...` form, as asked. The rest of the site uses `/app/id...`. Both open the same App Store page and carry the same `pt`, `ct` and `mt`.
- Same Page is offered as a link to the playable page with a real pair, not embedded. The component's own App Store links are registered to other pages, so embedding it would have needed an edit to a file this work may not change.
- `llms.txt` does not list the new pages yet. That file also belongs to other open work.
