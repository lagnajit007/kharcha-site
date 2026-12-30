export const SIGNING_CERT_SHA256 =
  "abd702fcfb931c020a1f3bae91f65d575c1f8b6332155fb9192eca21a2ce06b9";

export const RELEASES = [
  {
    "tag": "v1.0.3",
    "name": "Kharcha v1.0.3",
    "versionCode": null,
    "date": "31 Dec 2026",
    "sizeMb": "83.5 MB",
    "sha256": "085ff2f0d9d15582c134f5200cb6924a715ad1dc297adbe8e65a2164869568f4",
    "prerelease": false,
    "latest": true,
    "summary": "Android version code 12. This update does not change the database schema.",
    "changes": [
      "Pressing a payment now highlights the full row inside its card, while the text keeps its spacing.",
      "Refund amounts are easier to read in dark mode. Refunds use the same payment details surface as other payments, and hiding amounts also hides the original price in a linked refund.",
      "Monthly Recap and receipt previews have smooth rounded corners. The weekly chart opens with the selected day in view.",
      "Home highlights stack at larger text sizes so category and item names have more room.",
      "Kharcha.apk (sideload, 87,572,023 bytes): sha256:085ff2f0d9d15582c134f5200cb6924a715ad1dc297adbe8e65a2164869568f4"
    ]
  },
  {
    "tag": "v1.0.2",
    "name": "Kharcha v1.0.2",
    "versionCode": 11,
    "date": "30 Dec 2026",
    "sizeMb": "83.5 MB",
    "sha256": "84a505b7466613ea1906b13439758175024f314dfb360bf34cb57e0aeb1771ef",
    "prerelease": false,
    "latest": false,
    "summary": "Polish and UX release building on v1.0.1 (versionCode 10). No database schema migrations — existing encrypted data and backups upgrade seamlessly in place.",
    "changes": [
      "Interactive Home NoticeStack (9d76bf1, 0e0c68e, 713740e): Stacked notice deck with 12 dp upward peeking edges in light & dark mode, X and horizontal swipe-to-dismiss with slide+fade exit, smooth spring promotion of the next card, long-press / tap-to-expand vertical list, quiet unified <TextButton chevron> actions, and per-month recap banner dismiss.",
      "Smooth Sheets & Inline Split Editing (9c40226):",
      "Clean 32 dp top clipping on Add payment, Tag sheet, and Payment details.",
      "Replaced Payment details overflow menu with a circular Delete button beside Edit (soft-delete with 5 s Undo).",
      "Inline editable ItemSplitTree inside Payment details (+ Split into items, Edit split, row removal, + New item).",
      "Removed trailing three-dots menus from Payments tab rows for balanced alignment.",
      "Replaced nested New person modal in OwedForm with an inline card.",
      "Unrecognised SMS Resolution (9c40226): \"Add by hand\" pre-fills the SMS date & snippet preview, clears the message on Save (and restores on Undo), and leaves it untouched on Cancel."
    ]
  },
  {
    "tag": "v1.0.1",
    "name": "Kharcha v1.0.1",
    "versionCode": 10,
    "date": "30 Dec 2026",
    "sizeMb": "83.5 MB",
    "sha256": "a2a117f79824725646b9b96602ef2aa3a43c22514de10e482cef95657dffca10",
    "prerelease": false,
    "latest": false,
    "summary": "Production polish release building on v1.0.0 (versionCode 9). No database schema migrations — existing encrypted data and backups upgrade seamlessly in place.",
    "changes": [
      "New Brand Icons & Wise-Inspired Splash: Normalized rupee mark, Android adaptive & monochrome themed icons, and crisp light/dark splash reveal with reduced-motion support (d2b5e1d).",
      "UX Polish & Cleaner Hierarchy:",
      "Unified glossary (Owed to me everywhere, docs/audits/declutter.md, 46bf8b4).",
      "Plain text-sindoor (spend up) / text-credit (spend down) comparison deltas without pill backgrounds on Home, Recap, and Item stats (44c8be2).",
      "P0/P1/P2 fixes: Back-stack safety, Credit Undo, PickerSheet/DeleteDataSheet migrated to AppBottomSheetModal, cold-start skeleton, honest GitHub Issues feedback copy, Change PIN flow, non-overlapping ItemSplitTree stepper, and cleaner PaymentDetail / Items / Recap (70aaf6a, ead40ce, 7d25646).",
      "Double-Entry Prevention, Credits, Full Merchant Names & Smart Alerts:",
      "24-hour ambiguous duplicate review banner (Merge / Keep both) + dangling ref cleanup + soft pre-save duplicate confirmation in Add payment (5bd2c43, 49c664c).",
      "Automatic fuller payee name upgrade on merge (fixes 16-char bank SMS truncation like \"Kainath Ice Crea\" → \"Kainath Ice Cream\") while protecting user-confirmed names."
    ]
  },
  {
    "tag": "v1.0.0",
    "name": "Kharcha v1.0.0",
    "versionCode": 9,
    "date": "30 Dec 2026",
    "sizeMb": "83.7 MB",
    "sha256": "4bbdb88c09c5b7b96ff8ac0372227c57c264450050ef005b6f9cff8f26f618ed",
    "prerelease": false,
    "latest": false,
    "summary": "Package ID: app.kharcha.android",
    "changes": [
      "Cohesive v4 visual system: Edge-to-edge OverviewWash gradient in light and dark modes, 22px screen-title header hierarchy (registered in tailwind-merge), generous spacing, and smooth GPU-composited DockFade behind the floating capsule dock.",
      "Clean empty states: Empty Home and Payments screens show only the illustration, heading, sub-heading, and action button (no ₹0 hero, month picker, or filter bar until data exists).",
      "Consolidated Payments filters & day cards: Single 48×48 circular icon-only filter button beside the search bar opening a section-wise FilterSheet (Status, Date range, Type, Categories, Merchant, Amount with ₹500+, Payment app), plus rounded day-group cards matching Home.",
      "Keypad-first Add Payment & seamless sheets: Instant amount keypad, quick amounts, Paid via pills, collapsed \"Shop, items and notes\" row with chevron, and matched surfaceClassName sheet backgrounds eliminating top-strip seams on Add payment and Tag Sheet.",
      "Active-week Monthly Recap chart: WeeklySpend redesigned with capsule tracks, rounded lime fills, aligned Y-axis ticks, and automatic shift to the latest active 7-day window when the last 7 calendar days have zero spend.",
      "Immediate Items breakdowns: Unlocks once 1 payment is tagged (with a quiet hint until 5 are tagged), keeping Shops, Apps, Goals, and habit limits accessible without hiding real data.",
      "Local privacy & release bridge: Encrypted SQLCipher DB, Argon2id + AES-256-GCM .kharcha backups, app lock with PIN/biometrics and FLAG_SECURE, and GitHub Actions release dispatch bridging lagnajit007/kharcha with lagnajit007/kharcha-site.",
      "Jest: 73/74 suites (368/369 tests) in parallel (perf.test.ts: homeMs: 47 ms, searchMs: 29 ms, receiptMs: 11 ms, sms1000Ms: 4,887 ms, home20kMs: 56 ms, search20kMs: 85 ms). src/capture/ingest.test.ts passed 21/21 in 6,030 ms in isolation."
    ]
  },
  {
    "tag": "v1.0.0-beta.3",
    "name": "Kharcha 1.0.0-beta.3",
    "versionCode": 6,
    "date": "7 Dec 2026",
    "sizeMb": "83.8 MB",
    "sha256": "023bec3cf1b5fa40a946f09715c5abd6e9c67ac08dbd6d379f779d350eaa842b",
    "prerelease": false,
    "latest": false,
    "summary": "Kharcha Android Beta (1.0.0-beta.3, versionCode 6) refines the six core screens (Home, Payments, Items, Add payment, Payment detail, and Owed to me) with calmer hierarchy, clear dark-mode separation, and unified navigation.",
    "changes": [
      "Docked center lime + button in Home · Payments · [+] · Items navigation (replaces the floating + Add payment pill).",
      "Home MoneyCard with inline month picker, day pace / previous-month comparison pill, elapsed progress bar, Owed to me card with settlement timeline, comparison deltas on stat tiles, and compact 5-row Recent list.",
      "Payments All | To tag segmented filter with haldi badge, neutral current-month chip, ₹X spent day totals, and swipe actions (Owed and 5-second undoable Delete).",
      "Items 5-segment progress card, Items | Categories segmented toggle, clean share percentage bars, and local 3D clay empty/locked illustrations.",
      "Redesigned Add payment, Payment detail, and Owed to me sheets with dashed hairline dividers, live payee autocomplete, uniform 56dp rows (Paid with, Date, Note), header menu delete with Undo, and Linear-style 1px elbow split tree.",
      "Delayed 400ms skeletons, 160ms month-switch fade, and cancellable inline SMS import progress row."
    ]
  },
  {
    "tag": "v1.0.0-beta.2",
    "name": "Kharcha 1.0.0-beta.2",
    "versionCode": null,
    "date": "7 Dec 2026",
    "sizeMb": "83.7 MB",
    "sha256": "8562be03e6ff30e4b276b3342e9588073199208427b48bea61c032b4ccc16863",
    "prerelease": false,
    "latest": false,
    "summary": "Direct offline + local bank SMS capture APK for Android (app.kharcha.android).",
    "changes": [
      "12-word BIP-39 recovery phrase backup & share-sheet export (Spec 08): Encrypted .kharcha backup via 12-word phrase (with 3-word confirm) or password, one-tap Android Share Sheet export, SAF folder backup warnings, 5-failure restore cooldown, and CSV statement rebuild fallback.",
      "Capture fallbacks & bank CSV import (Spec 05): Running (bank, last4) balance-gap alerts on Home, battery optimization helper, and Indian bank statement CSV import.",
      "Itemized split tree & quick payment UX (Specs 03–04): Linear-style vertical ItemSplitTree inside Add payment & Payment detail, ranked 3 suggested item chips + searchable More picker, collapsible notes, and capped day groups on Payments.",
      "Navigation, swipeable onboarding & micro-craft (Specs 01–02, 07): Contextual 1-line headers, swipeable 3-step Welcome carousel (Replay intro), 5-second undoable shop/item merges, backup reminder nudges, and Quick Settings tile."
    ]
  },
  {
    "tag": "v1.0.0-beta.1",
    "name": "Kharcha Android 1.0.0-beta.1",
    "versionCode": null,
    "date": "7 Dec 2026",
    "sizeMb": "83.6 MB",
    "sha256": "9f1f5897dbf220c7d19e863f1abe8609e811799b1925f574c11cced5516e2a92",
    "prerelease": false,
    "latest": false,
    "summary": "1. Download Kharcha.apk on Android and open it. Allow Install unknown apps for your browser or Files app if prompted.",
    "changes": [
      "SHA-256 (Kharcha.apk): 9f1f5897dbf220c7d19e863f1abe8609e811799b1925f574c11cced5516e2a92",
      "On-device Bank SMS capture (optional) & CSV export: Direct sideload release enables local bank/UPI SMS parsing (READ_SMS, RECEIVE_SMS) and 15-column CSV export (Category and Source included).",
      "Capture-gap UX: Fast manual payment entry (focused numeric amount, last-used UPI app preselected, shop chips, 1-tap item chips), optional Evening check-in reminder (off by default), and calm dismissible 3-day SMS-gap prompt on Home.",
      "Redesigned Split Expense tree: Visual parent-to-share tree with live balance status, Split equally people counter, Add person, explicit paise remainder handling, itemized recovery action, and 5-second Undo snackbar.",
      "Security & Accessibility fixes: Encrypted SQLCipher DB, Argon2id + AES-256-GCM .kharcha backups, FLAG_SECURE, reboot-safe PIN lockout throttling, hidden Android LockScreen accessibility subtree, spoken rupee formatting, and clean 200% font scaling.",
      "Permissions: READ_SMS & RECEIVE_SMS are optional and only parsed locally if you opt in. POST_NOTIFICATIONS powers optional reminders/prompts. USE_BIOMETRIC supports optional App Lock. INTERNET is used only when you tap Check for updates or Send feedback.",
      "Known limitations: Tested on V2511 (Android 16); budget/low-RAM (<= 3 GB RAM) multi-device verification and live TalkBack audio cadence review are pending external hardware/owner checks (see docs/BLOCKED.md)."
    ]
  }
];
