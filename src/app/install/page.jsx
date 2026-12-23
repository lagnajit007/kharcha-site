import {
  Download,
  ShieldCheck,
  ShieldAlert,
  ToggleRight,
  ChevronRight,
  MessageSquare,
  RefreshCw,
  Trash2,
  CheckCircle2,
  LockKeyhole,
  AlertTriangle,
  FileCheck2,
} from "lucide-react";
import { Container, Eyebrow } from "@/components/base";
import { DownloadButton, CopyButton } from "@/components/release";
import { RELEASES, SIGNING_CERT_SHA256 } from "@/content/releases";
import { CONFIG, origin } from "@/content/config";

export const metadata = {
  title: "Install Kharcha on Android",
  description:
    "Step-by-step visual guide to safely installing Kharcha APK on Android, including how to handle the Google Play Protect prompt and verify the SHA-256 checksum.",
  alternates: origin ? { canonical: "/install/" } : null,
};

const latest = RELEASES[0];

export default function Install() {
  return (
    <Container className="guide-page">
      <div className="guide-hero">
        <Eyebrow>Install guide</Eyebrow>
        <h1>
          <span className="muted-line">Install Kharcha</span>{" "}
          <span>safely on Android.</span>
        </h1>
        <p className="lead">
          Kharcha is downloaded as an Android APK outside the Play Store. Follow
          these four visual steps — it takes under two minutes.
        </p>
        <div className="guide-actions">
          <DownloadButton />
          <a href="/releases/" className="btn secondary">
            Release notes
          </a>
        </div>
        <div className="guide-trust-strip">
          <span>
            <CheckCircle2 size={15} /> {latest.tag} · {latest.sizeMb}
          </span>
          <span>
            <LockKeyhole size={15} /> {CONFIG.minAndroid}
          </span>
          <span>
            <FileCheck2 size={15} /> SHA-256 verified
          </span>
        </div>
      </div>

      <div className="guide-steps">
        {/* Step 1 */}
        <article className="guide-step">
          <div className="guide-step-copy">
            <span className="guide-num">Step 1</span>
            <h2>Download Kharcha.apk</h2>
            <p>
              Tap the <strong>Download APK</strong> button above. Your browser
              will save a single universal file called <code>Kharcha.apk</code>{" "}
              ({latest.sizeMb}). If your browser asks “File might be harmful”,
              that is a standard prompt for all APK files — tap{" "}
              <strong>Download anyway</strong>.
            </p>
          </div>
          <div className="guide-visual" aria-hidden="true">
            <div className="mock-toast">
              <div className="mock-toast-icon">
                <Download size={18} />
              </div>
              <div className="mock-toast-text">
                <strong>Kharcha.apk</strong>
                <span>{latest.sizeMb} · Download complete</span>
              </div>
              <span className="mock-toast-btn">Open</span>
            </div>
          </div>
        </article>

        {/* Step 2 */}
        <article className="guide-step">
          <div className="guide-step-copy">
            <span className="guide-num">Step 2</span>
            <h2>Allow installs from your browser</h2>
            <p>
              Tap the downloaded file. Android will ask once for permission to
              install apps from the browser or file manager you used (like
              Chrome or Files). Tap <strong>Settings</strong>, switch on{" "}
              <strong>Allow from this source</strong>, then press Back to
              continue.
            </p>
            <p className="guide-tip">
              You can turn this toggle right back off after Kharcha finishes
              installing.
            </p>
          </div>
          <div className="guide-visual" aria-hidden="true">
            <div className="mock-dialog">
              <div className="mock-dialog-head">Install unknown apps</div>
              <div className="mock-setting-row">
                <div>
                  <strong>Allow from this source</strong>
                  <span>Chrome · Only for this install</span>
                </div>
                <span className="mock-toggle on">
                  <ToggleRight size={28} />
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Step 3 — The Play Protect warning visual walkthrough */}
        <article className="guide-step guide-step-wide">
          <div className="guide-step-copy">
            <span className="guide-num">Step 3 · Most important</span>
            <h2>Handling the Google Play Protect prompt</h2>
            <p>
              Because Kharcha is not listed on the Google Play Store yet,
              Android’s Play Protect shows a standard warning on first install.
              This simply means Google hasn’t reviewed this developer outside
              Play — <strong>not</strong> that the app is dangerous.
            </p>
            <ol className="guide-mini-list">
              <li>
                On the first warning screen, tap{" "}
                <strong>More details</strong> (small link below the message).
              </li>
              <li>
                In the expanded message, tap <strong>Install anyway</strong>.
              </li>
              <li>
                If Play Protect offers <strong>Scan app</strong>, go ahead and
                let it scan — then choose <strong>Install</strong>.
              </li>
            </ol>
          </div>

          <div className="guide-pp-pair" aria-hidden="true">
            <div className="mock-dialog mock-pp">
              <div className="mock-pp-badge">
                <ShieldAlert size={20} />
                <span>Google Play Protect</span>
              </div>
              <strong>Unrecognized app</strong>
              <p>
                Play Protect doesn’t recognize this app’s developer. Apps from
                unknown developers can be unsafe.
              </p>
              <div className="mock-pp-highlight">
                More details <ChevronRight size={14} />
              </div>
              <div className="mock-pp-btn-solid">Got it</div>
              <span className="mock-callout">1. Tap “More details”</span>
            </div>

            <div className="mock-dialog mock-pp">
              <div className="mock-pp-badge">
                <ShieldAlert size={20} />
                <span>Google Play Protect</span>
              </div>
              <strong>Installing this app may put your device at risk.</strong>
              <p>You can still install if you trust the source you got it from.</p>
              <div className="mock-pp-btn-solid">Got it</div>
              <div className="mock-pp-highlight alt">Install anyway</div>
              <span className="mock-callout">2. Tap “Install anyway”</span>
            </div>
          </div>

          <div className="guide-trust-box">
            <AlertTriangle size={20} />
            <div>
              <strong>When to stop</strong>
              <p>
                Only tap <em>Install anyway</em> if you downloaded{" "}
                <code>Kharcha.apk</code> directly from this site and the
                checksum matches below. If Play Protect ever flags a specific{" "}
                <em>harmful app / malware</em> name, stop and do not install.
              </p>
            </div>
          </div>
        </article>

        {/* Step 4 */}
        <article className="guide-step">
          <div className="guide-step-copy">
            <span className="guide-num">Step 4</span>
            <h2>Open Kharcha & choose SMS capture</h2>
            <p>
              Open Kharcha from your app drawer and walk through the quick
              3-screen welcome guide. When asked about bank SMS capture, tap{" "}
              <strong>Allow</strong> to automatically log UPI payments on your
              device — or tap <strong>Don’t allow</strong> and add payments
              manually.
            </p>
          </div>
          <div className="guide-visual" aria-hidden="true">
            <div className="mock-dialog">
              <div className="mock-perm-icon">
                <MessageSquare size={20} />
              </div>
              <strong className="mock-perm-title">
                Allow Kharcha to view SMS messages?
              </strong>
              <div className="mock-perm-actions">
                <span className="mock-perm-allow">Allow</span>
                <span className="mock-perm-deny">Don’t allow</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Why you can trust this APK */}
      <section className="guide-section" aria-labelledby="verify-title">
        <div className="guide-verify-card">
          <div className="guide-verify-head">
            <div className="guide-verify-icon">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 id="verify-title">Why you can trust this APK</h2>
              <p>
                Every Kharcha release is signed with the same certificate and
                publishes its SHA-256 fingerprint so you can verify the exact
                file.
              </p>
            </div>
          </div>

          <div className="guide-hash-grid">
            <div className="guide-hash-box">
              <span className="guide-hash-label">
                Latest APK SHA-256 ({latest.tag})
              </span>
              <code>{latest.sha256}</code>
              <CopyButton value={latest.sha256} label="Copy APK checksum" />
            </div>
            <div className="guide-hash-box">
              <span className="guide-hash-label">
                Signing certificate SHA-256
              </span>
              <code>{SIGNING_CERT_SHA256}</code>
              <CopyButton
                value={SIGNING_CERT_SHA256}
                label="Copy cert fingerprint"
              />
            </div>
          </div>

          <div className="guide-cmd-row">
            <div>
              <span className="guide-hash-label">Windows (PowerShell / CMD)</span>
              <code>certutil -hashfile Kharcha.apk SHA256</code>
            </div>
            <div>
              <span className="guide-hash-label">macOS or Linux</span>
              <code>shasum -a 256 Kharcha.apk</code>
            </div>
          </div>
        </div>
      </section>

      {/* Updating & Uninstalling */}
      <section className="guide-section guide-two-col">
        <div className="card">
          <div className="step-icon">
            <RefreshCw size={22} />
          </div>
          <h3>Updating safely</h3>
          <p>
            Save an encrypted <code>.kharcha</code> backup first, then install
            the new <code>Kharcha.apk</code> directly <strong>over</strong> the
            old app. Do <strong>not</strong> uninstall first — Android keeps all
            your local data when updating in place.
          </p>
        </div>
        <div className="card">
          <div className="step-icon">
            <Trash2 size={22} />
          </div>
          <h3>Uninstalling</h3>
          <p>
            Uninstalling removes your local encrypted database from the phone.
            Export an encrypted backup from <strong>Settings → Backup</strong>{" "}
            before uninstalling if you ever want to restore your history later.
          </p>
        </div>
      </section>

      <div className="guide-footer-links">
        <a href="/releases/" className="btn secondary">
          View all release notes
        </a>
        <a href="/privacy/" className="textlink">
          Read the privacy page
        </a>
        <a
          href={CONFIG.releasesUrl}
          className="textlink"
          target="_blank"
          rel="noopener noreferrer"
        >
          Inspect release on GitHub
        </a>
      </div>
    </Container>
  );
}
