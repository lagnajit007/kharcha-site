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
        <Eyebrow>Bank SMS and Kharcha</Eyebrow>
        <h2 id="problem" className="words">
          {"₹20 at the tea stall. Was it chai, biscuits or both? Your bank statement only shows the shop."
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
    <Section
      id="how"
      title="From bank SMS to item history"
      eyebrow="How it works"
    >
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
