# Kharcha website verification

## Release baseline

The public GitHub latest endpoint returned v1.0.0-beta.3 with a Kharcha.apk asset of 87,896,873 bytes. It returned a SHA-256 digest. This verifies release metadata only. No APK signature or binary audit was performed.

The mobile documents were available in the separate D:\Kharcha checkout. The requested apps/mobile/docs/BETA_SCOPE.md was absent. The beta tag contains docs/BETA_SCOPE.md instead. Beta feature flags and the native tagging action confirm the distinction between SMS tagging and app alert capture. The local RC includes an MIT licence but the public GitHub licence lookup returned 404. The site says “Source on GitHub”.

## Content decisions

- Shipped features include bank SMS, notification tagging, shop memory, item splits, Owed to me, item and category totals, encrypted storage, app lock, encrypted backup, CSV export and offline tracking.
- Releasing features include app alerts, goals, monthly recap, Shops and Apps breakdowns and navigation refresh.
- Later features include receipt splitting, Hindi, Play Store distribution, the widget and iPhone support.
- The site labels upcoming app alerts, goals and receipt reading. The privacy and backup copy distinguishes local export and sharing from automatic cloud sync. The FAQ reflects the beta’s password or recovery phrase choices. The wordmark uses the specified brand casing.
- The siteUrl, version, apkSizeMb, sha256, makerUrl and license settings are blank. Version, size and checksum come from the public API. Relative sitemap entries are for local preview only. Configure the production origin before indexing. Canonicals and install QR require that origin. No invented URL, checksum or licence appears on the site.
- The owner has not provided the ten web illustrations, full-resolution icon or six screen captures. The site uses local icon shapes, an SVG app mark and generated PNG icons. Social artwork and the screenshot gallery are absent until files exist. The final shield reuses the privacy slot.

## Browser checks

Chromium on Windows loaded the exported pages. Browser profiles simulate mobile platforms. Screenshots show the opening viewport at [360](360.png), [768](768.png) and [1440](1440.png) pixels. All four tested widths including 2560 matched the document width. No console errors appeared in the normal headless walkthrough.

- The keyboard opened the mobile sheet and FAQ. Enter on the Features link landed 95.78 px below the top. History back restored the same offset. Forward returned to the privacy page. The desktop story advanced to step 1 with a pin. The download anchor was focused and its destination inspected without installing an APK.
- JS disabled retained FAQ answers and plain links. Reduced motion had a still poster, no Lenis and no pin. Simulated iOS offered Copy link. Android retained the APK link. Clipboard denial selected all 64 hash characters. A mocked successful API response populated the digest and a reload reused its cache. A mocked 404 kept the download and omitted the digest.
- Delaying JS by 1.3 seconds kept mobile scene and action heights at 338 and 56 px before and after loading. The 360 px document stayed within width with 200% root text and longer Hindi/Hinglish strings. This is not a physical-device or full browser zoom test. RTL and print were excluded.
- The only observed remote runtime request was the GitHub release API. Schema.org in the JSON-LD is an identifier. The Inter font, icons and scripts are local. Brand colours are in token files. The vendor kit retains its original colours.
- Native Safari, Firefox, Samsung Internet and real Android or iOS hardware were not tested. The optional gallery, production-domain QR, custom artwork and final deployment need owner assets or configuration.

## Performance

Mobile Lighthouse 12.8.2 used simulated throttling against a static HTTP preview. Before font hints and compression, Performance was 73 and LCP was 5.0 s. With Brotli, the performance score rose to 93 and LCP was 2.9 s. The export now explicitly preloads Inter because the static HTML lacked the HTTP font hint. A subsequent run measured 91/100/100/100 with LCP 2.4 s and CLS 0. A later run measured 97/96/100/100 with LCP 1.9 s and CLS 0. Scores are performance, accessibility, best practices and SEO. The lower accessibility score captured the notification chips during a fade at 1.33:1 contrast. Recheck animated states and real hosting before launch.

The Next route estimate dropped from 205 kB to 147 kB after importing individual Radix primitives. The main scroll libraries load on navigation or scroll intent. The hero entrance and drift use CSS to keep them off the initial critical path. The demo kit loads in a separate chunk. The development machine's Node 22.11 could not load the Tailwind build dependency, so verification used Node 22.24.

## Demo verification

The Stageshow CLI installation used skills@1.4.5 because the default skills executable expected Bun. The phone-touch reference was filmed locally. The six demos use Stageshow, including the Android Phone component. The harness isolates the exported demos at 360 and 1280 px and advances B and D through the corresponding scroll states. It preserves the selected component but removes surrounding layout. Inspect whole-page screenshots separately.

See the PNG, JSON and plain text files in [demos](demos/) for film, jumps and layout. The hero sampling window spans more than one seven-second loop. All twelve layout snapshots completed without reported fit issues. Motion coverage is incomplete where frame sampling exceeded 27 ms. The film tool also reports kit geometry selectors, intentional phone edge proximity and content changes. These logs are not blanket motion acceptance.

## Final run

The final compressed export measured 95 performance, 100 accessibility, 100 best practices and 100 SEO. LCP was 2.3 seconds, CLS 0 and total blocking time 210 ms. See [captured command output](verification.txt) for the build, lint, audit, keyboard checks, API simulations, browser runs and Lighthouse summaries.

Registering scroll-controlled Stageshow playback removed the initial 34.5 px amount jump and the 12 px before/after jump. Ten film reports remain inconclusive. Two flagged issues. C2 flags the intentionally unfilled 20% of the goal bar. C3 flags the centred card gutters and possible text settling on the branches. Four jump reports detected no issues and eight are inconclusive, including a 2.1–2.5 px SMS movement in B at a step change. Check these manually before treating motion as accepted.

The approved hosted Polish treatment did not complete. Sign-in succeeded, but the service returned a backend error on three attempts and reported no charge. The verification scan remained 35/100. All seven recognised components were vendored kit controls. See [the motion report](MOTION_SCAN.md) for the findings and recipes.
