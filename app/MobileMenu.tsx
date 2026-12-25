"use client";

import Link from "next/link";
import { useState } from "react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <div className="mobile-menu">
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav
        id="mobile-navigation"
        className={`mobile-menu-panel${open ? " is-open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!open}
      >
        <Link href="/#geschichte" onClick={closeMenu}>Geschichte</Link>
        <Link href="/#produkte" onClick={closeMenu}>Produkte</Link>
        <Link href="/#partner" onClick={closeMenu}>Partner</Link>
        <Link href="/kontakt" onClick={closeMenu}>Kontakt</Link>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Landmarkt+Czakert"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Rezensionen
        </a>
      </nav>
    </div>
  );
}
