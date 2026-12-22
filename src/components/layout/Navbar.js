"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteAction from "./SiteAction";
import styles from "./Navbar.module.css";

const sections = [
  ["SPB's Legacy", [["Early Life", "#early-life-title"], ["Awards & Achievements", "#awards-title"]]],
  ["The Foundation", [["About the Foundation", "#legacy-title"], ["Photo Gallery", "#legacy-gallery"]]],
  ["Get Involved", [["Upcoming Events", "#discover-title"], ["Membership", "#membership"]]],
];

function NavLinks({ onNavigate, variant }) {
  function followLink(event) {
    event.currentTarget.closest("details")?.removeAttribute("open");
    onNavigate?.();
  }

  return (
    <ul className={styles.links}>
      <li><a href="#top" aria-current="page" onClick={followLink}><span className={styles.linkLabel}>Home</span></a></li>
      {sections.map(([label, links]) => (
        <li key={label}>
          <details
            className={styles.dropdown}
            name={`site-navigation-${variant}`}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={event => {
              if (event.key !== "Escape" || !event.currentTarget.open) return;
              event.preventDefault();
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary").focus();
            }}
          >
            <summary className={styles.navOption}>
              <span className={styles.linkLabel}>{label}</span>
              <svg className={styles.chevron} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m4 8 8 8 8-8" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </summary>
            <ul className={styles.submenu}>
              {links.map(([text, href]) => (
                <li key={href}><a href={href} onClick={followLink}>{text}</a></li>
              ))}
            </ul>
          </details>
        </li>
      ))}
      <li><SiteAction className={styles.textAction}>Blogs</SiteAction></li>
    </ul>
  );
}

function NavActions({ className }) {
  return (
    <div className={`${styles.actions} ${className}`}>
      <SiteAction className={styles.donation}><span>Make Donation</span></SiteAction>
      <SiteAction className={styles.contact}><span>Contact Us</span></SiteAction>
    </div>
  );
}

export default function Navbar() {
  const drawer = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Match the desktop breakpoint in CSS so an open drawer closes on resize.
    const desktop = window.matchMedia("(min-width: 1220px)");
    function closeOnDesktop(event) {
      if (event.matches) drawer.current?.close();
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openDrawer() {
    // A native dialog traps focus, handles Escape, and returns focus on close.
    drawer.current.showModal();
    setIsOpen(true);
  }

  function closeDrawer() {
    drawer.current.close();
  }

  return (
    <header id="top" data-enter className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="SPB tribute home">
          {/* The link already has a name, so screen readers can skip the image. */}
          <Image className={styles.logo} src="/icons/spb-wordmark.png" alt="" width={252} height={40} loading="eager" unoptimized />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          <NavLinks variant="desktop" />
        </nav>
        {/* Keep the right-side buttons and menu icon together on one row. */}
        <div className={styles.controls}>
          <NavActions className={styles.headerActions} />

          <button
            className={styles.iconButton}
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="navigation-drawer"
            aria-expanded={isOpen}
            onClick={openDrawer}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className={styles.compactMenuLabel}>Menu</span>
          </button>
        </div>
      </div>

      <dialog
        ref={drawer}
        className={styles.drawer}
        id="navigation-drawer"
        aria-labelledby="navigation-drawer-title"
        onClose={() => setIsOpen(drawer.current.open)}
        onClick={(event) => {
          // A click on the shaded area outside the panel is sent to the dialog itself.
          if (event.target === event.currentTarget) closeDrawer();
        }}
      >
        <div className={styles.drawerBody}>
          <div className={styles.drawerHeading}>
            <h2 id="navigation-drawer-title">Menu</h2>
            <button type="button" className={styles.iconButton} aria-label="Close menu" onClick={closeDrawer}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main navigation">
            <NavLinks variant="drawer" onNavigate={closeDrawer} />
          </nav>
          <NavActions className={styles.drawerActions} />
        </div>
      </dialog>
    </header>
  );
}
