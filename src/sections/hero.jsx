import { ShieldCheck, Smartphone } from "lucide-react";
import { Container, Illustration } from "@/components/base";
import { Button } from "@/components/ui";
import { DownloadButton } from "@/components/release";
import { GithubMark } from "@/components/github-mark";
import { Demo } from "@/demos";
import { CONFIG, launch } from "@/content/config";

export function Hero() {
  const isBeta = CONFIG.launchState === "beta";
  const isPrelaunch = CONFIG.launchState === "prelaunch";
  const hasWaitlist = Boolean(CONFIG.waitlistEndpoint);

  const secondaryHref = isBeta
    ? hasWaitlist
      ? "#waitlist"
      : CONFIG.repoUrl
    : isPrelaunch
      ? "#benefits"
      : CONFIG.repoUrl;

  const secondaryLabel = isBeta
    ? hasWaitlist
      ? launch.secondary
      : "View on GitHub"
    : launch.secondary;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="intro">
          <div className="badge">
            <Smartphone size={15} />
            {launch.chip}
          </div>
          <h1 id="hero-title">
            <span className="muted-line">See what your UPI payments</span>
            <br />
            <span>actually bought.</span>
          </h1>
          <p className="lead">
            Kharcha reads bank SMS right on your phone and turns “₹20 at Sharma
            Tea Stall” into “Chai × 1” in a tap.
          </p>
          <div className="actions">
            <DownloadButton hero />
            <Button variant="secondary" href={secondaryHref}>
              {!hasWaitlist && isBeta && <GithubMark />}
              {!isBeta && !isPrelaunch && <GithubMark />}
              {secondaryLabel}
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
