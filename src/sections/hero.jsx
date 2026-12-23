import { ShieldCheck, Smartphone } from "lucide-react";
import { GithubMark } from "@/components/github-mark";
import { Container, Illustration } from "@/components/base";
import { Button } from "@/components/ui";
import { DownloadButton } from "@/components/release";
import { Demo } from "@/demos";
import { CONFIG } from "@/content/config";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="intro">
          <div className="badge">
            <Smartphone size={15} />
            Android 8+ · Free while in beta
          </div>
          <h1 id="hero-title">
            <span className="muted-line">See what your UPI payments</span>{" "}
            <span>actually bought.</span>
          </h1>
          <p className="lead">
            Kharcha reads bank SMS on your phone and turns “₹20 at Sharma Tea
            Stall” into “Chai × 1” in one tap.
          </p>
          <div className="actions">
            <DownloadButton hero />
            <Button variant="secondary" href={CONFIG.repoUrl}>
              <GithubMark /> View on GitHub
            </Button>
          </div>
          <p className="assurance">
            <ShieldCheck size={15} />
            No account · No ads · Works offline
          </p>
        </div>

        <div className="scene">
          {["tag", "coin", "chai", "receipt", "shield"].map((key) => (
            <Illustration key={key} name={"hero-" + key} />
          ))}
          <div className="hero-phones">
            <div className="phone-back" aria-hidden="true">
              <Demo name="B" step={2} />
            </div>
            <div className="phone-front">
              <Demo name="A" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
