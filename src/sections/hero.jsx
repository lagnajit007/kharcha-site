import {
  ArrowDown,
  ShieldCheck,
  Ban,
  UserRound,
  Smartphone,
} from "lucide-react";
import {
  Container,
  FactChip,
  Illustration,
  StatusPill,
} from "@/components/base";
import { Button } from "@/components/ui";
import { DownloadButton } from "@/components/release";
import { Demo } from "@/demos";
import { live } from "@/content/features";
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="badge">
          <Smartphone size={16} />
          Free while in beta · Android
        </div>
        <h1 id="hero-title">
          <span>See what your UPI</span> <span>payments actually bought.</span>
        </h1>
        <p className="lead">
          Kharcha reads your bank alerts on your phone and asks one question:
          what was it? One tap turns “₹20 to Sharma Tea Stall” into “Chai × 1”.
        </p>
        <div className="actions">
          <DownloadButton hero />
          <Button variant="secondary" href="#how">
            See how it works <ArrowDown size={18} />
          </Button>
        </div>
        <p className="micro">Android 8+ · No account · Works offline</p>
        <div className="facts">
          <FactChip icon={ShieldCheck}>Stored only on your phone</FactChip>
          <FactChip icon={Ban}>No ads</FactChip>
          <FactChip icon={UserRound}>No account</FactChip>
        </div>
        <div className="scene">
          <div className="orb" />
          <div className="orb second" />
          {["chai", "coin", "receipt", "shield", "tag"].map((key) => (
            <Illustration key={key} name={"hero-" + key} />
          ))}
          <Demo name="A" />
        </div>
      </Container>
    </section>
  );
}
const apps = [
  "GPay",
  "PhonePe",
  "Paytm",
  "Navi",
  "BHIM",
  "Amazon Pay",
  "CRED",
  "Bank SMS",
];
export function MarqueeChips() {
  return (
    <div className="strip">
      <p>
        {live("alerts")
          ? "Reads alerts from the apps you already use."
          : "Reads bank SMS today. UPI app alerts are being added."}
      </p>
      <div
        className="marquee"
        tabIndex={0}
        role="region"
        aria-label="Supported and upcoming alerts"
      >
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={n === 1}>
            {apps.map((name) => (
              <span className="chip" key={name}>
                <b>{name[0]}</b>
                {name}
                {name !== "Bank SMS" && <StatusPill id="alerts" />}
              </span>
            ))}
          </div>
        ))}
      </div>
      <small>
        Names belong to their owners. Kharcha is not affiliated with them.
      </small>
    </div>
  );
}
