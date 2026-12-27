"use client";

import Link from "next/link";
import {useEffect, useRef, useState} from "react";
import {usePathname} from "next/navigation";
import styles from "./editorial-chrome.module.scss";

const primary = [
  {href: "/", label: "Home"},
  {href: "/writing", label: "Writing"},
] as const;

const more = [
  {href: "/multimedia", label: "Multimedia"},
  {href: "/projects", label: "Work"},
  {href: "/about", label: "About"},
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  useEffect(() => {
    let paused = false;
    try { paused = sessionStorage.getItem("echo-hero-motion") === "paused"; } catch {}
    setMotionPaused(paused);
    document.documentElement.dataset.heroPaused = String(paused);
  }, []);
  const toggleMotion = () => {
    const paused = !motionPaused;
    document.documentElement.dataset.heroPaused = String(paused);
    setMotionPaused(paused);
    try { sessionStorage.setItem("echo-hero-motion", paused ? "paused" : "playing"); } catch {}
  };
  useEffect(() => {
    mobileMenu.current?.removeAttribute("open");
  }, [pathname]);
  useEffect(() => {
    const dismiss = (event: Event) => {
      const menu = mobileMenu.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  const active = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/multimedia") {
      return (
        pathname === "/multimedia" ||
        pathname.startsWith("/multimedia/") ||
        pathname === "/photos" ||
        pathname === "/videos"
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={styles.masthead} data-reading={pathname.startsWith("/writing/")}>
      <a className={styles.skip} href="#content">Skip to content</a>
      <div className={styles.frame}>
        <Link href="/" className={styles.wordmark}>
          Echo Chen
        </Link>
        <nav className={styles.navigation} aria-label="Primary">
          {primary.map(({href, label}) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <div className={styles.wideLinks}>
            {more.map(({href, label}) => (
              <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>{label}</Link>
            ))}
          </div>
          <details className={styles.more} ref={mobileMenu}
            onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}>
            <summary>{more.find(item => active(item.href))?.label ?? "More"}</summary>
            <div className={styles.menu}>
              {more.map(({href, label}) => (
                <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
                  onClick={(event) => {
                  if (!active(href) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  const details = mobileMenu.current;
                  if (details) {
                    details.open = false;
                    details.querySelector("summary")?.focus();
                  }
                }}>{label}</Link>
              ))}
            </div>
          </details>
          <button type="button" className={styles.motionControl}
            aria-label={motionPaused ? "Resume hero motion" : "Pause hero motion"}
            title={motionPaused ? "Resume hero motion" : "Pause hero motion"}
            onClick={toggleMotion}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
              {motionPaused ? <path d="M8 5v14l11-7z" /> : <><rect x="7" y="5" width="3" height="14" rx="1" /><rect x="14" y="5" width="3" height="14" rx="1" /></>}
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
