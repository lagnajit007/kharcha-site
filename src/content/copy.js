export const faq = [
  [
    "Is Kharcha really free?",
    "Yes. It is free while in beta, with no ads and no subscription. If that ever changes, it will be announced here first.",
  ],
  [
    "Does Kharcha see my bank account or passwords?",
    "No. It never asks for your bank login, card details, UPI PIN or OTPs. It only reads messages and alerts already on your phone, and only after you allow it.",
  ],
  [
    "Where is my data stored?",
    "On your phone, in an encrypted database. There is no account and no Kharcha server. Optional features like the update check use the internet.",
  ],
  [
    "Why isn't Kharcha on the Play Store?",
    "Google Play restricts apps that read SMS. For now Kharcha is installed from GitHub. A Play version without SMS reading may come later.",
  ],
  [
    "Is the APK safe to install?",
    "Android warns about any app installed from outside Play Store. You can check that the SHA-256 shown next to the download matches your file, and the source code is on GitHub.",
  ],
  [
    "Does it work on iPhone?",
    "Not yet. iPhones do not let apps read SMS, so Kharcha is Android only for now.",
  ],
  [
    "What happens if I lose my phone?",
    "Make an encrypted backup and keep a copy somewhere safe, away from your phone. Keep your password or recovery phrase safe too. Without it, you cannot open the backup.",
  ],
  [
    "Which banks and apps work?",
    "Common bank SMS formats work, and alerts from GPay, PhonePe, Paytm, Navi, BHIM, Amazon Pay and CRED are being added. A message Kharcha cannot read goes to a list so nothing is lost.",
  ],
  [
    "Can I use it without allowing SMS?",
    "Yes. You can add payments by hand and still get items, habits and Owed to me.",
  ],
];
export const steps = [
  [
    "Download the APK",
    "Tap Download APK. It is a normal Android installer file.",
  ],
  [
    "Allow the install",
    "Android asks once to allow installs from your browser or file manager. This is normal for apps outside Play Store.",
  ],
  [
    "Open Kharcha",
    "Take the 3-screen intro. Nothing is asked until you use a feature that needs it.",
  ],
  [
    "Allow SMS, if you want automatic capture",
    "Say yes and Kharcha reads bank messages on the phone. Say no and you can still add payments by hand.",
  ],
];
export const story = [
  [
    "Payment captured.",
    "A bank SMS arrives. Kharcha reads it on your phone, links the amount and the shop, and ignores OTPs and promos.",
  ],
  [
    "What was it?",
    "A notification asks with three guesses learned from your own habits. Tap one. Chai at this stall for ₹20 is almost always chai.",
  ],
  [
    "See your habits.",
    'Spend by item, not just by shop: "38 cups of chai, ₹760 this month". Set a gentle goal if you want one.',
  ],
];
export const privacy = [
  [
    "Encrypted on the phone",
    "Payments are stored in an encrypted database. The key stays in your phone's secure storage.",
  ],
  [
    "Messages read on-device",
    "Bank messages are parsed on the phone. OTPs and promotional messages are ignored.",
  ],
  [
    "Backups you control",
    "Back up to a folder you pick, protected by your own password. If you forget the password, the backup cannot be opened, and Kharcha says so before you set it.",
  ],
  [
    "No account, no analytics",
    "There is nothing to sign in to and no tracking inside the app. Checking GitHub for updates needs an internet connection.",
  ],
];
