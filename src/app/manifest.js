import { theme } from "@/content/tokens";
export const dynamic = "force-static";
export default function manifest() {
  return {
    name: "Kharcha",
    short_name: "Kharcha",
    start_url: "/",
    theme_color: theme,
    icons: [192, 512].map((size) => ({
      src: "/icon-" + size + ".png",
      sizes: size + "x" + size,
      type: "image/png",
    })),
  };
}
