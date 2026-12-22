# Kharcha

A static, light-theme website for the Kharcha Android beta. The mobile code and APK are maintained separately.

Use Node 22.13 or newer. The verified local runtime was 22.24.0.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The preview serves the export on [localhost](http://127.0.0.1:4190) with Brotli compression. Deploy the contents of `out/` at the domain root with compression enabled. The export contains no server functions.

- [Release and asset checklist](docs/RELEASE_NOTES_FOR_SITE.md)
- [Current design review and screenshots](docs/UNSLOP.md)
- [Original test results and limitations](docs/QA.md)
- [Motion scan](docs/MOTION_SCAN.md)
- [Demo contact sheets and verification logs](docs/demos)

Edit the site configuration and statuses in `src/content/`. Rebuild after changing assets or content. The site uses local Inter, shadcn-style Radix controls, and the vendored Stageshow kit. See the font licence and the kit notices alongside those files.
