"use client";

import {useEffect} from "react";
import {usePathname} from "next/navigation";

export default function MotionReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!nodes.length) return;

    if (reduced || !("IntersectionObserver" in window)) {
      for (const el of nodes) {
        el.removeAttribute("data-reveal-state");
      }
      return;
    }

    const fold = window.innerHeight * 0.94;
    const pending: HTMLElement[] = [];

    for (const el of nodes) {
      const kind = el.getAttribute("data-reveal");
      if (kind === "hero" || kind === "hero-art") continue;
      const rect = el.getBoundingClientRect();
      if (rect.top > fold) {
        el.setAttribute("data-reveal-state", "pending");
        pending.push(el);
      } else {
        el.setAttribute("data-reveal-state", "visible");
      }
    }

    if (!pending.length) return;

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal-state", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {rootMargin: "0px 0px -6% 0px", threshold: 0.05}
    );

    for (const el of pending) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
