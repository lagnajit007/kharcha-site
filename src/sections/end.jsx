import { Section, Container, Card, Illustration } from "@/components/base";
import { DownloadButton, Email } from "@/components/release";
import { FaqAccordion } from "@/components/ui/faq";
import { CONFIG } from "@/content/config";
export function FAQ() {
  return (
    <Section id="faq" title="Questions people ask first." eyebrow="FAQ">
      <div className="faq">
        <FaqAccordion />
        {CONFIG.contactEmail && (
          <Card>
            <h3>Still stuck?</h3>
            <Email label="Email us" />
          </Card>
        )}
      </div>
    </Section>
  );
}
export function FinalCTA() {
  return (
    <Container>
      <div className="dark final">
        <div>
          <h2>Know what every rupee bought.</h2>
          <p className="lead">Free while in beta. Android only for now.</p>
          <DownloadButton variant="dark" />
        </div>
        <Illustration name="final-cta" />
      </div>
    </Container>
  );
}
