// Campaign-link registry — single source of truth for all public App Store CTAs.
//
// Rules enforced here and in regression tests:
//   1. Every public App Store anchor on dudleyapps.com must be generated through
//      `appStoreCampaignUrl(id, token)` — never a bare `apps.apple.com` link for
//      our own apps.
//   2. Every placement gets a unique, stable `ct`. A token identifies ONE page
//      path + ONE placement slot. Never reuse a token across pages or surfaces.
//      Never change a registered token value (add a new version instead).
//   3. Provider token is always `pt=128970277` (Dudley Development, LLC).
//   4. `mt=8` always included.
//   5. No `ppid` on default product pages. CPP links must use their real assigned
//      ppid from Apple; do not invent one.
//   6. `ct` is at most 30 characters (Apple's campaign-link limit). Tokens
//      already within that limit stay as registered. Longer tokens were
//      shortened on 2026-10-03; see docs/ops/2026-10-03-campaign-ct-rename.json.
//   7. `status` reflects lifecycle truthfully:
//      - proposed: token added in code, not yet deployed
//      - maintenance: existing non-primary surface kept tagged/accurate
//      - active: reserved for explicitly owner-confirmed deployed GTM surfaces

// ---------------------------------------------------------------------------
// Machine-readable registry
// Each row:
// { ct, appId, surface, path, channel, ppid, registeredAt, activatedAt, firstVerifiedAt, status }
//   ct          — the campaign token value (immutable once registered)
//   appId       — Apple App Store app ID
//   surface     — human description of the placement
//   path        — URL path pattern this token represents (exact or glob)
//   channel     — 'web' | 'blog-inline' | 'tiktok' | 'instagram' | 'x' | 'email' | 'form'
//   ppid        — CPP product page ID, null for default product pages
//   registeredAt   — ISO date string when the token was registered in source
//   activatedAt    — ISO date string when deployment activation is proven; null if unknown/not deployed
//   firstVerifiedAt— ISO date string we first observed this token live (nullable)
//   status         — 'proposed' | 'maintenance' | 'active'
// ---------------------------------------------------------------------------
export const TOKEN_REGISTRY = Object.freeze([
  // ── Table Talk (6780714565) ──────────────────────────────────────────────
  {
    ct: 'tt-web-hero-sep26-v1',
    appId: '6780714565',
    surface: 'Homepage hero primary CTA (new Sep 2026)',
    path: '/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tabletalk-web-home',
    appId: '6780714565',
    surface: 'Apps catalog card badge',
    path: '/apps/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: '2026-09-03',
    status: 'maintenance',
  },
  {
    ct: 'tt-clip-bike-feelings',
    appId: '6780714565',
    surface: 'Bike Feelings video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-flat-pack',
    appId: '6780714565',
    surface: 'Flat Pack video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-mask-dinosaur',
    appId: '6780714565',
    surface: 'Mask and Dinosaur video to game to App Store',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-fridge-teapot',
    appId: '6780714565',
    surface: 'Fridge and Teapot video to game to App Store',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-mews',
    appId: '6780714565',
    surface: 'Breaking Mews video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-witness',
    appId: '6780714565',
    surface: 'Six Witnesses video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-phone',
    appId: '6780714565',
    surface: 'Nine Hundred Miles video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-vampire',
    appId: '6780714565',
    surface: 'Must Be Nice video to game to App Store',
    path: '/same-page/game-night/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-pepperoni',
    appId: '6780714565',
    surface: 'Pepperoni Socks video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-yesterday',
    appId: '6780714565',
    surface: 'Wrong Yesterday video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-slowest-race',
    appId: '6780714565',
    surface: 'The Slowest Race on Earth video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-departure',
    appId: '6780714565',
    surface: 'Departure Board video to game to App Store',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-squirrel',
    appId: '6780714565',
    surface: 'Squirrel Interpreter video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-chip-butty',
    appId: '6780714565',
    surface: 'Before the Bread Lands video to game to App Store',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-seconds',
    appId: '6780714565',
    surface: 'Seconds Please video to game to App Store',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-clip-boat',
    appId: '6780714565',
    surface: 'Just the Boat video to game to App Store',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-game-night',
    appId: '6780714565',
    surface: 'Same Page Game Night',
    path: '/same-page/game-night/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-game-night-qr',
    appId: '6780714565',
    surface: 'Same Page Game Night from the in-app QR code',
    path: '/same-page/game-night/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-08',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-play-friend',
    appId: '6780714565',
    surface: 'Same Page standalone game from friend link',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-play-x',
    appId: '6780714565',
    surface: 'Same Page standalone game from x link',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-play-qr',
    appId: '6780714565',
    surface: 'Same Page standalone game from the in-app QR code',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-08',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-play-rather',
    appId: '6780714565',
    surface: 'Would You Rather five rounds',
    path: '/would-you-rather/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-play-same-page',
    appId: '6780714565',
    surface: 'Same Page standalone game',
    path: '/same-page/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-game-same-page',
    appId: '6780714565',
    surface: '/apps/table-talk/ Same Page game',
    path: '/apps/table-talk/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: '2026-12-02',
    firstVerifiedAt: '2026-12-02',
    status: 'maintenance',
  },
  {
    ct: 'tt-print-same-page',
    appId: '6780714565',
    surface: '/apps/table-talk/ Same Page printable',
    path: '/apps/table-talk/',
    channel: 'print',
    ppid: null,
    registeredAt: '2026-12-02',
    activatedAt: '2026-12-02',
    firstVerifiedAt: '2026-12-02',
    status: 'maintenance',
  },
  {
    ct: 'tabletalk-web-app',
    appId: '6780714565',
    surface: '/apps/table-talk/ AppCTA',
    path: '/apps/table-talk/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: '2026-09-03',
    status: 'maintenance',
  },
  {
    ct: 'tabletalk-tiktok-20260910',
    appId: '6780714565',
    surface: 'TikTok App Store campaign (2026-09-10)',
    path: 'tiktok',
    channel: 'tiktok',
    ppid: null,
    registeredAt: '2026-09-10',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tabletalk-x-collector-20260914',
    appId: '6780714565',
    surface: 'X collector App Store campaign (2026-09-14)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-14',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // @DudleyAppDev X collector original posted 2026-09-24 MT
  // https://x.com/DudleyAppDev/status/2103173916412055838
  {
    ct: 'tabletalk-x-collector-20260924',
    appId: '6780714565',
    surface: 'X collector App Store campaign (2026-09-24)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-24',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Table Talk square promo X original (2026-10-01)
  {
    ct: 'tt_promo_square_x_20261001',
    appId: '6780714565',
    surface: 'X original Table Talk square promo 2026-10-01',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Table Talk square promo TikTok post (2026-10-01)
  {
    ct: 'tt_promo_square_tt_20261001',
    appId: '6780714565',
    surface: 'TikTok Table Talk square promo 2026-10-01',
    path: 'tiktok',
    channel: 'tiktok',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Table Talk square promo Instagram Reel (2026-10-01)
  {
    ct: 'tt_promo_square_ig_20261001',
    appId: '6780714565',
    surface: 'Instagram Reel Table Talk square promo 2026-10-01',
    path: 'instagram',
    channel: 'instagram',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'tt-web-llms-sep26-v1',
    appId: '6780714565',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to party.pro (Nick Gray) for a Table Talk mention (2026-09-25)
  {
    ct: 'tt_outreach_partypro_20260925',
    appId: '6780714565',
    surface: 'Email outreach party.pro Nick Gray (Table Talk)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Indie Dev Monday Look At Me — Table Talk link in the studio pitch (2026-09-25)
  {
    ct: 'tt-idm-20260925',
    appId: '6780714565',
    surface: 'Email outreach Indie Dev Monday Look At Me (Table Talk link in studio pitch)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email pitch to TidBITS (ace@tidbits.com) for Table Talk as a utility (conversation cards); not a game (2026-09-25)
  {
    ct: 'tt_outreach_tidbits_20260925',
    appId: '6780714565',
    surface: 'Email outreach TidBITS ace@tidbits.com (Table Talk utility, not a game)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Soft email note to MacStories (voorhees@macstories.net) for Table Talk coverage consideration (2026-09-25)
  {
    ct: 'tt-macstories-20260925',
    appId: '6780714565',
    surface: 'Email outreach MacStories voorhees@macstories.net (Table Talk coverage consideration)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach IndieTools free listing ASC link (Table Talk) (2026-09-25)
  {
    ct: 'tt-indietools-20260925',
    appId: '6780714565',
    surface: 'Email outreach IndieTools free listing (Table Talk)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach IndieTools studio listing / Path B. One ct maps to one appId;
  // Table Talk is the studio utility exemplar (2026-09-25).
  {
    ct: 'tt-indietools-studio-0925',
    appId: '6780714565',
    surface: 'Email outreach IndieTools studio listing Path B (Table Talk studio utility exemplar)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Family Dinner Project via contact form for Table Talk (2026-09-25)
  {
    ct: 'tt-familydinner-20260925',
    appId: '6780714565',
    surface: 'Email outreach Family Dinner Project contact form (Table Talk)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Six Colors apps@ for a Table Talk App Report tip (2026-09-25)
  {
    ct: 'tt_outreach_sixcolors_20260925',
    appId: '6780714565',
    surface: 'Email outreach Six Colors apps@ (Table Talk App Report tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to 9to5Mac Indie App Spotlight — Table Talk link (2026-09-25)
  {
    ct: 'tt-9to5mac-20260925',
    appId: '6780714565',
    surface: 'Email outreach 9to5Mac Indie App Spotlight (Table Talk link)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to MS Extension webteam for a Table Talk resource-adjacency note (2026-09-25)
  {
    ct: 'tt-msextension-20260925',
    appId: '6780714565',
    surface: 'Email outreach MS Extension webteam (Table Talk resource-adjacency note)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach LaunchFree free listing ASC link (Table Talk) (2026-09-25)
  {
    ct: 'tt-launchfree-20260925',
    appId: '6780714565',
    surface: 'Email outreach LaunchFree free listing (Table Talk)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach LaunchFree studio hub. One ct maps to one appId;
  // Table Talk is the studio utility exemplar (2026-09-25).
  {
    ct: 'tt-launchfree-studio-0925',
    appId: '6780714565',
    surface: 'Email outreach LaunchFree studio hub (Table Talk studio utility exemplar)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Money Prodigy for a Table Talk resource-adjacency note (2026-09-25)
  {
    ct: 'tt-moneyprodigy-20260925',
    appId: '6780714565',
    surface: 'Email outreach Money Prodigy resource adjacency (Table Talk)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach VibbleLaunch free listing ASC link (Table Talk) (2026-09-25)
  {
    ct: 'tt-vibble-20260925',
    appId: '6780714565',
    surface: 'Email outreach VibbleLaunch free listing (Table Talk)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach VibbleLaunch studio hub. One ct maps to one appId;
  // Table Talk is the studio utility exemplar (2026-09-25).
  {
    ct: 'tt-vibble-studio-20260925',
    appId: '6780714565',
    surface: 'Email outreach VibbleLaunch studio hub (Table Talk studio utility exemplar)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Gourmet Host for a Table Talk soft tip (2026-09-25)
  {
    ct: 'tt-gourmethost-20260925',
    appId: '6780714565',
    surface: 'Email outreach Gourmet Host (Table Talk soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Board Game Barrage for a Table Talk soft tip (2026-09-25)
  {
    ct: 'tt_outreach_bgbarrage_20260925',
    appId: '6780714565',
    surface: 'Email outreach Board Game Barrage (Table Talk soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to The Dinner Plan (Maggie Hoffman) for a Table Talk press tip (2026-09-25)
  {
    ct: 'tt-dinnerplan-20260925',
    appId: '6780714565',
    surface: 'Email outreach The Dinner Plan Maggie Hoffman (Table Talk press tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Betty Eatz for a Table Talk press tip (2026-09-25)
  {
    ct: 'tt_outreach_bettyeatz_20260925',
    appId: '6780714565',
    surface: 'Email outreach Betty Eatz (Table Talk press tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Common Sense Media family Request a review form for a Table Talk soft tip (2026-09-25)
  {
    ct: 'tt-commonsensemedia-0925',
    appId: '6780714565',
    surface: 'Email outreach Common Sense Media Request a review form (Table Talk soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Soft tip email AppAddict (Table Talk) 2026-09-25
  {
    ct: 'tt_outreach_appaddict_20260925',
    appId: '6780714565',
    surface: 'Email outreach AppAddict (Table Talk soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Soft tip email iDownloadBlog (Table Talk) 2026-09-25
  {
    ct: 'tt-idownloadblog-20260925',
    appId: '6780714565',
    surface: 'Email outreach iDownloadBlog (Table Talk soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Soft tip to While Entertaining / Amber Mayfield for a Table Talk mention (2026-09-25)
  {
    ct: 'tt-whileentertain-0925',
    appId: '6780714565',
    surface: 'Email outreach While Entertaining Amber Mayfield (Table Talk soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email Dice Tower free-review soft tip (Table Talk) 2026-09-26
  {
    ct: 'tt_press_dicetower_20260926',
    appId: '6780714565',
    surface: 'Email Dice Tower free-review soft tip (Table Talk) 2026-09-26',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-26',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email Real Mom Nutrition editorial resource tip (Table Talk) 2026-09-26
  {
    ct: 'tt-realmom-20260926',
    appId: '6780714565',
    surface: 'Email Real Mom Nutrition editorial resource tip (Table Talk) 2026-09-26',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-26',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email Nebraska Extension EAT Family Style resource-update tip (Table Talk) 2026-09-26
  {
    ct: 'tt-nebraskaext-20260926',
    appId: '6780714565',
    surface: 'Email Nebraska Extension EAT Family Style resource-update tip (Table Talk) 2026-09-26',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-26',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Table Talk blog CTAs follow the pattern `tt-web-blog-<slug>-sep26-v1`.
  // Generated per-post by tableTalkBlogCampaignToken(slug) — not individually listed.

  // ── VibeRater Social (6780704282) ────────────────────────────────────────
  {
    ct: 'vr-web-home-aug26-v1',
    appId: '6780704282',
    surface: 'Apps catalog card badge',
    path: '/apps/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'vr-web-app-aug26-v1',
    appId: '6780704282',
    surface: '/apps/vibe-rater/ AppCTA',
    path: '/apps/vibe-rater/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'vr-web-archetype-aug26-v1',
    appId: '6780704282',
    surface: '/archetypes/[slug]/ AppCTA',
    path: '/archetypes/*/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'vr-web-comparison-aug26-v1',
    appId: '6780704282',
    surface: '/compare/[slug]/ AppCTA',
    path: '/compare/*/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'vr-web-tool-aug26-v1',
    appId: '6780704282',
    surface: '/tools/[slug]/ AppCTA',
    path: '/tools/*/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'vr-web-llms-sep26-v1',
    appId: '6780704282',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Blog post CTAs — each post gets its own token via blogCampaignToken(slug).
  // They follow the pattern `vr-web-blog-<slug-fragment>-aug26-v1` and are not
  // individually listed here; they are validated structurally by the test suite.

  // ── Powell Prowl: Rate Chase (6775539250) ────────────────────────────────
  {
    ct: 'pp-web-card-sep26-v1',
    appId: '6775539250',
    surface: 'Apps catalog card badge',
    path: '/apps/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'pp-web-app-sep26-v1',
    appId: '6775539250',
    surface: '/apps/monetary-policy-independence-day/ AppCTA',
    path: '/apps/monetary-policy-independence-day/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'pp-w-fed-opinion-vibe',
    appId: '6775539250',
    surface: '/blog/fed-opinion-vibe/ inline body link',
    path: '/blog/fed-opinion-vibe/',
    channel: 'blog-inline',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'pp-w-best-satirical-ios-games',
    appId: '6775539250',
    surface: '/blog/best-satirical-ios-games/ inline body link',
    path: '/blog/best-satirical-ios-games/',
    channel: 'blog-inline',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'pp-web-llms-sep26-v1',
    appId: '6775539250',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },

  // ── EconByte: Daily Economics (6780714383) ───────────────────────────────
  {
    ct: 'eb-web-card-sep26-v1',
    appId: '6780714383',
    surface: 'Apps catalog card badge',
    path: '/apps/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'eb-checkout-dec26',
    appId: '6780714383',
    surface: 'Grocery checkout sample App Store link',
    path: '/play/econbyte-checkout/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-12-04',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'eb-web-app-sep26-v1',
    appId: '6780714383',
    surface: '/apps/econbyte/ AppCTA',
    path: '/apps/econbyte/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'eb-web-llms-sep26-v1',
    appId: '6780714383',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Council for Economic Education press / EconEdLink (literacy and classroom framing only) (2026-09-25)
  {
    ct: 'eb-econedlink-20260925',
    appId: '6780714383',
    surface: 'Email outreach EconEdLink / Council for Economic Education press (literacy and classroom framing)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Soft literacy email to Laura Adams / Money Girl (EconByte) (2026-09-25)
  {
    ct: 'eb_outreach_moneygirl_20260925',
    appId: '6780714383',
    surface: 'Email outreach Laura Adams / Money Girl (EconByte)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach IndieTools free listing ASC link (EconByte) (2026-09-25)
  {
    ct: 'eb-indietools-20260925',
    appId: '6780714383',
    surface: 'Email outreach IndieTools free listing (EconByte)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to 9to5Mac Indie App Spotlight — EconByte link (2026-09-25)
  {
    ct: 'eb-9to5mac-20260925',
    appId: '6780714383',
    surface: 'Email outreach 9to5Mac Indie App Spotlight (EconByte link)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Jump$tart Clearinghouse for an EconByte listing-process ask (2026-09-25)
  {
    ct: 'eb_outreach_jumpstart_20260925',
    appId: '6780714383',
    surface: 'Email outreach Jump$tart Clearinghouse (EconByte listing-process ask)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to NGPF info@ for an EconByte soft classroom intro (2026-09-25)
  {
    ct: 'eb_outreach_ngpf_20260925',
    appId: '6780714383',
    surface: 'Email outreach NGPF info@ (EconByte soft classroom intro)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Federal Reserve Education amanda.geiger@ for an EconByte soft classroom note (2026-09-25)
  {
    ct: 'eb_outreach_freded_20260925',
    appId: '6780714383',
    surface: 'Email outreach Federal Reserve Education amanda.geiger@ (EconByte soft classroom note)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to edshelf tool-submissions@ for an EconByte listing ask (2026-09-25)
  {
    ct: 'eb_outreach_edshelf_20260925',
    appId: '6780714383',
    surface: 'Email outreach edshelf tool-submissions@ (EconByte listing ask)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach LaunchFree free listing ASC link (EconByte) (2026-09-25)
  {
    ct: 'eb-launchfree-20260925',
    appId: '6780714383',
    surface: 'Email outreach LaunchFree free listing (EconByte)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Learnamic for an EconByte Standard process ask (2026-09-25)
  {
    ct: 'eb_outreach_learnamic_20260925',
    appId: '6780714383',
    surface: 'Email outreach Learnamic Standard process ask (EconByte)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach VibbleLaunch free listing ASC link (EconByte) (2026-09-25)
  {
    ct: 'eb-vibble-20260925',
    appId: '6780714383',
    surface: 'Email outreach VibbleLaunch free listing (EconByte)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Teacher Money Show for an EconByte soft literacy intro (2026-09-25)
  {
    ct: 'eb-teachermoney-20260925',
    appId: '6780714383',
    surface: 'Email outreach Teacher Money Show (EconByte soft literacy intro)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed EconByte square promo X original (2026-10-02)
  {
    ct: 'eb_promo_square_x_20261002',
    appId: '6780714383',
    surface: 'X original EconByte square promo 2026-10-02',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // EconByte blog CTAs follow the pattern `eb-web-blog-<slug>-sep26-v1`.
  // Generated per-post by econbyteBlogCampaignToken(slug) — not individually listed.

  // ── Dude, Where's This House? (6779785617) ───────────────────────────────
  {
    ct: 'dwh-web-card-sep26-v1',
    appId: '6779785617',
    surface: 'Homepage app card badge (client work section)',
    path: '/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'maintenance',
  },
  {
    ct: 'dwh-web-llms-sep26-v1',
    appId: '6779785617',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },

  // ── Last Human: Dodge the Bots (6808782611) ─────────────────────────────
  {
    ct: 'lh-web-card-sep26-v1',
    appId: '6808782611',
    surface: 'Apps catalog card badge',
    path: '/apps/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'lh-web-app-sep26-v1',
    appId: '6808782611',
    surface: '/apps/last-human/ AppCTA',
    path: '/apps/last-human/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'lh-web-llms-sep26-v1',
    appId: '6808782611',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'lh-web-privacy-sep26-v1',
    appId: '6808782611',
    surface: '/privacy/last-human/ launch status link',
    path: '/privacy/last-human/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-09-21',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // @DudleyAppDev memo creative X original posted Fri 2026-09-25
  {
    ct: 'lh_x_memo_20260925',
    appId: '6808782611',
    surface: 'X memo creative App Store campaign (2026-09-25)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // @DudleyAppDev offline creative X original posted Fri 2026-09-25
  {
    ct: 'lh_x_offline_20260925',
    appId: '6808782611',
    surface: 'X offline creative App Store campaign (2026-09-25)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human floor promo X post (2026-09-28)
  {
    ct: 'lh_promo_floor_x_20260928',
    appId: '6808782611',
    surface: 'X floor promo App Store campaign (2026-09-28)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-28',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human bots promo X post (2026-09-29)
  {
    ct: 'lh_promo_bots_x_20260929',
    appId: '6808782611',
    surface: 'X bots promo App Store campaign (2026-09-29)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-29',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human hr promo X post (2026-09-30)
  {
    ct: 'lh_promo_hr_x_20260930',
    appId: '6808782611',
    surface: 'X hr promo App Store campaign (2026-09-30)',
    path: 'x',
    channel: 'x',
    ppid: null,
    registeredAt: '2026-09-30',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human floor promo TikTok post (2026-09-28)
  {
    ct: 'lh_promo_floor_tt_20260928',
    appId: '6808782611',
    surface: 'TikTok floor promo App Store campaign (2026-09-28)',
    path: 'tiktok',
    channel: 'tiktok',
    ppid: null,
    registeredAt: '2026-09-28',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human bots promo TikTok post (2026-09-29)
  {
    ct: 'lh_promo_bots_tt_20260929',
    appId: '6808782611',
    surface: 'TikTok bots promo App Store campaign (2026-09-29)',
    path: 'tiktok',
    channel: 'tiktok',
    ppid: null,
    registeredAt: '2026-09-29',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human hr promo TikTok post (2026-09-30)
  {
    ct: 'lh_promo_hr_tt_20260930',
    appId: '6808782611',
    surface: 'TikTok hr promo App Store campaign (2026-09-30)',
    path: 'tiktok',
    channel: 'tiktok',
    ppid: null,
    registeredAt: '2026-09-30',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human floor promo Instagram post (2026-09-28)
  {
    ct: 'lh_promo_floor_ig_20260928',
    appId: '6808782611',
    surface: 'Instagram floor promo App Store campaign (2026-09-28)',
    path: 'instagram',
    channel: 'instagram',
    ppid: null,
    registeredAt: '2026-09-28',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human bots promo Instagram post (2026-09-29)
  {
    ct: 'lh_promo_bots_ig_20260929',
    appId: '6808782611',
    surface: 'Instagram bots promo App Store campaign (2026-09-29)',
    path: 'instagram',
    channel: 'instagram',
    ppid: null,
    registeredAt: '2026-09-29',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Proposed Last Human hr promo Instagram post (2026-09-30)
  {
    ct: 'lh_promo_hr_ig_20260930',
    appId: '6808782611',
    surface: 'Instagram hr promo App Store campaign (2026-09-30)',
    path: 'instagram',
    channel: 'instagram',
    ppid: null,
    registeredAt: '2026-09-30',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to TouchArcade tips@ for a Last Human editorial tip (2026-09-25)
  {
    ct: 'lh-toucharcade-20260925',
    appId: '6808782611',
    surface: 'Email outreach TouchArcade tips@ (Last Human)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Indie Dev Monday Look At Me — Last Human link in the studio pitch (2026-09-25)
  {
    ct: 'lh-idm-20260925',
    appId: '6808782611',
    surface: 'Email outreach Indie Dev Monday Look At Me (Last Human link in studio pitch)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Pocket Gamer reviews@ for a Last Human review tip (2026-09-25)
  {
    ct: 'lh-pocketgamer-20260925',
    appId: '6808782611',
    surface: 'Email outreach Pocket Gamer reviews@ (Last Human review tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to 148 Apps (Campbell Bird) for a Last Human app review submit (2026-09-25)
  {
    ct: 'lh_outreach_148apps_20260925',
    appId: '6808782611',
    surface: 'Email outreach 148 Apps Campbell Bird (Last Human app review submit)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email tip to Cult of Mac reviews@ (Last Human) (2026-09-25)
  {
    ct: 'lh_outreach_cultofmac_20260925',
    appId: '6808782611',
    surface: 'Email outreach Cult of Mac reviews@ (Last Human)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach IndieTools free listing / Path B ASC link (Last Human) (2026-09-25)
  {
    ct: 'lh-indietools-20260925',
    appId: '6808782611',
    surface: 'Email outreach IndieTools free listing Path B (Last Human)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Gamezebo editor@ for a Last Human review tip (2026-09-25)
  {
    ct: 'lh_outreach_gamezebo_20260925',
    appId: '6808782611',
    surface: 'Email outreach Gamezebo editor@ (Last Human review tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to AppSpy reviews@ for a Last Human tip (2026-09-25)
  {
    ct: 'lh_outreach_appspy_20260925',
    appId: '6808782611',
    surface: 'Email outreach AppSpy reviews@ (Last Human tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Siliconera tips@ for a Last Human soft tip (2026-09-25)
  {
    ct: 'lh-siliconera-20260925',
    appId: '6808782611',
    surface: 'Email outreach Siliconera tips@ (Last Human soft tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach LaunchFree free listing ASC link (Last Human) (2026-09-25)
  {
    ct: 'lh-launchfree-20260925',
    appId: '6808782611',
    surface: 'Email outreach LaunchFree free listing (Last Human)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach VibbleLaunch free listing ASC link (Last Human) (2026-09-25)
  {
    ct: 'lh-vibble-20260925',
    appId: '6808782611',
    surface: 'Email outreach VibbleLaunch free listing (Last Human)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Kodeco Podcast for a Last Human soft guest/tip (2026-09-25)
  {
    ct: 'lh_outreach_kodeco_20260925',
    appId: '6808782611',
    surface: 'Email outreach Kodeco Podcast (Last Human soft guest/tip)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email outreach to Launched (Charlie Chapman) for a Last Human soft guest ask (2026-09-25)
  {
    ct: 'lh_outreach_launched_20260925',
    appId: '6808782611',
    surface: 'Email outreach Launched Charlie Chapman (Last Human soft guest ask)',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-25',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Compile Swift guest form soft tip (Last Human) 2026-09-26
  {
    ct: 'lh_press_compileswift_20260926',
    appId: '6808782611',
    surface: 'Compile Swift guest form soft tip (Last Human) 2026-09-26',
    path: 'form',
    channel: 'form',
    ppid: null,
    registeredAt: '2026-09-26',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email Gamigion quiet release soft tip (Last Human) 2026-09-26
  {
    ct: 'lh_press_gamigion_20260926',
    appId: '6808782611',
    surface: 'Email Gamigion quiet release soft tip (Last Human) 2026-09-26',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-26',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  // Email Indie Game Website coverage tip (Last Human) 2026-09-26
  {
    ct: 'lh-indiegame-20260926',
    appId: '6808782611',
    surface: 'Email Indie Game Website coverage tip (Last Human) 2026-09-26',
    path: 'email',
    channel: 'email',
    ppid: null,
    registeredAt: '2026-09-26',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },

  // ── Packed Yet? Trip Checklist (6814598931) — live 2026-10-02 ───────────
  {
    ct: 'py-web-home',
    appId: '6814598931',
    surface: 'Apps catalog card badge',
    path: '/apps/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-10-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'py-web-app',
    appId: '6814598931',
    surface: '/apps/packed-yet/ AppCTA',
    path: '/apps/packed-yet/',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-10-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
  {
    ct: 'py-web-llms',
    appId: '6814598931',
    surface: 'llms.txt app link',
    path: '/llms.txt',
    channel: 'web',
    ppid: null,
    registeredAt: '2026-10-03',
    activatedAt: null,
    firstVerifiedAt: null,
    status: 'proposed',
  },
]);

// ---------------------------------------------------------------------------
// Derived lookup objects (built from the registry so they never drift)
// ---------------------------------------------------------------------------

// Flat list of all statically registered ct values — used by regression tests.
export const ALL_REGISTERED_TOKENS = Object.freeze(TOKEN_REGISTRY.map((r) => r.ct));

// Map: ct → appId — asserts every rendered href pairs the right token with the
// right app. A tabletalk-web-home on a VibeRater URL must fail.
export const CT_TO_APP_ID = Object.freeze(
  Object.fromEntries(TOKEN_REGISTRY.map((r) => [r.ct, r.appId]))
);

// Map: ct → path pattern — used to validate cross-page uniqueness.
// Patterns ending in /*/ are globs (one token shared across a template class).
export const CT_TO_PATH = Object.freeze(
  Object.fromEntries(TOKEN_REGISTRY.map((r) => [r.ct, r.path]))
);

// Blog token patterns — generated per-post, not statically listed.
// Each function below produces tokens matching these patterns.
export const BLOG_TOKEN_PATTERNS = Object.freeze([
  { pattern: /^vr-w-[a-z0-9]+(?:-[a-z0-9]+)*$/, appId: '6780704282' },
  { pattern: /^pp-w-[a-z0-9]+(?:-[a-z0-9]+)*$/, appId: '6775539250' },
  { pattern: /^eb-w-[a-z0-9]+(?:-[a-z0-9]+)*$/, appId: '6780714383' },
  { pattern: /^tt-w-[a-z0-9]+(?:-[a-z0-9]+)*$/, appId: '6780714565' },
]);

// Explicit template-class tokens allowed across many paths.
export const TEMPLATE_CLASS_TOKENS = Object.freeze(new Set([
  'vr-web-archetype-aug26-v1',
  'vr-web-comparison-aug26-v1',
  'vr-web-tool-aug26-v1',
]));

export function isTemplateClassToken(ct) {
  return TEMPLATE_CLASS_TOKENS.has(ct);
}

// First-party App Store IDs — any bare link to these in built output is a bug.
export const FIRST_PARTY_APP_IDS = Object.freeze([
  '6780704282', // VibeRater Social
  '6780714565', // Table Talk: Conversation Cards
  '6775539250', // Powell Prowl: Rate Chase
  '6780714383', // EconByte: Daily Economics
  '6779785617', // Dude, Where's This House?
  '6808782611', // Last Human: Dodge the Bots
  '6814598931', // Packed Yet? Trip Checklist
]);

// ---------------------------------------------------------------------------
// Placement token exports (named constants for call sites)
// ---------------------------------------------------------------------------

// Only include slugs that are verified against the live App Store URL.
// Table Talk uses the plain /app/id... path (no named slug confirmed yet).
const APP_STORE_SLUGS = Object.freeze({
  '6780704282': 'viberater-social',
  '6808782611': 'last-human-dodge-the-bots',
});

// Hyphens for site tokens; underscores for posted off-site cts such as lh_x_memo_20260925.
const TOKEN_PATTERN = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;
const PROVIDER_TOKEN_PATTERN = /^\d+$/;

export const PROVIDER_TOKEN = '128970277';

// Legacy named exports kept for back-compat with existing call sites.
export const VIBERATER_ASC_PROVIDER_TOKEN = PROVIDER_TOKEN;
export const TABLE_TALK_ASC_PROVIDER_TOKEN = PROVIDER_TOKEN;

const APP_STORE_PROVIDER_TOKENS = Object.freeze({
  '6780704282': PROVIDER_TOKEN, // VibeRater Social
  '6780714565': PROVIDER_TOKEN, // Table Talk: Conversation Cards
  '6775539250': PROVIDER_TOKEN, // Powell Prowl: Rate Chase
  '6780714383': PROVIDER_TOKEN, // EconByte: Daily Economics
  '6779785617': PROVIDER_TOKEN, // Dude, Where's This House?
  '6808782611': PROVIDER_TOKEN, // Last Human: Dodge the Bots
  '6814598931': PROVIDER_TOKEN, // Packed Yet? Trip Checklist
});

// Placement token sets — keyed by app, grouped by surface.
// Every value maps 1-to-1 to a row in TOKEN_REGISTRY above.

export const TABLE_TALK_ASC_TOKENS = Object.freeze({
  // Preserve exact live-deployed token values — do not rename or reassign.
  homeCard:  'tabletalk-web-home',   // Apps catalog card badge
  samePageX: 'tt-play-x',
  samePageFriend: 'tt-play-friend',
  samePageQr: 'tt-play-qr',
  wouldYouRatherPlay: 'tt-play-rather',
  clipBikeFeelings: 'tt-clip-bike-feelings',
  clipFlatPack: 'tt-clip-flat-pack',
  clipMaskDinosaur: 'tt-clip-mask-dinosaur',
  clipFridgeTeapot: 'tt-clip-fridge-teapot',
  clipMews: 'tt-clip-mews',
  clipWitness: 'tt-clip-witness',
  clipPhone: 'tt-clip-phone',
  clipVampire: 'tt-clip-vampire',
  clipPepperoni: 'tt-clip-pepperoni',
  clipYesterday: 'tt-clip-yesterday',
  clipSlowestRace: 'tt-clip-slowest-race',
  clipDeparture: 'tt-clip-departure',
  clipSquirrel: 'tt-clip-squirrel',
  clipChipButty: 'tt-clip-chip-butty',
  clipSeconds: 'tt-clip-seconds',
  clipBoat: 'tt-clip-boat',
  gameNight: 'tt-game-night',
  gameNightQr: 'tt-game-night-qr',
  samePagePlay: 'tt-play-same-page',
  samePageGame: 'tt-game-same-page',
  samePagePrint: 'tt-print-same-page',
  appDetail: 'tabletalk-web-app',    // /apps/table-talk/ page CTA (live, deployed)
  // Hero is a new placement added Sep 2026 (was not on the previous homepage).
  homeHero:  'tt-web-hero-sep26-v1', // homepage hero primary CTA (new)
  // Off-site TikTok surface — one-off dated token, not a blog slug generator.
  tiktok:    'tabletalk-tiktok-20260910',
  // Off-site X collector surfaces — one-off dated tokens, not a blog slug generator.
  xCollector: 'tabletalk-x-collector-20260914',
  xCollector20260924: 'tabletalk-x-collector-20260924',
  // Off-site square promo surfaces — one-off dated tokens, not a blog slug generator.
  xPromoSquare20261001: 'tt_promo_square_x_20261001',
  ttPromoSquare20261001: 'tt_promo_square_tt_20261001',
  igPromoSquare20261001: 'tt_promo_square_ig_20261001',
  llms:       'tt-web-llms-sep26-v1',
  // Off-site email outreach — one-off dated tokens, not a blog slug generator.
  outreachPartypro20260925: 'tt_outreach_partypro_20260925',
  outreachIndieDevMonday20260925: 'tt-idm-20260925',
  outreachTidbits20260925: 'tt_outreach_tidbits_20260925',
  outreachMacstories20260925: 'tt-macstories-20260925',
  outreachIndietools20260925: 'tt-indietools-20260925',
  // Studio IndieTools listing. Registry is one ct → one appId; Table Talk is the exemplar.
  outreachIndietoolsStudio20260925: 'tt-indietools-studio-0925',
  outreachFamilydinnerproject20260925: 'tt-familydinner-20260925',
  outreachSixcolors20260925: 'tt_outreach_sixcolors_20260925',
  outreach9to5mac20260925: 'tt-9to5mac-20260925',
  outreachMsextension20260925: 'tt-msextension-20260925',
  outreachLaunchfree20260925: 'tt-launchfree-20260925',
  // Studio LaunchFree listing. Registry is one ct → one appId; Table Talk is the exemplar.
  outreachLaunchfreeStudio20260925: 'tt-launchfree-studio-0925',
  outreachMoneyprodigy20260925: 'tt-moneyprodigy-20260925',
  outreachVibblelaunch20260925: 'tt-vibble-20260925',
  // Studio VibbleLaunch listing. Registry is one ct → one appId; Table Talk is the exemplar.
  outreachVibblelaunchStudio20260925: 'tt-vibble-studio-20260925',
  outreachGourmethost20260925: 'tt-gourmethost-20260925',
  outreachBgbarrage20260925: 'tt_outreach_bgbarrage_20260925',
  outreachDinnerplan20260925: 'tt-dinnerplan-20260925',
  outreachBettyeatz20260925: 'tt_outreach_bettyeatz_20260925',
  outreachCommonsensemedia20260925: 'tt-commonsensemedia-0925',
  outreachAppaddict20260925: 'tt_outreach_appaddict_20260925',
  outreachIdownloadblog20260925: 'tt-idownloadblog-20260925',
  outreachWhileentertaining20260925: 'tt-whileentertain-0925',
  pressDicetower20260926: 'tt_press_dicetower_20260926',
  outreachRealmomnutrition20260926: 'tt-realmom-20260926',
  outreachNebraskaextension20260926: 'tt-nebraskaext-20260926',
});

export const VIBERATER_ASC_TOKENS = Object.freeze({
  home:       'vr-web-home-aug26-v1',       // Apps catalog card badge
  appDetail:  'vr-web-app-aug26-v1',        // /apps/vibe-rater/ page CTA
  archetype:  'vr-web-archetype-aug26-v1',  // /archetypes/[slug]/ CTA
  comparison: 'vr-web-comparison-aug26-v1', // /compare/[slug]/ CTA
  tool:       'vr-web-tool-aug26-v1',       // /tools/[slug]/ CTA
  llms:       'vr-web-llms-sep26-v1',       // llms.txt app link
});

export const POWELL_PROWL_ASC_TOKENS = Object.freeze({
  homeCard:         'pp-web-card-sep26-v1',                     // Apps catalog card badge
  appDetail:        'pp-web-app-sep26-v1',                      // /apps/monetary-policy-independence-day/ CTA
  blogFedOpinion:   'pp-w-fed-opinion-vibe',            // /blog/fed-opinion-vibe/ inline link
  blogBestSatirical:'pp-w-best-satirical-ios-games',    // /blog/best-satirical-ios-games/ inline link
  llms:             'pp-web-llms-sep26-v1',                     // llms.txt app link
});

export const ECONBYTE_ASC_TOKENS = Object.freeze({
  homeCard:  'eb-web-card-sep26-v1', // Apps catalog card badge
  appDetail: 'eb-web-app-sep26-v1',  // /apps/econbyte/ CTA
  llms:      'eb-web-llms-sep26-v1', // llms.txt app link
  // Off-site email outreach — one-off dated token, not a blog slug generator.
  outreachEconedlink20260925: 'eb-econedlink-20260925',
  outreachMoneygirl20260925: 'eb_outreach_moneygirl_20260925',
  outreachIndietools20260925: 'eb-indietools-20260925',
  outreach9to5mac20260925: 'eb-9to5mac-20260925',
  outreachJumpstart20260925: 'eb_outreach_jumpstart_20260925',
  outreachNgpf20260925: 'eb_outreach_ngpf_20260925',
  outreachFreded20260925: 'eb_outreach_freded_20260925',
  outreachEdshelf20260925: 'eb_outreach_edshelf_20260925',
  outreachLaunchfree20260925: 'eb-launchfree-20260925',
  outreachLearnamic20260925: 'eb_outreach_learnamic_20260925',
  outreachVibblelaunch20260925: 'eb-vibble-20260925',
  outreachTeachermoney20260925: 'eb-teachermoney-20260925',
  // Off-site square promo — one-off dated token, not a blog slug generator.
  xPromoSquare20261002: 'eb_promo_square_x_20261002',
});

export const DUDE_WHERES_ASC_TOKENS = Object.freeze({
  homeCard: 'dwh-web-card-sep26-v1', // homepage app card badge (client work section)
  llms: 'dwh-web-llms-sep26-v1',     // llms.txt app link
});

export const LAST_HUMAN_ASC_TOKENS = Object.freeze({
  homeCard: 'lh-web-card-sep26-v1',
  appDetail: 'lh-web-app-sep26-v1',
  llms: 'lh-web-llms-sep26-v1',
  privacy: 'lh-web-privacy-sep26-v1',
  // Off-site X originals — one-off dated tokens, not a blog slug generator.
  xMemo20260925: 'lh_x_memo_20260925',
  xOffline20260925: 'lh_x_offline_20260925',
  xPromoFloor20260928: 'lh_promo_floor_x_20260928',
  xPromoBots20260929: 'lh_promo_bots_x_20260929',
  xPromoHr20260930: 'lh_promo_hr_x_20260930',
  ttPromoFloor20260928: 'lh_promo_floor_tt_20260928',
  ttPromoBots20260929: 'lh_promo_bots_tt_20260929',
  ttPromoHr20260930: 'lh_promo_hr_tt_20260930',
  igPromoFloor20260928: 'lh_promo_floor_ig_20260928',
  igPromoBots20260929: 'lh_promo_bots_ig_20260929',
  igPromoHr20260930: 'lh_promo_hr_ig_20260930',
  // Off-site email outreach — one-off dated tokens, not a blog slug generator.
  outreachToucharcade20260925: 'lh-toucharcade-20260925',
  outreachIndieDevMonday20260925: 'lh-idm-20260925',
  outreachPocketgamer20260925: 'lh-pocketgamer-20260925',
  outreach148apps20260925: 'lh_outreach_148apps_20260925',
  outreachCultofmac20260925: 'lh_outreach_cultofmac_20260925',
  outreachIndietools20260925: 'lh-indietools-20260925',
  outreachGamezebo20260925: 'lh_outreach_gamezebo_20260925',
  outreachAppspy20260925: 'lh_outreach_appspy_20260925',
  outreachSiliconera20260925: 'lh-siliconera-20260925',
  outreachLaunchfree20260925: 'lh-launchfree-20260925',
  outreachVibblelaunch20260925: 'lh-vibble-20260925',
  outreachKodeco20260925: 'lh_outreach_kodeco_20260925',
  outreachLaunched20260925: 'lh_outreach_launched_20260925',
  pressCompileswift20260926: 'lh_press_compileswift_20260926',
  pressGamigion20260926: 'lh_press_gamigion_20260926',
  outreachIndiegamewebsite20260926: 'lh-indiegame-20260926',
});

export const PACKED_YET_ASC_TOKENS = Object.freeze({
  homeCard: 'py-web-home',
  appDetail: 'py-web-app',
  llms: 'py-web-llms',
});

export const LLMS_APP_STORE_TOKENS = Object.freeze({
  '6780704282': VIBERATER_ASC_TOKENS.llms,
  '6780714565': TABLE_TALK_ASC_TOKENS.llms,
  '6775539250': POWELL_PROWL_ASC_TOKENS.llms,
  '6780714383': ECONBYTE_ASC_TOKENS.llms,
  '6779785617': DUDE_WHERES_ASC_TOKENS.llms,
  '6808782611': LAST_HUMAN_ASC_TOKENS.llms,
  '6814598931': PACKED_YET_ASC_TOKENS.llms,
});

export const HOME_APP_STORE_TOKENS = Object.freeze({
  '6780704282': VIBERATER_ASC_TOKENS.home,
  '6780714565': TABLE_TALK_ASC_TOKENS.homeCard,
  '6775539250': POWELL_PROWL_ASC_TOKENS.homeCard,
  '6780714383': ECONBYTE_ASC_TOKENS.homeCard,
  '6779785617': DUDE_WHERES_ASC_TOKENS.homeCard,
  '6808782611': LAST_HUMAN_ASC_TOKENS.homeCard,
  '6814598931': PACKED_YET_ASC_TOKENS.homeCard,
});

// ---------------------------------------------------------------------------
// Token generators for blog post CTAs
// Apple's campaign-link ct limit is 30 characters. Prefix + "-w-" leaves 25
// characters for a readable slug fragment. Drop middle words before cutting
// a word so nearby posts stay distinct.
// ---------------------------------------------------------------------------

export const CT_MAX_LENGTH = 30;

const BLOG_TOKEN_STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'for', 'and', 'or',
  'can', 'do', 'does', 'did', 'what', 'is', 'are', 'was',
  'your', 'you', 'my', 'me', 'how', 'why', 'should', 'when',
  'if', 'still', 'with', 'from', 'by', 'get', 'made', 'it', 'that', 'this',
]);

export function shortBlogToken(prefix, slug) {
  const safe = String(slug ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (!safe) throw new Error('Blog slug is required for a campaign token');
  const head = `${prefix}-w-`;
  const budget = CT_MAX_LENGTH - head.length;
  if (safe.length <= budget) return head + safe;
  const words = safe.split('-').filter(Boolean);
  const last = words[words.length - 1];
  let pool = words.slice(0, -1).filter((word) => !BLOG_TOKEN_STOP_WORDS.has(word));
  if (!pool.length) pool = words.slice(0, -1);
  const kept = [];
  for (const word of pool) {
    const trial = [...kept, word, last].join('-');
    if (trial.length <= budget) kept.push(word);
  }
  let body = [...kept, last].join('-');
  if (body.length > budget) {
    body = kept[0] ? `${kept[0]}-${last}` : last;
    if (body.length > budget) body = body.slice(0, budget).replace(/-+$/g, '');
  }
  const token = head + body;
  if (!body || token.length > CT_MAX_LENGTH) {
    throw new Error(`Campaign token exceeds ${CT_MAX_LENGTH} characters`);
  }
  return token;
}

/** Per-post VibeRater blog CTA token. Pattern: vr-w-<slug> */
export function blogCampaignToken(slug) {
  return shortBlogToken('vr', slug);
}

/** Per-post Powell Prowl blog CTA token. Pattern: pp-w-<slug> */
export function powellProwlBlogCampaignToken(slug) {
  return shortBlogToken('pp', slug);
}

/** Per-post EconByte blog CTA token. Pattern: eb-w-<slug> */
export function econbyteBlogCampaignToken(slug) {
  return shortBlogToken('eb', slug);
}

/** Per-post Table Talk blog CTA token. Pattern: tt-w-<slug> */
export function tableTalkBlogCampaignToken(slug) {
  return shortBlogToken('tt', slug);
}

function normalizeLogicalPath(path) {
  const p = String(path ?? '').trim();
  if (!p) return '/';
  const noIndex = p.replace(/index\.html$/, '');
  const withLeading = noIndex.startsWith('/') ? noIndex : `/${noIndex}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function blogSlugFromPath(path) {
  const logical = normalizeLogicalPath(path);
  const m = logical.match(/^\/blog\/([^/]+)\/$/);
  return m ? m[1] : null;
}

// Deterministic expected blog token for one specific page slug + app id.
// Returns null when the path/app pair does not map to a generated blog token.
export function expectedBlogTokenForPathAndApp(path, appId) {
  const slug = blogSlugFromPath(path);
  if (!slug) return null;
  if (appId === '6780704282') return blogCampaignToken(slug);
  if (appId === '6775539250') return powellProwlBlogCampaignToken(slug);
  if (appId === '6780714383') return econbyteBlogCampaignToken(slug);
  if (appId === '6780714565') return tableTalkBlogCampaignToken(slug);
  return null;
}

// Resolve a token by registry row or blog-token rule.
// Returns:
// - { kind: 'static', ct, appId, path, status, ... } for static TOKEN_REGISTRY rows
// - { kind: 'blog-dynamic', ct, appId } for generated blog tokens matching a pattern
// - null for unknown/improvised ct values
export function resolveTokenDefinition(ct) {
  const row = TOKEN_REGISTRY.find((r) => r.ct === ct);
  if (row) return { kind: 'static', ...row };
  for (const rule of BLOG_TOKEN_PATTERNS) {
    if (rule.pattern.test(ct)) return { kind: 'blog-dynamic', ct, appId: rule.appId };
  }
  return null;
}

// For blog paths, validates whether this ct is the exact deterministic token
// expected for this path/app pair. Returns false for non-blog paths/apps.
export function isExactExpectedBlogToken(ct, path, appId) {
  const expected = expectedBlogTokenForPathAndApp(path, appId);
  return expected !== null && ct === expected;
}

/**
 * Validates placement of blog-dynamic campaign tokens on a rendered page.
 * Blog-dynamic tokens may only appear on /blog/<slug>/ and must exactly match
 * the deterministic token for that slug+app pair.
 *
 * @returns {{ ok: true } | { ok: false, reason: string }}
 */
export function validateBlogDynamicTokenPlacement(ct, logicalPath, appId) {
  const def = resolveTokenDefinition(ct);
  if (!def || def.kind !== 'blog-dynamic') return { ok: true };

  const normalized = normalizeLogicalPath(logicalPath);
  const slug = blogSlugFromPath(normalized);
  if (!slug) {
    return {
      ok: false,
      reason: `blog-dynamic ct="${ct}" on non-blog path "${normalized}" (must be /blog/<slug>/)`,
    };
  }

  if (!isExactExpectedBlogToken(ct, normalized, appId)) {
    return {
      ok: false,
      reason: `blog-dynamic ct="${ct}" on ${normalized} does not match expected slug+app token for app ${appId}`,
    };
  }

  return { ok: true };
}

// ---------------------------------------------------------------------------
// Core URL builder
// ---------------------------------------------------------------------------

export function validateProviderToken(providerToken) {
  if (!providerToken || !PROVIDER_TOKEN_PATTERN.test(providerToken)) {
    throw new Error('A numeric provider token is required');
  }
  return providerToken;
}

export function appStoreCampaignUrl(appStoreId, campaignToken) {
  if (!appStoreId) return '';
  if (!campaignToken || !TOKEN_PATTERN.test(campaignToken)) {
    throw new Error('A lowercase campaign token is required');
  }
  if (campaignToken.length > CT_MAX_LENGTH) {
    throw new Error(`Campaign token exceeds ${CT_MAX_LENGTH} characters`);
  }
  const providerToken = validateProviderToken(APP_STORE_PROVIDER_TOKENS[appStoreId]);
  const slug = APP_STORE_SLUGS[appStoreId];
  const path = slug ? `/us/app/${slug}/id${appStoreId}` : `/app/id${appStoreId}`;
  return `https://apps.apple.com${path}?pt=${providerToken}&ct=${encodeURIComponent(campaignToken)}&mt=8`;
}
