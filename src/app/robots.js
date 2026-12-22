import { origin } from "@/content/config";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(origin ? { sitemap: origin + "/sitemap.xml" } : {}),
  };
}
