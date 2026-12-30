"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { faq } from "@/content/copy";
import { live } from "@/content/features";
import { trackEvent } from "@/lib/analytics";
export function FaqAccordion() {
  return (
    <Accordion.Root
      type="single"
      collapsible
      onValueChange={(val) => {
        if (val) trackEvent("faq_open");
      }}
    >
      {faq.map(([q, a], i) => {
        const answer =
          i === 7 && live("alerts")
            ? a.replace("are being added", "are supported")
            : a;
        return (
          <Accordion.Item key={q} value={q}>
            <Accordion.Header>
              <Accordion.Trigger>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {q}
                <ChevronDown size={20} />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="answer">
              <p>{answer}</p>
            </Accordion.Content>
            <noscript>
              <p>{answer}</p>
            </noscript>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}
