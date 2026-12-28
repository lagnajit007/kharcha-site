import { useEffect, useState } from "react";
import { Stage } from "@/stageshow/stage";
import { Phone } from "@/stageshow/phone";
import {
  Cookie,
  Coffee,
  Check,
  ChevronRight,
  Plus,
  ArrowDownLeft,
} from "lucide-react";
import { StatusPill } from "./status";
import "./scenes.css";

const initial = { phase: 0 };
// Scroll owns the step. Register a single scene so the kit only uses its
// static poster mode for visitors who request reduced motion.
async function scrollScene(act) {
  act.mark("scroll-ready");
}
async function chai(a) {
  for (const [phase, delay] of [
    [1, 650],
    [2, 1050],
    [3, 600],
    [4, 650],
    [5, 1850],
    [0, 1300],
  ]) {
    await a.wait(delay);
    await a.set({ phase });
  }
  await a.wait(900);
}
function PhoneFrame({ children, width = 360 }) {
  return (
    <Phone
      frame="android"
      width={width}
      status={false}
      wallpaper="var(--canvas)"
    >
      <div className="screen">{children}</div>
    </Phone>
  );
}
function Payment({ tag = true }) {
  return (
    <div className="payment">
      <i>S</i>
      <div>
        Sharma Tea Stall<small>{tag ? "Chai × 1" : "To tag"}</small>
      </div>
      <b>₹20</b>
    </div>
  );
}
function Suggestions({ selected }) {
  return (
    <div className="suggest">
      <span className={selected ? "chosen" : ""}>
        <Coffee size={16} /> Chai
      </span>
      <span>
        <Cookie size={16} /> Snacks
      </span>
      <span>More</span>
    </div>
  );
}
function Money({ added }) {
  return (
    <div className="money">
      Spent this month
      <div>
        <sup>₹</sup>
        <div className="roll">
          <b style={{ translate: added ? "0 -50%" : "0 0" }}>
            8,420
            <br />
            8,440
          </b>
        </div>
      </div>
    </div>
  );
}
function Home({ phase, compact }) {
  const added = phase === 4 || phase === 5;
  return (
    <PhoneFrame width={compact ? 280 : 360}>
      <div className="screen-head">
        Kharcha <Plus />
      </div>
      <Money added={added} />
      <div className="todo">
        To tag <b>{added ? "0" : "1"}</b>
      </div>
      <strong>Recent</strong>
      <div className={"incoming " + (added ? "show" : "")}>
        <Payment />
      </div>
      <div className="payment">
        <i>G</i>
        <div>
          Gupta Kirana<small>Milk × 2</small>
        </div>
        <b>₹140</b>
      </div>
      <div className={"notice " + (phase > 0 && phase < 4 ? "show" : "")}>
        <small>Kharcha · now</small>
        <strong>₹20 at Sharma Tea Stall · What was it?</strong>
        <Suggestions selected={phase === 3} />
        <div className={"finger phase" + phase} />
      </div>
      <div className={"undo " + (phase === 5 ? "show" : "")}>Undo tag ↶</div>
    </PhoneFrame>
  );
}
function Story({ step }) {
  const [current, set] = useState(step ?? 0);
  useEffect(() => {
    if (step !== undefined) return;
    const el = document.getElementById("how"),
      update = () => set(Number(el.dataset.step || 0));
    update();
    el.addEventListener("step", update);
    return () => el.removeEventListener("step", update);
  }, [step]);
  return (
    <PhoneFrame width={248}>
      <div className="screen-head">
        {current === 2 ? "Items" : "Payments"} <Plus />
      </div>
      <Money added={current > 0} />
      <div className="pages" data-index={current}>
        <div>
          <div className="sms">
            Bank SMS<small>₹20 debited · SHARMA TEA ST</small>
          </div>
          <div className="captured">
            <ArrowDownLeft /> Payment captured
          </div>
          <Payment tag={false} />
        </div>
        <div>
          <Payment tag={false} />
          <div className="tag-sheet">
            What was it?
            <Suggestions selected />
            <div className="saved">
              <Check /> Chai × 1
            </div>
          </div>
        </div>
        <div>
          <strong>This month</strong>
          {[
            ["Chai", "38 cups", "₹760"],
            ["Milk", "8 packs", "₹560"],
            ["Biscuits", "12 packs", "₹120"],
          ].map(([item, number, amount], i) => (
            <div key={item} className="bar-row">
              {item} · {number}
              <b>{amount}</b>
              <div style={{ width: [90, 68, 18][i] + "%" }} />
            </div>
          ))}
          <div className="goal">
            Chai goal <StatusPill />
            <div className="track">
              <div />
            </div>
            38 of 50 cups
          </div>
        </div>
      </div>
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
function ItemBudgetCard() {
  const MAX = 50;
  const [cups, setCups] = useState(38);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timers = [
      setTimeout(() => setCups(36), 450),
      setTimeout(() => setCups(40), 1150),
    ];
    return () => timers.forEach(clearTimeout);
  }, [touched]);

  const pct = Math.min(100, Math.round((cups / MAX) * 100));
  const state = cups >= MAX ? "over" : pct >= 80 ? "near" : "ok";
  const label =
    state === "over"
      ? "Limit reached"
      : state === "near"
        ? "Near your limit"
        : "On track";

  return (
    <div className="mini budget-card">
      <div className="line">
        <Coffee size={18} /> Chai limit
        <b className="budget-count">
          {cups} / {MAX}
        </b>
      </div>
      <div className={"track " + state}>
        <div style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <div className="line budget-meta">
        <span className="status-label">{label}</span>
        <b>{pct}%</b>
      </div>
      <div className="budget-actions">
        <button
          type="button"
          className="budget-btn primary-chip"
          disabled={cups >= MAX}
          onClick={() => {
            setTouched(true);
            setCups((c) => Math.min(MAX, c + 1));
          }}
        >
          <Plus size={14} /> Add cup
        </button>
        <button
          type="button"
          className="budget-btn ghost-chip"
          onClick={() => {
            setTouched(true);
            setCups(32);
          }}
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
  if (name === "C2") return <ItemBudgetCard />;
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
export default function Scenes({ name, step }) {
  if (name === "A")
    return (
      <Stage
        width={360}
        height={460}
        compact={{ below: 330, width: 280, height: 358 }}
        initial={initial}
        poster={{ phase: 4 }}
        script={chai}
        fidelity="realistic"
      >
        {(s, _, layout) => (
          <Home phase={s.phase} compact={layout === "compact"} />
        )}
      </Stage>
    );
  if (name === "B")
    return (
      <Stage
        width={248}
        height={538}
        fidelity="realistic"
        script={scrollScene}
        play="once"
      >
        {() => <Story step={step} />}
      </Stage>
    );
  if (name === "D")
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
