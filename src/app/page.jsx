import { Hero } from "@/sections/hero";
import { Problem } from "@/sections/story";
import { Benefits, Features, PlanCard } from "@/sections/features";
import { Connect } from "@/sections/privacy";
import { FAQ } from "@/sections/end";
import { GetStarted, WaitlistSection } from "@/sections/download";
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
      <Problem />
      <Benefits />
      <Features />
      <Connect />
      <PlanCard />
      <FAQ />
      <GetStarted />
      <WaitlistSection />
    </>
  );
}
