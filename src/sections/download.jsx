import { Download, Settings, Smartphone, MessageSquare } from "lucide-react";
import { steps } from "@/content/copy";
import { CONFIG, launch } from "@/content/config";
import { RELEASES } from "@/content/releases";
import { Container, Eyebrow } from "@/components/base";
import { Button } from "@/components/ui";
import { DownloadButton, CopyButton } from "@/components/release";
import { GithubMark } from "@/components/github-mark";
import { WaitlistForm } from "@/components/waitlist-form";

export function Stepper({ guide }) {
  return (
    <ol className="stepper">
      {steps.map(([label, text], i) => {
        const Icon = [Download, Settings, Smartphone, MessageSquare][i];
        return (
          <li className="card step-card" key={label}>
            <div className="step-icon">
              <Icon size={22} />
            </div>
            <h3>{label}</h3>
            <p>{text}</p>
            {guide && (
              <p>
                {
                  [
                    "Use the Kharcha.apk asset on the project’s GitHub release. If GitHub is unavailable, try again later.",
                    "In Settings, allow installs from this source only for the app opening the APK. Return to the installer. You can turn the setting off afterwards.",
                    "Find Kharcha in your app drawer, then follow the introduction.",
                    "Choose automatic capture in Kharcha to see the permission request. You can change your choice in Android settings.",
                  ][i]
                }
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function GetStarted({ guide = false }) {
  return (
    <section id="download" className="section" aria-labelledby="download-title">
      <Container>
        <div data-reveal className="heading">
          <Eyebrow>4 easy steps to get started</Eyebrow>
          <h2 id="download-title">
            <span className="muted-line">Ready to track what you buy?</span>
            <br />
            <span>Install Kharcha today.</span>
          </h2>
        </div>
        <Stepper guide={guide} />

        {launch.showDownload ? (
          <>
            <div className="steps-cta-row">
              <DownloadButton />
              {guide ? (
                <Button variant="secondary" href={CONFIG.repoUrl}>
                  <GithubMark />
                  View on GitHub
                </Button>
              ) : (
                <Button variant="secondary" href="/install/">
                  Full install guide
                </Button>
              )}
            </div>
            {RELEASES[0] && (
              <div className="download-meta-strip">
                <span>
                  {RELEASES[0].tag} · {RELEASES[0].sizeMb} · {CONFIG.minAndroid}
                </span>
                {RELEASES[0].sha256 && (
                  <div className="download-meta-hash">
                    <span className="hash-preview">
                      SHA-256: <code>{RELEASES[0].sha256.slice(0, 12)}…{RELEASES[0].sha256.slice(-8)}</code>
                    </span>
                    <CopyButton
                      value={RELEASES[0].sha256}
                      label="Copy SHA-256"
                    />
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div id="waitlist" className="waitlist-section">
            <WaitlistForm idPrefix="prelaunch" />
          </div>
        )}
      </Container>
    </section>
  );
}

export function WaitlistSection() {
  if (!launch.showWaitlist || !CONFIG.waitlistEndpoint || !launch.showDownload) {
    return null;
  }
  return (
    <section id="waitlist" className="section waitlist-band">
      <Container>
        <WaitlistForm idPrefix="footer" />
      </Container>
    </section>
  );
}
