import { ArrowDown, Coffee, ShieldCheck, Smartphone } from "lucide-react";
import { Container, Illustration, StatusPill } from "@/components/base";
import { Button } from "@/components/ui";
import { DownloadButton } from "@/components/release";
import { Demo } from "@/demos";
import { live } from "@/content/features";

function ChaiReceipt() {
  return (
    <div className="receipt">
      <div className="receipt-shop">
        <Coffee size={20} />
        Sharma Tea Stall
      </div>
      <div className="receipt-item">
        <span>Chai × 1</span>
        <b>₹20</b>
      </div>
    </div>
  );
}
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="intro">
          <div className="badge">
            <Smartphone size={16} />
            Android 8+ · Free while in beta
          </div>
          <h1 id="hero-title">
            <span>See what your</span> <span>UPI payments</span>{" "}
            <span>actually bought</span>
          </h1>
          <p className="lead">
            Kharcha reads bank SMS on your phone. One tap turns “₹20 at Sharma
            Tea Stall” into “Chai × 1”.
          </p>
          <div className="actions">
            <DownloadButton hero />
            <Button variant="secondary" href="#how">
              See how it works <ArrowDown size={16} />
            </Button>
          </div>
          <p className="assurance">
            <ShieldCheck size={16} />
            No account · No ads · Works offline
          </p>
        </div>
        <div className="scene">
          <Demo name="A" />
          {["chai", "coin", "receipt", "shield", "tag"].map((key) => (
            <Illustration key={key} name={"hero-" + key} />
          ))}
          <ChaiReceipt />
        </div>
      </Container>
    </section>
  );
}
const apps = ["GPay", "PhonePe", "Paytm", "Navi", "BHIM", "Amazon Pay", "CRED"];
export function MarqueeChips() {
  return (
    <div className="strip">
      <p>
        {live("alerts")
          ? "Reads alerts from the apps you already use."
          : "Reads bank SMS today. UPI app alerts"}{" "}
        <StatusPill id="alerts" />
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
