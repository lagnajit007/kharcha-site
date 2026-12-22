import {
  Section,
  StatusPill,
  Illustration,
  Container,
  Reveal,
  Eyebrow,
} from "@/components/base";
import { Demo } from "@/demos";
import { Check, WifiOff } from "lucide-react";
function BentoTile({ id, title, text, children }) {
  return (
    <article data-reveal className="card big tile">
      <h3>
        {title} <StatusPill id={id} />
      </h3>
      <p>{text}</p>
      {children}
    </article>
  );
}
export function Features() {
  return (
    <Section
      id="features"
      eyebrow="Features"
      title="Track the little things you buy every day"
      lead="See what you spend on chai, milk or metro rides across shops."
    >
      <div className="bento">
        <BentoTile
          id="items"
          title="Items for every payment"
          text="Tap a suggestion or split a single payment into several items, even when there’s no bill."
        >
          <Demo name="C1" />
        </BentoTile>
        <BentoTile
          id="memory"
          title="Shop memory"
          text="Kharcha remembers what you usually buy at each shop and suggests it next time."
        >
          <Illustration name="feature-memory" />
          <b>Seen 9 times → Chai</b>
        </BentoTile>
        <BentoTile
          id="goals"
          title="Habits and goals"
          text="Set a monthly limit for an item. Get a nudge when you reach 80%."
        >
          <Demo name="C2" />
        </BentoTile>
        <BentoTile
          id="owed"
          title="Paid for someone"
          text="A friend’s share of dinner goes to Owed to me. Only your share counts towards your spending."
        >
          <Demo name="C3" />
        </BentoTile>
        <BentoTile
          id="encrypted"
          title="Private by design"
          text="Your data lives in an encrypted database on your phone. No account. No Kharcha server."
        >
          <Illustration name="feature-private" />
        </BentoTile>
        <BentoTile
          id="offline"
          title="Works without internet"
          text="Airplane mode? Keep tracking payments offline. Checking for updates needs a connection."
        >
          <WifiOff size={46} />
        </BentoTile>
      </div>
    </Section>
  );
}
export function Boundaries() {
  return (
    <Container>
      <Reveal className="dark">
        <div>
          <Eyebrow>Clear boundaries</Eyebrow>
          <h2>Kharcha never touches your money</h2>
          <p>
            It does not move money, ask for your bank login, your UPI PIN or
            your card details. It only reads messages already on your phone, and
            only if you allow it.
          </p>
        </div>
        <Illustration name="feature-private" />
      </Reveal>
      <div className="stats">
        {["accounts to create", "ads", "tabs in the app"].map((s, i) => (
          <div className="card" key={s}>
            <strong>{i === 2 ? 3 : 0}</strong> {s}
          </div>
        ))}
      </div>
    </Container>
  );
}
const rows = [
  ["Shows payee and amount", 1, 1],
  ["Groups by category", 0, 1],
  ["Knows what you bought (items)", 0, 0],
  ["Habits by item", 0, 0],
  ["Works offline, no account", 0, "Varies"],
  ["Learns your usual items per shop", 0, 0],
];
export function CompareTable() {
  return (
    <Section
      id="compare"
      eyebrow="Why Kharcha"
      title="What you can see after a payment"
    >
      <div
        className="table-wrap"
        tabIndex={0}
        role="region"
        aria-label="Feature comparison"
      >
        <table>
          <thead>
            <tr>
              {["Feature", "Bank app", "Most expense trackers", "Kharcha"].map(
                (label) => (
                  <th scope="col" key={label}>
                    {label}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {[...cells, 1].map((v, i) => (
                  <td key={i}>
                    {v === "Varies" ? (
                      v
                    ) : v ? (
                      <Check role="img" aria-label="Yes" />
                    ) : (
                      <span role="img" aria-label="No">
                        –
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="micro">General comparison. Individual apps differ.</p>
    </Section>
  );
}
