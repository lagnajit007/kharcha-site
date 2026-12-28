"use client";
import { useState, useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { DownloadButton } from "../release";

export const links = [
  ["benefits", "Benefits"],
  ["features", "Features"],
  ["connect", "Apps"],
  ["plan", "Privacy"],
  ["faq", "FAQs"],
];

export function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/mark.svg" width="32" height="32" alt="" />
      Kharcha
    </a>
  );
}

export function MobileMenuSheet() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="menu" aria-label="Open menu">
        <Menu size={20} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          aria-describedby={undefined}
          className="sheet"
          data-lenis-prevent=""
        >
          <Dialog.Title>Kharcha</Dialog.Title>
          <Dialog.Close aria-label="Close menu">
            <X />
          </Dialog.Close>
          {links.map(([id, name]) => (
            <Dialog.Close asChild key={id}>
              <a href={"/#" + id}>{name}</a>
            </Dialog.Close>
          ))}
          <DownloadButton navigation />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function NavPill() {
  const [active, setActive] = useState("");
  const [small, setSmall] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    function update() {
      const y = window.scrollY;
      setSmall(y > 80);

      const delta = y - lastY.current;
      if (y < 80) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -4) {
        setHidden(false);
      }
      lastY.current = y;

      setActive(
        links.find(([id]) => {
          const b = document.getElementById(id)?.getBoundingClientRect();
          return (
            b && b.top <= innerHeight * 0.45 && b.bottom > innerHeight * 0.45
          );
        })?.[0] || "",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`${small ? "tight" : ""} ${hidden ? "nav-hidden" : ""}`.trim()}>
      <nav className="navpill" aria-label="Main">
        <Brand />
        <div className="navlinks">
          {links.map(([id, name]) => (
            <a
              key={id}
              href={"/#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </div>
        <DownloadButton navigation size="sm" variant="primary" />
        <MobileMenuSheet />
      </nav>
    </header>
  );
}
