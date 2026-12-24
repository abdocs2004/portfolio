"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages } from "lucide-react";
import { nav } from "../data/site";
import { useLanguage } from "../context/LanguageContext";
import { MenuIcon, CloseIcon } from "./icons/UiIcons";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, t, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        open ? "bg-bg border-white/10" : scrolled ? "bg-bg/75 backdrop-blur-md border-white/10" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="container-x flex items-center justify-between gap-4 h-20">
        <Link href="/" className="font-display font-bold text-lg tracking-tight" dir="ltr">
          <span className="font-mono text-accent">&lt;</span>
          Abdelrahman
          <span className="font-mono text-accent"> /&gt;</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  isActive(item.href) ? "text-accent" : "text-text/80"
                }`}
              >
                {t.nav[item.href]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.navbar.switchLabel}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <Languages size={15} aria-hidden="true" />
            <span lang={lang === "en" ? "ar" : "en"}>{t.navbar.switchTo}</span>
          </button>

          <Link href="/contact" className="btn btn-primary text-sm hidden md:inline-flex">
            {t.navbar.talk}
          </Link>

          <button
            type="button"
            className="md:hidden p-2 -me-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.navbar.close : t.navbar.open}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu md:hidden ${open ? "is-open" : ""}`} inert={!open} data-lenis-prevent="">
        <ul className="container-x py-5 flex flex-col">
          {nav.map((item, i) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 py-3 text-base font-medium ${
                  isActive(item.href) ? "text-accent" : "text-text/85"
                }`}
              >
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                {t.nav[item.href]}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary w-full justify-center">
              {t.navbar.talk}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
