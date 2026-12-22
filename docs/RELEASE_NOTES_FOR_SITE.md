# Kharcha release checklist

- Publish a stable GitHub release marked latest with an asset named exactly `Kharcha.apk` every time. The direct link and metadata lookup depend on that spelling. GitHub skips prereleases for the latest endpoint.
- Compare the published digest, size and version against the signed download. Leave manual overrides blank unless verified for this exact APK. Clear stale overrides on every release.
- Review the feature statuses against the published sideload build. Beta.3 evidence comes from `docs/BETA_SCOPE.md` and the feature gates at that tag. Recheck backup, privacy, permissions and the FAQ with each release.
- Set the production origin without a trailing slash before deployment for absolute sitemap entries, canonical links and the install QR. Serve the export at the domain root. Verify the public main branch LICENSE before setting the licence name.
- Optional files include `public/brand/icon-1024.png`, transparent `public/art/name.webp` and `name@2x.webp`, plus `og-image.webp`. Supply home, tag-sheet, payments, items, owed-to-me and backup PNG files under public/screens. Use fictional data only.
- Run `npm ci`, `npm run lint`, `npm run build` and preview the out directory over HTTP. Retest the APK link and scan the QR on Android.
