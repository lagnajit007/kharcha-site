import { Brand } from "./ui/navigation";
import { CookieSettingsButton } from "./consent-banner";
import { CONFIG as c, download } from "@/content/config";
import { Container } from "./base";
export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="columns">
          <div>
            <Brand />
            <p>Kharcha. Free while in beta. Android only for now.</p>
          </div>
          <div>
            <b>Product</b>
            <a href="/#benefits">Benefits</a>
            <a href="/#features">Features</a>
            <a href="/#plan">Privacy</a>
            <a href="/#faq">FAQs</a>
          </div>
          <div>
            <b>Get the app</b>
            <a href={download}>Download APK</a>
            <a href="/install/">Install guide</a>
            <a href="/releases/">Release notes</a>
          </div>
          <div>
            <b>Project</b>
            <a href={c.repoUrl}>GitHub</a>
            <a href="/privacy/">Privacy</a>
          </div>
        </div>
        <div className="bottom">
          <span>© 2026 Kharcha</span>
          <span>Not affiliated with any bank or UPI app.</span>
          <CookieSettingsButton />
          <span>
            Made by{" "}
            {c.makerUrl ? (
              <a href={c.makerUrl} target="_blank" rel="noopener noreferrer">
                {c.makerName}
              </a>
            ) : (
              c.makerName
            )}
          </span>
        </div>
      </Container>
    </footer>
  );
}
