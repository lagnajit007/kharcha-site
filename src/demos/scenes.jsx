import { useState } from "react";
import { Stage } from "@/stageshow/stage";
import { Phone } from "@/stageshow/phone";
import { Collapse, Count, Swap } from "@/stageshow/motion";
import { Meter, Toast } from "@/stageshow/parts";
import { Chart } from "@/stageshow/chart";
import {
  ArrowDownLeft,
  Check,
  ChevronRight,
  Coffee,
  Cookie,
  Plus,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Users,
} from "lucide-react";
import "./scenes.css";

const initial = { phase: 0 };
const initialA = { phase: 0 };
const initialB = { beat: 0 };
const initialC2 = { cups: 36 };
const cursorRestA = { x: 250, y: 270 };

const formatINR = (n) => Math.round(n).toLocaleString("en-IN");

async function scrollScene(act) {
  act.mark("scroll-ready");
}

async function chai(a) {
  await a.set({ phase: 0 });
  await a.wait(650);
  await a.set({ phase: 1 });
  await a.wait(520);
  await a.set({ phase: 2 });
  await a.click("hero-chai-chip");
  await a.set({ phase: 3 });
  await a.wait(280);
  await a.set({ phase: 4 });
  await a.wait(620);
  await a.set({ phase: 5 });
  await a.wait(1950);
  await a.set({ phase: 0 });
  a.place(cursorRestA);
  await a.wait(850);
}

async function storyLoop(a) {
  await a.set({ beat: 0 });
  await a.wait(900);
  await a.set({ beat: 1 });
  await a.wait(2400);
  await a.set({ beat: 2 });
  await a.wait(2200);
  await a.set({ beat: 0 });
  await a.wait(1000);
}

async function budgetCycle(a) {
  await a.set({ cups: 36 });
  await a.wait(800);
  await a.set({ cups: 38 });
  await a.wait(1100);
  await a.set({ cups: 40 });
  await a.wait(2300);
  await a.set({ cups: 36 });
  await a.wait(900);
}

function PhoneFrame({ children, width = 360, className = "" }) {
  return (
    <Phone
      frame="android"
      width={width}
      status={true}
      time="9:41"
      wallpaper="var(--canvas)"
    >
      <div className={"screen" + (className ? " " + className : "")}>
        {children}
      </div>
    </Phone>
  );
}

function PayBadge({ kind = "chai" }) {
  if (kind === "groceries") {
    return (
      <i className="pay-icon groceries" aria-hidden="true">
        <ShoppingBag size={18} />
      </i>
    );
  }
  if (kind === "split") {
    return (
      <i className="pay-icon split" aria-hidden="true">
        <Users size={18} />
      </i>
    );
  }
  return (
    <i className="pay-icon chai" aria-hidden="true">
      <Coffee size={18} />
    </i>
  );
}

function Payment({
  merchant = "Sharma Tea Stall",
  sub = "Chai × 1",
  amount = "₹20",
  kind = "chai",
  highlight = false,
}) {
  return (
    <div className={"payment" + (highlight ? " is-highlight" : "")}>
      <PayBadge kind={kind} />
      <div className="payment-meta">
        <strong>{merchant}</strong>
        <small>{sub}</small>
      </div>
      <b>{amount}</b>
    </div>
  );
}

function Suggestions({ selected, interactiveTarget }) {
  return (
    <div className="suggest">
      <span
        data-target={interactiveTarget || undefined}
        className={selected ? "chosen" : ""}
      >
        <Coffee size={15} /> Chai
      </span>
      <span>
        <Cookie size={15} /> Snacks
      </span>
      <span>More</span>
    </div>
  );
}

function Money({ added, compactCard = false }) {
  return (
    <div className={"money" + (compactCard ? " money-compact" : "")}>
      <div className="money-top">
        <span>Spent this month</span>
        <span className="money-pill">On-device</span>
      </div>
      <div className="money-val">
        <sup>₹</sup>
        <Count value={added ? 8440 : 8420} format={formatINR} duration={520} />
      </div>
      {!compactCard && (
        <div className="money-meta">
          <span>No account</span>
          <span>Offline ready</span>
        </div>
      )}
    </div>
  );
}

function AppNav({ active = "payments" }) {
  const tabs = [
    ["payments", "Payments", Receipt],
    ["items", "Items", Tag],
    ["owed", "Owed", Users],
    ["vault", "Vault", ShieldCheck],
  ];
  return (
    <nav className="app-nav" aria-hidden="true">
      {tabs.map(([id, label, Icon]) => (
        <span
          key={id}
          className={"app-nav-item" + (active === id ? " active" : "")}
        >
          <Icon size={16} />
          <span>{label}</span>
        </span>
      ))}
    </nav>
  );
}

function Home({ phase }) {
  const added = phase === 4 || phase === 5;
  return (
    <PhoneFrame width={360} className="screen-home">
      <div className="screen-head">
        <span className="screen-title">
          Kharcha
          <span className="month-pill">This month</span>
        </span>
        <span className="head-plus" aria-hidden="true">
          <Plus size={20} />
        </span>
      </div>

      <Money added={added} />

      <div className="todo">
        <span>To tag</span>
        <b>{added ? "0" : "1"}</b>
      </div>

      <div className="section-label">Recent</div>

      <div className="ledger">
        <Collapse open={added} reveal="drop">
          <Payment
            merchant="Sharma Tea Stall"
            sub="Chai × 1"
            amount="₹20"
            kind="chai"
          />
        </Collapse>
        <Payment
          merchant="Gupta Kirana"
          sub="Milk × 2"
          amount="₹140"
          kind="groceries"
        />
        <Payment
          merchant="Rohan"
          sub="Dinner split · Owed"
          amount="₹200"
          kind="split"
        />
      </div>

      <div className={"notice" + (phase > 0 && phase < 4 ? " show" : "")}>
        <small>Kharcha · now</small>
        <strong>₹20 at Sharma Tea Stall · What was it?</strong>
        <Suggestions
          selected={phase === 3}
          interactiveTarget="hero-chai-chip"
        />
      </div>

      <div className="hero-toast-wrap" aria-live="off">
        <Toast
          show={phase === 5}
          icon={<Check size={15} />}
          action="Undo"
          className="hero-toast"
        >
          Tagged Chai × 1
        </Toast>
      </div>

      <AppNav active="payments" />
    </PhoneFrame>
  );
}

function Story({ step = 0, beat = 0 }) {
  const current = step ?? 0;
  const headTitle =
    current === 2 ? "Habits" : current === 1 ? "Tag item" : "Payments";
  const items = [
    ["Chai", "38 cups", "₹760", 84, "chai"],
    ["Milk", "8 packs", "₹560", 62, "milk"],
    ["Biscuits", "12 packs", "₹120", 22, "snacks"],
  ];

  return (
    <PhoneFrame width={248} className="screen-story">
      <div className="screen-head story-head">
        <span className="screen-title">{headTitle}</span>
        <span className="head-plus" aria-hidden="true">
          <Plus size={18} />
        </span>
      </div>

      <Money added={current > 0} compactCard />

      <div className="pages" data-index={current}>
        <div className="story-page">
          <div className={"sms" + (beat >= 1 ? " is-active" : "")}>
            <div className="sms-top">
              <span>Bank SMS · On-device</span>
              <span className="sms-dot" />
            </div>
            <strong>₹20 debited · SHARMA TEA ST</strong>
            <small>Ref UPI/4821 · OTPs ignored</small>
          </div>

          <div className={"captured" + (beat >= 1 ? " show" : "")}>
            <span className="cap-icon">
              <ArrowDownLeft size={16} />
            </span>
            <span>Captured locally</span>
            <small>Just now</small>
          </div>

          <Payment
            merchant="Sharma Tea Stall"
            sub={beat >= 2 ? "To tag · Tap to confirm" : "To tag"}
            amount="₹20"
            kind="chai"
            highlight={beat >= 2}
          />

          <div className="section-label">Recent</div>

          <Payment
            merchant="Gupta Kirana"
            sub="Milk × 2"
            amount="₹140"
            kind="groceries"
          />
          <Payment
            merchant="Rohan"
            sub="Dinner split · ₹200"
            amount="₹200"
            kind="split"
          />
        </div>

        <div className="story-page">
          <div className="memory-banner">
            <Payment
              merchant="Sharma Tea Stall"
              sub="Shop memory · Usually Chai"
              amount="₹20"
              kind="chai"
            />
          </div>

          <div className="tag-sheet">
            <div className="tag-sheet-head">
              <span>What was it?</span>
              <span className="memory-chip">Auto-suggested</span>
            </div>
            <div className="suggest story-suggest">
              <span className={beat >= 1 ? "chosen" : ""}>
                <Coffee size={15} /> Chai
              </span>
              <span>
                <Cookie size={15} /> Snacks
              </span>
              <span>Split</span>
              <span>More</span>
            </div>
            <div className={"saved" + (beat >= 1 ? " show" : "")}>
              <span className="saved-check">
                <Check size={14} />
              </span>
              <span>Chai × 1 saved</span>
              <small>{beat === 2 ? "Remembered" : "₹20"}</small>
            </div>
          </div>

          <div className="section-label">Recent</div>

          <Payment
            merchant="Gupta Kirana"
            sub="Milk × 2"
            amount="₹140"
            kind="groceries"
          />
          <Payment
            merchant="Rohan"
            sub="Owed to me · Dinner"
            amount="₹200"
            kind="split"
          />
        </div>

        <div className="story-page">
          <div className="habits-card">
            <div className="habits-head">
              <strong>This month</strong>
              <small>3 items tracked</small>
            </div>
            {items.map(([item, number, amount, width, tone]) => (
              <div key={item} className="bar-row">
                <div className="bar-meta">
                  <span>
                    {item} · <small>{number}</small>
                  </span>
                  <b>{amount}</b>
                </div>
                <div className="bar-track">
                  <div
                    className={"bar-fill " + tone}
                    style={{ width: width + "%" }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="goal">
            <div className="goal-head">
              <strong>Chai habit</strong>
              <span className="goal-pill">On track</span>
            </div>
            <div className="goal-meter-wrap">
              <Meter value={beat >= 1 ? 0.76 : 0.72} tone="accent" />
              <span
                className="nudge-tick"
                style={{ left: "80%" }}
                aria-hidden="true"
              />
            </div>
            <div className="goal-foot">
              <span>{beat >= 1 ? "38" : "36"} of 50 cups</span>
              <small>Nudge at 80%</small>
            </div>
          </div>

          <Payment
            merchant="Owed to me · Rohan"
            sub="Dinner split"
            amount="₹200"
            kind="split"
          />
        </div>
      </div>

      <AppNav active={current === 2 ? "items" : "payments"} />
    </PhoneFrame>
  );
}

async function cycle(a) {
  for (const phase of [1, 2, 3, 4, 5]) {
    await a.wait(800);
    await a.set({ phase });
  }
}

async function fill(a) {
  for (const phase of [1, 2, 3]) {
    await a.wait(580);
    await a.set({ phase });
  }
}

function ItemBudgetCard({ stageCups, compact }) {
  const MAX = 50;
  const [userCups, setUserCups] = useState(null);
  const cups = userCups ?? stageCups;

  const pct = Math.min(100, Math.round((cups / MAX) * 100));
  const state = cups >= MAX ? "over" : pct >= 80 ? "near" : "ok";
  const tone =
    state === "over" ? "danger" : state === "near" ? "warning" : "accent";
  const label =
    state === "over"
      ? "Limit reached"
      : state === "near"
        ? "80% nudge"
        : "On track";

  const paceData = [4, 6, 5, 7, 4, 6, Math.min(12, Math.max(3, cups - 32))];

  return (
    <div
      className={"mini budget-card" + (compact ? " is-compact" : "")}
      data-state={state}
    >
      <div className="line budget-head">
        <span className="budget-title">
          <span className="budget-icon" aria-hidden="true">
            <Coffee size={15} />
          </span>
          Item budgets
        </span>
        <Count
          value={cups}
          format={(n) => `${Math.round(n)} / ${MAX} cups`}
          duration={420}
          className="budget-count"
        />
      </div>

      <div className="budget-primary">
        <div className="line budget-meta">
          <span className="budget-item-name">Chai</span>
          <span className={"budget-state " + state}>
            <Swap id={state}>{label}</Swap>
          </span>
          <b>{pct}%</b>
        </div>
        <div className="budget-meter-wrap">
          <Meter value={pct / 100} tone={tone} className="budget-meter" />
          <span
            className="nudge-tick"
            style={{ left: "80%" }}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="budget-pace">
        <div className="budget-pace-head">
          <span>7-day pace</span>
          <small>Cups / day</small>
        </div>
        <Chart
          kind="bars"
          data={paceData}
          width={compact ? 204 : 272}
          height={compact ? 30 : 38}
          max={12}
          show
        />
      </div>

      <div className="budget-others">
        <div className="budget-mini-row">
          <span>Milk</span>
          <div className="budget-mini-track">
            <span style={{ width: "67%" }} />
          </div>
          <b>8/12 packs</b>
        </div>
        <div className="budget-mini-row">
          <span>Snacks</span>
          <div className="budget-mini-track">
            <span className="haldi" style={{ width: "40%" }} />
          </div>
          <b>6/15 packs</b>
        </div>
      </div>

      <div className="budget-actions">
        <button
          type="button"
          className="budget-btn primary-chip"
          disabled={cups >= MAX}
          onClick={() =>
            setUserCups((c) => Math.min(MAX, (c ?? stageCups) + 1))
          }
        >
          <Plus size={14} /> Add cup
        </button>
        <button
          type="button"
          className="budget-btn ghost-chip"
          onClick={() => setUserCups(32)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

function Tile({ name, phase }) {
  if (name === "C1") {
    const index = Math.floor(phase / 2);
    return (
      <div className="mini">
        <b>What was it?</b>
        <strong>{["₹20", "₹10", "₹140"][index]}</strong>
        <div className="suggest">
          {["Chai", "Biscuits", "Milk"].map((s, i) => (
            <span className={i === index && phase % 2 ? "chosen" : ""} key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mini">
      <strong>₹600 dinner</strong>
      {["My share", "Owed · Rohan", "Owed · Mira"].map((s, i) => (
        <div key={s} className={"branch " + (phase > i ? "show" : "")}>
          {s}
          <b>₹200</b>
        </div>
      ))}
    </div>
  );
}

export default function Scenes({ name, step, inHero = false }) {
  void inHero;
  if (name === "A") {
    return (
      <Stage
        width={360}
        height={460}
        initial={initialA}
        poster={{ phase: 4 }}
        script={chai}
        play="loop"
        cursor={{ at: cursorRestA, style: "touch", ripple: true }}
        fidelity="realistic"
      >
        {(s) => <Home phase={s.phase} />}
      </Stage>
    );
  }
  if (name === "B") {
    return (
      <Stage
        width={248}
        height={538}
        fidelity="realistic"
        initial={initialB}
        poster={{ beat: 1 }}
        script={storyLoop}
        play="loop"
      >
        {(s) => <Story step={step} beat={s.beat} />}
      </Stage>
    );
  }
  if (name === "C2") {
    return (
      <Stage
        width={336}
        height={336}
        compact={{ below: 260, width: 260, height: 260 }}
        initial={initialC2}
        poster={{ cups: 40 }}
        script={budgetCycle}
        play="loop"
        fidelity="realistic"
      >
        {(s, _, layout) => (
          <ItemBudgetCard stageCups={s.cups} compact={layout === "compact"} />
        )}
      </Stage>
    );
  }
  if (name === "D") {
    return (
      <Stage
        script={scrollScene}
        play="once"
        width={440}
        height={176}
        compact={{ below: 400, width: 320, height: 176 }}
      >
        {() => (
          <div className="before-after">
            <div className="raw">UPI/4821/SHARMA TEA ST · ₹20</div>
            <ChevronRight />
            <Payment />
          </div>
        )}
      </Stage>
    );
  }
  const tags = name === "C1";
  return (
    <Stage
      width={tags ? 360 : 300}
      height={210}
      initial={initial}
      poster={{ phase: tags ? 5 : 3 }}
      play="once"
      script={tags ? cycle : fill}
    >
      {(s) => <Tile phase={s.phase} name={name} />}
    </Stage>
  );
}
