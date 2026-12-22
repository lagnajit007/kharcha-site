import { existsSync } from "node:fs";
import {
  Coffee,
  IndianRupee,
  ReceiptText,
  ShieldCheck,
  Tag,
  Files,
  Stamp,
  Vault,
  Smartphone,
} from "lucide-react";
import { live } from "@/content/features";
export const exists = (file) => existsSync("public" + file);
export function Container({ children, className = "" }) {
  return <div className={"container-k " + className}>{children}</div>;
}
export function Eyebrow({ children }) {
  return <span className="eyebrow">{children}</span>;
}
export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
}) {
  return (
    <section
      id={id}
      aria-labelledby={id + "-title"}
      className={"section " + className}
    >
      <Container>
        <div data-reveal className="heading">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 id={id + "-title"}>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
export function Card({ children, className = "", large = false }) {
  return (
    <div className={"card " + (large ? "big " : "") + className}>
      {children}
    </div>
  );
}
export function FactChip({ icon: Icon, children }) {
  return (
    <span className="chip">
      <Icon size={16} />
      {children}
    </span>
  );
}
export function StatusPill({ id }) {
  return live(id) ? null : <span className="status">Coming soon</span>;
}
export function Reveal({ children, className = "" }) {
  return (
    <div data-reveal className={className}>
      {children}
    </div>
  );
}
export function SkipLink() {
  return (
    <a className="skip btn primary" href="#main">
      Skip to content
    </a>
  );
}
const art = {
  "hero-chai": [Coffee, "Clay chai cup"],
  "hero-coin": [IndianRupee, "Clay rupee coin"],
  "hero-receipt": [ReceiptText, "Clay receipt"],
  "hero-shield": [ShieldCheck, "Clay shield with rupee"],
  "hero-tag": [Tag, "Clay price tag"],
  "problem-tangle": [Files, "Messy stack of payment slips", "10/7"],
  "feature-memory": [Stamp, "Clay stamp that remembers"],
  "feature-private": [Vault, "Clay vault with rupee"],
  "final-cta": [Smartphone, "Clay phone with shield and coin", "5/4"],
};
export function Illustration({ name }) {
  const [Icon, alt, ratio = "1"] = art[name],
    hero = name.startsWith("hero-"),
    file = "/art/" + name;
  const sources = [
    exists(file + ".webp") ? file + ".webp" : file + "@1x.webp",
    file + "@2x.webp",
  ].filter(exists);
  return (
    <div
      className={"art " + name}
      style={{ aspectRatio: ratio }}
      aria-hidden={hero || undefined}
    >
      {sources.length ? (
        <img
          src={sources[0]}
          srcSet={sources
            .map((s) => s + (s.includes("@2x") ? " 2x" : " 1x"))
            .join(",")}
          loading={hero ? "eager" : "lazy"}
          fetchPriority={hero ? "high" : "auto"}
          alt={hero ? "" : alt}
        />
      ) : (
        <div className="placeholder" role="img" aria-label={alt.slice(5)}>
          <Icon strokeWidth={1.75} />
        </div>
      )}
    </div>
  );
}
