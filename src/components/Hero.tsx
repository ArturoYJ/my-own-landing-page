"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Hero.module.css";

const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Clean Architecture",
  "Backend & Cloud",
] as const;

const heroStats = [
  { value: "5", label: "Sistemas E2E" },
  { value: "-90%", label: "Bugs en Prod" },
  { value: "PERN · Kotlin", label: "Core Stack" },
  { value: "AWS", label: "Cloud Certified" },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const magneticButtonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let isVisible = true;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(section);

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tickTypewriter = () => {
      const el = roleRef.current;
      if (!el) return;

      if (!isVisible) {
        timeoutId = setTimeout(tickTypewriter, 500);
        return;
      }

      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex--;
        el.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timeoutId = setTimeout(tickTypewriter, 350);
          return;
        }
        timeoutId = setTimeout(tickTypewriter, 45);
      } else {
        charIndex++;
        el.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          timeoutId = setTimeout(tickTypewriter, 2100);
          return;
        }
        timeoutId = setTimeout(tickTypewriter, 75);
      }
    };

    timeoutId = setTimeout(tickTypewriter, 2200);

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);

      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        if (photoRef.current) {
          const distance = 10;
          const x = (clientX - innerWidth / 2) / innerWidth;
          const y = (clientY - innerHeight / 2) / innerHeight;
          photoRef.current.style.transform = `translate3d(${x * distance}px, ${y * distance}px, 0)`;
        }

        if (magneticButtonRef.current) {
          const btn = magneticButtonRef.current;
          const rect = btn.getBoundingClientRect();
          const btnCenterX = rect.left + rect.width / 2;
          const btnCenterY = rect.top + rect.height / 2;
          const distanceX = clientX - btnCenterX;
          const distanceY = clientY - btnCenterY;
          const distance = Math.hypot(distanceX, distanceY);

          if (distance < 100) {
            btn.style.setProperty("--pull-x", `${(distanceX * 0.18).toFixed(2)}px`);
            btn.style.setProperty("--pull-y", `${(distanceY * 0.18).toFixed(2)}px`);
          } else {
            btn.style.setProperty("--pull-x", "0px");
            btn.style.setProperty("--pull-y", "0px");
          }
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className={styles.heroSection}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <div className={`${styles.heroTag} ${styles.enterTag}`}>
            <span className={styles.tagDot} aria-hidden="true" />
            <span>Disponible para colaborar</span>
          </div>

          <h1 className={`${styles.heroName} ${styles.enterName}`}>
            Arturo
            <br />
            <span className={styles.nameSecondary}>Yion Jaime</span>
          </h1>

          <div className={`${styles.heroRoleLine} ${styles.enterRole}`}>
            <span className={styles.rolePrompt} aria-hidden="true">
              &gt;_
            </span>
            <span ref={roleRef} className={styles.roleText}>
              Software Engineer
            </span>
          </div>

          <p className={`${styles.heroDescription} ${styles.enterDesc}`}>
            Construyo sistemas escalables bajo principios de{" "}
            <strong>Clean Architecture</strong> y <strong>SOLID</strong>.
            Especializado en el stack PERN, Kotlin/Ktor y despliegue Cloud en{" "}
            <strong>AWS</strong>, resolviendo problemas desde sus fundamentos
            técnicos.
          </p>

          <div className={`${styles.heroCtas} ${styles.enterCtas}`}>
            <a
              ref={magneticButtonRef}
              href="#proyectos"
              className={styles.ctaPrimary}
            >
              Ver proyectos
            </a>
            <a
              href="https://github.com/ArturoYJ"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaSecondary}
            >
              GitHub <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={`${styles.heroStats} ${styles.enterStats}`}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.heroPhotoContainer} ${styles.enterPhoto}`}>
          <div className={styles.photoRingOuter} aria-hidden="true" />
          <div className={styles.photoRingInner} aria-hidden="true" />
          <div ref={photoRef} className={styles.photoWrapper}>
            <Image
              src="/foto.webp"
              alt="Retrato de Arturo Yion Jaime"
              fill
              sizes="(max-width: 900px) 220px, 310px"
              style={{ objectFit: "cover", objectPosition: "center top" }}
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
