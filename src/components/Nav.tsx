"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

const navLinks = [
  { href: "#hero", label: "Inicio" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
] as const;

const sectionIds = navLinks.map((link) => link.href.substring(1));

function getRouteSection(pathname: string): string {
  if (pathname.startsWith("/proyectos")) return "proyectos";
  if (pathname === "/") return "hero";
  return "";
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isSubpage = pathname !== "/";
  const [homeActiveSection, setHomeActiveSection] = useState<string>("hero");

  const activeSection = isSubpage
    ? getRouteSection(pathname)
    : homeActiveSection;

  useEffect(() => {
    let rafId = 0;

    const syncScrollHeader = () => {
      rafId = 0;
      setScrolled(window.scrollY > 40);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncScrollHeader);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (isSubpage) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHomeActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleHashChange = () => {
      const hashId = window.location.hash.replace("#", "");
      if (hashId && sectionIds.includes(hashId)) {
        setHomeActiveSection(hashId);
      }
    };

    window.addEventListener("hashchange", handleHashChange, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [isSubpage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
    >
      <nav className={styles.nav} aria-label="Navegación principal">
        <Link
          href="/"
          onClick={handleNavClick}
          className={styles.logo}
          aria-label="Arturo Yion - Inicio"
        >
          <span className={styles.logoMark} aria-hidden="true" />
          <span>Arturo Yion</span>
        </Link>

        <ul className={styles.desktopNav}>
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const resolvedHref = isSubpage ? `/#${sectionId}` : link.href;
            const isActive = activeSection === sectionId;

            return (
              <li key={link.href}>
                <a
                  href={resolvedHref}
                  onClick={handleNavClick}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {link.label}
                  <span className={styles.navUnderline} aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li>
            <a
              href="mailto:yionjaime@gmail.com"
              className={styles.emailCta}
              aria-label="Enviar email a Arturo Yion"
            >
              Email
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenuOpen}
          className={styles.mobileMenuButton}
        >
          <span
            className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.lineTopOpen : ""}`}
          />
          <span
            className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.lineMidOpen : ""}`}
          />
          <span
            className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.lineBotOpen : ""}`}
          />
        </button>
      </nav>

      {mobileMenuOpen && (
        <nav className={styles.mobileMenu} aria-label="Menú móvil">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const resolvedHref = isSubpage ? `/#${sectionId}` : link.href;
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.href}
                href={resolvedHref}
                onClick={handleNavClick}
                className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="mailto:yionjaime@gmail.com"
            onClick={handleNavClick}
            className={styles.mobileEmailCta}
            aria-label="Enviar email a Arturo Yion"
          >
            Email
          </a>
        </nav>
      )}
    </header>
  );
}
