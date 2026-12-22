import sharp from "sharp";
import { existsSync } from "node:fs";
const icon = "public/brand/icon-1024.png";
for (const n of [32, 180, 192, 512])
  await sharp(existsSync(icon) ? icon : "public/mark.svg", { density: 640 })
    .resize(n, n)
    .png()
    .toFile("public/icon-" + n + ".png");
