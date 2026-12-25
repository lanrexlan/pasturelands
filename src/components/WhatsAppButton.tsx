"use client";

import { WhatsappLogoIcon } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hasWhatsApp, whatsappLink } from "@/lib/site";

/**
 * Floating WhatsApp shortcut: a round icon on phones, with a label on wider
 * screens. It steps aside while another WhatsApp link ([data-wa-inline]) is in
 * view, so it never sits on top of the hero or footer.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  const [aside, setAside] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setAside(visible.size > 0);
    });
    document.querySelectorAll("[data-wa-inline]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (!hasWhatsApp) return null;
  return (
    <a
      href={whatsappLink("Hello Pasturelands, I'd like to talk about selling my home.")}
      className={`wa-fab on-dark fixed bottom-4 right-4 z-30 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full border-2 border-paper bg-[#0f7a5a] text-base font-bold text-white shadow-[0_6px_20px_-6px_rgba(22,48,42,0.55)] transition-[opacity,visibility] duration-200 hover:bg-green-700 sm:bottom-6 sm:right-6 sm:pl-4 sm:pr-5 ${aside ? "invisible opacity-0" : "visible opacity-100"}`}
      target="_blank"
      rel="noopener"
    >
      <WhatsappLogoIcon size={28} weight="fill" aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">
        WhatsApp<span className="sr-only"> Pasturelands (opens in a new tab)</span>
      </span>
    </a>
  );
}
