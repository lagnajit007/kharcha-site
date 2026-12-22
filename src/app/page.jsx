import { Hero, MarqueeChips } from "@/sections/hero";
import { Problem, How } from "@/sections/story";
import { Features, Boundaries, CompareTable } from "@/sections/features";
import { Privacy, Gallery } from "@/sections/privacy";
import { GetStarted } from "@/sections/download";
import { FAQ, FinalCTA } from "@/sections/end";
import { download } from "@/content/config";
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Kharcha",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Android",
            offers: { price: "0", priceCurrency: "INR" },
            downloadUrl: download,
          }),
        }}
      />
      <Hero />
      <MarqueeChips />
      <Problem />
      <How />
      <Features />
      <Boundaries />
      <CompareTable />
      <Privacy />
      <Gallery />
      <GetStarted />
      <FAQ />
      <FinalCTA />
    </>
  );
}
