"use client";

import { useEffect, useRef } from "react";
import styles from "./FrameBackground.module.css";

const BASE_OPACITY = 0.4;

/**
 * Renders the ambient background video with a deterministic SSR/CSR tree.
 * Motion reduction is handled purely in CSS to prevent hydration mismatches.
 */
export default function FrameBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    let rafId = 0;

    const updateOpacityOnScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const vh = window.innerHeight || 1;
      const fadeStart = vh * 0.7;
      const fadeEnd = vh;
      let dynamicOpacity = BASE_OPACITY;

      if (scrollTop > fadeStart) {
        const progress = (scrollTop - fadeStart) / (fadeEnd - fadeStart);
        dynamicOpacity = BASE_OPACITY * (1 - Math.max(0, Math.min(1, progress)));
      }

      video.style.opacity = dynamicOpacity.toString();

      if (dynamicOpacity <= 0 && !video.paused) {
        video.pause();
      } else if (dynamicOpacity > 0 && video.paused) {
        video.play().catch(() => {
          // Ignore browser autoplay policy rejections
        });
      }
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateOpacityOnScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    video.play().catch(() => {
      // Ignore browser autoplay policy rejections
    });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <video
        ref={videoRef}
        className={styles.video}
        width={960}
        height={540}
        poster="/background-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/background.webm" type="video/webm" />
        <source src="/background.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
