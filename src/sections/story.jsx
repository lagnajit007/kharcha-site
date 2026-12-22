import {
  Section,
  Container,
  Eyebrow,
  StatusPill,
  Illustration,
} from "@/components/base";
import { Demo } from "@/demos";
import { story } from "@/content/copy";
import { live } from "@/content/features";
export function Problem() {
  return (
    <section className="section" aria-labelledby="problem">
      <Container>
        <Eyebrow>The problem</Eyebrow>
        <h2 id="problem" className="words">
          {"Your bank says “SHARMA TEA ST ₹20”. Your memory says nothing. Every app shows a payee and an amount. None of them knows what you bought."
            .split(" ")
            .map((word, i) => (
              <span key={i}>{word} </span>
            ))}
        </h2>
        <div className="problem-row">
          <Demo name="D" />
          <Illustration name="problem-tangle" />
        </div>
      </Container>
    </section>
  );
}
export function How() {
  return (
    <Section id="how" title="One tap, no typing." eyebrow="How it works">
      <div className="story">
        <ol>
          {story.map(([title, text], i) => (
            <li key={title}>
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>
                {i === 0 && live("alerts")
                  ? text.replace("bank SMS", "bank SMS or UPI app alert")
                  : text}{" "}
                {i === 2 && <StatusPill id="goals" />}
              </p>
              <div className="mobile-story">
                <Demo name="B" step={i} />
              </div>
            </li>
          ))}
        </ol>
        <div className="desktop-story">
          <Demo name="B" />
        </div>
      </div>
    </Section>
  );
}
