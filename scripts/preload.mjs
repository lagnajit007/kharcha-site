// Static hosting cannot forward Next's HTTP Link hints. Put the font hint in each document.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const media = "out/_next/static/media";
const fonts = readdirSync(media).filter((name) => name.endsWith(".woff2"));
for (const path of readdirSync("out", { recursive: true }).filter((name) =>
  name.endsWith(".html"),
)) {
  const file = join("out", path);
  const html = readFileSync(file, "utf8");
  if (html.includes('as="font"')) continue;
  const hints = fonts
    .map(
      (name) =>
        `<link rel="preload" href="/_next/static/media/${name}" as="font" type="font/woff2" crossorigin="anonymous" fetchpriority="high"/>`,
    )
    .join("");
  writeFileSync(file, html.replace("<head>", "<head>" + hints));
}
