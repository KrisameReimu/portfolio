"use client";

import Link from "next/link";
import {useEffect, useRef} from "react";
import {usePathname} from "next/navigation";
import styles from "./editorial-chrome.module.scss";

const primary = [
  {href: "/writing", label: "Writing"},
  {href: "/multimedia/photos", label: "Photos"},
] as const;

const more = [
  {href: "/multimedia", label: "Multimedia"},
  {href: "/multimedia/videos", label: "Films & videos"},
  {href: "/projects", label: "Projects"},
  {href: "/about", label: "About"},
  {href: "/contact", label: "Contact"},
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    mobileMenu.current?.removeAttribute("open");
  }, [pathname]);
  const active = (href: string) =>
    pathname === href ||
    (href === "/multimedia/photos" && pathname === "/photos") ||
    (href === "/multimedia/videos" && pathname === "/videos");

  return (
    <header className={styles.masthead}>
      <div className={styles.frame}>
        <Link href="/" className={styles.wordmark} aria-current={pathname === "/" ? "page" : undefined}>
          Echo Chen
        </Link>
        <nav className={styles.navigation} aria-label="Primary">
          {primary.map(({href, label}) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <div className={styles.wideLinks}>
            {more.filter(({href}) => href !== "/multimedia/videos").map(({href, label}) => (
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
            <summary>More</summary>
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
        </nav>
      </div>
    </header>
  );
}
