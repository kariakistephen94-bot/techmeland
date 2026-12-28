"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, productsIn } from "@/lib/data";
import { useCatalogue } from "@/lib/useCatalogue";
import { nav } from "@/lib/site";
import { ButtonLink } from "./Button";
import Icon from "./Icon";
import Logo from "./Logo";
import SearchOverlay from "./SearchOverlay";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const products = useCatalogue();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlays whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen || searchOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
        <div className="container header__inner">
          <Logo />

          <nav className="header__nav" aria-label="Primary">
            <ul>
              {nav.map((item) =>
                item.href === "/categories" ? (
                  <li key={item.href} className="has-menu">
                    <Link href={item.href} className={isActive(item.href) ? "is-active" : ""}>
                      {item.label}
                      <Icon name="chevron" size={14} />
                    </Link>
                    <div className="megamenu">
                      <ul>
                        {categories.map((c) => (
                          <li key={c.slug}>
                            <Link href={`/categories/${c.slug}`}>
                              <strong>{c.name}</strong>
                              <span>{productsIn(c.slug, products).map((p) => p.name).join(", ")}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className={isActive(item.href) ? "is-active" : ""}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="header__actions">
            <button type="button" className="searchbtn" onClick={() => { setMenuOpen(false); setSearchOpen(true); }} aria-label="Search products">
              <Icon name="search" size={18} />
              <span>Search equipment</span>
            </button>
            <ThemeToggle />
            <ButtonLink href="/quote" arrow={false} className="header__cta">
              Request a quote
            </ButtonLink>
            <button
              type="button"
              className="iconbtn header__burger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span className="burger" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobilenav${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav className="container" aria-label="Mobile">
          <ul className="mobilenav__links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={isActive(item.href) ? "is-active" : ""}>
                  <span>{item.label}</span>
                  <Icon name="arrow" size={20} />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobilenav__cats">
            <p className="label">Categories</p>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`}>{c.short}</Link>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/quote" className="mobilenav__cta">
            Request a quote
          </ButtonLink>
        </nav>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
