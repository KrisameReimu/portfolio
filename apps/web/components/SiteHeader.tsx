"use client";

import Link from "next/link";
import {useEffect, useRef} from "react";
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
  {href: "/contact", label: "Contact"},
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const mobileMenu = useRef<HTMLDetailsElement>(null);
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
        </nav>
      </div>
    </header>
  );
}
