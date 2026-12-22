import {
  LockKeyhole,
  MessageSquareText,
  FolderLock,
  UserRoundCheck,
} from "lucide-react";
import { Section, Card, StatusPill, exists } from "@/components/base";
import { privacy } from "@/content/copy";
import { CONFIG as c } from "@/content/config";
export function Source() {
  return c.license ? (
    <a href={c.repoUrl + "/blob/main/LICENSE"}>Open source ({c.license})</a>
  ) : (
    <a href={c.repoUrl}>Source on GitHub</a>
  );
}
export function Reads() {
  return (
    <div className="pair">
      <div>
        <h3>What Kharcha reads</h3>
        <ul>
          <li>Bank and UPI SMS, only with permission.</li>
          <li>
            Optional UPI app alerts through Android notification access.{" "}
            <StatusPill id="alerts" />
          </li>
        </ul>
      </div>
      <div>
        <h3>What it never does</h3>
        <ul>
          <li>Move money or ask for your bank login, PIN or OTP.</li>
          <li>Count OTPs, promos or failed payments as spending.</li>
        </ul>
      </div>
    </div>
  );
}
export function Privacy() {
  return (
    <Section
      id="privacy"
      eyebrow="Privacy"
      title="Your money stays on your phone."
      lead="Kharcha is built so that nothing about your payments needs to leave your device."
    >
      <div className="pair">
        {privacy.map(([name, text], i) => {
          const Icon = [
            LockKeyhole,
            MessageSquareText,
            FolderLock,
            UserRoundCheck,
          ][i];
          return (
            <Card key={name}>
              <div className="circle">
                <Icon />
              </div>
              <h3>{name}</h3>
              <p>{text}</p>
            </Card>
          );
        })}
      </div>
      <Reads />
      <div className="links">
        <a href="/privacy/">Read the privacy page →</a>
        <Source />
      </div>
    </Section>
  );
}
import { GalleryTrack } from "@/components/gallery";
export function Gallery() {
  const shots = [
    "Home",
    "Tag sheet",
    "Payments",
    "Items",
    "Owed to me",
    "Backup",
  ]
    .map((label) => [
      label,
      "/screens/" + label.toLowerCase().replaceAll(" ", "-") + ".png",
    ])
    .filter(([, src]) => exists(src));
  return shots.length ? (
    <Section id="screens" eyebrow="Real screens" title="Inside Kharcha">
      <GalleryTrack>
        {shots.map(([label, src]) => (
          <figure key={src}>
            <img
              draggable={false}
              src={src}
              alt={"Kharcha " + label}
              loading="lazy"
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </GalleryTrack>
    </Section>
  ) : null;
}
