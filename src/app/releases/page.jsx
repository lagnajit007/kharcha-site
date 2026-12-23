import { Download } from "lucide-react";
import { Container, Eyebrow } from "@/components/base";
import { ReleasesList } from "@/components/releases-list";
import { CONFIG, origin } from "@/content/config";

export const metadata = {
  title: "Kharcha Release Notes",
  description:
    "Changelog, APK sizes, SHA-256 verification checksums, and update notes for Kharcha Android beta releases.",
  alternates: origin ? { canonical: "/releases/" } : null,
};

export default function ReleasesPage() {
  return (
    <Container className="guide-page">
      <div className="guide-hero">
        <Eyebrow>Release notes</Eyebrow>
        <h1>
          <span className="muted-line">What’s new</span>{" "}
          <span>in Kharcha.</span>
        </h1>
        <p className="lead">
          Every Android release with full changelogs, APK sizes, and SHA-256
          checksums verified against the signing key.
        </p>
        <div className="guide-actions">
          <a href="/install/" className="btn primary">
            Install guide
          </a>
          <a href={CONFIG.apkUrl} className="btn secondary">
            <Download size={16} /> Download latest APK
          </a>
        </div>
      </div>

      <ReleasesList />

      <div className="guide-footer-links">
        <a href="/install/" className="btn primary">
          Need help installing? Open install guide
        </a>
        <a
          href={CONFIG.repoUrl + "/releases"}
          className="textlink"
          target="_blank"
          rel="noopener noreferrer"
        >
          View raw releases on GitHub
        </a>
      </div>
    </Container>
  );
}
