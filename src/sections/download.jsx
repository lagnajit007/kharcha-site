import QRCode from "qrcode";
import { Download, Settings, Smartphone, MessageSquare } from "lucide-react";
import { steps } from "@/content/copy";
import { origin, download, CONFIG, launch } from "@/content/config";
import { Container, Eyebrow } from "@/components/base";
import { DownloadButton } from "@/components/release";
import { WaitlistForm } from "@/components/waitlist-form";
import { Demo } from "@/demos";

async function QrTile() {
  const target = origin ? origin + "/install" : download;
  const svg = await QRCode.toString(target, {
    type: "svg",
    margin: 2,
    width: 112,
    color: { dark: "#12332a", light: "#ffffff" },
  });
  return (
    <div className="cta-qr">
      <span>Or scan the QR code below</span>
      <div className="cta-qr-box" dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}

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
            <span className="muted-line">Remember your next ₹20.</span>{" "}
            <span>Install Kharcha today.</span>
          </h2>
        </div>
        <Stepper guide={guide} />

        {launch.showDownload ? (
          <div className="cta-banner">
            <div className="cta-banner-left">
              <div className="cta-eyebrow">
                <Smartphone size={16} />
                Download the app
              </div>
              <h2>Take charge of your daily UPI spending</h2>
              <p>
                Install Kharcha in under a minute. {CONFIG.minAndroid}. Free
                while in beta, stored privately on your phone.
              </p>
              <div className="cta-actions">
                <DownloadButton />
                {!guide && (
                  <a href="/install/" className="btn cta-secondary">
                    Full install guide
                  </a>
                )}
              </div>
              <QrTile />
            </div>

            <div className="cta-banner-phone" aria-hidden="true">
              <Demo name="B" step={2} />
            </div>
          </div>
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
