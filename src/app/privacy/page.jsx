import { Container } from "@/components/base";
import { Reads, Source } from "@/sections/privacy";
import { Email } from "@/components/release";
import { CookieSettingsButton } from "@/components/consent-banner";
import { CONFIG, origin } from "@/content/config";

const LAST_UPDATED = "30 December 2026";

export const metadata = {
  title: "Privacy at Kharcha",
  description:
    "How the Kharcha Android app keeps payment data encrypted on your phone, and how this website handles waitlist sign-ups, optional analytics consent, and GitHub update checks.",
  alternates: origin ? { canonical: "/privacy/" } : null,
};

export default function Privacy() {
  return (
    <Container className="guide">
      <h1>Privacy at Kharcha</h1>
      <p>Last updated {LAST_UPDATED}</p>
      <p className="lead">
        This page separates how the Kharcha Android app works from how this
        website works.
      </p>

      <div className="links" style={{ justifyContent: "flex-start", marginTop: 18 }}>
        <a href="#app">The app</a>
        <a href="#website">This website</a>
      </div>

      <section id="app" style={{ marginTop: 40 }}>
        <h2>The app</h2>
        <p className="lead">
          Your payments stay on your phone. The Kharcha app has no account, no
          advertising, no analytics, and no crash reporting.
        </p>
        <Reads />
        <h3>What stays on your phone</h3>
        <p>
          Payments, items and shops are kept in an encrypted database. Its key
          stays in your phone’s secure storage. The app can keep encrypted
          message text to read it again when its parsers improve. You can remove
          stored messages. Goals (planned for a future release) will also be
          stored locally.
        </p>
        <p>
          Optional App Lock uses a PIN or fingerprint and hides amounts in
          recent apps.
        </p>
        <h3>What leaves your phone</h3>
        <p>
          Kharcha sends no payment data by default. Checking for updates
          contacts GitHub. If you choose to share an encrypted backup, you
          decide where to save it, including a folder or a service like Google
          Drive through Android’s share sheet.
        </p>
        <p>
          AI receipt reading (planned for a future release) is currently off.
          The planned option uses your own key and requires a network
          connection.
        </p>
        <h3>Your choices</h3>
        <p>
          You can add payments manually, withdraw SMS access in Android
          settings, export your payment records as CSV or delete your data
          inside Kharcha. CSV files are readable by anyone with access to them.
        </p>
        <p>
          For a restorable copy, use encrypted backup. Keep your recovery phrase
          or password safe. Kharcha cannot recover it for you.
        </p>
      </section>

      <section id="website" style={{ marginTop: 48 }}>
        <h2>This website</h2>
        <p>
          <strong>1. Waitlist.</strong>{" "}
          {CONFIG.waitlistEndpoint ? (
            <>
              If you join the Kharcha launch waitlist, we collect only your
              email address and whether you ticked the optional early-testing
              checkbox. We use this solely to send one launch email (and
              optional invitations if requested). Submissions are processed by{" "}
              {CONFIG.waitlistProvider}. The list is deleted within 30 days
              after the launch email is sent, or earlier on request. You can
              unsubscribe at any time by replying “unsubscribe” or emailing{" "}
              <a href={`mailto:${CONFIG.contactEmail}`}>
                {CONFIG.contactEmail}
              </a>
              . Waitlist sign-ups are for visitors aged 18 or older.
            </>
          ) : (
            <>The launch waitlist is currently disabled on this website.</>
          )}
        </p>
        <p>
          <strong>2. Analytics.</strong>{" "}
          {CONFIG.gaId ? (
            <>
              Google Analytics runs <em>only after you click Accept</em> in the
              cookie banner. Nothing is loaded or sent before consent, and
              Google Signals and advertising features are disabled. If you
              accept, Google Analytics sets <code>_ga</code> and{" "}
              <code>_ga_*</code> cookies to measure page views, referrers,
              approximate location, and device type. Google may process this
              data outside India. You can withdraw consent and clear{" "}
              <code>_ga*</code> cookies at any time using{" "}
              <strong>Cookie settings</strong> below or in the footer.
            </>
          ) : (
            <>
              Analytics are currently turned off on this website. No analytics
              scripts run and no tracking cookies are set.
            </>
          )}
        </p>
        <CookieSettingsButton />
        <p>
          <strong>3. Download section & release notes.</strong> Your browser
          asks GitHub’s public API for the latest release version, file size,
          and SHA-256 checksum. GitHub sees your IP address just as it would for
          a direct download. Release details are cached in your browser tab for
          ten minutes to avoid repeated requests.
        </p>
        <p>
          <strong>4. Hosting.</strong> Our static host keeps standard server
          request logs (such as IP address, timestamp, and requested path) to
          serve and protect the site.
        </p>
        <p>
          <strong>5. Your rights & grievance contact.</strong> You may request
          access, correction, or erasure of any website data you submitted, or
          withdraw consent at any time. Contact:{" "}
          <a href={`mailto:${CONFIG.contactEmail}`}>{CONFIG.contactEmail}</a>{" "}
          (response within 7 days).
        </p>
        <p>
          <strong>6. Last updated:</strong> {LAST_UPDATED}.
        </p>
      </section>

      <h2 style={{ marginTop: 40 }}>Contact</h2>
      <div className="links">
        <Email />
        <Source />
      </div>
      <p>This page describes how the app and site work. It is not legal advice.</p>
    </Container>
  );
}
