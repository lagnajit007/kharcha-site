import {
  Container,
  Eyebrow,
  Illustration,
  StatusPill,
  exists,
} from "@/components/base";
import { Demo } from "@/demos";
import { DownloadButton } from "@/components/release";
import { BenefitsGrid } from "./benefits";
import {
  Tag,
  Stamp,
  Target,
  Users,
  ShieldCheck,
  WifiOff,
  Check,
  LockKeyhole,
  Ban,
  Database,
  Smartphone,
} from "lucide-react";

export function Benefits() {
  return (
    <section id="benefits" className="section" aria-labelledby="benefits-title">
      <Container>
        <div data-reveal className="heading">
          <Eyebrow>Key benefits</Eyebrow>
          <h2 id="benefits-title">
            <span className="muted-line">Smarter</span> everyday tracking
          </h2>
        </div>
        <BenefitsGrid />
      </Container>
    </section>
  );
}

const leftFeatures = [
  {
    id: "items",
    Icon: Tag,
    title: "Items for every payment",
    text: "Tap a suggestion or split one payment into several items, even without a bill.",
  },
  {
    id: "memory",
    Icon: Stamp,
    title: "Shop memory",
    text: "Remembers what you usually buy at each shop and suggests it next time.",
  },
  {
    id: "goals",
    Icon: Target,
    title: "Habits and goals",
    text: "Set a monthly limit for an item. Get a gentle nudge when you reach 80%.",
  },
];

const rightFeatures = [
  {
    id: "owed",
    Icon: Users,
    title: "Paid for someone",
    text: "A friend’s share goes to Owed to me. Only your share counts as spending.",
  },
  {
    id: "encrypted",
    iconName: "private",
    Icon: ShieldCheck,
    title: "Private by design",
    text: "Encrypted database on your phone. No account. No Kharcha server.",
  },
  {
    id: "offline",
    Icon: WifiOff,
    title: "Works offline",
    text: "Airplane mode? Keep tracking payments. Only update checks need internet.",
  },
];

function FeatureIcon({ id, iconName, Icon }) {
  const src = `/art/icon-${iconName || id}.webp`;
  if (exists(src)) {
    return (
      <div className="feature-clay-icon">
        <img src={src} alt="" width="48" height="48" loading="lazy" />
      </div>
    );
  }
  return (
    <div className="feature-icon">
      <Icon size={20} />
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <Container>
        <div data-reveal className="heading">
          <Eyebrow>Features</Eyebrow>
          <h2 id="features-title">
            <span className="muted-line">Built for daily UPI.</span>{" "}
            <span>Tracked on your phone.</span>
          </h2>
        </div>

        <div className="features-stage">
          <div className="feature-col left">
            {leftFeatures.map(({ id, Icon, title, text }) => (
              <article key={id} data-reveal className="feature-pill-card">
                <FeatureIcon id={id} Icon={Icon} />
                <h3>
                  {title} <StatusPill id={id} />
                </h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="feature-center-phone">
            <Demo name="B" step={1} />
          </div>

          <div className="feature-col right">
            {rightFeatures.map(({ id, iconName, Icon, title, text }) => (
              <article key={id} data-reveal className="feature-pill-card">
                <FeatureIcon id={id} iconName={iconName} Icon={Icon} />
                <h3>
                  {title} <StatusPill id={id} />
                </h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Highlights() {
  return (
    <section
      id="highlights"
      className="section"
      aria-labelledby="highlights-title"
    >
      <Container>
        <div data-reveal className="heading">
          <Eyebrow>Intelligence</Eyebrow>
          <h2 id="highlights-title">
            <span className="muted-line">Smart by</span>{" "}
            <span>learning.</span>
          </h2>
        </div>

        <div className="highlights-grid">
          <article data-reveal className="highlight-card">
            <div className="highlight-media tone-pastel-1">
              <Illustration name="feature-memory" />
            </div>
            <h3>Shop memory</h3>
            <p>
              Nine visits to Sharma Tea Stall? Kharcha already knows to suggest
              Chai before you type.
            </p>
          </article>

          <article data-reveal className="highlight-card">
            <div className="highlight-media tone-pastel-2">
              <Demo name="C2" />
            </div>
            <h3>Item budgets</h3>
            <p>
              Set separate limits for coffee, metro, or snacks so small habits
              don’t surprise you.
            </p>
          </article>

          <article data-reveal className="highlight-card">
            <div className="highlight-media tone-pastel-3">
              <Illustration name="feature-private" />
            </div>
            <h3>On-device vault</h3>
            <p>
              Everything stays encrypted on your phone with zero cloud sync.
              Your data is actually yours.
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}

export function PlanCard() {
  return (
    <section id="plan" className="section" aria-labelledby="plan-title">
      <Container>
        <div className="plan-split">
          <div className="plan-side plan-light">
            <Eyebrow>Free while in beta</Eyebrow>
            <div className="plan-price">
              <strong>₹0</strong>
              <span>/ forever in beta</span>
            </div>
            <ul className="plan-list">
              <li>
                <Check size={18} /> Unlimited items & splits
              </li>
              <li>
                <Check size={18} /> Shop memory suggestions
              </li>
              <li>
                <Check size={18} /> Works completely offline
              </li>
              <li>
                <Check size={18} /> 0 ads, 0 accounts to create
              </li>
            </ul>
            <DownloadButton />
          </div>

          <div className="plan-bridge" aria-hidden="true">
            <svg viewBox="0 0 120 80" preserveAspectRatio="none">
              <path
                d="M 120 0 C 66 0, 56 76, 0 76 L 0 80 L 120 80 Z"
                fill="var(--neem)"
              />
            </svg>
          </div>

          <div className="plan-phone-clip" aria-hidden="true">
            <div className="plan-phone">
              <Demo name="B" step={0} />
            </div>
          </div>

          <div className="plan-side plan-dark">
            <Eyebrow>Clear boundaries</Eyebrow>
            <h2 id="plan-title">Never touches your money</h2>
            <ul className="plan-list">
              <li>
                <LockKeyhole size={18} /> No bank login or UPI PIN
              </li>
              <li>
                <Ban size={18} /> Cannot move or hold money
              </li>
              <li>
                <Database size={18} /> No Kharcha cloud server
              </li>
              <li>
                <Smartphone size={18} /> Android SMS only with permission
              </li>
            </ul>
            <a href="/privacy/" className="btn on-dark">
              Read privacy details
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
