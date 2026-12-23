import { Container, Eyebrow, StatusPill, exists } from "@/components/base";
import { GalleryTrack } from "@/components/gallery";
import { CONFIG as c } from "@/content/config";

const apps = ["GPay", "PhonePe", "Paytm", "Navi", "BHIM", "Amazon Pay", "CRED"];

export function Source() {
  return c.license ? (
    <a href={c.repoUrl + "/blob/main/LICENSE"}>Open source ({c.license})</a>
  ) : (
    <a href={c.repoUrl}>Source on GitHub</a>
  );
}

export function Connect() {
  return (
    <section id="connect" className="section" aria-labelledby="connect-title">
      <Container>
        <div className="connect-orbit">
          <div className="orbit-ring outer" aria-hidden="true" />
          <div className="orbit-ring inner" aria-hidden="true" />

          <div className="orbit-track" aria-hidden="true">
            {apps.map((name, i) => (
              <div className={"orbit-node n" + i} key={name}>
                <b>{name[0]}</b>
                <span>{name}</span>
              </div>
            ))}
          </div>

          <div className="connect-center">
            <Eyebrow>Connect</Eyebrow>
            <h2 id="connect-title">
              <span className="muted-line">Fits into the apps</span>{" "}
              <span>you already use.</span>
            </h2>
            <p>
              Reads bank SMS today. Optional UPI app alerts{" "}
              <StatusPill id="alerts" />
            </p>
            <small>
              Names belong to their owners. Kharcha is not affiliated with them.
            </small>
          </div>
        </div>
      </Container>
    </section>
  );
}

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
    <section id="screens" className="section" aria-labelledby="screens-title">
      <Container>
        <div data-reveal className="heading">
          <Eyebrow>Real screens</Eyebrow>
          <h2 id="screens-title">Inside Kharcha</h2>
        </div>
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
      </Container>
    </section>
  ) : null;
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
