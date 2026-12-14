"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BloomMark } from "./Marks";

const links = [
  { label: "Home", href: "/#home" },
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Pillars", href: "/#pillars" },
  { label: "Objectives", href: "/objectives" },
  { label: "About", href: "/#about" },
  { label: "Press & Media", href: "/#press" },
  { label: "Contact Us", href: "/#contact" },
];

let logoClicks = 0;
let logoTimer: ReturnType<typeof setTimeout> | null = null;

function Links({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} onClick={onNavigate}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function SiteHeader() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const codeRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [gateOpen, setGateOpen] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const closeMenu = () => {
    menuRef.current?.removeAttribute("open");
  };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (!menu || !menu.open) return;
      if (!menu.contains(event.target as Node)) {
        menu.removeAttribute("open");
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        setGateOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!gateOpen) return;
    setCode("");
    setError(false);
    const timer = window.setTimeout(() => codeRef.current?.focus(), 60);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [gateOpen]);

  const onLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    logoClicks += 1;
    if (logoTimer) window.clearTimeout(logoTimer);
    logoTimer = setTimeout(() => {
      logoClicks = 0;
    }, 1600);

    if (logoClicks >= 12) {
      event.preventDefault();
      logoClicks = 0;
      setGateOpen(true);
      return;
    }

    if (logoClicks > 1) event.preventDefault();
  };

  const submitCode = (event: React.FormEvent) => {
    event.preventDefault();
    if (code.trim() === "123") {
      setGateOpen(false);
      router.push("/admin");
      return;
    }
    setError(true);
    setCode("");
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Anugrah Mahima Ministry Trust"
          onClick={onLogoClick}
        >
          <BloomMark className="brand-mark" />
          <span className="brand-text">
              <span className="brand-name">Anugrah Mahima</span>
              <span className="brand-sub">Ministry Trust</span>
          </span>
        </Link>

        <nav className="nav desktop-nav" aria-label="Main">
          <Links />
        </nav>

        <div className="header-actions">
          <a className="btn btn-donate" href="/#contact">
            Donate Now
          </a>

          <details className="mobile-menu" ref={menuRef}>
            <summary className="menu-toggle" aria-label="Menu">
              <span />
              <span />
              <span />
            </summary>
            <nav className="nav mobile-nav" aria-label="Mobile">
              <Links onNavigate={closeMenu} />
            </nav>
          </details>
        </div>
      </div>

      {gateOpen && (
        <div className="gate-overlay" role="presentation" onClick={() => setGateOpen(false)}>
          <div
            className="gate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gate-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="gate-close"
              aria-label="Close"
              onClick={() => setGateOpen(false)}
            >
              ×
            </button>
            <h2 id="gate-title">Admin access</h2>
            <p>Enter the 3-digit code to open the content manager.</p>
            <form className="gate-form" onSubmit={submitCode}>
              <input
                ref={codeRef}
                className="gate-input"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={3}
                value={code}
                onChange={(event) => {
                  setCode(event.target.value.replace(/\D/g, ""));
                  setError(false);
                }}
                aria-label="Access code"
                placeholder="•••"
              />
              <button type="submit" className="gate-submit">
                Proceed
              </button>
            </form>
            {error && <p className="gate-error">Wrong code. Try again.</p>}
            <p className="gate-note">Demo access. No data is stored on a server.</p>
          </div>
        </div>
      )}
    </header>
  );
}
