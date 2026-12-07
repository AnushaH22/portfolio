"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#projects", label: "projects" },
  { href: "#publications", label: "publications" },
  { href: "#experience", label: "experience" },
  { href: "#toolbox", label: "toolbox" },
  { href: "#about", label: "about" },
  { href: "#blog", label: "blog" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <a href="#top" className="logo" onClick={closeMenu}>
        anusha<span>.</span>
      </a>

      <nav
        id="primary-navigation"
        className={`nav-links${menuOpen ? " is-open" : ""}`}
        aria-label="main navigation"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="navbar-actions">
        <ThemeToggle />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "close navigation" : "open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}
