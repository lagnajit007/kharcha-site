# Kharcha website: Codex build prompt (light theme)

> **Current Design & Route Overrides (AppDrop Parity Pass — December 2026)**
> - **Type scale:** H1 `52px / 58px` (`700`, `-0.03em`); section H2 `32px / 38px` (`600`, `-0.03em`); eyebrow `14px / 18px` (`500`, muted grey); body `16px / 26px`. Mobile H1 `36px / 42px`, H2 `28px / 34px`.
> - **Two-tone headings:** muted lead phrase (`--text-muted`) followed by dark neem/ink phrase (`--neem`).
> - **Surfaces & softness:** pure white page ground (`#FFFFFF`), soft `#F6F8F1` cards with `32px` radius, **no borders and no shadows** on cards. Primary button uses a lime vertical gradient with inner highlight and soft glow.
> - **Navigation:** translucent neem pill (`rgba(18, 51, 42, 0.92)` + blur), `48px` height, `~52%` width (`748px` max on `1440px`), `999px` pill radius.
> - **Landing page sections (11):** Nav, Hero (2-line two-tone H1, `Download APK` + `View on GitHub`, 5 floating clay illustrations, 2 tilted `±8°` Android phones bleeding into white), Challenge, Key Benefits (3 cards, middle flipped), Features (center phone + 6 staggered cards), Smart by learning (3 pastel image cards), Connect ring (7 real UPI brand logos rotating on a thin circle), Plan/Install split card (Free `#F6F8F1` + neem `#12332A` with straddling phone), FAQ (6 borderless rounded rows), 4 steps + wide bottom neem CTA banner with QR & bleeding phone, Footer. No reviews, no marquee, no comparison table, no stat tiles.
> - **Dedicated on-site pages:** `/install/` (visual step-by-step sideload & Play Protect trust guide with SHA-256 verification) and `/releases/` (static snapshot + silent live GitHub API refresh for release notes).

Paste everything below the line into Codex as one goal. Nothing is left to guess: copy, tokens, assets, motion and checks are all written down. Where a fact is unknown it is a named config value, never invented.

---

## GOAL

Build the public marketing site for **Kharcha**, a free, Android-only, local-first app that tells you what your UPI payments actually bought ("₹20 to a tea stall" becomes "Chai × 1" with one tap). The site must make a first-time visitor understand the app in 10 seconds, trust it, and download the APK.

Quality bar: it should look like a funded fintech launch page (structure of **glow.framer.media** and **appdrop.framer.website**, motion ideas from **justmoney.aryasharma.in**), in Kharcha's own visual language. Light theme only for now; write tokens so a dark theme can be added later.

## HARD RULES

1. **No invented proof.** No user counts, download counts, ratings, press logos, testimonials, awards or "trusted by" claims. Trust comes from verifiable facts only (section 6). Anything unknown stays a config value in `src/content/config.js` with a clear `TODO_` marker, and the UI hides the element if the value is empty. Never ship visible placeholder text or lorem ipsum.
2. **Only claim what the app does.** Every feature has a status in `src/content/features.js`: `shipped`, `releasing`, `later`. `shipped` shows normally. `releasing` and `later` show a small "Coming soon" pill. Use the defaults in section 6 unless the owner changes them.
3. **Fictional names only.** Demo merchants and people are invented: "Sharma Tea Stall", "Gupta Kirana", "Metro Fuel", "Rohan". Never use a real person's or a real shop's name.
4. **Honest install guidance.** The APK is sideloaded. Say so plainly (section 7). No claims of "100% secure", "bank-grade" or "military-grade".
5. **No analytics, no cookies, no third-party trackers, no external CDNs at runtime.** Self-host fonts and every asset. The one allowed network call is the visitor's browser asking the public GitHub API for the latest release (section 7); it must fail silently and be disclosed on `/privacy`. No cookie banner is needed because nothing is stored.
6. **Our code is JSX/JS, not TSX/TS** (owner preference). Vendored kit files from Stageshow may stay in their original language inside `src/stageshow/`; do not convert them.
7. Never block on a missing image. Every illustration slot has a built-in fallback (section 9); the page must look finished with zero art files present.
8. Evidence, not claims. Run the checks in section 12 and paste real output. If you cannot do something (no network, tool missing), say so in the report; do not pretend.
9. Small, reviewable commits; one branch `feat/website`. No dependency not listed here without a one-line justification in the commit message.
10. **"Open source" is gated.** The owner says Kharcha is open source, but a repo is only open source once a `LICENSE` file is committed, and the last copy of the repo reviewed had none (its README said all rights reserved). Show "Open source" plus the licence name and a link to the `LICENSE` file **only when `CONFIG.license` is non-empty**. Until then write "Source on GitHub". Report this in the final list of owner to-dos.
11. The site name, wordmark and `<title>` brand are always **Kharcha**.

## STACK (fixed)

- **Next.js 15, App Router, JavaScript (JSX)**, `output: "export"` (static site, deployable to Vercel, Cloudflare Pages or GitHub Pages). `jsconfig.json` with `@/*` alias. Install `typescript` only if needed to compile vendored Stageshow files.
- **Tailwind CSS v4** with tokens as CSS variables (section 3).
- **UI components (free, copy-in, no runtime lock-in):** **shadcn/ui (Radix)** for Accordion, Sheet (mobile menu), Tooltip, Button base. Before writing any custom component, check the free components at **uiarc.dev** and **bencho.dev** for a match (marquee, accordion, badge, card); read their docs or CLI first, do not guess APIs. Anything copied in lives in `src/components/ui/` and is restyled to Kharcha tokens. Custom components follow section 3 to 5.
- **Smooth scroll and scroll motion:** `lenis` + `gsap` with `ScrollTrigger` (GSAP and its plugins are free).
- **Interactive demos:** the **Stageshow** skill (section 8).
- **Icons:** `lucide-react`, 1.75 stroke. **Font:** Inter via `next/font/local` (weights 500, 600, 700, 800), tabular numerals on every number.
- **QR code:** `qrcode` package, generated at build time as inline SVG. No external QR service.

## 1. READ FIRST (if the repo is available)

`github.com/lagnajit007/kharcha`: `apps/mobile/DESIGN.md`, `apps/mobile/UI_LANGUAGE.md` (if present), `CHANGELOG.md`, `apps/mobile/docs/BETA_SCOPE.md`, `docs/PRD.md`. They define tokens and which features are shipped. If any is missing or unreachable, use this prompt's values and say so in the report. Reuse the existing clay illustrations from `apps/mobile/assets/illustrations/` only as fallbacks (they are low-res); the owner supplies better web art (section 9).

## 2. PAGES

| Route | Purpose |
|---|---|
| `/` | The full landing page (section 4) |
| `/install` | Install guide with the 4 steps, checksum check, Play Protect note, uninstall and update notes |
| `/privacy` | Plain-language privacy page (section 6.3). Footer note: "This page describes how the app works. It is not legal advice." |
| `not-found` | Friendly 404 with a "Back to home" pill and a download link |

Also generate: `sitemap.xml`, `robots.txt`, favicon set from the app icon (shield with ₹, lime square), `apple-touch-icon`, `manifest.webmanifest` (name, theme colour `#B6F36A`), and an OG image slot (section 9).

## 3. DESIGN TOKENS (light, from the app's DESIGN.md)

```css
:root {
  --canvas:#F4F6EF; --surface:#FFFFFF; --surface-muted:#ECEFE6;
  --border:rgba(18,51,42,.10); --text:#101511; --text-muted:#5B655E; --text-faint:#97A099;
  --lime:#B6F36A; --lime-strong:#A3E555; --lime-soft:#E6FAD0;
  --neem:#12332A; --neem-strong:#0B231D;
  --haldi:#F4B740; --haldi-soft:#FDF0D2;
  --sindoor:#E5484D; --credit:#2F8F4E;
  --radius-pill:999px; --radius-card:24px; --radius-card-lg:32px; --radius-input:16px;
  --shadow-float:0 12px 32px rgba(18,51,42,.14);
}
```
Rules: lime and haldi are **fills only**, never text on light. Text on lime is neem. One lime element dominates each viewport (the CTA). Flat surfaces: white cards with a 1 px border, **no gradients, no glass, no card shadows**. Shadow only on the floating nav and the phone frames. Category dots (for demos): food `#4E9F6F`, travel `#3F7FBF`, groceries `#C9853A`, shopping `#8A63B8`, habits `#C25A7C`, bills `#5A8C99`.

**Type (Inter):**
- `display` `clamp(44px, 7.2vw, 92px)` / 1.02, weight 800, letter-spacing −0.035em (hero H1 only)
- `h2` `clamp(32px, 4.6vw, 56px)` / 1.06, 800, −0.03em
- `h3` 24 / 30, 700 · `lead` 20 / 30, 500, text-muted · `body` 16 / 26, 500 · `label` 14 / 18, 600 · `caption` 12 / 16, 500
- Section eyebrow: `label`, uppercase, +0.08em, text-muted, inside a small pill (Glow style).
- Rupee amounts: Indian grouping (₹1,40,000), ₹ at 60% size and top-aligned in large numbers.

**Layout:** container max 1200, side padding 20 / 32 / 48 (mobile / tablet / desktop). Section padding-y 72 (mobile) / 120 (desktop). Grid gap 16 (bento) / 24. Card radius 24; large feature cards 32. Buttons: pill, height 56 (large) / 44 (compact), label 16 / 14 weight 700. Primary = lime fill, neem text. Secondary = white fill, 1 px neem border, neem text. On-dark = white fill, neem text.

**Voice:** plain, warm, short, Indian English. No exclamation marks, no "seamless", "revolutionary", "unlock". Say numbers and things: "₹1,440 on chai this month".

## 4. LANDING PAGE, SECTION BY SECTION (with final copy)

Section order and structure follow Glow and AppDrop. Build each as its own component in `src/sections/`.

### 4.0 Floating nav (AppDrop-style pill)
Detached white pill, 12 px from top, max-width 960, height 64, radius 32, 1 px border, `--shadow-float`. Left: app mark + wordmark "kharcha" (lowercase, 800). Centre links (anchors with smooth scroll and 96 px offset): **How it works · Features · Privacy · FAQ**. Right: lime "Download APK" button (44 high). On scroll past 80 px the pill tightens (height 56, links keep). Mobile: logo, lime "Download" compact button, menu icon opening a full-height shadcn Sheet with the links and a large download button. Active link underlines in neem as its section is in view.

### 4.1 Hero (Glow centred layout + AppDrop floating objects)
- Eyebrow pill: `Free while in beta · Android`
- H1 (`display`): **See what your UPI payments actually bought.**
- Lead: **Kharcha reads your bank alerts on your phone and asks one question: what was it? One tap turns "₹20 to Sharma Tea Stall" into "Chai × 1".**
- CTAs: primary **Download APK** (links per section 7) and secondary **See how it works** (scrolls to 4.3).
- Micro-line under CTAs: `Android 8+ · No account · Works offline`
- Fact chips row (3, small, white pills with lucide icon): `Stored only on your phone` · `No ads` · `No account`
- Visual: **Stageshow Demo A** (section 8) in a phone that rises from the bottom edge of the hero and is cropped by it (never shown whole). Five clay objects float around it (assets `hero-*`, section 9), each drifting ±10 px on its own slow loop and parallaxing at different speeds on scroll.
- Background: flat canvas with two very large soft `lime-soft` circles behind the phone (flat fills, no blur).
- Entrance (once, 0.9 s): eyebrow, H1 (line by line, 24 px rise, 0.08 stagger), lead, CTAs, then phone slides up 80 px with fade; floating objects pop in last with a 0.5 s spring.

### 4.2 Works-with strip (Glow brand marquee)
Eyebrow-free line: **Reads alerts from the apps you already use.** Then a slow, pausable-on-hover marquee of text chips (no brand logos): GPay · PhonePe · Paytm · Navi · BHIM · Amazon Pay · CRED · Bank SMS. Each chip: white pill, 1 px border, a neutral monogram circle (initial) in `surface-muted`. Under it, caption: `Names belong to their owners. Kharcha is not affiliated with them.`

### 4.3 The problem (AppDrop "The Challenge")
Eyebrow `The problem`. A large statement (`h2` size, 2 to 3 lines) that reveals word by word as it scrolls into view (scrubbed opacity 0.25 → 1):
**Your bank says "SHARMA TEA ST ₹20". Your memory says nothing. Every app shows a payee and an amount. None of them knows what you bought.**
Beside or below: a "before / after" pair of rows (Stageshow scene or simple component): left row, muted, raw: `UPI/4821/SHARMA TEA ST · ₹20`; right row, Kharcha: avatar `S`, `Sharma Tea Stall`, `☕ Chai × 1`, `₹20`. On scroll the left row morphs into the right.

### 4.4 How it works: pinned scroll story (Glow tabbed phone + JustMoney scroll)
Eyebrow `How it works`. H2: **One tap, no typing.**
Desktop: a pinned two-column section (pin for about 300% of viewport height). Left column: three steps; the active step is full-colour, the others `text-faint`. Right column: one centred phone whose screen changes per step (Stageshow **Demo B**, driven by a `step` prop from scroll progress, with crossfade and element continuity).
1. **Payment captured.** `A bank SMS or UPI app alert arrives. Kharcha reads it on your phone, links the amount and the shop, and ignores OTPs and promos.`
2. **What was it?** `A notification asks with three guesses learned from your own habits. Tap one. Chai at this stall for ₹20 is almost always chai.`
3. **See your habits.** `Spend by item, not just by shop: "38 cups of chai, ₹760 this month". Set a gentle goal if you want one.`
Mobile and reduced-motion: no pin; each step is a stacked card with its own phone image or small demo, revealed on scroll.
A thin neem progress rail on the left fills as you scroll.

### 4.5 Feature bento (Glow benefits + AppDrop features)
Eyebrow `Features`. H2: **Built for how India actually pays.** Lead: `Small payments, many apps, no receipts. Kharcha is made for that.`
Bento grid, 6 tiles, radius 32, white, 1 px border. Per the Stageshow grid rule, only 3 of the 6 tiles contain UI demos; the others use clay art or a typographic stat. Desktop layout 12 columns: row 1 = tile A (7 cols) + tile B (5 cols); row 2 = C (4) + D (4) + E (4); row 3 = F (12, short).
- **A. Items for every payment** (demo C1, hover or in-view plays): `Even the tea stall with no bill. Kharcha learns "₹20 here is usually chai" and asks with one tap.`
- **B. Shop memory** (clay art `feature-memory`): `Tag a shop three times and the right answer is already selected.` Small row: `Seen 9 times → Chai`.
- **C. Habits and goals** (demo C2, bar fills and changes colour): `Count items, not just rupees: "70 packs, ₹1,400". Set a monthly limit and get a nudge at 80%.` Status pill: `releasing`.
- **D. Paid for someone** (small tree demo C3 with thin branching lines): `Paid for a friend? It stays out of your own spend and shows under Owed to me until they pay back.`
- **E. Private by design** (clay art `feature-private`): `Your data lives in an encrypted database on your phone. No account. No Kharcha server.`
- **F. Works without internet** (typographic strip, big text): `Airplane mode? Everything still works. Only the optional update check and backup to Drive need a connection.`
Add a `Coming soon` pill on any tile whose feature status is not `shipped`.

### 4.6 What Kharcha isn't (Glow "We're not a bank")
Neem card, radius 32, full-width, white text. Eyebrow (on-dark) `Clear boundaries`. H2: **Kharcha never touches your money.** Body: `It does not move money, ask for your bank login, your UPI PIN or your card details. It only reads messages already on your phone, and only if you allow it.` Right side: a clay art `final-shield` or `feature-private`. Beneath, three fact tiles (Glow "numbers" section, but only verifiable facts, **no counting animation**): `0 accounts to create`, `0 ads`, `3 tabs, nothing to learn`.

### 4.7 Comparison table
Eyebrow `Why Kharcha`. H2: **A bank statement tells you where. Kharcha tells you what.** Three columns: `Bank app` · `Most expense trackers` · `Kharcha` (highlighted column with a lime-soft header). Rows (✓ / – / text):
| | Bank app | Most expense trackers | Kharcha |
|---|---|---|---|
| Shows payee and amount | ✓ | ✓ | ✓ |
| Groups by category | – | ✓ | ✓ |
| Knows what you bought (items) | – | – | ✓ |
| Habits by item | – | – | ✓ |
| Works offline, no account | – | Varies | ✓ |
| Learns your usual items per shop | – | – | ✓ |
Footnote: `General comparison; individual apps differ.` Mobile: horizontal scroll inside its own container with a sticky first column. Use ✓ icons with `aria-label="Yes"` and "–" with `aria-label="No"`.

### 4.8 Privacy (JustMoney "Your data")
Anchor `#privacy`. Eyebrow `Privacy`. H2: **Your money stays on your phone.** Lead: `Kharcha is built so that nothing about your payments needs to leave your device.` Four cards (2×2), each with a lucide icon in a `surface-muted` circle:
1. **Encrypted on the phone** `Payments are stored in an encrypted database. The key stays in your phone's secure storage.`
2. **Messages read on-device** `Bank and UPI messages are parsed on the phone. OTPs and promotional messages are ignored.`
3. **Backups you control** `Back up to a folder you pick, protected by your own password. If you forget the password, the backup cannot be opened, and Kharcha says so before you set it.`
4. **No account, no analytics** `There is nothing to sign in to and no tracking inside the app. The only optional network features are the update check and your own Google Drive backup.`
Below: two-column "What Kharcha reads / What it never does" list (section 6.3) and a link `Read the privacy page →`. Also a `View source on GitHub` link; label it `Open source (MIT)` style, with the real licence name, only if `CONFIG.license` is set (rule 10).

### 4.9 Real screens gallery (shown only if `public/screens/*.png` exist)
Horizontal drag/scroll gallery of real Android screenshots in simple phone frames: Home, Tag sheet, Payments, Items, Owed to me, Backup. Captions in `caption` text. If no files exist, the section is not rendered.

### 4.10 Install in four steps (AppDrop "4 easy steps")
Anchor `#download`. Eyebrow `Get started`. H2: **Install in about a minute.** Four numbered cards in a row (stacked on mobile), each with a lucide icon and a connecting line that draws on scroll:
1. **Download the APK** `Tap Download APK. It is a normal Android installer file.`
2. **Allow the install** `Android asks once to allow installs from your browser or file manager. This is normal for apps outside Play Store.`
3. **Open Kharcha** `Take the 3-screen intro. Nothing is asked until you use a feature that needs it.`
4. **Allow SMS, if you want automatic capture** `Say yes and Kharcha reads bank messages on the phone. Say no and you can still add payments by hand.`
Right or below: the **download card** (white, radius 32): version, size, `Android 8 or newer`, the primary **Download APK** button, the SHA-256 line with a copy button, a `Full install guide` link, and (desktop only) the QR code with the caption `Scan with your Android phone`.

### 4.11 FAQ (Glow/AppDrop accordion)
Eyebrow `FAQ`. H2: **Questions people ask first.** shadcn Accordion, one open at a time, numbered `01`, `02`... Right rail card on desktop: `Still stuck?` + `Email us` (`CONFIG.contactEmail`, assembled as above). Questions and answers are in section 6.4, verbatim.

### 4.12 Final CTA
Neem card, radius 32, full-bleed within container. Large clay art `final-cta` on the right, partly cropped. Left: H2 white **Know what every rupee bought.** Lead white 72%: `Free while in beta. Android only for now.` On-dark white **Download APK** button + the version line. Soft lime-soft circle behind the art.

### 4.13 Footer
Neem-strong or canvas with top border (pick canvas, simpler): wordmark; one line `Kharcha. Free while in beta. Android only for now.`; columns **Product** (How it works, Features, Privacy, FAQ), **Get the app** (Download APK, Install guide, Release notes link to GitHub releases), **Project** (GitHub, Privacy, contact email if set). Bottom row: `© 2026 Kharcha` · `Not affiliated with any bank or UPI app.` · `Made by Lagnajit Ghosh` (from `CONFIG.makerName`; link only if `makerUrl` is set). Contact column shows `lagnag123@gmail.com` as a `mailto:` link; to reduce scraping, assemble the address in JavaScript from two parts and keep a no-JS fallback of "Email via GitHub" linking to the repo's issues page.

## 5. COMPONENT CATALOGUE (build exactly these, reuse everywhere)

`Container`, `Section` (anchor id, eyebrow, title, lead), `Eyebrow`, `Button` (primary, secondary, on-dark; sizes lg, sm; `href` or `onClick`; loading), `DownloadButton` (section 7), `FactChip`, `Card` (radius 24 or 32), `BentoTile`, `StatusPill` (`Coming soon`), `MarqueeChips`, `Stepper`, `FaqAccordion`, `CompareTable`, `PhoneFrame` (from Stageshow kit when possible), `Illustration` (section 9, with fallback), `CopyButton`, `QrCard`, `NavPill`, `MobileMenuSheet`, `Footer`, `Reveal` (wrapper using `data-reveal`), `SkipLink`.
Every interactive element: visible focus ring (2 px neem, offset 2), pressed state (scale .98, 120 ms), min 44 px target, hover state on pointer devices only.

## 6. CONTENT AND TRUTH

### 6.1 Feature status defaults (`src/content/features.js`, owner may edit)
These follow the owner's 1.0 build plan (Steps 1 to 4). The site goes live against the current beta APK, so features still being built or released are labelled "Coming soon". When 1.0 ships, the owner flips statuses here and rebuilds; no copy changes needed.
- `shipped`: automatic capture from bank SMS, one-tap item tagging from a notification, shop memory suggestions, split a payment across items, paid for someone and Owed to me, spend by item and category, encrypted on-device database, optional app lock, encrypted backup, CSV export.
- `releasing` (Steps 2 and 3 of the plan): UPI app alerts (GPay, PhonePe and others), habit goals, monthly recap, Shops and Apps breakdowns, the refreshed floating navigation and polished UI.
- `later`: quick-commerce order screenshot split (Zepto, Blinkit, Instamart, Swiggy, Zomato; Step 4, stays off until real screenshots pass testing), Hindi, Play Store version (without SMS reading), home-screen widget, iPhone.
The code reads the status; copy is not hard-coded around it. At the end of the report list every feature shown with its status so the owner can correct it.

### 6.2 Config (`src/content/config.js`)
```js
export const CONFIG = {
  siteName: "Kharcha",                           // brand and site name, always "Kharcha"
  siteUrl: "TODO_SITE_URL",                      // domain not decided yet; use a relative URL until set
  apkUrl: "https://github.com/lagnajit007/kharcha/releases/latest/download/Kharcha.apk",
  releasesUrl: "https://github.com/lagnajit007/kharcha/releases/latest",
  repoUrl: "https://github.com/lagnajit007/kharcha",
  version: "",                                   // filled at runtime from GitHub (see section 7); hide if unknown
  apkSizeMb: "",                                 // runtime too; hide if unknown
  sha256: "",                                    // runtime too, else config; hide the checksum row if unknown
  minAndroid: "Android 8 or newer",
  contactEmail: "lagnag123@gmail.com",
  makerName: "Lagnajit Ghosh",                   // footer credit
  makerUrl: "",                                  // optional portfolio link; hide link if empty
  license: "",                                   // e.g. "MIT" or "Apache-2.0" once a LICENSE file is committed
};
```

### 6.3 Privacy facts (use only these; `/privacy` expands them in plain language)
**Reads** (only after you allow it): bank and UPI SMS on your phone; optional UPI app alerts through Android's notification access. **Ignores:** OTPs, promos, failed payments. **Stores:** payments, items, shops, goals, in an encrypted database on the phone; raw message text kept encrypted so it can be re-read when parsers improve, and you can purge it. **Sends:** nothing by default. Optional network features: update check, backup to your own Google Drive, and an AI reading feature that uses your own key (off by default). **No** account, ads, analytics or crash reporters. **Your rights:** export everything as CSV, delete everything inside the app. **Lock:** optional PIN or fingerprint, hides amounts in recent apps. Contact: `lagnag123@gmail.com`. Also state: this website has no cookies or analytics; when you open the download section your browser asks GitHub for the latest version number, and GitHub sees your IP address as it would for any download. Last updated date = build date.

### 6.4 FAQ (verbatim)
1. **Is Kharcha really free?** `Yes. It is free while in beta, with no ads and no subscription. If that ever changes, it will be announced here first.`
2. **Does Kharcha see my bank account or passwords?** `No. It never asks for your bank login, card details, UPI PIN or OTPs. It only reads messages and alerts already on your phone, and only after you allow it.`
3. **Where is my data stored?** `On your phone, in an encrypted database. There is no account and no Kharcha server. Only optional features, like the update check and Drive backup, use the internet.`
4. **Why isn't Kharcha on the Play Store?** `Google Play restricts apps that read SMS. For now Kharcha is installed from GitHub. A Play version without SMS reading may come later.`
5. **Is the APK safe to install?** `Android warns about any app installed from outside Play Store. You can check that the SHA-256 shown next to the download matches your file, and the source code is on GitHub.`
6. **Does it work on iPhone?** `Not yet. iPhones do not let apps read SMS, so Kharcha is Android only for now.`
7. **What happens if I lose my phone?** `Turn on backup. The backup file is protected by your own password. If you forget that password, the file cannot be opened, so keep it safe.`
8. **Which banks and apps work?** `Common bank SMS formats work, and alerts from GPay, PhonePe, Paytm, Navi, BHIM, Amazon Pay and CRED are being added. A message Kharcha cannot read goes to a list so nothing is lost.` (Mirror feature statuses: if UPI alerts are not `shipped`, keep "being added".)
9. **Can I use it without allowing SMS?** `Yes. You can add payments by hand and still get items, habits and Owed to me.`

## 7. DOWNLOAD BEHAVIOUR (no dead buttons)

`DownloadButton` href = `CONFIG.apkUrl` if set, else `CONFIG.releasesUrl`. Opens in the same tab for a direct APK, a new tab (`rel="noopener noreferrer"`) for the releases page. Label **Download APK**; if `version` is set, a second line `v{version}` in `caption`.
- Detect platform client-side after hydration: **iOS** → replace the hero CTA with a non-link note `Kharcha is Android only for now. Open this page on your Android phone.` plus a "Copy link" button; **Desktop** → keep the button and highlight the QR card; **Android** → direct button.
- `QrCard`: QR encodes `CONFIG.siteUrl + "/install"` (not the APK), generated at build time.
- `CopyButton` for the checksum: uses `navigator.clipboard`, falls back to selecting the text; shows "Copied" for 2 s; announces via `aria-live="polite"`.
- No JavaScript: all links still work as plain anchors.
- **Latest release metadata (client-side, after hydration):** `fetch("https://api.github.com/repos/lagnajit007/kharcha/releases/latest")`. From the response read `tag_name` (version), the asset named `Kharcha.apk` for `size` and, if present, its `digest` field (format `sha256:<hex>`, show the hex). Cache in `sessionStorage` for 10 minutes (it is allowed; it is not tracking) to avoid GitHub's rate limit. On any error, rate limit, offline, or a missing asset: show nothing extra, keep the button working, never show "undefined" or an error. If the response shows `prerelease: true`, label it `Beta` next to the version. Note: `/releases/latest` ignores pre-releases, so if the owner's releases are all marked pre-release the API returns 404; in that case fall back to `CONFIG` values and tell the owner in the report to mark the release as "latest".
- The owner's APK link (`.../releases/latest/download/Kharcha.apk`) only works while every release uploads the file with exactly the name `Kharcha.apk`. State this in `docs/RELEASE_NOTES_FOR_SITE.md`.

`/install` content: the four steps from 4.10 with more detail; `How to check the checksum` (Windows: `certutil -hashfile Kharcha.apk SHA256`; macOS/Linux: `shasum -a 256 Kharcha.apk`; Android: any hash app) ; `If Play Protect warns you` (explain it appears for apps outside Play Store and how to choose "Install anyway", plainly, without pressure); `Updating` (Kharcha shows when a new version is out; install over the old one, your data stays); `Uninstalling` (removes the local data unless you backed up).

## 8. MOTION AND DEMOS

### 8.1 Stageshow (interactive faux-UI demos)
1. In the repo run `npx skills add benjitaylor/skills --skill stageshow`. Read `SKILL.md` and its `references/` and `examples/` before writing any demo. Follow its 7-step workflow (medium, look, story, closest example, screen, choreograph, rehearse). Vendor the kit into `src/stageshow/`.
2. **Look:** light, one accent (lime on neem), Kharcha tokens mapped onto the kit's colour, type and radius tokens so demos match the site. **Phone** (not a browser window): Android, no fake status bar glyphs. The phone is cropped by the section edge; never shown whole except Demo B.
3. **Restraint:** real words only where the story needs them; placeholder lines elsewhere. Cursor-less, touch-driven. Every motion has a cause. Every loop ends exactly where it began.
4. **Build these demos as ordinary React components in `src/demos/` (JSX):**
   - **Demo A (hero, autoplay, loops ~7 s):** Home screen with the neem money card `₹8,420` and a To-tag card. A heads-up notification slides in: `₹20 at Sharma Tea Stall · What was it?` with three action pills `☕ Chai`, `🍪 Snacks`, `More`. A touch dot taps Chai (pill fills lime, small ripple). The notification collapses, a row `Sharma Tea Stall · Chai × 1 · ₹20` slides into Recent, the money number rolls `₹8,420 → ₹8,440`. Hold 1.5 s, then undo on screen (row slides out, number rolls back) so the loop has no seam.
   - **Demo B (pinned story, scroll-driven, `step` prop 0 to 2):** step 0 an incoming SMS card turns into a payment row; step 1 the Tag sheet with 3 chips and one tapped; step 2 the Items screen with a breakdown bar chart and a goal bar.
   - **Demo C1/C2/C3 (bento, play when in view, replay on hover or tap):** C1 tag sheet chips cycling "₹20 → Chai, ₹10 → Biscuits, ₹140 → Milk"; C2 goal bar filling from lime to haldi at 80% with the caption changing from `On track` to `Near your limit` (colour is never the only signal); C3 a parent payment `₹600 dinner` with thin branching lines to `My share ₹200` and two `Owed` rows.
   - **Demo D (before/after row)** for section 4.3.
5. **Verify with the skill's tools:** run `film.mjs` on each demo, `jumps.mjs` for one-frame snaps, `layout.mjs` for text fit. Save contact sheets to `docs/demos/` and paste the reports. Check at 360 px width and the loop seam. If the skill cannot be installed (no network), stop and report; do not silently hand-roll the demos. A hand-built fallback is allowed only if you label it `FALLBACK` in the report.
6. Respect `prefers-reduced-motion`: demos render their end state as a still, no autoplay.

### 8.2 Lenis and GSAP (site-wide)
```js
// src/lib/smooth-scroll.js (client only)
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function initSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
```
- Initialise once in a client `<SmoothScrollProvider>`; destroy on unmount. Anchor links call `lenis.scrollTo(target, { offset: -96 })`. Touch devices keep native scrolling (Lenis default). **Disable Lenis and every scrubbed animation under `prefers-reduced-motion`** using `gsap.matchMedia()`; show final states instead.
- Library of reusable motions in `src/lib/motion.js`: `reveal` (fade + 24 px rise, 0.6 s, `power3.out`, stagger 0.08, triggered at `top 85%`, once), `wordReveal` (scrubbed per word opacity for 4.3), `parallax` (±12% `yPercent`, scrub 0.6), `pinStory` (4.4: `pin: true`, `scrub: 0.6`, `end: "+=300%"`, `anticipatePin: 1`, `snap: 1/2`), `lineDraw` (4.10 connector), `floatLoop` (hero objects, `sine.inOut`, yoyo, 5 to 8 s).
- Keep it restrained: no cursor trails, no magnetic buttons, no tilt cards, no scroll-jacking beyond the one pinned story, no text that moves when the user is trying to read.
- Always `ScrollTrigger.refresh()` after fonts and images load; kill triggers on route change; no layout shift (reserve every box size).

### 8.3 Micro-interactions
Buttons: scale .98 on press (120 ms). Cards: border darkens to `neem 22%` on hover, no lift. FAQ: height animates 240 ms, chevron rotates. Nav: active link underline slides. Chips in marquee: pause on hover or focus. Copy button: icon swaps to a check.

## 9. ILLUSTRATIONS (the owner generates them with Nano Banana; you do not)

Place files in `public/art/`. Format WebP, transparent, `@2x` (long edge 1600) and `@1x` (800); the `Illustration` component serves both via `srcset`. If a file is missing, `Illustration` renders its **fallback**: a flat `lime-soft` or `surface-muted` rounded shape of the same aspect ratio with a lucide icon centred, no text, no broken image icon, no console error. The page must look intentional with zero art.

**Shared style block** (paste at the start of every prompt):
> Soft 3D clay render, rounded chunky forms, matte soft-touch material, gentle studio lighting with a faint contact shadow, deep forest green (#12332A), bright lime (#B6F36A), turmeric gold (#F4B740) and warm cream paper accents, one centred object or small group, plain flat white background, generous empty margin, no text, no letters, no logos, no people, 1:1.

| File | Used in | Size | Alt text | Prompt (after the shared block) |
|---|---|---|---|---|
| `hero-chai` | Hero, floats left | 1600² | `Clay chai cup` | A terracotta kulhad cup of masala chai with a little steam curl, slightly tilted. |
| `hero-coin` | Hero, floats top right | 1600² | `Clay rupee coin` | A thick lime-green coin standing on its edge with a bold gold ₹ symbol embossed on the face. |
| `hero-receipt` | Hero, floats right | 1600² | `Clay receipt` | A cream paper receipt scroll curling gently, with soft embossed lines and one lime stripe. |
| `hero-shield` | Hero, floats bottom left | 1600² | `Clay shield with rupee` | A forest-green shield with a gold ₹ on it and a thin lime edge ring. |
| `hero-tag` | Hero, floats top left | 1600² | `Clay price tag` | A small cream price tag on a string, with a lime hole ring, slightly rotated. |
| `problem-tangle` | 4.3 | 2000×1400 | `Messy stack of payment slips` | A loose pile of cream paper strips, bank-slip style, with soft embossed lines and a few gold coins, slightly chaotic but tidy-looking. |
| `feature-memory` | Bento B | 1600² | `Clay stamp that remembers` | A rounded forest-green stamp pressing a lime tick onto a cream card, with three small tag blocks beside it. |
| `feature-private` | Bento E and 4.6 | 1600² | `Clay vault with rupee` | A rounded forest-green vault door with a glowing lime dial and a small gold card tucked beside it. |
| `final-cta` | 4.12 | 2000×1600 | `Clay phone with shield and coin` | A tall forest-green phone at a slight angle, a lime shield with ₹ floating in front, a gold coin and a cream receipt beside it. |
| `og-image` | Social share | 1200×630 | n/a | Wide composition on a pale sage background: a clay phone at right showing a lime check, a chai cup and a gold coin at left, lots of empty space on the left third for text added later. |

Also reuse the app icon (shield with ₹ on lime) for favicons: owner supplies `public/brand/icon-1024.png`; derive 32, 180, 192, 512. If missing, use a simple SVG shield-with-₹ fallback.
Alt text is mandatory. Decorative floating objects use `alt=""` and `aria-hidden`.

## 10. SEO, ACCESSIBILITY, PERFORMANCE

- Metadata: title `Kharcha: see what your UPI payments actually bought`; description `A free, private Android app that turns UPI payments into items you recognise, like chai, milk and metro. Stored only on your phone.`; Open Graph and Twitter cards with `og-image`; canonical URL from config; `lang="en-IN"`.
- JSON-LD `SoftwareApplication`: name Kharcha, `applicationCategory: "FinanceApplication"`, `operatingSystem: "Android"`, `offers: { price: "0", priceCurrency: "INR" }`, `downloadUrl` from config. No `aggregateRating`.
- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`), one `h1`, ordered headings, skip link, visible focus, `aria-current` on active nav link, accordion keyboard support, colour contrast ≥ 4.5:1 for text (lime and haldi never carry text), min 44 px targets, works at 200% zoom and 360 px width, no horizontal scroll at any width.
- Performance on throttled mobile: Lighthouse Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95; LCP under 2.5 s; CLS under 0.05. Hero text and CTA must paint before the demo hydrates (demo lazy-loads, with the phone frame as a static placeholder of the same size). Images below the fold lazy; hero art `priority`. Total JS for the first view under 200 KB gzipped excluding the lazy demos. Fonts preloaded, `font-display: swap`.

## 11. STATES AND EDGE CASES (each needs handling and a note in the report)

JS disabled (links and content readable, no blank sections) · reduced motion (no Lenis, no pin, no autoplay) · slow network (placeholders keep layout) · missing art (fallback shapes) · empty config values (elements hidden, never "undefined") · iOS visitor (no dead download) · very wide 2560 px screens (container caps, background fills) · 360 px phones (nav sheet, stacked steps, scrollable table) · 200% text scale · long Hindi or Hinglish text does not break layouts (test by temporarily lengthening strings) · RTL not required · browser support: latest Chrome, Safari, Firefox, Samsung Internet · anchor links land below the floating nav · back/forward restores scroll · copy button without clipboard permission · GitHub release page unreachable (button still points to it; `/install` explains manual steps) · print not required.

## 12. DELIVERY CHECKS (paste real output)

`npm run build` (static export succeeds) · `npm run lint` · no `console` errors in a headless load · Lighthouse mobile scores per section 10 · keyboard-only walkthrough of nav, FAQ, download, copy · screenshots at 360, 768, 1440 px · `grep` shows no raw hex outside tokens, no external URLs at runtime except the GitHub links · `docs/demos/` contact sheets and reports · a list of every config value still empty and every feature status shown.

## 13. WORK ORDER

1. Scaffold, tokens, fonts, layout, nav, footer, config, `Illustration` with fallbacks.
2. Content files, all sections as static, responsive components (no motion yet).
3. Download logic, `/install`, `/privacy`, 404, SEO files, QR.
4. Lenis and GSAP provider, reveal and parallax, pinned story, marquee, line-draw.
5. Install and read the Stageshow skill; build Demos A, B, C1 to C3, D; verify with its scripts.
6. Accessibility, performance and states pass; run section 12.
7. Final report: what shipped, what is placeholder or hidden, what the owner must supply (APK URL, checksum, version, email, domain, art files, real screenshots, feature statuses), and any deviation from this prompt with the reason.

## OUT OF SCOPE

Dark theme (tokens ready, not built) · pricing page or plans · blog · login or accounts · waitlist or email capture · testimonials, ratings or user counts · comparison pages naming competitors · analytics or cookie banners · anything claiming features whose status is not `shipped` without the "Coming soon" pill.


---

## Addendum: Launch State, Waitlist, and Analytics Consent (Implemented)

- **Launch state (`CONFIG.launchState`):** `"beta"` (default), `"prelaunch"`, `"live"`. Copy lives in `LAUNCH_COPY` inside `src/content/config.js` — never hard-coded.
- **Waitlist (`NEXT_PUBLIC_WAITLIST_ENDPOINT`):** implemented in `src/components/waitlist-form.jsx` + `src/lib/waitlist.js`. Hidden cleanly whenever the endpoint is empty. Supports honeypot, 10s rate limit, validation, loading state, `role="status"` success with focus move, and no-JS native `POST`.
- **Analytics consent (`NEXT_PUBLIC_GA_ID`):** implemented in `src/components/consent-banner.jsx` + `src/lib/analytics.js`. Hidden cleanly whenever `NEXT_PUBLIC_GA_ID` is empty. Zero `gtag.js` / Google scripts load or ping before Accept. Equal-weight `Accept` / `Decline` buttons, `localStorage["kharcha_consent_v1"]` (12-month expiry, private-browsing safe), and footer `Cookie settings` reopen button.
- **Privacy page (`/privacy`):** split into `#app` (*The app*) and `#website` (*This website*).
- **Owner note:** using Google Analytics on a privacy-first app site weakens the trust message; a cookieless tool (Plausible, Umami, or Cloudflare Web Analytics) needs no banner at all.
