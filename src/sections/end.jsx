import { Container, Eyebrow } from "@/components/base";
import { Email } from "@/components/release";
import { FaqAccordion } from "@/components/ui/faq";
import { CONFIG } from "@/content/config";

export function FAQ() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <Container>
        <div data-reveal className="heading">
          <Eyebrow>FAQs</Eyebrow>
          <h2 id="faq-title">
            <span className="muted-line">Got questions?</span>{" "}
            <span>Here are the answers.</span>
          </h2>
        </div>
        <div className="faq-center">
          <FaqAccordion />
          {CONFIG.contactEmail && (
            <p className="faq-help">
              Still stuck? <Email label="Email us" />
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
