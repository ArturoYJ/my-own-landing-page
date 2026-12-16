"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import styles from "./ProjectCarousel.module.css";

interface ProjectCarouselProps {
  images: readonly string[];
  title: string;
  accent: string;
  fit?: "cover" | "contain";
  aspectRatio?: string;
  bgColor?: string;
}

function ChevronLeft() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function ProjectCarousel({
  images,
  title,
  accent,
  fit = "cover",
  aspectRatio = "16 / 9",
  bgColor = "#07070a",
}: ProjectCarouselProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const pointerStartX = useRef<number | null>(null);

  if (!images || images.length === 0) return null;

  const hasMultiple = images.length > 1;

  const nextImage = () => {
    setDirection("next");
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setDirection("prev");
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToIndex = (index: number) => {
    if (index === currentIdx) return;
    setDirection(index > currentIdx ? "next" : "prev");
    setCurrentIdx(index);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextImage();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevImage();
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null || !hasMultiple) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      nextImage();
    } else {
      prevImage();
    }
  };

  return (
    <div
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label={`Galería de ${title}`}
      className={styles.carouselFrame}
      style={{ "--carousel-accent": accent } as CSSProperties}
    >
      <div className={styles.frameHeader} aria-hidden="true">
        <div className={styles.chromeDots}>
          <span className={styles.chromeDot} />
          <span className={styles.chromeDot} />
          <span className={styles.chromeDot} />
        </div>
        <span className={styles.counter}>
          {String(currentIdx + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
      </div>

      <div
        className={styles.stage}
        style={{ aspectRatio, backgroundColor: bgColor }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div
          key={currentIdx}
          className={direction === "next" ? styles.slideNext : styles.slidePrev}
        >
          <Image
            src={images[currentIdx]}
            alt={`Captura ${currentIdx + 1} de ${title}`}
            fill
            sizes="(max-width: 1120px) 100vw, 720px"
            style={{ objectFit: fit }}
            priority={currentIdx === 0}
            fetchPriority={currentIdx === 0 ? "high" : "auto"}
          />
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className={`${styles.navButton} ${styles.navButtonPrev}`}
              aria-label="Imagen anterior"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className={`${styles.navButton} ${styles.navButtonNext}`}
              aria-label="Siguiente imagen"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className={styles.dotsBar} role="tablist" aria-label="Diapositivas">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === currentIdx}
              aria-label={`Ir a la imagen ${idx + 1}`}
              onClick={() => goToIndex(idx)}
              className={`${styles.dotButton} ${
                idx === currentIdx ? styles.dotButtonActive : ""
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
