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
      title="Built for how India actually pays."
      lead="Small payments, many apps, no receipts. Kharcha is made for that."
    >
      <div className="bento">
        <BentoTile
          id="items"
          title="Items for every payment"
          text="Even the tea stall with no bill. Kharcha learns “₹20 here is usually chai” and asks with one tap."
        >
          <Demo name="C1" />
        </BentoTile>
        <BentoTile
          id="memory"
          title="Shop memory"
          text="Tag a shop three times and the right answer is already selected."
        >
          <Illustration name="feature-memory" />
          <b>Seen 9 times → Chai</b>
        </BentoTile>
        <BentoTile
          id="goals"
          title="Habits and goals"
          text="Count items, not just rupees: “70 packs, ₹1,400”. Set a monthly limit and get a nudge at 80%."
        >
          <Demo name="C2" />
        </BentoTile>
        <BentoTile
          id="owed"
          title="Paid for someone"
          text="Paid for a friend? It stays out of your own spend and shows under Owed to me until they pay back."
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
          <h2>Kharcha never touches your money.</h2>
          <p>
            It does not move money, ask for your bank login, your UPI PIN or
            your card details. It only reads messages already on your phone, and
            only if you allow it.
          </p>
        </div>
        <Illustration name="feature-private" />
      </Reveal>
      <div className="stats">
        {["accounts to create", "ads", "tabs, nothing to learn"].map((s, i) => (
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
      title="A bank statement tells you where. Kharcha tells you what."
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
