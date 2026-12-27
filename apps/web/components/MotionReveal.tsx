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

    const fold = window.innerHeight * 0.98;
    const pending = new Set<HTMLElement>();

    const reveal = (el: HTMLElement) => {
      el.setAttribute("data-reveal-state", "visible");
      pending.delete(el);
    };

    for (const el of nodes) {
      const kind = el.getAttribute("data-reveal");
      if (kind === "hero" || kind === "hero-art") continue;
      const rect = el.getBoundingClientRect();
      if (rect.top > fold) {
        el.setAttribute("data-reveal-state", "pending");
        pending.add(el);
      } else {
        el.setAttribute("data-reveal-state", "visible");
      }
    }

    if (!pending.size) return;

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      {rootMargin: "40px 0px 40px 0px", threshold: 0}
    );

    for (const el of pending) {
      observer.observe(el);
    }

    const checkVisible = () => {
      const limit = window.innerHeight + 40;
      for (const el of Array.from(pending)) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit && rect.bottom >= -40) {
          reveal(el);
          observer.unobserve(el);
        }
      }
    };

    window.addEventListener("scroll", checkVisible, {passive: true});
    window.addEventListener("resize", checkVisible, {passive: true});

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkVisible);
      window.removeEventListener("resize", checkVisible);
    };
  }, [pathname]);

  return null;
}
