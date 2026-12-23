export const faq = [
  [
    "Is Kharcha really free?",
    "Yes — completely free while in beta, with no ads and no subscription. If pricing ever changes, we’ll share it here first.",
  ],
  [
    "Does Kharcha see my bank account or passwords?",
    "Never. It won’t ask for your bank login, card details, UPI PIN, or OTPs. It only reads payment SMS already on your phone, and only after you say yes.",
  ],
  [
    "Where is my data stored?",
    "Right on your phone in an encrypted database. There’s no account to create and no Kharcha server. Only optional update checks touch the internet.",
  ],
  [
    "Why isn’t Kharcha on the Play Store?",
    "Google Play limits apps that read SMS, so beta builds live on GitHub for now. A Play version without SMS reading may follow later.",
  ],
  [
    "Is the APK safe to install?",
    "Android warns about every app installed outside Play Store. You can verify the SHA-256 checksum right beside the download, and all source code is public on GitHub.",
  ],
  [
    "Does it work on iPhone?",
    "Not yet. iOS doesn’t let apps read SMS, so Kharcha is Android-only for now.",
  ],
  [
    "What happens if I lose my phone?",
    "Keep an encrypted backup somewhere safe off your phone — and save your recovery password too, since we can’t reset it for you.",
  ],
  [
    "Which banks and apps work?",
    "Most major bank SMS formats work today, and alerts from GPay, PhonePe, Paytm, Navi, BHIM, Amazon Pay, and CRED are on the way. Any message it can’t parse is saved in a list so nothing gets missed.",
  ],
  [
    "Can I use it without allowing SMS?",
    "Absolutely. Skip the SMS permission and add payments by hand — items, habits, and Owed to me still work the same.",
  ],
];
export const steps = [
  [
    "Download the APK",
    "Grab the latest Kharcha.apk — just a standard Android installer, straight from GitHub.",
  ],
  [
    "Allow the install",
    "Android asks once to trust installs from your browser. Totally normal for apps outside Play Store.",
  ],
  [
    "Open Kharcha",
    "Walk through a quick 3-screen intro. No sign-ups, no nagging permissions up front.",
  ],
  [
    "Turn on SMS if you want",
    "Allow it for automatic capture right on your phone, or skip it and log expenses by hand.",
  ],
];
export const story = [
  [
    "Capture the payment",
    "When a bank SMS arrives, Kharcha picks up the amount and shop on-device. OTPs and promos stay ignored.",
  ],
  [
    "What was it?",
    "It remembers what you usually grab there. Tap Chai right from the notification and move on.",
  ],
  [
    "See your habits",
    "Spot patterns at a glance — like 38 cups of chai for ₹760 this month. Set a limit whenever you want.",
  ],
];
export const privacy = [
  [
    "Encrypted on the phone",
    "Payments stay in an encrypted database on your device, with the key kept in Android’s secure storage.",
  ],
  [
    "Messages read on-device",
    "Bank SMS are parsed locally on your phone. OTPs and promotional messages are ignored.",
  ],
  [
    "Backups you control",
    "Save encrypted backups to any folder you pick, locked with your own password. If you forget it, the backup can’t be opened.",
  ],
  [
    "No account, no analytics",
    "Nothing to sign in to and zero tracking inside the app. Only optional GitHub update checks use the internet.",
  ],
];
