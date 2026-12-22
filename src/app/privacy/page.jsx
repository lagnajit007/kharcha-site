import { Container, StatusPill } from "@/components/base";
import { Reads, Source } from "@/sections/privacy";
import { Email } from "@/components/release";
import { origin } from "@/content/config";
export const metadata = {
  title: "Privacy at Kharcha",
  alternates: origin ? { canonical: "/privacy/" } : null,
};
export default function Privacy() {
  return (
    <Container className="guide">
      <h1>Privacy at Kharcha</h1>
      <p>
        Last updated{" "}
        {new Date().toLocaleDateString("en-IN", {
          dateStyle: "long",
          timeZone: "Asia/Kolkata",
        })}
      </p>
      <p className="lead">
        Your payments stay on your phone. There is no Kharcha account,
        advertising, analytics or crash reporting.
      </p>
      <Reads />
      <h2>What stays on your phone</h2>
      <p>
        Payments, items and shops are kept in an encrypted database. Its key
        stays in your phone’s secure storage. The app can keep encrypted message
        text to read it again when its parsers improve. You can remove stored
        messages. Goals <StatusPill id="goals" /> will also be stored locally.
      </p>
      <p>
        Optional App Lock uses a PIN or fingerprint and hides amounts in recent
        apps.
      </p>
      <h2>What leaves your phone</h2>
      <p>
        Kharcha sends no payment data by default. Checking for updates contacts
        GitHub. If you choose to share an encrypted backup, you decide where to
        save it, including a folder or a service like Google Drive through
        Android’s share sheet.
      </p>
      <p>
        AI receipt reading <StatusPill id="receipt" /> is off in this beta. The
        planned option uses your own key and requires a network connection.
      </p>
      <h2>Your choices</h2>
      <p>
        You can add payments manually, withdraw SMS access in Android settings,
        export your payment records as CSV or delete your data inside Kharcha.
        CSV files are readable by anyone with access to them.
      </p>
      <p>
        For a restorable copy, use encrypted backup. Keep your recovery phrase
        or password safe. Kharcha cannot recover it for you.
      </p>
      <h2>This website</h2>
      <p>
        This site uses no cookies or analytics. When the download section comes
        into view, your browser asks GitHub for the latest release number, file
        size and checksum. GitHub sees your IP address as it would for a
        download. Your browser caches release details in this tab for ten
        minutes to avoid repeated requests.
      </p>
      <h2>Contact</h2>
      <div className="links">
        <Email />
        <Source />
      </div>
      <p>This page describes how the app works. It is not legal advice.</p>
    </Container>
  );
}
