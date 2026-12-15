"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/lib/site";
import Logo from "@/components/Logo";
import { OPEN_SETTINGS_EVENT } from "@/lib/personal";

const links = [
  { href: "/", label: "Home" },
  { href: "/guides", label: "Guides" },
  { href: "/tools", label: "Tools" },
  { href: "/guide-finder", label: "Guide Finder" },
  { href: "/saved", label: "Saved" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const menuButtonRef = useRef(null);

  // Ctrl/Cmd+K jumps to search. Escape closes the mobile menu —
  // but only when it is actually open, so it never steals focus
  // from search/tool inputs elsewhere on the page.
  useEffect(() => {
    function onKey(event) {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (!typing && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        router.push("/search");
      }
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function isActive(href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <Logo size={40} />
          <span>
            <strong>{site.name}</strong>
            <small>Unofficial GTA 6 Guides &amp; Tools</small>
          </span>
        </Link>
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
        </button>
        <nav
          id="main-nav"
          className={`main-nav${open ? " open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "nav-active" : undefined}
              aria-current={pathname === link.href ? "page" : isActive(link.href) ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            className="nav-settings"
            aria-label="Reading settings and keyboard shortcuts"
            onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT))}
          >
            <span aria-hidden="true">Aa</span> Settings
          </button>
          <Link href="/search" className="nav-search" aria-label="Search guides and tools">
            <span aria-hidden="true">⌕</span> Search
            <kbd className="nav-kbd" aria-hidden="true">Ctrl K</kbd>
          </Link>
        </nav>
      </div>
    </header>
  );
}
