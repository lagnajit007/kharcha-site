export const SIGNING_CERT_SHA256 =
  "abd702fcfb931c020a1f3bae91f65d575c1f8b6332155fb9192eca21a2ce06b9";

export const RELEASES = [
  {
    tag: "v1.0.0-beta.3",
    name: "Kharcha 1.0.0-beta.3",
    versionCode: 6,
    date: "7 Dec 2026",
    sizeMb: "83.8 MB",
    sha256:
      "023bec3cf1b5fa40a946f09715c5abd6e9c67ac08dbd6d379f779d350eaa842b",
    latest: true,
    summary:
      "Refines the six core screens (Home, Payments, Items, Add payment, Payment detail, and Owed to me) with calmer hierarchy, clear dark-mode separation, and unified navigation.",
    changes: [
      "Docked center lime + button in Home · Payments · [+] · Items navigation (replaces the floating + Add payment pill).",
      "Home MoneyCard with inline month picker, day pace and previous-month comparison pill, elapsed progress bar, Owed to me card with settlement timeline, comparison deltas on stat tiles, and compact 5-row Recent list.",
      "Payments All | To tag segmented filter with haldi badge, neutral current-month chip, day spent totals, and swipe actions (Owed and 5-second undoable Delete).",
      "Items 5-segment progress card, Items | Categories segmented toggle, clean share percentage bars, and local 3D clay empty/locked illustrations.",
      "Redesigned Add payment, Payment detail, and Owed to me sheets with dashed hairline dividers, live payee autocomplete, uniform 56dp rows (Paid with, Date, Note), header menu delete with Undo, and elbow split tree.",
      "Delayed 400ms skeletons, 160ms month-switch fade, and cancellable inline SMS import progress row.",
    ],
  },
  {
    tag: "v1.0.0-beta.2",
    name: "Kharcha 1.0.0-beta.2",
    versionCode: 5,
    date: "7 Dec 2026",
    sizeMb: "83.7 MB",
    sha256:
      "8562be03e6ff30e4b276b3342e9588073199208427b48bea61c032b4ccc16863",
    latest: false,
    summary:
      "Adds encrypted 12-word recovery phrase backups, bank statement CSV import, and quick itemized split flows.",
    changes: [
      "Encrypted .kharcha backup via 12-word BIP-39 recovery phrase (with 3-word confirm) or password, one-tap Android Share Sheet export, SAF folder backup warnings, 5-failure restore cooldown, and CSV statement rebuild fallback.",
      "Running (bank, last4) balance-gap alerts on Home, battery optimization helper, and Indian bank statement CSV import.",
      "Linear-style vertical ItemSplitTree inside Add payment & Payment detail, ranked 3 suggested item chips + searchable More picker, collapsible notes, and capped day groups on Payments.",
      "Contextual 1-line headers, swipeable 3-step Welcome carousel (Replay intro), 5-second undoable shop/item merges, backup reminder nudges, and Quick Settings tile.",
    ],
  },
  {
    tag: "v1.0.0-beta.1",
    name: "Kharcha 1.0.0-beta.1",
    versionCode: 4,
    date: "6 Dec 2026",
    sizeMb: "83.6 MB",
    sha256:
      "9f1f5897dbf220c7d19e863f1abe8609e811799b1925f574c11cced5516e2a92",
    latest: false,
    summary:
      "First public direct-sideload Android beta with optional on-device bank SMS capture, encrypted local storage, and itemized splits.",
    changes: [
      "Optional local bank/UPI SMS parsing (READ_SMS, RECEIVE_SMS) and 15-column CSV export with Category and Source.",
      "Fast manual payment entry with focused numeric amount, last-used UPI app preselected, shop chips, 1-tap item chips, optional Evening check-in reminder (off by default), and dismissible 3-day SMS-gap prompt.",
      "Visual parent-to-share Split Expense tree with live balance status, Split equally counter, Add person, explicit paise remainder handling, and 5-second Undo snackbar.",
      "Encrypted SQLCipher DB, Argon2id + AES-256-GCM .kharcha backups, FLAG_SECURE, reboot-safe PIN lockout throttling, spoken rupee formatting, and clean 200% font scaling.",
    ],
  },
];
