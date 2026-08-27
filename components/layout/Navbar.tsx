import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" className="logo">
        ANUSHA<span>.</span>
      </Link>

      <nav className="nav-links">
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <ThemeToggle />
    </header>
  );
}