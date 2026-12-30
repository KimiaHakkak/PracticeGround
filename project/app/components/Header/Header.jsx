"use client";

import { useEffect, useRef, useState } from "react";
import { DesktopMenu, MobileMenu } from "./Menus";
import { french, shop, storefront, subscription } from "./navigation";
import Link from "next/link";
import styles from "./Header.module.css";

// Temporary editable wordmark until the original vector is available.
function Wordmark({ onClick }) {
  return (
    <Link onClick={onClick} href="/" aria-label="MANA home" className={styles.logo}>
      <svg viewBox="0 0 146 56" fill="none" stroke="currentColor"
        strokeWidth="10" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 55 11 7Q12 2 14 7L22 48Q24 54 25 48L34 7Q35 2 36 7L40 49Q41 54 43 48L53 7Q55 2 57 7L65 48Q67 54 69 48L76 7Q77 2 79 7L94 48Q96 54 98 48L105 1M46 37H63M109 55 124 7Q126 2 128 7L141 55M115 37H136" />
      </svg>
    </Link>
  );
}


function Chevron() {
  return (
    <svg viewBox="0 0 12 7" aria-hidden="true">
      <path d="m1 1 5 5 5-5" />
    </svg>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(null);
  const header = useRef(null);
  const triggers = useRef({});
  const closeTimer = useRef(null);
  const cart = useRef(null);

  function show(next) {
    clearTimeout(closeTimer.current);
    cart.current?.hidePopover?.();
    setMenu(next);
  }

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 900px)");
    const reset = () => show(null);
    breakpoint.addEventListener("change", reset);
    return () => {
      clearTimeout(closeTimer.current);
      breakpoint.removeEventListener("change", reset);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    function handleEscape(event) {
      if (event.key === "Escape") {
        show(null);
        triggers.current[menu]?.focus();
      }
    }
    function measure() {
      const node = header.current;
      node.style.setProperty("--offset", node.getBoundingClientRect().top + "px");
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("keydown", handleEscape);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menu]);

  function focusMenu(event, name) {
    if (event.key !== "ArrowDown" && event.key !== " ") return;
    event.preventDefault();
    show(name);
    requestAnimationFrame(() => header.current?.querySelector("#navigation-panel a")?.focus());
  }

  return (
    <header ref={header} className={styles.header} data-menu={menu}
      onPointerOverCapture={(event) => {
        event.currentTarget.dataset.pointer = event.pointerType;
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) show(null);
      }}>
      {menu && <div className={styles.shade} aria-hidden="true" onClick={() => show(null)} />}
      <div className={styles.sheet}
        onPointerEnter={() => clearTimeout(closeTimer.current)}
        onPointerLeave={(event) => {
          if (menu && menu !== "mobile" && event.pointerType === "mouse") {
            closeTimer.current = setTimeout(() => setMenu(null), 120);
          }
        }}>
        <div className={styles.row}>
          <Wordmark onClick={() => show(null)} />
          <nav className={styles.nav} aria-label="Main navigation">
            <a className={styles.pill} href={shop}
              ref={(node) => { triggers.current.shop = node; }}
              aria-expanded={menu === "shop"} aria-controls="navigation-panel"
              onPointerEnter={(event) => { if (event.pointerType === "mouse") show("shop"); }}
              onKeyDown={(event) => focusMenu(event, "shop")}
              onClick={(event) => {
                if (menu !== "shop" && event.detail > 0) {
                  event.preventDefault();
                  show("shop");
                }
              }}>
              <span className={styles.triggerFace}>Shop <Chevron /></span>
            </a>
            <button type="button" className={styles.pill}
              ref={(node) => { triggers.current.learn = node; }}
              aria-expanded={menu === "learn"} aria-controls="navigation-panel"
              onPointerEnter={(event) => { if (event.pointerType === "mouse") show("learn"); }}
              onKeyDown={(event) => focusMenu(event, "learn")}
              onClick={() => show("learn")}>
              <span className={styles.triggerFace}>Learn <Chevron /></span>
            </button>
            <a className={styles.pill} href={subscription}
              onPointerEnter={() => show(null)}>Subscription</a>
          </nav>
          <div className={styles.actions}>
            <a className={styles.language} href={french} lang="fr" aria-label="Français">Fr</a>
            <a className={styles.circle} href={storefront + "/account"} aria-label="Account">
              <svg viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="14.5" />
              <circle cx="16" cy="11.5" r="4.6" />
              <path d="M5.5 26c2.8-7 18.2-7 21 0" />
            </svg>
            </a>
            <button type="button" className={styles.circle} aria-label="Shopping cart"
              popoverTarget="header-cart" onClick={() => setMenu(null)}>
              <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M1 2h5l4.7 18h16L30 7H7.4" />
              <circle cx="12" cy="27" r="2.6" />
              <circle cx="25" cy="27" r="2.6" />
            </svg>
            </button>
            <div ref={cart} id="header-cart" popover="auto" className={styles.cart}>
              Your cart is empty.
            </div>
            <button className={styles.toggle} type="button"
              ref={(node) => { triggers.current.mobile = node; }}
              aria-expanded={menu === "mobile"} aria-controls="navigation-panel"
              aria-label={menu === "mobile" ? "Close menu" : "Open menu"}
              onClick={() => show(menu === "mobile" ? null : "mobile")}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={menu === "mobile" ? "M3 3l18 18M3 21 21 3" : "M2 5h20M2 12h20M2 19h20"} />
              </svg>
            </button>
          </div>
        </div>
        <div id="navigation-panel" hidden={!menu} key={menu}>
          {menu === "mobile" ? <MobileMenu /> : menu && <DesktopMenu category={menu} />}
        </div>
      </div>
    </header>
  );
}
