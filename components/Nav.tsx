"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="nav-wrap">
      <div className="container nav">
        <Link href="/" className="brand">
          <span className="dot" />
          {site.name}
        </Link>
        <nav aria-label="Primary" className="pill-nav">
          {links.map((l) => {
            const active = l.href.startsWith("/") && !l.href.includes("#") && pathname === l.href;
            return (
              <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} className={active ? "pill active" : "pill"}>
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link href="/#contact" className="btn btn-accent btn-sm">
            Hire me
          </Link>
        </div>
      </div>
    </header>
  );
}
