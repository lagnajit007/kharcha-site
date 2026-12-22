# Kharcha design review

Applied [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The original owner brief is preserved in [PROMPT.md](../PROMPT.md). This later design pass supersedes its hero composition and selected wording.

## Direction

- **Product** helps Android users remember what they bought with UPI.
- **Character** is matter of fact, familiar and warm.
- **World** is the bank SMS and the paper slip a tea stall rarely hands you.
- **Moments** are the notification choice and the resulting item with its price.
- **Signature** is a receipt line pairing a quantity with a right-aligned rupee amount.

## Findings and changes

1. Spacing. The hero repeated the account claim and stacked too many rows ahead of the phone. Consolidated the facts and aligned the desktop navigation with the content edges.
2. Colour. Two lime download buttons competed in the opening viewport. The navigation now uses an outline there and a filled button after scrolling.
3. Icons. Emoji rendered differently across phones. The chai and snack choices use the existing Lucide family.
4. Copy. Replaced a general claim about other apps with the tea stall question. Removed a precise shop-learning threshold and repeated upcoming labels. Kept the beta feature gates.
5. Type. The all-caps labels and repeated pill backgrounds competed with headings. Used sentence case, smaller unboxed labels and a lighter heading weight.
6. Layout. The phone was below the opening copy. It now shares a row with the headline on desktop and stacks on narrow screens. The receipt has its own space so the payment remains visible.
7. Details. Adjusted notification padding, icon gaps and quantity alignment. Kept keyboard targets and copy controls.
8. Visual. The empty artwork slots crowded the preview. The real demo and a labelled ₹20 chai receipt now carry the story. Optional hero artwork is still supported. No new images were generated.
9. Motion. Kept the requested Stageshow playback, scroll story and reduced-motion behaviour. The decorative drift targets no longer appear without owner artwork. No hosted motion fix was run during this design pass.

## App source

Read the design rules, changelog, PRD and beta scope in the read-only Kbeta checkout. That checkout has no mobile UI_LANGUAGE.md. The scope file lives under docs at its root. No app files were changed.

## Screens

[360 px](360.png) · [768 px](768.png) · [1440 px](1440.png)

The historical Stageshow sheets and motion scan in this repository document the original build. The updated screenshots and checks below cover this revision.

## Verification

Next.js exported all routes with 147 kB initial JavaScript on the home page. Lint passed. Chromium reported no console errors at 360, 768, 1440 and 2560 px. The menu, FAQ, no-JavaScript links, reduced motion, simulated Android and iOS, 200% root text and release API success and failure checks passed. The desktop anchor landed 96.48 px below the top.

Lighthouse mobile on the Brotli preview measured 95 performance, 100 accessibility, 100 best practices and 100 SEO. LCP was 2,479 ms, CLS was zero and total blocking time was 160 ms. These measurements are local and do not cover physical devices or production hosting.
