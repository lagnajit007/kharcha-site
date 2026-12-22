"use client";
import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { DownloadButton } from "../release";
export const links = [
  ["how", "How it works"],
  ["features", "Features"],
  ["privacy", "Privacy"],
  ["faq", "FAQ"],
];
export function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/mark.svg" width="34" height="34" alt="" />
      Kharcha
    </a>
  );
}
export function MobileMenuSheet() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="menu" aria-label="Open menu">
        <Menu />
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
  const [active, set] = useState(""),
    [small, tighten] = useState(false);
  useEffect(() => {
    function update() {
      tighten(scrollY > 80);
      set(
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
    <header className={small ? "tight" : ""}>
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
        <DownloadButton
          navigation
          size="sm"
          variant={small ? "primary" : "secondary"}
        />
        <MobileMenuSheet />
      </nav>
    </header>
  );
}
