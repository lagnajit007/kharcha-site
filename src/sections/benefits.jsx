import { Demo } from "@/demos";
import { story } from "@/content/copy";
import { live } from "@/content/features";

export function BenefitsGrid() {
  const cards = story.map(([title, text], i) => ({
    title,
    text:
      i === 0 && live("alerts")
        ? text.replace("bank SMS", "bank SMS or UPI app alert")
        : text,
  }));

  return (
    <div className="benefits-grid">
      {cards.map((card, i) => (
        <article
          key={card.title}
          className={"benefit-card " + (i === 1 ? "flipped" : "")}
        >
          <div className="benefit-text">
            <h3>
              {card.title}
              {i === 2 && !live("goals") && (
                <span className="status">Coming soon</span>
              )}
            </h3>
            <p>{card.text}</p>
          </div>
          <div
            className={"benefit-screen " + (i === 1 ? "flip" : "")}
            aria-hidden="true"
          >
            <Demo name="B" step={i} />
          </div>
        </article>
      ))}
    </div>
  );
}
