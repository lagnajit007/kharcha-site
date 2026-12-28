import {
  Container,
  Eyebrow,
  Illustration,
  StatusPill,
} from "@/components/base";
import { Demo } from "@/demos";
import { DownloadButton } from "@/components/release";
import { BenefitsGrid } from "./benefits";
import {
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

        <div className="bento-grid">
          {/* Tile 1: Tall left neem card with rising Android phone */}
          <article className="bento-card bento-tall bento-neem">
            <div className="bento-copy">
              <h3>Items for every payment</h3>
              <p>
                Tap a suggestion or split one payment into several items, even
                without a bill.
              </p>
            </div>
            <div className="bento-phone-wrap" aria-hidden="true">
              <div className="bento-phone">
                <Demo name="B" step={1} />
              </div>
            </div>
          </article>

          {/* Tile 2: Wide top-right sage/lime-soft card — clean surface, zero nested boxes */}
          <article className="bento-card bento-wide bento-tint">
            <div className="bento-copy">
              <h3>Shop memory</h3>
              <p>
                Remembers what you usually buy at each shop and suggests it next
                time.
              </p>
            </div>
            <div className="bento-memory-open" aria-hidden="true">
              <div className="bento-memory-row">
                <i>S</i>
                <div>
                  <b>Sharma Tea Stall</b>
                  <small>9 visits this month</small>
                </div>
                <span className="bento-amt">₹20</span>
              </div>
              <div className="bento-memory-divider" />
              <div className="bento-memory-tags">
                <span className="active">
                  <Check size={13} /> Chai × 1
                </span>
                <span>Snacks</span>
                <span>Biscuits</span>
              </div>
            </div>
          </article>

          {/* Tile 3: Middle calm card — Works offline */}
          <article className="bento-card bento-offline bento-sage">
            <div className="bento-offline-icon" aria-hidden="true">
              <WifiOff size={22} />
            </div>
            <h3>Works offline</h3>
            <p className="bento-offline-sub">
              Airplane mode? Keep logging payments. Only update checks need the
              internet.
            </p>
            <span className="bento-offline-meta">
              <ShieldCheck size={14} /> 0 cloud servers
            </span>
          </article>

          {/* Tile 4: Right dark neem card — clean split ledger directly on surface */}
          <article className="bento-card bento-owed bento-neem">
            <div className="bento-copy">
              <h3>Paid for someone</h3>
              <p>
                A friend’s share goes to Owed to me. Only your share counts as
                spending.
              </p>
            </div>
            <ul className="bento-ledger" aria-hidden="true">
              <li>
                <i className="me">Y</i>
                <span>My share</span>
                <b>₹200</b>
              </li>
              <li>
                <i className="rohan">R</i>
                <span>
                  Rohan <small>Owed</small>
                </span>
                <b className="lime-num">₹200</b>
              </li>
              <li>
                <i className="mira">M</i>
                <span>
                  Mira <small>Owed</small>
                </span>
                <b className="lime-num">₹200</b>
              </li>
            </ul>
          </article>

          {/* Tile 5: Bottom-left bright lime gradient — direct checklist, zero tilted box */}
          <article className="bento-card bento-bottom-left bento-lime">
            <div className="bento-copy">
              <h3>Private by design</h3>
              <p>
                Encrypted database on your phone. No account, no ads, and no
                Kharcha server.
              </p>
            </div>
            <ul className="bento-privacy-list" aria-hidden="true">
              <li>
                <LockKeyhole size={15} /> Encrypted on-device
              </li>
              <li>
                <Ban size={15} /> No bank login or PIN
              </li>
              <li>
                <Database size={15} /> Zero cloud sync
              </li>
            </ul>
          </article>

          {/* Tile 6: Bottom-right soft sage — donut chart directly on surface */}
          <article className="bento-card bento-bottom-right bento-sage">
            <div className="bento-copy">
              <h3>
                Habits and goals <StatusPill id="goals" />
              </h3>
              <p>
                Set a monthly limit for an item and get a gentle nudge when you
                reach 80%.
              </p>
            </div>
            <div className="bento-donut-open" aria-hidden="true">
              <div className="bento-donut-wrap">
                <svg viewBox="0 0 120 120" className="bento-donut">
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#E3E8DB"
                    strokeWidth="12"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#4E9F6F"
                    strokeWidth="12"
                    strokeDasharray="116 276.5"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#C9853A"
                    strokeWidth="12"
                    strokeDasharray="64 276.5"
                    strokeDashoffset="-126"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#3F7FBF"
                    strokeWidth="12"
                    strokeDasharray="36 276.5"
                    strokeDashoffset="-200"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#C25A7C"
                    strokeWidth="12"
                    strokeDasharray="24 276.5"
                    strokeDashoffset="-246"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="bento-donut-center">
                  <small>Monthly</small>
                  <b>₹8,440</b>
                </div>
              </div>
              <ul className="bento-legend">
                <li>
                  <i style={{ background: "#4E9F6F" }} /> Food
                </li>
                <li>
                  <i style={{ background: "#C9853A" }} /> Groceries
                </li>
                <li>
                  <i style={{ background: "#3F7FBF" }} /> Travel
                </li>
                <li>
                  <i style={{ background: "#C25A7C" }} /> Habits
                </li>
              </ul>
            </div>
          </article>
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
          <article className="highlight-card">
            <div className="highlight-media tone-pastel-1">
              <Illustration name="feature-memory" />
            </div>
            <h3>Shop memory</h3>
            <p>
              Nine visits to Sharma Tea Stall? Kharcha already knows to suggest
              Chai before you type.
            </p>
          </article>

          <article className="highlight-card">
            <div className="highlight-media tone-pastel-2">
              <Demo name="C2" />
            </div>
            <h3>Item budgets</h3>
            <p>
              Set separate limits for coffee, metro, or snacks so small habits
              don’t surprise you.
            </p>
          </article>

          <article className="highlight-card">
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
                d="M 120 0 C 66 0, 54 80, 0 80 L 120 80 Z"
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
