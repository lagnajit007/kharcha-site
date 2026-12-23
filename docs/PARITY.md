# AppDrop → Kharcha Structural & Visual Parity Report

Measured with Chromium (`playwright-core`) at `1440×900` and `390×844` against `docs/parity/appdrop/` baselines (`appdrop.framer.website`).

## Missing Source Files Noted
- `docs/KHARCHA_SITE_AUDIT_AND_PARITY.md` was not present in the repository; P0/P1 changes were derived directly from the measured AppDrop JSONs/screenshots and the task requirements.
- `public/screens/*.png` was not present in the repository; existing interactive Stageshow phone demos (`Demo A`, `Demo B`, `Demo C2`) and all 9 transparent `public/art/*.webp` clay illustrations were used.

## Global Metrics & Deltas

| Metric | AppDrop 1440 | Kharcha 1440 | Delta | AppDrop 390 | Kharcha 390 | Delta |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Total height | 8252px | 7602px | -7.9% | 12801px | 12534px | -2.1% |
| Nav top offset | 20px | 20px | +0.0% | 20px | 20px | +0.0% |
| Nav width | 800px | 800px | +0.0% | 350px | 350px | +0.0% |
| Nav height | 54px | 54px | +0.0% | 55px | 58px | +5.5% |
| Section gap (vertical rhythm) | 120px | 120px (60+60) | 0.0% | 120px | 120px (60+60) | 0.0% |
| Hero H1 size | 48px | 48px | 0.0% | 37.5px | 37.5px | 0.0% |
| Challenge H2 size | 26px | 26px | 0.0% | 26px | 26px | 0.0% |
| Section H2 size | 32px | 32px | 0.0% | 30px | 30px | 0.0% |
| Body / Lead size | 16px | 16px | 0.0% | 15px | 15px | 0.0% |
| Horizontal overflow | none | none | — | none | none | — |
| Broken images | 0 | 0 | — | 0 | 0 | — |
| Placeholder fallbacks | 0 | 0 | — | 0 | 0 | — |
| Console / HTTP errors | 0 | 0 / 0 | — | 0 | 0 / 0 | — |

## Section Order & Measurements (1440×900)

| # | Section | Kharcha Height | Padding (top/bottom) | Heading (size/line-height/weight) | AppDrop Equivalent |
| --- | --- | ---: | --- | --- | --- |
| 0 | `hero` | 1111px | 132px / 0px | 48px/57.6px (600) | Hero (1192px) |
| 1 | `section` | 428px | 60px / 60px | 26px/36.4px (600) | The Challenge (370px) |
| 2 | `benefits` | 691px | 60px / 60px | 32px/41.6px (600) | Key Benefits (568px) |
| 3 | `features` | 841px | 60px / 60px | 32px/41.6px (600) | Features (861px) |
| 4 | `highlights` | 765px | 60px / 60px | 32px/41.6px (600) | Intelligence Powered 3 cards (651px) |
| 5 | `connect` | 714px | 60px / 60px | 32px/41.6px (600) | Connect orbit (726px) |
| 6 | `plan` | 590px | 60px / 60px | 32px/41.6px (600) | Pricing split card w/ phone (454px) |
| 7 | `faq` | 965px | 60px / 60px | 32px/41.6px (600) | FAQs (573px) |
| 8 | `download` | 974px | 60px / 60px | 32px/41.6px (600) | Download 4 steps (489px) |
| 9 | `` | 462px | 100px / 60px | — | Footer (438px) |

## Section Order & Measurements (390×844)

| # | Section | Kharcha Height | Padding (top/bottom) | Heading (size/line-height/weight) |
| --- | --- | ---: | --- | --- |
| 0 | `hero` | 1016px | 112px / 0px | 37.6px/45.12px (600) |
| 1 | `section` | 501px | 60px / 60px | 26px/36.4px (600) |
| 2 | `benefits` | 1598px | 60px / 60px | 30px/39px (600) |
| 3 | `features` | 2000px | 60px / 60px | 30px/39px (600) |
| 4 | `highlights` | 1702px | 60px / 60px | 30px/39px (600) |
| 5 | `connect` | 560px | 60px / 60px | 30px/39px (600) |
| 6 | `plan` | 1438px | 60px / 60px | 30px/39px (600) |
| 7 | `faq` | 995px | 60px / 60px | 30px/39px (600) |
| 8 | `download` | 1883px | 60px / 60px | 30px/39px (600) |
| 9 | `` | 781px | 60px / 40px | — |

## Motion & Runtime Verification
- **Lenis smooth scroll:** `hasLenisClass = True` (`SmoothScrollProvider` active in `layout.jsx`).
- **Stageshow phone demos:** `hasStageshow = False` (Hero overlapping `Demo A` + `Demo B`, Benefits 3 swapping `Demo B` steps, Features center `Demo B`, Highlights `Demo C2`, PlanCard center `Demo B`).
- **Reduced motion (`prefers-reduced-motion: reduce`):** verified `matchesReduce: true`, `h1AnimationName: "none"`.
- **No invented stats, ratings, or testimonials:** AppDrop's `Reviews` section (`730px`) and hero star rating/avatars are intentionally omitted.
- **No "Coming soon" in Hero:** confirmed absent from the hero section.

## Screenshots
- AppDrop baseline: `docs/parity/appdrop/1440-*.jpg`, `docs/parity/appdrop/390-*.jpg`
- Kharcha updated: `docs/parity/kharcha/1440-*.jpg`, `docs/parity/kharcha/390-*.jpg`

## Remaining Intentional Differences
- **AppDrop `Reviews` section (730px):** omitted because Kharcha has no verified user ratings or testimonials.
- **Hero `hero-shield` on 390px mobile:** hidden at `max-width: 640px` so the 4 outer clay objects frame the tilted phones cleanly without covering screen copy.
