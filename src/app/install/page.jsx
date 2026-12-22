import { Container } from "@/components/base";
import { GetStarted } from "@/sections/download";
import { CONFIG, origin } from "@/content/config";
export const metadata = {
  title: "Install Kharcha on Android",
  alternates: origin ? { canonical: "/install/" } : null,
};
export default function Install() {
  return (
    <Container className="guide">
      <h1>Install Kharcha on Android</h1>
      <p className="lead">
        Kharcha is sideloaded from GitHub, outside the Play Store. You need
        Android 8 or newer.
      </p>
      <GetStarted guide />
      <a className="textlink" href={CONFIG.releasesUrl}>
        View the latest release on GitHub →
      </a>
      <h2>How to check the checksum</h2>
      <p>
        Compare the entire SHA-256 value for your file with the one beside the
        download or on the release page. If they differ, do not install the
        file.
      </p>
      <p>Windows</p>
      <code>certutil -hashfile Kharcha.apk SHA256</code>
      <p>macOS or Linux</p>
      <code>shasum -a 256 Kharcha.apk</code>
      <p>
        On Android, use a hash app you trust and choose SHA-256. If your file
        has a different name, use that name in the command.
      </p>
      <h2>If Play Protect warns you</h2>
      <p>
        Android can ask to scan apps from outside the Play Store. Let it scan.
        If the warning is only about an unfamiliar source, check the source and
        checksum before deciding whether to choose “Install anyway”, if offered.
        Stop if it reports a harmful app or you are unsure.
      </p>
      <h2>Updating</h2>
      <p>
        Kharcha can check for a new version. Back up first, then install the new
        APK over the old one to keep your data. If Android rejects the update,
        keep your current installation and contact us.
      </p>
      <h2>Uninstalling</h2>
      <p>
        Uninstalling removes local data. Save an encrypted backup outside the
        app first if you want to restore your payments later.
      </p>
    </Container>
  );
}
