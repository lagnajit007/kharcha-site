import QRCode from "qrcode";
import { Download, Settings, Smartphone, MessageSquare } from "lucide-react";
import { steps } from "@/content/copy";
import { origin } from "@/content/config";
import { Section, Card } from "@/components/base";
import { Details } from "@/components/release";
async function QrCard() {
  if (!origin) return null;
  const svg = await QRCode.toString(origin + "/install", {
    type: "svg",
    margin: 4,
  });
  return (
    <figure className="qr">
      <div dangerouslySetInnerHTML={{ __html: svg }} />
      <figcaption>Scan with your Android phone</figcaption>
    </figure>
  );
}
export function Stepper({ guide }) {
  return (
    <ol className="stepper">
      {steps.map(([label, text], i) => {
        const Icon = [Download, Settings, Smartphone, MessageSquare][i];
        return (
          <li className="card" key={label}>
            <div className="circle">
              {i + 1}
              <Icon size={20} />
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
    <Section
      id="download"
      title="Install Kharcha in four steps"
      eyebrow="Get started"
    >
      <Stepper guide={guide} />
      <Card large className="download-card">
        <Details>
          <QrCard />
        </Details>
        {!guide && (
          <a href="/install/" className="textlink">
            Full install guide
          </a>
        )}
      </Card>
    </Section>
  );
}
